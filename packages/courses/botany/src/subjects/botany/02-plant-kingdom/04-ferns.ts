import type { Entity, Tone } from '@dfs/engine';
import { lifeCycle } from '@dfs/kit-bio-2d';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 02, ferns.
 * Fern fronds, sori, a sporangium with its annulus, the heart-shaped
 * prothallus and Azolla are drawn from polygons, segments and counters.
 * Colours: living green `result`, xylem `blue`, phloem `given`, sori and
 * sporangia `accent`, egg `unknown`.
 *
 * Facts (NCERT Class 11 ch. 3, “Pteridophytes”): first land plants with
 * xylem and phloem; cool, damp, shady places; main plant body a sporophyte
 * with true root, stem and leaves; sporangia make spores by meiosis; spores
 * grow into a small, free-living, mostly photosynthetic thalloid
 * gametophyte, the prothallus; water carries the antherozoids to the
 * archegonium; the zygote grows into the sporophyte. Examples Dryopteris,
 * Pteris, Adiantum (ferns), Equisetum (horsetail), Selaginella, Lycopodium.
 * Fern sporangium: a ring of thick-walled cells (annulus) dries, tears the
 * wall open and flings the spores (Raven). Carboniferous (about 359–299
 * million years ago) coal swamps: giant clubmosses (Lepidodendron), giant
 * horsetails (Calamites) and tree ferns; much of the coal of Europe and North
 * America formed then. Azolla (a water fern) carries the nitrogen-fixing
 * cyanobacterium Anabaena in its leaves and is used as a biofertiliser in
 * rice fields.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const GREEN: Tone = 'result';
const SORUS: Tone = 'accent';

// ── Drawing helpers ─────────────────────────────────────────────────────────
function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

function lens(b: Pt, t: Pt, w: number): number[] {
	const dx = t[0] - b[0];
	const dy = t[1] - b[1];
	const len = Math.hypot(dx, dy) || 1;
	const nx = (-dy / len) * (w / 2);
	const ny = (dx / len) * (w / 2);
	const pts: number[] = [];
	for (let i = 0; i <= 6; i++) {
		const s = Math.sin((Math.PI * i) / 6);
		pts.push(b[0] + (dx * i) / 6 + nx * s, b[1] + (dy * i) / 6 + ny * s);
	}
	for (let i = 5; i >= 1; i--) {
		const s = Math.sin((Math.PI * i) / 6);
		pts.push(b[0] + (dx * i) / 6 - nx * s, b[1] + (dy * i) / 6 - ny * s);
	}
	return pts;
}

/** A frond: a straight rachis from base to tip with pairs of leaflets (pinnae). */
function frond(id: string, b: Pt, t: Pt, pairs = 9, reach = 60, tone: Tone = GREEN): Entities {
	const out: Entities = {
		[`${id}r`]: segment(b[0], b[1], t[0], t[1], { tone, width: 2.4 })
	};
	const dx = t[0] - b[0];
	const dy = t[1] - b[1];
	const len = Math.hypot(dx, dy) || 1;
	const ux = dx / len;
	const uy = dy / len;
	for (let i = 0; i < pairs; i++) {
		const u = 0.18 + (0.8 * i) / pairs;
		const p: Pt = [b[0] + dx * u, b[1] + dy * u];
		const r = reach * Math.sin(Math.PI * (0.25 + 0.75 * (1 - u)));
		[-1, 1].forEach((side) => {
			// Leaflet direction: sideways from the rachis, tilted towards the tip.
			const vx = -uy * side * 0.85 + ux * 0.5;
			const vy = ux * side * 0.85 + uy * 0.5;
			out[`${id}p${i}${side > 0 ? 'a' : 'b'}`] = polygon(
				lens(p, [p[0] + vx * r, p[1] + vy * r], Math.max(7, r * 0.28)),
				{ tone, fill: 0.45, width: 1.1 }
			);
		});
	}
	return out;
}

/** A coiled young frond (fiddlehead). */
function fiddle(id: string, x: number, by: number, h: number): Entities {
	const pts: number[] = [x, by, x + 2, by - h * 0.6];
	for (let i = 0; i <= 16; i++) {
		const a = Math.PI + (i / 16) * Math.PI * 2.2;
		const r = 16 * (1 - i / 22);
		pts.push(x + 16 + r * Math.cos(a), by - h * 0.8 + r * Math.sin(a));
	}
	return { [id]: polygon(pts, { tone: GREEN, open: true, width: 2.6 }) };
}

/** A whole fern: underground rhizome, roots, three fronds and a fiddlehead. */
function fern(id: string, x: number, ground: number, k: number, pipes = false): Entities {
	const out: Entities = {
		[`${id}rh`]: polygon(
			[
				x - 90 * k,
				ground + 20 * k,
				x + 90 * k,
				ground + 16 * k,
				x + 90 * k,
				ground + 28 * k,
				x - 90 * k,
				ground + 32 * k
			],
			{ tone: 'accent', fill: 0.45, width: 1.5 }
		),
		...frond(`${id}f0`, [x - 20 * k, ground + 18 * k], [x - 130 * k, ground - 250 * k], 8, 55 * k),
		...frond(`${id}f1`, [x, ground + 18 * k], [x + 10 * k, ground - 300 * k], 9, 60 * k),
		...frond(`${id}f2`, [x + 25 * k, ground + 18 * k], [x + 140 * k, ground - 240 * k], 8, 55 * k),
		...fiddle(`${id}fd`, x + 55 * k, ground + 16 * k, 80 * k)
	};
	[-70, -30, 20, 70].forEach((dx, i) => {
		out[`${id}rt${i}`] = polygon(
			[
				x + dx * k,
				ground + 28 * k,
				x + (dx - 8) * k,
				ground + 50 * k,
				x + (dx + 4) * k,
				ground + 72 * k
			],
			{ tone: 'muted', open: true, width: 1.5 }
		);
	});
	if (pipes) {
		// Xylem (blue) and phloem (amber) run along the rhizome and up a frond.
		out[`${id}xy`] = polygon(
			[x - 85 * k, ground + 22 * k, x - 3 * k, ground + 22 * k, x + 5 * k, ground - 290 * k],
			{ tone: 'blue', open: true, width: 3 }
		);
		out[`${id}ph`] = polygon(
			[x - 85 * k, ground + 27 * k, x + 4 * k, ground + 27 * k, x + 12 * k, ground - 280 * k],
			{ tone: 'given', open: true, width: 3 }
		);
	}
	return out;
}

/** The underside of one leaflet with two rows of sori. */
function underside(id: string, cx: number, cy: number, w: number, sori: boolean): Entities {
	const out: Entities = {
		[`${id}lf`]: polygon(lens([cx - w / 2, cy], [cx + w / 2, cy], w * 0.36), {
			tone: GREEN,
			fill: 0.3,
			width: 1.8
		}),
		[`${id}mid`]: segment(cx - w / 2, cy, cx + w / 2, cy, { tone: GREEN, width: 2 })
	};
	if (sori)
		for (let i = 0; i < 6; i++) {
			const x = cx - w * 0.33 + (i * w * 0.66) / 5;
			const off = w * 0.08 * Math.sin(Math.PI * (0.2 + (0.6 * i) / 5));
			out[`${id}s${i}a`] = counter(x, cy - 12 - off, { r: 7, tone: SORUS });
			out[`${id}s${i}b`] = counter(x, cy + 12 + off, { r: 7, tone: SORUS });
		}
	return out;
}

/** One sporangium on a stalk, with its annulus (a ring of thick cells) and spores. */
const SPORE_IN: Pt[] = [
	[-12, -6],
	[0, -12],
	[12, -6],
	[-8, 6],
	[6, 8],
	[0, -1]
];
const SPORE_OUT: Pt[] = [
	[-150, -70],
	[-60, -150],
	[80, -140],
	[-170, 40],
	[150, -40],
	[120, 60]
];

function sporangium(id: string, cx: number, cy: number, open: boolean): Entities {
	const out: Entities = {
		[`${id}stalk`]: segment(cx, cy + 34, cx, cy + 100, { tone: SORUS, width: 3 }),
		[`${id}wall`]: polygon(
			open
				? [
						cx - 30,
						cy,
						cx - 22,
						cy + 26,
						cx,
						cy + 34,
						cx + 22,
						cy + 26,
						cx + 30,
						cy,
						cx + 6,
						cy + 6,
						cx - 6,
						cy + 6
					]
				: ell(cx, cy, 30, 34, 24),
			{ tone: SORUS, fill: 0.15, width: 1.8 }
		)
	};
	// The annulus: thick cells over the top; when open it is bent back.
	for (let i = 0; i < 9; i++) {
		const a = open ? Math.PI * (1.15 + (i / 8) * 0.7) : Math.PI * (0.95 + (i / 8) * 1.1);
		const r = open ? 46 : 34;
		const oy = open ? -18 : 0;
		out[`${id}an${i}`] = counter(cx + r * Math.cos(a), cy + oy + r * Math.sin(a), {
			r: 5,
			tone: SORUS
		});
	}
	(open ? SPORE_OUT : SPORE_IN).forEach(([dx, dy], i) => {
		out[`${id}sp${i}`] = counter(cx + dx, cy + dy, { r: 4.5, tone: 'ink' });
	});
	return out;
}

/** The heart-shaped prothallus, notch at the top. */
function prothallus(id: string, cx: number, cy: number, k: number): Entities {
	const heart: number[] = [];
	for (let i = 0; i <= 40; i++) {
		const t = (i / 40) * Math.PI * 2;
		const x = 16 * Math.sin(t) ** 3;
		const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
		heart.push(cx + x * 6 * k, cy - y * 6 * k);
	}
	const out: Entities = {
		[`${id}h`]: polygon(heart, { tone: GREEN, fill: 0.35, width: 1.8 })
	};
	[-30, -12, 8, 26].forEach((dx, i) => {
		out[`${id}rz${i}`] = polygon(
			[cx + dx * k, cy + 70 * k, cx + (dx - 4) * k, cy + 95 * k, cx + (dx + 3) * k, cy + 115 * k],
			{ tone: 'muted', open: true, width: 1.4 }
		);
	});
	return out;
}

const callout = (
	id: string,
	from: Pt,
	to: Pt,
	s: string,
	anchor: 'start' | 'end' = 'start',
	tone?: Tone
): Entities => ({
	[`${id}Ln`]: segment(from[0], from[1], to[0], to[1], { width: 1.3, tone: 'muted' }),
	[`${id}L`]: text(to[0] + (anchor === 'start' ? 6 : -6), to[1], s, {
		size: 16,
		anchor,
		...(tone ? { tone } : {})
	})
});

// ── Step 1: the brown dots ──────────────────────────────────────────────────
function dots(): Entities {
	return {
		...frond('fr', [180, 420], [190, 60], 10, 85),
		...underside('u', 560, 220, 340, true),
		zoom: segment(250, 200, 385, 220, { tone: 'muted', width: 1.4, dashed: true }),
		uL: text(560, 320, 'underside of one leaflet', { size: 16 }),
		q: text(560, 90, '?', { size: 40, tone: 'unknown' }),
		no: text(560, 380, 'no flowers, no seeds', { size: 16, tone: 'muted' })
	};
}

// ── Step 2: pipes ───────────────────────────────────────────────────────────
function pipes(): Entities {
	return {
		soil: rect(120, 330, 420, 90, { tone: 'accent', fill: 0.12, width: 1.2 }),
		...fern('fn', 320, 330, 0.95, true),
		...callout('xy', [325, 150], [560, 120], 'xylem: carries water up', 'start', 'blue'),
		...callout('ph', [337, 200], [560, 190], 'phloem: carries food', 'start', 'given'),
		...callout('rh', [400, 352], [540, 350], 'rhizome: underground stem'),
		...callout('rt', [390, 395], [540, 400], 'true roots')
	};
}

// ── Step 3: standing tall ───────────────────────────────────────────────────
function tall(): Entities {
	const out: Entities = {
		ground: segment(40, 400, 760, 400, { tone: 'accent', width: 3 }),
		trunk: polygon([520, 400, 548, 400, 542, 140, 526, 140], {
			tone: 'accent',
			fill: 0.45,
			width: 1.5
		}),
		...frond('t0', [534, 142], [380, 60], 8, 40),
		...frond('t1', [534, 142], [690, 60], 8, 40),
		...frond('t2', [534, 142], [620, 250], 7, 36),
		...frond('t3', [534, 142], [440, 240], 7, 36),
		person: counter(660, 365, { r: 34, style: 'person' }),
		personL: text(660, 420, 'a person', { size: 15, tone: 'muted' }),
		treeL: text(534, 420, 'a tree fern', { size: 15 }),
		moss: polygon(ell(150, 396, 26, 6), { tone: GREEN, fill: 0.7, width: 1.2 }),
		mossL: text(150, 375, 'moss', { size: 15 }),
		mossH: text(150, 420, 'a few cm', { size: 15, tone: 'muted' }),
		info: panel(
			40,
			60,
			290,
			[
				'Xylem walls are stiff with lignin',
				'Pipes lift water metres high',
				'So: true roots, stems, leaves'
			],
			{
				title: 'Pipes let ferns stand tall',
				size: 15
			}
		)
	};
	return out;
}

// ── Steps 4–5: sori and sporangia ───────────────────────────────────────────
function sori(open: boolean): Entities {
	const out: Entities = {
		...underside('u', 180, 220, 280, true),
		// Ring the last sorus of the upper row (same position as in underside()).
		ring: polygon(ell(180 + 280 * 0.33, 208 - 280 * 0.08 * Math.sin(Math.PI * 0.8), 14, 14), {
			tone: 'unknown',
			fill: 0,
			width: 2
		}),
		zoomA: segment(286, 190, 500, 150, { tone: 'muted', width: 1.2, dashed: true }),
		...sporangium('sg', 560, 200, open),
		sgL: text(
			560,
			345,
			open ? 'it dries, snaps open and flings the spores' : 'one sporangium, full of spores',
			{
				size: 16
			}
		),
		uL: text(180, 320, 'each brown dot: a sorus', { size: 16 })
	};
	if (!open) {
		out.anL = text(650, 140, 'annulus', { size: 16, tone: SORUS, anchor: 'start' });
		out.anLn = segment(645, 140, 595, 175, { width: 1.3, tone: 'muted' });
	}
	return out;
}

// ── Steps 6–7: prothallus ───────────────────────────────────────────────────
function proth(stage: 0 | 1): Entities {
	const out: Entities = {
		soil: rect(80, 300, 640, 110, { tone: 'accent', fill: 0.15, width: 1.2 }),
		film: rect(80, 280, 640, 22, { tone: 'blue', fill: stage === 0 ? 0.3 : 0.12, width: 0 }),
		...prothallus('pr', 300, 200, stage === 0 ? 1 : 0.8),
		size: text(300, 395, 'real size: a few millimetres', { size: 15, tone: 'muted' })
	};
	if (stage === 0) {
		out.anth0 = counter(260, 250, { r: 6, tone: 'given' });
		out.anth1 = counter(285, 262, { r: 6, tone: 'given' });
		out.arch0 = counter(300, 150, { r: 7, tone: 'unknown' });
		out.arch1 = counter(318, 160, { r: 7, tone: 'unknown' });
		out.sw0 = counter(420, 230, { r: 4, tone: 'ink' });
		out.sw1 = counter(445, 205, { r: 4, tone: 'ink' });
		out.swA = segment(455, 195, 340, 160, { arrow: 'end', width: 2, tone: 'blue' });
		Object.assign(
			out,
			callout('an', [262, 250], [470, 300], 'antheridia: sperm'),
			callout('ar', [318, 160], [470, 110], 'archegonia: eggs', 'start', 'unknown')
		);
		out.prL = text(560, 220, 'prothallus', { size: 18, tone: GREEN });
		out.wL = text(560, 252, 'sperm swim in a water film', { size: 15, tone: 'blue' });
	} else {
		Object.assign(out, frond('yf', [305, 175], [360, 50], 5, 34), {
			yr: polygon([305, 190, 300, 260, 310, 330], { tone: 'muted', open: true, width: 2 }),
			prL: text(560, 220, 'prothallus withers', { size: 16, tone: 'muted' }),
			yfL: text(560, 90, 'young fern: the sporophyte', { size: 17, tone: GREEN }),
			yrL: text(560, 330, 'its first root', { size: 15 })
		});
	}
	return out;
}

// ── Step 8: the cycle ───────────────────────────────────────────────────────
const STAGES = [
	'fern plant (2n)',
	'spores (n)',
	'prothallus (n)',
	'sperm and egg (n)',
	'zygote (2n)',
	'young fern (2n)'
];

function cycle(active: number): Entities {
	return {
		c: lifeCycle(400, 190, STAGES, { title: 'fern', active, rx: 240, ry: 130 }),
		moss: text(400, 380, 'moss: the plant you see is the gametophyte (n)', {
			size: 15,
			tone: 'muted'
		}),
		fern: text(400, 408, 'fern: the plant you see is the sporophyte (2n)', {
			size: 16,
			tone: GREEN
		})
	};
}

// ── Step 10: coal ───────────────────────────────────────────────────────────
function coal(): Entities {
	return {
		swamp: rect(40, 300, 330, 30, { tone: 'blue', fill: 0.25, width: 1 }),
		club: polygon([90, 300, 100, 300, 98, 120, 92, 120], { tone: 'accent', fill: 0.4, width: 1.2 }),
		clubTop: polygon(ell(95, 110, 30, 18), { tone: GREEN, fill: 0.5, width: 1.2 }),
		horse: segment(190, 300, 190, 150, { tone: GREEN, width: 5 }),
		...[0, 1, 2, 3, 4].reduce<Entities>((o, i) => {
			const y = 280 - i * 30;
			o[`hw${i}`] = segment(172, y - 8, 208, y - 8, { tone: GREEN, width: 2 });
			return o;
		}, {}),
		...frond('tf0', [300, 160], [240, 100], 5, 24),
		...frond('tf1', [300, 160], [360, 100], 5, 24),
		tfT: polygon([296, 300, 304, 300, 302, 160, 298, 160], {
			tone: 'accent',
			fill: 0.4,
			width: 1.2
		}),
		swL: text(205, 360, 'swamp forest, about 300–360', { size: 15 }),
		swL2: text(205, 382, 'million years ago', { size: 15 }),
		arrow: segment(390, 230, 470, 230, { arrow: 'end', width: 3, tone: 'muted' }),
		arrowL: text(430, 200, 'buried', { size: 15, tone: 'muted' }),
		rock0: rect(490, 100, 270, 60, { tone: 'muted', fill: 0.15, width: 1.2 }),
		rock1: rect(490, 160, 270, 60, { tone: 'given', fill: 0.15, width: 1.2 }),
		seam: rect(490, 220, 270, 40, { tone: 'ink', fill: 0.75, width: 1.2 }),
		rock2: rect(490, 260, 270, 60, { tone: 'muted', fill: 0.15, width: 1.2 }),
		seamL: text(625, 345, 'a coal seam', { size: 16 })
	};
}

// ── Step 11: Azolla ─────────────────────────────────────────────────────────
function azolla(): Entities {
	const out: Entities = {
		water: rect(40, 230, 720, 170, { tone: 'blue', fill: 0.18, width: 1.2 }),
		air: text(150, 70, 'nitrogen gas from the air', { size: 15, tone: 'muted' }),
		airA: segment(150, 90, 230, 200, { arrow: 'end', width: 2.2, tone: 'muted' }),
		aL: text(260, 420, 'Azolla, a water fern', { size: 15 }),
		zoom: polygon(ell(560, 140, 150, 80, 30), { tone: GREEN, fill: 0.08, width: 1.6 }),
		zoomLn: segment(405, 224, 440, 190, { tone: 'muted', width: 1.4, dashed: true }),
		zL: text(560, 245, 'inside its leaves: Anabaena', { size: 15 }),
		zL2: text(560, 268, 'turns nitrogen into fertiliser', { size: 15, tone: 'result' })
	};
	// Floating Azolla: small rosettes on the water.
	[120, 190, 260, 330, 400].forEach((x, i) => {
		out[`az${i}`] = polygon(ell(x, 230, 26, 9), { tone: GREEN, fill: 0.6, width: 1.2 });
	});
	// Rice plants.
	[70, 740].forEach((x, i) => {
		out[`rice${i}a`] = segment(x, 400, x - 18, 160, { tone: GREEN, width: 2.4 });
		out[`rice${i}b`] = segment(x, 400, x + 4, 150, { tone: GREEN, width: 2.4 });
		out[`rice${i}c`] = segment(x, 400, x + 22, 170, { tone: GREEN, width: 2.4 });
	});
	// Anabaena: chains of beads inside the zoomed leaf.
	for (let c = 0; c < 3; c++)
		for (let i = 0; i < 7; i++)
			out[`ab${c}_${i}`] = counter(470 + i * 22 + c * 12, 110 + c * 28, {
				r: 8,
				tone: i === 3 ? 'teal' : 'blue'
			});
	return out;
}

// ── Step 12 (recap) ─────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		soil: rect(60, 330, 340, 76, { tone: 'accent', fill: 0.12, width: 1.2 }),
		...fern('fn', 230, 330, 0.85, true),
		...prothallus('pr', 600, 230, 0.7),
		fnL: text(230, 418, 'sporophyte (2n): the fern', { size: 15, tone: GREEN }),
		prL: text(600, 340, 'gametophyte (n): prothallus', { size: 15, tone: GREEN })
	};
}

const DONE = { pipes: 'yes', seen: 'sporophyte (2n)', water: 'fertilisation' };

const lesson: LessonInput = {
	id: 'ferns',
	title: 'Ferns: the first plants with plumbing',
	summary:
		'Brown dots line the underside of a fern leaf, but ferns have no flowers or seeds. Follow a spore to a tiny heart-shaped plant and back, and see what pipes did for plants.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['mosses'],
	metrics: [
		{ key: 'pipes', label: 'Xylem and phloem' },
		{ key: 'seen', label: 'Fern you see is the' },
		{ key: 'water', label: 'Still needs water for' }
	],
	goals: [
		{ text: 'Explain what xylem and phloem let ferns do', step: 3 },
		{ text: 'Say what sori and sporangia are', step: 4 },
		{ text: 'Describe the prothallus and why it needs water', step: 6 },
		{ text: 'Compare the fern and moss life cycles', step: 8 }
	],
	steps: [
		{
			short: 'Brown dots',
			chapter: 'problem',
			title: 'How does a fern make a new fern?',
			body: [
				'Turn over a fern leaf and you will often see rows of brown dots. Many people think they are insect eggs or a disease.',
				'A fern has no flowers and makes no seeds. Yet ferns have spread across the world for hundreds of millions of years. <b>How does a fern make a new fern, and what are the dots?</b>'
			],
			changes: ['+ a fern frond', '+ the underside of one leaflet with brown dots', '+ a “?”'],
			metrics: { pipes: '?', seen: '?', water: '?' },
			scene: { entities: dots() }
		},
		{
			short: 'Pipes inside',
			chapter: 'explore',
			title: 'Ferns have pipes',
			body: [
				'Cut a fern stalk and you will find a pattern of tiny tubes. Ferns have <b>xylem</b>, tubes that carry water and minerals up from the roots, and <b>phloem</b>, tubes that carry food made in the leaves to every other part.',
				'Together they are called <b>vascular tissue</b>. Ferns and their relatives, the <b>pteridophytes</b>, were the first land plants to have it.'
			],
			callout: {
				kind: 'tip',
				text: 'Many fern stems grow along or under the ground as a <b>rhizome</b>. What you see above ground are its leaves, called <b>fronds</b>. Young fronds unroll from tight coils.'
			},
			changes: [
				'− the frond and leaflet',
				'+ a whole fern with rhizome and roots',
				'+ xylem (blue) and phloem (amber)'
			],
			metrics: { pipes: 'yes', seen: '?', water: '?' },
			scene: { entities: pipes() }
		},
		{
			short: 'Standing tall',
			chapter: 'insight',
			title: 'Pipes let a plant stand tall',
			body: [
				'The walls of xylem tubes are stiffened with <b>lignin</b>, a tough substance also found in wood. So the pipes carry water a long way and also hold the plant up.',
				'With pipes, ferns have <b>true roots, stems and leaves</b>. Tree ferns in warm, wet forests stand several metres tall, while a moss stays a few centimetres high.'
			],
			changes: ['− the fern', '+ a tree fern next to a person', '+ a moss for comparison'],
			metrics: { pipes: 'yes', seen: '?', water: '?' },
			scene: { entities: tall() }
		},
		{
			short: 'Sori',
			chapter: 'explore',
			title: 'The dots are spore factories',
			body: [
				'Each brown dot is a <b>sorus</b> (plural <b>sori</b>), a cluster of tiny stalked capsules called <b>sporangia</b>. Inside each sporangium, cells divide by meiosis to make <b>spores</b>.',
				'A spore is a single cell with a tough coat. It is so small and light that air currents can carry it for long distances.'
			],
			callout: {
				kind: 'warn',
				text: 'The dots are not a disease or insect eggs. They are a healthy fern reproducing.'
			},
			changes: ['~ the leaflet moves left', '+ one sporangium, enlarged, with its annulus'],
			metrics: { pipes: 'yes', seen: '?', water: '?' },
			scene: { entities: sori(false) }
		},
		{
			short: 'Catapult',
			chapter: 'explore',
			title: 'A catapult made of cells',
			body: [
				'Along the top of each sporangium runs a ring of thick-walled cells, the <b>annulus</b>. As the ripe sporangium dries, the annulus shrinks and pulls the wall open.',
				'Then it snaps back and flings the spores out into the air.'
			],
			changes: ['~ the sporangium splits and its annulus bends back', '~ the spores fly out'],
			metrics: { pipes: 'yes', seen: '?', water: '?' },
			scene: { entities: sori(true) }
		},
		{
			short: 'Prothallus',
			chapter: 'explore',
			title: 'A tiny heart on damp ground',
			body: [
				'A spore that lands on damp soil grows into a flat, green, heart-shaped plant only a few millimetres across, the <b>prothallus</b>. It makes its own food and holds on with rhizoids.',
				'On its underside it makes sperm in <b>antheridia</b> and eggs in <b>archegonia</b>. As in mosses, the sperm must swim to the egg through a film of water.'
			],
			changes: [
				'− the leaflet and sporangium',
				'+ the prothallus on wet soil',
				'+ antheridia, archegonia and swimming sperm'
			],
			metrics: { pipes: 'yes', seen: '?', water: 'fertilisation' },
			scene: { entities: proth(0) }
		},
		{
			short: 'A new fern',
			chapter: 'explore',
			title: 'The young fern takes over',
			body: [
				'The fertilised egg, a zygote, grows into a young fern with its own first leaf and root. Soon it can feed itself, and the prothallus withers away.',
				'So the big fern you see grew from a zygote. It is the <b>sporophyte</b>, with two sets of chromosomes (2n). The prothallus was the <b>gametophyte</b> (n).',
				'That answers the opening question: the brown dots release spores, a spore grows into a prothallus, and a new fern grows from a fertilised egg on the prothallus.'
			],
			changes: ['~ the prothallus shrinks', '+ a young frond and root growing out of it'],
			metrics: { pipes: 'yes', seen: 'sporophyte (2n)', water: 'fertilisation' },
			scene: { entities: proth(1) }
		},
		{
			short: 'The roles swap',
			chapter: 'derive',
			title: 'Ferns turn the moss cycle round',
			body: [
				'Mosses and ferns both have two generations taking turns. In a moss the main plant is the <b>gametophyte</b>, and the sporophyte lives on top of it. In a fern the main plant is the <b>sporophyte</b>; the gametophyte is the small prothallus. From ferns onwards, the sporophyte is always the plant you see.',
				'Pipes freed the fern sporophyte to grow tall. But the prothallus is thin and tiny, and its sperm must swim. So most ferns still grow best in cool, damp, shady places.'
			],
			callout: {
				kind: 'warn',
				text: 'A spore is not a seed. A spore is one cell with only a tiny food reserve and no embryo inside. A seed holds a tiny plant and its food.'
			},
			changes: ['− the drawings', '+ the fern life cycle as a ring', '+ moss and fern compared'],
			metrics: DONE,
			scene: { entities: cycle(0) }
		},
		{
			short: 'Forests to coal',
			chapter: 'insight',
			title: 'Forests that became coal',
			body: [
				'About 300 to 360 million years ago, swamp forests covered vast wet lowlands near the equator. Many of their trees were giant pteridophytes: clubmosses and horsetails as tall as trees, and tree ferns.',
				'Dead trunks fell into the swamps, were buried and, over millions of years, squeezed and heated into <b>coal</b>. Much of the coal of Europe and North America formed this way. The period is named the Carboniferous, “coal-bearing”.'
			],
			changes: ['− the ring', '+ an ancient swamp forest', '+ rock layers with a coal seam'],
			metrics: DONE,
			scene: { entities: coal() }
		},
		{
			short: 'Azolla',
			chapter: 'technique',
			title: 'A fern that feeds rice',
			body: [
				'<i>Azolla</i> is a tiny fern that floats on water. Inside its leaves live chains of <i>Anabaena</i>, a cyanobacterium that takes nitrogen gas from the air and turns it into compounds plants can use.',
				'Rice farmers in India and across Asia grow <i>Azolla</i> in their paddy fields as a natural fertiliser, a <b>biofertiliser</b>.'
			],
			changes: [
				'− coal',
				'+ a paddy field with floating Azolla',
				'+ Anabaena inside a leaf, enlarged'
			],
			metrics: DONE,
			scene: { entities: azolla() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Pteridophytes</b> (ferns, horsetails, clubmosses) were the first land plants with <b>xylem</b> and <b>phloem</b>, so they have true roots, stems and leaves.</li><li>The fern you see is the <b>sporophyte</b> (2n). Sori on its leaves hold <b>sporangia</b>, which make spores by meiosis.</li><li>A spore grows into the <b>prothallus</b>, the gametophyte (n). Its sperm still swim to the egg, so ferns need damp places.</li><li>Ancient pteridophyte forests became coal. <i>Azolla</i> with <i>Anabaena</i> fertilises rice.</li><li>NEET examples: <i>Dryopteris</i>, <i>Pteris</i>, <i>Adiantum</i>, <i>Equisetum</i>, <i>Selaginella</i>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: pines and cycads, whose pollen freed fertilisation from outside water.'
			},
			changes: ['− the paddy field', '+ the fern and its prothallus side by side'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'The rows of brown dots under a fern leaflet are…',
			choices: [
				{ text: 'a fungus disease' },
				{ text: 'sori: clusters of sporangia that make spores', correct: true },
				{ text: 'insect eggs' },
				{ text: 'seeds' }
			],
			explain: 'Each dot is a sorus, a group of sporangia in which spores are made by meiosis.'
		},
		{
			kind: 'choice',
			question: 'What did ferns have that mosses lack, letting them grow tall?',
			choices: [
				{ text: 'Flowers' },
				{ text: 'Seeds' },
				{ text: 'Rhizoids' },
				{ text: 'Xylem and phloem', correct: true }
			],
			explain: 'Lignified xylem carries water high and holds the plant up; phloem carries food.'
		},
		{
			kind: 'choice',
			question: 'Why do most ferns still grow in damp, shady places?',
			choices: [
				{ text: 'Their prothallus is thin and its sperm must swim to the egg', correct: true },
				{ text: 'Their spores can form only under water' },
				{ text: 'They cannot make food in sunlight' }
			],
			explain:
				'The fern sporophyte has pipes, but the tiny prothallus dries easily and fertilisation needs a film of water.'
		},
		{
			kind: 'choice',
			question: 'Why do rice farmers grow the water fern Azolla in their paddy fields?',
			choices: [
				{ text: 'It shades the water so weeds die' },
				{ text: 'Its spores kill insect pests' },
				{
					text: 'Anabaena inside it fixes nitrogen from the air, fertilising the field',
					correct: true
				},
				{ text: 'It pumps extra water into the field' }
			],
			explain:
				'Anabaena living in Azolla’s leaves turns nitrogen gas into compounds plants can use.'
		}
	]
};

export default lesson;
