import type { Entity } from '@dfs/engine';
import { energyProfile, glass } from '@dfs/kit-chem-2d';
import {
	axes,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-biomolecules-and-analysis/03-enzymes.md
 * The enzyme is a `polygon` with a V-shaped active site; its 13 points move
 * towards a flattened outline as it denatures (u = 1 − fraction folded), so
 * the shape tweens. The substrate is two triangle halves that fit the pocket.
 *
 * Model: rate ∝ 2^((T − 37)/10) × folded, folded = 1/(1 + e^((T − 42)/2.5)),
 * scaled so the peak (38 °C) is 100%: 20 °C 35%, 37 °C 99%, 60 °C 0%.
 * Optimum pH: pepsin 2, amylase 7, trypsin 8 (bells of width 1.2).
 */

type Entities = Record<string, Entity>;

const folded = (T: number) => 1 / (1 + Math.exp((T - 42) / 2.5));
const collide = (T: number) => 2 ** ((T - 37) / 10);
const raw = (T: number) => collide(T) * folded(T);
const PEAK = Math.max(...Array.from({ length: 701 }, (_, i) => raw(i / 10)));
const rate = (T: number) => (100 * raw(T)) / PEAK;
const pct = (v: number) => (v >= 10 || v === 0 ? `${Math.round(v)}%` : `${v.toFixed(1)}%`);
const foldPct = (T: number) => {
	const f = 100 * folded(T);
	return f >= 1 ? `${Math.round(f)}%` : f >= 0.05 ? `${f.toFixed(1)}%` : '0%';
};

// ── Enzyme and substrate ───────────────────────────────────────────────────
const ENZ: [number, number][] = [
	[-25, -60],
	[0, -20],
	[25, -60],
	[55, -55],
	[85, -25],
	[90, 15],
	[70, 50],
	[30, 65],
	[-30, 65],
	[-70, 50],
	[-90, 15],
	[-85, -25],
	[-55, -55]
];
const ENZ_D: [number, number][] = [
	[-35, -42],
	[0, -38],
	[35, -44],
	[62, -62],
	[96, -10],
	[78, 26],
	[76, 62],
	[18, 50],
	[-42, 70],
	[-62, 34],
	[-96, 22],
	[-74, -30],
	[-62, -66]
];

function enzyme(cx: number, cy: number, u = 0): Entity {
	return polygon(
		ENZ.flatMap(([x, y], i) => {
			const [dx, dy] = ENZ_D[i]!;
			return [cx + x + (dx - x) * u, cy + y + (dy - y) * u];
		}),
		{ tone: 'teal', fill: 0.3, width: 2.5 }
	);
}

/** Substrate halves: (ox, oy) is where the tip sits, relative to the enzyme centre. */
function substrate(
	cx: number,
	cy: number,
	left: [number, number],
	right: [number, number]
): Entities {
	const half = (sgn: number, [ox, oy]: [number, number]) =>
		polygon([cx + ox + sgn * 22, cy + oy - 42, cx + ox, cy + oy - 42, cx + ox, cy + oy], {
			tone: 'accent',
			fill: 0.55,
			width: 2
		});
	return { subL: half(-1, left), subR: half(1, right) };
}

type Stage = 'arrive' | 'bind' | 'leave';
const STAGES: Record<Stage, [[number, number], [number, number], string, string]> = {
	arrive: [[0, -105], [0, -105], 'substrate', 'enzyme + substrate'],
	bind: [[0, -22], [0, -22], 'enzyme–substrate complex', 'enzyme–substrate complex'],
	leave: [[-120, -110], [120, -110], 'products', 'enzyme + products']
};

function stageScene(s: Stage): Entities {
	const [l, r, tag, words] = STAGES[s];
	const cx = 330;
	const cy = 270;
	return {
		enz: enzyme(cx, cy),
		...substrate(cx, cy, l, r),
		site: text(cx, cy + 25, 'active site', { size: 15, tone: 'muted' }),
		tag: text(cx, s === 'bind' ? 375 : 92, tag, { size: 18, tone: 'accent' }),
		enzL: text(cx, s === 'bind' ? 405 : 375, s === 'leave' ? 'enzyme, unchanged' : 'enzyme', {
			size: 17,
			tone: 'muted'
		}),
		words: text(640, 270, words, { size: 18, w: 260 })
	};
}

// ── Rate–temperature graphs ────────────────────────────────────────────────
const TF = (x: number, w: number, y = 70, h = 280): Frame => ({
	x,
	y,
	w,
	h,
	xmin: 0,
	xmax: 70,
	ymin: 0,
	ymax: 100
});
const tAxes = (F: Frame) =>
	axes(F, { xstep: 10, ystep: 20, xlabel: 'temperature (°C)', ylabel: 'rate (%)' });

function predictScene(revealed: boolean): Entities {
	const F = TF(90, 430);
	const out: Entities = {
		ax: tAxes(F),
		curve: plot(F, sample(F, rate, revealed ? 140 : 74, 0, revealed ? 70 : 37), { tone: 'result' }),
		pt: point(F, revealed ? 60 : 37, revealed ? rate(60) : rate(37), { tone: 'given' })
	};
	if (!revealed) {
		out.guide = segment(sx(F, 60), sy(F, 0), sx(F, 60), sy(F, 80), {
			dashed: true,
			tone: 'unknown'
		});
		out.q = text(sx(F, 60), sy(F, 88), '?', { size: 36, tone: 'unknown' });
	}
	out.note1 = text(660, 170, 'rate doubles about', { size: 17, tone: 'muted' });
	out.note2 = text(660, 196, 'every 10 °C so far', { size: 17, tone: 'muted' });
	if (revealed) out.note3 = text(660, 250, 'peak near 38 °C', { size: 17, tone: 'result' });
	return out;
}

function heatScene(T: number) {
	const F = TF(380, 380);
	const f = folded(T);
	return {
		scene: {
			entities: {
				enz: enzyme(170, 250, 1 - f),
				...substrate(170, 250, [0, -80], [0, -80]),
				foldL: text(170, 360, `folded: ${foldPct(T)}`, {
					size: 18,
					tone: f > 0.5 ? 'result' : 'error'
				}),
				ax: tAxes(F),
				curve: plot(F, sample(F, rate, 140), { tone: 'result' }),
				pt: point(F, T, rate(T), { tone: 'given' })
			}
		},
		metrics: { temp: `${T} °C`, rate: pct(rate(T)), folded: foldPct(T), ph: '?' }
	};
}

function twoEffects(): Entities {
	const F = TF(70, 330, 70, 260);
	return {
		ax: tAxes(F),
		coll: plot(
			F,
			sample(F, (T) => 100 * collide(T), 140),
			{ tone: 'accent', dashed: true }
		),
		fold: plot(
			F,
			sample(F, (T) => 100 * folded(T), 140),
			{ tone: 'teal', dashed: true }
		),
		curve: plot(F, sample(F, rate, 140), { tone: 'result' }),
		lC: text(sx(F, 14), sy(F, 48), 'collisions', { size: 15, tone: 'accent' }),
		lF: text(sx(F, 16), sy(F, 92), 'folded', { size: 15, tone: 'teal' }),
		lR: text(sx(F, 51), sy(F, 60), 'rate', { size: 15, tone: 'result' }),
		work: panel(
			430,
			70,
			340,
			[
				'rate ∝ collisions × fraction folded',
				'20 → 30 °C: ×2, 99% folded',
				'37 °C: 88% folded, near the top',
				'60 °C: ×4.9, but 0.1% folded',
				'so the rate is almost 0'
			],
			{ size: 17, highlight: 4 }
		)
	};
}

// ── pH ─────────────────────────────────────────────────────────────────────
type Enz = 'pepsin' | 'amylase' | 'trypsin';
const OPT: Record<Enz, [number, string, number]> = {
	pepsin: [2, 'pepsin: stomach, pH about 2', 2.8],
	amylase: [7, 'amylase: mouth, pH about 7', 6.2],
	trypsin: [8, 'trypsin: small intestine, pH about 8', 8.9]
};
const PF: Frame = { x: 90, y: 70, w: 620, h: 240, xmin: 0, xmax: 14, ymin: 0, ymax: 100 };
const bell = (opt: number) => (p: number) => 100 * Math.exp(-((p - opt) ** 2) / (2 * 1.2 ** 2));

function phScene(sel: Enz) {
	const out: Entities = { ax: axes(PF, { xstep: 1, ystep: 20, xlabel: 'pH', ylabel: 'rate (%)' }) };
	(Object.keys(OPT) as Enz[]).forEach((k) => {
		const [opt, , lx] = OPT[k];
		const on = k === sel;
		out[`c_${k}`] = plot(
			PF,
			sample(PF, bell(opt), 140),
			on ? { tone: 'result', width: 4 } : { tone: 'muted', dashed: true }
		);
		out[`l_${k}`] = text(sx(PF, lx), sy(PF, 106), k, { size: 16, tone: on ? 'result' : 'muted' });
	});
	out.where = text(400, 385, OPT[sel][1], { size: 19 });
	return {
		scene: { entities: out },
		metrics: { temp: '37 °C', rate: '?', folded: '?', ph: OPT[sel][0] }
	};
}

// ── Tubes ──────────────────────────────────────────────────────────────────
function tubes(xr: number, xb: number, small: boolean): Entities {
	const h = small ? 150 : 190;
	const y = small ? 330 : 340;
	return {
		tubeR: glass('tube', xr, y, {
			w: 50,
			h,
			fill: 0.6,
			liquid: '#cfe3f0',
			liquidAlpha: 0.5,
			bubbles: 12
		}),
		sliceR: rect(xr - 15, y - 34, 30, 22, { tone: 'given', fill: 0.6 }),
		tubeB: glass('tube', xb, y, { w: 50, h, fill: 0.6, liquid: '#cfe3f0', liquidAlpha: 0.5 }),
		sliceB: rect(xb - 15, y - 34, 30, 22, { tone: 'muted', fill: 0.5 }),
		labR: text(xr, y + 25, 'raw potato', { size: 17 }),
		labB: text(xb, y + 25, 'boiled potato', { size: 17 })
	};
}

const RECAP = [
	'Enzyme = protein catalyst, lower $E_a$',
	'Active site fits one substrate',
	'Rate doubles per 10 °C, up to about 40 °C',
	'Too hot: denatured, active site lost',
	'Each enzyme has an optimum pH'
];

const lesson: LessonInput = {
	id: 'enzymes',
	title: 'Enzymes: nature’s catalysts',
	summary:
		'Raw potato makes hydrogen peroxide froth; boiled potato does nothing. Meet the folded proteins that speed up reactions, and the heat that ruins them.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['amino-acids-and-proteins', 'catalysts'],
	metrics: [
		{ key: 'temp', label: 'Temperature' },
		{ key: 'rate', label: 'Rate' },
		{ key: 'folded', label: 'Folded' },
		{ key: 'ph', label: 'Best pH' }
	],
	goals: [
		{
			text: 'Explain that an enzyme is a protein catalyst that lowers the activation energy',
			step: 2
		},
		{ text: 'Describe the active site and the enzyme–substrate complex', step: 3 },
		{
			text: 'Explain why rate rises then falls with temperature: collisions against denaturation',
			step: 6
		},
		{ text: 'Explain why each enzyme has an optimum pH', step: 7 },
		{ text: 'Use the ideas to explain everyday uses of enzymes', step: 8 }
	],
	steps: [
		{
			short: 'Froth or nothing',
			chapter: 'problem',
			title: 'Why does only the raw potato froth?',
			body: [
				'Pour a little hydrogen peroxide into two test tubes. Drop a slice of <b>raw</b> potato into one: it froths at once. Drop a slice of <b>boiled</b> potato into the other: almost nothing happens.',
				'Both slices are potato. Both tubes hold the same liquid. <b>What is in raw potato that boiling destroyed?</b>'
			],
			callout: {
				kind: 'tip',
				text: 'Use the 3% hydrogen peroxide sold for cleaning cuts, wear goggles and gloves, and keep the tubes small: peroxide stings eyes and skin.'
			},
			changes: ['+ two tubes of hydrogen peroxide', '+ raw and boiled potato slices', '+ question'],
			metrics: { temp: '?', rate: '?', folded: '?', ph: '?' },
			scene: {
				entities: {
					...tubes(250, 550, false),
					resR: text(250, 395, 'froths', { size: 16, tone: 'result' }),
					resB: text(550, 395, 'almost nothing', { size: 16, tone: 'muted' }),
					q: text(700, 230, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A protein catalyst',
			chapter: 'explore',
			title: 'An enzyme lowers the hill',
			body: [
				'Hydrogen peroxide breaks down into water and oxygen by itself, but very slowly. Raw potato contains <b>catalase</b>, an <b>enzyme</b>: a protein that acts as a catalyst. The froth is oxygen gas.',
				'Like any catalyst, catalase offers a route with a much lower <b>activation energy</b>, so far more collisions succeed. It comes out of the reaction unchanged, ready for the next molecule. One catalase molecule can split millions of peroxide molecules every second.'
			],
			callout: {
				kind: 'concept',
				text: 'Your cells make hydrogen peroxide as a waste product, and it would damage them. Catalase in almost every cell destroys it. Hold a glowing splint in the froth and it relights: the gas is oxygen.'
			},
			changes: ['− tubes', '+ energy profile with and without catalase', '+ equation panel'],
			metrics: { temp: '25 °C', rate: '?', folded: '100%', ph: '?' },
			scene: {
				entities: {
					prof: energyProfile(90, 70, 380, 270, {
						reactants: 60,
						products: 20,
						peak: 92,
						catalysed: 68,
						reactantsLabel: '$\\ce{2H2O2}$',
						productsLabel: '$\\ce{2H2O + O2}$',
						showEa: true,
						showDH: true
					}),
					eq: panel(
						500,
						80,
						270,
						[
							'$\\ce{2H2O2 -> 2H2O + O2}$',
							'$\\Delta H = -196$ kJ',
							'solid: no enzyme',
							'dashed: with catalase',
							'catalase is unchanged'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'The active site',
			chapter: 'explore',
			title: 'A pocket that fits one molecule',
			body: [
				'Switch through the stages. The enzyme’s chain is folded so that a small pocket, the <b>active site</b>, has exactly the right shape and charges to grip one kind of molecule, its <b>substrate</b>.',
				'The substrate binds to form an <b>enzyme–substrate complex</b>. Held in place, its bonds are strained and break more easily. The products leave, and the empty enzyme takes the next substrate.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why enzymes are so choosy. Amylase grips the α links in starch but not the β links in cellulose, which is why you can digest rice but not cotton. The pocket even flexes a little to hug its substrate, an idea called induced fit.'
			},
			changes: [
				'− energy profile and panel',
				'+ enzyme with an active site',
				'+ substrate that binds and splits (toggle)'
			],
			metrics: { temp: '25 °C', rate: '?', folded: '100%', ph: '?' },
			interact: {
				kind: 'toggle',
				key: 'stage',
				label: 'Stage',
				value: 'arrive',
				options: [
					{ value: 'arrive', label: 'arrives' },
					{ value: 'bind', label: 'binds' },
					{ value: 'leave', label: 'leaves' }
				]
			},
			scene: { entities: stageScene('arrive') },
			live: (v) => ({ scene: { entities: stageScene(String(v.stage) as Stage) } })
		},
		{
			short: 'Turn up the heat',
			chapter: 'predict',
			title: 'What happens at 60 °C?',
			body: [
				'Below body temperature, an enzyme behaves like any catalysed reaction: warm it by 10 °C and the rate roughly doubles. The graph shows the rate of a human enzyme up to 37 °C.',
				'What happens to the rate if you heat the mixture to 60 °C?'
			],
			revealBody: [
				'<b>It drops to almost zero.</b> The rate peaks near 38 °C, then falls steeply. By 60 °C the enzyme no longer works at all, and cooling it down again does not bring it back.'
			],
			callout: {
				kind: 'concept',
				text: 'The temperature at the top of the curve is the enzyme’s <b>optimum temperature</b>. For most human enzymes it is close to body temperature, 37 °C.'
			},
			changes: [
				'− enzyme and substrate',
				'+ rate–temperature graph up to 37 °C',
				'~ (after you answer) the curve continues and falls'
			],
			metrics: { temp: '60 °C', rate: '?', folded: '?', ph: '?' },
			predict: {
				question: 'The enzyme mixture is heated to 60 °C. The rate…',
				choices: [
					{
						text: 'is about 5 times faster, because heat always speeds reactions up',
						hint: 'Heat does make collisions faster and more energetic. But the enzyme is a folded protein: what does heat do to its shape?'
					},
					{ text: 'drops to almost zero', correct: true },
					{
						text: 'stays the same: temperature doesn’t affect enzymes',
						hint: 'Enzyme reactions speed up with warmth like any reaction; the graph already shows that up to 37 °C.'
					},
					{
						text: 'is faster at first, then the enzyme gets used up',
						hint: 'A catalyst is not used up. Something happens to its shape instead.'
					}
				]
			},
			scene: { entities: predictScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: predictScene(true) },
							metrics: { temp: '60 °C', rate: '0.4%', folded: '0.1%', ph: '?' }
						}
					: {}
		},
		{
			short: 'Heat the enzyme',
			chapter: 'explore',
			title: 'Watch the active site melt',
			body: [
				'Drag the temperature. From 0 °C to about 38 °C, the rate climbs. A little higher, it collapses, and by 55 °C it is almost zero.',
				'Watch the enzyme. As it warms, its chain shakes harder. Above about 40 °C the shaking breaks the hydrogen bonds and ionic attractions that hold the fold, and the active site loses its shape. The substrate no longer fits.'
			],
			callout: {
				kind: 'tip',
				text: 'This is the denaturation you met with boiled eggs. Here it switches off a catalyst, which is why a fever above about 41 °C is dangerous.'
			},
			changes: [
				'~ graph moves right, full curve drawn',
				'+ the enzyme returns, its shape following the temperature',
				'+ temperature slider'
			],
			metrics: heatScene(37).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Temperature (°C)', min: 0, max: 70, step: 1, value: 37 }]
			},
			scene: heatScene(37).scene,
			live: (v) => heatScene(Number(v.t))
		},
		{
			short: 'Two effects',
			chapter: 'derive',
			title: 'Why the curve rises, then falls',
			body: [
				'Two things change at once. Warming makes molecules collide more often and harder, so the <b>collision factor</b> roughly doubles every 10 °C. But the share of enzyme molecules still folded falls sharply above about 40 °C.',
				'The rate depends on both: rate ∝ collisions × fraction folded. At 60 °C collisions are about 4.9 times more effective than at 37 °C, but only 1 enzyme in 1000 still has its shape. The product is almost zero.'
			],
			callout: {
				kind: 'warn',
				text: 'Enzymes are not alive, so they are not “killed”. A hot enzyme is <b>denatured</b>: the same chain of amino acids, unfolded. The peptide bonds are fine, but the active site is gone, and it does not refold when it cools.'
			},
			changes: [
				'− the enzyme',
				'~ graph moves left',
				'+ collision and folded curves',
				'+ working panel'
			],
			metrics: { temp: '60 °C', rate: '0.4%', folded: '0.1%', ph: '?' },
			scene: { entities: twoEffects() }
		},
		{
			short: 'The right pH',
			chapter: 'explore',
			title: 'Each enzyme has its own best pH',
			body: [
				'Switch between three digestive enzymes. Each works fastest at its own <b>optimum pH</b>: pepsin in the acid of your stomach, amylase in your mouth, trypsin in your small intestine.',
				'Why? Many side chains carry charges that depend on pH, as you saw with zwitterions. Those charges help hold the fold and grip the substrate. Too much or too little $\\ce{H+}$ changes them, and the active site loses its shape.'
			],
			callout: {
				kind: 'tip',
				text: 'Amylase from your saliva stops working when it reaches the acid of your stomach. That is why rice is no longer turned into sugar there; digestion of starch resumes in the small intestine.'
			},
			changes: ['− temperature graph and panel', '+ rate–pH graph', '~ selected enzyme (toggle)'],
			metrics: phScene('amylase').metrics,
			interact: {
				kind: 'toggle',
				key: 'enz',
				label: 'Enzyme',
				value: 'amylase',
				options: [
					{ value: 'pepsin', label: 'pepsin' },
					{ value: 'amylase', label: 'amylase' },
					{ value: 'trypsin', label: 'trypsin' }
				]
			},
			scene: phScene('amylase').scene,
			live: (v) => phScene(String(v.enz) as Enz)
		},
		{
			short: 'Back to the potato',
			chapter: 'insight',
			title: 'The boiled potato, explained',
			body: [
				'Boiling the potato heated its catalase far above 42 °C. Every molecule unfolded, and cooling did not refold them. The boiled slice has the same atoms, but <b>no working active sites</b>, so the peroxide hardly reacts.',
				'The same ideas run your kitchen. Cold slows the enzymes that make fruit go brown and soft. Raw papaya contains papain, an enzyme that breaks peptide bonds in meat. Enzyme washing powders digest protein and fat stains, but only at warm, not hot, temperatures.'
			],
			callout: {
				kind: 'insight',
				text: 'Enzymes let your body run fast reactions at 37 °C and pH 7 that would otherwise need strong heat or strong acid. That is why the body works so hard to keep its temperature and pH steady.'
			},
			changes: ['− pH graph', '+ the two tubes return', '+ panel of everyday enzymes'],
			metrics: { temp: '100 °C', rate: '0%', folded: '0%', ph: 7 },
			scene: {
				entities: {
					...tubes(130, 270, true),
					home: panel(
						380,
						60,
						390,
						[
							'boiled potato: catalase denatured',
							'fridge: cold slows the enzymes of decay',
							'blanching: hot water stops them',
							'raw papaya: papain softens meat',
							'enzyme washing powder: wash at 30–40 °C'
						],
						{ title: 'Enzymes at home', size: 16, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>enzyme</b> is a protein catalyst: it gives a route with a lower activation energy and comes out unchanged.</li><li>Its folded chain makes an <b>active site</b> that fits one substrate, forming an <b>enzyme–substrate complex</b>.</li><li>Warming speeds collisions (roughly ×2 per 10 °C), so the rate rises up to an <b>optimum temperature</b>, near 37–40 °C for human enzymes.</li><li>Above that, heat breaks the weak bonds of the fold: the enzyme is <b>denatured</b>, the rate falls to almost zero, and it does not recover.</li><li>Each enzyme has an <b>optimum pH</b>; the wrong pH changes side-chain charges and spoils the active site.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: DNA, the molecule that stores the recipe for every enzyme your body makes.'
			},
			changes: ['− tubes and panel', '+ enzyme–substrate complex', '+ recap card'],
			metrics: { temp: '37 °C', rate: '99%', folded: '88%', ph: 7 },
			scene: {
				entities: {
					enz: enzyme(170, 250),
					...substrate(170, 250, [0, -22], [0, -22]),
					cpx: text(170, 355, 'enzyme–substrate complex', { size: 17, tone: 'muted' }),
					rules: panel(360, 60, 410, RECAP, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Pepsin digests protein in your stomach. Its optimum pH is about…',
			choices: [{ text: '2', correct: true }, { text: '7' }, { text: '8' }, { text: '12' }],
			explain:
				'The stomach is strongly acidic, and pepsin works fastest there, near pH 2. Amylase prefers about 7 and trypsin about 8.'
		},
		{
			kind: 'number',
			question:
				'Below its optimum, an enzyme reaction roughly doubles in rate for every 10 °C rise. By about what factor does the rate go up from 17 °C to 37 °C?',
			answer: 4,
			unit: 'times',
			explain: 'That is two rises of 10 °C: $2 \\times 2 = 4$.'
		},
		{
			kind: 'choice',
			question: 'A boiled enzyme is cooled back to 37 °C. Why does it still not work?',
			choices: [
				{ text: 'Boiling broke its peptide bonds into separate amino acids' },
				{ text: 'Its active site lost its shape, and cooling doesn’t refold it', correct: true },
				{ text: 'It is still too hot inside' },
				{ text: 'Boiling used up the enzyme as a reactant' }
			],
			explain:
				'Heat breaks the hydrogen bonds and ionic attractions holding the fold. The chain stays unfolded, so the substrate no longer fits.'
		}
	]
};

export default lesson;
