import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 12, `conservation-in-india`.
 * Facts: All India Tiger Estimation mean estimates 1,411 (2006) and 3,682
 * (2022; minimum 3,167), NTCA–WII 2023. Wildlife (Protection) Act 1972;
 * Project Tiger launched 1973 with 9 tiger reserves (Jim Corbett among
 * them); core and buffer zones; Sariska lost all its tigers to poaching by
 * 2004–05 and tigers were moved in from Ranthambore from 2008; Project
 * Elephant 1992. In-situ: national parks, wildlife sanctuaries, biosphere
 * reserves with core, buffer and transition zones (NCERT); sacred groves in
 * the Khasi and Jaintia Hills (Meghalaya), the Aravalli (Rajasthan), the
 * Western Ghats (Karnataka, Maharashtra) and Sarguja, Chanda and Bastar
 * (NCERT: Madhya Pradesh; now partly Chhattisgarh); Bishnoi of Rajasthan,
 * Amrita Devi Bishnoi and 363 people killed at Khejarli in 1731 protecting
 * khejri trees (NCERT). Ex-situ: zoos, botanical gardens, captive
 * breeding, cryopreservation of gametes, seed and gene banks (NCERT);
 * vulture breeding at Pinjore. Kaziranga protected from the early 1900s
 * (reserve forest 1908, national park 1974); the 2022 count found 2,613
 * greater one-horned rhinos there; rhino horn is keratin. Gahirmatha
 * Marine Sanctuary 1997; turtle excluder devices; seasonal fishing bans
 * near nesting beaches. Cheetahs: 8 from Namibia released at Kuno National
 * Park, Madhya Pradesh, on 17 September 2022; 12 from South Africa in
 * February 2023; cubs born in India from 2023; several adults and cubs
 * died. The Asiatic cheetah survives only in Iran.
 * Reserves, groves, corridors and the rhino are drawn from generic shapes.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function oval(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

// Step 1
function tigerGrowth(): Entities {
	const base = 350;
	const k = 230 / 4000;
	return {
		ax: segment(150, base, 550, base, { width: 2 }),
		b1: rect(200, R(base - 1411 * k), 110, R(1411 * k), { tone: 'given', fill: 0.5, width: 1.5 }),
		v1: T(255, R(base - 1411 * k - 18), '1,411', 18),
		y1: T(255, base + 24, '2006', 16),
		b2: rect(390, R(base - 3682 * k), 110, R(3682 * k), { tone: 'accent', fill: 0.5, width: 1.5 }),
		v2: T(445, R(base - 3682 * k - 18), '3,682', 18),
		y2: T(445, base + 24, '2022', 16),
		tg: animal(670, 260, 'tiger', { s: 0.55, facing: 'left' }),
		q: T(670, 160, 'What worked?', 18, { tone: 'unknown' }),
		t: T(350, 55, 'India’s wild tigers (mean estimates)', 18),
		n: T(350, 410, 'Part of the rise is better counting', 15, { bold: false, tone: 'muted' })
	};
}

// Timeline used in steps 2–3
const EVENTS: [number, string][] = [
	[1972, 'Wildlife (Protection) Act'],
	[1973, 'Project Tiger'],
	[1992, 'Project Elephant'],
	[2022, 'cheetahs to Kuno']
];
function timeline(shown: number, hl: number): Entities {
	const xs = [130, 290, 480, 670];
	const out: Entities = { line: segment(60, 330, 740, 330, { width: 3 }) };
	EVENTS.forEach(([y, n], i) => {
		if (i >= shown) return;
		const tone: Tone = i === hl ? 'accent' : 'muted';
		out[`d${i}`] = circle(xs[i]!, 330, 10, { tone, filled: true });
		out[`y${i}`] = T(xs[i]!, 362, String(y), 15);
		out[`n${i}`] = T(xs[i]!, i % 2 ? 395 : 296, n, 15, { tone });
	});
	return out;
}
function law(): Entities {
	return {
		...timeline(1, 0),
		t: T(400, 60, 'The 1972 Act', 19),
		l1: T(400, 120, 'bans hunting of listed wild animals', 17, { bold: false }),
		l2: T(400, 155, 'controls trade in animals and their parts', 17, { bold: false }),
		l3: T(400, 190, 'lets governments create protected areas', 17, { bold: false }),
		l4: T(400, 240, 'Schedules: the most protected species are listed first', 15, { tone: 'muted' })
	};
}

// Step 3: Project Tiger
function reserve(): Entities {
	return {
		...timeline(2, 1),
		buf: polygon(oval(250, 160, 190, 105), { tone: 'given', fill: 0.15, width: 2 }),
		core: polygon(oval(250, 160, 95, 55), { tone: 'result', fill: 0.35, width: 2 }),
		cl: T(250, 160, 'core', 17, { tone: 'result' }),
		bl: T(250, 240, 'buffer', 16, { tone: 'given' }),
		t1: T(590, 110, '1973: 9 tiger reserves', 17),
		t2: T(590, 145, 'core: no people, no grazing', 15, { bold: false }),
		t3: T(590, 175, 'buffer: limited use by locals', 15, { bold: false }),
		t4: T(590, 225, 'Sariska lost all its tigers', 15, { tone: 'error' }),
		t5: T(590, 249, 'to poaching by 2005', 15, { tone: 'error', bold: false })
	};
}

// Step 4: protected-area types
function protectedAreas(): Entities {
	return {
		t: table(
			60,
			90,
			[
				['Type', 'What is allowed', 'Example'],
				['National park', 'no grazing or private use', 'Kaziranga'],
				['Wildlife sanctuary', 'some regulated use', 'Ranganathittu (birds)'],
				['Biosphere reserve', 'core, buffer, transition zones', 'Nilgiri']
			],
			{ colW: [190, 290, 200], rowH: 56, header: true, size: 16 }
		),
		k: T(400, 60, 'In-situ: protect animals where they live', 18),
		k2: T(400, 395, 'India has over 100 national parks and over 500 sanctuaries', 16, {
			tone: 'accent'
		})
	};
}

// Step 5: sacred groves and Bishnoi
function community(): Entities {
	const out: Entities = {
		ring: polygon(oval(210, 230, 150, 120), { tone: 'result', fill: 0.15, width: 2, dashed: true }),
		gl: T(210, 380, 'a sacred grove: left untouched', 16),
		t: T(400, 60, 'Protected by people, not by law', 18),
		b1: T(580, 150, 'Bishnoi, Rajasthan', 17),
		b2: T(580, 185, 'protect blackbuck and khejri trees', 15, { bold: false }),
		b3: T(580, 235, '1731, Khejarli: Amrita Devi', 15, { tone: 'accent' }),
		b4: T(580, 260, 'and 363 people died', 15, { tone: 'accent', bold: false }),
		b5: T(580, 285, 'defending the trees', 15, { tone: 'accent', bold: false })
	};
	[
		[160, 190],
		[240, 170],
		[190, 260],
		[270, 250],
		[120, 250],
		[220, 310]
	].forEach(([x, y], i) => {
		out[`tr${i}`] = circle(x!, y!, 26, { tone: 'result', filled: true });
	});
	return out;
}

// Step 6: ex-situ
function exSitu(): Entities {
	const panels: [string, string, Tone][] = [
		['zoos and', 'captive breeding', 'given'],
		['vulture breeding', 'centre, Pinjore', 'muted'],
		['frozen sperm, eggs', 'and embryos (−196 °C)', 'blue'],
		['seed and', 'gene banks', 'result']
	];
	const out: Entities = { t: T(400, 60, 'Ex-situ: protect them away from the wild', 18) };
	panels.forEach(([a, b, tone], i) => {
		const x = 40 + i * 185;
		out[`p${i}`] = rect(x, 120, 165, 200, { tone, fill: 0.1, width: 1.5 });
		out[`a${i}`] = T(x + 82, 280, a, 15);
		out[`b${i}`] = T(x + 82, 302, b, 14, { bold: false });
	});
	out.i0 = animal(122, 200, 'tiger', { s: 0.4 });
	out.i1 = animal(307, 200, 'bird', { s: 0.4, tone: 'muted' });
	out.i2 = circle(492, 200, 40, { tone: 'blue', filled: true });
	out.i2l = T(492, 200, 'liquid N₂', 14, { tone: 'blue' });
	out.i3 = circle(677, 200, 30, { tone: 'result', filled: true });
	out.k = T(400, 380, 'A back-up, and a source for release into the wild', 16, { tone: 'accent' });
	return out;
}

// Step 7: rhino
function rhino(): Entities {
	return {
		body: polygon(oval(300, 250, 130, 65), { tone: 'muted', fill: 0.4, width: 2 }),
		head: polygon([420, 220, 500, 250, 490, 290, 420, 290], { tone: 'muted', fill: 0.4, width: 2 }),
		horn: polygon([470, 238, 488, 196, 494, 246], { tone: 'accent', fill: 0.6, width: 2 }),
		l1: segment(230, 300, 230, 350, { tone: 'muted', width: 16 }),
		l2: segment(370, 300, 370, 350, { tone: 'muted', width: 16 }),
		hl: T(560, 180, 'one horn: keratin,', 16, { anchor: 'start', tone: 'accent' }),
		hl2: T(560, 204, 'like fingernails', 16, { anchor: 'start', bold: false }),
		ha: segment(555, 190, 494, 210, { tone: 'accent', width: 1.5 }),
		t: T(400, 60, 'Greater one-horned rhino, Kaziranga', 18),
		k: T(300, 395, '2022 count in Kaziranga: 2,613 rhinos', 17, { tone: 'result' })
	};
}

// Step 8: turtles
function turtles(): Entities {
	return {
		sea: rect(400, 90, 360, 260, { tone: 'blue', fill: 0.12, width: 0 }),
		sand: rect(40, 90, 360, 260, { tone: 'given', fill: 0.2, width: 0 }),
		coast: segment(400, 90, 400, 350, { tone: 'given', width: 4 }),
		net: polygon([560, 160, 720, 140, 720, 300, 560, 280], {
			tone: 'muted',
			width: 2,
			dashed: true,
			fill: 0
		}),
		ted: rect(700, 195, 22, 50, { tone: 'result', fill: 0.4, width: 2 }),
		tedl: T(600, 330, 'trawl net with a turtle exit flap', 15),
		ex: arrow(722, 220, 765, 220, 'result', 3),
		nest: polygon(oval(200, 200, 70, 30), { tone: 'accent', fill: 0.3, width: 2 }),
		fence: polygon(oval(200, 200, 110, 60), { tone: 'ink', width: 1.5, dashed: true, fill: 0 }),
		nl: T(200, 300, 'volunteers guard nests', 15),
		t: T(400, 55, 'Saving olive ridleys in Odisha', 18),
		k: T(400, 395, 'Gahirmatha Marine Sanctuary (1997); fishing limits in nesting season', 15, {
			bold: false
		})
	};
}

// Step 9: corridors and conflict
function corridors(): Entities {
	return {
		a: polygon(oval(170, 200, 110, 80), { tone: 'result', fill: 0.3, width: 2 }),
		al: T(170, 200, 'reserve A', 16),
		b: polygon(oval(630, 200, 110, 80), { tone: 'result', fill: 0.3, width: 2 }),
		bl: T(630, 200, 'reserve B', 16),
		cor: polygon([270, 180, 530, 180, 530, 220, 270, 220], {
			tone: 'result',
			fill: 0.15,
			width: 1.5,
			dashed: true
		}),
		corl: T(400, 160, 'forest corridor', 16, { tone: 'result' }),
		farm: rect(270, 270, 260, 90, { tone: 'given', fill: 0.25, width: 1.5 }),
		fl: T(400, 315, 'farms and villages', 16),
		tg: arrow(320, 200, 480, 200, 'accent', 3),
		cf: T(400, 400, 'Young tigers and elephants pass through: conflict with people', 15, {
			tone: 'error'
		})
	};
}

// Step 10: cheetahs at Kuno
function kuno(): Entities {
	return {
		...timeline(4, 3),
		ch: animal(190, 190, 'cat', { s: 0.75, tone: 'given' }),
		cl: T(190, 270, 'cheetah (generic cat outline)', 14, { bold: false, tone: 'muted' }),
		f1: T(560, 90, 'Sept 2022: 8 from Namibia', 16),
		f2: T(560, 120, 'Feb 2023: 12 from South Africa', 16),
		f3: T(560, 150, 'cubs born in India from 2023', 16, { tone: 'result' }),
		f4: T(560, 180, 'several adults and cubs died', 16, { tone: 'error' }),
		f5: T(560, 225, 'Open: space, prey, leopards, fences?', 16, { tone: 'unknown' })
	};
}

function recapScene(): Entities {
	return {
		...timeline(4, -1),
		r1: T(210, 90, 'in-situ', 18, { tone: 'result' }),
		r2: T(210, 125, 'national parks, sanctuaries,', 15, { bold: false }),
		r3: T(210, 150, 'biosphere reserves, sacred groves', 15, { bold: false }),
		r4: T(590, 90, 'ex-situ', 18, { tone: 'blue' }),
		r5: T(590, 125, 'zoos, captive breeding,', 15, { bold: false }),
		r6: T(590, 150, 'cryopreservation, seed banks', 15, { bold: false }),
		r7: T(400, 215, 'tigers 1,411 → 3,682 · Kaziranga rhinos 2,613', 16, { tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'conservation-in-india',
	title: 'Saving tigers, rhinos and turtles',
	summary:
		'India’s tiger estimate rose from 1,411 in 2006 to about 3,682 in 2022. Laws, reserves, communities and captive breeding all played a part; corridors, conflict and the cheetah return are the hard parts.',
	level: 'advanced',
	minutes: 11,
	version: 1,
	requires: ['biodiversity-loss', 'populations'],
	metrics: [],
	goals: [
		{ text: 'Describe India’s key wildlife laws and projects (1972, 1973, 1992)', step: 3 },
		{ text: 'Tell in-situ from ex-situ conservation, with examples', step: 6 },
		{ text: 'Explain why corridors, conflict and reintroductions are hard', step: 10 }
	],
	steps: [
		{
			short: 'More tigers',
			chapter: 'problem',
			title: 'India’s tigers came back. How?',
			body: [
				'In 2006 India’s tiger estimate was about <b>1,411</b>. In 2022 it was about <b>3,682</b>, with at least 3,167 individual tigers photographed. Part of the rise is better counting, but much of it is real.',
				'India now holds most of the world’s wild tigers, in a crowded country of over a billion people. <b>What worked, and what is still hard?</b>'
			],
			changes: ['+ bars: tiger estimates in 2006 and 2022', '+ a tiger and the question'],
			scene: { entities: tigerGrowth() }
		},
		{
			short: 'The law',
			chapter: 'explore',
			title: '1972: hunting becomes a crime',
			body: [
				'Until the mid-20th century, hunting tigers was a sport, and thousands were shot. The <b>Wildlife (Protection) Act, 1972</b> banned the hunting of listed wild animals, controlled trade in their skins and parts, and let governments set up protected areas.',
				'Species are listed in <b>schedules</b>; those in the most protected schedules, like the tiger, carry the heaviest penalties.'
			],
			changes: ['− the bars', '+ a timeline starting at 1972', '+ what the Act does'],
			scene: { entities: law() }
		},
		{
			short: 'Project Tiger',
			chapter: 'explore',
			title: '1973: Project Tiger',
			body: [
				'<b>Project Tiger</b> began in 1973 with 9 tiger reserves, including Corbett. Each reserve has a <b>core</b>, kept free of people and grazing, and a <b>buffer</b> around it where local people may use the forest in limited ways.',
				'Protection must be constant. By 2005, poachers had killed every tiger in Sariska reserve in Rajasthan; tigers were moved there from Ranthambore from 2008. Project Elephant followed in 1992.'
			],
			changes: ['~ the timeline adds 1973', '+ a reserve with its core and buffer'],
			scene: { entities: reserve() }
		},
		{
			short: 'Protected areas',
			chapter: 'technique',
			title: 'In-situ: protection where animals live',
			body: [
				'Protecting a species in its natural home is <b>in-situ</b> conservation (Latin “in place”). It protects the whole web of life the species depends on.',
				'India uses several levels. <b>National parks</b> allow no grazing or private use. <b>Wildlife sanctuaries</b> allow some regulated use. <b>Biosphere reserves</b> have a protected core, a buffer for research and education, and a transition zone where people live and work.'
			],
			changes: ['− the reserve and timeline', '+ table: three kinds of protected area'],
			scene: { entities: protectedAreas() }
		},
		{
			short: 'Communities',
			chapter: 'insight',
			title: 'Sacred groves and the Bishnoi',
			body: [
				'Long before any law, communities protected patches of forest as <b>sacred groves</b>, where no tree may be cut: in the Khasi and Jaintia Hills of Meghalaya, the Aravalli in Rajasthan, the Western Ghats, and the Sarguja, Chanda and Bastar areas of central India. Some hold the last of a region’s rare plants and animals.',
				'The <b>Bishnoi</b> of Rajasthan protect blackbuck, chinkara and khejri trees. In 1731, at Khejarli, Amrita Devi Bishnoi and 363 others were killed trying to stop the king’s men from felling khejri trees.'
			],
			changes: ['− the table', '+ a sacred grove and the Bishnoi story'],
			scene: { entities: community() }
		},
		{
			short: 'Ex-situ',
			chapter: 'explore',
			title: 'Ex-situ: a back-up outside the wild',
			body: [
				'When a species is close to the edge, some individuals can be kept and bred away from the wild: <b>ex-situ</b> conservation. Zoos and breeding centres raise animals for release, like the vultures bred at Pinjore in Haryana.',
				'Sperm, eggs and embryos can be stored for long periods at about −196 °C in liquid nitrogen (<b>cryopreservation</b>), and seed and gene banks store plant varieties. These are a back-up, not a replacement for wild habitat.'
			],
			changes: ['− the grove', '+ four panels: zoo, breeding centre, frozen cells, seed bank'],
			scene: { entities: exSitu() }
		},
		{
			short: 'Kaziranga',
			chapter: 'prove',
			title: 'The one-horned rhino of Kaziranga',
			body: [
				'By the early 1900s, hunting and the clearing of grassland had left only a small number of greater one-horned rhinos in Assam. Kaziranga was set aside to protect them from the early 1900s and became a national park in 1974.',
				'With guards, patrols and strict anti-poaching laws, numbers recovered: the 2022 count found <b>2,613 rhinos</b> in Kaziranga. Poaching for the horn remains the threat, though the horn is <b>keratin</b>, the same protein as your fingernails, with no proven medical value.'
			],
			changes: ['− the panels', '+ a rhino with its horn labelled', '+ the 2022 count'],
			scene: { entities: rhino() }
		},
		{
			short: 'Turtles',
			chapter: 'explore',
			title: 'Olive ridleys: protecting the sea too',
			body: [
				'Many olive ridleys drown in trawl nets off Odisha. Fitting trawl nets with <b>turtle excluder devices</b>, a grid with a flap that lets turtles escape, keeps most of the catch while letting turtles out.',
				'The <b>Gahirmatha Marine Sanctuary</b> (1997) and seasonal fishing limits protect the waters off the nesting beaches, and local volunteers guard nests at Rushikulya and help hatchlings reach the sea.'
			],
			changes: [
				'− the rhino',
				'+ a nesting beach with guarded nests',
				'+ a trawl net with a turtle exit'
			],
			scene: { entities: turtles() }
		},
		{
			short: 'Corridors',
			chapter: 'insight',
			title: 'The hard part: islands of forest',
			body: [
				'Reserves are often islands in a sea of farms. Young tigers must leave to find territories, and elephants walk old routes between forests. A <b>wildlife corridor</b>, a strip of habitat linking reserves, lets them move and keeps populations from becoming small and inbred.',
				'Where corridors pass farms and villages, <b>human–wildlife conflict</b> follows: crop raids, lost livestock, and people and animals killed. Fair compensation, early warnings and the support of local people are now central to conservation.'
			],
			changes: ['− the beach', '+ two reserves joined by a corridor, with farms nearby'],
			scene: { entities: corridors() }
		},
		{
			short: 'Cheetahs',
			chapter: 'insight',
			title: 'Bringing the cheetah back',
			body: [
				'On 17 September 2022, eight cheetahs from Namibia were released into enclosures in <b>Kuno National Park</b>, Madhya Pradesh, seventy years after the species was declared extinct in India. Twelve more came from South Africa in February 2023. Cubs have been born in India, and several adults and cubs have died.',
				'Open questions remain: is there enough space and prey, how will cheetahs fare alongside leopards, and can they live outside fences? They are African cheetahs; the Asiatic cheetah survives only in Iran.'
			],
			callout: {
				kind: 'warn',
				text: 'Reintroduction is not a quick fix: it works only where the reasons the species disappeared, here habitat loss and hunting, have been dealt with.'
			},
			changes: ['− the corridor', '~ the timeline adds 2022', '+ the cheetah reintroduction facts'],
			scene: { entities: kuno() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Laws and projects: <b>Wildlife (Protection) Act 1972</b>, <b>Project Tiger 1973</b>, <b>Project Elephant 1992</b>.</li><li><b>In-situ</b>: national parks, wildlife sanctuaries, biosphere reserves (core, buffer, transition), sacred groves.</li><li><b>Ex-situ</b>: zoos, captive breeding, cryopreservation, seed and gene banks.</li><li>Successes: tigers (about 1,411 in 2006 to about 3,682 in 2022), Kaziranga’s rhinos (2,613 in 2022).</li><li>Hard parts: corridors, human–wildlife conflict, poaching, and reintroductions like the cheetah at Kuno.</li></ul>',
				'When you visit a tiger reserve, part of your ticket pays for the guards and the local people who keep it safe.'
			],
			callout: { kind: 'next', text: 'This is the last lesson of the Zoology course.' },
			changes: ['− the cheetah', '+ the full timeline with the key ideas'],
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Frozen sperm of an endangered deer stored at −196 °C is an example of what?',
			choices: [
				{ text: 'In-situ conservation' },
				{ text: 'Ex-situ conservation (cryopreservation)', correct: true },
				{ text: 'A biosphere reserve' },
				{ text: 'A wildlife corridor' }
			],
			explain: 'Keeping cells frozen away from the wild is ex-situ conservation.'
		},
		{
			kind: 'choice',
			question: 'In which zone of a biosphere reserve do people live and farm?',
			choices: [
				{ text: 'The core' },
				{ text: 'The buffer' },
				{ text: 'The transition zone', correct: true },
				{ text: 'None: people are not allowed in any zone' }
			],
			explain:
				'The core is strictly protected, the buffer is for limited research and education, and the transition zone holds human settlements.'
		},
		{
			kind: 'number',
			question:
				'India’s tiger estimate rose from 1,411 in 2006 to 3,682 in 2022. By what factor did it grow? (one decimal place)',
			answer: 2.6,
			tolerance: 0.05,
			explain: '3,682 ÷ 1,411 ≈ 2.6, so the estimate more than doubled.'
		},
		{
			kind: 'choice',
			question: 'Why are wildlife corridors important?',
			choices: [
				{
					text: 'They let animals move between reserves, avoiding small, inbred populations',
					correct: true
				},
				{ text: 'They keep animals inside one reserve' },
				{ text: 'They are roads for tourist safaris' },
				{ text: 'They replace the need for reserves' }
			],
			explain: 'Linking reserves lets young animals disperse and keeps populations connected.'
		}
	]
};

export default lesson;
