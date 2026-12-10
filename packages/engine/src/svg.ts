import type { Tone } from './types';

export const SVG_NS = 'http://www.w3.org/2000/svg';

type Attrs = Record<string, string | number | undefined | null>;

/** Create an SVG element with attributes (undefined/null attributes are skipped). */
export function svg<K extends keyof SVGElementTagNameMap>(
	tag: K,
	attrs: Attrs = {},
	children: (SVGElement | string)[] = []
): SVGElementTagNameMap[K] {
	const el = document.createElementNS(SVG_NS, tag);
	for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, String(v));
	for (const c of children) el.append(typeof c === 'string' ? document.createTextNode(c) : c);
	return el;
}

/** CSS colour for a semantic tone. */
export const tone = (name: Tone | undefined, fallback: Tone = 'ink') =>
	`var(--tone-${name ?? fallback})`;
