import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, INK, label } from '../draw';

/** Function machine: input → [rule] → output. `reverse` runs it backwards. */
export interface MachineEntity {
	type: 'machine';
	/** Centre of the box. */
	x: number;
	y: number;
	w: number;
	h: number;
	rule: string;
	input?: string;
	output?: string;
	reverse?: boolean;
	tone?: Tone;
	[k: string]: unknown;
}

export const machineRenderer = defineRenderer<MachineEntity>((g, e) => {
	const c = color(e.tone, 'accent');
	const x0 = e.x - e.w / 2;
	const y0 = e.y - e.h / 2;
	const arm = 110;
	g.append(
		svg('rect', { x: x0 + 3, y: y0 + 4, width: e.w, height: e.h, rx: 14, fill: INK }),
		svg('rect', {
			x: x0,
			y: y0,
			width: e.w,
			height: e.h,
			rx: 14,
			fill: 'var(--orange)',
			stroke: INK,
			'stroke-width': 2
		}),
		label(e.x, e.y, e.rule, { size: 26, strong: true, w: e.w - 16, h: e.h })
	);
	const inX = x0 - arm;
	const outX = x0 + e.w + arm;
	const line = { stroke: c, 'stroke-width': 3, 'stroke-linecap': 'round' };
	g.append(
		svg('line', { x1: inX, x2: x0 - 6, y1: e.y, y2: e.y, ...line }),
		svg('line', { x1: x0 + e.w + 6, x2: outX, y1: e.y, y2: e.y, ...line })
	);
	if (e.reverse) {
		g.append(arrowHead(inX, e.y, Math.PI, 14, c), arrowHead(x0 + e.w + 6, e.y, Math.PI, 14, c));
	} else {
		g.append(arrowHead(x0 - 6, e.y, 0, 14, c), arrowHead(outX, e.y, 0, 14, c));
	}
	if (e.input)
		g.append(label(inX - 10, e.y, e.input, { anchor: 'end', size: 24, strong: true, w: 140 }));
	if (e.output)
		g.append(label(outX + 10, e.y, e.output, { anchor: 'start', size: 24, strong: true, w: 140 }));
});

export const machine = (
	x: number,
	y: number,
	rule: string,
	o: Partial<MachineEntity> = {}
): MachineEntity => ({
	type: 'machine',
	x,
	y,
	w: 170,
	h: 90,
	rule,
	...o
});
