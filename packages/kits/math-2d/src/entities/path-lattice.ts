import { defineRenderer, svg } from '@dfs/engine';
import { color, INK, label, PAPER } from '../draw';

/**
 * Pascal's triangle as a lattice of paths: rows 0…n, node (row, k) for
 * k = 0…row. A step down-left (error/red) keeps k; a step down-right
 * (blue) adds 1 to k. Each node shows its value (default: the number of
 * paths from the top, ⁿCₖ). Can highlight a node, its two parents, and draw
 * every path into a node, each coloured by its last step.
 */
export interface PathLatticeEntity {
	type: 'pathLattice';
	/** The top node. */
	x: number;
	y: number;
	/** Last row number (rows 0…n). */
	n: number;
	/** Horizontal gap between neighbours in a row, and vertical gap between rows. */
	dx: number;
	dy: number;
	/** Node labels by [row][k]; '' hides one. Default: Pascal numbers. */
	values?: (string | number)[][];
	/** Only show values on rows up to this one (default n); later nodes are blank dots. */
	valueRows?: number;
	highlight?: [number, number];
	/** Also highlight the highlighted node's two parents and the edges into it. */
	parents?: boolean;
	/** Draw every path from the top to this node (row ≤ 10). */
	paths?: [number, number];
	size?: number;
	[k: string]: unknown;
}

/** Rows 0…n of Pascal's triangle. */
export function pascal(n: number): number[][] {
	const rows: number[][] = [];
	for (let r = 0; r <= n; r++) {
		const prev = rows[r - 1];
		rows.push(
			Array.from({ length: r + 1 }, (_, k) => (prev ? (prev[k - 1] ?? 0) + (prev[k] ?? 0) : 1))
		);
	}
	return rows;
}

/**
 * Every path from the top to (row, k), as a string of steps: 'L' (down-left,
 * k stays) or 'R' (down-right, k + 1). There are row-choose-k of them.
 */
export function latticePaths(row: number, k: number): string[] {
	if (row < 0 || k < 0 || k > row) return [];
	const out: string[] = [];
	const walk = (path: string, left: number, right: number) => {
		if (!left && !right) out.push(path);
		if (left) walk(path + 'L', left - 1, right);
		if (right) walk(path + 'R', left, right - 1);
	};
	walk('', row - k, k);
	return out;
}

const MAX_PATH_ROW = 10;

export const pathLatticeRenderer = defineRenderer<PathLatticeEntity>((g, e) => {
	const n = Math.max(0, Math.min(14, Math.round(e.n)));
	const pos = (r: number, k: number) => ({ x: e.x + (k - r / 2) * e.dx, y: e.y + r * e.dy });
	const red = color('error');
	const blue = color('blue');
	const hi = color('given');
	const nodeR = Math.max(9, Math.min(18, e.dx * 0.36, e.dy * 0.4));
	// Faint edges.
	for (let r = 0; r < n; r++)
		for (let k = 0; k <= r; k++) {
			const p = pos(r, k);
			const l = pos(r + 1, k);
			const q = pos(r + 1, k + 1);
			const base = { 'stroke-width': 2, opacity: 0.35, 'stroke-linecap': 'round' };
			g.append(
				svg('line', { x1: p.x, y1: p.y, x2: l.x, y2: l.y, stroke: red, ...base }),
				svg('line', { x1: p.x, y1: p.y, x2: q.x, y2: q.y, stroke: blue, ...base })
			);
		}
	// All paths into one node, nudged sideways by last step so both colours show.
	if (e.paths) {
		const [pr, pk] = e.paths;
		if (pr <= Math.min(n, MAX_PATH_ROW)) {
			const all = latticePaths(pr, pk);
			const opacity = Math.max(0.12, Math.min(0.7, 2.5 / Math.sqrt(all.length)));
			for (const path of all) {
				const last = path[path.length - 1];
				const off = last === 'L' ? -2.5 : 2.5;
				let r = 0;
				let k = 0;
				let d = `M ${pos(0, 0).x + off} ${pos(0, 0).y}`;
				for (const step of path) {
					r++;
					if (step === 'R') k++;
					const p = pos(r, k);
					d += ` L ${p.x + off} ${p.y}`;
				}
				g.append(
					svg('path', {
						d,
						fill: 'none',
						stroke: last === 'L' ? red : blue,
						'stroke-width': 2.5,
						opacity,
						'stroke-linejoin': 'round',
						'stroke-linecap': 'round'
					})
				);
			}
		}
	}
	const parentSet = new Set<string>();
	if (e.highlight && e.parents) {
		const [hr, hk] = e.highlight;
		const h = pos(hr, hk);
		for (const [r, k, c] of [
			[hr - 1, hk - 1, blue],
			[hr - 1, hk, red]
		] as const) {
			if (r < 0 || k < 0 || k > r) continue;
			parentSet.add(`${r},${k}`);
			const p = pos(r, k);
			g.append(
				svg('line', {
					x1: p.x,
					y1: p.y,
					x2: h.x,
					y2: h.y,
					stroke: c,
					'stroke-width': 4,
					'stroke-linecap': 'round'
				})
			);
		}
	}
	const values = e.values ?? pascal(n);
	const valueRows = e.valueRows ?? n;
	for (let r = 0; r <= n; r++)
		for (let k = 0; k <= r; k++) {
			const p = pos(r, k);
			const isHi = e.highlight?.[0] === r && e.highlight?.[1] === k;
			const isParent = parentSet.has(`${r},${k}`);
			const v = r <= valueRows ? values[r]?.[k] : undefined;
			const text = v === undefined ? '' : String(v);
			g.append(
				svg('circle', {
					cx: p.x,
					cy: p.y,
					r: text ? nodeR : 4,
					fill: isHi ? hi : isParent ? 'var(--card-2)' : PAPER,
					stroke: isHi || isParent ? INK : 'var(--line-strong)',
					'stroke-width': isHi || isParent ? 2.4 : 1.4
				})
			);
			if (text)
				g.append(
					label(p.x, p.y, text, {
						size: e.size ?? (nodeR >= 16 ? 16 : 14),
						strong: isHi || isParent,
						w: nodeR * 2 + 4,
						h: nodeR * 2
					})
				);
		}
});

export const pathLattice = (
	x: number,
	y: number,
	n: number,
	o: Partial<PathLatticeEntity> = {}
): PathLatticeEntity => ({
	type: 'pathLattice',
	x,
	y,
	n,
	dx: 60,
	dy: 52,
	...o
});
