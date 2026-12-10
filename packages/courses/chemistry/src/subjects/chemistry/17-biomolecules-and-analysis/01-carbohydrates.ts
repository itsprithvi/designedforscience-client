import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-biomolecules-and-analysis/01-carbohydrates.md
 * Glucose is one `molecule` (letters) with the same 17 atoms as an open chain
 * (Fischer-style column) and as a ring (flat hexagon, substituents pointing
 * out, wedge = up, hash = down), so the toggle slides the chain into a ring.
 * Joined rings are single molecules too, so bridges fade in as bonds.
 *
 * Numbers (C 12.0, H 1.0, O 16.0): glucose 180, maltose 342, water 18;
 * n units: C(6n) H(10n+2) O(5n+1), Mr = 162n + 18 (n = 3: 504, n = 8: 1314).
 */

type Entities = Record<string, Entity>;

const SUB = '₀₁₂₃₄₅₆₇₈₉';
const sub = (n: number) =>
	String(n)
		.split('')
		.map((d) => SUB[Number(d)])
		.join('');
const formulaOf = (n: number) => `C${sub(6 * n)}H${sub(10 * n + 2)}O${sub(5 * n + 1)}`;
const ceOf = (n: number) => `$\\ce{C${6 * n}H${10 * n + 2}O${5 * n + 1}}$`;

const deg = (a: number, r: number): [number, number] => [
	r * Math.cos((a * Math.PI) / 180),
	-r * Math.sin((a * Math.PI) / 180)
];

// ── Glucose: open chain ↔ ring (atoms 0–5 C1–C6, 6–11 O1–O6, 12–16 H1–H5) ──
const GLC_ELS = [
	'C',
	'C',
	'C',
	'C',
	'C',
	'C',
	'O',
	'O',
	'O',
	'O',
	'O',
	'O',
	'H',
	'H',
	'H',
	'H',
	'H'
];
const GLC_BONDS: [number, number][] = [
	[0, 1],
	[1, 2],
	[2, 3],
	[3, 4],
	[4, 5],
	[0, 6],
	[1, 7],
	[2, 8],
	[3, 9],
	[4, 10],
	[5, 11],
	[0, 10],
	[0, 12],
	[1, 13],
	[2, 14],
	[3, 15],
	[4, 16]
];
const CH2OH = '$\\ce{CH2OH}$';
const CHAIN_XY: [number, number][] = [
	[0, -112],
	[0, -67],
	[0, -22],
	[0, 23],
	[0, 68],
	[0, 113],
	[48, -112],
	[50, -67],
	[-50, -22],
	[50, 23],
	[50, 68],
	[0, 113],
	[-42, -112],
	[-42, -67],
	[42, -22],
	[-42, 23],
	[-42, 68]
];
const RING_R = 55;
const SUB_R = 98;
/** Ring angles of C1–C5 and the ring O (O5). */
const RING_ANG = [-30, -90, -150, 150, 90];
const ringXY = (): [number, number][] => {
	const c = RING_ANG.map((a) => deg(a, RING_R));
	const s = RING_ANG.map((a) => deg(a, SUB_R));
	return [
		...c,
		s[4]!, // C6 (CH2OH) outside C5
		s[0]!, // O1
		s[1]!, // O2
		s[2]!, // O3
		s[3]!, // O4
		deg(30, RING_R), // O5, in the ring
		s[4]!, // O6 merged into the CH2OH label
		...c // hydrogens hidden at their carbons
	];
};

type Form = 'chain' | 'alpha' | 'beta';

function glucose(x: number, y: number, form: Form): Entity {
	const ring = form !== 'chain';
	const xy = ring ? ringXY() : CHAIN_XY;
	const orders = ring
		? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0]
		: [1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1];
	const spec: MoleculeSpec = {
		els: GLC_ELS,
		xy: xy.flat(),
		bonds: GLC_BONDS.flatMap(([a, b], i) => [a, b, orders[i]!])
	};
	return molecule(x, y, spec, {
		mode: 'letters',
		atomLabels: ring
			? ['', '', '', '', '', CH2OH, 'OH', 'OH', 'HO', 'HO', 'O', '', '', '', '', '', '']
			: ['C', 'C', 'C', 'C', 'C', CH2OH, 'O', 'OH', 'HO', 'OH', 'OH', '', 'H', 'H', 'H', 'H', 'H'],
		atomAlpha: ring
			? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0]
			: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
		bondStyles: ring
			? ['', '', '', '', 'wedge', form === 'alpha' ? 'hash' : 'wedge', 'hash', 'wedge', 'hash']
			: []
	});
}

/** Carbon numbers 1–6 beside the chain, or inside the ring. */
function numbers(x: number, y: number, form: Form): Entities {
	const out: Entities = {};
	for (let i = 0; i < 6; i++) {
		const [dx, dy] =
			form === 'chain'
				? [-75, CHAIN_XY[i]![1]]
				: i < 5
					? deg(RING_ANG[i]!, RING_R - 22)
					: [-48, -SUB_R];
		out[`n${i + 1}`] = text(x + dx, y + dy, String(i + 1), { size: 15, tone: 'muted' });
	}
	return out;
}

const FORM_LINES: Record<Form, [string, string[]]> = {
	chain: ['Open chain', ['carbon 1: aldehyde, C=O', 'carbon 5: an –OH']],
	alpha: ['α-glucose ring', ['carbon 5’s O bonds to carbon 1', 'OH on carbon 1 points down']],
	beta: ['β-glucose ring', ['carbon 5’s O bonds to carbon 1', 'OH on carbon 1 points up']]
};

function formScene(form: Form) {
	const [title, lines] = FORM_LINES[form];
	return {
		scene: {
			entities: {
				glc: glucose(200, 225, form),
				...numbers(200, 225, form),
				info: panel(430, 110, 340, [...lines, 'still $\\ce{C6H12O6}$'], {
					title,
					size: 17,
					highlight: 1
				})
			}
		}
	};
}

// ── Joined rings (simplified: ring O, OH on C1 and C4, CH2OH on C5) ─────────
const R2 = 40;
const S2 = 76;
/** Atoms of one ring, relative to its centre: C1–C5, O5, O1, O4, C6. */
function ringAtoms(cx: number, cy: number): [number, number][] {
	const pts = [
		...RING_ANG.map((a) => deg(a, R2)),
		deg(30, R2),
		deg(-30, S2),
		deg(150, S2),
		deg(90, S2)
	];
	return pts.map(([x, y]) => [cx + x, cy + y]);
}
const RING_BONDS = [
	0, 1, 1, 1, 2, 1, 2, 3, 1, 3, 4, 1, 4, 5, 1, 5, 0, 1, 0, 6, 1, 3, 7, 1, 4, 8, 1
];
const RING_ELS = ['C', 'C', 'C', 'C', 'C', 'O', 'O', 'O', 'C'];

/** Two rings A and B in one molecule; joined = A's O1 bridges to B's C4. */
function pair(joined: boolean): Entity {
	const a = ringAtoms(joined ? -70 : -170, 0);
	const b = ringAtoms(joined ? 70 : 170, 0);
	if (joined) {
		a[6] = [0, 0];
		b[7] = [0, -70];
	}
	const shift = (k: number) => RING_BONDS.map((v, i) => (i % 3 === 2 ? v : v + k));
	const bondsB = shift(9);
	if (joined) bondsB[3 * 7 + 2] = 0; // B's C4–O4 bond goes with the water
	const labels = (side: 'a' | 'b') => [
		'',
		'',
		'',
		'',
		'',
		'O',
		side === 'a' && joined ? 'O' : 'OH',
		'HO',
		CH2OH
	];
	return molecule(
		400,
		215,
		{
			els: [...RING_ELS, ...RING_ELS],
			xy: [...a, ...b].flat(),
			bonds: [...shift(0), ...bondsB, 6, 12, joined ? 1 : 0]
		},
		{
			mode: 'letters',
			atomLabels: [...labels('a'), ...labels('b')],
			atomAlpha: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, joined ? 0 : 1, 1],
			atomTones: joined
				? []
				: ['', '', '', '', '', '', 'accent', '', '', '', '', '', '', '', '', '', 'accent', ''],
			bondStyles: []
		}
	);
}

function pairScene(revealed: boolean): Entities {
	return revealed
		? {
				pair: pair(true),
				water: molecule(400, 80, 'water', { mode: 'ball', r: 14, spread: 0.6, lonePairs: [] }),
				waterL: text(465, 82, '$\\ce{H2O}$', { size: 20, tone: 'accent' }),
				nameM: text(400, 330, 'maltose, $\\ce{C12H22O11}$', { size: 20 })
			}
		: {
				pair: pair(false),
				plus: text(400, 215, '+', { size: 36 }),
				nameA: text(230, 330, 'glucose', { size: 20 }),
				nameB: text(570, 330, 'glucose', { size: 20 })
			};
}

// ── A chain of n rings ─────────────────────────────────────────────────────
const MAXN = 8;
const PITCH = 88;
const R3 = 26;
function chainScene(n: number) {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	const labels: string[] = [];
	const alpha: number[] = [];
	const y = 210;
	const xOf = (i: number) => 400 + (Math.min(i, n - 1) - (n - 1) / 2) * PITCH;
	const out: Entities = {};
	for (let i = 0; i < MAXN; i++) {
		const on = i < n;
		const cx = xOf(i);
		const base = i * 8;
		const ring = [...RING_ANG.map((a) => deg(a, R3)), deg(30, R3)];
		ring.forEach(([dx, dy]) => xy.push(cx + dx, y + dy));
		const bridge = on && i < n - 1;
		const [ox, oy] = bridge ? [PITCH / 2, 0] : deg(-30, R3 + 28);
		xy.push(cx + ox, y + oy);
		const [hx, hy] = i === 0 ? deg(150, R3 + 28) : deg(150, R3);
		xy.push(cx + hx, y + hy);
		els.push('C', 'C', 'C', 'C', 'C', 'O', 'O', 'O');
		labels.push('', '', '', '', '', 'O', bridge ? 'O' : 'OH', 'HO');
		alpha.push(...Array<number>(7).fill(on ? 1 : 0), on && i === 0 ? 1 : 0);
		const b = (p: number, q: number, o: number) => bonds.push(base + p, base + q, o);
		const k = on ? 1 : 0;
		b(0, 1, k);
		b(1, 2, k);
		b(2, 3, k);
		b(3, 4, k);
		b(4, 5, k);
		b(5, 0, k);
		b(0, 6, k);
		b(3, 7, i === 0 ? 1 : 0);
		if (i < MAXN - 1) bonds.push(base + 6, base + 8 + 3, bridge ? 1 : 0);
		if (bridge)
			out[`w${i}`] = text(cx + PITCH / 2, 160, '$\\ce{H2O}$', { size: 15, tone: 'accent' });
	}
	return {
		scene: {
			entities: {
				top: text(400, 85, 'each link releases one water', { size: 18, tone: 'muted' }),
				chain: molecule(
					0,
					0,
					{ els, xy, bonds },
					{ mode: 'letters', atomLabels: labels, atomAlpha: alpha }
				),
				...out,
				calc: panel(
					160,
					300,
					480,
					[
						`$n$ = ${n} unit${n === 1 ? '' : 's'}, ${n - 1} link${n === 2 ? '' : 's'}`,
						`formula ${ceOf(n)}`,
						`$M_r = 162 \\times ${n} + 18 = ${162 * n + 18}$`
					],
					{ size: 18, highlight: 2 }
				)
			}
		},
		metrics: { formula: formulaOf(n), units: n, water: n - 1, mr: 162 * n + 18 }
	};
}

// ── Starch and cellulose ───────────────────────────────────────────────────
function hex(cx: number, cy: number, r: number, tone: 'accent' | 'teal'): Entity {
	const pts: number[] = [];
	for (let k = 0; k < 6; k++) pts.push(...[cx, cy].map((v, j) => v + deg(30 + 60 * k, r)[j]!));
	return polygon(pts, { tone, fill: 0.25, width: 2 });
}

function fibreScene(): Entities {
	const out: Entities = {};
	const sx = (i: number) => 90 + i * 60;
	const sy = (i: number) => 130 + 42 * Math.sin((i * 2 * Math.PI) / 6);
	for (let i = 0; i < 9; i++) {
		out[`s${i}`] = hex(sx(i), sy(i), 17, 'accent');
		if (i < 8)
			out[`sl${i}`] = segment(sx(i) + 15, sy(i), sx(i + 1) - 15, sy(i + 1), { width: 2.5 });
	}
	[270, 325, 380].forEach((y, r) => {
		for (let i = 0; i < 7; i++) {
			const x = 90 + i * 72;
			out[`c${r}_${i}`] = hex(x, y, 16, 'teal');
			if (i < 6) out[`cl${r}_${i}`] = segment(x + 14, y, x + 58, y, { width: 2.5 });
			if (r < 2)
				out[`hb${r}_${i}`] = segment(x, y + 16, x, y + 39, {
					tone: 'blue',
					width: 2,
					dashed: true
				});
		}
	});
	const col = (id: string, y: number, s: string, size: number, tone?: 'muted' | 'blue') => {
		out[id] = text(680, y, s, { size, ...(tone ? { tone } : {}) });
	};
	col('tS', 95, 'starch', 22);
	col('tS2', 130, 'α links', 18, 'muted');
	col('tS3', 160, 'a coil', 18, 'muted');
	col('tC', 270, 'cellulose', 22);
	col('tC2', 305, 'β links', 18, 'muted');
	col('tC3', 335, 'straight fibres', 18, 'muted');
	col('tH', 385, '- - - hydrogen bonds', 16, 'blue');
	return out;
}

// ── Tests ──────────────────────────────────────────────────────────────────
type Sample = 'rice' | 'chewed' | 'sugar';
const SAMPLES: Record<
	Sample,
	{ name: string; has: string; iodine: [string, string]; ben: [string, string, number] }
> = {
	rice: {
		name: 'boiled rice',
		has: 'starch',
		iodine: ['#1f2547', 'blue-black: starch'],
		ben: ['#3d7fd9', 'blue: no reducing sugar', 0]
	},
	chewed: {
		name: 'rice, chewed 1 minute',
		has: 'starch + maltose',
		iodine: ['#2e3d78', 'dark blue: some starch left'],
		ben: ['#c8642e', 'brick-red: reducing sugar', 0.25]
	},
	sugar: {
		name: 'table sugar',
		has: 'sucrose',
		iodine: ['#c8862a', 'orange-brown: no starch'],
		ben: ['#3d7fd9', 'blue: no reducing sugar', 0]
	}
};

function testScene(s: Sample) {
	const d = SAMPLES[s];
	const sugarMetrics = { formula: 'C₁₂H₂₂O₁₁', units: 2, water: 1, mr: 342 };
	return {
		scene: {
			entities: {
				sName: text(150, 160, d.name, { size: 20, w: 250 }),
				sHas: text(150, 195, d.has, { size: 18, tone: 'muted' }),
				tubeI: glass('tube', 360, 340, {
					w: 50,
					h: 180,
					fill: 0.55,
					liquid: d.iodine[0],
					liquidAlpha: 0.75
				}),
				tubeB: glass('tube', 610, 340, {
					w: 50,
					h: 180,
					fill: 0.55,
					liquid: d.ben[0],
					liquidAlpha: 0.6,
					solid: d.ben[2],
					solidColor: '#b5462b'
				}),
				lI: text(360, 370, 'iodine', { size: 18 }),
				lB: text(610, 370, 'Benedict’s, warmed', { size: 18 }),
				rI: text(355, 405, d.iodine[1], { size: 15, tone: 'muted' }),
				rB: text(615, 405, d.ben[1], { size: 15, tone: 'muted' })
			}
		},
		metrics:
			s === 'rice'
				? { formula: '(C₆H₁₀O₅)ₙ', units: 'thousands', water: 'n − 1', mr: '162n + 18' }
				: sugarMetrics
	};
}

function card(id: string, x: number, name: string, what: string): Entities {
	return {
		[`${id}Box`]: rect(x, 60, 220, 230, { tone: 'muted', fill: 0.06 }),
		[`${id}N`]: text(x + 110, 240, name, { size: 20 }),
		[`${id}W`]: text(x + 110, 268, what, { size: 16, tone: 'muted' })
	};
}

const RICE: [number, number][] = [
	[130, 175],
	[150, 175],
	[170, 175],
	[110, 175],
	[190, 175],
	[120, 158],
	[140, 158],
	[160, 158],
	[180, 158],
	[130, 141],
	[150, 141],
	[170, 141],
	[150, 124]
];

const RECAP = [
	'Glucose $\\ce{C6H12O6}$: aldehyde + 5 OH',
	'The chain closes into α or β rings',
	'Condensation: 1 link, 1 $\\ce{H2O}$ lost',
	'$n$ units: $M_r = 162n + 18$',
	'Starch α (coil), cellulose β (fibre)'
];

const GLUCOSE_METRICS = { formula: 'C₆H₁₂O₆', units: 1, water: 0, mr: 180 };

const lesson: LessonInput = {
	id: 'carbohydrates',
	title: 'Carbohydrates: sugars and starch',
	summary:
		'Chew plain rice for a minute and it turns sweet. Rice, sugar and cotton are all built from one small sugar, glucose, joined in different ways.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['functional-groups', 'stereoisomers'],
	metrics: [
		{ key: 'formula', label: 'Formula' },
		{ key: 'units', label: 'Glucose units' },
		{ key: 'water', label: 'Water lost' },
		{ key: 'mr', label: 'Relative mass' }
	],
	goals: [
		{
			text: 'Describe glucose as a six-carbon chain with an aldehyde group and five –OH groups',
			step: 2
		},
		{ text: 'Explain how the chain closes into an α or a β ring', step: 3 },
		{
			text: 'Show that joining sugars is a condensation that releases one water per link',
			step: 5
		},
		{ text: 'Write the formula and $M_r$ of a chain of $n$ glucose units', step: 6 },
		{ text: 'Explain why starch and cellulose differ, and test for starch and sugars', step: 8 }
	],
	steps: [
		{
			short: 'Sweet rice',
			chapter: 'problem',
			title: 'Why does rice turn sweet when you chew it?',
			body: [
				'Put a spoonful of plain boiled rice in your mouth and chew it for a minute without swallowing. Slowly it starts to taste <b>sweet</b>, though nobody added sugar.',
				'Rice, table sugar and a cotton shirt are all <b>carbohydrates</b>, made of carbon, hydrogen and oxygen only. You can digest rice and sugar, but not cotton. <b>What turns rice sweet, and what makes cotton different?</b>'
			],
			callout: {
				kind: 'concept',
				text: '“Carbohydrate” means carbon + water: many have the formula $\\ce{C_{x}(H2O)_{y}}$. Glucose, $\\ce{C6H12O6}$, could be written $\\ce{C6(H2O)6}$, though it contains no water molecules.'
			},
			changes: ['+ three cards: rice, sugar, cotton', '+ question'],
			metrics: { formula: '?', units: '?', water: '?', mr: '?' },
			scene: {
				entities: {
					...card('rice', 40, 'rice', 'starch'),
					...Object.fromEntries(
						RICE.map(([x, y], i) => [
							`g${i}`,
							counter(x, y, { style: 'bead', r: 9, tone: 'muted' })
						])
					),
					...card('sug', 290, 'table sugar', 'sucrose'),
					cube0: counter(370, 170, { style: 'cube', r: 20, tone: 'muted' }),
					cube1: counter(415, 170, { style: 'cube', r: 20, tone: 'muted' }),
					cube2: counter(392, 128, { style: 'cube', r: 20, tone: 'muted' }),
					cube3: counter(438, 128, { style: 'cube', r: 20, tone: 'muted' }),
					...card('cot', 540, 'cotton', 'cellulose'),
					shirt: counter(650, 150, { style: 'shirt', r: 55, tone: 'blue' }),
					q1: text(400, 335, 'All three contain only C, H and O.', { size: 20 }),
					q: text(400, 390, '?', { size: 48, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Meet glucose',
			chapter: 'explore',
			title: 'Glucose: a chain of six carbons',
			body: [
				'The smallest sugars are <b>monosaccharides</b> (“one sugar”). The most important is <b>glucose</b>: a chain of 6 carbon atoms. Carbon 1 is an <b>aldehyde</b> group, and each of the other five carbons carries an <b>–OH</b> (hydroxyl) group, like an alcohol.',
				'All those –OH groups form hydrogen bonds with water molecules. That is why sugar dissolves so well in tea.'
			],
			callout: {
				kind: 'insight',
				text: 'Carbons 2 to 5 each hold four different groups, so each is a chiral centre. Four chiral centres give $2^4 = 16$ stereoisomers of this chain. Living things make and use only one of them: D-glucose.'
			},
			changes: ['− three cards', '+ glucose chain, carbons numbered', '+ glucose panel'],
			metrics: GLUCOSE_METRICS,
			scene: {
				entities: {
					glc: glucose(200, 225, 'chain'),
					...numbers(200, 225, 'chain'),
					info: panel(
						420,
						70,
						350,
						[
							'1 aldehyde group, $\\ce{-CHO}$',
							'5 hydroxyl groups, $\\ce{-OH}$',
							'$M_r = 6(12.0) + 12(1.0) + 6(16.0)$',
							'$= 180$'
						],
						{ title: 'Glucose, $\\ce{C6H12O6}$', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Chain to ring',
			chapter: 'explore',
			title: 'The chain bites its own tail',
			body: [
				'Flip the switch. In water, the –OH on carbon 5 swings round and adds across the C=O of carbon 1. The chain closes into a <b>ring of five carbons and one oxygen</b>. No atoms are lost: the ring is still $\\ce{C6H12O6}$.',
				'Carbon 1 gains a new –OH. It can point below the ring (<b>α-glucose</b>) or above it (<b>β-glucose</b>). In water almost all glucose is in a ring, swapping between α and β through the open chain.'
			],
			callout: {
				kind: 'tip',
				text: 'A wedge bond points up, out of the page towards you; a hashed bond points down, away from you. In water, about one glucose ring in three is α and two in three are β.'
			},
			changes: ['~ the chain closes into a ring (toggle)', '~ panel describes each form'],
			metrics: GLUCOSE_METRICS,
			interact: {
				kind: 'toggle',
				key: 'form',
				label: 'Form',
				value: 'chain',
				options: [
					{ value: 'chain', label: 'open chain' },
					{ value: 'alpha', label: 'α ring' },
					{ value: 'beta', label: 'β ring' }
				]
			},
			scene: formScene('chain').scene,
			live: (v) => formScene(String(v.form) as Form)
		},
		{
			short: 'Two become one',
			chapter: 'predict',
			title: 'Join two glucose rings',
			body: [
				'Monosaccharides can join. Two glucose rings link to make <b>maltose</b>, the sugar in malted drinks.',
				'Look at the two highlighted –OH groups. What is maltose’s formula?'
			],
			revealBody: [
				'<b>$\\ce{C12H22O11}$.</b> The –OH of one ring and the H from the other ring’s –OH leave together as one water molecule. An oxygen bridge, the <b>glycosidic link</b>, now holds the rings together.',
				'A reaction in which two molecules join and a small molecule such as water leaves is a <b>condensation</b> reaction.'
			],
			callout: {
				kind: 'concept',
				text: 'Maltose is a <b>disaccharide</b> (“two sugars”). Table sugar, <b>sucrose</b>, is one too: glucose joined to fructose, also $\\ce{C12H22O11}$.'
			},
			changes: [
				'− the single glucose',
				'+ two glucose rings, two OH groups highlighted',
				'~ (after you answer) the rings join and a water molecule leaves'
			],
			metrics: { formula: '?', units: 2, water: '?', mr: '?' },
			predict: {
				question: 'Two glucose molecules, $\\ce{C6H12O6}$, join to make maltose. Maltose is…',
				choices: [
					{
						text: '$\\ce{C12H24O12}$',
						hint: 'That is two glucoses added up. Watch the highlighted OH groups: a small molecule leaves when the rings join.'
					},
					{ text: '$\\ce{C12H22O11}$', correct: true },
					{
						text: '$\\ce{C6H12O6}$',
						hint: 'Maltose holds both glucose units, so it has 12 carbon atoms.'
					},
					{
						text: '$\\ce{C12H20O10}$',
						hint: 'That removes two waters. Only one link forms, so only one water leaves.'
					}
				]
			},
			scene: { entities: pairScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pairScene(true) },
							metrics: { formula: 'C₁₂H₂₂O₁₁', units: 2, water: 1, mr: 342 }
						}
					: {}
		},
		{
			short: 'Count the atoms',
			chapter: 'derive',
			title: 'One link, one water',
			body: [
				'Count the atoms on each side. Two glucoses hold 12 C, 24 H and 12 O. Maltose holds 12 C, 22 H and 11 O. The missing 2 H and 1 O are exactly <b>one water molecule</b>.',
				'Mass is kept too: $2 \\times 180 = 360$ on the left and $342 + 18 = 360$ on the right. <b>Every new glycosidic link releases one $\\ce{H2O}$.</b>'
			],
			callout: {
				kind: 'insight',
				text: 'Run it backwards and water splits the link: $\\ce{C12H22O11 + H2O -> 2C6H12O6}$. Breaking a bond with water is <b>hydrolysis</b>. Digestion runs on it.'
			},
			changes: [
				'− the two rings and the water',
				'+ balanced equation',
				'+ atom-count table',
				'+ mass panel'
			],
			metrics: { formula: 'C₁₂H₂₂O₁₁', units: 2, water: 1, mr: 342 },
			scene: {
				entities: {
					eq: text(400, 70, '$\\ce{C6H12O6 + C6H12O6 -> C12H22O11 + H2O}$', { size: 24, w: 700 }),
					atoms: table(
						60,
						130,
						[
							['Atom', '2 glucose', 'maltose', 'water'],
							['C', '12', '12', '0'],
							['H', '24', '22', '2'],
							['O', '12', '11', '1']
						],
						{ colW: [90, 120, 110, 90], rowH: 40, size: 17 }
					),
					mass: panel(
						500,
						130,
						270,
						['left: $2 \\times 180 = 360$', 'right: $342 + 18 = 360$', 'nothing lost'],
						{ title: 'Mass', size: 17, highlight: 2 }
					),
					hyd: text(400, 360, 'hydrolysis: $\\ce{C12H22O11 + H2O -> 2C6H12O6}$', {
						size: 18,
						tone: 'muted',
						w: 600
					})
				}
			}
		},
		{
			short: 'Chains of sugar',
			chapter: 'explore',
			title: 'Build a polysaccharide',
			body: [
				'Drag the slider to add glucose units. Each new link releases one more water, so a chain of $n$ units releases $n - 1$ waters.',
				'Long chains are <b>polysaccharides</b> (“many sugars”). Starch has thousands of glucose units, so the extra 18 hardly matters: starch is written $\\ce{(C6H10O5)_{n}}$, each unit being a glucose minus one water.'
			],
			callout: {
				kind: 'tip',
				text: 'Each unit adds $180 - 18 = 162$ to the mass, so $M_r = 162n + 18$. Check the formula: $n$ units hold $6n$ C, $10n + 2$ H and $5n + 1$ O.'
			},
			changes: [
				'− equation, table and panel',
				'+ a glucose chain you can lengthen',
				'+ water tags',
				'+ formula panel'
			],
			metrics: chainScene(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Glucose units $n$', min: 1, max: 8, step: 1, value: 3 }]
			},
			scene: chainScene(3).scene,
			live: (v) => chainScene(Number(v.n))
		},
		{
			short: 'Starch or cotton',
			chapter: 'insight',
			title: 'Same glucose, different link',
			body: [
				'Starch (rice, potato, wheat) is glucose joined by <b>α links</b>. The angle of each link makes the chain curl into a <b>coil</b>, which your digestive enzymes can unwind and cut.',
				'Cellulose (cotton, paper, plant cell walls) is glucose joined by <b>β links</b>. Each ring sits flipped relative to the next, so the chain stays <b>straight</b>. Straight chains lie side by side and grip each other with many hydrogen bonds: strong fibres.'
			],
			callout: {
				kind: 'warn',
				text: 'Starch and cellulose are not made of different sugars. Both are only glucose. The one difference is whether carbon 1’s OH pointed down (α) or up (β) when each link formed. Your enzymes fit α links, so you cannot digest cotton; a cow’s gut microbes can split β links.'
			},
			changes: ['− chain and panel', '+ starch coil', '+ cellulose fibres with hydrogen bonds'],
			metrics: { formula: '(C₆H₁₀O₅)ₙ', units: 'n', water: 'n − 1', mr: '162n + 18' },
			scene: { entities: fibreScene() }
		},
		{
			short: 'Test it',
			chapter: 'technique',
			title: 'Test it: iodine and Benedict’s',
			body: [
				'Two tests tell starch and sugars apart. <b>Iodine</b> solution turns from orange-brown to blue-black with starch: the iodine slots inside the starch coil. <b>Benedict’s</b> solution, warmed in a hot water bath, turns from blue to brick-red with sugars like glucose and maltose.',
				'Switch between the samples. Chewed rice turns Benedict’s red: an enzyme in your saliva, <b>amylase</b>, hydrolyses starch into maltose. That is the sweet taste.'
			],
			callout: {
				kind: 'tip',
				text: 'Glucose and maltose react because one ring can open to an aldehyde, which Benedict’s oxidises: they are <b>reducing sugars</b>. In sucrose both ring-opening ends are locked in the link, so table sugar stays blue. Wear goggles, and warm the tubes in a beaker of hot water, not in a flame.'
			},
			changes: [
				'− starch and cellulose',
				'+ iodine and Benedict’s tubes',
				'~ results change with the sample (toggle)'
			],
			metrics: testScene('rice').metrics,
			interact: {
				kind: 'toggle',
				key: 'sample',
				label: 'Sample',
				value: 'rice',
				options: [
					{ value: 'rice', label: 'boiled rice' },
					{ value: 'chewed', label: 'chewed rice' },
					{ value: 'sugar', label: 'table sugar' }
				]
			},
			scene: testScene('rice').scene,
			live: (v) => testScene(String(v.sample) as Sample)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Glucose</b>, $\\ce{C6H12O6}$, is a six-carbon chain with an aldehyde group and five –OH groups; $M_r = 180$.</li><li>In water the chain closes into a ring of five carbons and an oxygen: <b>α</b> (carbon 1’s OH down) or <b>β</b> (up). No atoms are lost.</li><li>Sugars join by <b>condensation</b>: every glycosidic link releases one water. Maltose and sucrose are $\\ce{C12H22O11}$.</li><li>A chain of $n$ glucose units has $M_r = 162n + 18$; starch is $\\ce{(C6H10O5)_{n}}$. <b>Hydrolysis</b> adds the water back.</li><li><b>Starch</b> (α links) coils and is digestible; <b>cellulose</b> (β links) forms straight fibres held by hydrogen bonds.</li><li>Iodine turns blue-black with starch; warm Benedict’s turns brick-red with reducing sugars, but not with sucrose.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: amino acids join by condensation too, into the long chains we call proteins.'
			},
			changes: ['− tubes', '+ α-glucose ring', '+ recap card'],
			metrics: GLUCOSE_METRICS,
			scene: {
				entities: {
					glc: glucose(180, 225, 'alpha'),
					glcL: text(180, 360, 'α-glucose', { size: 18, tone: 'muted' }),
					rules: panel(370, 60, 400, RECAP, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Four glucose molecules ($M_r$ 180) join into a chain. What is the $M_r$ of the chain? (Water is 18.)',
			answer: 666,
			explain:
				'Four units have 3 links, and each link releases one water: $4 \\times 180 - 3 \\times 18 = 720 - 54 = 666$.'
		},
		{
			kind: 'choice',
			question:
				'Starch and cellulose are both made of glucose. Why can you digest rice but not cotton?',
			choices: [
				{ text: 'Cellulose has no glucose in it once it is cooked' },
				{ text: 'Cellulose molecules are far too short to digest' },
				{
					text: 'Cellulose uses β links, which make straight chains your enzymes can’t cut',
					correct: true
				},
				{ text: 'Cellulose contains nitrogen as well as C, H and O' }
			],
			explain:
				'Starch’s α links curl it into a coil that digestive enzymes can unwind and cut. Cellulose’s β links keep it straight, packed into strong fibres.'
		},
		{
			kind: 'choice',
			question: 'Which result shows that a sample contains a sugar such as glucose?',
			choices: [
				{ text: 'Iodine turns blue-black' },
				{ text: 'Warm Benedict’s solution turns brick-red', correct: true },
				{ text: 'Bromine water turns colourless' },
				{ text: 'Universal indicator turns red' }
			],
			explain:
				'Benedict’s turns from blue to brick-red with sugars like glucose and maltose. Blue-black with iodine is the test for starch.'
		}
	]
};

export default lesson;
