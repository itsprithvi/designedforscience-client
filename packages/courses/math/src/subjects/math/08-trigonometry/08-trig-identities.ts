import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	circle,
	panel,
	point,
	polygon,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-trigonometry/08-trig-identities.md
 * The storyboard's 160 px radius does not fit the 450-high stage, so the
 * unit circle has radius 140 px (axes −1.3…1.3, equal scale) centred at
 * (220, 240), with panels from x 430. In step 6 the circle shrinks to the
 * lower left to make room for the wide reciprocal table.
 */

type Entities = Record<string, Entity>;

const F: Frame = { x: 38, y: 58, w: 364, h: 364, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3 };
/** Step 6: the same picture, smaller, in the lower left. */
const FS: Frame = { x: 40, y: 200, w: 208, h: 208, xmin: -1.3, xmax: 1.3, ymin: -1.3, ymax: 1.3 };

const rad = (d: number) => (d * Math.PI) / 180;
const cosd = (d: number) => Math.cos(rad(d));
const sind = (d: number) => Math.sin(rad(d));
const f4 = (v: number) => (Math.abs(v) < 5e-5 ? 0 : v).toFixed(4);
const f3 = (v: number) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(3);

const plane = (f: Frame): Entities => ({
	ax: axes(f, { xstep: 1, ystep: 1 }),
	uc: circle(sx(f, 0), sy(f, 0), sx(f, 1) - sx(f, 0), { tone: 'ink' })
});

const labelPos = (d: number) =>
	`${sind(d) >= -1e-9 ? 'n' : 's'}${cosd(d) >= -1e-9 ? 'e' : 'w'}` as const;

const pointP = (f: Frame, d: number): Entities => ({
	op: segment(sx(f, 0), sy(f, 0), sx(f, cosd(d)), sy(f, sind(d)), { tone: 'blue', width: 3 }),
	P: point(f, cosd(d), sind(d), { tone: 'blue', r: 9, label: 'P', labelPos: labelPos(d) })
});

/**
 * The right triangle O–F–P under (or over) P: green leg along the x-axis,
 * orange leg up to P, blue hypotenuse 1. `names` labels the legs cos θ and
 * sin θ; otherwise they show their lengths.
 */
function triangle(f: Frame, d: number, names: boolean, small = false): Entities {
	const c = cosd(d);
	const s = sind(d);
	const ox = sx(f, 0);
	const oy = sy(f, 0);
	const fx = sx(f, c);
	const py = sy(f, s);
	const out: Entities = {
		tri: polygon([0, 0, c, 0, c, s], { frame: f, tone: 'given', fill: 0.22, width: 0 }),
		drop: segment(fx, py, fx, oy, { dashed: true, tone: 'muted', width: 2 }),
		xs: segment(ox, oy, fx, oy, { tone: 'result', width: 5 }),
		ys: segment(fx, oy, fx, py, { tone: 'accent', width: 5 })
	};
	if (Math.abs(s) > 0.08 && Math.abs(c) > 0.08) {
		const u = s >= 0 ? 90 : 270;
		const v = c >= 0 ? 180 : 0;
		const [a, b] = (v - u + 360) % 360 === 90 ? [u, v] : [v, u];
		out.rt = angle(fx, oy, a, b, { r: small ? 14 : 22, tone: 'ink' });
	}
	if (small) return out;
	const unit = sx(f, 1) - ox;
	out.lx = text((ox + fx) / 2, oy + (s >= 0 ? 24 : -24), names ? 'cos θ' : f3(Math.abs(c)), {
		size: 16,
		tone: 'result'
	});
	out.ly = text(fx + (c >= 0 ? 38 : -38), (oy + py) / 2, names ? 'sin θ' : f3(Math.abs(s)), {
		size: 16,
		tone: 'accent'
	});
	// The hypotenuse label sits on the side of OP away from the triangle.
	const mx = (ox + fx) / 2;
	const my = (oy + py) / 2;
	const dx = (-c / 2) * unit;
	const dy = (s / 2) * unit;
	const len = Math.hypot(dx, dy) || 1;
	out.lh = text(mx + (dx / len) * 20, my - (dy / len) * 20, '1', { size: 18, tone: 'blue' });
	return out;
}

const rows37 = ['37°', '0.3622', '0.6378', '1'];
const head = ['θ', 'sin²θ', 'cos²θ', 'sum'];
const COLS = [80, 90, 90, 90];

const live4 = (d: number) => {
	const s2 = sind(d) ** 2;
	const c2 = cosd(d) ** 2;
	return {
		scene: {
			entities: {
				...triangle(F, d, false),
				...plane(F),
				...pointP(F, d),
				proof: panel(
					430,
					30,
					350,
					[
						'Pythagoras: leg² + leg² = hypotenuse²',
						'(cos θ)² + (sin θ)² = 1²',
						'sin²θ + cos²θ = 1',
						`sin²θ = ${f4(s2)},  cos²θ = ${f4(c2)}`,
						`sum = ${f4(s2 + c2)}`
					],
					{ size: 16, highlight: 2 }
				),
				tries: table(430, 260, [head, rows37, ['150°', '0.25', '0.75', '1']], { colW: COLS }),
				hint: text(605, 400, 'Drag P into every quadrant.', {
					size: 16,
					tone: 'muted',
					bold: false
				})
			}
		},
		metrics: { sin2: f4(s2), cos2: f4(c2), sum: 1 }
	};
};

const lesson: LessonInput = {
	id: 'trig-identities',
	title: 'sin²θ + cos²θ = 1 and friends',
	summary: 'Pythagoras on the unit circle gives a rule that holds for every single angle.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['the-unit-circle', 'expanding-brackets'],
	metrics: [
		{ key: 'sin2', label: 'sin²θ' },
		{ key: 'cos2', label: 'cos²θ' },
		{ key: 'sum', label: 'sin²θ + cos²θ' }
	],
	goals: [
		{ text: 'Prove sin²θ + cos²θ = 1 from the unit circle', step: 4 },
		{ text: 'Meet sec, cosec and cot, and derive 1 + tan²θ = sec²θ', step: 6 },
		{ text: 'Use identities to find one ratio from another, and spot fake identities', step: 9 }
	],
	steps: [
		{
			short: 'A strange claim',
			chapter: 'problem',
			title: 'Does this always give 1?',
			body: [
				'Someone tells you: "Pick any angle. Square its sine, square its cosine, and add. You always get exactly 1."',
				'That sounds too neat to be true. Is it? And if it is, <b>why</b>?'
			],
			changes: ['+ claim', '+ empty test table'],
			metrics: { sin2: '?', cos2: '?', sum: '?' },
			scene: {
				entities: {
					claim: text(400, 120, 'sin²θ + cos²θ = 1 for every θ?', { size: 28, tone: 'unknown' }),
					tries: table(225, 200, [head, ['37°', '?', '?', '?']], { colW: COLS })
				}
			}
		},
		{
			short: 'Test one angle',
			chapter: 'explore',
			title: 'Try θ = 37°',
			body: [
				'First, notation. $\\sin^2\\theta$ means $(\\sin\\theta)^2$: find the sine, then square it. It does <b>not</b> mean the sine of θ².',
				'At 37°: $0.6018^2 \\approx 0.3622$ and $0.7986^2 \\approx 0.6378$. They add to <b>1</b>. One angle is not a proof, though.'
			],
			changes: ['+ unit circle with P at 37°', '+ panel', '~ table row 37° filled'],
			metrics: { sin2: '0.3622', cos2: '0.6378', sum: 1 },
			scene: {
				entities: {
					...plane(F),
					...pointP(F, 37),
					th: angle(sx(F, 0), sy(F, 0), 0, 37, { r: 32, tone: 'unknown', label: '37°' }),
					work: panel(
						430,
						30,
						350,
						[
							'sin²θ means (sin θ)²',
							'sin 37° ≈ 0.6018 → squared ≈ 0.3622',
							'cos 37° ≈ 0.7986 → squared ≈ 0.6378',
							'0.3622 + 0.6378 = 1.0000'
						],
						{ size: 16, highlight: 3 }
					),
					tries: table(430, 230, [head, rows37], { colW: COLS })
				}
			}
		},
		{
			short: 'A harder test',
			chapter: 'predict',
			title: 'Will it work at 150°?',
			body: ['At 150°, cos θ is negative: about −0.866. Will the sum still be 1?'],
			revealBody: [
				'$0.5^2 + (-0.866)^2 = 0.25 + 0.75 = 1$. Squaring a negative number gives a positive one, so the <b>sign does not matter</b>.'
			],
			changes: ['~ θ 37° → 150°', '+ table row 150°'],
			metrics: { sin2: '?', cos2: '?', sum: '?' },
			predict: {
				question: 'Will sin²150° + cos²150° still be 1?',
				choices: [
					{ text: 'Yes, still 1', correct: true },
					{
						text: 'No, the negative cos makes it less than 1',
						hint: 'What is (−0.866) × (−0.866)? A negative times a negative…'
					},
					{ text: 'Only works below 90°', hint: 'Try it: square each value, then add.' }
				]
			},
			scene: {
				entities: {
					...plane(F),
					...pointP(F, 150),
					th: angle(sx(F, 0), sy(F, 0), 0, 150, { r: 32, tone: 'unknown', label: '150°' }),
					coords: text(605, 80, 'P ≈ (−0.866, 0.5)', { size: 22, tone: 'blue' }),
					tries: table(430, 230, [head, rows37, ['150°', '?', '?', '?']], { colW: COLS })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...plane(F),
									...pointP(F, 150),
									th: angle(sx(F, 0), sy(F, 0), 0, 150, {
										r: 32,
										tone: 'unknown',
										label: '150°'
									}),
									coords: text(605, 80, 'P ≈ (−0.866, 0.5)', { size: 22, tone: 'blue' }),
									work: panel(430, 120, 350, ['$0.5^2 + (-0.866)^2$', '$= 0.25 + 0.75 = 1$'], {
										size: 18,
										highlight: 1
									}),
									tries: table(430, 230, [head, rows37, ['150°', '0.25', '0.75', '1']], {
										colW: COLS
									})
								}
							},
							metrics: { sin2: '0.25', cos2: '0.75', sum: 1 }
						}
					: {}
		},
		{
			short: 'Why: Pythagoras',
			chapter: 'prove',
			title: 'The proof is a right triangle',
			body: [
				'P is at (cos θ, sin θ), and its distance from the centre is 1. The two coordinates are the legs of a right triangle, and 1 is the hypotenuse.',
				"By Pythagoras: $\\cos^2\\theta + \\sin^2\\theta = 1^2 = 1$. This works in every quadrant, because the legs' lengths are the sizes of the coordinates, and squaring ignores the signs. So it is true for <b>every angle</b>."
			],
			callout: {
				kind: 'concept',
				text: 'An <b>identity</b> is an equation that is true for every value of the letter, not only some.'
			},
			changes: ['+ right triangle inside the circle', '+ proof panel'],
			metrics: { sin2: '0.3622', cos2: '0.6378', sum: 1 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						x: { key: 'th', min: 0, max: 360, step: 1, value: 37 },
						project: ({ x, y }) => {
							let a = (Math.atan2(sy(F, 0) - y, x - sx(F, 0)) * 180) / Math.PI;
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
			short: 'tan from sin, cos',
			chapter: 'derive',
			title: 'tan θ = sin θ ÷ cos θ',
			body: [
				'On the unit circle, tan θ = y ÷ x. And y is sin θ, x is cos θ.',
				'So $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, for every angle where cos θ is not 0. Check at 37°: $0.6018 \\div 0.7986 \\approx 0.7536$, which is tan 37°.'
			],
			changes: ['~ panel shows the tan identity'],
			metrics: { sin2: '0.3622', cos2: '0.6378', sum: 1 },
			scene: {
				entities: {
					...triangle(F, 37, true),
					...plane(F),
					...pointP(F, 37),
					tanp: panel(
						430,
						60,
						350,
						[
							'tan θ = opposite ÷ adjacent',
							'= y ÷ x',
							'= sin θ ÷ cos θ',
							'0.6018 ÷ 0.7986 ≈ 0.7536 = tan 37°'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'sec, cosec, cot',
			chapter: 'derive',
			title: 'sec, cosec and cot',
			body: [
				'Three more ratios are the <b>reciprocals</b> (1 divided by) of the first three: sec θ = 1 ÷ cos θ, cosec θ = 1 ÷ sin θ, and cot θ = 1 ÷ tan θ.',
				'Divide every part of sin²θ + cos²θ = 1 by cos²θ. Since sin ÷ cos = tan and 1 ÷ cos = sec, you get a second identity: $\\tan^2\\theta + 1 = \\sec^2\\theta$.'
			],
			callout: {
				kind: 'tip',
				text: 'Dividing by sin²θ instead gives $1 + \\cot^2\\theta = \\text{cosec}^2\\theta$. Try it.'
			},
			changes: ['+ reciprocal table', '~ panel derives tan²θ + 1 = sec²θ'],
			metrics: { sin2: '0.3622', cos2: '0.6378', sum: 1 },
			scene: {
				entities: {
					...triangle(FS, 37, true, true),
					...plane(FS),
					...pointP(FS, 37),
					recips: table(
						40,
						20,
						[
							['secant', 'sec θ = 1 ÷ cos θ'],
							['cosecant', 'cosec θ = 1 ÷ sin θ (also written csc θ)'],
							['cotangent', 'cot θ = 1 ÷ tan θ']
						],
						{ colW: [160, 560], header: false }
					),
					derive: panel(
						300,
						170,
						470,
						[
							'start: sin²θ + cos²θ = 1',
							'divide every term by cos²θ',
							'tan²θ + 1 = sec²θ',
							'at 37°: 0.5678 + 1 = 1.5678 ≈ 1.2521²'
						],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'The "co" in cosine',
			chapter: 'insight',
			title: 'sin(90° − θ) = cos θ',
			body: [
				'In a right triangle, the two smaller angles add up to 90°. So if one is θ, the other is 90° − θ. These are called <b>complementary</b> angles.',
				'The side opposite one angle is adjacent to the other. So $\\sin(90^\\circ - \\theta) = \\cos\\theta$. That is where the name comes from: <b>co</b>sine is the sine of the <b>co</b>mplement.'
			],
			changes: ['− unit circle', '+ right triangle with both acute angles'],
			metrics: { sin2: '0.3622', cos2: '0.6378', sum: 1 },
			scene: {
				entities: {
					rtri: polygon([140, 370, 460, 370, 460, 128.9], {
						tone: 'given',
						fill: 0.2,
						cornerLabels: ['A', '', 'B']
					}),
					aA: angle(140, 370, 0, 37, { r: 52, tone: 'unknown', label: '37°' }),
					aB: angle(460, 128.9, 217, 270, { r: 42, tone: 'blue', label: '53°' }),
					aC: angle(460, 370, 90, 180, { r: 24, tone: 'ink' }),
					side: segment(460, 370, 460, 128.9, { tone: 'accent', width: 5 }),
					oppA: text(478, 215, 'opposite (from A)', { size: 16, tone: 'unknown', anchor: 'start' }),
					adjB: text(478, 250, 'adjacent (from B)', { size: 16, tone: 'blue', anchor: 'start' }),
					comp: panel(510, 300, 270, ['37° + 53° = 90°', 'sin 53° = cos 37° ≈ 0.7986'], {
						size: 16,
						highlight: 1
					})
				}
			}
		},
		{
			short: 'A fake identity',
			chapter: 'insight',
			title: 'Is sin(A + B) = sin A + sin B?',
			body: [
				'It looks like brackets you can split. Test it with A = 30° and B = 60°.',
				'Left side: sin 90° = 1. Right side: 0.5 + 0.866 ≈ 1.366. They are different. <b>One counterexample is enough</b> to show a claim is not an identity.'
			],
			callout: {
				kind: 'warn',
				text: 'sin(A + B) ≠ sin A + sin B. Brackets split over a plus sign when you multiply: 2(A + B) = 2A + 2B. Sine is not "multiply by a number", so it does not split. The same goes for cos and tan.'
			},
			changes: ['− triangle', '+ fake identity test', '+ stacked height bars'],
			metrics: { sin2: '–', cos2: '–', sum: '–' },
			scene: {
				entities: {
					claim: text(400, 42, 'sin(A + B) = sin A + sin B ?', { size: 26, tone: 'unknown' }),
					ab: text(400, 78, 'A = 30°, B = 60°', { size: 18, tone: 'muted', bold: false }),
					left: panel(30, 105, 330, ['sin(30° + 60°) = sin 90° = 1'], { size: 16 }),
					neq: text(385, 132, '≠', { size: 34, tone: 'error' }),
					right: panel(410, 105, 370, ['sin 30° + sin 60° ≈ 0.5 + 0.866 = 1.366'], {
						size: 16
					}),
					gx: segment(100, 330, 300, 330, { tone: 'muted', width: 1.5 }),
					uc: circle(200, 330, 80, { tone: 'ink' }),
					b30: segment(269.3, 330, 269.3, 290, { tone: 'accent', width: 5 }),
					b60: segment(240, 330, 240, 260.7, { tone: 'given', width: 5 }),
					b90: segment(200, 330, 200, 250, { tone: 'result', width: 5 }),
					l30: text(269.3, 345, '30°', { size: 14, bold: false }),
					l60: text(240, 345, '60°', { size: 14, bold: false }),
					l90: text(200, 345, '90°', { size: 14, bold: false }),
					top: segment(200, 250, 470, 250, { dashed: true, tone: 'muted', width: 2 }),
					topl: text(480, 250, 'height 1: top of the circle', {
						size: 15,
						anchor: 'start',
						bold: false
					}),
					s30: segment(380, 330, 380, 290, { tone: 'accent', width: 8 }),
					s60: segment(380, 290, 380, 220.7, { tone: 'given', width: 8 }),
					sl: text(395, 215, '0.5 + 0.866 = 1.366', { size: 15, tone: 'error', anchor: 'start' }),
					sb: text(380, 345, 'stacked', { size: 14, bold: false })
				}
			}
		},
		{
			short: 'Use it',
			chapter: 'technique',
			title: 'Know sin θ, find cos θ',
			body: [
				'Suppose θ is acute (less than 90°) and sin θ = 3⁄5. Rearrange the identity: $\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - \\frac{9}{25} = \\frac{16}{25}$.',
				'So cos θ = 4⁄5. It is positive because θ is in quadrant I. Then tan θ = sin θ ÷ cos θ = <b>3⁄4</b>.'
			],
			changes: ['− fake identity', '+ 3-4-5 triangle and panel'],
			metrics: { sin2: '9⁄25', cos2: '16⁄25', sum: 1 },
			scene: {
				entities: {
					rtri: polygon([80, 380, 320, 380, 320, 200], {
						tone: 'given',
						fill: 0.2,
						sideLabels: ['4', '3', '5'],
						cornerLabels: ['A', '', '']
					}),
					aA: angle(80, 380, 0, 36.87, { r: 52, tone: 'unknown', label: 'θ' }),
					aC: angle(320, 380, 90, 180, { r: 22, tone: 'ink' }),
					use: panel(
						370,
						70,
						410,
						[
							'sin θ = 3⁄5',
							'cos²θ = 1 − sin²θ = 1 − 9⁄25 = 16⁄25',
							'cos θ = 4⁄5 (θ acute, so positive)',
							'tan θ = (3⁄5) ÷ (4⁄5) = 3⁄4'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>sin²θ means (sin θ)².</li><li>sin²θ + cos²θ = 1 for every θ: Pythagoras on the unit circle.</li><li>tan θ = sin θ ÷ cos θ.</li><li>sec θ = 1 ÷ cos θ, cosec θ = 1 ÷ sin θ, cot θ = 1 ÷ tan θ; and tan²θ + 1 = sec²θ.</li><li>sin(90° − θ) = cos θ.</li><li>sin(A + B) ≠ sin A + sin B. Test a claim with one angle before trusting it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the sine and cosine rules, which solve triangles with no right angle at all.'
			},
			changes: ['+ identity list'],
			metrics: { sin2: '0.3622', cos2: '0.6378', sum: 1 },
			scene: {
				entities: {
					...triangle(F, 37, true),
					...plane(F),
					...pointP(F, 37),
					ids: panel(
						430,
						60,
						350,
						[
							'sin²θ + cos²θ = 1',
							'tan θ = sin θ ÷ cos θ',
							'tan²θ + 1 = sec²θ',
							'sin(90° − θ) = cos θ',
							'sin(A + B) ≠ sin A + sin B'
						],
						{ size: 18, title: 'Identities' }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'θ is acute and $\\sin\\theta = \\frac{5}{13}$. What is $\\cos\\theta$?',
			choices: [
				{ text: '$\\frac{8}{13}$' },
				{ text: '$\\frac{12}{13}$', correct: true },
				{ text: '$\\frac{13}{12}$' }
			],
			explain:
				'$\\cos^2\\theta = 1 - \\frac{25}{169} = \\frac{144}{169}$, so $\\cos\\theta = \\frac{12}{13}$ (positive, as θ is acute). It is not $1 - \\sin\\theta$.'
		},
		{
			kind: 'choice',
			question: 'Which is equal to cos 20°?',
			choices: [{ text: 'sin 70°', correct: true }, { text: 'sin 20°' }, { text: 'cos 70°' }],
			explain: 'sin(90° − θ) = cos θ, and 90° − 20° = 70°.'
		}
	]
};

export default lesson;
