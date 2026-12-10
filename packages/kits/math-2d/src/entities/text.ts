import { defineRenderer, type Tone } from '@dfs/engine';
import { color, label } from '../draw';

/** Free text or a big equation (may contain `$…$` math). */
export interface TextEntity {
	type: 'text';
	x: number;
	y: number;
	text: string;
	size: number;
	tone?: Tone;
	anchor?: 'start' | 'middle' | 'end';
	bold?: boolean;
	/** Box width for wrapping math labels. */
	w?: number;
	[k: string]: unknown;
}

export const textRenderer = defineRenderer<TextEntity>((g, e) => {
	g.append(
		label(e.x, e.y, e.text, {
			size: e.size,
			anchor: e.anchor ?? 'middle',
			color: color(e.tone),
			weight: e.bold === false ? 400 : 700,
			w: e.w ?? Math.max(200, e.text.length * e.size * 0.75),
			h: e.size * 2.2
		})
	);
});

export const text = (
	x: number,
	y: number,
	value: string,
	o: Partial<TextEntity> = {}
): TextEntity => ({
	type: 'text',
	x,
	y,
	text: value,
	size: 22,
	...o
});
