import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { chart, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/baking-soda-cake.md
 * The cake tin is an open polygon with the batter a rect that rises (same
 * id, so it grows between steps) and gas bubbles as small counters. The
 * "recipe in units" rows are labelled counters; volumes are a chart.
 *
 * Numbers (checked with python3): M(NaHCO₃) = 23.0 + 1.0 + 12.0 + 3 × 16.0
 * = 84.0 g/mol. 5 g (about one level teaspoon, a typical value) =
 * 0.0595 mol. Heated alone, 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂: 0.0298 mol CO₂
 * × 24 = 0.714 dm³ at RTP (0.71). With an acid, NaHCO₃ + H⁺ → Na⁺ + H₂O +
 * CO₂: 0.0595 × 24 = 1.43 dm³. Oven 180 °C = 453 K, RTP 20 °C = 293 K:
 * 453 / 293 = 1.546, so 0.714 → 1.10 dm³ and 1.43 → 2.21 dm³.
 * Slider 1–10 g: heated alone m / 84 / 2 × 24, with acid m / 84 × 24
 * (10 g: 1.43 and 2.86 dm³).
 */

type Entities = Record<string, Entity>;

const M = 84.0;
const VM = 24;

/** Bubble spots inside the batter (relative to the tin floor at y 366). */
const SPOTS: [number, number][] = [
	[100, 30],
	[160, 50],
	[230, 24],
	[290, 46],
	[130, 82],
	[200, 96],
	[270, 88],
	[110, 130],
	[180, 140],
	[250, 126],
	[310, 120],
	[150, 170]
];

/** The cake tin; the batter top sits at y = top, with n gas bubbles. */
function tin(top: number, n: number, label: string): Entities {
	const e: Entities = {
		tin: polygon([60, 226, 60, 370, 340, 370, 340, 226], { open: true, width: 4, tone: 'muted' }),
		batter: rect(64, top, 272, 366 - top, { tone: 'given', fill: 0.45, width: 1 }),
		tinL: text(200, 405, label, { size: 17 })
	};
	SPOTS.forEach(([x, dy], i) => {
		const y = 366 - dy;
		e[`bub${i}`] = counter(x, Math.max(y, top + 12), {
			r: 7,
			tone: 'teal',
			alpha: i < n && y > top + 8 ? 1 : 0
		});
	});
	return e;
}

/** A row of "units": two baking soda units and what they make. */
function unitsRow(acid: boolean): Entities {
	const y = 125;
	const e: Entities = {
		s0: counter(70, y, { r: 22, tone: 'muted' }),
		s1: counter(125, y, { r: 22, tone: 'muted' }),
		sL: text(98, y + 45, '2 $\\ce{NaHCO3}$', { size: 16 }),
		arr: segment(165, y, 225, y, { width: 3, arrow: 'end' })
	};
	if (acid) {
		e.hL = text(195, y - 30, '+ 2 $\\ce{H+}$', { size: 15, tone: 'muted' });
		e.g0 = counter(270, y, { r: 18, tone: 'teal' });
		e.g1 = counter(320, y, { r: 18, tone: 'teal' });
		e.gL = text(295, y + 45, '2 $\\ce{CO2}$', { size: 16, tone: 'result' });
		e.rest = text(450, y, '+ 2 $\\ce{Na+}$ + 2 $\\ce{H2O}$', { size: 16, tone: 'muted' });
		e.note = text(665, y, 'one $\\ce{CO2}$ for each', { size: 17, tone: 'result' });
	} else {
		e.p1 = counter(265, y, { r: 22, tone: 'accent' });
		e.p1L = text(265, y + 45, '$\\ce{Na2CO3}$', { size: 16 });
		e.w = counter(335, y, { r: 13, tone: 'blue' });
		e.wL = text(335, y + 45, '$\\ce{H2O}$', { size: 16 });
		e.g0 = counter(400, y, { r: 18, tone: 'teal' });
		e.gL = text(400, y + 45, '$\\ce{CO2}$', { size: 16, tone: 'result' });
		e.note = text(620, y, 'one $\\ce{CO2}$ for every two', { size: 17, tone: 'error' });
	}
	return e;
}

// ── Step 3: the two volumes ────────────────────────────────────────────────
function compare(revealed: boolean): Entities {
	const e: Entities = {
		bars: chart(
			110,
			90,
			360,
			240,
			['heated alone', 'with an acid'],
			[[0.71, revealed ? 1.43 : 0]],
			{
				catTones: ['muted', 'result'],
				max: 1.6,
				ticks: 0.4,
				values: true,
				dashed: revealed ? [] : [1],
				marks: revealed ? ['', ''] : ['', '?'],
				yLabel: 'carbon dioxide (dm³ at RTP)'
			}
		),
		milk: glass('beaker', 650, 320, { fill: 0.6, liquid: '#efe9d8', liquidAlpha: 0.8 }),
		milkL: text(650, 345, 'buttermilk: sour,', { size: 16 }),
		milkL2: text(650, 370, 'it holds lactic acid', { size: 16 })
	};
	if (revealed)
		e.eq = text(400, 412, '$\\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$', { size: 20, tone: 'result' });
	return e;
}

// ── Step 5: choose the mass ────────────────────────────────────────────────
const r2 = (v: number) => v.toFixed(2);
function spoon(m: number) {
	const n = m / M;
	const alone = (n / 2) * VM;
	const acid = n * VM;
	return {
		scene: {
			entities: {
				bars: chart(
					90,
					80,
					340,
					280,
					['heated alone', 'with an acid'],
					[[Number(r2(alone)), Number(r2(acid))]],
					{
						catTones: ['muted', 'result'],
						max: 3,
						ticks: 0.5,
						values: true,
						yLabel: 'carbon dioxide (dm³ at RTP)'
					}
				),
				work: panel(
					480,
					90,
					290,
					[
						`mass: ${m} g`,
						`$${m} \\div 84.0 = ${n.toPrecision(3)}$ mol`,
						`alone: $\\div 2 \\times 24 = ${r2(alone)}$ dm³`,
						`acid: $\\times 24 = ${r2(acid)}$ dm³`
					],
					{ title: 'Baking soda', size: 17, highlight: 3 }
				),
				tsp: text(625, 330, '1 level teaspoon: about 5 g', { size: 15, tone: 'muted' })
			}
		},
		metrics: { n: `${n.toPrecision(3)} mol`, co2: `${n.toPrecision(3)} mol`, V: `${r2(acid)} dm³` }
	};
}

const RULES = [
	'Baking soda is $\\ce{NaHCO3}$, 84.0 g/mol',
	'Alone: 2 $\\ce{NaHCO3}$ give 1 $\\ce{CO2}$',
	'With an acid: each gives 1 $\\ce{CO2}$',
	'5 g: 0.71 dm³ alone, 1.43 dm³ with acid',
	'Hot gas swells: × 1.55 at 180 °C'
];

const study: CaseStudyInput = {
	category: 'kitchen',
	uses: ['molar-gas-volume', 'reacting-masses'],
	lesson: {
		id: 'baking-soda-cake',
		title: 'Why a cake rises',
		summary:
			'One teaspoon of baking soda puffs up a whole cake. Count the carbon dioxide it makes, and see why buttermilk doubles it.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'n', label: 'Baking soda' },
			{ key: 'co2', label: 'Carbon dioxide' },
			{ key: 'V', label: 'Gas volume' }
		],
		steps: [
			{
				short: 'A teaspoon of soda',
				chapter: 'problem',
				title: 'How much gas does a teaspoon of baking soda make?',
				body: [
					'A cake recipe asks for one level teaspoon of baking soda, about 5 g (a typical amount). In the oven the batter fills with tiny bubbles of <b>carbon dioxide</b> gas, and the cake rises.',
					'Baking soda is sodium hydrogencarbonate, $\\ce{NaHCO3}$, a white powder. <b>How many litres of gas can 5 g of it make?</b>'
				],
				callout: {
					kind: 'concept',
					text: 'Baking soda is also called sodium bicarbonate, or meetha soda in Indian kitchens. It is not the same as baking powder; you will meet that later.'
				},
				changes: ['+ a tin of cake batter', '+ what we know and what we want'],
				metrics: { n: '?', co2: '?', V: '?' },
				scene: {
					entities: {
						...tin(320, 0, 'cake batter, before baking'),
						q: text(200, 190, 'how much gas?', { size: 20, tone: 'unknown' }),
						know: panel(
							420,
							90,
							350,
							[
								'baking soda, $\\ce{NaHCO3}$: 5 g',
								'about one level teaspoon',
								'molar mass: 84.0 g/mol',
								'carbon dioxide: ? dm³'
							],
							{ title: 'What we know', size: 18, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Heated alone',
				chapter: 'derive',
				title: 'Heat alone: two units make one carbon dioxide',
				body: [
					'Heat breaks baking soda down: $\\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$. It takes <b>two</b> units of $\\ce{NaHCO3}$ to make one molecule of carbon dioxide.',
					'Follow the steps from reacting masses. Mass to moles: $5 \\div 84.0 = 0.0595$ mol. Mole ratio 2 : 1: $0.0298$ mol of $\\ce{CO2}$. Moles to volume at room temperature and pressure: $0.0298 \\times 24 = 0.71$ dm³.'
				],
				callout: {
					kind: 'tip',
					text: 'The molar gas volume, 24 dm³ per mole, is for room temperature and pressure (RTP, 20 °C). The oven is hotter; step 6 deals with that.'
				},
				changes: [
					'− the tin',
					'+ the equation',
					'+ two units of baking soda and what they make',
					'+ the working'
				],
				metrics: { n: '0.0595 mol', co2: '0.0298 mol', V: '0.71 dm³' },
				scene: {
					entities: {
						eq: text(400, 45, '$\\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$', { size: 22 }),
						...unitsRow(false),
						work: panel(
							90,
							215,
							620,
							[
								'$5 \\div 84.0 = 0.0595$ mol of $\\ce{NaHCO3}$',
								'ratio 2 : 1, so $0.0595 \\div 2 = 0.0298$ mol of $\\ce{CO2}$',
								'$0.0298 \\times 24 = 0.71$ dm³ at RTP'
							],
							{ title: 'Heated alone', size: 18, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Add buttermilk',
				chapter: 'predict',
				title: 'With buttermilk in the batter, how much gas?',
				body: [
					'Many recipes mix baking soda with buttermilk, curd or lemon juice. All of these are sour: they contain an <b>acid</b>.',
					'The acid reacts with the baking soda as soon as they get wet. How much carbon dioxide do the same 5 g of baking soda make now?'
				],
				revealBody: [
					'<b>Twice as much: 1.43 dm³.</b> With an acid, every unit of $\\ce{NaHCO3}$ gives one carbon dioxide: $\\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$. None of its carbon is left behind in sodium carbonate.'
				],
				changes: [
					'− the working',
					'+ the gas from heating alone',
					'+ a beaker of buttermilk',
					'~ (after you answer) the gas with an acid'
				],
				metrics: { n: '0.0595 mol', co2: '?', V: '?' },
				predict: {
					question: 'With an acid, 5 g of baking soda makes…',
					choices: [
						{
							text: 'the same 0.71 dm³: it is the same 5 g of soda',
							hint: 'Same soda, different reaction. Heat alone needs two $\\ce{NaHCO3}$ for each $\\ce{CO2}$. Check the ratio with an acid.'
						},
						{
							text: 'less: the acid cancels out the soda',
							hint: 'The acid does use up the soda, and that reaction is what makes the gas. Fizz is carbon dioxide escaping.'
						},
						{ text: 'twice as much, 1.43 dm³', correct: true },
						{
							text: 'more, but only a few drops',
							hint: 'Gases fill a lot of space: every mole fills 24 dm³ at room temperature. Work out the moles first.'
						}
					]
				},
				scene: { entities: compare(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: compare(true) },
								metrics: { n: '0.0595 mol', co2: '0.0595 mol', V: '1.43 dm³' }
							}
						: {}
			},
			{
				short: 'One for one',
				chapter: 'derive',
				title: 'With an acid, every unit gives one carbon dioxide',
				body: [
					'The acid gives hydrogen ions, $\\ce{H+}$. Each one takes a $\\ce{NaHCO3}$ apart into a sodium ion, water and one carbon dioxide. The mole ratio is <b>1 : 1</b>.',
					'So 0.0595 mol of baking soda makes 0.0595 mol of $\\ce{CO2}$, and $0.0595 \\times 24 = 1.43$ dm³ at RTP. That is <b>twice</b> the 0.71 dm³ from heating alone.'
				],
				callout: {
					kind: 'warn',
					text: 'More soda is not always more rise. Without enough acid, the extra soda breaks down by heat alone: half its gas is lost, and it leaves washing soda, $\\ce{Na2CO3}$, in the cake, with a soapy, bitter taste and a yellow colour.'
				},
				changes: [
					'− chart and beaker',
					'+ the acid equation',
					'~ the two units now make two carbon dioxides',
					'+ the working'
				],
				metrics: { n: '0.0595 mol', co2: '0.0595 mol', V: '1.43 dm³' },
				scene: {
					entities: {
						eq: text(400, 45, '$\\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$', { size: 22 }),
						...unitsRow(true),
						work: panel(
							90,
							215,
							620,
							[
								'$5 \\div 84.0 = 0.0595$ mol of $\\ce{NaHCO3}$',
								'ratio 1 : 1, so 0.0595 mol of $\\ce{CO2}$',
								'$0.0595 \\times 24 = 1.43$ dm³ at RTP',
								'twice as much as heating alone'
							],
							{ title: 'With an acid', size: 18, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'More or less soda',
				chapter: 'explore',
				title: 'Gas grows in step with the soda',
				body: [
					'Drag the slider to change the mass of baking soda, from 1 g to 10 g. Watch both volumes of carbon dioxide.',
					'Double the soda and both volumes double: the gas is always in proportion to the moles. With an acid you always get twice the gas of heating alone.'
				],
				changes: ['− the units and the working', '+ the gas for a mass you choose'],
				metrics: spoon(5).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'm', label: 'Baking soda (g)', min: 1, max: 10, step: 0.5, value: 5 }]
				},
				scene: spoon(5).scene,
				live: (vars) => spoon(Number(vars.m))
			},
			{
				short: 'In the hot oven',
				chapter: 'insight',
				title: 'In the oven the gas swells even more',
				body: [
					'The 24 dm³ per mole is for 20 °C. A gas spreads out as it warms: at the same pressure its volume grows in step with its temperature in kelvin (°C + 273).',
					'In a 180 °C oven, the gas takes $453 \\div 293 = 1.55$ times as much room. So 0.71 dm³ becomes <b>about 1.1 dm³</b>, and 1.43 dm³ becomes <b>about 2.2 dm³</b>. Steam from the batter’s water helps it rise too.'
				],
				callout: {
					kind: 'insight',
					text: 'Baking powder is baking soda with a dry acid already mixed in. Once it is wet, every $\\ce{NaHCO3}$ gives one $\\ce{CO2}$, with no buttermilk needed.'
				},
				changes: ['− the slider and chart', '+ the cake, risen', '+ the working for 180 °C'],
				metrics: { n: '0.0595 mol', co2: '0.0595 mol', V: 'about 2.2 dm³ at 180 °C' },
				scene: {
					entities: {
						...tin(200, 12, 'in a 180 °C oven'),
						hot: panel(
							400,
							90,
							370,
							[
								'$180 + 273 = 453$ K; $20 + 273 = 293$ K',
								'$453 \\div 293 = 1.55$',
								'alone: $0.71 \\times 1.55 = 1.1$ dm³',
								'acid: $1.43 \\times 1.55 = 2.2$ dm³'
							],
							{ title: 'Hot gas takes more room', size: 18, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Baking soda, $\\ce{NaHCO3}$ (84.0 g/mol), makes carbon dioxide gas that lifts the cake.</li><li>Heated alone, $\\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$: 5 g gives 0.0298 mol, 0.71 dm³ at RTP.</li><li>With an acid such as buttermilk, each $\\ce{NaHCO3}$ gives one $\\ce{CO2}$: 1.43 dm³, twice as much.</li><li>In a hot oven the gas swells further, to about 1.1 or 2.2 dm³.</li><li>Chemistry used: molar gas volume; reacting masses.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Mass to moles, the mole ratio, then moles to volume: the same three steps work for any gas made in any reaction.'
				},
				changes: ['− the working', '+ the rules'],
				metrics: { n: '0.0595 mol', co2: '0.0298 or 0.0595 mol', V: '0.71 or 1.43 dm³' },
				scene: {
					entities: {
						...tin(200, 12, 'a risen cake'),
						rules: panel(400, 80, 375, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		]
	}
};

export default study;
