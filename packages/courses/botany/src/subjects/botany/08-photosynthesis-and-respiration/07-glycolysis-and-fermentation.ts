import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { organelle, plant } from '@dfs/kit-bio-2d';
import { circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 08, glycolysis-and-fermentation.
 *
 * Facts (NCERT Class 11 "Respiration in Plants", 14.2–14.3; Campbell ch. 9):
 * glycolysis (EMP pathway: Embden, Meyerhof, Parnas) runs in the cytoplasm
 * of all living organisms and needs no oxygen. Glucose is phosphorylated
 * twice (2 ATP used) to fructose-1,6-bisphosphate, which splits into
 * dihydroxyacetone phosphate (DHAP) and glyceraldehyde-3-phosphate
 * (G3P = PGAL, 3-phosphoglyceraldehyde); DHAP is converted to G3P. Each
 * G3P is oxidised (NAD+ → NADH + H+) to 1,3-bisphosphoglycerate, and ATP
 * is made at two steps (BPGA → PGA, PEP → pyruvic acid): 4 ATP made per
 * glucose, net 2 ATP, 2 NADH, 2 pyruvic acid. Without oxygen, NAD+ must be
 * regenerated: alcoholic fermentation (yeast; plant roots in waterlogged
 * soil) pyruvic acid → CO2 + acetaldehyde → ethanol, by pyruvic acid
 * decarboxylase and alcohol dehydrogenase; lactic acid fermentation
 * (some bacteria, e.g. Lactobacillus; animal muscle) pyruvic acid →
 * lactic acid by lactate dehydrogenase, no CO2. NCERT: less than 7 % of
 * the energy in glucose is released in fermentation; yeasts poison
 * themselves at about 13 % alcohol. NCERT Class 12 ("Microbes in Human
 * Welfare"): dosa and idli dough is fermented by bacteria and puffs up
 * because of CO2. The bacteria named in idli studies are lactic acid
 * bacteria, chiefly Leuconostoc mesenteroides, which is heterofermentative
 * (makes CO2 as well as lactic acid); yeasts also occur in many batters.
 *
 * Bowls, carbon chains, NAD+ tokens and the cell outline are drawn from
 * generic shapes and chem-kit beakers.
 */

type Entities = Record<string, Entity>;

/** A row of n carbon atoms centred on cx. */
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

function phos(id: string, x: number, y: number): Entities {
	return {
		[id]: circle(x, y, 10, { tone: 'accent', filled: true }),
		[`${id}T`]: text(x, y, 'P', { size: 14, tone: 'accent' })
	};
}

// ── Step 1: idli and waterlogged roots ─────────────────────────────────────
function opening(): Entities {
	return {
		b1: glass('beaker', 110, 330, {
			w: 140,
			h: 160,
			fill: 0.4,
			liquid: '#e8e0c8',
			liquidAlpha: 0.9
		}),
		b1T: text(110, 360, 'evening', { size: 16 }),
		b2: glass('beaker', 290, 330, {
			w: 140,
			h: 160,
			fill: 0.85,
			liquid: '#e8e0c8',
			liquidAlpha: 0.9,
			bubbles: 10,
			phase: 0.5
		}),
		b2T: text(290, 360, 'next morning', { size: 16 }),
		bT: text(200, 400, 'idli batter rises overnight', { size: 16, tone: 'given' }),
		p: plant(600, 210, 'dicot', { s: 0.6, flower: false }),
		flood: rect(480, 250, 240, 120, { tone: 'blue', fill: 0.25, width: 0 }),
		pT: text(600, 400, 'roots in waterlogged soil', { size: 16, tone: 'blue' }),
		q: text(400, 60, 'Two ways of living without oxygen', { size: 21, tone: 'unknown' })
	};
}

// ── Step 2: the map of respiration ──────────────────────────────────────────
function overview(): Entities {
	return {
		cellW: rect(30, 60, 740, 340, { tone: 'teal', fill: 0.05, width: 2.5 }),
		cellT: text(130, 386, 'cytoplasm', { size: 16, tone: 'teal' }),
		glu: text(120, 120, 'glucose', { size: 19, tone: 'given' }),
		g1: segment(120, 140, 120, 220, { tone: 'given', width: 3, arrow: 'end' }),
		gT: text(136, 180, 'glycolysis: no oxygen needed', {
			size: 15,
			tone: 'given',
			anchor: 'start'
		}),
		pyr: text(120, 246, '2 pyruvic acid', { size: 18 }),
		noO: segment(120, 268, 120, 330, { tone: 'muted', width: 3, arrow: 'end' }),
		noT: text(136, 310, 'no oxygen: fermentation', { size: 15, tone: 'muted', anchor: 'start' }),
		yesO: segment(200, 246, 420, 246, { tone: 'accent', width: 3, arrow: 'end' }),
		yesT: text(310, 226, 'with oxygen', { size: 15, tone: 'accent' }),
		m: organelle(580, 240, 'mitochondrion', { s: 0.9 }),
		mT: text(580, 345, 'mitochondrion: Krebs cycle and', { size: 15, tone: 'accent' }),
		mT2: text(580, 367, 'electron transport (next lesson)', { size: 15, tone: 'accent' })
	};
}

// ── Steps 3–4: glycolysis ───────────────────────────────────────────────────
function glycolysis(stage: 1 | 2): Entities {
	const out: Entities = {
		gluT: text(110, 70, 'glucose (6C)', { size: 16, anchor: 'end' }),
		...carbons('g', 230, 70, 6, 'given'),
		a1: segment(230, 86, 230, 124, { tone: 'muted', width: 3, arrow: 'end' }),
		a1T: text(250, 106, '2 ATP used', { size: 15, tone: 'accent', anchor: 'start' }),
		fbpT: text(110, 135, 'fructose', { size: 15, anchor: 'end' }),
		fbpT2: text(110, 155, 'bisphosphate', { size: 15, anchor: 'end' }),
		...carbons('f', 230, 145, 6, 'given'),
		...phos('fp1', 155, 145),
		...phos('fp2', 305, 145),
		s1: segment(200, 160, 150, 196, { tone: 'muted', width: 3, arrow: 'end' }),
		s2: segment(260, 160, 310, 196, { tone: 'muted', width: 3, arrow: 'end' }),
		...carbons('ta', 130, 215, 3, 'given'),
		...phos('tap', 87, 215),
		...carbons('tb', 330, 215, 3, 'given'),
		...phos('tbp', 373, 215),
		tT: text(230, 250, '2 × G3P (PGAL), 3C each', { size: 15 })
	};
	if (stage === 2) {
		Object.assign(out, {
			o1: segment(130, 262, 130, 330, { tone: 'muted', width: 3, arrow: 'end' }),
			o2: segment(330, 262, 330, 330, { tone: 'muted', width: 3, arrow: 'end' }),
			nad: text(230, 286, '2 NAD⁺ → 2 NADH', { size: 15, tone: 'unknown' }),
			atp: text(230, 312, '4 ATP made', { size: 15, tone: 'accent' }),
			...carbons('pa', 130, 350, 3, 'ink'),
			...carbons('pb', 330, 350, 3, 'ink'),
			pT: text(230, 384, '2 pyruvic acid, 3C each', { size: 16 })
		});
	}
	for (const k of Object.keys(out)) out[k] = { ...out[k]!, tx: 40 };
	out.info = panel(
		470,
		90,
		300,
		stage === 1
			? ['Spend 2 ATP to prime glucose', 'Split it into two', '3-carbon sugars']
			: ['ATP used: 2', 'ATP made: 4', 'Net gain: 2 ATP', 'Also: 2 NADH, 2 pyruvic acid'],
		{
			title: stage === 1 ? 'Investment' : 'Payoff',
			size: 16,
			lineH: 32,
			highlight: stage === 2 ? 2 : undefined
		}
	);
	return out;
}

// ── Step 5: the NAD⁺ problem ────────────────────────────────────────────────
function nadProblem(used: number): Entities {
	const out: Entities = {
		head: text(230, 70, 'The cell’s small stock of NAD⁺', { size: 17 }),
		key1: circle(110, 330, 14, { tone: 'unknown' }),
		key1T: text(132, 330, 'NAD⁺: empty carrier', { size: 15, anchor: 'start' }),
		key2: circle(110, 370, 14, { tone: 'unknown', filled: true }),
		key2T: text(132, 370, 'NADH: carrying hydrogen', { size: 15, anchor: 'start' }),
		info: panel(
			470,
			90,
			300,
			[
				'With oxygen: NADH unloads',
				'in the mitochondrion',
				'No oxygen: NAD⁺ runs out,',
				'glycolysis stops'
			],
			{
				title: 'Glycolysis needs NAD⁺',
				size: 16,
				lineH: 32,
				highlight: 2
			}
		)
	};
	for (let i = 0; i < 10; i++)
		out[`n${i}`] = circle(90 + (i % 5) * 70, 130 + Math.floor(i / 5) * 80, 24, {
			tone: 'unknown',
			filled: i < used
		});
	return out;
}

// ── Steps 6–7: two fermentations ────────────────────────────────────────────
function alcoholic(): Entities {
	return {
		pyrT: text(130, 110, 'pyruvic acid (3C)', { size: 16 }),
		...carbons('p', 130, 150, 3, 'ink'),
		a1: segment(200, 150, 330, 150, { tone: 'muted', width: 3, arrow: 'end' }),
		co2: segment(265, 150, 265, 70, { tone: 'muted', width: 3, arrow: 'end' }),
		co2T: text(265, 54, 'CO₂ (bubbles)', { size: 16, tone: 'blue' }),
		e1: text(265, 180, 'pyruvic acid decarboxylase', { size: 14, bold: false }),
		accT: text(400, 110, 'acetaldehyde (2C)', { size: 16 }),
		...carbons('ac', 400, 150, 2, 'ink'),
		a2: segment(440, 150, 570, 150, { tone: 'muted', width: 3, arrow: 'end' }),
		e2: text(505, 180, 'alcohol dehydrogenase', { size: 14, bold: false }),
		nad: text(505, 210, 'NADH → NAD⁺', { size: 15, tone: 'unknown' }),
		ethT: text(650, 110, 'ethanol (2C)', { size: 16, tone: 'accent' }),
		...carbons('et', 650, 150, 2, 'accent'),
		who: panel(
			120,
			270,
			560,
			['Yeast: bread, idli batter, toddy, beer', 'Plant roots in waterlogged soil'],
			{
				title: 'Who does it',
				size: 16,
				lineH: 32
			}
		)
	};
}

function lactic(): Entities {
	return {
		pyrT: text(170, 110, 'pyruvic acid (3C)', { size: 16 }),
		...carbons('p', 170, 150, 3, 'ink'),
		a1: segment(250, 150, 540, 150, { tone: 'muted', width: 3, arrow: 'end' }),
		e1: text(395, 180, 'lactate dehydrogenase', { size: 14, bold: false }),
		nad: text(395, 210, 'NADH → NAD⁺', { size: 15, tone: 'unknown' }),
		noco2: text(395, 120, 'no CO₂', { size: 15, tone: 'muted' }),
		lacT: text(630, 110, 'lactic acid (3C)', { size: 16, tone: 'accent' }),
		...carbons('l', 630, 150, 3, 'accent'),
		who: panel(
			120,
			270,
			560,
			[
				'Bacteria such as Lactobacillus: milk → curd',
				'Animal muscle short of oxygen (taught in Zoology)'
			],
			{
				title: 'Who does it',
				size: 16,
				lineH: 32
			}
		)
	};
}

// ── Step 8: back to the batter ──────────────────────────────────────────────
function idli(): Entities {
	return {
		b: glass('beaker', 200, 380, {
			w: 200,
			h: 260,
			fill: 0.85,
			liquid: '#e8e0c8',
			liquidAlpha: 0.9,
			bubbles: 12,
			phase: 0.6
		}),
		bT: text(200, 408, 'idli batter by morning', { size: 16 }),
		l1: panel(
			380,
			80,
			390,
			[
				'Lactic acid bacteria, chiefly',
				'Leuconostoc: lactic acid and CO₂',
				'Yeasts in many batters: CO₂',
				'and a little ethanol'
			],
			{
				title: 'Who is working',
				size: 16,
				lineH: 32
			}
		),
		r1: text(575, 300, 'CO₂ bubbles: the batter rises', { size: 17, tone: 'blue' }),
		r2: text(575, 336, 'lactic acid: the sour taste', { size: 17, tone: 'accent' })
	};
}

// ── Step 9: how much energy ─────────────────────────────────────────────────
function energy(): Entities {
	return {
		bF: rect(160, 366, 80, 14, { tone: 'muted', fill: 0.5, width: 2 }),
		bA: rect(400, 114, 80, 266, { tone: 'accent', fill: 0.4, width: 2 }),
		bAlo: segment(390, 170, 490, 170, { tone: 'ink', width: 1.5, dashed: true }),
		bAloT: text(500, 170, '30', { size: 14, anchor: 'start' }),
		bAhiT: text(500, 114, '38', { size: 14, anchor: 'start' }),
		fT: text(200, 408, 'fermentation', { size: 16 }),
		fN: text(200, 340, '2 ATP', { size: 18 }),
		aT: text(440, 408, 'aerobic respiration', { size: 16 }),
		aN: text(440, 86, '30–38 ATP', { size: 18, tone: 'accent' }),
		aN2: text(440, 60, 'depending on the textbook', { size: 14, bold: false }),
		note: text(640, 200, 'less than 7 % of the', { size: 16, anchor: 'middle' }),
		note2: text(640, 224, 'energy in glucose is', { size: 16 }),
		note3: text(640, 248, 'released by fermentation', { size: 16 }),
		ill: text(640, 300, 'the rest stays in', { size: 15, bold: false }),
		ill2: text(640, 322, 'ethanol or lactic acid', { size: 15, bold: false })
	};
}

const lesson: LessonInput = {
	id: 'glycolysis-and-fermentation',
	title: 'Glycolysis and fermentation: energy without oxygen',
	summary:
		'Idli batter doubles overnight and the roots of a flooded plant make alcohol. Both are cells getting energy from sugar with no oxygen, and both are solving the same problem.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['chemiosmosis', 'sugars-and-starch', 'plant-respiration'],
	metrics: [],
	goals: [
		{ text: 'Say where glycolysis happens and what it makes', step: 4 },
		{ text: 'Explain why fermentation is needed to regenerate NAD⁺', step: 5 },
		{ text: 'Compare alcoholic and lactic acid fermentation', step: 7 },
		{ text: 'Compare the energy from fermentation and aerobic respiration', step: 9 }
	],
	steps: [
		{
			short: 'No oxygen',
			chapter: 'problem',
			title: 'Batter that rises, roots that make alcohol',
			body: [
				'Leave idli batter in a warm kitchen overnight and by morning it has nearly doubled, full of bubbles and slightly sour. Flood a field and the roots of many plants, cut off from air, start making ethanol.',
				'Both are cells living without oxygen, and both are solving the same problem. <b>How do cells get energy from sugar without oxygen, and why do they make such odd waste products?</b>'
			],
			changes: [
				'+ idli batter in the evening and the next morning',
				'+ a plant in waterlogged soil'
			],
			scene: { entities: opening() }
		},
		{
			short: 'The map',
			chapter: 'explore',
			title: 'Respiration starts in the cytoplasm',
			body: [
				'In the beginner lesson, respiration was one equation: glucose + oxygen → carbon dioxide + water + energy. In fact it runs in stages. The first, <b>glycolysis</b> (“sugar splitting”), happens in the <b>cytoplasm</b> and does not use oxygen.',
				'It breaks glucose into two molecules of <b>pyruvic acid</b>. With oxygen, pyruvic acid goes into the mitochondria and is broken down completely. Without oxygen, the cell uses <b>fermentation</b> instead.'
			],
			changes: [
				'− batter and plant',
				'+ a cell: glycolysis in the cytoplasm, a mitochondrion beside it'
			],
			scene: { entities: overview() }
		},
		{
			short: 'Invest 2 ATP',
			chapter: 'derive',
			title: 'Glycolysis, part 1: spend energy to make energy',
			body: [
				'Glucose is stable, so the cell first primes it. Two ATP each give a phosphate, turning glucose into <b>fructose-1,6-bisphosphate</b>, a six-carbon sugar with a phosphate at each end.',
				'This splits into two three-carbon sugars. One is <b>glyceraldehyde-3-phosphate</b> (G3P, called PGAL in NCERT); the other is quickly converted into G3P too. So one glucose gives two G3P.'
			],
			callout: {
				kind: 'insight',
				text: 'G3P is the same 3-carbon sugar the Calvin cycle makes. Photosynthesis and respiration share many molecules.'
			},
			changes: ['− cell', '+ glucose primed with 2 ATP and split into two G3P'],
			scene: { entities: glycolysis(1) }
		},
		{
			short: 'Net 2 ATP',
			chapter: 'derive',
			title: 'Glycolysis, part 2: the payoff',
			body: [
				'Each G3P is oxidised: it hands hydrogen (electrons) to the carrier <b>NAD⁺</b>, making <b>NADH</b>. Then, in two steps, phosphates are passed straight to ADP, making ATP. Each G3P ends as <b>pyruvic acid</b> (3 C).',
				'Count it up: 4 ATP made, 2 spent, so a <b>net gain of 2 ATP</b> per glucose, plus <b>2 NADH</b> and <b>2 pyruvic acid</b>. This path is also called the <b>EMP pathway</b>, after Embden, Meyerhof and Parnas, who worked it out.'
			],
			changes: ['+ NAD⁺ → NADH and 4 ATP made', '+ two pyruvic acid', '~ the panel totals it up'],
			scene: { entities: glycolysis(2) }
		},
		{
			short: 'The catch',
			chapter: 'insight',
			title: 'The catch: running out of NAD⁺',
			body: [
				'A cell holds only a small stock of NAD⁺. Every glucose through glycolysis turns two of them into NADH. With oxygen, NADH unloads its hydrogen in the mitochondria and becomes NAD⁺ again.',
				'Without oxygen there is nowhere to unload. Soon all the carriers are full, and glycolysis, the cell’s only remaining ATP supply, would stop. The cell needs another way to empty NADH.'
			],
			changes: ['− glycolysis', '+ a pool of NAD⁺ carriers filling up as NADH'],
			scene: { entities: nadProblem(8) }
		},
		{
			short: 'Alcohol',
			chapter: 'derive',
			title: 'Alcoholic fermentation: yeast and flooded roots',
			body: [
				'Yeast, and plant roots short of oxygen, first remove a carbon dioxide from pyruvic acid, leaving acetaldehyde. Then NADH hands its hydrogen to acetaldehyde, making <b>ethanol</b>, and NAD⁺ is free again.',
				'The enzymes are <b>pyruvic acid decarboxylase</b> and <b>alcohol dehydrogenase</b>. The point of fermentation is not the ethanol: it is to give back NAD⁺ so glycolysis can keep making its 2 ATP.'
			],
			changes: ['− NAD⁺ pool', '+ pyruvic acid → CO₂ + acetaldehyde → ethanol'],
			scene: { entities: alcoholic() }
		},
		{
			short: 'Lactic acid',
			chapter: 'derive',
			title: 'Lactic acid fermentation: one step, no gas',
			body: [
				'Some bacteria, such as the <i>Lactobacillus</i> that turns milk into curd, take a shorter route: NADH hands its hydrogen straight to pyruvic acid, making <b>lactic acid</b>. In this simple route no carbon dioxide is given off.',
				'The enzyme is <b>lactate dehydrogenase</b>. Your own muscles do the same when they run short of oxygen during hard exercise; that is taught in Zoology.'
			],
			changes: ['~ ethanol route replaced by the lactic acid route'],
			scene: { entities: lactic() }
		},
		{
			short: 'Idli explained',
			chapter: 'insight',
			title: 'What makes idli batter rise',
			body: [
				'NCERT notes that idli and dosa batter is fermented by bacteria, and puffs up because of carbon dioxide. Studies of idli batter name lactic acid bacteria, chiefly <i>Leuconostoc mesenteroides</i>, an unusual one that makes carbon dioxide as well as lactic acid. Yeasts in many batters add more gas.',
				'So the bubbles raise the batter and the lactic acid gives the sour taste. A warm kitchen speeds the microbes up, which is why batter rises faster in summer.'
			],
			changes: ['− fermentation diagram', '+ risen batter and the microbes in it'],
			scene: { entities: idli() }
		},
		{
			short: 'Little energy',
			chapter: 'explore',
			title: 'Fermentation wastes most of the energy',
			body: [
				'Fermentation yields only the <b>2 ATP</b> from glycolysis. NCERT puts it at less than 7 % of the energy in glucose; the rest stays locked in the ethanol or lactic acid, which is why alcohol burns.',
				'Yeasts also poison themselves: they die when alcohol reaches about 13 %. Aerobic respiration, which breaks glucose down all the way to carbon dioxide and water, yields many times more ATP.'
			],
			changes: ['− batter', '+ ATP per glucose: fermentation against aerobic respiration'],
			scene: { entities: energy() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Glycolysis</b> (EMP pathway) runs in the cytoplasm and needs no oxygen.</li><li>Glucose → 2 pyruvic acid, with a net <b>2 ATP</b> and <b>2 NADH</b> (4 ATP made, 2 used).</li><li>Without oxygen NAD⁺ runs out; <b>fermentation</b> regenerates it so glycolysis can continue.</li><li><b>Alcoholic</b>: pyruvic acid → CO₂ + ethanol (yeast, waterlogged roots).</li><li><b>Lactic acid</b>: pyruvic acid → lactic acid, no CO₂ (<i>Lactobacillus</i>, muscle).</li><li>Fermentation releases less than 7 % of glucose’s energy.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens to pyruvic acid when there is oxygen, and how one glucose can make dozens of ATP.'
			},
			changes: ['~ glycolysis again'],
			scene: { entities: glycolysis(2) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Where in the cell does glycolysis take place?',
			choices: [
				{ text: 'In the mitochondrial matrix' },
				{ text: 'On the inner mitochondrial membrane' },
				{ text: 'In the cytoplasm', correct: true },
				{ text: 'In the chloroplast stroma' }
			],
			explain: 'Glycolysis runs in the cytoplasm of every living cell, with or without oxygen.'
		},
		{
			kind: 'choice',
			question: 'What is the main use of fermentation to a yeast cell?',
			choices: [
				{ text: 'Making ethanol to kill competing microbes' },
				{ text: 'Regenerating NAD⁺ so glycolysis can keep making ATP', correct: true },
				{ text: 'Making extra ATP from pyruvic acid' }
			],
			explain: 'The fermentation steps make no ATP; they empty NADH so glycolysis can continue.'
		},
		{
			kind: 'number',
			question: 'Glycolysis makes 4 ATP per glucose. What is the net gain of ATP per glucose?',
			answer: 2,
			explain: 'Two ATP are used to prime glucose, so the net gain is $4 - 2 = 2$ ATP.'
		},
		{
			kind: 'choice',
			question:
				'Curd is made by bacteria fermenting milk sugar. Why does curd not fizz like fermenting dough?',
			choices: [
				{ text: 'Its bacteria make lactic acid, which gives off no CO₂', correct: true },
				{ text: 'The CO₂ dissolves in the fat' },
				{ text: 'Bacteria cannot carry out glycolysis' },
				{ text: 'Milk contains no sugar' }
			],
			explain:
				'The bacteria that make curd mostly turn pyruvic acid straight into lactic acid, which releases no carbon dioxide.'
		}
	]
};

export default lesson;
