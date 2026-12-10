import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';
import { uid } from '../uid';

type Region = 'left' | 'both' | 'right' | 'outside';

/** Two overlapping sets with items in left-only, both, and right-only regions. */
export interface VennEntity {
	type: 'venn';
	/** Centre of the whole diagram. */
	x: number;
	y: number;
	r: number;
	/** Distance between the two circle centres. */
	sep: number;
	labels: [string, string];
	left: string[];
	both: string[];
	right: string[];
	glow?: 'left' | 'both' | 'right';
	/** Universal-set rectangle centred on (x, y). */
	rect?: { w: number; h: number; label?: string };
	/** Regions to shade, any combination: A ∪ B = left+both+right, (A ∪ B)′ = outside… */
	shade?: Region[];
	shadeTone?: Tone;
	/** Items outside both circles (inside the rectangle). */
	outside?: string[];
	/** Scene centre for the outside items (default: beside or below the circles). */
	outsideAt?: [number, number];
	/** Fade everything except the shaded regions. */
	dim?: boolean;
	[k: string]: unknown;
}

export const vennRenderer = defineRenderer<VennEntity>((g, e) => {
	const cxL = e.x - e.sep / 2;
	const cxR = e.x + e.sep / 2;
	const glow = 'var(--green-2)';
	const shade = new Set(e.shade ?? []);
	const dim = !!e.dim;
	const faint = (on: boolean) => (dim && !on ? 0.3 : 1);
	const rw = e.rect?.w ?? 0;
	const rh = e.rect?.h ?? 0;
	if (e.rect) {
		g.append(
			svg('rect', {
				x: e.x - rw / 2,
				y: e.y - rh / 2,
				width: rw,
				height: rh,
				rx: 6,
				fill: 'none',
				stroke: INK,
				'stroke-width': 2,
				opacity: faint(shade.has('outside'))
			})
		);
		if (e.rect.label) {
			const el = label(e.x - rw / 2 + 12, e.y - rh / 2 + 18, e.rect.label, {
				size: 17,
				strong: true,
				anchor: 'start'
			});
			if (dim && !shade.has('outside')) el.setAttribute('opacity', '0.3');
			g.append(el);
		}
	}
	const base = (cx: number, on: boolean, fill: string, op: number) =>
		svg('circle', {
			cx,
			cy: e.y,
			r: e.r,
			fill: on ? glow : fill,
			'fill-opacity': on ? 0.6 : dim ? 0.04 : op,
			stroke: INK,
			'stroke-width': 2,
			'stroke-opacity': dim ? 0.45 : 1
		});
	g.append(
		base(cxL, e.glow === 'left', 'var(--tone-blue)', 0.15),
		base(cxR, e.glow === 'right', 'var(--tone-given)', 0.2)
	);
	if (e.glow === 'both') {
		const id = uid('venn-clip');
		const clip = svg('clipPath', { id }, [svg('circle', { cx: cxL, cy: e.y, r: e.r })]);
		g.append(
			clip,
			svg('circle', {
				cx: cxR,
				cy: e.y,
				r: e.r,
				fill: glow,
				'fill-opacity': 0.8,
				'clip-path': `url(#${id})`
			})
		);
	}
	if (shade.size) {
		const fill = e.shadeTone ? color(e.shadeTone) : glow;
		const big = { x: e.x - 2000, y: e.y - 2000, width: 4000, height: 4000 };
		const circ = (cx: number, f: string) => svg('circle', { cx, cy: e.y, r: e.r, fill: f });
		/** A mask that hides the given circles. */
		const without = (...cxs: number[]) => {
			const id = uid('venn-mask');
			g.append(
				svg('mask', { id, maskUnits: 'userSpaceOnUse', ...big }, [
					svg('rect', { ...big, fill: '#fff' }),
					...cxs.map((cx) => circ(cx, '#000'))
				])
			);
			return `url(#${id})`;
		};
		const paint = { fill, 'fill-opacity': 0.7 };
		if (shade.has('left'))
			g.append(svg('circle', { cx: cxL, cy: e.y, r: e.r, ...paint, mask: without(cxR) }));
		if (shade.has('right'))
			g.append(svg('circle', { cx: cxR, cy: e.y, r: e.r, ...paint, mask: without(cxL) }));
		if (shade.has('both')) {
			const id = uid('venn-clip');
			g.append(
				svg('clipPath', { id }, [circ(cxL, '#000')]),
				svg('circle', { cx: cxR, cy: e.y, r: e.r, ...paint, 'clip-path': `url(#${id})` })
			);
		}
		if (shade.has('outside')) {
			const ow = rw || e.sep + 2 * e.r + 60;
			const oh = rh || 2 * e.r + 60;
			g.append(
				svg('rect', {
					x: e.x - ow / 2,
					y: e.y - oh / 2,
					width: ow,
					height: oh,
					rx: 6,
					...paint,
					mask: without(cxL, cxR)
				})
			);
		}
		// Redraw the outlines on top of the shading.
		for (const cx of [cxL, cxR])
			g.append(
				svg('circle', { cx, cy: e.y, r: e.r, fill: 'none', stroke: INK, 'stroke-width': 2 })
			);
	}
	const lab = (x: number, y: number, t: string, on: boolean, size: number) => {
		const el = label(x, y, t, { size, strong: true });
		const op = faint(on);
		if (op !== 1) el.setAttribute('opacity', String(op));
		g.append(el);
	};
	lab(cxL - e.r * 0.5, e.y - e.r - 18, e.labels[0], shade.has('left') || shade.has('both'), 17);
	lab(cxR + e.r * 0.5, e.y - e.r - 18, e.labels[1], shade.has('right') || shade.has('both'), 17);
	const place = (items: string[], cx: number, on: boolean, cy = e.y) =>
		items.forEach((t, i) => lab(cx, cy + (i - (items.length - 1) / 2) * 30, t, on, 20));
	place(e.left, (cxL - e.r + (cxR - e.r)) / 2 - 4, shade.has('left'));
	place(e.both, e.x, shade.has('both'));
	place(e.right, (cxL + e.r + (cxR + e.r)) / 2 + 4, shade.has('right'));
	const out = e.outside ?? [];
	if (out.length) {
		const on = shade.has('outside');
		if (e.outsideAt) place(out, e.outsideAt[0], on, e.outsideAt[1]);
		else {
			const gapR = rw ? e.x + rw / 2 - (cxR + e.r) : 80;
			if (gapR >= 50) place(out, cxR + e.r + gapR / 2, on);
			else {
				// A row along the bottom-left corner of the rectangle.
				const y = rh ? e.y + rh / 2 - 20 : e.y + e.r + 30;
				const x0 = rw ? e.x - rw / 2 + 28 : cxL - e.r;
				out.forEach((t, i) => lab(x0 + i * 44, y, t, on, 20));
			}
		}
	}
});

export const venn = (
	x: number,
	y: number,
	labels: [string, string],
	o: Partial<VennEntity> = {}
): VennEntity => ({
	type: 'venn',
	x,
	y,
	r: 120,
	sep: 140,
	labels,
	left: [],
	both: [],
	right: [],
	...o
});
