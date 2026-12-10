import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 05, `chordates`.
 * Facts: NCERT Class 11 ch. 4 §4.2.11 and Table 4.1. Chordata: notochord,
 * dorsal hollow single nerve cord, pharynx perforated by gill slits, post-
 * anal tail, ventral heart; closed circulation. Urochordata: notochord only
 * in the larval tail (Ascidia, Salpa, Doliolum); Cephalochordata: head to
 * tail, all life (Branchiostoma); Vertebrata: notochord in the embryo only,
 * replaced by a vertebral column; ventral muscular heart of 2, 3 or 4
 * chambers; kidneys; paired fins or limbs. Agnatha (Cyclostomata: lamprey
 * Petromyzon, hagfish Myxine; no jaws, no scales, no paired fins,
 * cartilage) and Gnathostomata (Pisces; Tetrapoda). Chondrichthyes:
 * cartilage, ventral mouth, gill slits without operculum, placoid scales,
 * no air bladder so they swim constantly, 2-chambered heart, claspers
 * (Scoliodon, Pristis, Carcharodon, Trygon). Osteichthyes: bone, operculum,
 * cycloid/ctenoid scales, air bladder, 2-chambered heart (Labeo, Catla,
 * Clarias, Exocoetus, Hippocampus). Amphibia: moist skin, no scales,
 * tympanum, cloaca, gills/lungs/skin, 3-chambered heart, external
 * fertilisation (Bufo, Rana, Hyla, Salamandra, Ichthyophis). Reptilia: dry
 * cornified skin with scales or scutes, no external ear opening, heart
 * usually 3-chambered but 4 in crocodiles, internal fertilisation, shelled
 * eggs (Chelone, Testudo, Calotes, Naja, Bungarus, Vipera, Crocodilus).
 * Aves: feathers, beak, wings, hollow pneumatic bones, crop and gizzard,
 * 4-chambered heart, warm-blooded, air sacs (Corvus, Columba, Psittacula,
 * Struthio, Pavo, Aptenodytes). Mammalia: mammary glands, hair, pinnae,
 * heterodont teeth, 4-chambered heart, warm-blooded, mostly viviparous
 * (Ornithorhynchus lays eggs; Pteropus, Macropus, Panthera…).
 * Embryology (Campbell ch. 34; Langman): notochord remnant = nucleus
 * pulposus of intervertebral discs; pharyngeal arches and pouches form parts
 * of the jaw, middle ear and auditory tube, tonsils, thymus, parathyroids;
 * embryonic tail regresses to the coccyx. Tunicates are the closest living
 * invertebrate relatives of vertebrates (Delsuc et al. 2006).
 * Pictures built from generic shapes: sea squirt larva and adult, chordate
 * body plan, notochord in the three subphyla, vertebrate tree, heart bars.
 */

type Entities = Record<string, Entity>;
type Tone = 'ink' | 'muted' | 'given' | 'unknown' | 'result' | 'error' | 'accent' | 'blue' | 'teal';

const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const lead = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'muted') =>
	segment(x1, y1, x2, y2, { width: 1.5, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry = rx, n = 32): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return out;
}
function spindle(cx: number, cy: number, len: number, h: number): number[] {
	const top: number[] = [];
	const bot: number[] = [];
	for (let i = 0; i <= 20; i++) {
		const t = i / 20;
		const x = cx - len / 2 + t * len;
		const half = (h / 2) * Math.pow(Math.sin(Math.PI * t), 0.5);
		top.push(r1(x), r1(cy - half));
		bot.unshift(r1(cy + half));
		bot.unshift(r1(x));
	}
	return [...top, ...bot];
}

// ── Step 1: sea squirt ──────────────────────────────────────────────────────
function seaSquirt(): Entities {
	return {
		lh: polygon(ell(170, 210, 50, 38), { tone: 'teal', fill: 0.25, width: 2 }),
		lt: polygon([215, 194, 380, 206, 380, 214, 215, 226], { tone: 'teal', fill: 0.2, width: 2 }),
		ln: rect(222, 204, 140, 8, { tone: 'muted', fill: 0.7, width: 1 }),
		lnc: segment(215, 197, 360, 203, { width: 3, tone: 'given' }),
		lL: T(260, 290, 'larva: swims, then settles', 16),
		lL2: T(260, 314, 'a stiff rod along its tail', 15, { bold: false }),
		go: arrow(410, 210, 480, 210, 'accent', 3),
		goL: T(445, 185, 'settles', 15, { bold: false }),
		ab: polygon(ell(610, 220, 58, 85), { tone: 'teal', fill: 0.25, width: 2 }),
		s1: rect(592, 120, 22, 24, { tone: 'teal', fill: 0.25, width: 2 }),
		s2: rect(662, 186, 26, 20, { tone: 'teal', fill: 0.25, width: 2 }),
		rock: rect(520, 303, 190, 18, { tone: 'muted', fill: 0.3, width: 1.5 }),
		aL: T(615, 350, 'adult: a filter-feeding bag', 16),
		aL2: T(615, 374, 'the rod is gone', 15, { bold: false }),
		q: T(400, 70, 'Is this our relative?', 22, { tone: 'unknown' })
	};
}

// ── Steps 2–3: chordate body plan ───────────────────────────────────────────
function plan(level: number): Entities {
	const out: Entities = {
		body: polygon(spindle(400, 210, 640, 130), { tone: 'teal', fill: 0.1, width: 2 }),
		gut: rect(300, 226, 260, 14, { tone: 'given', fill: 0.2, width: 1.5 }),
		noto: rect(150, 205, 490, 12, { tone: 'muted', fill: 0.7, width: 1.5 }),
		notoL: T(400, 120, 'notochord: stiff rod', 16, { tone: 'muted' }),
		notoA: lead(420, 132, 440, 204)
	};
	if (level >= 1) {
		out.nerve = rect(140, 183, 510, 14, { tone: 'given', fill: 0.35, width: 1.5 });
		out.hollow = segment(145, 190, 645, 190, { width: 1.5, tone: 'given', dashed: true });
		out.nerveL = T(200, 120, 'hollow nerve cord, on the back', 16, { tone: 'given' });
		out.nerveA = lead(200, 132, 210, 182, 'given');
		out.notoL = T(560, 120, 'notochord: stiff rod', 16, { tone: 'muted' });
		out.notoA = lead(560, 132, 540, 204);
	}
	if (level >= 2) {
		for (let i = 0; i < 6; i++)
			out[`gs${i}`] = polygon(ell(175 + i * 20, 233, 4, 12), {
				tone: 'blue',
				fill: 0.45,
				width: 1.5
			});
		out.gsL = T(150, 320, 'gill slits in the throat', 16, { tone: 'blue' });
		out.gsA = lead(170, 306, 200, 248, 'blue');
		out.anus = circle(560, 248, 5, { tone: 'ink', filled: true });
		out.tail = polygon([565, 160, 610, 168, 660, 178, 720, 210, 660, 242, 610, 252, 565, 258], {
			tone: 'accent',
			fill: 0.25,
			width: 0
		});
		out.tailL = T(650, 320, 'tail beyond the anus', 16, { tone: 'accent' });
		out.tailA = lead(650, 306, 640, 240, 'accent');
		out.heart = circle(320, 256, 8, { tone: 'error', filled: true });
		out.heartL = T(400, 320, 'heart below', 16, { tone: 'error' });
		out.heartA = lead(380, 308, 326, 262, 'error');
	}
	out.cap = T(
		400,
		395,
		level >= 2
			? 'All four, at least in the embryo or larva: a chordate'
			: level >= 1
				? 'A rod and, above it, a hollow nerve cord'
				: 'A stiff rod along the back',
		17,
		{ tone: 'accent' }
	);
	return out;
}

// ── Step 3b: chordates vs non-chordates ─────────────────────────────────────
function versus(): Entities {
	return {
		t: table(
			40,
			60,
			[
				['', 'Chordates', 'Non-chordates'],
				['notochord', 'present', 'absent'],
				['nerve cord', 'on the back, hollow, single', 'on the belly, solid, double'],
				['pharynx', 'pierced by gill slits', 'usually no gill slits'],
				['heart', 'on the belly side', 'on the back side (if any)'],
				['tail after the anus', 'present', 'absent']
			],
			{ colW: [190, 265, 265], rowH: 50, header: true, size: 15 }
		),
		eg: T(
			400,
			390,
			'Compare an earthworm: nerve cord along its belly, blood pumped along its back',
			15,
			{
				bold: false
			}
		)
	};
}

// ── Step 4: in you ──────────────────────────────────────────────────────────
function inYou(): Entities {
	const rows: [string, string, Tone][] = [
		['notochord', 'jelly-like centres of the discs between vertebrae', 'muted'],
		['hollow nerve cord', 'brain and spinal cord', 'given'],
		['throat arches and pouches', 'parts of jaw, middle ear, tonsils, thymus', 'blue'],
		['tail', 'tailbone (coccyx)', 'accent']
	];
	const out: Entities = {
		h1: T(150, 60, 'in the embryo', 18),
		h2: T(560, 60, 'in the adult', 18)
	};
	rows.forEach(([a, b, tone], i) => {
		const y = 130 + i * 70;
		out[`a${i}`] = T(150, y, a, 16, { tone });
		out[`m${i}`] = arrow(275, y, 345, y, tone, 2.5);
		out[`b${i}`] = T(360, y, b, 14, { anchor: 'start', bold: false });
	});
	out.note = T(400, 410, 'A human embryo has a tail for a few weeks; it is gone by birth', 15, {
		tone: 'muted'
	});
	return out;
}

// ── Step 5: three subphyla ──────────────────────────────────────────────────
function subphyla(): Entities {
	const out: Entities = {
		n1: T(30, 110, 'Urochordata', 17, { anchor: 'start' }),
		n1b: T(30, 134, 'in the larval tail only', 15, { anchor: 'start', bold: false }),
		u1: polygon(ell(290, 120, 34, 26), { tone: 'teal', fill: 0.2, width: 2 }),
		u2: polygon([322, 110, 520, 118, 520, 124, 322, 132], { tone: 'teal', fill: 0.2, width: 2 }),
		u3: rect(326, 117, 180, 6, { tone: 'muted', fill: 0.8, width: 0 }),
		e1: T(580, 112, 'tunicates:', 15, { anchor: 'start' }),
		e1b: T(580, 134, 'Ascidia, Salpa, Doliolum', 15, { anchor: 'start', bold: false }),
		n2: T(30, 225, 'Cephalochordata', 17, { anchor: 'start' }),
		n2b: T(30, 249, 'head to tail, all life', 15, { anchor: 'start', bold: false }),
		c1: polygon(spindle(390, 235, 300, 44), { tone: 'teal', fill: 0.15, width: 2 }),
		c2: rect(245, 232, 290, 6, { tone: 'muted', fill: 0.8, width: 0 }),
		e2: T(580, 227, 'Branchiostoma', 15, { anchor: 'start' }),
		e2b: T(580, 249, '(amphioxus, lancelet)', 15, { anchor: 'start', bold: false }),
		n3: T(30, 340, 'Vertebrata', 17, { anchor: 'start' }),
		n3b: T(30, 364, 'embryo only; a backbone', 15, { anchor: 'start', bold: false }),
		n3c: T(30, 386, 'grows around it', 15, { anchor: 'start', bold: false }),
		v1: polygon(spindle(390, 350, 300, 56), { tone: 'teal', fill: 0.15, width: 2 }),
		e3: T(580, 342, 'fish, frogs, reptiles,', 15, { anchor: 'start' }),
		e3b: T(580, 364, 'birds, mammals', 15, { anchor: 'start', bold: false })
	};
	for (let i = 0; i < 12; i++)
		out[`vb${i}`] = rect(258 + i * 23, 344, 19, 12, { tone: 'muted', fill: 0.5, width: 1.5 });
	return out;
}

// ── Step 6: the vertebrate tree ─────────────────────────────────────────────
function box(id: string, x: number, y: number, w: number, label: string, tone: Tone): Entities {
	return {
		[`${id}B`]: rect(x - w / 2, y - 17, w, 34, { tone, fill: 0.12, width: 2 }),
		[`${id}T`]: T(x, y, label, 15, { tone })
	};
}
function vertTree(): Entities {
	const out: Entities = {
		...box('v', 400, 45, 140, 'Vertebrata', 'ink'),
		...box('ag', 150, 115, 190, 'no jaws: Agnatha', 'teal'),
		...box('gn', 530, 115, 220, 'jaws: Gnathostomata', 'teal'),
		cy: T(150, 165, 'Cyclostomata', 15),
		cy2: T(150, 187, 'lampreys, hagfish', 15, { bold: false }),
		...box('pi', 380, 200, 150, 'fins: Pisces', 'blue'),
		...box('te', 640, 200, 200, 'limbs: Tetrapoda', 'result'),
		...box('ch', 250, 290, 170, 'Chondrichthyes', 'blue'),
		...box('os', 450, 290, 160, 'Osteichthyes', 'blue'),
		chL: T(250, 330, 'cartilage skeleton', 15, { bold: false }),
		osL: T(450, 330, 'bony skeleton', 15, { bold: false }),
		l1: lead(370, 62, 160, 98),
		l2: lead(430, 62, 520, 98),
		l3: lead(500, 132, 390, 183),
		l4: lead(560, 132, 630, 183),
		l5: lead(360, 217, 260, 273),
		l6: lead(400, 217, 440, 273),
		bar: segment(600, 217, 600, 382, { width: 1.5, tone: 'muted' })
	};
	['Amphibia', 'Reptilia', 'Aves', 'Mammalia'].forEach((n, i) => {
		const y = 256 + i * 42;
		Object.assign(out, box(`t${i}`, 690, y, 140, n, 'result'));
		out[`tk${i}`] = segment(600, y, 620, y, { width: 1.5, tone: 'muted' });
	});
	out.note = T(250, 400, 'Jaws came first; legs came later', 16, { tone: 'accent' });
	return out;
}

// ── Steps 7–9: classes ──────────────────────────────────────────────────────
function twoClasses(
	left: { a: Entity; title: string; ex: string; lines: string[] },
	right: { a: Entity; title: string; ex: string; lines: string[] }
): Entities {
	const out: Entities = { aL: left.a, aR: right.a };
	[left, right].forEach((side, k) => {
		const x = k ? 600 : 200;
		out[`t${k}`] = T(x, 225, side.title, 17);
		out[`e${k}`] = T(x, 250, side.ex, 15, { bold: false, tone: 'muted' });
		side.lines.forEach((l, i) => {
			out[`l${k}${i}`] = T(x, 285 + i * 26, l, 15, { bold: false });
		});
	});
	out.div = segment(400, 60, 400, 420, { width: 1, tone: 'muted', dashed: true });
	return out;
}

function fishes(): Entities {
	return twoClasses(
		{
			a: animal(200, 130, 'fish', { s: 0.9, tone: 'muted' }),
			title: 'Cartilaginous fish',
			ex: 'dogfish shark (Scoliodon)',
			lines: [
				'skeleton of cartilage',
				'mouth on the underside',
				'gill slits uncovered',
				'tiny tooth-like (placoid) scales',
				'no swim bladder: keeps swimming'
			]
		},
		{
			a: animal(600, 130, 'fish', { s: 0.9, facing: 'left' }),
			title: 'Bony fish',
			ex: 'rohu (Labeo rohita)',
			lines: [
				'skeleton of bone',
				'mouth at the front',
				'gills under a cover (operculum)',
				'thin overlapping scales',
				'swim bladder sets its depth'
			]
		}
	);
}
function landClasses(): Entities {
	return twoClasses(
		{
			a: animal(200, 130, 'frog', { s: 0.8 }),
			title: 'Amphibia',
			ex: 'frog (Rana), tree frog (Hyla)',
			lines: [
				'moist skin, no scales',
				'gills as tadpoles; lungs and skin later',
				'heart: 3 chambers',
				'eggs laid in water, no shell'
			]
		},
		{
			a: animal(600, 130, 'snake', { s: 0.8, facing: 'left' }),
			title: 'Reptilia',
			ex: 'cobra (Naja), garden lizard (Calotes)',
			lines: [
				'dry skin with scales',
				'shelled eggs, laid on land',
				'heart: 3 chambers (crocodiles 4)',
				'no outer ear (pinna)'
			]
		}
	);
}
function warmClasses(): Entities {
	return twoClasses(
		{
			a: animal(200, 130, 'bird', { s: 0.8 }),
			title: 'Aves',
			ex: 'peacock (Pavo), pigeon (Columba)',
			lines: [
				'feathers; forelimbs are wings',
				'beak, no teeth',
				'hollow, air-filled bones',
				'air sacs help the lungs',
				'heart: 4 chambers; warm-blooded'
			]
		},
		{
			a: animal(600, 130, 'bat', { s: 0.8 }),
			title: 'Mammalia',
			ex: 'flying fox (Pteropus), tiger',
			lines: [
				'hair; milk from mammary glands',
				'outer ears (pinnae)',
				'teeth of different kinds',
				'most give birth to live young',
				'heart: 4 chambers; warm-blooded'
			]
		}
	);
}

// ── Step 10: heart chambers ─────────────────────────────────────────────────
function hearts(): Entities {
	const data: [string, number, Tone][] = [
		['fish', 2, 'blue'],
		['amphibians', 3, 'teal'],
		['reptiles', 3, 'teal'],
		['birds', 4, 'error'],
		['mammals', 4, 'error']
	];
	const out: Entities = {
		base: segment(80, 330, 740, 330, { width: 2, tone: 'ink' }),
		title: T(400, 50, 'Chambers in the heart', 18),
		croc: T(420, 138, 'crocodiles: 4', 14, { tone: 'muted' })
	};
	data.forEach(([n, c, tone], i) => {
		const x = 120 + i * 130;
		out[`b${i}`] = rect(x, 330 - c * 50, 80, c * 50, { tone, fill: 0.35, width: 2 });
		out[`n${i}`] = T(x + 40, 315 - c * 50, String(c), 18, { tone });
		out[`l${i}`] = T(x + 40, 352, n, 15);
	});
	out.warm = T(640, 385, 'warm-blooded', 15, { tone: 'error' });
	out.cold = T(250, 385, 'body heat mostly from the surroundings', 15, { tone: 'blue' });
	return out;
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function classTable(): Entities {
	return {
		t: table(
			20,
			40,
			[
				['Class', 'Example', 'Skin / skeleton', 'Heart', 'Body temp.'],
				['Cyclostomata', 'lamprey', 'no scales; cartilage', '2', 'varies'],
				['Chondrichthyes', 'Scoliodon', 'placoid scales; cartilage', '2', 'varies'],
				['Osteichthyes', 'rohu', 'thin scales; bone', '2', 'varies'],
				['Amphibia', 'frog', 'moist skin', '3', 'varies'],
				['Reptilia', 'cobra', 'dry scales', '3 (crocodile 4)', 'varies'],
				['Aves', 'peacock', 'feathers', '4', 'steady'],
				['Mammalia', 'flying fox', 'hair', '4', 'steady']
			],
			{ colW: [150, 130, 240, 140, 100], rowH: 42, header: true, size: 15 }
		),
		line: T(
			400,
			405,
			'Notochord, nerve cord on the back, gill slits, tail: the chordate signature',
			15,
			{
				tone: 'accent'
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'chordates',
	title: 'Chordates: from sea squirts to you',
	summary:
		'A sea squirt larva swims with a stiff rod down its back, then settles and loses it. Four features make an animal a chordate, three subphyla share them, and seven classes of vertebrates build on them, from lampreys to mammals.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['molluscs-to-hemichordates', 'animals-with-backbones'],
	metrics: [
		{ key: 'group', label: 'Group' },
		{ key: 'feature', label: 'Feature' }
	],
	goals: [
		{ text: 'Name the four features of every chordate', step: 3 },
		{ text: 'Say which chordate features survive in the adult human', step: 4 },
		{ text: 'Tell Urochordata, Cephalochordata and Vertebrata apart by the notochord', step: 5 },
		{ text: 'Sort vertebrates into jawless fish, fishes and tetrapods', step: 6 },
		{ text: 'Give the key features of each vertebrate class with an example', step: 9 }
	],
	steps: [
		{
			short: 'A sea squirt',
			chapter: 'problem',
			title: 'A tadpole-like larva that turns into a bag',
			body: [
				'Sea squirts cling to rocks and pier posts, filtering sea water through their bag-like bodies. They have no head, no backbone and barely move.',
				'Their larva is different. It swims like a tiny tadpole, with a stiff rod down its tail and a nerve cord above it. Then it settles head-first on a rock, and the rod and tail disappear. Is this odd creature related to us?'
			],
			changes: ['+ a sea squirt larva', '+ the adult it becomes'],
			metrics: { group: '?', feature: 'rod in the larva' },
			scene: { entities: seaSquirt() }
		},
		{
			short: 'Rod and cord',
			chapter: 'explore',
			title: 'A rod along the back, and a hollow cord above it',
			body: [
				'Every <b>chordate</b> has, at least early in life, a <b>notochord</b>: a stiff, flexible rod along the back. It gives muscles something to pull against.',
				'Above it runs a <b>nerve cord on the back (dorsal) side</b>, and the cord is <b>hollow</b>: a tube, with fluid inside. In your body that tube became your brain and spinal cord.'
			],
			changes: ['− sea squirt', '+ a chordate body', '+ notochord and hollow nerve cord'],
			metrics: { group: 'Chordata', feature: '2 of 4' },
			scene: { entities: plan(1) }
		},
		{
			short: 'Slits and tail',
			chapter: 'explore',
			title: 'Gill slits in the throat, and a tail after the anus',
			body: [
				'Third, the throat (<b>pharynx</b>) is pierced by <b>gill slits</b>. In a lancelet they filter food; in fish they carry the gills.',
				'Fourth, the body carries on past the anus as a <b>post-anal tail</b>, full of muscle for swimming. The heart lies on the belly (<b>ventral</b>) side. Notochord, dorsal hollow nerve cord, gill slits and post-anal tail: those four features define <b>Chordata</b>.'
			],
			changes: ['+ gill slits', '+ post-anal tail', '+ ventral heart'],
			metrics: { group: 'Chordata', feature: '4 of 4' },
			scene: { entities: plan(2) }
		},
		{
			short: 'Versus the rest',
			chapter: 'insight',
			title: 'A body plan turned upside down',
			body: [
				'Compare a chordate with a non-chordate such as an earthworm or an insect. Theirs is a <b>solid, double nerve cord along the belly</b>, with the main blood vessel or heart along the back.',
				'Chordates have the opposite: a single hollow nerve cord on the back and the heart below. It is one of the clearest dividing lines in the animal kingdom.'
			],
			changes: ['− body plan', '+ a table: chordates and non-chordates'],
			metrics: { group: 'Chordata', feature: 'nerve cord on the back' },
			scene: { entities: versus() }
		},
		{
			short: 'In you',
			chapter: 'insight',
			title: 'Where your chordate features went',
			body: [
				'You had all four, as an embryo about a month old. The notochord guided the building of your backbone; what is left of it is the jelly-like centre of each disc between your vertebrae.',
				'The hollow nerve cord became your <b>brain and spinal cord</b>. The throat arches and pouches, which become gills in fish, became parts of your jaw, middle ear, tonsils and thymus. The tail shrank to the <b>tailbone (coccyx)</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Human embryos never have working gills or open gill slits. They have the same arches and pouches in the throat that fish turn into gills; in us they build other structures.'
			},
			changes: ['− table', '+ each feature: embryo → adult'],
			metrics: { group: 'Chordata', feature: 'in humans' },
			scene: { entities: inYou() }
		},
		{
			short: 'Three subphyla',
			chapter: 'derive',
			title: 'Where the notochord is decides the subphylum',
			body: [
				'In <b>Urochordata</b> (sea squirts, or tunicates), the notochord is only in the larva’s tail. In <b>Cephalochordata</b> (the lancelet <i>Branchiostoma</i>), it runs from the very tip of the head to the tail, for life.',
				'In <b>Vertebrata</b> it is present only in the embryo; a backbone (<b>vertebral column</b>) of cartilage or bone forms around it and replaces it. So: all vertebrates are chordates, but not all chordates are vertebrates. The sea squirt is our relative after all.'
			],
			callout: {
				kind: 'insight',
				text: 'DNA studies suggest that sea squirts, not lancelets, are the closest living relatives of vertebrates among animals without a backbone.'
			},
			changes: ['− embryo and adult list', '+ three subphyla, notochord shown in each'],
			metrics: { group: 'three subphyla', feature: 'where the notochord is' },
			scene: { entities: subphyla() }
		},
		{
			short: 'Vertebrate tree',
			chapter: 'explore',
			title: 'Vertebrates: jaws first, then legs',
			body: [
				'Vertebrates also have a muscular heart with two, three or four chambers, kidneys, and paired fins or limbs. The first split is jaws. <b>Agnatha</b> have none: the <b>cyclostomes</b> (lampreys and hagfish) have a round, sucking mouth, no scales and no paired fins.',
				'All others are <b>Gnathostomata</b> (“jaw-mouths”). Those with fins are fishes, <b>Pisces</b>; those with two pairs of limbs (or, like snakes, descended from four-limbed ancestors) are <b>Tetrapoda</b>: amphibians, reptiles, birds and mammals.'
			],
			changes: ['− subphyla', '+ the vertebrate tree'],
			metrics: { group: 'Vertebrata', feature: 'jaws, then limbs' },
			scene: { entities: vertTree() }
		},
		{
			short: 'Two kinds of fish',
			chapter: 'explore',
			title: 'Sharks are made of cartilage, rohu of bone',
			body: [
				'<b>Chondrichthyes</b> (<i>chondros</i> = cartilage) include sharks such as the dogfish <i>Scoliodon</i>, rays and sawfish. Their skeleton is cartilage, their gill slits are uncovered, and with no swim bladder most must keep swimming or sink.',
				'<b>Osteichthyes</b> (<i>osteon</i> = bone), such as rohu, catla and magur, have bony skeletons, a gill cover (<b>operculum</b>) and an air-filled <b>swim bladder</b> to float at any depth. Both have a two-chambered heart.'
			],
			changes: ['− tree', '+ a cartilaginous fish and a bony fish, compared'],
			metrics: { group: 'Pisces', feature: 'cartilage or bone' },
			scene: { entities: fishes() }
		},
		{
			short: 'Onto land',
			chapter: 'explore',
			title: 'Amphibians half on land, reptiles fully',
			body: [
				'<b>Amphibia</b> (frogs, toads, salamanders, and the limbless <i>Ichthyophis</i>) live double lives. Their skin is moist and scaleless and helps them breathe; their eggs have no shell and are usually laid in water. The heart has three chambers.',
				'<b>Reptilia</b> (lizards, snakes, turtles, crocodiles) have dry, scaly skin and lay shelled eggs on land, so they never need water to breed. Most have a three-chambered heart; crocodiles have four.'
			],
			callout: {
				kind: 'warn',
				text: 'Snakes are dry, not slimy, and most are harmless. In India, four species cause most serious bites: the cobra, the krait, Russell’s viper and the saw-scaled viper.'
			},
			changes: ['− fishes', '+ a frog and a snake, compared'],
			metrics: { group: 'Tetrapoda', feature: 'water to land' },
			scene: { entities: landClasses() }
		},
		{
			short: 'Birds and mammals',
			chapter: 'explore',
			title: 'Feathers or hair: the two warm-blooded classes',
			body: [
				'<b>Aves</b>: feathers make a bird. Forelimbs are wings, the beak has no teeth, bones are hollow and light, and air sacs help the lungs. A peacock, a crow and a penguin all qualify.',
				'<b>Mammalia</b>: hair and milk make a mammal. They have outer ears, teeth of several kinds, and most give birth to live young. The bat is a mammal that flies; the platypus is a mammal that lays eggs.'
			],
			changes: ['− frog and snake', '+ a bird and a bat, compared'],
			metrics: { group: 'Tetrapoda', feature: 'warm-blooded' },
			scene: { entities: warmClasses() }
		},
		{
			short: 'Four chambers',
			chapter: 'insight',
			title: 'Why warm-blooded animals need a four-chambered heart',
			body: [
				'A two-chambered fish heart sends blood once round: heart, gills, body. With three chambers, oxygen-rich and oxygen-poor blood partly mix in the single ventricle.',
				'Four chambers keep the two fully apart, so the body gets the richest blood at high pressure. That supports the fast metabolism that keeps birds and mammals warm, and it evolved separately in each line.'
			],
			changes: ['− bird and bat', '+ heart chambers across the classes'],
			metrics: { group: 'Vertebrata', feature: '2, 3 or 4 chambers' },
			scene: { entities: hearts() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Chordates:</b> notochord, dorsal hollow nerve cord, pharyngeal gill slits, post-anal tail, at least in the embryo or larva; heart on the belly side.</li><li><b>Urochordata:</b> notochord in the larval tail; <b>Cephalochordata:</b> head to tail, for life; <b>Vertebrata:</b> replaced by a backbone.</li><li>Vertebrates: jawless <b>Cyclostomata</b>; fishes (<b>Chondrichthyes</b>, <b>Osteichthyes</b>); tetrapods (<b>Amphibia</b>, <b>Reptilia</b>, <b>Aves</b>, <b>Mammalia</b>).</li><li>Birds and mammals: four-chambered heart, warm-blooded.</li></ul>',
				'Exam words: notochord, dorsal hollow nerve cord, post-anal tail, Agnatha, Gnathostomata, operculum, placoid scales, air bladder, poikilothermous, homoiothermous. Your tailbone is a fossil you carry.'
			],
			callout: {
				kind: 'next',
				text: 'Next: your skin, the lining of your gut and your blood are all “tissues”. What makes something a tissue?'
			},
			changes: ['− heart chart', '+ the seven vertebrate classes in one table'],
			metrics: { group: '7 classes', feature: 'chordate signature' },
			scene: { entities: classTable() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which chordate feature is easiest to find in an adult human?',
			choices: [
				{ text: 'Open gill slits in the neck' },
				{ text: 'A notochord running the length of the back' },
				{ text: 'The dorsal hollow nerve cord, now the brain and spinal cord', correct: true },
				{ text: 'A tail beyond the anus' }
			],
			explain:
				'The nerve cord persists as the central nervous system; the notochord leaves only disc centres, and the tail only the coccyx.'
		},
		{
			kind: 'choice',
			question: 'An adult sea squirt has no notochord. Why is it still a chordate?',
			choices: [
				{ text: 'Because it lives in the sea' },
				{ text: 'Because its swimming larva has a notochord', correct: true },
				{ text: 'Because it has a backbone' }
			],
			explain:
				'A chordate needs the four features at some stage of life; in urochordates the notochord is in the larval tail.'
		},
		{
			kind: 'choice',
			question: 'Why does a dogfish shark sink if it stops swimming, while a rohu can hang still?',
			choices: [
				{ text: 'The shark’s bones are heavier' },
				{ text: 'The shark has no swim bladder; the rohu has one', correct: true },
				{ text: 'The rohu has lungs full of air' },
				{ text: 'The shark’s gill cover lets in water' }
			],
			explain:
				'Bony fish adjust their depth with an air-filled swim bladder; cartilaginous fish lack one and must keep moving.'
		},
		{
			kind: 'choice',
			question: 'A bat flies and a penguin cannot. Which statement is correct?',
			choices: [
				{ text: 'The bat is a mammal: it has hair and feeds its young on milk', correct: true },
				{ text: 'The bat is a bird because it has wings' },
				{ text: 'The penguin is a mammal because it cannot fly' },
				{ text: 'Both are reptiles' }
			],
			explain:
				'Class is set by hair and milk (mammals) or feathers (birds), not by whether the animal flies.'
		}
	]
};

export default lesson;
