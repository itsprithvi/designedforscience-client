import { describe, expect, it } from 'vitest';
import { fulcrumTilt, MAX_TILT } from './entities/fulcrum';
import { galtonLayout } from './entities/galton';
import { histogramBars } from './entities/histogram';
import { dotPositions, dotPlot } from './entities/dot-plot';
import { slopeFieldPoints, slopesOf } from './entities/slope-field';
import { riemannHeights } from './entities/riemann';

const f = { x: 100, y: 50, w: 600, h: 300, xmin: 0, xmax: 60, ymin: 0, ymax: 30 };

describe('fulcrum tilt', () => {
	const values = [2, 3, 3, 5, 7];
	const mean = values.reduce((a, b) => a + b, 0) / values.length;
	it('is level exactly at the mean', () => {
		expect(fulcrumTilt({ values, at: mean, min: 0, max: 10 })).toBeCloseTo(0);
	});
	it('tips towards the heavier side and clamps', () => {
		expect(fulcrumTilt({ values, at: mean - 1, min: 0, max: 10 })).toBeGreaterThan(0);
		expect(fulcrumTilt({ values, at: mean + 1, min: 0, max: 10 })).toBeLessThan(0);
		expect(fulcrumTilt({ values, at: 0, min: 0, max: 10 })).toBe(MAX_TILT);
		expect(fulcrumTilt({ values, at: 0, min: 0, max: 10, level: true })).toBe(0);
	});
});

describe('histogram bars', () => {
	it('places variable-width bars edge to edge on the x-scale', () => {
		const bars = histogramBars({ ...f, edges: [0, 10, 30, 60] }, [6, 12, 3]);
		expect(bars.map((b) => b.x)).toEqual([100, 200, 400]);
		expect(bars.map((b) => b.w)).toEqual([100, 200, 300]);
		expect(bars[1]!.y).toBeCloseTo(50 + 300 - 120);
		expect(bars[1]!.h).toBeCloseTo(120);
		expect(bars[0]!.x + bars[0]!.w).toBe(bars[1]!.x);
	});
});

describe('dot plot', () => {
	it('stacks repeated values upwards from the baseline', () => {
		const p = dotPositions(dotPlot(f, [10, 20, 10], { r: 8 }));
		expect(p[0]!.x).toBe(200);
		expect(p[2]!.x).toBe(200);
		expect(p[2]!.y).toBeLessThan(p[0]!.y);
		expect(p[1]!.y).toBe(p[0]!.y);
	});
});

describe('slope field points', () => {
	it('sits at cell centres, row-major from the bottom row', () => {
		const pts = slopeFieldPoints({ ...f, xmin: -2, xmax: 2, ymin: 0, ymax: 4 }, 4, 2);
		expect(pts.length).toBe(16);
		expect(pts.slice(0, 2)).toEqual([-1.5, 1]);
		expect(pts.slice(6, 8)).toEqual([1.5, 1]);
		expect(pts.slice(8, 10)).toEqual([-1.5, 3]);
		const s = slopesOf({ ...f, xmin: -2, xmax: 2, ymin: 0, ymax: 4 }, 4, 2, (x, y) => x + y);
		expect(s[0]).toBeCloseTo(-0.5);
		expect(s[7]).toBeCloseTo(4.5);
	});
});

describe('galton layout', () => {
	it('has a triangle of pegs and rows + 1 bins', () => {
		const L = galtonLayout({ x: 200, y: 20, w: 400, h: 400, rows: 6 });
		expect(L.pegs.length).toBe(21);
		expect(L.bins.length).toBe(7);
		// Bins sit centred under the pegs: the outer bins are half a slot inside the board.
		expect(L.bins[0]).toBeCloseTo(200 + L.binW / 2);
		expect(L.pegs[0]!.x).toBeCloseTo(400);
	});
});

describe('riemann heights', () => {
	it('samples left, right or mid edges', () => {
		expect(riemannHeights((x) => x, 0, 4, 4)).toEqual([0, 1, 2, 3]);
		expect(riemannHeights((x) => x, 0, 4, 4, 'right')).toEqual([1, 2, 3, 4]);
		expect(riemannHeights((x) => x, 0, 4, 2, 'mid')).toEqual([1, 3]);
	});
});
