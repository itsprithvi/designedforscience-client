import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: Newton's first law (the lesson id newtons-first-law is taken, so
 * this is newtons-first-law-simplified).
 * No physics kit: balls are counters, forces are thick arrowed segments with
 * the tail on the object, the car and Voyager are rects, polygons and circles.
 * The ball keeps the id `ball` so it slides between steps.
 *
 * Numbers (checked with python3):
 * Step 1 strobe: v 6 m/s, slowing 1.5 m/s², dots each 1 s: 0, 5.25, 9,
 * 11.25, 12 m; 40 units per metre from x 120.
 * Step 4: start 4 m/s; stopping distance v² ÷ 2a: a 4 → 2 m, 2 → 4 m,
 * 1 → 8 m, 0.5 → 16 m; time v ÷ a: 1, 2, 4, 8 s. Track 0–40 m, 16 units/m from x 110.
 * Voyager 1: launched 1977, about 17 km/s relative to the Sun.
 */

type Entities = Record<string, Entity>;

const GROUND = 330;
const BALL_R = 18;

const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

/** A "common idea" tag: a tinted box with a small heading and the claim. */
const tag = (x: number, y: number, w: number, claim: string): Entities => ({
	tagBox: rect(x, y, w, 84, { tone: 'error', fill: 0.1, width: 1.5 }),
	tagHead: text(x + w / 2, y + 22, 'COMMON IDEA', { size: 14, tone: 'error' }),
	tagText: text(x + w / 2, y + 56, claim, { size: 19 })
});

// ── Step 1 and 3: a kicked ball on grass ────────────────────────────────────
const KICK_D = [0, 5.25, 9, 11.25, 12]; // metres at 0, 1, 2, 3, 4 s
const kickX = (i: number) => 120 + (KICK_D[i] ?? 0) * 40; // 120 … 600
const MID_X = kickX(2); // 480

function grass(): Entities {
	return {
		ground: rect(40, GROUND, 720, 22, { tone: 'teal', fill: 0.35, width: 1.5 }),
		groundL: text(400, GROUND + 50, 'grass', { size: 16, tone: 'muted', bold: false }),
		kicker: counter(66, GROUND - 30, { style: 'person', r: 30, tone: 'blue' })
	};
}

/** The kicked ball, shown at stroboscope position `at` (0–4) with ghosts before it. */
function kicked(at: number): Entities {
	const e: Entities = {};
	for (let i = 0; i < at; i++)
		e[`g${i}`] = counter(kickX(i), GROUND - 10, { r: 10, tone: 'accent', opacity: 0.35 });
	e.ball = counter(kickX(at), GROUND - BALL_R, { r: BALL_R, tone: 'accent' });
	return e;
}

// ── Step 2 and 8: the law itself ────────────────────────────────────────────
const LAW_Y = 190;
const LAW_XS = [80, 200, 320, 440, 560];

function law(caption: string): Entities {
	const e: Entities = {
		lawT: text(400, 50, caption, { size: 22, tone: 'result' }),
		track: segment(40, LAW_Y + BALL_R, 760, LAW_Y + BALL_R, { width: 3, tone: 'blue' }),
		trackL: text(400, LAW_Y + 48, 'imagine: no friction, no air', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		ball: counter(680, LAW_Y, { r: BALL_R, tone: 'accent' }),
		v: force(705, LAW_Y, 765, LAW_Y, 'blue'),
		moveL: text(400, LAW_Y - 52, 'moving: same speed, same direction, equal gaps', {
			size: 17,
			tone: 'blue'
		}),
		rest: counter(400, 360, { r: BALL_R, tone: 'teal' }),
		restFloor: segment(300, 378, 500, 378, { width: 3, tone: 'blue' }),
		restL: text(400, 408, 'still: stays still', { size: 17, tone: 'teal' })
	};
	LAW_XS.forEach((x, i) => {
		e[`g${i}`] = counter(x, LAW_Y, { r: 16, tone: 'accent', opacity: 0.3 });
	});
	return e;
}

// ── Step 4: how far does it slide? ──────────────────────────────────────────
const V0 = 4; // m/s
const TRACK_X = 110;
const PX_M = 16; // scene units per metre (40 m = 640)
const SLIDE_Y = 300;

function slide(aRaw: number) {
	const a = [0, 0.5, 1, 2, 4].reduce((b, s) => (Math.abs(s - aRaw) < Math.abs(b - aRaw) ? s : b));
	const stops = a > 0;
	const d = stops ? (V0 * V0) / (2 * a) : 40;
	const x = TRACK_X + d * PX_M;
	const e: Entities = {
		track: rect(TRACK_X - 30, SLIDE_Y + 16, 680, 14, { tone: 'blue', fill: 0.2, width: 1.5 }),
		// A puck seen from the side: 30 × 14, its middle at x.
		start: rect(TRACK_X - 15, SLIDE_Y + 2, 30, 14, { tone: 'ink', fill: 0.3, width: 1.5 }),
		puck: rect(x - 15, SLIDE_Y + 2, 30, 14, { tone: 'ink', fill: 0.85, width: 1.5 })
	};
	for (let m = 0; m <= 40; m += 10) {
		e[`tk${m}`] = segment(TRACK_X + m * PX_M, SLIDE_Y + 30, TRACK_X + m * PX_M, SLIDE_Y + 40, {
			width: 2
		});
		e[`tl${m}`] = text(TRACK_X + m * PX_M, SLIDE_Y + 62, `${m} m`, {
			size: 15,
			tone: 'muted',
			bold: false
		});
	}
	if (stops) {
		e.dist = segment(TRACK_X, SLIDE_Y - 50, x, SLIDE_Y - 50, {
			width: 2.5,
			arrow: 'both',
			tone: 'result'
		});
		e.distL = text(Math.max(170, (TRACK_X + x) / 2), SLIDE_Y - 78, `stops after ${d} m`, {
			size: 18,
			tone: 'result'
		});
		// Friction acts while it slides: drawn on the starting puck.
		e.f = force(TRACK_X - 15, SLIDE_Y + 9, TRACK_X - 28 - 15 * a, SLIDE_Y + 9, 'error');
		e.fL = text(58, SLIDE_Y - 30, 'friction', { size: 15, tone: 'error' });
	} else {
		e.v = force(690, SLIDE_Y - 50, 770, SLIDE_Y - 50, 'blue');
		e.distL = text(450, SLIDE_Y - 78, 'no friction: it never slows down', {
			size: 18,
			tone: 'result'
		});
	}
	e.note = text(400, 70, `starts at ${V0} m/s every time`, { size: 18, tone: 'muted' });
	return {
		scene: { entities: e },
		metrics: {
			a: `${a} m/s²`,
			d: stops ? `${d} m` : 'never stops',
			t: stops ? `${V0 / a} s` : 'never'
		}
	};
}

// ── Step 5: steady speed in a car ───────────────────────────────────────────
function car(): Entities {
	return {
		road: segment(40, 340, 760, 340, { width: 4 }),
		body: rect(300, 260, 220, 50, { tone: 'blue', fill: 0.4, width: 2 }),
		cabin: polygon([340, 260, 370, 215, 460, 215, 490, 260], {
			tone: 'blue',
			fill: 0.2,
			width: 2
		}),
		w1: circle(345, 315, 24, { tone: 'ink', filled: true }),
		w2: circle(475, 315, 24, { tone: 'ink', filled: true }),
		fwd: force(520, 285, 620, 285, 'result'),
		fwdL: text(610, 238, 'road on tyres: 500 N', { size: 16, tone: 'result' }),
		back: force(300, 285, 200, 285, 'error'),
		backL: text(210, 238, 'air + road drag: 500 N', { size: 16, tone: 'error' }),
		net: text(410, 110, 'net force = 500 N − 500 N = 0', { size: 22, tone: 'result' }),
		netL: text(410, 150, 'so the speed stays at 60 km/h', { size: 18 })
	};
}

// ── Step 6: Voyager 1 ───────────────────────────────────────────────────────
function voyager(): Entities {
	return {
		sun: circle(70, 225, 40, { tone: 'given', filled: true }),
		sunL: text(70, 300, 'Sun', { size: 16 }),
		path: segment(120, 225, 520, 225, { width: 2, dashed: true, tone: 'muted' }),
		dish: polygon([560, 185, 590, 225, 560, 265], { tone: 'muted', fill: 0.5, width: 2 }),
		probe: rect(590, 210, 40, 30, { tone: 'muted', fill: 0.4, width: 2 }),
		boom: segment(630, 225, 660, 200, { width: 2 }),
		vv: force(600, 160, 740, 160, 'blue'),
		vvL: text(670, 132, 'about 17 km/s', { size: 17, tone: 'blue' }),
		vName: text(600, 300, 'Voyager 1, launched 1977', { size: 18 }),
		vNote: text(600, 335, 'no engine pushing it along', { size: 16, tone: 'result' }),
		puck: rect(120, 380, 50, 14, { tone: 'ink', fill: 0.8 }),
		puckV: force(180, 387, 250, 387, 'blue'),
		puckL: text(270, 387, 'a puck on ice also glides a long way', {
			size: 16,
			anchor: 'start',
			bold: false
		})
	};
}

// ── Step 7: myth against the law ────────────────────────────────────────────
function versus(): Entities {
	return {
		myth: panel(
			30,
			40,
			360,
			['moving needs a push', 'no push → it stops', 'more push → more speed'],
			{
				title: 'COMMON IDEA',
				size: 18
			}
		),
		newton: panel(
			410,
			40,
			360,
			['moving needs no push', 'a net force changes the velocity', 'no net force → no change'],
			{ title: 'NEWTON’S FIRST LAW', size: 18 }
		),
		mBall: counter(140, 320, { r: BALL_R, tone: 'accent' }),
		mPush: force(160, 320, 260, 320, 'muted'),
		mX1: segment(185, 295, 245, 345, { width: 4, tone: 'error' }),
		mX2: segment(185, 345, 245, 295, { width: 4, tone: 'error' }),
		mL: text(200, 385, 'no “force of motion”', { size: 16, tone: 'error' }),
		ball: counter(600, 320, { r: BALL_R, tone: 'accent' }),
		f: force(580, 320, 500, 320, 'error'),
		fL: text(540, 290, 'friction', { size: 15, tone: 'error' }),
		v: force(620, 320, 690, 320, 'blue'),
		vL: text(655, 290, 'velocity', { size: 15, tone: 'blue' }),
		nL: text(590, 385, 'force backwards → slows down', { size: 16, tone: 'result' })
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['newtons-first-law', 'balanced-forces', 'friction'],
	lesson: {
		id: 'newtons-first-law-simplified',
		title: 'Newton’s first law: moving needs no push',
		summary:
			'Most of us feel that a moving thing needs a push to keep going. Newton said the opposite: it keeps going until something stops it.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what Newton’s first law really says', step: 2 },
			{ text: 'Explain why a kicked ball stops', step: 3 },
			{ text: 'See that less friction means a longer slide', step: 4 },
			{ text: 'Explain why steady speed needs zero net force', step: 5 }
		],
		metrics: [
			{ key: 'a', label: 'Friction’s slowing' },
			{ key: 'd', label: 'Slides for' },
			{ key: 't', label: 'Time to stop' }
		],
		steps: [
			{
				short: 'The usual picture',
				chapter: 'problem',
				title: 'Why does a kicked ball stop?',
				body: [
					'You kick a ball across the grass. It rolls, slows down and stops. It feels as if the ball <b>ran out of push</b>.',
					'The Greek thinker Aristotle, about 2,300 years ago, taught the same: a moving thing needs something to keep pushing it. Most people still feel this way. Newton’s first law says it is wrong.'
				],
				changes: ['+ a kicked ball slowing to a stop', '+ the common idea'],
				scene: {
					entities: {
						...grass(),
						...kicked(4),
						...tag(400, 60, 360, '“It ran out of push.”'),
						why: text(600, 250, 'Why did it stop?', { size: 18, tone: 'unknown' })
					}
				}
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Things keep doing what they are doing',
				body: [
					'Newton’s first law: <b>an object keeps the same velocity (same speed, same direction) unless a net force acts on it.</b>',
					'A <i>net force</i> is what is left when all the pushes and pulls on it are added up. If that is zero, a still thing stays still, and a moving thing keeps moving in a straight line at a steady speed.'
				],
				callout: {
					kind: 'insight',
					text: 'Keeping going is free. A force is needed only to <b>change</b> the motion: to speed it up, slow it down or turn it.'
				},
				changes: ['− the grass', '+ a ball on a perfectly smooth track', '+ a ball at rest'],
				scene: { entities: law('No net force → the velocity stays the same') }
			},
			{
				short: 'Why it stops',
				chapter: 'explore',
				title: 'Something pushes back',
				body: [
					'Back to the grass. The ball does not run out of anything. <b>The grass and the air push back on it</b>, against its motion.',
					'Nothing balances that backward force, so there is a net force and the velocity changes: the ball slows down until it stops. Take that force away and nothing would slow it.'
				],
				changes: ['+ the ball halfway', '+ the backward force on it'],
				scene: {
					entities: {
						...grass(),
						...kicked(2),
						f: force(MID_X - BALL_R, GROUND - BALL_R, MID_X - 90, GROUND - BALL_R, 'error'),
						fL: text(MID_X - 60, GROUND - 60, 'grass and air push back', {
							size: 16,
							tone: 'error'
						}),
						vel: force(MID_X + BALL_R, GROUND - BALL_R, MID_X + 70, GROUND - BALL_R, 'blue'),
						velL: text(MID_X + 80, GROUND - BALL_R, 'velocity', {
							size: 16,
							anchor: 'start',
							tone: 'blue'
						}),
						note: text(400, 100, 'The backward force is what changes its velocity.', {
							size: 19,
							tone: 'result'
						})
					}
				}
			},
			{
				short: 'Less friction',
				chapter: 'explore',
				title: 'Turn the friction down',
				body: [
					'A puck starts at 4 m/s each time. Drag the slider to choose how hard friction slows it: 2 m/s² means it loses 2 m/s of speed every second.',
					'Halve the friction and it slides twice as far. At zero, nothing slows it, and it <b>never stops</b>. Real surfaces never get to zero, but ice comes fairly close.'
				],
				callout: {
					kind: 'tip',
					text: 'Stopping distance $= v^2 \\div 2a$: with $v = 4$ m/s and $a = 2$ m/s², $16 \\div 4 = 4$ m.'
				},
				changes: ['− the grass', '+ a track marked in metres', '+ a friction slider'],
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'a',
							label: 'Friction’s slowing (m/s²)',
							min: 0,
							max: 4,
							value: 2,
							snaps: [0, 0.5, 1, 2, 4]
						}
					]
				},
				metrics: slide(2).metrics,
				scene: slide(2).scene,
				live: (vars) => slide(Number(vars.a))
			},
			{
				short: 'Steady speed',
				chapter: 'derive',
				title: 'A car at a steady speed',
				body: [
					'A car cruises at a steady 60 km/h. The road pushes its tyres forward. Air and road drag push it back. When the two are equal, the <b>net force is zero</b>.',
					'So the engine is not there to keep the car moving. It is there to cancel the drag. Switch it off and the drag wins: the car slows. (500 N is an example size.)'
				],
				changes: ['− the track', '+ a car with two equal forces'],
				scene: { entities: car() }
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'A spacecraft that never stops',
				body: [
					'Voyager 1 was launched in 1977. Its rockets stopped pushing it long ago, yet it still moves away from the Sun at <b>about 17 km/s</b>. Out there, almost nothing pushes back.',
					'The Sun’s gravity, now very weak, slows it only slightly. On Earth, an ice-hockey puck shows the same idea: ice gives very little friction, so it glides far.'
				],
				changes: ['− the car', '+ Voyager 1 coasting', '+ a puck on ice'],
				scene: { entities: voyager() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Two mix-ups to drop',
				body: [
					'Things on Earth do stop, but never because a “push wore off”. A force (friction, air, a wall) always does it.',
					'And “no net force” does not mean “no forces”. The cruising car has big forces on it. They just add up to zero.'
				],
				callout: {
					kind: 'warn',
					text: 'There is no “force of motion” carried inside a moving object. Inertia is not a force: it is the tendency of every object to keep its velocity.'
				},
				changes: ['− Voyager', '+ the common idea next to Newton’s law'],
				scene: { entities: versus() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>With no net force, an object keeps its velocity: still stays still, moving keeps moving.</li><li>A force is needed to change motion, not to keep it.</li><li>Things on Earth stop because friction and air push back on them.</li><li>Steady speed means the forces balance (net force zero), not that there are none.</li></ul>'
				],
				changes: ['+ the law, once more'],
				scene: { entities: law('Velocity changes only when a net force acts') }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'An ice-hockey puck slides across the ice after leaving the stick. Which horizontal forces act on it?',
				choices: [
					{ text: 'A forward push from the stick that slowly wears off' },
					{
						text: 'Only small backward forces: friction from the ice and drag from the air',
						correct: true
					},
					{ text: 'A forward force exactly equal to friction' },
					{ text: 'None at all, so it will never slow down' }
				],
				explain:
					'Once the puck leaves the stick, nothing pushes it forward; it keeps going by itself, and the small backward forces slowly slow it.'
			},
			{
				kind: 'choice',
				question:
					'A spacecraft far from every star and planet moves at 10 km/s with its engines off. What happens next?',
				choices: [
					{ text: 'It slowly slows down and stops' },
					{ text: 'It speeds up' },
					{ text: 'It keeps moving at 10 km/s in the same direction', correct: true }
				],
				explain: 'With no net force on it, its velocity stays the same: that is Newton’s first law.'
			},
			{
				kind: 'choice',
				question:
					'A car drives at a steady 80 km/h along a straight road. What is the net force on it?',
				choices: [
					{ text: 'Zero: the forward and backward forces balance', correct: true },
					{ text: 'Forward, or it would slow down' },
					{ text: 'Backward, because drag is always bigger' },
					{ text: 'It depends on how heavy the car is' }
				],
				explain:
					'Steady speed in a straight line means the velocity is not changing, so the forces on the car add up to zero.'
			}
		]
	}
};

export default study;
