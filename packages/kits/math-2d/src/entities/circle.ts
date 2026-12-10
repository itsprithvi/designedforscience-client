import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '../draw';

/** A plain circle (plate, outline, highlight ring). */
export interface CircleEntity {
	type: 'circle';
	cx: number;
	cy: number;
	r: number;
	tone?: Tone;
	filled?: boolean;
	dashed?: boolean;
	label?: string;
	[k: string]: unknown;
}

export const circleRenderer = defineRenderer<CircleEntity>((g, e) => {
	const c = color(e.tone, 'ink');
	g.append(
		svg('circle', {
			cx: e.cx,
			cy: e.cy,
			r: e.r,
			fill: e.filled ? c : 'none',
			'fill-opacity': e.filled ? 0.18 : undefined,
			stroke: c,
			'stroke-width': 2.2,
			'stroke-dasharray': e.dashed ? '7 6' : undefined
		})
	);
	if (e.label) g.append(label(e.cx, e.cy + e.r + 20, e.label, { size: 16, strong: true }));
});

export const circle = (
	cx: number,
	cy: number,
	r: number,
	o: Partial<CircleEntity> = {}
): CircleEntity => ({
	type: 'circle',
	cx,
	cy,
	r,
	...o
});
