import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';

/**
 * Two-pan scale. The beam tilts toward the heavier side (by `left` vs
 * `right` weight), and sits level when they are equal.
 */
export interface BalanceEntity {
	type: 'balance';
	/** Centre of the beam's pivot. */
	x: number;
	y: number;
	w: number;
	left: number;
	right: number;
	/** Cubes drawn on each pan (defaults to the weights). */
	leftItems?: number;
	rightItems?: number;
	leftLabel?: string;
	rightLabel?: string;
	/** Dashed empty slot on a pan (an unknown amount). */
	leftSlot?: boolean;
	rightSlot?: boolean;
	leftTone?: Tone;
	rightTone?: Tone;
	/** Degrees per unit of weight difference, capped at 14°. */
	sensitivity?: number;
	/** Show "=" or "≠" on the stand. */
	sign?: boolean;
	[k: string]: unknown;
}

export const balanceRenderer = defineRenderer<BalanceEntity>((g, e) => {
	const diff = e.right - e.left;
	const deg = Math.max(-14, Math.min(14, diff * (e.sensitivity ?? 4)));
	const a = (deg * Math.PI) / 180;
	const half = e.w / 2;
	const lx = e.x - half * Math.cos(a);
	const ly = e.y - half * Math.sin(a);
	const rx = e.x + half * Math.cos(a);
	const ry = e.y + half * Math.sin(a);
	const standH = 150;

	g.append(
		svg('path', {
			d: `M ${e.x - 60} ${e.y + standH} L ${e.x + 60} ${e.y + standH} L ${e.x} ${e.y} Z`,
			fill: 'var(--card-2)',
			stroke: INK,
			'stroke-width': 2
		}),
		svg('line', {
			x1: lx,
			y1: ly,
			x2: rx,
			y2: ry,
			stroke: INK,
			'stroke-width': 5,
			'stroke-linecap': 'round'
		}),
		svg('circle', { cx: e.x, cy: e.y, r: 7, fill: INK })
	);
	if (e.sign ?? true)
		g.append(
			label(e.x, e.y + standH - 40, Math.abs(diff) < 1e-9 ? '=' : '≠', {
				size: 30,
				strong: true,
				color: Math.abs(diff) < 1e-9 ? 'var(--tone-result)' : 'var(--tone-error)'
			})
		);

	const pan = (
		px: number,
		py: number,
		items: number,
		tone: Tone | undefined,
		slot: boolean | undefined,
		text: string | undefined
	) => {
		const drop = 70;
		const panW = Math.min(170, half * 0.9);
		const by = py + drop;
		g.append(
			svg('line', {
				x1: px,
				y1: py,
				x2: px - panW / 2 + 10,
				y2: by,
				stroke: 'var(--muted)',
				'stroke-width': 1.5
			}),
			svg('line', {
				x1: px,
				y1: py,
				x2: px + panW / 2 - 10,
				y2: by,
				stroke: 'var(--muted)',
				'stroke-width': 1.5
			}),
			svg('path', {
				d: `M ${px - panW / 2} ${by} Q ${px} ${by + 26} ${px + panW / 2} ${by}`,
				fill: 'var(--card-2)',
				stroke: INK,
				'stroke-width': 2
			})
		);
		const n = Math.max(0, Math.round(items));
		const size = 20;
		const perRow = 6;
		const fill = color(tone, 'given');
		for (let i = 0; i < n; i++) {
			const row = Math.floor(i / perRow);
			const inRow = Math.min(perRow, n - row * perRow);
			const col = i % perRow;
			g.append(
				svg('rect', {
					x: px - (inRow * (size + 3)) / 2 + col * (size + 3),
					y: by - size - 2 - row * (size + 3),
					width: size,
					height: size,
					rx: 3,
					fill,
					stroke: INK,
					'stroke-width': 1.3
				})
			);
		}
		if (slot) {
			const sx = px + (n ? (Math.min(perRow, n) * (size + 3)) / 2 + 8 : -22);
			g.append(
				svg('rect', {
					x: sx,
					y: by - 44 - 2,
					width: 44,
					height: 44,
					rx: 6,
					fill: 'none',
					stroke: 'var(--tone-unknown)',
					'stroke-width': 2,
					'stroke-dasharray': '6 4'
				})
			);
			g.append(
				label(sx + 22, by - 24, '?', { size: 24, strong: true, color: 'var(--tone-unknown)' })
			);
		}
		if (text) g.append(label(px, by + 34, text, { size: 18, strong: true }));
	};
	pan(lx, ly, e.leftItems ?? e.left, e.leftTone, e.leftSlot, e.leftLabel);
	pan(rx, ry, e.rightItems ?? e.right, e.rightTone, e.rightSlot, e.rightLabel);
});

export const balance = (
	x: number,
	y: number,
	left: number,
	right: number,
	o: Partial<BalanceEntity> = {}
): BalanceEntity => ({
	type: 'balance',
	x,
	y,
	w: 440,
	left,
	right,
	...o
});
