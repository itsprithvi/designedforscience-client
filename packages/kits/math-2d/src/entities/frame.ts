/**
 * A data frame maps data coordinates (xmin…xmax, ymin…ymax) onto a scene
 * rectangle. `axes`, `plot` and `chart` share it so they line up.
 */
export interface Frame {
	/** Top-left of the plotting area in scene units. */
	x: number;
	y: number;
	w: number;
	h: number;
	xmin: number;
	xmax: number;
	ymin: number;
	ymax: number;
}

export const sx = (f: Frame, v: number) => f.x + ((v - f.xmin) / (f.xmax - f.xmin || 1)) * f.w;
export const sy = (f: Frame, v: number) =>
	f.y + f.h - ((v - f.ymin) / (f.ymax - f.ymin || 1)) * f.h;

/** Pick the frame fields out of an entity. */
export const frameOf = (e: Frame): Frame => ({
	x: e.x,
	y: e.y,
	w: e.w,
	h: e.h,
	xmin: e.xmin,
	xmax: e.xmax,
	ymin: e.ymin,
	ymax: e.ymax
});
