import { z } from 'zod';
import { base, defineBio, type Callout, type Draw, type Opts } from '../draw';
import { dotsAlong, tube, type Route } from './body-draw';

/*
 * A nephron (kidney tubule): blood is filtered from the glomerulus into
 * Bowman's capsule; the filtrate flows through the proximal tubule, the
 * loop of Henle (down into the medulla and back), the distal tubule and
 * into the collecting duct. The afferent arteriole is wider than the
 * efferent one.
 */

export const NEPHRON_PARTS = [
	'afferent',
	'efferent',
	'glomerulus',
	'capsule',
	'pct',
	'loop',
	'dct',
	'collectingDuct',
	'capillaries'
] as const;

export const nephronSchema = z.object({
	type: z.literal('nephron'),
	...base,
	/** Capillaries from the efferent arteriole wrapped round the tubule (reabsorption). */
	vessels: z.boolean().default(false),
	/** Shade the cortex and medulla and name them. */
	zones: z.boolean().default(false),
	/** Filtrate dots moving along the tubule; tween `phase` 0 → 1 to move them. */
	flow: z.boolean().default(false),
	phase: z.number().default(0)
});
export type NephronEntity = z.output<typeof nephronSchema>;

const NAMES: Record<string, string> = {
	afferent: 'afferent arteriole',
	efferent: 'efferent arteriole',
	glomerulus: 'glomerulus',
	capsule: "Bowman's capsule",
	pct: 'proximal tubule',
	loop: 'loop of Henle',
	dct: 'distal tubule',
	collectingDuct: 'collecting duct',
	capillaries: 'capillaries'
};

const CAP = { x: -120, y: -110 };
const PCT =
	'M -94 -90 C -70 -70 -66 -122 -48 -106 C -30 -90 -40 -62 -20 -68 C 0 -74 -10 -42 -10 -22';
const LOOP = 'M -10 -22 L -10 150 Q -10 172 10 172 Q 30 172 30 150 L 30 -30';
const DCT = 'M 30 -30 C 30 -60 60 -50 62 -76 C 64 -100 90 -98 96 -82 C 102 -64 120 -70 140 -80';
const CD = 'M 140 -160 L 140 186';
/** The filtrate's route (local polyline). */
const ROUTE: Route = {
	pts: [
		-94, -90, -64, -96, -48, -106, -36, -82, -20, -68, -10, -40, -10, 150, 10, 172, 30, 150, 30,
		-30, 50, -56, 62, -78, 80, -94, 96, -82, 120, -72, 140, -80, 140, 186
	]
};

/** Arc round the capsule centre from a0 to a1 degrees (clockwise on screen). */
function arc(r: number, a0: number, a1: number) {
	const p = (deg: number) =>
		`${CAP.x + r * Math.cos((deg * Math.PI) / 180)} ${CAP.y + r * Math.sin((deg * Math.PI) / 180)}`;
	return `M ${p(a0)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}`;
}

function drawNephron(d: Draw, e: NephronEntity) {
	if (e.zones) {
		const z = d.group();
		d.rect(z, -186, -184, 372, 164, 6, { tone: 'given', fill: 0.07, stroke: 'none' });
		d.rect(z, -186, -20, 372, 208, 6, { tone: 'error', fill: 0.06, stroke: 'none' });
		d.line(z, -186, -20, 186, -20, { tone: 'muted', sw: 1.2, dash: '6 5' });
		d.text(182, -36, 'cortex', { size: 13, tone: 'muted', anchor: 'end' });
		d.text(182, -4, 'medulla', { size: 13, tone: 'muted', anchor: 'end' });
	}
	const cv = d.part('capillaries');
	if (cv && e.vessels) {
		d.path(cv, 'M -100 -164 Q -60 -168 -40 -148 L -38 150 Q -36 184 10 186 Q 54 186 56 150', {
			tone: 'error',
			fill: 0,
			sw: 3
		});
		d.path(cv, 'M 56 150 L 54 -40 Q 54 -130 110 -150 L 130 -168', { tone: 'blue', fill: 0, sw: 3 });
		for (const y of [-100, -40, 20, 80, 130])
			d.path(cv, `M -38 ${y} Q 10 ${y + 12} 55 ${y}`, {
				tone: 'error',
				fill: 0,
				sw: 1.4,
				opacity: 0.6
			});
	}
	const cd = d.part('collectingDuct');
	if (cd) tube(cd, CD, 'given', 18, 0.4);
	const dct = d.part('dct');
	if (dct) tube(dct, DCT, 'given', 13, 0.35, 'butt');
	const loop = d.part('loop');
	if (loop) tube(loop, LOOP, 'given', 13, 0.35, 'butt');
	const pct = d.part('pct');
	if (pct) tube(pct, PCT, 'given', 13, 0.35, 'butt');
	const af = d.part('afferent');
	if (af) tube(af, 'M -184 -172 L -138 -132', 'error', 12, 0.4);
	const ef = d.part('efferent');
	if (ef) tube(ef, 'M -116 -140 L -100 -168', 'error', 8, 0.4);
	const cap = d.part('capsule');
	if (cap) {
		// Capsular space (filtrate) between the outer and inner walls.
		d.circle(cap, CAP.x, CAP.y, 36, { tone: 'given', fill: 0.25, stroke: 'none' });
		// Outer wall: open where the arterioles enter (top left) and where the tubule leaves.
		d.path(cap, `${arc(36, 50, 222)} ${arc(36, 290, 384)}`, { tone: 'given', fill: 0, sw: 3 });
		d.path(cap, arc(28, -60, 218), { tone: 'given', fill: 0, sw: 1.6 });
	}
	const gl = d.part('glomerulus');
	if (gl) {
		d.circle(gl, CAP.x, CAP.y, 25, { tone: 'error', fill: 0.12, stroke: 'none' });
		for (const [dx, dy, r] of [
			[-8, -8, 10],
			[8, -6, 10],
			[-6, 8, 10],
			[9, 9, 9],
			[0, 0, 7]
		])
			d.circle(gl, CAP.x + dx!, CAP.y + dy!, r!, { tone: 'error', fill: 0, sw: 2.4 });
	}
	if (e.flow) dotsAlong(d, d.group(), ROUTE, e.phase, 8, 'given', 4);
}

const CALLOUTS: Callout[] = [
	{ id: 'afferent', text: '', to: [-168, -158], at: [-205, -178] },
	{ id: 'glomerulus', text: '', to: [-128, -114], at: [-205, -132] },
	{ id: 'capsule', text: '', to: [-152, -96], at: [-205, -86] },
	{ id: 'pct', text: '', to: [-56, -96], at: [-205, -40] },
	{ id: 'loop', text: '', to: [-10, 100], at: [-205, 100] },
	{ id: 'efferent', text: '', to: [-100, -166], at: [205, -184] },
	{ id: 'dct', text: '', to: [98, -78], at: [205, -122] },
	{ id: 'collectingDuct', text: '', to: [140, 20], at: [205, 20] },
	{ id: 'capillaries', text: '', to: [56, 120], at: [205, 130] }
];

export const nephronDef = defineBio(nephronSchema, {
	extent: () => ({ x0: -192, y0: -186, x1: 188, y1: 192 }),
	draw: drawNephron,
	callouts: (e) =>
		CALLOUTS.filter((c) => c.id !== 'capillaries' || e.vessels).map((c) => ({
			...c,
			text: NAMES[c.id]!
		})),
	captionY: () => 210
});

/** A nephron with its blood supply, centred on (x, y); about 380 × 380 at s = 1. */
export const nephron = (x: number, y: number, o: Opts<typeof nephronSchema> = {}): NephronEntity =>
	nephronDef.make({ x, y, ...o });
