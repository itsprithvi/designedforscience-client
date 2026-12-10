import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	counter,
	panel,
	point,
	polygon,
	segment,
	sx,
	sy,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/12-dot-product.md
 * The kit has no `projection` entity: the light rays, dashed drop, right-angle
 * mark and thick shadow segment are built here from segments and polygons
 * (`shadowOnX`, and by hand for the slanted line in step 6).
 * The grid is x −5…5.5, y −1.5…5.5 at 40 px per unit (the storyboard's
 * −3…6 at 50 px cannot hold the pull turned past 90°, which reaches x = −5).
 * The pull `a` is a length-5 arrow along the x-axis turned with the placement
 * prop `turn` about 0, so it sweeps round between steps and on the slider.
 */

type Entities = Record<string, Entity>;

const F: Frame = { x: 30, y: 100, w: 420, h: 280, xmin: -5, xmax: 5.5, ymin: -1.5, ymax: 5.5 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const OX = X(0);
const OY = Y(0);
const TH = (Math.atan2(3, 4) * 180) / Math.PI; // ≈ 36.87°

const minus = (s: string | number) => String(s).replace(/-/g, '−');
const r2 = (v: number) => {
	const r = Math.round(v * 100) / 100;
	return r === 0 ? 0 : r;
};
const col = (a: string | number, b: string | number) =>
	`\\begin{pmatrix} ${a} \\\\ ${b} \\end{pmatrix}`;

const plane = (): Entities => ({ ax: axes(F) });

/** The pull: length 5, turned `deg` degrees from the ground. */
const pull = (deg: number): Entity => ({
	...vector(F, [0, 0], [5, 0], { tone: 'given', width: 4 }),
	turn: deg,
	origin: [OX, OY]
});

const suitcase = (): Entities => ({
	case: counter(OX - 20, OY - 17, { style: 'suitcase', r: 17 })
});

/** Light rays falling straight down onto the x-axis, and the lamp above. */
const rays = (): Entities => {
	const out: Entities = { lamp: counter(X(2), 62, { style: 'lamp', r: 20 }) };
	[-4.5, -3, -1.5, 1.5, 3, 4.5].forEach((x, i) => {
		out[`ray${i}`] = {
			...segment(X(x), F.y + 6, X(x), OY - 4, { tone: 'accent', width: 1.6, dashed: true }),
			alpha: 0.45
		};
	});
	return out;
};

/** a's shadow on the x-axis for a length-5 pull at `deg`: drop, right-angle mark, shadow. */
function shadowOnX(deg: number, label = true): Entities {
	const t = (deg * Math.PI) / 180;
	const fx = 5 * Math.cos(t);
	const fy = 5 * Math.sin(t);
	const out: Entities = {};
	if (Math.abs(fx) < 0.03) {
		out.shadow = point(F, 0, 0, { tone: 'result', r: 7 });
		return out;
	}
	const tone = fx > 0 ? 'result' : 'error';
	out.drop = segment(X(fx), Y(fy), X(fx), OY, { tone: 'ink', width: 2, dashed: true });
	const s = fx > 0 ? -0.3 : 0.3;
	if (fy > 0.4)
		out.mark = polygon([fx + s, 0, fx + s, 0.3, fx, 0.3], {
			frame: F,
			open: true,
			tone: 'ink',
			width: 2
		});
	out.shadow = segment(OX, OY, X(fx), OY, { tone, width: 8 });
	if (label)
		out.sl = text((OX + X(fx)) / 2, OY + 44, `shadow = ${minus(r2(fx))}`, { size: 18, tone });
	return out;
}

const bVec = () =>
	vector(F, [0, 0], [1, 0], { tone: 'blue', width: 4, label: '$\\mathbf{b}$', labelAt: 0.6 });

const suitcaseScene = (): Entities => ({
	...plane(),
	...rays(),
	...shadowOnX(TH),
	...suitcase(),
	a: pull(TH),
	al: text(X(3.3), Y(4), `pull $${col(4, 3)}$, strength 5`, { size: 17, tone: 'given' })
});

/** Step 5: the pull turned to `deg`, with its signed shadow. */
function signLive(deg: number) {
	const sh = r2(5 * Math.cos((deg * Math.PI) / 180));
	const word =
		Math.abs(sh) < 0.03
			? 'zero: no shadow'
			: sh > 0
				? 'positive: pulls forwards'
				: 'negative: pulls backwards';
	return {
		scene: {
			entities: {
				...plane(),
				...rays(),
				...shadowOnX(deg, false),
				...suitcase(),
				b: bVec(),
				a: pull(deg),
				th: angle(OX, OY, 0, Math.max(deg, 0.5), { r: 34, tone: 'unknown', label: `${deg}°` }),
				r1: text(625, 150, `shadow $= 5\\cos ${deg}°$`, { size: 20 }),
				r2: text(625, 195, `$= ${r2(5 * Math.cos((deg * Math.PI) / 180))}$`, {
					size: 22,
					tone: sh > 0.02 ? 'result' : sh < -0.02 ? 'error' : 'ink'
				}),
				r3: text(625, 245, `$\\mathbf{a} \\cdot \\mathbf{b} = ${sh}$`, { size: 20 }),
				r4: text(625, 295, word, {
					size: 17,
					tone: sh > 0.02 ? 'result' : sh < -0.02 ? 'error' : 'ink'
				})
			}
		},
		metrics: { angle: `${deg}°`, shadow: minus(sh), dot: minus(sh) }
	};
}

/**
 * Step 6 pieces, on a zoomed grid G (60 px per unit): points along the line L
 * (direction (2, 1)).
 */
const G: Frame = { x: 30, y: 60, w: 420, h: 360, xmin: -1.5, xmax: 5.5, ymin: -1, ymax: 5 };
const U = [2 / Math.sqrt(5), 1 / Math.sqrt(5)] as const;
const N = [-1 / Math.sqrt(5), 2 / Math.sqrt(5)] as const; // perpendicular, pointing up-left
const onL = (t: number): [number, number] => [t * U[0], t * U[1]];
const segG = (p: [number, number], q: [number, number], o: Parameters<typeof segment>[4]) =>
	segment(sx(G, p[0]), sy(G, p[1]), sx(G, q[0]), sy(G, q[1]), o);

function rightMarkL(foot: [number, number], id: string): Entities {
	const s = 0.22;
	const a: [number, number] = [foot[0] - s * U[0], foot[1] - s * U[1]];
	const b: [number, number] = [a[0] + s * N[0], a[1] + s * N[1]];
	const c: [number, number] = [foot[0] + s * N[0], foot[1] + s * N[1]];
	return { [id]: polygon([...a, ...b, ...c], { frame: G, open: true, tone: 'ink', width: 2 }) };
}

function shadowsAdd(): Entities {
	const out: Entities = { ax: axes(G) };
	out.L = segG(onL(-1.6), onL(6), { tone: 'ink', width: 2.5 });
	out.Ll = text(sx(G, onL(6)[0]) + 14, sy(G, onL(6)[1]) - 16, 'L', { size: 20 });
	[0.4, 2, 3.6, 5].forEach((t, i) => {
		const p = onL(t);
		const st: [number, number] = [p[0] + 3 * N[0], p[1] + 3 * N[1]];
		out[`lr${i}`] = { ...segG(st, p, { tone: 'accent', width: 1.6, dashed: true }), alpha: 0.45 };
	});
	const fu = onL(4 / Math.sqrt(5)); // (1.6, 0.8)
	const fw = onL(8 / Math.sqrt(5)); // (3.2, 1.6)
	const off = [0.22 * -N[0], 0.22 * -N[1]] as const; // nudge the long shadow below L
	out.du = segG([1, 2], fu, { tone: 'ink', width: 2, dashed: true });
	out.dw = segG([3, 2], fw, { tone: 'ink', width: 2, dashed: true });
	Object.assign(out, rightMarkL(fu, 'mu'), rightMarkL(fw, 'mw'));
	out.su = segG([0, 0], fu, { tone: 'given', width: 8 });
	out.sv = segG(fu, fw, { tone: 'blue', width: 8 });
	out.sw = segG([off[0], off[1]], [fw[0] + off[0], fw[1] + off[1]], { tone: 'result', width: 8 });
	out.u = vector(G, [0, 0], [1, 2], { tone: 'given', width: 4, label: '$\\mathbf{u}$' });
	out.v = vector(G, [1, 2], [3, 2], { tone: 'blue', width: 4, label: '$\\mathbf{v}$' });
	out.w = vector(G, [0, 0], [3, 2], {
		tone: 'result',
		width: 4,
		label: '$\\mathbf{u} + \\mathbf{v}$',
		labelSide: 'left',
		labelAt: 0.6
	});
	out.k1 = text(625, 140, 'shadow of $\\mathbf{u}$', { size: 18, tone: 'given' });
	out.k2 = text(625, 180, '+ shadow of $\\mathbf{v}$', { size: 18, tone: 'blue' });
	out.k3 = text(625, 220, '= shadow of $\\mathbf{u} + \\mathbf{v}$', { size: 18, tone: 'result' });
	return out;
}

const abScene = (): Entities => ({
	...plane(),
	th: angle(OX, OY, (Math.atan2(1, 2) * 180) / Math.PI, (Math.atan2(3, 1) * 180) / Math.PI, {
		r: 52,
		tone: 'unknown',
		label: '45°'
	}),
	a: {
		...vector(F, [0, 0], [2, 1], {
			tone: 'given',
			width: 4,
			label: '$\\mathbf{a}$',
			labelSide: 'right'
		}),
		turn: 0,
		origin: [OX, OY]
	},
	b: vector(F, [0, 0], [1, 3], { tone: 'blue', width: 4, label: '$\\mathbf{b}$' })
});

const lesson: LessonInput = {
	id: 'dot-product',
	title: 'The dot product as projection',
	summary: 'Measure how much one arrow points along another by looking at its shadow.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['vectors', 'trig-ratios'],
	metrics: [
		{ key: 'angle', label: 'Angle θ' },
		{ key: 'shadow', label: 'Shadow' },
		{ key: 'dot', label: 'a · b' }
	],
	goals: [
		{ text: 'Find the shadow (projection) of one vector on another', step: 2 },
		{
			text: 'Define $\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}|\\,|\\mathbf{b}| \\cos\\theta$',
			step: 3
		},
		{ text: 'Know that perpendicular vectors have dot product 0', step: 4 },
		{ text: 'Prove $\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2$', step: 7 }
	],
	steps: [
		{
			short: 'The forward part',
			chapter: 'problem',
			title: 'How much of the pull moves the suitcase?',
			body: [
				'You pull a suitcase with a rope. Your pull is the vector $\\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$: its strength (length) is $\\sqrt{16 + 9} = 5$. The ground runs along the x-axis.',
				'Part of your pull drags the suitcase <b>forward</b>; part of it lifts. How big is the forward part?'
			],
			changes: ['+ axes', '+ suitcase', '+ pull vector', '+ "forward part = ?"'],
			metrics: { angle: '?', shadow: '?', dot: '?' },
			scene: {
				entities: {
					...plane(),
					...suitcase(),
					a: pull(TH),
					al: text(X(3.3), Y(4), `pull $${col(4, 3)}$, strength 5`, { size: 17, tone: 'given' }),
					fwd: segment(OX, OY + 44, X(2.5), OY + 44, {
						tone: 'unknown',
						width: 2.5,
						dashed: true,
						arrow: 'end'
					}),
					fl: text(X(1.25), OY + 70, 'forward part = ?', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Shadows',
			chapter: 'explore',
			title: 'Shine a light straight down',
			body: [
				"Shine a light at right angles to the ground. The rope's <b>shadow</b> on the ground is exactly the forward part of the pull: <b>4</b>.",
				"This shadow is called the <b>projection</b> of $\\mathbf{a}$ onto the ground's direction. The other part, 3, points straight up and casts no shadow."
			],
			changes: ['+ light rays', '+ shadow segment', '+ drop line'],
			metrics: { angle: '?', shadow: 4, dot: '?' },
			scene: {
				entities: {
					...suitcaseScene(),
					up3: text(X(4) + 18, Y(1.5), '3', { size: 18, anchor: 'start' })
				}
			}
		},
		{
			short: 'Name it',
			chapter: 'derive',
			title: 'Shadow × length = dot product',
			body: [
				'In the right triangle, the shadow is the side next to θ and $|\\mathbf{a}|$ is the hypotenuse. So the shadow is $|\\mathbf{a}| \\cos\\theta$. Here $\\cos\\theta = \\tfrac45$, so the shadow is 4 (θ is about 36.9°).',
				'The <b>dot product</b> $\\mathbf{a} \\cdot \\mathbf{b}$ is that shadow times the length of $\\mathbf{b}$: <b>$\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}|\\,|\\mathbf{b}| \\cos\\theta$</b>. Here $|\\mathbf{b}| = 1$, so $\\mathbf{a} \\cdot \\mathbf{b} = 4$.'
			],
			callout: {
				kind: 'insight',
				text: '$|\\mathbf{a}|\\,|\\mathbf{b}| \\cos\\theta$ reads the same both ways, so $\\mathbf{a} \\cdot \\mathbf{b} = \\mathbf{b} \\cdot \\mathbf{a}$: the shadow of $\\mathbf{b}$ on $\\mathbf{a}$, times $|\\mathbf{a}|$, gives the same number.'
			},
			changes: ['+ vector b', '+ angle θ', '+ shaded triangle', '+ panel'],
			metrics: { angle: '≈ 36.9°', shadow: 4, dot: 4 },
			scene: {
				entities: {
					tri: polygon([0, 0, 4, 0, 4, 3], { frame: F, tone: 'accent', fill: 0.18, width: 0 }),
					...suitcaseScene(),
					th: angle(OX, OY, 0, TH, { r: 56, tone: 'unknown', label: 'θ' }),
					b: bVec(),
					work: panel(
						470,
						90,
						310,
						[
							'shadow = $|\\mathbf{a}| \\cos\\theta$ = $5 \\times \\tfrac45 = 4$',
							'$\\mathbf{a} \\cdot \\mathbf{b}$ = (shadow of $\\mathbf{a}$ on $\\mathbf{b}$) × $|\\mathbf{b}|$',
							'$\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}|\\,|\\mathbf{b}| \\cos\\theta$'
						],
						{ size: 15, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Straight up?',
			chapter: 'predict',
			title: 'What if the rope points straight up?',
			body: [
				'Now you pull straight upwards, at 90° to the ground. What is the dot product of the pull with the ground direction?'
			],
			changes: ['~ a turns to point straight up', '~ shadow → ?'],
			metrics: { angle: '90°', shadow: '?', dot: '?' },
			predict: {
				question: 'When the vectors are at 90°, $\\mathbf{a} \\cdot \\mathbf{b}$ is…',
				choices: [
					{ text: '0', correct: true },
					{
						text: '5',
						hint: 'That is the length of the pull. How long is its shadow on the ground?'
					},
					{ text: '1', hint: 'That is the length of b. Look at the shadow of a.' }
				]
			},
			scene: {
				entities: {
					...plane(),
					...rays(),
					...suitcase(),
					b: bVec(),
					a: pull(90),
					th: angle(OX, OY, 0, 90, { r: 34, tone: 'unknown' }),
					sl: text(OX, OY + 44, 'shadow = ?', { size: 18, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...plane(),
									...rays(),
									...suitcase(),
									b: bVec(),
									a: pull(90),
									th: angle(OX, OY, 0, 90, { r: 34, tone: 'unknown' }),
									...shadowOnX(90),
									sl: text(OX, OY + 44, 'shadow = 0', { size: 18, tone: 'result' }),
									perp: text(625, 200, 'perpendicular ⇔ $\\mathbf{a} \\cdot \\mathbf{b} = 0$', {
										size: 20,
										tone: 'result'
									})
								}
							},
							metrics: { angle: '90°', shadow: 0, dot: 0 }
						}
					: {}
		},
		{
			short: 'Signs',
			chapter: 'insight',
			title: 'Forwards, nothing, backwards',
			body: [
				'Turn the rope. While it leans forwards (angle under 90°), the shadow points forwards: the dot product is <b>positive</b>. At 90° there is no shadow: <b>zero</b>.',
				'Lean it backwards (angle over 90°) and the shadow points the <b>wrong way</b>. We count it as negative, so the dot product is <b>negative</b>: the pull is working against the forward direction.'
			],
			changes: ['+ angle slider', '~ shadow tone by sign'],
			metrics: { angle: '60°', shadow: 2.5, dot: 2.5 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'deg', label: 'Angle of a', min: 0, max: 180, step: 1, value: 60 }]
			},
			scene: { entities: {} },
			live: (v) => signLive(Number(v.deg))
		},
		{
			short: 'Shadows add',
			chapter: 'prove',
			title: 'The shadow of a path is the sum of the shadows',
			body: [
				'Walk along $\\mathbf{u}$ and then $\\mathbf{v}$. Your shadow on the line walks along with you, so the shadow of the whole trip is the shadow of the first part plus the shadow of the second.',
				'So <b>shadows add</b>: $(\\mathbf{u} + \\mathbf{v}) \\cdot \\mathbf{a} = \\mathbf{u} \\cdot \\mathbf{a} + \\mathbf{v} \\cdot \\mathbf{a}$. Stretching an arrow stretches its shadow too: $(k\\mathbf{u}) \\cdot \\mathbf{a} = k(\\mathbf{u} \\cdot \\mathbf{a})$.'
			],
			changes: ['− slider', '+ slanted line L', '+ u, v, u + v and their shadows'],
			metrics: { angle: '—', shadow: '—', dot: '—' },
			scene: { entities: shadowsAdd() }
		},
		{
			short: 'Components',
			chapter: 'derive',
			title: 'Multiply matching parts, then add',
			body: [
				'Let $\\mathbf{i}$ and $\\mathbf{j}$ be arrows of length 1 along the x- and y-axes. Any $\\mathbf{b}$ is $b_1$ steps of $\\mathbf{i}$ then $b_2$ steps of $\\mathbf{j}$. Shadows add, so $\\mathbf{b} \\cdot \\mathbf{a} = b_1(\\mathbf{i} \\cdot \\mathbf{a}) + b_2(\\mathbf{j} \\cdot \\mathbf{a})$.',
				'And $\\mathbf{a} \\cdot \\mathbf{i}$ is the shadow of $\\mathbf{a}$ on the x-axis, times 1: that is $a_1$. Likewise $\\mathbf{a} \\cdot \\mathbf{j} = a_2$. So <b>$\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2$</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The answer is one <b>number</b>, not a vector. $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix} = 2 + 3 = 5$, not $\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$.'
			},
			changes: ['− line L', '+ unit arrows i, j', '+ b split into steps', '+ panel'],
			metrics: { angle: '?', shadow: '?', dot: 5 },
			scene: {
				entities: {
					...plane(),
					ui: vector(F, [-4, 3.5], [-3, 3.5], { tone: 'ink', width: 3, label: '$\\mathbf{i}$' }),
					uj: vector(F, [-4, 3.5], [-4, 4.5], { tone: 'ink', width: 3, label: '$\\mathbf{j}$' }),
					s1: vector(F, [0, 0], [1, 0], {
						tone: 'blue',
						dashed: true,
						label: '$1\\mathbf{i}$',
						labelSide: 'right'
					}),
					s2: vector(F, [1, 0], [1, 3], {
						tone: 'blue',
						dashed: true,
						label: '$3\\mathbf{j}$',
						labelSide: 'right'
					}),
					...abScene(),
					aname: text(X(2) + 16, Y(1) + 2, `$${col(2, 1)}$`, {
						size: 16,
						tone: 'given',
						anchor: 'start'
					}),
					bname: text(X(1) - 14, Y(3) - 22, `$${col(1, 3)}$`, {
						size: 16,
						tone: 'blue',
						anchor: 'end'
					}),
					th: { ...angle(OX, OY, 26.57, 71.57, { r: 52, tone: 'unknown' }), alpha: 0 },
					work: panel(
						470,
						90,
						310,
						[
							'$\\mathbf{b} = b_1\\mathbf{i} + b_2\\mathbf{j}$',
							'$\\mathbf{b} \\cdot \\mathbf{a} = b_1(\\mathbf{i} \\cdot \\mathbf{a}) + b_2(\\mathbf{j} \\cdot \\mathbf{a})$',
							'$\\mathbf{i} \\cdot \\mathbf{a} = a_1$, $\\mathbf{j} \\cdot \\mathbf{a} = a_2$',
							'$\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2$'
						],
						{ size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Find an angle',
			chapter: 'technique',
			title: 'Two formulas, one angle',
			body: [
				'Now you have two ways to get the same number. The components give $\\mathbf{a} \\cdot \\mathbf{b} = 5$. The shadow formula says it also equals $\\sqrt5 \\times \\sqrt{10} \\times \\cos\\theta$.',
				'So $\\cos\\theta = \\dfrac{5}{\\sqrt{50}} \\approx 0.707$, and the angle between the arrows is <b>45°</b>, without a protractor.'
			],
			changes: ['− unit arrows', '+ angle arc', '~ panel'],
			metrics: { angle: '45°', shadow: '≈ 1.58', dot: 5 },
			interact: {
				kind: 'input',
				prompt:
					'Are $\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$ and $\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ perpendicular? Type their dot product.',
				answer: 0,
				hints: [
					{ values: [4], text: 'The second parts are −1 and 2. Their product is negative.' },
					{ values: [-4], text: 'The first parts are 2 and 1. Their product is +2.' }
				],
				otherHint: 'Multiply matching parts and add: $2 \\times 1 + (-1) \\times 2$.'
			},
			scene: {
				entities: {
					...abScene(),
					work: panel(
						470,
						90,
						310,
						[
							'$\\mathbf{a} \\cdot \\mathbf{b} = 2 \\times 1 + 1 \\times 3 = 5$',
							'$|\\mathbf{a}| = \\sqrt5$, $|\\mathbf{b}| = \\sqrt{10}$',
							'$\\cos\\theta = \\dfrac{5}{\\sqrt5 \\times \\sqrt{10}} = \\dfrac{5}{\\sqrt{50}} \\approx 0.707$',
							'$\\theta = 45°$'
						],
						{ size: 15, highlight: 3 }
					)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...abScene(),
									work: panel(
										470,
										90,
										310,
										[
											'$\\mathbf{a} \\cdot \\mathbf{b} = 2 \\times 1 + 1 \\times 3 = 5$',
											'$|\\mathbf{a}| = \\sqrt5$, $|\\mathbf{b}| = \\sqrt{10}$',
											'$\\cos\\theta = \\dfrac{5}{\\sqrt5 \\times \\sqrt{10}} = \\dfrac{5}{\\sqrt{50}} \\approx 0.707$',
											'$\\theta = 45°$'
										],
										{ size: 15, highlight: 3 }
									),
									perp: text(625, 360, '$2 \\times 1 + (-1) \\times 2 = 0$: perpendicular', {
										size: 16,
										tone: 'result'
									})
								}
							}
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>projection</b> (shadow) of $\\mathbf{a}$ on $\\mathbf{b}$\'s direction has length $|\\mathbf{a}| \\cos\\theta$.</li><li>$\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}|\\,|\\mathbf{b}| \\cos\\theta$: shadow times length. It is a number.</li><li>Shadows add, which gives $\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2$.</li><li>Positive: pointing together. Zero: perpendicular. Negative: pointing apart.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: step into 3D, where a new product of two vectors gives an arrow standing at right angles to both.'
			},
			changes: ['− panel', '~ back to suitcase picture'],
			metrics: { angle: '≈ 36.9°', shadow: 4, dot: 4 },
			scene: {
				entities: {
					...suitcaseScene(),
					rule1: text(
						625,
						180,
						'$\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}|\\,|\\mathbf{b}|\\cos\\theta$',
						{
							size: 20
						}
					),
					rule2: text(625, 230, '$= a_1b_1 + a_2b_2$', { size: 20 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'$\\mathbf{a} = $ $\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ and $\\mathbf{b} = $ $\\begin{pmatrix} 4 \\\\ -1 \\end{pmatrix}$. What is $\\mathbf{a} \\cdot \\mathbf{b}$?',
			answer: 5,
			explain: 'Multiply matching parts and add: $2 \\times 4 + 3 \\times (-1) = 8 - 3 = 5$.'
		},
		{
			kind: 'choice',
			question:
				'$\\mathbf{a} \\cdot \\mathbf{b}$ is negative. The angle between $\\mathbf{a}$ and $\\mathbf{b}$ is…',
			choices: [
				{ text: 'less than 90°' },
				{ text: 'exactly 90°' },
				{ text: 'more than 90°', correct: true }
			],
			explain:
				'$\\cos\\theta < 0$ when θ is more than 90°: the vectors point partly apart, so the shadow points backwards.'
		}
	]
};

export default lesson;
