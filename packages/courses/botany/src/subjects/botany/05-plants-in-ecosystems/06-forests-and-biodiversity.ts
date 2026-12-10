import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	panel,
	plot,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 05, forests-and-biodiversity.
 * Facts (NCERT Class 12 "Biodiversity and Conservation"; UNESCO World
 * Heritage listing of the Western Ghats, 2012): the Western Ghats run about
 * 1,600 km along India's west coast and are "older than the Himalaya
 * mountains" (UNESCO). Estimates of flowering plants found only there vary
 * (roughly 1,500–2,100); "more than a thousand" is safe. Neelakurinji
 * (Strobilanthes kunthiana) grows in the shola grasslands of the southern
 * Western Ghats (plus one population in the Shevaroy Hills, Eastern Ghats;
 * IUCN 2024) and flowers en masse about once every 12 years. NCERT: India
 * has more than 50,000 genetically different strains of rice and about
 * 1,000 varieties of mango; India has 2.4 % of the world's land area and
 * about 8.1 % of its species diversity, and is one of 12 megadiverse
 * countries; ecosystem diversity: deserts, rain forests, mangroves, coral
 * reefs, wetlands, estuaries, alpine meadows. David Tilman's long-term
 * plots (Cedar Creek, Minnesota): plots with more species showed less
 * year-to-year variation in total biomass, and higher productivity. Sacred
 * groves (NCERT): Khasi and Jaintia Hills (Meghalaya), Aravalli hills
 * (Rajasthan), Western Ghats of Karnataka and Maharashtra, Sarguja, Chanda
 * and Bastar areas; called kavu in Kerala and devarakadu in Karnataka. The
 * Godavari, Krishna and Kaveri rise in the Western Ghats. Paclitaxel (taxol)
 * was first isolated from the bark of the Pacific yew. Hotspots, IUCN
 * categories and the "evil quartet" are taught in Zoology.
 *
 * The hills, rice grains, the kurinji shrub, ecosystem tiles, Tilman graph
 * (trend shape only, not data) and the grove are built from generic shapes.
 */

type Entities = Record<string, Entity>;
type T = 'muted' | 'result' | 'given' | 'accent' | 'blue' | 'error' | 'unknown' | 'teal' | 'ink';

/** An ellipse as a polygon centred on (x, y). */
function ellipse(x: number, y: number, rx: number, ry: number, tone: T, fill = 0.5): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 18; i++) {
		const a = (i / 18) * Math.PI * 2;
		pts.push(Math.round(x + Math.cos(a) * rx), Math.round(y + Math.sin(a) * ry));
	}
	return polygon(pts, { tone, fill, width: 1.5 });
}

// ── Steps 1, 9: the hills ───────────────────────────────────────────────────
function hills(cleared: boolean): Entities {
	const out: Entities = {
		ridge: polygon(
			[20, 380, 120, 220, 200, 260, 290, 150, 380, 240, 470, 170, 560, 250, 650, 190, 780, 380],
			{
				tone: 'result',
				fill: 0.15,
				width: 2
			}
		),
		valley: polygon([300, 380, 340, 270, 380, 250, 420, 270, 460, 380], {
			tone: cleared ? 'accent' : 'result',
			fill: cleared ? 0.25 : 0.05,
			width: 2,
			dashed: true
		}),
		head: text(400, 50, 'Western Ghats: about 1,600 km along India’s west coast', { size: 17 }),
		older: text(400, 85, 'older than the Himalayas', { size: 15, bold: false })
	};
	const trees: [number, number][] = [
		[100, 300],
		[140, 270],
		[180, 320],
		[230, 250],
		[260, 310],
		[290, 210],
		[350, 320],
		[380, 290],
		[410, 330],
		[500, 240],
		[540, 300],
		[590, 280],
		[640, 250],
		[680, 320],
		[720, 340]
	];
	trees.forEach(([x, y], i) => {
		const inValley = x > 330 && x < 450 && y > 270;
		if (cleared && inValley)
			out[`tr${i}`] = rect(x - 8, y + 6, 16, 8, { tone: 'accent', fill: 0.5, width: 1 });
		else out[`tr${i}`] = circle(x, y, 18, { tone: 'result', filled: true });
	});
	if (!cleared)
		out.q = text(380, 410, 'If this one valley is cleared, what is lost?', {
			size: 18,
			tone: 'unknown'
		});
	else
		out.lost = text(380, 410, 'genes, species, a whole ecosystem: all three levels', {
			size: 17,
			tone: 'accent'
		});
	return out;
}

// ── Step 2: rice varieties ──────────────────────────────────────────────────
function rice(): Entities {
	const kinds: [string, string, number, number, T][] = [
		['Basmati', 'long, slender', 34, 7, 'muted'],
		['Gobindobhog', 'short, fragrant', 14, 8, 'given'],
		['Matta', 'red, bold', 20, 10, 'error'],
		['Chak-hao', 'black, sticky', 22, 9, 'ink']
	];
	const out: Entities = {
		head: text(400, 50, 'One species, Oryza sativa: many varieties', { size: 18 })
	};
	kinds.forEach(([name, what, rx, ry, tone], i) => {
		const cx = 110 + i * 190;
		for (let k = 0; k < 3; k++)
			out[`g${i}_${k}`] = ellipse(cx - 30 + k * 30, 150 + (k % 2) * 30, rx * 0.8, ry, tone, 0.55);
		out[`gn${i}`] = text(cx, 230, name, { size: 17 });
		out[`gw${i}`] = text(cx, 256, what, { size: 15, bold: false });
	});
	out.fact = panel(
		130,
		300,
		540,
		['More than 50,000 genetically different strains of rice', 'About 1,000 varieties of mango'],
		{
			title: 'In India (NCERT)',
			size: 16,
			lineH: 34
		}
	);
	return out;
}

// ── Step 3: species ─────────────────────────────────────────────────────────
function species(): Entities {
	return {
		head: text(400, 50, 'India’s share of the world', { size: 18 }),
		landBar: rect(220, 120, 2.4 * 50, 50, { tone: 'muted', fill: 0.45, width: 2 }),
		landL: text(205, 145, 'land area', { size: 16, anchor: 'end' }),
		landV: text(220 + 2.4 * 50 + 12, 145, '2.4 %', { size: 16, anchor: 'start' }),
		spBar: rect(220, 200, 8.1 * 50, 50, { tone: 'result', fill: 0.45, width: 2 }),
		spL: text(205, 225, 'species', { size: 16, anchor: 'end' }),
		spV: text(220 + 8.1 * 50 + 12, 225, 'about 8.1 %', { size: 16, anchor: 'start' }),
		note: text(400, 310, 'one of the world’s megadiverse countries', {
			size: 17,
			tone: 'result'
		}),
		note2: text(400, 350, 'species diversity: how many kinds live in a place,', {
			size: 15,
			bold: false
		}),
		note3: text(400, 374, 'and how evenly they share it', { size: 15, bold: false })
	};
}

// ── Step 4: an endemic plant ────────────────────────────────────────────────
function kurinji(): Entities {
	const out: Entities = {
		hill: polygon([40, 400, 160, 300, 280, 330, 380, 400], {
			tone: 'result',
			fill: 0.15,
			width: 2
		}),
		stem1: segment(200, 330, 170, 220, { tone: 'accent', width: 3 }),
		stem2: segment(200, 330, 230, 210, { tone: 'accent', width: 3 }),
		stem3: segment(200, 330, 200, 190, { tone: 'accent', width: 3 }),
		name: text(210, 140, 'Neelakurinji', { size: 18, tone: 'unknown' }),
		info: panel(
			410,
			110,
			360,
			[
				'Found only in the hills of south India',
				'Flowers together about once in 12 years',
				'Hillsides turn blue-violet'
			],
			{ title: 'An endemic shrub', size: 15, lineH: 34 }
		),
		def: text(590, 330, 'endemic: found in one region', { size: 16, tone: 'accent' }),
		def2: text(590, 356, 'and nowhere else on Earth', { size: 16, tone: 'accent' })
	};
	[
		[170, 215],
		[160, 230],
		[182, 228],
		[230, 205],
		[242, 222],
		[220, 220],
		[200, 185],
		[190, 200],
		[212, 198]
	].forEach(([x, y], i) => {
		out[`fl${i}`] = circle(x!, y!, 8, { tone: 'unknown', filled: true });
	});
	return out;
}

// ── Step 5: ecosystems ──────────────────────────────────────────────────────
function ecosystems(): Entities {
	const tiles: [string, string, T][] = [
		['Thar desert', 'Rajasthan', 'given'],
		['rainforest', 'Western Ghats, North-East', 'result'],
		['mangroves', 'Sundarbans', 'teal'],
		['coral reefs', 'Gulf of Mannar, islands', 'error'],
		['wetlands', 'Chilika, Loktak', 'blue'],
		['alpine meadows', 'Himalaya', 'muted']
	];
	const out: Entities = { head: text(400, 50, 'Ecosystem diversity in one country', { size: 18 }) };
	tiles.forEach(([name, where, tone], i) => {
		const x = 50 + (i % 3) * 240;
		const y = 100 + Math.floor(i / 3) * 150;
		out[`tile${i}`] = rect(x, y, 220, 120, { tone, fill: 0.2, width: 2 });
		out[`tn${i}`] = text(x + 110, y + 45, name, { size: 18 });
		out[`tw${i}`] = text(x + 110, y + 80, where, { size: 14, bold: false });
	});
	return out;
}

// ── Step 6: Tilman's plots ──────────────────────────────────────────────────
const G: Frame = { x: 130, y: 90, w: 520, h: 260, xmin: 0, xmax: 16, ymin: 0, ymax: 100 };
function tilman(): Entities {
	const xs = [1, 2, 4, 8, 16];
	const pts = xs.flatMap((n) => [n, Math.round(80 / Math.sqrt(n))]);
	return {
		head: text(400, 40, 'Tilman’s grassland plots, Cedar Creek, Minnesota', { size: 18 }),
		ax: axes(G, {
			xstep: 4,
			ystep: 25,
			xlabel: 'number of plant species in a plot',
			ylabel: 'year-to-year swing'
		}),
		trend: plot(G, pts, { tone: 'result', width: 3, dots: pts }),
		tag: text(520, 160, 'more species: steadier', { size: 16, tone: 'result' }),
		shape: text(650, 420, 'trend only, not real values', { size: 14, bold: false, anchor: 'end' })
	};
}

// ── Step 7: what forests do ─────────────────────────────────────────────────
function services(): Entities {
	return {
		info: panel(
			60,
			70,
			680,
			[
				'Soak up monsoon rain and feed streams all year',
				'The Godavari, Krishna and Kaveri rise in the Western Ghats',
				'Bees, bats and birds pollinate crops and wild plants',
				'Roots hold soil on steep slopes',
				'Medicines: the cancer drug taxol came from yew bark',
				'Timber, fuel, fruit, honey, and a home for people'
			],
			{ title: 'What forests do for people', size: 17, lineH: 46 }
		)
	};
}

// ── Step 8: a sacred grove ──────────────────────────────────────────────────
function grove(): Entities {
	const out: Entities = {
		fields: rect(30, 80, 420, 340, { tone: 'given', fill: 0.12, width: 1.5 }),
		fieldsT: text(240, 405, 'farmland all around', { size: 15, bold: false }),
		shrine: polygon([225, 250, 240, 230, 255, 250], { tone: 'error', fill: 0.5, width: 2 }),
		shrineB: rect(228, 250, 24, 18, { tone: 'error', fill: 0.3, width: 2 }),
		info: panel(
			470,
			90,
			300,
			[
				'Kavu (Kerala)',
				'Devarakadu (Karnataka)',
				'Khasi and Jaintia Hills',
				'Aravalli hills (Rajasthan)',
				'Bastar (Chhattisgarh)'
			],
			{ title: 'Sacred groves', size: 16, lineH: 36 }
		),
		note: text(620, 370, 'protected by communities', { size: 15, tone: 'result' }),
		note2: text(620, 394, 'for generations', { size: 15, tone: 'result' })
	};
	for (let i = 0; i < 12; i++) {
		const a = (i / 12) * Math.PI * 2;
		out[`gt${i}`] = circle(
			Math.round(240 + Math.cos(a) * 110),
			Math.round(245 + Math.sin(a) * 100),
			26,
			{
				tone: 'result',
				filled: true
			}
		);
	}
	for (let i = 0; i < 5; i++) {
		const a = (i / 5) * Math.PI * 2 + 0.4;
		out[`gi${i}`] = circle(
			Math.round(240 + Math.cos(a) * 55),
			Math.round(245 + Math.sin(a) * 50),
			18,
			{
				tone: 'result',
				filled: true
			}
		);
	}
	return out;
}

// ── Step 10: three levels ───────────────────────────────────────────────────
function levels(): Entities {
	const cols: [string, string, string, T][] = [
		['genetic', 'variety within a species', 'rice strains', 'unknown'],
		['species', 'how many kinds', 'endemic kurinji', 'result'],
		['ecosystem', 'variety of habitats', 'rainforest, mangrove', 'teal']
	];
	const out: Entities = { head: text(400, 50, 'Biodiversity: three levels', { size: 20 }) };
	cols.forEach(([name, what, eg, tone], i) => {
		const x = 50 + i * 240;
		out[`lv${i}`] = rect(x, 100, 220, 250, { tone, fill: 0.15, width: 2 });
		out[`ln${i}`] = text(x + 110, 150, name, { size: 20, tone });
		out[`lw${i}`] = text(x + 110, 210, what, { size: 15 });
		out[`le${i}`] = text(x + 110, 280, `e.g. ${eg}`, { size: 15, bold: false });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'forests-and-biodiversity',
	title: 'Biodiversity: genes, species and ecosystems',
	summary:
		'The Western Ghats hold more than a thousand kinds of flowering plants found nowhere else, in hills older than the Himalayas. See the three levels of biodiversity, what forests do for people, and how sacred groves have protected them for generations.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['food-chains-and-webs'],
	metrics: [{ key: 'level', label: 'Level of biodiversity' }],
	goals: [
		{ text: 'Describe genetic diversity with an example', step: 2 },
		{ text: 'Explain what an endemic species is', step: 4 },
		{ text: 'Name the three levels of biodiversity', step: 5 },
		{ text: 'Give evidence that diversity steadies an ecosystem', step: 6 },
		{ text: 'List what forests do for people', step: 7 }
	],
	steps: [
		{
			short: 'One valley',
			chapter: 'problem',
			title: 'What is lost with one valley?',
			body: [
				'The <b>Western Ghats</b> run about 1,600 km down India’s west coast. UNESCO describes these hills as older than the Himalayas. Their forests hold more than a thousand kinds of flowering plants that grow nowhere else on Earth.',
				'Suppose one small valley is cleared for a new road or farm. There is plenty of forest left on either side. <b>What, exactly, is lost?</b>'
			],
			changes: ['+ forested hills', '+ one valley outlined'],
			metrics: { level: '?' },
			scene: { entities: hills(false) }
		},
		{
			short: 'Genetic',
			chapter: 'explore',
			title: 'Variety inside one species',
			body: [
				'All rice belongs to one species, <i>Oryza sativa</i>. Yet basmati grains are long and slender, Gobindobhog short and fragrant, Kerala’s Matta red, and Manipur’s Chak-hao black. Each variety carries different versions of the same genes.',
				'This is <b>genetic diversity</b>. NCERT notes that India has more than 50,000 strains of rice and about 1,000 varieties of mango. Breeders use this variety to find crops that resist a new disease or a drought.'
			],
			changes: ['− hills', '+ grains of four rice varieties'],
			metrics: { level: 'genetic' },
			scene: { entities: rice() }
		},
		{
			short: 'Species',
			chapter: 'explore',
			title: 'How many kinds live here?',
			body: [
				'The next level is <b>species diversity</b>: the number of different kinds of living things in a place, and how evenly they are spread.',
				'India has only about 2.4 % of the world’s land, yet about 8.1 % of its recorded species. It is one of the 12 <b>megadiverse</b> countries named by NCERT (newer lists name 17).'
			],
			changes: ['− rice', '+ bars: India’s share of land and of species'],
			metrics: { level: 'species' },
			scene: { entities: species() }
		},
		{
			short: 'Endemic',
			chapter: 'explore',
			title: 'Found here and nowhere else',
			body: [
				'<b>Neelakurinji</b> (<i>Strobilanthes kunthiana</i>) is a shrub of the grassy hilltops of the southern Western Ghats; outside them it is known only from the Shevaroy Hills of the Eastern Ghats. Every 12 years or so the plants flower together and whole hillsides turn blue-violet.',
				'A species that lives naturally in one region and nowhere else is <b>endemic</b> to it. Lose an endemic species’ last home and it is gone from Earth, not just from one valley.'
			],
			changes: ['− bars', '+ the kurinji shrub in flower', '+ what endemic means'],
			metrics: { level: 'species' },
			scene: { entities: kurinji() }
		},
		{
			short: 'Ecosystems',
			chapter: 'explore',
			title: 'Variety of whole places',
			body: [
				'The third level is <b>ecosystem diversity</b>: the variety of whole living communities with their surroundings. India has deserts, rainforests, mangrove swamps, coral reefs, wetlands and alpine meadows.',
				'Each holds species adapted to it. A mangrove crab cannot live on an alpine meadow. Together, <b>genetic, species and ecosystem diversity</b> make up <b>biodiversity</b>.'
			],
			changes: ['− kurinji', '+ six of India’s ecosystems'],
			metrics: { level: 'ecosystem' },
			scene: { entities: ecosystems() }
		},
		{
			short: 'Tilman’s plots',
			chapter: 'prove',
			title: 'How do we know diversity helps?',
			body: [
				'The American ecologist <b>David Tilman</b> sowed grassland plots in Minnesota with different numbers of plant species and measured them for many years.',
				'Plots with more species changed less in total plant mass from year to year, through droughts and wet years, and on average they produced more. This fits what you saw in food webs: more links, a <b>steadier</b> system.'
			],
			changes: ['− ecosystems', '+ a graph: more species, smaller year-to-year swing'],
			metrics: { level: 'all three' },
			scene: { entities: tilman() }
		},
		{
			short: 'Forests for us',
			chapter: 'explore',
			title: 'What forests do for people',
			body: [
				'Forest soils soak up monsoon rain and release it slowly, so streams run after the rains end. Three great rivers of the south, the Godavari, Krishna and Kaveri, rise in the Western Ghats.',
				'Forests also shelter pollinators, hold soil on slopes, and give timber, fruit, honey and medicines. The cancer drug <b>taxol</b> (paclitaxel) was first found in the bark of a yew tree.'
			],
			changes: ['− graph', '+ what forests do for people'],
			metrics: { level: 'all three' },
			scene: { entities: services() }
		},
		{
			short: 'Sacred groves',
			chapter: 'explore',
			title: 'Sacred groves: protection by tradition',
			body: [
				'Across India, villages have kept patches of forest untouched for generations, often around a shrine. No tree is cut. These are <b>sacred groves</b>: <i>kavu</i> in Kerala, <i>devarakadu</i> in Karnataka.',
				'NCERT lists groves in the Khasi and Jaintia Hills of Meghalaya, the Aravalli hills of Rajasthan, and Bastar. Many shelter rare and endemic plants that have vanished from the land around them.'
			],
			changes: ['− list', '+ a grove of trees around a shrine, in farmland'],
			metrics: { level: 'all three' },
			scene: { entities: grove() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Three kinds of loss',
			body: [
				'Back to the valley. Clearing it loses local varieties of plants, with their genes; it may wipe out an endemic species for good; and it removes one piece of a rainforest ecosystem, with the food-web links, soil and streams that depended on it.',
				'That is why the Western Ghats are counted among the world’s <b>biodiversity hotspots</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Hotspots, the IUCN Red List and the main causes of biodiversity loss (the “evil quartet”) are taught in Zoology.'
			},
			changes: ['− grove', '+ the hills again, the valley cleared'],
			metrics: { level: 'all three' },
			scene: { entities: hills(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Biodiversity</b> has three levels: <b>genetic</b> (variety within a species, e.g. 50,000+ rice strains), <b>species</b> (how many kinds), <b>ecosystem</b> (variety of habitats).</li><li><b>Endemic</b> species live in one region only; losing it loses them.</li><li>India: 2.4 % of the world’s land, about 8.1 % of its species; a <b>megadiverse</b> country.</li><li>More species make an ecosystem steadier (<b>Tilman</b>’s plots).</li><li>Forests give water, soil, pollination, medicines and timber; <b>sacred groves</b> protect them by tradition.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: the molecules that every living thing is built from, and the enzymes that work on them.'
			},
			changes: ['+ the three levels side by side'],
			metrics: { level: 'all three' },
			scene: { entities: levels() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A seed bank stores hundreds of local varieties of millet. Which level of biodiversity is it mainly protecting?',
			choices: [
				{ text: 'Ecosystem diversity' },
				{ text: 'Genetic diversity', correct: true },
				{ text: 'Species diversity' }
			],
			explain: 'The varieties all belong to one species; what differs between them is their genes.'
		},
		{
			kind: 'choice',
			question: 'What does it mean to say a plant is endemic to the Western Ghats?',
			choices: [
				{ text: 'It is a common weed found all over India' },
				{ text: 'It was brought there from another country' },
				{ text: 'It grows naturally there and nowhere else', correct: true },
				{ text: 'It is in danger of disappearing' }
			],
			explain:
				'Endemic means limited to one region; it says where a species lives, not how threatened it is.'
		},
		{
			kind: 'choice',
			question:
				'In long-term grassland experiments, what happened to plots with more plant species?',
			choices: [
				{ text: 'Their total plant mass changed less from year to year', correct: true },
				{ text: 'They always died out in dry years' },
				{ text: 'They produced less in total' }
			],
			explain: 'Tilman found that more diverse plots were steadier, and on average more productive.'
		},
		{
			kind: 'choice',
			question: 'Which of these is an example of ecosystem diversity in India?',
			choices: [
				{ text: 'Red, black and white rice varieties' },
				{ text: 'Many kinds of frog in one forest' },
				{ text: 'One mango tree producing many fruits' },
				{ text: 'Mangroves in the Sundarbans and deserts in Rajasthan', correct: true }
			],
			explain:
				'Ecosystem diversity is the variety of whole habitats, such as mangroves, deserts and rainforests.'
		}
	]
};

export default lesson;
