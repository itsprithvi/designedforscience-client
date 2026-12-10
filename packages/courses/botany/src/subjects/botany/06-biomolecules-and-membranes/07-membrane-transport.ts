import type { Entity } from '@dfs/engine';
import { membrane } from '@dfs/kit-bio-2d';
import { axes, circle, plot, polygon, rect, sample, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 06, membrane-transport.
 * Fluid mosaic model: S. J. Singer and G. L. Nicolson, 1972. Simple
 * diffusion (O2, CO2 through the bilayer), facilitated diffusion (channel and
 * carrier proteins), osmosis through aquaporins (first identified by Peter
 * Agre's group, 1992), active transport by ATP-driven pumps (root hairs take
 * up mineral ions against the gradient), endocytosis and exocytosis (Golgi
 * vesicles deliver cell-wall material). Beetroot: the red pigments are
 * betacyanins (mainly betanin) stored in the vacuole; heat damages the
 * tonoplast and cell membrane and the pigment leaks out (A Level practical,
 * measured with a colorimeter). The leak curve is schematic. Beakers, cells,
 * vesicles and the curve are generic shapes.
 */

type Entities = Record<string, Entity>;

// ── Step 1: beetroot in water ───────────────────────────────────────────────
function beaker(id: string, x: number, hot: boolean): Entities {
	const out: Entities = {
		[`${id}glass`]: polygon([x - 110, 120, x - 110, 340, x + 110, 340, x + 110, 120], {
			tone: 'muted',
			open: true,
			width: 3
		}),
		[`${id}water`]: rect(x - 107, 170, 214, 167, {
			tone: hot ? 'error' : 'blue',
			fill: hot ? 0.35 : 0.1,
			width: 1
		})
	};
	[
		[-50, 300],
		[10, 310],
		[55, 295],
		[-15, 270]
	].forEach(([dx, y], i) => {
		out[`${id}c${i}`] = rect(x + dx! - 16, y! - 16, 32, 32, { tone: 'error', fill: 0.75 });
	});
	return out;
}

function beakers(): Entities {
	return {
		...beaker('a', 210, false),
		aL: text(210, 380, 'cold water: stays clear', { size: 17, tone: 'blue' }),
		...beaker('b', 590, true),
		bL: text(590, 380, 'hot water: turns red', { size: 17, tone: 'error' }),
		top: text(400, 70, 'cubes of raw beetroot, rinsed, then left for 20 minutes', {
			size: 16,
			bold: false
		}),
		q: text(400, 230, '?', { size: 40, tone: 'unknown' })
	};
}

// ── Steps with a moving membrane (slider) ───────────────────────────────────
type Mode = 'diffusion' | 'facilitated' | 'osmosis' | 'active';

function crossing(mode: Mode, p: number) {
	const phase = [0, 0.5, 1][Math.max(0, Math.min(2, Math.round(p)))]!;
	const m =
		mode === 'diffusion'
			? membrane(330, 225, 'diffusion', {
					phase,
					labels: ['particles', 'bilayer'],
					names: { particles: 'oxygen' }
				})
			: mode === 'facilitated'
				? membrane(330, 225, 'diffusion', {
						phase,
						proteins: ['channel', 'carrier'],
						labels: ['channel', 'carrier', 'particles'],
						names: { particles: 'ion' }
					})
				: mode === 'osmosis'
					? membrane(330, 225, 'osmosis', {
							phase,
							proteins: ['channel'],
							labels: ['channel', 'water', 'solute'],
							names: {
								channel: 'aquaporin',
								outside: 'more dilute solution',
								inside: 'more concentrated solution'
							}
						})
					: membrane(330, 225, 'active', {
							phase,
							proteins: ['pump'],
							labels: ['pump', 'particles'],
							names: { particles: 'mineral ion' }
						});
	const energy = mode === 'active' ? 'ATP' : 'none';
	const route = {
		diffusion: 'through the bilayer',
		facilitated: 'through proteins',
		osmosis: 'water through aquaporins',
		active: 'pumped, against the gradient'
	}[mode];
	return {
		scene: { entities: { [mode]: m } },
		metrics: { route, energy }
	};
}

// ── Step 2 and recap: the fluid mosaic ──────────────────────────────────────
function mosaic(): Entities {
	return {
		fm: membrane(330, 225, 'none', {
			proteins: ['channel', 'carrier', 'pump'],
			labels: ['heads', 'tails', 'channel', 'carrier', 'pump'],
			names: { channel: 'channel', carrier: 'carrier', pump: 'pump' }
		})
	};
}

// ── Step 7: bulk transport ──────────────────────────────────────────────────
function bulk(): Entities {
	return {
		memL: polygon(
			[
				40, 180, 150, 180, 160, 200, 165, 240, 185, 265, 215, 265, 235, 240, 240, 200, 250, 180,
				360, 180
			],
			{ tone: 'teal', open: true, width: 5 }
		),
		inA: circle(188, 232, 7, { tone: 'given', filled: true }),
		inB: circle(212, 244, 7, { tone: 'given', filled: true }),
		inC: circle(203, 213, 7, { tone: 'given', filled: true }),
		pinch: segment(200, 280, 200, 300, { arrow: 'end', width: 2.5 }),
		vesL: circle(200, 340, 32, { tone: 'teal' }),
		vA: circle(190, 335, 7, { tone: 'given', filled: true }),
		vB: circle(210, 348, 7, { tone: 'given', filled: true }),
		endo: text(200, 405, 'endocytosis: taken in', { size: 17 }),
		memR: polygon(
			[440, 180, 560, 180, 565, 200, 575, 225, 600, 240, 625, 225, 635, 200, 640, 180, 760, 180],
			{ tone: 'teal', open: true, width: 5 }
		),
		outA: circle(590, 150, 7, { tone: 'result', filled: true }),
		outB: circle(612, 128, 7, { tone: 'result', filled: true }),
		outC: circle(598, 104, 7, { tone: 'result', filled: true }),
		up: segment(600, 295, 600, 260, { arrow: 'end', width: 2.5 }),
		vesR: circle(600, 335, 30, { tone: 'teal' }),
		rA: circle(592, 330, 7, { tone: 'result', filled: true }),
		rB: circle(610, 342, 7, { tone: 'result', filled: true }),
		exo: text(600, 405, 'exocytosis: sent out', { size: 17 }),
		outside: text(400, 120, 'outside the cell', { size: 16, tone: 'muted' }),
		inside: text(400, 260, 'inside the cell', { size: 16, tone: 'muted' })
	};
}

// ── Step 8: the beetroot experiment ─────────────────────────────────────────
const BF = { x: 140, y: 90, w: 520, h: 250, xmin: 0, xmax: 80, ymin: 0, ymax: 110 };
const leak = (T: number) => 6 + 94 / (1 + Math.exp(-(T - 57) / 4.5));

function experiment(): Entities {
	return {
		ax: axes(BF, {
			xstep: 10,
			ystep: 1000,
			xlabel: 'temperature (°C)',
			ylabel: 'redness of the water',
			grid: false
		}),
		curve: plot(BF, sample(BF, leak, 140), {
			tone: 'error',
			width: 3,
			dots: [
				10,
				leak(10),
				20,
				leak(20),
				30,
				leak(30),
				40,
				leak(40),
				50,
				leak(50),
				60,
				leak(60),
				70,
				leak(70)
			]
		}),
		lowL: text(250, 270, 'membranes intact: little leaks', {
			size: 15,
			tone: 'blue',
			anchor: 'start'
		}),
		highL: text(548, 110, 'membranes damaged', { size: 15, tone: 'error', anchor: 'end' }),
		note: text(400, 420, 'schematic: the steep rise is often seen somewhere above about 40 °C', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 9: inside a beetroot cell ──────────────────────────────────────────
function beetCell(id: string, x: number, hot: boolean): Entities {
	const out: Entities = {
		[`${id}wall`]: rect(x - 140, 110, 280, 220, { tone: 'result', fill: 0.02, width: 3 }),
		[`${id}mem`]: rect(x - 132, 118, 264, 204, { tone: 'teal', fill: 0.05, dashed: hot }),
		[`${id}vac`]: rect(x - 95, 150, 190, 140, {
			tone: 'error',
			fill: hot ? 0.15 : 0.45,
			dashed: hot
		}),
		[`${id}nuc`]: circle(x - 112, 220, 12, { tone: 'unknown', filled: true })
	};
	if (hot) {
		[
			[-120, 140],
			[118, 300],
			[-118, 305],
			[120, 135],
			[-160, 200],
			[160, 250],
			[-30, 350],
			[40, 90],
			[165, 160],
			[-162, 290]
		].forEach(([dx, y], i) => {
			out[`${id}r${i}`] = circle(x + dx!, y!, 6, { tone: 'error', filled: true });
		});
	}
	return out;
}

function cells(): Entities {
	return {
		...beetCell('a', 205, false),
		aT: text(205, 70, 'cold: pigment held in the vacuole', { size: 16, tone: 'blue' }),
		aV: text(205, 220, 'betacyanin', { size: 15, tone: 'error' }),
		...beetCell('b', 595, true),
		bT: text(595, 70, 'hot: membranes leak', { size: 16, tone: 'error' }),
		bV: text(595, 220, 'pigment escaping', { size: 15, tone: 'error' }),
		key: text(400, 385, 'dashed: membrane damaged by heat (vacuole membrane and cell membrane)', {
			size: 15,
			bold: false
		})
	};
}

const DONE = { route: 'four ways in and out', energy: 'only active transport uses ATP' };

const lesson: LessonInput = {
	id: 'membrane-transport',
	title: 'The cell membrane: a gate that chooses',
	summary:
		'Raw beetroot keeps its colour in cold water but bleeds red in hot water. Build the fluid mosaic membrane, follow molecules across it by diffusion, through channels and carriers, by osmosis and by pumps, and find out what heat breaks.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['lipids', 'proteins', 'diffusion-and-osmosis'],
	metrics: [
		{ key: 'route', label: 'Route across' },
		{ key: 'energy', label: 'Energy from the cell' }
	],
	goals: [
		{ text: 'Describe the fluid mosaic model of the membrane', step: 2 },
		{ text: 'Explain simple and facilitated diffusion', step: 4 },
		{ text: 'Describe osmosis through aquaporins', step: 5 },
		{ text: 'Explain active transport and why it needs ATP', step: 6 },
		{ text: 'Describe endocytosis and exocytosis', step: 7 },
		{ text: 'Explain why heated beetroot leaks its red pigment', step: 9 }
	],
	steps: [
		{
			short: 'Beetroot',
			chapter: 'problem',
			title: 'Why does hot water turn red?',
			body: [
				'Cut raw beetroot into cubes and rinse them. Put some in cold water and some in hot water. After twenty minutes, the cold water is still nearly clear; the hot water is red.',
				'The red was inside the cells all along. <b>What kept it in, and what did the heat break?</b>'
			],
			changes: ['+ beetroot in cold water', '+ beetroot in hot water'],
			metrics: { route: '?', energy: '?' },
			scene: { entities: beakers() }
		},
		{
			short: 'Fluid mosaic',
			chapter: 'explore',
			title: 'A fluid sheet with proteins in it',
			body: [
				'The membrane is a <b>phospholipid bilayer</b> with proteins set in it, some passing right through. The phospholipids, and many of the proteins, can drift sideways, so the sheet behaves like a thin fluid.',
				'Seen from above, the proteins scattered among the lipids look like the tiles of a mosaic. Singer and Nicolson named this the <b>fluid mosaic model</b> in 1972.'
			],
			callout: {
				kind: 'concept',
				text: 'The bilayer is roughly 5–10 nm thick: about ten thousand times thinner than a sheet of paper.'
			},
			changes: ['− the beakers', '+ a stretch of membrane with three kinds of protein'],
			metrics: { route: '?', energy: '?' },
			scene: { entities: mosaic() }
		},
		{
			short: 'Simple diffusion',
			chapter: 'explore',
			title: 'Small molecules slip straight through',
			body: [
				'Drag the slider. Small molecules without a charge, such as oxygen and carbon dioxide, can pass between the phospholipids. They move from where they are more concentrated to where they are less: <b>simple diffusion</b>.',
				'This is how a leaf cell takes in carbon dioxide for photosynthesis and lets out oxygen. The cell spends no energy on it.'
			],
			changes: ['− the proteins', '+ oxygen crossing the bilayer', '+ slider: time'],
			metrics: crossing('diffusion', 0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'Time', min: 0, max: 2, step: 1, value: 0 }]
			},
			scene: crossing('diffusion', 0).scene,
			live: (v) => crossing('diffusion', Number(v.p) || 0)
		},
		{
			short: 'Through proteins',
			chapter: 'explore',
			title: 'Channels and carriers: facilitated diffusion',
			body: [
				'Ions and larger polar molecules such as glucose are repelled by the oily middle of the bilayer. They cross through proteins instead. A <b>channel protein</b> is a water-filled pore, often with a gate. A <b>carrier protein</b> binds the molecule and changes shape to release it on the other side.',
				'They still move down the concentration gradient, and no energy from the cell is used. This is <b>facilitated diffusion</b>.'
			],
			changes: ['~ ions instead of oxygen', '+ a channel protein', '+ a carrier protein'],
			metrics: crossing('facilitated', 0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'Time', min: 0, max: 2, step: 1, value: 0 }]
			},
			scene: crossing('facilitated', 0).scene,
			live: (v) => crossing('facilitated', Number(v.p) || 0)
		},
		{
			short: 'Aquaporins',
			chapter: 'explore',
			title: 'Water has its own channels',
			body: [
				'Some water seeps through the bilayer, but much of it crosses plant membranes through <b>aquaporins</b>, channel proteins that let water through in single file. Peter Agre’s group identified the first one in 1992.',
				'Osmosis is the net movement of water across the membrane, from the more dilute side to the more concentrated side. The sugar on the concentrated side cannot follow.'
			],
			changes: ['~ water and sugar instead of ions', '~ the channel is an aquaporin'],
			metrics: crossing('osmosis', 0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'Time', min: 0, max: 2, step: 1, value: 0 }]
			},
			scene: crossing('osmosis', 0).scene,
			live: (v) => crossing('osmosis', Number(v.p) || 0)
		},
		{
			short: 'Active transport',
			chapter: 'explore',
			title: 'Pumping uphill costs energy',
			body: [
				'Root hair cells hold mineral ions, such as nitrate and potassium, at higher concentrations than the soil water outside. To take in more, they must move ions <b>against</b> the concentration gradient.',
				'<b>Pump proteins</b> do this, using energy from <b>ATP</b> made in respiration. This is <b>active transport</b>. Roots short of oxygen, as in waterlogged soil, make less ATP, and their uptake of these ions falls.'
			],
			callout: {
				kind: 'warn',
				text: 'Diffusion and osmosis are passive: the cell spends no energy on them. Only active transport and bulk transport use the cell’s energy.'
			},
			changes: ['~ ions crowded inside, few outside', '~ a pump protein with ATP'],
			metrics: crossing('active', 0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'Time', min: 0, max: 2, step: 1, value: 0 }]
			},
			scene: crossing('active', 0).scene,
			live: (v) => crossing('active', Number(v.p) || 0)
		},
		{
			short: 'Bulk transport',
			chapter: 'explore',
			title: 'Wrapping things in membrane',
			body: [
				'Large loads go in or out wrapped in a bubble of membrane, a <b>vesicle</b>. In <b>endocytosis</b> the membrane folds inwards round material and pinches off. In <b>exocytosis</b> a vesicle from inside fuses with the membrane and spills its contents out.',
				'Growing plant cells use exocytosis all the time: vesicles from the Golgi body carry new cell-wall material out to the wall. Both processes use energy from the cell.'
			],
			changes: [
				'− the stretch of bilayer',
				'+ endocytosis: a vesicle pinching inwards',
				'+ exocytosis: a vesicle opening outwards'
			],
			metrics: { route: 'in vesicles', energy: 'ATP' },
			scene: { entities: bulk() }
		},
		{
			short: 'The experiment',
			chapter: 'prove',
			title: 'How we know: measuring the leak',
			body: [
				'Beetroot’s red pigments, the <b>betacyanins</b> (mainly betanin), are stored in the vacuole. To reach the water they must cross two membranes: the vacuole membrane (<b>tonoplast</b>) and the cell membrane.',
				'In the classic practical, equal rinsed cubes sit in water at different temperatures for the same time. A <b>colorimeter</b> measures how red each tube is. Little pigment leaks at low temperatures; above a certain point the leak rises steeply.'
			],
			callout: {
				kind: 'tip',
				text: 'Rinsing first matters: it washes off pigment from the cells the knife cut open, which would leak at any temperature.'
			},
			changes: ['− the vesicles', '+ redness of the water against temperature'],
			metrics: { route: 'pigment through damaged membranes', energy: '—' },
			scene: { entities: experiment() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Heat breaks the gate',
			body: [
				'At high temperature the membrane proteins are <b>denatured</b> and lose their shape, and the phospholipids move so much that gaps open in the bilayer. Both the tonoplast and the cell membrane become leaky.',
				'The betacyanin, held in the vacuole until now, flows out through the damaged membranes and the freely permeable cell wall into the water. Cold water leaves the membranes intact, so the colour stays in.'
			],
			callout: {
				kind: 'insight',
				text: 'Alcohol and detergents also make beetroot bleed: they dissolve the lipids of its membranes.'
			},
			changes: ['− the graph', '+ a beetroot cell in cold water', '+ a beetroot cell in hot water'],
			metrics: DONE,
			scene: { entities: cells() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Fluid mosaic model</b>: a phospholipid bilayer with proteins that can move sideways.</li><li><b>Simple diffusion</b>: small uncharged molecules (oxygen, carbon dioxide) cross the bilayer.</li><li><b>Facilitated diffusion</b>: ions and polar molecules cross through <b>channel</b> and <b>carrier</b> proteins, down the gradient.</li><li><b>Osmosis</b>: water crosses, much of it through <b>aquaporins</b>.</li><li><b>Active transport</b>: pumps move ions against the gradient using <b>ATP</b>.</li><li><b>Endocytosis</b> and <b>exocytosis</b> move large loads in vesicles.</li><li>Heat damages membranes, so beetroot leaks <b>betacyanin</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: how roots, stems and leaves are built, and how water climbs to the top of a tree.'
			},
			changes: ['− the beetroot cells', '+ the membrane with its proteins'],
			metrics: DONE,
			scene: { entities: mosaic() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A root is placed in a solution containing a poison that stops respiration. Which process is most directly affected?',
			choices: [
				{ text: 'Osmosis of water into the root' },
				{ text: 'Diffusion of oxygen into the root' },
				{ text: 'Uptake of mineral ions against their concentration gradient', correct: true }
			],
			explain: 'Without respiration there is little ATP, and only active transport depends on ATP.'
		},
		{
			kind: 'choice',
			question:
				'Glucose crosses a membrane down its concentration gradient through a carrier protein. What is this called?',
			choices: [
				{ text: 'Active transport' },
				{ text: 'Facilitated diffusion', correct: true },
				{ text: 'Simple diffusion' },
				{ text: 'Exocytosis' }
			],
			explain: 'Movement down a gradient through a protein, with no ATP, is facilitated diffusion.'
		},
		{
			kind: 'choice',
			question: 'Why is the membrane model called “fluid”?',
			choices: [
				{ text: 'The membrane is a layer of water' },
				{ text: 'The membrane dissolves in water' },
				{ text: 'Its proteins are all fixed in place' },
				{ text: 'Its phospholipids and many proteins can move sideways', correct: true }
			],
			explain:
				'The parts of the membrane drift past each other, so it behaves like a thin fluid sheet.'
		},
		{
			kind: 'choice',
			question:
				'Beetroot cubes in 70 °C water turn the water deep red. Which part of the cell has the heat mainly damaged?',
			choices: [
				{ text: 'The membranes: the tonoplast and the cell membrane', correct: true },
				{ text: 'The cell wall, which normally holds the pigment in' },
				{ text: 'The nucleus, which makes the pigment' }
			],
			explain:
				'The wall is freely permeable anyway; the pigment is held in by the vacuole and cell membranes, which heat makes leaky.'
		}
	]
};

export default lesson;
