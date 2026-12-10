import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';

/**
 * A Bohr-style atom: a nucleus with electrons on circular shells (2, 8, 8…).
 * Also draws ions (square brackets and a charge) and the outer-shell-only
 * view used in dot-and-cross diagrams. Angles are degrees, anticlockwise
 * from "east".
 */
export interface AtomEntity {
	type: 'atom';
	/** Centre of the nucleus. */
	x: number;
	y: number;
	/** Electrons in each shell, innermost first, e.g. [2, 8, 1] for sodium. Tweens (rounded). */
	shells: number[];
	/** Text in the nucleus (default: none). Use "\n" for two lines, e.g. "11p\n12n". */
	nucleus?: string;
	nucleusR: number;
	nucleusTone?: Tone;
	/** Radius of the first shell and the gap between shells. */
	r0: number;
	gap: number;
	/** Draw electrons as dots or crosses. */
	electron?: 'dot' | 'cross';
	electronTone?: Tone;
	/** The last `crosses` electrons of the outer shell are crosses (an electron from another atom). */
	crosses?: number;
	crossTone?: Tone;
	/** Only draw the outer shell (dot-and-cross style); the inner shells are hidden. */
	outerOnly?: boolean;
	/** Outline the outer shell in this tone. */
	outerTone?: Tone;
	/** Override electron angles, one list per shell (degrees). */
	angles?: number[][];
	/** Rotate every electron by this many degrees (tweens: electrons orbit). */
	spin: number;
	/** Ion charge, e.g. "+", "2−": draws square brackets with the charge at the top right. */
	charge?: string;
	/** Label under the atom. */
	label?: string;
	labelTone?: Tone;
	[k: string]: unknown;
}

/** Default electron angles for k electrons on a shell: top, bottom, right, left, then pairs. */
export function shellAngles(k: number, r: number): number[] {
	if (k <= 0) return [];
	if (k > 8) return Array.from({ length: k }, (_, i) => 90 - (360 * i) / k);
	const compass = [90, 270, 0, 180];
	if (k <= 4) return compass.slice(0, k);
	const spread = ((7.5 / r) * 180) / Math.PI;
	const out: number[] = [];
	compass.forEach((a, i) => {
		if (i < k - 4) out.push(a - spread, a + spread);
		else out.push(a);
	});
	return out;
}

/** Radius of shell `i` (0 = innermost). */
export const shellRadius = (e: Pick<AtomEntity, 'r0' | 'gap'>, i: number) => e.r0 + i * e.gap;

/** Outer radius of the drawing (outer shell, or the nucleus with no electrons). */
export function atomRadius(e: Pick<AtomEntity, 'r0' | 'gap' | 'shells' | 'nucleusR' | 'charge'>) {
	const n = e.shells.length;
	const r = n ? e.r0 + (n - 1) * e.gap : e.nucleusR;
	return e.charge ? r + 16 : r;
}

export const atomRenderer = defineRenderer<AtomEntity>((g, e) => {
	const shells = e.shells.map((v) => Math.max(0, Math.round(v)));
	const n = shells.length;
	const ring = color(e.outerTone, 'blue');
	const eTone = color(e.electronTone, 'blue');
	const xTone = color(e.crossTone, 'accent');
	for (let i = 0; i < n; i++) {
		if (e.outerOnly && i < n - 1) continue;
		const r = shellRadius(e, i);
		const outer = i === n - 1 && e.outerTone;
		g.append(
			svg('circle', {
				cx: e.x,
				cy: e.y,
				r,
				fill: 'none',
				stroke: outer ? ring : color('muted'),
				'stroke-width': outer ? 2.6 : 1.6
			})
		);
	}
	// Nucleus.
	const nc = color(e.nucleusTone, 'accent');
	g.append(
		svg('circle', {
			cx: e.x,
			cy: e.y,
			r: e.nucleusR,
			fill: nc,
			'fill-opacity': 0.22,
			stroke: nc,
			'stroke-width': 2
		})
	);
	if (e.nucleus) {
		const lines = e.nucleus.split('\n');
		const size = lines.length > 1 ? 13 : e.nucleusR >= 18 ? 17 : 14;
		lines.forEach((t, k) =>
			g.append(
				label(e.x, e.y + (k - (lines.length - 1) / 2) * (size + 1), t, { size, strong: true })
			)
		);
	}
	// Electrons.
	for (let i = 0; i < n; i++) {
		if (e.outerOnly && i < n - 1) continue;
		const r = shellRadius(e, i);
		const k = shells[i]!;
		const angles = (e.angles?.[i] ?? shellAngles(k, r)).slice(0, k);
		const crossFrom = i === n - 1 ? k - Math.round(e.crosses ?? 0) : k;
		angles.forEach((deg, j) => {
			const a = ((deg + e.spin) * Math.PI) / 180;
			const px = e.x + r * Math.cos(a);
			const py = e.y - r * Math.sin(a);
			const cross = e.electron === 'cross' ? j < crossFrom : j >= crossFrom;
			if (cross) {
				const s = 5.5;
				const c = e.electron === 'cross' ? eTone : xTone;
				for (const [dx, dy] of [
					[s, s],
					[s, -s]
				])
					g.append(
						svg('line', {
							x1: px - dx!,
							y1: py - dy!,
							x2: px + dx!,
							y2: py + dy!,
							stroke: c,
							'stroke-width': 2.6,
							'stroke-linecap': 'round'
						})
					);
			} else g.append(svg('circle', { cx: px, cy: py, r: 5.5, fill: eTone }));
		});
	}
	const R = n ? shellRadius(e, n - 1) : e.nucleusR;
	if (e.charge) {
		const b = R + 12;
		const t = 9;
		const path = (s: number) =>
			`M ${e.x + s * (b - t)} ${e.y - b} L ${e.x + s * b} ${e.y - b} L ${e.x + s * b} ${e.y + b} L ${e.x + s * (b - t)} ${e.y + b}`;
		for (const s of [-1, 1])
			g.append(
				svg('path', { d: path(s), fill: 'none', stroke: color('ink'), 'stroke-width': 2.2 })
			);
		g.append(label(e.x + b + 6, e.y - b, e.charge, { size: 20, strong: true, anchor: 'start' }));
	}
	if (e.label)
		g.append(
			label(e.x, e.y + R + (e.charge ? 36 : 24), e.label, {
				size: 17,
				strong: true,
				color: e.labelTone ? color(e.labelTone) : undefined
			})
		);
});

/** An atom drawn with shells. `shells` is electrons per shell, e.g. [2, 8, 1]. */
export const atom = (
	x: number,
	y: number,
	shells: number[],
	o: Partial<AtomEntity> = {}
): AtomEntity => ({
	type: 'atom',
	x,
	y,
	shells,
	nucleusR: 18,
	r0: 40,
	gap: 24,
	spin: 0,
	...o
});
