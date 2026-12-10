import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '../draw';

/** A container drawn around counters: ring, jar, plate, box, tray or bracket. */
export interface GroupEntity {
	type: 'group';
	/** Centre. */
	x: number;
	y: number;
	w: number;
	h: number;
	style?: 'ring' | 'jar' | 'plate' | 'box' | 'tray';
	tone?: Tone;
	label?: string;
	labelPos?: 'top' | 'bottom';
	dashed?: boolean;
	/** Tinted background. */
	filled?: boolean;
	[k: string]: unknown;
}

export const groupRenderer = defineRenderer<GroupEntity>((g, e) => {
	const stroke = color(e.tone, 'muted');
	const x = e.x - e.w / 2;
	const y = e.y - e.h / 2;
	const common = {
		fill: e.filled ? stroke : 'none',
		'fill-opacity': e.filled ? 0.12 : undefined,
		stroke,
		'stroke-width': 2,
		'stroke-dasharray': e.dashed ? '6 5' : undefined
	};
	switch (e.style ?? 'ring') {
		case 'plate':
			g.append(svg('ellipse', { cx: e.x, cy: e.y, rx: e.w / 2, ry: e.h / 2, ...common }));
			break;
		case 'box':
			g.append(svg('rect', { x, y, width: e.w, height: e.h, rx: 6, ...common }));
			break;
		case 'tray':
			g.append(
				svg('rect', { x, y, width: e.w, height: e.h, rx: 12, ...common, 'stroke-width': 3 })
			);
			break;
		case 'jar':
			g.append(
				svg('path', {
					d: `M ${x + 8} ${y} L ${x + 8} ${y + 10} Q ${x} ${y + 18} ${x} ${y + 30} L ${x} ${y + e.h - 10} Q ${x} ${y + e.h} ${x + 10} ${y + e.h} L ${x + e.w - 10} ${y + e.h} Q ${x + e.w} ${y + e.h} ${x + e.w} ${y + e.h - 10} L ${x + e.w} ${y + 30} Q ${x + e.w} ${y + 18} ${x + e.w - 8} ${y + 10} L ${x + e.w - 8} ${y}`,
					...common
				})
			);
			break;
		default:
			g.append(
				svg('rect', { x, y, width: e.w, height: e.h, rx: Math.min(e.w, e.h) / 2, ...common })
			);
	}
	if (e.label) {
		const ly = e.labelPos === 'bottom' ? y + e.h + 16 : y - 16;
		g.append(label(e.x, ly, e.label, { size: 15, strong: true, color: stroke }));
	}
});

export const group = (
	x: number,
	y: number,
	w: number,
	h: number,
	o: Partial<GroupEntity> = {}
): GroupEntity => ({ type: 'group', x, y, w, h, ...o });
