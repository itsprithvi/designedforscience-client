import type { Entity } from '@dfs/engine';
import { burner, glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { chart, circle, panel, polygon, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/08-combustion.md
 * Step 2 is one 9-atom molecule (C, 4 H, 4 O): positions and bond orders
 * switch from CH4 + 2O2 to CO2 + 2H2O so the atoms slide to new partners.
 * The funnel, pipes, pump, dish, soot and blood cells are built from
 * polygons, rects and circles (no kit entity).
 *
 * Checked (python3, kit masses C 12.0, H 1.0, O 16.0): 16.0 + 64.0 = 80.0 =
 * 44.0 + 36.0. Equations balance: CH4 + 2O2 → CO2 + 2H2O; 2CH4 + 3O2 →
 * 2CO + 4H2O; CH4 + O2 → C + 2H2O. Heat per gram (ΔH −890, −607, −496.5
 * kJ/mol ÷ 16.0 g): 55.6, 37.9, 31.0 → 56, 38, 31 kJ.
 */

type Entities = Record<string, Entity>;

// ── Step 1 and 8: two burners ───────────────────────────────────────────────
function twoBurners(y: number, labels: [string, string]): Entities {
	return {
		bBlue: burner('bunsen', 230, y, { flame: 1, air: true, label: labels[0] }),
		bYellow: burner('bunsen', 570, y, { flame: 1, air: false, label: labels[1] })
	};
}

// ── Step 2: atoms regroup ───────────────────────────────────────────────────
const BURN_BONDS = [0, 1, 0, 2, 0, 3, 0, 4, 5, 6, 7, 8, 0, 5, 0, 7, 6, 1, 6, 2, 8, 3, 8, 4];
function burnSpec(after: boolean): MoleculeSpec {
	const orders = after
		? [0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 1, 1]
		: [1, 1, 1, 1, 2, 2, 0, 0, 0, 0, 0, 0];
	const bonds: number[] = [];
	for (let k = 0; k < orders.length; k++)
		bonds.push(BURN_BONDS[2 * k]!, BURN_BONDS[2 * k + 1]!, orders[k]!);
	return {
		els: ['C', 'H', 'H', 'H', 'H', 'O', 'O', 'O', 'O'],
		xy: after
			? [-220, 0, -15, 19, 55, 19, 155, 19, 225, 19, -272, 0, 20, -8, -168, 0, 190, -8]
			: [-220, 0, -262, 0, -178, 0, -220, -42, -220, 42, -25, 0, 25, 0, 150, 0, 200, 0],
		bonds
	};
}

function burnScene(after: boolean): Entities {
	return {
		atoms: molecule(400, 190, burnSpec(after), { mode: 'ball', r: 18 }),
		p1: text(after ? 308 : 300, 190, '+', { size: 26 }),
		p2: text(after ? 505 : 487, 190, '+', { size: 26 }),
		eq: text(
			400,
			320,
			after ? '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$' : 'methane + oxygen → ?',
			after ? { size: 24, tone: 'result' } : { size: 22, tone: 'unknown' }
		),
		count: text(400, 375, after ? '9 atoms before, 9 atoms after' : '9 atoms', {
			size: 18,
			tone: 'muted'
		})
	};
}

// ── Step 4: the air supply ──────────────────────────────────────────────────
type Air = 'plenty' | 'less' | 'little';
const AIR: Record<
	Air,
	{ eq: string; o2: number; make: [string, string]; flame: string; soot: number; prod: string }
> = {
	plenty: {
		eq: '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$',
		o2: 2,
		make: ['makes: carbon dioxide', 'and water'],
		flame: 'flame: blue, clean',
		soot: 0,
		prod: 'CO₂ + H₂O'
	},
	less: {
		eq: '$\\ce{2CH4 + 3O2 -> 2CO + 4H2O}$',
		o2: 1.5,
		make: ['makes: carbon monoxide', '(poison) and water'],
		flame: 'flame: yellow',
		soot: 0.4,
		prod: 'CO + H₂O'
	},
	little: {
		eq: '$\\ce{CH4 + O2 -> C + 2H2O}$',
		o2: 1,
		make: ['makes: soot (carbon)', 'and water'],
		flame: 'flame: yellow, sooty',
		soot: 1,
		prod: 'C + H₂O'
	}
};

function airScene(k: Air) {
	const a = AIR[k];
	return {
		scene: {
			entities: {
				bun: burner('bunsen', 200, 400, {
					flame: k === 'little' ? 0.75 : 1,
					air: k === 'plenty'
				}),
				dish: rect(140, 196, 120, 10, { tone: 'muted', fill: 0.3, width: 2 }),
				soot: rect(145, 206, 110, 9, { tone: 'ink', fill: 0.9, width: 0, alpha: a.soot }),
				dishL: text(200, 178, 'cold dish', { size: 15, tone: 'muted' }),
				eq: text(420, 120, a.eq, { size: 21, anchor: 'start', tone: 'result' }),
				o2: text(420, 185, `O₂ per methane: ${a.o2}`, { size: 18, anchor: 'start' }),
				m1: text(420, 235, a.make[0], { size: 18, anchor: 'start' }),
				m2: text(420, 262, a.make[1], { size: 18, anchor: 'start' }),
				fl: text(420, 312, a.flame, {
					size: 18,
					anchor: 'start',
					tone: k === 'plenty' ? 'blue' : 'accent'
				})
			}
		},
		metrics: { o2: a.o2, products: a.prod, energy: '?' }
	};
}

// ── Step 5: blood cells ─────────────────────────────────────────────────────
const O2: MoleculeSpec = { els: ['O', 'O'], xy: [0, 0, 40, 0], bonds: [0, 1, 2] };
const CO: MoleculeSpec = { els: ['C', 'O'], xy: [0, 0, 40, 0], bonds: [0, 1, 3] };
function cellScene(): Entities {
	return {
		cellA: circle(220, 200, 75, { tone: 'error' }),
		cellB: circle(580, 200, 75, { tone: 'error' }),
		hA: text(220, 200, 'haemoglobin', { size: 16 }),
		hB: text(580, 200, 'haemoglobin', { size: 16 }),
		oA: molecule(200, 105, O2, { mode: 'ball', r: 14 }),
		oB: molecule(200, 295, O2, { mode: 'ball', r: 14 }),
		cA: molecule(560, 105, CO, { mode: 'ball', r: 14 }),
		cB: molecule(560, 295, CO, { mode: 'ball', r: 14 }),
		lA: text(220, 360, 'carries oxygen round your body', { size: 17 }),
		lB: text(580, 360, 'CO sticks: no room for oxygen', { size: 17, tone: 'error' })
	};
}

// ── Step 6: testing the products ────────────────────────────────────────────
function testScene(): Entities {
	return {
		candle: burner('candle', 120, 400, { flame: 1 }),
		funL: polygon([70, 270, 112, 225, 112, 150], { open: true, width: 2 }),
		funR: polygon([170, 270, 128, 225, 128, 150], { open: true, width: 2 }),
		pipe1: polygon([120, 150, 120, 100, 322, 100, 322, 330], {
			open: true,
			width: 2,
			tone: 'muted'
		}),
		tA: glass('tube', 330, 360, { solid: 0.3, solidColor: '#3b82f6' }),
		pipe2: polygon([338, 215, 338, 75, 552, 75, 552, 330], { open: true, width: 2, tone: 'muted' }),
		tB: glass('tube', 560, 360, { fill: 0.55, liquid: '#d6d9de', liquidAlpha: 0.95 }),
		pipe3: polygon([568, 215, 568, 75, 700, 75, 700, 198], { open: true, width: 2, tone: 'muted' }),
		pump: rect(650, 200, 100, 60, { tone: 'muted', fill: 0.15, width: 2 }),
		pumpL: text(700, 230, 'pump', { size: 17 }),
		aL1: text(330, 385, 'copper(II) sulfate', { size: 15 }),
		aL2: text(330, 410, 'white → blue: water', { size: 15, tone: 'blue' }),
		bL1: text(560, 385, 'limewater', { size: 15 }),
		bL2: text(560, 410, 'clear → milky: $\\ce{CO2}$', { size: 15, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'combustion',
	title: 'Burning: complete and incomplete combustion',
	summary:
		'A blue gas flame cooks clean; a yellow one blackens the pan and can make a poison you can’t smell. Follow the atoms to see why.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['hydrocarbons', 'exothermic-and-endothermic'],
	metrics: [
		{ key: 'o2', label: 'O₂ per methane' },
		{ key: 'products', label: 'Products' },
		{ key: 'energy', label: 'Heat from 1 g' }
	],
	goals: [
		{
			text: 'Say where the atoms of a fuel go when it burns, and that burning is exothermic',
			step: 2
		},
		{
			text: 'Balance the equation for complete combustion and check that mass is conserved',
			step: 3
		},
		{
			text: 'Describe incomplete combustion and its products, carbon monoxide and soot',
			step: 4
		},
		{ text: 'Explain why carbon monoxide is dangerous and how to stay safe', step: 5 },
		{ text: 'Test for the products of burning: water and carbon dioxide', step: 6 }
	],
	steps: [
		{
			short: 'Blue or yellow?',
			chapter: 'problem',
			title: 'Same gas, same burner: why does the flame change?',
			body: [
				'On a gas stove the flame is blue and the pans stay clean. Close the air hole of a Bunsen burner, or let a stove clog up, and the flame turns yellow and leaves black <b>soot</b> on anything above it.',
				'Both flames burn the same gas, methane, the main gas in piped natural gas and biogas. What is different, and does it matter?'
			],
			callout: {
				kind: 'concept',
				text: 'Combustion is the chemical name for burning: a fuel reacting with oxygen and giving out heat and light.'
			},
			changes: [
				'+ two Bunsen burners, blue and yellow',
				'+ a sooty dish over the yellow flame',
				'+ the question'
			],
			metrics: { o2: '?', products: '?', energy: '?' },
			scene: {
				entities: {
					...twoBurners(400, ['air hole open: blue', 'air hole closed: yellow']),
					dish: rect(510, 196, 120, 10, { tone: 'muted', fill: 0.3, width: 2 }),
					soot: rect(515, 206, 110, 9, { tone: 'ink', fill: 0.9, width: 0 }),
					q: text(400, 70, 'Same gas. Why does the flame change colour?', {
						size: 21,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Where do atoms go?',
			chapter: 'predict',
			title: 'When gas burns, what happens to its atoms?',
			body: [
				'When methane burns, the gas seems to disappear: nothing is left in the burner. Here is one methane molecule and the oxygen it reacts with. What happens to the atoms?'
			],
			revealBody: [
				'Every atom is still there. The carbon joins two oxygen atoms to make <b>carbon dioxide</b>; the hydrogens join oxygen to make <b>water</b>, as steam. Both are invisible gases, so the fuel seems to vanish.',
				'Making the new bonds gives out more energy than breaking the old ones took in, so burning is <b>exothermic</b>: it releases heat and light.'
			],
			changes: [
				'− the burners',
				'+ one methane and two oxygen molecules',
				'~ (after you answer) the atoms regroup into carbon dioxide and water'
			],
			metrics: { o2: '?', products: '?', energy: '?' },
			predict: {
				question: 'When methane burns, the gas seems to disappear. What happens to its atoms?',
				choices: [
					{
						text: 'They are destroyed: burning turns matter into heat and light',
						hint: 'Atoms are never destroyed in a chemical reaction. Count them before and after.'
					},
					{ text: 'They join with oxygen from the air to make new gases', correct: true },
					{
						text: 'They turn into smoke and ash that stay in the burner',
						hint: 'A clean blue gas flame leaves no ash at all. The products are invisible gases.'
					},
					{
						text: 'They escape unchanged as methane',
						hint: 'Then there would be no heat: the heat comes from a reaction that makes new substances.'
					}
				]
			},
			scene: { entities: burnScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: burnScene(true) },
							metrics: { o2: 2, products: 'CO₂ + H₂O', energy: '?' }
						}
					: {}
		},
		{
			short: 'Count and weigh',
			chapter: 'derive',
			title: 'The atoms balance, so the masses balance',
			body: [
				'First check the equation balances. Count each kind of atom on both sides: 1 carbon, 4 hydrogen and 4 oxygen on the left, and the same on the right.',
				'Now weigh, using relative masses C = 12.0, H = 1.0, O = 16.0. Before: 16.0 + 64.0 = <b>80.0</b>. After: 44.0 + 36.0 = <b>80.0</b>. Mass is conserved. The products weigh more than the fuel only because they include oxygen taken from the air.'
			],
			callout: {
				kind: 'insight',
				text: 'With plenty of oxygen, any hydrocarbon burns to only carbon dioxide and water. This is complete combustion.'
			},
			changes: ['− the atoms', '+ the equation, the atom count and the mass check'],
			metrics: { o2: 2, products: 'CO₂ + H₂O', energy: '?' },
			scene: {
				entities: {
					eq: text(400, 65, '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$', { size: 26, tone: 'result' }),
					tab: table(
						40,
						110,
						[
							['atom', 'left', 'right'],
							['C', '1', '1'],
							['H', '4', '2 × 2 = 4'],
							['O', '2 × 2 = 4', '2 + 2 = 4']
						],
						{ colW: [80, 110, 120], rowH: 44, size: 17 }
					),
					work: panel(
						380,
						110,
						390,
						[
							'$\\ce{CH4}$ = 12.0 + 4 × 1.0 = 16.0',
							'$\\ce{2O2}$ = 2 × 32.0 = 64.0',
							'$\\ce{CO2}$ = 12.0 + 2 × 16.0 = 44.0',
							'$\\ce{2H2O}$ = 2 × 18.0 = 36.0',
							'16.0 + 64.0 = 80.0 = 44.0 + 36.0'
						],
						{ size: 17, lineH: 36, highlight: 4 }
					),
					rule: text(
						400,
						370,
						'complete combustion: hydrocarbon + oxygen → carbon dioxide + water',
						{ size: 18, tone: 'result' }
					)
				}
			}
		},
		{
			short: 'Turn down the air',
			chapter: 'explore',
			title: 'Too little oxygen: carbon monoxide and soot',
			body: [
				'Switch the air supply. With plenty of oxygen, every carbon atom ends up in carbon dioxide: <b>complete combustion</b>.',
				'With less oxygen there isn’t enough to go round. Some carbon ends up as <b>carbon monoxide</b>, CO, with only one oxygen, or as <b>soot</b>, bare carbon. This is <b>incomplete combustion</b>. Tiny glowing specks of soot are what make a flame yellow.'
			],
			callout: {
				kind: 'tip',
				text: 'Check each equation: every one balances. Only the share of oxygen changes: 2, 1.5 or 1 oxygen molecule for each methane.'
			},
			changes: [
				'− table and panel',
				'+ a burner under a cold dish',
				'+ switch: plenty of air, less air, very little air',
				'+ the equation for each'
			],
			metrics: airScene('plenty').metrics,
			interact: {
				kind: 'toggle',
				key: 'air',
				label: 'Air supply',
				value: 'plenty',
				options: [
					{ value: 'plenty', label: 'Plenty of air' },
					{ value: 'less', label: 'Less air' },
					{ value: 'little', label: 'Very little air' }
				]
			},
			scene: airScene('plenty').scene,
			live: (v) => {
				const k = String(v.air);
				return airScene(k === 'less' || k === 'little' ? k : 'plenty');
			}
		},
		{
			short: 'The silent poison',
			chapter: 'insight',
			title: 'Why carbon monoxide kills',
			body: [
				'Carbon monoxide has <b>no colour, no smell and no taste</b>. You cannot tell it is there.',
				'In your blood, oxygen rides on haemoglobin, a substance in red blood cells. Carbon monoxide sticks to haemoglobin about <b>200 times</b> more strongly than oxygen, and stays stuck. So the blood carries less and less oxygen: first headache and sleepiness, and with enough of it, death.'
			],
			callout: {
				kind: 'warn',
				text: 'Never burn charcoal in an angithi or sigri, or run a generator, in a closed room. Keep stoves and heaters where fresh air can reach them, and fit a carbon monoxide alarm.'
			},
			changes: [
				'− the burner',
				'+ two red blood cells: one carrying oxygen, one blocked by carbon monoxide'
			],
			metrics: { o2: 'less than 2', products: 'CO: poisonous', energy: '?' },
			scene: { entities: cellScene() }
		},
		{
			short: 'Prove the products',
			chapter: 'prove',
			title: 'Testing for water and carbon dioxide',
			body: [
				'To prove what burning makes, a pump draws the gases from a candle flame through two tubes. Candle wax is a hydrocarbon too.',
				'In the first tube, white anhydrous copper(II) sulfate turns <b>blue</b>: water is there. In the second, limewater turns <b>milky</b>: carbon dioxide is there. So the wax burned to water and carbon dioxide, as the equation says.',
				'Safety: a small candle on a heatproof mat, goggles on, hair and paper kept away.'
			],
			callout: {
				kind: 'tip',
				text: 'The same limewater test works on your breath. Breathe out gently through a straw into limewater and it turns milky: your cells use oxygen to turn food into carbon dioxide and water too.'
			},
			changes: ['− the blood cells', '+ candle, funnel, two test tubes and a pump'],
			metrics: { o2: 'plenty', products: 'water and carbon dioxide', energy: '?' },
			scene: { entities: testScene() }
		},
		{
			short: 'Clean burning pays',
			chapter: 'insight',
			title: 'Incomplete combustion wastes fuel',
			body: [
				'Incomplete combustion wastes fuel. 1 g of methane gives about <b>56 kJ</b> of heat when it burns completely, but only about 38 kJ if it makes carbon monoxide, and about 31 kJ if it makes soot.',
				'So a blue flame cooks faster, keeps pans clean and makes no poison. That is why burners are built to mix plenty of air into the gas, and why a yellow flame on a stove means it needs cleaning.'
			],
			callout: {
				kind: 'concept',
				text: 'Where 56 comes from: burning 1 mole of methane (16.0 g) completely gives out 890 kJ, and 890 ÷ 16.0 ≈ 56 kJ for each gram.'
			},
			changes: [
				'− the apparatus',
				'+ chart of heat from 1 g of methane in each case',
				'+ the cost of a yellow flame'
			],
			metrics: { o2: '2 / 1.5 / 1', products: 'CO₂ / CO / C', energy: '56 / 38 / 31 kJ' },
			scene: {
				entities: {
					heat: chart(
						110,
						100,
						420,
						250,
						['plenty of air', 'less air (CO)', 'very little (soot)'],
						[[56, 38, 31]],
						{
							max: 60,
							ticks: 10,
							values: true,
							catTones: ['blue', 'accent', 'ink'],
							yLabel: 'heat from 1 g of methane (kJ)'
						}
					),
					y0: text(590, 150, 'yellow flame:', { size: 19, anchor: 'start' }),
					y1: text(590, 195, 'less heat', { size: 18, anchor: 'start', tone: 'error' }),
					y2: text(590, 235, 'soot on pans', { size: 18, anchor: 'start', tone: 'error' }),
					y3: text(590, 275, 'poisonous CO', { size: 18, anchor: 'start', tone: 'error' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Combustion</b> is a fuel reacting with oxygen; it is exothermic, giving out heat and light.</li><li>Atoms are not destroyed: they regroup, and the mass before equals the mass after.</li><li><b>Complete</b> combustion (plenty of oxygen) makes carbon dioxide and water: a blue flame.</li><li><b>Incomplete</b> combustion (too little oxygen) makes carbon monoxide or soot as well: a yellow flame and less heat.</li><li>Carbon monoxide is a poison you can’t see or smell: burn fuels only where fresh air can reach.</li><li>Water turns white copper(II) sulfate blue; carbon dioxide turns limewater milky.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the air itself, and what all this carbon dioxide and smoke does to the planet.'
			},
			changes: ['− the chart', '+ the two burners with their equations'],
			metrics: {
				o2: '2 complete, less incomplete',
				products: 'CO₂ + H₂O, or CO and C',
				energy: 'up to 56 kJ per gram'
			},
			scene: {
				entities: {
					...twoBurners(320, ['complete', 'incomplete']),
					eqA: text(230, 392, '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$', { size: 18, tone: 'blue' }),
					eqB: text(570, 392, '$\\ce{2CH4 + 3O2 -> 2CO + 4H2O}$', { size: 18, tone: 'accent' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A stove burns with a yellow, sooty flame. What does this tell you?',
			choices: [
				{ text: 'It is burning completely, with plenty of oxygen' },
				{ text: 'It is not getting enough oxygen: incomplete combustion', correct: true },
				{ text: 'The gas has changed to petrol' },
				{ text: 'It is giving out more heat than a blue flame' }
			],
			explain:
				'Glowing specks of soot make a flame yellow. Soot and carbon monoxide form when there is too little oxygen.'
		},
		{
			kind: 'number',
			question:
				'1 g of methane gives about 56 kJ of heat when it burns completely. How much heat do 5 g give?',
			answer: 280,
			unit: 'kJ',
			explain: '$5 \\times 56 = 280$ kJ.'
		}
	]
};

export default lesson;
