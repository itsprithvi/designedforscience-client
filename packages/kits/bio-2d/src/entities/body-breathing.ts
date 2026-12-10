import { svg } from '@dfs/engine';
import { color } from '@dfs/kit-math-2d';
import { z } from 'zod';
import { base, blob, clamp, defineBio, type Callout, type Draw, type Opts } from '../draw';
import { uid } from '../uid';
import { dotsAlong, routeArrow, solid, tube, type Route } from './body-draw';

/*
 * Breathing: the lungs in the chest (front view: the body's right lung,
 * with three lobes, is on the viewer's LEFT; the left lung has two lobes
 * and the cardiac notch) and a single alveolus with its capillary.
 */

// ── lungs ─────────────────────────────────────────────────────────────

export const LUNGS_PARTS = [
	'trachea',
	'cartilage',
	'bronchi',
	'bronchioles',
	'alveoli',
	'lungs',
	'ribs',
	'intercostal',
	'diaphragm'
] as const;

export const lungsSchema = z.object({
	type: z.literal('lungs'),
	...base,
	/** 0 = breathed out (diaphragm domed, ribs down), 1 = breathed in (diaphragm flat, ribs up and out, lungs bigger). Tweens. */
	breath: z.number().default(0),
	/** Arrows for air and for the diaphragm and ribs: none, breathing in, or breathing out. */
	air: z.enum(['none', 'in', 'out']).default('none')
});
export type LungsEntity = z.output<typeof lungsSchema>;

const LUNG_NAMES: Record<string, string> = {
	trachea: 'trachea',
	cartilage: 'rings of cartilage',
	bronchi: 'bronchus',
	bronchioles: 'bronchioles',
	alveoli: 'alveoli',
	lungs: 'lung',
	ribs: 'rib',
	intercostal: 'intercostal muscles',
	diaphragm: 'diaphragm'
};

/** One lung's outline; k = −1 for the viewer's left (body's right), +1 for the other. */
function lungPts(k: number, b: number): number[] {
	const LB = 98 + 22 * b;
	const right = [
		-62,
		-160,
		-100,
		-146,
		-140,
		-92,
		-166,
		-12,
		-180,
		66,
		-174,
		LB,
		-122,
		LB + 8,
		-64,
		LB - 4,
		-30,
		LB - 30,
		-22,
		20,
		-28,
		-60,
		-40,
		-122
	];
	// The left lung has the cardiac notch on its inner lower edge.
	const left = [
		62,
		-160,
		100,
		-146,
		140,
		-92,
		166,
		-12,
		180,
		66,
		174,
		LB,
		122,
		LB + 8,
		84,
		LB + 2,
		64,
		82,
		40,
		54,
		26,
		0,
		28,
		-60,
		40,
		-122
	];
	const pts = k < 0 ? right : left;
	const sx = 1 + 0.07 * b;
	return pts.map((v, i) => (i % 2 === 0 ? k * 100 + (v - k * 100) * sx : v));
}

/** Bronchiole segments (local) branching from a bronchus end. */
function bronchioleTree(k: number, b: number) {
	const segs: number[][] = [];
	const ends: [number, number][] = [];
	const sx = 1 + 0.07 * b;
	const grow = (x: number, y: number, ang: number, len: number, depth: number) => {
		const x2 = x + Math.cos(ang) * len * sx;
		const y2 = y + Math.sin(ang) * len;
		segs.push([x, y, x2, y2, depth]);
		if (depth >= 3) {
			ends.push([x2, y2]);
			return;
		}
		const spread = 0.55 - depth * 0.08;
		grow(x2, y2, ang - spread, len * 0.66, depth + 1);
		grow(x2, y2, ang + spread, len * 0.66, depth + 1);
	};
	const x0 = k * 68 * sx;
	const y0 = k < 0 ? -36 : -46;
	// Upward branch to the upper lobe, downward-outward to the lower lobes.
	grow(x0, y0, k < 0 ? (-120 * Math.PI) / 180 : (-60 * Math.PI) / 180, 52, 1);
	grow(x0, y0, k < 0 ? (115 * Math.PI) / 180 : (65 * Math.PI) / 180, 62, 1);
	return { segs, ends };
}

function drawLungs(d: Draw, e: LungsEntity) {
	const b = clamp(e.breath);
	const LB = 110 + 22 * b;
	// Ribs first: the lungs hide their inner ends, so they read as a cage at the sides.
	const ribs = d.part('ribs');
	const ribY = [-130, -78, -26, 26, 78];
	if (ribs)
		for (const k of [-1, 1])
			for (const y0 of ribY) {
				const lift = 10 * b;
				d.path(
					ribs,
					`M ${k * 130} ${y0 - 24 - lift} Q ${k * (214 + 8 * b)} ${y0 - 16 - lift} ${k * (206 + 8 * b)} ${y0 + 34 - lift * 0.6}`,
					{ tone: 'muted', fill: 0, sw: 6, opacity: 0.75 }
				);
			}
	const lungs = d.part('lungs');
	if (lungs)
		for (const k of [-1, 1]) {
			solid(lungs, blob(lungPts(k, b), 0.9), 'error', 0.14, { sw: 2.2 });
			const sx = 1 + 0.07 * b;
			const X = (v: number) => k * 100 + (k * v - k * 100) * sx;
			// Fissures between lobes (three lobes on the body's right, two on the left).
			d.path(lungs, `M ${X(30)} ${-70} Q ${X(110)} ${-10} ${X(165)} ${60}`, {
				tone: 'error',
				fill: 0,
				sw: 1.2,
				opacity: 0.7
			});
			if (k < 0)
				d.path(lungs, `M ${X(70)} ${8} L ${X(170)} ${4}`, {
					tone: 'error',
					fill: 0,
					sw: 1.2,
					opacity: 0.7
				});
		}
	const bro = d.part('bronchioles');
	const alv = d.part('alveoli');
	for (const k of [-1, 1]) {
		const t = bronchioleTree(k, b);
		if (bro)
			for (const [x1, y1, x2, y2, depth] of t.segs)
				d.line(bro, x1!, y1!, x2!, y2!, { tone: 'muted', sw: 5 - depth! });
		if (alv)
			for (const [x, y] of t.ends)
				for (const [dx, dy] of [
					[0, 0],
					[6, 4],
					[-5, 5]
				])
					d.circle(alv, x + dx!, y + dy!, 4.2, { tone: 'error', fill: 0.35, sw: 1 });
	}
	const tr = d.part('trachea');
	if (tr) tube(tr, 'M 0 -200 L 0 -92', 'muted', 30, 0.2);
	const br = d.part('bronchi');
	const sx = 1 + 0.07 * b;
	if (br) {
		tube(br, `M 0 -96 Q -10 -70 ${-68 * sx} -36`, 'muted', 20, 0.2);
		tube(br, `M 0 -96 Q 14 -76 ${68 * sx} -46`, 'muted', 18, 0.2);
	}
	const ca = d.part('cartilage');
	if (ca)
		for (let y = -190; y <= -104; y += 13)
			d.path(ca, `M -15 ${y} Q 0 ${y + 5} 15 ${y}`, { tone: 'muted', fill: 0, sw: 4.5 });
	const ic = d.part('intercostal');
	if (ic)
		for (const k of [-1, 1])
			for (let i = 0; i < ribY.length - 1; i++) {
				const y = (ribY[i]! + ribY[i + 1]!) / 2 + 6 - 10 * b;
				for (const dy of [-10, 0, 10])
					d.line(ic, k * (204 + 8 * b), y + dy - 5, k * (214 + 8 * b), y + dy + 5, {
						tone: 'accent',
						sw: 2.2
					});
			}
	const di = d.part('diaphragm');
	if (di)
		d.path(
			di,
			`M -212 172 C -204 ${LB - 40} -150 ${LB - 4} -100 ${LB + 4} S -24 ${LB + 16} 0 ${LB + 16} S 50 ${LB + 12} 100 ${LB + 4} S 204 ${LB - 40} 212 172`,
			{ tone: 'accent', fill: 0, sw: 7 }
		);
	if (e.air !== 'none') {
		const g = d.group();
		const inward = e.air === 'in';
		const air = inward ? [34, -204, 34, -150] : [34, -150, 34, -204];
		d.arrow(g, air, 'blue', { sw: 3.5 });
		d.text(46, -192, inward ? 'air in' : 'air out', { size: 13, tone: 'blue', anchor: 'start' });
		// Diaphragm contracts and flattens (in) or relaxes and domes up (out).
		d.arrow(g, inward ? [0, LB + 26, 0, LB + 56] : [0, LB + 56, 0, LB + 26], 'accent', { sw: 3 });
		for (const k of [-1, 1])
			d.arrow(g, inward ? [k * 214, -36, k * 232, -60] : [k * 232, -60, k * 214, -36], 'accent', {
				sw: 3
			});
	}
}

const LUNG_CALLOUTS = (e: LungsEntity): Callout[] => {
	const b = clamp(e.breath);
	const t = bronchioleTree(1, b);
	const end = t.ends[t.ends.length - 1]!;
	const LB = 110 + 22 * b;
	return [
		{ id: 'trachea', text: '', to: [-14, -196], at: [-250, -196] },
		{ id: 'cartilage', text: '', to: [-10, -164], at: [-250, -164] },
		{ id: 'bronchi', text: '', to: [-40, -60], at: [-250, -112] },
		{ id: 'ribs', text: '', to: [-(206 + 8 * b), 50 - 6 * b], at: [-250, 40] },
		{ id: 'lungs', text: '', to: [-150, 20], at: [-250, -40] },
		{ id: 'diaphragm', text: '', to: [-160, LB - 2], at: [-250, 150] },
		{ id: 'bronchioles', text: '', to: [104, -78], at: [250, -150] },
		{ id: 'alveoli', text: '', to: [end[0] + 4, end[1] + 4], at: [250, 120] },
		{ id: 'intercostal', text: '', to: [210 + 8 * b, 2 - 10 * b], at: [250, -40] }
	];
};

export const lungsDef = defineBio(lungsSchema, {
	extent: (e) => ({
		x0: e.air === 'none' ? -222 : -238,
		y0: -204,
		x1: e.air === 'none' ? 222 : 238,
		y1: 176
	}),
	draw: drawLungs,
	callouts: (e) => LUNG_CALLOUTS(e).map((c) => ({ ...c, text: LUNG_NAMES[c.id]! })),
	captionY: () => 198
});

/** The lungs, airways, ribs and diaphragm (front view) centred on (x, y); about 445 × 380 at s = 1. */
export const lungs = (x: number, y: number, o: Opts<typeof lungsSchema> = {}): LungsEntity =>
	lungsDef.make({ x, y, ...o });

// ── alveolus ──────────────────────────────────────────────────────────

export const ALVEOLUS_PARTS = [
	'bronchiole',
	'alveolus',
	'wall',
	'moisture',
	'capillary',
	'rbc',
	'o2',
	'co2'
] as const;

export const alveolusSchema = z.object({
	type: z.literal('alveolus'),
	...base,
	/** Tween 0 → 1 to move the red blood cells and the gas molecules. */
	phase: z.number().default(0)
});
export type AlveolusEntity = z.output<typeof alveolusSchema>;

const ALV_NAMES: Record<string, string> = {
	bronchiole: 'bronchiole',
	alveolus: 'air in alveolus',
	wall: 'wall (one cell thick)',
	moisture: 'moist lining',
	capillary: 'capillary',
	rbc: 'red blood cell',
	o2: 'oxygen diffuses into the blood',
	co2: 'carbon dioxide diffuses out'
};

const AC = { x: -40, y: -10, r: 92 };
const CAP_R = 116;
const capPt = (deg: number) =>
	[
		AC.x + CAP_R * Math.cos((deg * Math.PI) / 180),
		AC.y + CAP_R * Math.sin((deg * Math.PI) / 180)
	] as const;
const CAP_START = capPt(150);
const CAP_END = capPt(-20);
/** Capillary centre line: in from the left (deoxygenated), round the alveolus, out to the right (oxygenated). */
const CAP_PATH = `M -200 78 L ${CAP_START[0]} ${CAP_START[1]} A ${CAP_R} ${CAP_R} 0 0 0 ${CAP_END[0]} ${CAP_END[1]} L 176 -84`;
/** Gas routes: O₂ from the air into the blood, CO₂ the other way. */
const O2: Route[] = [{ pts: [-92, 20, -112, 66] }, { pts: [-30, 36, -26, 96] }];
const CO2: Route[] = [{ pts: [24, 86, 12, 34] }, { pts: [72, 30, 34, 0] }];

/** A circle round the alveolus centre with a gap of ±half degrees at `at` degrees. */
function arcGap(r: number, at: number, half: number) {
	const p = (deg: number) =>
		`${AC.x + r * Math.cos((deg * Math.PI) / 180)} ${AC.y + r * Math.sin((deg * Math.PI) / 180)}`;
	return `M ${p(at + half)} A ${r} ${r} 0 1 1 ${p(at - half)}`;
}

function capillaryAt(t: number): [number, number] {
	// t 0–1 along the arc only (where the cells are drawn).
	const deg = 150 - 170 * t;
	const [x, y] = capPt(deg);
	return [x, y];
}

function drawAlveolus(d: Draw, e: AlveolusEntity) {
	const ph = ((e.phase % 1) + 1) % 1;
	const cap = d.part('capillary');
	if (cap) {
		const id = uid('alv-grad');
		const defs = svg('defs', {});
		const grad = svg('linearGradient', {
			id,
			gradientUnits: 'userSpaceOnUse',
			x1: -150,
			y1: 0,
			x2: 90,
			y2: 0
		});
		grad.append(
			svg('stop', { offset: 0, style: `stop-color: ${color('blue')}` }),
			svg('stop', { offset: 1, style: `stop-color: ${color('error')}` })
		);
		defs.append(grad);
		cap.append(defs);
		const common = {
			d: CAP_PATH,
			fill: 'none',
			'stroke-linecap': 'round',
			'stroke-linejoin': 'round'
		};
		cap.append(
			svg('path', { ...common, stroke: `url(#${id})`, 'stroke-width': 37 }),
			svg('path', { ...common, stroke: 'var(--card)', 'stroke-width': 32 }),
			svg('path', { ...common, stroke: `url(#${id})`, 'stroke-opacity': 0.22, 'stroke-width': 32 })
		);
		d.text(-200, 122, 'from the heart', { size: 12, tone: 'blue', anchor: 'start' });
		d.text(176, -112, 'to the heart', { size: 12, tone: 'error', anchor: 'end' });
	}
	const rbc = d.part('rbc');
	if (rbc)
		for (let i = 0; i < 6; i++) {
			const t = (ph + i / 6) % 1;
			const [x, y] = capillaryAt(t);
			const deg = 150 - 170 * t;
			const tone = t < 0.5 ? 'blue' : 'error';
			d.ellipse(rbc, x, y, 11, 6.5, { tone, fill: 0.6, sw: 1.6 }, deg + 90);
		}
	const br = d.part('bronchiole');
	if (br) tube(br, 'M -186 -176 L -84 -72', 'muted', 30, 0.15);
	const air = d.part('alveolus');
	if (air)
		solid(
			air,
			`M ${AC.x + AC.r} ${AC.y} A ${AC.r} ${AC.r} 0 1 1 ${AC.x - AC.r} ${AC.y} A ${AC.r} ${AC.r} 0 1 1 ${AC.x + AC.r} ${AC.y} Z`,
			'teal',
			0.1
		);
	// The wall and lining leave a gap where the bronchiole opens in (at 225°).
	const mo = d.part('moisture');
	if (mo) d.path(mo, arcGap(AC.r - 5, 225, 13), { tone: 'blue', fill: 0, sw: 3, opacity: 0.55 });
	const wall = d.part('wall');
	if (wall) {
		d.path(wall, arcGap(AC.r, 225, 10), { tone: 'ink', fill: 0, sw: 2.2 });
		// Wall cells: small flat nuclei.
		for (const deg of [-160, -60, 30, 120, 190])
			d.ellipse(
				wall,
				AC.x + AC.r * Math.cos((deg * Math.PI) / 180),
				AC.y + AC.r * Math.sin((deg * Math.PI) / 180),
				7,
				2.6,
				{ tone: 'unknown', fill: 0.6, sw: 0.8 },
				deg + 90
			);
	}
	const o2 = d.part('o2');
	if (o2) {
		for (const r of O2) {
			routeArrow(d, o2, r, 'error', 3);
			dotsAlong(d, o2, r, ph, 1, 'error', 3.5);
		}
		d.text(-78, 52, 'O₂', { size: 15, strong: true, tone: 'error', anchor: 'start' });
	}
	const co2 = d.part('co2');
	if (co2) {
		for (const r of CO2) {
			routeArrow(d, co2, r, 'blue', 3);
			dotsAlong(d, co2, r, ph, 1, 'blue', 3.5);
		}
		d.text(-6, 8, 'CO₂', { size: 15, strong: true, tone: 'blue', anchor: 'start' });
	}
}

const ALV_CALLOUTS: Callout[] = [
	{ id: 'bronchiole', text: '', to: [-160, -150], at: [-210, -116] },
	{ id: 'wall', text: '', to: [-128, -38], at: [-210, -64] },
	{ id: 'moisture', text: '', to: [-127, 10], at: [-210, -20] },
	{ id: 'rbc', text: '', to: capillaryAt(0.82), at: [205, 90] },
	{ id: 'alveolus', text: '', to: [10, -70], at: [205, -150] },
	{ id: 'capillary', text: '', to: [130, -70], at: [205, -30] }
];

export const alveolusDef = defineBio(alveolusSchema, {
	extent: () => ({ x0: -202, y0: -192, x1: 196, y1: 128 }),
	draw: drawAlveolus,
	callouts: () => ALV_CALLOUTS.map((c) => ({ ...c, text: ALV_NAMES[c.id]! })),
	captionY: () => 180
});

/** One alveolus with its capillary and gas-exchange arrows, centred on (x, y); about 400 × 320 at s = 1. */
export const alveolus = (
	x: number,
	y: number,
	o: Opts<typeof alveolusSchema> = {}
): AlveolusEntity => alveolusDef.make({ x, y, ...o });

/** Point on the alveolus capillary arc at t (0 = blood arriving, 1 = leaving), local units. */
export const alveolusCapillary = (t: number) => capillaryAt(t);
