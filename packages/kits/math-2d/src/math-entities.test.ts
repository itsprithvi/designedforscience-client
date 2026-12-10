import { describe, expect, it } from 'vitest';
import { cardSquash } from './entities/card';
import { clipInfiniteLine, matrixGridLines } from './entities/matrix-grid';
import { orientationAngles } from './entities/orientation-arrow';
import { latticePaths, pascal } from './entities/path-lattice';

const frame = { x: 0, y: 0, w: 400, h: 400, xmin: -5, xmax: 5, ymin: -5, ymax: 5 };

describe('matrixGrid lines', () => {
	it('clips a line to the box', () => {
		expect(clipInfiniteLine(0, 2, 1, 0, frame)).toEqual({ x0: -5, y0: 2, x1: 5, y1: 2 });
		expect(clipInfiniteLine(0, 9, 1, 0, frame)).toBeNull();
		const s = clipInfiniteLine(0, 0, 1, 1, frame)!;
		expect([s.x0, s.y0, s.x1, s.y1]).toEqual([-5, -5, 5, 5]);
	});

	it('draws the identity as the ordinary grid', () => {
		const lines = matrixGridLines({ ...frame, a: 1, b: 0, c: 0, d: 1, range: 5 });
		expect(lines).toHaveLength(22);
		const v2 = lines.find((l) => l.family === 'v' && l.k === 2)!;
		expect(v2.x0).toBeCloseTo(2);
		expect(v2.x1).toBeCloseTo(2);
		expect(Math.min(v2.y0, v2.y1)).toBeCloseTo(-5);
	});

	it('sends the line x = k through k·(a, c) along (b, d)', () => {
		const lines = matrixGridLines({ ...frame, a: 2, b: 1, c: 0, d: 1, range: 3 });
		const v1 = lines.find((l) => l.family === 'v' && l.k === 1)!;
		// Points 2 + t, 0 + t: the line y = x − 2.
		expect(v1.y0).toBeCloseTo(v1.x0 - 2);
		expect(v1.y1).toBeCloseTo(v1.x1 - 2);
	});

	it('survives det = 0 and the zero matrix without NaN', () => {
		for (const m of [
			{ a: 1, b: 2, c: 0.5, d: 1 },
			{ a: 0, b: 0, c: 0, d: 0 }
		]) {
			const lines = matrixGridLines({ ...frame, ...m, range: 6 });
			for (const l of lines)
				for (const v of [l.x0, l.y0, l.x1, l.y1]) expect(Number.isFinite(v)).toBe(true);
		}
		expect(matrixGridLines({ ...frame, a: 0, b: 0, c: 0, d: 0 })).toHaveLength(0);
	});
});

describe('orientationAngles', () => {
	it('turns anticlockwise when the determinant is positive', () => {
		expect(orientationAngles(1, 0, 0, 1).a1).toBeCloseTo(90);
		const r = orientationAngles(0, -1, 1, 0); // quarter turn: i → (0, 1), j → (−1, 0)
		expect(r.a0).toBeCloseTo(90);
		expect(r.a1).toBeCloseTo(180);
	});

	it('turns clockwise when it is negative', () => {
		const r = orientationAngles(1, 0, 0, -1);
		expect(r.a1 - r.a0).toBeCloseTo(-90);
	});
});

describe('pathLattice', () => {
	it('builds Pascal rows', () => {
		expect(pascal(4)).toEqual([[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]);
	});

	it('lists nCk distinct paths into a node', () => {
		const rows = pascal(10);
		for (const [r, k] of [
			[4, 2],
			[6, 1],
			[10, 5]
		] as const) {
			const paths = latticePaths(r, k);
			expect(paths).toHaveLength(rows[r]![k]!);
			expect(new Set(paths).size).toBe(paths.length);
			for (const p of paths) expect(p.replace(/L/g, '').length).toBe(k);
		}
		expect(latticePaths(3, 4)).toEqual([]);
	});
});

describe('card flip', () => {
	it('squashes to nothing half-way', () => {
		expect(cardSquash(0)).toBeCloseTo(1);
		expect(cardSquash(0.5)).toBeCloseTo(0);
		expect(cardSquash(1)).toBeCloseTo(1);
	});
});
