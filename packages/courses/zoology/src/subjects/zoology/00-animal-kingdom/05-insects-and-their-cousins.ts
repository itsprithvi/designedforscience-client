import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 00, insects-and-their-cousins.
 * Kit animals: insect, spider, crab (labelled parts on insect and spider).
 * Built here: a millipede, the breathing tubes of an insect, a griffinfly
 * (Meganeura) and a modern dragonfly to scale, an oxygen bar pair.
 * Facts: NCERT Class 11 ch. 4 (Arthropoda: jointed appendages, chitinous
 * exoskeleton, tracheal breathing in insects); Campbell ch. 33 (moulting,
 * ecdysis). Meganeura: late Carboniferous, about 300 million years ago,
 * wingspan about 70 cm; atmospheric oxygen then estimated near 30 %
 * (Berner 2006; Harrison et al. 2010 discuss oxygen and insect size).
 */

type Entities = Record<string, Entity>;
type Kind = 'insect' | 'spider' | 'crab' | 'millipede';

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

/** A millipede side on: round segments, two legs under each, antennae. */
function millipede(p: string, x: number, y: number, k = 1): Entities {
	const out: Entities = {};
	for (let i = 0; i < 10; i++) {
		const cx = R(x + (i - 4.5) * 17 * k);
		const cy = R(y + 6 * k * Math.sin(i * 0.7));
		out[`${p}s${i}`] = circle(cx, cy, 10 * k, { tone: 'accent', filled: true });
		out[`${p}a${i}`] = segment(R(cx - 4 * k), R(cy + 9 * k), R(cx - 7 * k), R(cy + 20 * k), {
			tone: 'accent',
			width: 1.5
		});
		out[`${p}b${i}`] = segment(R(cx + 4 * k), R(cy + 9 * k), R(cx + 1 * k), R(cy + 20 * k), {
			tone: 'accent',
			width: 1.5
		});
	}
	out[`${p}ant`] = segment(R(x + 84 * k), R(y - 6 * k), R(x + 100 * k), R(y - 22 * k), {
		tone: 'accent',
		width: 1.5
	});
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function twoSuspects(): Entities {
	return {
		sp: animal(220, 200, 'spider', { s: 1.2 }),
		in: animal(580, 200, 'insect', { s: 1.2 }),
		spL: text(220, 330, 'garden spider', { size: 17 }),
		inL: text(580, 330, 'honeybee', { size: 17 }),
		q: text(400, 395, 'Is a spider an insect?', { size: 20, tone: 'unknown' })
	};
}

// ── Step 2: what they share ─────────────────────────────────────────────────
function shared(): Entities {
	return {
		sp: animal(220, 200, 'spider', { s: 1.2, highlight: ['legs'], labels: ['legs'] }),
		in: animal(580, 200, 'insect', { s: 1.2, highlight: ['legs'], labels: ['legs'] }),
		k1: text(400, 380, 'Both: jointed legs, a hard outer skeleton, a body in segments', {
			size: 17
		})
	};
}

// ── Step 3 / 4: insect and spider labelled ──────────────────────────────────
const insectLabelled = (): Entities => ({
	in: animal(400, 215, 'insect', { s: 1.3, labels: true })
});
const spiderLabelled = (): Entities => ({
	sp: animal(400, 215, 'spider', { s: 1.3, labels: true })
});

// ── Step 5: compare (toggle) ────────────────────────────────────────────────
const FACTS: Record<
	Kind,
	{ legs: string; parts: string; ant: string; rows: string[][]; note: string }
> = {
	insect: {
		legs: '6',
		parts: '3',
		ant: '1 pair',
		rows: [
			['Legs', '6 (3 pairs)'],
			['Body parts', '3: head, thorax, abdomen'],
			['Antennae', '1 pair'],
			['Wings', 'usually 2 pairs']
		],
		note: 'ants, beetles, butterflies, flies, bees'
	},
	spider: {
		legs: '8',
		parts: '2',
		ant: 'none',
		rows: [
			['Legs', '8 (4 pairs)'],
			['Body parts', '2: cephalothorax, abdomen'],
			['Antennae', 'none'],
			['Wings', 'none']
		],
		note: 'arachnids: spiders, scorpions, ticks, mites'
	},
	crab: {
		legs: '10',
		parts: '2',
		ant: '2 pairs',
		rows: [
			['Legs', '10, the front pair as claws'],
			['Body parts', 'cephalothorax + abdomen'],
			['Antennae', '2 pairs'],
			['Wings', 'none']
		],
		note: 'crustaceans: crabs, prawns, lobsters'
	},
	millipede: {
		legs: 'many',
		parts: 'head + many segments',
		ant: '1 pair',
		rows: [
			['Legs', '2 pairs on most segments'],
			['Body parts', 'a head and many segments'],
			['Antennae', '1 pair'],
			['Wings', 'none']
		],
		note: 'centipedes have 1 pair per segment'
	}
};

function compare(kind: Kind) {
	const f = FACTS[kind];
	const pic: Entities =
		kind === 'millipede'
			? millipede('mp', 170, 210, 1.4)
			: { a: animal(170, 210, kind, { s: kind === 'crab' ? 1.1 : 1 }) };
	return {
		scene: {
			entities: {
				...pic,
				t: table(320, 100, [['', kind[0]!.toUpperCase() + kind.slice(1)], ...f.rows], {
					colW: [120, 300],
					rowH: 48,
					header: true,
					size: 16
				}),
				note: text(470, 370, f.note, { size: 16, bold: false })
			}
		},
		metrics: { legs: f.legs, parts: f.parts, ant: f.ant }
	};
}

// ── Step 6: moulting ────────────────────────────────────────────────────────
function moult(): Entities {
	return {
		old: { ...animal(200, 200, 'crab', { s: 0.9 }), alpha: 0.35 },
		oldL: text(200, 300, 'old skeleton, left behind', { size: 16 }),
		go: segment(330, 200, 430, 200, { arrow: 'end', tone: 'accent', width: 3 }),
		goL: text(380, 170, 'splits and crawls out', { size: 15, tone: 'muted' }),
		new: animal(590, 195, 'crab', { s: 1.15 }),
		newL: text(590, 300, 'swells, then the new one hardens', { size: 16 }),
		note: text(400, 380, 'Soft and at risk for a few days after each moult', {
			size: 16,
			bold: false,
			tone: 'error'
		})
	};
}

// ── Step 7: breathing tubes ─────────────────────────────────────────────────
function tubes(): Entities {
	const out: Entities = {
		hd: polygon(ell(150, 220, 40, 34), { tone: 'given', fill: 0.25, width: 2 }),
		th: polygon(ell(240, 220, 52, 42), { tone: 'given', fill: 0.25, width: 2 }),
		ab: polygon(ell(450, 220, 160, 55), { tone: 'given', fill: 0.25, width: 2 }),
		trunk: segment(200, 236, 600, 236, { tone: 'blue', width: 3 })
	};
	for (let i = 0; i < 6; i++) {
		const x = 330 + i * 45;
		out[`sp${i}`] = circle(x, 270, 5, { tone: 'blue', filled: true });
		out[`up${i}`] = segment(x, 266, x, 236, { tone: 'blue', width: 2.5 });
		out[`b${i}a`] = segment(x, 236, x - 14, 196, { tone: 'blue', width: 1.5 });
		out[`b${i}b`] = segment(x, 236, x + 12, 190, { tone: 'blue', width: 1.5 });
	}
	out.l1 = text(450, 330, 'holes along the side let air into tubes', { size: 16 });
	out.l1a = segment(420, 318, 420, 280, { tone: 'muted', width: 1.5 });
	out.l2 = text(470, 120, 'tubes branch to every cell', { size: 16, tone: 'blue' });
	out.l2a = segment(470, 132, 462, 186, { tone: 'blue', width: 1.5 });
	out.k = text(
		400,
		400,
		'Air moves along the tubes mostly by diffusion: fine for short distances',
		{
			size: 16,
			bold: false
		}
	);
	return out;
}

// ── Step 8: giants of the past ──────────────────────────────────────────────
/** A dragonfly from above: wingspan 170k, body about 120k long. */
function dragonfly(p: string, x: number, y: number, k: number, tone: 'accent' | 'teal'): Entities {
	const h = 42.5 * k;
	return {
		[`${p}body`]: segment(R(x - 90 * k), y, R(x + 20 * k), y, { tone, width: Math.max(2, 8 * k) }),
		[`${p}head`]: circle(R(x + 28 * k), y, R(Math.max(3, 9 * k)), { tone, filled: true }),
		[`${p}w1`]: polygon(ell(R(x + 2 * k), R(y - h), 8 * k, h, 14), {
			tone,
			fill: 0.15,
			width: 1.5
		}),
		[`${p}w2`]: polygon(ell(R(x + 2 * k), R(y + h), 8 * k, h, -14), {
			tone,
			fill: 0.15,
			width: 1.5
		}),
		[`${p}w3`]: polygon(ell(R(x - 12 * k), R(y - h), 9 * k, h, -6), {
			tone,
			fill: 0.15,
			width: 1.5
		}),
		[`${p}w4`]: polygon(ell(R(x - 12 * k), R(y + h), 9 * k, h, 6), { tone, fill: 0.15, width: 1.5 })
	};
}

function giants(): Entities {
	// 1 cm = 3 scene units: wingspan 70 cm = 210 (k = 210 / 170); 12 cm = 36.
	return {
		...dragonfly('mg', 230, 210, 210 / 170, 'accent'),
		mgL: text(230, 360, 'griffinfly, 300 million years ago', { size: 16 }),
		span: segment(80, 105, 80, 315, { arrow: 'both', tone: 'muted', width: 1.5 }),
		spanL: text(80, 335, 'about 70 cm', { size: 15, tone: 'muted' }),
		...dragonfly('df', 430, 210, 36 / 170, 'teal'),
		dfL: text(430, 270, 'dragonfly today', { size: 15 }),
		bT: text(640, 60, 'Oxygen in the air', { size: 16 }),
		ax: segment(540, 330, 740, 330, { width: 2 }),
		b1: rect(560, 330 - 7 * 21, 60, 7 * 21, { tone: 'blue', fill: 0.5, width: 1.5 }),
		b2: rect(660, 330 - 7 * 30, 60, 7 * 30, { tone: 'accent', fill: 0.5, width: 1.5 }),
		b1v: text(590, 160, '21 %', { size: 16 }),
		b2v: text(690, 100, '≈ 30 %', { size: 16 }),
		b1L: text(590, 355, 'today', { size: 15 }),
		b2L: text(690, 355, 'then', { size: 15 }),
		scale: text(330, 405, 'Both insects drawn to the same scale', {
			size: 15,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		in: animal(130, 150, 'insect', { s: 0.7 }),
		sp: animal(400, 150, 'spider', { s: 0.7 }),
		cr: animal(660, 150, 'crab', { s: 0.75 }),
		l0: text(130, 240, '6 legs, 3 parts', { size: 17 }),
		l1: text(400, 240, '8 legs, 2 parts', { size: 17 }),
		l2: text(660, 240, '10 legs, 2 parts', { size: 17 }),
		key: text(400, 330, 'All arthropods: jointed legs, an outer skeleton that is moulted', {
			size: 17,
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'insects-and-their-cousins',
	title: 'Arthropods: is a spider an insect?',
	summary:
		'Spiders, insects, crabs and millipedes all have jointed legs and a hard outer skeleton. Count legs and body parts to tell them apart, and see why insects never grow as big as a dog.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['animals-without-backbones'],
	metrics: [
		{ key: 'legs', label: 'Legs' },
		{ key: 'parts', label: 'Body parts' },
		{ key: 'ant', label: 'Antennae' }
	],
	goals: [
		{ text: 'List the features all arthropods share', step: 2 },
		{ text: 'Tell an insect, a spider, a crab and a millipede apart', step: 5 },
		{ text: 'Explain moulting and why it limits arthropod size', step: 7 }
	],
	steps: [
		{
			short: 'Spider or insect?',
			chapter: 'problem',
			title: 'Is a spider an insect?',
			body: [
				'Most people would call a spider a bug or an insect. It is small, it has lots of legs and it lives in the corners of rooms.',
				'Biologists say firmly that it is <b>not</b> an insect. Put a spider next to a bee and count. <b>What do you need to count?</b>'
			],
			changes: ['+ a spider and a bee'],
			metrics: { legs: '?', parts: '?', ant: '?' },
			scene: { entities: twoSuspects() }
		},
		{
			short: 'Shared features',
			chapter: 'explore',
			title: 'First, what they have in common',
			body: [
				'Both have legs that bend at several <b>joints</b>, and a <b>hard outer skeleton</b> on the outside of the body instead of bones inside. Their bodies are built of segments.',
				'Animals with these features are <b>arthropods</b>. The outer skeleton is the <b>exoskeleton</b> (<i>exo</i> = outside), made mostly of a tough material called <b>chitin</b> (say “kite-in”).'
			],
			changes: ['~ legs highlighted on both'],
			metrics: { legs: '?', parts: '?', ant: '?' },
			scene: { entities: shared() }
		},
		{
			short: 'An insect',
			chapter: 'explore',
			title: 'An insect: 6 legs, 3 parts',
			body: [
				'An insect’s body has <b>three parts</b>: a <b>head</b> with one pair of feelers (<b>antennae</b>), a <b>thorax</b> in the middle, and an <b>abdomen</b> at the back.',
				'All <b>six legs</b> grow from the thorax, and so do the wings, usually two pairs. Ants, beetles, flies, butterflies and bees are all insects.'
			],
			callout: {
				kind: 'tip',
				text: 'Some insects have lost their wings, like worker ants, and flies have only one pair. Adult insects almost always keep the six legs and three body parts.'
			},
			changes: ['− the spider', '+ an insect with every part labelled'],
			metrics: { legs: 6, parts: 3, ant: '1 pair' },
			scene: { entities: insectLabelled() }
		},
		{
			short: 'A spider',
			chapter: 'explore',
			title: 'A spider: 8 legs, 2 parts',
			body: [
				'A spider has <b>eight legs</b> and only <b>two body parts</b>: a joined head-and-thorax, the <b>cephalothorax</b>, and an abdomen. It has no antennae and no wings.',
				'So a spider is not an insect. It is an <b>arachnid</b>, along with scorpions, ticks and mites.'
			],
			callout: {
				kind: 'insight',
				text: 'Spiders sense the world through hairs on their legs that pick up vibrations, and most have eight eyes.'
			},
			changes: ['− the insect', '+ a spider with every part labelled'],
			metrics: { legs: 8, parts: 2, ant: 'none' },
			scene: { entities: spiderLabelled() }
		},
		{
			short: 'Compare four',
			chapter: 'explore',
			title: 'Insect, spider, crab, millipede',
			body: [
				'Switch between four arthropods and compare the counts. A crab has <b>ten legs</b>, the front pair built as claws, and two pairs of antennae: it is a <b>crustacean</b>, like prawns and lobsters.',
				'A millipede has a long body of many segments with <b>two pairs of legs</b> on most of them. A centipede has one pair per segment.'
			],
			callout: {
				kind: 'tip',
				text: 'The quick key: count the legs. 6 means insect, 8 arachnid, 10 a crab or prawn, dozens a millipede or centipede.'
			},
			changes: [
				'− the labelled spider',
				'+ a picture and a table',
				'+ a switch: insect, spider, crab, millipede'
			],
			metrics: compare('insect').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Animal',
				value: 'insect',
				options: [
					{ value: 'insect', label: 'Insect' },
					{ value: 'spider', label: 'Spider' },
					{ value: 'crab', label: 'Crab' },
					{ value: 'millipede', label: 'Millipede' }
				]
			},
			scene: compare('insect').scene,
			live: (v) => {
				const k = String(v.kind);
				return compare(k === 'spider' || k === 'crab' || k === 'millipede' ? k : 'insect');
			}
		},
		{
			short: 'Moulting',
			chapter: 'derive',
			title: 'A skeleton on the outside cannot grow',
			body: [
				'Your bones grow with you. An exoskeleton cannot stretch. To grow, an arthropod must <b>shed it</b>: the old one splits, the animal pulls itself out, swells up while its new skeleton is still soft, and then the new one hardens.',
				'This is <b>moulting</b>, or <b>ecdysis</b>. You may have seen the empty skins of cicadas on tree bark, or eaten a “soft-shell crab”, which is a crab caught just after it moulted.'
			],
			changes: [
				'~ the switch removed',
				'+ an empty crab skeleton',
				'+ the bigger crab that left it'
			],
			metrics: { legs: 10, parts: 2, ant: '2 pairs' },
			scene: { entities: moult() }
		},
		{
			short: 'Why not huge?',
			chapter: 'insight',
			title: 'Why is there no insect the size of a dog?',
			body: [
				'Insects have no lungs. Air enters through small holes along the body and travels down branching <b>breathing tubes</b> (<b>tracheae</b>) straight to the cells, mostly by diffusion, the slow spreading of molecules. That works over millimetres, not over tens of centimetres.',
				'Size brings other problems too. A bigger exoskeleton must be much thicker and heavier, and a large soft animal fresh from a moult could hardly hold itself up on land.'
			],
			changes: ['− the crabs', '+ an insect body with its breathing holes and tubes'],
			metrics: { legs: 6, parts: 3, ant: '1 pair' },
			scene: { entities: tubes() }
		},
		{
			short: 'Giants of the past',
			chapter: 'prove',
			title: 'Fossils of giant insects',
			body: [
				'Fossils show that about 300 million years ago there were insects like dragonflies, called griffinflies, with wings about <b>70 cm across</b>. At that time the air held more oxygen than today: estimates are near 30 %, against 21 % now.',
				'More oxygen would let air reach deeper into a large body through the tubes. Many scientists think this helped the giants, though it was probably not the only reason: there were also no birds yet to hunt them.'
			],
			callout: {
				kind: 'warn',
				text: 'This is still argued over. Treat “more oxygen allowed bigger insects” as a strong idea, not a settled fact.'
			},
			changes: [
				'− the breathing tubes',
				'+ a griffinfly and a modern dragonfly, to scale',
				'+ bars: oxygen then and now'
			],
			metrics: { legs: 6, parts: 3, ant: '1 pair' },
			scene: { entities: giants() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Arthropods</b> have jointed legs, a body in segments and an <b>exoskeleton</b> made of <b>chitin</b>.</li><li><b>Insects</b>: 6 legs, 3 body parts (head, thorax, abdomen), 1 pair of antennae, usually wings.</li><li><b>Arachnids</b> (spiders, scorpions, ticks): 8 legs, 2 body parts (<b>cephalothorax</b>, abdomen), no antennae. A spider is not an insect.</li><li><b>Crustaceans</b> (crabs, prawns): 10 legs in crabs, 2 pairs of antennae. Millipedes: 2 pairs of legs per segment.</li><li>To grow, arthropods <b>moult</b> (ecdysis). Breathing tubes (tracheae) and a heavy exoskeleton help limit insect size.</li></ul>',
				'When a child asks if a spider is an insect, count its legs together: eight.'
			],
			callout: {
				kind: 'next',
				text: 'Next: animals with a backbone. Why is a bat a mammal and a penguin a bird?'
			},
			changes: ['− the fossils', '+ insect, spider and crab with their counts'],
			metrics: { legs: '6 · 8 · 10', parts: '3 · 2 · 2', ant: '1 · 0 · 2 pairs' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A tick has 8 legs and no antennae. What is it?',
			choices: [
				{ text: 'An insect' },
				{ text: 'An arachnid, like a spider', correct: true },
				{ text: 'A crustacean' },
				{ text: 'Not an arthropod at all' }
			],
			explain:
				'Eight legs and no antennae mark an arachnid; ticks and mites are relatives of spiders.'
		},
		{
			kind: 'number',
			question: 'A beetle walks past you. How many legs does it have?',
			answer: 6,
			explain: 'A beetle is an insect: three pairs of legs, all on the thorax.'
		},
		{
			kind: 'choice',
			question: 'A crab you buy as a “soft-shell crab” is soft because…',
			choices: [
				{ text: 'it is a different species with no skeleton' },
				{ text: 'it was cooked for a long time' },
				{
					text: 'it has just moulted, and its new exoskeleton has not hardened yet',
					correct: true
				},
				{ text: 'it is a young crab that never grows a shell' }
			],
			explain: 'After moulting, the new exoskeleton is soft for a short time before it hardens.'
		},
		{
			kind: 'choice',
			question: 'Which is one reason insects today stay small?',
			choices: [
				{
					text: 'Their breathing tubes rely mostly on diffusion, which only works over short distances',
					correct: true
				},
				{ text: 'They have no blood' },
				{ text: 'Their legs have no joints' },
				{ text: 'They have lungs that are too small' }
			],
			explain:
				'Air reaches insect cells through tracheae mostly by diffusion, which is too slow across a very large body.'
		}
	]
};

export default lesson;
