import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, INK, label } from '../draw';
import { sx, sy, type Frame } from './frame';

/**
 * A polygon (or open polyline). Points are a flat [x0, y0, x1, y1, …] array
 * so shapes tween smoothly; in scene units, or graph units when `frame` is given.
 */
export interface PolygonEntity {
	type: 'polygon';
	points: number[];
	tone?: Tone;
	/** Fill opacity (0 = outline only). */
	fill?: number;
	dashed?: boolean;
	open?: boolean;
	width?: number;
	/** One label per side (side i joins point i to point i+1); '' to skip. */
	sideLabels?: string[];
	/** One label per corner; '' to skip. */
	cornerLabels?: string[];
	/** Label at the centre. */
	label?: string;
	/** Equal-length marks: number of small ticks on each side (0 = none). */
	ticks?: number[];
	/** Parallel marks: number of arrow heads on each side (0 = none). */
	arrows?: number[];
	frame?: Frame;
	[k: string]: unknown;
}

export const polygonRenderer = defineRenderer<PolygonEntity>((g, e) => {
	const pts: [number, number][] = [];
	for (let i = 0; i + 1 < e.points.length; i += 2) {
		const x = e.points[i]!;
		const y = e.points[i + 1]!;
		pts.push(e.frame ? [sx(e.frame, x), sy(e.frame, y)] : [x, y]);
	}
	if (pts.length < 2) return;
	const c = color(e.tone, 'blue');
	const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ') + (e.open ? '' : ' Z');
	g.append(
		svg('path', {
			d,
			fill: e.open ? 'none' : c,
			'fill-opacity': e.open ? undefined : (e.fill ?? 0.25),
			stroke: e.tone ? c : INK,
			'stroke-width': e.width ?? 2.2,
			'stroke-linejoin': 'round',
			'stroke-dasharray': e.dashed ? '8 6' : undefined
		})
	);
	const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
	const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
	e.sideLabels?.forEach((text, i) => {
		if (!text) return;
		const p = pts[i];
		const q = pts[(i + 1) % pts.length];
		if (!p || !q || (e.open && i === pts.length - 1)) return;
		const mx = (p[0] + q[0]) / 2;
		const my = (p[1] + q[1]) / 2;
		// Push the label outward, away from the centre.
		const len = Math.hypot(mx - cx, my - cy) || 1;
		g.append(
			label(mx + ((mx - cx) / len) * 20, my + ((my - cy) / len) * 20, text, {
				size: 16,
				strong: true
			})
		);
	});
	e.cornerLabels?.forEach((text, i) => {
		const p = pts[i];
		if (!text || !p) return;
		const len = Math.hypot(p[0] - cx, p[1] - cy) || 1;
		g.append(
			label(p[0] + ((p[0] - cx) / len) * 18, p[1] + ((p[1] - cy) / len) * 18, text, {
				size: 16,
				strong: true,
				color: 'var(--muted)'
			})
		);
	});
	// Tick marks across the middle of a side; arrow heads along it.
	pts.forEach((p, i) => {
		const q = pts[(i + 1) % pts.length];
		if (!q || (e.open && i === pts.length - 1)) return;
		const ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
		const mx = (p[0] + q[0]) / 2;
		const my = (p[1] + q[1]) / 2;
		const ux = Math.cos(ang);
		const uy = Math.sin(ang);
		const t = e.ticks?.[i] ?? 0;
		for (let k = 0; k < t; k++) {
			const off = (k - (t - 1) / 2) * 6;
			const bx = mx + ux * off;
			const by = my + uy * off;
			g.append(
				svg('line', {
					x1: bx - uy * 7,
					y1: by + ux * 7,
					x2: bx + uy * 7,
					y2: by - ux * 7,
					stroke: INK,
					'stroke-width': 2
				})
			);
		}
		const a = e.arrows?.[i] ?? 0;
		for (let k = 0; k < a; k++) {
			const off = (k - (a - 1) / 2) * 9;
			g.append(arrowHead(mx + ux * (off + 5), my + uy * (off + 5), ang, 9, INK));
		}
	});
	if (e.label) g.append(label(cx, cy, e.label, { size: 18, strong: true }));
});

export const polygon = (points: number[], o: Partial<PolygonEntity> = {}): PolygonEntity => ({
	type: 'polygon',
	points,
	...o
});

/** Axis-aligned rectangle as a polygon (corners clockwise from top-left). */
export const rect = (x: number, y: number, w: number, h: number, o: Partial<PolygonEntity> = {}) =>
	polygon([x, y, x + w, y, x + w, y + h, x, y + h], o);
