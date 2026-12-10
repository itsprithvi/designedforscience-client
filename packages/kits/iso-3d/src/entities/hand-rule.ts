import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { arrowHead, color, label } from '@dfs/kit-math-2d';

/**
 * Right-hand rule icon (flat 2D, centred at scene point x, y): a fist with a
 * curled arrow from `from` to `to` and a thumb arrow showing the result.
 * Fingers curl round the front from left to right → thumb up. `flip` curls
 * them right to left → thumb down (use it for b × a with from 'b', to 'a').
 */
export interface HandRuleEntity {
	type: 'handRule';
	x: number;
	y: number;
	/** Overall size in scene units (default 80). */
	size: number;
	flip?: boolean;
	from?: string;
	to?: string;
	/** Thumb label (default "from × to"). */
	label?: string;
	/** Thumb arrow tone (default result). */
	tone?: Tone;
	[k: string]: unknown;
}

export const handRuleRenderer = defineRenderer<HandRuleEntity>((g, e) => {
	const { x, y } = e;
	const s = e.size;
	const ink = 'var(--ink)';
	const tc = color(e.tone, 'result');
	const down = !!e.flip;
	// Fist.
	g.append(
		svg('rect', {
			x: x - 0.3 * s,
			y: y - 0.2 * s,
			width: 0.6 * s,
			height: 0.4 * s,
			rx: 0.13 * s,
			fill: 'var(--tone-given)',
			'fill-opacity': 0.45,
			stroke: ink,
			'stroke-width': 1.8
		})
	);
	// Knuckles: three short creases between the fingers.
	for (const k of [-1, 0, 1])
		g.append(
			svg('line', {
				x1: x + k * 0.1 * s + 0.05 * s,
				y1: y + 0.04 * s,
				x2: x + k * 0.1 * s + 0.05 * s,
				y2: y + 0.17 * s,
				stroke: ink,
				'stroke-width': 1.2,
				opacity: 0.6
			})
		);
	// Thumb.
	const y0 = down ? y + 0.2 * s : y - 0.2 * s;
	const y1 = down ? y + 0.9 * s : y - 0.9 * s;
	const head = 0.2 * s;
	g.append(
		svg('line', {
			x1: x,
			y1: y0,
			x2: x,
			y2: down ? y1 - head * 0.6 : y1 + head * 0.6,
			stroke: tc,
			'stroke-width': 0.11 * s,
			'stroke-linecap': 'round'
		}),
		arrowHead(x, y1, down ? Math.PI / 2 : -Math.PI / 2, head, tc)
	);
	// Curl: round the front of the fist (the lower half of an ellipse).
	const rx = 0.55 * s;
	const ry = 0.22 * s;
	const P = (t: number) => [x + rx * Math.cos(t), y + ry * Math.sin(t)] as const;
	const [ta, tb] = down ? [-0.3, Math.PI + 0.3] : [Math.PI + 0.3, -0.3];
	const [sx, sy] = P(ta);
	const [ex, ey] = P(tb);
	g.append(
		svg('path', {
			d: `M ${sx} ${sy} A ${rx} ${ry} 0 1 ${down ? 1 : 0} ${ex} ${ey}`,
			fill: 'none',
			stroke: ink,
			'stroke-width': 2.2
		})
	);
	// Tangent at the end of the curl, in the direction of travel.
	const dir = down ? 1 : -1;
	const tx = -Math.sin(tb) * rx * dir;
	const ty = Math.cos(tb) * ry * dir;
	g.append(arrowHead(ex, ey, Math.atan2(ty, tx), 11, ink));
	const from = e.from ?? 'a';
	const to = e.to ?? 'b';
	const side = (px: number) => (px < x ? -1 : 1);
	g.append(
		label(sx + side(sx) * 12, sy + 4, from, {
			size: 16,
			strong: true,
			anchor: side(sx) < 0 ? 'end' : 'start'
		}),
		label(ex + side(ex) * 12, ey - 4, to, {
			size: 16,
			strong: true,
			anchor: side(ex) < 0 ? 'end' : 'start'
		}),
		label(x, down ? y1 + 18 : y1 - 18, e.label ?? `${from} × ${to}`, {
			size: 16,
			strong: true,
			color: tc,
			halo: true
		})
	);
});

export const handRule = (
	x: number,
	y: number,
	o: Partial<HandRuleEntity> = {}
): HandRuleEntity => ({
	type: 'handRule',
	x,
	y,
	size: 80,
	...o
});
