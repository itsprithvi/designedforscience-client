import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label } from '../draw';

/**
 * One countable thing: a dot, bead, cube, apple, coin or marble, or a small
 * icon (person, clothes, fruit, drawing pin…). Turn or flip it with the
 * placement props (e.g. flipY: -1 with origin at its centre for a pin point-up).
 */
export type CounterStyle =
	| 'dot'
	| 'bead'
	| 'cube'
	| 'apple'
	| 'coin'
	| 'marble'
	| 'person'
	| 'shirt'
	| 'trousers'
	| 'shoe'
	| 'cup'
	| 'mango'
	| 'banana'
	| 'orange'
	| 'grapes'
	| 'pin'
	| 'suitcase'
	| 'lamp'
	| 'drone'
	| 'samosa';

/** Icon drawings in unit coordinates (−1…1, y down), scaled by r. 'fill' = tone, 'ink', 'leaf' or 'none'. */
type Part = [
	tag: 'path' | 'circle' | 'rect',
	attrs: Record<string, number | string>,
	paint: 'fill' | 'ink' | 'leaf' | 'none'
];
const ICONS: Partial<Record<CounterStyle, { tone: Tone; parts: Part[] }>> = {
	person: {
		tone: 'blue',
		parts: [
			['circle', { cx: 0, cy: -0.6, r: 0.32 }, 'fill'],
			[
				'path',
				{ d: 'M -0.65 1 V 0.25 Q -0.65 -0.18 -0.22 -0.18 H 0.22 Q 0.65 -0.18 0.65 0.25 V 1 Z' },
				'fill'
			]
		]
	},
	shirt: {
		tone: 'blue',
		parts: [
			[
				'path',
				{
					d: 'M -0.35 -0.85 L -0.98 -0.5 L -0.75 -0.05 L -0.55 -0.15 V 0.9 H 0.55 V -0.15 L 0.75 -0.05 L 0.98 -0.5 L 0.35 -0.85 Q 0 -0.5 -0.35 -0.85 Z'
				},
				'fill'
			]
		]
	},
	trousers: {
		tone: 'teal',
		parts: [
			[
				'path',
				{ d: 'M -0.6 -0.9 H 0.6 L 0.72 0.95 H 0.18 L 0 -0.25 L -0.18 0.95 H -0.72 Z' },
				'fill'
			],
			['path', { d: 'M -0.61 -0.66 H 0.61' }, 'none']
		]
	},
	shoe: {
		tone: 'accent',
		parts: [
			[
				'path',
				{
					d: 'M -0.95 0.5 V -0.4 Q -0.95 -0.6 -0.72 -0.6 H -0.38 Q -0.28 -0.12 0.2 0.02 L 0.72 0.16 Q 0.97 0.25 0.95 0.5 Z'
				},
				'fill'
			],
			['rect', { x: -0.97, y: 0.5, width: 1.94, height: 0.22, rx: 0.08 }, 'ink']
		]
	},
	cup: {
		tone: 'given',
		parts: [
			['path', { d: 'M 0.38 -0.3 Q 0.95 -0.3 0.95 0.12 Q 0.95 0.52 0.38 0.52' }, 'none'],
			['rect', { x: -0.75, y: -0.6, width: 1.15, height: 1.45, rx: 0.14 }, 'fill'],
			['path', { d: 'M -0.4 -0.75 q 0.1 -0.12 0 -0.25 M 0.05 -0.75 q 0.1 -0.12 0 -0.25' }, 'none']
		]
	},
	mango: {
		tone: 'given',
		parts: [
			[
				'path',
				{
					d: 'M 0.1 -0.8 C 0.8 -0.78 1 0.2 0.55 0.65 C 0.1 1.05 -0.75 0.95 -0.85 0.3 C -0.95 -0.3 -0.5 -0.85 0.1 -0.8 Z'
				},
				'fill'
			],
			['path', { d: 'M 0.1 -0.8 Q 0.35 -1.15 0.75 -1 Q 0.45 -0.72 0.1 -0.8 Z' }, 'leaf']
		]
	},
	banana: {
		tone: 'given',
		parts: [
			[
				'path',
				{ d: 'M -0.85 -0.55 Q -0.65 0.8 0.9 0.45 Q 1 0.32 0.88 0.24 Q -0.3 0.38 -0.55 -0.68 Z' },
				'fill'
			],
			['path', { d: 'M -0.85 -0.55 L -0.78 -0.85 L -0.58 -0.8 L -0.55 -0.68' }, 'ink']
		]
	},
	orange: {
		tone: 'accent',
		parts: [
			['circle', { cx: 0, cy: 0.08, r: 0.9 }, 'fill'],
			['path', { d: 'M 0 -0.82 Q 0.3 -1.15 0.65 -0.95 Q 0.35 -0.7 0 -0.82 Z' }, 'leaf'],
			['circle', { cx: -0.35, cy: -0.2, r: 0.06 }, 'ink'],
			['circle', { cx: 0.3, cy: 0.3, r: 0.06 }, 'ink'],
			['circle', { cx: -0.1, cy: 0.5, r: 0.06 }, 'ink']
		]
	},
	grapes: {
		tone: 'unknown',
		parts: [
			['path', { d: 'M 0 -0.6 Q 0.1 -0.9 0.4 -1' }, 'none'],
			...([
				[-0.5, -0.38],
				[0.04, -0.4],
				[0.56, -0.36],
				[-0.24, 0.12],
				[0.3, 0.12],
				[0.04, 0.62]
			].map(([cx, cy]) => ['circle', { cx: cx!, cy: cy!, r: 0.3 }, 'fill']) as Part[])
		]
	},
	pin: {
		tone: 'error',
		parts: [
			['path', { d: 'M 0 -0.3 V 0.98' }, 'none'],
			['rect', { x: -0.78, y: -0.45, width: 1.56, height: 0.22, rx: 0.08 }, 'fill'],
			['path', { d: 'M -0.42 -0.45 Q -0.42 -0.98 0 -0.98 Q 0.42 -0.98 0.42 -0.45 Z' }, 'fill']
		]
	},
	suitcase: {
		tone: 'accent',
		parts: [
			['path', { d: 'M -0.3 -0.45 V -0.78 H 0.3 V -0.45' }, 'none'],
			['rect', { x: -0.92, y: -0.45, width: 1.84, height: 1.3, rx: 0.16 }, 'fill'],
			['path', { d: 'M -0.48 -0.45 V 0.85 M 0.48 -0.45 V 0.85' }, 'none']
		]
	},
	lamp: {
		tone: 'given',
		parts: [
			['path', { d: 'M 0 -0.2 V 0.75' }, 'none'],
			['path', { d: 'M -0.35 -0.92 H 0.35 L 0.72 -0.2 H -0.72 Z' }, 'fill'],
			['rect', { x: -0.5, y: 0.72, width: 1, height: 0.2, rx: 0.06 }, 'ink']
		]
	},
	drone: {
		tone: 'teal',
		parts: [
			['path', { d: 'M -0.62 -0.62 L 0.62 0.62 M 0.62 -0.62 L -0.62 0.62' }, 'none'],
			['circle', { cx: -0.62, cy: -0.62, r: 0.32 }, 'none'],
			['circle', { cx: 0.62, cy: -0.62, r: 0.32 }, 'none'],
			['circle', { cx: -0.62, cy: 0.62, r: 0.32 }, 'none'],
			['circle', { cx: 0.62, cy: 0.62, r: 0.32 }, 'none'],
			['rect', { x: -0.28, y: -0.28, width: 0.56, height: 0.56, rx: 0.12 }, 'fill']
		]
	},
	samosa: {
		tone: 'given',
		parts: [
			[
				'path',
				{
					d: 'M 0 -0.85 Q 0.1 -0.85 0.15 -0.75 L 0.95 0.62 Q 1 0.78 0.82 0.78 H -0.82 Q -1 0.78 -0.95 0.62 L -0.15 -0.75 Q -0.1 -0.85 0 -0.85 Z'
				},
				'fill'
			],
			[
				'path',
				{
					d: 'M -0.6 0.78 l 0.08 -0.16 M -0.3 0.78 l 0.08 -0.16 M 0 0.78 l 0.08 -0.16 M 0.3 0.78 l 0.08 -0.16 M 0.6 0.78 l 0.08 -0.16'
				},
				'none'
			]
		]
	}
};

export interface CounterEntity {
	type: 'counter';
	x: number;
	y: number;
	r: number;
	style?: CounterStyle;
	tone?: Tone;
	/** Small tag above (e.g. a counting word). */
	label?: string;
	/** Text inside (e.g. ₹, 5). */
	text?: string;
	/** Draw a cross through it (taken away). */
	crossed?: boolean;
	/** 0–1; faint counters show "ghosts". */
	opacity?: number;
	[k: string]: unknown;
}

export const counterRenderer = defineRenderer<CounterEntity>((g, e) => {
	const fill = color(e.tone, 'given');
	const r = Math.max(0.01, e.r);
	const op = e.opacity ?? 1;
	const s = (el: SVGElement) => {
		if (op !== 1) el.setAttribute('opacity', String(op));
		g.append(el);
	};
	const icon = ICONS[e.style ?? 'dot'];
	if (icon) {
		const ink = svg('g', { transform: `translate(${e.x} ${e.y}) scale(${r})` });
		const fillOf = color(e.tone, icon.tone);
		for (const [tag, attrs, paint] of icon.parts)
			ink.append(
				svg(tag, {
					...attrs,
					fill:
						paint === 'fill'
							? fillOf
							: paint === 'ink'
								? INK
								: paint === 'leaf'
									? 'var(--green-3)'
									: 'none',
					stroke: INK,
					'stroke-width': 1.6 / r,
					'stroke-linejoin': 'round',
					'stroke-linecap': 'round'
				})
			);
		s(ink);
	} else
		switch (e.style ?? 'dot') {
			case 'cube':
				s(
					svg('rect', {
						x: e.x - r,
						y: e.y - r,
						width: 2 * r,
						height: 2 * r,
						rx: r * 0.22,
						fill,
						stroke: INK,
						'stroke-width': 1.6
					})
				);
				break;
			case 'bead':
				s(svg('circle', { cx: e.x, cy: e.y, r, fill, stroke: INK, 'stroke-width': 1.6 }));
				s(
					svg('circle', {
						cx: e.x,
						cy: e.y,
						r: r * 0.28,
						fill: 'var(--paper)',
						stroke: INK,
						'stroke-width': 1
					})
				);
				break;
			case 'apple':
				s(
					svg('circle', { cx: e.x, cy: e.y + r * 0.08, r, fill, stroke: INK, 'stroke-width': 1.6 })
				);
				s(
					svg('path', {
						d: `M ${e.x} ${e.y - r * 0.85} q ${r * 0.1} ${-r * 0.45} ${r * 0.35} ${-r * 0.55}`,
						stroke: INK,
						'stroke-width': 1.6,
						fill: 'none'
					})
				);
				s(
					svg('ellipse', {
						cx: e.x + r * 0.42,
						cy: e.y - r * 1.2,
						rx: r * 0.32,
						ry: r * 0.16,
						fill: 'var(--green-3)',
						stroke: INK,
						'stroke-width': 1
					})
				);
				break;
			case 'coin':
				s(svg('circle', { cx: e.x, cy: e.y, r, fill, stroke: INK, 'stroke-width': 1.6 }));
				s(
					svg('circle', {
						cx: e.x,
						cy: e.y,
						r: r * 0.74,
						fill: 'none',
						stroke: INK,
						'stroke-width': 1,
						opacity: 0.5
					})
				);
				break;
			case 'marble':
				s(svg('circle', { cx: e.x, cy: e.y, r, fill, stroke: INK, 'stroke-width': 1.6 }));
				s(
					svg('circle', {
						cx: e.x - r * 0.35,
						cy: e.y - r * 0.35,
						r: r * 0.22,
						fill: '#fff',
						opacity: 0.55
					})
				);
				break;
			default:
				s(svg('circle', { cx: e.x, cy: e.y, r, fill, stroke: INK, 'stroke-width': 1.6 }));
		}
	if (e.text) g.append(label(e.x, e.y, e.text, { size: r * 1.05, strong: true }));
	if (e.crossed)
		g.append(
			svg('path', {
				d: `M ${e.x - r} ${e.y - r} L ${e.x + r} ${e.y + r} M ${e.x + r} ${e.y - r} L ${e.x - r} ${e.y + r}`,
				stroke: 'var(--tone-error)',
				'stroke-width': 3,
				'stroke-linecap': 'round'
			})
		);
	if (e.label) g.append(label(e.x, e.y - r - 14, e.label, { size: 14 }));
});

export const counter = (x: number, y: number, o: Partial<CounterEntity> = {}): CounterEntity => ({
	type: 'counter',
	x,
	y,
	r: 14,
	...o
});

/**
 * Lay out `n` counters in rows (left to right, then down) and return them
 * keyed `${prefix}0`, `${prefix}1`, … so they keep identity across steps.
 */
export function counters(
	prefix: string,
	n: number,
	o: { x: number; y: number; cols?: number; gap?: number } & Partial<CounterEntity>
): Record<string, CounterEntity> {
	const { x, y, cols = 10, gap = 36, ...rest } = o;
	const out: Record<string, CounterEntity> = {};
	for (let i = 0; i < n; i++)
		out[`${prefix}${i}`] = counter(x + (i % cols) * gap, y + Math.floor(i / cols) * gap, rest);
	return out;
}
