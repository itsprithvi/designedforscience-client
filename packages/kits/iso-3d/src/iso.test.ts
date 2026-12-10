import { describe, expect, it } from 'vitest';
import { clipLine, clipPolygon, iso, isoEllipse, isoXYZ, type V3 } from './iso';

const f = { ox: 100, oy: 200, s: 10 };

describe('iso projection', () => {
	it('puts the origin at (ox, oy) and z straight up', () => {
		expect(iso(f, 0, 0, 0)).toEqual([100, 200]);
		expect(iso(f, 0, 0, 3)).toEqual([100, 170]);
	});

	it('sends x down-right and y down-left at 30°', () => {
		const [x1, y1] = iso(f, 1, 0, 0);
		const [x2, y2] = iso(f, 0, 1, 0);
		expect(x1 - 100).toBeCloseTo(10 * Math.cos(Math.PI / 6));
		expect(y1 - 200).toBeCloseTo(5);
		expect(x2 - 100).toBeCloseTo(-10 * Math.cos(Math.PI / 6));
		expect(y2 - 200).toBeCloseTo(5);
	});

	it('projects a floor circle to an ellipse that passes through the projected circle points', () => {
		const e = isoEllipse(f, 0, 0, 0, 2);
		for (const t of [0, 0.7, 1.9, 3.3, 5]) {
			const [px, py] = iso(f, 2 * Math.cos(t), 2 * Math.sin(t), 0);
			expect(((px - e.x) / e.rx) ** 2 + ((py - e.y) / e.ry) ** 2).toBeCloseTo(1);
		}
	});
});

describe('isoXYZ (right-handed frame)', () => {
	it('sends x down-left, y down-right, z up', () => {
		const [x1, y1] = isoXYZ(f, [1, 0, 0]);
		const [x2, y2] = isoXYZ(f, [0, 1, 0]);
		expect(x1).toBeLessThan(100);
		expect(y1).toBeGreaterThan(200);
		expect(x2).toBeGreaterThan(100);
		expect(y2).toBeGreaterThan(200);
		expect(isoXYZ(f, [0, 0, 2])).toEqual([100, 180]);
	});
});

describe('clipLine', () => {
	it('finds the part of the drone line inside the box 0..6', () => {
		// (1, 2, 0) + t(2, 1, 3): z = 0 at t = 0, z = 6 at t = 2 (x = 5 ≤ 6).
		const r = clipLine([1, 2, 0], [2, 1, 3], [0, 0, 0], [6, 6, 6])!;
		expect(r[0]).toBeCloseTo(0);
		expect(r[1]).toBeCloseTo(2);
	});

	it('extends to negative t when the box allows it', () => {
		const r = clipLine([1, 2, 0], [2, 1, 3], [-2, -2, -4], [6, 6, 6])!;
		// x = −2 at t = −1.5; z = −4 at t = −4/3, the tighter bound.
		expect(r[0]).toBeCloseTo(-4 / 3);
		expect(r[1]).toBeCloseTo(2);
	});

	it('handles a direction parallel to a face', () => {
		expect(clipLine([1, 1, 3], [1, 0, 0], [0, 0, 0], [4, 4, 4])).toEqual([-1, 3]);
		expect(clipLine([1, 1, 5], [1, 0, 0], [0, 0, 0], [4, 4, 4])).toBeNull();
	});

	it('returns null for a line that misses the box', () => {
		expect(clipLine([0, 10, 0], [1, 0, 1], [0, 0, 0], [4, 4, 4])).toBeNull();
		expect(clipLine([5, 0, 0], [1, -1, 0], [0, 0, 0], [1, 1, 1])).toBeNull();
	});

	it('returns null for a zero direction', () => {
		expect(clipLine([1, 1, 1], [0, 0, 0], [0, 0, 0], [4, 4, 4])).toBeNull();
	});
});

describe('clipPolygon', () => {
	it('cuts a tilted plane patch to the box', () => {
		// x + y + z = 12 clipped to 0..6 is the triangle (6,6,0), (6,0,6), (0,6,6).
		const big: V3[] = [
			[0, 0, 12],
			[12, 0, 0],
			[0, 12, 0]
		];
		const out = clipPolygon(big, [0, 0, 0], [6, 6, 6]);
		for (const p of out) {
			for (const v of p) {
				expect(v).toBeGreaterThanOrEqual(-1e-9);
				expect(v).toBeLessThanOrEqual(6 + 1e-9);
			}
			expect(p[0] + p[1] + p[2]).toBeCloseTo(12);
		}
		for (const c of [
			[6, 6, 0],
			[6, 0, 6],
			[0, 6, 6]
		])
			expect(out.some((p) => p.every((v, i) => Math.abs(v - c[i]!) < 1e-9))).toBe(true);
		expect(out.length).toBe(3);
	});
});
