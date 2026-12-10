import type { Entity, Tone } from '@dfs/engine';
import { circle, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 11, history-of-animal-life.
 * The calendar strips, zoomed timeline and extinction bars are built from
 * rects, segments and text.
 * Calendar: Earth's age 4.54 billion years = 365 days, so 1 day ≈ 12.4
 * million years; day = 365 × (1 − age / 4540 Ma). Ages (current consensus):
 * oldest widely accepted fossils ≈ 3.5 Ga (25 Mar); Great Oxidation ≈ 2.4 Ga
 * (22 Jun); Ediacaran animals ≈ 575 Ma (15 Nov); Cambrian begins 538.8 Ma
 * (18 Nov; ICS 2023); Tiktaalik 375 Ma (1 Dec; Ellesmere Island, found 2004);
 * first amniotes ≈ 312 Ma (6 Dec; Hylonomus); end-Permian 252 Ma (11 Dec);
 * first dinosaurs ≈ 230 Ma (13 Dec); first mammals ≈ 200 Ma (15 Dec);
 * Archaeopteryx ≈ 150 Ma (19 Dec); Chicxulub impact 66 Ma (26 Dec);
 * Homo sapiens ≈ 300,000 years (31 Dec, about 11:25 pm); 5,000 years ≈ the
 * last 35 seconds. Big Five losses (% of species, Barnosky et al. 2011):
 * end-Ordovician ≈ 443 Ma 86 %, late Devonian ≈ 372 Ma 75 %, end-Permian
 * 252 Ma 96 %, end-Triassic 201 Ma 80 %, end-Cretaceous 66 Ma 76 %; these
 * are estimates with wide uncertainty. Coelacanth caught off South Africa in
 * 1938 (NCERT). Deccan Traps erupted around the same time as the impact;
 * their share of the blame is debated. Dinosaur eggs at Balasinor (Gujarat);
 * Rajasaurus from the Narmada valley.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/** Day of the year (0–365) for an age in millions of years. */
const dayOf = (ma: number) => 365 * (1 - ma / 4540);

function dateOf(d: number): string {
	let left = Math.min(364.99, d);
	for (let m = 0; m < 12; m++) {
		if (left < MDAYS[m]!) return `${Math.floor(left) + 1} ${MONTHS[m]}`;
		left -= MDAYS[m]!;
	}
	return '31 Dec';
}

/** A full-year strip: 12 boxes from x 40 to 760. */
function year(y: number, h: number): Entities {
	const out: Entities = {};
	let d = 0;
	MONTHS.forEach((m, i) => {
		const x = R(40 + (d / 365) * 720);
		const w = R((MDAYS[i]! / 365) * 720);
		out[`mo${i}`] = rect(x, y, w, h, {
			tone: i === 11 ? 'accent' : 'muted',
			fill: i === 11 ? 0.15 : 0.06,
			width: 1.2
		});
		out[`ml${i}`] = text(R(x + w / 2), R(y + h / 2), m, { size: 15, bold: false });
		d += MDAYS[i]!;
	});
	return out;
}
const YX = (d: number) => R(40 + (d / 365) * 720);

// ── Zoomed timeline: 15 Nov to 31 Dec ───────────────────────────────────────
interface Ev {
	id: string;
	ma: number;
	name: string;
	tone: Tone;
	/** Nudges the label sideways off a neighbour on the same row. */
	dx?: number;
}
const EVENTS: Ev[] = [
	{ id: 'edi', ma: 575, name: 'first animals', tone: 'teal' },
	{ id: 'cam', ma: 538.8, name: 'Cambrian explosion', tone: 'teal' },
	{ id: 'tik', ma: 375, name: 'fish onto land', tone: 'blue' },
	{ id: 'egg', ma: 312, name: 'reptiles: shelled egg', tone: 'given', dx: -10 },
	{ id: 'per', ma: 252, name: 'the Great Dying', tone: 'error' },
	{ id: 'din', ma: 230, name: 'first dinosaurs', tone: 'result' },
	{ id: 'mam', ma: 200, name: 'first mammals', tone: 'accent' },
	{ id: 'bir', ma: 150, name: 'first birds', tone: 'result', dx: 10 },
	{ id: 'ast', ma: 66, name: 'asteroid strikes', tone: 'error' },
	{ id: 'hum', ma: 0.3, name: 'Homo sapiens', tone: 'unknown' }
];
const D0 = 318;
const ZX = (d: number) => R(60 + ((d - D0) / (365 - D0)) * 680);
const ROWS = [245, 205, 345, 385];

function zoom(n: number, hl = -1): Entities {
	const out: Entities = {
		...year(50, 40),
		box: rect(YX(D0), 44, R(760 - YX(D0)), 52, { tone: 'accent', width: 2.5, dashed: true }),
		zt: text(560, 120, 'zoom: 15 Nov – 31 Dec', { size: 15, tone: 'accent' }),
		ax: segment(50, 300, 750, 300, { width: 3 }),
		z0: text(60, 160, '15 Nov', { size: 14, bold: false, anchor: 'start' }),
		z1: text(740, 160, '31 Dec', { size: 14, bold: false, anchor: 'end' })
	};
	['1 Dec', '15 Dec'].forEach((t, i) => {
		const d = i === 0 ? 334 : 348;
		out[`zt${i}`] = segment(ZX(d), 292, ZX(d), 308, { width: 2 });
		out[`zl${i}`] = text(ZX(d), 160, t, { size: 14, bold: false });
	});
	EVENTS.slice(0, n).forEach((e, i) => {
		const d = dayOf(e.ma);
		const x = ZX(d);
		const y = ROWS[i % 4]!;
		const tone: Tone = hl >= 0 && hl !== i ? 'muted' : e.tone;
		out[`${e.id}d`] = circle(x, 300, 7, { tone, filled: true });
		out[`${e.id}p`] = segment(x, y < 300 ? y + 12 : y - 12, x, y < 300 ? 293 : 307, {
			tone,
			width: 1.5
		});
		const lx = Math.max(100, Math.min(700, x + (e.dx ?? 0)));
		const label = e.id === 'hum' ? '$\\textit{Homo sapiens}$' : e.name;
		out[`${e.id}t`] = text(lx, y, `${label}, ${dateOf(d)}`, { size: 14, tone, bold: hl === i });
	});
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...year(160, 70),
		q: text(YX(350), 120, '?', { size: 34, tone: 'unknown' }),
		k1: text(400, 290, 'Earth’s 4.5 billion years squeezed into one year', { size: 18 }),
		k2: text(400, 330, '1 day ≈ 12 million years', { size: 18, tone: 'accent' }),
		k3: text(400, 370, 'When do animals arrive?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: the early year ──────────────────────────────────────────────────
function earlyYear(): Entities {
	const out: Entities = { ...year(160, 70) };
	const m: [string, number, string, string][] = [
		['e', 0, 'Earth forms', '1 Jan'],
		['l', dayOf(3500), 'oldest sure fossils', '25 Mar'],
		['o', dayOf(2400), 'oxygen builds up', '22 Jun'],
		['a', dayOf(575), 'first animals', '15 Nov']
	];
	m.forEach(([id, d, name, date], i) => {
		const x = YX(d);
		const up = i % 2 === 1;
		out[`${id}p`] = segment(x, up ? 110 : 240, x, up ? 160 : 290, { tone: 'accent', width: 2 });
		out[`${id}n`] = text(Math.max(80, Math.min(700, x)), up ? 70 : 310, name, {
			size: 16,
			tone: 'accent'
		});
		out[`${id}t`] = text(Math.max(80, Math.min(700, x)), up ? 94 : 334, date, {
			size: 15,
			bold: false
		});
	});
	out.k = text(400, 400, 'For more than ten “months”, life is microscopic', { size: 17 });
	return out;
}

// ── Step 6: the Big Five ────────────────────────────────────────────────────
function bigFive(): Entities {
	const ex: [string, number, number][] = [
		['443', 86, 0],
		['372', 75, 1],
		['252', 96, 2],
		['201', 80, 3],
		['66', 76, 4]
	];
	const out: Entities = {
		base: segment(80, 360, 720, 360, { width: 2 }),
		h: text(400, 40, 'the Big Five mass extinctions: estimated share of species lost', {
			size: 16
		}),
		u: text(400, 414, 'million years ago', { size: 15, bold: false })
	};
	ex.forEach(([age, pct, i]) => {
		const x = 110 + i * 125;
		const h = R(pct * 2.7);
		out[`b${i}`] = rect(x, 360 - h, 80, h, {
			tone: i === 2 ? 'error' : 'accent',
			fill: 0.5,
			width: 1.5
		});
		out[`p${i}`] = text(x + 40, R(360 - h - 18), `≈ ${pct} %`, { size: 16 });
		out[`a${i}`] = text(x + 40, 384, age, { size: 16 });
	});
	return out;
}

// ── Step 9: the last day ────────────────────────────────────────────────────
function lastDay(): Entities {
	const X = (h: number) => R(60 + (h / 24) * 680);
	const out: Entities = {
		ax: segment(60, 250, 740, 250, { width: 3 }),
		h: text(400, 60, '31 December', { size: 20, tone: 'accent' })
	};
	[0, 6, 12, 18, 24].forEach((h) => {
		out[`t${h}`] = segment(X(h), 242, X(h), 258, { width: 2 });
		out[`l${h}`] = text(X(h), 280, h === 24 ? 'midnight' : `${String(h).padStart(2, '0')}:00`, {
			size: 15,
			bold: false
		});
	});
	const ev: [string, number, string, number, Tone][] = [
		['lca', dayOf(6.5) - 364, 'human and chimp lines split, ≈ 11:30 am', 160, 'given'],
		['hum', dayOf(0.3) - 364, '$\\textit{Homo sapiens}$, ≈ 11:25 pm', 200, 'unknown'],
		['wri', 0.9996, 'all written history: last ≈ 35 seconds', 350, 'error']
	];
	ev.forEach(([id, f, name, y, tone]) => {
		const x = X(f * 24);
		out[`${id}d`] = circle(x, 250, 7, { tone, filled: true });
		out[`${id}p`] = segment(x, y < 250 ? y + 12 : y - 12, x, y < 250 ? 243 : 257, {
			tone,
			width: 1.5
		});
		out[`${id}t`] = text(Math.min(600, x), y, name, { size: 16, tone });
	});
	return out;
}

// ── Step 10: scrub the year (slider) ────────────────────────────────────────
const ALL: [number, string][] = [
	[0, 'Earth forms'],
	[dayOf(3500), 'oldest sure fossils: microbial mats'],
	[dayOf(2400), 'oxygen builds up in the air'],
	...EVENTS.map(
		(e) => [dayOf(e.ma), e.id === 'hum' ? 'Homo sapiens appears' : e.name] as [number, string]
	)
];
const SNAPS = ALL.map(([d]) => Math.min(365, Math.round(d)));

function scrub(day: number) {
	let best = 0;
	SNAPS.forEach((s, i) => {
		if (Math.abs(s - day) < Math.abs(SNAPS[best]! - day)) best = i;
	});
	const [d, name] = ALL[best]!;
	const ma = best === 0 ? 4540 : best === 1 ? 3500 : best === 2 ? 2400 : EVENTS[best - 3]!.ma;
	const age =
		ma >= 1000
			? `${R(ma / 1000)} billion years ago`
			: ma >= 1
				? `${ma} million years ago`
				: '≈ 300,000 years ago';
	const x = YX(d);
	return {
		scene: {
			entities: {
				...year(160, 70),
				mk: segment(x, 140, x, 250, { tone: 'accent', width: 3 }),
				dot: circle(x, 140, 8, { tone: 'accent', filled: true }),
				dt: text(400, 300, dateOf(d), { size: 22, tone: 'accent' }),
				nm: text(400, 340, name, { size: 18 }),
				ag: text(400, 376, age, { size: 16, bold: false })
			}
		},
		metrics: { date: dateOf(d), mya: age }
	};
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return zoom(10);
}

const lesson: LessonInput = {
	id: 'history-of-animal-life',
	title: 'Half a billion years of animals in one year',
	summary:
		'Squeeze the Earth’s 4.5 billion years into one calendar year and animals turn up only in mid-November. Follow them onto land, through five mass extinctions, to the last minutes of the year.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['evidence-for-evolution'],
	metrics: [
		{ key: 'date', label: 'Calendar date' },
		{ key: 'mya', label: 'Real time' }
	],
	goals: [
		{ text: 'Place the Cambrian explosion and the first animals on Earth’s timeline', step: 3 },
		{ text: 'Describe how vertebrates moved onto land', step: 5 },
		{ text: 'Name the Big Five mass extinctions and their effect', step: 6 },
		{ text: 'Explain why birds are living dinosaurs', step: 7 }
	],
	steps: [
		{
			short: 'A year of Earth',
			chapter: 'problem',
			title: 'Squeeze Earth’s history into one year',
			body: [
				'The Earth is about 4.5 billion years old, a number too big to picture. So squeeze it into one calendar year: the Earth forms at midnight on 1 January, and today is the stroke of midnight on 31 December.',
				'Each day of this year stands for about 12 million years. <b>When do the first animals appear?</b>'
			],
			changes: ['+ a calendar strip of twelve months', '+ a “?” over the end of the year'],
			metrics: { date: '?', mya: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'A slow start',
			chapter: 'explore',
			title: 'Ten “months” of microbes',
			body: [
				'The oldest widely accepted fossils, mats of microbes about 3.5 billion years old, fall in late March. Oxygen starts building up in the air around 2.4 billion years ago, in late June, made by photosynthesising bacteria.',
				'For almost the whole year, life is single cells and simple many-celled forms. The oldest widely accepted animal fossils, about 570 million years old, come only in <b>mid-November</b>.'
			],
			changes: ['+ four marks: Earth forms, first fossils, oxygen, first animals'],
			metrics: { date: '15 Nov', mya: '≈ 575 million years ago' },
			scene: { entities: earlyYear() }
		},
		{
			short: 'Cambrian',
			chapter: 'explore',
			title: 'The Cambrian explosion',
			body: [
				'The first animals in the fossil record, the Ediacaran forms, were soft-bodied, many like quilted mats or fronds. Then, from about <b>539 million years ago</b> (18 November), most major animal groups appear in the fossil record within about 20–25 million years: animals with shells, legs, eyes and jaws, hunters and hunted.',
				'This burst is the <b>Cambrian explosion</b>. Rocks such as the Burgess Shale in Canada and Chengjiang in China preserve even soft parts, including some of the earliest animals with a backbone.'
			],
			changes: [
				'~ the year shrinks to the top',
				'+ a zoom on 15 Nov – 31 Dec',
				'+ first animals; the Cambrian explosion'
			],
			metrics: { date: '18 Nov', mya: '≈ 539 million years ago' },
			scene: { entities: zoom(2) }
		},
		{
			short: 'Onto land',
			chapter: 'prove',
			title: 'A fish with a neck and wrists',
			body: [
				'Plants and insects reached land first. Then, about 375 million years ago (1 December), some lobe-finned fish lived in shallow, oxygen-poor waters. In 2004, on Ellesmere Island in the Canadian Arctic, researchers found <i>Tiktaalik</i>: a fish with gills, scales and fins, but also a flat head, a neck and fin bones like a wrist.',
				'It was found by searching rocks of the age predicted for a fish-to-land animal step. A living lobe-finned fish, the coelacanth, thought extinct, was caught off South Africa in 1938.'
			],
			changes: ['+ fish onto land, 1 Dec'],
			metrics: { date: '1 Dec', mya: '≈ 375 million years ago' },
			scene: { entities: zoom(3, 2) }
		},
		{
			short: 'Shelled egg',
			chapter: 'explore',
			title: 'An egg that carries its own pond',
			body: [
				'Amphibians such as frogs still return to water to lay their eggs. About 312 million years ago (6 December), the first reptiles laid eggs with a shell and inner membranes that hold the embryo in its own fluid: the <b>amniotic egg</b>.',
				'Freed from water for breeding, reptiles and their relatives spread across dry land. Mammals and birds inherited the same membranes; in most mammals they now form inside the mother.'
			],
			changes: ['+ reptiles and the shelled egg, 6 Dec'],
			metrics: { date: '6 Dec', mya: '≈ 312 million years ago' },
			scene: { entities: zoom(4, 3) }
		},
		{
			short: 'Mass extinctions',
			chapter: 'explore',
			title: 'Five times, most species vanished',
			body: [
				'Five times, a large share of all species died out in a geologically short time: the <b>Big Five mass extinctions</b>, at the end of the Ordovician (about 443 million years ago), in the late Devonian (372), at the end of the Permian (252), the end of the Triassic (201) and the end of the Cretaceous (66). The worst, about 252 million years ago (11 December), killed an estimated 90 % or more of species, most of them in the sea. It is called the Great Dying, and massive volcanic eruptions in Siberia are the leading suspect.',
				'Each extinction cleared space, and survivors radiated into new forms. The numbers are estimates with wide uncertainty.'
			],
			changes: ['− the timeline', '+ bars: share of species lost in each of the Big Five'],
			metrics: { date: '11 Dec', mya: '252 million years ago' },
			scene: { entities: bigFive() }
		},
		{
			short: 'Dinosaurs',
			chapter: 'explore',
			title: 'Dinosaurs, the first mammals and birds',
			body: [
				'The first dinosaurs appear about 230 million years ago (13 December). The first mammals, small and probably active at night, follow about 200 million years ago and live in the dinosaurs’ shadow for over 130 million years. India has rich dinosaur sites, such as the egg beds of Balasinor in Gujarat.',
				'<i>Archaeopteryx</i>, about 150 million years old, had feathers and wings but also teeth, clawed fingers and a long bony tail. Birds evolved from small feathered meat-eating dinosaurs, so <b>birds are living dinosaurs</b>.'
			],
			changes: ['− the bars', '+ the Great Dying, dinosaurs, mammals, birds'],
			metrics: { date: '13–19 Dec', mya: '230–150 million years ago' },
			scene: { entities: zoom(8) }
		},
		{
			short: 'The asteroid',
			chapter: 'prove',
			title: '26 December: the sky falls',
			body: [
				'About <b>66 million years ago</b> (26 December), an asteroid roughly 10 km across hit what is now the Yucatán Peninsula in Mexico. Dust and soot blocked sunlight and food chains collapsed. About three-quarters of species died, including all dinosaurs except the birds.',
				'Evidence: a thin layer of clay rich in iridium, an element rare on Earth but common in asteroids, found worldwide at that level, and the buried Chicxulub crater. At about the same time, huge lava flows were pouring out in western India, the Deccan Traps; how much they added is still debated.'
			],
			changes: ['+ the asteroid, 26 Dec'],
			metrics: { date: '26 Dec', mya: '66 million years ago' },
			scene: { entities: zoom(9, 8) }
		},
		{
			short: 'The last day',
			chapter: 'insight',
			title: 'Humans arrive in the last 35 minutes',
			body: [
				'With the dinosaurs gone, mammals spread into new ways of life: whales, bats, horses and primates. On the morning of 31 December, around 11:30 am, the lines leading to humans and to chimpanzees split.',
				'Our species, <i>Homo sapiens</i>, appears at about <b>11:25 pm</b> on 31 December. All of written history, about 5,000 years, fits in the last 35 seconds.'
			],
			changes: ['− the zoom', '+ 31 December, hour by hour'],
			metrics: { date: '31 Dec, 11:25 pm', mya: '≈ 300,000 years ago' },
			scene: { entities: lastDay() }
		},
		{
			short: 'Scrub the year',
			chapter: 'explore',
			title: 'Scrub through the year yourself',
			body: [
				'Drag through the year. The marker jumps from event to event and shows both the calendar date and the real age.',
				'Notice how crowded December is. Animals fill only the last six weeks of Earth’s year.'
			],
			changes: ['− the clock', '+ the year with a marker', '+ a slider: day of the year'],
			metrics: scrub(319).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'd',
						label: 'Day of the year',
						min: 0,
						max: 365,
						step: 1,
						value: 319,
						snaps: SNAPS
					}
				]
			},
			scene: scrub(319).scene,
			live: (v) => scrub(Number(v.d ?? 319))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>On a one-year calendar of Earth, the first animals appear in <b>mid-November</b> (about 570 million years ago).</li><li>The <b>Cambrian explosion</b> (from about 539 million years ago) brought most major animal groups.</li><li>Fish moved onto land about 375 million years ago (<i>Tiktaalik</i>); the <b>amniotic egg</b> freed reptiles from water.</li><li>Five <b>mass extinctions</b>; the worst, 252 million years ago, killed an estimated 90 % or more of species.</li><li>An asteroid 66 million years ago ended the non-bird dinosaurs; <b>birds are living dinosaurs</b>.</li><li><i>Homo sapiens</i>: the last 35 minutes of the year.</li></ul>',
				'When you see a fossil in a museum, place it on the calendar: it is almost always from the last few weeks.'
			],
			callout: {
				kind: 'next',
				text: 'Next: those last minutes in close-up. Where did humans come from?'
			},
			changes: ['− the slider', '+ the full zoomed timeline as a revision card'],
			metrics: { date: '31 Dec', mya: 'now' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'On a calendar where Earth’s history is one year, roughly when do the first animals appear?',
			choices: [
				{ text: 'In January' },
				{ text: 'In June' },
				{ text: 'In mid-November', correct: true },
				{ text: 'On 31 December' }
			],
			explain:
				'The oldest widely accepted animal fossils are about 570 million years old, which falls in mid-November.'
		},
		{
			kind: 'choice',
			question: 'Why do biologists say birds are dinosaurs?',
			choices: [
				{ text: 'Birds and dinosaurs both lay eggs' },
				{
					text: 'Birds evolved from small feathered meat-eating dinosaurs, so they belong to the dinosaur family tree',
					correct: true
				},
				{ text: 'Some dinosaurs could fly like birds' },
				{ text: 'Birds lived before the dinosaurs' }
			],
			explain:
				'Fossils such as Archaeopteryx and feathered dinosaurs place birds inside the dinosaur group.'
		},
		{
			kind: 'number',
			question:
				'On this calendar one day stands for about 12 million years. About how many days before the end of the year did the asteroid strike, 66 million years ago?',
			answer: 5.5,
			tolerance: 0.6,
			unit: 'days',
			explain: '66 ÷ 12 ≈ 5.5 days, so on about 26 December.'
		},
		{
			kind: 'choice',
			question: 'What allowed reptiles to breed away from water?',
			choices: [
				{ text: 'Lungs' },
				{ text: 'Scales' },
				{ text: 'Four legs' },
				{
					text: 'An egg with a shell and membranes that keep the embryo in its own fluid',
					correct: true
				}
			],
			explain: 'The amniotic egg carries its own watery surroundings, so it can be laid on land.'
		}
	]
};

export default lesson;
