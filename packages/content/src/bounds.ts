import type { Entity } from '@dfs/engine';
import { panelLineHeights, tableRowHeights } from '@dfs/kit-math-2d';
import {
	atomRadius,
	moleculeAtom,
	moleculeAtomR,
	tableSize,
	type AtomEntity,
	type MoleculeEntity,
	type PeriodicTableEntity
} from '@dfs/kit-chem-2d';
import { bioBox, isBioType } from '@dfs/kit-bio-2d';

/** Stage size in scene units (matches SceneStage). */
export const STAGE = { w: 800, h: 450 } as const;

export interface Box {
	x0: number;
	y0: number;
	x1: number;
	y1: number;
}

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);

/**
 * Rough bounding box of an entity's main shape (labels outside the shape
 * are ignored). Used by tests to catch things drawn off the stage.
 */
export function roughBox(e: Entity): Box | undefined {
	// bio-2d entities know their own box (shape, labels and caption).
	if (isBioType(e.type)) return bioBox(e);
	const p = e as Record<string, unknown>;
	const x = num(p.x);
	const y = num(p.y);
	switch (e.type) {
		case 'grid': {
			const c = num(p.cell) ?? 32;
			if (x === undefined || y === undefined) return;
			return { x0: x, y0: y, x1: x + (num(p.cols) ?? 0) * c, y1: y + (num(p.rows) ?? 0) * c };
		}
		case 'table': {
			const rows = Array.isArray(p.rows) ? (p.rows as string[][]) : [];
			const cols = Math.max(0, ...rows.map((r) => r.length));
			const w = Array.isArray(p.colW)
				? (p.colW as number[]).reduce((a, b) => a + b, 0)
				: (num(p.colW) ?? 110) * cols;
			const h = tableRowHeights({ rows, rowH: num(p.rowH) ?? 38 }).reduce((a, b) => a + b, 0);
			if (x === undefined || y === undefined) return;
			return { x0: x, y0: y, x1: x + w, y1: y + h };
		}
		case 'panel': {
			const lines = Array.isArray(p.lines) ? (p.lines as string[]) : [];
			const body = panelLineHeights({ lines, lineH: num(p.lineH) ?? 34 }).reduce(
				(a, b) => a + b,
				0
			);
			const h = (p.title ? 34 : 10) + (body || (num(p.lineH) ?? 34)) + 10;
			if (x === undefined || y === undefined) return;
			return { x0: x, y0: y, x1: x + (num(p.w) ?? 0), y1: y + h };
		}
		case 'placeChart': {
			const cols = Array.isArray(p.headers) ? p.headers.length : 0;
			if (x === undefined || y === undefined) return;
			return {
				x0: x,
				y0: y,
				x1: x + cols * (num(p.colW) ?? 90),
				y1: y + (num(p.h) ?? 130) + (p.groups ? 26 : 0)
			};
		}
		case 'point': {
			const f = { x: x ?? 0, y: y ?? 0, w: num(p.w) ?? 0, h: num(p.h) ?? 0 };
			const xr = (num(p.xmax) ?? 1) - (num(p.xmin) ?? 0) || 1;
			const yr = (num(p.ymax) ?? 1) - (num(p.ymin) ?? 0) || 1;
			const px = f.x + (((num(p.px) ?? 0) - (num(p.xmin) ?? 0)) / xr) * f.w;
			const py = f.y + f.h - (((num(p.py) ?? 0) - (num(p.ymin) ?? 0)) / yr) * f.h;
			return { x0: px - 8, y0: py - 8, x1: px + 8, y1: py + 8 };
		}
		case 'polygon': {
			const pts = Array.isArray(p.points) ? (p.points as number[]) : [];
			if (p.frame || pts.length < 2) return;
			const xs = pts.filter((_, i) => i % 2 === 0);
			const ys = pts.filter((_, i) => i % 2 === 1);
			return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
		}
		case 'bar':
		case 'chart':
		case 'axes':
		case 'plot':
		case 'line':
		case 'region':
		case 'nestedSets':
			if (x === undefined || y === undefined) return;
			return { x0: x, y0: y, x1: x + (num(p.w) ?? 0), y1: y + (num(p.h) ?? 0) };
		case 'group':
		case 'machine':
			if (x === undefined || y === undefined) return;
			return {
				x0: x - (num(p.w) ?? 0) / 2,
				y0: y - (num(p.h) ?? 0) / 2,
				x1: x + (num(p.w) ?? 0) / 2,
				y1: y + (num(p.h) ?? 0) / 2
			};
		case 'pie':
		case 'circle': {
			const cx = num(p.cx);
			const cy = num(p.cy);
			const r = num(p.r) ?? 0;
			if (cx === undefined || cy === undefined) return;
			return { x0: cx - r, y0: cy - r, x1: cx + r, y1: cy + r };
		}
		case 'numberLine': {
			const w = num(p.width) ?? 0;
			if (x === undefined || y === undefined) return;
			return p.vertical ? { x0: x, y0: y - w, x1: x, y1: y } : { x0: x, y0: y, x1: x + w, y1: y };
		}
		case 'segment':
			return {
				x0: Math.min(num(p.x1) ?? 0, num(p.x2) ?? 0),
				x1: Math.max(num(p.x1) ?? 0, num(p.x2) ?? 0),
				y0: Math.min(num(p.y1) ?? 0, num(p.y2) ?? 0),
				y1: Math.max(num(p.y1) ?? 0, num(p.y2) ?? 0)
			};
		case 'balance': {
			const w = num(p.w) ?? 440;
			if (x === undefined || y === undefined) return;
			return { x0: x - w / 2 - 90, y0: y - 40, x1: x + w / 2 + 90, y1: y + 150 };
		}
		// ── chem-2d ──
		case 'atom': {
			if (x === undefined || y === undefined) return;
			const r = atomRadius(e as AtomEntity) + 6;
			return { x0: x - r, y0: y - r, x1: x + r, y1: y + r };
		}
		case 'molecule': {
			const m = e as MoleculeEntity;
			if (!m.els?.length) return;
			const pts = m.els.map((_, i) => [...moleculeAtom(m, i), moleculeAtomR(m, i)] as const);
			return {
				x0: Math.min(...pts.map(([px, , r]) => px - r)),
				y0: Math.min(...pts.map(([, py, r]) => py - r)),
				x1: Math.max(...pts.map(([px, , r]) => px + r)),
				y1: Math.max(...pts.map(([, py, r]) => py + r))
			};
		}
		case 'periodicTable': {
			if (x === undefined || y === undefined) return;
			const t = tableSize(e as PeriodicTableEntity);
			return { x0: x, y0: y, x1: x + t.w, y1: y + t.h };
		}
		case 'glass': {
			if (x === undefined || y === undefined) return;
			const w = num(p.w) ?? 0;
			const h = num(p.h) ?? 0;
			return { x0: x - w / 2 - 6, y0: y - h - (p.stopper ? 14 : 4), x1: x + w / 2 + 6, y1: y };
		}
		case 'burner':
			if (x === undefined || y === undefined) return;
			return { x0: x - 44, y0: y - 90 - 80 * (num(p.flame) ?? 0), x1: x + 44, y1: y };
		case 'particleBox':
		case 'energyProfile':
		case 'spectrum':
			if (x === undefined || y === undefined) return;
			return { x0: x, y0: y, x1: x + (num(p.w) ?? 0), y1: y + (num(p.h) ?? 0) };
		case 'phScale':
			if (x === undefined || y === undefined) return;
			return { x0: x, y0: y, x1: x + (num(p.w) ?? 0), y1: y + (num(p.h) ?? 40) };
		case 'orbital': {
			if (x === undefined || y === undefined) return;
			const r = (num(p.r) ?? 60) * (p.axes ? 1.4 : 1.05);
			return { x0: x - r, y0: y - r, x1: x + r, y1: y + r };
		}
		case 'orbitalBoxes': {
			if (x === undefined || y === undefined) return;
			const size = num(p.size) ?? 40;
			const boxes = Array.isArray(p.boxes) ? (p.boxes as number[]) : [];
			const w =
				boxes.reduce((a, b) => a + b * size, 0) +
				Math.max(0, boxes.length - 1) * (num(p.gap) ?? 22);
			return { x0: x, y0: y - size / 2, x1: x + w, y1: y + size / 2 };
		}
		default: {
			if (x === undefined || y === undefined) return;
			const r = num(p.r) ?? 0;
			return { x0: x - r, y0: y - r, x1: x + r, y1: y + r };
		}
	}
}

/** True if the box sits inside the stage, allowing `slack` units of overhang. */
export const onStage = (b: Box, slack = 4) =>
	b.x0 >= -slack && b.y0 >= -slack && b.x1 <= STAGE.w + slack && b.y1 <= STAGE.h + slack;
