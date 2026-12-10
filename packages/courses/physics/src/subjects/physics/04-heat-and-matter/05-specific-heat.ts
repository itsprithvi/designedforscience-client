import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	grid,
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
 * Storyboard: curriculum/04-heat-and-matter/05-specific-heat.md
 * No physics kit yet: thermometers are a rect tube, a segment column and a
 * counter bulb (0–100 °C); beakers, the kettle and the beach are polygons and
 * rects; the sea-breeze loop is four segment arrows that swap ends day/night.
 *
 * Numbers (checked with python3): c in J/(kg·°C): water 4200, sand 830.
 * 4200 J into 1 kg of sand: 4200 ÷ 830 = 5.06 °C. Grid: 2 × 4200 × 10 =
 * 84 000 J. Kettle 25 → 100 °C at 2000 W: Q = 315 000·m J, t = Q ÷ 2000
 * (0.2 kg → 63 000 J, 31.5 s; 1.5 kg → 472 500 J, 236.25 s). Graph: at
 * 21 000 J, 1 kg of water warms 5 °C, 1 kg of sand 25.3 °C.
 */

type Entities = Record<string, Entity>;

const C_WATER = 4200;
const C_SAND = 830;

/** Thousands with spaces: 472500 → "472 500". */
const thousands = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
/** Thousands for KaTeX: 472500 → "472\\,500". */
const kThousands = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const C_LABEL = '4200 J/(kg·°C)';

// ── Thermometer ─────────────────────────────────────────────────────────────
interface ThermoOpts {
	len?: number;
	tone?: Tone;
	/** Text above the tube instead of the reading. */
	reading?: string;
	readTone?: Tone;
}

function thermometer(id: string, x: number, bulbY: number, T: number, o: ThermoOpts = {}) {
	const len = o.len ?? 180;
	const tone = o.tone ?? 'error';
	const top = bulbY - 10 - len;
	const zero = bulbY - 20;
	const colTop = zero - ((len - 20) * T) / 100;
	return {
		[`${id}Tube`]: rect(x - 7, top, 14, len, { tone: 'muted', fill: 0, width: 2 }),
		[`${id}Col`]: segment(x, bulbY, x, colTop, { width: 6, tone }),
		[`${id}Bulb`]: counter(x, bulbY, { r: 11, tone }),
		[`${id}Read`]: text(x, top - 18, o.reading ?? `${T} °C`, { size: 18, tone: o.readTone ?? tone })
	};
}

// ── Beach ───────────────────────────────────────────────────────────────────
/** A wavy sea surface from x0 to x1 at height y. */
function waves(x0: number, x1: number, y: number) {
	const pts: number[] = [];
	for (let x = x0; x <= x1; x += 10) pts.push(x, y + 4 * Math.sin((x - x0) / 12));
	return polygon(pts, { open: true, width: 2, tone: 'blue' });
}

function ground(seaY: number): Entities {
	return {
		sand: rect(40, 330, 360, 50, { tone: 'accent', fill: 0.35, width: 0 }),
		sea: rect(400, seaY, 360, 380 - seaY, { tone: 'blue', fill: 0.35, width: 0 }),
		wave: waves(400, 760, seaY)
	};
}

/** The Sun's rays: eight short segments around (90, 75); hidden at night. */
function rays(on: boolean): Entities {
	const out: Entities = {};
	for (let i = 0; i < 8; i++) {
		const a = (i * Math.PI) / 4;
		out[`ray${i}`] = segment(
			90 + 34 * Math.cos(a),
			75 + 34 * Math.sin(a),
			90 + 44 * Math.cos(a),
			75 + 44 * Math.sin(a),
			{ width: 3, tone: 'accent', alpha: on ? 1 : 0 }
		);
	}
	return out;
}

function beach(): Entities {
	return {
		...ground(340),
		sky: circle(90, 75, 28, { tone: 'accent', filled: true }),
		...rays(true),
		noon: text(90, 135, 'noon', { size: 15, bold: false }),
		...thermometer('tS', 220, 355, 45, { len: 180 }),
		...thermometer('tSea', 590, 362, 28, { len: 180, tone: 'blue' }),
		sandL: text(220, 405, 'sand', { size: 16 }),
		seaL: text(580, 405, 'sea', { size: 16 }),
		q1: text(470, 50, 'Same Sun. Why is the sand', { size: 20, tone: 'unknown' }),
		q2: text(470, 80, 'so much hotter than the sea?', { size: 20, tone: 'unknown' })
	};
}

// ── Beakers on heaters ──────────────────────────────────────────────────────
function beaker(id: string, x: number, sandy: boolean, heatLabel: string): Entities {
	return {
		[`${id}Glass`]: polygon([x, 160, x, 360, x + 180, 360, x + 180, 160], {
			open: true,
			width: 4,
			tone: 'muted'
		}),
		[`${id}Fill`]: polygon([x + 3, 200, x + 177, 200, x + 177, 357, x + 3, 357], {
			tone: sandy ? 'accent' : 'blue',
			fill: sandy ? 0.45 : 0.3,
			width: 0
		}),
		[`${id}Heat`]: rect(x - 10, 362, 200, 30, { tone: 'error', fill: 0.4, width: 1.5 }),
		[`${id}HeatL`]: text(x + 90, 412, heatLabel, { size: 16 }),
		[`${id}Name`]: text(x + 90, 60, sandy ? '1 kg sand' : '1 kg water', { size: 17 }),
		[`${id}C`]: text(x + 90, 86, sandy ? '830 J per °C' : '4200 J per °C', {
			size: 15,
			bold: false
		})
	};
}

const waterBeaker = (): Entities => ({
	...beaker('wb', 80, false, '4200 J: 20 °C → 21 °C'),
	...thermometer('tW', 225, 330, 21, { tone: 'blue' })
});

function sandTest(revealed: boolean): Entities {
	const out: Entities = {
		...waterBeaker(),
		plus1: text(310, 250, '+1 °C', { size: 20, tone: 'result' }),
		...beaker('sb', 460, true, revealed ? '4200 J: 20 °C → 25 °C' : '4200 J: 20 °C → ?'),
		...thermometer('tSb', 605, 330, revealed ? 25 : 20, {
			tone: 'error',
			reading: revealed ? '25 °C' : '? °C',
			readTone: revealed ? 'error' : 'unknown'
		}),
		plusS: text(705, 250, revealed ? '+5 °C' : '+? °C', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed)
		out.div = text(360, 170, '$4200 \\div 830 \\approx 5$', { size: 17, tone: 'result' });
	return out;
}

// ── Step 4: the grid of 4200 J squares ──────────────────────────────────────
function squares(): Entities {
	return {
		sq: grid(120, 140, 2, 10, { cell: 30, shaded: 20, tone: 'blue' }),
		sqTop: text(270, 115, '10 °C warmer →', { size: 16 }),
		sqR1: text(110, 155, '1st kg', { size: 15, anchor: 'end', bold: false }),
		sqR2: text(110, 185, '2nd kg', { size: 15, anchor: 'end', bold: false }),
		sqK1: text(270, 240, 'Each square: 1 kg warmed', { size: 16, bold: false }),
		sqK2: text(270, 265, 'by 1 °C = 4200 J', { size: 16, bold: false }),
		sqAll: text(270, 315, '20 squares: 84 000 J', { size: 18, tone: 'result' }),
		build: panel(
			440,
			90,
			330,
			[
				'1 kg by 1 °C: 4200 J',
				'2 kg by 1 °C: $2 \\times 4200$ J',
				'2 kg by 10 °C: $2 \\times 4200 \\times 10$ J',
				'$Q = m \\times c \\times \\Delta T$',
				'kg × J/(kg·°C) × °C = J'
			],
			{ title: 'Water: c = 4200 J/(kg·°C)', size: 16, lineH: 40, highlight: 3 }
		)
	};
}

// ── Step 5: the kettle ──────────────────────────────────────────────────────
const KB = 370; // kettle bottom
const xl = (y: number) => 90 + (18 * (KB - y)) / 170;
const xr = (y: number) => 270 - (18 * (KB - y)) / 170;

function kettle(m: number) {
	const Q = Math.round(m * C_WATER * 75);
	const t = Q / 2000;
	const exact = Number.isInteger(t * 10);
	const tStr = exact ? `= ${t}` : `\\approx ${t.toFixed(1)}`;
	const top = KB - 3 - (150 * m) / 1.5;
	const mStr = m.toFixed(1);
	return {
		scene: {
			entities: {
				kBody: polygon([90, KB, 270, KB, 252, 200, 108, 200], { fill: 0, width: 3 }),
				kWater: polygon(
					[xl(KB - 3) + 3, KB - 3, xr(KB - 3) - 3, KB - 3, xr(top) - 3, top, xl(top) + 3, top],
					{ tone: 'blue', fill: 0.35, width: 0 }
				),
				kLid: polygon([130, 200, 230, 200, 218, 182, 142, 182], {
					tone: 'teal',
					fill: 0.6,
					width: 2
				}),
				kSpout: polygon([262, 282, 318, 216, 330, 224, 268, 306], {
					tone: 'teal',
					fill: 0.35,
					width: 2
				}),
				kHandle: polygon([100, 222, 58, 234, 58, 330, 95, 342], { open: true, width: 7 }),
				kBase: rect(80, KB, 200, 14, { tone: 'muted', fill: 0.6, width: 1.5 }),
				kTemp: text(180, 150, '25 °C → 100 °C', { size: 18 }),
				kName: text(180, 410, '2000 W kettle', { size: 16 }),
				work: panel(
					400,
					70,
					370,
					[
						'$Q = m \\times c \\times \\Delta T$',
						`$= ${mStr} \\times 4200 \\times 75$`,
						`$= ${kThousands(Q)}$ J`,
						`At 2000 W: $${kThousands(Q)} \\div 2000 ${tStr}$ s`
					],
					{ title: 'Energy to boil', size: 18, lineH: 44, highlight: 2 }
				),
				cup: text(585, 330, '1 cup of chai ≈ 200 g of water', { size: 15, tone: 'muted' }),
				model1: text(585, 365, 'Model: ignores the energy', {
					size: 14,
					tone: 'muted',
					bold: false
				}),
				model2: text(585, 388, 'that warms the kettle itself', {
					size: 14,
					tone: 'muted',
					bold: false
				})
			}
		},
		metrics: { c: C_LABEL, m: `${mStr} kg`, dT: '75 °C', Q: `${thousands(Q)} J` }
	};
}

// ── Step 6: the graph ───────────────────────────────────────────────────────
const F: Frame = { x: 90, y: 70, w: 340, h: 280, xmin: 0, xmax: 21, ymin: 0, ymax: 30 };
const riseAt = (c: number) => 21000 / c;

function graph(): Entities {
	return {
		gAx: axes(F, {
			xstep: 3,
			ystep: 10,
			xlabel: 'energy given (kJ)',
			ylabel: 'temperature rise (°C)'
		}),
		gSand: plot(F, [0, 0, 21, riseAt(C_SAND)], { tone: 'accent', width: 3 }),
		gWater: plot(F, [0, 0, 21, riseAt(C_WATER)], { tone: 'blue', width: 3 }),
		gSandL: text(sx(F, 21) + 12, sy(F, riseAt(C_SAND)), 'sand', {
			size: 16,
			anchor: 'start',
			tone: 'accent'
		}),
		gWaterL: text(sx(F, 21) + 12, sy(F, riseAt(C_WATER)) - 8, 'water', {
			size: 16,
			anchor: 'start',
			tone: 'blue'
		}),
		same: panel(
			510,
			100,
			265,
			['Water: +5 °C', 'Sand: +25 °C', 'Low $c$: warms up fast', 'High $c$: warms up slowly'],
			{ title: '1 kg each, same energy', size: 15 }
		)
	};
}

// ── Step 7: sea breeze ──────────────────────────────────────────────────────
type Time = 'day' | 'night';

function breeze(time: Time): Entities {
	const day = time === 'day';
	const o = { arrow: 'end' as const, width: 4, tone: 'teal' as Tone };
	// Loop corners: x 220 (land) and 600 (sea), y 150 (high) and 305 (ground).
	const up = day ? 220 : 600;
	const down = day ? 600 : 220;
	return {
		...ground(340),
		sky: day
			? circle(90, 75, 28, { tone: 'accent', filled: true })
			: circle(90, 75, 28, { tone: 'muted' }),
		...rays(day),
		aUp: segment(up, 290, up, 165, o),
		aTop: segment(day ? 240 : 580, 150, day ? 580 : 240, 150, o),
		aDown: segment(down, 165, down, 290, o),
		aGround: segment(day ? 580 : 240, 305, day ? 240 : 580, 305, o),
		rise1: text(day ? 130 : 690, 215, 'warm air', { size: 16, bold: false }),
		rise2: text(day ? 130 : 690, 240, 'rises', { size: 16, bold: false }),
		name: text(410, 280, day ? 'sea breeze' : 'land breeze', { size: 18, tone: 'teal' }),
		landL: text(220, 405, day ? 'land: hotter' : 'land: cooler', {
			size: 16,
			tone: day ? 'error' : 'blue'
		}),
		seaL: text(580, 405, day ? 'sea: cooler' : 'sea: warmer', {
			size: 16,
			tone: day ? 'blue' : 'error'
		})
	};
}

const SAME = {
	c: 'sand 830, water 4200',
	m: '1 kg each',
	dT: 'sand ≈ 5 × water',
	Q: 'same for both'
};

const lesson: LessonInput = {
	id: 'specific-heat',
	title: 'Specific heat capacity: why sand heats fast',
	summary:
		'At noon the beach sand burns your feet while the sea stays cool, under the same Sun. Find the number that explains it, and use it to time your kettle.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['internal-energy-and-heat'],
	metrics: [
		{ key: 'c', label: 'Specific heat' },
		{ key: 'm', label: 'Mass' },
		{ key: 'dT', label: 'Warms by' },
		{ key: 'Q', label: 'Energy' }
	],
	goals: [
		{ text: 'Say what specific heat capacity means, using water’s 4200 J/(kg·°C)', step: 2 },
		{ text: 'Work out the energy to warm something with $Q = mc\\Delta T$', step: 4 },
		{
			text: 'Explain why sand warms and cools faster than the sea, and how that makes sea breezes',
			step: 7
		}
	],
	steps: [
		{
			short: 'Hot sand, cool sea',
			chapter: 'problem',
			title: 'Same Sun. Why is the sand so much hotter?',
			body: [
				'It’s noon on Marina Beach in Chennai. The dry sand is at about 45 °C, too hot for bare feet. A few steps away, the sea is about 28 °C.',
				'The Sun shines just as hard on both. So <b>why does the sand get so much hotter?</b>'
			],
			changes: ['+ beach: sand and sea', '+ the Sun', '+ two thermometers', '+ the question'],
			metrics: { c: '?', m: '?', dT: '?', Q: '?' },
			scene: { entities: beach() }
		},
		{
			short: '4200 J per degree',
			chapter: 'insight',
			title: 'It takes 4200 J to warm 1 kg of water by 1 °C',
			body: [
				'Put 1 kg of water (1 litre) on a heater, and measure. It takes <b>4200 J</b> of heat to warm it by 1 °C.',
				'That amount is called the <b>specific heat capacity</b>, $c$: the energy needed to warm 1 kg of a material by 1 °C. For water, $c = 4200$ J/(kg·°C), read “joules per kilogram per degree”. Every material has its own value, found by measuring.'
			],
			callout: {
				kind: 'concept',
				text: '“Specific” means “for each kilogram”. “Capacity” is how much energy it takes in for each degree.'
			},
			changes: [
				'− beach',
				'+ 1 kg of water on a heater, 20 °C → 21 °C',
				'+ table of specific heat capacities'
			],
			metrics: { c: C_LABEL, m: '1 kg', dT: '1 °C', Q: '4200 J' },
			scene: {
				entities: {
					...waterBeaker(),
					cTable: table(
						390,
						80,
						[
							['Material', 'c, J/(kg·°C)'],
							['Water', '4200'],
							['Cooking oil', 'about 2000'],
							['Aluminium', '900'],
							['Sand', '830'],
							['Iron', '450'],
							['Copper', '385']
						],
						{ colW: [200, 180], rowH: 42, header: true, size: 17, highlightRow: 1 }
					)
				}
			}
		},
		{
			short: 'Now the sand',
			chapter: 'predict',
			title: 'Give 1 kg of sand the same 4200 J',
			body: [
				'Now give 1 kg of sand, at 20 °C, the same 4200 J. Sand’s specific heat capacity is 830 J/(kg·°C). How much does the sand warm up?'
			],
			revealBody: [
				'<b>About 5 °C.</b> Each degree costs the sand only 830 J, so 4200 J buys $4200 \\div 830 \\approx 5$ degrees. The sand ends at about 25 °C.',
				'The same energy warms the sand <b>5 times as much</b> as the water. That is why the beach sand gets so hot.'
			],
			changes: [
				'− table',
				'+ 1 kg of sand on a heater',
				'~ (after you answer) sand thermometer → 25 °C, “+5 °C”'
			],
			metrics: { c: '830 J/(kg·°C)', m: '1 kg', dT: '?', Q: '4200 J' },
			predict: {
				question: '4200 J goes into 1 kg of sand. It warms by…',
				choices: [
					{
						text: '1 °C, the same as the water',
						hint: 'Same energy, but each degree costs sand only 830 J, not 4200 J. How many degrees can 4200 J buy?'
					},
					{ text: 'about 5 °C', correct: true },
					{
						text: 'about 0.2 °C',
						hint: 'That would mean sand needs more energy per degree than water. But 830 J is less than 4200 J.'
					},
					{
						text: '4200 °C',
						hint: '4200 is the energy in joules, not a temperature. Each degree costs the sand 830 J.'
					}
				]
			},
			scene: { entities: sandTest(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sandTest(true) },
							metrics: { c: '830 J/(kg·°C)', m: '1 kg', dT: '≈ 5 °C', Q: '4200 J' }
						}
					: {}
		},
		{
			short: 'Q = mcΔT',
			chapter: 'derive',
			title: 'More mass, more degrees, more energy',
			body: [
				'Each square is 1 kg of water warmed by 1 °C: 4200 J. Warm 2 kg and you need twice as many squares. Warm them by 10 °C and you need ten times as many: $2 \\times 10 = 20$ squares, $2 \\times 4200 \\times 10 = 84\\,000$ J.',
				'So the energy is <b>mass × specific heat capacity × temperature change</b>: $Q = mc\\Delta T$. Here $Q$ is the energy in J, $m$ the mass in kg, and $\\Delta T$ (“delta T”) the change in temperature in °C. The units cancel to joules.'
			],
			callout: {
				kind: 'warn',
				text: '$\\Delta T$ is the change, not the final temperature. Water warmed from 25 °C to 100 °C has $\\Delta T = 100 - 25 = 75$ °C. Using 100 would give too big an answer.'
			},
			changes: [
				'− beakers',
				'+ 2 × 10 grid of 4200 J squares',
				'+ panel building up $Q = mc\\Delta T$'
			],
			metrics: { c: C_LABEL, m: '2 kg', dT: '10 °C', Q: '84 000 J' },
			scene: { entities: squares() }
		},
		{
			short: 'A kettle for chai',
			chapter: 'explore',
			title: 'How much energy does your kettle need?',
			body: [
				'Tap water at 25 °C goes into a 2000 W kettle. To boil it, the water must warm to 100 °C, so $\\Delta T = 75$ °C. Drag the slider to choose how much water.',
				'One cup, 0.2 kg, needs $0.2 \\times 4200 \\times 75 = 63\\,000$ J. A 2000 W kettle gives 2000 J every second (Module 03’s power), so that takes 31.5 s. <b>Double the water and you double the energy and the time.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'Boil only the water you need. A full 1.5 kg kettle needs 472 500 J, seven and a half times as much as one cup.'
			},
			changes: [
				'− grid and panel',
				'+ kettle at 25 °C → 100 °C',
				'+ energy and time worked out',
				'+ mass slider'
			],
			metrics: kettle(0.2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'm', label: 'Water in the kettle (kg)', min: 0.1, max: 1.5, step: 0.1, value: 0.2 }
				]
			},
			scene: kettle(0.2).scene,
			live: (v) => {
				const m = Math.round(Number(v.m) * 10) / 10;
				return kettle(Math.min(1.5, Math.max(0.1, m || 0.2)));
			}
		},
		{
			short: 'Back to the beach',
			chapter: 'insight',
			title: 'Low $c$: quick to warm, quick to cool',
			body: [
				'Give 1 kg of sand and 1 kg of water the same energy, bit by bit. The sand’s temperature climbs <b>about 5 times as fast</b>. At noon the beach sand races ahead, while the sea’s temperature hardly moves.',
				'It works the other way at night. Every 830 J that 1 kg of sand gives out cools it by a whole degree. The same 830 J would cool 1 kg of water by only 0.2 °C, so the sea stays nearly as warm.'
			],
			callout: {
				kind: 'insight',
				text: 'The sea has two more ways to stay cool: waves mix the warm surface water with cooler water below, and some water evaporates. But even 1 kg of still water warms 5 times more slowly than sand.'
			},
			changes: [
				'− kettle',
				'+ graph: temperature rise against energy, sand and water',
				'+ panel: what low and high $c$ mean'
			],
			metrics: SAME,
			scene: { entities: graph() }
		},
		{
			short: 'Sea breeze',
			chapter: 'explore',
			title: 'Why a cool breeze blows in from the sea',
			body: [
				'By day, the sand warms fast and heats the air above it. Warm air is less dense, so it rises. Cooler air from over the sea flows in to take its place: a <b>sea breeze</b>. Switch to night.',
				'At night, the sand cools fast and the sea stays warm, so the loop turns round: air flows from the land out to sea, a <b>land breeze</b>. Fishing boats with sails used this: out on the early-morning land breeze, home on the afternoon sea breeze.'
			],
			changes: [
				'− graph and panel',
				'+ land and sea',
				'+ loop of moving air',
				'+ switch: day, night'
			],
			metrics: SAME,
			interact: {
				kind: 'toggle',
				key: 'time',
				label: 'Time',
				value: 'day',
				options: [
					{ value: 'day', label: 'Day' },
					{ value: 'night', label: 'Night' }
				]
			},
			scene: { entities: breeze('day') },
			live: (v) => ({ scene: { entities: breeze(String(v.time) === 'night' ? 'night' : 'day') } })
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Specific heat capacity</b> $c$ is the energy needed to warm 1 kg of a material by 1 °C, in J/(kg·°C).</li><li>Water’s is high: 4200 J/(kg·°C). Sand’s is low: 830 J/(kg·°C).</li><li>Energy to warm something: $Q = mc\\Delta T$, where $\\Delta T$ is the change in temperature.</li><li>Twice the mass or twice the temperature change needs twice the energy.</li><li>Low $c$ warms and cools fast (sand); high $c$ warms and cools slowly (sea). That drives sea and land breezes.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: keep heating the boiling water and its temperature stops rising at 100 °C. Where does the energy go?'
			},
			changes: ['− land, sea and air', '+ formula', '+ rules panel'],
			metrics: { c: C_LABEL, m: '0.2 kg', dT: '75 °C', Q: '63 000 J' },
			scene: {
				entities: {
					formula: text(400, 80, '$Q = mc\\Delta T$', { size: 40, tone: 'result' }),
					rules: panel(
						170,
						140,
						460,
						[
							'$c$: energy to warm 1 kg by 1 °C',
							'Water: $c$ = 4200 J/(kg·°C)',
							'Sand: $c$ = 830 J/(kg·°C)',
							'Low $c$: warms and cools fast',
							'$\\Delta T$: the change in temperature'
						],
						{ title: 'Rules', size: 18, lineH: 40 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'How much energy warms 2 kg of water by 10 °C, in joules? (Water: $c = 4200$ J/(kg·°C).)',
			answer: 84000,
			unit: 'J',
			explain: '$Q = mc\\Delta T = 2 \\times 4200 \\times 10 = 84\\,000$ J.'
		},
		{
			kind: 'number',
			question:
				'How much energy warms 0.5 kg of sand by 20 °C, in joules? (Sand: $c = 830$ J/(kg·°C).)',
			answer: 8300,
			unit: 'J',
			explain: '$Q = 0.5 \\times 830 \\times 20 = 8300$ J.'
		},
		{
			kind: 'choice',
			question: 'On a sunny afternoon at the beach, the sand is much hotter than the sea. Why?',
			choices: [
				{ text: 'The sea gets less sunlight' },
				{ text: 'Sand has a low specific heat capacity, so it warms faster', correct: true },
				{ text: 'Sand has a high specific heat capacity' },
				{ text: 'Water can’t take in energy' }
			],
			explain:
				'The same energy warms sand far more than water, because sand needs only 830 J for each kg and °C.'
		}
	]
};

export default lesson;
