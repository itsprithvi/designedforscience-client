import type { Entity } from '@dfs/engine';
import { leaf, plant } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 03, roots-stems-leaves.
 * Facts (NCERT Class 11 "Morphology of Flowering Plants"; Raven): carrot =
 * taproot swollen with food; sweet potato = swollen root (root tuber);
 * potato = stem tuber, its "eyes" are buds at nodes; ginger = rhizome
 * (underground stem with nodes and scale leaves); onion = bulb, fleshy leaf
 * bases on a short disc-shaped stem. Dicots mostly have a taproot, monocots
 * fibrous roots.
 *
 * The vegetables are drawn from generic shapes (no bio-kit entity for them).
 */

type Entities = Record<string, Entity>;
type Veg = 'carrot' | 'sweet' | 'potato' | 'ginger' | 'onion';

/** Points of an ellipse, optionally turned by `rot` degrees. */
function ell(cx: number, cy: number, rx: number, ry: number, n = 24, rot = 0): number[] {
	const out: number[] = [];
	const r = (rot * Math.PI) / 180;
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const x = Math.cos(a) * rx;
		const y = Math.sin(a) * ry;
		out.push(
			Math.round(cx + x * Math.cos(r) - y * Math.sin(r)),
			Math.round(cy + x * Math.sin(r) + y * Math.cos(r))
		);
	}
	return out;
}

/** A pointed leaf blade from (x0, y0) to (x1, y1), `w` at its widest. */
function blade(x0: number, y0: number, x1: number, y1: number, w: number): number[] {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	const nx = -dy / len;
	const ny = dx / len;
	const side: number[][] = [];
	const n = 8;
	for (let i = 0; i <= n; i++) {
		const t = i / n;
		const h = w * Math.sin(Math.PI * t) * (1 - 0.3 * t);
		side.push([x0 + dx * t, y0 + dy * t, h]);
	}
	const pts: number[] = [];
	for (const [x, y, h] of side) pts.push(Math.round(x! + nx * h!), Math.round(y! + ny * h!));
	for (const [x, y, h] of [...side].reverse())
		pts.push(Math.round(x! - nx * h!), Math.round(y! - ny * h!));
	return pts;
}

/** One vegetable drawn at (x, y); every piece keeps its id so it can slide. */
function veg(kind: Veg, x: number, y: number): Entities {
	const k = kind;
	switch (kind) {
		case 'carrot':
			return {
				[`${k}Body`]: polygon(
					[x - 22, y - 42, x + 22, y - 42, x + 14, y, x + 2, y + 58, x - 2, y + 58, x - 14, y],
					{ tone: 'accent', fill: 0.55, width: 2 }
				),
				[`${k}Tail`]: segment(x, y + 58, x, y + 72, { tone: 'muted', width: 1.5 }),
				[`${k}Ring1`]: segment(x - 18, y - 20, x - 8, y - 18, { tone: 'muted', width: 1.5 }),
				[`${k}Ring2`]: segment(x + 6, y + 10, x + 12, y + 12, { tone: 'muted', width: 1.5 }),
				[`${k}Leaf1`]: segment(x - 4, y - 42, x - 18, y - 80, { tone: 'result', width: 3 }),
				[`${k}Leaf2`]: segment(x, y - 42, x, y - 86, { tone: 'result', width: 3 }),
				[`${k}Leaf3`]: segment(x + 4, y - 42, x + 18, y - 80, { tone: 'result', width: 3 })
			};
		case 'sweet': {
			const pts: number[] = [];
			const n = 12;
			for (let i = 0; i <= n; i++) {
				const t = i / n;
				pts.push(Math.round(x - 52 + 104 * t), Math.round(y - 28 * Math.sin(Math.PI * t) ** 0.7));
			}
			for (let i = n - 1; i > 0; i--) {
				const t = i / n;
				pts.push(Math.round(x - 52 + 104 * t), Math.round(y + 26 * Math.sin(Math.PI * t) ** 0.7));
			}
			return {
				[`${k}Body`]: polygon(pts, { tone: 'error', fill: 0.35, width: 2 }),
				[`${k}Tail`]: segment(x + 52, y, x + 64, y + 6, { tone: 'muted', width: 1.5 }),
				[`${k}Tail2`]: segment(x - 52, y, x - 62, y - 6, { tone: 'muted', width: 1.5 })
			};
		}
		case 'potato':
			return {
				[`${k}Body`]: polygon(ell(x, y, 48, 36), { tone: 'given', fill: 0.3, width: 2 }),
				[`${k}Eye1`]: circle(x - 20, y - 12, 4, { tone: 'accent', filled: true }),
				[`${k}Eye2`]: circle(x + 18, y - 6, 4, { tone: 'accent', filled: true }),
				[`${k}Eye3`]: circle(x - 2, y + 16, 4, { tone: 'accent', filled: true })
			};
		case 'ginger':
			return {
				[`${k}Body`]: polygon(ell(x - 20, y + 8, 34, 20), { tone: 'given', fill: 0.55, width: 2 }),
				[`${k}Lobe`]: polygon(ell(x + 18, y - 6, 28, 17, 24, -25), {
					tone: 'given',
					fill: 0.55,
					width: 2
				}),
				[`${k}Tip`]: polygon(ell(x + 40, y - 28, 13, 11), { tone: 'given', fill: 0.55, width: 2 }),
				[`${k}Node1`]: segment(x - 28, y - 10, x - 24, y + 26, { tone: 'ink', width: 1.2 }),
				[`${k}Node2`]: segment(x + 10, y - 21, x + 22, y + 9, { tone: 'ink', width: 1.2 })
			};
		case 'onion':
			return {
				[`${k}Body`]: polygon(
					[
						x,
						y - 60,
						x + 20,
						y - 35,
						x + 38,
						y - 5,
						x + 36,
						y + 22,
						x + 20,
						y + 38,
						x,
						y + 42,
						x - 20,
						y + 38,
						x - 36,
						y + 22,
						x - 38,
						y - 5,
						x - 20,
						y - 35
					],
					{ tone: 'unknown', fill: 0.3, width: 2 }
				),
				[`${k}Root1`]: segment(x - 8, y + 42, x - 14, y + 60, { tone: 'muted', width: 1.5 }),
				[`${k}Root2`]: segment(x, y + 42, x, y + 62, { tone: 'muted', width: 1.5 }),
				[`${k}Root3`]: segment(x + 8, y + 42, x + 14, y + 60, { tone: 'muted', width: 1.5 })
			};
	}
}

const VEG_NAMES: Record<Veg, string> = {
	carrot: 'carrot',
	sweet: 'sweet potato',
	potato: 'potato',
	ginger: 'ginger',
	onion: 'onion'
};

// ── Step 1: five vegetables ─────────────────────────────────────────────────
const ORDER: Veg[] = ['carrot', 'potato', 'onion', 'sweet', 'ginger'];

function fiveVeg(): Entities {
	const out: Entities = {
		ask: text(400, 60, 'Root, stem or leaf?', { size: 24 })
	};
	ORDER.forEach((v, i) => {
		const x = 100 + 150 * i;
		Object.assign(out, veg(v, x, 210));
		out[`${v}Name`] = text(x, 305, VEG_NAMES[v], { size: 17 });
		out[`${v}Q`] = text(x, 350, '?', { size: 34, tone: 'unknown' });
	});
	return out;
}

// ── Step 2: the body plan ───────────────────────────────────────────────────
function bodyPlan(): Entities {
	return {
		p: plant(420, 228, 'dicot', { labels: ['flower', 'leaves', 'stem', 'roots'] }),
		shoot: segment(190, 46, 190, 290, { tone: 'result', width: 3 }),
		shootT: text(175, 150, 'shoot system', { size: 17, anchor: 'end', tone: 'result' }),
		shootT2: text(175, 176, 'above ground', { size: 15, anchor: 'end', bold: false }),
		root: segment(190, 306, 190, 420, { tone: 'muted', width: 3 }),
		rootT: text(175, 350, 'root system', { size: 17, anchor: 'end', tone: 'muted' }),
		rootT2: text(175, 376, 'usually below', { size: 15, anchor: 'end', bold: false })
	};
}

// ── Step 3: two kinds of root system ────────────────────────────────────────
function roots(kind: 'dicot' | 'monocot') {
	const tap = kind === 'dicot';
	return {
		scene: {
			entities: {
				p: plant(270, 228, kind, {
					labels: ['roots', 'rootHairs'],
					highlight: ['roots', 'rootHairs']
				}),
				info: panel(
					548,
					120,
					232,
					tap
						? ['One main root', 'Side roots branch off', 'Mustard, carrot, neem', 'Most dicots']
						: [
								'Many thin roots',
								'All about the same size',
								'Wheat, paddy, grass',
								'Most monocots'
							],
					{ title: tap ? 'Taproot' : 'Fibrous roots', size: 16 }
				)
			}
		}
	};
}

// ── Step 4: a stem's nodes and buds ─────────────────────────────────────────
function stemParts(): Entities {
	return {
		stem: segment(300, 420, 300, 70, { tone: 'result', width: 8 }),
		tip: polygon([300, 48, 309, 66, 300, 74, 291, 66], { tone: 'result', fill: 0.6, width: 2 }),
		// Node 1 (y 340): leaf to the left, bud in its axil.
		pet1: segment(300, 340, 262, 322, { tone: 'result', width: 3 }),
		leaf1: polygon(blade(262, 322, 150, 286, 22), { tone: 'result', fill: 0.3, width: 2 }),
		bud1: circle(289, 326, 5, { tone: 'result', filled: true }),
		// Node 2 (y 240): leaf to the right.
		pet2: segment(300, 240, 338, 222, { tone: 'result', width: 3 }),
		leaf2: polygon(blade(338, 222, 450, 186, 22), { tone: 'result', fill: 0.3, width: 2 }),
		bud2: circle(311, 226, 5, { tone: 'result', filled: true }),
		// Node 3 (y 140): leaf to the left.
		pet3: segment(300, 140, 262, 122, { tone: 'result', width: 3 }),
		leaf3: polygon(blade(262, 122, 150, 86, 22), { tone: 'result', fill: 0.3, width: 2 }),
		bud3: circle(289, 126, 5, { tone: 'result', filled: true }),
		// Labels.
		tipL: segment(310, 58, 462, 58, { tone: 'muted', width: 1.2 }),
		tipT: text(470, 58, 'bud at the tip: the stem grows here', { size: 15, anchor: 'start' }),
		nodeL: segment(306, 340, 462, 340, { tone: 'muted', width: 1.2 }),
		nodeT: text(470, 340, 'node: a leaf and a bud grow here', { size: 15, anchor: 'start' }),
		intL: segment(322, 252, 322, 330, { tone: 'accent', width: 2.5, arrow: 'both' }),
		intT: text(334, 291, 'internode', { size: 15, anchor: 'start', tone: 'accent' }),
		budL: segment(287, 331, 232, 372, { tone: 'muted', width: 1.2 }),
		budT: text(226, 384, 'bud in the angle', { size: 15, anchor: 'end' }),
		budT2: text(226, 406, 'above a leaf', { size: 15, anchor: 'end', bold: false }),
		leafT: text(462, 176, 'leaf', { size: 15, anchor: 'start' })
	};
}

// ── Step 5: leaves ──────────────────────────────────────────────────────────
function leaves(): Entities {
	return {
		net: leaf(230, 210, 'simple', {
			s: 0.85,
			labels: ['blade', 'midrib', 'petiole'],
			names: { blade: 'blade', petiole: 'petiole' },
			label: 'dicot (mango): net of veins'
		}),
		par: leaf(570, 200, 'simple', {
			s: 0.85,
			venation: 'parallel',
			labels: ['sheath'],
			label: 'monocot (grass, paddy): parallel veins'
		})
	};
}

// ── Step 6: the potato test ─────────────────────────────────────────────────
function potatoTest(): Entities {
	const big: Entities = {};
	for (const [id, e] of Object.entries(veg('potato', 170, 230)))
		big[id] = { ...e, scale: 1.8, origin: [170, 230] };
	return {
		...big,
		sprout1: segment(134, 205, 112, 130, { tone: 'result', width: 4 }),
		sprout1L: polygon(blade(112, 130, 80, 92, 10), { tone: 'result', fill: 0.4, width: 1.5 }),
		sprout2: segment(202, 216, 230, 140, { tone: 'result', width: 4 }),
		sprout2L: polygon(blade(230, 140, 266, 102, 10), { tone: 'result', fill: 0.4, width: 1.5 }),
		root1: segment(160, 292, 140, 360, { tone: 'muted', width: 1.5 }),
		root2: segment(180, 292, 202, 356, { tone: 'muted', width: 1.5 }),
		cap: text(170, 396, 'an old potato in a dark cupboard', { size: 15, bold: false }),
		test: panel(
			360,
			70,
			410,
			[
				'Stem: nodes with buds (the potato’s “eyes”)',
				'Stem: buds grow into new shoots',
				'Stem: turns green in light',
				'Root: no nodes, and normally no buds',
				'Root: a cap protects its tip; root hairs'
			],
			{ title: 'Telling a stem from a root', size: 16, highlight: 0 }
		)
	};
}

// ── Steps 7 and 9: sorted ───────────────────────────────────────────────────
const SORTED: [Veg, number, string][] = [
	['carrot', 90, 'taproot'],
	['sweet', 205, 'root tuber'],
	['potato', 340, 'stem tuber'],
	['ginger', 465, 'rhizome'],
	['onion', 670, 'bulb']
];

function sorted(): Entities {
	const out: Entities = {
		hRoot: text(160, 80, 'Roots', { size: 20, tone: 'accent' }),
		hStem: text(410, 80, 'Stems', { size: 20, tone: 'result' }),
		hLeaf: text(670, 80, 'Leaves', { size: 20, tone: 'unknown' }),
		d1: segment(280, 70, 280, 340, { tone: 'muted', width: 1.2, dashed: true }),
		d2: segment(565, 70, 565, 340, { tone: 'muted', width: 1.2, dashed: true }),
		note: text(400, 395, 'Nodes and buds give a stem away, even underground', { size: 17 })
	};
	for (const [v, x, term] of SORTED) {
		Object.assign(out, veg(v, x, 200));
		out[`${v}Name`] = text(x, 290, VEG_NAMES[v], { size: 16 });
		out[`${v}Q`] = text(x, 316, term, { size: 15, tone: 'muted' });
	}
	return out;
}

// ── Step 8: inside an onion ─────────────────────────────────────────────────
function onionCut(): Entities {
	const cx = 260;
	const cy = 230;
	const shape = (k: number) => {
		const pts = [
			0, -150, 50, -90, 95, -15, 90, 55, 50, 95, 0, 105, -50, 95, -90, 55, -95, -15, -50, -90
		];
		const out: number[] = [];
		for (let i = 0; i < pts.length; i += 2)
			out.push(Math.round(cx + pts[i]! * k), Math.round(cy + 95 - (95 - pts[i + 1]!) * k));
		return out;
	};
	return {
		l1: polygon(shape(1), { tone: 'unknown', fill: 0.2, width: 2.5 }),
		l2: polygon(shape(0.78), { tone: 'unknown', fill: 0.15, width: 2 }),
		l3: polygon(shape(0.56), { tone: 'unknown', fill: 0.12, width: 2 }),
		l4: polygon(shape(0.34), { tone: 'result', fill: 0.3, width: 2 }),
		disc: polygon([cx - 46, cy + 92, cx + 46, cy + 92, cx + 38, cy + 108, cx - 38, cy + 108], {
			tone: 'given',
			fill: 0.7,
			width: 2
		}),
		r1: segment(cx - 30, cy + 108, cx - 48, cy + 160, { tone: 'muted', width: 2 }),
		r2: segment(cx - 10, cy + 108, cx - 14, cy + 168, { tone: 'muted', width: 2 }),
		r3: segment(cx + 10, cy + 108, cx + 14, cy + 168, { tone: 'muted', width: 2 }),
		r4: segment(cx + 30, cy + 108, cx + 48, cy + 160, { tone: 'muted', width: 2 }),
		lLeaf: segment(cx + 70, cy - 20, 450, 120, { tone: 'muted', width: 1.2 }),
		tLeaf: text(458, 120, 'fleshy leaf bases: the part you eat', { size: 15, anchor: 'start' }),
		lBud: segment(cx + 14, cy + 50, 450, 210, { tone: 'muted', width: 1.2 }),
		tBud: text(458, 210, 'bud: will grow new green leaves', { size: 15, anchor: 'start' }),
		lDisc: segment(cx + 46, cy + 100, 450, 300, { tone: 'muted', width: 1.2 }),
		tDisc: text(458, 300, 'stem: a short flat disc', { size: 15, anchor: 'start' }),
		lRoot: segment(cx + 40, cy + 150, 450, 380, { tone: 'muted', width: 1.2 }),
		tRoot: text(458, 380, 'roots grow from the disc', { size: 15, anchor: 'start' })
	};
}

const lesson: LessonInput = {
	id: 'roots-stems-leaves',
	title: 'Roots, stems and leaves: a plant’s body plan',
	summary:
		'A carrot, a potato, an onion, a sweet potato and ginger all grow underground. Only two of them are roots. Learn the three parts every flowering plant is built from, and how to tell them apart.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['flowering-plants'],
	metrics: [],
	goals: [
		{ text: 'Name the jobs of roots, stems and leaves', step: 2 },
		{ text: 'Tell a taproot from fibrous roots', step: 3 },
		{ text: 'Find nodes, internodes and buds on a stem', step: 4 },
		{ text: 'Sort underground vegetables into roots, stems and leaves', step: 7 }
	],
	steps: [
		{
			short: 'Five vegetables',
			chapter: 'problem',
			title: 'Which of these is a root?',
			body: [
				'A carrot, a potato, an onion, a sweet potato and a piece of ginger. All five grow underground, and most people call them all roots.',
				'Only two of them are roots. One is mostly leaves, and two are stems. <b>How could you tell, by looking?</b>'
			],
			changes: ['+ five vegetables, each with a “?”'],
			scene: { entities: fiveVeg() }
		},
		{
			short: 'Three parts',
			chapter: 'explore',
			title: 'Every flowering plant has three kinds of part',
			body: [
				'A flowering plant is built from <b>roots, stems and leaves</b>. Flowers come later, and are made on stems.',
				'<b>Roots</b> hold the plant in the ground and take in water and minerals. The <b>stem</b> holds the leaves up to the light and carries water and food between roots and leaves. <b>Leaves</b> make the plant’s food from light.',
				'Everything above the ground (stem, leaves, flowers) is called the <b>shoot system</b>; the roots are the <b>root system</b>.'
			],
			changes: ['− vegetables', '+ a whole plant, labelled', '+ shoot system and root system'],
			scene: { entities: bodyPlan() }
		},
		{
			short: 'Two kinds of root',
			chapter: 'explore',
			title: 'A taproot or a bunch of fibrous roots',
			body: [
				'Pull up a mustard plant and you find one thick main root going straight down, with thinner roots branching off it. This is a <b>taproot</b>. A carrot is a taproot swollen with stored food.',
				'Pull up a clump of grass or paddy and there is no main root: many thin roots of about the same size spread from the base of the stem. These are <b>fibrous roots</b>. Switch between the two.'
			],
			callout: {
				kind: 'tip',
				text: 'Near each root tip grow thousands of root hairs, tiny outgrowths that give the root a huge surface for taking in water.'
			},
			changes: ['~ the plant now shows its roots', '+ switch: taproot or fibrous roots'],
			interact: {
				kind: 'toggle',
				key: 'root',
				label: 'Root system',
				value: 'dicot',
				options: [
					{ value: 'dicot', label: 'Taproot' },
					{ value: 'monocot', label: 'Fibrous' }
				]
			},
			scene: roots('dicot').scene,
			live: (v) => roots(String(v.root) === 'monocot' ? 'monocot' : 'dicot')
		},
		{
			short: 'Nodes and buds',
			chapter: 'explore',
			title: 'What makes a stem a stem',
			body: [
				'Look along any stem. Leaves grow from it only at certain points, called <b>nodes</b>. The bare stretch between two nodes is an <b>internode</b>.',
				'In the angle directly above each leaf sits a small <b>bud</b> (the <b>axillary bud</b>). A bud can grow into a new branch or a flower. Another bud at the very tip makes the stem longer.',
				'Roots have no nodes, and normally no buds. That is the key to the puzzle.'
			],
			changes: [
				'− plant and panel',
				'+ a stem with three nodes',
				'+ labels: node, internode, buds'
			],
			scene: { entities: stemParts() }
		},
		{
			short: 'Leaves',
			chapter: 'explore',
			title: 'A leaf: blade, stalk and veins',
			body: [
				'Most leaves have a thin, flat <b>blade</b> (the lamina) held out on a stalk, the <b>petiole</b>. Running through the blade are <b>veins</b>, which bring water in and carry food out. The biggest vein down the middle is the midrib.',
				'In a mango or hibiscus leaf the veins make a net (<b>reticulate venation</b>). In grass, paddy or banana they run side by side (<b>parallel venation</b>), and in grass and paddy the leaf wraps the stem with a sheath instead of a stalk.'
			],
			callout: {
				kind: 'insight',
				text: 'Net veins usually go with a taproot, and parallel veins with fibrous roots: dicots and monocots again. You can often guess the roots from a leaf.'
			},
			changes: ['− stem', '+ a net-veined leaf and a parallel-veined leaf'],
			scene: { entities: leaves() }
		},
		{
			short: 'The potato test',
			chapter: 'prove',
			title: 'Why a potato is a stem',
			body: [
				'Leave an old potato in a cupboard and its “eyes” sprout shoots with leaves. Each eye is a <b>bud</b>, sitting at a node. Leave a potato in the light and its skin turns green. Roots normally do neither.',
				'So a potato is a swollen underground stem that stores food: a <b>stem tuber</b>. Ginger is a stem too: look for the rings (nodes) and the buds along it. A stem growing sideways underground like this is a <b>rhizome</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Thin roots can grow from a sprouting potato too. Those roots grow from the stem at the nodes; the potato itself is still a stem.'
			},
			changes: ['− leaves', '+ a sprouting potato', '+ panel: stem or root?'],
			scene: { entities: potatoTest() }
		},
		{
			short: 'Sort them',
			chapter: 'insight',
			title: 'Two roots, two stems and some leaves',
			body: [
				'A <b>carrot</b> is a taproot swollen with food. A <b>sweet potato</b> is also a swollen root, a <b>root tuber</b>: it has no nodes.',
				'A <b>potato</b> (stem tuber) and <b>ginger</b> (rhizome) are underground stems. An <b>onion</b> is a <b>bulb</b>: mostly fleshy leaves, as the next step shows.'
			],
			changes: ['~ the five vegetables move into three groups', '+ the exam name under each'],
			scene: { entities: sorted() }
		},
		{
			short: 'Inside an onion',
			chapter: 'explore',
			title: 'An onion is leaves wrapped round a tiny stem',
			body: [
				'Cut an onion from top to bottom. The rings are the swollen bases of leaves, packed with stored food. At the bottom is a short, flat stem, the <b>disc</b>, with roots below it and a bud in the middle.',
				'Plant an onion and the bud grows green leaves, fed by the store in the old ones. So the part you eat is mostly <b>leaf</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Underground does not mean root. Stems and leaves can grow below the soil; look for nodes and buds before you decide.'
			},
			changes: ['− the other vegetables', '+ an onion cut in half, labelled'],
			scene: { entities: onionCut() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A flowering plant has <b>roots</b> (hold and absorb), a <b>stem</b> (supports and carries) and <b>leaves</b> (make food).</li><li><b>Taproot</b>: one main root (most dicots). <b>Fibrous roots</b>: many similar roots (most monocots).</li><li>A stem has <b>nodes</b>, <b>internodes</b> and <b>buds</b>; a root has none.</li><li>A leaf has a <b>blade</b>, often a <b>petiole</b>, and <b>reticulate</b> or <b>parallel</b> veins.</li><li>Carrot, sweet potato: roots. Potato (<b>stem tuber</b>), ginger (<b>rhizome</b>): stems. Onion (<b>bulb</b>): fleshy leaves on a disc stem.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how a leaf turns air and water into food, and where a tree’s tonnes of wood come from.'
			},
			changes: ['~ the five vegetables, sorted'],
			scene: { entities: sorted() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You dig up a swollen underground part. It has small buds along it and faint rings around it. It is most likely…',
			choices: [
				{ text: 'a root, because it grew underground' },
				{ text: 'a stem, because it has nodes and buds', correct: true },
				{ text: 'a fruit, because it stores food' }
			],
			explain: 'Nodes and buds are found on stems, not roots, wherever the stem happens to grow.'
		},
		{
			kind: 'choice',
			question: 'A farmer pulls up a paddy (rice) seedling. What kind of roots will she see?',
			choices: [
				{ text: 'One thick taproot going straight down' },
				{ text: 'No roots, only a stem' },
				{ text: 'Many thin fibrous roots of similar size', correct: true },
				{ text: 'A swollen root tuber' }
			],
			explain: 'Paddy is a monocot, and most monocots have fibrous roots.'
		},
		{
			kind: 'choice',
			question: 'Which part of an onion do you mostly eat?',
			choices: [
				{ text: 'Fleshy leaf bases', correct: true },
				{ text: 'A swollen root' },
				{ text: 'A swollen flower' },
				{ text: 'The disc-shaped stem' }
			],
			explain: 'The onion’s rings are fleshy leaf bases wrapped round a short, flat stem.'
		},
		{
			kind: 'choice',
			question: 'On a stem, where is an axillary bud found?',
			choices: [
				{ text: 'At the tip of a root' },
				{ text: 'In the middle of an internode' },
				{ text: 'In the angle between a leaf and the stem above it', correct: true }
			],
			explain:
				'Axillary buds sit at the nodes, in the angle directly above where a leaf joins the stem.'
		}
	]
};

export default lesson;
