import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	card,
	circle,
	counter,
	numberLine,
	panel,
	rect,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-relativity-and-cosmos/01-frames-of-reference.md
 * No physics kit yet: the carriage is a `polygon` with wheel `counter`s, you
 * are a head `counter` with body and arm `segment`s, and the ball's path is
 * a strobe trail of `counter`s every 0.1 s, computed in whichever frame the
 * step is drawn in. Ids stay fixed (car*, p*, d0…d10, ball) so the carriage
 * and the trail move between steps instead of popping.
 *
 * Ball tossed up at 4.9 m/s with g = 9.8 m/s²: 1.0 s in the air, 1.225 m up.
 * Train 5 m/s. Scene scale 55 units per metre.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const UP = 4.9;
const V = 5;
const S = 55;
const X0 = 130; // the hand (and the ball at the toss), scene x
const BALL_Y = 267; // ball centre at hand height, scene y (with dy = 0)
const height = (t: number) => UP * t - 0.5 * G * t * t;
const TIMES = Array.from({ length: 11 }, (_, i) => i / 10);

/** A 3 m section of carriage whose left edge is at x, plus wheels; floor at 330 + dy. */
function carriage(x: number, dy: number, prefix = 'car', alpha = 1): Entities {
	return {
		[prefix]: rect(x, 185 + dy, 165, 145, { tone: 'blue', fill: 0.08, alpha }),
		[`${prefix}W1`]: counter(x + 35, 338 + dy, { r: 8, tone: 'ink', alpha }),
		[`${prefix}W2`]: counter(x + 130, 338 + dy, { r: 8, tone: 'ink', alpha })
	};
}

/** You, standing just behind (to the right of) your hand at (hx, 275 + dy). */
function person(hx: number, dy: number): Entities {
	const bx = hx + 35;
	return {
		pHead: counter(bx, 222 + dy, { r: 11, tone: 'ink' }),
		pBody: segment(bx, 235 + dy, bx, 300 + dy, { width: 3 }),
		pLeg1: segment(bx, 300 + dy, bx - 10, 330 + dy, { width: 3 }),
		pLeg2: segment(bx, 300 + dy, bx + 10, 330 + dy, { width: 3 }),
		pArm: segment(bx, 255 + dy, hx + 4, 276 + dy, { width: 3 })
	};
}

/**
 * Strobe trail of the ball for times up to `upTo`, with x(t) given in metres
 * from the toss point, in the frame being drawn. The ball itself sits at the
 * last time shown.
 */
function trail(xOf: (t: number) => number, dy: number, upTo = 1, show = true): Entities {
	const out: Entities = {};
	TIMES.forEach((t, i) => {
		out[`d${i}`] = counter(X0 + xOf(t) * S, BALL_Y + dy - height(t) * S, {
			r: 5,
			tone: 'accent',
			alpha: show && t <= upTo + 1e-9 ? 0.45 : 0
		});
	});
	out.ball = counter(X0 + xOf(upTo) * S, BALL_Y + dy - height(upTo) * S, { r: 8, tone: 'accent' });
	return out;
}

/** An arrow over the carriage roof (roof at 185 + dy), 12 units per m/s. */
function velocityArrow(
	x: number,
	speed: number,
	label: string,
	tone: Tone = 'ink',
	dy = 0
): Entities {
	const len = Math.max(1, speed * 12);
	return {
		vel: segment(x, 165 + dy, x + len, 165 + dy, {
			width: 3,
			arrow: 'end',
			tone,
			alpha: speed > 0 ? 1 : 0
		}),
		velL: text(x, 146 + dy, label, { size: 15, anchor: 'start', tone })
	};
}

const track = (dy = 0): Entities => ({
	track: segment(20, 348 + dy, 780, 348 + dy, { width: 2.5 })
});

// ── Steps 1, 2 and 7: the carriage seen from the platform or from your seat ──
/** Carriage, you and the ball at the toss, carriage left edge at X0 − 100. */
function atToss(): Entities {
	return {
		...track(),
		...carriage(X0 - 100, 0),
		...person(X0, 0),
		...trail(() => 0, 0, 0, false)
	};
}

// Step 2 cards.
const LANDINGS = ['behind your hand', 'in your hand', 'in front of your hand'];
function landingCards(revealed: boolean): Entities {
	const out: Entities = {};
	LANDINGS.forEach((l, i) => {
		out[`c${i}`] = card(620, 150 + i * 72, l, {
			w: 300,
			h: 56,
			size: 17,
			tone: 'unknown',
			back: l,
			backTone: i === 1 ? 'result' : 'muted',
			flip: revealed ? 1 : 0
		});
	});
	return out;
}

function trainSeat(revealed: boolean) {
	return {
		scene: {
			entities: {
				...track(),
				...carriage(X0 - 100, 0),
				...person(X0, 0),
				...trail(() => 0, 0, revealed ? 1 : 0, revealed),
				slide: text(300, 375, '← the platform slides backwards', { size: 14, tone: 'muted' }),
				...landingCards(revealed)
			}
		},
		metrics: { frame: 'train', side: '0 m/s', land: revealed ? 'in your hand' : '?', fall: '?' }
	};
}

// ── Step 3: three watchers ─────────────────────────────────────────────────
type Watcher = 'train' | 'platform' | 'other';
const WATCHERS: Record<
	Watcher,
	{ side: number; head: string; cap1: string; cap2: string; frame: string }
> = {
	train: {
		side: 0,
		head: 'Watching from the train',
		cap1: 'Straight up and down.',
		cap2: 'The platform slides back at 5 m/s.',
		frame: 'train'
	},
	platform: {
		side: V,
		head: 'Watching from the platform',
		cap1: 'A curve 5 m across,',
		cap2: 'landing in your hand.',
		frame: 'platform'
	},
	other: {
		side: 2 * V,
		head: 'Watching from a train going the other way',
		cap1: 'A curve 10 m across,',
		cap2: 'landing in your hand.',
		frame: 'other train'
	}
};

function watch(w: Watcher) {
	const d = WATCHERS[w];
	const shift = d.side * S; // how far the carriage moves in 1 s, in this frame
	const left = X0 - 100 + shift;
	return {
		scene: {
			entities: {
				head: text(400, 45, d.head, { size: 20 }),
				...track(),
				...carriage(X0 - 100, 0, 'gcar', shift > 0 ? 0.3 : 0),
				...carriage(left, 0),
				...person(X0 + shift, 0),
				...trail((t) => d.side * t, 0),
				...velocityArrow(left + 40, d.side, shift > 0 ? `${d.side} m/s` : ''),
				cap1: text(400, 390, d.cap1, { size: 18 }),
				cap2: text(400, 416, d.cap2, { size: 16, tone: 'muted' })
			}
		},
		metrics: { frame: d.frame, side: `${d.side} m/s`, land: 'in your hand', fall: '?' }
	};
}

// ── Step 4: two rulers ─────────────────────────────────────────────────────
const DY4 = -30; // the carriage sits a little higher to make room for the rulers
const r1 = (v: number) => String(Math.round(v * 10) / 10);

function rulers(t: number) {
	const shift = V * t * S;
	const left = X0 - 100 + shift;
	const trainX = X0 - 110 + shift; // the train ruler's −2 m end
	return {
		scene: {
			entities: {
				...track(DY4),
				...carriage(left, DY4),
				...person(X0 + shift, DY4),
				...trail((s) => V * s, DY4, t),
				...velocityArrow(left + 40, V, '5 m/s', 'ink', DY4),
				tRule: numberLine({
					x: trainX,
					y: 345,
					width: 330,
					min: -2,
					max: 4,
					step: 1,
					tone: 'blue'
				}),
				tRuleL: text(trainX + 340, 345, 'train', { size: 14, anchor: 'start', tone: 'blue' }),
				pRule: numberLine({ x: X0, y: 392, width: 550, min: 0, max: 10, step: 1 }),
				pRuleL: text(X0 + 560, 392, 'platform', { size: 14, anchor: 'start' }),
				work: panel(
					480,
					30,
					295,
					[`time: ${r1(t)} s`, `platform ruler: $x$ = ${r1(V * t)} m`, `train ruler: $x'$ = 0 m`],
					{ title: 'Where is the ball?', size: 16 }
				)
			}
		},
		metrics: { frame: 'platform', side: '5 m/s', land: 'in your hand', fall: '?' }
	};
}

// ── Steps 5 and 8: two small views ─────────────────────────────────────────
const MS = 40;
interface MiniAt {
	/** Hand position of the train view and of the platform view. */
	a: [number, number];
	b: [number, number];
}

function miniViews(at: MiniAt): Entities {
	const out: Entities = {
		aT: text(at.a[0], at.a[1] - 90, 'seen from the train', { size: 15 }),
		aFloor: segment(at.a[0] - 60, at.a[1] + 25, at.a[0] + 60, at.a[1] + 25, { width: 2 }),
		bT: text(at.b[0] + 2.5 * MS, at.b[1] - 90, 'seen from the platform', { size: 15 }),
		bFloor: segment(at.b[0] - 30, at.b[1] + 25, at.b[0] + 5 * MS + 30, at.b[1] + 25, { width: 2 })
	};
	TIMES.forEach((t, i) => {
		out[`a${i}`] = counter(at.a[0], at.a[1] - height(t) * MS, { r: 4, tone: 'accent', alpha: 0.6 });
		out[`b${i}`] = counter(at.b[0] + V * t * MS, at.b[1] - height(t) * MS, {
			r: 4,
			tone: 'accent',
			alpha: 0.6
		});
	});
	return out;
}

// ── Step 6: Earth ──────────────────────────────────────────────────────────
function earthScene(): Entities {
	const a = (60 * Math.PI) / 180;
	return {
		earth: circle(200, 240, 120, { tone: 'blue', filled: true }),
		earthL: text(200, 250, 'Earth', { size: 18 }),
		you: counter(200 + 120 * Math.cos(a), 240 - 120 * Math.sin(a), { r: 7, tone: 'accent' }),
		youL: text(250, 160, 'you', { size: 15, anchor: 'end', tone: 'accent' }),
		spin: arc(200, 240, 145, 150, 30, { arrow: true, tone: 'accent' }),
		spinL: text(200, 74, 'spin: about 410 m/s (Delhi)', { size: 15, tone: 'accent' }),
		orbit: segment(80, 385, 320, 385, { width: 3, arrow: 'end', tone: 'result' }),
		orbitL: text(200, 410, 'about 30 km/s round the Sun', { size: 15, tone: 'result' }),
		work: panel(
			400,
			120,
			375,
			[
				'about 410 m/s as Earth spins',
				'about 30 km/s round the Sun',
				'yet you feel perfectly still'
			],
			{ title: 'Right now, you move at', size: 17, highlight: 2 }
		)
	};
}

// ── Step 7: the train speeds up ────────────────────────────────────────────
const A = 2; // m/s² — the ball drifts back ½·A·t² = t² m, seen from the train

function speedingUp(revealed: boolean) {
	return {
		scene: {
			entities: {
				head: text(400, 45, 'Watching from the train (speeding up)', { size: 20 }),
				...track(),
				...carriage(X0 - 100, 0),
				...person(X0, 0),
				...trail((t) => -0.5 * A * t * t, 0, revealed ? 1 : 0, revealed),
				...velocityArrow(40, A * 5, 'speeding up: 2 m/s faster each second', 'error'),
				...(revealed
					? {
							gapA: segment(X0 - S, 368, X0, 368, { width: 2.5, arrow: 'both', tone: 'result' }),
							gapL: text(X0 - S / 2, 392, '1 m', { size: 16, tone: 'result' }),
							cap1: text(520, 250, '1 m behind your hand', { size: 22, tone: 'result' })
						}
					: { q: text(520, 250, 'lands where?', { size: 36, tone: 'unknown' }) })
			}
		},
		metrics: {
			frame: 'train',
			side: revealed ? 'drifts back' : '?',
			land: revealed ? '1 m behind' : '?',
			fall: '9.8 m/s²'
		}
	};
}

const lesson: LessonInput = {
	id: 'frames-of-reference',
	title: 'Frames of reference: who is really moving?',
	summary:
		'Toss a ball up on a moving train and it lands back in your hand. To someone on the platform it flew 5 m. Who is right?',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['relative-velocity', 'newtons-first-law'],
	metrics: [
		{ key: 'frame', label: 'Watching from' },
		{ key: 'side', label: 'Ball sideways' },
		{ key: 'land', label: 'Lands' },
		{ key: 'fall', label: 'Falls at' }
	],
	goals: [
		{ text: 'Predict where a ball tossed up in a smoothly moving train lands', step: 2 },
		{ text: 'See that the ball’s path and speed depend on who is watching', step: 3 },
		{
			text: "Change positions and speeds from one frame to another: $x' = x - vt$, $u' = u - v$",
			step: 5
		},
		{ text: 'Tell steady motion, which can’t be felt, from speeding up, which can', step: 7 }
	],
	steps: [
		{
			short: 'A ball on a train',
			chapter: 'problem',
			title: 'Where will the ball land?',
			body: [
				'You are on a train gliding out of a station at a steady <b>5 m/s</b> (18 km/h). The ride is perfectly smooth. You toss a ball straight up at 4.9 m/s.',
				'The ball is in the air for 1.0 s. In that second the train moves 5 m along the track. <b>Where does the ball come down?</b>'
			],
			callout: {
				kind: 'concept',
				text: '“Steady” means the train keeps the same speed in the same direction: it is not speeding up, slowing down or turning.'
			},
			changes: ['+ train carriage, moving at 5 m/s', '+ you, tossing a ball up'],
			metrics: { frame: 'platform', side: '?', land: '?', fall: '?' },
			scene: {
				entities: {
					...atToss(),
					...velocityArrow(X0 - 60, V, '5 m/s'),
					toss: segment(X0, BALL_Y - 14, X0, BALL_Y - 64, {
						width: 2.5,
						arrow: 'end',
						dashed: true,
						tone: 'accent'
					}),
					tossL: text(205, 225, '4.9 m/s up', { size: 15, anchor: 'start', tone: 'accent' }),
					q1: text(520, 110, 'The train glides at a steady 5 m/s.', { size: 17 }),
					q2: text(520, 140, 'You toss the ball straight up.', { size: 17 }),
					q: text(520, 240, 'lands where?', { size: 36, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Behind, or in hand?',
			chapter: 'predict',
			title: 'Where does it come down?',
			body: [
				'The train moves 5 m while the ball is in the air. Does the ball fall behind your hand, into it, or in front of it?'
			],
			revealBody: [
				'It lands <b>in your hand</b>, exactly as if the train were standing still.',
				'When you let go, the ball was already moving forward at 5 m/s, along with you and the train. Nothing slows it down sideways, so it <b>keeps</b> that 5 m/s and stays right above your hand the whole time.'
			],
			callout: {
				kind: 'warn',
				text: 'Nothing pushes the ball forward to keep up with the train. It keeps its forward speed by itself: that is Newton’s first law. (Air inside the carriage moves with the train, so it doesn’t hold the ball back.)'
			},
			changes: [
				'− speed arrow',
				'+ three possible landing places',
				'~ (after you answer) the ball’s path appears'
			],
			metrics: trainSeat(false).metrics,
			predict: {
				question: 'The ball comes down…',
				choices: [
					{
						text: 'behind your hand: the train moves on while the ball is in the air',
						hint: 'The ball was moving forward at 5 m/s with you before you let go. What could slow it down sideways?'
					},
					{ text: 'in your hand', correct: true },
					{
						text: 'in front of your hand',
						hint: 'Nothing pushes the ball forward faster than the train. It keeps the speed it already had.'
					},
					{
						text: 'behind you if the train is fast, in your hand if it is slow',
						hint: 'At any steady speed, the ball keeps the train’s speed, so speed doesn’t change the answer.'
					}
				]
			},
			scene: trainSeat(false).scene,
			live: ({ revealed }) => trainSeat(revealed === true)
		},
		{
			short: 'Who is watching?',
			chapter: 'explore',
			title: 'One ball, three paths',
			body: [
				'Switch between three watchers. Each one measures from where they are, with their own ruler and clock. That viewpoint is called a <b>frame of reference</b>.',
				'The ball’s path is a straight line, a short curve or a long curve, depending on who is watching. But every watcher agrees on what happens: the ball rises 1.2 m, stays up 1.0 s and <b>lands in your hand</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Asking which path is the “real” one has no answer. Each is correct in its own frame.'
			},
			changes: ['− cards', '+ switch between three watchers', '~ the trail redrawn in each frame'],
			metrics: watch('train').metrics,
			interact: {
				kind: 'toggle',
				key: 'who',
				label: 'Watching from',
				value: 'train',
				options: [
					{ value: 'train', label: 'The train' },
					{ value: 'platform', label: 'The platform' },
					{ value: 'other', label: 'Other train' }
				]
			},
			scene: watch('train').scene,
			live: (v) => {
				const k = String(v.who);
				return watch(k === 'platform' || k === 'other' ? k : 'train');
			}
		},
		{
			short: 'Two rulers',
			chapter: 'explore',
			title: 'Two rulers, one ball',
			body: [
				'Drag the time slider. The platform ruler is fixed to the ground. The train ruler is fixed to the train and slides along with it at 5 m/s.',
				'Read the ball’s position on each. On the platform ruler it goes 0, 2.5, 5 m. On the train ruler it <b>stays at 0</b>, right above the train ruler’s zero. Same ball, same moment, different numbers.'
			],
			callout: {
				kind: 'tip',
				text: "Physicists put a dash on numbers measured in the moving frame: $x'$ is said “x dash” (or “x prime”)."
			},
			changes: ['− the frame switch', '+ a platform ruler and a train ruler', '+ time slider'],
			metrics: rulers(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 1, step: 0.1, value: 0.5 }]
			},
			scene: rulers(0.5).scene,
			live: (v) => rulers(Math.max(0, Math.min(1, Number(v.t))))
		},
		{
			short: 'Changing frames',
			chapter: 'derive',
			title: 'Positions and speeds change; falling doesn’t',
			body: [
				"The train ruler’s zero is $vt$ ahead of the platform’s zero, so a position on the train ruler is $x' = x - vt$. A speed changes the same way: $u' = u - v$. At the toss, the platform even sees a faster ball, 7.0 m/s instead of 4.9 m/s.",
				'But the ball’s <b>speed changes</b> by the same 9.8 m/s every second in both frames, because subtracting a steady $v$ from every speed doesn’t change the differences. So the acceleration is the same, the forces are the same, and <b>Newton’s laws work the same in both frames</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A frame where Newton’s first law works (nothing speeds up unless a force acts) is called an inertial frame. Any frame moving steadily past an inertial frame is inertial too.'
			},
			changes: [
				'− rulers',
				'+ the two views side by side',
				'+ working: x′ = x − vt, u′ = u − v, a′ = a'
			],
			metrics: {
				frame: 'train and platform',
				side: '0 and 5 m/s',
				land: 'in your hand',
				fall: '9.8 m/s²'
			},
			scene: {
				entities: {
					...miniViews({ a: [150, 190], b: [380, 190] }),
					work: panel(
						60,
						240,
						680,
						[
							"position: $x' = x - vt$: at 1 s, $x' = 5 - 5 \\times 1 = 0$ m",
							"speed: $u' = u - v$: sideways, $5 - 5 = 0$ m/s",
							'toss speed: 4.9 m/s (train), $\\sqrt{5^2 + 4.9^2} = 7.0$ m/s (platform)',
							"falling: $a' = a = 9.8\\ \\text{m/s}^2$ in both frames"
						],
						{ size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Who is really moving?',
			chapter: 'insight',
			title: 'You can’t feel a steady speed',
			body: [
				'Galileo noticed this 400 years ago, below the deck of a ship: drops fall, fish swim and balls bounce just the same whether the ship is moored or sailing smoothly. <b>No experiment inside can tell a steady speed from standing still.</b>',
				'Even now, sitting in Delhi, Earth’s spin carries you at about 410 m/s, and Earth carries you round the Sun at about 30 km/s. You feel none of it. (Earth’s turns are so gentle that you can’t feel them either.)'
			],
			callout: {
				kind: 'warn',
				text: 'There is no “truly at rest”. Every speed is measured from some frame, and all steady frames are equally good. “Who is really moving?” has no answer.'
			},
			changes: ['− train pictures', '+ Earth, with your speeds', '+ speeds panel'],
			metrics: { frame: 'any steady frame', side: '—', land: 'in your hand', fall: '9.8 m/s²' },
			scene: { entities: earthScene() }
		},
		{
			short: 'Speeding up',
			chapter: 'predict',
			title: 'What if the train speeds up?',
			body: [
				'Now the driver speeds up: the train gains 2 m/s every second while the ball is in the air for 1.0 s. Seen from your seat, where does the ball come down?'
			],
			revealBody: [
				'It comes down <b>1 m behind your hand</b>. The ball keeps the 5 m/s it had when you let go, so it goes 5 m. Your hand, speeding up, goes 6 m.',
				'Inside the train, the ball seems pushed backwards with nothing pushing it. Newton’s first law fails here: a speeding-up train is <b>not an inertial frame</b>. That is why you can feel speeding up, but never a steady speed.'
			],
			changes: [
				'− Earth',
				'+ the carriage, now speeding up',
				'~ (after you answer) the curved path, 1 m behind your hand'
			],
			metrics: speedingUp(false).metrics,
			predict: {
				question: 'With the train speeding up, the ball comes down…',
				choices: [
					{
						text: 'in your hand, as before',
						hint: 'Your hand speeds up after you let go, but nothing speeds the ball up.'
					},
					{ text: '1 m behind your hand', correct: true },
					{
						text: '1 m in front of your hand',
						hint: 'The train, not the ball, is gaining speed. Which gets ahead?'
					},
					{
						text: '5 m behind your hand: the train has moved on 5 m',
						hint: 'The ball still has the 5 m/s it had when you let go. Only the extra speed the train gains counts: $\\tfrac{1}{2} \\times 2 \\times 1^2 = 1$ m.'
					}
				]
			},
			scene: speedingUp(false).scene,
			live: ({ revealed }) => speedingUp(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>frame of reference</b> is a viewpoint with its own ruler and clock.</li><li>Positions and speeds depend on the frame: $x\' = x - vt$ and $u\' = u - v$.</li><li>Accelerations are the same in all steady frames, so <b>Newton’s laws work the same</b> in all of them.</li><li>No experiment can tell a steady speed from rest: there is no “truly at rest”.</li><li>Speeding up, slowing down or turning <b>can</b> be felt: those frames are not inertial.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: "Next: light breaks the rule $u' = u - v$. Everyone measures the same speed of light, however fast they move."
			},
			changes: ['− carriage', '+ the two views', '+ recap card'],
			metrics: { frame: 'any steady frame', side: '—', land: 'in your hand', fall: '9.8 m/s²' },
			scene: {
				entities: {
					...miniViews({ a: [150, 170], b: [60, 345] }),
					rules: panel(
						330,
						50,
						445,
						[
							'Frame: a viewpoint with a ruler and a clock',
							"$x' = x - vt$ and $u' = u - v$",
							"$a' = a$: Newton’s laws hold in steady frames",
							'No one is truly at rest',
							'Speeding up or turning can be felt'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A train moves at 20 m/s. You walk towards its front at 1.5 m/s. How fast are you moving, measured from the platform?',
			answer: 21.5,
			unit: 'm/s',
			explain: "$u = u' + v = 1.5 + 20 = 21.5$ m/s."
		},
		{
			kind: 'choice',
			question: 'You are in a closed carriage with no windows. Which of these could you feel?',
			choices: [
				{ text: 'moving at a steady 30 m/s' },
				{ text: 'standing still' },
				{ text: 'the train going round a curve', correct: true },
				{ text: 'moving at a steady 60 m/s' }
			],
			explain:
				'Turning is a change of velocity, so that frame is not inertial; any steady speed feels exactly like rest.'
		},
		{
			kind: 'choice',
			question:
				'A ball is dropped inside a train moving at a steady speed. Compared with a platform watcher, a passenger measures the ball’s acceleration as…',
			choices: [
				{ text: 'bigger' },
				{ text: 'smaller' },
				{ text: 'the same', correct: true },
				{ text: 'zero' }
			],
			explain:
				'Speeds differ between steady frames, but accelerations are the same, so Newton’s laws work the same in both.'
		}
	]
};

export default lesson;
