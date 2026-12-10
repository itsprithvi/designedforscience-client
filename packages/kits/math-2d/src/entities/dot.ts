import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';

/** A point, optionally labelled (label may contain `$…$` math). */
export interface DotEntity {
	type: 'dot';
	x: number;
	y: number;
	r: number;
	tone?: Tone;
	label?: string;
	/** Hollow dot (an excluded end point). */
	hollow?: boolean;
	labelPos?: 'above' | 'below';
	[k: string]: unknown;
}

export const dotRenderer = defineRenderer<DotEntity>((g, e) => {
	const c = color(e.tone, 'given');
	g.append(
		svg('circle', {
			cx: e.x,
			cy: e.y,
			r: e.r,
			fill: e.hollow ? 'var(--paper)' : c,
			stroke: e.hollow ? c : INK,
			'stroke-width': 2
		})
	);
	if (e.label) {
		const dy = e.labelPos === 'below' ? e.r + 18 : -e.r - 16;
		g.append(label(e.x, e.y + dy, e.label, { size: 17, strong: true, halo: true }));
	}
});

export const dot = (x: number, y: number, o: Partial<DotEntity> = {}): DotEntity => ({
	type: 'dot',
	x,
	y,
	r: 9,
	...o
});
