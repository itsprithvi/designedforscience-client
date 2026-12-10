import { z } from 'zod';
import { base, defineBio, rand, type Callout, type Draw, type Opts } from '../draw';
import { leafPath, leafVeins } from './plants-util';

/*
 * Leaves: the outside of a leaf (simple or compound; net or parallel
 * veins), a cross-section through a dicot leaf, and a stoma seen from
 * below (surface view).
 */

// ── leaf ──────────────────────────────────────────────────────────────

export const LEAF_PARTS = [
	'blade',
	'midrib',
	'veins',
	'petiole',
	'sheath',
	'leaflet',
	'rachis'
] as const;

export const leafSchema = z.object({
	type: z.literal('leaf'),
	...base,
	/** One blade, or a pinnate compound leaf made of leaflets. */
	kind: z.enum(['simple', 'compound']).default('simple'),
	/** Net veins (dicots) or parallel veins (monocots). */
	venation: z.enum(['reticulate', 'parallel']).default('reticulate')
});
export type LeafEntity = z.output<typeof leafSchema>;

/** The simple blade: tip up at y = −150, base at y = 60 (reticulate) or 100 (parallel). */
const BLADE = {
	reticulate: { d: 'M 0 60 C -80 50 -95 -50 0 -150 C 95 -50 80 50 0 60 Z', base: 60, tip: -150 },
	parallel: { d: 'M 0 100 C -36 70 -50 -60 0 -165 C 50 -60 36 70 0 100 Z', base: 100, tip: -165 }
};

/** Half-width of the left edge of a cubic blade at height y (sampled). */
function halfWidth(
	base: number,
	tip: number,
	c1: [number, number],
	c2: [number, number],
	y: number
) {
	let best = 0;
	let gap = Infinity;
	for (let i = 0; i <= 60; i++) {
		const t = i / 60;
		const m = 1 - t;
		const by = m ** 3 * base + 3 * m * m * t * c1[1] + 3 * m * t * t * c2[1] + t ** 3 * tip;
		const bx = 3 * m * m * t * c1[0] + 3 * m * t * t * c2[0];
		if (Math.abs(by - y) < gap) {
			gap = Math.abs(by - y);
			best = Math.abs(bx);
		}
	}
	return best;
}

function drawSimpleLeaf(d: Draw, e: LeafEntity) {
	const net = e.venation === 'reticulate';
	const b = BLADE[e.venation];
	if (net) {
		const pet = d.part('petiole');
		if (pet) d.path(pet, 'M 0 58 Q 4 95 0 130', { tone: 'result', fill: 0, sw: 6 });
	} else {
		const sh = d.part('sheath');
		if (sh)
			d.path(sh, 'M -12 96 L -14 150 L 14 150 L 12 96 Z', { tone: 'result', fill: 0.3, sw: 2 });
	}
	const bl = d.part('blade');
	if (bl) d.path(bl, b.d, { tone: 'result', fill: 0.28, sw: 2.4 });
	const v = d.part('veins');
	if (v) {
		if (net) {
			const hw = (y: number) => halfWidth(60, -150, [-80, 50], [-95, -50], y);
			for (const y0 of [36, 4, -28, -60, -92]) {
				const y1 = y0 - 34;
				const reach = Math.max(8, hw(y1) - 9);
				for (const s of [-1, 1]) {
					d.path(v, `M 0 ${y0} Q ${s * reach * 0.45} ${y0 - 8} ${s * reach} ${y1}`, {
						tone: 'result',
						fill: 0,
						sw: 1.5
					});
					// Smaller veins joining up into a net.
					const mx = s * reach * 0.55;
					const my = y0 - 16;
					d.path(v, `M ${mx} ${my} l ${s * 6} 14 l ${s * 12} 4`, {
						tone: 'result',
						fill: 0,
						sw: 1
					});
					d.path(v, `M ${mx} ${my} l ${-s * 2} -14`, { tone: 'result', fill: 0, sw: 1 });
				}
			}
		} else
			for (const k of [-3, -2, -1, 1, 2, 3])
				d.path(v, `M ${k * 4} ${b.base - 4} Q ${k * 12} -30 0 ${b.tip + 6}`, {
					tone: 'result',
					fill: 0,
					sw: 1.2
				});
	}
	const mid = d.part('midrib');
	if (mid) d.line(mid, 0, b.base, 0, b.tip + 5, { tone: 'result', sw: net ? 3.2 : 2 });
}

/** Leaflet pairs of the compound leaf: [y of the rachis, angle (deg)]. */
const LEAFLETS: [number, number, number][] = [
	[60, -150, 0],
	[60, -30, 0],
	[5, -150, 0],
	[5, -30, 0],
	[-50, -150, 0],
	[-50, -30, 0],
	[-105, -90, 1]
];

function drawCompoundLeaf(d: Draw, e: LeafEntity) {
	const pet = d.part('petiole');
	if (pet) d.line(pet, 0, 130, 0, 62, { tone: 'result', sw: 6 });
	const ra = d.part('rachis');
	if (ra) d.line(ra, 0, 62, 0, -105, { tone: 'result', sw: 4 });
	const lf = d.part('leaflet');
	const v = d.part('veins');
	for (const [y, rot, term] of LEAFLETS) {
		const len = term ? 74 : 68;
		const w = 20;
		if (lf) {
			const g = d.group(lf, { transform: `translate(0 ${y}) rotate(${rot})` });
			d.path(g, `M 0 0 L 6 0`, { tone: 'result', sw: 3 });
			const blade = d.group(g, { transform: 'translate(6 0)' });
			d.path(blade, leafPath(len, w), { tone: 'result', fill: 0.28, sw: 2 });
			d.line(blade, 0, 0, len - 4, 0, { tone: 'result', sw: 1.6 });
		}
		if (v) {
			const g = d.group(v, { transform: `translate(0 ${y}) rotate(${rot}) translate(6 0)` });
			leafVeins(d, g, len, w, e.venation, 1.1);
		}
	}
}

const LEAF_NAMES: Record<string, string> = {
	blade: 'blade (lamina)',
	midrib: 'midrib',
	petiole: 'petiole (leaf stalk)',
	sheath: 'leaf sheath',
	leaflet: 'leaflet',
	rachis: 'rachis'
};

const leafCallouts = (e: LeafEntity): Callout[] => {
	const net = e.venation === 'reticulate';
	const veins = net ? 'network of veins' : 'parallel veins';
	const c = (id: string, to: [number, number], at: [number, number], text = LEAF_NAMES[id]!) => ({
		id,
		text,
		to,
		at
	});
	if (e.kind === 'compound')
		return [
			c('leaflet', [-50, -70], [-140, -110]),
			c('veins', [-38, -18], [-140, -40]),
			c('rachis', [0, -20], [140, -30], 'rachis'),
			c('petiole', [0, 110], [140, 110])
		].map((k) => (k.id === 'veins' ? { ...k, text: veins } : k));
	return [
		c('blade', [-40, -80], [-150, -100]),
		c('veins', net ? [-42, -24] : [-20, 10], [-150, -20], veins),
		c('midrib', [0, -40], [150, -50]),
		net ? c('petiole', [2, 110], [150, 110]) : c('sheath', [10, 130], [150, 125])
	];
};

export const leafDef = defineBio(leafSchema, {
	extent: (e) =>
		e.kind === 'compound'
			? { x0: -72, y0: -186, x1: 72, y1: 132 }
			: e.venation === 'parallel'
				? { x0: -40, y0: -167, x1: 40, y1: 152 }
				: { x0: -70, y0: -152, x1: 70, y1: 132 },
	draw: (d, e) => (e.kind === 'compound' ? drawCompoundLeaf(d, e) : drawSimpleLeaf(d, e)),
	callouts: leafCallouts,
	captionY: (e) => (e.kind === 'simple' && e.venation === 'parallel' ? 172 : 152)
});

/** A leaf, tip up, centred on (x, y); about 150 × 290 at s = 1. */
export const leaf = (
	x: number,
	y: number,
	kind: LeafEntity['kind'] = 'simple',
	o: Opts<typeof leafSchema> = {}
): LeafEntity => leafDef.make({ x, y, kind, ...o });

// ── leafSection ───────────────────────────────────────────────────────

export const LEAF_SECTION_PARTS = [
	'cuticle',
	'upperEpidermis',
	'palisade',
	'spongy',
	'airSpace',
	'vein',
	'xylem',
	'phloem',
	'lowerEpidermis',
	'stoma',
	'guardCell',
	'chloroplasts',
	'light',
	'gases'
] as const;

export const leafSectionSchema = z.object({
	type: z.literal('leafSection'),
	...base,
	/** How far the stoma is open, 0 (closed) to 1. Tweens. */
	stomaOpen: z.number().default(1),
	/** Sunlight arrows onto the upper surface. */
	light: z.boolean().default(false),
	/** Gas arrows at the stoma: CO₂ in, O₂ and water vapour out. */
	gases: z.boolean().default(false)
});
export type LeafSectionEntity = z.output<typeof leafSectionSchema>;

const X0 = -190;
const X1 = 190;
/** Layer edges (local y). */
const L = { cut: -112, ue: -106, pal: -86, spg: -26, le: 64, le1: 84, cut1: 88 };
const VEIN = [-120, 18, 30] as const;
const STOMA_X = 100;

function drawLeafSection(d: Draw, e: LeafSectionEntity) {
	const open = Math.max(0, Math.min(1, e.stomaOpen));
	// Chloroplast positions, drawn last so they sit on top of the cells.
	const cps: number[] = [];
	const dots = (cx: number, cy: number, n: number, rx: number, ry: number) => {
		for (let i = 0; i < n; i++) {
			const a = (i / n) * Math.PI * 2 + 0.4;
			cps.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
		}
	};
	// Spongy mesophyll: loose round cells with air between them.
	const sp = d.part('spongy');
	const r = rand(11);
	if (sp)
		for (let row = 0; row < 4; row++)
			for (let k = 0; k < 14; k++) {
				const cx = X0 + 14 + k * 28 + (row % 2) * 13 + (r() - 0.5) * 6;
				const cy = L.spg + 13 + row * 23 + (r() - 0.5) * 4;
				if (cx > X1 - 12) continue;
				if (Math.hypot(cx - VEIN[0], cy - VEIN[1]) < VEIN[2] + 12) continue;
				if (Math.abs(cx - STOMA_X) < 28 && cy > 26) continue;
				const rx = 10 + r() * 3;
				const ry = 8 + r() * 2;
				d.ellipse(sp, cx, cy, rx, ry, { tone: 'result', fill: 0.1, sw: 1.3 }, (r() - 0.5) * 50);
				dots(cx, cy, 3, rx - 4, ry - 4);
			}
	const air = d.part('airSpace');
	if (air)
		d.path(
			air,
			`M ${STOMA_X - 18} ${L.le} Q ${STOMA_X - 20} 38 ${STOMA_X} 36 Q ${STOMA_X + 20} 38 ${STOMA_X + 18} ${L.le}`,
			{
				tone: 'blue',
				fill: 0,
				sw: 1.2,
				dash: '3 3'
			}
		);
	// Palisade mesophyll: tall cells packed with chloroplasts.
	const pal = d.part('palisade');
	if (pal)
		for (let x = X0 + 1; x < X1 - 10; x += 19) {
			d.rect(pal, x, L.pal + 2, 17, L.spg - L.pal - 4, 7, { tone: 'result', fill: 0.12, sw: 1.3 });
			for (let k = 0; k < 4; k++)
				cps.push(x + 4.5, L.pal + 10 + k * 13, x + 12.5, L.pal + 16 + k * 13);
		}
	// Epidermis: one layer of clear cells; the stoma opens in the lower one.
	const cells = (p: SVGElement, y0: number, y1: number, gapAt?: number) => {
		for (let x = X0; x < X1 - 1; x += 23.75) {
			if (gapAt !== undefined && Math.abs(x + 11.9 - gapAt) < 22) continue;
			d.rect(p, x + 0.5, y0, 22.75, y1 - y0, 3, { tone: 'teal', fill: 0.06, sw: 1.3 });
		}
	};
	const chl = d.part('chloroplasts');
	if (chl)
		for (let i = 0; i < cps.length; i += 2)
			d.circle(chl, cps[i]!, cps[i + 1]!, 2.8, { tone: 'result', fill: 0.8, sw: 0.8 });
	const ue = d.part('upperEpidermis');
	if (ue) cells(ue, L.ue, L.pal);
	const le = d.part('lowerEpidermis');
	if (le) {
		cells(le, L.le, L.le1, STOMA_X);
		// The cells beside the guard cells.
		d.rect(le, STOMA_X - 34, L.le, 12, L.le1 - L.le, 3, { tone: 'teal', fill: 0.06, sw: 1.3 });
		d.rect(le, STOMA_X + 22, L.le, 12, L.le1 - L.le, 3, { tone: 'teal', fill: 0.06, sw: 1.3 });
	}
	const gc = d.part('guardCell');
	if (gc)
		for (const s of [-1, 1]) {
			const cx = STOMA_X + s * (9 + 4 * open);
			d.ellipse(gc, cx, (L.le + L.le1) / 2, 9 - 2 * open * 0.5, 10, {
				tone: 'result',
				fill: 0.3,
				sw: 1.6
			});
			d.circle(gc, cx, (L.le + L.le1) / 2, 2.6, { tone: 'result', fill: 0.9, sw: 0 });
		}
	const st = d.part('stoma');
	if (st) {
		const w = 1 + 4 * open;
		d.rect(st, STOMA_X - w, L.le + 2, 2 * w, L.le1 - L.le - 4, w, {
			tone: 'blue',
			fill: 0.12,
			stroke: 'none'
		});
	}
	const cut = d.part('cuticle');
	if (cut) {
		d.rect(cut, X0, L.cut, X1 - X0, L.ue - L.cut, 2, { tone: 'given', fill: 0.55, sw: 1 });
		d.path(
			cut,
			`M ${X0} ${L.le1 + 0.5} L ${STOMA_X - 22} ${L.le1 + 0.5} M ${STOMA_X + 22} ${L.le1 + 0.5} L ${X1} ${L.le1 + 0.5}`,
			{
				tone: 'given',
				fill: 0,
				sw: 3
			}
		);
	}
	// Vein (vascular bundle): xylem towards the upper surface, phloem below.
	const [vx, vy, vr] = VEIN;
	const vein = d.part('vein');
	if (vein) {
		d.circle(vein, vx, vy, vr, { tone: 'teal', fill: 0.08, sw: 1.6 });
		for (let i = 0; i < 12; i++) {
			const a = (i / 12) * Math.PI * 2;
			d.circle(vein, vx + (vr - 5) * Math.cos(a), vy + (vr - 5) * Math.sin(a), 5, {
				tone: 'teal',
				fill: 0.12,
				sw: 1
			});
		}
	}
	const xy = d.part('xylem');
	if (xy)
		for (const [dx, dy, rr] of [
			[-8, -9, 6],
			[6, -10, 5],
			[-1, 1, 4.5],
			[12, 0, 4],
			[-13, 2, 4]
		])
			d.circle(xy, vx + dx!, vy + dy!, rr!, { tone: 'blue', fill: 0.2, sw: 2.2 });
	const ph = d.part('phloem');
	if (ph)
		d.path(ph, `M ${vx - 16} ${vy + 9} Q ${vx} ${vy + 26} ${vx + 16} ${vy + 9} Z`, {
			tone: 'given',
			fill: 0.5,
			sw: 1.4
		});
	if (e.light) {
		const li = d.part('light');
		if (li)
			for (const lx of [-40, 20, 80])
				d.arrow(li, [lx - 30, -190, lx, L.cut - 8], 'given', { sw: 3 });
	}
	if (e.gases) {
		const ga = d.part('gases');
		if (ga) {
			d.arrow(ga, [STOMA_X, 150, STOMA_X, 50], 'muted', { sw: 2.6 });
			d.arrow(ga, [STOMA_X - 10, 70, STOMA_X - 60, 138], 'teal', { sw: 2.6 });
			d.arrow(ga, [STOMA_X + 10, 70, STOMA_X + 60, 138], 'blue', { sw: 2.6 });
		}
	}
}

function leafSectionText(d: Draw, e: LeafSectionEntity) {
	if (e.light && d.visible('light'))
		d.text(-120, -196, 'sunlight', { tone: 'given', strong: true });
	if (e.gases && d.visible('gases')) {
		d.text(STOMA_X, 166, 'CO₂ in', { tone: 'muted', strong: true });
		d.text(STOMA_X - 82, 152, 'O₂ out', { tone: 'teal', strong: true });
		d.text(STOMA_X + 86, 152, 'water vapour', { tone: 'blue', strong: true });
	}
}

const LS_CALLOUTS: Callout[] = [
	{ id: 'cuticle', text: 'waxy cuticle', to: [-176, -109], at: [-215, -140] },
	{ id: 'upperEpidermis', text: 'upper epidermis', to: [-178, -96], at: [-215, -106] },
	{ id: 'palisade', text: 'palisade mesophyll', to: [-174, -56], at: [-215, -68] },
	{ id: 'vein', text: 'vein', to: [-149, 18], at: [-215, -32] },
	{ id: 'xylem', text: 'xylem', to: [-128, 9], at: [-215, 0] },
	{ id: 'phloem', text: 'phloem', to: [-120, 33], at: [-215, 34] },
	{ id: 'lowerEpidermis', text: 'lower epidermis', to: [-176, 74], at: [-215, 76] },
	{ id: 'spongy', text: 'spongy mesophyll', to: [160, 10], at: [215, -10] },
	{ id: 'airSpace', text: 'air space', to: [STOMA_X + 6, 44], at: [215, 28] },
	{ id: 'stoma', text: 'stoma', to: [STOMA_X, 70], at: [215, 62] },
	{ id: 'guardCell', text: 'guard cell', to: [STOMA_X + 14, 80], at: [215, 100] },
	{ id: 'chloroplasts', text: 'chloroplast', to: [176, -48], at: [215, -52] }
];

export const leafSectionDef = defineBio(leafSectionSchema, {
	extent: (e) => ({
		x0: X0,
		y0: e.light ? -204 : L.cut,
		x1: X1,
		y1: e.gases ? 174 : L.cut1
	}),
	draw: (d, e) => {
		drawLeafSection(d, e);
		leafSectionText(d, e);
	},
	callouts: () => LS_CALLOUTS,
	captionY: (e) => (e.gases ? 194 : 112)
});

/** A cross-section through a dicot leaf, 380 × 200 at s = 1, centred on (x, y). */
export const leafSection = (
	x: number,
	y: number,
	o: Opts<typeof leafSectionSchema> = {}
): LeafSectionEntity => leafSectionDef.make({ x, y, ...o });

// ── stoma ─────────────────────────────────────────────────────────────

export const STOMA_PARTS = [
	'epidermis',
	'guardCell',
	'innerWall',
	'pore',
	'chloroplasts',
	'nucleus',
	'water'
] as const;

export const stomaSchema = z.object({
	type: z.literal('stoma'),
	...base,
	/** 0 closed (guard cells flaccid) to 1 open (turgid). Tweens. */
	open: z.number().default(1),
	/** Arrows for water entering (opening) or leaving (closing) the guard cells. */
	water: z.boolean().default(false)
});
export type StomaEntity = z.output<typeof stomaSchema>;

const SL = 70;
const poreW = (e: StomaEntity) => 3 + 23 * Math.max(0, Math.min(1, e.open));

function drawStoma(d: Draw, e: StomaEntity) {
	const w = poreW(e);
	const epi = d.part('epidermis');
	if (epi) {
		d.rect(epi, -150, -110, 300, 220, 14, { tone: 'teal', fill: 0.07, sw: 1.4 });
		// Wavy walls of the jigsaw-shaped epidermal cells.
		const rx0 = 0.75 * (w + 50) + 2;
		const wall = (pts: number[]) =>
			d.path(
				epi,
				`M ${pts[0]} ${pts[1]} Q ${pts[2]} ${pts[3]} ${pts[4]} ${pts[5]} T ${pts[6]} ${pts[7]}`,
				{
					tone: 'teal',
					fill: 0,
					sw: 1.4
				}
			);
		const ring = (a: number, rx: number, ry: number) => [rx * Math.cos(a), ry * Math.sin(a)];
		for (let i = 0; i < 8; i++) {
			const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
			const [x0, y0] = ring(a, rx0, SL + 2);
			const [x1, y1] = ring(a, rx0 + 44, SL + 26);
			const [mx, my] = ring(a + 0.12, (2 * rx0 + 44) / 2, SL + 14);
			wall([x0!, y0!, mx!, my!, (x0! + x1!) / 2, (y0! + y1!) / 2, x1!, y1!]);
		}
		const ringPts: number[] = [];
		for (let i = 0; i <= 32; i++) {
			const a = (i / 32) * Math.PI * 2;
			const k = 1 + 0.05 * Math.sin(i * 2.3);
			ringPts.push((rx0 + 44) * k * Math.cos(a), (SL + 26) * k * Math.sin(a));
		}
		d.path(epi, 'M ' + ringPts.join(' '), { tone: 'teal', fill: 0, sw: 1.4 });
		for (const deg of [0, 62, 118, 180, 242, 298]) {
			const a = (deg * Math.PI) / 180;
			const [x0, y0] = ring(a, rx0 + 44, SL + 26);
			const fx = Math.cos(a) * 400;
			const fy = Math.sin(a) * 400;
			const t = Math.min(Math.abs(150 / (fx || 1e-9)), Math.abs(110 / (fy || 1e-9)));
			const [x1, y1] = [fx * t, fy * t];
			const mx = (x0! + x1) / 2 + 6 * Math.sin(a * 3);
			const my = (y0! + y1) / 2 + 6 * Math.cos(a * 3);
			d.path(epi, `M ${x0} ${y0} Q ${mx} ${my} ${x1} ${y1}`, { tone: 'teal', fill: 0, sw: 1.4 });
		}
	}
	const pore = d.part('pore');
	if (pore)
		d.path(pore, `M 0 ${-SL} Q ${-2 * w} 0 0 ${SL} Q ${2 * w} 0 0 ${-SL} Z`, {
			tone: 'ink',
			fill: 0.1,
			stroke: 'none'
		});
	const gcOutline = (s: number) =>
		`M 0 ${-SL} Q ${-2 * w * s} 0 0 ${SL} C ${-s * (w + 50)} ${SL + 6} ${-s * (w + 50)} ${-SL - 6} 0 ${-SL} Z`;
	const gc = d.part('guardCell');
	if (gc) for (const s of [-1, 1]) d.path(gc, gcOutline(s), { tone: 'result', fill: 0.2, sw: 2 });
	const iw = d.part('innerWall');
	if (iw)
		for (const s of [-1, 1])
			d.path(iw, `M 0 ${-SL + 8} Q ${-2 * w * s} 0 0 ${SL - 8}`, {
				tone: 'result',
				fill: 0,
				sw: 5.5
			});
	const mid0 = 0.875 * w + 18.75;
	const mid30 = 0.749 * w + 17;
	const nu = d.part('nucleus');
	if (nu)
		for (const s of [-1, 1]) d.circle(nu, -s * mid0, 0, 7, { tone: 'unknown', fill: 0.4, sw: 1.4 });
	const ch = d.part('chloroplasts');
	if (ch)
		for (const s of [-1, 1])
			for (const [x, y] of [
				[mid30, -32],
				[mid30, 32],
				[mid0 + 4, -16],
				[mid0 + 4, 16]
			])
				d.ellipse(ch, -s * x!, y!, 5, 3.4, { tone: 'result', fill: 0.75, sw: 1 });
	if (e.water) {
		const wa = d.part('water');
		const inward = e.open >= 0.5;
		if (wa)
			for (const s of [-1, 1]) {
				const out: [number, number] = [-s * 132, -58];
				const inn: [number, number] = [-s * (mid0 + 10), -46];
				const [a, b] = inward ? [out, inn] : [inn, out];
				d.arrow(wa, [a[0], a[1], (a[0] + b[0]) / 2, -88, b[0], b[1]], 'blue', {
					sw: 2.6,
					curve: true
				});
			}
	}
}

const stomaCallouts = (e: StomaEntity): Callout[] => {
	const w = poreW(e);
	const mid0 = 0.875 * w + 18.75;
	const mid30 = 0.749 * w + 17;
	return [
		{ id: 'guardCell', text: 'guard cell', to: [-mid0, -48], at: [-190, -70] },
		{ id: 'innerWall', text: 'thick inner wall', to: [-w * 0.95, -6], at: [-190, -20] },
		{ id: 'chloroplasts', text: 'chloroplast', to: [-mid30, 32], at: [-190, 34] },
		{ id: 'epidermis', text: 'epidermal cell', to: [-118, 78], at: [-190, 84] },
		{ id: 'pore', text: 'stoma (pore)', to: [0, -40], at: [190, -70] },
		{ id: 'nucleus', text: 'nucleus', to: [mid0, 0], at: [190, 0] }
	];
};

export const stomaDef = defineBio(stomaSchema, {
	extent: () => ({ x0: -150, y0: -110, x1: 150, y1: 110 }),
	draw: drawStoma,
	callouts: stomaCallouts,
	captionY: () => 132
});

/** A stoma seen from below (surface view), 300 × 220 at s = 1. `open` 0–1 tweens. */
export const stoma = (x: number, y: number, o: Opts<typeof stomaSchema> = {}): StomaEntity =>
	stomaDef.make({ x, y, ...o });
