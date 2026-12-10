import type { Entity } from '@dfs/engine';
import { burner, glass } from '@dfs/kit-chem-2d';
import { leaf, plant } from '@dfs/kit-bio-2d';
import { panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 03, testing-for-starch.
 * Method as in NCERT Class 10 "Life Processes" (Activities 6.1, 6.2: plant
 * kept in the dark for about three days; variegated leaf; potassium
 * hydroxide to absorb CO2) and IGCSE 0610 (destarch for about 48 h; boil;
 * hot ethanol in a water bath; rinse; iodine; soda lime absorbs CO2).
 * Ethanol boils at about 78 °C, so a beaker of hot water is enough.
 * Iodine solution is orange-brown and turns blue-black with starch.
 *
 * Leaves, bags, tile and dropper are drawn from generic shapes; glassware
 * and the burner come from the chemistry kit.
 */

type Entities = Record<string, Entity>;
type Proven = { light: string; chlorophyll: string; co2: string };
const NONE: Proven = { light: '?', chlorophyll: '?', co2: '?' };

/** A leaf outline (tip up) centred on (x, y): `h` tall, `w` wide. */
function leafShape(x: number, y: number, h: number, w: number, k = 1): number[] {
	const pts: number[] = [];
	const n = 14;
	for (let i = 0; i <= n; i++) {
		const t = i / n;
		const half = w * k * 0.5 * Math.sin(Math.PI * t) ** 0.8 * (1 - 0.25 * t);
		pts.push(Math.round(x + half), Math.round(y + (h / 2) * k - h * k * t));
	}
	for (let i = n - 1; i > 0; i--) {
		const t = i / n;
		const half = w * k * 0.5 * Math.sin(Math.PI * t) ** 0.8 * (1 - 0.25 * t);
		pts.push(Math.round(x - half), Math.round(y + (h / 2) * k - h * k * t));
	}
	return pts;
}

/** A small leaf blade pointing from (x0, y0) to (x1, y1). */
function blade(x0: number, y0: number, x1: number, y1: number, w: number): number[] {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	const nx = -dy / len;
	const ny = dx / len;
	const side: [number, number, number][] = [];
	for (let i = 0; i <= 8; i++) {
		const t = i / 8;
		side.push([x0 + dx * t, y0 + dy * t, w * Math.sin(Math.PI * t)]);
	}
	const pts: number[] = [];
	for (const [x, y, h] of side) pts.push(Math.round(x + nx * h), Math.round(y + ny * h));
	for (const [x, y, h] of [...side].reverse())
		pts.push(Math.round(x - nx * h), Math.round(y - ny * h));
	return pts;
}

const BLUE_BLACK = { tone: 'ink' as const, fill: 0.85, width: 2 };
const BROWN = { tone: 'given' as const, fill: 0.55, width: 2 };

// ── Step 1 ──────────────────────────────────────────────────────────────────
function question(): Entities {
	return {
		lf: leaf(170, 215, 'simple', { s: 0.9 }),
		bottle: glass('jar', 340, 360, { w: 64, h: 96, fill: 0.7, liquid: 'given', liquidAlpha: 0.8 }),
		bottleT: text(340, 386, 'iodine solution', { size: 15 }),
		need: panel(470, 120, 290, ['light?', 'chlorophyll?', 'carbon dioxide?'], {
			title: 'Does a leaf need…',
			size: 20,
			lineH: 44
		})
	};
}

// ── Step 2: the iodine test ─────────────────────────────────────────────────
function iodineTest(): Entities {
	return {
		bottle: glass('jar', 120, 330, { w: 64, h: 96, fill: 0.7, liquid: 'given', liquidAlpha: 0.8 }),
		bottleT: text(120, 356, 'iodine solution', { size: 15 }),
		bottleT2: text(120, 380, 'orange-brown', { size: 15, tone: 'given', bold: false }),
		tile: rect(270, 230, 170, 110, { tone: 'muted', fill: 0.06, width: 2 }),
		drop1: polygon(blade(330, 285, 380, 285, 18), BROWN),
		tileT: text(355, 370, 'on a white tile', { size: 16 }),
		tileT2: text(355, 394, 'stays orange-brown', { size: 15, bold: false }),
		slice: polygon(
			[520, 230, 600, 216, 680, 230, 712, 285, 680, 340, 600, 354, 520, 340, 488, 285],
			{ tone: 'given', fill: 0.2, width: 2 }
		),
		drop2: polygon(blade(570, 285, 630, 285, 22), BLUE_BLACK),
		sliceT: text(600, 370, 'on a cut potato', { size: 16 }),
		sliceT2: text(600, 394, 'turns blue-black: starch', { size: 15, bold: false }),
		top: text(400, 110, 'Iodine turns blue-black only where there is starch', { size: 19 })
	};
}

// ── Step 3: destarching ─────────────────────────────────────────────────────
function destarch(): Entities {
	return {
		box: rect(90, 50, 300, 370, { tone: 'ink', fill: 0.18, width: 3 }),
		p: plant(240, 252, 'dicot', { s: 0.72, flower: false }),
		dark: text(240, 76, 'In the dark, 2–3 days', { size: 17 }),
		why: panel(
			430,
			120,
			340,
			[
				'No light: no new starch is made',
				'The leaves use up the starch they had',
				'Starch found later must be new'
			],
			{ title: 'Destarching', size: 16 }
		)
	};
}

// ── Step 4: preparing the leaf ──────────────────────────────────────────────
function method(): Entities {
	const pale = { tone: 'muted' as const, fill: 0.15, width: 1.5 };
	return {
		h1: text(110, 80, '1  Boil', { size: 17 }),
		d1: text(110, 104, 'about a minute', { size: 14, bold: false }),
		b1: glass('beaker', 110, 280, { w: 110, h: 110, fill: 0.6, liquid: 'blue', bubbles: 6 }),
		l1: polygon(blade(85, 255, 135, 238, 10), { tone: 'result', fill: 0.4, width: 1.5 }),
		f1: burner('bunsen', 110, 408, { flame: 0.4 }),
		h2: text(300, 80, '2  Warm ethanol', { size: 17 }),
		d2: text(300, 104, 'tube in hot water,', { size: 14, bold: false }),
		d2b: text(300, 122, 'flame off', { size: 14, bold: false }),
		b2: glass('beaker', 300, 380, { w: 130, h: 120, fill: 0.6, liquid: 'blue' }),
		t2: glass('tube', 300, 368, { w: 34, h: 190, fill: 0.45, liquid: 'result', liquidAlpha: 0.5 }),
		l2: polygon(blade(300, 350, 300, 300, 8), pale),
		h3: text(490, 80, '3  Rinse', { size: 17 }),
		d3: text(490, 104, 'warm water softens it', { size: 14, bold: false }),
		b3: glass('beaker', 490, 380, { w: 110, h: 110, fill: 0.6, liquid: 'blue' }),
		l3: polygon(blade(465, 350, 515, 330, 10), pale),
		h4: text(680, 80, '4  Add iodine', { size: 17 }),
		d4: text(680, 104, 'on a white tile', { size: 14, bold: false }),
		tile: rect(615, 300, 130, 80, { tone: 'muted', fill: 0.06, width: 2 }),
		l4: polygon(blade(640, 345, 720, 335, 16), pale),
		drop: polygon([680, 200, 688, 216, 680, 224, 672, 216], {
			tone: 'given',
			fill: 0.8,
			width: 1.5
		}),
		pipette: rect(674, 150, 12, 46, { tone: 'muted', fill: 0.1, width: 1.5 })
	};
}

// ── Steps 5–7: before and after ─────────────────────────────────────────────
type Exp = 'chlorophyll' | 'light' | 'co2';

/** One "before → after" pair for an experiment. */
function experiment(kind: Exp): Entities {
	const L = 200;
	const R = 560;
	const y = 225;
	const out: Entities = {
		arrow: segment(300, y, 450, y, { tone: 'muted', width: 3, arrow: 'end' }),
		arrowT: text(375, y - 24, kind === 'co2' ? 'a few hours of light' : 'light, then test', {
			size: 15,
			bold: false
		})
	};
	if (kind === 'chlorophyll') {
		out.bOut = polygon(leafShape(L, y, 250, 150), { tone: 'muted', fill: 0.08, width: 2 });
		out.bIn = polygon(leafShape(L, y + 8, 250, 150, 0.6), {
			tone: 'result',
			fill: 0.55,
			width: 1.5
		});
		out.bT = text(L, 382, 'green centre, white edges', { size: 15 });
		out.aOut = polygon(leafShape(R, y, 250, 150), BROWN);
		out.aIn = polygon(leafShape(R, y + 8, 250, 150, 0.6), BLUE_BLACK);
		out.aT = text(R, 382, 'only the green part has starch', { size: 15 });
	} else if (kind === 'light') {
		out.bOut = polygon(leafShape(L, y, 250, 150), { tone: 'result', fill: 0.45, width: 2 });
		out.foil = rect(L - 85, y - 18, 170, 36, { tone: 'muted', fill: 0.75, width: 1.5 });
		out.bT = text(L, 382, 'a strip of foil on both sides', { size: 15 });
		out.aOut = polygon(leafShape(R, y, 250, 150), BLUE_BLACK);
		out.aStrip = polygon([R - 68, y - 18, R + 68, y - 18, R + 68, y + 18, R - 68, y + 18], {
			tone: 'given',
			fill: 0.9,
			width: 0
		});
		out.aT = text(R, 382, 'no starch where light was blocked', { size: 15 });
	} else {
		const bag = { tone: 'muted' as const, fill: 0.04, width: 2, dashed: true };
		const k = 0.75;
		out.arrow = segment(375, y - 15, 455, y - 15, { tone: 'muted', width: 3, arrow: 'end' });
		out.arrowT = text(415, y - 40, 'light', { size: 15, bold: false });
		out.bagA = polygon(leafShape(130, y - 30, 190, 160, k), bag);
		out.bOut = polygon(leafShape(130, y - 30, 130, 80, k), {
			tone: 'result',
			fill: 0.45,
			width: 2
		});
		out.lime = rect(100, y + 50, 60, 20, { tone: 'muted', fill: 0.5, width: 1.5 });
		out.bT = text(130, y + 100, 'with soda lime', { size: 15 });
		out.bT2 = text(130, y + 124, 'no carbon dioxide', { size: 14, bold: false });
		out.bagB = polygon(leafShape(290, y - 30, 190, 160, k), bag);
		out.cOut = polygon(leafShape(290, y - 30, 130, 80, k), {
			tone: 'result',
			fill: 0.45,
			width: 2
		});
		out.cT = text(290, y + 100, 'without: control', { size: 15 });
		out.cT2 = text(290, y + 124, 'has carbon dioxide', { size: 14, bold: false });
		out.aOut = polygon(leafShape(550, y - 30, 130, 80, k), BROWN);
		out.aT = text(550, y + 100, 'orange-brown', { size: 15 });
		out.aT2 = text(550, y + 124, 'no starch', { size: 14, bold: false });
		out.dOut = polygon(leafShape(700, y - 30, 130, 80, k), BLUE_BLACK);
		out.dT = text(700, y + 100, 'blue-black', { size: 15 });
		out.dT2 = text(700, y + 124, 'starch made', { size: 14, bold: false });
	}
	return out;
}

// ── Step 8: controls ────────────────────────────────────────────────────────
function controls(): Entities {
	return {
		t: table(
			30,
			80,
			[
				['Testing', 'Part without it', 'Control: part with it', 'Result'],
				['chlorophyll', 'white edge', 'green centre', 'only green: starch'],
				['light', 'under the foil', 'leaf in light', 'only lit part: starch'],
				['carbon dioxide', 'bag + soda lime', 'bag without', 'only with CO₂: starch']
			],
			{ colW: [150, 180, 200, 210], rowH: 50, header: true, size: 16 }
		),
		note: text(400, 370, 'Each pair differs in one thing only', { size: 19 }),
		note2: text(400, 400, 'Same plant, same time, same test: so that one thing must be the cause', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	const k = 0.6;
	return {
		r1Out: polygon(leafShape(150, 210, 250, 150, k), BROWN),
		r1In: polygon(leafShape(150, 215, 250, 150, k * 0.6), BLUE_BLACK),
		r1T: text(150, 330, 'needs chlorophyll', { size: 17 }),
		r2Out: polygon(leafShape(400, 210, 250, 150, k), BLUE_BLACK),
		r2Strip: polygon([355, 199, 445, 199, 445, 221, 355, 221], {
			tone: 'given',
			fill: 0.9,
			width: 0
		}),
		r2T: text(400, 330, 'needs light', { size: 17 }),
		r3Out: polygon(leafShape(650, 210, 250, 150, k), BROWN),
		r3T: text(650, 330, 'needs carbon dioxide', { size: 17 }),
		r3T2: text(650, 356, '(leaf kept without it)', { size: 14, bold: false }),
		key: text(400, 404, 'blue-black = starch made; orange-brown = none', { size: 16 })
	};
}

const lesson: LessonInput = {
	id: 'testing-for-starch',
	title: 'Proving it: leaves, iodine and starch',
	summary:
		'You cannot see sugar being made inside a leaf, but you can see the starch it is stored as. With iodine, foil, a white-edged leaf and a sealed bag, prove what photosynthesis needs.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['photosynthesis-basics'],
	metrics: [
		{ key: 'chlorophyll', label: 'Chlorophyll' },
		{ key: 'light', label: 'Light' },
		{ key: 'co2', label: 'Carbon dioxide' }
	],
	goals: [
		{ text: 'Describe the iodine test for starch', step: 2 },
		{ text: 'Explain why a plant is destarched first', step: 3 },
		{ text: 'Prepare a leaf for testing, safely', step: 4 },
		{ text: 'Show that light, chlorophyll and carbon dioxide are needed, with a control', step: 8 }
	],
	steps: [
		{
			short: 'Prove it',
			chapter: 'problem',
			title: 'How could you prove what a leaf needs?',
			body: [
				'The last lesson said a leaf needs light, chlorophyll and carbon dioxide to make food. That is a claim. <b>How could you test it yourself</b>, with a plant, a leaf and a bottle of iodine?',
				'The sugar a leaf makes is invisible, and it is used or moved away quickly. But a leaf stores some of it as starch, and starch is easy to detect.'
			],
			changes: ['+ a leaf', '+ a bottle of iodine', '+ three questions'],
			metrics: NONE,
			scene: { entities: question() }
		},
		{
			short: 'Iodine and starch',
			chapter: 'technique',
			title: 'The iodine test',
			body: [
				'Iodine solution is orange-brown. Drop it on something that contains <b>starch</b>, such as a cut potato or cooked rice, and it turns <b>blue-black</b>. Where there is no starch it stays orange-brown.',
				'So a leaf that has been making food will turn blue-black with iodine, and a leaf that has not will stay brown.'
			],
			callout: {
				kind: 'tip',
				text: 'Iodine stains skin and clothes. Use a dropper, and wash any splashes off with water.'
			},
			changes: ['− leaf', '+ a drop of iodine on a tile and on a potato'],
			metrics: NONE,
			scene: { entities: iodineTest() }
		},
		{
			short: 'Destarch first',
			chapter: 'technique',
			title: 'Start with a leaf that has no starch',
			body: [
				'A leaf picked from a sunny garden is already full of starch, so a blue-black result would prove nothing. First put the whole plant in a dark cupboard for <b>two to three days</b>.',
				'With no light it makes no new starch, and it uses up what it had. This is called <b>destarching</b>. Now any starch you find must have been made during your experiment.'
			],
			changes: ['− tile and potato', '+ a plant in a dark cupboard', '+ panel: why destarch'],
			metrics: NONE,
			scene: { entities: destarch() }
		},
		{
			short: 'Prepare the leaf',
			chapter: 'technique',
			title: 'Four steps before the iodine',
			body: [
				'A green leaf hides any colour change, and the membranes of its living cells keep iodine out. So: <b>boil</b> the leaf in water for about a minute to kill the cells and break their membranes; put it in <b>warm ethanol</b> to dissolve out the chlorophyll; <b>rinse</b> it in warm water to soften it again; then spread it on a white tile and add <b>iodine</b>.',
				'The leaf comes out of the ethanol pale, and the ethanol turns green.'
			],
			callout: {
				kind: 'warn',
				text: 'Ethanol catches fire very easily. Never heat it over a flame: stand the tube in a beaker of hot water with the flame turned off. Ethanol boils at about 78 °C, so hot water is enough.'
			},
			changes: ['− cupboard', '+ the four steps: boil, ethanol, rinse, iodine'],
			metrics: NONE,
			scene: { entities: method() }
		},
		{
			short: 'Chlorophyll',
			chapter: 'prove',
			title: 'Is chlorophyll needed? Use a two-coloured leaf',
			body: [
				'Some plants, such as croton or a variegated money plant, have leaves with green parts and white or cream parts. The white parts have no chlorophyll.',
				'Destarch the plant, give it a few hours of light, then test a leaf. Only the parts that were green turn blue-black. <b>Starch is made only where there is chlorophyll.</b>'
			],
			changes: ['− the four steps', '+ a two-coloured leaf, before and after the test'],
			metrics: { ...NONE, chlorophyll: 'needed' },
			scene: { entities: experiment('chlorophyll') }
		},
		{
			short: 'Light',
			chapter: 'prove',
			title: 'Is light needed? Cover part of a leaf',
			body: [
				'On a destarched plant, fix a strip of foil or black paper across one leaf, on both sides, while it stays on the plant. Leave the plant in the sun for several hours, then test that leaf.',
				'The uncovered parts turn blue-black. The strip that was covered stays orange-brown. <b>No light, no starch.</b>'
			],
			changes: ['~ the leaf now has a foil strip', '~ after: blue-black with a brown band'],
			metrics: { ...NONE, chlorophyll: 'needed', light: 'needed' },
			scene: { entities: experiment('light') }
		},
		{
			short: 'Carbon dioxide',
			chapter: 'prove',
			title: 'Is carbon dioxide needed? Take it away',
			body: [
				'Seal a leaf of a destarched plant in a clear plastic bag with some <b>soda lime</b>, which absorbs carbon dioxide from the air in the bag. Seal a second leaf in a bag without soda lime. Give the plant light for a few hours, then test both.',
				'The leaf without carbon dioxide stays orange-brown; the other turns blue-black. <b>No carbon dioxide, no starch.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'The NCERT version puts whole potted plants under glass jars, one with a dish of potassium hydroxide, which also absorbs carbon dioxide.'
			},
			changes: ['~ the leaves are now in bags', '+ soda lime in one bag'],
			metrics: { chlorophyll: 'needed', light: 'needed', co2: 'needed' },
			scene: { entities: experiment('co2') }
		},
		{
			short: 'Why controls',
			chapter: 'insight',
			title: 'Why every test needs a control',
			body: [
				'In each experiment, two leaves (or two parts of one leaf) were treated the same in every way <b>except one</b>. The part that kept that one thing is the <b>control</b>.',
				'Without a control, a brown leaf could mean anything: the test failed, the plant was ill, it was too cold. With one, only the missing factor can explain the difference.'
			],
			changes: ['− leaves', '+ table: each test and its control'],
			metrics: { chlorophyll: 'needed', light: 'needed', co2: 'needed' },
			scene: { entities: controls() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Iodine</b> turns from orange-brown to <b>blue-black</b> where there is <b>starch</b>.</li><li><b>Destarch</b> the plant first: two to three days in the dark.</li><li>Prepare the leaf: boil, warm <b>ethanol</b> in a water bath (never over a flame), rinse, then iodine.</li><li>A <b>variegated</b> leaf shows chlorophyll is needed; a foil strip shows light is needed; <b>soda lime</b> (or potassium hydroxide) shows carbon dioxide is needed.</li><li>Each test needs a <b>control</b> that differs in one thing only.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: carbon dioxide gets into a leaf through tiny doors. Why are they on the underside of a mango leaf, but the top of a lotus leaf?'
			},
			changes: ['− table', '+ the three results side by side'],
			metrics: { chlorophyll: 'needed', light: 'needed', co2: 'needed' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why is the plant kept in the dark for two to three days before the experiment?',
			choices: [
				{ text: 'To make the leaves softer for boiling' },
				{
					text: 'So that any starch found must have been made during the experiment',
					correct: true
				},
				{ text: 'To remove the chlorophyll from the leaves' },
				{ text: 'So that iodine can get into the leaf' }
			],
			explain:
				'Destarching uses up the starch already stored, so a blue-black result can only come from new starch.'
		},
		{
			kind: 'choice',
			question:
				'A student skips the ethanol step and adds iodine to a boiled green leaf. What goes wrong?',
			choices: [
				{ text: 'The iodine destroys the starch' },
				{ text: 'Nothing: ethanol only makes the leaf look nicer' },
				{ text: 'The green chlorophyll hides any blue-black colour', correct: true }
			],
			explain: 'Ethanol removes the chlorophyll, so the colour of the iodine is easy to see.'
		},
		{
			kind: 'choice',
			question:
				'A destarched plant with green-and-white leaves is left in sunlight, then a leaf is tested with iodine. Which parts turn blue-black?',
			choices: [
				{ text: 'The whole leaf' },
				{ text: 'Only the white parts' },
				{ text: 'No part of the leaf' },
				{ text: 'Only the parts that were green', correct: true }
			],
			explain: 'Only cells with chlorophyll can photosynthesise and store starch.'
		},
		{
			kind: 'choice',
			question: 'Why is the ethanol warmed in a beaker of hot water instead of over a flame?',
			choices: [
				{ text: 'Ethanol catches fire easily', correct: true },
				{ text: 'A flame would turn the ethanol into starch' },
				{ text: 'Ethanol only dissolves chlorophyll when it is cold' }
			],
			explain:
				'Ethanol is highly flammable, and it boils at about 78 °C, so hot water heats it enough.'
		}
	]
};

export default lesson;
