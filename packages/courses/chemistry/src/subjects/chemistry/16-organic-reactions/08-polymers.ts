import type { Entity } from '@dfs/engine';
import { molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { card, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-organic-reactions/08-polymers.md
 * Three ethenes are ONE molecule entity (6 C, 12 H in the same order), so in
 * step 2 the atoms slide into a chain while the C=C orders tween 2 → 1 and
 * the joining bonds 0 → 1. Repeat units carry their outward bonds to atoms
 * with blank labels. Condensation chains are `card` blocks with link text.
 *
 * Numbers: repeat-unit Mr C₂H₄ 28.0, C₃H₆ 42.0, C₂H₃Cl 62.5, C₂F₄ 100.0;
 * PET C₁₀H₈O₄ 192.0; nylon-6,6 C₁₂H₂₂N₂O₂ 226.0; 2 H₂O lost per unit.
 */

type Entities = Record<string, Entity>;

// ── Three ethenes → a chain ────────────────────────────────────────────────
function ethenes(joined: boolean, s = 1): MoleculeSpec {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	const cPos: number[] = [];
	for (let i = 0; i < 6; i++) {
		const k = Math.floor(i / 2);
		const ck = (k - 1) * 130;
		cPos.push(joined ? (i - 2.5) * 55 : ck + (i % 2 ? 24 : -24));
		els.push('C');
		xy.push(cPos[i]! * s, 0);
	}
	for (let i = 0; i < 6; i++) {
		const k = Math.floor(i / 2);
		const ck = (k - 1) * 130;
		const hx = joined ? cPos[i]! : ck + (i % 2 ? 44 : -44);
		const hy = joined ? 40 : 35;
		els.push('H', 'H');
		xy.push(hx * s, -hy * s, hx * s, hy * s);
	}
	for (let k = 0; k < 3; k++) bonds.push(2 * k, 2 * k + 1, joined ? 1 : 2);
	for (let k = 0; k < 2; k++) bonds.push(2 * k + 1, 2 * k + 2, joined ? 1 : 0);
	for (let i = 0; i < 6; i++) bonds.push(i, 6 + 2 * i, 1, i, 7 + 2 * i, 1);
	return { els, xy, bonds };
}

const chainMol = (cx: number, cy: number, joined: boolean, s = 1) =>
	molecule(cx, cy, ethenes(joined, s), { mode: 'letters' });

// ── Monomers and repeat units ──────────────────────────────────────────────
const MONOMERS = {
	ethene: {
		g: ['H', 'H', 'H', 'H'],
		f: '$\\ce{CH2=CH2}$',
		poly: 'poly(ethene)',
		mr: '28.0',
		use: 'carry bags, milk pouches'
	},
	propene: {
		g: ['H', 'H', 'H', 'CH₃'],
		f: '$\\ce{CH2=CHCH3}$',
		poly: 'poly(propene)',
		mr: '42.0',
		use: 'ropes, buckets, food boxes'
	},
	chloroethene: {
		g: ['H', 'H', 'H', 'Cl'],
		f: '$\\ce{CH2=CHCl}$',
		poly: 'PVC',
		mr: '62.5',
		use: 'water pipes, cable covers'
	},
	tetrafluoroethene: {
		g: ['F', 'F', 'F', 'F'],
		f: '$\\ce{CF2=CF2}$',
		poly: 'PTFE',
		mr: '100.0',
		use: 'non-stick coating on a tawa'
	}
} as const;
type Mono = keyof typeof MONOMERS;

const elOf = (g: string) => (g === 'CH₃' ? 'C' : g);

function monomerScene(name: Mono) {
	const m = MONOMERS[name];
	const g = [...m.g];
	// Groups: C1 up-left, C1 down-left, C2 up-right, C2 down-right.
	const far = (i: number) => (g[i] === 'CH₃' ? 1.25 : 1);
	const mono: MoleculeSpec = {
		els: ['C', 'C', ...g.map(elOf)],
		xy: [
			-30,
			0,
			30,
			0,
			-60 * far(0),
			-45 * far(0),
			-60 * far(1),
			45 * far(1),
			60 * far(2),
			-45 * far(2),
			60 * far(3),
			45 * far(3)
		],
		bonds: [0, 1, 2, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1]
	};
	const unit: MoleculeSpec = {
		els: ['C', 'C', ...g.map(elOf), 'C', 'C'],
		xy: [-30, 0, 30, 0, -30, -55, -30, 55, 30, -55, 30, 55 * far(3), -78, 0, 78, 0],
		bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1, 0, 6, 1, 1, 7, 1]
	};
	return {
		scene: {
			entities: {
				[`mono-${name}`]: molecule(170, 200, mono, {
					mode: 'letters',
					atomLabels: ['C', 'C', ...g]
				}),
				monoL: text(170, 285, name, { size: 17 }),
				join: segment(270, 200, 360, 200, { width: 2.5, arrow: 'end' }),
				joinL: text(315, 178, 'many join', { size: 15, tone: 'muted' }),
				[`unit-${name}`]: molecule(530, 200, unit, {
					mode: 'letters',
					atomLabels: ['C', 'C', ...g, '', '']
				}),
				brL: polygon([464, 140, 452, 140, 452, 260, 464, 260], { open: true, width: 2.5 }),
				brR: polygon([596, 140, 608, 140, 608, 260, 596, 260], { open: true, width: 2.5 }),
				brN: text(620, 268, 'n', { size: 18 }),
				unitL: text(530, 300, m.poly, { size: 17, tone: 'result' }),
				data: panel(
					120,
					325,
					560,
					[`monomer ${m.f}, repeat unit Mr ${m.mr}`, `used for: ${m.use}`],
					{ size: 18 }
				)
			}
		},
		metrics: { type: 'addition', unit: m.mr, lost: 'nothing' }
	};
}

// ── Step 4 ─────────────────────────────────────────────────────────────────
function needScene(revealed: boolean): Entities {
	return {
		ester: text(400, 110, '$\\ce{CH3COOH + C2H5OH -> CH3COOC2H5 + H2O}$', { size: 20 }),
		esterL: text(400, 150, 'one group each: it stops after one link', { size: 16, tone: 'muted' }),
		acidPart: text(400, 230, revealed ? 'acid part: HOOC —— COOH' : 'acid part: ? —— COOH', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		}),
		alcPart: text(400, 290, revealed ? 'alcohol part: HO —— OH' : 'alcohol part: HO —— ?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		}),
		...(revealed
			? {
					grow: text(400, 350, 'a group at each end: the chain keeps growing', {
						size: 17,
						tone: 'result'
					})
				}
			: {})
	};
}

// ── Steps 5–6: condensation chains ─────────────────────────────────────────
const CHAINS = {
	ester: {
		a: '$\\ce{HOOC-C6H4-COOH}$',
		b: '$\\ce{HO-CH2CH2-OH}$',
		ca: 'C₆H₄',
		cb: 'CH₂CH₂',
		link: '$\\ce{-CO-O-}$',
		lines: [
			'link: ester –COO–, one $\\ce{H2O}$ lost per link',
			'repeat unit $\\ce{C10H8O4}$: Mr 192.0',
			'PET: drink bottles and polyester cloth'
		],
		mr: '192.0'
	},
	amide: {
		a: '$\\ce{HOOC-(CH2)4-COOH}$',
		b: '$\\ce{H2N-(CH2)6-NH2}$',
		ca: '(CH₂)₄',
		cb: '(CH₂)₆',
		link: '$\\ce{-CO-NH-}$',
		lines: [
			'link: amide –CONH–, one $\\ce{H2O}$ lost per link',
			'repeat unit $\\ce{C12H22N2O2}$: Mr 226.0',
			'nylon-6,6: ropes, fishing nets, clothes'
		],
		mr: '226.0'
	}
} as const;
type Kind = keyof typeof CHAINS;

function chainScene(kind: Kind) {
	const c = CHAINS[kind];
	const ents: Entities = {
		monA: text(230, 90, c.a, { size: 19 }),
		monPlus: text(400, 90, '+', { size: 24 }),
		monB: text(570, 90, c.b, { size: 19 }),
		dotsL: text(30, 190, '…', { size: 20 }),
		dotsR: text(770, 190, '…', { size: 20 })
	};
	[100, 300, 500, 700].forEach((x, i) => {
		ents[`blk${i}`] = card(x, 190, i % 2 ? c.cb : c.ca, {
			w: 100,
			h: 50,
			size: 17,
			tone: i % 2 ? 'teal' : 'blue'
		});
	});
	[200, 400, 600].forEach((x, i) => {
		ents[`lnk${i}`] = text(x, 190, c.link, { size: 15, tone: 'accent' });
		ents[`wat${i}`] = text(x, 250, '+ $\\ce{H2O}$', { size: 15, tone: 'muted' });
	});
	ents.data = panel(120, 290, 560, [...c.lines], { size: 17, highlight: 2 });
	return {
		scene: { entities: ents },
		metrics: { type: 'condensation', unit: c.mr, lost: 'H₂O' }
	};
}

// ── Step 7 ─────────────────────────────────────────────────────────────────
function afterScene(): Entities {
	return {
		add: panel(
			40,
			90,
			350,
			[
				'only C–C and C–H bonds',
				'nothing for water or microbes',
				'last for hundreds of years',
				'reuse, or melt and recycle'
			],
			{ title: 'Addition polymers', size: 17 }
		),
		cond: panel(
			410,
			90,
			350,
			[
				'ester or amide links',
				'hydrolysis splits the links',
				'PET can go back to monomers',
				'PLA, from lactic acid, composts'
			],
			{ title: 'Condensation polymers', size: 17, highlight: 3 }
		),
		addB: text(215, 330, '$\\ce{-CH2-CH2-CH2-CH2-}$', { size: 18 }),
		condB: text(585, 330, 'ester link + $\\ce{H2O}$ → acid + alcohol', { size: 16 })
	};
}

const RECAP_RULES = [
	'Addition: C=C opens',
	'Unit = monomer’s atoms',
	'Condensation: 2-ended monomers',
	'One H₂O lost per link',
	'Ester link: PET; amide: nylon',
	'Hydrolysis splits condensation'
];

const lesson: LessonInput = {
	id: 'polymers',
	title: 'Polymers: addition and condensation',
	summary:
		'A carry bag is made from nothing but ethene, a gas. Polyester shirts and nylon ropes are made a different way. Two ways of joining small molecules into giant chains.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['alkenes-and-addition', 'esters', 'amines-and-amides'],
	metrics: [
		{ key: 'type', label: 'Polymer type' },
		{ key: 'unit', label: 'Repeat unit Mr' },
		{ key: 'lost', label: 'Lost per link' }
	],
	goals: [
		{ text: 'Show how ethene molecules join by opening their C=C bonds', step: 2 },
		{ text: 'Draw the repeat unit of an addition polymer from its monomer', step: 3 },
		{
			text: 'Explain why condensation polymers need a reactive group at each end of the monomer',
			step: 4
		},
		{
			text: 'Draw the ester link in a polyester and the amide link in a polyamide, and the water lost',
			step: 6
		},
		{
			text: 'Explain why addition polymers last and condensation polymers can be hydrolysed',
			step: 7
		}
	],
	steps: [
		{
			short: 'A gas becomes a bag',
			chapter: 'problem',
			title: 'How does a gas become a carry bag?',
			body: [
				'Ethene, $\\ce{C2H4}$, is a gas: it boils at −104 °C. Yet a thin carry bag or a milk pouch is made from <b>poly(ethene)</b>, also called polythene, which is a tough solid.',
				'Nothing else goes into it: poly(ethene) is made from ethene alone. <b>How do small gas molecules turn into a solid you can stretch?</b>'
			],
			callout: {
				kind: 'concept',
				text: '“Poly” means “many”. A polymer is one giant molecule made by joining many small molecules, called monomers.'
			},
			changes: ['+ three ethene molecules', '+ a carry bag', '+ the puzzle'],
			metrics: { type: '?', unit: '?', lost: '?' },
			scene: {
				entities: {
					chain: chainMol(400, 150, false),
					bag: polygon(
						[
							80, 260, 110, 260, 110, 240, 125, 240, 125, 260, 175, 260, 175, 240, 190, 240, 190,
							260, 220, 260, 220, 400, 80, 400
						],
						{ tone: 'blue', fill: 0.2 }
					),
					f1: text(470, 260, 'ethene: a gas, boils at −104 °C', { size: 17 }),
					f2: text(470, 300, 'poly(ethene): a tough solid', { size: 17 }),
					f3: text(470, 340, 'made from ethene alone', { size: 17, tone: 'result' }),
					q: text(700, 300, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Opening the C=C',
			chapter: 'derive',
			title: 'Addition polymerisation: the double bonds open',
			body: [
				'With a catalyst, or heat and high pressure, one bond of each C=C breaks. Each carbon uses the freed electron to bond to a carbon of the next molecule. Thousands of ethene molecules join into one long chain: <b>addition polymerisation</b>.',
				'Nothing is lost, so the <b>repeat unit</b>, $\\ce{-CH2-CH2-}$, has the same atoms as ethene and Mr 28.0. A typical chain in a bag has about 10,000 units, Mr about 280,000. Long chains tangle and attract each other all along their length, so the polymer is a solid.'
			],
			callout: {
				kind: 'warn',
				text: 'Poly(ethene) has no C=C bonds left, even though its name says “ethene”. Every double bond opened to make the chain, so it behaves like a very long alkane.'
			},
			changes: [
				'− the bag and text',
				'~ the ethenes join into a chain',
				'+ the repeat unit',
				'+ the equation'
			],
			metrics: { type: 'addition', unit: '28.0', lost: 'nothing' },
			scene: {
				entities: {
					chain: chainMol(400, 150, true),
					endL: segment(250, 150, 205, 150, { width: 2.4, dashed: true }),
					endR: segment(550, 150, 595, 150, { width: 2.4, dashed: true }),
					unitBox: rect(345, 98, 110, 104, { tone: 'accent', dashed: true, fill: 0 }),
					unitL: text(400, 225, 'repeat unit', { size: 16, tone: 'accent' }),
					eq: text(400, 290, '$n\\,\\ce{CH2=CH2} \\rightarrow \\left[\\ce{-CH2-CH2-}\\right]_n$', {
						size: 22
					}),
					same: text(400, 340, 'no atoms lost: unit Mr = 28.0', { size: 17 }),
					long: text(400, 375, 'a bag chain: about 10,000 units', { size: 17, tone: 'muted' })
				}
			}
		},
		{
			short: 'Other monomers',
			chapter: 'explore',
			title: 'Change the monomer, change the plastic',
			body: [
				'Switch between the monomers. Each has a C=C with different groups on it. When the double bonds open, the groups stay where they were, now hanging off the chain.',
				'To draw the repeat unit, write the two carbons with a single bond between them, keep their groups above and below, and add a bond out of each side inside brackets, with <b>n</b> for the number of units. The repeat unit has the same formula and Mr as the monomer.'
			],
			callout: {
				kind: 'tip',
				text: 'PVC is poly(chloroethene) and PTFE is poly(tetrafluoroethene). The names say which monomer each was made from.'
			},
			changes: ['− the ethene chain', '+ a monomer you can switch', '+ its repeat unit and uses'],
			metrics: monomerScene('propene').metrics,
			interact: {
				kind: 'toggle',
				key: 'mono',
				label: 'Monomer',
				value: 'propene',
				options: [
					{ value: 'ethene', label: 'ethene' },
					{ value: 'propene', label: 'propene' },
					{ value: 'chloroethene', label: 'chloroethene' },
					{ value: 'tetrafluoroethene', label: 'tetrafluoroethene' }
				]
			},
			scene: monomerScene('propene').scene,
			live: (v) => monomerScene(String(v.mono) as Mono)
		},
		{
			short: 'Without a C=C?',
			chapter: 'predict',
			title: 'What does a monomer need to make a chain by condensation?',
			body: [
				'Polyester has no C=C to open. It is made with the reaction from the esters lesson: acid + alcohol → ester + water. But ethanoic acid and ethanol join only once, and then they stop.',
				'What must the acid and alcohol molecules have to keep joining into a long chain?'
			],
			revealBody: [
				'<b>A reacting group at each end.</b> An acid with a –COOH at both ends and an alcohol with an –OH at both ends can join on both sides, again and again. Each new link gives off one molecule of water.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every polymer comes from a C=C. Condensation polymers come from monomers with two reacting groups, and a small molecule, usually water, is lost at each link.'
			},
			changes: [
				'− the monomer switch',
				'+ the ester reaction',
				'+ two monomers with a ? at one end',
				'~ (after you answer) the missing groups'
			],
			metrics: { type: '?', unit: '?', lost: '?' },
			predict: {
				question: 'To make a long chain, each monomer needs…',
				choices: [
					{
						text: 'a C=C double bond',
						hint: 'That is the addition way. Esters form without any C=C: think about what the acid and alcohol groups do.'
					},
					{
						text: 'one reacting group, like ethanol',
						hint: 'With one group, ethanoic acid and ethanol make ethyl ethanoate and stop. Nothing is left to join the next molecule.'
					},
					{ text: 'a reacting group at each end', correct: true }
				]
			},
			scene: { entities: needScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: needScene(true) },
							metrics: { type: 'condensation', unit: '?', lost: 'H₂O' }
						}
					: {}
		},
		{
			short: 'Polyester',
			chapter: 'derive',
			title: 'Condensation polymerisation: ester links',
			body: [
				'Benzene-1,4-dicarboxylic acid has a –COOH at each end; ethane-1,2-diol has an –OH at each end. Every –COOH joins an –OH to make an <b>ester link</b>, and a water molecule leaves each time.',
				'The chain grows from both ends until it is thousands of units long: <b>condensation polymerisation</b>. One repeat unit holds one of each monomer and two links, so two $\\ce{H2O}$ are lost per unit. This polyester is PET.'
			],
			callout: {
				kind: 'insight',
				text: 'A plastic drink bottle and a polyester kurta can be the same polymer, PET. Melted and pushed through tiny holes, it becomes fibres for cloth.'
			},
			changes: [
				'− the ester reaction',
				'+ two monomers',
				'+ a chain of ester links',
				'+ water lost and the PET panel'
			],
			metrics: chainScene('ester').metrics,
			scene: chainScene('ester').scene
		},
		{
			short: 'Ester or amide',
			chapter: 'explore',
			title: 'Polyesters and polyamides',
			body: [
				'Switch to the polyamide. Hexanedioic acid has a –COOH at each end and hexane-1,6-diamine an –NH₂ at each end. Each acid group joins an amine group to make an <b>amide link</b>, as in the amines lesson, and water leaves.',
				'This polymer is <b>nylon-6,6</b>: each monomer has six carbons. Proteins are polyamides too, made by joining amino acids, and their amide links are called peptide links.'
			],
			callout: {
				kind: 'tip',
				text: 'To find the monomers of a condensation polymer, cut each link and add back the water: H to the N or O, and OH to the C=O.'
			},
			changes: ['~ the monomers, cards, links and panel switch between polyester and polyamide'],
			metrics: chainScene('amide').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Polymer',
				value: 'amide',
				options: [
					{ value: 'ester', label: 'polyester' },
					{ value: 'amide', label: 'polyamide' }
				]
			},
			scene: chainScene('amide').scene,
			live: (v) => chainScene(String(v.kind) as Kind)
		},
		{
			short: 'What happens after?',
			chapter: 'insight',
			title: 'Why some plastics last for centuries',
			body: [
				'A poly(ethene) chain is a giant alkane, with only C–C and C–H bonds. Water, acids and microbes can hardly attack them, so a bag thrown away can last for hundreds of years. That is why reuse and recycling matter.',
				'Condensation polymers have ester or amide links. <b>Hydrolysis</b>, the reverse of the condensation, can split them: PET can be broken back into its monomers and made again. PLA, a polyester made from lactic acid, can be composted.'
			],
			callout: {
				kind: 'warn',
				text: 'Plastics don’t all break down in the end. Addition polymers have no weak links for microbes to attack, and even PLA needs the heat of an industrial compost heap.'
			},
			changes: [
				'− the chain and its panel',
				'+ addition and condensation polymers compared',
				'+ the bonds that matter'
			],
			metrics: { type: 'both', unit: '28.0 to 226.0', lost: 'nothing or H₂O' },
			scene: { entities: afterScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Addition polymers</b> form when C=C bonds open and monomers join; nothing is lost, so the repeat unit has the monomer’s formula.</li><li>Draw the repeat unit: two carbons, a single bond, the groups kept, bonds out of brackets, n.</li><li>Poly(ethene), poly(propene), PVC and PTFE are addition polymers with no C=C left.</li><li><b>Condensation polymers</b> need monomers with a reacting group at each end; water is lost at each link.</li><li>Polyesters (PET) have ester links; polyamides (nylon, proteins) have amide links.</li><li>Addition polymers last for centuries; condensation polymers can be hydrolysed.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: planning a synthesis, where you chain several reactions together to make a molecule you want.'
			},
			changes: ['− the comparison', '+ the chain, small', '+ recap card'],
			metrics: {
				type: 'addition or condensation',
				unit: 'monomer, or monomers − water',
				lost: 'nothing or H₂O'
			},
			scene: {
				entities: {
					chain: chainMol(210, 150, true, 0.75),
					recA: text(210, 230, 'addition: nothing lost', { size: 17 }),
					recC: text(210, 300, 'condensation: $\\ce{H2O}$ lost at each link', { size: 16 }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the repeat unit of poly(propene), made from propene, $\\ce{CH2=CHCH3}$?',
			choices: [
				{ text: '$\\ce{-CH2-CH2-CH2-}$' },
				{ text: '$\\ce{-CH=CH(CH3)-}$' },
				{ text: '$\\ce{-CH2-CH(CH3)-}$', correct: true },
				{ text: '$\\ce{-CH2-CH3-}$' }
			],
			explain:
				'The C=C opens into a single bond and the $\\ce{CH3}$ group stays hanging off the chain; the repeat unit has the same atoms as propene.'
		},
		{
			kind: 'number',
			question:
				'A PTFE chain has Mr 500,000. Its repeat unit, $\\ce{-CF2-CF2-}$, has Mr 100.0. How many repeat units are in the chain?',
			answer: 5000,
			unit: 'units',
			explain: '$500{,}000 \\div 100 = 5000$ repeat units.'
		},
		{
			kind: 'choice',
			question: 'Which pair of monomers can make a condensation polymer?',
			choices: [
				{ text: 'ethanoic acid and ethanol' },
				{ text: 'ethene and propene' },
				{ text: 'ethanol and ethane-1,2-diol' },
				{ text: 'hexanedioic acid and ethane-1,2-diol', correct: true }
			],
			explain:
				'Each needs a reacting group at both ends: two –COOH and two –OH keep making ester links. Ethanoic acid and ethanol join only once.'
		}
	]
};

export default lesson;
