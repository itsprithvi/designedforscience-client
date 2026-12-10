import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 13, green-revolution.
 * Facts:
 * - India had droughts in 1965 and 1966 and relied on wheat shipped from
 *   the USA as food aid.
 * - NCERT Class 12 ("Strategies for Enhancement in Food Production"): wheat
 *   production rose from 11 million tonnes to 75 million tonnes and rice from
 *   35 million tonnes to 89.5 million tonnes between 1960 and 2000. NCERT
 *   names the wheats Sonalika and Kalyan Sona; semi-dwarf rice derived from
 *   IR-8 (IRRI, Philippines) and Taichung Native-1 (Taiwan); later Indian
 *   varieties Jaya and Ratna.
 * - Lodging: tall cereals given nitrogen fertiliser grow heavier heads and
 *   taller, weaker stems and fall over.
 * - Semi-dwarf wheat: Rht dwarfing genes from the Japanese variety Norin 10,
 *   used by Orville Vogel in the USA and by Norman Borlaug in Mexico. The Rht
 *   genes (Rht-B1b, Rht-D1b) make altered DELLA proteins, so the plant responds
 *   less to gibberellin (Peng et al. 1999). Rice sd1 (from Dee-geo-woo-gen,
 *   in IR8 and Taichung Native-1) disables a gibberellin-making enzyme, so the
 *   plant makes less gibberellin. IR8 released by IRRI in 1966.
 * - Harvest index (grain ÷ above-ground dry mass): roughly a third or less in
 *   old tall wheats, nearer a half in modern semi-dwarfs (rounded; varies).
 * - Borlaug: Nobel Peace Prize 1970. M. S. Swaminathan led the effort in
 *   India; first World Food Prize 1987; Bharat Ratna 2024 (posthumous; he
 *   died in 2023).
 * - Costs: falling groundwater in Punjab (rice–wheat rotation on tube wells),
 *   overuse of fertiliser and pesticide, loss of traditional varieties; gains
 *   largest where irrigation was available. No figures used.
 * - UN International Year of Millets: 2023, proposed by India.
 * Built from generic shapes: the wheat plants, bar charts, groundwater section.
 */

type Entities = Record<string, Entity>;
const GROUND = 390;

function oval(cx: number, cy: number, rx: number, ry: number, rot = 0): number[] {
	const pts: number[] = [];
	for (let k = 0; k < 10; k++) {
		const a = (k / 10) * Math.PI * 2;
		const x = rx * Math.cos(a);
		const y = ry * Math.sin(a);
		pts.push(
			Math.round((cx + x * Math.cos(rot) - y * Math.sin(rot)) * 10) / 10,
			Math.round((cy + x * Math.sin(rot) + y * Math.cos(rot)) * 10) / 10
		);
	}
	return pts;
}

/** A cereal stalk of height h, leaning by `lean` radians (0 upright), ear of size `e`. */
function stalk(
	id: string,
	x: number,
	h: number,
	lean: number,
	e: number,
	tone: Tone = 'given'
): Entities {
	const tx = x + h * Math.sin(lean);
	const ty = GROUND - h * Math.cos(lean);
	const ex = tx + 28 * e * Math.sin(lean);
	const ey = ty - 28 * e * Math.cos(lean);
	const lx = x + 0.45 * h * Math.sin(lean);
	const ly = GROUND - 0.45 * h * Math.cos(lean);
	return {
		[`${id}S`]: segment(x, GROUND, Math.round(tx), Math.round(ty), { tone: 'result', width: 3 }),
		[`${id}L`]: polygon(
			[lx, ly, lx - 34, ly - 18, lx - 40, ly - 8].map((v) => Math.round(v)),
			{ tone: 'result', fill: 0.4, width: 1.2 }
		),
		[`${id}E`]: polygon(oval(ex, ey, 9 * e, 28 * e, lean), { tone, fill: 0.6, width: 1.5 })
	};
}

// ── Bar chart of production (NCERT, 1960 → 2000) ────────────────────────────
const MT = 260 / 90;
function production(show2000: boolean): Entities {
	const base = 380;
	const bars: [string, number, number, string, Tone][] = [
		['w60', 120, 11, 'wheat 1960', 'given'],
		['w00', 240, 75, 'wheat 2000', 'given'],
		['r60', 470, 35, 'rice 1960', 'blue'],
		['r00', 590, 89.5, 'rice 2000', 'blue']
	];
	const out: Entities = {
		head: text(400, 36, 'India’s harvest, million tonnes a year (NCERT)', { size: 18 }),
		axis: segment(60, base, 740, base, { tone: 'ink', width: 2 })
	};
	for (const [id, x, v, name, tone] of bars) {
		const later = id.endsWith('00');
		out[`${id}N`] = text(x + 45, base + 24, name, { size: 15, bold: false });
		if (later && !show2000) {
			out[`${id}B`] = rect(x, base - 2, 90, 2, { tone, fill: 0.5, width: 1 });
			out[`${id}V`] = text(x + 45, base - 30, '?', { size: 30, tone: 'unknown' });
		} else {
			const h = Math.round(v * MT);
			out[`${id}B`] = rect(x, base - h, 90, h, { tone, fill: 0.5, width: 2 });
			out[`${id}V`] = text(x + 45, base - h - 18, String(v), { size: 17, tone });
		}
	}
	return out;
}

// ── Lodging ─────────────────────────────────────────────────────────────────
function lodging(stage: number): Entities {
	const out: Entities = {
		ground: segment(40, GROUND, 760, GROUND, { tone: 'accent', width: 2 }),
		...stalk('a', 180, 250, 0, 1),
		aT: text(180, 420, 'tall wheat, little fertiliser', { size: 15, bold: false }),
		...stalk('b', 380, 280, stage > 0 ? 1.15 : 0.2, 1.4),
		bT: text(560, 420, 'tall wheat, more nitrogen', { size: 15, bold: false })
	};
	if (stage > 0) {
		out.lodge = text(560, 200, 'lodging: the stem bends and falls', { size: 16, tone: 'error' });
		out.lodge2 = text(560, 225, 'grain rots or cannot be cut', {
			size: 15,
			bold: false,
			tone: 'error'
		});
	} else out.q = text(560, 70, 'heavier ear, taller, weaker stem', { size: 16, tone: 'given' });
	return out;
}

// ── Harvest index ───────────────────────────────────────────────────────────
function harvestIndex(): Entities {
	const bar = (id: string, x: number, grain: number, name: string): Entities => {
		const total = 280;
		const g = Math.round(total * grain);
		return {
			[`${id}St`]: rect(x, 90, 120, total - g, { tone: 'result', fill: 0.25, width: 2 }),
			[`${id}Gr`]: rect(x, 90 + total - g, 120, g, { tone: 'given', fill: 0.6, width: 2 }),
			[`${id}N`]: text(x + 60, 400, name, { size: 16 })
		};
	};
	return {
		head: text(400, 40, 'Where the plant’s dry mass goes (above ground, rough)', { size: 17 }),
		...bar('o', 170, 0.33, 'old tall wheat'),
		...bar('n', 470, 0.5, 'semi-dwarf wheat'),
		st: text(330, 160, 'stems and leaves', { size: 15, tone: 'result', anchor: 'middle' }),
		gr: text(330, 320, 'grain', { size: 15, tone: 'given' }),
		oI: text(230, 75, 'about 1/3 grain', { size: 15, bold: false }),
		nI: text(530, 75, 'nearer 1/2 grain', { size: 15, bold: false }),
		eq: panel(610, 170, 170, ['harvest index', '= grain ÷ total'], { size: 15, lineH: 28 })
	};
}

// ── Dwarf genes ─────────────────────────────────────────────────────────────
function dwarfRoute(): Entities {
	const box = (id: string, x: number, l1: string, l2: string, tone: Tone): Entities => ({
		[`${id}B`]: rect(x, 160, 160, 80, { tone, fill: 0.15, width: 2 }),
		[`${id}T`]: text(x + 80, 188, l1, { size: 16 }),
		[`${id}S`]: text(x + 80, 214, l2, { size: 14, bold: false })
	});
	return {
		head: text(400, 50, 'How the dwarfing genes travelled', { size: 18 }),
		...box('j', 30, 'Norin 10', 'Japan', 'muted'),
		...box('u', 225, 'Vogel’s wheats', 'USA', 'muted'),
		...box('m', 420, 'Borlaug’s wheats', 'Mexico', 'given'),
		...box('i', 615, 'Indian wheats', 'Sonalika, Kalyan Sona', 'result'),
		a1: segment(190, 200, 223, 200, { tone: 'muted', width: 2, arrow: 'end' }),
		a2: segment(385, 200, 418, 200, { tone: 'muted', width: 2, arrow: 'end' }),
		a3: segment(580, 200, 613, 200, { tone: 'muted', width: 2, arrow: 'end' }),
		note: text(400, 300, 'crossed with high-yielding, rust-resistant wheats', {
			size: 16,
			bold: false
		}),
		note2: text(400, 335, 'result: short, stiff stems that carry a heavy ear', {
			size: 16,
			tone: 'result'
		})
	};
}

function gibberellin(): Entities {
	const out: Entities = {
		ground: segment(40, GROUND, 760, GROUND, { tone: 'accent', width: 2 }),
		...stalk('a', 200, 280, 0, 1.3),
		...stalk('d', 500, 160, 0, 1.3),
		aT: text(200, 420, 'normal response', { size: 15, bold: false }),
		dT: text(500, 420, 'semi-dwarf', { size: 15, bold: false }),
		aG: text(300, 230, 'gibberellin → stem lengthens', {
			size: 15,
			tone: 'result',
			anchor: 'start'
		}),
		dG: text(545, 260, 'responds less (Rht genes)', { size: 15, tone: 'error', anchor: 'start' }),
		dG2: text(545, 120, 'more sugar for grain', { size: 15, tone: 'given', anchor: 'start' })
	};
	for (let i = 0; i < 5; i++) {
		out[`ga${i}`] = circle(260 + (i % 2) * 14, 300 - i * 40, 5, { tone: 'result', filled: true });
		out[`gd${i}`] = circle(540 + (i % 2) * 14, 340 - i * 14, 5, { tone: 'result', filled: true });
	}
	return out;
}

// ── Rice ────────────────────────────────────────────────────────────────────
function rice(): Entities {
	return {
		ground: segment(40, GROUND, 400, GROUND, { tone: 'blue', width: 3 }),
		...stalk('a', 110, 270, 0.15, 1.1, 'given'),
		...stalk('d', 280, 150, 0.05, 1.2, 'given'),
		aT: text(110, 420, 'traditional tall rice', { size: 15, bold: false }),
		dT: text(290, 420, 'IR8 type', { size: 15, bold: false }),
		info: panel(
			430,
			70,
			340,
			[
				'1966: IR8 from IRRI, Philippines',
				'dwarf gene from Taiwan’s rice',
				'India: varieties from IR8 and',
				'Taichung Native-1; later Jaya, Ratna',
				'gene sd1: makes less gibberellin'
			],
			{ title: 'Semi-dwarf rice', size: 15, lineH: 32 }
		)
	};
}

// ── Costs: groundwater ──────────────────────────────────────────────────────
function groundwater(): Entities {
	return {
		head: text(400, 36, 'Paddy and wheat on tube wells, year after year', { size: 18 }),
		surface: segment(40, 120, 760, 120, { tone: 'accent', width: 3 }),
		soil: rect(40, 120, 720, 290, { tone: 'accent', fill: 0.1, width: 0 }),
		water: rect(40, 300, 720, 110, { tone: 'blue', fill: 0.3, width: 0 }),
		then: segment(40, 190, 760, 190, { tone: 'blue', width: 2, dashed: true }),
		thenT: text(560, 175, 'water table, earlier', { size: 15, tone: 'blue', anchor: 'start' }),
		now: segment(40, 300, 760, 300, { tone: 'blue', width: 3 }),
		nowT: text(560, 285, 'water table, later', { size: 15, tone: 'blue', anchor: 'start' }),
		well: segment(300, 90, 300, 380, { tone: 'ink', width: 4 }),
		pump: rect(280, 70, 40, 30, { tone: 'ink', fill: 0.4, width: 2 }),
		pumpT: text(340, 85, 'tube well, deeper each time', { size: 15, anchor: 'start', bold: false }),
		down: segment(160, 200, 160, 290, { tone: 'error', width: 3, arrow: 'end' }),
		downT: text(150, 245, 'falling', { size: 15, tone: 'error', anchor: 'end' }),
		note: text(600, 395, 'shape only, not to scale', { size: 14, bold: false, tone: 'muted' })
	};
}

// ── What next ───────────────────────────────────────────────────────────────
function next(): Entities {
	return {
		tab: table(
			60,
			70,
			[
				['Newer answer', 'What it does'],
				['millets: bajra, ragi, jowar', 'grow with less water than paddy'],
				['biofortified varieties', 'more iron or zinc in the grain'],
				['drought-tolerant varieties', 'yield in dry years'],
				['drip irrigation, soil tests', 'less water and fertiliser wasted']
			],
			{ colW: [300, 380], rowH: 52, size: 16 }
		),
		note: text(400, 380, '2023: International Year of Millets (UN, proposed by India)', {
			size: 16,
			tone: 'result'
		})
	};
}

const lesson: LessonInput = {
	id: 'green-revolution',
	title: 'The Green Revolution: dwarf wheat and a hungry nation',
	summary:
		'In the mid-1960s India depended on wheat shipped from abroad. Find out why tall wheat falls over when it is fed, how dwarfing genes and new rice changed the harvest, and what it cost.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['crop-domestication', 'gibberellins-and-cytokinins', 'nitrogen-cycle'],
	metrics: [
		{ key: 'problem', label: 'Problem' },
		{ key: 'fix', label: 'Fix' },
		{ key: 'cost', label: 'Cost' }
	],
	goals: [
		{ text: 'Explain lodging', step: 2 },
		{ text: 'Define harvest index', step: 3 },
		{ text: 'Explain how dwarfing genes work through gibberellin', step: 5 },
		{ text: 'Describe the gains in India’s harvest', step: 7 },
		{ text: 'Weigh the costs of the Green Revolution', step: 8 }
	],
	steps: [
		{
			short: 'A hungry decade',
			chapter: 'problem',
			title: 'Wheat from across the ocean',
			body: [
				'In 1965 and 1966 the monsoon failed two years running. India was already relying on wheat shipped from the USA as food aid, and the ships were not enough.',
				'In 1960 India grew about 11 million tonnes of wheat a year. <b>What did it grow forty years later, and what changed?</b>'
			],
			changes: ['+ bar chart: wheat and rice in 1960', '+ two bars for 2000, marked ?'],
			metrics: { problem: '?', fix: '?', cost: '?' },
			scene: { entities: production(false) }
		},
		{
			short: 'Lodging',
			chapter: 'explore',
			title: 'Why not add more fertiliser?',
			body: [
				'Wheat needs nitrogen to make proteins, and fertiliser supplies it. Give old tall wheat plenty of nitrogen and the ear grows heavier, but the stem grows taller and weaker too.',
				'Wind and rain push it over. The fallen crop is hard to cut and its grain can rot. This is <b>lodging</b>. More fertiliser could not help a plant that falls down.'
			],
			changes: ['− chart', '+ a tall wheat plant', '~ a fed plant grows a heavy ear and falls'],
			metrics: { problem: 'lodging', fix: '?', cost: '?' },
			scene: { entities: lodging(1) }
		},
		{
			short: 'Harvest index',
			chapter: 'explore',
			title: 'Straw or grain?',
			body: [
				'A tall plant spends much of what it makes on stem. Breeders compare plants by the <b>harvest index</b>: the mass of grain divided by the total dry mass above the ground.',
				'Old tall wheats put roughly a third of their mass into grain, or less. A shorter plant can put more into grain, nearer half, and its stiff stem can hold that heavier ear up.'
			],
			changes: ['− plants', '+ two bars: stem and leaves versus grain'],
			metrics: { problem: 'lodging', fix: 'short, stiff stems', cost: '?' },
			scene: { entities: harvestIndex() }
		},
		{
			short: 'Dwarfing genes',
			chapter: 'derive',
			title: 'Short genes from Japan',
			body: [
				'A Japanese wheat, <b>Norin 10</b>, carried genes that kept it short. American breeders, Orville Vogel among them, crossed it into their wheats. In Mexico, <b>Norman Borlaug</b> crossed these short wheats with his high-yielding wheats that resisted rust, a fungus disease.',
				'The result was <b>semi-dwarf</b> wheat: short, stiff, and able to turn fertiliser into grain. Borlaug won the Nobel Peace Prize in 1970.'
			],
			changes: ['− bars', '+ the route of the dwarfing genes: Japan, USA, Mexico, India'],
			metrics: { problem: 'lodging', fix: 'semi-dwarf wheat', cost: '?' },
			scene: { entities: dwarfRoute() }
		},
		{
			short: 'Gibberellin',
			chapter: 'insight',
			title: 'How a dwarfing gene works',
			body: [
				'Stems lengthen in response to <b>gibberellin</b>, the plant hormone that makes internodes grow long. The wheat dwarfing genes, called <b>Rht</b> genes, make the plant respond less to gibberellin, so its stem stays short.',
				'The dwarfing gene in the new rice works another way: the plant makes less gibberellin. Either way, less goes into the stem.'
			],
			changes: ['− route', '+ a normal and a semi-dwarf plant', '+ gibberellin dots and labels'],
			metrics: { problem: 'lodging', fix: 'semi-dwarf wheat', cost: '?' },
			scene: { entities: gibberellin() }
		},
		{
			short: 'IR8 rice',
			chapter: 'explore',
			title: 'Rice gets short too',
			body: [
				'In 1966 the International Rice Research Institute (IRRI) in the Philippines released <b>IR8</b>, a semi-dwarf rice whose dwarfing gene came from a Taiwanese variety.',
				'NCERT notes that India bred semi-dwarf rice from IR8 and Taichung Native-1, and later its own varieties such as <b>Jaya</b> and <b>Ratna</b>.'
			],
			changes: [
				'− wheat',
				'+ traditional tall rice and IR8-type rice in a flooded field',
				'+ panel'
			],
			metrics: { problem: 'lodging', fix: 'semi-dwarf wheat and rice', cost: '?' },
			scene: { entities: rice() }
		},
		{
			short: 'The harvests',
			chapter: 'prove',
			title: 'A revolution in the fields',
			body: [
				'<b>M. S. Swaminathan</b>, an Indian plant geneticist, invited Borlaug to India and led the work to test the Mexican wheats on farmers’ fields. Wheats such as Sonalika and Kalyan Sona spread across the north.',
				'NCERT gives the result: between 1960 and 2000, wheat rose from <b>11 to 75 million tonnes</b> a year, and rice from 35 to 89.5. This is the <b>Green Revolution</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The seeds came as a package: high-yielding varieties worked only with irrigation, fertiliser and pest control. Much of the gain came where canals and wells already existed.'
			},
			changes: ['− rice', '+ the chart again, with the 2000 bars filled'],
			metrics: { problem: 'lodging', fix: 'semi-dwarf wheat and rice', cost: '?' },
			scene: { entities: production(true) }
		},
		{
			short: 'The costs',
			chapter: 'insight',
			title: 'What it cost',
			body: [
				'In Punjab and Haryana, rice and wheat grown back to back on tube wells pulled water out of the ground faster than rain put it back, and the <b>water table fell</b>. Heavy use of fertiliser and pesticide has polluted some soils and water.',
				'Thousands of traditional varieties were dropped for a few new ones, which narrowed the gene pool. Farmers without irrigation gained less. People still argue how to weigh these costs against the famines the new harvests helped prevent.'
			],
			changes: ['− chart', '+ ground with a well', '+ water table: earlier and later'],
			metrics: {
				problem: 'lodging',
				fix: 'semi-dwarf wheat and rice',
				cost: 'water, soil, variety'
			},
			scene: { entities: groundwater() }
		},
		{
			short: 'What next',
			chapter: 'explore',
			title: 'Newer answers',
			body: [
				'Breeders now aim at more than tonnes. <b>Biofortified</b> varieties, such as iron-rich pearl millet (bajra) bred in India, carry more nutrients in the grain.',
				'<b>Millets</b> such as bajra, ragi and jowar are returning to farms and kitchens because they grow with much less water than paddy; the UN named 2023 the International Year of Millets. Swaminathan, who died in 2023, was awarded the Bharat Ratna in 2024.'
			],
			changes: ['− groundwater picture', '+ table of newer answers'],
			metrics: {
				problem: 'lodging',
				fix: 'semi-dwarf wheat and rice',
				cost: 'water, soil, variety'
			},
			scene: { entities: next() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Tall wheat given nitrogen grows heavy ears and falls over: <b>lodging</b>.</li><li><b>Semi-dwarf</b> wheats (dwarfing genes from <b>Norin 10</b>, bred by <b>Borlaug</b>) and <b>IR8</b> rice stand up and put more into grain: a higher <b>harvest index</b>.</li><li>Wheat dwarfing genes cut the response to <b>gibberellin</b>; the rice gene cuts gibberellin made.</li><li><b>M. S. Swaminathan</b> led the work in India; NCERT: wheat 11 → 75 million tonnes, 1960–2000.</li><li>Costs: falling <b>groundwater</b>, overused chemicals, lost varieties. Now: biofortification and millets.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a cancer drug from a garden flower. Why do plants make such strong chemicals?'
			},
			changes: ['~ the harvest chart again'],
			metrics: {
				problem: 'lodging',
				fix: 'semi-dwarf wheat and rice',
				cost: 'water, soil, variety'
			},
			scene: { entities: production(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A farmer doubles the nitrogen fertiliser on an old tall wheat variety, and the harvest goes down. What is the most likely reason?',
			choices: [
				{ text: 'Nitrogen is poisonous to wheat' },
				{ text: 'The taller, heavier plants fell over (lodging)', correct: true },
				{ text: 'Nitrogen makes wheat stop flowering' },
				{ text: 'The plants made too much gibberellin to form grain' }
			],
			explain: 'Extra nitrogen made stems taller and ears heavier, so the crop lodged.'
		},
		{
			kind: 'number',
			question:
				'A wheat plant has 12 g of dry mass above the ground, of which 5.4 g is grain. What is its harvest index, as a decimal?',
			answer: 0.45,
			tolerance: 0.005,
			explain: 'Harvest index = grain ÷ total = $5.4 \\div 12 = 0.45$.'
		},
		{
			kind: 'choice',
			question: 'A semi-dwarf wheat plant is sprayed with gibberellin. What happens?',
			choices: [
				{ text: 'It grows as tall as an old variety' },
				{ text: 'It dies' },
				{ text: 'It grows little taller, because it responds less to gibberellin', correct: true }
			],
			explain: 'The Rht genes reduce the response to gibberellin, so adding more has little effect.'
		},
		{
			kind: 'choice',
			question: 'Which statement about the Green Revolution is accurate?',
			choices: [
				{ text: 'New seeds alone raised yields, without irrigation or fertiliser' },
				{ text: 'It had no environmental costs' },
				{
					text: 'It raised harvests greatly, but helped deplete groundwater in parts of Punjab',
					correct: true
				},
				{ text: 'It increased the number of crop varieties farmers grew' }
			],
			explain:
				'The gains were large, but they depended on water and chemicals, and fewer varieties were grown.'
		}
	]
};

export default lesson;
