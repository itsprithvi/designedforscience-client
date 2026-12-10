import type { Entity, Tone } from '@dfs/engine';
import { angle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-trigonometry/01-trig-ratios.md
 * The right triangle keeps the ids tri / hyp / opp / adj (and their labels)
 * throughout, so resizing it or tilting the angle slides the shape instead
 * of popping it. A is the angle on the ground, C the square corner, B the top.
 * 40 scene units per unit; the kite scene uses hypotenuse 6 for the 20 m string.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const O: Pt = [120, 390];
const U = 40;
const rad = (d: number) => (d * Math.PI) / 180;

/** Corners A, C, B of a right triangle with hypotenuse k (units) and angle `deg` at A. */
function corners(k: number, deg: number) {
	const A: Pt = O;
	const C: Pt = [O[0] + k * Math.cos(rad(deg)) * U, O[1]];
	const B: Pt = [C[0], O[1] - k * Math.sin(rad(deg)) * U];
	return { A, B, C };
}

/** Label beside side p→q, pushed away from the point `c` inside the triangle. */
function sideText(p: Pt, q: Pt, c: Pt, value: string, tone: Tone = 'ink', size = 18): Entity {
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
	const off = Math.abs(ny) > 0.9 ? 20 : 16;
	return text(mx + nx * off, my + ny * off, value, { size, tone, anchor });
}

interface Side {
	label?: string;
	labelTone?: Tone;
	tone?: Tone;
	width?: number;
	dashed?: boolean;
}

/** The triangle: faint fill, three coloured sides with optional labels, the 90° box at C. */
function triangle(
	k: number,
	deg: number,
	s: { hyp?: Side; opp?: Side; adj?: Side } = {},
	prefix = ''
): Entities {
	const { A, B, C } = corners(k, deg);
	const mid: Pt = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
	const out: Entities = {
		[`${prefix}tri`]: polygon([...A, ...C, ...B], { tone: 'blue', fill: 0.1, width: 0 }),
		[`${prefix}rC`]: angle(C[0], C[1], 90, 180, { r: 24, tone: 'ink' })
	};
	const sides: [keyof typeof s, Pt, Pt][] = [
		['hyp', A, B],
		['opp', C, B],
		['adj', A, C]
	];
	for (const [key, p, q] of sides) {
		const o = s[key] ?? {};
		out[`${prefix}${key}`] = segment(p[0], p[1], q[0], q[1], {
			tone: o.tone ?? 'ink',
			width: o.width ?? 3,
			dashed: o.dashed
		});
		if (o.label)
			out[`${prefix}${key}L`] = sideText(p, q, mid, o.label, o.labelTone ?? o.tone ?? 'ink');
	}
	return out;
}

/** Side colours named from the angle at A: hypotenuse blue, opposite orange, adjacent green. */
const named = (extra: { hyp?: Side; opp?: Side; adj?: Side } = {}) => ({
	hyp: { label: 'hypotenuse', tone: 'blue' as Tone, ...extra.hyp },
	opp: { label: 'opposite', tone: 'accent' as Tone, ...extra.opp },
	adj: { label: 'adjacent', tone: 'teal' as Tone, ...extra.adj }
});

const ground = () => ({ ground: segment(60, O[1], 740, O[1], { tone: 'muted', width: 2 }) });

const thetaA = (deg: number, label: string, tone: Tone = 'given') =>
	angle(O[0], O[1], 0, deg, { r: 36, tone, label });

/** Kite: a small diamond at the top corner B. */
function kite(k: number, deg: number): Entity {
	const { B } = corners(k, deg);
	return polygon([B[0], B[1] - 16, B[0] + 10, B[1], B[0], B[1] + 14, B[0] - 10, B[1]], {
		tone: 'accent',
		fill: 0.7
	});
}

const eyeAt = (p: Pt, dx: number, dy: number) =>
	text(p[0] + dx, p[1] + dy, '👁', { size: 24, bold: false });

const f2 = (v: number) => v.toFixed(2);
const f3 = (v: number) => v.toFixed(3);

const SIN35 = Math.sin(rad(35));

const ratioTable = () =>
	table(
		350,
		50,
		[
			['sine', 'sin θ = opposite ÷ hypotenuse', '0.574'],
			['cosine', 'cos θ = adjacent ÷ hypotenuse', '0.819'],
			['tangent', 'tan θ = opposite ÷ adjacent', '0.700']
		],
		{ colW: [80, 280, 70], header: false }
	);

const lesson: LessonInput = {
	id: 'trig-ratios',
	title: 'sin, cos, tan: ratios that depend on angle',
	summary: 'Find the height of a kite you cannot reach, using one number that belongs to an angle.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['similar-triangles', 'pythagoras-theorem'],
	metrics: [
		{ key: 'angle', label: 'Angle' },
		{ key: 'ratio', label: 'opp ÷ hyp' },
		{ key: 'height', label: 'Kite height' }
	],
	goals: [
		{ text: 'Name the hypotenuse, opposite and adjacent sides from a chosen angle', step: 2 },
		{
			text: "See that a side ratio depends only on the angle, not on the triangle's size",
			step: 4
		},
		{ text: 'Use sin, cos and tan to find an unknown side', step: 7 }
	],
	steps: [
		{
			short: 'The kite',
			chapter: 'problem',
			title: 'How high is the kite?',
			body: [
				'A kite flies on a string that is <b>20 m</b> long. The string makes an angle of 35° with the flat ground.',
				'The kite, the point straight below it, and your hand make a triangle with a square corner. How high is the kite?'
			],
			changes: ['+ ground', '+ triangle with string 20 m', '+ angle 35°', '+ height ?'],
			metrics: { angle: '35°', ratio: '?', height: '?' },
			scene: {
				entities: {
					...ground(),
					...triangle(6, 35, {
						hyp: { label: '20 m', labelTone: 'given' },
						opp: { label: '?', labelTone: 'unknown' }
					}),
					thA: thetaA(35, '35°'),
					kite: kite(6, 35),
					q: text(560, 120, 'height = ?', { size: 32, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Name the sides',
			chapter: 'explore',
			title: 'Three sides, named from the angle',
			body: [
				'A <b>right triangle</b> is a triangle with one square corner (90°). We pick one of its other angles and call it θ (the Greek letter "theta").',
				'The <b>hypotenuse</b> is the longest side, across from the square corner. The <b>opposite</b> side is across from θ. The <b>adjacent</b> side touches θ and is not the hypotenuse.'
			],
			callout: { kind: 'concept', text: '"Adjacent" means "next to". "Opposite" means "facing".' },
			changes: ['~ sides coloured and named', '− kite'],
			metrics: { angle: '35°', ratio: '?', height: '?' },
			scene: {
				entities: {
					...ground(),
					...triangle(6, 35, named()),
					thA: thetaA(35, '$\\theta = 35^\\circ$'),
					eye: eyeAt(O, -30, -14)
				}
			}
		},
		{
			short: 'Grow it',
			chapter: 'explore',
			title: 'Make the triangle bigger. What stays the same?',
			body: [
				'Keep the angle at 35°, but make the triangle bigger or smaller. Watch the sides change.',
				'The opposite side grows. The hypotenuse grows. But the opposite side divided by the hypotenuse stays at <b>0.574</b> every time.'
			],
			changes: ['+ size slider', '+ calculation panel'],
			metrics: { angle: '35°', ratio: 0.574, height: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Hypotenuse', min: 3, max: 9, step: 0.5, value: 6 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = Number(v.k);
				const opp = k * SIN35;
				return {
					scene: {
						entities: {
							...ground(),
							...triangle(k, 35, named()),
							thA: thetaA(35, '$\\theta = 35^\\circ$'),
							calc: panel(470, 50, 300, [
								`hypotenuse = ${k}`,
								`opposite = ${f2(opp)}`,
								`opposite ÷ hypotenuse = ${f3(opp / k)}`
							])
						}
					},
					metrics: { angle: '35°', ratio: f3(opp / k), height: '?' }
				};
			}
		},
		{
			short: 'Why it stays',
			chapter: 'prove',
			title: 'Why the ratio cannot change',
			body: [
				'Both triangles have the same three angles: 35°, 90° and 55°. Triangles with the same angles are <b>similar</b>: one is a scaled copy of the other.',
				'Scaling multiplies every side by the same number. When you divide one side by another, that number appears on top and bottom, and cancels. So the ratio depends only on the angle.'
			],
			callout: {
				kind: 'insight',
				text: 'Fix the angle, and you have fixed the shape. The size does not matter.'
			},
			changes: ['+ second, smaller triangle', '~ panel shows the proof'],
			metrics: { angle: '35°', ratio: 0.574, height: '?' },
			scene: { entities: proofScene() }
		},
		{
			short: 'Steeper',
			chapter: 'predict',
			title: 'Make the angle steeper',
			body: ['Keep the hypotenuse at 6, but tilt it up from 35° to 50°.'],
			revealBody: [
				'The kite rises, so the opposite side gets longer. The ratio goes up from 0.574 to <b>0.766</b>. A different angle gives a different ratio.'
			],
			changes: ['~ θ 35° → 50°', '~ opposite 3.44 → 4.60'],
			metrics: { angle: '50°', ratio: '?', height: '?' },
			predict: {
				question: 'What happens to opposite ÷ hypotenuse?',
				choices: [
					{ text: 'It gets bigger', correct: true },
					{
						text: 'It gets smaller',
						hint: 'Look at the top corner. Does it go up or down when the angle opens?'
					},
					{
						text: 'It stays 0.574',
						hint: 'Size does not change the ratio, but the angle does. The shape changed here.'
					}
				]
			},
			scene: { entities: steeper(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: steeper(true) },
							metrics: { angle: '50°', ratio: 0.766, height: '?' }
						}
					: {}
		},
		{
			short: 'sin, cos, tan',
			chapter: 'insight',
			title: 'Every angle has three special numbers',
			body: [
				'These ratios are so useful that they have names. For θ = 35°: <b>sine</b> is 0.574, <b>cosine</b> is 0.819, and <b>tangent</b> is 0.700. We write them sin 35°, cos 35° and tan 35°.',
				'A calculator stores these numbers for every angle. "sin 35°" is one number. It is not "sin times 35".'
			],
			callout: {
				kind: 'tip',
				text: 'Now that you know what they mean, a memory aid: SOH-CAH-TOA. Sin = Opposite ÷ Hypotenuse, Cos = Adjacent ÷ Hypotenuse, Tan = Opposite ÷ Adjacent.'
			},
			changes: ['+ table of sin, cos, tan for 35°', '~ θ back to 35°'],
			metrics: { angle: '35°', ratio: 0.574, height: '?' },
			scene: {
				entities: {
					...ground(),
					...triangle(6, 35, named()),
					thA: thetaA(35, '$\\theta = 35^\\circ$'),
					ratios: ratioTable(),
					memo: text(565, 210, 'SOH · CAH · TOA', { size: 24, tone: 'muted' })
				}
			}
		},
		{
			short: 'Solve the kite',
			chapter: 'technique',
			title: 'The height of the kite',
			body: [
				'We know the hypotenuse (20 m) and want the opposite side. Sine links exactly those two.',
				'So $\\sin 35^\\circ = \\dfrac{h}{20}$. Multiply both sides by 20: $h = 20 \\times \\sin 35^\\circ \\approx 20 \\times 0.574 \\approx 11.5$ m. The kite is about <b>11.5 m</b> high.'
			],
			callout: {
				kind: 'tip',
				text: 'Your calculator must be in degree mode (it shows D or DEG). Check that sin 30 gives 0.5.'
			},
			changes: ['~ height ? → 11.5 m'],
			metrics: { angle: '35°', ratio: 0.574, height: '11.5 m' },
			scene: {
				entities: {
					...ground(),
					...triangle(6, 35, {
						hyp: { label: '20 m', tone: 'blue', width: 5, labelTone: 'given' },
						opp: { label: '11.5 m', tone: 'accent', width: 5, labelTone: 'result' }
					}),
					thA: thetaA(35, '35°'),
					kite: kite(6, 35),
					calc: panel(430, 60, 348, [
						'$\\sin 35^\\circ$ = opposite ÷ hypotenuse',
						'$0.574 = h \\div 20$',
						'$h = 20 \\times 0.574$',
						'$h \\approx 11.5$ m'
					])
				}
			}
		},
		{
			short: 'Other angle',
			chapter: 'explore',
			title: 'Opposite and adjacent depend on the angle',
			body: [
				'Now stand at the top corner, where the angle is 55°. The side that was "opposite" is now next to you, so it is <b>adjacent</b>.',
				'The hypotenuse never changes, because it faces the square corner. The other two names depend on which angle you choose.'
			],
			callout: {
				kind: 'warn',
				text: 'Always mark your angle θ first, then name the sides. The names belong to the angle, not to the triangle.'
			},
			changes: ['~ θ moves from A (35°) to B (55°)', '~ opposite and adjacent labels swap'],
			metrics: { angle: '55°', ratio: 0.819, height: '11.5 m' },
			scene: {
				entities: (() => {
					const { B } = corners(6, 35);
					return {
						...ground(),
						...triangle(6, 35, {
							hyp: { label: 'hypotenuse', tone: 'blue' },
							opp: { label: 'adjacent', tone: 'teal' },
							adj: { label: 'opposite', tone: 'accent' }
						}),
						thA: thetaA(35, '35°', 'muted'),
						thB: angle(B[0], B[1], 215, 270, {
							r: 36,
							tone: 'given',
							label: '$\\theta = 55^\\circ$'
						}),
						eye: eyeAt(B, 0, -30),
						calc: panel(400, 50, 370, ['sin 55° = AC ÷ AB = 16.38 ÷ 20 = 0.819', 'cos 35° = 0.819'])
					};
				})()
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a right triangle, name the sides from your angle θ: hypotenuse, opposite, adjacent.</li><li>Same angle → similar triangles → same side ratios, whatever the size.</li><li>sin θ = opposite ÷ hypotenuse; cos θ = adjacent ÷ hypotenuse; tan θ = opposite ÷ adjacent.</li><li>To find a side, pick the ratio that links what you know to what you want.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: exact values of sin, cos and tan for 30°, 45° and 60°, built from a square and an equilateral triangle.'
			},
			changes: ['− panel', '+ recap list'],
			metrics: { angle: '35°', ratio: 0.574, height: '11.5 m' },
			scene: {
				entities: {
					...ground(),
					...triangle(6, 35, named()),
					thA: thetaA(35, '$\\theta = 35^\\circ$'),
					ratios: ratioTable()
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A right triangle has, for angle θ, opposite side 5, adjacent side 12 and hypotenuse 13. What is tan θ?',
			choices: [
				{ text: '$\\frac{12}{13}$' },
				{ text: '$\\frac{5}{13}$' },
				{ text: '$\\frac{5}{12}$', correct: true }
			],
			explain: 'tan θ = opposite ÷ adjacent = 5 ÷ 12. The others are cos θ and sin θ.'
		},
		{
			kind: 'number',
			question:
				'A 4 m ramp makes an angle of 20° with the ground. How high does it rise? Use sin 20° ≈ 0.342 and round to 2 decimal places.',
			answer: 1.37,
			tolerance: 0.01,
			unit: 'm',
			explain:
				'The ramp is the hypotenuse and the height is opposite the 20°: height $= 4 \\times \\sin 20° \\approx 1.37$ m.'
		}
	]
};

/** Step 4: small (hypotenuse 3) and big (hypotenuse 6) triangles sharing A, at 50 units per unit. */
function proofScene(): Entities {
	const S = 50;
	const c = Math.cos(rad(35));
	const s = Math.sin(rad(35));
	const A = O;
	const out: Entities = { ...ground() };
	for (const [p, k] of [
		['s', 3],
		['', 6]
	] as const) {
		const C: Pt = [A[0] + k * c * S, A[1]];
		const B: Pt = [C[0], A[1] - k * s * S];
		out[`${p}tri`] = polygon([...A, ...C, ...B], {
			tone: 'blue',
			fill: p ? 0.25 : 0,
			width: p ? 2 : 3
		});
		out[`${p}rC`] = angle(C[0], C[1], 90, 180, { r: 22, tone: 'ink' });
		out[`${p}thB`] = angle(B[0], B[1], 215, 270, { r: p ? 22 : 34, tone: 'teal', label: '55°' });
	}
	out.thA = angle(A[0], A[1], 0, 35, { r: 30, tone: 'given', label: '35°' });
	out.calc = panel(420, 50, 350, [
		'same angles → similar triangles',
		'big = small × 2 (every side)',
		'$\\dfrac{2 \\times 1.72}{2 \\times 3} = \\dfrac{1.72}{3}$',
		'the ×2 cancels'
	]);
	return out;
}

/** Step 5: hypotenuse 6 tilted up to 50°; the new opposite side is dashed "?" until the reveal. */
function steeper(revealed: boolean): Entities {
	const opp = 6 * Math.sin(rad(50));
	return {
		...ground(),
		...triangle(
			6,
			50,
			named({
				opp: revealed
					? { label: f2(opp), labelTone: 'result' }
					: { label: '?', labelTone: 'unknown', dashed: true }
			})
		),
		thA: thetaA(50, '$\\theta = 50^\\circ$'),
		calc: panel(470, 60, 300, [
			'hypotenuse = 6',
			revealed ? `opposite = ${f2(opp)}` : 'opposite = ?',
			revealed ? `opposite ÷ hypotenuse = ${f3(opp / 6)}` : 'opposite ÷ hypotenuse = ?'
		])
	};
}

export default lesson;
