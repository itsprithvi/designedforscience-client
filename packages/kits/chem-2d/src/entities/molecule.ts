import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';
import { ballColor, ballInk, ballSize } from '../elements';

/**
 * A molecule (or any group of bonded atoms): ball-and-stick, space-filling,
 * letters joined by lines (structural formula) or skeletal formula.
 *
 * Atom positions are a flat number array (local units, y down), so atoms
 * slide when the same id gets new positions. Bond orders tween too: 0 → 1
 * fades a bond in, 2 → 1 fades one line of a double bond out.
 */
export interface MoleculeEntity {
	type: 'molecule';
	/** Where local (0, 0) goes on the stage. */
	x: number;
	y: number;
	/** Element symbol of each atom ("C", "O"…). */
	els: string[];
	/** Local positions, flat: [x0, y0, x1, y1, …]. */
	xy: number[];
	/** Bonds, flat triples: [a, b, order, …]. Order 1, 2, 3, or in between while tweening. */
	bonds: number[];
	/** Per-bond style: '' plain, 'wedge' (towards you), 'hash' (away), 'dashed', 'aromatic' (solid + dashed). */
	bondStyles?: string[];
	mode: 'ball' | 'space' | 'letters' | 'skeletal';
	/** Ball radius for carbon in ball mode (others scale from it). */
	r: number;
	/** Turn the whole molecule (degrees, anticlockwise); labels stay upright. Tweens. */
	angle: number;
	/** Multiply local distances (1 = as given). Tweens. */
	spread: number;
	/** Text per atom; '' hides it. Defaults to the element symbol. */
	atomLabels?: string[];
	/** Small charge or partial-charge text per atom: '+', '−', 'δ+', 'δ−', ''. */
	charges?: string[];
	/** Direction of each charge label from its atom (degrees; default 45, top right). */
	chargeAngles?: number[];
	/** Highlight ring per atom (tone name or ''). */
	atomTones?: string[];
	/** Per-atom opacity 0–1 (tweens). */
	atomAlpha?: number[];
	/** Lone pairs, flat pairs: [atom, angleDegrees, …], drawn as two dots. */
	lonePairs?: number[];
	lonePairTone?: Tone;
	/** Bond colour (letters / skeletal) or stick colour (ball). */
	bondTone?: Tone;
	/** Label under the molecule (scene units below the lowest atom). */
	label?: string;
	[k: string]: unknown;
}

export interface MoleculeSpec {
	els: string[];
	xy: number[];
	bonds: number[];
	lonePairs?: number[];
}

/** Scene position of atom i. */
export function moleculeAtom(e: MoleculeEntity, i: number): [number, number] {
	const lx = e.xy[2 * i] ?? 0;
	const ly = e.xy[2 * i + 1] ?? 0;
	const t = (e.angle * Math.PI) / 180;
	return [
		e.x + e.spread * (lx * Math.cos(t) + ly * Math.sin(t)),
		e.y + e.spread * (-lx * Math.sin(t) + ly * Math.cos(t))
	];
}

/** Drawn radius of atom i (ball / space modes; letters use a fixed clearance). */
export function moleculeAtomR(e: MoleculeEntity, i: number): number {
	const el = e.els[i] ?? 'C';
	if (e.mode === 'space') return e.r * ballSize(el) * 1.75;
	if (e.mode === 'ball') return e.r * ballSize(el);
	return 13;
}

const hidden = (e: MoleculeEntity, i: number): boolean => {
	if (e.mode !== 'skeletal' || e.els[i] !== 'H') return false;
	// In skeletal formulas, H on carbon is not drawn.
	for (let k = 0; k + 2 < e.bonds.length + 1; k += 3) {
		const [a, b] = [e.bonds[k], e.bonds[k + 1]];
		if (a === i && e.els[b!] === 'C') return true;
		if (b === i && e.els[a!] === 'C') return true;
	}
	return false;
};

const labelOf = (e: MoleculeEntity, i: number) => {
	if (e.atomLabels && e.atomLabels[i] !== undefined) return e.atomLabels[i];
	if (e.mode === 'skeletal' && e.els[i] === 'C') return '';
	return e.els[i] ?? '';
};

export const moleculeRenderer = defineRenderer<MoleculeEntity>((g, e) => {
	const n = e.els.length;
	const pos = Array.from({ length: n }, (_, i) => moleculeAtom(e, i));
	const alpha = (i: number) => Math.max(0, Math.min(1, e.atomAlpha?.[i] ?? 1));
	const ink = color('ink');
	const stick = e.bondTone ? color(e.bondTone) : e.mode === 'ball' ? '#8d96a3' : ink;

	// Bonds.
	if (e.mode !== 'space')
		for (let k = 0, b = 0; k + 1 < e.bonds.length; k += 3, b++) {
			const ia = e.bonds[k]!;
			const ib = e.bonds[k + 1]!;
			const order = Math.max(0, e.bonds[k + 2] ?? 1);
			if (hidden(e, ia) || hidden(e, ib) || order < 0.02) continue;
			const [ax, ay] = pos[ia] ?? [0, 0];
			const [bx, by] = pos[ib] ?? [0, 0];
			const len = Math.hypot(bx - ax, by - ay) || 1;
			const ux = (bx - ax) / len;
			const uy = (by - ay) / len;
			// Trim ends so lines stop short of letters.
			const trim = (i: number) => (e.mode === 'ball' ? 0 : labelOf(e, i) ? 13 : 0);
			const x1 = ax + ux * trim(ia);
			const y1 = ay + uy * trim(ia);
			const x2 = bx - ux * trim(ib);
			const y2 = by - uy * trim(ib);
			const style = e.bondStyles?.[b] ?? '';
			const op = Math.min(alpha(ia), alpha(ib));
			if (style === 'wedge' || style === 'hash') {
				const w = 8;
				const px = -uy * w;
				const py = ux * w;
				if (style === 'wedge')
					g.append(
						svg('path', {
							d: `M ${x1} ${y1} L ${x2 + px} ${y2 + py} L ${x2 - px} ${y2 - py} Z`,
							fill: stick,
							opacity: op
						})
					);
				else
					for (let s = 1; s <= 6; s++) {
						const f = s / 6;
						const cx = x1 + (x2 - x1) * f;
						const cy = y1 + (y2 - y1) * f;
						g.append(
							svg('line', {
								x1: cx + px * f,
								y1: cy + py * f,
								x2: cx - px * f,
								y2: cy - py * f,
								stroke: stick,
								'stroke-width': 2,
								opacity: op
							})
						);
					}
				continue;
			}
			const full = Math.floor(order + 1e-6);
			const frac = order - full;
			const lines = full + (frac > 0.02 ? 1 : 0);
			const gap = e.mode === 'ball' ? 9 : 7;
			const width = e.mode === 'ball' ? (lines > 1 ? 4.5 : 7) : 2.4;
			for (let j = 0; j < lines; j++) {
				const off = (j - (lines - 1) / 2) * gap;
				const ox = -uy * off;
				const oy = ux * off;
				const extra = j === lines - 1 && frac > 0.02;
				const dashed = style === 'dashed' || (style === 'aromatic' && j === lines - 1 && lines > 1);
				g.append(
					svg('line', {
						x1: x1 + ox,
						y1: y1 + oy,
						x2: x2 + ox,
						y2: y2 + oy,
						stroke: stick,
						'stroke-width': width,
						'stroke-linecap': 'round',
						'stroke-dasharray': dashed ? '5 5' : undefined,
						opacity: op * (extra ? frac : 1)
					})
				);
			}
		}

	// Lone pairs.
	const lp = e.lonePairs ?? [];
	for (let k = 0; k + 1 < lp.length; k += 2) {
		const i = lp[k]!;
		const [ax, ay] = pos[i] ?? [0, 0];
		const a = ((lp[k + 1]! + e.angle) * Math.PI) / 180;
		const d = e.mode === 'letters' || e.mode === 'skeletal' ? 19 : moleculeAtomR(e, i) + 9;
		const cx = ax + d * Math.cos(a);
		const cy = ay - d * Math.sin(a);
		for (const s of [-1, 1])
			g.append(
				svg('circle', {
					cx: cx + s * 5 * Math.sin(a),
					cy: cy + s * 5 * Math.cos(a),
					r: 3.6,
					fill: color(e.lonePairTone, 'blue'),
					opacity: alpha(i)
				})
			);
	}

	// Atoms.
	for (let i = 0; i < n; i++) {
		if (hidden(e, i)) continue;
		const el = e.els[i]!;
		const [cx, cy] = pos[i]!;
		const op = alpha(i);
		if (op < 0.01) continue;
		const t = e.atomTones?.[i];
		const text = labelOf(e, i);
		if (e.mode === 'ball' || e.mode === 'space') {
			const r = moleculeAtomR(e, i);
			const a = svg('g', { opacity: op });
			a.append(
				svg('circle', {
					cx,
					cy,
					r,
					fill: ballColor(el),
					stroke: t ? color(t as Tone) : ink,
					'stroke-width': t ? 3.5 : 1.6
				})
			);
			a.append(
				svg('circle', {
					cx: cx - r * 0.35,
					cy: cy - r * 0.35,
					r: r * 0.28,
					fill: '#ffffff',
					opacity: 0.35
				})
			);
			if (text && r >= 10)
				a.append(
					label(cx, cy + 1, text, {
						size: Math.min(17, Math.max(12, r * 0.9)),
						strong: true,
						color: ballInk(el)
					})
				);
			g.append(a);
		} else if (text) {
			const a = svg('g', { opacity: op });
			if (t)
				a.append(
					svg('circle', {
						cx,
						cy,
						r: 15,
						fill: color(t as Tone),
						'fill-opacity': 0.18,
						stroke: color(t as Tone),
						'stroke-width': 2
					})
				);
			a.append(label(cx, cy, text, { size: 20, strong: true }));
			g.append(a);
		}
		const q = e.charges?.[i];
		if (q) {
			const d = e.mode === 'ball' || e.mode === 'space' ? moleculeAtomR(e, i) + 10 : 20;
			const a = ((e.chargeAngles?.[i] ?? 45) * Math.PI) / 180;
			g.append(
				label(cx + d * Math.cos(a), cy - d * Math.sin(a), q, {
					size: 15,
					strong: true,
					color: color(q.includes('+') ? 'error' : 'blue')
				})
			);
		}
	}

	if (e.label && n) {
		const low = Math.max(...pos.map(([, y], i) => y + moleculeAtomR(e, i)));
		const mid = pos.reduce((s, [x]) => s + x, 0) / n;
		g.append(label(mid, low + 22, e.label, { size: 17, strong: true }));
	}
});

/**
 * A molecule from a spec ({ els, xy, bonds }) or a preset name ("water").
 * Example: molecule(400, 220, 'water', { mode: 'ball' }).
 */
export function molecule(
	x: number,
	y: number,
	spec: MoleculeSpec | PresetName,
	o: Partial<MoleculeEntity> = {}
): MoleculeEntity {
	const s = typeof spec === 'string' ? preset(spec) : spec;
	return {
		type: 'molecule',
		x,
		y,
		els: s.els,
		xy: s.xy,
		bonds: s.bonds,
		...(s.lonePairs ? { lonePairs: s.lonePairs } : {}),
		mode: 'ball',
		r: 20,
		angle: 0,
		spread: 1,
		...o
	};
}

// ── presets ────────────────────────────────────────────────────────────────
// Flat 2D drawings at a bond length of 1 (scaled by `preset(name, L)`),
// with the usual textbook angles. Tetrahedral molecules are drawn as the
// common flat "cross" plus wedges where that helps.

const deg = (a: number, L = 1): [number, number] => [
	L * Math.cos((a * Math.PI) / 180),
	-L * Math.sin((a * Math.PI) / 180)
];

/** The point at distance 1 from `o` in direction `a` (degrees, anticlockwise). */
const from = (o: number[], a: number): number[] => {
	const [dx, dy] = deg(a);
	return [o[0]! + dx, o[1]! + dy];
};

const PRESETS = {
	hydrogen: {
		els: ['H', 'H'],
		at: [
			[-0.5, 0],
			[0.5, 0]
		],
		bonds: [[0, 1, 1]]
	},
	oxygen: {
		els: ['O', 'O'],
		at: [
			[-0.55, 0],
			[0.55, 0]
		],
		bonds: [[0, 1, 2]]
	},
	nitrogen: {
		els: ['N', 'N'],
		at: [
			[-0.55, 0],
			[0.55, 0]
		],
		bonds: [[0, 1, 3]]
	},
	chlorine: {
		els: ['Cl', 'Cl'],
		at: [
			[-0.6, 0],
			[0.6, 0]
		],
		bonds: [[0, 1, 1]]
	},
	'hydrogen-chloride': {
		els: ['H', 'Cl'],
		at: [
			[-0.5, 0],
			[0.6, 0]
		],
		bonds: [[0, 1, 1]]
	},
	water: {
		els: ['O', 'H', 'H'],
		at: [[0, -0.3], from([0, -0.3], 217.75), from([0, -0.3], 322.25)],
		bonds: [
			[0, 1, 1],
			[0, 2, 1]
		],
		lp: [0, 50, 0, 130]
	},
	'carbon-dioxide': {
		els: ['C', 'O', 'O'],
		at: [
			[0, 0],
			[-1.1, 0],
			[1.1, 0]
		],
		bonds: [
			[0, 1, 2],
			[0, 2, 2]
		]
	},
	methane: {
		els: ['C', 'H', 'H', 'H', 'H'],
		at: [
			[0, 0],
			[0, -1],
			[1, 0],
			[0, 1],
			[-1, 0]
		],
		bonds: [
			[0, 1, 1],
			[0, 2, 1],
			[0, 3, 1],
			[0, 4, 1]
		]
	},
	ammonia: {
		els: ['N', 'H', 'H', 'H'],
		at: [[0, -0.35], from([0, -0.35], 215), from([0, -0.35], 270), from([0, -0.35], 325)],
		bonds: [
			[0, 1, 1],
			[0, 2, 1],
			[0, 3, 1]
		],
		lp: [0, 90]
	},
	ethene: {
		els: ['C', 'C', 'H', 'H', 'H', 'H'],
		at: [
			[-0.6, 0],
			[0.6, 0],
			[-1.1, -0.87],
			[-1.1, 0.87],
			[1.1, -0.87],
			[1.1, 0.87]
		],
		bonds: [
			[0, 1, 2],
			[0, 2, 1],
			[0, 3, 1],
			[1, 4, 1],
			[1, 5, 1]
		]
	},
	ethane: {
		els: ['C', 'C', 'H', 'H', 'H', 'H', 'H', 'H'],
		at: [
			[-0.5, 0],
			[0.5, 0],
			[-0.5, -1],
			[-1.5, 0],
			[-0.5, 1],
			[0.5, -1],
			[1.5, 0],
			[0.5, 1]
		],
		bonds: [
			[0, 1, 1],
			[0, 2, 1],
			[0, 3, 1],
			[0, 4, 1],
			[1, 5, 1],
			[1, 6, 1],
			[1, 7, 1]
		]
	},
	ethanol: {
		els: ['C', 'C', 'O', 'H', 'H', 'H', 'H', 'H', 'H'],
		at: [
			[-1, 0],
			[0, 0],
			[1, 0],
			[-1, -1],
			[-2, 0],
			[-1, 1],
			[0, -1],
			[0, 1],
			[1.8, -0.6]
		],
		bonds: [
			[0, 1, 1],
			[1, 2, 1],
			[0, 3, 1],
			[0, 4, 1],
			[0, 5, 1],
			[1, 6, 1],
			[1, 7, 1],
			[2, 8, 1]
		]
	}
} satisfies Record<string, { els: string[]; at: number[][]; bonds: number[][]; lp?: number[] }>;

export type PresetName = keyof typeof PRESETS;
export const presetNames = Object.keys(PRESETS) as PresetName[];

/** A preset molecule with bond length `L` scene units (default 50). */
export function preset(name: PresetName, L = 50): MoleculeSpec {
	const p: { els: string[]; at: number[][]; bonds: number[][]; lp?: number[] } = PRESETS[name];
	return {
		els: [...p.els],
		xy: p.at.flatMap(([x, y]) => [x! * L, y! * L]),
		bonds: p.bonds.flat(),
		...(p.lp ? { lonePairs: [...p.lp] } : {})
	};
}
