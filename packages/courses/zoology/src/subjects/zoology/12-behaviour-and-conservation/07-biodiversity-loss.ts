import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 12, `biodiversity-loss`.
 * Facts (NCERT Class 12, Biodiversity and Conservation, unless noted):
 * cheetah declared extinct in India in 1952 (the last confirmed animals
 * were reportedly shot in 1947); five mass extinctions (end-Ordovician
 * ~444 mya, Late Devonian ~372, end-Permian ~252, end-Triassic ~201,
 * end-Cretaceous ~66; Campbell); present extinction rates estimated 100 to
 * 1,000 times pre-human rates; IUCN Red List (2004): 784 extinctions in
 * the last 500 years (338 vertebrates, 359 invertebrates, 87 plants);
 * the "evil quartet" (habitat loss and fragmentation, over-exploitation,
 * alien species invasions, co-extinctions); tropical rainforests once
 * covered 14 % of Earth's land surface, now no more than 6 %; Steller's sea
 * cow (described 1741, gone by 1768), passenger pigeon (last bird died
 * 1914), dodo (Mauritius, last accepted sighting 1662); Nile perch in Lake
 * Victoria and the loss of more than 200 cichlid species; African catfish
 * (Clarias gariepinus) threatening native catfishes; co-extinction of a
 * host fish's parasites and of plant–pollinator partners. Hotspots: 34 in
 * the world, less than 2 % of land; criteria 1,500 endemic vascular plants
 * and at least 70 % of original habitat lost (Conservation International);
 * NCERT names three covering India (Western Ghats and Sri Lanka,
 * Indo-Burma, Himalaya); the Nicobar Islands belong to Sundaland.
 * IUCN categories as of the Red List: tiger EN, Asian elephant EN, Great
 * Indian Bustard CR, white-rumped vulture CR, greater one-horned rhino VU,
 * olive ridley VU. The hotspot picture is a schematic, not a map.
 * The cheetah uses the kit's generic `cat`; lake, forest and fish are drawn.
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
function opening(): Entities {
	return {
		ground: segment(40, 340, 760, 340, { tone: 'given', width: 3 }),
		ch: animal(330, 280, 'cat', { s: 1.1, tone: 'given', alpha: 0.4 }),
		y: T(600, 170, '1952', 40, { tone: 'error' }),
		y2: T(600, 220, 'declared extinct in India', 17),
		q: T(330, 400, 'What drives an animal to disappear?', 18, { tone: 'unknown' }),
		n: T(330, 120, 'cheetah (generic cat outline)', 14, { bold: false, tone: 'muted' })
	};
}

// Step 2: mass extinctions timeline
function timeline(): Entities {
	const x = (mya: number) => R(720 - (mya / 500) * 640);
	const events: [number, string][] = [
		[444, '444'],
		[372, '372'],
		[252, '252'],
		[201, '201'],
		[66, '66']
	];
	const out: Entities = {
		line: segment(70, 220, 740, 220, { width: 3 }),
		t: T(400, 70, 'Five mass extinctions (million years ago)', 18),
		now: circle(735, 220, 12, { tone: 'error', filled: true }),
		nl: T(735, 180, 'now?', 18, { tone: 'error' }),
		k1: T(400, 320, 'Today’s extinction rate: roughly 100 to 1,000 times', 17),
		k2: T(400, 350, 'the rate before humans (estimates)', 17, { bold: false }),
		k3: T(400, 400, 'Recorded extinctions in 500 years: 784 (IUCN, 2004)', 16, { tone: 'accent' })
	};
	events.forEach(([m, l], i) => {
		out[`e${i}`] = circle(x(m), 220, 10, { tone: i === 4 ? 'unknown' : 'muted', filled: true });
		out[`el${i}`] = T(x(m), 255, l, 16);
	});
	out.dino = T(x(66) - 14, 180, 'dinosaurs (non-bird)', 14, { tone: 'unknown' });
	return out;
}

// Step 3: fragmentation
function forest(fragmented: boolean): Entities {
	const out: Entities = {
		t: T(
			400,
			60,
			fragmented ? 'Roads, fields and towns cut it into islands' : 'One large forest',
			18
		)
	};
	if (!fragmented) {
		out.f = rect(150, 100, 500, 260, { tone: 'result', fill: 0.3, width: 2 });
		out.r = circle(400, 230, 100, { tone: 'accent', dashed: true });
		out.rl = T(400, 230, 'one tiger’s range', 16, { tone: 'accent' });
	} else {
		[
			[150, 100, 160, 110],
			[340, 100, 120, 70],
			[490, 100, 160, 120],
			[150, 240, 120, 120],
			[300, 210, 170, 150],
			[500, 250, 150, 110]
		].forEach(([x, y, w, h], i) => {
			out[`f${i}`] = rect(x!, y!, w!, h!, { tone: 'result', fill: 0.3, width: 2 });
		});
		out.r = circle(400, 230, 100, { tone: 'accent', dashed: true });
		out.rl = T(400, 230, 'no patch big enough', 16, { tone: 'accent' });
		out.road = segment(150, 200, 650, 230, { tone: 'muted', width: 5 });
	}
	out.n = T(400, 400, 'Rainforests: once 14 % of Earth’s land, now no more than 6 %', 16, {
		bold: false
	});
	return out;
}

// Step 4: over-exploitation
function hunted(): Entities {
	const cards: [string, string, string][] = [
		['dodo', 'Mauritius', 'last seen 1662'],
		['Steller’s sea cow', 'Bering Sea', 'found 1741, gone by 1768'],
		['passenger pigeon', 'North America', 'last bird died 1914']
	];
	const out: Entities = { t: T(400, 60, 'Taken faster than they could breed', 18) };
	cards.forEach(([n, p, d], i) => {
		const x = 50 + i * 245;
		out[`c${i}`] = rect(x, 110, 215, 230, { tone: 'error', fill: 0.06, width: 1.5 });
		out[`n${i}`] = T(x + 107, 150, n, 17);
		out[`p${i}`] = T(x + 107, 185, p, 15, { bold: false, tone: 'muted' });
		out[`a${i}`] = animal(x + 107, 250, i === 1 ? 'whale' : 'bird', { s: 0.4, tone: 'muted' });
		out[`d${i}`] = T(x + 107, 315, d, 15, { tone: 'error' });
	});
	out.k = T(400, 395, 'Billions of passenger pigeons, gone in about a century', 16, {
		bold: false
	});
	return out;
}

// Step 5: alien species
function fishShape(p: string, x: number, y: number, k: number, tone: Tone): Entities {
	return {
		[`${p}b`]: polygon(oval(x, y, 24 * k, 10 * k), { tone, fill: 0.45, width: 1.5 }),
		[`${p}t`]: polygon([x - 22 * k, y, x - 36 * k, y - 10 * k, x - 36 * k, y + 10 * k], {
			tone,
			fill: 0.45,
			width: 1.5
		})
	};
}
function alien(after: boolean): Entities {
	const out: Entities = {
		lake: polygon(oval(400, 240, 330, 150), { tone: 'blue', fill: 0.12, width: 2 }),
		t: T(400, 60, 'Lake Victoria, East Africa', 18)
	};
	const tones: Tone[] = ['given', 'error', 'result', 'unknown', 'teal', 'accent'];
	const spots = [
		[200, 180],
		[280, 150],
		[360, 190],
		[450, 160],
		[540, 190],
		[610, 230],
		[230, 260],
		[320, 300],
		[420, 280],
		[500, 320],
		[590, 290],
		[300, 230]
	];
	spots.forEach(([x, y], i) => {
		if (after && i % 4 !== 0) return;
		Object.assign(out, fishShape(`s${i}`, x!, y!, 0.8, tones[i % 6]!));
	});
	if (after) {
		Object.assign(out, fishShape('perch', 420, 220, 3, 'muted'));
		out.pl = T(420, 165, 'Nile perch (introduced)', 16);
		out.k = T(400, 415, 'More than 200 cichlid species lost', 17, { tone: 'error' });
	} else {
		out.k = T(400, 415, 'Hundreds of small cichlid fish species', 17, { tone: 'result' });
	}
	return out;
}

// Step 6: co-extinction
function coext(): Entities {
	return {
		h: animal(250, 220, 'fish', { s: 0.9, alpha: 0.35 }),
		p1: circle(220, 205, 7, { tone: 'error', filled: true }),
		p2: circle(270, 230, 7, { tone: 'error', filled: true }),
		p3: circle(300, 205, 7, { tone: 'error', filled: true }),
		hl: T(250, 330, 'host fish goes extinct…', 16),
		hl2: T(250, 356, '…and so do its own parasites', 16, { tone: 'error' }),
		fl: circle(560, 200, 40, { tone: 'result', filled: true, alpha: 0.4 }),
		bee: animal(640, 160, 'insect', { s: 0.3, alpha: 0.4 }),
		pl: T(590, 330, 'a plant and its only pollinator:', 16),
		pl2: T(590, 356, 'lose one, lose both', 16, { tone: 'error' }),
		t: T(400, 70, 'Co-extinction: species that depend on each other', 18)
	};
}

// Step 7: IUCN ladder
const CATS: [string, string, Tone][] = [
	['EX', 'Extinct', 'ink'],
	['EW', 'Extinct in the Wild', 'unknown'],
	['CR', 'Critically Endangered', 'error'],
	['EN', 'Endangered', 'accent'],
	['VU', 'Vulnerable', 'given'],
	['NT', 'Near Threatened', 'teal'],
	['LC', 'Least Concern', 'result']
];
function ladder(): Entities {
	const out: Entities = { t: T(400, 45, 'The IUCN Red List categories', 18) };
	CATS.forEach(([c, n, tone], i) => {
		const y = 75 + i * 46;
		out[`b${i}`] = rect(180, y, 70, 38, { tone, fill: 0.45, width: 1.5 });
		out[`c${i}`] = T(215, y + 19, c, 16);
		out[`n${i}`] = T(270, y + 19, n, 16, { anchor: 'start' });
	});
	out.br = segment(520, 171, 520, 297, { tone: 'error', width: 3 });
	out.bl = T(540, 234, '“threatened”', 17, { tone: 'error', anchor: 'start' });
	out.dd = T(400, 420, 'Also: Data Deficient (DD) and Not Evaluated (NE)', 15, {
		bold: false,
		tone: 'muted'
	});
	return out;
}

// Step 8: Indian examples
function examples(): Entities {
	return {
		t: table(
			100,
			90,
			[
				['Animal', 'Red List status'],
				['Great Indian Bustard', 'Critically Endangered'],
				['White-rumped vulture', 'Critically Endangered'],
				['Tiger', 'Endangered'],
				['Asian elephant', 'Endangered'],
				['Greater one-horned rhino', 'Vulnerable'],
				['Olive ridley turtle', 'Vulnerable']
			],
			{ colW: [300, 300], rowH: 44, header: true, size: 16 }
		),
		k: T(400, 60, 'Some Indian animals on the Red List', 18),
		n: T(400, 415, 'Statuses are reassessed; check the current Red List', 15, {
			bold: false,
			tone: 'muted'
		})
	};
}

// Step 9: hotspots (schematic)
function hotspots(): Entities {
	return {
		t: T(400, 45, 'Hotspots covering India (schematic, not a map)', 18),
		n: arrow(740, 120, 740, 75, 'ink', 2),
		nl: T(740, 140, 'N', 16),
		him: polygon(oval(330, 115, 210, 32), { tone: 'blue', fill: 0.25, width: 2 }),
		himl: T(330, 115, 'Himalaya', 17),
		ib: polygon(oval(630, 210, 70, 85), { tone: 'unknown', fill: 0.2, width: 2 }),
		ibl: T(630, 210, 'Indo-Burma', 16),
		ibl2: T(630, 232, '(NE India)', 14, { bold: false }),
		wg: polygon(oval(230, 300, 34, 100, 20), { tone: 'result', fill: 0.3, width: 2 }),
		wgl: T(300, 270, 'Western Ghats', 16, { anchor: 'start' }),
		wgl2: T(300, 294, 'and Sri Lanka', 16, { anchor: 'start', bold: false }),
		ni: polygon(oval(640, 370, 22, 40), { tone: 'accent', fill: 0.3, width: 2 }),
		nil: T(610, 370, 'Nicobar Islands', 15, { anchor: 'end' }),
		nil2: T(610, 392, '(part of Sundaland)', 14, { anchor: 'end', bold: false }),
		k: T(400, 420, '34 hotspots in NCERT (36 listed today)', 15, { tone: 'accent' })
	};
}

function recapScene(): Entities {
	const out: Entities = {};
	[
		['habitat loss and fragmentation', 'result'],
		['over-exploitation', 'error'],
		['alien species', 'muted'],
		['co-extinction', 'unknown']
	].forEach(([n, tone], i) => {
		const x = 60 + (i % 2) * 350;
		const y = 80 + Math.floor(i / 2) * 110;
		out[`b${i}`] = rect(x, y, 330, 80, { tone: tone as Tone, fill: 0.15, width: 2 });
		out[`n${i}`] = T(x + 165, y + 40, String(n), 17);
	});
	out.t = T(400, 50, 'The evil quartet', 18);
	out.k = T(400, 340, 'IUCN: EX · EW · CR · EN · VU · NT · LC', 17, { tone: 'accent' });
	out.k2 = T(400, 385, 'Hotspots: Himalaya, Indo-Burma, Western Ghats, Sundaland', 16, {
		bold: false
	});
	return out;
}

const lesson: LessonInput = {
	id: 'biodiversity-loss',
	title: 'The sixth extinction? Why species disappear',
	summary:
		'The cheetah was declared extinct in India in 1952. Habitat loss, over-hunting, invaders and broken partnerships drive species out, and the IUCN Red List tracks how close each one is.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['animals-and-ecosystems'],
	metrics: [],
	goals: [
		{ text: 'Name and explain the four causes of the “evil quartet”', step: 6 },
		{ text: 'Use the IUCN Red List categories', step: 8 },
		{ text: 'Locate the biodiversity hotspots that cover India', step: 9 }
	],
	steps: [
		{
			short: 'The cheetah',
			chapter: 'problem',
			title: 'Where did India’s cheetahs go?',
			body: [
				'Cheetahs once lived across the dry grasslands and scrub of India. Mughal emperors kept hundreds of tamed cheetahs for hunting. In 1952 the Government of India <b>declared the cheetah extinct in the country</b>; the last confirmed animals were reportedly shot in 1947.',
				'Habitat, hunting and capture had all played a part. <b>What drives an animal to disappear?</b>'
			],
			changes: ['+ a faded cheetah and the year 1952'],
			scene: { entities: opening() }
		},
		{
			short: 'Extinction rates',
			chapter: 'explore',
			title: 'Extinction is natural; the speed is not',
			body: [
				'Species have always died out, slowly, at a “background” rate. Five times in the last 500 million years, huge numbers vanished together in a <b>mass extinction</b>; the last one, 66 million years ago, ended the non-bird dinosaurs.',
				'NCERT quotes estimates that species are now being lost <b>100 to 1,000 times faster</b> than before humans, and the IUCN recorded 784 extinctions in 500 years (to 2004). Many biologists fear a <b>sixth mass extinction</b> has begun, caused by us.'
			],
			changes: ['− the cheetah', '+ a timeline of five mass extinctions and “now?”'],
			scene: { entities: timeline() }
		},
		{
			short: 'Habitat loss',
			chapter: 'explore',
			title: 'Cause 1: habitat loss and fragmentation',
			body: [
				'The biggest cause is the loss of the places animals live. Forests become farms, mines and towns; grasslands, the cheetah’s home, were ploughed or written off as “wasteland”.',
				'Even forest that remains is often cut into small patches by roads and fields: <b>fragmentation</b>. Animals with large ranges, like tigers and elephants, and birds that need deep forest, suffer most.'
			],
			changes: [
				'− the timeline',
				'+ a forest cut into fragments by roads and fields',
				'+ a tiger’s range that no patch can hold'
			],
			scene: { entities: forest(true) }
		},
		{
			short: 'Over-exploitation',
			chapter: 'explore',
			title: 'Cause 2: over-exploitation',
			body: [
				'Taking animals faster than they can breed wipes them out. <b>Steller’s sea cow</b>, a giant relative of the dugong, was found in 1741 and hunted to extinction by 1768. The <b>passenger pigeon</b>, once in flocks of billions, was shot for cheap meat; the last bird died in a zoo in 1914.',
				'The <b>dodo</b> of Mauritius, last seen in 1662, fell to hunting together with the rats, pigs and monkeys that sailors brought, which ate its eggs. Extinction often has more than one cause.'
			],
			changes: ['− the forest', '+ three cards: dodo, Steller’s sea cow, passenger pigeon'],
			scene: { entities: hunted() }
		},
		{
			short: 'Alien species',
			chapter: 'prove',
			title: 'Cause 3: alien species',
			body: [
				'A species brought to a place where it did not evolve, with no natural enemies there, can become invasive. When the large, predatory <b>Nile perch</b> was introduced into Lake Victoria, the lake lost <b>more than 200 species</b> of small cichlid fish found nowhere else.',
				'In India, the African catfish <i>Clarias gariepinus</i>, farmed and escaped into rivers, threatens native catfishes.'
			],
			changes: ['− the cards', '+ Lake Victoria with a Nile perch and few cichlids left'],
			scene: { entities: alien(true) }
		},
		{
			short: 'Co-extinction',
			chapter: 'explore',
			title: 'Cause 4: co-extinction',
			body: [
				'When one species goes, others that depend on it can go too: <b>co-extinction</b>. A fish species carries its own unique parasites; if the fish dies out, so do they. A plant with a single pollinator, and that pollinator, share one fate.',
				'Together these four causes are what NCERT, following the ecologist Jared Diamond, calls the <b>“evil quartet”</b>.'
			],
			changes: ['− the lake', '+ a host fish with parasites, and a plant with its pollinator'],
			scene: { entities: coext() }
		},
		{
			short: 'Red List',
			chapter: 'technique',
			title: 'How close to the edge? The IUCN Red List',
			body: [
				'The International Union for Conservation of Nature (IUCN) assesses species against set criteria: how fast they are declining, how small their range is and how few adults remain.',
				'Each species gets a category. The three in the middle, <b>Critically Endangered, Endangered and Vulnerable</b>, are together called <b>threatened</b>.'
			],
			changes: ['− the pictures', '+ the seven main Red List categories'],
			scene: { entities: ladder() }
		},
		{
			short: 'Indian examples',
			chapter: 'explore',
			title: 'Where some Indian animals stand',
			body: [
				'The <b>Great Indian Bustard</b>, a tall grassland bird now found mostly in Rajasthan and Gujarat, is Critically Endangered; many die flying into power lines. The <b>tiger</b> and <b>Asian elephant</b> are Endangered; the one-horned rhino and the olive ridley are Vulnerable.',
				'Categories change: a species can move down the list as it recovers, or up as it declines.'
			],
			changes: ['− the ladder', '+ table: six Indian animals and their status'],
			scene: { entities: examples() }
		},
		{
			short: 'Hotspots',
			chapter: 'insight',
			title: 'Biodiversity hotspots',
			body: [
				'Some regions are especially rich in species found nowhere else and are losing habitat fast. To count as a <b>hotspot</b>, a region needs at least 1,500 endemic plant species and must have lost at least 70 % of its original habitat. NCERT counts 34 hotspots, together less than 2 % of Earth’s land; Conservation International now lists 36.',
				'NCERT names three that cover India: the <b>Western Ghats and Sri Lanka</b>, <b>Indo-Burma</b> and the <b>Himalaya</b>. The Nicobar Islands also belong to a fourth, <b>Sundaland</b>.'
			],
			changes: ['− the table', '+ a schematic of the hotspots covering India'],
			scene: { entities: hotspots() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Extinction is natural, but the current rate is estimated at 100–1,000 times the pre-human rate; the cheetah was declared extinct in India in 1952.</li><li>The <b>evil quartet</b>: habitat loss and fragmentation, over-exploitation, alien species, co-extinction.</li><li>The <b>IUCN Red List</b>: EX, EW, CR, EN, VU, NT, LC; CR, EN and VU are “threatened”.</li><li>India lies in the <b>Himalaya</b>, <b>Indo-Burma</b> and <b>Western Ghats–Sri Lanka</b> hotspots, with the Nicobars in <b>Sundaland</b>.</li></ul>',
				'When you read that a species is “Endangered”, you now know it is a defined category, not just a worried word.'
			],
			callout: {
				kind: 'next',
				text: 'Next: India’s tiger count more than doubled. What worked, and what is still hard?'
			},
			changes: ['− the hotspots', '+ the evil quartet with the Red List and hotspots'],
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A highway is built through a forest, splitting it in two. Which part of the evil quartet is this?',
			choices: [
				{ text: 'Habitat fragmentation', correct: true },
				{ text: 'Over-exploitation' },
				{ text: 'Alien species' },
				{ text: 'Co-extinction' }
			],
			explain: 'Breaking a habitat into smaller, separated patches is fragmentation.'
		},
		{
			kind: 'choice',
			question: 'Which IUCN categories count as “threatened”?',
			choices: [
				{ text: 'Extinct, Extinct in the Wild and Critically Endangered' },
				{ text: 'Near Threatened and Least Concern' },
				{ text: 'Critically Endangered, Endangered and Vulnerable', correct: true },
				{ text: 'Only Critically Endangered' }
			],
			explain: 'CR, EN and VU together make up the threatened categories.'
		},
		{
			kind: 'choice',
			question: 'Why did Lake Victoria lose more than 200 cichlid species?',
			choices: [
				{ text: 'Overfishing of cichlids for food' },
				{ text: 'A predatory alien fish, the Nile perch, was introduced', correct: true },
				{ text: 'The lake dried up' },
				{ text: 'A disease spread by birds' }
			],
			explain:
				'The introduced Nile perch preyed on the native cichlids, a classic case of an invasive alien species.'
		},
		{
			kind: 'choice',
			question: 'Which of these is NOT one of the hotspots NCERT says covers India?',
			choices: [
				{ text: 'Himalaya' },
				{ text: 'Western Ghats and Sri Lanka' },
				{ text: 'Indo-Burma' },
				{ text: 'Thar Desert', correct: true }
			],
			explain:
				'NCERT names the Himalaya, Indo-Burma and the Western Ghats–Sri Lanka; the Thar is not a hotspot.'
		}
	]
};

export default lesson;
