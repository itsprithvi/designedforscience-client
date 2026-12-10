import type { Entity } from '@dfs/engine';
import { atom } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/lithium-battery.md
 * The phone battery is a rect with text (as in batteries-and-fuel-cells);
 * the 1 g lumps are squares drawn to scale; the lithium atom and ion are the
 * kit's atom; the energy bars are rects whose length is in proportion to the
 * energy per gram.
 *
 * Numbers (checked with python3): Li 6.9 g/mol, E°(Li⁺/Li) = −3.04 V,
 * E°(Cu²⁺/Cu) = +0.34 V, F = 96,500 C/mol, lithium-ion about 3.7 V.
 * Li → Li⁺ + e⁻. 1 g Li = 0.145 mol → 96,500 / 6.9 = 13,986 ≈ 14,000 C/g;
 * 1 mAh = 3.6 C, so 3,885 ≈ 3,900 mAh/g. n F / M: Mg 7,942 C/g (2,206 mAh),
 * Zn 2,951 (820), Fe 3,459 (961), Pb 932. Li / Zn = 4.74; 65.4 / 6.9 = 9.5.
 * With copper: Li 3.38 V, Mg 2.71, Zn 1.10, Fe 0.78; energy = charge × voltage:
 * 47, 22, 3.2, 2.7 kJ/g (Li / Zn = 14.5). Phone 4,000 mAh (typical) × 3.6 =
 * 14,400 C → 0.149 mol e⁻ → × 6.9 = 1.03 g. Wrong: 4000 / 14,000 = 0.29.
 * Lumps (Pb 11.3, Zn 7.1, Li 0.53 g/cm³; 60 px per cm): sides 27, 31, 74.
 */

type Entities = Record<string, Entity>;

/** The flat phone battery on the left. */
function phone(o: { tone?: 'blue' | 'accent'; label: string }): Entities {
	return {
		ph: rect(80, 110, 150, 240, { tone: o.tone ?? 'blue', fill: 0.3, width: 2 }),
		phV: text(155, 210, '3.7 V', { size: 20 }),
		phC: text(155, 250, '4,000 mAh', { size: 17 }),
		phL: text(155, 385, o.label, { size: 16 })
	};
}

// ── Step 2: three 1 g lumps ────────────────────────────────────────────────
const LUMPS = [
	{ k: 'pb', x: 150, s: 27, tone: 'muted', name: 'lead', M: '207.2', q: 'about 930 C' },
	{ k: 'zn', x: 400, s: 31, tone: 'teal', name: 'zinc', M: '65.4', q: 'about 2,950 C' },
	{ k: 'li', x: 650, s: 74, tone: 'accent', name: 'lithium', M: '6.9', q: 'about 14,000 C' }
] as const;

function lumps(revealed: boolean): Entities {
	const e: Entities = {
		top: text(400, 70, 'each lump is 1 g, drawn to scale', { size: 17, tone: 'muted' })
	};
	for (const l of LUMPS) {
		e[l.k] = rect(l.x - l.s / 2, 250 - l.s, l.s, l.s, { tone: l.tone, fill: 0.6, width: 2 });
		e[`${l.k}L`] = text(l.x, 285, `1 g of ${l.name}`, { size: 17 });
		e[`${l.k}M`] = text(l.x, 312, `${l.M} g/mol`, { size: 15, tone: 'muted' });
		e[`${l.k}Q`] = revealed
			? text(l.x, 360, l.q, { size: 19, tone: l.k === 'li' ? 'result' : undefined })
			: text(l.x, 360, '? C', { size: 20, tone: 'unknown' });
	}
	return e;
}

// ── Step 3: one electron per atom ──────────────────────────────────────────
function electron(): Entities {
	return {
		eq: text(400, 50, '$\\ce{Li -> Li+ + e-}$', { size: 24 }),
		la: atom(100, 190, [2, 1], { nucleus: 'Li' }),
		arr: segment(175, 190, 212, 190, { width: 3, arrow: 'end' }),
		ion: atom(272, 190, [2], { nucleus: 'Li', charge: '+' }),
		plus: text(362, 190, '+', { size: 22 }),
		el: counter(395, 190, { r: 14, tone: 'blue', text: 'e' }),
		laL: text(100, 285, 'lithium atom', { size: 16 }),
		ionL: text(272, 285, 'lithium ion', { size: 16 }),
		elL: text(395, 285, 'electron', { size: 16 }),
		zn1: text(225, 345, 'zinc: $2 \\times 96{,}500 \\div 65.4 \\approx 2{,}950$ C per gram', {
			size: 16,
			tone: 'muted'
		}),
		zn2: text(225, 375, '= about 820 mAh per gram', { size: 16, tone: 'muted' }),
		work: panel(
			450,
			80,
			320,
			[
				'$1 \\div 6.9 = 0.145$ mol of Li atoms',
				'so 0.145 mol of electrons',
				'$0.145 \\times 96{,}500 \\approx 14{,}000$ C',
				'1 mAh $= 0.001 \\times 3600 = 3.6$ C',
				'$14{,}000 \\div 3.6 \\approx 3{,}900$ mAh'
			],
			{ title: 'One gram of lithium', size: 17, highlight: 4 }
		)
	};
}

// ── Step 4: four metals paired with copper ─────────────────────────────────
const METALS = {
	li: {
		name: 'lithium',
		E: '-3.04',
		M: '6.9',
		n: 1,
		C: '14,000',
		mAh: '3,900',
		cell: '3.38',
		kJ: 47.3,
		kJt: '47'
	},
	mg: {
		name: 'magnesium',
		E: '-2.37',
		M: '24.3',
		n: 2,
		C: '7,940',
		mAh: '2,200',
		cell: '2.71',
		kJ: 21.5,
		kJt: '22'
	},
	zn: {
		name: 'zinc',
		E: '-0.76',
		M: '65.4',
		n: 2,
		C: '2,950',
		mAh: '820',
		cell: '1.10',
		kJ: 3.25,
		kJt: '3.2'
	},
	fe: {
		name: 'iron',
		E: '-0.44',
		M: '55.8',
		n: 2,
		C: '3,460',
		mAh: '960',
		cell: '0.78',
		kJ: 2.7,
		kJt: '2.7'
	}
} as const;
type MetalKey = keyof typeof METALS;
const ORDER: MetalKey[] = ['li', 'mg', 'zn', 'fe'];

function compare(key: MetalKey) {
	const m = METALS[key];
	const cap = m.name[0]!.toUpperCase() + m.name.slice(1);
	const e: Entities = {
		chartT: text(250, 70, 'energy per gram of metal, paired with copper', { size: 16 }),
		foot1: text(250, 355, 'counting the metal only: a whole cell,', { size: 15, tone: 'muted' }),
		foot2: text(250, 380, 'with its case and other chemicals, stores far less', {
			size: 15,
			tone: 'muted'
		}),
		work: panel(
			465,
			90,
			310,
			[
				`$E^\\circ = ${m.E}$ V, ${m.M} g/mol, ${m.n} $\\ce{e-}$`,
				`charge: ${m.C} C per gram`,
				`= ${m.mAh} mAh per gram`,
				`$E^\\circ_{cell} = 0.34 - (${m.E}) = ${m.cell}$ V`,
				`energy: $${m.C.replace(',', '{,}')} \\times ${m.cell} \\approx ${m.kJt}$ kJ`
			],
			{ title: `${cap} paired with copper`, size: 16, highlight: 4 }
		)
	};
	ORDER.forEach((k, i) => {
		const b = METALS[k];
		const y = 120 + i * 58;
		const w = Math.max(4, (b.kJ / 47.3) * 260);
		e[`n_${k}`] = text(125, y, b.name, { size: 16, anchor: 'end' });
		e[`b_${k}`] = rect(135, y - 15, w, 30, {
			tone: k === key ? 'accent' : 'muted',
			fill: k === key ? 0.7 : 0.35,
			width: 1.5
		});
		e[`v_${k}`] = text(135 + w + 10, y, `${b.kJt} kJ`, { size: 16, anchor: 'start' });
	});
	return {
		scene: { entities: e },
		metrics: { q: `${m.mAh} mAh/g`, v: `${m.cell} V`, li: '?' }
	};
}

// ── Step 5: lithium for a phone's charge ───────────────────────────────────
function phoneSum(revealed: boolean): Entities {
	const e: Entities = {
		...phone({ label: '4,000 mAh (typical)' }),
		work: panel(
			300,
			90,
			470,
			revealed
				? [
						'$4{,}000 \\times 3.6 = 14{,}400$ C',
						'$14{,}400 \\div 96{,}500 = 0.149$ mol $\\ce{e-}$',
						'$0.149 \\times 6.9 = 1.03$ g of lithium'
					]
				: [
						'4,000 mAh $= 4{,}000 \\times 3.6 = ?$ C',
						'mol $\\ce{e-}$ = ? $\\div 96{,}500$',
						'mass of lithium = ? g'
					],
			{ title: 'Work it out', size: 18, highlight: revealed ? 2 : undefined }
		)
	};
	if (revealed) {
		// 1.03 g of lithium is 1.9 cm³: a cube about 1.24 cm on a side (74 px).
		e.lump = rect(400, 280, 74, 74, { tone: 'accent', fill: 0.6, width: 2 });
		e.lumpL = text(500, 317, 'about 1 g of lithium', { size: 17, tone: 'result', anchor: 'start' });
	}
	return e;
}

const SAFETY = [
	'don’t puncture, crush or bend a cell',
	'don’t leave it in the sun or a hot car',
	'don’t charge a swollen or damaged cell',
	'use the charger made for it',
	'recycle it; never put it in the bin'
];

const RULES = [
	'$\\ce{Li -> Li+ + e-}$: 1 electron per atom',
	'6.9 g/mol: the most atoms per gram',
	'$96{,}500 \\div 6.9 \\approx 14{,}000$ C per gram',
	'$14{,}000 \\div 3.6 \\approx 3{,}900$ mAh per gram',
	'$E^\\circ = -3.04$ V: the biggest push'
];

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['electrode-potentials', 'batteries-and-fuel-cells'],
	lesson: {
		id: 'lithium-battery',
		title: 'Why phone batteries use lithium',
		summary:
			'Lithium is the lightest metal and the most eager to give away electrons. Count the charge in one gram and see why your phone runs on it.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'q', label: 'Charge per gram' },
			{ key: 'v', label: 'Voltage' },
			{ key: 'li', label: 'Lithium needed' }
		],
		steps: [
			{
				short: 'A phone battery',
				chapter: 'problem',
				title: 'What makes lithium so special?',
				body: [
					'Almost every phone runs on a lithium-ion battery: about 3.7 V from one thin, flat cell. Older batteries used zinc or lead instead.',
					'Lithium sits at the very bottom of the electrochemical series, and it is the lightest metal there is. <b>How much charge can one gram of lithium give?</b>'
				],
				callout: {
					kind: 'concept',
					text: 'The battery’s label often says "mAh", milliamp-hours. It tells you how much charge the battery can deliver before it is flat.'
				},
				changes: ['+ a phone battery', '+ what we know and what we want'],
				metrics: { q: '?', v: '3.7 V', li: '?' },
				scene: {
					entities: {
						...phone({ label: 'a phone battery (typical)' }),
						know: panel(
							300,
							80,
							470,
							[
								'phone battery: about 3.7 V',
								'lithium: $E^\\circ = -3.04$ V',
								'lithium: 6.9 g/mol, the lightest metal',
								'$F = 96{,}500$ C per mole of electrons',
								'charge from 1 g of lithium: ?'
							],
							{ title: 'What we know', size: 18, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Which gram gives the most electrons?',
				body: [
					'Each metal gives away electrons as the cell runs. Lead and zinc atoms give 2 electrons each; a lithium atom gives only 1.',
					'Here are three lumps, each weighing exactly 1 g. Lithium is so light that 1 g of it is a big lump: it floats on oil. Which gram can give away the most electrons?'
				],
				revealBody: [
					'<b>Lithium, by far.</b> Its atoms are the lightest of any metal, so a gram holds the most of them, and each gives up one electron: about 14,000 C per gram, almost five times as much as zinc.'
				],
				changes: [
					'− the battery and the panel',
					'+ three 1 g lumps',
					'~ (after you answer) the charge from each'
				],
				metrics: { q: '?', v: '3.7 V', li: '?' },
				predict: {
					question: 'The most electrons come from…',
					choices: [
						{
							text: '1 g of lead: heavy atoms, more stuff',
							hint: 'Heavy atoms mean fewer atoms in each gram. 1 g of lead is only $1 \\div 207.2 = 0.0048$ mol of atoms.'
						},
						{
							text: '1 g of zinc: 2 electrons per atom',
							hint: 'Zinc gives 2 electrons per atom, but its atoms are 9.5 times heavier than lithium’s, so a gram holds far fewer of them.'
						},
						{ text: '1 g of lithium', correct: true },
						{
							text: 'all the same: a gram is a gram',
							hint: 'The same mass doesn’t mean the same number of atoms. The lighter the atoms, the more of them in each gram.'
						}
					]
				},
				scene: { entities: lumps(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: lumps(true) },
								metrics: { q: '14,000 C/g', v: '3.7 V', li: '?' }
							}
						: {}
			},
			{
				short: 'Count the charge',
				chapter: 'derive',
				title: 'One gram of lithium, in coulombs and mAh',
				body: [
					'Each lithium atom gives one electron: $\\ce{Li -> Li+ + e-}$. One gram is $1 \\div 6.9 = 0.145$ mol of atoms, so 0.145 mol of electrons. Every mole of electrons carries 96,500 C, so that is about <b>14,000 C per gram</b>.',
					'Battery labels use milliamp-hours: 1 milliamp (0.001 A) flowing for an hour (3600 s). Charge is current × time, so 1 mAh is 3.6 C, and one gram of lithium gives about <b>3,900 mAh</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'More electrons per atom doesn’t win. Zinc gives 2 electrons per atom and lithium only 1, but zinc atoms are 9.5 times heavier ($65.4 \\div 6.9$). Per gram, lithium gives almost five times the charge.'
				},
				changes: ['− the lumps', '+ a lithium atom giving its electron', '+ the working'],
				metrics: { q: '3,900 mAh/g', v: '3.7 V', li: '?' },
				scene: { entities: electron() }
			},
			{
				short: 'Compare metals',
				chapter: 'explore',
				title: 'Charge and push together',
				body: [
					'Charge is only half the story. The voltage is the push on each electron, the gap between two electrode potentials. The energy a cell gives is <b>charge × voltage</b>: one coulomb pushed by one volt gives one joule.',
					'Switch between metals, each paired with a copper half-cell. Lithium gives the most charge per gram and the biggest voltage, so it wins twice: about 14 times the energy of zinc, gram for gram.'
				],
				callout: {
					kind: 'tip',
					text: 'Magnesium gives a fair amount of charge too, but its push is weaker and it is hard to make it recharge well. Lithium is the best on both counts.'
				},
				changes: [
					'− the atoms and the working',
					'+ energy bars for four metals',
					'+ a metal switch'
				],
				metrics: compare('li').metrics,
				interact: {
					kind: 'toggle',
					key: 'metal',
					label: 'Metal',
					value: 'li',
					options: ORDER.map((k) => ({ value: k, label: METALS[k].name }))
				},
				scene: compare('li').scene,
				live: (vars) => {
					const k = String(vars.metal);
					return compare(k in METALS ? (k as MetalKey) : 'li');
				}
			},
			{
				short: 'Inside your phone',
				chapter: 'technique',
				title: 'How much lithium carries a phone’s charge?',
				body: [
					'A typical phone battery holds 4,000 mAh. How many grams of lithium give up that much charge?',
					'Change mAh to coulombs, then to moles of electrons, then to grams of lithium (one electron per atom).'
				],
				revealBody: [
					'<b>About 1 g.</b> $4{,}000 \\times 3.6 = 14{,}400$ C, which is $14{,}400 \\div 96{,}500 = 0.149$ mol of electrons and of lithium atoms: $0.149 \\times 6.9 = 1.03$ g. Or in one step: $4{,}000 \\div 3{,}900 \\approx 1.0$ g.',
					'The whole battery weighs about 50 g (a typical figure). The graphite, the metal oxide, the liquid and the case make up most of it, and real cells hold extra lithium that never moves.'
				],
				changes: [
					'− the bars',
					'+ the phone battery',
					'+ working from mAh to grams',
					'~ (after you answer) the lithium it needs'
				],
				metrics: { q: '3,900 mAh/g', v: '3.7 V', li: '?' },
				interact: {
					kind: 'input',
					prompt: 'Lithium needed: … g',
					answer: 1.03,
					tolerance: 0.05,
					hints: [
						{
							values: [0.29, 0.286, 0.3],
							text: 'Change mAh to coulombs first: $4{,}000 \\times 3.6 = 14{,}400$ C.'
						},
						{
							values: [0.149, 0.15],
							text: 'That is moles of electrons, and of lithium atoms. Multiply by 6.9 g/mol to get grams.'
						},
						{
							values: [14400],
							text: 'That is the charge in coulombs. Divide by 96,500 to get moles of electrons.'
						}
					],
					otherHint: '$4{,}000 \\times 3.6$ C, divide by 96,500, then multiply by 6.9 g/mol.'
				},
				scene: { entities: phoneSum(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: phoneSum(true) },
								metrics: { q: '3,900 mAh/g', v: '3.7 V', li: '1.03 g' }
							}
						: {}
			},
			{
				short: 'Handle with care',
				chapter: 'insight',
				title: 'Lots of energy in a small space',
				body: [
					'The same things that make lithium great make its batteries need care. A lot of energy is packed into very little mass, and the liquid inside that carries the ions can burn.',
					'If a cell is pierced, crushed or overheated, its two electrodes can touch inside. The cell then heats itself up faster and faster and can catch fire.'
				],
				callout: {
					kind: 'warn',
					text: 'Never puncture, crush, overheat or charge a damaged or swollen lithium cell. If a battery swells, gets hot or smells odd, stop using it, keep it away from anything that burns, and tell an adult.'
				},
				changes: ['− the working', '~ the battery, as a warning', '+ safety rules'],
				metrics: { q: '3,900 mAh/g', v: '3.7 V', li: '1.03 g' },
				scene: {
					entities: {
						...phone({ tone: 'accent', label: 'swollen, hot or smelly? stop' }),
						safe: panel(300, 80, 470, SAFETY, { title: 'Battery safety', size: 18 })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Lithium is the lightest metal (6.9 g/mol), so a gram holds the most atoms, and each gives one electron.</li><li>One gram gives $96{,}500 \\div 6.9 \\approx 14{,}000$ C, about 3,900 mAh: almost five times zinc.</li><li>Its $E^\\circ$ of −3.04 V gives the biggest push, so lithium cells give about 3.7 V.</li><li>Energy = charge × voltage, so lithium wins twice. Treat its batteries with care.</li><li>Chemistry used: electrode potentials; batteries and fuel cells.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'A phone’s whole day of charge is carried by about one gram of lithium ions, shuttling back and forth hundreds of times.'
				},
				changes: ['− the safety rules', '+ the rules'],
				metrics: { q: '3,900 mAh/g', v: '3.7 V', li: '1.03 g' },
				scene: {
					entities: {
						...phone({ label: 'charge of about 1 g of lithium' }),
						rules: panel(300, 80, 470, RULES, { title: 'Rules', size: 17 })
					}
				}
			}
		]
	}
};

export default study;
