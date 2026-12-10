import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';

/**
 * Galton board in the box (x, y, w, h): a funnel at the top, `rows` rows of
 * pegs in a triangle (row k has k + 1 pegs) and `rows + 1` bins below.
 * Plain data: the lesson precomputes `counts` with its own seeded RNG.
 */
export interface GaltonEntity {
	type: 'galton';
	x: number;
	y: number;
	w: number;
	h: number;
	rows: number;
	/** Balls in each bin (rows + 1 numbers); stacked circles, or bars when too tall. */
	counts?: number[];
	/** Bar-mode scale: the count that fills a bin (default max of counts). */
	max?: number;
	/** One ball's route, e.g. 'LRRL' (may be shorter than rows: the ball is mid-fall). */
	path?: string;
	/** Label every peg (and bin) with its number of routes (Pascal's triangle). */
	routes?: boolean;
	tone?: Tone;
	[k: string]: unknown;
}

export interface GaltonLayout {
	/** Peg centres, row by row, left to right. */
	pegs: { x: number; y: number; row: number; k: number }[];
	pegR: number;
	/** Centre x of each bin. */
	bins: number[];
	binW: number;
	binTop: number;
	floor: number;
	funnelBottom: number;
	ballR: number;
	cx: number;
}

export function galtonLayout(e: Pick<GaltonEntity, 'x' | 'y' | 'w' | 'h' | 'rows'>): GaltonLayout {
	const rows = Math.max(1, Math.round(e.rows));
	const cx = e.x + e.w / 2;
	const binW = e.w / (rows + 1);
	const funnelBottom = e.y + e.h * 0.12;
	const binTop = e.y + e.h * 0.66;
	const pegTop = funnelBottom + 6;
	const rowH = (binTop - 8 - pegTop) / rows;
	const pegR = Math.max(2, Math.min(5, binW * 0.12));
	const pegs: GaltonLayout['pegs'] = [];
	for (let row = 0; row < rows; row++)
		for (let k = 0; k <= row; k++)
			pegs.push({ x: cx + (k - row / 2) * binW, y: pegTop + (row + 0.5) * rowH, row, k });
	const bins = Array.from({ length: rows + 1 }, (_, i) => cx + (i - rows / 2) * binW);
	const ballR = Math.max(2, Math.min(6, binW * 0.2));
	return { pegs, pegR, bins, binW, binTop, floor: e.y + e.h, funnelBottom, ballR, cx };
}

const choose = (n: number, k: number) => {
	let r = 1;
	for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
	return Math.round(r);
};

export const galtonRenderer = defineRenderer<GaltonEntity>((g, e) => {
	const L = galtonLayout(e);
	const rows = L.bins.length - 1;
	const c = color(e.tone, 'blue');
	const stroke = { stroke: INK, 'stroke-width': 2, 'stroke-linecap': 'round' as const };
	// Funnel.
	g.append(
		svg('path', {
			d: `M ${L.cx - e.w * 0.22} ${e.y} L ${L.cx - L.binW * 0.45} ${L.funnelBottom} M ${L.cx + e.w * 0.22} ${e.y} L ${L.cx + L.binW * 0.45} ${L.funnelBottom}`,
			fill: 'none',
			...stroke
		})
	);
	// Bins.
	let d = `M ${e.x} ${L.floor} H ${e.x + e.w} `;
	for (let i = 0; i <= rows + 1; i++) {
		const bx = e.x + i * L.binW;
		d += `M ${bx} ${L.binTop} V ${L.floor} `;
	}
	g.append(svg('path', { d, fill: 'none', ...stroke }));
	// Pegs.
	for (const p of L.pegs) g.append(svg('circle', { cx: p.x, cy: p.y, r: L.pegR, fill: INK }));
	if (e.routes) {
		for (const p of L.pegs)
			g.append(label(p.x, p.y - L.pegR - 9, String(choose(p.row, p.k)), { size: 13, halo: true }));
		L.bins.forEach((bx, i) =>
			g.append(label(bx, L.floor + 14, String(choose(rows, i)), { size: 13, strong: true }))
		);
	}
	// Balls in bins.
	const br = L.ballR;
	const perRow = Math.max(1, Math.floor((L.binW - 2) / (2 * br)));
	const stackRows = Math.max(1, Math.floor((L.floor - L.binTop) / (2 * br)));
	const counts = (e.counts ?? []).map((v) => Math.max(0, Math.round(v)));
	const bars = counts.some((v) => v > perRow * stackRows);
	const maxC = e.max ?? Math.max(1, ...counts);
	const pileTop: number[] = L.bins.map(() => L.floor);
	counts.slice(0, rows + 1).forEach((n, i) => {
		const bx = L.bins[i]!;
		if (bars) {
			const bh = Math.min(1, n / maxC) * (L.floor - L.binTop - 4);
			pileTop[i] = L.floor - bh;
			if (bh > 0)
				g.append(
					svg('rect', {
						x: bx - L.binW / 2 + 2,
						y: L.floor - bh,
						width: L.binW - 4,
						height: bh,
						fill: c,
						'fill-opacity': 0.7,
						stroke: INK,
						'stroke-width': 1
					})
				);
			return;
		}
		const left = bx - ((perRow - 1) * br * 2) / 2;
		for (let b = 0; b < n; b++) {
			const cy = L.floor - br - Math.floor(b / perRow) * 2 * br;
			g.append(
				svg('circle', {
					cx: left + (b % perRow) * 2 * br,
					cy,
					r: br * 0.92,
					fill: c,
					stroke: INK,
					'stroke-width': 0.8
				})
			);
		}
		pileTop[i] = L.floor - Math.ceil(n / perRow) * 2 * br;
	});
	// One ball's route.
	if (e.path !== undefined) {
		const steps = [...e.path.toUpperCase()].filter((ch) => ch === 'L' || ch === 'R').slice(0, rows);
		const R = Math.max(5, br);
		const rowY = (row: number) => L.pegs[(row * (row + 1)) / 2]!.y - L.pegR - R;
		const pts: [number, number][] = [[L.cx, L.funnelBottom - R]];
		let off = 0;
		steps.forEach((s, row) => {
			pts.push([L.cx + off, rowY(row)]);
			off += s === 'R' ? L.binW / 2 : -L.binW / 2;
		});
		let end: [number, number];
		if (steps.length === rows) {
			const bin = steps.filter((s) => s === 'R').length;
			end = [L.cx + off, (pileTop[bin] ?? L.floor) - R];
		} else end = [L.cx + off, rowY(steps.length)];
		pts.push(end);
		g.append(
			svg('path', {
				d: pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' '),
				fill: 'none',
				stroke: color('accent'),
				'stroke-width': 3,
				'stroke-linejoin': 'round',
				'stroke-dasharray': '6 4'
			}),
			svg('circle', {
				cx: end[0],
				cy: end[1],
				r: R,
				fill: color('accent'),
				stroke: INK,
				'stroke-width': 1.5
			})
		);
	}
});

export const galton = (
	x: number,
	y: number,
	w: number,
	h: number,
	rows: number,
	o: Partial<GaltonEntity> = {}
): GaltonEntity => ({ type: 'galton', x, y, w, h, rows, ...o });
