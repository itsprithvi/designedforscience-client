import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { organelle } from '@dfs/kit-bio-2d';
import { circle, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 08, light-reactions.
 *
 * Facts (NCERT Class 11 "Photosynthesis in Higher Plants"; Campbell ch. 10):
 * van Niel (purple and green sulphur bacteria) proposed that O2 comes from
 * H2O, by analogy with 2H2S → 2S; general form 2H2A + CO2 → 2A + CH2O + H2O.
 * The heavy-oxygen (18O) tracer work of Ruben, Randall, Kamen and Hyde
 * (1941, with the green alga Chlorella) confirmed it: label in water gave
 * labelled O2, label in CO2 did not. NCERT's corrected equation:
 * 6CO2 + 12H2O → C6H12O6 + 6H2O + 6O2 (O: 12 + 12 = 24 = 6 + 6 + 12).
 * Light reactions on the thylakoid membranes (grana, stroma lamellae);
 * Calvin cycle (biosynthetic phase) in the stroma. Light-harvesting
 * complexes (antennae) around a reaction-centre chlorophyll a: PS I = P700,
 * PS II = P680 (absorption peaks in nm); numbered in order of discovery,
 * not of function. Z-scheme: PS II → primary acceptor → carriers
 * (cytochromes; Campbell: plastoquinone, cytochrome complex, plastocyanin)
 * → PS I → acceptor → ferredoxin → NADP+ reductase → NADPH. Water
 * splitting at PS II on the lumen side: 2H2O → 4H+ + O2 + 4e−. Cyclic flow:
 * PS I only, in the stroma lamellae (which lack PS II and NADP reductase),
 * ATP only; NCERT: it happens when only light beyond 680 nm is available.
 * Calvin cycle needs 3 ATP : 2 NADPH per CO2; non-cyclic flow alone gives
 * too little ATP (Campbell), cyclic flow makes up the difference.
 *
 * The Z-scheme is drawn as a sketch (heights are not to scale). The flasks
 * come from the chem kit; the photosystems, membrane and Z from generic
 * shapes.
 */

type Entities = Record<string, Entity>;

// ── Step 1: whose oxygen? ───────────────────────────────────────────────────
function whoseOxygen(): Entities {
	return {
		eq: text(400, 120, '$\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$', { size: 30 }),
		fromC: segment(190, 160, 600, 236, { tone: 'muted', width: 3, arrow: 'end', dashed: true }),
		fromW: segment(330, 160, 620, 220, { tone: 'blue', width: 3, arrow: 'end', dashed: true }),
		qC: text(190, 196, 'from carbon dioxide?', { size: 17, tone: 'muted' }),
		qW: text(420, 240, 'or from water?', { size: 17, tone: 'blue' }),
		o2: circle(650, 236, 30, { tone: 'result', filled: true }),
		o2T: text(650, 236, '$\\ce{O2}$', { size: 20 }),
		q: text(400, 350, 'Which molecule gives up its oxygen atoms?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: van Niel ────────────────────────────────────────────────────────
function vanNiel(): Entities {
	return {
		h1: text(400, 70, 'Green plants', { size: 18, tone: 'result' }),
		e1: text(400, 120, '$\\ce{CO2 + 2H2O -> (CH2O) + H2O + O2}$', { size: 26 }),
		h2: text(400, 200, 'Purple and green sulphur bacteria', { size: 18, tone: 'unknown' }),
		e2: text(400, 250, '$\\ce{CO2 + 2H2S -> (CH2O) + H2O + 2S}$', { size: 26 }),
		box1: rect(520, 96, 110, 48, { tone: 'result', fill: 0.12, width: 2 }),
		box2: rect(520, 226, 110, 48, { tone: 'unknown', fill: 0.12, width: 2 }),
		gen: text(400, 340, 'General form: $\\ce{2H2A + CO2 -> 2A + (CH2O) + H2O}$', { size: 20 }),
		note: text(
			400,
			392,
			'The sulphur comes from $\\ce{H2S}$, so the oxygen should come from $\\ce{H2O}$',
			{
				size: 16,
				bold: false
			}
		)
	};
}

// ── Step 3: heavy oxygen ────────────────────────────────────────────────────
function heavyOxygen(): Entities {
	return {
		fa: glass('conical', 210, 330, {
			fill: 0.65,
			liquid: 'result',
			liquidAlpha: 0.3,
			bubbles: 6,
			phase: 0.5
		}),
		fb: glass('conical', 590, 330, {
			fill: 0.65,
			liquid: 'result',
			liquidAlpha: 0.3,
			bubbles: 6,
			phase: 0.5
		}),
		aIn: text(210, 368, 'water labelled: $\\ce{H2^{18}O}$', { size: 17, tone: 'error' }),
		aIn2: text(210, 396, 'ordinary $\\ce{CO2}$', { size: 16, bold: false }),
		bIn: text(590, 368, 'carbon dioxide labelled: $\\ce{C^{18}O2}$', { size: 17, tone: 'error' }),
		bIn2: text(590, 396, 'ordinary water', { size: 16, bold: false }),
		aUp: segment(210, 170, 210, 100, { tone: 'muted', width: 3, arrow: 'end' }),
		bUp: segment(590, 170, 590, 100, { tone: 'muted', width: 3, arrow: 'end' }),
		aOut: text(210, 74, 'oxygen given off: labelled', { size: 17, tone: 'error' }),
		bOut: text(590, 74, 'oxygen given off: not labelled', { size: 17 }),
		mid: text(400, 220, 'algae in light', { size: 15, bold: false, tone: 'result' })
	};
}

// ── Step 4: the honest equation ─────────────────────────────────────────────
function honest(): Entities {
	return {
		eq: text(400, 90, '$\\ce{6CO2 + 12H2O -> C6H12O6 + 6H2O + 6O2}$', { size: 28 }),
		t: table(
			150,
			150,
			[
				['Oxygen atoms', 'Start in', 'End in'],
				['12', '6 carbon dioxide', 'glucose (6) and new water (6)'],
				['12', '12 water', '6 oxygen molecules (12)']
			],
			{ colW: [140, 180, 280], rowH: 48, header: true, size: 17, highlightRow: 2 }
		),
		note: text(400, 352, 'Every oxygen atom in the $\\ce{O2}$ comes from water', {
			size: 19,
			tone: 'blue'
		}),
		note2: text(400, 392, 'This is the form NCERT gives; the shorter one is the usual summary', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 5: two stages, two places ──────────────────────────────────────────
function twoStages(): Entities {
	return {
		c: organelle(222, 230, 'chloroplast', {
			s: 0.85,
			labels: ['granum', 'stroma'],
			names: { granum: 'thylakoids (grana)', stroma: 'stroma' }
		}),
		lr: rect(450, 70, 320, 110, { tone: 'result', fill: 0.1, width: 2 }),
		lrT: text(610, 96, 'Light reactions', { size: 18, tone: 'result' }),
		lrT2: text(610, 126, 'on the thylakoid membranes', { size: 15, bold: false }),
		lrT3: text(610, 154, 'water → oxygen; make ATP, NADPH', { size: 15, bold: false }),
		cc: rect(450, 270, 320, 110, { tone: 'given', fill: 0.1, width: 2 }),
		ccT: text(610, 296, 'Calvin cycle', { size: 18, tone: 'given' }),
		ccT2: text(610, 326, 'in the stroma', { size: 15, bold: false }),
		ccT3: text(610, 354, '$\\ce{CO2}$ → sugar; uses ATP, NADPH', { size: 15, bold: false }),
		down: segment(570, 184, 570, 264, { tone: 'accent', width: 3, arrow: 'end' }),
		downT: text(560, 224, 'ATP, NADPH', { size: 15, tone: 'accent', anchor: 'end' }),
		up: segment(650, 264, 650, 184, { tone: 'muted', width: 3, arrow: 'end' }),
		upT: text(662, 224, 'ADP, $\\ce{NADP+}$', { size: 15, tone: 'muted', anchor: 'start' })
	};
}

// ── Step 6: photosystems ────────────────────────────────────────────────────
function photosystem(id: string, cx: number, rc: string, name: string): Entities {
	const out: Entities = {
		[`${id}Rc`]: circle(cx, 225, 22, { tone: 'teal', filled: true }),
		[`${id}RcT`]: text(cx, 225, rc, { size: 14 }),
		[`${id}N`]: text(cx, 345, name, { size: 18, tone: 'result' }),
		[`${id}N2`]: text(cx, 372, `reaction centre: ${rc}`, { size: 15, bold: false })
	};
	for (let i = 0; i < 8; i++) {
		const a = (i / 8) * Math.PI * 2;
		const x = Math.round(cx + Math.cos(a) * 70);
		const y = Math.round(225 + Math.sin(a) * 42);
		out[`${id}p${i}`] = circle(x, y, 12, { tone: i % 3 === 0 ? 'given' : 'result', filled: true });
	}
	out[`${id}L`] = segment(cx - 70, 60, cx - 34, 150, { tone: 'given', width: 4, arrow: 'end' });
	out[`${id}LT`] = text(cx - 76, 48, 'light', { size: 15, tone: 'given' });
	return out;
}

function photosystems(): Entities {
	return {
		memTop: rect(40, 170, 720, 6, { tone: 'teal', fill: 0.6, width: 0 }),
		memBot: rect(40, 274, 720, 6, { tone: 'teal', fill: 0.6, width: 0 }),
		memT: text(400, 140, 'thylakoid membrane', { size: 15, tone: 'teal' }),
		...photosystem('a', 230, 'P680', 'Photosystem II'),
		...photosystem('b', 570, 'P700', 'Photosystem I'),
		ant: text(400, 225, '← antenna pigments →', { size: 15, bold: false }),
		note: text(400, 412, 'Numbered in the order they were discovered, not the order they work', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Steps 7–8: the Z-scheme ─────────────────────────────────────────────────
function zScheme(full: boolean): Entities {
	const out: Entities = {
		axis: segment(36, 400, 36, 60, { tone: 'muted', width: 2, arrow: 'end' }),
		axisT: text(48, 46, 'energy of the electron', { size: 14, tone: 'muted', anchor: 'start' }),
		water: text(132, 410, '$\\ce{2H2O -> 4H+ + O2 + 4e-}$', { size: 16, tone: 'blue' }),
		wArr: segment(140, 390, 186, 344, { tone: 'blue', width: 3, arrow: 'end' }),
		p680: circle(200, 330, 13, { tone: 'teal', filled: true }),
		p680T: text(222, 336, 'P680', { size: 16, tone: 'teal', anchor: 'start' }),
		l1: segment(96, 240, 180, 314, { tone: 'given', width: 3, arrow: 'end', dashed: true }),
		l1T: text(90, 226, 'light', { size: 15, tone: 'given' }),
		up1: segment(200, 314, 200, 128, { tone: 'result', width: 4, arrow: 'end' }),
		a1: circle(214, 116, 9, { tone: 'ink', filled: true }),
		a1T: text(196, 92, 'acceptor', { size: 14, bold: false }),
		ch1: segment(224, 122, 304, 180, { tone: 'accent', width: 3, arrow: 'end' }),
		ch2: segment(310, 185, 394, 246, { tone: 'accent', width: 3, arrow: 'end' }),
		ch3: segment(400, 252, 486, 310, { tone: 'accent', width: 3, arrow: 'end' }),
		chT: text(330, 140, 'carrier chain', { size: 15, tone: 'accent', anchor: 'start' }),
		chT2: text(330, 162, '(cytochromes)', {
			size: 14,
			tone: 'accent',
			anchor: 'start',
			bold: false
		}),
		atp: text(300, 250, 'energy used to', { size: 14, tone: 'accent', anchor: 'end', bold: false }),
		atp2: text(300, 270, 'make ATP', { size: 14, tone: 'accent', anchor: 'end' }),
		p700: circle(500, 322, 13, { tone: 'teal', filled: true, alpha: full ? 1 : 0.25 }),
		scale: text(680, 412, 'sketch: heights not to scale', { size: 14, tone: 'muted', bold: false })
	};
	if (!full) {
		out.p700T = text(522, 328, 'on to PS I', { size: 16, tone: 'muted', anchor: 'start' });
		return out;
	}
	return {
		...out,
		p700T: text(522, 336, 'P700', { size: 16, tone: 'teal', anchor: 'start' }),
		l2: segment(420, 396, 486, 336, { tone: 'given', width: 3, arrow: 'end', dashed: true }),
		l2T: text(400, 412, 'light', { size: 15, tone: 'given' }),
		up2: segment(500, 306, 500, 92, { tone: 'result', width: 4, arrow: 'end' }),
		a2: circle(514, 80, 9, { tone: 'ink', filled: true }),
		a2T: text(514, 56, 'acceptor', { size: 14, bold: false }),
		fd: segment(524, 86, 596, 126, { tone: 'accent', width: 3, arrow: 'end' }),
		fdT: text(570, 84, 'ferredoxin', { size: 14, bold: false, anchor: 'start' }),
		nr: segment(602, 132, 640, 170, { tone: 'accent', width: 3, arrow: 'end' }),
		nadph: text(690, 196, '$\\ce{NADP+ + 2e- + H+}$', { size: 16 }),
		nadph2: text(690, 226, '→ NADPH', { size: 18, tone: 'accent' }),
		nrT: text(690, 258, 'by NADP⁺ reductase', { size: 14, bold: false })
	};
}

// ── Step 9: cyclic flow ─────────────────────────────────────────────────────
function cyclic(): Entities {
	return {
		axis: segment(36, 400, 36, 60, { tone: 'muted', width: 2, arrow: 'end' }),
		axisT: text(48, 46, 'energy of the electron', { size: 14, tone: 'muted', anchor: 'start' }),
		p700: circle(300, 320, 13, { tone: 'teal', filled: true }),
		p700T: text(280, 326, 'P700', { size: 16, tone: 'teal', anchor: 'end' }),
		l2: segment(200, 400, 288, 334, { tone: 'given', width: 3, arrow: 'end', dashed: true }),
		l2T: text(180, 386, 'far-red light', { size: 15, tone: 'given', anchor: 'end' }),
		up2: segment(300, 304, 300, 112, { tone: 'result', width: 4, arrow: 'end' }),
		a2: circle(314, 100, 9, { tone: 'ink', filled: true }),
		a2T: text(314, 76, 'acceptor', { size: 14, bold: false }),
		back1: segment(326, 108, 440, 150, { tone: 'accent', width: 3, arrow: 'end' }),
		back2: segment(446, 160, 446, 260, { tone: 'accent', width: 3, arrow: 'end' }),
		back3: segment(440, 270, 318, 318, { tone: 'accent', width: 3, arrow: 'end' }),
		atp: text(462, 210, 'makes ATP', { size: 16, tone: 'accent', anchor: 'start' }),
		info: rect(560, 90, 210, 170, { tone: 'muted', fill: 0.05, width: 1.5 }),
		i1: text(665, 120, 'Cyclic flow', { size: 17 }),
		i2: text(665, 152, 'PS I only', { size: 15, bold: false }),
		i3: text(665, 180, 'ATP: yes', { size: 15, tone: 'accent' }),
		i4: text(665, 208, 'NADPH: no', { size: 15, tone: 'muted' }),
		i5: text(665, 236, 'oxygen: no', { size: 15, tone: 'muted' }),
		where: text(560, 320, 'in the stroma lamellae,', { size: 15, bold: false, anchor: 'start' }),
		where2: text(560, 344, 'which have no PS II', { size: 15, bold: false, anchor: 'start' })
	};
}

const lesson: LessonInput = {
	id: 'light-reactions',
	title: 'The light reactions: splitting water',
	summary:
		'The oxygen you breathe was torn out of water by sunlight. Follow how two photosystems use light to split water and power a stream of electrons.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['pigments-and-light'],
	metrics: [],
	goals: [
		{ text: 'Explain how we know the oxygen comes from water', step: 3 },
		{ text: 'Say where the light reactions and the Calvin cycle happen', step: 5 },
		{ text: 'Trace electrons from water through PS II and PS I to NADPH', step: 8 },
		{ text: 'Compare cyclic and non-cyclic electron flow', step: 9 }
	],
	steps: [
		{
			short: 'Whose oxygen?',
			chapter: 'problem',
			title: 'The oxygen you breathe came from water',
			body: [
				'Look at the photosynthesis equation. Oxygen atoms go in twice, in carbon dioxide and in water, and come out in oxygen gas. Most people guess the oxygen gas is split off the carbon dioxide.',
				'It is not. Every oxygen atom in the gas a plant gives off was once part of a water molecule. <b>How could anyone find that out?</b>'
			],
			changes: ['+ the summary equation', '+ two possible sources of the oxygen'],
			scene: { entities: whoseOxygen() }
		},
		{
			short: 'Van Niel',
			chapter: 'prove',
			title: 'A clue from purple bacteria',
			body: [
				'In the 1930s the microbiologist Cornelis van Niel studied purple and green sulphur bacteria. They photosynthesise using hydrogen sulphide ($\\ce{H2S}$) instead of water, and give off yellow <b>sulphur</b>, not oxygen.',
				'The sulphur can only come from the $\\ce{H2S}$. Van Niel argued that plants do the same thing with water: they strip hydrogen from it, and the oxygen is what is left over.'
			],
			changes: ['− summary equation', '+ plant and bacterial equations side by side'],
			scene: { entities: vanNiel() }
		},
		{
			short: 'Heavy oxygen',
			chapter: 'prove',
			title: 'Tracing atoms with heavy oxygen',
			body: [
				'In 1941 Samuel Ruben, Martin Kamen and their colleagues tested the idea with <b>oxygen-18</b>, a heavy but harmless form of oxygen that a mass spectrometer can tell apart. They grew single-celled green algae in light.',
				'When the heavy oxygen was in the <b>water</b>, the oxygen gas given off was heavy. When it was in the <b>carbon dioxide</b>, the oxygen gas was ordinary. The oxygen comes from water.'
			],
			changes: ['− equations', '+ two flasks of algae', '+ which oxygen came out labelled'],
			scene: { entities: heavyOxygen() }
		},
		{
			short: 'Count the atoms',
			chapter: 'derive',
			title: 'Why NCERT writes 12 water molecules',
			body: [
				'If all six $\\ce{O2}$ molecules come from water, that needs 12 oxygen atoms, so 12 water molecules. The oxygen from carbon dioxide ends up in the glucose and in 6 newly made water molecules.',
				'So the fuller equation is $\\ce{6CO2 + 12H2O -> C6H12O6 + 6H2O + 6O2}$. Cancelling six water from each side gives the familiar short form, which is fine as a summary.'
			],
			changes: ['− flasks', '+ the full equation', '+ a table tracking oxygen atoms'],
			scene: { entities: honest() }
		},
		{
			short: 'Two stages',
			chapter: 'explore',
			title: 'Two stages, two places in the chloroplast',
			body: [
				'Photosynthesis runs in two linked stages. The <b>light reactions</b> happen on the <b>thylakoid</b> membranes, flattened sacs stacked into <b>grana</b>. They use light to split water, give off oxygen and make two energy carriers: <b>ATP</b> and <b>NADPH</b>.',
				'The <b>Calvin cycle</b> happens in the <b>stroma</b>, the fluid around the thylakoids. It spends that ATP and NADPH to turn carbon dioxide into sugar, and sends the emptied carriers (ADP and $\\ce{NADP+}$) back.'
			],
			callout: {
				kind: 'tip',
				text: 'Older books call the Calvin cycle the “dark reaction”. It does not need darkness, and it runs by day, using the products of the light reactions.'
			},
			changes: [
				'− equation and table',
				'+ a chloroplast',
				'+ the two stages and what passes between them'
			],
			scene: { entities: twoStages() }
		},
		{
			short: 'Photosystems',
			chapter: 'explore',
			title: 'Photosystems: light catchers in the membrane',
			body: [
				'Pigments in the thylakoid membrane are grouped into <b>photosystems</b>. In each, hundreds of pigment molecules form an <b>antenna</b> (a light-harvesting complex) that funnels energy to one special pair of chlorophyll a molecules: the <b>reaction centre</b>.',
				'There are two kinds. <b>Photosystem II</b> has the reaction centre <b>P680</b>, and <b>photosystem I</b> has <b>P700</b>: the numbers are the wavelengths, in nm, that each absorbs best.'
			],
			callout: {
				kind: 'warn',
				text: 'PS II works first and PS I second. They are numbered in the order they were discovered.'
			},
			changes: ['− chloroplast', '+ a thylakoid membrane with photosystems II and I'],
			scene: { entities: photosystems() }
		},
		{
			short: 'Splitting water',
			chapter: 'derive',
			title: 'PS II: light knocks out electrons, water replaces them',
			body: [
				'Light energy reaching P680 boosts one of its electrons to a high energy, and the electron jumps to an <b>acceptor</b> molecule. P680 is left short of electrons.',
				'It refills them from water. A cluster of proteins on the inner side of the membrane splits water: $\\ce{2H2O -> 4H+ + O2 + 4e-}$. The electrons go to P680, and the oxygen is the by-product we breathe.',
				'The boosted electron now runs downhill along a chain of carriers (plastoquinone, the cytochrome b₆f complex and plastocyanin) to PS I, releasing energy that is used to make ATP.'
			],
			changes: [
				'− photosystems',
				'+ an energy scale',
				'+ water splitting, P680 and the carrier chain'
			],
			scene: { entities: zScheme(false) }
		},
		{
			short: 'The Z-scheme',
			chapter: 'derive',
			title: 'PS I lifts it again: the Z-scheme',
			body: [
				'At PS I, light boosts the electron a second time, from P700 to another acceptor. It passes to <b>ferredoxin</b> and then to the enzyme <b>NADP⁺ reductase</b>, which uses two electrons and a hydrogen ion to make <b>NADPH</b>.',
				'Drawn against energy, the path looks like a sideways Z, so it is called the <b>Z-scheme</b>. Because electrons flow in one direction, from water to NADPH, this is <b>non-cyclic</b> electron flow. It makes ATP, NADPH and oxygen.'
			],
			changes: ['~ P700 lit', '+ a second boost at PS I', '+ ferredoxin and NADPH'],
			scene: { entities: zScheme(true) }
		},
		{
			short: 'Cyclic flow',
			chapter: 'explore',
			title: 'Cyclic flow: ATP only',
			body: [
				'Sometimes electrons boosted at PS I do not go to NADPH. They loop back down the carrier chain to P700, making ATP on the way. This is <b>cyclic</b> electron flow: it uses only PS I, makes ATP, and makes no NADPH and no oxygen.',
				'It happens in the <b>stroma lamellae</b>, the unstacked membranes that lack PS II and NADP⁺ reductase, and NCERT notes it when only light beyond 680 nm is available. It also tops up ATP, because the Calvin cycle needs more ATP than NADPH.'
			],
			changes: ['− PS II and water', '+ electrons looping round PS I'],
			scene: { entities: cyclic() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Van Niel’s bacteria and the oxygen-18 experiments showed that the oxygen given off comes from <b>water</b>.</li><li>The light reactions run on the <b>thylakoid</b> membranes; the Calvin cycle runs in the <b>stroma</b>.</li><li>Photosystems have an antenna of pigments and a reaction centre: <b>PS II (P680)</b> and <b>PS I (P700)</b>.</li><li>Non-cyclic flow (the <b>Z-scheme</b>): water → PS II → carriers → PS I → NADPH, making ATP, NADPH and oxygen.</li><li>Water splitting at PS II: $\\ce{2H2O -> 4H+ + O2 + 4e-}$.</li><li>Cyclic flow uses PS I only and makes ATP alone.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how the downhill run of electrons actually makes ATP, through a membrane that works like a dam.'
			},
			changes: ['~ the full Z-scheme again'],
			scene: { entities: zScheme(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A plant is given water containing heavy oxygen ($^{18}$O) and ordinary carbon dioxide. Where does the heavy oxygen first turn up?',
			choices: [
				{ text: 'In the glucose' },
				{ text: 'In the oxygen gas given off', correct: true },
				{ text: 'In the carbon dioxide breathed out' },
				{ text: 'It stays in the water' }
			],
			explain:
				'Water is split in the light reactions, and its oxygen atoms are released as oxygen gas.'
		},
		{
			kind: 'choice',
			question: 'Which list gives the products of non-cyclic electron flow?',
			choices: [
				{ text: 'ATP only' },
				{ text: 'Glucose and oxygen' },
				{ text: 'ATP, NADPH and oxygen', correct: true }
			],
			explain:
				'Non-cyclic flow splits water (oxygen), makes ATP on the carrier chain and ends by making NADPH.'
		},
		{
			kind: 'choice',
			question: 'Why is the photosystem that works first in the Z-scheme called photosystem II?',
			choices: [
				{ text: 'It was discovered second', correct: true },
				{ text: 'It has two reaction centres' },
				{ text: 'It absorbs light of twice the wavelength' },
				{ text: 'It works second in most plants' }
			],
			explain:
				'The photosystems are numbered in the order they were discovered, not in the order they work.'
		},
		{
			kind: 'choice',
			question: 'In cyclic electron flow, which photosystem is used and what is made?',
			choices: [
				{ text: 'PS II only; oxygen and ATP' },
				{ text: 'Both; NADPH only' },
				{ text: 'PS I only; ATP only', correct: true },
				{ text: 'PS I only; NADPH and ATP' }
			],
			explain:
				'Electrons from PS I loop back to it through the carriers, making ATP but no NADPH and no oxygen.'
		}
	]
};

export default lesson;
