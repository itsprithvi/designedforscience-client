import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label, PAPER, shadedSet, whole } from '../draw';

/** A circle cut into equal sectors, some shaded (pizza, roti). */
export interface PieEntity {
	type: 'pie';
	cx: number;
	cy: number;
	r: number;
	parts: number;
	shaded?: number | number[];
	tone?: Tone;
	label?: string;
	[k: string]: unknown;
}

export const pieRenderer = defineRenderer<PieEntity>((g, e) => {
	const parts = Math.max(1, whole(e.parts));
	const shaded = shadedSet(e.shaded, parts);
	const fill = color(e.tone, 'given');
	if (parts === 1) {
		g.append(
			svg('circle', {
				cx: e.cx,
				cy: e.cy,
				r: e.r,
				fill: shaded.has(0) ? fill : PAPER,
				stroke: INK,
				'stroke-width': 2
			})
		);
	} else {
		for (let i = 0; i < parts; i++) {
			const a0 = -Math.PI / 2 + (i / parts) * 2 * Math.PI;
			const a1 = -Math.PI / 2 + ((i + 1) / parts) * 2 * Math.PI;
			const large = a1 - a0 > Math.PI ? 1 : 0;
			const p = (a: number) => `${e.cx + e.r * Math.cos(a)} ${e.cy + e.r * Math.sin(a)}`;
			g.append(
				svg('path', {
					d: `M ${e.cx} ${e.cy} L ${p(a0)} A ${e.r} ${e.r} 0 ${large} 1 ${p(a1)} Z`,
					fill: shaded.has(i) ? fill : PAPER,
					stroke: INK,
					'stroke-width': 1.6,
					'stroke-linejoin': 'round'
				})
			);
		}
	}
	if (e.label) g.append(label(e.cx, e.cy + e.r + 24, e.label, { size: 18, strong: true }));
});

export const pie = (
	cx: number,
	cy: number,
	r: number,
	parts: number,
	o: Partial<PieEntity> = {}
): PieEntity => ({
	type: 'pie',
	cx,
	cy,
	r,
	parts,
	...o
});
