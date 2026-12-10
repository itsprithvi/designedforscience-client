import type { Entity, Tone } from '@dfs/engine';
import { counter, grid, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/11-pressure.md
 * No physics kit yet: the drawing pin, board, thumb, snowshoes, brick,
 * elephant, knife and pressure bars are polygons; you are a `counter` (person)
 * and the tomato a plain counter; forces are thick `segment`s with an arrow
 * head. The pin keeps its ids in steps 1 and 7 (big, then small at the top),
 * and the brick keeps `brick`, `brickN`, `brickL` in steps 3, 4 and the recap.
 *
 * Numbers: pin 10 N; head 1 cm² → 100 kPa; point 0.1 mm² → 100,000 kPa.
 * Snow: 600 N on 0.05 m² (12,000 Pa) or 0.3 m² (2000 Pa). Brick 24 N on 0.02,
 * 0.01, 0.005 m² → 1200, 2400, 4800 Pa. Elephant 49,000 N on 0.4 m² →
 * 122,500 Pa; heel 490 N on 0.0001 m² → 4,900,000 Pa (40 ×). Knife 20 N on a
 * 50 mm edge: 0.1–2 mm wide → 4000–200 kPa; the skin splits above 1000 kPa.
 */

type Entities = Record<string, Entity>;

const G = 9.8;

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

/** Oval as a closed polygon. */
function oval(cx: number, cy: number, rx: number, ry: number, tone: Tone, fill: number) {
	const pts: number[] = [];
	for (let i = 0; i < 32; i++) {
		const a = (i / 32) * 2 * Math.PI;
		pts.push(
			Number((cx + rx * Math.cos(a)).toFixed(1)),
			Number((cy + ry * Math.sin(a)).toFixed(1))
		);
	}
	return polygon(pts, { tone, fill, width: 2 });
}

/** 4900000 → "4,900,000". */
const comma = (n: number) => Math.round(n).toLocaleString('en-US');

// ── Steps 1 and 7: the drawing pin ─────────────────────────────────────────
function pin(big: boolean): Entities {
	// Big: centred on the stage. Small: a strip across the top.
	const s = big ? 1 : 0.62;
	const cy = big ? 225 : 105;
	const X = (x: number) => (big ? x : 120 + (x - 220) * s);
	const H = (h: number) => h * s;
	return {
		board: rect(X(560), cy - H(125), H(60), H(250), { tone: 'accent', fill: 0.35, width: 2 }),
		shaft: segment(X(316), cy, X(556), cy, { width: 4, tone: 'muted' }),
		tip: polygon([X(555), cy - H(6), X(578), cy, X(555), cy + H(6)], {
			tone: 'muted',
			fill: 0.8,
			width: 1.5
		}),
		head: rect(X(300), cy - H(50), H(16), H(100), { tone: 'error', fill: 0.6, width: 2 }),
		thumb: oval(X(256), cy, H(42), H(32), 'teal', 0.45)
	};
}

function pinProblem(): Entities {
	return {
		...pin(true),
		push: force(316, 150, 436, 150),
		pushL: text(376, 128, '10 N', { size: 18, tone: 'accent' }),
		thumbL: text(256, 300, 'your thumb: fine', { size: 17, tone: 'muted', bold: false }),
		boardL: text(590, 380, 'wood: pierced', { size: 17, tone: 'muted', bold: false }),
		q: text(400, 50, 'Same 10 N at both ends. Why does only one end go in?', {
			size: 21,
			tone: 'unknown'
		})
	};
}

// ── Step 2: boots or snowshoes ─────────────────────────────────────────────
const SNOW_Y = 300;

/**
 * A standing figure (head, body, two legs) with its feet at `footY`. Parts
 * below `cutY` are hidden (sunk into snow), so the legs get shorter.
 */
function figure(id: string, cx: number, footY: number, cutY = footY): Entities {
	const legTop = footY - 80;
	const legH = Math.max(0, Math.min(footY, cutY) - legTop);
	const leg = (x: number) => rect(x, legTop, 14, legH, { tone: 'blue', fill: 0.6, width: 2 });
	return {
		[`${id}LegL`]: leg(cx - 20),
		[`${id}LegR`]: leg(cx + 6),
		[`${id}Body`]: rect(cx - 22, footY - 150, 44, 72, { tone: 'blue', fill: 0.6, width: 2 }),
		[`${id}Head`]: counter(cx, footY - 170, { r: 18, tone: 'blue' })
	};
}

function snowScene(shoes: boolean) {
	const footY = shoes ? SNOW_Y : SNOW_Y + 60;
	const mid = footY - 115; // middle of the body
	const e: Entities = {
		snow: rect(40, SNOW_Y, 720, 125, { tone: 'blue', fill: 0.3, width: 0 }),
		snowTop: segment(40, SNOW_Y, 760, SNOW_Y, { width: 2, tone: 'blue' })
	};
	if (shoes) {
		e.shoeL = oval(385, SNOW_Y - 3, 55, 6, 'teal', 0.7);
		e.shoeR = oval(415, SNOW_Y + 3, 55, 6, 'teal', 0.7);
	}
	Object.assign(e, figure('you', 400, footY, SNOW_Y));
	e.w = force(400, mid, 400, mid + 100);
	e.wL = text(366, mid - 10, 'weight 600 N', { size: 17, anchor: 'end', tone: 'accent' });
	e.capA = text(620, 140, shoes ? 'snowshoes: 0.3 m² in all' : 'boots: 0.05 m² in all', {
		size: 18
	});
	e.capB = text(620, 172, shoes ? 'stays on top' : 'sinks deep', {
		size: 18,
		tone: shoes ? 'result' : 'error'
	});
	return {
		scene: { entities: e },
		metrics: { F: '600 N', A: shoes ? '0.3 m²' : '0.05 m²', P: '?' }
	};
}

// ── Steps 3, 4 and the recap: the brick ────────────────────────────────────
type Face = 'flat' | 'side' | 'end';
const TABLE_Y = 340;
/** Front view (width × height in scene units, 6 units per cm) and the squares under it. */
const FACES: Record<Face, { w: number; h: number; rows: number; cols: number; c0: number }> = {
	flat: { w: 120, h: 30, rows: 2, cols: 4, c0: 1 },
	side: { w: 120, h: 60, rows: 1, cols: 4, c0: 1 },
	end: { w: 30, h: 120, rows: 1, cols: 2, c0: 2 }
};
const BRICK_N = 24;

function brick(face: Face, label = '20 cm × 10 cm × 5 cm'): Entities {
	const f = FACES[face];
	return {
		tableTop: segment(40, TABLE_Y, 360, TABLE_Y, { width: 4, tone: 'muted' }),
		brick: rect(200 - f.w / 2, TABLE_Y - f.h, f.w, f.h, { tone: 'error', fill: 0.45, width: 2 }),
		brickN: text(200, TABLE_Y - f.h - 22, `${BRICK_N} N`, { size: 18, tone: 'accent' }),
		brickL: text(200, TABLE_Y + 30, label, { size: 16, tone: 'muted', bold: false })
	};
}

const GX = 460;
const GY = 110;
const CELL = 40;

function shareScene(face: Face) {
	const f = FACES[face];
	const n = f.rows * f.cols;
	const each = BRICK_N / n;
	const e: Entities = {
		...brick(face),
		above: text(580, 80, 'seen from above: squares 5 cm × 5 cm', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		squares: grid(GX, GY, 4, 6, {
			cell: CELL,
			regions: [{ r0: 1, c0: f.c0, r1: 1 + f.rows, c1: f.c0 + f.cols, tone: 'error' }]
		}),
		share: text(580, 300, `${BRICK_N} N ÷ ${n} squares = ${each} N each`, { size: 18 })
	};
	for (let r = 0; r < f.rows; r++)
		for (let c = 0; c < f.cols; c++)
			e[`sq${r}${c}`] = text(GX + (f.c0 + c + 0.5) * CELL, GY + (1 + r + 0.5) * CELL, `${each} N`, {
				size: 14
			});
	return {
		scene: { entities: e },
		metrics: { F: '24 N', A: `${n} squares`, P: '?' }
	};
}

// ── Step 5: elephant or heel ───────────────────────────────────────────────
const EL_N = 5000 * G; // 49,000 N
const EL_A = 4 * 0.1; // m²
const HEEL_N = 50 * G; // 490 N
const HEEL_A = 0.0001; // m²
const EL_KPA = EL_N / EL_A / 1000; // 122.5
const HEEL_KPA = HEEL_N / HEEL_A / 1000; // 4900
const BAR_PER_KPA = 300 / HEEL_KPA;

function heelScene(revealed: boolean) {
	const e: Entities = {
		floor: segment(40, 330, 760, 330, { width: 4, tone: 'muted' }),
		elLeg1: rect(122, 240, 26, 90, { tone: 'muted', fill: 0.5, width: 2 }),
		elLeg2: rect(158, 245, 26, 85, { tone: 'muted', fill: 0.5, width: 2 }),
		elLeg3: rect(222, 245, 26, 85, { tone: 'muted', fill: 0.5, width: 2 }),
		elLeg4: rect(258, 240, 26, 90, { tone: 'muted', fill: 0.5, width: 2 }),
		elBody: oval(200, 200, 100, 60, 'muted', 0.5),
		elTrunk: segment(332, 196, 344, 290, { width: 12, tone: 'muted' }),
		elHead: oval(306, 178, 40, 38, 'muted', 0.5),
		elL: text(200, 112, 'elephant, 5000 kg', { size: 17 }),
		elFeet: text(200, 352, 'four feet, 0.1 m² each', { size: 15, tone: 'muted', bold: false }),
		...figure('her', 600, 330),
		herL: text(600, 120, 'person, 50 kg', { size: 17 }),
		heelL: text(600, 352, 'one stiletto heel: 1 cm²', { size: 15, tone: 'muted', bold: false })
	};
	if (revealed) {
		e.elWork = text(200, 378, `${comma(EL_N)} N ÷ 0.4 m² = ${EL_KPA} kPa`, { size: 15 });
		e.heelWork = text(600, 378, `${comma(HEEL_N)} N ÷ 0.0001 m² = ${HEEL_KPA} kPa`, {
			size: 15,
			tone: 'error'
		});
		e.elBar = rect(60, 398, EL_KPA * BAR_PER_KPA, 16, { tone: 'muted', fill: 0.8, width: 1 });
		e.heelBar = rect(450, 398, HEEL_KPA * BAR_PER_KPA, 16, { tone: 'error', fill: 0.6, width: 1 });
	}
	return {
		scene: { entities: e },
		metrics: revealed
			? { F: `${comma(HEEL_N)} N`, A: '1 cm²', P: `${HEEL_KPA} kPa` }
			: { F: '?', A: '?', P: '?' }
	};
}

// ── Step 6: sharp or blunt ─────────────────────────────────────────────────
const KNIFE_N = 20;
const EDGE_MM = 50;
const SPLIT_KPA = 1000;
const WIDTHS = [0.1, 0.2, 0.5, 1, 2];
const BAR_X = 440;
const BAR_W = 300;
const BAR_MAX = 4000; // kPa

/** 0.000005 without trailing zeros. */
const decimal = (v: number) => v.toFixed(7).replace(/0+$/, '');

function knifeScene(w: number) {
	const mm2 = Number((EDGE_MM * w).toFixed(4));
	const m2 = mm2 / 1e6;
	const kpa = Math.round(KNIFE_N / m2 / 1000);
	const cuts = kpa > SPLIT_KPA;
	const ew = 15 * w; // drawn edge width
	const e: Entities = {
		board: segment(70, 410, 390, 410, { width: 4, tone: 'muted' }),
		tomato: counter(230, 335, { r: 70, tone: 'error' }),
		handle: rect(205, 60, 50, 60, { tone: 'accent', fill: 0.5, width: 2 }),
		blade: polygon([195, 120, 265, 120, 230 + ew / 2, 262, 230 - ew / 2, 262], {
			tone: 'muted',
			fill: 0.35,
			width: 2
		}),
		push: force(150, 110, 150, 210),
		pushL: text(138, 160, '20 N', { size: 18, anchor: 'end', tone: 'accent' }),
		calc: panel(
			430,
			30,
			330,
			[
				`area $= ${EDGE_MM}\\ \\text{mm} \\times ${w}\\ \\text{mm} = ${mm2}\\ \\text{mm}^2$`,
				`$= ${decimal(m2)}\\ \\text{m}^2$`,
				`$P = ${KNIFE_N}\\ \\text{N} \\div ${decimal(m2)}\\ \\text{m}^2$`,
				`$P = ${comma(kpa * 1000).replace(/,/g, '{,}')}\\ \\text{Pa} = ${kpa}\\ \\text{kPa}$`
			],
			{ title: 'Knife edge 5 cm long', size: 17 }
		),
		barBg: rect(BAR_X, 280, BAR_W, 22, { tone: 'muted', fill: 0.12, width: 1.5 }),
		bar: rect(BAR_X, 280, (kpa / BAR_MAX) * BAR_W, 22, {
			tone: cuts ? 'result' : 'error',
			fill: 0.7,
			width: 0
		}),
		bar0: text(BAR_X, 258, '0', { size: 14, tone: 'muted', bold: false }),
		barMax: text(BAR_X + BAR_W, 258, `${BAR_MAX} kPa`, {
			size: 14,
			anchor: 'end',
			tone: 'muted',
			bold: false
		}),
		split: segment(
			BAR_X + (SPLIT_KPA / BAR_MAX) * BAR_W,
			270,
			BAR_X + (SPLIT_KPA / BAR_MAX) * BAR_W,
			312,
			{ width: 3, tone: 'ink' }
		),
		splitL: text(BAR_X + (SPLIT_KPA / BAR_MAX) * BAR_W, 330, `skin splits: ${SPLIT_KPA} kPa`, {
			size: 15,
			tone: 'muted',
			bold: false
		}),
		result: text(590, 380, cuts ? 'cuts!' : 'only squashes', {
			size: 24,
			tone: cuts ? 'result' : 'error'
		})
	};
	return {
		scene: { entities: e },
		metrics: { F: `${KNIFE_N} N`, A: `${mm2} mm²`, P: `${kpa} kPa` }
	};
}

// ── Step 7: back to the pin ────────────────────────────────────────────────
function pinSolved(): Entities {
	return {
		...pin(false),
		headL: text(150, 204, 'head: 1 cm² → 100 kPa', { size: 15 }),
		pointL: text(400, 204, 'point: 0.1 mm² → 100,000 kPa', { size: 15, tone: 'error' }),
		small: panel(
			40,
			232,
			340,
			['drawing pins and nails', 'knives and scissors', 'needles', 'football studs'],
			{ title: 'Small area: big pressure', size: 17 }
		),
		bigA: panel(
			420,
			232,
			340,
			[
				'snowshoes and skis',
				'wide tractor tyres',
				'wide school-bag straps',
				'a camel’s broad feet'
			],
			{ title: 'Big area: small pressure', size: 17 }
		)
	};
}

const lesson: LessonInput = {
	id: 'pressure',
	title: 'Pressure: force spread over an area',
	summary:
		'The same push that hardly dents your thumb drives a drawing pin into wood. Find out why spreading a force out, or squeezing it onto a point, changes everything.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-is-a-force', 'measuring-length'],
	metrics: [
		{ key: 'F', label: 'Force' },
		{ key: 'A', label: 'Area' },
		{ key: 'P', label: 'Pressure' }
	],
	goals: [
		{ text: 'See that the same force does more when it is squeezed onto a small area', step: 2 },
		{ text: 'Work out pressure as force per square metre, $P = F \\div A$, in pascals', step: 4 },
		{
			text: 'Tell pressure apart from force: a small force on a tiny area can beat a huge force on a big area',
			step: 5
		},
		{ text: 'Explain pins, knives and snowshoes with pressure', step: 7 }
	],
	steps: [
		{
			short: 'Same push, both ends',
			chapter: 'problem',
			title: 'Why does the pin go in, but not into your thumb?',
			body: [
				'You press a drawing pin into a board with 10 N. Your thumb pushes on the head, and the head pushes back on your thumb just as hard: you can feel it. The point passes the same 10 N to the wood.',
				'Same force at both ends. Yet the point <b>sinks into the wood</b> and your thumb is not hurt. What is different about the two ends?'
			],
			changes: ['+ drawing pin, thumb and board', '+ the question'],
			metrics: { F: '10 N', A: '?', P: '?' },
			scene: { entities: pinProblem() }
		},
		{
			short: 'Boots or snowshoes',
			chapter: 'explore',
			title: 'Same weight, different sinking',
			body: [
				'You weigh 600 N and walk into deep snow. In boots, you sink up to your knees. Switch to <b>snowshoes</b>: wide, flat frames strapped to your boots.',
				'Your weight is still 600 N. But now it is <b>spread over a bigger area</b>, six times bigger, and you stay on top. The force did not change; the area did.'
			],
			changes: ['− the pin', '+ you on deep snow', '+ toggle: boots or snowshoes'],
			metrics: snowScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'feet',
				label: 'On your feet',
				value: 'boots',
				options: [
					{ value: 'boots', label: 'Boots' },
					{ value: 'shoes', label: 'Snowshoes' }
				]
			},
			scene: snowScene(false).scene,
			live: (v) => snowScene(String(v.feet) === 'shoes')
		},
		{
			short: 'Share it out',
			chapter: 'explore',
			title: 'How much force does each square get?',
			body: [
				'A brick 20 cm long, 10 cm wide and 5 cm thick weighs 24 N. Its weight is shared out among the squares of table it stands on.',
				'Lying flat, it covers 8 squares: 3 N each. Stand it on its end and only 2 squares carry all 24 N: <b>12 N each</b>, four times as much. The force on each bit of area is what decides how hard it presses.'
			],
			changes: [
				'− snow',
				'+ a brick and a grid of squares under it',
				'+ toggle: three ways to stand it'
			],
			metrics: shareScene('flat').metrics,
			interact: {
				kind: 'toggle',
				key: 'face',
				label: 'Brick',
				value: 'flat',
				options: [
					{ value: 'flat', label: 'Flat' },
					{ value: 'side', label: 'On its side' },
					{ value: 'end', label: 'On its end' }
				]
			},
			scene: shareScene('flat').scene,
			live: (v) => {
				const f = String(v.face);
				return shareScene(f === 'side' || f === 'end' ? f : 'flat');
			}
		},
		{
			short: 'Force per square metre',
			chapter: 'derive',
			title: 'Pressure = force ÷ area',
			body: [
				'Scientists share the force out over <b>square metres</b>. The force on each square metre is called <b>pressure</b>: $P = \\dfrac{F}{A}$, force divided by area.',
				'The flat brick covers 20 cm × 10 cm, which is 0.2 m × 0.1 m = 0.02 m². So $P = 24 \\div 0.02 = 1200$ newtons per square metre. Units work like numbers: N ÷ m² = N/m². One N/m² is called a <b>pascal</b> (Pa).',
				'A pascal is tiny: a sheet of paper lying on a desk presses with about 1 Pa. Big pressures are written in kilopascals: 1 kPa = 1000 Pa. Back in the snow: boots give $600 \\div 0.05 = 12{,}000$ Pa; snowshoes only 2000 Pa.'
			],
			callout: {
				kind: 'tip',
				text: 'Careful with areas: 1 m² is 100 cm × 100 cm = 10,000 cm², not 100 cm². So 1 cm² = 0.0001 m².'
			},
			changes: ['− grid', '+ working for the flat brick', '+ table of all three faces'],
			metrics: { F: '24 N', A: '0.02 m²', P: '1200 Pa' },
			scene: {
				entities: {
					...brick('flat'),
					work: panel(
						420,
						30,
						340,
						[
							'area $= 0.2\\ \\text{m} \\times 0.1\\ \\text{m} = 0.02\\ \\text{m}^2$',
							'$P = \\dfrac{F}{A} = \\dfrac{24\\ \\text{N}}{0.02\\ \\text{m}^2}$',
							'$P = 1200\\ \\text{N/m}^2 = 1200\\ \\text{Pa}$'
						],
						{ title: 'Pressure under the flat brick', size: 17 }
					),
					faces: table(
						420,
						250,
						[
							['face', 'area', 'pressure'],
							['flat', '0.02 m²', '1200 Pa'],
							['side', '0.01 m²', '2400 Pa'],
							['end', '0.005 m²', '4800 Pa']
						],
						{ colW: [100, 120, 120], rowH: 38, highlightRow: 1 }
					)
				}
			}
		},
		{
			short: 'Elephant or heel',
			chapter: 'predict',
			title: 'Which presses harder on the floor?',
			body: [
				'An elephant of 5000 kg stands on four feet, each about 0.1 m². A person of 50 kg walks in stiletto heels; as she steps, for a moment almost all her weight rests on one heel of 1 cm². Which presses on the floor with more pressure?'
			],
			revealBody: [
				'The elephant’s weight is $5000 \\times 9.8 = 49{,}000$ N, spread over $4 \\times 0.1 = 0.4$ m²: about <b>122,500 Pa</b>. The person’s weight is $50 \\times 9.8 = 490$ N, on 0.0001 m²: <b>4,900,000 Pa</b>.',
				'The heel presses <b>40 times harder</b>. That is why some old wooden floors and ships’ decks were dented by stiletto heels but not by heavy furniture.'
			],
			callout: {
				kind: 'warn',
				text: 'Pressure is not the same as force. The elephant’s force is 100 times bigger, but the heel’s area is 4000 times smaller, so the heel wins.'
			},
			changes: [
				'− the brick',
				'+ an elephant and a person in heels',
				'~ (after you answer) + pressure bars'
			],
			metrics: heelScene(false).metrics,
			predict: {
				question: 'Which gives the bigger pressure on the floor?',
				choices: [
					{
						text: 'the elephant: it is 100 times heavier',
						hint: 'A bigger force helps, but area matters too. The elephant’s huge feet spread its weight out.'
					},
					{ text: 'the stiletto heel', correct: true },
					{
						text: 'they are the same: weight is weight',
						hint: 'Their weights are very different, and so are their areas. Work out force ÷ area for each.'
					},
					{
						text: 'neither: floors feel no pressure from things standing still',
						hint: 'Anything resting on a floor pushes on it with its weight, spread over the area it touches.'
					}
				]
			},
			scene: heelScene(false).scene,
			live: ({ revealed }) => heelScene(revealed === true)
		},
		{
			short: 'Sharp or blunt',
			chapter: 'explore',
			title: 'A sharp knife squeezes the force onto a line',
			body: [
				'You press a knife into a tomato with 20 N. The edge is 5 cm long. Drag the slider to change how thin the edge is.',
				'A sharp edge, 0.1 mm thin, touches only 5 mm²: the pressure is <b>4000 kPa</b>, and the skin splits. A blunt edge, 1 mm thick, spreads the same 20 N over 50 mm²: only 400 kPa, and the tomato squashes instead. To cut with the blunt knife you would have to push 2.5 times harder.'
			],
			callout: {
				kind: 'tip',
				text: '1 mm² is 0.000001 m², so 5 mm² is 0.000005 m², and $20 \\div 0.000005 = 4{,}000{,}000$ Pa = 4000 kPa.'
			},
			changes: [
				'− elephant and heel',
				'+ knife, tomato and pressure bar',
				'+ slider for the edge width'
			],
			metrics: knifeScene(0.1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'edge',
						label: 'Edge width (mm)',
						min: 0.1,
						max: 2,
						step: 0.1,
						value: 0.1,
						snaps: WIDTHS
					}
				]
			},
			scene: knifeScene(0.1).scene,
			live: (v) => {
				const w = Number(v.edge);
				// Snap to the nearest allowed width.
				const near = WIDTHS.reduce((a, b) => (Math.abs(b - w) < Math.abs(a - w) ? b : a));
				return knifeScene(near);
			}
		},
		{
			short: 'Back to the pin',
			chapter: 'insight',
			title: 'Small area to pierce, big area to spread',
			body: [
				'Now the pin makes sense. The head is 1 cm², so 10 N on your thumb is 100 kPa: you feel it, but it does no harm. The point is only 0.1 mm², a thousand times smaller, so the same 10 N gives <b>100,000 kPa</b> on the wood, a thousand times the pressure.',
				'Whenever we want to pierce or cut, we make the area tiny. Whenever we want not to sink or not to hurt, we <b>spread the force over a big area</b>.'
			],
			changes: [
				'− knife and tomato',
				'+ the pin, with its two pressures',
				'+ small-area and big-area examples'
			],
			metrics: { F: '10 N', A: '0.1 mm²', P: '100,000 kPa' },
			scene: { entities: pinSolved() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Pressure</b> is the force on each square metre: $P = F \\div A$.</li><li>Its unit is the <b>pascal</b>: 1 Pa = 1 N/m². 1 kPa = 1000 Pa.</li><li>Same force on a smaller area gives a bigger pressure.</li><li>Pressure is not force: a light heel can press harder than an elephant.</li><li>Pins, knives and studs use small areas; snowshoes, tyres and straps use big ones.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Module 03 starts on energy, what it takes to lift, push and speed things up. Pressure comes back when you dive into liquids.'
			},
			changes: ['− the pin and examples', '+ brick', '+ recap card'],
			metrics: { F: '24 N', A: '0.02 m²', P: '1200 Pa' },
			scene: {
				entities: {
					...brick('flat', '0.02 m², 1200 Pa'),
					formula: text(200, 160, '$P = \\dfrac{F}{A}$', { size: 36, tone: 'result' }),
					rules: panel(
						420,
						40,
						340,
						[
							'Pressure = force ÷ area',
							'1 Pa = 1 N/m²',
							'1 kPa = 1000 Pa',
							'Smaller area, bigger pressure',
							'1 cm² = 0.0001 m²'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 600 N crate rests on a base of 0.02 m². What pressure does it put on the floor, in pascals?',
			answer: 30000,
			unit: 'Pa',
			explain: '$P = F \\div A = 600 \\div 0.02 = 30\\,000$ Pa, which is 30 kPa.'
		},
		{
			kind: 'choice',
			question: 'Why does a sharp knife cut better than a blunt one?',
			choices: [
				{ text: 'It pushes with more force' },
				{ text: 'Its edge has a smaller area, so the pressure is bigger', correct: true },
				{ text: 'It is heavier' },
				{ text: 'Its edge has a bigger area' }
			],
			explain: 'The same force on a tiny area gives a big pressure.'
		},
		{
			kind: 'choice',
			question: 'Why do heavy trucks have many wide wheels?',
			choices: [
				{
					text: 'To spread the weight over a big area, so the pressure on the road is smaller',
					correct: true
				},
				{ text: 'To make the truck lighter' },
				{ text: 'To make the pressure on the road bigger' },
				{ text: 'To make the truck faster' }
			],
			explain: 'More area for the same force means less pressure, so the road isn’t damaged.'
		}
	]
};

export default lesson;
