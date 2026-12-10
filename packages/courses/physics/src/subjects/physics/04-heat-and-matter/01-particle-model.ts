import type { Entity } from '@dfs/engine';
import { circle, counter, grid, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-heat-and-matter/01-particle-model.md
 * No physics kit yet: syringes are polygons and segments, particles are
 * counters at fixed, seeded positions (so every visit looks the same), and
 * gas motion is shown with short arrows. Particle ids stay fixed within each
 * picture (p0…p23 in the three-states box, q0…q8 in the boiling boxes, a0…a8
 * for the air in the syringe), so they slide between states.
 *
 * Numbers (checked with python3): ice 0.917 g/cm³ → 1 g takes 1.09 cm³;
 * water 1.00 cm³; steam at 100 °C 1673 cm³ (about 1670); ∛1673 = 11.87, so
 * steam particles are about 12 widths apart. Air at 20 °C: 1 g takes 830.6 cm³.
 */

type Entities = Record<string, Entity>;

/** Seeded pseudo-random number in [0, 1) for particle i, channel k. */
const rnd = (i: number, k: number) => {
	const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return s - Math.floor(s);
};
/** Seeded jitter in [−a, a]. */
const jit = (i: number, k: number, a: number) => (rnd(i, k) * 2 - 1) * a;

const SPACE = { ice: '1.09 cm³', water: '1.00 cm³', steam: '1670 cm³' };
/** Space taken by 1 g of air at 20 °C in a 20 mL syringe, in cm³. */
const AIR_1G = 830.6;

// ── Syringes ────────────────────────────────────────────────────────────────
const BX = 170; // left end of the barrel
const PER_ML = 15; // scene units per mL: 20 mL = 300 units
const BH = 70; // barrel height

interface SyringeOpts {
	water?: boolean;
	/** Draw the faint contents tint. */
	tint?: boolean;
}

/** A sealed syringe drawn sideways, centred on height y, plunger at `vol` mL. */
function syringe(id: string, y: number, vol: number, o: SyringeOpts = {}): Entities {
	const head = BX + PER_ML * vol;
	const out: Entities = {};
	if (o.tint !== false)
		out[`${id}Fill`] = rect(BX, y - BH / 2, head - BX, BH, {
			tone: o.water ? 'blue' : 'muted',
			fill: o.water ? 0.3 : 0.1,
			width: 0
		});
	out[`${id}Barrel`] = rect(BX, y - BH / 2, 20 * PER_ML, BH, { fill: 0, width: 2.5 });
	out[`${id}Tip`] = rect(BX - 30, y - 8, 30, 16, { fill: 0, width: 2 });
	out[`${id}Cap`] = counter(BX - 36, y, { r: 9, tone: 'ink' });
	out[`${id}Head`] = rect(head, y - BH / 2 + 3, 12, BH - 6, { tone: 'ink', fill: 0.6, width: 2 });
	out[`${id}Rod`] = segment(head + 12, y, head + 212, y, { width: 6 });
	out[`${id}Thumb`] = segment(head + 212, y - 30, head + 212, y + 30, { width: 8 });
	out[`${id}Push`] = segment(head + 290, y, head + 226, y, {
		arrow: 'end',
		width: 4,
		tone: 'accent'
	});
	return out;
}

// ── Step 2: the magnifier ───────────────────────────────────────────────────
const MAG = { x: 400, y: 300, r: 110 };

function zoomedWater(): Entities {
	const out: Entities = {};
	const r = 15;
	let n = 0;
	for (let row = -4; row <= 4; row++)
		for (let col = -4; col <= 4; col++) {
			const x = MAG.x + col * 32 + (row % 2 ? 16 : 0);
			const y = MAG.y + row * 27.7;
			if (Math.hypot(x - MAG.x, y - MAG.y) > MAG.r - r - 3) continue;
			out[`w${n}`] = counter(x + jit(n, 1, 1), y + jit(n, 2, 1), { r, tone: 'blue' });
			n++;
		}
	return out;
}

// ── Step 3: boiling 1 g of water ────────────────────────────────────────────
const SMALL = { x: 90, y: 250, s: 80 };
const BIGBOX = { x: 330, y: 70, w: 430, h: 330 };

/** A short motion arrow from a particle at (x, y), pointing at `ang` radians. */
const motion = (x: number, y: number, ang: number, r: number, len = 20) =>
	segment(
		x + (r + 2) * Math.cos(ang),
		y + (r + 2) * Math.sin(ang),
		x + (r + 2 + len) * Math.cos(ang),
		y + (r + 2 + len) * Math.sin(ang),
		{ arrow: 'end', width: 2, tone: 'muted' }
	);

function boiling(revealed: boolean): Entities {
	const out: Entities = {
		small: rect(SMALL.x, SMALL.y, SMALL.s, SMALL.s, { fill: 0, width: 2.5 }),
		smallT: text(130, 228, '1 g of water', { size: 17 }),
		smallB: text(130, 352, '1 cm³', { size: 17 }),
		boil: segment(190, 290, 310, 290, { arrow: 'end', width: 3, tone: 'accent', label: 'boil' }),
		big: rect(BIGBOX.x, BIGBOX.y, BIGBOX.w, BIGBOX.h, { fill: 0, width: 2.5 }),
		bigT: text(545, 48, '1 g of steam: about 1670 cm³', { size: 18 })
	};
	for (let i = 0; i < 9; i++) {
		const c = i % 3;
		const r = Math.floor(i / 3);
		if (!revealed) {
			out[`q${i}`] = counter(104 + 26 * c, 264 + 26 * r, { r: 12, tone: 'blue' });
		} else {
			const x = BIGBOX.x + 71 + 143 * c + jit(i, 3, 30);
			const y = BIGBOX.y + 55 + 110 * r + jit(i, 4, 18);
			out[`q${i}`] = counter(x, y, { r: 12, tone: 'blue' });
			out[`qm${i}`] = motion(x, y, rnd(i, 5) * 2 * Math.PI, 12);
		}
	}
	if (revealed)
		out.scale = text(760, 418, 'not to scale', { size: 14, tone: 'muted', anchor: 'end' });
	else out.unknown = text(545, 235, '?', { size: 72, tone: 'unknown' });
	return out;
}

// ── Step 4: one box, three states ───────────────────────────────────────────
type State = 'solid' | 'liquid' | 'gas';
const BOX = { x: 70, y: 110, s: 300 };
const PR = 11; // particle radius in the box
const N = 24;

function arrangement(state: State): [number, number][] {
	const pts: [number, number][] = [];
	const floor = BOX.y + BOX.s - PR - 1;
	for (let i = 0; i < N; i++) {
		if (state === 'solid') {
			const c = i % 6;
			const r = Math.floor(i / 6);
			pts.push([BOX.x + 150 + (c - 2.5) * 23, floor - 23 * r]);
		} else if (state === 'liquid') {
			const r = i < 12 ? 0 : 1;
			const k = i % 12;
			pts.push([
				BOX.x + 12 + (r ? 11.5 : 0) + 23 * k + jit(i, 6, 0.8),
				floor - 20 * r + jit(i, 7, 0.8)
			]);
		} else {
			const c = i % 6;
			const r = Math.floor(i / 6);
			pts.push([BOX.x + 25 + 50 * c + jit(i, 8, 6), BOX.y + 37.5 + 75 * r + jit(i, 9, 12)]);
		}
	}
	return pts;
}

/** Pick a direction for each gas particle's arrow that stays in the box and clear of the others. */
function gasArrows(pts: [number, number][], box: { x: number; y: number; s: number }, r: number) {
	const out: Entities = {};
	const len = 18;
	pts.forEach(([x, y], i) => {
		const start = rnd(i, 10) * 2 * Math.PI;
		for (let t = 0; t < 8; t++) {
			const a = start + (t * Math.PI) / 4;
			const reach = r + 2 + len;
			const tx = x + reach * Math.cos(a);
			const ty = y + reach * Math.sin(a);
			const mx = x + (r + 2 + len / 2) * Math.cos(a);
			const my = y + (r + 2 + len / 2) * Math.sin(a);
			const inside =
				tx > box.x + 4 && tx < box.x + box.s - 4 && ty > box.y + 4 && ty < box.y + box.s - 4;
			const clear = pts.every(
				([ox, oy], j) =>
					j === i || (Math.hypot(tx - ox, ty - oy) > r + 3 && Math.hypot(mx - ox, my - oy) > r + 3)
			);
			if (inside && clear) {
				out[`m${i}`] = motion(x, y, a, r, len);
				break;
			}
		}
	});
	return out;
}

const STATES: Record<
	State,
	{ label: string; title: string; lines: string[]; metrics: Record<string, string> }
> = {
	solid: {
		label: 'Ice',
		title: 'Solid (ice)',
		lines: [
			'Packed in fixed places',
			'Vibrate on the spot',
			'Keeps its own shape',
			'1 g of ice: 1.09 cm³'
		],
		metrics: { state: 'solid', gap: 'touching', space: SPACE.ice }
	},
	liquid: {
		label: 'Water',
		title: 'Liquid (water)',
		lines: [
			'Touching, no fixed places',
			'Slide past each other',
			'Flows to fit its container',
			'1 g of water: 1.00 cm³'
		],
		metrics: { state: 'liquid', gap: 'touching', space: SPACE.water }
	},
	gas: {
		label: 'Steam',
		title: 'Gas (steam)',
		lines: [
			'Far apart, mostly empty space',
			'Fly about, bump and bounce',
			'Spreads to fill any space',
			'1 g of steam: 1670 cm³'
		],
		metrics: { state: 'gas', gap: 'far apart', space: SPACE.steam }
	}
};

function threeStates(state: State) {
	const s = STATES[state];
	const pts = arrangement(state);
	const out: Entities = {
		box: rect(BOX.x, BOX.y, BOX.s, BOX.s, { fill: 0, width: 2.5 }),
		boxL: text(BOX.x + BOX.s / 2, 88, s.label, { size: 20 })
	};
	pts.forEach(([x, y], i) => {
		out[`p${i}`] = counter(x, y, { r: PR, tone: 'blue' });
	});
	if (state === 'gas') Object.assign(out, gasArrows(pts, BOX, PR));
	out.facts = panel(410, 110, 350, s.lines, { title: s.title, size: 17 });
	out.scale = text(585, 320, 'Gaps not to scale', { size: 15, tone: 'muted' });
	return { scene: { entities: out }, metrics: s.metrics };
}

// ── Step 5: space for one particle ──────────────────────────────────────────
const CELL = 22;
const GX = 60;
const GY = 60;

function spacing(): Entities {
	return {
		cube: grid(GX, GY, 12, 12, { cell: CELL, shaded: [0], tone: 'given' }),
		top: text(GX + 6 * CELL, 40, '12 widths', { size: 16, tone: 'accent' }),
		liq: counter(GX + CELL / 2, GY + CELL / 2, { r: 8, tone: 'blue' }),
		gas: counter(GX + 6 * CELL, GY + 6 * CELL, { r: 8, tone: 'blue' }),
		key1: text(GX, 352, 'Shaded square: space for one water particle', {
			size: 15,
			anchor: 'start'
		}),
		key2: text(GX, 378, 'Big square: space for one steam particle', { size: 15, anchor: 'start' }),
		work: panel(
			450,
			60,
			320,
			[
				'Steam: 1670 × the space',
				'$11 \\times 11 \\times 11 = 1331$',
				'$12 \\times 12 \\times 12 = 1728$',
				'Side: nearly 12 × longer',
				'About 12 widths apart'
			],
			{ title: 'Space for one particle', size: 17, highlight: 4 }
		)
	};
}

// ── Step 6: syringes with particles ─────────────────────────────────────────
const AIR_Y = 130;
const WATER_Y = 320;
const SR = 9; // particle radius in the syringes

function airParticles(vol: number): Entities {
	const out: Entities = {};
	const len = PER_ML * vol;
	for (let i = 0; i < 9; i++) {
		const c = i % 3;
		const r = Math.floor(i / 3);
		out[`a${i}`] = counter(
			BX + ((c + 0.5) / 3) * len + jit(i, 11, 1) * (len / 3) * 0.1,
			AIR_Y + (r - 1) * 21 + jit(i, 12, 1.5),
			{ r: SR, tone: 'muted' }
		);
	}
	return out;
}

function waterParticles(): Entities {
	const out: Entities = {};
	let n = 0;
	for (let r = 0; r < 3; r++)
		for (let k = 0; k < 16; k++)
			out[`wt${n++}`] = counter(BX + 10 + (r === 1 ? 9 : 0) + 18 * k, WATER_Y + (r - 1) * 16, {
				r: SR,
				tone: 'blue'
			});
	return out;
}

const gapWord = (vol: number) => (vol >= 20 ? 'far apart' : vol >= 10 ? 'closer' : 'much closer');

function squeeze(vol: number) {
	return {
		scene: {
			entities: {
				...syringe('air', AIR_Y, vol),
				...airParticles(vol),
				airL: text(BX, 75, `Air: ${vol} mL`, { size: 18, anchor: 'start' }),
				...syringe('wat', WATER_Y, 20, { water: true }),
				...waterParticles(),
				watL: text(BX, 265, 'Water: 20 mL, won’t squash', { size: 18, anchor: 'start' })
			}
		},
		metrics: {
			state: 'gas (air)',
			gap: gapWord(vol),
			space: `${Math.round((AIR_1G * vol) / 20)} cm³`
		}
	};
}

// ── Step 7: the three states side by side ───────────────────────────────────
const MINI = [50, 300, 550];
const MINI_Y = 110;
const MINI_W = 200;
const MINI_H = 180;
const MR = 8;

function mini(state: State, bx: number, id: string): Entities {
	const out: Entities = {
		[`${id}Box`]: rect(bx, MINI_Y, MINI_W, MINI_H, { fill: 0, width: 2.5 })
	};
	const floor = MINI_Y + MINI_H - MR - 1;
	const pts: [number, number][] = [];
	if (state === 'solid') {
		for (let i = 0; i < 18; i++)
			pts.push([bx + 100 + ((i % 6) - 2.5) * 17, floor - 17 * Math.floor(i / 6)]);
	} else if (state === 'liquid') {
		for (let k = 0; k < 11; k++) pts.push([bx + 16 + 16.8 * k, floor + jit(k, 13, 0.6)]);
		for (const k of [0, 2, 3, 5, 6, 8, 9]) pts.push([bx + 24.4 + 16.8 * k, floor - 15]);
	} else {
		for (let i = 0; i < 18; i++)
			pts.push([
				bx + 16.7 + 33.3 * (i % 6) + jit(i, 14, 4),
				MINI_Y + 30 + 60 * Math.floor(i / 6) + jit(i, 15, 8)
			]);
	}
	pts.forEach(([x, y], i) => {
		out[`${id}${i}`] = counter(x, y, { r: MR, tone: 'blue' });
	});
	return out;
}

function recapScene(): Entities {
	const rows: [State, string, string][] = [
		['solid', 'Solid', 'packed, vibrate'],
		['liquid', 'Liquid', 'touching, slide'],
		['gas', 'Gas', 'far apart, fly']
	];
	let out: Entities = {};
	rows.forEach(([state, name, note], i) => {
		const bx = MINI[i]!;
		out = {
			...out,
			...mini(state, bx, ['s', 'l', 'g'][i]!),
			[`n${i}`]: text(bx + MINI_W / 2, 318, name, { size: 18 }),
			[`d${i}`]: text(bx + MINI_W / 2, 343, note, { size: 16, bold: false })
		};
	});
	out.all = text(400, 395, 'Same particles. Only the spacing and movement change.', { size: 18 });
	return out;
}

const lesson: LessonInput = {
	id: 'particle-model',
	title: 'Solids, liquids and gases: the particle model',
	summary:
		'Why can you squash air in a syringe but not water? Zoom in on the tiny particles that everything is made of.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['mass-volume-density'],
	metrics: [
		{ key: 'state', label: 'State' },
		{ key: 'gap', label: 'Gap between particles' },
		{ key: 'space', label: '1 g takes up' }
	],
	goals: [
		{ text: 'Say that all matter is made of tiny moving particles', step: 2 },
		{
			text: 'Describe how particles are arranged and move in a solid, a liquid and a gas',
			step: 4
		},
		{ text: 'Work out how far apart the particles in steam are', step: 5 },
		{ text: 'Use the particle model to explain why a gas squashes and a liquid doesn’t', step: 6 }
	],
	steps: [
		{
			short: 'The squash test',
			chapter: 'problem',
			title: 'Why does air squash but water doesn’t?',
			body: [
				'Fill one syringe with air and another with water, 20 mL each. Seal the tips and push both plungers hard.',
				'The air squashes to 10 mL, half its size. The water <b>does not budge</b>. Both are 20 mL of stuff. So why can you squash one and not the other?'
			],
			callout: { kind: 'concept', text: 'mL means millilitre: 1 mL is the same volume as 1 cm³.' },
			changes: ['+ two sealed syringes, air and water', '+ push on each plunger', '+ the question'],
			metrics: { state: '?', gap: '?', space: '?' },
			scene: {
				entities: {
					...syringe('air', 150, 10),
					airL: text(BX, 95, 'Air: 20 mL → 10 mL', { size: 18, anchor: 'start' }),
					...syringe('wat', 320, 20, { water: true }),
					watL: text(BX, 265, 'Water: 20 mL → still 20 mL', { size: 18, anchor: 'start' }),
					q: text(400, 410, 'Same push. Why does only the air squash?', {
						size: 22,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Zoom in',
			chapter: 'explore',
			title: 'Everything is made of tiny particles',
			body: [
				'If you could zoom in about 100 million times, you would see that water is made of tiny <b>particles</b>, packed close together. Each one is a water molecule, far too small to see.',
				'One drop of water holds about $1.7 \\times 10^{21}$ of them: 1 700 000 000 000 000 000 000. Ice, steam, air, rock and you are made of particles too.'
			],
			callout: {
				kind: 'concept',
				text: 'This picture is called the particle model. We draw each particle as a small ball and ignore what is inside it.'
			},
			changes: ['− air syringe', '+ magnifier on the water', '+ water particles, touching'],
			metrics: { state: 'liquid', gap: 'touching', space: SPACE.water },
			scene: {
				entities: {
					...syringe('wat', 110, 20, { water: true }),
					watL: text(BX, 55, 'Water: 20 mL', { size: 18, anchor: 'start' }),
					spot: rect(300, 88, 40, 44, { fill: 0, dashed: true, width: 2 }),
					zl: segment(300, 132, 312, 234, { dashed: true, width: 1.5, tone: 'muted' }),
					zr: segment(340, 132, 488, 234, { dashed: true, width: 1.5, tone: 'muted' }),
					mag: circle(MAG.x, MAG.y, MAG.r, { tone: 'ink' }),
					...zoomedWater(),
					l1: text(275, 280, 'water particles:', { size: 17, anchor: 'end' }),
					l2: text(275, 304, 'touching, but', { size: 17, anchor: 'end', bold: false }),
					l3: text(275, 328, 'free to slide', { size: 17, anchor: 'end', bold: false }),
					r1: text(525, 290, 'zoomed in about', { size: 17, anchor: 'start', bold: false }),
					r2: text(525, 314, '100 million times', { size: 17, anchor: 'start' })
				}
			}
		},
		{
			short: 'Boiling water',
			chapter: 'predict',
			title: 'Where does the extra space come from?',
			body: [
				'1 g of water fills 1 cm³. Boil it, and the 1 g of steam fills about 1670 cm³. What happened to the particles?'
			],
			revealBody: [
				'The <b>same particles</b> moved much farther apart. None of them grew, and none were made: the steam still has a mass of 1 g.',
				'Cool the steam on a cold window and you get back 1 g of water, 1 cm³, made of the very same particles.'
			],
			changes: [
				'+ 1 g of water in 1 cm³',
				'+ 1 g of steam in 1670 cm³',
				'~ (after you answer) the particles spread out into the steam box'
			],
			metrics: { state: 'liquid', gap: 'touching', space: SPACE.water },
			predict: {
				question: 'When 1 g of water boils into 1670 cm³ of steam, the particles…',
				choices: [
					{
						text: 'each swell up to about 1670 times their size',
						hint: 'Particles don’t change size. Cool the steam and it shrinks back to 1 cm³ of the same particles.'
					},
					{
						text: 'multiply: the heat makes new particles',
						hint: 'The steam still has a mass of 1 g. New particles would add mass.'
					},
					{ text: 'move much farther apart', correct: true },
					{
						text: 'turn into air particles',
						hint: 'Steam is still water. It turns back into water drops on a cold window.'
					}
				]
			},
			scene: { entities: boiling(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: boiling(true) },
							metrics: { state: 'gas', gap: 'far apart', space: SPACE.steam }
						}
					: {}
		},
		{
			short: 'Three states',
			chapter: 'explore',
			title: 'Solid, liquid, gas: same particles, different spacing',
			body: [
				'Switch between ice, water and steam. The particles are <b>exactly the same</b> in all three. Only two things change: how close together they are, and how they move.',
				'In a <b>solid</b>, particles are held in fixed places. In a <b>liquid</b>, they touch but can slide past each other, so a liquid flows. In a <b>gas</b>, they are far apart and fly about, so a gas spreads out to fill its container.'
			],
			callout: {
				kind: 'warn',
				text: 'Particles in a solid are never still. They vibrate on the spot all the time, even in ice. A solid keeps its shape because each particle stays in its own place.'
			},
			changes: ['− the two boxes', '+ one box of 24 particles', '+ switch: solid, liquid, gas'],
			metrics: threeStates('solid').metrics,
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'State',
				value: 'solid',
				options: [
					{ value: 'solid', label: 'Solid (ice)' },
					{ value: 'liquid', label: 'Liquid (water)' },
					{ value: 'gas', label: 'Gas (steam)' }
				]
			},
			scene: threeStates('solid').scene,
			live: (v) => {
				const k = String(v.state);
				return threeStates(k === 'liquid' || k === 'gas' ? k : 'solid');
			}
		},
		{
			short: 'How far apart?',
			chapter: 'derive',
			title: 'Steam particles are about 12 widths apart',
			body: [
				'In water, each particle has a tiny cube of space, about one particle wide. In steam, each particle has <b>1670 times</b> as much space.',
				'A cube 12 times as wide holds $12 \\times 12 \\times 12 = 1728$ small cubes. That is close to 1670. So the side of each particle’s cube of space is nearly 12 times as long: steam particles are about <b>12 widths apart</b>.',
				'The grid is the side view of that cube: 12 small squares along each edge.'
			],
			callout: {
				kind: 'warn',
				text: 'Between the particles of a gas there is nothing at all, not even air. Air is a gas, so it is made of particles with empty space between them too.'
			},
			changes: [
				'− box and panel',
				'+ 12 × 12 grid: one particle’s space in water and in steam',
				'+ cube working'
			],
			metrics: { state: 'gas', gap: 'about 12 widths', space: SPACE.steam },
			scene: { entities: spacing() }
		},
		{
			short: 'Back to the syringe',
			chapter: 'insight',
			title: 'Pushing squeezes the empty space',
			body: [
				'Push the air plunger in. The air particles get <b>closer together</b>, but they do not get smaller. You are only squeezing the empty space between them.',
				'Water particles already touch, so there is no empty space to squeeze. That is why water barely squashes at all, and why solids hardly squash either.'
			],
			callout: {
				kind: 'insight',
				text: `Squash the air to half its volume and each gram of it takes up half the space: ${Math.round(AIR_1G)} cm³ becomes ${Math.round(AIR_1G / 2)} cm³.`
			},
			changes: ['− grid', '+ syringes with particles inside', '+ slider for the air plunger'],
			metrics: squeeze(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'vol', label: 'Air volume (mL)', min: 5, max: 20, step: 5, value: 20 }]
			},
			scene: squeeze(20).scene,
			live: (v) => squeeze(Number(v.vol))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>All matter is made of tiny <b>particles</b> that are always moving.</li><li><b>Solid:</b> packed in fixed places, vibrating. It keeps its shape.</li><li><b>Liquid:</b> touching, but sliding past each other. It flows.</li><li><b>Gas:</b> far apart, flying about, with empty space between. It spreads out and squashes.</li><li>Water to steam: the same particles spread about 12 widths apart, so 1 g goes from 1 cm³ to about 1670 cm³.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: particles move faster when things get hotter. What does a thermometer really measure?'
			},
			changes: ['− syringes', '+ the three states side by side'],
			metrics: {
				state: 'solid, liquid, gas',
				gap: 'touching → about 12 widths',
				space: '1.09, 1.00, 1670 cm³'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You can push in the plunger of a sealed syringe of air, but not one full of water. Why?',
			choices: [
				{ text: 'Air particles are smaller than water particles' },
				{
					text: 'Gas particles have empty space between them; liquid particles touch',
					correct: true
				},
				{ text: 'Water particles don’t move' },
				{ text: 'Air has no particles' }
			],
			explain:
				'Squashing a gas just pushes its particles closer. In a liquid they are already touching.'
		},
		{
			kind: 'choice',
			question: 'In a solid, the particles…',
			choices: [
				{ text: 'fly about freely' },
				{ text: 'slide past each other' },
				{ text: 'vibrate in fixed places', correct: true },
				{ text: 'do not move at all' }
			],
			explain: 'They are packed in fixed places and jiggle there, so a solid keeps its shape.'
		},
		{
			kind: 'choice',
			question: 'The smell of chai spreads across the whole kitchen. This is because…',
			choices: [
				{ text: 'gas particles fly about and spread out', correct: true },
				{ text: 'the chai particles get bigger' },
				{ text: 'solids give off smells' },
				{ text: 'air particles stay still' }
			],
			explain:
				'Particles of the smell are in the gas, moving fast in all directions, so they spread out.'
		}
	]
};

export default lesson;
