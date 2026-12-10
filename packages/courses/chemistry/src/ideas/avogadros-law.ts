import type { Entity, Tone } from '@dfs/engine';
import { particleBox } from '@dfs/kit-chem-2d';
import { circle, counter, grid, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: Avogadro's law. Balloons are math-2d circles with a knot
 * (polygon) and a string (segment); the molecules inside are counters
 * (a model: each dot stands for many molecules). The zoom on step 3 is a
 * math-2d grid, one cell per molecule's share of space, to scale
 * (100 units = 3.4 nm, so a 0.3 nm molecule is about 9 units across).
 *
 * Numbers (python3, ideal gas):
 * Molar volume at 1 atm: 22.4 dm³ at 0 °C, 22.4 × 293 ÷ 273 = 24.0 at 20 °C,
 * 24.5 at 25 °C, 25.7 at 40 °C, 30.6 at 100 °C.
 * A 2.4 dm³ balloon at 20 °C: 0.10 mol = 6.0 × 10²² molecules; helium
 * 0.10 × 4.0 = 0.40 g, CO₂ 0.10 × 44.0 = 4.4 g (11 times).
 * Space per molecule: 24.0 × 10⁻³ ÷ 6.02 × 10²³ = 4.0 × 10⁻²⁶ m³, a cube
 * 3.4 nm wide. Molecules themselves (from van der Waals b ÷ 4) fill about
 * 0.04–0.06 % of the space: "less than 0.1 %".
 * Humid air at 30 °C (molar volume 24.9 dm³): saturated, water vapour
 * 4.24 kPa = 4.2 % of molecules. Dry 28.96 ÷ 24.9 = 1.164 g/dm³; humid
 * (0.958 × 28.96 + 0.042 × 18.02) ÷ 24.9 = 1.146 g/dm³, about 1.6 % less.
 * Liquid water: 18.0 g ÷ 1.00 g/cm³ = 18 cm³ a mole. Steam at 100 °C:
 * 30.6 dm³, 1700 times the volume; cube sides 313 mm vs 26 mm (12 : 1).
 */

type Entities = Record<string, Entity>;

/** A "common idea" tag: the belief, never shown as fact. */
function tag(id: string, x: number, y: number, w: number, words: string, tone: Tone = 'error') {
	return {
		[id]: rect(x, y, w, 34, { tone, fill: 0.12, width: 1.5 }),
		[`${id}T`]: text(x + w / 2, y + 17, words, { size: 16, tone, w: w - 10 })
	};
}

// ── Balloons ────────────────────────────────────────────────────────────────
const BY = 200;
const BR = 95;
function balloon(id: string, cx: number, tone: Tone, label: string): Entities {
	return {
		[id]: circle(cx, BY, BR, { tone, filled: true }),
		[`${id}K`]: polygon([cx - 9, BY + BR + 12, cx, BY + BR, cx + 9, BY + BR + 12], {
			tone,
			fill: 0.5,
			width: 1.5
		}),
		[`${id}S`]: segment(cx, BY + BR + 12, cx, BY + BR + 60, { tone: 'muted', width: 1.5 }),
		[`${id}L`]: text(cx, BY + BR + 85, label, { size: 18, tone })
	};
}

const SPOTS: [number, number][] = [
	[-50, -35],
	[-8, -60],
	[38, -42],
	[62, 2],
	[-62, 14],
	[-22, 0],
	[20, -6],
	[46, 44],
	[-36, 52],
	[6, 46]
];

function molecules(prefix: string, cx: number, r: number, tone: Tone): Entities {
	const out: Entities = {};
	SPOTS.forEach(([dx, dy], i) => {
		out[`${prefix}${i}`] = counter(cx + dx, BY + dy, { r, tone });
	});
	return out;
}

function balloons(inside: 'unknown' | 'counted'): Entities {
	const e: Entities = {
		...balloon('bHe', 220, 'blue', 'helium: 0.40 g'),
		...balloon('bCo', 580, 'error', 'carbon dioxide: 4.4 g')
	};
	if (inside === 'unknown') {
		e.qHe = text(220, BY, '? molecules', { size: 20, tone: 'unknown' });
		e.qCo = text(580, BY, '? molecules', { size: 20, tone: 'unknown' });
	} else {
		Object.assign(e, molecules('mHe', 220, 6, 'blue'), molecules('mCo', 580, 11, 'error'));
		e.same = text(400, 120, 'same number', { size: 20, tone: 'result' });
		e.sameN = text(400, 150, '$6.0 \\times 10^{22}$ each', { size: 18, tone: 'result' });
		e.model = text(400, 425, 'model: each dot stands for many molecules', {
			size: 15,
			tone: 'muted',
			bold: false,
			w: 420
		});
	}
	return e;
}

// ── Step 3: the space each molecule gets ────────────────────────────────────
const CELL_DOTS: [number, number][] = [
	[38, 61],
	[147, 35],
	[262, 70],
	[70, 152],
	[171, 177],
	[236, 128],
	[29, 262],
	[126, 236],
	[255, 271]
];
function zoom(): Entities {
	const e: Entities = {
		zoomT: text(210, 60, 'inside the balloon, zoomed in', { size: 18 }),
		zoomG: grid(60, 90, 3, 3, { cell: 100 }),
		zoomL: text(210, 415, 'each square: 3.4 nm wide', { size: 16, tone: 'muted' })
	};
	CELL_DOTS.forEach(([dx, dy], i) => {
		e[`z${i}`] = counter(60 + dx, 90 + dy, { r: 5, tone: 'error' });
	});
	e.space = panel(
		400,
		90,
		370,
		[
			'$24.0$ dm³ $\\div (6.02 \\times 10^{23})$',
			'$= 4.0 \\times 10^{-26}$ m³ each',
			'a cube 3.4 nm wide',
			'one molecule: about 0.3 nm',
			'molecules fill under 0.1 %'
		],
		{ title: 'Space per molecule, 20 °C', size: 17, highlight: 4 }
	);
	e.gaps = text(585, 350, 'the gaps set the volume,', { size: 18, tone: 'result' });
	e.gaps2 = text(585, 378, 'not the molecules', { size: 18, tone: 'result' });
	return e;
}

// ── Step 4: one mole of four gases ──────────────────────────────────────────
const GASES: Record<string, { name: string; formula: string; m: number; r: number; tone: Tone }> = {
	h2: { name: 'hydrogen', formula: '$\\ce{H2}$', m: 2.0, r: 6, tone: 'teal' },
	he: { name: 'helium', formula: '$\\ce{He}$', m: 4.0, r: 5, tone: 'blue' },
	n2: { name: 'nitrogen', formula: '$\\ce{N2}$', m: 28.0, r: 9, tone: 'accent' },
	co2: { name: 'carbon dioxide', formula: '$\\ce{CO2}$', m: 44.0, r: 11, tone: 'error' }
};

function moleOf(key: string) {
	const g = GASES[key] ?? GASES.he!;
	return {
		scene: {
			entities: {
				boxT: text(210, 60, '1 mol at 20 °C and 1 atm', { size: 18 }),
				box: particleBox(60, 90, 300, 260, {
					n: 14,
					r: g.r,
					tone: g.tone,
					heat: 2,
					arrows: true,
					lid: true,
					seed: 11
				}),
				boxL: text(210, 380, `${g.name}: 24.0 dm³`, { size: 18, tone: g.tone }),
				facts: panel(
					410,
					90,
					360,
					[
						`gas: ${g.name} (${g.formula})`,
						'molecules: $6.02 \\times 10^{23}$',
						'volume: 24.0 dm³',
						`mass: ${g.m.toFixed(1)} g`
					],
					{ title: 'One mole', size: 17, highlight: 3 }
				),
				massT: text(410, 300, 'mass of the gas', { size: 16, anchor: 'start', tone: 'muted' }),
				massB: rect(410, 318, g.m * 6, 30, { tone: g.tone, fill: 0.5, width: 1.5 }),
				massN: text(410 + g.m * 6 + 10, 333, `${g.m.toFixed(1)} g`, {
					size: 17,
					anchor: 'start',
					tone: g.tone
				}),
				note: text(590, 400, 'same count, same volume, different mass', { size: 16, w: 360 })
			}
		}
	};
}

// ── Step 5: change the temperature ─────────────────────────────────────────
const molarV = (t: number) => (22.4 * (t + 273)) / 273;
function warm(t: number) {
	const v = molarV(t);
	const w = v * 11;
	return {
		scene: {
			entities: {
				warmT: text(400, 50, `1 mol of each gas at ${t} °C and 1 atm`, { size: 19 }),
				boxHe: particleBox(40, 90, w, 220, {
					n: 12,
					r: 5,
					tone: 'blue',
					heat: 2,
					arrows: true,
					lid: true,
					seed: 5
				}),
				boxCo: particleBox(420, 90, w, 220, {
					n: 12,
					r: 11,
					tone: 'error',
					heat: 2,
					arrows: true,
					lid: true,
					seed: 9
				}),
				heL: text(40 + w / 2, 340, `helium: ${v.toFixed(1)} dm³`, { size: 18, tone: 'blue' }),
				coL: text(420 + w / 2, 340, `$\\ce{CO2}$: ${v.toFixed(1)} dm³`, {
					size: 18,
					tone: 'error'
				}),
				rule: text(400, 400, '$V = 22.4 \\times T \\div 273$ dm³, $T$ in kelvin', {
					size: 18,
					w: 560
				})
			}
		}
	};
}
const clampT = (v: unknown) => Math.max(0, Math.min(40, Math.round(Number(v) / 5) * 5));

// ── Step 6: humid air is lighter ────────────────────────────────────────────
function humid(): Entities {
	return {
		airT: text(400, 50, 'the same volume at 30 °C and 1 atm', { size: 19 }),
		dry: particleBox(60, 80, 290, 230, {
			n: 24,
			r: 9,
			tone: 'blue',
			heat: 2,
			arrows: true,
			lid: true,
			seed: 21
		}),
		wet: particleBox(450, 80, 290, 230, {
			n: 23,
			r: 9,
			tone: 'blue',
			n2: 1,
			r2: 9,
			tone2: 'teal',
			diffuse: 1,
			heat: 2,
			arrows: true,
			lid: true,
			seed: 21
		}),
		dryL: text(205, 335, 'dry air: 1.164 g/dm³', { size: 18 }),
		wetL: text(595, 335, 'humid air: 1.146 g/dm³', { size: 18, tone: 'result' }),
		key: text(400, 378, 'blue: nitrogen and oxygen (about 29 g/mol) · green: water (18 g/mol)', {
			size: 15,
			tone: 'muted',
			bold: false,
			w: 740
		}),
		swap: text(400, 410, 'same count, so lighter molecules make lighter air', {
			size: 17,
			w: 600
		})
	};
}

// ── Step 7: liquids do not follow it ────────────────────────────────────────
function liquid(): Entities {
	return {
		steam: particleBox(80, 110, 250, 250, {
			n: 16,
			r: 9,
			tone: 'teal',
			heat: 2,
			arrows: true,
			lid: true,
			seed: 31
		}),
		steamL: text(205, 390, '1 mol of steam, 100 °C: about 30 dm³', { size: 17, w: 320 }),
		water: rect(620, 340, 21, 21, { tone: 'teal', fill: 0.8, width: 1.5 }),
		waterL: text(630, 390, '1 mol of liquid water: 18 cm³', { size: 17, w: 280 }),
		waterA: segment(630, 290, 630, 332, { arrow: 'end', width: 2, tone: 'muted' }),
		waterT: text(630, 270, 'tiny: molecules touching', { size: 16, tone: 'muted', w: 240 }),
		scaleN: text(400, 60, 'cube sides to scale: 1700 times the volume', { size: 18, w: 600 })
	};
}

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['the-mole', 'molar-gas-volume', 'kinetic-theory'],
	lesson: {
		id: 'avogadros-law',
		title: 'Avogadro’s law: a heavy gas doesn’t pack in more',
		summary:
			'Fill one balloon with helium and an identical one with carbon dioxide. The carbon dioxide is 11 times heavier, yet both balloons hold the same number of molecules.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what Avogadro’s law states and when it holds', step: 2 },
			{ text: 'Explain why the size of gas molecules barely matters', step: 3 },
			{ text: 'Use 24.0 dm³ per mole to compare different gases', step: 4 },
			{ text: 'Say why the law is for gases, not liquids or solids', step: 7 }
		],
		metrics: [],
		steps: [
			{
				short: 'Two balloons',
				chapter: 'problem',
				title: 'Which balloon holds more molecules?',
				body: [
					'Two identical balloons each hold 2.4 litres (2.4 dm³) of gas, both at room temperature (20 °C) and the same pressure. One holds helium; the other holds carbon dioxide.',
					'The helium weighs 0.40 g; the carbon dioxide weighs 4.4 g, <b>11 times more</b>. Many people picture the heavy balloon as packed with more molecules. Is it?'
				],
				changes: [
					'+ two balloons of the same size',
					'+ the mass of gas in each',
					'+ the common idea'
				],
				scene: {
					entities: {
						...tag('myth', 160, 24, 480, 'common idea: the heavy one is packed with more'),
						...balloons('unknown')
					}
				}
			},
			{
				short: 'Same count',
				chapter: 'insight',
				title: 'What Avogadro’s law says',
				body: [
					'<b>At the same temperature and pressure, equal volumes of any gas hold the same number of molecules.</b>',
					'So both balloons hold 0.1 mol: $6.0 \\times 10^{22}$ molecules each (for helium, single atoms). Each carbon dioxide molecule is 11 times heavier than a helium atom, so the balloon is heavier. There are not more of them.'
				],
				callout: {
					kind: 'insight',
					text: 'Amedeo Avogadro proposed this in 1811. Strictly it holds for an ideal gas; real gases at everyday conditions come very close.'
				},
				changes: ['− the common idea', '+ molecules in each balloon (model)', '+ “same number”'],
				scene: { entities: balloons('counted') }
			},
			{
				short: 'Mostly empty',
				chapter: 'explore',
				title: 'Why the size of the molecules hardly matters',
				body: [
					'A mole of gas at 20 °C fills 24.0 dm³. Share that out between $6.02 \\times 10^{23}$ molecules and each gets a little cube of space about <b>3.4 nm</b> wide (a nanometre is a millionth of a millimetre).',
					'A molecule is only about 0.3 nm across. So the molecules fill <b>less than 0.1 %</b> of the space. A big molecule and a small one take up almost the same room: the gaps between them set the volume.'
				],
				changes: ['− the balloons', '+ a zoom inside, to scale', '+ the space per molecule'],
				scene: { entities: zoom() }
			},
			{
				short: 'Pick a gas',
				chapter: 'explore',
				title: 'One mole of any gas: 24.0 dm³',
				body: [
					'Switch between gases. One mole is always $6.02 \\times 10^{23}$ molecules, and at 20 °C and 1 atm it always fills about <b>24.0 dm³</b> (litres).',
					'Only the mass changes: 2.0 g of hydrogen, 4.0 g of helium, 28.0 g of nitrogen, 44.0 g of carbon dioxide. The molecules differ in size too, but as you saw, that hardly matters in a gas.'
				],
				changes: ['− the zoom', '+ toggle: the gas', '+ one mole in a box', '+ its mass as a bar'],
				interact: {
					kind: 'toggle',
					key: 'gas',
					label: 'Gas',
					value: 'he',
					options: [
						{ value: 'h2', label: 'hydrogen' },
						{ value: 'he', label: 'helium' },
						{ value: 'n2', label: 'nitrogen' },
						{ value: 'co2', label: 'carbon dioxide' }
					]
				},
				scene: moleOf('he').scene,
				live: (v) => moleOf(String(v.gas))
			},
			{
				short: 'Warm it up',
				chapter: 'derive',
				title: 'Same temperature, same pressure',
				body: [
					'The number 24.0 dm³ is for 20 °C. Drag the temperature: a mole fills 22.4 dm³ at 0 °C, 24.5 dm³ at 25 °C, 25.7 dm³ at 40 °C (all at 1 atm).',
					'Every gas grows by the same amount, so at any one temperature and pressure the volumes still match. That is why Avogadro’s law needs <b>the same temperature and pressure</b>: compare a hot gas with a cold one and the volumes differ.'
				],
				changes: [
					'~ two gases side by side',
					'+ slider: temperature',
					'~ both boxes grow together'
				],
				interact: {
					kind: 'slider',
					controls: [{ key: 't', label: 'Temperature (°C)', min: 0, max: 40, step: 5, value: 20 }]
				},
				scene: warm(20).scene,
				live: (v) => warm(clampT(v.t))
			},
			{
				short: 'Humid air',
				chapter: 'explore',
				title: 'Where you meet it: humid air is lighter',
				body: [
					'Dry air is mostly nitrogen (28 g/mol) and oxygen (32 g/mol), about 29 g/mol on average. A water molecule is only 18 g/mol.',
					'At 30 °C, air full of water vapour has about 4 % water molecules. By Avogadro’s law the total count in each litre stays the same, so light water molecules replace heavier ones: humid air is about <b>1.6 % less dense</b> than dry air, 1.146 g/dm³ against 1.164 g/dm³.'
				],
				callout: {
					kind: 'tip',
					text: 'Muggy air feels heavy, but it is lighter than dry air at the same temperature and pressure. Weather forecasters allow for this.'
				},
				changes: ['− the slider', '+ dry and humid air', '+ their densities'],
				scene: { entities: humid() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What Avogadro’s law does not say',
				body: [
					'It is a law about <b>gases</b>. In a liquid or a solid the molecules touch, so their size sets the volume. A mole of liquid water is 18 cm³; as steam at 100 °C it fills about 30 dm³, roughly 1700 times more.',
					'It also says nothing about mass: equal volumes hold equal numbers, not equal grams.'
				],
				callout: {
					kind: 'warn',
					text: 'A heavier gas does not pack in more molecules, and its molecules are not squashed smaller. And it is not exact: real gases differ a little, but nitrogen, oxygen and carbon dioxide at room conditions come within 1 % of it.'
				},
				changes: ['− the air boxes', '+ a mole of steam', '+ a mole of liquid water, to scale'],
				scene: { entities: liquid() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>At the same temperature and pressure, equal volumes of any gas hold the <b>same number of molecules</b>.</li><li>Gas molecules fill less than 0.1 % of the space, so their size barely matters.</li><li>One mole of any gas fills about 24.0 dm³ at 20 °C (24.5 at 25 °C, 22.4 at 0 °C), all at 1 atm.</li><li>A heavier gas is heavier because each molecule is, not because there are more. Liquids and solids do not follow the law.</li></ul>'
				],
				changes: ['− steam and water', '+ the two balloons again'],
				scene: { entities: balloons('counted') }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'Two identical balloons, one filled with carbon dioxide and one with hydrogen, are at the same temperature and pressure. Which holds more molecules?',
				choices: [
					{ text: 'The carbon dioxide balloon, because it is heavier' },
					{ text: 'The hydrogen balloon, because its small molecules leave room for more' },
					{ text: 'They hold the same number', correct: true }
				],
				explain:
					'Equal volumes of gases at the same temperature and pressure hold equal numbers of molecules; the carbon dioxide is heavier only because each molecule is.'
			},
			{
				kind: 'choice',
				question:
					'At 20 °C and 1 atm, one mole of nitrogen (28 g) fills 24.0 dm³. What volume does one mole of methane (16 g) fill under the same conditions?',
				choices: [
					{ text: 'About 13.7 dm³, because it is lighter' },
					{ text: 'About 24.0 dm³', correct: true },
					{ text: 'About 42 dm³, because light gases spread out more' }
				],
				explain:
					'A mole is the same number of molecules, and by Avogadro’s law the same number of gas molecules fills the same volume, whatever their mass.'
			},
			{
				kind: 'choice',
				question:
					'Why can a gas of big molecules and a gas of small ones hold the same number in the same volume?',
				choices: [
					{
						text: 'The molecules fill only a tiny part of the space; the gaps set the volume',
						correct: true
					},
					{ text: 'Big molecules are squeezed smaller in a gas' },
					{ text: 'Small molecules move more slowly, so they need less room' }
				],
				explain:
					'At room conditions the molecules themselves fill less than 0.1 % of a gas, so their size makes almost no difference to its volume.'
			}
		]
	}
};

export default idea;
