import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '@dfs/kit-math-2d';
import { isoXYZ, type IsoFrame, type V3 } from '../iso';
import { seg3 } from './shade';

/**
 * Three labelled 3D axes from the origin (ox, oy), in the right-handed
 * isoXYZ frame: x toward the lower-left, y toward the lower-right, z
 * straight up. `x`, `y`, `z` are the axis lengths in units.
 */
export interface IsoAxesEntity extends IsoFrame {
	type: 'isoAxes';
	x: number;
	y: number;
	z: number;
	/** Integer tick marks (default true). */
	ticks?: boolean;
	/** Number the ticks (default false). */
	numbers?: boolean;
	/** Floor grid (z = 0) over 0..grid in x and y; 0 / omitted = none. */
	grid?: number;
	/** Dashed stubs along the negative axes, this many units long. */
	negative?: number;
	/** Axis names (default x, y, z). */
	names?: string[];
	/** Axis tones (default ink for all three). */
	tones?: Tone[];
	/** Label at the origin (default 'O'; '' for none). */
	origin?: string;
	[k: string]: unknown;
}

const AXES: V3[] = [
	[1, 0, 0],
	[0, 1, 0],
	[0, 0, 1]
];

export const isoAxesRenderer = defineRenderer<IsoAxesEntity>((g, e) => {
	const O = isoXYZ(e, [0, 0, 0]);
	const dir = (u: V3) => {
		const [px, py] = isoXYZ(e, u);
		const len = Math.hypot(px - O[0], py - O[1]) || 1;
		return [(px - O[0]) / len, (py - O[1]) / len] as const;
	};
	const n = Math.max(0, Math.floor(e.grid ?? 0));
	for (let i = 0; i <= n && n > 0; i++) {
		const faint = { stroke: 'var(--ink)', 'stroke-width': 1, opacity: 0.16 };
		g.append(seg3(e, [i, 0, 0], [i, n, 0], faint), seg3(e, [0, i, 0], [n, i, 0], faint));
	}
	const lens = [e.x, e.y, e.z];
	const neg = Math.max(0, e.negative ?? 0);
	AXES.forEach((u, k) => {
		const c = color(e.tones?.[k], 'ink');
		const len = Math.max(0, lens[k] ?? 0);
		if (neg > 0)
			g.append(
				seg3(
					e,
					[0, 0, 0],
					u.map((v) => -v * neg),
					{ stroke: c, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', opacity: 0.5 }
				)
			);
		if (len <= 0) return;
		const tip = u.map((v) => v * len);
		g.append(seg3(e, [0, 0, 0], tip, { stroke: c, 'stroke-width': 2 }));
		const [tx, ty] = isoXYZ(e, tip);
		const [dx, dy] = dir(u);
		g.append(arrowHead(tx, ty, Math.atan2(dy, dx), 12, c));
		g.append(
			label(tx + dx * 18, ty + dy * 18, e.names?.[k] ?? 'xyz'[k]!, {
				size: 18,
				strong: true,
				color: c
			})
		);
		if (e.ticks === false) return;
		// Ticks run along a neighbouring axis (z ticks are horizontal); numbers sit on the outside.
		const across = k === 2 ? ([1, 0] as const) : dir(AXES[1 - k]!);
		for (let i = 1; i <= len - 0.4; i++) {
			const [px, py] = isoXYZ(
				e,
				u.map((v) => v * i)
			);
			g.append(
				svg('line', {
					x1: px - across[0] * 5,
					y1: py - across[1] * 5,
					x2: px + across[0] * 5,
					y2: py + across[1] * 5,
					stroke: c,
					'stroke-width': 1.5
				})
			);
			if (e.numbers)
				g.append(
					k === 2
						? label(px - 10, py, String(i), { size: 14, anchor: 'end', color: c })
						: label(px - across[0] * 16, py - across[1] * 16, String(i), { size: 14, color: c })
				);
		}
	});
	const o = e.origin ?? 'O';
	if (o) g.append(label(O[0] - 12, O[1] - 14, o, { size: 16, strong: true }));
});

export const isoAxes = (
	f: IsoFrame,
	x: number,
	y = x,
	z = x,
	o: Partial<IsoAxesEntity> = {}
): IsoAxesEntity => ({
	type: 'isoAxes',
	...f,
	x,
	y,
	z,
	...o
});
