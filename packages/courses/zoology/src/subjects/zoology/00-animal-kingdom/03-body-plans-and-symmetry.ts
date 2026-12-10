import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 00, body-plans-and-symmetry.
 * Built from generic shapes: an irregular sponge, a jellyfish seen from above
 * (bell, four gonad rings, tentacle fringe), dashed cutting lines, a starfish
 * larva, and cross-sections for the body cavity. The kit's starfish has its
 * centre at (0, 4) and arms every 72° from straight up, radius 70.
 * Facts: NCERT Class 11 ch. 4 (sponges mostly asymmetrical; cnidarians and
 * adult echinoderms radial; echinoderm larvae bilateral; acoelomate
 * flatworms, coelomate annelids and chordates); Campbell ch. 32–33.
 */

type Entities = Record<string, Entity>;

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

const cut = (x1: number, y1: number, x2: number, y2: number, tone: 'accent' | 'error' = 'accent') =>
	segment(Math.round(x1), Math.round(y1), Math.round(x2), Math.round(y2), {
		dashed: true,
		width: 2,
		tone
	});

/** An irregular, lumpy sponge (no plane of symmetry). */
function sponge(p: string, x: number, y: number, k = 1): Entities {
	const pts = [
		-60, 70, -70, 10, -50, -40, -62, -80, -20, -60, 10, -90, 30, -50, 66, -66, 58, -10, 72, 30, 40,
		70
	];
	const out: Entities = {
		[`${p}body`]: polygon(
			pts.map((v, i) => Math.round(i % 2 ? y + v * k : x + v * k)),
			{ tone: 'given', fill: 0.35, width: 2.5 }
		)
	};
	[
		[-40, -50],
		[14, -64],
		[44, -38],
		[-20, -10],
		[30, 4],
		[-40, 30],
		[10, 40]
	].forEach(([dx, dy], i) => {
		out[`${p}h${i}`] = circle(x + dx! * k, y + dy! * k, 6 * k, { tone: 'given', filled: true });
	});
	return out;
}

/** A moon jellyfish from above: bell, four gonad rings, tentacle fringe. */
function jellyTop(p: string, x: number, y: number, r = 80): Entities {
	const out: Entities = {
		[`${p}bell`]: circle(x, y, r, { tone: 'unknown', filled: true }),
		[`${p}mouth`]: circle(x, y, r * 0.12, { tone: 'unknown', filled: true })
	};
	for (let i = 0; i < 4; i++) {
		const a = Math.PI / 4 + (i * Math.PI) / 2;
		out[`${p}g${i}`] = circle(
			Math.round(x + r * 0.45 * Math.cos(a)),
			Math.round(y + r * 0.45 * Math.sin(a)),
			r * 0.18,
			{ tone: 'unknown' }
		);
	}
	for (let i = 0; i < 24; i++) {
		const a = (i / 24) * Math.PI * 2;
		out[`${p}t${i}`] = segment(
			Math.round(x + r * Math.cos(a)),
			Math.round(y + r * Math.sin(a)),
			Math.round(x + (r + 9) * Math.cos(a)),
			Math.round(y + (r + 9) * Math.sin(a)),
			{ tone: 'unknown', width: 1.5 }
		);
	}
	return out;
}

/** Five cutting lines through a kit starfish at (x, y), scale s. */
function starCuts(p: string, x: number, y: number, s: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < 5; i++) {
		const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
		const cy = y + 4 * s;
		out[`${p}${i}`] = cut(
			x + 84 * s * Math.cos(a),
			cy + 84 * s * Math.sin(a),
			x - 70 * s * Math.cos(a),
			cy - 70 * s * Math.sin(a)
		);
	}
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function whichFront(): Entities {
	return {
		star: animal(400, 210, 'starfish', { s: 1.5 }),
		q1: text(400, 60, '?', { size: 34, tone: 'unknown' }),
		q2: text(580, 160, '?', { size: 34, tone: 'unknown' }),
		q3: text(220, 160, '?', { size: 34, tone: 'unknown' }),
		ask: text(400, 400, 'Which end is the front? Where is its head?', { size: 18 })
	};
}

// ── Step 2: no symmetry ─────────────────────────────────────────────────────
function noSymmetry(): Entities {
	return {
		...sponge('sp', 400, 220, 1.6),
		c1: cut(400, 70, 400, 360, 'error'),
		c2: cut(260, 220, 540, 220, 'error'),
		c3: cut(300, 100, 520, 340, 'error'),
		l: text(400, 395, 'No cut gives two matching halves', { size: 18 })
	};
}

// ── Step 3: radial ──────────────────────────────────────────────────────────
function radial(): Entities {
	return {
		...jellyTop('jf', 260, 210, 100),
		r1: cut(260, 90, 260, 330),
		r2: cut(140, 210, 380, 210),
		r3: cut(175, 125, 345, 295),
		r4: cut(345, 125, 175, 295),
		lt: text(260, 375, 'a jellyfish, seen from above', { size: 16 }),
		side: animal(620, 200, 'jellyfish', { s: 1 }),
		sl: text(620, 330, 'the same jellyfish, side on', { size: 16 }),
		key: text(400, 415, 'Any cut through the centre gives matching halves', { size: 18 })
	};
}

// ── Step 4: bilateral ───────────────────────────────────────────────────────
function bilateral(): Entities {
	return {
		bf: animal(240, 200, 'butterfly', { s: 1.2 }),
		b1: cut(240, 90, 240, 300),
		hu: animal(570, 200, 'human', { s: 1.6 }),
		h1: cut(570, 70, 570, 330),
		lL: text(170, 345, 'left', { size: 16, tone: 'muted' }),
		rL: text(310, 345, 'right', { size: 16, tone: 'muted' }),
		key: text(400, 400, 'Only one cut, head to tail, gives mirror halves', { size: 18 })
	};
}

// ── Step 5: why a head ──────────────────────────────────────────────────────
function whyHead(): Entities {
	const out: Entities = {
		...jellyTop('jf', 180, 200, 70),
		jl: text(180, 330, 'drifts: food from any side', { size: 16 }),
		fi: animal(560, 200, 'fish', { s: 1, labels: ['eye'], highlight: ['eye'] }),
		go: segment(560, 300, 700, 300, { arrow: 'end', tone: 'accent', width: 3 }),
		gl: text(480, 300, 'moves this way', { size: 15, tone: 'muted' }),
		fl: text(560, 350, 'swims head first: senses at the front', { size: 16 })
	};
	for (let i = 0; i < 6; i++) {
		const a = (i / 6) * Math.PI * 2 + 0.3;
		out[`in${i}`] = segment(
			Math.round(180 + 120 * Math.cos(a)),
			Math.round(200 + 105 * Math.sin(a)),
			Math.round(180 + 88 * Math.cos(a)),
			Math.round(200 + 80 * Math.sin(a)),
			{ arrow: 'end', tone: 'given', width: 2 }
		);
	}
	return out;
}

// ── Step 6: the starfish ────────────────────────────────────────────────────
function starAnswer(): Entities {
	return {
		star: animal(260, 210, 'starfish', { s: 1.5 }),
		...starCuts('sc', 260, 210, 1.5),
		sl: text(260, 395, 'adult: five matching parts, no head', { size: 16 }),
		lv: polygon(ell(620, 200, 40, 60), { tone: 'accent', fill: 0.25, width: 2 }),
		lv2: polygon(ell(620, 215, 16, 22), { tone: 'accent', fill: 0.35, width: 1.5 }),
		lc: cut(620, 120, 620, 285),
		ll: text(620, 320, 'its larva: two-sided, swims', { size: 16 }),
		ls: text(620, 348, '(drawn much larger)', { size: 15, bold: false, tone: 'muted' })
	};
}

// ── Step 7: sorted by body plan ─────────────────────────────────────────────
function sorted(): Entities {
	return {
		h0: text(130, 50, 'No symmetry', { size: 18 }),
		h1: text(400, 50, 'Radial', { size: 18 }),
		h2: text(670, 50, 'Bilateral', { size: 18 }),
		...sponge('sp', 130, 180, 0.9),
		sl: text(130, 290, 'most sponges', { size: 16, bold: false }),
		jf: animal(345, 150, 'jellyfish', { s: 0.6 }),
		st: animal(455, 150, 'starfish', { s: 0.6 }),
		rl: text(400, 230, 'jellyfish, corals,', { size: 16, bold: false }),
		rl2: text(400, 255, 'adult starfish', { size: 16, bold: false }),
		ew: animal(670, 110, 'earthworm', { s: 0.5 }),
		in: animal(610, 200, 'insect', { s: 0.45, wings: false }),
		fi: animal(730, 200, 'fish', { s: 0.45 }),
		hu: animal(670, 290, 'human', { s: 0.55 }),
		bl: text(670, 365, 'worms to humans', { size: 16, bold: false }),
		d1: segment(265, 40, 265, 380, { tone: 'muted', width: 1, dashed: true }),
		d2: segment(535, 40, 535, 380, { tone: 'muted', width: 1, dashed: true })
	};
}

// ── Step 8: body cavity ─────────────────────────────────────────────────────
function cavity(): Entities {
	const L = { size: 15, anchor: 'start' } as const;
	const R = { size: 15, anchor: 'end' } as const;
	return {
		head: text(400, 50, 'Cut across the middle of the body', { size: 17 }),
		w0: circle(260, 200, 95, { tone: 'teal', filled: true }),
		g0: circle(260, 200, 28, { tone: 'given', filled: true }),
		lw0: text(140, 110, 'solid tissue', { ...R, tone: 'teal' }),
		aw0: segment(144, 116, 196, 150, { width: 1.5, tone: 'teal' }),
		lg0: text(140, 290, 'gut', { ...R, tone: 'given' }),
		ag0: segment(144, 284, 248, 222, { width: 1.5, tone: 'given' }),
		t0: text(260, 340, 'flatworm: no cavity', { size: 16 }),
		w1: circle(540, 200, 95, { tone: 'teal', filled: true }),
		c1: circle(540, 200, 70, { tone: 'blue', filled: true }),
		g1: circle(540, 200, 28, { tone: 'given', filled: true }),
		lw1: text(660, 100, 'body wall', { ...L, tone: 'teal' }),
		aw1: segment(656, 106, 606, 138, { width: 1.5, tone: 'teal' }),
		lc1: text(660, 200, 'body cavity', { ...L, tone: 'blue' }),
		ac1: segment(656, 200, 592, 200, { width: 1.5, tone: 'blue' }),
		lg1: text(660, 290, 'gut', { ...L, tone: 'given' }),
		ag1: segment(656, 284, 556, 218, { width: 1.5, tone: 'given' }),
		t1: text(540, 340, 'earthworm, fish, you: a cavity', { size: 16 })
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...sponge('sp', 130, 180, 0.8),
		...jellyTop('jf', 400, 180, 62),
		j1: cut(400, 105, 400, 255),
		j2: cut(325, 180, 475, 180),
		bf: animal(670, 180, 'butterfly', { s: 0.75 }),
		b1: cut(670, 110, 670, 250),
		t0: text(130, 290, 'none', { size: 18 }),
		t1: text(400, 290, 'radial', { size: 18 }),
		t2: text(670, 290, 'bilateral + head', { size: 18 }),
		line: text(400, 370, 'How an animal lives shapes its body plan', { size: 18, tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'body-plans-and-symmetry',
	title: 'Body plans: round, two-sided or shapeless',
	summary:
		'Which end of a starfish is its front? Cut animals in half, in your head, and they fall into three body plans that match how they live.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['sorting-animals'],
	metrics: [
		{ key: 'sym', label: 'Symmetry' },
		{ key: 'head', label: 'Head end?' }
	],
	goals: [
		{ text: 'Tell no symmetry, radial symmetry and bilateral symmetry apart', step: 4 },
		{ text: 'Explain why animals that move one way have a head', step: 5 },
		{ text: 'Say what a body cavity is', step: 8 }
	],
	steps: [
		{
			short: 'Which end?',
			chapter: 'problem',
			title: 'Which end of a starfish is its front?',
			body: [
				'A dog has a front and a back. So does a fish, an ant and you. Now look at a starfish: five arms, all alike.',
				'Where is its head? Which way does it walk? <b>The answer says a lot about how animal bodies are built.</b>'
			],
			changes: ['+ a starfish', '+ a “?” at three of its arms'],
			metrics: { sym: '?', head: '?' },
			scene: { entities: whichFront() }
		},
		{
			short: 'No symmetry',
			chapter: 'explore',
			title: 'Try to cut a sponge into matching halves',
			body: [
				'Imagine slicing an animal with a flat knife so the two halves match. Most sponges fail every time: top to bottom, side to side or slanting, the halves never match.',
				'A body like this has <b>no symmetry</b>. Biologists call it <b>asymmetrical</b> (<i>a-</i> = without). It suits an animal that sits still and grows to fit its rock.'
			],
			changes: ['− starfish', '+ a lumpy sponge', '+ three cuts, none matching'],
			metrics: { sym: 'none', head: 'no' },
			scene: { entities: noSymmetry() }
		},
		{
			short: 'Radial',
			chapter: 'explore',
			title: 'A jellyfish matches whichever way you cut',
			body: [
				'Look down on a jellyfish. Cut it top to bottom, side to side or slanting, as long as the cut passes through the centre: the two halves match every time.',
				'Its parts are arranged round a centre, like the spokes of a wheel. This is <b>radial symmetry</b> (<i>radius</i> = spoke). Jellyfish, corals and sea anemones are built this way.'
			],
			changes: [
				'− sponge',
				'+ a jellyfish from above, with four matching cuts',
				'+ the same jellyfish side on'
			],
			metrics: { sym: 'radial', head: 'no' },
			scene: { entities: radial() }
		},
		{
			short: 'Bilateral',
			chapter: 'explore',
			title: 'You can be cut only one way',
			body: [
				'Now try a butterfly or a person. Only one cut works: straight down the middle, from head to tail. It gives a left half and a right half that are mirror images.',
				'This is <b>bilateral symmetry</b> (<i>bi</i> = two, <i>lateral</i> = side). Worms, insects, fish, birds and you all share it.'
			],
			callout: {
				kind: 'warn',
				text: 'Symmetry is about the outside plan. Inside, your heart sits a little to the left and your liver to the right. The body plan is still two-sided.'
			},
			changes: ['− jellyfish', '+ a butterfly and a person', '+ one cut each, head to tail'],
			metrics: { sym: 'bilateral', head: 'yes' },
			scene: { entities: bilateral() }
		},
		{
			short: 'Why a head?',
			chapter: 'derive',
			title: 'Animals that go somewhere grow a head',
			body: [
				'A jellyfish drifts. Food and danger can come from any side, so it helps to have the same parts all the way round.',
				'A fish swims forwards. Its front end meets food and danger first, so that is where the eyes, the mouth and the brain are. Over time, two-sided animals that move gathered their senses and nerves into a <b>head</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Gathering the senses and the brain at the front end is <b>cephalisation</b> (<i>kephalē</i> = head).'
			},
			changes: [
				'− butterfly and person',
				'+ a drifting jellyfish with food arriving from all sides',
				'+ a fish swimming head first, its eye highlighted'
			],
			metrics: { sym: 'bilateral', head: 'yes' },
			scene: { entities: whyHead() }
		},
		{
			short: 'The starfish',
			chapter: 'insight',
			title: 'The starfish has no front',
			body: [
				'An adult starfish has <b>radial symmetry in five parts</b>: five cuts through the centre each give matching halves. It has no head and no front end. It can move with any arm leading, walking on hundreds of tiny tube feet underneath.',
				'Its young tell a surprise. A starfish larva is two-sided and swims. Only as it grows up does the body rebuild itself into five parts.'
			],
			callout: {
				kind: 'insight',
				text: 'Starfish still sense where they go: each arm has a simple eye spot at its tip, which senses light.'
			},
			changes: [
				'− jellyfish and fish',
				'+ the starfish with its five cuts',
				'+ its two-sided larva'
			],
			metrics: { sym: 'radial (adult)', head: 'no' },
			scene: { entities: starAnswer() }
		},
		{
			short: 'Three plans',
			chapter: 'insight',
			title: 'Three body plans',
			body: [
				'Put it together. <b>No symmetry</b>: most sponges. <b>Radial</b>: jellyfish, corals and adult starfish, which drift or sit and meet the world on every side.',
				'<b>Bilateral</b>: worms, insects, fish and humans, which move head first. Most animal groups are two-sided.'
			],
			changes: ['− starfish and larva', '+ three columns of animals by body plan'],
			metrics: { sym: 'none · radial · bilateral', head: 'bilateral' },
			scene: { entities: sorted() }
		},
		{
			short: 'Body cavity',
			chapter: 'explore',
			title: 'A space inside: the body cavity',
			body: [
				'Cut an animal across its middle. In a flatworm the space between the gut and the skin is packed with tissue. In an earthworm, a fish or you there is a <b>fluid-filled space</b> between the gut and the body wall.',
				'This space is the <b>body cavity</b>. In an earthworm, a fish or you it is a true <b>coelom</b> (say “see-lom”); roundworms have a simpler kind. Your heart, lungs, stomach and intestines all sit in body cavities, so they can move, beat and churn without dragging the body wall with them.'
			],
			callout: {
				kind: 'tip',
				text: 'Biologists use the body cavity to sort animals into groups. You will meet those groups in the Animal Diversity module.'
			},
			changes: [
				'− the three columns',
				'+ two cross-sections: a solid flatworm and a body with a cavity'
			],
			metrics: { sym: 'bilateral', head: 'yes' },
			scene: { entities: cavity() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Asymmetrical</b>: no cut gives matching halves (most sponges).</li><li><b>Radial symmetry</b>: any cut through the centre works (jellyfish, corals, adult starfish). Suits animals that sit or drift.</li><li><b>Bilateral symmetry</b>: one cut, head to tail, gives mirror halves (worms to humans). Suits animals that move one way.</li><li>Moving head first led to senses and brain at the front: <b>cephalisation</b>.</li><li>The fluid-filled space between gut and body wall is the <b>body cavity</b>; in earthworms, fish and you it is a true <b>coelom</b>.</li></ul>',
				'Next time you see a starfish on a beach, remember: it has no front, but it was two-sided as a baby.'
			],
			callout: {
				kind: 'next',
				text: 'Next: count the animals in a garden bed. None of them has a backbone.'
			},
			changes: ['− cross-sections', '+ the three body plans side by side'],
			metrics: { sym: 'none · radial · bilateral', head: 'bilateral' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A sea anemone sits on a rock and catches food with a ring of tentacles. Which body plan would you expect?',
			choices: [
				{ text: 'Radial symmetry', correct: true },
				{ text: 'Bilateral symmetry' },
				{ text: 'No symmetry' },
				{ text: 'Bilateral, with a head' }
			],
			explain:
				'Like its relatives the jellyfish and corals, it meets food from every side, and its parts are arranged round a centre.'
		},
		{
			kind: 'choice',
			question: 'Why do most animals that move about have a head?',
			choices: [
				{ text: 'A head protects the heart' },
				{
					text: 'Their front end meets food and danger first, so senses gather there',
					correct: true
				},
				{ text: 'Every animal has a head' },
				{ text: 'A head makes the body radially symmetrical' }
			],
			explain:
				'Moving one way puts one end first; eyes, mouth and brain clustered there is cephalisation.'
		},
		{
			kind: 'choice',
			question:
				'Your heart sits a little to the left. Does that mean humans are not bilaterally symmetrical?',
			choices: [
				{ text: 'Yes: humans have no symmetry' },
				{ text: 'Yes: humans have radial symmetry' },
				{ text: 'No: the outside body plan is still two-sided, with mirror halves', correct: true }
			],
			explain:
				'Body symmetry describes the overall plan; a few inside organs sitting off-centre does not change it.'
		},
		{
			kind: 'choice',
			question: 'Which is true of a starfish?',
			choices: [
				{ text: 'The adult is two-sided and its larva is radial' },
				{ text: 'Both adult and larva have no symmetry' },
				{ text: 'The arm with the head always leads' },
				{ text: 'The adult is radial in five parts, but its larva is two-sided', correct: true }
			],
			explain:
				'Starfish larvae are bilaterally symmetrical and swim; the adult rebuilds into five parts.'
		}
	]
};

export default lesson;
