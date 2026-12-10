import type { Entity } from '@dfs/engine';
import { flower } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 04, fruits.
 * Facts (NCERT Class 11 "Morphology of Flowering Plants", Class 12
 * "Sexual Reproduction in Flowering Plants"; Raven): a fruit is a ripened
 * ovary; its wall is the pericarp (epicarp, mesocarp, endocarp). Mango and
 * coconut are drupes: mango has a fleshy edible mesocarp and a hard stony
 * endocarp; coconut a fibrous mesocarp (coir) and hard endocarp (shell), the
 * white kernel and coconut water being endosperm. Tomato, brinjal, banana
 * are berries; cucumber is a berry-like fruit (pepo); okra is a capsule.
 * False fruits: other parts besides the ovary form the fruit; NCERT names
 * apple, strawberry and cashew (thalamus). Apple's core is the ovary.
 * Strawberry: the red flesh is the swollen receptacle; each "pip" on the
 * surface is a tiny dry fruit (achene) with one seed. Cashew apple: swollen
 * flower stalk; the true fruit is the nut. Simple fruit: one ovary of one
 * flower. Aggregate: one flower with many separate carpels (custard apple,
 * strawberry, raspberry). Multiple (some books: composite) fruit: a whole
 * inflorescence (jackfruit, pineapple, mulberry, fig). Parthenocarpy: fruit
 * without fertilisation, seedless (banana; some greenhouse cucumbers).
 * Nix v. Hedden (US Supreme Court, 1893) ruled tomatoes vegetables for
 * customs duty.
 *
 * Every fruit drawing is built from generic shapes.
 */

type Entities = Record<string, Entity>;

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

/** A small green star of sepals (the cap on a tomato or brinjal). */
function cap(x: number, y: number, r: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i < 10; i++) {
		const a = ((-90 + 36 * i) * Math.PI) / 180;
		const rr = i % 2 ? r * 0.35 : r;
		pts.push(Math.round(x + rr * Math.cos(a)), Math.round(y + rr * Math.sin(a) * 0.6));
	}
	return pts;
}

// ── The six kitchen items (whole) ───────────────────────────────────────────
type Item = 'tomato' | 'okra' | 'brinjal' | 'cucumber' | 'banana' | 'strawberry';
const ITEMS: Item[] = ['tomato', 'okra', 'brinjal', 'cucumber', 'banana', 'strawberry'];
const NAMES: Record<Item, string> = {
	tomato: 'tomato',
	okra: 'okra (bhindi)',
	brinjal: 'brinjal',
	cucumber: 'cucumber',
	banana: 'banana',
	strawberry: 'strawberry'
};

function item(k: Item, x: number, y: number): Entities {
	switch (k) {
		case 'tomato':
			return {
				[`${k}B`]: polygon(ell(x, y + 5, 46, 42), { tone: 'error', fill: 0.5, width: 2 }),
				[`${k}C`]: polygon(cap(x, y - 36, 18), { tone: 'result', fill: 0.6, width: 1.5 })
			};
		case 'okra':
			return {
				[`${k}B`]: polygon(blade(x - 8, y - 55, x + 10, y + 65, 15), {
					tone: 'result',
					fill: 0.45,
					width: 2
				}),
				[`${k}R`]: segment(x - 6, y - 40, x + 8, y + 55, { tone: 'result', width: 1.2 }),
				[`${k}S`]: segment(x - 8, y - 55, x - 12, y - 70, { tone: 'result', width: 3 })
			};
		case 'brinjal':
			return {
				[`${k}B`]: polygon(ell(x, y + 12, 32, 52), { tone: 'unknown', fill: 0.5, width: 2 }),
				[`${k}C`]: polygon(cap(x, y - 38, 22), { tone: 'result', fill: 0.6, width: 1.5 }),
				[`${k}S`]: segment(x, y - 42, x, y - 62, { tone: 'result', width: 4 })
			};
		case 'cucumber':
			return {
				[`${k}B`]: polygon(ell(x, y + 5, 24, 62), { tone: 'result', fill: 0.4, width: 2 }),
				[`${k}D1`]: circle(x - 8, y - 20, 2.5, { tone: 'result', filled: true }),
				[`${k}D2`]: circle(x + 7, y + 10, 2.5, { tone: 'result', filled: true }),
				[`${k}D3`]: circle(x - 5, y + 35, 2.5, { tone: 'result', filled: true })
			};
		case 'banana': {
			const pts: number[] = [];
			for (let i = 0; i <= 12; i++) {
				const a = ((-55 + (110 * i) / 12) * Math.PI) / 180;
				pts.push(Math.round(x - 60 + 85 * Math.cos(a)), Math.round(y + 5 + 70 * Math.sin(a)));
			}
			for (let i = 12; i >= 0; i--) {
				const a = ((-50 + (100 * i) / 12) * Math.PI) / 180;
				pts.push(Math.round(x - 60 + 62 * Math.cos(a)), Math.round(y + 5 + 62 * Math.sin(a)));
			}
			return {
				[`${k}B`]: polygon(pts, { tone: 'given', fill: 0.55, width: 2 }),
				[`${k}S`]: segment(x - 11, y - 52, x - 4, y - 64, { tone: 'muted', width: 4 })
			};
		}
		case 'strawberry': {
			const out: Entities = {
				[`${k}B`]: polygon(
					[x - 38, y - 22, x + 38, y - 22, x + 32, y + 14, x, y + 55, x - 32, y + 14],
					{ tone: 'error', fill: 0.5, width: 2 }
				),
				[`${k}C`]: polygon(cap(x, y - 26, 26), { tone: 'result', fill: 0.6, width: 1.5 })
			};
			[
				[-20, -8],
				[0, -6],
				[20, -8],
				[-14, 14],
				[12, 14],
				[0, 34]
			].forEach(([dx, dy], i) => {
				out[`${k}A${i}`] = circle(x + dx!, y + dy!, 3, { tone: 'given', filled: true });
			});
			return out;
		}
	}
}

function lineup(verdicts?: string[]): Entities {
	const out: Entities = {
		ask: text(400, 50, verdicts ? 'To a botanist, all six are fruits' : 'Fruit or vegetable?', {
			size: 22
		})
	};
	ITEMS.forEach((k, i) => {
		const x = 80 + 128 * i;
		Object.assign(out, item(k, x, 200));
		out[`${k}N`] = text(x, 300, NAMES[k], { size: 15 });
		out[`${k}Q`] = verdicts
			? text(x, 330, verdicts[i]!, { size: 14, tone: 'accent', bold: false })
			: text(x, 340, '?', { size: 32, tone: 'unknown' });
	});
	return out;
}

// ── Step 2: flower to tomato ────────────────────────────────────────────────
function tomatoSection(cx: number, cy: number, r: number): Entities {
	const out: Entities = {
		tWall: polygon(ell(cx, cy, r, r * 0.92, 32), { tone: 'error', fill: 0.45, width: 2.5 }),
		tIn1: polygon(ell(cx - r * 0.38, cy, r * 0.33, r * 0.5), {
			tone: 'error',
			fill: 0.12,
			width: 1.5
		}),
		tIn2: polygon(ell(cx + r * 0.38, cy, r * 0.33, r * 0.5), {
			tone: 'error',
			fill: 0.12,
			width: 1.5
		})
	};
	for (const s of [-1, 1])
		for (let k = 0; k < 4; k++)
			out[`tS${s}${k}`] = polygon(ell(cx + s * r * 0.38, cy - r * 0.33 + k * r * 0.22, 6, 4, 10), {
				tone: 'given',
				fill: 0.8,
				width: 1
			});
	return out;
}

function flowerToTomato(): Entities {
	return {
		f: flower(200, 200, 'insect', {
			s: 0.6,
			highlight: ['ovary', 'ovule'],
			labels: ['ovary', 'ovule']
		}),
		arrow: segment(298, 210, 348, 210, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...tomatoSection(460, 210, 100),
		lW: segment(553, 170, 587, 130, { tone: 'muted', width: 1.2 }),
		tW: text(595, 130, 'fruit wall (pericarp)', { size: 15, anchor: 'start', tone: 'error' }),
		tW2: text(595, 152, 'was the ovary wall', { size: 15, anchor: 'start', bold: false }),
		lS: segment(504, 221, 587, 270, { tone: 'muted', width: 1.2 }),
		tS: text(595, 270, 'seeds', { size: 15, anchor: 'start', tone: 'given' }),
		tS2: text(595, 292, 'were the ovules', { size: 15, anchor: 'start', bold: false }),
		cap: text(460, 345, 'a tomato cut across', { size: 15, bold: false })
	};
}

// ── Step 3: more fruits in the kitchen ──────────────────────────────────────
function kitchenFruits(): Entities {
	const out: Entities = {
		okra: polygon([200, 120, 262, 165, 238, 238, 162, 238, 138, 165], {
			tone: 'result',
			fill: 0.3,
			width: 2.5
		}),
		okraT: text(200, 280, 'okra, cut across', { size: 15 })
	};
	for (let k = 0; k < 5; k++) {
		const a = ((-90 + 72 * k) * Math.PI) / 180;
		out[`ok${k}`] = circle(200 + 40 * Math.cos(a), 188 + 40 * Math.sin(a), 8, {
			tone: 'given',
			filled: true
		});
		out[`okw${k}`] = segment(
			200,
			188,
			200 + 62 * Math.cos(a + 0.63),
			188 + 62 * Math.sin(a + 0.63),
			{ tone: 'result', width: 1.2 }
		);
	}
	out.cuc = polygon(ell(450, 185, 75, 70), { tone: 'result', fill: 0.25, width: 2.5 });
	out.cucIn = polygon(ell(450, 185, 52, 48), { tone: 'result', fill: 0.1, width: 1 });
	for (let k = 0; k < 3; k++) {
		const a = ((-90 + 120 * k) * Math.PI) / 180;
		for (let j = 0; j < 2; j++)
			out[`cs${k}${j}`] = polygon(
				ell(
					450 + (22 + 14 * j) * Math.cos(a),
					185 + (22 + 14 * j) * Math.sin(a),
					6,
					4,
					10,
					(a * 180) / Math.PI
				),
				{
					tone: 'given',
					fill: 0.7,
					width: 1
				}
			);
	}
	out.cucT = text(450, 280, 'cucumber, cut across', { size: 15 });
	out.rule = panel(590, 110, 180, ['Grew from', 'the ovary?', 'Holds seeds?', '→ a fruit'], {
		size: 16,
		lineH: 30,
		highlight: 3
	});
	out.list = text(
		400,
		345,
		'Also fruits: chilli, pea pods, brinjal, and every grain of wheat and rice',
		{ size: 15, bold: false }
	);
	return out;
}

// ── Step 4: the fruit wall in three layers ──────────────────────────────────
function drupe(kind: 'mango' | 'coconut') {
	const mango = kind === 'mango';
	const cx = 260;
	const cy = 230;
	const out: Entities = mango
		? {
				skin: polygon(ell(cx, cy, 120, 160, 36), { tone: 'given', fill: 0.15, width: 4 }),
				flesh: polygon(ell(cx, cy, 112, 152, 36), { tone: 'given', fill: 0.45, width: 0 }),
				stone: polygon(ell(cx, cy + 5, 52, 100, 30), { tone: 'accent', fill: 0.35, width: 3 }),
				seedB: polygon(ell(cx, cy + 5, 30, 72, 24), { tone: 'result', fill: 0.3, width: 2 })
			}
		: {
				skin: polygon(ell(cx, cy, 140, 165, 36), { tone: 'result', fill: 0.1, width: 4 }),
				flesh: polygon(ell(cx, cy, 132, 157, 36), { tone: 'given', fill: 0.3, width: 0 }),
				stone: polygon(ell(cx, cy + 10, 82, 92, 30), { tone: 'accent', fill: 0.4, width: 4 }),
				seedB: polygon(ell(cx, cy + 10, 74, 84, 30), { tone: 'muted', fill: 0.05, width: 2 }),
				water: polygon(ell(cx, cy + 10, 56, 66, 24), { tone: 'blue', fill: 0.15, width: 0 })
			};
	if (!mango)
		for (let k = 0; k < 8; k++) {
			const y = cy - 150 + 6 * k;
			out[`fib${k}`] = segment(cx - 40 + 10 * k, y, cx - 30 + 10 * k, y + 14, {
				tone: 'accent',
				width: 1.2
			});
		}
	const rows: [string, string, [number, number], number][] = mango
		? [
				['epicarp: the skin', 'given', [cx + 118, cy - 40], 90],
				['mesocarp: the flesh you eat', 'given', [cx + 85, cy + 20], 170],
				['endocarp: the hard stone', 'accent', [cx + 50, cy + 30], 250],
				['seed inside the stone', 'result', [cx + 25, cy + 50], 330]
			]
		: [
				['epicarp: smooth outer skin', 'result', [cx + 138, cy - 30], 90],
				['mesocarp: fibrous husk (coir)', 'given', [cx + 110, cy + 40], 170],
				['endocarp: the hard shell', 'accent', [cx + 80, cy + 30], 250],
				['seed: kernel and water', 'blue', [cx + 40, cy + 30], 330]
			];
	rows.forEach(([t, tone, to, y], i) => {
		out[`l${i}`] = segment(to[0], to[1], 450, y, { tone: 'muted', width: 1.2 });
		out[`t${i}`] = text(458, y, t, { size: 15, anchor: 'start', tone: tone as 'given' });
	});
	out.cap = text(260, 425, mango ? 'a mango cut lengthways' : 'a coconut cut lengthways', {
		size: 15,
		bold: false
	});
	return { scene: { entities: out } };
}

// ── Step 5: banana, a berry ─────────────────────────────────────────────────
function bananaSection(): Entities {
	const out: Entities = {
		b: polygon(ell(220, 215, 110, 100, 3 * 12), { tone: 'given', fill: 0.3, width: 3 }),
		l1: segment(220, 215, 220, 118, { tone: 'given', width: 1.2 }),
		l2: segment(220, 215, 135, 265, { tone: 'given', width: 1.2 }),
		l3: segment(220, 215, 305, 265, { tone: 'given', width: 1.2 }),
		cap: text(220, 345, 'cultivated banana, cut across', { size: 15, bold: false }),
		dotL: segment(232, 196, 380, 160, { tone: 'muted', width: 1.2 }),
		dotT: text(388, 160, 'tiny dark specks: ovules that', { size: 15, anchor: 'start' }),
		dotT2: text(388, 182, 'never became seeds', { size: 15, anchor: 'start', bold: false }),
		wild: panel(
			400,
			230,
			360,
			[
				'Wild bananas are full of hard seeds',
				'Cultivated bananas form fruit',
				'without fertilisation: seedless'
			],
			{
				title: 'Parthenocarpy',
				size: 15,
				lineH: 30
			}
		)
	};
	[
		[220, 196],
		[205, 225],
		[236, 226]
	].forEach(([x, y], i) => {
		out[`dot${i}`] = circle(x!, y!, 4, { tone: 'ink', filled: true });
	});
	return out;
}

// ── Step 6: false fruits ────────────────────────────────────────────────────
function falseFruits(): Entities {
	const ax = 210;
	const ay = 215;
	const out: Entities = {
		apple: polygon(ell(ax, ay, 125, 115, 36), { tone: 'error', fill: 0.12, width: 3 }),
		flesh: polygon(ell(ax, ay, 117, 107, 36), { tone: 'given', fill: 0.2, width: 0 }),
		core: polygon(ell(ax, ay + 5, 40, 52, 20), {
			tone: 'result',
			fill: 0.15,
			width: 2,
			dashed: true
		}),
		stalk: segment(ax, ay - 110, ax + 6, ay - 140, { tone: 'accent', width: 4 }),
		coreL: segment(ax + 40, ay + 5, 360, 120, { tone: 'muted', width: 1.2 }),
		coreT: text(368, 120, 'core: the true fruit', { size: 15, anchor: 'start', tone: 'result' }),
		coreS: text(368, 142, '(from the ovary)', { size: 15, anchor: 'start', bold: false }),
		fleshL: segment(ax + 90, ay + 50, 360, 300, { tone: 'muted', width: 1.2 }),
		fleshT: text(368, 300, 'flesh: mostly the', { size: 15, anchor: 'start', tone: 'given' }),
		fleshS: text(368, 322, 'swollen thalamus', { size: 15, anchor: 'start', bold: false }),
		cap: text(ax, 380, 'an apple cut lengthways', { size: 15, bold: false })
	};
	[
		[ax - 14, ay - 10],
		[ax + 14, ay - 10],
		[ax - 10, ay + 22],
		[ax + 10, ay + 22]
	].forEach(([x, y], i) => {
		out[`as${i}`] = polygon(ell(x!, y!, 6, 9, 10), { tone: 'accent', fill: 0.7, width: 1 });
	});
	Object.assign(out, item('strawberry', 650, 200));
	out.stL = segment(653, 194, 700, 120, { tone: 'muted', width: 1.2 });
	out.stT = text(650, 98, 'each pip: a tiny true fruit', { size: 15, tone: 'given' });
	out.stB = text(650, 290, 'red flesh: the', { size: 15, tone: 'error' });
	out.stB2 = text(650, 312, 'swollen receptacle', { size: 15, bold: false });
	out.note = text(
		400,
		415,
		'Fruits that grow partly from other flower parts are called false fruits',
		{ size: 15, tone: 'accent' }
	);
	return out;
}

// ── Step 7: simple, aggregate, multiple ─────────────────────────────────────
function threeKinds(): Entities {
	const out: Entities = {};
	const cols = [
		{ x: 140, title: 'simple', sub: 'one flower, one ovary', ex: 'mango, tomato, pea' },
		{
			x: 400,
			title: 'aggregate',
			sub: 'one flower, many separate carpels',
			ex: 'custard apple, strawberry'
		},
		{ x: 660, title: 'multiple', sub: 'many flowers join', ex: 'jackfruit, pineapple, fig' }
	];
	cols.forEach((c, i) => {
		out[`h${i}`] = text(c.x, 60, c.title, { size: 20, tone: 'accent' });
		out[`s${i}`] = text(c.x, 88, c.sub, { size: 14, bold: false });
		out[`e${i}`] = text(c.x, 400, c.ex, { size: 15 });
	});
	// Simple: one flower with one carpel → one fruit.
	out.sRec = polygon(ell(140, 180, 40, 12), { tone: 'result', fill: 0.3, width: 2 });
	out.sCar = polygon(ell(140, 150, 16, 24), { tone: 'teal', fill: 0.3, width: 2 });
	out.sArrow = segment(140, 200, 140, 245, { tone: 'muted', width: 2, arrow: 'end' });
	out.sFruit = polygon(ell(140, 305, 45, 55), { tone: 'given', fill: 0.45, width: 2.5 });
	// Aggregate: one receptacle, many small carpels → a cluster of fruitlets.
	out.aRec = polygon(ell(400, 180, 55, 12), { tone: 'result', fill: 0.3, width: 2 });
	for (let k = 0; k < 6; k++)
		out[`aCar${k}`] = polygon(ell(355 + 18 * k, 155, 7, 14, 10), {
			tone: 'teal',
			fill: 0.3,
			width: 1.5
		});
	out.aArrow = segment(400, 200, 400, 245, { tone: 'muted', width: 2, arrow: 'end' });
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 4; c++)
			out[`aF${r}${c}`] = circle(370 + 20 * c + (r % 2) * 10 - 5, 280 + 22 * r, 11, {
				tone: 'result',
				filled: true
			});
	// Multiple: a stalk of many flowers → one big fruit.
	out.mAxis = segment(660, 120, 660, 210, { tone: 'result', width: 3 });
	for (let k = 0; k < 4; k++)
		for (const s of [-1, 1])
			out[`mFl${k}${s}`] = circle(660 + s * 14, 128 + 22 * k, 8, { tone: 'error', filled: true });
	out.mArrow = segment(660, 215, 660, 245, { tone: 'muted', width: 2, arrow: 'end' });
	out.mFruit = polygon(ell(660, 315, 55, 65), { tone: 'result', fill: 0.3, width: 2.5 });
	for (let r = 0; r < 5; r++)
		for (let c = 0; c < 4; c++) {
			const x = 630 + 20 * c + (r % 2) * 10 - 5;
			const y = 270 + 22 * r;
			if (Math.hypot((x - 660) / 50, (y - 315) / 60) < 0.95)
				out[`mS${r}${c}`] = circle(x, y, 3, { tone: 'result', filled: true });
		}
	return out;
}

// ── Step 8: kitchen words and botany words ──────────────────────────────────
function words(): Entities {
	return {
		t: table(
			100,
			70,
			[
				['Food', 'In the kitchen', 'To a botanist'],
				['tomato, okra, brinjal', 'vegetable', 'fruit'],
				['potato', 'vegetable', 'stem (tuber)'],
				['carrot', 'vegetable', 'root'],
				['spinach, cabbage', 'vegetable', 'leaves'],
				['cauliflower', 'vegetable', 'flower buds'],
				['apple', 'fruit', 'false fruit']
			],
			{ colW: [220, 180, 200], rowH: 40, header: true, size: 15, highlightRow: 1 }
		),
		note: text(400, 385, '“Fruit” is a botany word. “Vegetable” is a kitchen word.', {
			size: 17,
			tone: 'accent'
		})
	};
}

const VERDICTS = ['berry', 'capsule', 'berry', 'berry-like', 'berry', 'false fruit'];

const lesson: LessonInput = {
	id: 'fruits',
	title: 'What is a fruit? Tomato yes, strawberry not quite',
	summary:
		'To a botanist, tomato, okra and cucumber are fruits, a banana is a berry and a strawberry is not a berry at all. Learn what makes a fruit a fruit, and the kinds of fruit hiding in your kitchen.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['fertilisation-in-flowers'],
	metrics: [],
	goals: [
		{ text: 'Define a fruit as a ripened ovary', step: 2 },
		{ text: 'Name the three layers of the pericarp', step: 4 },
		{ text: 'Explain false fruits and parthenocarpy', step: 6 },
		{ text: 'Tell simple, aggregate and multiple fruits apart', step: 7 }
	],
	steps: [
		{
			short: 'Six from the market',
			chapter: 'problem',
			title: 'Fruit or vegetable?',
			body: [
				'A tomato, okra, a brinjal, a cucumber, a banana and a strawberry. In the kitchen, the first four are vegetables and the last two are fruits.',
				'A botanist says all four “vegetables” are fruits, a banana is a berry, and a strawberry is not a berry at all. <b>What does a botanist mean by a fruit?</b>'
			],
			changes: ['+ six items from the market, each with a “?”'],
			scene: { entities: lineup() }
		},
		{
			short: 'Ovary to fruit',
			chapter: 'explore',
			title: 'A fruit is a ripened ovary',
			body: [
				'After fertilisation, the ovules in a flower’s ovary become seeds, and the ovary swells around them. To a botanist, that ripened ovary is the <b>fruit</b>.',
				'Cut a tomato across: the thick wall was the ovary wall, now called the <b>pericarp</b> (<i>peri</i> = around, <i>carp</i> = fruit), and the seeds sit in the chambers inside.'
			],
			changes: [
				'− lineup',
				'+ a flower with its ovary highlighted',
				'+ a tomato cut across, labelled'
			],
			scene: { entities: flowerToTomato() }
		},
		{
			short: 'Kitchen fruits',
			chapter: 'insight',
			title: 'A quick test',
			body: [
				'Ask two questions. Did it grow from the ovary of a flower? Does it hold the seeds, or did it once? If yes, it is a fruit.',
				'Okra, cucumber, brinjal, chilli and pea pods pass easily. So does every grain of wheat or rice: each is a tiny dry fruit with one seed inside.'
			],
			changes: ['− tomato', '+ okra and cucumber cut across, full of seeds', '+ panel: the test'],
			scene: { entities: kitchenFruits() }
		},
		{
			short: 'The fruit wall',
			chapter: 'explore',
			title: 'Three layers of the fruit wall',
			body: [
				'The pericarp often has three layers: an outer <b>epicarp</b>, a middle <b>mesocarp</b> and an inner <b>endocarp</b>. In a mango, they are the skin, the juicy flesh, and the hard stone around the seed.',
				'A coconut has the same plan, but its mesocarp is dry fibre, the coir, and its endocarp is the hard shell. The white kernel and the coconut water belong to the seed. Fruits with a stony endocarp are called <b>drupes</b>.'
			],
			changes: [
				'− okra and cucumber',
				'+ a fruit cut lengthways, its layers labelled',
				'+ switch: mango or coconut'
			],
			interact: {
				kind: 'toggle',
				key: 'fruit',
				label: 'Fruit',
				value: 'mango',
				options: [
					{ value: 'mango', label: 'Mango' },
					{ value: 'coconut', label: 'Coconut' }
				]
			},
			scene: drupe('mango').scene,
			live: (v) => drupe(String(v.fruit) === 'coconut' ? 'coconut' : 'mango')
		},
		{
			short: 'Banana, a berry',
			chapter: 'explore',
			title: 'Why a banana is a berry',
			body: [
				'To a botanist, a <b>berry</b> is a fleshy fruit from one ovary, with no stone, and usually several seeds. Tomato, brinjal and grape are berries. So is a banana.',
				'But where are a banana’s seeds? Wild bananas are full of hard seeds. Cultivated bananas form their fruit without fertilisation, so their ovules never become seeds; the tiny dark specks are what is left of them. Fruit made without fertilisation is called <b>parthenocarpy</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Seedless bananas cannot be grown from seed, so farmers plant shoots that sprout from the base of a banana plant.'
			},
			changes: ['− mango', '+ a banana cut across', '+ panel: wild and cultivated bananas'],
			scene: { entities: bananaSection() }
		},
		{
			short: 'False fruits',
			chapter: 'explore',
			title: 'Apple and strawberry: not only ovary',
			body: [
				'Cut an apple lengthways. The papery core with the pips was the ovary: that is the true fruit. Most of the flesh you eat grew from the <b>thalamus</b> (receptacle) around it.',
				'In a strawberry the red flesh is the swollen receptacle, and each little “pip” on the surface is a tiny true fruit with one seed. In a cashew, the juicy “apple” is the swollen flower stalk and thalamus; the true fruit is the nut hanging below it. These are <b>false fruits</b>.'
			],
			changes: ['− banana', '+ an apple cut lengthways', '+ a strawberry, labelled'],
			scene: { entities: falseFruits() }
		},
		{
			short: 'Three kinds',
			chapter: 'explore',
			title: 'One ovary, many carpels, or many flowers',
			body: [
				'A <b>simple fruit</b> grows from the ovary of one flower: mango, tomato, a pea pod. An <b>aggregate fruit</b> grows from one flower with many separate carpels, each making a small fruitlet: custard apple (sitaphal), strawberry.',
				'A <b>multiple fruit</b> grows from a whole cluster of flowers that join into one: jackfruit, pineapple, mulberry, fig. Some books call these <b>composite fruits</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Each bulb you eat in a jackfruit comes from a separate flower. The thin strands between them are flowers that were not fertilised.'
			},
			changes: ['− apple and strawberry', '+ three columns: simple, aggregate, multiple'],
			scene: { entities: threeKinds() }
		},
		{
			short: 'Two languages',
			chapter: 'insight',
			title: 'Fruit is botany; vegetable is cooking',
			body: [
				'“Vegetable” is not a botanical group. In the kitchen it means a savoury plant food, and it can be a root (carrot), a stem (potato), leaves (spinach), flower buds (cauliflower) or a fruit (tomato).',
				'Courts have argued about it. In 1893 the US Supreme Court ruled that tomatoes count as vegetables for import tax, because that is how people cook them, while agreeing that botanically they are fruits.'
			],
			callout: {
				kind: 'warn',
				text: '“Fruit” and “vegetable” are not opposites. A tomato can be a fruit to a botanist and a vegetable to a cook; both are right in their own language.'
			},
			changes: ['− three kinds', '+ table: kitchen words and botany words'],
			scene: { entities: words() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The six, sorted',
			body: [
				'Tomato, brinjal and banana are berries. Cucumber is a berry-like fruit with a tough rind. Okra is a <b>capsule</b>, a fruit that dries and splits open when ripe.',
				'And the strawberry? Its flesh is the swollen receptacle and its true fruits are the pips, so it is a false fruit and an aggregate fruit, and not a berry at all.'
			],
			changes: ['~ the six items return, each with its botanical name'],
			scene: { entities: lineup(VERDICTS) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>fruit</b> is a ripened <b>ovary</b>; its wall is the <b>pericarp</b> (<b>epicarp</b>, <b>mesocarp</b>, <b>endocarp</b>).</li><li>Mango and coconut are <b>drupes</b> (stony endocarp); tomato and banana are <b>berries</b>.</li><li><b>False fruits</b> grow partly from other parts, such as the <b>thalamus</b> (apple, strawberry) or the flower stalk (cashew).</li><li><b>Simple</b> (one ovary), <b>aggregate</b> (many carpels of one flower), <b>multiple</b> or composite (many flowers: jackfruit).</li><li><b>Parthenocarpy</b>: fruit without fertilisation, so no seeds (banana).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why fruits and seeds travel, and how a coconut crossed an ocean.'
			},
			changes: ['~ the mango and its layers'],
			scene: drupe('mango').scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A pea pod, with peas inside, is best described as…',
			choices: [
				{ text: 'a vegetable, so not a fruit' },
				{ text: 'a fruit, with the peas as its seeds', correct: true },
				{ text: 'a seed, with the peas as its cotyledons' },
				{ text: 'a leaf folded round some seeds' }
			],
			explain: 'The pod grew from the ovary of a pea flower and holds the seeds, so it is a fruit.'
		},
		{
			kind: 'choice',
			question: 'In a mango, which part is the endocarp?',
			choices: [
				{ text: 'The skin' },
				{ text: 'The juicy flesh' },
				{ text: 'The hard stone around the seed', correct: true }
			],
			explain:
				'The mango’s fruit wall is skin (epicarp), flesh (mesocarp) and the hard stone (endocarp).'
		},
		{
			kind: 'choice',
			question: 'Why is an apple called a false fruit?',
			choices: [
				{ text: 'It has no seeds' },
				{ text: 'Most of its flesh grows from the thalamus, not the ovary', correct: true },
				{ text: 'It ripens after it is picked' },
				{ text: 'It grows from many flowers joined together' }
			],
			explain:
				'Only the core comes from the ovary; most of the flesh comes from the thalamus around it.'
		},
		{
			kind: 'choice',
			question:
				'A pineapple grows from a whole cluster of flowers that join together. What kind of fruit is it?',
			choices: [
				{ text: 'A multiple fruit', correct: true },
				{ text: 'An aggregate fruit' },
				{ text: 'A simple fruit' }
			],
			explain:
				'Many flowers joining into one fruit make a multiple (composite) fruit; an aggregate comes from one flower.'
		}
	]
};

export default lesson;
