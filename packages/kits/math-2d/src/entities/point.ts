import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';
import { formatNumber } from '../format';
import { frameOf, sx, sy, type Frame } from './frame';

/**
 * A point at graph coordinates (px, py) on a frame, with optional dashed
 * guides to both axes and an "(x, y)" label. Use it for draggable points.
 */
export interface PointEntity extends Frame {
	type: 'point';
	px: number;
	py: number;
	tone?: Tone;
	r?: number;
	/** Text label; `true` shows the live coordinates "(x, y)". */
	label?: string | boolean;
	labelPos?: 'ne' | 'nw' | 'se' | 'sw';
	/** Dashed lines down to the x-axis and across to the y-axis. */
	guides?: boolean;
	hollow?: boolean;
	[k: string]: unknown;
}

export const pointRenderer = defineRenderer<PointEntity>((g, e) => {
	const f = frameOf(e);
	const x = sx(f, e.px);
	const y = sy(f, e.py);
	const c = color(e.tone, 'accent');
	if (e.guides) {
		const x0 = sx(f, Math.max(f.xmin, Math.min(f.xmax, 0)));
		const y0 = sy(f, Math.max(f.ymin, Math.min(f.ymax, 0)));
		const dash = { stroke: c, 'stroke-width': 1.6, 'stroke-dasharray': '5 5', opacity: 0.8 };
		g.append(
			svg('line', { x1: x, y1: y, x2: x, y2: y0, ...dash }),
			svg('line', { x1: x, y1: y, x2: x0, y2: y, ...dash })
		);
	}
	const r = e.r ?? 8;
	// A wide transparent ring makes the point easy to grab on touch screens.
	g.append(svg('circle', { cx: x, cy: y, r: r + 12, fill: 'transparent' }));
	g.append(
		svg('circle', {
			cx: x,
			cy: y,
			r,
			fill: e.hollow ? 'var(--paper)' : c,
			stroke: e.hollow ? c : INK,
			'stroke-width': 2
		})
	);
	if (e.label) {
		const text = e.label === true ? `(${formatNumber(e.px)}, ${formatNumber(e.py)})` : e.label;
		const pos = e.labelPos ?? 'ne';
		const dx = pos.endsWith('e') ? 12 : -12;
		const dy = pos.startsWith('n') ? -18 : 18;
		g.append(
			label(x + dx, y + dy, text, {
				size: 16,
				strong: true,
				halo: true,
				anchor: dx > 0 ? 'start' : 'end',
				color: c
			})
		);
	}
});

export const point = (
	f: Frame,
	px: number,
	py: number,
	o: Partial<PointEntity> = {}
): PointEntity => ({
	type: 'point',
	...f,
	px,
	py,
	...o
});
