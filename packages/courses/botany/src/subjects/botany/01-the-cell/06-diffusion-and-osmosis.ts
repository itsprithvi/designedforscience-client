import type { Entity } from '@dfs/engine';
import { cell, leaf, membrane } from '@dfs/kit-bio-2d';
import { particleBox } from '@dfs/kit-chem-2d';
import { circle, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 01, diffusion-and-osmosis.
 * Definitions follow NCERT Class 11 ch. 11 and IGCSE: diffusion is the net
 * movement of particles from higher to lower concentration by random
 * movement (passive); osmosis is the net movement of water through a
 * partially permeable membrane from a dilute to a more concentrated
 * solution. The cell wall is freely permeable; the cell membrane and the
 * tonoplast are partially permeable. Water potential is left for its own
 * lesson. The cucumber plate and the turgid / flaccid / plasmolysed cell
 * are built from generic polygons (the cell entity has no such states).
 */

type Entities = Record<string, Entity>;

// ── Step 1: cucumber slices ─────────────────────────────────────────────────
function plate(cx: number, wet: boolean, prefix: string): Entities {
	const out: Entities = {};
	const pts: number[] = [];
	for (let k = 0; k < 16; k++) {
		const a = (k / 16) * 2 * Math.PI;
		pts.push(cx + 150 * Math.cos(a), 215 + 70 * Math.sin(a));
	}
	out[`${prefix}plate`] = polygon(pts, { tone: 'muted', fill: 0.05, width: 2 });
	if (wet) {
		const pool: number[] = [];
		for (let k = 0; k < 16; k++) {
			const a = (k / 16) * 2 * Math.PI;
			pool.push(cx + 125 * Math.cos(a), 220 + 52 * Math.sin(a));
		}
		out[`${prefix}pool`] = polygon(pool, { tone: 'blue', fill: 0.3, width: 1 });
	}
	[-70, 0, 70].forEach((dx, i) => {
		out[`${prefix}s${i}`] = circle(cx + dx, 210, 34, { tone: 'result', filled: true });
		out[`${prefix}seed${i}`] = circle(cx + dx, 210, 14, { tone: 'result' });
	});
	[
		[-80, 196],
		[-58, 220],
		[-6, 198],
		[12, 222],
		[60, 200],
		[82, 218]
	].forEach(([dx, y], i) => {
		out[`${prefix}salt${i}`] = circle(cx + dx!, y!, 3.5, { tone: 'ink', filled: true });
	});
	return out;
}

function opening(): Entities {
	return {
		...plate(205, false, 'a'),
		aL: text(205, 320, 'just salted', { size: 17 }),
		...plate(595, true, 'b'),
		bL: text(595, 320, '10 minutes later', { size: 17 }),
		arrow: segment(370, 215, 430, 215, { arrow: 'end', tone: 'muted', width: 2 }),
		ask: text(595, 90, 'where did this water come from?', { size: 18, tone: 'unknown' })
	};
}

// ── Steps 2–3: diffusion in a beaker of water ───────────────────────────────
const BOX = { x: 140, y: 90, w: 520, h: 250 };

function spread(t: number, both = false) {
	const d = Math.max(0, Math.min(3, Math.round(t))) / 3;
	const out: Entities = {
		box: particleBox(BOX.x, BOX.y, BOX.w, BOX.h, {
			n: 0,
			r: 7,
			heat: 1,
			n2: 22,
			r2: 8,
			tone2: 'error',
			diffuse: d,
			phase: d * 3,
			seed: 7
		}),
		boxL: text(
			400,
			375,
			d === 0
				? 'a drop of beetroot juice in still water'
				: d < 1
					? 'spreading out…'
					: 'evenly spread',
			{
				size: 16
			}
		)
	};
	if (both) {
		out.l2r = segment(330, 60, 470, 60, { arrow: 'end', tone: 'error', width: 2.5 });
		out.r2l = segment(470, 400, 330, 400, { arrow: 'end', tone: 'error', width: 2.5 });
		out.boxL = text(400, 375, 'still moving, but no net flow', { size: 16 });
	}
	return {
		scene: { entities: out },
		metrics: {
			move: d < 1 ? 'crowded → spread out' : 'no net movement',
			water: '?'
		}
	};
}

// ── Steps 4–5: a partially permeable membrane ───────────────────────────────
function osmosis(phase: number): Entities {
	return {
		m: membrane(290, 225, 'osmosis', {
			w: 360,
			phase,
			labels: ['water', 'solute'],
			names: {
				outside: 'dilute sugar solution: more water',
				inside: 'concentrated sugar solution: less water'
			}
		}),
		...(phase > 0
			? {
					net: segment(690, 120, 690, 330, { arrow: 'end', tone: 'blue', width: 4 }),
					netL: text(690, 360, 'net flow of water', { size: 16, tone: 'blue' })
				}
			: {})
	};
}

// ── Step 6: cells in three solutions ────────────────────────────────────────
type Bath = 'water' | 'same' | 'strong';
const BATH: Record<
	Bath,
	{ k: number; shrink: number; label: string; state: string; arrows: -1 | 0 | 1 }
> = {
	water: { k: 1, shrink: 1, label: 'in pure water', state: 'turgid', arrows: 1 },
	same: {
		k: 0.7,
		shrink: 1,
		label: 'in a solution as strong as the sap',
		state: 'flaccid',
		arrows: 0
	},
	strong: {
		k: 0.42,
		shrink: 0.68,
		label: 'in strong salt solution',
		state: 'plasmolysed',
		arrows: -1
	}
};

function bathCell(bath: Bath, cx = 400, cy = 205, W = 170, H = 110): Entities {
	const b = BATH[bath];
	const bulge = bath === 'water' ? 10 : 0;
	const wall = [
		cx - W,
		cy - H,
		cx,
		cy - H - bulge,
		cx + W,
		cy - H,
		cx + W + bulge,
		cy,
		cx + W,
		cy + H,
		cx,
		cy + H + bulge,
		cx - W,
		cy + H,
		cx - W - bulge,
		cy
	];
	// Eight points from the top-left corner round: a rounded box while the
	// protoplast still fills the wall, an oval once it has pulled away.
	const ring = (sx: number, sy: number) => {
		const sq = b.shrink < 1 ? 1 : Math.SQRT2;
		const pts: number[] = [];
		for (let k = 0; k < 8; k++) {
			const a = (k / 8) * 2 * Math.PI - (3 * Math.PI) / 4;
			pts.push(
				cx + Math.max(-1, Math.min(1, Math.cos(a) * sq)) * sx,
				cy + Math.max(-1, Math.min(1, Math.sin(a) * sq)) * sy
			);
		}
		return pts;
	};
	const proto = ring((W - 6) * b.shrink, (H - 6) * b.shrink);
	const vac = ring((W - 30) * b.k, (H - 28) * b.k);
	// The nucleus sits in the cytoplasm, between the vacuole and the membrane.
	const nx = (proto[0]! + vac[0]!) / 2;
	const ny = (proto[1]! + vac[1]!) / 2;
	const out: Entities = {
		wall: polygon(wall, { tone: 'result', fill: 0.04, width: 4 }),
		proto: polygon(proto, { tone: 'teal', fill: 0.15, width: 2.2 }),
		vac: polygon(vac, { tone: 'blue', fill: 0.3, width: 2 }),
		nuc: circle(nx, ny, 9, { tone: 'unknown', filled: true }),
		bathL: text(cx, 40, b.label, { size: 18 }),
		stateL: text(cx, 380, b.state, {
			size: 20,
			tone: bath === 'strong' ? 'error' : bath === 'water' ? 'blue' : 'ink'
		})
	};
	if (b.arrows !== 0) {
		const ins = b.arrows === 1;
		const ends: [number, number, number, number][] = [
			[cx - W - 80, cy, cx - W - 18, cy],
			[cx + W + 80, cy, cx + W + 18, cy]
		];
		ends.forEach(([xo, yo, xi, yi], i) => {
			out[`w${i}`] = segment(ins ? xo : xi, ins ? yo : yi, ins ? xi : xo, ins ? yi : yo, {
				arrow: 'end',
				tone: 'blue',
				width: 3
			});
		});
		out.wL = text(cx + W + 49, cy - 30, ins ? 'water in' : 'water out', { size: 15, tone: 'blue' });
	}
	if (bath === 'strong')
		out.gapL = text(cx + 95, cy + H + 25, 'gap filled with salt solution', {
			size: 14,
			bold: false
		});
	return out;
}

function bathStep(bath: Bath) {
	return {
		scene: { entities: bathCell(bath) },
		metrics: { move: 'from dilute to concentrated', water: BATH[bath].state }
	};
}

// ── Step 7: back to the cucumber ────────────────────────────────────────────
function answer(): Entities {
	const out: Entities = {
		slice: circle(150, 215, 90, { tone: 'result', filled: true }),
		film: circle(150, 215, 104, { tone: 'blue', dashed: true }),
		filmL: text(150, 345, 'salty film on the surface', { size: 15 })
	};
	for (let k = 0; k < 6; k++) {
		const a = (k / 6) * 2 * Math.PI + 0.3;
		out[`out${k}`] = segment(
			150 + 60 * Math.cos(a),
			215 + 60 * Math.sin(a),
			150 + 100 * Math.cos(a),
			215 + 100 * Math.sin(a),
			{ arrow: 'end', tone: 'blue', width: 2.5 }
		);
	}
	const cellBits = bathCell('strong', 530, 205, 140, 100);
	delete cellBits.bathL;
	return { ...out, ...cellBits };
}

// ── Step 8: everyday osmosis ────────────────────────────────────────────────
function everyday(): Entities {
	return {
		lf: leaf(200, 200, 'simple', { s: 0.75, label: 'limp lettuce in water: crisp again' }),
		inL: segment(80, 120, 130, 150, { arrow: 'end', tone: 'blue', width: 3 }),
		bac: cell(580, 190, 'bacterium', {
			s: 0.55,
			hide: 'flagellum',
			label: 'a microbe in salt or sugar'
		}),
		out1: segment(474, 190, 424, 190, { arrow: 'end', tone: 'blue', width: 3 }),
		out2: segment(686, 190, 736, 190, { arrow: 'end', tone: 'blue', width: 3 }),
		outL: text(580, 120, 'loses water, cannot grow', { size: 15, tone: 'blue' })
	};
}

function recapScene(): Entities {
	return {
		m: membrane(290, 225, 'osmosis', {
			w: 360,
			phase: 1,
			sides: false,
			labels: ['water', 'solute']
		}),
		net: segment(690, 120, 690, 330, { arrow: 'end', tone: 'blue', width: 4 }),
		netL: text(690, 360, 'net flow of water', { size: 16, tone: 'blue' }),
		top: text(290, 60, 'dilute', { size: 16 }),
		bottom: text(290, 395, 'concentrated', { size: 16 })
	};
}

const DONE = { move: 'from dilute to concentrated', water: 'out: plasmolysed' };

const lesson: LessonInput = {
	id: 'diffusion-and-osmosis',
	title: 'Diffusion and osmosis: why salted cucumber weeps',
	summary:
		'Sprinkle salt on cucumber slices and in ten minutes they sit in a puddle of water. Follow particles spreading out, water crossing a membrane, and plant cells swelling, going soft or shrinking from their walls.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['plant-and-animal-cells'],
	metrics: [
		{ key: 'move', label: 'Net movement' },
		{ key: 'water', label: 'Cell' }
	],
	goals: [
		{ text: 'Describe diffusion as net movement down a concentration difference', step: 2 },
		{ text: 'Explain what a partially permeable membrane does', step: 4 },
		{ text: 'Define osmosis', step: 5 },
		{ text: 'Describe turgid, flaccid and plasmolysed cells', step: 6 },
		{ text: 'Explain why salted cucumber gives out water', step: 7 },
		{ text: 'Use osmosis to explain crisping lettuce and salting food', step: 8 }
	],
	steps: [
		{
			short: 'Weeping cucumber',
			chapter: 'problem',
			title: 'Where does the water come from?',
			body: [
				'Slice a cucumber onto a dry plate and sprinkle salt on it. Ten minutes later the slices are sitting in a little pool of water, and they have gone softer.',
				'Nobody added water. <b>Where did it come from, and what pulled it out?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Cooks use this on purpose: salting cucumber or aubergine before cooking draws out water.'
			},
			changes: ['+ cucumber slices with salt', '+ the same plate, ten minutes later'],
			metrics: { move: '?', water: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Spreading out',
			chapter: 'explore',
			title: 'Particles spread from crowded to less crowded',
			body: [
				'Drag the slider. Drop some beetroot juice into still water. Its coloured particles move about at random, bumping into water particles, and slowly spread until the colour is even.',
				'This spreading has a name: <b>diffusion</b>, the <b>net movement of particles from where they are more concentrated to where they are less concentrated</b>. The cell spends no energy on it.'
			],
			callout: {
				kind: 'tip',
				text: 'Diffusion is how oxygen and carbon dioxide move in and out of leaf cells.'
			},
			changes: [
				'− the plates',
				'+ a beaker of water with a drop of coloured juice',
				'+ slider: time'
			],
			metrics: spread(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time', min: 0, max: 3, step: 1, value: 0 }]
			},
			scene: spread(0).scene,
			live: (v) => spread(Number(v.t) || 0)
		},
		{
			short: 'Net movement',
			chapter: 'insight',
			title: 'They never stop moving',
			body: [
				'Once the colour is even, the particles do not stop. They still move in every direction, but as many cross one way as the other.',
				'That is why the definition says <b>net</b> movement: the overall result of a huge number of random moves, not every particle heading the same way.'
			],
			callout: {
				kind: 'warn',
				text: 'Particles do not “know” where the empty space is or “want” to spread. Each moves at random; spreading out is simply what random movement of huge numbers produces.'
			},
			changes: ['~ the juice, evenly spread', '+ arrows showing movement both ways'],
			metrics: spread(3, true).metrics,
			scene: spread(3, true).scene
		},
		{
			short: 'A choosy barrier',
			chapter: 'explore',
			title: 'A membrane that lets water through, but not sugar',
			body: [
				'A cell membrane lets small water molecules through easily. Large dissolved particles such as sugar, and charged ones such as the ions of salt, cannot cross it freely.',
				'A barrier like this is <b>partially permeable</b> (also called selectively or semi-permeable). Here there is a dilute sugar solution above the membrane and a concentrated one below.'
			],
			callout: {
				kind: 'insight',
				text: 'A dilute solution has more water in it for each bit of space than a concentrated one. So water is the thing that is “more concentrated” on the dilute side.'
			},
			changes: ['− the beaker', '+ a patch of membrane with water and sugar on both sides'],
			metrics: { move: 'only water can cross', water: '?' },
			scene: { entities: osmosis(0) }
		},
		{
			short: 'Osmosis',
			chapter: 'derive',
			title: 'Water moves towards the concentrated side',
			body: [
				'Water molecules hit the membrane from both sides at random. More of them arrive from the dilute side, where there is more water, so more cross downwards than upwards. The sugar cannot follow.',
				'The result is a net flow of water from the dilute solution into the concentrated one. This is <b>osmosis</b>: <b>the net movement of water through a partially permeable membrane, from a dilute solution to a more concentrated one</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Osmosis is a special case of diffusion: diffusion of water across a partially permeable membrane. A more exact way to describe it, water potential, comes in a later module.'
			},
			changes: ['~ water molecules cross the membrane', '+ the net flow arrow'],
			metrics: { move: 'from dilute to concentrated', water: '?' },
			scene: { entities: osmosis(1) }
		},
		{
			short: 'Three baths',
			chapter: 'explore',
			title: 'A plant cell in three different baths',
			body: [
				'Switch the bath. In <b>pure water</b>, water enters the cell sap by osmosis; the vacuole swells and presses on the wall. The cell is <b>turgid</b>, and the strong wall stops it bursting.',
				'In a solution <b>as strong as the sap</b>, water goes in and out equally; the cell is soft, or <b>flaccid</b>. In a <b>strong salt solution</b>, water leaves; the vacuole shrinks and the membrane pulls away from the wall. The cell is <b>plasmolysed</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The cell wall lets everything through, so the gap between wall and membrane fills with the outside solution, not air. Animal cells have no wall, so in pure water they can swell and burst (taught in Zoology).'
			},
			changes: [
				'− the membrane',
				'+ one plant cell',
				'+ switch: pure water, equal strength, strong salt'
			],
			metrics: bathStep('water').metrics,
			interact: {
				kind: 'toggle',
				key: 'bath',
				label: 'Bath',
				value: 'water',
				options: [
					{ value: 'water', label: 'Pure water' },
					{ value: 'same', label: 'Equal strength' },
					{ value: 'strong', label: 'Strong salt' }
				]
			},
			scene: bathStep('water').scene,
			live: (v) => {
				const b = String(v.bath);
				return bathStep(b === 'same' || b === 'strong' ? b : 'water');
			}
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Salt pulls water out of the cucumber',
			body: [
				'Salt dissolves in the thin film of juice on each cut slice, making a <b>very concentrated salt solution</b> outside the cucumber’s cells.',
				'The cell sap inside is more dilute, so water leaves the cells by <b>osmosis</b>, across their membranes, into the salty film. Thousands of cells lose water, it collects on the plate, and the cells go flaccid or plasmolysed, so the slices soften.'
			],
			callout: {
				kind: 'tip',
				text: 'Plasmolysis can be undone if the cell is put back in water soon enough: water flows back in and the vacuole swells again.'
			},
			changes: ['~ the cell, plasmolysed', '+ a salted cucumber slice losing water'],
			metrics: DONE,
			scene: { entities: answer() }
		},
		{
			short: 'In the kitchen',
			chapter: 'insight',
			title: 'Osmosis in the kitchen',
			body: [
				'Put limp lettuce or coriander in a bowl of water. Its flaccid cells take up water by osmosis, become turgid again, and the leaves turn crisp.',
				'Salting fish, pickling in brine and making jam with lots of sugar all work the other way. Most bacteria and moulds that land on the food lose water by osmosis, so they cannot grow. That is why these foods keep for a long time.'
			],
			callout: {
				kind: 'warn',
				text: 'Too much fertiliser around a plant’s roots can make the soil water more concentrated than the root cells, so water leaves the roots and the plant wilts. Gardeners call this fertiliser burn.'
			},
			changes: [
				'− the cucumber and cell',
				'+ a lettuce leaf crisping in water',
				'+ a microbe losing water in salt'
			],
			metrics: DONE,
			scene: { entities: everyday() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Diffusion</b>: net movement of particles from higher to lower concentration, by random movement, using no energy from the cell.</li><li>A <b>partially permeable membrane</b> lets water through but not large or charged particles such as sugar and salt.</li><li><b>Osmosis</b>: net movement of water across a partially permeable membrane, from a dilute to a more concentrated solution.</li><li>Plant cells become <b>turgid</b> in water, <b>flaccid</b> in an equal solution and <b>plasmolysed</b> in a strong one.</li><li>Salt on cucumber draws water out of its cells by osmosis.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if everything must diffuse in and out, why are cells so small?'
			},
			changes: ['− the kitchen', '+ the membrane with water crossing'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Potato strips are left in a very strong sugar solution for an hour. What happens to them?',
			choices: [
				{ text: 'They take in sugar and get heavier and firmer' },
				{ text: 'They lose water by osmosis and become soft and lighter', correct: true },
				{ text: 'Nothing, because potato cells have walls' },
				{ text: 'They burst, because sugar enters the cells' }
			],
			explain:
				'The solution is more concentrated than the cell sap, so water leaves the cells and the strips go limp and lose mass.'
		},
		{
			kind: 'choice',
			question:
				'In a plasmolysed plant cell, what fills the space between the wall and the shrunken membrane?',
			choices: [
				{ text: 'Air' },
				{ text: 'Nothing: it is a vacuum' },
				{ text: 'The outside solution, which passes through the wall', correct: true },
				{ text: 'Cell sap leaking from the vacuole' }
			],
			explain: 'The wall is freely permeable, so the outside solution flows in to fill the gap.'
		},
		{
			kind: 'choice',
			question: 'Which statement about diffusion is correct?',
			choices: [
				{ text: 'Particles stop moving once they are evenly spread' },
				{ text: 'It needs energy from the cell' },
				{ text: 'Particles move because they want to spread out' },
				{
					text: 'It is the net result of random movement, from more to less concentrated',
					correct: true
				}
			],
			explain:
				'Diffusion is passive: random movement of many particles gives a net spread from higher to lower concentration.'
		}
	]
};

export default lesson;
