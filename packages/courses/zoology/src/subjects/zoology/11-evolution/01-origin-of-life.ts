import type { Entity } from '@dfs/engine';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 11, origin-of-life.
 * Jars, the swan-neck flask, Miller's apparatus and the timelines are built
 * from polygons, circles and segments (the kit has no glassware for biology).
 * Facts: Redi's covered jars (1668); Pasteur's swan-neck flasks (about
 * 1859–1862); Oparin (1924) and Haldane (1929); Miller (1953, with Urey):
 * methane, ammonia, hydrogen and water vapour with sparks gave amino acids;
 * Johnson et al. (Science 2008) re-analysed Miller's saved samples and found
 * more than 20 amino acids. Earth about 4.54 billion years old; stromatolites
 * of the Pilbara, Western Australia, about 3.48 billion years; older traces
 * (Greenland about 3.7, zircon carbon about 4.1) are debated. NCERT: life
 * appeared "almost four billion years back". Ribozymes: Cech and Altman
 * (Nobel 1989); the peptide bond in ribosomes is made by ribosomal RNA.
 * Murchison meteorite (Australia, 1969) contains amino acids.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

/** A small fly: body and two wings. */
function fly(p: string, x: number, y: number): Entities {
	return {
		[`${p}w1`]: polygon(ell(x - 4, y - 6, 6, 4), { tone: 'muted', fill: 0.2, width: 1 }),
		[`${p}w2`]: polygon(ell(x + 4, y - 6, 6, 4), { tone: 'muted', fill: 0.2, width: 1 }),
		[`${p}b`]: polygon(ell(x, y, 8, 4), { tone: 'ink', fill: 0.8, width: 1 })
	};
}

/** A glass jar with meat; (x, y) is its centre. 160 wide, 180 tall. */
function jar(p: string, x: number, y: number, cover: boolean, maggots: boolean): Entities {
	const out: Entities = {
		[`${p}glass`]: polygon([x - 80, y - 90, x - 80, y + 90, x + 80, y + 90, x + 80, y - 90], {
			open: true,
			tone: 'blue',
			width: 3
		}),
		[`${p}meat`]: polygon(ell(x, y + 66, 55, 18), { tone: 'error', fill: 0.45, width: 2 })
	};
	if (cover)
		out[`${p}cover`] = segment(x - 88, y - 90, x + 88, y - 90, {
			tone: 'muted',
			width: 4,
			dashed: true
		});
	if (maggots)
		[-30, -10, 12, 32].forEach((dx, i) => {
			out[`${p}m${i}`] = polygon(ell(x + dx, y + 60 + (i % 2) * 6, 7, 3, 12), {
				tone: 'given',
				fill: 0.9,
				width: 1
			});
		});
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...jar('j', 220, 250, false, true),
		...fly('f1', 180, 120),
		...fly('f2', 250, 100),
		...fly('f3', 290, 140),
		q: text(220, 50, '?', { size: 40, tone: 'unknown' }),
		h: text(560, 120, 'Old beliefs', { size: 20 }),
		a: text(560, 170, 'rotting meat → maggots', { size: 17, bold: false }),
		b: text(560, 210, 'river mud → frogs', { size: 17, bold: false }),
		c: text(560, 250, 'old rags and grain → mice', { size: 17, bold: false }),
		d: text(560, 320, 'Can life come from', { size: 18, tone: 'unknown' }),
		e: text(560, 348, 'non-living matter?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: Redi's jars ─────────────────────────────────────────────────────
function redi(): Entities {
	return {
		...jar('j', 220, 250, false, true),
		...fly('f1', 180, 120),
		...fly('f2', 250, 100),
		...fly('f3', 290, 140),
		...jar('k', 580, 250, true, false),
		...fly('g1', 550, 150),
		...fly('g2', 610, 150),
		t: text(400, 40, 'Francesco Redi, Italy, 1668', { size: 19 }),
		l1: text(220, 375, 'open jar: maggots', { size: 17 }),
		l2: text(580, 375, 'gauze on top: no maggots', { size: 17 }),
		l3: text(580, 405, 'in the meat', { size: 17 }),
		n: text(580, 112, 'flies lay eggs on the gauze', { size: 15, bold: false, tone: 'muted' })
	};
}

// ── Steps 3–4: Pasteur's swan-neck flask ────────────────────────────────────
const NECK = [
	230, 232, 230, 170, 250, 130, 300, 125, 335, 160, 350, 205, 385, 210, 420, 170, 440, 110
];
const BROKEN = [
	230, 232, 230, 170, 250, 130, 250, 130, 250, 130, 250, 130, 250, 130, 250, 130, 250, 130
];

function broth(cloudy: boolean): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 16; i++) {
		const a = (i / 16) * Math.PI;
		pts.push(R(230 + 78 * Math.cos(a)), R(300 + 78 * Math.sin(a)));
	}
	const out: Entities = {
		bulb: circle(230, 300, 80, { tone: 'blue' }),
		broth: polygon(pts, { tone: cloudy ? 'muted' : 'given', fill: cloudy ? 0.7 : 0.25, width: 0 })
	};
	return out;
}

function flask(broken: boolean): Entities {
	const dust = broken
		? [
				[225, 330],
				[245, 345],
				[210, 350],
				[255, 320]
			]
		: [
				[343, 200],
				[352, 207],
				[360, 204],
				[370, 210]
			];
	const out: Entities = {
		...broth(broken),
		neck: polygon(broken ? BROKEN : NECK, { open: true, tone: 'blue', width: 10 })
	};
	dust.forEach(([x, y], i) => {
		out[`d${i}`] = circle(x!, y!, 4, { tone: 'accent', filled: true });
	});
	if (broken) {
		out.air = segment(250, 50, 250, 110, { arrow: 'end', tone: 'muted', width: 2 });
		out.airL = text(250, 36, 'dust falls straight in', { size: 15, bold: false });
		out.r1 = text(600, 150, 'Neck broken off', { size: 19 });
		out.r2 = text(600, 200, 'dust and microbes drop', { size: 16, bold: false });
		out.r3 = text(600, 226, 'into the broth', { size: 16, bold: false });
		out.r4 = text(600, 290, 'cloudy with microbes', { size: 17, tone: 'accent' });
		out.r5 = text(600, 318, 'within days', { size: 17, tone: 'accent' });
	} else {
		out.air = segment(470, 60, 445, 100, { arrow: 'end', tone: 'muted', width: 2 });
		out.airL = text(520, 46, 'air gets in', { size: 15, bold: false });
		out.dl = segment(372, 222, 420, 280, { tone: 'muted', width: 1.5 });
		out.dt = text(430, 296, 'dust and microbes stick', { size: 15, bold: false, anchor: 'start' });
		out.dt2 = text(430, 318, 'in the low bend', { size: 15, bold: false, anchor: 'start' });
		out.r1 = text(600, 150, 'Boiled broth, neck intact', { size: 19 });
		out.r4 = text(600, 380, 'stays clear for months', { size: 17, tone: 'result' });
	}
	return out;
}

// ── Step 5: Earth's timeline ────────────────────────────────────────────────
const X = (ga: number) => R(80 + ((4.6 - ga) / 4.6) * 640);

function deepTime(): Entities {
	const out: Entities = {
		axis: segment(70, 260, 730, 260, { arrow: 'end', width: 3 }),
		unit: text(400, 400, 'billions of years ago', { size: 16, bold: false })
	};
	[4, 3, 2, 1, 0].forEach((g) => {
		out[`tk${g}`] = segment(X(g), 252, X(g), 268, { width: 2 });
		out[`tl${g}`] = text(X(g), 288, String(g), { size: 16, bold: false });
	});
	const marks: [string, number, string, number][] = [
		['earth', 4.54, 'Earth forms, 4.5', 110],
		['life', 3.5, 'oldest sure fossils, 3.5', 170],
		['o2', 2.4, 'oxygen builds up, 2.4', 110],
		['anim', 0.57, 'first animals, 0.57', 170]
	];
	marks.forEach(([id, g, name, y]) => {
		out[`${id}p`] = segment(X(g), y + 14, X(g), 252, { tone: 'accent', width: 2 });
		out[`${id}n`] = text(Math.max(X(g), 110), y, name, { size: 16, tone: 'accent' });
	});
	// stromatolite icon under the "life" mark
	out.st = polygon(
		[
			X(3.5) - 34,
			345,
			X(3.5) - 26,
			325,
			X(3.5) - 8,
			318,
			X(3.5) + 10,
			322,
			X(3.5) + 28,
			330,
			X(3.5) + 34,
			345
		],
		{
			tone: 'result',
			fill: 0.3,
			width: 2
		}
	);
	out.stl = text(X(3.5) + 120, 336, 'stromatolites', { size: 15, bold: false, tone: 'result' });
	return out;
}

// ── Step 6: Oparin–Haldane chain ────────────────────────────────────────────
function box(
	p: string,
	x: number,
	y: number,
	w: number,
	lines: string[],
	tone: 'ink' | 'given' | 'result' | 'unknown' | 'blue' | 'accent' | 'teal' = 'ink'
): Entities {
	const h = 26 + lines.length * 24;
	const out: Entities = {
		[`${p}r`]: rect(x - w / 2, y - h / 2, w, h, { tone, fill: 0.12, width: 2 })
	};
	lines.forEach((l, i) => {
		out[`${p}t${i}`] = text(x, R(y - h / 2 + 25 + i * 24), l, { size: 16, bold: i === 0 });
	});
	return out;
}

function soup(): Entities {
	return {
		...box('a', 140, 110, 220, ['simple gases', 'CH₄, NH₃, H₂, H₂O'], 'blue'),
		...box('b', 400, 110, 220, ['small molecules', 'amino acids, sugars,', 'bases'], 'given'),
		...box('c', 660, 110, 220, ['long chains', 'proteins,', 'nucleic acids'], 'unknown'),
		...box('d', 400, 330, 220, ['droplets with', 'a membrane'], 'teal'),
		...box('e', 660, 330, 220, ['first cells'], 'result'),
		a1: segment(252, 110, 286, 110, { arrow: 'end', width: 2 }),
		a2: segment(512, 110, 546, 110, { arrow: 'end', width: 2 }),
		a3: segment(600, 165, 470, 280, { arrow: 'end', width: 2 }),
		a4: segment(512, 330, 546, 330, { arrow: 'end', width: 2 }),
		en: text(140, 200, 'energy:', { size: 16, tone: 'accent' }),
		en2: text(140, 224, 'lightning, UV light,', { size: 15, bold: false, tone: 'accent' }),
		en3: text(140, 246, 'volcanic heat', { size: 15, bold: false, tone: 'accent' }),
		no: text(140, 320, 'no free oxygen', { size: 16 }),
		no2: text(140, 344, 'to break them down', { size: 15, bold: false })
	};
}

// ── Step 7: Miller's apparatus ──────────────────────────────────────────────
function miller(): Entities {
	return {
		flask: circle(160, 320, 50, { tone: 'blue' }),
		water: polygon([116, 330, 204, 330, 196, 350, 175, 366, 145, 366, 124, 350], {
			tone: 'blue',
			fill: 0.35,
			width: 0
		}),
		flame: polygon([145, 400, 160, 376, 175, 400], { tone: 'accent', fill: 0.6, width: 1.5 }),
		wl: text(160, 420, 'boiling water: “ocean”', { size: 15, bold: false }),
		up: polygon([160, 270, 160, 130, 330, 130], { open: true, tone: 'blue', width: 6 }),
		sphere: circle(400, 140, 70, { tone: 'blue' }),
		e1: segment(345, 140, 380, 140, { width: 4 }),
		e2: segment(420, 140, 455, 140, { width: 4 }),
		spark: polygon([382, 140, 390, 128, 398, 150, 406, 128, 412, 150, 418, 140], {
			open: true,
			tone: 'given',
			width: 2.5
		}),
		gl: text(400, 44, 'CH₄, NH₃, H₂, water vapour', { size: 16 }),
		sl: text(560, 120, 'sparks: “lightning”', { size: 15, bold: false, anchor: 'start' }),
		down: polygon([465, 160, 560, 230, 560, 330], { open: true, tone: 'blue', width: 6 }),
		jacket: rect(545, 235, 30, 80, { tone: 'teal', fill: 0.2, width: 2 }),
		jl: text(590, 270, 'cooled: vapour', { size: 15, bold: false, anchor: 'start' }),
		jl2: text(590, 292, 'condenses', { size: 15, bold: false, anchor: 'start' }),
		trap: polygon([560, 330, 560, 380, 480, 380, 480, 340, 204, 340], {
			open: true,
			tone: 'blue',
			width: 6
		}),
		goo: rect(484, 360, 72, 16, { tone: 'accent', fill: 0.6, width: 0 }),
		gol: text(640, 380, 'brown liquid:', { size: 16, tone: 'accent' }),
		gol2: text(640, 404, 'amino acids', { size: 16, tone: 'accent' })
	};
}

// ── Step 8: RNA world ───────────────────────────────────────────────────────
function rnaWorld(): Entities {
	return {
		...box('dn', 170, 120, 200, ['DNA', 'stores the recipe'], 'unknown'),
		...box('pr', 630, 120, 200, ['proteins', 'do the work'], 'accent'),
		...box('rn', 400, 320, 250, ['RNA', 'stores a recipe', 'and can do work'], 'result'),
		x1: segment(275, 110, 525, 110, { arrow: 'end', width: 2 }),
		x2: segment(525, 135, 275, 135, { arrow: 'end', width: 2 }),
		xl: text(400, 84, 'each needs the other', { size: 16, tone: 'muted' }),
		q: text(400, 180, '?', { size: 34, tone: 'unknown' }),
		r1: segment(260, 160, 310, 255, { tone: 'result', width: 2, dashed: true }),
		r2: segment(540, 160, 490, 255, { tone: 'result', width: 2, dashed: true }),
		h: text(400, 420, 'a hypothesis: the RNA world', { size: 17, tone: 'result' })
	};
}

// ── Step 9: recap timeline of ideas ─────────────────────────────────────────
function recapScene(): Entities {
	const rows: [string, string, string][] = [
		['1668', 'Redi', 'covered meat: no maggots'],
		['≈ 1860', 'Pasteur', 'swan-neck flask stays sterile'],
		['1920s', 'Oparin, Haldane', 'gases + energy → molecules'],
		['1953', 'Miller, Urey', 'sparks make amino acids'],
		['1980s', 'RNA world', 'RNA as recipe and worker']
	];
	const out: Entities = { line: segment(120, 60, 120, 400, { width: 3, tone: 'muted' }) };
	rows.forEach(([y, who, what], i) => {
		const yy = 75 + i * 78;
		out[`d${i}`] = circle(120, yy, 8, { tone: 'accent', filled: true });
		out[`y${i}`] = text(100, yy, y, { size: 16, anchor: 'end' });
		out[`w${i}`] = text(145, yy - 12, who, { size: 17, anchor: 'start' });
		out[`x${i}`] = text(145, yy + 14, what, { size: 16, anchor: 'start', bold: false });
	});
	out.k = text(600, 200, 'Life from life, today.', { size: 18, tone: 'result' });
	out.k2 = text(600, 240, 'The first life: still', { size: 18, tone: 'unknown' });
	out.k3 = text(600, 266, 'an open question.', { size: 18, tone: 'unknown' });
	return out;
}

const lesson: LessonInput = {
	id: 'origin-of-life',
	title: 'How did life begin?',
	summary:
		'People once thought maggots grew from rotting meat. Pasteur showed that life comes from life, which leaves a harder question: where did the first life come from?',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['sorting-animals'],
	metrics: [
		{ key: 'earth', label: 'Age of Earth' },
		{ key: 'life', label: 'Oldest sure fossils' }
	],
	goals: [
		{ text: 'Explain how Redi and Pasteur disproved spontaneous generation', step: 4 },
		{ text: 'Give the age of the Earth and of the oldest signs of life', step: 5 },
		{ text: 'Describe the Oparin–Haldane idea and the Miller–Urey experiment', step: 7 },
		{ text: 'State the RNA-world hypothesis and why it is attractive', step: 8 }
	],
	steps: [
		{
			short: 'Life from mud?',
			chapter: 'problem',
			title: 'Could a living thing come from non-living matter?',
			body: [
				'Leave meat out in summer and within days it crawls with maggots. For about two thousand years, from Aristotle onwards, many people concluded that the meat itself turned into worms, and that frogs grew out of river mud.',
				'The idea has a name: <b>spontaneous generation</b>, life arising on its own from non-living matter. <b>Was it right?</b>'
			],
			changes: ['+ a jar of rotting meat with maggots and flies', '+ three old beliefs'],
			metrics: { earth: '?', life: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Redi’s jars',
			chapter: 'prove',
			title: 'Cover the jar and the maggots never come',
			body: [
				'In 1668 the Italian doctor Francesco Redi put meat in jars. Some he left open; others he covered with fine gauze, which lets air in but keeps flies out.',
				'Maggots appeared only in the open jars. Flies landed on the gauze and laid eggs there instead. <b>Maggots hatch from fly eggs</b>; the meat is only their food.'
			],
			changes: ['+ a second jar, covered with gauze', '+ flies stopped at the gauze'],
			metrics: { earth: '?', life: '?' },
			scene: { entities: redi() }
		},
		{
			short: 'Pasteur’s flask',
			chapter: 'prove',
			title: 'What about microbes? Pasteur’s swan-neck flask',
			body: [
				'Microscopes later showed tiny microbes appearing in broth, and the old idea came back for them. Around 1860 the French chemist Louis Pasteur boiled broth in a flask whose neck he had drawn out into an S-bend, like a swan’s neck.',
				'Air could still reach the broth, but dust and the microbes riding on it settled in the low bend. The boiled broth <b>stayed clear for months</b>.'
			],
			changes: [
				'− the jars',
				'+ a boiled flask with an S-shaped neck',
				'+ dust caught in the bend'
			],
			metrics: { earth: '?', life: '?' },
			scene: { entities: flask(false) }
		},
		{
			short: 'Neck broken',
			chapter: 'prove',
			title: 'Break the neck, and the broth spoils',
			body: [
				'Then Pasteur broke off the neck. Dust fell straight in, and within days the broth was cloudy with microbes.',
				'So the microbes came from other microbes carried on dust, not from the broth. Life comes from life: this is called <b>biogenesis</b>. In today’s world, living things do not arise from non-living matter.'
			],
			callout: {
				kind: 'insight',
				text: 'This leaves a deeper puzzle. If life only comes from life, where did the very first living thing come from? The rest of this lesson is about that question.'
			},
			changes: ['~ the neck is broken off', '~ dust falls in; the broth turns cloudy'],
			metrics: { earth: '?', life: '?' },
			scene: { entities: flask(true) }
		},
		{
			short: 'Deep time',
			chapter: 'explore',
			title: 'The Earth is old, and life is nearly as old',
			body: [
				'Dating of meteorites and the oldest minerals puts the Earth’s age at about <b>4.5 billion years</b>. The oldest widely accepted signs of life are about <b>3.5 billion years</b> old: stromatolites, layered mounds built by mats of microbes, found in Western Australia.',
				'Some older traces, up to about 4 billion years, are still debated. NCERT says life appeared almost 4 billion years ago. Either way, for most of that time life was single-celled; animals came only in the last 600 million years or so.'
			],
			changes: [
				'− the flask',
				'+ a timeline of the Earth in billions of years',
				'+ four marks on it'
			],
			metrics: { earth: '≈ 4.5 billion yr', life: '≈ 3.5 billion yr' },
			scene: { entities: deepTime() }
		},
		{
			short: 'Oparin–Haldane',
			chapter: 'derive',
			title: 'A recipe: gases plus energy',
			body: [
				'In the 1920s Alexander Oparin in Russia and J. B. S. Haldane in Britain each suggested a recipe. The young Earth had <b>no free oxygen</b>, which today breaks down delicate molecules. Its air may have held methane, ammonia, hydrogen and water vapour.',
				'Lightning, ultraviolet light and volcanic heat could join these into small <b>organic molecules</b> (carbon-based ones, such as amino acids and sugars). These collected in the seas as a thin “soup”, joined into longer chains, and some were wrapped in membranes. Haldane later moved to India and worked there until his death.'
			],
			changes: [
				'− the timeline',
				'+ five boxes: gases → small molecules → chains → droplets → cells'
			],
			metrics: { earth: '≈ 4.5 billion yr', life: '≈ 3.5 billion yr' },
			scene: { entities: soup() }
		},
		{
			short: 'Miller–Urey',
			chapter: 'prove',
			title: 'Testing the recipe in a flask, 1953',
			body: [
				'In 1953 Stanley Miller, a student of Harold Urey in Chicago, sealed methane, ammonia, hydrogen and water vapour in glassware. Water boiled in one flask, sparks flashed in another as “lightning”, and a cooler turned the vapour back to liquid.',
				'After about a week the water was brown, and it held <b>amino acids</b>, the building blocks of proteins. In 2008 scientists re-tested Miller’s saved samples with modern tools and found more than 20 different amino acids.'
			],
			callout: {
				kind: 'warn',
				text: 'Miller made building blocks, not life. Today most geologists think the early air held more carbon dioxide and nitrogen than Miller used, which gives fewer products. Volcanic vents on the sea floor and meteorites (amino acids were found in the Murchison meteorite of 1969) are other possible sources.'
			},
			changes: ['− the boxes', '+ Miller’s apparatus: boiling water, spark flask, cooler, trap'],
			metrics: { earth: '≈ 4.5 billion yr', life: '≈ 3.5 billion yr' },
			scene: { entities: miller() }
		},
		{
			short: 'RNA world',
			chapter: 'insight',
			title: 'Which came first, the recipe or the worker?',
			body: [
				'In cells today, <b>DNA</b> stores the instructions and <b>proteins</b> (enzymes) do the work, including copying DNA. But proteins are built from DNA’s instructions. Each needs the other, so how could either come first?',
				'<b>RNA</b>, DNA’s chemical cousin, can do both: it carries genetic information, and some RNA molecules speed up reactions, like enzymes. In every ribosome, the step that links amino acids is done by RNA. So life may have started in an <b>RNA world</b>. This is a hypothesis, supported by such clues but not proven.'
			],
			callout: {
				kind: 'concept',
				text: 'DNA, RNA and proteins are taught in full in Botany. Some people suggest life or its building blocks came from space (panspermia); that would move the question to another place, not answer it.'
			},
			changes: [
				'− the apparatus',
				'+ DNA and proteins, each needing the other',
				'+ RNA, which can do both'
			],
			metrics: { earth: '≈ 4.5 billion yr', life: '≈ 3.5 billion yr' },
			scene: { entities: rnaWorld() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Spontaneous generation</b> (life from non-living matter) was disproved for everyday life by Redi’s covered jars (1668) and Pasteur’s swan-neck flasks (about 1860): life comes from life (<b>biogenesis</b>).</li><li>The Earth is about <b>4.5 billion years</b> old; the oldest widely accepted signs of life are about <b>3.5 billion years</b> old.</li><li><b>Oparin and Haldane</b>: simple gases plus energy, with no free oxygen, could make organic molecules.</li><li><b>Miller and Urey</b> (1953) made amino acids from gases and sparks.</li><li>The <b>RNA world</b> is a hypothesis: RNA may once have been both recipe and worker.</li></ul>',
				'How life began is still an open research question; when you read a headline about it, ask which step of the recipe the new finding explains.'
			],
			callout: {
				kind: 'next',
				text: 'Next: once life existed, how did it change into millions of kinds? Darwin, Wallace and the peppered moth.'
			},
			changes: ['− RNA world', '+ a timeline of the ideas'],
			metrics: { earth: '≈ 4.5 billion yr', life: '≈ 3.5 billion yr' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Pasteur’s swan-neck flask let air in, yet the boiled broth stayed clear. Why?',
			choices: [
				{ text: 'Boiling had removed all the oxygen from the air in the flask' },
				{
					text: 'Dust carrying microbes settled in the bend and never reached the broth',
					correct: true
				},
				{ text: 'The glass of the neck killed microbes' },
				{ text: 'Broth cannot support life once it has been boiled' }
			],
			explain:
				'Air reached the broth but microbe-carrying dust was trapped in the bend; when the neck was broken, the broth spoiled.'
		},
		{
			kind: 'choice',
			question: 'What did the Miller–Urey experiment show?',
			choices: [
				{ text: 'That living cells can form in a flask in a week' },
				{ text: 'That the early Earth’s air was rich in oxygen' },
				{ text: 'That life arrived on Earth from space' },
				{ text: 'That amino acids can form from simple gases with an energy source', correct: true }
			],
			explain:
				'Sparks through methane, ammonia, hydrogen and water vapour made amino acids, building blocks of life, but not life itself.'
		},
		{
			kind: 'number',
			question:
				'The Earth is about 4.5 billion years old and the oldest widely accepted signs of life are about 3.5 billion years old. Roughly how many million years passed in between?',
			answer: 1000,
			tolerance: 100,
			unit: 'million years',
			explain: '4.5 − 3.5 = 1 billion years, which is 1,000 million years.'
		},
		{
			kind: 'choice',
			question: 'Why do many scientists think RNA, rather than DNA or protein, came first?',
			choices: [
				{ text: 'RNA can both carry genetic information and speed up reactions', correct: true },
				{ text: 'RNA is the most common molecule in cells today' },
				{ text: 'RNA is the only molecule that can be made in a Miller–Urey flask' },
				{ text: 'RNA was proven to be the first molecule of life in 1953' }
			],
			explain:
				'Because some RNA acts as an enzyme and RNA also stores information, it could have been recipe and worker at once; this is still a hypothesis.'
		}
	]
};

export default lesson;
