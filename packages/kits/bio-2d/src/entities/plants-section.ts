import { z } from 'zod';
import { base, defineBio, type Callout, type Draw, type Opts } from '../draw';

/*
 * Transverse sections of a young stem and root, dicot or monocot.
 * Dicot stem: vascular bundles in a ring, phloem outside, cambium, xylem
 * towards the centre. Monocot stem: bundles scattered, no cambium. Dicot
 * root: a central xylem star with phloem between its arms. Monocot root:
 * a ring of xylem and phloem round a pith.
 */

const rad = (deg: number) => (deg * Math.PI) / 180;
const at = (r: number, deg: number): [number, number] => [
	r * Math.cos(rad(deg)),
	r * Math.sin(rad(deg))
];

/** Annular sector path between radii r0 < r1 and angles a0 < a1 (degrees). */
function sector(r0: number, r1: number, a0: number, a1: number) {
	const [x0, y0] = at(r1, a0);
	const [x1, y1] = at(r1, a1);
	const [x2, y2] = at(r0, a1);
	const [x3, y3] = at(r0, a0);
	const large = a1 - a0 > 180 ? 1 : 0;
	return `M ${x0} ${y0} A ${r1} ${r1} 0 ${large} 1 ${x1} ${y1} L ${x2} ${y2} A ${r0} ${r0} 0 ${large} 0 ${x3} ${y3} Z`;
}

/** Rings of small round cells between r0 and r1. */
function cellRings(
	d: Draw,
	p: SVGElement,
	r0: number,
	r1: number,
	size: number,
	tone: 'teal' | 'result' | 'muted'
) {
	for (let r = r0 + size; r <= r1 - size * 0.6; r += size * 2) {
		const n = Math.max(1, Math.floor((2 * Math.PI * r) / (size * 2.1)));
		for (let i = 0; i < n; i++) {
			const [x, y] = at(r, (i / n) * 360 + (r % 7) * 3);
			d.circle(p, x, y, size * 0.92, { tone, fill: 0.07, sw: 1 });
		}
	}
}

/** Epidermis: a ring of small brick-like cells. */
function epidermis(d: Draw, p: SVGElement, R: number, t: number) {
	d.circle(p, 0, 0, R, { tone: 'teal', fill: 0, sw: 2 });
	d.circle(p, 0, 0, R - t, { tone: 'teal', fill: 0, sw: 1.2 });
	const n = Math.round((2 * Math.PI * R) / 11);
	for (let i = 0; i < n; i++) {
		const [x0, y0] = at(R, (i / n) * 360);
		const [x1, y1] = at(R - t, (i / n) * 360);
		d.line(p, x0, y0, x1, y1, { tone: 'teal', sw: 1 });
	}
}

/** Xylem vessels: open circles with thick walls. */
const vessel = (d: Draw, p: SVGElement, x: number, y: number, r: number) =>
	d.circle(p, x, y, r, { tone: 'blue', fill: 0.15, sw: 2.2 });

// ── stemSection ───────────────────────────────────────────────────────

export const STEM_SECTION_PARTS = [
	'epidermis',
	'cortex',
	'groundTissue',
	'bundle',
	'phloem',
	'cambium',
	'xylem',
	'sheath',
	'pith'
] as const;

export const stemSectionSchema = z.object({
	type: z.literal('stemSection'),
	...base,
	kind: z.enum(['dicot', 'monocot']).default('dicot')
});
export type StemSectionEntity = z.output<typeof stemSectionSchema>;

const SR = 150;
const DICOT_BUNDLES = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => i * 45 + 22.5);

/** Monocot bundles: [r, angle, size]; more and smaller near the edge. */
const MONOCOT_BUNDLES: [number, number, number][] = [
	...Array.from({ length: 12 }, (_, i) => [126, i * 30 + 8, 0.75] as [number, number, number]),
	...Array.from({ length: 8 }, (_, i) => [92, i * 45 + 25, 0.95] as [number, number, number]),
	...Array.from({ length: 4 }, (_, i) => [52, i * 90 + 50, 1.05] as [number, number, number]),
	[10, 200, 1.05]
];

function monocotBundle(
	d: Draw,
	parts: Record<string, SVGElement | null>,
	r: number,
	deg: number,
	k: number
) {
	const [cx, cy] = at(r, deg);
	// Local frame: +x points outwards (towards the epidermis).
	const frame = (p: SVGElement) =>
		d.group(p, { transform: `translate(${cx} ${cy}) rotate(${deg}) scale(${k})` });
	if (parts.sheath)
		d.ellipse(frame(parts.sheath), 0, 0, 15, 12, { tone: 'muted', fill: 0.08, sw: 2.4 });
	if (parts.bundle)
		d.ellipse(frame(parts.bundle), 0, 0, 13, 10, { tone: 'teal', fill: 0.05, sw: 0.8 });
	if (parts.phloem)
		d.ellipse(frame(parts.phloem), 6, 0, 5, 6.5, { tone: 'given', fill: 0.55, sw: 1.2 });
	if (parts.xylem) {
		const g = frame(parts.xylem);
		vessel(d, g, -4, -6, 3.6);
		vessel(d, g, -4, 6, 3.6);
		vessel(d, g, -9, 0, 2.4);
	}
}

function drawStemSection(d: Draw, e: StemSectionEntity) {
	const dicot = e.kind === 'dicot';
	if (dicot) {
		const cor = d.part('cortex');
		if (cor) {
			d.circle(cor, 0, 0, SR - 7, { tone: 'result', fill: 0.06, stroke: 'none' });
			cellRings(d, cor, 120, SR - 7, 7, 'result');
		}
		const pith = d.part('pith');
		if (pith) {
			d.circle(pith, 0, 0, 74, { tone: 'muted', fill: 0.05, stroke: 'none' });
			cellRings(d, pith, 0, 74, 11, 'muted');
		}
		const bun = d.part('bundle');
		const ph = d.part('phloem');
		const xy = d.part('xylem');
		for (const a of DICOT_BUNDLES) {
			if (bun) d.path(bun, sector(74, 124, a - 15, a + 15), { tone: 'teal', fill: 0.06, sw: 1 });
			if (ph) d.path(ph, sector(106, 121, a - 12, a + 12), { tone: 'given', fill: 0.5, sw: 1.4 });
			if (xy) {
				d.path(xy, sector(78, 100, a - 11, a + 11), { tone: 'blue', fill: 0.07, sw: 1 });
				for (const [r, da, vr] of [
					[94, -6, 4.2],
					[94, 6, 4.2],
					[86, 0, 4],
					[85, -8, 2.8],
					[85, 8, 2.8],
					[80, -3, 2.4]
				])
					vessel(d, xy, ...at(r!, a + da!), vr!);
			}
		}
		const cam = d.part('cambium');
		if (cam) d.circle(cam, 0, 0, 103, { tone: 'result', fill: 0, sw: 1.8, dash: '5 3' });
	} else {
		const gt = d.part('groundTissue');
		if (gt) {
			d.circle(gt, 0, 0, SR - 7, { tone: 'result', fill: 0.05, stroke: 'none' });
			cellRings(d, gt, 0, SR - 9, 8, 'result');
		}
		const parts = {
			sheath: d.part('sheath'),
			bundle: d.part('bundle'),
			phloem: d.part('phloem'),
			xylem: d.part('xylem')
		};
		for (const [r, a, k] of MONOCOT_BUNDLES) monocotBundle(d, parts, r, a, k);
	}
	const ep = d.part('epidermis');
	if (ep) epidermis(d, ep, SR, 7);
}

const stemCallouts = (e: StemSectionEntity): Callout[] => {
	if (e.kind === 'dicot')
		return [
			{ id: 'epidermis', text: 'epidermis', to: at(147, 236), at: [-200, -120] },
			{ id: 'cortex', text: 'cortex', to: at(134, 213), at: [-200, -78] },
			{ id: 'phloem', text: 'phloem', to: at(114, 202.5), at: [-200, -36] },
			{ id: 'cambium', text: 'cambium', to: at(103, 180), at: [-200, 6] },
			{ id: 'xylem', text: 'xylem', to: at(88, 157.5), at: [-200, 48] },
			{ id: 'bundle', text: 'vascular bundle', to: at(118, 337.5), at: [200, -80] },
			{ id: 'pith', text: 'pith', to: [30, 18], at: [200, 40] }
		];
	return [
		{ id: 'epidermis', text: 'epidermis', to: at(147, 236), at: [-200, -120] },
		{ id: 'groundTissue', text: 'ground tissue', to: at(72, 180), at: [-200, -20] },
		{ id: 'bundle', text: 'vascular bundle', to: at(92, 295), at: [200, -110] },
		{ id: 'phloem', text: 'phloem', to: at(98, 25), at: [200, -10] },
		{ id: 'xylem', text: 'xylem', to: at(87, 29), at: [200, 40] },
		{ id: 'sheath', text: 'bundle sheath', to: at(67, 50), at: [200, 96] }
	];
};

export const stemSectionDef = defineBio(stemSectionSchema, {
	extent: () => ({ x0: -SR, y0: -SR, x1: SR, y1: SR }),
	draw: drawStemSection,
	callouts: stemCallouts,
	captionY: () => SR + 22
});

/** A transverse section of a young stem, 300 across at s = 1. */
export const stemSection = (
	x: number,
	y: number,
	kind: StemSectionEntity['kind'] = 'dicot',
	o: Opts<typeof stemSectionSchema> = {}
): StemSectionEntity => stemSectionDef.make({ x, y, kind, ...o });

// ── rootSection ───────────────────────────────────────────────────────

export const ROOT_SECTION_PARTS = [
	'rootHairs',
	'epidermis',
	'cortex',
	'endodermis',
	'pericycle',
	'xylem',
	'phloem',
	'pith',
	'water'
] as const;

export const rootSectionSchema = z.object({
	type: z.literal('rootSection'),
	...base,
	kind: z.enum(['dicot', 'monocot']).default('dicot'),
	/** An arrow for water from a root hair across the cortex to the xylem. */
	water: z.boolean().default(false)
});
export type RootSectionEntity = z.output<typeof rootSectionSchema>;

const RR = 132;
const HAIRS: [number, number][] = [
	[180, 44],
	[215, 36],
	[250, 30],
	[300, 34],
	[340, 40],
	[20, 34],
	[70, 30],
	[120, 36],
	[150, 30]
];

/** Endodermis radius per kind. */
const ENDO = { dicot: 54, monocot: 82 } as const;

function drawRootSection(d: Draw, e: RootSectionEntity) {
	const dicot = e.kind === 'dicot';
	const endo = ENDO[e.kind];
	const hairs = d.part('rootHairs');
	if (hairs)
		for (const [a, len] of HAIRS) {
			// A tube growing out of one epidermal cell, bending slightly, with a round tip.
			const [x0, y0] = at(RR - 3, a - 2.2);
			const [x1, y1] = at(RR - 3, a + 2.2);
			const tip = at(RR + len, a + 4);
			const mid = at(RR + len * 0.55, a);
			const ang = rad(a + 4);
			const [px, py] = [-Math.sin(ang) * 3.4, Math.cos(ang) * 3.4];
			d.path(
				hairs,
				`M ${x0} ${y0} Q ${mid[0] - px} ${mid[1] - py} ${tip[0] - px} ${tip[1] - py} A 3.4 3.4 0 0 1 ${tip[0] + px} ${tip[1] + py} Q ${mid[0] + px} ${mid[1] + py} ${x1} ${y1}`,
				{
					tone: 'teal',
					fill: 0.1,
					sw: 1.4
				}
			);
		}
	const cor = d.part('cortex');
	if (cor) {
		d.circle(cor, 0, 0, RR - 8, { tone: 'muted', fill: 0.05, stroke: 'none' });
		cellRings(d, cor, endo + 4, RR - 8, 8, 'muted');
	}
	const en = d.part('endodermis');
	if (en) {
		d.circle(en, 0, 0, endo + 4, { tone: 'accent', fill: 0, sw: 1.4 });
		d.circle(en, 0, 0, endo - 3, { tone: 'accent', fill: 0, sw: 1.4 });
		const n = Math.round((2 * Math.PI * endo) / 9);
		for (let i = 0; i < n; i++) {
			const [x0, y0] = at(endo + 4, (i / n) * 360);
			const [x1, y1] = at(endo - 3, (i / n) * 360);
			d.line(en, x0, y0, x1, y1, { tone: 'accent', sw: 1.4 });
		}
	}
	const peri = d.part('pericycle');
	if (peri) d.circle(peri, 0, 0, endo - 7, { tone: 'given', fill: 0, sw: 1.6, dash: '3 2' });
	const xy = d.part('xylem');
	const ph = d.part('phloem');
	if (dicot) {
		if (xy) {
			const arm = (a: number) => {
				const [ex, ey] = at(42, a);
				const [lx, ly] = at(10, a - 40);
				const [rx, ry] = at(10, a + 40);
				return `L ${lx} ${ly} L ${ex} ${ey} L ${rx} ${ry}`;
			};
			d.path(xy, `M 0 0 ${[45, 135, 225, 315].map(arm).join(' ')} Z`.replace('M 0 0 L', 'M'), {
				tone: 'blue',
				fill: 0.14,
				sw: 1.6
			});
			for (const a of [45, 135, 225, 315])
				for (const [r, vr] of [
					[36, 3.2],
					[26, 4.6],
					[14, 5.6]
				])
					vessel(d, xy, ...at(r!, a), vr!);
		}
		if (ph)
			for (const a of [0, 90, 180, 270])
				d.ellipse(ph, ...at(30, a), 7, 7, { tone: 'given', fill: 0.55, sw: 1.4 });
	} else {
		const pith = d.part('pith');
		if (pith) {
			d.circle(pith, 0, 0, 50, { tone: 'muted', fill: 0.05, stroke: 'none' });
			cellRings(d, pith, 0, 50, 9, 'muted');
		}
		for (let i = 0; i < 12; i++) {
			if (xy) vessel(d, xy, ...at(62, i * 30), 6);
			if (ph) d.ellipse(ph, ...at(68, i * 30 + 15), 5, 5, { tone: 'given', fill: 0.55, sw: 1.2 });
		}
	}
	const ep = d.part('epidermis');
	if (ep) epidermis(d, ep, RR, 7);
	if (e.water) {
		const w = d.part('water');
		if (w)
			d.arrow(
				w,
				dicot
					? [-174, 6, -140, 6, -120, -6, -100, 8, -80, -6, -62, 6, -36, 0]
					: [-174, 6, -140, 6, -120, -6, -104, 8, -88, -4, -66, 0],
				'blue',
				{ sw: 2.8 }
			);
	}
}

const rootCallouts = (e: RootSectionEntity): Callout[] => {
	const dicot = e.kind === 'dicot';
	const endo = ENDO[e.kind];
	const list: Callout[] = [
		{ id: 'rootHairs', text: 'root hair', to: at(RR + 28, 252), at: [-200, -150] },
		{ id: 'epidermis', text: 'epidermis', to: at(RR - 3, 232), at: [-200, -112] },
		{ id: 'cortex', text: 'cortex', to: at(RR - 28, 200), at: [-200, -62] },
		{ id: 'endodermis', text: 'endodermis', to: at(endo, 152), at: [-200, 60] },
		{ id: 'xylem', text: 'xylem', to: dicot ? at(36, 315) : at(62, 330), at: [200, -70] },
		{ id: 'phloem', text: 'phloem', to: dicot ? at(30, 0) : at(68, 15), at: [200, -10] },
		{ id: 'pericycle', text: 'pericycle', to: at(endo - 7, 30), at: [200, 50] }
	];
	if (!dicot) list.push({ id: 'pith', text: 'pith', to: [14, 22], at: [200, 104] });
	return list;
};

export const rootSectionDef = defineBio(rootSectionSchema, {
	extent: () => ({ x0: -RR - 46, y0: -RR - 40, x1: RR + 42, y1: RR + 38 }),
	draw: (d, e) => {
		drawRootSection(d, e);
		if (e.water && d.visible('water')) d.text(-150, 26, 'water', { tone: 'blue', strong: true });
	},
	callouts: rootCallouts,
	captionY: () => RR + 58
});

/** A transverse section of a young root with root hairs, about 350 across at s = 1. */
export const rootSection = (
	x: number,
	y: number,
	kind: RootSectionEntity['kind'] = 'dicot',
	o: Opts<typeof rootSectionSchema> = {}
): RootSectionEntity => rootSectionDef.make({ x, y, kind, ...o });
