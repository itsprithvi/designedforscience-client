import type { Entity } from '@dfs/engine';
import { animal, cell, microbe, plant } from '@dfs/kit-bio-2d';
import { circle, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 00, what-makes-an-animal.
 * The kit has no sponge, coral or Venus flytrap, so they are built here from
 * polygons, segments and circles (sponge(), coral(), flytrap()).
 * Facts: NCERT Class 11 ch. 4 (Animalia: multicellular, heterotrophic,
 * holozoic, no cell wall, glycogen store); Campbell ch. 32 (most animals pass
 * through a blastula; sponge and coral larvae swim).
 */

type Entities = Record<string, Entity>;

/** Points of an ellipse, rotated by rot degrees. */
function ell(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 28): number[] {
	const r = (rot * Math.PI) / 180;
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const px = rx * Math.cos(a);
		const py = ry * Math.sin(a);
		out.push(
			Math.round((cx + px * Math.cos(r) - py * Math.sin(r)) * 10) / 10,
			Math.round((cy + px * Math.sin(r) + py * Math.cos(r)) * 10) / 10
		);
	}
	return out;
}

/** A vase sponge about 100 wide and 150 tall, centred on (x, y). */
function sponge(p: string, x: number, y: number, k = 1): Entities {
	const out: Entities = {
		[`${p}body`]: polygon(
			[
				x - 35 * k,
				y + 75 * k,
				x - 44 * k,
				y + 10 * k,
				x - 50 * k,
				y - 70 * k,
				x + 50 * k,
				y - 70 * k,
				x + 44 * k,
				y + 10 * k,
				x + 35 * k,
				y + 75 * k
			],
			{ tone: 'given', fill: 0.35, width: 2.5 }
		),
		[`${p}top`]: polygon(ell(x, y - 70 * k, 50 * k, 10 * k), { tone: 'given', fill: 0.7, width: 2 })
	};
	const holes = [
		[-22, -40],
		[8, -45],
		[28, -20],
		[-10, -12],
		[-28, 12],
		[14, 14],
		[-6, 42],
		[20, 48]
	];
	holes.forEach(([dx, dy], i) => {
		out[`${p}h${i}`] = circle(x + dx! * k, y + dy! * k, 5 * k, { tone: 'given', filled: true });
	});
	return out;
}

/** A branching coral about 120 wide and 150 tall, centred on (x, y). */
function coral(p: string, x: number, y: number): Entities {
	const br: [number, number, number, number][] = [
		[0, 75, 0, 15],
		[0, 15, -40, -30],
		[0, 15, 38, -40],
		[0, 15, 4, -65],
		[-40, -30, -55, -60],
		[-40, -30, -20, -55],
		[38, -40, 55, -65],
		[38, -40, 22, -70]
	];
	const out: Entities = {};
	br.forEach(([a, b, c, d], i) => {
		out[`${p}b${i}`] = segment(x + a, y + b, x + c, y + d, { tone: 'accent', width: 9 });
	});
	[
		[-55, -60],
		[-20, -55],
		[55, -65],
		[22, -70],
		[4, -65]
	].forEach(([dx, dy], i) => {
		out[`${p}t${i}`] = circle(x + dx!, y + dy! - 6, 7, { tone: 'accent', filled: true });
	});
	return out;
}

/** A Venus flytrap: stalk, two open trap lobes, two leaves. */
function flytrap(p: string, x: number, y: number): Entities {
	return {
		[`${p}stalk`]: segment(x, y + 75, x, y - 20, { tone: 'result', width: 5 }),
		[`${p}l1`]: polygon(ell(x - 30, y - 45, 38, 15, 35), { tone: 'result', fill: 0.4, width: 2 }),
		[`${p}l2`]: polygon(ell(x + 30, y - 45, 38, 15, -35), { tone: 'result', fill: 0.4, width: 2 }),
		[`${p}f1`]: polygon(ell(x - 34, y + 62, 30, 9, 20), { tone: 'result', fill: 0.3, width: 2 }),
		[`${p}f2`]: polygon(ell(x + 34, y + 62, 30, 9, -20), { tone: 'result', fill: 0.3, width: 2 })
	};
}

/** Small swimming larva: an oval with a fringe of cilia. */
function larva(p: string, x: number, y: number): Entities {
	const out: Entities = {
		[`${p}body`]: polygon(ell(x, y, 30, 18), { tone: 'given', fill: 0.4, width: 2 })
	};
	for (let i = 0; i < 10; i++) {
		const a = (i / 10) * Math.PI * 2;
		const x1 = x + 30 * Math.cos(a);
		const y1 = y + 18 * Math.sin(a);
		const x2 = x + 40 * Math.cos(a);
		const y2 = y + 27 * Math.sin(a);
		out[`${p}c${i}`] = segment(Math.round(x1), Math.round(y1), Math.round(x2), Math.round(y2), {
			tone: 'given',
			width: 1.5
		});
	}
	return out;
}

const Q = (id: string, x: number, y: number): Entities => ({
	[id]: text(x, y, '?', { size: 36, tone: 'unknown' })
});

// ── Step 1 ──────────────────────────────────────────────────────────────────
function threeSuspects(): Entities {
	return {
		...sponge('sp', 150, 200),
		...coral('co', 400, 200),
		...flytrap('ft', 650, 200),
		n0: text(150, 310, 'sponge', { size: 18 }),
		n1: text(400, 310, 'coral', { size: 18 }),
		n2: text(650, 310, 'Venus flytrap', { size: 18 }),
		...Q('q0', 150, 360),
		...Q('q1', 400, 360),
		...Q('q2', 650, 360),
		ask: text(400, 410, 'Which of these are animals?', { size: 18, tone: 'muted' })
	};
}

// ── Step 2: many cells ──────────────────────────────────────────────────────
function manyCells(): Entities {
	const out: Entities = {
		am: microbe(200, 200, 'amoeba', { s: 0.8, label: 'amoeba: one cell, not an animal' })
	};
	// A patch of sponge body: many cells side by side.
	let i = 0;
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 5; c++) {
			const cx = 500 + c * 44 + (r % 2 ? 22 : 0);
			const cy = 130 + r * 40;
			out[`c${i}`] = circle(cx, cy, 20, { tone: 'teal', filled: true });
			out[`n${i}`] = circle(cx, cy, 5, { tone: 'unknown', filled: true });
			i++;
		}
	out.cl = text(588, 330, 'a scrap of sponge: many cells', { size: 16 });
	out.cl2 = text(588, 356, 'each doing a job', { size: 16, bold: false });
	return out;
}

// ── Step 3: making food v. eating it ────────────────────────────────────────
function foodSources(): Entities {
	return {
		pl: plant(200, 215, 'dicot', { s: 0.55, arrows: ['light'] }),
		plL: text(200, 380, 'makes its own food from light', { size: 16 }),
		frog: animal(560, 240, 'frog', { s: 0.75 }),
		fly: animal(700, 120, 'insect', { s: 0.35 }),
		eat: segment(670, 138, 600, 195, { arrow: 'end', tone: 'accent', width: 2.5 }),
		frL: text(580, 380, 'must eat other living things', { size: 16 })
	};
}

// ── Step 4: fungus v. animal ────────────────────────────────────────────────
function digestInside(phase: number): Entities {
	const out: Entities = {
		fu: microbe(200, 215, 'fungus', { s: 0.75, phase }),
		fuL: text(200, 360, 'mould: digests outside, then absorbs', { size: 16 }),
		bod: polygon(ell(570, 215, 140, 60), { tone: 'teal', fill: 0.15, width: 2.5 }),
		gut: polygon([440, 215, 700, 215], { open: true, tone: 'given', width: 10 }),
		inA: segment(395, 215, 427, 215, { arrow: 'end', tone: 'accent', width: 2.5 }),
		mouth: text(410, 170, 'mouth', { size: 15, tone: 'muted' }),
		anus: text(728, 170, 'anus', { size: 15, tone: 'muted' }),
		anL: text(580, 360, 'animal: takes food in, digests it inside', { size: 16 })
	};
	for (let i = 0; i < 4; i++)
		out[`f${i}`] = circle(450 + ((i * 70 + phase * 240) % 240), 215, 6, {
			tone: 'accent',
			filled: true
		});
	return out;
}

// ── Step 5: no cell wall ────────────────────────────────────────────────────
function noWall(): Entities {
	return {
		ac: cell(210, 190, 'animal', {
			s: 0.75,
			detail: 'simple',
			highlight: ['membrane'],
			label: 'animal cell: a soft membrane only'
		}),
		pc: cell(590, 190, 'plant', {
			s: 0.75,
			detail: 'simple',
			highlight: ['wall'],
			label: 'plant cell: a stiff wall outside it'
		}),
		store: text(400, 400, 'Animals store food as glycogen and fat; plants store starch.', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 6: from egg to embryo ──────────────────────────────────────────────
function embryo(): Entities {
	const out: Entities = {
		z: circle(110, 200, 42, { tone: 'given', filled: true }),
		zn: circle(110, 200, 9, { tone: 'unknown', filled: true }),
		zl: text(110, 290, 'fertilised egg', { size: 16 }),
		a1: segment(162, 200, 200, 200, { arrow: 'end', width: 2 }),
		t1: circle(240, 200, 21, { tone: 'given', filled: true }),
		t2: circle(282, 200, 21, { tone: 'given', filled: true }),
		tl: text(261, 290, '2 cells', { size: 16 }),
		a2: segment(314, 200, 352, 200, { arrow: 'end', width: 2 }),
		f1: circle(390, 180, 19, { tone: 'given', filled: true }),
		f2: circle(428, 180, 19, { tone: 'given', filled: true }),
		f3: circle(390, 218, 19, { tone: 'given', filled: true }),
		f4: circle(428, 218, 19, { tone: 'given', filled: true }),
		fl: text(409, 290, '4 cells', { size: 16 }),
		a3: segment(462, 200, 500, 200, { arrow: 'end', width: 2 }),
		bl: text(590, 290, 'hollow ball (blastula)', { size: 16 }),
		a4: segment(660, 200, 690, 200, { arrow: 'end', width: 2 }),
		young: animal(735, 205, 'frog', { s: 0.35 }),
		yl: text(735, 290, 'young', { size: 16 }),
		note: text(400, 380, 'The cells keep dividing, then take on different jobs.', {
			size: 16,
			bold: false
		})
	};
	for (let i = 0; i < 14; i++) {
		const a = (i / 14) * Math.PI * 2;
		out[`b${i}`] = circle(
			Math.round(590 + 44 * Math.cos(a)),
			Math.round(200 + 44 * Math.sin(a)),
			10,
			{ tone: 'given', filled: true }
		);
	}
	return out;
}

// ── Step 7: moving at some stage ────────────────────────────────────────────
function larvaSettles(): Entities {
	return {
		...larva('lv', 160, 180),
		lvL: text(160, 270, 'sponge larva swims', { size: 16 }),
		w1: polygon([60, 330, 100, 322, 140, 330, 180, 322, 220, 330, 260, 322], {
			open: true,
			tone: 'blue',
			width: 1.5
		}),
		go: segment(260, 190, 420, 190, { arrow: 'end', tone: 'accent', width: 2.5 }),
		goL: text(340, 160, 'settles on a rock', { size: 15, tone: 'muted' }),
		...sponge('sp', 590, 205, 0.9),
		rock: polygon([480, 290, 700, 290, 680, 320, 500, 320], { tone: 'muted', fill: 0.4 }),
		spL: text(590, 360, 'adult sponge stays put', { size: 16 })
	};
}

// ── Step 8: the checklist ───────────────────────────────────────────────────
function checklist(hl?: number): Entities {
	return {
		t: table(
			40,
			90,
			[
				['', 'Sponge', 'Coral', 'Flytrap', 'Mushroom'],
				['Many cells', 'yes', 'yes', 'yes', 'yes'],
				['Takes food in and digests it', 'yes', 'yes', 'no', 'no'],
				['No cell walls', 'yes', 'yes', 'no', 'no'],
				['Moves about at some stage', 'yes', 'yes', 'no', 'no'],
				['An animal?', 'yes', 'yes', 'no: a plant', 'no: a fungus']
			],
			{ colW: [260, 105, 105, 120, 130], rowH: 44, header: true, size: 15, highlightRow: hl }
		)
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...sponge('sp', 130, 170, 0.8),
		...coral('co', 330, 170),
		ok: text(230, 300, 'animals', { size: 20, tone: 'result' }),
		...flytrap('ft', 510, 170),
		mu: microbe(665, 170, 'fungus', { s: 0.4 }),
		no: text(610, 300, 'not animals', { size: 20, tone: 'error' }),
		rule: text(400, 380, 'Many cells, eats food, no cell walls, grows from an embryo', {
			size: 17
		})
	};
}

const lesson: LessonInput = {
	id: 'what-makes-an-animal',
	title: 'What makes an animal an animal?',
	summary:
		'A sponge never walks and coral looks like rock, yet both are animals. A Venus flytrap eats insects and is a plant. Four features decide it.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'cells', label: 'Sponge: many cells?' },
		{ key: 'eats', label: 'Eats food?' },
		{ key: 'wall', label: 'Cell walls?' },
		{ key: 'moves', label: 'Moves at some stage?' }
	],
	goals: [
		{ text: 'List the features that make a living thing an animal', step: 8 },
		{ text: 'Tell eating food apart from making it or absorbing it', step: 4 },
		{ text: 'Explain why a sponge and a coral are animals but a flytrap is not', step: 8 }
	],
	steps: [
		{
			short: 'Three suspects',
			chapter: 'problem',
			title: 'A sponge, a coral and a plant that eats flies',
			body: [
				'A sea sponge sits on a rock all its life. A coral looks like a coloured stone. A Venus flytrap snaps shut on insects and slowly digests them.',
				'Only two of these three are animals. Which two, and what is it about them that decides it? <b>Moving about is not the answer.</b>'
			],
			changes: ['+ a sponge, a coral and a Venus flytrap', '+ a “?” under each'],
			metrics: { cells: '?', eats: '?', wall: '?', moves: '?' },
			scene: { entities: threeSuspects() }
		},
		{
			short: 'Many cells',
			chapter: 'explore',
			title: 'Feature 1: a body made of many cells',
			body: [
				'Every living thing is made of cells, tiny units of life. An amoeba is a single cell that lives on its own. It moves and feeds, but it is not an animal.',
				'Every animal, even a sponge, is built from <b>many cells</b> that work together. In a sponge some cells pump water, some catch food and some build the skeleton.'
			],
			callout: {
				kind: 'concept',
				text: 'Many-celled is <b>multicellular</b>. The cell itself, its parts and how it divides, is taught in full in the Botany course.'
			},
			changes: ['− the three suspects', '+ an amoeba (one cell)', '+ a patch of sponge cells'],
			metrics: { cells: 'yes', eats: '?', wall: '?', moves: '?' },
			scene: { entities: manyCells() }
		},
		{
			short: 'Eating',
			chapter: 'explore',
			title: 'Feature 2: an animal has to eat',
			body: [
				'A green plant makes its own food. Its leaves use sunlight to build sugar from carbon dioxide and water. A frog cannot do that. It has to <b>eat other living things</b> to get both its energy and its building materials.',
				'A sponge eats too: it pumps sea water through tiny pores in its body and catches bits of food from it.'
			],
			callout: {
				kind: 'warn',
				text: 'The Venus flytrap still makes its own food with sunlight. It catches insects for extra nitrogen and minerals, which its poor, boggy soil lacks. Catching insects does not make it an animal.'
			},
			changes: [
				'− amoeba and sponge cells',
				'+ a plant in sunlight',
				'+ a frog catching an insect'
			],
			metrics: { cells: 'yes', eats: 'yes', wall: '?', moves: '?' },
			scene: { entities: foodSources() }
		},
		{
			short: 'Inside, not outside',
			chapter: 'derive',
			title: 'Fungi feed on others too. What is different?',
			body: [
				'A mould on bread or a mushroom also lives on food made by others. But it pours digestive juices out onto its food and soaks up what dissolves. It <b>digests outside its body</b>.',
				'An animal takes its food in first and digests it inside its body, usually in a gut reached through a mouth. A sponge has no gut: its cells take in food particles and digest them inside the cell. Either way the food goes in before it is digested. That is why a sponge counts and a mushroom does not.'
			],
			callout: {
				kind: 'concept',
				text: 'A living thing that cannot make its own food is a <b>heterotroph</b> (<i>hetero</i> = other, <i>troph</i> = feeding). Animals are heterotrophs that take food in and digest it: <b>holozoic</b> nutrition. A plant that makes its own food is an <b>autotroph</b> (<i>auto</i> = self).'
			},
			changes: [
				'− plant and frog',
				'+ a bread mould',
				'+ a simple animal with a gut from mouth to anus'
			],
			metrics: { cells: 'yes', eats: 'yes', wall: '?', moves: '?' },
			scene: { entities: digestInside(1) }
		},
		{
			short: 'No cell walls',
			chapter: 'insight',
			title: 'Feature 3: soft cells with no wall',
			body: [
				'A plant cell sits inside a stiff <b>cell wall</b>, and so does a fungus cell. Animal cells have only a thin, flexible membrane around them.',
				'That softness matters. Animal cells can change shape: a muscle cell shortens, a white blood cell squeezes between other cells. Without walls, a body can bend and move.'
			],
			callout: {
				kind: 'tip',
				text: 'A quick test you can use: cells with walls point to a plant or a fungus. Animal cells never have them.'
			},
			changes: ['− mould and gut', '+ an animal cell and a plant cell, side by side'],
			metrics: { cells: 'yes', eats: 'yes', wall: 'no', moves: '?' },
			scene: { entities: noWall() }
		},
		{
			short: 'An embryo',
			chapter: 'explore',
			title: 'Feature 4: it grows from an embryo',
			body: [
				'Most animals start as one fertilised egg, made when a sperm joins an egg. The egg divides into 2 cells, then 4, then many. This growing young body is an <b>embryo</b>.',
				'In most animals the early embryo becomes a hollow ball of cells, the <b>blastula</b>. Plants have embryos too, inside their seeds, but they never pass through this hollow-ball stage.'
			],
			changes: ['− the two cells', '+ egg → 2 cells → 4 cells → hollow ball → young animal'],
			metrics: { cells: 'yes', eats: 'yes', wall: 'no', moves: '?' },
			scene: { entities: embryo() }
		},
		{
			short: 'Moving, once',
			chapter: 'insight',
			title: 'Most animals move, at least once in life',
			body: [
				'Most animals swim, crawl, walk or fly. Even a sponge moves once: its young form is a tiny larva covered in beating hairs, which swims off and then <b>settles</b> on a rock for life.',
				'Coral starts the same way. Its swimming larva settles, grows into a small soft animal called a polyp, and many polyps together build the stony skeleton you see.'
			],
			callout: {
				kind: 'warn',
				text: 'Movement alone does not make an animal. The flytrap’s leaf snaps shut, and an amoeba crawls. Use all the features together.'
			},
			changes: [
				'− the embryo row',
				'+ a swimming sponge larva',
				'+ the larva settling into an adult sponge'
			],
			metrics: { cells: 'yes', eats: 'yes', wall: 'no', moves: 'as a larva' },
			scene: { entities: larvaSettles() }
		},
		{
			short: 'The checklist',
			chapter: 'prove',
			title: 'Run the checklist',
			body: [
				'Put the three suspects, and a mushroom, through the checklist. The sponge and the coral pass every test. The flytrap is a plant and the mushroom is a fungus.',
				'Biologists group all the living things that pass into one kingdom: <b>Animalia</b>, the animal kingdom.'
			],
			changes: [
				'− larva and sponge',
				'+ table: four features for four living things',
				'~ last row highlighted'
			],
			metrics: { cells: 'yes', eats: 'yes', wall: 'no', moves: 'as a larva' },
			scene: { entities: checklist(5) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An animal is <b>multicellular</b>: made of many cells.</li><li>It is a <b>heterotroph</b> that takes food in and digests it inside (<b>holozoic</b>); plants make food, fungi absorb it.</li><li>Its cells have <b>no cell wall</b>, and it stores food as glycogen and fat.</li><li>It grows from a fertilised egg through an <b>embryo</b>; most pass through a hollow ball, the <b>blastula</b>.</li><li>Most animals move at some stage of life, even if only as a larva.</li></ul>',
				'So next time you snorkel over a reef, you are swimming over animals, not rocks.'
			],
			callout: {
				kind: 'next',
				text: 'Next: a whale, a shark and a dolphin all swim. Why is the whale grouped with you?'
			},
			changes: ['− the table', '+ the animals and the not-animals, side by side'],
			metrics: { cells: 'yes', eats: 'yes', wall: 'no', moves: 'as a larva' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A pitcher plant traps and digests insects in its leaf. Why is it still a plant, not an animal?',
			choices: [
				{ text: 'It cannot move from place to place' },
				{ text: 'It makes its own food from sunlight, and its cells have walls', correct: true },
				{ text: 'It only eats insects, never larger animals' },
				{ text: 'It digests its food very slowly' }
			],
			explain:
				'Like the Venus flytrap, it photosynthesises and has cell walls; the insects only add nutrients its soil lacks.'
		},
		{
			kind: 'choice',
			question:
				'A mushroom cannot make its own food. Which feature still keeps it out of the animal kingdom?',
			choices: [
				{ text: 'It is made of only one cell' },
				{ text: 'It is a plant, because it grows out of soil' },
				{ text: 'It is green' },
				{
					text: 'It digests food outside its body and absorbs it, and its cells have walls',
					correct: true
				}
			],
			explain:
				'Fungi feed on others but digest outside and absorb, and have cell walls; animals take food in and have no walls.'
		},
		{
			kind: 'choice',
			question: 'Which of these is true of a sponge?',
			choices: [
				{
					text: 'It is an animal that swims as a larva and stays fixed as an adult',
					correct: true
				},
				{ text: 'It is a plant, because it never moves' },
				{ text: 'It is a single giant cell' },
				{ text: 'It makes its own food from sunlight' }
			],
			explain:
				'A sponge is many-celled, filters food from water, and its larva swims before settling for life.'
		},
		{
			kind: 'choice',
			question: 'Why can a muscle cell shorten, when a plant cell cannot change shape much?',
			choices: [
				{ text: 'Muscle cells have a thicker wall' },
				{ text: 'Animal cells have only a flexible membrane, no stiff wall', correct: true },
				{ text: 'Plant cells have no membrane' },
				{ text: 'Muscle cells have no nucleus' }
			],
			explain:
				'With no cell wall, an animal cell can bend and change shape; a plant cell is held by its wall.'
		}
	]
};

export default lesson;
