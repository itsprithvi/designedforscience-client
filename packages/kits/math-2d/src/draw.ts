import { svg, tone, type Tone } from '@dfs/engine';
import { mathLabel, type MathLabelOptions } from './tex';

/** Shared drawing helpers for kit entities. */

export const INK = 'var(--ink)';
export const PAPER = 'var(--card)';
export const LINE = 'var(--line-strong)';

export const color = (t: Tone | undefined, fallback: Tone = 'ink') => tone(t, fallback);

/**
 * A label: plain SVG text, or typeset math when it contains `$…$`.
 * (x, y) is the anchor on the text's middle line.
 */
export function label(
	x: number,
	y: number,
	content: string,
	o: MathLabelOptions & { strong?: boolean; halo?: boolean } = {}
): SVGElement {
	if (content.includes('$'))
		return mathLabel(x, y, content, {
			...o,
			weight: o.weight ?? (o.strong ? 700 : undefined),
			className: o.halo ? 'dfm-halo' : o.className
		});
	// Plain text in a known width shrinks to fit (never below 11), so it can't spill out of a cell.
	const size = o.w
		? Math.max(11, Math.min(o.size ?? 16, o.w / (content.length * 0.62)))
		: (o.size ?? 16);
	return svg(
		'text',
		{
			x,
			y,
			'text-anchor': o.anchor ?? 'middle',
			'dominant-baseline': 'central',
			'font-size': size,
			'font-weight': o.weight ?? (o.strong ? 700 : 400),
			fill: o.color ?? INK,
			class: o.halo ? 'dfm-label dfm-halo' : 'dfm-label'
		},
		[content]
	);
}

/** Filled triangular arrow head pointing along `angle` (radians) with its tip at (x, y). */
export function arrowHead(x: number, y: number, angle: number, size: number, fill: string) {
	const a1 = angle + Math.PI - 0.45;
	const a2 = angle + Math.PI + 0.45;
	return svg('path', {
		d: `M ${x} ${y} L ${x + size * Math.cos(a1)} ${y + size * Math.sin(a1)} L ${x + size * Math.cos(a2)} ${y + size * Math.sin(a2)} Z`,
		fill
	});
}

/** Which of `count` cells are shaded: a number means "the first n"; an array lists indices. */
export function shadedSet(shaded: number | number[] | undefined, count: number): Set<number> {
	if (Array.isArray(shaded)) return new Set(shaded.filter((i) => i >= 0 && i < count));
	const n = Math.max(0, Math.min(count, Math.round(shaded ?? 0)));
	return new Set(Array.from({ length: n }, (_, i) => i));
}

/** Clamp a tweened count to a whole number ≥ 0. */
export const whole = (v: number) => Math.max(0, Math.round(v));

/** Built-up math (fractions, roots, stacked indices) needs a taller line than plain text. */
export const isTall = (content: string) =>
	/\\(d?frac|sqrt|binom|over|sum|int)\b|\^\{[^}]*\\/.test(content);
