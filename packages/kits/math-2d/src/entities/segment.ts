import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '../draw';

/** A straight line between two points, optionally with arrow heads and a label. */
export interface SegmentEntity {
	type: 'segment';
	x1: number;
	y1: number;
	x2: number;
	y2: number;
	tone?: Tone;
	width: number;
	dashed?: boolean;
	arrow?: 'end' | 'both';
	label?: string;
	[k: string]: unknown;
}

export const segmentRenderer = defineRenderer<SegmentEntity>((g, e) => {
	const c = color(e.tone, 'ink');
	g.append(
		svg('line', {
			x1: e.x1,
			y1: e.y1,
			x2: e.x2,
			y2: e.y2,
			stroke: c,
			'stroke-width': e.width,
			'stroke-linecap': 'round',
			'stroke-dasharray': e.dashed ? '7 6' : undefined
		})
	);
	const a = Math.atan2(e.y2 - e.y1, e.x2 - e.x1);
	const size = 8 + e.width * 2;
	if (e.arrow) g.append(arrowHead(e.x2, e.y2, a, size, c));
	if (e.arrow === 'both') g.append(arrowHead(e.x1, e.y1, a + Math.PI, size, c));
	if (e.label) {
		const nx = -Math.sin(a) * 18;
		const ny = Math.cos(a) * 18;
		g.append(
			label((e.x1 + e.x2) / 2 - nx, (e.y1 + e.y2) / 2 - ny, e.label, {
				size: 16,
				strong: true,
				color: c
			})
		);
	}
});

export const segment = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	o: Partial<SegmentEntity> = {}
): SegmentEntity => ({
	type: 'segment',
	x1,
	y1,
	x2,
	y2,
	width: 2.5,
	...o
});
