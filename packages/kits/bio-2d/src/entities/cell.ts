import { z } from 'zod';
import { base, blob, defineBio, rand, smooth, type Callout, type Draw, type Opts } from '../draw';

/*
 * Cells (plant, animal, bacterium) and single enlarged organelles.
 * Chloroplasts, a cell wall and a large vacuole only appear in plant cells;
 * bacteria have no nucleus (a loop of DNA and plasmids instead).
 */

export const CELL_PARTS = [
	'wall',
	'membrane',
	'cytoplasm',
	'nucleus',
	'nucleolus',
	'mitochondria',
	'chloroplasts',
	'vacuole',
	'ribosomes',
	'er',
	'golgi',
	'dna',
	'plasmids',
	'flagellum'
] as const;

const KIND_PARTS: Record<'plant' | 'animal' | 'bacterium', readonly string[]> = {
	animal: [
		'membrane',
		'cytoplasm',
		'nucleus',
		'nucleolus',
		'mitochondria',
		'ribosomes',
		'er',
		'golgi'
	],
	plant: [
		'wall',
		'membrane',
		'cytoplasm',
		'nucleus',
		'nucleolus',
		'mitochondria',
		'chloroplasts',
		'vacuole',
		'ribosomes',
		'er',
		'golgi'
	],
	bacterium: ['wall', 'membrane', 'cytoplasm', 'dna', 'plasmids', 'ribosomes', 'flagellum']
};

export const cellSchema = z.object({
	type: z.literal('cell'),
	...base,
	kind: z.enum(['plant', 'animal', 'bacterium']).default('animal'),
	/** 'simple' leaves out ER and Golgi (school level); 'full' draws them. */
	detail: z.enum(['simple', 'full']).default('full')
});
export type CellEntity = z.output<typeof cellSchema>;

/** Parts a cell of this kind actually has (anything else is never drawn). */
export const cellParts = (kind: CellEntity['kind'], detail: CellEntity['detail'] = 'full') =>
	KIND_PARTS[kind].filter((p) => detail === 'full' || (p !== 'er' && p !== 'golgi'));

const NAMES: Record<string, string> = {
	wall: 'cell wall',
	membrane: 'cell membrane',
	cytoplasm: 'cytoplasm',
	nucleus: 'nucleus',
	nucleolus: 'nucleolus',
	mitochondria: 'mitochondrion',
	chloroplasts: 'chloroplast',
	vacuole: 'vacuole',
	ribosomes: 'ribosomes',
	er: 'rough ER',
	golgi: 'Golgi apparatus',
	dna: 'DNA loop',
	plasmids: 'plasmid',
	flagellum: 'flagellum'
};

/** Local geometry per kind. */
const G = {
	animal: { nucleus: [-25, -8, 40], nucleolus: [-17, -14, 12] },
	plant: { nucleus: [-108, -48, 27], nucleolus: [-103, -52, 9] }
} as const;

function mito(d: Draw, p: SVGElement, cx: number, cy: number, rot: number, k = 1) {
	const g = d.group(p, { transform: `translate(${cx} ${cy}) rotate(${rot}) scale(${k})` });
	d.ellipse(g, 0, 0, 22, 10, { tone: 'accent', fill: 0.22, sw: 1.8 });
	d.path(g, 'M -16 0 L -11 -6 L -6 5 L -1 -6 L 4 5 L 9 -6 L 14 3', {
		tone: 'accent',
		fill: 0,
		sw: 1.3
	});
}

function chloro(d: Draw, p: SVGElement, cx: number, cy: number, rot: number) {
	const g = d.group(p, { transform: `translate(${cx} ${cy}) rotate(${rot})` });
	d.ellipse(g, 0, 0, 16, 8, { tone: 'result', fill: 0.5, sw: 1.6 });
	for (const gx of [-8, 0, 8]) d.line(g, gx, -4, gx, 4, { tone: 'result', sw: 2.4, cap: 'butt' });
}

function ribosomes(d: Draw, p: SVGElement, pts: number[]) {
	for (let i = 0; i < pts.length; i += 2)
		d.circle(p, pts[i]!, pts[i + 1]!, 2.2, { tone: 'ink', fill: 1, stroke: 'none' });
}

function golgi(d: Draw, p: SVGElement, cx: number, cy: number, k = 1) {
	const g = d.group(p, { transform: `translate(${cx} ${cy}) scale(${k})` });
	for (let i = 0; i < 4; i++) {
		const w = 26 - i * 3;
		const y = i * 7;
		d.path(g, `M ${-w} ${y} Q 0 ${y - 12} ${w} ${y} Q 0 ${y - 6} ${-w} ${y} Z`, {
			tone: 'given',
			fill: 0.4,
			sw: 1.4
		});
	}
	d.circle(g, 30, 2, 3, { tone: 'given', fill: 0.4, sw: 1.2 });
	d.circle(g, -29, 20, 2.6, { tone: 'given', fill: 0.4, sw: 1.2 });
}

function roughER(
	d: Draw,
	p: SVGElement,
	cx: number,
	cy: number,
	r0: number,
	a0: number,
	a1: number
) {
	for (let k = 0; k < 3; k++) {
		const r = r0 + k * 8;
		const pts: number[] = [];
		const dots: number[] = [];
		const n = 14;
		for (let i = 0; i <= n; i++) {
			const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
			const wob = Math.sin(i * 1.7 + k) * 2;
			pts.push(cx + (r + wob) * Math.cos(a), cy + (r + wob) * Math.sin(a));
			if (i % 2 === 1)
				dots.push(cx + (r + wob + 3.5) * Math.cos(a), cy + (r + wob + 3.5) * Math.sin(a));
		}
		d.path(p, 'M ' + pts.join(' '), { tone: 'teal', fill: 0, sw: 1.8 });
		ribosomes(d, p, dots);
	}
}

function scatter(
	seed: number,
	n: number,
	inside: (x: number, y: number) => boolean,
	w: number,
	h: number
) {
	const r = rand(seed);
	const out: number[] = [];
	for (let tries = 0; out.length < 2 * n && tries < 2000; tries++) {
		const x = (r() - 0.5) * 2 * w;
		const y = (r() - 0.5) * 2 * h;
		if (inside(x, y)) out.push(x, y);
	}
	return out;
}

function drawAnimal(d: Draw, e: CellEntity) {
	const has = (id: string) => cellParts('animal', e.detail).includes(id);
	const pts: number[] = [];
	const jitter = [0, 6, -4, 5, -6, 3, 7, -5, 4, -3, 6, -2];
	for (let i = 0; i < 12; i++) {
		const a = (i / 12) * Math.PI * 2;
		pts.push((135 + jitter[i]!) * Math.cos(a), (92 + jitter[(i + 3) % 12]! * 0.8) * Math.sin(a));
	}
	const outline = blob(pts);
	const cyto = d.part('cytoplasm');
	if (cyto) d.path(cyto, outline, { tone: 'teal', fill: 0.1, stroke: 'none' });
	const [nx, ny, nr] = G.animal.nucleus;
	if (has('er')) {
		const er = d.part('er');
		if (er) roughER(d, er, nx, ny, nr + 10, -70, 60);
	}
	if (has('golgi')) {
		const gp = d.part('golgi');
		if (gp) golgi(d, gp, 82, 30);
	}
	const mp = d.part('mitochondria');
	if (mp) {
		mito(d, mp, -88, 38, 25);
		mito(d, mp, 62, -52, -30);
		mito(d, mp, 10, 62, 8);
	}
	const rp = d.part('ribosomes');
	if (rp)
		ribosomes(
			d,
			rp,
			scatter(
				7,
				18,
				(x, y) =>
					(x / 120) ** 2 + (y / 80) ** 2 < 1 &&
					Math.hypot(x - nx, y - ny) > nr + 40 &&
					Math.hypot(x - 82, y - 38) > 36,
				125,
				85
			)
		);
	const np = d.part('nucleus');
	if (np) {
		d.circle(np, nx, ny, nr, { tone: 'unknown', fill: 0.18, sw: 2.4 });
		d.path(np, `M ${nx - 22} ${ny + 14} q 8 -10 16 0 t 16 2 M ${nx - 4} ${ny - 26} q 6 6 14 0`, {
			tone: 'unknown',
			fill: 0,
			sw: 1.2
		});
	}
	const nl = d.part('nucleolus');
	if (nl) {
		const [ox, oy, or] = G.animal.nucleolus;
		d.circle(nl, ox, oy, or, { tone: 'unknown', fill: 0.55, sw: 1.4 });
	}
	const mem = d.part('membrane');
	if (mem) d.path(mem, outline, { tone: 'given', fill: 0, sw: 3 });
}

function drawPlant(d: Draw, e: CellEntity) {
	const has = (id: string) => cellParts('plant', e.detail).includes(id);
	const W = 150;
	const H = 95;
	const wall = d.part('wall');
	if (wall) {
		d.rect(wall, -W, -H, 2 * W, 2 * H, 14, { tone: 'result', fill: 0.1, sw: 3 });
		d.rect(wall, -W + 6, -H + 6, 2 * W - 12, 2 * H - 12, 10, { tone: 'result', fill: 0, sw: 1.4 });
	}
	const cyto = d.part('cytoplasm');
	if (cyto)
		d.rect(cyto, -W + 8, -H + 8, 2 * W - 16, 2 * H - 16, 9, {
			tone: 'teal',
			fill: 0.1,
			stroke: 'none'
		});
	const vac = d.part('vacuole');
	if (vac)
		d.path(vac, blob([-50, -58, 40, -64, 112, -50, 118, 10, 108, 58, 20, 66, -48, 60, -58, 4]), {
			tone: 'blue',
			fill: 0.16,
			sw: 2
		});
	const [nx, ny, nr] = G.plant.nucleus;
	if (has('er')) {
		const er = d.part('er');
		if (er) roughER(d, er, nx, ny, nr + 6, 30, 95);
	}
	if (has('golgi')) {
		const gp = d.part('golgi');
		if (gp) golgi(d, gp, -100, 62, 0.6);
	}
	const cp = d.part('chloroplasts');
	if (cp) {
		const spots: [number, number, number][] = [
			[-40, -78, 0],
			[10, -80, 4],
			[62, -78, -4],
			[112, -76, 10],
			[132, -30, 90],
			[132, 28, 86],
			[110, 78, -8],
			[52, 80, 2],
			[-8, 80, -4],
			[-128, 10, 80]
		];
		for (const [cx, cy, r] of spots) chloro(d, cp, cx, cy, r);
	}
	const mp = d.part('mitochondria');
	if (mp) {
		mito(d, mp, -100, 30, 0, 0.65);
		mito(d, mp, -60, 79, 0, 0.65);
	}
	const rp = d.part('ribosomes');
	if (rp)
		ribosomes(d, rp, [-128, -78, -84, -76, -128, 46, -122, 80, 86, -66, 138, 2, 80, 70, -30, 78]);
	const np = d.part('nucleus');
	if (np) d.circle(np, nx, ny, nr, { tone: 'unknown', fill: 0.18, sw: 2.2 });
	const nl = d.part('nucleolus');
	if (nl) {
		const [ox, oy, or] = G.plant.nucleolus;
		d.circle(nl, ox, oy, or, { tone: 'unknown', fill: 0.55, sw: 1.2 });
	}
	const mem = d.part('membrane');
	if (mem)
		d.rect(mem, -W + 9, -H + 9, 2 * W - 18, 2 * H - 18, 8, { tone: 'given', fill: 0, sw: 2 });
}

function drawBacterium(d: Draw) {
	const outline = (k: number) =>
		`M ${-130 + k} ${-50 + k} L ${130 - k} ${-50 + k} A ${50 - k} ${50 - k} 0 0 1 ${130 - k} ${50 - k} L ${-130 + k} ${50 - k} A ${50 - k} ${50 - k} 0 0 1 ${-130 + k} ${-50 + k} Z`;
	const fl = d.part('flagellum');
	if (fl)
		d.path(fl, 'M 180 0 C 198 -22 214 22 232 0 S 268 -22 288 0', {
			tone: 'ink',
			fill: 0,
			sw: 2.2
		});
	const cyto = d.part('cytoplasm');
	if (cyto) d.path(cyto, outline(7), { tone: 'teal', fill: 0.1, stroke: 'none' });
	const dna = d.part('dna');
	if (dna)
		d.path(
			dna,
			blob(
				[-60, -10, -30, -28, 0, -6, 28, -26, 60, -4, 34, 22, 6, 4, -24, 26, -58, 18, -30, 0],
				0.9
			),
			{ tone: 'unknown', fill: 0, sw: 2.2 }
		);
	const pl = d.part('plasmids');
	if (pl) {
		d.circle(pl, 100, 18, 11, { tone: 'unknown', fill: 0, sw: 2 });
		d.circle(pl, -102, -16, 9, { tone: 'unknown', fill: 0, sw: 2 });
	}
	const rp = d.part('ribosomes');
	if (rp)
		ribosomes(
			d,
			rp,
			[-110, 18, -86, 30, -70, -30, 80, -26, 110, -12, 70, 32, 0, 34, -20, -36, 40, -34]
		);
	const mem = d.part('membrane');
	if (mem) d.path(mem, outline(7), { tone: 'given', fill: 0, sw: 2 });
	const wall = d.part('wall');
	if (wall) d.path(wall, outline(0), { tone: 'muted', fill: 0, sw: 4 });
}

const cellCallouts = (e: CellEntity): Callout[] => {
	const parts = cellParts(e.kind, e.detail);
	const c = (id: string, to: [number, number], at: [number, number]): Callout => ({
		id,
		text: NAMES[id]!,
		to,
		at
	});
	let list: Callout[];
	if (e.kind === 'animal')
		list = [
			c('nucleus', [-60, -28], [-190, -70]),
			c('nucleolus', [-17, -14], [-190, -38]),
			c('mitochondria', [-100, 44], [-190, 70]),
			c('cytoplasm', [-60, 70], [-190, 100]),
			c('membrane', [-125, -30], [-190, -6]),
			c('ribosomes', [100, -20], [190, -10]),
			c('er', [-5, -62], [-10, -124]),
			c('golgi', [98, 30], [190, 38])
		];
	else if (e.kind === 'plant')
		list = [
			c('nucleus', [-125, -69], [-200, -84]),
			c('nucleolus', [-103, -52], [-200, -54]),
			c('er', [-105, -7], [-200, -24]),
			c('membrane', [-141, 12], [-200, 6]),
			c('mitochondria', [-110, 30], [-200, 36]),
			c('golgi', [-112, 62], [-200, 66]),
			c('wall', [-150, 85], [-200, 96]),
			c('chloroplasts', [112, -76], [200, -96]),
			c('vacuole', [80, 0], [200, -40]),
			c('ribosomes', [138, 2], [200, 4]),
			c('cytoplasm', [138, 55], [200, 48])
		];
	else
		list = [
			c('wall', [-150, -34], [-210, -60]),
			c('membrane', [-124, 30], [-210, 50]),
			c('plasmids', [-102, -16], [-210, -10]),
			c('ribosomes', [-86, 30], [-130, 86]),
			c('dna', [28, -26], [40, -82]),
			c('cytoplasm', [10, 40], [80, 86]),
			c('flagellum', [232, 0], [240, -46])
		];
	return list.filter((k) => parts.includes(k.id));
};

export const cellDef = defineBio(cellSchema, {
	extent: (e) =>
		e.kind === 'animal'
			? { x0: -142, y0: -98, x1: 142, y1: 98 }
			: e.kind === 'plant'
				? { x0: -150, y0: -95, x1: 150, y1: 95 }
				: { x0: -180, y0: -50, x1: e.hide?.includes('flagellum') ? 180 : 290, y1: 50 },
	draw: (d, e) => {
		// Parts the kind does not have are never drawn, whatever `show` says.
		const allowed = new Set(cellParts(e.kind, e.detail));
		const part = d.part.bind(d);
		d.part = (id, parent) => (allowed.has(id) ? part(id, parent) : null);
		if (e.kind === 'animal') drawAnimal(d, e);
		else if (e.kind === 'plant') drawPlant(d, e);
		else drawBacterium(d);
	},
	callouts: cellCallouts,
	captionY: (e) => (e.kind === 'bacterium' ? 74 : e.kind === 'plant' ? 120 : 122)
});

/** A plant, animal or bacterial cell centred on (x, y); about 300 × 200 at s = 1. */
export const cell = (
	x: number,
	y: number,
	kind: CellEntity['kind'] = 'animal',
	o: Opts<typeof cellSchema> = {}
): CellEntity => cellDef.make({ x, y, kind, ...o });

// ── organelle ─────────────────────────────────────────────────────────

export const organelleSchema = z.object({
	type: z.literal('organelle'),
	...base,
	kind: z.enum(['mitochondrion', 'chloroplast', 'nucleus']).default('mitochondrion')
});
export type OrganelleEntity = z.output<typeof organelleSchema>;

const ORG_NAMES: Record<string, string> = {
	outer: 'outer membrane',
	inner: 'inner membrane (cristae)',
	matrix: 'matrix',
	ribosomes: 'ribosomes',
	dna: 'DNA',
	envelope: 'double membrane',
	stroma: 'stroma',
	granum: 'granum (stack of thylakoids)',
	lamella: 'lamella',
	starch: 'starch grain',
	pores: 'nuclear pore',
	nucleolus: 'nucleolus',
	chromatin: 'chromatin (DNA)',
	nucleoplasm: 'nucleoplasm'
};

/** Part ids per organelle kind. */
export const ORGANELLE_PARTS = {
	mitochondrion: ['outer', 'inner', 'matrix', 'ribosomes', 'dna'],
	chloroplast: ['envelope', 'stroma', 'granum', 'lamella', 'starch', 'dna'],
	nucleus: ['envelope', 'pores', 'nucleolus', 'chromatin', 'nucleoplasm']
} as const;

function drawMito(d: Draw) {
	const outer = d.part('outer');
	if (outer) d.ellipse(outer, 0, 0, 150, 72, { tone: 'accent', fill: 0.12, sw: 3 });
	// Inner membrane folded into cristae: fingers reaching in from top and bottom.
	// Walk round the inner ellipse; at each crista, dip in and come back.
	const rx = 134;
	const ry = 58;
	const yAt = (x: number) => ry * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2));
	const top = [-92, -54, -16, 22, 60, 96];
	const bot = top.map((v) => v + 19);
	const side = (sign: 1 | -1, fingers: number[]) => {
		const xs = sign < 0 ? fingers : [...fingers].reverse();
		let out = '';
		let x = sign < 0 ? -rx : rx;
		const step = sign < 0 ? 4 : -4;
		for (const xc of xs) {
			// Ellipse up to the finger…
			while ((sign < 0 ? x < xc - 4 : x > xc + 4) && Math.abs(x) <= rx) {
				out += ` L ${x} ${sign * yAt(x)}`;
				x += step;
			}
			const a = xc - 4 * (sign < 0 ? 1 : -1);
			const b = xc + 4 * (sign < 0 ? 1 : -1);
			const depth = Math.min(yAt(xc) * 1.1, 66);
			const tip = sign * (yAt(xc) - depth);
			out += ` L ${a} ${sign * yAt(a)} L ${a} ${tip} Q ${xc} ${tip - sign * 9} ${b} ${tip} L ${b} ${sign * yAt(b)}`;
			x = b + step;
		}
		while (Math.abs(x) <= rx) {
			out += ` L ${x} ${sign * yAt(x)}`;
			x += step;
		}
		return out;
	};
	const loop = `M ${-rx} 0${side(-1, top)}${side(1, bot)} Z`;
	const mat = d.part('matrix');
	if (mat) d.path(mat, loop, { tone: 'accent', fill: 0.18, stroke: 'none' });
	const inner = d.part('inner');
	if (inner) d.path(inner, loop, { tone: 'accent', fill: 0, sw: 2.2 });
	const rib = d.part('ribosomes');
	if (rib)
		for (const [x, y] of [
			[-78, 10],
			[-40, -8],
			[30, 12],
			[66, -10],
			[104, 6],
			[-112, -6]
		])
			d.circle(rib, x!, y!, 3, { tone: 'ink', fill: 1, stroke: 'none' });
	const dna = d.part('dna');
	if (dna) d.circle(dna, 0, -4, 9, { tone: 'unknown', fill: 0, sw: 1.8 });
}

function drawChloro(d: Draw) {
	const env = d.part('envelope');
	const str = d.part('stroma');
	if (str) d.ellipse(str, 0, 0, 152, 78, { tone: 'result', fill: 0.12, stroke: 'none' });
	if (env) {
		d.ellipse(env, 0, 0, 155, 80, { tone: 'result', fill: 0, sw: 2.6 });
		d.ellipse(env, 0, 0, 147, 72, { tone: 'result', fill: 0, sw: 1.6 });
	}
	const grana: [number, number][] = [
		[-96, 0],
		[-46, -24],
		[4, 14],
		[54, -20],
		[100, 6]
	];
	const lam = d.part('lamella');
	if (lam)
		for (let i = 0; i < grana.length - 1; i++) {
			const [ax, ay] = grana[i]!;
			const [bx, by] = grana[i + 1]!;
			d.line(lam, ax + 16, ay - 6, bx - 16, by - 6, { tone: 'result', sw: 2.4 });
			d.line(lam, ax + 16, ay + 8, bx - 16, by + 8, { tone: 'result', sw: 2.4 });
		}
	const gr = d.part('granum');
	if (gr)
		for (const [gx, gy] of grana)
			for (let k = -2; k <= 2; k++)
				d.rect(gr, gx - 17, gy + k * 9 - 3.5, 34, 7, 3.5, { tone: 'result', fill: 0.55, sw: 1.4 });
	const st = d.part('starch');
	if (st) d.ellipse(st, -30, 44, 20, 12, { tone: 'muted', fill: 0.15, sw: 1.6 });
	const dna = d.part('dna');
	if (dna) d.circle(dna, 70, 40, 8, { tone: 'unknown', fill: 0, sw: 1.8 });
}

function drawNucleus(d: Draw) {
	const R = 110;
	const pores = [20, 75, 130, 200, 255, 320];
	const np = d.part('nucleoplasm');
	if (np) d.circle(np, 0, 0, R, { tone: 'unknown', fill: 0.1, stroke: 'none' });
	const env = d.part('envelope');
	if (env)
		for (const r of [R + 4, R - 4]) {
			// Arcs between the pores.
			for (let i = 0; i < pores.length; i++) {
				const a0 = ((pores[i]! + 6) * Math.PI) / 180;
				const a1 =
					((pores[(i + 1) % pores.length]! - 6 + (i === pores.length - 1 ? 360 : 0)) * Math.PI) /
					180;
				const large = a1 - a0 > Math.PI ? 1 : 0;
				d.path(
					env,
					`M ${r * Math.cos(a0)} ${r * Math.sin(a0)} A ${r} ${r} 0 ${large} 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)}`,
					{ tone: 'unknown', fill: 0, sw: 2.4 }
				);
			}
		}
	const po = d.part('pores');
	if (po)
		for (const a of pores) {
			const t = (a * Math.PI) / 180;
			d.line(
				po,
				(R - 9) * Math.cos(t),
				(R - 9) * Math.sin(t),
				(R + 9) * Math.cos(t),
				(R + 9) * Math.sin(t),
				{
					tone: 'blue',
					sw: 1.4,
					dash: '2 3'
				}
			);
		}
	const ch = d.part('chromatin');
	if (ch)
		for (const pts of [
			[-70, -30, -50, -50, -30, -30, -10, -50, 10, -40],
			[-60, 40, -40, 20, -20, 50, 0, 30, 20, 60],
			[30, -70, 50, -50, 40, -20, 70, -10],
			[50, 40, 70, 20, 80, 50]
		])
			d.path(ch, smooth(pts), {
				tone: 'unknown',
				fill: 0,
				sw: 2
			});
	const nl = d.part('nucleolus');
	if (nl) d.circle(nl, 10, 0, 28, { tone: 'unknown', fill: 0.5, sw: 1.6 });
}

const ORG_CALLOUTS: Record<OrganelleEntity['kind'], Callout[]> = {
	mitochondrion: [
		{ id: 'outer', text: '', to: [-100, -54], at: [-180, -86] },
		{ id: 'inner', text: '', to: [-134, 0], at: [-180, 0] },
		{ id: 'matrix', text: '', to: [-75, 28], at: [-180, 80] },
		{ id: 'ribosomes', text: '', to: [104, 6], at: [185, 40] },
		{ id: 'dna', text: '', to: [9, -4], at: [140, 96] }
	],
	chloroplast: [
		{ id: 'envelope', text: '', to: [-100, -62], at: [-190, -90] },
		{ id: 'stroma', text: '', to: [-60, 40], at: [-190, 60] },
		{ id: 'granum', text: '', to: [54, -38], at: [110, -104] },
		{ id: 'lamella', text: '', to: [-71, -9], at: [-190, -10] },
		{ id: 'starch', text: '', to: [-30, 56], at: [-60, 104] },
		{ id: 'dna', text: '', to: [78, 40], at: [190, 60] }
	],
	nucleus: [
		{ id: 'envelope', text: '', to: [-80, -80], at: [-190, -100] },
		{ id: 'pores', text: '', to: [104, 38], at: [170, 70] },
		{ id: 'nucleolus', text: '', to: [-10, 14], at: [-190, 90] },
		{ id: 'chromatin', text: '', to: [50, -50], at: [170, -80] },
		{ id: 'nucleoplasm', text: '', to: [-60, 10], at: [-190, 10] }
	]
};

export const organelleDef = defineBio(organelleSchema, {
	extent: (e) =>
		e.kind === 'nucleus'
			? { x0: -116, y0: -116, x1: 116, y1: 116 }
			: { x0: -156, y0: -82, x1: 156, y1: 82 },
	draw: (d, e) => {
		if (e.kind === 'mitochondrion') drawMito(d);
		else if (e.kind === 'chloroplast') drawChloro(d);
		else drawNucleus(d);
	},
	callouts: (e) => ORG_CALLOUTS[e.kind].map((c) => ({ ...c, text: ORG_NAMES[c.id]! }))
});

/** One organelle drawn large: mitochondrion, chloroplast or nucleus (about 310 × 160; nucleus 230 across). */
export const organelle = (
	x: number,
	y: number,
	kind: OrganelleEntity['kind'] = 'mitochondrion',
	o: Opts<typeof organelleSchema> = {}
): OrganelleEntity => organelleDef.make({ x, y, kind, ...o });
