import { SVG_NS } from './svg';
import type { Entity } from './types';

/*
 * Placement props every entity may carry, on top of its own props. They move,
 * turn, scale, flip or fade the whole drawing, and — being numbers — they
 * tween between steps, so a shape can slide, rotate or flip into place.
 *
 *   tx, ty     move by this many scene units
 *   turn       rotate counter-clockwise by this many degrees (as in maths)
 *   scale      grow/shrink (1 = as drawn); scaleX / scaleY for one direction
 *   flipX/Y    1 = normal, −1 = mirrored; tweening 1 → −1 looks like a flip
 *   origin     [x, y] pivot for turn/scale/flip, in scene units (default [0, 0],
 *              so usually pass the shape's centre or the vertex it turns about)
 *   alpha      0–1 opacity (e.g. 0.35 for a "tracing paper" ghost copy)
 */
export interface Placement {
	tx?: number;
	ty?: number;
	turn?: number;
	scale?: number;
	scaleX?: number;
	scaleY?: number;
	flipX?: number;
	flipY?: number;
	origin?: [number, number];
	alpha?: number;
}

const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d);

/** SVG transform for an entity's placement props, or null if it has none. */
export function placementTransform(e: Entity): string | null {
	const tx = num(e.tx, 0);
	const ty = num(e.ty, 0);
	const turn = num(e.turn, 0);
	const s = num(e.scale, 1);
	const sx = s * num(e.scaleX, 1) * num(e.flipX, 1);
	const sy = s * num(e.scaleY, 1) * num(e.flipY, 1);
	if (!tx && !ty && !turn && sx === 1 && sy === 1) return null;
	const o = Array.isArray(e.origin) ? e.origin : [0, 0];
	const ox = num(o[0], 0);
	const oy = num(o[1], 0);
	const parts = [`translate(${tx} ${ty})`, `translate(${ox} ${oy})`];
	if (turn) parts.push(`rotate(${-turn})`);
	if (sx !== 1 || sy !== 1) parts.push(`scale(${sx} ${sy})`);
	parts.push(`translate(${-ox} ${-oy})`);
	return parts.join(' ');
}

/** Wrap a freshly rendered group's children so placement props apply to them. */
export function applyPlacement(group: SVGGElement, e: Entity) {
	const transform = placementTransform(e);
	const alpha = typeof e.alpha === 'number' ? e.alpha : 1;
	if (!transform && alpha === 1) return;
	const inner = document.createElementNS(SVG_NS, 'g');
	if (transform) inner.setAttribute('transform', transform);
	if (alpha !== 1) inner.setAttribute('opacity', String(Math.max(0, Math.min(1, alpha))));
	inner.append(...group.childNodes);
	group.append(inner);
}
