import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';
import { ELEMENTS, type Element } from '../elements';

/**
 * The periodic table. `layout: 'full'` is the 18-column table (with the
 * f-block rows underneath when `fBlock` is on); `layout: 'main'` is the
 * 8-column table of groups 1, 2 and 13–18 used in early lessons.
 */
export interface PeriodicTableEntity {
	type: 'periodicTable';
	/** Top-left corner of the first cell. */
	x: number;
	y: number;
	layout: 'full' | 'main';
	/** Cell width and height. */
	cell: number;
	cellH?: number;
	/** How many periods (rows) to show, 1–7. */
	periods: number;
	/** Show the lanthanide and actinide rows (full layout, periods ≥ 6). */
	fBlock?: boolean;
	/** What each cell shows: symbol only, atomic number + symbol, or symbol + mass. */
	show: 'symbol' | 'number' | 'mass' | 'blank';
	/** Colour cells by block, by metal / non-metal, or not at all. */
	colorBy: 'none' | 'block' | 'kind';
	/** Symbols to outline strongly (others are not faded unless `fadeOthers`). */
	highlight?: string[];
	fadeOthers?: boolean;
	/** Fill tone per symbol, e.g. { Na: 'blue', Cl: 'result' }. */
	tones?: Record<string, Tone>;
	/** Trend shading: 0–1 per symbol, drawn in `heatTone`. */
	heat?: Record<string, number>;
	heatTone?: Tone;
	/** Replace a cell's lower text, e.g. { Na: '0.19' } for radius in nm. */
	values?: Record<string, string>;
	/** Symbols shown as "?" (Mendeleev's gaps). */
	unknown?: string[];
	/** Group numbers above the columns and period numbers at the left. */
	groupLabels?: boolean;
	periodLabels?: boolean;
	/** Only draw elements up to this atomic number. */
	maxZ?: number;
	[k: string]: unknown;
}

const BLOCK_FILL: Record<string, Tone> = { s: 'error', p: 'given', d: 'blue', f: 'result' };
const KIND_FILL: Record<string, Tone> = {
	metal: 'blue',
	metalloid: 'teal',
	'non-metal': 'given',
	'noble-gas': 'unknown'
};
const MAIN_GROUPS = [1, 2, 13, 14, 15, 16, 17, 18];

/** Column and row of an element in this layout, or undefined if it isn't shown. */
export function tableCell(
	e: Pick<PeriodicTableEntity, 'layout' | 'periods' | 'fBlock' | 'maxZ'>,
	el: Element
): { col: number; row: number } | undefined {
	if (el.period > e.periods || el.z > (e.maxZ ?? 118)) return;
	if (e.layout === 'main') {
		const col = MAIN_GROUPS.indexOf(el.group);
		if (col < 0 || el.block === 'd' || el.block === 'f') return;
		return { col, row: el.period - 1 };
	}
	if (el.block === 'f') {
		if (!e.fBlock) return;
		return { col: el.col, row: el.row };
	}
	return { col: el.col, row: el.row };
}

/** Scene centre of the cell for `symbol` (or undefined if hidden). */
export function cellCentre(e: PeriodicTableEntity, symbol: string): [number, number] | undefined {
	const el = ELEMENTS.find((x) => x.symbol === symbol);
	if (!el) return;
	const c = tableCell(e, el);
	if (!c) return;
	const h = e.cellH ?? e.cell;
	const fGap = c.row >= 7 ? h * 0.4 : 0;
	return [e.x + c.col * e.cell + e.cell / 2, e.y + c.row * h + fGap + h / 2];
}

/** Width and height of the drawn table (cells only, without labels). */
export function tableSize(e: PeriodicTableEntity): { w: number; h: number } {
	const h = e.cellH ?? e.cell;
	const cols = e.layout === 'main' ? 8 : 18;
	const rows = Math.min(7, e.periods);
	const f = e.layout === 'full' && e.fBlock && e.periods >= 6 ? 2.4 : 0;
	return { w: cols * e.cell, h: (rows + f) * h };
}

export const periodicTableRenderer = defineRenderer<PeriodicTableEntity>((g, e) => {
	const h = e.cellH ?? e.cell;
	const hi = new Set(e.highlight ?? []);
	const unknown = new Set(e.unknown ?? []);
	const small = Math.max(9, Math.min(12, e.cell * 0.28));
	const big = Math.max(12, Math.min(20, e.cell * (e.show === 'symbol' ? 0.46 : 0.4)));
	for (const el of ELEMENTS) {
		const c = tableCell(e, el);
		if (!c) continue;
		const fGap = c.row >= 7 ? h * 0.4 : 0;
		const x = e.x + c.col * e.cell;
		const y = e.y + c.row * h + fGap;
		const toneName =
			e.tones?.[el.symbol] ??
			(e.colorBy === 'block'
				? BLOCK_FILL[el.block]
				: e.colorBy === 'kind'
					? KIND_FILL[el.kind]
					: undefined);
		const faded = e.fadeOthers && hi.size > 0 && !hi.has(el.symbol);
		const cellG = svg('g', { opacity: faded ? 0.3 : 1 });
		cellG.append(
			svg('rect', {
				x: x + 1,
				y: y + 1,
				width: e.cell - 2,
				height: h - 2,
				rx: 3,
				fill: toneName ? color(toneName) : 'var(--card)',
				'fill-opacity': toneName ? 0.28 : 1,
				stroke: hi.has(el.symbol) ? color('ink') : color('muted'),
				'stroke-width': hi.has(el.symbol) ? 2.6 : 1
			})
		);
		const heat = e.heat?.[el.symbol];
		if (heat !== undefined)
			cellG.append(
				svg('rect', {
					x: x + 1,
					y: y + 1,
					width: e.cell - 2,
					height: h - 2,
					rx: 3,
					fill: color(e.heatTone, 'accent'),
					'fill-opacity': Math.max(0, Math.min(1, heat)) * 0.85
				})
			);
		if (e.show !== 'blank') {
			const sym = unknown.has(el.symbol) ? '?' : el.symbol;
			const lower = e.values?.[el.symbol] ?? (e.show === 'mass' ? el.mass : undefined);
			const upper = e.show === 'number' ? String(el.z) : undefined;
			const midY = y + h / 2 + (upper ? small * 0.45 : 0) - (lower ? small * 0.45 : 0);
			if (upper) cellG.append(label(x + e.cell / 2, y + small * 0.85, upper, { size: small }));
			cellG.append(label(x + e.cell / 2, midY, sym, { size: big, strong: true }));
			if (lower && !unknown.has(el.symbol))
				cellG.append(label(x + e.cell / 2, y + h - small * 0.8, lower, { size: small }));
		}
		g.append(cellG);
	}
	const labelSize = 13;
	if (e.groupLabels) {
		const groups = e.layout === 'main' ? MAIN_GROUPS : Array.from({ length: 18 }, (_, i) => i + 1);
		groups.forEach((n, i) =>
			g.append(
				label(e.x + i * e.cell + e.cell / 2, e.y - 12, String(n), {
					size: labelSize,
					color: color('muted')
				})
			)
		);
	}
	if (e.periodLabels)
		for (let p = 1; p <= Math.min(7, e.periods); p++)
			g.append(
				label(e.x - 12, e.y + (p - 1) * h + h / 2, String(p), {
					size: labelSize,
					color: color('muted')
				})
			);
});

export const periodicTable = (
	x: number,
	y: number,
	o: Partial<PeriodicTableEntity> = {}
): PeriodicTableEntity => ({
	type: 'periodicTable',
	x,
	y,
	layout: 'full',
	cell: 38,
	periods: 7,
	show: 'symbol',
	colorBy: 'none',
	...o
});
