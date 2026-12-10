import { svg } from '@dfs/engine';
import { color } from '@dfs/kit-math-2d';
import type { BaseProps, Callout, Draw } from '../draw';

/* Small helpers shared by the plant entities. */

const inList = (v: string | string[] | undefined, id: string) =>
	v === id || (Array.isArray(v) && v.includes(id));

/**
 * A part that belongs to a group (e.g. 'anther' in 'stamen'): drawn when it
 * or its group is shown, hidden when either is hidden, and glowing when
 * either is highlighted.
 */
export function piece(d: Draw, e: BaseProps, id: string, group: string): SVGGElement | null {
	if (inList(e.hide, id) || inList(e.hide, group)) return null;
	if (e.show !== undefined && !inList(e.show, id) && !inList(e.show, group)) return null;
	const hot = d.hot(id) || d.hot(group);
	const g = svg('g', {
		'data-part': id,
		opacity: d.highlighting && !hot ? 0.3 : undefined,
		style: hot
			? `filter: drop-shadow(0 0 2.5px ${color(d.hiTone)}) drop-shadow(0 0 1px ${color(d.hiTone)})`
			: undefined
	});
	d.body.append(g);
	return g;
}

/** Group callouts (e.g. 'stamen') only when a lesson lists them in `labels`. */
export const groupCallout = (e: BaseProps, c: Callout): Callout[] =>
	Array.isArray(e.labels) && e.labels.includes(c.id) ? [c] : [];

/**
 * An ovate leaf outline lying along +x from (0, 0) to (len, 0), half-width w.
 * Rotate/translate it with a group transform.
 */
export const leafPath = (len: number, w: number) =>
	`M 0 0 C ${len * 0.22} ${-w * 1.15} ${len * 0.68} ${-w * 1.05} ${len} 0 C ${len * 0.68} ${w * 1.05} ${len * 0.22} ${w * 1.15} 0 0 Z`;

/** Side veins of a leaf lying along +x (see leafPath): reticulate or parallel. */
export function leafVeins(
	d: Draw,
	p: SVGElement,
	len: number,
	w: number,
	venation: 'reticulate' | 'parallel',
	sw = 1.2
) {
	if (venation === 'parallel') {
		for (const k of [-0.55, -0.28, 0.28, 0.55])
			d.path(p, `M ${len * 0.06} ${k * w * 0.3} Q ${len * 0.45} ${k * w * 1.5} ${len * 0.94} 0`, {
				tone: 'result',
				fill: 0,
				sw
			});
		return;
	}
	for (const f of [0.2, 0.38, 0.56, 0.72])
		for (const s of [-1, 1]) {
			const x0 = len * f;
			// Leaf half-width where the vein ends (the outline is fullest near 0.4).
			const u = f + 0.15;
			const half = w * Math.pow(4 * u * (1 - u), 0.7) * 0.95;
			d.path(
				p,
				`M ${x0} 0 Q ${x0 + len * 0.08} ${s * half * 0.5} ${x0 + len * 0.15} ${s * half * 0.8}`,
				{
					tone: 'result',
					fill: 0,
					sw
				}
			);
		}
}

/** Clamp a growth fraction between two stage values. */
export const grow = (v: number, from: number, to: number) =>
	Math.max(0, Math.min(1, (v - from) / (to - from)));
