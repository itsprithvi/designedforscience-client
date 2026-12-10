import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, counter, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 02, `breathing-in-other-animals`.
 * Oxygen: a litre of air holds about 210 mL; a litre of fresh water at
 * room temperature holds only about 5–7 mL dissolved (so air holds
 * roughly 30 times more). Bony fish: water in at the mouth, over the gills,
 * out under the gill cover (operculum); blood in the gill plates flows
 * opposite to the water (countercurrent). Insects: spiracles → tracheae →
 * tracheoles reaching the cells. Earthworm: moist skin only. Frog: skin,
 * lining of the mouth, and lungs (NCERT). Birds: air sacs; air passes one
 * way through the lungs (back sacs → lung → front sacs).
 * Pictures built here from generic shapes: gill arch and filaments,
 * insect air-tube schematic, bird air-sac schematic.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

// ── Step 1: fish in water and in air ────────────────────────────────────────
function twoFish(): Entities {
	return {
		water: rect(40, 110, 330, 220, { tone: 'blue', fill: 0.15, width: 1.5 }),
		f1: animal(205, 220, 'fish', { s: 0.9 }),
		w1: T(205, 360, 'in water: fine', 17),
		w2: T(205, 386, 'about 5–7 mL oxygen per litre', 15, { bold: false, tone: 'blue' }),
		ground: segment(430, 300, 760, 300, { width: 3, tone: 'accent' }),
		f2: animal(595, 255, 'fish', { s: 0.9, facing: 'left' }),
		a1: T(595, 360, 'in air: suffocates', 17, { tone: 'error' }),
		a2: T(595, 386, 'about 210 mL oxygen per litre', 15, { bold: false }),
		q: T(595, 100, '?', 44, { tone: 'unknown' })
	};
}

// ── Steps 2–3: through the gills ────────────────────────────────────────────
function gillsFlow(): Entities {
	return {
		f: animal(370, 220, 'fish', { s: 2, labels: ['gills'] }),
		in: arrow(750, 250, 600, 242, 'blue', 4),
		inL: T(690, 280, 'water in', 16, { tone: 'blue' }),
		out: arrow(460, 270, 380, 330, 'blue', 4),
		outL: T(330, 350, 'water out', 16, { tone: 'blue' }),
		note: T(400, 405, 'Mouth open, gill covers shut; then mouth shut, covers open', 16, {
			bold: false
		})
	};
}

const N = 10;
function gillArch(medium: string) {
	const inAir = medium === 'air';
	const out: Entities = {
		arch: polygon([170, 110, 150, 220, 170, 330], { open: true, width: 10, tone: 'muted' }),
		archL: T(120, 375, 'gill arch', 16, { bold: false }),
		bg: rect(240, 80, 520, 300, {
			tone: inAir ? 'muted' : 'blue',
			fill: inAir ? 0.04 : 0.12,
			width: 0
		}),
		medL: T(
			500,
			60,
			inAir ? 'in air: filaments collapse and stick' : 'in water: filaments float apart',
			18,
			{
				tone: inAir ? 'error' : 'blue'
			}
		),
		surf: T(
			500,
			410,
			inAir ? 'little surface left to take in oxygen' : 'huge surface for oxygen to enter',
			16,
			{
				bold: false
			}
		)
	};
	for (let i = 0; i < N; i++) {
		const y = 125 + i * 22;
		const x = 160 + (Math.abs(i - 4.5) / 4.5) * 8;
		const ex = inAir ? 330 + i * 4 : 720;
		const ey = inAir ? 330 + (i % 3) * 6 : y + (i - 4.5) * 6;
		out[`g${i}`] = segment(x, y, ex, ey, { width: inAir ? 8 : 9, tone: 'error' });
	}
	return { scene: { entities: out }, metrics: { surface: inAir ? 'collapsed' : 'spread out' } };
}

// ── Step 4: gills and alveoli ───────────────────────────────────────────────
function sameRule(): Entities {
	return {
		t: table(
			60,
			70,
			[
				['', 'Gills', 'Alveoli'],
				['surface', 'many filaments and plates', 'hundreds of millions of sacs'],
				['wall', 'very thin', 'one cell thick'],
				['kept moist by', 'the water itself', 'a moist lining'],
				['what flows past', 'water, one way', 'air, in and out'],
				['blood', 'close under the surface', 'capillaries wrapped round']
			],
			{ colW: [170, 255, 255], rowH: 48, header: true, size: 16 }
		),
		rule: T(400, 390, 'Oxygen crosses by diffusion in both', 18, { tone: 'accent' })
	};
}

// ── Step 5: insect air tubes ────────────────────────────────────────────────
function insectTubes(): Entities {
	const out: Entities = {
		bug: animal(110, 90, 'insect', { s: 0.6 }),
		body: polygon(
			[180, 225, 230, 140, 400, 120, 620, 140, 720, 225, 620, 310, 400, 330, 230, 310],
			{ tone: 'given', fill: 0.12, width: 2 }
		),
		trunk: segment(240, 225, 690, 225, { width: 7, tone: 'teal' }),
		key: T(
			400,
			390,
			'Holes on the sides (spiracles) → air tubes (tracheae) → straight to the cells',
			16
		),
		spL: T(260, 108, 'spiracle', 16, { tone: 'teal' })
	};
	const xs = [300, 420, 540, 640];
	xs.forEach((x, i) => {
		const yt = i === 3 ? 148 : 130;
		out[`sp${i}`] = circle(x, yt, 7, { tone: 'ink', filled: true });
		out[`up${i}`] = segment(x, yt + 7, x, 225, { width: 4, tone: 'teal' });
		out[`b${i}a`] = segment(x, 225, x - 40, 280, { width: 2.5, tone: 'teal' });
		out[`b${i}b`] = segment(x, 225, x + 35, 285, { width: 2.5, tone: 'teal' });
		out[`c${i}a`] = counter(x - 46, 290, { r: 9, tone: 'accent' });
		out[`c${i}b`] = counter(x + 40, 295, { r: 9, tone: 'accent' });
	});
	out.cellL = T(640, 345, 'body cells', 15, { tone: 'accent' });
	return out;
}

// ── Step 6: skin breathers ──────────────────────────────────────────────────
function skinBreathers(): Entities {
	const out: Entities = {
		worm: animal(210, 200, 'earthworm', { s: 1 }),
		wormT: T(210, 120, 'earthworm', 18),
		wormN: T(210, 280, 'all of it through moist skin', 16, { bold: false }),
		frog: animal(590, 200, 'frog', { s: 1, facing: 'left' }),
		frogT: T(590, 110, 'frog', 18),
		frogN: T(590, 310, 'skin, mouth lining and lungs', 16, { bold: false }),
		rule: T(400, 390, 'Oxygen dissolves in the moist skin, then diffuses into the blood', 16)
	};
	[130, 210, 290].forEach((x, i) => {
		out[`wo${i}`] = arrow(x, 150, x, 182, 'error', 2.5);
	});
	[520, 600, 660].forEach((x, i) => {
		out[`fo${i}`] = arrow(x, 125 + (i === 1 ? 0 : 8), x, 150 + (i === 1 ? 0 : 8), 'error', 2.5);
	});
	out.o2 = T(400, 160, 'O₂', 18, { tone: 'error' });
	return out;
}

// ── Step 7: birds (toggle in / out) ─────────────────────────────────────────
function birdSacs(phase: string) {
	const inhale = phase === 'in';
	const out: Entities = {
		bird: animal(690, 80, 'bird', { s: 0.5, facing: 'left' }),
		trachea: segment(300, 50, 300, 262, { width: 12, tone: 'muted' }),
		trL: T(255, 60, 'trachea', 15, { anchor: 'end' }),
		bronch: segment(300, 262, 552, 300, { width: 8, tone: 'muted' }),
		lung: rect(350, 140, 150, 56, { tone: 'error', fill: 0.3, width: 2 }),
		lungL: T(425, 120, 'lung', 16, { tone: 'error' }),
		oneWay: arrow(485, 168, 365, 168, 'error', 3),
		toFront: segment(352, 192, 222, 262, { width: 6, tone: 'muted' }),
		frontOut: segment(226, 282, 300, 256, { width: 6, tone: 'muted' }),
		toBack: segment(498, 192, 572, 258, { width: 6, tone: 'muted' }),
		front: circle(180, 300, 52, { tone: 'teal', filled: true }),
		frontL: T(180, 380, 'front air sacs', 16),
		back: circle(610, 310, 62, { tone: 'teal', filled: true }),
		backL: T(610, 400, 'back air sacs', 16),
		head: T(60, 40, '← head', 15, { anchor: 'start', bold: false })
	};
	if (inhale) {
		out.f1 = arrow(284, 70, 284, 240, 'blue', 3);
		out.f2 = arrow(320, 284, 535, 318, 'blue', 3);
		out.fL = T(420, 345, 'fresh air → back sacs', 16, { tone: 'blue' });
		out.u1 = arrow(345, 210, 245, 268, 'accent', 3);
		out.uL = T(60, 200, 'used air → front sacs', 16, { tone: 'accent', anchor: 'start' });
	} else {
		out.f1 = arrow(585, 250, 515, 190, 'blue', 3);
		out.fL = T(640, 205, 'fresh air → lung', 16, { tone: 'blue' });
		out.u1 = arrow(236, 300, 296, 278, 'accent', 3);
		out.u2 = arrow(284, 240, 284, 70, 'accent', 3);
		out.uL = T(60, 200, 'used air → out', 16, { tone: 'accent', anchor: 'start' });
	}
	return {
		scene: { entities: out },
		metrics: { surface: 'lungs + air sacs', flow: inhale ? 'breathing in' : 'breathing out' }
	};
}

function compare(): Entities {
	return {
		t: table(
			50,
			60,
			[
				['Animal', 'Breathes with', 'What brings the gas'],
				['fish', 'gills', 'water pumped over them'],
				['insect', 'air tubes (tracheae)', 'air straight to the cells'],
				['earthworm', 'moist skin', 'air at the surface'],
				['frog', 'skin, mouth lining, lungs', 'air and water'],
				['bird', 'lungs + air sacs', 'air one way through the lung'],
				['human', 'lungs (alveoli)', 'air in and out the same way']
			],
			{ colW: [150, 250, 300], rowH: 44, header: true, size: 16 }
		),
		rule: T(400, 400, 'Every one: thin, moist, large surface', 18, { tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'breathing-in-other-animals',
	title: 'Gills, air tubes and skin: how other animals breathe',
	summary:
		'A fish suffocates in air even though air is full of oxygen. Gills, insect air tubes, frog skin and bird air sacs are different answers to one problem: getting oxygen across a thin, moist surface.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['lungs-and-breathing', 'animals-without-backbones'],
	metrics: [
		{ key: 'surface', label: 'Breathing surface' },
		{ key: 'flow', label: 'What moves the gas' }
	],
	goals: [
		{ text: 'Describe how water flows over a fish’s gills', step: 2 },
		{ text: 'Explain why a fish suffocates in air', step: 3 },
		{ text: 'Describe breathing through spiracles and tracheae in insects', step: 5 },
		{ text: 'Explain how air flows one way through a bird’s lungs', step: 7 }
	],
	steps: [
		{
			short: 'A fish out of water',
			chapter: 'problem',
			title: 'Air has far more oxygen. Why does a fish die in it?',
			body: [
				'A litre of air holds about 210 mL of oxygen. A litre of pond water holds only about 5 to 7 mL, dissolved in it. Air has <b>roughly 30 times more</b>.',
				'Yet a rohu or a goldfish lifted out of the water gasps and suffocates within minutes. If air is so rich in oxygen, what goes wrong?'
			],
			changes: ['+ a fish in water', '+ a fish on land', '+ oxygen in each'],
			metrics: { surface: 'gills', flow: '?' },
			scene: { entities: twoFish() }
		},
		{
			short: 'Water over the gills',
			chapter: 'explore',
			title: 'A fish pumps water one way over its gills',
			body: [
				'Watch a fish in a tank: its mouth and gill covers open and shut in turn. Water comes <b>in through the mouth</b>, flows over the gills, and leaves <b>under the gill covers</b> at the sides of the head.',
				'The gills sit in the water flow, right behind the head. They are deep red because they are packed with blood vessels.'
			],
			changes: [
				'− land and second fish',
				'+ a large fish with its gill cover',
				'+ arrows: water in and out'
			],
			metrics: { surface: 'gills', flow: 'water pumped one way' },
			scene: { entities: gillsFlow() }
		},
		{
			short: 'Why air kills a fish',
			chapter: 'derive',
			title: 'Gill filaments need water to hold them apart',
			body: [
				'Each gill is a bony arch carrying rows of thin, feathery <b>filaments</b>, covered in even thinner plates. Together they give a huge surface, and blood flows right under it. Switch between water and air.',
				'Water holds the soft filaments apart, so it can flow between them. In air they <b>collapse and stick together</b>, and most of the surface is lost. They also start to dry out. The fish suffocates in a sea of oxygen.'
			],
			callout: {
				kind: 'insight',
				text: 'Inside the gill plates, blood flows the opposite way to the water. So the blood always meets water that has a bit more oxygen than itself, and keeps taking it up along the whole length.'
			},
			changes: ['− the whole fish', '+ one gill arch with filaments', '+ switch: water or air'],
			metrics: gillArch('water').metrics,
			interact: {
				kind: 'toggle',
				key: 'medium',
				label: 'Around the gills',
				value: 'water',
				options: [
					{ value: 'water', label: 'Water' },
					{ value: 'air', label: 'Air' }
				]
			},
			scene: gillArch('water').scene,
			live: (v) => gillArch(String(v.medium))
		},
		{
			short: 'Same rule as lungs',
			chapter: 'insight',
			title: 'Gills and alveoli solve the same problem',
			body: [
				'Gills and your alveoli look nothing alike, but they share the same features: a <b>large surface</b>, <b>very thin walls</b>, kept <b>moist</b>, with <b>blood flowing close by</b>. Oxygen crosses by diffusion in both.',
				'The difference is what flows past: water over gills, air into lungs. Each surface works only in its own medium. Your lungs fill with water and fail in a drowning, as gills fail in air.'
			],
			changes: ['− gill arch', '+ table: gills beside alveoli'],
			metrics: { surface: 'large, thin, moist', flow: 'water or air' },
			scene: { entities: sameRule() }
		},
		{
			short: 'Insects: air tubes',
			chapter: 'explore',
			title: 'An insect pipes air straight to its cells',
			body: [
				'Look closely at the side of a grasshopper or a cockroach and you can see a row of tiny holes, the <b>spiracles</b>. Each opens into an air tube, a <b>trachea</b>, that branches into finer and finer tubes.',
				'The finest tubes end right at the body cells. Oxygen reaches the cells <b>straight from the air</b>, so in most insects the blood carries very little oxygen and has no red pigment for it.'
			],
			callout: {
				kind: 'insight',
				text: 'Air moves slowly down long, thin tubes. This is one reason insects stay small. Giant dragonfly-like insects with wings about 70 cm across lived 300 million years ago, when air may have held more oxygen; that link is still debated.'
			},
			changes: ['− gills', '+ an insect’s body in outline', '+ spiracles, air tubes and cells'],
			metrics: { surface: 'ends of air tubes', flow: 'air down tubes' },
			scene: { entities: insectTubes() }
		},
		{
			short: 'Breathing with skin',
			chapter: 'explore',
			title: 'Earthworms and frogs breathe through their skin',
			body: [
				'An earthworm has no lungs or gills. Oxygen dissolves in the thin film of moisture on its skin and diffuses into blood vessels right underneath. That is why an earthworm dies if its skin dries out.',
				'A frog uses its lungs on land, but it also breathes through its <b>moist skin</b> and the lining of its mouth. Under water, and while it sits out the cold or dry season buried in mud, its skin does almost all the work.'
			],
			changes: ['− insect', '+ an earthworm and a frog', '+ oxygen arrows through the skin'],
			metrics: { surface: 'moist skin', flow: 'diffusion through skin' },
			scene: { entities: skinBreathers() }
		},
		{
			short: 'Birds: one-way air',
			chapter: 'explore',
			title: 'A bird’s air flows one way through its lungs',
			body: [
				'Birds have small, stiff lungs plus a set of thin-walled <b>air sacs</b> in front of and behind them. Switch between breathing in and out. Breathing in, fresh air goes to the back sacs while used air in the lung moves to the front sacs.',
				'Breathing out, the back sacs push fresh air through the lung, and the front sacs send used air out. Either way, <b>air moves through the lung in one direction</b>, so it always meets fresh air.'
			],
			callout: {
				kind: 'tip',
				text: 'This is part of how bar-headed geese can fly over the Himalaya, where each breath carries far less oxygen than at sea level.'
			},
			changes: [
				'− earthworm and frog',
				'+ a bird’s lung with front and back air sacs',
				'+ switch: in or out'
			],
			metrics: birdSacs('in').metrics,
			interact: {
				kind: 'toggle',
				key: 'phase',
				label: 'Breath',
				value: 'in',
				options: [
					{ value: 'in', label: 'Breathing in' },
					{ value: 'out', label: 'Breathing out' }
				]
			},
			scene: birdSacs('in').scene,
			live: (v) => birdSacs(String(v.phase))
		},
		{
			short: 'One rule, many forms',
			chapter: 'insight',
			title: 'Different animals, one rule',
			body: [
				'Every breathing surface in the table is <b>thin, moist and large</b>, with a way to keep fresh water or air flowing past it. Animals differ in where that surface is and how they refresh it.',
				'Small, slow, damp animals can manage with skin. Large, active animals need a folded internal surface, gills or lungs, with a pump to move water or air.'
			],
			changes: ['− bird', '+ table of six animals'],
			metrics: { surface: 'thin, moist, large', flow: 'many ways' },
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Fish:</b> water in at the mouth, over the gills, out under the gill covers. In air the filaments collapse, so a fish suffocates.</li><li><b>Insects:</b> spiracles open into tracheae that carry air straight to the cells.</li><li><b>Earthworms</b> breathe through moist skin; <b>frogs</b> use skin, mouth lining and lungs.</li><li><b>Birds:</b> air sacs keep air flowing one way through the lungs.</li><li>Every breathing surface is thin, moist and large.</li></ul>',
				'Exam words: gills, gill filaments, operculum (gill cover), spiracles, tracheae, cutaneous (skin) breathing, air sacs. Next up: what blood is made of.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the veins on your wrist look blue. Is the blood inside them blue?'
			},
			changes: ['~ table kept as a revision card'],
			metrics: { surface: 'thin, moist, large', flow: 'many ways' },
			scene: { entities: compare() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why does a fish suffocate in air, even though air holds more oxygen than water?',
			choices: [
				{ text: 'Air oxygen is a different kind of oxygen' },
				{
					text: 'Its gill filaments collapse and stick together, losing their surface',
					correct: true
				},
				{ text: 'Fish need water to breathe out carbon dioxide only' },
				{ text: 'Its lungs fill with air too fast' }
			],
			explain:
				'Gill filaments are held apart by water; in air they clump, so too little surface is left for oxygen to diffuse in.'
		},
		{
			kind: 'choice',
			question: 'A cockroach is coated in thick oil and dies. What most likely killed it?',
			choices: [
				{ text: 'The oil blocked its spiracles, so air could not enter its tubes', correct: true },
				{ text: 'The oil stopped its lungs from expanding' },
				{ text: 'The oil filled its gills' }
			],
			explain:
				'Insects take air in through spiracles along the body; block them and no air reaches the tracheae.'
		},
		{
			kind: 'choice',
			question: 'Why do earthworms need damp soil to stay alive?',
			choices: [
				{ text: 'They drink through their skin all the time' },
				{ text: 'Their lungs dry out in dry soil' },
				{ text: 'Dry soil is too hard to dig' },
				{ text: 'Oxygen must dissolve in moisture on the skin to get in', correct: true }
			],
			explain:
				'An earthworm breathes only through its skin, and gases cross it by dissolving in the moist film first.'
		}
	]
};

export default lesson;
