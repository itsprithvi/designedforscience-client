import type { Entity } from '@dfs/engine';
import { cell } from '@dfs/kit-bio-2d';
import { card, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 02, what-makes-a-plant.
 * Four things from step 1 (kelp, mushroom, moss on a wall, mango tree) are
 * drawn by one function at any size, so they shrink into the table header in
 * step 3 and come back in step 8 with the same ids.
 *
 * Facts (NCERT Class 11 ch. 2–3; Campbell ch. 29): land plants and green
 * algae have chlorophyll a and b, cellulose walls and store starch in their
 * chloroplasts. Brown algae: chlorophyll a and c, fucoxanthin, walls of
 * cellulose with algin, store laminarin and mannitol. Fungi: chitin walls,
 * store glycogen, absorb food. Whittaker (1969) put single-celled
 * eukaryotes in Protista and many-celled algae in Plantae. Oldest land-plant
 * spores about 470 million years old.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

// ── Drawing helpers ─────────────────────────────────────────────────────────
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

/** A long blade (leaf-like lens) from base to tip, `w` wide at the middle. */
function blade(b: Pt, t: Pt, w: number, n = 10): Pt[] {
	const dx = t[0] - b[0];
	const dy = t[1] - b[1];
	const len = Math.hypot(dx, dy) || 1;
	const nx = -dy / len;
	const ny = dx / len;
	const side = (sgn: number): Pt[] =>
		Array.from({ length: n + 1 }, (_, i) => {
			const u = i / n;
			const half = (w / 2) * Math.sin(Math.PI * u) * (1 + 0.15 * Math.sin(u * 14));
			return [b[0] + dx * u + sgn * nx * half, b[1] + dy * u + sgn * ny * half] as Pt;
		});
	return [...side(1), ...side(-1).reverse().slice(1, -1)];
}

/** Place local points (base of the drawing at 0,0) at (cx, by) with scale k. */
const place = (pts: Pt[], cx: number, by: number, k: number) =>
	pts.flatMap(([x, y]) => [cx + x * k, by + y * k]);

// The four things, each drawn in local units: base at (0, 0), about 220 tall.
function kelp(id: string, cx: number, by: number, k: number): Entities {
	const out: Entities = {
		[`${id}hold`]: polygon(place(ell(0, -6, 24, 9), cx, by, k), {
			tone: 'given',
			fill: 0.6,
			width: 1.5
		}),
		[`${id}stipe`]: polygon(
			place(
				[
					[-3, -8],
					[-6, -60],
					[-2, -115],
					[3, -115],
					[-1, -60],
					[3, -8]
				],
				cx,
				by,
				k
			),
			{ tone: 'given', fill: 0.6, width: 1.5 }
		)
	};
	const tips: Pt[] = [
		[-55, -205],
		[0, -222],
		[52, -200]
	];
	tips.forEach((t, i) => {
		out[`${id}b${i}`] = polygon(place(blade([0, -112], t, 26), cx, by, k), {
			tone: 'given',
			fill: 0.45,
			width: 1.5
		});
	});
	return out;
}

function mushroom(id: string, cx: number, by: number, k: number): Entities {
	const cap: Pt[] = Array.from({ length: 15 }, (_, i) => {
		const a = Math.PI + (i / 14) * Math.PI;
		return [62 * Math.cos(a), -92 + 52 * Math.sin(a)] as Pt;
	});
	return {
		[`${id}stalk`]: polygon(
			place(
				[
					[-12, 0],
					[12, 0],
					[9, -92],
					[-9, -92]
				],
				cx,
				by,
				k
			),
			{ tone: 'muted', fill: 0.25, width: 1.5 }
		),
		[`${id}cap`]: polygon(place(cap, cx, by, k), { tone: 'muted', fill: 0.4, width: 1.8 }),
		[`${id}gills`]: polygon(
			place(
				[
					[-60, -92],
					[60, -92],
					[40, -84],
					[-40, -84]
				],
				cx,
				by,
				k
			),
			{ tone: 'muted', fill: 0.45, width: 1.2 }
		)
	};
}

function mossWall(id: string, cx: number, by: number, k: number): Entities {
	const out: Entities = {
		[`${id}wall`]: polygon(
			place(
				[
					[-70, 0],
					[70, 0],
					[70, -170],
					[-70, -170]
				],
				cx,
				by,
				k
			),
			{ tone: 'muted', fill: 0.15, width: 1.8 }
		)
	};
	[-115, -60].forEach((y, i) => {
		out[`${id}brick${i}`] = segment(cx - 70 * k, by + y * k, cx + 70 * k, by + y * k, {
			tone: 'muted',
			width: 1.2
		});
	});
	[
		[-40, -8, 30, 12],
		[10, -9, 32, 13],
		[48, -62, 20, 9],
		[-30, -118, 24, 10]
	].forEach(([x, y, rx, ry], i) => {
		out[`${id}m${i}`] = polygon(place(ell(x!, y!, rx!, ry!), cx, by, k), {
			tone: 'result',
			fill: 0.6,
			width: 1.4
		});
	});
	return out;
}

function mangoTree(id: string, cx: number, by: number, k: number): Entities {
	const out: Entities = {
		[`${id}trunk`]: polygon(
			place(
				[
					[-16, 0],
					[16, 0],
					[9, -105],
					[-9, -105]
				],
				cx,
				by,
				k
			),
			{ tone: 'accent', fill: 0.5, width: 1.5 }
		),
		[`${id}crown`]: polygon(place(ell(0, -158, 72, 62), cx, by, k), {
			tone: 'result',
			fill: 0.4,
			width: 1.8
		})
	};
	[
		[-30, -130],
		[25, -120],
		[5, -175]
	].forEach(([x, y], i) => {
		out[`${id}f${i}`] = counter(cx + x! * k, by + y! * k, {
			r: 13 * k,
			style: 'mango',
			tone: 'given'
		});
	});
	return out;
}

function ell(cx: number, cy: number, rx: number, ry: number): Pt[] {
	const p = ellipse(cx, cy, rx, ry, 20);
	const out: Pt[] = [];
	for (let i = 0; i < p.length; i += 2) out.push([p[i]!, p[i + 1]!]);
	return out;
}

const NAMES = ['Seaweed (kelp)', 'Mushroom', 'Moss on a wall', 'Mango tree'];
const DRAW = [kelp, mushroom, mossWall, mangoTree];

/** The four things at scale k, base line `by`, centres `xs`. */
function four(xs: number[], by: number, k: number): Entities {
	const out: Entities = {};
	DRAW.forEach((draw, i) => Object.assign(out, draw(`o${i}`, xs[i]!, by, k)));
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
const BIG_X = [115, 305, 495, 685];

function opening(): Entities {
	const out = four(BIG_X, 330, 1);
	BIG_X.forEach((x, i) => {
		out[`n${i}`] = text(x, 368, NAMES[i]!, { size: 17 });
		out[`q${i}`] = text(x, 72, '?', { size: 36, tone: 'unknown' });
	});
	out.ask = text(400, 412, 'Which of these are plants?', { size: 18, tone: 'accent' });
	return out;
}

// ── Step 2 ──────────────────────────────────────────────────────────────────
function checklist(): Entities {
	return {
		c: cell(272, 225, 'plant', {
			s: 0.7,
			detail: 'simple',
			labels: ['wall', 'chloroplasts', 'vacuole'],
			names: { wall: 'cellulose wall' },
			label: 'a leaf cell'
		}),
		list: panel(
			520,
			95,
			260,
			[
				'Many cells',
				'Makes its own food from light',
				'Chlorophyll a and b',
				'Cell walls of cellulose',
				'Stores food as starch'
			],
			{ title: 'A plant has…', size: 16, lineH: 40 }
		)
	};
}

// ── Steps 3–4: the test table ───────────────────────────────────────────────
const COL_X = [290, 430, 570, 710];
const TESTS = ['Makes its own food', 'Chlorophyll a and b', 'Cellulose walls', 'Stores starch'];
const ANSWERS = [
	['yes', 'yes', 'yes', 'yes'],
	['yes', 'yes', 'yes', 'yes'],
	['no', 'no', 'no: chitin', 'no: glycogen'],
	['yes', 'no: a and c', 'yes, with algin', 'no: laminarin']
];

function testTable(known: number, col?: number): Entities {
	const header = ['Test', 'Mango tree', 'Moss', 'Mushroom', 'Kelp'];
	// ANSWERS[organism][test], organisms in column order: mango, moss, mushroom, kelp.
	const rows = TESTS.map((t, r) => [
		t,
		...[0, 1, 2, 3].map((c) => (c < known ? ANSWERS[c]![r]! : '?'))
	]);
	const out: Entities = {
		...four([COL_X[3]!, COL_X[2]!, COL_X[1]!, COL_X[0]!], 150, 0.48),
		t: table(20, 175, [header, ...rows], {
			colW: [200, 140, 140, 140, 140],
			rowH: 48,
			size: 15,
			...(col === undefined ? {} : { highlightCol: col })
		})
	};
	return out;
}

// ── Step 5: green algae, the close relatives ────────────────────────────────
function spirogyra(id: string, x0: number, y: number, cells: number, w = 46): Entities {
	const out: Entities = {
		[`${id}tube`]: rect(x0, y - 16, cells * w, 32, { tone: 'result', fill: 0.08, width: 1.8 })
	};
	for (let i = 1; i < cells; i++)
		out[`${id}wall${i}`] = segment(x0 + i * w, y - 16, x0 + i * w, y + 16, {
			tone: 'result',
			width: 1.4
		});
	// One spiral ribbon chloroplast, drawn as a zigzag through every cell.
	const pts: number[] = [];
	const total = cells * w;
	for (let i = 0; i <= cells * 4; i++)
		pts.push(x0 + 4 + ((total - 8) * i) / (cells * 4), y + (i % 2 ? 11 : -11));
	out[`${id}spiral`] = polygon(pts, { tone: 'result', open: true, width: 3 });
	return out;
}

function relatives(): Entities {
	return {
		...kelp('o0', 120, 330, 0.75),
		kName: text(120, 360, 'kelp: brown alga', { size: 16 }),
		kNote: text(120, 384, 'chlorophyll a and c', { size: 15, bold: false }),
		...spirogyra('sp', 300, 230, 4),
		sName: text(392, 282, 'Spirogyra: green alga', { size: 16 }),
		sNote: text(392, 306, 'chlorophyll a and b, starch', { size: 15, bold: false }),
		...mangoTree('o3', 670, 330, 0.75),
		mName: text(670, 360, 'land plants', { size: 16 }),
		arrow: segment(500, 230, 600, 230, { width: 3, tone: 'result' }),
		arrowL: text(550, 200, 'close kin', { size: 15, tone: 'result' }),
		far: segment(185, 230, 285, 230, { dashed: true, width: 2, tone: 'muted' }),
		farL: text(235, 200, 'distant', { size: 15, tone: 'muted' })
	};
}

// ── Step 6: leaving the water ───────────────────────────────────────────────
const PROBLEMS = ['Drying out', 'Standing up', 'Moving water', 'Sperm to egg'];

function leavingWater(): Entities {
	const out: Entities = {
		water: polygon([20, 250, 300, 250, 300, 420, 20, 420], {
			tone: 'blue',
			fill: 0.25,
			width: 1.5
		}),
		land: polygon([300, 250, 780, 250, 780, 420, 300, 420], {
			tone: 'accent',
			fill: 0.15,
			width: 1.5
		}),
		waterL: text(160, 400, 'water holds you up', { size: 15, bold: false }),
		landL: text(540, 400, 'land: dry air, gravity', { size: 15, bold: false }),
		...spirogyra('sp', 70, 300, 4, 40),
		move: segment(250, 230, 380, 180, { arrow: 'end', width: 3, tone: 'result' }),
		when: text(250, 150, 'about 470 million years ago', { size: 15, tone: 'muted' })
	};
	PROBLEMS.forEach((p, i) => {
		out[`p${i}`] = card(480 + (i % 2) * 190, 90 + Math.floor(i / 2) * 64, p, {
			w: 170,
			h: 46,
			size: 16,
			tone: 'unknown'
		});
	});
	return out;
}

// ── Step 7: five groups as one story ────────────────────────────────────────
const GROUPS: [string, string, string][] = [
	['Algae', 'Spirogyra, kelp', 'stay in water'],
	['Bryophytes', 'mosses', 'small, stay damp'],
	['Pteridophytes', 'ferns', 'pipes: xylem, phloem'],
	['Gymnosperms', 'pine, cycad', 'seeds, pollen'],
	['Angiosperms', 'mango, rice', 'flowers, fruits']
];

function staircase(upTo: number): Entities {
	const out: Entities = {};
	GROUPS.forEach(([name, ex, gain], i) => {
		const x = 22 + i * 152;
		const top = 290 - i * 52;
		const on = i <= upTo;
		out[`st${i}`] = polygon([x, top, x + 148, top, x + 148, 420, x, 420], {
			tone: i === 0 ? 'blue' : 'result',
			fill: on ? 0.22 : 0.06,
			width: 1.6
		});
		out[`g${i}`] = text(x + 74, top + 24, name, { size: 16, tone: on ? 'ink' : 'muted' });
		out[`e${i}`] = text(x + 74, top + 50, ex, { size: 15, bold: false });
		out[`w${i}`] = text(x + 74, top - 22, gain, { size: 15, tone: 'accent' });
	});
	out.arrow = segment(40, 120, 290, 120, { arrow: 'end', width: 2.5, tone: 'muted' });
	out.arrowL = text(165, 96, 'further from the water', { size: 15, tone: 'muted' });
	return out;
}

// ── Step 8: how do we know? ─────────────────────────────────────────────────
function evidence(): Entities {
	return {
		...spirogyra('sp', 40, 130, 4),
		sName: text(132, 180, 'green alga', { size: 16 }),
		c: cell(640, 160, 'plant', { s: 0.5, detail: 'simple', label: 'land plant leaf cell' }),
		ev: table(
			150,
			235,
			[
				['Shared by green algae and land plants'],
				['Chlorophyll a and b'],
				['Starch stored inside the chloroplast'],
				['Cell walls of cellulose'],
				['Closest match when DNA is compared']
			],
			{ colW: 500, rowH: 36, size: 15 }
		)
	};
}

// ── Step 9: the verdict ─────────────────────────────────────────────────────
const VERDICT = ['an alga', 'a fungus, not a plant', 'a plant (bryophyte)', 'a plant (angiosperm)'];

function verdict(): Entities {
	const out = four(BIG_X, 300, 0.85);
	BIG_X.forEach((x, i) => {
		out[`n${i}`] = text(x, 335, NAMES[i]!, { size: 17 });
		out[`v${i}`] = text(x, 362, VERDICT[i]!, {
			size: 15,
			tone: i === 1 ? 'error' : i === 0 ? 'accent' : 'result',
			w: 180
		});
	});
	return out;
}

const DONE = { tests: '4', problems: '4', groups: '5' };

const lesson: LessonInput = {
	id: 'what-makes-a-plant',
	title: 'What makes a plant a plant?',
	summary:
		'Seaweed, a mushroom, moss on a wall and a mango tree: which are plants? Four tests decide it, and the plant groups turn out to be one long story of leaving the water.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['five-kingdoms', 'plant-and-animal-cells'],
	metrics: [
		{ key: 'tests', label: 'Plant tests' },
		{ key: 'problems', label: 'Problems on land' },
		{ key: 'groups', label: 'Plant groups' }
	],
	goals: [
		{ text: 'Name the features that make an organism a plant', step: 2 },
		{ text: 'Use them to decide whether something is a plant', step: 4 },
		{ text: 'Name the four problems plants met on land', step: 6 },
		{ text: 'Put the five plant groups in order, as one story', step: 7 }
	],
	steps: [
		{
			short: 'Which are plants?',
			chapter: 'problem',
			title: 'Seaweed, mushroom, moss, mango tree',
			body: [
				'Picture four things: a brown seaweed on a rock, a mushroom on a log, moss on an old wall and a mango tree. All of them are alive, and none of them can walk away.',
				'Most people would call all four plants. <b>Which of them really are?</b> To answer that you need a test, not a feeling.'
			],
			changes: ['+ kelp, a mushroom, moss on a wall and a mango tree', '+ a “?” over each'],
			metrics: { tests: '?', problems: '?', groups: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'The plant checklist',
			chapter: 'explore',
			title: 'What every plant has',
			body: [
				'Look inside a leaf. Every plant is made of <b>many cells</b>, and the green ones hold chloroplasts, where light is used to make food from carbon dioxide and water. This is <b>photosynthesis</b>.',
				'The green pigment is chlorophyll, and plants have two kinds: <b>chlorophyll a and b</b>. Each cell sits inside a wall of <b>cellulose</b>, and spare food is stored as <b>starch</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Being green, fixed in place or having leaves does not make something a plant. The checklist is about how it is built and how it feeds.'
			},
			changes: ['− the four things', '+ a plant cell', '+ the plant checklist'],
			metrics: { tests: '4', problems: '?', groups: '?' },
			scene: { entities: checklist() }
		},
		{
			short: 'Test two of them',
			chapter: 'explore',
			title: 'The mango tree and the moss pass',
			body: [
				'Run the four tests on the mango tree. It makes its own food, has chlorophyll a and b, cellulose walls and starch. It is a plant.',
				'The moss passes every test too, even though each moss plant is only a few centimetres tall. Size does not matter. <b>Moss is a plant.</b>'
			],
			changes: ['− the cell and checklist', '+ a table of tests', '+ answers for mango and moss'],
			metrics: { tests: '4', problems: '?', groups: '?' },
			scene: { entities: testTable(2) }
		},
		{
			short: 'Mushroom and kelp',
			chapter: 'insight',
			title: 'The mushroom fails, the kelp half passes',
			body: [
				'The mushroom fails every test. It has no chlorophyll, its walls are made of <b>chitin</b> (the same material as an insect’s shell), and it stores food as glycogen, as animals do. It is a <b>fungus</b>.',
				'The kelp is trickier. It makes its own food and has cellulose in its walls, but its chlorophylls are <b>a and c</b>, and it stores a different carbohydrate called laminarin.'
			],
			callout: {
				kind: 'warn',
				text: 'Mushrooms are not plants. Fungi have their own kingdom, and they are more closely related to animals than to plants.'
			},
			changes: ['~ answers for the mushroom and the kelp', '~ the kelp column is highlighted'],
			metrics: { tests: '4', problems: '?', groups: '?' },
			scene: { entities: testTable(4, 4) }
		},
		{
			short: 'Which algae count?',
			chapter: 'insight',
			title: 'Green algae are the plants’ close family',
			body: [
				'An <b>alga</b> (plural algae) is a simple living thing that makes food by photosynthesis, mostly in water, with no true roots, stems or leaves. Seaweeds are large algae.',
				'Green algae such as <i>Spirogyra</i> pass all four tests. Land plants evolved from an ancient green alga, and <i>Spirogyra</i>’s group is among their closest living relatives. Brown seaweeds like kelp are only distant relatives that make food in a similar way.'
			],
			callout: {
				kind: 'concept',
				text: 'NCERT’s Plant Kingdom chapter still teaches all the algae. In Whittaker’s five kingdoms, single-celled algae such as diatoms go in Protista instead. Modern biology counts only green algae as close relatives of land plants.'
			},
			changes: ['− the table', '+ kelp, Spirogyra and a tree, joined by lines'],
			metrics: { tests: '4', problems: '?', groups: '?' },
			scene: { entities: relatives() }
		},
		{
			short: 'Leaving the water',
			chapter: 'derive',
			title: 'Four problems on land',
			body: [
				'The first land plants came from green algae that grew at the water’s edge. The oldest fossil spores of land plants are about 470 million years old.',
				'Water had done four jobs for an alga. On land a plant must stop <b>drying out</b>, <b>stand up</b> against gravity, <b>move water</b> from the ground to its top, and get its <b>sperm to an egg</b> without water to swim in.'
			],
			changes: ['− kelp and tree', '+ water and land', '+ four problem cards'],
			metrics: { tests: '4', problems: '4', groups: '?' },
			scene: { entities: leavingWater() }
		},
		{
			short: 'Five groups',
			chapter: 'explore',
			title: 'One story in five groups',
			body: [
				'Each plant group solved more of the four problems. <b>Algae</b> stay in water. <b>Bryophytes</b> (mosses) live on land but stay small and damp. <b>Pteridophytes</b> (ferns) grew pipes, so they could stand tall.',
				'<b>Gymnosperms</b> (pines) made seeds and pollen, so sperm no longer had to swim across wet ground. <b>Angiosperms</b> (flowering plants) added flowers and fruits.'
			],
			callout: {
				kind: 'tip',
				text: 'The next five lessons climb this staircase one step at a time.'
			},
			changes: ['− water, land and cards', '+ five steps, from water to dry land'],
			metrics: DONE,
			scene: { entities: staircase(4) }
		},
		{
			short: 'How do we know?',
			chapter: 'prove',
			title: 'Why green algae, and not kelp?',
			body: [
				'Compare a green alga with a leaf cell. Both use chlorophyll a and b, both store starch inside the chloroplast, and both build their walls from cellulose. Brown and red algae differ in at least one of these.',
				'The strongest evidence is DNA. When botanists compare the genes of many algae with those of land plants, the closest match is always a group of green algae.'
			],
			changes: ['− the staircase', '+ a green alga and a leaf cell', '+ table of shared features'],
			metrics: DONE,
			scene: { entities: evidence() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Back to the four',
			body: [
				'The mango tree and the moss are plants. The mushroom is not a plant at all: it is a fungus.',
				'The kelp is an alga. NCERT and NEET count it in the Plant Kingdom chapter, but it is only a distant cousin of the plants on land.'
			],
			changes: ['− table, alga and cell', '+ the four things again, each with its verdict'],
			metrics: DONE,
			scene: { entities: verdict() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>plant</b> is many-celled, makes its own food by <b>photosynthesis</b> with <b>chlorophyll a and b</b>, has <b>cellulose</b> walls and stores <b>starch</b>.</li><li><b>Fungi</b> (mushrooms) are not plants: chitin walls, no chlorophyll, they absorb food.</li><li>Land plants evolved from <b>green algae</b>. Brown and red seaweeds are algae, but distant relatives.</li><li>On land, plants had to stop drying out, stand up, move water and get sperm to egg.</li><li>NCERT’s five groups: <b>algae, bryophytes, pteridophytes, gymnosperms, angiosperms</b>.</li></ul>'
			],
			callout: { kind: 'next', text: 'Next: the algae, from pond scum to giant kelp.' },
			changes: ['− the four things', '+ the five steps again'],
			metrics: DONE,
			scene: { entities: staircase(4) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A seaweed has chlorophyll a and c and stores its food as laminarin. What is it most likely to be?',
			choices: [
				{ text: 'A green alga' },
				{ text: 'A brown alga', correct: true },
				{ text: 'A moss' },
				{ text: 'A fungus' }
			],
			explain:
				'Brown algae such as kelp have chlorophyll a and c and store laminarin; green algae have a and b and store starch.'
		},
		{
			kind: 'choice',
			question: 'Why is a mushroom not counted as a plant?',
			choices: [
				{ text: 'It has no leaves' },
				{ text: 'It grows in the dark' },
				{
					text: 'It cannot make its own food, and its walls are chitin, not cellulose',
					correct: true
				},
				{ text: 'It is too soft to be a plant' }
			],
			explain:
				'Some plants have no leaves and many grow in shade; what matters is that a fungus absorbs its food and builds its walls from chitin.'
		},
		{
			kind: 'choice',
			question: 'Which of these was a new problem for plants once they lived on land?',
			choices: [
				{ text: 'Getting sperm to an egg without water to swim in', correct: true },
				{ text: 'Making chlorophyll' },
				{ text: 'Storing starch' }
			],
			explain:
				'Algae already made chlorophyll and stored starch in water; on land, sperm had no water to swim through.'
		},
		{
			kind: 'choice',
			question: 'From which group did the land plants evolve?',
			choices: [
				{ text: 'Fungi' },
				{ text: 'Brown algae such as kelp' },
				{ text: 'Mosses' },
				{ text: 'Green algae', correct: true }
			],
			explain:
				'Green algae share chlorophyll a and b, starch and cellulose walls with land plants, and their DNA is the closest match.'
		}
	]
};

export default lesson;
