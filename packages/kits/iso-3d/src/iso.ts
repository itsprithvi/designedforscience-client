/*
 * Isometric projection. A solid sits on the floor (z = 0) with its corner at
 * scene point (ox, oy); `s` is the length of one unit. x runs down-right,
 * y runs down-left, z runs straight up — the classic 30° isometric view.
 */
export interface IsoFrame {
	ox: number;
	oy: number;
	s: number;
}

const C = Math.cos(Math.PI / 6);
const S = Math.sin(Math.PI / 6);

/** Scene point of 3D point (x, y, z). */
export const iso = (f: IsoFrame, x: number, y: number, z: number) =>
	[f.ox + (x - y) * C * f.s, f.oy + (x + y) * S * f.s - z * f.s] as const;

/** SVG path through 3D points (closed). */
export const isoPath = (f: IsoFrame, pts: [number, number, number][]) =>
	pts
		.map((p, i) => {
			const [x, y] = iso(f, ...p);
			return `${i ? 'L' : 'M'} ${x} ${y}`;
		})
		.join(' ') + ' Z';

/**
 * A horizontal circle (centre cx, cy at height z, radius r) projects to an
 * ellipse; returns its scene centre and radii.
 */
export function isoEllipse(f: IsoFrame, cx: number, cy: number, z: number, r: number) {
	const [x, y] = iso(f, cx, cy, z);
	// A circle of radius r in the floor plane becomes an ellipse √2·C·r wide, √2·S·r tall.
	return { x, y, rx: Math.SQRT2 * C * r * f.s, ry: Math.SQRT2 * S * r * f.s };
}

/** A 3D point or vector [x, y, z]. */
export type V3 = [number, number, number];

/**
 * Coordinate-geometry projection, used by isoAxes, isoVector, isoLine,
 * isoPolygon and isoDot: x runs down-LEFT, y down-RIGHT, z straight up. This
 * is a right-handed frame (x × y = z points up), as the cross product needs.
 * It is `iso` with x and y swapped, so a solid like isoBox(f, w, d, h) spans
 * w along this frame's y and d along its x.
 */
export const isoXYZ = (f: IsoFrame, p: readonly number[]) =>
	iso(f, p[1] ?? 0, p[0] ?? 0, p[2] ?? 0);

/** Expand a scalar to [v, v, v]. */
export const v3 = (v: number | V3): V3 => (typeof v === 'number' ? [v, v, v] : v);

/**
 * Clip the line p + t·d to the box lo ≤ (x, y, z) ≤ hi. Returns the range
 * [t0, t1] of t inside the box, or null when the line misses it.
 */
export function clipLine(
	p: readonly number[],
	d: readonly number[],
	lo: readonly number[],
	hi: readonly number[]
): [number, number] | null {
	let t0 = -Infinity;
	let t1 = Infinity;
	for (let i = 0; i < 3; i++) {
		const pi = p[i] ?? 0;
		const di = d[i] ?? 0;
		const a = lo[i] ?? -Infinity;
		const b = hi[i] ?? Infinity;
		if (Math.abs(di) < 1e-12) {
			if (pi < a - 1e-9 || pi > b + 1e-9) return null;
			continue;
		}
		let ta = (a - pi) / di;
		let tb = (b - pi) / di;
		if (ta > tb) [ta, tb] = [tb, ta];
		t0 = Math.max(t0, ta);
		t1 = Math.min(t1, tb);
	}
	if (!Number.isFinite(t0) || !Number.isFinite(t1) || t0 > t1 + 1e-12) return null;
	return [t0, t1];
}

/** Clip a flat 3D polygon to the box lo..hi (Sutherland–Hodgman, one face at a time). */
export function clipPolygon(pts: V3[], lo: readonly number[], hi: readonly number[]): V3[] {
	let out = pts;
	for (let i = 0; i < 3; i++)
		for (const [bound, side] of [
			[lo[i] ?? -Infinity, 1],
			[hi[i] ?? Infinity, -1]
		] as const) {
			if (!Number.isFinite(bound) || !out.length) continue;
			const inside = (q: V3) => side * (q[i]! - bound) >= -1e-9;
			const next: V3[] = [];
			out.forEach((cur, k) => {
				const prev = out[(k + out.length - 1) % out.length]!;
				const ci = inside(cur);
				if (ci !== inside(prev)) {
					const t = (bound - prev[i]!) / (cur[i]! - prev[i]!);
					next.push(prev.map((v, j) => v + t * (cur[j]! - v)) as V3);
				}
				if (ci) next.push(cur);
			});
			out = next;
		}
	// Drop repeated corners (a corner exactly on a face is emitted twice), which would skew the centroid.
	const same = (a: V3, b: V3) => a.every((v, j) => Math.abs(v - b[j]!) < 1e-9);
	return out.filter((p, k) => !same(p, out[(k + 1) % out.length]!) || out.length === 1);
}
