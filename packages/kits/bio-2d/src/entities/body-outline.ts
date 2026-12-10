import { z } from 'zod';
import { base, blob, defineBio, type Callout, type Draw, type Opts } from '../draw';
import { solid } from './body-draw';

/*
 * A human body outline (front view, facing the viewer, so the body's right
 * side is on the viewer's LEFT) with the main organs in place. Use it to
 * show where an organ is, then zoom to the organ's own entity.
 */

export const BODY_PARTS = [
	'body',
	'brain',
	'lungs',
	'heart',
	'liver',
	'stomach',
	'kidneys',
	'intestines',
	'bladder'
] as const;
export type BodyOrgan = Exclude<(typeof BODY_PARTS)[number], 'body'>;

export const bodyOutlineSchema = z.object({
	type: z.literal('bodyOutline'),
	...base
});
export type BodyOutlineEntity = z.output<typeof bodyOutlineSchema>;

const NAMES: Record<string, string> = {
	body: 'body',
	brain: 'brain',
	lungs: 'lungs',
	heart: 'heart',
	liver: 'liver',
	stomach: 'stomach',
	kidneys: 'kidneys',
	intestines: 'intestines',
	bladder: 'bladder'
};

/** Organ centres in local units (s = 1, body 400 tall). */
export const BODY_ORGANS: Record<BodyOrgan, readonly [number, number]> = {
	brain: [0, -176],
	lungs: [0, -96],
	heart: [8, -82],
	liver: [-14, -52],
	stomach: [20, -48],
	kidneys: [0, -30],
	intestines: [0, -6],
	bladder: [0, 14]
};

/** Scene position of an organ in a body outline (to point arrows or place a zoomed view). */
export const bodyOrganAt = (e: Pick<BodyOutlineEntity, 'x' | 'y' | 's'>, organ: BodyOrgan) => {
	const [lx, ly] = BODY_ORGANS[organ];
	return [e.x + lx * e.s, e.y + ly * e.s] as [number, number];
};

// Right half of the silhouette from the neck down and round to the crotch; mirrored for the left.
const HALF = [
	10, -148, 16, -140, 56, -134, 70, -122, 76, -84, 84, -34, 92, 8, 96, 26, 86, 30, 78, 12, 68, -30,
	60, -72, 50, -92, 46, -62, 42, -36, 50, 0, 52, 40, 43, 110, 38, 178, 48, 196, 14, 198, 12, 178,
	15, 110, 10, 40, 0, 22
];
const SILHOUETTE = (() => {
	const right: number[] = [];
	const left: number[] = [];
	for (let i = 0; i < HALF.length; i += 2) right.push(HALF[i]!, HALF[i + 1]!);
	// Mirror, skipping the crotch point (shared) and walking back up.
	for (let i = HALF.length - 4; i >= 0; i -= 2) left.push(-HALF[i]!, HALF[i + 1]!);
	return [...right, ...left];
})();

function heartShape(cx: number, cy: number, r: number) {
	return `M ${cx} ${cy + r} C ${cx - r * 1.6} ${cy - r * 0.2} ${cx - r * 0.6} ${cy - r * 1.4} ${cx} ${cy - r * 0.5} C ${cx + r * 0.6} ${cy - r * 1.4} ${cx + r * 1.6} ${cy - r * 0.2} ${cx} ${cy + r} Z`;
}

function drawBody(d: Draw) {
	const body = d.part('body');
	if (body) {
		solid(body, blob(SILHOUETTE, 0.45), 'muted', 0.1, { tone: 'muted', sw: 2.2 });
		d.circle(body, 0, -174, 25, { tone: 'muted', fill: 0.1, sw: 2.2 });
	}
	const br = d.part('brain');
	if (br) {
		d.ellipse(br, 0, -178, 18, 13, { tone: 'unknown', fill: 0.4, sw: 1.6 });
		d.path(br, 'M 0 -190 L 0 -166 M -10 -184 q 4 6 0 12 M 10 -184 q -4 6 0 12', {
			tone: 'unknown',
			fill: 0,
			sw: 1
		});
	}
	const lu = d.part('lungs');
	if (lu)
		for (const k of [-1, 1])
			d.path(
				lu,
				blob([k * 8, -124, k * 30, -118, k * 40, -84, k * 38, -66, k * 14, -68, k * 6, -96], 0.9),
				{ tone: 'error', fill: 0.2, sw: 1.6 }
			);
	const ki = d.part('kidneys');
	if (ki)
		for (const k of [-1, 1])
			d.path(
				ki,
				`M ${k * 22} -40 C ${k * 36} -44 ${k * 38} -18 ${k * 24} -18 C ${k * 18} -18 ${k * 22} -26 ${k * 18} -29 C ${k * 14} -32 ${k * 16} -38 ${k * 22} -40 Z`,
				{ tone: 'blue', fill: 0.4, sw: 1.4 }
			);
	const it = d.part('intestines');
	if (it) {
		d.rect(it, -32, -20, 64, 32, 10, { tone: 'teal', fill: 0.3, sw: 1.6 });
		d.path(it, 'M -22 -10 L 20 -10 Q 26 -4 20 2 L -20 2', { tone: 'teal', fill: 0, sw: 1.4 });
	}
	const li = d.part('liver');
	if (li)
		d.path(li, blob([-40, -62, -4, -66, 16, -60, 2, -48, -24, -40, -40, -46], 0.8), {
			tone: 'accent',
			fill: 0.45,
			sw: 1.6
		});
	const st = d.part('stomach');
	if (st)
		d.path(st, blob([8, -60, 26, -64, 36, -52, 30, -34, 14, -30, 6, -38, 18, -46], 0.8), {
			tone: 'given',
			fill: 0.55,
			sw: 1.6
		});
	const he = d.part('heart');
	if (he) solid(he, heartShape(8, -84, 10), 'error', 0.6, { sw: 1.6 });
	const bl = d.part('bladder');
	if (bl) d.ellipse(bl, 0, 16, 9, 6.5, { tone: 'given', fill: 0.4, sw: 1.6 });
}

const CALLOUTS: Callout[] = [
	{ id: 'brain', text: '', to: [-14, -178], at: [-150, -178] },
	{ id: 'lungs', text: '', to: [-30, -100], at: [-150, -120] },
	{ id: 'liver', text: '', to: [-30, -54], at: [-150, -66] },
	{ id: 'kidneys', text: '', to: [-26, -26], at: [-150, -24] },
	{ id: 'bladder', text: '', to: [-6, 18], at: [-150, 24] },
	{ id: 'heart', text: '', to: [12, -86], at: [150, -96] },
	{ id: 'stomach', text: '', to: [30, -48], at: [150, -50] },
	{ id: 'intestines', text: '', to: [28, -4], at: [150, -2] }
];

export const bodyOutlineDef = defineBio(bodyOutlineSchema, {
	extent: () => ({ x0: -100, y0: -200, x1: 100, y1: 200 }),
	draw: (d) => drawBody(d),
	callouts: () => CALLOUTS.map((c) => ({ ...c, text: NAMES[c.id]! })),
	captionY: () => 216
});

/** A human body outline with organs, centred on (x, y); about 200 × 400 at s = 1. */
export const bodyOutline = (
	x: number,
	y: number,
	o: Opts<typeof bodyOutlineSchema> = {}
): BodyOutlineEntity => bodyOutlineDef.make({ x, y, ...o });
