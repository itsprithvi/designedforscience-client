import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/05-newtons-third-law.md
 * No physics kit yet: skaters and the walker are `person` counters, a force is
 * a thick `segment` with an arrow head whose tail sits on the object it acts
 * on, and newton meters, trolleys and the rocket are rects and polygons.
 * The skaters keep the ids `asha` and `dad` (and their arrows `f0`, `f1`)
 * wherever they appear, so they slide between steps.
 *
 * Numbers: Asha 40 kg, Dad 80 kg, push 80 N for 0.5 s.
 * a = 80 ÷ 40 = 2 m/s² and 80 ÷ 80 = 1 m/s² → 1 m/s and 0.5 m/s.
 * In 3 s they glide 3 m and 1.5 m: 180 and 90 units (60 units per metre).
 * Arrow scale: 1.5 units per newton (80 N = 120 units).
 */

type Entities = Record<string, Entity>;

const PUSH = 80; // newtons
const ASHA_KG = 40;
const DAD_KG = 80;
const PUSH_TIME = 0.5; // seconds
const GLIDE_TIME = 3; // seconds shown after the push
const PER_M = 60; // scene units per metre
const PER_N = 1.5; // scene units per newton
const ASHA_V = (PUSH / ASHA_KG) * PUSH_TIME; // 1 m/s
const DAD_V = (PUSH / DAD_KG) * PUSH_TIME; // 0.5 m/s

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent', alpha = 1) =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone, alpha });

// ── The skaters ─────────────────────────────────────────────────────────────
const ICE_Y = 330;
const ASHA_X = 350;
const DAD_X = 420;
const ASHA_Y = 296; // r 34, feet on the ice
const DAD_Y = 280; // r 50
const ARROW = PUSH * PER_N; // 120 units

interface SkaterOpts {
	ax?: number;
	dx?: number;
	/** Arrow on Dad: 'push' (step 1 label), 'pair' (third-law label) or none. */
	onDad?: 'push' | 'pair';
	onAsha?: boolean;
	ashaAlpha?: number;
	dadAlpha?: number;
}

function skaters(o: SkaterOpts = {}): Entities {
	const { ax = ASHA_X, dx = DAD_X, ashaAlpha = 1, dadAlpha = 1 } = o;
	const together = dx - ax < 100;
	const e: Entities = {
		ice: segment(40, ICE_Y, 760, ICE_Y, { width: 4, tone: 'blue' }),
		asha: counter(ax, ASHA_Y, { r: 34, style: 'person', tone: 'accent', alpha: ashaAlpha }),
		dad: counter(dx, DAD_Y, { r: 50, style: 'person', tone: 'teal', alpha: dadAlpha }),
		ashaL: text(ax + 15, 362, `Asha, ${ASHA_KG} kg`, {
			size: 16,
			anchor: 'end',
			tone: 'muted',
			bold: false,
			alpha: ashaAlpha
		}),
		dadL: text(dx - 20, 362, `Dad, ${DAD_KG} kg`, {
			size: 16,
			anchor: 'start',
			tone: 'muted',
			bold: false,
			alpha: dadAlpha
		})
	};
	if (together) e.arm = segment(ax + 16, 283, dx - 30, 283, { width: 5, tone: 'accent' });
	if (o.onDad) {
		e.f0 = force(dx, DAD_Y, dx + ARROW, DAD_Y, 'accent', dadAlpha);
		e.f0L = text(
			dx + ARROW + 12,
			DAD_Y,
			o.onDad === 'push' ? `Asha’s push, ${PUSH} N` : `Asha on Dad, ${PUSH} N`,
			{ size: 17, anchor: 'start', tone: 'accent', alpha: dadAlpha }
		);
	}
	if (o.onAsha) {
		e.f1 = force(ax, ASHA_Y, ax - ARROW, ASHA_Y, 'teal', ashaAlpha);
		e.f1L = text(ax - ARROW - 12, ASHA_Y, `Dad on Asha, ${PUSH} N`, {
			size: 17,
			anchor: 'end',
			tone: 'teal',
			alpha: ashaAlpha
		});
	}
	return e;
}

const question = (): Entities => ({
	q: text(400, 70, 'Who moves?', { size: 24, tone: 'unknown' }),
	q2: text(400, 110, 'Asha pushes. Dad keeps still and does nothing.', {
		size: 17,
		tone: 'muted',
		bold: false
	})
});

/** Step 2: before the answer, the push; after it, both glide apart. */
function glide(revealed: boolean) {
	if (!revealed) {
		return {
			scene: { entities: { ...skaters({ onDad: 'push' }), ...question() } },
			metrics: { push: `${PUSH} N →`, back: '?' }
		};
	}
	const ax = ASHA_X - ASHA_V * GLIDE_TIME * PER_M; // 170
	const dx = DAD_X + DAD_V * GLIDE_TIME * PER_M; // 510
	const e: Entities = {
		ghostA: counter(ASHA_X, ASHA_Y, { r: 34, style: 'person', tone: 'accent', alpha: 0.3 }),
		ghostD: counter(DAD_X, DAD_Y, { r: 50, style: 'person', tone: 'teal', alpha: 0.3 }),
		...skaters({ ax, dx }),
		vA: text(ax, ASHA_Y - 58, `← ${ASHA_V} m/s`, { size: 18, tone: 'result' }),
		vD: text(dx, DAD_Y - 74, `${DAD_V} m/s →`, { size: 18, tone: 'result' }),
		q: text(400, 70, `${GLIDE_TIME} s later`, { size: 22, tone: 'muted' })
	};
	return { scene: { entities: e }, metrics: { push: `${PUSH} N →`, back: '?' } };
}

const pairPanel = () =>
	panel(
		200,
		40,
		400,
		[`Asha pushes Dad: ${PUSH} N, to the right`, `Dad pushes Asha: ${PUSH} N, to the left`],
		{ title: 'One push, two forces', size: 17 }
	);

const PAIR_METRICS = { push: `${PUSH} N →`, back: `${PUSH} N ←` };

// ── Step 4: two newton meters ───────────────────────────────────────────────
const METER_W = 180;
const METER_MAX = 50; // newtons

function meters(F: number) {
	const bar = (x: number) =>
		rect(x + 10, 232, Math.max(1, (F / METER_MAX) * (METER_W - 20)), 16, {
			tone: 'accent',
			fill: 0.7,
			width: 0
		});
	const X = 60; // shift right so the picture sits in the middle
	const e: Entities = {
		wall: rect(X + 40, 150, 20, 180, { tone: 'muted', fill: 0.4, width: 2 }),
		hook: segment(X + 60, 240, X + 100, 240, { width: 3, tone: 'ink' }),
		mA: rect(X + 100, 220, METER_W, 40, { tone: 'given', fill: 0.12, width: 2 }),
		barA: bar(X + 100),
		mAL: text(X + 190, 195, `A reads ${F} N`, { size: 18 }),
		link: segment(X + 280, 240, X + 330, 240, { width: 3, tone: 'ink' }),
		mB: rect(X + 330, 220, METER_W, 40, { tone: 'given', fill: 0.12, width: 2 }),
		barB: bar(X + 330),
		mBL: text(X + 420, 195, `B reads ${F} N`, { size: 18 }),
		rope: segment(X + 510, 240, X + 590, 240, { width: 3, tone: 'muted' }),
		you: counter(X + 626, 250, { r: 40, style: 'person', tone: 'accent' }),
		youL: text(X + 626, 312, 'you', { size: 16, tone: 'muted', bold: false }),
		readings: panel(X + 200, 300, 400, [`B pulls A: ${F} N`, `A pulls B: ${F} N`], {
			title: 'Each meter shows the pull of the other',
			size: 17
		})
	};
	return { scene: { entities: e }, metrics: { push: `${F} N`, back: `${F} N` } };
}

// ── Step 5: magnet and iron on joined trolleys ──────────────────────────────
function trolley(id: string, x0: number, name: string, tone: Tone): Entities {
	return {
		[id]: rect(x0, 290, 120, 80, { tone, fill: 0.3, width: 2 }),
		[`${id}N`]: text(x0 + 60, 352, name, { size: 16, tone: 'muted', bold: false }),
		[`${id}W0`]: counter(x0 + 25, 382, { r: 12, tone: 'muted' }),
		[`${id}W1`]: counter(x0 + 95, 382, { r: 12, tone: 'muted' })
	};
}

const joined = (): Entities => ({
	floor: segment(40, 400, 760, 400, { width: 3, tone: 'muted' }),
	...trolley('cartM', 200, 'magnet', 'error'),
	...trolley('cartI', 480, 'iron', 'given'),
	rod: segment(320, 350, 480, 350, { width: 6, tone: 'ink' }),
	f0: force(540, 312, 460, 312),
	f0L: text(520, 266, 'pull on the iron', { size: 17, tone: 'accent' }),
	f1: force(260, 312, 340, 312, 'teal'),
	f1L: text(280, 266, 'pull on the magnet', { size: 17, tone: 'teal' }),
	argue: panel(
		110,
		30,
		580,
		[
			'Say the iron pulled harder than the magnet.',
			'Then the joined pair would roll off by itself,',
			'with nothing outside pushing it.',
			'That never happens. So the pulls are equal.'
		],
		{ title: 'Suppose they were not equal', size: 17 }
	)
});

// ── Step 6: one object at a time ────────────────────────────────────────────
type View = 'both' | 'asha' | 'dad';
const VIEWS: Record<View, { caption: string; push: string; back: string }> = {
	both: { caption: 'Two forces, on two different objects', ...PAIR_METRICS },
	asha: {
		caption: 'One force on Asha. Nothing cancels it, so she speeds up to the left.',
		push: '—',
		back: `${PUSH} N ←`
	},
	dad: {
		caption: 'One force on Dad. Nothing cancels it, so he speeds up to the right.',
		push: `${PUSH} N →`,
		back: '—'
	}
};

function oneAtATime(view: View) {
	const fade = 0.2;
	const e: Entities = {
		...skaters({
			onDad: 'pair',
			onAsha: true,
			ashaAlpha: view === 'dad' ? fade : 1,
			dadAlpha: view === 'asha' ? fade : 1
		}),
		look: text(400, 70, 'Look at one object at a time', { size: 20, tone: 'muted' }),
		caption: text(400, 410, VIEWS[view].caption, { size: 17, tone: 'result' })
	};
	return {
		scene: { entities: e },
		metrics: { push: VIEWS[view].push, back: VIEWS[view].back }
	};
}

// ── Step 7: walking, swimming, jumping ──────────────────────────────────────
type Move = 'walk' | 'swim' | 'jump';
const MOVES: Record<Move, { push: string; back: string }> = {
	walk: { push: 'on the ground ←', back: 'on you →' },
	swim: { push: 'on the water ←', back: 'on you →' },
	jump: { push: 'on the ground ↓', back: 'on you ↑' }
};

function moving(m: Move) {
	const top = text(400, 60, 'Push back on the world, and the world pushes you forward', {
		size: 19
	});
	const lbl = (x: number, y: number, s: string, tone: Tone, anchor: 'start' | 'middle' | 'end') =>
		text(x, y, s, { size: 17, tone, anchor });
	let e: Entities;
	if (m === 'swim') {
		e = {
			water: rect(40, 220, 720, 120, { tone: 'blue', fill: 0.15, width: 2 }),
			you: counter(400, 270, {
				r: 60,
				style: 'person',
				tone: 'accent',
				turn: -90,
				origin: [400, 270]
			}),
			f0: force(330, 318, 220, 318, 'teal'),
			f0L: lbl(275, 368, 'your hands on the water', 'teal', 'middle'),
			f1: force(400, 270, 530, 270),
			f1L: lbl(542, 270, 'the water on you', 'accent', 'start')
		};
	} else {
		e = {
			ground: segment(40, 360, 760, 360, { width: 3, tone: 'teal' }),
			you: counter(400, 300, { r: 60, style: 'person', tone: 'accent' })
		};
		if (m === 'walk') {
			e.f0 = force(400, 376, 290, 376, 'teal');
			e.f0L = lbl(278, 376, 'your foot on the ground', 'teal', 'end');
			e.f1 = force(400, 290, 520, 290);
			e.f1L = lbl(532, 290, 'the ground on you', 'accent', 'start');
		} else {
			e.f0 = force(400, 368, 400, 425, 'teal');
			e.f0L = lbl(416, 402, 'your feet on the ground', 'teal', 'start');
			e.f1 = force(400, 290, 400, 170);
			e.f1L = lbl(416, 186, 'the ground on you', 'accent', 'start');
		}
	}
	e.top = top;
	return { scene: { entities: e }, metrics: MOVES[m] };
}

// ── Step 8: a rocket in space ───────────────────────────────────────────────
const STARS: [number, number][] = [
	[120, 130],
	[210, 300],
	[90, 380],
	[650, 120],
	[710, 270],
	[580, 360],
	[300, 190],
	[530, 210]
];

function rocket(revealed: boolean) {
	const e: Entities = {
		rocket: polygon(
			[400, 110, 428, 165, 428, 290, 455, 325, 428, 315, 372, 315, 345, 325, 372, 290, 372, 165],
			{ tone: 'given', fill: 0.4, width: 2 }
		),
		window: counter(400, 200, { r: 10, tone: 'blue' }),
		flame: polygon([382, 318, 418, 318, 400, 368], { tone: 'accent', fill: 0.7, width: 2 }),
		gas0: counter(388, 384, { r: 7, tone: 'accent', alpha: 0.4 }),
		gas1: counter(412, 396, { r: 7, tone: 'accent', alpha: 0.4 }),
		note: text(200, 50, 'Nothing out here to push against', {
			size: 17,
			tone: 'muted',
			bold: false
		})
	};
	STARS.forEach(([x, y], i) => {
		e[`star${i}`] = counter(x, y, { r: 3, style: 'dot', tone: 'muted', alpha: 0.4 });
	});
	if (revealed) {
		e.f0 = force(400, 376, 400, 425, 'teal');
		e.f0L = text(416, 410, 'rocket on the gas', { size: 17, tone: 'teal', anchor: 'start' });
		e.f1 = force(400, 110, 400, 40);
		e.f1L = text(416, 62, 'gas on the rocket', { size: 17, tone: 'accent', anchor: 'start' });
	}
	return {
		scene: { entities: e },
		metrics: revealed ? { push: 'on the gas ↓', back: 'on the rocket ↑' } : { push: '?', back: '?' }
	};
}

const lesson: LessonInput = {
	id: 'newtons-third-law',
	title: 'Every push pushes back',
	summary:
		'On the ice, a girl pushes her dad and she is the one who flies backwards. Find out why every force comes with a partner.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-is-a-force'],
	metrics: [
		{ key: 'push', label: 'Push' },
		{ key: 'back', label: 'Push back' }
	],
	goals: [
		{ text: 'See that when you push something, it pushes back on you', step: 2 },
		{
			text: 'State Newton’s third law: the two forces are equal in size and opposite in direction',
			step: 3
		},
		{ text: 'Explain why the two forces must be equal', step: 5 },
		{
			text: 'Explain why the pair does not cancel: the forces act on different objects',
			step: 6
		},
		{ text: 'Use force pairs to explain walking, swimming, jumping and rockets', step: 8 }
	],
	steps: [
		{
			short: 'Push on the ice',
			chapter: 'problem',
			title: 'Asha pushes her dad. Who moves?',
			body: [
				'Asha (40 kg) and her dad (80 kg) stand still on ice skates. Asha puts her hands on his back and gives him a hard push of 80 N. Her dad does nothing: he doesn’t push back.',
				'Ice is very slippery, so we ignore its grip. <b>Who moves, and which way?</b>'
			],
			changes: ['+ Asha and her dad on the ice', '+ Asha’s push on Dad'],
			metrics: { push: `${PUSH} N →`, back: '?' },
			scene: { entities: { ...skaters({ onDad: 'push' }), ...question() } }
		},
		{
			short: 'Who glides?',
			chapter: 'predict',
			title: 'Only Asha pushes. What happens?',
			body: ['Asha pushes her dad with 80 N, and he does nothing. What happens next?'],
			revealBody: [
				'<b>They both move</b>, in opposite directions. Dad glides forwards at 0.5 m/s. Asha glides backwards at 1 m/s, twice as fast.',
				'Asha only pushed, yet she moved too. Something must have pushed <b>her</b>, backwards. The only thing touching her is her dad.'
			],
			callout: {
				kind: 'concept',
				text: 'Asha has half Dad’s mass, so the same size of force speeds her up twice as much. That is $F = ma$ from the last lesson.'
			},
			changes: ['~ (after you answer) − the push arrow', '+ both skaters glide apart'],
			metrics: glide(false).metrics,
			predict: {
				question: 'After Asha’s push…',
				choices: [
					{
						text: 'only Dad moves; Asha stays where she is',
						hint: 'Try pushing a friend on skates, or a wall while you stand on a skateboard. Who rolls away?'
					},
					{
						text: 'Dad stays put: he is heavier, so her push can’t move him',
						hint: 'On slippery ice, any push moves an object, even a heavy one. It speeds up the heavy one less.'
					},
					{ text: 'they both move, in opposite directions', correct: true },
					{
						text: 'they both move forwards together',
						hint: 'Asha’s hands leave his back the moment he glides away. Nothing pulls her along after him.'
					}
				]
			},
			scene: glide(false).scene,
			live: ({ revealed }) => glide(revealed === true)
		},
		{
			short: 'Forces come in pairs',
			chapter: 'insight',
			title: 'When you push, you get pushed back',
			body: [
				'When Asha’s hands push on her dad, his back pushes on her hands. That is <b>one push between two objects</b>, and it makes two forces: one on Dad, one on Asha.',
				'The two forces are the <b>same size</b> and point in <b>opposite directions</b>. This is <b>Newton’s third law</b>: if object A pushes or pulls on object B, then B pushes or pulls on A with a force of the same size, the opposite way.'
			],
			callout: {
				kind: 'tip',
				text: 'Each arrow sits on a different skater. Draw every force on the object it acts on, and you will always see the pair split between two objects.'
			},
			changes: ['− faint copies and speeds', '+ Dad’s push on Asha', '+ the pair, in words'],
			metrics: PAIR_METRICS,
			scene: { entities: { ...skaters({ onDad: 'pair', onAsha: true }), pair: pairPanel() } }
		},
		{
			short: 'Try to win',
			chapter: 'explore',
			title: 'Two newton meters always agree',
			body: [
				'Hook two newton meters together, fix one to a wall, and pull the other. A <b>newton meter</b> is a spring that measures a pull in newtons. Each one shows how hard the other one pulls it.',
				'Drag the slider. Pull gently, pull hard: <b>the two readings are always the same</b>. Neither meter can pull harder than the other.'
			],
			changes: [
				'− the skaters and the ice',
				'+ two newton meters hooked together',
				'+ slider for your pull'
			],
			metrics: meters(30).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'pull', label: 'Your pull (N)', min: 0, max: 50, step: 5, value: 30 }]
			},
			scene: meters(30).scene,
			live: (v) => meters(Number(v.pull))
		},
		{
			short: 'Why they must match',
			chapter: 'prove',
			title: 'Why the pair is always equal',
			body: [
				'The magnet pulls the iron, and the iron pulls the magnet back. Now join the two trolleys with a stiff rod, so they must move together.',
				'If one pull were bigger, the pair would set off all by itself, with nothing else touching it. No object has ever done that. So the two pulls <b>must be equal</b> and opposite, and they cancel inside the joined pair.'
			],
			callout: {
				kind: 'insight',
				text: 'Earth pulls you down, and you pull Earth up with the same size of force. Earth’s huge mass means your pull hardly changes its motion at all.'
			},
			changes: [
				'− the newton meters',
				'+ magnet and iron trolleys, joined by a rod',
				'+ what would go wrong'
			],
			metrics: { push: 'pull on the iron ←', back: 'pull on the magnet →' },
			scene: { entities: joined() }
		},
		{
			short: 'One object at a time',
			chapter: 'explore',
			title: 'Equal and opposite, so why don’t they cancel?',
			body: [
				'The two forces are equal and opposite. So why don’t they cancel out? Switch between the three views.',
				'Forces cancel only when they act on the <b>same object</b>, like two people pushing one box from opposite sides. Asha’s force is on Dad, and Dad’s force is on Asha. Each skater has <b>only one</b> of the two forces, so each one moves.'
			],
			callout: {
				kind: 'warn',
				text: 'The two forces of a third-law pair act on different objects, so they never cancel each other. Only add up forces that act on the same object.'
			},
			changes: ['− the trolleys', '+ the skaters again', '+ switch: look at one skater at a time'],
			metrics: oneAtATime('both').metrics,
			interact: {
				kind: 'toggle',
				key: 'view',
				label: 'Look at',
				value: 'both',
				options: [
					{ value: 'both', label: 'Both skaters' },
					{ value: 'asha', label: 'Asha only' },
					{ value: 'dad', label: 'Dad only' }
				]
			},
			scene: oneAtATime('both').scene,
			live: (v) => {
				const k = String(v.view);
				return oneAtATime(k === 'asha' || k === 'dad' ? k : 'both');
			}
		},
		{
			short: 'Push back, go forward',
			chapter: 'explore',
			title: 'Walking, swimming and jumping',
			body: [
				'To walk forwards, your foot pushes the ground <b>backwards</b>. The ground pushes your foot forwards, and that is the force that moves you. A swimmer pushes water back; a jumper pushes the ground down.',
				'Earth is so massive that your push hardly moves it at all. But you feel its push back every step you take.'
			],
			callout: {
				kind: 'tip',
				text: 'The ground’s forward push on your foot is grip, called friction. On ice there is almost no grip, so it is hard to walk: your foot slips back instead.'
			},
			changes: ['− the skaters', '+ three ways to move', '+ a force pair in each'],
			metrics: moving('walk').metrics,
			interact: {
				kind: 'toggle',
				key: 'move',
				label: 'Case',
				value: 'walk',
				options: [
					{ value: 'walk', label: 'Walking' },
					{ value: 'swim', label: 'Swimming' },
					{ value: 'jump', label: 'Jumping' }
				]
			},
			scene: moving('walk').scene,
			live: (v) => {
				const k = String(v.move);
				return moving(k === 'swim' || k === 'jump' ? k : 'walk');
			}
		},
		{
			short: 'A rocket in space',
			chapter: 'predict',
			title: 'How does a rocket speed up in empty space?',
			body: [
				'Out in space there is no air and no ground. Yet a rocket can fire its engine and speed up. What pushes it?'
			],
			revealBody: [
				'The engine burns fuel and <b>pushes hot gas out of the bottom</b>, very fast. By Newton’s third law, the gas pushes the rocket <b>the other way</b>, forwards. The rocket brings along the thing it pushes against: its own gas.'
			],
			changes: ['− the walker', '+ rocket in space', '~ (after you answer) + the force pair'],
			metrics: rocket(false).metrics,
			predict: {
				question: 'A rocket speeds up in empty space because…',
				choices: [
					{
						text: 'its flame pushes against the air behind it',
						hint: 'There is no air in space, yet rockets still speed up there. Look for something the rocket carries with it.'
					},
					{
						text: 'it can’t: a rocket in space only drifts',
						hint: 'Spacecraft fire their engines in space to speed up and to turn. Something pushes them.'
					},
					{
						text: 'it pushes hot gas out backwards, and the gas pushes it forwards',
						correct: true
					},
					{
						text: 'the flame pushes on the empty space behind it',
						hint: 'Empty space is nothing at all, so it can’t push back. The only other object here is the gas.'
					}
				]
			},
			scene: rocket(false).scene,
			live: ({ revealed }) => rocket(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Forces always come in <b>pairs</b>: if A pushes or pulls B, then B pushes or pulls A.</li><li>The two forces are <b>equal in size</b> and <b>opposite in direction</b>. This is <b>Newton’s third law</b>.</li><li>They act on <b>different objects</b>, so they never cancel each other.</li><li>The lighter object speeds up more, because the same force moves less mass.</li><li>You walk, swim, jump and fly rockets by pushing something backwards and being pushed forwards.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Earth pulls everything down. How is that pull, your weight, different from your mass?'
			},
			changes: ['− the rocket', '+ the skaters and their pair', '+ recap card'],
			metrics: PAIR_METRICS,
			scene: {
				entities: {
					...skaters({ onDad: 'pair', onAsha: true }),
					rules: panel(
						150,
						30,
						500,
						[
							'A pushes B, so B pushes A',
							'Same size, opposite direction',
							'On two different objects: no cancelling'
						],
						{ title: 'Newton’s third law', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You push on a wall with 50 N. The wall pushes on you with…',
			choices: [
				{ text: '0 N: walls can’t push' },
				{ text: 'less than 50 N, because the wall doesn’t move' },
				{ text: '50 N, back towards you', correct: true },
				{ text: 'more than 50 N' }
			],
			explain: 'Forces come in equal and opposite pairs, whether or not anything moves.'
		},
		{
			kind: 'choice',
			question: 'Why don’t the two forces in a third-law pair cancel each other out?',
			choices: [
				{ text: 'They are not really equal' },
				{ text: 'They act on two different objects', correct: true },
				{ text: 'One of them always acts later' },
				{ text: 'They point the same way' }
			],
			explain:
				'Forces only cancel when they act on the same object. Each force of the pair acts on a different one.'
		}
	]
};

export default lesson;
