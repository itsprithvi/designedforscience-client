import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { label } from '@dfs/kit-math-2d';
import { iso, isoEllipse, type IsoFrame } from '../iso';
import { EDGE, faceFill, HIDDEN, WATER } from './shade';

/*
 * Round solids: cylinder, cone and sphere, centred on the floor point (0, 0)
 * of their frame. `fill` (0–1) shows a water level; `glass` draws them
 * see-through so the water shows.
 */

interface Round extends IsoFrame {
	r: number;
	tone?: Tone;
	glass?: boolean;
	fill?: number;
	hidden?: boolean;
	labels?: { r?: string; h?: string; l?: string };
}

export interface IsoCylinderEntity extends Round {
	type: 'isoCylinder';
	h: number;
	[k: string]: unknown;
}

export interface IsoConeEntity extends Round {
	type: 'isoCone';
	h: number;
	/** Point down (a party hat / funnel) instead of up. */
	apexDown?: boolean;
	[k: string]: unknown;
}

export interface IsoSphereEntity extends Round {
	type: 'isoSphere';
	/** Height of the centre above the floor (default r: resting on the floor). */
	z?: number;
	[k: string]: unknown;
}

const ell = (e: { x: number; y: number; rx: number; ry: number }, attrs: Record<string, unknown>) =>
	svg('ellipse', {
		cx: e.x,
		cy: e.y,
		rx: e.rx,
		ry: e.ry,
		...(attrs as Record<string, string | number>)
	});

/** Lower half of an ellipse as a path (the front edge of a base). */
const frontHalf = (e: { x: number; y: number; rx: number; ry: number }) =>
	`M ${e.x - e.rx} ${e.y} A ${e.rx} ${e.ry} 0 0 0 ${e.x + e.rx} ${e.y}`;
const backHalf = (e: { x: number; y: number; rx: number; ry: number }) =>
	`M ${e.x - e.rx} ${e.y} A ${e.rx} ${e.ry} 0 0 1 ${e.x + e.rx} ${e.y}`;

export const isoCylinderRenderer = defineRenderer<IsoCylinderEntity>((g, e) => {
	const b = isoEllipse(e, 0, 0, 0, e.r);
	const t = isoEllipse(e, 0, 0, e.h, e.r);
	const body = `M ${b.x - b.rx} ${b.y} L ${t.x - t.rx} ${t.y} A ${t.rx} ${t.ry} 0 0 0 ${t.x + t.rx} ${t.y} L ${b.x + b.rx} ${b.y} A ${b.rx} ${b.ry} 0 0 1 ${b.x - b.rx} ${b.y} Z`;
	if (e.glass || e.hidden) g.append(svg('path', { d: backHalf(b), ...HIDDEN }));
	g.append(
		svg('path', { d: body, ...(e.glass ? { fill: 'none' } : faceFill(e.tone, 'right')), ...EDGE })
	);
	if (e.fill && e.fill > 0) {
		const w = isoEllipse(e, 0, 0, Math.min(1, e.fill) * e.h, e.r);
		g.append(
			svg('path', {
				d: `M ${b.x - b.rx} ${b.y} L ${w.x - w.rx} ${w.y} A ${w.rx} ${w.ry} 0 0 0 ${w.x + w.rx} ${w.y} L ${b.x + b.rx} ${b.y} A ${b.rx} ${b.ry} 0 0 1 ${b.x - b.rx} ${b.y} Z`,
				...WATER
			}),
			ell(w, { ...WATER, 'fill-opacity': 0.5, stroke: 'var(--tone-blue)', 'stroke-width': 1.2 })
		);
	}
	g.append(ell(t, { ...(e.glass ? { fill: 'none' } : faceFill(e.tone, 'top')), ...EDGE }));
	if (e.glass) g.append(svg('path', { d: frontHalf(b), fill: 'none', ...EDGE }));
	if (e.labels?.r) {
		g.append(
			svg('line', { x1: t.x, y1: t.y, x2: t.x + t.rx, y2: t.y, ...EDGE, 'stroke-dasharray': '4 3' })
		);
		g.append(label(t.x + t.rx / 2, t.y - 14, e.labels.r, { size: 16, strong: true }));
	}
	if (e.labels?.h)
		g.append(
			label(b.x + b.rx + 12, (b.y + t.y) / 2, e.labels.h, {
				size: 16,
				strong: true,
				anchor: 'start'
			})
		);
});

export const isoConeRenderer = defineRenderer<IsoConeEntity>((g, e) => {
	const down = Boolean(e.apexDown);
	const baseZ = down ? e.h : 0;
	const b = isoEllipse(e, 0, 0, baseZ, e.r);
	const [ax, ay] = iso(e, 0, 0, down ? 0 : e.h);
	// Tangent points: for a narrow ellipse the silhouette meets close to the ellipse's ends.
	const side = `M ${b.x - b.rx} ${b.y} L ${ax} ${ay} L ${b.x + b.rx} ${b.y}`;
	if (!down) {
		if (e.glass || e.hidden) g.append(svg('path', { d: backHalf(b), ...HIDDEN }));
		g.append(
			svg('path', {
				d: `${side} A ${b.rx} ${b.ry} 0 0 1 ${b.x - b.rx} ${b.y} Z`,
				...(e.glass ? { fill: 'none' } : faceFill(e.tone, 'right')),
				...EDGE
			})
		);
	} else {
		g.append(
			svg('path', {
				d: `${side} A ${b.rx} ${b.ry} 0 0 0 ${b.x - b.rx} ${b.y} Z`,
				...(e.glass ? { fill: 'none' } : faceFill(e.tone, 'right')),
				...EDGE
			})
		);
	}
	if (e.fill && e.fill > 0) {
		const t = Math.min(1, e.fill);
		if (down) {
			// Water in a funnel: a smaller cone from the tip up to the level.
			const w = isoEllipse(e, 0, 0, t * e.h, e.r * t);
			g.append(
				svg('path', {
					d: `M ${w.x - w.rx} ${w.y} L ${ax} ${ay} L ${w.x + w.rx} ${w.y} A ${w.rx} ${w.ry} 0 0 0 ${w.x - w.rx} ${w.y} Z`,
					...WATER
				}),
				ell(w, { ...WATER, 'fill-opacity': 0.5 })
			);
		} else {
			// Water in an upright cone: a frustum from the base up to the level.
			const w = isoEllipse(e, 0, 0, t * e.h, e.r * (1 - t));
			g.append(
				svg('path', {
					d: `M ${b.x - b.rx} ${b.y} L ${w.x - w.rx} ${w.y} A ${w.rx} ${w.ry} 0 0 0 ${w.x + w.rx} ${w.y} L ${b.x + b.rx} ${b.y} A ${b.rx} ${b.ry} 0 0 1 ${b.x - b.rx} ${b.y} Z`,
					...WATER
				}),
				ell(w, { ...WATER, 'fill-opacity': 0.5 })
			);
		}
	}
	if (down)
		g.append(ell(b, { ...(e.glass ? { fill: 'none' } : faceFill(e.tone, 'top')), ...EDGE }));
	else if (e.glass) g.append(svg('path', { d: frontHalf(b), fill: 'none', ...EDGE }));
	if (e.labels?.h) {
		const [bx, by] = iso(e, 0, 0, baseZ);
		g.append(svg('line', { x1: bx, y1: by, x2: ax, y2: ay, ...EDGE, 'stroke-dasharray': '4 3' }));
		g.append(
			label((bx + ax) / 2 - 10, (by + ay) / 2, e.labels.h, {
				size: 16,
				strong: true,
				anchor: 'end'
			})
		);
	}
	if (e.labels?.r) {
		g.append(
			svg('line', { x1: b.x, y1: b.y, x2: b.x + b.rx, y2: b.y, ...EDGE, 'stroke-dasharray': '4 3' })
		);
		g.append(label(b.x + b.rx / 2, b.y + 16, e.labels.r, { size: 16, strong: true }));
	}
	if (e.labels?.l)
		g.append(
			label((ax + b.x + b.rx) / 2 + 14, (ay + b.y) / 2, e.labels.l, {
				size: 16,
				strong: true,
				anchor: 'start'
			})
		);
});

export const isoSphereRenderer = defineRenderer<IsoSphereEntity>((g, e) => {
	const z = e.z ?? e.r;
	const [cx, cy] = iso(e, 0, 0, z);
	// Same scale as the isometric circles, so a sphere fits snugly inside a cylinder of radius r.
	const R = Math.sqrt(1.5) * e.r * e.s;
	const eq = isoEllipse(e, 0, 0, z, e.r);
	g.append(
		svg('circle', {
			cx,
			cy,
			r: R,
			...(e.glass ? { fill: 'none' } : faceFill(e.tone, 'right')),
			...EDGE
		})
	);
	g.append(
		svg('path', { d: backHalf(eq), ...HIDDEN }),
		svg('path', { d: frontHalf(eq), fill: 'none', ...EDGE, 'stroke-width': 1.2 })
	);
	g.append(
		svg('circle', { cx: cx - R * 0.35, cy: cy - R * 0.4, r: R * 0.18, fill: '#fff', opacity: 0.35 })
	);
	if (e.labels?.r) {
		g.append(
			svg('line', { x1: cx, y1: cy, x2: cx + eq.rx, y2: cy, ...EDGE, 'stroke-dasharray': '4 3' })
		);
		g.append(label(cx + eq.rx / 2, cy - 14, e.labels.r, { size: 16, strong: true }));
	}
});

export const isoCylinder = (
	f: IsoFrame,
	r: number,
	h: number,
	o: Partial<IsoCylinderEntity> = {}
): IsoCylinderEntity => ({ type: 'isoCylinder', ...f, r, h, ...o });
export const isoCone = (
	f: IsoFrame,
	r: number,
	h: number,
	o: Partial<IsoConeEntity> = {}
): IsoConeEntity => ({ type: 'isoCone', ...f, r, h, ...o });
export const isoSphere = (
	f: IsoFrame,
	r: number,
	o: Partial<IsoSphereEntity> = {}
): IsoSphereEntity => ({ type: 'isoSphere', ...f, r, ...o });
