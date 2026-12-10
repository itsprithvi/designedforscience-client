import type { Entity } from '@dfs/engine';
import { animal, plant } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 05, food-chains-and-webs.
 * Facts (NCERT Class 10 "Our Environment", Class 12 "Ecosystem"; Campbell):
 * producers make food by photosynthesis; consumers are primary (herbivores),
 * secondary and tertiary; decomposers (bacteria, fungi) break down dead
 * remains of every level; arrows in a food chain point from the food to the
 * eater (the direction food and energy pass). The rat snake (dhaman,
 * Ptyas mucosa) eats rats and frogs; owls and eagles eat rats and snakes.
 * Evidence step: Estes and Palmisano (1974, Science) compared Aleutian
 * islands with and without sea otters: without otters, sea urchins were
 * abundant and kelp was sparse; with otters, kelp forests stood.
 *
 * The rat, the kelp strands and the sea urchins are built from generic
 * shapes (the kit has no rat or urchin).
 */

type Entities = Record<string, Entity>;

/** A simple side-on rat facing right, centred on (x, y). */
function rat(id: string, x: number, y: number, alpha = 1): Entities {
	const body: number[] = [];
	for (let i = 0; i < 16; i++) {
		const a = (i / 16) * Math.PI * 2;
		body.push(Math.round(x + Math.cos(a) * 36), Math.round(y + 4 + Math.sin(a) * 19));
	}
	return {
		[`${id}Body`]: polygon(body, { tone: 'muted', fill: 0.35, width: 2, alpha }),
		[`${id}Head`]: polygon([x + 26, y - 12, x + 54, y + 4, x + 26, y + 16], {
			tone: 'muted',
			fill: 0.35,
			width: 2,
			alpha
		}),
		[`${id}Ear`]: circle(x + 28, y - 13, 7, { tone: 'muted', alpha }),
		[`${id}Eye`]: circle(x + 40, y - 1, 2.5, { tone: 'ink', filled: true, alpha }),
		[`${id}Tail`]: polygon([x - 35, y + 8, x - 52, y + 2, x - 60, y - 12, x - 52, y - 24], {
			tone: 'muted',
			open: true,
			width: 2,
			alpha
		})
	};
}

const arrow = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	o: Partial<{ dashed: boolean; alpha: number }> = {}
) => segment(x1, y1, x2, y2, { tone: 'accent', width: 3, arrow: 'end', ...o });

// ── The chain: rice → rat → rat snake → bird of prey ────────────────────────
const CY = 175;
function chain(levels: 0 | 1 | 2): Entities {
	const out: Entities = {
		rice: plant(100, CY, 'monocot', { s: 0.4, petalTone: 'given' }),
		...rat('rat', 290, CY),
		snake: animal(480, CY, 'snake', { s: 0.55 }),
		bird: animal(690, CY, 'bird', { s: 0.55, facing: 'left' }),
		a1: arrow(165, CY, 232, CY),
		a2: arrow(345, CY, 405, CY),
		a3: arrow(565, CY, 625, CY),
		nRice: text(100, 272, 'rice', { size: 17 }),
		nRat: text(290, 272, 'rat', { size: 17 }),
		nSnake: text(480, 272, 'rat snake', { size: 17 }),
		nBird: text(690, 272, 'eagle', { size: 17 })
	};
	if (levels >= 1) {
		const lv: [number, string, string][] = [
			[100, 'level 1', 'producer'],
			[290, 'level 2', 'primary consumer'],
			[480, 'level 3', 'secondary consumer'],
			[690, 'level 4', 'tertiary consumer']
		];
		lv.forEach(([x, a, b], i) => {
			out[`lv${i}`] = text(x, 302, a, { size: 15, tone: 'result' });
			out[`lw${i}`] = text(x, 324, b, { size: 15, bold: false });
		});
	}
	if (levels >= 2) {
		const ends = [240, 330, 470, 560];
		[100, 290, 480, 690].forEach((x, i) => {
			out[`d${i}`] = segment(x, 338, ends[i]!, 372, {
				tone: 'muted',
				width: 2,
				arrow: 'end',
				dashed: true
			});
		});
		out.decoBox = rect(220, 376, 360, 46, { tone: 'given', fill: 0.12, width: 2 });
		out.deco = text(400, 399, 'decomposers: bacteria and fungi', { size: 17, tone: 'given' });
	}
	return out;
}

// ── Step 1: the question ────────────────────────────────────────────────────
function question(): Entities {
	return {
		rice: plant(140, 230, 'monocot', { s: 0.6, petalTone: 'given' }),
		...rat('rat', 400, 250),
		snake: animal(640, 250, 'snake', { s: 0.7 }),
		cross1: segment(570, 205, 710, 295, { tone: 'error', width: 5 }),
		cross2: segment(570, 295, 710, 205, { tone: 'error', width: 5 }),
		nRice: text(140, 375, 'rice crop', { size: 17 }),
		nRat: text(400, 375, 'rats', { size: 17 }),
		nSnake: text(640, 375, 'rat snakes: all killed', { size: 17, tone: 'error' }),
		q: text(140, 60, '?', { size: 44, tone: 'unknown' }),
		head: text(430, 70, 'What happens to the rice?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: producers ───────────────────────────────────────────────────────
function producer(): Entities {
	return {
		sun: circle(60, 60, 26, { tone: 'given', filled: true }),
		ray1: segment(88, 80, 140, 130, { tone: 'given', width: 3, arrow: 'end' }),
		ray2: segment(70, 92, 110, 145, { tone: 'given', width: 3, arrow: 'end' }),
		rice: plant(140, 260, 'monocot', { s: 0.6, petalTone: 'given' }),
		nRice: text(140, 400, 'rice: a producer', { size: 17, tone: 'result' }),
		info: panel(
			320,
			100,
			440,
			[
				'Takes in light, carbon dioxide and water',
				'Makes sugar by photosynthesis',
				'Builds its whole body from that sugar',
				'Every food chain goes back to one'
			],
			{ title: 'A producer', size: 17, lineH: 44 }
		)
	};
}

// ── Step 6: the food web ────────────────────────────────────────────────────
function web(snakeGone = false): Entities {
	const fade = snakeGone ? 0.25 : 1;
	const out: Entities = {
		rice: plant(100, 290, 'monocot', { s: snakeGone ? 0.3 : 0.4, petalTone: 'given' }),
		...rat('rat', 300, 210),
		hopper: animal(300, 370, 'insect', { s: 0.45 }),
		frog: animal(520, 370, 'frog', { s: 0.45 }),
		snake: { ...animal(520, 200, 'snake', { s: 0.55 }), alpha: fade },
		bird: animal(700, 110, 'bird', { s: 0.5, facing: 'left' }),
		w1: arrow(150, 260, 240, 220),
		w2: arrow(150, 320, 255, 362),
		w3: arrow(352, 372, 470, 372),
		w4: arrow(520, 338, 520, 236, { alpha: fade }),
		w5: arrow(352, 205, 445, 205, { alpha: fade }),
		w6: arrow(585, 185, 650, 135, { alpha: fade }),
		w7: arrow(330, 180, 640, 100),
		nRice: text(100, 400, 'rice', { size: 16 }),
		nRat: text(300, 255, 'rat', { size: 16 }),
		nHopper: text(300, 416, 'grasshopper', { size: 16 }),
		nFrog: text(520, 416, 'frog', { size: 16 }),
		nSnake: text(570, 236, 'rat snake', { size: 16, anchor: 'start', alpha: fade }),
		nBird: text(700, 165, 'owl or eagle', { size: 16 })
	};
	if (snakeGone) {
		Object.assign(out, rat('rat2', 250, 140), rat('rat3', 150, 120));
		out.cross1 = segment(460, 170, 580, 235, { tone: 'error', width: 4 });
		out.cross2 = segment(460, 235, 580, 170, { tone: 'error', width: 4 });
		out.more = text(220, 60, 'more rats', { size: 18, tone: 'error' });
		out.less = text(100, 200, 'less rice', { size: 16, tone: 'error' });
	}
	return out;
}

// ── Step 7: sea otters, urchins and kelp ────────────────────────────────────
function urchin(id: string, x: number, y: number): Entities {
	const out: Entities = { [`${id}`]: circle(x, y, 9, { tone: 'unknown', filled: true }) };
	for (let k = 0; k < 8; k++) {
		const a = (k / 8) * Math.PI * 2;
		out[`${id}s${k}`] = segment(
			Math.round(x + Math.cos(a) * 9),
			Math.round(y + Math.sin(a) * 9),
			Math.round(x + Math.cos(a) * 16),
			Math.round(y + Math.sin(a) * 16),
			{ tone: 'unknown', width: 1.5 }
		);
	}
	return out;
}

function kelp(id: string, x: number, top: number): Entities {
	const pts: number[] = [];
	for (let y = 390; y >= top; y -= 20) pts.push(x + (((390 - y) / 20) % 2 ? 8 : -8), y);
	return { [id]: polygon(pts, { tone: 'result', open: true, width: 4 }) };
}

function otters(): Entities {
	const out: Entities = {
		divider: segment(400, 95, 400, 400, { tone: 'muted', width: 1.5, dashed: true }),
		hL: text(210, 40, 'Islands with sea otters', { size: 18, tone: 'result' }),
		hR: text(590, 40, 'Islands without sea otters', { size: 18, tone: 'error' }),
		seaL: segment(30, 400, 380, 400, { tone: 'muted', width: 3 }),
		seaR: segment(420, 400, 770, 400, { tone: 'muted', width: 3 }),
		cL: text(210, 425, 'few urchins, tall kelp forest', { size: 15, bold: false }),
		cR: text(590, 425, 'many urchins, kelp eaten away', { size: 15, bold: false }),
		chain: text(400, 75, 'kelp → sea urchins → sea otters', { size: 16, tone: 'accent' })
	};
	[60, 105, 150, 195, 240, 285, 330].forEach((x, i) => Object.assign(out, kelp(`kL${i}`, x, 120)));
	Object.assign(out, urchin('uL0', 130, 385), urchin('uL1', 270, 385));
	[470, 600, 720].forEach((x, i) => Object.assign(out, kelp(`kR${i}`, x, 350)));
	[440, 480, 520, 560, 640, 680, 740, 500, 620, 700].forEach((x, i) =>
		Object.assign(out, urchin(`uR${i}`, x, i < 7 ? 385 : 360))
	);
	return out;
}

const lesson: LessonInput = {
	id: 'food-chains-and-webs',
	title: 'Who eats whom: food chains and food webs',
	summary:
		'Kill every rat snake around a paddy field and the rice suffers. Follow food from producers through consumers to decomposers, then see why a web of many links holds up better than a single chain.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['photosynthesis-basics'],
	metrics: [
		{ key: 'start', label: 'Every chain goes back to' },
		{ key: 'levels', label: 'Trophic levels shown' }
	],
	goals: [
		{ text: 'Explain why every food chain goes back to a producer', step: 2 },
		{ text: 'Read a food chain and name its trophic levels', step: 4 },
		{ text: 'Say what decomposers do', step: 5 },
		{ text: 'Explain why a food web is steadier than a single chain', step: 8 }
	],
	steps: [
		{
			short: 'No more snakes',
			chapter: 'problem',
			title: 'What happens to the rice?',
			body: [
				'Rat snakes are common around paddy fields in India. Suppose the farmers around one village killed every rat snake they found.',
				'Nobody touched the rice. Yet a few seasons later the harvest could be smaller. <b>How can killing snakes hurt a crop that snakes never eat?</b>'
			],
			changes: ['+ rice, rats and rat snakes', '+ the snakes crossed out'],
			metrics: { start: '?', levels: '?' },
			scene: { entities: question() }
		},
		{
			short: 'Producers',
			chapter: 'explore',
			title: 'It starts with a plant',
			body: [
				'A rice plant makes its own food. In its leaves, light, carbon dioxide and water become sugar by <b>photosynthesis</b>, and the plant builds its whole body from that sugar.',
				'A living thing that makes its own food, as a plant does from light, is called a <b>producer</b>. Green plants, algae and some bacteria are producers. Every other living thing depends on them for food, directly or through others.'
			],
			changes: ['− rats and snakes', '+ sunlight on the rice', '+ what a producer does'],
			metrics: { start: 'a producer', levels: '?' },
			scene: { entities: producer() }
		},
		{
			short: 'A food chain',
			chapter: 'explore',
			title: 'A food chain: who eats whom',
			body: [
				'Rats eat rice grains. Rat snakes eat rats. Eagles and owls eat snakes. Written in order, this is a <b>food chain</b>: rice → rat → rat snake → eagle.',
				'The arrows point from the food to the eater. They show the way the <b>food, and the energy in it,</b> passes along the chain.'
			],
			callout: {
				kind: 'warn',
				text: 'Read each arrow as “is eaten by”, not “eats”. An arrow from rice to rat means the rice is eaten by the rat.'
			},
			changes: ['~ the rice moves to the left', '+ rat, rat snake and eagle', '+ three arrows'],
			metrics: { start: 'a producer', levels: '?' },
			scene: { entities: chain(0) }
		},
		{
			short: 'Trophic levels',
			chapter: 'insight',
			title: 'Each step is a feeding level',
			body: [
				'Each step along a chain is a <b>trophic level</b> (<i>trophe</i> is Greek for food). Producers are level 1.',
				'Animals that eat plants are <b>primary consumers</b>, or herbivores. Those that eat them are <b>secondary consumers</b>, and the next are <b>tertiary consumers</b>. One animal can sit at different levels in different chains: an owl eating a rat is a secondary consumer.'
			],
			changes: ['+ the level of each living thing'],
			metrics: { start: 'a producer', levels: 4 },
			scene: { entities: chain(1) }
		},
		{
			short: 'Decomposers',
			chapter: 'explore',
			title: 'Where every chain ends',
			body: [
				'Rice stubble, dead rats, snake skins, droppings: everything in the chain dies or leaves waste. <b>Bacteria and fungi</b> feed on these remains and break them down.',
				'They are the <b>decomposers</b>. They return minerals to the soil, where the rice roots take them up again. Without decomposers, the dead would pile up and the soil would run short of minerals.'
			],
			changes: ['+ dashed arrows from every level', '+ decomposers'],
			metrics: { start: 'a producer', levels: 4 },
			scene: { entities: chain(2) }
		},
		{
			short: 'A food web',
			chapter: 'explore',
			title: 'Chains join into a web',
			body: [
				'Real fields are messier. Grasshoppers eat rice leaves; frogs eat grasshoppers; rat snakes eat frogs as well as rats; owls and eagles eat rats as well as snakes.',
				'All these chains cross and join. The whole network of who eats whom in one place is a <b>food web</b>. Most animals have more than one food, and most are eaten by more than one kind of animal.'
			],
			changes: [
				'− levels and decomposers',
				'+ grasshopper and frog',
				'+ arrows joining the chains into a web'
			],
			metrics: { start: 'a producer', levels: 4 },
			scene: { entities: web() }
		},
		{
			short: 'Otters and kelp',
			chapter: 'prove',
			title: 'How do we know one link matters?',
			body: [
				'In the 1970s the ecologists James Estes and John Palmisano compared islands off Alaska. Hunters had wiped out sea otters on some; on others the otters had come back.',
				'Where otters lived, they ate sea urchins, and tall forests of <b>kelp</b>, a large seaweed, stood underwater. Where otters were gone, urchins swarmed and grazed the kelp down to bare rock. Removing one predator changed the producers two steps away.'
			],
			changes: ['− the paddy web', '+ two shores: with and without sea otters'],
			metrics: { start: 'a producer', levels: 3 },
			scene: { entities: otters() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Fewer snakes, more rats, less rice',
			body: [
				'Back to the paddy field. With the rat snakes gone, nothing eats as many rats, so <b>more rats</b> survive and breed. More rats eat <b>more rice</b>.',
				'The web softens the blow: owls and eagles still eat some of the extra rats. In general, a web with many links tends to be <b>steadier</b> than a single chain, because when one food fails, the eaters can switch to another.'
			],
			callout: {
				kind: 'concept',
				text: 'Zoology looks at how animals live together in more detail: predators and prey, competition, parasites and partners.'
			},
			changes: ['~ the snake fades out', '+ more rats', '~ the rice shrinks'],
			metrics: { start: 'a producer', levels: 4 },
			scene: { entities: web(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Producers</b> (green plants, algae) make food from light; every food chain goes back to them.</li><li>A <b>detritus food chain</b> starts with dead remains, which producers first made.</li><li><b>Primary consumers</b> eat plants; <b>secondary</b> and <b>tertiary consumers</b> eat other animals. Each step is a <b>trophic level</b>.</li><li>Arrows point from food to eater: the way food and energy pass.</li><li><b>Decomposers</b> (bacteria, fungi) break down the remains of every level and return minerals to the soil.</li><li>Chains join into a <b>food web</b>; removing one link ripples through the rest.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a forest holds thousands of deer but only a few tigers. Where does the energy go?'
			},
			changes: ['~ the chain with its levels and decomposers'],
			metrics: { start: 'a producer', levels: 4 },
			scene: { entities: chain(2) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'In the chain grass → grasshopper → frog → snake, which trophic level is the frog on?',
			choices: [
				{ text: 'Primary consumer' },
				{ text: 'Secondary consumer', correct: true },
				{ text: 'Producer' },
				{ text: 'Tertiary consumer' }
			],
			explain:
				'The frog eats a primary consumer (the grasshopper), so it is a secondary consumer, on level 3.'
		},
		{
			kind: 'choice',
			question:
				'A diagram shows an arrow from a mango leaf to a caterpillar. What does the arrow mean?',
			choices: [
				{ text: 'Food and energy pass from the leaf to the caterpillar', correct: true },
				{ text: 'The leaf eats the caterpillar' },
				{ text: 'The caterpillar makes food for the leaf' }
			],
			explain:
				'Food-chain arrows point from the food to the eater, the direction food and energy travel.'
		},
		{
			kind: 'choice',
			question:
				'A village pond loses all its small fish, which eat mosquito larvae. What is most likely to happen next?',
			choices: [
				{ text: 'Nothing, because the fish did not eat adult mosquitoes' },
				{ text: 'The pond weeds disappear at once' },
				{ text: 'There are fewer mosquitoes' },
				{ text: 'More mosquito larvae survive, so there are more mosquitoes', correct: true }
			],
			explain:
				'Removing a predator lets its prey multiply, the same ripple as fewer snakes and more rats.'
		},
		{
			kind: 'choice',
			question:
				'Why does a food web with many links usually cope better when one species disappears?',
			choices: [
				{ text: 'Its animals stop needing food' },
				{ text: 'Its eaters can switch to other foods', correct: true },
				{ text: 'Decomposers take the place of the lost species' }
			],
			explain: 'With several food sources, losing one does not starve the animals that eat it.'
		}
	]
};

export default lesson;
