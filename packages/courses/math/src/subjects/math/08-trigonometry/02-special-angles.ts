import type { Entity, Tone } from '@dfs/engine';
import { angle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-trigonometry/02-special-angles.md
 * Steps 2–5 draw the half-square and the half-equilateral triangle at 180
 * scene units per unit from (100, 400). The kept half is always `lower` and
 * the faded half `upper`, so the half-square morphs into the half-triangle.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const U = 180;
const P = (x: number, y: number): Pt => [100 + x * U, 400 - y * U];
const R3 = Math.sqrt(3);
const rad = (d: number) => (d * Math.PI) / 180;

/** Label beside side p→q, pushed away from the point `c` inside the shape. */
function sideText(p: Pt, q: Pt, c: Pt, value: string, tone: Tone = 'ink', size = 20): Entity {
	const mx = (p[0] + q[0]) / 2;
	const my = (p[1] + q[1]) / 2;
	const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
	let nx = -(q[1] - p[1]) / len;
	let ny = (q[0] - p[0]) / len;
	if (nx * (c[0] - mx) + ny * (c[1] - my) > 0) {
		nx = -nx;
		ny = -ny;
	}
	const anchor = nx > 0.4 ? 'start' : nx < -0.4 ? 'end' : 'middle';
	const off = Math.abs(ny) > 0.9 ? 20 : 14;
	return text(mx + nx * off, my + ny * off, value, { size, tone, anchor });
}

const centre = (...pts: Pt[]): Pt => [
	pts.reduce((a, p) => a + p[0], 0) / pts.length,
	pts.reduce((a, p) => a + p[1], 0) / pts.length
];

/** Half a square: lower triangle kept, upper half faded, diagonal labelled `diag`. */
function halfSquare(diag: string, diagTone: Tone): Entities {
	const A = P(0, 0);
	const B = P(1, 0);
	const C = P(1, 1);
	const D = P(0, 1);
	const c = centre(A, B, C);
	return {
		upper: polygon([...A, ...C, ...D], { tone: 'muted', fill: 0.08, dashed: true, alpha: 0.35 }),
		lower: polygon([...A, ...B, ...C], { tone: 'blue', fill: 0.18 }),
		diag: segment(A[0], A[1], C[0], C[1], { tone: 'accent', width: 3 }),
		l1: sideText(A, B, c, '1'),
		l2: sideText(B, C, c, '1'),
		lh: sideText(A, C, c, diag, diagTone),
		aA: angle(A[0], A[1], 0, 45, { r: 44, tone: 'given', label: '45°' }),
		aB: angle(B[0], B[1], 90, 180, { r: 30, tone: 'ink' }),
		aC: angle(C[0], C[1], 225, 270, { r: 44, tone: 'given', label: '45°' })
	};
}

/** Left half of the equilateral triangle with sides 2: base 1, hypotenuse 2, height `h`. */
function halfTriangle(h: string, hTone: Tone, withRight: boolean): Entities {
	const A = P(0, 0);
	const M = P(1, 0);
	const T = P(1, R3);
	const E = P(2, 0);
	const c = centre(A, M, T);
	const out: Entities = {
		lower: polygon([...A, ...M, ...T], { tone: 'blue', fill: 0.18 }),
		cut: segment(T[0], T[1], M[0], M[1], { tone: 'accent', width: 3 }),
		l1: sideText(A, M, c, '1'),
		l2: sideText(M, T, c, h, hTone),
		lh: sideText(A, T, c, '2'),
		aA: angle(A[0], A[1], 0, 60, { r: 44, tone: 'given', label: '60°' }),
		aB: angle(M[0], M[1], 90, 180, { r: 30, tone: 'ink' }),
		aC: angle(T[0], T[1], 240, 270, { r: 48, tone: 'given', label: '30°' })
	};
	if (withRight) {
		const c2 = centre(M, E, T);
		out.upper = polygon([...M, ...E, ...T], {
			tone: 'muted',
			fill: 0.08,
			dashed: true,
			alpha: 0.35
		});
		out.r1 = sideText(M, E, c2, '1');
		out.r2 = sideText(E, T, c2, '2');
		out.aE = angle(E[0], E[1], 120, 180, { r: 44, tone: 'muted', label: '60°' });
	}
	return out;
}

/** A right triangle with hypotenuse 2 (100 units per unit), angle `deg` at its left corner. */
function hyp2(id: string, x: number, deg: number, oppLabel: string): Entities {
	const A: Pt = [x, 390];
	const C: Pt = [x + 200 * Math.cos(rad(deg)), 390];
	const B: Pt = [C[0], 390 - 200 * Math.sin(rad(deg))];
	const c = centre(A, B, C);
	return {
		[`${id}tri`]: polygon([...A, ...C, ...B], { tone: 'blue', fill: 0.15 }),
		[`${id}opp`]: segment(C[0], C[1], B[0], B[1], { tone: 'accent', width: 6 }),
		[`${id}oppL`]: sideText(C, B, c, oppLabel, 'accent'),
		[`${id}hypL`]: sideText(A, B, c, '2'),
		[`${id}a`]: angle(A[0], A[1], 0, deg, { r: 44, tone: 'given', label: `${deg}°` }),
		[`${id}r`]: angle(C[0], C[1], 90, 180, { r: 26, tone: 'ink' })
	};
}

const fmt3 = (v: number) =>
	Math.abs(v) < 1e-9 ? '0' : Math.abs(v - 1) < 1e-9 ? '1' : v.toFixed(3);

const exactRows = (): string[][] => [
	['$\\theta$', '0°', '30°', '45°', '60°', '90°'],
	['sin', '0', '$\\frac{1}{2}$', '$\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt3}{2}$', '1'],
	['cos', '1', '$\\frac{\\sqrt3}{2}$', '$\\frac{\\sqrt2}{2}$', '$\\frac{1}{2}$', '0'],
	['tan', '0', '$\\frac{\\sqrt3}{3}$', '1', '$\\sqrt3$', 'no value']
];

/** Step 10: small half-square and half-triangle side by side (90 units per unit). */
function recapShapes(): Entities {
	const S = 90;
	const A: Pt = [130, 200];
	const B: Pt = [A[0] + S, 200];
	const C: Pt = [B[0], 200 - S];
	const A2: Pt = [460, 200];
	const M: Pt = [A2[0] + S, 200];
	const T: Pt = [M[0], 200 - R3 * S];
	const c1 = centre(A, B, C);
	const c2 = centre(A2, M, T);
	return {
		sq: polygon([...A, ...B, ...C], { tone: 'blue', fill: 0.18 }),
		sq1: sideText(A, B, c1, '1', 'ink', 18),
		sq2: sideText(B, C, c1, '1', 'ink', 18),
		sq3: sideText(A, C, c1, '$\\sqrt2$', 'ink', 18),
		sqA: angle(A[0], A[1], 0, 45, { r: 28, tone: 'given', label: '45°' }),
		sqR: angle(B[0], B[1], 90, 180, { r: 20, tone: 'ink' }),
		eq: polygon([...A2, ...M, ...T], { tone: 'blue', fill: 0.18 }),
		eq1: sideText(A2, M, c2, '1', 'ink', 18),
		eq2: sideText(M, T, c2, '$\\sqrt3$', 'ink', 18),
		eq3: sideText(A2, T, c2, '2', 'ink', 18),
		eqA: angle(A2[0], A2[1], 0, 60, { r: 28, tone: 'given', label: '60°' }),
		eqR: angle(M[0], M[1], 90, 180, { r: 20, tone: 'ink' }),
		eqT: angle(T[0], T[1], 240, 270, { r: 34, tone: 'given', label: '30°' }),
		exact: table(110, 240, exactRows(), { colW: [80, 100, 100, 100, 100, 100], rowH: 32 })
	};
}

const METRICS_ALL = { s45: '√2⁄2', s30: '1⁄2', s60: '√3⁄2' };

const lesson: LessonInput = {
	id: 'special-angles',
	title: 'Exact values at 30°, 45°, 60°',
	summary:
		'Cut a square and a triangle in half, and get exact trig values that a calculator can only round.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['trig-ratios', 'irrational-numbers-and-surds'],
	metrics: [
		{ key: 's45', label: 'sin 45°' },
		{ key: 's30', label: 'sin 30°' },
		{ key: 's60', label: 'sin 60°' }
	],
	goals: [
		{ text: 'Get sin, cos and tan of 45° from half a square', step: 3 },
		{ text: 'Get sin, cos and tan of 30° and 60° from half an equilateral triangle', step: 5 },
		{ text: 'Read and use the table of exact values, including 0° and 90°', step: 8 }
	],
	steps: [
		{
			short: 'Endless digits',
			chapter: 'problem',
			title: 'Can we write sin 45° exactly?',
			body: [
				'Type sin 45° into a calculator. You get 0.70710678… and the digits never repeat or end.',
				"Is there an <b>exact</b> way to write this number? Let's build it from a shape."
			],
			changes: ['+ calculator value', '+ exact = ?'],
			metrics: { s45: '?', s30: '?', s60: '?' },
			scene: {
				entities: {
					calc: text(400, 140, 'sin 45° = 0.70710678118…', { size: 34 }),
					q: text(400, 230, 'exactly = ?', { size: 34, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Half a square',
			chapter: 'explore',
			title: 'Cut a square along its diagonal',
			body: [
				'Take a square with sides of 1. Cut it along its <b>diagonal</b>, the line joining opposite corners.',
				'The square is the same on both sides of the cut. So the cut splits each 90° corner it passes through into two equal halves of 45°. So you get a right triangle with angles 45°, 45° and 90°.'
			],
			changes: ['+ square', '+ diagonal', '− top half'],
			metrics: { s45: '?', s30: '?', s60: '?' },
			scene: { entities: halfSquare('?', 'unknown') }
		},
		{
			short: 'The diagonal',
			chapter: 'derive',
			title: 'Pythagoras gives the diagonal, then the ratios',
			body: [
				'By Pythagoras, diagonal² = 1² + 1² = 2, so the diagonal is <b>√2</b>. It is the hypotenuse.',
				'From the 45° corner, opposite = 1 and adjacent = 1. So $\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{1}{\\sqrt 2} = \\dfrac{\\sqrt 2}{2}$, and $\\tan 45^\\circ = 1$.'
			],
			callout: {
				kind: 'tip',
				text: '$\\dfrac{1}{\\sqrt 2}$ and $\\dfrac{\\sqrt 2}{2}$ are the same number: multiply top and bottom by √2.'
			},
			changes: ['~ diagonal ? → √2', '+ panel with the 45° values'],
			metrics: { s45: '√2⁄2', s30: '?', s60: '?' },
			scene: {
				entities: {
					...halfSquare('$\\sqrt2$', 'result'),
					calc: panel(330, 50, 440, [
						'diagonal² = 1² + 1² = 2',
						'diagonal = $\\sqrt2$',
						'$\\sin 45^\\circ = 1 \\div \\sqrt2 = \\frac{\\sqrt2}{2} \\approx 0.7071$',
						'$\\cos 45^\\circ = 1 \\div \\sqrt2 = \\frac{\\sqrt2}{2} \\approx 0.7071$',
						'$\\tan 45^\\circ = 1 \\div 1 = 1$'
					])
				}
			}
		},
		{
			short: 'Half a triangle',
			chapter: 'explore',
			title: 'Cut an equilateral triangle down the middle',
			body: [
				'An <b>equilateral</b> triangle has three equal sides and three 60° angles. Give it sides of 2.',
				'Cut it straight down the middle. The base splits into 1 and 1, and the top angle splits into 30° and 30°. Each half is a right triangle with angles 30°, 60° and 90°.'
			],
			changes: ['− half-square', '+ equilateral triangle', '+ middle cut', '− right half'],
			metrics: { s45: '√2⁄2', s30: '?', s60: '?' },
			scene: { entities: halfTriangle('?', 'unknown', true) }
		},
		{
			short: 'The height',
			chapter: 'derive',
			title: 'Pythagoras again, then six values',
			body: [
				'By Pythagoras, height² + 1² = 2², so height² = 3 and the height is <b>√3</b>.',
				'From the 60° corner: opposite = √3, adjacent = 1, hypotenuse = 2. From the 30° corner, opposite and adjacent swap: opposite = 1, adjacent = √3.'
			],
			callout: {
				kind: 'insight',
				text: 'sin 30° = cos 60° = 1⁄2. The two angles share one triangle, so the opposite side of one is the adjacent side of the other.'
			},
			changes: ['~ height ? → √3', '+ panel with 30° and 60° values'],
			metrics: METRICS_ALL,
			scene: {
				entities: {
					...halfTriangle('$\\sqrt3$', 'result', false),
					eye: text(70, 380, '👁', { size: 24, bold: false }),
					calc: panel(340, 50, 440, [
						'height² = 2² − 1² = 3',
						'height = $\\sqrt3$',
						'from 60°: $\\sin = \\frac{\\sqrt3}{2},\\ \\cos = \\frac{1}{2},\\ \\tan = \\sqrt3$',
						'from 30°: $\\sin = \\frac{1}{2},\\ \\cos = \\frac{\\sqrt3}{2},\\ \\tan = \\frac{1}{\\sqrt3} = \\frac{\\sqrt3}{3}$'
					])
				}
			}
		},
		{
			short: 'Double it?',
			chapter: 'predict',
			title: 'Is sin 60° twice sin 30°?',
			body: ['60° is twice 30°. Is sin 60° twice sin 30°?'],
			revealBody: [
				'sin 30° = 0.5, so twice would be 1. But sin 60° = √3⁄2 ≈ <b>0.866</b>. Doubling the angle does not double the sine.'
			],
			callout: {
				kind: 'warn',
				text: 'sin, cos and tan are not "multiply by the angle". sin 60° ≠ 2 × sin 30°. Always work the value out from a triangle.'
			},
			changes: ['+ 30° and 60° triangles side by side', '+ "twice" outline'],
			metrics: METRICS_ALL,
			predict: {
				question: 'Is sin 60° = 2 × sin 30° = 1?',
				choices: [
					{ text: 'No, it is less than 1', correct: true },
					{
						text: 'Yes, it is exactly 1',
						hint: 'sin = 1 would need the opposite side to be as long as the hypotenuse. Look at the 60° triangle.'
					},
					{
						text: 'No, it is more than 1',
						hint: 'The opposite side can never be longer than the hypotenuse, so a sine is never more than 1.'
					}
				]
			},
			scene: { entities: doubleScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: doubleScene(true) } } : {})
		},
		{
			short: '0° and 90°',
			chapter: 'explore',
			title: 'What happens at 0° and 90°?',
			body: [
				'Let the hypotenuse be 1. Then sin θ is the opposite side and cos θ is the adjacent side.',
				'Squash the angle to 0°: the height vanishes, so sin 0° = 0 and cos 0° = 1. Stand it up to 90°: sin 90° = 1 and cos 90° = 0. Then tan 90° would be 1 ÷ 0, which has <b>no value</b>.'
			],
			changes: ['+ slider for θ', '~ triangles replaced by one adjustable triangle'],
			metrics: METRICS_ALL,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'θ (degrees)', min: 0, max: 90, value: 30, snaps: [0, 30, 45, 60, 90] }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = Number(v.t);
				const s = Math.sin(rad(t));
				const c = Math.cos(rad(t));
				const A: Pt = [100, 370];
				const C: Pt = [A[0] + 240 * c, 370];
				const B: Pt = [C[0], 370 - 240 * s];
				const m = centre(A, B, C);
				const e: Entities = {
					ground: segment(60, 370, 380, 370, { tone: 'muted', width: 2 }),
					tri: polygon([...A, ...C, ...B], { tone: 'blue', fill: 0.15 }),
					opp: segment(C[0], C[1], B[0], B[1], { tone: 'accent', width: 4 }),
					adj: segment(A[0], A[1], C[0], C[1], { tone: 'teal', width: 4 }),
					hypL: sideText(
						A,
						B,
						t >= 75 ? [A[0] + 40, A[1] - 100] : t === 0 ? [A[0] + 120, A[1] + 50] : m,
						'1'
					),
					calc: panel(420, 90, 340, [
						`opposite = sin ${t}° = ${fmt3(s)}`,
						`adjacent = cos ${t}° = ${fmt3(c)}`
					])
				};
				if (t > 0) e.th = angle(A[0], A[1], 0, t, { r: 40, tone: 'given', label: `${t}°` });
				if (t > 0 && t < 90) e.rC = angle(C[0], C[1], 90, 180, { r: 22, tone: 'ink' });
				if (240 * s > 40)
					e.oppL = text(C[0] + 14, (B[1] + C[1]) / 2, 'sin θ', {
						size: 18,
						tone: 'accent',
						anchor: 'start'
					});
				if (240 * c > 60)
					e.adjL = text((A[0] + C[0]) / 2, 394, 'cos θ', { size: 18, tone: 'teal' });
				return { scene: { entities: e } };
			}
		},
		{
			short: 'The table',
			chapter: 'insight',
			title: 'All the exact values in one table',
			body: [
				'Every entry came from a square, an equilateral triangle, or a flattened triangle.',
				'Here is a pattern to check your work: sin goes $\\frac{\\sqrt0}{2}, \\frac{\\sqrt1}{2}, \\frac{\\sqrt2}{2}, \\frac{\\sqrt3}{2}, \\frac{\\sqrt4}{2}$. Cos is the same list <b>backwards</b>. And tan is always sin ÷ cos.'
			],
			callout: {
				kind: 'tip',
				text: 'If you forget a value, draw the half-square or half-triangle again. It takes ten seconds.'
			},
			changes: ['+ exact value table', '+ √ pattern row'],
			metrics: METRICS_ALL,
			scene: {
				entities: {
					exact: table(110, 50, exactRows(), { colW: [80, 100, 100, 100, 100, 100] }),
					patL: text(150, 310, 'sin:', { size: 18, tone: 'muted' }),
					...Object.fromEntries(
						[0, 1, 2, 3, 4].map((n) => [
							`pat${n}`,
							text(240 + n * 100, 310, `$\\frac{\\sqrt${n}}{2}$`, { size: 20, tone: 'muted' })
						])
					)
				}
			}
		},
		{
			short: 'Use it',
			chapter: 'technique',
			title: 'A ladder at 60°, exactly',
			body: [
				'A 6 m ladder leans against a wall at 60° to the ground. How high does it reach?',
				'$h = 6 \\times \\sin 60^\\circ = 6 \\times \\dfrac{\\sqrt 3}{2} = 3\\sqrt 3$ m. That is exact. Only at the very end do we round: about <b>5.20 m</b>.'
			],
			changes: ['− table', '+ ladder picture and panel'],
			metrics: METRICS_ALL,
			scene: { entities: ladderScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Half a square gives 45°: sides 1, 1, √2. So sin 45° = cos 45° = √2⁄2 and tan 45° = 1.</li><li>Half an equilateral triangle gives 30° and 60°: sides 1, √3, 2.</li><li>sin 30° = cos 60° = 1⁄2 and sin 60° = cos 30° = √3⁄2.</li><li>Doubling an angle does not double its sine.</li><li>Keep values exact; round only at the end.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use angles to measure the height of trees and towers you cannot climb.'
			},
			changes: ['+ both shapes and the table together'],
			metrics: METRICS_ALL,
			scene: { entities: recapShapes() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the exact value of tan 60°?',
			choices: [
				{ text: '$\\frac{\\sqrt{3}}{2}$' },
				{ text: '$\\sqrt{3}$', correct: true },
				{ text: '$\\frac{1}{\\sqrt{3}}$' }
			],
			explain:
				'In the 1, √3, 2 triangle, the side opposite 60° is √3 and the adjacent side is 1, so tan 60° = √3. $\\frac{\\sqrt{3}}{2}$ is sin 60°.'
		},
		{
			kind: 'number',
			question:
				'A 10 m ladder makes an angle of 30° with the ground. How high up the wall does it reach?',
			answer: 5,
			unit: 'm',
			explain: 'Height = 10 × sin 30° = 10 × ½ = 5 m, exactly.'
		}
	]
};

/** Step 6: the 30° and 60° triangles side by side, and what "twice" would need. */
function doubleScene(revealed: boolean): Entities {
	return {
		...hyp2('a', 60, 30, '1'),
		...hyp2('b', 400, 60, '$\\sqrt3 \\approx 1.73$'),
		twice: segment(660, 390, 660, 190, { tone: 'error', width: 3, dashed: true }),
		twiceL: text(660, 166, 'twice would need 2', { size: 16, tone: 'error' }),
		q: revealed
			? text(400, 70, 'sin 60° = √3⁄2 ≈ 0.866, less than 1', { size: 24, tone: 'result' })
			: text(400, 70, 'sin 60° = 2 × sin 30° = 1 ?', { size: 24, tone: 'unknown' })
	};
}

/** Step 9: a 6 m ladder at 60° against a wall (50 units per metre). */
function ladderScene(): Entities {
	const F: Pt = [150, 390];
	const W: Pt = [F[0] + 300 * Math.cos(rad(60)), 390 - 300 * Math.sin(rad(60))];
	return {
		ground: segment(60, 390, 380, 390, { tone: 'muted', width: 2 }),
		wall: segment(W[0], 390, W[0], 50, { tone: 'ink', width: 4 }),
		ladder: segment(F[0], F[1], W[0], W[1], { tone: 'blue', width: 5 }),
		ladderL: sideText(F, W, [W[0], 390], '6 m', 'blue'),
		a60: angle(F[0], F[1], 0, 60, { r: 40, tone: 'given', label: '60°' }),
		rW: angle(W[0], 390, 90, 180, { r: 22, tone: 'ink' }),
		h: segment(W[0] + 18, 390, W[0] + 18, W[1], { tone: 'unknown', width: 2, arrow: 'both' }),
		hL: text(W[0] + 32, (390 + W[1]) / 2, '?', { size: 22, tone: 'unknown', anchor: 'start' }),
		calc: panel(420, 70, 340, [
			'$\\sin 60^\\circ = h \\div 6$',
			'$h = 6 \\times \\frac{\\sqrt3}{2}$',
			'$h = 3\\sqrt3$ m',
			'$\\approx 5.20$ m'
		])
	};
}

export default lesson;
