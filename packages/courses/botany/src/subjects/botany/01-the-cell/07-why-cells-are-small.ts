import type { Entity } from '@dfs/engine';
import { cell, leafSection } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 01, why-cells-are-small.
 * Cubes: side n cm has surface 6n² cm², volume n³ cm³, ratio 6/n per cm:
 * 1 → 6 : 1, 2 → 24 : 8 = 3, 3 → 54 : 27 = 2, 4 → 96 : 64 = 1.5,
 * 10 → 600 : 1000 = 0.6. Cutting a 2 cm cube into eight 1 cm cubes:
 * surface 24 → 8 × 6 = 48 cm², volume stays 8 cm³.
 * Diffusion times (python3): t ≈ x² / (2D), oxygen in water
 * D ≈ 2 × 10⁻⁹ m²/s: 10 µm → 0.025 s; 1 mm → 250 s ≈ 4 min;
 * 1 cm → 25 000 s ≈ 7 h. Given as "roughly".
 * NCERT Class 11 ch. 8: smallest cells Mycoplasma, about 0.3 µm; largest
 * isolated single cell, the ostrich egg. Acetabularia: one cell a few cm
 * tall (sizes vary by species, so only "a few centimetres" is given).
 * Built from generic shapes: oblique cubes, the football, Acetabularia and
 * the egg.
 */

type Entities = Record<string, Entity>;

// ── Oblique cube drawing ────────────────────────────────────────────────────
const DX = 0.5;
const DY = 0.35;

function cubeFaces(
	id: string,
	ox: number,
	oy: number,
	x: number,
	y: number,
	z: number,
	u: number,
	tone: 'result' | 'given' = 'result'
): Entities {
	const S = (px: number, py: number, pz: number) => [ox + px + pz * DX, oy - py - pz * DY];
	const face = (...pts: number[][]) => pts.flat();
	return {
		[`${id}f`]: polygon(face(S(x, y, z), S(x + u, y, z), S(x + u, y + u, z), S(x, y + u, z)), {
			tone,
			fill: 0.28,
			width: 2
		}),
		[`${id}t`]: polygon(
			face(S(x, y + u, z), S(x + u, y + u, z), S(x + u, y + u, z + u), S(x, y + u, z + u)),
			{ tone, fill: 0.14, width: 2 }
		),
		[`${id}r`]: polygon(
			face(S(x + u, y, z), S(x + u, y, z + u), S(x + u, y + u, z + u), S(x + u, y + u, z)),
			{ tone, fill: 0.4, width: 2 }
		)
	};
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	const out: Entities = {
		ball: circle(250, 215, 120, { tone: 'muted', filled: true }),
		patch: polygon([250, 175, 288, 203, 274, 248, 226, 248, 212, 203], { tone: 'ink', fill: 0.5 }),
		ballL: text(250, 370, 'a football: about 22 cm across', { size: 16 }),
		dot: circle(560, 215, 3, { tone: 'result', filled: true }),
		dotP: segment(565, 220, 600, 260, { tone: 'muted', width: 1.2 }),
		dotL: text(610, 280, 'a typical leaf cell: 0.05 mm', { size: 16 }),
		ask: text(560, 120, 'one cell as big as a ball?', { size: 18, tone: 'unknown' })
	};
	return out;
}

// ── Step 2: the cube slider ─────────────────────────────────────────────────
function cubes(nRaw: number) {
	const n = Math.max(1, Math.min(4, Math.round(nRaw)));
	const u = 40 * n;
	const sa = 6 * n * n;
	const v = n * n * n;
	const ratio = sa / v;
	const fmt = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(1));
	return {
		scene: {
			entities: {
				...cubeFaces('c', 120, 340, 0, 0, 0, u),
				side: text(120 + u / 2, 370, `${n} cm`, { size: 17 }),
				work: panel(
					440,
					90,
					320,
					[
						`surface: $6 \\times ${n} \\times ${n} = ${sa}$ cm²`,
						`volume: $${n} \\times ${n} \\times ${n} = ${v}$ cm³`,
						`surface ÷ volume = ${fmt(ratio)}`
					],
					{ title: `A ${n} cm cube`, size: 17, highlight: 2 }
				)
			}
		},
		metrics: { ratio: `${fmt(ratio)} cm² per cm³`, time: '?' }
	};
}

// ── Step 3: the table ───────────────────────────────────────────────────────
function ratioTable(): Entities {
	return {
		t: table(
			130,
			70,
			[
				['side', 'surface', 'volume', 'surface ÷ volume'],
				['1 cm', '6 cm²', '1 cm³', '6'],
				['2 cm', '24 cm²', '8 cm³', '3'],
				['3 cm', '54 cm²', '27 cm³', '2'],
				['10 cm', '600 cm²', '1000 cm³', '0.6']
			],
			{ colW: [110, 130, 140, 160], rowH: 46, header: true, size: 17, highlightCol: 3 }
		),
		rule: text(
			400,
			340,
			'double the size: twice the length, four times the surface, eight times the volume',
			{
				size: 15
			}
		),
		rule2: text(400, 380, 'the bigger the cell, the less surface for each bit inside', {
			size: 17,
			tone: 'accent'
		})
	};
}

// ── Step 4: everything crosses the surface ──────────────────────────────────
function traffic(): Entities {
	return {
		pc: cell(400, 215, 'plant', { s: 0.85, detail: 'simple', highlight: ['membrane', 'wall'] }),
		inCO2: segment(160, 120, 255, 150, { arrow: 'end', tone: 'muted', width: 3 }),
		inCO2L: text(140, 100, '$\\ce{CO2}$ in', { size: 16 }),
		inW: segment(160, 310, 255, 280, { arrow: 'end', tone: 'blue', width: 3 }),
		inWL: text(140, 335, 'water and minerals in', { size: 16, tone: 'blue' }),
		outO2: segment(545, 150, 640, 120, { arrow: 'end', tone: 'error', width: 3 }),
		outO2L: text(665, 100, '$\\ce{O2}$ out', { size: 16, tone: 'error' }),
		outS: segment(545, 280, 640, 310, { arrow: 'end', tone: 'given', width: 3 }),
		outSL: text(660, 335, 'sugar out', { size: 16, tone: 'given' }),
		all: text(400, 40, 'everything in or out crosses the surface', { size: 18 })
	};
}

// ── Step 5: diffusion slows with distance ───────────────────────────────────
function distance(): Entities {
	return {
		t: table(
			150,
			80,
			[
				['distance', 'time for oxygen, roughly'],
				['10 µm (one cell)', 'a few hundredths of a second'],
				['1 mm', 'about 4 minutes'],
				['1 cm', 'about 7 hours']
			],
			{ colW: [200, 300], rowH: 48, header: true, size: 17 }
		),
		rule: text(400, 320, 'twice as far → four times as long', { size: 19, tone: 'accent' }),
		note: text(400, 365, 'oxygen diffusing through water', { size: 15, bold: false })
	};
}

// ── Step 6: cut the cube ────────────────────────────────────────────────────
function cut(apart: boolean) {
	const u = 60;
	const g = apart ? 40 : 0;
	const out: Entities = {};
	const order: [number, number, number][] = [];
	for (const k of [1, 0]) for (const j of [0, 1]) for (const i of [0, 1]) order.push([i, j, k]);
	for (const [i, j, k] of order)
		Object.assign(
			out,
			cubeFaces(
				`q${i}${j}${k}`,
				110,
				340,
				i * (u + g),
				j * (u + g),
				k * (u + g),
				u,
				apart ? 'given' : 'result'
			)
		);
	out.work = panel(
		470,
		110,
		290,
		apart
			? ['eight 1 cm cubes', 'volume: 8 cm³ (same)', 'surface: $8 \\times 6 = 48$ cm²', 'ratio: 6']
			: ['one 2 cm cube', 'volume: 8 cm³', 'surface: 24 cm²', 'ratio: 3'],
		{ title: apart ? 'Cut into eight' : 'One block', size: 17, highlight: 2 }
	);
	return {
		scene: { entities: out },
		metrics: {
			ratio: apart ? '6 cm² per cm³' : '3 cm² per cm³',
			time: 'grows with distance²'
		}
	};
}

// ── Step 7: plant tricks ────────────────────────────────────────────────────
function tricks(): Entities {
	return {
		ls: leafSection(205, 200, { s: 0.5, label: 'a leaf: thin, with air spaces' }),
		pc: cell(590, 190, 'plant', {
			s: 0.6,
			detail: 'simple',
			highlight: ['vacuole', 'cytoplasm'],
			label: 'cytoplasm: a thin layer'
		}),
		many: text(
			400,
			390,
			'and a big plant is many small cells, with pipes to carry water and food',
			{
				size: 15
			}
		)
	};
}

// ── Step 8: the exceptions ──────────────────────────────────────────────────
function exceptions(): Entities {
	return {
		cap: polygon([90, 110, 130, 85, 170, 80, 210, 85, 250, 110, 170, 120], {
			tone: 'result',
			fill: 0.4
		}),
		stalk: segment(170, 120, 170, 300, { tone: 'result', width: 5 }),
		root: polygon([170, 300, 150, 320, 160, 330, 170, 318, 182, 332, 192, 318], {
			tone: 'result',
			fill: 0.3
		}),
		acetL: text(170, 360, 'Acetabularia, an alga:', { size: 15 }),
		acetL2: text(170, 384, 'one cell, a few cm tall', { size: 15 }),
		egg: polygon(
			Array.from({ length: 16 }, (_, k) => {
				const a = (k / 16) * 2 * Math.PI;
				return [430 + 75 * Math.cos(a), 205 + 95 * Math.sin(a) * (Math.sin(a) < 0 ? 1.08 : 0.95)];
			}).flat(),
			{ tone: 'given', fill: 0.15 }
		),
		yolk: circle(430, 215, 48, { tone: 'given', filled: true }),
		eggL: text(430, 340, 'ostrich egg yolk: one cell,', { size: 15 }),
		eggL2: text(430, 364, 'mostly stored food', { size: 15 }),
		myco: circle(660, 205, 2.5, { tone: 'ink', filled: true }),
		mycoP: segment(663, 210, 680, 250, { tone: 'muted', width: 1.2 }),
		mycoL: text(660, 280, 'Mycoplasma: 0.3 µm,', { size: 15 }),
		mycoL2: text(660, 304, 'the smallest cells', { size: 15 }),
		note: text(400, 40, 'not to scale', { size: 14, bold: false })
	};
}

function recapScene(): Entities {
	return {
		...cubeFaces('r', 90, 330, 0, 0, 0, 120),
		r1: text(530, 130, 'bigger → less surface per volume', { size: 18 }),
		r2: text(530, 180, 'diffusion is slow over distance', { size: 18 }),
		r3: text(530, 230, 'so cells stay small, flat or thin', { size: 18 }),
		r4: text(530, 280, 'big living things are many cells', { size: 18, tone: 'result' })
	};
}

const DONE = { ratio: 'falls as size grows', time: 'grows with distance²' };

const lesson: LessonInput = {
	id: 'why-cells-are-small',
	title: 'Why cells are small',
	summary:
		'Why is a single-celled creature almost never the size of a football? Compare surface with volume, see how slowly diffusion works over long distances, and find out how big living things get around the problem.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['diffusion-and-osmosis'],
	metrics: [
		{ key: 'ratio', label: 'Surface ÷ volume' },
		{ key: 'time', label: 'Diffusion time' }
	],
	goals: [
		{ text: 'Work out surface area and volume for a cube', step: 2 },
		{ text: 'Explain why surface ÷ volume falls as size grows', step: 3 },
		{ text: 'Explain why diffusion limits cell size', step: 5 },
		{ text: 'Show how dividing a block raises its surface', step: 6 },
		{ text: 'Describe how plants and giant cells cope', step: 8 }
	],
	steps: [
		{
			short: 'A giant cell?',
			chapter: 'problem',
			title: 'Why is a cell almost never as big as a football?',
			body: [
				'A football is about 22 cm across. A typical leaf cell is about 0.05 mm, more than 4000 times smaller. Elephants and banyan trees are huge, but their cells are about the same size as a mouse’s or a herb’s.',
				'There are living things made of just one cell. <b>So why are almost none of them as big as a football?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The answer is not about strength or food. It is about geometry: how surface and volume grow.'
			},
			changes: ['+ a football and a leaf cell (the dot)', '+ the question'],
			metrics: { ratio: '?', time: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Grow a cube',
			chapter: 'explore',
			title: 'Surface and volume grow at different speeds',
			body: [
				'Think of a cell as a cube. Drag the slider to make it bigger. Its <b>surface area</b> is six square faces: $6 \\times \\text{side} \\times \\text{side}$. Its <b>volume</b> is $\\text{side} \\times \\text{side} \\times \\text{side}$.',
				'Watch the last line. At 1 cm the cube has 6 cm² of surface for each cm³ inside. At 4 cm it has only 1.5. The volume grows faster than the surface.'
			],
			callout: {
				kind: 'tip',
				text: 'Real cells are not cubes, but every shape behaves the same way: grow it, and its inside outgrows its outside.'
			},
			changes: ['− the ball', '+ a cube and its sums', '+ slider: side length'],
			metrics: cubes(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Side (cm)', min: 1, max: 4, step: 1, value: 1 }]
			},
			scene: cubes(1).scene,
			live: (v) => cubes(Number(v.n) || 1)
		},
		{
			short: 'The ratio falls',
			chapter: 'derive',
			title: 'Bigger means less surface for each bit inside',
			body: [
				'Put the numbers side by side. Each time the side doubles, the surface becomes 4 times bigger but the volume 8 times bigger.',
				'So the <b>surface area to volume ratio</b> falls as anything grows: 6 for a 1 cm cube, 3 for 2 cm, 0.6 for 10 cm. A big cell has much less surface for every bit of living stuff inside it.'
			],
			callout: {
				kind: 'tip',
				text: 'For a cube, surface ÷ volume = 6 ÷ side. Halve the side and the ratio doubles.'
			},
			changes: ['− the cube', '+ a table for four cubes'],
			metrics: { ratio: 'falls as size grows', time: '?' },
			scene: { entities: ratioTable() }
		},
		{
			short: 'Through the surface',
			chapter: 'insight',
			title: 'Everything must cross the surface',
			body: [
				'A leaf cell needs a steady supply of carbon dioxide, water and minerals, and must pass out oxygen and the sugar it makes. All of it has to cross its <b>cell membrane</b>.',
				'The <b>volume</b> decides how much the cell needs; the <b>surface</b> decides how fast it can be supplied. Grow too big, and the surface cannot keep up.'
			],
			callout: {
				kind: 'insight',
				text: 'Leaf cells also take in oxygen for respiration, day and night; in bright light they make more oxygen than they use, so the net flow is out.'
			},
			changes: ['− the table', '+ a leaf cell with materials going in and out'],
			metrics: { ratio: 'falls as size grows', time: '?' },
			scene: { entities: traffic() }
		},
		{
			short: 'Diffusion is slow',
			chapter: 'derive',
			title: 'Diffusion is fast over short distances only',
			body: [
				'Inside a cell, most substances move by <b>diffusion</b>. Over the width of one cell that is very quick. But the time grows with the <b>square</b> of the distance: twice as far takes four times as long.',
				'Oxygen spreads through water across a cell in a few hundredths of a second, across 1 mm in about 4 minutes, and across 1 cm in about 7 hours. The middle of a football-sized cell would starve long before supplies arrived.'
			],
			callout: {
				kind: 'warn',
				text: 'These times are rough, for oxygen in still water. Real cytoplasm is crowded, so it is slower still, and many cells help by stirring their cytoplasm round.'
			},
			changes: ['− the cell', '+ a table of distance and diffusion time'],
			metrics: { ratio: 'falls as size grows', time: 'grows with distance²' },
			scene: { entities: distance() }
		},
		{
			short: 'Many small cells',
			chapter: 'explore',
			title: 'Cut it up and the surface doubles',
			body: [
				'Switch from one block to eight. A 2 cm cube has 8 cm³ of volume and 24 cm² of surface. Cut it into eight 1 cm cubes: the volume is still 8 cm³, but the surface is now <b>48 cm²</b>, twice as much.',
				'This is why big living things are not giant cells but <b>many small cells</b>. Each cell is close to its own supply, and the total surface is enormous.'
			],
			callout: {
				kind: 'insight',
				text: 'Being many cells also lets a body divide the work: some cells photosynthesise, some carry water, some store food.'
			},
			changes: ['− the table', '+ a 2 cm block', '+ switch: one block or eight cubes'],
			metrics: cut(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'cut',
				label: 'Block',
				value: 'whole',
				options: [
					{ value: 'whole', label: 'One block' },
					{ value: 'apart', label: 'Cut into eight' }
				]
			},
			scene: cut(false).scene,
			live: (v) => cut(String(v.cut) === 'apart')
		},
		{
			short: 'Plant tricks',
			chapter: 'insight',
			title: 'How plants keep distances short',
			body: [
				'A leaf is <b>thin and flat</b>, with air spaces between its cells, so no cell is far from the air. Roots grow millions of fine <b>root hairs</b> that add a huge surface for taking in water.',
				'Inside, a plant cell’s big <b>vacuole</b> pushes the living cytoplasm into a <b>thin layer</b> next to the membrane, so its chemistry is close to the surface. And a big plant moves water and food over long distances in pipes, not by diffusion.'
			],
			callout: {
				kind: 'tip',
				text: 'Those pipes are the xylem (water) and phloem (food), which you will meet in later modules.'
			},
			changes: ['− the cubes', '+ a leaf section and a plant cell, the vacuole picked out'],
			metrics: DONE,
			scene: { entities: tricks() }
		},
		{
			short: 'Giants and dwarfs',
			chapter: 'insight',
			title: 'The record holders',
			body: [
				'A few cells break the rule, each with a trick. The sea alga <i>Acetabularia</i> is a single cell a few centimetres tall. Most of it is a watery vacuole, so its living cytoplasm is a thin layer, and it streams to carry materials along. Seaweeds such as <i>Caulerpa</i> go further: one cell with many nuclei, which can be over a metre long but stays thin all over.',
				'NCERT names the <b>ostrich egg</b> as the largest isolated single cell. Strictly, the cell is the yolk; the white and shell are added around it. Nearly all of the yolk is stored food, which needs no oxygen; the living part is tiny. At the other end, <i>Mycoplasma</i> bacteria, about <b>0.3 µm</b>, are the smallest cells known.'
			],
			callout: {
				kind: 'warn',
				text: 'A big egg is not a big working cell. Only a small region of it is busy with life; the rest is a food store for the growing embryo.'
			},
			changes: [
				'− the leaf and cell',
				'+ Acetabularia, an ostrich egg and Mycoplasma (not to scale)'
			],
			metrics: DONE,
			scene: { entities: exceptions() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>As anything grows, its <b>surface area to volume ratio</b> falls: a 1 cm cube has 6, a 2 cm cube 3.</li><li>A cell’s supplies and wastes all cross its surface, and <b>diffusion</b> is fast only over short distances.</li><li>So cells stay <b>small</b>, or become flat, thin or long; big organisms are <b>many cells</b> with transport systems.</li><li>Exceptions: <i>Acetabularia</i> (one cell, a few cm), the <b>ostrich egg</b> (largest isolated single cell, mostly food); smallest: <i>Mycoplasma</i>, about 0.3 µm.</li><li>A football-sized cell could not supply its middle by diffusion.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: the plant kingdom, from algae to flowering plants.'
			},
			changes: ['− the record holders', '+ one cube and the four ideas'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A cube-shaped cell model has sides of 4 cm. What is its surface area divided by its volume (in cm² per cm³)?',
			answer: 1.5,
			tolerance: 0.01,
			explain:
				'Surface $6 \\times 4 \\times 4 = 96$ cm², volume $4 \\times 4 \\times 4 = 64$ cm³, and 96 ÷ 64 = 1.5.'
		},
		{
			kind: 'choice',
			question: 'A root hair is a long, thin outgrowth of one root cell. What does its shape do?',
			choices: [
				{ text: 'Makes the cell stronger so it can push through soil' },
				{ text: 'Adds a large surface for taking in water and minerals', correct: true },
				{ text: 'Stores food for the root' },
				{ text: 'Lets the cell photosynthesise underground' }
			],
			explain:
				'A long, thin shape gives a lot of surface for a small volume, so water and minerals are absorbed quickly.'
		},
		{
			kind: 'choice',
			question:
				'Substance X takes 1 second to diffuse to the centre of a cell. About how long would it take in a cell twice as wide?',
			choices: [
				{ text: '1 second' },
				{ text: '2 seconds' },
				{ text: '4 seconds', correct: true },
				{ text: '8 seconds' }
			],
			explain:
				'Diffusion time grows with the square of the distance, so twice the distance takes about four times as long.'
		},
		{
			kind: 'choice',
			question: 'Why does a large tree need xylem and phloem, while a single small cell does not?',
			choices: [
				{ text: 'Large trees have no cell membranes' },
				{
					text: 'Over long distances diffusion is far too slow, so materials must be carried',
					correct: true
				},
				{ text: 'Small cells do not need water' },
				{ text: 'Diffusion only works in animals' }
			],
			explain:
				'Diffusion is quick over a cell’s width but takes hours over centimetres, so big plants need transport pipes.'
		}
	]
};

export default lesson;
