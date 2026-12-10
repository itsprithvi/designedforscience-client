import type { Entity } from '@dfs/engine';
import { organelle } from '@dfs/kit-bio-2d';
import { arc, circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 08, aerobic-respiration.
 *
 * Facts (NCERT Class 11 "Respiration in Plants", 14.4–14.7; Campbell ch. 9):
 * complete oxidation of glucose releases about 2870 kJ/mol (686 kcal/mol),
 * the same whether burned or respired (Campbell). Link reaction in the
 * matrix (pyruvic dehydrogenase, Mg2+): pyruvic acid + CoA + NAD+ →
 * acetyl CoA + CO2 + NADH + H+. Krebs (citric acid, TCA) cycle in the
 * matrix (Hans Krebs): acetyl (2 C) + OAA (4 C) + H2O → citric acid (6 C)
 * (citrate synthase); isocitrate; two decarboxylations to α-ketoglutaric
 * acid (5 C) and succinyl-CoA (4 C); succinyl-CoA → succinic acid makes
 * GTP (substrate-level phosphorylation), which gives ATP; succinate →
 * fumarate (FAD → FADH2) → malate → OAA (NAD+ → NADH). Per turn: 3 NADH,
 * 1 FADH2, 1 ATP (via GTP), 2 CO2. Per glucose (two pyruvic acid): link
 * 2 NADH, 2 CO2; Krebs 6 NADH, 2 FADH2, 2 ATP, 4 CO2. ETS on the inner
 * membrane: complex I (NADH dehydrogenase) → ubiquinone → complex III
 * (cytochrome bc1) → cytochrome c (on the outer face of the inner
 * membrane) → complex IV (cytochrome c oxidase, with cytochromes a, a3 and
 * copper) → O2, forming water; FADH2 enters at complex II. Complex V = ATP
 * synthase (F0 in the membrane, F1 in the matrix). Cyanide blocks complex
 * IV. NCERT: NADH gives 3 ATP, FADH2 2 ATP, and with its stated
 * assumptions "a net gain of 38 ATP". Campbell / A Level: about 2.5 and
 * 1.5 ATP per NADH and FADH2 (protons per ATP not whole numbers; some
 * proton-motive force used to move ADP, Pi and ATP; cytoplasmic NADH
 * enters by shuttles worth 1.5 or 2.5): about 30–32 ATP, roughly 34 % of
 * the energy of glucose (Campbell). RQ = CO2 evolved / O2 consumed:
 * carbohydrate 1.0; tripalmitin 2C51H98O6 + 145 O2 → 102 CO2 + 98 H2O,
 * RQ = 102/145 ≈ 0.7; protein about 0.9 (NCERT). Amphibolic pathway: fats
 * enter as glycerol (→ PGAL) and fatty acids (→ acetyl CoA); proteins as
 * amino acids at several points; intermediates are also withdrawn to
 * build fatty acids and amino acids (NCERT).
 *
 * The flame, staircase, cycle, membrane and hub diagram are drawn from
 * generic shapes; complex sizes and H⁺ counts are illustrative.
 */

type Entities = Record<string, Entity>;

function carbons(
	id: string,
	cx: number,
	y: number,
	n: number,
	tone: 'ink' | 'given' | 'accent' | 'muted' = 'ink'
): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++)
		out[`${id}${i}`] = circle(Math.round(cx + (i - (n - 1) / 2) * 22), y, 9, {
			tone,
			filled: true
		});
	return out;
}

// ── Step 1: a flame and a staircase ─────────────────────────────────────────
function flame(): Entities {
	const steps: number[] = [];
	let y = 110;
	let x = 470;
	steps.push(x, y);
	for (let i = 0; i < 7; i++) {
		x += 40;
		steps.push(x, y);
		y += 36;
		steps.push(x, y);
	}
	return {
		axis: segment(60, 380, 60, 90, { tone: 'muted', width: 2, arrow: 'end' }),
		axisT: text(70, 76, 'energy', { size: 15, tone: 'muted', anchor: 'start' }),
		top: segment(80, 110, 760, 110, { tone: 'muted', width: 1, dashed: true }),
		topT: text(110, 96, 'glucose + oxygen', { size: 15, anchor: 'start' }),
		bot: segment(80, 362, 760, 362, { tone: 'muted', width: 1, dashed: true }),
		botT: text(110, 384, 'carbon dioxide + water', { size: 15, anchor: 'start' }),
		drop: segment(250, 116, 250, 356, { tone: 'error', width: 8, arrow: 'end' }),
		fire: polygon([170, 250, 180, 214, 192, 232, 202, 200, 212, 240, 210, 250], {
			tone: 'error',
			fill: 0.5,
			width: 1.5
		}),
		dropT: text(330, 180, 'burning:', { size: 16, tone: 'error' }),
		dropT2: text(330, 204, 'all at once,', { size: 15, bold: false }),
		dropT3: text(330, 226, 'as heat and light', { size: 15, bold: false }),
		stairs: polygon(steps, { tone: 'accent', open: true, width: 3, fill: 0 }),
		stT: text(620, 70, 'respiring: many small steps', { size: 16, tone: 'accent' }),
		q: text(400, 420, 'About 2870 kJ per mole of glucose either way', { size: 15, bold: false })
	};
}

// ── Step 2: the link reaction ───────────────────────────────────────────────
function link(): Entities {
	return {
		m: organelle(300, 150, 'mitochondrion', { s: 0.75, labels: ['matrix'] }),
		...carbons('py', 150, 300, 3, 'ink'),
		pyT: text(150, 330, 'pyruvic acid (3C)', { size: 15 }),
		arr: segment(220, 300, 420, 300, { tone: 'muted', width: 3, arrow: 'end' }),
		coa: text(320, 280, '+ CoA, NAD⁺', { size: 15 }),
		enz: text(320, 324, 'pyruvic dehydrogenase', { size: 14, bold: false }),
		...carbons('ac', 480, 300, 2, 'given'),
		acT: text(480, 330, 'acetyl CoA (2C)', { size: 15, tone: 'given' }),
		co2: segment(320, 300, 320, 380, { tone: 'muted', width: 2, arrow: 'end' }),
		co2T: text(320, 400, 'CO₂ + NADH', { size: 15, tone: 'muted' }),
		x2: text(640, 300, '× 2 per glucose', { size: 17, tone: 'accent' }),
		where: text(560, 120, 'in the matrix', { size: 17, tone: 'accent' })
	};
}

// ── Steps 3–4: the Krebs cycle ──────────────────────────────────────────────
const KX = 284;
const KY = 235;
const KR = 130;
function kAt(deg: number, r = KR): [number, number] {
	const a = (deg * Math.PI) / 180;
	return [Math.round(KX + Math.cos(a) * r), Math.round(KY - Math.sin(a) * r)];
}
const NODES: [string, number, string][] = [
	['oaa', 90, 'oxaloacetic acid (4C)'],
	['cit', 30, 'citric acid (6C)'],
	['akg', -30, 'α-ketoglutaric acid (5C)'],
	['suc', -90, 'succinyl-CoA (4C)'],
	['sca', -150, 'succinic acid (4C)'],
	['mal', 150, 'malic acid (4C)']
];
const YIELDS: [
	number,
	number,
	string,
	'start' | 'middle' | 'end',
	'unknown' | 'accent' | 'teal'
][] = [
	[110, 10, 'NADH + CO₂', 'end', 'unknown'],
	[8, 80, 'NADH + CO₂', 'start', 'unknown'],
	[-8, 80, 'ATP (via GTP)', 'end', 'accent'],
	[-106, 10, 'FADH₂', 'start', 'teal'],
	[-40, -80, 'NADH', 'middle', 'unknown']
];

function krebs(yields: boolean): Entities {
	const out: Entities = {};
	for (let i = 0; i < 6; i++) {
		const from = NODES[i]![1] - 8;
		const to = NODES[i]![1] - 52;
		out[`arc${i}`] = arc(KX, KY, KR, from, to, { tone: 'accent', arrow: true });
	}
	for (const [id, deg, name] of NODES) {
		const [x, y] = kAt(deg);
		out[id] = circle(x, y, 8, { tone: 'accent', filled: true });
		const right = Math.cos((deg * Math.PI) / 180) > 0.1;
		const left = Math.cos((deg * Math.PI) / 180) < -0.1;
		const [lx, ly] = kAt(deg, KR + (left || right ? 16 : 22));
		out[`${id}T`] = text(lx, deg === 90 ? ly - 4 : deg === -90 ? ly + 8 : ly, name, {
			size: 14,
			anchor: right ? 'start' : left ? 'end' : 'middle'
		});
	}
	out.acIn = segment(KX + 60, 40, KX + 14, KY - KR - 6, { tone: 'given', width: 3, arrow: 'end' });
	out.acInT = text(KX + 70, 40, 'acetyl CoA (2C) joins in', {
		size: 15,
		tone: 'given',
		anchor: 'start'
	});
	out.name = text(KX, yields ? KY - 34 : KY, yields ? 'per turn' : 'Krebs cycle', { size: 17 });
	if (yields) {
		YIELDS.forEach(([dx, dy, t, anchor, tone], i) => {
			out[`y${i}`] = text(KX + dx, KY + dy, t, { size: 14, tone, anchor });
		});
		out.tbl = table(
			598,
			140,
			[
				['Per glucose', ''],
				['NADH', '6'],
				['FADH₂', '2'],
				['ATP', '2'],
				['CO₂', '4']
			],
			{ colW: [116, 60], rowH: 38, header: true, size: 16 }
		);
	}
	return out;
}

// ── Steps 5–6: the electron transport chain ────────────────────────────────
const MT = 190;
const MB = 250;
function hplus(n: number, top: boolean): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const x = Math.round(40 + ((i * 0.618) % 1) * 560);
		const y = top
			? Math.round(58 + ((i * 0.41) % 1) * 40)
			: Math.round(296 + ((i * 0.41) % 1) * 40);
		out[`h${i}`] = text(x, y, 'H⁺', { size: 14, tone: 'error' });
	}
	return out;
}

function ets(synthase: boolean): Entities {
	const box = (
		id: string,
		x: number,
		w: number,
		label: string,
		tone: 'accent' | 'teal' | 'given' = 'accent'
	) => ({
		[id]: rect(x, MT - 14, w, 88, { tone, fill: 0.3, width: 2 }),
		[`${id}T`]: text(x + w / 2, 220, label, { size: 16 })
	});
	const out: Entities = {
		ims: rect(20, 40, 760, MT - 40, { tone: 'muted', fill: 0.04, width: 0 }),
		imsT: text(770, 56, 'intermembrane space', { size: 15, tone: 'muted', anchor: 'end' }),
		mat: rect(20, MB, 760, 180, { tone: 'accent', fill: 0.06, width: 0 }),
		matT: text(770, 418, 'matrix', { size: 15, tone: 'accent', anchor: 'end' }),
		m1: rect(20, MT, 760, 8, { tone: 'accent', fill: 0.5, width: 0 }),
		m2: rect(20, MB - 8, 760, 8, { tone: 'accent', fill: 0.5, width: 0 }),
		...box('c1', 60, 80, 'I'),
		...box('c2', 170, 60, 'II', 'teal'),
		q: circle(270, 222, 14, { tone: 'given', filled: true }),
		qT: text(270, 222, 'Q', { size: 14 }),
		...box('c3', 310, 80, 'III'),
		cc: circle(420, 172, 14, { tone: 'given', filled: true }),
		ccT: text(420, 172, 'c', { size: 14 }),
		...box('c4', 450, 80, 'IV'),
		nadh: text(100, 360, 'NADH', { size: 16, tone: 'unknown' }),
		nA: segment(100, 344, 100, 266, { tone: 'unknown', width: 3, arrow: 'end' }),
		fad: text(200, 390, 'FADH₂', { size: 16, tone: 'teal' }),
		fA: segment(200, 374, 200, 266, { tone: 'teal', width: 3, arrow: 'end' }),
		e: segment(142, 236, 446, 236, { tone: 'unknown', width: 2.5, dashed: true, arrow: 'end' }),
		eT: text(300, 276, 'electrons', { size: 14, tone: 'unknown' }),
		o2: segment(490, 266, 490, 330, { tone: 'blue', width: 3, arrow: 'end' }),
		o2T: text(490, 356, '$\\ce{O2 + 4H+ + 4e- -> 2H2O}$', { size: 15, tone: 'blue' }),
		p1: segment(100, 170, 100, 120, { tone: 'error', width: 3, arrow: 'end' }),
		p3: segment(350, 170, 350, 120, { tone: 'error', width: 3, arrow: 'end' }),
		p4: segment(490, 170, 490, 120, { tone: 'error', width: 3, arrow: 'end' }),
		pT: text(225, 140, 'H⁺ pumped out', { size: 15, tone: 'error' }),
		...hplus(synthase ? 14 : 10, true)
	};
	if (synthase)
		Object.assign(out, {
			f0: rect(626, MT - 4, 48, 68, { tone: 'given', fill: 0.4, width: 2 }),
			stalk: rect(642, 254, 16, 36, { tone: 'given', fill: 0.5, width: 1.5 }),
			f1: circle(650, 316, 28, { tone: 'given', filled: true }),
			back: segment(650, 140, 650, 292, { tone: 'error', width: 4, arrow: 'end' }),
			vT: text(650, 128, 'V: ATP synthase', { size: 15, tone: 'given' }),
			atp: text(650, 372, 'ADP + P → ATP', { size: 16, tone: 'accent' })
		});
	return out;
}

// ── Steps 7–8: the balance sheets ───────────────────────────────────────────
function ncert(): Entities {
	return {
		t: table(
			40,
			50,
			[
				['Stage', 'ATP made directly', 'NADH', 'FADH₂', 'ATP (NCERT)'],
				['Glycolysis', '2', '2', '–', '2 + 6 = 8'],
				['Link reaction', '–', '2', '–', '6'],
				['Krebs cycle', '2', '6', '2', '2 + 18 + 4 = 24'],
				['Total', '4', '10', '2', '38']
			],
			{ colW: [150, 170, 90, 90, 220], rowH: 46, header: true, size: 16, highlightRow: 4 }
		),
		rule: text(400, 320, 'NCERT counts each NADH as 3 ATP and each FADH₂ as 2 ATP', { size: 17 }),
		rule2: text(400, 356, 'and assumes NADH from glycolysis enters the mitochondrion', {
			size: 15,
			bold: false
		}),
		rule3: text(400, 380, 'and nothing is drawn off for other uses', { size: 15, bold: false })
	};
}

function modern(): Entities {
	return {
		t: table(
			40,
			50,
			[
				['Stage', 'NCERT', 'Modern estimate'],
				['Glycolysis (2 ATP + 2 NADH)', '8', '5 to 7'],
				['Link reaction (2 NADH)', '6', '5'],
				['Krebs (2 ATP, 6 NADH, 2 FADH₂)', '24', '20'],
				['Total', '38', 'about 30 to 32']
			],
			{ colW: [320, 130, 270], rowH: 46, header: true, size: 16, highlightRow: 4 }
		),
		r1: text(400, 310, 'about 2.5 ATP per NADH, 1.5 per FADH₂', { size: 18, tone: 'accent' }),
		r2: text(400, 346, 'NADH from glycolysis is worth 1.5 or 2.5, depending on how it enters', {
			size: 15,
			bold: false
		}),
		r3: text(400, 382, 'NEET follows NCERT (38); Campbell and A Level use about 30–32', {
			size: 16,
			tone: 'result'
		})
	};
}

// ── Step 9: respiratory quotient ────────────────────────────────────────────
function rq(): Entities {
	return {
		def: text(400, 70, 'RQ = CO₂ given out ÷ O₂ taken in', { size: 22, tone: 'accent' }),
		t: table(
			60,
			110,
			[
				['Fuel', 'Example', 'CO₂ ÷ O₂', 'RQ'],
				['carbohydrate', 'glucose', '6 ÷ 6', '1.0'],
				['fat', 'tripalmitin', '102 ÷ 145', 'about 0.7'],
				['protein', '–', '–', 'about 0.9']
			],
			{ colW: [170, 170, 190, 150], rowH: 48, header: true, size: 17 }
		),
		eq: text(400, 340, '$\\ce{2C51H98O6 + 145O2 -> 102CO2 + 98H2O}$', { size: 18 }),
		note: text(400, 390, 'Fats are low in oxygen, so they need more O₂ per CO₂ made', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 10: amphibolic ─────────────────────────────────────────────────────
function amphibolic(): Entities {
	const box = (
		id: string,
		x: number,
		y: number,
		w: number,
		label: string,
		tone: 'given' | 'accent' | 'teal' | 'unknown' | 'result'
	) => ({
		[id]: rect(x - w / 2, y - 20, w, 40, { tone, fill: 0.15, width: 2 }),
		[`${id}T`]: text(x, y, label, { size: 15, tone })
	});
	return {
		...box('glu', 330, 60, 170, 'glucose', 'given'),
		...box('g3p', 330, 150, 170, 'PGAL (G3P)', 'given'),
		...box('pyr', 330, 230, 170, 'pyruvic acid', 'given'),
		...box('acc', 330, 310, 170, 'acetyl CoA', 'accent'),
		...box('kr', 330, 395, 170, 'Krebs cycle', 'accent'),
		d1: segment(330, 82, 330, 128, { tone: 'muted', width: 2.5, arrow: 'end' }),
		d2: segment(330, 172, 330, 208, { tone: 'muted', width: 2.5, arrow: 'end' }),
		d3: segment(330, 252, 330, 288, { tone: 'muted', width: 2.5, arrow: 'end' }),
		d4: segment(330, 332, 330, 373, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...box('fat', 110, 110, 130, 'fats', 'teal'),
		gl: segment(150, 132, 240, 150, { tone: 'teal', width: 2.5, arrow: 'end' }),
		glT: text(170, 160, 'glycerol', { size: 14, tone: 'teal', anchor: 'end' }),
		fa: segment(110, 132, 240, 304, { tone: 'teal', width: 2.5, arrow: 'both' }),
		faT: text(130, 260, 'fatty acids', { size: 14, tone: 'teal', anchor: 'end' }),
		...box('pro', 610, 110, 150, 'proteins', 'unknown'),
		aa: text(610, 170, 'amino acids enter at', { size: 14, tone: 'unknown' }),
		aa2: text(610, 190, 'several points', { size: 14, tone: 'unknown' }),
		p1: segment(560, 206, 420, 230, { tone: 'unknown', width: 2.5, arrow: 'both' }),
		p2: segment(570, 210, 420, 310, { tone: 'unknown', width: 2.5, arrow: 'both' }),
		p3: segment(580, 214, 420, 390, { tone: 'unknown', width: 2.5, arrow: 'both' }),
		both: text(640, 330, 'two-way arrows:', { size: 15 }),
		both2: text(640, 354, 'broken down for energy,', { size: 14, bold: false }),
		both3: text(640, 376, 'or built up from parts', { size: 14, bold: false })
	};
}

const lesson: LessonInput = {
	id: 'aerobic-respiration',
	title: 'The Krebs cycle and the electron transport chain',
	summary:
		'A cell gets as much energy from a spoonful of sugar as a flame does, yet it never catches fire. Follow pyruvic acid into the mitochondrion and count the ATP, the NCERT way and the modern way.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['glycolysis-and-fermentation'],
	metrics: [],
	goals: [
		{ text: 'Describe the link reaction and the Krebs cycle', step: 4 },
		{ text: 'Explain how the electron transport chain and ATP synthase make ATP', step: 6 },
		{ text: 'Count 38 ATP the NCERT way and explain the modern 30–32', step: 8 },
		{ text: 'Calculate a respiratory quotient', step: 9 },
		{ text: 'Explain why respiration is called amphibolic', step: 10 }
	],
	steps: [
		{
			short: 'No fire',
			chapter: 'problem',
			title: 'The same energy as a flame, but no fire',
			body: [
				'Set fire to sugar and it burns with a hot flame, turning into carbon dioxide and water. Your cells, and a plant’s, turn glucose into exactly the same products and release exactly the same total energy: about 2870 kJ for every mole of glucose.',
				'Yet a leaf never gets hot enough to scorch. <b>How can a cell release that much energy without burning, and keep much of it as ATP?</b>'
			],
			changes: ['+ an energy scale', '+ burning: one big drop', '+ respiring: a staircase'],
			scene: { entities: flame() }
		},
		{
			short: 'Link reaction',
			chapter: 'derive',
			title: 'Into the mitochondrion: the link reaction',
			body: [
				'With oxygen present, the two pyruvic acid molecules from glycolysis enter the <b>matrix</b> of a mitochondrion. There the enzyme complex <b>pyruvic dehydrogenase</b> removes one carbon as carbon dioxide and joins the rest to coenzyme A.',
				'The result is <b>acetyl CoA</b> (2 C), with one NADH made along the way: pyruvic acid + CoA + NAD⁺ → acetyl CoA + CO₂ + NADH. This happens twice per glucose.'
			],
			changes: ['− flame and staircase', '+ a mitochondrion', '+ pyruvic acid → acetyl CoA + CO₂'],
			scene: { entities: link() }
		},
		{
			short: 'Krebs cycle',
			chapter: 'derive',
			title: 'The Krebs cycle: two carbons in, two out',
			body: [
				'Acetyl CoA hands its two carbons to <b>oxaloacetic acid</b> (OAA, 4 C), making <b>citric acid</b> (6 C). Over the next steps two carbons leave as carbon dioxide, through α-ketoglutaric acid (5 C) and the 4-carbon acids, until OAA is made again, ready for the next acetyl group.',
				'Hans Krebs worked out this cycle in 1937; it is also called the <b>citric acid cycle</b> or <b>TCA cycle</b>. It runs in the mitochondrial matrix.'
			],
			changes: ['− link reaction', '+ the Krebs cycle with the carbon count of each acid'],
			scene: { entities: krebs(false) }
		},
		{
			short: 'What it yields',
			chapter: 'derive',
			title: 'What each turn yields',
			body: [
				'The cycle makes little ATP directly: one per turn, through GTP. Its real product is loaded carriers. Each turn makes <b>3 NADH</b> and <b>1 FADH₂</b>, and gives off <b>2 CO₂</b>.',
				'Two turns per glucose give 6 NADH, 2 FADH₂, 2 ATP and 4 CO₂. Add the 2 CO₂ from the link reaction and all six carbons of glucose have left as carbon dioxide. The energy is now held in the carriers.'
			],
			changes: ['+ NADH, FADH₂, ATP and CO₂ at each step', '+ the totals per glucose'],
			scene: { entities: krebs(true) }
		},
		{
			short: 'Electron transport',
			chapter: 'derive',
			title: 'The electron transport chain',
			body: [
				'On the <b>inner membrane</b> sits a chain of protein complexes. NADH hands its electrons to <b>complex I</b>; FADH₂ hands its to <b>complex II</b>. The electrons pass through ubiquinone (Q), <b>complex III</b>, cytochrome c and <b>complex IV</b>.',
				'At the end, complex IV gives them to <b>oxygen</b>, which picks up H⁺ and becomes <b>water</b>. On the way, complexes I, III and IV use the energy to pump H⁺ out of the matrix into the space between the membranes.'
			],
			callout: {
				kind: 'concept',
				text: 'This is where the oxygen you breathe, and a plant takes in, is used: as the final electron acceptor.'
			},
			changes: [
				'− cycle',
				'+ the inner membrane with complexes I–IV',
				'+ H⁺ pumped out, oxygen made into water'
			],
			scene: { entities: ets(false) }
		},
		{
			short: 'ATP synthase',
			chapter: 'insight',
			title: 'Chemiosmosis again, and why there is no fire',
			body: [
				'H⁺ flows back into the matrix through <b>ATP synthase</b> (complex V), which makes ATP, just as in the chloroplast. Making ATP this way, powered by electrons passing to oxygen, is <b>oxidative phosphorylation</b>, and it makes most of the cell’s ATP.',
				'Here is the answer to the flame. The energy is released in many small steps, each passing electrons a little lower, so much of it is caught as ATP and the rest leaks away as gentle warmth. Block one step, as the poison cyanide does at complex IV, and the whole chain stops.'
			],
			changes: ['+ ATP synthase', '+ H⁺ flowing back, ATP made in the matrix'],
			scene: { entities: ets(true) }
		},
		{
			short: 'NCERT: 38',
			chapter: 'derive',
			title: 'The NCERT count: 38 ATP',
			body: [
				'NCERT counts each NADH as worth <b>3 ATP</b> and each FADH₂ as <b>2 ATP</b> through the chain. It assumes the NADH from glycolysis also reaches the chain, and that no intermediate is drawn off for building other molecules.',
				'Adding it up: 4 ATP made directly, 10 NADH × 3 = 30, 2 FADH₂ × 2 = 4. Total: a net gain of <b>38 ATP</b> per glucose, against 2 from fermentation.'
			],
			callout: {
				kind: 'tip',
				text: 'For NEET and CBSE exams, use NCERT’s figure of 38 ATP.'
			},
			changes: ['− membrane', '+ NCERT’s balance sheet'],
			scene: { entities: ncert() }
		},
		{
			short: 'Modern: 30–32',
			chapter: 'insight',
			title: 'Why newer books say about 30–32',
			body: [
				'Later measurements showed that the chain does not give whole numbers of ATP. About 10 H⁺ are pumped per NADH, and making one ATP and moving it out of the mitochondrion uses about 4 H⁺. So NADH is worth about <b>2.5 ATP</b> and FADH₂ about <b>1.5</b>.',
				'NADH made in the cytoplasm also has to be passed into the mitochondrion by a shuttle, which in some cells delivers it at the lower value. Campbell and A Level therefore give <b>about 30–32 ATP</b>, roughly a third (about 34 %) of the energy in glucose; the rest is released as heat.'
			],
			changes: ['~ the table adds the modern estimate'],
			scene: { entities: modern() }
		},
		{
			short: 'RQ',
			chapter: 'explore',
			title: 'Respiratory quotient: which fuel is burning?',
			body: [
				'Compare the carbon dioxide given out with the oxygen taken in. This ratio, volume for volume, is the <b>respiratory quotient</b> (RQ). For glucose, 6 CO₂ are made for 6 O₂ used, so RQ = 1.0.',
				'Fats contain little oxygen, so they need more oxygen to burn: for tripalmitin, RQ = 102 ÷ 145 ≈ <b>0.7</b>. Proteins give about <b>0.9</b>. So measuring the RQ of germinating seeds tells you whether they are burning stored starch or oil.'
			],
			changes: ['− balance sheets', '+ RQ of carbohydrate, fat and protein'],
			scene: { entities: rq() }
		},
		{
			short: 'Amphibolic',
			chapter: 'insight',
			title: 'A pathway that breaks down and builds up',
			body: [
				'Respiration is not only for glucose. Fats are split into glycerol, which joins glycolysis as PGAL, and fatty acids, which are cut into acetyl CoA. Proteins are broken into amino acids, which enter at several points, as pyruvic acid, acetyl CoA or Krebs-cycle acids.',
				'The same molecules are also drawn off to <b>build</b>: acetyl CoA to make fatty acids, Krebs acids to make amino acids. Because it both breaks down (catabolism) and builds up (anabolism), NCERT calls respiration an <b>amphibolic</b> pathway.'
			],
			changes: ['− RQ table', '+ fats and proteins feeding in, with two-way arrows'],
			scene: { entities: amphibolic() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Link reaction</b> (matrix): pyruvic acid → acetyl CoA + CO₂ + NADH, twice per glucose.</li><li><b>Krebs cycle</b> (matrix): acetyl CoA + OAA → citric acid → … → OAA; per turn 3 NADH, 1 FADH₂, 1 ATP, 2 CO₂.</li><li><b>Electron transport chain</b> (inner membrane): complexes I–IV pass electrons to <b>oxygen</b>, making water and pumping H⁺; <b>ATP synthase</b> makes ATP (oxidative phosphorylation).</li><li>ATP per glucose: <b>38</b> in NCERT (NADH = 3, FADH₂ = 2); about <b>30–32</b> in newer texts (NADH ≈ 2.5, FADH₂ ≈ 1.5).</li><li><b>RQ</b> = CO₂ out ÷ O₂ in: carbohydrate 1.0, fat about 0.7, protein about 0.9.</li><li>Respiration is <b>amphibolic</b>: it breaks down and builds up.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: how cells divide, and how traits are inherited.'
			},
			changes: ['~ the electron transport chain again'],
			scene: { entities: ets(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the role of oxygen in aerobic respiration?',
			choices: [
				{ text: 'It joins carbon to make carbon dioxide in the Krebs cycle' },
				{ text: 'It accepts electrons at the end of the electron transport chain', correct: true },
				{ text: 'It splits glucose in glycolysis' },
				{ text: 'It is turned directly into ATP' }
			],
			explain:
				'Oxygen is the final electron acceptor at complex IV and becomes water; the CO₂ comes from the link reaction and the Krebs cycle.'
		},
		{
			kind: 'number',
			question:
				'Using NCERT’s values (NADH = 3 ATP, FADH₂ = 2 ATP), how many ATP come from one turn of the Krebs cycle, counting the carriers it makes and its own ATP?',
			answer: 12,
			explain:
				'One turn makes 3 NADH (9 ATP), 1 FADH₂ (2 ATP) and 1 ATP directly: $9 + 2 + 1 = 12$.'
		},
		{
			kind: 'choice',
			question:
				'Germinating castor seeds, which store oil, are found to have an RQ of about 0.7. What does this suggest?',
			choices: [
				{ text: 'They are respiring stored starch' },
				{ text: 'They are respiring without oxygen' },
				{ text: 'They are respiring stored fat', correct: true }
			],
			explain:
				'Fats need more oxygen per carbon dioxide made, giving an RQ of about 0.7; carbohydrate gives 1.0.'
		},
		{
			kind: 'choice',
			question:
				'Why do Campbell and A Level give about 30–32 ATP per glucose instead of NCERT’s 38?',
			choices: [
				{ text: 'Plants make less ATP than animals' },
				{
					text: 'NADH and FADH₂ yield about 2.5 and 1.5 ATP, and moving NADH and ATP costs energy',
					correct: true
				},
				{ text: 'The Krebs cycle makes fewer NADH than NCERT says' },
				{ text: 'Glycolysis uses 4 ATP rather than 2' }
			],
			explain:
				'The counts of carriers are the same; the newer figure uses measured, non-whole ATP yields per carrier and the cost of transport.'
		}
	]
};

export default lesson;
