import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	polygon,
	rect,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-heat-and-matter/04-internal-energy-and-heat.md
 * No physics kit yet: thermometers are a rect tube, a segment column and a
 * counter bulb on a 0–100 °C scale; cups, the glass and the bathtub are
 * polygons; heat arrows are segments whose width follows the temperature gap.
 *
 * Model (checked with python3): 200 g of chai (treated as water) cools in a
 * 25 °C room as T = 25 + 65·e^(−t/15) °C, t in minutes. Heat given to the room
 * so far = 0.2 × 4200 × (90 − T) = 840 × (90 − T) J, from the rounded T, so
 * the numbers agree with Q = mcΔT in the next lesson: 5 min → 72 °C, 15 120 J;
 * 60 min → 26 °C, 53 760 J; all the way to 25 °C → 54 600 J.
 * Tea 200 g at 90 °C cooling to 20 °C gives 58 800 J; a 100 kg bath at 40 °C
 * gives 8 400 000 J (142.9 times as much).
 */

type Entities = Record<string, Entity>;

const ROOM = 25;
const chaiAt = (t: number) => Math.round(ROOM + 65 * Math.exp(-t / 15));
/** Joules with spaces between thousands: 53760 → "53 760". */
const joules = (j: number) => `${String(Math.round(j)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} J`;
const heatGiven = (T: number) => 840 * (90 - T);

// ── Thermometer ─────────────────────────────────────────────────────────────
interface ThermoOpts {
	len?: number;
	tone?: Tone;
}

/** A 0–100 °C thermometer standing at x with its bulb at bulbY; reading above. */
function thermometer(id: string, x: number, bulbY: number, T: number, o: ThermoOpts = {}) {
	const len = o.len ?? 200;
	const tone = o.tone ?? 'error';
	const top = bulbY - 10 - len;
	const zero = bulbY - 20;
	const colTop = zero - ((len - 20) * T) / 100;
	return {
		[`${id}Tube`]: rect(x - 7, top, 14, len, { tone: 'muted', fill: 0, width: 2 }),
		[`${id}Col`]: segment(x, bulbY, x, colTop, { width: 6, tone }),
		[`${id}Bulb`]: counter(x, bulbY, { r: 11, tone }),
		[`${id}Read`]: text(x, top - 18, `${T} °C`, { size: 18, tone })
	};
}

// ── The chai on the table ───────────────────────────────────────────────────
const TABLE_Y = 380;
const CHAI_X = 175; // the chai thermometer
const ROOM_X = 410; // the room thermometer

const tableTop = (): Entities => ({
	tableTop: segment(60, TABLE_Y, 480, TABLE_Y, { width: 4, tone: 'muted' })
});

function chaiCup(T: number): Entities {
	return {
		cup: polygon([150, 250, 270, 250, 260, TABLE_Y, 160, TABLE_Y], { fill: 0, width: 3 }),
		chai: polygon([154, 268, 266, 268, 257, TABLE_Y - 3, 163, TABLE_Y - 3], {
			tone: 'accent',
			fill: 0.4,
			width: 0
		}),
		handle: polygon([267, 280, 302, 286, 300, 340, 261, 346], { open: true, width: 6 }),
		...thermometer('tC', CHAI_X, 350, T, { tone: T > 40 ? 'error' : 'blue' }),
		chaiL: text(210, 405, 'chai', { size: 16 })
	};
}

const roomThermo = (T: number): Entities => ({
	...thermometer('tR', ROOM_X, 350, T, { tone: T >= 30 ? 'error' : 'blue' }),
	roomL: text(ROOM_X, 405, 'room', { size: 16 })
});

/** Heat arrows out of the cup; thickness follows the gap to the room. */
function heatArrows(gap: number): Entities {
	const width = 1.5 + (6 * gap) / 65;
	const o = { arrow: 'end' as const, width, tone: 'error' as Tone, alpha: gap > 0 ? 1 : 0 };
	return {
		h1: segment(282, 305, 352, 305, o),
		h2: segment(276, 255, 336, 205, o),
		h3: segment(144, 255, 94, 205, o)
	};
}

// ── Step 2: inside the chai ─────────────────────────────────────────────────
const MAG = { x: 590, y: 150, r: 105 };
const PR = 12;
const RING = 56;

/** An open zigzag between two particle centres, stopping at their edges. */
function spring(x1: number, y1: number, x2: number, y2: number) {
	const d = Math.hypot(x2 - x1, y2 - y1);
	const ux = (x2 - x1) / d;
	const uy = (y2 - y1) / d;
	const a = PR + 2;
	const L = d - 2 * a;
	const teeth = 6;
	const pts: number[] = [x1 + ux * a, y1 + uy * a];
	for (let k = 1; k < teeth; k++) {
		const s = a + (L * k) / teeth;
		const side = k % 2 ? 5 : -5;
		pts.push(x1 + ux * s - uy * side, y1 + uy * s + ux * side);
	}
	pts.push(x2 - ux * a, y2 - uy * a);
	return polygon(pts, { open: true, width: 1.5, tone: 'muted' });
}

function inside(): Entities {
	const out: Entities = {
		spot: rect(215, 285, 40, 35, { fill: 0, dashed: true, width: 2 }),
		zl1: segment(255, 285, 491, 186, { dashed: true, width: 1.5, tone: 'muted' }),
		zl2: segment(255, 320, 516, 224, { dashed: true, width: 1.5, tone: 'muted' }),
		mag: circle(MAG.x, MAG.y, MAG.r, { tone: 'ink' })
	};
	const pts: [number, number][] = [[MAG.x, MAG.y]];
	for (let i = 0; i < 6; i++) {
		const a = (i * Math.PI) / 3 + Math.PI / 6;
		pts.push([MAG.x + RING * Math.cos(a), MAG.y + RING * Math.sin(a)]);
	}
	for (let i = 1; i <= 6; i++) {
		const [x, y] = pts[i]!;
		const [nx, ny] = pts[(i % 6) + 1]!;
		out[`sc${i}`] = spring(MAG.x, MAG.y, x, y);
		out[`sr${i}`] = spring(x, y, nx, ny);
	}
	pts.forEach(([x, y], i) => {
		out[`pt${i}`] = counter(x, y, { r: PR, tone: 'accent' });
		if (i === 0) return;
		const a = Math.atan2(y - MAG.y, x - MAG.x) + (i % 2 ? 0.45 : -0.45);
		out[`pm${i}`] = segment(
			x + (PR + 2) * Math.cos(a),
			y + (PR + 2) * Math.sin(a),
			x + (PR + 20) * Math.cos(a),
			y + (PR + 20) * Math.sin(a),
			{ arrow: 'end', width: 2, tone: 'ink' }
		);
	});
	out.facts = panel(
		400,
		280,
		370,
		[
			'Kinetic: particles moving, jiggling',
			'Potential: pulls between particles',
			'Internal = kinetic + potential'
		],
		{ title: 'Internal energy', size: 17, highlight: 2 }
	);
	return out;
}

// ── Step 3: watch it cool ───────────────────────────────────────────────────
const F: Frame = { x: 540, y: 70, w: 210, h: 230, xmin: 0, xmax: 60, ymin: 20, ymax: 100 };

function cooling(t: number) {
	const T = chaiAt(t);
	const curve: number[] = [];
	for (let s = 0; s <= t; s++) curve.push(s, ROOM + 65 * Math.exp(-s / 15));
	return {
		scene: {
			entities: {
				...tableTop(),
				...chaiCup(T),
				...roomThermo(ROOM),
				...heatArrows(T - ROOM),
				graph: axes(F, { xstep: 15, ystep: 20, xlabel: 'time (min)', ylabel: 'temperature (°C)' }),
				roomLine: plot(F, [0, ROOM, 60, ROOM], { tone: 'blue', dashed: true, width: 2 }),
				roomLL: text(sx(F, 9), sy(F, ROOM) - 14, 'room', { size: 14, tone: 'blue' }),
				curve: plot(F, curve, {
					tone: 'error',
					width: 3,
					dots: [t, ROOM + 65 * Math.exp(-t / 15)]
				}),
				given: text(645, 395, `Heat given: ${joules(heatGiven(T))}`, { size: 17 })
			}
		},
		metrics: {
			hot: `chai ${T} °C`,
			cold: `room ${ROOM} °C`,
			flow: T > ROOM ? 'chai → room' : 'none: equal'
		}
	};
}

// ── Step 4: the ice-cold glass ──────────────────────────────────────────────
function lemonade(revealed: boolean): Entities {
	const out: Entities = {
		...tableTop(),
		glass: polygon([160, 220, 250, 220, 242, TABLE_Y, 168, TABLE_Y], { fill: 0, width: 3 }),
		lemon: polygon([163, 240, 247, 240, 240, TABLE_Y - 3, 170, TABLE_Y - 3], {
			tone: 'teal',
			fill: 0.3,
			width: 0
		}),
		ice1: rect(198, 248, 20, 20, { tone: 'blue', fill: 0.15, width: 2 }),
		ice2: rect(220, 272, 20, 20, { tone: 'blue', fill: 0.15, width: 2 }),
		...thermometer('tG', 178, 350, 5, { tone: 'blue' }),
		glassL: text(205, 405, 'glass', { size: 16 }),
		...roomThermo(30)
	};
	if (revealed) {
		const o = { arrow: 'end' as const, width: 4, tone: 'error' as Tone };
		out.in1 = segment(80, 305, 150, 305, o);
		out.in2 = segment(340, 305, 260, 305, o);
		out.inL1 = text(110, 285, 'heat', { size: 14, tone: 'error' });
		out.inL2 = text(300, 285, 'heat', { size: 14, tone: 'error' });
		out.r1 = text(625, 190, 'Heat flows in:', { size: 20 });
		out.r2 = text(625, 225, 'room → glass', { size: 22, tone: 'result' });
	} else {
		out.q1 = text(625, 150, 'Room 30 °C,', { size: 18 });
		out.q2 = text(625, 178, 'glass 5 °C.', { size: 18 });
		out.q3 = text(625, 225, 'Which way does', { size: 20, tone: 'unknown' });
		out.q4 = text(625, 255, 'energy move?', { size: 20, tone: 'unknown' });
	}
	return out;
}

// ── Step 5: why hot to cold ─────────────────────────────────────────────────
const BLK = { y: 130, h: 180, w: 200 };
const BR = 12;

function blockParticles(id: string, bx: number, len: number, tone: Tone, bump: number): Entities {
	const out: Entities = {};
	const pts: [number, number][] = [];
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 3; c++) pts.push([bx + 33 + 67 * c, BLK.y + 30 + 60 * r]);
	pts.forEach(([x, y], i) => {
		out[`${id}${i}`] = counter(x, y, { r: BR, tone });
		const start = i === bump ? (id === 'hp' ? 0 : Math.PI) : ((i * 7) % 8) * (Math.PI / 4);
		for (let k = 0; k < 8; k++) {
			const a = start + (k * Math.PI) / 4;
			const reach = BR + 2 + len;
			const tx = x + reach * Math.cos(a);
			const ty = y + reach * Math.sin(a);
			const inBox =
				i === bump ||
				(tx > bx + 4 && tx < bx + BLK.w - 4 && ty > BLK.y + 4 && ty < BLK.y + BLK.h - 4);
			const clear = pts.every(([ox, oy], j) => j === i || Math.hypot(tx - ox, ty - oy) > BR + 6);
			if (inBox && clear) {
				out[`${id}m${i}`] = segment(
					x + (BR + 2) * Math.cos(a),
					y + (BR + 2) * Math.sin(a),
					tx,
					ty,
					{ arrow: 'end', width: 2, tone: 'ink' }
				);
				break;
			}
		}
	});
	return out;
}

function bumping(): Entities {
	return {
		hotB: rect(40, BLK.y, BLK.w, BLK.h, { fill: 0, width: 2.5 }),
		coldB: rect(240, BLK.y, BLK.w, BLK.h, { fill: 0, width: 2.5 }),
		hotL1: text(140, 82, 'Hot', { size: 18, tone: 'error' }),
		hotL2: text(140, 107, 'fast particles', { size: 16, bold: false }),
		coldL1: text(340, 82, 'Cold', { size: 18, tone: 'blue' }),
		coldL2: text(340, 107, 'slow particles', { size: 16, bold: false }),
		...blockParticles('hp', 40, 26, 'error', 5),
		...blockParticles('cp', 240, 9, 'blue', 3),
		bumpL: text(240, 340, 'bump at the wall', { size: 15, tone: 'accent' }),
		heatA: segment(170, 380, 310, 380, { arrow: 'end', width: 4, tone: 'error' }),
		heatL: text(240, 410, 'heat', { size: 16, tone: 'error' }),
		why: panel(
			470,
			120,
			300,
			[
				'A fast particle bumps a slow one',
				'The fast one slows down',
				'The slow one speeds up',
				'Energy passes hot → cold',
				'Same temperature: no net flow'
			],
			{ title: 'At the wall', size: 16, highlight: 4 }
		)
	};
}

// ── Step 6: tea or bathtub ──────────────────────────────────────────────────
const FLOOR = 380;
const BAR = { x: 110, w: 440, h: 22 };
const TEA_J = 0.2 * 4200 * 70; // 58 800 J
const BATH_J = 100 * 4200 * 20; // 8 400 000 J

function teaOrBath(revealed: boolean): Entities {
	const out: Entities = {
		floor: segment(40, FLOOR, 760, FLOOR, { width: 3, tone: 'muted' }),
		teaCup: polygon([70, 310, 150, 310, 142, FLOOR, 78, FLOOR], { fill: 0, width: 3 }),
		tea: polygon([73, 322, 147, 322, 140, FLOOR - 3, 80, FLOOR - 3], {
			tone: 'accent',
			fill: 0.4,
			width: 0
		}),
		teaHandle: polygon([148, 322, 172, 328, 170, 360, 144, 364], { open: true, width: 5 }),
		...thermometer('tT', 100, 362, 90, { len: 140 }),
		teaL: text(40, 405, 'Tea: 200 g, 90 °C', { size: 16, anchor: 'start' }),
		tub: polygon([300, 250, 740, 250, 725, 340, 700, 360, 340, 360, 315, 340], {
			width: 3,
			fill: 0
		}),
		bath: polygon([306, 272, 734, 272, 721, 336, 698, 354, 342, 354, 319, 336], {
			tone: 'blue',
			fill: 0.3,
			width: 0
		}),
		foot1: counter(350, 370, { r: 9, tone: 'ink' }),
		foot2: counter(690, 370, { r: 9, tone: 'ink' }),
		...thermometer('tB', 680, 330, 40, { len: 120, tone: 'error' }),
		bathL: text(520, 405, 'Bath water: 100 kg, 40 °C', { size: 16 })
	};
	if (!revealed) {
		out.q = text(400, 80, 'Which holds more internal energy?', { size: 22, tone: 'unknown' });
		return out;
	}
	out.barH = text(40, 45, 'Energy each gives out cooling to 20 °C', { size: 16, anchor: 'start' });
	const rows: [string, string, number][] = [
		['Tea', 'tea', TEA_J],
		['Bath', 'bth', BATH_J]
	];
	rows.forEach(([name, id, j], i) => {
		const y = 70 + 40 * i;
		out[`${id}N`] = text(40, y + 11, name, { size: 16, anchor: 'start' });
		out[`${id}Box`] = rect(BAR.x, y, BAR.w, BAR.h, { tone: 'muted', fill: 0, width: 1.5 });
		out[`${id}Fill`] = rect(BAR.x, y, Math.max(3, (BAR.w * j) / BATH_J), BAR.h, {
			tone: 'accent',
			fill: 0.6,
			width: 1.5
		});
		out[`${id}V`] = text(BAR.x + BAR.w + 12, y + 11, joules(j), {
			size: 16,
			anchor: 'start',
			tone: 'result'
		});
	});
	return out;
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...tableTop(),
		...chaiCup(ROOM),
		...roomThermo(ROOM),
		equal: text(300, 215, 'equal: no flow', { size: 16, tone: 'result' }),
		rules: panel(
			470,
			110,
			300,
			[
				'Internal = kinetic + potential',
				'Heat: energy on the move',
				'Always hotter → colder',
				'Stops when temperatures match',
				'Measured in joules (J)'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'internal-energy-and-heat',
	title: 'Heat is energy on the move',
	summary:
		'Your chai goes cold and a glass of ice water goes warm. Follow the energy, and find out why a warm bath holds more of it than a cup of steaming tea.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['temperature', 'what-is-energy'],
	metrics: [
		{ key: 'hot', label: 'Hotter' },
		{ key: 'cold', label: 'Colder' },
		{ key: 'flow', label: 'Heat flows' }
	],
	goals: [
		{
			text: 'Describe internal energy as the kinetic and potential energy of an object’s particles',
			step: 2
		},
		{
			text: 'Explain heat as energy that moves from hotter to colder until the temperatures are equal',
			step: 5
		},
		{ text: 'Tell temperature, internal energy and heat apart', step: 7 }
	],
	steps: [
		{
			short: 'Chai goes cold',
			chapter: 'problem',
			title: 'Where does the chai’s energy go?',
			body: [
				'You pour a cup of chai at 90 °C and forget it on the table. The room is at 25 °C. A couple of hours later the chai is at 25 °C too.',
				'The hot chai had energy in its thermal store. <b>Where did that energy go?</b> And why did the chai stop cooling at 25 °C, not at 0 °C?'
			],
			changes: [
				'+ table with a cup of chai at 90 °C',
				'+ room thermometer at 25 °C',
				'+ the question'
			],
			metrics: { hot: '?', cold: '?', flow: '?' },
			scene: {
				entities: {
					...tableTop(),
					...chaiCup(90),
					...roomThermo(ROOM),
					q1: text(640, 140, 'Two hours later:', { size: 18, bold: false }),
					q2: text(640, 170, 'chai 25 °C', { size: 18, tone: 'blue' }),
					q3: text(640, 220, 'Where did its', { size: 20 }),
					q4: text(640, 250, 'energy go?', { size: 20 }),
					q5: text(640, 320, '?', { size: 64, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Inside the chai',
			chapter: 'insight',
			title: 'Internal energy: the energy of the particles',
			body: [
				'Zoom in on the chai. Its particles are never still: they jiggle and jostle all the time, so they have <b>kinetic energy</b>. They also pull on each other, like tiny springs, so they store <b>potential energy</b> too.',
				'Add up the kinetic and potential energy of every particle and you get the chai’s <b>internal energy</b>. It is what Module 03 called the thermal store.'
			],
			callout: {
				kind: 'concept',
				text: 'Temperature tells you how fast the particles are moving on average. Hotter chai means faster particles.'
			},
			changes: [
				'− room thermometer and question',
				'+ magnifier on the chai',
				'+ particles with springs and motion arrows',
				'+ panel: internal energy'
			],
			metrics: { hot: 'chai 90 °C', cold: '?', flow: '?' },
			scene: { entities: { ...tableTop(), ...chaiCup(90), ...inside() } }
		},
		{
			short: 'Watch it cool',
			chapter: 'explore',
			title: 'The chai cools until it matches the room',
			body: [
				'Drag the time slider. Energy flows out of the chai into the cooler air around it. As the chai loses internal energy, its particles slow down and its temperature falls.',
				'Watch the gap between the two thermometers. A big gap makes a fast flow; a small gap makes a slow one. When the chai reaches 25 °C, the flow stops: <b>the temperatures are equal</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The room hardly warms up. Its air, walls and furniture are so big that 55 000 J raises their temperature by only a tiny amount.'
			},
			changes: [
				'− magnifier',
				'+ room thermometer',
				'+ heat arrows',
				'+ graph of the chai’s temperature',
				'+ time slider'
			],
			metrics: cooling(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (min)', min: 0, max: 60, step: 5, value: 0 }]
			},
			scene: cooling(0).scene,
			live: (v) => cooling(Math.min(60, Math.max(0, Math.round(Number(v.t) / 5) * 5 || 0)))
		},
		{
			short: 'Ice-cold glass',
			chapter: 'predict',
			title: 'Which way does the energy move?',
			body: [
				'A glass of lemonade with ice is at 5 °C. The room is at 30 °C, a hot afternoon. In an hour the lemonade is warm. What moved, and which way?'
			],
			revealBody: [
				'<b>Energy flowed from the warm room into the cold glass.</b> The room’s air particles are moving faster, and they pass energy to the slower particles of the glass.',
				'Energy always flows from the hotter thing to the colder thing. The glass warms up until it reaches 30 °C, like the room.'
			],
			callout: {
				kind: 'warn',
				text: 'There is no such thing as “cold” flowing. Cold only means less internal energy. Hold an ice cube and your hand feels cold because energy is flowing out of your hand into the ice.'
			},
			changes: [
				'− chai, arrows and graph',
				'+ glass of lemonade at 5 °C',
				'~ room thermometer → 30 °C',
				'~ (after you answer) + heat arrows into the glass'
			],
			metrics: { hot: 'room 30 °C', cold: 'glass 5 °C', flow: '?' },
			predict: {
				question: 'As the lemonade warms up, what moves?',
				choices: [
					{
						text: 'Cold flows out of the glass into the room',
						hint: 'Cold isn’t a thing that moves. Something moves into the glass and makes it warmer. What could it be?'
					},
					{ text: 'Energy flows from the room into the glass', correct: true },
					{
						text: 'Energy flows out of the glass into the room',
						hint: 'If the glass lost energy, it would get colder, not warmer.'
					},
					{
						text: 'Nothing moves: drinks warm up on their own',
						hint: 'Its temperature rises, so its internal energy grows. That energy has to come from somewhere.'
					}
				]
			},
			scene: { entities: lemonade(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: lemonade(true) },
							metrics: { hot: 'room 30 °C', cold: 'glass 5 °C', flow: 'room → glass' }
						}
					: {}
		},
		{
			short: 'Why hot to cold?',
			chapter: 'derive',
			title: 'Heat is energy moving because of a temperature difference',
			body: [
				'Where two things touch, their particles bump into each other. When a fast particle hits a slow one, the fast one usually slows down and the slow one speeds up. Energy passes <b>from the hotter side to the colder side</b>.',
				'When the temperatures are equal, particles still bump, but as much energy passes each way as the other. The flow stops.',
				'Energy that moves because of a temperature difference is called <b>heat</b>. Like all energy, it is measured in joules (J).'
			],
			callout: {
				kind: 'concept',
				text: 'The chai gave about 55 000 J of heat to the room. The next lesson shows how to work out numbers like this.'
			},
			changes: [
				'− glass and table',
				'+ hot and cold blocks touching',
				'+ particles bumping at the wall',
				'+ panel: why heat flows hot to cold'
			],
			metrics: { hot: 'fast particles', cold: 'slow particles', flow: 'hot → cold' },
			scene: { entities: bumping() }
		},
		{
			short: 'Tea or bathtub?',
			chapter: 'predict',
			title: 'Which holds more internal energy?',
			body: [
				'A cup of tea, 200 g at 90 °C. A bathtub of warm water, 100 kg at 40 °C. Which one holds more internal energy?'
			],
			revealBody: [
				'<b>The bathtub, by far.</b> Each tea particle moves faster, but the bathtub has 500 times as many particles. Left to cool to a 20 °C room, the tea gives out 58 800 J; the bath gives out 8 400 000 J, over 140 times as much.',
				'Yet if you poured the tea into the bath, heat would flow from the tea into the bath water. <b>Temperature</b>, not the amount of energy, decides which way heat flows.'
			],
			changes: [
				'− blocks and panel',
				'+ cup of tea at 90 °C',
				'+ bathtub at 40 °C',
				'~ (after you answer) + energy bars'
			],
			metrics: { hot: 'tea 90 °C', cold: 'bath 40 °C', flow: '?' },
			predict: {
				question: 'Which holds more internal energy?',
				choices: [
					{
						text: 'The tea: it is much hotter',
						hint: 'Hotter means each particle moves faster on average. But how many particles does each one have?'
					},
					{ text: 'The bathtub', correct: true },
					{
						text: 'Both the same: they are both water',
						hint: 'Same stuff, but very different amounts and temperatures. Count the particles: 100 kg is 500 times 200 g.'
					},
					{
						text: 'Neither: only boiling water has internal energy',
						hint: 'Every particle is always moving, so everything has internal energy, even ice.'
					}
				]
			},
			scene: { entities: teaOrBath(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: teaOrBath(true) },
							metrics: { hot: 'tea 90 °C', cold: 'bath 40 °C', flow: 'tea → bath, if they touch' }
						}
					: {}
		},
		{
			short: 'Three different ideas',
			chapter: 'insight',
			title: 'Temperature, internal energy, heat',
			body: [
				'These three words are easy to mix up. <b>Temperature</b> is about each particle: how fast they move on average. It does not depend on how much stuff there is.',
				'<b>Internal energy</b> is the total for all the particles, so more stuff holds more. <b>Heat</b> is energy on the move, flowing from a higher temperature to a lower one.'
			],
			callout: {
				kind: 'warn',
				text: 'Objects don’t contain heat. They contain internal energy. “Heat” is the name for energy only while it is moving from a hotter thing to a colder one, like “rain” is water only while it is falling.'
			},
			changes: ['− cup, bathtub and bars', '+ table: temperature, internal energy, heat'],
			metrics: { hot: 'tea 90 °C', cold: 'bath 40 °C', flow: 'tea → bath' },
			scene: {
				entities: {
					ideas: table(
						80,
						90,
						[
							['Idea', 'What it means', 'Unit'],
							['Temperature', 'how fast the particles move, on average', '°C'],
							['Internal energy', 'all the energy of all the particles', 'J'],
							['Heat', 'energy moving from hotter to colder', 'J']
						],
						{ colW: [190, 360, 90], rowH: 50, header: true, size: 16 }
					),
					tea: text(400, 335, 'Tea: higher temperature.', { size: 18, tone: 'result' }),
					bath: text(400, 365, 'Bath: more internal energy.', { size: 18, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A thing’s <b>internal energy</b> is the kinetic and potential energy of all its particles: Module 03’s thermal store.</li><li><b>Temperature</b> tells you how fast its particles move on average.</li><li><b>Heat</b> is energy that moves because of a temperature difference, measured in joules.</li><li>Heat always flows from <b>hotter to colder</b>, until the temperatures are equal.</li><li>More stuff holds more internal energy: a warm bath holds far more than a hot cup of tea.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why does the same sunshine make beach sand too hot to walk on, while the sea stays cool?'
			},
			changes: ['− table', '+ chai and room, both at 25 °C', '+ rules panel'],
			metrics: { hot: 'chai 25 °C', cold: 'room 25 °C', flow: 'none: equal' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A hot iron nail is dropped into a beaker of cold water. What happens?',
			choices: [
				{ text: 'Cold flows from the water into the nail' },
				{
					text: 'Heat flows from the nail into the water until they reach one temperature',
					correct: true
				},
				{ text: 'Heat flows from the water into the nail' },
				{ text: 'Nothing, until the water boils' }
			],
			explain: 'Heat always flows from hotter to colder, until the temperatures are equal.'
		},
		{
			kind: 'choice',
			question: 'A sparkler’s sparks are about 1000 °C, yet they hardly hurt your hand. Why?',
			choices: [
				{ text: 'They are not really hot' },
				{ text: 'Each spark is so tiny that it holds very little internal energy', correct: true },
				{ text: 'Heat flows from cold to hot' },
				{ text: 'Your hand is hotter than the sparks' }
			],
			explain:
				'Temperature isn’t energy. A tiny spark has a high temperature but very little stuff, so little energy to give.'
		}
	]
};

export default lesson;
