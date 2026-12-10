import type { Entity } from '@dfs/engine';
import { molecule, periodicTable } from '@dfs/kit-chem-2d';
import { counter, group, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/01-counting-by-weighing.md
 * No scale entity in the kits: a kitchen scale is built from `rect`s (platform,
 * body, display) with the reading as `text`.
 *
 * Numbers: coins 5 g each (60 g → 12); marbles 12 g, beads 1 g (120 g → 10 and
 * 120); H 1.0, C 12.0, O 16.0, Cu 63.5 from the kit; CO₂: 2 × 16 = 32 g O for
 * 12 g C, 44 g CO₂.
 */

type Entities = Record<string, Entity>;

/** A kitchen scale: platform from x0 to x1 at height y, body below, display showing `reading`. */
function scale(id: string, x0: number, x1: number, y: number, reading: string): Entities {
	const cx = (x0 + x1) / 2;
	return {
		[`${id}P`]: rect(x0, y, x1 - x0, 10, { tone: 'muted', fill: 0.5 }),
		[`${id}B`]: rect(x0 + 20, y + 10, x1 - x0 - 40, 60, { tone: 'muted', fill: 0.12 }),
		[`${id}D`]: rect(cx - 55, y + 22, 110, 36, { tone: 'ink', fill: 0.06 }),
		[`${id}R`]: text(cx, y + 40, reading, { size: 18, bold: true, tone: 'given' })
	};
}

// ── Step 1 ─────────────────────────────────────────────────────────────────
function charcoal(): Entities {
	const out: Entities = {};
	[140, 182, 224, 262].forEach((x, i) => {
		out[`ch${i}`] = counter(x, 283, { r: 16, tone: 'ink' });
	});
	return out;
}

// ── Step 2: coins ──────────────────────────────────────────────────────────
function coinScene(m: number) {
	const n = Math.round(m / 5);
	const out: Entities = { ...scale('sc', 70, 330, 300, `${m} g`) };
	for (let i = 0; i < n; i++) {
		const col = i % 10;
		const row = Math.floor(i / 10);
		out[`c${i}`] = counter(83 + col * 26, 286 - row * 27, { r: 13, style: 'coin', tone: 'accent' });
	}
	out.work = panel(
		430,
		110,
		340,
		[`mass on the scale: ${m} g`, 'mass of one coin: 5 g', `number $= ${m} \\div 5 = ${n}$`],
		{ title: 'Count by weighing', size: 18, highlight: 2 }
	);
	return {
		scene: { entities: out },
		metrics: { mass: `${m} g`, one: '5 g', count: n }
	};
}

// ── Step 3: marbles and beads ──────────────────────────────────────────────
function marbles(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 10; i++) {
		const col = i % 5;
		const row = Math.floor(i / 5);
		out[`m${i}`] = counter(132 + col * 34, 284 - row * 32, {
			r: 15,
			style: 'marble',
			tone: 'blue'
		});
	}
	return out;
}

function beadsScene(revealed: boolean): Entities {
	const out: Entities = {
		...scale('sa', 40, 360, 300, '120 g'),
		...scale('sb', 440, 760, 300, '120 g'),
		...marbles(),
		mL: text(200, 200, 'marbles, 12 g each', { size: 17 }),
		bL: text(600, 180, 'beads, 1 g each', { size: 17 })
	};
	if (revealed) {
		for (let i = 0; i < 120; i++) {
			const col = i % 15;
			const row = Math.floor(i / 15);
			out[`b${i}`] = counter(523 + col * 11, 290 - row * 11, { r: 4.5, tone: 'accent' });
		}
		out.mN = text(200, 405, '10 marbles', { size: 18, tone: 'result', bold: true });
		out.bN = text(600, 405, '120 beads', { size: 18, tone: 'result', bold: true });
	} else {
		out.bag = group(600, 252, 130, 84, { style: 'jar', filled: true, tone: 'accent' });
	}
	return out;
}

// ── Step 6: four bars ──────────────────────────────────────────────────────
const BARS: [string, number, string, 'muted' | 'ink' | 'error' | 'accent'][] = [
	['H', 1, '1.0', 'muted'],
	['C', 12, '12.0', 'ink'],
	['O', 16, '16.0', 'error'],
	['Cu', 63.5, '63.5', 'accent']
];

const grams = (v: number) => (Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2))));

function barScene(c: number) {
	const k = 250 / 190.5;
	const out: Entities = {
		head: text(400, 50, 'Each pile holds the same number of atoms', { size: 19, tone: 'result' })
	};
	BARS.forEach(([sym, ar, label, tone], i) => {
		const x = 90 + i * 170;
		const m = (ar * c) / 12;
		const shown = sym === 'Cu' && !Number.isInteger(m * 2) ? m.toFixed(1) : grams(m);
		const h = Math.max(1, m * k);
		out[`bar${i}`] = rect(x, 360 - h, 100, h, { tone, fill: 0.5 });
		out[`barM${i}`] = text(x + 50, 360 - h - 16, `${shown} g`, { size: 17, bold: true });
		out[`barL${i}`] = text(x + 50, 385, `${sym} · ${label}`, { size: 17 });
	});
	return {
		scene: { entities: out },
		metrics: { mass: `${c} g of C`, one: '1 : 12 : 16 : 63.5', count: 'the same' }
	};
}

// ── Step 7: back to charcoal ───────────────────────────────────────────────
function charcoalScene(revealed: boolean): Entities {
	const out: Entities = {
		co2: molecule(200, 130, 'carbon-dioxide', { mode: 'ball' }),
		co2L: text(200, 185, '1 carbon atom : 2 oxygen atoms', { size: 16 }),
		same: text(205, 240, 'same number of atoms', { size: 16, tone: 'result' }),
		trayC: group(110, 300, 150, 56, {
			style: 'tray',
			label: '12 g of carbon',
			labelPos: 'bottom'
		}),
		trayO: group(300, 300, 150, 56, {
			style: 'tray',
			label: '16 g of oxygen',
			labelPos: 'bottom'
		})
	};
	for (let i = 0; i < 3; i++) {
		out[`pc${i}`] = counter(80 + i * 30, 300, { r: 10, tone: 'ink' });
		out[`po${i}`] = counter(270 + i * 30, 300, { r: 10, tone: 'error' });
	}
	out.work = panel(
		430,
		90,
		340,
		[
			'12 g C, 16 g O: same count',
			'each C needs 2 O atoms',
			revealed ? 'oxygen $= 2 \\times 16 = 32$ g' : 'oxygen $= 2 \\times 16 = \\ ?$ g',
			...(revealed ? ['$\\ce{CO2}$ made $= 12 + 32 = 44$ g'] : [])
		],
		{ title: 'Working', size: 17, ...(revealed ? { highlight: 2 } : {}) }
	);
	return out;
}

const RECAP_RULES = [
	'Number = total mass ÷ mass of one',
	'Equal masses ≠ equal numbers',
	'Same ratio as one piece → same number',
	'$A_r$ in grams → same number of atoms',
	'Formula ratio → mass ratio'
];

const lesson: LessonInput = {
	id: 'counting-by-weighing',
	title: 'Counting atoms by weighing them',
	summary:
		'Banks count coins without touching them, by weighing. Chemists count atoms the same way, using the relative atomic masses in the periodic table.',
	level: 'intermediate',
	minutes: 8,
	version: 1,
	requires: ['relative-atomic-mass', 'chemical-formulas'],
	metrics: [
		{ key: 'mass', label: 'Mass' },
		{ key: 'one', label: 'One' },
		{ key: 'count', label: 'Number' }
	],
	goals: [
		{
			text: 'Count identical objects by weighing them: number = total mass ÷ mass of one',
			step: 2
		},
		{
			text: 'Explain why equal masses of different things hold different numbers of pieces',
			step: 3
		},
		{ text: 'Show that masses in the ratio of the pieces’ masses hold equal numbers', step: 4 },
		{ text: 'Use relative atomic masses to weigh out equal numbers of atoms', step: 6 },
		{ text: 'Find the mass of one element that combines with another, from a formula', step: 7 }
	],
	steps: [
		{
			short: 'Too many to count',
			chapter: 'problem',
			title: 'How much oxygen does charcoal need?',
			body: [
				'When charcoal burns in a sigdi or a barbecue, each carbon atom joins two oxygen atoms from the air. Together they make carbon dioxide, $\\ce{CO2}$. Charcoal is mostly carbon.',
				'Say 12 g of carbon burns. How many grams of oxygen join it? The formula counts atoms, but a speck of charcoal holds billions of billions of them. <b>How can you count things far too small to see?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A single drop of water holds about $1.7 \\times 10^{21}$ molecules. Counting one every second would take about 50 million million years.'
			},
			changes: ['+ a scale with 12 g of charcoal', '+ a carbon dioxide molecule', '+ the question'],
			metrics: { mass: '12 g', one: '?', count: '?' },
			scene: {
				entities: {
					...scale('sc', 70, 330, 300, '12 g'),
					...charcoal(),
					scL: text(200, 400, '12 g of charcoal (carbon)', { size: 17 }),
					co2: molecule(580, 150, 'carbon-dioxide', { mode: 'ball' }),
					co2L: text(580, 215, '$\\ce{CO2}$: 1 carbon atom, 2 oxygen atoms', { size: 17 }),
					q1: text(580, 300, '12 g of carbon needs', { size: 20 }),
					q2: text(580, 336, '? g of oxygen', { size: 22, bold: true, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Counting by weighing',
			chapter: 'explore',
			title: 'Count coins without counting',
			body: [
				'Banks don’t count big bags of coins one by one. They weigh them. Suppose every coin has a mass of 5 g. A pile with a mass of 60 g must hold $60 \\div 5 = 12$ coins.',
				'Drag the slider to put coins on the scale. The scale shows only the mass, yet you always know the count: <b>number = total mass ÷ mass of one</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Weighing counts things only when they are all alike. Atoms of one element are alike enough: the periodic table gives their average mass.'
			},
			changes: [
				'− molecule and question',
				'~ charcoal becomes coins',
				'+ counting panel',
				'+ mass slider'
			],
			metrics: coinScene(60).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'm', label: 'Mass on the scale (g)', min: 5, max: 100, step: 5, value: 60 }
				]
			},
			scene: coinScene(60).scene,
			live: (v) => coinScene(Number(v.m))
		},
		{
			short: 'Big and small',
			chapter: 'predict',
			title: 'Same mass, same number?',
			body: [
				'Marbles of 12 g each go on one scale until it reads 120 g. Tiny beads of 1 g each go on another scale, also up to 120 g. Which pile holds more things?'
			],
			revealBody: [
				'<b>The beads: 120 of them, against 10 marbles.</b> $120 \\div 12 = 10$ marbles, and $120 \\div 1 = 120$ beads. Each bead is 12 times lighter, so the same mass holds 12 times as many.'
			],
			callout: {
				kind: 'warn',
				text: 'Equal masses do not mean equal numbers. A gram of something light holds more pieces than a gram of something heavy. The same is true of atoms.'
			},
			changes: [
				'− coins and panel',
				'+ two scales at 120 g',
				'+ marbles and a bag of beads',
				'~ (after you answer) the beads pour out and both counts appear'
			],
			metrics: { mass: '120 g each', one: '12 g and 1 g', count: '?' },
			predict: {
				question: 'Which pile holds more pieces?',
				choices: [
					{
						text: 'The same number: the masses are equal',
						hint: 'Equal masses give equal numbers only when every piece has the same mass. A bead is much lighter than a marble.'
					},
					{
						text: 'More marbles: they are bigger',
						hint: 'Bigger, heavier pieces mean fewer of them fit into 120 g. Divide 120 by the mass of one.'
					},
					{ text: 'More beads: 12 times as many', correct: true }
				]
			},
			scene: { entities: beadsScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: beadsScene(true) },
							metrics: { mass: '120 g each', one: '12 g and 1 g', count: '10 and 120' }
						}
					: {}
		},
		{
			short: 'Equal numbers',
			chapter: 'derive',
			title: 'How to weigh out equal numbers',
			body: [
				'Now weigh 120 g of marbles but only 10 g of beads. That is 10 marbles and 10 beads: the same number. The masses, 120 g and 10 g, are in the ratio 12 : 1, the same ratio as one marble to one bead.',
				'This always works. Number = total mass ÷ mass of one. If the two total masses are in the same ratio as the masses of one piece, the two divisions give the same answer. <b>You never need the mass of one piece, only how many times heavier it is.</b>'
			],
			callout: {
				kind: 'insight',
				text: 'This is the chemist’s trick. Nobody can put one atom on a scale, but the periodic table tells you how many times heavier one atom is than another.'
			},
			changes: [
				'− the two scales',
				'+ 10 marbles paired with 10 beads',
				'+ table of equal numbers',
				'+ “why it works” panel'
			],
			metrics: { mass: '120 g and 10 g', one: '12 : 1', count: '10 each' },
			scene: {
				entities: (() => {
					const out: Entities = {
						mL: text(204, 72, '120 g of marbles', { size: 17 }),
						bL: text(204, 214, '10 g of beads', { size: 17 })
					};
					for (let i = 0; i < 10; i++) {
						const x = 60 + i * 32;
						out[`m${i}`] = counter(x, 110, { r: 13, style: 'marble', tone: 'blue' });
						out[`b${i}`] = counter(x, 180, { r: 6, tone: 'accent' });
						out[`pair${i}`] = segment(x, 126, x, 171, { tone: 'muted', width: 1.5, dashed: true });
					}
					out.tab = table(
						40,
						250,
						[
							['marbles', 'beads', 'number of each'],
							['12 g', '1 g', '1'],
							['120 g', '10 g', '10'],
							['1200 g', '100 g', '100']
						],
						{ colW: [110, 110, 140], rowH: 36, header: true, size: 16, highlightRow: 3 }
					);
					out.work = panel(
						440,
						60,
						330,
						[
							'number = mass ÷ mass of one',
							'marbles: $120 \\div 12 = 10$',
							'beads: $10 \\div 1 = 10$',
							'masses in the ratio 12 : 1',
							'→ the same number'
						],
						{ title: 'Why it works', size: 17, highlight: 4 }
					);
					return out;
				})()
			}
		},
		{
			short: 'On to atoms',
			chapter: 'insight',
			title: 'Relative atomic masses are the ratio',
			body: [
				'The periodic table gives each element’s <b>relative atomic mass</b>: how heavy its atoms are compared with other atoms. A carbon atom is 12 times as heavy as a hydrogen atom, and an oxygen atom is 16 times as heavy.',
				'Those are exactly the ratios the marbles needed. So <b>1 g of hydrogen, 12 g of carbon and 16 g of oxygen all hold the same number of atoms</b>. Weigh out any element’s relative atomic mass in grams, and you get that same number again.'
			],
			callout: {
				kind: 'tip',
				text: 'Relative atomic masses have no unit: they are ratios. Put “g” after them and you get masses that hold equal numbers of atoms.'
			},
			changes: [
				'− marbles, beads, table and panel',
				'+ periodic table with H, C and O picked out',
				'+ “weigh out” table'
			],
			metrics: { mass: '1 g, 12 g, 16 g', one: '1 : 12 : 16', count: 'the same' },
			scene: {
				entities: {
					pt: periodicTable(30, 110, {
						layout: 'main',
						periods: 3,
						show: 'mass',
						cell: 44,
						highlight: ['H', 'C', 'O'],
						fadeOthers: true
					}),
					tab: table(
						420,
						120,
						[
							['Element', '$A_r$', 'Weigh out'],
							['hydrogen', '1.0', '1 g'],
							['carbon', '12.0', '12 g'],
							['oxygen', '16.0', '16 g']
						],
						{ colW: [120, 100, 120], rowH: 40, header: true, size: 17 }
					),
					same: text(590, 310, 'each pile: the same number of atoms', {
						size: 17,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Match the count',
			chapter: 'explore',
			title: 'Weigh out equal numbers of atoms',
			body: [
				'Drag the slider to change the mass of carbon. Every other pile changes with it, so that it still holds the same number of atoms. The masses always stay in the ratio 1 : 12 : 16 : 63.5. Halve the carbon and every pile halves.',
				'Look how much more copper you need than hydrogen for the same count. Each copper atom is 63.5 times as heavy as a hydrogen atom.'
			],
			callout: {
				kind: 'concept',
				text: 'Relative atomic masses are averages over each element’s isotopes, like chlorine’s 35.5. Averages work here because any pile you can weigh holds a huge number of atoms.'
			},
			changes: [
				'− periodic table and table',
				'+ four bars: hydrogen, carbon, oxygen, copper',
				'+ carbon slider'
			],
			metrics: barScene(12).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'c',
						label: 'Mass of carbon (g)',
						min: 3,
						max: 36,
						value: 12,
						snaps: [3, 6, 12, 24, 36]
					}
				]
			},
			scene: barScene(12).scene,
			live: (v) => barScene(Number(v.c))
		},
		{
			short: 'Back to charcoal',
			chapter: 'technique',
			title: 'How much oxygen for 12 g of carbon?',
			body: [
				'Back to the charcoal. 12 g of carbon and 16 g of oxygen hold the same number of atoms. But each carbon atom needs <b>two</b> oxygen atoms, so you need twice as many oxygen atoms as carbon atoms.',
				'How many grams of oxygen join 12 g of carbon to make $\\ce{CO2}$?'
			],
			revealBody: [
				'<b>32 g.</b> 16 g of oxygen has as many atoms as 12 g of carbon. Twice as many atoms means twice the mass: $2 \\times 16 = 32$ g. So 12 g of carbon makes $12 + 32 = 44$ g of carbon dioxide.'
			],
			callout: {
				kind: 'tip',
				text: 'Chemists have burned carbon in oxygen and weighed everything before and after. The masses agree: 12 g of carbon takes 32 g of oxygen.'
			},
			changes: [
				'− the bars',
				'+ $\\ce{CO2}$ molecule, counted',
				'+ piles of carbon and oxygen',
				'+ working',
				'~ (after you answer) the oxygen line fills in'
			],
			metrics: { mass: '12 g C, ? g O', one: '12 : 16', count: '1 C : 2 O' },
			interact: {
				kind: 'input',
				prompt: 'Mass of oxygen: … g',
				answer: 32,
				tolerance: 0.5,
				hints: [
					{
						values: [16],
						text: '16 g gives one oxygen atom for each carbon atom. $\\ce{CO2}$ has two.'
					},
					{
						values: [24],
						text: 'That doubles the carbon’s mass. Each oxygen atom is heavier than a carbon atom: use 16 g for each set.'
					},
					{
						values: [44],
						text: '44 g is all the carbon dioxide: carbon plus oxygen. How much of it is oxygen?'
					}
				],
				otherHint:
					'16 g of oxygen matches 12 g of carbon atom for atom. You need two oxygen atoms for each carbon atom.'
			},
			scene: { entities: charcoalScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: charcoalScene(true) },
							metrics: { mass: '12 g C, 32 g O', one: '12 : 16', count: '1 C : 2 O' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>You can count identical things by weighing: <b>number = total mass ÷ mass of one</b>.</li><li>Equal masses hold equal numbers only if the pieces have equal masses. A gram of light things holds more pieces.</li><li>Masses in the same ratio as the masses of one piece hold <b>equal numbers</b>; you only need the ratio.</li><li>Relative atomic masses are that ratio for atoms: 1 g of hydrogen, 12 g of carbon and 16 g of oxygen hold the same number of atoms.</li><li>A formula gives the atom ratio; with relative atomic masses it becomes a mass ratio: 12 g of carbon needs 32 g of oxygen to make $\\ce{CO2}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: that number of atoms in 12 g of carbon gets a name, the mole, and a value: $6.02 \\times 10^{23}$.'
			},
			changes: ['− everything from step 7', '+ three atoms with equal counts', '+ recap card'],
			metrics: { mass: '1 g, 12 g, 16 g', one: '1 : 12 : 16', count: 'the same' },
			scene: {
				entities: {
					aH: counter(90, 170, { r: 12, tone: 'muted' }),
					aC: counter(200, 170, { r: 20, tone: 'ink' }),
					aO: counter(320, 170, { r: 18, tone: 'error' }),
					aHL: text(90, 222, '1 g H', { size: 18 }),
					aCL: text(200, 222, '12 g C', { size: 18 }),
					aOL: text(320, 222, '16 g O', { size: 18 }),
					same: text(205, 275, 'same number of atoms', { size: 18, tone: 'result' }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A tailor’s buttons weigh 2 g each. A pile of them weighs 150 g. How many buttons are in the pile?',
			answer: 75,
			unit: 'buttons',
			explain: 'Number = total mass ÷ mass of one: $150 \\div 2 = 75$.'
		},
		{
			kind: 'choice',
			question:
				'Hydrogen, carbon and oxygen have relative atomic masses 1, 12 and 16. Which set of masses holds equal numbers of atoms?',
			choices: [
				{ text: '2 g H, 2 g C, 2 g O' },
				{ text: '2 g H, 24 g C, 32 g O', correct: true },
				{ text: '1 g H, 24 g C, 16 g O' }
			],
			explain:
				'The masses must be in the same ratio as the masses of one atom, 1 : 12 : 16; doubling all three keeps that ratio.'
		},
		{
			kind: 'choice',
			question: 'In water, $\\ce{H2O}$, how many grams of hydrogen combine with 16 g of oxygen?',
			choices: [{ text: '1 g' }, { text: '32 g' }, { text: '2 g', correct: true }],
			explain:
				'16 g of oxygen is one set of O atoms; $\\ce{H2O}$ needs two H atoms for each O, so two sets of 1 g: 2 g.'
		}
	]
};

export default lesson;
