import type { Entity } from '@dfs/engine';
import { atom, element, orbitalBoxes, periodicTable } from '@dfs/kit-chem-2d';
import { panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/06-electron-configuration.md
 * Filling order 1s 2s 2p 3s 3p 4s 3d 4p (n + l: 1, 2, 3, 3, 4, 4, 5, 5; ties → lower n).
 * C 1s² 2s² 2p² (2 unpaired); S [Ne] 3s² 3p⁴ (2); Fe [Ar] 3d⁶ 4s² (4); Fe²⁺ [Ar] 3d⁶.
 * Row lengths: 2, 8, 8, 18.
 */

type Entities = Record<string, Entity>;

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = (n: number) =>
	String(n)
		.split('')
		.map((d) => SUP[Number(d)])
		.join('');

/** The energy ladder: subshell, boxes, scene position of its orbitalBoxes. */
const LADDER: { name: string; boxes: number; x: number; y: number }[] = [
	{ name: '1s', boxes: 1, x: 100, y: 380 },
	{ name: '2s', boxes: 1, x: 100, y: 318 },
	{ name: '2p', boxes: 3, x: 170, y: 290 },
	{ name: '3s', boxes: 1, x: 100, y: 232 },
	{ name: '3p', boxes: 3, x: 170, y: 204 },
	{ name: '4s', boxes: 1, x: 100, y: 155 },
	{ name: '3d', boxes: 5, x: 290, y: 130 },
	{ name: '4p', boxes: 3, x: 170, y: 92 }
];

/** Electrons in each ladder subshell for z electrons (aufbau order). */
function fill(z: number): number[] {
	let left = z;
	return LADDER.map((s) => {
		const e = Math.max(0, Math.min(left, 2 * s.boxes));
		left -= e;
		return e;
	});
}

const unpairedIn = (e: number, boxes: number) => (e <= boxes ? e : 2 * boxes - e);

/** Plain-text configuration for the HUD, e.g. "1s² 2s² 2p⁶ 3s¹". */
function confText(z: number): string {
	const f = fill(z);
	return LADDER.filter((_, i) => f[i]! > 0)
		.map((s) => `${s.name}${sup(f[LADDER.indexOf(s)]!)}`)
		.join(' ');
}

/** KaTeX configuration, e.g. "$1s^2\,2s^2$". */
function confTex(z: number): string {
	const f = fill(z);
	const parts = LADDER.map((s, i) => (f[i]! > 0 ? `${s.name}^{${f[i]}}` : '')).filter(Boolean);
	return `$${parts.join('\\,')}$`;
}

function unpaired(z: number): number {
	const f = fill(z);
	return LADDER.reduce((a, s, i) => a + unpairedIn(f[i]!, s.boxes), 0);
}

const nameOf = (z: number) => (element(z)?.name ?? '').toLowerCase();

function ladder(z: number): Entities {
	const f = fill(z);
	const e: Entities = {
		eArrow: segment(60, 410, 60, 62, { width: 2.5, arrow: 'end', tone: 'muted' }),
		eLabel: text(60, 40, 'energy', { size: 16, tone: 'muted' })
	};
	LADDER.forEach((s, i) => {
		e[`b${s.name}`] = orbitalBoxes(s.x, s.y, [s.name], [s.boxes], [f[i]!], { size: 30 });
	});
	return e;
}

// ── step 1: argon and potassium ──────────────────────────────────────────────
function puzzle(): Entities {
	return {
		ar: atom(210, 200, [2, 8, 8], { nucleus: 'Ar', label: 'argon: 2, 8, 8' }),
		k: atom(590, 200, [2, 8, 8, 1], { nucleus: 'K', label: 'potassium: 2, 8, 8, 1' }),
		q: text(400, 400, 'Shell 3 holds up to 18. Why not 2, 8, 9?', { size: 19, tone: 'unknown' })
	};
}

// ── step 2: carbon (Hund's rule) ─────────────────────────────────────────────
function carbon(revealed: boolean) {
	const e: Entities = {
		cT: text(400, 70, 'carbon: 6 electrons', { size: 20 }),
		cBoxes: orbitalBoxes(253, 190, ['1s', '2s', '2p'], [1, 1, 3], [2, 2, revealed ? 2 : 0], {
			size: 50,
			highlight: [2]
		}),
		cQ: text(
			400,
			310,
			revealed ? 'one in each box, same spin' : '2 electrons left for 2p: where do they go?',
			{ size: 19, tone: revealed ? 'result' : 'unknown' }
		)
	};
	if (revealed) e.cWhy = text(400, 350, 'they repel, so they spread out', { size: 17 });
	return {
		scene: { entities: e },
		metrics: {
			el: 'carbon',
			e: '6',
			conf: revealed ? '1s² 2s² 2p²' : '?',
			unp: revealed ? '2' : '?'
		}
	};
}

// ── step 3: the energy ladder ────────────────────────────────────────────────
function filling(zRaw: number) {
	const z = Math.min(20, Math.max(1, Math.round(zRaw) || 11));
	return {
		scene: {
			entities: {
				...ladder(z),
				elName: text(620, 110, `${nameOf(z)}: ${z} electron${z === 1 ? '' : 's'}`, { size: 22 }),
				conf: text(620, 190, confTex(z), { size: 20, w: 300 }),
				rule: text(620, 300, 'fill from the bottom up, 2 per box', { size: 16, tone: 'muted' })
			}
		},
		metrics: { el: nameOf(z), e: String(z), conf: confText(z), unp: String(unpaired(z)) }
	};
}

// ── step 4: why 4s first ─────────────────────────────────────────────────────
function whyScene(): Entities {
	return {
		...ladder(19),
		nl: table(
			475,
			50,
			[
				['subshell', '$n$', '$l$', '$n + l$'],
				['3s', '3', '0', '3'],
				['3p', '3', '1', '4'],
				['4s', '4', '0', '4'],
				['3d', '3', '2', '5'],
				['4p', '4', '1', '5'],
				['5s', '5', '0', '5']
			],
			{ colW: [90, 55, 55, 80], rowH: 36, highlightRow: 3 }
		),
		r1: text(615, 335, 'lower $n + l$ fills first', { size: 16 }),
		r2: text(615, 365, 'a tie goes to the lower $n$', { size: 16 }),
		r3: text(615, 405, '4s: $4 + 0 = 4$, 3d: $3 + 2 = 5$', { size: 17, tone: 'result' })
	};
}

// ── step 5: noble-gas core ───────────────────────────────────────────────────
interface Short {
	z: number;
	core: 'Ne' | 'Ar';
	names: string[];
	boxes: number[];
	electrons: number[];
	short: string;
	hud: string;
}

const SHORT: Record<string, Short> = {
	Na: {
		z: 11,
		core: 'Ne',
		names: ['3s', '3p'],
		boxes: [1, 3],
		electrons: [1, 0],
		short: '$[\\text{Ne}]\\,3s^1$',
		hud: '[Ne] 3s¹'
	},
	P: {
		z: 15,
		core: 'Ne',
		names: ['3s', '3p'],
		boxes: [1, 3],
		electrons: [2, 3],
		short: '$[\\text{Ne}]\\,3s^2\\,3p^3$',
		hud: '[Ne] 3s² 3p³'
	},
	K: {
		z: 19,
		core: 'Ar',
		names: ['3d', '4s'],
		boxes: [5, 1],
		electrons: [0, 1],
		short: '$[\\text{Ar}]\\,4s^1$',
		hud: '[Ar] 4s¹'
	},
	Fe: {
		z: 26,
		core: 'Ar',
		names: ['3d', '4s'],
		boxes: [5, 1],
		electrons: [6, 2],
		short: '$[\\text{Ar}]\\,3d^6\\,4s^2$',
		hud: '[Ar] 3d⁶ 4s²'
	}
};

function shorthand(key: string) {
	const s = SHORT[key] ?? SHORT.Na!;
	const full = s.z === 26 ? '$1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^6\\,4s^2$' : confTex(s.z);
	const unp = s.electrons.reduce((a, e, i) => a + unpairedIn(e, s.boxes[i]!), 0);
	return {
		scene: {
			entities: {
				head: text(400, 60, `${nameOf(s.z)}: ${s.z} electrons`, { size: 21 }),
				full: text(400, 110, full, { size: 20, w: 420 }),
				core: rect(180, 165, 120, 60, { tone: 'muted', fill: 0.12 }),
				coreT: text(240, 195, `[${s.core}]`, { size: 22 }),
				coreL: text(
					240,
					250,
					s.core === 'Ne' ? '10 electrons, as in neon' : '18 electrons, as in argon',
					{ size: 15, tone: 'muted' }
				),
				outer: orbitalBoxes(350, 195, s.names, s.boxes, s.electrons, { size: 40 }),
				short: text(400, 320, s.short, { size: 24, w: 300 }),
				coreRule: text(400, 370, 'core = the noble gas before it', { size: 16, tone: 'muted' })
			}
		},
		metrics: { el: nameOf(s.z), e: String(s.z), conf: s.hud, unp: String(unp) }
	};
}

// ── step 6: blocks ───────────────────────────────────────────────────────────
function blocksScene(): Entities {
	const x0 = 58;
	const cell = 38;
	return {
		pt: periodicTable(x0, 70, { periods: 4, cell, colorBy: 'block', groupLabels: true }),
		sB: text(x0 + cell, 255, 's-block', { size: 16, tone: 'error' }),
		dB: text(x0 + 7 * cell, 255, 'd-block', { size: 16, tone: 'blue' }),
		pB: text(x0 + 15 * cell, 255, 'p-block', { size: 16, tone: 'given' }),
		row4: text(400, 310, 'row 4: 4s (2) + 3d (10) + 4p (6) = 18 elements', {
			size: 17,
			tone: 'result'
		}),
		row23: text(400, 350, 'rows 2 and 3: s (2) + p (6) = 8', { size: 17 }),
		row1: text(400, 390, 'row 1: 1s only = 2', { size: 17 })
	};
}

// ── step 7: sulfur ───────────────────────────────────────────────────────────
function sulfur(revealed: boolean) {
	const e: Entities = {
		sT: text(400, 60, 'sulfur (sulphur): 16 electrons', { size: 20 }),
		sBoxes: orbitalBoxes(
			176,
			180,
			['1s', '2s', '2p', '3s', '3p'],
			[1, 1, 3, 1, 3],
			[2, 2, 6, 2, revealed ? 4 : 0],
			{ size: 40, highlight: [4] }
		),
		sConf: text(
			400,
			290,
			revealed
				? '$1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^4 = [\\text{Ne}]\\,3s^2\\,3p^4$'
				: '$1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^{?}$',
			{ size: 20, w: 520 }
		)
	};
	if (revealed)
		e.sWhy = text(400, 340, '3p: one pair and 2 unpaired', { size: 18, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: {
			el: 'sulfur',
			e: '16',
			conf: revealed ? '[Ne] 3s² 3p⁴' : '?',
			unp: revealed ? '2' : '?'
		}
	};
}

// ── step 8: recap ────────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		order: text(400, 60, '1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p', { size: 20, w: 560 }),
		neon: orbitalBoxes(278, 140, ['1s', '2s', '2p'], [1, 1, 3], [2, 2, 6], { size: 40 }),
		neonT: text(400, 212, 'neon: $1s^2\\,2s^2\\,2p^6$', { size: 18 }),
		rules: panel(
			120,
			245,
			560,
			[
				'Aufbau: lowest energy first',
				'Pauli: at most 2 per orbital, opposite spins',
				'Hund: spread out before pairing'
			],
			{ title: 'Three filling rules', size: 17, lineH: 38 }
		)
	};
}

const lesson: LessonInput = {
	id: 'electron-configuration',
	title: 'Filling orbitals: 1s² 2s² 2p⁶',
	summary:
		'Shell 3 can hold 18 electrons, yet potassium’s 19th electron starts shell 4. Fill an atom’s orbitals one electron at a time and the whole periodic table falls out.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['quantum-numbers'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'e', label: 'Electrons' },
		{ key: 'conf', label: 'Configuration' },
		{ key: 'unp', label: 'Unpaired' }
	],
	goals: [
		{ text: 'Use Hund’s rule to place electrons in a subshell', step: 2 },
		{ text: 'Fill subshells in order of energy, including 4s before 3d', step: 3 },
		{ text: 'Explain the filling order with the $n + l$ rule', step: 4 },
		{ text: 'Write a configuration in full and with a noble-gas core', step: 5 },
		{
			text: 'Link the s, p and d blocks of the periodic table to the subshell being filled',
			step: 6
		}
	],
	steps: [
		{
			short: 'Shell 4 already?',
			chapter: 'problem',
			title: 'Why does potassium start a new shell?',
			body: [
				'In “Quantum numbers” you saw that shell 3 has 9 orbitals, so it can hold 18 electrons. Yet argon, with 2, 8, 8, ends a row of the periodic table, and potassium’s 19th electron starts shell 4 instead of joining shell 3.',
				'Why would an electron skip the empty room in shell 3? <b>The order in which orbitals fill</b> answers it, and it builds the whole periodic table.'
			],
			callout: {
				kind: 'concept',
				text: 'An atom’s <b>electron configuration</b> lists how many electrons sit in each subshell, like $1s^2\\,2s^2\\,2p^6$ for neon.'
			},
			changes: ['+ argon and potassium atoms', '+ the question'],
			metrics: { el: 'potassium', e: '19', conf: '?', unp: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Carbon’s 2p',
			chapter: 'predict',
			title: 'Where do carbon’s last two electrons go?',
			body: [
				'Before potassium, start small. Carbon has 6 electrons. Two fill the 1s orbital and two fill 2s. The last two go into 2p, which has three boxes (orbitals) of the same energy. How do they sit?'
			],
			revealBody: [
				'<b>One in each box, with the same spin.</b> Electrons repel each other, so they spread out over empty orbitals of equal energy before they pair up. This is <b>Hund’s rule</b>. It is like passengers on a bus taking an empty double seat before sitting next to a stranger.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t pair electrons in a subshell until every box in it has one. In 2p, pairing starts only with the fourth electron, in oxygen.'
			},
			changes: [
				'− argon and potassium',
				'+ carbon’s orbital boxes',
				'~ (after you answer) the two 2p electrons'
			],
			metrics: carbon(false).metrics,
			predict: {
				question: 'Where do carbon’s two 2p electrons go?',
				choices: [
					{
						text: 'Both in the first box, as a pair',
						hint: 'That box would be full while two boxes of the same energy stay empty. Electrons repel, so they avoid sharing while an empty box is free.'
					},
					{ text: 'One in each of two boxes, same spin', correct: true },
					{
						text: 'One in each of two boxes, opposite spins',
						hint: 'Separate boxes is right. But electrons alone in boxes of one subshell point the same way: that arrangement has the lowest energy.'
					}
				]
			},
			scene: carbon(false).scene,
			live: ({ revealed }) => carbon(revealed === true)
		},
		{
			short: 'The energy ladder',
			chapter: 'explore',
			title: 'Electrons fill the lowest energy first',
			body: [
				'Electrons go into the <b>lowest-energy subshell that has room</b>, two to an orbital with opposite spins (Pauli’s rule) and spread out by Hund’s rule. This is the <b>aufbau principle</b>, from the German for “building up”. Drag the slider to add electrons one at a time.',
				'Watch electron 19. On the ladder, 4s sits <b>below</b> 3d, so potassium’s last electron goes into 4s. The 3d subshell stays empty until scandium, element 21.'
			],
			callout: {
				kind: 'tip',
				text: 'Write each subshell with its electrons as a superscript: $3p^5$ means 5 electrons in the 3p subshell.'
			},
			changes: ['− carbon’s boxes', '+ energy ladder of subshells', '+ slider: electrons'],
			metrics: filling(11).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Electrons', min: 1, max: 20, step: 1, value: 11 }]
			},
			scene: filling(11).scene,
			live: (v) => filling(Number(v.z))
		},
		{
			short: 'Why 4s first?',
			chapter: 'derive',
			title: 'Why 4s comes before 3d',
			body: [
				'A subshell’s energy depends on both $n$ and $l$. A rule that fits the order: <b>add $n + l$; the lower total fills first</b>, and when two totals tie, the one with the lower $n$ goes first. For 4s, $4 + 0 = 4$. For 3d, $3 + 2 = 5$. So 4s fills first.',
				'Why? The 4s cloud has small parts that dip in close to the nucleus, inside the inner shells. There the electron feels almost the full pull of the nucleus, which lowers its energy below 3d in potassium and calcium.'
			],
			callout: {
				kind: 'insight',
				text: 'The same rule continues the order: 4p ($4 + 1 = 5$), then 5s ($5 + 0 = 5$), then 4d ($4 + 2 = 6$).'
			},
			changes: ['~ the ladder shows potassium', '+ table of n + l'],
			metrics: {
				el: 'potassium',
				e: '19',
				conf: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹',
				unp: '1'
			},
			scene: { entities: whyScene() }
		},
		{
			short: 'Shorthand',
			chapter: 'technique',
			title: 'A shortcut: the noble-gas core',
			body: [
				'Every atom after neon starts $1s^2\\,2s^2\\,2p^6$, so chemists write that core as <b>[Ne]</b>, and the core of every atom after argon as [Ar]. Only the outer electrons are written out, and they are the ones that react. Switch between the four atoms.',
				'Iron has 26 electrons. After the argon core it fills 4s and then puts 6 electrons into 3d. Hund’s rule spreads them out: one pair and four unpaired.'
			],
			callout: {
				kind: 'warn',
				text: '4s fills before 3d, but once 3d holds electrons, 4s is the higher of the two. So when iron forms ions it loses its <b>4s electrons first</b>: $\\ce{Fe^2+}$ is $[\\text{Ar}]\\,3d^6$, not $[\\text{Ar}]\\,3d^4\\,4s^2$.'
			},
			changes: ['− ladder and table', '+ the core and the outer boxes', '+ toggle: atom'],
			metrics: shorthand('Na').metrics,
			interact: {
				kind: 'toggle',
				key: 'atom',
				label: 'Atom',
				value: 'Na',
				options: [
					{ value: 'Na', label: 'Na' },
					{ value: 'P', label: 'P' },
					{ value: 'K', label: 'K' },
					{ value: 'Fe', label: 'Fe' }
				]
			},
			scene: shorthand('Na').scene,
			live: (v) => shorthand(String(v.atom))
		},
		{
			short: 'The blocks',
			chapter: 'insight',
			title: 'The periodic table is the filling order',
			body: [
				'Lay the elements out in order of their electrons and the table appears. Each row (period) starts a new s subshell. The two left-hand columns are the <b>s-block</b>, where the last electron goes into an s orbital. The six right-hand columns are the <b>p-block</b>, and the ten in the middle are the <b>d-block</b>.',
				'Row 4 has 18 elements because it fills 4s (2 electrons), then 3d (10), then 4p (6). Rows 2 and 3 have no d subshell to fill, so they have 8. A few d-block atoms, such as chromium and copper, bend the order slightly; you will meet them with the d-block.'
			],
			callout: {
				kind: 'concept',
				text: 'An element’s block and row tell you its outer configuration: sulfur is in row 3, fourth column of the p-block, so it ends $3p^4$.'
			},
			changes: ['− the core and boxes', '+ the periodic table coloured by block', '+ row lengths'],
			metrics: { el: 'rows 1–4', e: '1 to 36', conf: 's, p, d blocks', unp: '—' },
			scene: { entities: blocksScene() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How many unpaired electrons does sulfur have?',
			body: [
				'Sulfur has 16 electrons. Filling the ladder, $1s^2\\,2s^2\\,2p^6\\,3s^2$ uses 12 of them. Where do the last 4 go, and how many electrons end up alone in a box (unpaired)?'
			],
			revealBody: [
				'The last 4 go into <b>3p</b>: one in each of the three boxes, then the fourth pairs up. That leaves <b>2 unpaired electrons</b>. Sulfur is $[\\text{Ne}]\\,3s^2\\,3p^4$.'
			],
			callout: {
				kind: 'tip',
				text: 'Unpaired electrons are the ones an atom can share in bonds. Sulfur’s two explain why it forms $\\ce{H2S}$, as oxygen forms $\\ce{H2O}$.'
			},
			changes: [
				'− the periodic table',
				'+ sulfur’s boxes, 3p empty',
				'~ (after you answer) 3p fills'
			],
			metrics: sulfur(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Unpaired electrons in sulfur: …',
				answer: 2,
				tolerance: 0,
				hints: [
					{
						values: [4],
						text: 'That is the number of 3p electrons. Three go one per box; the fourth pairs up.'
					},
					{
						values: [0],
						text: 'Pairs form only once every box in the subshell has one. 3p has 4 electrons in 3 boxes.'
					},
					{
						values: [6],
						text: 'That is all the outer electrons, $3s^2\\,3p^4$. Count only electrons alone in a box.'
					}
				],
				otherHint:
					'Fill 3p by Hund’s rule: one in each of the three boxes, then the fourth pairs up. How many are left alone?'
			},
			scene: sulfur(false).scene,
			live: ({ revealed }) => sulfur(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Electrons fill the <b>lowest-energy</b> subshell with room first (aufbau): 1s, 2s, 2p, 3s, 3p, <b>4s, 3d</b>, 4p.</li><li><b>Pauli:</b> at most 2 electrons per orbital, with opposite spins.</li><li><b>Hund:</b> in a subshell, electrons take empty boxes one at a time, with the same spin, before pairing.</li><li>Write it in full, $1s^2\\,2s^2\\,2p^6\\,3s^1$, or with a noble-gas core, $[\\text{Ne}]\\,3s^1$.</li><li>The s, p and d blocks of the periodic table show which subshell is filling.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how much energy it takes to pull the outermost electron off an atom, and how that energy reveals the shells and subshells you have filled.'
			},
			changes: ['− sulfur’s boxes', '+ the filling order', '+ neon’s boxes', '+ the three rules'],
			metrics: { el: 'any atom', e: 'Z', conf: 'aufbau, Pauli, Hund', unp: 'Hund' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Potassium has 19 electrons. Its configuration is…',
			choices: [
				{ text: '$[\\text{Ar}]\\,3d^1$' },
				{ text: '$[\\text{Ar}]\\,4s^1$', correct: true },
				{ text: '$[\\text{Ne}]\\,3s^2\\,3p^7$' }
			],
			explain: '4s is lower in energy than 3d, so it fills first; a p subshell holds at most 6.'
		},
		{
			kind: 'number',
			question: 'Nitrogen is $1s^2\\,2s^2\\,2p^3$. How many unpaired electrons does it have?',
			answer: 3,
			unit: 'electrons',
			explain:
				'By Hund’s rule the three 2p electrons go one into each of the three 2p boxes, so all three are unpaired.'
		},
		{
			kind: 'choice',
			question: 'Chlorine has 17 electrons. Its configuration is…',
			choices: [
				{ text: '$1s^2\\,2s^2\\,2p^6\\,3s^1\\,3p^6$' },
				{ text: '$1s^2\\,2s^2\\,2p^6\\,3p^7$' },
				{ text: '$1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^5$', correct: true }
			],
			explain: 'Fill in order 1s, 2s, 2p, 3s, 3p: $2 + 2 + 6 + 2 + 5 = 17$.'
		}
	]
};

export default lesson;
