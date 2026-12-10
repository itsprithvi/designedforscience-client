import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 12, `animal-communication`.
 * Facts: waggle dance (von Frisch; Nobel 1973 with Lorenz and Tinbergen):
 * on the vertical comb the angle of the waggle run from straight up equals
 * the angle of the food from the sun's direction; waggle-run duration grows
 * with distance (the scale differs between colonies); close food gives a
 * "round dance", now often treated as a waggle dance with very short runs
 * (Campbell ch. 51; Seeley, "Honeybee Democracy"). Langur–chital alarm
 * calls in Indian forests; vervet monkeys' distinct calls for leopard,
 * eagle and snake (Seyfarth, Cheney & Marler 1980). Ant trail pheromones.
 * Peacock train = elongated upper tail coverts; Petrie et al. 1991 found
 * peahens preferred males with more eyespots, Takahashi et al. 2008 did not
 * (so: studies disagree). Haplodiploidy: full sisters r = 0.75, mother to
 * daughter 0.5, sister to brother 0.25 (Hamilton 1964); honeybee queens
 * mate with many drones, so average relatedness of workers is lower.
 * Worker honeybee sting is barbed and stays in mammal skin.
 * Drawn here from generic shapes: hive, comb, flowers, langur, chital,
 * peafowl. Bees and ants use the kit's `insect`.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function oval(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

function hive(x: number, y: number): Entities {
	return {
		hv: polygon(oval(x, y, 50, 60), { tone: 'given', fill: 0.35, width: 2 }),
		hv1: segment(x - 46, y - 20, x + 46, y - 20, { tone: 'given', width: 2 }),
		hv2: segment(x - 48, y + 10, x + 48, y + 10, { tone: 'given', width: 2 }),
		hv3: segment(x - 40, y + 38, x + 40, y + 38, { tone: 'given', width: 2 }),
		hvd: circle(x, y + 50, 7, { tone: 'ink', filled: true })
	};
}

function flowers(x: number, y: number): Entities {
	const out: Entities = {};
	[
		[0, 0],
		[40, 12],
		[-38, 14],
		[18, 36],
		[-14, 40]
	].forEach(([dx, dy], i) => {
		out[`fl${i}`] = circle(x + dx!, y + dy!, 12, { tone: 'error', filled: true });
		out[`fc${i}`] = circle(x + dx!, y + dy!, 4, { tone: 'given', filled: true });
	});
	return out;
}

// Step 1
function opening(): Entities {
	return {
		...hive(150, 250),
		...flowers(640, 240),
		bee: animal(400, 170, 'insect', { s: 0.35 }),
		path: segment(220, 250, 590, 250, { tone: 'muted', width: 2, dashed: true }),
		d: T(400, 280, 'about 1 km', 17),
		q: T(400, 340, 'How does she tell the others where?', 18, { tone: 'unknown' }),
		l1: T(150, 345, 'hive', 16),
		l2: T(640, 320, 'flowers', 16)
	};
}

/** The waggle dance on a vertical comb, run at angle a° from straight up (clockwise +). */
function dance(cx: number, cy: number, a: number, len = 120, p = 'w'): Entities {
	const r = (a * Math.PI) / 180;
	const d = [Math.sin(r), -Math.cos(r)];
	const n = [-d[1]!, d[0]!];
	const zig: number[] = [];
	const steps = Math.max(4, Math.round(len / 12));
	for (let i = 0; i <= steps; i++) {
		const t = -len / 2 + (len * i) / steps;
		const o = i === 0 || i === steps ? 0 : i % 2 ? 9 : -9;
		zig.push(R(cx + d[0]! * t + n[0]! * o), R(cy + d[1]! * t + n[1]! * o));
	}
	const loop = (side: number) => {
		const pts: number[] = [];
		for (let i = 0; i <= 14; i++) {
			const u = Math.PI * (i / 14);
			const t = (len / 2) * Math.cos(u);
			const o = side * 45 * Math.sin(u);
			pts.push(R(cx + d[0]! * t + n[0]! * o), R(cy + d[1]! * t + n[1]! * o));
		}
		return pts;
	};
	const tip: [number, number] = [R(cx + (d[0]! * len) / 2), R(cy + (d[1]! * len) / 2)];
	return {
		[`${p}z`]: polygon(zig, { open: true, tone: 'accent', width: 3 }),
		[`${p}l`]: polygon(loop(1), { open: true, tone: 'muted', width: 1.8, dashed: true }),
		[`${p}r`]: polygon(loop(-1), { open: true, tone: 'muted', width: 1.8, dashed: true }),
		[`${p}h`]: arrow(
			R(cx + (d[0]! * len) / 2 - d[0]! * 4),
			R(cy + (d[1]! * len) / 2 - d[1]! * 4),
			tip[0],
			tip[1],
			'accent',
			3
		)
	};
}

function comb(): Entities {
	return {
		comb: rect(70, 90, 300, 300, { tone: 'given', fill: 0.12, width: 2 }),
		up: arrow(100, 370, 100, 120, 'ink', 2),
		upl: T(130, 110, 'up', 15, { anchor: 'start' }),
		cl: T(220, 415, 'vertical comb, inside the dark hive', 15, { bold: false })
	};
}

// Step 2
function danceShape(): Entities {
	return {
		...comb(),
		...dance(220, 240, 0),
		l1: T(560, 150, 'waggle run: straight,', 17),
		l1b: T(560, 176, 'body shaking side to side', 16, { bold: false }),
		l1a: segment(450, 168, 248, 215, { tone: 'accent', width: 1.5 }),
		l2: T(560, 300, 'return loops: left, then right', 17),
		l2a: segment(445, 300, 270, 280, { tone: 'muted', width: 1.5 }),
		l3: T(560, 370, 'a figure of eight, repeated', 16, { bold: false })
	};
}

// Step 3: direction slider
function direction(a: number) {
	const r = (a * Math.PI) / 180;
	const hx = 590;
	const hy = 330;
	const fx = R(hx + 170 * Math.sin(r));
	const fy = R(hy - 170 * Math.cos(r));
	return {
		scene: {
			entities: {
				...comb(),
				...dance(220, 240, a),
				ang: T(220, 60, `waggle run ${a}° from straight up`, 16, { tone: 'accent' }),
				sun: circle(590, 70, 20, { tone: 'given', filled: true }),
				sunl: T(650, 70, 'sun', 15, { anchor: 'start' }),
				sdir: segment(hx, hy, hx, 100, { tone: 'given', width: 2, dashed: true }),
				hivemap: circle(hx, hy, 14, { tone: 'given', filled: true }),
				hl: T(hx, hy + 36, 'hive (seen from above)', 15, { bold: false }),
				fd: arrow(hx, hy, fx, fy, 'accent', 3),
				fdot: circle(fx, fy, 12, { tone: 'error', filled: true }),
				fang: T(hx, 395, `food ${a}° from the sun’s direction`, 16, { tone: 'accent' })
			}
		}
	};
}

// Step 4: distance
function distance(): Entities {
	return {
		c1: rect(60, 110, 300, 230, { tone: 'given', fill: 0.12, width: 2 }),
		c2: rect(440, 110, 300, 230, { tone: 'given', fill: 0.12, width: 2 }),
		...dance(210, 225, 30, 50, 'a'),
		...dance(590, 225, 30, 150, 'b'),
		t1: T(210, 370, 'short waggle run: food near', 16),
		t2: T(590, 370, 'long waggle run: food far', 16),
		t: T(400, 60, 'Same direction, different distance', 18),
		n: T(400, 410, 'The scale (seconds per km) differs between colonies', 15, {
			bold: false,
			tone: 'muted'
		})
	};
}

// Step 5: alarm calls
function langur(x: number, y: number): Entities {
	const tail: number[] = [];
	for (let i = 0; i <= 10; i++)
		tail.push(R(x + 12 + i * 3), R(y + 10 + i * 9 + Math.sin(i * 0.6) * 6));
	return {
		lgt: polygon(tail, { open: true, tone: 'muted', width: 3 }),
		lgb: polygon(oval(x, y + 5, 14, 22), { tone: 'muted', fill: 0.4, width: 2 }),
		lgh: circle(x, y - 24, 11, { tone: 'muted', filled: true }),
		lgf: circle(x, y - 23, 6, { tone: 'ink', filled: true })
	};
}
function chital(x: number, y: number): Entities {
	return {
		chb: polygon(oval(x, y, 48, 20), { tone: 'accent', fill: 0.35, width: 2 }),
		chn: segment(x + 38, y - 8, x + 58, y - 42, { tone: 'accent', width: 8 }),
		chh: polygon(oval(x + 68, y - 46, 16, 8), { tone: 'accent', fill: 0.4, width: 2 }),
		cha: polygon([x + 58, y - 52, x + 52, y - 80, x + 46, y - 70, x + 52, y - 80, x + 62, y - 84], {
			open: true,
			tone: 'muted',
			width: 2
		}),
		chl1: segment(x + 30, y + 14, x + 32, y + 60, { tone: 'accent', width: 4 }),
		chl2: segment(x - 30, y + 14, x - 32, y + 60, { tone: 'accent', width: 4 }),
		chs1: circle(x - 15, y - 4, 4, { tone: 'given', filled: true }),
		chs2: circle(x + 10, y + 2, 4, { tone: 'given', filled: true })
	};
}
function alarm(): Entities {
	return {
		ground: segment(30, 370, 770, 370, { tone: 'result', width: 3 }),
		trunk: segment(160, 370, 160, 160, { tone: 'accent', width: 10 }),
		crown: polygon(oval(160, 140, 110, 55), { tone: 'result', fill: 0.3, width: 2 }),
		...langur(190, 150),
		call: T(330, 105, '“Kha-kha!”', 18, { tone: 'error' }),
		...chital(460, 305),
		ear: T(500, 210, 'chital look up and freeze', 16),
		tiger: animal(680, 330, 'tiger', { s: 0.55, facing: 'left' }),
		tl: T(680, 410, 'tiger in the grass', 15, { bold: false }),
		lv: T(160, 410, 'langur, high in a tree', 15, { bold: false })
	};
}

// Step 6: pheromones
function ants(): Entities {
	const out: Entities = {
		nest: polygon(oval(110, 300, 60, 30), { tone: 'accent', fill: 0.35, width: 2 }),
		nl: T(110, 360, 'nest', 16),
		food: circle(680, 160, 30, { tone: 'given', filled: true }),
		fl: T(680, 220, 'food', 16),
		trail: polygon([150, 290, 280, 250, 420, 230, 540, 190, 650, 170], {
			open: true,
			tone: 'teal',
			width: 6,
			dashed: true
		}),
		tl: T(400, 300, 'scent trail laid by returning ants', 16, { tone: 'teal' }),
		t: T(400, 60, 'Pheromones: chemical messages within a species', 18)
	};
	[
		[220, 262],
		[340, 236],
		[470, 212],
		[590, 178]
	].forEach(([x, y], i) => {
		out[`a${i}`] = animal(x!, y! - 14, 'insect', { s: 0.18, wings: false });
	});
	return out;
}

// Step 7: peacock
function peafowl(): Entities {
	const out: Entities = {};
	const cx = 260;
	const cy = 300;
	for (let i = 0; i < 9; i++) {
		const a = Math.PI * (0.08 + (0.84 * i) / 8);
		const ex = R(cx - 160 * Math.cos(a));
		const ey = R(cy - 160 * Math.sin(a));
		out[`fan${i}`] = segment(cx, cy, ex, ey, { tone: 'result', width: 3 });
		out[`eye${i}`] = circle(ex, ey, 14, { tone: 'blue', filled: true });
		out[`eyc${i}`] = circle(ex, ey, 5, { tone: 'unknown', filled: true });
	}
	return {
		...out,
		pb: polygon(oval(cx, cy + 10, 24, 40), { tone: 'blue', fill: 0.5, width: 2 }),
		ph: circle(cx, cy - 42, 12, { tone: 'blue', filled: true }),
		pl: T(cx, 395, 'peacock: train up to about 1.5 m', 16),
		hb: polygon(oval(600, 320, 26, 36), { tone: 'muted', fill: 0.4, width: 2 }),
		hh: circle(600, 272, 11, { tone: 'muted', filled: true }),
		hl: T(600, 395, 'peahen: she chooses', 16),
		q: T(600, 180, 'Why grow something so costly?', 17, { tone: 'unknown' })
	};
}

// Step 8: kin selection
function kin(): Entities {
	const base = 370;
	const H = 300;
	const barsData: [string, number, Tone][] = [
		['her sister', 0.75, 'accent'],
		['her own daughter', 0.5, 'given'],
		['her brother', 0.25, 'muted']
	];
	const out: Entities = {
		t: T(400, 55, 'How closely a worker bee is related to…', 18),
		ax: segment(140, base, 660, base, { width: 2 })
	};
	barsData.forEach(([name, v, tone], i) => {
		const x = 170 + i * 170;
		out[`b${i}`] = rect(x, R(base - v * H), 120, R(v * H), { tone, fill: 0.5, width: 1.5 });
		out[`v${i}`] = T(x + 60, R(base - v * H - 18), `${v * 100} %`, 17, { tone });
		out[`n${i}`] = T(x + 60, base + 24, name, 16);
	});
	out.note = T(400, 420, 'full sisters, with the same father (averages)', 15, {
		bold: false,
		tone: 'muted'
	});
	return out;
}

function recapScene(): Entities {
	return {
		...dance(110, 150, 30, 70, 'w'),
		r1: T(190, 150, 'waggle dance: angle = direction, run length = distance', 16, {
			anchor: 'start'
		}),
		al: circle(110, 240, 14, { tone: 'error', filled: true }),
		r2: T(190, 240, 'alarm calls: langurs warn chital of tigers', 16, { anchor: 'start' }),
		ph: circle(110, 320, 14, { tone: 'teal', filled: true }),
		r3: T(190, 320, 'pheromones: chemical trails and signals', 16, { anchor: 'start' }),
		pk: circle(110, 385, 14, { tone: 'blue', filled: true }),
		r4: T(190, 385, 'sexual selection and kin selection', 16, { anchor: 'start' })
	};
}

const lesson: LessonInput = {
	id: 'animal-communication',
	title: 'Bee dances, alarm calls and the peacock’s tail',
	summary:
		'A honeybee dances a map, a langur warns the deer below, a peacock shows off a costly tail and a worker bee dies for her sisters. How animals pass on information, and why.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['animal-behaviour', 'sex-determination'],
	metrics: [],
	goals: [
		{ text: 'Read direction and distance from a honeybee’s waggle dance', step: 4 },
		{ text: 'Give examples of alarm calls and pheromones', step: 6 },
		{
			text: 'Explain the peacock’s tail by sexual selection and the worker bee’s sacrifice by kin selection',
			step: 8
		}
	],
	steps: [
		{
			short: 'The forager',
			chapter: 'problem',
			title: 'How does a bee tell the hive where the flowers are?',
			body: [
				'A honeybee forager finds a field of flowers about a kilometre from her hive. She flies home with nectar. Soon dozens of her sisters fly out, straight to the same field, though none of them followed her.',
				'Inside the hive it is dark, and bees cannot speak. <b>How did she tell them where to go?</b>'
			],
			changes: ['+ a hive, a patch of flowers 1 km away and a bee'],
			scene: { entities: opening() }
		},
		{
			short: 'The dance',
			chapter: 'explore',
			title: 'A dance on the comb',
			body: [
				'In the 1940s the Austrian biologist <b>Karl von Frisch</b> watched returning foragers in glass-walled hives. A bee back from distant food runs a short straight line on the vertical comb, shaking her body from side to side, then loops back and does it again, alternating left and right loops.',
				'This figure-of-eight is the <b>waggle dance</b>. Her sisters crowd behind her and follow it with their antennae in the dark.'
			],
			changes: ['− the field', '+ the comb with the waggle dance drawn on it'],
			scene: { entities: danceShape() }
		},
		{
			short: 'Direction',
			chapter: 'derive',
			title: 'The angle points the way',
			body: [
				'Drag the slider. Outside, the bee flew at some angle to the <b>sun</b>. On the vertical comb she turns that into an angle to <b>straight up</b>. A waggle run straight up means “fly towards the sun”; straight down means “fly away from it”; 60° right of up means “60° to the right of the sun”.',
				'Bees also correct for the sun moving across the sky during the day, using an internal clock.'
			],
			changes: [
				'+ the sun and a map of the hive and food',
				'+ slider: angle of the food from the sun'
			],
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'a',
						label: 'Food’s angle from the sun (°)',
						min: -90,
						max: 90,
						step: 15,
						value: 45
					}
				]
			},
			scene: direction(45).scene,
			live: (v) => direction(Number(v.a))
		},
		{
			short: 'Distance',
			chapter: 'derive',
			title: 'The length of the waggle gives the distance',
			body: [
				'The farther the food, the <b>longer each waggle run lasts</b>. Food a few hundred metres away gets a short run; food a few kilometres away, a long one. How many seconds stand for a kilometre differs a little between colonies.',
				'For food very close to the hive, bees do a quick circling <b>round dance</b>, now seen as a waggle dance with very short runs. Von Frisch shared the 1973 Nobel Prize for this work.'
			],
			callout: {
				kind: 'insight',
				text: 'How we know: researchers moved feeders farther away and timed the dances; later, small radar tags showed recruits flying to where the dance pointed.'
			},
			changes: ['− the slider and map', '+ two combs: a short and a long waggle run'],
			scene: { entities: distance() }
		},
		{
			short: 'Alarm calls',
			chapter: 'explore',
			title: 'A warning shouted from the treetop',
			body: [
				'In Indian forests, grey langurs sit high in the trees and see far. When one spots a tiger or leopard it gives a harsh <b>alarm call</b>. Chital (spotted deer) feeding below look up, freeze and bolt. Chital often feed under langur troops and pick up the fruit and leaves they drop.',
				'Some alarm calls carry detail. East African vervet monkeys give different calls for a leopard, an eagle and a snake, and listeners run up a tree, look up, or look down to match.'
			],
			changes: ['− the combs', '+ a langur in a tree, chital below, a tiger in the grass'],
			scene: { entities: alarm() }
		},
		{
			short: 'Pheromones',
			chapter: 'explore',
			title: 'Messages made of chemicals',
			body: [
				'An ant that finds food lays a scent trail on its way home. Others follow it out, and add to it on their return, so the busiest route gets the strongest smell. When the food runs out, the trail fades.',
				'A chemical released by one animal that changes the behaviour of another of the <b>same species</b> is a <b>pheromone</b>. Moths find mates by them, and a honeybee queen’s pheromones help keep the colony together.'
			],
			changes: ['− the forest', '+ an ant nest, food and a scent trail with ants on it'],
			scene: { entities: ants() }
		},
		{
			short: 'The peacock',
			chapter: 'insight',
			title: 'The peacock’s tail: chosen by the females',
			body: [
				'The Indian peafowl’s “tail” is a train of long feathers that grow above the real tail. It is heavy, slow to grow and may make the male easier for a predator to catch. Natural selection alone would remove it.',
				'Darwin’s answer was <b>sexual selection</b>: peahens choose whom to mate with, and males with the most striking display leave more chicks. Over generations the trait grows, as long as its cost is outweighed by the mates it wins. Studies disagree on exactly which feature peahens judge.'
			],
			callout: {
				kind: 'warn',
				text: 'Not “survival of the strongest”: what is selected is leaving more offspring. A showy male can die younger and still win.'
			},
			changes: ['− the ants', '+ a peacock displaying and a peahen'],
			scene: { entities: peafowl() }
		},
		{
			short: 'Kin selection',
			chapter: 'derive',
			title: 'Why a worker bee dies to defend the hive',
			body: [
				'A worker honeybee’s sting is barbed. In the thick skin of a mammal it sticks, tears out of her body, and she dies. Workers are females that normally never breed, so how can a behaviour that kills its carrier be passed on?',
				'In bees, females come from fertilised eggs and males from unfertilised ones (<b>haplodiploidy</b>, from the sex-determination lesson). So full sisters are on average 75 % related (they share 75 % of the gene copies they inherit, by descent), more than a mother and her own daughter (50 %). Helping relatives who carry the same genes spreads those genes: <b>kin selection</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A honeybee queen mates with many males, so many workers are half-sisters (25 %). Haplodiploidy helps explain worker sacrifice but is not the whole story.'
			},
			changes: ['− the peafowl', '+ bars: genes shared with a sister, a daughter and a brother'],
			scene: { entities: kin() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The honeybee <b>waggle dance</b>: the angle of the run from straight up gives the food’s angle from the sun; the run’s length gives the distance (von Frisch).</li><li><b>Alarm calls</b> warn others: langurs warn chital of tigers; vervets have separate calls for different predators.</li><li><b>Pheromones</b> are chemical signals within a species, like ant trails.</li><li><b>Sexual selection</b>: mate choice can favour costly traits such as the peacock’s train.</li><li><b>Kin selection</b>: helping relatives spreads shared genes; in bees, full sisters are on average 75 % related.</li></ul>',
				'On a forest safari, the guide listens for langur and chital alarm calls: they are often the first sign a tiger is near.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how a falcon under 200 g finds its way from Asia to Africa.'
			},
			changes: ['− the bars', '+ one line for each kind of signal'],
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A bee does her waggle run pointing straight down the comb. Where is the food?',
			choices: [
				{ text: 'Directly towards the sun' },
				{ text: 'Directly away from the sun', correct: true },
				{ text: 'Below the hive, underground' },
				{ text: 'Very close to the hive' }
			],
			explain:
				'Straight up on the comb stands for the sun’s direction, so straight down means the opposite way.'
		},
		{
			kind: 'choice',
			question:
				'A forager’s waggle runs get much longer than yesterday’s. What most likely changed?',
			choices: [
				{ text: 'The food is farther away', correct: true },
				{ text: 'The food is sweeter' },
				{ text: 'The sun has moved' },
				{ text: 'The bee is older' }
			],
			explain: 'The duration of each waggle run grows with the distance to the food.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a pheromone?',
			choices: [
				{ text: 'A langur’s alarm call' },
				{ text: 'The colour of a peacock’s eyespots' },
				{ text: 'A scent a female moth releases that draws males of her species', correct: true },
				{ text: 'The smell of a flower that draws bees' }
			],
			explain:
				'A pheromone is a chemical signal between members of the same species; a flower’s scent acts on a different species.'
		},
		{
			kind: 'choice',
			question:
				'A friend says the peacock’s tail must help it survive, or it would not exist. What is the best reply?',
			choices: [
				{ text: 'Right: it scares predators away' },
				{ text: 'It is a leftover with no use at all' },
				{ text: 'Peacocks grow it by practising their display' },
				{
					text: 'It can lower survival but wins more mates, so it spreads by sexual selection',
					correct: true
				}
			],
			explain:
				'Selection favours what leaves more offspring, and mate choice by peahens rewards the display despite its cost.'
		}
	]
};

export default lesson;
