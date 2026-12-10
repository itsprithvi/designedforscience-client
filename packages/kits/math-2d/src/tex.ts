import katex from 'katex';
// Chemistry notation: \ce{H2O}, \ce{2H2 + O2 -> 2H2O}, \pu{24 dm3 mol-1}.
import 'katex/contrib/mhchem';
import { SVG_NS, svg } from '@dfs/engine';

/*
 * Math typesetting with KaTeX.
 * In any lesson string, `$…$` is math and `\$` is a literal dollar sign.
 * Pandoc's rule decides what counts as math, so "$5 and $10" stays money:
 * an opening `$` must be followed by a non-space, and a closing `$` must
 * follow a non-space and not be followed by a digit.
 */

const cache = new Map<string, string>();

/** HTML for one TeX expression (cached: renderers run every animation frame). */
export function tex(src: string, display = false): string {
	const key = (display ? 'D:' : 'I:') + src;
	let html = cache.get(key);
	if (html === undefined) {
		// HTML for the eye plus hidden MathML, so screen readers can read the math.
		html = katex.renderToString(src, {
			displayMode: display,
			throwOnError: false,
			output: 'htmlAndMathml'
		});
		cache.set(key, html);
	}
	return html;
}

/**
 * Replace `$…$` spans in (trusted) HTML with typeset math.
 * `displayStyle` draws fractions full size (used for labels on the stage).
 */
export function richText(s: string, displayStyle = false): string {
	if (!s.includes('$')) return s;
	let out = '';
	let i = 0;
	while (i < s.length) {
		const ch = s[i]!;
		if (ch === '\\' && s[i + 1] === '$') {
			out += '$';
			i += 2;
			continue;
		}
		if (ch === '$' && s[i + 1] && !/\s/.test(s[i + 1]!)) {
			let j = i + 1;
			while (j < s.length) {
				if (s[j] === '\\') {
					j += 2;
					continue;
				}
				if (s[j] === '$' && !/\s/.test(s[j - 1]!) && !/\d/.test(s[j + 1] ?? '')) break;
				j++;
			}
			if (j < s.length) {
				out += tex((displayStyle ? '\\displaystyle ' : '') + s.slice(i + 1, j));
				i = j + 1;
				continue;
			}
		}
		out += ch;
		i++;
	}
	return out;
}

export interface MathLabelOptions {
	/** Box size in scene units; content is centred inside it. */
	w?: number;
	h?: number;
	anchor?: 'start' | 'middle' | 'end';
	size?: number;
	color?: string;
	weight?: number;
	className?: string;
}

/**
 * A text label that may contain `$…$` math, placed in the SVG scene via
 * <foreignObject>. (x, y) is the anchor point on the text's middle line.
 */
export function mathLabel(x: number, y: number, content: string, o: MathLabelOptions = {}) {
	const w = o.w ?? 320;
	const h = o.h ?? 70;
	const anchor = o.anchor ?? 'middle';
	const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
	const fo = svg('foreignObject', { x: left, y: y - h / 2, width: w, height: h });
	const div = document.createElementNS('http://www.w3.org/1999/xhtml', 'div');
	div.className = `dfm-fo dfm-fo--${anchor}${o.className ? ' ' + o.className : ''}`;
	div.style.fontSize = `${o.size ?? 18}px`;
	if (o.color) div.style.color = o.color;
	if (o.weight) div.style.fontWeight = String(o.weight);
	// One inline wrapper: inside a flex box, spaces between math and words would collapse.
	div.innerHTML = `<span>${richText(content, true)}</span>`;
	fo.append(div);
	return fo;
}

export { SVG_NS };

/** Plain-text version of a string with `$…$` math, for <title>, aria-labels and search. */
export function plainText(s: string): string {
	return (
		s
			// Strip real HTML tags first, so a math "<" is never mistaken for one.
			.replace(/<\/?[a-zA-Z][^>]*>/g, '')
			.replace(/\\\$/g, '$')
			.replace(/\$([^$]+)\$/g, (_, t: string) =>
				t
					.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
					.replace(/\\sqrt\{([^{}]*)\}/g, '√$1')
					.replace(/\\times/g, '×')
					.replace(/\\div/g, '÷')
					.replace(/\\cdot/g, '·')
					.replace(/\\le(q)?/g, '≤')
					.replace(/\\ge(q)?/g, '≥')
					.replace(/\\ne(q)?/g, '≠')
					.replace(/\\pi/g, 'π')
					.replace(/\\theta/g, 'θ')
					.replace(/\\dots|\\ldots|\\cdots/g, '…')
					.replace(/\^\{([^{}]*)\}/g, '^$1')
					.replace(/\\[a-zA-Z]+/g, '')
					.replace(/[{}]/g, '')
					.replace(/\s+/g, ' ')
					.trim()
			)
	);
}
