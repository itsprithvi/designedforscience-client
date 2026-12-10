import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, grid, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-relativity-and-cosmos/07-stars.md
 * No physics kit yet: stars are `counter`s coloured by temperature, the
 * inverse-square fan is two `segment`s with `grid`s of 1, 4, 9 and 16 cells,
 * and the HR diagram is built by hand from `segment`s and `text` ticks
 * (log-log, temperature running backwards) with the main sequence as a faint
 * thick open `polygon`. Ids stay fixed (sun, hr*, st*, you) so shapes slide.
 *
 * Values as in thermal-radiation: Wien 2.9e-3 m K, σ = 5.67e-8, Sun 5800 K,
 * Betelgeuse 3500 K, Rigel 12 000 K. Sun: 1360 W/m² at 1.5e11 m → 3.8e26 W.
 * In Suns, L = R²(T/5800)⁴.
 */

type Entities = Record<string, Entity>;

const SUN_T = 5800;
const B_EARTH = 1360; // W/m² at Earth

/** Tone of a star's glow by its surface temperature. */
function starTone(T: number): Tone {
	if (T >= 9000) return 'blue';
	if (T >= 5000) return 'given';
	if (T >= 4000) return 'accent';
	return 'error';
}

const SUPS: Record<string, string> = {
	'-': '⁻',
	'0': '⁰',
	'1': '¹',
	'2': '²',
	'3': '³',
	'4': '⁴',
	'5': '⁵',
	'6': '⁶',
	'7': '⁷',
	'8': '⁸',
	'9': '⁹'
};
const sup = (n: number) =>
	String(n)
		.split('')
		.map((ch) => SUPS[ch] ?? ch)
		.join('');

/** Thousands with a space from 10 000 up: 30000 → "30 000", 5800 → "5800". */
const num = (v: number) =>
	v >= 10000 ? Math.round(v).toLocaleString('en-US').replace(/,/g, ' ') : String(v);

/** A luminosity in Suns, plain text: 133 000, 1, 0.072, 7.2 × 10⁻⁶. */
function suns(L: number): string {
	if (L >= 1e6 || L < 1e-3) {
		const e = Math.floor(Math.log10(L));
		return `${(L / 10 ** e).toFixed(1)} × 10${sup(e)}`;
	}
	const v = Number(L.toPrecision(L >= 1000 ? 3 : 2));
	return num(v);
}

// ── Step 1: Orion ───────────────────────────────────────────────────────────
function orion(): Entities {
	return {
		sky: rect(40, 50, 440, 360, { tone: 'muted', fill: 0.15, width: 0 }),
		betel: counter(160, 115, { r: 11, tone: 'error' }),
		betelL: text(160, 142, 'Betelgeuse', { size: 15, tone: 'error' }),
		bella: counter(330, 130, { r: 6, tone: 'blue' }),
		belt0: counter(215, 232, { r: 6, tone: 'blue' }),
		belt1: counter(250, 224, { r: 6, tone: 'blue' }),
		belt2: counter(285, 216, { r: 6, tone: 'blue' }),
		saiph: counter(175, 330, { r: 6, tone: 'blue' }),
		rigel: counter(335, 325, { r: 10, tone: 'blue' }),
		rigelL: text(335, 350, 'Rigel', { size: 15, tone: 'blue' }),
		sirius: counter(90, 372, { r: 13, tone: 'blue' }),
		siriusL: text(112, 372, 'Sirius', { size: 15, anchor: 'start', tone: 'blue' }),
		q0: text(638, 110, 'Every star is a dot of light.', { size: 17 }),
		q1: text(638, 170, 'How powerful?', { size: 20, tone: 'unknown' }),
		q2: text(638, 215, 'How hot?', { size: 20, tone: 'unknown' }),
		q3: text(638, 260, 'How big?', { size: 20, tone: 'unknown' }),
		q4: text(638, 305, 'What makes it shine?', { size: 20, tone: 'unknown' })
	};
}

// ── Step 2: two stars ───────────────────────────────────────────────────────
function twoStars(revealed: boolean) {
	const each = '$3.4 \\times 10^{-9}$ W/m²';
	const out: Entities = {
		youA: counter(70, 150, { r: 8, tone: 'blue' }),
		youAL: text(70, 176, 'you', { size: 15, tone: 'blue' }),
		lineA: segment(82, 150, 644, 150, { width: 2, dashed: true, tone: 'muted' }),
		lineAL: text(370, 128, '20 light-years', { size: 15, tone: 'muted' }),
		starA: counter(670, 150, { r: 22, tone: 'given' }),
		starAL: text(670, 195, 'A: 4 × the Sun’s power', { size: 16 }),
		youB: counter(70, 310, { r: 8, tone: 'blue' }),
		youBL: text(70, 336, 'you', { size: 15, tone: 'blue' }),
		lineB: segment(82, 310, 355, 310, { width: 2, dashed: true, tone: 'muted' }),
		lineBL: text(220, 288, '10 light-years', { size: 15, tone: 'muted' }),
		starB: counter(370, 310, { r: 11, tone: 'given' }),
		starBL: text(370, 343, 'B: the Sun’s power', { size: 16 }),
		ask: revealed
			? text(400, 410, 'They look exactly as bright.', { size: 22, tone: 'result' })
			: text(400, 410, 'Which looks brighter?', { size: 24, tone: 'unknown' })
	};
	if (revealed) {
		out.bA = text(670, 222, each, { size: 15, tone: 'result' });
		out.bB = text(370, 370, each, { size: 15, tone: 'result' });
	}
	return {
		scene: { entities: out },
		metrics: {
			bright: revealed ? '3.4 × 10⁻⁹ W/m² each' : '?',
			lum: '4 Suns and 1 Sun',
			temp: '?',
			size: '?'
		}
	};
}

// ── Step 3: inverse square ──────────────────────────────────────────────────
const FAN_X = 70;
const FAN_Y = 200;
const CELL = 22;

function spread(d: number) {
	const out: Entities = {
		sun: counter(FAN_X, FAN_Y, { r: 14, tone: 'given' }),
		sunL: text(FAN_X, FAN_Y + 30, 'Sun', { size: 15 }),
		fan1: segment(FAN_X, FAN_Y, 670, FAN_Y - 2 * CELL, { width: 1.5, tone: 'given', alpha: 0.6 }),
		fan2: segment(FAN_X, FAN_Y, 670, FAN_Y + 2 * CELL, { width: 1.5, tone: 'given', alpha: 0.6 })
	};
	for (let k = 1; k <= 4; k++) {
		const cx = FAN_X + 150 * k;
		const half = (CELL * k) / 2;
		const on = k === d;
		out[`g${k}`] = grid(cx - half, FAN_Y - half, k, k, {
			cell: CELL,
			shaded: on ? k * k : 0,
			tone: 'accent',
			alpha: on ? 1 : 0.45
		});
		out[`gd${k}`] = text(cx, FAN_Y - half - 16, `$d$ = ${k}`, {
			size: 15,
			tone: on ? 'accent' : 'muted'
		});
		out[`gn${k}`] = text(cx, FAN_Y + half + 16, `${k * k} square${k > 1 ? 's' : ''}`, {
			size: 15,
			tone: on ? 'accent' : 'muted'
		});
	}
	const b = Math.round(B_EARTH / (d * d));
	out.law = panel(
		60,
		290,
		680,
		[
			`the same light covers $d^2$ squares: here ${d * d}`,
			'brightness $b = L / 4\\pi d^2$',
			`at ${d} × Earth’s distance: ${b} W/m²`
		],
		{ size: 17, highlight: 2 }
	);
	return {
		scene: { entities: out },
		metrics: { bright: `${b} W/m²`, lum: '?', temp: '?', size: '?' }
	};
}

// ── Step 4: the Sun's power ─────────────────────────────────────────────────
function sunPower(): Entities {
	return {
		sphere: circle(200, 230, 150, { tone: 'muted', dashed: true }),
		sun: counter(200, 230, { r: 16, tone: 'given' }),
		sunL: text(200, 262, 'Sun', { size: 15 }),
		dist: segment(218, 230, 341, 230, { width: 2, tone: 'muted' }),
		distL: text(275, 212, '$1.5 \\times 10^{11}$ m', { size: 14 }),
		earth: counter(350, 230, { r: 7, tone: 'blue' }),
		earthL: text(350, 254, 'Earth', { size: 15, tone: 'blue' }),
		arr1: text(200, 310, '1360 W/m²', { size: 15, tone: 'accent' }),
		arr2: text(200, 332, 'arrives at Earth', { size: 15, tone: 'accent' }),
		work: panel(
			400,
			90,
			375,
			[
				'at Earth: $b = 1360$ W/m²',
				'$d = 1.5 \\times 10^{11}$ m',
				'sphere: $4\\pi d^2 = 2.83 \\times 10^{23}$ m²',
				'$L = 4\\pi d^2 \\times b$',
				'$L = 3.8 \\times 10^{26}$ W'
			],
			{ title: 'The Sun’s power', size: 17, highlight: 4 }
		)
	};
}

// ── Step 5: Betelgeuse to scale ─────────────────────────────────────────────
function betelgeuse(): Entities {
	const cx = 210;
	const cy = 225;
	const AU = 45;
	return {
		betelDisc: circle(cx, cy, 3.97 * AU, { tone: 'error', filled: true }),
		mars: circle(cx, cy, 1.52 * AU, { tone: 'ink', dashed: true }),
		earthO: circle(cx, cy, AU, { tone: 'ink', dashed: true }),
		sun: counter(cx, cy, { r: 3, tone: 'given' }),
		betelDiscL: text(cx, 75, 'Betelgeuse’s surface', { size: 14, tone: 'error' }),
		earthOL: text(cx, cy + AU + 12, 'Earth', { size: 14 }),
		marsL: text(cx, cy + 1.52 * AU + 13, 'Mars', { size: 14 }),
		orbL: text(cx, 420, 'dashed: the orbits of Earth and Mars', { size: 14, tone: 'muted' }),
		work: panel(
			420,
			50,
			355,
			[
				'Wien: peak 829 nm, so $T = 3500$ K',
				'$L = 10^5 \\times$ Sun $= 3.8 \\times 10^{31}$ W',
				'$L = 4\\pi R^2 \\times \\sigma T^4$',
				'$R = \\sqrt{L / 4\\pi\\sigma T^4}$',
				'$R = 6.0 \\times 10^{11}$ m',
				'about 870 times the Sun’s radius'
			],
			{ title: 'Betelgeuse', size: 16, highlight: 4 }
		),
		big: text(597, 350, 'Cooler than the Sun, yet far bigger.', { size: 17, tone: 'result' })
	};
}

// ── Steps 6, 7 and 10: the HR diagram ───────────────────────────────────────
const HX = 100;
const HB = 380; // bottom of the diagram
const tx = (T: number) => HX + 85 * Math.log2(40000 / T);
const ty = (L: number) => HB - 22 * (Math.log10(L) + 6);
const clampY = (y: number) => Math.max(50, Math.min(HB, y));

function hrAxes(): Entities {
	const out: Entities = {
		hrAxY: segment(HX, HB, HX, 40, { width: 2, arrow: 'end' }),
		hrAxX: segment(HX, HB, 452, HB, { width: 2 }),
		hrTitleY: text(HX, 28, 'luminosity (× Sun)', { size: 15, anchor: 'start' }),
		hrTitleX: text(270, 422, '← hotter · temperature (K) · cooler →', { size: 14 })
	};
	[40000, 20000, 10000, 5000, 2500].forEach((T, i) => {
		const x = tx(T);
		out[`hrTx${i}`] = segment(x, HB, x, HB + 5, { width: 1.5 });
		out[`hrTxL${i}`] = text(x, 398, T >= 10000 ? `${T / 1000} 000` : String(T), { size: 14 });
	});
	[-6, -3, 0, 3, 6, 9].forEach((e, i) => {
		const y = ty(10 ** e);
		out[`hrTy${i}`] = segment(HX - 5, y, HX, y, { width: 1.5 });
		out[`hrTyL${i}`] = text(HX - 9, y, e === 0 ? '1' : `$10^{${e}}$`, { size: 14, anchor: 'end' });
	});
	const ms: [number, number][] = [
		[30000, 3e4],
		[15000, 800],
		[9900, 40],
		[7300, 6],
		[5800, 1],
		[4400, 0.15],
		[3800, 0.06],
		[3100, 0.005],
		[2700, 0.0005]
	];
	out.hrMS = polygon(
		ms.flatMap(([T, L]) => [tx(T), ty(L)]),
		{ open: true, tone: 'teal', width: 16, alpha: 0.3 }
	);
	return out;
}

interface HrStar {
	id: string;
	name: string;
	T: number;
	L: number;
	dx: number;
	dy: number;
	anchor: 'start' | 'middle' | 'end';
}
const HR_STARS: HrStar[] = [
	{ id: 'stSun', name: 'Sun', T: 5800, L: 1, dx: 10, dy: 0, anchor: 'start' },
	{ id: 'stSirA', name: 'Sirius A', T: 9900, L: 25, dx: -10, dy: 0, anchor: 'end' },
	{ id: 'stProx', name: 'Proxima Centauri', T: 3000, L: 0.0017, dx: -13, dy: 0, anchor: 'end' },
	{ id: 'stRigel', name: 'Rigel', T: 12000, L: 1.2e5, dx: 10, dy: 0, anchor: 'start' },
	{ id: 'stBetel', name: 'Betelgeuse', T: 3500, L: 1e5, dx: 0, dy: -20, anchor: 'middle' },
	{ id: 'stAlde', name: 'Aldebaran', T: 3900, L: 440, dx: 10, dy: 0, anchor: 'start' },
	{ id: 'stSirB', name: 'Sirius B', T: 25000, L: 0.03, dx: 10, dy: 0, anchor: 'start' }
];

function hrStars(named: boolean): Entities {
	const out: Entities = {};
	for (const s of HR_STARS) {
		const x = tx(s.T);
		const y = ty(s.L);
		out[s.id] = counter(x, y, { r: 7, tone: starTone(s.T), alpha: named ? 1 : 0.3 });
		if (named) out[`${s.id}L`] = text(x + s.dx, y + s.dy, s.name, { size: 14, anchor: s.anchor });
	}
	return out;
}

const groupNames = (): Entities => ({
	grMS: text(160, 125, 'main sequence', { size: 14, tone: 'teal' }),
	grGi: text(410, 222, 'giants', { size: 14, tone: 'muted' }),
	grSg: text(330, 95, 'supergiants', { size: 14, tone: 'muted' }),
	grWd: text(160, 320, 'white dwarfs', { size: 14, tone: 'muted' })
});

function hrDiagram(): Entities {
	return {
		...hrAxes(),
		...hrStars(true),
		...groupNames(),
		groups: panel(
			480,
			60,
			295,
			[
				'main sequence: fusing hydrogen',
				'giants: cool but big',
				'supergiants: the biggest',
				'white dwarfs: hot but tiny'
			],
			{ title: 'Groups', size: 15 }
		),
		nine1: text(627, 270, '9 in 10 stars sit on', { size: 15 }),
		nine2: text(627, 294, 'the main sequence', { size: 15 })
	};
}

// Step 7: build a star.
const R_MS: [number, number][] = [
	[3000, 0.15],
	[4000, 0.6],
	[5800, 1],
	[10000, 2],
	[20000, 5],
	[30000, 7]
];
/** Main-sequence radius at temperature T (log-interpolated between the table rows). */
function msRadius(T: number): number {
	if (T <= R_MS[0]![0]) return R_MS[0]![1];
	for (let i = 1; i < R_MS.length; i++) {
		const [t1, r1] = R_MS[i]!;
		const [t0, r0] = R_MS[i - 1]!;
		if (T <= t1) {
			const f = Math.log(T / t0) / Math.log(t1 / t0);
			return Math.exp(Math.log(r0) + f * Math.log(r1 / r0));
		}
	}
	return R_MS[R_MS.length - 1]![1];
}

function group(T: number, R: number): string {
	if (R <= 0.03) return 'white dwarf';
	if (Math.abs(Math.log10(R / msRadius(T))) <= 0.5) return 'main sequence';
	if (R >= 100) return 'supergiant';
	if (R >= 10) return 'giant';
	return 'few stars here';
}

function radiusLine(id: string, R: number, label: string): Entities {
	const L = (T: number) => R * R * (T / SUN_T) ** 4;
	const y2 = ty(L(2500));
	return {
		[id]: segment(tx(40000), ty(L(40000)), tx(2500), y2, {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		}),
		[`${id}L`]: text(448, y2, label, { size: 14, anchor: 'start', tone: 'muted' })
	};
}

function buildStar(T: number, R: number) {
	const L = R * R * (T / SUN_T) ** 4;
	const g = group(T, R);
	const r = 5 + 2.5 * (Math.log10(R) + 2);
	const Rtxt = String(R);
	return {
		scene: {
			entities: {
				...hrAxes(),
				...hrStars(false),
				...radiusLine('rl0', 0.01, 'R = 0.01'),
				...radiusLine('rl1', 1, 'R = 1'),
				...radiusLine('rl2', 100, 'R = 100'),
				you: counter(tx(T), clampY(ty(L)), { r, tone: starTone(T) }),
				yours: panel(
					560,
					60,
					215,
					[
						`$T$ = ${num(T)} K`,
						`$R$ = ${Rtxt} × Sun`,
						'$L = R^2 (T/5800)^4$',
						`$L$ = ${suns(L)} Sun${L === 1 ? '' : 's'}`,
						g
					],
					{ title: 'Your star', size: 15, highlight: 4 }
				)
			}
		},
		metrics: {
			bright: '—',
			lum: `${suns(L)} Sun${L === 1 ? '' : 's'}`,
			temp: `${num(T)} K`,
			size: `${Rtxt} Sun${R === 1 ? '' : 's'}`
		}
	};
}

// ── Step 8: fusion ──────────────────────────────────────────────────────────
function fusion(): Entities {
	const out: Entities = {
		sunBall: circle(200, 230, 150, { tone: 'given', filled: true }),
		core: circle(200, 230, 45, { tone: 'accent', filled: true }),
		coreL: text(200, 230, 'core', { size: 16 }),
		coreT: text(200, 300, '15 million K', { size: 15 }),
		fuseL: text(180, 112, 'fusion', { size: 14 }),
		fuseA: segment(204, 140, 232, 140, { width: 2.5, arrow: 'end' }),
		he: counter(254, 140, { r: 15, tone: 'accent', text: 'He' }),
		work: panel(
			380,
			70,
			395,
			[
				'$L = 3.8 \\times 10^{26}$ W',
				'mass turned to energy: $m = L/c^2$',
				'$= 3.8 \\times 10^{26} \\div (3.00 \\times 10^8)^2 = 4.2 \\times 10^9$ kg/s',
				'fusion turns 0.7% of the mass to energy',
				'hydrogen used: $6.0 \\times 10^{11}$ kg/s',
				'fuel: about 10 billion years'
			],
			{ title: 'Running the Sun', size: 15, highlight: 5 }
		)
	};
	for (let k = 0; k < 4; k++)
		out[`h${k}`] = counter(104 + 28 * k, 140, { r: 12, tone: 'blue', text: 'H' });
	return out;
}

// ── Step 9: a heavy star ────────────────────────────────────────────────────
function heavyStar(revealed: boolean) {
	return {
		scene: {
			entities: {
				sunBall: circle(150, 200, 22, { tone: 'given', filled: true }),
				sunBallL: text(150, 240, 'the Sun', { size: 15 }),
				heavy: circle(380, 200, 60, { tone: 'blue', filled: true }),
				heavyL: text(380, 282, '10 × the Sun’s mass', { size: 15 }),
				ans: revealed
					? text(640, 200, 'about 30 million years', { size: 22, tone: 'result' })
					: text(640, 200, 'lives how long?', { size: 26, tone: 'unknown' }),
				life: panel(
					60,
					300,
					680,
					[
						'fuel: 10 × the Sun’s',
						'power: about 3000 × the Sun’s',
						revealed
							? 'lifetime: $10 \\div 3000 \\times 10$ billion years ≈ 30 million years'
							: 'lifetime: ?'
					],
					{ size: 17, ...(revealed ? { highlight: 2 } : {}) }
				)
			}
		},
		metrics: { bright: '—', lum: 'about 3000 Suns', temp: '?', size: '?' }
	};
}

const lesson: LessonInput = {
	id: 'stars',
	title: 'Stars: brightness, colour and the HR diagram',
	summary:
		'Every star is only a dot of light, yet from that dot astronomers work out how hot it is, how big, how powerful, and how long it will live.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['thermal-radiation', 'fission-and-fusion'],
	metrics: [
		{ key: 'bright', label: 'Brightness' },
		{ key: 'lum', label: 'Luminosity' },
		{ key: 'temp', label: 'Temperature' },
		{ key: 'size', label: 'Radius' }
	],
	goals: [
		{
			text: 'Explain why how bright a star looks depends on both its power and its distance',
			step: 2
		},
		{ text: 'Use the inverse-square law $b = L/4\\pi d^2$ to find the Sun’s power', step: 4 },
		{
			text: 'Find a star’s temperature from its colour, and its radius from $L = 4\\pi R^2 \\sigma T^4$',
			step: 5
		},
		{ text: 'Read the HR diagram: main sequence, giants, supergiants and white dwarfs', step: 7 },
		{ text: 'Explain how fusion powers a star, and why heavy stars live short lives', step: 9 }
	],
	steps: [
		{
			short: 'Dots of light',
			chapter: 'problem',
			title: 'What can a dot of light tell you?',
			body: [
				'On a clear night, find Orion. <b>Betelgeuse</b>, at one shoulder, glows red. <b>Rigel</b>, at one foot, is blue-white. Below them, Sirius outshines every other star in the sky.',
				'Even through a big telescope, almost every star is a dot. No one has ever been to one. <b>How can a dot of light tell you how powerful, how hot and how big a star is?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Distances to stars are measured in light-years: the distance light travels in a year, about $9.5 \\times 10^{15}$ m. Sirius is 8.6 light-years away.'
			},
			changes: ['+ night sky with Orion and Sirius', '+ four questions'],
			metrics: { bright: '?', lum: '?', temp: '?', size: '?' },
			scene: { entities: orion() }
		},
		{
			short: 'Near or powerful?',
			chapter: 'predict',
			title: 'Which star looks brighter?',
			body: [
				'Star A gives out 4 times as much power as the Sun, and it is 20 light-years away. Star B is a twin of the Sun, 10 light-years away. Seen from Earth, which looks brighter?'
			],
			revealBody: [
				'<b>They look exactly as bright.</b> Star A sends out 4 times the power, but it is twice as far away, and twice as far spreads its light over 4 times the area. So each square metre of your eye gets the same: $3.4 \\times 10^{-9}$ W.'
			],
			callout: {
				kind: 'warn',
				text: 'How bright a star looks is not how powerful it is. A dim-looking star may be a giant far away; a bright one may be a small star nearby.'
			},
			changes: [
				'− sky',
				'+ two stars at different distances',
				'~ (after you answer) their brightness'
			],
			metrics: twoStars(false).metrics,
			predict: {
				question: 'Seen from Earth…',
				choices: [
					{
						text: 'A looks brighter: it gives out 4 times the power',
						hint: 'Power isn’t everything. A is twice as far away: how much more does its light spread out?'
					},
					{
						text: 'B looks brighter: it is closer',
						hint: 'B is closer, but A is much more powerful. Work out both effects.'
					},
					{ text: 'they look exactly as bright', correct: true },
					{
						text: 'A looks twice as bright: 4 times the power, but twice as far',
						hint: 'Twice as far doesn’t halve the brightness. The light spreads over a sphere, and twice the radius gives 4 times the area.'
					}
				]
			},
			scene: twoStars(false).scene,
			live: ({ revealed }) => twoStars(revealed === true)
		},
		{
			short: 'Light spreads out',
			chapter: 'explore',
			title: 'Twice as far, a quarter as bright',
			body: [
				'Light leaves a star in every direction, spreading over a bigger and bigger sphere. Drag the slider. The same light that fills one square at Earth’s distance covers 4 squares twice as far, and 9 squares three times as far.',
				'So the brightness, the power on each square metre, falls as $1/d^2$. A sphere of radius $d$ has area $4\\pi d^2$, so <b>$b = L / 4\\pi d^2$</b>, where $L$ is the star’s total power, its <b>luminosity</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'This is the inverse-square law. You can feel it with a heater: step back to twice the distance and you get a quarter of the warmth.'
			},
			changes: [
				'− two stars',
				'+ the Sun and four grids',
				'+ the inverse-square law',
				'+ distance slider'
			],
			metrics: spread(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'd', label: 'Distance (× Earth’s)', min: 1, max: 4, step: 1, value: 1 }]
			},
			scene: spread(1).scene,
			live: (v) => spread(Math.max(1, Math.min(4, Math.round(Number(v.d)) || 1)))
		},
		{
			short: 'The Sun’s power',
			chapter: 'derive',
			title: 'Weighing the Sun’s power',
			body: [
				'Above the air, each square metre facing the Sun gets 1360 W. All the Sun’s power passes through a sphere whose radius is the Earth–Sun distance. Run the law backwards: $L = 4\\pi d^2 b$.',
				'That sphere has an area of $2.83 \\times 10^{23}$ m², so the Sun’s luminosity is <b>$3.8 \\times 10^{26}$ W</b>. Units: W/m² × m² = W. For any star, measure its brightness and its distance, and you have its power.'
			],
			callout: {
				kind: 'insight',
				text: 'Astronomers often give a star’s luminosity in Suns: Sirius is about 25 Suns, Rigel about 120 000.'
			},
			changes: ['− grids', '+ the Sun, Earth and the sphere between them', '+ working: L = 4πd²b'],
			metrics: { bright: '1360 W/m²', lum: '3.8 × 10²⁶ W', temp: '?', size: '?' },
			scene: { entities: sunPower() }
		},
		{
			short: 'Colour and size',
			chapter: 'derive',
			title: 'Cool, but enormous',
			body: [
				'A star’s colour gives its temperature, by Wien’s law. Betelgeuse’s light peaks at 829 nm, so its surface is 3500 K, cooler than the Sun. Each square metre of a star gives out $\\sigma T^4$, and a sphere has $4\\pi R^2$ square metres, so <b>$L = 4\\pi R^2 \\sigma T^4$</b>.',
				'Betelgeuse gives out 100 000 times the Sun’s power. Solve for $R$: <b>$6.0 \\times 10^{11}$ m</b>, about 870 times the Sun’s radius. Put it where the Sun is and it would swallow Earth and Mars.'
			],
			callout: {
				kind: 'insight',
				text: 'Check it on the Sun: 5800 K and $3.8 \\times 10^{26}$ W give $R = 6.9 \\times 10^8$ m, close to the measured $7.0 \\times 10^8$ m.'
			},
			changes: [
				'− the sphere',
				'+ Betelgeuse to scale with the planets’ orbits',
				'+ working: Wien, then Stefan'
			],
			metrics: { bright: '—', lum: '100 000 Suns', temp: '3500 K', size: '870 Suns' },
			scene: { entities: betelgeuse() }
		},
		{
			short: 'The HR diagram',
			chapter: 'insight',
			title: 'One chart for every star',
			body: [
				'Around 1910, Ejnar Hertzsprung and Henry Norris Russell plotted stars’ luminosity against their temperature. The stars didn’t scatter everywhere. Most fell on one band, now called the <b>main sequence</b>: stars like the Sun, fusing hydrogen in their cores.',
				'Cool but very luminous stars must be huge: the <b>giants</b> and <b>supergiants</b> at the top right. Hot but faint stars must be tiny: the <b>white dwarfs</b> at the bottom left. Sirius B is as hot as 25 000 K but only the size of the Earth.'
			],
			callout: {
				kind: 'tip',
				text: 'By tradition the temperature axis runs backwards: hot stars on the left. Both axes go up in steps of times, not plus, so stars from $10^{-3}$ to $10^5$ Suns fit on one chart.'
			},
			changes: ['− Betelgeuse', '+ HR diagram with seven stars', '+ the four groups'],
			metrics: {
				bright: '—',
				lum: '0.0017 to 120 000 Suns',
				temp: '3000 to 25 000 K',
				size: '0.009 to 870 Suns'
			},
			scene: { entities: hrDiagram() }
		},
		{
			short: 'Build a star',
			chapter: 'explore',
			title: 'Where does your star land?',
			body: [
				'Set your star’s temperature and radius. Its luminosity in Suns is $L = R^2 (T/5800)^4$: Stefan’s law compared with the Sun. Watch where it lands.',
				'Make it cool and 100 times the Sun’s radius: a giant. Make it hot and as small as the Earth: a white dwarf. Stars on the main sequence get bigger as they get hotter, from 0.15 Suns at 3000 K to about 7 at 30 000 K.'
			],
			callout: {
				kind: 'insight',
				text: 'Every dashed line is one size. Moving along it, a star gets hotter and brighter at the same radius, so size alone doesn’t place a star: you need both numbers.'
			},
			changes: [
				'− star names and groups',
				'+ lines of equal radius',
				'+ your star',
				'+ temperature and radius sliders'
			],
			metrics: buildStar(5800, 1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'T',
						label: 'Temperature (K)',
						min: 3000,
						max: 30000,
						step: 100,
						value: 5800,
						snaps: [3000, 4000, 5800, 10000, 20000, 30000]
					},
					{
						key: 'R',
						label: 'Radius (× Sun)',
						min: 0.01,
						max: 1000,
						step: 0.01,
						value: 1,
						snaps: [0.01, 0.1, 1, 10, 100, 1000]
					}
				]
			},
			scene: buildStar(5800, 1).scene,
			live: (v) => {
				const T = Math.max(3000, Math.min(30000, Number(v.T) || 5800));
				const R = Math.max(0.01, Math.min(1000, Number(v.R) || 1));
				return buildStar(T, R);
			}
		},
		{
			short: 'What powers a star',
			chapter: 'derive',
			title: 'Fusion, not fire',
			body: [
				'Gravity squeezes the Sun’s core to 15 million K. There, hydrogen nuclei fuse into helium, and 0.7% of the mass turns into energy. By $E = mc^2$, to give out $3.8 \\times 10^{26}$ W the Sun loses <b>4.2 million tonnes of mass every second</b>, and fuses 600 million tonnes of hydrogen.',
				'The Sun has $2.0 \\times 10^{30}$ kg. About a tenth of it, in and near the core, will ever fuse: $0.1 \\times 2.0 \\times 10^{30} \\times 0.007 \\times c^2 = 1.3 \\times 10^{44}$ J. At $3.8 \\times 10^{26}$ W that lasts about <b>10 billion years</b>. The Sun is 4.6 billion years old.'
			],
			callout: {
				kind: 'warn',
				text: 'The Sun is not burning like a fire. A Sun made of coal, burning at 30 MJ/kg, would have run out after about 5000 years.'
			},
			changes: [
				'− HR diagram',
				'+ the Sun and its core',
				'+ hydrogen fusing to helium',
				'+ working: mass, fuel and lifetime'
			],
			metrics: {
				bright: '—',
				lum: '3.8 × 10²⁶ W',
				temp: '15 million K (core)',
				size: '7.0 × 10⁸ m'
			},
			scene: { entities: fusion() }
		},
		{
			short: 'Big stars die young',
			chapter: 'predict',
			title: 'Does a heavier star live longer?',
			body: [
				'A star with 10 times the Sun’s mass has 10 times as much hydrogen to fuse. But on the main sequence, power rises steeply with mass: this star shines about 3000 times as brightly as the Sun. Compared with the Sun’s 10 billion years, how long does it live?'
			],
			revealBody: [
				'<b>About 30 million years</b>, 300 times shorter than the Sun. It has 10 times the fuel but burns it 3000 times as fast: $10 \\div 3000 \\times 10$ billion years.',
				'Heavy stars live fast and die young, often in a huge explosion, a <b>supernova</b>. The Sun will swell into a red giant, then shrink to a white dwarf.'
			],
			changes: [
				'− the Sun’s core',
				'+ the Sun beside a star of 10 Suns',
				'+ fuel and power',
				'~ (after you answer) the lifetime'
			],
			metrics: heavyStar(false).metrics,
			predict: {
				question: 'A star of 10 Suns lives…',
				choices: [
					{
						text: 'about 100 billion years: 10 times the fuel, 10 times as long',
						hint: 'More fuel helps, but it also burns 3000 times as fast. Divide fuel by burning rate.'
					},
					{
						text: 'about 10 billion years, like the Sun',
						hint: 'Its fuel and its power both differ from the Sun’s, by very different amounts.'
					},
					{ text: 'about 30 million years', correct: true },
					{
						text: 'for ever: it is too big to run out',
						hint: 'Every star uses up its hydrogen. A bigger one uses it much faster.'
					}
				]
			},
			scene: heavyStar(false).scene,
			live: ({ revealed }) => heavyStar(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>How bright a star looks depends on its power and its distance: <b>$b = L/4\\pi d^2$</b>.</li><li>Its colour gives its surface temperature (Wien’s law).</li><li>Its luminosity and temperature give its radius: <b>$L = 4\\pi R^2 \\sigma T^4$</b>.</li><li>The <b>HR diagram</b> plots luminosity against temperature: main sequence, giants, supergiants, white dwarfs.</li><li>Stars shine by <b>fusing hydrogen</b>; heavy stars burn out far sooner than light ones.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the dark lines in starlight, shifted towards red, reveal that the galaxies are rushing apart.'
			},
			changes: ['− the two stars', '+ the HR diagram', '+ recap card'],
			metrics: {
				bright: 'L ÷ 4πd²',
				lum: '4πR²σT⁴',
				temp: 'from colour',
				size: 'from L and T'
			},
			scene: {
				entities: {
					...hrAxes(),
					...hrStars(true),
					rules: panel(
						480,
						50,
						295,
						[
							'$b = L / 4\\pi d^2$',
							'Colour gives $T$ (Wien)',
							'$L = 4\\pi R^2 \\sigma T^4$ gives $R$',
							'HR diagram: $L$ against $T$',
							'Fusion: 0.7% of the mass',
							'Heavy stars live short lives'
						],
						{ title: 'Rules', size: 15 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A star’s surface is at 10,000 K. Using Wien’s law with $2.9 \\times 10^{-3}$ m K, at what wavelength does it shine most?',
			answer: 290,
			tolerance: 1,
			unit: 'nm',
			explain:
				'$\\lambda_{max} = 2.9 \\times 10^{-3}/10{,}000 = 2.9 \\times 10^{-7}$ m $= 290$ nm, in the ultraviolet.'
		},
		{
			kind: 'choice',
			question:
				'A star has the same radius as the Sun but twice its surface temperature. Its luminosity is…',
			choices: [
				{ text: '2 times the Sun’s' },
				{ text: '4 times the Sun’s' },
				{ text: '8 times the Sun’s' },
				{ text: '16 times the Sun’s', correct: true }
			],
			explain: '$L = 4\\pi R^2 \\sigma T^4$: the same $R$, and $2^4 = 16$.'
		},
		{
			kind: 'choice',
			question:
				'Two identical stars: one is 3 times as far away as the other. Seen from Earth, the further one looks…',
			choices: [
				{ text: '1/3 as bright' },
				{ text: '1/9 as bright', correct: true },
				{ text: '1/6 as bright' },
				{ text: 'just as bright' }
			],
			explain: '$b = L/4\\pi d^2$: 3 times the distance gives $1/3^2 = 1/9$ of the brightness.'
		}
	]
};

export default lesson;
