import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '@dfs/kit-math-2d';
import { clipLine, isoXYZ, v3, type IsoFrame, type V3 } from '../iso';
import { guides, seg3 } from './shade';

/**
 * The infinite line p + t·d (isoXYZ frame: x lower-left, y lower-right,
 * z up), drawn only where it lies inside the box lo..hi. With `t` a marker
 * dot sits at p + t·d. `fadeNegative` dims the part with t < 0.
 */
export interface IsoLineEntity extends IsoFrame {
	type: 'isoLine';
	p: V3;
	d: V3;
	lo: V3;
	hi: V3;
	tone?: Tone;
	width: number;
	dashed?: boolean;
	/** Arrow head at the far (large t) end. */
	arrow?: boolean;
	/** Label near the far end of the line. */
	label?: string;
	/** Marker position along the line. */
	t?: number;
	markerLabel?: string;
	markerTone?: Tone;
	nudge?: [number, number];
	fadeNegative?: boolean;
	/** Dashed drop line from the marker to the floor. */
	drop?: boolean;
	[k: string]: unknown;
}

export const isoLineRenderer = defineRenderer<IsoLineEntity>((g, e) => {
	const c = color(e.tone, 'ink');
	const at = (t: number) => e.p.map((v, i) => v + t * e.d[i]!);
	const span = clipLine(e.p, e.d, e.lo, e.hi);
	if (span) {
		const [t0, t1] = span;
		const base = {
			stroke: c,
			'stroke-width': e.width,
			'stroke-dasharray': e.dashed ? '7 6' : undefined
		};
		const split = e.fadeNegative ? Math.min(Math.max(0, t0), t1) : t0;
		if (split > t0) g.append(seg3(e, at(t0), at(split), { ...base, opacity: 0.35 }));
		if (t1 > split) g.append(seg3(e, at(split), at(t1), base));
		const [x1, y1] = isoXYZ(e, at(t0));
		const [x2, y2] = isoXYZ(e, at(t1));
		const ang = Math.atan2(y2 - y1, x2 - x1);
		if (e.arrow && Math.hypot(x2 - x1, y2 - y1) > 10)
			g.append(arrowHead(x2, y2, ang, 8 + e.width * 2, c));
		if (e.label)
			g.append(
				label(x2 + Math.cos(ang) * 22, y2 + Math.sin(ang) * 22, e.label, {
					size: 16,
					strong: true,
					color: c,
					halo: true
				})
			);
	}
	if (e.t == null) return;
	const m = at(e.t);
	const mc = color(e.markerTone, e.tone ?? 'ink');
	if (e.drop) g.append(...guides(e, m, mc, { drop: true }));
	const [mx, my] = isoXYZ(e, m);
	const faded = e.fadeNegative && e.t < 0;
	g.append(
		svg('circle', {
			cx: mx,
			cy: my,
			r: 7,
			fill: mc,
			stroke: 'var(--ink)',
			'stroke-width': 2,
			opacity: faded ? 0.45 : undefined
		})
	);
	if (e.markerLabel) {
		const [nx, ny] = e.nudge ?? [0, 0];
		g.append(
			label(mx + 12 + nx, my - 16 + ny, e.markerLabel, {
				size: 16,
				strong: true,
				anchor: 'start',
				halo: true
			})
		);
	}
});

export const isoLine = (
	f: IsoFrame,
	p: V3,
	d: V3,
	lo: number | V3,
	hi: number | V3,
	o: Partial<IsoLineEntity> = {}
): IsoLineEntity => ({
	type: 'isoLine',
	...f,
	p,
	d,
	lo: v3(lo),
	hi: v3(hi),
	width: 2.5,
	...o
});
