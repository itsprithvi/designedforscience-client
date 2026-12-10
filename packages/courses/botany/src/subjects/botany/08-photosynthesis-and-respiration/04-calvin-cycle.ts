import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { plant } from '@dfs/kit-bio-2d';
import { arc, circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 08, calvin-cycle.
 *
 * Facts (NCERT Class 11 "Photosynthesis in Higher Plants", 13.8; Campbell
 * ch. 10): Melvin Calvin (with Andrew Benson and James Bassham, late 1940s
 * and 1950s) fed 14CO2 to the green alga Chlorella, killed samples in
 * boiling alcohol after seconds, separated the compounds by paper
 * chromatography and found them with X-ray film; the first labelled
 * product was 3-phosphoglyceric acid (PGA, 3 C), hence "C3". Calvin:
 * Nobel Prize in Chemistry 1961. Three stages: carboxylation (RuBP 5C +
 * CO2 → 2 × 3-PGA, catalysed by RuBisCO; NCERT: "the most abundant enzyme
 * in the world"), reduction (2 ATP + 2 NADPH per CO2 fixed; product
 * glyceraldehyde-3-phosphate, G3P, a triose phosphate) and regeneration
 * of RuBP (1 ATP per CO2). Per CO2: 3 ATP, 2 NADPH; six turns for one
 * glucose: in 6 CO2, 18 ATP, 12 NADPH; out 1 glucose, 18 ADP, 12 NADP
 * (NCERT table). Carbon count for three turns: 3 RuBP (15 C) + 3 CO2 (3 C)
 * = 18 C = 6 G3P; 5 G3P (15 C) remade into 3 RuBP; 1 G3P (3 C) is the net
 * gain. G3P is made into sucrose in the cytoplasm and starch in the
 * chloroplast (Campbell). Several Calvin-cycle enzymes are activated in
 * light (Campbell), so it is not a "dark" reaction. Plants that fix CO2
 * only this way are C3 plants (wheat, rice, most trees).
 *
 * The lollipop apparatus, chromatogram and cycle are drawn from generic
 * shapes; spot positions on the chromatogram are illustrative.
 */

type Entities = Record<string, Entity>;

// ── Step 1: Calvin’s lollipop ───────────────────────────────────────────────
function lollipop(): Entities {
	const out: Entities = {
		flask: circle(250, 190, 100, { tone: 'result', filled: true }),
		flaskT: text(250, 190, 'algae in water', { size: 16, tone: 'result' }),
		co2: segment(70, 70, 168, 128, { tone: 'error', width: 3, arrow: 'end' }),
		co2T: text(50, 54, 'radioactive $\\ce{^{14}CO2}$ in', {
			size: 15,
			tone: 'error',
			anchor: 'start'
		}),
		tube: segment(250, 290, 250, 356, { tone: 'muted', width: 6 }),
		valve: rect(234, 312, 32, 18, { tone: 'ink', fill: 0.6, width: 1.5 }),
		valveT: text(282, 322, 'open after a few seconds', { size: 14, anchor: 'start', bold: false }),
		beaker: glass('beaker', 250, 428, {
			w: 140,
			h: 66,
			fill: 0.6,
			liquid: 'given',
			liquidAlpha: 0.3
		}),
		beakerT: text(410, 400, 'boiling alcohol: kills', { size: 15, tone: 'given', anchor: 'start' }),
		beakerT2: text(410, 422, 'the cells, freezing the chemistry', {
			size: 15,
			tone: 'given',
			anchor: 'start',
			bold: false
		}),
		who: text(600, 90, 'Calvin, Benson and Bassham', { size: 16 }),
		who2: text(600, 116, 'late 1940s and 1950s', { size: 15, bold: false }),
		q: text(600, 220, 'Which molecule gets', { size: 20, tone: 'unknown' }),
		q2: text(600, 250, 'the new carbon first?', { size: 20, tone: 'unknown' })
	};
	for (const [i, x] of [
		[0, 100],
		[1, 400]
	] as const) {
		out[`lamp${i}`] = circle(x, 260, 22, { tone: 'given', filled: true });
		out[`ray${i}`] = segment(x + (i ? -26 : 26), 250, x + (i ? -50 : 50), 236, {
			tone: 'given',
			width: 2
		});
	}
	return out;
}

// ── Step 2: the chromatogram ────────────────────────────────────────────────
function chromatogram(t: string): Entities {
	const long = t === '60';
	const out: Entities = {
		paper: rect(80, 60, 320, 320, { tone: 'muted', fill: 0.04, width: 2 }),
		origin: circle(110, 350, 5, { tone: 'ink', filled: true }),
		dir1: segment(110, 400, 360, 400, { tone: 'muted', width: 2, arrow: 'end' }),
		dir2: segment(50, 350, 50, 100, { tone: 'muted', width: 2, arrow: 'end' }),
		dirT: text(240, 422, 'two solvents, at right angles', { size: 14, bold: false }),
		pga: circle(250, 260, long ? 20 : 26, { tone: 'accent', filled: true }),
		pgaT: text(560, 120, '3-PGA (3 carbons)', { size: 18, tone: 'accent' }),
		head: text(600, 70, long ? 'After 60 seconds' : 'After 5 seconds', { size: 18 }),
		film: text(600, 400, 'dark spots: radioactive carbon', { size: 15, bold: false })
	};
	if (long) {
		Object.assign(out, {
			s1: circle(170, 170, 16, { tone: 'ink', filled: true }),
			s2: circle(320, 200, 14, { tone: 'ink', filled: true }),
			s3: circle(330, 110, 12, { tone: 'ink', filled: true }),
			s4: circle(200, 300, 10, { tone: 'ink', filled: true }),
			s1T: text(560, 160, 'sugar phosphates', { size: 17, bold: false }),
			s2T: text(560, 196, 'sucrose', { size: 17, bold: false }),
			s3T: text(560, 232, 'amino acids and more', { size: 17, bold: false }),
			note: text(600, 300, 'The carbon has moved on', { size: 17, tone: 'result' }),
			note2: text(600, 326, 'into many compounds', { size: 17, tone: 'result' })
		});
	} else {
		out.note = text(600, 300, 'Almost all the label', { size: 17, tone: 'result' });
		out.note2 = text(600, 326, 'is in one compound', { size: 17, tone: 'result' });
	}
	return out;
}

// ── Steps 3–6, 10: the cycle ────────────────────────────────────────────────
const CX = 260;
const CY = 235;
const R = 120;

function at(deg: number, r = R): [number, number] {
	const a = (deg * Math.PI) / 180;
	return [Math.round(CX + Math.cos(a) * r), Math.round(CY - Math.sin(a) * r)];
}

function cycle(focus: number, title: string, lines: string[]): Entities {
	const a = (k: number) => (focus === 0 || focus === k ? 1 : 0.25);
	const [rx, ry] = at(150);
	const [px, py] = at(30);
	const [gx, gy] = at(270);
	const [l1x, l1y] = at(90, 66);
	const [l2x, l2y] = at(-28, 62);
	const [l3x, l3y] = at(208, 62);
	return {
		carb: arc(CX, CY, R, 142, 38, { tone: 'result', arrow: true, alpha: a(1) }),
		red: arc(CX, CY, R, 22, -82, { tone: 'accent', arrow: true, alpha: a(2) }),
		reg: arc(CX, CY, R, -98, -202, { tone: 'given', arrow: true, alpha: a(3) }),
		carbT: text(l1x, l1y, '1 carboxylation', { size: 14, tone: 'result', alpha: a(1) }),
		redT: text(l2x, l2y, '2 reduction', { size: 14, tone: 'accent', alpha: a(2) }),
		regT: text(l3x, l3y, '3 regeneration', { size: 14, tone: 'given', alpha: a(3) }),
		nRu: circle(rx, ry, 9, { tone: 'given', filled: true }),
		nRuT: text(rx - 14, ry - 14, 'RuBP (5C)', { size: 16, anchor: 'end' }),
		nPg: circle(px, py, 9, { tone: 'result', filled: true }),
		nPgT: text(px + 14, py - 14, '3-PGA (3C)', { size: 16, anchor: 'start' }),
		nG: circle(gx, gy, 9, { tone: 'accent', filled: true }),
		nGT: text(gx - 16, gy + 22, 'G3P (3C)', { size: 16, anchor: 'end' }),
		co2: segment(CX, 38, CX, 104, { tone: 'error', width: 3, arrow: 'end', alpha: a(1) }),
		co2T: text(CX + 14, 50, 'CO₂ in', { size: 16, tone: 'error', anchor: 'start', alpha: a(1) }),
		inR: segment(470, 300, 386, 282, { tone: 'accent', width: 3, arrow: 'end', alpha: a(2) }),
		inRT: text(470, 322, 'ATP, NADPH', { size: 15, tone: 'accent', alpha: a(2) }),
		inG: segment(50, 330, 136, 286, { tone: 'given', width: 3, arrow: 'end', alpha: a(3) }),
		inGT: text(30, 350, 'ATP', { size: 15, tone: 'given', anchor: 'start', alpha: a(3) }),
		out: segment(276, 364, 380, 404, { tone: 'muted', width: 3, arrow: 'end' }),
		outT: text(390, 410, 'sugar out', { size: 15, anchor: 'start' }),
		info: panel(530, 70, 245, lines, { title, size: 16, lineH: 32 })
	};
}

// ── Step 7: the books ───────────────────────────────────────────────────────
function books(): Entities {
	return {
		t1: table(
			40,
			60,
			[
				['Three turns', 'Carbons'],
				['3 RuBP + 3 CO₂', '15 + 3 = 18'],
				['→ 6 G3P', '18'],
				['5 G3P remade into 3 RuBP', '15'],
				['1 G3P left over', '3']
			],
			{ colW: [240, 120], rowH: 44, header: true, size: 16, highlightRow: 4 }
		),
		t2: table(
			440,
			60,
			[
				['Six turns', 'In', 'Out'],
				['carbon', '6 CO₂', '1 glucose'],
				['energy', '18 ATP', '18 ADP'],
				['reducing power', '12 NADPH', '12 NADP⁺']
			],
			{ colW: [130, 100, 100], rowH: 44, header: true, size: 16 }
		),
		note: text(400, 330, 'Per CO₂ fixed: 3 ATP and 2 NADPH', { size: 20, tone: 'accent' }),
		note2: text(400, 370, 'Two G3P (one from each three turns) make one glucose', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 8: where the sugar goes ────────────────────────────────────────────
function fates(): Entities {
	return {
		chl: rect(40, 60, 380, 320, { tone: 'result', fill: 0.06, width: 2.5 }),
		chlT: text(230, 84, 'chloroplast', { size: 16, tone: 'result' }),
		g3p: circle(230, 180, 34, { tone: 'accent', filled: true }),
		g3pT: text(230, 180, 'G3P', { size: 18 }),
		toS: segment(230, 216, 230, 290, { tone: 'muted', width: 3, arrow: 'end' }),
		starch: rect(160, 300, 140, 50, { tone: 'muted', fill: 0.2, width: 2 }),
		starchT: text(230, 325, 'starch: stored', { size: 16 }),
		exit: segment(266, 180, 520, 180, { tone: 'muted', width: 3, arrow: 'end' }),
		exitT: text(470, 160, 'exported', { size: 15, bold: false }),
		cyt: text(620, 84, 'cytoplasm', { size: 16, tone: 'teal' }),
		suc: rect(530, 150, 200, 60, { tone: 'given', fill: 0.2, width: 2 }),
		sucT: text(630, 180, 'sucrose', { size: 18 }),
		sucA: segment(630, 214, 630, 290, { tone: 'given', width: 3, arrow: 'end' }),
		sucT2: text(630, 316, 'carried round the plant', { size: 15, bold: false }),
		sucT3: text(630, 340, 'in the phloem', { size: 15, bold: false }),
		note: text(400, 412, 'G3P is also the starting point for fats and amino acids', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 9: not "dark", and C3 plants ──────────────────────────────────────
function c3Plants(): Entities {
	return {
		w: plant(170, 250, 'monocot', { s: 0.7, flower: true }),
		wT: text(170, 424, 'wheat, rice', { size: 16, tone: 'result' }),
		d: plant(400, 250, 'dicot', { s: 0.7, flower: false }),
		dT: text(400, 424, 'beans, most trees', { size: 16, tone: 'result' }),
		c3: text(640, 120, 'C3 plants', { size: 24, tone: 'result' }),
		c3a: text(640, 160, 'first product: 3-PGA,', { size: 16, bold: false }),
		c3b: text(640, 186, 'a 3-carbon acid', { size: 16, bold: false }),
		dk: text(640, 270, 'Runs by day,', { size: 17, tone: 'accent' }),
		dk2: text(640, 298, 'on ATP and NADPH', { size: 17, tone: 'accent' }),
		dk3: text(640, 326, 'from the light reactions', { size: 17, tone: 'accent' })
	};
}

const OVERVIEW = [
	'1 carboxylation: fix CO₂',
	'2 reduction: make G3P',
	'3 regeneration: remake RuBP'
];

const lesson: LessonInput = {
	id: 'calvin-cycle',
	title: 'The Calvin cycle: building sugar from air',
	summary:
		'Melvin Calvin fed algae radioactive carbon dioxide and killed them seconds later to see where the carbon had gone. What he caught was a cycle that builds sugar from air.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['chemiosmosis', 'enzymes'],
	metrics: [],
	goals: [
		{ text: 'Explain how Calvin found the first product of carbon fixation', step: 2 },
		{ text: 'Describe carboxylation, reduction and regeneration', step: 6 },
		{ text: 'Count the ATP and NADPH used to make one glucose', step: 7 },
		{ text: 'Say what a C3 plant is', step: 9 }
	],
	steps: [
		{
			short: 'Seconds of light',
			chapter: 'problem',
			title: 'Catching carbon in the act',
			body: [
				'Around 1950, Melvin Calvin and his team at Berkeley lit a flat glass flask of green algae, bubbled in carbon dioxide made with radioactive carbon-14, and after a few seconds dropped the algae into boiling alcohol.',
				'The alcohol killed the cells at once, freezing their chemistry. The radioactive carbon would be in whatever molecule it had reached. <b>Which molecule does new carbon enter first?</b>'
			],
			changes: ['+ the “lollipop” flask of algae', '+ radioactive CO₂ in, hot alcohol below'],
			scene: { entities: lollipop() }
		},
		{
			short: 'The first product',
			chapter: 'prove',
			title: 'The first product has three carbons',
			body: [
				'They separated the compounds in each sample on paper, using two solvents at right angles, then laid X-ray film on the paper: radioactive spots darkened it.',
				'After about five seconds, almost all the radioactivity was in one compound, <b>3-phosphoglyceric acid (3-PGA)</b>, with three carbon atoms. Given longer, the carbon spread into sugars and many other compounds. Switch between the two times.'
			],
			callout: {
				kind: 'insight',
				text: 'Calvin received the Nobel Prize in Chemistry in 1961 for this work.'
			},
			changes: ['− flask', '+ a chromatogram after 5 or 60 seconds'],
			interact: {
				kind: 'toggle',
				key: 't',
				label: 'Time in the light',
				value: '5',
				options: [
					{ value: '5', label: '5 seconds' },
					{ value: '60', label: '60 seconds' }
				]
			},
			scene: { entities: chromatogram('5') },
			live: (v) => ({ scene: { entities: chromatogram(String(v.t) === '60' ? '60' : '5') } })
		},
		{
			short: 'A cycle',
			chapter: 'explore',
			title: 'A cycle with three stages',
			body: [
				'Working out the other compounds showed that the path is a <b>cycle</b>: the molecule that takes in carbon dioxide is made again at the end, ready for the next one. It runs in the stroma of the chloroplast.',
				'It has three stages: <b>carboxylation</b> (carbon dioxide is fixed), <b>reduction</b> (a sugar is made, using ATP and NADPH) and <b>regeneration</b> (the carbon dioxide acceptor is remade, using ATP).'
			],
			changes: ['− chromatogram', '+ the cycle with its three stages'],
			scene: { entities: cycle(0, 'The Calvin cycle', OVERVIEW) }
		},
		{
			short: 'Carboxylation',
			chapter: 'derive',
			title: '1. Carboxylation: RuBisCO grabs carbon dioxide',
			body: [
				'The acceptor is <b>RuBP</b> (ribulose-1,5-bisphosphate), a sugar with five carbons. The enzyme <b>RuBisCO</b> joins one carbon dioxide to it, making an unstable six-carbon compound that at once splits into two molecules of 3-PGA.',
				'RuBisCO is slow, so leaves pack in huge amounts of it. NCERT calls it the most abundant enzyme in the world.'
			],
			callout: {
				kind: 'tip',
				text: 'RuBisCO stands for ribulose bisphosphate carboxylase-oxygenase. The “oxygenase” part matters in the next lesson.'
			},
			changes: ['~ carboxylation highlighted', '+ the carbon count'],
			scene: {
				entities: cycle(1, 'Carboxylation', [
					'RuBP (5C) + CO₂ (1C)',
					'→ unstable 6C compound',
					'→ 2 × 3-PGA (3C each)',
					'enzyme: RuBisCO'
				])
			}
		},
		{
			short: 'Reduction',
			chapter: 'derive',
			title: '2. Reduction: spending ATP and NADPH',
			body: [
				'Now the light reactions pay. Each 3-PGA takes a phosphate from ATP and electrons from NADPH, and becomes <b>glyceraldehyde-3-phosphate (G3P)</b>, a three-carbon sugar (a triose phosphate).',
				'For every carbon dioxide fixed, this uses <b>2 ATP and 2 NADPH</b>. The ADP and NADP⁺ go back to the thylakoids to be recharged.'
			],
			changes: ['~ reduction highlighted', '+ ATP and NADPH in'],
			scene: {
				entities: cycle(2, 'Reduction', [
					'3-PGA → G3P',
					'per CO₂ fixed:',
					'2 ATP + 2 NADPH',
					'G3P is a 3-carbon sugar'
				])
			}
		},
		{
			short: 'Regeneration',
			chapter: 'derive',
			title: '3. Regeneration: remaking RuBP',
			body: [
				'Most of the G3P is not sugar for the plant yet. It is reshuffled, carbons and all, back into RuBP, so the cycle can take in more carbon dioxide. This costs <b>1 more ATP</b> per carbon dioxide.',
				'Only the G3P beyond what is needed to remake RuBP leaves the cycle as the plant’s profit.'
			],
			changes: ['~ regeneration highlighted', '+ ATP in'],
			scene: {
				entities: cycle(3, 'Regeneration', [
					'G3P → RuBP',
					'per CO₂ fixed: 1 ATP',
					'5 G3P (15C) → 3 RuBP (15C)'
				])
			}
		},
		{
			short: 'The books',
			chapter: 'derive',
			title: 'Six turns for one glucose',
			body: [
				'Count carbons over three turns: three RuBP (15 C) plus three carbon dioxide (3 C) make six G3P (18 C). Five G3P (15 C) are remade into three RuBP. One G3P is the net gain.',
				'Glucose has six carbons, so it takes <b>six turns</b>, using <b>18 ATP and 12 NADPH</b>: 3 ATP and 2 NADPH per carbon dioxide.'
			],
			callout: {
				kind: 'tip',
				text: 'NEET often asks for these numbers: 6 CO₂, 18 ATP and 12 NADPH for one glucose.'
			},
			changes: [
				'− cycle',
				'+ the carbon count for three turns',
				'+ the inputs and outputs for six turns'
			],
			scene: { entities: books() }
		},
		{
			short: 'Where G3P goes',
			chapter: 'explore',
			title: 'From G3P to sucrose and starch',
			body: [
				'The G3P a leaf gains is built into larger sugars. Much is exported to the cytoplasm and made into <b>sucrose</b>, which travels through the phloem to roots, fruits and growing tips.',
				'Some stays in the chloroplast and is stored as <b>starch</b>, which is why iodine turns a leaf blue-black after a sunny day. G3P is also the starting point for fats and, with nitrogen, amino acids.'
			],
			changes: ['− tables', '+ G3P made into starch and sucrose'],
			scene: { entities: fates() }
		},
		{
			short: 'C3 plants',
			chapter: 'insight',
			title: 'Not a “dark” reaction, and the C3 plants',
			body: [
				'The Calvin cycle does not need light directly, but it needs a steady supply of ATP and NADPH, and several of its enzymes are switched on only in light. So it runs by day, alongside the light reactions, and soon stops in the dark.',
				'Plants that fix carbon dioxide only through this cycle are called <b>C3 plants</b>, after its first product, the three-carbon 3-PGA. Most plants are C3: wheat, rice, beans and most trees.'
			],
			changes: ['− sugars', '+ wheat and a bean plant: C3 plants'],
			scene: { entities: c3Plants() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Calvin traced carbon-14 for seconds: the first product of carbon fixation is <b>3-PGA</b> (3 C).</li><li><b>Carboxylation</b>: RuBisCO joins CO₂ to <b>RuBP</b> (5 C), giving two 3-PGA.</li><li><b>Reduction</b>: 3-PGA → <b>G3P</b>, using 2 ATP and 2 NADPH per CO₂.</li><li><b>Regeneration</b>: most G3P is remade into RuBP, using 1 ATP per CO₂.</li><li>One glucose: 6 CO₂, <b>18 ATP</b>, <b>12 NADPH</b> (six turns).</li><li>G3P becomes sucrose and starch; plants using only this cycle are <b>C3 plants</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: RuBisCO’s weakness, and how maize and pineapple get round it in the heat.'
			},
			changes: ['~ the whole cycle again'],
			scene: { entities: cycle(0, 'The Calvin cycle', OVERVIEW) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Why did Calvin kill the algae only a few seconds after giving them radioactive CO₂?',
			choices: [
				{ text: 'Radioactive carbon harms the algae after a few seconds' },
				{ text: 'To find the very first compound the carbon enters', correct: true },
				{ text: 'To stop the algae giving off radioactive oxygen' }
			],
			explain: 'With a short time, the label has had time to reach only the first product, 3-PGA.'
		},
		{
			kind: 'number',
			question:
				'How many molecules of ATP does the Calvin cycle use to make one molecule of glucose?',
			answer: 18,
			explain: 'Six turns at 3 ATP per CO₂ fixed: $6 \\times 3 = 18$ ATP, along with 12 NADPH.'
		},
		{
			kind: 'choice',
			question: 'Which molecule accepts CO₂ in the Calvin cycle?',
			choices: [
				{ text: '3-PGA' },
				{ text: 'G3P' },
				{ text: 'Glucose' },
				{ text: 'RuBP', correct: true }
			],
			explain: 'RuBisCO joins CO₂ to the five-carbon RuBP, which splits into two 3-PGA.'
		},
		{
			kind: 'choice',
			question:
				'A plant is moved from bright light into darkness. What happens to its Calvin cycle soon afterwards?',
			choices: [
				{ text: 'It speeds up, because it is the “dark reaction”' },
				{ text: 'It slows and stops as ATP and NADPH run out', correct: true },
				{ text: 'It carries on at the same rate all night' }
			],
			explain:
				'The cycle depends on ATP and NADPH from the light reactions, so it stops soon after the light goes.'
		}
	]
};

export default lesson;
