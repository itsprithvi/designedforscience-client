import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '../draw';

/** A ray: starts at (x, y) and heads off at `angle` degrees (counter-clockwise), with an arrow tip. */
export interface RayEntity {
	type: 'ray';
	x: number;
	y: number;
	angle: number;
	length: number;
	tone?: Tone;
	dashed?: boolean;
	/** Dot at the start point. */
	start?: boolean;
	label?: string;
	[k: string]: unknown;
}

export const rayRenderer = defineRenderer<RayEntity>((g, e) => {
	const c = color(e.tone, 'ink');
	const a = (e.angle * Math.PI) / 180;
	const x2 = e.x + e.length * Math.cos(a);
	const y2 = e.y - e.length * Math.sin(a);
	g.append(
		svg('line', {
			x1: e.x,
			y1: e.y,
			x2,
			y2,
			stroke: c,
			'stroke-width': 2.5,
			'stroke-linecap': 'round',
			'stroke-dasharray': e.dashed ? '8 6' : undefined
		})
	);
	g.append(arrowHead(x2, y2, Math.atan2(y2 - e.y, x2 - e.x), 13, c));
	if (e.start) g.append(svg('circle', { cx: e.x, cy: e.y, r: 5, fill: c }));
	if (e.label)
		g.append(
			label(x2 + 14 * Math.cos(a), y2 - 14 * Math.sin(a) - 8, e.label, {
				size: 16,
				strong: true,
				color: c,
				halo: true
			})
		);
});

export const ray = (
	x: number,
	y: number,
	angle: number,
	length: number,
	o: Partial<RayEntity> = {}
): RayEntity => ({
	type: 'ray',
	x,
	y,
	angle,
	length,
	...o
});
