import type { Entity, Tone } from '@dfs/engine';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 04, vegetative-propagation.
 * Facts (NCERT Class 10 "How do Organisms Reproduce?", Class 12 "Sexual
 * Reproduction in Flowering Plants" intro; Raven): vegetative propagules:
 * potato tuber "eyes" (buds), ginger rhizome, onion bulb, Bryophyllum buds
 * in the notches of the leaf margin, runners (grass, strawberry), offsets of
 * water hyacinth (Eichhornia, NCERT's "terror of Bengal"). Artificial
 * methods: stem cuttings (rose, sugarcane setts with nodes), layering
 * (jasmine, bougainvillea), grafting (stock = rooted lower part, scion =
 * shoot of the wanted variety; their cambium layers must meet; mango,
 * citrus, apple, rose). Alphonso mango trees are grafted; an Alphonso stone
 * is a seed made sexually (pollen often from another tree), so its seedling
 * differs from the parent. Offspring of vegetative propagation are
 * genetically identical (clones). Banana is grown from suckers; the export
 * trade relies largely on the Cavendish clone; the earlier Gros Michel was
 * largely wiped out by Panama disease (Fusarium wilt) by the 1950s; a newer
 * strain (Tropical Race 4) attacks Cavendish.
 *
 * Every picture is built from generic shapes (no bio-kit entity for trees,
 * tubers, cuttings or grafts). The "gene blocks" in step 8 are a stated
 * simplification.
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 20, rot = 0): number[] {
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

function blade(x0: number, y0: number, x1: number, y1: number, w: number): number[] {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	const nx = -dy / len;
	const ny = dx / len;
	const side: number[][] = [];
	for (let i = 0; i <= 8; i++) {
		const t = i / 8;
		side.push([x0 + dx * t, y0 + dy * t, w * Math.sin(Math.PI * t) * (1 - 0.3 * t)]);
	}
	const pts: number[] = [];
	for (const [x, y, h] of side) pts.push(Math.round(x! + nx * h!), Math.round(y! + ny * h!));
	for (const [x, y, h] of [...side].reverse())
		pts.push(Math.round(x! - nx * h!), Math.round(y! - ny * h!));
	return pts;
}

/** A small shoot with two leaves, from (x, y) up by h. */
function shoot(id: string, x: number, y: number, h: number): Entities {
	return {
		[`${id}S`]: segment(x, y, x, y - h, { tone: 'result', width: 2.5 }),
		[`${id}L`]: polygon(blade(x, y - h, x - h * 0.6, y - h * 1.25, h * 0.16), {
			tone: 'result',
			fill: 0.4,
			width: 1.2
		}),
		[`${id}R`]: polygon(blade(x, y - h, x + h * 0.6, y - h * 1.25, h * 0.16), {
			tone: 'result',
			fill: 0.4,
			width: 1.2
		})
	};
}

/** A few roots hanging from (x, y). */
function roots(id: string, x: number, y: number, len: number): Entities {
	return {
		[`${id}r1`]: segment(x, y, x - len * 0.4, y + len, { tone: 'muted', width: 1.8 }),
		[`${id}r2`]: segment(x, y, x, y + len * 1.1, { tone: 'muted', width: 1.8 }),
		[`${id}r3`]: segment(x, y, x + len * 0.4, y + len, { tone: 'muted', width: 1.8 })
	};
}

/** A tree with a trunk base at (x, ground) and some fruit. */
function tree(
	id: string,
	x: number,
	ground: number,
	r: number,
	fruitTone: Tone = 'given'
): Entities {
	const out: Entities = {
		[`${id}T`]: rect(x - 8, ground - r - 30, 16, r + 30, { tone: 'accent', fill: 0.4, width: 2 }),
		[`${id}C`]: polygon(ell(x, ground - r - 50, r, r * 0.72, 24), {
			tone: 'result',
			fill: 0.3,
			width: 2
		})
	};
	[
		[-0.45, -0.1],
		[0.3, -0.3],
		[0.1, 0.25],
		[-0.15, -0.45]
	].forEach(([dx, dy], i) => {
		out[`${id}F${i}`] = polygon(
			ell(x + dx! * r, ground - r - 50 + dy! * r, r * 0.11, r * 0.15, 12),
			{
				tone: fruitTone,
				fill: 0.7,
				width: 1.2
			}
		);
	});
	return out;
}

// ── Step 1: Alphonso tree, stone and seedlings ──────────────────────────────
function puzzle(): Entities {
	const g = 380;
	const out: Entities = {
		ground: segment(20, g, 780, g, { tone: 'accent', width: 2.5 }),
		...tree('a', 150, g, 100),
		aT: text(150, 412, 'an Alphonso tree', { size: 15 }),
		stone: polygon(ell(330, 300, 26, 16), { tone: 'given', fill: 0.5, width: 2 }),
		stoneT: text(330, 335, 'its stone', { size: 15 }),
		arrow: segment(370, 300, 440, 300, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...tree('s1', 520, g, 44, 'result'),
		...tree('s2', 620, g, 44, 'error'),
		...tree('s3', 720, g, 44, 'given'),
		q: text(620, 140, 'Alphonso again?', { size: 18, tone: 'unknown' }),
		q2: text(620, 412, '?', { size: 28, tone: 'unknown' })
	};
	return out;
}

// ── Step 2: buds on underground stems ───────────────────────────────────────
function underground(): Entities {
	const g = 330;
	const out: Entities = {
		soil: rect(20, g, 760, 90, { tone: 'accent', fill: 0.09, width: 0 }),
		surface: segment(20, g, 780, g, { tone: 'accent', width: 2.4 }),
		potato: polygon(ell(150, 370, 60, 32), { tone: 'given', fill: 0.35, width: 2 }),
		e1: circle(120, 356, 4, { tone: 'accent', filled: true }),
		e2: circle(170, 350, 4, { tone: 'accent', filled: true }),
		...shoot('p1', 120, 352, 70),
		...shoot('p2', 170, 346, 50),
		pT: text(150, 165, 'potato: a bud in each “eye”', { size: 15 }),
		ginger: polygon(ell(400, 375, 70, 22), { tone: 'given', fill: 0.55, width: 2 }),
		gn1: segment(370, 355, 372, 395, { tone: 'ink', width: 1.2 }),
		gn2: segment(420, 355, 422, 395, { tone: 'ink', width: 1.2 }),
		...shoot('g1', 440, 356, 80),
		gT: text(400, 165, 'ginger: buds at the nodes', { size: 15 }),
		onion: polygon([650, 300, 680, 340, 690, 380, 665, 405, 635, 405, 610, 380, 620, 340], {
			tone: 'unknown',
			fill: 0.3,
			width: 2
		}),
		...shoot('o1', 650, 300, 90),
		...roots('o', 650, 405, 14),
		oT: text(650, 165, 'onion: a bud in the middle', { size: 15 })
	};
	return out;
}

// ── Step 3: Bryophyllum ─────────────────────────────────────────────────────
function bryophyllum(): Entities {
	const out: Entities = {
		leaf: polygon(ell(330, 220, 190, 110, 40), { tone: 'result', fill: 0.3, width: 2.5 }),
		mid: segment(150, 220, 510, 220, { tone: 'result', width: 2 }),
		stalk: segment(140, 220, 100, 240, { tone: 'result', width: 4 }),
		cap: text(330, 405, 'a fallen Bryophyllum leaf on damp soil', { size: 15, bold: false })
	};
	for (let k = 0; k < 7; k++) {
		const a = ((200 + 20 * k) * Math.PI) / 180;
		const x = 330 + 190 * Math.cos(a);
		const y = 220 + 110 * Math.sin(a);
		Object.assign(out, shoot(`b${k}`, x, y, 24));
	}
	for (let k = 0; k < 5; k++) {
		const a = ((30 + 30 * k) * Math.PI) / 180;
		const x = 330 + 190 * Math.cos(a);
		const y = 220 + 110 * Math.sin(a);
		Object.assign(out, roots(`bb${k}`, x, y, 14));
	}
	out.l = segment(476, 149, 590, 120, { tone: 'muted', width: 1.2 });
	out.t = text(598, 112, 'buds in the notches', { size: 15, anchor: 'start' });
	out.t2 = text(598, 134, 'grow into plantlets', { size: 15, anchor: 'start', bold: false });
	return out;
}

// ── Step 4: runners ─────────────────────────────────────────────────────────
function runners(): Entities {
	const g = 300;
	const out: Entities = {
		ground: segment(20, g, 780, g, { tone: 'accent', width: 2.5 }),
		run: polygon([150, g - 4, 300, g - 6, 450, g - 4, 600, g - 6, 740, g - 4], {
			tone: 'result',
			width: 3,
			open: true
		}),
		...shoot('m', 150, g, 90),
		...roots('m', 150, g, 30),
		...shoot('n1', 300, g - 6, 50),
		...roots('n1', 300, g - 6, 22),
		...shoot('n2', 450, g - 4, 40),
		...roots('n2', 450, g - 4, 16),
		...shoot('n3', 600, g - 6, 25),
		nL: segment(300, g + 10, 330, 370, { tone: 'muted', width: 1.2 }),
		nT: text(338, 370, 'a new plant roots at each node', { size: 15, anchor: 'start' }),
		rL: segment(680, g - 5, 680, 258, { tone: 'muted', width: 1.2 }),
		rT: text(760, 250, 'runner: a stem along the ground', { size: 15, anchor: 'end' }),
		pT: text(150, 370, 'parent plant', { size: 15 }),
		ex: text(400, 60, 'doob grass, strawberry', { size: 17, tone: 'accent' })
	};
	return out;
}

// ── Step 5: cuttings ────────────────────────────────────────────────────────
function cuttings(): Entities {
	const g = 300;
	const out: Entities = {
		soil: rect(20, g, 760, 120, { tone: 'accent', fill: 0.09, width: 0 }),
		surface: segment(20, g, 780, g, { tone: 'accent', width: 2.4 }),
		cane: rect(140, g + 30, 240, 26, { tone: 'given', fill: 0.4, width: 2 }),
		n1: segment(220, g + 30, 220, g + 56, { tone: 'accent', width: 3 }),
		n2: segment(300, g + 30, 300, g + 56, { tone: 'accent', width: 3 }),
		...shoot('c1', 220, g + 30, 110),
		...shoot('c2', 300, g + 30, 90),
		...roots('c1', 220, g + 56, 26),
		...roots('c2', 300, g + 56, 26),
		cT: text(260, 80, 'sugarcane: a piece with nodes', { size: 15 }),
		cT2: text(260, 104, 'shoots and roots grow from the nodes', { size: 14, bold: false }),
		rose: segment(580, g + 70, 590, 150, { tone: 'result', width: 5 }),
		rb1: circle(586, 200, 5, { tone: 'result', filled: true }),
		...shoot('r1', 586, 200, 40),
		...roots('r', 580, g + 70, 22),
		rT: text(585, 80, 'rose: a stem cutting', { size: 15 }),
		rT2: text(585, 104, 'roots form at its buried end', { size: 14, bold: false })
	};
	return out;
}

// ── Step 6: layering ────────────────────────────────────────────────────────
function layering(): Entities {
	const g = 300;
	return {
		soil: rect(20, g, 760, 120, { tone: 'accent', fill: 0.09, width: 0 }),
		surface: segment(20, g, 780, g, { tone: 'accent', width: 2.4 }),
		main: segment(200, g, 200, 90, { tone: 'accent', width: 7 }),
		...shoot('top', 200, 90, 50),
		branch: polygon([200, 200, 300, 230, 380, 300, 430, 330, 490, 300, 540, 220], {
			tone: 'result',
			width: 4,
			open: true
		}),
		...shoot('tip', 540, 220, 50),
		peg: polygon([420, 340, 440, 340, 430, 300], { tone: 'muted', width: 2, open: true }),
		...roots('lay', 430, 330, 30),
		lL: segment(440, 345, 560, 370, { tone: 'muted', width: 1.2 }),
		lT: text(568, 370, 'buried part grows roots', { size: 15, anchor: 'start' }),
		cut: segment(362, 269, 348, 287, { tone: 'error', width: 3 }),
		cutT: text(330, 185, 'cut here later', { size: 15, tone: 'error', anchor: 'end' }),
		ex: text(400, 50, 'jasmine, bougainvillea', { size: 17, tone: 'accent' })
	};
}

// ── Step 7: grafting ────────────────────────────────────────────────────────
function grafting(): Entities {
	const g = 360;
	return {
		ground: segment(20, g, 780, g, { tone: 'accent', width: 2.5 }),
		// Before: stock and scion apart.
		stock: polygon([250, g, 250, 230, 276, 210, 276, g], { tone: 'accent', fill: 0.35, width: 2 }),
		...roots('st', 263, g, 34),
		scion: polygon([250, 180, 276, 160, 276, 70, 250, 70], {
			tone: 'result',
			fill: 0.35,
			width: 2
		}),
		...shoot('sc', 263, 70, 34),
		stT: text(225, 300, 'stock', { size: 16, anchor: 'end', tone: 'accent' }),
		stT2: text(225, 322, 'a mango seedling', { size: 14, anchor: 'end', bold: false }),
		scT: text(225, 120, 'scion', { size: 16, anchor: 'end', tone: 'result' }),
		scT2: text(225, 142, 'a shoot of Alphonso', { size: 14, anchor: 'end', bold: false }),
		arrow: segment(320, 220, 410, 220, { tone: 'muted', width: 2.5, arrow: 'end' }),
		// After: joined and tied.
		stock2: polygon([500, g, 500, 230, 526, 210, 526, g], { tone: 'accent', fill: 0.35, width: 2 }),
		...roots('st2', 513, g, 34),
		scion2: polygon([500, 230, 526, 210, 526, 120, 500, 120], {
			tone: 'result',
			fill: 0.35,
			width: 2
		}),
		...shoot('sc2', 513, 120, 34),
		tie: rect(494, 200, 38, 40, { tone: 'muted', fill: 0.4, width: 1.5 }),
		jL: segment(532, 220, 572, 220, { tone: 'muted', width: 1.2 }),
		jT: text(580, 210, 'cut faces bound tight:', { size: 15, anchor: 'start' }),
		jT2: text(580, 232, 'growing layers meet', { size: 14, anchor: 'start', bold: false })
	};
}

// ── Step 8: seed mixes, graft copies ────────────────────────────────────────
const A: Tone[] = ['error', 'error', 'given', 'result'];
const B: Tone[] = ['blue', 'unknown', 'teal', 'given'];

function blocks(id: string, x: number, y: number, tones: Tone[]): Entities {
	const out: Entities = {};
	tones.forEach((t, i) => {
		out[`${id}${i}`] = rect(x + 24 * i, y, 22, 22, { tone: t, fill: 0.7, width: 1.2 });
	});
	return out;
}

function mixOrCopy(): Entities {
	const out: Entities = {
		aT: text(150, 60, 'Alphonso tree', { size: 16 }),
		...blocks('a', 102, 76, A),
		bT: text(150, 140, 'pollen from another tree', { size: 15, bold: false }),
		...blocks('b', 102, 156, B),
		seedT: text(150, 225, 'stones: each a new mix', { size: 16, tone: 'unknown' }),
		...blocks('s1', 102, 245, [A[0]!, B[1]!, A[2]!, B[3]!]),
		...blocks('s2', 102, 280, [B[0]!, A[1]!, A[2]!, A[3]!]),
		...blocks('s3', 102, 315, [A[0]!, A[1]!, B[2]!, B[3]!]),
		div: segment(320, 50, 320, 380, { tone: 'muted', width: 1.2, dashed: true }),
		gT: text(560, 60, 'grafts from the Alphonso tree', { size: 16 }),
		gT2: text(560, 225, 'each an exact copy: a clone', { size: 16, tone: 'result' }),
		...blocks('g0', 512, 76, A),
		...blocks('g1', 512, 245, A),
		...blocks('g2', 512, 280, A),
		...blocks('g3', 512, 315, A),
		note: text(400, 410, 'Coloured blocks stand for genes; a big simplification', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
	return out;
}

// ── Step 9: one clone, one disease ──────────────────────────────────────────
function bananaRow(sick: number): Entities {
	const g = 330;
	const out: Entities = {
		ground: segment(20, g, 780, g, { tone: 'accent', width: 2.5 }),
		note: text(
			400,
			400,
			sick
				? 'Identical plants: if one is defenceless, all are'
				: 'A plantation of one clone: every plant identical',
			{ size: 16, tone: sick ? 'error' : 'accent' }
		)
	};
	for (let i = 0; i < 6; i++) {
		const x = 90 + 124 * i;
		const ill = i < sick;
		const tone: Tone = ill ? 'muted' : 'result';
		out[`t${i}`] = rect(x - 8, g - 140, 16, 140, {
			tone: ill ? 'muted' : 'result',
			fill: 0.4,
			width: 2
		});
		out[`l${i}a`] = polygon(blade(x, g - 140, x - 60, ill ? g - 90 : g - 200, 16), {
			tone,
			fill: 0.35,
			width: 1.5
		});
		out[`l${i}b`] = polygon(blade(x, g - 140, x + 60, ill ? g - 90 : g - 200, 16), {
			tone,
			fill: 0.35,
			width: 1.5
		});
		out[`l${i}c`] = polygon(blade(x, g - 140, x + 6, ill ? g - 70 : g - 230, 12), {
			tone,
			fill: 0.35,
			width: 1.5
		});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'vegetative-propagation',
	title: 'New plants without seeds',
	summary:
		'Every Alphonso mango tree is almost exactly the same, yet farmers never plant Alphonso stones to get them. Find out how plants grow from roots, stems and leaves, why that makes copies, and why copies can be risky.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['seeds-and-germination'],
	metrics: [{ key: 'offspring', label: 'Offspring' }],
	goals: [
		{ text: 'Give examples of natural vegetative propagation', step: 3 },
		{ text: 'Describe cuttings, layering and grafting', step: 7 },
		{ text: 'Explain why a graft copies its parent but a seed does not', step: 8 },
		{ text: 'Explain the risk of growing a single clone', step: 9 }
	],
	steps: [
		{
			short: 'The Alphonso puzzle',
			chapter: 'problem',
			title: 'Why not plant the stone?',
			body: [
				'Alphonso mangoes from one orchard taste almost exactly like Alphonso mangoes from another. Each tree is nearly identical.',
				'A mango stone is a seed, and it grows into a tree. Yet farmers who want Alphonso trees do not plant Alphonso stones. <b>Why not, and where do their trees come from?</b>'
			],
			changes: [
				'+ an Alphonso tree and its stone',
				'+ three seedling trees with different fruit, and a “?”'
			],
			metrics: { offspring: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Buds underground',
			chapter: 'explore',
			title: 'Plants that grow from their stems',
			body: [
				'Many plants can grow a whole new plant from a piece of root, stem or leaf, with no flower or seed involved. This is <b>vegetative propagation</b>.',
				'A potato’s “eyes” are buds, and each can sprout a new plant. Ginger, a stem growing sideways underground, has buds at its nodes. An onion bulb has a bud at its centre that grows new leaves.'
			],
			changes: ['− orchard', '+ a sprouting potato, ginger and an onion in the soil'],
			scene: { entities: underground() }
		},
		{
			short: 'Leaf babies',
			chapter: 'explore',
			title: 'A leaf that makes plants',
			body: [
				'<i>Bryophyllum</i>, sometimes called the miracle leaf, has buds in the notches along the edges of its leaves. When a leaf falls on damp soil, the buds grow roots and shoots and become tiny new plants.',
				'Each plantlet grows from the parent’s own cells, so it is a copy of the parent.'
			],
			changes: ['− potato, ginger, onion', '+ a Bryophyllum leaf with plantlets along its edge'],
			scene: { entities: bryophyllum() }
		},
		{
			short: 'Runners',
			chapter: 'explore',
			title: 'Stems that walk across the ground',
			body: [
				'Doob grass and strawberry send out <b>runners</b>: thin stems that creep along the ground. At each node a new plant puts down roots. Cut the runner and each one lives on its own.',
				'Water hyacinth spreads across ponds in a similar way. Because it multiplies so fast this way, it can cover ponds and lakes very quickly.'
			],
			changes: ['− leaf', '+ a parent plant with a runner and young plants rooting at its nodes'],
			scene: { entities: runners() }
		},
		{
			short: 'Cuttings',
			chapter: 'technique',
			title: 'Farmers use it: cuttings',
			body: [
				'Farmers plant sugarcane not from seed but from pieces of cane with a few nodes. Roots and shoots grow from the nodes. A gardener can root a rose or money plant the same way from a <b>stem cutting</b>.',
				'A cutting usually needs at least one node, because that is where the buds are.'
			],
			changes: [
				'− runner',
				'+ a piece of sugarcane sprouting at its nodes',
				'+ a rooted rose cutting'
			],
			scene: { entities: cuttings() }
		},
		{
			short: 'Layering',
			chapter: 'technique',
			title: 'Layering: roots before the cut',
			body: [
				'Some stems are slow to root once cut. In <b>layering</b>, a gardener bends a low branch down, pegs part of it under the soil, and waits.',
				'The buried part grows roots while still fed by the parent. Then the branch is cut free and planted out. Jasmine and bougainvillea are often grown this way.'
			],
			changes: [
				'− cuttings',
				'+ a branch pegged into the soil, rooting',
				'+ where to cut it later'
			],
			scene: { entities: layering() }
		},
		{
			short: 'Grafting',
			chapter: 'technique',
			title: 'Grafting: two plants become one',
			body: [
				'To make an Alphonso tree, a nursery takes a young mango seedling with good roots, the <b>stock</b>, and cuts it. A shoot from an Alphonso tree, the <b>scion</b>, is cut to fit and bound tightly to it.',
				'Their growing layers just under the bark must line up. They grow together, and the scion becomes the top of the tree, so the fruit on its branches is Alphonso. Grafting is also used for citrus, apple and rose.'
			],
			changes: ['− layering', '+ a stock and a scion, apart', '+ the two joined and tied'],
			metrics: { offspring: 'copies' },
			scene: { entities: grafting() }
		},
		{
			short: 'Mix or copy',
			chapter: 'insight',
			title: 'Why a stone is a gamble',
			body: [
				'A mango stone comes from a flower, pollinated, often by pollen from another tree, and fertilised. Its seed carries a new mix of its parents’ genes, so the tree it grows into is different, and usually its mangoes are not Alphonso.',
				'A graft is a piece of the Alphonso tree itself, so it carries exactly the same genes. Plants that are genetically identical to their parent are called <b>clones</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Grafting also saves time: a grafted mango usually starts fruiting years sooner than a tree grown from a stone.'
			},
			changes: ['− graft', '+ genes as coloured blocks: seeds mix, grafts copy'],
			metrics: { offspring: 'seed: mixed; graft: clone' },
			scene: { entities: mixOrCopy() }
		},
		{
			short: 'The banana risk',
			chapter: 'insight',
			title: 'When every plant is the same',
			body: [
				'Cultivated bananas have no seeds, so they are grown from shoots that sprout at the base of the plant. Almost all bananas shipped between countries are one clone, the Cavendish.',
				'Before it, the export banana was another clone, Gros Michel. By the 1950s a soil fungus causing Panama disease had destroyed so many plantations that growers began switching to Cavendish. No Gros Michel plant had a defence the others lacked. A new strain of the same fungus now attacks Cavendish.'
			],
			callout: {
				kind: 'warn',
				text: 'Clones are not weaker than other plants. The risk is that they are all the same: a disease that can kill one can kill them all.'
			},
			changes: [
				'− blocks',
				'+ a row of identical banana plants',
				'~ a disease spreads along the row'
			],
			scene: { entities: bananaRow(4) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Vegetative propagation</b>: a new plant grows from a root, stem or leaf, without seeds.</li><li>Natural: potato <b>tubers</b> (eyes), ginger <b>rhizome</b>, onion <b>bulb</b>, <i>Bryophyllum</i> leaf buds, <b>runners</b> (grass, strawberry).</li><li>Artificial: <b>cuttings</b> (sugarcane, rose), <b>layering</b> (jasmine), <b>grafting</b> (<b>stock</b> + <b>scion</b>: mango).</li><li>The offspring are <b>clones</b>, identical to the parent; a seed is a new mix of its parents’ genes.</li><li>Clones keep good varieties true, but one disease can hit every plant (Cavendish banana).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: plants in their wider world, in food chains and ecosystems.'
			},
			changes: ['~ the grafted Alphonso tree'],
			metrics: { offspring: 'clones' },
			scene: { entities: grafting() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A gardener wants more plants exactly like her prize rose. What should she do?',
			choices: [
				{ text: 'Sow the seeds from its rose hips' },
				{ text: 'Root stem cuttings from it', correct: true },
				{ text: 'Cross it with a different rose' },
				{ text: 'Plant its fallen petals' }
			],
			explain:
				'Cuttings grow from the plant’s own cells, so they are clones; seeds carry a new mix of genes.'
		},
		{
			kind: 'choice',
			question: 'In a graft, which part decides what fruit the tree bears?',
			choices: [
				{ text: 'The stock, because it has the roots' },
				{ text: 'The scion, because it becomes the top of the tree', correct: true },
				{ text: 'Both equally, so the fruit is a mix' }
			],
			explain:
				'The scion grows into the branches, leaves and flowers, so its variety sets the fruit.'
		},
		{
			kind: 'choice',
			question: 'Why are huge plantations of a single banana clone at risk?',
			choices: [
				{ text: 'Clones grow more slowly than seedlings' },
				{ text: 'Clones cannot take in enough water' },
				{ text: 'A disease that kills one plant can kill them all', correct: true }
			],
			explain:
				'Identical plants share the same weaknesses, so nothing in the crop resists a new disease.'
		},
		{
			kind: 'choice',
			question: 'A piece of sugarcane is planted. Where will its new roots and shoots grow from?',
			choices: [
				{ text: 'From the cut ends only' },
				{ text: 'From anywhere along the cane' },
				{ text: 'From its nodes', correct: true },
				{ text: 'From the stored sugar inside' }
			],
			explain: 'Buds sit at the nodes, so roots and shoots grow from there.'
		}
	]
};

export default lesson;
