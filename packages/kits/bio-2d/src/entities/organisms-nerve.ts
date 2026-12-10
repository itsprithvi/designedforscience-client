import { z } from 'zod';
import { base, clamp, defineBio, type Callout, type Draw, type Opts } from '../draw';

/*
 * Nerve cells. A neuron (motor, sensory or relay) drawn left to right in
 * the direction the impulse travels, and a synapse between two neurons.
 * Neurons are amber (the nerve tone), myelin teal, nuclei violet.
 */

// ── neuron ────────────────────────────────────────────────────────────

export const NEURON_PARTS = [
	'dendrites',
	'cellBody',
	'nucleus',
	'axon',
	'myelin',
	'nodes',
	'terminals',
	'impulse',
	'direction'
] as const;

export const neuronSchema = z.object({
	type: z.literal('neuron'),
	...base,
	kind: z.enum(['motor', 'sensory', 'relay']).default('motor'),
	/** Position of a nerve impulse along the neuron, 0 (start) to 1 (terminals). Omit for none. Tweens. */
	impulse: z.number().optional(),
	/** An arrow under the axon showing the direction of the impulse. */
	arrow: z.boolean().default(false)
});
export type NeuronEntity = z.output<typeof neuronSchema>;

interface NeuronGeo {
	body: [number, number, number];
	/** Dendrite roots: x, y, angle (deg, y down), length, depth. */
	dendrites: [number, number, number, number, number][];
	/** Stalk from the cell body to the axon (sensory). */
	stalk?: [number, number, number, number];
	/** Axon / dendron runs along y = 0 between these x values. */
	axon: [number, number][];
	myelin: [number, number][];
	end: number;
	/** Path of the impulse (x values along y = 0). */
	path: [number, number];
	x0: number;
	x1: number;
}

function neuronGeo(kind: NeuronEntity['kind']): NeuronGeo {
	if (kind === 'sensory') {
		const seg = (from: number, n: number, len = 45, gap = 10) =>
			Array.from(
				{ length: n },
				(_, k) => [from + k * (len + gap), from + k * (len + gap) + len] as [number, number]
			);
		return {
			body: [-20, -62, 26],
			dendrites: [
				[-250, 0, 180, 22, 2],
				[-250, 0, 140, 24, 2],
				[-250, 0, 220, 24, 2]
			],
			stalk: [-20, -36, -20, 0],
			axon: [[-250, 228]],
			myelin: [...seg(-232, 4), ...seg(8, 4)],
			end: 228,
			path: [-280, 228],
			x0: -300,
			x1: 275
		};
	}
	if (kind === 'relay')
		return {
			body: [-90, 0, 30],
			dendrites: [
				[-90, 0, 180, 30, 2],
				[-90, 0, 135, 30, 2],
				[-90, 0, 225, 30, 2],
				[-90, 0, 90, 28, 2],
				[-90, 0, 270, 28, 2],
				[-90, 0, 50, 24, 1],
				[-90, 0, 310, 24, 1]
			],
			axon: [[-60, 150]],
			myelin: [],
			end: 150,
			path: [-60, 150],
			x0: -190,
			x1: 200
		};
	return {
		body: [-205, 0, 32],
		dendrites: [
			[-205, 0, 180, 30, 2],
			[-205, 0, 140, 30, 2],
			[-205, 0, 220, 30, 2],
			[-205, 0, 95, 28, 2],
			[-205, 0, 265, 28, 2],
			[-205, 0, 50, 22, 1],
			[-205, 0, 310, 22, 1]
		],
		axon: [[-173, 215]],
		myelin: Array.from({ length: 6 }, (_, k) => [-150 + k * 60, -100 + k * 60] as [number, number]),
		end: 215,
		path: [-173, 215],
		x0: -300,
		x1: 262
	};
}

function branch(
	d: Draw,
	p: SVGElement,
	x: number,
	y: number,
	deg: number,
	len: number,
	depth: number,
	r0 = 0
) {
	const a = (deg * Math.PI) / 180;
	const sx = x + r0 * Math.cos(a);
	const sy = y + r0 * Math.sin(a);
	const ex = sx + len * Math.cos(a);
	const ey = sy + len * Math.sin(a);
	d.line(p, sx, sy, ex, ey, { tone: 'given', sw: 1.6 + depth * 1.4 });
	if (depth > 0) for (const s of [-1, 1]) branch(d, p, ex, ey, deg + s * 32, len * 0.68, depth - 1);
}

function terminals(d: Draw, p: SVGElement, x: number) {
	for (const [dx, dy] of [
		[40, -38],
		[48, 0],
		[40, 38]
	]) {
		d.path(p, `M ${x} 0 Q ${x + dx! * 0.5} ${dy! * 0.2} ${x + dx!} ${dy}`, {
			tone: 'given',
			fill: 0,
			sw: 3
		});
		d.circle(p, x + dx!, dy!, 7, { tone: 'given', fill: 0.55, sw: 2 });
	}
}

export const neuronDef = defineBio(neuronSchema, {
	extent: (e) => {
		const g = neuronGeo(e.kind);
		const top = e.kind === 'sensory' ? -92 : -75;
		return { x0: g.x0, y0: top, x1: g.x1, y1: e.arrow ? 52 : 75 };
	},
	draw: (d, e) => {
		const g = neuronGeo(e.kind);
		const [bx, by, br] = g.body;
		const den = d.part('dendrites');
		if (den)
			for (const [x, y, a, len, depth] of g.dendrites)
				branch(d, den, x, y, a, len, depth, e.kind === 'sensory' ? 0 : br - 2);
		const ax = d.part('axon');
		if (ax) {
			for (const [x0, x1] of g.axon) d.line(ax, x0, 0, x1, 0, { tone: 'given', sw: 5 });
			if (g.stalk)
				d.line(ax, g.stalk[0], g.stalk[1], g.stalk[2], g.stalk[3], { tone: 'given', sw: 5 });
		}
		const my = d.part('myelin');
		if (my && g.myelin.length)
			for (const [x0, x1] of g.myelin)
				d.rect(my, x0, -10, x1 - x0, 20, 9, { tone: 'teal', fill: 0.35, sw: 1.8 });
		const nd = d.part('nodes');
		if (nd && g.myelin.length)
			for (let i = 0; i < g.myelin.length - 1; i++) {
				const gx = (g.myelin[i]![1] + g.myelin[i + 1]![0]) / 2;
				if (g.myelin[i + 1]![0] - g.myelin[i]![1] > 30) continue;
				d.line(nd, gx, -15, gx, -9, { tone: 'ink', sw: 1.4 });
				d.line(nd, gx, 9, gx, 15, { tone: 'ink', sw: 1.4 });
			}
		const te = d.part('terminals');
		if (te) terminals(d, te, g.end);
		const cb = d.part('cellBody');
		if (cb) d.circle(cb, bx, by, br, { tone: 'given', fill: 0.35, sw: 2.4 });
		const nu = d.part('nucleus');
		if (nu) {
			d.circle(nu, bx, by, br * 0.36, { tone: 'unknown', fill: 0.4, sw: 1.8 });
			d.circle(nu, bx + 2, by - 2, 2.5, { tone: 'unknown', fill: 1, stroke: 'none' });
		}
		const dir = e.arrow ? d.part('direction') : null;
		if (dir) d.arrow(dir, [-110, 38, 110, 38], 'muted', { sw: 2.5 });
		if (e.impulse !== undefined) {
			const im = d.part('impulse');
			if (im) {
				const t = clamp(e.impulse);
				const x = g.path[0] + (g.path[1] - g.path[0]) * t;
				d.circle(im, x, 0, 14, { tone: 'accent', fill: 0.3, stroke: 'none' });
				d.circle(im, x, 0, 6.5, { tone: 'accent', fill: 0.95, stroke: 'none' });
			}
		}
	},
	callouts: (e) => {
		const C = (id: string, text: string, to: [number, number], at: [number, number]): Callout => ({
			id,
			text,
			to,
			at
		});
		if (e.kind === 'sensory')
			return [
				C('dendrites', 'dendrites', [-268, -10], [-255, -108]),
				C('myelin', 'myelin sheath', [-150, -10], [-120, -108]),
				C('cellBody', 'cell body', [-38, -80], [-60, -130]),
				C('nucleus', 'nucleus', [-20, -62], [60, -118]),
				C('terminals', 'axon terminals', [266, -38], [240, -108]),
				C('axon', 'axon', [125, 0], [130, 95]),
				C('nodes', 'node of Ranvier', [-182, 12], [-160, 95]),
				C('impulse', 'impulse', [0, 0], [0, 95])
			].filter((c) => c.id !== 'impulse' || e.impulse !== undefined);
		if (e.kind === 'relay')
			return [
				C('dendrites', 'dendrites', [-150, -40], [-170, -95]),
				C('cellBody', 'cell body', [-70, -24], [-40, -95]),
				C('terminals', 'axon terminals', [190, -38], [200, -95]),
				C('nucleus', 'nucleus', [-90, 0], [-150, 90]),
				C('axon', 'axon', [60, 0], [60, 90]),
				C('impulse', 'impulse', [150, 0], [160, 90])
			].filter((c) => c.id !== 'impulse' || e.impulse !== undefined);
		return [
			C('dendrites', 'dendrites', [-268, -36], [-255, -108]),
			C('cellBody', 'cell body', [-188, -26], [-150, -108]),
			C('myelin', 'myelin sheath', [-10, -10], [20, -108]),
			C('terminals', 'axon terminals', [255, -38], [235, -108]),
			C('nucleus', 'nucleus', [-205, 0], [-235, 100]),
			C('axon', 'axon', [-165, 0], [-130, 100]),
			C('nodes', 'node of Ranvier', [-20, 12], [0, 100]),
			C('impulse', 'impulse', [150, 0], [150, 100])
		].filter((c) => c.id !== 'impulse' || e.impulse !== undefined);
	},
	captionY: () => 128
});

/**
 * A neuron drawn left to right in the direction impulses travel (about
 * 560 × 150 at s = 1): motor (cell body at the start), sensory (cell body on
 * a side branch) or relay (short, no myelin).
 */
export const neuron = (
	x: number,
	y: number,
	kind: NeuronEntity['kind'] = 'motor',
	o: Opts<typeof neuronSchema> = {}
): NeuronEntity => neuronDef.make({ x, y, kind, ...o });

// ── synapse ───────────────────────────────────────────────────────────

export const SYNAPSE_PARTS = [
	'axon',
	'knob',
	'mitochondria',
	'vesicles',
	'neurotransmitter',
	'gap',
	'receptors',
	'postsynaptic',
	'direction'
] as const;

export const synapseSchema = z.object({
	type: z.literal('synapse'),
	...base,
	/** 0: transmitter in vesicles; 0.3: a vesicle fuses; 1: transmitter bound to receptors. Tweens. */
	release: z.number().default(0),
	/** An arrow across the top showing the direction the impulse passes. */
	arrow: z.boolean().default(false)
});
export type SynapseEntity = z.output<typeof synapseSchema>;

const RECEPTORS = [-60, -30, 0, 30, 60];
const VESICLES: [number, number][] = [
	[-122, -46],
	[-92, -48],
	[-132, 32],
	[-90, 12],
	[-70, 58],
	[-156, -6]
];

export const synapseDef = defineBio(synapseSchema, {
	extent: () => ({ x0: -300, y0: -110, x1: 300, y1: 110 }),
	draw: (d, e) => {
		const r = clamp(e.release);
		const gap = d.part('gap');
		if (gap) d.rect(gap, -25, -88, 50, 176, 0, { tone: 'blue', fill: 0.07, stroke: 'none' });
		const ax = d.part('axon');
		if (ax) {
			d.rect(ax, -300, -20, 116, 40, 0, { tone: 'given', fill: 0.3, stroke: 'none' });
			d.line(ax, -300, -20, -184, -20, { tone: 'given', sw: 2.4 });
			d.line(ax, -300, 20, -184, 20, { tone: 'given', sw: 2.4 });
		}
		const kn = d.part('knob');
		if (kn) {
			const top =
				'M -185 -20 C -150 -20 -150 -90 -90 -90 L -25 -90 L -25 90 L -90 90 C -150 90 -150 20 -185 20';
			d.path(kn, `${top} Z`, { tone: 'given', fill: 0.3, stroke: 'none' });
			d.path(kn, top, { tone: 'given', fill: 0, sw: 2.4 });
		}
		const ps = d.part('postsynaptic');
		if (ps) {
			const outline = 'M 300 -40 C 200 -60 120 -105 25 -105 L 25 105 C 120 105 200 60 300 40';
			d.path(ps, `${outline} Z`, { tone: 'given', fill: 0.3, stroke: 'none' });
			d.path(ps, outline, { tone: 'given', fill: 0, sw: 2.4 });
		}
		const mi = d.part('mitochondria');
		if (mi) {
			d.ellipse(mi, -46, -72, 17, 8, { tone: 'accent', fill: 0.25, sw: 1.6 });
			d.path(mi, 'M -58 -72 L -54 -77 L -50 -67 L -46 -77 L -42 -67 L -38 -77 L -34 -72', {
				tone: 'accent',
				fill: 0,
				sw: 1.2
			});
		}
		const dot = (p: SVGElement, x: number, y: number) =>
			d.circle(p, x, y, 3.4, { tone: 'accent', fill: 0.95, stroke: 'none' });
		const ve = d.part('vesicles');
		if (ve) {
			for (const [vx, vy] of VESICLES) {
				d.circle(ve, vx, vy, 13, { tone: 'accent', fill: 0.08, sw: 1.6 });
				dot(ve, vx - 4, vy - 3);
				dot(ve, vx + 4, vy - 2);
				dot(ve, vx, vy + 5);
			}
			// The vesicle that moves to the membrane and fuses with it.
			const f = clamp(r / 0.3);
			const fx = -56 + 18 * f;
			if (f < 1) d.circle(ve, fx, 0, 13, { tone: 'accent', fill: 0.08, sw: 1.6 });
			else d.path(ve, 'M -25 -13 A 13 13 0 0 0 -25 13', { tone: 'accent', fill: 0.08, sw: 1.6 });
		}
		const nt = d.part('neurotransmitter');
		if (nt) {
			const f = clamp(r / 0.3);
			const sx = -56 + 18 * f;
			const n = 10;
			for (let i = 0; i < n; i++) {
				const p = clamp(((r - 0.3) / 0.7) * 1.3 - i * 0.03);
				const ox = ((i % 3) - 1) * 4;
				const oy = (Math.floor(i / 3) - 1) * 5;
				const ty = RECEPTORS[i % RECEPTORS.length]! + (i >= 5 ? 4 : -4);
				const x = sx + ox + (18 - sx - ox) * p;
				const y = oy + (ty - oy) * p;
				dot(nt, x, y);
			}
		}
		const re = d.part('receptors');
		if (re)
			for (const y of RECEPTORS)
				d.path(re, `M 14 ${y - 9} L 33 ${y - 9} L 33 ${y + 9} L 14 ${y + 9}`, {
					tone: 'teal',
					fill: 0.25,
					sw: 3.4,
					cap: 'butt'
				});
		const dir = e.arrow ? d.part('direction') : null;
		if (dir) d.arrow(dir, [-250, -60, -200, -60], 'muted', { sw: 2.5 });
		if (dir) d.arrow(dir, [200, -20, 260, -20], 'muted', { sw: 2.5 });
	},
	callouts: () => [
		{ id: 'vesicles', text: 'vesicles', to: [-122, -59], at: [-175, -150] },
		{ id: 'mitochondria', text: 'mitochondrion', to: [-46, -80], at: [-60, -150] },
		{ id: 'neurotransmitter', text: 'neurotransmitter', to: [-4, -8], at: [50, -150] },
		{ id: 'receptors', text: 'receptors', to: [33, -60], at: [190, -150] },
		{ id: 'axon', text: 'axon', to: [-260, 20], at: [-250, 150] },
		{ id: 'knob', text: 'synaptic knob', to: [-100, 90], at: [-112, 150] },
		{ id: 'gap', text: 'synaptic gap', to: [0, 88], at: [8, 150] },
		{ id: 'postsynaptic', text: 'next neuron', to: [180, 62], at: [190, 150] }
	],
	captionY: () => 182
});

/** A synapse: synaptic knob (left), gap, and the next neuron with receptors (about 600 × 220). */
export const synapse = (x: number, y: number, o: Opts<typeof synapseSchema> = {}): SynapseEntity =>
	synapseDef.make({ x, y, ...o });
