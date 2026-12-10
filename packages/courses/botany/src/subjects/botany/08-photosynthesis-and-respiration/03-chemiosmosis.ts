import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { arc, circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 08, chemiosmosis.
 *
 * Facts (NCERT Class 11 "Photosynthesis in Higher Plants", 13.7; Campbell
 * ch. 9–10): ATP → ADP + Pi releases about 30.5 kJ/mol (7.3 kcal/mol) under
 * standard conditions. In the light the thylakoid space (lumen) collects
 * protons because (1) water is split on the lumen side, (2) the carrier
 * chain moves H+ from the stroma into the lumen as electrons pass, and
 * (3) NADP+ reductase on the stroma side takes H+ from the stroma to make
 * NADPH. Campbell: lumen pH about 5, stroma about 8 (a thousandfold
 * difference in H+). ATP synthase: CF0 spans the membrane as a proton
 * channel; CF1 sticks out into the stroma and makes ATP as protons flow
 * through; part of the enzyme rotates. Light-driven ATP synthesis =
 * photophosphorylation. Mitchell proposed chemiosmosis in 1961 (Nobel
 * Prize in Chemistry 1978). Jagendorf and Uribe (1966): thylakoids soaked
 * in pH 4 in the dark, moved to pH 8 with ADP and phosphate, made ATP in
 * the dark. Mitochondria: H+ pumped from the matrix into the
 * intermembrane space; ATP made in the matrix; final electron acceptor O2.
 *
 * The dam, ATP sketch, membrane, proteins and thylakoids in beakers are
 * drawn from generic shapes; the beakers come from the chem kit. Counts of
 * H⁺ are illustrations, not real numbers.
 */

type Entities = Record<string, Entity>;

// ── Step 1: a dam ───────────────────────────────────────────────────────────
function dam(): Entities {
	return {
		water: polygon([30, 120, 300, 120, 300, 360, 30, 360], { tone: 'blue', fill: 0.3, width: 0 }),
		waterT: text(160, 100, 'water held high', { size: 16, tone: 'blue' }),
		wall: polygon([300, 80, 340, 80, 380, 360, 300, 360], { tone: 'muted', fill: 0.4, width: 2 }),
		pipe: segment(300, 330, 470, 330, { tone: 'blue', width: 10 }),
		turb: circle(420, 330, 26, { tone: 'accent', filled: true }),
		sp1: segment(400, 310, 440, 350, { tone: 'accent', width: 2.5 }),
		sp2: segment(400, 350, 440, 310, { tone: 'accent', width: 2.5 }),
		turbT: text(420, 382, 'turbine spins', { size: 15, tone: 'accent' }),
		low: polygon([470, 340, 560, 340, 560, 370, 470, 370], { tone: 'blue', fill: 0.3, width: 0 }),
		flow: segment(470, 330, 540, 330, { tone: 'blue', width: 3, arrow: 'end' }),
		wire: segment(420, 304, 420, 240, { tone: 'given', width: 3, dashed: true }),
		elec: text(420, 222, 'electricity', { size: 16, tone: 'given' }),
		box: rect(580, 90, 190, 230, { tone: 'result', fill: 0.06, width: 2 }),
		b1: text(675, 120, 'In a chloroplast', { size: 16, tone: 'result' }),
		b2: text(675, 160, 'H⁺ held inside', { size: 15, bold: false }),
		b3: text(675, 200, 'flow out through', { size: 15, bold: false }),
		b4: text(675, 224, 'a turning enzyme', { size: 15, bold: false }),
		b5: text(675, 264, 'makes ATP', { size: 16, tone: 'accent' }),
		q: text(300, 420, 'Same trick, different currency?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: ATP ─────────────────────────────────────────────────────────────
function phosphate(id: string, x: number, y: number): Entities {
	return {
		[id]: circle(x, y, 20, { tone: 'accent', filled: true }),
		[`${id}T`]: text(x, y, 'P', { size: 16, tone: 'accent' })
	};
}

function atp(): Entities {
	return {
		ad: rect(110, 120, 150, 50, { tone: 'given', fill: 0.3, width: 2 }),
		adT: text(185, 145, 'adenosine', { size: 16 }),
		b1: segment(260, 145, 290, 145, { tone: 'ink', width: 2 }),
		...phosphate('p1', 310, 145),
		b2: segment(330, 145, 360, 145, { tone: 'ink', width: 2 }),
		...phosphate('p2', 380, 145),
		b3: segment(400, 145, 430, 145, { tone: 'ink', width: 2 }),
		...phosphate('p3', 450, 145),
		atpT: text(620, 145, 'ATP: three phosphates', { size: 18, tone: 'accent' }),
		ad2: rect(110, 270, 150, 50, { tone: 'given', fill: 0.3, width: 2 }),
		ad2T: text(185, 295, 'adenosine', { size: 16 }),
		c1: segment(260, 295, 290, 295, { tone: 'ink', width: 2 }),
		...phosphate('q1', 310, 295),
		c2: segment(330, 295, 360, 295, { tone: 'ink', width: 2 }),
		...phosphate('q2', 380, 295),
		...phosphate('q3', 480, 295),
		plus: text(430, 295, '+', { size: 22 }),
		adpT: text(640, 295, 'ADP + phosphate', { size: 18, tone: 'muted' }),
		down: segment(75, 170, 75, 270, { tone: 'accent', width: 3, arrow: 'end' }),
		downT: text(90, 220, 'energy released', { size: 14, tone: 'accent', anchor: 'start' }),
		up: segment(560, 270, 560, 170, { tone: 'result', width: 3, arrow: 'end' }),
		upT: text(580, 220, 'needs energy to rebuild', { size: 15, tone: 'result', anchor: 'start' }),
		note: text(400, 390, 'about 30.5 kJ per mole, under standard lab conditions', {
			size: 15,
			bold: false
		})
	};
}

// ── Steps 3–6, 9: the thylakoid membrane ───────────────────────────────────
const MEM_TOP = 180;
const MEM_BOT = 240;

/** H⁺ positions: `inside` in the lumen, the rest in the stroma. */
function protons(inside: number, total = 18): Entities {
	const out: Entities = {};
	for (let i = 0; i < total; i++) {
		let x: number;
		let y: number;
		if (i < inside) {
			x = Math.round(270 + ((i * 0.618) % 1) * 330);
			y = Math.round(280 + ((i * 0.437 + 0.2) % 1) * 96);
		} else {
			const j = i - inside;
			x = 50 + ((j * 131) % 470);
			y = 60 + ((j * 23) % 44);
		}
		out[`h${i}`] = text(x, y, 'H⁺', { size: 15, tone: 'error' });
	}
	return out;
}

function membrane(stage: number): Entities {
	const out: Entities = {
		stroma: rect(20, 30, 760, MEM_TOP - 30, { tone: 'result', fill: 0.05, width: 0 }),
		lumen: rect(20, MEM_BOT, 760, 190, { tone: 'blue', fill: 0.06, width: 0 }),
		strT: text(770, 50, 'stroma (outside)', { size: 15, tone: 'result', anchor: 'end' }),
		lumT: text(770, 418, 'thylakoid space (inside)', { size: 15, tone: 'blue', anchor: 'end' }),
		m1: rect(20, MEM_TOP, 760, 8, { tone: 'teal', fill: 0.6, width: 0 }),
		m2: rect(20, MEM_BOT - 8, 760, 8, { tone: 'teal', fill: 0.6, width: 0 }),
		ps2: rect(110, MEM_TOP - 14, 80, 88, { tone: 'result', fill: 0.35, width: 2 }),
		ps2T: text(150, 210, 'PS II', { size: 15 }),
		cyt: rect(270, MEM_TOP - 8, 70, 76, { tone: 'accent', fill: 0.25, width: 2 }),
		cytT: text(305, 210, 'cyt', { size: 15 }),
		ps1: rect(420, MEM_TOP - 14, 80, 88, { tone: 'result', fill: 0.35, width: 2 }),
		ps1T: text(460, 210, 'PS I', { size: 15 })
	};
	const inside = [9, 12, 15, 15, 15][stage] ?? 9;
	Object.assign(out, protons(inside));
	if (stage >= 1) {
		Object.assign(out, {
			e1: segment(192, 222, 266, 222, { tone: 'unknown', width: 2.5, arrow: 'end', dashed: true }),
			e2: segment(342, 222, 416, 222, { tone: 'unknown', width: 2.5, arrow: 'end', dashed: true }),
			eT: text(380, 262, 'electrons', { size: 14, tone: 'unknown' }),
			water: text(150, 300, '$\\ce{2H2O -> 4H+ + O2 + 4e-}$', { size: 15, tone: 'blue' }),
			wArr: segment(150, 256, 150, 282, { tone: 'error', width: 3, arrow: 'end' }),
			pump: segment(305, 136, 305, 290, { tone: 'error', width: 3, arrow: 'end' }),
			pumpT: text(320, 146, 'carried in', { size: 14, tone: 'error', anchor: 'start' }),
			nadp: segment(460, 126, 460, 162, { tone: 'error', width: 3, arrow: 'end' }),
			nadpT: text(474, 146, 'used to make NADPH', { size: 14, tone: 'error', anchor: 'start' })
		});
	}
	if (stage >= 2) {
		out.phIn = text(30, 412, 'pH about 5', { size: 17, tone: 'blue', anchor: 'start' });
		out.phOut = text(700, 100, 'pH about 8', { size: 17, tone: 'result' });
	}
	if (stage >= 3) {
		Object.assign(out, {
			cf0: rect(676, MEM_TOP - 4, 48, 68, { tone: 'given', fill: 0.4, width: 2 }),
			stalk: rect(692, 136, 16, 40, { tone: 'given', fill: 0.5, width: 1.5 }),
			cf1: circle(700, 110, 30, { tone: 'given', filled: true }),
			rot: arc(700, 110, 40, 40, 140, { tone: 'accent', arrow: true }),
			flow: segment(640, 320, 690, 252, { tone: 'error', width: 4, arrow: 'end' }),
			synT: text(700, 356, 'ATP synthase', { size: 16, tone: 'given' }),
			atpT: text(660, 104, 'ADP + P → ATP', { size: 16, tone: 'accent', anchor: 'end' })
		});
		delete out.phOut;
	}
	return out;
}

// ── Step 7: Jagendorf ───────────────────────────────────────────────────────
function thylakoid(id: string, x: number, y: number, full: boolean): Entities {
	const out: Entities = {
		[id]: polygon(
			Array.from({ length: 20 }, (_, i) => {
				const a = (i / 20) * Math.PI * 2;
				return [Math.round(x + Math.cos(a) * 34), Math.round(y + Math.sin(a) * 18)];
			}).flat(),
			{ tone: 'teal', fill: 0.25, width: 2 }
		)
	};
	if (full)
		for (let i = 0; i < 3; i++)
			out[`${id}h${i}`] = text(x - 18 + i * 18, y, 'H⁺', { size: 14, tone: 'error' });
	return out;
}

function jagendorf(): Entities {
	return {
		b1: glass('beaker', 180, 330, {
			w: 150,
			h: 170,
			fill: 0.7,
			liquid: 'error',
			liquidAlpha: 0.15
		}),
		...thylakoid('t1', 180, 270, true),
		b1T: text(180, 360, 'acid, pH 4', { size: 17, tone: 'error' }),
		b1T2: text(180, 386, 'in the dark', { size: 15, bold: false }),
		move: segment(290, 250, 480, 250, { tone: 'muted', width: 3, arrow: 'end' }),
		moveT: text(385, 226, 'move them', { size: 15, bold: false }),
		b2: glass('beaker', 600, 330, { w: 150, h: 170, fill: 0.7, liquid: 'blue', liquidAlpha: 0.15 }),
		...thylakoid('t2', 600, 270, true),
		b2T: text(600, 360, 'pH 8 + ADP + phosphate', { size: 17, tone: 'blue' }),
		b2T2: text(600, 386, 'still dark', { size: 15, bold: false }),
		out: text(600, 110, 'ATP is made', { size: 20, tone: 'accent' }),
		outA: segment(600, 220, 600, 130, { tone: 'accent', width: 3, arrow: 'end' }),
		head: text(180, 90, 'thylakoids soak up H⁺', { size: 16, tone: 'teal' })
	};
}

// ── Step 8: mitochondria too ────────────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			70,
			60,
			[
				['', 'Chloroplast', 'Mitochondrion'],
				['Energy comes from', 'light', 'food (via NADH, FADH₂)'],
				['H⁺ pumped into', 'thylakoid space', 'intermembrane space'],
				['ATP made in', 'stroma', 'matrix'],
				['Electrons end on', 'NADP⁺', 'oxygen'],
				['Name', 'photophosphorylation', 'oxidative phosphorylation']
			],
			{ colW: [190, 210, 260], rowH: 46, header: true, size: 16 }
		),
		note: text(400, 380, 'Peter Mitchell proposed chemiosmosis in 1961', { size: 17 }),
		note2: text(400, 410, 'Nobel Prize in Chemistry, 1978', { size: 15, bold: false })
	};
}

const lesson: LessonInput = {
	id: 'chemiosmosis',
	title: 'Making ATP: a membrane like a dam',
	summary:
		'A dam makes electricity by letting held-back water run through a turbine. A chloroplast makes ATP the same way, with hydrogen ions instead of water.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['light-reactions', 'membrane-transport'],
	metrics: [],
	goals: [
		{ text: 'Say what ATP is and why cells use it', step: 2 },
		{ text: 'Explain how a proton gradient builds up across the thylakoid membrane', step: 5 },
		{ text: 'Describe how ATP synthase makes ATP', step: 6 },
		{ text: 'Compare chemiosmosis in chloroplasts and mitochondria', step: 8 }
	],
	steps: [
		{
			short: 'A dam',
			chapter: 'problem',
			title: 'A chloroplast works like a hydroelectric dam',
			body: [
				'A dam holds water high on one side. Let it run down through a turbine and the turbine spins, making electricity. The energy was stored in the difference in water level.',
				'The light reactions send electrons downhill and release energy, but that energy has to be stored as <b>ATP</b> to be useful. A chloroplast does it with a dam of its own. <b>What is held back, and what is the turbine?</b>'
			],
			changes: ['+ a dam, a turbine and the water levels', '+ a chloroplast version, in words'],
			scene: { entities: dam() }
		},
		{
			short: 'ATP',
			chapter: 'explore',
			title: 'ATP: the cell’s energy currency',
			body: [
				'<b>ATP</b> (adenosine triphosphate) is adenosine with three phosphate groups in a row. Breaking off the last one, leaving <b>ADP</b> and a phosphate, releases energy that the cell spends on building molecules, pumping and moving.',
				'Every cell makes and spends ATP all the time. To rebuild ATP from ADP and phosphate takes energy, and in a chloroplast that energy comes from light.'
			],
			changes: ['− dam', '+ ATP and ADP + phosphate'],
			scene: { entities: atp() }
		},
		{
			short: 'The membrane',
			chapter: 'explore',
			title: 'Zoom in on one thylakoid membrane',
			body: [
				'The thylakoid membrane separates two spaces: the <b>stroma</b> outside and the <b>thylakoid space</b> (lumen) inside. Like any membrane, it does not let hydrogen ions (H⁺, protons) leak through freely.',
				'Set in the membrane are the parts from the last lesson: <b>PS II</b>, the <b>cytochrome</b> complex of the carrier chain and <b>PS I</b>. In the dark, H⁺ is spread about evenly on both sides.'
			],
			changes: [
				'− ATP',
				'+ a thylakoid membrane with PS II, cytochromes and PS I',
				'+ H⁺ on both sides'
			],
			scene: { entities: membrane(0) }
		},
		{
			short: 'Filling the dam',
			chapter: 'derive',
			title: 'Light piles protons up inside',
			body: [
				'Switch on the light and electrons flow from PS II to PS I. Three things now move H⁺ into the thylakoid space, or out of the stroma:',
				'<b>1.</b> Water is split on the inside, releasing H⁺ there. <b>2.</b> As electrons pass through the carrier chain, H⁺ is carried from the stroma across the membrane. <b>3.</b> On the stroma side, making NADPH uses up H⁺ from the stroma.'
			],
			changes: ['+ electron flow', '+ three ways H⁺ builds up inside', '~ H⁺ move into the space'],
			scene: { entities: membrane(1) }
		},
		{
			short: 'The gradient',
			chapter: 'derive',
			title: 'A thousand times more H⁺ inside',
			body: [
				'In bright light, the thylakoid space reaches about pH 5 while the stroma is about pH 8. Each pH unit is ten times the H⁺ concentration, so there is roughly <b>a thousand times</b> more H⁺ inside.',
				'This difference, a <b>proton gradient</b>, is the water held behind the dam. The H⁺ would rush out if they could, but the membrane stops them, except through one route.'
			],
			changes: ['~ more H⁺ inside, fewer outside', '+ pH on each side'],
			scene: { entities: membrane(2) }
		},
		{
			short: 'ATP synthase',
			chapter: 'derive',
			title: 'ATP synthase: the turbine',
			body: [
				'That one route is <b>ATP synthase</b>. Its lower part (CF₀) spans the membrane as a channel for H⁺; its head (CF₁) sticks out into the stroma.',
				'As H⁺ flow out through the channel, part of the enzyme <b>turns</b>, like a turbine, and the head joins ADP and phosphate into ATP, in the stroma, right where the Calvin cycle will use it. Making ATP with light energy this way is called <b>photophosphorylation</b>.'
			],
			callout: {
				kind: 'concept',
				text: '<b>Chemiosmosis</b>: energy from electron flow is stored as an H⁺ gradient across a membrane, then H⁺ flowing back through ATP synthase makes ATP.'
			},
			changes: ['+ ATP synthase', '+ H⁺ flowing out through it', '+ ATP made in the stroma'],
			scene: { entities: membrane(3) }
		},
		{
			short: 'ATP in the dark',
			chapter: 'prove',
			title: 'Making chloroplasts produce ATP in the dark',
			body: [
				'If the gradient alone drives ATP synthase, then any gradient should work, even without light. In 1966 André Jagendorf and Ernest Uribe soaked thylakoids in acid at pH 4, in the dark, until the inside was acidic too.',
				'Then they moved them into a solution at pH 8 with ADP and phosphate. Still in the dark, the thylakoids made a burst of ATP. The gradient was enough: light’s job is to build it.'
			],
			changes: ['− membrane', '+ thylakoids moved from pH 4 to pH 8 in the dark', '+ ATP made'],
			scene: { entities: jagendorf() }
		},
		{
			short: 'Mitochondria too',
			chapter: 'insight',
			title: 'The same trick in every mitochondrion',
			body: [
				'Mitochondria make most of their ATP the same way. Electrons from food, carried by NADH and FADH₂, flow along a chain in the inner membrane, pumping H⁺ out of the matrix into the space between the membranes. H⁺ flows back through ATP synthase.',
				'The British biochemist <b>Peter Mitchell</b> proposed this idea in 1961, when most scientists expected a chemical go-between instead. Experiments like Jagendorf’s won them over, and Mitchell received the Nobel Prize in Chemistry in 1978.'
			],
			changes: ['− beakers', '+ a table comparing chloroplasts and mitochondria'],
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>ATP</b> is the cell’s energy currency: ATP → ADP + phosphate releases energy; rebuilding it needs energy.</li><li>In light, H⁺ piles up in the <b>thylakoid space</b>: water splitting inside, the carrier chain carrying H⁺ in, and NADPH formation using H⁺ outside.</li><li>The thylakoid space reaches about pH 5 and the stroma about pH 8: a <b>proton gradient</b>.</li><li>H⁺ flowing back through <b>ATP synthase</b> (CF₀ channel, CF₁ head) makes ATP in the stroma: <b>photophosphorylation</b>.</li><li>Jagendorf’s acid-bath experiment made ATP in the dark; Mitchell’s <b>chemiosmosis</b> also runs mitochondria.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what the Calvin cycle does with all that ATP and NADPH.'
			},
			changes: ['~ the full membrane again'],
			scene: { entities: membrane(4) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In a working chloroplast, where is the concentration of H⁺ highest?',
			choices: [
				{ text: 'In the stroma' },
				{ text: 'In the thylakoid space', correct: true },
				{ text: 'In the cytoplasm outside the chloroplast' }
			],
			explain: 'Light-driven electron flow piles H⁺ up inside the thylakoids, to about pH 5.'
		},
		{
			kind: 'choice',
			question:
				'A chemical makes the thylakoid membrane leaky to H⁺, but electrons still flow. What happens?',
			choices: [
				{ text: 'More ATP is made, because H⁺ moves faster' },
				{ text: 'Oxygen stops being given off at once' },
				{ text: 'NADPH can no longer be made' },
				{ text: 'Little ATP is made, because no gradient can build up', correct: true }
			],
			explain:
				'ATP synthase needs H⁺ held on one side; if they leak back across anywhere, the gradient collapses.'
		},
		{
			kind: 'choice',
			question: 'What did Jagendorf’s experiment show?',
			choices: [
				{ text: 'An H⁺ gradient alone can drive ATP synthesis, even in the dark', correct: true },
				{ text: 'ATP is made only when light hits chlorophyll' },
				{ text: 'The oxygen given off comes from water' }
			],
			explain: 'Thylakoids soaked at pH 4 and moved to pH 8 made ATP with no light at all.'
		},
		{
			kind: 'number',
			question:
				'The thylakoid space is at pH 5 and the stroma at pH 8. How many times higher is the H⁺ concentration inside?',
			answer: 1000,
			explain:
				'Each pH unit is a factor of ten, so three units is $10 \\times 10 \\times 10 = 1000$.'
		}
	]
};

export default lesson;
