import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/08-galvanic-cells.md
 * No cell entity in the kits: each half-cell is a glass beaker with a rect
 * electrode; the wire and salt bridge are segments; the voltmeter is a circle
 * with "V" (as in physics 06/03-voltage).
 *
 * Checks: Zn + Cu²⁺ → Zn²⁺ + Cu (charge +2 = +2). Measured voltages are
 * E°(Cu²⁺/Cu) − E°(M²⁺/M): Mg 0.34 + 2.37 = 2.71 V, Zn 0.34 + 0.76 = 1.10 V,
 * Fe 0.34 + 0.44 = 0.78 V, Cu 0.00 V. Practice: 0.654 g Zn ÷ 65.4 = 0.0100 mol
 * → 0.0100 × 63.5 = 0.635 g Cu.
 */

type Entities = Record<string, Entity>;

const CUSO4 = { liquid: '#3b82c4', liquidAlpha: 0.45 };
const CLEAR = { liquid: 'blue', liquidAlpha: 0.12 };

interface Metal {
	key: string;
	sym: string;
	name: string;
	salt: string;
	v: string;
	tone: Tone;
}
const METALS: Metal[] = [
	{ key: 'mg', sym: 'Mg', name: 'magnesium', salt: 'MgSO4', v: '2.71', tone: 'muted' },
	{ key: 'zn', sym: 'Zn', name: 'zinc', salt: 'ZnSO4', v: '1.10', tone: 'muted' },
	{ key: 'fe', sym: 'Fe', name: 'iron', salt: 'FeSO4', v: '0.78', tone: 'ink' },
	{ key: 'cu', sym: 'Cu', name: 'copper', salt: 'CuSO4', v: '0.00', tone: 'accent' }
];
const ZN = METALS[1]!;

interface CellOpts {
	bridge?: boolean;
	flow?: boolean;
	left?: Metal;
	halves?: boolean;
	ions?: 'start' | 'later';
}

function cell(o: CellOpts = {}): Entities {
	const left = o.left ?? ZN;
	const bridge = o.bridge ?? true;
	const v = bridge ? left.v : '0.00';
	const out: Entities = {
		bL: glass('beaker', 200, 350, {
			w: 160,
			h: 150,
			fill: 0.7,
			...(left.key === 'cu' ? CUSO4 : CLEAR)
		}),
		bR: glass('beaker', 600, 350, { w: 160, h: 150, fill: 0.7, ...CUSO4 }),
		eL: rect(o.halves ? 189 : 185, 170, o.halves ? 22 : 30, 160, {
			tone: left.tone,
			fill: 0.6,
			width: 2
		}),
		eR: rect(o.halves ? 581 : 585, 170, o.halves ? 38 : 30, 160, {
			tone: 'accent',
			fill: 0.6,
			width: 2
		}),
		w1: segment(200, 170, 200, 100, { width: 2.5 }),
		w2: segment(200, 100, 378, 100, { width: 2.5 }),
		w3: segment(422, 100, 600, 100, { width: 2.5 }),
		w4: segment(600, 100, 600, 170, { width: 2.5 }),
		vm: circle(400, 100, 22, { tone: 'ink' }),
		vmV: text(400, 100, 'V', { size: 18 }),
		read: text(400, 50, `${v} V`, { size: 22, tone: bridge ? 'result' : 'muted' })
	};
	if (o.halves) {
		out.lL1 = text(200, 372, '$\\ce{Zn -> Zn^2+ + 2e-}$', { size: 17 });
		out.lL2 = text(200, 410, 'anode: oxidation', { size: 16, tone: 'accent' });
		out.lR1 = text(600, 372, '$\\ce{Cu^2+ + 2e- -> Cu}$', { size: 17 });
		out.lR2 = text(600, 410, 'cathode: reduction', { size: 16, tone: 'accent' });
	} else {
		out.lL1 = text(200, 378, left.name, { size: 17 });
		out.lL2 = text(200, 405, `$\\ce{${left.salt}(aq)}$`, { size: 17 });
		out.lR1 = text(600, 378, 'copper', { size: 17 });
		out.lR2 = text(600, 405, '$\\ce{CuSO4(aq)}$', { size: 17 });
	}
	if (bridge) {
		out.sb1 = segment(265, 300, 265, 185, { width: 14, tone: 'muted' });
		out.sb2 = segment(265, 185, 535, 185, { width: 14, tone: 'muted' });
		out.sb3 = segment(535, 185, 535, 300, { width: 14, tone: 'muted' });
		out.sbL = text(400, 214, 'salt bridge', { size: 16, tone: 'muted' });
	}
	if (o.flow && left.key !== 'cu') {
		out.f1 = segment(240, 78, 340, 78, { arrow: 'end', tone: 'blue', width: 3 });
		out.f1L = text(290, 60, '$\\ce{e-}$', { size: 18, tone: 'blue' });
		out.f2 = segment(460, 78, 560, 78, { arrow: 'end', tone: 'blue', width: 3 });
		out.sgL = text(170, 140, '−', { size: 26 });
		out.sgR = text(630, 140, '+', { size: 26 });
	}
	if (o.ions) {
		const later = o.ions === 'later';
		const kx = later ? [455, 515] : [320, 440];
		const nx = later ? [285, 345] : [380, 500];
		kx.forEach((x, i) => {
			out[`k${i}`] = counter(x, 185, { r: 8, tone: 'teal', label: '$\\ce{K+}$' });
		});
		nx.forEach((x, i) => {
			out[`n${i}`] = counter(x, 185, { r: 8, tone: 'accent', label: '$\\ce{NO3-}$' });
		});
		if (later) {
			out.ia = segment(360, 245, 300, 245, { arrow: 'end', tone: 'accent', width: 2.5 });
			out.ib = segment(440, 245, 500, 245, { arrow: 'end', tone: 'teal', width: 2.5 });
		}
	}
	return out;
}

function flowScene(revealed: boolean): Entities {
	const out = cell({ flow: revealed });
	if (!revealed) out.q = text(400, 140, 'electrons: which way? ?', { size: 18, tone: 'unknown' });
	return out;
}

const lesson: LessonInput = {
	id: 'galvanic-cells',
	title: 'Galvanic cells: electricity from a reaction',
	summary:
		'Zinc in copper sulfate only gets warm. Put the two halves in separate beakers, join them with a wire, and the same reaction pushes a current.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['balancing-redox', 'reactivity-series'],
	metrics: [
		{ key: 'v', label: 'Voltage' },
		{ key: 'flow', label: 'Electrons flow' },
		{ key: 'zn', label: 'Zinc electrode' }
	],
	goals: [
		{ text: 'Explain how separating two half-reactions makes a current', step: 2 },
		{ text: 'Name the anode and cathode and write their half-equations', step: 4 },
		{ text: 'Explain why a salt bridge is needed', step: 5 },
		{ text: 'Write a cell in cell notation', step: 6 }
	],
	steps: [
		{
			short: 'Wasted heat',
			chapter: 'problem',
			title: 'Same reaction: heat or electricity?',
			body: [
				'Drop zinc into blue copper sulfate solution. The zinc turns brown with copper, the blue fades, and the beaker gets warm: $\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$.',
				'Electrons pass straight from zinc atoms to copper ions where they touch, so the energy comes out as heat. Could you make those electrons travel through a wire and do work on the way?'
			],
			callout: {
				kind: 'tip',
				text: 'Copper sulfate is harmful if swallowed and irritates eyes: wear goggles and wash your hands afterwards.'
			},
			changes: ['+ zinc in copper sulfate', '+ the reaction', '+ the question'],
			metrics: { v: '?', flow: '?', zn: '?' },
			scene: {
				entities: {
					bL: glass('beaker', 200, 340, {
						w: 170,
						h: 170,
						fill: 0.7,
						liquid: '#3b82c4',
						liquidAlpha: 0.25
					}),
					eL: rect(188, 160, 24, 160, { tone: 'muted', fill: 0.6, width: 2 }),
					c0: counter(180, 250, { r: 6, tone: 'accent' }),
					c1: counter(220, 275, { r: 6, tone: 'accent' }),
					c2: counter(180, 300, { r: 6, tone: 'accent' }),
					warm: text(200, 370, 'zinc in copper sulfate: it gets warm', { size: 16 }),
					eq: text(570, 110, '$\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$', { size: 26 }),
					n1: text(570, 170, 'electrons jump straight across', { size: 18, tone: 'muted' }),
					n2: text(570, 205, 'the energy comes out as heat', { size: 18, tone: 'muted' }),
					q: text(570, 290, 'through a wire instead?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Two beakers',
			chapter: 'explore',
			title: 'Separate the halves, then join them',
			body: [
				'Put zinc in zinc sulfate solution and copper in copper sulfate solution, in separate beakers. Join the metals with a wire through a voltmeter. Then dip in a <b>salt bridge</b>: a tube of salt solution joining the two liquids.',
				'Without the bridge, nothing flows. With it, the meter reads <b>1.10 V</b>. This is a <b>galvanic cell</b> (also called a voltaic cell): a redox reaction that pushes electrons round a circuit.'
			],
			callout: {
				kind: 'concept',
				text: 'This zinc–copper cell is the Daniell cell, invented in 1836 and used to power the first telegraphs.'
			},
			changes: [
				'− the single beaker',
				'+ two half-cells, a wire and a voltmeter',
				'+ salt bridge switch'
			],
			metrics: { v: '0.00 V', flow: '?', zn: '?' },
			interact: {
				kind: 'toggle',
				key: 'sb',
				label: 'Salt bridge',
				value: 'out',
				options: [
					{ value: 'out', label: 'out' },
					{ value: 'in', label: 'in' }
				]
			},
			scene: { entities: cell({ bridge: false }) },
			live: (v) => {
				const on = String(v.sb) === 'in';
				return {
					scene: { entities: cell({ bridge: on }) },
					metrics: { v: on ? '1.10 V' : '0.00 V', flow: '?', zn: '?' }
				};
			}
		},
		{
			short: 'Which way?',
			chapter: 'predict',
			title: 'Which way do the electrons flow?',
			body: ['The meter shows a current. Which way do electrons travel along the wire?'],
			revealBody: [
				'<b>From zinc to copper.</b> Zinc is higher in the reactivity series: its atoms give up electrons more readily. They flow through the wire to the copper, where copper ions pick them up.',
				'Electrons leave the zinc, so zinc is the <b>negative</b> electrode; copper is the <b>positive</b> one.'
			],
			callout: {
				kind: 'insight',
				text: 'The more reactive metal is always the electron source, the negative electrode, of a galvanic cell.'
			},
			changes: [
				'~ the salt bridge stays in',
				'~ (after you answer) electron arrows and + and − signs'
			],
			metrics: { v: '1.10 V', flow: '?', zn: '?' },
			predict: {
				question: 'Electrons flow along the wire…',
				choices: [
					{ text: 'from zinc to copper', correct: true },
					{
						text: 'from copper to zinc',
						hint: 'Copper is less reactive: copper atoms hold on to their electrons. It’s copper ions that take electrons.'
					},
					{
						text: 'both ways equally',
						hint: 'Then the meter would read 0. One metal gives up electrons more readily than the other.'
					}
				]
			},
			scene: { entities: flowScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: flowScene(true) },
							metrics: { v: '1.10 V', flow: 'Zn → Cu', zn: '?' }
						}
					: {}
		},
		{
			short: 'Anode and cathode',
			chapter: 'derive',
			title: 'Oxidation at one electrode, reduction at the other',
			body: [
				'At the zinc, atoms lose electrons and dissolve: $\\ce{Zn -> Zn^2+ + 2e-}$. The electrode where <b>oxidation</b> happens is the <b>anode</b>. The zinc slowly gets thinner.',
				'At the copper, ions from the solution gain those electrons: $\\ce{Cu^2+ + 2e- -> Cu}$. The electrode where <b>reduction</b> happens is the <b>cathode</b>. Copper builds up and the blue fades. Add the halves and you get $\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$, the reaction from step 1.'
			],
			callout: {
				kind: 'tip',
				text: 'Name electrodes by what happens there: the anode is where oxidation happens and the cathode is where reduction happens, in every kind of cell.'
			},
			changes: [
				'~ the zinc gets thinner, the copper thicker',
				'+ a half-equation under each beaker',
				'+ the names anode and cathode'
			],
			metrics: { v: '1.10 V', flow: 'Zn → Cu', zn: 'gets thinner' },
			scene: { entities: cell({ flow: true, halves: true }) }
		},
		{
			short: 'Salt bridge',
			chapter: 'explore',
			title: 'Why the salt bridge is needed',
			body: [
				'As zinc dissolves, the left beaker fills with extra $\\ce{Zn^2+}$ ions. As copper ions leave the right beaker, $\\ce{SO4^2-}$ ions are left over. Without help, the charges would build up and stop the flow within moments.',
				'The salt bridge holds potassium nitrate. Its $\\ce{NO3-}$ ions drift towards the zinc side and its $\\ce{K+}$ ions towards the copper side, keeping both liquids neutral. <b>Ions</b> carry the current through the solutions; <b>electrons</b> carry it through the wire.'
			],
			callout: {
				kind: 'warn',
				text: 'Electrons never swim through the solution or the salt bridge. They travel only through the metal wire. In the liquids, the current is carried by moving ions.'
			},
			changes: [
				'− the half-equations',
				'+ potassium and nitrate ions in the bridge',
				'+ time switch'
			],
			metrics: { v: '1.10 V', flow: 'Zn → Cu', zn: 'gets thinner' },
			interact: {
				kind: 'toggle',
				key: 't',
				label: 'Time',
				value: 'start',
				options: [
					{ value: 'start', label: 'at the start' },
					{ value: 'later', label: 'after a while' }
				]
			},
			scene: { entities: cell({ flow: true, ions: 'start' }) },
			live: (v) => ({
				scene: {
					entities: cell({ flow: true, ions: String(v.t) === 'later' ? 'later' : 'start' })
				}
			})
		},
		{
			short: 'Cell notation',
			chapter: 'technique',
			title: 'Writing a cell in one line',
			body: [
				'Drawing the whole cell takes time, so chemists write it in one line. The anode goes on the left, the cathode on the right.',
				'A single line, |, is where a metal meets its solution. The double line, ||, is the salt bridge. Read left to right, it follows the electrons’ story: zinc loses them, copper ions gain them.'
			],
			callout: {
				kind: 'tip',
				text: 'The order is always: anode metal | its ions || cathode ions | cathode metal.'
			},
			changes: ['− the drawing of the cell', '+ cell notation', '+ what each part means'],
			metrics: { v: '1.10 V', flow: 'left → right', zn: 'anode' },
			scene: {
				entities: {
					cn: text(
						400,
						90,
						'$\\ce{Zn(s)} \\mid \\ce{Zn^2+(aq)} \\parallel \\ce{Cu^2+(aq)} \\mid \\ce{Cu(s)}$',
						{ size: 30, w: 700 }
					),
					tbl: table(
						170,
						160,
						[
							['part', 'means'],
							['left end', 'anode: oxidation, −'],
							['|', 'a metal meets its solution'],
							['||', 'the salt bridge'],
							['right end', 'cathode: reduction, +']
						],
						{ colW: [150, 310], rowH: 44, size: 18 }
					)
				}
			}
		},
		{
			short: 'Other metals',
			chapter: 'explore',
			title: 'Swap the zinc for another metal',
			body: [
				'Keep the copper half-cell and change the other metal. Try each one and watch the meter.',
				'The further apart the two metals are in the reactivity series, the <b>bigger the voltage</b>. Copper against copper gives nothing: there is no difference to push the electrons.'
			],
			callout: {
				kind: 'concept',
				text: 'Each half-cell has its own push on electrons. The voltage measures the difference between the two pushes. The next lesson puts a number on each one.'
			},
			changes: ['− the cell notation', '+ the cell again', '+ metal switch'],
			metrics: { v: '1.10 V', flow: 'Zn → Cu', zn: '?' },
			interact: {
				kind: 'toggle',
				key: 'metal',
				label: 'Left metal',
				value: 'zn',
				options: METALS.map((m) => ({ value: m.key, label: m.name }))
			},
			scene: { entities: cell({ flow: true }) },
			live: (v) => {
				const m = METALS.find((x) => x.key === String(v.metal)) ?? ZN;
				return {
					scene: { entities: cell({ flow: true, left: m }) },
					metrics: {
						v: `${m.v} V`,
						flow: m.key === 'cu' ? 'none' : `${m.sym} → Cu`,
						zn: '?'
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>galvanic cell</b> keeps the two halves of a redox reaction apart, so electrons must flow through a wire.</li><li>The <b>anode</b> is where oxidation happens; in a galvanic cell it is the negative electrode, the more reactive metal.</li><li>The <b>cathode</b> is where reduction happens; here it is positive.</li><li>Electrons flow through the wire; ions flow through the solutions and the <b>salt bridge</b>, which keeps them neutral.</li><li>Cell notation: $\\ce{Zn(s)} \\mid \\ce{Zn^2+(aq)} \\parallel \\ce{Cu^2+(aq)} \\mid \\ce{Cu(s)}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: give every half-cell its own voltage, and predict any cell before you build it.'
			},
			changes: ['− the cell', '+ recap card', '+ the cell in one line'],
			metrics: { v: '1.10 V', flow: 'Zn → Cu', zn: 'anode' },
			scene: {
				entities: {
					rules: panel(
						150,
						60,
						500,
						[
							'two halves apart: electrons take the wire',
							'anode: oxidation (−, more reactive metal)',
							'cathode: reduction (+)',
							'salt bridge: ions keep both sides neutral',
							'further apart in the series: more volts'
						],
						{ title: 'Rules', size: 18 }
					),
					cn: text(
						400,
						340,
						'$\\ce{Zn(s)} \\mid \\ce{Zn^2+(aq)} \\parallel \\ce{Cu^2+(aq)} \\mid \\ce{Cu(s)}$',
						{ size: 26, w: 700 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A cell is made from a magnesium half-cell and a copper half-cell. Which electrode is the anode?',
			choices: [
				{ text: 'copper, the negative electrode' },
				{ text: 'magnesium, the positive electrode' },
				{ text: 'copper, the positive electrode' },
				{ text: 'magnesium, the negative electrode', correct: true }
			],
			explain:
				'Magnesium is the more reactive metal, so it is oxidised: it is the anode, and in a galvanic cell the anode is negative.'
		},
		{
			kind: 'choice',
			question: 'What carries the current through the salt bridge?',
			choices: [
				{ text: 'electrons' },
				{ text: 'ions', correct: true },
				{ text: 'water molecules' },
				{ text: 'nothing: it only stops the liquids mixing' }
			],
			explain:
				'Electrons flow only through the wire. In the salt bridge and the solutions, moving ions carry the charge and keep both sides neutral.'
		},
		{
			kind: 'number',
			question:
				'In a zinc–copper cell, 1.308 g of zinc dissolves (0.0200 mol). What mass of copper is deposited? (Cu = 63.5)',
			answer: 1.27,
			tolerance: 0.01,
			unit: 'g',
			explain:
				'$\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$ is 1 : 1, so 0.0200 mol of copper forms: $0.0200 \\times 63.5 = 1.27$ g.'
		}
	]
};

export default lesson;
