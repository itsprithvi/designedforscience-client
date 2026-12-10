import type { Entity } from '@dfs/engine';
import { molecule, orbitalBoxes, periodicTable, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { chart, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-inorganic/02-p-block.md
 * First ionisation energies (NIST, kJ/mol): C 1086, Si 787, Ge 762, Sn 709, Pb 716.
 * Outer electrons = group − 10. HClO4: +1 + x − 8 = 0, x = +7.
 * The flat SiO2 network is built by hand: 6 Si in a 3 × 2 grid, 17 O (each Si has 4).
 */

type Entities = Record<string, Entity>;

const G14: [string, string][] = [
	['C', 'diamond: hard, does not conduct'],
	['Si', 'silicon: chips, semiconductor'],
	['Ge', 'germanium: semiconductor'],
	['Sn', 'tin: soft metal, solder'],
	['Pb', 'lead: soft, heavy metal']
];

function column(x: number, y0: number, w: number, h: number, dy: number, size: number): Entities {
	const out: Entities = {};
	G14.forEach(([sym], k) => {
		out[`box${k}`] = rect(x, y0 + k * dy, w, h, {
			tone: k < 1 ? 'given' : k < 3 ? 'teal' : 'blue',
			fill: 0.2
		});
		out[`sym${k}`] = text(x + w / 2, y0 + k * dy + h / 2, sym, { size });
	});
	return out;
}

// ── Step 2: across period 3 ────────────────────────────────────────────────
interface P3 {
	sym: string;
	name: string;
	kind: string;
	ox: string;
}
const PERIOD3: P3[] = [
	{ sym: 'Al', name: 'aluminium', kind: 'metal', ox: '+3' },
	{ sym: 'Si', name: 'silicon', kind: 'metalloid', ox: '+4' },
	{ sym: 'P', name: 'phosphorus', kind: 'non-metal', ox: '+5' },
	{ sym: 'S', name: 'sulfur', kind: 'non-metal', ox: '+6' },
	{ sym: 'Cl', name: 'chlorine', kind: 'non-metal', ox: '+7' },
	{ sym: 'Ar', name: 'argon', kind: 'noble gas', ox: 'none' }
];

function acrossScene(group: number) {
	const g = Math.max(13, Math.min(18, Math.round(group)));
	const k = g - 12; // p electrons
	const e = PERIOD3[g - 13]!;
	return {
		scene: {
			entities: {
				ob: orbitalBoxes(60, 120, ['3s', '3p'], [1, 3], [2, k], { size: 50, highlight: [1] }),
				sym: text(170, 245, e.sym, { size: 56, tone: 'accent' }),
				name: text(170, 300, e.name, { size: 20 }),
				cfg: text(170, 345, `$[\\ce{Ne}]\\,3s^2\\,3p^${k}$`, { size: 20 }),
				pt: periodicTable(470, 60, {
					layout: 'main',
					periods: 4,
					cell: 36,
					show: 'symbol',
					colorBy: 'kind',
					groupLabels: true,
					highlight: [e.sym]
				}),
				info: panel(
					460,
					250,
					315,
					[
						`group ${g}`,
						`outer electrons: ${k + 2}`,
						e.ox === 'none' ? 'no compounds formed' : `highest oxidation state: ${e.ox}`,
						e.kind
					],
					{ size: 16 }
				)
			}
		},
		metrics: { el: e.name, grp: g, outer: k + 2, ox: e.ox }
	};
}

// ── Step 4: lead ───────────────────────────────────────────────────────────
function leadScene(revealed: boolean): Entities {
	return {
		pb: orbitalBoxes(60, 150, ['6s', '6p'], [1, 3], [2, revealed ? 0 : 2], { size: 50 }),
		pbL: text(
			170,
			235,
			revealed
				? '$\\ce{Pb^2+}$: the 6s pair stays'
				: 'lead $[\\ce{Xe}]\\,4f^{14}\\,5d^{10}\\,6s^2\\,6p^2$',
			{ size: 16 }
		),
		cmp: panel(
			390,
			90,
			385,
			[
				'carbon: +4 in $\\ce{CO2}$ and $\\ce{CCl4}$',
				`lead, in most compounds: ${revealed ? '+2' : '?'}`,
				...(revealed
					? [
							'$\\ce{PbO}$, $\\ce{PbCl2}$, $\\ce{Pb(NO3)2}$',
							'+4 ($\\ce{PbO2}$): rare, grabs electrons'
						]
					: [])
			],
			{ size: 17, ...(revealed ? { highlight: 1 } : {}) }
		)
	};
}

// ── Step 6: SiO2 network ───────────────────────────────────────────────────
function silica(L: number): MoleculeSpec {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	const si: number[] = [];
	const add = (el: string, x: number, y: number) => {
		els.push(el);
		xy.push(x * L, y * L);
		return els.length - 1;
	};
	for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) si.push(add('Si', c * 2, r * 2));
	const oxy = new Map<string, number>();
	const o = (x: number, y: number) => {
		const key = `${x},${y}`;
		if (!oxy.has(key)) oxy.set(key, add('O', x, y));
		return oxy.get(key)!;
	};
	si.forEach((s, i) => {
		const x = (i % 3) * 2;
		const y = Math.floor(i / 3) * 2;
		for (const [dx, dy] of [
			[1, 0],
			[-1, 0],
			[0, 1],
			[0, -1]
		] as const)
			bonds.push(s, o(x + dx, y + dy), 1);
	});
	return { els, xy, bonds };
}

const SILICA = silica(40);

const RULES = [
	'p-block: groups 13–18, outer $ns^2\\,np^{1-6}$',
	'Down a group: lower IE, more metallic',
	'Inert pair: Tl +1, Pb +2, Bi +3',
	'First element: small, makes multiple bonds',
	'Highest state = group − 10'
];

function oxTable(revealed: boolean): Entities {
	return {
		tab: table(
			60,
			70,
			[
				['group', 'outer e⁻', 'highest state', 'example'],
				['13', '3', '+3', '$\\ce{Al2O3}$'],
				['14', '4', '+4', '$\\ce{SiO2}$'],
				['15', '5', '+5', '$\\ce{H3PO4}$'],
				['16', '6', '+6', '$\\ce{H2SO4}$'],
				['17', '7', revealed ? '+7' : '?', '$\\ce{HClO4}$'],
				['18', '8', '+8', '$\\ce{XeO4}$']
			],
			{ colW: [90, 130, 150, 150], rowH: 40, size: 17, highlightRow: 5 }
		),
		chk: panel(
			610,
			90,
			160,
			[
				'H: +1',
				'O: −2 each',
				`Cl: ${revealed ? '+7' : '?'}`,
				...(revealed ? ['$+1 + x - 8 = 0$'] : [])
			],
			{ title: 'Check $\\ce{HClO4}$', size: 16, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

const lesson: LessonInput = {
	id: 'p-block',
	title: 'The p-block: boron to the noble gases',
	summary:
		'One column of the table runs from diamond to the soft lead in solder. The p-block shows how filling p orbitals turns non-metals into metals, and why lead prefers 2+ to 4+.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['period-3-trends'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'grp', label: 'Group' },
		{ key: 'outer', label: 'Outer e⁻' },
		{ key: 'ox', label: 'Ox. state' }
	],
	goals: [
		{
			text: 'Place the p-block and write outer configurations $ns^2\\,np^1$ to $ns^2\\,np^6$',
			step: 2
		},
		{ text: 'Explain why metallic character rises down a p-block group', step: 3 },
		{
			text: 'Explain the inert pair effect: why lead and thallium favour the lower oxidation state',
			step: 5
		},
		{
			text: 'Explain why the first element of a group is different, using $\\ce{CO2}$ and $\\ce{SiO2}$',
			step: 6
		},
		{ text: 'Find a p-block element’s highest oxidation state from its group number', step: 7 }
	],
	steps: [
		{
			short: 'Diamond to solder',
			chapter: 'problem',
			title: 'One family, from diamond to solder',
			body: [
				'Carbon, silicon, germanium, tin and lead sit in <b>one column</b> of the periodic table, group 14. Each has four outer electrons.',
				'Yet carbon as diamond is a hard insulator, silicon runs every phone chip, and tin and lead are soft metals that melt into solder. <b>How can one family change from non-metal to metal?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Group 14 is in the <b>p-block</b>, groups 13 to 18. It is the only part of the table that holds metals, metalloids and non-metals all at once.'
			},
			changes: ['+ group 14 column', '+ what each element is like', '+ non-metal to metal arrow'],
			metrics: { el: '?', grp: 14, outer: 4, ox: '?' },
			scene: {
				entities: {
					...column(60, 50, 70, 60, 72, 28),
					...Object.fromEntries(
						G14.map(([, note], k) => [
							`note${k}`,
							text(150, 80 + k * 72, note, { size: 17, anchor: 'start' })
						])
					),
					arrow: segment(560, 90, 560, 360, { tone: 'muted', width: 3, arrow: 'end' }),
					top: text(560, 70, 'non-metal', { size: 16, tone: 'muted' }),
					bot: text(560, 385, 'metal', { size: 16, tone: 'muted' }),
					q: text(690, 225, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Fill the p orbitals',
			chapter: 'explore',
			title: 'Across the p-block: one more p electron each time',
			body: [
				'Drag the slider across period 3, from aluminium to argon. In the p-block the last electron goes into a <b>p orbital</b>. The three p boxes fill one electron at a time, then pair up, until $ns^2\\,np^6$ completes the shell at the noble gas.',
				'The number of outer electrons is the group number minus 10. Watch the type change too: aluminium is a metal, silicon a metalloid, and phosphorus to chlorine are non-metals.'
			],
			callout: {
				kind: 'tip',
				text: 'The metal / non-metal border runs as a staircase from boron down to polonium. Elements on the stairs, like silicon and germanium, are <b>metalloids</b>: they conduct a little, which is what makes chips possible.'
			},
			changes: [
				'− the column',
				'+ outer orbital boxes',
				'+ main-group table',
				'+ element panel',
				'+ group slider'
			],
			metrics: acrossScene(15).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'g', label: 'Group', min: 13, max: 18, step: 1, value: 15 }]
			},
			scene: acrossScene(15).scene,
			live: (v) => acrossScene(Number(v.g))
		},
		{
			short: 'Down group 14',
			chapter: 'derive',
			title: 'Why the bottom of a group is metallic',
			body: [
				'Going down group 14, each atom has one more shell. As in the s-block, the outer electrons are further from the nucleus and better shielded, so the <b>ionisation energy falls</b>: 1086 kJ/mol for carbon, 709 for tin.',
				'A metal is an element whose atoms give up electrons readily, to make positive ions and a sea of shared electrons. So the further down the group, the more <b>metallic</b> the element.'
			],
			callout: {
				kind: 'insight',
				text: 'Look at the last bar. Lead’s ionisation energy (716) is a little higher than tin’s (709), not lower. Lead’s two 6s electrons are held unusually tightly. That clue explains the next step.'
			},
			changes: [
				'− orbital boxes and table',
				'+ ionisation-energy chart for group 14',
				'+ “Group 14” panel'
			],
			metrics: { el: 'C to Pb', grp: 14, outer: 4, ox: '?' },
			scene: {
				entities: {
					ieT: text(255, 60, 'First ionisation energy (kJ/mol)', { size: 16 }),
					ie: chart(
						90,
						110,
						330,
						240,
						['C', 'Si', 'Ge', 'Sn', 'Pb'],
						[[1086, 787, 762, 709, 716]],
						{
							max: 1200,
							ticks: 200,
							values: true,
							catTones: ['given', 'teal', 'teal', 'blue', 'blue']
						}
					),
					g14: panel(
						470,
						90,
						300,
						[
							'C: non-metal',
							'Si, Ge: metalloids',
							'Sn, Pb: metals',
							'lower IE → electrons lost',
							'more easily → more metallic'
						],
						{ title: 'Group 14', size: 17, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Lead’s charge',
			chapter: 'predict',
			title: 'What charge does lead usually take?',
			body: [
				'Carbon uses all four outer electrons in its compounds: it is +4 in carbon dioxide. Lead also has four outer electrons, $6s^2\\,6p^2$.',
				'Lead is found in old paints, pipes and car batteries. What charge does lead have in most of its compounds?'
			],
			revealBody: [
				'<b>+2.</b> Lead’s common compounds are $\\ce{PbO}$, $\\ce{PbCl2}$ and $\\ce{Pb(NO3)2}$. Lead gives up its two 6p electrons but usually keeps its two 6s electrons. Lead(IV) compounds such as $\\ce{PbO2}$ do exist, but they pull electrons off other substances to fall back to +2.'
			],
			callout: {
				kind: 'concept',
				text: 'An oxidation state is the charge an atom would have if all its bonds were ionic. Lead in $\\ce{PbCl2}$ is +2 because each chlorine counts as −1.'
			},
			changes: [
				'− the chart',
				'+ lead’s outer boxes',
				'+ carbon and lead panel',
				'~ (after you answer) the 6p boxes empty and lead’s common compounds appear'
			],
			metrics: { el: 'lead', grp: 14, outer: 4, ox: '?' },
			predict: {
				question: 'In most of its compounds, lead is…',
				choices: [
					{
						text: '+4, like carbon: same group, same charge',
						hint: 'Carbon is +4, but going down a group can change things. Lead’s 6s electrons are held unusually tightly, as the last bar of the chart showed.'
					},
					{
						text: '−4: it gains four electrons to fill its shell',
						hint: 'Lead is a metal: its atoms give electrons away, so its charge is positive.'
					},
					{ text: '+2', correct: true }
				]
			},
			scene: { entities: leadScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: leadScene(true) },
							metrics: { el: 'lead', grp: 14, outer: 4, ox: '+2' }
						}
					: {}
		},
		{
			short: 'The inert pair',
			chapter: 'derive',
			title: 'The inert pair effect',
			body: [
				'The same pattern runs through groups 13 to 15. At the top, an element uses all its outer electrons. At the bottom, it often keeps its outer s pair and uses only its p electrons: thallium is +1, lead +2, bismuth +3. Chemists call that reluctant s pair the <b>inert pair</b>.',
				'Why? In these heavy atoms the full 4f and 5d shells shield the nucleus poorly, so the 6s electrons are held tightly. Removing them costs more energy than the extra bonds would give back.'
			],
			callout: {
				kind: 'warn',
				text: 'Being in the same group does not guarantee the same charge. The group number gives the most electrons an element can use, but heavy p-block elements often use two fewer.'
			},
			changes: [
				'~ lead’s boxes shrink to the corner',
				'− carbon and lead panel',
				'+ inert-pair table',
				'+ “Why” panel'
			],
			metrics: { el: 'Tl, Pb, Bi', grp: '13–15', outer: '3–5', ox: '+1, +2, +3' },
			scene: {
				entities: {
					pb: orbitalBoxes(60, 90, ['6s', '6p'], [1, 3], [2, 0], { size: 40, highlight: [0] }),
					pbL: text(265, 90, '$\\ce{Pb^2+}$: 6s pair kept', { size: 16, anchor: 'start' }),
					inert: table(
						60,
						190,
						[
							['group', 'top of group', 'bottom of group'],
							['13', 'B, Al: +3', 'Tl: +1'],
							['14', 'C, Si: +4', 'Pb: +2'],
							['15', 'N, P: +5', 'Bi: +3']
						],
						{ colW: [90, 170, 170], rowH: 44, size: 17 }
					),
					why: panel(
						510,
						90,
						265,
						[
							'6s pair sits deep',
							'poorly shielded by 4f, 5d',
							'so it is costly to remove',
							'bonds formed don’t repay it'
						],
						{ title: 'Why', size: 15 }
					)
				}
			}
		},
		{
			short: 'Gas or sand?',
			chapter: 'insight',
			title: 'Why $\\ce{CO2}$ is a gas but $\\ce{SiO2}$ is sand',
			body: [
				'Carbon is small. Its p orbitals overlap side by side with oxygen’s to make strong <b>double bonds</b>, $\\ce{O=C=O}$, so each carbon is satisfied with two oxygens. The molecules are separate, and weak forces between them make $\\ce{CO2}$ a gas.',
				'Silicon is bigger, and side-by-side overlap is weak. Instead it makes four <b>single bonds</b> to four oxygens, each shared with another silicon. The bonds run on through the whole crystal: a <b>giant network</b>, hard and high-melting.'
			],
			callout: {
				kind: 'concept',
				text: 'The first element of each p-block group is the odd one out: small and able to form multiple bonds. Nitrogen is $\\ce{N#N}$, a gas, while phosphorus forms $\\ce{P4}$ solids; oxygen is $\\ce{O=O}$, while sulfur forms rings of $\\ce{S8}$.'
			},
			changes: ['− table and panels', '+ carbon dioxide molecule', '+ silicon dioxide network'],
			metrics: { el: 'C and Si', grp: 14, outer: 4, ox: '+4' },
			scene: {
				entities: {
					co2: molecule(170, 170, 'carbon-dioxide', { mode: 'ball' }),
					co2L: text(170, 280, '$\\ce{CO2}$: separate small molecules', { size: 16 }),
					co2M: text(170, 306, 'a gas; solid sublimes at −78 °C', { size: 15, tone: 'muted' }),
					sio2: molecule(440, 110, SILICA, { mode: 'letters', r: 14 }),
					sio2L: text(520, 300, '$\\ce{SiO2}$: one giant network', { size: 16 }),
					sio2M: text(520, 326, 'sand and quartz; melts at about 1700 °C', {
						size: 15,
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'Highest ox. state',
			chapter: 'technique',
			title: 'The highest oxidation state from the group number',
			body: [
				'An element can use, at most, all of its outer s and p electrons in bonds to oxygen or fluorine. So its <b>highest oxidation state equals its number of outer electrons</b>: the group number minus 10.',
				'What is chlorine’s oxidation state in perchloric acid, $\\ce{HClO4}$?'
			],
			revealBody: [
				'<b>+7.</b> Group 17 means 7 outer electrons, all used. Check with the rule that the oxidation states add up to zero: hydrogen +1, four oxygens $4 \\times (-2) = -8$, so $+1 + x - 8 = 0$ and $x = +7$.'
			],
			callout: {
				kind: 'insight',
				text: 'Even group 18 is not completely unreactive. Xenon, whose outer electrons are far from the nucleus, forms $\\ce{XeF2}$, $\\ce{XeF4}$ and $\\ce{XeO4}$, where it is +8.'
			},
			changes: [
				'− the molecules',
				'+ table of highest oxidation states',
				'+ check panel',
				'~ (after you answer) chlorine’s +7 fills in'
			],
			metrics: { el: 'chlorine', grp: 17, outer: 7, ox: '?' },
			interact: {
				kind: 'input',
				prompt: 'Oxidation state of Cl in $\\ce{HClO4}$: …',
				answer: 7,
				tolerance: 0,
				hints: [
					{
						values: [-1],
						text: '−1 is chlorine’s lowest state, as in NaCl. Here it is bonded to four oxygens, which pull electrons away from it.'
					},
					{
						values: [1],
						text: 'That is hydrogen’s oxidation state. Find chlorine’s: the total must be zero.'
					}
				],
				otherHint:
					'Count chlorine’s outer electrons (group 17 minus 10), or make +1, x and four −2s add to zero.'
			},
			scene: { entities: oxTable(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: oxTable(true) },
							metrics: { el: 'chlorine', grp: 17, outer: 7, ox: '+7' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>p-block</b> is groups 13 to 18: outer configurations $ns^2\\,np^1$ to $ns^2\\,np^6$.</li><li>It holds metals, metalloids and non-metals; down a group the ionisation energy falls and the elements become more <b>metallic</b>.</li><li>Heavy p-block elements often keep their outer s pair: the <b>inert pair effect</b> makes thallium +1, lead +2 and bismuth +3.</li><li>The first element of each group is small and forms multiple bonds: $\\ce{CO2}$ is a gas, $\\ce{SiO2}$ a giant network.</li><li>Highest oxidation state = number of outer electrons = group − 10.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: two p-block elements up close, nitrogen and sulfur, and the industrial acids made from them.'
			},
			changes: ['− the table', '+ group 14 column', '+ rules card'],
			metrics: { el: 'C to Pb', grp: '13–18', outer: '3–8', ox: 'group − 10 at most' },
			scene: {
				entities: {
					...column(60, 60, 56, 48, 62, 24),
					nm: text(130, 84, 'non-metal', { size: 16, anchor: 'start', tone: 'muted' }),
					mt: text(130, 332, 'metal', { size: 16, anchor: 'start', tone: 'muted' }),
					rules: panel(330, 70, 445, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Bismuth is at the bottom of group 15. Which oxidation state does it usually show?',
			choices: [
				{ text: '+5, using all its outer electrons' },
				{ text: '+3, keeping its 6s pair', correct: true },
				{ text: '−3, like nitrogen in ammonia' },
				{ text: '+1' }
			],
			explain:
				'The inert pair effect: heavy p-block elements often keep their outer s pair and use only their p electrons, so bismuth is usually +3.'
		},
		{
			kind: 'number',
			question: 'What is the oxidation state of phosphorus in phosphoric acid, $\\ce{H3PO4}$?',
			answer: 5,
			explain:
				'$3(+1) + x + 4(-2) = 0$, so $x = +5$: phosphorus’s highest state, group 15 minus 10.'
		},
		{
			kind: 'choice',
			question: 'Why is silicon dioxide, $\\ce{SiO2}$, a hard solid while carbon dioxide is a gas?',
			choices: [
				{ text: 'Silicon atoms are heavier, so the molecules move more slowly' },
				{ text: '$\\ce{SiO2}$ molecules have stronger double bonds' },
				{
					text: 'Silicon makes single bonds to four oxygens, building a giant network',
					correct: true
				},
				{ text: 'Silicon is a metal, so it forms metallic bonds' }
			],
			explain:
				'Silicon is too big for good side-by-side overlap, so it makes four Si–O single bonds that run through the whole crystal. $\\ce{CO2}$ is small separate molecules.'
		}
	]
};

export default lesson;
