import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-heat-and-matter/02-temperature.md
 * No physics kit yet: thermometers are a tube rect, a column segment and a
 * bulb counter; particles are counters with motion arrows (as in
 * 01-particle-model). The lab thermometer keeps the ids th… and its marks
 * mk… and lb… in steps 4, 5 and 8, so it slides between them.
 *
 * Numbers (checked with python3): typical (rms) speed of a water particle
 * √(3RT/M), R = 8.314 J/(mol·K), M = 0.018015 kg/mol: 0 °C → 615 m/s,
 * 20 °C → 637, 30 °C → 648, 37 °C → 655, 38.4 °C → 657, 100 °C → 719 m/s.
 * Thermometer: 200 mm³ × 1/1000 = 0.2 mm³ per °C; ÷ 0.08 mm² = 2.5 mm per °C.
 * Kelvin: 37 + 273 = 310, 100 + 273 = 373.
 */

type Entities = Record<string, Entity>;

/** Seeded pseudo-random number in [0, 1) for item i, channel k. */
const rnd = (i: number, k: number) => {
	const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return s - Math.floor(s);
};
const jit = (i: number, k: number, a: number) => (rnd(i, k) * 2 - 1) * a;

/** Typical (rms) speed of a water particle at T °C, in m/s. */
const speed = (T: number) => Math.round(Math.sqrt((3 * 8.314 * (T + 273.15)) / 0.018015));
const ms = (T: number) => `${speed(T)} m/s`;
const degC = (T: number) => `${T} °C`;

/** A short motion arrow from a particle at (x, y), pointing at `ang` radians. */
const motion = (x: number, y: number, ang: number, r: number, len: number) =>
	segment(
		x + (r + 2) * Math.cos(ang),
		y + (r + 2) * Math.sin(ang),
		x + (r + 2 + len) * Math.cos(ang),
		y + (r + 2 + len) * Math.sin(ang),
		{ arrow: 'end', width: 2, tone: 'muted' }
	);

// ── Step 1: three bowls ─────────────────────────────────────────────────────
function bowl(id: string, cx: number, tone: Tone): Entities {
	return {
		[`${id}W`]: polygon([cx - 84, 268, cx + 84, 268, cx + 65, 329, cx - 65, 329], {
			tone,
			fill: 0.35,
			width: 0
		}),
		[`${id}B`]: polygon([cx - 90, 250, cx + 90, 250, cx + 65, 330, cx - 65, 330], {
			fill: 0,
			width: 2.5
		})
	};
}

function bowls(): Entities {
	return {
		...bowl('b1', 150, 'blue'),
		...bowl('b2', 400, 'teal'),
		...bowl('b3', 650, 'error'),
		n1: text(150, 225, 'Icy water', { size: 18 }),
		n2: text(400, 225, 'Tap water', { size: 18 }),
		n3: text(650, 225, 'Hot water', { size: 18 }),
		r1: text(150, 362, '10 °C', { size: 20, tone: 'blue' }),
		r2: text(400, 362, '? °C', { size: 20, tone: 'unknown' }),
		r3: text(650, 362, '45 °C', { size: 20, tone: 'error' }),
		hl: segment(185, 178, 305, 178, { arrow: 'end', width: 3, tone: 'blue' }),
		hr: segment(615, 178, 495, 178, { arrow: 'end', width: 3, tone: 'error' }),
		hlT: text(245, 152, 'left hand', { size: 16, tone: 'blue' }),
		hrT: text(555, 152, 'right hand', { size: 16, tone: 'error' }),
		say: text(400, 95, 'Left hand says warm. Right hand says cold.', { size: 20 }),
		q: text(400, 410, 'How warm is the tap water, really?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: particles jiggle faster when hotter ─────────────────────────────
const BOX = { x: 60, y: 90, s: 300 };

function jiggle(T: number) {
	const v = speed(T);
	const len = (v / 800) * 55;
	const out: Entities = {
		box: rect(BOX.x, BOX.y, BOX.s, BOX.s, { fill: 0, width: 2.5 }),
		boxL: text(BOX.x + BOX.s / 2, 68, `Water at ${degC(T)}`, { size: 20 }),
		ns: text(BOX.x + BOX.s / 2, 412, 'Gaps not to scale', { size: 14, tone: 'muted' })
	};
	const cx = BOX.x + BOX.s / 2;
	const cy = BOX.y + BOX.s / 2;
	for (let i = 0; i < 9; i++) {
		const x = BOX.x + 50 + 100 * (i % 3) + jit(i, 1, 12);
		const y = BOX.y + 50 + 100 * Math.floor(i / 3) + jit(i, 2, 12);
		// Point roughly towards the middle of the box so arrows stay inside it.
		const ang = i === 4 ? rnd(i, 3) * 2 * Math.PI : Math.atan2(cy - y, cx - x) + jit(i, 4, 0.7);
		out[`p${i}`] = counter(x, y, { r: 14, tone: 'blue' });
		out[`m${i}`] = motion(x, y, ang, 14, len);
	}
	out.facts = panel(
		420,
		90,
		340,
		[`Temperature: ${degC(T)}`, `Typical speed: ${v} m/s`, 'A passenger jet: 250 m/s'],
		{ title: 'Water particles', size: 17, highlight: 1 }
	);
	out.barT = text(420, 290, 'Typical speed (m/s)', { size: 16, anchor: 'start' });
	out.barF = rect(420, 310, (340 * v) / 800, 30, { tone: 'error', fill: 0.55, width: 0 });
	out.barO = rect(420, 310, 340, 30, { fill: 0, width: 2 });
	for (let k = 0; k <= 4; k++)
		out[`bt${k}`] = text(420 + 85 * k, 362, String(200 * k), {
			size: 14,
			tone: 'muted',
			bold: false
		});
	return {
		scene: { entities: out },
		metrics: { temp: degC(T), speed: ms(T), kelvin: '?' }
	};
}

// ── Thermometers ────────────────────────────────────────────────────────────
interface ThermoOpts {
	bulbY: number;
	top: number;
	/** Scene y of the column top. */
	colTop: number;
	tone?: Tone;
	/** Column opacity (0 hides it). */
	alpha?: number;
	r?: number;
}

function thermo(id: string, x: number, o: ThermoOpts): Entities {
	const tone = o.tone ?? 'error';
	return {
		[`${id}Tube`]: rect(x - 7, o.top, 14, o.bulbY - 8 - o.top, {
			tone: 'muted',
			fill: 0,
			width: 2
		}),
		[`${id}Col`]: segment(x, o.bulbY, x, o.colTop, { width: 6, tone, alpha: o.alpha ?? 1 }),
		[`${id}Bulb`]: counter(x, o.bulbY, { r: o.r ?? 12, tone })
	};
}

// The lab thermometer of steps 4, 5 and 8: 0 °C at y 345, 2.5 units per °C.
const LAB = { bulbY: 370, top: 75, zero: 345, per: 2.5 };
const labY = (T: number) => LAB.zero - LAB.per * T;
const lab = (x: number, T: number) =>
	thermo('th', x, { bulbY: LAB.bulbY, top: LAB.top, colTop: labY(T) });

type MarkMode = 'ice' | 'boil' | 'full';

/** Scale marks on the left of the lab thermometer at x. */
function marks(x: number, mode: MarkMode): Entities {
	const out: Entities = {};
	const tick = (k: number, long: boolean) =>
		segment(x - (long ? 24 : 17), labY(10 * k), x - 9, labY(10 * k), { width: long ? 2.5 : 1.5 });
	const lbl = (T: number) =>
		text(x - 30, labY(T), degC(T), { size: 16, anchor: 'end', bold: false });
	out.mk0 = tick(0, true);
	out.lb0 = lbl(0);
	if (mode !== 'ice') {
		out.mk10 = tick(10, true);
		out.lb100 = lbl(100);
	}
	if (mode === 'full') {
		for (let k = 1; k < 10; k++) out[`mk${k}`] = tick(k, k === 5);
		out.lb50 = lbl(50);
	}
	return out;
}

const beakerOutline = () => ({
	bk: polygon([150, 300, 150, 390, 350, 390, 350, 300], { open: true, width: 2.5 })
});
const beakerWater = () => ({
	bkW: rect(152, 320, 196, 68, { tone: 'blue', fill: 0.25, width: 0 })
});

// ── Step 4: two fixed points ────────────────────────────────────────────────
type Fixed = 'ice' | 'boil' | 'split';

const SCALE_LINES = [
	'Melting ice: mark 0 °C',
	'Boiling water: mark 100 °C',
	'Split into 100 equal steps',
	'Each step is 1 °C',
	'Gap 250 mm → 2.5 mm per °C'
];

function fixedPoints(mode: Fixed) {
	const out: Entities = { ...beakerOutline() };
	if (mode !== 'split') Object.assign(out, beakerWater());
	if (mode === 'ice')
		[
			[158, 358],
			[192, 362],
			[272, 328],
			[306, 352]
		].forEach(([x, y], i) => {
			out[`ice${i}`] = rect(x!, y!, 26, 26, { tone: 'blue', fill: 0.15, width: 2 });
		});
	if (mode === 'boil') {
		[
			[185, 360],
			[215, 340],
			[290, 365],
			[320, 342]
		].forEach(([x, y], i) => {
			out[`bub${i}`] = circle(x!, y!, 6, { tone: 'blue' });
		});
		[200, 250, 300].forEach((x, i) => {
			out[`fl${i}`] = polygon([x - 16, 428, x, 396, x + 16, 428], {
				tone: 'error',
				fill: 0.5,
				width: 1.5
			});
		});
	}
	Object.assign(out, lab(250, mode === 'boil' ? 100 : 0));
	Object.assign(out, marks(250, mode === 'ice' ? 'ice' : mode === 'boil' ? 'boil' : 'full'));
	out.scale = panel(440, 70, 320, SCALE_LINES, {
		title: 'The Celsius scale',
		size: 17,
		shown: mode === 'ice' ? 1 : mode === 'boil' ? 2 : 5,
		...(mode === 'split' ? { highlight: 4 } : {})
	});
	const metrics =
		mode === 'ice'
			? { temp: '0 °C', speed: ms(0), kelvin: '?' }
			: mode === 'boil'
				? { temp: '100 °C', speed: ms(100), kelvin: '?' }
				: { temp: '0 to 100 °C', speed: `${speed(0)} to ${speed(100)} m/s`, kelvin: '?' };
	return { scene: { entities: out }, metrics };
}

// ── Step 5: why the thread climbs ───────────────────────────────────────────
function climb(T: number) {
	const out: Entities = {
		...beakerOutline(),
		...beakerWater(),
		...lab(250, T),
		...marks(250, 'full'),
		read: text(250, 50, degC(T), { size: 20, tone: 'error' }),
		why: panel(
			440,
			70,
			330,
			[
				'Bulb: 200 mm³ of alcohol',
				'Grows $\\tfrac{1}{1000}$ per °C: 0.2 mm³',
				'Hole in the tube: 0.08 mm²',
				'Rise: 0.2 ÷ 0.08 = 2.5 mm'
			],
			{ title: 'One degree warmer', size: 17, highlight: 3 }
		),
		thread: text(605, 320, `Thread: ${2.5 * T} mm above the 0 °C mark`, { size: 17 })
	};
	return {
		scene: { entities: out },
		metrics: { temp: degC(T), speed: ms(T), kelvin: '?' }
	};
}

// ── Step 6: clinical thermometer ────────────────────────────────────────────
const CL = { x35: 120, per: 600 / 7, y: 200 };
const clX = (T: number) => CL.x35 + (T - 35) * CL.per;
const READING = 38.4;

function clinical(revealed: boolean): Entities {
	const out: Entities = {
		clThread: segment(70, CL.y, clX(READING), CL.y, { width: 6, tone: 'error' }),
		clTube: rect(86, 188, 674, 24, { tone: 'muted', fill: 0, width: 2 }),
		clBulb: counter(70, CL.y, { r: 16, tone: 'error' }),
		kinkA: polygon([96, 188, 104, 197, 112, 188], { tone: 'ink', fill: 0.8, width: 1 }),
		kinkB: polygon([96, 212, 104, 203, 112, 212], { tone: 'ink', fill: 0.8, width: 1 })
	};
	for (let i = 0; i <= 70; i++) {
		const len = i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6;
		const x = CL.x35 + (600 * i) / 70;
		out[`ct${i}`] = segment(x, 212, x, 212 + len, { width: i % 10 === 0 ? 2 : 1.2 });
	}
	for (let d = 35; d <= 42; d++) out[`cl${d}`] = text(clX(d), 247, String(d), { size: 16 });
	out.unit = text(760, 247, '°C', { size: 16 });
	out.normA = segment(clX(37), 150, clX(37), 182, { arrow: 'end', width: 2.5, tone: 'result' });
	out.normT = text(clX(37), 135, 'normal', { size: 15, tone: 'result' });
	out.kinkArrow = segment(104, 302, 104, 226, { arrow: 'end', width: 2, tone: 'muted' });
	out.kinkT = text(60, 322, 'kink: stops the thread falling back', {
		size: 16,
		anchor: 'start',
		bold: false
	});
	out.each = text(400, 395, 'Each small mark is 0.1 °C', { size: 17, tone: 'muted' });
	if (revealed) out.ans = text(clX(READING), 150, '38.4 °C: a fever', { size: 18, tone: 'error' });
	return out;
}

// ── Step 7: Celsius and kelvin side by side ─────────────────────────────────
const kY = (T: number) => 380 - ((T + 273) * 310) / 373;

function kelvinScales(): Entities {
	const out: Entities = {
		cLine: segment(180, 70, 180, 380, { width: 3 }),
		kLine: segment(460, 70, 460, 380, { width: 3 }),
		cHead: text(180, 40, 'Celsius', { size: 18 }),
		kHead: text(460, 40, 'Kelvin', { size: 18 })
	};
	const rows: [number, string][] = [
		[-273, 'absolute zero'],
		[0, 'ice melts'],
		[37, 'body'],
		[100, 'water boils']
	];
	rows.forEach(([T, name], i) => {
		const y = kY(T);
		out[`cT${i}`] = segment(170, y, 190, y, { width: 2.5 });
		out[`kt${i}`] = segment(450, y, 470, y, { width: 2.5 });
		out[`cv${i}`] = text(160, y, `${T < 0 ? '−' : ''}${Math.abs(T)} °C`, {
			size: 16,
			anchor: 'end'
		});
		out[`kv${i}`] = text(480, y, `${T + 273} K`, { size: 16, anchor: 'start', tone: 'result' });
		out[`nm${i}`] = text(320, y, name, { size: 15, bold: false });
		out[`kla${i}`] = segment(195, y, 252, y, { dashed: true, width: 1.2, tone: 'muted' });
		out[`klb${i}`] = segment(388, y, 445, y, { dashed: true, width: 1.2, tone: 'muted' });
	});
	out.rule = panel(
		560,
		90,
		210,
		['$K = {}^\\circ\\text{C} + 273$', '0 °C → 273 K', '37 °C → 310 K', '100 °C → 373 K'],
		{ title: 'Add 273', size: 17, highlight: 3 }
	);
	return out;
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...lab(150, 37),
		...marks(150, 'full'),
		read: text(150, 50, '37 °C', { size: 20, tone: 'error' }),
		card: panel(
			300,
			80,
			460,
			[
				'Hotter = particles jiggle faster',
				'Ice melts at 0 °C',
				'Water boils at 100 °C',
				'Body: about 37 °C (clinical: 35–42 °C)',
				'$K = {}^\\circ\\text{C} + 273$'
			],
			{ title: 'Temperature', size: 18 }
		)
	};
}

// ── Step 3: pot and pan ─────────────────────────────────────────────────────
function potAndPan(revealed: boolean): Entities {
	const out: Entities = {
		stove: rect(60, 380, 680, 16, { tone: 'ink', fill: 0.6, width: 1.5 }),
		potW: rect(92, 225, 256, 113, { tone: 'blue', fill: 0.25, width: 0 }),
		pot: polygon([90, 200, 90, 340, 350, 340, 350, 200], { open: true, width: 3 }),
		panW: rect(522, 305, 156, 33, { tone: 'blue', fill: 0.25, width: 0 }),
		pan: polygon([520, 290, 520, 340, 680, 340, 680, 290], { open: true, width: 3 }),
		panH: segment(680, 300, 750, 288, { width: 6 }),
		potL: text(185, 178, 'Big pot: 5 kg of water', { size: 17 }),
		panL: text(555, 268, 'Small pan: 0.5 kg', { size: 17 })
	};
	[180, 220, 260].forEach((x, i) => {
		out[`fa${i}`] = polygon([x - 15, 378, x, 346, x + 15, 378], {
			tone: 'error',
			fill: 0.5,
			width: 1.5
		});
	});
	[580, 620].forEach((x, i) => {
		out[`fb${i}`] = polygon([x - 15, 378, x, 346, x + 15, 378], {
			tone: 'error',
			fill: 0.5,
			width: 1.5
		});
	});
	const T100 = 130 + 25; // column top for both: the same reading
	Object.assign(
		out,
		thermo('tA', 320, { bulbY: 320, top: 130, colTop: T100, alpha: revealed ? 1 : 0 }),
		thermo('tB', 655, { bulbY: 325, top: 135, colTop: T100 + 5, alpha: revealed ? 1 : 0 })
	);
	out.tAR = text(320, 108, revealed ? '100 °C' : '?', {
		size: 20,
		tone: revealed ? 'error' : 'unknown'
	});
	out.tBR = text(655, 113, revealed ? '100 °C' : '?', {
		size: 20,
		tone: revealed ? 'error' : 'unknown'
	});
	if (!revealed) {
		[
			[140, 300],
			[200, 265],
			[255, 310],
			[565, 322],
			[605, 316]
		].forEach(([x, y], i) => {
			out[`bb${i}`] = circle(x!, y!, 6, { tone: 'blue' });
		});
	} else {
		for (let i = 0; i < 10; i++) {
			const x = 120 + 42 * (i % 5) + jit(i, 5, 6);
			const y = 255 + 50 * Math.floor(i / 5) + jit(i, 6, 5);
			out[`pp${i}`] = counter(x, y, { r: 9, tone: 'blue' });
			out[`pm${i}`] = motion(x, y, rnd(i, 7) * 2 * Math.PI, 9, 16);
		}
		out.pq = counter(565, 321, { r: 9, tone: 'blue' });
		out.pqm = motion(565, 321, 0, 9, 16);
		out.same = text(400, 420, 'same speed for each particle', { size: 18, tone: 'result' });
	}
	return out;
}

const lesson: LessonInput = {
	id: 'temperature',
	title: 'Temperature and thermometers',
	summary:
		'Your two hands can disagree about the same bowl of water. Find out what temperature really measures, and how a thermometer reads it.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['particle-model'],
	metrics: [
		{ key: 'temp', label: 'Temperature' },
		{ key: 'speed', label: 'Typical particle speed' },
		{ key: 'kelvin', label: 'In kelvin' }
	],
	goals: [
		{ text: 'Say that temperature measures how fast particles jiggle on average', step: 2 },
		{ text: 'Explain how the Celsius scale is made from two fixed points', step: 4 },
		{ text: 'Explain why the liquid in a thermometer climbs the tube', step: 5 },
		{ text: 'Read a clinical thermometer to 0.1 °C', step: 6 },
		{ text: 'Change degrees Celsius to kelvin', step: 7 }
	],
	steps: [
		{
			short: 'Two hands',
			chapter: 'problem',
			title: 'Is the middle bowl warm or cold?',
			body: [
				'Put your left hand in icy water and your right hand in hot water for a minute. Then put both hands into one bowl of tap water.',
				'Your left hand says the tap water is <b>warm</b>. Your right hand says it is <b>cold</b>. It can’t be both. To measure how hot something is, you need something better than skin.'
			],
			callout: {
				kind: 'concept',
				text: 'Temperature is how hot or cold something is. We measure it in degrees Celsius, written °C.'
			},
			changes: ['+ three bowls of water', '+ your two hands’ answers', '+ the question'],
			metrics: { temp: '?', speed: '?', kelvin: '?' },
			scene: { entities: bowls() }
		},
		{
			short: 'Faster particles',
			chapter: 'explore',
			title: 'Temperature is how fast the particles jiggle',
			body: [
				'Zoom in on water and its particles are always moving, bumping into each other. Drag the slider to warm the water up.',
				'The hotter the water, the <b>faster its particles jiggle</b>. Temperature measures how fast the particles move on average: at any moment some are a little faster and some a little slower.'
			],
			callout: {
				kind: 'insight',
				text: 'Even at 0 °C, water particles move at about 615 m/s, more than twice as fast as a passenger jet. They never get far before bumping into a neighbour.'
			},
			changes: [
				'− bowls',
				'+ zoomed-in water particles with motion arrows',
				'+ slider for the temperature'
			],
			metrics: jiggle(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'T', label: 'Temperature (°C)', min: 0, max: 100, step: 10, value: 20 }]
			},
			scene: jiggle(20).scene,
			live: (v) => jiggle(Number(v.T))
		},
		{
			short: 'Pot or pan',
			chapter: 'predict',
			title: 'Big pot or small pan: which is hotter?',
			body: [
				'A big pot and a small pan of water are both boiling hard on the stove. Which one has the higher temperature?'
			],
			revealBody: [
				'Both read <b>100 °C</b>. Each particle in the pot jiggles just as fast, on average, as each particle in the pan.',
				'The pot has ten times as many particles, so it holds far more energy in total. Temperature doesn’t count the particles. It tells you how fast each one moves on average.'
			],
			callout: {
				kind: 'warn',
				text: 'Temperature is not the same as heat. A bathtub of warm water holds much more energy than a cup of boiling tea, but the tea has the higher temperature.'
			},
			changes: [
				'+ boiling pot and pan, each with a thermometer',
				'~ (after you answer) both read 100 °C',
				'~ (after you answer) particles appear, all equally fast'
			],
			metrics: { temp: '?', speed: '?', kelvin: '?' },
			predict: {
				question: 'Which has the higher temperature?',
				choices: [
					{
						text: 'The big pot: it has more water',
						hint: 'More water means more particles, not faster ones. The particles in both are jiggling equally fast.'
					},
					{
						text: 'The small pan: the heat is packed into less water',
						hint: 'Boiling water at normal air pressure is at 100 °C, however much of it there is.'
					},
					{ text: 'They are at the same temperature', correct: true },
					{
						text: 'The pot, because it has been heating for longer',
						hint: 'Once water boils, more heating boils it away faster. It doesn’t push the temperature above 100 °C.'
					}
				]
			},
			scene: { entities: potAndPan(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: potAndPan(true) },
							metrics: { temp: '100 °C', speed: ms(100), kelvin: '?' }
						}
					: {}
		},
		{
			short: 'Two fixed points',
			chapter: 'derive',
			title: 'Making a scale from ice and boiling water',
			body: [
				'A thermometer needs a scale. The Celsius scale uses two temperatures that never change.',
				'Stand the thermometer in melting ice and mark where the liquid stops: <b>0 °C</b>. Stand it in boiling water and mark again: <b>100 °C</b>. Then split the gap into 100 equal steps. Each step is <b>one degree Celsius</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'These are called fixed points. Pure ice always melts at 0 °C, and pure water at normal air pressure always boils at 100 °C. High in the mountains, where the air pressure is lower, water boils below 100 °C.'
			},
			changes: [
				'− stove, pot and pan',
				'+ beaker with a blank thermometer',
				'+ switch: melting ice, boiling water, 100 equal steps'
			],
			metrics: fixedPoints('ice').metrics,
			interact: {
				kind: 'toggle',
				key: 'fixed',
				label: 'Mark',
				value: 'ice',
				options: [
					{ value: 'ice', label: 'Melting ice' },
					{ value: 'boil', label: 'Boiling water' },
					{ value: 'split', label: '100 equal steps' }
				]
			},
			scene: fixedPoints('ice').scene,
			live: (v) => {
				const k = String(v.fixed);
				return fixedPoints(k === 'boil' || k === 'split' ? k : 'ice');
			}
		},
		{
			short: 'Why the thread climbs',
			chapter: 'derive',
			title: 'A big bulb and a thin tube',
			body: [
				'Here is the tap water from step 1 with a thermometer in it: <b>30 °C</b>, whatever your hands said. Drag the slider to change the water’s temperature.',
				'The bulb holds a liquid, coloured alcohol or mercury. As it warms, its particles jiggle harder and push a little farther apart, so the liquid <b>expands</b>. The only way out is up the thin tube.',
				'The swelling is tiny, but the hole in the tube is even tinier, so it makes a long thread: 2.5 mm for every degree.'
			],
			callout: {
				kind: 'warn',
				text: 'The liquid’s particles don’t get bigger as it warms. The same particles take up more room because they jiggle harder.'
			},
			changes: [
				'− beaker contents and the three options',
				'+ tap water and a full scale',
				'+ slider for the water’s temperature',
				'+ why the thread climbs'
			],
			metrics: climb(30).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'T', label: 'Water temperature (°C)', min: 0, max: 100, step: 10, value: 30 }
				]
			},
			scene: climb(30).scene,
			live: (v) => climb(Number(v.T))
		},
		{
			short: 'Clinical thermometer',
			chapter: 'technique',
			title: 'Reading a doctor’s thermometer',
			body: [
				'A doctor’s thermometer, a <b>clinical thermometer</b>, only covers the temperatures a living body can have: <b>35 °C to 42 °C</b>. With only 7 degrees to fit in, each degree is long, so you can read it to 0.1 °C.',
				'A kink in the tube near the bulb stops the thread sliding back when you take the thermometer out of your mouth, so you can read it calmly. Shake it to send the thread back down.'
			],
			revealBody: [
				'It reads <b>38.4 °C</b>. Normal body temperature is about 37 °C, so this person has a fever.'
			],
			callout: {
				kind: 'warn',
				text: 'Never put a clinical thermometer in hot tea or boiling water. Its scale stops at 42 °C, so the liquid runs out of room and the glass can crack.'
			},
			changes: [
				'− beaker and panel',
				'+ clinical thermometer, 35–42 °C',
				'~ (after you answer) the reading is labelled'
			],
			metrics: { temp: '?', speed: '?', kelvin: '?' },
			interact: {
				kind: 'input',
				prompt: 'What temperature does this thermometer show, in °C?',
				answer: READING,
				tolerance: 0.04,
				hints: [
					{ values: [38], text: 'Count the small marks after the 38. Each one is 0.1 °C.' },
					{
						values: [37.4, 39.4],
						text: 'Find the last big number the thread passes. That is the whole degrees.'
					}
				],
				otherHint:
					'Each small mark is 0.1 °C. Find the last big number before the end of the thread, then count the small marks.'
			},
			scene: { entities: clinical(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: clinical(true) },
							metrics: { temp: degC(READING), speed: ms(READING), kelvin: '?' }
						}
					: {}
		},
		{
			short: 'Kelvin',
			chapter: 'insight',
			title: 'Kelvin: a scale that starts at the very bottom',
			body: [
				'Scientists often use a second scale, the <b>kelvin</b> scale. Its steps are the same size as Celsius degrees, but it starts at the coldest temperature there can be.',
				'That bottom is <b>absolute zero</b>, −273 °C. There, particles jiggle as little as they possibly can, so nothing can ever be colder. To change °C to kelvin, add 273.'
			],
			callout: {
				kind: 'tip',
				text: 'Write kelvins with a K and no degree sign: 310 K, not 310 °K. (More exactly, 0 °C is 273.15 K.)'
			},
			changes: [
				'− clinical thermometer',
				'+ Celsius and kelvin scales side by side',
				'+ the rule: add 273'
			],
			metrics: { temp: '37 °C', speed: ms(37), kelvin: '310 K' },
			scene: { entities: kelvinScales() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Temperature</b> measures how fast a thing’s particles jiggle on average. It doesn’t depend on how much stuff there is.</li><li>The Celsius scale has two fixed points: ice melts at <b>0 °C</b> and water boils at <b>100 °C</b>, with 100 equal steps between.</li><li>A liquid thermometer works because the liquid expands as it warms and climbs a thin tube.</li><li>A clinical thermometer reads 35–42 °C to 0.1 °C. Normal body temperature is about 37 °C.</li><li>Kelvin starts at absolute zero: K = °C + 273.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the liquid in a thermometer grows as it warms. So do steel rails and bridges, and that is why they need gaps.'
			},
			changes: ['− the two scales', '+ thermometer and summary card'],
			metrics: {
				temp: '0 °C, 37 °C, 100 °C',
				speed: `${speed(0)} → ${speed(100)} m/s`,
				kelvin: '273, 310, 373 K'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A room is at 27 °C. What is that in kelvin?',
			answer: 300,
			unit: 'K',
			explain: 'K = °C + 273 = 27 + 273 = 300 K.'
		},
		{
			kind: 'choice',
			question: 'Why is the tube of a liquid thermometer made very thin?',
			choices: [
				{ text: 'To save liquid' },
				{ text: 'So a small expansion makes the liquid climb a long way', correct: true },
				{ text: 'So the liquid can’t expand' },
				{ text: 'To make it cool faster' }
			],
			explain:
				'The extra volume is tiny, but in a thin tube it shows up as a big rise you can read.'
		}
	]
};

export default lesson;
