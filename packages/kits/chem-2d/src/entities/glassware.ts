import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';
import { uid } from '../uid';

/**
 * Lab glassware drawn side-on: beaker, conical flask, round flask, test
 * tube, measuring cylinder, burette and gas jar. (x, y) is the middle of
 * the base; the vessel rises from there. `fill` (0–1) is how full it is and
 * tweens, so liquid can rise or drain between steps.
 */
export interface GlassEntity {
	type: 'glass';
	kind: 'beaker' | 'conical' | 'round' | 'tube' | 'cylinder' | 'burette' | 'jar';
	x: number;
	y: number;
	w: number;
	h: number;
	/** 0 (empty) to 1 (full to the brim). Tweens. */
	fill: number;
	/** Liquid colour: a tone name or a CSS colour such as "#e84a5f". */
	liquid?: string;
	/** Opacity of the liquid (0.35 by default; raise for strong colours). */
	liquidAlpha?: number;
	/** Solid at the bottom (precipitate, sand): 0–1 of the height. Tweens. */
	solid?: number;
	solidColor?: string;
	/** Bubbles rising in the liquid (0–12). Tweens (rounded). */
	bubbles?: number;
	/** Phase 0–1 that moves the bubbles up; tween it to make them rise. */
	phase?: number;
	/** Scale marks up the side (cylinder and burette default on). */
	ticks?: number;
	/** A bung in the top. */
	stopper?: boolean;
	label?: string;
	/** Text written on the glass. */
	text?: string;
	[k: string]: unknown;
}

const LIQUID_TONES = new Set([
	'ink',
	'muted',
	'given',
	'unknown',
	'result',
	'error',
	'accent',
	'blue',
	'teal'
]);
const paint = (c: string | undefined, fallback: Tone) =>
	!c ? color(fallback) : LIQUID_TONES.has(c) ? color(c as Tone) : c;

/** Outline of the vessel as an SVG path, and its inner width at height t (0–1). */
function shape(e: GlassEntity): { d: string; widthAt: (t: number) => number; top: number } {
	const { x, y, w, h } = e;
	const hw = w / 2;
	switch (e.kind) {
		case 'conical': {
			const neck = w * 0.18;
			const shoulder = 0.62;
			return {
				d: `M ${x - neck} ${y - h} L ${x - neck} ${y - h * shoulder} L ${x - hw} ${y - 6} Q ${x - hw} ${y} ${x - hw + 6} ${y} L ${x + hw - 6} ${y} Q ${x + hw} ${y} ${x + hw} ${y - 6} L ${x + neck} ${y - h * shoulder} L ${x + neck} ${y - h}`,
				widthAt: (t) => (t < shoulder ? w - (w - 2 * neck) * (t / shoulder) : 2 * neck),
				top: y - h
			};
		}
		case 'round': {
			const r = w / 2;
			const neck = w * 0.16;
			const cy = y - r;
			const a = Math.asin(neck / r);
			const sx = r * Math.sin(a);
			const sy = r * Math.cos(a);
			return {
				d: `M ${x - neck} ${y - h} L ${x - sx} ${cy - sy} A ${r} ${r} 0 1 0 ${x + sx} ${cy - sy} L ${x + neck} ${y - h}`,
				widthAt: (t) => {
					const hy = t * h;
					if (hy >= 2 * r - (r - sy)) return 2 * neck;
					const d = Math.abs(hy - r);
					return 2 * Math.sqrt(Math.max(0, r * r - d * d));
				},
				top: y - h
			};
		}
		case 'tube': {
			const r = hw;
			return {
				d: `M ${x - hw} ${y - h} L ${x - hw} ${y - r} A ${r} ${r} 0 0 0 ${x + hw} ${y - r} L ${x + hw} ${y - h}`,
				widthAt: (t) => {
					const hy = t * h;
					if (hy >= r) return w;
					const d = r - hy;
					return 2 * Math.sqrt(Math.max(0, r * r - d * d));
				},
				top: y - h
			};
		}
		case 'burette': {
			// A long narrow tube with a tap and a jet at the bottom (y is the jet tip).
			const tip = 34;
			return {
				d: `M ${x - hw} ${y - h} L ${x - hw} ${y - tip} L ${x - 3} ${y - 8} L ${x - 3} ${y} M ${x + 3} ${y} L ${x + 3} ${y - 8} L ${x + hw} ${y - tip} L ${x + hw} ${y - h}`,
				widthAt: () => w,
				top: y - h
			};
		}
		case 'beaker': {
			return {
				d: `M ${x - hw - 6} ${y - h - 4} L ${x - hw} ${y - h} L ${x - hw} ${y - 5} Q ${x - hw} ${y} ${x - hw + 5} ${y} L ${x + hw - 5} ${y} Q ${x + hw} ${y} ${x + hw} ${y - 5} L ${x + hw} ${y - h}`,
				widthAt: () => w,
				top: y - h
			};
		}
		default:
			// cylinder, jar: straight sides, flat bottom.
			return {
				d: `M ${x - hw} ${y - h} L ${x - hw} ${y} L ${x + hw} ${y} L ${x + hw} ${y - h}`,
				widthAt: () => w,
				top: y - h
			};
	}
}

export const glassRenderer = defineRenderer<GlassEntity>((g, e) => {
	const s = shape(e);
	const bottom = e.kind === 'burette' ? e.y - 34 : e.y;
	const usable = e.kind === 'burette' ? e.h - 34 : e.h;
	const fill = Math.max(0, Math.min(1, e.fill));
	const clipId = uid('glass-clip');
	// Liquid: a clip of the vessel's inside, filled up to the level.
	if (fill > 0.001) {
		const defs = svg('defs', {});
		const clip = svg('clipPath', { id: clipId });
		clip.append(svg('path', { d: `${s.d} Z` }));
		defs.append(clip);
		g.append(defs);
		const level = bottom - usable * fill;
		const liquid = svg('g', { 'clip-path': `url(#${clipId})` });
		liquid.append(
			svg('rect', {
				x: e.x - e.w,
				y: level,
				width: e.w * 2,
				height: e.y - level + 2,
				fill: paint(e.liquid, 'blue'),
				'fill-opacity': e.liquidAlpha ?? 0.35
			})
		);
		liquid.append(
			svg('line', {
				x1: e.x - e.w,
				y1: level,
				x2: e.x + e.w,
				y2: level,
				stroke: paint(e.liquid, 'blue'),
				'stroke-width': 2
			})
		);
		const nb = Math.max(0, Math.min(12, Math.round(e.bubbles ?? 0)));
		for (let i = 0; i < nb; i++) {
			const f = (((i * 0.37 + (e.phase ?? 0)) % 1) + 1) % 1;
			const by = bottom - 6 - f * (bottom - level - 10);
			const half = s.widthAt(((bottom - by) / usable) * 1) / 2 - 8;
			const bx = e.x + Math.sin(i * 2.4) * Math.max(0, half) * 0.8;
			liquid.append(
				svg('circle', {
					cx: bx,
					cy: by,
					r: 2.5 + (i % 3),
					fill: 'none',
					stroke: paint(e.liquid, 'blue'),
					'stroke-width': 1.6
				})
			);
		}
		g.append(liquid);
	}
	const solid = Math.max(0, Math.min(1, e.solid ?? 0));
	if (solid > 0.001) {
		if (fill <= 0.001) {
			const defs = svg('defs', {});
			const clip = svg('clipPath', { id: clipId });
			clip.append(svg('path', { d: `${s.d} Z` }));
			defs.append(clip);
			g.append(defs);
		}
		const sy = bottom - usable * solid;
		const sg = svg('g', { 'clip-path': `url(#${clipId})` });
		sg.append(
			svg('rect', {
				x: e.x - e.w,
				y: sy,
				width: e.w * 2,
				height: e.y - sy + 2,
				fill: e.solidColor ?? color('muted'),
				'fill-opacity': 0.75
			})
		);
		g.append(sg);
	}
	// Glass outline.
	g.append(
		svg('path', {
			d: s.d,
			fill: 'none',
			stroke: color('ink'),
			'stroke-width': 2.4,
			'stroke-linejoin': 'round',
			'stroke-linecap': 'round'
		})
	);
	if (e.kind === 'cylinder' || e.kind === 'jar')
		g.append(
			svg('line', {
				x1: e.x - e.w / 2 - 10,
				y1: e.y,
				x2: e.x + e.w / 2 + 10,
				y2: e.y,
				stroke: color('ink'),
				'stroke-width': 3
			})
		);
	if (e.kind === 'burette') {
		const ty = e.y - 22;
		g.append(
			svg('rect', { x: e.x - 12, y: ty - 4, width: 24, height: 8, rx: 2, fill: color('ink') })
		);
	}
	const ticks = e.ticks ?? (e.kind === 'cylinder' || e.kind === 'burette' ? 10 : 0);
	for (let i = 1; i < ticks; i++) {
		const ty = bottom - (usable * i) / ticks;
		const long = i % 5 === 0;
		const tx = e.kind === 'burette' ? e.x - e.w / 2 : e.x - e.w / 2;
		g.append(
			svg('line', {
				x1: tx,
				y1: ty,
				x2: tx + (long ? 12 : 7),
				y2: ty,
				stroke: color('ink'),
				'stroke-width': 1.3
			})
		);
	}
	if (e.stopper) {
		const nw = shape(e).widthAt(1);
		g.append(
			svg('rect', {
				x: e.x - nw / 2 - 3,
				y: s.top - 14,
				width: nw + 6,
				height: 18,
				rx: 3,
				fill: '#9a6b45'
			})
		);
	}
	if (e.text) g.append(label(e.x, bottom - usable * 0.5, e.text, { size: 15, strong: true }));
	if (e.label) g.append(label(e.x, e.y + 22, e.label, { size: 16, strong: true }));
});

const SIZES: Record<GlassEntity['kind'], [number, number]> = {
	beaker: [110, 130],
	conical: [120, 140],
	round: [110, 150],
	tube: [34, 150],
	cylinder: [50, 200],
	burette: [22, 300],
	jar: [80, 140]
};

/** A piece of glassware with its base centre at (x, y). */
export const glass = (
	kind: GlassEntity['kind'],
	x: number,
	y: number,
	o: Partial<GlassEntity> = {}
): GlassEntity => ({
	type: 'glass',
	kind,
	x,
	y,
	w: SIZES[kind][0],
	h: SIZES[kind][1],
	fill: 0,
	...o
});

/** A Bunsen burner, spirit lamp or candle with a flame that grows with `flame` (0–1). */
export interface BurnerEntity {
	type: 'burner';
	kind: 'bunsen' | 'lamp' | 'candle';
	/** Base centre. */
	x: number;
	y: number;
	/** Flame size 0 (off) to 1. Tweens. */
	flame: number;
	/** Bunsen only: air hole open (blue roaring flame) or closed (yellow, sooty). */
	air?: boolean;
	label?: string;
	[k: string]: unknown;
}

export const burnerRenderer = defineRenderer<BurnerEntity>((g, e) => {
	const ink = color('ink');
	let top: number;
	if (e.kind === 'bunsen') {
		top = e.y - 90;
		g.append(svg('rect', { x: e.x - 34, y: e.y - 10, width: 68, height: 10, rx: 3, fill: ink }));
		g.append(
			svg('rect', {
				x: e.x - 9,
				y: top,
				width: 18,
				height: 80,
				fill: 'none',
				stroke: ink,
				'stroke-width': 2.4
			})
		);
		g.append(
			svg('circle', {
				cx: e.x,
				cy: e.y - 26,
				r: 4,
				fill: e.air ? 'var(--card)' : ink,
				stroke: ink,
				'stroke-width': 1.5
			})
		);
	} else if (e.kind === 'lamp') {
		top = e.y - 62;
		g.append(
			svg('path', {
				d: `M ${e.x - 40} ${e.y} Q ${e.x - 44} ${e.y - 44} ${e.x - 10} ${e.y - 50} L ${e.x + 10} ${e.y - 50} Q ${e.x + 44} ${e.y - 44} ${e.x + 40} ${e.y} Z`,
				fill: 'none',
				stroke: ink,
				'stroke-width': 2.4
			})
		);
		g.append(svg('rect', { x: e.x - 6, y: top, width: 12, height: 12, fill: ink }));
	} else {
		top = e.y - 70;
		g.append(
			svg('rect', {
				x: e.x - 14,
				y: top,
				width: 28,
				height: 70,
				rx: 2,
				fill: '#f3ead7',
				stroke: ink,
				'stroke-width': 2
			})
		);
		g.append(
			svg('line', { x1: e.x, y1: top, x2: e.x, y2: top - 8, stroke: ink, 'stroke-width': 2 })
		);
		top -= 6;
	}
	const f = Math.max(0, Math.min(1, e.flame));
	if (f > 0.01) {
		const fh = (e.kind === 'bunsen' ? 80 : 46) * f;
		const fw = (e.kind === 'bunsen' ? 16 : 13) * Math.max(0.4, f);
		const blue = e.kind === 'bunsen' && e.air;
		const outer = blue ? '#4f7fe8' : '#f5a524';
		const inner = blue ? '#9fc0ff' : '#ffe08a';
		g.append(
			svg('path', {
				d: `M ${e.x - fw} ${top} Q ${e.x - fw} ${top - fh * 0.55} ${e.x} ${top - fh} Q ${e.x + fw} ${top - fh * 0.55} ${e.x + fw} ${top} Z`,
				fill: outer,
				opacity: 0.85
			})
		);
		g.append(
			svg('path', {
				d: `M ${e.x - fw * 0.5} ${top} Q ${e.x - fw * 0.5} ${top - fh * 0.35} ${e.x} ${top - fh * 0.6} Q ${e.x + fw * 0.5} ${top - fh * 0.35} ${e.x + fw * 0.5} ${top} Z`,
				fill: inner
			})
		);
	}
	if (e.label) g.append(label(e.x, e.y + 20, e.label, { size: 16, strong: true }));
});

export const burner = (
	kind: BurnerEntity['kind'],
	x: number,
	y: number,
	o: Partial<BurnerEntity> = {}
): BurnerEntity => ({ type: 'burner', kind, x, y, flame: 1, ...o });
