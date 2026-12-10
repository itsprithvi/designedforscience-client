import { defineRenderer, svg, type Tone } from '@dfs/engine';
import { color, INK, label, PAPER } from '../draw';

export interface TreeNode {
	id: string;
	x: number;
	y: number;
	label: string;
	tone?: Tone;
	/** Circle the node (e.g. a prime leaf). */
	circled?: boolean;
	/** Draw the node dimmed. */
	faded?: boolean;
}

/** Nodes joined by lines: factor trees, expression trees, probability trees. */
export interface TreeEntity {
	type: 'tree';
	nodes: TreeNode[];
	/** [parent id, child id, optional edge label]. */
	edges: [string, string, string?][];
	r: number;
	[k: string]: unknown;
}

export const treeRenderer = defineRenderer<TreeEntity>((g, e) => {
	const byId = new Map(e.nodes.map((n) => [n.id, n]));
	for (const [a, b, text] of e.edges) {
		const p = byId.get(a);
		const q = byId.get(b);
		if (!p || !q) continue;
		g.append(
			svg('line', {
				x1: p.x,
				y1: p.y,
				x2: q.x,
				y2: q.y,
				stroke: 'var(--muted)',
				'stroke-width': 2,
				opacity: q.faded ? 0.35 : 1
			})
		);
		if (text)
			g.append(
				label((p.x + q.x) / 2 + (q.x < p.x ? -16 : 16), (p.y + q.y) / 2, text, {
					size: 14,
					color: 'var(--muted)'
				})
			);
	}
	for (const n of e.nodes) {
		const op = n.faded ? 0.35 : 1;
		const shape = n.circled
			? svg('circle', {
					cx: n.x,
					cy: n.y,
					r: e.r,
					fill: color(n.tone, 'result'),
					'fill-opacity': 0.25,
					stroke: color(n.tone, 'result'),
					'stroke-width': 2.5,
					opacity: op
				})
			: svg('rect', {
					x: n.x - e.r * 1.3,
					y: n.y - e.r * 0.85,
					width: e.r * 2.6,
					height: e.r * 1.7,
					rx: 8,
					fill: n.tone ? color(n.tone) : PAPER,
					'fill-opacity': n.tone ? 0.3 : 1,
					stroke: INK,
					'stroke-width': 1.6,
					opacity: op
				});
		g.append(shape);
		const t = label(n.x, n.y, n.label, { size: 18, strong: true, w: e.r * 3 });
		t.setAttribute('opacity', String(op));
		g.append(t);
	}
});

export const tree = (
	nodes: TreeNode[],
	edges: TreeEntity['edges'],
	o: Partial<TreeEntity> = {}
): TreeEntity => ({
	type: 'tree',
	nodes,
	edges,
	r: 22,
	...o
});
