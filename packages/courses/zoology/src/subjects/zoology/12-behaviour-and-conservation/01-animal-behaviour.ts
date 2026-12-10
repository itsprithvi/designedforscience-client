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
 * Course map: curriculum/zoology/README.md, module 12, `animal-behaviour`.
 * Facts: sea-turtle hatchlings crawl away from tall, dark silhouettes and
 * towards the lower, brighter horizon over the sea (Salmon, Witherington,
 * Lohmann; reviews in Witherington & Martin, FWRI 2000); artificial
 * lighting misorients them, and shielded, low, long-wavelength (amber/red)
 * lights reduce this. Egg-rolling in the greylag goose (Lorenz & Tinbergen
 * 1938): the movement, once started, runs to the end even if the egg is
 * removed. Habituation curve, conditioning (Pavlov), imprinting (Lorenz,
 * 1930s), song learning in white-crowned sparrows (Marler 1970) and
 * Tinbergen's four questions (1963) from Campbell Biology ch. 51.
 * The habituation curve is a schematic, not data.
 * The kit has no turtle or goose: the hatchlings, dune, moon, lamp and
 * eggs are drawn from polygons and circles; birds use the kit's `bird`.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function dome(cx: number, cy: number, rx: number, ry: number, n = 14): number[] {
	const out: number[] = [];
	for (let i = 0; i <= n; i++) {
		const a = Math.PI + (i / n) * Math.PI;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

/** A side-view turtle hatchling standing on the ground at (x, y); f = 1 faces right. */
function hatchling(p: string, x: number, y: number, f = 1, tone: Tone = 'teal'): Entities {
	return {
		[`${p}s`]: polygon(dome(x, y - 3, 15, 12), { tone, fill: 0.45, width: 1.8 }),
		[`${p}h`]: circle(x + f * 19, y - 8, 5, { tone, filled: true }),
		[`${p}f`]: polygon([x + f * 4, y - 4, x + f * 16, y + 2, x + f * 2, y + 1], {
			tone,
			fill: 0.6,
			width: 1.5
		})
	};
}

/** Night beach in side view: dune with bushes on the left, sand, sea on the right. */
function beach(): Entities {
	return {
		dune: polygon([20, 360, 20, 200, 70, 170, 140, 175, 190, 230, 240, 330, 260, 360], {
			tone: 'muted',
			fill: 0.45,
			width: 2
		}),
		bush1: circle(60, 158, 26, { tone: 'muted', filled: true }),
		bush2: circle(112, 150, 30, { tone: 'muted', filled: true }),
		sand: polygon([240, 360, 560, 372, 560, 420, 20, 420, 20, 360], {
			tone: 'given',
			fill: 0.25,
			width: 0
		}),
		sea: polygon([560, 372, 780, 372, 780, 420, 560, 420], { tone: 'blue', fill: 0.3, width: 2 }),
		moon: circle(690, 110, 26, { tone: 'given', filled: true }),
		glint: segment(600, 372, 760, 372, { tone: 'given', width: 4 })
	};
}

function brood(dx: number, f = 1): Entities {
	return {
		...hatchling('h1', 300 + dx, 362, f),
		...hatchling('h2', 345 + dx, 366, f),
		...hatchling('h3', 390 + dx, 368, f)
	};
}

// Step 1
function opening(): Entities {
	return {
		...beach(),
		nest: polygon(dome(340, 392, 50, 18), { tone: 'accent', fill: 0.3, width: 1.5 }),
		...brood(0),
		q: T(480, 300, '?', 36, { tone: 'unknown' }),
		t1: T(450, 60, 'Midnight. Fresh out of the egg.', 18),
		t2: T(450, 90, 'It has never seen the sea.', 16, { bold: false })
	};
}

// Step 2: the cue
function horizon(): Entities {
	return {
		...beach(),
		...brood(90),
		sl1: segment(405, 352, 140, 140, { tone: 'muted', width: 2, dashed: true }),
		sl2: segment(505, 356, 770, 366, { tone: 'given', width: 2, dashed: true }),
		l1: T(300, 120, 'high, dark skyline', 16, { tone: 'muted' }),
		l2: T(640, 300, 'low, bright horizon', 16, { tone: 'given' }),
		go: arrow(470, 395, 545, 395, 'accent', 3),
		t1: T(400, 50, 'Crawl away from the dark and high,', 17),
		t2: T(400, 78, 'towards the bright and low', 17, { bold: false })
	};
}

// Step 3: lights inland
function lights(): Entities {
	const b = beach();
	return {
		...b,
		pole: segment(70, 160, 70, 360, { tone: 'ink', width: 4 }),
		lamp: circle(70, 150, 16, { tone: 'given', filled: true }),
		glow: circle(70, 150, 40, { tone: 'given', dashed: true }),
		...brood(-40, -1),
		go: arrow(250, 395, 175, 395, 'error', 3),
		l1: T(250, 100, 'a bright lamp inland', 16, { tone: 'given', anchor: 'start' }),
		l2: T(470, 300, 'hatchlings head inland', 16, { tone: 'error' }),
		l3: T(470, 326, 'towards roads and predators', 15, { bold: false })
	};
}

// Step 4: fixed action pattern, goose and egg
function goosePanel(p: string, x: number, eggX: number, egg: boolean, cap: string): Entities {
	return {
		[`${p}b`]: rect(x - 115, 110, 230, 220, { tone: 'muted', fill: 0.05, width: 1.5 }),
		[`${p}g`]: animal(x - 25, 225, 'bird', { s: 0.55, facing: 'right' }),
		[`${p}n`]: polygon(dome(x + 60, 290, 42, 14), { tone: 'accent', fill: 0.25, width: 1.5 }),
		...(egg
			? { [`${p}e`]: circle(eggX, 284, 9, { tone: 'given', filled: true }) }
			: { [`${p}e`]: circle(eggX, 284, 9, { tone: 'muted', dashed: true }) }),
		[`${p}c`]: T(x, 360, cap, 14, { bold: false })
	};
}
function eggRolling(): Entities {
	return {
		...goosePanel('a', 150, 190, true, 'egg outside the nest'),
		...goosePanel('b', 400, 440, true, 'neck stretches, rolls it in'),
		...goosePanel('c', 650, 690, false, 'egg taken away: rolling goes on'),
		ar1: arrow(268, 220, 282, 220),
		ar2: arrow(518, 220, 532, 220),
		t: T(400, 60, 'Greylag goose: one fixed movement, run to the end', 18)
	};
}

// Step 5: habituation, slider
const H: Frame = { x: 430, y: 110, w: 300, h: 220, xmin: 0, xmax: 10, ymin: 0, ymax: 100 };
const resp = (n: number) => 100 * Math.pow(0.7, n - 1);
function habituation(n: number) {
	const pts: number[] = [];
	for (let i = 1; i <= n; i++) pts.push(i, R(resp(i)));
	const r = resp(n);
	return {
		scene: {
			entities: {
				ground: segment(40, 330, 380, 330, { tone: 'result', width: 3 }),
				post: segment(210, 330, 210, 170, { tone: 'accent', width: 4 }),
				arms: segment(170, 200, 250, 200, { tone: 'accent', width: 4 }),
				head: circle(210, 158, 16, { tone: 'given', filled: true }),
				bird: animal(R(110 - (r / 100) * 40), R(300 - (r / 100) * 170), 'bird', {
					s: 0.35,
					facing: 'left'
				}),
				cap: T(210, 380, `day ${n} with the scarecrow`, 17),
				ax: axes(H, { xstep: 1, ystep: 20, xlabel: 'day', ylabel: 'how strongly birds flee' }),
				pl: plot(H, pts, { tone: 'accent', width: 3, dots: pts }),
				note: T(580, 420, 'schematic', 14, { bold: false, tone: 'muted' })
			}
		}
	};
}

// Step 6: classical conditioning
function pavlovPanel(p: string, x: number, bell: boolean, food: boolean, cap: string): Entities {
	const out: Entities = {
		[`${p}b`]: rect(x - 115, 120, 230, 210, { tone: 'muted', fill: 0.05, width: 1.5 }),
		[`${p}d`]: animal(x - 20, 240, 'cat', { s: 0.5, label: '' }),
		[`${p}c`]: T(x, 360, cap, 14, { bold: false })
	};
	if (bell)
		out[`${p}bell`] = polygon(dome(x - 70, 170, 16, 22), { tone: 'given', fill: 0.5, width: 2 });
	if (food)
		out[`${p}food`] = polygon(dome(x + 75, 300, 22, 12), { tone: 'accent', fill: 0.5, width: 2 });
	out[`${p}s`] = T(x + 60, 160, 'saliva', 15, { tone: 'blue' });
	return out;
}
function pavlov(): Entities {
	return {
		...pavlovPanel('a', 150, false, true, 'food → saliva'),
		...pavlovPanel('b', 400, true, true, 'bell + food, many times'),
		...pavlovPanel('c', 650, true, false, 'bell alone → saliva'),
		t: T(400, 60, 'Pavlov’s dogs: a new trigger is learned', 18),
		note: T(400, 405, '(a dog, drawn with the kit’s generic mammal outline)', 14, {
			bold: false,
			tone: 'muted'
		})
	};
}

// Step 7: imprinting
function imprinting(): Entities {
	const out: Entities = {
		ground: segment(40, 360, 760, 360, { tone: 'result', width: 3 }),
		man: animal(640, 255, 'human', { s: 0.9 }),
		t: T(330, 70, 'Goslings follow the first moving thing they see', 18),
		t2: T(330, 100, 'in a short window after hatching', 16, { bold: false }),
		l: T(640, 400, 'Konrad Lorenz', 16)
	};
	[0, 1, 2, 3, 4].forEach((i) => {
		out[`g${i}`] = animal(500 - i * 85, 335, 'bird', { s: 0.28, facing: 'right' });
	});
	out.ar = arrow(170, 400, 470, 400, 'accent', 3);
	return out;
}

// Step 8: song learning
function song(): Entities {
	return {
		t: table(
			80,
			110,
			[
				['Young sparrow…', 'Sings as an adult'],
				['hears adults of its species', 'its species’ full song'],
				['raised alone, never hears one', 'a simpler, abnormal song'],
				['hears only another species', 'abnormal, like a bird raised alone']
			],
			{ colW: [320, 320], rowH: 50, header: true, size: 16 }
		),
		k: T(400, 60, 'White-crowned sparrows (Marler, 1970)', 18),
		k2: T(400, 370, 'Inborn template + learning in a sensitive period', 17, { tone: 'accent' })
	};
}

// Step 9: Tinbergen's four questions
function fourQ(): Entities {
	return {
		t: table(
			50,
			90,
			[
				['Question', 'For the hatchling'],
				['How does it work?', 'eyes compare brightness; legs steer'],
				['How does it develop?', 'present at hatching, no practice'],
				['What is it for?', 'hatchlings that reach the sea fast survive'],
				['How did it evolve?', 'shared by all sea turtles: an old trait']
			],
			{ colW: [240, 460], rowH: 52, header: true, size: 16 }
		),
		k: T(400, 60, 'Tinbergen’s four questions', 19)
	};
}

function recapScene(): Entities {
	return {
		...hatchling('h1', 120, 150),
		r1: T(170, 145, 'innate: bright, low horizon', 16, { anchor: 'start' }),
		eg: circle(125, 210, 9, { tone: 'given', filled: true }),
		r2: T(170, 210, 'fixed action pattern: goose egg-rolling', 16, { anchor: 'start' }),
		sc: segment(125, 290, 125, 250, { tone: 'accent', width: 4 }),
		r3: T(170, 270, 'habituation: ignoring the scarecrow', 16, { anchor: 'start' }),
		be: polygon(dome(125, 340, 12, 16), { tone: 'given', fill: 0.5, width: 2 }),
		r4: T(170, 330, 'conditioning: bell → saliva', 16, { anchor: 'start' }),
		go: animal(125, 395, 'bird', { s: 0.22 }),
		r5: T(170, 390, 'imprinting: goslings follow Lorenz', 16, { anchor: 'start' })
	};
}

const lesson: LessonInput = {
	id: 'animal-behaviour',
	title: 'Instinct and learning: how a hatchling finds the sea',
	summary:
		'A turtle hatchling has never seen the sea, yet it crawls straight to it at night. Behaviour can be built in, learned, or both, and biologists ask four kinds of “why”.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['adaptations', 'the-brain'],
	metrics: [],
	goals: [
		{
			text: 'Explain how sea-turtle hatchlings find the sea, and why beach lights kill them',
			step: 3
		},
		{ text: 'Tell innate behaviour from habituation, conditioning and imprinting', step: 7 },
		{ text: 'Use Tinbergen’s four questions to ask “why” about a behaviour', step: 9 }
	],
	steps: [
		{
			short: 'The hatchling',
			chapter: 'problem',
			title: 'How does a hatchling find a sea it has never seen?',
			body: [
				'A sea turtle buries its eggs in the sand and swims away. About two months later the hatchlings dig out, usually at night. No parent shows them the way.',
				'Yet within seconds they turn and scramble towards the water, even when it is out of sight behind a slope of sand. <b>How do they know where the sea is?</b>'
			],
			changes: ['+ a beach at night, a nest and three hatchlings', '+ a “?” towards the sea'],
			scene: { entities: opening() }
		},
		{
			short: 'The cue',
			chapter: 'explore',
			title: 'Away from the dark, towards the bright and low',
			body: [
				'Experiments on beaches and in arenas show what hatchlings use. On the land side there are dunes and trees: a <b>high, dark skyline</b>. Over the sea the horizon is <b>low and open</b>, and at night it is a little brighter, lit by the moon, the stars and their reflection on the water.',
				'A hatchling crawls away from the tall dark shapes and towards the low bright horizon. Once in the water it uses the waves, and later Earth’s magnetic field, to head out to sea.'
			],
			changes: [
				'+ two sight lines: the dune skyline and the sea horizon',
				'~ the hatchlings move seaward'
			],
			scene: { entities: horizon() }
		},
		{
			short: 'Lights inland',
			chapter: 'insight',
			title: 'Why a street lamp can kill a hatchling',
			body: [
				'The rule works on a dark, natural beach. Put a bright lamp, a hotel or a road behind the beach and the brightest direction is now inland. Hatchlings crawl the wrong way, towards roads, drains and predators, and many die of exhaustion or are crushed.',
				'This is why turtle-nesting beaches ask for lights to be switched off, shielded or replaced with dim amber or red lamps, which hatchlings respond to less.'
			],
			callout: {
				kind: 'insight',
				text: 'A behaviour that served turtles for millions of years becomes a trap in a few decades of electric light.'
			},
			changes: ['+ a street lamp on the dune', '~ the hatchlings turn inland'],
			scene: { entities: lights() }
		},
		{
			short: 'Innate behaviour',
			chapter: 'derive',
			title: 'Built in: the sign stimulus and the fixed action',
			body: [
				'The hatchling’s crawl is <b>innate</b>: present the first time, without practice or a teacher, and much the same in every individual. A simple feature of the world, here brightness, triggers it. Such a trigger is called a <b>sign stimulus</b>.',
				'The greylag goose shows how fixed such behaviour can be. If an egg rolls out of the nest, she stretches her neck and rolls it back with her bill. Take the egg away halfway and she finishes the movement anyway. A sequence that, once started, runs to the end is a <b>fixed action pattern</b>.'
			],
			changes: ['− the beach', '+ three panels: a goose rolling an egg back into the nest'],
			scene: { entities: eggRolling() }
		},
		{
			short: 'Habituation',
			chapter: 'explore',
			title: 'Learning to ignore: habituation',
			body: [
				'Drag the slider. A farmer puts a scarecrow in a paddy field. On the first day the birds flee from it. Day after day nothing happens to them, and they flee less and less, until they feed right beside it.',
				'Learning to stop responding to a repeated stimulus that brings neither harm nor reward is <b>habituation</b>, the simplest kind of learning. It saves energy for the things that matter. (The curve is a schematic.)'
			],
			changes: [
				'− the geese',
				'+ a scarecrow and a bird',
				'+ a graph of how strongly birds flee',
				'+ slider: day'
			],
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Day', min: 1, max: 10, step: 1, value: 1 }]
			},
			scene: habituation(1).scene,
			live: (v) => habituation(Math.round(Number(v.n)) || 1)
		},
		{
			short: 'Conditioning',
			chapter: 'explore',
			title: 'Learning by association: conditioning',
			body: [
				'In the early 1900s Ivan Pavlov rang a bell just before feeding his dogs. Food alone makes a dog salivate. After many pairings, <b>the bell alone</b> made the dogs salivate. They had learned to link a new signal with food: <b>classical conditioning</b>.',
				'In <b>operant conditioning</b> an animal learns from the results of its own actions: a rat that presses a lever and gets food presses it more often. Trial and error with a reward is how many animals learn where and how to feed.'
			],
			changes: ['− the scarecrow and graph', '+ three panels: food, bell with food, bell alone'],
			scene: { entities: pavlov() }
		},
		{
			short: 'Imprinting',
			chapter: 'explore',
			title: 'Learning in a window: imprinting',
			body: [
				'In the 1930s Konrad Lorenz hatched greylag goose eggs himself. The goslings followed him everywhere, as they would have followed their mother. They had learned “this is mother” from the first large moving thing they saw.',
				'This is <b>imprinting</b>: fast learning that happens only during a short <b>sensitive period</b>, in geese the first hours to days after hatching, and is hard to undo later.'
			],
			changes: ['− the dogs', '+ Lorenz walking, five goslings following'],
			scene: { entities: imprinting() }
		},
		{
			short: 'Both at once',
			chapter: 'insight',
			title: 'Most behaviour is instinct and learning together',
			body: [
				'Peter Marler raised young white-crowned sparrows in different ways. Birds that heard adults sang the full song of their species. Birds raised alone sang a simpler, abnormal song.',
				'So the song is neither purely innate nor purely learned. The bird is born with a rough <b>template</b> and must hear its species during a sensitive period to fill it in.'
			],
			callout: {
				kind: 'warn',
				text: 'Asking “is it instinct or learning?” is usually the wrong question. Ask how much of each, and when the learning has to happen.'
			},
			changes: [
				'− Lorenz and the goslings',
				'+ table: how a sparrow’s upbringing changes its song'
			],
			scene: { entities: song() }
		},
		{
			short: 'Four questions',
			chapter: 'technique',
			title: 'Four ways to ask “why?”',
			body: [
				'Niko Tinbergen, who shared the 1973 Nobel Prize with Lorenz and Karl von Frisch, pointed out that “why does it do that?” has four different answers.',
				'Two are about the animal’s own life: <b>how it works</b> (nerves, senses, hormones) and <b>how it develops</b>. Two are about evolution: <b>what it is for</b> (how it helps survival and reproduction, so natural selection keeps it) and <b>how it evolved</b> (its history in the ancestors). A full explanation answers all four.'
			],
			changes: ['− the sparrow table', '+ table: the four questions applied to the hatchling'],
			scene: { entities: fourQ() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Turtle hatchlings crawl away from high dark skylines towards the low, brighter sea horizon; artificial lights inland misdirect them.</li><li><b>Innate</b> behaviour works the first time; it is triggered by a <b>sign stimulus</b>, and a <b>fixed action pattern</b> runs to the end once started.</li><li>Learning: <b>habituation</b> (stop responding to the harmless), <b>classical</b> and <b>operant conditioning</b> (learning by association and by results), <b>imprinting</b> (learning in a sensitive period).</li><li>Most behaviour mixes both, like a sparrow’s song.</li><li><b>Tinbergen’s four questions</b>: how it works, how it develops, what it is for, how it evolved.</li></ul>',
				'On a turtle-nesting beach at night, keep torches and phone lights off: you now know why.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how a honeybee tells her sisters where the flowers are.'
			},
			changes: ['− the table', '+ one picture for each kind of behaviour'],
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A new resort lights up its garden next to a turtle-nesting beach. What is most likely to happen to hatchlings there?',
			choices: [
				{ text: 'They reach the sea faster, because they can see better' },
				{ text: 'Many crawl inland towards the lights', correct: true },
				{ text: 'Nothing: they find the sea by smell' },
				{ text: 'They wait in the nest until daylight' }
			],
			explain:
				'Hatchlings head for the brightest, lowest horizon, so bright lights inland pull them the wrong way.'
		},
		{
			kind: 'choice',
			question:
				'Crows in a city stop flying off when buses pass, though they still flee from a cat. What kind of behaviour is this?',
			choices: [
				{ text: 'Imprinting' },
				{ text: 'A fixed action pattern' },
				{ text: 'Classical conditioning' },
				{ text: 'Habituation', correct: true }
			],
			explain:
				'They have learned to stop responding to a repeated stimulus that does them no harm, while still responding to real danger.'
		},
		{
			kind: 'choice',
			question:
				'Your cat runs to the kitchen whenever it hears the tin opener. Which kind of learning is that?',
			choices: [
				{ text: 'Classical conditioning: the sound has become linked with food', correct: true },
				{ text: 'Imprinting: it learned it as a kitten' },
				{ text: 'Habituation: it got used to the sound' },
				{ text: 'Innate behaviour: all cats do it' }
			],
			explain:
				'A neutral sound paired again and again with food comes to trigger the food response on its own.'
		},
		{
			kind: 'choice',
			question:
				'“Hatchlings that reach the sea quickly are more likely to survive and breed.” Which of Tinbergen’s questions does this answer?',
			choices: [
				{ text: 'How does it work?' },
				{ text: 'How does it develop?' },
				{ text: 'What is it for?', correct: true },
				{ text: 'How did it evolve?' }
			],
			explain:
				'It explains the behaviour by how it helps survival and reproduction: its function. “How did it evolve?” asks about its history in the ancestors.'
		}
	]
};

export default lesson;
