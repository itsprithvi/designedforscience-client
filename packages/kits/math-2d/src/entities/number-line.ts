import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '../draw';
import { formatNumber } from '../format';

/**
 * A number line from `min` to `max` with a tick every `step`.
 * Horizontal by default (x, y = left end); vertical lines grow upward from
 * (x, y) = bottom end, for thermometers and lifts.
 */
export interface NumberLineEntity {
	type: 'numberLine';
	x: number;
	y: number;
	width: number;
	min: number;
	max: number;
	step: number;
	tone?: Tone;
	vertical?: boolean;
	/** Label every nth tick (default 1); 0 = no labels. */
	labelEvery?: number;
	/** Custom labels by value, e.g. { 0: 'sea level' }. */
	labels?: Record<string, string>;
	/** Arrow heads at both ends (the line goes on forever). */
	arrows?: boolean;
	[k: string]: unknown;
}

const nice = (v: number) => Math.round(v * 1e9) / 1e9;

export const numberLineRenderer = defineRenderer<NumberLineEntity>((g, e) => {
	const c = color(e.tone);
	const span = e.max - e.min || 1;
	const count = Math.round(span / e.step);
	const every = e.labelEvery ?? 1;
	const pos = (v: number) => ((v - e.min) / span) * e.width;
	const P = (t: number, off = 0) =>
		e.vertical ? { x: e.x + off, y: e.y - t } : { x: e.x + t, y: e.y + off };

	const a = P(e.arrows ? -16 : 0);
	const b = P(e.width + (e.arrows ? 16 : 0));
	g.append(
		svg('line', {
			x1: a.x,
			y1: a.y,
			x2: b.x,
			y2: b.y,
			stroke: c,
			'stroke-width': 2.5,
			'stroke-linecap': 'round'
		})
	);
	if (e.arrows) {
		const ang = e.vertical ? -Math.PI / 2 : 0;
		g.append(arrowHead(b.x, b.y, ang, 11, c), arrowHead(a.x, a.y, ang + Math.PI, 11, c));
	}
	for (let i = 0; i <= count; i++) {
		const v = nice(e.min + i * e.step);
		const t = pos(v);
		const major = Math.abs(v) < 1e-9 || i === 0 || i === count;
		const len = major ? 9 : 6;
		const p0 = P(t, -len);
		const p1 = P(t, len);
		g.append(
			svg('line', {
				x1: p0.x,
				y1: p0.y,
				x2: p1.x,
				y2: p1.y,
				stroke: c,
				'stroke-width': major ? 2.5 : 1.5
			})
		);
		const custom = e.labels?.[String(v)];
		if (custom !== undefined || (every > 0 && i % every === 0)) {
			const lp = e.vertical ? P(t, -18) : P(t, 28);
			g.append(
				label(lp.x, lp.y, custom ?? formatNumber(v), {
					size: 15,
					color: c,
					anchor: e.vertical ? 'end' : 'middle',
					w: 120,
					halo: true
				})
			);
		}
	}
});

export const numberLine = (o: Partial<NumberLineEntity> = {}): NumberLineEntity => ({
	type: 'numberLine',
	x: 80,
	y: 300,
	width: 640,
	min: 0,
	max: 10,
	step: 1,
	...o
});

/** Scene x of value `v` on a horizontal line (or y on a vertical one). */
export const at = (
	line: Pick<NumberLineEntity, 'x' | 'width' | 'min' | 'max'> &
		Partial<Pick<NumberLineEntity, 'y' | 'vertical'>>,
	v: number
) => {
	const t = ((v - line.min) / (line.max - line.min || 1)) * line.width;
	return line.vertical ? (line.y ?? 0) - t : line.x + t;
};
