import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 04, `how-animals-reproduce`.
 * The kit has no hydra, planarian, sperm or egg, so they are built here from
 * polygons, circles and segments (hydra(), worm(), sperm(), egg()).
 * Facts: NCERT Class 10 ch. 7 (How do organisms reproduce?: budding in
 * Hydra, regeneration in Hydra and Planaria, fragmentation); NCERT Class 8
 * (external fertilisation in frogs and fish, internal in humans, cows, hens;
 * oviparous and viviparous). Campbell ch. 46 (asexual reproduction makes
 * genetically identical offspring; sexual reproduction makes variation;
 * monotremes lay eggs). Abraham Trembley's hydra experiments: published 1744.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function oval(cx: number, cy: number, rx: number, ry: number, n = 32): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}

const HYDRA: Tone = 'teal';

/** Tentacles fanning up from a mouth at (x, y). */
function tentacles(p: string, x: number, y: number, k: number, n = 5): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const f = i - (n - 1) / 2;
		out[`${p}t${i}`] = polygon(
			[
				x + f * 5 * k,
				y,
				x + f * 18 * k,
				y - 30 * k,
				x + f * 26 * k,
				y - 60 * k + Math.abs(f) * 10 * k
			],
			{ open: true, tone: HYDRA, width: 2.5 }
		);
	}
	return out;
}

/**
 * A hydra standing on its foot at (x, base), about 150 tall at k = 1.
 * bud: 0 none, 1 small bump, 2 bud with tentacles, 3 bud gone (it has dropped off).
 */
function hydra(p: string, x: number, base: number, k: number, bud: number): Entities {
	const top = base - 140 * k;
	const out: Entities = {
		[`${p}body`]: polygon(
			[
				x - 10 * k,
				base,
				x + 10 * k,
				base,
				x + 16 * k,
				top + 10 * k,
				x + 8 * k,
				top,
				x - 8 * k,
				top,
				x - 16 * k,
				top + 10 * k
			],
			{ tone: HYDRA, fill: 0.3, width: 2.5 }
		),
		[`${p}foot`]: polygon(oval(x, base, 14 * k, 4 * k, 16), { tone: HYDRA, fill: 0.5, width: 1.5 }),
		...tentacles(p, x, top, k)
	};
	const by = base - 75 * k;
	if (bud === 1)
		out[`${p}bud`] = polygon(
			[x + 13 * k, by + 10 * k, x + 30 * k, by - 4 * k, x + 14 * k, by - 12 * k],
			{
				tone: HYDRA,
				fill: 0.3,
				width: 2
			}
		);
	if (bud === 2) {
		out[`${p}bud`] = polygon(
			[
				x + 13 * k,
				by + 12 * k,
				x + 58 * k,
				by - 22 * k,
				x + 50 * k,
				by - 36 * k,
				x + 14 * k,
				by - 12 * k
			],
			{ tone: HYDRA, fill: 0.3, width: 2 }
		);
		Object.assign(out, tentacles(`${p}b`, x + 56 * k, by - 30 * k, k * 0.5, 4));
	}
	return out;
}

/** A flatworm (planarian) lying left to right, head on the left. */
function worm(
	p: string,
	x0: number,
	x1: number,
	y: number,
	head: boolean,
	tail: boolean,
	o: { tone?: Tone; dashed?: boolean } = {}
): Entities {
	const h = 13;
	const topPts = head ? [x0, y, x0 + 18, y - h - 7, x0 + 34, y - h + 2] : [x0, y + h, x0, y - h];
	const midTop = [x1 - 40, y - h];
	const tailPts = tail ? [x1, y] : [x1, y - h, x1, y + h];
	const midBot = [x1 - 40, y + h];
	const botPts = head ? [x0 + 34, y + h - 2, x0 + 18, y + h + 7] : [];
	const out: Entities = {
		[`${p}w`]: polygon([...topPts, ...midTop, ...tailPts, ...midBot, ...botPts], {
			tone: o.tone ?? 'given',
			fill: 0.3,
			width: 2.5,
			dashed: o.dashed
		})
	};
	if (head) {
		out[`${p}e1`] = circle(x0 + 22, y - 5, 3, { tone: 'ink', filled: true });
		out[`${p}e2`] = circle(x0 + 22, y + 5, 3, { tone: 'ink', filled: true });
	}
	return out;
}

/** A sperm cell pointing right, head centred at (x, y). */
function sperm(p: string, x: number, y: number, k = 1): Entities {
	const tail: number[] = [];
	for (let i = 0; i <= 12; i++) tail.push(x - 12 * k - i * 6 * k, y + Math.sin(i * 0.9) * 6 * k);
	return {
		[`${p}h`]: polygon(oval(x, y, 12 * k, 7 * k, 20), { tone: 'blue', fill: 0.5, width: 2 }),
		[`${p}tl`]: polygon(tail, { open: true, tone: 'blue', width: 2 })
	};
}

/** An egg cell: large, with a nucleus and a food store. */
function egg(p: string, x: number, y: number, r: number): Entities {
	return {
		[`${p}c`]: circle(x, y, r, { tone: 'error', filled: true }),
		[`${p}n`]: circle(x - r * 0.25, y - r * 0.2, r * 0.25, { tone: 'unknown', filled: true })
	};
}

// ── Step 1: the puzzle ──────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...hydra('h', 200, 330, 1.2, 2),
		hL: T(200, 365, 'a hydra growing a bud', 16),
		hN: T(200, 390, 'about 1 cm tall, in a pond', 15, { bold: false, tone: 'muted' }),
		...worm('a', 450, 700, 160, true, true),
		cut: segment(575, 120, 575, 200, { tone: 'error', width: 2.5, dashed: true }),
		...worm('b', 450, 560, 290, true, false),
		...worm('c', 590, 700, 290, false, true),
		wL: T(575, 365, 'a flatworm cut in two', 16),
		wN: T(575, 390, 'each piece lives on', 15, { bold: false, tone: 'muted' }),
		q: T(400, 60, 'Does an animal always need two parents?', 20, { tone: 'unknown' })
	};
}

// ── Step 2: budding ─────────────────────────────────────────────────────────
function budding(): Entities {
	return {
		...hydra('h', 140, 320, 1.1, 1),
		...hydra('k', 380, 320, 1.1, 2),
		...hydra('m', 600, 320, 1.1, 0),
		...hydra('n', 720, 320, 0.6, 0),
		a1: arrow(205, 230, 285, 230, 'muted'),
		a2: arrow(470, 230, 540, 230, 'muted'),
		l1: T(140, 355, 'a bump grows', 16),
		l2: T(380, 355, 'it grows tentacles', 16),
		l3: T(660, 355, 'it drops off', 16),
		note: T(400, 405, 'One parent. No mate, no egg, no sperm.', 17, { tone: 'accent' })
	};
}

// ── Step 3: regeneration ────────────────────────────────────────────────────
function regrow(): Entities {
	return {
		...worm('a', 260, 540, 90, true, true),
		cut: segment(400, 55, 400, 125, { tone: 'error', width: 2.5, dashed: true }),
		cutL: T(610, 90, 'cut here', 16, { tone: 'error', anchor: 'start' }),
		a1: arrow(330, 130, 240, 190, 'muted'),
		a2: arrow(470, 130, 560, 190, 'muted'),
		...worm('b', 100, 230, 250, true, false),
		...worm('bn', 230, 360, 250, false, true, { tone: 'result', dashed: true }),
		...worm('c', 560, 680, 250, false, true),
		...worm('cn', 440, 560, 250, true, false, { tone: 'result', dashed: true }),
		bL: T(230, 300, 'head piece grows a new tail', 16),
		cL: T(560, 300, 'tail piece grows a new head', 16),
		key: T(400, 345, 'dashed green = the part that regrows', 15, { tone: 'result', bold: false }),
		note: T(400, 395, 'Two whole worms, a week or two later', 17, { tone: 'accent' })
	};
}

// ── Steps 4, 6 and 9: copies or mixtures ────────────────────────────────────
const MIX: Tone[] = ['blue', 'unknown', 'accent'];
function families(sexual: boolean): Entities {
	const out: Entities = {
		aT: T(200, 60, 'one parent', 18),
		ap: circle(200, 120, 32, { tone: 'result', filled: true }),
		apL: T(200, 120, 'Aa', 20, { tone: 'result' }),
		aL: T(200, 330, 'offspring are copies (clones)', 16, { tone: 'result' })
	};
	[90, 200, 310].forEach((x, i) => {
		out[`al${i}`] = segment(200, 155, x, 225, { width: 2, tone: 'muted' });
		out[`ac${i}`] = circle(x, 260, 26, { tone: 'result', filled: true });
		out[`acL${i}`] = T(x, 260, 'Aa', 18, { tone: 'result' });
	});
	if (sexual) {
		out.bT = T(600, 60, 'two parents', 18);
		out.bp1 = circle(540, 120, 32, { tone: 'error', filled: true });
		out.bp1L = T(540, 120, 'Aa', 20, { tone: 'error' });
		out.bp2 = circle(660, 120, 32, { tone: 'blue', filled: true });
		out.bp2L = T(660, 120, 'Bb', 20, { tone: 'blue' });
		out.bj = segment(572, 120, 628, 120, { width: 2, tone: 'muted' });
		[490, 600, 710].forEach((x, i) => {
			out[`bl${i}`] = segment(600, 125, x, 225, { width: 2, tone: 'muted' });
			out[`bc${i}`] = circle(x, 260, 26, { tone: MIX[i]!, filled: true });
			out[`bcL${i}`] = T(x, 260, ['AB', 'ab', 'aB'][i]!, 17, { tone: MIX[i]! });
		});
		out.bL = T(600, 330, 'offspring are new mixtures', 16, { tone: 'accent' });
		out.div = segment(400, 50, 400, 350, { tone: 'muted', width: 1.5, dashed: true });
	}
	out.note = T(
		sexual ? 400 : 200,
		395,
		sexual ? 'each child gets a different half from each parent' : 'fast, and no mate needed',
		17,
		{ tone: 'ink' }
	);
	return out;
}

// ── Step 5: sperm meets egg ─────────────────────────────────────────────────
function fertilise(joined: boolean): Entities {
	const out: Entities = {
		...egg('e', 250, 210, 85),
		eL: T(250, 330, 'egg: large, packed with food', 16, { tone: 'error' }),
		eN: T(250, 355, 'does not swim', 15, { bold: false })
	};
	if (!joined) {
		Object.assign(out, sperm('s', 110, 90, 1.4));
		out.sL = T(160, 50, 'sperm: tiny, swims', 16, { tone: 'blue' });
		out.sA = arrow(135, 100, 180, 135, 'blue', 2.5);
	} else {
		Object.assign(out, sperm('s', 185, 140, 1.4));
		out.fL = T(230, 50, 'one sperm enters the egg', 16, { tone: 'blue' });
		out.arr = arrow(380, 210, 500, 210, 'ink', 3);
		out.arrL = T(440, 180, 'fertilisation', 16);
		out.z = circle(630, 210, 80, { tone: 'accent', filled: true });
		out.zn = circle(630, 210, 24, { tone: 'unknown', filled: true });
		out.zL = T(630, 330, 'zygote: the first cell', 16, { tone: 'accent' });
		out.zN = T(630, 355, 'of a new animal', 15, { bold: false });
	}
	out.note = T(400, 405, 'Egg and sperm are gametes: each carries half a set of instructions', 16, {
		tone: 'unknown'
	});
	return out;
}

// ── Step 7: outside or inside ───────────────────────────────────────────────
function whereFertilised(): Entities {
	const out: Entities = {
		lT: T(200, 50, 'outside the body: external', 18, { tone: 'blue' }),
		water: polygon([40, 250, 360, 250, 360, 330, 40, 330], {
			tone: 'blue',
			fill: 0.12,
			width: 1.5
		}),
		frog: animal(120, 140, 'frog', { s: 0.55 }),
		fish: animal(280, 140, 'fish', { s: 0.55 }),
		lN: T(200, 360, 'eggs and sperm released into water', 15, { bold: false }),
		lN2: T(200, 385, 'thousands of eggs at a time', 15, { bold: false }),
		div: segment(400, 40, 400, 400, { tone: 'muted', width: 1.5, dashed: true }),
		rT: T(600, 50, 'inside the body: internal', 18, { tone: 'error' }),
		bird: animal(480, 150, 'bird', { s: 0.5 }),
		snake: animal(600, 250, 'snake', { s: 0.5 }),
		cow: animal(715, 150, 'cow', { s: 0.5 }),
		rN: T(600, 360, 'sperm placed inside the female', 15, { bold: false }),
		rN2: T(600, 385, 'fewer eggs; no need for water', 15, { bold: false })
	};
	for (let i = 0; i < 9; i++)
		out[`egg${i}`] = circle(70 + (i % 9) * 32, 290 + (i % 2) * 16, 7, {
			tone: 'ink',
			filled: true
		});
	return out;
}

// ── Step 8: eggs or babies ──────────────────────────────────────────────────
function eggsOrBabies(): Entities {
	return {
		t: table(
			60,
			70,
			[
				['', 'Lay eggs', 'Give birth to live young'],
				['Name', 'oviparous', 'viviparous'],
				['Where the young grows', 'inside an egg, outside', 'inside the mother'],
				['Examples', 'hen, cobra, crocodile', 'humans, cows, whales, bats'],
				['Surprises', 'platypus (a mammal)', 'guppy (a fish)']
			],
			{ colW: [210, 230, 240], rowH: 52, size: 16 }
		),
		note: T(400, 370, 'Most fish and frogs lay eggs; most mammals give birth', 16, { bold: false })
	};
}

const lesson: LessonInput = {
	id: 'how-animals-reproduce',
	title: 'Do animals need two parents?',
	summary:
		'A hydra buds off a new hydra and a flatworm cut in two becomes two worms. See how animals make copies of themselves with one parent, why most use two, and where the egg is fertilised.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-makes-an-animal'],
	metrics: [
		{ key: 'parents', label: 'Parents' },
		{ key: 'young', label: 'Offspring' }
	],
	goals: [
		{ text: 'Describe budding and regeneration as asexual reproduction', step: 3 },
		{ text: 'Explain why asexual reproduction makes copies (clones)', step: 4 },
		{ text: 'Describe fertilisation: two gametes join to make a zygote', step: 5 },
		{ text: 'Explain why sexual reproduction gives variety, and why that helps', step: 6 },
		{ text: 'Tell external from internal fertilisation, and egg-laying from live birth', step: 8 }
	],
	steps: [
		{
			short: 'Two parents?',
			chapter: 'problem',
			title: 'One hydra, two worms',
			body: [
				'A <b>hydra</b> is a tiny freshwater animal, a tube with tentacles. Watch one for a few days and a bump on its side grows tentacles of its own, then breaks off as a second hydra.',
				'Cut a <b>flatworm</b> (a planarian) in two, and in a week or two each half has become a whole worm. <b>So does an animal always need two parents?</b>'
			],
			changes: ['+ a hydra with a bud', '+ a flatworm cut in two', '+ the question'],
			metrics: { parents: '?', young: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Budding',
			chapter: 'explore',
			title: 'Budding: a new animal grows on the old one',
			body: [
				'The bump on the hydra is made of the parent’s own cells, which keep dividing. It grows a mouth and tentacles, feeds through the parent for a while, then pinches off and lives alone.',
				'This is <b>budding</b>. One parent is enough. Many corals and sponges bud too, which is how a whole coral colony can grow from a single settler.'
			],
			changes: ['− flatworm', '+ budding, stage by stage'],
			metrics: { parents: 'one', young: '?' },
			scene: { entities: budding() }
		},
		{
			short: 'Regrowing',
			chapter: 'explore',
			title: 'Regeneration: each piece rebuilds the rest',
			body: [
				'A flatworm keeps a supply of unspecialised cells all through its body. After a cut, these cells rebuild what is missing: a head on the tail piece, a tail on the head piece. Regrowing lost parts is <b>regeneration</b>.',
				'In the 1740s the Swiss naturalist Abraham Trembley cut hydras into pieces and watched each piece become a whole animal. Some flatworms also split in two on their own, which is a true way of reproducing.'
			],
			callout: {
				kind: 'tip',
				text: 'A starfish arm that keeps part of the central disc can regrow a whole starfish. Breaking into pieces that each grow into an animal is called fragmentation.'
			},
			changes: ['− hydras', '+ a flatworm cut in two', '+ each piece regrows its missing half'],
			metrics: { parents: 'one', young: '?' },
			scene: { entities: regrow() }
		},
		{
			short: 'Copies',
			chapter: 'insight',
			title: 'One parent makes copies',
			body: [
				'Budding and regeneration use only the parent’s own cells, and each new cell gets an exact copy of the parent’s instructions. So the young are <b>genetically identical</b> to the parent and to each other: they are <b>clones</b>.',
				'Making young from one parent with no gametes is <b>asexual reproduction</b> (<i>a-</i> = without). It is fast and needs no mate.'
			],
			changes: ['− flatworms', '+ one parent and three identical young'],
			metrics: { parents: 'one', young: 'copies' },
			scene: { entities: families(false) }
		},
		{
			short: 'Egg meets sperm',
			chapter: 'explore',
			title: 'Two parents: an egg and a sperm',
			body: [
				'Most animals, including all mammals and birds, use two parents. Each makes special cells called <b>gametes</b>. The female’s is the <b>egg</b>: large, full of stored food, and it does not swim. The male’s is the <b>sperm</b>: tiny, with a tail to swim.',
				'When a sperm enters an egg and their nuclei join, that is <b>fertilisation</b>. The single cell it makes, the <b>zygote</b>, divides again and again to become the new animal.'
			],
			changes: ['− family diagram', '+ an egg and a sperm', '~ the sperm enters', '+ the zygote'],
			metrics: { parents: 'two', young: '?' },
			scene: { entities: fertilise(true) }
		},
		{
			short: 'Why two?',
			chapter: 'insight',
			title: 'Why bother with two parents?',
			body: [
				'Finding a mate costs time and energy. The pay-off is <b>variety</b>. Each gamete carries a different half of a parent’s instructions, so every young animal is a new mixture, unlike its parents and its brothers and sisters.',
				'When a new disease or a hotter summer arrives, a group of clones may all fail together. A varied group is more likely to include some that cope. Making young from two gametes is <b>sexual reproduction</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Asexual reproduction is not “primitive” or a mistake. Many animals switch: aphids and water fleas clone themselves when food is plentiful and mate when conditions turn hard.'
			},
			changes: ['− egg and sperm', '+ clones beside mixtures, side by side'],
			metrics: { parents: 'one or two', young: 'copies or mixtures' },
			scene: { entities: families(true) }
		},
		{
			short: 'Inside or out',
			chapter: 'explore',
			title: 'Where egg and sperm meet',
			body: [
				'A frog or a rohu releases eggs into the water and the male releases sperm over them. Fertilisation happens outside the body: <b>external fertilisation</b>. Most eggs are never fertilised or get eaten, so these animals release thousands.',
				'On land, sperm would dry out. Reptiles, birds and mammals place sperm inside the female’s body, where it meets the egg: <b>internal fertilisation</b>. Far fewer eggs are needed.'
			],
			changes: [
				'− family diagram',
				'+ frog and fish in water: external',
				'+ bird, snake and cow: internal'
			],
			metrics: { parents: 'two', young: '?' },
			scene: { entities: whereFertilised() }
		},
		{
			short: 'Egg or birth',
			chapter: 'explore',
			title: 'Laying eggs or giving birth',
			body: [
				'After fertilisation the young must grow somewhere. Hens, cobras and crocodiles lay eggs with a store of food and a shell; the young develops outside the mother. Such animals are <b>oviparous</b> (<i>ovum</i> = egg).',
				'Most mammals keep the young inside the mother until it is born: they are <b>viviparous</b> (<i>vivus</i> = alive). Nature has surprises both ways: the platypus is a mammal that lays eggs, and the guppy is a fish that gives birth.'
			],
			changes: ['− animals', '+ table: egg-laying and live birth'],
			metrics: { parents: 'two', young: 'eggs or live young' },
			scene: { entities: eggsOrBabies() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Asexual reproduction</b>: one parent, no gametes; the young are <b>clones</b>. Examples: <b>budding</b> (hydra), <b>regeneration</b> and <b>fragmentation</b> (flatworms, starfish).</li><li><b>Sexual reproduction</b>: a sperm and an egg (<b>gametes</b>) join at <b>fertilisation</b> to make a <b>zygote</b>; every young animal is a new mixture.</li><li>Variety helps a group survive change.</li><li><b>External fertilisation</b> in water (frogs, most fish); <b>internal</b> in reptiles, birds and mammals.</li><li><b>Oviparous</b> animals lay eggs; <b>viviparous</b> ones give birth to live young.</li></ul>',
				'So what: the same trade-off shapes farming. A banana plantation grown from suckers is a field of clones, which is why one disease can sweep through it.'
			],
			callout: { kind: 'next', text: 'Next: how a human life begins, from one cell to a baby.' },
			changes: ['− table', '+ clones and mixtures again'],
			metrics: { parents: 'one or two', young: 'copies or mixtures' },
			scene: { entities: families(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A hydra buds off five new hydras over a month. How do the young compare with their parent?',
			choices: [
				{ text: 'Each is a different mixture of features' },
				{ text: 'They are genetically identical to the parent', correct: true },
				{ text: 'They are half like the parent and half random' }
			],
			explain:
				'Budding uses only the parent’s own cells, so the young carry exact copies of its instructions.'
		},
		{
			kind: 'choice',
			question: 'Which pair of animals both use internal fertilisation?',
			choices: [
				{ text: 'Frog and rohu' },
				{ text: 'Starfish and frog' },
				{ text: 'Pigeon and cobra', correct: true },
				{ text: 'Rohu and pigeon' }
			],
			explain:
				'Reptiles and birds fertilise their eggs inside the female; frogs, rohu and starfish release eggs and sperm into water.'
		},
		{
			kind: 'choice',
			question:
				'A new disease sweeps through two ponds of water fleas. Which pond is most likely to have some survivors?',
			choices: [
				{ text: 'The pond where the fleas came from many mixed parents', correct: true },
				{ text: 'The pond where every flea is a clone of one strong mother' },
				{ text: 'Both are equally likely, since the disease is the same' }
			],
			explain:
				'Sexual reproduction makes varied young, so some are more likely to resist a new disease; clones share the same weaknesses.'
		},
		{
			kind: 'choice',
			question:
				'Why does a frog release thousands of eggs, while a cow usually carries one calf at a time?',
			choices: [
				{ text: 'Frogs are bigger relative to their eggs' },
				{ text: 'Cows cannot make more than one egg in their lives' },
				{
					text: 'In open water most eggs are never fertilised or get eaten, so huge numbers are needed',
					correct: true
				}
			],
			explain:
				'External fertilisation and unguarded eggs waste most eggs; internal fertilisation and growth inside the mother protect each one.'
		}
	]
};

export default lesson;
