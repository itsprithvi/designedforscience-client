import type { Entity } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import { card, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/03-chemical-formulas.md
 * Ions are molecule entities with one atom (Ca) or two (O–H) plus a charge
 * label. Water molecules that the slider removes fade out (atomAlpha 0) so
 * they keep their ids. The recap formula is built from separate text pieces
 * so the arrows can point at each part.
 *
 * Counts (checked): H2O 3, CO2 3, CH4 5, NH3 4; nH2O = 3n atoms; Ca(OH)2 5;
 * 3Ca(OH)2 = 3 Ca + 6 O + 6 H = 15.
 */

type Entities = Record<string, Entity>;

// ── Step 2: four molecules ──────────────────────────────────────────────────
type Mol = 'water' | 'carbon-dioxide' | 'methane' | 'ammonia';
const MOLS: Record<Mol, { name: string; formula: string; rows: [string, number][] }> = {
	water: {
		name: 'water',
		formula: 'H2O',
		rows: [
			['H (hydrogen)', 2],
			['O (oxygen)', 1]
		]
	},
	'carbon-dioxide': {
		name: 'carbon dioxide',
		formula: 'CO2',
		rows: [
			['C (carbon)', 1],
			['O (oxygen)', 2]
		]
	},
	methane: {
		name: 'methane',
		formula: 'CH4',
		rows: [
			['C (carbon)', 1],
			['H (hydrogen)', 4]
		]
	},
	ammonia: {
		name: 'ammonia',
		formula: 'NH3',
		rows: [
			['N (nitrogen)', 1],
			['H (hydrogen)', 3]
		]
	}
};

function reading(k: Mol) {
	const m = MOLS[k];
	const atoms = m.rows.reduce((s, [, n]) => s + n, 0);
	return {
		scene: {
			entities: {
				mol: molecule(220, 215, k, { r: 24, spread: 1.4, label: m.name }),
				formula: text(560, 105, `$\\ce{${m.formula}}$`, { size: 44 }),
				counts: table(470, 170, [['Element', 'Atoms'], ...m.rows.map(([e, n]) => [e, String(n)])], {
					colW: [180, 90],
					size: 17
				})
			}
		},
		metrics: { elements: m.rows.length, atoms }
	};
}

// ── Step 3: what the 2 in CO2 counts ────────────────────────────────────────
function whatTwo(revealed: boolean): Entities {
	const out: Entities = { big: text(400, 140, '$\\ce{CO2}$', { size: 64 }) };
	if (revealed)
		out.co2 = molecule(400, 290, 'carbon-dioxide', {
			r: 24,
			spread: 1.3,
			atomTones: ['', 'accent', 'accent'],
			label: '1 carbon, 2 oxygen'
		});
	else out.q = text(400, 300, '?', { size: 60, tone: 'unknown' });
	return out;
}

// ── Step 4: coefficient × subscript ─────────────────────────────────────────
const WATER_AT: [number, number][] = [
	[130, 175],
	[290, 175],
	[130, 320],
	[290, 320]
];

function coefficient(n: number) {
	const out: Entities = {};
	WATER_AT.forEach(([x, y], i) => {
		const a = i < n ? 1 : 0;
		out[`w${i}`] = molecule(x, y, 'water', { r: 22, spread: 1.3, atomAlpha: [a, a, a] });
	});
	out.work = panel(
		440,
		90,
		320,
		[
			n === 1 ? '$\\ce{H2O}$: 1 molecule' : `$\\ce{${n}H2O}$: ${n} molecules of $\\ce{H2O}$`,
			`H: ${n} × 2 = ${2 * n}`,
			`O: ${n} × 1 = ${n}`,
			`Atoms: 3 × ${n} = ${3 * n}`
		],
		{ title: 'Counting atoms', size: 18, highlight: 3 }
	);
	return { scene: { entities: out }, metrics: { elements: 2, atoms: 3 * n } };
}

// ── Step 5: brackets in Ca(OH)2 ─────────────────────────────────────────────
const ion = (x: number, els: string[], xy: number[], charges: string[], angles: number[]) =>
	molecule(
		x,
		235,
		{ els, xy, bonds: els.length > 1 ? [0, 1, 1] : [] },
		{
			r: 22,
			charges,
			chargeAngles: angles
		}
	);

function brackets(revealed: boolean) {
	return {
		scene: {
			entities: {
				oh1: ion(105, ['O', 'H'], [0, 0, -36, 0], ['−', ''], [60, 45]),
				ca: ion(200, ['Ca'], [0, 0], ['2+'], [50]),
				oh2: ion(295, ['O', 'H'], [0, 0, 36, 0], ['−', ''], [120, 45]),
				caL: text(200, 320, 'calcium hydroxide (limewater)', { size: 17 }),
				work: panel(
					420,
					80,
					340,
					[
						'The 2 doubles all of (OH)',
						'Ca: 1',
						'O: 1 × 2 = 2',
						'H: 1 × 2 = 2',
						'Total: 5 atoms'
					].slice(0, revealed ? 5 : 1),
					{
						title: '$\\ce{Ca(OH)2}$',
						size: 18,
						...(revealed ? { highlight: 4 } : {})
					}
				)
			}
		},
		metrics: { elements: 3, atoms: revealed ? 5 : '?' }
	};
}

// ── Step 6: the sodium chloride lattice ─────────────────────────────────────
function lattice(): Entities {
	const out: Entities = {};
	for (let r = 0; r < 5; r++)
		for (let c = 0; c < 6; c++) {
			const na = (r + c) % 2 === 0;
			out[`ion${r}_${c}`] = counter(90 + 44 * c, 140 + 44 * r, {
				r: na ? 12 : 19,
				tone: na ? 'blue' : 'teal'
			});
		}
	out.pair = rect(70, 114, 84, 52, { dashed: true, tone: 'accent', fill: 0, width: 2 });
	out.nacl = text(590, 120, '$\\ce{NaCl}$', { size: 44 });
	out.ratio = text(590, 185, '1 $\\ce{Na+}$ for every 1 $\\ce{Cl-}$', { size: 20 });
	out.keyNa = counter(480, 260, { r: 12, tone: 'blue' });
	out.keyNaT = text(505, 260, 'sodium ion $\\ce{Na+}$', { size: 17, anchor: 'start' });
	out.keyCl = counter(480, 315, { r: 19, tone: 'teal' });
	out.keyClT = text(510, 315, 'chloride ion $\\ce{Cl-}$', { size: 17, anchor: 'start' });
	out.mg = text(590, 395, '$\\ce{MgCl2}$: 1 $\\ce{Mg^2+}$ for every 2 $\\ce{Cl-}$', { size: 18 });
	return out;
}

// ── Step 7: one subscript, a new substance ──────────────────────────────────
function peroxide(): Entities {
	return {
		h2oF: text(220, 100, '$\\ce{H2O}$', { size: 32 }),
		h2o: molecule(220, 215, 'water', { r: 24, spread: 1.4 }),
		h2oL: text(220, 300, 'water: you drink it', { size: 17 }),
		h2o2F: text(580, 100, '$\\ce{H2O2}$', { size: 32 }),
		h2o2: molecule(
			580,
			205,
			{
				els: ['H', 'O', 'O', 'H'],
				xy: [-55, -32, -26, 0, 26, 0, 55, 32],
				bonds: [0, 1, 1, 1, 2, 1, 2, 3, 1]
			},
			{ r: 24, spread: 1.2 }
		),
		h2o2L: text(580, 300, 'hydrogen peroxide: a bleach', { size: 17 }),
		co: text(400, 395, '$\\ce{CO}$: a poisonous gas · $\\ce{CO2}$: the fizz in drinks', {
			size: 18
		})
	};
}

// ── Step 8: every part of a formula ─────────────────────────────────────────
function anatomy(): Entities {
	const arrow = (x1: number, y1: number, x2: number, y2: number) =>
		segment(x1, y1, x2, y2, { arrow: 'end', width: 2, tone: 'muted' });
	return {
		p3: text(300, 150, '3', { size: 48, tone: 'accent' }),
		pCa: text(352, 150, 'Ca', { size: 48 }),
		pOH: text(445, 150, '(OH)', { size: 48 }),
		p2: text(514, 166, '2', { size: 30, tone: 'accent' }),
		lCoef: text(150, 262, 'coefficient: 3 units', { size: 16 }),
		aCoef: arrow(170, 245, 294, 182),
		lSym: text(250, 322, 'symbol: calcium', { size: 16 }),
		aSym: arrow(268, 305, 345, 182),
		lBr: text(450, 262, 'bracket: travels together', { size: 16 }),
		aBr: arrow(450, 245, 445, 182),
		lSub: text(655, 300, 'subscript: × 2 for O and H', { size: 16 }),
		aSub: arrow(610, 283, 520, 186),
		total: text(400, 400, 'Ca 3 · O 6 · H 6: 15 atoms', { size: 20, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'chemical-formulas',
	title: 'Formulas: what H₂O really says',
	summary:
		'H₂O, CO₂, NaCl. Learn to read every letter, small number, big number and bracket in a formula, and count the atoms it describes.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['compounds-and-molecules', 'ionic-formulas'],
	metrics: [
		{ key: 'elements', label: 'Elements' },
		{ key: 'atoms', label: 'Atoms' }
	],
	goals: [
		{ text: 'Read the elements and the number of each atom in a formula', step: 2 },
		{ text: 'Tell a subscript from a coefficient and count atoms with both', step: 4 },
		{ text: 'Count atoms in a formula with brackets', step: 5 },
		{ text: 'Explain why changing a subscript makes a different substance', step: 7 }
	],
	steps: [
		{
			short: 'Labels everywhere',
			chapter: 'problem',
			title: 'What do the letters and small numbers say?',
			body: [
				'You have seen these on bottles, cans and packets: $\\ce{H2O}$, $\\ce{CO2}$, $\\ce{NaCl}$. Each one is a <b>chemical formula</b>: a short way to write a substance with element symbols.',
				'What do the letters mean? And what is that small 2 doing at the bottom?'
			],
			callout: {
				kind: 'concept',
				text: 'Word equations get long. Formulas are short and exact, so chemists use them in equations instead of names.'
			},
			changes: ['+ three formulas', '+ what they are', '+ the question'],
			metrics: { elements: '?', atoms: '?' },
			scene: {
				entities: {
					f1: card(170, 170, '$\\ce{H2O}$', { w: 170, h: 90, size: 30 }),
					f2: card(400, 170, '$\\ce{CO2}$', { w: 170, h: 90, size: 30 }),
					f3: card(630, 170, '$\\ce{NaCl}$', { w: 170, h: 90, size: 30 }),
					c1: text(170, 250, 'water', { size: 17, bold: false }),
					c2: text(400, 250, 'in fizzy drinks', { size: 17, bold: false }),
					c3: text(630, 250, 'table salt', { size: 17, bold: false }),
					q: text(400, 380, 'Letters, small numbers… what do they tell you?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Reading a formula',
			chapter: 'explore',
			title: 'Letters for elements, small numbers for atoms',
			body: [
				'Each capital letter starts an element’s symbol: H for hydrogen, O for oxygen, C for carbon, N for nitrogen.',
				'A small number written low after a symbol is a <b>subscript</b>. It says how many atoms of that element are in one particle. No number means one atom. Switch molecules and match the balls to the formula.'
			],
			callout: {
				kind: 'tip',
				text: 'A two-letter symbol is a capital then a small letter. CO is carbon and oxygen; Co is cobalt, one element.'
			},
			changes: [
				'− labels',
				'+ a molecule',
				'+ its formula and an atom table',
				'+ switch: four molecules'
			],
			metrics: reading('water').metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				label: 'Molecule',
				value: 'water',
				options: [
					{ value: 'water', label: 'Water' },
					{ value: 'carbon-dioxide', label: 'Carbon dioxide' },
					{ value: 'methane', label: 'Methane' },
					{ value: 'ammonia', label: 'Ammonia' }
				]
			},
			scene: reading('water').scene,
			live: (v) => {
				const k = String(v.mol);
				return reading(k === 'carbon-dioxide' || k === 'methane' || k === 'ammonia' ? k : 'water');
			}
		},
		{
			short: 'What the 2 means',
			chapter: 'predict',
			title: 'Which atom does the 2 count?',
			body: ['Look at $\\ce{CO2}$. There is a C, an O and a small 2. What does the 2 tell you?'],
			revealBody: [
				'A subscript belongs to the symbol <b>just before it</b>. So $\\ce{CO2}$ has one carbon atom and two oxygen atoms: 3 atoms in all.'
			],
			callout: {
				kind: 'warn',
				text: 'The small number never counts the atom after it, and it never counts the whole formula. $\\ce{CO2}$ is 1 C and 2 O, not 2 C.'
			},
			changes: [
				'− molecule and table',
				'+ CO₂, big',
				'~ (after you answer) the CO₂ molecule with its two oxygens ringed'
			],
			metrics: { elements: 2, atoms: '?' },
			predict: {
				question: 'In $\\ce{CO2}$, what does the 2 tell you?',
				choices: [
					{
						text: 'There are two carbon atoms',
						hint: 'A subscript belongs to the symbol just before it. Which symbol is right before the 2?'
					},
					{ text: 'There are two oxygen atoms', correct: true },
					{
						text: 'There are two molecules of CO',
						hint: 'A number that counts whole molecules goes in front, at full size: 2CO.'
					},
					{
						text: 'There is twice as much carbon as oxygen',
						hint: 'It counts atoms, and it counts the O, not the C.'
					}
				]
			},
			scene: { entities: whatTwo(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: whatTwo(true) }, metrics: { elements: 2, atoms: 3 } } : {}
		},
		{
			short: 'Big numbers in front',
			chapter: 'derive',
			title: 'Number in front × subscript = atoms',
			body: [
				'A full-size number in front of a formula is a <b>coefficient</b>. It counts whole particles: $\\ce{2H2O}$ means two water molecules.',
				'Each molecule has 2 H and 1 O. So two of them have $2 \\times 2 = 4$ hydrogen atoms and $2 \\times 1 = 2$ oxygen atoms. Move the slider: every atom count is the <b>coefficient × the subscript</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The coefficient multiplies every atom in the formula. The subscript multiplies only the atom before it.'
			},
			changes: ['− CO₂', '+ water molecules', '+ counting panel', '+ slider: number of molecules'],
			metrics: coefficient(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Water molecules', min: 1, max: 4, step: 1, value: 2 }]
			},
			scene: coefficient(2).scene,
			live: (v) => coefficient(Math.max(1, Math.min(4, Math.round(Number(v.n) || 2))))
		},
		{
			short: 'Brackets',
			chapter: 'technique',
			title: 'A number after a bracket multiplies everything inside',
			body: [
				'Brackets group atoms that travel together. A subscript after a bracket multiplies <b>everything inside</b> the bracket.',
				'$\\ce{Ca(OH)2}$ is calcium hydroxide, the chuna in limewater. It has one calcium ion, $\\ce{Ca^2+}$, and two hydroxide ions, $\\ce{OH-}$. How many atoms are in one $\\ce{Ca(OH)2}$?'
			],
			callout: {
				kind: 'tip',
				text: 'Work outside in: count each element, multiply by the number after the bracket if it is inside one, then add.'
			},
			changes: [
				'− water molecules',
				'+ one Ca²⁺ and two OH⁻ ions',
				'+ bracket panel',
				'~ (after you answer) the counts and total appear'
			],
			metrics: brackets(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'How many atoms are in one $\\ce{Ca(OH)2}$?',
				answer: 5,
				hints: [
					{ values: [3], text: 'The 2 after the bracket doubles both O and H.' },
					{ values: [4], text: 'The 2 doubles the H as well as the O: 1 + 2 + 2.' }
				],
				otherHint: 'Count Ca, then O, then H: 1 + 2 + 2.'
			},
			scene: brackets(false).scene,
			live: ({ revealed }) => brackets(Boolean(revealed))
		},
		{
			short: 'Giant structures',
			chapter: 'insight',
			title: 'For salt, the formula is a ratio',
			body: [
				'Salt is not made of separate two-atom NaCl molecules. It is a giant lattice of sodium ions and chloride ions, billions in every grain.',
				'For a lattice, the formula gives the <b>ratio</b> of ions: one sodium ion for every chloride ion. In magnesium chloride, $\\ce{MgCl2}$, there are two chloride ions for every magnesium ion.'
			],
			callout: {
				kind: 'concept',
				text: 'The ratio comes from the charges, as in ionic formulas: +1 and −1 cancel in NaCl; +2 and 2 × (−1) cancel in $\\ce{MgCl2}$.'
			},
			changes: [
				'− hydroxide ions',
				'+ a sodium chloride lattice',
				'+ the 1 : 1 ratio',
				'+ magnesium chloride’s 1 : 2'
			],
			metrics: { elements: 2, atoms: '1 : 1 ratio of ions' },
			scene: { entities: lattice() }
		},
		{
			short: 'One small number',
			chapter: 'insight',
			title: 'Change a subscript, change the substance',
			body: [
				'Add one more oxygen to the formula of water and you get $\\ce{H2O2}$, <b>hydrogen peroxide</b>. It bleaches hair and can burn your skin. It is not “extra water”; it is a different substance.',
				'The same happens with carbon: $\\ce{CO2}$ makes the fizz in drinks, while $\\ce{CO}$, carbon monoxide, is a poisonous gas.'
			],
			callout: {
				kind: 'warn',
				text: 'The subscripts are fixed by what a substance is. In the next lessons you balance equations by changing only the numbers in front, never the small numbers.'
			},
			changes: ['− lattice', '+ water next to hydrogen peroxide', '+ CO and CO₂'],
			metrics: { elements: 2, atoms: '3 vs 4' },
			scene: { entities: peroxide() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Each symbol is an element: a capital letter, sometimes with a small letter.</li><li>A <b>subscript</b> counts the atoms of the element just before it; no number means 1.</li><li>A <b>coefficient</b> in front counts whole particles and multiplies every atom.</li><li>A subscript after a bracket multiplies everything inside it.</li><li>For an ionic lattice like NaCl, the formula is the ratio of ions.</li><li>Change a subscript and you have a different substance.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: when substances react, does any mass go missing? Count the atoms and see.'
			},
			changes: ['− molecules', '+ every part of a formula labelled'],
			metrics: { elements: 3, atoms: 15 },
			scene: { entities: anatomy() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many atoms in all are in $\\ce{3CO2}$?',
			answer: 9,
			unit: 'atoms',
			explain:
				'One $\\ce{CO2}$ has 3 atoms (1 C and 2 O). Three molecules have $3 \\times 3 = 9$ atoms.'
		},
		{
			kind: 'number',
			question: 'How many oxygen atoms are in one $\\ce{Mg(NO3)2}$?',
			answer: 6,
			unit: 'atoms',
			explain:
				'Each $\\ce{NO3}$ group has 3 oxygen atoms, and the 2 after the bracket doubles it: $2 \\times 3 = 6$.'
		}
	]
};

export default lesson;
