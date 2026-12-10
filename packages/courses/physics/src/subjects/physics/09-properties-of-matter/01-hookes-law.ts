import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-properties-of-matter/01-hookes-law.md
 * No physics kit yet: the spring is an open zigzag polygon with a fixed
 * number of points (so it tweens as it stretches), weights are rect discs,
 * and the vertical ruler is a polygon of ticks plus text (the kit's ruler
 * is horizontal only). Scale: 10 scene units per cm, spring top at y 60.
 * Persistent ids: spring prefixes a / b / c (bSpr, bW0…, bPtr), ext*, graph.
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const NATURAL = 10; // cm
const K = 50; // N/m, our spring
/** Extension in cm for F newtons on a spring of k N/m. */
const extCm = (F: number, k = K) => (F / k) * 100;
const lenCm = (F: number, k = K) => NATURAL + extCm(F, k);
const cm = (v: number) => `${Number(v.toFixed(1))} cm`;
const LIMIT = 7; // N, limit of proportionality for our spring

// ---- Layout: stand, ruler, springs ----
const ARM_Y = 46;
const TOP = 60; // ruler zero and the top of the coil
const PX = 10; // scene units per cm
const yAt = (lengthCm: number) => TOP + PX * lengthCm;

function stand(armTo = 440): Entities {
	const ticks: number[] = [110, TOP];
	for (let c = 0; c <= 30; c++) {
		const y = yAt(c);
		const w = c % 5 === 0 ? 12 : 6;
		ticks.push(110, y, 110 + w, y, 110, y);
	}
	const out: Entities = {
		base: segment(30, 425, 150, 425, { width: 6, tone: 'ink' }),
		post: segment(50, 425, 50, ARM_Y, { width: 5, tone: 'ink' }),
		arm: segment(50, ARM_Y, armTo, ARM_Y, { width: 5, tone: 'ink' }),
		ruler: polygon(ticks, { open: true, width: 1.5, tone: 'ink' }),
		rulerU: text(132, 72, 'cm', { size: 14, tone: 'muted', anchor: 'start' })
	};
	for (let c = 0; c <= 30; c += 5)
		out[`rn${c}`] = text(102, yAt(c), String(c), { size: 14, anchor: 'end', bold: false });
	return out;
}

/** Zigzag points for a spring at x from the arm down to `bottom`. */
function coil(x: number, bottom: number): number[] {
	const y0 = TOP + 4;
	const y1 = bottom - 4;
	const n = 14;
	const pts = [x, ARM_Y, x, y0];
	for (let k = 1; k < n; k++) pts.push(x + (k % 2 ? 13 : -13), y0 + ((y1 - y0) * k) / n);
	pts.push(x, y1, x, bottom);
	return pts;
}

interface SpringOpts {
	pointer?: boolean;
	tone?: Tone;
	/** Show the weight total beside the discs. */
	weightLabel?: boolean;
}

/** A spring hanging at x with F one-newton weights, on a spring of k N/m. */
function spring(id: string, x: number, F: number, k = K, o: SpringOpts = {}): Entities {
	const bottom = yAt(lenCm(F, k));
	const out: Entities = {
		[`${id}Spr`]: polygon(coil(x, bottom), { open: true, width: 2.5, tone: o.tone ?? 'blue' })
	};
	if (F > 0) out[`${id}Hook`] = segment(x, bottom, x, bottom + 6, { width: 2.5 });
	for (let i = 0; i < F; i++)
		out[`${id}W${i}`] = rect(x - 22, bottom + 6 + 14 * i, 44, 12, { tone: 'accent', fill: 0.6 });
	if (o.weightLabel && F > 0)
		out[`${id}WL`] = text(x + 30, bottom + 6 + 7 * F, `${F} N`, {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		});
	if (o.pointer !== false)
		out[`${id}Ptr`] = segment(x - 16, bottom, 124, bottom, {
			width: 1.5,
			dashed: true,
			tone: 'accent'
		});
	return out;
}

const SX = 200; // the single spring in steps 3–8

/** Natural-length mark and the extension bracket beside the spring. */
function extension(F: number, k = K): Entities {
	const bottom = yAt(lenCm(F, k));
	const nat = yAt(NATURAL);
	const out: Entities = {
		nat: segment(SX - 30, nat, SX + 66, nat, { width: 1.5, dashed: true, tone: 'muted' })
	};
	if (F > 0) {
		out.extB = segment(SX + 60, nat, SX + 60, bottom, { width: 2, arrow: 'both', tone: 'result' });
		out.extL = text(SX + 70, (nat + bottom) / 2, `x = ${cm(extCm(F, k))}`, {
			size: 16,
			tone: 'result',
			anchor: 'start'
		});
	}
	return out;
}

// ---- Steps 1–2: three springs and a table ----
function compare(revealed: boolean): Entities {
	return {
		...stand(),
		la: text(190, 28, 'no weight', { size: 15 }),
		lb: text(290, 28, '1 N', { size: 15 }),
		lc: text(390, 28, '4 N', { size: 15 }),
		...spring('a', 190, 0),
		...spring('b', 290, 1),
		...(revealed
			? spring('c', 390, 4)
			: { qc: text(390, 200, '?', { size: 44, tone: 'unknown' }) }),
		tbl: table(
			490,
			110,
			[
				['Weights', 'Length'],
				['0 N', cm(lenCm(0))],
				['1 N', cm(lenCm(1))],
				['4 N', revealed ? cm(lenCm(4)) : '?']
			],
			{ colW: [130, 130], rowH: 44, header: true, size: 18 }
		)
	};
}

// ---- Steps 3–6: the graph ----
const G: Frame = { x: 450, y: 70, w: 300, h: 280, xmin: 0, xmax: 20, ymin: 0, ymax: 10 };
const graph = () => ({
	graph: axes(G, { xstep: 4, ystep: 2, xlabel: 'extension (cm)', ylabel: 'force (N)' })
});
const readout = (s: string): Entities => ({
	read: text(600, 418, s, { size: 17 })
});
const springMetrics = (F: number, k = K, kKnown = false) => ({
	force: `${F} N`,
	length: cm(lenCm(F, k)),
	ext: cm(extCm(F, k)),
	k: kKnown ? `${k} N/m` : '?'
});

function points(upTo: number): Entities {
	const out: Entities = {};
	for (let n = 0; n <= upTo; n++) out[`p${n}`] = point(G, extCm(n), n, { tone: 'accent', r: 6 });
	return out;
}

function addWeights(F: number) {
	return {
		scene: {
			entities: {
				...stand(300),
				...spring('b', SX, F, K, { weightLabel: true }),
				...extension(F),
				...graph(),
				...points(F),
				...readout(`${F} N: length ${cm(lenCm(F))}, extension ${cm(extCm(F))}`)
			}
		},
		metrics: springMetrics(F)
	};
}

// ---- Step 5: three springs ----
const SPRINGS: { key: string; k: number; label: string; at: [number, number] }[] = [
	{ key: 'soft', k: 25, label: '25 N/m', at: [720, 200] },
	{ key: 'ours', k: 50, label: '50 N/m', at: [680, 100] },
	{ key: 'stiff', k: 100, label: '100 N/m', at: [585, 84] }
];

/** Straight line F = kx on G, clipped to the frame. */
function springLine(k: number): number[] {
	const xEnd = Math.min(G.xmax, (G.ymax / k) * 100);
	return [0, 0, xEnd, (k * xEnd) / 100];
}

function stiffness(key: string) {
	const chosen = SPRINGS.find((s) => s.key === key) ?? SPRINGS[1]!;
	const F = 4;
	const out: Entities = {
		...stand(300),
		...spring('b', SX, F, chosen.k, { weightLabel: true }),
		...extension(F, chosen.k),
		...graph(),
		...readout(`k = ${chosen.k} N/m: 4 N stretches it ${cm(extCm(F, chosen.k))}`)
	};
	SPRINGS.forEach((s, i) => {
		const on = s === chosen;
		out[`ln${i}`] = plot(G, springLine(s.k), {
			tone: on ? 'result' : 'muted',
			width: on ? 3.5 : 2,
			alpha: on ? 1 : 0.5
		});
		out[`lnL${i}`] = text(s.at[0], s.at[1], s.label, {
			size: 15,
			anchor: 'end',
			tone: on ? 'result' : 'muted'
		});
	});
	return { scene: { entities: out }, metrics: springMetrics(F, chosen.k, true) };
}

// ---- Step 6: past the limit ----
const bent = (x: number) => LIMIT + 1.2 * (1 - (1 - (x - 14) / 6) ** 2);
function tooFar(): Entities {
	const curve: number[] = [];
	for (let i = 0; i <= 24; i++) {
		const x = 14 + (6 * i) / 24;
		curve.push(x, bent(x));
	}
	return {
		...stand(300),
		...spring('b', SX, LIMIT, K, { weightLabel: true }),
		...extension(LIMIT),
		...graph(),
		ln1: plot(G, [0, 0, extCm(LIMIT), LIMIT], { tone: 'accent', width: 3 }),
		past: plot(G, curve, { tone: 'error', width: 3, dashed: true }),
		lim: point(G, extCm(LIMIT), LIMIT, { tone: 'result', r: 7 }),
		limL: text(650, 104, 'limit of', { size: 15, tone: 'result', anchor: 'end' }),
		limL2: text(650, 124, 'proportionality', { size: 15, tone: 'result', anchor: 'end' }),
		pastL: text(720, 178, 'past the limit', { size: 15, tone: 'error' })
	};
}

// ---- Step 7: a luggage scale ----
const LUG_K = 2000; // N/m
const LUG_X = 0.049; // m
const LUG_F = LUG_K * LUG_X; // 98 N
const LUG_M = LUG_F / 9.8; // 10 kg

function luggage(): Entities {
	const zero = 130;
	const step = 30; // scene units per 5 kg mark
	const ptr = zero + (LUG_M / 5) * step; // 190
	const out: Entities = {
		handle: rect(165, 34, 70, 16, { tone: 'ink', fill: 0.7 }),
		strap: segment(200, 50, 200, 62, { width: 4, tone: 'ink' }),
		body: rect(180, 62, 40, 228, { tone: 'muted', fill: 0.15 }),
		lSpr: polygon(
			(() => {
				const pts = [200, 66, 200, 72];
				const n = 12;
				for (let k = 1; k < n; k++) pts.push(200 + (k % 2 ? 9 : -9), 72 + ((ptr - 6 - 72) * k) / n);
				pts.push(200, ptr - 6, 200, ptr);
				return pts;
			})(),
			{ open: true, width: 2, tone: 'blue' }
		),
		lPtr: segment(183, ptr, 226, ptr, { width: 3, tone: 'error' }),
		rod: segment(200, ptr, 200, 300, { width: 3, tone: 'ink' }),
		hook: segment(200, 300, 200, 306, { width: 3, tone: 'ink' }),
		bag: counter(200, 352, { style: 'suitcase', r: 44 }),
		work: panel(
			330,
			80,
			430,
			[
				`spring: $k = ${LUG_K}$ N/m`,
				`stretch: $x = ${(LUG_X * 100).toFixed(1)}$ cm $= ${LUG_X}$ m`,
				`$F = kx = ${LUG_K} \\times ${LUG_X} = ${Math.round(LUG_F)}$ N`,
				`mass $= ${Math.round(LUG_F)} \\div 9.8 = ${Math.round(LUG_M)}$ kg`
			],
			{ title: 'Luggage scale', lineH: 40, size: 18, highlight: 3 }
		),
		even: text(545, 330, 'Equal steps of force, equal steps on the scale', { size: 17 })
	};
	[0, 5, 10, 15, 20].forEach((kg, i) => {
		const y = zero + i * step;
		out[`mk${i}`] = segment(220, y, 232, y, { width: 2, tone: 'ink' });
		out[`mkL${i}`] = text(238, y, kg === 20 ? '20 kg' : String(kg), {
			size: 14,
			anchor: 'start',
			bold: false
		});
	});
	return out;
}

const lesson: LessonInput = {
	id: 'hookes-law',
	title: 'Springs: Hooke’s law',
	summary:
		'One weight stretches a 10 cm spring to 12 cm. How long is it with four weights? Most people say 48 cm. It’s 18 cm.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['what-is-a-force', 'graphs-of-data'],
	metrics: [
		{ key: 'force', label: 'Force' },
		{ key: 'length', label: 'Length' },
		{ key: 'ext', label: 'Extension' },
		{ key: 'k', label: 'Spring constant' }
	],
	goals: [
		{ text: 'Tell length from extension', step: 3 },
		{ text: 'See from a graph that extension is proportional to force', step: 4 },
		{ text: 'Use Hooke’s law $F = kx$ and find a spring constant', step: 4 },
		{ text: 'Compare stiff and soft springs by their spring constant', step: 5 },
		{ text: 'Know that Hooke’s law stops at the limit of proportionality', step: 6 }
	],
	steps: [
		{
			short: 'A spring and a weight',
			chapter: 'problem',
			title: 'How long will the spring be with four weights?',
			body: [
				'Hang a spring from a stand. With nothing on it, it is 10 cm long. Hang one weight that pulls down with 1 N, and the spring becomes 12 cm long.',
				'Now hang four of these weights on it, one under another. <b>How long will the spring be?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'N is the newton, the unit of force. A mass of about 100 g weighs 1 N on Earth.'
			},
			changes: [
				'+ stand and ruler',
				'+ spring with no weight: 10 cm',
				'+ spring with 1 N: 12 cm',
				'+ the question'
			],
			metrics: { force: '1 N', length: cm(lenCm(1)), ext: '?', k: '?' },
			scene: { entities: compare(false) }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Four weights: how long?',
			body: ['One 1 N weight makes the spring 12 cm long. What will four weights do?'],
			revealBody: [
				'With four weights the spring is <b>18 cm</b> long. Each 1 N adds the same 2 cm: 10 + 4 × 2 = 18.',
				'Many people say 48 cm, four times 12 cm. But the spring’s own 10 cm doesn’t grow: only the <b>stretch</b> does.'
			],
			changes: ['~ (after you answer) spring with four weights appears: 18 cm'],
			metrics: { force: '1 N', length: cm(lenCm(1)), ext: '?', k: '?' },
			predict: {
				question: 'With four 1 N weights, the spring will be…',
				choices: [
					{
						text: '48 cm long (4 × 12 cm)',
						hint: 'Only the stretch grows with the weight. The spring’s own 10 cm stays the same.'
					},
					{ text: '18 cm long', correct: true },
					{
						text: 'about 15 cm long: each weight stretches it less',
						hint: 'Measure it: each weight adds the same 2 cm, as long as the spring isn’t overloaded.'
					}
				]
			},
			scene: { entities: compare(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: compare(true) },
							metrics: { force: '4 N', length: cm(lenCm(4)), ext: '?', k: '?' }
						}
					: {}
		},
		{
			short: 'Add weights',
			chapter: 'explore',
			title: 'Length and extension',
			body: [
				'How much longer the spring gets is called its <b>extension</b>: extension = stretched length − natural length. The natural length is its length with nothing on it, here 10 cm.',
				'Add weights one at a time and watch the graph of force against extension. Each newton adds the same 2 cm of extension.'
			],
			changes: [
				'− springs A and C, and the table',
				'+ extension bracket',
				'+ graph of force against extension',
				'+ weights slider'
			],
			metrics: addWeights(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'F', label: 'Weights (N)', min: 0, max: 6, step: 1, value: 1 }]
			},
			scene: addWeights(1).scene,
			live: (v) => addWeights(Math.round(Number(v.F)))
		},
		{
			short: 'A straight line',
			chapter: 'derive',
			title: 'Hooke’s law: $F = kx$',
			body: [
				'All the points lie on a <b>straight line through the origin</b>. Double the force and the extension doubles: force and extension are proportional.',
				'Divide force by extension, in metres, at any point: $4\\ \\text{N} \\div 0.08\\ \\text{m} = 50$ N/m, and $6\\ \\text{N} \\div 0.12\\ \\text{m} = 50$ N/m too. This number is the <b>spring constant</b> $k$. So $F = kx$: this is <b>Hooke’s law</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Hooke’s law uses the extension, not the length. With 4 N this spring is 18 cm long, but its extension is 18 − 10 = 8 cm.'
			},
			changes: ['− slider', '+ straight line through the points', '+ $F = kx$ and $k = 50$ N/m'],
			metrics: springMetrics(4, K, true),
			scene: {
				entities: {
					...stand(300),
					...spring('b', SX, 4, K, { weightLabel: true }),
					...extension(4),
					...graph(),
					ln1: plot(G, springLine(K), { tone: 'accent', width: 3 }),
					...points(6),
					law: text(520, 110, '$F = kx$', { size: 28, tone: 'result' }),
					work: panel(
						600,
						245,
						160,
						[
							`$k = \\dfrac{F}{x} = \\dfrac{4}{${(extCm(4) / 100).toFixed(2)}}$`,
							`$k = ${K}\\ \\text{N/m}$`
						],
						{ lineH: 30, size: 17, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Stiff and soft',
			chapter: 'explore',
			title: 'A bigger k means a stiffer spring',
			body: [
				'Springs aren’t all the same. Switch between three springs, each holding 4 N. A <b>stiff</b> spring has a big $k$; a <b>soft</b> spring has a small $k$.',
				'Turn Hooke’s law round: extension $= F \\div k$. The 25 N/m spring stretches $4 \\div 25 = 0.16$ m, which is 16 cm. The 100 N/m spring stretches only 4 cm. On the graph, <b>steeper means stiffer</b>.'
			],
			changes: ['− points and panel', '+ three springs’ lines', '+ spring chooser'],
			metrics: stiffness('ours').metrics,
			interact: {
				kind: 'toggle',
				key: 'spring',
				label: 'Spring',
				value: 'ours',
				options: [
					{ value: 'soft', label: 'Soft: 25 N/m' },
					{ value: 'ours', label: 'Ours: 50 N/m' },
					{ value: 'stiff', label: 'Stiff: 100 N/m' }
				]
			},
			scene: stiffness('ours').scene,
			live: (v) => stiffness(String(v.spring))
		},
		{
			short: 'Too far',
			chapter: 'insight',
			title: 'Where Hooke’s law stops',
			body: [
				'Hooke’s law only works up to a point. Load this spring past 7 N and the graph stops being straight. That point is called the <b>limit of proportionality</b>.',
				'Pull much further and the spring is damaged: take the weights off and it stays longer than 10 cm. It has gone past its <b>elastic limit</b>. Before that limit, the spring is <b>elastic</b>: it goes back to its natural length.'
			],
			callout: {
				kind: 'concept',
				text: 'Hooke’s law is a model. Springs and metal wires follow it for small stretches, but not everything does: a rubber band’s graph is never a straight line.'
			},
			changes: [
				'− toggle and the other springs’ lines',
				'+ seven weights',
				'+ the limit, and the bent curve beyond it'
			],
			metrics: springMetrics(LIMIT, K, true),
			scene: { entities: tooFar() }
		},
		{
			short: 'A luggage scale',
			chapter: 'technique',
			title: 'Weighing a bag with a spring',
			body: [
				'A luggage scale is a stiff spring with a scale beside it. Its spring has $k = 2000$ N/m. Hang a bag on it and the spring stretches 4.9 cm.',
				'Hooke’s law gives the pull: $F = kx = 2000 \\times 0.049 = 98$ N. On Earth a mass weighs 9.8 N per kilogram, so this bag is 98 ÷ 9.8 = <b>10 kg</b>.',
				'Because the extension is proportional to the force, the marks on the scale are <b>evenly spaced</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Kitchen scales, bathroom scales and newton meters (spring balances) all work the same way.'
			},
			changes: ['− stand, spring and graph', '+ luggage scale and bag', '+ working'],
			metrics: {
				force: `${Math.round(LUG_F)} N`,
				length: '—',
				ext: cm(LUG_X * 100),
				k: `${LUG_K} N/m`
			},
			scene: { entities: luggage() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Extension</b> = stretched length − natural length.</li><li><b>Hooke’s law:</b> $F = kx$. Force and extension are proportional, so the graph is a straight line through the origin.</li><li>The <b>spring constant</b> $k$ (N/m) is the force per metre of stretch. A bigger $k$ means a stiffer spring.</li><li>Our spring: $k = 50$ N/m, so 4 N gives 8 cm of extension and a length of 18 cm, not 48 cm.</li><li>The law holds only up to the <b>limit of proportionality</b>. Past the elastic limit, a spring stays stretched.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the same idea for wires and rods, with stress, strain and Young’s modulus.'
			},
			changes: ['− luggage scale', '+ recap card'],
			metrics: springMetrics(4, K, true),
			scene: {
				entities: {
					...stand(300),
					...spring('b', SX, 4, K, { weightLabel: true }),
					...extension(4),
					rules: panel(
						370,
						90,
						400,
						[
							'Extension = length − natural length',
							'$F = kx$: force ∝ extension',
							'$k$ in N/m: bigger $k$, stiffer spring',
							'Ours: 4 N → 8 cm, length 18 cm',
							'Only up to the limit of proportionality'
						],
						{ title: 'Rules', lineH: 36, size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A spring is 20 cm long with nothing on it, and 24 cm long holding 2 N. Within its limit, how long is it holding 5 N?',
			choices: [
				{ text: '60 cm' },
				{ text: '30 cm', correct: true },
				{ text: '50 cm' },
				{ text: '44 cm' }
			],
			explain:
				'Each newton adds $4 \\div 2 = 2$ cm of extension, so 5 N gives 10 cm: $20 + 10 = 30$ cm. Only the extension grows, not the natural length.'
		},
		{
			kind: 'number',
			question:
				'A spring has a spring constant $k = 40$ N/m. How far does it stretch when you hang 6 N on it? (Answer in cm.)',
			answer: 15,
			tolerance: 0.1,
			unit: 'cm',
			explain: '$x = F \\div k = 6 \\div 40 = 0.15$ m, which is 15 cm.'
		}
	]
};

export default lesson;
