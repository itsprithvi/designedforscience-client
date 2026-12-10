import type { Entity } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import { counter, group, panel, rect, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/02-the-mole.md
 * The kitchen scale is built from `rect`s as in counting-by-weighing; a ream
 * of paper is a stack of thin `rect`s; a mole is a filled `group` bag.
 *
 * Numbers: N_A = 6.02 × 10²³ /mol; one C atom 12 / 6.02e23 = 1.99e-23 g; one H
 * atom 1.66e-24 g; 3 mol = 1.806e24; counting 6.02e23 s = 1.9e16 years,
 * 1.38 million × 13.8 billion years; 2 mol H₂O = 6 mol atoms.
 */

type Entities = Record<string, Entity>;

const NA = '$6.02 \\times 10^{23}$';

function scale(id: string, x0: number, x1: number, y: number, reading: string): Entities {
	const cx = (x0 + x1) / 2;
	const dw = Math.min(100, x1 - x0 - 50);
	return {
		[`${id}P`]: rect(x0, y, x1 - x0, 10, { tone: 'muted', fill: 0.5 }),
		[`${id}B`]: rect(x0 + 20, y + 10, x1 - x0 - 40, 60, { tone: 'muted', fill: 0.12 }),
		[`${id}D`]: rect(cx - dw / 2, y + 22, dw, 36, { tone: 'ink', fill: 0.06 }),
		[`${id}R`]: text(cx, y + 40, reading, { size: 18, bold: true, tone: 'given' })
	};
}

/** n lumps of charcoal (or atoms) sitting on a platform at height y, centred on cx. */
function pile(
	id: string,
	cx: number,
	y: number,
	n: number,
	r = 16,
	tone: 'ink' | 'muted' = 'ink'
): Entities {
	const out: Entities = {};
	const gap = 2 * r + 6;
	for (let i = 0; i < n; i++)
		out[`${id}${i}`] = counter(cx - ((n - 1) * gap) / 2 + i * gap, y - r - 1, { r, tone });
	return out;
}

/** A tray of 12 eggs centred on (cx, cy). */
function eggs(id: string, cx: number, cy: number, r: number): Entities {
	const gap = 2 * r + 5;
	const out: Entities = {
		[`${id}T`]: group(cx, cy, 6 * gap + 16, 2 * gap + 16, { style: 'tray' })
	};
	for (let i = 0; i < 12; i++) {
		const col = i % 6;
		const row = Math.floor(i / 6);
		out[`${id}E${i}`] = counter(cx - 2.5 * gap + col * gap, cy - gap / 2 + row * gap, {
			r,
			tone: 'given'
		});
	}
	return out;
}

/** A ream of paper: a stack of thin sheets, base centre (cx, y). */
function ream(id: string, cx: number, y: number, w: number, sheets = 8): Entities {
	const out: Entities = {};
	for (let i = 0; i < sheets; i++)
		out[`${id}S${i}`] = rect(cx - w / 2 + (i % 2) * 3, y - (i + 1) * 7, w, 6, {
			tone: 'muted',
			fill: 0.15
		});
	return out;
}

// ── Step 2: three of a unit ────────────────────────────────────────────────
type Unit = 'pair' | 'dozen' | 'ream' | 'mole';
const UNIT_LINES: Record<Unit, [string, string, string]> = {
	pair: ['1 pair = 2', '3 pairs $= 3 \\times 2 = 6$', '6'],
	dozen: ['1 dozen = 12', '3 dozen $= 3 \\times 12 = 36$', '36'],
	ream: ['1 ream = 500 sheets', '3 reams $= 3 \\times 500 = 1500$', '1500'],
	mole: [`1 mole = ${NA}`, '3 moles $= 1.806 \\times 10^{24}$', '$1.806 \\times 10^{24}$']
};

function unitScene(u: Unit) {
	const out: Entities = {};
	const xs = [90, 237, 384];
	if (u === 'pair')
		xs.forEach((x, i) => {
			out[`sh${i}a`] = counter(x - 24, 230, { r: 22, style: 'shoe' });
			out[`sh${i}b`] = counter(x + 24, 230, { r: 22, style: 'shoe' });
		});
	if (u === 'dozen') xs.forEach((x, i) => Object.assign(out, eggs(`tr${i}`, x, 230, 7)));
	if (u === 'ream')
		xs.forEach((x, i) => {
			Object.assign(out, ream(`rm${i}`, x, 270, 100));
			out[`rmL${i}`] = text(x, 300, '500', { size: 17 });
		});
	if (u === 'mole')
		xs.forEach((x, i) => {
			Object.assign(out, scale(`ms${i}`, x - 60, x + 60, 230, '12 g'));
			out[`msL${i}`] = text(x, 330, NA, { size: 15 });
		});
	const [a, b, n] = UNIT_LINES[u];
	out.work = panel(470, 130, 300, [a, b], { size: 18, highlight: 1 });
	out.head = text(235, 120, `three ${u === 'dozen' ? 'dozen' : u + 's'}`, { size: 20 });
	return {
		scene: { entities: out },
		metrics: { n: u === 'mole' ? '3 mol' : '—', N: n, m: u === 'mole' ? '36 g' : '—' }
	};
}

// ── Step 4: hydrogen and carbon ────────────────────────────────────────────
function twoMoles(revealed: boolean): Entities {
	const val = revealed ? `${NA} atoms` : '? atoms';
	const tone = revealed ? 'result' : 'unknown';
	return {
		...scale('sa', 40, 360, 300, '1 g'),
		...scale('sb', 440, 760, 300, '12 g'),
		...pile('hp', 200, 300, 3, 10, 'muted'),
		...pile('cp', 600, 300, 4, 16),
		hL: text(200, 220, '1 mol of hydrogen atoms', { size: 17 }),
		cL: text(600, 220, '1 mol of carbon atoms', { size: 17 }),
		hN: text(200, 405, val, { size: 18, bold: true, tone }),
		cN: text(600, 405, val, { size: 18, bold: true, tone })
	};
}

// ── Step 6: bags of moles ──────────────────────────────────────────────────
function standard(n: number): string {
	let m = n * 6.02;
	let e = 23;
	if (m >= 10) {
		m /= 10;
		e = 24;
	}
	return `${Number(m.toFixed(4))} \\times 10^{${e}}`;
}

function bagScene(n: number) {
	const out: Entities = {};
	const bags = Math.ceil(n);
	for (let i = 0; i < bags; i++) {
		const part = Math.min(1, n - i);
		const h = 100 * part;
		const x = 107 + i * 82;
		out[`bag${i}`] = group(x, 300 - h / 2, 70, h, { style: 'jar', filled: true, tone: 'accent' });
		out[`bagL${i}`] = text(x, 300 - h / 2, part === 1 ? '1 mol' : '½ mol', { size: 15 });
	}
	out.each = text(230, 345, `each full bag: ${NA}`, { size: 17 });
	out.work = panel(
		430,
		110,
		340,
		[
			`$n$ = ${n} mol`,
			`$N = ${n} \\times 6.02 \\times 10^{23}$`,
			`$= ${standard(n)}$ atoms`,
			'back: $n = N \\div N_A$'
		],
		{ title: '$N = n \\times N_A$', size: 18, highlight: 2 }
	);
	return {
		scene: { entities: out },
		metrics: { n: `${n} mol`, N: `$${standard(n)}$`, m: `${12 * n} g of carbon` }
	};
}

// ── Step 7: water ──────────────────────────────────────────────────────────
function waterScene(revealed: boolean): Entities {
	return {
		w1: molecule(130, 160, 'water', { mode: 'ball' }),
		w2: molecule(290, 160, 'water', { mode: 'ball' }),
		wL: text(210, 245, '2 molecules of $\\ce{H2O}$', { size: 18 }),
		...(revealed
			? {
					wA: text(210, 300, '4 H atoms + 2 O atoms = 6 atoms', { size: 17, tone: 'result' })
				}
			: {}),
		work: panel(
			430,
			90,
			340,
			revealed
				? [
						'1 mol $\\ce{H2O}$ = 2 mol H + 1 mol O',
						'2 mol $\\ce{H2O}$ = 4 mol H + 2 mol O',
						'= 6 mol of atoms'
					]
				: ['1 mol $\\ce{H2O}$ = 2 mol H + 1 mol O', '2 mol $\\ce{H2O}$ = ? mol of atoms'],
			{ title: 'Moles of atoms', size: 17, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

const RECAP_RULES = [
	'A mole is a count, like a dozen',
	'$N_A = 6.02 \\times 10^{23}$ per mole',
	'1 mol of any element: same count',
	'$N = n \\times N_A$, $n = N \\div N_A$',
	'Say what you count: atoms or molecules'
];

const lesson: LessonInput = {
	id: 'the-mole',
	title: 'The mole: chemistry’s dozen',
	summary:
		'Eggs come by the dozen and paper by the ream. Atoms come by the mole, a counting word for 602,000 billion billion things.',
	level: 'intermediate',
	minutes: 8,
	version: 1,
	requires: ['counting-by-weighing'],
	metrics: [
		{ key: 'n', label: 'Moles' },
		{ key: 'N', label: 'Particles' },
		{ key: 'm', label: 'Mass' }
	],
	goals: [
		{ text: 'See a mole as a counting word, like a pair, a dozen or a ream', step: 2 },
		{
			text: 'Define the mole and the Avogadro constant, $N_A = 6.02 \\times 10^{23}$ per mole',
			step: 3
		},
		{
			text: 'Explain why a mole of any element holds the same number of atoms, whatever its mass',
			step: 4
		},
		{ text: 'Convert between moles and number of particles: $N = n \\times N_A$', step: 6 },
		{
			text: 'Say which particle you are counting: moles of molecules against moles of atoms',
			step: 7
		}
	],
	steps: [
		{
			short: 'Counting words',
			chapter: 'problem',
			title: 'A dozen eggs, a ream of paper, and…?',
			body: [
				'Shops count in groups. Eggs come by the <b>dozen</b>, 12 at a time. Paper comes by the <b>ream</b>, 500 sheets. Nobody counts 500 sheets; they buy one ream.',
				'Atoms need a group too, but a far bigger one. You saw that 12 g of carbon, 1 g of hydrogen and 16 g of oxygen hold the same number of atoms. <b>How many is that, and what should we call it?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A counting word says how many, not what or how heavy. A dozen eggs and a dozen elephants are both 12.'
			},
			changes: ['+ a dozen eggs', '+ a ream of paper', '+ 12 g of carbon on a scale'],
			metrics: { n: '?', N: '?', m: '12 g' },
			scene: {
				entities: {
					...eggs('egg', 130, 250, 12),
					eggL: text(130, 330, '1 dozen = 12', { size: 18 }),
					...ream('rp', 380, 290, 130),
					rpL: text(380, 330, '1 ream = 500 sheets', { size: 18 }),
					...scale('sc', 520, 760, 250, '12 g'),
					...pile('ch', 640, 250, 4),
					scL: text(640, 360, '12 g of carbon', { size: 18 }),
					scQ: text(640, 392, '= ? atoms', { size: 20, bold: true, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Three of them',
			chapter: 'explore',
			title: 'Counting words multiply',
			body: [
				'Tap the counting words. Three pairs is 6. Three dozen is 36. Three reams is 1,500 sheets. The rule is always the same: <b>number of things = how many groups × size of one group</b>.',
				'Chemistry’s counting word is the <b>mole</b> (short form mol). One mole is $6.02 \\times 10^{23}$ things. Three moles is $3 \\times 6.02 \\times 10^{23} = 1.806 \\times 10^{24}$.'
			],
			callout: {
				kind: 'tip',
				text: '$6.02 \\times 10^{23}$ is standard form (scientific notation): 6.02 with the decimal point moved 23 places to the right.'
			},
			changes: [
				'− egg tray, ream and scale',
				'+ three of the chosen unit',
				'+ panel',
				'+ unit toggle'
			],
			metrics: unitScene('dozen').metrics,
			interact: {
				kind: 'toggle',
				key: 'u',
				label: 'Counting word',
				value: 'dozen',
				options: [
					{ value: 'pair', label: 'pair' },
					{ value: 'dozen', label: 'dozen' },
					{ value: 'ream', label: 'ream' },
					{ value: 'mole', label: 'mole' }
				]
			},
			scene: unitScene('dozen').scene,
			live: (v) => unitScene(String(v.u) as Unit)
		},
		{
			short: 'Defining the mole',
			chapter: 'derive',
			title: 'The mole and the Avogadro constant',
			body: [
				'A <b>mole</b> is the number of atoms in 12 g of carbon (carbon-12). Experiments that count atoms in crystals, or count charges in electrolysis, all give the same answer: $6.02 \\times 10^{23}$. This number per mole is the <b>Avogadro constant</b>, $N_A = 6.02 \\times 10^{23}$ /mol.',
				'Now you can find the mass of one atom. Share 12 g between $6.02 \\times 10^{23}$ atoms: each carbon atom has a mass of $1.99 \\times 10^{-23}$ g. No scale could ever weigh that.'
			],
			callout: {
				kind: 'concept',
				text: 'Since 2019 the mole is defined as exactly $6.02214076 \\times 10^{23}$ particles. 12 g of carbon-12 still holds that number to within a tiny fraction.'
			},
			changes: [
				'− the three units and toggle',
				'+ 12 g of carbon labelled 1 mol',
				'+ mass-of-one-atom panel'
			],
			metrics: { n: '1 mol', N: NA, m: '12 g' },
			scene: {
				entities: {
					...scale('sc', 60, 340, 260, '12 g'),
					...pile('ch', 200, 260, 4),
					scL: text(200, 360, '1 mol of carbon atoms', { size: 18 }),
					scN: text(200, 395, `${NA} atoms`, { size: 18, bold: true, tone: 'result' }),
					work: panel(
						420,
						80,
						350,
						[
							'1 mol = atoms in 12 g of carbon',
							'$N_A = 6.02 \\times 10^{23}$ per mole',
							'one C atom $= 12 \\div (6.02 \\times 10^{23})$',
							'$= 1.99 \\times 10^{-23}$ g',
							'one H atom $= 1.66 \\times 10^{-24}$ g'
						],
						{ title: 'Mass of one atom', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Light or heavy',
			chapter: 'predict',
			title: 'Which mole holds more atoms?',
			body: [
				'On the left scale: 1 g of hydrogen, which is 1 mol of hydrogen atoms. On the right: 12 g of carbon, 1 mol of carbon atoms. The carbon pile is 12 times heavier.',
				'Which pile holds more atoms?'
			],
			revealBody: [
				'<b>Neither: both hold $6.02 \\times 10^{23}$ atoms.</b> A mole is a count, so one mole of anything has the same number of particles. The carbon mole is heavier only because each carbon atom is 12 times heavier.'
			],
			callout: {
				kind: 'insight',
				text: 'A dozen eggs and a dozen watermelons are both 12, but the watermelons are far heavier. A mole works the same way.'
			},
			changes: [
				'− panel',
				'+ 1 g of hydrogen and 12 g of carbon on two scales',
				'~ (after you answer) both counts fill in'
			],
			metrics: { n: '1 mol each', N: '?', m: '1 g and 12 g' },
			predict: {
				question: 'Which holds more atoms?',
				choices: [
					{
						text: 'The carbon: it has 12 times the mass',
						hint: 'More mass here comes from heavier atoms, not more atoms. Each pile is one mole.'
					},
					{
						text: 'The hydrogen: its atoms are smaller',
						hint: 'Lighter atoms would mean more atoms in equal masses. But these masses are not equal: they were chosen to hold one mole each.'
					},
					{ text: 'Both hold the same number', correct: true }
				]
			},
			scene: { entities: twoMoles(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: twoMoles(true) },
							metrics: { n: '1 mol each', N: `${NA} each`, m: '1 g and 12 g' }
						}
					: {}
		},
		{
			short: 'How big is a mole?',
			chapter: 'insight',
			title: 'A number too big to picture',
			body: [
				'Written out, one mole is 602,000 billion billion. If you counted one atom every second, day and night, a mole would take $1.9 \\times 10^{16}$ years. That is <b>more than a million times the age of the universe</b>.',
				'Yet a mole of carbon fits in your hand: 12 g, a few lumps of charcoal. Atoms are that small.'
			],
			callout: {
				kind: 'tip',
				text: 'A teaspoon of water, about 5 g, is less than a third of a mole of water molecules.'
			},
			changes: ['− the two scales', '+ the mole written out', '+ counting panel'],
			metrics: { n: '1 mol', N: NA, m: '—' },
			scene: {
				entities: {
					big: text(400, 85, '602 000 000 000 000 000 000 000', {
						size: 30,
						bold: true,
						tone: 'accent'
					}),
					bigS: text(400, 135, `$= ${NA.slice(1, -1)}$`, { size: 24 }),
					work: panel(
						160,
						190,
						480,
						[
							'seconds in a year: $3.16 \\times 10^{7}$',
							'years: $6.02 \\times 10^{23} \\div 3.16 \\times 10^{7} = 1.9 \\times 10^{16}$',
							'age of the universe: $1.38 \\times 10^{10}$ years',
							'→ more than a million times as long'
						],
						{ title: 'Counting one a second', size: 17, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Moles to particles',
			chapter: 'technique',
			title: 'From moles to number of particles',
			body: [
				'Drag the slider to change the number of moles, $n$. Each mole is one bag of $6.02 \\times 10^{23}$ particles, so the number of particles is <b>$N = n \\times N_A$</b>.',
				'To go back, divide: $n = N \\div N_A$. For example, $3.01 \\times 10^{24}$ atoms is $3.01 \\times 10^{24} \\div 6.02 \\times 10^{23} = 5$ mol.'
			],
			callout: {
				kind: 'tip',
				text: 'Multiplying in standard form: multiply the front numbers, keep the power of ten, then tidy up. $2 \\times 6.02 = 12.04$, so $12.04 \\times 10^{23} = 1.204 \\times 10^{24}$.'
			},
			changes: [
				'− the big number and panel',
				'+ bags of one mole each',
				'+ working panel',
				'+ moles slider'
			],
			metrics: bagScene(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Moles, n', min: 0.5, max: 4, step: 0.5, value: 2 }]
			},
			scene: bagScene(2).scene,
			live: (v) => bagScene(Number(v.n))
		},
		{
			short: 'Moles of what?',
			chapter: 'technique',
			title: 'Count molecules or atoms?',
			body: [
				'“One mole of water” means one mole of water <b>molecules</b>. Each molecule has 2 hydrogen atoms and 1 oxygen atom, so 1 mol of water holds 2 mol of hydrogen atoms and 1 mol of oxygen atoms.',
				'How many moles of atoms are there in 2 mol of water?'
			],
			revealBody: [
				'<b>6 mol.</b> Each molecule has 3 atoms, so 2 mol of molecules hold $2 \\times 3 = 6$ mol of atoms: 4 mol of hydrogen and 2 mol of oxygen.'
			],
			callout: {
				kind: 'warn',
				text: 'Always say what you are counting. “A mole of oxygen” could mean $\\ce{O}$ atoms or $\\ce{O2}$ molecules, and 1 mol of $\\ce{O2}$ holds 2 mol of oxygen atoms.'
			},
			changes: [
				'− the bags',
				'+ two water molecules, atoms counted',
				'+ moles-of-atoms panel',
				'~ (after you answer) the total fills in'
			],
			metrics: { n: '2 mol of $\\ce{H2O}$', N: '$1.204 \\times 10^{24}$ molecules', m: '—' },
			interact: {
				kind: 'input',
				prompt: 'Moles of atoms: …',
				answer: 6,
				tolerance: 0.01,
				hints: [
					{ values: [2], text: 'That counts the molecules. Each molecule has 3 atoms.' },
					{ values: [4], text: 'That’s the hydrogen only. Add the oxygen atoms too.' },
					{ values: [3], text: 'That’s the atoms in 1 mol of water. You have 2 mol.' }
				],
				otherHint: 'Count the atoms in one molecule of $\\ce{H2O}$, then multiply by 2.'
			},
			scene: { entities: waterScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: waterScene(true) },
							metrics: {
								n: '6 mol of atoms',
								N: '$1.204 \\times 10^{24}$ molecules',
								m: '—'
							}
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>mole</b> (mol) is a counting word, like a dozen: it says how many, not how heavy.</li><li>One mole is the number of atoms in 12 g of carbon: the <b>Avogadro constant</b>, $N_A = 6.02 \\times 10^{23}$ per mole.</li><li>A mole of any substance holds the same number of particles; heavier particles only make it heavier.</li><li>Number of particles <b>$N = n \\times N_A$</b>; moles $n = N \\div N_A$.</li><li>Always say which particle: 1 mol of $\\ce{H2O}$ is 3 mol of atoms, and 1 mol of $\\ce{O2}$ is 2 mol of oxygen atoms.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the mass of one mole, the molar mass, turns any mass on a scale into moles.'
			},
			changes: ['− water molecules and panel', '+ a dozen and a mole side by side', '+ recap card'],
			metrics: { n: '1 mol', N: NA, m: '12 g' },
			scene: {
				entities: {
					...eggs('egg', 170, 120, 9),
					eggL: text(170, 182, '1 dozen = 12', { size: 18 }),
					...scale('sc', 40, 300, 290, '12 g'),
					...pile('ch', 170, 290, 4),
					scL: text(170, 395, `1 mol = ${NA}`, { size: 18 }),
					rules: panel(420, 60, 355, RECAP_RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'How many moles of water molecules are in $3.01 \\times 10^{23}$ molecules of water?',
			answer: 0.5,
			tolerance: 0.01,
			unit: 'mol',
			explain: '$n = N \\div N_A = 3.01 \\times 10^{23} \\div 6.02 \\times 10^{23} = 0.5$ mol.'
		},
		{
			kind: 'choice',
			question: 'Compare 1 mol of copper atoms with 1 mol of carbon atoms. Which is true?',
			choices: [
				{ text: 'They have the same mass' },
				{ text: 'They have the same number of atoms; the copper is heavier', correct: true },
				{ text: 'The carbon has more atoms, because carbon atoms are smaller' }
			],
			explain:
				'A mole is a count, like a dozen. Copper atoms are heavier, so the mole of copper weighs more.'
		},
		{
			kind: 'choice',
			question: 'How many moles of oxygen atoms are in 1 mol of $\\ce{H2SO4}$?',
			choices: [{ text: '1' }, { text: '7' }, { text: '4', correct: true }],
			explain:
				'Each $\\ce{H2SO4}$ has 4 O atoms, so 1 mol of molecules holds 4 mol of O atoms. 7 is all the atoms together.'
		}
	]
};

export default lesson;
