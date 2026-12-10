import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, INK, label } from '../draw';

/**
 * Function mapping diagram: two ovals of values (domain → codomain) with
 * arrows from inputs to outputs. Arrows listed in `bad` are drawn red
 * (e.g. one input with two outputs); `range` rings the outputs that are hit.
 */
export interface MappingEntity {
	type: 'mapping';
	/** Centre of the whole diagram. */
	x: number;
	y: number;
	left: string[];
	right: string[];
	/** [input index, output index]. */
	arrows: [number, number][];
	bad?: [number, number][];
	labels?: [string, string];
	/** Output indices to ring as the range. */
	range?: number[];
	gap: number;
	tone?: Tone;
	[k: string]: unknown;
}

export const mappingRenderer = defineRenderer<MappingEntity>((g, e) => {
	const n = Math.max(e.left.length, e.right.length, 1);
	const rowH = 40;
	const ovalH = n * rowH + 30;
	const lx = e.x - e.gap / 2;
	const rx = e.x + e.gap / 2;
	const ys = (len: number, i: number) => e.y + (i - (len - 1) / 2) * rowH;
	for (const cx of [lx, rx])
		g.append(
			svg('ellipse', {
				cx,
				cy: e.y,
				rx: 60,
				ry: ovalH / 2,
				fill: 'var(--card)',
				stroke: INK,
				'stroke-width': 2
			})
		);
	if (e.labels) {
		g.append(label(lx, e.y - ovalH / 2 - 20, e.labels[0], { size: 16, strong: true }));
		g.append(label(rx, e.y - ovalH / 2 - 20, e.labels[1], { size: 16, strong: true }));
	}
	if (e.range?.length) {
		const ysr = e.range.map((i) => ys(e.right.length, i));
		const top = Math.min(...ysr) - 18;
		const bot = Math.max(...ysr) + 18;
		g.append(
			svg('rect', {
				x: rx - 36,
				y: top,
				width: 72,
				height: bot - top,
				rx: 18,
				fill: 'none',
				stroke: 'var(--tone-result)',
				'stroke-width': 2.2,
				'stroke-dasharray': '6 4'
			})
		);
	}
	const c = color(e.tone, 'accent');
	const isBad = (a: [number, number]) => e.bad?.some((b) => b[0] === a[0] && b[1] === a[1]);
	for (const a of [
		...e.arrows,
		...(e.bad ?? []).filter((b) => !e.arrows.some((x) => x[0] === b[0] && x[1] === b[1]))
	]) {
		const y0 = ys(e.left.length, a[0]);
		const y1 = ys(e.right.length, a[1]);
		const x0 = lx + 26;
		const x1 = rx - 28;
		const stroke = isBad(a) ? 'var(--tone-error)' : c;
		g.append(
			svg('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke, 'stroke-width': 2.2 }),
			arrowHead(x1, y1, Math.atan2(y1 - y0, x1 - x0), 11, stroke)
		);
	}
	e.left.forEach((t, i) =>
		g.append(label(lx, ys(e.left.length, i), t, { size: 18, strong: true }))
	);
	e.right.forEach((t, i) =>
		g.append(label(rx, ys(e.right.length, i), t, { size: 18, strong: true }))
	);
});

export const mapping = (
	x: number,
	y: number,
	left: string[],
	right: string[],
	arrows: [number, number][],
	o: Partial<MappingEntity> = {}
): MappingEntity => ({ type: 'mapping', x, y, left, right, arrows, gap: 260, ...o });
