import type { Entity, Tone } from '@dfs/engine';
import { z } from 'zod';
import {
	base,
	clamp,
	defineBio,
	toneSchema,
	type BioDef,
	type Callout,
	type Draw,
	type Opts
} from '../draw';
import { tube } from './organisms-util';

/*
 * Membranes and transport, chromosomes, cell division, DNA, mRNA and
 * Punnett squares.
 */

const ease = (t: number) => {
	const u = clamp(t);
	return u * u * (3 - 2 * u);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// ── membrane ─────────────────────────────────────────────────────────

export const membraneSchema = z.object({
	type: z.literal('membrane'),
	...base,
	/** Width of the stretch of membrane (local units). */
	w: z.number().default(400),
	/** Transport shown: particles cross from the top (outside) to the bottom (inside). */
	mode: z.enum(['none', 'diffusion', 'osmosis', 'active']).default('none'),
	/** Proteins in the bilayer, spaced along it. */
	proteins: z.array(z.enum(['channel', 'carrier', 'pump'])).default([]),
	/** 0 → 1 moves the crossing particles across (tween it). */
	phase: z.number().default(0),
	/** Write "outside" / "inside" beside the membrane. */
	sides: z.boolean().default(true)
});
export type MembraneEntity = z.output<typeof membraneSchema>;
export const MEMBRANE_PARTS = [
	'bilayer',
	'heads',
	'tails',
	'channel',
	'carrier',
	'pump',
	'particles',
	'water',
	'solute',
	'sides'
] as const;

const HEAD_Y = 38;
const HEAD_R = 7;

/** x of each protein along the membrane. */
const proteinXs = (e: MembraneEntity) =>
	e.proteins.map((_, i) => -e.w / 2 + ((i + 1) * e.w) / (e.proteins.length + 1));

interface Particle {
	x0: number;
	y0: number;
	x1: number;
	y1: number;
	/** Crosses at this x. */
	via: number;
	/** Delay 0–1 before it starts. */
	delay: number;
	kind: 'particles' | 'water' | 'solute';
}

function membraneParticles(e: MembraneEntity): Particle[] {
	if (e.mode === 'none') return [];
	const half = e.w / 2 - 20;
	const xs = proteinXs(e);
	const viaKind = (k: string) => xs[e.proteins.indexOf(k as never)];
	const out: Particle[] = [];
	const top = (i: number, n: number) => -half + ((i + 0.5) * 2 * half) / n;
	const rowY = (i: number, side: -1 | 1) => side * (78 + (i % 2) * 22);
	const still = (n: number, side: -1 | 1, kind: Particle['kind'], shift = 0) => {
		for (let i = 0; i < n; i++) {
			const x = top(i, n) + shift;
			const y = rowY(i, side);
			out.push({ x0: x, y0: y, x1: x, y1: y, via: x, delay: 0, kind });
		}
	};
	const cross = (xs0: number[], kind: Particle['kind'], via: (x: number) => number) =>
		xs0.forEach((x, i) =>
			out.push({
				x0: x,
				y0: -(78 + (i % 2) * 22),
				x1: x + 16,
				y1: 78 + ((i + 1) % 2) * 22,
				via: via(x),
				delay: i / Math.max(1, xs0.length),
				kind
			})
		);
	if (e.mode === 'diffusion') {
		// Many outside, few inside; some cross until it evens out.
		still(5, -1, 'particles', 10);
		still(3, 1, 'particles', -12);
		const ch = viaKind('channel');
		cross([-half * 0.7, -half * 0.25, half * 0.2, half * 0.65], 'particles', (x) => ch ?? x);
	} else if (e.mode === 'osmosis') {
		// Dilute outside (much water), concentrated inside (much sugar). Sugar cannot cross.
		still(6, -1, 'water', 4);
		still(2, -1, 'solute', 40);
		still(3, 1, 'water', 30);
		still(4, 1, 'solute', 22);
		const ch = viaKind('channel');
		cross([-half * 0.6, -half * 0.1, half * 0.45], 'water', (x) => ch ?? x);
	} else {
		// Few outside, many inside: carried in against the gradient through a pump.
		still(2, -1, 'particles', 60);
		still(7, 1, 'particles', 16);
		const pump = viaKind('pump') ?? viaKind('carrier') ?? 0;
		cross([pump - 70, pump + 60], 'particles', () => pump);
		// Both end up left of the pump, clear of the ATP.
		out[out.length - 2]!.x1 = pump - 58;
		out[out.length - 1]!.x1 = pump - 96;
	}
	return out;
}

/** Where a crossing particle is at phase p. */
function particleAt(q: Particle, phase: number): [number, number] {
	const t = ease((phase - q.delay * 0.5) / 0.5);
	if (q.x0 === q.x1 && q.y0 === q.y1) return [q.x0, q.y0];
	// Down to the membrane at `via`, through it, then out to the destination.
	if (t < 0.4) {
		const u = t / 0.4;
		return [mix(q.x0, q.via, u), mix(q.y0, -HEAD_Y - 14, u)];
	}
	if (t < 0.6) return [q.via, mix(-HEAD_Y - 14, HEAD_Y + 14, (t - 0.4) / 0.2)];
	const u = (t - 0.6) / 0.4;
	return [mix(q.via, q.x1, u), mix(HEAD_Y + 14, q.y1, u)];
}

function drawProtein(d: Draw, p: SVGElement, kind: string, x: number, phase: number) {
	const st = { tone: 'teal' as Tone, fill: 0.35, sw: 2 };
	if (kind === 'channel') {
		// Two halves with a water-filled pore between them.
		d.path(p, `M ${x - 30} -50 Q ${x - 36} 0 ${x - 30} 50 L ${x - 9} 50 L ${x - 9} -50 Z`, st);
		d.path(p, `M ${x + 30} -50 Q ${x + 36} 0 ${x + 30} 50 L ${x + 9} 50 L ${x + 9} -50 Z`, st);
	} else {
		// A carrier opens to the outside, then (phase) to the inside.
		const k = kind === 'pump' ? ease((phase - 0.2) / 0.4) : ease(phase);
		const topGap = mix(10, 0, k);
		const botGap = mix(0, 10, k);
		d.path(
			p,
			`M ${x - 34} -48 Q ${x - 42} 0 ${x - 34} 48 L ${x - 2 - botGap} 48 L ${x - 2} 0 L ${x - 2 - topGap} -48 Z`,
			st
		);
		d.path(
			p,
			`M ${x + 34} -48 Q ${x + 42} 0 ${x + 34} 48 L ${x + 2 + botGap} 48 L ${x + 2} 0 L ${x + 2 + topGap} -48 Z`,
			st
		);
		if (kind === 'pump') {
			d.circle(p, x + 46, 70, 14, { tone: 'accent', fill: 0.3, sw: 1.6 });
			d.text(x + 46, 70, 'ATP', { size: 10, strong: true });
		}
	}
}

export const membraneDef = defineBio(membraneSchema, {
	extent: (e) => ({ x0: -e.w / 2 - 6, y0: -112, x1: e.w / 2 + 6, y1: 112 }),
	draw: (d, e) => {
		const xs = proteinXs(e);
		const half = e.w / 2;
		const bi = d.part('bilayer');
		if (bi) {
			const tails = d.part('tails', bi);
			const heads = d.part('heads', bi);
			for (let x = -half + 8; x <= half - 8; x += 17) {
				if (xs.some((px) => Math.abs(px - x) < 40)) continue;
				for (const side of [-1, 1]) {
					if (tails)
						for (const dx of [-3, 3])
							d.path(
								tails,
								`M ${x + dx} ${side * (HEAD_Y - HEAD_R)} q ${dx} ${-side * 10} 0 ${-side * 15} t 0 ${-side * 12}`,
								{ tone: 'given', fill: 0, sw: 1.6 }
							);
					if (heads)
						d.circle(heads, x, side * HEAD_Y, HEAD_R, { tone: 'given', fill: 0.55, sw: 1.4 });
				}
			}
		}
		e.proteins.forEach((kind, i) => {
			const p = d.part(kind);
			if (p) drawProtein(d, p, kind, xs[i]!, e.phase);
		});
		const groups: Record<string, SVGGElement | null> = {};
		for (const q of membraneParticles(e)) {
			if (!(q.kind in groups)) groups[q.kind] = d.part(q.kind);
			const g = groups[q.kind];
			if (!g) continue;
			const [px, py] = particleAt(q, e.phase);
			if (q.kind === 'water') d.circle(g, px, py, 5, { tone: 'blue', fill: 0.6, sw: 1.4 });
			else if (q.kind === 'solute') d.circle(g, px, py, 11, { tone: 'given', fill: 0.45, sw: 1.6 });
			else d.circle(g, px, py, 6, { tone: 'accent', fill: 0.6, sw: 1.4 });
		}
		if (e.sides) {
			const sp = d.part('sides');
			if (sp) {
				d.text(-half, -104, e.names?.outside ?? 'outside the cell', {
					anchor: 'start',
					tone: 'muted',
					size: 13
				});
				d.text(-half, 104, e.names?.inside ?? 'inside the cell', {
					anchor: 'start',
					tone: 'muted',
					size: 13
				});
			}
		}
	},
	callouts: (e) => {
		const xs = proteinXs(e);
		const half = e.w / 2;
		// Labels sit to the right of the membrane.
		const right = half + 24;
		const firstFree = (() => {
			for (let x = half - 8; x > -half; x -= 17)
				if (!xs.some((px) => Math.abs(px - x) < 40)) return x;
			return 0;
		})();
		const out: Callout[] = [
			{ id: 'heads', text: 'phosphate head', to: [firstFree, -HEAD_Y], at: [right, -48] },
			{ id: 'tails', text: 'fatty acid tails', to: [firstFree, -16], at: [right, -14] },
			{ id: 'bilayer', text: 'phospholipid bilayer', to: [firstFree, HEAD_Y], at: [right, 20] }
		];
		const kinds: [Particle['kind'], string][] = [
			['particles', 'molecule'],
			['water', 'water molecule'],
			['solute', 'sugar molecule']
		];
		let row = 62;
		for (const [kind, text] of kinds) {
			const ps = membraneParticles(e).filter((q) => q.kind === kind && q.x0 === q.x1 && q.y0 > 0);
			const q = ps.reduce<Particle | undefined>((a, b) => (!a || b.x0 > a.x0 ? b : a), undefined);
			if (!q) continue;
			out.push({ id: kind, text, to: [q.x0 + 6, q.y0], at: [right, row] });
			row += 32;
		}
		const names = {
			channel: 'channel protein',
			carrier: 'carrier protein',
			pump: 'pump (active transport)'
		};
		e.proteins.forEach((k, i) => {
			if (out.some((c) => c.id === k)) return;
			out.push({ id: k, text: names[k], to: [xs[i]! - 34, 40], at: [xs[i]! - 34, 150 - 2] });
		});
		return out;
	}
});

/** A stretch of membrane centred on (x, y), with optional proteins and moving particles. */
export const membrane = (
	x: number,
	y: number,
	mode: MembraneEntity['mode'] = 'none',
	o: Opts<typeof membraneSchema> = {}
): MembraneEntity => membraneDef.make({ x, y, mode, ...o });

// ── chromosome ───────────────────────────────────────────────────────

const geneSchema = z.object({
	/** Position along the chromosome, 0 (top) to 1 (bottom). */
	at: z.number(),
	/** Allele, e.g. "A" or "b". */
	text: z.string(),
	tone: toneSchema.optional()
});

export const chromosomeSchema = z.object({
	type: z.literal('chromosome'),
	...base,
	/** One chromatid, a duplicated X, a homologous pair, or a pair of duplicated X's. */
	form: z.enum(['single', 'duplicated', 'pair', 'duplicatedPair']).default('duplicated'),
	/** Length of a chromatid (local units). */
	h: z.number().default(140),
	/** Centromere position, 0 (top) to 1 (bottom). */
	centromere: z.number().default(0.38),
	/** Tone of the (first) chromosome; the second of a pair uses `tone2`. */
	tone: toneSchema.default('error'),
	tone2: toneSchema.default('blue'),
	/** Draw light bands across the chromatids. */
	bands: z.boolean().default(true),
	/** Gene loci (alleles) marked on the first chromosome. */
	genes: z.array(geneSchema).default([]),
	/** Alleles on the second chromosome of a pair, same loci order as `genes`. */
	genes2: z.array(z.string()).default([]),
	/** 0 → 1 pulls sister chromatids apart (duplicated forms). */
	split: z.number().default(0)
});
export type ChromosomeEntity = z.output<typeof chromosomeSchema>;
export const CHROMOSOME_PARTS = ['chromatid', 'centromere', 'genes', 'pair'] as const;

/** A chromatid as a path: straight, or a V when `bend` > 0 (arms trailing behind the centromere). */
function chromatidPath(
	cx: number,
	cy: number,
	h: number,
	cen: number,
	bow: number,
	bend: number,
	dir: 1 | -1
) {
	const top = -h * cen;
	const bot = h * (1 - cen);
	// `bow` bends the arms outward like an X; `bend` folds them back like a V.
	const tx = cx + dir * bow - dir * bend * Math.abs(top) * 0.7;
	const bx = cx + dir * bow - dir * bend * bot * 0.7;
	return `M ${tx} ${cy + top * (1 - bend * 0.3)} Q ${cx} ${cy + top * 0.35} ${cx} ${cy} Q ${cx} ${cy + bot * 0.35} ${bx} ${cy + bot * (1 - bend * 0.3)}`;
}

const CHROMATID_W = 15;

function drawChromatid(
	d: Draw,
	p: SVGElement,
	path: string,
	tone: Tone,
	w = CHROMATID_W,
	alpha = 0.45
) {
	tube(p, path, tone, w, alpha);
}

export const chromosomeDef = defineBio(chromosomeSchema, {
	extent: (e) => {
		const pair = e.form === 'pair' || e.form === 'duplicatedPair';
		const dup = e.form === 'duplicated' || e.form === 'duplicatedPair';
		const wid = (dup ? 30 + e.split * 60 : 12) + (pair ? 40 + (dup ? 30 : 0) : 0);
		return {
			x0: -wid - 10,
			y0: -e.h * e.centromere - 12,
			x1: wid + 10,
			y1: e.h * (1 - e.centromere) + 12
		};
	},
	draw: (d, e) => {
		const pair = e.form === 'pair' || e.form === 'duplicatedPair';
		const dup = e.form === 'duplicated' || e.form === 'duplicatedPair';
		const centres = pair ? [-(dup ? 50 : 30), dup ? 50 : 30] : [0];
		const tones = [e.tone, e.tone2];
		const s = clamp(e.split);
		const ch = d.part('chromatid');
		const cen = d.part('centromere');
		centres.forEach((cx, k) => {
			const tone = tones[k]!;
			const sisters: [number, 1 | -1][] = dup
				? [
						[cx - 7 - s * 30, -1],
						[cx + 7 + s * 30, 1]
					]
				: [[cx, 1]];
			for (const [sx, dir] of sisters) {
				const path = chromatidPath(
					sx,
					0,
					e.h,
					e.centromere,
					dup ? 8 * (1 - s) : 0,
					dup ? s * 0.5 : 0,
					dir
				);
				if (ch) {
					drawChromatid(d, ch, path, tone);
					if (e.bands)
						for (const f of [0.12, 0.27, 0.58, 0.74, 0.88]) {
							const y = -e.h * e.centromere + e.h * f;
							const bx = sx + (dup ? dir * 8 * (1 - s) * Math.abs(y / (e.h * 0.6)) : 0);
							d.line(ch, bx - 6, y, bx + 6, y, { tone, sw: 2.2, opacity: 0.55, cap: 'butt' });
						}
				}
				if (cen)
					d.circle(cen, sx, 0, dup && s < 0.05 ? 0 : 4.5, { tone: 'ink', fill: 1, stroke: 'none' });
			}
			if (cen && dup && s < 0.05)
				d.ellipse(cen, cx, 0, 12, 5, { tone: 'ink', fill: 1, stroke: 'none' });
			// Gene loci: a band across the chromatid(s) and the allele letter beside it.
			const gp = d.part('genes');
			if (gp) {
				const letters = k === 0 ? e.genes.map((g) => g.text) : e.genes2;
				e.genes.forEach((g, i) => {
					const text = letters[i];
					if (!text) return;
					const y = -e.h * e.centromere + e.h * clamp(g.at, 0.04, 0.96);
					const x0 = sisters[0]![0] - 9;
					const x1 = sisters[sisters.length - 1]![0] + 9;
					d.rect(gp, x0, y - 3, x1 - x0, 6, 2, {
						tone: g.tone ?? 'ink',
						fill: 0.85,
						stroke: 'none'
					});
					const side = pair ? (k === 0 ? -1 : 1) : 1;
					d.text(side < 0 ? x0 - 8 : x1 + 8, y, text, {
						strong: true,
						size: 16,
						anchor: side < 0 ? 'end' : 'start',
						tone: g.tone
					});
				});
			}
		});
		if (pair) {
			const bp = d.part('pair');
			if (bp) {
				const y = e.h * (1 - e.centromere) + 8;
				d.path(bp, `M ${centres[0]} ${y} q 0 6 6 6 L ${centres[1]! - 6} ${y + 6} q 6 0 6 -6`, {
					tone: 'muted',
					fill: 0,
					sw: 1.4
				});
			}
		}
	},
	callouts: (e) => {
		const pair = e.form === 'pair' || e.form === 'duplicatedPair';
		const dup = e.form === 'duplicated' || e.form === 'duplicatedPair';
		const top = -e.h * e.centromere;
		const bot = e.h * (1 - e.centromere);
		const cx = pair ? (dup ? -50 : -30) : 0;
		const out: Callout[] = [
			{
				id: 'chromatid',
				text: dup ? 'chromatid' : 'chromosome',
				to: [cx - (dup ? 9 : 0) - 7, top * 0.6],
				at: [-150, top * 0.6]
			},
			{ id: 'centromere', text: 'centromere', to: [cx - (dup ? 12 : 0) - 2, 0], at: [-150, 0] }
		];
		if (pair)
			out.push({
				id: 'pair',
				text: 'homologous pair',
				to: [0, bot + 14],
				at: [0, bot + 40]
			});
		return out;
	},
	captionY: (e) =>
		e.h * (1 - e.centromere) + (e.form === 'pair' || e.form === 'duplicatedPair' ? 70 : 34)
});

/** A chromosome centred on its centromere at (x, y): single, duplicated (X), or a homologous pair. */
export const chromosome = (
	x: number,
	y: number,
	form: ChromosomeEntity['form'] = 'duplicated',
	o: Opts<typeof chromosomeSchema> = {}
): ChromosomeEntity => chromosomeDef.make({ x, y, form, ...o });

// ── cellDivision ─────────────────────────────────────────────────────

export const DIVISION_STAGES = [
	'interphase',
	'prophase',
	'metaphase',
	'anaphase',
	'telophase',
	'cytokinesis'
] as const;

export const cellDivisionSchema = z.object({
	type: z.literal('cellDivision'),
	...base,
	process: z.enum(['mitosis', 'meiosis1', 'meiosis2']).default('mitosis'),
	stage: z.enum(DIVISION_STAGES).default('metaphase'),
	/**
	 * Continuous stage 0 (interphase) … 5 (cytokinesis); overrides `stage`.
	 * Tween it to watch the chromosomes move.
	 */
	t: z.number().optional(),
	/** Homologous pairs (1–3): the cell is 2n = 2 × pairs (meiosis II starts with n). */
	pairs: z.number().default(2),
	/** Tones for chromosomes from the mother and the father. */
	tones: z.tuple([toneSchema, toneSchema]).default(['error', 'blue']),
	/** Meiosis I: swap the ends of the inner chromatids of each pair (crossing over). */
	crossover: z.boolean().default(false),
	/** Write the stage name above the cell. */
	title: z.boolean().default(true)
});
export type CellDivisionEntity = z.output<typeof cellDivisionSchema>;
export const DIVISION_PARTS = [
	'membrane',
	'nucleus',
	'chromosomes',
	'spindle',
	'centrioles',
	'equator',
	'title'
] as const;

const LENS = [46, 30, 38];

interface Chrom {
	/** Pair and parent (0 mother, 1 father). */
	p: number;
	h: number;
	len: number;
}

/** Stage value 0–5. */
export const divisionT = (e: Pick<CellDivisionEntity, 't' | 'stage'>) =>
	clamp(e.t ?? DIVISION_STAGES.indexOf(e.stage), 0, 5);

function chromList(e: CellDivisionEntity): Chrom[] {
	const n = Math.max(1, Math.min(3, Math.round(e.pairs)));
	const out: Chrom[] = [];
	for (let p = 0; p < n; p++)
		if (e.process === 'meiosis2') out.push({ p, h: p % 2, len: LENS[p]! });
		else out.push({ p, h: 0, len: LENS[p]! }, { p, h: 1, len: LENS[p]! });
	return out;
}

const divisionSize = (e: CellDivisionEntity) => {
	const list = chromList(e);
	const stack =
		e.process === 'meiosis1'
			? list.filter((c) => c.h === 0).reduce((a, c) => a + c.len + 14, 0)
			: list.reduce((a, c) => a + c.len + 10, 0);
	return { rx: 160, ry: Math.max(100, stack / 2 + 26) };
};

/** Pose of one chromatid: centre, and how far it trails (V) behind its centromere. */
interface Pose {
	x: number;
	y: number;
	bend: number;
	dir: 1 | -1;
	/** Length factor (chromosomes shorten as they decondense). */
	k: number;
}

function poses(e: CellDivisionEntity, t: number) {
	const list = chromList(e);
	const { rx, ry } = divisionSize(e);
	const pole = rx - 24;
	const n = list.length;
	// Prophase: scattered inside the nucleus.
	const scatter = (i: number): [number, number] => {
		const a = (i / n) * Math.PI * 2 + 0.6;
		return [Math.cos(a) * 30, Math.sin(a) * 24 * (ry / 100)];
	};
	// Metaphase slots down the equator.
	const slotY: number[] = [];
	if (e.process === 'meiosis1') {
		const pairs = list.filter((c) => c.h === 0);
		let y = -pairs.reduce((a, c) => a + c.len + 14, 0) / 2;
		for (const c of pairs) {
			slotY[c.p] = y + c.len / 2 + 7;
			y += c.len + 14;
		}
	} else {
		let y = -list.reduce((a, c) => a + c.len + 10, 0) / 2;
		list.forEach((c, i) => {
			slotY[i] = y + c.len / 2 + 5;
			y += c.len + 10;
		});
	}
	const keys = (c: Chrom, i: number, sis: 0 | 1): Pose[] => {
		const dir: 1 | -1 = sis ? 1 : -1;
		const [sx, sy] = scatter(i);
		const pro: Pose = { x: sx + dir * 6, y: sy, bend: 0, dir, k: 1 };
		if (e.process === 'meiosis1') {
			// Homologues pair up in prophase I, line up as pairs either side of the
			// equator, then separate (sister chromatids stay together).
			const side = (c.h === 0) !== (c.p % 2 === 1) ? -1 : 1;
			const pairs = list.length / 2;
			const gapX = pairs > 2 ? 46 : 60;
			const [px, py] = [(c.p - (pairs - 1) / 2) * gapX, (c.p % 2 ? 1 : -1) * 8];
			const paired: Pose = { x: px + side * 14 + dir * 6, y: py, bend: 0, dir, k: 1 };
			const meta: Pose = { x: side * 22 + dir * 7, y: slotY[c.p]!, bend: 0, dir, k: 1 };
			const ana: Pose = {
				x: side * pole * 0.62 + dir * 7,
				y: slotY[c.p]! * 0.85,
				bend: 0.25,
				dir: side,
				k: 1
			};
			const telo: Pose = {
				x: side * pole * 0.72 + dir * 7,
				y: slotY[c.p]! * 0.4,
				bend: 0.1,
				dir: side,
				k: 0.6
			};
			return [pro, paired, meta, ana, telo, telo];
		}
		const meta: Pose = { x: dir * 7, y: slotY[i]!, bend: 0, dir, k: 1 };
		const ana: Pose = { x: dir * pole * 0.62, y: slotY[i]! * 0.85, bend: 0.5, dir, k: 1 };
		const telo: Pose = { x: dir * pole * 0.72, y: slotY[i]! * 0.4, bend: 0.2, dir, k: 0.6 };
		return [pro, pro, meta, ana, telo, telo];
	};
	const k = Math.min(4, Math.floor(t));
	const f = ease(t - k);
	return list.flatMap((c, i) =>
		([0, 1] as const).map((sis) => {
			const ks = keys(c, i, sis);
			const a = ks[k]!;
			const b = ks[k + 1]!;
			return {
				c,
				sis,
				pose: {
					x: mix(a.x, b.x, f),
					y: mix(a.y, b.y, f),
					bend: mix(a.bend, b.bend, f),
					k: mix(a.k, b.k, f),
					dir: f < 0.5 ? a.dir : b.dir
				}
			};
		})
	);
}

const STAGE_NAMES = ['Interphase', 'Prophase', 'Metaphase', 'Anaphase', 'Telophase', 'Cytokinesis'];

export const cellDivisionDef = defineBio(cellDivisionSchema, {
	extent: (e) => {
		const { rx, ry } = divisionSize(e);
		const t = divisionT(e);
		const w = rx + (t > 3 ? (t - 3) * 15 : 0);
		return {
			x0: -Math.min(w, rx + 30),
			y0: -ry - (e.title ? 34 : 4),
			x1: Math.min(w, rx + 30),
			y1: ry + 4
		};
	},
	draw: (d, e) => {
		const t = divisionT(e);
		const { rx: rx0, ry } = divisionSize(e);
		const rx = rx0 + clamp(t - 3, 0, 2) * 15;
		const pole = rx0 - 24;
		// Cell outline: pinches in the middle from late telophase to cytokinesis.
		const waist = t < 3.6 ? 1 : t < 5 ? 1 - ease((t - 3.6) / 1.4) : 0;
		const mem = d.part('membrane');
		if (mem) {
			const pts: string[] = [];
			const N = 60;
			const yAt = (x: number) =>
				ry *
				Math.sqrt(Math.max(0, 1 - (x / rx) ** 2)) *
				(1 - (1 - waist) * Math.exp(-((x / 55) ** 2)));
			if (waist > 0.04) {
				for (let i = 0; i <= N; i++) {
					const x = -rx + (2 * rx * i) / N;
					pts.push(`${x} ${-yAt(x)}`);
				}
				for (let i = N; i >= 0; i--) {
					const x = -rx + (2 * rx * i) / N;
					pts.push(`${x} ${yAt(x)}`);
				}
				d.path(mem, `M ${pts.join(' L ')} Z`, { tone: 'teal', fill: 0.1, sw: 2.6 });
			} else
				for (const s of [-1, 1])
					d.ellipse(mem, (s * rx) / 2 + s * 4, 0, rx / 2 - 2, ry * 0.92, {
						tone: 'teal',
						fill: 0.1,
						sw: 2.6
					});
		}
		// Nuclear envelope: whole in interphase, breaks up in prophase, re-forms in telophase.
		const nuc = d.part('nucleus');
		if (nuc) {
			const nr = Math.min(70, ry - 22);
			if (t < 1.6) {
				const a = 1 - clamp((t - 1) / 0.6);
				d.circle(nuc, 0, 0, nr, {
					tone: 'unknown',
					fill: 0.08 * a,
					sw: 2.2,
					opacity: a,
					dash: t > 1 ? '14 10' : undefined
				});
			}
			if (t > 3.6) {
				const a = clamp((t - 3.6) / 0.8);
				for (const s of [-1, 1])
					d.circle(nuc, s * pole * 0.72, 0, mix(20, Math.min(46, ry - 30), a), {
						tone: 'unknown',
						fill: 0.08 * a,
						sw: 2,
						opacity: a
					});
			}
		}
		const spindleOn =
			t > 1.2 && t < 4.2 ? Math.min(clamp((t - 1.2) / 0.5), clamp((4.2 - t) / 0.5)) : 0;
		const cent = d.part('centrioles');
		if (cent) {
			const sep = clamp((t - 0.6) / 1.2);
			for (const s of [-1, 1]) {
				const cx = s * mix(18, pole + 10, ease(sep));
				const cy = mix(-ry + 30, 0, ease(sep));
				d.rect(cent, cx - 4, cy - 8, 8, 16, 2, { tone: 'ink', fill: 0.5, sw: 1.2 });
				d.rect(cent, cx - 8, cy - 4, 16, 8, 2, { tone: 'ink', fill: 0.5, sw: 1.2 });
			}
		}
		const ps = poses(e, t);
		const sp = spindleOn > 0.01 ? d.part('spindle') : null;
		if (sp)
			for (const { pose, c } of ps) {
				const toward = e.process === 'meiosis1' ? (pose.x < 0 ? -1 : 1) : pose.dir;
				d.line(sp, toward * (pole + 10), 0, pose.x, pose.y - (c.len * 0) / 2, {
					tone: 'muted',
					sw: 1.1,
					opacity: spindleOn * 0.8
				});
			}
		const eq = t > 1.6 && t < 2.6 ? d.part('equator') : null;
		if (eq) d.line(eq, 0, -ry + 8, 0, ry - 8, { tone: 'muted', sw: 1.4, dash: '5 6' });
		const chr = d.part('chromosomes');
		if (chr) {
			// Interphase: loose chromatin threads; they condense into chromosomes in prophase.
			const loose = 1 - clamp(t / 0.8);
			if (loose > 0)
				ps.forEach(({ c, sis }, i) => {
					if (sis) return;
					const a = (i / ps.length) * Math.PI * 2 + 0.4;
					const x = Math.cos(a) * 26;
					const y = Math.sin(a) * 22;
					d.path(chr, `M ${x - 26} ${y} q 8 -12 16 0 t 16 0 t 16 0`, {
						tone: e.tones[c.h]!,
						fill: 0,
						sw: 1.6,
						opacity: loose
					});
				});
			const dense = clamp((t - 0.3) / 0.7) * (t > 4.4 ? 1 - 0.6 * clamp((t - 4.4) / 0.6) : 1);
			if (dense > 0)
				for (const { c, sis, pose } of ps) {
					const tone = e.tones[c.h]!;
					const g = d.group(chr, { opacity: dense });
					const len = c.len * pose.k;
					// Sisters bow apart a little at the ends (an X) until they separate.
					const bow = pose.bend < 0.05 && e.process !== 'meiosis1' ? 3 : pose.bend < 0.05 ? 2 : 0;
					const sisDir: 1 | -1 = sis ? 1 : -1;
					const path = chromatidPath(
						pose.x,
						pose.y,
						len,
						0.4,
						bow * (pose.dir === sisDir ? 1 : -1) * pose.dir,
						pose.bend,
						pose.dir
					);
					tube(g, path, tone, 9, 0.5);
					// Crossing over: the inner chromatid of each homologue carries the other parent's end.
					if (e.crossover && e.process === 'meiosis1' && t >= 1) {
						const side = (c.h === 0) !== (c.p % 2 === 1) ? -1 : 1;
						const inner = (side < 0 && sis === 1) || (side > 0 && sis === 0);
						if (inner) {
							const bot = len * 0.6;
							const p0 = [pose.x, pose.y];
							const p1 = [pose.x, pose.y + bot * 0.35];
							const p2 = [
								pose.x - pose.dir * pose.bend * bot * 0.7,
								pose.y + bot * (1 - pose.bend * 0.3)
							];
							const pts: string[] = [];
							for (let u = 0.45; u <= 1.001; u += 0.11) {
								const q = (j: number) =>
									(1 - u) ** 2 * p0[j]! + 2 * u * (1 - u) * p1[j]! + u * u * p2[j]!;
								pts.push(`${q(0)} ${q(1)}`);
							}
							tube(g, `M ${pts.join(' L ')}`, e.tones[1 - c.h]!, 9, 0.5);
						}
					}
					d.circle(g, pose.x, pose.y, 3, { tone: 'ink', fill: 1, stroke: 'none' });
				}
		}
		if (e.title) {
			const tp = d.part('title');
			if (tp) {
				const k = Math.round(t);
				const suffix = e.process === 'meiosis1' ? ' I' : e.process === 'meiosis2' ? ' II' : '';
				d.text(
					0,
					-ry - 18 / e.s,
					e.names?.[DIVISION_STAGES[k]!] ?? STAGE_NAMES[k]! + (k > 0 ? suffix : ''),
					{
						size: 17,
						strong: true
					}
				);
			}
		}
	},
	callouts: (e) => {
		const t = divisionT(e);
		const { rx: rx0, ry } = divisionSize(e);
		const rx = rx0 + clamp(t - 3, 0, 2) * 15;
		const pole = rx0 - 24;
		const out: Callout[] = [
			{
				id: 'membrane',
				text: 'cell membrane',
				to: [-rx * 0.6, ry * 0.8],
				at: [-rx - 30, ry * 0.8 + 10]
			}
		];
		if (t < 1.4)
			out.push({
				id: 'nucleus',
				text: 'nucleus',
				to: [-Math.min(70, ry - 22), 0],
				at: [-rx - 30, -ry * 0.4]
			});
		else if (t > 3.8)
			out.push({
				id: 'nucleus',
				text: 'nucleus',
				to: [-pole * 0.72, -Math.min(46, ry - 30) + 2],
				at: [-rx - 30, -ry * 0.55]
			});
		const ps = poses(e, t);
		const first = ps.reduce((a, b) => (b.pose.y < a.pose.y ? b : a));
		if (t >= 0.6)
			out.push({
				id: 'chromosomes',
				text: 'chromosome',
				to: [first.pose.x + 6, first.pose.y - 10],
				at: [rx + 30, -ry * 0.55]
			});
		else
			out.push({ id: 'chromosomes', text: 'chromatin', to: [20, -10], at: [rx + 30, -ry * 0.55] });
		if (t > 1.3 && t < 4.1) {
			out.push({
				id: 'spindle',
				text: 'spindle fibres',
				to: [pole * 0.55, ry * 0.25],
				at: [rx + 30, ry * 0.35]
			});
			out.push({ id: 'centrioles', text: 'centriole', to: [pole + 10, 8], at: [rx + 30, 0] });
		}
		if (t > 1.6 && t < 2.6)
			out.push({ id: 'equator', text: 'equator', to: [0, ry - 12], at: [0, ry + 26] });
		return out;
	},
	captionY: (e) => divisionSize(e).ry + 30
});

/** A cell at one stage of mitosis or meiosis, centred on (x, y). Tween `t` (0–5) to animate. */
export const cellDivision = (
	x: number,
	y: number,
	stage: CellDivisionEntity['stage'] = 'metaphase',
	o: Opts<typeof cellDivisionSchema> = {}
): CellDivisionEntity => cellDivisionDef.make({ x, y, stage, ...o });

// ── dna ──────────────────────────────────────────────────────────────

/** Tone for each base. */
export const BASE_TONES: Record<string, Tone> = {
	A: 'error',
	T: 'given',
	U: 'accent',
	G: 'result',
	C: 'blue'
};
const PAIR: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G', U: 'A' };
const RNA_PAIR: Record<string, string> = { A: 'U', T: 'A', G: 'C', C: 'G' };

/** The complementary DNA strand (A–T, G–C). */
export const complement = (seq: string) =>
	[...seq.toUpperCase()].map((b) => PAIR[b] ?? '?').join('');

export const dnaSchema = z.object({
	type: z.literal('dna'),
	...base,
	form: z.enum(['ladder', 'helix']).default('ladder'),
	/** Bases of the top strand, 5′ → 3′ (A, T, G, C). */
	seq: z
		.string()
		.regex(/^[ATGCatgc]+$/)
		.default('ATGCCGTAATGC'),
	/** Distance between base pairs. */
	step: z.number().default(38),
	/** 0 → 1 unzips the strands from the left (replication, transcription). */
	unzip: z.number().default(0),
	/** After unzipping: 'replication' builds a new strand on each old one; 'transcription' builds mRNA on the bottom strand. */
	mode: z.enum(['none', 'replication', 'transcription']).default('none'),
	/** 0 → 1 how far the new strand(s) have been built along the unzipped part. */
	build: z.number().default(0),
	/** Base letters. */
	letters: z.boolean().default(true),
	/** Brackets under every three bases of the top strand (triplets). */
	triplets: z.boolean().default(false),
	/** Helix: turn angle per base pair (degrees); tween `twist` offset to spin it. */
	twist: z.number().default(0)
});
export type DnaEntity = z.output<typeof dnaSchema>;
export const DNA_PARTS = [
	'backbone',
	'bases',
	'hydrogen',
	'newStrand',
	'mrna',
	'triplets'
] as const;

const dnaGeom = (e: DnaEntity) => {
	const n = e.seq.length;
	const W = (n - 1) * e.step;
	return { n, W, x0: -W / 2, gap: 30 };
};

export const dnaDef = defineBio(dnaSchema, {
	extent: (e) => {
		const { W } = dnaGeom(e);
		const open = clamp(e.unzip) > 0 ? 50 : 0;
		return {
			x0: -W / 2 - 14,
			y0: -46 - open - (e.letters ? 0 : 0),
			x1: W / 2 + 14,
			y1: 46 + open + (e.triplets ? 26 : 0)
		};
	},
	draw: (d, e) => {
		const seq = e.seq.toUpperCase();
		const { n, x0, gap } = dnaGeom(e);
		const comp = complement(seq);
		const open = clamp(e.unzip);
		const built = clamp(e.build);
		const X = (i: number) => x0 + i * e.step;
		// How far apart strand i is (0 zipped → 1 fully open), opening from the left.
		const sep = (i: number) => ease((open * (n + 3) - i) / 3);
		const bb = d.part('backbone');
		const bases = d.part('bases');
		const hyd = d.part('hydrogen');
		if (e.form === 'helix') {
			const amp = gap + 4;
			const phase = (e.twist * Math.PI) / 180;
			const k = (36 * Math.PI) / 180;
			const yTop = (x: number) => amp * Math.sin(((x - x0) / e.step) * k + phase);
			const pts = (sgn: 1 | -1) => {
				const out: number[] = [];
				for (let x = x0 - 10; x <= -x0 + 10; x += 4) out.push(x, sgn * yTop(x));
				return out;
			};
			for (let i = 0; i < n; i++) {
				const x = X(i);
				const y = yTop(x);
				if (bases) {
					d.line(bases, x, -y, x, 0, { tone: BASE_TONES[seq[i]!]!, sw: 5, cap: 'butt' });
					d.line(bases, x, 0, x, y, { tone: BASE_TONES[comp[i]!]!, sw: 5, cap: 'butt' });
				}
			}
			if (bb)
				for (const sgn of [1, -1] as const) {
					const p = pts(sgn);
					let dd = `M ${p[0]} ${p[1]}`;
					for (let j = 2; j < p.length; j += 2) dd += ` L ${p[j]} ${p[j + 1]}`;
					d.path(bb, dd, { tone: 'unknown', fill: 0, sw: 5 });
				}
			return;
		}
		// Ladder.
		const topY = (i: number) => -gap - sep(i) * 46;
		const botY = (i: number) => gap + sep(i) * 46;
		if (bb)
			for (const yf of [topY, botY]) {
				let dd = '';
				for (let i = 0; i < n; i++) dd += `${i ? ' L' : 'M'} ${X(i)} ${yf(i)}`;
				d.path(bb, `M ${x0 - 12} ${yf(0)} L${dd.slice(1)} L ${-x0 + 12} ${yf(n - 1)}`, {
					tone: 'unknown',
					fill: 0,
					sw: 5
				});
				for (let i = 0; i < n; i++)
					d.circle(bb, X(i), yf(i), 4, { tone: 'unknown', fill: 1, stroke: 'none' });
			}
		const rung = 26;
		for (let i = 0; i < n; i++) {
			const x = X(i);
			const s = sep(i);
			const ty = topY(i);
			const by = botY(i);
			if (bases) {
				d.rect(bases, x - 7, ty, 14, rung, 3, { tone: BASE_TONES[seq[i]!]!, fill: 0.55, sw: 1.4 });
				d.rect(bases, x - 7, by - rung, 14, rung, 3, {
					tone: BASE_TONES[comp[i]!]!,
					fill: 0.55,
					sw: 1.4
				});
			}
			if (hyd && s < 0.5)
				d.line(hyd, x, ty + rung + 1, x, by - rung - 1, {
					tone: 'muted',
					sw: 1.4,
					dash: '2 2',
					opacity: 1 - 2 * s
				});
		}
		// New strands build on the unzipped template, left to right.
		if (e.mode !== 'none' && open > 0) {
			const ns = d.part(e.mode === 'replication' ? 'newStrand' : 'mrna');
			if (ns)
				for (let i = 0; i < n; i++) {
					const s = sep(i);
					const on = clamp(built * (n + 1) - i);
					if (s < 0.9 || on <= 0) continue;
					const x = X(i);
					const targets: [number, string, 1 | -1][] =
						e.mode === 'replication'
							? [
									[topY(i) + rung, comp[i]!, 1],
									[botY(i) - rung, seq[i]!, -1]
								]
							: [[botY(i) - rung, RNA_PAIR[comp[i]!]!, -1]];
					for (const [y, b, sgn] of targets) {
						const tone = e.mode === 'transcription' ? 'teal' : 'muted';
						const yy = y + sgn * 2;
						d.rect(ns, x - 7, sgn > 0 ? yy : yy - rung, 14, rung, 3, {
							tone: BASE_TONES[b]!,
							fill: 0.35,
							sw: 1.4,
							opacity: on
						});
						d.circle(ns, x, sgn > 0 ? yy + rung + 4 : yy - rung - 4, 4, {
							tone,
							fill: 1,
							stroke: 'none',
							opacity: on
						});
						if (e.letters)
							d.text(x, sgn > 0 ? yy + rung / 2 : yy - rung / 2, b, { size: 12, strong: true });
					}
				}
		}
		if (e.letters && bases)
			for (let i = 0; i < n; i++) {
				d.text(X(i), topY(i) + rung / 2, seq[i]!, { size: 12, strong: true });
				d.text(X(i), botY(i) - rung / 2, comp[i]!, { size: 12, strong: true });
			}
		if (e.triplets) {
			const tp = d.part('triplets');
			if (tp)
				for (let i = 0; i + 2 < n; i += 3) {
					const y = gap + 16 + (open > 0 ? 50 : 0);
					d.path(tp, `M ${X(i) - 8} ${y} l 0 6 L ${X(i + 2) + 8} ${y + 6} l 0 -6`, {
						tone: 'muted',
						fill: 0,
						sw: 1.6
					});
				}
		}
	},
	callouts: (e) => {
		const { x0, gap } = dnaGeom(e);
		if (e.form === 'helix')
			return [
				{
					id: 'backbone',
					text: 'sugar–phosphate backbone',
					to: [x0 + e.step, -gap - 2],
					at: [x0 + e.step, -gap - 40]
				},
				{ id: 'bases', text: 'base pair', to: [x0 + e.step * 2, 0], at: [x0 + e.step * 2 + 60, 70] }
			];
		const open = clamp(e.unzip) > 0 ? 46 : 0;
		const out: Callout[] = [
			{
				id: 'backbone',
				text: 'sugar–phosphate backbone',
				to: [
					x0 + e.step * 0.5,
					-gap - (open ? 46 * ease((clamp(e.unzip) * (e.seq.length + 3)) / 3) : 0)
				],
				at: [x0 + e.step * 0.5, -gap - 34 - open]
			},
			{
				id: 'bases',
				text: 'base',
				to: [-x0 + 7, gap - 10 + open],
				at: [-x0 + 40, gap + 26 + open]
			},
			{ id: 'hydrogen', text: 'hydrogen bonds', to: [-x0, 0], at: [-x0 + 40, 0] }
		];
		if (e.mode === 'replication')
			out.push({
				id: 'newStrand',
				text: 'new strand',
				to: [x0, -gap - open + 30],
				at: [x0 - 30, -6]
			});
		if (e.mode === 'transcription')
			out.push({ id: 'mrna', text: 'mRNA', to: [x0, gap + open - 30], at: [x0 - 30, 20] });
		return out;
	}
});

/** A stretch of DNA centred on (x, y): a flat ladder (with letters) or a twisted helix. */
export const dna = (
	x: number,
	y: number,
	seq = 'ATGCCGTAATGC',
	o: Opts<typeof dnaSchema> = {}
): DnaEntity => dnaDef.make({ x, y, seq, ...o });

// ── mrna (with translation) ──────────────────────────────────────────

const CODE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const AA: Record<string, string> = {
	F: 'Phe',
	L: 'Leu',
	S: 'Ser',
	Y: 'Tyr',
	'*': 'stop',
	C: 'Cys',
	W: 'Trp',
	P: 'Pro',
	H: 'His',
	Q: 'Gln',
	R: 'Arg',
	I: 'Ile',
	M: 'Met',
	T: 'Thr',
	N: 'Asn',
	K: 'Lys',
	V: 'Val',
	A: 'Ala',
	D: 'Asp',
	E: 'Glu',
	G: 'Gly'
};
const IDX: Record<string, number> = { U: 0, C: 1, A: 2, G: 3 };

/** Amino acid (three-letter) for an mRNA codon, e.g. 'AUG' → 'Met'; 'stop' for stop codons. */
export function codonAmino(codon: string): string {
	const c = codon.toUpperCase().replace(/T/g, 'U');
	const [a, b, k] = [IDX[c[0]!], IDX[c[1]!], IDX[c[2]!]];
	if (a === undefined || b === undefined || k === undefined) return '?';
	return AA[CODE[a * 16 + b * 4 + k]!]!;
}

export const mrnaSchema = z.object({
	type: z.literal('mrna'),
	...base,
	/** mRNA bases (A, U, G, C). */
	seq: z
		.string()
		.regex(/^[AUGCaugc]+$/)
		.default('AUGGCUAAAGGCUAA'),
	/** Width of one base. */
	step: z.number().default(30),
	/** Ribosome position in codons (tweens); omit for no ribosome. */
	ribosome: z.number().optional(),
	/** Show the growing chain of amino acids above the ribosome. */
	chain: z.boolean().default(true),
	/** Write the amino acid under each codon. */
	aminoAcids: z.boolean().default(false)
});
export type MrnaEntity = z.output<typeof mrnaSchema>;
export const MRNA_PARTS = ['strand', 'codons', 'ribosome', 'chain', 'aminoAcids'] as const;

export const mrnaDef = defineBio(mrnaSchema, {
	extent: (e) => {
		const W = e.seq.length * e.step;
		return {
			x0: -W / 2 - 4,
			y0: e.ribosome !== undefined ? -176 : -30,
			x1: W / 2 + 4,
			y1: e.aminoAcids ? 52 : 34
		};
	},
	draw: (d, e) => {
		const seq = e.seq.toUpperCase();
		const n = seq.length;
		const W = n * e.step;
		const x0 = -W / 2;
		const st = d.part('strand');
		if (st) {
			d.line(st, x0 - 2, 14, -x0 + 2, 14, { tone: 'teal', sw: 5 });
			for (let i = 0; i < n; i++) {
				const b = seq[i]!;
				const x = x0 + (i + 0.5) * e.step;
				d.rect(st, x - e.step / 2 + 3, -12, e.step - 6, 24, 4, {
					tone: BASE_TONES[b]!,
					fill: 0.5,
					sw: 1.4
				});
				d.text(x, 0, b, { size: 14, strong: true });
			}
		}
		const cod = d.part('codons');
		const codons = Math.floor(n / 3);
		if (cod)
			for (let c = 0; c < codons; c++) {
				const a = x0 + c * 3 * e.step + 3;
				const b = a + 3 * e.step - 6;
				d.path(cod, `M ${a} 22 l 0 6 L ${b} 28 l 0 -6`, { tone: 'muted', fill: 0, sw: 1.6 });
			}
		if (e.aminoAcids) {
			const ap = d.part('aminoAcids');
			if (ap)
				for (let c = 0; c < codons; c++)
					d.text(x0 + (c * 3 + 1.5) * e.step, 42, codonAmino(seq.slice(c * 3, c * 3 + 3)), {
						size: 12,
						tone: 'muted'
					});
		}
		if (e.ribosome !== undefined) {
			const r = clamp(e.ribosome, 0, Math.max(0, codons - 1));
			const cx = x0 + (r * 3 + 1.5) * e.step;
			const rib = d.part('ribosome');
			if (rib) {
				d.ellipse(rib, cx, 30, e.step * 2.4, 22, { tone: 'muted', fill: 0.25, sw: 2 });
				d.ellipse(rib, cx, -34, e.step * 2, 30, { tone: 'muted', fill: 0.25, sw: 2 });
			}
			if (e.chain) {
				const ch = d.part('chain');
				if (ch) {
					// Amino acids made so far: one per codon the ribosome has read (stop adds none).
					const made: string[] = [];
					for (let c = 0; c <= Math.floor(r + 0.001); c++) {
						const aa = codonAmino(seq.slice(c * 3, c * 3 + 3));
						if (aa === 'stop') break;
						made.push(aa);
					}
					made.forEach((aa, i) => {
						const k = made.length - 1 - i;
						const bx = cx - 14 + Math.sin(k * 0.9) * 18 - k * 4;
						const by = -72 - k * 26;
						if (by < -160) return;
						d.circle(ch, bx, by, 13, { tone: 'given', fill: 0.45, sw: 1.6 });
						d.text(bx, by, aa, { size: 10, strong: true });
					});
				}
			}
		}
	},
	callouts: (e) => {
		const W = e.seq.length * e.step;
		const out: Callout[] = [
			{ id: 'strand', text: 'mRNA', to: [-W / 2, 0], at: [-W / 2 - 40, 0] },
			{ id: 'codons', text: 'codon', to: [-W / 2 + e.step * 1.5, 28], at: [-W / 2 - 40, 40] }
		];
		if (e.ribosome !== undefined) {
			const r = clamp(e.ribosome, 0, Math.max(0, Math.floor(e.seq.length / 3) - 1));
			const cx = -W / 2 + (r * 3 + 1.5) * e.step;
			out.push({
				id: 'ribosome',
				text: 'ribosome',
				to: [cx + e.step * 1.6, -44],
				at: [W / 2 + 30, -60]
			});
		}
		return out;
	}
});

/** An mRNA strand centred on (x, y) with codons; add `ribosome` (codon index) for translation. */
export const mrna = (
	x: number,
	y: number,
	seq = 'AUGGCUAAAGGCUAA',
	o: Opts<typeof mrnaSchema> = {}
): MrnaEntity => mrnaDef.make({ x, y, seq, ...o });

// ── punnett ──────────────────────────────────────────────────────────

/** Gametes a parent can make: 'Aa' → ['A', 'a']; 'AaBb' → ['AB', 'Ab', 'aB', 'ab']. */
export function gametes(genotype: string): string[] {
	const genes: string[][] = [];
	for (let i = 0; i + 1 < genotype.length; i += 2) genes.push([genotype[i]!, genotype[i + 1]!]);
	return genes.reduce<string[]>((acc, [a, b]) => acc.flatMap((g) => [g + a, g + b]), ['']);
}

/** Offspring genotype from two gametes, dominant allele first per gene: ('aB', 'Ab') → 'AaBb'. */
export function combine(g1: string, g2: string): string {
	let out = '';
	for (let i = 0; i < g1.length; i++) {
		const pair = [g1[i]!, g2[i] ?? ''].sort((x, y) =>
			x === y ? 0 : x === x.toUpperCase() ? -1 : 1
		);
		out += pair.join('');
	}
	return out;
}

/** Phenotype key: for each gene, upper-case if any dominant allele, else lower-case. */
export const phenotype = (genotype: string) => {
	let out = '';
	for (let i = 0; i + 1 < genotype.length; i += 2) {
		const a = genotype[i]!;
		out += a === a.toUpperCase() ? a.toUpperCase() : a.toLowerCase();
	}
	return out;
};

export const punnettSchema = z.object({
	type: z.literal('punnett'),
	...base,
	/** Parents' genotypes, e.g. ['Aa', 'Aa'] or ['AaBb', 'AaBb']. Gametes go along the top (first) and side (second). */
	parents: z
		.tuple([z.string().regex(/^([A-Za-z]{2})+$/), z.string().regex(/^([A-Za-z]{2})+$/)])
		.default(['Aa', 'Aa']),
	/** Override the gametes (e.g. sex-linked 'Xᴮ'). */
	gametesTop: z.array(z.string()).optional(),
	gametesSide: z.array(z.string()).optional(),
	/** Cell size (default 64 for 2 × 2, 50 for 4 × 4). */
	cell: z.number().optional(),
	/** 0 → 1 fills the offspring cells row by row (tween it). */
	fill: z.number().default(1),
	/** Shade offspring with these phenotypes ('aa' style keys, see `phenotype`) or genotypes. */
	shade: z.array(z.string()).default([]),
	shadeTone: toneSchema.default('accent'),
	/** Write the phenotype ratio under the grid. */
	ratio: z.boolean().default(false),
	/** Headings for the parents, e.g. ['mother Aa', 'father Aa']. */
	titles: z.tuple([z.string(), z.string()]).optional()
});
export type PunnettEntity = z.output<typeof punnettSchema>;
export const PUNNETT_PARTS = ['gametesTop', 'gametesSide', 'cells', 'ratio'] as const;

const punnettGeom = (e: PunnettEntity) => {
	const top = e.gametesTop ?? gametes(e.parents[0]);
	const side = e.gametesSide ?? gametes(e.parents[1]);
	const c = e.cell ?? (Math.max(top.length, side.length) > 2 ? 52 : 66);
	const W = top.length * c;
	const H = side.length * c;
	// The grid is centred; the gamete row and column sit up and left of it.
	return { top, side, c, W, H, gx: -W / 2 + c / 2, gy: -H / 2 + c / 2 };
};

/** Phenotype ratio text, e.g. '3 : 1' or '9 : 3 : 3 : 1'. */
export function punnettRatio(parents: [string, string]): string {
	const counts = new Map<string, number>();
	for (const a of gametes(parents[0]))
		for (const b of gametes(parents[1])) {
			const p = phenotype(combine(a, b));
			counts.set(p, (counts.get(p) ?? 0) + 1);
		}
	const nums = [...counts.values()].sort((x, y) => y - x);
	const g = nums.reduce((a, b) => {
		let [x, y] = [a, b];
		while (y) [x, y] = [y, x % y];
		return x;
	});
	return nums.map((v) => v / g).join(' : ');
}

export const punnettDef = defineBio(punnettSchema, {
	extent: (e) => {
		const { W, H, c } = punnettGeom(e);
		return {
			x0: -W / 2 - c * 0.8,
			y0: -H / 2 - c * 0.8 - (e.titles ? 26 : 0),
			x1: W / 2 + 4,
			y1: H / 2 + 4 + (e.ratio ? 34 : 0)
		};
	},
	draw: (d, e) => {
		const { top, side, c, W, H, gx, gy } = punnettGeom(e);
		const size = c > 60 ? 20 : c >= 50 ? 15 : 13;
		const cells = d.part('cells');
		const total = top.length * side.length;
		const shown = Math.round(clamp(e.fill) * total);
		if (cells) {
			side.forEach((b, r) =>
				top.forEach((a, k) => {
					const id = `r${r}c${k}`;
					const cp = d.part(id, cells);
					if (!cp) return;
					const x = -W / 2 + k * c;
					const y = -H / 2 + r * c;
					const g = e.gametesTop || e.gametesSide ? a + b : combine(a, b);
					const on = r * top.length + k < shown;
					const shaded = on && (e.shade.includes(g) || e.shade.includes(phenotype(g)));
					d.rect(cp, x, y, c, c, 0, {
						tone: shaded ? e.shadeTone : 'muted',
						fill: shaded ? 0.3 : 0.04,
						stroke: 'ink',
						sw: 1.6
					});
					if (on) d.text(gx + k * c, gy + r * c, g, { size, strong: true });
				})
			);
		}
		const gt = d.part('gametesTop');
		if (gt)
			top.forEach((a, k) => {
				d.circle(gt, gx + k * c, -H / 2 - c * 0.42, c * 0.3, {
					tone: 'error',
					fill: 0.15,
					sw: 1.6
				});
				d.text(gx + k * c, -H / 2 - c * 0.42, a, { size: size - 2, strong: true, tone: 'error' });
			});
		const gs = d.part('gametesSide');
		if (gs)
			side.forEach((b, r) => {
				d.circle(gs, -W / 2 - c * 0.42, gy + r * c, c * 0.3, { tone: 'blue', fill: 0.15, sw: 1.6 });
				d.text(-W / 2 - c * 0.42, gy + r * c, b, { size: size - 2, strong: true, tone: 'blue' });
			});
		if (e.titles) {
			d.text(0, -H / 2 - c * 0.8 - 14 / e.s, e.titles[0], {
				size: 15,
				strong: true,
				tone: 'error'
			});
			d.text(-W / 2 - c * 0.8, -H / 2 - c * 0.8 - 14 / e.s, e.titles[1], {
				size: 15,
				strong: true,
				tone: 'blue',
				anchor: 'middle'
			});
		}
		if (e.ratio && shown === total) {
			const rp = d.part('ratio');
			if (rp && !e.gametesTop && !e.gametesSide)
				d.text(0, H / 2 + 24 / e.s, punnettRatio(e.parents), { size: 18, strong: true });
		}
	},
	captionY: (e) => {
		const { H } = punnettGeom(e);
		return H / 2 + (e.ratio ? 54 : 24);
	}
});

/** A Punnett square centred on the grid at (x, y). Parents like ['Aa', 'Aa'] or ['AaBb', 'AaBb']. */
export const punnett = (
	x: number,
	y: number,
	parents: [string, string] = ['Aa', 'Aa'],
	o: Opts<typeof punnettSchema> = {}
): PunnettEntity => punnettDef.make({ x, y, parents, ...o });

/** Every entity defined in this file (registered by index.ts). */
export const geneticsDefs: BioDef<Entity>[] = [
	membraneDef,
	chromosomeDef,
	cellDivisionDef,
	dnaDef,
	mrnaDef,
	punnettDef
] as unknown as BioDef<Entity>[];
