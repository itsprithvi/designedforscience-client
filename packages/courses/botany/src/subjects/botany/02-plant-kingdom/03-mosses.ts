import type { Entity, Tone } from '@dfs/engine';
import { lifeCycle } from '@dfs/kit-bio-2d';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 02, mosses.
 * A moss shoot (gametophyte) is drawn from lines and lens-shaped leaves;
 * the sporophyte (foot hidden in the tip, seta, capsule) grows on top of a
 * female shoot. Gametophyte green (`result`), sporophyte brown (`accent`),
 * water `blue`.
 *
 * Facts (NCERT Class 11 ch. 3, “Bryophytes”): “amphibians of the plant
 * kingdom”; damp, humid, shaded places; no true roots, stems or leaves;
 * rhizoids; main plant body haploid (gametophyte); antheridia make
 * biflagellate antherozoids, the flask-shaped archegonium one egg;
 * antherozoids reach the archegonium through water; the zygote grows into a
 * sporophyte attached to and fed by the gametophyte; meiosis in the capsule
 * makes haploid spores; moss spores grow into a creeping green filament,
 * the protonema, which buds leafy shoots. Mosses with lichens colonise bare
 * rock; moss mats reduce erosion; Sphagnum gives peat, used as fuel and to
 * pack living material for transport because it holds water. Leaves of
 * many mosses are one cell thick (apart from a midrib).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const GREEN: Tone = 'result';
const SPORO: Tone = 'accent';

// ── Drawing helpers ─────────────────────────────────────────────────────────
function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

/** A small lens-shaped leaf from base b to tip t. */
function lens(b: Pt, t: Pt, w: number): number[] {
	const dx = t[0] - b[0];
	const dy = t[1] - b[1];
	const len = Math.hypot(dx, dy) || 1;
	const nx = (-dy / len) * (w / 2);
	const ny = (dx / len) * (w / 2);
	const pts: number[] = [];
	for (let i = 0; i <= 6; i++) {
		const u = i / 6;
		const s = Math.sin(Math.PI * u);
		pts.push(b[0] + dx * u + nx * s, b[1] + dy * u + ny * s);
	}
	for (let i = 5; i >= 1; i--) {
		const u = i / 6;
		const s = Math.sin(Math.PI * u);
		pts.push(b[0] + dx * u - nx * s, b[1] + dy * u - ny * s);
	}
	return pts;
}

interface ShootOpts {
	/** Height of the leafy shoot in scene units. */
	h: number;
	leaves?: number;
	/** What sits at the tip. */
	tip?: 'none' | 'male' | 'female';
	/** Sporophyte stalk length (0 = none). */
	seta?: number;
	rhizoids?: boolean;
}

/** A leafy moss shoot (the gametophyte) standing on the ground at (x, by). */
function shoot(id: string, x: number, by: number, o: ShootOpts): Entities {
	const n = o.leaves ?? 8;
	const top = by - o.h;
	const out: Entities = {
		[`${id}ax`]: segment(x, by, x, top, { tone: GREEN, width: 3 })
	};
	const lw = Math.max(6, o.h * 0.05);
	for (let i = 0; i < n; i++) {
		const y = by - o.h * (0.12 + (0.86 * i) / n);
		const side = i % 2 ? 1 : -1;
		const reach = o.h * 0.16 * (1 - (0.45 * i) / n);
		out[`${id}l${i}`] = polygon(lens([x, y], [x + side * reach, y - reach * 0.9], lw), {
			tone: GREEN,
			fill: 0.5,
			width: 1.2
		});
	}
	if (o.rhizoids !== false)
		[-14, -5, 5, 15].forEach((dx, i) => {
			out[`${id}r${i}`] = polygon(
				[x, by, x + dx * 0.5, by + 10, x + dx, by + 22, x + dx * 1.3, by + 30],
				{ tone: 'muted', open: true, width: 1.3 }
			);
		});
	if (o.tip === 'male')
		[-1, 0, 1].forEach((k, i) => {
			out[`${id}an${i}`] = polygon(ell(x + k * 9, top - 12 - (k === 0 ? 4 : 0), 5, 11, 14), {
				tone: 'given',
				fill: 0.55,
				width: 1.2
			});
		});
	if (o.tip === 'female') {
		out[`${id}ar`] = polygon(
			[
				x - 9,
				top - 4,
				x - 10,
				top - 14,
				x - 4,
				top - 22,
				x - 3,
				top - 40,
				x + 3,
				top - 40,
				x + 4,
				top - 22,
				x + 10,
				top - 14,
				x + 9,
				top - 4
			],
			{ tone: 'unknown', fill: 0.25, width: 1.3 }
		);
		out[`${id}egg`] = counter(x, top - 13, { r: 4.5, tone: 'unknown' });
	}
	if (o.seta && o.seta > 0) {
		const capY = top - o.seta;
		out[`${id}seta`] = segment(x, top, x, capY + 16, { tone: SPORO, width: 2.6 });
		out[`${id}cap`] = polygon(ell(x, capY, 10, 19, 18), { tone: SPORO, fill: 0.5, width: 1.5 });
		out[`${id}lid`] = polygon([x - 7, capY - 16, x, capY - 27, x + 7, capY - 16], {
			tone: SPORO,
			fill: 0.3,
			width: 1.2
		});
	}
	return out;
}

const callout = (
	id: string,
	from: Pt,
	to: Pt,
	s: string,
	anchor: 'start' | 'end' = 'start'
): Entities => ({
	[`${id}Ln`]: segment(from[0], from[1], to[0], to[1], { width: 1.3, tone: 'muted' }),
	[`${id}L`]: text(to[0] + (anchor === 'start' ? 6 : -6), to[1], s, { size: 16, anchor })
});

// ── Step 1: the wall ────────────────────────────────────────────────────────
function wall(answer: boolean): Entities {
	const out: Entities = {
		sun: polygon(ell(80, 70, 30, 30), { tone: 'given', fill: 0.6, width: 1.5 }),
		ray0: segment(115, 90, 190, 140, { tone: 'given', width: 2.5, arrow: 'end' }),
		ray1: segment(110, 105, 170, 200, { tone: 'given', width: 2.5, arrow: 'end' }),
		sunny: polygon([200, 120, 400, 120, 400, 380, 200, 380], {
			tone: 'given',
			fill: 0.12,
			width: 2
		}),
		shady: polygon([400, 120, 600, 120, 600, 380, 400, 380], {
			tone: 'muted',
			fill: 0.3,
			width: 2
		}),
		ground: segment(40, 380, 760, 380, { tone: 'accent', width: 3 }),
		sunL: text(300, 410, 'sunny side: bare', { size: 16 }),
		shL: text(500, 410, 'shady side: moss', { size: 16 })
	};
	[
		[200, 185],
		[200, 250],
		[200, 315]
	].forEach(([x0, y], i) => {
		out[`br${i}`] = segment(x0!, y!, 600, y!, { tone: 'muted', width: 1.2 });
	});
	[
		[430, 372, 34, 12],
		[500, 370, 40, 14],
		[570, 372, 26, 10],
		[470, 250, 30, 10],
		[550, 186, 22, 8],
		[440, 316, 24, 9]
	].forEach(([x, y, rx, ry], i) => {
		out[`m${i}`] = polygon(ell(x!, y!, rx!, ry!), { tone: GREEN, fill: 0.6, width: 1.3 });
	});
	if (!answer) out.q = text(680, 250, '?', { size: 40, tone: 'unknown' });
	else {
		out.drop0 = counter(430, 150, { r: 6, tone: 'blue' });
		out.drop1 = counter(520, 222, { r: 6, tone: 'blue' });
		out.drop2 = counter(580, 290, { r: 6, tone: 'blue' });
		out.drop3 = counter(450, 345, { r: 6, tone: 'blue' });
		out.ans = text(500, 100, 'stays damp longer', { size: 16, tone: 'blue' });
		out.dry = text(300, 100, 'dries out fast', { size: 16, tone: 'given' });
	}
	return out;
}

// ── Step 2: a closer look ───────────────────────────────────────────────────
function closer(): Entities {
	const x = 300;
	const by = 380;
	return {
		soil: rect(160, 380, 280, 40, { tone: 'accent', fill: 0.2, width: 1.5 }),
		...shoot('s', x, by, { h: 300, leaves: 10 }),
		...callout('st', [x + 2, by - 210], [480, 150], 'stem-like axis'),
		...callout('lf', [x + 38, by - 140], [480, 230], 'leaf-like: one cell thick'),
		...callout('rh', [x + 12, by + 22], [480, 330], 'rhizoids: hold on'),
		bar: segment(160, 150, 160, 250, { width: 3 }),
		barL: text(150, 200, '1 cm', { size: 16, anchor: 'end' }),
		no: text(610, 400, 'not true roots, stems or leaves', { size: 15, tone: 'muted' })
	};
}

// ── Step 3: no pipes ────────────────────────────────────────────────────────
function noPipes(): Entities {
	const out: Entities = {
		soil: rect(60, 360, 300, 50, { tone: 'accent', fill: 0.2, width: 1.5 }),
		info: panel(
			440,
			90,
			330,
			[
				'No xylem, no phloem',
				'Water soaks in all over',
				'and seeps cell to cell',
				'Thin leaves dry out fast'
			],
			{ title: 'Moss', size: 16 }
		)
	};
	for (let i = 0; i < 6; i++) {
		const y = 320 - i * 48;
		out[`c${i}`] = rect(180, y, 70, 44, { tone: GREEN, fill: 0.15, width: 1.6 });
		if (i < 5)
			out[`w${i}`] = segment(215, y + 8, 215, y - 14, { arrow: 'end', width: 2, tone: 'blue' });
	}
	out.wIn = segment(215, 395, 215, 368, { arrow: 'end', width: 2.5, tone: 'blue' });
	out.slow = text(120, 200, 'slow', { size: 16, tone: 'blue' });
	out.cells = text(215, 50, 'cells, one above another', { size: 15, tone: 'muted' });
	return out;
}

// ── Steps 4–6: sperm, sporophyte, spores ────────────────────────────────────
const SPERM: Pt[] = [
	[0, 0],
	[1, 1],
	[2, 0],
	[3, 1]
];

function swim(stage: 0 | 1 | 2): Entities {
	const out: Entities = {
		soil: rect(120, 380, 560, 40, { tone: 'accent', fill: 0.2, width: 1.5 }),
		...shoot('m', 270, 380, { h: 210, leaves: 8, tip: 'male' }),
		...shoot('f', 530, 380, { h: 210, leaves: 8, tip: 'female', seta: stage === 2 ? 110 : 0 })
	};
	if (stage < 2)
		out.film = polygon(ell(400, 150, 200, 62, 30), { tone: 'blue', fill: 0.18, width: 1.5 });
	// Sperm: at the antheridia, then at the archegonium.
	SPERM.forEach(([a, b], i) => {
		const x = stage === 0 ? 300 + a * 30 : 520 + a * 6;
		const y = stage === 0 ? 150 + b * 18 - 10 : 150 + b * 6;
		if (stage < 2) out[`sp${i}`] = counter(x, y, { r: 4, tone: 'ink' });
	});
	if (stage === 0) {
		out.go = segment(410, 120, 490, 140, { arrow: 'end', width: 2.2, tone: 'blue' });
		out.anL = text(140, 250, 'antheridia: sperm', { size: 16, anchor: 'middle' });
		out.arL = text(670, 250, 'archegonium: one egg', { size: 16, anchor: 'middle' });
		out.rain = text(400, 60, 'a film of rain or dew', { size: 16, tone: 'blue' });
	} else if (stage === 1) {
		out.anL = text(140, 250, 'antheridia: sperm', { size: 16, anchor: 'middle' });
		out.arL = text(670, 250, 'egg + sperm → zygote', {
			size: 16,
			anchor: 'middle',
			tone: 'unknown'
		});
		out.rain = text(400, 60, 'fertilisation', { size: 16, tone: 'unknown' });
	} else {
		out.capL = text(640, 60, 'capsule: makes spores', { size: 16, tone: SPORO });
		out.setaL = text(640, 125, 'seta: a stalk', { size: 16, tone: SPORO });
		out.gL = text(400, 230, 'the green plant feeds it', { size: 16, tone: GREEN });
		out.sporoL = text(150, 75, 'sporophyte', { size: 18, tone: SPORO });
	}
	return out;
}

function spores(): Entities {
	const out: Entities = {
		soil: rect(40, 380, 720, 40, { tone: 'accent', fill: 0.2, width: 1.5 }),
		...shoot('f', 150, 380, { h: 150, leaves: 7, tip: 'none', seta: 120 }),
		wind: segment(200, 70, 330, 70, { arrow: 'end', width: 2.5, tone: 'muted' }),
		windL: text(265, 48, 'wind', { size: 15, tone: 'muted' }),
		proto: polygon([420, 374, 460, 368, 500, 374, 540, 366, 580, 373, 620, 367, 660, 374], {
			tone: GREEN,
			open: true,
			width: 3
		}),
		protoB: polygon([480, 371, 470, 360, 465, 350], { tone: GREEN, open: true, width: 2.4 }),
		protoL: text(540, 410, 'protonema: a green thread', { size: 15 }),
		...shoot('b0', 600, 369, { h: 70, leaves: 5, rhizoids: false }),
		...shoot('b1', 660, 372, { h: 46, leaves: 4, rhizoids: false }),
		budL: text(640, 270, 'new leafy shoots', { size: 15, tone: GREEN }),
		sporeL: text(330, 160, 'spores', { size: 16 }),
		mei: text(150, 55, 'made by meiosis', { size: 15, tone: SPORO })
	};
	const path: Pt[] = [
		[180, 112],
		[215, 120],
		[250, 140],
		[290, 190],
		[330, 230],
		[365, 280],
		[395, 330],
		[420, 362]
	];
	path.forEach(([x, y], i) => {
		out[`sd${i}`] = counter(x, y, { r: 4, tone: SPORO });
	});
	return out;
}

// ── Step 7: two generations ─────────────────────────────────────────────────
const STAGES = [
	'leafy moss (n)',
	'sperm and egg (n)',
	'zygote (2n)',
	'stalk and capsule (2n)',
	'spores (n)',
	'protonema (n)'
];

function cycle(active: number): Entities {
	return {
		c: lifeCycle(400, 215, STAGES, { title: 'moss', active, rx: 250, ry: 150 }),
		key: text(400, 412, 'n: one set of chromosomes · 2n: two sets', { size: 15, tone: 'muted' })
	};
}

// ── Step 9: why mosses matter ───────────────────────────────────────────────
function matter(): Entities {
	const out: Entities = {
		rock: polygon([40, 300, 80, 230, 150, 210, 220, 240, 250, 300], {
			tone: 'muted',
			fill: 0.3,
			width: 1.8
		}),
		rm0: polygon(ell(120, 222, 26, 8), { tone: GREEN, fill: 0.6, width: 1.2 }),
		rm1: polygon(ell(190, 232, 20, 7), { tone: GREEN, fill: 0.6, width: 1.2 }),
		rockL: text(145, 340, 'first to grow on bare rock', { size: 15 }),
		slope: polygon([290, 300, 510, 220, 510, 300], { tone: 'accent', fill: 0.2, width: 1.5 }),
		mat: polygon([290, 300, 510, 220, 510, 210, 290, 290], { tone: GREEN, fill: 0.6, width: 1.2 }),
		rain0: segment(350, 150, 345, 180, { tone: 'blue', width: 2, arrow: 'end' }),
		rain1: segment(410, 130, 405, 160, { tone: 'blue', width: 2, arrow: 'end' }),
		rain2: segment(470, 110, 465, 140, { tone: 'blue', width: 2, arrow: 'end' }),
		slopeL: text(400, 340, 'mats hold soil in rain', { size: 15 }),
		bag: rect(580, 170, 160, 130, { tone: 'accent', fill: 0.25, width: 2 }),
		bagT: text(660, 235, 'peat', { size: 18 }),
		bagL: text(660, 340, 'Sphagnum: holds water', { size: 15 }),
		bagS: text(660, 364, 'fuel, packing live plants', { size: 15, bold: false })
	};
	return out;
}

const DONE = { height: 'a few cm', pipes: 'none', seen: 'gametophyte (n)' };

const lesson: LessonInput = {
	id: 'mosses',
	title: 'Mosses: the amphibians of the plant world',
	summary:
		'Why does moss grow mostly on the damp, shady side of a wall? Because a moss has no pipes and its sperm must swim. Meet some of the earliest kinds of land plant and their two generations.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['algae'],
	metrics: [
		{ key: 'height', label: 'Typical height' },
		{ key: 'pipes', label: 'Xylem and phloem' },
		{ key: 'seen', label: 'Green plant is the' }
	],
	goals: [
		{ text: 'Describe the parts of a moss plant and its rhizoids', step: 2 },
		{ text: 'Explain why mosses stay small and damp', step: 3 },
		{ text: 'Explain why moss sperm need water', step: 4 },
		{ text: 'Tell the gametophyte from the sporophyte', step: 7 }
	],
	steps: [
		{
			short: 'The shady side',
			chapter: 'problem',
			title: 'Why on the shady side?',
			body: [
				'Look at an old stone wall in the hills, or the steps of a well. One side is bare, the other is covered in soft green moss. The moss is usually on the side that gets less sun.',
				'Moss is a plant: it makes its own food from sunlight. So why does it grow best where there is <b>less</b> sunlight?'
			],
			changes: ['+ a wall: one side sunny, one side shady', '+ moss on the shady side', '+ a “?”'],
			metrics: { height: '?', pipes: '?', seen: '?' },
			scene: { entities: wall(false) }
		},
		{
			short: 'A closer look',
			chapter: 'explore',
			title: 'A moss is a carpet of tiny plants',
			body: [
				'Pull out one strand of a moss cushion. It is a single small plant, usually only a few centimetres tall, with a stem-like axis and tiny leaf-like parts. In many mosses those “leaves” are just one cell thick.',
				'At the base are fine threads called <b>rhizoids</b>. They anchor the plant to stone or soil. A moss has no true roots, stems or leaves.'
			],
			changes: [
				'− the wall',
				'+ one moss plant, a few cm tall',
				'+ labels: leaf-like part, axis, rhizoids'
			],
			metrics: { height: 'a few cm', pipes: '?', seen: '?' },
			scene: { entities: closer() }
		},
		{
			short: 'No pipes',
			chapter: 'derive',
			title: 'Why a moss stays small and damp',
			body: [
				'A moss has no <b>xylem</b> or <b>phloem</b>, the pipes that carry water and food in bigger plants. Water soaks in all over its surface and seeps slowly from cell to cell.',
				'That works only over a few centimetres, so a moss stays short. Its thin leaves have little waxy covering, so in hot sun it soon dries out. Many mosses can dry out completely and turn green again after rain, but they grow only while wet.'
			],
			changes: ['− the plant', '+ a column of cells passing water upward', '+ a panel: no pipes'],
			metrics: { height: 'a few cm', pipes: 'none', seen: '?' },
			scene: { entities: noPipes() }
		},
		{
			short: 'Sperm must swim',
			chapter: 'explore',
			title: 'Sperm that must swim',
			body: [
				'At the tips of some moss shoots are tiny sacs called <b>antheridia</b>. They release sperm, called <b>antherozoids</b>, each with two flagella. Other tips hold a flask-shaped <b>archegonium</b> with one egg inside.',
				'The sperm cannot fly or crawl. They swim through a film of rainwater or dew to the archegonium. No water, no fertilisation.'
			],
			callout: {
				kind: 'insight',
				text: 'Many algae reproduce the same way. Mosses live on land, but their sperm still need water, as an alga’s do.'
			},
			changes: [
				'− the cells',
				'+ a male and a female shoot in a film of water',
				'+ sperm leaving the antheridia'
			],
			metrics: { height: 'a few cm', pipes: 'none', seen: '?' },
			scene: { entities: swim(0) }
		},
		{
			short: 'Fertilisation',
			chapter: 'explore',
			title: 'A sperm meets the egg',
			body: [
				'One sperm swims down the neck of the archegonium and fuses with the egg. This is <b>fertilisation</b>, and the fused cell is a <b>zygote</b>.',
				'The zygote stays where it is, inside the archegonium on top of the green plant. It does not fall off or swim away.'
			],
			changes: ['~ the sperm reach the archegonium', '~ “egg + sperm → zygote”'],
			metrics: { height: 'a few cm', pipes: 'none', seen: '?' },
			scene: { entities: swim(1) }
		},
		{
			short: 'The stalk',
			chapter: 'explore',
			title: 'The stalk is a second generation',
			body: [
				'The zygote grows into a thin stalk, the <b>seta</b>, topped by a <b>capsule</b>. This stalk and capsule is a new plant body, the <b>sporophyte</b>, growing out of the green plant.',
				'The sporophyte cannot live on its own. Its foot stays sunk in the green plant, which feeds it.'
			],
			callout: {
				kind: 'warn',
				text: 'The brown stalks on a moss cushion are not flowers or seed heads. Mosses have no flowers and no seeds.'
			},
			changes: ['− the sperm and water film', '+ the sporophyte: seta and capsule'],
			metrics: { height: 'a few cm', pipes: 'none', seen: '?' },
			scene: { entities: swim(2) }
		},
		{
			short: 'Spores',
			chapter: 'explore',
			title: 'Spores, a green thread, new mosses',
			body: [
				'Inside the capsule, cells divide by <b>meiosis</b>, a division that halves the chromosomes, to make thousands of tiny <b>spores</b>. When the lid falls off, the wind carries them away.',
				'A spore that lands somewhere damp grows into a branching green thread, the <b>protonema</b>. Buds on the thread grow up into new leafy moss plants.'
			],
			changes: ['~ the plant moves left', '+ spores blowing away', '+ a protonema with new shoots'],
			metrics: { height: 'a few cm', pipes: 'none', seen: '?' },
			scene: { entities: spores() }
		},
		{
			short: 'Two generations',
			chapter: 'derive',
			title: 'Two generations take turns',
			body: [
				'Follow the circle. The leafy moss has <b>one set</b> of chromosomes (written <b>n</b>, haploid). It makes sperm and egg, so it is the <b>gametophyte</b>, the gamete-making plant.',
				'The zygote has <b>two sets</b> (2n, diploid) and grows into the stalk and capsule, the <b>sporophyte</b>, which makes spores. Spores grow back into gametophytes. This turn-taking is called <b>alternation of generations</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'In mosses the gametophyte is the main, long-lived plant you see. Watch which generation is the main one as you go from mosses to ferns to flowering plants.'
			},
			changes: ['− the drawings', '+ the moss life cycle as a ring'],
			metrics: DONE,
			scene: { entities: cycle(0) }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Amphibians of the plant world',
			body: [
				'Back to the wall. On the sunny side a thin moss dries out quickly, and while it is dry it cannot grow or make food. On the shady side it stays damp for longer, so it grows for more of the year.',
				'Water is also needed for every new generation, because the sperm must swim. Mosses live on land but depend on water to reproduce, which is why NCERT calls bryophytes the <b>amphibians of the plant kingdom</b>.'
			],
			changes: ['− the cycle', '+ the wall again', '+ water drops on the shady side'],
			metrics: DONE,
			scene: { entities: wall(true) }
		},
		{
			short: 'Why mosses matter',
			chapter: 'technique',
			title: 'Small plants, big jobs',
			body: [
				'Mosses, together with lichens, are among the first living things to grow on bare rock. Slowly they help break the rock and build the first thin soil. Thick moss mats soften the blow of rain and help stop soil washing away.',
				'Bog moss, <i>Sphagnum</i>, holds many times its own dry weight of water. Its dead remains build up as <b>peat</b>, used as fuel, and gardeners pack live plants in <i>Sphagnum</i> to keep them moist on long journeys.'
			],
			changes: ['− the wall', '+ moss on a rock, a moss mat in the rain, a bag of peat'],
			metrics: DONE,
			scene: { entities: matter() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Bryophytes</b> (mosses and liverworts) have no xylem or phloem, so they stay small and need damp places.</li><li>They hold on with <b>rhizoids</b>; they have no true roots, stems or leaves.</li><li>The green plant is the <b>gametophyte</b> (n). Sperm (<b>antherozoids</b>) swim through water to the egg in the <b>archegonium</b>.</li><li>The zygote grows into the <b>sporophyte</b> (2n): seta and capsule, fed by the gametophyte. Spores are made by meiosis and grow into a <b>protonema</b>.</li><li>NEET examples: <i>Funaria</i>, <i>Polytrichum</i>, <i>Sphagnum</i> (mosses); <i>Marchantia</i> (a liverwort).</li></ul>'
			],
			callout: { kind: 'next', text: 'Next: ferns, the first plants with pipes.' },
			changes: ['− peat and rock', '+ the moss life cycle again'],
			metrics: DONE,
			scene: { entities: cycle(3) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why can’t a moss grow as tall as a tree?',
			choices: [
				{ text: 'It has no chlorophyll' },
				{ text: 'Its roots are too short to reach deep water' },
				{ text: 'It has no xylem, so water only seeps slowly from cell to cell', correct: true },
				{ text: 'It grows only in winter' }
			],
			explain:
				'Without xylem, water cannot be carried far up a moss; and a moss has rhizoids, not true roots.'
		},
		{
			kind: 'choice',
			question: 'In a moss cushion, the soft green leafy plants are…',
			choices: [
				{ text: 'the gametophyte, with one set of chromosomes (n)', correct: true },
				{ text: 'the sporophyte, with two sets (2n)' },
				{ text: 'a mass of spores' },
				{ text: 'the protonema' }
			],
			explain:
				'In mosses the main green plant is the haploid gametophyte; the sporophyte is only the stalk and capsule on top.'
		},
		{
			kind: 'choice',
			question:
				'A moss is kept in a dry glass box and never gets wet on top. What can it no longer do?',
			choices: [
				{ text: 'Make spores in an existing capsule' },
				{ text: 'Have its eggs fertilised, because sperm cannot swim to them', correct: true },
				{ text: 'Release its spores into the air' }
			],
			explain: 'Moss sperm must swim through a film of water to reach the egg in the archegonium.'
		},
		{
			kind: 'choice',
			question: 'Why are living plants often packed in Sphagnum moss for long journeys?',
			choices: [
				{ text: 'It feeds the plants on the way' },
				{ text: 'It is heavy and keeps the box steady' },
				{ text: 'It kills every pest' },
				{ text: 'It holds a lot of water and keeps the plants moist', correct: true }
			],
			explain: 'Sphagnum holds many times its own dry weight of water, so packed plants stay moist.'
		}
	]
};

export default lesson;
