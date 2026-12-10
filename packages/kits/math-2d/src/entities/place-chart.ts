import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label, LINE, PAPER } from '../draw';

/** Place-value columns with one digit (or blank) per column. */
export interface PlaceChartEntity {
	type: 'placeChart';
	/** Top-left corner. */
	x: number;
	y: number;
	/** Column headings, biggest place first (e.g. ["Hundreds", "Tens", "Ones"]). */
	headers: string[];
	/** One digit per column; null = empty cell. */
	digits: (string | null)[];
	colW: number;
	h: number;
	tone?: Tone;
	/** Column indices to highlight / fade. */
	highlight?: number[];
	fade?: number[];
	/** Brackets above groups of columns (e.g. "thousands", "lakhs"). */
	groups?: { from: number; to: number; label: string }[];
	/** Count of unit dots to draw in each column (regrouping pictures); 10+ glows. */
	counts?: number[];
	/** Index of a decimal point drawn after this column. */
	pointAfter?: number;
	[k: string]: unknown;
}

export const placeChartRenderer = defineRenderer<PlaceChartEntity>((g, e) => {
	const headH = 34;
	const hi = color(e.tone, 'given');
	const topY = e.groups?.length ? e.y + 26 : e.y;
	e.headers.forEach((h, i) => {
		const x = e.x + i * e.colW;
		const faded = e.fade?.includes(i);
		const lit = e.highlight?.includes(i);
		const count = e.counts?.[i] ?? 0;
		const over = count >= 10;
		const op = faded ? 0.3 : 1;
		g.append(
			svg('rect', {
				x,
				y: topY,
				width: e.colW,
				height: headH,
				fill: lit ? hi : 'var(--card-2)',
				stroke: INK,
				'stroke-width': 1.5,
				opacity: op
			}),
			svg('rect', {
				x,
				y: topY + headH,
				width: e.colW,
				height: e.h - headH,
				fill: over ? 'var(--tone-error)' : lit ? hi : PAPER,
				'fill-opacity': over ? 0.15 : lit ? 0.35 : 1,
				stroke: INK,
				'stroke-width': 1.5,
				opacity: op
			})
		);
		const head = label(x + e.colW / 2, topY + headH / 2, h, {
			size: Math.min(13, e.colW / 6),
			w: e.colW - 4
		});
		head.setAttribute('opacity', String(op));
		g.append(head);
		const d = e.digits[i];
		if (d != null) {
			const t = label(x + e.colW / 2, topY + headH + (e.h - headH) * (count ? 0.25 : 0.5), d, {
				size: Math.min(44, e.colW * 0.55),
				strong: true
			});
			t.setAttribute('opacity', String(op));
			g.append(t);
		}
		for (let k = 0; k < count; k++) {
			const col = k % 5;
			const row = Math.floor(k / 5);
			g.append(
				svg('rect', {
					x: x + e.colW / 2 - 2.5 * 13 + col * 13 + 1,
					y: topY + headH + (e.h - headH) * 0.48 + row * 13,
					width: 11,
					height: 11,
					rx: 2,
					fill: hi,
					stroke: INK,
					'stroke-width': 1,
					opacity: op
				})
			);
		}
	});
	if (e.pointAfter !== undefined)
		g.append(
			svg('circle', { cx: e.x + (e.pointAfter + 1) * e.colW, cy: topY + e.h - 14, r: 5, fill: INK })
		);
	for (const gr of e.groups ?? []) {
		const x0 = e.x + gr.from * e.colW + 4;
		const x1 = e.x + (gr.to + 1) * e.colW - 4;
		g.append(
			svg('path', {
				d: `M ${x0} ${e.y + 20} L ${x0} ${e.y + 12} L ${x1} ${e.y + 12} L ${x1} ${e.y + 20}`,
				fill: 'none',
				stroke: LINE,
				'stroke-width': 1.6
			}),
			label((x0 + x1) / 2, e.y + 2, gr.label, { size: 12 })
		);
	}
});

export const placeChart = (
	x: number,
	y: number,
	headers: string[],
	digits: (string | null)[],
	o: Partial<PlaceChartEntity> = {}
): PlaceChartEntity => ({ type: 'placeChart', x, y, headers, digits, colW: 90, h: 130, ...o });
