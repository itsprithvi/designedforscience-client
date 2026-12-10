import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/07-balancing-redox.md
 * Atoms and ions are counters (charges go in the counter's label, since
 * counter text doesn't shrink); electrons are small blue "e" counters.
 *
 * Checks: Cu + 2Ag⁺ → Cu²⁺ + 2Ag (Cu 1, Ag 2; charge +2 = +2).
 * MnO4⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H2O (Mn 1, O 4, H 8; −1 + 8 − 5 = +2).
 * Stage charges (left, right): 1–2: −1, +2; 3: +7, +2; 4: +2, +2.
 * MnO4⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H2O + 5Fe³⁺: −1 + 8 + 10 = 17; 2 + 15 = 17.
 * Mn +7 → +2 (down 5), Fe +2 → +3 (up 1) × 5. Practice: Cr2O7²⁻ + 14H⁺ +
 * 6e⁻ → 2Cr³⁺ + 7H2O (−2 + 14 − 6 = +6); with 6Fe²⁺: 24 = 24.
 */

type Entities = Record<string, Entity>;

const BLUE = { liquid: '#5b9bd5', liquidAlpha: 0.35 };

// ── steps 1 and 8: copper wire in silver nitrate ───────────────────────────
function silverTree(): Entities {
	const out: Entities = {
		bk: glass('beaker', 170, 340, { fill: 0.75, ...BLUE }),
		wire: rect(164, 160, 12, 170, { tone: 'accent', fill: 0.8, width: 1.5 }),
		bkL: text(170, 370, 'copper wire in silver nitrate', { size: 16 })
	};
	[
		[150, 250],
		[192, 270],
		[148, 290],
		[190, 305],
		[152, 318]
	].forEach(([x, y], k) => {
		out[`xt${k}`] = counter(x!, y!, { r: 7, tone: 'muted' });
	});
	return out;
}

// ── steps 2 and 3: the two halves ──────────────────────────────────────────
const el = (x: number, y: number) => counter(x, y, { r: 14, tone: 'blue', text: 'e' });

function halves(after: boolean): Entities {
	return {
		cu: counter(110, 160, { r: 28, tone: 'accent', text: 'Cu', ...(after ? { label: '2+' } : {}) }),
		e1: after ? el(280, 140) : el(160, 140),
		e2: after ? el(280, 180) : el(160, 180),
		a1: segment(195, 160, 245, 160, { arrow: 'end', tone: after ? 'ink' : 'muted' }),
		ag: counter(110, 320, { r: 24, tone: 'muted', text: 'Ag', ...(after ? {} : { label: '+' }) }),
		e3: after ? el(160, 320) : el(280, 320),
		a2: segment(245, 320, 195, 320, { arrow: 'end', tone: after ? 'ink' : 'muted' }),
		info: panel(
			380,
			110,
			390,
			[
				'oxidation: $\\ce{Cu -> Cu^2+ + 2e-}$',
				'reduction: $\\ce{Ag+ + e- -> Ag}$',
				'each half balances atoms and charge'
			],
			{ size: 18, highlight: 2 }
		)
	};
}

function howMany(revealed: boolean): Entities {
	const out: Entities = {
		cu: counter(110, 160, { r: 28, tone: 'accent', text: 'Cu', label: '2+' }),
		e1: el(250, 230),
		e2: el(150, 260),
		ag: counter(110, 340, {
			r: 24,
			tone: 'muted',
			text: 'Ag',
			...(revealed ? {} : { label: '+' })
		}),
		info: panel(
			380,
			110,
			390,
			revealed
				? ['$\\ce{Cu -> Cu^2+ + 2e-}$', '$\\ce{Ag+ + e- -> Ag}$', '× 2: $\\ce{2Ag+ + 2e- -> 2Ag}$']
				: ['$\\ce{Cu -> Cu^2+ + 2e-}$', '$\\ce{Ag+ + e- -> Ag}$', '× ?'],
			{ size: 18, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
	if (revealed) {
		out.ag2 = counter(290, 340, { r: 24, tone: 'muted', text: 'Ag' });
		out.e1 = el(260, 290);
		out.e2 = el(140, 290);
	} else {
		out.q = text(290, 340, '? $\\ce{Ag+}$', { size: 22, tone: 'unknown' });
	}
	return out;
}

// ── step 5: permanganate in four moves ─────────────────────────────────────
const MOVES = [
	'1. balance the Mn',
	'2. add $\\ce{H2O}$ for O',
	'3. add $\\ce{H+}$ for H',
	'4. add $\\ce{e-}$ for charge'
];
const EQS = [
	'$\\ce{MnO4- -> Mn^2+}$',
	'$\\ce{MnO4- -> Mn^2+ + 4H2O}$',
	'$\\ce{MnO4- + 8H+ -> Mn^2+ + 4H2O}$',
	'$\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}$'
];
const CHECKS = ['Mn: 1 = 1', 'O: 4 = 4', 'H: 8 = 8', 'charge: $-1 + 8 - 5 = +2$ ✓'];
const CHARGES = ['−1, +2', '−1, +2', '+7, +2', '+2, +2'];

function moves(v: number) {
	const k = Math.max(1, Math.min(4, Math.round(v)));
	return {
		scene: {
			entities: {
				mv: panel(30, 80, 300, MOVES, { title: 'Moves', size: 17, highlight: k - 1 }),
				eqs: panel(350, 80, 420, EQS.slice(0, k), { size: 17, highlight: k - 1 }),
				chk: text(560, 300, CHECKS[k - 1]!, { size: 18, tone: 'result', w: 400 }),
				note: text(400, 390, '$\\ce{MnO4-}$ is purple; $\\ce{Mn^2+}$ is almost colourless', {
					size: 18,
					tone: 'muted'
				})
			}
		},
		metrics: { lost: '?', gained: k === 4 ? '5 per MnO₄⁻' : '?', charge: CHARGES[k - 1]! }
	};
}

// ── step 6: iron tablets ───────────────────────────────────────────────────
function iron(revealed: boolean): Entities {
	return {
		bur: glass('burette', 150, 250, { h: 210, fill: 0.8, liquid: '#7b2d8e', liquidAlpha: 0.6 }),
		fl: glass('conical', 150, 410, {
			w: 110,
			h: 130,
			fill: 0.4,
			liquid: '#c5e1a5',
			liquidAlpha: 0.5
		}),
		flL: text(215, 385, 'iron(II)', { size: 17, anchor: 'start' }),
		work: panel(
			300,
			80,
			470,
			revealed
				? [
						'$\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}$',
						'× 5: $\\ce{5Fe^2+ -> 5Fe^3+ + 5e-}$',
						'add: $\\ce{MnO4- + 8H+ + 5Fe^2+}$',
						'$\\ce{-> Mn^2+ + 4H2O + 5Fe^3+}$',
						'charge: +17 on each side'
					]
				: [
						'$\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}$',
						'$\\ce{Fe^2+ -> Fe^3+ + e-}$',
						'iron half × ?'
					],
			{ size: 17, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
}

const lesson: LessonInput = {
	id: 'balancing-redox',
	title: 'Balancing redox with half-equations',
	summary:
		'Copper wire in silver nitrate grows silver crystals. Splitting the reaction into an electron-losing half and an electron-gaining half balances even the hardest redox equations.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['oxidation-numbers'],
	metrics: [
		{ key: 'lost', label: 'Electrons lost' },
		{ key: 'gained', label: 'Electrons gained' },
		{ key: 'charge', label: 'Charge (left, right)' }
	],
	goals: [
		{ text: 'Write oxidation and reduction half-equations with electrons', step: 2 },
		{ text: 'Combine half-equations so electrons lost equal electrons gained', step: 4 },
		{ text: 'Balance a half-equation in acid with water, H⁺ and electrons', step: 5 },
		{ text: 'Check a redox equation with charges and oxidation numbers', step: 7 }
	],
	steps: [
		{
			short: 'A silver tree',
			chapter: 'problem',
			title: 'Atoms balance. Why is the equation still wrong?',
			body: [
				'Hang a copper wire in silver nitrate solution. Over an hour, shiny silver crystals grow on the wire and the solution turns blue as copper ions form.',
				'Write $\\ce{Cu + Ag+ -> Cu^2+ + Ag}$ and count. The atoms balance, but the charges don’t: +1 on the left, +2 on the right. What’s missing?'
			],
			callout: {
				kind: 'tip',
				text: 'Wear gloves and goggles: silver nitrate stains skin. A short piece of wire and a few cm³ of solution are enough.'
			},
			changes: [
				'+ copper wire in silver nitrate',
				'+ the unbalanced equation',
				'+ atom and charge counts'
			],
			metrics: { lost: '?', gained: '?', charge: '+1, +2' },
			scene: {
				entities: {
					...silverTree(),
					eq: text(540, 120, '$\\ce{Cu + Ag+ -> Cu^2+ + Ag}$', { size: 28 }),
					atoms: text(540, 200, 'atoms: Cu 1 = 1, Ag 1 = 1 ✓', { size: 20 }),
					chg: text(540, 245, 'charge: +1 on the left, +2 on the right ✗', {
						size: 20,
						tone: 'error'
					}),
					q: text(540, 330, 'silver ions per copper atom: ?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Two halves',
			chapter: 'explore',
			title: 'Split it into a losing half and a gaining half',
			body: [
				'Split the reaction into two <b>half-equations</b>, one for each element that changes. Copper atoms lose two electrons each; silver ions gain one each. Flip between before and after.',
				'Each half balances on its own, atoms and charge: in $\\ce{Cu -> Cu^2+ + 2e-}$, $0 = +2 - 2$, and in $\\ce{Ag+ + e- -> Ag}$, $+1 - 1 = 0$.'
			],
			callout: {
				kind: 'concept',
				text: 'The losing half is the oxidation; the gaining half is the reduction. The oxidation numbers agree: Cu goes 0 → +2, Ag goes +1 → 0.'
			},
			changes: ['− the beaker and equation', '+ a copper atom and a silver ion', '+ moment switch'],
			metrics: { lost: '2 per Cu', gained: '1 per Ag⁺', charge: '?' },
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Moment',
				value: 'before',
				options: [
					{ value: 'before', label: 'before' },
					{ value: 'after', label: 'after' }
				]
			},
			scene: { entities: halves(false) },
			live: (v) => ({ scene: { entities: halves(String(v.m) === 'after') } })
		},
		{
			short: 'How many Ag⁺?',
			chapter: 'predict',
			title: 'How many silver ions does one copper atom need?',
			body: [
				'Copper gives away 2 electrons. Each silver ion takes only 1. Electrons can’t pile up in the solution: every one lost must be gained.',
				'How many silver ions does each copper atom reduce?'
			],
			revealBody: [
				'<b>Two.</b> Multiply the silver half-equation by 2 so it takes 2 electrons, the same number copper gives: $\\ce{2Ag+ + 2e- -> 2Ag}$.'
			],
			callout: {
				kind: 'insight',
				text: 'Electrons lost = electrons gained. Multiply each half-equation until the electron numbers match.'
			},
			changes: [
				'~ copper has given its 2 electrons',
				'+ a question about silver ions',
				'~ (after you answer) a second silver ion takes the second electron'
			],
			metrics: { lost: '2', gained: '?', charge: '?' },
			predict: {
				question: 'Silver ions reduced by one copper atom?',
				choices: [
					{
						text: '1',
						hint: 'Then one of copper’s 2 electrons would be left over, with nowhere to go.'
					},
					{ text: '2', correct: true },
					{
						text: '½',
						hint: 'It’s the other way round: one copper gives two electrons, enough for two silver ions.'
					}
				]
			},
			scene: { entities: howMany(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: howMany(true) }, metrics: { lost: '2', gained: '2', charge: '?' } }
					: {}
		},
		{
			short: 'Add the halves',
			chapter: 'derive',
			title: 'Add the halves; the electrons cancel',
			body: [
				'Add the two half-equations. The 2 electrons appear on both sides, so they cancel, like crossing out the same number on both sides of an equation.',
				'The result, $\\ce{Cu + 2Ag+ -> Cu^2+ + 2Ag}$, balances atoms <b>and</b> charge: +2 on each side. That is the test of every redox equation.'
			],
			callout: {
				kind: 'warn',
				text: 'Balancing atoms is not enough. $\\ce{Cu + Ag+ -> Cu^2+ + Ag}$ has the right atoms but makes charge from nowhere. Always check the charge, and never leave electrons in the final equation.'
			},
			changes: ['− the atoms and electrons', '+ the halves added and the electrons cancelled'],
			metrics: { lost: '2', gained: '2', charge: '+2, +2' },
			scene: {
				entities: {
					sum: panel(
						100,
						80,
						600,
						[
							'$\\ce{Cu -> Cu^2+ + 2e-}$',
							'$\\ce{2Ag+ + 2e- -> 2Ag}$',
							'add: $\\ce{Cu + 2Ag+ + 2e- -> Cu^2+ + 2Ag + 2e-}$',
							'cancel $\\ce{2e-}$: $\\ce{Cu + 2Ag+ -> Cu^2+ + 2Ag}$',
							'charge: +2 on the left, +2 on the right ✓'
						],
						{ title: 'Adding half-equations', size: 19, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Permanganate',
			chapter: 'explore',
			title: 'Four moves for a half-equation in acid',
			body: [
				'Purple potassium permanganate turns colourless when it oxidises things: the purple $\\ce{MnO4-}$ ion becomes almost colourless $\\ce{Mn^2+}$. Its oxygen has to go somewhere, so in acid the half-equation needs water and $\\ce{H+}$.',
				'Step through the four moves. Each one fixes one thing, and electrons go in last, to fix the charge.'
			],
			callout: {
				kind: 'tip',
				text: 'The number of electrons matches the change in oxidation number: Mn goes from +7 to +2, so 5 electrons.'
			},
			changes: ['− the copper and silver working', '+ the four moves', '+ move slider'],
			metrics: moves(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Move', min: 1, max: 4, step: 1, value: 1 }]
			},
			scene: moves(1).scene,
			live: (v) => moves(Number(v.k))
		},
		{
			short: 'Iron tablets',
			chapter: 'technique',
			title: 'How many iron(II) ions per permanganate?',
			body: [
				'Iron tablets contain iron(II) ions, $\\ce{Fe^2+}$. To check how much, a chemist adds permanganate from a burette: each $\\ce{Fe^2+}$ gives one electron and becomes $\\ce{Fe^3+}$.',
				'Each $\\ce{MnO4-}$ takes 5 electrons. How many $\\ce{Fe^2+}$ ions does one $\\ce{MnO4-}$ oxidise?'
			],
			revealBody: [
				'<b>Five.</b> Multiply the iron half by 5 to give 5 electrons, add, and cancel: $\\ce{MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 4H2O + 5Fe^3+}$.',
				'Check the charge: $-1 + 8 + 10 = +17$ on the left, $+2 + 15 = +17$ on the right.'
			],
			callout: {
				kind: 'tip',
				text: 'The purple colour vanishes as long as iron(II) is left. The first drop that stays pink shows every $\\ce{Fe^2+}$ has reacted, so permanganate is its own indicator.'
			},
			changes: [
				'− the four moves',
				'+ a burette over a flask of iron(II)',
				'+ the two half-equations',
				'~ (after you answer) the full equation'
			],
			metrics: { lost: '1 per Fe²⁺', gained: '5 per MnO₄⁻', charge: '?' },
			interact: {
				kind: 'input',
				prompt: 'Fe²⁺ ions per MnO₄⁻ = ?',
				answer: 5,
				tolerance: 0,
				hints: [
					{ values: [1], text: 'Each Fe²⁺ gives only 1 electron, but MnO₄⁻ needs 5.' },
					{
						values: [8],
						text: '8 is the number of H⁺. Count electrons instead: 5 needed, 1 from each Fe²⁺.'
					}
				],
				otherHint: 'MnO₄⁻ takes 5 electrons; each Fe²⁺ gives 1.'
			},
			scene: { entities: iron(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: iron(true) },
							metrics: { lost: '1 per Fe²⁺', gained: '5 per MnO₄⁻', charge: '+17, +17' }
						}
					: {}
		},
		{
			short: 'Check by numbers',
			chapter: 'insight',
			title: 'Oxidation numbers give the same answer',
			body: [
				'Check the answer a second way. Manganese falls from +7 to +2, down 5. Each iron rises from +2 to +3, up 1. So 5 irons are needed to balance one manganese.',
				'The total rise in oxidation number always equals the total fall, because both count the same electrons.'
			],
			callout: {
				kind: 'concept',
				text: 'Half-equations show where the electrons go; oxidation numbers count them. Use whichever is quicker, and the other to check.'
			},
			changes: ['− the burette and flask', '+ oxidation-number table'],
			metrics: { lost: '5', gained: '5', charge: '+17, +17' },
			scene: {
				entities: {
					eq: text(400, 70, '$\\ce{MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 4H2O + 5Fe^3+}$', {
						size: 22
					}),
					tbl: table(
						120,
						130,
						[
							['atom', 'before', 'after', 'change', 'in all'],
							['Mn', '+7', '+2', 'down 5', '1 × 5 = 5'],
							['Fe', '+2', '+3', 'up 1', '5 × 1 = 5']
						],
						{ colW: [90, 100, 100, 120, 150], rowH: 46, size: 18 }
					),
					sum: text(400, 330, 'total rise = total fall: 5 = 5', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Split a redox reaction into an <b>oxidation half-equation</b> (electrons on the right) and a <b>reduction half-equation</b> (electrons on the left).</li><li>In acid, balance O with $\\ce{H2O}$, then H with $\\ce{H+}$, then charge with electrons.</li><li>Multiply the halves so <b>electrons lost = electrons gained</b>, add them and cancel the electrons.</li><li>A balanced redox equation balances atoms <b>and</b> charge.</li><li>Total rise in oxidation number = total fall.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: keep the two halves in separate beakers, and the electrons flow through a wire as electricity.'
			},
			changes: ['− the table', '+ the silver tree', '+ recap card'],
			metrics: { lost: '2', gained: '2', charge: '+2, +2' },
			scene: {
				entities: {
					...silverTree(),
					rules: panel(
						340,
						80,
						430,
						[
							'split into oxidation and reduction',
							'in acid: O with $\\ce{H2O}$, H with $\\ce{H+}$',
							'electrons last, for the charge',
							'multiply: electrons lost = gained',
							'add, cancel electrons, check charge'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Zinc reacts with silver ions. Which equation is balanced for both atoms and charge?',
			choices: [
				{ text: '$\\ce{Zn + Ag+ -> Zn^2+ + Ag}$' },
				{ text: '$\\ce{Zn + 2Ag+ -> Zn^2+ + Ag}$' },
				{ text: '$\\ce{Zn + 2Ag+ -> Zn^2+ + 2Ag}$', correct: true },
				{ text: '$\\ce{Zn + Ag+ -> Zn+ + Ag}$' }
			],
			explain:
				'Each zinc atom loses 2 electrons and each silver ion takes 1, so 2 silver ions are needed. Charge: +2 on each side.'
		},
		{
			kind: 'number',
			question:
				'Dichromate is reduced in acid: $\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$. How many $\\ce{Fe^2+}$ ions does one $\\ce{Cr2O7^2-}$ oxidise to $\\ce{Fe^3+}$?',
			answer: 6,
			unit: 'ions',
			explain:
				'Dichromate takes 6 electrons and each $\\ce{Fe^2+}$ gives 1, so 6 iron(II) ions are needed.'
		},
		{
			kind: 'choice',
			question:
				'Balancing a half-equation in acid, you have just balanced the O atoms with $\\ce{H2O}$. What comes next?',
			choices: [
				{ text: 'add electrons to balance the charge' },
				{ text: 'add $\\ce{H+}$ to balance the H atoms', correct: true },
				{ text: 'add $\\ce{OH-}$ to balance the H atoms' },
				{ text: 'cancel the water from both sides' }
			],
			explain:
				'Water brings in hydrogen, so balance H with $\\ce{H+}$ next. Electrons go in last, to fix the charge.'
		}
	]
};

export default lesson;
