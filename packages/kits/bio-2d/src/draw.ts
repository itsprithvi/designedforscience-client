import { svg, type Entity, type Placement, type Renderer, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '@dfs/kit-math-2d';
import { z } from 'zod';

/*
 * Shared plumbing for every bio-2d entity.
 *
 * Each entity is drawn in its own local units around (0, 0) and placed on
 * the stage at (x, y) with scale `s`. Shapes go in a transformed <g>; text
 * (callout labels, captions) is drawn afterwards in scene units so it stays
 * a readable size whatever the scale. Every named part is a <g data-part>
 * that a lesson can show, hide, highlight or label.
 */

export const TONES = [
	'ink',
	'muted',
	'given',
	'unknown',
	'result',
	'error',
	'accent',
	'blue',
	'teal'
] as const satisfies readonly Tone[];
export const toneSchema = z.enum(TONES);

/**
 * Colour conventions for biology pictures (all are engine tones, so they
 * follow the light/dark mode and colour theme).
 */
export const BIO = {
	chlorophyll: 'result',
	oxygenated: 'error',
	deoxygenated: 'blue',
	water: 'blue',
	membrane: 'given',
	nucleus: 'unknown',
	dna: 'unknown',
	energy: 'accent',
	cytoplasm: 'teal',
	nerve: 'given',
	sugar: 'given',
	bone: 'muted',
	muscle: 'error',
	mother: 'error',
	father: 'blue'
} as const satisfies Record<string, Tone>;

/** A part list: one id or several. */
const partList = z.union([z.string(), z.array(z.string())]).optional();

/** Props every bio entity has. */
export const base = {
	/** Centre of the drawing on the stage. Tweens. */
	x: z.number(),
	y: z.number(),
	/** Scale of the shapes (labels keep their size). Tweens. */
	s: z.number().positive().default(1),
	/** Callout labels: true for all visible parts, or a list of part ids. */
	labels: z.union([z.boolean(), z.array(z.string())]).default(false),
	/** Only draw these parts (ids). Omit to draw every part. */
	show: partList,
	/** Never draw these parts. */
	hide: partList,
	/** Glow these parts and fade the rest. */
	highlight: partList,
	highlightTone: toneSchema.default('accent'),
	/** Replace label text per part id, e.g. { nucleus: 'Kern' }. */
	names: z.record(z.string(), z.string()).optional(),
	/** Caption under the drawing. */
	label: z.string().optional()
};

export interface BaseProps {
	type: string;
	x: number;
	y: number;
	s: number;
	labels: boolean | string[];
	show?: string | string[];
	hide?: string | string[];
	highlight?: string | string[];
	highlightTone: Tone;
	names?: Record<string, string>;
	label?: string;
}

export interface Box {
	x0: number;
	y0: number;
	x1: number;
	y1: number;
}

type XY = readonly [number, number];

/** A labelled part: a leader line from the text at `at` to the point `to` (local units). */
export interface Callout {
	id: string;
	text: string;
	to: XY;
	at: XY;
}

export const LABEL_SIZE = 14;
/** Rough width of a plain label in scene units (used by bounds and tests). */
export const textWidth = (t: string, size = LABEL_SIZE) => t.length * size * 0.56;

const asSet = (v: string | string[] | undefined) =>
	v === undefined ? undefined : new Set(Array.isArray(v) ? v : [v]);

export interface Style {
	/** Tone for stroke and (faint) fill. */
	tone?: Tone;
	/** Fill opacity (0 = none). Default 0.18. */
	fill?: number;
	/** Fill with a CSS colour instead of the tone. */
	fillColor?: string;
	/** Stroke tone (default: `tone`), or 'none'. */
	stroke?: Tone | 'none';
	sw?: number;
	dash?: string;
	opacity?: number;
	cap?: 'round' | 'butt';
}

const styleAttrs = (st: Style = {}) => {
	const t = st.tone ?? 'ink';
	const fill = st.fill ?? 0.18;
	return {
		fill: st.fillColor ?? (fill > 0 ? color(t) : 'none'),
		'fill-opacity': st.fillColor ? undefined : fill > 0 ? fill : undefined,
		stroke: st.stroke === 'none' ? 'none' : color(st.stroke ?? t),
		'stroke-width': st.stroke === 'none' ? undefined : (st.sw ?? 2),
		'stroke-dasharray': st.dash,
		'stroke-linecap': st.cap ?? 'round',
		'stroke-linejoin': 'round',
		opacity: st.opacity
	};
};

/** Parts of a drawing: visibility, highlight and drawing helpers in local units. */
export class Draw {
	readonly x: number;
	readonly y: number;
	readonly s: number;
	/** Shapes, in local units. */
	readonly body: SVGGElement;
	/** Text, in scene units. */
	readonly top: SVGGElement;
	private readonly showSet?: Set<string>;
	private readonly hideSet?: Set<string>;
	private readonly hiSet?: Set<string>;
	readonly hiTone: Tone;

	constructor(
		g: SVGGElement,
		readonly e: BaseProps
	) {
		this.x = e.x;
		this.y = e.y;
		this.s = e.s;
		this.showSet = asSet(e.show);
		this.hideSet = asSet(e.hide);
		const hi = asSet(e.highlight);
		this.hiSet = hi?.size ? hi : undefined;
		this.hiTone = e.highlightTone;
		this.body = svg('g', { transform: `translate(${e.x} ${e.y}) scale(${e.s})` });
		this.top = svg('g', {});
		g.append(this.body, this.top);
	}

	/** Scene position of a local point. */
	P(lx: number, ly: number): [number, number] {
		return [this.x + lx * this.s, this.y + ly * this.s];
	}

	visible(id: string) {
		return isVisible(this.e, id, this.showSet, this.hideSet);
	}

	hot(id: string) {
		return !!this.hiSet?.has(id);
	}

	/** True while some part is highlighted. */
	get highlighting() {
		return !!this.hiSet;
	}

	/**
	 * A named part's group, or null when it is hidden. Highlighted parts glow
	 * in the highlight tone; while anything is highlighted the others fade.
	 */
	part(id: string, parent: SVGElement = this.body): SVGGElement | null {
		if (!this.visible(id)) return null;
		const hot = this.hot(id);
		const g = svg('g', {
			'data-part': id,
			opacity: this.hiSet && !hot ? 0.3 : undefined,
			style: hot
				? `filter: drop-shadow(0 0 2.5px ${color(this.hiTone)}) drop-shadow(0 0 1px ${color(this.hiTone)})`
				: undefined
		});
		parent.append(g);
		return g;
	}

	group(parent: SVGElement = this.body, attrs: Record<string, string | number | undefined> = {}) {
		const g = svg('g', attrs);
		parent.append(g);
		return g;
	}

	path(p: SVGElement, d: string, st?: Style) {
		const el = svg('path', { d, ...styleAttrs(st) });
		p.append(el);
		return el;
	}

	circle(p: SVGElement, cx: number, cy: number, r: number, st?: Style) {
		const el = svg('circle', { cx, cy, r: Math.max(0, r), ...styleAttrs(st) });
		p.append(el);
		return el;
	}

	ellipse(p: SVGElement, cx: number, cy: number, rx: number, ry: number, st?: Style, rot = 0) {
		const el = svg('ellipse', {
			cx,
			cy,
			rx: Math.max(0, rx),
			ry: Math.max(0, ry),
			transform: rot ? `rotate(${rot} ${cx} ${cy})` : undefined,
			...styleAttrs(st)
		});
		p.append(el);
		return el;
	}

	rect(p: SVGElement, x: number, y: number, w: number, h: number, rx: number, st?: Style) {
		const el = svg('rect', {
			x,
			y,
			width: Math.max(0, w),
			height: Math.max(0, h),
			rx,
			...styleAttrs(st)
		});
		p.append(el);
		return el;
	}

	line(p: SVGElement, x1: number, y1: number, x2: number, y2: number, st?: Style) {
		const el = svg('line', { x1, y1, x2, y2, ...styleAttrs({ fill: 0, ...st }) });
		p.append(el);
		return el;
	}

	/**
	 * An arrow along a polyline (local points [x0, y0, x1, y1, …]); with
	 * `curve` the middle points are Bézier controls (3 points: quadratic,
	 * 4: cubic). The head sits at the last point.
	 */
	arrow(
		p: SVGElement,
		pts: number[],
		tone: Tone,
		o: { sw?: number; head?: number; dash?: string; curve?: boolean; both?: boolean } = {}
	) {
		const n = pts.length / 2;
		if (n < 2) return;
		const at = (i: number) => [pts[2 * i]!, pts[2 * i + 1]!] as const;
		let d = `M ${pts[0]} ${pts[1]}`;
		if (o.curve && n === 3) d += ` Q ${pts[2]} ${pts[3]} ${pts[4]} ${pts[5]}`;
		else if (o.curve && n === 4) d += ` C ${pts.slice(2).join(' ')}`;
		else for (let i = 1; i < n; i++) d += ` L ${at(i)[0]} ${at(i)[1]}`;
		const sw = o.sw ?? 3;
		const head = o.head ?? 4 + sw * 2.4;
		const [ex, ey] = at(n - 1);
		const [px, py] = at(n - 2);
		const ang = Math.atan2(ey - py, ex - px);
		// Stop the shaft short of the tip so the head stays sharp.
		const el = svg('path', {
			d,
			fill: 'none',
			stroke: color(tone),
			'stroke-width': sw,
			'stroke-linecap': 'round',
			'stroke-linejoin': 'round',
			'stroke-dasharray': o.dash
		});
		p.append(el);
		p.append(arrowHead(ex + Math.cos(ang) * 1, ey + Math.sin(ang) * 1, ang, head, color(tone)));
		if (o.both) {
			const [sx, sy] = at(0);
			const [qx, qy] = at(1);
			p.append(arrowHead(sx, sy, Math.atan2(sy - qy, sx - qx), head, color(tone)));
		}
	}

	/** Text at a local point, drawn in scene units on top. */
	text(
		lx: number,
		ly: number,
		content: string,
		o: { size?: number; strong?: boolean; tone?: Tone; anchor?: 'start' | 'middle' | 'end' } = {}
	) {
		const [sx, sy] = this.P(lx, ly);
		const el = label(sx, sy, content, {
			size: o.size ?? LABEL_SIZE,
			strong: o.strong,
			anchor: o.anchor,
			color: o.tone ? color(o.tone) : undefined
		});
		this.top.append(el);
		return el;
	}
}

export function isVisible(
	e: Pick<BaseProps, 'show' | 'hide'>,
	id: string,
	showSet = asSet(e.show),
	hideSet = asSet(e.hide)
) {
	if (hideSet?.has(id)) return false;
	return showSet ? showSet.has(id) : true;
}

const labelled = (e: BaseProps, id: string) =>
	e.labels === true || (Array.isArray(e.labels) && e.labels.includes(id));

/** Callouts that will actually be drawn (labels on, part visible), with names applied. */
export function activeCallouts(e: BaseProps, all: Callout[]): Callout[] {
	return all
		.filter((c) => labelled(e, c.id) && isVisible(e, c.id))
		.map((c) => ({ ...c, text: e.names?.[c.id] ?? c.text }));
}

/** Scene box of a callout's text. */
export function calloutBox(e: BaseProps, c: Callout): Box {
	const [x, y] = [e.x + c.at[0] * e.s, e.y + c.at[1] * e.s];
	const w = textWidth(c.text);
	const anchor = calloutAnchor(c);
	const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
	return { x0, y0: y - LABEL_SIZE * 0.6, x1: x0 + w, y1: y + LABEL_SIZE * 0.6 };
}

/** Text to the right of its target is left-aligned, and so on. */
const calloutAnchor = (c: Callout): 'start' | 'middle' | 'end' =>
	Math.abs(c.at[0] - c.to[0]) < 12 ? 'middle' : c.at[0] > c.to[0] ? 'start' : 'end';

function drawCallouts(d: Draw, list: Callout[]) {
	for (const c of list) {
		const hot = d.hot(c.id);
		const anchor = calloutAnchor(c);
		const [tx, ty] = d.P(c.to[0], c.to[1]);
		const [ax, ay] = d.P(c.at[0], c.at[1]);
		const gap = 4;
		// Leader from the text edge (or above/below centred text) to the part.
		const lx = anchor === 'start' ? ax - gap : anchor === 'end' ? ax + gap : ax;
		const ly = anchor === 'middle' ? ay + (ty > ay ? 1 : -1) * (LABEL_SIZE * 0.65) : ay;
		const g = svg('g', { 'data-callout': c.id });
		g.append(
			svg('line', {
				x1: lx,
				y1: ly,
				x2: tx,
				y2: ty,
				stroke: hot ? color(d.hiTone) : color('muted'),
				'stroke-width': hot ? 1.8 : 1.2
			}),
			svg('circle', { cx: tx, cy: ty, r: 2.4, fill: hot ? color(d.hiTone) : color('ink') }),
			label(ax, ay, c.text, {
				size: LABEL_SIZE,
				anchor,
				strong: hot,
				halo: true,
				color: hot ? color(d.hiTone) : undefined
			})
		);
		d.top.append(g);
	}
}

export interface BioSpec<E> {
	/** Shape extent in local units (labels excluded). */
	extent: (e: E) => Box;
	draw: (d: Draw, e: E) => void;
	/** Labelled parts (all of them; hidden or unlabelled ones are filtered out). */
	callouts?: (e: E) => Callout[];
	/** Local y of the caption's centre (default: just under the extent). */
	captionY?: (e: E) => number;
}

export interface BioDef<E extends Entity> {
	type: string;
	schema: z.ZodType<E>;
	renderer: Renderer;
	make: (o: Record<string, unknown>) => E;
	/** Scene bounding box including labels and caption. */
	box: (e: Entity) => Box | undefined;
	callouts: (e: E) => Callout[];
}

/** Bind a schema to its drawing. The renderer validates (filling defaults) on every frame. */
export function defineBio<S extends z.ZodObject>(
	schema: S,
	spec: BioSpec<z.output<S>>
): BioDef<z.output<S> & Entity> {
	type E = z.output<S> & Entity & BaseProps;
	const type = (schema.shape as { type: z.ZodLiteral<string> }).type.value;
	const callouts = (e: E) => (spec.callouts ? activeCallouts(e, spec.callouts(e)) : []);
	const captionY = (e: E) => spec.captionY?.(e) ?? spec.extent(e).y1 + 22 / e.s;
	const renderer: Renderer = {
		render(g, raw) {
			const r = schema.safeParse(raw);
			if (!r.success) {
				const p = raw as { x?: number; y?: number };
				g.append(
					label(p.x ?? 400, p.y ?? 225, `${type}: ${r.error.issues[0]?.message ?? 'bad props'}`, {
						size: 13,
						color: color('error')
					})
				);
				return;
			}
			const e = r.data as E;
			const d = new Draw(g, e);
			spec.draw(d, e);
			drawCallouts(d, callouts(e));
			if (e.label) d.text(0, captionY(e), e.label, { size: 16, strong: true });
		}
	};
	const box = (raw: Entity): Box | undefined => {
		const r = schema.safeParse(raw);
		if (!r.success) return;
		const e = r.data as E;
		const x = spec.extent(e);
		const b: Box = {
			x0: e.x + x.x0 * e.s,
			y0: e.y + x.y0 * e.s,
			x1: e.x + x.x1 * e.s,
			y1: e.y + x.y1 * e.s
		};
		const grow = (o: Box) => {
			b.x0 = Math.min(b.x0, o.x0);
			b.y0 = Math.min(b.y0, o.y0);
			b.x1 = Math.max(b.x1, o.x1);
			b.y1 = Math.max(b.y1, o.y1);
		};
		for (const c of callouts(e)) grow(calloutBox(e, c));
		if (e.label) {
			const cy = e.y + captionY(e) * e.s;
			const w = textWidth(e.label, 16);
			grow({ x0: e.x - w / 2, y0: cy - 10, x1: e.x + w / 2, y1: cy + 10 });
		}
		return b;
	};
	return {
		type,
		schema: schema as unknown as z.ZodType<z.output<S> & Entity>,
		renderer,
		// Placement props (tx, ty, turn, scale…, alpha) are not in the schema,
		// so parse would drop them: keep them on the entity, as other kits do.
		make: (o) => {
			const placed: Record<string, unknown> = {};
			for (const k of PLACEMENT_KEYS) if (k in o) placed[k] = o[k];
			return { ...schema.parse({ type, ...o }), ...placed } as z.output<S> & Entity;
		},
		box,
		callouts: (e) => callouts(e as E)
	};
}

/** Input props of a schema, minus `type`, all optional (for factory overrides). */
export type Opts<S extends z.ZodObject> = Partial<Omit<z.input<S>, 'type'>> & Placement;

/** The engine's placement props (move, turn, scale, flip, fade), kept by every factory. */
const PLACEMENT_KEYS = [
	'tx',
	'ty',
	'turn',
	'scale',
	'scaleX',
	'scaleY',
	'flipX',
	'flipY',
	'origin',
	'alpha'
] as const;

/** Clamp to [lo, hi]. */
export const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

/** A closed smooth blob through points (Catmull-Rom → Bézier), local units. */
export function blob(pts: number[], tension = 1): string {
	const n = pts.length / 2;
	const P = (i: number) => {
		const k = ((i % n) + n) % n;
		return [pts[2 * k]!, pts[2 * k + 1]!] as const;
	};
	let d = `M ${P(0)[0]} ${P(0)[1]}`;
	for (let i = 0; i < n; i++) {
		const [x0, y0] = P(i - 1);
		const [x1, y1] = P(i);
		const [x2, y2] = P(i + 1);
		const [x3, y3] = P(i + 2);
		const t = tension / 6;
		d += ` C ${x1 + (x2 - x0) * t} ${y1 + (y2 - y0) * t} ${x2 - (x3 - x1) * t} ${y2 - (y3 - y1) * t} ${x2} ${y2}`;
	}
	return `${d} Z`;
}

/** An open smooth curve through points (Catmull-Rom → Bézier), local units. */
export function smooth(pts: number[], tension = 1): string {
	const n = pts.length / 2;
	const P = (i: number) => {
		const k = Math.max(0, Math.min(n - 1, i));
		return [pts[2 * k]!, pts[2 * k + 1]!] as const;
	};
	let d = `M ${P(0)[0]} ${P(0)[1]}`;
	for (let i = 0; i < n - 1; i++) {
		const [x0, y0] = P(i - 1);
		const [x1, y1] = P(i);
		const [x2, y2] = P(i + 1);
		const [x3, y3] = P(i + 2);
		const t = tension / 6;
		d += ` C ${x1 + (x2 - x0) * t} ${y1 + (y2 - y0) * t} ${x2 - (x3 - x1) * t} ${y2 - (y3 - y1) * t} ${x2} ${y2}`;
	}
	return d;
}

/** Deterministic pseudo-random numbers in [0, 1) (layouts must not change between frames). */
export function rand(seed: number) {
	let s = seed >>> 0 || 1;
	return () => {
		s = (s * 1664525 + 1013904223) >>> 0;
		return s / 4294967296;
	};
}
