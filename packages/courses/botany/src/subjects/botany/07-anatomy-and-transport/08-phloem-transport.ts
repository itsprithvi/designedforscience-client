import type { Entity } from '@dfs/engine';
import { animal, plant } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 07, phloem-transport.
 * Facts (NCERT Class 11 "Transport in Plants" 11.6 (rationalised; still ISC,
 * TN, A Level 9700); Campbell ch. 36; Taiz & Zeiger): translocation in the
 * phloem goes from source (where sugar is made or released: mature leaves; in
 * spring, storage roots and tubers) to sink (where it is used or stored:
 * growing tips, roots, fruits, tubers); a store can switch from sink to
 * source. Pressure-flow (mass-flow) hypothesis, Ernst Münch, 1930: sucrose
 * is loaded actively (ATP; via companion cells) into sieve tubes at the
 * source; their water potential falls and water enters from the xylem by
 * osmosis, building turgor pressure; at the sink sucrose is unloaded, water
 * leaves (back to the xylem), pressure is lower; the pressure difference
 * drives the sap in bulk from source to sink. Münch's physical model: two
 * osmometers joined by a tube. Girdling (removing a ring of bark, with the
 * phloem): the bark above the ring swells after a few weeks as sugar piles
 * up; the xylem still carries water, so the leaves stay green for a while;
 * the roots slowly starve and the tree can die. Aphids push their stylet into
 * a single sieve tube; with the body cut off, sap keeps exuding for hours,
 * showing the sap is under positive pressure; the exudate is used to sample
 * pure phloem sap. Phloem sap moves at up to about 1 m per hour (Campbell).
 *
 * The stem and aphid stylet, the pressure-flow diagram, Münch's model, the
 * girdled trunk and the sieve-tube close-up are built from generic shapes;
 * the aphid body uses the kit's insect.
 */

type Entities = Record<string, Entity>;

// ── Steps 1, 9: the aphid ──────────────────────────────────────────────────
function aphid(answer: boolean): Entities {
	const out: Entities = {
		stem: rect(330, 30, 120, 390, { tone: 'result', fill: 0.15, width: 2 }),
		ph: rect(352, 30, 22, 390, { tone: 'given', fill: 0.35, width: 1.5 }),
		xy: rect(392, 30, 22, 390, { tone: 'blue', fill: 0.2, width: 1.5 }),
		bug: animal(160, 160, 'insect', { s: 0.5, facing: 'right', alpha: 0.35 }),
		cutT: text(160, 230, 'body cut away', { size: 15, tone: 'muted' }),
		sty: segment(250, 220, 362, 220, { tone: 'ink', width: 2.5 }),
		drop: circle(244, 222, 10, { tone: 'given', filled: true }),
		drop2: circle(240, 250, 7, { tone: 'given', filled: true }),
		styL: segment(300, 226, 300, 290, { tone: 'muted', width: 1.2 }),
		styT: text(300, 310, 'mouthparts (stylet)', { size: 15 }),
		phL: segment(363, 120, 520, 110, { tone: 'muted', width: 1.2 }),
		phLab: text(528, 116, 'phloem', { size: 16, tone: 'given', anchor: 'start' }),
		xyL: segment(403, 170, 520, 170, { tone: 'muted', width: 1.2 }),
		xyLab: text(528, 176, 'xylem', { size: 16, tone: 'blue', anchor: 'start' })
	};
	if (!answer) {
		out.q = text(640, 300, '?', { size: 52, tone: 'unknown' });
		out.qT = text(640, 356, 'What pushes the sap out?', { size: 17, tone: 'unknown' });
	} else {
		out.pA = segment(363, 60, 363, 200, { tone: 'given', width: 4, arrow: 'end' });
		out.pT = text(528, 260, 'sap under pressure', { size: 17, tone: 'given', anchor: 'start' });
		out.pT2 = text(528, 286, 'in the sieve tube', { size: 17, tone: 'given', anchor: 'start' });
	}
	return out;
}

// ── Step 2: sources and sinks ──────────────────────────────────────────────
function sources(): Entities {
	return {
		p: plant(250, 228, 'dicot', { s: 0.9, arrows: ['sugar'], phase: 1 }),
		info: panel(
			470,
			90,
			300,
			[
				'Source: where sugar is made or released',
				'mature leaves; in spring, stored roots',
				'Sink: where sugar is used or stored',
				'buds, roots, fruits, tubers'
			],
			{ title: 'Translocation', size: 15, lineH: 38 }
		)
	};
}

// ── Steps 3–5: the pressure-flow diagram ───────────────────────────────────
type Stage = 1 | 2 | 3;

function flow(stage: Stage): Entities {
	const out: Entities = {
		xyl: rect(170, 70, 50, 330, { tone: 'blue', fill: 0.15, width: 2.5 }),
		xT: text(195, 50, 'xylem', { size: 17, tone: 'blue' }),
		xUp: segment(195, 370, 195, 110, { tone: 'blue', width: 3, arrow: 'end' }),
		phl: rect(380, 70, 50, 330, { tone: 'given', fill: 0.15, width: 2.5 }),
		pT: text(405, 50, 'sieve tube', { size: 17, tone: 'given' }),
		src: rect(470, 70, 170, 80, { tone: 'result', fill: 0.2, width: 2 }),
		srcT: text(555, 115, 'source: leaf cells', { size: 15, tone: 'result' }),
		snk: rect(470, 320, 170, 80, { tone: 'accent', fill: 0.15, width: 2 }),
		snkT: text(555, 365, 'sink: root or fruit', { size: 15, tone: 'accent' })
	};
	// Sucrose dots: many at the top of the sieve tube, fewer at the bottom.
	[
		[395, 90],
		[415, 100],
		[398, 120],
		[418, 135],
		[400, 150]
	].forEach(([x, y], i) => {
		out[`su${i}`] = circle(x!, y!, 5, { tone: 'given', filled: true });
	});
	out.load = segment(468, 110, 434, 110, { tone: 'given', width: 3.5, arrow: 'end' });
	out.loadT = text(660, 70, 'sucrose loaded', { size: 15, tone: 'given', anchor: 'start' });
	out.loadT2 = text(660, 92, 'using ATP', { size: 15, tone: 'given', anchor: 'start' });
	if (stage >= 2) {
		out.wIn = segment(222, 120, 376, 120, { tone: 'blue', width: 3.5, arrow: 'end' });
		out.wInT = text(300, 104, 'water follows', { size: 15, tone: 'blue' });
		out.hiT = text(300, 160, 'high pressure', { size: 16, tone: 'error' });
	}
	if (stage >= 3) {
		out.down = segment(405, 170, 405, 310, { tone: 'given', width: 5, arrow: 'end' });
		out.downT = text(300, 240, 'sap flows', { size: 16, tone: 'given' });
		out.unload = segment(434, 360, 468, 360, { tone: 'given', width: 3.5, arrow: 'end' });
		out.unT = text(660, 340, 'sucrose', { size: 15, tone: 'accent', anchor: 'start' });
		out.unT2 = text(660, 362, 'unloaded', { size: 15, tone: 'accent', anchor: 'start' });
		out.wOut = segment(376, 350, 222, 350, { tone: 'blue', width: 3.5, arrow: 'end' });
		out.loT = text(300, 395, 'lower pressure', { size: 16, tone: 'blue' });
		out.sd = circle(407, 375, 5, { tone: 'given', filled: true });
	}
	return out;
}

// ── Step 6: Münch's model ──────────────────────────────────────────────────
function munch(): Entities {
	const out: Entities = {
		tank: polygon([80, 170, 80, 400, 720, 400, 720, 170], { tone: 'ink', width: 2.5, open: true }),
		water: rect(82, 200, 636, 198, { tone: 'blue', fill: 0.12, width: 0 }),
		a: circle(220, 300, 70, { tone: 'given', dashed: true }),
		b: circle(580, 300, 70, { tone: 'given', dashed: true }),
		tube: polygon([220, 230, 220, 120, 580, 120, 580, 230], {
			tone: 'given',
			width: 6,
			open: true
		}),
		arrow: segment(300, 100, 500, 100, { tone: 'given', width: 4, arrow: 'end' }),
		aT: text(220, 60, 'A: strong sugar solution', { size: 16, tone: 'given' }),
		bT: text(580, 60, 'B: weak sugar solution', { size: 16, tone: 'given' }),
		wA: segment(120, 300, 146, 300, { tone: 'blue', width: 3.5, arrow: 'end' }),
		wB: segment(654, 300, 690, 300, { tone: 'blue', width: 3.5, arrow: 'end' }),
		cap: text(400, 430, 'Two bags with membranes, in water, joined by a tube', {
			size: 15,
			bold: false
		})
	};
	for (let i = 0; i < 9; i++)
		out[`da${i}`] = circle(190 + (i % 3) * 30, 270 + Math.floor(i / 3) * 30, 6, {
			tone: 'given',
			filled: true
		});
	out.db0 = circle(565, 290, 6, { tone: 'given', filled: true });
	out.db1 = circle(595, 315, 6, { tone: 'given', filled: true });
	return out;
}

// ── Step 7: girdling ───────────────────────────────────────────────────────
function girdle(): Entities {
	return {
		wood: rect(370, 40, 60, 370, { tone: 'accent', fill: 0.25, width: 1.5 }),
		barkUp: polygon([350, 40, 370, 40, 370, 200, 342, 200, 336, 180, 346, 120], {
			tone: 'given',
			fill: 0.4,
			width: 2
		}),
		barkUpR: polygon([430, 40, 450, 40, 454, 120, 464, 180, 458, 200, 430, 200], {
			tone: 'given',
			fill: 0.4,
			width: 2
		}),
		barkLo: rect(352, 250, 18, 160, { tone: 'given', fill: 0.4, width: 2 }),
		barkLoR: rect(430, 250, 18, 160, { tone: 'given', fill: 0.4, width: 2 }),
		ringL: segment(440, 225, 560, 225, { tone: 'muted', width: 1.2 }),
		ringT: text(568, 230, 'ring of bark removed', { size: 16, anchor: 'start' }),
		swL: segment(466, 175, 560, 150, { tone: 'muted', width: 1.2 }),
		swT: text(568, 146, 'bark swells above:', { size: 16, tone: 'given', anchor: 'start' }),
		swT2: text(568, 170, 'sugar piles up', { size: 16, tone: 'given', anchor: 'start' }),
		rootT: text(568, 330, 'below: roots', {
			size: 16,
			tone: 'error',
			anchor: 'start'
		}),
		rootT2: text(568, 354, 'slowly starve', {
			size: 16,
			tone: 'error',
			anchor: 'start'
		}),
		rootL: segment(452, 330, 560, 325, { tone: 'muted', width: 1.2 }),
		woodT: text(250, 300, 'wood (xylem)', { size: 16, tone: 'blue', anchor: 'end' }),
		woodT2: text(250, 324, 'still carries water up', {
			size: 15,
			tone: 'blue',
			anchor: 'end',
			bold: false
		}),
		woodL: segment(256, 305, 392, 305, { tone: 'muted', width: 1.2 }),
		sugarA: segment(360, 60, 360, 170, { tone: 'given', width: 3, arrow: 'end' })
	};
}

// ── Step 8: a stylet in one sieve tube ─────────────────────────────────────
function stylet(): Entities {
	const out: Entities = {
		cc: rect(470, 60, 34, 340, { tone: 'teal', fill: 0.12, width: 1.5 }),
		ccN: circle(487, 230, 7, { tone: 'unknown', filled: true }),
		st: rect(370, 60, 100, 340, { tone: 'given', fill: 0.12, width: 2.5 }),
		sty: segment(140, 230, 420, 230, { tone: 'ink', width: 3 }),
		drop: circle(130, 236, 16, { tone: 'given', filled: true }),
		dropT: text(130, 290, 'pure phloem sap', { size: 16, tone: 'given' }),
		dropT2: text(130, 314, 'oozes for hours', { size: 15, bold: false }),
		styT: text(280, 214, 'stylet', { size: 15 }),
		ccT: text(520, 100, 'companion cell', { size: 15, tone: 'teal', anchor: 'start' }),
		stT: text(420, 40, 'sieve tube', { size: 16, tone: 'given' }),
		info: panel(
			560,
			250,
			215,
			['sugar: mostly sucrose', 'under positive pressure', 'moves up to ~1 m per hour'],
			{ size: 15, lineH: 34 }
		)
	};
	for (const y of [140, 320])
		out[`sp${y}`] = segment(370, y, 470, y, { tone: 'given', width: 3, dashed: true });
	return out;
}

const M0 = { from: '?', push: '?' };
const M1 = { from: 'source → sink', push: '?' };
const M2 = { from: 'source → sink', push: 'pressure difference' };

const lesson: LessonInput = {
	id: 'phloem-transport',
	title: 'Moving sugar: the pressure-flow model',
	summary:
		'Cut an aphid off its mouthparts and sweet sap keeps oozing out by itself. See how loading sugar at a leaf builds pressure that pushes phloem sap to roots, fruits and buds.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['water-potential', 'plant-tissues'],
	metrics: [
		{ key: 'from', label: 'Sugar moves' },
		{ key: 'push', label: 'Driven by' }
	],
	goals: [
		{ text: 'Name sources and sinks, and how they can switch', step: 2 },
		{ text: 'Explain loading, water entry and pressure at the source', step: 4 },
		{ text: 'Explain the pressure-flow (mass-flow) model', step: 5 },
		{ text: 'Use girdling and aphids as evidence', step: 8 }
	],
	steps: [
		{
			short: 'An aphid',
			chapter: 'problem',
			title: 'Sap that flows by itself',
			body: [
				'An aphid, a tiny sap-sucking insect, pushes its needle-like mouthparts into a stem and drinks. Scientists cut the feeding aphid away from its mouthparts. Sweet sap keeps oozing out of the stub, drop after drop, for hours.',
				'The aphid is no longer sucking. <b>So what is pushing the sap out?</b>'
			],
			changes: ['+ a stem with phloem and xylem', '+ an aphid’s mouthparts left in the stem'],
			metrics: M0,
			scene: { entities: aphid(false) }
		},
		{
			short: 'Source to sink',
			chapter: 'explore',
			title: 'From sources to sinks',
			body: [
				'You have met the idea: sugar travels in the <b>phloem</b> from a <b>source</b>, where it is made or released, to a <b>sink</b>, where it is used or stored. This is <b>translocation</b>, mostly as sucrose.',
				'Sources and sinks can swap. In summer a carrot root is a sink, filling with sugar. Next spring, when the plant flowers, the same root becomes a source, sending sugar up.'
			],
			changes: ['− stem', '+ a plant with sugar moving from leaves'],
			metrics: M1,
			scene: { entities: sources() }
		},
		{
			short: 'Loading',
			chapter: 'explore',
			title: 'Step 1: sugar is pumped in at the source',
			body: [
				'Draw the phloem beside the xylem. In a leaf, sucrose is moved into the <b>sieve tubes</b>, helped by their companion cells. In many plants it is pumped in against a gradient, so this <b>loading</b> uses ATP.',
				'Now the top of the sieve tube holds a lot of dissolved sugar. Its water potential falls.'
			],
			changes: [
				'− plant',
				'+ xylem, a sieve tube, a source and a sink',
				'+ sucrose loaded at the top'
			],
			metrics: M1,
			scene: { entities: flow(1) }
		},
		{
			short: 'Water in',
			chapter: 'explore',
			title: 'Step 2: water follows, pressure rises',
			body: [
				'The xylem right next to it holds water with a higher water potential. So water flows from the xylem into the sieve tube by <b>osmosis</b>.',
				'The sieve tube is a closed, firm-walled tube, so the extra water raises the pressure inside it. At the source end, the phloem sap is under <b>high pressure</b>.'
			],
			changes: ['+ water from the xylem into the sieve tube', '+ high pressure at the source end'],
			metrics: M1,
			scene: { entities: flow(2) }
		},
		{
			short: 'Mass flow',
			chapter: 'insight',
			title: 'Step 3: unload at the sink, and the sap flows',
			body: [
				'At the sink, sucrose is <b>unloaded</b>: used for growth, or stored as starch. Water follows it out, back to the xylem, so pressure there is <b>lower</b>.',
				'High pressure at one end, low at the other: the whole solution flows from source to sink, like water along a hose. This is the <b>pressure-flow</b> (or <b>mass-flow</b>) model, proposed by Ernst Münch in 1930.'
			],
			callout: {
				kind: 'warn',
				text: 'Sugar is not diffusing along the phloem; that would be far too slow. The whole sap moves in bulk, pushed by pressure.'
			},
			changes: [
				'+ unloading at the sink',
				'+ water back to the xylem',
				'+ sap flowing down the sieve tube'
			],
			metrics: M2,
			scene: { entities: flow(3) }
		},
		{
			short: 'Münch’s model',
			chapter: 'derive',
			title: 'A model you can build',
			body: [
				'Münch tested the idea with a physical model. Two bags of membrane, A with strong sugar solution and B with weak, sit in water and are joined by a tube.',
				'Water enters A by osmosis, the pressure rises, and solution is pushed through the tube into B. It flows until the two are equal. In a plant, loading and unloading keep the difference going, so the flow never stops.'
			],
			changes: ['− plant diagram', '+ Münch’s two-bag model'],
			metrics: M2,
			scene: { entities: munch() }
		},
		{
			short: 'Girdling',
			chapter: 'prove',
			title: 'Evidence: a ring of bark',
			body: [
				'Strip a complete ring of bark from a tree trunk. The bark carries the phloem; the wood, with the xylem, is left. After a few weeks the bark just <b>above</b> the ring swells: sugar coming down from the leaves piles up there.',
				'The leaves stay green for a while, as water still rises through the wood. But the roots below get no sugar, and over months the tree can die.'
			],
			changes: ['− model', '+ a trunk with a ring of bark removed'],
			metrics: M2,
			scene: { entities: girdle() }
		},
		{
			short: 'Aphid tool',
			chapter: 'prove',
			title: 'Evidence: aphids as tiny syringes',
			body: [
				'An aphid’s stylet taps a <b>single sieve tube</b>. Cut away the aphid, and the sap that oozes out is pure phloem sap: very sugary, and its sugar is mostly sucrose.',
				'It keeps flowing because the sieve tube is under <b>positive pressure</b>, as the pressure-flow model predicts. Botanists use it to sample what phloem carries. Tracer experiments show how fast it moves: up to about 1 m an hour.'
			],
			changes: ['− trunk', '+ a stylet in one sieve tube'],
			metrics: M2,
			scene: { entities: stylet() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The plant itself pushes the sap',
			body: [
				'Back to the aphid stub. Nothing is sucking. Sugar loaded near the leaves drew water into the sieve tube, and the pressure built there pushes the sap along the tube and out through any opening, including an aphid’s stylet.',
				'The aphid simply taps into the plant’s own pressurised supply.'
			],
			changes: ['− close-up', '~ the stem and stylet again', '+ the pressure in the sieve tube'],
			metrics: M2,
			scene: { entities: aphid(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Translocation</b>: sugar (mostly sucrose) moves in the phloem from <b>source</b> to <b>sink</b>; a store can switch from sink to source.</li><li>At the source, sucrose is <b>loaded</b> into sieve tubes using ATP; water follows from the xylem by osmosis; pressure rises.</li><li>At the sink, sucrose is <b>unloaded</b>, water leaves, pressure falls.</li><li>The pressure difference drives <b>mass flow</b>: the <b>pressure-flow model</b> (Münch, 1930).</li><li>Evidence: <b>girdling</b> makes bark swell above the ring; <b>aphid stylets</b> ooze sap under pressure.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what does the plant do with the sugar? Photosynthesis, step by step.'
			},
			changes: ['~ the pressure-flow diagram again'],
			metrics: M2,
			scene: { entities: flow(3) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'In spring, a potato tuber sprouts new shoots. In which direction does sugar move in its phloem?',
			choices: [
				{ text: 'From the shoots down into the tuber' },
				{ text: 'From the tuber up into the shoots', correct: true },
				{ text: 'It does not move until the leaves open' }
			],
			explain: 'The tuber is now the source and the growing shoots are the sink.'
		},
		{
			kind: 'choice',
			question: 'In the pressure-flow model, why does water enter the sieve tube at the source?',
			choices: [
				{ text: 'Loaded sucrose lowers its water potential', correct: true },
				{ text: 'Companion cells pump water in using ATP' },
				{ text: 'The xylem pushes water in under high pressure' }
			],
			explain:
				'Sucrose makes the sieve-tube sap more concentrated, so water flows in by osmosis from the xylem.'
		},
		{
			kind: 'choice',
			question: 'A ring of bark is removed from a mango tree. What happens over the next weeks?',
			choices: [
				{ text: 'The leaves wilt within hours' },
				{ text: 'The bark below the ring swells' },
				{ text: 'The bark above the ring swells', correct: true },
				{ text: 'Nothing, because sugar travels in the wood' }
			],
			explain:
				'Sugar moving down in the phloem cannot cross the gap, so it collects above the ring.'
		},
		{
			kind: 'choice',
			question: 'What does sap oozing for hours from a cut aphid stylet show?',
			choices: [
				{ text: 'Aphids keep sucking after death' },
				{ text: 'Phloem sap is under positive pressure', correct: true },
				{ text: 'The leaves pull the sap upwards' }
			],
			explain:
				'The sap is pushed out by pressure in the sieve tube, as the pressure-flow model predicts.'
		}
	]
};

export default lesson;
