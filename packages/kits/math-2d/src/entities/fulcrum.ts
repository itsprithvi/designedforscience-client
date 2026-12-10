import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';
import { formatNumber } from '../format';

/**
 * A seesaw: a number-line beam from `min` to `max` (left end at x, length w,
 * at height y) carrying equal-weight dots at `values`, balanced on a
 * triangle pivot at value `at`. The beam tilts towards the heavier side in
 * proportion to the torque Σ(v − at), clamped to ±12°, and is level exactly
 * when `at` is the mean. It rotates about the pivot point.
 */
export interface FulcrumEntity {
	type: 'fulcrum';
	x: number;
	y: number;
	w: number;
	min: number;
	max: number;
	step: number;
	values: number[];
	/** Pivot position (a value on the beam). */
	at: number;
	/** Force the beam level (e.g. while dragging). */
	level?: boolean;
	/** Dot radius (default 9). */
	r?: number;
	/** Colour of the dots. */
	tone?: Tone;
	/** Label every nth tick (default 1); 0 = none. */
	labelEvery?: number;
	/** Text under the pivot (e.g. 'mean = 5'). */
	pivotLabel?: string;
	[k: string]: unknown;
}

export const MAX_TILT = 12;

/** Beam tilt in degrees, clockwise (right side down) for positive torque. */
export function fulcrumTilt(e: Pick<FulcrumEntity, 'values' | 'at' | 'min' | 'max' | 'level'>) {
	if (e.level || !e.values.length) return 0;
	const torque = e.values.reduce((s, v) => s + (v - e.at), 0);
	// Mean offset as a share of the beam: 20% of the span gives the full 12°.
	const t = (60 * torque) / (e.values.length * (e.max - e.min || 1));
	return Math.max(-MAX_TILT, Math.min(MAX_TILT, t));
}

const nice = (v: number) => Math.round(v * 1e9) / 1e9;

export const fulcrumRenderer = defineRenderer<FulcrumEntity>((g, e) => {
	const span = e.max - e.min || 1;
	const X = (v: number) => e.x + ((v - e.min) / span) * e.w;
	const px = X(e.at);
	const r = e.r ?? 9;
	const tri = 40;
	g.append(
		svg('path', {
			d: `M ${px} ${e.y + 4} L ${px - 24} ${e.y + 4 + tri} L ${px + 24} ${e.y + 4 + tri} Z`,
			fill: color('muted'),
			'fill-opacity': 0.35,
			stroke: INK,
			'stroke-width': 2,
			'stroke-linejoin': 'round'
		}),
		svg('line', {
			x1: px - 40,
			x2: px + 40,
			y1: e.y + 4 + tri,
			y2: e.y + 4 + tri,
			stroke: INK,
			'stroke-width': 2.5,
			'stroke-linecap': 'round'
		})
	);
	if (e.pivotLabel)
		g.append(label(px, e.y + tri + 22, e.pivotLabel, { size: 15, strong: true, halo: true }));
	const beam = svg('g', { transform: `rotate(${fulcrumTilt(e)} ${px} ${e.y})` });
	g.append(beam);
	beam.append(
		svg('rect', {
			x: e.x - 6,
			y: e.y - 3,
			width: e.w + 12,
			height: 6,
			rx: 3,
			fill: INK
		})
	);
	const count = Math.round(span / (e.step || 1));
	const every = e.labelEvery ?? 1;
	for (let i = 0; i <= count; i++) {
		const v = nice(e.min + i * e.step);
		beam.append(
			svg('line', {
				x1: X(v),
				x2: X(v),
				y1: e.y + 3,
				y2: e.y + 10,
				stroke: INK,
				'stroke-width': 1.5
			})
		);
		if (every > 0 && i % every === 0)
			beam.append(label(X(v), e.y + 22, formatNumber(v), { size: 14, halo: true }));
	}
	const seen = new Map<number, number>();
	for (const v of e.values) {
		const key = Math.round(v * 1e6);
		const k = seen.get(key) ?? 0;
		seen.set(key, k + 1);
		beam.append(
			svg('circle', {
				cx: X(v),
				cy: e.y - 3 - r - k * (2 * r + 2),
				r,
				fill: color(e.tone, 'blue'),
				stroke: INK,
				'stroke-width': 1.4
			})
		);
	}
});

export const fulcrum = (
	values: number[],
	at: number,
	o: Partial<FulcrumEntity> = {}
): FulcrumEntity => ({
	type: 'fulcrum',
	x: 100,
	y: 300,
	w: 600,
	min: 0,
	max: 10,
	step: 1,
	values,
	at,
	...o
});
