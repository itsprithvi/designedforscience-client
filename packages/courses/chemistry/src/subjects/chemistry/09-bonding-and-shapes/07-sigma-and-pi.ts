import type { Entity, Tone } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import { chart, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-bonding-and-shapes/07-sigma-and-pi.md
 * Orbital lobes are `polygon` teardrops (the kit's `orbital` has no hybrid
 * shape and no way to show two orbitals overlapping); an s orbital is a
 * 20-point circle so it can morph into a lobe. Overlap is a filled ellipse
 * in the `result` tone. Ethene in 3D uses the VSEPR lesson's view (turned 22°
 * about the vertical, tipped 28° towards you): the molecule lies flat, its p
 * orbitals stand upright, and the π bond is two clouds above and below.
 *
 * Bond enthalpies (A Level data booklet, as in "Bond enthalpy"), kJ/mol:
 * H–H 436, H–Cl 431, Cl–Cl 242, C–H 410, C–C 350, C=C 610, C≡C 840.
 * π in C=C: 610 − 350 = 260; 2 × 350 = 700; second π in C≡C: 840 − 610 = 230.
 * Ethane 7 σ; ethene 5 σ + 1 π; ethyne 3 σ + 2 π.
 */

type Entities = Record<string, Entity>;
type V3 = [number, number, number];

// ── Shapes ─────────────────────────────────────────────────────────────────
/** A teardrop from (cx, cy) along screen direction (ux, uy), as 20 points. */
function lobePts(cx: number, cy: number, ux: number, uy: number, len: number, wide: number) {
	const P = (u: number, v: number): [number, number] => [
		cx + u * ux - v * uy,
		cy + u * uy + v * ux
	];
	const bez = (a: number[], b: number[], c: number[], d: number[], t: number) => {
		const s = 1 - t;
		return [0, 1].map(
			(k) => s * s * s * a[k]! + 3 * s * s * t * b[k]! + 3 * s * t * t * c[k]! + t * t * t * d[k]!
		);
	};
	const A = P(0, 0);
	const B = P(len * 0.35, wide);
	const C = P(len, wide * 1.15);
	const D = P(len, 0);
	const E = P(len, -wide * 1.15);
	const F = P(len * 0.35, -wide);
	const pts: number[] = [];
	for (let i = 0; i < 10; i++) pts.push(...bez(A, B, C, D, i / 10));
	for (let i = 0; i < 10; i++) pts.push(...bez(D, E, F, A, i / 10));
	return pts;
}

/** An ellipse as 20 points (same count as a lobe, so the two can morph). */
function ellipsePts(cx: number, cy: number, rx: number, ry: number, turn = 0) {
	const pts: number[] = [];
	const c = Math.cos(turn);
	const s = Math.sin(turn);
	for (let i = 0; i < 20; i++) {
		const a = (i / 20) * 2 * Math.PI;
		const x = rx * Math.cos(a);
		const y = ry * Math.sin(a);
		pts.push(cx + x * c - y * s, cy + x * s + y * c);
	}
	return pts;
}

const lobe = (pts: number[], tone: Tone, fill: number, alpha = 1) =>
	polygon(pts, { tone, fill, width: 2, alpha });

// ── Step 2: head-on overlap ────────────────────────────────────────────────
type Orb = 's' | 'p' | 'sp3';
interface Pair {
	a: string;
	b: string;
	oa: Orb;
	ob: Orb;
	lines: string[];
	en: number;
}
const PAIRS: Record<string, Pair> = {
	hh: { a: 'H', b: 'H', oa: 's', ob: 's', lines: ['H–H', 'H 1s + H 1s'], en: 436 },
	hcl: { a: 'H', b: 'Cl', oa: 's', ob: 'p', lines: ['H–Cl', 'H 1s + Cl 3p'], en: 431 },
	clcl: {
		a: 'Cl',
		b: 'Cl',
		oa: 'p',
		ob: 'p',
		lines: ['Cl–Cl', 'Cl 3p + Cl 3p, end to end'],
		en: 242
	},
	ch: { a: 'C', b: 'H', oa: 'sp3', ob: 's', lines: ['C–H in methane', 'C sp³ + H 1s'], en: 410 }
};

const AX = 195;
const BX = 345;
const Y0 = 230;

/** One orbital on an atom at x, pointing along `dir` (+1 right, −1 left): front and back shapes. */
function orbitalOn(id: string, x: number, dir: number, kind: Orb): Entities {
	if (kind === 's')
		return {
			[`${id}F`]: lobe(ellipsePts(x, Y0, 62, 62), 'blue', 0.3),
			[`${id}B`]: lobe(ellipsePts(x, Y0, 5, 5), 'blue', 0.1, 0)
		};
	const len = kind === 'p' ? 92 : 100;
	return {
		[`${id}F`]: lobe(lobePts(x, Y0, dir, 0, len, len * 0.36), 'teal', 0.36),
		[`${id}B`]: lobe(
			lobePts(x, Y0, -dir, 0, kind === 'p' ? len : len * 0.3, len * (kind === 'p' ? 0.36 : 0.2)),
			'teal',
			0.14
		)
	};
}

function sigmaScene(k: string) {
	const p = PAIRS[k] ?? PAIRS.hh!;
	return {
		scene: {
			entities: {
				axis: segment(50, Y0, 490, Y0, { tone: 'muted', width: 1.5, dashed: true }),
				...orbitalOn('oa', AX, 1, p.oa),
				...orbitalOn('ob', BX, -1, p.ob),
				ov: lobe(ellipsePts(270, Y0, 24, 20), 'result', 0.6),
				na: counter(AX, Y0, { r: 17, tone: 'muted', text: p.a }),
				nb: counter(BX, Y0, { r: 17, tone: 'muted', text: p.b }),
				ovL: text(270, 345, 'overlap on the line between the nuclei', { size: 16, tone: 'result' }),
				axL: text(270, 385, 'dashed line: the bond axis', { size: 15, tone: 'muted' }),
				info: panel(510, 110, 265, [...p.lines, 'head-on overlap', 'σ bond'], {
					title: 'Head-on',
					size: 17,
					highlight: 3
				})
			}
		},
		metrics: { bd: `${p.a}–${p.b}`, sg: 1, pb: 0, en: `${p.en} kJ/mol` }
	};
}

// ── Step 3: sideways overlap ───────────────────────────────────────────────
function piSide(): Entities {
	const xa = 225;
	const xb = 315;
	const up = (x: number, f: number) => lobe(lobePts(x, Y0, 0, -1, 100, 50), 'teal', f);
	const dn = (x: number, f: number) => lobe(lobePts(x, Y0, 0, 1, 100, 50), 'teal', f);
	return {
		axis: segment(50, Y0, 490, Y0, { tone: 'muted', width: 1.5, dashed: true }),
		pa1: up(xa, 0.36),
		pa2: dn(xa, 0.14),
		pb1: up(xb, 0.36),
		pb2: dn(xb, 0.14),
		ovT: lobe(ellipsePts(270, 165, 16, 34), 'result', 0.6),
		ovB: lobe(ellipsePts(270, 295, 16, 34), 'result', 0.6),
		na: counter(xa, Y0, { r: 17, tone: 'muted', text: 'C' }),
		nb: counter(xb, Y0, { r: 17, tone: 'muted', text: 'C' }),
		ovL: text(270, 360, 'overlap above and below the axis', { size: 16, tone: 'result' }),
		axL: text(270, 395, 'nothing on the axis itself', { size: 15, tone: 'muted' }),
		info: panel(
			510,
			110,
			265,
			[
				'two p orbitals, side by side',
				'overlap above and below',
				'less overlap than head-on',
				'π bond: weaker than σ'
			],
			{ title: 'Sideways', size: 17, highlight: 3 }
		)
	};
}

// ── Steps 5 and 8: ethene in 3D ────────────────────────────────────────────
const YAW = (22 * Math.PI) / 180;
const PITCH = (28 * Math.PI) / 180;
function view([x, y, z]: V3): [number, number, number] {
	const x1 = x * Math.cos(YAW) + z * Math.sin(YAW);
	const z1 = -x * Math.sin(YAW) + z * Math.cos(YAW);
	const y2 = y * Math.cos(PITCH) - z1 * Math.sin(PITCH);
	const z2 = y * Math.sin(PITCH) + z1 * Math.cos(PITCH);
	return [x1, -y2, z2];
}

/** Ethene lying flat (x–z plane), atoms C, C, H, H, H, H. */
const ETHENE: V3[] = [
	[-0.55, 0, 0],
	[0.55, 0, 0],
	[-0.975, 0, 0.736],
	[-0.975, 0, -0.736],
	[0.975, 0, 0.736],
	[0.975, 0, -0.736]
];
const BONDS: [number, number][] = [
	[0, 1],
	[0, 2],
	[0, 3],
	[1, 4],
	[1, 5]
];

type Build = 'sigma' | 'p' | 'pi';
function etheneScene(cx: number, cy: number, b: Build): Entities {
	const S = 125;
	const at = ETHENE.map((v) => {
		const [x, y, z] = view(v);
		return { x: cx + S * x, y: cy + S * y, z };
	});
	const out: Entities = {};
	const [, pu] = view([0, 1, 0]);
	const pAlpha = b === 'sigma' ? 0 : b === 'p' ? 1 : 0.3;
	const piAlpha = b === 'pi' ? 1 : 0;
	const c0 = at[0]!;
	const c1 = at[1]!;
	// π clouds: long ellipses above and below the C–C bond.
	const mx = (c0.x + c1.x) / 2;
	const my = (c0.y + c1.y) / 2;
	const tilt = Math.atan2(c1.y - c0.y, c1.x - c0.x);
	const half = Math.hypot(c1.x - c0.x, c1.y - c0.y) / 2;
	out.piB = lobe(ellipsePts(mx, my - pu * 60, half + 42, 26, tilt), 'result', 0.4, piAlpha);
	// Bonds first, then atoms back to front, upright p orbitals on the carbons.
	BONDS.forEach(([i, j], k) => {
		out[`b${k}`] = segment(at[i]!.x, at[i]!.y, at[j]!.x, at[j]!.y, { width: 5, tone: 'accent' });
	});
	[0, 1].forEach((i) => {
		const c = at[i]!;
		out[`pd${i}`] = lobe(lobePts(c.x, c.y, 0, 1, 80, 34), 'teal', 0.14, pAlpha);
	});
	const order = at.map((a, i) => ({ ...a, i })).sort((p, q) => p.z - q.z);
	for (const a of order)
		out[`a${a.i}`] = counter(a.x, a.y, {
			r: a.i < 2 ? 18 : 14,
			tone: a.i < 2 ? 'muted' : 'teal',
			text: a.i < 2 ? 'C' : 'H'
		});
	[0, 1].forEach((i) => {
		const c = at[i]!;
		out[`pu${i}`] = lobe(lobePts(c.x, c.y, 0, -1, 80, 34), 'teal', 0.36, pAlpha);
	});
	out.piT = lobe(ellipsePts(mx, my + pu * 60, half + 42, 26, tilt), 'result', 0.5, piAlpha);
	return out;
}

const BUILD_LINES: Record<Build, string[]> = {
	sigma: ['sp² orbitals overlap head-on', '4 C–H + 1 C–C', 'σ bonds: 5', 'all six atoms flat'],
	p: [
		'each C keeps 1 spare p',
		'upright, at 90° to the plane',
		'the two p are parallel',
		'side by side: ready'
	],
	pi: [
		'the p orbitals overlap sideways',
		'π cloud above and below',
		'π bonds: 1',
		'C=C = 1 σ + 1 π'
	]
};

function buildScene(b: Build) {
	return {
		scene: {
			entities: {
				...etheneScene(260, 245, b),
				eL: text(260, 410, 'ethene, $\\ce{C2H4}$: σ bonds in orange', { size: 16 }),
				info: panel(500, 110, 275, BUILD_LINES[b], {
					title: 'Building ethene',
					size: 17,
					highlight: b === 'pi' ? 3 : 2
				})
			}
		},
		metrics: { bd: 'C=C', sg: 5, pb: b === 'pi' ? 1 : 0, en: '610 kJ/mol' }
	};
}

// ── Step 6: energy bars ────────────────────────────────────────────────────
const BASE = 380;
const K = 0.4; // scene units per kJ/mol
function bars(): Entities {
	const h = (e: number) => e * K;
	return {
		eT: text(230, 55, 'bond enthalpy, kJ/mol', { size: 16, tone: 'muted' }),
		base: segment(60, BASE, 420, BASE, { width: 2 }),
		s1: rect(90, BASE - h(350), 80, h(350), { tone: 'accent', fill: 0.4 }),
		s1L: text(130, BASE - h(350) / 2, 'σ 350', { size: 16 }),
		s2: rect(200, BASE - h(350), 80, h(350), { tone: 'accent', fill: 0.4 }),
		s2L: text(240, BASE - h(350) / 2, 'σ 350', { size: 16 }),
		p2: rect(200, BASE - h(610), 80, h(260), { tone: 'result', fill: 0.4 }),
		p2L: text(240, BASE - h(350) - h(260) / 2, 'π 260', { size: 16 }),
		t2: text(240, BASE - h(610) - 16, '610', { size: 16, tone: 'result' }),
		d3: rect(310, BASE - h(700), 80, h(700), { tone: 'muted', fill: 0, dashed: true }),
		t3: text(350, BASE - h(700) - 16, '700', { size: 16, tone: 'muted' }),
		c1: text(130, BASE + 22, 'C–C', { size: 16 }),
		c2: text(240, BASE + 22, 'C=C', { size: 16 }),
		c3: text(350, BASE + 22, '2 × C–C', { size: 16, tone: 'muted' }),
		info: panel(
			470,
			110,
			305,
			[
				'C–C (σ): 350 kJ/mol',
				'C=C (σ + π): 610 kJ/mol',
				'π: 610 − 350 = 260',
				'π is weaker than σ',
				'2 × σ would be 700'
			],
			{ title: 'Split the double bond', size: 17, highlight: 2 }
		)
	};
}

// ── Step 7: counting ───────────────────────────────────────────────────────
const ETHYNE = {
	els: ['H', 'C', 'C', 'H'],
	xy: [-110, 0, -40, 0, 40, 0, 110, 0],
	bonds: [0, 1, 1, 1, 2, 3, 2, 3, 1]
};

function countScene(revealed: boolean) {
	return {
		scene: {
			entities: {
				yne: molecule(240, 140, ETHYNE, { mode: 'letters' }),
				yneL: text(240, 190, 'ethyne, $\\ce{C2H2}$', { size: 17 }),
				tab: table(
					85,
					235,
					[
						['Bond', 'σ', 'π'],
						['single', '1', '0'],
						['double', '1', '1'],
						['triple', '1', '2']
					],
					{ colW: [140, 80, 80], rowH: 42, header: true, size: 17, highlightRow: 3 }
				),
				info: panel(
					470,
					110,
					305,
					revealed
						? [
								'2 C–H + 1 C≡C',
								'each C: 2 regions → sp',
								'σ bonds: 2 + 1 = 3',
								'π bonds: 2, at 90°'
							]
						: ['2 C–H + 1 C≡C', 'each C: 2 regions → sp', 'σ bonds: ?', 'π bonds: ?'],
					{ title: 'Ethyne', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { bd: 'C≡C', sg: revealed ? 3 : '?', pb: revealed ? 2 : '?', en: '840 kJ/mol' }
	};
}

const lesson: LessonInput = {
	id: 'sigma-and-pi',
	title: 'Sigma and pi bonds',
	summary:
		'A double bond is not two single bonds: a C=C is weaker than two C–C bonds. Head-on and sideways overlap of orbitals explain why.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['hybridisation'],
	metrics: [
		{ key: 'bd', label: 'Bond' },
		{ key: 'sg', label: 'σ bonds' },
		{ key: 'pb', label: 'π bonds' },
		{ key: 'en', label: 'Bond enthalpy' }
	],
	goals: [
		{ text: 'Describe a σ bond as head-on overlap on the bond axis', step: 2 },
		{ text: 'Describe a π bond as sideways overlap of parallel p orbitals', step: 3 },
		{ text: 'Explain why a C=C is less than twice as strong as a C–C', step: 6 },
		{ text: 'Count σ and π bonds in single, double and triple bonds', step: 7 }
	],
	steps: [
		{
			short: 'Twice as strong?',
			chapter: 'problem',
			title: 'Why isn’t a double bond twice as strong?',
			body: [
				'Breaking a C–C single bond takes 350 kJ/mol. A C=C double bond has two shared pairs, so you might expect it to take twice as much, 700 kJ/mol.',
				'It takes only <b>610 kJ/mol</b>. So the two pairs in a double bond can’t be the same kind of bond. What is different about the second one?'
			],
			callout: {
				kind: 'concept',
				text: 'Bond enthalpy is the energy needed to break one mole of a bond, with everything as a gas.'
			},
			changes: ['+ bond enthalpies: C–C, C=C, 2 × C–C', '+ ethane and ethene'],
			metrics: { bd: '?', sg: '?', pb: '?', en: '?' },
			scene: {
				entities: {
					bars: chart(80, 90, 340, 250, ['C–C', 'C=C', '2 × C–C'], [[350, 610, 700]], {
						max: 800,
						ticks: 200,
						marks: ['350', '610', '700'],
						dashed: [2],
						yLabel: 'bond enthalpy, kJ/mol',
						catTones: ['accent', 'result', 'muted']
					}),
					ethane: molecule(610, 120, 'ethane', { mode: 'letters' }),
					ethaneL: text(610, 195, 'ethane: C–C', { size: 16 }),
					ethene: molecule(610, 280, 'ethene', { mode: 'letters' }),
					etheneL: text(610, 350, 'ethene: C=C', { size: 16 }),
					q: text(600, 405, 'Why less than double?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Head-on: sigma',
			chapter: 'explore',
			title: 'Head-on overlap makes a σ bond',
			body: [
				'A covalent bond forms where two orbitals <b>overlap</b>, so the shared pair sits between the two nuclei and pulls both. In every single bond the orbitals meet <b>head-on</b>, along the line joining the nuclei.',
				'This kind of bond is a <b>sigma (σ) bond</b>. Switch between four bonds: s with s, s with p, p with p, and a carbon sp³ hybrid with hydrogen. Each overlaps on the axis.'
			],
			callout: {
				kind: 'tip',
				text: 'Every single bond is a σ bond. A σ bond is the same all the way round the axis, so the two ends can spin without breaking it.'
			},
			changes: [
				'− the chart and molecules',
				'+ two atoms and their orbitals',
				'+ the overlap on the axis'
			],
			metrics: sigmaScene('hh').metrics,
			interact: {
				kind: 'toggle',
				key: 'b',
				label: 'Bond',
				value: 'hh',
				options: [
					{ value: 'hh', label: 'H–H' },
					{ value: 'hcl', label: 'H–Cl' },
					{ value: 'clcl', label: 'Cl–Cl' },
					{ value: 'ch', label: 'C–H' }
				]
			},
			scene: sigmaScene('hh').scene,
			live: (v) => sigmaScene(String(v.b))
		},
		{
			short: 'Sideways: pi',
			chapter: 'derive',
			title: 'Sideways overlap makes a π bond',
			body: [
				'Two p orbitals standing <b>side by side</b>, parallel, can overlap too. They touch above the axis and below it, but not on it. This is a <b>pi (π) bond</b>: one shared pair in two clouds, one above and one below.',
				'The lobes meet only at their edges, so the overlap is smaller than head-on, and the electrons sit further from the line between the nuclei. They pull the nuclei together less: <b>a π bond is weaker than a σ bond</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'σ is the Greek s, π is the Greek p. A π bond needs p orbitals, and they must be parallel.'
			},
			changes: [
				'− the switch',
				'~ the p orbitals stand upright, side by side',
				'+ two overlaps, above and below'
			],
			metrics: { bd: 'π', sg: 0, pb: 1, en: '?' },
			scene: { entities: piSide() }
		},
		{
			short: 'What is C=C?',
			chapter: 'predict',
			title: 'What are the two bonds in C=C?',
			body: [
				'In ethene, $\\ce{H2C=CH2}$, each carbon has 3 regions, so it is sp² with one spare p orbital, as you saw in “Hybrid orbitals”. The sp² orbitals point at the two H atoms and at the other carbon.',
				'The C=C double bond has two shared pairs. What kind of bonds are they?'
			],
			revealBody: [
				'<b>One σ and one π.</b> The sp² orbitals of the two carbons meet head-on: a σ bond. The spare p orbitals, one on each carbon, stand parallel and overlap sideways: a π bond.'
			],
			callout: {
				kind: 'insight',
				text: 'Only one pair can sit on the line between two nuclei. Any second or third bond between the same atoms has to be a π bond.'
			},
			changes: ['− the p orbitals', '+ ethene', '~ (after you answer) the double bond named'],
			metrics: { bd: 'C=C', sg: '?', pb: '?', en: '610 kJ/mol' },
			predict: {
				question: 'The C=C double bond in ethene is…',
				choices: [
					{
						text: 'two σ bonds, side by side',
						hint: 'Only one pair can lie on the line between the nuclei. Where would the second σ bond go?'
					},
					{ text: 'one σ bond and one π bond', correct: true },
					{
						text: 'two π bonds',
						hint: 'The sp² orbitals of the two carbons point straight at each other. Head-on overlap is a σ bond.'
					}
				]
			},
			scene: {
				entities: {
					mol: molecule(240, 225, 'ethene', {
						mode: 'letters',
						spread: 1.6,
						atomTones: ['accent', 'accent', '', '', '', '']
					}),
					molL: text(240, 340, 'ethene, $\\ce{C2H4}$', { size: 17 }),
					info: panel(
						470,
						110,
						305,
						['each C: 3 regions → sp²', 'each C: 1 spare p', 'the C=C is: ?'],
						{ title: 'Ethene', size: 17, highlight: 2 }
					)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									mol: molecule(240, 225, 'ethene', {
										mode: 'letters',
										spread: 1.6,
										atomTones: ['accent', 'accent', '', '', '', '']
									}),
									molL: text(240, 340, 'ethene, $\\ce{C2H4}$', { size: 17 }),
									info: panel(
										470,
										110,
										305,
										['each C: 3 regions → sp²', 'each C: 1 spare p', 'the C=C is: 1 σ + 1 π'],
										{ title: 'Ethene', size: 17, highlight: 2 }
									)
								}
							},
							metrics: { bd: 'C=C', sg: 5, pb: 1, en: '610 kJ/mol' }
						}
					: {}
		},
		{
			short: 'Build ethene',
			chapter: 'explore',
			title: 'Build ethene: σ first, then π',
			body: [
				'Build the molecule in three stages. First the <b>σ framework</b>: sp² orbitals overlap head-on to make 4 C–H bonds and the C–C σ bond, all in one flat plane.',
				'Then add the spare p orbital on each carbon, standing upright. Last, let them overlap sideways into the <b>π bond</b>, a cloud above and below the plane.'
			],
			callout: {
				kind: 'tip',
				text: 'The π cloud sits above and below the molecule, sticking out. That is why the C=C in ethene is where other chemicals attack it.'
			},
			changes: ['~ ethene in 3D', '+ switch: σ framework, p orbitals, π bond', '+ the π cloud'],
			metrics: buildScene('sigma').metrics,
			interact: {
				kind: 'toggle',
				key: 'st',
				label: 'Show',
				value: 'sigma',
				options: [
					{ value: 'sigma', label: 'σ framework' },
					{ value: 'p', label: 'spare p' },
					{ value: 'pi', label: 'π bond' }
				]
			},
			scene: buildScene('sigma').scene,
			live: (v) => {
				const s = String(v.st);
				return buildScene(s === 'p' || s === 'pi' ? s : 'sigma');
			}
		},
		{
			short: 'Why 610, not 700',
			chapter: 'derive',
			title: 'The π bond adds less than the σ bond',
			body: [
				'A C=C is one σ bond plus one π bond. The σ part is like the C–C single bond, about 350 kJ/mol. So the π bond adds $610 - 350 =$ <b>260 kJ/mol</b>.',
				'That is less than a σ bond, because sideways overlap is smaller than head-on overlap. Two σ bonds would give 700 kJ/mol; one σ and one π give 610.'
			],
			callout: {
				kind: 'insight',
				text: 'Twisting one end of a C=C would turn the p orbitals away from each other and break the π bond, costing about 260 kJ/mol. So a C=C doesn’t twist at room temperature, unlike a C–C σ bond.'
			},
			changes: ['− ethene', '+ bars: σ and π in each bond', '+ the sum'],
			metrics: { bd: 'C=C', sg: 1, pb: 1, en: '610 kJ/mol' },
			scene: { entities: bars() }
		},
		{
			short: 'Count σ and π',
			chapter: 'technique',
			title: 'Counting σ and π bonds',
			body: [
				'Every bond between two atoms has <b>one σ</b>. A double bond adds one π; a triple bond adds two π. So single = 1σ, double = 1σ + 1π, triple = 1σ + 2π.',
				'Ethyne, H–C≡C–H, is used in welding torches. Each carbon has 2 regions, so it is sp, with two spare p orbitals. How many σ bonds does ethyne have?'
			],
			revealBody: [
				'<b>3 σ bonds</b>: the two C–H bonds and the first bond of the C≡C. The other two bonds of the triple are π bonds, made by the two pairs of spare p orbitals at 90° to each other.'
			],
			callout: {
				kind: 'warn',
				text: 'A triple bond is not three identical bonds. It is one σ and two π bonds, and the two π clouds sit at 90° to each other round the axis.'
			},
			changes: [
				'− the bars',
				'+ ethyne',
				'+ table: σ and π in each bond',
				'~ (after you answer) the count'
			],
			metrics: countScene(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'σ bonds in ethyne: …',
				answer: 3,
				tolerance: 0.01,
				hints: [
					{
						values: [5],
						text: 'You counted all three bonds in C≡C as σ. Only one of them lies on the axis; the other two are π.'
					},
					{ values: [2], text: 'Count the C–H bonds too: each one is a σ bond.' },
					{ values: [1], text: 'The C≡C has one σ, and each C–H is a σ bond as well.' }
				],
				otherHint: 'Count 1 σ for each C–H, and 1 σ + 2 π for the triple bond.'
			},
			scene: countScene(false).scene,
			live: ({ revealed }) => countScene(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>σ bond</b> is head-on overlap, on the line between the nuclei. Every single bond is σ.</li><li>A <b>π bond</b> is sideways overlap of two parallel p orbitals, above and below the axis.</li><li>Single = 1σ; double = 1σ + 1π; triple = 1σ + 2π.</li><li>π overlap is smaller, so a π bond is weaker: C=C is 610 kJ/mol, not 2 × 350 = 700.</li><li>Breaking the π bond is the price of twisting, so a C=C doesn’t turn at room temperature.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the forces between molecules, which decide boiling points.'
			},
			changes: ['− ethyne and the table', '+ ethene with its π bond', '+ recap card'],
			metrics: { bd: 'C=C', sg: 5, pb: 1, en: '610 kJ/mol' },
			scene: {
				entities: {
					...etheneScene(220, 235, 'pi'),
					eL: text(220, 400, 'ethene: 5 σ + 1 π', { size: 17, tone: 'result' }),
					rules: panel(
						430,
						70,
						345,
						[
							'σ: head-on, on the axis',
							'π: sideways, above and below',
							'single 1σ, double 1σ + 1π',
							'triple 1σ + 2π',
							'π weaker: 260 vs 350',
							'π bond stops C=C twisting'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many π bonds are there in carbon dioxide, O=C=O?',
			answer: 2,
			unit: 'π bonds',
			explain: 'Each double bond is 1σ + 1π, and there are two double bonds.'
		},
		{
			kind: 'choice',
			question: 'The N≡N triple bond is made of…',
			choices: [
				{ text: '3 σ bonds' },
				{ text: '2 σ bonds and 1 π bond' },
				{ text: '1 σ bond and 2 π bonds', correct: true }
			],
			explain:
				'Only one bond can lie head-on along the axis; the other two are sideways π overlaps.'
		},
		{
			kind: 'choice',
			question: 'Why is a C=C bond (610 kJ/mol) weaker than two C–C single bonds (700 kJ/mol)?',
			choices: [
				{
					text: 'Sideways π overlap is smaller, so the π bond is weaker than a σ bond',
					correct: true
				},
				{ text: 'The second bond is also a σ bond, but further out' },
				{ text: 'A double bond has fewer electrons than two single bonds' }
			],
			explain:
				'The π bond comes from parallel p orbitals overlapping above and below the axis, which overlap less than head-on.'
		}
	]
};

export default lesson;
