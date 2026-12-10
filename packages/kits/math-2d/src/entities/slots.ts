import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label, PAPER } from '../draw';

/**
 * A row of slots for the counting principle: boxes holding a value (number of
 * options, "?" or ''), a caption under each ("1st"), and a separator between
 * neighbours ("×" by default). A separator of "|" draws a split marker.
 */
export interface SlotsEntity {
	type: 'slots';
	/** Top-left of the first box. */
	x: number;
	y: number;
	w: number;
	h: number;
	/** Space between boxes (the separator sits in the middle of it). */
	gap: number;
	values: (string | number)[];
	captions?: string[];
	/** One tone per slot ('' or undefined = plain). */
	tones?: (Tone | '' | undefined)[];
	/** Separator between every pair of slots (default "×"). */
	sep?: string;
	/** Per-gap separators (gap i is between slot i and i + 1); overrides `sep`. */
	seps?: string[];
	/** Text after the last box, e.g. "$= 24$". */
	result?: string;
	size?: number;
	[k: string]: unknown;
}

/** Centre of slot i in scene units (for sliding a counter into it). */
export const slotCentre = (e: Pick<SlotsEntity, 'x' | 'y' | 'w' | 'h' | 'gap'>, i: number) => ({
	x: e.x + i * (e.w + e.gap) + e.w / 2,
	y: e.y + e.h / 2
});

export const slotsRenderer = defineRenderer<SlotsEntity>((g, e) => {
	const n = e.values.length;
	e.values.forEach((v, i) => {
		const x = e.x + i * (e.w + e.gap);
		const t = e.tones?.[i];
		const c = t ? color(t) : INK;
		g.append(
			svg('rect', {
				x,
				y: e.y,
				width: e.w,
				height: e.h,
				rx: 8,
				fill: t ? c : PAPER,
				'fill-opacity': t ? 0.18 : 1,
				stroke: c,
				'stroke-width': 2.2
			})
		);
		const text = String(v);
		if (text)
			g.append(
				label(x + e.w / 2, e.y + e.h / 2, text, {
					size: e.size ?? 26,
					strong: true,
					w: e.w - 6,
					h: e.h,
					color: text === '?' ? 'var(--tone-unknown)' : undefined
				})
			);
		const cap = e.captions?.[i];
		if (cap) g.append(label(x + e.w / 2, e.y + e.h + 18, cap, { size: 15, color: 'var(--muted)' }));
		if (i < n - 1) {
			const s = e.seps?.[i] ?? e.sep ?? '×';
			const mx = x + e.w + e.gap / 2;
			if (s === '|')
				g.append(
					svg('line', {
						x1: mx,
						x2: mx,
						y1: e.y - 10,
						y2: e.y + e.h + 10,
						stroke: 'var(--tone-accent)',
						'stroke-width': 3,
						'stroke-dasharray': '6 4',
						'stroke-linecap': 'round'
					})
				);
			else if (s) g.append(label(mx, e.y + e.h / 2, s, { size: 24, color: 'var(--muted)' }));
		}
	});
	if (e.result && n)
		g.append(
			label(e.x + n * (e.w + e.gap) - e.gap + 16, e.y + e.h / 2, e.result, {
				size: 24,
				strong: true,
				anchor: 'start'
			})
		);
});

export const slots = (
	x: number,
	y: number,
	values: (string | number)[],
	o: Partial<SlotsEntity> = {}
): SlotsEntity => ({
	type: 'slots',
	x,
	y,
	w: 70,
	h: 70,
	gap: 44,
	values,
	...o
});
