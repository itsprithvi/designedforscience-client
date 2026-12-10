import type { Entity } from '@dfs/engine';
import { leafSection, plant, stoma } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 08, c4-and-cam.
 *
 * Facts (NCERT Class 11 "Photosynthesis in Higher Plants", 13.9–13.10;
 * Campbell ch. 10; Raven): RuBisCO can bind O2 as well as CO2. With O2,
 * RuBP gives one 3-PGA and one phosphoglycolate (2 C); salvaging it (in
 * peroxisomes and mitochondria) releases CO2 and uses ATP. NCERT: in
 * photorespiration there is no synthesis of sugars or of ATP; CO2 is
 * released and ATP used. It rises when stomata close (CO2 in the leaf
 * falls, O2 builds up) and with temperature (Campbell). C4 (Hatch–Slack)
 * pathway: in mesophyll cells PEP (3 C) + CO2 → oxaloacetic acid (OAA,
 * 4 C) by PEP carboxylase (PEPcase), which does not react with O2; OAA →
 * malic or aspartic acid, moved to bundle-sheath cells, decarboxylated to
 * CO2 + pyruvic acid (3 C); CO2 enters the Calvin cycle; pyruvate returns
 * to the mesophyll and PEP is regenerated, using ATP. NCERT: mesophyll
 * cells lack RuBisCO; bundle-sheath cells are rich in RuBisCO and lack
 * PEPcase. Kranz anatomy: large bundle-sheath cells in a wreath round the
 * veins, many chloroplasts, thick walls impervious to gases, no
 * intercellular spaces. C4 plants: maize, sorghum, sugarcane; higher
 * temperature optimum, little photorespiration. CAM (Crassulacean acid
 * metabolism; pineapple, cacti, Bryophyllum, a member of the
 * Crassulaceae): stomata open at night, CO2 fixed by PEPcase and stored as
 * malic acid in the vacuole; by day stomata close and malic acid releases
 * CO2 for the Calvin cycle in the same cell. C4 separates the steps in
 * space, CAM in time. The morning sourness of Bryophyllum leaves was
 * recorded in India in the early 1800s; the lesson states only that the
 * sap is more acidic at dawn than at dusk.
 *
 * The pineapple, Kranz section, two-cell C4 diagram and CAM cell are
 * drawn from generic shapes.
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

// ── Step 1: heat ────────────────────────────────────────────────────────────
function opening(): Entities {
	const out: Entities = {
		sun: circle(60, 60, 30, { tone: 'given', filled: true }),
		maize: plant(150, 220, 'monocot', { s: 0.75, flower: true }),
		wheat: plant(300, 270, 'monocot', { s: 0.5, flower: true }),
		mT: text(150, 418, 'maize', { size: 16, tone: 'result' }),
		wT: text(300, 418, 'wheat', { size: 16, tone: 'result' }),
		pBody: polygon(ell(520, 330, 52, 72), { tone: 'given', fill: 0.45, width: 2 }),
		pT: text(520, 424, 'pineapple', { size: 16, tone: 'given' }),
		st: stoma(690, 120, { open: 0, s: 0.4 }),
		stT: text(690, 196, 'stomata shut by day', { size: 15, tone: 'muted' })
	};
	for (let i = 0; i < 7; i++) {
		const a = ((i - 3) * 16 * Math.PI) / 180;
		out[`cr${i}`] = segment(
			520,
			258,
			Math.round(520 + Math.sin(a) * 90),
			Math.round(258 - Math.cos(a) * 90),
			{
				tone: 'result',
				width: 4
			}
		);
	}
	for (let i = 0; i < 4; i++) {
		out[`d${i}`] = segment(476, 290 + i * 26, 564, 310 + i * 26, { tone: 'given', width: 1.2 });
		out[`e${i}`] = segment(476, 310 + i * 26, 564, 290 + i * 26, { tone: 'given', width: 1.2 });
	}
	out.q = text(560, 60, 'Two ways to beat the heat', { size: 20, tone: 'unknown' });
	return out;
}

// ── Step 2: RuBisCO’s two partners ──────────────────────────────────────────
function twoPartners(): Entities {
	return {
		rub: rect(300, 50, 200, 60, { tone: 'given', fill: 0.2, width: 2 }),
		rubT: text(400, 80, 'RuBisCO + RuBP', { size: 18 }),
		l: segment(350, 112, 200, 190, { tone: 'result', width: 3, arrow: 'end' }),
		lT: text(230, 140, '+ CO₂', { size: 18, tone: 'result', anchor: 'end' }),
		r: segment(450, 112, 600, 190, { tone: 'error', width: 3, arrow: 'end' }),
		rT: text(570, 140, '+ O₂', { size: 18, tone: 'error', anchor: 'start' }),
		a1: text(190, 220, '2 × 3-PGA', { size: 20, tone: 'result' }),
		a2: text(190, 256, 'on into the Calvin cycle', { size: 15, bold: false }),
		a3: text(190, 282, 'sugar is made', { size: 16, tone: 'result' }),
		b1: text(610, 220, '1 × 3-PGA + phosphoglycolate', { size: 17, tone: 'error' }),
		b2: text(610, 256, 'salvaging the 2-carbon piece', { size: 15, bold: false }),
		b3: text(610, 280, 'uses ATP and releases CO₂', { size: 15, bold: false }),
		b4: text(610, 306, 'no sugar, no ATP made', { size: 16, tone: 'error' }),
		name: text(610, 350, 'photorespiration', { size: 22, tone: 'error' }),
		note: text(400, 410, 'Which one RuBisCO grabs depends on how much of each gas is around', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 3: a hot, dry afternoon ────────────────────────────────────────────
function hotDay(): Entities {
	return {
		ls: leafSection(240, 230, { stomaOpen: 0.1 }),
		stP: segment(340, 316, 340, 362, { tone: 'ink', width: 1.5 }),
		stT: text(340, 382, 'stoma nearly closed', { size: 16 }),
		sun: circle(60, 60, 26, { tone: 'given', filled: true }),
		info: panel(
			510,
			90,
			265,
			[
				'Stomata close to save water',
				'CO₂ in the leaf runs down',
				'O₂ from the light reactions',
				'builds up',
				'Heat makes RuBisCO grab',
				'O₂ more often'
			],
			{ title: 'Hot, dry afternoon', size: 16, lineH: 32 }
		),
		res: text(640, 400, 'more photorespiration', { size: 18, tone: 'error' })
	};
}

// ── Step 4: Kranz anatomy ───────────────────────────────────────────────────
const KX = 260;
const KY = 225;

function kranz(): Entities {
	const out: Entities = {
		xy: circle(KX - 12, KY - 10, 16, { tone: 'blue', filled: true }),
		ph: circle(KX + 14, KY + 14, 14, { tone: 'given', filled: true })
	};
	for (let i = 0; i < 10; i++) {
		const a = (i / 10) * Math.PI * 2;
		const x = Math.round(KX + Math.cos(a) * 66);
		const y = Math.round(KY + Math.sin(a) * 66);
		out[`bs${i}`] = circle(x, y, 27, { tone: 'result', filled: true });
		for (let k = 0; k < 4; k++)
			out[`bs${i}c${k}`] = circle(x - 10 + (k % 2) * 20, y - 8 + Math.floor(k / 2) * 16, 4, {
				tone: 'result',
				filled: true
			});
	}
	for (let i = 0; i < 16; i++) {
		const a = (i / 16) * Math.PI * 2 + 0.2;
		const x = Math.round(KX + Math.cos(a) * 126);
		const y = Math.round(KY + Math.sin(a) * 126);
		out[`m${i}`] = circle(x, y, 20, { tone: 'teal' });
		out[`m${i}c`] = circle(x, y, 4, { tone: 'result', filled: true });
	}
	// Pointers: bundle-sheath cell 0 at (326, 225); mesophyll cell 15 at
	// angle 2π·15/16 + 0.2 ≈ (385, 220); the vein at (260, 225).
	Object.assign(out, {
		bsP: segment(330, 200, 470, 120, { tone: 'ink', width: 1.5 }),
		bsT: text(480, 110, 'bundle sheath: large cells,', {
			size: 16,
			tone: 'result',
			anchor: 'start'
		}),
		bsT2: text(480, 134, 'many chloroplasts, thick walls', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		mP: segment(405, 228, 470, 250, { tone: 'ink', width: 1.5 }),
		mT: text(480, 250, 'mesophyll cells round them', { size: 16, tone: 'teal', anchor: 'start' }),
		vP: segment(255, 225, 470, 360, { tone: 'ink', width: 1.5 }),
		vT: text(480, 360, 'vein: xylem and phloem', { size: 16, tone: 'blue', anchor: 'start' }),
		k: text(620, 60, 'Kranz = wreath', { size: 20 })
	});
	return out;
}

// ── Steps 5–6: the C4 pathway ───────────────────────────────────────────────
function c4(why: boolean): Entities {
	const out: Entities = {
		mes: rect(30, 80, 330, 310, { tone: 'teal', fill: 0.05, width: 2.5 }),
		mesT: text(195, 412, 'mesophyll cell', { size: 16, tone: 'teal' }),
		bs: rect(440, 80, 330, 310, { tone: 'result', fill: why ? 0.15 : 0.05, width: 2.5 }),
		bsT: text(605, 412, 'bundle-sheath cell', { size: 16, tone: 'result' }),
		co2: segment(200, 34, 200, 150, { tone: 'error', width: 3, arrow: 'end' }),
		co2T: text(214, 44, 'CO₂ from the air', { size: 15, tone: 'error', anchor: 'start' }),
		pep: text(110, 300, 'PEP (3C)', { size: 17 }),
		up: segment(110, 280, 180, 180, { tone: 'teal', width: 3, arrow: 'end' }),
		enz: text(48, 230, 'PEP carboxylase', { size: 14, tone: 'teal', anchor: 'start' }),
		oaa: text(200, 166, 'OAA (4C)', { size: 17, tone: 'teal' }),
		toMal: segment(250, 166, 290, 166, { tone: 'teal', width: 3, arrow: 'end' }),
		mal: text(310, 200, 'malic acid (4C)', { size: 15, tone: 'teal' }),
		across: segment(330, 166, 500, 166, { tone: 'teal', width: 4, arrow: 'end' }),
		release: text(560, 130, 'releases CO₂', { size: 15, tone: 'error' }),
		cc: circle(640, 200, 50, { tone: 'given', filled: true }),
		ccT: text(640, 192, 'Calvin', { size: 15 }),
		ccT2: text(640, 212, 'cycle', { size: 15 }),
		toCC: segment(520, 176, 586, 194, { tone: 'error', width: 3, arrow: 'end' }),
		rub: text(640, 272, 'RuBisCO is here', { size: 15, tone: 'given' }),
		sug: segment(690, 220, 744, 272, { tone: 'muted', width: 3, arrow: 'end' }),
		sugT: text(752, 298, 'sugar', { size: 15, anchor: 'end' }),
		pyr: text(560, 340, 'pyruvic acid (3C)', { size: 15 }),
		down: segment(510, 186, 530, 320, { tone: 'muted', width: 2, arrow: 'end' }),
		back: segment(470, 340, 200, 320, { tone: 'muted', width: 3, arrow: 'end' }),
		atp: text(300, 352, 'ATP used to remake PEP', { size: 14, tone: 'accent' })
	};
	if (why) {
		out.why1 = text(605, 100, 'CO₂ concentrated here', { size: 15, tone: 'error' });
		out.why2 = text(195, 100, 'no RuBisCO here', { size: 15, tone: 'teal' });
	}
	return out;
}

// ── Steps 7–8: CAM ──────────────────────────────────────────────────────────
function cam(night: boolean): Entities {
	const level = night ? 150 : 320;
	return {
		sky: circle(70, 70, 28, { tone: night ? 'muted' : 'given', filled: true }),
		skyT: text(110, 76, night ? 'night' : 'day', {
			size: 18,
			tone: night ? 'muted' : 'given',
			anchor: 'start'
		}),
		st: stoma(110, 260, { open: night ? 1 : 0, s: 0.45 }),
		stT: text(110, 340, night ? 'stomata open' : 'stomata shut', {
			size: 15,
			tone: night ? 'result' : 'muted'
		}),
		cellW: rect(230, 50, 520, 360, { tone: 'result', fill: 0.04, width: 2.5 }),
		vac: rect(260, 110, 210, 260, { tone: 'blue', fill: 0.06, width: 2 }),
		acid: polygon([262, level, 468, level, 468, 368, 262, 368], {
			tone: 'error',
			fill: 0.3,
			width: 0
		}),
		vacT: text(365, 94, 'vacuole', { size: 15, tone: 'blue' }),
		acidT: text(365, 390, night ? 'malic acid piles up' : 'malic acid used up', {
			size: 15,
			tone: 'error'
		}),
		inA: segment(170, 230, night ? 290 : 240, 230, {
			tone: 'error',
			width: night ? 3 : 0.5,
			arrow: 'end',
			alpha: night ? 1 : 0
		}),
		f1: text(610, 110, night ? 'CO₂ + PEP' : 'malic acid', { size: 17 }),
		f2: text(610, 150, night ? '→ OAA → malic acid' : '→ CO₂ released', { size: 17 }),
		f3: text(610, 190, night ? '(PEP carboxylase)' : '→ Calvin cycle → sugar', {
			size: 15,
			bold: false
		}),
		arr: segment(night ? 520 : 470, 240, night ? 474 : 540, 240, {
			tone: 'error',
			width: 3,
			arrow: 'end'
		}),
		sum: text(610, 320, night ? 'Fix CO₂ in the cool night' : 'Make sugar with light,', {
			size: 16,
			tone: 'result'
		}),
		sum2: text(610, 346, night ? 'when little water is lost' : 'with stomata closed', {
			size: 16,
			tone: 'result'
		})
	};
}

// ── Step 9: compare ─────────────────────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			30,
			50,
			[
				['', 'C3', 'C4', 'CAM'],
				['First CO₂ acceptor', 'RuBP', 'PEP', 'PEP'],
				['First stable product', '3-PGA (3C)', 'OAA (4C)', 'OAA (4C)'],
				['Two steps kept apart', 'not apart', 'in space', 'in time'],
				['Stomata open', 'by day', 'by day', 'mostly at night'],
				['Photorespiration', 'high in heat', 'very low', 'low'],
				['Examples', 'wheat, rice', 'maize, sugarcane', 'pineapple, cacti']
			],
			{ colW: [200, 160, 180, 200], rowH: 50, header: true, size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'c4-and-cam',
	title: 'C4 and CAM: photosynthesis in the heat',
	summary:
		'In an Indian summer, maize and sugarcane race ahead of wheat, while a pineapple keeps its pores shut all day. Both have found ways round a flaw in the enzyme that fixes carbon.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['calvin-cycle', 'stomatal-control'],
	metrics: [],
	goals: [
		{ text: 'Explain photorespiration and why heat makes it worse', step: 3 },
		{ text: 'Describe Kranz anatomy and the C4 pathway', step: 5 },
		{ text: 'Describe how CAM plants separate the steps in time', step: 8 },
		{ text: 'Compare C3, C4 and CAM plants', step: 9 }
	],
	steps: [
		{
			short: 'Beat the heat',
			chapter: 'problem',
			title: 'Maize races ahead; a pineapple shuts its pores',
			body: [
				'In a hot Indian summer, maize and sugarcane keep growing fast, while wheat is a cool-season crop that struggles in the same heat. Meanwhile a pineapple in full sun keeps most of its stomata closed all day.',
				'A plant with closed stomata cannot take in carbon dioxide, so how does the pineapple feed? And what do maize and sugarcane do that wheat does not? Both answers start with a weakness in RuBisCO.'
			],
			changes: ['+ maize and wheat in the sun', '+ a pineapple with its stomata shut'],
			scene: { entities: opening() }
		},
		{
			short: 'RuBisCO’s flaw',
			chapter: 'explore',
			title: 'RuBisCO also grabs oxygen',
			body: [
				'RuBisCO evolved when the air held far more carbon dioxide and almost no oxygen. It can join RuBP to <b>oxygen</b> as well as to carbon dioxide.',
				'With oxygen, RuBP gives only one 3-PGA and a two-carbon compound, phosphoglycolate. Salvaging that piece uses ATP and gives off carbon dioxide that had already been fixed. No sugar and no ATP are made. This wasteful path is <b>photorespiration</b>.'
			],
			changes: ['− plants', '+ RuBisCO with CO₂ on one side, O₂ on the other'],
			scene: { entities: twoPartners() }
		},
		{
			short: 'Hot and dry',
			chapter: 'explore',
			title: 'Why heat makes it worse',
			body: [
				'On a hot, dry afternoon a leaf partly closes its stomata to save water. Carbon dioxide inside runs down while oxygen from the light reactions builds up, so RuBisCO grabs oxygen more often.',
				'Heat adds to it: as temperature rises, RuBisCO picks oxygen more readily. So C3 plants such as wheat and rice lose more of their fixed carbon to photorespiration just when it is hottest.'
			],
			changes: [
				'− RuBisCO diagram',
				'+ a leaf with nearly closed stomata',
				'+ what happens inside'
			],
			scene: { entities: hotDay() }
		},
		{
			short: 'Kranz anatomy',
			chapter: 'explore',
			title: 'C4 leaves have a wreath round each vein',
			body: [
				'Cut across a maize leaf and you see something a wheat leaf lacks. Each vein is wrapped in a ring of large <b>bundle-sheath cells</b>, packed with chloroplasts, with thick walls that gases pass through poorly and no air spaces between them. Mesophyll cells sit around them.',
				'This ring-within-a-ring is called <b>Kranz anatomy</b>, from the German for “wreath”. It lets the leaf split photosynthesis between two kinds of cell.'
			],
			changes: ['− leaf section', '+ a vein, its bundle sheath and the mesophyll around it'],
			scene: { entities: kranz() }
		},
		{
			short: 'The C4 pathway',
			chapter: 'derive',
			title: 'The C4 pathway: fix first, then pump',
			body: [
				'In the <b>mesophyll</b>, carbon dioxide is fixed not by RuBisCO but by <b>PEP carboxylase</b>, which joins it to PEP (3 C) to make <b>oxaloacetic acid</b> (OAA, 4 C). This is the first stable product, so these are <b>C4 plants</b>. OAA becomes malic acid (or aspartic acid).',
				'The four-carbon acid moves into the <b>bundle-sheath</b> cells and releases its carbon dioxide there, where RuBisCO runs the ordinary Calvin cycle. The leftover pyruvic acid (3 C) goes back to remake PEP, which costs ATP. Hatch and Slack worked this out in the 1960s.'
			],
			changes: [
				'− Kranz section',
				'+ a mesophyll cell and a bundle-sheath cell',
				'+ the four-carbon shuttle between them'
			],
			scene: { entities: c4(false) }
		},
		{
			short: 'Why it works',
			chapter: 'insight',
			title: 'A carbon dioxide pump for RuBisCO',
			body: [
				'PEP carboxylase does not react with oxygen and grabs carbon dioxide even when little is left in the leaf. The shuttle then piles carbon dioxide up inside the bundle sheath, far above the level in air, and the thick walls stop it leaking away.',
				'Surrounded by carbon dioxide, RuBisCO rarely meets oxygen, so <b>photorespiration almost disappears</b>. C4 plants can photosynthesise fast in heat and bright light with their stomata partly closed. The price is the extra ATP for remaking PEP, which is why C4 gives little advantage in cool, dim places.'
			],
			changes: [
				'~ the bundle sheath highlighted',
				'+ where CO₂ is concentrated and where RuBisCO is missing'
			],
			scene: { entities: c4(true) }
		},
		{
			short: 'CAM at night',
			chapter: 'explore',
			title: 'CAM plants: buy carbon dioxide at night',
			body: [
				'Pineapple, cacti and <i>Bryophyllum</i> use a different trick. They open their stomata at <b>night</b>, when it is cooler and less water evaporates. PEP carboxylase fixes carbon dioxide into OAA, which becomes <b>malic acid</b>, stored in the large vacuole.',
				'The name, <b>Crassulacean acid metabolism</b> (CAM), comes from the stonecrop family, the Crassulaceae, to which <i>Bryophyllum</i> belongs. Its leaf sap is clearly more acidic at dawn than at dusk.'
			],
			changes: ['− C4 cells', '+ a CAM cell at night: stomata open, acid filling the vacuole'],
			scene: { entities: cam(true) }
		},
		{
			short: 'CAM by day',
			chapter: 'explore',
			title: 'By day: stomata shut, acid used',
			body: [
				'At sunrise the stomata close and stay mostly closed. The malic acid comes out of the vacuole and releases its carbon dioxide inside the same cell, where RuBisCO and the Calvin cycle turn it into sugar using the day’s ATP and NADPH.',
				'So the pineapple feeds with its pores shut. The cost is that a vacuole can hold only so much acid, so CAM plants usually grow slowly, but they lose very little water.'
			],
			changes: [
				'~ day: stomata close',
				'~ the acid in the vacuole drains',
				'+ CO₂ released to the Calvin cycle'
			],
			scene: { entities: cam(false) }
		},
		{
			short: 'C3, C4, CAM',
			chapter: 'insight',
			title: 'Three strategies side by side',
			body: [
				'All three end in the same Calvin cycle with RuBisCO. C4 plants keep the first fixation and the Calvin cycle apart <b>in space</b> (two cell types); CAM plants keep them apart <b>in time</b> (night and day).',
				'Neither is simply “better”. C3 plants do well where it is cool and moist; C4 plants win in heat and bright sun; CAM plants survive where water is scarce.'
			],
			changes: ['− CAM cell', '+ a table comparing C3, C4 and CAM'],
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>RuBisCO can fix oxygen instead of CO₂: <b>photorespiration</b>, which wastes carbon and ATP and makes no sugar.</li><li>It is worse when stomata close and when it is hot.</li><li><b>C4 plants</b> (maize, sugarcane, sorghum): PEP carboxylase fixes CO₂ into OAA in mesophyll cells; the 4-carbon acid carries it to the <b>bundle sheath</b> (<b>Kranz anatomy</b>), where the Calvin cycle runs.</li><li>C4 nearly removes photorespiration but costs extra ATP.</li><li><b>CAM plants</b> (pineapple, cacti, <i>Bryophyllum</i>) fix CO₂ at night into malic acid and use it by day with stomata closed.</li><li>C4 separates the steps in space; CAM in time.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what limits how fast any plant can photosynthesise, and why greenhouse growers buy carbon dioxide.'
			},
			changes: ['~ the comparison table again'],
			scene: { entities: compare() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In a C4 plant, which enzyme first fixes carbon dioxide from the air?',
			choices: [
				{ text: 'RuBisCO, in the bundle-sheath cells' },
				{ text: 'PEP carboxylase, in the mesophyll cells', correct: true },
				{ text: 'ATP synthase, in the thylakoids' },
				{ text: 'RuBisCO, in the mesophyll cells' }
			],
			explain:
				'PEP carboxylase in the mesophyll makes the 4-carbon OAA; RuBisCO works later, in the bundle sheath.'
		},
		{
			kind: 'choice',
			question:
				'Someone measures the sap of a cactus at dawn and again in the late afternoon. What do they find?',
			choices: [
				{ text: 'It is more acidic at dawn', correct: true },
				{ text: 'It is more acidic in the afternoon' },
				{ text: 'There is no difference' }
			],
			explain: 'CAM plants store CO₂ as malic acid overnight and use it up during the day.'
		},
		{
			kind: 'choice',
			question: 'Why does photorespiration increase on a hot, dry afternoon in a rice field?',
			choices: [
				{ text: 'Rice switches to respiring only in the afternoon' },
				{ text: 'Light splits more carbon dioxide in strong sun' },
				{ text: 'Stomata close, so CO₂ falls and O₂ builds up inside the leaf', correct: true }
			],
			explain:
				'With less CO₂ and more O₂ around it, and higher temperature, RuBisCO binds oxygen more often.'
		},
		{
			kind: 'choice',
			question: 'What is the first stable product of carbon fixation in a CAM plant?',
			choices: [
				{ text: '3-PGA' },
				{ text: 'Glucose' },
				{ text: 'Pyruvic acid' },
				{ text: 'Oxaloacetic acid', correct: true }
			],
			explain: 'Like C4 plants, CAM plants fix CO₂ with PEP carboxylase into the 4-carbon OAA.'
		}
	]
};

export default lesson;
