import type { Entity } from '@dfs/engine';
import { atom, periodicTable } from '@dfs/kit-chem-2d';
import { circle, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/08-atomic-radius.md
 * Radii (pm): Li 152, Be 112, B 88, C 77, N 74, O 66, F 64; Na 186, Mg 160, Al 143,
 * Si 117, P 110, S 104, Cl 99; K 227, Rb 248, Cs 265. Ions: Na⁺ 102, Cl⁻ 181,
 * O²⁻ 140, F⁻ 133, Mg²⁺ 72, Al³⁺ 54. Cl₂ 198 pm → 99 pm. C–Cl 77 + 99 = 176 pm.
 */

type Entities = Record<string, Entity>;

// ── step 1: the swap, to scale (0.4 units per pm) ────────────────────────────
function swap(): Entities {
	const s = 0.4;
	return {
		atT: text(195, 90, 'atoms', { size: 18 }),
		na: circle(120, 210, 186 * s, { tone: 'blue', filled: true }),
		naS: text(120, 210, 'Na', { size: 18 }),
		naR: text(120, 315, '186 pm', { size: 16 }),
		cl: circle(270, 210, 99 * s, { tone: 'given', filled: true }),
		clS: text(270, 210, 'Cl', { size: 18 }),
		clR: text(270, 315, '99 pm', { size: 16 }),
		arrow: segment(350, 210, 440, 210, { width: 3, arrow: 'end', tone: 'muted' }),
		ionT: text(585, 90, 'ions in salt', { size: 18 }),
		nap: circle(510, 210, 102 * s, { tone: 'blue', filled: true }),
		napS: text(510, 210, '$\\ce{Na+}$', { size: 17 }),
		napR: text(510, 315, '102 pm', { size: 16 }),
		clm: circle(660, 210, 181 * s, { tone: 'given', filled: true }),
		clmS: text(660, 210, '$\\ce{Cl-}$', { size: 18 }),
		clmR: text(660, 315, '181 pm', { size: 16 }),
		q: text(400, 395, 'Why does one electron make such a difference?', {
			size: 19,
			tone: 'unknown'
		})
	};
}

// ── step 2: half a bond (0.8 units per pm) ───────────────────────────────────
function halfBond(): Entities {
	return {
		a1: circle(321, 190, 79, { tone: 'given', filled: true }),
		a2: circle(479, 190, 79, { tone: 'given', filled: true }),
		n1: circle(321, 190, 4, { tone: 'ink', filled: true }),
		n2: circle(479, 190, 4, { tone: 'ink', filled: true }),
		s1: text(300, 160, 'Cl', { size: 18 }),
		s2: text(458, 160, 'Cl', { size: 18 }),
		bond: segment(321, 300, 479, 300, { width: 2.5, arrow: 'both' }),
		bondL: text(400, 322, '198 pm', { size: 16 }),
		rad: segment(479, 190, 558, 190, { width: 2.5, arrow: 'end', tone: 'result' }),
		radL: text(528, 172, '99 pm', { size: 16, tone: 'result' }),
		def: text(400, 362, 'radius = half the distance between two bonded nuclei', { size: 17 }),
		calc: text(400, 400, 'Cl: 198 ÷ 2 = 99 pm', { size: 18, tone: 'result' })
	};
}

// ── step 3: across and down (0.3 units per pm) ───────────────────────────────
interface Row {
	head: string;
	syms: string[];
	radii: number[];
	gap: number;
	trend: string;
	metrics: Record<string, string>;
}

const ROWS: Record<string, Row> = {
	p2: {
		head: 'period 2: lithium → fluorine',
		syms: ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'],
		radii: [152, 112, 88, 77, 74, 66, 64],
		gap: 16,
		trend: 'across: smaller',
		metrics: { el: 'Li → F', r: '152 → 64 pm', core: '+1 → +7', shells: '2' }
	},
	p3: {
		head: 'period 3: sodium → chlorine',
		syms: ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'],
		radii: [186, 160, 143, 117, 110, 104, 99],
		gap: 16,
		trend: 'across: smaller',
		metrics: { el: 'Na → Cl', r: '186 → 99 pm', core: '+1 → +7', shells: '3' }
	},
	g1: {
		head: 'group 1: lithium → caesium',
		syms: ['Li', 'Na', 'K', 'Rb', 'Cs'],
		radii: [152, 186, 227, 248, 265],
		gap: 20,
		trend: 'down: bigger',
		metrics: { el: 'Li → Cs', r: '152 → 265 pm', core: '+1', shells: '2 → 6' }
	}
};

function rowScene(key: string) {
	const row = ROWS[key] ?? ROWS.p3!;
	const rs = row.radii.map((v) => v * 0.3);
	const w = 2 * rs.reduce((a, b) => a + b, 0) + row.gap * (rs.length - 1);
	let x = 400 - w / 2;
	const e: Entities = { head: text(400, 60, row.head, { size: 20 }) };
	rs.forEach((r, i) => {
		const cx = x + r;
		x += 2 * r + row.gap;
		e[`c${i}`] = circle(cx, 200, r, { tone: key === 'g1' ? 'blue' : 'given', filled: true });
		e[`t${i}`] = text(cx, 200, row.syms[i]!, { size: 16 });
		e[`v${i}`] = text(cx, 310, String(row.radii[i]), { size: 15 });
	});
	e.unit = text(400, 345, 'radius in pm', { size: 15, tone: 'muted' });
	e.trend = text(400, 385, row.trend, { size: 19, tone: 'result' });
	return { scene: { entities: e }, metrics: row.metrics };
}

// ── step 4: core charge and shells ───────────────────────────────────────────
function pullScene(): Entities {
	const core = (x: number, n: number, q: string, r: number, lab: string) =>
		atom(x, 180, [n], { nucleus: q, r0: r, nucleusR: 20, nucleusTone: 'accent', label: lab });
	return {
		k: core(150, 1, '+1', 91, 'potassium: 227 pm'),
		na: core(400, 1, '+1', 74, 'sodium: 186 pm'),
		cl: core(650, 7, '+7', 40, 'chlorine: 99 pm'),
		d1: text(400, 345, 'down: same core +1, one more shell → bigger', { size: 17 }),
		d2: text(400, 385, 'across: same shells, core +1 → +7 → smaller', {
			size: 17,
			tone: 'result'
		})
	};
}

// ── step 5: Na → Na⁺ ─────────────────────────────────────────────────────────
function shrink(revealed: boolean) {
	const e: Entities = {
		na: atom(220, 200, [2, 8, 1], { nucleus: 'Na', label: 'Na: 186 pm' }),
		arrow: segment(330, 200, 460, 200, { width: 3, arrow: 'end', tone: 'muted' })
	};
	if (revealed) {
		e.nap = atom(590, 200, [2, 8], {
			nucleus: 'Na',
			charge: '+',
			label: '$\\ce{Na+}$: 102 pm'
		});
		e.why = text(400, 395, 'shell 3 is gone; 11 protons hold 10 electrons', {
			size: 18,
			tone: 'result'
		});
	} else e.q = text(590, 200, '?', { size: 48, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: revealed
			? { el: 'Na⁺', r: '102 pm', core: '+9', shells: '2' }
			: { el: 'Na⁺', r: '?', core: '?', shells: '?' }
	};
}

// ── step 6: isoelectronic ions (0.5 units per pm) ────────────────────────────
const IONS = [
	{ p: 8, tex: '$\\ce{O^2-}$', hud: 'O²⁻', r: 140 },
	{ p: 9, tex: '$\\ce{F-}$', hud: 'F⁻', r: 133 },
	{ p: 11, tex: '$\\ce{Na+}$', hud: 'Na⁺', r: 102 },
	{ p: 12, tex: '$\\ce{Mg^2+}$', hud: 'Mg²⁺', r: 72 },
	{ p: 13, tex: '$\\ce{Al^3+}$', hud: 'Al³⁺', r: 54 }
];

function iso(pRaw: number) {
	const p = Math.round(pRaw) || 11;
	let idx = 0;
	IONS.forEach((ion, i) => {
		if (Math.abs(ion.p - p) < Math.abs(IONS[idx]!.p - p)) idx = i;
	});
	const ion = IONS[idx]!;
	return {
		scene: {
			entities: {
				cl: text(
					400,
					50,
					'$\\ce{Cl}$ 99 pm → $\\ce{Cl-}$ 181 pm: one more electron, same 17 protons',
					{
						size: 17,
						w: 640
					}
				),
				ion: circle(190, 220, ion.r * 0.5, { tone: 'blue', filled: true }),
				ionS: text(190, 220, ion.tex, { size: 19 }),
				ionE: text(190, 320, '10 electrons: 2, 8', { size: 16 }),
				tab: table(
					380,
					90,
					[
						['ion', 'protons', 'electrons', 'radius'],
						...IONS.map((x) => [x.tex, String(x.p), '10', `${x.r} pm`])
					],
					{ colW: [90, 90, 100, 110], rowH: 40, highlightRow: idx + 1 }
				),
				rule: text(400, 395, 'more protons, same electrons → smaller', {
					size: 18,
					tone: 'result'
				})
			}
		},
		metrics: { el: ion.hud, r: `${ion.r} pm`, core: `+${ion.p - 2}`, shells: '2' }
	};
}

// ── step 7: C–Cl bond length (0.8 units per pm) ──────────────────────────────
function bond(revealed: boolean) {
	const e: Entities = {
		c: circle(300, 200, 62, { tone: 'muted', filled: true }),
		cS: text(300, 200, 'C', { size: 18 }),
		cl: circle(441, 200, 79, { tone: 'given', filled: true }),
		clS: text(441, 200, 'Cl', { size: 18 }),
		cR: text(270, 300, 'C: 77 pm', { size: 16 }),
		clR: text(470, 300, 'Cl: 99 pm', { size: 16 }),
		len: segment(300, 340, 441, 340, { width: 2.5, arrow: 'both' }),
		lenL: text(370, 362, revealed ? '176 pm' : '?', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		}),
		mol: text(655, 200, '$\\ce{CCl4}$ (tetrachloromethane)', { size: 17, w: 290 })
	};
	if (revealed)
		e.meas = text(400, 405, 'measured in $\\ce{CCl4}$: 177 pm', { size: 18, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: {
			el: 'C–Cl',
			r: revealed ? '176 pm' : '77 + 99',
			core: '—',
			shells: '2, 3'
		}
	};
}

// ── step 8: recap ────────────────────────────────────────────────────────────
const RADII: Record<string, number> = {
	Li: 152,
	Be: 112,
	B: 88,
	C: 77,
	N: 74,
	O: 66,
	F: 64,
	Na: 186,
	Mg: 160,
	Al: 143,
	Si: 117,
	P: 110,
	S: 104,
	Cl: 99,
	K: 227,
	Ca: 197,
	Rb: 248,
	Sr: 215,
	Cs: 265,
	Ba: 222
};

function recapScene(): Entities {
	const heat: Record<string, number> = {};
	for (const [s, r] of Object.entries(RADII)) heat[s] = Math.round((r / 265) * 100) / 100;
	return {
		pt: periodicTable(240, 70, { layout: 'main', periods: 6, cell: 40, heat, heatTone: 'blue' }),
		across: segment(240, 340, 560, 340, { width: 2.5, arrow: 'end' }),
		acrossT: text(400, 365, 'across a period: smaller', { size: 17 }),
		down: segment(215, 75, 215, 305, { width: 2.5, arrow: 'end' }),
		downT1: text(120, 180, 'down a group:', { size: 17 }),
		downT2: text(120, 205, 'bigger', { size: 17 }),
		ions: text(400, 410, 'positive ions smaller, negative ions bigger', {
			size: 17,
			tone: 'result'
		})
	};
}

const lesson: LessonInput = {
	id: 'atomic-radius',
	title: 'Atomic and ionic radius',
	summary:
		'A sodium atom is almost twice the size of a chlorine atom, yet in salt the chloride ion is the bigger one. The same tug of the nucleus explains both.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['electron-configuration', 'periodic-trends'],
	metrics: [
		{ key: 'el', label: 'Atom or ion' },
		{ key: 'r', label: 'Radius' },
		{ key: 'core', label: 'Core charge' },
		{ key: 'shells', label: 'Shells' }
	],
	goals: [
		{ text: 'Measure an atom’s radius as half the distance between two bonded nuclei', step: 2 },
		{ text: 'Describe how atomic radius changes across a period and down a group', step: 3 },
		{ text: 'Explain the trends with core charge and shells', step: 4 },
		{ text: 'Compare the size of an ion with its atom', step: 5 },
		{ text: 'Order ions with the same number of electrons by size', step: 6 }
	],
	steps: [
		{
			short: 'The big swap',
			chapter: 'problem',
			title: 'Why does sodium shrink and chlorine grow?',
			body: [
				'In “Ionic lattices” you saw that the chloride ions in salt are bigger than the sodium ions: 181 pm against 102 pm. But as atoms it is the other way round. A sodium atom (186 pm) is almost twice the size of a chlorine atom (99 pm).',
				'Losing one electron shrinks sodium a lot, and gaining one swells chlorine. Why does <b>one electron</b> make such a difference? And why is sodium the bigger atom, when chlorine has more protons and more electrons?'
			],
			callout: {
				kind: 'concept',
				text: '1 pm (a picometre) is $10^{-12}$ m, a millionth of a millionth of a metre. All four circles are drawn to the same scale.'
			},
			changes: ['+ sodium and chlorine atoms to scale', '+ their ions to scale', '+ the question'],
			metrics: { el: 'Na, Cl', r: '186, 99 pm', core: '?', shells: '?' },
			scene: { entities: swap() }
		},
		{
			short: 'Half a bond',
			chapter: 'insight',
			title: 'An atom has no edge: measure half a bond',
			body: [
				'An atom’s electron cloud fades out gradually, like the smell around an open jar of pickle, so it has no sharp edge. Chemists measure size from the distance between nuclei instead. In a chlorine molecule, $\\ce{Cl2}$, the nuclei are 198 pm apart, so a chlorine atom’s <b>radius</b> is half that: 99 pm.',
				'For a metal the same is done with neighbouring atoms in the solid metal. Sodium’s radius measured this way is 186 pm.'
			],
			callout: {
				kind: 'tip',
				text: 'Noble gases are left out of these comparisons. They don’t bond, so their size is measured a different way and can’t be compared fairly.'
			},
			changes: ['− atoms and ions', '+ a chlorine molecule with its bond length', '+ the radius'],
			metrics: { el: 'chlorine', r: '99 pm', core: '?', shells: '?' },
			scene: { entities: halfBond() }
		},
		{
			short: 'Across and down',
			chapter: 'explore',
			title: 'How size changes across a period and down a group',
			body: [
				'Switch between two rows and one column of the periodic table. Every circle is drawn to the same scale. Across period 3, from sodium to chlorine, atoms get <b>smaller</b>, even though each has one more proton and one more electron than the last. Down group 1, from lithium to caesium (cesium), they get <b>bigger</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'More electrons does not mean a bigger atom. Across a period the new electrons go into the same shell while the nucleus gets more positive, so the cloud is pulled in.'
			},
			changes: [
				'− the chlorine molecule',
				'+ a row of atoms to scale',
				'+ toggle: period 2, period 3 or group 1'
			],
			metrics: rowScene('p3').metrics,
			interact: {
				kind: 'toggle',
				key: 'row',
				label: 'Show',
				value: 'p3',
				options: [
					{ value: 'p2', label: 'period 2' },
					{ value: 'p3', label: 'period 3' },
					{ value: 'g1', label: 'group 1' }
				]
			},
			scene: rowScene('p3').scene,
			live: (v) => rowScene(String(v.row))
		},
		{
			short: 'Pull and shells',
			chapter: 'derive',
			title: 'Core charge pulls in; new shells push out',
			body: [
				'The reasons are the ones that set ionisation energy. Across period 3 the outer electrons stay in shell 3, but the <b>core charge</b> they feel (protons minus inner electrons) rises from $11 - 10 = +1$ in sodium to $17 - 10 = +7$ in chlorine. The stronger pull draws the whole cloud in.',
				'Down a group the core charge stays +1, but each atom has <b>one more shell</b>, further out. So potassium, with 4 shells, is bigger than sodium, with 3.'
			],
			callout: {
				kind: 'insight',
				text: 'Small atoms hold their outer electrons tightly, so they have high ionisation energies; big atoms hold them loosely. Size and ionisation energy are two views of the same pull.'
			},
			changes: ['− the row of atoms', '+ potassium, sodium and chlorine as core + outer shell'],
			metrics: { el: 'K, Na, Cl', r: '227, 186, 99 pm', core: '+1, +1, +7', shells: '4, 3, 3' },
			scene: { entities: pullScene() }
		},
		{
			short: 'Na → Na⁺',
			chapter: 'predict',
			title: 'What happens to sodium’s size when it loses an electron?',
			body: [
				'A sodium atom has a radius of 186 pm. It loses its single outer electron to become $\\ce{Na+}$. What happens to its size?'
			],
			revealBody: [
				'<b>It shrinks a lot</b>, from 186 pm to 102 pm. The lost electron was the only one in shell 3, so the outer shell is now shell 2, much closer in. Those 8 outer electrons feel a core charge of $11 - 2 = +9$, and 11 protons now pull on only 10 electrons.'
			],
			callout: {
				kind: 'insight',
				text: 'Every positive ion is smaller than its atom: $\\ce{Mg^2+}$ is 72 pm against 160 pm for a magnesium atom.'
			},
			changes: [
				'− the three atoms',
				'+ sodium atom and a “?”',
				'~ (after you answer) the sodium ion'
			],
			metrics: shrink(false).metrics,
			predict: {
				question: 'When sodium becomes $\\ce{Na+}$, its radius…',
				choices: [
					{
						text: 'hardly changes: an electron is tiny',
						hint: 'The electron is tiny, but it was the only one in shell 3. Removing it removes the whole outer shell.'
					},
					{
						text: 'grows: the ion is charged now',
						hint: 'A positive ion has more protons than electrons, so the electrons left are pulled in harder, not pushed out.'
					},
					{ text: 'shrinks a lot', correct: true }
				]
			},
			scene: shrink(false).scene,
			live: ({ revealed }) => shrink(revealed === true)
		},
		{
			short: 'Ten electrons',
			chapter: 'explore',
			title: 'Same electrons, more protons: smaller',
			body: [
				'Chlorine changes the other way. $\\ce{Cl-}$ (181 pm) is much bigger than a chlorine atom (99 pm). It has the same 17 protons but one more electron in its outer shell, and the extra electron repels the others, so the cloud spreads out.',
				'Now compare ions that all have <b>10 electrons</b> (2, 8), like a neon atom. Slide from the oxide ion to the aluminium ion. Each has one more proton pulling on the same 10 electrons, so each is <b>smaller</b> than the one before.'
			],
			callout: {
				kind: 'tip',
				text: 'Atoms or ions with the same number of electrons are <b>isoelectronic</b>. In an isoelectronic series, more protons always means a smaller radius.'
			},
			changes: [
				'− sodium and its ion',
				'+ one ion to scale',
				'+ table of five ions with 10 electrons',
				'+ slider: protons'
			],
			metrics: iso(11).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'p',
						label: 'Protons',
						min: 8,
						max: 13,
						step: 1,
						value: 11,
						snaps: [8, 9, 11, 12, 13]
					}
				]
			},
			scene: iso(11).scene,
			live: (v) => iso(Number(v.p))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Predict the length of a C–Cl bond',
			body: [
				'Covalent radii add up. A carbon atom’s radius is 77 pm and a chlorine atom’s is 99 pm. Predict the distance between the nuclei in a C–Cl bond, as in tetrachloromethane, $\\ce{CCl4}$. Give it in pm.'
			],
			revealBody: [
				'$77 + 99 =$ <b>176 pm</b>. The measured C–Cl distance in $\\ce{CCl4}$ is 177 pm, so radii measured in one molecule work in others too.'
			],
			callout: {
				kind: 'tip',
				text: 'This is how chemists estimate bond lengths in molecules nobody has measured yet.'
			},
			changes: [
				'− the ions',
				'+ carbon and chlorine circles with their radii',
				'~ (after you answer) the bond length'
			],
			metrics: bond(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'C–Cl distance in pm: …',
				answer: 176,
				tolerance: 1,
				hints: [
					{
						values: [88],
						text: 'That is half of 176. Each radius is already a half-distance, so add the two radii.'
					},
					{ values: [198], text: 'That is Cl–Cl: two chlorine radii. One atom here is carbon.' },
					{
						values: [22],
						text: 'That is the difference. The distance between nuclei is the sum of the two radii.'
					},
					{ values: [154], text: 'That is C–C: two carbon radii. One atom here is chlorine.' }
				],
				otherHint: 'Distance between the nuclei = radius of C + radius of Cl.'
			},
			scene: bond(false).scene,
			live: ({ revealed }) => bond(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Atomic radius</b> is half the distance between two bonded nuclei, measured in pm.</li><li><b>Across a period</b> atoms get smaller: same shell, bigger core charge.</li><li><b>Down a group</b> atoms get bigger: one more shell each time.</li><li><b>Positive ions</b> are smaller than their atoms (an outer shell lost); <b>negative ions</b> are bigger (extra electrons repel).</li><li>In an <b>isoelectronic</b> series, more protons means smaller.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: electronegativity, how hard an atom pulls on the electrons it shares in a bond. Small atoms with a big core charge pull hardest.'
			},
			changes: ['− carbon and chlorine', '+ periodic table shaded by radius', '+ the two trends'],
			metrics: { el: 'any atom', r: 'half a bond', core: 'up across', shells: 'up down' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'The distance between the two nuclei in a $\\ce{Br2}$ molecule is 228 pm. What is the atomic radius of bromine?',
			answer: 114,
			tolerance: 0.5,
			unit: 'pm',
			explain:
				'Atomic radius is half the distance between two bonded nuclei: $228 \\div 2 = 114$ pm.'
		},
		{
			kind: 'choice',
			question:
				'$\\ce{Cl-}$, $\\ce{Ar}$, $\\ce{K+}$ and $\\ce{Ca^2+}$ all have 18 electrons. Which is the largest?',
			choices: [
				{ text: '$\\ce{Ca^2+}$' },
				{ text: '$\\ce{Ar}$' },
				{ text: '$\\ce{Cl-}$', correct: true },
				{ text: '$\\ce{K+}$' }
			],
			explain:
				'In an isoelectronic series, fewer protons pull the same electrons less tightly; $\\ce{Cl-}$ has only 17 protons.'
		},
		{
			kind: 'choice',
			question: 'Going down group 1 from lithium to caesium, atoms…',
			choices: [
				{ text: 'get bigger, because each adds a shell', correct: true },
				{ text: 'get smaller, because the nuclear charge rises' },
				{ text: 'stay the same size' }
			],
			explain: 'Each step down adds a new shell of electrons further from the nucleus.'
		}
	]
};

export default lesson;
