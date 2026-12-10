import type { Entity } from '@dfs/engine';
import { atom, cellCentre, molecule, periodicTable } from '@dfs/kit-chem-2d';
import { chart, circle, counter, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/09-electronegativity.md
 * Pauling values (1 dp), as in the other chemistry lessons: H 2.1, C 2.5, N 3.0, O 3.5,
 * F 4.0, Na 0.9, Cl 3.0, Br 2.8, I 2.5, Cs 0.7 …
 * Differences: H–Cl 0.9, Na–Cl 2.1, O–Cl 0.5, O–H 1.4.
 * Shared pair at x = 400 + 120 × Δ / 2.1.
 */

type Entities = Record<string, Entity>;

const EN: Record<string, number> = {
	H: 2.1,
	Li: 1.0,
	Be: 1.5,
	B: 2.0,
	C: 2.5,
	N: 3.0,
	O: 3.5,
	F: 4.0,
	Na: 0.9,
	Mg: 1.2,
	Al: 1.5,
	Si: 1.8,
	P: 2.1,
	S: 2.5,
	Cl: 3.0,
	K: 0.8,
	Ca: 1.0,
	Ga: 1.6,
	Ge: 1.8,
	As: 2.0,
	Se: 2.4,
	Br: 2.8,
	Rb: 0.8,
	I: 2.5,
	Cs: 0.7
};
const NOBLE = ['He', 'Ne', 'Ar', 'Kr'];
const f1 = (v: number) => v.toFixed(1);

const heatOf = (syms: string[]) => {
	const h: Record<string, number> = {};
	for (const s of syms) if (EN[s] !== undefined) h[s] = Math.round((EN[s] / 4) * 100) / 100;
	return h;
};

const MAIN4 = [
	'H',
	'Li',
	'Be',
	'B',
	'C',
	'N',
	'O',
	'F',
	'Na',
	'Mg',
	'Al',
	'Si',
	'P',
	'S',
	'Cl',
	'K',
	'Ca',
	'Ga',
	'Ge',
	'As',
	'Se',
	'Br'
];

/** Two atoms and the shared pair between them (not to scale). */
function pairScene(left: 'H' | 'Na', right: 'H' | 'Cl', known: boolean): Entities {
	const d = known ? Math.abs(EN[right]! - EN[left]!) : 0;
	const px = 400 + (120 * d) / 2.1;
	const lr = left === 'Na' ? 60 : 32;
	const rr = right === 'Cl' ? 52 : 32;
	return {
		left: circle(260, 210, lr, { tone: left === 'Na' ? 'blue' : 'muted', filled: true }),
		leftS: text(260, 135, left, { size: 20 }),
		right: circle(540, 210, rr, { tone: right === 'Cl' ? 'given' : 'muted', filled: true }),
		rightS: text(540, 135, right, { size: 20 }),
		e1: counter(px, 200, { r: 6, tone: 'blue' }),
		e2: counter(px, 220, { r: 6, tone: 'blue' })
	};
}

// ── step 1 ───────────────────────────────────────────────────────────────────
function tug(): Entities {
	return {
		...pairScene('H', 'Cl', false),
		pairT: text(400, 170, 'shared pair', { size: 16 }),
		pairQ: text(400, 255, '?', { size: 24, tone: 'unknown' }),
		pullL: segment(220, 210, 130, 210, { width: 3, arrow: 'end', tone: 'muted' }),
		pullR: segment(600, 210, 690, 210, { width: 3, arrow: 'end', tone: 'muted' }),
		q: text(400, 380, 'Does the pair stay in the middle?', { size: 19, tone: 'unknown' }),
		note: text(400, 415, 'not to scale', { size: 14, tone: 'muted' })
	};
}

// ── step 2: the Pauling scale ────────────────────────────────────────────────
function scale(): Entities {
	const pt = periodicTable(176, 60, {
		layout: 'main',
		periods: 4,
		cell: 56,
		show: 'blank',
		heat: heatOf(MAIN4),
		heatTone: 'accent'
	});
	const e: Entities = { pt };
	for (const s of [...MAIN4, ...NOBLE]) {
		const c = cellCentre(pt, s);
		if (!c) continue;
		e[`s${s}`] = text(c[0], c[1] - 10, s, { size: 16 });
		e[`v${s}`] = text(c[0], c[1] + 13, EN[s] === undefined ? '—' : f1(EN[s]), {
			size: 15,
			bold: false
		});
	}
	e.top = text(400, 330, 'fluorine 4.0 is the strongest puller', { size: 18, tone: 'result' });
	e.noble = text(400, 370, 'noble gases: no value', { size: 16, tone: 'muted' });
	return e;
}

// ── step 3: across and down ──────────────────────────────────────────────────
const SETS: Record<string, { head: string; syms: string[]; trend: string; a: string; en: string }> =
	{
		p2: {
			head: 'period 2: lithium → fluorine',
			syms: ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'],
			trend: 'across: rises',
			a: 'Li → F',
			en: '1.0 → 4.0'
		},
		p3: {
			head: 'period 3: sodium → chlorine',
			syms: ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'],
			trend: 'across: rises',
			a: 'Na → Cl',
			en: '0.9 → 3.0'
		},
		g17: {
			head: 'group 17: fluorine → iodine',
			syms: ['F', 'Cl', 'Br', 'I'],
			trend: 'down: falls',
			a: 'F → I',
			en: '4.0 → 2.5'
		},
		g1: {
			head: 'group 1: lithium → caesium',
			syms: ['Li', 'Na', 'K', 'Rb', 'Cs'],
			trend: 'down: falls',
			a: 'Li → Cs',
			en: '1.0 → 0.7'
		}
	};

function trends(key: string) {
	const s = SETS[key] ?? SETS.p2!;
	return {
		scene: {
			entities: {
				head: text(400, 50, s.head, { size: 20 }),
				enc: chart(140, 100, 520, 240, s.syms, [s.syms.map((x) => EN[x]!)], {
					max: 4,
					ticks: 1,
					marks: s.syms.map((x) => f1(EN[x]!)),
					tones: [key.startsWith('g') ? 'blue' : 'given']
				}),
				trend: text(400, 400, s.trend, { size: 19, tone: 'result' })
			}
		},
		metrics: { a: s.a, en: s.en, diff: '?', bond: '?' }
	};
}

// ── step 4: why ──────────────────────────────────────────────────────────────
function whyScene(): Entities {
	const core = (x: number, r: number, lab: string) =>
		atom(x, 180, [8], { nucleus: '+7', r0: r, nucleusR: 20, nucleusTone: 'accent', label: lab });
	return {
		f: core(220, 38, 'fluorine: 4.0'),
		cl: core(560, 59, 'chlorine: 3.0'),
		fR: segment(220, 180, 220, 142, { width: 2, arrow: 'end', tone: 'result' }),
		fRL: text(262, 130, '64 pm', { size: 15, tone: 'result' }),
		clR: segment(560, 180, 560, 121, { width: 2, arrow: 'end', tone: 'result' }),
		clRL: text(602, 108, '99 pm', { size: 15, tone: 'result' }),
		w1: text(400, 340, 'same core charge +7: closer pair → stronger pull', { size: 17 }),
		w2: text(400, 385, 'across a period: bigger core charge → stronger pull', {
			size: 17,
			tone: 'result'
		})
	};
}

// ── step 5: oxygen or chlorine ───────────────────────────────────────────────
function oxCl(revealed: boolean) {
	const card = (x: number, sym: string, where: string, v: string, win: boolean) => ({
		[`card${sym}`]: rect(x, 90, 200, 180, {
			tone: win ? 'result' : 'muted',
			fill: 0.08,
			width: win ? 3.5 : 2
		}),
		[`sym${sym}`]: text(x + 100, 150, sym, { size: 36 }),
		[`where${sym}`]: text(x + 100, 205, where, { size: 15 }),
		[`val${sym}`]: text(x + 100, 245, revealed ? v : '?', {
			size: 22,
			tone: revealed ? 'result' : 'unknown'
		})
	});
	const e: Entities = {
		...card(150, 'O', 'group 16, period 2', '3.5', revealed),
		...card(450, 'Cl', 'group 17, period 3', '3.0', false)
	};
	if (revealed) {
		e.oWhy = text(250, 300, 'core +6, shell 2', { size: 16 });
		e.clWhy = text(550, 300, 'core +7, shell 3', { size: 16 });
		e.win = text(400, 370, 'the closer pair wins', { size: 19, tone: 'result' });
	}
	return {
		scene: { entities: e },
		metrics: revealed
			? { a: 'O, Cl', en: '3.5, 3.0', diff: '0.5', bond: '—' }
			: { a: 'O, Cl', en: '?', diff: '?', bond: '—' }
	};
}

// ── step 6: where the pair sits ──────────────────────────────────────────────
function bondType(key: string) {
	const k = ['HH', 'HCl', 'NaCl'].includes(key) ? key : 'HCl';
	const left = k === 'NaCl' ? 'Na' : 'H';
	const right = k === 'HH' ? 'H' : 'Cl';
	const d = Math.abs(EN[right]! - EN[left]!);
	const e: Entities = {
		...pairScene(left, right, true),
		diff: text(400, 340, `difference: ${f1(d)}`, { size: 18 }),
		verdict: text(
			400,
			385,
			k === 'HH'
				? 'shared equally'
				: k === 'HCl'
					? 'shared unequally: a polar bond'
					: 'pair handed over: ions',
			{ size: 19, tone: 'result' }
		)
	};
	if (k === 'HCl') {
		e.qL = text(260, 290, 'δ+', { size: 20 });
		e.qR = text(540, 290, 'δ−', { size: 20 });
	}
	if (k === 'NaCl') {
		e.qL = text(260, 300, '$\\ce{Na+}$', { size: 20 });
		e.qR = text(540, 300, '$\\ce{Cl-}$', { size: 20 });
	}
	return {
		scene: { entities: e },
		metrics: {
			a: `${left}, ${right}`,
			en: `${f1(EN[left]!)}, ${f1(EN[right]!)}`,
			diff: f1(d),
			bond: k === 'HH' ? 'in the middle' : k === 'HCl' ? 'nearer Cl' : 'on Cl: ions'
		}
	};
}

// ── step 7: water ────────────────────────────────────────────────────────────
function water(revealed: boolean) {
	return {
		scene: {
			entities: {
				w: molecule(400, 170, 'water', {
					mode: 'ball',
					spread: 2,
					r: 26,
					charges: revealed ? ['δ−', 'δ+', 'δ+'] : undefined,
					chargeAngles: [0, 225, 315]
				}),
				vO: text(660, 140, 'O: 3.5', { size: 18 }),
				vH: text(660, 180, 'H: 2.1', { size: 18 }),
				d: text(
					400,
					330,
					revealed ? 'difference = 3.5 − 2.1 = 1.4: polar, O is δ−' : 'difference = ?',
					{ size: 19, tone: revealed ? 'result' : 'unknown' }
				)
			}
		},
		metrics: revealed
			? { a: 'O, H', en: '3.5, 2.1', diff: '1.4', bond: 'nearer O' }
			: { a: 'O, H', en: '3.5, 2.1', diff: '?', bond: '?' }
	};
}

// ── step 8: recap ────────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		pt: periodicTable(216, 70, {
			layout: 'main',
			periods: 4,
			cell: 46,
			heat: heatOf(MAIN4),
			heatTone: 'accent',
			highlight: ['F']
		}),
		across: segment(216, 285, 584, 285, { width: 2.5, arrow: 'end' }),
		acrossT: text(400, 310, 'across a period: rises', { size: 17 }),
		up: segment(195, 250, 195, 75, { width: 2.5, arrow: 'end' }),
		upT1: text(110, 150, 'up a group:', { size: 17 }),
		upT2: text(110, 175, 'rises', { size: 17 }),
		guide: text(
			400,
			370,
			'difference: 0 shared equally · about 0.5–2 polar · above about 2 ionic',
			{
				size: 16,
				w: 720
			}
		),
		noble: text(400, 410, 'noble gases: no value', { size: 15, tone: 'muted' })
	};
}

const lesson: LessonInput = {
	id: 'electronegativity',
	title: 'Electronegativity: who pulls harder',
	summary:
		'In a covalent bond two atoms share a pair of electrons, like two teams on one rope. Electronegativity tells you which atom pulls harder, and by how much.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['ionisation-energy', 'atomic-radius'],
	metrics: [
		{ key: 'a', label: 'Atoms' },
		{ key: 'en', label: 'Electronegativity' },
		{ key: 'diff', label: 'Difference' },
		{ key: 'bond', label: 'Shared pair' }
	],
	goals: [
		{ text: 'Define electronegativity and read values on the Pauling scale', step: 2 },
		{ text: 'Describe how electronegativity changes across a period and down a group', step: 3 },
		{ text: 'Explain the trends with core charge and distance', step: 4 },
		{ text: 'Use the electronegativity difference to say where a shared pair sits', step: 6 },
		{ text: 'Calculate the electronegativity difference for a bond', step: 7 }
	],
	steps: [
		{
			short: 'Tug of war',
			chapter: 'problem',
			title: 'Who pulls the shared pair harder?',
			body: [
				'In a hydrogen chloride molecule, H–Cl, the two atoms share a pair of electrons. That shared pair is the bond. Both nuclei pull on it, like two teams pulling on one rope in a tug of war.',
				'Do they pull equally, so the pair sits in the middle? Or does one atom win? To answer, you need a number for <b>how hard each atom pulls</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The pull an atom has on a shared pair of electrons is its <b>electronegativity</b>.'
			},
			changes: ['+ hydrogen and chlorine', '+ the shared pair, position unknown'],
			metrics: { a: 'H, Cl', en: '?', diff: '?', bond: '?' },
			scene: { entities: tug() }
		},
		{
			short: 'Pauling’s scale',
			chapter: 'insight',
			title: 'A number for the pull: the Pauling scale',
			body: [
				'The <b>electronegativity</b> of an atom is how strongly it pulls the shared pair of electrons in a bond towards itself. In 1932 Linus Pauling worked out numbers for it from the energies of bonds. On his scale fluorine, the strongest puller, is 4.0 and caesium (cesium), the weakest, is 0.7.',
				'Chlorine is 3.0 and hydrogen is 2.1, so in H–Cl the chlorine pulls harder. Electronegativity has no unit: it only compares atoms.'
			],
			callout: {
				kind: 'concept',
				text: 'These are Pauling’s values to one decimal place, the same ones used in every lesson of this course.'
			},
			changes: ['− hydrogen and chlorine', '+ table of electronegativities'],
			metrics: { a: 'H, Cl', en: '2.1, 3.0', diff: '?', bond: '?' },
			scene: { entities: scale() }
		},
		{
			short: 'Across and down',
			chapter: 'explore',
			title: 'How electronegativity changes across and down',
			body: [
				'Switch between two rows and two columns of the table. Across a period, electronegativity <b>rises</b>, from lithium 1.0 to fluorine 4.0. Down a group, it <b>falls</b>, from fluorine 4.0 to iodine 2.5, and from lithium 1.0 to caesium 0.7.',
				'So the strongest pullers are at the top right of the table, and the weakest at the bottom left.'
			],
			callout: {
				kind: 'warn',
				text: 'Neon and argon, at the far right, are not the most electronegative. Noble gases hardly ever form bonds, so they have no shared pair to pull, and no value at all.'
			},
			changes: [
				'− the table',
				'+ bar chart of one row or column',
				'+ toggle: period 2, period 3, group 17, group 1'
			],
			metrics: trends('p2').metrics,
			interact: {
				kind: 'toggle',
				key: 'set',
				label: 'Show',
				value: 'p2',
				options: [
					{ value: 'p2', label: 'period 2' },
					{ value: 'p3', label: 'period 3' },
					{ value: 'g17', label: 'group 17' },
					{ value: 'g1', label: 'group 1' }
				]
			},
			scene: trends('p2').scene,
			live: (v) => trends(String(v.set))
		},
		{
			short: 'Why?',
			chapter: 'derive',
			title: 'Core charge and distance set the pull',
			body: [
				'A shared pair sits in an atom’s outer shell, so it feels the same <b>core charge</b> as the atom’s own outer electrons (protons minus inner electrons). Fluorine and chlorine both have a core charge of +7. But fluorine’s outer shell is shell 2, only 64 pm out, while chlorine’s is shell 3, 99 pm out. The closer pair is pulled harder: 4.0 against 3.0.',
				'Across a period the shell stays the same while the core charge rises: sodium’s is +1, chlorine’s +7. So chlorine (3.0) pulls far harder than sodium (0.9).'
			],
			callout: {
				kind: 'insight',
				text: 'Electronegativity follows the same pull as ionisation energy and size: small atoms with a big core charge pull hardest. That puts fluorine at the top.'
			},
			changes: ['− the chart', '+ fluorine and chlorine as core + outer shell', '+ their radii'],
			metrics: { a: 'F, Cl', en: '4.0, 3.0', diff: '1.0', bond: '—' },
			scene: { entities: whyScene() }
		},
		{
			short: 'O or Cl?',
			chapter: 'predict',
			title: 'Oxygen or chlorine: which pulls harder?',
			body: [
				'Chlorine is in group 17, one column further right than oxygen in group 16. Oxygen is in period 2, one row higher than chlorine in period 3. Which one pulls a shared pair harder?'
			],
			revealBody: [
				'<b>Oxygen, 3.5 against 3.0.</b> Chlorine has the bigger core charge (+7 against +6), but its shared pair sits in shell 3, one shell further out than oxygen’s. Here distance wins: oxygen is the second most electronegative element, after fluorine.'
			],
			callout: {
				kind: 'tip',
				text: 'The top four: fluorine 4.0, oxygen 3.5, then nitrogen and chlorine, both 3.0.'
			},
			changes: [
				'− fluorine and chlorine',
				'+ cards for oxygen and chlorine',
				'~ (after you answer) their values'
			],
			metrics: oxCl(false).metrics,
			predict: {
				question: 'Which pulls a shared pair harder?',
				choices: [
					{
						text: 'chlorine: it is further right',
						hint: 'Further right means a bigger core charge, but chlorine’s outer shell is one shell further out. Which matters more here?'
					},
					{ text: 'oxygen', correct: true },
					{
						text: 'they pull equally',
						hint: 'Their core charges and their distances are both different. Compare how far out each shared pair sits.'
					}
				]
			},
			scene: oxCl(false).scene,
			live: ({ revealed }) => oxCl(revealed === true)
		},
		{
			short: 'Who gets the pair?',
			chapter: 'explore',
			title: 'The difference decides where the pair sits',
			body: [
				'The <b>difference</b> in electronegativity decides where the shared pair sits. Switch between the three bonds. In H–H the difference is 0, so the pair sits in the middle. In H–Cl it is $3.0 - 2.1 = 0.9$: the pair sits nearer chlorine, which becomes slightly negative (δ−) and leaves hydrogen slightly positive (δ+). The Greek letter δ (delta) means “a little”. Such a bond is <b>polar</b>.',
				'In sodium chloride the difference is $3.0 - 0.9 = 2.1$. Chlorine takes the pair completely, and the atoms become ions, $\\ce{Na+}$ and $\\ce{Cl-}$: an ionic bond.'
			],
			callout: {
				kind: 'tip',
				text: 'As a rough guide, a difference above about 2 gives ionic bonding. There is no sharp line: bonds run smoothly from shared equally to handed over.'
			},
			changes: ['− the cards', '+ two atoms and their shared pair', '+ toggle: H–H, H–Cl, Na–Cl'],
			metrics: bondType('HCl').metrics,
			interact: {
				kind: 'toggle',
				key: 'bond',
				label: 'Bond',
				value: 'HCl',
				options: [
					{ value: 'HH', label: 'H–H' },
					{ value: 'HCl', label: 'H–Cl' },
					{ value: 'NaCl', label: 'Na–Cl' }
				]
			},
			scene: bondType('HCl').scene,
			live: (v) => bondType(String(v.bond))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How unequal is the O–H bond in water?',
			body: [
				'Water is $\\ce{H2O}$: one oxygen atom bonded to two hydrogen atoms. Oxygen’s electronegativity is 3.5 and hydrogen’s is 2.1. What is the electronegativity difference in each O–H bond?'
			],
			revealBody: [
				'$3.5 - 2.1 =$ <b>1.4</b>. Both O–H bonds are strongly polar: oxygen pulls each shared pair towards itself, so it is δ− and each hydrogen is δ+. These small charges are why water molecules cling to each other so strongly.'
			],
			callout: {
				kind: 'tip',
				text: 'Always take the smaller value from the bigger one: a difference is never negative.'
			},
			changes: [
				'− H–Cl and Na–Cl',
				'+ a water molecule and the two values',
				'~ (after you answer) δ+ and δ−'
			],
			metrics: water(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Electronegativity difference in O–H: …',
				answer: 1.4,
				tolerance: 0.05,
				hints: [
					{
						values: [5.6],
						text: 'That is the sum. The difference is the bigger value minus the smaller.'
					},
					{
						values: [-1.4],
						text: 'Take the smaller value from the bigger one, so the difference is positive.'
					},
					{
						values: [0.5],
						text: 'That is oxygen against chlorine. Here the partner is hydrogen, 2.1.'
					}
				],
				otherHint: 'Subtract: oxygen’s 3.5 minus hydrogen’s 2.1.'
			},
			scene: water(false).scene,
			live: ({ revealed }) => water(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Electronegativity</b> is how strongly an atom pulls a shared pair of electrons towards itself (Pauling scale, no unit).</li><li>It <b>rises across a period</b> (bigger core charge) and <b>falls down a group</b> (shared pair further out).</li><li>Fluorine is the highest (4.0), then oxygen (3.5); caesium is the lowest (0.7). Noble gases have no value.</li><li>The <b>difference</b> decides the bond: 0 shared equally, in between polar (δ+ and δ−), above about 2 ionic.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: walk across period 3 from sodium to argon and watch radius, ionisation energy and electronegativity change together, and with them the elements and their oxides.'
			},
			changes: [
				'− the water molecule',
				'+ periodic table shaded by electronegativity',
				'+ the trends and the bond guide'
			],
			metrics: {
				a: 'any two',
				en: 'up across, down a group falls',
				diff: 'sets the bond',
				bond: 'nearer the bigger value'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Hydrogen is 2.1 and chlorine is 3.0. What is the electronegativity difference in an H–Cl bond?',
			answer: 0.9,
			tolerance: 0.01,
			explain: '$3.0 - 2.1 = 0.9$: a polar covalent bond, with chlorine δ−.'
		},
		{
			kind: 'choice',
			question: 'In an H–F bond, which atom carries δ−?',
			choices: [
				{ text: 'H, because it is smaller' },
				{ text: 'F, because it pulls the shared pair harder', correct: true },
				{ text: 'Neither: the electrons are shared equally' }
			],
			explain:
				'Fluorine is the most electronegative element (4.0), so the shared pair sits closer to it.'
		},
		{
			kind: 'choice',
			question: 'Which bond is non-polar?',
			choices: [
				{ text: 'O–H' },
				{ text: 'C–O' },
				{ text: 'Cl–Cl', correct: true },
				{ text: 'H–Cl' }
			],
			explain:
				'Two identical atoms pull equally, so the difference is 0 and the pair is shared evenly.'
		}
	]
};

export default lesson;
