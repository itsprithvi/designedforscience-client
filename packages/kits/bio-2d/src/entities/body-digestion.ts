import { z } from 'zod';
import { base, blob, defineBio, type Callout, type Draw, type Opts } from '../draw';
import { along, dotsAlong, routeArrow, solid, tube, type Route } from './body-draw';

/*
 * Digestion: the digestive system in a front view (the body's right side,
 * with the liver, appendix and ascending colon, is on the viewer's LEFT;
 * the stomach is on the viewer's right) and one villus of the small
 * intestine.
 */

// ── digestive system ──────────────────────────────────────────────────

export const DIGESTIVE_PARTS = [
	'mouth',
	'salivary',
	'oesophagus',
	'stomach',
	'liver',
	'gallBladder',
	'pancreas',
	'smallIntestine',
	'largeIntestine',
	'appendix',
	'rectum',
	'anus'
] as const;

export const digestiveSystemSchema = z.object({
	type: z.literal('digestiveSystem'),
	...base,
	/** A ball of food at this point of its journey, 0 (mouth) to 1 (anus). Tweens. Omit for none. */
	food: z.number().optional(),
	/** Faint outline of the torso. */
	outline: z.boolean().default(false)
});
export type DigestiveSystemEntity = z.output<typeof digestiveSystemSchema>;

const DIG_NAMES: Record<string, string> = {
	mouth: 'mouth',
	salivary: 'salivary glands',
	oesophagus: 'oesophagus',
	stomach: 'stomach',
	liver: 'liver',
	gallBladder: 'gall bladder',
	pancreas: 'pancreas',
	smallIntestine: 'small intestine',
	largeIntestine: 'large intestine',
	appendix: 'appendix',
	rectum: 'rectum',
	anus: 'anus'
};

const STOMACH = [
	30, -100, 62, -120, 102, -110, 122, -76, 118, -34, 96, -2, 56, 12, 18, 4, 6, -12, 32, -28, 52,
	-56, 40, -86
];
const LIVER = [
	-134, -112, -64, -126, 0, -120, 24, -108, 12, -90, -20, -72, -80, -58, -126, -64, -142, -88
];
const PANCREAS = [-14, 16, 30, 6, 84, 4, 112, 14, 96, 26, 40, 28, -8, 30];
const SMALL =
	'M 10 -8 Q -26 -8 -26 14 Q -26 34 4 36 Q 56 40 62 66 L -56 66 Q -76 66 -76 79 Q -76 92 -56 92 L 56 92 Q 76 92 76 105 Q 76 118 56 118 L -84 118 Q -96 118 -98 128';
const LARGE =
	'M -100 140 L -100 54 Q -100 46 -90 46 L 92 46 Q 102 46 102 56 L 102 128 Q 102 150 70 152 L 20 152 Q 0 152 0 166';
/** The journey of food (local polyline). */
const GUT: Route = {
	pts: [
		0, -188, 0, -122, 30, -98, 74, -84, 96, -50, 60, -8, 10, -8, -24, 14, 4, 36, 62, 66, -66, 66,
		-66, 92, 66, 92, 66, 118, -90, 118, -100, 132, -100, 50, 96, 46, 102, 130, 70, 152, 0, 158, 0,
		194
	]
};

function drawDigestive(d: Draw, e: DigestiveSystemEntity) {
	if (e.outline)
		d.path(
			d.group(),
			'M -32 -206 L -30 -168 Q -150 -160 -150 -118 L -146 120 Q -140 192 -60 204 L 60 204 Q 140 192 146 120 L 150 -118 Q 150 -160 30 -168 L 32 -206',
			{ tone: 'muted', fill: 0, sw: 1.6, dash: '6 5' }
		);
	// Parts are created in drawing order (each part's group is appended as it is made).
	const ap = d.part('appendix');
	if (ap) tube(ap, 'M -104 148 Q -112 162 -94 174', 'teal', 8);
	const si = d.part('smallIntestine');
	if (si) tube(si, SMALL, 'given', 15, 0.35);
	const re = d.part('rectum');
	if (re) tube(re, 'M 0 170 L 0 186', 'teal', 22, 0.4);
	const li = d.part('largeIntestine');
	if (li) {
		tube(li, LARGE, 'teal', 26);
		// Caecum: the pouch where the small intestine joins.
		solid(li, 'M -114 128 Q -116 150 -100 152 Q -86 150 -86 132 Z', 'teal', 0.3, { sw: 2 });
	}
	const an = d.part('anus');
	if (an) d.line(an, -9, 194, 9, 194, { tone: 'ink', sw: 4 });
	const pa = d.part('pancreas');
	if (pa) solid(pa, blob(PANCREAS, 0.8), 'unknown', 0.28, { sw: 2 });
	const oe = d.part('oesophagus');
	if (oe) tube(oe, 'M 0 -176 L 0 -122 Q 0 -104 34 -96', 'accent', 14);
	const st = d.part('stomach');
	if (st) {
		solid(st, blob(STOMACH, 0.9), 'accent', 0.3, { sw: 2.2 });
		// Folds (rugae) inside.
		d.path(st, 'M 70 -96 Q 84 -70 74 -40 M 94 -86 Q 104 -60 92 -30', {
			tone: 'accent',
			fill: 0,
			sw: 1.2,
			opacity: 0.7
		});
	}
	const lv = d.part('liver');
	if (lv) solid(lv, blob(LIVER, 0.85), 'error', 0.26, { sw: 2.2 });
	const gb = d.part('gallBladder');
	if (gb) {
		d.path(gb, 'M -40 -46 Q -24 -30 -10 -12', { tone: 'result', fill: 0, sw: 2.4 });
		d.ellipse(gb, -44, -52, 10, 15, { tone: 'result', fill: 0.45, sw: 2 }, -25);
	}
	const sa = d.part('salivary');
	if (sa)
		for (const k of [-1, 1]) {
			d.line(sa, k * 38, -184, k * 16, -190, { tone: 'blue', sw: 1.6 });
			d.ellipse(sa, k * 48, -182, 12, 8, { tone: 'blue', fill: 0.4, sw: 1.8 });
		}
	const mo = d.part('mouth');
	if (mo) {
		d.ellipse(mo, 0, -190, 22, 9, { tone: 'error', fill: 0.3, sw: 2 });
		d.line(mo, -18, -190, 18, -190, { tone: 'error', sw: 1.4 });
	}
	if (e.food !== undefined) {
		const [x, y] = along(GUT, e.food);
		d.circle(d.group(), x, y, 7, { tone: 'given', fill: 0.9, stroke: 'ink', sw: 1.6 });
	}
}

const DIG_CALLOUTS: Callout[] = [
	{ id: 'mouth', text: '', to: [-10, -197], at: [-200, -204] },
	{ id: 'liver', text: '', to: [-92, -96], at: [-200, -116] },
	{ id: 'gallBladder', text: '', to: [-48, -56], at: [-200, -56] },
	{ id: 'largeIntestine', text: '', to: [-100, 96], at: [-200, 70] },
	{ id: 'appendix', text: '', to: [-96, 172], at: [-200, 170] },
	{ id: 'salivary', text: '', to: [58, -182], at: [200, -190] },
	{ id: 'oesophagus', text: '', to: [2, -146], at: [200, -150] },
	{ id: 'stomach', text: '', to: [112, -64], at: [200, -90] },
	{ id: 'pancreas', text: '', to: [104, 16], at: [200, 6] },
	{ id: 'smallIntestine', text: '', to: [66, 92], at: [200, 84] },
	{ id: 'rectum', text: '', to: [6, 176], at: [200, 150] },
	{ id: 'anus', text: '', to: [9, 194], at: [200, 188] }
];

export const digestiveSystemDef = defineBio(digestiveSystemSchema, {
	extent: (e) =>
		e.outline ? { x0: -152, y0: -208, x1: 152, y1: 206 } : { x0: -144, y0: -200, x1: 124, y1: 198 },
	draw: drawDigestive,
	callouts: () => DIG_CALLOUTS.map((c) => ({ ...c, text: DIG_NAMES[c.id]! })),
	captionY: () => 214
});

/** The human digestive system, front view, centred on (x, y); about 270 × 400 at s = 1. */
export const digestiveSystem = (
	x: number,
	y: number,
	o: Opts<typeof digestiveSystemSchema> = {}
): DigestiveSystemEntity => digestiveSystemDef.make({ x, y, ...o });

/** Local point at t (0 mouth – 1 anus) along the food's route. */
export const gutPoint = (t: number) => along(GUT, t);

// ── villus ────────────────────────────────────────────────────────────

export const VILLUS_PARTS = [
	'wall',
	'epithelium',
	'microvilli',
	'capillary',
	'lacteal',
	'absorb'
] as const;

export const villusSchema = z.object({
	type: z.literal('villus'),
	...base,
	/** Tween 0 → 1 to move the absorbed food molecules. */
	phase: z.number().default(0)
});
export type VillusEntity = z.output<typeof villusSchema>;

const VIL_NAMES: Record<string, string> = {
	wall: 'wall of small intestine',
	epithelium: 'epithelium (one cell thick)',
	microvilli: 'microvilli',
	capillary: 'capillary network',
	lacteal: 'lacteal',
	absorb: 'digested food absorbed'
};

const FINGER = 'M -60 150 L -60 -110 C -60 -176 60 -176 60 -110 L 60 150';
/** Points along the villus outline (for cells and microvilli), from bottom-left round to bottom-right. */
function outlinePts(step: number) {
	const out: [number, number, number][] = [];
	const r = 60;
	const push = (x: number, y: number, nx: number, ny: number) =>
		out.push([x, y, Math.atan2(ny, nx)]);
	for (let y = 140; y > -110; y -= step) push(-r, y, -1, 0);
	const arc = Math.PI * r;
	const n = Math.max(2, Math.round(arc / step));
	for (let i = 0; i <= n; i++) {
		const a = Math.PI + (Math.PI * i) / n;
		push(Math.cos(a) * r, -110 + Math.sin(a) * r * 1.0, Math.cos(a), Math.sin(a));
	}
	for (let y = -110 + step; y <= 140; y += step) push(r, y, 1, 0);
	return out;
}

const ABSORB: Route[] = [
	{ pts: [-106, -60, -44, -60] },
	{ pts: [-106, 20, -44, 20] },
	{ pts: [106, -30, 8, -30] }
];

function drawVillus(d: Draw, e: VillusEntity) {
	const ph = ((e.phase % 1) + 1) % 1;
	const wall = d.part('wall');
	if (wall) {
		solid(wall, 'M -150 150 L 150 150 L 150 186 L -150 186 Z', 'accent', 0.2, { sw: 2 });
		// Neighbouring villi, cut off at the sides.
		for (const k of [-1, 1])
			d.path(wall, `M ${k * 100} 150 L ${k * 100} 0 Q ${k * 100} -60 ${k * 146} -64`, {
				tone: 'accent',
				fill: 0,
				sw: 1.8,
				opacity: 0.6
			});
	}
	const ep = d.part('epithelium');
	if (ep) {
		solid(ep, `${FINGER} Z`, 'accent', 0.16, { sw: 2.4 });
		d.path(ep, 'M -48 150 L -48 -110 C -48 -160 48 -160 48 -110 L 48 150', {
			tone: 'accent',
			fill: 0,
			sw: 1.2
		});
		// Cell borders across the one-cell layer, and their nuclei.
		const pts = outlinePts(18);
		pts.forEach(([x, y, a]) =>
			d.line(ep, x, y, x - Math.cos(a) * 12, y - Math.sin(a) * 12, {
				tone: 'accent',
				sw: 1,
				opacity: 0.8
			})
		);
		pts.forEach(([x, y, a], i) => {
			const b = pts[i + 1];
			if (b && i % 2 === 0)
				d.circle(ep, (x + b[0]) / 2 - Math.cos(a) * 6, (y + b[1]) / 2 - Math.sin(a) * 6, 2.4, {
					tone: 'unknown',
					fill: 0.7,
					stroke: 'none'
				});
		});
	}
	const mv = d.part('microvilli');
	if (mv)
		for (const [x, y, a] of outlinePts(5))
			if (y < 140)
				d.line(mv, x, y, x + Math.cos(a) * 6, y + Math.sin(a) * 6, { tone: 'accent', sw: 1.2 });
	const la = d.part('lacteal');
	if (la) tube(la, 'M 0 184 L 0 -96', 'given', 14, 0.45);
	const ca = d.part('capillary');
	if (ca) {
		tube(ca, 'M -34 184 L -34 -104 Q -34 -132 0 -132', 'error', 8, 0.4);
		tube(ca, 'M 0 -132 Q 34 -132 34 -104 L 34 184', 'blue', 8, 0.4);
		for (const y of [-70, -20, 30, 80, 124])
			d.path(ca, `M -30 ${y} Q 0 ${y - 14} 30 ${y + 8}`, {
				tone: 'error',
				fill: 0,
				sw: 2.4,
				opacity: 0.7
			});
		d.arrow(ca, [-34, 200, -34, 188], 'error', { sw: 2.4 });
		d.arrow(ca, [34, 190, 34, 204], 'blue', { sw: 2.4 });
	}
	const ab = d.part('absorb');
	if (ab) {
		for (const r of ABSORB) {
			routeArrow(d, ab, r, 'given', 3);
			dotsAlong(d, ab, r, ph, 2, 'given', 3.6);
		}
	}
}

const VIL_CALLOUTS: Callout[] = [
	{ id: 'microvilli', text: '', to: [-40, -158], at: [-170, -150] },
	{ id: 'epithelium', text: '', to: [-54, -100], at: [-170, -100] },
	{ id: 'capillary', text: '', to: [-34, 60], at: [-170, 80] },
	{ id: 'wall', text: '', to: [-130, 168], at: [-170, 132] },
	{ id: 'lacteal', text: '', to: [2, -80], at: [170, -130] },
	{ id: 'absorb', text: '', to: [96, -30], at: [170, -60] }
];

export const villusDef = defineBio(villusSchema, {
	extent: () => ({ x0: -152, y0: -168, x1: 152, y1: 206 }),
	draw: drawVillus,
	callouts: () => VIL_CALLOUTS.map((c) => ({ ...c, text: VIL_NAMES[c.id]! })),
	captionY: () => 222
});

/** One villus of the small intestine, centred on (x, y); about 300 × 375 at s = 1. */
export const villus = (x: number, y: number, o: Opts<typeof villusSchema> = {}): VillusEntity =>
	villusDef.make({ x, y, ...o });
