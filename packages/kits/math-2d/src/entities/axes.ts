import { defineRenderer, svg } from '@dfs/engine';
import { arrowHead, INK, label, LINE } from '../draw';
import { formatNumber } from '../format';
import { sx, sy, type Frame } from './frame';

/** x/y axes with a light grid, ticks and labels. */
export interface AxesEntity extends Frame {
	type: 'axes';
	xstep: number;
	ystep: number;
	xlabel?: string;
	ylabel?: string;
	grid?: boolean;
	[k: string]: unknown;
}

export const axesRenderer = defineRenderer<AxesEntity>((g, e) => {
	const x0 = sx(e, Math.max(e.xmin, Math.min(e.xmax, 0)));
	const y0 = sy(e, Math.max(e.ymin, Math.min(e.ymax, 0)));
	const ticks = (min: number, max: number, step: number) => {
		const out: number[] = [];
		for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step)
			out.push(Math.round(v * 1e6) / 1e6);
		return out;
	};
	const xs = ticks(e.xmin, e.xmax, e.xstep);
	const ys = ticks(e.ymin, e.ymax, e.ystep);
	if (e.grid ?? true) {
		for (const v of xs)
			g.append(
				svg('line', {
					x1: sx(e, v),
					x2: sx(e, v),
					y1: e.y,
					y2: e.y + e.h,
					stroke: LINE,
					'stroke-width': 0.8,
					opacity: 0.6
				})
			);
		for (const v of ys)
			g.append(
				svg('line', {
					y1: sy(e, v),
					y2: sy(e, v),
					x1: e.x,
					x2: e.x + e.w,
					stroke: LINE,
					'stroke-width': 0.8,
					opacity: 0.6
				})
			);
	}
	const axis = { stroke: INK, 'stroke-width': 2 };
	g.append(
		svg('line', { x1: e.x, x2: e.x + e.w + 12, y1: y0, y2: y0, ...axis }),
		svg('line', { x1: x0, x2: x0, y1: e.y + e.h, y2: e.y - 12, ...axis }),
		arrowHead(e.x + e.w + 14, y0, 0, 10, INK),
		arrowHead(x0, e.y - 14, -Math.PI / 2, 10, INK)
	);
	for (const v of xs)
		if (Math.abs(v) > 1e-9 || e.xmin >= 0)
			g.append(
				svg('line', {
					x1: sx(e, v),
					x2: sx(e, v),
					y1: y0 - 4,
					y2: y0 + 4,
					...axis,
					'stroke-width': 1.4
				}),
				label(sx(e, v), y0 + 18, formatNumber(v), { size: 13, halo: true })
			);
	for (const v of ys)
		if (Math.abs(v) > 1e-9)
			g.append(
				svg('line', {
					y1: sy(e, v),
					y2: sy(e, v),
					x1: x0 - 4,
					x2: x0 + 4,
					...axis,
					'stroke-width': 1.4
				}),
				label(x0 - 8, sy(e, v), formatNumber(v), { size: 13, anchor: 'end', halo: true })
			);
	if (e.xlabel)
		g.append(
			label(e.x + e.w, y0 + 40, e.xlabel, { size: 15, strong: true, anchor: 'end', w: 260 })
		);
	if (e.ylabel)
		g.append(
			label(x0 + 10, e.y - 26, e.ylabel, { size: 15, strong: true, anchor: 'start', w: 260 })
		);
});

export const axes = (f: Frame, o: Partial<AxesEntity> = {}): AxesEntity => ({
	type: 'axes',
	...f,
	xstep: 1,
	ystep: 1,
	...o
});
