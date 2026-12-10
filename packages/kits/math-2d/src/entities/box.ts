import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';

/**
 * A mystery box: a variable is a box holding a number we don't know yet.
 * Closed it shows its name on the lid (?, x, y); `open` shows what's inside.
 */
export interface BoxEntity {
	type: 'box';
	/** Centre. */
	x: number;
	y: number;
	size: number;
	name: string;
	tone?: Tone;
	open?: boolean;
	/** What an open box shows (a number or short text). */
	content?: string;
	[k: string]: unknown;
}

export const boxRenderer = defineRenderer<BoxEntity>((g, e) => {
	const s = e.size;
	const c = color(e.tone, 'unknown');
	const x0 = e.x - s / 2;
	const y0 = e.y - s / 2;
	g.append(
		svg('rect', { x: x0 + 3, y: y0 + 4, width: s, height: s, rx: 6, fill: INK, opacity: 0.85 }),
		// Solid base so the tinted face doesn't let the shadow show through.
		svg('rect', { x: x0, y: y0, width: s, height: s, rx: 6, fill: 'var(--card)' }),
		svg('rect', {
			x: x0,
			y: y0,
			width: s,
			height: s,
			rx: 6,
			fill: c,
			'fill-opacity': e.open ? 0.12 : 0.28,
			stroke: INK,
			'stroke-width': 2
		})
	);
	if (e.open) {
		// Lid tipped back over the top-left corner.
		g.append(
			svg('path', {
				d: `M ${x0} ${y0} L ${x0 - s * 0.18} ${y0 - s * 0.32} L ${x0 + s * 0.82} ${y0 - s * 0.32} L ${x0 + s} ${y0}`,
				fill: c,
				'fill-opacity': 0.35,
				stroke: INK,
				'stroke-width': 2
			}),
			label(e.x - s * 0.18 + s * 0.32, y0 - s * 0.17, e.name, { size: s * 0.24, strong: true }),
			label(e.x, e.y, e.content ?? '', { size: s * 0.42, strong: true })
		);
	} else {
		g.append(
			svg('line', {
				x1: x0,
				x2: x0 + s,
				y1: y0 + s * 0.22,
				y2: y0 + s * 0.22,
				stroke: INK,
				'stroke-width': 1.6
			}),
			label(e.x, e.y + s * 0.1, e.name, { size: s * 0.42, strong: true })
		);
	}
});

export const box = (x: number, y: number, name: string, o: Partial<BoxEntity> = {}): BoxEntity => ({
	type: 'box',
	x,
	y,
	size: 60,
	name,
	...o
});
