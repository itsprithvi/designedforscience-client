import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { card, panel, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/06-hydrocarbons.md
 * Chains are custom molecule specs in letters mode, drawn like the last
 * lesson (carbons 60 apart, H 50 above, below and at the ends). A chain gets
 * a new id per length, because its atom count changes.
 *
 * Checked (python3): alkanes CnH(2n+2): 4, 6, 8, 10, 12, 14 H for n = 1…6;
 * alkenes CnH2n: 4, 6, 8, 10, 12 H for n = 2…6. Each ethene carbon:
 * 2 + 1 + 1 = 4 bonds. C6H12 + Br2 → C6H12Br2 balances (C 6, H 12, Br 2).
 */

type Entities = Record<string, Entity>;

const NAMES = ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane'];
const PREFIX = ['meth', 'eth', 'prop', 'but', 'pent', 'hex'];
const alkeneName = (n: number) => `${PREFIX[n - 1]}ene`;
const alkaneF = (n: number) => (n === 1 ? '$\\ce{CH4}$' : `$\\ce{C${n}H${2 * n + 2}}$`);
const alkeneF = (n: number) => `$\\ce{C${n}H${2 * n}}$`;
const clampN = (v: unknown, lo: number, hi: number) =>
	Math.max(lo, Math.min(hi, Math.round(Number(v)) || lo));

/** A straight single-bonded chain of n carbons with all its hydrogens. */
function chainSpec(n: number): MoleculeSpec {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	for (let i = 0; i < n; i++) {
		els.push('C');
		xy.push(60 * i, 0);
		if (i > 0) bonds.push(i - 1, i, 1);
	}
	for (let i = 0; i < n; i++) {
		els.push('H', 'H');
		xy.push(60 * i, -50, 60 * i, 50);
		const h = els.length - 2;
		bonds.push(i, h, 1, i, h + 1, 1);
	}
	els.push('H', 'H');
	xy.push(-50, 0, 60 * (n - 1) + 50, 0);
	const e = els.length - 2;
	bonds.push(0, e, 1, n - 1, e + 1, 1);
	return { els, xy, bonds };
}

/** A chain of n ≥ 2 carbons with a double bond between the first two. */
function alkeneSpec(n: number): MoleculeSpec {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	for (let i = 0; i < n; i++) {
		els.push('C');
		xy.push(60 * i, 0);
		if (i > 0) bonds.push(i - 1, i, i === 1 ? 2 : 1);
	}
	const addH = (c: number, x: number, y: number) => {
		els.push('H');
		xy.push(x, y);
		bonds.push(c, els.length - 1, 1);
	};
	addH(0, -40, -40);
	addH(0, -40, 40);
	if (n === 2) {
		addH(1, 100, -40);
		addH(1, 100, 40);
	} else {
		addH(1, 60, -50);
		for (let i = 2; i < n; i++) {
			addH(i, 60 * i, -50);
			addH(i, 60 * i, 50);
		}
		addH(n - 1, 60 * (n - 1) + 50, 0);
	}
	return { els, xy, bonds };
}

// ── Step 2: name the chain ──────────────────────────────────────────────────
function nameScene(n: number) {
	return {
		scene: {
			entities: {
				f: text(400, 80, `${NAMES[n - 1]}, ${alkaneF(n)}`, { size: 26, tone: 'result' }),
				[`chain${n}`]: molecule(400 - 37.5 * (n - 1), 220, chainSpec(n), {
					mode: 'letters',
					spread: 1.25
				}),
				note: text(
					400,
					365,
					`${PREFIX[n - 1]}- = ${n} carbon${n > 1 ? 's' : ''} · -ane = single bonds only`,
					{ size: 18 }
				)
			}
		},
		metrics: { carbons: n, hydrogens: 2 * n + 2, family: 'alkane' }
	};
}

// ── Step 3: ethene's double bond ────────────────────────────────────────────
const etheneWide = (cc: number): MoleculeSpec => ({
	els: ['C', 'C', 'H', 'H', 'H', 'H'],
	xy: [0, 0, 80, 0, -40, -40, -40, 40, 120, -40, 120, 40],
	bonds: [0, 1, cc, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1]
});

function pairScene(revealed: boolean): Entities {
	const out: Entities = {
		eth: molecule(190, 210, chainSpec(2), { mode: 'letters', label: 'ethane, $\\ce{C2H6}$' }),
		ene: molecule(520, 210, etheneWide(revealed ? 2 : 0), {
			mode: 'letters',
			label: 'ethene, $\\ce{C2H4}$'
		})
	};
	if (revealed)
		out.count = text(560, 345, 'each C: 2 + 1 + 1 = 4 bonds', { size: 18, tone: 'result' });
	else out.q = text(560, 210, '?', { size: 26, tone: 'unknown' });
	return out;
}

// ── Step 4: propene with two ghost hydrogens ────────────────────────────────
const PROPENE_GHOST: MoleculeSpec = (() => {
	const s = chainSpec(3);
	const bonds = [...s.bonds];
	// bond 0 is C0–C1; H bonds: C0–H3, C0–H4, C1–H5, C1–H6 …
	bonds[2] = 2;
	for (let k = 0; k < bonds.length; k += 3) {
		const b = bonds[k + 1];
		if (b === 4 || b === 6) bonds[k + 2] = 0;
	}
	return { els: s.els, xy: s.xy, bonds };
})();

// ── Step 5: two families ────────────────────────────────────────────────────
function familyScene(n: number) {
	return {
		scene: {
			entities: {
				[`ane${n}`]: molecule(120, 120, chainSpec(n), { mode: 'letters' }),
				aneN: text(530, 110, `${NAMES[n - 1]}, ${alkaneF(n)}`, { size: 20, anchor: 'start' }),
				aneF: text(530, 140, 'alkane: single bonds', { size: 16, anchor: 'start', tone: 'muted' }),
				[`ene${n}`]: molecule(120, 310, alkeneSpec(n), { mode: 'letters' }),
				eneN: text(530, 300, `${alkeneName(n)}, ${alkeneF(n)}`, {
					size: 20,
					anchor: 'start',
					tone: 'result'
				}),
				eneF: text(530, 330, 'alkene: one C=C', { size: 16, anchor: 'start', tone: 'muted' })
			}
		},
		metrics: { carbons: n, hydrogens: `${2 * n + 2} and ${2 * n}`, family: 'alkane and alkene' }
	};
}

// ── Step 6: bromine water ───────────────────────────────────────────────────
const ADD = (done: boolean): MoleculeSpec => ({
	els: ['C', 'C', 'H', 'H', 'H', 'H', 'Br', 'Br'],
	xy: done
		? [0, 0, 80, 0, -40, -40, -40, 40, 120, -40, 120, 40, 0, -65, 80, 65]
		: [0, 0, 80, 0, -40, -40, -40, 40, 120, -40, 120, 40, 210, -30, 210, 30],
	bonds: done
		? [0, 1, 1, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1, 6, 7, 0, 0, 6, 1, 1, 7, 1]
		: [0, 1, 2, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1, 6, 7, 1, 0, 6, 0, 1, 7, 0]
});
const BR2: MoleculeSpec = { els: ['Br', 'Br'], xy: [0, -30, 0, 30], bonds: [0, 1, 1] };

function bromineScene(alkene: boolean) {
	const tube = glass('tube', 190, 360, {
		w: 50,
		h: 200,
		fill: 0.5,
		liquid: alkene ? 'blue' : '#e8892c',
		liquidAlpha: alkene ? 0.1 : 0.7,
		label: alkene ? 'hexene + bromine water' : 'hexane + bromine water'
	});
	const result = alkene
		? text(190, 120, 'colourless', { size: 18, tone: 'result' })
		: text(190, 120, 'stays orange', { size: 18, tone: 'accent' });
	const entities: Entities = alkene
		? {
				tube,
				result,
				add: molecule(480, 210, ADD(true), {
					mode: 'letters',
					label: 'the C=C opens and Br adds (ethene shown)'
				}),
				eq: text(560, 390, '$\\ce{C6H12 + Br2 -> C6H12Br2}$', { size: 20, tone: 'result' })
			}
		: {
				tube,
				result,
				eth: molecule(480, 210, chainSpec(2), {
					mode: 'letters',
					label: 'only single bonds (ethane shown)'
				}),
				br: molecule(680, 210, BR2, { mode: 'letters' }),
				eq: text(560, 390, 'saturated: no reaction', { size: 20, tone: 'muted' })
			};
	return {
		scene: { entities },
		metrics: alkene
			? { carbons: 6, hydrogens: 12, family: 'alkene' }
			: { carbons: 6, hydrogens: 14, family: 'alkane' }
	};
}

const lesson: LessonInput = {
	id: 'hydrocarbons',
	title: 'Hydrocarbons: alkanes and alkenes',
	summary:
		'Ethane and ethene both have two carbons, yet one ripens mangoes and the other hardly reacts. One double bond makes the difference.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['carbon-compounds'],
	metrics: [
		{ key: 'carbons', label: 'Carbons' },
		{ key: 'hydrogens', label: 'Hydrogens' },
		{ key: 'family', label: 'Family' }
	],
	goals: [
		{
			text: 'Name the alkanes from 1 to 6 carbons and write their formula $\\mathrm{C}_n\\mathrm{H}_{2n+2}$',
			step: 2
		},
		{ text: 'Explain how a C=C double bond lets ethene’s carbons make four bonds', step: 3 },
		{ text: 'Show why every alkene has the formula $\\mathrm{C}_n\\mathrm{H}_{2n}$', step: 4 },
		{ text: 'Tell an alkane from an alkene with bromine water', step: 6 }
	],
	steps: [
		{
			short: 'One bond apart',
			chapter: 'problem',
			title: 'Two gases, two carbons: why so different?',
			body: [
				'A <b>hydrocarbon</b> is a compound made of only carbon and hydrogen. Natural gas, LPG, petrol and candle wax are all mixtures of hydrocarbons.',
				'Ethane, $\\ce{C2H6}$, is in natural gas. Ethene, $\\ce{C2H4}$, is a gas fruit sellers use to ripen mangoes and bananas. Both have two carbons, but ethene has two fewer hydrogens and reacts far more readily. Why?'
			],
			callout: {
				kind: 'concept',
				text: 'Hydro- here means hydrogen, not water. A hydrocarbon has no oxygen and no water in it: only C and H atoms.'
			},
			changes: ['+ ethane and ethene cards', '+ the question'],
			metrics: { carbons: '?', hydrogens: '?', family: '?' },
			scene: {
				entities: {
					c1: card(210, 160, '$\\ce{C2H6}$', { w: 220, h: 110, size: 30 }),
					c2: card(590, 160, '$\\ce{C2H4}$', { w: 220, h: 110, size: 30, tone: 'blue' }),
					n1: text(210, 260, 'ethane: in natural gas', { size: 18 }),
					u1: text(210, 290, 'burns, but hardly reacts otherwise', { size: 16, tone: 'muted' }),
					n2: text(590, 260, 'ethene: ripens mangoes', { size: 18 }),
					u2: text(590, 290, 'reacts readily', { size: 16, tone: 'muted' }),
					q: text(400, 380, 'Same two carbons. Where did two hydrogens go?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Name the chain',
			chapter: 'explore',
			title: 'Alkanes: chains with only single bonds',
			body: [
				'The chains you built in the last lesson have a family name: <b>alkanes</b>. Every bond in an alkane is a single bond.',
				'Drag the slider. The start of each name counts the carbons: meth- 1, eth- 2, prop- 3, but- 4, pent- 5, hex- 6. The ending <b>-ane</b> names the family. An alkane has $2n + 2$ hydrogens, so its formula is $\\mathrm{C}_n\\mathrm{H}_{2n+2}$.'
			],
			callout: {
				kind: 'tip',
				text: 'The first four names are old ones you learn by using them. From five carbons on, the names come from Greek numbers: pent- (5), hex- (6), hept- (7), oct- (8).'
			},
			changes: [
				'− the cards',
				'+ an alkane chain',
				'+ slider: number of carbons',
				'+ the name and formula'
			],
			metrics: nameScene(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Carbons', min: 1, max: 6, step: 1, value: 3 }]
			},
			scene: nameScene(3).scene,
			live: (v) => nameScene(clampN(v.n, 1, 6))
		},
		{
			short: 'Two fewer H',
			chapter: 'predict',
			title: 'How can ethene’s carbons still make four bonds?',
			body: [
				'In ethane, each carbon has three hydrogens and one carbon neighbour: four bonds. In ethene, each carbon has only two hydrogens. Carbon always makes four bonds, so where is each carbon’s fourth bond?'
			],
			revealBody: [
				'The two carbons share <b>two pairs</b> of electrons: a <b>double bond</b>, written C=C. Each carbon now has 2 + 1 + 1 = 4 bonds.',
				'Hydrocarbons with a C=C double bond are called <b>alkenes</b>. Their names end in <b>-ene</b>: ethene, propene, butene.'
			],
			changes: [
				'− the long chain',
				'+ ethane and ethene side by side',
				'~ (after you answer) a double bond joins ethene’s carbons'
			],
			metrics: { carbons: 2, hydrogens: 4, family: '?' },
			predict: {
				question:
					'Ethene, $\\ce{C2H4}$, has only two hydrogens on each carbon. How does each carbon still make four bonds?',
				choices: [
					{
						text: 'It doesn’t: carbon makes only three bonds in ethene',
						hint: 'Carbon makes four bonds in every compound. Look for a bond that could count twice.'
					},
					{ text: 'The two carbons share a double bond', correct: true },
					{
						text: 'Each hydrogen bonds to both carbons',
						hint: 'A hydrogen atom has only one electron to share, so it makes only one bond.'
					},
					{
						text: 'The carbon atoms become ions',
						hint: 'Carbon shares rather than forming ions: losing or gaining four electrons costs too much energy.'
					}
				]
			},
			scene: { entities: pairScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pairScene(true) },
							metrics: { carbons: 2, hydrogens: 4, family: 'alkene' }
						}
					: {}
		},
		{
			short: 'Lose two H',
			chapter: 'derive',
			title: 'Every alkene has 2n hydrogens',
			body: [
				'Start with an alkane: $n$ carbons and $2n + 2$ hydrogens. To make a double bond, two neighbouring carbons each need one more bond, to each other.',
				'So each of those two carbons gives up one hydrogen. An alkene has <b>$2n + 2 - 2 = 2n$</b> hydrogens: its formula is $\\mathrm{C}_n\\mathrm{H}_{2n}$. Propene has 3 carbons and 2 × 3 = 6 hydrogens: $\\ce{C3H6}$.'
			],
			callout: {
				kind: 'insight',
				text: 'There is no alkene with one carbon: a double bond needs two carbons, so the alkenes start at ethene.'
			},
			changes: [
				'− ethane and ethene',
				'+ propene, with the two removed hydrogens as ghosts',
				'+ the counting panel'
			],
			metrics: { carbons: 3, hydrogens: '2n = 6', family: 'alkene' },
			scene: {
				entities: {
					propene: molecule(290, 115, PROPENE_GHOST, {
						mode: 'letters',
						atomAlpha: [1, 1, 1, 1, 0.25, 1, 0.25, 1, 1, 1, 1]
					}),
					gone: text(320, 200, '2 H removed', { size: 15, tone: 'muted' }),
					name: text(500, 115, 'propene, $\\ce{C3H6}$', { size: 22, anchor: 'start' }),
					work: panel(
						120,
						235,
						560,
						[
							'Alkane with n carbons: 2n + 2 H',
							'A C=C needs one more bond on each of 2 carbons',
							'So 2 hydrogens must go: 2n + 2 − 2 = 2n',
							'Alkene: n = 3 → 2 × 3 = 6 H → $\\ce{C3H6}$'
						],
						{ size: 18, lineH: 34, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Two families',
			chapter: 'explore',
			title: 'Alkanes and alkenes side by side',
			body: [
				'Drag the slider to compare the two families. For every number of carbons, the alkene has <b>two fewer hydrogens</b> than the alkane.',
				'Each family is a <b>homologous series</b>: one general formula, and each member has one more $\\ce{CH2}$ than the one before. Members of a series react in the same way, and their boiling points rise steadily as the chain grows.'
			],
			callout: {
				kind: 'tip',
				text: 'To name one, count the carbons for the start (but- = 4) and look at the bonds for the end: -ane for all single bonds, -ene for a C=C.'
			},
			changes: [
				'~ propene becomes two chains: alkane above, alkene below',
				'+ slider: number of carbons',
				'+ both names and formulas'
			],
			metrics: familyScene(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Carbons', min: 2, max: 6, step: 1, value: 4 }]
			},
			scene: familyScene(4).scene,
			live: (v) => familyScene(clampN(v.n, 2, 6))
		},
		{
			short: 'The bromine test',
			chapter: 'explore',
			title: 'Orange to colourless: spotting a double bond',
			body: [
				'Chemists test for a C=C double bond with <b>bromine water</b>, an orange solution. A few drops are shaken with each liquid. Switch between them.',
				'Hexane stays orange: an alkane has only single bonds, so it is <b>saturated</b>, holding all the atoms it can. Hexene turns the bromine water colourless: one bond of the C=C opens and two bromine atoms add on. Alkenes are <b>unsaturated</b>.',
				'Bromine water is harmful, so this is done with goggles and a few drops, by a teacher.'
			],
			callout: {
				kind: 'warn',
				text: 'A double bond is stronger than a single bond, yet alkenes react more readily than alkanes. The second bond of the pair opens more easily, so new atoms can add on.'
			},
			changes: [
				'− the two chains',
				'+ a test tube of bromine water',
				'+ the molecules at the double bond',
				'+ switch: hexane, hexene'
			],
			metrics: bromineScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'liquid',
				label: 'Liquid',
				value: 'hexane',
				options: [
					{ value: 'hexane', label: 'Hexane' },
					{ value: 'hexene', label: 'Hexene' }
				]
			},
			scene: bromineScene(false).scene,
			live: (v) => bromineScene(String(v.liquid) === 'hexene')
		},
		{
			short: 'Fuels and plastics',
			chapter: 'insight',
			title: 'What each family is used for',
			body: [
				'Alkanes are not very reactive, but they burn well and give out lots of heat. That makes them good <b>fuels</b>: CNG, LPG and petrol are mostly alkanes.',
				'Alkenes react more readily, so they are useful <b>building blocks</b>. Thousands of ethene molecules can join into one long chain to make polythene, the plastic of carry bags.'
			],
			callout: {
				kind: 'concept',
				text: 'Joining many small molecules into one giant chain is called polymerisation. You will meet plastics properly later in the course.'
			},
			changes: ['− tube and molecules', '+ table of six hydrocarbons and their uses'],
			metrics: { carbons: '1 to 8', hydrogens: '4 to 18', family: 'both' },
			scene: {
				entities: {
					tab: table(
						30,
						60,
						[
							['name', 'formula', 'family', 'where you meet it'],
							['methane', '$\\ce{CH4}$', 'alkane', 'biogas, CNG'],
							['propane', '$\\ce{C3H8}$', 'alkane', 'LPG'],
							['butane', '$\\ce{C4H10}$', 'alkane', 'LPG, lighters'],
							['octane', '$\\ce{C8H18}$', 'alkane', 'petrol'],
							['ethene', '$\\ce{C2H4}$', 'alkene', 'polythene bags, ripening fruit'],
							['propene', '$\\ce{C3H6}$', 'alkene', 'plastic ropes and bottle caps']
						],
						{ colW: [150, 140, 120, 330], rowH: 46, size: 17 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>hydrocarbon</b> has only carbon and hydrogen atoms.</li><li><b>Alkanes</b> have only single bonds: $\\mathrm{C}_n\\mathrm{H}_{2n+2}$, named meth-, eth-, prop-, but- … + -ane.</li><li><b>Alkenes</b> have one C=C double bond: $\\mathrm{C}_n\\mathrm{H}_{2n}$, two fewer hydrogens, names ending in -ene.</li><li>Alkenes are unsaturated: they turn orange bromine water colourless; alkanes don’t.</li><li>Alkanes make good fuels; alkenes are building blocks for plastics.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: crude oil, a black mixture of hundreds of hydrocarbons, and how a refinery sorts it into LPG, petrol and diesel.'
			},
			changes: ['− table', '+ ethane and ethene side by side'],
			metrics: { carbons: 'n', hydrogens: '2n + 2 or 2n', family: 'alkane or alkene' },
			scene: {
				entities: {
					eth: molecule(190, 190, chainSpec(2), {
						mode: 'letters',
						label: 'alkane: $\\mathrm{C}_n\\mathrm{H}_{2n+2}$'
					}),
					ene: molecule(540, 190, etheneWide(2), {
						mode: 'letters',
						label: 'alkene: $\\mathrm{C}_n\\mathrm{H}_{2n}$'
					}),
					all: text(400, 380, '-ane: single bonds, saturated · -ene: C=C, unsaturated', {
						size: 20,
						tone: 'result'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is an alkene?',
			choices: [
				{ text: '$\\ce{CH4}$' },
				{ text: '$\\ce{C3H8}$' },
				{ text: '$\\ce{C3H6}$', correct: true },
				{ text: '$\\ce{C4H10}$' }
			],
			explain:
				'Alkenes are $\\mathrm{C}_n\\mathrm{H}_{2n}$: 3 carbons and 6 hydrogens. The others fit $\\mathrm{C}_n\\mathrm{H}_{2n+2}$, so they are alkanes.'
		},
		{
			kind: 'choice',
			question:
				'A few drops of orange bromine water are shaken with a liquid hydrocarbon, and it stays orange. The hydrocarbon is…',
			choices: [
				{ text: 'an alkene, which is unsaturated' },
				{ text: 'an alkane, which is saturated', correct: true },
				{ text: 'a mixture of alkenes' },
				{ text: 'not a hydrocarbon' }
			],
			explain:
				'Only a C=C double bond can open up and take on bromine. Staying orange means only single bonds: an alkane.'
		},
		{
			kind: 'number',
			question: 'Pentene is the alkene with 5 carbon atoms. How many hydrogen atoms does it have?',
			answer: 10,
			unit: 'atoms',
			explain: 'An alkene has $2n$ hydrogens: $2 \\times 5 = 10$, so it is $\\ce{C5H10}$.'
		}
	]
};

export default lesson;
