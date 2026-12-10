import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, numberLine, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/03-newtons-first-law.md
 * No physics kit yet: the puck, the dots where it was each second, the coin
 * and the passenger are counters; the car and bus are rects with circle
 * wheels; the glass is an open polygon; a force is a thick `segment` with an
 * arrow head whose tail sits on the object.
 * The puck track keeps its ids (`puck`, `d0…d7`, `fr`) from step 1 to step 4;
 * the car keeps its ids (`carB`, `carC`, `carW1`, `carW2`) in step 5 and the recap.
 *
 * Numbers: the puck leaves at 4 m/s; its (hidden) mass 0.5 kg gives a slowing
 * of 2f m/s², so with friction f it stops after 2/f s and 4/f m, and is at
 * 4s − f·s² metres after s seconds. Car 72 km/h = 20 m/s, 500 N each way.
 * Bus 36 km/h = 10 m/s.
 */

type Entities = Record<string, Entity>;

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

// ── Steps 1–4: the sliding puck ─────────────────────────────────────────────
const X0 = 80; // 0 m
const PER_M = 40; // scene units per metre
const FLOOR_Y = 300;
const PUCK_Y = 288;
const START_V = 4; // m/s
const FR_PER_N = 80; // friction arrow, units per newton, from the puck’s back edge
const mx = (m: number) => X0 + m * PER_M;

const SURFACE: Record<string, string> = {
	'2': 'carpet',
	'1': 'wooden floor',
	'0.5': 'smooth tiles',
	'0.25': 'ice',
	'0': 'no friction'
};
const scaleLabels: Record<string, string> = {};
for (let m = 0; m <= 16; m += 4) scaleLabels[String(m)] = `${m} m`;

/** Where the puck is each whole second until it stops, and where it stops (m). */
function slide(f: number): { dots: number[]; stop: number } {
	if (f === 0) return { dots: [0, 4, 8, 12], stop: 16 };
	const tStop = START_V / (2 * f);
	const stop = (START_V * START_V) / (4 * f);
	const dots: number[] = [];
	for (let s = 0; s < tStop; s++) {
		const x = START_V * s - f * s * s;
		// Leave out a dot that would sit under the stopped puck.
		if (s === 0 || (stop - x) * PER_M >= 18) dots.push(x);
	}
	return { dots, stop };
}

type PuckStage = 'ask' | 'card' | 'none';

/** The floor, the dots, the puck at rest (or still going at 0 N) and, with `card`, the forces card. */
function puckScene(f: number, show: PuckStage, question = '') {
	const { dots, stop } = slide(f);
	const tStop = f === 0 ? 0 : START_V / (2 * f);
	const e: Entities = {
		floor: segment(40, FLOOR_Y, 760, FLOOR_Y, { width: 4, tone: 'muted' }),
		scale: numberLine({
			x: X0,
			y: 330,
			width: 16 * PER_M,
			min: 0,
			max: 16,
			step: 2,
			labelEvery: 0,
			labels: scaleLabels
		}),
		you: counter(48, 272, { r: 28, style: 'person', tone: 'accent' }),
		puck: counter(mx(stop), PUCK_Y, { r: 12, tone: 'given' }),
		result: text(
			400,
			385,
			f === 0
				? 'no friction: it never stops, 4 m every second'
				: `${SURFACE[String(f)] ?? 'floor'}: stops after ${stop} m, in ${tStop} s`,
			{ size: 18, tone: f === 0 ? 'result' : 'ink' }
		),
		note: text(400, 415, 'dots: where it was each second', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
	dots.forEach((m, i) => {
		e[`d${i}`] = counter(mx(m), 296, { r: 4, tone: 'muted' });
	});
	if (f === 0) {
		e.going = segment(738, PUCK_Y, 775, PUCK_Y, {
			width: 2,
			dashed: true,
			arrow: 'end',
			tone: 'muted'
		});
		e.goingL = text(700, 258, 'keeps going', { size: 15, tone: 'muted' });
	}
	if (show === 'card') {
		e.cardT = text(60, 110, 'While it slides:', {
			size: 16,
			anchor: 'start',
			tone: 'muted',
			bold: false
		});
		e.cardPuck = counter(230, 160, { r: 12, tone: 'given' });
		if (f > 0) {
			e.fr = force(218, 160, 218 - f * FR_PER_N, 160, 'blue');
			e.frL = text(255, 160, `friction ${f} N`, { size: 16, anchor: 'start', tone: 'blue' });
		} else e.frL = text(255, 160, 'no force at all', { size: 16, anchor: 'start', tone: 'result' });
	}
	if (question) e.q = text(400, 60, question, { size: 22, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: {
			fwd: '0 N',
			back: f > 0 ? `${f} N ←` : '0 N',
			net: f > 0 ? `${f} N ←` : '0 N',
			motion: f > 0 ? 'slowing down' : 'steady 4 m/s'
		}
	};
}

const PUCK_ASKED = { fwd: '?', back: '?', net: '?', motion: 'slowing down' };

// ── Step 5 and the recap: a car at a steady speed ───────────────────────────
const CAR_PER_N = 0.25;
const CAR_Y = 290; // centre of the body

function carScene(recap: boolean): Entities {
	const len = 500 * CAR_PER_N; // 125 units
	const e: Entities = {
		road: segment(40, 330, 760, 330, { width: 4, tone: 'muted' }),
		carB: rect(320, 270, 160, 40, { tone: 'accent', fill: 0.6, width: 2 }),
		carC: rect(355, 248, 90, 22, { tone: 'accent', fill: 0.3, width: 2 }),
		carW1: circle(350, 318, 12, { filled: true }),
		carW2: circle(450, 318, 12, { filled: true }),
		drive: force(400, CAR_Y, 400 + len, CAR_Y),
		driveL: text(540, 262, 'driving force 500 N', { size: 16, anchor: 'start', tone: 'accent' }),
		drag: force(400, CAR_Y, 400 - len, CAR_Y, 'blue'),
		dragL: text(260, 262, 'air and road 500 N', { size: 16, anchor: 'end', tone: 'blue' }),
		sum: text(400, 375, 'resultant: $(+500) + (-500) = 0$ N', { size: 18, tone: 'result' })
	};
	if (recap)
		e.rules = panel(
			220,
			30,
			360,
			[
				'No unbalanced force:',
				'velocity stays the same',
				'Friction slows things',
				'Inertia: keep doing it'
			],
			{ title: 'Rules', size: 16 }
		);
	else e.steady = text(400, 170, 'steady 72 km/h = 20 m/s', { size: 20 });
	return e;
}

const CAR_METRICS = {
	fwd: '500 N →',
	back: '500 N ←',
	net: '0 N',
	motion: 'steady 20 m/s'
};

// ── Step 6: the coin and the card ───────────────────────────────────────────
type CoinCase = 'before' | 'slow' | 'fast';

function coinScene(c: CoinCase) {
	const e: Entities = {
		glass: polygon([340, 230, 350, 380, 450, 380, 460, 230], {
			open: true,
			tone: 'blue',
			width: 3
		})
	};
	if (c === 'before') {
		e.card = rect(320, 222, 160, 8, { tone: 'given', fill: 0.7, width: 1.5 });
		e.coin = counter(400, 210, { r: 12, style: 'coin' });
		e.flick = force(255, 226, 315, 226);
		e.flickL = text(230, 195, 'flick or pull the card', { size: 16, tone: 'accent' });
	} else if (c === 'slow') {
		e.card = rect(400, 222, 160, 8, { tone: 'given', fill: 0.7, width: 1.5 });
		e.coin = counter(480, 210, { r: 12, style: 'coin' });
		e.note = text(400, 415, 'slow pull: the card’s grip drags the coin along', { size: 17 });
	} else {
		e.card = rect(600, 222, 160, 8, {
			tone: 'given',
			fill: 0.7,
			width: 1.5,
			alpha: 0.4,
			turn: -15,
			origin: [680, 226]
		});
		e.ghost = counter(400, 210, { r: 12, style: 'coin', alpha: 0.3 });
		e.drop = segment(400, 230, 400, 346, { width: 2, dashed: true, arrow: 'end', tone: 'muted' });
		e.coin = counter(400, 366, { r: 12, style: 'coin' });
		e.note = text(400, 415, 'fast flick: the coin stays, then drops in', {
			size: 17,
			tone: 'result'
		});
	}
	const metrics =
		c === 'before'
			? { fwd: '0 N', back: '0 N', net: '0 N', motion: 'still' }
			: c === 'slow'
				? { fwd: 'card’s grip', back: '0 N', net: 'forward', motion: 'moves with card' }
				: { fwd: 'for an instant', back: '0 N', net: 'about 0 N', motion: 'stays, then drops' };
	return { scene: { entities: e }, metrics };
}

// ── Step 7: the bus brakes ──────────────────────────────────────────────────
function busScene(revealed: boolean) {
	const e: Entities = {
		road: segment(40, 370, 760, 370, { width: 4, tone: 'muted' }),
		busB: rect(260, 250, 260, 90, { tone: 'given', fill: 0.15, width: 2 }),
		busW1: circle(300, 354, 14, { filled: true }),
		busW2: circle(480, 354, 14, { filled: true }),
		rider: counter(390, 307, {
			r: 33,
			style: 'person',
			tone: 'accent',
			turn: revealed ? -20 : 0,
			origin: [390, 340]
		})
	};
	if (revealed) {
		e.brake = force(300, 300, 215, 300, 'blue');
		e.brakeL = text(250, 276, 'braking force', { size: 16, anchor: 'end', tone: 'blue' });
		e.keep = segment(425, 290, 492, 290, { width: 2, dashed: true, arrow: 'end', tone: 'muted' });
		e.spd = text(400, 220, 'your body keeps going at 10 m/s', { size: 18, tone: 'result' });
	} else {
		e.spd = text(390, 220, '10 m/s →', { size: 18 });
		e.q = text(400, 70, 'The bus brakes hard. Why do the passengers lurch forward?', {
			size: 21,
			tone: 'unknown'
		});
	}
	return {
		scene: { entities: e },
		metrics: revealed
			? { fwd: '0 N', back: 'grip on feet', net: 'feet only ←', motion: 'body keeps going' }
			: { fwd: '?', back: '?', net: '?', motion: '?' }
	};
}

const lesson: LessonInput = {
	id: 'newtons-first-law',
	title: 'Inertia: things keep doing what they do',
	summary:
		'Does a moving thing need a push to keep it going? Almost everyone thinks so, and almost everyone is wrong. Slide a puck, flick a coin and see why.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['balanced-forces', 'velocity'],
	metrics: [
		{ key: 'fwd', label: 'Forward force' },
		{ key: 'back', label: 'Backward force' },
		{ key: 'net', label: 'Resultant' },
		{ key: 'motion', label: 'Motion' }
	],
	goals: [
		{ text: 'Explain why a sliding object stops: a force (friction) slows it', step: 2 },
		{
			text: 'State Newton’s first law: with no unbalanced force, an object keeps its velocity',
			step: 4
		},
		{ text: 'Explain how a moving object can have balanced forces on it', step: 5 },
		{
			text: 'Use inertia to explain the coin-and-card trick and why seatbelts matter',
			step: 7
		}
	],
	steps: [
		{
			short: 'A puck that stops',
			chapter: 'problem',
			title: 'Why does a sliding puck stop?',
			body: [
				'You slide a puck across a wooden floor. It leaves your hand at 4 m/s. It slows down, and stops after 4 m.',
				'Nobody touches it after it leaves your hand. So <b>why does it stop</b>? And could anything make it keep going for ever?'
			],
			changes: ['+ floor and metre scale', '+ a puck that slides 4 m and stops'],
			metrics: PUCK_ASKED,
			scene: puckScene(1, 'none', 'Why does it stop?').scene
		},
		{
			short: 'What slows it',
			chapter: 'predict',
			title: 'What makes the puck slow down?',
			body: ['The puck slows from 4 m/s to a stop in 2 s. What causes that?'],
			revealBody: [
				'The floor rubs against the puck and pushes it <b>backwards</b>. This rubbing force is called <b>friction</b>. Here it is about 1 N. It is the only force along the floor, so it is unbalanced, and it slows the puck down.'
			],
			callout: {
				kind: 'concept',
				text: 'Friction is the grip between two surfaces that pushes against sliding. Rough surfaces grip more; smooth ones grip less. It gets its own lesson later.'
			},
			changes: ['~ the question', '~ (after you answer) + friction arrow on the sliding puck'],
			metrics: PUCK_ASKED,
			predict: {
				question: 'The puck slows down and stops because…',
				choices: [
					{
						text: 'the force from your hand runs out',
						hint: 'Your hand’s push ended the moment the puck left it. A moving object doesn’t carry a store of force that runs out.'
					},
					{
						text: 'moving things stop on their own',
						hint: 'Then it would stop as fast on ice as on carpet. On ice it slides much further.'
					},
					{ text: 'the floor rubs on it and pushes it backwards', correct: true },
					{
						text: 'gravity pulls it to a stop',
						hint: 'Earth’s pull points straight down. On its own it can’t push the puck backwards along the floor.'
					}
				]
			},
			scene: puckScene(1, 'none', 'What slows it down?').scene,
			live: ({ revealed }) =>
				revealed === true
					? puckScene(1, 'card')
					: { scene: puckScene(1, 'none', 'What slows it down?').scene, metrics: PUCK_ASKED }
		},
		{
			short: 'Less and less grip',
			chapter: 'explore',
			title: 'What if the floor were smoother?',
			body: [
				'Slide the friction down, from carpet to ice. Each time, the puck leaves your hand at the same 4 m/s.',
				'Less grip, further slide: <b>half the friction, twice as far</b>. On ice it goes 16 m. Now imagine no friction at all. Nothing would slow the puck. It would never stop, sliding on at 4 m/s: the same 4 m every second.'
			],
			changes: [
				'− the question',
				'+ a slider for the floor’s friction',
				'~ the dots and the puck follow it'
			],
			metrics: puckScene(1, 'card').metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'grip',
						label: 'Floor’s friction (N)',
						min: 0,
						max: 2,
						step: 0.25,
						value: 1,
						snaps: [0, 0.25, 0.5, 1, 2]
					}
				]
			},
			scene: puckScene(1, 'card').scene,
			live: (v) => {
				const g = Number(v.grip);
				// Snap to the nearest of the five surfaces.
				const f = [0, 0.25, 0.5, 1, 2].reduce((a, b) =>
					Math.abs(b - g) < Math.abs(a - g) ? b : a
				);
				return puckScene(f, 'card');
			}
		},
		{
			short: 'Newton’s first law',
			chapter: 'derive',
			title: 'With no force, motion never changes',
			body: [
				'The puck shows the pattern. Friction is what stops it. Take friction away and nothing changes its motion: same speed, same direction, for ever. Its velocity stays the same.',
				'That is <b>Newton’s first law</b>: an object stays still, or keeps moving at a steady speed in a straight line, unless an <b>unbalanced force</b> acts on it. Things keep doing what they are doing. This is called <b>inertia</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Space is almost empty, so there is almost nothing to slow a spacecraft down. The Voyager 1 probe has coasted for over 40 years at about 17 km/s, with no engine pushing it.'
			},
			changes: ['~ friction set to 0 N', '+ Newton’s first law'],
			metrics: puckScene(0, 'card').metrics,
			scene: {
				entities: {
					...puckScene(0, 'card').scene.entities,
					law: panel(
						420,
						24,
						355,
						[
							'If the forces on it are balanced,',
							'a still object stays still,',
							'a moving object keeps moving',
							'at the same speed,',
							'in a straight line.'
						],
						{ title: 'Newton’s first law', size: 16 }
					)
				}
			}
		},
		{
			short: 'A car at steady speed',
			chapter: 'insight',
			title: 'Moving, with balanced forces',
			body: [
				'A car drives along a straight road at a steady 72 km/h, which is 20 m/s. The engine and wheels drive it forward with 500 N. The air and the road push back on it with 500 N.',
				'Resultant: $(+500\\ \\text{N}) + (-500\\ \\text{N}) = 0$ N. The forces are <b>balanced</b>, and yet the car is moving. Balanced forces don’t stop a moving car. They keep its velocity the same.'
			],
			callout: {
				kind: 'warn',
				text: 'A moving object does not need a force to keep it moving. It needs an unbalanced force only to speed up, slow down or turn. The car’s engine is not keeping it going; it is cancelling the forces that would slow it down.'
			},
			changes: ['− floor and puck', '+ car with two balanced forces'],
			metrics: CAR_METRICS,
			scene: { entities: carScene(false) }
		},
		{
			short: 'The coin and the card',
			chapter: 'insight',
			title: 'A coin that stays put',
			body: [
				'Put a card on a glass and a coin on the card. Switch between pulling the card slowly and flicking it away fast.',
				'Pull slowly, and the card’s grip has time to drag the coin along. Flick fast, and the grip acts for only a moment: too short to get the coin moving. <b>The coin’s inertia keeps it where it was.</b> With the card gone, Earth’s pull drops it into the glass.'
			],
			changes: ['− car', '+ glass, card and coin', '+ switch: slow pull or fast flick'],
			metrics: coinScene('before').metrics,
			interact: {
				kind: 'toggle',
				key: 'how',
				label: 'Card',
				value: 'before',
				options: [
					{ value: 'before', label: 'Before' },
					{ value: 'slow', label: 'Pull slowly' },
					{ value: 'fast', label: 'Flick fast' }
				]
			},
			scene: coinScene('before').scene,
			live: (v) => {
				const k = String(v.how);
				return coinScene(k === 'slow' || k === 'fast' ? k : 'before');
			}
		},
		{
			short: 'The bus brakes',
			chapter: 'predict',
			title: 'Why do passengers lurch forward?',
			body: [
				'You are standing in a bus moving at 36 km/h, which is 10 m/s. The driver brakes hard, and you lurch forward. What makes you lurch?'
			],
			revealBody: [
				'<b>Nothing pushes you forward.</b> The brakes slow the bus. The floor’s grip slows your feet with it. But the rest of your body keeps going at 10 m/s, because of its inertia, so you tip forward until a hand or a pole stops you.'
			],
			callout: {
				kind: 'insight',
				text: 'That’s why cars have seatbelts. In a crash the car stops in a moment, but you keep going. The seatbelt is the unbalanced force that slows you down with the car, instead of the windscreen doing it.'
			},
			changes: [
				'− glass and coin',
				'+ bus braking with a passenger',
				'~ (after you answer) the passenger leans forward'
			],
			metrics: busScene(false).metrics,
			predict: {
				question: 'When the bus brakes, the passengers lurch forward because…',
				choices: [
					{
						text: 'a force throws them forward',
						hint: 'Look for what could push them forward. Nothing touches them except the floor, and its grip on their feet points backwards.'
					},
					{ text: 'their bodies keep moving forward while the bus slows', correct: true },
					{
						text: 'the brakes push them forward',
						hint: 'The brakes push on the wheels and slow the bus. They don’t touch you.'
					},
					{
						text: 'the air in the bus pushes them forward',
						hint: 'The air moves along with the bus. It doesn’t shove you.'
					}
				]
			},
			scene: busScene(false).scene,
			live: ({ revealed }) => busScene(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A moving object stops because a force, usually friction, slows it. It doesn’t run out of force.</li><li><b>Newton’s first law</b>: with no unbalanced force, a still object stays still, and a moving object keeps the same speed in a straight line.</li><li><b>Inertia</b> is this habit of keeping still or keeping moving.</li><li>Balanced forces can act on a moving object: then its velocity stays the same.</li><li>You need an unbalanced force only to speed up, slow down or turn.</li><li>Inertia explains the coin-and-card trick, the lurch in a braking bus, and seatbelts.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: push harder, and an object speeds up faster. By how much? That is $F = ma$.'
			},
			changes: ['− bus', '+ car with balanced forces', '+ recap card'],
			metrics: CAR_METRICS,
			scene: { entities: carScene(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A puck slides at 5 m/s on perfectly smooth ice, with no friction and no air. What happens next?',
			choices: [
				{ text: 'It slowly runs out of force and stops' },
				{ text: 'It speeds up' },
				{ text: 'It keeps going at 5 m/s in a straight line', correct: true },
				{ text: 'It curves to one side' }
			],
			explain: 'With no unbalanced force, a moving object keeps the same speed in a straight line.'
		},
		{
			kind: 'choice',
			question: 'A car drives at a steady 60 km/h along a straight road. The forces on it are…',
			choices: [
				{ text: 'unbalanced: the forward push is bigger' },
				{ text: 'balanced: the forward push equals the drag and friction', correct: true },
				{ text: 'zero: no forces act on it' },
				{ text: 'unbalanced: the drag is bigger' }
			],
			explain: 'Its velocity isn’t changing, so the forces must balance.'
		}
	]
};

export default lesson;
