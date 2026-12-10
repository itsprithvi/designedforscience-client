import { z } from 'zod';
import { base, blob, clamp, defineBio, type Callout, type Draw, type Opts } from '../draw';
import { dotsAlong, routeArrow, scalePts, solid, tube, type Route } from './body-draw';

/*
 * The heart in a front-view section. The body's right side is on the
 * viewer's LEFT: right atrium and right ventricle (deoxygenated, blue) on
 * the left of the picture; left atrium and the thick-walled left ventricle
 * (oxygenated, red) on the right. `beat` tweens from 0 (diastole: AV valves
 * open, semilunar valves shut) to 1 (systole: ventricles squeeze, AV valves
 * shut, semilunar valves open).
 */

export const HEART_PARTS = [
	'muscle',
	'septum',
	'rightAtrium',
	'leftAtrium',
	'rightVentricle',
	'leftVentricle',
	'venaCava',
	'aorta',
	'pulmonaryArtery',
	'pulmonaryVein',
	'tricuspid',
	'bicuspid',
	'semilunar'
] as const;

export const heartSchema = z.object({
	type: z.literal('heart'),
	...base,
	/** 0 = diastole (filling), 1 = systole (pumping). Tweens. */
	beat: z.number().default(0),
	/** Blood-flow arrows (blue right side, red left side). */
	arrows: z.boolean().default(false),
	/** Blood cells moving along the flow; tween `flow` 0 → 1 to move them. */
	cells: z.boolean().default(false),
	flow: z.number().default(0),
	/** Write "right side" / "left side" (the body's sides) under the heart. */
	sides: z.boolean().default(false)
});
export type HeartEntity = z.output<typeof heartSchema>;

const NAMES: Record<string, string> = {
	muscle: 'heart muscle',
	septum: 'septum',
	rightAtrium: 'right atrium',
	leftAtrium: 'left atrium',
	rightVentricle: 'right ventricle',
	leftVentricle: 'left ventricle',
	venaCava: 'vena cava',
	aorta: 'aorta',
	pulmonaryArtery: 'pulmonary artery',
	pulmonaryVein: 'pulmonary vein',
	tricuspid: 'tricuspid valve',
	bicuspid: 'bicuspid valve',
	semilunar: 'semilunar valves'
};

const OUTER = [
	-118, -62, -134, -5, -126, 55, -96, 115, -30, 160, 72, 190, 120, 140, 140, 65, 136, -5, 120, -55,
	80, -72, 0, -66, -80, -74
];
const RA = [-108, -56, -42, -58, -36, -10, -44, 12, -106, 12, -118, -22];
const LA = [36, -58, 104, -58, 116, -20, 106, 12, 42, 12, 30, -14];
const RV = [-110, 34, -30, 30, -4, 44, -22, 90, -42, 138, -80, 118, -108, 80];
const LV = [4, 44, 30, 32, 96, 36, 108, 80, 88, 135, 62, 158, 36, 120, 22, 80];
const SEPTUM = [-26, 34, 26, 36, 22, 80, 36, 120, 20, 150, -10, 150, -22, 90];

/** Vessel centre lines and widths. */
const V = {
	svc: 'M -72 -196 L -72 -50',
	ivc: 'M -142 160 L -142 8 Q -142 -14 -112 -16',
	pa: 'M -18 40 L -16 -100',
	paL: 'M -16 -100 Q -16 -112 -32 -112 L -150 -112',
	paR: 'M -16 -100 Q -16 -112 0 -112 L 122 -112',
	aorta: 'M 18 40 L 18 -110 C 18 -186 145 -186 145 -110 L 145 -80',
	branches: ['M 52 -160 L 46 -198', 'M 80 -166 L 80 -200', 'M 108 -160 L 114 -198'],
	pv: ['M 184 -42 L 100 -42', 'M 184 -2 L 100 -2']
};

const BLUE: Route[] = [
	{ pts: [-72, -188, -72, -70] },
	{ pts: [-142, 150, -142, 30] },
	{ pts: [-72, -36, -72, 70] },
	{ pts: [-50, 112, -18, 70, -17, -70], curve: true },
	{ pts: [-40, -112, -138, -112] },
	{ pts: [30, -112, 112, -112] }
];
const RED: Route[] = [
	{ pts: [178, -42, 116, -42] },
	{ pts: [178, -2, 116, -2] },
	{ pts: [72, -36, 70, 75] },
	{ pts: [78, 128, 22, 76, 18, -60], curve: true },
	{ pts: [18, -96, 18, -178, 145, -178, 145, -88], curve: true }
];

/** An atrioventricular valve: two flaps hinged at (x0, y) and (x1, y); open = 1 hangs down. */
function avValve(d: Draw, p: SVGElement, x0: number, x1: number, y: number, open: number) {
	const len = (x1 - x0) / 2 + 2;
	const a0 = ((10 + 65 * open) * Math.PI) / 180;
	const a1 = ((170 - 65 * open) * Math.PI) / 180;
	const t0 = [x0 + len * Math.cos(a0), y + len * Math.sin(a0)] as const;
	const t1 = [x1 + len * Math.cos(a1), y + len * Math.sin(a1)] as const;
	// Chordae tendineae to the ventricle wall.
	d.line(p, t0[0], t0[1], x0 + 12, y + 92, { tone: 'ink', sw: 0.9, opacity: 0.6 });
	d.line(p, t1[0], t1[1], x1 - 12, y + 92, { tone: 'ink', sw: 0.9, opacity: 0.6 });
	d.line(p, x0, y, t0[0], t0[1], { tone: 'ink', sw: 3.4 });
	d.line(p, x1, y, t1[0], t1[1], { tone: 'ink', sw: 3.4 });
}

/** Semilunar valve pockets across a vessel at (x, y); open = 1 lies flat against the wall. */
function semilunar(d: Draw, p: SVGElement, x: number, y: number, open: number) {
	const h = 4 + 8 * (1 - open);
	const w = 9 - 6 * open;
	d.path(
		p,
		`M ${x - 10} ${y} q ${w * 0.5} ${h} ${w} 0 M ${x + 10} ${y} q ${-w * 0.5} ${h} ${-w} 0`,
		{
			tone: 'ink',
			fill: 0,
			sw: 2.6
		}
	);
}

function drawHeart(d: Draw, e: HeartEntity) {
	const beat = clamp(e.beat);
	// Ventricles squeeze towards their tops (where the arteries leave).
	const squeeze = 1 - 0.1 * beat;
	const mus = d.part('muscle');
	if (mus) solid(mus, blob(OUTER), 'accent', 0.24, { tone: 'accent', sw: 2.4 });
	const sep = d.part('septum');
	if (sep) solid(sep, blob(SEPTUM, 0.6), 'accent', 0.34, false);
	// Vessels: behind ones first.
	const ao = d.part('aorta');
	if (ao) {
		for (const b of V.branches) tube(ao, b, 'error', 14);
		tube(ao, V.aorta, 'error', 22);
	}
	const pa = d.part('pulmonaryArtery');
	if (pa) {
		tube(pa, V.paL, 'blue', 18);
		tube(pa, V.paR, 'blue', 18);
		tube(pa, V.pa, 'blue', 22);
	}
	const vc = d.part('venaCava');
	if (vc) {
		tube(vc, V.svc, 'blue', 24);
		tube(vc, V.ivc, 'blue', 24);
	}
	const pv = d.part('pulmonaryVein');
	if (pv) for (const v of V.pv) tube(pv, v, 'error', 16);
	// Chambers (opaque, so vessel ends disappear into them).
	const ra = d.part('rightAtrium');
	if (ra) {
		solid(ra, 'M -100 4 L -42 4 L -42 40 L -100 40 Z', 'blue', 0.3);
		solid(ra, blob(RA), 'blue', 0.3);
	}
	const la = d.part('leftAtrium');
	if (la) {
		solid(la, 'M 44 4 L 100 4 L 100 40 L 44 40 Z', 'error', 0.3);
		solid(la, blob(LA), 'error', 0.3);
	}
	const rv = d.part('rightVentricle');
	if (rv) solid(rv, blob(scalePts(RV, squeeze, -60, 34)), 'blue', 0.3);
	const lv = d.part('leftVentricle');
	if (lv) solid(lv, blob(scalePts(LV, squeeze, 56, 34)), 'error', 0.3);
	const tri = d.part('tricuspid');
	if (tri) avValve(d, tri, -100, -42, 16, 1 - beat);
	const bi = d.part('bicuspid');
	if (bi) avValve(d, bi, 44, 100, 16, 1 - beat);
	const sl = d.part('semilunar');
	if (sl) {
		semilunar(d, sl, -17, 12, beat);
		semilunar(d, sl, 18, 12, beat);
	}
	if (e.arrows) {
		const g = d.group();
		for (const r of BLUE) routeArrow(d, g, r, 'blue', 3);
		for (const r of RED) routeArrow(d, g, r, 'error', 3);
	}
	if (e.cells) {
		const g = d.group();
		for (const r of BLUE) dotsAlong(d, g, r, e.flow, 2, 'blue', 4);
		for (const r of RED) dotsAlong(d, g, r, e.flow, 2, 'error', 4);
	}
	if (e.sides) {
		d.text(-112, 182, "body's right", { size: 13, tone: 'muted' });
		d.text(150, 178, "body's left", { size: 13, tone: 'muted' });
	}
}

const CALLOUTS: Callout[] = [
	{ id: 'venaCava', text: '', to: [-72, -172], at: [-205, -178] },
	{ id: 'pulmonaryArtery', text: '', to: [-118, -112], at: [-205, -132] },
	{ id: 'rightAtrium', text: '', to: [-84, -26], at: [-205, -62] },
	{ id: 'tricuspid', text: '', to: [-86, 24], at: [-205, 22] },
	{ id: 'rightVentricle', text: '', to: [-72, 86], at: [-205, 80] },
	{ id: 'septum', text: '', to: [-4, 132], at: [-205, 172] },
	{ id: 'aorta', text: '', to: [132, -158], at: [205, -168] },
	{ id: 'pulmonaryVein', text: '', to: [172, -42], at: [205, -96] },
	{ id: 'leftAtrium', text: '', to: [82, -24], at: [205, -22] },
	{ id: 'semilunar', text: '', to: [18, 18], at: [205, 14] },
	{ id: 'bicuspid', text: '', to: [86, 26], at: [205, 48] },
	{ id: 'leftVentricle', text: '', to: [70, 92], at: [205, 92] },
	{ id: 'muscle', text: '', to: [126, 100], at: [205, 140] }
];

export const heartDef = defineBio(heartSchema, {
	extent: () => ({ x0: -156, y0: -202, x1: 194, y1: 192 }),
	draw: drawHeart,
	callouts: () => CALLOUTS.map((c) => ({ ...c, text: NAMES[c.id]! })),
	captionY: () => 210
});

/** A heart in front-view section centred on (x, y); about 350 × 395 at s = 1. */
export const heart = (x: number, y: number, o: Opts<typeof heartSchema> = {}): HeartEntity =>
	heartDef.make({ x, y, ...o });
