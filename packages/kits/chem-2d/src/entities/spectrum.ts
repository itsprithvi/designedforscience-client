import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';
import { uid } from '../uid';

/** Approximate colour of light of this wavelength (nm), as an RGB string. */
export function wavelengthColor(nm: number): string {
	let r = 0;
	let g = 0;
	let b = 0;
	if (nm >= 380 && nm < 440) [r, g, b] = [-(nm - 440) / 60, 0, 1];
	else if (nm < 490) [r, g, b] = [0, (nm - 440) / 50, 1];
	else if (nm < 510) [r, g, b] = [0, 1, -(nm - 510) / 20];
	else if (nm < 580) [r, g, b] = [(nm - 510) / 70, 1, 0];
	else if (nm < 645) [r, g, b] = [1, -(nm - 645) / 65, 0];
	else if (nm <= 780) [r, g, b] = [1, 0, 0];
	const fade =
		nm < 420 ? 0.3 + (0.7 * (nm - 380)) / 40 : nm > 700 ? 0.3 + (0.7 * (780 - nm)) / 80 : 1;
	const c = (v: number) => Math.round(255 * Math.pow(Math.max(0, v) * Math.max(0, fade), 0.8));
	return `rgb(${c(r)}, ${c(g)}, ${c(b)})`;
}

/**
 * A strip of visible light from `min` to `max` nm. `emission` shows bright
 * lines on black (a gas glowing), `absorption` dark lines on a rainbow,
 * `continuous` the full rainbow.
 */
export interface SpectrumEntity {
	type: 'spectrum';
	x: number;
	y: number;
	w: number;
	h: number;
	min: number;
	max: number;
	mode: 'emission' | 'absorption' | 'continuous';
	/** Line wavelengths in nm. */
	lines?: number[];
	/** Labels under each line ('' for none). */
	lineLabels?: string[];
	/** Scale numbers under the strip every `tick` nm (0 for none). */
	tick?: number;
	/** Fade lines in 0–1 (tweens). */
	reveal?: number;
	labelTone?: Tone;
	label?: string;
	[k: string]: unknown;
}

export const spectrumRenderer = defineRenderer<SpectrumEntity>((g, e) => {
	const X = (nm: number) => e.x + ((nm - e.min) / (e.max - e.min)) * e.w;
	const id = uid('spectrum');
	if (e.mode !== 'emission') {
		const defs = svg('defs', {});
		const grad = svg('linearGradient', { id, x1: '0', x2: '1', y1: '0', y2: '0' });
		for (let i = 0; i <= 20; i++) {
			const nm = e.min + ((e.max - e.min) * i) / 20;
			grad.append(svg('stop', { offset: `${i * 5}%`, 'stop-color': wavelengthColor(nm) }));
		}
		defs.append(grad);
		g.append(defs);
	}
	g.append(
		svg('rect', {
			x: e.x,
			y: e.y,
			width: e.w,
			height: e.h,
			fill: e.mode === 'emission' ? '#0b0d12' : `url(#${id})`,
			stroke: color('ink'),
			'stroke-width': 1.5
		})
	);
	const reveal = Math.max(0, Math.min(1, e.reveal ?? 1));
	(e.lines ?? []).forEach((nm, i) => {
		const x = X(nm);
		g.append(
			svg('line', {
				x1: x,
				y1: e.y + 1,
				x2: x,
				y2: e.y + e.h - 1,
				stroke: e.mode === 'emission' ? wavelengthColor(nm) : '#0b0d12',
				'stroke-width': e.mode === 'emission' ? 4 : 3,
				opacity: reveal
			})
		);
		const t = e.lineLabels?.[i];
		if (t)
			g.append(
				label(x, e.y - 14, t, {
					size: 14,
					strong: true,
					color: e.labelTone ? color(e.labelTone) : undefined
				})
			);
	});
	const tick = e.tick ?? 0;
	if (tick > 0)
		for (let nm = Math.ceil(e.min / tick) * tick; nm <= e.max; nm += tick) {
			g.append(
				svg('line', {
					x1: X(nm),
					y1: e.y + e.h,
					x2: X(nm),
					y2: e.y + e.h + 6,
					stroke: color('ink'),
					'stroke-width': 1.3
				})
			);
			g.append(label(X(nm), e.y + e.h + 18, String(nm), { size: 13, color: color('muted') }));
		}
	if (e.label)
		g.append(
			label(e.x + e.w / 2, e.y + e.h + (tick > 0 ? 42 : 22), e.label, { size: 16, strong: true })
		);
});

export const spectrum = (
	x: number,
	y: number,
	w: number,
	h: number,
	o: Partial<SpectrumEntity> = {}
): SpectrumEntity => ({
	type: 'spectrum',
	x,
	y,
	w,
	h,
	min: 400,
	max: 700,
	mode: 'continuous',
	...o
});

/** Universal-indicator colour for a pH from 0 to 14. */
export function phColor(ph: number): string {
	const stops: [number, string][] = [
		[0, '#d7263d'],
		[3, '#f46036'],
		[5, '#f7b32b'],
		[7, '#3fa34d'],
		[9, '#2e86ab'],
		[11, '#3d348b'],
		[14, '#5c2a7a']
	];
	const p = Math.max(0, Math.min(14, ph));
	for (let i = 1; i < stops.length; i++) {
		const [p1, c1] = stops[i]!;
		const [p0, c0] = stops[i - 1]!;
		if (p <= p1) {
			const t = (p - p0) / (p1 - p0);
			const h = (c: string, k: number) => parseInt(c.slice(1 + 2 * k, 3 + 2 * k), 16);
			const m = (k: number) => Math.round(h(c0, k) + (h(c1, k) - h(c0, k)) * t);
			return `rgb(${m(0)}, ${m(1)}, ${m(2)})`;
		}
	}
	return stops.at(-1)![1];
}

/** The pH scale 0–14 in universal-indicator colours, with an optional pointer and markers. */
export interface PhScaleEntity {
	type: 'phScale';
	x: number;
	y: number;
	w: number;
	h: number;
	/** Pointer at this pH (tweens). Omit for none. */
	value?: number;
	valueLabel?: string;
	/** Things placed on the scale: pH values and their names. */
	items?: number[];
	itemLabels?: string[];
	/** Three captions under the strip, e.g. ['acid', 'neutral', 'alkali']. */
	captions?: string[];
	[k: string]: unknown;
}

export const phScaleRenderer = defineRenderer<PhScaleEntity>((g, e) => {
	const cw = e.w / 15;
	const ink = color('ink');
	for (let p = 0; p <= 14; p++) {
		g.append(
			svg('rect', {
				x: e.x + p * cw,
				y: e.y,
				width: cw,
				height: e.h,
				fill: phColor(p),
				stroke: ink,
				'stroke-width': 1
			})
		);
		g.append(
			label(e.x + p * cw + cw / 2, e.y + e.h / 2, String(p), {
				size: 14,
				strong: true,
				color: '#ffffff'
			})
		);
	}
	const X = (ph: number) => e.x + (ph + 0.5) * cw;
	(e.items ?? []).forEach((ph, i) => {
		const t = e.itemLabels?.[i] ?? '';
		const up = i % 2 === 0;
		const y0 = up ? e.y - 4 : e.y + e.h + 4;
		const y1 = up ? e.y - 22 : e.y + e.h + 22;
		g.append(
			svg('line', { x1: X(ph), y1: y0, x2: X(ph), y2: y1, stroke: ink, 'stroke-width': 1.5 })
		);
		g.append(label(X(ph), up ? y1 - 11 : y1 + 11, t, { size: 14, strong: true }));
	});
	if (e.value !== undefined) {
		const x = X(e.value);
		g.append(
			svg('path', {
				d: `M ${x} ${e.y - 4} L ${x - 10} ${e.y - 20} L ${x + 10} ${e.y - 20} Z`,
				fill: ink
			})
		);
		if (e.valueLabel) g.append(label(x, e.y - 34, e.valueLabel, { size: 16, strong: true }));
	}
	if (e.captions?.length) {
		const cy = e.y + e.h + (e.items?.length ? 64 : 20);
		g.append(
			label(X(2), cy, e.captions[0] ?? '', { size: 15, color: color('error'), strong: true })
		);
		g.append(
			label(X(7), cy, e.captions[1] ?? '', { size: 15, color: color('result'), strong: true })
		);
		g.append(
			label(X(12), cy, e.captions[2] ?? '', { size: 15, color: color('blue'), strong: true })
		);
	}
});

export const phScale = (
	x: number,
	y: number,
	w: number,
	o: Partial<PhScaleEntity> = {}
): PhScaleEntity => ({ type: 'phScale', x, y, w, h: 40, ...o });
