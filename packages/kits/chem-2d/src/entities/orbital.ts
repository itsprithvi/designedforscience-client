import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '@dfs/kit-math-2d';

/** The shape of an atomic orbital, drawn flat: s sphere, p dumbbells, d clovers. */
export interface OrbitalEntity {
	type: 'orbital';
	x: number;
	y: number;
	shape: 's' | 'px' | 'py' | 'pz' | 'dxy' | 'dx2y2' | 'dz2';
	/** Overall size (lobe length or sphere radius). */
	r: number;
	tone?: Tone;
	/** Faint x, y, z axes behind the shape. */
	axes?: boolean;
	label?: string;
	[k: string]: unknown;
}

function lobe(cx: number, cy: number, angle: number, len: number, wide: number): string {
	// A teardrop from the nucleus outwards along `angle` (radians, screen).
	const c = Math.cos(angle);
	const s = Math.sin(angle);
	const P = (u: number, v: number) =>
		`${(cx + u * c - v * s).toFixed(1)} ${(cy + u * s + v * c).toFixed(1)}`;
	return `M ${P(0, 0)} C ${P(len * 0.35, wide)} ${P(len, wide * 1.15)} ${P(len, 0)} C ${P(len, -wide * 1.15)} ${P(len * 0.35, -wide)} ${P(0, 0)} Z`;
}

export const orbitalRenderer = defineRenderer<OrbitalEntity>((g, e) => {
	const c = color(e.tone, 'blue');
	const muted = color('muted');
	if (e.axes) {
		const L = e.r * 1.25;
		const axis = (dx: number, dy: number, name: string) => {
			g.append(
				svg('line', {
					x1: e.x - dx * L,
					y1: e.y - dy * L,
					x2: e.x + dx * L,
					y2: e.y + dy * L,
					stroke: muted,
					'stroke-width': 1.3
				})
			);
			g.append(arrowHead(e.x + dx * L, e.y + dy * L, Math.atan2(dy, dx), 8, muted));
			g.append(label(e.x + dx * (L + 12), e.y + dy * (L + 12), name, { size: 14, color: muted }));
		};
		axis(1, 0, 'x');
		axis(0, -1, 'z');
		axis(-0.62, 0.62, 'y');
	}
	const paint = (d: string, phase: 1 | -1) =>
		g.append(
			svg('path', {
				d,
				fill: c,
				'fill-opacity': phase > 0 ? 0.42 : 0.18,
				stroke: c,
				'stroke-width': 2
			})
		);
	const L = e.r;
	const W = e.r * 0.42;
	switch (e.shape) {
		case 's':
			g.append(
				svg('circle', {
					cx: e.x,
					cy: e.y,
					r: L * 0.8,
					fill: c,
					'fill-opacity': 0.3,
					stroke: c,
					'stroke-width': 2
				})
			);
			break;
		case 'px':
			paint(lobe(e.x, e.y, 0, L, W), 1);
			paint(lobe(e.x, e.y, Math.PI, L, W), -1);
			break;
		case 'pz':
			paint(lobe(e.x, e.y, -Math.PI / 2, L, W), 1);
			paint(lobe(e.x, e.y, Math.PI / 2, L, W), -1);
			break;
		case 'py':
			paint(lobe(e.x, e.y, (3 * Math.PI) / 4, L * 0.8, W * 0.85), 1);
			paint(lobe(e.x, e.y, -Math.PI / 4, L * 0.8, W * 0.85), -1);
			break;
		case 'dxy':
		case 'dx2y2': {
			const base = e.shape === 'dxy' ? Math.PI / 4 : 0;
			for (let k = 0; k < 4; k++)
				paint(lobe(e.x, e.y, base + (k * Math.PI) / 2, L * 0.9, W * 0.8), k % 2 ? -1 : 1);
			break;
		}
		case 'dz2':
			paint(lobe(e.x, e.y, -Math.PI / 2, L, W * 0.9), 1);
			paint(lobe(e.x, e.y, Math.PI / 2, L, W * 0.9), 1);
			g.append(
				svg('ellipse', {
					cx: e.x,
					cy: e.y,
					rx: L * 0.55,
					ry: L * 0.17,
					fill: c,
					'fill-opacity': 0.18,
					stroke: c,
					'stroke-width': 2
				})
			);
			break;
	}
	g.append(svg('circle', { cx: e.x, cy: e.y, r: 3.5, fill: color('ink') }));
	if (e.label) g.append(label(e.x, e.y + e.r * 1.25 + 26, e.label, { size: 17, strong: true }));
});

export const orbital = (
	x: number,
	y: number,
	shape: OrbitalEntity['shape'],
	o: Partial<OrbitalEntity> = {}
): OrbitalEntity => ({ type: 'orbital', x, y, shape, r: 60, ...o });

/**
 * Orbital box ("arrows in boxes") notation: one row of subshells such as
 * 1s 2s 2p, each with its boxes, filled by Hund's rule (one up-arrow in each
 * box first, then pairs). Electron counts tween (rounded).
 */
export interface OrbitalBoxesEntity {
	type: 'orbitalBoxes';
	/** Left end of the row, vertical middle of the boxes. */
	x: number;
	y: number;
	/** Subshell names and box counts, e.g. ['1s', '2s', '2p'] with boxes [1, 1, 3]. */
	names: string[];
	boxes: number[];
	/** Electrons in each subshell. */
	electrons: number[];
	size: number;
	/** Space between subshells. */
	gap: number;
	/** Fill every box in a subshell with up-arrows before pairing (Hund's rule, default on). */
	hund?: boolean;
	tone?: Tone;
	/** Subshell indices to outline in the highlight tone. */
	highlight?: number[];
	[k: string]: unknown;
}

/** Scene x of the left edge of subshell i. */
export function subshellX(e: OrbitalBoxesEntity, i: number): number {
	let x = e.x;
	for (let k = 0; k < i; k++) x += (e.boxes[k] ?? 1) * e.size + e.gap;
	return x;
}

export const orbitalBoxesRenderer = defineRenderer<OrbitalBoxesEntity>((g, e) => {
	const ink = color('ink');
	const tone = color(e.tone, 'blue');
	const hi = new Set(e.highlight ?? []);
	e.names.forEach((name, i) => {
		const nb = e.boxes[i] ?? 1;
		const x0 = subshellX(e, i);
		const top = e.y - e.size / 2;
		const ne = Math.max(0, Math.min(2 * nb, Math.round(e.electrons[i] ?? 0)));
		for (let b = 0; b < nb; b++)
			g.append(
				svg('rect', {
					x: x0 + b * e.size,
					y: top,
					width: e.size,
					height: e.size,
					fill: 'var(--card)',
					stroke: hi.has(i) ? color('accent') : ink,
					'stroke-width': hi.has(i) ? 3 : 1.8
				})
			);
		// Which boxes get an up arrow and which also get a down arrow.
		const ups: number[] = [];
		const downs: number[] = [];
		for (let k = 0; k < ne; k++) {
			if (e.hund === false) {
				const b = Math.floor(k / 2);
				(k % 2 ? downs : ups).push(b);
			} else if (k < nb) ups.push(k);
			else downs.push(k - nb);
		}
		const arrow = (b: number, up: boolean, paired: boolean) => {
			const cx = x0 + b * e.size + e.size / 2 + (paired ? (up ? -6 : 6) : 0);
			const y1 = e.y + (up ? 1 : -1) * e.size * 0.32;
			const y2 = e.y - (up ? 1 : -1) * e.size * 0.32;
			g.append(
				svg('line', {
					x1: cx,
					y1,
					x2: cx,
					y2: y2 + (up ? 6 : -6),
					stroke: tone,
					'stroke-width': 2.4
				})
			);
			g.append(arrowHead(cx, y2, up ? -Math.PI / 2 : Math.PI / 2, 9, tone));
		};
		for (const b of ups) arrow(b, true, downs.includes(b));
		for (const b of downs) arrow(b, false, true);
		g.append(
			label(x0 + (nb * e.size) / 2, e.y + e.size / 2 + 18, name, { size: 16, strong: true })
		);
	});
});

export const orbitalBoxes = (
	x: number,
	y: number,
	names: string[],
	boxes: number[],
	electrons: number[],
	o: Partial<OrbitalBoxesEntity> = {}
): OrbitalBoxesEntity => ({
	type: 'orbitalBoxes',
	x,
	y,
	names,
	boxes,
	electrons,
	size: 40,
	gap: 22,
	...o
});
