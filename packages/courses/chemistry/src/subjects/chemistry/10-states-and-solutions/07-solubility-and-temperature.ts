import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import {
	axes,
	counter,
	panel,
	plot,
	point,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-states-and-solutions/07-solubility-and-temperature.md
 * Beakers are chem-2d glass (solid = crystals at the bottom). Solubility
 * curves are math-2d plots through the table values every 10 °C (smoothed
 * with a Catmull–Rom spline). The saturated close-up is a rect with counters.
 *
 * Numbers (g per 100 g water): KNO3 13.3 … 246, NaCl 35.7 … 39.2 (0–100 °C).
 * 110 − 31.6 = 78.4 g; ÷ 2 = 39.2 g. Mixture: 100 − 31.6 = 68.4 g; 10 < 36.0.
 * Oxygen: 11.3 mg/L at 10 °C, 7.6 mg/L at 30 °C.
 */

type Entities = Record<string, Entity>;

const KNO3 = [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 110, 138, 169, 202, 246];
const NACL = [35.7, 35.8, 36.0, 36.3, 36.6, 37.0, 37.3, 37.8, 38.4, 39.0, 39.2];
const CRYSTAL = '#8d99ab';

const fmt = (v: number) => (v >= 100 ? String(v) : v.toFixed(1));

/** Catmull–Rom points through values every 10 °C. */
function smooth(d: number[]): number[] {
	const out: number[] = [];
	for (let i = 0; i < d.length - 1; i++) {
		const p0 = d[Math.max(0, i - 1)]!;
		const p1 = d[i]!;
		const p2 = d[i + 1]!;
		const p3 = d[Math.min(d.length - 1, i + 2)]!;
		for (let k = 0; k < 6; k++) {
			const t = k / 6;
			const y =
				0.5 *
				(2 * p1 +
					(-p0 + p2) * t +
					(2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t +
					(-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
			out.push(10 * (i + t), y);
		}
	}
	out.push(100, d[d.length - 1]!);
	return out;
}

const F: Frame = { x: 90, y: 70, w: 360, h: 290, xmin: 0, xmax: 100, ymin: 0, ymax: 250 };

function curves(saltFaint = false): Entities {
	return {
		sAxes: axes(F, {
			xstep: 20,
			ystep: 50,
			xlabel: 'temperature (°C)',
			ylabel: 'g per 100 g of water'
		}),
		kno3: plot(F, smooth(KNO3), { tone: 'accent', width: 3 }),
		nacl: plot(F, smooth(NACL), { tone: 'teal', width: 3, ...(saltFaint ? { dashed: true } : {}) }),
		kno3L: text(sx(F, 60) - 10, sy(F, 170), 'potassium nitrate', {
			size: 16,
			anchor: 'end',
			tone: 'accent'
		}),
		naclL: text(450, 300, 'sodium chloride', { size: 15, anchor: 'end', tone: 'teal' })
	};
}

// ── Step 1: crystals overnight ──────────────────────────────────────────────
function problemScene(): Entities {
	return {
		hot: glass('beaker', 130, 330, { w: 130, h: 150, fill: 0.6, liquid: 'blue' }),
		hotL1: text(130, 356, '60 °C', { size: 17 }),
		hotL2: text(130, 382, '110 g in 100 g water', { size: 16 }),
		cool: segment(215, 260, 305, 260, { arrow: 'end', width: 3, tone: 'accent' }),
		coolL: text(260, 238, 'cool', { size: 16, tone: 'accent' }),
		cold: glass('beaker', 390, 330, {
			w: 130,
			h: 150,
			fill: 0.6,
			liquid: 'blue',
			solid: 0.14,
			solidColor: CRYSTAL
		}),
		coldL1: text(390, 356, '20 °C', { size: 17 }),
		coldL2: text(390, 382, 'crystals: ? g', { size: 16, tone: 'unknown' }),
		q: panel(
			490,
			110,
			280,
			['dissolved at 60 °C: 110 g', 'dissolved at 20 °C: ?', 'crystals: ? g'],
			{ title: 'Potassium nitrate', size: 16 }
		)
	};
}

// ── Step 2: saturated ───────────────────────────────────────────────────────
function saturate(v: number) {
	const g = Math.max(0, Math.min(50, Math.round(v)));
	const dissolved = Math.min(g, 36);
	const left = g - dissolved;
	const sat = g >= 36;
	return {
		scene: {
			entities: {
				beaker: glass('beaker', 230, 380, {
					w: 180,
					h: 200,
					fill: 0.6,
					liquid: 'blue',
					solid: (left / 14) * 0.14,
					solidColor: CRYSTAL
				}),
				bL: text(230, 406, 'water at 20 °C', { size: 16 }),
				card: panel(
					450,
					110,
					320,
					[
						`salt added: ${g} g`,
						`dissolved: ${dissolved.toFixed(1)} g`,
						`left at the bottom: ${left.toFixed(1)} g`,
						sat ? 'saturated' : 'not saturated yet'
					],
					{ title: '100 g of water at 20 °C', size: 18, highlight: 3 }
				)
			}
		},
		metrics: { T: '20 °C', S: sat ? '36.0 g' : '?', out: `${left.toFixed(1)} g` }
	};
}

// ── Step 3: the curve ───────────────────────────────────────────────────────
function curveAt(v: number) {
	const T = Math.max(0, Math.min(100, Math.round(v / 10) * 10));
	const k = KNO3[T / 10]!;
	const n = NACL[T / 10]!;
	return {
		scene: {
			entities: {
				...curves(),
				guide: segment(sx(F, T), sy(F, 0), sx(F, T), sy(F, 250), {
					width: 1.5,
					dashed: true,
					tone: 'muted'
				}),
				dotK: point(F, T, k, { tone: 'accent', r: 6 }),
				dotN: point(F, T, n, { tone: 'teal', r: 6 }),
				card: panel(
					480,
					110,
					290,
					[`potassium nitrate: ${fmt(k)} g`, `sodium chloride: ${fmt(n)} g`, '(in 100 g of water)'],
					{ title: `At ${T} °C`, size: 17, highlight: 0 }
				)
			}
		},
		metrics: { T: `${T} °C`, S: `${fmt(k)} g`, out: '?' }
	};
}

// ── Step 4: dynamic balance ─────────────────────────────────────────────────
function balanceScene(): Entities {
	const out: Entities = {
		close: rect(60, 80, 360, 320, { tone: 'blue', fill: 0.08, width: 2 })
	};
	for (let r = 0; r < 2; r++)
		for (let c = 0; c < 9; c++) {
			const pos = (r + c) % 2 === 0;
			out[`x${r}${c}`] = counter(100 + c * 35, 352 + r * 30, {
				r: pos ? 11 : 15,
				tone: pos ? 'accent' : 'teal'
			});
		}
	const loose: [number, number, boolean][] = [
		[100, 130, true],
		[230, 120, false],
		[340, 150, true],
		[390, 210, false],
		[200, 190, true],
		[110, 210, false],
		[290, 200, false],
		[395, 115, true]
	];
	loose.forEach(([x, y, pos], i) => {
		out[`l${i}`] = counter(x, y, { r: pos ? 11 : 15, tone: pos ? 'accent' : 'teal' });
	});
	Object.assign(out, {
		up: segment(170, 330, 170, 245, { arrow: 'end', width: 3, tone: 'accent' }),
		upL: text(158, 288, 'dissolving', { size: 15, anchor: 'end', tone: 'accent' }),
		down: segment(290, 245, 290, 330, { arrow: 'end', width: 3, tone: 'blue' }),
		downL: text(302, 288, 'crystallising', { size: 15, anchor: 'start', tone: 'blue' }),
		why: panel(
			450,
			90,
			320,
			[
				'ions leave the crystal',
				'ions rejoin the crystal',
				'same rate: amounts stay fixed',
				'leaving needs energy',
				'hotter: leaving speeds up more'
			],
			{ title: 'Saturated = balanced', size: 17, highlight: 4 }
		)
	});
	return out;
}

// ── Step 5: oxygen in warm and cold water ───────────────────────────────────
function pondScene(revealed: boolean): Entities {
	return {
		pondC: glass('beaker', 200, 360, { w: 160, h: 180, fill: 0.7, liquid: 'blue', label: '10 °C' }),
		pondW: glass('beaker', 480, 360, {
			w: 160,
			h: 180,
			fill: 0.7,
			liquid: 'blue',
			label: '30 °C',
			bubbles: revealed ? 8 : 0
		}),
		oxC: text(200, 150, revealed ? '11.3 mg/L' : 'oxygen dissolved: ? mg/L', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		}),
		oxW: text(480, 150, revealed ? '7.6 mg/L' : 'oxygen dissolved: ? mg/L', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 6: crystals off the curve ──────────────────────────────────────────
function crystalScene(): Entities {
	return {
		...curves(true),
		hold: segment(sx(F, 60), sy(F, 110), sx(F, 20), sy(F, 110), {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		}),
		bracket: segment(sx(F, 20), sy(F, 110), sx(F, 20), sy(F, 31.6), {
			width: 2.5,
			arrow: 'both',
			tone: 'accent'
		}),
		bracketL: text(sx(F, 20) - 14, sy(F, 110) - 26, '78.4 g of crystals', {
			size: 16,
			anchor: 'start',
			tone: 'accent'
		}),
		hotP: point(F, 60, 110, { tone: 'result', r: 6 }),
		coldP: point(F, 20, 31.6, { tone: 'result', r: 6 }),
		work: panel(
			480,
			110,
			290,
			['dissolved at 60 °C: 110 g', 'fits at 20 °C: 31.6 g', 'crystals: $110 - 31.6 = 78.4$ g'],
			{ title: 'Cooling 60 → 20 °C', size: 16, highlight: 2 }
		)
	};
}

// ── Step 7: separating a mixture ────────────────────────────────────────────
function mixtureScene(): Entities {
	return {
		...curves(),
		path: segment(sx(F, 60) - 6, sy(F, 100) + 4, sx(F, 20) + 6, sy(F, 31.6) - 4, {
			width: 2,
			dashed: true,
			arrow: 'end',
			tone: 'result'
		}),
		hotP: point(F, 60, 100, { tone: 'result', r: 6 }),
		coldP: point(F, 20, 31.6, { tone: 'result', r: 6 }),
		saltP: point(F, 40, 10, { tone: 'teal', r: 6 }),
		saltL: text(sx(F, 40) + 12, sy(F, 10), 'salt: 10 g, stays dissolved', {
			size: 15,
			anchor: 'start',
			tone: 'teal'
		}),
		work: panel(
			480,
			110,
			290,
			[
				'nitrate: $100 - 31.6 = 68.4$ g',
				'salt: 10 g, under 36.0 g',
				'so the salt stays dissolved',
				'filter: pure nitrate crystals'
			],
			{ title: '100 g nitrate + 10 g salt', size: 16, highlight: 3 }
		)
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...curves(),
		rules: panel(
			480,
			90,
			290,
			[
				'solubility: g per 100 g water',
				'saturated: leaving = rejoining',
				'most solids: more when hot',
				'gases: less when hot',
				'crystals = S(hot) − S(cold)'
			],
			{ size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'solubility-and-temperature',
	title: 'Solubility curves',
	summary:
		'Dissolve 110 g of potassium nitrate in 100 g of hot water, let it cool, and crystals grow. One graph tells you exactly how many grams will appear.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['solutions-and-solubility', 'intermolecular-forces'],
	metrics: [
		{ key: 'T', label: 'Temperature' },
		{ key: 'S', label: 'Solubility' },
		{ key: 'out', label: 'Crystals' }
	],
	goals: [
		{ text: 'Explain what a saturated solution is and define solubility', step: 2 },
		{ text: 'Read a solubility curve at any temperature', step: 3 },
		{
			text: 'Explain, with particles, why temperature changes solubility, for solids and for gases',
			step: 5
		},
		{ text: 'Work out the mass of crystals that form when a saturated solution cools', step: 6 }
	],
	steps: [
		{
			short: 'Crystals overnight',
			chapter: 'problem',
			title: 'How many grams of crystals will grow?',
			body: [
				'In a school lab, 110 g of potassium nitrate (a white salt used in fertilisers) dissolves completely in 100 g of water at 60 °C. The beaker is left to cool overnight.',
				'By morning, at 20 °C, <b>white crystals</b> line the bottom. How many grams of crystals grew, and how could you have predicted it?'
			],
			callout: {
				kind: 'tip',
				text: 'This is safe with goggles on and the hot beaker on a heatproof mat; potassium nitrate is kept away from flames.'
			},
			changes: ['+ a hot solution', '+ the same solution cooled, with crystals', '+ the question'],
			metrics: { T: '60 → 20 °C', S: '?', out: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Saturated',
			chapter: 'explore',
			title: 'Stir in salt until no more dissolves',
			body: [
				'Stir salt (sodium chloride) into 100 g of water at 20 °C. The first 36.0 g all dissolves. After that, extra salt sits at the bottom however long you stir. The solution is now <b>saturated</b>: it holds as much solute as it can at that temperature.',
				'The <b>solubility</b> of a substance is the mass that saturates 100 g of water at a stated temperature. For salt at 20 °C it is 36.0 g per 100 g of water.'
			],
			callout: {
				kind: 'concept',
				text: 'Solubility always comes with a temperature. “36.0 g per 100 g of water at 20 °C” is a complete answer; “36.0 g” alone is not.'
			},
			changes: ['− the two beakers', '+ one beaker of water', '+ slider for the salt added'],
			metrics: saturate(20).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'g',
						label: 'Salt added (g)',
						min: 0,
						max: 50,
						step: 1,
						value: 20,
						snaps: [0, 10, 20, 30, 36, 40, 50]
					}
				]
			},
			scene: saturate(20).scene,
			live: (v) => saturate(Number(v.g))
		},
		{
			short: 'The curve',
			chapter: 'explore',
			title: 'Solubility changes with temperature',
			body: [
				'Measure the solubility at many temperatures and plot it: that is a <b>solubility curve</b>. Slide the temperature. Potassium nitrate goes from 13.3 g at 0 °C to 246 g at 100 °C, more than 18 times as much.',
				'Salt hardly changes: 35.7 g at 0 °C and 39.2 g at 100 °C. Each solid has its own curve, so you look up the one you need.'
			],
			callout: {
				kind: 'tip',
				text: 'Any point on a curve is a saturated solution. Below the curve the solution could dissolve more; above it, the extra comes out as solid.'
			},
			changes: [
				'− the beaker',
				'+ solubility curves for two solids',
				'+ slider for the temperature'
			],
			metrics: curveAt(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'T', label: 'Temperature (°C)', min: 0, max: 100, step: 10, value: 20 }]
			},
			scene: curveAt(20).scene,
			live: (v) => curveAt(Number(v.T))
		},
		{
			short: 'A busy balance',
			chapter: 'derive',
			title: 'Why heat helps a solid dissolve',
			body: [
				'In a saturated solution nothing seems to happen, but the particles are busy. Water molecules pull ions out of the crystal (their δ− and δ+ ends attract the ions), while dissolved ions bump into the crystal and stick. The two happen at <b>the same rate</b>, so the amounts stay fixed.',
				'Pulling an ion free takes energy. Heating gives more particles that energy, so for potassium nitrate leaving speeds up more than rejoining, and more dissolves. For salt the energy needed is small, so its curve is nearly flat.'
			],
			callout: {
				kind: 'concept',
				text: 'A balance where two opposite changes go on at the same rate is called a dynamic equilibrium. You will meet many more.'
			},
			changes: [
				'− the curves',
				'+ a close-up of a saturated solution',
				'+ arrows for dissolving and crystallising'
			],
			metrics: { T: 'any', S: 'leaving = rejoining', out: '?' },
			scene: { entities: balanceScene() }
		},
		{
			short: 'Warm water, less gas',
			chapter: 'predict',
			title: 'Does warm water hold more oxygen?',
			body: [
				'Fish breathe the oxygen dissolved in water. A pond is 10 °C on a winter morning and 30 °C on a summer afternoon. Which water holds more dissolved oxygen?'
			],
			revealBody: [
				'The cold water holds more: 11.3 mg per litre at 10 °C against 7.6 mg/L at 30 °C. Gas molecules are held in water only by weak forces, with no crystal to break up. Warming gives them <b>energy to escape</b>, so a gas dissolves less as the water warms.',
				'That is why fish crowd near the surface on hot days, and why a warm cold drink goes flat faster.'
			],
			callout: {
				kind: 'warn',
				text: 'Not everything dissolves better in hot water. Most solids do; gases such as oxygen and carbon dioxide dissolve less.'
			},
			changes: [
				'− the close-up',
				'+ cold and warm pond water',
				'~ (after you answer) oxygen values and escaping bubbles'
			],
			metrics: { T: '10 and 30 °C', S: '?', out: '?' },
			predict: {
				question: 'Which holds more dissolved oxygen: pond water at 10 °C or at 30 °C?',
				choices: [
					{
						text: '30 °C: everything dissolves better when hot',
						hint: 'That is true for most solids. A gas has no crystal to break; heat helps its molecules escape from the water.'
					},
					{ text: '10 °C', correct: true },
					{
						text: 'Both the same: air has the same oxygen above both',
						hint: 'The air is the same, but how much gas the water can hold depends on its temperature.'
					}
				]
			},
			scene: { entities: pondScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pondScene(true) },
							metrics: { T: '10 and 30 °C', S: '11.3 and 7.6 mg/L', out: '?' }
						}
					: {}
		},
		{
			short: 'Reading off crystals',
			chapter: 'technique',
			title: 'Crystals = what dissolved − what still fits',
			body: [
				'Back to the beaker. At 60 °C the 100 g of water held 110 g, a saturated solution on the curve. As it cools, the curve drops, and at 20 °C only 31.6 g fits.',
				'The rest has nowhere to go but out: $110 - 31.6 = $ <b>78.4 g of crystals</b>. Read two values off the curve and subtract.'
			],
			callout: {
				kind: 'tip',
				text: 'Curves are drawn for 100 g of water. For 50 g of water, halve every mass: the same cooling gives 39.2 g of crystals.'
			},
			changes: ['− the pond water', '+ the curve with two readings', '+ the crystal working'],
			metrics: { T: '60 → 20 °C', S: '110 → 31.6 g', out: '78.4 g' },
			scene: { entities: crystalScene() }
		},
		{
			short: 'Pure crystals',
			chapter: 'insight',
			title: 'Cooling separates a mixture',
			body: [
				'Suppose the potassium nitrate has 10 g of salt mixed in. Dissolve both in 100 g of hot water and cool to 20 °C. The nitrate is far above what fits, so 68.4 g of it crystallises. The salt, 10 g, is well below its 36.0 g limit and <b>stays dissolved</b>. Filter, and the crystals are pure.',
				'This is recrystallisation. Salt works the other way round: its curve is so flat that cooling gives almost nothing, so salt pans in Gujarat and Tamil Nadu let the sun evaporate the water instead.'
			],
			callout: {
				kind: 'concept',
				text: 'Mishri is made the same way: a hot, thick sugar syrup cools slowly, and pure sugar crystals grow on threads hung in it.'
			},
			changes: [
				'− the crystal bracket',
				'+ a mixture of nitrate and salt on the curves',
				'+ the separation working'
			],
			metrics: { T: '60 → 20 °C', S: '31.6 and 36.0 g', out: '68.4 g' },
			scene: { entities: mixtureScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>saturated</b> solution holds as much solute as it can at that temperature.</li><li><b>Solubility</b> is the mass that saturates 100 g of water at a stated temperature.</li><li>In a saturated solution particles leave and rejoin the solid at the same rate.</li><li>Most solids dissolve more when hot; gases dissolve less.</li><li>Crystals on cooling = solubility when hot − solubility when cold.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next in this module: vapour pressure, the push of molecules escaping from a liquid, and how a dissolved solid changes it.'
			},
			changes: ['− the mixture working', '+ the rules'],
			metrics: { T: 'any', S: 'g per 100 g water', out: 'S(hot) − S(cold)' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A salt’s solubility is 110 g per 100 g of water at 60 °C and 32 g at 20 °C. A saturated solution in 100 g of water is cooled from 60 °C to 20 °C. What mass of crystals forms?',
			answer: 78,
			tolerance: 0.5,
			unit: 'g',
			explain: 'Crystals = solubility hot − solubility cold $= 110 - 32 = 78$ g.'
		},
		{
			kind: 'choice',
			question: 'Why does a cold drink stay fizzy longer than a warm one?',
			choices: [
				{ text: 'Gases dissolve better in cold water', correct: true },
				{ text: 'Gases dissolve better in warm water' },
				{ text: 'Cold water holds less gas, so less escapes' }
			],
			explain:
				'Unlike most solids, gases are less soluble when hot, so warm drinks lose their carbon dioxide faster.'
		},
		{
			kind: 'choice',
			question: 'In a saturated solution with some solid left at the bottom…',
			choices: [
				{ text: 'nothing happens any more' },
				{ text: 'particles leave and rejoin the solid at the same rate', correct: true },
				{ text: 'the solid keeps dissolving slowly' }
			],
			explain:
				'Dissolving goes on, but it is balanced by crystallising, so the amount dissolved stays the same.'
		}
	]
};

export default lesson;
