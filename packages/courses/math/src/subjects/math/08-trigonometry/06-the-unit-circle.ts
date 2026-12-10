import type { Entity } from '@dfs/engine';
import {
	angle,
	arc,
	axes,
	circle,
	line,
	panel,
	point,
	polygon,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-trigonometry/06-the-unit-circle.md
 * The storyboard's 160 px per unit does not fit the 450-high stage, so the
 * grid is −1.5…1.5 at 125 px per unit (equal x and y scale), centred at
 * (217.5, 232.5), with panels in the right-hand column. P keeps the id `P`
 * throughout so it slides round the circle between steps. P's long
 * "(cos θ, sin θ)" label sits in the right column (beside the circle it
 * would run off the stage on the left half).
 */

type Entities = Record<string, Entity>;

const F: Frame = { x: 30, y: 45, w: 375, h: 375, xmin: -1.5, xmax: 1.5, ymin: -1.5, ymax: 1.5 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const OX = X(0);
const OY = Y(0);
const R = X(1) - OX;

const rad = (d: number) => (d * Math.PI) / 180;
const cosd = (d: number) => Math.cos(rad(d));
const sind = (d: number) => Math.sin(rad(d));

/** Rounded to 3 d.p., trailing zeros dropped, with a real minus sign. */
const n3 = (v: number) => {
	const r = Math.round(v * 1000) / 1000;
	return String(r === 0 ? 0 : r).replace('-', '−');
};
const deg = (d: number) => `${String(d).replace('-', '−')}°`;

const plane = (): Entities => ({
	ax: axes(F, { xstep: 0.5, ystep: 0.5 }),
	uc: circle(OX, OY, R, { tone: 'ink' })
});

/** P on the unit circle at `d` degrees, with its radius OP. */
function pointP(d: number, label = 'P'): Entities {
	const c = cosd(d);
	const s = sind(d);
	const pos = `${s >= -1e-9 ? 'n' : 's'}${c >= -1e-9 ? 'e' : 'w'}` as const;
	return {
		op: segment(OX, OY, X(c), Y(s), { tone: 'blue', width: 3 }),
		P: point(F, c, s, { tone: 'blue', r: 9, label, labelPos: pos })
	};
}

/** The angle θ marked at O from the positive x-axis. */
function theta(d: number, r = 36): Entities {
	if (Math.abs(d % 360) < 1e-9) return {};
	return { th: angle(OX, OY, 0, d, { r, tone: 'unknown', label: deg(d) }) };
}

/** Green x-shadow along the x-axis and orange y-shadow up to P. */
function shadows(d: number, signs = false): Entities {
	const c = cosd(d);
	const s = sind(d);
	const out: Entities = {};
	if (Math.abs(c) > 0.02)
		out.xs = segment(OX, OY, X(c), OY, {
			tone: 'result',
			width: 5,
			arrow: 'end',
			label: signs ? (c > 0 ? '+' : '−') : undefined
		});
	if (Math.abs(s) > 0.02)
		out.ys = segment(X(c), OY, X(c), Y(s), {
			tone: 'accent',
			width: 5,
			arrow: 'end',
			label: signs ? (s > 0 ? '+' : '−') : undefined
		});
	return out;
}

const tint = (id: string, x0: number, y0: number, tone: 'given' | 'blue' | 'teal' | 'accent') => ({
	[id]: polygon([x0, y0, x0 + 1.5, y0, x0 + 1.5, y0 + 1.5, x0, y0 + 1.5], {
		frame: F,
		tone,
		fill: 0.14,
		width: 0
	})
});

/** The large A, S, T, C letters, one per quadrant. */
const letters = (): Entities => ({
	lA: text(X(0.6), Y(0.6), 'A', { size: 34, tone: 'result' }),
	lS: text(X(-0.4), Y(0.7), 'S', { size: 34, tone: 'result' }),
	lT: text(X(-0.8), Y(-0.3), 'T', { size: 34, tone: 'result' }),
	lC: text(X(0.6), Y(-0.45), 'C', { size: 34, tone: 'result' })
});

/** A spiral trail turning from 0° to `to` degrees, its radius growing from r0 to r1 (units). */
function spiral(id: string, to: number, r0: number, r1: number): Entities {
	const pts: number[] = [];
	const n = Math.max(12, Math.ceil(Math.abs(to) / 5));
	for (let i = 0; i <= n; i++) {
		const t = (to * i) / n;
		const r = (r0 + ((r1 - r0) * i) / n) * R;
		pts.push(OX + r * cosd(t), OY - r * sind(t));
	}
	const L = pts.length;
	return {
		[id]: polygon(pts, { open: true, tone: 'unknown', width: 2.5 }),
		[`${id}h`]: segment(pts[L - 4]!, pts[L - 3]!, pts[L - 2]!, pts[L - 1]!, {
			tone: 'unknown',
			width: 2.5,
			arrow: 'end'
		})
	};
}

/** A calculator display: a box with one line of text. */
const display = (id: string, y: number, value: string): Entities => ({
	[`${id}box`]: rect(440, y - 32, 330, 64, { tone: 'ink', fill: 0.08, width: 2 }),
	[id]: text(605, y, value, { size: 24 })
});

const live4 = (d: number) => ({
	scene: {
		entities: {
			...plane(),
			...shadows(d),
			...theta(d),
			...pointP(d),
			def: panel(425, 60, 355, [
				'$\\cos\\theta$ = x of P',
				'$\\sin\\theta$ = y of P',
				'$\\tan\\theta = y \\div x$'
			]),
			coord1: text(602, 230, 'P = (cos θ, sin θ)', { size: 20 }),
			coord2: text(602, 268, `= (${n3(cosd(d))}, ${n3(sind(d))})`, { size: 20, tone: 'blue' }),
			hint: text(602, 330, 'Drag P around the circle.', { size: 17, tone: 'muted', bold: false })
		}
	},
	metrics: { theta: deg(d), cos: n3(cosd(d)), sin: n3(sind(d)) }
});

const lesson: LessonInput = {
	id: 'the-unit-circle',
	title: 'The unit circle',
	summary:
		'Put a circle of radius 1 on a grid, and sin and cos work for every angle, even 150° or −30°.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['trig-ratios', 'radians', 'the-cartesian-plane'],
	metrics: [
		{ key: 'theta', label: 'θ' },
		{ key: 'cos', label: 'cos θ' },
		{ key: 'sin', label: 'sin θ' }
	],
	goals: [
		{ text: 'Show that a point on the unit circle at angle θ is (cos θ, sin θ)', step: 3 },
		{ text: 'Find sin and cos of angles past 90° using mirror images', step: 5 },
		{ text: 'Know the signs of sin, cos and tan in each quarter of the grid', step: 7 }
	],
	steps: [
		{
			short: 'sin 150°?',
			chapter: 'problem',
			title: 'What is sin 150°?',
			body: [
				'A calculator says sin 150° = 0.5. But sine was "opposite ÷ hypotenuse" in a right triangle.',
				"A triangle's angles add up to 180°. A 150° angle plus a 90° angle is already 240°. So no right triangle has a 150° angle. What is the calculator measuring?"
			],
			changes: ['+ calculator display', '+ impossible triangle'],
			metrics: { theta: '150°', cos: '?', sin: '?' },
			scene: {
				entities: {
					...display('calc', 120, 'sin 150° = 0.5'),
					tri: polygon([55, 275, 150, 330, 390, 330, 390, 200], {
						open: true,
						tone: 'error',
						width: 3
					}),
					a150: angle(150, 330, 0, 150, { r: 30, tone: 'error', label: '150°' }),
					a90: angle(390, 330, 90, 180, { r: 30, tone: 'error' }),
					x1: { ...segment(40, 180, 410, 390, { tone: 'error', width: 4 }), alpha: 0.75 },
					x2: { ...segment(40, 390, 410, 180, { tone: 'error', width: 4 }), alpha: 0.75 },
					q: text(605, 240, 'What does this 0.5 mean?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Unit circle',
			chapter: 'explore',
			title: 'The unit circle',
			body: [
				'Draw a circle with radius 1, centred at the origin of a grid. It is called the <b>unit circle</b> ("unit" means one).',
				'A point P sits on the circle. The angle θ is measured from the positive x-axis, turning <b>anticlockwise</b>.'
			],
			changes: ['− calculator and triangle', '+ axes', '+ unit circle', '+ point P at 35°'],
			metrics: { theta: '35°', cos: '?', sin: '?' },
			scene: {
				entities: {
					...plane(),
					...theta(35),
					...pointP(35),
					op: segment(OX, OY, X(cosd(35)), Y(sind(35)), { tone: 'blue', width: 3, label: '1' })
				}
			}
		},
		{
			short: 'P = (cos θ, sin θ)',
			chapter: 'derive',
			title: 'P = (cos θ, sin θ)',
			body: [
				'Drop a line from P down to the x-axis. You get a right triangle with hypotenuse 1.',
				'So $\\cos\\theta = \\dfrac{x}{1} = x$ and $\\sin\\theta = \\dfrac{y}{1} = y$. Dividing by 1 changes nothing. The <b>x-coordinate of P is cos θ</b> and the <b>y-coordinate is sin θ</b>.'
			],
			changes: ['+ drop line and right triangle', '+ panel'],
			metrics: { theta: '35°', cos: '0.819', sin: '0.574' },
			scene: {
				entities: {
					tri: polygon([0, 0, cosd(35), 0, cosd(35), sind(35)], {
						frame: F,
						tone: 'given',
						fill: 0.25,
						width: 0
					}),
					...plane(),
					...theta(35),
					drop: segment(X(cosd(35)), Y(sind(35)), X(cosd(35)), OY, {
						dashed: true,
						tone: 'accent',
						width: 2.5
					}),
					xs: segment(OX, OY, X(cosd(35)), OY, { tone: 'result', width: 5 }),
					rt: angle(X(cosd(35)), OY, 90, 180, { r: 22, tone: 'ink' }),
					...pointP(35),
					op: segment(OX, OY, X(cosd(35)), Y(sind(35)), { tone: 'blue', width: 3, label: '1' }),
					lx: text(250, 262, 'x', { size: 20, tone: 'result' }),
					ly: text(X(cosd(35)) + 18, (OY + Y(sind(35))) / 2, 'y', { size: 20, tone: 'accent' }),
					calc: panel(
						425,
						60,
						355,
						[
							'$\\cos\\theta$ = adjacent ÷ hypotenuse',
							'$= x \\div 1 = x$',
							'$\\sin\\theta$ = opposite ÷ hypotenuse',
							'$= y \\div 1 = y$',
							'so $P = (\\cos\\theta, \\sin\\theta)$',
							'$\\theta = 35^\\circ$: $P \\approx (0.819, 0.574)$'
						],
						{ size: 15, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Keep going',
			chapter: 'insight',
			title: 'Let the point keep going',
			body: [
				'Here is the big idea. For <b>any</b> angle, we define cos θ as the x-coordinate of P and sin θ as its y-coordinate. And tan θ = y ÷ x, as before.',
				'For angles below 90°, this matches the triangle exactly. Above 90°, the triangle is gone, but the point still has coordinates.'
			],
			callout: {
				kind: 'concept',
				text: 'On the unit circle: cos θ = x, sin θ = y, tan θ = y ÷ x.'
			},
			changes: ['− triangle', '+ green x-shadow and orange y-shadow', '+ definition panel'],
			metrics: { theta: '35°', cos: '0.819', sin: '0.574' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						x: { key: 'th', min: 0, max: 360, step: 15, value: 35 },
						project: ({ x, y }) => {
							let a = (Math.atan2(OY - y, x - OX) * 180) / Math.PI;
							if (a < 0) a += 360;
							return { th: a };
						}
					}
				]
			},
			scene: { entities: {} },
			live: (v) => live4(Number(v.th))
		},
		{
			short: '150°, solved',
			chapter: 'explore',
			title: 'sin 150° is a mirror image',
			body: [
				'Turn to 150°. P lands at about (−0.866, 0.5). So <b>sin 150° = 0.5</b> and cos 150° ≈ −0.866. That is what the calculator meant.',
				'P is the mirror image of the 30° point across the y-axis. Same height, so same sine; opposite side, so cosine changes sign. The 30° between OP and the x-axis is called the <b>reference angle</b>.'
			],
			changes: ['~ θ 35° → 150°', '+ ghost point at 30°', '+ mirror line', '+ reference angle 30°'],
			metrics: { theta: '150°', cos: '−0.866', sin: '0.5' },
			scene: {
				entities: {
					...plane(),
					mirror: line(F, 0, 0, { vertical: true, dashed: true, tone: 'muted', width: 3 }),
					...theta(150, 30),
					ref: angle(OX, OY, 150, 180, { r: 62, tone: 'accent' }),
					refl: text(120, 278, '30° (reference angle)', { size: 15, tone: 'accent' }),
					oq: {
						...segment(OX, OY, X(cosd(30)), Y(sind(30)), { tone: 'blue', width: 3 }),
						alpha: 0.35
					},
					Q: {
						...point(F, cosd(30), sind(30), { tone: 'blue', r: 9, label: 'Q (30°)' }),
						alpha: 0.45
					},
					...pointP(150),
					vals: panel(
						425,
						80,
						355,
						['$\\sin 150^\\circ = 0.5$', '$\\cos 150^\\circ \\approx -0.866$'],
						{
							title: 'Same height, other side'
						}
					)
				}
			}
		},
		{
			short: 'Third quarter',
			chapter: 'predict',
			title: 'Is cos 240° positive or negative?',
			body: ['Keep turning P until θ = 240°. Is cos 240° positive or negative?'],
			revealBody: [
				'At 240°, P is <b>left of</b> and <b>below</b> the centre. So cos 240° = −0.5 and sin 240° ≈ −0.866. Both are negative, and tan 240° = (−0.866) ÷ (−0.5) ≈ 1.73 is positive.'
			],
			changes: ['~ θ 150° → 240°'],
			metrics: { theta: '240°', cos: '?', sin: '?' },
			predict: {
				question: 'Is cos 240° positive or negative?',
				choices: [
					{ text: 'Negative', correct: true },
					{
						text: 'Positive',
						hint: 'Cos is the x-coordinate. Is P to the left or right of the y-axis?'
					},
					{ text: 'Zero', hint: 'Cos is zero only when P is on the y-axis, at 90° or 270°.' }
				]
			},
			scene: {
				entities: {
					...plane(),
					...theta(150, 30),
					...pointP(150),
					q: text(602, 200, 'cos 240°: + or − ?', { size: 26, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...plane(),
									...shadows(240, true),
									...theta(240, 30),
									...pointP(240),
									vals: panel(
										425,
										120,
										355,
										[
											'$\\cos 240^\\circ = -0.5$',
											'$\\sin 240^\\circ \\approx -0.866$',
											'$\\tan 240^\\circ \\approx 1.73$'
										],
										{ title: 'Left of and below O' }
									)
								}
							},
							metrics: { theta: '240°', cos: '−0.5', sin: '−0.866' }
						}
					: {}
		},
		{
			short: 'Signs: A S T C',
			chapter: 'insight',
			title: 'Which ratios are positive where',
			body: [
				'The axes split the grid into four <b>quadrants</b> (quarters). In quadrant I, x and y are both positive, so all three ratios are positive.',
				'In II, only y is positive, so only sin. In III, x and y are both negative, so tan = y ÷ x is positive. In IV, only x is positive, so only cos.'
			],
			callout: {
				kind: 'tip',
				text: 'Memory aid, read anticlockwise from quadrant I: A, S, T, C (All, Sin, Tan, Cos). Many people call it the CAST diagram, read from IV.'
			},
			changes: ['+ quadrant tints and labels', '+ A S T C letters'],
			metrics: { theta: '240°', cos: '−0.5', sin: '−0.866' },
			scene: {
				entities: {
					...tint('q1', 0, 0, 'given'),
					...tint('q2', -1.5, 0, 'blue'),
					...tint('q3', -1.5, -1.5, 'teal'),
					...tint('q4', 0, -1.5, 'accent'),
					...plane(),
					n1: text(X(1.3), Y(1.3), 'I', { size: 20 }),
					n2: text(X(-1.3), Y(1.3), 'II', { size: 20 }),
					n3: text(X(-1.3), Y(-1.3), 'III', { size: 20 }),
					n4: text(X(1.3), Y(-1.3), 'IV', { size: 20 }),
					...letters(),
					sA: text(X(0.6), Y(0.36), 'all +', { size: 15, bold: false }),
					sS: text(X(-0.4), Y(0.46), 'sin +', { size: 15, bold: false }),
					sT: text(X(-0.8), Y(-0.54), 'tan +', { size: 15, bold: false }),
					sC: text(X(0.6), Y(-0.69), 'cos +', { size: 15, bold: false }),
					...pointP(240),
					key: panel(
						425,
						90,
						355,
						[
							'I: $x > 0,\\ y > 0$: all +',
							'II: $x < 0,\\ y > 0$: sin +',
							'III: $x < 0,\\ y < 0$: tan +',
							'IV: $x > 0,\\ y < 0$: cos +'
						],
						{ title: 'Signs by quadrant' }
					)
				}
			}
		},
		{
			short: 'Past 360°',
			chapter: 'explore',
			title: 'Angles bigger than 360° and less than 0°',
			body: [
				'Keep turning past a full circle: 405° is one full turn plus 45°, so it lands where 45° does. sin 405° = sin 45° ≈ 0.707.',
				'A <b>negative angle</b> means turning clockwise. −30° lands where 330° does, so sin(−30°) = −0.5. In radians, a full turn is 2π, so adding 2π never changes sin or cos.'
			],
			changes: ['~ θ → 405°', '~ θ → −30°', '+ trail arcs', '+ radian labels'],
			metrics: { theta: '−30°', cos: '0.866', sin: '−0.5' },
			scene: {
				entities: {
					...plane(),
					...spiral('trail', 405, 0.28, 0.55),
					cw: arc(OX, OY, 0.75 * R, 0, -30, { tone: 'accent', arrow: true }),
					oq: {
						...segment(OX, OY, X(cosd(45)), Y(sind(45)), { tone: 'unknown', width: 3 }),
						alpha: 0.6
					},
					Q: point(F, cosd(45), sind(45), { tone: 'unknown', r: 9, label: '405°' }),
					...pointP(-30, '−30°'),
					laps: panel(
						425,
						90,
						355,
						[
							'405° = 9π⁄4: same spot as 45°',
							'$(0.707, 0.707)$',
							'−30° = −π⁄6: same spot as 330°',
							'$(0.866, -0.5)$'
						],
						{ title: 'Same spot, same sin and cos' }
					)
				}
			}
		},
		{
			short: 'Degrees or radians?',
			chapter: 'insight',
			title: 'Why your calculator says sin 30 = −0.988',
			body: [
				'The number 30 alone could mean 30 degrees or 30 <b>radians</b>. In radian mode, the calculator turns 30 radians: almost five full turns. It stops below the x-axis, so the sine is negative.',
				'Both answers are right. They answer different questions.'
			],
			callout: {
				kind: 'warn',
				text: 'Before any trig on a calculator, check the mode: D/DEG for degrees, R/RAD for radians. Test with sin 30: degree mode gives 0.5.'
			},
			changes: ['+ two calculator displays', '~ P spins 30 radians'],
			metrics: { theta: '30 rad', cos: '0.154', sin: '−0.988' },
			scene: {
				entities: {
					...plane(),
					...spiral('trail', (30 * 180) / Math.PI, 0.12, 0.62),
					...pointP((30 * 180) / Math.PI),
					...display('deg', 110, 'DEG: sin 30 = 0.5'),
					...display('rad', 200, 'RAD: sin 30 = −0.988'),
					turns: text(605, 300, '30 rad ≈ 1718.9° ≈ 4.8 turns', {
						size: 17,
						tone: 'muted',
						bold: false
					}),
					stop: text(605, 335, 'stops at about 278.9°', { size: 17, tone: 'muted', bold: false })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>On the unit circle, the point at angle θ is (cos θ, sin θ). tan θ = sin θ ÷ cos θ.</li><li>This works for every angle: past 90°, past 360°, and negative (clockwise).</li><li>Use the reference angle to the x-axis, then fix the sign by the quadrant: All, Sin, Tan, Cos.</li><li>Adding a full turn (360° or 2π) does not change sin or cos.</li><li>Check your calculator mode: degrees or radians.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: let P go round and round, and plot its height. You get a wave.'
			},
			changes: ['− calculators', '+ summary picture'],
			metrics: { theta: '150°', cos: '−0.866', sin: '0.5' },
			scene: {
				entities: {
					...plane(),
					...letters(),
					...pointP(150),
					coord1: text(602, 180, 'P = (cos θ, sin θ)', { size: 24, tone: 'blue' }),
					rule: text(602, 250, 'All · Sin · Tan · Cos', { size: 20 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is sin 210°?',
			choices: [
				{ text: '$\\frac{1}{2}$' },
				{ text: '$-\\frac{\\sqrt{3}}{2}$' },
				{ text: '$-\\frac{1}{2}$', correct: true }
			],
			explain:
				'The reference angle is 210° − 180° = 30°, so the size is sin 30° = ½. 210° is in quadrant III, where sin is negative.'
		},
		{
			kind: 'choice',
			question: 'The point at angle θ on the unit circle is (−0.6, 0.8). Which is true?',
			choices: [
				{ text: 'cos θ = −0.6 and sin θ = 0.8', correct: true },
				{ text: 'cos θ = 0.8 and sin θ = −0.6' },
				{ text: 'tan θ = 0.75' }
			],
			explain: 'The point is (cos θ, sin θ). tan θ = 0.8 ÷ (−0.6) ≈ −1.33, not 0.75.'
		}
	]
};

export default lesson;
