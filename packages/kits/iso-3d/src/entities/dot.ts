import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, label } from '@dfs/kit-math-2d';
import { isoXYZ, type IsoFrame, type V3 } from '../iso';
import { guides } from './shade';

/**
 * A 3D point `at` (isoXYZ frame: x lower-left, y lower-right, z up).
 * `drop` adds a dashed line to its floor shadow; `legs` also runs dashed
 * lines from the shadow to the x and y axes, so all three coordinates read off.
 */
export interface IsoDotEntity extends IsoFrame {
	type: 'isoDot';
	at: V3;
	r: number;
	tone?: Tone;
	label?: string;
	labelPos?: 'above' | 'below' | 'left' | 'right';
	nudge?: [number, number];
	/** Dim the dot (e.g. a point behind the start, below the floor). */
	faded?: boolean;
	drop?: boolean;
	legs?: boolean;
	[k: string]: unknown;
}

export const isoDotRenderer = defineRenderer<IsoDotEntity>((g, e) => {
	const c = color(e.tone, 'given');
	g.append(...guides(e, e.at, color(e.tone, 'ink'), { drop: e.drop, legs: e.legs }));
	const [x, y] = isoXYZ(e, e.at);
	g.append(
		svg('circle', {
			cx: x,
			cy: y,
			r: e.r,
			fill: c,
			stroke: 'var(--ink)',
			'stroke-width': 2,
			opacity: e.faded ? 0.45 : undefined
		})
	);
	if (e.label) {
		const gap = e.r + 14;
		const pos = e.labelPos ?? 'above';
		const [dx, dy, anchor] = {
			above: [0, -gap - 2, 'middle'],
			below: [0, gap + 2, 'middle'],
			left: [-gap + 4, 0, 'end'],
			right: [gap - 4, 0, 'start']
		}[pos] as [number, number, 'start' | 'middle' | 'end'];
		const [nx, ny] = e.nudge ?? [0, 0];
		g.append(
			label(x + dx + nx, y + dy + ny, e.label, { size: 16, strong: true, anchor, halo: true })
		);
	}
});

export const isoDot = (f: IsoFrame, at: V3, o: Partial<IsoDotEntity> = {}): IsoDotEntity => ({
	type: 'isoDot',
	...f,
	at,
	r: 7,
	...o
});
