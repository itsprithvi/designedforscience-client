import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '../draw';

/** A highlighted stretch of a number line: band with open/closed ends, or a brace. */
export interface IntervalEntity {
	type: 'interval';
	x0: number;
	x1: number;
	y: number;
	tone?: Tone;
	style?: 'band' | 'brace';
	/** Filled dot (included) or hollow dot (not included) at each end; omit for none. */
	start?: 'closed' | 'open';
	end?: 'closed' | 'open';
	label?: string;
	[k: string]: unknown;
}

export const intervalRenderer = defineRenderer<IntervalEntity>((g, e) => {
	const c = color(e.tone, 'result');
	if (e.style === 'brace') {
		const y = e.y - 22;
		const m = (e.x0 + e.x1) / 2;
		g.append(
			svg('path', {
				d: `M ${e.x0} ${y + 8} Q ${e.x0} ${y} ${e.x0 + 10} ${y} L ${m - 8} ${y} Q ${m} ${y} ${m} ${y - 8} Q ${m} ${y} ${m + 8} ${y} L ${e.x1 - 10} ${y} Q ${e.x1} ${y} ${e.x1} ${y + 8}`,
				fill: 'none',
				stroke: c,
				'stroke-width': 2.4,
				'stroke-linecap': 'round'
			})
		);
		if (e.label) g.append(label(m, y - 22, e.label, { size: 16, strong: true, color: c }));
		return;
	}
	g.append(
		svg('line', {
			x1: e.x0,
			x2: e.x1,
			y1: e.y,
			y2: e.y,
			stroke: c,
			'stroke-width': 8,
			'stroke-linecap': 'butt',
			opacity: 0.75
		})
	);
	const end = (x: number, kind: 'closed' | 'open' | undefined) => {
		if (kind)
			g.append(
				svg('circle', {
					cx: x,
					cy: e.y,
					r: 7,
					fill: kind === 'closed' ? c : 'var(--paper)',
					stroke: c,
					'stroke-width': 2.5
				})
			);
	};
	end(e.x0, e.start);
	end(e.x1, e.end);
	if (e.label)
		g.append(label((e.x0 + e.x1) / 2, e.y - 24, e.label, { size: 16, strong: true, color: c }));
});

export const interval = (
	x0: number,
	x1: number,
	y: number,
	o: Partial<IntervalEntity> = {}
): IntervalEntity => ({
	type: 'interval',
	x0,
	x1,
	y,
	...o
});
