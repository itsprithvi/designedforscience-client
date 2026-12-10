import type { Entity, Tone } from '@dfs/engine';
import { animal, lifeCycle } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 00, animals-with-backbones.
 * Built from generic shapes: a penguin, a lizard, eggs, two thermometers.
 * Facts: NCERT Class 11 ch. 4 (Vertebrata: Cyclostomata, Chondrichthyes,
 * Osteichthyes, Amphibia, Reptilia, Aves, Mammalia; NCERT's Rana tigrina is
 * now Hoplobatrachus tigerinus); Campbell ch. 34 (ectotherm / endotherm;
 * monotremes lay eggs). The lizard's day temperatures in step 8 are a rough,
 * typical example for a desert lizard that basks (active body temperature
 * near 38 °C), and the lesson says so.
 */

type Entities = Record<string, Entity>;
type Time = 'dawn' | 'noon' | 'night';

const R = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 28): number[] {
	const r = (rot * Math.PI) / 180;
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const px = rx * Math.cos(a);
		const py = ry * Math.sin(a);
		out.push(
			R(cx + px * Math.cos(r) - py * Math.sin(r)),
			R(cy + px * Math.sin(r) + py * Math.cos(r))
		);
	}
	return out;
}

/** Dark back of a penguin: the left half of its body ellipse minus a narrower one. */
function back(cx: number, cy: number, rx: number, ry: number): number[] {
	const out: number[] = [];
	for (let i = 0; i <= 14; i++) {
		const a = Math.PI / 2 + (i / 14) * Math.PI;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	for (let i = 14; i >= 0; i--) {
		const a = Math.PI / 2 + (i / 14) * Math.PI;
		out.push(R(cx - rx * 0.2 + rx * 0.45 * Math.cos(a)), R(cy + ry * 0.92 * Math.sin(a)));
	}
	return out;
}

/** A penguin standing, facing right, about 100 wide and 170 tall. */
function penguin(p: string, x: number, y: number, k = 1): Entities {
	const K = (v: number) => R(v * k);
	return {
		[`${p}body`]: polygon(ell(x, y, K(40), K(62)), { tone: 'muted', fill: 0.12, width: 2 }),
		[`${p}back`]: polygon(back(x, y, K(40), K(62)), { tone: 'ink', fill: 0.6, width: 1.5 }),
		[`${p}head`]: polygon(ell(x + K(4), y - K(66), K(24), K(22)), {
			tone: 'ink',
			fill: 0.6,
			width: 2
		}),
		[`${p}eye`]: circle(x + K(12), y - K(70), K(4), { tone: 'muted' }),
		[`${p}beak`]: polygon([x + K(26), y - K(70), x + K(46), y - K(64), x + K(26), y - K(60)], {
			tone: 'given',
			fill: 0.8,
			width: 1.5
		}),
		[`${p}wing`]: polygon(ell(x - K(14), y - K(4), K(10), K(36), 14), {
			tone: 'ink',
			fill: 0.7,
			width: 1.5
		}),
		[`${p}f1`]: polygon(
			[x - K(18), y + K(60), x + K(2), y + K(60), x - K(4), y + K(72), x - K(22), y + K(72)],
			{
				tone: 'given',
				fill: 0.7,
				width: 1.5
			}
		),
		[`${p}f2`]: polygon(
			[x + K(8), y + K(60), x + K(28), y + K(60), x + K(30), y + K(72), x + K(10), y + K(72)],
			{
				tone: 'given',
				fill: 0.7,
				width: 1.5
			}
		)
	};
}

/** A lizard side on, facing right, about 230 wide. */
function lizard(p: string, x: number, y: number, tone: Tone = 'result'): Entities {
	return {
		[`${p}tail`]: polygon([x - 40, y - 8, x - 150, y + 6, x - 40, y + 10], {
			tone,
			fill: 0.35,
			width: 2
		}),
		[`${p}body`]: polygon(ell(x, y, 50, 16), { tone, fill: 0.35, width: 2 }),
		[`${p}head`]: polygon(ell(x + 64, y - 4, 20, 11), { tone, fill: 0.35, width: 2 }),
		[`${p}eye`]: circle(x + 70, y - 7, 2.5, { tone: 'ink', filled: true }),
		[`${p}l1`]: segment(x + 30, y + 12, x + 40, y + 30, { tone, width: 3 }),
		[`${p}l2`]: segment(x - 30, y + 12, x - 40, y + 30, { tone, width: 3 }),
		[`${p}l3`]: segment(x + 22, y + 12, x + 10, y + 30, { tone, width: 3 }),
		[`${p}l4`]: segment(x - 22, y + 12, x - 12, y + 30, { tone, width: 3 })
	};
}

const egg = (id: string, x: number, y: number, tone: Tone = 'muted'): Entities => ({
	[id]: polygon(ell(x, y, 13, 17), { tone, fill: 0.25, width: 2 })
});

// ── Step 1 ──────────────────────────────────────────────────────────────────
function batAndPenguin(): Entities {
	return {
		bat: animal(220, 180, 'bat', { s: 1.2 }),
		batL: text(220, 290, 'flies, but is not a bird', { size: 17 }),
		...penguin('pg', 580, 190),
		pgL: text(580, 290, 'cannot fly, but is a bird', { size: 17 }),
		q1: text(220, 340, '?', { size: 34, tone: 'unknown' }),
		q2: text(580, 340, '?', { size: 34, tone: 'unknown' }),
		ask: text(400, 400, 'What makes one a mammal and the other a bird?', { size: 18 })
	};
}

// ── Step 2: the five classes ────────────────────────────────────────────────
const CLASS_X = [90, 240, 400, 560, 710];
function fiveClasses(hl = -1): Entities {
	const pics: Entities = {
		c0: animal(CLASS_X[0]!, 180, 'fish', { s: 0.55 }),
		c1: animal(CLASS_X[1]!, 180, 'frog', { s: 0.55 }),
		c2: animal(CLASS_X[2]!, 185, 'snake', { s: 0.5 }),
		c3: animal(CLASS_X[3]!, 180, 'bird', { s: 0.55 }),
		c4: animal(CLASS_X[4]!, 180, 'cat', { s: 0.55 })
	};
	const names = ['fish', 'amphibians', 'reptiles', 'birds', 'mammals'];
	const out: Entities = { ...pics };
	names.forEach((n, i) => {
		out[`n${i}`] = text(CLASS_X[i]!, 260, n, { size: 17, tone: i === hl ? 'accent' : undefined });
	});
	out.spine = segment(40, 310, 760, 310, { tone: 'muted', width: 3 });
	for (let i = 0; i < 24; i++)
		out[`v${i}`] = rect(44 + i * 30, 302, 24, 16, { tone: 'muted', fill: 0.5, width: 1 });
	out.k = text(
		400,
		360,
		'All have a backbone, a skull and a skeleton inside that grows with them',
		{
			size: 16,
			bold: false
		}
	);
	return out;
}

// ── Step 3: fish ────────────────────────────────────────────────────────────
function fish(): Entities {
	return {
		f: animal(400, 200, 'fish', { s: 1.3, labels: true }),
		k: text(400, 395, 'Breathes with gills, swims with fins; most have scales', { size: 17 })
	};
}

// ── Step 4: amphibians ──────────────────────────────────────────────────────
function amphibians(active: number): Entities {
	return {
		lc: lifeCycle(400, 205, ['eggs in water', 'tadpole: gills', 'froglet', 'frog: lungs'], {
			title: 'a frog’s life',
			active,
			rx: 220,
			ry: 125
		}),
		k: text(400, 395, 'Moist skin that breathes too; young in water, adults often on land', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 5: reptiles ────────────────────────────────────────────────────────
function reptiles(): Entities {
	return {
		sn: animal(200, 160, 'snake', { s: 1 }),
		snL: text(200, 240, 'Indian cobra', { size: 16 }),
		...lizard('lz', 560, 170),
		lzL: text(540, 240, 'lizard', { size: 16 }),
		...egg('e1', 360, 320),
		...egg('e2', 392, 324),
		...egg('e3', 424, 320),
		eL: text(400, 365, 'eggs with a tough shell, laid on land', { size: 16 }),
		k: text(400, 410, 'Dry skin covered in scales; lungs; no need for water to breed', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 6: birds ───────────────────────────────────────────────────────────
function birds(): Entities {
	return {
		...penguin('pg', 210, 190),
		bd: animal(470, 190, 'bird', { s: 1 }),
		...egg('e1', 680, 230, 'teal'),
		eL: text(680, 275, 'hard-shelled egg', { size: 15 }),
		pgL: text(210, 300, 'penguin: wings are flippers', { size: 16 }),
		bdL: text(470, 300, 'sparrow', { size: 16 }),
		k: text(400, 360, 'Only birds have feathers. Beak, no teeth. Lay hard-shelled eggs.', {
			size: 17
		})
	};
}

// ── Step 7: mammals ─────────────────────────────────────────────────────────
function mammals(): Entities {
	return {
		bat: animal(170, 170, 'bat', { s: 1.1 }),
		batL: text(170, 260, 'bat: fur, milk, wings of skin', { size: 16 }),
		wh: animal(440, 170, 'whale', { s: 0.8 }),
		whL: text(440, 260, 'whale', { size: 16 }),
		hu: animal(680, 170, 'human', { s: 0.9 }),
		huL: text(680, 260, 'you', { size: 16 }),
		k: text(400, 330, 'Hair, and mothers feed their young on milk', { size: 18 }),
		k2: text(400, 365, 'Most give birth to live young', { size: 16, bold: false })
	};
}

// ── Step 8: ectotherm or endotherm (toggle) ─────────────────────────────────
const TEMPS: Record<Time, { lizard: number; air: string }> = {
	dawn: { lizard: 18, air: 'cold desert dawn' },
	noon: { lizard: 38, air: 'basking in the sun' },
	night: { lizard: 22, air: 'night, under a rock' }
};

function thermo(p: string, x: number, t: number, tone: Tone, name: string): Entities {
	// 0–45 °C → 0–220 scene units, tube from y 330 up to y 110.
	const h = R((t / 45) * 220);
	return {
		[`${p}tube`]: rect(x - 14, 110, 28, 220, { tone: 'muted', fill: 0, width: 2 }),
		[`${p}fill`]: rect(x - 10, 330 - h, 20, h, { tone, fill: 0.7, width: 0 }),
		[`${p}bulb`]: circle(x, 344, 20, { tone, filled: true }),
		[`${p}v`]: text(x + 26, 330 - h, `${t} °C`, { size: 17, anchor: 'start', tone }),
		[`${p}n`]: text(x, 390, name, { size: 16 })
	};
}

function temperature(time: Time) {
	const t = TEMPS[time];
	return {
		scene: {
			entities: {
				...lizard('lz', 230, 160, 'result'),
				lzL: text(230, 220, t.air, { size: 16, tone: 'muted' }),
				...thermo('a', 470, t.lizard, 'given', 'lizard'),
				...thermo('b', 640, 37, 'error', 'you')
			}
		},
		metrics: {
			bat: 'mammal',
			penguin: 'bird',
			heat: time === 'noon' ? 'lizard ≥ you' : 'lizard < you'
		}
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		t: table(
			40,
			60,
			[
				['Class', 'Its mark', 'Breathes', 'Body heat'],
				['Fish', 'gills and fins', 'gills', 'ectotherm'],
				['Amphibians', 'moist skin; young in water', 'gills, then lungs, skin', 'ectotherm'],
				['Reptiles', 'dry scales; shelled eggs', 'lungs', 'ectotherm'],
				['Birds', 'feathers', 'lungs', 'endotherm'],
				['Mammals', 'hair and milk', 'lungs', 'endotherm']
			],
			{ colW: [130, 250, 230, 110], rowH: 50, header: true, size: 15 }
		)
	};
}

const lesson: LessonInput = {
	id: 'animals-with-backbones',
	title: 'Vertebrates: fish, frogs, snakes, birds and you',
	summary:
		'A bat flies but is a mammal; a penguin cannot fly but is a bird. Each vertebrate class has one feature that settles it, and “cold-blooded” turns out to be the wrong word.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['sorting-animals'],
	metrics: [
		{ key: 'bat', label: 'Bat' },
		{ key: 'penguin', label: 'Penguin' },
		{ key: 'heat', label: 'At noon' }
	],
	goals: [
		{ text: 'Name the five vertebrate classes and the feature that defines each', step: 9 },
		{ text: 'Classify a bat and a penguin from their features', step: 7 },
		{ text: 'Use ectotherm and endotherm instead of cold- and warm-blooded', step: 8 }
	],
	steps: [
		{
			short: 'Bat and penguin',
			chapter: 'problem',
			title: 'A flying mammal and a bird that cannot fly',
			body: [
				'A bat flies at dusk, catching insects on the wing. A penguin cannot fly at all; it swims. Yet the bat is a mammal and the penguin is a bird.',
				'Flying clearly does not decide it. <b>So what does?</b>'
			],
			changes: ['+ a bat and a penguin', '+ a “?” under each'],
			metrics: { bat: '?', penguin: '?', heat: '?' },
			scene: { entities: batAndPenguin() }
		},
		{
			short: 'Five classes',
			chapter: 'explore',
			title: 'Animals with a backbone',
			body: [
				'Fish, frogs, snakes, birds and cats all have a <b>backbone</b> of vertebrae, a skull round the brain and a skeleton inside the body that grows with them. They are the <b>vertebrates</b>.',
				'School books usually sort them into five <b>classes</b>: fish, amphibians, reptiles, birds and mammals. Each has one feature that settles membership.'
			],
			callout: {
				kind: 'concept',
				text: 'NCERT splits fish into three classes, jawless fish (lampreys), cartilaginous fish (sharks, rays) and bony fish (rohu, catla), so it counts seven vertebrate classes in all.'
			},
			changes: [
				'− bat and penguin',
				'+ a fish, a frog, a snake, a bird and a cat',
				'+ a backbone under them'
			],
			metrics: { bat: '?', penguin: '?', heat: '?' },
			scene: { entities: fiveClasses() }
		},
		{
			short: 'Fish',
			chapter: 'explore',
			title: 'Fish: gills and fins',
			body: [
				'A fish takes oxygen from water with its <b>gills</b>, under the gill cover, and swims with <b>fins</b>. Most fish are covered in scales and lay their eggs in water.',
				'The rohu (<i>Labeo rohita</i>) in an Indian pond has a skeleton of bone. A shark’s skeleton is made of <b>cartilage</b>, the bendy material in your ear and nose tip.'
			],
			changes: ['− the five classes', '+ a fish, every part labelled'],
			metrics: { bat: '?', penguin: '?', heat: '?' },
			scene: { entities: fish() }
		},
		{
			short: 'Amphibians',
			chapter: 'explore',
			title: 'Amphibians: a double life',
			body: [
				'A frog lays its eggs in water. They hatch into <b>tadpoles</b> that breathe with gills, like fish. The tadpole grows legs, loses its tail and becomes a frog that breathes with <b>lungs</b> and through its thin, <b>moist skin</b>.',
				'That double life, water then land, gives the group its name: <b>amphibians</b> (<i>amphi</i> = both, <i>bios</i> = life). Frogs, toads and salamanders belong here.'
			],
			callout: {
				kind: 'concept',
				text: 'NCERT names the Indian bullfrog <i>Rana tigrina</i>. Its current scientific name is <i>Hoplobatrachus tigerinus</i>.'
			},
			changes: ['− the fish', '+ the frog life cycle, the tadpole stage picked out'],
			metrics: { bat: '?', penguin: '?', heat: '?' },
			scene: { entities: amphibians(1) }
		},
		{
			short: 'Reptiles',
			chapter: 'explore',
			title: 'Reptiles: dry scales and shelled eggs',
			body: [
				'Snakes, lizards, crocodiles and turtles have <b>dry skin covered in scales</b>, which keeps water in. They breathe with lungs all their lives.',
				'Most lay <b>eggs with a tough shell</b> on land. The egg carries its own water, so reptiles do not need a pond to breed, as frogs do. The Indian cobra and the mugger crocodile are reptiles.'
			],
			callout: {
				kind: 'warn',
				text: 'Snakes are not slimy: their scales are dry. And most snakes are not venomous; in India, a handful of species cause most serious bites.'
			},
			changes: ['− the life cycle', '+ a cobra, a lizard and three shelled eggs'],
			metrics: { bat: '?', penguin: '?', heat: '?' },
			scene: { entities: reptiles() }
		},
		{
			short: 'Birds',
			chapter: 'explore',
			title: 'Birds: feathers settle it',
			body: [
				'Only one living group has <b>feathers</b>: the birds. They also have a beak with no teeth, front limbs built as wings, and lay eggs with a hard shell.',
				'A penguin has feathers, a beak and lays hard-shelled eggs. Its wings are stiff flippers that “fly” through water. So the penguin is a <b>bird</b>, flying or not.'
			],
			changes: ['− the reptiles', '+ a penguin, a sparrow and an egg'],
			metrics: { bat: '?', penguin: 'bird', heat: '?' },
			scene: { entities: birds() }
		},
		{
			short: 'Mammals',
			chapter: 'explore',
			title: 'Mammals: hair and milk',
			body: [
				'Mammals have <b>hair</b> (fur is hair), and mothers feed their young on <b>milk</b> made in mammary glands, which gives the group its name. Most give birth to live young.',
				'A bat has fur, gives birth to live young and feeds them milk. Its wing is skin stretched between very long finger bones. So the bat is a <b>mammal</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The Australian platypus lays eggs, yet it is a mammal: it has fur and feeds its young on milk. Hair and milk decide it, not eggs.'
			},
			changes: ['− the birds', '+ a bat, a whale and a person'],
			metrics: { bat: 'mammal', penguin: 'bird', heat: '?' },
			scene: { entities: mammals() }
		},
		{
			short: 'Cold-blooded?',
			chapter: 'insight',
			title: 'A lizard can be warmer than you',
			body: [
				'People say reptiles are “cold-blooded”. Switch the time of day. A desert lizard is chilly at dawn, then basks until its body is near 38 °C, <b>warmer than you</b>. (The numbers are a rough, typical example.)',
				'The real difference is where the heat comes from. Fish, amphibians and reptiles take it from their surroundings: they are <b>ectotherms</b> (<i>ecto</i> = outside, <i>therm</i> = heat). Birds and mammals make their own and hold a steady temperature: they are <b>endotherms</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Making your own heat is costly. A mouse needs several times as much food as a lizard of the same weight.'
			},
			changes: [
				'− the mammals',
				'+ a lizard and two thermometers',
				'+ a switch: dawn, noon, night'
			],
			metrics: temperature('noon').metrics,
			interact: {
				kind: 'toggle',
				key: 'time',
				label: 'Time of day',
				value: 'noon',
				options: [
					{ value: 'dawn', label: 'Dawn' },
					{ value: 'noon', label: 'Noon' },
					{ value: 'night', label: 'Night' }
				]
			},
			scene: temperature('noon').scene,
			live: (v) => {
				const k = String(v.time);
				return temperature(k === 'dawn' || k === 'night' ? k : 'noon');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Vertebrates</b> have a backbone, a skull and an inside skeleton that grows.</li><li><b>Fish</b>: gills and fins. <b>Amphibians</b>: moist skin, young in water (tadpoles). <b>Reptiles</b>: dry scales, shelled eggs on land.</li><li><b>Birds</b>: feathers. <b>Mammals</b>: hair and milk.</li><li>A bat is a mammal; a penguin is a bird.</li><li>Say <b>ectotherm</b> (heat from outside: fish, amphibians, reptiles) and <b>endotherm</b> (makes its own: birds, mammals), not cold- and warm-blooded.</li></ul>',
				'At a zoo or on a safari, you can now place nearly every animal you see with one look at its skin.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how does a camel cross the Thar for days without drinking? Adaptations.'
			},
			changes: ['− lizard and thermometers', '+ a table of the five classes'],
			metrics: { bat: 'mammal', penguin: 'bird', heat: 'lizard ≥ you' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A dolphin, a penguin and a shark all swim in the sea. Which one is a bird?',
			choices: [
				{ text: 'The dolphin' },
				{ text: 'The penguin', correct: true },
				{ text: 'The shark' },
				{ text: 'None: birds must fly' }
			],
			explain:
				'The penguin has feathers and lays hard-shelled eggs, so it is a bird even though it cannot fly.'
		},
		{
			kind: 'choice',
			question: 'A lizard lies on a hot rock until its body is at 38 °C. What best describes it?',
			choices: [
				{ text: 'An endotherm, because it is warm' },
				{ text: 'Cold-blooded, so its blood stays cold' },
				{ text: 'An ectotherm: it takes its heat from its surroundings', correct: true }
			],
			explain:
				'Ectotherms can be very warm; what matters is that the heat comes from outside, not from their own body.'
		},
		{
			kind: 'choice',
			question: 'Which single feature is enough to tell you an animal is a mammal?',
			choices: [
				{ text: 'It gives birth to live young' },
				{ text: 'It lives on land' },
				{ text: 'It has a backbone' },
				{ text: 'It feeds its young on milk from mammary glands', correct: true }
			],
			explain:
				'All mammals, even the egg-laying platypus, feed their young on milk from mammary glands; some sharks and snakes also give birth to live young, and pigeons feed “crop milk” without mammary glands.'
		},
		{
			kind: 'choice',
			question: 'Why can reptiles breed far from water, but most frogs cannot?',
			choices: [
				{ text: 'Reptile eggs have a tough shell that keeps water in', correct: true },
				{ text: 'Reptiles drink more water' },
				{ text: 'Frogs cannot walk on land' },
				{ text: 'Reptile young breathe with gills' }
			],
			explain:
				'A shelled egg carries its own water, so it can be laid on dry land; frog eggs dry out without water.'
		}
	]
};

export default lesson;
