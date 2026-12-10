/*
 * Pure helpers for drag handles: turn a pointer position (scene units) or a
 * key press into the variable values the lesson's live() reads.
 */
import { snapValue, type DragHandle, type Vars } from '@dfs/content';

type Point = { x: number; y: number };

const axes = (h: DragHandle) => [h.x, h.y].filter((a): a is NonNullable<typeof a> => Boolean(a));

/** Variable values for a handle dragged to scene point `p`. */
export function dragValues(h: DragHandle, p: Point): Record<string, number> {
	let raw: Record<string, number>;
	if (h.project) raw = h.project(p);
	else {
		raw = {};
		const f = h.frame;
		if (h.x) raw[h.x.key] = f ? f.xmin + ((p.x - f.x) / f.w) * (f.xmax - f.xmin) : p.x;
		if (h.y) raw[h.y.key] = f ? f.ymin + ((f.y + f.h - p.y) / f.h) * (f.ymax - f.ymin) : p.y;
	}
	const out: Record<string, number> = {};
	for (const a of axes(h)) if (Number.isFinite(raw[a.key])) out[a.key] = snapValue(raw[a.key], a);
	return out;
}

/** Variable values after nudging with the keyboard: dx/dy are −1, 0 or +1 steps. */
export function nudgeValues(
	h: DragHandle,
	vars: Vars,
	dx: number,
	dy: number
): Record<string, number> {
	const out: Record<string, number> = {};
	const move = (a: NonNullable<DragHandle['x']>, d: number) => {
		if (!d) return;
		const step = a.step || (a.max - a.min) / 50;
		out[a.key] = snapValue(Number(vars[a.key] ?? a.value) + d * step, a);
	};
	// A handle with only one axis (e.g. a point on a curve) moves with either arrow pair.
	if (h.x && !h.y) move(h.x, dx || dy);
	else if (h.y && !h.x) move(h.y, dy || dx);
	else {
		if (h.x) move(h.x, dx);
		if (h.y) move(h.y, dy);
	}
	return out;
}
