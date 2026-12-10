import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { plant, rootSection, stemSection } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 03, water-and-minerals.
 * Facts (NCERT Class 11 "Anatomy" and "Mineral Nutrition"; IGCSE 0610;
 * Campbell): xylem vessels are dead, hollow, lignified, joined end to end,
 * carry water and dissolved minerals up from the roots; phloem sieve tubes
 * are living (no nucleus when mature), with sieve plates and companion
 * cells, and carry sugar (sucrose) from sources to sinks, up or down
 * (translocation). Root hairs are outgrowths of single epidermal cells.
 * Nitrate → amino acids / proteins (also chlorophyll, DNA); magnesium is in
 * chlorophyll. Both are mobile, so shortage shows first in older leaves:
 * nitrogen → general yellowing and poor growth; magnesium → yellowing
 * between the veins. Fertiliser grade (India and most countries): % N, % P
 * as P2O5, % K as K2O by mass, e.g. 10:26:26.
 *
 * Xylem and phloem tubes, the celery stalk, the deficient leaves and the
 * fertiliser bag are built from generic shapes.
 */

type Entities = Record<string, Entity>;

/** A leaf outline (tip up) centred on (x, y): `h` tall, `w` wide. */
function leafShape(x: number, y: number, h: number, w: number): number[] {
	const pts: number[] = [];
	const n = 14;
	const half = (t: number) => w * 0.5 * Math.sin(Math.PI * t) ** 0.8 * (1 - 0.25 * t);
	for (let i = 0; i <= n; i++)
		pts.push(Math.round(x + half(i / n)), Math.round(y + h / 2 - (h * i) / n));
	for (let i = n - 1; i > 0; i--)
		pts.push(Math.round(x - half(i / n)), Math.round(y + h / 2 - (h * i) / n));
	return pts;
}

// ── Step 1: a flower in ink ─────────────────────────────────────────────────
function inkFlower(climbed: boolean): Entities {
	const out: Entities = {
		beaker: glass('beaker', 260, 410, {
			w: 120,
			h: 150,
			fill: 0.55,
			liquid: 'blue',
			liquidAlpha: 0.7
		}),
		stalk: segment(260, 400, 260, 120, { tone: 'result', width: 6 }),
		dye: segment(260, 400, 260, climbed ? 120 : 320, { tone: 'blue', width: 3 }),
		centre: circle(260, 92, 12, { tone: 'given', filled: true }),
		lf: polygon(
			leafShape(300, 230, 80, 30).map((v, i) => (i % 2 ? v : v)),
			{
				tone: 'result',
				fill: 0.35,
				width: 2,
				turn: -50,
				origin: [262, 260]
			}
		)
	};
	for (let i = 0; i < 6; i++) {
		const a = (i / 6) * Math.PI * 2;
		const px = 260 + Math.cos(a) * 34;
		const py = 92 + Math.sin(a) * 34;
		out[`pet${i}`] = polygon(
			[
				260 + Math.cos(a) * 12,
				92 + Math.sin(a) * 12,
				px + Math.cos(a + 1.5) * 13,
				py + Math.sin(a + 1.5) * 13,
				260 + Math.cos(a) * 50,
				92 + Math.sin(a) * 50,
				px + Math.cos(a - 1.5) * 13,
				py + Math.sin(a - 1.5) * 13
			].map(Math.round),
			{ tone: climbed ? 'blue' : 'muted', fill: climbed ? 0.35 : 0.06, width: 2 }
		);
	}
	out.time = text(560, 120, climbed ? 'Evening' : 'Morning', { size: 22 });
	out.note = text(
		560,
		160,
		climbed ? 'the petals have turned blue' : 'a white flower in blue ink',
		{
			size: 17,
			bold: false
		}
	);
	if (!climbed) out.q = text(560, 260, 'How does the colour climb?', { size: 22, tone: 'unknown' });
	return out;
}

// ── Step 2: root hairs ──────────────────────────────────────────────────────
function rootHairs(): Entities {
	return {
		r: rootSection(400, 215, 'dicot', {
			water: true,
			labels: ['rootHairs', 'cortex', 'xylem'],
			highlight: ['rootHairs', 'xylem'],
			highlightTone: 'blue'
		}),
		cap: text(400, 415, 'A young root cut across (light microscope)', { size: 15, bold: false })
	};
}

// ── Steps 3, 5: xylem and phloem tubes ──────────────────────────────────────
function xylemTubes(fade = false): Entities {
	const out: Entities = {};
	const a = fade ? 0.35 : 1;
	[110, 170, 230].forEach((x, i) => {
		out[`xt${i}`] = rect(x - 22, 60, 44, 340, { tone: 'blue', fill: 0.12, width: 2.5, alpha: a });
		for (let y = 80; y < 400; y += 26)
			out[`xr${i}_${y}`] = segment(x - 22, y, x + 22, y + (i === 1 ? 10 : 0), {
				tone: 'blue',
				width: i === 1 ? 2 : 3,
				alpha: a
			});
	});
	out.xUp = segment(170, 380, 170, 90, { tone: 'blue', width: 4, arrow: 'end', alpha: a });
	out.xT = text(170, 40, 'xylem', { size: 20, tone: 'blue', alpha: a });
	return out;
}

function xylem(): Entities {
	return {
		...xylemTubes(),
		info: panel(
			330,
			90,
			440,
			[
				'Dead cells joined end to end',
				'End walls gone: one long hollow tube',
				'Walls thickened with lignin',
				'Water and minerals go up, from the roots'
			],
			{ title: 'Xylem vessels', size: 17, lineH: 42 }
		)
	};
}

function phloem(): Entities {
	const out: Entities = { ...xylemTubes(true) };
	const x = 360;
	out.st = rect(x - 26, 60, 52, 340, { tone: 'given', fill: 0.12, width: 2.5 });
	for (const y of [145, 230, 315])
		out[`sp${y}`] = segment(x - 26, y, x + 26, y, { tone: 'given', width: 3, dashed: true });
	[
		[60, 145],
		[145, 230],
		[230, 315],
		[315, 400]
	].forEach(([y0, y1], i) => {
		out[`cc${i}`] = rect(x + 26, y0! + 4, 18, y1! - y0! - 8, {
			tone: 'teal',
			fill: 0.15,
			width: 1.5
		});
		out[`ccn${i}`] = circle(x + 35, (y0! + y1!) / 2, 5, { tone: 'unknown', filled: true });
	});
	for (let i = 0; i < 6; i++)
		out[`sug${i}`] = circle(x - 10 + (i % 2) * 20, 95 + i * 52, 5, { tone: 'given', filled: true });
	out.up = segment(x - 50, 300, x - 50, 120, { tone: 'given', width: 3, arrow: 'end' });
	out.down = segment(x + 62, 120, x + 62, 300, { tone: 'given', width: 3, arrow: 'end' });
	out.pT = text(x, 40, 'phloem', { size: 20, tone: 'given' });
	out.info = panel(
		470,
		90,
		300,
		[
			'Living sieve tubes',
			'Sieve plates full of holes',
			'Companion cells beside them',
			'Sugar goes up or down'
		],
		{ title: 'Phloem', size: 16, lineH: 42 }
	);
	return out;
}

// ── Step 4: celery cut across ───────────────────────────────────────────────
function celery(): Entities {
	return {
		s: stemSection(360, 215, 'dicot', {
			labels: ['bundle', 'xylem'],
			highlight: ['xylem'],
			highlightTone: 'blue',
			names: { xylem: 'xylem: dyed blue' }
		}),
		info: panel(570, 300, 200, ['Cut the stalk across:', 'the dye is only', 'in the xylem'], {
			size: 16,
			lineH: 30
		})
	};
}

// ── Step 6: sources and sinks ───────────────────────────────────────────────
function sourcesSinks(phase: number): Entities {
	return {
		p: plant(300, 228, 'dicot', { arrows: ['water'], phase }),
		toFl: segment(306, 128, 306, 94, { tone: 'given', width: 4, arrow: 'end' }),
		toRoot: segment(282, 130, 282, 330, { tone: 'given', width: 4, arrow: 'end', dashed: true }),
		srcT: text(500, 100, 'source: a leaf making sugar', {
			size: 16,
			tone: 'result',
			anchor: 'start'
		}),
		srcL: segment(340, 104, 492, 100, { tone: 'muted', width: 1.2 }),
		sk1: text(500, 36, 'sink: flowers, fruits, buds', { size: 16, tone: 'given', anchor: 'start' }),
		sk1L: segment(322, 50, 492, 36, { tone: 'muted', width: 1.2 }),
		sk2: text(500, 360, 'sink: roots and stores', { size: 16, tone: 'given', anchor: 'start' }),
		sk2L: segment(296, 360, 492, 360, { tone: 'muted', width: 1.2 }),
		water: text(500, 410, 'xylem: water, upwards', { size: 16, tone: 'blue', anchor: 'start' })
	};
}

// ── Step 7: minerals ────────────────────────────────────────────────────────
function minerals(): Entities {
	const veins = (
		x: number,
		y: number,
		tone: 'result' | 'given',
		id: string,
		w = 1.5
	): Entities => ({
		[`${id}Mid`]: segment(x, y + 80, x, y - 80, { tone, width: w + 1 }),
		[`${id}V1`]: segment(x, y + 30, x - 32, y - 10, { tone, width: w }),
		[`${id}V2`]: segment(x, y + 30, x + 32, y - 10, { tone, width: w }),
		[`${id}V3`]: segment(x, y - 20, x - 24, y - 52, { tone, width: w }),
		[`${id}V4`]: segment(x, y - 20, x + 24, y - 52, { tone, width: w })
	});
	return {
		h: polygon(leafShape(130, 170, 190, 110), { tone: 'result', fill: 0.5, width: 2 }),
		...veins(130, 170, 'result', 'hv'),
		hT: text(130, 300, 'healthy', { size: 17 }),
		n: polygon(leafShape(400, 170, 190, 110), { tone: 'given', fill: 0.4, width: 2 }),
		...veins(400, 170, 'given', 'nv'),
		nT: text(400, 300, 'short of nitrogen', { size: 17 }),
		nT2: text(400, 326, 'pale yellow, poor growth', { size: 15, bold: false }),
		m: polygon(leafShape(670, 170, 190, 110), { tone: 'given', fill: 0.4, width: 2 }),
		...veins(670, 170, 'result', 'mv', 4),
		mT: text(670, 300, 'short of magnesium', { size: 17 }),
		mT2: text(670, 326, 'yellow between the veins', { size: 15, bold: false }),
		older: text(400, 395, 'Both show first in the older, lower leaves', { size: 16 })
	};
}

// ── Step 8: the fertiliser bag ──────────────────────────────────────────────
function bag(): Entities {
	return {
		sack: polygon([80, 90, 300, 90, 315, 380, 65, 380], { tone: 'muted', fill: 0.12, width: 2.5 }),
		sackTop: polygon([80, 90, 120, 70, 260, 70, 300, 90], { tone: 'muted', fill: 0.2, width: 2 }),
		grade: text(190, 190, '10 : 26 : 26', { size: 30 }),
		npk: text(190, 236, 'N : P : K', { size: 22, tone: 'accent' }),
		kg: text(190, 320, '50 kg', { size: 22 }),
		info: panel(
			360,
			70,
			410,
			[
				'N: nitrogen, for proteins and growth',
				'P: phosphorus, for roots, DNA and ATP',
				'K: potassium, for stomata and enzymes',
				'Numbers: % of N, P (as P₂O₅), K (as K₂O)'
			],
			{ title: 'What the numbers mean', size: 16, lineH: 42 }
		),
		work: text(565, 330, '10 % of 50 kg = 5 kg of nitrogen', { size: 18, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'water-and-minerals',
	title: 'Xylem and phloem: a plant’s two pipelines',
	summary:
		'Stand a white flower in ink and by evening its petals are blue. Follow water and minerals up the xylem, sugar both ways in the phloem, and read the numbers on a bag of fertiliser.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['transpiration'],
	metrics: [
		{ key: 'xylem', label: 'Xylem carries' },
		{ key: 'phloem', label: 'Phloem carries' }
	],
	goals: [
		{ text: 'Explain how root hairs take in water and minerals', step: 2 },
		{ text: 'Describe xylem and what it carries', step: 3 },
		{ text: 'Describe phloem, sources and sinks', step: 6 },
		{ text: 'Link nitrate and magnesium to what a shortage looks like', step: 7 },
		{ text: 'Read an N-P-K label', step: 8 }
	],
	steps: [
		{
			short: 'Flower in ink',
			chapter: 'problem',
			title: 'How does the colour climb?',
			body: [
				'Stand a white flower, or a stick of celery, in water coloured with ink or food colouring. In the morning nothing seems to happen.',
				'By evening the petals are streaked with colour, at the top of a stalk with no pump in it. <b>What path did the colour take, and what pulled it up?</b>'
			],
			changes: ['+ a white flower in a beaker of blue ink'],
			metrics: { xylem: '?', phloem: '?' },
			scene: { entities: inkFlower(false) }
		},
		{
			short: 'Root hairs',
			chapter: 'explore',
			title: 'In through the root hairs',
			body: [
				'Water enters a plant near its root tips. Each <b>root hair</b> is a long, thin outgrowth of a single cell on the root’s surface. Thousands of them give the root a huge surface touching the damp soil.',
				'Water moves into root hairs by <b>osmosis</b>. <b>Minerals</b> go in as dissolved ions, often pumped in using energy from respiration. Then both cross the root to the central pipes.'
			],
			changes: ['− flower', '+ a root cut across, with the water route'],
			metrics: { xylem: '?', phloem: '?' },
			scene: { entities: rootHairs() }
		},
		{
			short: 'Xylem',
			chapter: 'explore',
			title: 'Xylem: dead pipes for water',
			body: [
				'The pipes that carry water up are the <b>xylem</b>. A xylem vessel is a column of cells joined end to end. As they mature, the cells die, their contents and end walls disappear, and they leave a <b>hollow tube</b>.',
				'Their walls are thickened with <b>lignin</b>, a tough substance (it makes wood hard) often laid down in rings and spirals. The tubes do not collapse when water is pulled up through them.'
			],
			callout: {
				kind: 'insight',
				text: 'Xylem does not pump. Water is pulled up from the top, by the transpiration from the leaves that you met in the last lesson.'
			},
			changes: ['− root', '+ three xylem vessels with lignin rings', '+ arrow: water up'],
			metrics: { xylem: 'water, minerals', phloem: '?' },
			scene: { entities: xylem() }
		},
		{
			short: 'Cut the stalk',
			chapter: 'prove',
			title: 'Cut the stalk: the dye is in the xylem',
			body: [
				'Cut across the flower’s stalk, a stem, after it has stood in ink. The colour is not spread through the stalk: it shows as small patches in a ring. Each patch is in a <b>vascular bundle</b>, a strand of pipes, and the colour is in its <b>xylem</b>.',
				'In a young dicot stem like this one the bundles sit in a ring. The strings you can pull out of celery are bundles too.'
			],
			changes: ['− xylem tubes', '+ a stem cut across, its xylem dyed blue'],
			metrics: { xylem: 'water, minerals', phloem: '?' },
			scene: { entities: celery() }
		},
		{
			short: 'Phloem',
			chapter: 'explore',
			title: 'Phloem: living pipes for sugar',
			body: [
				'Next to the xylem in every bundle is the <b>phloem</b>. Its tubes, <b>sieve tubes</b>, are made of living cells. Their end walls are left as <b>sieve plates</b>, full of holes, and each has a small <b>companion cell</b> beside it that keeps it working.',
				'Phloem carries <b>sugar</b>, mostly as sucrose dissolved in water, from where it is made to where it is needed.'
			],
			changes: [
				'− stem section',
				'~ the xylem returns, faded',
				'+ a phloem sieve tube and companion cells'
			],
			metrics: { xylem: 'water, minerals', phloem: 'sugar' },
			scene: { entities: phloem() }
		},
		{
			short: 'Sources, sinks',
			chapter: 'explore',
			title: 'Sugar travels both ways',
			body: [
				'A leaf making sugar is a <b>source</b>. Anywhere using or storing sugar is a <b>sink</b>: roots, growing buds, flowers, ripening fruits, a potato tuber filling up.',
				'So phloem sap can flow down to the roots or up to the flowers, wherever the sinks are. This movement of food is called <b>translocation</b>. Xylem carries water <b>up</b>, from the roots.'
			],
			callout: {
				kind: 'tip',
				text: 'A store can become a source. In spring, a sprouting potato sends its stored food up through the phloem to the new shoots.'
			},
			changes: ['− tubes', '+ a plant with sugar arrows up and down', '+ source and sink labels'],
			metrics: { xylem: 'water, minerals: up', phloem: 'sugar: up or down' },
			scene: { entities: sourcesSinks(1) }
		},
		{
			short: 'Minerals',
			chapter: 'explore',
			title: 'What the minerals are for',
			body: [
				'Sugar gives a plant energy and building material, but it contains only carbon, hydrogen and oxygen. To make <b>proteins</b>, a plant needs nitrogen, which it takes up as <b>nitrate</b> ions. To make <b>chlorophyll</b>, it needs <b>magnesium</b>, as well as nitrogen.',
				'A plant short of nitrogen grows slowly and turns pale yellow. One short of magnesium turns yellow between its veins. Yellowing from lack of chlorophyll is called <b>chlorosis</b>.'
			],
			changes: ['− plant', '+ a healthy leaf and two short of a mineral'],
			metrics: { xylem: 'water, minerals: up', phloem: 'sugar: up or down' },
			scene: { entities: minerals() }
		},
		{
			short: 'N-P-K',
			chapter: 'technique',
			title: 'Reading a bag of fertiliser',
			body: [
				'Fertiliser bags carry three numbers, such as <b>10 : 26 : 26</b>. They are the percentages by mass of <b>N</b> (nitrogen), <b>P</b> (phosphorus, counted as phosphate) and <b>K</b> (potassium, counted as potash). K comes from <i>kalium</i>, the Latin name of potassium.',
				'So a 50 kg bag of 10 : 26 : 26 holds 10 % of 50 kg = <b>5 kg</b> of nitrogen. Farmers choose a grade by what their soil and crop lack.'
			],
			callout: {
				kind: 'warn',
				text: 'Fertiliser supplies minerals, not food: the plant still makes all its sugar by photosynthesis. Too much can harm the soil and the rivers and lakes it drains into.'
			},
			changes: ['− leaves', '+ a fertiliser bag', '+ what N, P and K mean'],
			metrics: { xylem: 'water, minerals: up', phloem: 'sugar: up or down' },
			scene: { entities: bag() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The ink took the water’s route',
			body: [
				'Back to the flower in ink. The ink went where the water went: into the cut stalk, up the <b>xylem</b>, and out into the petals, where the water evaporated and left the colour behind.',
				'What pulled it up was <b>transpiration</b>: water evaporating from the flower and leaves drew the column of water, and the ink with it, up the xylem.'
			],
			changes: ['− bag', '~ the flower again, its petals now blue'],
			metrics: { xylem: 'water, minerals: up', phloem: 'sugar: up or down' },
			scene: { entities: inkFlower(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Root hairs</b> give a huge surface: water enters by <b>osmosis</b>, minerals as ions.</li><li><b>Xylem</b>: dead, hollow, <b>lignified</b> vessels carrying water and minerals <b>up</b>, pulled by transpiration.</li><li><b>Phloem</b>: living <b>sieve tubes</b> with <b>companion cells</b>, carrying sugar from <b>sources</b> to <b>sinks</b>, up or down (<b>translocation</b>).</li><li><b>Nitrate</b> → proteins; <b>magnesium</b> → chlorophyll; a shortage causes yellowing (<b>chlorosis</b>).</li><li>N-P-K numbers are percentages of nitrogen, phosphorus and potassium.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: plants make oxygen by day. Do they also breathe, and is it safe to sleep with plants in the room?'
			},
			changes: ['~ the xylem and phloem side by side'],
			metrics: { xylem: 'water, minerals: up', phloem: 'sugar: up or down' },
			scene: { entities: phloem() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A gardener girdles a tree, cutting away a ring of bark (which contains the phloem). Which supply is cut off first?',
			choices: [
				{ text: 'Water to the leaves' },
				{ text: 'Sugar to the roots', correct: true },
				{ text: 'Minerals to the leaves' },
				{ text: 'Carbon dioxide to the leaves' }
			],
			explain:
				'Phloem in the bark carries sugar down to the roots; the xylem in the wood still carries water up.'
		},
		{
			kind: 'number',
			question:
				'How many kilograms of nitrogen are in a 50 kg bag of urea, which is 46 % nitrogen?',
			answer: 23,
			unit: 'kg',
			explain: '$46\\%$ of $50 = 0.46 \\times 50 = 23$ kg.'
		},
		{
			kind: 'choice',
			question:
				'The older leaves of a paddy crop turn pale yellow and the plants grow poorly. Which mineral is most likely short?',
			choices: [
				{ text: 'Nitrogen', correct: true },
				{ text: 'Calcium carbonate' },
				{ text: 'Sodium chloride' }
			],
			explain:
				'Nitrogen is needed for proteins and chlorophyll; a shortage causes general yellowing, starting with older leaves.'
		},
		{
			kind: 'choice',
			question: 'Which is true of xylem vessels?',
			choices: [
				{ text: 'They are living cells that pump water' },
				{ text: 'They carry sugar down to the roots' },
				{ text: 'They have sieve plates and companion cells' },
				{ text: 'They are dead, hollow tubes with lignified walls', correct: true }
			],
			explain: 'Mature xylem vessels are dead, empty tubes; lignin keeps them from collapsing.'
		}
	]
};

export default lesson;
