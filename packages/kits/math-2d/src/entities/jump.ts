import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '../draw';

/** Curved arrow between two x positions on the same baseline (a move on a number line). */
export interface JumpEntity {
	type: 'jump';
	x0: number;
	x1: number;
	y: number;
	height: number;
	tone?: Tone;
	label?: string;
	/** Draw below the line instead of above. */
	below?: boolean;
	dashed?: boolean;
	[k: string]: unknown;
}

export const jumpRenderer = defineRenderer<JumpEntity>((g, e) => {
	const mid = (e.x0 + e.x1) / 2;
	const sign = e.below ? 1 : -1;
	const top = e.y + sign * e.height;
	const c = color(e.tone, 'result');
	g.append(
		svg('path', {
			d: `M ${e.x0} ${e.y} Q ${mid} ${top} ${e.x1} ${e.y}`,
			fill: 'none',
			stroke: c,
			'stroke-width': 3,
			'stroke-linecap': 'round',
			'stroke-dasharray': e.dashed ? '7 6' : undefined
		})
	);
	// Tangent at the end of a quadratic Bézier points from the control point to the end.
	const ang = Math.atan2(e.y - top, e.x1 - mid);
	g.append(arrowHead(e.x1, e.y, ang, 13, c));
	if (e.label)
		g.append(
			label(mid, e.y + sign * (e.height / 2 + 14), e.label, {
				size: 17,
				strong: true,
				color: c,
				halo: true
			})
		);
});

export const jump = (
	x0: number,
	x1: number,
	y: number,
	o: Partial<JumpEntity> = {}
): JumpEntity => ({
	type: 'jump',
	x0,
	x1,
	y,
	height: Math.min(140, Math.abs(x1 - x0) * 0.6 + 30),
	...o
});
