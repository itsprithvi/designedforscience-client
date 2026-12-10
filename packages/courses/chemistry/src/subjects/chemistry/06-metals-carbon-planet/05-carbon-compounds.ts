import { atom, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { panel, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/05-carbon-compounds.md
 * Chains and skeletons are custom molecule specs in letters mode (the kit
 * presets cover methane, carbon dioxide and ethanol only). The chain gets a
 * new id per length, because its atom count changes.
 *
 * Checked: a single-bonded chain of n carbons holds 2n + 2 hydrogens
 * (4, 6, 8, 10, 12, 14 for n = 1…6); 4n − 2(n − 1) = 2n + 2.
 */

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

const formula = (n: number) => (n === 1 ? '$\\ce{CH4}$' : `$\\ce{C${n}H${2 * n + 2}}$`);

function chainScene(n: number) {
	return {
		scene: {
			entities: {
				f: text(400, 80, formula(n), { size: 28, tone: 'result' }),
				[`chain${n}`]: molecule(400 - 37.5 * (n - 1), 220, chainSpec(n), {
					mode: 'letters',
					spread: 1.25
				}),
				note: text(400, 360, `${n} carbon${n > 1 ? 's' : ''}, ${2 * n + 2} hydrogens`, { size: 18 })
			}
		},
		metrics: { bonds: 4, carbons: n, hydrogens: 2 * n + 2 }
	};
}

// ── Step 3: always four ─────────────────────────────────────────────────────
type Mol = 'methane' | 'carbon-dioxide' | 'ethanol';
const MOLS: Record<Mol, { label: string; count: string; carbons: number; h: number }> = {
	methane: { label: 'methane, $\\ce{CH4}$', count: 'C: 1 + 1 + 1 + 1 = 4 bonds', carbons: 1, h: 4 },
	'carbon-dioxide': {
		label: 'carbon dioxide, $\\ce{CO2}$',
		count: 'C: 2 + 2 = 4 bonds (two double bonds)',
		carbons: 1,
		h: 0
	},
	ethanol: { label: 'ethanol, $\\ce{C2H5OH}$', count: 'each C: 4 bonds', carbons: 2, h: 6 }
};

function fourScene(k: Mol) {
	const m = MOLS[k];
	return {
		scene: {
			entities: {
				mol: molecule(400, 190, k, { mode: 'letters', spread: 1.25, label: m.label }),
				count: text(400, 370, m.count, { size: 20, tone: 'result' })
			}
		},
		metrics: { bonds: 4, carbons: m.carbons, hydrogens: m.h }
	};
}

// ── Step 6: skeletons ───────────────────────────────────────────────────────
const ZIGZAG: MoleculeSpec = {
	els: ['C', 'C', 'C', 'C'],
	xy: [0, 0, 52, -30, 104, 0, 156, -30],
	bonds: [0, 1, 1, 1, 2, 1, 2, 3, 1]
};
const BRANCH: MoleculeSpec = {
	els: ['C', 'C', 'C', 'C'],
	xy: [0, 0, -52, 30, 52, 30, 0, -60],
	bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1]
};
const RING: MoleculeSpec = (() => {
	const xy: number[] = [];
	const bonds: number[] = [];
	for (let i = 0; i < 6; i++) {
		const a = (Math.PI / 3) * i + Math.PI / 6;
		xy.push(Math.round(55 * Math.cos(a) * 10) / 10, Math.round(55 * Math.sin(a) * 10) / 10);
		bonds.push(i, (i + 1) % 6, 1);
	}
	return { els: ['C', 'C', 'C', 'C', 'C', 'C'], xy, bonds };
})();

const lesson: LessonInput = {
	id: 'carbon-compounds',
	title: 'Carbon: the element of life',
	summary:
		'Carbon is only 0.02 % of the Earth’s crust, yet about 18 % of your body. Find out what lets one element build chains, rings and millions of compounds.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['covalent-bonding'],
	metrics: [
		{ key: 'bonds', label: 'Bonds per carbon' },
		{ key: 'carbons', label: 'Carbons in a row' },
		{ key: 'hydrogens', label: 'Hydrogens' }
	],
	goals: [
		{ text: 'Explain why carbon forms four covalent bonds instead of ions', step: 2 },
		{ text: 'Check that carbon makes four bonds in every compound, single or double', step: 3 },
		{
			text: 'See that carbon atoms join into long chains, and find the hydrogens in a chain: $2n + 2$',
			step: 5
		},
		{ text: 'Explain how chains, branches and rings give carbon millions of compounds', step: 6 }
	],
	steps: [
		{
			short: 'Rare, but everywhere',
			chapter: 'problem',
			title: 'Why does life build with carbon?',
			body: [
				'Only about <b>0.02 %</b> of the Earth’s crust is carbon: two parts in every ten thousand. Yet about <b>18 %</b> of your body is carbon.',
				'Sugar, rice, your hair, LPG, petrol, plastic and medicines are all built on carbon. Scientists know of millions of carbon compounds, more than all the other elements put together. What makes carbon so special?'
			],
			callout: {
				kind: 'concept',
				text: 'A carbon compound has carbon atoms in it, nearly always bonded to hydrogen. Chemists call most of them organic compounds.'
			},
			changes: ['+ two bars: carbon in the crust and in your body', '+ the question'],
			metrics: { bonds: '?', carbons: '?', hydrogens: '?' },
			scene: {
				entities: {
					t: text(400, 90, 'How much of it is carbon?', { size: 22 }),
					crust: rect(200, 160, 3, 40, { tone: 'muted', fill: 0.8, width: 1 }),
					body: rect(200, 260, 540, 40, { tone: 'result', fill: 0.6, width: 2 }),
					crustL: text(185, 180, 'Earth’s crust', { size: 18, anchor: 'end' }),
					bodyL: text(185, 280, 'your body', { size: 18, anchor: 'end' }),
					crustP: text(215, 180, '0.02 %', { size: 18, anchor: 'start', tone: 'muted' }),
					bodyP: text(740, 240, 'about 18 %', { size: 18, anchor: 'end', tone: 'result' }),
					q: text(400, 390, 'Rare in rock, yet a big part of every living thing. Why?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Four to share',
			chapter: 'predict',
			title: 'How does carbon get a full outer shell?',
			body: [
				'Carbon has 6 electrons: 2 in the first shell and <b>4</b> in its outer shell. To be stable, like a noble gas, it needs 8 in its outer shell. How does it get them?'
			],
			revealBody: [
				'Carbon <b>shares</b>. It makes four covalent bonds, each a pair of shared electrons. In methane, the gas in biogas and CNG, carbon shares one pair with each of four hydrogen atoms, so it has 8 outer electrons.',
				'Because it always has four bonds to make, chemists say carbon has a <b>valency of 4</b>.'
			],
			changes: ['+ carbon atom, 2, 4', '~ (after you answer) methane: four shared pairs'],
			metrics: { bonds: '?', carbons: 1, hydrogens: '?' },
			predict: {
				question: 'Carbon has 4 outer electrons. How does it get a full shell of 8?',
				choices: [
					{
						text: 'It loses 4 electrons to become $\\ce{C^4+}$',
						hint: 'Pulling off four electrons takes a huge amount of energy: the six protons hold them tightly.'
					},
					{
						text: 'It gains 4 electrons to become $\\ce{C^4-}$',
						hint: 'Six protons can’t hold on to ten electrons. Gaining four costs too much energy too.'
					},
					{ text: 'It shares 4 pairs of electrons in covalent bonds', correct: true },
					{
						text: 'It doesn’t need to: 4 is already enough',
						hint: 'Atoms bond to reach a full outer shell. Four is only half of eight.'
					}
				]
			},
			scene: {
				entities: {
					c: atom(230, 200, [2, 4], { nucleus: 'C', outerTone: 'blue', label: 'carbon: 2, 4' }),
					need: text(230, 340, 'needs 8 in its outer shell', { size: 17, tone: 'muted' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									c: atom(230, 200, [2, 4], {
										nucleus: 'C',
										outerTone: 'blue',
										label: 'carbon: 2, 4'
									}),
									need: text(230, 340, 'needs 8 in its outer shell', { size: 17, tone: 'muted' }),
									ch4: molecule(570, 190, 'methane', {
										mode: 'letters',
										label: 'methane, $\\ce{CH4}$'
									}),
									pairs: text(570, 340, '4 shared pairs → 8 outer electrons', {
										size: 17,
										tone: 'result'
									})
								}
							},
							metrics: { bonds: 4, carbons: 1, hydrogens: 4 }
						}
					: {}
		},
		{
			short: 'Always four',
			chapter: 'explore',
			title: 'Every carbon atom makes four bonds',
			body: [
				'Switch between three carbon compounds and count the bonds on each carbon atom. A double bond is two shared pairs, so it counts as <b>two</b>.',
				'Whatever it is joined to, hydrogen, oxygen or another carbon, every carbon atom ends up with exactly <b>four bonds</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A double bond is not one bond. In carbon dioxide, carbon has only two neighbours but still four bonds: two to each oxygen.'
			},
			changes: [
				'− carbon atom and methane',
				'+ one molecule at a time, with the bonds counted',
				'+ switch: methane, carbon dioxide, ethanol'
			],
			metrics: fourScene('methane').metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				label: 'Compound',
				value: 'methane',
				options: [
					{ value: 'methane', label: 'Methane' },
					{ value: 'carbon-dioxide', label: 'Carbon dioxide' },
					{ value: 'ethanol', label: 'Ethanol' }
				]
			},
			scene: fourScene('methane').scene,
			live: (v) => {
				const k = String(v.mol);
				return fourScene(k === 'carbon-dioxide' || k === 'ethanol' ? k : 'methane');
			}
		},
		{
			short: 'Carbon chains',
			chapter: 'explore',
			title: 'Carbon atoms join into chains',
			body: [
				'Carbon can also bond to <b>other carbon atoms</b>, and the C–C bond is strong. So carbon atoms link up into chains: 2, 3, 6, even thousands long.',
				'Drag the slider to grow the chain. Each carbon still makes four bonds; the spare ones go to hydrogen atoms. This joining of an element to itself in chains is called <b>catenation</b>, and carbon is better at it than any other element.'
			],
			callout: {
				kind: 'tip',
				text: 'These chain compounds are fuels: methane (1 carbon) is in biogas, propane (3) and butane (4) are in LPG. You will name them properly in the next lesson.'
			},
			changes: [
				'~ the molecule becomes a carbon chain',
				'+ slider: number of carbons',
				'+ the formula'
			],
			metrics: chainScene(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Carbons', min: 1, max: 6, step: 1, value: 3 }]
			},
			scene: chainScene(3).scene,
			live: (v) => chainScene(Math.max(1, Math.min(6, Math.round(Number(v.n)))))
		},
		{
			short: 'Count the H',
			chapter: 'derive',
			title: 'A chain of n carbons holds 2n + 2 hydrogens',
			body: [
				'Why does the number of hydrogens follow a pattern? Look at the chain. Every carbon has <b>one H above and one below</b>: that is 2 for each carbon, so $2n$ for $n$ carbons.',
				'The two carbons at the ends each have one more H, because they have only one carbon neighbour. So the total is <b>$2n + 2$</b>. For butane, $n = 4$: $2 \\times 4 + 2 = 10$, so it is $\\ce{C4H10}$.'
			],
			callout: {
				kind: 'insight',
				text: 'Another way to see it: $n$ carbons have $4n$ bonds to make; the $n - 1$ C–C links use up $2(n - 1)$ of them; $4n - 2(n - 1) = 2n + 2$ are left for hydrogen.'
			},
			changes: [
				'~ chain fixed at 4 carbons',
				'~ hydrogens ringed: blue above and below, orange at the ends',
				'+ the counting panel'
			],
			metrics: { bonds: 4, carbons: 4, hydrogens: '2n + 2 = 10' },
			scene: {
				entities: {
					chain4: molecule(310, 140, chainSpec(4), {
						mode: 'letters',
						atomTones: [
							'',
							'',
							'',
							'',
							'blue',
							'blue',
							'blue',
							'blue',
							'blue',
							'blue',
							'blue',
							'blue',
							'accent',
							'accent'
						]
					}),
					work: panel(
						120,
						250,
						560,
						[
							'Above and below each C: 2 × n',
							'One more at each end: + 2',
							'Hydrogens = 2n + 2',
							'n = 4: 2 × 4 + 2 = 10 → $\\ce{C4H10}$'
						],
						{ size: 18, lineH: 30, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Chains, branches, rings',
			chapter: 'insight',
			title: 'Same atoms, different shapes, different compounds',
			body: [
				'Carbon chains don’t have to be straight. They can <b>branch</b>, and they can close up into <b>rings</b>.',
				'Four carbons and ten hydrogens can make a straight chain or a branched one. Both are $\\ce{C4H10}$, but they are <b>two different compounds</b> that boil at different temperatures. Add longer chains, more branches, rings and other atoms such as oxygen and nitrogen, and the number of possible compounds runs into millions.'
			],
			callout: {
				kind: 'concept',
				text: 'Different compounds with the same formula are called isomers. You will meet them properly later in the course.'
			},
			changes: ['− chain and panel', '+ three carbon skeletons: chain, branch, ring'],
			metrics: { bonds: 4, carbons: '4 to 6', hydrogens: '10 to 12' },
			scene: {
				entities: {
					top: text(400, 60, 'carbon skeletons (H atoms not shown)', { size: 18, tone: 'muted' }),
					h1: text(168, 120, 'straight chain', { size: 18 }),
					h2: text(400, 120, 'branched', { size: 18 }),
					h3: text(640, 120, 'ring', { size: 18 }),
					s1: molecule(90, 230, ZIGZAG, { mode: 'letters', label: 'butane, $\\ce{C4H10}$' }),
					s2: molecule(400, 230, BRANCH, {
						mode: 'letters',
						label: 'methylpropane, $\\ce{C4H10}$'
					}),
					s3: molecule(640, 220, RING, { mode: 'letters', label: 'cyclohexane, $\\ce{C6H12}$' }),
					same: text(400, 400, 'Same formula $\\ce{C4H10}$, two shapes: two different compounds', {
						size: 18,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'All around you',
			chapter: 'insight',
			title: 'Carbon compounds in your day',
			body: [
				'Carbon compounds are everywhere: the fuel that cooks your food, the vinegar in pickles, the sugar in a mango, the fertiliser on a farm.',
				'People once believed that carbon compounds could only be made by living things, with a special “life force”. Then, in 1828, Friedrich Wöhler made urea in a laboratory from non-living chemicals.'
			],
			callout: {
				kind: 'warn',
				text: 'Carbon compounds do not have to come from living things. Today chemists make millions of them in laboratories and factories, from medicines to plastics.'
			},
			changes: ['− skeletons', '+ table of six everyday carbon compounds'],
			metrics: { bonds: 4, carbons: '1 to 6', hydrogens: '4 to 12' },
			scene: {
				entities: {
					tab: table(
						40,
						50,
						[
							['compound', 'formula', 'where you meet it'],
							['methane', '$\\ce{CH4}$', 'biogas, CNG'],
							['butane', '$\\ce{C4H10}$', 'LPG cylinders'],
							['ethanol', '$\\ce{C2H5OH}$', 'hand sanitiser'],
							['ethanoic acid', '$\\ce{CH3COOH}$', 'vinegar'],
							['glucose', '$\\ce{C6H12O6}$', 'fruit, energy for your cells'],
							['urea', '$\\ce{CO(NH2)2}$', 'fertiliser']
						],
						{ colW: [200, 200, 320], rowH: 44, size: 17 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Carbon has 4 outer electrons and <b>shares</b> them: it always makes <b>four covalent bonds</b>.</li><li>A double bond counts as two: carbon in $\\ce{CO2}$ still has four bonds.</li><li>Carbon atoms bond to each other in <b>chains</b>, branches and rings (catenation).</li><li>A single-bonded chain of $n$ carbons holds $2n + 2$ hydrogens: $\\ce{C4H10}$.</li><li>Four bonds plus chains give millions of compounds, made by living things and in laboratories.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: hydrocarbons, the compounds of only carbon and hydrogen. You will name the chains and meet alkenes with a double bond.'
			},
			changes: ['− table', '+ atom, chain and ring side by side'],
			metrics: { bonds: 4, carbons: 'chains of any length', hydrogens: '2n + 2' },
			scene: {
				entities: {
					c: atom(140, 200, [2, 4], {
						nucleus: 'C',
						outerTone: 'blue',
						r0: 30,
						gap: 22,
						label: '4 outer electrons'
					}),
					chain3: molecule(340, 200, chainSpec(3), { mode: 'letters', label: '$\\ce{C3H8}$' }),
					ring: molecule(660, 200, RING, { mode: 'letters', label: 'ring' }),
					all: text(400, 390, '4 bonds + chains = millions of compounds', {
						size: 21,
						tone: 'result'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A straight chain of 6 carbon atoms is joined only by single bonds, with hydrogens on every spare bond. How many hydrogen atoms does it have?',
			answer: 14,
			unit: 'atoms',
			explain:
				'A chain of $n$ carbons holds $2n + 2$ hydrogens: $2 \\times 6 + 2 = 14$, so it is $\\ce{C6H14}$.'
		},
		{
			kind: 'choice',
			question: 'Why can carbon form millions of different compounds?',
			choices: [
				{ text: 'It is the most common element in the Earth’s crust' },
				{
					text: 'It makes four bonds and can join to itself in chains, branches and rings',
					correct: true
				},
				{ text: 'It can lose four electrons to form ions' },
				{ text: 'It is only made by living things' }
			],
			explain:
				'Four bonds per atom plus catenation (carbon bonding to carbon) allow endless chains, branches and rings.'
		}
	]
};

export default lesson;
