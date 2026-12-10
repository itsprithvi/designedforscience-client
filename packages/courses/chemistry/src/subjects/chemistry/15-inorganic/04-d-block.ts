import type { Entity } from '@dfs/engine';
import { glass, orbitalBoxes } from '@dfs/kit-chem-2d';
import { chart, panel, rect, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-inorganic/04-d-block.md
 * Configurations after [Ar]: Sc 3d1 4s2 … Cr 3d5 4s1 … Cu 3d10 4s1, Zn 3d10 4s2.
 * Successive IEs (NIST, kJ/mol): Ca 590, 1145, 4912, 6491; Fe 763, 1562, 2957, 5290.
 * Fe3+ 3d5: 5 unpaired, μ = √35 = 5.92 BM. Vanadium: VO2+ (+5) 3d0 yellow, VO2+ (+4) 3d1 blue,
 * V3+ 3d2 green, V2+ 3d3 violet. The 3d row strip is drawn from rects (the kit's table can't
 * show one row alone).
 */

type Entities = Record<string, Entity>;

const SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹', '¹⁰'];

interface D {
	sym: string;
	name: string;
	d: number;
	s: number;
}
const ROW: D[] = [
	{ sym: 'Sc', name: 'scandium', d: 1, s: 2 },
	{ sym: 'Ti', name: 'titanium', d: 2, s: 2 },
	{ sym: 'V', name: 'vanadium', d: 3, s: 2 },
	{ sym: 'Cr', name: 'chromium', d: 5, s: 1 },
	{ sym: 'Mn', name: 'manganese', d: 5, s: 2 },
	{ sym: 'Fe', name: 'iron', d: 6, s: 2 },
	{ sym: 'Co', name: 'cobalt', d: 7, s: 2 },
	{ sym: 'Ni', name: 'nickel', d: 8, s: 2 },
	{ sym: 'Cu', name: 'copper', d: 10, s: 1 },
	{ sym: 'Zn', name: 'zinc', d: 10, s: 2 }
];

/** Unpaired electrons in a subshell of `boxes` orbitals holding `n` electrons (Hund). */
const unpaired = (n: number, boxes = 5) => (n <= boxes ? n : 2 * boxes - n);
const cfgText = (d: number, s?: number) => `3d${SUP[d]}${s ? ` 4s${SUP[s]}` : ''}`;
const cfgTex = (d: number, s?: number) => `$[\\ce{Ar}]\\,3d^{${d}}${s ? `\\,4s^{${s}}` : ''}$`;

// ── Step 1 ─────────────────────────────────────────────────────────────────
function tube(
	id: string,
	x: number,
	colour: string,
	f: string,
	name: string,
	h = 200,
	base = 360
): Entities {
	return {
		[id]: glass('tube', x, base, {
			w: 50,
			h,
			fill: 0.6,
			liquid: colour,
			liquidAlpha: colour === '#ffffff' ? 0.05 : 0.6
		}),
		[`${id}F`]: text(x, base + 25, f, { size: 17 }),
		[`${id}N`]: text(x, base + 50, name, { size: 14, tone: 'muted' })
	};
}

// ── Step 2 ─────────────────────────────────────────────────────────────────
function rowScene(zIn: number) {
	const z = Math.max(21, Math.min(30, Math.round(zIn)));
	const e = ROW[z - 21]!;
	const note =
		e.sym === 'Cr'
			? 'exception: half-full 3d is extra stable'
			: e.sym === 'Cu'
				? 'exception: full 3d is extra stable'
				: e.sym === 'Zn'
					? '3d and 4s both full'
					: '4s full, 3d filling';
	const strip: Entities = {};
	ROW.forEach((r, i) => {
		strip[`cell${i}`] = rect(405 + i * 36, 70, 36, 36, {
			tone: i === z - 21 ? 'accent' : 'blue',
			fill: i === z - 21 ? 0.45 : 0.12
		});
		strip[`cellT${i}`] = text(423 + i * 36, 88, r.sym, { size: 15 });
	});
	const u = unpaired(e.d) + (e.s === 1 ? 1 : 0);
	return {
		scene: {
			entities: {
				ob: orbitalBoxes(60, 130, ['3d', '4s'], [5, 1], [e.d, e.s], { size: 46 }),
				sym: text(200, 250, e.sym, { size: 52, tone: 'accent' }),
				name: text(200, 300, `${e.name} (Z = ${z})`, { size: 20 }),
				cfg: text(200, 345, cfgTex(e.d, e.s), { size: 20 }),
				...strip,
				info: panel(
					400,
					150,
					375,
					[`unpaired electrons: ${u}`, 'after argon, 4s fills, then 3d', note],
					{ size: 16, highlight: 2 }
				)
			}
		},
		metrics: { el: e.name, cfg: cfgText(e.d, e.s), unp: u, ox: 0 }
	};
}

// ── Step 3 ─────────────────────────────────────────────────────────────────
function ionScene(revealed: boolean): Entities {
	return {
		fe: orbitalBoxes(60, 150, ['3d', '4s'], [5, 1], [6, revealed ? 0 : 2], { size: 46 }),
		feL: text(200, 235, revealed ? '$\\ce{Fe^2+}$' : 'Fe', { size: 20 }),
		ions: panel(
			420,
			110,
			350,
			[
				'Fe: $[\\ce{Ar}]\\,3d^6\\,4s^2$',
				revealed ? '$\\ce{Fe^2+}$: $[\\ce{Ar}]\\,3d^6$' : '$\\ce{Fe^2+}$: ?',
				...(revealed ? ['$\\ce{Fe^3+}$: $[\\ce{Ar}]\\,3d^5$'] : [])
			],
			{ size: 18, ...(revealed ? { highlight: 1 } : {}) }
		)
	};
}

// ── Step 5 ─────────────────────────────────────────────────────────────────
interface VCase {
	f: string;
	name: string;
	d: number;
	colour: string;
}
const VAN: Record<string, VCase> = {
	'5': { f: '$\\ce{VO2+}$', name: 'dioxovanadium(V) ion', d: 0, colour: '#e8c840' },
	'4': { f: '$\\ce{VO^2+}$', name: 'oxovanadium(IV) ion', d: 1, colour: '#3a7bd5' },
	'3': { f: '$\\ce{V^3+}$', name: 'vanadium(III) ion', d: 2, colour: '#3fa34d' },
	'2': { f: '$\\ce{V^2+}$', name: 'vanadium(II) ion', d: 3, colour: '#8a4fbf' }
};

function vScene(key: string) {
	const v = VAN[key] ?? VAN['5']!;
	return {
		scene: {
			entities: {
				vt: glass('tube', 150, 380, {
					w: 60,
					h: 240,
					fill: 0.7,
					liquid: v.colour,
					liquidAlpha: 0.7
				}),
				vb: orbitalBoxes(270, 160, ['3d'], [5], [v.d], { size: 44 }),
				vd: text(380, 230, `${v.d} d electron${v.d === 1 ? '' : 's'}`, { size: 17, tone: 'muted' }),
				vf: text(560, 250, v.f, { size: 34 }),
				vn: text(560, 300, v.name, { size: 18 }),
				vo: text(560, 335, `V is +${key}`, { size: 18, tone: 'accent' })
			}
		},
		metrics: { el: 'vanadium', cfg: cfgText(v.d), unp: v.d, ox: `+${key}` }
	};
}

// ── Step 6 ─────────────────────────────────────────────────────────────────
function magnetScene(revealed: boolean): Entities {
	return {
		fe3: orbitalBoxes(60, 150, ['3d'], [5], [revealed ? 5 : 0], { size: 50 }),
		fe3L: text(185, 235, '$\\ce{Fe^3+}$', { size: 18 }),
		magN: rect(60, 290, 120, 40, { tone: 'error', fill: 0.5 }),
		magNT: text(120, 310, 'N', { size: 20 }),
		magS: rect(180, 290, 120, 40, { tone: 'blue', fill: 0.5 }),
		magST: text(240, 310, 'S', { size: 20 }),
		magL: text(200, 360, 'paramagnetic: pulled by a magnet', { size: 14, tone: 'muted' }),
		work: panel(
			400,
			90,
			375,
			[
				'Fe: $[\\ce{Ar}]\\,3d^6\\,4s^2$',
				'lose 2 from 4s, then 1 from 3d',
				'$\\ce{Fe^3+}$: $[\\ce{Ar}]\\,3d^5$',
				`unpaired electrons: ${revealed ? '5' : '?'}`
			],
			{ title: '$\\ce{Fe^3+}$', size: 17, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
}

const RULES = [
	'4s fills first, and empties first',
	'Cr $3d^5\\,4s^1$, Cu $3d^{10}\\,4s^1$',
	'3d ≈ 4s energy: many ox. states',
	'unpaired e⁻ → paramagnetic',
	'transition: ion with partly filled d'
];

const lesson: LessonInput = {
	id: 'd-block',
	title: 'The d-block: why transition metals are special',
	summary:
		'Iron makes two different chlorides, vanadium shows four colours in one test tube, and zinc stays stubbornly colourless. The 3d and 4s electrons explain all three.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['transition-metals', 'electron-configuration'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'cfg', label: 'Configuration' },
		{ key: 'unp', label: 'Unpaired e⁻' },
		{ key: 'ox', label: 'Ox. state' }
	],
	goals: [
		{ text: 'Write configurations for scandium to zinc, including chromium and copper', step: 2 },
		{ text: 'Write configurations of transition-metal ions, removing 4s electrons first', step: 3 },
		{ text: 'Explain variable oxidation states using successive ionisation energies', step: 4 },
		{ text: 'Count unpaired d electrons and link them to magnetism', step: 6 },
		{ text: 'Use the definition of a transition element to explain why zinc is left out', step: 7 }
	],
	steps: [
		{
			short: 'Two iron chlorides',
			chapter: 'problem',
			title: 'Why can iron make two chlorides?',
			body: [
				'Sodium makes exactly one chloride, NaCl, and sodium is always $\\ce{Na+}$. Iron makes <b>two</b>: pale green iron(II) chloride, $\\ce{FeCl2}$, and yellow-brown iron(III) chloride, $\\ce{FeCl3}$.',
				'In one, iron is $\\ce{Fe^2+}$; in the other, $\\ce{Fe^3+}$. <b>Why can iron choose its charge when sodium cannot?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Iron sits in the <b>d-block</b>, the ten columns between groups 2 and 13. Its neighbours share the same habits: several oxidation states, coloured compounds, and a talent for catalysis.'
			},
			changes: ['+ three test tubes', '+ formulas and names'],
			metrics: { el: 'iron', cfg: '?', unp: '?', ox: '+2 or +3' },
			scene: {
				entities: {
					...tube('t1', 100, '#a8d48a', '$\\ce{FeCl2}$', 'iron(II) chloride'),
					...tube('t2', 280, '#d99a2b', '$\\ce{FeCl3}$', 'iron(III) chloride'),
					...tube('t3', 460, '#ffffff', '$\\ce{NaCl}$', 'sodium chloride'),
					ask: text(640, 160, '$\\ce{Fe^2+}$ or $\\ce{Fe^3+}$?', { size: 22 }),
					q: text(640, 260, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Filling the 3d',
			chapter: 'explore',
			title: 'Scandium to zinc: filling the 3d orbitals',
			body: [
				'Drag the slider from scandium (Z = 21) to zinc (Z = 30). After argon, the 4s orbital fills first; then each new electron goes into the five <b>3d</b> orbitals, one per box before any pair up.',
				'Watch chromium and copper. Chromium is $3d^5\\,4s^1$, not $3d^4\\,4s^2$, and copper is $3d^{10}\\,4s^1$: a <b>half-full or full 3d</b> set is so stable that one 4s electron moves in.'
			],
			callout: {
				kind: 'tip',
				text: 'The arrows show spin. One arrow alone in a box is an <b>unpaired electron</b>. Chromium, with six, has the most of the row.'
			},
			changes: [
				'− the test tubes',
				'+ 3d and 4s boxes',
				'+ strip of the 3d row',
				'+ element panel',
				'+ atomic number slider'
			],
			metrics: rowScene(26).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Atomic number', min: 21, max: 30, step: 1, value: 26 }]
			},
			scene: rowScene(26).scene,
			live: (v) => rowScene(Number(v.z))
		},
		{
			short: 'Which leave first?',
			chapter: 'predict',
			title: 'Which electrons does iron lose first?',
			body: [
				'Iron’s 4s orbital filled before its 3d orbitals. To make $\\ce{Fe^2+}$, iron must lose two electrons.',
				'Which two go?'
			],
			revealBody: [
				'<b>The two 4s electrons.</b> Once the 3d orbitals hold electrons, the 4s electrons are the outermost and the easiest to remove. So $\\ce{Fe^2+}$ is $[\\ce{Ar}]\\,3d^6$, and losing one more, from 3d, gives $\\ce{Fe^3+}$, $[\\ce{Ar}]\\,3d^5$.'
			],
			callout: {
				kind: 'concept',
				text: 'The rule for every transition metal: <b>4s fills first, and 4s empties first</b>. Copper(II), $\\ce{Cu^2+}$, is $[\\ce{Ar}]\\,3d^9$.'
			},
			changes: [
				'− the strip and the slider',
				'+ iron’s boxes',
				'+ ion panel',
				'~ (after you answer) the 4s box empties'
			],
			metrics: { el: 'Fe', cfg: '3d⁶ 4s²', unp: 4, ox: 0 },
			predict: {
				question: 'To make $\\ce{Fe^2+}$, iron loses…',
				choices: [
					{
						text: 'two 3d electrons: the last in is the first out',
						hint: '3d filled last, but once it holds electrons it sits closer in than 4s. The outermost electrons go first.'
					},
					{ text: 'the two 4s electrons', correct: true },
					{
						text: 'one 4s and one 3d electron',
						hint: 'Both 4s electrons are further out than any 3d electron, so both go before any 3d one.'
					}
				]
			},
			scene: { entities: ionScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: ionScene(true) },
							metrics: { el: 'Fe²⁺', cfg: '3d⁶', unp: 4, ox: '+2' }
						}
					: {}
		},
		{
			short: 'Many charges',
			chapter: 'derive',
			title: 'Why transition metals have several oxidation states',
			body: [
				'Calcium’s third electron would come from a full inner shell, so its third ionisation energy leaps to 4912 kJ/mol. Calcium stops at $\\ce{Ca^2+}$.',
				'Iron’s 3d and 4s electrons are <b>close in energy</b>. Each one costs a bit more than the last, with no huge jump. The energy given back when ions bond or meet water can pay for two electrons or for three, so iron forms both $\\ce{Fe^2+}$ and $\\ce{Fe^3+}$. Manganese goes all the way from +2 to +7.'
			],
			callout: {
				kind: 'warn',
				text: '“Last in, first out” is wrong for transition metals. 4s fills before 3d, but it also empties before 3d. Write the atom first, then take electrons from 4s.'
			},
			changes: ['− iron’s boxes and panel', '+ ionisation-energy chart', '+ “Compare” panel'],
			metrics: { el: 'Ca and Fe', cfg: '?', unp: '?', ox: '+2; +2 and +3' },
			scene: {
				entities: {
					ieT: text(255, 60, 'Ionisation energies (kJ/mol)', { size: 16 }),
					ie: chart(
						90,
						110,
						330,
						250,
						['1st', '2nd', '3rd', '4th'],
						[
							[590, 1145, 4912, 6491],
							[763, 1562, 2957, 5290]
						],
						{ max: 7000, ticks: 1000, tones: ['teal', 'accent'], legend: ['calcium', 'iron'] }
					),
					cmp: panel(
						460,
						90,
						315,
						[
							'Ca: big jump at the 3rd',
							'→ only $\\ce{Ca^2+}$',
							'Fe: steady climb',
							'→ $\\ce{Fe^2+}$ and $\\ce{Fe^3+}$',
							'3d and 4s: close in energy'
						],
						{ title: 'Compare', size: 17, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Vanadium’s colours',
			chapter: 'explore',
			title: 'One metal, four oxidation states, four colours',
			body: [
				'A classic demonstration: zinc in acid slowly takes electrons from a yellow vanadium(V) solution. The tube turns <b>blue</b>, then <b>green</b>, then <b>violet</b>, as vanadium drops from +5 to +4, +3 and +2.',
				'Choose an oxidation state. Each one has its own number of 3d electrons, and each has its own colour. Why the d electrons make colour is the subject of crystal field theory, a few lessons on.'
			],
			callout: {
				kind: 'insight',
				text: 'The oxidation number of V in $\\ce{VO^2+}$: oxygen is −2, the ion is 2+, so $x - 2 = +2$ and $x = +4$. Vanadium(V) in $\\ce{VO2+}$ has given away all five outer electrons: $3d^0$.'
			},
			changes: [
				'− the chart and panel',
				'+ a coloured test tube',
				'+ vanadium’s 3d boxes',
				'+ ion name',
				'+ oxidation-state toggle'
			],
			metrics: vScene('5').metrics,
			interact: {
				kind: 'toggle',
				key: 'v',
				label: 'Oxidation state',
				value: '5',
				options: [
					{ value: '5', label: '+5' },
					{ value: '4', label: '+4' },
					{ value: '3', label: '+3' },
					{ value: '2', label: '+2' }
				]
			},
			scene: vScene('5').scene,
			live: (v) => vScene(String(v.v))
		},
		{
			short: 'Unpaired electrons',
			chapter: 'technique',
			title: 'Counting unpaired electrons',
			body: [
				'Each unpaired electron behaves like a tiny magnet. A substance with unpaired electrons is <b>paramagnetic</b>: it is pulled into a magnetic field, and the more unpaired electrons, the stronger the pull.',
				'How many unpaired electrons does $\\ce{Fe^3+}$ have?'
			],
			revealBody: [
				'<b>5.</b> $\\ce{Fe^3+}$ is $3d^5$: five electrons, one in each of the five boxes, none paired. Iron(III) compounds are strongly paramagnetic. Zinc compounds, $3d^{10}$ with every electron paired, are not pulled at all.'
			],
			callout: {
				kind: 'tip',
				text: 'Syllabuses measure this pull as the spin-only magnetic moment, $\\mu = \\sqrt{n(n+2)}$ BM, where $n$ is the number of unpaired electrons. For $\\ce{Fe^3+}$: $\\sqrt{5 \\times 7} = \\sqrt{35} = 5.92$ BM.'
			},
			changes: [
				'− tube and ion',
				'+ Fe³⁺ 3d boxes',
				'+ a bar magnet',
				'+ working panel',
				'~ (after you answer) the boxes fill'
			],
			metrics: { el: 'Fe³⁺', cfg: '3d⁵', unp: '?', ox: '+3' },
			interact: {
				kind: 'input',
				prompt: 'Unpaired electrons in $\\ce{Fe^3+}$: …',
				answer: 5,
				tolerance: 0,
				hints: [
					{
						values: [4],
						text: 'That is $\\ce{Fe^2+}$, $3d^6$. $\\ce{Fe^3+}$ has lost one more electron.'
					},
					{
						values: [3],
						text: '3 is the charge, not the electron count. Write $\\ce{Fe^3+}$ as $3d^5$ and fill the boxes.'
					},
					{
						values: [1],
						text: 'Fill the boxes one electron each before pairing (Hund’s rule): 5 electrons in 5 boxes.'
					}
				],
				otherHint:
					'Write $\\ce{Fe^3+}$: take 2 electrons from 4s and 1 from 3d, then put the 3d electrons one per box.'
			},
			scene: { entities: magnetScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: magnetScene(true) },
							metrics: { el: 'Fe³⁺', cfg: '3d⁵', unp: 5, ox: '+3' }
						}
					: {}
		},
		{
			short: 'Zinc, the odd one out',
			chapter: 'insight',
			title: 'Why zinc is not a transition element',
			body: [
				'A <b>transition element</b> is one that forms at least one stable ion with a <b>partly filled d subshell</b>. Copper qualifies: $\\ce{Cu^2+}$ is $3d^9$, and its compounds are blue and paramagnetic.',
				'Zinc is in the d-block, but its only ion, $\\ce{Zn^2+}$, is $3d^{10}$: full. So zinc compounds are white or colourless, not magnetic, and zinc has only one oxidation state. Scandium’s only ion, $\\ce{Sc^3+}$, is $3d^0$, so some syllabuses leave scandium out too.'
			],
			callout: {
				kind: 'insight',
				text: 'Variable oxidation states make transition metals good <b>catalysts</b>: they can take electrons and give them back. Iron catalyses the Haber process, and vanadium(V) oxide the Contact process.'
			},
			changes: ['− boxes and magnet', '+ copper, zinc and scandium ions', '+ d-electron labels'],
			metrics: { el: 'Cu²⁺, Zn²⁺, Sc³⁺', cfg: '3d⁹, 3d¹⁰, 3d⁰', unp: '1, 0, 0', ox: '+2, +2, +3' },
			scene: {
				entities: {
					...tube('t1', 140, '#3a7bd5', '$\\ce{Cu^2+}$', '$3d^9$: partly filled', 180, 330),
					...tube('t2', 360, '#ffffff', '$\\ce{Zn^2+}$', '$3d^{10}$: full', 180, 330),
					...tube('t3', 580, '#ffffff', '$\\ce{Sc^3+}$', '$3d^0$: empty', 180, 330),
					col: text(140, 120, 'coloured', { size: 17, tone: 'blue' }),
					nc1: text(360, 120, 'colourless', { size: 17, tone: 'muted' }),
					nc2: text(580, 120, 'colourless', { size: 17, tone: 'muted' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>After argon, 4s fills, then 3d: iron is $[\\ce{Ar}]\\,3d^6\\,4s^2$. Chromium ($3d^5\\,4s^1$) and copper ($3d^{10}\\,4s^1$) are the exceptions.</li><li>Ions lose their <b>4s electrons first</b>: $\\ce{Fe^2+}$ is $3d^6$, $\\ce{Fe^3+}$ is $3d^5$.</li><li>3d and 4s electrons are close in energy, so transition metals have <b>several oxidation states</b>, often with different colours (vanadium +5, +4, +3, +2).</li><li>Unpaired d electrons make a substance <b>paramagnetic</b>; $\\mu = \\sqrt{n(n+2)}$ BM.</li><li>A <b>transition element</b> forms a stable ion with a partly filled d subshell, so zinc ($\\ce{Zn^2+}$, $3d^{10}$) is not one.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: transition-metal ions surrounded by molecules that each lend a pair of electrons: coordination compounds.'
			},
			changes: ['− the tubes', '+ Fe and Fe³⁺ boxes', '+ rules card'],
			metrics: { el: 'Fe and Fe³⁺', cfg: '3d⁶ 4s², 3d⁵', unp: '4, 5', ox: '0, +3' },
			scene: {
				entities: {
					fe: orbitalBoxes(40, 120, ['3d', '4s'], [5, 1], [6, 2], { size: 40 }),
					feL: text(165, 195, 'Fe $3d^6\\,4s^2$', { size: 17 }),
					fe3: orbitalBoxes(40, 260, ['3d', '4s'], [5, 1], [5, 0], { size: 40 }),
					fe3L: text(165, 335, '$\\ce{Fe^3+}$ $3d^5$', { size: 17 }),
					rules: panel(380, 70, 395, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the electron configuration of $\\ce{Fe^2+}$?',
			choices: [
				{ text: '$[\\ce{Ar}]\\,3d^4\\,4s^2$' },
				{ text: '$[\\ce{Ar}]\\,3d^6$', correct: true },
				{ text: '$[\\ce{Ar}]\\,3d^6\\,4s^2$' },
				{ text: '$[\\ce{Ar}]\\,3d^5\\,4s^1$' }
			],
			explain:
				'Iron is $[\\ce{Ar}]\\,3d^6\\,4s^2$, and ions lose their 4s electrons first, leaving $3d^6$.'
		},
		{
			kind: 'number',
			question:
				'Chromium is $[\\ce{Ar}]\\,3d^5\\,4s^1$. How many unpaired electrons does $\\ce{Cr^3+}$ have?',
			answer: 3,
			explain:
				'Remove the 4s electron, then two 3d: $\\ce{Cr^3+}$ is $3d^3$, one electron in each of three boxes.'
		},
		{
			kind: 'choice',
			question: 'Which of these ions gives colourless solutions?',
			choices: [
				{ text: '$\\ce{Cu^2+}$' },
				{ text: '$\\ce{Fe^3+}$' },
				{ text: '$\\ce{Zn^2+}$', correct: true },
				{ text: '$\\ce{V^3+}$' }
			],
			explain:
				'$\\ce{Zn^2+}$ is $3d^{10}$, a full d subshell, so it is colourless. The others have partly filled d subshells.'
		}
	]
};

export default lesson;
