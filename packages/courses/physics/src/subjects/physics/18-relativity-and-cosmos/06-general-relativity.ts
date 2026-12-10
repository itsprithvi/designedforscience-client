import type { Entity, Tone } from '@dfs/engine';
import { card, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-relativity-and-cosmos/06-general-relativity.md
 * No physics kit yet: clocks are a `circle` with two hand `segment`s, the
 * satellite and space station are a `rect` body with two `rect` panels, the
 * cabin is a `rect` with you drawn as in frames-of-reference (head `counter`,
 * body and limb `segment`s), light paths are open `polygon`s and the globe's
 * meridians are open `polygon`s. Ids stay fixed (cab, p*, apple, tr0…tr4,
 * glob*, earth) so shapes slide between steps.
 *
 * Earth as in gravitational-field-and-potential: R = 6400 km and
 * GM/R = 62.72 MJ/kg. An orbit at radius r gains ΔV/c² = 62.72e6(1 − R/r)/c²
 * from height and loses v²/2c² = 62.72e6(R/r)/(2c²) from speed, per second.
 */

type Entities = Record<string, Entity>;

const C = 3e8;
const DAY = 86400;
const GMR = 62.72e6; // J/kg, GM/R at the ground
const RE = 6400; // km

/** Thousands with a space from 10 000 up: 20200 → "20 200", 3200 → "3200". */
const km = (v: number) =>
	v >= 10000 ? Math.round(v).toLocaleString('en-US').replace(/,/g, ' ') : String(Math.round(v));
/** Signed, one decimal, true minus: 38.48 → "+38.5", −24.79 → "−24.8", 0 → "0.0". */
const signed = (v: number) => {
	const s = Math.abs(v).toFixed(1);
	if (s === '0.0') return '0.0';
	return `${v > 0 ? '+' : '−'}${s}`;
};

/** Gravity gain, speed loss and net, in μs per day, for an orbit h km up. */
function orbitClock(h: number) {
	const f = RE / (RE + h);
	const gain = ((GMR * (1 - f)) / C ** 2) * DAY * 1e6;
	const loss = ((GMR * f) / (2 * C ** 2)) * DAY * 1e6;
	return { gain, loss, net: gain - loss };
}

// ── Small pieces ────────────────────────────────────────────────────────────
function clock(id: string, x: number, y: number, tone: Tone = 'ink', r = 16): Entities {
	return {
		[id]: circle(x, y, r, { tone }),
		[`${id}H`]: segment(x, y, x, y - r * 0.7, { width: 2.5, tone }),
		[`${id}M`]: segment(x, y, x + r * 0.55, y + r * 0.25, { width: 2, tone })
	};
}

function satellite(id: string, x: number, y: number, s = 1): Entities {
	return {
		[id]: rect(x - 12 * s, y - 8 * s, 24 * s, 16 * s, { tone: 'ink', fill: 0.3, width: 2 }),
		[`${id}P1`]: rect(x - 40 * s, y - 4 * s, 24 * s, 8 * s, {
			tone: 'blue',
			fill: 0.4,
			width: 1.5
		}),
		[`${id}P2`]: rect(x + 16 * s, y - 4 * s, 24 * s, 8 * s, { tone: 'blue', fill: 0.4, width: 1.5 })
	};
}

// ── Step 1: the GPS puzzle ──────────────────────────────────────────────────
function gpsScene(): Entities {
	return {
		earth: circle(170, 345, 80, { tone: 'blue', filled: true }),
		earthL: text(170, 365, 'Earth', { size: 18 }),
		...clock('gclk', 170, 240),
		gclkL: text(196, 240, 'ground clock', { size: 15, anchor: 'start' }),
		...satellite('sat', 170, 80),
		...clock('sclk', 240, 80, 'accent'),
		sclkL: text(266, 80, 'satellite clock', { size: 15, anchor: 'start', tone: 'accent' }),
		up: segment(170, 100, 170, 218, { width: 2, dashed: true, tone: 'muted' }),
		upL: text(184, 160, '20 200 km', { size: 15, anchor: 'start', tone: 'muted' }),
		q1: text(600, 120, 'Moving at 3.87 km/s, it should', { size: 17 }),
		q2: text(600, 148, 'lose 7.2 μs a day.', { size: 17 }),
		q3: text(600, 200, 'Measured: it gains 38.5 μs a day.', { size: 17, tone: 'result' }),
		q: text(600, 290, 'why?', { size: 40, tone: 'unknown' })
	};
}

// ── Steps 2–4: the cabin ────────────────────────────────────────────────────
type Outside = 'hidden' | 'earth' | 'rocket' | 'falling';
const FLOOR = 330;
const APPLE_X = 236;
const APPLE_Y = 252;
const FALL = FLOOR - 11 - APPLE_Y; // the apple's drop to the floor

/** You standing (dy = 0) or floating (dy < 0) in the cabin. */
function person(dy: number): Entities {
	const bx = 160;
	return {
		pHead: counter(bx, 213 + dy, { r: 13, tone: 'ink' }),
		pBody: segment(bx, 228 + dy, bx, 290 + dy, { width: 3 }),
		pLeg1: segment(bx, 290 + dy, bx - 12, FLOOR + dy, { width: 3 }),
		pLeg2: segment(bx, 290 + dy, bx + 12, FLOOR + dy, { width: 3 }),
		pArm: segment(bx, 248 + dy, 222, 254 + dy, { width: 3 })
	};
}

/** The apple and its strobe trail: fallen = it reached the floor. */
function apple(fallen: boolean, dy: number): Entities {
	const out: Entities = {};
	for (let k = 0; k < 5; k++) {
		const f = (k / 5) ** 2;
		out[`tr${k}`] = counter(APPLE_X, APPLE_Y + dy + f * FALL, {
			r: 6,
			tone: 'error',
			alpha: fallen ? 0.4 : 0
		});
	}
	out.apple = counter(APPLE_X, APPLE_Y + dy + (fallen ? FALL : 0), {
		r: 11,
		style: 'apple',
		tone: 'error'
	});
	return out;
}

const flame = (): Entities => ({
	flame: polygon([150, 333, 270, 333, 236, 378, 210, 410, 184, 378], {
		tone: 'accent',
		fill: 0.5,
		width: 2
	})
});

function outside(o: Outside): Entities {
	if (o === 'hidden')
		return {
			hide: rect(60, 345, 300, 50, { tone: 'muted', fill: 0.3, width: 0 }),
			hideQ: text(210, 370, '?', { size: 28, tone: 'unknown' }),
			noWin: text(210, 75, 'no windows: you can’t see out', { size: 15, tone: 'muted' })
		};
	if (o === 'earth')
		return {
			ground: rect(40, 340, 340, 50, { tone: 'given', fill: 0.35, width: 0 }),
			groundL: text(210, 365, 'Earth', { size: 18 })
		};
	if (o === 'rocket')
		return {
			...flame(),
			acc: segment(370, 320, 370, 200, { width: 3, arrow: 'end', tone: 'accent' }),
			accL: text(370, 182, '9.8 m/s²', { size: 14, tone: 'accent' }),
			st0: counter(50, 60, { r: 2.5, tone: 'muted' }),
			st1: counter(365, 70, { r: 2.5, tone: 'muted' }),
			st2: counter(40, 250, { r: 2.5, tone: 'muted' }),
			st3: counter(385, 400, { r: 2.5, tone: 'muted' }),
			st4: counter(60, 410, { r: 2.5, tone: 'muted' })
		};
	return {
		acc: segment(370, 200, 370, 320, { width: 3, arrow: 'end', tone: 'error' }),
		accL: text(370, 182, '9.8 m/s²', { size: 14, tone: 'error' }),
		ground: segment(40, 420, 380, 420, { width: 4, tone: 'given' }),
		groundL: text(210, 400, 'the ground, far below', { size: 14, tone: 'muted' })
	};
}

function cabin(o: Outside, fallen: boolean): Entities {
	const dy = o === 'falling' ? -15 : 0;
	return {
		cab: rect(90, 100, 240, FLOOR - 100, { tone: 'ink', fill: 0.04, width: 3 }),
		...person(dy),
		...apple(fallen && o !== 'falling', dy),
		...outside(o)
	};
}

// Step 2 cards.
const PLACES = ['on the ground on Earth', 'in a rocket in deep space', 'you can’t tell'];
function placeCards(revealed: boolean): Entities {
	const out: Entities = {};
	PLACES.forEach((l, i) => {
		out[`c${i}`] = card(620, 150 + i * 72, l, {
			w: 300,
			h: 56,
			size: 16,
			tone: 'unknown',
			back: l,
			backTone: i === 2 ? 'result' : 'muted',
			flip: revealed ? 1 : 0
		});
	});
	return out;
}

function liftOrRocket(revealed: boolean) {
	return {
		scene: { entities: { ...cabin('hidden', revealed), ...placeCards(revealed) } },
		metrics: { where: revealed ? 'can’t tell' : '?', feel: '9.8 m/s² down', clock: '?' }
	};
}

// Step 3: three cabins.
type Case = 'earth' | 'rocket' | 'falling';
const CASES: Record<
	Case,
	{
		head: string;
		apple: string;
		scale: string;
		cap1: string;
		cap2: string;
		where: string;
		feel: string;
	}
> = {
	earth: {
		head: 'On the Earth',
		apple: 'apple: falls to the floor',
		scale: 'scale reads: your weight',
		cap1: 'The floor pushes you up.',
		cap2: 'You feel 9.8 m/s².',
		where: 'on the Earth',
		feel: '9.8 m/s² down'
	},
	rocket: {
		head: 'Rocket, speeding up',
		apple: 'apple: falls to the floor',
		scale: 'scale reads: your weight',
		cap1: 'Exactly the same inside.',
		cap2: 'You feel 9.8 m/s².',
		where: 'rocket',
		feel: '9.8 m/s² down'
	},
	falling: {
		head: 'Falling freely',
		apple: 'apple: floats by your hand',
		scale: 'scale reads: zero',
		cap1: 'You and the apple fall together.',
		cap2: 'You float.',
		where: 'falling freely',
		feel: 'nothing: you float'
	}
};

function threeCabins(c: Case) {
	const d = CASES[c];
	return {
		scene: {
			entities: {
				...cabin(c, true),
				head: text(612, 70, d.head, { size: 20 }),
				inside: panel(450, 110, 325, [d.apple, d.scale], { title: 'Inside the cabin', size: 16 }),
				cap1: text(612, 300, d.cap1, { size: 17 }),
				cap2: text(612, 328, d.cap2, { size: 16, tone: 'muted' })
			}
		},
		metrics: { where: d.where, feel: d.feel, clock: '?' }
	};
}

// Step 4: light bends.
function lightBends(): Entities {
	const beam: number[] = [];
	for (let i = 0; i <= 12; i++) {
		const x = 90 + 20 * i;
		beam.push(x, 170 + 80 * ((x - 90) / 240) ** 2);
	}
	return {
		cab: rect(90, 100, 240, FLOOR - 100, { tone: 'ink', fill: 0.04, width: 3 }),
		...flame(),
		acc: segment(370, 320, 370, 200, { width: 3, arrow: 'end', tone: 'accent' }),
		accL: text(370, 182, '9.8 m/s²', { size: 14, tone: 'accent' }),
		cabT: text(210, 70, 'Light in the speeding-up rocket', { size: 16 }),
		straight: segment(90, 170, 330, 170, { width: 2, dashed: true, tone: 'muted' }),
		beam: polygon(beam, { open: true, tone: 'given', width: 3.5 }),
		big1: text(210, 285, 'drawn much bigger:', { size: 14, tone: 'muted' }),
		big2: text(210, 308, 'real drop $4.9 \\times 10^{-16}$ m', { size: 14, tone: 'muted' }),
		sunT: text(600, 40, 'Starlight passing the Sun', { size: 16 }),
		sun: circle(600, 260, 34, { tone: 'given', filled: true }),
		sunL: text(600, 316, 'Sun', { size: 15 }),
		light: polygon([745, 190, 615, 214, 600, 219, 585, 226, 440, 300], {
			open: true,
			tone: 'given',
			width: 3
		}),
		seen: segment(440, 300, 745, 144, { width: 2, dashed: true, tone: 'muted' }),
		star: counter(745, 190, { r: 6, tone: 'given' }),
		starL: text(745, 214, 'real star', { size: 14 }),
		ghost: counter(745, 144, { r: 6, tone: 'given', alpha: 0.4 }),
		ghostL: text(745, 121, 'seen here', { size: 14, tone: 'muted' }),
		earthDot: counter(440, 300, { r: 9, tone: 'blue' }),
		earthDotL: text(440, 326, 'Earth', { size: 15 }),
		bend: text(600, 380, 'bend drawn much bigger', { size: 14, tone: 'muted' })
	};
}

// ── Steps 5 and 9: the globe and two walkers ────────────────────────────────
function globe(cx: number, cy: number, r: number): Entities {
	const s20 = Math.sin((20 * Math.PI) / 180);
	const at = (side: number, lat: number) => {
		const a = (lat * Math.PI) / 180;
		return [cx + side * r * s20 * Math.cos(a), cy - r * Math.sin(a)] as const;
	};
	const line = (side: number, to: number) => {
		const pts: number[] = [];
		for (let lat = 0; lat <= to; lat += 10) pts.push(...at(side, lat));
		return pts;
	};
	const [ax, ay] = at(-1, 60);
	const [bx] = at(1, 60);
	const [sx0] = at(-1, 0);
	const [sx1] = at(1, 0);
	return {
		glob: circle(cx, cy, r, { tone: 'blue', filled: true }),
		globEq: segment(cx - r, cy, cx + r, cy, { width: 2, tone: 'blue' }),
		globM1: polygon(line(-1, 90), { open: true, tone: 'blue', width: 1.5 }),
		globM2: polygon(line(1, 90), { open: true, tone: 'blue', width: 1.5 }),
		globW1: polygon(line(-1, 60), { open: true, tone: 'accent', width: 3.5 }),
		globW2: polygon(line(1, 60), { open: true, tone: 'accent', width: 3.5 }),
		globS1: counter(sx0, cy, { r: 7, tone: 'accent', alpha: 0.4 }),
		globS2: counter(sx1, cy, { r: 7, tone: 'accent', alpha: 0.4 }),
		globA: counter(ax, ay, { r: 7, tone: 'accent' }),
		globB: counter(bx, ay, { r: 7, tone: 'accent' }),
		globL1: text(cx, cy + 22, '1000 km', { size: 15 }),
		globL2: text(cx, ay + 22, '500 km', { size: 15, tone: 'accent' }),
		globN: text(cx, cy - r - 17, 'North Pole', { size: 14, tone: 'muted' })
	};
}

// ── Step 6: the tall rocket ─────────────────────────────────────────────────
function tallRocket(): Entities {
	const flashes = [280, 250, 215, 175, 130];
	const out: Entities = {
		cab: rect(90, 60, 120, 300, { tone: 'ink', fill: 0.04, width: 3 }),
		flame: polygon([115, 362, 185, 362, 166, 392, 150, 418, 134, 392], {
			tone: 'accent',
			fill: 0.5,
			width: 2
		}),
		acc: segment(250, 330, 250, 200, { width: 3, arrow: 'end', tone: 'accent' }),
		accL: text(250, 162, 'speeding', { size: 14, tone: 'accent' }),
		accL2: text(250, 182, 'up at g', { size: 14, tone: 'accent' }),
		hDim: segment(60, 335, 60, 85, { width: 2, arrow: 'both', tone: 'muted' }),
		hL: text(40, 210, '$h$', { size: 18, tone: 'muted' }),
		...clock('floorClk', 150, 335),
		floorL: text(150, 307, 'floor clock', { size: 14 }),
		...clock('ceilClk', 150, 85, 'accent'),
		ceilL: text(150, 113, 'ceiling clock', { size: 14, tone: 'accent' }),
		work: panel(
			300,
			40,
			475,
			[
				'a flash takes $t = h/c$ to climb $h$',
				'meanwhile the ceiling speeds up by $v = gt = gh/c$',
				'so flashes arrive spread out by $v/c = gh/c^2$',
				'units: $\\text{m/s}^2 \\times \\text{m} \\div (\\text{m/s})^2$: none',
				'Everest, 8849 m: $9.8 \\times 8849 \\div (3.00 \\times 10^8)^2$',
				'$= 9.6 \\times 10^{-13}$; $\\times 86\\,400$ s $= 83$ ns a day'
			],
			{ title: 'Why the floor clock runs slow', size: 16, highlight: 5 }
		)
	};
	flashes.forEach((y, i) => {
		out[`fl${i}`] = segment(135, y, 165, y, { width: 3, tone: 'given' });
	});
	return out;
}

// ── Step 7: the space station ───────────────────────────────────────────────
function station(revealed: boolean) {
	const iss = orbitClock(400);
	return {
		scene: {
			entities: {
				earth: circle(190, 240, 110, { tone: 'blue', filled: true }),
				earthL: text(190, 250, 'Earth', { size: 18 }),
				orbit: circle(190, 240, 117, { tone: 'muted', dashed: true }),
				...satellite('sat', 190, 123, 0.8),
				satL: text(190, 92, 'space station, 400 km up', { size: 15 }),
				upA: segment(450, 200, 450, 120, { width: 4, arrow: 'end', tone: 'result' }),
				upT: text(470, 140, 'higher up: ticks faster', {
					size: 16,
					anchor: 'start',
					tone: 'result'
				}),
				upV: text(470, 168, revealed ? `${signed(iss.gain)} μs a day` : '? μs a day', {
					size: 16,
					anchor: 'start'
				}),
				dnA: segment(450, 250, 450, 330, { width: 4, arrow: 'end', tone: 'error' }),
				dnT: text(470, 290, 'moving at 7.7 km/s: ticks slower', {
					size: 16,
					anchor: 'start',
					tone: 'error'
				}),
				dnV: text(470, 318, revealed ? `${signed(-iss.loss)} μs a day` : '? μs a day', {
					size: 16,
					anchor: 'start'
				}),
				ans: revealed
					? text(610, 395, `net: ${signed(iss.net)} μs a day`, { size: 24, tone: 'result' })
					: text(610, 395, 'which wins?', { size: 30, tone: 'unknown' })
			}
		},
		metrics: {
			where: 'space station, 400 km',
			feel: 'nothing: falling',
			clock: revealed ? `${signed(iss.net)} μs` : '?'
		}
	};
}

// ── Step 8: orbit height slider ─────────────────────────────────────────────
const HEIGHTS = [400, 2000, 3200, 5000, 10000, 20200, 35900];
const NAMES: Record<number, string> = {
	400: ' (space station)',
	20200: ' (GPS)',
	35900: ' (geostationary)'
};
const BAR = 3; // scene units per μs
const BASE = 240;

function bar(id: string, x: number, v: number, name: string, tone: Tone): Entities {
	const h = Math.max(1, Math.abs(v) * BAR);
	const top = v >= 0 ? BASE - h : BASE;
	return {
		[id]: rect(x, top, 60, h, { tone, fill: 0.5, width: 2 }),
		[`${id}V`]: text(x + 30, v >= 0 ? top - 16 : BASE + h + 16, signed(v), { size: 16, tone }),
		[`${id}N`]: text(x + 30, 415, name, { size: 15, tone })
	};
}

function orbitSlider(h: number) {
	const { gain, loss, net } = orbitClock(h);
	const r = 24 * ((RE + h) / RE);
	return {
		scene: {
			entities: {
				earth: circle(200, 230, 24, { tone: 'blue', filled: true }),
				earthL: text(200, 230, 'Earth', { size: 14 }),
				orbit: circle(200, 230, r, { tone: 'muted', dashed: true }),
				...satellite('sat', 200, 230 - r, 0.5),
				satL: text(200, 415, `orbit ${km(h)} km up${NAMES[h] ?? ''}`, { size: 16 }),
				barT: text(605, 45, 'Clock gain per day (μs)', { size: 17 }),
				base: segment(440, BASE, 770, BASE, { width: 2 }),
				...bar('bGain', 465, gain, 'gravity', 'result'),
				...bar('bLoss', 565, -loss, 'speed', 'error'),
				...bar('bNet', 665, net, 'net', 'blue')
			}
		},
		metrics: {
			where: `orbit ${km(h)} km`,
			feel: 'nothing: falling',
			clock: `${signed(net)} μs`
		}
	};
}

const lesson: LessonInput = {
	id: 'general-relativity',
	title: 'Gravity as curved spacetime',
	summary:
		'GPS satellite clocks run fast, though moving clocks should run slow. Einstein’s answer: gravity bends light, slows time and is really the shape of spacetime.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['time-dilation', 'gravitational-field-and-potential'],
	metrics: [
		{ key: 'where', label: 'Where' },
		{ key: 'feel', label: 'You feel' },
		{ key: 'clock', label: 'Clock vs ground' }
	],
	goals: [
		{ text: 'Explain why, in a closed cabin, you can’t tell gravity from speeding up', step: 2 },
		{ text: 'See that falling freely cancels the feel of gravity', step: 3 },
		{ text: 'Explain why gravity must bend light', step: 4 },
		{
			text: 'Describe gravity as curved spacetime, where free things follow the straightest paths',
			step: 5
		},
		{ text: 'Work out how much faster a higher clock runs, $gh/c^2$ or $\\Delta V/c^2$', step: 6 },
		{ text: 'Combine height and speed to find whether an orbiting clock gains or loses', step: 8 }
	],
	steps: [
		{
			short: 'Clocks in orbit',
			chapter: 'problem',
			title: 'Why do GPS clocks run fast?',
			body: [
				'GPS satellites fly 20 200 km up at 3.87 km/s. In the light-clock lesson you saw that <b>moving clocks run slow</b>. At that speed they should lose 7.2 μs (millionths of a second) a day.',
				'Yet compared with clocks on the ground, the satellite clocks <b>gain</b> 38.5 μs a day. Engineers set them to tick slow before launch, or your map would drift 11.5 km a day. <b>What speeds them up?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Light goes 300 m in one microsecond, so every microsecond of clock error puts your map 300 m out.'
			},
			changes: ['+ Earth and a ground clock', '+ a GPS satellite and its clock'],
			metrics: { where: 'GPS orbit', feel: '?', clock: '+38.5 μs' },
			scene: { entities: gpsScene() }
		},
		{
			short: 'Lift or rocket?',
			chapter: 'predict',
			title: 'Where is the cabin?',
			body: [
				'You wake up in a closed cabin with no windows. You let go of an apple. It falls to the floor, speeding up by 9.8 m/s every second, and the floor pushes up on your feet as usual.',
				'Is the cabin standing on the Earth, or is it a rocket far out in space, speeding up by 9.8 m/s every second?'
			],
			revealBody: [
				'<b>You can’t tell.</b> In the rocket, the apple keeps the speed it had when you let go, and the floor speeds up to meet it. To you it looks exactly like falling.',
				'Einstein called this his happiest thought: <b>gravity and speeding up feel exactly the same</b>. It is called the <b>equivalence principle</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Dropping a heavy and a light ball together doesn’t help. On Earth they fall together, and in the rocket the floor reaches both at the same moment.'
			},
			changes: [
				'+ a closed cabin, you and an apple',
				'+ three possible places',
				'~ (after you answer) the apple’s fall'
			],
			metrics: liftOrRocket(false).metrics,
			predict: {
				question: 'The cabin is…',
				choices: [
					{
						text: 'on the Earth: only gravity can make things fall',
						hint: 'In the rocket, the apple floats where you let it go, and the floor rushes up to it. What would you see?'
					},
					{
						text: 'in the rocket',
						hint: 'Nothing in the cabin is different from standing on the Earth. Is there any way to decide?'
					},
					{ text: 'you can’t tell', correct: true },
					{
						text: 'on the Earth, because heavy things would fall faster in the rocket',
						hint: 'In the rocket the floor meets every object at the same moment, whatever its mass, just as on Earth everything falls together.'
					}
				]
			},
			scene: liftOrRocket(false).scene,
			live: ({ revealed }) => liftOrRocket(revealed === true)
		},
		{
			short: 'Three cabins',
			chapter: 'explore',
			title: 'Feeling gravity, and not feeling it',
			body: [
				'Switch between three cabins. On the Earth and in the rocket, everything inside behaves the same. Now cut the cable and let the cabin <b>fall freely</b>.',
				'You, the apple and the cabin all speed up downwards together, so nothing falls towards the floor. <b>Falling freely cancels the feel of gravity.</b> That is why astronauts float in the space station: it and they are falling round the Earth together.'
			],
			callout: {
				kind: 'insight',
				text: 'Gravity at the space station’s height is still 8.7 N/kg, 89% of the pull on the ground. Astronauts float because they fall, not because gravity has gone.'
			},
			changes: ['− cards', '+ switch between three cabins', '~ what is outside the cabin'],
			metrics: threeCabins('earth').metrics,
			interact: {
				kind: 'toggle',
				key: 'cab',
				label: 'Cabin',
				value: 'earth',
				options: [
					{ value: 'earth', label: 'On the Earth' },
					{ value: 'rocket', label: 'Rocket' },
					{ value: 'falling', label: 'Falling' }
				]
			},
			scene: threeCabins('earth').scene,
			live: (v) => {
				const k = String(v.cab);
				return threeCabins(k === 'rocket' || k === 'falling' ? k : 'earth');
			}
		},
		{
			short: 'Light bends',
			chapter: 'insight',
			title: 'Gravity bends light',
			body: [
				'Shine a torch across the speeding-up rocket. While the light crosses, the floor rushes up, so inside the cabin the beam <b>curves down</b>. By the equivalence principle, gravity must do the same: <b>gravity bends light</b>.',
				'On Earth the bend is far too small to see. But starlight passing the Sun bends by 1.75 arcseconds, the width of a 2 cm coin seen from 2.4 km. Astronomers measured it during the total eclipse of 1919, and Einstein became famous overnight.'
			],
			callout: {
				kind: 'insight',
				text: 'The speeding-up cabin alone explains half of the 1.75″. Einstein’s full theory doubles it, because space near the Sun is curved too. The measurement agreed with the full theory.'
			},
			changes: [
				'− the switch',
				'+ a light beam curving in the rocket',
				'+ starlight bending round the Sun'
			],
			metrics: { where: 'past the Sun', feel: '—', clock: '?' },
			scene: { entities: lightBends() }
		},
		{
			short: 'Curved spacetime',
			chapter: 'insight',
			title: 'Straight lines on a curved surface',
			body: [
				'Two friends start 1000 km apart on the equator and walk due north. Neither ever turns. Yet by 60° N they are only 500 km apart, as if a force pulled them together. No force does: the Earth’s <b>surface is curved</b>.',
				'Einstein said gravity works like this. Mass <b>curves spacetime</b>, space and time together. A falling apple or an orbiting Moon feels no force at all: each follows the straightest path it can through curved spacetime.'
			],
			callout: {
				kind: 'warn',
				text: 'A ball rolling into a dip in a rubber sheet is a popular picture, but it uses gravity to explain gravity. For an apple near the Earth, almost all the curving is in time: clocks lower down run slower.'
			},
			changes: ['− cabin and Sun', '+ a globe with two walkers', '+ the straight-path panel'],
			metrics: { where: 'curved spacetime', feel: 'nothing in free fall', clock: '?' },
			scene: {
				entities: {
					...globe(210, 245, 160),
					walk: panel(
						420,
						80,
						355,
						[
							'Both walk due north, never turning',
							'on the equator: 1000 km apart',
							'at 60° N: 500 km apart',
							'No force pulls them together:',
							'the surface is curved'
						],
						{ title: 'Two walkers', size: 16, highlight: 4 }
					),
					m1: text(597, 330, 'Mass curves spacetime.', { size: 20, tone: 'result' }),
					m2: text(597, 362, 'Free things take the straightest path.', { size: 17, tone: 'result' })
				}
			}
		},
		{
			short: 'Higher clocks run fast',
			chapter: 'derive',
			title: 'Gravity slows time',
			body: [
				'The floor clock sends a flash up at every tick. Each flash takes a time $h/c$ to climb the cabin. Meanwhile the ceiling speeds up and moves away, so each flash has a little farther to chase it. The flashes arrive <b>spread out</b> by the fraction $gh/c^2$: the floor clock looks slow.',
				'By the equivalence principle, the same must happen in a tall building on Earth. <b>A higher clock runs fast</b> by $gh/c^2$. A clock on Everest gains 83 ns (billionths of a second) a day on one at sea level.'
			],
			callout: {
				kind: 'concept',
				text: '$gh$ is the change in gravitational potential, $\\Delta V$, for a small height. For a big climb, like an orbit, use $\\Delta V/c^2$ with $V = -GM/r$.'
			},
			changes: [
				'− globe',
				'+ a tall rocket with clocks at the floor and ceiling',
				'+ working: gh/c², Everest'
			],
			metrics: { where: 'top of Everest', feel: '9.8 m/s²', clock: '+83 ns' },
			scene: { entities: tallRocket() }
		},
		{
			short: 'The space station',
			chapter: 'predict',
			title: 'Does a space station clock run fast or slow?',
			body: [
				'The space station orbits 400 km up at 7.7 km/s. Being higher speeds its clocks up. Moving fast slows them down. Overall, does a station clock run fast or slow compared with yours?'
			],
			revealBody: [
				'<b>Slow</b>, by about 25 μs a day. 400 km is a small climb, worth only $+3.5$ μs a day. But 7.7 km/s is fast, and costs $-28.3$ μs a day. For GPS, 20 200 km up and slower, it is the other way round: $+45.7 - 7.2 = +38.5$ μs.'
			],
			changes: [
				'− rocket',
				'+ the space station in orbit',
				'+ the two effects',
				'~ (after you answer) their sizes'
			],
			metrics: station(false).metrics,
			predict: {
				question: 'Compared with a clock on the ground, a station clock…',
				choices: [
					{
						text: 'runs fast: it is higher up, where gravity is weaker',
						hint: 'Height does speed it up, but 400 km is a small climb. The station also moves at 7.7 km/s.'
					},
					{ text: 'runs slow: its speed matters more than its height', correct: true },
					{
						text: 'keeps exactly the same time: the two effects cancel',
						hint: 'They would cancel only by luck. Compare a small climb with a very high speed.'
					},
					{
						text: 'runs slow, because there is no gravity up there',
						hint: 'Gravity at 400 km is still 8.7 N/kg. Being higher always speeds a clock up; it is the speed that slows it.'
					}
				]
			},
			scene: station(false).scene,
			live: ({ revealed }) => station(revealed === true)
		},
		{
			short: 'Height against speed',
			chapter: 'explore',
			title: 'Which orbits gain, which lose?',
			body: [
				'Drag the slider to raise the orbit. Higher up, the gravity gain grows. The orbit’s speed falls, so the speed loss shrinks.',
				'Below 3200 km the speed wins and orbiting clocks run slow. Above it, height wins and they run fast. At <b>3200 km</b> the two cancel exactly. GPS, at 20 200 km, gains $+38.5$ μs a day.'
			],
			callout: {
				kind: 'tip',
				text: 'The gravity gain uses the potential: $\\Delta V = 62.7\\ \\text{MJ/kg} \\times (1 - R/r)$, from the gravitational potential lesson. Divide by $c^2$ and multiply by 86 400 s.'
			},
			changes: [
				'− the station',
				'+ an orbit of any height',
				'+ gain, loss and net bars',
				'+ height slider'
			],
			metrics: orbitSlider(20200).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'h',
						label: 'Orbit height (km)',
						min: 400,
						max: 35900,
						step: 100,
						value: 20200,
						snaps: HEIGHTS
					}
				]
			},
			scene: orbitSlider(20200).scene,
			live: (v) => orbitSlider(Math.max(400, Math.min(35900, Number(v.h))))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a closed cabin, gravity and speeding up feel exactly the same: the <b>equivalence principle</b>.</li><li>Falling freely cancels the feel of gravity, so astronauts float.</li><li>Gravity <b>bends light</b>: starlight grazing the Sun bends by 1.75″.</li><li>Mass <b>curves spacetime</b>; free things follow the straightest paths through it.</li><li>Higher clocks run fast by $\\Delta V/c^2$ ($gh/c^2$ near the ground). For orbits, add the slowing from speed.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: stars, the huge balls of gas whose gravity squeezes their cores hot enough to fuse hydrogen.'
			},
			changes: ['− the orbit and bars', '+ the globe', '+ recap card'],
			metrics: { where: 'anywhere', feel: 'nothing in free fall', clock: 'fast higher up' },
			scene: {
				entities: {
					...globe(190, 240, 130),
					rules: panel(
						360,
						60,
						415,
						[
							'Gravity and speeding up feel the same',
							'Free fall cancels the feel of gravity',
							'Gravity bends light: 1.75″ at the Sun',
							'Mass curves spacetime',
							'Higher clocks run fast: $\\Delta V/c^2$ or $gh/c^2$'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You wake in a closed cabin and feel pressed to the floor exactly as on Earth. You could be…',
			choices: [
				{ text: 'only resting on Earth' },
				{ text: 'only in a rocket speeding up at 9.8 m/s² in space' },
				{ text: 'either: no experiment inside can tell', correct: true },
				{ text: 'falling freely towards Earth' }
			],
			explain:
				'The equivalence principle: gravity and speeding up feel exactly the same in a closed cabin.'
		},
		{
			kind: 'number',
			question:
				'A clock sits on a hill 1000 m higher than yours ($g = 9.8$ m/s², $c = 3.0 \\times 10^8$ m/s). How many nanoseconds a day does it gain, to 1 decimal place? (1 day = 86,400 s)',
			answer: 9.4,
			tolerance: 0.05,
			unit: 'ns',
			explain:
				'$gh/c^2 = 9.8 \\times 1000/(9.0 \\times 10^{16}) = 1.09 \\times 10^{-13}$, and $\\times 86{,}400$ s $= 9.4 \\times 10^{-9}$ s.'
		},
		{
			kind: 'choice',
			question: 'Starlight passing close to the Sun on its way to us…',
			choices: [
				{ text: 'goes perfectly straight' },
				{ text: 'bends a little towards the Sun', correct: true },
				{ text: 'bends away from the Sun' },
				{ text: 'stops' }
			],
			explain:
				'Mass curves spacetime and light follows it: grazing the Sun, starlight bends by 1.75″.'
		}
	]
};

export default lesson;
