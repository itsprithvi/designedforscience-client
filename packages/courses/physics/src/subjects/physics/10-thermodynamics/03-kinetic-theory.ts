import type { Entity } from '@dfs/engine';
import { counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-thermodynamics/03-kinetic-theory.md
 * No physics kit yet: gas molecules are counters with short motion arrows
 * (segments) and three-stroke burst marks where they hit a wall (as in
 * gas-pressure-and-volume); bars are filled rects; the thermometer is a rect
 * tube, a thick segment column and a counter bulb (as in thermal-equilibrium).
 * Persistent ids: g* (box of air), m1* (one molecule), br* (bars), th*
 * (thermometer), cb* (cube).
 *
 * Numbers (checked with python3): air at 100 kPa and 290 K has
 * ρ = 100 000 × 0.029 ÷ (8.31 × 290) = 1.20 kg/m³; c_rms = √(3p/ρ) =
 * √(250 000) = 500 m/s (√(3RT/M) gives 499). One molecule in a 10 cm box:
 * v ÷ 2L hits per second = 1250, 2500, 3750, 5000 for 250…1000 m/s.
 * k = 8.31 ÷ 6.02 × 10²³ = 1.38 × 10⁻²³ J/K; ³⁄₂kT at 290 K = 6.0 × 10⁻²¹ J.
 * rms speeds √(3RT/M): H₂ 300 K → 1934 m/s, N₂ 300 K → 517 m/s.
 */

type Entities = Record<string, Entity>;

const R = 8.31;
const K_B = 1.38e-23;
const TEMPS = [100, 200, 300, 400, 500, 600];
const SPEEDS = [250, 500, 750, 1000];

const rms = (T: number, M: number) => Math.sqrt((3 * R * T) / M);
/** "6.21 \\times 10^{-21}" for ³⁄₂kT. */
const keTex = (T: number, dp = 2) => {
	const v = 1.5 * K_B * T;
	const exp = Math.floor(Math.log10(v));
	return `${(v / 10 ** exp).toFixed(dp)} \\times 10^{${exp}}`;
};
const keMetric = (T: number, dp = 2) => {
	const v = 1.5 * K_B * T;
	const exp = Math.floor(Math.log10(v));
	return `${(v / 10 ** exp).toFixed(dp)} × 10⁻${String(-exp)
		.split('')
		.map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
		.join('')} J`;
};

/** Three short strokes fanning out from a wall at (x, y); (nx, ny) points out of the box. */
function burst(id: string, x: number, y: number, nx: number, ny: number, s = 1): Entities {
	const out: Entities = {};
	[-0.6, 0, 0.6].forEach((t, i) => {
		const dx = nx - ny * t;
		const dy = ny + nx * t;
		const n = Math.hypot(dx, dy);
		out[`${id}${i}`] = segment(
			x + (4 * s * dx) / n,
			y + (4 * s * dy) / n,
			x + (15 * s * dx) / n,
			y + (15 * s * dy) / n,
			{ width: 2.5, tone: 'accent' }
		);
	});
	return out;
}

/** A short motion arrow from a particle at (x, y), pointing at `ang` radians. */
const motion = (x: number, y: number, ang: number, r: number, len: number) =>
	segment(
		x + (r + 2) * Math.cos(ang),
		y + (r + 2) * Math.sin(ang),
		x + (r + 2 + len) * Math.cos(ang),
		y + (r + 2 + len) * Math.sin(ang),
		{ arrow: 'end', width: 2, tone: 'muted' }
	);

// ── Box of air ──────────────────────────────────────────────────────────────
const BOX = { x: 60, y: 90, s: 300 };
const PR = 10;
/** Molecules touching a wall: [x, y, outward normal x, outward normal y]. */
const HITS: [number, number, number, number][] = [
	[BOX.x + PR, 160, -1, 0],
	[BOX.x + BOX.s - PR, 300, 1, 0],
	[250, BOX.y + PR, 0, -1],
	[130, BOX.y + BOX.s - PR, 0, 1],
	[BOX.x + BOX.s - PR, 140, 1, 0]
];
/** Free molecules: [x, y, direction in degrees]. */
const FREE: [number, number, number][] = [
	[130, 230, 20],
	[200, 160, 140],
	[300, 210, 250],
	[170, 310, 300],
	[260, 350, 200],
	[110, 340, 60],
	[230, 250, 330],
	[310, 120, 110],
	[150, 120, 230]
];

/** The box of air; `len` is the motion-arrow length (doubles in step 2). */
function airBox(len = 16, x0 = 60, y0 = 90, s = 1): Entities {
	const X = (x: number) => x0 + (x - BOX.x) * s;
	const Y = (y: number) => y0 + (y - BOX.y) * s;
	const r = PR * s;
	const out: Entities = {
		gBox: rect(X(BOX.x), Y(BOX.y), BOX.s * s, BOX.s * s, { fill: 0, width: 2.5 }),
		gLab: text(X(BOX.x) + (BOX.s * s) / 2, Y(BOX.y + BOX.s) + 22, '1 m³ of air', {
			size: 17,
			tone: 'muted'
		})
	};
	HITS.forEach(([x, y, nx, ny], i) => {
		out[`gh${i}`] = counter(X(x), Y(y), { r, tone: 'muted' });
		const back = Math.atan2(-ny, -nx) + (i % 2 ? 0.5 : -0.5);
		out[`ghm${i}`] = motion(X(x), Y(y), back, r, len * s);
		Object.assign(out, burst(`gb${i}`, X(x) + nx * r, Y(y) + ny * r, nx, ny, s));
	});
	FREE.forEach(([x, y, a], i) => {
		out[`gf${i}`] = counter(X(x), Y(y), { r, tone: 'muted' });
		out[`gfm${i}`] = motion(X(x), Y(y), (a * Math.PI) / 180, r, len * s);
	});
	return out;
}

// ── Thermometer (0–600 K on its scale) ──────────────────────────────────────
function thermometer(x: number, T: number): Entities {
	const bulbY = 370;
	const len = 250;
	const top = bulbY - 10 - len;
	const zero = bulbY - 20;
	const colTop = zero - ((len - 20) * T) / 600;
	return {
		thTube: rect(x - 7, top, 14, len, { tone: 'muted', fill: 0, width: 2 }),
		thCol: segment(x, bulbY, x, colTop, { width: 6, tone: 'error' }),
		thBulb: counter(x, bulbY, { r: 11, tone: 'error' }),
		thRead: text(x, top - 18, `${T} K`, { size: 20, tone: 'error' })
	};
}

// ── Step 2: twice as fast ───────────────────────────────────────────────────
function twice(revealed: boolean) {
	return {
		scene: {
			entities: {
				...airBox(32),
				know: panel(
					420,
					100,
					350,
					revealed
						? ['Each hit: × 2 as hard', 'Hits each second: × 2', 'Pressure: × 4']
						: ['Speed: × 2', 'Pressure: × ?'],
					{
						title: 'Every molecule twice as fast',
						size: 18,
						highlight: revealed ? 2 : 1
					}
				)
			}
		},
		metrics: {
			p: revealed ? '× 4' : '?',
			rho: '1.2 kg/m³',
			c: '× 2',
			ke: '?'
		}
	};
}

// ── Step 3: one molecule ────────────────────────────────────────────────────
const B1 = { x: 50, y: 110, s: 240 };
const BAR_X = 340;

function oneMolecule(v0: number) {
	const v = SPEEDS.includes(v0) ? v0 : 250;
	const k = v / 250;
	const hits = Math.round(v / 0.2);
	const my = B1.y + B1.s / 2;
	const mx = B1.x + B1.s - 14;
	const bar = (
		id: string,
		y: number,
		label: string,
		len: number,
		value: string,
		tone: 'blue' | 'accent',
		above = 18
	) => ({
		[`${id}L`]: text(BAR_X, y - above, label, { size: 16, anchor: 'start' }),
		[`${id}`]: rect(BAR_X, y, len, 26, { tone, fill: 0.6, width: 1.5 }),
		[`${id}V`]: text(BAR_X + len + 12, y + 13, value, { size: 16, anchor: 'start', tone })
	});
	return {
		scene: {
			entities: {
				m1Box: rect(B1.x, B1.y, B1.s, B1.s, { fill: 0, width: 2.5 }),
				m1L: text(B1.x + B1.s / 2, B1.y + B1.s + 22, 'L = 10 cm', { size: 17, tone: 'muted' }),
				m1Path: segment(B1.x + 14, my + 30, B1.x + B1.s - 14, my + 30, {
					width: 1.5,
					dashed: true,
					tone: 'muted',
					arrow: 'both'
				}),
				m1: counter(mx, my, { r: 12, tone: 'blue' }),
				m1V: segment(mx - 16, my, mx - 16 - 18 * k, my, { width: 3, arrow: 'end', tone: 'blue' }),
				...burst('m1b', B1.x + B1.s, my, 1, 0),
				...bar('brP', 120, 'Push on each hit: $2mv$', 60 * k, `× ${k}`, 'blue'),
				...bar('brH', 215, 'Hits on the wall each second: $v \\div 2L$', 60 * k, `${hits}`, 'blue'),
				...bar(
					'brF',
					310,
					'Average force: $\\frac{mv^2}{L}$',
					15 * k * k,
					`× ${k * k}`,
					'accent',
					30
				)
			}
		},
		metrics: {
			p: `force × ${k * k}`,
			rho: 'one molecule',
			c: `${v} m/s`,
			ke: `× ${k * k}`
		}
	};
}

// ── Step 4: every molecule ──────────────────────────────────────────────────
function cube(): Entities {
	const f = { x: 60, y: 160, s: 200 };
	const d = 60;
	const c = { x: 150, y: 250 };
	return {
		cbBack: rect(f.x + d, f.y - d, f.s, f.s, { tone: 'muted', fill: 0, width: 2, dashed: true }),
		cbFront: rect(f.x, f.y, f.s, f.s, { tone: 'muted', fill: 0, width: 2.5 }),
		cbE1: segment(f.x, f.y, f.x + d, f.y - d, { width: 2, tone: 'muted' }),
		cbE2: segment(f.x + f.s, f.y, f.x + f.s + d, f.y - d, { width: 2, tone: 'muted' }),
		cbE3: segment(f.x + f.s, f.y + f.s, f.x + f.s + d, f.y + f.s - d, { width: 2, tone: 'muted' }),
		cbE4: segment(f.x, f.y + f.s, f.x + d, f.y + f.s - d, {
			width: 2,
			tone: 'muted',
			dashed: true
		}),
		m1: counter(c.x, c.y, { r: 12, tone: 'blue' }),
		cbVx: segment(c.x + 14, c.y, c.x + 105, c.y, { width: 2, arrow: 'end', tone: 'blue' }),
		cbVy: segment(c.x, c.y - 14, c.x, c.y - 80, { width: 2, arrow: 'end', tone: 'blue' }),
		// v_z points out of the box, towards you; c = v_x + v_y + v_z.
		cbVz: segment(c.x - 9, c.y + 9, c.x - 30, c.y + 30, { width: 2, arrow: 'end', tone: 'blue' }),
		cbC: segment(c.x + 10, c.y - 7, c.x + 80, c.y - 55, {
			width: 3.5,
			arrow: 'end',
			tone: 'accent'
		}),
		cbCL: text(c.x + 92, c.y - 68, '$c$', { size: 20, tone: 'accent' }),
		cbVxL: text(c.x + 92, c.y + 20, '$v_x$', { size: 18, tone: 'blue' }),
		cbVyL: text(c.x - 22, c.y - 72, '$v_y$', { size: 18, tone: 'blue' }),
		cbVzL: text(c.x - 48, c.y + 34, '$v_z$', { size: 18, tone: 'blue' }),
		build: panel(
			380,
			70,
			390,
			[
				'One molecule: $F = \\frac{m v_x^2}{L}$',
				'Pressure: $p = \\frac{F}{L^2} = \\frac{m v_x^2}{V}$',
				'$N$ molecules: $pV = Nm\\,\\overline{v_x^2}$',
				'No direction is special: $\\overline{v_x^2} = \\tfrac13\\overline{c^2}$',
				'$pV = \\tfrac13 Nm\\,\\overline{c^2}$'
			],
			{ title: 'Building the gas law', size: 17, highlight: 4 }
		)
	};
}

// ── Step 6: temperature ─────────────────────────────────────────────────────
function temperature(): Entities {
	return {
		...thermometer(90, 290),
		m1: counter(200, 220, { r: 14, tone: 'blue' }),
		m1V: segment(216, 212, 262, 188, { width: 3, arrow: 'end', tone: 'blue' }),
		keL: text(200, 280, 'average KE', { size: 17 }),
		keV: text(200, 310, `$${keTex(290, 1)}$ J`, { size: 17, tone: 'result' }),
		two: panel(
			300,
			80,
			470,
			[
				'Molecules: $pV = \\tfrac13 Nm\\,\\overline{c^2}$',
				'Gas equation: $pV = nRT = NkT$',
				'$k = \\frac{R}{N_A} = \\frac{8.31}{6.02 \\times 10^{23}} = 1.38 \\times 10^{-23}$ J/K',
				'So $\\tfrac13 m\\overline{c^2} = kT$',
				'$\\tfrac12 m\\overline{c^2} = \\tfrac32 kT$'
			],
			{ title: 'Two ways to write pV', size: 17, highlight: 4 }
		)
	};
}

// ── Step 7: hydrogen and nitrogen ───────────────────────────────────────────
const PER_MS = 0.15; // bar units per m/s: 3000 m/s = 450 units

function lightHeavy(t: number) {
	const T = TEMPS.includes(t) ? t : 300;
	const h = Math.round(rms(T, 0.002));
	const n = Math.round(rms(T, 0.028));
	return {
		scene: {
			entities: {
				hL: text(60, 110, 'hydrogen, H₂ (2 g per mole)', {
					size: 17,
					anchor: 'start',
					tone: 'blue'
				}),
				brH: rect(60, 125, h * PER_MS, 30, { tone: 'blue', fill: 0.6, width: 1.5 }),
				brHV: text(60 + h * PER_MS + 12, 140, `${h} m/s`, {
					size: 17,
					anchor: 'start',
					tone: 'blue'
				}),
				nL: text(60, 205, 'nitrogen, N₂ (28 g per mole)', {
					size: 17,
					anchor: 'start',
					tone: 'accent'
				}),
				brN: rect(60, 220, n * PER_MS, 30, { tone: 'accent', fill: 0.6, width: 1.5 }),
				brNV: text(60 + n * PER_MS + 12, 235, `${n} m/s`, {
					size: 17,
					anchor: 'start',
					tone: 'accent'
				}),
				keCard: panel(60, 290, 480, [`$\\tfrac32 kT = ${keTex(T)}$ J: the same for both`], {
					title: 'Average KE of each molecule',
					size: 18,
					highlight: 0
				}),
				...thermometer(680, T)
			}
		},
		metrics: {
			p: '100 kPa',
			rho: '—',
			c: `H₂ ${h} m/s, N₂ ${n} m/s`,
			ke: keMetric(T)
		}
	};
}

const recapRules = () =>
	panel(
		330,
		70,
		440,
		[
			'Pressure = molecules’ momentum changes',
			'Twice the speed: 4 × the pressure',
			'$pV = \\tfrac13 Nm\\,\\overline{c^2}$, $p = \\tfrac13\\rho\\,\\overline{c^2}$',
			'Air: $c_{\\text{rms}} \\approx 500$ m/s',
			'Average KE = $\\tfrac32 kT$'
		],
		{ title: 'Rules', size: 17 }
	);

const lesson: LessonInput = {
	id: 'kinetic-theory',
	title: 'Kinetic theory: pressure from molecules',
	summary:
		'Nobody can time a single air molecule, yet a pressure gauge and a pair of scales tell you how fast they fly. Build the gas laws from one molecule bouncing in a box.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['ideal-gas-equation', 'momentum'],
	metrics: [
		{ key: 'p', label: 'Pressure' },
		{ key: 'rho', label: 'Density' },
		{ key: 'c', label: 'Speed' },
		{ key: 'ke', label: 'Energy each' }
	],
	goals: [
		{
			text: 'Explain why doubling the molecules’ speed makes the pressure four times bigger',
			step: 3
		},
		{
			text: 'Derive $pV = \\tfrac13 Nm\\overline{c^2}$ from one molecule bouncing in a box',
			step: 4
		},
		{ text: 'Find the rms speed of air molecules from pressure and density', step: 5 },
		{ text: 'Show that the average kinetic energy of a molecule is $\\tfrac32 kT$', step: 6 }
	],
	steps: [
		{
			short: 'How fast is air?',
			chapter: 'problem',
			title: 'How fast do air molecules fly?',
			body: [
				'The air in a room is at 100 kPa and 17 °C (290 K). A cubic metre of it has a mass of 1.2 kg, so its density is 1.2 kg/m³. Its molecules are far too small to see, and far too fast to time.',
				'Can you work out <b>how fast they fly</b> from the pressure and the density alone?'
			],
			callout: {
				kind: 'concept',
				text: 'From Module 02: momentum is mass × velocity, $mv$. A force on something equals the change in its momentum each second.'
			},
			changes: ['+ box of air molecules', '+ what you can measure', '+ the question'],
			metrics: { p: '100 kPa', rho: '1.2 kg/m³', c: '?', ke: '?' },
			scene: {
				entities: {
					...airBox(),
					know: panel(
						420,
						100,
						350,
						[
							'Pressure: 100 kPa (gauge)',
							'Mass of 1 m³: 1.2 kg (scales)',
							'Temperature: 290 K (17 °C)',
							'Speed of a molecule: ? m/s'
						],
						{ title: 'What you can measure', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Twice as fast',
			chapter: 'predict',
			title: 'Double the speed: what happens to the pressure?',
			body: [
				'Suppose every molecule in the box suddenly moves twice as fast, in the same directions. There are no more molecules than before. What happens to the pressure on the walls?'
			],
			revealBody: [
				'Two things change. Each molecule hits the wall <b>twice as hard</b>, because its momentum is doubled. And it crosses the box in half the time, so it hits the wall <b>twice as often</b>.',
				'Together that is $2 \\times 2 = 4$ times the push each second: four times the pressure.'
			],
			changes: [
				'~ motion arrows twice as long',
				'~ panel: twice as fast',
				'~ (after you answer) pressure × 4'
			],
			metrics: twice(false).metrics,
			predict: {
				question: 'Every molecule moves twice as fast. The pressure…',
				choices: [
					{
						text: 'doubles, because each molecule hits twice as hard',
						hint: 'Faster molecules also reach the wall more often. Count both effects.'
					},
					{ text: 'goes up 4 times', correct: true },
					{
						text: 'stays the same, because there are no more molecules',
						hint: 'The same molecules hit harder and more often, so the walls feel a bigger push.'
					}
				]
			},
			scene: twice(false).scene,
			live: ({ revealed }) => twice(revealed === true)
		},
		{
			short: 'One molecule',
			chapter: 'explore',
			title: 'Follow one molecule across a box',
			body: [
				'One molecule of mass $m$ flies across a box at speed $v$. It bounces off the right wall and comes back at $v$, so its momentum changes from $+mv$ to $-mv$: the wall gives it, and gets, a push of <b>$2mv$</b>.',
				'It returns to that wall after a trip of $2L$, so it hits $v \\div 2L$ times each second. Force = push per hit × hits per second $= 2mv \\times \\frac{v}{2L} = \\frac{mv^2}{L}$. Slide the speed: <b>the force grows as $v^2$</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A real molecule does not fly straight across: it zig-zags in every direction. The next step deals with that.'
			},
			changes: [
				'− box of air',
				'+ one molecule in a box',
				'+ bars: push, hits, force',
				'+ speed slider'
			],
			metrics: oneMolecule(250).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'v', label: 'Speed (m/s)', min: 250, max: 1000, step: 250, value: 250 }]
			},
			scene: oneMolecule(250).scene,
			live: (v) => oneMolecule(Number(v.v))
		},
		{
			short: 'Every molecule',
			chapter: 'derive',
			title: 'From one molecule to the whole gas',
			body: [
				'Only the part of the velocity across the box, $v_x$, carries a molecule to the right wall, so one molecule pushes it with $\\frac{mv_x^2}{L}$. Divide by the wall’s area $L^2$ to get pressure; $L^3$ is the volume $V$. Add up all $N$ molecules, using the mean of $v_x^2$, written $\\overline{v_x^2}$.',
				'Each speed $c$ splits into three parts, with $c^2 = v_x^2 + v_y^2 + v_z^2$. The molecules fly every way equally, so on average each part is a third of $\\overline{c^2}$. That gives <b>$pV = \\tfrac13 Nm\\,\\overline{c^2}$</b>.'
			],
			callout: {
				kind: 'concept',
				text: '$Nm$ is the total mass of the gas, so $\\frac{Nm}{V}$ is its density $\\rho$. Divide both sides by $V$: $p = \\tfrac13\\rho\\,\\overline{c^2}$.'
			},
			changes: [
				'− box and bars',
				'+ molecule in a cube with its velocity split into three parts',
				'+ the derivation'
			],
			metrics: { p: '100 kPa', rho: '1.2 kg/m³', c: '?', ke: '?' },
			scene: { entities: cube() }
		},
		{
			short: '500 m/s',
			chapter: 'technique',
			title: 'Air molecules fly at about 500 m/s',
			body: [
				'Put in the measurements: $\\overline{c^2} = \\frac{3p}{\\rho} = \\frac{3 \\times 100\\,000}{1.2} = 250\\,000$ m²/s². Its square root is <b>500 m/s</b>, or 1800 km/h.',
				'Not every molecule moves at 500 m/s: some are slow, some much faster. This is the <b>rms speed</b> (root mean square): square every speed, take the mean, then the square root.'
			],
			callout: {
				kind: 'insight',
				text: 'Sound in air travels at 343 m/s. That fits: sound is passed along by molecules bumping into each other, so it can’t outrun them.'
			},
			changes: ['− cube', '+ box of air', '+ rms working'],
			metrics: { p: '100 kPa', rho: '1.2 kg/m³', c: '500 m/s', ke: '?' },
			scene: {
				entities: {
					...airBox(16, 40, 110, 0.8),
					rmsW: panel(
						330,
						90,
						440,
						[
							'$p = \\tfrac13\\rho\\,\\overline{c^2}$, so $\\overline{c^2} = \\frac{3p}{\\rho}$',
							'$\\overline{c^2} = \\frac{3 \\times 100\\,000}{1.2} = 250\\,000$ m²/s²',
							'$c_{\\text{rms}} = \\sqrt{250\\,000} = 500$ m/s',
							'$500$ m/s $= 1800$ km/h'
						],
						{ title: 'rms speed', size: 18, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'What temperature is',
			chapter: 'derive',
			title: 'Temperature measures kinetic energy',
			body: [
				'$N$ molecules make $n = N \\div N_A$ moles, where $N_A = 6.02 \\times 10^{23}$. So $nRT = NkT$, with $k = R \\div N_A$, the <b>Boltzmann constant</b>. Set the two ways of writing $pV$ equal and divide by $N$.',
				'Multiply by $\\tfrac32$: the average kinetic energy of one molecule is <b>$\\tfrac32 kT$</b>. Temperature in kelvin measures the molecules’ average kinetic energy. At 290 K it is $6.0 \\times 10^{-21}$ J.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why gas laws need kelvin. At 0 K the molecules would have the least energy possible; double the kelvin temperature and you double their average kinetic energy.'
			},
			changes: ['− box of air', '+ thermometer and one molecule', '+ the two ways to write pV'],
			metrics: { p: '100 kPa', rho: '1.2 kg/m³', c: '500 m/s', ke: keMetric(290, 1) },
			scene: { entities: temperature() }
		},
		{
			short: 'Light and heavy',
			chapter: 'explore',
			title: 'Hydrogen and nitrogen at the same temperature',
			body: [
				'Slide the temperature. At every temperature both gases have the same average kinetic energy, $\\tfrac32 kT$. But a hydrogen molecule is 14 times lighter, so it must move $\\sqrt{14} = 3.7$ times faster: <b>1934 m/s against 517 m/s at 300 K</b>.',
				'Double the kelvin temperature and the energy doubles, but the speed grows only $\\sqrt{2} = 1.41$ times. Hydrogen’s fastest molecules can escape Earth’s gravity, which is why the air holds almost none.'
			],
			callout: {
				kind: 'warn',
				text: 'The same temperature means the same average kinetic energy, not the same speed. Light molecules move faster.'
			},
			changes: [
				'− thermometer and panel',
				'+ speed bars for hydrogen and nitrogen',
				'+ energy card',
				'+ temperature slider'
			],
			metrics: lightHeavy(300).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'T', label: 'Temperature (K)', min: 100, max: 600, step: 100, value: 300 }
				]
			},
			scene: lightHeavy(300).scene,
			live: (v) => lightHeavy(Number(v.T))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Gas pressure comes from molecules’ momentum changing as they bounce off the walls.</li><li>Each hit gives $2mv$, and faster molecules hit more often, so pressure grows as speed squared.</li><li><b>$pV = \\tfrac13 Nm\\,\\overline{c^2}$</b>, or $p = \\tfrac13\\rho\\,\\overline{c^2}$. Air molecules fly at about 500 m/s.</li><li>The average kinetic energy of a molecule is <b>$\\tfrac32 kT$</b>, with $k = 1.38 \\times 10^{-23}$ J/K.</li><li>Same temperature, same average energy: lighter molecules move faster.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: heat a gas and let it push a piston. Where does the energy go?'
			},
			changes: ['− bars', '+ box of air', '+ recap card'],
			metrics: { p: '100 kPa', rho: '1.2 kg/m³', c: '500 m/s', ke: keMetric(290, 1) },
			scene: { entities: { ...airBox(16, 40, 110, 0.8), rules: recapRules() } }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A flask of hydrogen and a flask of oxygen are both at 300 K. Which statement is true?',
			choices: [
				{ text: 'Oxygen molecules have more kinetic energy, because they are heavier' },
				{ text: 'Both kinds of molecule move at the same speed' },
				{
					text: 'They have the same average kinetic energy, but hydrogen molecules move faster',
					correct: true
				},
				{ text: 'Hydrogen molecules have more kinetic energy, because they are faster' }
			],
			explain:
				'The average kinetic energy is $\\tfrac32 kT$, which depends only on temperature. The lighter hydrogen molecule must move faster to have the same energy.'
		},
		{
			kind: 'number',
			question:
				'Gas molecules have an rms speed of 500 m/s at 300 K. What is their rms speed at 1200 K?',
			answer: 1000,
			unit: 'm/s',
			explain:
				'$\\tfrac12 m\\overline{c^2} \\propto T$, so the speed goes as $\\sqrt{T}$. Four times the kelvin temperature gives $\\sqrt4 = 2$ times the speed.'
		}
	]
};

export default lesson;
