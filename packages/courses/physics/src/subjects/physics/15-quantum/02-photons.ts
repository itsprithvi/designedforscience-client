import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, plot, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-quantum/02-photons.md
 * No physics kit yet: lasers and mirrors are polygon rects, photons are short
 * wave packets drawn with `plot` on a scene-unit frame (as in
 * photoelectric-effect), the energy bar is a rect on a base segment, and the
 * double-slit screen's landing dots are one `plot` whose points draw each dot
 * as a tiny square (seeded random, so they stay put between views).
 *
 * h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m/s, e = 1.60 × 10⁻¹⁹ C.
 * 650 nm: E = 3.06 × 10⁻¹⁹ J = 1.91 eV, p = 1.02 × 10⁻²⁷ kg·m/s; 1 mW → 3.27 × 10¹⁵ /s.
 * 532 nm, 5 mW: E = 3.74 × 10⁻¹⁹ J (2.34 eV), N = 1.34 × 10¹⁶ /s.
 */

type Entities = Record<string, Entity>;

const H = 6.63e-34;
const C = 3e8;
const E = 1.6e-19;

/** Photon energy in eV for a wavelength in nm. */
const photonEv = (nm: number) => (H * C) / (nm * 1e-9) / E;
const ev = (x: number) => `${x.toFixed(2)} eV`;
/** 4.62 × 10¹⁴ Hz in KaTeX. */
function sci(v: number, unit: string) {
	const k = Math.floor(Math.log10(v));
	const m = v / 10 ** k;
	return `$${m.toFixed(2)} \\times 10^{${k}}$ ${unit}`;
}

/** Colour name and tone for light of a given wavelength (nm). */
function colourOf(nm: number): { name: string; tone: Tone } {
	if (nm > 620) return { name: 'red', tone: 'error' };
	if (nm > 590) return { name: 'orange', tone: 'accent' };
	if (nm > 570) return { name: 'yellow', tone: 'given' };
	if (nm > 495) return { name: 'green', tone: 'result' };
	if (nm >= 450) return { name: 'blue', tone: 'blue' };
	if (nm >= 380) return { name: 'violet', tone: 'unknown' };
	return { name: 'ultraviolet', tone: 'unknown' };
}

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

/**
 * A sine wave from (x0, y0) to (x1, y1): `wl` scene units per wave, amplitude
 * `amp`. With `packet`, the wiggle swells and fades (one photon).
 */
function waveLine(
	x0: number,
	y0: number,
	x1: number,
	y1: number,
	wl: number,
	amp: number,
	packet = false
) {
	const len = Math.hypot(x1 - x0, y1 - y0);
	const ux = (x1 - x0) / len;
	const uy = (y1 - y0) / len;
	const n = Math.max(24, Math.round(len / 2));
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const s = (i / n) * len;
		const env = packet ? Math.sin((Math.PI * i) / n) : 1;
		const off = amp * env * Math.sin((2 * Math.PI * s) / wl);
		pts.push(x0 + ux * s - uy * off, y0 + uy * s + ux * off);
	}
	return pts;
}

/** A laser box with its label underneath. */
function laser(y: number, label: string, prefix = 'laser'): Entities {
	return {
		[prefix]: rect(40, y - 15, 90, 30, { tone: 'muted', fill: 0.8 }),
		[`${prefix}L`]: text(40, y + 38, label, { size: 15, anchor: 'start' })
	};
}

/** `n` photon packets of length `len` along y, from x0 to x1. */
function beam(
	prefix: string,
	nm: number,
	n: number,
	y: number,
	x0: number,
	x1: number,
	len: number,
	scale = 30
): Entities {
	const { tone } = colourOf(nm);
	const out: Entities = {};
	const gap = n === 1 ? 0 : (x1 - x0 - len) / (n - 1);
	for (let i = 0; i < n; i++) {
		const a = x0 + i * gap;
		out[`${prefix}${i}`] = plot(S, waveLine(a, y, a + len, y, nm / scale, 7, true), {
			tone,
			width: 2.5
		});
	}
	return out;
}

// ── step 1: the pointer ─────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...laser(215, 'laser pointer, 1 mW'),
		...beam('b', 650, 6, 215, 140, 545, 50),
		wall: rect(560, 100, 16, 230, { tone: 'muted', fill: 0.5 }),
		wallL: text(568, 82, 'wall', { size: 15, tone: 'muted' }),
		q0: text(680, 140, '650 nm, red', { size: 17, tone: 'error' }),
		q1: text(680, 190, 'how many photons', { size: 17 }),
		q2: text(680, 215, 'each second?', { size: 17 }),
		q3: text(680, 275, '?', { size: 34, tone: 'unknown' })
	};
}

// ── step 2: colour sets energy ──────────────────────────────────────────────
const BASE = 390;
const PER_EV = 60;

function explore(nm: number) {
	const { name, tone } = colourOf(nm);
	const en = photonEv(nm);
	const top = BASE - en * PER_EV;
	const ticks: Entities = {};
	for (let k = 1; k <= 4; k++) {
		const y = BASE - k * PER_EV;
		ticks[`tk${k}`] = segment(502, y, 512, y, { width: 2, tone: 'muted' });
		ticks[`tl${k}`] = text(494, y, `${k} eV`, { size: 14, anchor: 'end', tone: 'muted' });
	}
	return {
		scene: {
			entities: {
				ph: plot(S, waveLine(70, 200, 330, 200, nm / 8, 32, true), { tone, width: 3 }),
				phL: text(200, 270, `${name}, ${nm} nm`, { size: 18, tone }),
				phL2: text(200, 298, nm < 380 ? '(invisible)' : 'one photon', {
					size: 15,
					tone: 'muted'
				}),
				fL: text(200, 120, `$f$ = ${sci(C / (nm * 1e-9), 'Hz')}`, { size: 17 }),
				axis: segment(512, BASE, 512, 130, { width: 1.5, tone: 'muted' }),
				base: segment(490, BASE, 680, BASE, { width: 2 }),
				...ticks,
				bar: rect(530, top, 80, BASE - top, { tone, fill: 0.6 }),
				barL: text(570, top - 20, `$E$ = ${ev(en)}`, { size: 17, tone }),
				barT: text(570, 418, 'photon energy', { size: 15, tone: 'muted' })
			}
		},
		metrics: { lam: `${nm} nm`, E: ev(en), N: '—', p: '—' }
	};
}

// ── step 3: the working ─────────────────────────────────────────────────────
function working(): Entities {
	return {
		work: panel(
			25,
			60,
			420,
			[
				'$E = hf = \\dfrac{hc}{\\lambda}$',
				'$= \\dfrac{(6.63 \\times 10^{-34})(3.00 \\times 10^{8})}{650 \\times 10^{-9}}$',
				'$= 3.06 \\times 10^{-19}$ J',
				'$= 1.91$ eV'
			],
			{ title: 'One red photon, 650 nm', size: 17, lineH: 52, highlight: 3 }
		),
		short: panel(
			465,
			60,
			310,
			[
				'$hc = 1.99 \\times 10^{-25}$ J m',
				'$= 1240$ eV nm',
				'$E \\approx 1240 / \\lambda$',
				'$1240 / 650 = 1.91$ eV'
			],
			{ title: 'A shortcut', size: 17, lineH: 52 }
		),
		units: text(400, 370, 'units: (J s)(m/s) ÷ m = J', { size: 17, tone: 'muted' })
	};
}

// ── step 4: big laser, small pointer ────────────────────────────────────────
function twoLasers(revealed: boolean) {
	const e: Entities = {
		...laser(120, '1 W red laser', 'lasA'),
		...beam('ra', 650, 10, 120, 145, 520, 30, 40),
		...laser(300, '1 mW violet pointer', 'lasB'),
		...beam('va', 400, 3, 300, 145, 520, 40, 40)
	};
	if (revealed) {
		e.a1 = text(655, 105, '1.91 eV each', { size: 17, tone: 'error' });
		e.a2 = text(655, 135, '$3.3 \\times 10^{18}$ per second', { size: 16 });
		e.b1 = text(655, 285, '3.11 eV each', { size: 17, tone: 'unknown' });
		e.b2 = text(655, 315, '$2.0 \\times 10^{15}$ per second', { size: 16 });
	} else {
		e.a1 = text(655, 120, 'each photon: ?', { size: 17, tone: 'unknown' });
		e.b1 = text(655, 300, 'each photon: ?', { size: 17, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: {
			lam: '650 nm and 400 nm',
			E: revealed ? '1.91 eV and 3.11 eV' : '?',
			N: '?',
			p: '?'
		}
	};
}

// ── step 5: counting ────────────────────────────────────────────────────────
const N_RED = '$3.27 \\times 10^{15}$ per second';

function counting(): Entities {
	return {
		...laser(135, 'red pointer, 1 mW'),
		...beam('b', 650, 4, 135, 165, 365, 40),
		box: rect(150, 100, 225, 70, { tone: 'muted', fill: 0, dashed: true }),
		boxL: text(262, 82, 'photons sent out in 1 s', { size: 15, tone: 'muted' }),
		n1: text(210, 260, '3 270 000 000 000 000', { size: 28, tone: 'result' }),
		n2: text(210, 300, 'photons every second', { size: 18 }),
		work: panel(
			420,
			70,
			355,
			[
				'Each second: $P = 1.00 \\times 10^{-3}$ J',
				'One photon: $E = 3.06 \\times 10^{-19}$ J',
				'$N = \\dfrac{P}{E} = \\dfrac{1.00 \\times 10^{-3}}{3.06 \\times 10^{-19}}$',
				'$= 3.27 \\times 10^{15}$ per second'
			],
			{ title: 'Red pointer, 1 mW', size: 16, lineH: 50, highlight: 3 }
		)
	};
}

// ── step 6: momentum ────────────────────────────────────────────────────────
function pushes(): Entities {
	return {
		...laser(170, 'red pointer'),
		pIn: plot(S, waveLine(200, 170, 360, 170, 650 / 30, 9, true), { tone: 'error', width: 2.5 }),
		pInA: segment(364, 170, 394, 170, { arrow: 'end', tone: 'error', width: 2.5 }),
		pOut: plot(S, waveLine(360, 250, 200, 250, 650 / 30, 9, true), {
			tone: 'error',
			width: 2.5
		}),
		pOutA: segment(196, 250, 166, 250, { arrow: 'end', tone: 'error', width: 2.5 }),
		mirror: rect(400, 110, 16, 200, { tone: 'blue', fill: 0.5 }),
		mirrorL: text(408, 90, 'mirror', { size: 15 }),
		push: segment(420, 210, 455, 210, { arrow: 'end', tone: 'accent', width: 3 }),
		pushL: text(438, 185, 'push', { size: 15, tone: 'accent' }),
		eq: text(260, 350, '$p = h/\\lambda$', { size: 28 }),
		work: panel(
			475,
			70,
			300,
			[
				'$p = \\dfrac{E}{c} = \\dfrac{h}{\\lambda}$',
				'650 nm: $1.02 \\times 10^{-27}$ kg·m/s',
				'1 mW beam on a mirror:',
				'$F = 6.7 \\times 10^{-12}$ N'
			],
			{ title: 'Momentum of light', size: 15, lineH: 48 }
		)
	};
}

// ── step 7: one photon at a time ────────────────────────────────────────────
const SCR = { x: 380, y: 70, w: 390, h: 260 };
const MID = SCR.x + SCR.w / 2; // 575

/** Seeded random numbers (mulberry32), so the dots are the same every time. */
function rng(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** Double-slit brightness at u scene units from the centre: fringes 40 apart. */
function brightness(u: number) {
	const t = (Math.PI * u) / 170;
	const env = Math.abs(t) < 1e-9 ? 1 : (Math.sin(t) / t) ** 2;
	return Math.cos((Math.PI * u) / 40) ** 2 * env;
}

/** The first `n` landing spots, as plot points drawing tiny squares. */
const ALL_DOTS: [number, number][] = (() => {
	const r = rng(2026);
	const out: [number, number][] = [];
	while (out.length < 3000) {
		const u = (r() - 0.5) * (SCR.w - 12);
		if (r() < brightness(u)) out.push([MID + u, SCR.y + 8 + r() * (SCR.h - 16)]);
	}
	return out;
})();

function dotPoints(n: number) {
	const pts: number[] = [];
	for (const [x, y] of ALL_DOTS.slice(0, n)) pts.push(x - 1.5, y, x + 1.5, y, x, NaN);
	return pts;
}

const CAPTIONS: Record<number, string> = {
	20: '20 photons: dots land at random',
	300: '300 photons: bands start to show',
	3000: '3000 photons: bright and dark bands'
};

function slits(n: number) {
	return {
		scene: {
			entities: {
				lamp: counter(50, 220, { r: 12, tone: 'error' }),
				lampL: text(50, 255, 'dim light', { size: 14, tone: 'muted' }),
				bar1: rect(170, 80, 10, 125, { tone: 'ink', fill: 0.8 }),
				bar2: rect(170, 213, 10, 14, { tone: 'ink', fill: 0.8 }),
				bar3: rect(170, 235, 10, 125, { tone: 'ink', fill: 0.8 }),
				barL: text(175, 385, 'two slits', { size: 15 }),
				side: segment(300, 80, 300, 360, { width: 4, tone: 'muted' }),
				sideL: text(300, 385, 'screen', { size: 15 }),
				front: rect(SCR.x, SCR.y, SCR.w, SCR.h, { tone: 'muted', fill: 0.08 }),
				frontL: text(MID, 50, 'the screen, seen from the front', { size: 15, tone: 'muted' }),
				dots: plot(S, dotPoints(n), { tone: 'error', width: 3 }),
				cap: text(MID, 365, CAPTIONS[n] ?? '', { size: 17, tone: n >= 3000 ? 'result' : 'ink' })
			}
		},
		metrics: { lam: '650 nm', E: '1.91 eV', N: `${n} landed`, p: '$1.02 \\times 10^{-27}$ kg·m/s' }
	};
}

// ── step 8: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					60,
					365,
					[
						'$E = hc/\\lambda = 3.06 \\times 10^{-19}$ J',
						'$N = \\dfrac{1.00 \\times 10^{-3}}{3.06 \\times 10^{-19}}$',
						'$= 3.27 \\times 10^{15}$ per second'
					],
					{ title: 'Worked: red, 650 nm, 1 mW', size: 17, lineH: 50, highlight: 2 }
				),
				turn: panel(
					410,
					60,
					365,
					revealed
						? [
								'$E = 3.74 \\times 10^{-19}$ J (2.34 eV)',
								'$N = \\dfrac{5.00 \\times 10^{-3}}{3.74 \\times 10^{-19}}$',
								'$= 1.34 \\times 10^{16}$ per second'
							]
						: ['$E = hc/\\lambda = ?$', '$N = P/E = ?$'],
					{ title: 'Your turn: green, 532 nm, 5 mW', size: 17, lineH: 50, highlight: 2 }
				),
				k1: text(400, 330, '$h = 6.63 \\times 10^{-34}$ J s,  $c = 3.00 \\times 10^{8}$ m/s', {
					size: 16,
					w: 700
				}),
				k2: text(400, 365, '5 mW $= 5.00 \\times 10^{-3}$ J each second', { size: 16 })
			}
		},
		metrics: {
			lam: '532 nm',
			E: revealed ? '2.34 eV' : '?',
			N: revealed ? '$1.34 \\times 10^{16}$ per second' : '?',
			p: '—'
		}
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...laser(215, 'red pointer, 1 mW'),
		...beam('b', 650, 4, 215, 145, 380, 45),
		rules: panel(
			420,
			60,
			355,
			[
				'$E = hf = hc/\\lambda$',
				'$E \\approx 1240/\\lambda$ (eV, nm)',
				'$N = P/E$ each second',
				'$p = h/\\lambda$',
				'Travels as a wave, lands as lumps'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'photons',
	title: 'Photons: light comes in lumps, E = hf',
	summary:
		'A tiny laser pointer fires about 3 000 000 000 000 000 lumps of light every second. Work out how big each lump is, how many there are, and why light is both a wave and a stream of particles.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['photoelectric-effect'],
	metrics: [
		{ key: 'lam', label: 'Wavelength' },
		{ key: 'E', label: 'Photon energy' },
		{ key: 'N', label: 'Photons a second' },
		{ key: 'p', label: 'Photon momentum' }
	],
	goals: [
		{
			text: 'Find a photon’s energy from its frequency or wavelength, in joules and in eV',
			step: 3
		},
		{ text: 'Explain why a more powerful source does not make bigger photons', step: 4 },
		{ text: 'Count the photons a source sends out each second: $N = P/E$', step: 5 },
		{ text: 'Find a photon’s momentum, $p = h/\\lambda$', step: 6 },
		{ text: 'Describe how single photons build up an interference pattern', step: 7 }
	],
	steps: [
		{
			short: 'A laser pointer',
			chapter: 'problem',
			title: 'How many lumps of light each second?',
			body: [
				'In the last lesson, light knocked electrons out of a metal one packet at a time. These packets of light are called <b>photons</b>.',
				'A red laser pointer gives out 1 mW of light: one thousandth of a joule each second. Its beam looks smooth and steady. <b>How many photons does it send out each second, and why can’t you see the lumps?</b>'
			],
			callout: {
				kind: 'concept',
				text: '1 mW (milliwatt) $= 1 \\times 10^{-3}$ W $= 1 \\times 10^{-3}$ joules each second.'
			},
			changes: ['+ red laser pointer, 1 mW', '+ beam drawn as photons', '+ the question'],
			metrics: { lam: '650 nm', E: '?', N: '?', p: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Colour sets energy',
			chapter: 'explore',
			title: 'Change the colour of one photon',
			body: [
				'Drag the slider to change the light’s wavelength. Each photon carries energy $E = hf$, where $h = 6.63 \\times 10^{-34}$ J s is Planck’s constant and $f$ is the frequency.',
				'Shorter wavelength means higher frequency, so <b>bluer photons carry more energy</b>. A red photon carries about 1.9 eV; a violet one about 3.1 eV; ultraviolet at 300 nm carries 4.1 eV, enough to damage skin cells.'
			],
			callout: {
				kind: 'concept',
				text: '1 eV (electronvolt) $= 1.60 \\times 10^{-19}$ J, the energy an electron gains crossing 1 V.'
			},
			changes: ['− laser and wall', '+ one photon', '+ energy bar', '+ wavelength slider'],
			metrics: explore(650).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'lam', label: 'Wavelength (nm)', min: 300, max: 750, step: 50, value: 650 }
				]
			},
			scene: explore(650).scene,
			live: (v) => explore(Number(v.lam))
		},
		{
			short: 'Energy of a photon',
			chapter: 'derive',
			title: 'Work out one red photon',
			body: [
				'Light’s speed is $c = f\\lambda$, so $f = c/\\lambda$ and <b>$E = hf = \\dfrac{hc}{\\lambda}$</b>. The units work: J s times m/s, divided by m, leaves J.',
				'For 650 nm: $E = 3.06 \\times 10^{-19}$ J. Divide by $1.60 \\times 10^{-19}$ J per eV to get 1.91 eV.'
			],
			callout: {
				kind: 'tip',
				text: 'With $\\lambda$ in nm, $E \\approx \\dfrac{1240}{\\lambda}$ eV. Violet, 400 nm: $1240/400 = 3.1$ eV.'
			},
			changes: ['− photon and bar', '+ working for one red photon', '+ the 1240 shortcut'],
			metrics: { lam: '650 nm', E: '1.91 eV', N: '?', p: '?' },
			scene: { entities: working() }
		},
		{
			short: 'Big laser, small pointer',
			chapter: 'predict',
			title: 'Whose photons carry more energy?',
			body: [
				'A 1 W red laser, used for light shows, is 1000 times more powerful than a 1 mW violet pointer. Which one’s photons carry more energy each?'
			],
			revealBody: [
				'<b>The violet pointer’s.</b> Each violet photon carries 3.11 eV; each red one only 1.91 eV. The red laser is more powerful because it sends out about 1600 times as many photons each second.'
			],
			callout: {
				kind: 'warn',
				text: 'A more powerful light does not make bigger photons. Power = (photons each second) × (energy of each). The energy of each photon depends only on its colour.'
			},
			changes: [
				'− panels',
				'+ 1 W red laser and 1 mW violet pointer',
				'~ (after you answer) energy and number of photons for each'
			],
			metrics: twoLasers(false).metrics,
			predict: {
				question: 'Each photon carries more energy from…',
				choices: [
					{
						text: 'the 1 W red laser: it is 1000 times more powerful',
						hint: 'Power counts all the photons together. Each photon’s energy is $hc/\\lambda$, set by the colour alone.'
					},
					{ text: 'the 1 mW violet pointer', correct: true },
					{
						text: 'both the same: a photon is a photon',
						hint: '$E = hc/\\lambda$: a shorter wavelength gives a bigger photon.'
					},
					{
						text: 'neither has photons: lasers make a smooth beam',
						hint: 'All light comes in photons, laser light too.'
					}
				]
			},
			scene: twoLasers(false).scene,
			live: ({ revealed }) => twoLasers(revealed === true)
		},
		{
			short: 'Counting photons',
			chapter: 'derive',
			title: 'Count the photons from the pointer',
			body: [
				'The pointer gives out $1.00 \\times 10^{-3}$ J each second, and each photon carries $3.06 \\times 10^{-19}$ J. So the number each second is <b>$N = \\dfrac{P}{E}$</b> $= 3.27 \\times 10^{15}$.',
				'That is over three thousand million million photons every second. Each one is so small, and they come so fast, that the beam looks smooth. A brighter beam is more photons, not bigger ones.'
			],
			callout: {
				kind: 'insight',
				text: 'Your eyes are close to the limit: in the dark, people can notice a flash of fewer than about 10 photons.'
			},
			changes: [
				'− the two lasers',
				'+ red pointer, with one second of photons boxed',
				'+ the count'
			],
			metrics: { lam: '650 nm', E: '1.91 eV', N: N_RED, p: '?' },
			scene: { entities: counting() }
		},
		{
			short: 'Light pushes',
			chapter: 'insight',
			title: 'Photons carry momentum',
			body: [
				'Light has no mass, but Einstein’s relativity shows that it still carries momentum: a photon of energy $E$ has <b>$p = \\dfrac{E}{c} = \\dfrac{h}{\\lambda}$</b>. A red photon has $1.02 \\times 10^{-27}$ kg·m/s.',
				'When a photon bounces off a mirror, its momentum reverses, so it pushes the mirror. The whole 1 mW beam pushes with $2P/c = 6.7 \\times 10^{-12}$ N: tiny, but measured. In 2010 Japan’s IKAROS spacecraft sailed through space on sunlight pushing a thin sail.'
			],
			callout: {
				kind: 'insight',
				text: 'Keep $p = h/\\lambda$ in mind. The next lesson turns it round and asks: does moving matter have a wavelength?'
			},
			changes: ['− the count', '+ photon bouncing off a mirror', '+ momentum of a photon'],
			metrics: { lam: '650 nm', E: '1.91 eV', N: N_RED, p: '$1.02 \\times 10^{-27}$ kg·m/s' },
			scene: { entities: pushes() }
		},
		{
			short: 'Wave or particle?',
			chapter: 'explore',
			title: 'One photon at a time',
			body: [
				'Make light so dim that photons pass through two narrow slits one at a time. Each photon lands on the screen as <b>one dot</b>, in one place, like a particle.',
				'Now let thousands land. The dots pile up in bright and dark bands: the <b>interference pattern</b> of a wave. Light travels like a wave and arrives in lumps. It is both.'
			],
			callout: {
				kind: 'insight',
				text: 'No one can say where the next photon will land. The wave sets how likely each place is: many land where the wave is strong, none where it cancels.'
			},
			changes: [
				'− mirror and panel',
				'+ two slits and a screen',
				'+ photons landing one at a time',
				'+ switch: 20, 300 or 3000 photons'
			],
			metrics: slits(20).metrics,
			interact: {
				kind: 'toggle',
				key: 'n',
				label: 'Photons landed',
				value: '20',
				options: [
					{ value: '20', label: '20 photons' },
					{ value: '300', label: '300 photons' },
					{ value: '3000', label: '3000 photons' }
				]
			},
			scene: slits(20).scene,
			live: (v) => {
				const n = Number(v.n);
				return slits(n === 300 || n === 3000 ? n : 20);
			}
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'A green laser pointer',
			body: [
				'A green laser pointer gives out 5 mW at 532 nm. Follow the worked example: how many photons does it send out each second? Give your answer in units of $10^{16}$.'
			],
			revealBody: [
				'$E = \\dfrac{(6.63 \\times 10^{-34})(3.00 \\times 10^{8})}{532 \\times 10^{-9}} = 3.74 \\times 10^{-19}$ J.',
				'$N = \\dfrac{5.00 \\times 10^{-3}}{3.74 \\times 10^{-19}} = 1.34 \\times 10^{16}$ photons each second: more than the red pointer, because it is 5 times more powerful, even though each green photon carries more energy.'
			],
			changes: [
				'− slits and screen',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The pointer sends out … × 10¹⁶ photons each second.',
				answer: 1.34,
				tolerance: 0.03,
				hints: [
					{
						values: [0.267, 0.27],
						text: 'That is for 1 mW. This pointer gives out 5 mW: $5.00 \\times 10^{-3}$ J each second.'
					},
					{
						values: [1340, 1337],
						text: 'Change 5 mW into watts first: $5.00 \\times 10^{-3}$ W, not 5 W.'
					}
				],
				otherHint:
					'Find $E = hc/\\lambda$ in joules (use $532 \\times 10^{-9}$ m), then divide $5.00 \\times 10^{-3}$ J by it.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Light comes in <b>photons</b>, each with energy $E = hf = hc/\\lambda$.</li><li>Bluer light has bigger photons. With $\\lambda$ in nm, $E \\approx 1240/\\lambda$ eV.</li><li>A source of power $P$ sends out <b>$N = P/E$</b> photons each second. More power means more photons, not bigger ones.</li><li>A photon carries momentum <b>$p = h/\\lambda$</b>, so light can push.</li><li>Light travels like a wave and arrives in lumps: single photons build up an interference pattern.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if light waves come as particles with $p = h/\\lambda$, could particles such as electrons come as waves?'
			},
			changes: ['− panels', '+ recap card'],
			metrics: { lam: '650 nm', E: '1.91 eV', N: N_RED, p: '$1.02 \\times 10^{-27}$ kg·m/s' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the energy of one photon of violet light, wavelength 400 nm, in eV?',
			answer: 3.1,
			tolerance: 0.02,
			unit: 'eV',
			explain: '$E \\approx 1240/\\lambda = 1240/400 = 3.1$ eV.'
		},
		{
			kind: 'choice',
			question:
				'A red laser and a blue laser each give out 1 mW. Which sends out more photons each second?',
			choices: [
				{ text: 'the blue laser' },
				{ text: 'the red laser', correct: true },
				{ text: 'both the same' },
				{ text: 'neither: lasers send waves, not photons' }
			],
			explain:
				'$N = P/E$. Red photons carry less energy each, so the same power needs more of them.'
		},
		{
			kind: 'choice',
			question: 'Which photon carries the most momentum?',
			choices: [
				{ text: 'radio, wavelength 1 m' },
				{ text: 'red light, 700 nm' },
				{ text: 'X-ray, 0.1 nm', correct: true },
				{ text: 'infrared, 10 μm' }
			],
			explain: '$p = h/\\lambda$: the shortest wavelength carries the most momentum.'
		}
	]
};

export default lesson;
