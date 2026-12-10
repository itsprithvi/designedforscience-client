import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: general relativity, simplified. The id `general-relativity` is a
 * lesson, so this one is `general-relativity-simplified`.
 * No physics kit: the "curved space" picture is a grid of open `polygon`s
 * pulled toward a mass `circle` (a radial squeeze r' = r(1 − A e^(−r²/2σ²)),
 * which never folds over for A < 1); the rubber sheet is an open `polygon`
 * with a `circle` ball; clocks are a `circle` with two hand `segment`s; the
 * satellite is `rect`s; the GPS effects are `rect` bars. Grid ids (gh*, gv*,
 * mass, path*) stay fixed so the grid bends and slides between steps.
 *
 * Numbers (checked with python3): c = 3.00e8 m/s, g = 9.8 m/s².
 * Clock 1 km higher: gh/c² = 9.8 × 1000 ÷ 9e16 = 1.09e-13, × 86 400 s =
 * 9.4 ns a day. Light grazing the Sun bends by 1.75 arcseconds (measured in
 * the 1919 eclipse and since); the angle is proportional to the mass, so
 * 1.75 × M for M Sun masses at the same distance. GPS: about +45 μs a day
 * from height, about −7 from speed, net about +38; 38 μs × 300 m per μs
 * = 11.4 km of range error a day. ISS (about 400 km up): gravity there is
 * (6371/6771)² = 0.89 of the surface value.
 */

type Entities = Record<string, Entity>;

// ── Small pieces ────────────────────────────────────────────────────────────
/** A "common idea" tag: the popular belief, never a fact. */
function tag(id: string, x: number, y: number, w: number, words: string): Entities {
	return {
		[id]: rect(x, y, w, 52, { tone: 'error', fill: 0.12, width: 1.5 }),
		[`${id}K`]: text(x + w / 2, y + 15, 'COMMON IDEA', { size: 14, tone: 'error' }),
		[`${id}T`]: text(x + w / 2, y + 36, words, { size: 15, tone: 'error', bold: false })
	};
}

function clock(id: string, x: number, y: number, tone: Tone = 'ink', r = 18): Entities {
	return {
		[id]: circle(x, y, r, { tone }),
		[`${id}H`]: segment(x, y, x, y - r * 0.7, { width: 2.5, tone }),
		[`${id}M`]: segment(x, y, x + r * 0.55, y + r * 0.25, { width: 2, tone })
	};
}

/** A rubber sheet sagging under a ball, centred at (cx, top). */
function sheet(cx: number, top: number, half: number, depth: number, cross = false): Entities {
	const pts: number[] = [];
	const s = half / 3;
	for (let i = 0; i <= 30; i++) {
		const x = cx - half + (2 * half * i) / 30;
		pts.push(x, top + depth * Math.exp(-((x - cx) ** 2) / (2 * s * s)));
	}
	const out: Entities = {
		sheet: polygon(pts, { open: true, tone: 'muted', width: 2.5 }),
		ball: circle(cx, top + depth - 20, 20, { tone: 'accent', filled: true }),
		marble: counter(cx + half * 0.62, top + depth * 0.3 - 8, { r: 7, tone: 'blue' })
	};
	if (cross) {
		out.x1 = segment(cx - 60, top - 40, cx + 60, top + depth + 20, { width: 4, tone: 'error' });
		out.x2 = segment(cx + 60, top - 40, cx - 60, top + depth + 20, { width: 4, tone: 'error' });
	}
	return out;
}

// ── The curved-space grid ───────────────────────────────────────────────────
interface Box {
	cx: number;
	cy: number;
	hw: number;
	hh: number;
}
const FULL: Box = { cx: 400, cy: 225, hw: 330, hh: 175 };
const SMALL: Box = { cx: 195, cy: 235, hw: 165, hh: 150 };
const NH = 7; // horizontal lines
const NV = 11; // vertical lines
const N = 24; // samples per line

/** Squeeze a point toward the mass: strength m (0 = flat). */
function warp(b: Box, m: number, x: number, y: number): [number, number] {
	const A = Math.min(0.5, 0.17 * m);
	const sig = 0.42 * b.hh;
	const dx = x - b.cx;
	const dy = y - b.cy;
	const k = 1 - A * Math.exp(-(dx * dx + dy * dy) / (2 * sig * sig));
	return [b.cx + dx * k, b.cy + dy * k];
}

function spacetime(b: Box, m: number, o: { path?: boolean } = {}): Entities {
	const out: Entities = {};
	for (let j = 0; j < NH; j++) {
		const y = b.cy - b.hh + (2 * b.hh * j) / (NH - 1);
		const pts: number[] = [];
		for (let i = 0; i <= N; i++) pts.push(...warp(b, m, b.cx - b.hw + (2 * b.hw * i) / N, y));
		out[`gh${j}`] = polygon(pts, { open: true, tone: 'blue', width: 1.5 });
	}
	for (let j = 0; j < NV; j++) {
		const x = b.cx - b.hw + (2 * b.hw * j) / (NV - 1);
		const pts: number[] = [];
		for (let i = 0; i <= N; i++) pts.push(...warp(b, m, x, b.cy - b.hh + (2 * b.hh * i) / N));
		out[`gv${j}`] = polygon(pts, { open: true, tone: 'blue', width: 1.5 });
	}
	out.mass = circle(b.cx, b.cy, 10 + 8 * Math.min(m, 3), {
		tone: 'accent',
		filled: true,
		alpha: m > 0 ? 1 : 0
	});
	if (o.path) {
		// A path that comes in level from the left and leaves bent toward the mass.
		const D = 0.1 * m;
		const y0 = b.cy - 0.62 * b.hh;
		const pts: number[] = [];
		const xs: number[] = [];
		for (let i = 0; i <= 30; i++) xs.push(b.cx - b.hw + (2 * b.hw * i) / 30);
		const yOf = (x: number) => y0 + (D * (x - b.cx + Math.hypot(x - b.cx, 90))) / 2;
		for (const x of xs) pts.push(x, yOf(x));
		out.path = polygon(pts, { open: true, tone: 'error', width: 3 });
		const xe = b.cx + b.hw;
		out.pathEnd = segment(xe - 20, yOf(xe - 20), xe, yOf(xe), {
			width: 3,
			tone: 'error',
			arrow: 'end'
		});
	}
	return out;
}

// ── Step 4: bend it more ────────────────────────────────────────────────────
function bend(m: number) {
	const angle = (1.75 * m).toFixed(2);
	return {
		scene: {
			entities: {
				...spacetime({ cx: 400, cy: 215, hw: 330, hh: 160 }, m, { path: true }),
				pathL: text(90, 36, 'light passing by', { size: 15, anchor: 'start', tone: 'error' }),
				read: text(
					400,
					408,
					`${m} Sun masses, passing at the Sun’s radius: bends ${angle} arcseconds`,
					{
						size: 17,
						tone: 'result',
						bold: true
					}
				)
			}
		}
	};
}

// ── Step 6: GPS bars ────────────────────────────────────────────────────────
const BASE = 260;
const PX = 3.2; // scene units per μs
function gpsBar(id: string, x: number, v: number, label: string, name: string, tone: Tone) {
	const h = Math.abs(v) * PX;
	const top = v >= 0 ? BASE - h : BASE;
	return {
		[id]: rect(x, top, 70, h, { tone, fill: 0.5, width: 2 }),
		[`${id}V`]: text(x + 35, v >= 0 ? top - 16 : BASE + h + 16, label, { size: 16, tone }),
		[`${id}N`]: text(x + 35, 330, name, { size: 15, tone })
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['universal-gravitation', 'time-dilation', 'general-relativity'],
	lesson: {
		id: 'general-relativity-simplified',
		title: 'General relativity: gravity isn’t a pull',
		summary:
			'Most of us picture gravity as an invisible rope pulling things down. Einstein’s picture is stranger: mass bends space and time, and falling things go as straight as they can.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [],
		goals: [
			{ text: 'Say what general relativity says gravity is, in one sentence', step: 2 },
			{ text: 'See how straight paths on a curved surface can come together', step: 3 },
			{ text: 'Explain why clocks lower down run slower, and why GPS must allow for it', step: 6 },
			{ text: 'Say what the rubber-sheet picture gets wrong', step: 7 }
		],
		steps: [
			{
				short: 'Gravity pulls?',
				chapter: 'problem',
				title: 'What most people think',
				body: [
					'Ask why an apple falls and most people say <b>“gravity pulls it down”</b>, like an invisible rope. Science shows often add a second picture: a heavy ball sinking into a rubber sheet, with marbles rolling in toward it.',
					'Newton’s pull works superbly for most jobs; it is how spacecraft are steered. But it is not what our best theory of gravity, Einstein’s general relativity, says is going on.'
				],
				changes: ['+ the apple and its “pull”', '+ the rubber sheet'],
				scene: {
					entities: {
						...tag('tagL', 40, 40, 330, 'gravity pulls things down'),
						...tag('tagR', 420, 40, 350, 'spacetime is a rubber sheet'),
						ground: rect(40, 360, 330, 50, { tone: 'given', fill: 0.35, width: 0 }),
						groundL: text(205, 385, 'Earth', { size: 18 }),
						apple: counter(205, 170, { r: 16, style: 'apple', tone: 'error' }),
						pull: segment(205, 196, 205, 300, { width: 4, tone: 'error', arrow: 'end' }),
						pullL: text(225, 250, '“pull”', { size: 17, anchor: 'start', tone: 'error' }),
						...sheet(595, 190, 170, 110)
					}
				}
			},
			{
				short: 'Curved spacetime',
				chapter: 'insight',
				title: 'What it actually says',
				body: [
					'<b>Mass and energy curve spacetime, and anything moving freely follows the straightest possible path through that curved spacetime.</b>',
					'“Spacetime” means space and time together. The grid shows space squeezed around a mass, and a path bending as it passes. No rope, no pull: the path is as straight as the shape allows.'
				],
				callout: {
					kind: 'insight',
					text: 'A flat drawing can only show space bending. The bending of time can’t be drawn this way, yet near Earth it matters most (step 5).'
				},
				changes: ['− the apple and the sheet', '+ curved space around a mass', '+ a passing path'],
				scene: {
					entities: {
						...spacetime(FULL, 1, { path: true }),
						cap: text(400, 420, 'a picture of curved space (time can’t be drawn here)', {
							size: 15,
							tone: 'muted'
						})
					}
				}
			},
			{
				short: 'Straight, yet closer',
				chapter: 'explore',
				title: 'Straight lines on a curved surface',
				body: [
					'Two travellers stand on the equator, thousands of kilometres apart. Both walk due north and never turn: each follows the straightest path the Earth’s surface allows.',
					'Yet they get closer and closer, and meet at the North Pole. <b>Nothing pulls them together; the surface is curved.</b> Gravity works the same way, except that what is curved is spacetime, not a globe.'
				],
				changes: ['− the grid', '+ a globe and two travellers walking north'],
				scene: {
					entities: {
						globe: circle(250, 255, 150, { tone: 'blue', filled: true }),
						eq: segment(100, 255, 400, 255, { width: 2, dashed: true, tone: 'muted' }),
						eqL: text(250, 280, 'equator', { size: 15, tone: 'muted' }),
						...meridians(),
						poleL: text(250, 82, 'North Pole', { size: 16 }),
						facts: panel(
							450,
							110,
							320,
							[
								'both walk due north',
								'neither ever turns',
								'yet the gap shrinks to zero',
								'cause: the surface is curved'
							],
							{ title: 'Two travellers', size: 16, lineH: 38, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Bend it more',
				chapter: 'explore',
				title: 'More mass, more bending',
				body: [
					'Drag the slider to change the mass. More mass curves spacetime more, and a path passing at the same distance bends more. With no mass, the grid is flat and the path is straight.',
					'Light bends too. Starlight grazing the Sun bends by <b>1.75 arcseconds</b> (about a two-thousandth of a degree), first measured in the 1919 eclipse and many times since. The picture exaggerates the angle hugely.'
				],
				changes: ['~ the grid, back again', '+ mass slider', '~ the path bends with the mass'],
				interact: {
					kind: 'slider',
					controls: [{ key: 'm', label: 'Mass (Suns)', min: 0, max: 3, step: 0.5, value: 1 }]
				},
				scene: bend(1).scene,
				live: (vars) => {
					const m = Math.min(3, Math.max(0, Number(vars.m) || 0));
					return bend(m);
				}
			},
			{
				short: 'Time runs slower low',
				chapter: 'explore',
				title: 'Lower down, time runs slower',
				body: [
					'Curved spacetime means time is curved too: <b>a clock lower down ticks slower than one higher up.</b> A clock 1 km higher gains about 9.4 billionths of a second (9.4 ns) a day.',
					'Tiny, but real: in 2010, atomic clocks measured the difference for a height change of just 33 cm. And for slow things like a falling apple, nearly all of their fall comes from this warping of time, not of space.'
				],
				changes: ['− the globe', '+ a tower with a clock at the top and the bottom'],
				scene: {
					entities: {
						ground: rect(40, 370, 330, 40, { tone: 'given', fill: 0.35, width: 0 }),
						groundL: text(205, 390, 'Earth', { size: 17 }),
						tower: rect(185, 120, 40, 250, { tone: 'muted', fill: 0.25, width: 2 }),
						...clock('top', 205, 92, 'result'),
						topL: text(232, 92, 'ticks faster', { size: 16, anchor: 'start', tone: 'result' }),
						...clock('bot', 120, 340, 'error'),
						botL: text(120, 300, 'ticks slower', { size: 16, tone: 'error' }),
						hgt: segment(260, 120, 260, 368, { width: 2, dashed: true, arrow: 'both' }),
						hgtL: text(272, 245, '1 km', { size: 16, anchor: 'start' }),
						work: panel(
							420,
							110,
							355,
							[
								'rate difference: $gh/c^2$',
								'$= 9.8 \\times 1000 \\div (9 \\times 10^{16})$',
								'$= 1.1 \\times 10^{-13}$',
								'$\\times\\ 86\\,400$ s a day $\\approx 9.4$ ns'
							],
							{ title: 'Clock 1 km higher', size: 16, lineH: 40, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'GPS',
				chapter: 'explore',
				title: 'Where you meet it: GPS',
				body: [
					'GPS satellites carry atomic clocks 20 200 km up. Being higher, they gain about <b>45 μs a day</b> (general relativity). Their speed slows them by about 7 μs a day (special relativity). Net: about <b>+38 μs a day</b>.',
					'Your phone turns time into distance at 300 m per μs (light’s speed), and 38 μs is the time light takes to travel over 11 km, so uncorrected clocks would soon make positions badly wrong. The satellite clocks are set to tick slightly slow before launch.'
				],
				changes: ['− the tower', '+ Earth and a GPS satellite', '+ bars for the two effects'],
				scene: {
					entities: {
						earth: circle(150, 340, 70, { tone: 'blue', filled: true }),
						earthL: text(150, 340, 'Earth', { size: 17 }),
						sat: rect(138, 72, 24, 16, { tone: 'ink', fill: 0.3, width: 2 }),
						satP1: rect(110, 76, 24, 8, { tone: 'blue', fill: 0.4, width: 1.5 }),
						satP2: rect(166, 76, 24, 8, { tone: 'blue', fill: 0.4, width: 1.5 }),
						up: segment(150, 100, 150, 262, { width: 2, dashed: true, tone: 'muted' }),
						upL: text(162, 180, '20 200 km', { size: 15, anchor: 'start', tone: 'muted' }),
						barT: text(560, 60, 'Satellite clock vs ground, per day', { size: 17 }),
						base: segment(390, BASE, 740, BASE, { width: 2 }),
						...gpsBar('bH', 410, 45, '+45 μs', 'height', 'result'),
						...gpsBar('bS', 525, -7, '−7 μs', 'speed', 'error'),
						...gpsBar('bN', 640, 38, '+38 μs', 'net', 'blue'),
						err: text(565, 395, '38 μs: light travels over 11 km', {
							size: 17,
							tone: 'error',
							bold: true
						})
					}
				}
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'Falling isn’t being pulled. An astronaut in the space station feels weightless, yet gravity up there is still about 90% as strong as on the ground. She and the station are falling freely together, and <b>falling freely, you feel no force at all</b>. What you feel on the ground is the floor pushing you up.',
					'The rubber sheet is only a cartoon of curved space.'
				],
				callout: {
					kind: 'warn',
					text: 'Taken literally, the rubber sheet explains gravity with gravity: the ball only sinks because Earth pulls it down. It also shows only space bending, while near Earth the bending of time does most of the work. And Newton isn’t “wrong”: his pull is an excellent approximation when gravity is weak and speeds are low.'
				},
				changes: ['− Earth and the bars', '+ the rubber sheet, crossed out', '+ a falling cabin'],
				scene: {
					entities: {
						...tag('tagR', 40, 40, 330, 'spacetime is a rubber sheet'),
						...sheet(205, 170, 160, 110, true),
						sheetL: text(205, 360, 'needs gravity to pull the ball down', {
							size: 15,
							tone: 'muted'
						}),
						cab: rect(500, 110, 200, 220, { tone: 'ink', fill: 0.06, width: 2.5 }),
						astro: counter(580, 210, { r: 34, style: 'person', tone: 'blue' }),
						apple: counter(650, 180, { r: 13, style: 'apple', tone: 'error' }),
						fall: segment(735, 140, 735, 300, { width: 3, arrow: 'end', tone: 'muted' }),
						cabL: text(600, 360, 'falling freely: no force felt', {
							size: 16,
							tone: 'result',
							bold: true
						})
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Mass and energy curve spacetime; freely falling things follow the straightest paths through it.</li><li>Curved spacetime includes curved time: clocks lower down tick slower.</li><li>GPS satellite clocks gain about 38 μs a day overall and are corrected for it.</li><li>The rubber sheet is a cartoon: it uses gravity to explain gravity and leaves out time.</li></ul>'
				],
				changes: ['− the sheet and cabin', '+ the curved grid again', '+ the rules'],
				scene: {
					entities: {
						...spacetime(SMALL, 1, { path: true }),
						rules: panel(
							400,
							80,
							375,
							[
								'mass curves spacetime',
								'free fall: straightest path',
								'lower clocks tick slower',
								'GPS: about +38 μs a day',
								'rubber sheet: only a cartoon'
							],
							{ title: 'General relativity', size: 16, lineH: 40, highlight: 1 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'Why do astronauts float inside the space station, about 400 km up?',
				choices: [
					{ text: 'There is no gravity in space' },
					{ text: 'They and the station are falling freely together', correct: true },
					{ text: 'The station’s engines push them up' }
				],
				explain:
					'Gravity there is still about 90% as strong as on the ground; falling freely, along the straightest path through spacetime, nothing pushes on you, so you feel weightless.'
			},
			{
				kind: 'choice',
				question:
					'Two identical atomic clocks, one on a mountain top and one at sea level, are compared after a year. What do they show?',
				choices: [
					{ text: 'Exactly the same time' },
					{ text: 'The sea-level clock is a tiny bit ahead' },
					{ text: 'The mountain clock is a tiny bit ahead', correct: true },
					{ text: 'Whichever clock was set first is ahead' }
				],
				explain:
					'Time runs slower lower down in gravity, so the higher clock gains: by billionths of a second a day, which atomic clocks can measure.'
			},
			{
				kind: 'choice',
				question: 'What is misleading about the rubber-sheet picture of gravity?',
				choices: [
					{
						text: 'The ball sinks only because gravity pulls it, and the sheet leaves out time',
						correct: true
					},
					{ text: 'Mass doesn’t really curve anything' },
					{ text: 'Planets are too light to bend a sheet' }
				],
				explain:
					'The sheet uses a pull to explain the pull, and it shows only space curving, while the curving of time is most of everyday gravity.'
			}
		]
	}
};

/** Two meridians from the equator to the pole, with a traveller on each. */
function meridians(): Entities {
	const out: Entities = {};
	const R = 150;
	const cx = 250;
	const cy = 255;
	[-1, 1].forEach((side, k) => {
		const phi = (side * 28 * Math.PI) / 180;
		const pts: number[] = [];
		for (let i = 0; i <= 20; i++) {
			const lat = ((i / 20) * Math.PI) / 2;
			pts.push(cx + R * Math.cos(lat) * Math.sin(phi), cy - R * Math.sin(lat));
		}
		out[`mer${k}`] = polygon(pts, { open: true, tone: 'error', width: 3 });
		const lat = (55 * Math.PI) / 180;
		out[`walker${k}`] = counter(cx + R * Math.cos(lat) * Math.sin(phi), cy - R * Math.sin(lat), {
			r: 9,
			tone: 'accent'
		});
		out[`start${k}`] = counter(cx + R * Math.sin(phi), cy, { r: 6, tone: 'accent', alpha: 0.4 });
	});
	return out;
}

export default study;
