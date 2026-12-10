import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '@dfs/kit-math-2d';
import { isoXYZ, type IsoFrame, type V3 } from '../iso';
import { guides, GUIDE, seg3 } from './shade';

/**
 * A 3D arrow from `from` to `to` (isoXYZ frame: x lower-left, y lower-right,
 * z up). The [x, y, z] tuples tween. `legs` draws the dashed path along x,
 * then y, then z from tail to tip; `drop` a dashed line from the tip to the floor.
 */
export interface IsoVectorEntity extends IsoFrame {
	type: 'isoVector';
	from: V3;
	to: V3;
	tone?: Tone;
	width: number;
	dashed?: boolean;
	label?: string;
	/** Where the label sits: past the tip (default) or beside the middle. */
	labelAt?: 'tip' | 'mid';
	/** Extra scene offset [dx, dy] for the label. */
	nudge?: [number, number];
	legs?: boolean;
	/** Tones of the x, y, z legs (default: the arrow's tone). */
	legTones?: Tone[];
	drop?: boolean;
	[k: string]: unknown;
}

export const isoVectorRenderer = defineRenderer<IsoVectorEntity>((g, e) => {
	const c = color(e.tone, 'ink');
	const [a, b] = [e.from, e.to];
	if (e.legs) {
		const p1: V3 = [b[0], a[1], a[2]];
		const p2: V3 = [b[0], b[1], a[2]];
		[
			[a, p1],
			[p1, p2],
			[p2, b]
		].forEach(([p, q], k) => {
			if (Math.hypot(...q!.map((v, i) => v - p![i]!)) > 1e-9)
				g.append(
					seg3(e, p!, q!, {
						stroke: color(e.legTones?.[k], e.tone ?? 'ink'),
						...GUIDE,
						'stroke-width': 2
					})
				);
		});
	}
	if (e.drop) g.append(...guides(e, b, c, { drop: true }));
	const [x1, y1] = isoXYZ(e, a);
	const [x2, y2] = isoXYZ(e, b);
	const len = Math.hypot(x2 - x1, y2 - y1);
	if (len < 0.5) return;
	const ang = Math.atan2(y2 - y1, x2 - x1);
	const head = Math.min(8 + e.width * 2, len * 0.6);
	// Stop the shaft inside the head so its round cap does not poke through the tip.
	const back = head * 0.7;
	g.append(
		svg('line', {
			x1,
			y1,
			x2: x2 - Math.cos(ang) * back,
			y2: y2 - Math.sin(ang) * back,
			stroke: c,
			'stroke-width': e.width,
			'stroke-linecap': 'round',
			'stroke-dasharray': e.dashed ? '7 6' : undefined
		}),
		arrowHead(x2, y2, ang, head, c)
	);
	if (e.label) {
		const [nx, ny] = e.nudge ?? [0, 0];
		const [lx, ly] =
			e.labelAt === 'mid'
				? [(x1 + x2) / 2 + Math.sin(ang) * 18, (y1 + y2) / 2 - Math.cos(ang) * 18]
				: [x2 + Math.cos(ang) * 20, y2 + Math.sin(ang) * 20];
		g.append(label(lx + nx, ly + ny, e.label, { size: 16, strong: true, color: c, halo: true }));
	}
});

export const isoVector = (
	f: IsoFrame,
	from: V3,
	to: V3,
	o: Partial<IsoVectorEntity> = {}
): IsoVectorEntity => ({
	type: 'isoVector',
	...f,
	from,
	to,
	width: 3,
	...o
});
