import { describe, expect, it } from 'vitest';
import type { DragHandle, Vars } from '@dfs/content';
import { dragValues, nudgeValues } from './drag.ts';

const frame = { x: 100, y: 50, w: 400, h: 300, xmin: 0, xmax: 4, ymin: 0, ymax: 3 };
const point: DragHandle = {
	target: 'P',
	label: 'point P',
	frame,
	x: { key: 'px', min: 0, max: 4, step: 1, value: 1 },
	y: { key: 'py', min: 0, max: 3, step: 0.5, value: 1 }
};

describe('dragValues', () => {
	it('maps a scene point to graph coordinates and snaps', () => {
		// x = 100 + 2.4 * 100 → 2.4 → snaps to 2; y: 50 + 300 − 1.3 * 100 → 1.3 → snaps to 1.5
		expect(dragValues(point, { x: 340, y: 220 })).toEqual({ px: 2, py: 1.5 });
	});

	it('clamps to the axis range', () => {
		expect(dragValues(point, { x: 9999, y: -9999 })).toEqual({ px: 4, py: 3 });
	});

	it('uses a custom projection (e.g. along a circle)', () => {
		const onCircle: DragHandle = {
			target: 'Q',
			label: 'Q',
			x: { key: 'deg', min: 0, max: 360, step: 0, value: 0 },
			project: (p) => ({ deg: ((Math.atan2(-(p.y - 200), p.x - 400) * 180) / Math.PI + 360) % 360 })
		};
		expect(dragValues(onCircle, { x: 400, y: 100 }).deg).toBeCloseTo(90);
	});
});

describe('nudgeValues', () => {
	const vars = { revealed: false, px: 1, py: 1 } as Vars;
	it('moves one step per arrow key on each axis', () => {
		expect(nudgeValues(point, vars, 1, 0)).toEqual({ px: 2 });
		expect(nudgeValues(point, vars, 0, 1)).toEqual({ py: 1.5 });
	});
	it('does not leave the range', () => {
		expect(nudgeValues(point, { revealed: false, px: 4, py: 1 }, 1, 0)).toEqual({ px: 4 });
	});
	it('lets a one-axis handle move with either arrow pair', () => {
		const slide: DragHandle = {
			target: 'S',
			label: 'S',
			x: { key: 't', min: 0, max: 10, step: 1, value: 5 }
		};
		expect(nudgeValues(slide, { revealed: false, t: 5 }, 0, 1)).toEqual({ t: 6 });
	});
});
