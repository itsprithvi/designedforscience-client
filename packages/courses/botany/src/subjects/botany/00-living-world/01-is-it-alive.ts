import type { Entity } from '@dfs/engine';
import { cell, plant, seed, stoma } from '@dfs/kit-bio-2d';
import { circle, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 00, is-it-alive.
 * Layout: the picture on the left (x 20–350), the growing table of living
 * features on the right (x 365–775). The table keeps the id `tab` and gains
 * one row per step, so the learner watches the checklist build.
 *
 * Facts: NCERT Class 11 ch. 1 calls metabolism and cellular organisation
 * defining features of life (and "consciousness", the ability to sense and
 * respond). IGCSE 0610 lists seven characteristics (MRS GREN). The oldest
 * seed known to have sprouted: a Judean date palm seed from Masada, about
 * 2,000 years old, germinated in 2005 (Sallon et al., Science 2008).
 */

type Entities = Record<string, Entity>;

// ── The flame and the seed ──────────────────────────────────────────────────
function flame(x: number, y: number, k = 1, id = 'f'): Entities {
	// A candle: wax body, wick, and a teardrop flame above it.
	const fp = (pts: number[]) => pts.map((v, i) => (i % 2 === 0 ? x + v * k : y + v * k));
	return {
		[`${id}Wax`]: rect(x - 22 * k, y + 20 * k, 44 * k, 90 * k, {
			tone: 'muted',
			fill: 0.25,
			width: 2
		}),
		[`${id}Wick`]: segment(x, y + 20 * k, x, y + 6 * k, { width: 2 }),
		[`${id}Out`]: polygon(
			fp([0, -70, 16, -36, 20, -10, 12, 6, 0, 10, -12, 6, -20, -10, -16, -36]),
			{
				tone: 'given',
				fill: 0.55,
				width: 2
			}
		),
		[`${id}In`]: polygon(fp([0, -34, 8, -14, 8, 0, 0, 5, -8, 0, -8, -14]), {
			tone: 'accent',
			fill: 0.6,
			width: 1.5
		})
	};
}

// ── The checklist ─────────────────────────────────────────────────────────────
const ROWS: [string, string, string][] = [
	['Made of cells', 'no', 'yes'],
	['Metabolism', 'no', 'yes, slow'],
	['Grows from within', 'no', 'yes'],
	['Reproduces', 'sort of', 'yes'],
	['Senses, responds', 'no', 'yes'],
	['Steady inside', 'no', 'yes']
];

function checklist(n: number, highlightRow?: number): Entities {
	const rows = [['Feature', 'Fire', 'Dry seed'], ...ROWS.slice(0, n)];
	return {
		tab: table(365, 60, rows, {
			colW: [180, 100, 130],
			rowH: 42,
			header: true,
			size: 16,
			...(highlightRow !== undefined ? { highlightRow } : {})
		})
	};
}

const score = (n: number) => {
	const seedYes = ROWS.slice(0, n).filter((r) => r[2].startsWith('yes')).length;
	const fireYes = ROWS.slice(0, n).filter((r) => r[1] === 'yes').length;
	return { fire: `${fireYes} of ${n}`, seed: `${seedYes} of ${n}` };
};

// A patch of embryo cells: small boxes, each with a violet nucleus.
function cellPatch(cx: number, cy: number): Entities {
	const out: Entities = {
		zoomRing: circle(cx, cy, 92, { tone: 'ink' })
	};
	const w = 40;
	const h = 32;
	let i = 0;
	for (let r = -2; r <= 2; r++)
		for (let c = -2; c <= 1; c++) {
			const x = cx + c * w + (r % 2 === 0 ? 0 : w / 2);
			const y = cy + r * h;
			const dx = x + w / 2 - cx;
			const dy = y - cy;
			if (dx * dx + dy * dy > 66 * 66) continue;
			out[`ec${i}`] = rect(x, y - h / 2, w, h, { tone: 'teal', fill: 0.15, width: 1.5 });
			out[`en${i}`] = counter(x + w / 2, y, { r: 5, tone: 'unknown' });
			i++;
		}
	return out;
}

// ── Scenes ────────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...flame(110, 170),
		fLab: text(110, 310, 'a candle flame', { size: 16 }),
		sd: seed(270, 165, 'dicot', { stage: 0, s: 1 }),
		sLab: text(270, 310, 'a dry bean seed', { size: 16 }),
		q: text(190, 380, 'Which one is alive, and why?', { size: 18, tone: 'unknown' }),
		qBig: text(560, 225, '?', { size: 64, tone: 'unknown' })
	};
}

function fireMimics(): Entities {
	return {
		...flame(150, 170, 1.3),
		fLab: text(150, 365, 'a fire grows and spreads', { size: 16 }),
		fireList: panel(
			365,
			70,
			400,
			[
				'Grows and spreads',
				'Takes in fuel',
				'Uses oxygen from the air',
				'Gives off carbon dioxide and heat',
				'A spark can start a new fire'
			],
			{ title: 'What a fire does', size: 16, lineH: 36 }
		)
	};
}

function cellsStep(): Entities {
	return {
		sd: seed(110, 120, 'dicot', { stage: 0, s: 1 }),
		sLab: text(110, 250, 'bean seed', { size: 16 }),
		zoomLine: segment(150, 180, 200, 230, { dashed: true, width: 1.5, tone: 'muted' }),
		...cellPatch(255, 300),
		zLab: text(255, 412, 'its embryo: cells', { size: 15 }),
		...checklist(1, 1)
	};
}

function metabolismStep(): Entities {
	return {
		c: cell(185, 200, 'plant', { detail: 'simple', s: 0.95 }),
		build: text(185, 340, 'builds up: sugar → starch, cellulose', { size: 15, tone: 'result' }),
		brk: text(185, 368, 'breaks down: sugar → energy', { size: 15, tone: 'accent' }),
		cLab: text(185, 405, 'one working plant cell', { size: 15, bold: false }),
		...checklist(2, 2)
	};
}

function growthStep(stage: number): Entities {
	return {
		sd: seed(185, 205, 'dicot', { stage, s: 0.72 }),
		...checklist(3, 3)
	};
}

function reproduceStep(): Entities {
	return {
		pl: plant(185, 215, 'dicot', { s: 0.72, flower: true }),
		mule: text(185, 410, 'A mule is sterile, yet it is alive', { size: 15, tone: 'unknown' }),
		...checklist(4, 4)
	};
}

function respondStep(): Entities {
	return {
		sun: circle(50, 60, 26, { tone: 'given', filled: true }),
		ray: segment(80, 78, 125, 108, { arrow: 'end', width: 3, tone: 'given' }),
		pl: { ...plant(205, 215, 'dicot', { s: 0.72, flower: true }), turn: 10, origin: [205, 350] },
		pLab: text(205, 412, 'a shoot grows toward light', { size: 15 }),
		...checklist(5, 5)
	};
}

function steadyStep(): Entities {
	return {
		st: stoma(185, 190, { open: 0, s: 0.95 }),
		stLab: text(185, 330, 'a dry day: the leaf pore closes', { size: 15 }),
		stLab2: text(185, 356, 'and water stays inside', { size: 15, bold: false }),
		...checklist(6, 6)
	};
}

function waterTest(days: number): Entities {
	const stage = Math.max(0, Math.min(3, days));
	return {
		sd: seed(185, 205, 'dicot', { stage, s: 0.72 }),
		...checklist(6),
		boiled: text(570, 370, 'A boiled seed never sprouts:', { size: 15, tone: 'error' }),
		boiled2: text(570, 396, 'its cells are dead', { size: 15, tone: 'error', bold: false })
	};
}

function recapScene(): Entities {
	return {
		...flame(100, 170),
		fLab: text(100, 310, 'not alive', { size: 16, tone: 'error' }),
		sd: seed(260, 165, 'dicot', { stage: 0, s: 1 }),
		sLab: text(260, 310, 'alive, resting', { size: 16, tone: 'result' }),
		...checklist(6)
	};
}

const lesson: LessonInput = {
	id: 'is-it-alive',
	title: 'Is it alive? What living things do',
	summary:
		'A flame grows, feeds and breathes oxygen. A dry seed sits still for years. So why is the seed alive and the fire not?',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'fire', label: 'Fire: features' },
		{ key: 'seed', label: 'Seed: features' }
	],
	goals: [
		{ text: 'List the features that living things share', step: 9 },
		{ text: 'Explain why no single feature is enough to call something alive', step: 6 },
		{ text: 'Explain why a dry seed is alive', step: 9 }
	],
	steps: [
		{
			short: 'Flame or seed?',
			chapter: 'problem',
			title: 'A flame and a seed',
			body: [
				'A candle flame grows, moves, “feeds” on wax and uses oxygen from the air. A dry bean seed in a packet does nothing you can see, for months or years.',
				'Yet every biologist agrees: the seed is alive and the flame is not. <b>What does the seed have that the fire lacks?</b>'
			],
			changes: ['+ a candle flame', '+ a dry bean seed', '+ a question mark'],
			metrics: { fire: '?', seed: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Fire looks alive',
			chapter: 'explore',
			title: 'Everything a fire can do',
			body: [
				'Look at what a fire does. It grows and spreads. It takes in fuel and oxygen, and gives off carbon dioxide and heat. Carry a spark away and it can start a new fire.',
				'Several of these sound like things living things do. So a short list of “signs of life” is not enough. We need to look closer.'
			],
			callout: {
				kind: 'insight',
				text: 'Burning and breathing are both reactions that use oxygen and give off carbon dioxide. The difference is where and how they happen.'
			},
			changes: ['− seed', '~ flame grows', '+ list: what a fire does'],
			metrics: { fire: '?', seed: '?' },
			scene: { entities: fireMimics() }
		},
		{
			short: 'Made of cells',
			chapter: 'derive',
			title: 'Feature 1: built from cells',
			body: [
				'Cut a soaked bean open and look at the tiny plant inside, the embryo, under a microscope. It is made of thousands of small boxes, each with a control centre called a nucleus. These boxes are <b>cells</b>.',
				'Every living thing is made of one or more cells. A flame is hot, glowing gas. It has no cells at all.'
			],
			changes: ['− list', '+ seed with a zoomed view of its cells', '+ checklist: row 1'],
			metrics: score(1),
			scene: { entities: cellsStep() }
		},
		{
			short: 'Metabolism',
			chapter: 'derive',
			title: 'Feature 2: chemistry kept under control',
			body: [
				'Inside every cell, thousands of chemical reactions run at once. Some build big molecules from small ones, such as starch from sugar. Others break molecules down to release energy.',
				'Each reaction is speeded up and steered by the cell itself. This whole web of controlled reactions is called <b>metabolism</b>. A fire is burning that nothing controls: it runs wherever fuel and oxygen meet.'
			],
			callout: {
				kind: 'concept',
				text: 'NCERT’s Class 11 book has called metabolism and being made of cells (“cellular organisation”) defining features of life: every living thing has them. It also names the ability to sense and respond.'
			},
			changes: ['− seed', '+ one working plant cell', '+ checklist: row 2'],
			metrics: score(2),
			scene: { entities: metabolismStep() }
		},
		{
			short: 'Growth from within',
			chapter: 'explore',
			title: 'Feature 3: growing from the inside',
			body: [
				'A seedling grows because its cells take in water and food, build new material and divide. It grows <b>from within</b>.',
				'A fire grows only by catching more fuel at its edge. A salt crystal in salty water grows by gaining layers on the outside. That kind of growth does not count.'
			],
			changes: ['− cell', '+ a germinating seed', '+ checklist: row 3'],
			metrics: score(3),
			scene: { entities: growthStep(2) }
		},
		{
			short: 'Reproduction',
			chapter: 'insight',
			title: 'Feature 4: making more of their kind',
			body: [
				'Living things make offspring like themselves: a bean plant flowers and sets new beans. This is <b>reproduction</b>.',
				'But it cannot be the test on its own. A mule (the offspring of a horse and a donkey) is almost always sterile, and most worker bees never breed. Both are alive. Life is the whole set of features together, not one of them.'
			],
			callout: {
				kind: 'warn',
				text: 'No single feature proves life. A fire “grows” and a spark “reproduces” it; a mule is sterile. Look for the features together.'
			},
			changes: ['~ seedling becomes a flowering plant', '+ checklist: row 4'],
			metrics: score(4),
			scene: { entities: reproduceStep() }
		},
		{
			short: 'Sensing',
			chapter: 'explore',
			title: 'Feature 5: sensing and responding',
			body: [
				'Living things detect changes around them and respond. A shoot on a windowsill grows toward the light. A seed starts to grow when it gets water and warmth. The leaves of touch-me-not (<i>Mimosa pudica</i>) fold when touched.',
				'A flame flickers in a draught, but only because the air pushes it. Nothing in it detects the wind.'
			],
			changes: ['~ plant turns toward a light', '+ checklist: row 5'],
			metrics: score(5),
			scene: { entities: respondStep() }
		},
		{
			short: 'Steady inside',
			chapter: 'explore',
			title: 'Feature 6: keeping the inside steady',
			body: [
				'A living thing keeps conditions inside it within safe limits while the outside changes. On a hot, dry day, tiny pores on a leaf, called stomata, close, so the leaf loses less water.',
				'Keeping the inside steady has a name: <b>homeostasis</b>. A fire does nothing of the kind. It flares up or dies down with whatever fuel and air it gets.'
			],
			changes: ['− plant', '+ a closed pore on a leaf', '+ checklist: row 6'],
			metrics: score(6),
			scene: { entities: steadyStep() }
		},
		{
			short: 'Wake the seed',
			chapter: 'prove',
			title: 'How do we know a dry seed is alive?',
			body: [
				'Test it. Give seeds water and warmth for a few days. Drag the slider: the seed swells, a root pushes out, then a shoot. Only a living seed can do this. Boil some seeds first and none will ever sprout.',
				'A dry seed holds very little water, so its <b>metabolism runs extremely slowly</b>. It is resting, not dead. This resting state is called <b>dormancy</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Dry seeds are not dead seeds waiting for water: a dead seed never germinates. A date palm seed about 2,000 years old, found at Masada in Israel, sprouted in 2005.'
			},
			changes: ['− leaf pore', '+ a seed with a water slider', '+ a note on boiled seeds'],
			metrics: score(6),
			interact: {
				kind: 'slider',
				controls: [{ key: 'days', label: 'Days with water', min: 0, max: 3, step: 1, value: 0 }]
			},
			scene: { entities: waterTest(0) },
			live: (v) => ({ scene: { entities: waterTest(Number(v.days) || 0) } })
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Life is a <b>set of features</b> that come together: made of <b>cells</b>, <b>metabolism</b>, growth from within, <b>reproduction</b>, sensing and responding, and keeping a steady inside (<b>homeostasis</b>).</li><li>No single feature is enough: a fire grows, and a mule is sterile.</li><li>NCERT’s Class 11 book has named metabolism and cellular organisation as the defining features. IGCSE lists seven: movement, respiration, sensitivity, growth, reproduction, excretion, nutrition (“MRS GREN”).</li><li>A dry seed is alive: <b>dormant</b>, with metabolism slowed almost to a stop.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: one plant, many names. How do botanists everywhere agree on what to call a plant?'
			},
			changes: ['− slider', '+ flame and seed again, with their verdicts'],
			metrics: score(6),
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A salt crystal hanging in very salty water gets bigger each day. Why is it still not alive?',
			choices: [
				{ text: 'It grows too slowly to count' },
				{ text: 'It does not grow at all; it only looks bigger' },
				{
					text: 'It grows by adding layers on the outside, and has no cells or metabolism',
					correct: true
				},
				{ text: 'It cannot move' }
			],
			explain:
				'Living things grow from within, as their cells build new material; the crystal only gains layers from the water around it.'
		},
		{
			kind: 'choice',
			question:
				'A mule is sterile: it (almost always) cannot have offspring. What does this tell you?',
			choices: [
				{ text: 'Reproduction alone cannot decide whether something is alive', correct: true },
				{ text: 'A mule is not really alive' },
				{ text: 'Mules have no cells' },
				{ text: 'Reproduction is the one feature every living thing has' }
			],
			explain:
				'The mule has cells, metabolism and every other feature of life; it is alive even though it cannot breed.'
		},
		{
			kind: 'choice',
			question:
				'Someone says seeds in a packet are dead and “come alive” when watered. What is wrong with that?',
			choices: [
				{ text: 'Nothing: dry seeds have no metabolism at all' },
				{ text: 'Seeds are alive only if they are kept in the fridge' },
				{ text: 'Water does not affect seeds' },
				{
					text: 'Dry seeds are alive but dormant: their metabolism is very slow, and a dead seed never sprouts',
					correct: true
				}
			],
			explain:
				'Watering wakes a living, dormant seed; a seed killed by boiling stays dead however much water it gets.'
		},
		{
			kind: 'choice',
			question: 'Which of these is homeostasis in a plant?',
			choices: [
				{ text: 'Leaf pores closing on a hot, dry day so less water is lost', correct: true },
				{ text: 'A flower opening in spring' },
				{ text: 'A seed falling from a pod' },
				{ text: 'A tree growing taller each year' }
			],
			explain:
				'Homeostasis means keeping the inside steady; closing the stomata keeps the leaf from drying out.'
		}
	]
};

export default lesson;
