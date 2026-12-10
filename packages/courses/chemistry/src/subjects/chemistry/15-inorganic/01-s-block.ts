import type { Entity } from '@dfs/engine';
import { atom, glass, periodicTable } from '@dfs/kit-chem-2d';
import { chart, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-inorganic/01-s-block.md
 * Ionisation energies (NIST, kJ/mol): 1st Li 520, Na 496, K 419, Rb 403, Cs 376;
 * Be 899, Mg 738, Ca 590, Sr 549, Ba 503. 2nd: Mg 1451, Ca 1145, Na 4562.
 * Mg²⁺: 738 + 1451 = 2189. Metallic radii (pm): Li 152, Na 186, K 227, Rb 248,
 * Cs 265; Be 112, Mg 160, Ca 197, Sr 215, Ba 222 (drawn at 0.3 × pm).
 */

type Entities = Record<string, Entity>;

interface El {
	sym: string;
	name: string;
	ie1: number;
	r: number;
}

const G1: El[] = [
	{ sym: 'Li', name: 'lithium', ie1: 520, r: 152 },
	{ sym: 'Na', name: 'sodium', ie1: 496, r: 186 },
	{ sym: 'K', name: 'potassium', ie1: 419, r: 227 },
	{ sym: 'Rb', name: 'rubidium', ie1: 403, r: 248 },
	{ sym: 'Cs', name: 'caesium', ie1: 376, r: 265 }
];
const G2: El[] = [
	{ sym: 'Be', name: 'beryllium', ie1: 899, r: 112 },
	{ sym: 'Mg', name: 'magnesium', ie1: 738, r: 160 },
	{ sym: 'Ca', name: 'calcium', ie1: 590, r: 197 },
	{ sym: 'Sr', name: 'strontium', ie1: 549, r: 215 },
	{ sym: 'Ba', name: 'barium', ie1: 503, r: 222 }
];

const S_BLOCK = ['Li', 'Na', 'K', 'Rb', 'Cs', 'Fr', 'Be', 'Mg', 'Ca', 'Sr', 'Ba', 'Ra'];

// ── Step 1 ─────────────────────────────────────────────────────────────────
function problemScene(): Entities {
	return {
		jar: glass('jar', 110, 360, {
			w: 110,
			h: 170,
			fill: 0.75,
			liquid: '#e8c35a',
			liquidAlpha: 0.4,
			label: 'sodium: kept under oil'
		}),
		lump: rect(88, 318, 44, 30, { tone: 'muted', fill: 0.6 }),
		ribbon: polygon([290, 300, 310, 260, 330, 320, 350, 260, 370, 320, 390, 260, 410, 300], {
			tone: 'muted',
			open: true,
			width: 4,
			fill: 0
		}),
		ribbonL: text(350, 395, 'magnesium: kept in air', { size: 16 }),
		pt: periodicTable(490, 90, {
			layout: 'main',
			periods: 3,
			cell: 34,
			show: 'symbol',
			colorBy: 'none',
			highlight: ['Na', 'Mg'],
			fadeOthers: true
		}),
		nb: text(626, 240, 'next-door neighbours', { size: 17, tone: 'muted' }),
		q: text(626, 320, '?', { size: 56, tone: 'unknown' })
	};
}

// ── Step 2 ─────────────────────────────────────────────────────────────────
function blockScene(): Entities {
	return {
		pt: periodicTable(40, 50, {
			layout: 'full',
			periods: 7,
			cell: 32,
			cellH: 28,
			show: 'symbol',
			colorBy: 'block',
			groupLabels: true,
			highlight: S_BLOCK,
			fadeOthers: true
		}),
		outer: panel(
			40,
			290,
			400,
			[
				'group 1: outer $ns^1$, e.g. Na $[\\ce{Ne}]\\,3s^1$',
				'group 2: outer $ns^2$, e.g. Mg $[\\ce{Ne}]\\,3s^2$',
				'the last electron goes into an s orbital'
			],
			{ size: 17 }
		),
		sb: text(610, 310, 's-block = groups 1 and 2', { size: 19 }),
		g1: text(610, 350, 'group 1: alkali metals', { size: 16, tone: 'muted' }),
		g2: text(610, 378, 'group 2: alkaline earth metals', { size: 16, tone: 'muted' })
	};
}

// ── Step 3 ─────────────────────────────────────────────────────────────────
function groupScene(period: number) {
	const i = Math.max(0, Math.min(4, Math.round(period) - 2));
	const a = G1[i]!;
	const b = G2[i]!;
	return {
		scene: {
			entities: {
				a1: atom(130, 190, [1], {
					outerOnly: true,
					r0: a.r * 0.3,
					gap: 20,
					nucleus: a.sym,
					outerTone: 'blue'
				}),
				a2: atom(330, 190, [2], {
					outerOnly: true,
					r0: b.r * 0.3,
					gap: 20,
					nucleus: b.sym,
					outerTone: 'teal'
				}),
				n1: text(130, 300, a.name, { size: 17 }),
				r1: text(130, 326, `radius ${a.r} pm`, { size: 15, tone: 'muted' }),
				n2: text(330, 300, b.name, { size: 17 }),
				r2: text(330, 326, `radius ${b.r} pm`, { size: 15, tone: 'muted' }),
				ieT: text(620, 58, 'First ionisation energy (kJ/mol)', { size: 16 }),
				ie: chart(
					480,
					110,
					280,
					220,
					G1.map((e, k) => `${e.sym} ${G2[k]!.sym}`),
					[G1.map((e) => e.ie1), G2.map((e) => e.ie1)],
					{
						max: 1000,
						ticks: 200,
						tones: ['blue', 'teal'],
						legend: ['group 1', 'group 2'],
						highlight: [i]
					}
				),
				line: text(230, 385, `${a.sym}: ${a.ie1} kJ/mol · ${b.sym}: ${b.ie1} kJ/mol`, {
					size: 17
				})
			}
		},
		metrics: {
			el: `${a.sym} and ${b.sym}`,
			ie1: `${a.ie1} and ${b.ie1}`,
			ie2: '?',
			ion: '?'
		}
	};
}

// ── Step 4 ─────────────────────────────────────────────────────────────────
function mgScene(revealed: boolean): Entities {
	return {
		mg: atom(170, 215, revealed ? [2, 8] : [2, 8, 2], {
			nucleus: 'Mg',
			outerTone: 'accent',
			...(revealed ? { charge: '2+' } : {})
		}),
		mgL: text(170, 360, revealed ? 'magnesium ion 2, 8' : 'magnesium 2, 8, 2', {
			size: 16,
			tone: 'muted'
		}),
		cost: panel(
			340,
			110,
			430,
			[
				'1st: $\\ce{Mg -> Mg+ + e-}$   738 kJ/mol',
				`2nd: $\\ce{Mg+ -> Mg^2+ + e-}$   ${revealed ? '1451' : '?'} kJ/mol`,
				`total: ${revealed ? '738 + 1451 = 2189' : '?'} kJ/mol`
			],
			{ title: 'Making $\\ce{Mg^2+}$', size: 18, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

// ── Step 6 ─────────────────────────────────────────────────────────────────
interface WaterCase {
	name: string;
	sym: string;
	ie1: number;
	ie2: string;
	ion: string;
	eq: string;
	see: string;
	bubbles: number;
	sinks: boolean;
}
const WATER: Record<string, WaterCase> = {
	li: {
		name: 'lithium',
		sym: 'Li',
		ie1: 520,
		ie2: '?',
		ion: 'Li⁺',
		eq: '$\\ce{2Li + 2H2O -> 2LiOH + H2}$',
		see: 'floats and fizzes steadily',
		bubbles: 4,
		sinks: false
	},
	na: {
		name: 'sodium',
		sym: 'Na',
		ie1: 496,
		ie2: '?',
		ion: 'Na⁺',
		eq: '$\\ce{2Na + 2H2O -> 2NaOH + H2}$',
		see: 'melts into a ball, skates about',
		bubbles: 8,
		sinks: false
	},
	k: {
		name: 'potassium',
		sym: 'K',
		ie1: 419,
		ie2: '?',
		ion: 'K⁺',
		eq: '$\\ce{2K + 2H2O -> 2KOH + H2}$',
		see: 'bursts into a lilac flame',
		bubbles: 12,
		sinks: false
	},
	ca: {
		name: 'calcium',
		sym: 'Ca',
		ie1: 590,
		ie2: '1145',
		ion: 'Ca²⁺',
		eq: '$\\ce{Ca + 2H2O -> Ca(OH)2 + H2}$',
		see: 'sinks, fizzes, water goes cloudy',
		bubbles: 6,
		sinks: true
	}
};

function waterScene(key: string) {
	const c = WATER[key] ?? WATER.na!;
	return {
		scene: {
			entities: {
				bk: glass('beaker', 200, 390, {
					w: 220,
					h: 200,
					fill: 0.7,
					liquid: 'blue',
					liquidAlpha: 0.2,
					bubbles: c.bubbles,
					phase: 0.4
				}),
				lump: counter(200, c.sinks ? 372 : 248, { r: 12, tone: 'muted' }),
				lumpL: text(200, 160, c.name, { size: 18 }),
				eq: panel(350, 90, 425, [c.eq, c.see, 'the solution left is alkaline'], {
					title: 'Metal + water',
					size: 17,
					highlight: 0
				})
			}
		},
		metrics: { el: c.name, ie1: c.ie1, ie2: c.ie2, ion: c.ion }
	};
}

// ── Step 7 ─────────────────────────────────────────────────────────────────
function limeScene(): Entities {
	return {
		cA: text(210, 85, '$\\ce{CaCO3}$', { size: 24 }),
		cAl: text(210, 115, 'limestone, shells', { size: 15, tone: 'muted' }),
		cB: text(350, 320, '$\\ce{CaO}$', { size: 24 }),
		cBl: text(350, 350, 'quicklime', { size: 15, tone: 'muted' }),
		cC: text(90, 320, '$\\ce{Ca(OH)2}$', { size: 24 }),
		cCl: text(90, 350, 'chuna, slaked lime', { size: 15, tone: 'muted' }),
		ab: segment(240, 135, 330, 290, { tone: 'accent', width: 2.5, arrow: 'end' }),
		abL: text(330, 200, 'heat', { size: 16, tone: 'accent' }),
		bc: segment(305, 320, 160, 320, { tone: 'blue', width: 2.5, arrow: 'end' }),
		bcL: text(232, 300, '+ water', { size: 16, tone: 'blue' }),
		ca: segment(100, 290, 180, 135, { tone: 'teal', width: 2.5, arrow: 'end' }),
		caL: text(90, 190, '+ $\\ce{CO2}$', { size: 16, tone: 'teal' }),
		caL2: text(90, 214, 'from air', { size: 16, tone: 'teal' }),
		eqs: panel(
			420,
			90,
			355,
			[
				'$\\ce{CaCO3 -> CaO + CO2}$',
				'$\\ce{CaO + H2O -> Ca(OH)2}$',
				'$\\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$'
			],
			{ title: 'The lime cycle', size: 18 }
		)
	};
}

const RULES = [
	's-block: outer $ns^1$ or $ns^2$',
	'Down a group: lower IE, more reactive',
	'Group 2 pays for 2 electrons',
	'Metal + water → hydroxide + $\\ce{H2}$',
	'$\\ce{CaCO3 -> CaO -> Ca(OH)2 -> CaCO3}$'
];

const lesson: LessonInput = {
	id: 's-block',
	title: 'The s-block: groups 1 and 2',
	summary:
		'Sodium has to be kept under oil, but the magnesium next door sits in a drawer in open air. Two columns of the table, and one idea about outer electrons, explain the difference.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['alkali-metals', 'ionisation-energy'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'ie1', label: '1st IE' },
		{ key: 'ie2', label: '2nd IE' },
		{ key: 'ion', label: 'Ion formed' }
	],
	goals: [
		{
			text: 'Place the s-block in the table and write its outer configurations, $ns^1$ and $ns^2$',
			step: 2
		},
		{
			text: 'Explain, with ionisation energies, why reactivity rises down groups 1 and 2',
			step: 5
		},
		{
			text: 'Explain why group 2 metals form 2+ ions and react less fiercely than group 1',
			step: 4
		},
		{ text: 'Write balanced equations for s-block metals with water', step: 6 },
		{
			text: 'Follow the lime cycle behind whitewash: $\\ce{CaCO3}$, $\\ce{CaO}$, $\\ce{Ca(OH)2}$',
			step: 7
		}
	],
	steps: [
		{
			short: 'Oil versus air',
			chapter: 'problem',
			title: 'Why does sodium need a jar of oil?',
			body: [
				'In a school lab, a lump of <b>sodium</b> lives in a jar of oil. Left in air, it turns dull in seconds, and a drop of water makes it fizz and skate around.',
				'<b>Magnesium</b> ribbon, the very next element in the table, sits in an open drawer for years. It only burns when you hold it in a hot flame. <b>Why are two neighbours so different?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Both are metals of the <b>s-block</b>, the first two columns of the periodic table. This lesson explains their personalities with one number: ionisation energy.'
			},
			changes: ['+ sodium in oil', '+ magnesium ribbon', '+ the two in the periodic table'],
			metrics: { el: '?', ie1: '?', ie2: '?', ion: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Groups 1 and 2',
			chapter: 'explore',
			title: 'The s-block: one or two outer electrons',
			body: [
				'Groups 1 and 2 make up the <b>s-block</b>: in each of these atoms, the last electron goes into an <b>s orbital</b> of the outer shell. Group 1 atoms have one outer electron, $ns^1$. Group 2 atoms have two, $ns^2$.',
				'Here $n$ is the shell number, which is also the period. Sodium, in period 3, is $[\\ce{Ne}]\\,3s^1$: the electrons of neon, plus one in the 3s orbital.'
			],
			callout: {
				kind: 'tip',
				text: 'Hydrogen ($1s^1$) and helium ($1s^2$) fill an s orbital too, but they behave so differently that hydrogen gets a place of its own and helium sits with the noble gases.'
			},
			changes: [
				'− jar and ribbon',
				'~ the table grows to the full table',
				'+ outer-electron panel'
			],
			metrics: { el: '?', ie1: '?', ie2: '?', ion: '?' },
			scene: { entities: blockScene() }
		},
		{
			short: 'Down the group',
			chapter: 'explore',
			title: 'Bigger atoms, looser electrons',
			body: [
				'Drag the slider down the s-block. Each step down adds a shell, so the atoms grow. The outer electron sits further from the nucleus, and the full inner shells <b>shield</b> it from the nucleus’s pull.',
				'So the first <b>ionisation energy</b>, the energy to pull one electron off each atom in a mole of gas atoms, falls down both groups. Notice too: each group 2 atom is smaller than its group 1 neighbour and holds its electrons more tightly.'
			],
			callout: {
				kind: 'insight',
				text: 'The lower the ionisation energy, the more easily the metal gives up electrons, and the more fiercely it reacts. Caesium (376 kJ/mol) is the fiercest metal you can keep in a jar.'
			},
			changes: [
				'− the table and panel',
				'+ two atoms that grow',
				'+ ionisation-energy chart',
				'+ period slider'
			],
			metrics: groupScene(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'Period', min: 2, max: 6, step: 1, value: 3 }]
			},
			scene: groupScene(3).scene,
			live: (v) => groupScene(Number(v.p))
		},
		{
			short: 'The second electron',
			chapter: 'predict',
			title: 'What does magnesium’s second electron cost?',
			body: [
				'To react, magnesium loses both outer electrons and becomes $\\ce{Mg^2+}$. The first electron costs 738 kJ/mol. Then the second must be pulled away from an ion that is already positive.',
				'What does the second one cost?'
			],
			revealBody: [
				'<b>1451 kJ/mol, about twice the first.</b> The second electron is pulled off a $\\ce{Mg+}$ ion, so the leftover positive charge holds it harder. Making $\\ce{Mg^2+}$ costs $738 + 1451 = 2189$ kJ/mol in all, against 496 kJ/mol to make $\\ce{Na+}$.',
				'That is the big reason group 2 reacts less fiercely than group 1. Group 2 never goes further than 2+: the third electron would come from a full inner shell, and costs far more.'
			],
			callout: {
				kind: 'concept',
				text: 'Why not $\\ce{Na^2+}$? Sodium’s second electron would come from the full inner shell: 4562 kJ/mol. So group 1 always forms 1+ ions, and group 2 forms 2+ ions.'
			},
			changes: [
				'− atoms and chart',
				'+ a magnesium atom',
				'+ “Making Mg²⁺” panel',
				'~ (after you answer) the costs fill in and the atom becomes Mg²⁺'
			],
			metrics: { el: 'Mg', ie1: 738, ie2: '?', ion: '?' },
			predict: {
				question: 'Removing magnesium’s second electron costs…',
				choices: [
					{
						text: 'less than 738 kJ/mol: the atom is already broken open',
						hint: 'After the first electron goes, what is left is a positive ion. Does a positive ion hold its electrons more weakly, or more tightly?'
					},
					{
						text: 'exactly 738 kJ/mol: both electrons sit in the same 3s orbital',
						hint: 'They share an orbital, but the second one leaves a 1+ ion, not a neutral atom. The extra positive charge pulls harder.'
					},
					{ text: 'about twice as much, 1451 kJ/mol', correct: true },
					{
						text: 'nothing: the atom wants to lose it',
						hint: 'Pulling an electron away from a positive nucleus always costs energy. Every ionisation energy is positive.'
					}
				]
			},
			scene: { entities: mgScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: mgScene(true) },
							metrics: { el: 'Mg', ie1: 738, ie2: 1451, ion: 'Mg²⁺' }
						}
					: {}
		},
		{
			short: 'Why down means easier',
			chapter: 'derive',
			title: 'Why reactivity rises down the group',
			body: [
				'Potassium has 19 protons to lithium’s 3, so you might expect it to grip its outer electron harder. But 18 of its electrons sit in full inner shells between the nucleus and the outer electron. They <b>shield</b> most of the extra charge.',
				'What is left is <b>distance</b>. Potassium’s outer electron is two shells further out, so the pull on it is weaker, and less energy removes it. The same reasoning works down group 2: Be 899, Mg 738, Ca 590 kJ/mol.'
			],
			callout: {
				kind: 'warn',
				text: 'An atom does not “want” to lose its electron. Removing it always costs energy: 496 kJ/mol for sodium. The reaction happens because even more energy is given out when the new ions bond to water or to other ions.'
			},
			changes: [
				'− magnesium and its panel',
				'+ lithium and potassium atoms',
				'+ “Two effects” panel'
			],
			metrics: { el: 'Li and K', ie1: '520 and 419', ie2: '?', ion: 'Li⁺ and K⁺' },
			scene: {
				entities: {
					li: atom(110, 200, [2, 1], { nucleus: 'Li', outerTone: 'accent' }),
					liL: text(110, 345, 'lithium 2, 1', { size: 16, tone: 'muted' }),
					k: atom(330, 200, [2, 8, 8, 1], { nucleus: 'K', outerTone: 'accent' }),
					kL: text(330, 345, 'potassium 2, 8, 8, 1', { size: 16, tone: 'muted' }),
					eff: panel(
						470,
						80,
						300,
						[
							'more shells: outer e⁻ further out',
							'inner shells shield the nucleus',
							'pull felt: about the same',
							'further away = easier to remove',
							'Li 520 → K 419 → Cs 376 kJ/mol'
						],
						{ title: 'Two effects', size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Metals in water',
			chapter: 'technique',
			title: 's-block metals in water',
			body: [
				'Choose a metal to drop into water. Every s-block metal pushes hydrogen out of water and leaves a <b>hydroxide</b>, an alkali. Group 1 metals do it as $\\ce{2M + 2H2O -> 2MOH + H2}$; group 2 metals as $\\ce{M + 2H2O -> M(OH)2 + H2}$.',
				'The fizz gets fiercer down each group, as the ionisation energies predicted. Magnesium barely reacts with cold water, but burns in steam: $\\ce{Mg + H2O -> MgO + H2}$.'
			],
			callout: {
				kind: 'tip',
				text: 'Teachers show this with a piece of sodium the size of a rice grain, in a big trough of water, behind a safety screen, with everyone wearing goggles. Never try it at home.'
			},
			changes: [
				'− the atoms and panel',
				'+ a beaker of water',
				'+ a metal lump',
				'+ equation panel',
				'+ metal toggle'
			],
			metrics: waterScene('na').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Metal',
				value: 'na',
				options: [
					{ value: 'li', label: 'lithium' },
					{ value: 'na', label: 'sodium' },
					{ value: 'k', label: 'potassium' },
					{ value: 'ca', label: 'calcium' }
				]
			},
			scene: waterScene('na').scene,
			live: (v) => waterScene(String(v.m))
		},
		{
			short: 'Chuna on the wall',
			chapter: 'insight',
			title: 'The lime cycle behind whitewash',
			body: [
				'Calcium, in group 2, is behind a very Indian material. Heating limestone gives <b>quicklime</b>, $\\ce{CaO}$. Adding water gives <b>slaked lime</b>, $\\ce{Ca(OH)2}$: the chuna used for whitewash and in paan.',
				'Painted on a wall, the chuna slowly takes in carbon dioxide from the air and turns back into hard, white <b>calcium carbonate</b>. The cycle has come back to limestone.'
			],
			callout: {
				kind: 'insight',
				text: 'Down group 2, the hydroxides get more soluble and the sulfates less soluble. That is why $\\ce{Mg(OH)2}$, which barely dissolves, is a gentle antacid (“milk of magnesia”), and why $\\ce{BaSO4}$ is safe to swallow for X-ray photos of the gut: it does not dissolve.'
			},
			changes: ['− beaker and panel', '+ lime cycle', '+ equations panel'],
			metrics: { el: 'calcium', ie1: 590, ie2: 1145, ion: 'Ca²⁺' },
			scene: { entities: limeScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>s-block</b> is groups 1 and 2: outer electrons $ns^1$ and $ns^2$.</li><li>Down a group the atoms grow, inner shells shield the outer electrons, and the <b>ionisation energy falls</b>, so reactivity rises.</li><li>Group 1 forms 1+ ions; group 2 forms 2+ ions, and pays for a second, harder electron, so it reacts less fiercely.</li><li>Every s-block metal reacts with water to give a hydroxide and hydrogen: $\\ce{2Na + 2H2O -> 2NaOH + H2}$.</li><li>The lime cycle: $\\ce{CaCO3}$ → $\\ce{CaO}$ → $\\ce{Ca(OH)2}$ (chuna) → back to $\\ce{CaCO3}$ on the wall.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the p-block, six groups that run from metals through metalloids to the noble gases.'
			},
			changes: ['− the lime cycle', '+ sodium and magnesium', '+ rules card'],
			metrics: {
				el: 'Na and Mg',
				ie1: '496 and 738',
				ie2: '4562 and 1451',
				ion: 'Na⁺ and Mg²⁺'
			},
			scene: {
				entities: {
					na: atom(110, 200, [2, 8, 1], { nucleus: 'Na', r0: 26, gap: 18, outerTone: 'blue' }),
					naL: text(110, 290, '$ns^1$: 1+ ions', { size: 17 }),
					mg: atom(290, 200, [2, 8, 2], { nucleus: 'Mg', r0: 26, gap: 18, outerTone: 'teal' }),
					mgL: text(290, 290, '$ns^2$: 2+ ions', { size: 17 }),
					rules: panel(380, 70, 395, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which group 1 metal has the lowest first ionisation energy?',
			choices: [
				{ text: 'lithium' },
				{ text: 'sodium' },
				{ text: 'potassium' },
				{ text: 'caesium', correct: true }
			],
			explain:
				'Caesium is furthest down the group: its outer electron is in the outermost shell, well shielded, so it costs least to remove (376 kJ/mol).'
		},
		{
			kind: 'number',
			question:
				'Calcium’s first ionisation energy is 590 kJ/mol and its second is 1145 kJ/mol. How much energy turns 1 mol of gaseous Ca atoms into $\\ce{Ca^2+}$ ions?',
			answer: 1735,
			unit: 'kJ/mol',
			explain: 'Both electrons must be removed: $590 + 1145 = 1735$ kJ/mol.'
		},
		{
			kind: 'choice',
			question: 'Calcium reacts with cold water. What are the products?',
			choices: [
				{ text: '$\\ce{CaO}$ and $\\ce{H2}$' },
				{ text: '$\\ce{Ca(OH)2}$ and $\\ce{H2}$', correct: true },
				{ text: '$\\ce{Ca(OH)2}$ and $\\ce{O2}$' },
				{ text: '$\\ce{CaH2}$ and $\\ce{O2}$' }
			],
			explain:
				'Group 2 metals push hydrogen out of water and leave a hydroxide: $\\ce{Ca + 2H2O -> Ca(OH)2 + H2}$.'
		}
	]
};

export default lesson;
