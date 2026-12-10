import type { Entity } from '@dfs/engine';
import {
	angle,
	counter,
	grid,
	panel,
	polygon,
	rect,
	segment,
	sx,
	sy,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-vectors-and-2d-motion/01-vectors-in-physics.md
 * No physics kit yet: the box, people, ropes, river and boat are math-2d
 * polygons, counters and segments. Forces live on one frame F (4 scene units
 * per newton), so the box sits at the origin, scene (160, 300), and the
 * graph-paper squares are 10 N. Persistent ids: box, ropeA/ropeB, asha/ravi,
 * vA, vB, vR (the resultant), gB (ghost of B).
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const A = 30; // N, Asha, east
const B = 40; // N, Ravi, north at 90°
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
/** Resultant of A and B with `t` degrees between them. */
const resultant = (t: number) => Math.hypot(A + B * Math.cos(rad(t)), B * Math.sin(rad(t)));
const R90 = resultant(90); // 50 N
const DIR = deg(Math.atan2(B, A)); // 53.13°
const f1 = (n: number) => n.toFixed(1);
const N = (n: number) => `${Number(n.toFixed(1))} N`;

const ROW = 4; // m/s, rowing across
const CUR = 3; // m/s, current
const WIDTH = 80; // m, river
const T_CROSS = WIDTH / ROW; // 20 s
const DRIFT = CUR * T_CROSS; // 60 m
const BOAT = Math.hypot(ROW, CUR); // 5 m/s
const BOAT_DIR = deg(Math.atan2(CUR, ROW)); // 36.87°

// ---- Layout: the force frame ----
const F: Frame = { x: 80, y: 60, w: 400, h: 320, xmin: -20, xmax: 80, ymin: -20, ymax: 60 };
const OX = sx(F, 0); // 160
const OY = sy(F, 0); // 300
const AX = sx(F, A); // 280

const paper = (): Entities => ({
	paper: grid(80, 60, 8, 10, { cell: 40 }),
	key: text(280, 40, '1 square = 10 N', { size: 16, tone: 'muted' })
});

const northArrow = (): Entities => ({
	north: segment(455, 120, 455, 78, { width: 2, arrow: 'end', tone: 'muted' }),
	northL: text(440, 84, 'N', { size: 16, tone: 'muted' })
});

const box = (): Entities => ({
	box: rect(OX - 18, OY - 18, 36, 36, { tone: 'accent', fill: 0.55 })
});

/** Ropes and the two friends; `alpha` fades them. */
const people = (alpha = 1): Entities => ({
	ropeA: segment(OX + 18, OY, 372, OY, { width: 1.5, tone: 'muted', alpha }),
	ropeB: segment(OX, OY - 18, OX, 117, { width: 1.5, tone: 'muted', alpha }),
	asha: counter(392, OY, { style: 'person', r: 20, tone: 'blue', alpha }),
	ashaL: text(392, OY + 36, 'Asha', { size: 16, alpha }),
	ravi: counter(OX, 95, { style: 'person', r: 20, tone: 'teal', alpha }),
	raviL: text(OX - 30, 95, 'Ravi', { size: 16, anchor: 'end', alpha })
});

const arrowA = () => vector(F, [0, 0], [A, 0], { tone: 'blue', label: '30 N', labelSide: 'right' });
/** Arrow B from the box, labelled on its left. */
const arrowB0 = (): Entities => ({
	vB: vector(F, [0, 0], [0, B], { tone: 'teal' }),
	vBL: text(OX - 12, sy(F, B / 2), '40 N', { size: 17, tone: 'teal', anchor: 'end' })
});
/** Arrow B moved tip to tail, labelled on its right. */
const arrowBTip = (): Entities => ({
	vB: vector(F, [A, 0], [A, B], { tone: 'teal' }),
	vBL: text(AX + 12, sy(F, B / 2), '40 N', { size: 17, tone: 'teal', anchor: 'start' })
});
const arrowR = () =>
	vector(F, [0, 0], [A, B], {
		tone: 'result',
		width: 5,
		label: N(R90),
		labelAt: 0.45
	});

/** The 90° picture with B tip to tail, as in steps 4, 6 and the recap. */
const triangle = (): Entities => ({
	...paper(),
	...northArrow(),
	...box(),
	vR: arrowR(),
	vA: arrowA(),
	...arrowBTip()
});

// ---- Step 3: the guess ----
function guess(revealed: boolean): Entities {
	return {
		...paper(),
		...northArrow(),
		...box(),
		...people(),
		...(revealed ? { vR: arrowR() } : {}),
		vA: arrowA(),
		...arrowB0(),
		q1: text(630, 190, revealed ? `Total pull = ${N(R90)}` : 'Total pull = ? N', {
			size: 24,
			tone: revealed ? 'result' : 'ink'
		}),
		...(revealed ? { q2: text(630, 230, 'between the two ropes', { size: 18 }) } : {})
	};
}

// ---- Step 5: any angle ----
function anyAngle(t: number) {
	const bx = A + B * Math.cos(rad(t));
	const by = B * Math.sin(rad(t));
	const R = resultant(t);
	return {
		scene: {
			entities: {
				...paper(),
				...northArrow(),
				...box(),
				vR: vector(F, [0, 0], [bx, by], {
					tone: 'result',
					width: 5,
					label: N(R),
					labelAt: 0.45
				}),
				vA: arrowA(),
				vB: vector(F, [A, 0], [bx, by], { tone: 'teal', label: '40 N', labelSide: 'right' }),
				...(t > 0 ? { ang: angle(AX, OY, 0, t, { r: 28, label: `${t}°`, tone: 'accent' }) } : {}),
				work: panel(510, 110, 260, [`Angle: ${t}°`, `Total pull: ${f1(R)} N`], {
					title: 'Two ropes',
					highlight: 1
				})
			}
		},
		metrics: { v1: N(A), v2: N(B), total: N(R), dir: '?' }
	};
}

// ---- Step 7: the river ----
const G: Frame = { x: 520, y: 120, w: 240, h: 280, xmin: -1, xmax: 5, ymin: -1, ymax: 6 };
const BANK_N = 110;
const BANK_S = 390;
const PX_PER_M = (BANK_S - BANK_N) / WIDTH; // 3.5
const START_X = 150;

function river(flowing: boolean) {
	const endX = START_X + (flowing ? DRIFT * PX_PER_M : 0); // 360 or 150
	const entities: Entities = {
		water: rect(40, BANK_N, 430, BANK_S - BANK_N, { tone: 'blue', fill: 0.15, width: 0 }),
		bankN: segment(40, BANK_N, 470, BANK_N, { width: 4, tone: 'muted' }),
		bankS: segment(40, BANK_S, 470, BANK_S, { width: 4, tone: 'muted' }),
		wA: segment(62, BANK_N + 6, 62, 230, { width: 2, arrow: 'end', tone: 'muted' }),
		wB: segment(62, 270, 62, BANK_S - 6, { width: 2, arrow: 'end', tone: 'muted' }),
		wL: text(62, 250, `${WIDTH} m`, { size: 16 }),
		path: segment(START_X, BANK_S - 10, endX, BANK_N, {
			width: 2.5,
			dashed: true,
			tone: 'result'
		}),
		boat: polygon(
			[
				START_X,
				BANK_S - 50,
				START_X + 12,
				BANK_S - 32,
				START_X + 12,
				BANK_S - 8,
				START_X - 12,
				BANK_S - 8,
				START_X - 12,
				BANK_S - 32
			],
			{ tone: 'accent', fill: 0.7 }
		),
		land: counter(endX, BANK_N, { r: 6, tone: 'result' }),
		landL: text(endX, 84, flowing ? `lands ${DRIFT} m downstream` : 'lands straight across', {
			size: 17,
			tone: 'result'
		}),
		vTitle: text(640, 84, 'Velocities, tip to tail', { size: 18 }),
		vRow: vector(G, [0, 0], [0, ROW], { tone: 'blue' }),
		vRowL: text(sx(G, 0) - 12, sy(G, ROW / 2), `${ROW} m/s`, {
			size: 17,
			tone: 'blue',
			anchor: 'end'
		}),
		vBoat: vector(G, [0, 0], [flowing ? CUR : 0, ROW], { tone: 'result', width: 5 })
	};
	if (flowing) {
		entities.vBoatL = text(sx(G, CUR / 2) + 22, sy(G, ROW / 2) + 10, `${BOAT} m/s`, {
			size: 17,
			tone: 'result',
			anchor: 'start'
		});
		entities.vCur = vector(G, [0, ROW], [CUR, ROW], { tone: 'teal', label: `${CUR} m/s` });
		entities.c1 = segment(300, 300, 360, 300, { width: 2, arrow: 'end', tone: 'teal' });
		entities.c2 = segment(380, 170, 440, 170, { width: 2, arrow: 'end', tone: 'teal' });
		entities.cL = text(330, 324, `current ${CUR} m/s`, { size: 15, tone: 'teal' });
	}
	return {
		scene: { entities },
		metrics: flowing
			? {
					v1: `${ROW} m/s`,
					v2: `${CUR} m/s`,
					total: `${BOAT} m/s`,
					dir: `${f1(BOAT_DIR)}° downstream`
				}
			: { v1: `${ROW} m/s`, v2: '0 m/s', total: `${ROW} m/s`, dir: 'straight across' }
	};
}

const START = { v1: N(A), v2: N(B), total: '?', dir: '?' };
const SOLVED = { v1: N(A), v2: N(B), total: N(R90), dir: `${f1(DIR)}° from A` };

const lesson: LessonInput = {
	id: 'vectors-in-physics',
	title: 'Vectors: adding forces and velocities tip to tail',
	summary: 'Two friends pull one box with 30 N and 40 N. Why is the total pull 50 N, and not 70 N?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['what-is-a-force', 'velocity'],
	metrics: [
		{ key: 'v1', label: 'Vector 1' },
		{ key: 'v2', label: 'Vector 2' },
		{ key: 'total', label: 'Resultant' },
		{ key: 'dir', label: 'Direction' }
	],
	goals: [
		{ text: 'Tell a vector (size and direction) from a scalar (size only)', step: 2 },
		{ text: 'Add two vectors by drawing them tip to tail', step: 4 },
		{ text: 'See how the angle between two vectors changes their total', step: 5 },
		{ text: 'Work out a resultant at right angles with Pythagoras and tan', step: 6 },
		{ text: 'Add velocities the same way as forces', step: 7 }
	],
	steps: [
		{
			short: 'Two ropes, one box',
			chapter: 'problem',
			title: 'How hard is the box pulled, and which way?',
			body: [
				'Asha and Ravi pull one heavy box across a smooth floor. Asha pulls east with a force of 30 N (newtons). Ravi pulls north with 40 N.',
				'The box can only move one way. <b>How hard is it pulled altogether, and in which direction?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A force arrow starts on the object it acts on. Its length shows the size of the force, and it points the way the force pulls.'
			},
			changes: [
				'+ box, two ropes, Asha and Ravi',
				'+ force arrows: 30 N east, 40 N north',
				'+ the question'
			],
			metrics: START,
			scene: {
				entities: {
					...northArrow(),
					...box(),
					...people(),
					vA: arrowA(),
					...arrowB0(),
					q1: text(630, 150, 'Total pull on the box?', { size: 22 }),
					qT: text(630, 215, '? N', { size: 48, tone: 'unknown' }),
					q3: text(630, 280, 'Which way? ?', { size: 20 })
				}
			}
		},
		{
			short: 'Size and direction',
			chapter: 'explore',
			title: 'A vector has a size and a direction',
			body: [
				'To describe a force you need two things: <b>how big</b> it is and <b>which way</b> it points. A quantity like this is called a <b>vector</b>. Velocity (speed in a direction) and displacement (distance in a direction) are vectors too.',
				'A quantity with a size but no direction, like mass or time, is called a <b>scalar</b>. On graph paper, a vector is an arrow drawn to scale: here each square is 10 N.'
			],
			changes: ['− the question', '+ graph paper: 1 square = 10 N', '+ vectors and scalars'],
			metrics: START,
			scene: {
				entities: {
					...paper(),
					...northArrow(),
					...box(),
					...people(),
					vA: arrowA(),
					...arrowB0(),
					vec: panel(
						505,
						60,
						270,
						['force: 30 N east', 'velocity: 4 m/s north', 'displacement: 5 m west'],
						{ title: 'Vectors: size and direction', lineH: 32, size: 17 }
					),
					sca: panel(505, 230, 270, ['mass: 5 kg', 'time: 3 s', 'temperature: 20 °C'], {
						title: 'Scalars: size only',
						lineH: 32,
						size: 17
					})
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'What is the total pull?',
			body: [
				'Scalars add like ordinary numbers: 5 kg and 3 kg make 8 kg. Do these two forces add up the same way? How hard do the two ropes pull the box altogether?'
			],
			revealBody: [
				'Hook a newton meter (a spring balance) to the box and pull back until the box stays still. It reads <b>50 N</b>, pulling back along a slant between the two ropes.',
				'So one rope pulling 50 N along that slant would do exactly the same job as Asha and Ravi together. That single equal force is called the <b>resultant</b>.'
			],
			changes: [
				'− vector and scalar panels',
				'+ “Total pull = ? N”',
				'~ (after you answer) the 50 N resultant appears'
			],
			metrics: START,
			predict: {
				question: 'Together, the two ropes pull the box with…',
				choices: [
					{
						text: '70 N, because 30 + 40 = 70',
						hint: 'Adding the sizes works only when both ropes pull the same way. These ropes pull at right angles.'
					},
					{
						text: '10 N, because 40 − 30 = 10',
						hint: 'Subtracting works only when the ropes pull in opposite directions.'
					},
					{
						text: '40 N northwards: the stronger pull wins',
						hint: 'Both pulls count. Asha’s 30 N still drags the box east while Ravi drags it north.'
					},
					{ text: '50 N, at a slant between the ropes', correct: true }
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: guess(true) }, metrics: { ...START, total: N(R90) } } : {}
		},
		{
			short: 'Tip to tail',
			chapter: 'derive',
			title: 'Add vectors tip to tail',
			body: [
				'Here is how to add two vectors. Slide arrow B, without turning it, until its tail sits on the tip of arrow A. This is called adding them <b>tip to tail</b>.',
				'Now draw an arrow from the start of A to the end of B. That arrow is the resultant. Lay a ruler along it: it is 5 squares long, so it is 50 N, the reading on the newton meter.'
			],
			callout: {
				kind: 'tip',
				text: 'The order doesn’t matter. Draw B first and then A, and you get the same resultant.'
			},
			changes: [
				'~ people and ropes fade',
				'~ arrow B slides to the tip of A',
				'+ tip-to-tail steps'
			],
			metrics: { ...START, total: N(R90) },
			scene: {
				entities: {
					...paper(),
					...northArrow(),
					...box(),
					...people(0.35),
					gB: vector(F, [0, 0], [0, B], { tone: 'teal', ghost: true }),
					vR: arrowR(),
					vA: arrowA(),
					...arrowBTip(),
					steps: panel(
						505,
						110,
						270,
						[
							'1. Draw A.',
							'2. Put B’s tail on A’s tip.',
							'3. Join start to end: R.',
							'R = 5 squares = 50 N'
						],
						{ title: 'Tip to tail', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Change the angle',
			chapter: 'explore',
			title: 'The angle decides the total',
			body: [
				'Now Ravi can pull in any direction. Drag the slider to change the angle between the two ropes and watch the resultant.',
				'At 0° both ropes pull the same way: 30 N + 40 N = 70 N. At 180° they pull against each other: 40 N − 30 N = 10 N. Every other angle gives a total <b>between 10 N and 70 N</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Adding vectors is not adding their sizes. 30 N and 40 N make 70 N only when they point the same way. At right angles they make 50 N.'
			},
			changes: ['− people, ropes and ghost', '+ angle between the ropes', '+ angle slider'],
			metrics: anyAngle(90).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'angle', label: 'Angle between ropes (°)', min: 0, max: 180, step: 15, value: 90 }
				]
			},
			scene: anyAngle(90).scene,
			live: (v) => anyAngle(Number(v.angle))
		},
		{
			short: 'Calculate it',
			chapter: 'derive',
			title: 'Pythagoras gives the size, tan gives the direction',
			body: [
				'You don’t need graph paper. When the two vectors are at right angles, tip to tail makes a right-angled triangle, and the resultant is its longest side. Pythagoras gives its size: $R^2 = 30^2 + 40^2 = 2500$, so $R = 50$ N.',
				'For the direction, use tan: in a right-angled triangle, $\\tan\\theta$ = opposite side ÷ adjacent side. Here $\\tan\\theta = 40 \\div 30$, so $\\theta = 53.1°$. The box is pulled <b>50 N, at 53.1° from Asha’s rope towards Ravi’s</b>.'
			],
			changes: [
				'~ angle back to 90°',
				'+ right-angle mark and 53.1° angle',
				'+ Pythagoras and tan working'
			],
			metrics: SOLVED,
			scene: {
				entities: {
					...triangle(),
					ang: angle(AX, OY, 90, 180, { r: 28, tone: 'accent' }),
					dirA: angle(OX, OY, 0, DIR, { r: 50, label: `${f1(DIR)}°`, tone: 'result' }),
					work: panel(
						505,
						70,
						270,
						[
							`$R^2 = ${A}^2 + ${B}^2$`,
							`$R^2 = ${A * A} + ${B * B} = ${A * A + B * B}$`,
							`$R = \\sqrt{${A * A + B * B}} = ${R90}\\ \\text{N}$`,
							`$\\tan\\theta = \\dfrac{${B}}{${A}}$`,
							`$\\theta = ${f1(DIR)}°$ from rope A`
						],
						{ title: 'Right-angled triangle', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Crossing a river',
			chapter: 'technique',
			title: 'Velocities add the same way',
			body: [
				'Velocities are vectors too. A boat rows at 4 m/s straight across a river 80 m wide. Switch the river’s current on and off.',
				`With a 3 m/s current, add the velocities tip to tail: the boat really moves at <b>${BOAT} m/s</b>, slanting ${f1(BOAT_DIR)}° downstream. It still takes ${WIDTH} m ÷ ${ROW} m/s = ${T_CROSS} s to cross, but the river carries it ${CUR} m/s × ${T_CROSS} s = ${DRIFT} m downstream.`
			],
			callout: {
				kind: 'insight',
				text: 'The current doesn’t slow the crossing at all. It pushes sideways, so the boat still covers the 80 m across at 4 m/s.'
			},
			changes: [
				'− box and forces',
				'+ river, boat and its path',
				'+ velocity triangle',
				'+ current on/off'
			],
			metrics: river(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'river',
				label: 'River',
				value: 'flowing',
				options: [
					{ value: 'still', label: 'Still water' },
					{ value: 'flowing', label: 'Flowing river' }
				]
			},
			scene: river(true).scene,
			live: (v) => river(String(v.river) !== 'still')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>vector</b> has a size and a direction (force, velocity, displacement). A <b>scalar</b> has only a size (mass, time).</li><li>Add vectors <b>tip to tail</b>: the resultant joins the start of the first to the end of the last.</li><li>30 N and 40 N can make anything from 10 N to 70 N. <b>The angle decides.</b></li><li>At right angles: size by Pythagoras, direction by tan. 30 N and 40 N make 50 N at 53.1°.</li><li>Velocities add the same way: 4 m/s across a 3 m/s current gives 5 m/s.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: run tip to tail backwards, and split one vector into two parts at right angles.'
			},
			changes: ['− river and boat', '+ recap card'],
			metrics: SOLVED,
			scene: {
				entities: {
					...triangle(),
					rules: panel(
						505,
						70,
						270,
						[
							'Vector: size + direction',
							'Scalar: size only',
							'Add tip to tail',
							'The angle decides the total',
							'$R = \\sqrt{a^2 + b^2}$ at 90°',
							'$\\tan\\theta = b \\div a$'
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
				'Two forces of 30 N and 40 N act on one box, at some angle to each other. Which total pull is <b>impossible</b>?',
			choices: [
				{ text: '10 N' },
				{ text: '45 N' },
				{ text: '80 N', correct: true },
				{ text: '70 N' }
			],
			explain:
				'The total can only lie between $40 - 30 = 10$ N (opposite ways) and $30 + 40 = 70$ N (same way). 80 N is more than both forces together.'
		},
		{
			kind: 'number',
			question:
				'A boat is pushed 6 N east by the wind and pulled 8 N north by a rope. How big is the resultant force on it?',
			answer: 10,
			unit: 'N',
			explain: 'The forces are at right angles, so $R = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ N.'
		}
	]
};

export default lesson;
