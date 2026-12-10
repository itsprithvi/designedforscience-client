import { z } from 'zod';
import {
	base,
	blob,
	defineBio,
	rand,
	smooth,
	type Box,
	type Callout,
	type Draw,
	type Opts
} from '../draw';
import { tube } from './organisms-util';

/*
 * Microorganisms: bacteria (rod, sphere and spiral shapes), a virus,
 * fungi (a bread mould and budding yeast) and two protists (amoeba and
 * paramecium). Tween `phase` 0 → 1 to beat flagella and cilia, stream
 * pseudopodia and pump the contractile vacuole.
 */

export const MICROBE_PARTS = {
	bacillus: ['wall', 'membrane', 'cytoplasm', 'dna', 'plasmids', 'ribosomes', 'flagellum', 'pili'],
	coccus: ['cluster', 'chain'],
	spirillum: ['cell', 'flagella'],
	virus: ['envelope', 'spikes', 'capsid', 'genetic'],
	fungus: ['hyphae', 'sporangium', 'spores'],
	yeast: ['wall', 'nucleus', 'vacuole', 'bud'],
	amoeba: ['membrane', 'cytoplasm', 'nucleus', 'contractile', 'food', 'pseudopodia'],
	paramecium: ['pellicle', 'cilia', 'groove', 'macronucleus', 'micronucleus', 'contractile', 'food']
} as const;

export const microbeSchema = z.object({
	type: z.literal('microbe'),
	...base,
	kind: z
		.enum(['bacillus', 'coccus', 'spirillum', 'virus', 'fungus', 'yeast', 'amoeba', 'paramecium'])
		.default('bacillus'),
	/** Animation phase: tween 0 → 1 (or further) to beat flagella and cilia. Tweens. */
	phase: z.number().default(0)
});
export type MicrobeEntity = z.output<typeof microbeSchema>;

type XY = [number, number];
const TAU = Math.PI * 2;
const C = (id: string, text: string, to: XY, at: XY): Callout => ({ id, text, to, at });

// ── bacteria ──────────────────────────────────────────────────────────

const BX = -50;
const rod = (k: number) => {
	const r = 42 - k;
	return `M ${BX - 105} ${-r} L ${BX + 105} ${-r} A ${r} ${r} 0 0 1 ${BX + 105} ${r} L ${BX - 105} ${r} A ${r} ${r} 0 0 1 ${BX - 105} ${-r} Z`;
};

function wave(x0: number, x1: number, y0: number, amp: number, len: number, phase: number) {
	const pts: number[] = [];
	for (let x = x0; x <= x1 + 0.1; x += 4) {
		const k = Math.min(1, (x - x0) / 20);
		pts.push(x, y0 + amp * k * Math.sin(((x - x0) / len) * TAU - phase * TAU));
	}
	return smooth(pts);
}

function bacillus(d: Draw, e: MicrobeEntity) {
	const fl = d.part('flagellum');
	if (fl)
		d.path(fl, wave(BX + 147, BX + 252, 0, 13, 48, e.phase), { tone: 'ink', fill: 0, sw: 2.2 });
	const cy = d.part('cytoplasm');
	if (cy) d.path(cy, rod(7), { tone: 'teal', fill: 0.1, stroke: 'none' });
	const dna = d.part('dna');
	if (dna)
		d.path(
			dna,
			blob(
				[-110, -6, -80, -26, -50, -4, -20, -26, 10, -6, -14, 20, -44, 6, -74, 26, -104, 16],
				0.9
			),
			{ tone: 'unknown', fill: 0, sw: 2.2 }
		);
	const pl = d.part('plasmids');
	if (pl) {
		d.circle(pl, 40, 14, 10, { tone: 'unknown', fill: 0, sw: 2 });
		d.circle(pl, -140, 16, 8, { tone: 'unknown', fill: 0, sw: 2 });
	}
	const ri = d.part('ribosomes');
	if (ri)
		for (const [x, y] of [
			[-160, -8],
			[-128, -22],
			[-30, 26],
			[12, 26],
			[30, -22],
			[60, -10],
			[-6, 4],
			[-150, 22],
			[70, 18]
		])
			d.circle(ri, x!, y!, 2.4, { tone: 'ink', fill: 1, stroke: 'none' });
	const me = d.part('membrane');
	if (me) d.path(me, rod(7), { tone: 'given', fill: 0, sw: 2 });
	const pi = d.part('pili');
	if (pi)
		for (let i = 0; i < 5; i++) {
			const x = BX - 110 + i * 50;
			d.line(pi, x, -42, x - 4, -56, { tone: 'muted', sw: 1.6 });
			d.line(pi, x + 25, 42, x + 21, 56, { tone: 'muted', sw: 1.6 });
		}
	const wa = d.part('wall');
	if (wa) d.path(wa, rod(0), { tone: 'muted', fill: 0, sw: 4 });
}

function coccus(d: Draw) {
	const cell = (p: SVGElement, x: number, y: number, r: number) => {
		d.circle(p, x, y, r, { tone: 'teal', fill: 0.14, stroke: 'none' });
		d.circle(p, x, y, r, { tone: 'muted', fill: 0, sw: 3 });
	};
	const cl = d.part('cluster');
	if (cl) {
		cell(cl, -110, 0, 24);
		for (let i = 0; i < 6; i++) {
			const a = (i / 6) * TAU + 0.3;
			cell(cl, -110 + 47 * Math.cos(a), 47 * Math.sin(a), 23);
		}
	}
	const ch = d.part('chain');
	if (ch) for (let i = 0; i < 5; i++) cell(ch, i * 45, 10 * Math.sin(i * 1.3), 22);
}

function spirillum(d: Draw, e: MicrobeEntity) {
	const pts: number[] = [];
	for (let x = -140; x <= 140; x += 5) pts.push(x, 26 * Math.sin(((x + 140) / 112) * TAU));
	const ce = d.part('cell');
	if (ce) tube(ce, smooth(pts), 'teal', 18, 0.22);
	const fl = d.part('flagella');
	if (fl)
		for (const side of [-1, 1])
			for (const deg of [-28, 0, 28]) {
				const a = (deg * Math.PI) / 180;
				const [ux, uy] = [side * Math.cos(a), Math.sin(a)];
				const w: number[] = [];
				for (let k = 0; k <= 10; k++) {
					const wob = 4 * Math.sin(k * 0.9 - e.phase * TAU) * Math.min(1, k / 3);
					w.push(side * 144 + ux * k * 4.4 - uy * wob, uy * k * 4.4 + ux * wob * side);
				}
				d.path(fl, smooth(w), { tone: 'ink', fill: 0, sw: 1.6 });
			}
}

// ── virus ─────────────────────────────────────────────────────────────

function virus(d: Draw, e: MicrobeEntity) {
	const sp = d.part('spikes');
	if (sp)
		for (let i = 0; i < 14; i++) {
			const a = (i / 14) * TAU + 0.11 + Math.sin(e.phase * TAU) * 0.02;
			const [c, s] = [Math.cos(a), Math.sin(a)];
			d.line(sp, 78 * c, 78 * s, 96 * c, 96 * s, { tone: 'error', sw: 3 });
			d.circle(sp, 100 * c, 100 * s, 7, { tone: 'error', fill: 0.45, sw: 1.8 });
		}
	const en = d.part('envelope');
	if (en) {
		d.circle(en, 0, 0, 80, { tone: 'given', fill: 0.12, stroke: 'none' });
		d.circle(en, 0, 0, 80, { tone: 'given', fill: 0, sw: 4 });
	}
	const hex = Array.from({ length: 6 }, (_, i) => {
		const a = (i / 6) * TAU;
		return `${55 * Math.cos(a)} ${55 * Math.sin(a)}`;
	});
	const ca = d.part('capsid');
	if (ca) d.path(ca, `M ${hex.join(' L ')} Z`, { tone: 'muted', fill: 0.18, sw: 3 });
	const ge = d.part('genetic');
	if (ge)
		d.path(
			ge,
			smooth([
				-34, -12, -18, -28, 0, -10, 16, -28, 30, -8, 14, 10, 30, 26, 6, 30, -12, 12, -30, 24
			]),
			{
				tone: 'unknown',
				fill: 0,
				sw: 2.6
			}
		);
}

// ── fungi ─────────────────────────────────────────────────────────────

const STALKS: [number, number][] = [
	[-100, -40],
	[0, -68],
	[100, -30]
];

function fungus(d: Draw, e: MicrobeEntity) {
	const hy = d.part('hyphae');
	if (hy) {
		d.path(hy, smooth([-180, 74, -120, 66, -60, 76, 0, 68, 60, 76, 120, 66, 180, 74]), {
			tone: 'muted',
			fill: 0,
			sw: 3
		});
		for (const [x, up] of [
			[-150, 1],
			[-75, -1],
			[-30, 1],
			[45, 1],
			[80, -1],
			[150, 1]
		])
			d.path(hy, `M ${x} 72 q ${up! * 10} ${14} ${up! * 4} ${26} M ${x! + 3} 86 l 12 8`, {
				tone: 'muted',
				fill: 0,
				sw: 1.8
			});
	}
	const sg = d.part('sporangium');
	if (sg)
		for (const [x, top] of STALKS) {
			d.path(sg, `M ${x} 70 Q ${x + 6} ${(70 + top) / 2} ${x} ${top + 24}`, {
				tone: 'muted',
				fill: 0,
				sw: 3
			});
			d.circle(sg, x, top, 26, { tone: 'given', fill: 0.2, sw: 2.4 });
		}
	const sp = d.part('spores');
	if (sp) {
		const r = rand(11);
		for (const [x, top] of STALKS)
			for (let i = 0; i < 9; i++) {
				const a = r() * TAU;
				const rr = 6 + r() * 13;
				d.circle(sp, x + rr * Math.cos(a), top + rr * Math.sin(a), 2.8, {
					tone: 'ink',
					fill: 0.85,
					stroke: 'none'
				});
			}
		// Released spores drift up and away from the right-hand sporangium.
		for (let i = 0; i < 4; i++) {
			const f = (i * 0.27 + e.phase * 0.5) % 1;
			d.circle(sp, 128 + f * 40 + i * 6, -48 - f * 50 - i * 4, 3, {
				tone: 'ink',
				fill: 0.85,
				stroke: 'none'
			});
		}
	}
}

function yeast(d: Draw, e: MicrobeEntity) {
	const grow = 0.85 + 0.15 * Math.sin(e.phase * TAU);
	const bu = d.part('bud');
	if (bu) {
		d.ellipse(bu, 62, -44, 32 * grow, 26 * grow, { tone: 'teal', fill: 0.12, sw: 3 }, -35);
		d.circle(bu, 66, -46, 7, { tone: 'unknown', fill: 0.35, sw: 1.4 });
	}
	const wa = d.part('wall');
	if (wa) d.ellipse(wa, -20, 10, 76, 58, { tone: 'teal', fill: 0.12, sw: 3 });
	const va = d.part('vacuole');
	if (va) d.circle(va, 0, -2, 24, { tone: 'blue', fill: 0.2, sw: 1.8 });
	const nu = d.part('nucleus');
	if (nu) d.circle(nu, -50, 18, 16, { tone: 'unknown', fill: 0.35, sw: 1.8 });
}

// ── protists ──────────────────────────────────────────────────────────

const LOBES: [number, number][] = [
	[0.17, 0.55],
	[2.95, 0.6],
	[4.45, 0.45]
];

function amoebaRadius(t: number, phase: number) {
	const rx = 100;
	const ry = 70;
	let r = (rx * ry) / Math.hypot(ry * Math.cos(t), rx * Math.sin(t));
	LOBES.forEach(([a, amp], k) => {
		let dt = Math.abs(t - a) % TAU;
		if (dt > Math.PI) dt = TAU - dt;
		r *= 1 + amp * (0.8 + 0.2 * Math.sin(phase * TAU + k * 2)) * Math.exp(-((dt / 0.32) ** 2));
	});
	return r;
}

const amoebaPoint = (t: number, phase: number, k = 1): XY => {
	const r = amoebaRadius(t, phase) * k;
	return [r * Math.cos(t), r * Math.sin(t)];
};

function amoeba(d: Draw, e: MicrobeEntity) {
	const pts: number[] = [];
	for (let i = 0; i < 36; i++) pts.push(...amoebaPoint((i / 36) * TAU, e.phase));
	const outline = blob(pts);
	const cy = d.part('cytoplasm');
	if (cy) d.path(cy, outline, { tone: 'teal', fill: 0.12, stroke: 'none' });
	const ps = d.part('pseudopodia');
	if (ps)
		for (const [a] of LOBES) {
			const p0 = amoebaPoint(a, e.phase, 0.45);
			const p1 = amoebaPoint(a, e.phase, 0.82);
			d.arrow(ps, [p0[0], p0[1], p1[0], p1[1]], 'teal', { sw: 1.8 });
		}
	const fo = d.part('food');
	if (fo)
		for (const [x, y] of [
			[-52, -26],
			[24, 34]
		]) {
			d.circle(fo, x!, y!, 11, { tone: 'given', fill: 0.3, sw: 1.6 });
			d.circle(fo, x!, y!, 4, { tone: 'given', fill: 0.9, stroke: 'none' });
		}
	const co = d.part('contractile');
	if (co)
		d.circle(co, 44, -26, 11 + 4 * Math.sin(e.phase * TAU), { tone: 'blue', fill: 0.25, sw: 1.8 });
	const nu = d.part('nucleus');
	if (nu) d.circle(nu, -12, 6, 20, { tone: 'unknown', fill: 0.35, sw: 2 });
	const me = d.part('membrane');
	if (me) d.path(me, outline, { tone: 'given', fill: 0, sw: 2.6 });
}

function slipper(t: number): XY {
	const x = 150 * Math.cos(t);
	let y = 55 * Math.sin(t) * (1 - 0.18 * Math.cos(t));
	if (y > 0) y -= 18 * Math.exp(-(((x - 25) / 32) ** 2));
	return [x, y];
}

function paramecium(d: Draw, e: MicrobeEntity) {
	const n = 72;
	const pts: XY[] = Array.from({ length: n }, (_, i) => slipper((i / n) * TAU));
	const outline = `M ${pts.map((p) => p.join(' ')).join(' L ')} Z`;
	const ci = d.part('cilia');
	if (ci)
		pts.forEach(([x, y], i) => {
			if (i % 2) return;
			const [px, py] = pts[(i + 1) % n]!;
			const [qx, qy] = pts[(i - 1 + n) % n]!;
			const tx = px - qx;
			const ty = py - qy;
			const L = Math.hypot(tx, ty) || 1;
			// Outward normal, tilted back and forth with the phase.
			const nx = ty / L;
			const ny = -tx / L;
			const tilt = 0.5 * Math.sin(e.phase * TAU - i * 0.35);
			const ox = nx * Math.cos(tilt) - ny * Math.sin(tilt);
			const oy = nx * Math.sin(tilt) + ny * Math.cos(tilt);
			d.line(ci, x, y, x + ox * 11, y + oy * 11, { tone: 'muted', sw: 1.4 });
		});
	const pe = d.part('pellicle');
	if (pe) {
		d.path(pe, outline, { tone: 'teal', fill: 0.12, stroke: 'none' });
		d.path(pe, outline, { tone: 'teal', fill: 0, sw: 2.4 });
	}
	const gr = d.part('groove');
	if (gr) d.path(gr, 'M -20 30 Q 20 36 34 30 Q 44 22 36 14', { tone: 'ink', fill: 0, sw: 1.8 });
	const fo = d.part('food');
	if (fo)
		for (const [x, y] of [
			[-52, 18],
			[-78, -14],
			[60, 6],
			[-30, -30]
		])
			d.circle(fo, x!, y!, 7, { tone: 'given', fill: 0.4, sw: 1.4 });
	const ma = d.part('macronucleus');
	if (ma) d.ellipse(ma, -8, -6, 30, 17, { tone: 'unknown', fill: 0.35, sw: 2 }, -8);
	const mi = d.part('micronucleus');
	if (mi) d.circle(mi, 26, -16, 7, { tone: 'unknown', fill: 0.65, sw: 1.4 });
	const co = d.part('contractile');
	if (co)
		for (const cx of [-104, 104]) {
			const r = 9 + 3 * Math.sin(e.phase * TAU + (cx > 0 ? Math.PI : 0));
			for (let k = 0; k < 6; k++) {
				const a = (k / 6) * TAU;
				d.line(
					co,
					cx + (r + 2) * Math.cos(a),
					-6 + (r + 2) * Math.sin(a),
					cx + (r + 12) * Math.cos(a),
					-6 + (r + 12) * Math.sin(a),
					{
						tone: 'blue',
						sw: 1.8
					}
				);
			}
			d.circle(co, cx, -6, r, { tone: 'blue', fill: 0.3, sw: 1.8 });
		}
}

// ── definition ────────────────────────────────────────────────────────

function extent(e: MicrobeEntity): Box {
	switch (e.kind) {
		case 'bacillus':
			return { x0: -200, y0: -58, x1: 206, y1: 58 };
		case 'coccus':
			return { x0: -182, y0: -70, x1: 204, y1: 70 };
		case 'spirillum':
			return { x0: -200, y0: -50, x1: 200, y1: 50 };
		case 'virus':
			return { x0: -108, y0: -108, x1: 108, y1: 108 };
		case 'fungus':
			return { x0: -184, y0: -150, x1: 184, y1: 100 };
		case 'yeast':
			return { x0: -98, y0: -78, x1: 98, y1: 70 };
		case 'amoeba': {
			const b: Box = { x0: 0, y0: 0, x1: 0, y1: 0 };
			for (let i = 0; i < 72; i++) {
				const [x, y] = amoebaPoint((i / 72) * TAU, e.phase);
				b.x0 = Math.min(b.x0, x - 4);
				b.y0 = Math.min(b.y0, y - 4);
				b.x1 = Math.max(b.x1, x + 4);
				b.y1 = Math.max(b.y1, y + 4);
			}
			return b;
		}
		default:
			return { x0: -166, y0: -70, x1: 166, y1: 70 };
	}
}

function callouts(e: MicrobeEntity): Callout[] {
	switch (e.kind) {
		case 'bacillus':
			return [
				C('wall', 'cell wall', [-160, -42], [-170, -100]),
				C('dna', 'DNA loop', [-50, -18], [-50, -100]),
				C('cytoplasm', 'cytoplasm', [20, -26], [60, -100]),
				C('flagellum', 'flagellum', [175, -8], [175, -100]),
				C('plasmids', 'plasmid', [-140, 24], [-180, 100]),
				C('membrane', 'cell membrane', [-60, 35], [-60, 100]),
				C('ribosomes', 'ribosomes', [70, 18], [60, 100]),
				C('pili', 'pilus', [75, 52], [150, 100])
			];
		case 'coccus':
			return [
				C('cluster', 'clusters (staphylococci)', [-110, -70], [-110, -104]),
				C('chain', 'chains (streptococci)', [90, -22], [90, -104])
			];
		case 'spirillum':
			return [
				C('cell', 'spiral cell', [-84, -26], [-84, -90]),
				C('flagella', 'flagella', [170, 8], [170, -90])
			];
		case 'virus':
			return [
				C('envelope', 'envelope', [-68, -42], [-170, -70]),
				C('genetic', 'genetic material', [-30, 24], [-170, 70]),
				C('spikes', 'spike proteins', [80, -55], [170, -90]),
				C('capsid', 'capsid (protein coat)', [52, 16], [170, 40])
			];
		case 'fungus':
			return [
				C('sporangium', 'sporangium', [-122, -54], [-190, -100]),
				C('spores', 'spores', [-2, -68], [40, -130]),
				C('hyphae', 'hyphae', [-120, 66], [-120, 130])
			];
		case 'yeast':
			return [
				C('wall', 'cell wall', [-94, -4], [-160, -50]),
				C('nucleus', 'nucleus', [-50, 18], [-160, 50]),
				C('vacuole', 'vacuole', [16, 14], [150, 40]),
				C('bud', 'bud', [78, -60], [150, -80])
			];
		case 'amoeba': {
			const tip = amoebaPoint(LOBES[1]![0], e.phase, 0.92);
			const edge = amoebaPoint(2.2, e.phase);
			return [
				C('pseudopodia', 'pseudopodium', tip, [-220, -70]),
				C('membrane', 'cell membrane', edge, [-220, 80]),
				C('nucleus', 'nucleus', [-12, 18], [-20, 130]),
				C('contractile', 'contractile vacuole', [50, -36], [160, -110]),
				C('cytoplasm', 'cytoplasm', [80, 10], [200, 40]),
				C('food', 'food vacuole', [26, 44], [160, 110])
			];
		}
		default:
			return [
				C('cilia', 'cilia', [-120, -50], [-120, -110]),
				C('macronucleus', 'macronucleus', [-10, -20], [-10, -110]),
				C('micronucleus', 'micronucleus', [26, -16], [90, -110]),
				C('contractile', 'contractile vacuole', [-104, 4], [-130, 110]),
				C('groove', 'oral groove', [30, 32], [30, 110]),
				C('food', 'food vacuole', [60, 12], [150, 110])
			];
	}
}

export const microbeDef = defineBio(microbeSchema, {
	extent,
	draw: (d, e) => {
		if (e.kind === 'bacillus') bacillus(d, e);
		else if (e.kind === 'coccus') coccus(d);
		else if (e.kind === 'spirillum') spirillum(d, e);
		else if (e.kind === 'virus') virus(d, e);
		else if (e.kind === 'fungus') fungus(d, e);
		else if (e.kind === 'yeast') yeast(d, e);
		else if (e.kind === 'amoeba') amoeba(d, e);
		else paramecium(d, e);
	},
	callouts,
	captionY: (e) => extent(e).y1 + 26
});

/** A microorganism (about 400 × 150; virus and yeast about 200 across). */
export const microbe = (
	x: number,
	y: number,
	kind: MicrobeEntity['kind'] = 'bacillus',
	o: Opts<typeof microbeSchema> = {}
): MicrobeEntity => microbeDef.make({ x, y, kind, ...o });
