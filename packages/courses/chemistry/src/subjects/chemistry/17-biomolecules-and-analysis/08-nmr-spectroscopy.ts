import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import {
	circle,
	panel,
	plot,
	polygon,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-biomolecules-and-analysis/08-nmr-spectroscopy.md
 * No NMR entity in the kits. A spectrum is one `plot` per peak (so a tapped
 * group's peak can light up) on a frame whose x is −δ, so δ grows to the
 * left; axes are hand-drawn `segment`s and `text`. Peaks are Lorentzian
 * lines; split peaks use binomial heights with lines 0.07 ppm apart.
 * Nuclear spins are `segment` arrows whose ends tween between steps.
 *
 * Values (CDCl3, rounded): ethanol CH3 1.2 (triplet), CH2 3.7 (quartet),
 * OH 2.6 (singlet, varies); methoxymethane 3.3 (6 H); propan-1-ol 0.9, 1.6,
 * 3.6, OH 2.3 (3 : 2 : 2 : 1); propan-2-ol 1.2, 4.0, OH 2.0 (6 : 1 : 1).
 * Body ≈ 60 % water; MRI 1.5–3 T vs Earth ≈ 50 µT (30 000–60 000 ×).
 */

type Entities = Record<string, Entity>;
type Line = [delta: number, h: number];

// ── Spectrum drawing ───────────────────────────────────────────────────────
const nmrFrame = (x: number, y: number, w: number, h: number, top: number, from = 5): Frame => ({
	x,
	y,
	w,
	h,
	xmin: -from,
	xmax: 0,
	ymin: 0,
	ymax: top
});

function nmrAxes(p: string, f: Frame, step = 1): Entities {
	const base = f.y + f.h;
	const out: Entities = {
		[`${p}X`]: segment(f.x, base, f.x + f.w, base, { width: 2 }),
		[`${p}XL`]: text(f.x + f.w, base + 40, 'δ / ppm', { size: 15, anchor: 'end' })
	};
	for (let d = -f.xmin; d >= -f.xmax - 1e-9; d -= step) {
		const x = sx(f, -d);
		out[`${p}t${d}`] = segment(x, base, x, base + 5, { width: 1.5 });
		out[`${p}n${d}`] = text(x, base + 18, String(d), { size: 14, bold: false });
	}
	return out;
}

/** One peak (a group of lines) as a plot of Lorentzian lines. */
function peak(f: Frame, lines: Line[], tone: 'blue' | 'result' = 'blue', w = 0.012) {
	const lo = Math.min(...lines.map((l) => l[0])) - 0.25;
	const hi = Math.max(...lines.map((l) => l[0])) + 0.25;
	const pts: number[] = [-hi, 0];
	for (let d = hi; d >= lo; d -= 0.004) {
		const y = lines.reduce((s, [c, h]) => s + h / (1 + ((d - c) / w) ** 2), 0);
		pts.push(-d, y);
	}
	pts.push(-lo, 0);
	return plot(f, pts, { tone, width: 2.5 });
}
const single = (d: number, h: number): Line[] => [[d, h]];
const BINOM = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]];
function split(d: number, area: number, n: number, J = 0.07): Line[] {
	const c = BINOM[n]!;
	const sum = c.reduce((a, b) => a + b, 0);
	return c.map((k, i) => [d + (i - (c.length - 1) / 2) * J, (area * k) / sum]);
}

// ── Molecules (structural, every H drawn) ──────────────────────────────────
type Atom = [string, number, number];
const L = 46;
const spec = (atoms: Atom[], bonds: [number, number][]): MoleculeSpec => ({
	els: atoms.map((a) => a[0]),
	xy: atoms.flatMap(([, x, y]) => [x * L, y * L]),
	bonds: bonds.flatMap(([a, b]) => [a, b, 1])
});
const ETHANOL = spec(
	[
		['C', 0, 0],
		['H', -1, 0],
		['H', 0, -1],
		['H', 0, 1],
		['C', 1, 0],
		['H', 1, -1],
		['H', 1, 1],
		['O', 2, 0],
		['H', 3, 0]
	],
	[
		[0, 1],
		[0, 2],
		[0, 3],
		[0, 4],
		[4, 5],
		[4, 6],
		[4, 7],
		[7, 8]
	]
);
const ETHER = spec(
	[
		['C', 0, 0],
		['H', -1, 0],
		['H', 0, -1],
		['H', 0, 1],
		['O', 1, 0],
		['C', 2, 0],
		['H', 3, 0],
		['H', 2, -1],
		['H', 2, 1]
	],
	[
		[0, 1],
		[0, 2],
		[0, 3],
		[0, 4],
		[4, 5],
		[5, 6],
		[5, 7],
		[5, 8]
	]
);
const MX = 130;
const MY = 150;
/** Dashed box around atoms spanning local x from a to b (in bond lengths). */
const groupBox = (a: number, b: number, tone: 'muted' | 'result') =>
	rect(MX + a * L, MY - 1.45 * L, (b - a) * L, 2.9 * L, {
		tone,
		dashed: true,
		fill: tone === 'result' ? 0.12 : 0
	});

// ── Step 2: spins ──────────────────────────────────────────────────────────
type Field = 'off' | 'on' | 'radio';
const SPOTS: [number, number][] = [
	[110, 175],
	[190, 175],
	[270, 175],
	[350, 175],
	[110, 275],
	[190, 275],
	[270, 275],
	[350, 275]
];
const RANDOM = [20, 140, 250, 310, 80, 200, 330, 160];
const DOWN = [1, 4, 6];
const FLIP = [2, 7];
function spinScene(field: Field) {
	const out: Entities = {
		box: rect(60, 120, 340, 210, { tone: 'muted', fill: 0.03 })
	};
	if (field !== 'off') {
		out.north = rect(60, 74, 340, 30, { tone: 'error', fill: 0.35 });
		out.northL = text(230, 89, 'magnet N', { size: 15 });
		out.south = rect(60, 346, 340, 30, { tone: 'blue', fill: 0.35 });
		out.southL = text(230, 361, 'magnet S', { size: 15 });
	}
	SPOTS.forEach(([x, y], i) => {
		let a = RANDOM[i]!;
		if (field !== 'off') a = DOWN.includes(i) ? 270 : 90;
		const flipped = field === 'radio' && FLIP.includes(i);
		if (flipped) a = 270;
		const r = (a * Math.PI) / 180;
		const dx = 26 * Math.cos(r);
		const dy = -26 * Math.sin(r);
		out[`n${i}`] = circle(x, y, 7, { tone: flipped ? 'result' : 'accent', filled: true });
		out[`s${i}`] = segment(x - dx, y - dy, x + dx, y + dy, {
			width: 3,
			arrow: 'end',
			tone: flipped ? 'result' : 'ink'
		});
	});
	if (field === 'radio') {
		const pts: number[] = [];
		for (let i = 0; i <= 40; i++) pts.push(470 - i * 1.5, 250 + 9 * Math.sin(i / 3));
		out.wave = polygon(pts, { open: true, width: 2.5, tone: 'result' });
		out.waveA = segment(412, 250, 404, 250, { width: 2.5, arrow: 'end', tone: 'result' });
		out.waveL = text(440, 225, 'radio', { size: 15, tone: 'result' });
	}
	const LINES: Record<Field, string[]> = {
		off: ['each H nucleus: tiny magnet', 'no field: any direction', 'no signal'],
		on: ['strong field: they line up', 'with it (5), against it (3)', 'against costs more energy'],
		radio: ['radio of the right frequency', 'flips 2: energy absorbed', 'the machine records it']
	};
	out.info = panel(480, 120, 300, LINES[field], { size: 15, highlight: 2 });
	return { scene: { entities: out } };
}

// ── Step 3: shift chart ────────────────────────────────────────────────────
const FS = nmrFrame(60, 90, 680, 220, 6, 12);
const BANDS: [string, number, number, number][] = [
	['C–H in a chain', 0.9, 1.7, 1],
	['H–C–C=O', 2.0, 2.7, 2],
	['H–C–O', 3.3, 4.3, 3],
	['benzene ring', 6.5, 8.0, 1],
	['–CHO', 9.4, 10.0, 2],
	['–COOH', 10.0, 12.0, 3]
];
function shiftScene(): Entities {
	const base = FS.y + FS.h;
	const out: Entities = { ...nmrAxes('as', FS) };
	BANDS.forEach(([name, lo, hi, row], i) => {
		const y = base - 30 - (row - 1) * 66;
		out[`bd${i}`] = rect(sx(FS, -hi), y - 22, sx(FS, -lo) - sx(FS, -hi), 22, {
			tone: row === 3 ? 'accent' : row === 2 ? 'teal' : 'blue',
			fill: 0.35,
			width: 1
		});
		out[`bl${i}`] = text((sx(FS, -hi) + sx(FS, -lo)) / 2, y - 36, name, { size: 15 });
	});
	out.tms = text(sx(FS, 0), base - 16, 'TMS', { size: 14, tone: 'muted' });
	out.dir = segment(560, base + 70, 160, base + 70, { width: 2.5, arrow: 'end', tone: 'accent' });
	out.dirL = text(360, base + 92, 'near O, C=O or a ring: further left', {
		size: 15,
		tone: 'accent'
	});
	return out;
}

// ── Step 4: ethanol's three peaks ──────────────────────────────────────────
const F4 = nmrFrame(80, 260, 640, 110, 3.6);
type Group = 'gMe' | 'gCh2' | 'gOh' | '';
const GROUPS: Record<Exclude<Group, ''>, [number, number, string, number, number, string]> = {
	gMe: [-1.45, 0.45, '$\\ce{CH3}$', 1.2, 3, '3 H, far from O: δ 1.2'],
	gCh2: [0.55, 1.45, '$\\ce{CH2}$', 3.7, 2, '2 H on C next to O: δ 3.7'],
	gOh: [1.55, 3.45, 'OH', 2.6, 1, '1 H on O: δ 2.6 (varies)']
};
function ethanolScene(sel: Group, labels = true): Entities {
	const out: Entities = {
		eth: molecule(MX, MY, ETHANOL, { mode: 'letters' }),
		...nmrAxes('a4', F4)
	};
	(Object.keys(GROUPS) as Exclude<Group, ''>[]).forEach((g) => {
		const [a, b, , d, n] = GROUPS[g];
		out[g] = groupBox(a, b, sel === g ? 'result' : 'muted');
		out[`p${g}`] = peak(F4, single(d, n), sel === g ? 'result' : 'blue', 0.03);
		if (labels) out[`l${g}`] = text(sx(F4, -d), sy(F4, n) - 14, `${n} H`, { size: 15 });
	});
	const info =
		sel === ''
			? ['tap a group of H atoms', 'same surroundings: one peak', 'area ∝ number of H']
			: [
					`${GROUPS[sel][2]}: ${GROUPS[sel][5]}`,
					'same surroundings: one peak',
					'area ∝ number of H'
				];
	out.info = panel(440, 70, 335, info, { size: 15, highlight: 0 });
	return out;
}

// ── Step 5: methoxymethane ─────────────────────────────────────────────────
function etherScene(revealed: boolean): Entities {
	const out: Entities = {
		eth: molecule(MX, MY, ETHER, { mode: 'letters' }),
		gL: groupBox(-1.45, 0.45, revealed ? 'result' : 'muted'),
		gR: groupBox(1.55, 3.45, revealed ? 'result' : 'muted'),
		...nmrAxes('a4', F4),
		info: panel(
			440,
			70,
			335,
			revealed
				? [
						'$\\ce{CH3OCH3}$, formula $\\ce{C2H6O}$',
						'both $\\ce{CH3}$ on the same O',
						'one environment: 1 peak'
					]
				: ['$\\ce{CH3OCH3}$, formula $\\ce{C2H6O}$', 'same formula as ethanol', 'how many peaks?'],
			{ size: 15, highlight: 2 }
		)
	};
	if (revealed) {
		out.pk = peak(F4, single(3.3, 3.4), 'result', 0.03);
		out.pkL = text(sx(F4, -3.3) + 12, sy(F4, 3.0), '6 H, δ 3.3', { size: 15, anchor: 'start' });
	} else out.q = text(400, 310, '?', { size: 48, tone: 'unknown' });
	return out;
}

// ── Step 6: splitting ──────────────────────────────────────────────────────
const F6 = nmrFrame(60, 250, 680, 120, 1.7, 4.5);
function splitScene(): Entities {
	const out: Entities = {
		...nmrAxes('a6', F6),
		pMe: peak(F6, split(1.2, 3, 2)),
		pCh2: peak(F6, split(3.7, 2, 3)),
		pOh: peak(F6, single(2.6, 1)),
		mL: text(sx(F6, -1.2), F6.y - 2, 'triplet', { size: 15 }),
		cL: text(sx(F6, -3.7), F6.y + 50, 'quartet', { size: 15 }),
		oL: text(sx(F6, -2.6), sy(F6, 1) - 16, 'singlet', { size: 15 }),
		lt: text(200, 50, '$\\ce{CH3}$ peak: 2 neighbours', { size: 16 }),
		rt: text(590, 50, '$\\ce{CH2}$ peak: 3 neighbours', { size: 16 }),
		rL: text(200, 180, 'lines 1 : 2 : 1', { size: 16, tone: 'accent' }),
		rR: text(590, 180, 'lines 1 : 3 : 3 : 1', { size: 16, tone: 'accent' })
	};
	const left: [number, string, string][] = [
		[110, '↑↑', '1 way'],
		[200, '↑↓ ↓↑', '2 ways'],
		[290, '↓↓', '1 way']
	];
	const right: [number, string, string][] = [
		[445, '↑↑↑', '1'],
		[540, '↑↑↓ ×3', '3'],
		[635, '↑↓↓ ×3', '3'],
		[730, '↓↓↓', '1']
	];
	[...left, ...right].forEach(([x, a, n], i) => {
		out[`c${i}`] = text(x, 100, a, { size: 18 });
		out[`w${i}`] = text(x, 135, n, { size: 15, tone: 'muted' });
	});
	return out;
}

// ── Steps 1 and 7: the propanols ───────────────────────────────────────────
const P1 = '$\\ce{CH3-CH2-CH2-OH}$';
const P2 = '$\\ce{CH3-CH(OH)-CH3}$';
const FA = nmrFrame(50, 175, 320, 140, 3.6);
const FB = nmrFrame(430, 175, 320, 140, 3.6);
const U = 0.55;
function propScene(revealed: boolean): Entities {
	const out: Entities = {
		f1: text(210, 60, P1, { size: 20 }),
		f2: text(590, 60, P2, { size: 20 }),
		n1: text(210, 100, 'propan-1-ol', { size: 15, tone: 'muted' }),
		n2: text(590, 100, 'propan-2-ol', { size: 15, tone: 'muted' })
	};
	if (!revealed) {
		out.q1 = text(210, 230, '?', { size: 48, tone: 'unknown' });
		out.q2 = text(590, 230, '?', { size: 48, tone: 'unknown' });
		return out;
	}
	Object.assign(out, nmrAxes('aA', FA), nmrAxes('aB', FB));
	const A: Line[] = [
		[0.9, 3],
		[1.6, 2],
		[3.6, 2],
		[2.3, 1]
	];
	const B: Line[] = [
		[1.2, 6],
		[4.0, 1],
		[2.0, 1]
	];
	A.forEach(([d, n], i) => {
		out[`pa${i}`] = peak(FA, single(d, n * U), 'blue', 0.03);
		out[`la${i}`] = text(sx(FA, -d), sy(FA, n * U) - 14, String(n), { size: 15 });
	});
	B.forEach(([d, n], i) => {
		out[`pb${i}`] = peak(FB, single(d, n * U), 'blue', 0.03);
		out[`lb${i}`] = text(sx(FB, -d), sy(FB, n * U) - 14, String(n), { size: 15 });
	});
	out.tA = text(210, 140, '4 peaks: 3 : 2 : 2 : 1', { size: 15, tone: 'result' });
	out.tB = text(590, 140, '3 peaks: 6 : 1 : 1', { size: 15, tone: 'result' });
	return out;
}

const ETH_M = { peaks: 3, ratio: '3 : 2 : 1', split: 'triplet, quartet' };
const RECAP = [
	'Magnet + radio: H nuclei flip',
	'One peak per H environment',
	'Near O: larger δ, to the left',
	'Peak area ∝ number of H',
	'n neighbours: n + 1 lines'
];

const lesson: LessonInput = {
	id: 'nmr-spectroscopy',
	title: 'NMR: listening to hydrogen atoms',
	summary:
		'Two bottles hold molecules with the same atoms and the same bonds. Put them in a strong magnet, tune in with radio waves, and every hydrogen atom tells you who its neighbours are.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['infrared-spectroscopy'],
	metrics: [
		{ key: 'peaks', label: 'Peaks' },
		{ key: 'ratio', label: 'Peak areas' },
		{ key: 'split', label: 'Splitting' }
	],
	goals: [
		{ text: 'Explain how hydrogen nuclei absorb radio waves in a magnet', step: 2 },
		{ text: 'Use chemical shift to tell where a hydrogen sits', step: 3 },
		{ text: 'Count hydrogen environments and use peak areas', step: 5 },
		{ text: 'Explain splitting with the n + 1 rule', step: 6 },
		{ text: 'Tell isomers apart from their NMR spectra', step: 7 }
	],
	steps: [
		{
			short: 'Twin bottles',
			chapter: 'problem',
			title: 'Same atoms, same bonds: which is which?',
			body: [
				'Two bottles hold propan-1-ol and propan-2-ol, but the labels are lost. Both are $\\ce{C3H8O}$ with $M_r = 60$, so the mass spectrum gives the same molecular ion. Both have O–H, C–H and C–O bonds, so their infrared spectra look almost the same.',
				'The only difference is <b>where the OH sits</b>: on the end carbon or the middle one. <b>Is there a way to see which carbon it is on?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Molecules with the same formula but a different structure are isomers. Telling them apart is one of the most common jobs in a chemistry lab.'
			},
			changes: [
				'+ two unlabelled bottles',
				'+ the two possible structures',
				'+ what we already know'
			],
			metrics: { peaks: '?', ratio: '?', split: '?' },
			scene: {
				entities: {
					f1: text(210, 60, P1, { size: 20 }),
					f2: text(590, 60, P2, { size: 20 }),
					n1: text(210, 100, 'propan-1-ol', { size: 15, tone: 'muted' }),
					n2: text(590, 100, 'propan-2-ol', { size: 15, tone: 'muted' }),
					bA: glass('tube', 150, 380, { fill: 0.5, liquid: '#d8e6f2', stopper: true, text: '?' }),
					bB: glass('tube', 250, 380, { fill: 0.5, liquid: '#d8e6f2', stopper: true, text: '?' }),
					known: panel(
						380,
						190,
						395,
						['both: $\\ce{C3H8O}$, $M_r = 60$', 'IR: O–H, C–H, C–O in both', 'where is the OH?'],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Tiny magnets',
			chapter: 'explore',
			title: 'Hydrogen nuclei are tiny magnets',
			body: [
				'The nucleus of a hydrogen atom is a single proton. It spins, and that makes it behave like a tiny bar magnet. Normally these little magnets point every which way.',
				'In a strong magnet they line up, either with the field or against it, and pointing against it takes a little more energy. A radio wave of <b>exactly the right frequency</b> flips them. Switch through the three cases: the machine records which radio frequencies are absorbed.'
			],
			callout: {
				kind: 'warn',
				text: '“Nuclear” here means the nucleus of an atom, not radioactivity. Nothing is split and nothing becomes radioactive. NMR stands for nuclear magnetic resonance, and hospitals use it in MRI scanners.'
			},
			changes: [
				'− bottles and structures',
				'+ eight hydrogen nuclei as arrows',
				'~ magnet off, on, on with radio waves (toggle)',
				'+ panel'
			],
			metrics: { peaks: '?', ratio: '?', split: '?' },
			interact: {
				kind: 'toggle',
				key: 'field',
				label: 'Magnet',
				value: 'off',
				options: [
					{ value: 'off', label: 'off' },
					{ value: 'on', label: 'on' },
					{ value: 'radio', label: 'on + radio' }
				]
			},
			scene: spinScene('off').scene,
			live: (v) => spinScene(String(v.field) as Field)
		},
		{
			short: 'Chemical shift',
			chapter: 'insight',
			title: 'Neighbours shift the signal',
			body: [
				'The electrons around a hydrogen shield it from the magnet a little. A nearby oxygen pulls electrons away, so that H feels more of the field and absorbs at a slightly different frequency.',
				'Chemists measure this <b>chemical shift</b>, δ, in parts per million (ppm) from a standard substance, TMS, set at 0. As in infrared, the scale runs backwards: δ grows to the left. H atoms near oxygen sit at δ 3.3–4.3; H in a plain carbon chain sit near δ 1.'
			],
			callout: {
				kind: 'tip',
				text: 'The H on an O–H group is the odd one out: its δ can be anywhere from about 1 to 5, depending on the solvent and how much hydrogen bonding there is.'
			},
			changes: ['− nuclei and magnet', '+ δ scale from 12 to 0', '+ where each kind of H appears'],
			metrics: { peaks: '?', ratio: '?', split: '?' },
			scene: { entities: shiftScene() }
		},
		{
			short: 'Ethanol’s peaks',
			chapter: 'explore',
			title: 'One peak for each kind of hydrogen',
			body: [
				'H atoms in the same surroundings, the same <b>environment</b>, absorb together and give one peak. Ethanol, $\\ce{CH3CH2OH}$, has three environments: the three H of $\\ce{CH3}$, the two of $\\ce{CH2}$ and the one on O.',
				'Tap each group. The <b>area under each peak</b> is proportional to the number of H atoms in it, so the areas are 3 : 2 : 1.'
			],
			callout: {
				kind: 'tip',
				text: 'The machine also draws an integration line that climbs a step at each peak. The step heights give the ratio of H atoms.'
			},
			changes: [
				'− shift chart',
				'+ ethanol with its three groups boxed',
				'+ low-resolution spectrum',
				'~ tap a group to light up its peak'
			],
			metrics: { peaks: 3, ratio: '3 : 2 : 1', split: '?' },
			interact: {
				kind: 'tap',
				key: 'g',
				label: 'Tap a group of H atoms',
				mode: 'one',
				targets: ['gMe', 'gCh2', 'gOh']
			},
			scene: { entities: ethanolScene('') },
			live: (v) => {
				const g = String(v.g ?? '');
				return { scene: { entities: ethanolScene(g in GROUPS ? (g as Group) : '') } };
			}
		},
		{
			short: 'Methoxymethane',
			chapter: 'predict',
			title: 'How many peaks for $\\ce{CH3OCH3}$?',
			body: [
				'Methoxymethane has the same formula as ethanol, $\\ce{C2H6O}$, but its O sits in the middle. How many peaks does it give?'
			],
			revealBody: [
				'<b>One peak.</b> All six H are on carbons joined to the same oxygen, and the molecule looks the same from either end. One environment, one peak, at δ 3.3 because each H–C is next to an O.',
				'Same formula as ethanol, completely different spectrum: <b>NMR tells isomers apart</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'To test whether two H are in the same environment, swap them: if the molecule looks exactly the same afterwards, they give one peak.'
			},
			changes: [
				'− ethanol and its peaks',
				'+ methoxymethane with empty axes',
				'~ (after you answer) one tall peak at δ 3.3'
			],
			metrics: { peaks: '?', ratio: '?', split: '?' },
			predict: {
				question: 'Methoxymethane gives…',
				choices: [
					{
						text: '6 peaks, one for each H',
						hint: 'H atoms in the same surroundings absorb together. Are any of these six H in different surroundings?'
					},
					{
						text: '2 peaks, one for each carbon',
						hint: 'Look from each $\\ce{CH3}$: both are joined to the same O, so both are in the same environment.'
					},
					{ text: '1 peak', correct: true },
					{
						text: '3 peaks, like ethanol, because the formula is the same',
						hint: 'Same formula, different structure: here there is no O–H and no $\\ce{CH2}$.'
					}
				]
			},
			scene: { entities: etherScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: etherScene(true) },
							metrics: { peaks: 1, ratio: '6 H', split: '?' }
						}
					: {}
		},
		{
			short: 'Split peaks',
			chapter: 'prove',
			title: 'Neighbours split peaks: the n + 1 rule',
			body: [
				'Look closer and the peaks split into lines. The H on the next carbon are tiny magnets too. Each points with or against the field and nudges the signal a little up or down.',
				'The $\\ce{CH3}$ has 2 H next door. They can point ↑↑, ↑↓, ↓↑ or ↓↓: three different nudges, the middle one twice as likely. So its peak splits into <b>3 lines, 1 : 2 : 1</b>. The $\\ce{CH2}$ has 3 neighbours: 4 lines, 1 : 3 : 3 : 1. <b>n neighbouring H give n + 1 lines.</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The O–H peak stays a single line: its H hops between molecules so fast that the nudges from its neighbours average out.'
			},
			changes: [
				'− methoxymethane',
				'+ high-resolution spectrum of ethanol',
				'+ the ways neighbours can point'
			],
			metrics: ETH_M,
			scene: { entities: splitScene() }
		},
		{
			short: 'Name the bottles',
			chapter: 'technique',
			title: 'How many peaks for propan-1-ol?',
			body: [
				'Back to the two bottles. Count the hydrogen environments in propan-1-ol, $\\ce{CH3CH2CH2OH}$. How many peaks will its spectrum have?'
			],
			revealBody: [
				'<b>4.</b> In $\\ce{CH3-CH2-CH2-OH}$ every carbon has different neighbours, so there are four environments, with areas 3 : 2 : 2 : 1.',
				'Propan-2-ol has two identical $\\ce{CH3}$ groups on the middle carbon: three peaks, areas 6 : 1 : 1. The bottle whose spectrum has three peaks, one of them six times as big, is propan-2-ol.'
			],
			callout: {
				kind: 'tip',
				text: 'Count environments group by group from one end of the molecule, and check for symmetry: groups that swap into each other share a peak.'
			},
			changes: [
				'− ethanol spectrum',
				'+ the two structures',
				'~ (after you answer) both spectra with their peak areas'
			],
			metrics: { peaks: '?', ratio: '?', split: '?' },
			interact: {
				kind: 'input',
				prompt: 'Peaks for propan-1-ol:',
				answer: 4,
				tolerance: 0,
				hints: [
					{
						values: [8],
						text: 'That counts every H. H atoms in the same environment share one peak.'
					},
					{
						values: [3],
						text: 'Three is propan-2-ol, whose two $\\ce{CH3}$ groups match. In propan-1-ol each carbon is different.'
					},
					{ values: [2], text: 'Count each carbon’s H separately, and the H on O as well.' }
				],
				otherHint: 'Count the groups: $\\ce{CH3}$, $\\ce{CH2}$, $\\ce{CH2}$, OH.'
			},
			scene: { entities: propScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: propScene(true) },
							metrics: { peaks: 4, ratio: '3 : 2 : 2 : 1', split: '?' }
						}
					: {}
		},
		{
			short: 'MRI scanners',
			chapter: 'insight',
			title: 'NMR inside a hospital scanner',
			body: [
				'Your body is about 60 % water, so it is full of hydrogen nuclei. An MRI (magnetic resonance imaging) scanner is an NMR machine big enough for a person. It maps where the hydrogen signals come from, slice by slice.',
				'Water in different tissues, and fat, give slightly different signals, so the picture shows soft tissue such as the brain, muscles and the discs of the spine, which X-rays show poorly.'
			],
			callout: {
				kind: 'insight',
				text: 'The magnet in an MRI scanner is about 1.5 to 3 tesla, tens of thousands of times stronger than the Earth’s magnetic field. That is why no metal objects are allowed in the room.'
			},
			changes: ['− propanol spectra', '+ an MRI scanner', '+ facts panel'],
			metrics: ETH_M,
			scene: {
				entities: {
					ring: circle(220, 220, 120, { tone: 'muted', filled: true }),
					hole: circle(220, 220, 62, { tone: 'ink' }),
					bed: rect(40, 238, 360, 16, { tone: 'blue', fill: 0.5 }),
					ringL: text(220, 372, 'magnet ring: 1.5–3 T', { size: 15 }),
					bedL: text(220, 405, 'patient lies on the bed', { size: 15, tone: 'muted' }),
					facts: panel(
						440,
						90,
						335,
						[
							'body: about 60 % water',
							'H in water and fat give signals',
							'radio waves, strong magnet',
							'no X-rays, no radioactivity'
						],
						{ title: 'MRI', size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a strong magnet, hydrogen nuclei absorb radio waves of a frequency set by their surroundings.</li><li>Each hydrogen <b>environment</b> gives one peak; H atoms that swap by symmetry share a peak.</li><li><b>Chemical shift</b> δ (ppm, TMS = 0) grows to the left; H near O sit at δ 3.3–4.3.</li><li>The <b>area</b> under a peak is proportional to the number of H: ethanol 3 : 2 : 1.</li><li><b>n + 1 rule</b>: n neighbouring H split a peak into n + 1 lines (triplet 1 : 2 : 1, quartet 1 : 3 : 3 : 1).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: medicines, where chemists use these tools to make and check drugs such as aspirin.'
			},
			changes: ['− scanner', '+ ethanol', '+ recap card'],
			metrics: ETH_M,
			scene: {
				entities: {
					eth: molecule(MX, MY, ETHANOL, { mode: 'letters' }),
					...(Object.fromEntries(
						(Object.keys(GROUPS) as Exclude<Group, ''>[]).map((g) => [
							g,
							groupBox(GROUPS[g][0], GROUPS[g][1], 'muted')
						])
					) as Entities),
					rules: panel(400, 70, 375, RECAP, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many peaks does propanone, $\\ce{CH3COCH3}$, give in its proton NMR spectrum?',
			answer: 1,
			unit: 'peak',
			explain: 'The two $\\ce{CH3}$ groups swap by symmetry, so all 6 H share one environment.'
		},
		{
			kind: 'number',
			question:
				'In chloroethane, $\\ce{CH3CH2Cl}$, into how many lines does the $\\ce{CH3}$ peak split?',
			answer: 3,
			unit: 'lines',
			explain:
				'The $\\ce{CH3}$ has 2 H on the next carbon: $n + 1 = 3$ lines, in the ratio 1 : 2 : 1.'
		},
		{
			kind: 'choice',
			question: 'In ethanol, why is the $\\ce{CH2}$ peak at a higher δ than the $\\ce{CH3}$ peak?',
			choices: [
				{ text: 'The $\\ce{CH2}$ has fewer H atoms' },
				{ text: 'The $\\ce{CH2}$ has more neighbours to split it' },
				{
					text: 'The nearby oxygen pulls electrons away, so those H are less shielded',
					correct: true
				},
				{ text: 'The $\\ce{CH2}$ H atoms are heavier' }
			],
			explain:
				'Less electron shielding means the H feel more of the field, which shifts their signal to higher δ (3.3–4.3 near oxygen).'
		}
	]
};

export default lesson;
