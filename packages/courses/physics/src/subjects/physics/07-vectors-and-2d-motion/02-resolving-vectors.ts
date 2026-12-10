import type { Entity } from '@dfs/engine';
import {
	angle,
	counter,
	grid,
	panel,
	segment,
	sx,
	sy,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-vectors-and-2d-motion/02-resolving-vectors.md
 * No physics kit yet: the suitcase, Meera and the ball are counters, the
 * strap, floor and ground are segments. Forces live on the frame of
 * vectors-in-physics (4 scene units per newton), so the suitcase sits at the
 * origin, scene (160, 300). Persistent ids: case, strap, meera, vF (the
 * pull), vFx / vFy (its components), fxL / fyL (their labels), ang, right.
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const PULL = 50; // N
const THETA = 30; // °
const rad = (d: number) => (d * Math.PI) / 180;
const comps = (t: number) => [PULL * Math.cos(rad(t)), PULL * Math.sin(rad(t))] as const;
const [FX, FY] = comps(THETA); // 43.30 N, 25.00 N
const f1 = (n: number) => (Math.abs(n) < 0.05 ? 0 : n).toFixed(1);
/** "43.3 N", "25 N", "0 N". */
const N = (n: number) => `${Number(f1(n))} N`;

const BALL = 20; // m/s
const BX = BALL * Math.cos(rad(THETA)); // 17.32 m/s
const BY = BALL * Math.sin(rad(THETA)); // 10 m/s
const MS = (n: number) => `${Number(f1(n))} m/s`;

// ---- Layout: the force frame ----
const F: Frame = { x: 80, y: 60, w: 400, h: 320, xmin: -20, xmax: 80, ymin: -20, ymax: 60 };
const OX = sx(F, 0); // 160
const OY = sy(F, 0); // 300
const FLOOR = 321;

const paper = (): Entities => ({
	paper: grid(80, 60, 8, 10, { cell: 40 }),
	key: text(280, 40, '1 square = 10 N', { size: 16, tone: 'muted' })
});

const suitcase = (): Entities => ({
	floor: segment(40, FLOOR, 480, FLOOR, { width: 3, tone: 'muted' }),
	case: counter(OX, OY, { style: 'suitcase', r: 24 })
});

/** Strap and Meera along the 30° line; `alpha` fades them. */
const meera = (alpha = 1): Entities => {
	const c = Math.cos(rad(THETA));
	const s = Math.sin(rad(THETA));
	return {
		strap: segment(OX, OY, OX + 248 * c, OY - 248 * s, { width: 1.5, tone: 'muted', alpha }),
		meera: counter(OX + 266 * c, OY - 266 * s, { style: 'person', r: 20, tone: 'blue', alpha }),
		meeraL: text(OX + 266 * c + 28, OY - 266 * s, 'Meera', { size: 16, anchor: 'start', alpha })
	};
};

/** The pull at `t` degrees, its angle mark and (optionally) its components. */
function pull(t: number, parts: false | { fx: string; fy: string }): Entities {
	const [fx, fy] = comps(t);
	const out: Entities = {
		vF: vector(F, [0, 0], [fx, fy], {
			tone: 'result',
			width: 5,
			label: N(PULL),
			labelAt: 0.55
		}),
		...(t > 0 ? { ang: angle(OX, OY, 0, t, { r: 60, label: `${t}°`, tone: 'accent' }) } : {})
	};
	if (parts) {
		const tipX = sx(F, fx);
		out.vFx = vector(F, [0, 0], [fx, 0], { tone: 'blue' });
		out.vFy = vector(F, [fx, 0], [fx, fy], { tone: 'teal' });
		out.fxL = text(OX + (tipX - OX) / 2 + (t > 75 ? 40 : 0), FLOOR + 24, parts.fx, {
			size: 17,
			tone: 'blue'
		});
		out.fyL = text(tipX + 12, sy(F, fy / 2) + (t < 15 ? -24 : 0), parts.fy, {
			size: 17,
			tone: 'teal',
			anchor: 'start'
		});
		if (t > 0 && t < 90) out.right = angle(tipX, OY, 90, 180, { r: 16, tone: 'muted' });
	}
	return out;
}

const unknownParts = { fx: 'forward: ? N', fy: 'up: ? N' };
const knownParts = (t: number) => {
	const [fx, fy] = comps(t);
	return { fx: `forward: ${N(fx)}`, fy: `up: ${N(fy)}` };
};

// ---- Step 3: the guess ----
function guess(revealed: boolean): Entities {
	return {
		...(revealed ? paper() : {}),
		...suitcase(),
		...meera(),
		...pull(THETA, revealed ? knownParts(THETA) : unknownParts)
	};
}

// ---- Step 5: any angle ----
function anyAngle(t: number) {
	const [fx, fy] = comps(t);
	return {
		scene: {
			entities: {
				...paper(),
				...suitcase(),
				...pull(t, knownParts(t)),
				card: panel(510, 110, 260, [`Angle: ${t}°`, `Forward: ${f1(fx)} N`, `Up: ${f1(fy)} N`], {
					title: '50 N pull',
					highlight: 1
				})
			}
		},
		metrics: { whole: N(PULL), ang: `${t}°`, fx: N(fx), fy: N(fy) }
	};
}

/** The step 4 triangle, used again in the recap. */
const triangle = (): Entities => ({
	...paper(),
	...suitcase(),
	...meera(0.35),
	...pull(THETA, knownParts(THETA))
});

// ---- Step 6: the cricket shot (10 scene units per m/s, ball at (120, 280)) ----
const G: Frame = { x: 80, y: 0, w: 400, h: 320, xmin: -4, xmax: 36, ymin: -4, ymax: 28 };
const GROUND = 292;

function cricket(revealed: boolean) {
	const tipX = sx(G, BX);
	return {
		scene: {
			entities: {
				ground: segment(40, GROUND, 480, GROUND, { width: 3, tone: 'muted' }),
				ball: counter(sx(G, 0), sy(G, 0), { r: 9, tone: 'error' }),
				vV: vector(G, [0, 0], [BX, BY], { tone: 'result', width: 5 }),
				vVL: text(sx(G, BX * 0.45) - 10, sy(G, BY * 0.45) - 22, MS(BALL), {
					size: 17,
					tone: 'result',
					anchor: 'end'
				}),
				bAng: angle(sx(G, 0), sy(G, 0), 0, THETA, { r: 60, label: `${THETA}°`, tone: 'accent' }),
				vVx: vector(G, [0, 0], [BX, 0], { tone: 'blue' }),
				vVy: vector(G, [BX, 0], [BX, BY], { tone: 'teal' }),
				bRight: angle(tipX, sy(G, 0), 90, 180, { r: 16, tone: 'muted' }),
				vxL: text((sx(G, 0) + tipX) / 2, GROUND + 24, `across: ${MS(BX)}`, {
					size: 17,
					tone: 'blue'
				}),
				vyL: text(tipX + 12, sy(G, BY / 2), revealed ? `up: ${MS(BY)}` : 'up: ? m/s', {
					size: 17,
					tone: 'teal',
					anchor: 'start'
				}),
				work: panel(
					510,
					90,
					260,
					[
						'across $= 20\\cos 30°$',
						`$= 20 \\times 0.866 = ${f1(BX)}$ m/s`,
						'up $= 20\\sin 30°$',
						revealed ? `$= 20 \\times 0.5 = ${Number(f1(BY))}$ m/s` : '= ? m/s'
					],
					{ title: 'Split the velocity', highlight: revealed ? 3 : undefined }
				)
			}
		},
		metrics: { whole: MS(BALL), ang: `${THETA}°`, fx: MS(BX), fy: revealed ? MS(BY) : '?' }
	};
}

const START = { whole: N(PULL), ang: `${THETA}°`, fx: '?', fy: '?' };
const SOLVED = { whole: N(PULL), ang: `${THETA}°`, fx: N(FX), fy: N(FY) };

const lesson: LessonInput = {
	id: 'resolving-vectors',
	title: 'Splitting a vector into components',
	summary:
		'Meera drags her suitcase with 50 N on a slanting strap. How much of that pull really moves it forward?',
	level: 'intermediate',
	minutes: 8,
	version: 1,
	requires: ['vectors-in-physics'],
	metrics: [
		{ key: 'whole', label: 'Whole' },
		{ key: 'ang', label: 'Angle' },
		{ key: 'fx', label: 'Across part' },
		{ key: 'fy', label: 'Up part' }
	],
	goals: [
		{ text: 'Split a vector into two components at right angles, tip to tail backwards', step: 2 },
		{ text: 'Find the components with $F\\cos\\theta$ and $F\\sin\\theta$', step: 4 },
		{ text: 'See how the angle shares a vector between its components', step: 5 },
		{ text: 'Split a velocity the same way as a force', step: 6 }
	],
	steps: [
		{
			short: 'A slanting strap',
			chapter: 'problem',
			title: 'How much of the pull moves the suitcase forward?',
			body: [
				'Meera drags her suitcase along a railway platform. She pulls its strap with a force of 50 N, slanting up at 30° above the floor.',
				'Part of that pull drags the case forward. Part of it tries to lift the case. <b>How much of the 50 N pulls forward, and how much pulls up?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The angle is measured from the floor, the direction the suitcase moves.'
			},
			changes: ['+ suitcase, strap and Meera', '+ the 50 N pull at 30°', '+ the two questions'],
			metrics: START,
			scene: {
				entities: {
					...suitcase(),
					...meera(),
					...pull(THETA, false),
					q1: text(635, 170, 'Pulls it forward: ? N', { size: 22 }),
					q2: text(635, 240, 'Lifts it up: ? N', { size: 22 })
				}
			}
		},
		{
			short: 'Two parts',
			chapter: 'insight',
			title: 'One slanted pull = a forward pull + an up pull',
			body: [
				'In the last lesson, two arrows drawn tip to tail made one resultant. Now run it backwards. Draw one arrow along the floor and one straight up, so that tip to tail they end exactly at the tip of the 50 N pull.',
				'These two arrows are the <b>components</b> of the pull: its forward part and its up part. Together they do the same job as the strap. Splitting a vector like this is called <b>resolving</b> it.'
			],
			changes: [
				'− the questions',
				'+ forward arrow along the floor',
				'+ up arrow at its tip, with a right angle'
			],
			metrics: START,
			scene: { entities: guess(false) }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'How big is the forward part?',
			body: [
				'The forward arrow is the part of Meera’s pull that moves the suitcase along the platform. How big is it?'
			],
			revealBody: [
				'Lay graph paper behind it. The forward arrow is about 4.3 squares long, so the forward part is <b>43.3 N</b>. The up arrow is 2.5 squares: 25 N.',
				'Most of Meera’s pull drags the case forward. The 25 N part takes a little of the suitcase’s weight off the floor.'
			],
			changes: [
				'~ (after you answer) graph paper appears',
				'~ (after you answer) forward: 43.3 N, up: 25 N'
			],
			metrics: START,
			predict: {
				question: 'The forward part of the 50 N pull is…',
				choices: [
					{
						text: '50 N: the whole pull drags it forward',
						hint: 'Part of the pull goes into lifting the case. Look: the forward arrow is shorter than the 50 N arrow.'
					},
					{
						text: '25 N: the pull is shared equally between forward and up',
						hint: 'An equal share needs a strap at 45°. At 30° the strap is closer to the floor, so more of the pull goes forward.'
					},
					{ text: 'about 43 N: most of it, but not all', correct: true }
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: guess(true) }, metrics: SOLVED } : {}
		},
		{
			short: 'Cos and sin',
			chapter: 'derive',
			title: 'Cos and sin give the components',
			body: [
				'The pull and its components make a right-angled triangle. The 50 N pull is the longest side, the hypotenuse. The forward part $F_x$ is the side next to the 30° angle; the up part $F_y$ is the side opposite it.',
				'In a right-angled triangle, $\\cos\\theta$ = adjacent ÷ hypotenuse and $\\sin\\theta$ = opposite ÷ hypotenuse. Multiply each by the hypotenuse: <b>$F_x = F\\cos\\theta$ and $F_y = F\\sin\\theta$</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The components don’t add up to the whole as plain numbers: 43.3 N + 25 N = 68.3 N, not 50 N. They add tip to tail, and Pythagoras gives back the whole: $43.3^2 + 25^2 = 2500 = 50^2$.'
			},
			changes: ['~ strap and Meera fade', '+ cos and sin working'],
			metrics: SOLVED,
			scene: {
				entities: {
					...triangle(),
					work: panel(
						510,
						70,
						260,
						[
							'$F_x = F\\cos\\theta$',
							'$= 50 \\times \\cos 30°$',
							`$= 50 \\times 0.866 = ${f1(FX)}$ N`,
							'$F_y = F\\sin\\theta$',
							'$= 50 \\times \\sin 30°$',
							`$= 50 \\times 0.5 = ${Number(f1(FY))}$ N`
						],
						{ title: 'Right-angled triangle', size: 17 }
					)
				}
			}
		},
		{
			short: 'Change the angle',
			chapter: 'explore',
			title: 'The angle shares out the pull',
			body: [
				'Drag the slider to change the angle of the strap. The pull stays 50 N, but the way it is shared changes.',
				'Along the floor (0°), all 50 N pulls forward. Straight up (90°), all of it lifts and none pulls forward. At 45° the parts are equal, 35.4 N each. <b>The lower the strap, the bigger the forward part.</b>'
			],
			callout: {
				kind: 'tip',
				text: '$\\cos 0° = 1$ and $\\sin 0° = 0$; $\\cos 90° = 0$ and $\\sin 90° = 1$. The formulas agree with the picture at both ends.'
			},
			changes: ['− strap and Meera', '+ angle slider'],
			metrics: anyAngle(THETA).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'angle', label: 'Strap angle (°)', min: 0, max: 90, step: 15, value: THETA }
				]
			},
			scene: anyAngle(THETA).scene,
			live: (v) => anyAngle(Number(v.angle))
		},
		{
			short: 'A cricket shot',
			chapter: 'technique',
			title: 'Velocities split the same way',
			body: [
				'Velocities are vectors too, so they split the same way. A batter hits a cricket ball at 20 m/s, 30° above the ground.',
				'Its across part, $20\\cos 30° = 17.3$ m/s, carries it towards the boundary. <b>How fast does it start moving upwards?</b>'
			],
			revealBody: [
				'$20 \\times \\sin 30° = 20 \\times 0.5 = 10$ m/s. The ball moves 17.3 m/s across and 10 m/s up, both at once.',
				'Gravity pulls only downwards, so it changes the up part and leaves the across part alone. That is why splitting a velocity is so useful.'
			],
			callout: {
				kind: 'tip',
				text: 'Check: $17.3^2 + 10^2 = 400 = 20^2$, so the two parts rebuild the 20 m/s.'
			},
			changes: [
				'− suitcase and forces',
				'+ cricket ball and its velocity',
				'+ across and up parts',
				'~ (after you answer) up: 10 m/s'
			],
			metrics: cricket(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Up part of the velocity = … m/s',
				answer: 10,
				tolerance: 0.1,
				hints: [
					{
						values: [17.3, 17.32],
						text: 'That is the across part, next to the angle. The up part is opposite the 30° angle, so use sin.'
					},
					{
						values: [20],
						text: 'That is the whole velocity, along the slant. The up part is smaller.'
					},
					{ values: [0.5], text: '$\\sin 30° = 0.5$. Now multiply it by the 20 m/s.' }
				],
				otherHint: 'Up part = 20 m/s × sin 30°.'
			},
			scene: cricket(false).scene,
			live: ({ revealed }) => cricket(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Any vector can be split into two <b>components</b> at right angles, such as across and up. Tip to tail, they rebuild the vector.</li><li>With the angle $\\theta$ measured from the across direction: across part $= F\\cos\\theta$, up part $= F\\sin\\theta$.</li><li>Meera’s 50 N at 30° gives 43.3 N forward and 25 N up.</li><li>Components don’t add as plain numbers (43.3 + 25 is not 50). Pythagoras rebuilds the whole.</li><li>The smaller the angle, the bigger the across part. Velocities split the same way.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: back to graphs. A slope gives a velocity at one instant, and an area gives a distance, even when the graph curves.'
			},
			changes: ['− cricket ball', '+ suitcase triangle', '+ rules card'],
			metrics: SOLVED,
			scene: {
				entities: {
					...triangle(),
					rules: panel(
						510,
						80,
						260,
						[
							'Split into two parts at 90°',
							'Across: $F\\cos\\theta$',
							'Up: $F\\sin\\theta$',
							'50 N at 30° → 43.3 N + 25 N',
							'Parts rebuild by Pythagoras'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Meera’s 50 N pull at 30° splits into 43.3 N forward and 25 N up. Which statement is true?',
			choices: [
				{ text: 'The two parts add up to 50 N as plain numbers' },
				{ text: 'The up part is bigger than the forward part' },
				{ text: 'Tip to tail, the two parts rebuild the 50 N pull', correct: true },
				{ text: 'Both parts are 25 N, half each' }
			],
			explain:
				'Components are at right angles, so they combine by Pythagoras, not by adding: $\\sqrt{43.3^2 + 25^2} \\approx 50$ N.'
		},
		{
			kind: 'number',
			question:
				'A rope pulls a cart with 100 N at 60° above the ground. How big is the forward (across) part of the pull?',
			answer: 50,
			tolerance: 0.5,
			unit: 'N',
			explain: 'Across part $= F\\cos\\theta = 100 \\times \\cos 60° = 100 \\times 0.5 = 50$ N.'
		}
	]
};

export default lesson;
