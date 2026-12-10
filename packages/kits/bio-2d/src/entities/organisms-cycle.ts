import { svg } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';
import { z } from 'zod';
import { base, defineBio, textWidth, toneSchema, type Box, type Draw, type Opts } from '../draw';

/*
 * A life cycle: stage names in rounded boxes round a ring (clockwise from
 * the top) or along a row, joined by arrows. Lessons supply the stage
 * names and may put pictures (e.g. `animal` entities) next to each stage:
 * `lifeCycleStage(e, i)` gives a stage's scene position.
 */

export const lifeCycleSchema = z.object({
	type: z.literal('lifeCycle'),
	...base,
	layout: z.enum(['ring', 'row']).default('ring'),
	/** Stage names in order (2–8 fit). */
	stages: z.array(z.string()).min(2).default(['egg', 'larva', 'pupa', 'adult']),
	/** Text in the middle of the ring. */
	title: z.string().optional(),
	/** Index of the stage to emphasise (−1: none). Tweens (rounded). */
	active: z.number().default(-1),
	/** Half-width and half-height of the ring (local units). */
	rx: z.number().default(230),
	ry: z.number().default(140),
	arrowTone: toneSchema.default('muted'),
	/** Ring only: join the last stage back to the first. */
	closed: z.boolean().default(true)
});
export type LifeCycleEntity = z.output<typeof lifeCycleSchema>;

const PILL_SIZE = 15;
const PILL_H = 32;
const pillW = (t: string) => textWidth(t, PILL_SIZE) + 26;

/** Local position of stage i. */
function stageXY(e: LifeCycleEntity, i: number): [number, number] {
	const n = e.stages.length;
	if (e.layout === 'row') return [n === 1 ? 0 : -e.rx + (2 * e.rx * i) / (n - 1), 0];
	const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
	return [e.rx * Math.cos(a), e.ry * Math.sin(a)];
}

/** Scene position of stage i (centre of its box). */
export function lifeCycleStage(e: LifeCycleEntity, i: number): [number, number] {
	const [x, y] = stageXY(e, i);
	return [e.x + x * e.s, e.y + y * e.s];
}

function inside(e: LifeCycleEntity, i: number, x: number, y: number, pad: number) {
	const [cx, cy] = stageXY(e, i);
	const hw = (pillW(e.stages[i]!) / 2 + pad) / e.s;
	const hh = (PILL_H / 2 + pad) / e.s;
	return Math.abs(x - cx) < hw && Math.abs(y - cy) < hh;
}

/** Arrow points (local) from stage i to stage j, clear of both boxes. */
function arrowPts(e: LifeCycleEntity, i: number, j: number): number[] {
	const n = e.stages.length;
	const pts: [number, number][] = [];
	if (e.layout === 'row') {
		const [x0] = stageXY(e, i);
		const [x1] = stageXY(e, j);
		for (let k = 0; k <= 40; k++) pts.push([x0 + ((x1 - x0) * k) / 40, 0]);
	} else {
		const a0 = -Math.PI / 2 + (i / n) * Math.PI * 2;
		const a1 = a0 + (Math.PI * 2) / n;
		for (let k = 0; k <= 60; k++) {
			const a = a0 + ((a1 - a0) * k) / 60;
			pts.push([e.rx * Math.cos(a), e.ry * Math.sin(a)]);
		}
	}
	const clear = pts.filter(([x, y]) => !inside(e, i, x, y, 6) && !inside(e, j, x, y, 6));
	if (clear.length < 2) return [];
	// Thin the samples so the head direction comes from a short final segment.
	const out: number[] = [];
	clear.forEach(([x, y], k) => {
		if (k % 3 === 0 || k === clear.length - 1) out.push(x, y);
	});
	return out;
}

function draw(d: Draw, e: LifeCycleEntity) {
	const n = e.stages.length;
	const active = Math.round(e.active);
	const ar = d.part('arrows');
	if (ar) {
		const last = e.layout === 'ring' && e.closed ? n : n - 1;
		for (let i = 0; i < last; i++) {
			const pts = arrowPts(e, i, (i + 1) % n);
			if (pts.length >= 4) d.arrow(ar, pts, e.arrowTone, { sw: 2.6 });
		}
	}
	e.stages.forEach((name, i) => {
		const p = d.part(`stage${i}`, d.top);
		if (!p) return;
		const [x, y] = d.P(...stageXY(e, i));
		const w = pillW(name);
		const on = i === active;
		const tone = on ? 'accent' : 'ink';
		p.append(
			svg('rect', {
				x: x - w / 2,
				y: y - PILL_H / 2,
				width: w,
				height: PILL_H,
				rx: PILL_H / 2,
				fill: 'var(--card)',
				stroke: color(on ? 'accent' : 'muted'),
				'stroke-width': on ? 3 : 1.8
			})
		);
		if (on)
			p.append(
				svg('rect', {
					x: x - w / 2,
					y: y - PILL_H / 2,
					width: w,
					height: PILL_H,
					rx: PILL_H / 2,
					fill: color('accent'),
					'fill-opacity': 0.15
				})
			);
		p.append(label(x, y, name, { size: PILL_SIZE, strong: on, color: color(tone) }));
	});
	if (e.title && e.layout === 'ring') {
		const t = d.part('title', d.top);
		if (t) t.append(label(e.x, e.y, e.title, { size: 18, strong: true }));
	}
}

function extent(e: LifeCycleEntity): Box {
	const b: Box = { x0: 0, y0: 0, x1: 0, y1: 0 };
	e.stages.forEach((name, i) => {
		const [x, y] = stageXY(e, i);
		const hw = pillW(name) / 2 / e.s;
		const hh = PILL_H / 2 / e.s;
		b.x0 = Math.min(b.x0, x - hw);
		b.x1 = Math.max(b.x1, x + hw);
		b.y0 = Math.min(b.y0, y - hh);
		b.y1 = Math.max(b.y1, y + hh);
	});
	if (e.title && e.layout === 'ring') {
		const hw = textWidth(e.title, 18) / 2 / e.s;
		b.x0 = Math.min(b.x0, -hw);
		b.x1 = Math.max(b.x1, hw);
	}
	return b;
}

export const lifeCycleDef = defineBio(lifeCycleSchema, { extent, draw });

/** A life cycle of named stages round a ring (or along a row with `layout: 'row'`). */
export const lifeCycle = (
	x: number,
	y: number,
	stages: string[] = ['egg', 'larva', 'pupa', 'adult'],
	o: Opts<typeof lifeCycleSchema> = {}
): LifeCycleEntity => lifeCycleDef.make({ x, y, stages, ...o });
