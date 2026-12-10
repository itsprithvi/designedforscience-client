import { defineRenderer, svg } from '@dfs/engine';
import { arrowHead, INK, label } from '../draw';

/** A compass rose at (x, y): a North arrow with N/E/S/W, optionally 000°/090°/180°/270°. */
export interface CompassRoseEntity {
	type: 'compassRose';
	x: number;
	y: number;
	r: number;
	bearings?: boolean;
	[k: string]: unknown;
}

export const compassRoseRenderer = defineRenderer<CompassRoseEntity>((g, e) => {
	const pts: [string, number, number, string][] = [
		['N', 0, -1, '000°'],
		['E', 1, 0, '090°'],
		['S', 0, 1, '180°'],
		['W', -1, 0, '270°']
	];
	for (const [name, dx, dy, b] of pts) {
		const x2 = e.x + dx * e.r;
		const y2 = e.y + dy * e.r;
		const north = name === 'N';
		g.append(
			svg('line', {
				x1: e.x,
				y1: e.y,
				x2,
				y2,
				stroke: north ? 'var(--tone-error)' : INK,
				'stroke-width': north ? 2.5 : 1.4
			})
		);
		if (north) g.append(arrowHead(x2, y2, -Math.PI / 2, 12, 'var(--tone-error)'));
		g.append(
			label(e.x + dx * (e.r + 14), e.y + dy * (e.r + 14), e.bearings ? `${name} ${b}` : name, {
				size: 13,
				strong: north,
				halo: true,
				w: 90
			})
		);
	}
});

export const compassRose = (
	x: number,
	y: number,
	o: Partial<CompassRoseEntity> = {}
): CompassRoseEntity => ({
	type: 'compassRose',
	x,
	y,
	r: 34,
	...o
});
