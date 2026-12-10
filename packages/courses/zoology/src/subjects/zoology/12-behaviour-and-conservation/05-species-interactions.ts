import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	plot,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 12, `species-interactions`.
 * Facts (NCERT Class 12, Organisms and Populations; Campbell ch. 54):
 * interaction table mutualism (+,+), competition (−,−), predation (+,−),
 * parasitism (+,−), commensalism (+,0), amensalism (−,0). Brood
 * parasitism: the Asian koel lays eggs in crows' nests; its eggs resemble
 * the host's in size and colour (NCERT). Prickly pear in Australia brought
 * under control by a cactus-feeding moth from its native range; monarch
 * butterfly distasteful from a chemical taken in from its food plant as a
 * caterpillar (NCERT). Gause: Paramecium aurelia outcompetes P. caudatum
 * when grown together; competitive exclusion principle. MacArthur (1958):
 * warblers feeding in different parts of the same spruce trees (resource
 * partitioning). Snowshoe hare–lynx cycle of roughly 10 years from Hudson's
 * Bay Company fur records. Fig and fig-wasp mutualism (NCERT). Cattle egret
 * with grazing cattle, barnacles on whales, clownfish and sea anemone listed
 * as commensalism by NCERT. The two graphs are schematics, not data.
 * Nests, warblers' tree, fig and anemone are drawn from generic shapes.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

function oval(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

// The growing interaction table on the right of most steps.
const ROWS: string[][] = [
	['Predation', '+', '−'],
	['Competition', '−', '−'],
	['Parasitism', '+', '−'],
	['Mutualism', '+', '+'],
	['Commensalism', '+', '0'],
	['Amensalism', '−', '0']
];
function grid(n: number, hl = -1): Entities {
	const rows = [['Interaction', 'A', 'B'], ...ROWS.slice(0, n)];
	return {
		tab: table(450, 100, rows, {
			colW: [170, 75, 75],
			rowH: 40,
			header: true,
			size: 16,
			...(hl >= 0 ? { highlightRow: hl + 1 } : {})
		}),
		key: T(610, 400, '+ gains   − harmed   0 unaffected', 15, { bold: false, tone: 'muted' })
	};
}

// Step 1
function nest(x: number, y: number): Entities {
	return {
		nest: polygon([x - 90, y, x - 70, y + 40, x + 70, y + 40, x + 90, y], {
			tone: 'accent',
			fill: 0.35,
			width: 2
		}),
		br: segment(x - 160, y + 50, x + 160, y + 30, { tone: 'accent', width: 6 })
	};
}
function opening(): Entities {
	return {
		...nest(330, 300),
		crow: animal(470, 220, 'bird', { s: 0.6, facing: 'left', tone: 'ink' }),
		chick: animal(300, 262, 'bird', { s: 0.5, facing: 'right', tone: 'unknown' }),
		cl: T(560, 140, 'house crow', 16),
		kl: T(220, 180, 'koel chick', 16, { tone: 'unknown' }),
		q: T(400, 80, 'Why does the crow feed it?', 20, { tone: 'unknown' }),
		q2: T(400, 400, 'Not its own chick, not even its own species', 16, { bold: false })
	};
}

// Step 2: framework
function framework(): Entities {
	return {
		a: circle(130, 230, 55, { tone: 'given', filled: true }),
		al: T(130, 230, 'A', 24),
		b: circle(330, 230, 55, { tone: 'teal', filled: true }),
		bl: T(330, 230, 'B', 24),
		link: segment(185, 230, 275, 230, { tone: 'muted', width: 3, arrow: 'both' }),
		t: T(230, 340, 'For each species: better off,', 16),
		t2: T(230, 366, 'worse off, or no change?', 16, { bold: false }),
		...grid(0)
	};
}

// Step 3: predation
function predation(): Entities {
	return {
		tg: animal(130, 230, 'tiger', { s: 0.65 }),
		tl: T(130, 310, 'tiger +', 16, { tone: 'result' }),
		ch: rect(270, 200, 110, 60, { tone: 'accent', fill: 0.25, width: 2 }),
		chl: T(325, 230, 'chital', 16),
		cl: T(325, 310, 'chital −', 16, { tone: 'error' }),
		ar: segment(225, 230, 262, 230, { arrow: 'end', width: 3, tone: 'error' }),
		...grid(1, 0)
	};
}

// Step 4: cycles
const C: Frame = { x: 70, y: 110, w: 330, h: 220, xmin: 0, xmax: 30, ymin: 0, ymax: 10 };
function cycles(): Entities {
	const hare: number[] = [];
	const lynx: number[] = [];
	for (let i = 0; i <= 90; i++) {
		const t = (30 * i) / 90;
		hare.push(t, R(5 + 4 * Math.sin((2 * Math.PI * t) / 10)));
		lynx.push(t, R(3 + 2 * Math.sin((2 * Math.PI * (t - 2)) / 10)));
	}
	return {
		ax: axes(C, { xstep: 10, ystep: 2, xlabel: 'years', ylabel: 'numbers' }),
		h: plot(C, hare, { tone: 'given', width: 3 }),
		l: plot(C, lynx, { tone: 'error', width: 3, dashed: true }),
		hl: T(215, 95, 'snowshoe hare', 15, { tone: 'given' }),
		ll: T(362, 95, 'lynx (lags behind)', 15, { tone: 'error' }),
		n: T(235, 410, 'schematic, after fur-trade records', 14, { bold: false, tone: 'muted' }),
		...grid(1, 0)
	};
}

// Step 5: Gause
const P: Frame = { x: 70, y: 120, w: 320, h: 200, xmin: 0, xmax: 16, ymin: 0, ymax: 10 };
function gause(): Entities {
	const au: number[] = [];
	const ca: number[] = [];
	for (let i = 0; i <= 64; i++) {
		const t = i / 4;
		au.push(t, R(8 / (1 + 30 * Math.exp(-0.9 * t))));
		const c = 5 / (1 + 30 * Math.exp(-0.9 * t));
		ca.push(t, R(c * Math.exp(-Math.max(0, t - 5) * 0.35)));
	}
	return {
		ax: axes(P, { xstep: 4, ystep: 2, xlabel: 'days', ylabel: 'number in the tube' }),
		au: plot(P, au, { tone: 'result', width: 3 }),
		ca: plot(P, ca, { tone: 'error', width: 3, dashed: true }),
		aul: T(300, 120, '$\\textit{P. aurelia}$', 16, { tone: 'result' }),
		cal: T(330, 280, '$\\textit{P. caudatum}$', 16, { tone: 'error' }),
		n: T(230, 395, 'grown together (schematic)', 14, { bold: false, tone: 'muted' }),
		...grid(2, 1)
	};
}

// Step 6: warblers
function warblers(): Entities {
	const out: Entities = {
		trunk: segment(230, 400, 230, 70, { tone: 'accent', width: 8 }),
		tree: polygon([230, 60, 90, 390, 370, 390], { tone: 'result', fill: 0.12, width: 2 }),
		z1: segment(110, 160, 350, 160, { tone: 'muted', width: 1.5, dashed: true }),
		z2: segment(100, 270, 360, 270, { tone: 'muted', width: 1.5, dashed: true }),
		...grid(2, 1)
	};
	[
		[175, 125, 'top', 'given'],
		[300, 215, 'outer middle', 'blue'],
		[160, 330, 'lower, inner', 'unknown']
	].forEach(([x, y, n, tone], i) => {
		out[`w${i}`] = animal(Number(x), Number(y), 'bird', { s: 0.22, tone: tone as Tone });
		out[`wl${i}`] =
			i === 0
				? T(245, 128, String(n), 14, { tone: tone as Tone, anchor: 'start' })
				: T(Number(x), Number(y) + 36, String(n), 14, { tone: tone as Tone });
	});
	return out;
}

// Step 7: parasitism
function parasitism(): Entities {
	return {
		...nest(230, 300),
		crow: animal(330, 210, 'bird', { s: 0.5, facing: 'left', tone: 'ink' }),
		chick: animal(200, 262, 'bird', { s: 0.45, facing: 'right', tone: 'unknown' }),
		gape: circle(255, 250, 10, { tone: 'error', filled: true }),
		gl: T(150, 160, 'begging gape:', 15, { tone: 'error' }),
		gl2: T(150, 182, 'a feeding trigger', 15, { tone: 'error', bold: false }),
		l1: T(130, 395, 'koel +', 16, { tone: 'result' }),
		l2: T(330, 395, 'crow −', 16, { tone: 'error' }),
		...grid(3, 2)
	};
}

// Step 8: mutualism
function mutualism(): Entities {
	return {
		fig: polygon(oval(160, 240, 70, 85), { tone: 'result', fill: 0.3, width: 2 }),
		figl: T(160, 360, 'fig', 16, { tone: 'result' }),
		wasp: animal(310, 200, 'insect', { s: 0.35 }),
		wl: T(310, 290, 'fig wasp', 16),
		t1: T(230, 395, 'wasp pollinates; fig feeds its young', 15, { bold: false }),
		...grid(4, 3)
	};
}

// Step 9: commensalism and amensalism
function commensalism(): Entities {
	return {
		cow: animal(170, 260, 'cow', { s: 0.75 }),
		eg: animal(300, 315, 'bird', { s: 0.3, facing: 'left', tone: 'muted' }),
		egl: T(320, 230, 'cattle egret +', 15, { tone: 'result' }),
		cl: T(150, 350, 'cattle 0', 15, { tone: 'muted' }),
		n: T(230, 110, 'Insects flushed by grazing feet', 16),
		n2: T(230, 135, 'are easy prey for the egret', 15, { bold: false }),
		...grid(6, 4)
	};
}

function recapScene(): Entities {
	return {
		...grid(6),
		r1: T(220, 130, 'koel → crow: brood parasite', 16),
		r2: T(220, 180, 'tiger → chital: predator', 16),
		r3: T(220, 230, 'two Paramecium: competitors', 16),
		r4: T(220, 280, 'fig + wasp: mutualists', 16),
		r5: T(220, 330, 'egret on cattle: commensal', 16)
	};
}

const lesson: LessonInput = {
	id: 'species-interactions',
	title: 'Predators, parasites and partners',
	summary:
		'A house crow raises a koel’s chick as its own. Species gain, lose or stay unaffected when they meet: NCERT’s +, − and 0 table, from tigers and deer to figs and their wasps.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['populations'],
	metrics: [],
	goals: [
		{ text: 'Describe predation and predator–prey cycles', step: 4 },
		{ text: 'Explain competition, competitive exclusion and resource partitioning', step: 6 },
		{ text: 'Complete the +/−/0 table: parasitism, mutualism, commensalism, amensalism', step: 9 }
	],
	steps: [
		{
			short: 'The koel chick',
			chapter: 'problem',
			title: 'Why does a crow raise a koel’s chick?',
			body: [
				'In spring, you may see a house crow stuffing food into a noisy, begging chick that is not its own. It is a young <b>Asian koel</b>, the bird whose “ku-oo” call fills Indian summers.',
				'The crow did not lay that egg. The koel did, and flew off. <b>Why does the crow do all the work?</b> To answer, we need a way to sort every meeting between two species.'
			],
			changes: ['+ a crow’s nest with a crow and a koel chick', '+ the question'],
			scene: { entities: opening() }
		},
		{
			short: 'Gain or lose',
			chapter: 'explore',
			title: 'Three outcomes for each side',
			body: [
				'When two species interact, each one can be better off (<b>+</b>), worse off (<b>−</b>), or unaffected (<b>0</b>). Pairing the two outcomes gives a short list of kinds of interaction.',
				'We will fill in NCERT’s table one row at a time, with species A first and B second.'
			],
			changes: ['− the nest', '+ species A and B', '+ an empty table'],
			scene: { entities: framework() }
		},
		{
			short: 'Predation',
			chapter: 'explore',
			title: 'Predation: one eats the other',
			body: [
				'A tiger kills and eats a chital: the predator gains, the prey loses. That is <b>predation (+, −)</b>. A deer grazing grass is a predator of plants in this sense.',
				'Predators keep prey numbers in check. When prickly pear cactus was taken to Australia it spread over millions of hectares, until a moth that eats it in its native range was brought in. Prey fight back: camouflage, speed, spines, and poisons, like the monarch butterfly, which tastes bad from a chemical in the weed it ate as a caterpillar.'
			],
			changes: ['− A and B', '+ a tiger and a chital', '+ row: predation (+, −)'],
			scene: { entities: predation() }
		},
		{
			short: 'Cycles',
			chapter: 'prove',
			title: 'Predators and prey rise and fall together',
			body: [
				'For about a century fur traders in Canada recorded how many snowshoe hare and lynx pelts they bought. The numbers rise and fall in a cycle of roughly 10 years, with lynx peaks following hare peaks.',
				'More hares feed more lynx; more lynx and less food then bring hares down; with fewer hares, lynx starve and decline, and the cycle restarts. Food plants for the hares play a part too.'
			],
			changes: ['− the tiger and chital', '+ a schematic graph of hare and lynx numbers'],
			scene: { entities: cycles() }
		},
		{
			short: 'Competition',
			chapter: 'prove',
			title: 'Competition: both lose',
			body: [
				'When two species need the same limited thing, each takes some of it from the other: <b>competition (−, −)</b>.',
				'In the 1930s Georgy Gause grew two kinds of <i>Paramecium</i> on the same food. Alone, each thrived. Together, <i>P. aurelia</i> kept growing and <i>P. caudatum</i> died out. This led to the <b>competitive exclusion principle</b>: two species competing for exactly the same limited resources cannot live together indefinitely; the weaker one is eliminated.'
			],
			changes: ['− the cycle graph', '+ Gause’s result (schematic)', '+ row: competition (−, −)'],
			scene: { entities: gause() }
		},
		{
			short: 'Sharing',
			chapter: 'insight',
			title: 'How competitors live side by side',
			body: [
				'Yet similar species often do share a habitat. In 1958 Robert MacArthur watched five species of warbler feeding in the same spruce trees. Each hunted insects mostly in a different part of the tree and in a different way.',
				'Dividing up a resource like this is <b>resource partitioning</b>. It lowers competition enough for both species to persist.'
			],
			changes: ['− the graph', '+ a tree with warblers feeding in different zones'],
			scene: { entities: warblers() }
		},
		{
			short: 'Parasitism',
			chapter: 'explore',
			title: 'Parasitism, and the crow’s answer',
			body: [
				'A <b>parasite</b> lives on or in a host and feeds off it, usually without killing it quickly: lice and ticks outside (ectoparasites), tapeworms and liver flukes inside (endoparasites). Parasite gains, host loses: <b>(+, −)</b>.',
				'The koel is a <b>brood parasite</b>: it steals parental care. Its eggs look like the crow’s in size and colour, so the crow does not throw them out. A chick’s gaping, begging mouth is a powerful trigger for feeding, the kind of sign stimulus from the first lesson, so the crow feeds whatever begs in its nest.'
			],
			changes: ['− the tree', '+ the crow feeding the koel chick', '+ row: parasitism (+, −)'],
			scene: { entities: parasitism() }
		},
		{
			short: 'Mutualism',
			chapter: 'explore',
			title: 'Mutualism: both gain',
			body: [
				'Most fig species are pollinated by their own species of tiny wasp. A female wasp enters the fig to lay eggs and pollinates the flowers inside; the fig gives up some of its developing seeds to feed her larvae. Both depend on the other: <b>mutualism (+, +)</b>.',
				'Your own gut is another example. Microbes there get food and a warm home; you get vitamins and help digesting. Cattle could not digest grass without theirs.'
			],
			changes: ['− the nest', '+ a fig and a fig wasp', '+ row: mutualism (+, +)'],
			scene: { entities: mutualism() }
		},
		{
			short: 'The last two',
			chapter: 'explore',
			title: 'Commensalism and amensalism: one side unaffected',
			body: [
				'A cattle egret walks beside grazing cattle and snaps up insects their feet disturb. The egret gains; the cattle, as far as we can tell, neither gain nor lose: <b>commensalism (+, 0)</b>. NCERT also lists barnacles on a whale and a clownfish sheltering in a sea anemone.',
				'In <b>amensalism (−, 0)</b> one species is harmed and the other is unaffected, as when a herd of elephants tramples small plants it does not eat.'
			],
			callout: {
				kind: 'warn',
				text: 'The labels are simplifications. Look closer and “unaffected” often turns out to be a small gain or loss; some biologists class the clownfish and anemone as mutualists.'
			},
			changes: [
				'− the fig',
				'+ a cow and a cattle egret',
				'+ rows: commensalism (+, 0) and amensalism (−, 0)'
			],
			scene: { entities: commensalism() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Predation (+, −)</b> keeps prey in check; predator and prey numbers can cycle together.</li><li><b>Competition (−, −)</b>: by Gause’s <b>competitive exclusion principle</b>, one competitor can eliminate the other; <b>resource partitioning</b> lets similar species coexist.</li><li><b>Parasitism (+, −)</b>: ectoparasites, endoparasites and <b>brood parasites</b> like the koel.</li><li><b>Mutualism (+, +)</b>: fig and fig wasp. <b>Commensalism (+, 0)</b>: cattle egret and cattle. <b>Amensalism (−, 0)</b>.</li></ul>',
				'Next time you hear a koel, look for a harassed crow nearby: you are watching parasitism.'
			],
			callout: {
				kind: 'next',
				text: 'Next: India’s vultures nearly vanished. What happens to everything else when one species goes?'
			},
			changes: ['− the cow and egret', '+ the full table with one example each'],
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Mosquitoes feed on your blood and fly off. What kind of interaction is this?',
			choices: [
				{ text: 'Predation, because it kills you slowly' },
				{ text: 'Commensalism, because you hardly notice' },
				{ text: 'Parasitism (+, −): it feeds on you, you lose a little', correct: true },
				{ text: 'Mutualism' }
			],
			explain: 'The mosquito gains a meal at your cost without killing you, which fits parasitism.'
		},
		{
			kind: 'choice',
			question:
				'Two bird species eat the same seeds on the same island. What does Gause’s principle predict if seeds are scarce?',
			choices: [
				{
					text: 'One species is likely to be eliminated unless they divide the resource',
					correct: true
				},
				{ text: 'Both will thrive, as there is safety in numbers' },
				{ text: 'They will become one species' },
				{ text: 'Nothing changes: competition only matters for predators' }
			],
			explain:
				'Species competing for exactly the same limited resource cannot coexist indefinitely unless they partition it.'
		},
		{
			kind: 'choice',
			question: 'Which pair is NCERT’s example of commensalism?',
			choices: [
				{ text: 'Fig and fig wasp' },
				{ text: 'Koel and crow' },
				{ text: 'Tiger and chital' },
				{ text: 'Cattle egret and grazing cattle', correct: true }
			],
			explain: 'The egret gains insects flushed by the cattle, which are unaffected.'
		},
		{
			kind: 'choice',
			question: 'In predator–prey cycles, why do predator peaks come after prey peaks?',
			choices: [
				{ text: 'Predators breed only in winter' },
				{ text: 'Predator numbers grow only once plenty of prey has fed them', correct: true },
				{ text: 'Prey numbers follow the predators' },
				{ text: 'It is a counting error' }
			],
			explain:
				'Abundant prey lets predators raise more young, so predator numbers rise with a delay.'
		}
	]
};

export default lesson;
