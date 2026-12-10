import type { Entity } from '@dfs/engine';
import { arc, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-heat-and-matter/08-conduction-convection-radiation.md
 * No physics kit yet: the cup, spoons, benches, pot, room, cans and the vacuum
 * flask are polygons, rects and segments; particles are counters coloured by
 * how hot they are (error = hot, accent = warm, blue = cool); radiation rays
 * are open zigzag polygons with a short arrow at the end.
 *
 * Numbers (checked with python3): conductivity of wood 0.15, steel 16,
 * copper 400, air 0.025 W/(m·K): steel ÷ wood = 107 (about 100), copper ÷
 * wood = 2667 (about 2700), wood ÷ air = 6. 1 L of water: 998.2 g at 20 °C,
 * 971.8 g at 80 °C (26 g lighter). 150 000 000 km ÷ 300 000 km/s = 500 s =
 * 8 min 20 s. Sunlight absorbed: matt black ~95 %, white ~25 %, shiny ~10 %.
 */

type Entities = Record<string, Entity>;

const metrics = {
	conduction: {
		way: 'conduction',
		carrier: 'particles bumping their neighbours',
		needs: 'a material, touching'
	},
	convection: { way: 'convection', carrier: 'warm fluid flowing', needs: 'a liquid or gas' },
	air: { way: 'convection', carrier: 'warm or cold air flowing', needs: 'a liquid or gas' },
	radiation: {
		way: 'radiation',
		carrier: 'light and infrared waves',
		needs: 'nothing, works in empty space'
	}
};

/** Three small flames, centred on x, with their tips at yTop. */
function flames(id: string, x: number, yTop: number, h = 30): Entities {
	const out: Entities = {};
	[-40, 0, 40].forEach((dx, i) => {
		out[`${id}${i}`] = polygon([x + dx - 13, yTop + h, x + dx + 13, yTop + h, x + dx, yTop], {
			tone: 'error',
			fill: 0.6
		});
	});
	return out;
}

/** An open zigzag from (x1, y) to (x2, y): a wavy ray. */
function zigzag(x1: number, x2: number, y: number, amp = 8, wave = 30): number[] {
	const pts: number[] = [];
	const n = Math.round((x2 - x1) / (wave / 2));
	for (let i = 0; i <= n; i++)
		pts.push(x1 + ((x2 - x1) * i) / n, y + (i % 2 ? -amp : amp) * (i % n ? 1 : 0));
	return pts;
}

// ── Step 1: a cup of tea with two spoons ────────────────────────────────────
function teaCup(): Entities {
	return {
		tea: polygon([324, 214, 476, 214, 465, 330, 335, 330], {
			tone: 'accent',
			fill: 0.45,
			width: 0
		}),
		steel: segment(352, 222, 185, 112, { width: 9, tone: 'muted' }),
		wood: segment(448, 222, 615, 112, { width: 11, tone: 'accent' }),
		cup: polygon([318, 200, 482, 200, 466, 332, 334, 332], { fill: 0, width: 3 }),
		handle: polygon([478, 232, 520, 240, 518, 290, 470, 298], { open: true, fill: 0, width: 3 }),
		steam1: polygon([380, 190, 372, 172, 384, 154, 372, 136], {
			open: true,
			fill: 0,
			tone: 'muted'
		}),
		steam2: polygon([420, 190, 412, 172, 424, 154, 412, 136], {
			open: true,
			fill: 0,
			tone: 'muted'
		})
	};
}

function stepOne(): Entities {
	return {
		...teaCup(),
		steelL1: text(120, 145, 'steel spoon:', { size: 16, anchor: 'middle' }),
		steelL2: text(120, 168, 'too hot to hold', { size: 16, bold: false }),
		woodL1: text(680, 145, 'wooden spoon:', { size: 16 }),
		woodL2: text(680, 168, 'still cool', { size: 16, bold: false }),
		q1: segment(300, 160, 205, 98, { width: 2.5, dashed: true, arrow: 'end', tone: 'unknown' }),
		q1L: text(238, 108, '?', { size: 24, tone: 'unknown' }),
		q2: segment(400, 125, 400, 55, { width: 2.5, dashed: true, arrow: 'end', tone: 'unknown' }),
		q2L: text(425, 80, '?', { size: 24, tone: 'unknown' }),
		q3: segment(328, 290, 240, 290, { width: 2.5, dashed: true, arrow: 'end', tone: 'unknown' }),
		q3L: text(285, 268, '?', { size: 24, tone: 'unknown' }),
		hand: counter(205, 290, { r: 22, tone: 'teal' }),
		handL1: text(205, 335, 'warm,', { size: 16, bold: false }),
		handL2: text(205, 357, 'not touching', { size: 16, bold: false }),
		q: text(400, 405, 'Same tea. Three ways out. Which?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: conduction along a rod ──────────────────────────────────────────
type Material = 'wood' | 'steel' | 'copper';
const MATERIALS: Record<Material, { name: string; hot: number; warm: number; times: string }> = {
	wood: { name: 'Wood', hot: 1, warm: 1, times: '1 × (the slowest)' },
	steel: { name: 'Steel', hot: 6, warm: 4, times: 'about 100 ×' },
	copper: { name: 'Copper', hot: 11, warm: 3, times: 'about 2700 ×' }
};
const COLS = 14;
const ROD = { x: 150, y: 190, w: 540, h: 80 };
const colX = (c: number) => ROD.x + 20 + 38.5 * c;

function rod(m: Material) {
	const mat = MATERIALS[m];
	const out: Entities = {
		teaBlock: rect(40, 160, 110, 140, { tone: 'accent', fill: 0.45, width: 2 }),
		teaL: text(95, 135, 'hot tea', { size: 17 }),
		bar: rect(ROD.x, ROD.y, ROD.w, ROD.h, { fill: 0, width: 2.5 }),
		name: text(420, 130, mat.name, { size: 22 }),
		hand: counter(738, 230, { r: 24, tone: 'teal' }),
		handL1: text(738, 284, 'your', { size: 15, bold: false }),
		handL2: text(738, 304, 'fingers', { size: 15, bold: false }),
		when: text(420, 322, 'after the same 1 minute (sketch)', {
			size: 15,
			tone: 'muted',
			bold: false
		}),
		times: text(420, 356, `compared with wood: ${mat.times}`, { size: 18 })
	};
	for (let c = 0; c < COLS; c++) {
		const tone = c < mat.hot ? 'error' : c < mat.hot + mat.warm ? 'accent' : 'blue';
		const x = colX(c);
		out[`p${c}a`] = counter(x, 212, { r: 13, tone });
		out[`p${c}b`] = counter(x, 248, { r: 13, tone });
		if (c < mat.hot) {
			out[`j${c}a`] = segment(x - 11, 177, x + 11, 177, { width: 2, arrow: 'both', tone: 'error' });
			out[`j${c}b`] = segment(x - 11, 283, x + 11, 283, { width: 2, arrow: 'both', tone: 'error' });
		}
	}
	const key: [string, 'error' | 'accent' | 'blue', number][] = [
		['hot', 'error', 260],
		['warm', 'accent', 400],
		['cool', 'blue', 540]
	];
	for (const [word, tone, x] of key) {
		out[`k${word}`] = counter(x - 30, 402, { r: 9, tone });
		out[`k${word}L`] = text(x - 14, 402, word, { size: 15, anchor: 'start', bold: false });
	}
	return { scene: { entities: out }, metrics: metrics.conduction };
}

// ── Step 3: two benches on a cold morning ───────────────────────────────────
function bench(id: string, x: number, tone: 'muted' | 'accent'): Entities {
	return {
		[`${id}Back`]: rect(x - 120, 200, 240, 14, { tone, fill: 0.6, width: 2 }),
		[`${id}Post1`]: rect(x - 112, 214, 10, 36, { tone, fill: 0.6, width: 2 }),
		[`${id}Post2`]: rect(x + 102, 214, 10, 36, { tone, fill: 0.6, width: 2 }),
		[`${id}Seat`]: rect(x - 125, 250, 250, 18, { tone, fill: 0.6, width: 2 }),
		[`${id}Leg1`]: rect(x - 110, 268, 12, 62, { tone, fill: 0.6, width: 2 }),
		[`${id}Leg2`]: rect(x + 98, 268, 12, 62, { tone, fill: 0.6, width: 2 })
	};
}

function benches(revealed: boolean): Entities {
	const out: Entities = {
		top: text(400, 60, 'Both spent the night outside at 10 °C', { size: 20 }),
		ground: segment(40, 330, 760, 330, { width: 3, tone: 'muted' }),
		...bench('sb', 210, 'muted'),
		...bench('wb', 590, 'accent'),
		sbL: text(210, 165, 'steel bench', { size: 18 }),
		wbL: text(590, 165, 'wooden bench', { size: 18 }),
		sHand: counter(170, 228, { r: 22, tone: 'teal' }),
		wHand: counter(550, 228, { r: 22, tone: 'teal' }),
		sNote: text(210, 362, revealed ? 'thermometer: 10 °C' : 'outside all night', {
			size: 17,
			tone: revealed ? 'result' : 'ink',
			bold: revealed
		}),
		wNote: text(590, 362, revealed ? 'thermometer: 10 °C' : 'outside all night', {
			size: 17,
			tone: revealed ? 'result' : 'ink',
			bold: revealed
		})
	};
	if (revealed) {
		out.sHeat = segment(240, 222, 240, 312, { width: 9, arrow: 'end', tone: 'error' });
		out.wHeat = segment(620, 222, 620, 312, { width: 2, arrow: 'end', tone: 'error' });
		out.sHeatL = text(210, 400, 'heat leaves fast', { size: 17, tone: 'error' });
		out.wHeatL = text(590, 400, 'heat leaves slowly', { size: 17, tone: 'error' });
	}
	return out;
}

// ── Step 4: a pot of water on a flame ───────────────────────────────────────
function pot(): Entities {
	const out: Entities = {
		water: rect(92, 165, 276, 193, { tone: 'blue', fill: 0.18, width: 0 }),
		potWall: polygon([90, 140, 90, 360, 370, 360, 370, 140], { open: true, fill: 0, width: 3 }),
		burner: segment(160, 402, 300, 402, { width: 4 }),
		...flames('fl', 230, 368),
		loopL1: arc(165, 262, 45, -60, 120, { arrow: true, tone: 'accent' }),
		loopL2: arc(165, 262, 45, 120, 300, { arrow: true, tone: 'accent' }),
		loopR1: arc(295, 262, 45, 240, 60, { arrow: true, tone: 'accent' }),
		loopR2: arc(295, 262, 45, 60, -120, { arrow: true, tone: 'accent' }),
		work: panel(
			420,
			120,
			350,
			[
				'at 20 °C: 998 g',
				'at 80 °C: 972 g',
				'Warm litre: 26 g lighter',
				'Less dense, so it floats up'
			],
			{ title: '1 litre of water', size: 18, highlight: 3 }
		)
	};
	for (let i = 0; i < 6; i++) out[`h${i}`] = counter(230, 190 + 30 * i, { r: 9, tone: 'error' });
	for (let i = 0; i < 6; i++) {
		out[`cl${i}`] = counter(104, 182 + 32 * i, { r: 9, tone: 'blue' });
		out[`cr${i}`] = counter(356, 182 + 32 * i, { r: 9, tone: 'blue' });
	}
	return out;
}

// ── Step 5: sea breeze, air conditioner, heater ─────────────────────────────
type Air = 'sea' | 'ac' | 'heater';

function airScene(k: Air) {
	const arrow = (
		x1: number,
		y1: number,
		x2: number,
		y2: number,
		tone: 'accent' | 'blue' | 'error'
	) => segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });
	let out: Entities;
	if (k === 'sea') {
		out = {
			sun: circle(95, 95, 38, { tone: 'accent', filled: true }),
			sand: rect(60, 330, 340, 60, { tone: 'accent', fill: 0.5, width: 2 }),
			sea: rect(400, 330, 340, 60, { tone: 'blue', fill: 0.4, width: 2 }),
			sandL: text(230, 360, 'sand heats fast', { size: 16 }),
			seaL: text(570, 360, 'sea stays cooler', { size: 16 }),
			a1: arrow(230, 300, 230, 150, 'accent'),
			a2: arrow(255, 128, 555, 128, 'accent'),
			a3: arrow(580, 150, 580, 290, 'accent'),
			a4: arrow(555, 310, 255, 310, 'accent'),
			a1L: text(220, 225, 'warm air rises', { size: 16, anchor: 'end', bold: false }),
			a4L: text(405, 288, 'sea breeze', { size: 17, tone: 'accent' }),
			cap: text(400, 415, 'Daytime: warm air rises over the land.', { size: 18 })
		};
	} else if (k === 'ac') {
		out = {
			room: rect(150, 70, 500, 310, { fill: 0, width: 3 }),
			unit: rect(560, 85, 82, 30, { tone: 'blue', fill: 0.5, width: 2 }),
			unitL: text(601, 100, 'AC', { size: 15 }),
			a1: arrow(600, 135, 600, 330, 'blue'),
			a2: arrow(580, 352, 225, 352, 'blue'),
			a3: arrow(200, 330, 200, 130, 'blue'),
			a4: arrow(222, 105, 535, 105, 'blue'),
			a1L: text(585, 230, 'cold air sinks', { size: 17, anchor: 'end', tone: 'blue' }),
			cap: text(400, 415, 'AC high: cold air falls through the room.', { size: 18 })
		};
	} else {
		out = {
			room: rect(150, 70, 500, 310, { fill: 0, width: 3 }),
			unit: rect(160, 338, 80, 40, { tone: 'error', fill: 0.5, width: 2 }),
			unitL: text(200, 358, 'heater', { size: 15 }),
			a1: arrow(200, 320, 200, 115, 'error'),
			a2: arrow(222, 95, 578, 95, 'error'),
			a3: arrow(600, 115, 600, 340, 'error'),
			a4: arrow(578, 358, 265, 358, 'error'),
			a1L: text(215, 230, 'warm air rises', { size: 17, anchor: 'start', tone: 'error' }),
			cap: text(400, 415, 'Heater low: warm air rises through the room.', { size: 18 })
		};
	}
	return { scene: { entities: out }, metrics: metrics.air };
}

// ── Step 6: the Sun and Earth ───────────────────────────────────────────────
function space(): Entities {
	const out: Entities = {
		sun: circle(130, 210, 70, { tone: 'accent', filled: true }),
		sunL: text(130, 310, 'the Sun', { size: 18 }),
		earth: circle(690, 210, 30, { tone: 'blue', filled: true }),
		earthL: text(690, 265, 'Earth', { size: 18 }),
		above: text(430, 140, '150 million km of almost empty space', { size: 18 }),
		below: text(430, 285, 'no particles to bump, no fluid to flow', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		work: panel(
			220,
			320,
			360,
			['$150\\,000\\,000 \\div 300\\,000 = 500$ s', '= 8 minutes 20 seconds'],
			{ size: 18, highlight: 1 }
		)
	};
	[185, 210, 235].forEach((y, i) => {
		out[`ray${i}`] = polygon(zigzag(215, 630, y, 7, 28), {
			open: true,
			fill: 0,
			tone: 'accent',
			width: 2.5
		});
		out[`rayH${i}`] = segment(630, y, 650, y, { width: 2.5, arrow: 'end', tone: 'accent' });
	});
	return out;
}

// ── Step 7: three cans in the sun ───────────────────────────────────────────
type Surface = 'black' | 'white' | 'shiny';
const SURFACES: Record<
	Surface,
	{ title: string; absorbed: number; reflected: number; lines: string[]; bounce: number }
> = {
	black: {
		title: 'Matt black',
		absorbed: 95,
		reflected: 5,
		lines: ['absorbs about 95 %', 'reflects about 5 %', 'warms up fastest'],
		bounce: 1
	},
	white: {
		title: 'White',
		absorbed: 25,
		reflected: 75,
		lines: ['absorbs about 25 %', 'reflects about 75 %', 'stays cooler'],
		bounce: 3
	},
	shiny: {
		title: 'Shiny silver',
		absorbed: 10,
		reflected: 90,
		lines: ['absorbs about 10 %', 'reflects about 90 %', 'stays coolest'],
		bounce: 4
	}
};
const BAR = { x: 220, y: 390, w: 300, h: 24 };

function cans(k: Surface) {
	const s = SURFACES[k];
	const canStyle =
		k === 'black'
			? { tone: 'muted' as const, fill: 1 }
			: k === 'white'
				? { tone: 'ink' as const, fill: 0 }
				: { tone: 'muted' as const, fill: 0.3 };
	const f = s.absorbed / 100;
	const out: Entities = {
		sun: circle(80, 75, 40, { tone: 'accent', filled: true }),
		ground: segment(220, 370, 520, 370, { width: 3, tone: 'muted' }),
		can: rect(300, 200, 140, 170, { ...canStyle, width: 3 }),
		canL: text(288, 300, `${s.title.toLowerCase()} can`, { size: 16, anchor: 'end' }),
		abs: rect(BAR.x, BAR.y, BAR.w * f, BAR.h, { tone: 'error', fill: 0.6, width: 1.5 }),
		ref: rect(BAR.x + BAR.w * f, BAR.y, BAR.w * (1 - f), BAR.h, {
			tone: 'muted',
			fill: 0.3,
			width: 1.5
		}),
		facts: panel(560, 100, 210, s.lines, { title: s.title, size: 17, highlight: 2 }),
		kAbs: rect(575, 280, 22, 18, { tone: 'error', fill: 0.6, width: 1.5 }),
		kAbsL: text(607, 289, 'absorbed', { size: 15, anchor: 'start', bold: false }),
		kRef: rect(575, 314, 22, 18, { tone: 'muted', fill: 0.3, width: 1.5 }),
		kRefL: text(607, 323, 'reflected', { size: 15, anchor: 'start', bold: false })
	};
	for (let i = 0; i < 5; i++)
		out[`in${i}`] = segment(150 + 30 * i, 120, 312 + 28 * i, 194, {
			width: 2.5,
			arrow: 'end',
			tone: 'accent'
		});
	for (let i = 0; i < 4; i++)
		out[`out${i}`] = segment(330 + 28 * i, 192, 400 + 28 * i, 130, {
			width: 2.5,
			arrow: 'end',
			tone: 'muted',
			dashed: true,
			alpha: i < s.bounce ? 1 : 0
		});
	return { scene: { entities: out }, metrics: metrics.radiation };
}

// ── Step 8: the vacuum flask ────────────────────────────────────────────────
function flask(): Entities {
	return {
		case: rect(80, 110, 210, 300, { fill: 0, width: 3 }),
		outerWall: rect(105, 140, 160, 250, { tone: 'muted', fill: 0, width: 5 }),
		innerWall: rect(127, 162, 116, 206, { tone: 'muted', fill: 0, width: 5 }),
		tea: rect(130, 185, 110, 180, { tone: 'accent', fill: 0.45, width: 0 }),
		stopper: rect(135, 80, 100, 72, { tone: 'teal', fill: 0.7, width: 2 }),
		l1: segment(240, 100, 318, 100, { width: 1.5, tone: 'muted' }),
		l1L: text(325, 100, 'stopper', { size: 16, anchor: 'start' }),
		l2: segment(243, 250, 318, 250, { width: 1.5, tone: 'muted' }),
		l2L: text(325, 250, 'shiny walls', { size: 16, anchor: 'start' }),
		l3: segment(254, 330, 318, 330, { width: 1.5, tone: 'muted' }),
		l3L: text(325, 330, 'vacuum gap', { size: 16, anchor: 'start' }),
		stops: panel(
			450,
			110,
			320,
			[
				'Stopper: convection out of the top',
				'Vacuum: conduction and convection',
				'Shiny walls: radiation'
			],
			{ title: 'What each part stops', size: 15 }
		)
	};
}

// ── Step 9: recap cards ─────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		c1: panel(20, 110, 240, ['particles bump', 'needs a material', 'metals conduct best'], {
			title: 'Conduction',
			size: 16
		}),
		c2: panel(
			280,
			110,
			240,
			['warm fluid rises', 'needs liquid or gas', 'sea breeze, AC, heater'],
			{
				title: 'Convection',
				size: 16
			}
		),
		c3: panel(540, 110, 240, ['light and infrared', 'needs nothing at all', 'dark absorbs most'], {
			title: 'Radiation',
			size: 16
		}),
		all: text(400, 360, 'Heat always moves from hotter to colder.', { size: 20 })
	};
}

const lesson: LessonInput = {
	id: 'conduction-convection-radiation',
	title: 'Conduction, convection and radiation',
	summary:
		'Why does a steel spoon in hot tea burn your fingers while a wooden one stays cool? Meet the three ways heat travels, and the flask that stops all three.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['internal-energy-and-heat'],
	metrics: [
		{ key: 'way', label: 'Way' },
		{ key: 'carrier', label: 'Carried by' },
		{ key: 'needs', label: 'Needs' }
	],
	goals: [
		{
			text: 'Explain conduction as particles passing energy to their neighbours, and name good conductors and insulators',
			step: 3
		},
		{ text: 'Explain convection currents using density, in water and in air', step: 5 },
		{
			text: 'Explain why radiation needs no material, and which surfaces absorb or reflect it best',
			step: 7
		},
		{ text: 'Explain how a vacuum flask stops all three', step: 8 }
	],
	steps: [
		{
			short: 'Two spoons in tea',
			chapter: 'problem',
			title: 'How does heat get out of a cup of tea?',
			body: [
				'You leave a steel spoon and a wooden spoon in a cup of hot tea. After a minute, the steel handle is too hot to hold. The wooden one is still cool.',
				'Heat escapes in other ways too. Warm air rises from the top, and your hand feels warmth beside the cup without touching it. Heat moves from hot to cold in <b>three different ways</b>. What are they?'
			],
			callout: {
				kind: 'concept',
				text: 'Heat is energy moving from a hotter thing to a colder one.'
			},
			changes: [
				'+ cup of tea with two spoons',
				'+ three ways out, each marked ?',
				'+ the question'
			],
			metrics: { way: '?', carrier: '?', needs: '?' },
			scene: { entities: stepOne() }
		},
		{
			short: 'Pass the jiggle on',
			chapter: 'explore',
			title: 'Conduction: particles pass the jiggle along',
			body: [
				'Zoom in on the spoon handle. The particles in the tea end jiggle hard. Each one bumps into its neighbour, which starts jiggling harder too, and so on along the handle. Passing energy along from particle to particle like this is called <b>conduction</b>.',
				'Switch materials. Steel conducts heat about 100 times as well as wood, and copper about 2700 times. Metals are fast because they also contain electrons, tiny particles that roam freely through the metal and carry energy with them.'
			],
			callout: {
				kind: 'concept',
				text: 'A material that lets heat through quickly is a good conductor (metals). One that slows heat down is an insulator: wood, plastic, wool and air.'
			},
			changes: [
				'− the cup',
				'+ a rod of particles from hot tea to your fingers',
				'+ switch: wood, steel, copper'
			],
			metrics: metrics.conduction,
			interact: {
				kind: 'toggle',
				key: 'mat',
				label: 'Material',
				value: 'wood',
				options: [
					{ value: 'wood', label: 'Wood' },
					{ value: 'steel', label: 'Steel' },
					{ value: 'copper', label: 'Copper' }
				]
			},
			scene: rod('wood').scene,
			live: (v) => {
				const k = String(v.mat);
				return rod(k === 'steel' || k === 'copper' ? k : 'wood');
			}
		},
		{
			short: 'The cold bench',
			chapter: 'predict',
			title: 'Which bench is colder?',
			body: [
				'A steel bench and a wooden bench have been outside all night at 10 °C. You put a hand on each. The steel feels much colder. Why?'
			],
			revealBody: [
				'Both benches are at <b>the same temperature</b>, 10 °C. Your hand is about 37 °C, so heat flows out of it into both.',
				'Steel is a good conductor: it carries heat away from your skin fast, so your skin cools quickly. Wood is an insulator: heat leaves slowly, and your skin stays warm. Your hand senses heat leaving it, not the temperature of the bench.'
			],
			callout: {
				kind: 'warn',
				text: 'Cold does not flow. Only heat moves, always from the hotter thing to the colder one. Something “feels cold” when heat is leaving you fast.'
			},
			changes: [
				'− the rod',
				'+ a steel bench and a wooden bench, a hand on each',
				'~ (after you answer) both read 10 °C; heat arrows from each hand'
			],
			metrics: metrics.conduction,
			predict: {
				question: 'Both benches spent the night at 10 °C. The steel feels colder because…',
				choices: [
					{
						text: 'the steel is at a lower temperature',
						hint: 'Both sat in the same air all night. A thermometer reads 10 °C on each.'
					},
					{
						text: 'steel lets the cold flow into your hand',
						hint: 'Cold is not a thing that moves. Heat moves, from your warm hand into the bench.'
					},
					{ text: 'steel carries heat out of your hand faster', correct: true },
					{
						text: 'wood makes a little heat of its own',
						hint: 'Wood makes no heat. It is at 10 °C too, like the air around it.'
					}
				]
			},
			scene: { entities: benches(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: benches(true) } } : {})
		},
		{
			short: 'Why warm water rises',
			chapter: 'derive',
			title: 'Warm water is lighter, litre for litre',
			body: [
				'Heat a pot of water from below. The water at the bottom warms first. Its particles jiggle harder and push a little farther apart, so the same mass takes up more space.',
				'A litre of water at 80 °C has a mass of 972 g; a litre at 20 °C has 998 g. Warm water is <b>less dense</b> (density is mass per volume), so it floats up, like a cork in water. Cooler, denser water sinks to take its place.'
			],
			callout: {
				kind: 'insight',
				text: 'This loop of rising warm fluid and sinking cool fluid is a convection current. Convection only happens in fluids, liquids and gases, because their particles can flow. The warm water carries its energy with it.'
			},
			changes: [
				'− the benches',
				'+ a pot of water on a flame, with a convection loop',
				'+ density working'
			],
			metrics: metrics.convection,
			scene: { entities: pot() }
		},
		{
			short: 'Breezes, ACs, heaters',
			chapter: 'explore',
			title: 'Convection moves the air in rooms and along coasts',
			body: [
				'Air is a fluid too, so it makes convection currents. Switch between the three pictures.',
				'By day, sand heats up faster than the sea. Warm air rises over the land, and cooler air from the sea flows in to take its place: a <b>sea breeze</b>. An air conditioner goes <b>high</b> on the wall because cold air sinks and falls through the room. A heater goes <b>low</b> because warm air rises up through the room.'
			],
			callout: {
				kind: 'tip',
				text: 'At night the land cools faster than the sea, so the loop turns round and the breeze blows from the land out to sea.'
			},
			changes: ['− the pot', '+ switch: sea breeze, air conditioner, heater'],
			metrics: metrics.air,
			interact: {
				kind: 'toggle',
				key: 'air',
				label: 'Picture',
				value: 'sea',
				options: [
					{ value: 'sea', label: 'Sea breeze' },
					{ value: 'ac', label: 'Air conditioner' },
					{ value: 'heater', label: 'Heater' }
				]
			},
			scene: airScene('sea').scene,
			live: (v) => {
				const k = String(v.air);
				return airScene(k === 'ac' || k === 'heater' ? k : 'sea');
			}
		},
		{
			short: 'Across empty space',
			chapter: 'insight',
			title: 'Radiation needs no particles at all',
			body: [
				'Between the Sun and Earth lies 150 million km of almost empty space. There are no particles to bump into each other and no fluid to flow. Yet sunlight warms your face.',
				'The energy travels as <b>radiation</b>: waves of light and infrared, a kind of light your eyes cannot see but your skin feels as warmth. Radiation needs no material at all. It crosses space at 300 000 km/s, so sunlight takes about 8 minutes 20 seconds to reach us.'
			],
			callout: {
				kind: 'concept',
				text: 'Everything warm gives off infrared. That is the warmth you feel beside a cup of tea, a fire or another person, without touching them.'
			},
			changes: ['− the room', '+ the Sun and Earth with rays between', '+ travel-time working'],
			metrics: metrics.radiation,
			scene: { entities: space() }
		},
		{
			short: 'Black, white, shiny',
			chapter: 'explore',
			title: 'Dark surfaces soak up radiation; shiny ones bounce it back',
			body: [
				'Leave three cans of water in the sun: one matt black, one white, one shiny silver. Switch between them.',
				'A dark, dull surface <b>absorbs</b> (soaks up) most of the radiation that falls on it, so it warms up fast. White and shiny surfaces <b>reflect</b> (bounce back) most of it. That is why white clothes feel cooler in summer, and why solar water heaters have black panels.'
			],
			callout: {
				kind: 'tip',
				text: 'Dark, dull surfaces are also the best at giving off radiation, and shiny ones the worst. So a shiny teapot keeps tea hot longer than a black one.'
			},
			changes: [
				'− the Sun and Earth',
				'+ a can of water in sunlight',
				'+ switch: matt black, white, shiny silver'
			],
			metrics: metrics.radiation,
			interact: {
				kind: 'toggle',
				key: 'surf',
				label: 'Surface',
				value: 'black',
				options: [
					{ value: 'black', label: 'Matt black' },
					{ value: 'white', label: 'White' },
					{ value: 'shiny', label: 'Shiny silver' }
				]
			},
			scene: cans('black').scene,
			live: (v) => {
				const k = String(v.surf);
				return cans(k === 'white' || k === 'shiny' ? k : 'black');
			}
		},
		{
			short: 'The vacuum flask',
			chapter: 'insight',
			title: 'A flask that blocks all three',
			body: [
				'A vacuum flask keeps tea hot for hours by blocking all three ways at once.',
				'Its bottle has two walls with a <b>vacuum</b> between them: a gap with the air pumped out. With no particles there, heat cannot conduct or convect across it. The walls are shiny, so radiation is reflected back. The stopper stops warm air rising out of the top.'
			],
			callout: {
				kind: 'insight',
				text: 'The same flask keeps a cold drink cold. It slows heat moving in as well as heat moving out.'
			},
			changes: ['− the can', '+ a cut-through vacuum flask with labels', '+ what each part stops'],
			metrics: {
				way: 'all three, blocked',
				carrier: 'nothing gets through easily',
				needs: 'vacuum, shiny walls, stopper'
			},
			scene: { entities: flask() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Conduction:</b> jiggling particles pass energy to their neighbours. Metals are good conductors; wood, plastic, wool and air are insulators.</li><li><b>Convection:</b> warm fluid is less dense, so it rises and cool fluid sinks, making a current. Only in liquids and gases.</li><li><b>Radiation:</b> light and infrared waves carry energy, even across empty space. Dark, dull surfaces absorb and give off the most; shiny ones reflect.</li><li>Cold never flows: heat moves from hotter to colder. A vacuum flask blocks all three ways.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: squeeze a gas into a smaller space or heat it up, and its pressure changes. How, and by how much?'
			},
			changes: ['− the flask', '+ the three ways side by side'],
			metrics: {
				way: 'conduction, convection, radiation',
				carrier: 'particles, flowing fluid, waves',
				needs: 'material, fluid, nothing'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A steel spoon left in hot chai gets hot at the handle; a wooden spoon doesn’t. Why?',
			choices: [
				{ text: 'Wood is colder to start with' },
				{ text: 'Steel is a good conductor; wood is an insulator', correct: true },
				{ text: 'Convection works in steel' },
				{ text: 'Steel absorbs more radiation' }
			],
			explain: 'In metals, energy passes quickly from particle to particle along the handle.'
		},
		{
			kind: 'choice',
			question:
				'An air conditioner is fixed high up on the wall. Why does this cool the whole room well?',
			choices: [
				{ text: 'Cool air is denser, so it sinks and sets up a convection current', correct: true },
				{ text: 'Cool air rises' },
				{ text: 'Cold flows downwards by conduction' },
				{ text: 'It radiates cold' }
			],
			explain: 'Cool air sinks and warm air rises to take its place, so the air keeps circulating.'
		},
		{
			kind: 'choice',
			question: 'How does energy from the Sun reach the Earth?',
			choices: [
				{ text: 'by conduction through space' },
				{ text: 'by convection currents in space' },
				{ text: 'by radiation, which needs no material', correct: true },
				{ text: 'it can’t: space is empty' }
			],
			explain: 'Space is nearly empty, so only radiation can carry energy across it.'
		}
	]
};

export default lesson;
