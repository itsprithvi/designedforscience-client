import type { Entity, Tone } from '@dfs/engine';
import { atom, element, orbitalBoxes } from '@dfs/kit-chem-2d';
import { chart, circle, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/07-ionisation-energy.md
 * First ionisation energies (NIST, kJ/mol) H–Ca; H 1312 as in "Bohr's atom".
 * Dips: Mg 738 → Al 578, P 1012 → S 1000. Core charge Na 11 − 10 = +1, Cl 17 − 10 = +7.
 * Sodium's successive energies 496 … 159 076, drawn as log10 (2.70 … 5.20).
 * Element X = aluminium: 578, 1817, 2745, 11 577 (ratios 3.1, 1.5, 4.2).
 */

type Entities = Record<string, Entity>;

const SYMBOLS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ');
const IE1 = [
	1312, 2372, 520, 899, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 787, 1012, 1000, 1251,
	1521, 419, 590
];
const NA = [496, 4562, 6910, 9543, 13354, 16613, 20117, 25496, 28932, 141362, 159076];

/** "141 362" style (space between thousands), for numbers of 10 000 and more. */
const fmt = (v: number) => (v >= 10000 ? v.toLocaleString('en-US').replace(/,/g, ' ') : String(v));

const nameOf = (z: number) => (element(z)?.name ?? '').toLowerCase();

/** The subshell an atom's outermost electron sits in (Z = 1–20). */
function outerSub(z: number): string {
	const order: [string, number][] = [
		['1s', 2],
		['2s', 2],
		['2p', 6],
		['3s', 2],
		['3p', 6],
		['4s', 2]
	];
	let left = z;
	for (const [name, cap] of order) {
		if (left <= cap) return name;
		left -= cap;
	}
	return '4s';
}

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const ionText = (k: number) =>
	k === 0
		? 'Na'
		: `Na${
				k === 1
					? ''
					: String(k)
							.split('')
							.map((d) => SUP[Number(d)])
							.join('')
			}⁺`;

// ── step 1 ───────────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		na: atom(210, 200, [2, 8, 1], { nucleus: 'Na', label: 'sodium: 2, 8, 1' }),
		tab: table(
			420,
			120,
			[
				['electron removed', 'energy needed'],
				['1st', '? kJ/mol'],
				['2nd', '? kJ/mol']
			],
			{ colW: [160, 200], rowH: 48 }
		),
		q: text(400, 400, 'Why does sodium stop at one?', { size: 19, tone: 'unknown' })
	};
}

// ── step 2 ───────────────────────────────────────────────────────────────────
function pullOff(): Entities {
	return {
		na: atom(200, 200, [2, 8], { nucleus: 'Na', charge: '+', label: '$\\ce{Na+}$: 2, 8' }),
		pull: segment(300, 200, 465, 200, { width: 3, arrow: 'end', tone: 'muted' }),
		eDot: circle(480, 200, 8, { tone: 'blue', filled: true }),
		eT: text(480, 172, '$\\ce{e-}$', { size: 18 }),
		eq: text(400, 330, '$\\ce{Na(g) -> Na+(g) + e-}$', { size: 22, w: 360 }),
		ie: text(400, 385, 'energy needed: 496 kJ/mol', { size: 19, tone: 'result' })
	};
}

// ── step 3: first ionisation energies ────────────────────────────────────────
const toneOf = (s: string): Tone =>
	['H', 'Li', 'Na', 'K'].includes(s) ? 'error' : ['He', 'Ne', 'Ar'].includes(s) ? 'blue' : 'given';

function twenty(zRaw: number) {
	const z = Math.min(20, Math.max(1, Math.round(zRaw) || 10));
	const ie = IE1[z - 1]!;
	return {
		scene: {
			entities: {
				ie1: chart(80, 80, 680, 280, SYMBOLS, [IE1.map((v, i) => (i < z ? v : 0))], {
					max: 2500,
					ticks: 500,
					yLabel: 'first ionisation energy (kJ/mol)',
					catTones: SYMBOLS.map(toneOf),
					marks: SYMBOLS.map((_, i) => (i === z - 1 ? String(ie) : ''))
				}),
				now: text(610, 45, `${nameOf(z)}: ${ie} kJ/mol`, { size: 19, tone: 'result' })
			}
		},
		metrics: { el: nameOf(z), from: outerSub(z), ie: `${ie} kJ/mol` }
	};
}

// ── step 4: core charge and distance ─────────────────────────────────────────
function tugs(): Entities {
	const core = (x: number, n: number, q: string, r: number, lab: string) =>
		atom(x, 180, [n], { nucleus: q, r0: r, nucleusR: 20, nucleusTone: 'accent', label: lab });
	return {
		li: core(150, 1, '+1', 61, 'lithium: 520 kJ/mol'),
		na: core(400, 1, '+1', 74, 'sodium: 496 kJ/mol'),
		cl: core(650, 7, '+7', 40, 'chlorine: 1251 kJ/mol'),
		c1: text(400, 320, 'core charge = protons − inner electrons', { size: 17 }),
		c2: text(400, 360, 'Na: 11 − 10 = +1      Cl: 17 − 10 = +7', { size: 17 }),
		c3: text(400, 400, 'closer, or bigger core charge → harder to remove', {
			size: 17,
			tone: 'result'
		})
	};
}

// ── step 5: the dip at aluminium ─────────────────────────────────────────────
const P3 = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
const P3IE = IE1.slice(10, 18);

function dip(revealed: boolean) {
	const e: Entities = {
		p3: chart(
			90,
			80,
			400,
			260,
			P3,
			[revealed ? P3IE : P3IE.map((v, i) => (i < 2 ? v : 0))],
			revealed
				? { max: 1600, ticks: 400, values: true, highlight: [2, 5] }
				: {
						max: 1600,
						ticks: 400,
						dashed: [2],
						marks: ['496', '738', '?', '', '', '', '', '']
					}
		),
		mgT: text(639, 95, 'Mg: $[\\text{Ne}]\\,3s^2$', { size: 17 }),
		mg: orbitalBoxes(560, 140, ['3s', '3p'], [1, 3], [2, 0], { size: 34 }),
		alT: text(639, 215, 'Al: $[\\text{Ne}]\\,3s^2\\,3p^1$', { size: 17 }),
		al: orbitalBoxes(560, 260, ['3s', '3p'], [1, 3], [2, 1], { size: 34, highlight: [1] })
	};
	if (revealed) {
		e.why1 = text(639, 345, 'Al: lone 3p electron', { size: 16, tone: 'result' });
		e.why2 = text(639, 385, 'S: paired 3p electron', { size: 16 });
	}
	return {
		scene: { entities: e },
		metrics: { el: 'aluminium', from: '3p', ie: revealed ? '578 kJ/mol' : '?' }
	};
}

// ── step 6: successive energies of sodium ────────────────────────────────────
const shellTone = (i: number): Tone => (i === 0 ? 'error' : i < 9 ? 'given' : 'blue');
const fromSub = (k: number) => (k === 1 ? '3s' : k <= 7 ? '2p' : k <= 9 ? '2s' : '1s');

function successive(kRaw: number) {
	const k = Math.min(11, Math.max(1, Math.round(kRaw) || 1));
	const left = 11 - k;
	const shells = left > 10 ? [2, 8, left - 10] : left > 2 ? [2, left - 2] : left > 0 ? [left] : [];
	const logs = NA.map((v) => Math.round(Math.log10(v) * 100) / 100);
	return {
		scene: {
			entities: {
				succ: chart(
					90,
					80,
					400,
					260,
					NA.map((_, i) => String(i + 1)),
					[logs.map((v, i) => (i < k ? v : 2))],
					{
						min: 2,
						max: 5.5,
						ticks: 1,
						yLabel: '$\\log_{10}$ of energy (kJ/mol)',
						catTones: NA.map((_, i) => shellTone(i))
					}
				),
				key: text(290, 405, '3 = 1000, 4 = 10 000, 5 = 100 000 kJ/mol', {
					size: 15,
					tone: 'muted'
				}),
				ion: atom(640, 190, shells, {
					nucleus: 'Na',
					charge: k === 1 ? '+' : `${k}+`,
					label: `$\\ce{Na^{${k === 1 ? '' : k}+}}$: ${shells.length ? shells.join(', ') : 'no electrons'}`
				})
			}
		},
		metrics: {
			el: `${ionText(k - 1)} → ${ionText(k)}`,
			from: fromSub(k),
			ie: `${fmt(NA[k - 1]!)} kJ/mol`
		}
	};
}

// ── step 7: element X ────────────────────────────────────────────────────────
const X = [578, 1817, 2745, 11577];

function elementX(revealed: boolean) {
	const lines = ['1st: 578', '2nd: 1817', '3rd: 2745', '4th: 11 577'];
	if (revealed) lines.push('4th ÷ 3rd = 4.2: new shell');
	const e: Entities = {
		xc: chart(100, 80, 340, 260, ['1st', '2nd', '3rd', '4th'], [X], {
			max: 12000,
			ticks: 2000,
			values: true,
			yLabel: 'energy (kJ/mol)',
			highlight: revealed ? [3] : undefined
		}),
		xp: panel(500, 90, 260, lines, {
			title: 'Element X',
			size: 17,
			lineH: 36,
			highlight: revealed ? 4 : undefined
		})
	};
	if (revealed)
		e.ans = text(400, 405, '3 outer electrons: group 13, aluminium', { size: 18, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: revealed
			? { el: 'aluminium', from: '3p, 3s, 3s, 2p', ie: '578, 1817, 2745, 11 577' }
			: { el: 'X', from: '?', ie: '578, 1817, 2745, 11 577' }
	};
}

// ── step 8: recap ────────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		eq: text(400, 60, '$\\ce{X(g) -> X+(g) + e-}$ always takes energy', { size: 20, w: 460 }),
		rules: panel(
			80,
			100,
			640,
			[
				'bigger core charge → harder (rises across a period)',
				'further from the nucleus → easier (falls down a group)',
				'dips: a lone p electron (Al) or a paired electron (S)',
				'a big jump in successive energies = a new shell'
			],
			{ title: 'What sets ionisation energy', size: 17, lineH: 40 }
		)
	};
}

const lesson: LessonInput = {
	id: 'ionisation-energy',
	title: 'Ionisation energy: what it takes to pull one off',
	summary:
		'Sodium gives up one electron for 496 kJ/mol, but the next costs 4562. Measure what it takes to pull electrons off atoms, and the shells and subshells show up as jumps and dips.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['electron-configuration'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'from', label: 'Electron from' },
		{ key: 'ie', label: 'Energy needed' }
	],
	goals: [
		{ text: 'Define first ionisation energy and write its equation', step: 2 },
		{
			text: 'Describe how first ionisation energy changes across a period and down a group',
			step: 3
		},
		{ text: 'Explain the changes with nuclear charge, distance and shielding', step: 4 },
		{
			text: 'Explain the dips at aluminium and sulfur with subshells and paired electrons',
			step: 5
		},
		{ text: 'Use successive ionisation energies to find shells and an element’s group', step: 7 }
	],
	steps: [
		{
			short: 'Na⁺, not Na²⁺',
			chapter: 'problem',
			title: 'Why is it always Na⁺ and never Na²⁺?',
			body: [
				'In table salt, sodium is always $\\ce{Na+}$: each atom has lost one electron, never two. Yet magnesium becomes $\\ce{Mg^2+}$ and aluminium $\\ce{Al^3+}$. What decides how many electrons an atom gives up?',
				'To find out, measure the <b>energy it takes to pull each electron off</b>. The numbers will show the shells and subshells you filled in the last lesson.'
			],
			callout: {
				kind: 'concept',
				text: 'Turning an atom into an ion is called <b>ionisation</b> (ionization), so this energy is the <b>ionisation energy</b>.'
			},
			changes: ['+ sodium atom', '+ table of unknown energies'],
			metrics: { el: 'sodium', from: '?', ie: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Pulling one off',
			chapter: 'insight',
			title: 'First ionisation energy',
			body: [
				'The <b>first ionisation energy</b> is the energy needed to remove one electron from each atom in a mole of gaseous atoms: $\\ce{Na(g) -> Na+(g) + e-}$. For sodium it is 496 kJ/mol. The atoms are a gas so that each one is on its own, with no neighbours tugging.',
				'You have met one already. In “Bohr’s atom”, freeing hydrogen’s electron from $n = 1$ took 1312 kJ/mol: that is hydrogen’s first ionisation energy.'
			],
			callout: {
				kind: 'warn',
				text: 'Removing an electron <b>always takes energy</b>, even from sodium. Atoms don’t “want” to lose electrons: the negative electron is attracted to the positive nucleus and has to be pulled away.'
			},
			changes: [
				'− the table',
				'~ sodium loses its outer electron',
				'+ the equation and 496 kJ/mol'
			],
			metrics: { el: 'sodium', from: '3s', ie: '496 kJ/mol' },
			scene: { entities: pullOff() }
		},
		{
			short: 'Twenty elements',
			chapter: 'explore',
			title: 'First ionisation energies from hydrogen to calcium',
			body: [
				'Drag the slider to add elements one at a time, from hydrogen to calcium. The energy climbs across each row, peaks at a noble gas (helium, neon, argon), then <b>crashes</b> at the next group 1 metal (lithium, sodium, potassium).',
				'Each crash comes where a new shell starts. An electron alone in a new shell is further from the nucleus, and it is held much more loosely.'
			],
			callout: {
				kind: 'tip',
				text: 'Helium has the highest first ionisation energy of all, 2372 kJ/mol. Its two electrons sit in 1s, close to a nucleus with a charge of +2.'
			},
			changes: [
				'− sodium and the equation',
				'+ bar chart of first ionisation energies',
				'+ slider: element'
			],
			metrics: twenty(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Atomic number', min: 1, max: 20, step: 1, value: 10 }]
			},
			scene: twenty(10).scene,
			live: (v) => twenty(Number(v.z))
		},
		{
			short: 'Three tugs',
			chapter: 'derive',
			title: 'What sets the energy: charge, distance, shielding',
			body: [
				'Three things decide how tightly the outer electron is held. <b>Nuclear charge</b>: more protons pull harder. <b>Distance</b>: an electron further out is pulled less. <b>Shielding</b>: the inner electrons sit between the nucleus and the outer electron and cancel part of its pull.',
				'Charge and shielding together give the <b>core charge</b>: protons minus inner electrons. Sodium’s outer electron feels $11 - 10 = +1$. Chlorine’s feel $17 - 10 = +7$ in the same shell, so they are much harder to remove. Lithium’s electron also feels +1, but it is one shell closer, so it costs more than sodium’s.'
			],
			callout: {
				kind: 'insight',
				text: 'So across a period the energy rises (bigger core charge, same shell), and down a group it falls (same core charge, one shell further out).'
			},
			changes: [
				'− the chart',
				'+ lithium, sodium and chlorine as core + outer shell',
				'+ core charges'
			],
			metrics: { el: 'Li, Na, Cl', from: '2s, 3s, 3p', ie: '520, 496, 1251 kJ/mol' },
			scene: { entities: tugs() }
		},
		{
			short: 'Mg to Al',
			chapter: 'predict',
			title: 'Does aluminium need more energy than magnesium?',
			body: [
				'Across period 3 the core charge rises, so you might expect each element to need more energy than the one before. Magnesium needs 738 kJ/mol. Aluminium has one more proton. Look at their configurations and predict.'
			],
			revealBody: [
				'<b>Less: 578 kJ/mol.</b> Aluminium’s outer electron is alone in <b>3p</b>, which is a little higher in energy than 3s and partly shielded by the 3s pair, so it comes off more easily. A second dip comes at sulfur (1000, below phosphorus’s 1012). Sulfur’s fourth 3p electron has to share a box, and the two electrons in it repel each other.'
			],
			callout: {
				kind: 'warn',
				text: 'The rise across a period is a trend, not a rule for every step. The dips at aluminium and sulfur are the evidence that subshells and electron pairs are real.'
			},
			changes: [
				'− the three atoms',
				'+ period 3 chart, Al unknown',
				'+ Mg and Al outer boxes',
				'~ (after you answer) all of period 3'
			],
			metrics: dip(false).metrics,
			predict: {
				question: 'Aluminium’s first ionisation energy is…',
				choices: [
					{
						text: 'more than 738 kJ/mol: one more proton pulls harder',
						hint: 'The extra proton does pull harder. But look where the new electron sits: alone in 3p, not in 3s.'
					},
					{ text: 'less than 738 kJ/mol', correct: true },
					{
						text: 'exactly 738 kJ/mol: same shell, same energy',
						hint: 'Same shell, but not the same subshell. A 3p electron has a little more energy than a 3s electron.'
					}
				]
			},
			scene: dip(false).scene,
			live: ({ revealed }) => dip(revealed === true)
		},
		{
			short: 'One by one',
			chapter: 'explore',
			title: 'Pull sodium’s electrons off one at a time',
			body: [
				'The <b>second ionisation energy</b> takes an electron from each 1+ ion, $\\ce{Na+(g) -> Na^2+(g) + e-}$, and so on. Each electron costs more than the last, because the ion left behind is more positive. Drag the slider and look for the <b>jumps</b>.',
				'The values run from 496 to 159 076 kJ/mol, too spread out for an ordinary scale, so the bars show $\\log_{10}$ of each: one step up means 10 times the energy. The 2nd costs 9 times the 1st, and the 10th almost 5 times the 9th. Each jump is a <b>new shell</b>, closer to the nucleus: 1 electron in shell 3, 8 in shell 2, 2 in shell 1.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why sodium is always $\\ce{Na+}$: its first electron is cheap, and the next one comes from a full inner shell.'
			},
			changes: [
				'− period 3 chart and boxes',
				'+ chart of sodium’s successive energies',
				'+ the ion left behind',
				'+ slider: electrons removed'
			],
			metrics: successive(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Electrons removed', min: 1, max: 11, step: 1, value: 1 }]
			},
			scene: successive(1).scene,
			live: (v) => successive(Number(v.k))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How many outer electrons does element X have?',
			body: [
				'An unknown element X needs 578, 1817, 2745 and 11 577 kJ/mol to remove its first four electrons. Find the big jump. How many electrons does X have in its outer shell?'
			],
			revealBody: [
				'The jump is from the 3rd (2745) to the 4th (11 577), over 4 times as much. So the first <b>3</b> electrons are in the outer shell and the 4th comes from a full inner shell. X is in <b>group 13</b>: it is aluminium, which forms $\\ce{Al^3+}$.'
			],
			callout: {
				kind: 'tip',
				text: 'Divide each energy by the one before: 3.1, 1.5, 4.2. The biggest ratio marks the start of a new shell.'
			},
			changes: [
				'− sodium’s chart and ion',
				'+ element X’s energies',
				'~ (after you answer) the jump and the group'
			],
			metrics: elementX(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Outer electrons in X: …',
				answer: 3,
				tolerance: 0,
				hints: [
					{
						values: [4],
						text: 'The 4th electron is the expensive one: it comes from the next shell in. Count the electrons before the jump.'
					},
					{
						values: [1],
						text: 'Each electron costs more than the last. Look for the biggest jump, not the first rise.'
					},
					{
						values: [2],
						text: 'The 3rd costs only 1.5 times the 2nd: same shell. Where is the big jump?'
					}
				],
				otherHint: 'Find where the energy leaps, then count the electrons removed before it.'
			},
			scene: elementX(false).scene,
			live: ({ revealed }) => elementX(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>First ionisation energy:</b> the energy to remove one electron from each atom in a mole of gaseous atoms, $\\ce{X(g) -> X+(g) + e-}$. It is always positive.</li><li>It depends on <b>nuclear charge, distance and shielding</b>; core charge = protons − inner electrons.</li><li>It <b>rises across a period</b> and <b>falls down a group</b>; the peaks are the noble gases.</li><li>Dips at <b>aluminium</b> (lone 3p electron) and <b>sulfur</b> (paired 3p electron) show the subshells.</li><li>Successive energies jump at each <b>new shell</b>, which tells you an element’s group.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the same three tugs decide how big an atom is, and why $\\ce{Na+}$ is smaller than a sodium atom while $\\ce{Cl-}$ is bigger than a chlorine atom.'
			},
			changes: ['− element X', '+ the equation', '+ what sets ionisation energy'],
			metrics: { el: 'any atom', from: 'outer subshell', ie: 'always positive' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Going down group 1 from lithium to caesium, the first ionisation energy…',
			choices: [
				{
					text: 'falls, because the outer electron is further out and more shielded',
					correct: true
				},
				{ text: 'rises, because there are more protons' },
				{ text: 'stays the same, because each has one outer electron' }
			],
			explain:
				'The extra protons are cancelled by the extra inner shells; the outer electron is further away, so it is easier to remove.'
		},
		{
			kind: 'choice',
			question:
				'An element’s first four ionisation energies are 738, 1451, 7733 and 10 541 kJ/mol. Which group is it in?',
			choices: [{ text: 'group 1' }, { text: 'group 3' }, { text: 'group 2', correct: true }],
			explain:
				'The big jump comes after the 2nd electron, so the 3rd comes from a new, inner shell: 2 outer electrons.'
		},
		{
			kind: 'choice',
			question: 'Which equation shows the first ionisation energy of magnesium?',
			choices: [
				{ text: '$\\ce{Mg(s) -> Mg+(g) + e-}$' },
				{ text: '$\\ce{Mg(g) -> Mg+(g) + e-}$', correct: true },
				{ text: '$\\ce{Mg(g) + e- -> Mg-(g)}$' }
			],
			explain: 'It starts from gaseous atoms and removes one electron from each.'
		}
	]
};

export default lesson;
