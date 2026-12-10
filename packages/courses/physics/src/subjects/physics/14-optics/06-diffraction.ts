import type { Entity } from '@dfs/engine';
import {
	angle,
	circle,
	counter,
	panel,
	plot,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-optics/06-diffraction.md
 * No physics kit yet: laser, slide and wall as in youngs-double-slit (rects and a
 * faint polygon beam). The single-slit pattern is a pool of rects (c0, u1…u20,
 * d1…d20, hidden with alpha 0 off the wall) plus a plot of (sin x / x)² along the
 * wall. The round-opening patterns (step 6) are plots of (2J₁(x)/x)², with J₁
 * from its integral. Not to scale: wall pattern 4 units per mm.
 *
 * Red laser 650 nm, a = 0.10 mm, D = 2.0 m → first dark 13 mm, central band 26 mm.
 * Headlights 1.5 m apart, pupil 3.0 mm, 550 nm → θmin 2.24 × 10⁻⁴ rad, 6.7 km.
 */

type Entities = Record<string, Entity>;

const SLX = 240; // slide
const WX = 560; // wall
const MID = 225; // middle of the pattern
const TOP = 40;
const BOT = 410;
const HALF = 180; // bands stay within MID ± HALF
const MM = 4; // scene units per mm on the wall
const NB = 20; // side bands u1…u20, d1…d20

/** "26", "17.3", "5.2" */
const num = (v: number, d = 1) => String(Number(v.toFixed(d)));
/** Distance from the middle to the first dark fringe, mm (650 nm, 2.0 m). */
const y1MM = (aMm: number) => (650e-6 * 2000) / aMm;

// ── Apparatus ───────────────────────────────────────────────────────────────
function laser(show = true): Entities {
	const a = show ? 1 : 0;
	return {
		laser: rect(40, 205, 80, 40, { tone: 'ink', fill: 0.85, width: 2, alpha: a }),
		laserL: text(80, 265, 'red laser', { size: 15, alpha: a })
	};
}

const beam = (show = true): Entities => ({
	beam: polygon([120, 213, 236, 150, 236, 300, 120, 237], {
		tone: 'accent',
		fill: 0.2,
		width: 0,
		alpha: show ? 1 : 0
	})
});

/** The black slide with one slit of drawn height h, centred on MID, and its label. */
function slide(h: number, aMm: number): Entities {
	const top = MID - h / 2;
	const bot = MID + h / 2;
	return {
		sl1: rect(SLX - 4, 50, 8, top - 50, { tone: 'ink', fill: 0.9, width: 1 }),
		sl3: rect(SLX - 4, bot, 8, 400 - bot, { tone: 'ink', fill: 0.9, width: 1 }),
		slL: text(SLX, 32, 'one slit', { size: 15 }),
		aDim: segment(252, top + 3, 252, bot - 3, {
			width: 2,
			arrow: 'both',
			tone: 'muted',
			alpha: h >= 30 ? 1 : 0
		}),
		aL: text(262, MID, `a = ${aMm.toFixed(2)} mm`, { size: 15, anchor: 'start' })
	};
}

const wall = (): Entities => ({
	wall: rect(WX - 4, TOP, 8, BOT - TOP, { tone: 'muted', fill: 0.5, width: 1 }),
	wallL: text(WX, 26, 'wall', { size: 15, tone: 'muted' })
});

const bigD = (): Entities => ({
	DDim: segment(SLX, 422, WX, 422, { width: 2, arrow: 'both', tone: 'muted' }),
	DL: text((SLX + WX) / 2, 404, 'D = 2.0 m', { size: 15 })
});

/** A band from lo to hi (heights above MID), shrunk to leave dark gaps and clipped. */
function band(lo: number, hi: number, keep: number, fill: number, show: boolean) {
	const c = (lo + hi) / 2;
	const half = ((hi - lo) * keep) / 2;
	const a = Math.max(c - half, -HALF);
	const b = Math.min(c + half, HALF);
	const ok = show && b - a >= 2;
	const top = MID - (ok ? b : Math.max(-HALF, Math.min(HALF, c)) + 1);
	const h = ok ? b - a : 2;
	return rect(WX - 14, top, 28, h, { tone: 'accent', fill, width: 1, alpha: ok ? 1 : 0 });
}

/** Single-slit pattern; y1 = first dark fringe in scene units. */
function bands(y1: number, show = true): Entities {
	const e: Entities = { c0: band(-y1, y1, 0.86, 0.85, show) };
	for (let n = 1; n <= NB; n++) {
		const f = Math.max(0.15, 0.45 - 0.08 * (n - 1));
		e[`u${n}`] = band(n * y1, (n + 1) * y1, 0.72, f, show);
		e[`d${n}`] = band(-(n + 1) * y1, -n * y1, 0.72, f, show);
	}
	return e;
}

// Brightness graph: x = brightness (centre = 1), y = height on the wall.
const FI: Frame = {
	x: 600,
	y: TOP,
	w: 160,
	h: BOT - TOP,
	xmin: 0,
	xmax: 1.1,
	ymin: -185,
	ymax: 185
};

function brightness(y1: number, show = true): Entities {
	const a = show ? 1 : 0;
	const pts: number[] = [];
	for (let i = 0; i <= 740; i++) {
		const y = -185 + i / 2;
		const x = (Math.PI * y) / y1;
		pts.push(x === 0 ? 1 : (Math.sin(x) / x) ** 2, y);
	}
	return {
		bright: plot(FI, pts, { tone: 'result', width: 2, alpha: a }),
		brightL: text(680, 26, 'brightness', { size: 14, tone: 'result', alpha: a }),
		sideL: text(680, 424, 'side bands under 5 %', { size: 14, tone: 'muted', alpha: a })
	};
}

const RED_Y1 = 13 * MM; // 52

/** Steps 1–2 and the recap: the red laser and a 0.10 mm slit. */
function setUp(revealed: boolean, withLaser = true): Entities {
	return {
		...laser(withLaser),
		...beam(withLaser),
		...slide(40, 0.1),
		...wall(),
		...bigD(),
		...bands(RED_Y1, revealed),
		...brightness(RED_Y1, revealed),
		...(revealed
			? {
					wDim: segment(530, MID - RED_Y1, 530, MID + RED_Y1, {
						width: 2,
						arrow: 'both',
						tone: 'muted'
					}),
					wL: text(520, MID, '26 mm', { size: 15, anchor: 'end' })
				}
			: { q: text(640, MID, '?', { size: 40, tone: 'unknown' }) })
	};
}

const RED = { lam: '650 nm', a: '0.10 mm', w: '?', th: '?' };

// ── Step 3: pair them up ────────────────────────────────────────────────────
const ZX = 300; // zoomed slit
const ZT = 130; // top edge
const ZB = 322; // bottom edge (192 units: drawn λ = 48)
const ZA = ZB - ZT;
const RAY = 230;

const PAIRS = {
	d0: { k: 0, delta: '$\\Delta = 0$', say: 'all in step', word: 'bright (middle)' },
	d1: {
		k: 1,
		delta: '$\\Delta = \\lambda$',
		say: 'partners differ by $\\tfrac12\\lambda$',
		word: 'all cancel: dark'
	},
	d15: {
		k: 1.5,
		delta: '$\\Delta = 1.5\\lambda$',
		say: 'one third left over',
		word: 'faint side band'
	},
	d2: { k: 2, delta: '$\\Delta = 2\\lambda$', say: 'quarters cancel in pairs', word: 'dark' }
} as const;
type PairKey = keyof typeof PAIRS;

function pairScene(key: PairKey) {
	const c = PAIRS[key];
	const s = (c.k * 48) / ZA; // sin θ
	const co = Math.sqrt(1 - s * s);
	const th = (Math.asin(s) * 180) / Math.PI;
	const show = c.k > 0 ? 1 : 0;
	const e: Entities = {
		zoomL: text(40, 60, 'zoomed in: one slit', { size: 15, anchor: 'start', tone: 'muted' }),
		jaw1: rect(ZX - 4, 50, 8, ZT - 50, { tone: 'ink', fill: 0.9, width: 1 }),
		jaw2: rect(ZX - 4, ZB, 8, 400 - ZB, { tone: 'ink', fill: 0.9, width: 1 }),
		topL: text(280, 186, 'top half', { size: 15, anchor: 'end', tone: 'accent' }),
		botL: text(280, 266, 'bottom half', { size: 15, anchor: 'end', tone: 'blue' })
	};
	[60, 108, 156].forEach((x, i) => {
		e[`inc${i}`] = segment(x, ZT, x, ZB, { tone: 'blue', width: 1.5, alpha: 0.6 });
	});
	for (let i = 0; i < 8; i++) {
		const y = ZT + (ZA * (i + 0.5)) / 8;
		const tone = i < 4 ? 'accent' : 'blue';
		e[`ray${i}`] = segment(ZX, y, ZX + RAY * co, y - RAY * s, { tone, width: 1.5, alpha: 0.7 });
		e[`src${i}`] = counter(ZX, y, { r: 6, tone });
	}
	const fx = ZX + ZA * s * co;
	const fy = ZB - ZA * s * s;
	e.th = angle(ZX, ZB, 0, Math.max(th, 1), { r: 30, label: 'θ', tone: 'ink', alpha: show });
	e.perp = segment(ZX, ZT, fx, fy, { dashed: true, width: 1.5, tone: 'ink', alpha: show });
	e.piece = segment(ZX, ZB, fx, fy, { tone: 'result', width: 6, alpha: show });
	e.pieceL = text((ZX + fx) / 2 + 10, ZB + 22, 'Δ', {
		size: 18,
		tone: 'result',
		alpha: show
	});
	e.horiz = segment(ZX + 4, ZB, ZX + 70, ZB, {
		dashed: true,
		width: 1.5,
		tone: 'muted',
		alpha: show
	});
	e.work = panel(
		552,
		TOP,
		228,
		['top half ↔ bottom half', 'partners are $a/2$ apart', 'partners differ by $\\Delta/2$'],
		{ title: 'Pair them up', size: 15, lineH: 32 }
	);
	e.atD = text(570, 220, c.delta, { size: 18, anchor: 'start' });
	e.atS = text(570, 256, c.say, { size: 15, anchor: 'start' });
	e.atW = text(570, 292, c.word, { size: 18, anchor: 'start', tone: 'result' });
	return { scene: { entities: e }, metrics: RED };
}

// ── Step 4: dark fringes ────────────────────────────────────────────────────
function darkScene(): Entities {
	const py = MID - RED_Y1;
	const th = (Math.atan2(RED_Y1, WX - SLX) * 180) / Math.PI;
	return {
		...slide(40, 0.1),
		...wall(),
		...bands(RED_Y1),
		...bigD(),
		aL: text(262, MID + 26, 'a = 0.10 mm', { size: 15, anchor: 'start' }),
		centre: segment(SLX + 4, MID, WX - 4, MID, { dashed: true, width: 1.5, tone: 'muted' }),
		toDark: segment(SLX, MID, WX, py, { tone: 'accent', width: 2.5 }),
		thM: angle(SLX, MID, 0, th, { r: 110, label: 'θ', tone: 'accent' }),
		yDim: segment(538, MID, 538, py, { width: 2, arrow: 'both', tone: 'muted' }),
		yL: text(528, (MID + py) / 2, 'y₁', { size: 17, anchor: 'end' }),
		work: panel(
			24,
			TOP,
			190,
			[
				'dark: $a\\sin\\theta = n\\lambda$',
				'$n = 1, 2, 3, \\ldots$',
				'tiny θ: $\\sin\\theta \\approx y/D$',
				'$y_n = n\\lambda D/a$'
			],
			{ title: 'One slit', size: 15, lineH: 34, highlight: 0 }
		),
		calc: panel(
			590,
			TOP,
			190,
			[
				'$y_1 = \\frac{\\lambda D}{a}$',
				'$= \\frac{650 \\times 10^{-9} \\times 2.0}{0.10 \\times 10^{-3}}$',
				'$= 13$ mm',
				'width $= 2y_1 = 26$ mm'
			],
			{ title: 'Central band', size: 15, lineH: 34, highlight: 3 }
		)
	};
}

// ── Step 5: narrow the slit ─────────────────────────────────────────────────
function explore(aMm: number) {
	const y1 = y1MM(aMm);
	const w = num(2 * y1);
	return {
		scene: {
			entities: {
				...laser(),
				...beam(),
				...slide(400 * aMm, aMm),
				...wall(),
				...bigD(),
				...bands(y1 * MM),
				...brightness(y1 * MM),
				wT: text(400, 70, `central band = ${w} mm`, { size: 20, tone: 'result' })
			}
		},
		metrics: { lam: '650 nm', a: `${aMm.toFixed(2)} mm`, w: `${w} mm`, th: '?' }
	};
}

// ── Step 6: two stars ───────────────────────────────────────────────────────
/** Bessel J₁ from its integral, J₁(x) = (1/π)∫₀^π cos(τ − x sin τ) dτ. */
function j1(x: number) {
	const N = 80;
	let s = 0;
	for (let i = 0; i < N; i++) {
		const t = (Math.PI * (i + 0.5)) / N;
		s += Math.cos(t - x * Math.sin(t));
	}
	return s / N;
}
/** Round-opening brightness at u units of θmin from the centre. */
const airy = (u: number) => {
	const x = 3.8317 * u;
	return Math.abs(x) < 1e-6 ? 1 : ((2 * j1(x)) / x) ** 2;
};

const FA: Frame = { x: 380, y: 50, w: 380, h: 230, xmin: -3.2, xmax: 3.2, ymin: 0, ymax: 1.75 };

const STARS = {
	far: {
		s: 2,
		px: 120,
		say: 'two separate peaks: two stars',
		sep: 'stars $2\\theta_{\\min}$ apart'
	},
	just: { s: 1, px: 60, say: 'a small dip: just two', sep: 'stars $\\theta_{\\min}$ apart' },
	close: {
		s: 0.5,
		px: 30,
		say: 'one blob: looks like one star',
		sep: 'stars $\\tfrac12\\theta_{\\min}$ apart'
	}
} as const;
type StarKey = keyof typeof STARS;

function curve(f: (u: number) => number) {
	const pts: number[] = [];
	for (let i = 0; i <= 320; i++) {
		const u = -3.2 + i / 50;
		pts.push(u, f(u));
	}
	return pts;
}

function starsScene(key: StarKey) {
	const c = STARS[key];
	const h = c.s / 2;
	const oy = 125;
	const sy1 = oy - c.px / 2;
	const sy2 = oy + c.px / 2;
	const al = (Math.atan2(c.px / 2, 250) * 180) / Math.PI;
	return {
		scene: {
			entities: {
				star1: counter(50, sy1, { r: 8, tone: 'accent' }),
				star2: counter(50, sy2, { r: 8, tone: 'blue' }),
				starL: text(60, 215, 'two stars', { size: 15 }),
				r1: segment(58, sy1, 296, oy, { tone: 'accent', width: 1.5 }),
				r2: segment(58, sy2, 296, oy, { tone: 'blue', width: 1.5 }),
				thS: angle(300, oy, 180 - al, 180 + al, { r: 44, label: 'θ', tone: 'ink' }),
				op1: rect(296, 50, 8, 60, { tone: 'ink', fill: 0.9, width: 1 }),
				op2: rect(296, 140, 8, 60, { tone: 'ink', fill: 0.9, width: 1 }),
				opL: text(300, 30, 'round opening, width a', { size: 15 }),
				brL: text(420, 40, 'brightness', { size: 14, anchor: 'start', tone: 'result' }),
				base: segment(FA.x, 280, FA.x + FA.w, 280, { width: 1.5, tone: 'muted' }),
				baseL: text(570, 298, 'angle on the screen', { size: 14, tone: 'muted' }),
				pA: plot(
					FA,
					curve((u) => airy(u + h)),
					{ tone: 'accent', width: 1.5, dashed: true }
				),
				pB: plot(
					FA,
					curve((u) => airy(u - h)),
					{ tone: 'blue', width: 1.5, dashed: true }
				),
				pSum: plot(
					FA,
					curve((u) => airy(u + h) + airy(u - h)),
					{ tone: 'result', width: 2.5 }
				),
				atS: text(570, 340, c.sep, { size: 15 }),
				atW: text(570, 376, c.say, { size: 18, tone: 'result' }),
				rule: panel(
					20,
					235,
					330,
					[
						'1st dark ring: $\\sin\\theta = 1.22\\lambda/a$',
						'just resolved: each peak sits',
						'on the other’s first dark ring',
						'$\\theta_{\\min} \\approx 1.22\\lambda/a$'
					],
					{ title: 'Round opening', size: 15, lineH: 34, highlight: 3 }
				)
			}
		},
		metrics: { lam: '550 nm', a: '3.0 mm', w: '—', th: '?' }
	};
}

// ── Step 7: two headlights ──────────────────────────────────────────────────
function headlights(revealed: boolean) {
	const EX = 696;
	const EY = 340;
	const al = (Math.atan2(40, EX - 60) * 180) / Math.PI;
	const e: Entities = {
		truck: rect(24, 290, 26, 100, { tone: 'ink', fill: 0.8, width: 1.5 }),
		hl1: counter(60, 300, { r: 9, tone: 'accent' }),
		hl2: counter(60, 380, { r: 9, tone: 'accent' }),
		hlL: text(88, 340, '1.5 m', { size: 15, anchor: 'start' }),
		l1: segment(70, 300, EX, EY, { tone: 'accent', width: 1.5, alpha: 0.6 }),
		l2: segment(70, 380, EX, EY, { tone: 'accent', width: 1.5, alpha: 0.6 }),
		thE: angle(EX, EY, 180 - al, 180 + al, { r: 70, label: 'θ', tone: 'ink' }),
		eye: circle(720, EY, 24, { tone: 'blue' }),
		iris1: segment(698, 322, 698, 334, { tone: 'ink', width: 4 }),
		iris2: segment(698, 346, 698, 358, { tone: 'ink', width: 4 }),
		eyeL: text(720, 384, 'eye', { size: 15 }),
		LDim: segment(60, 425, EX, 425, { width: 2, arrow: 'both', tone: 'muted' }),
		LL: text(390, 409, revealed ? 'L = 6.7 km' : 'L = ? km', {
			size: 15,
			tone: revealed ? 'result' : 'unknown'
		}),
		given: panel(
			24,
			TOP,
			260,
			['pupil $a = 3.0$ mm', 'light $\\lambda = 550$ nm', 'headlights 1.5 m apart'],
			{ title: 'On the highway', size: 15, lineH: 34 }
		)
	};
	if (revealed)
		e.work = panel(
			330,
			30,
			450,
			[
				'$\\theta_{\\min} = \\frac{1.22 \\times 550 \\times 10^{-9}}{3.0 \\times 10^{-3}}$',
				'$= 2.24 \\times 10^{-4}$ rad',
				'$L = 1.5 \\div 2.24 \\times 10^{-4}$',
				'$= 6.7 \\times 10^3$ m $= 6.7$ km'
			],
			{ title: 'Working', size: 15, lineH: 34, highlight: 3 }
		);
	return {
		scene: { entities: e },
		metrics: {
			lam: '550 nm',
			a: '3.0 mm',
			w: '—',
			th: revealed ? '2.24 × 10⁻⁴ rad' : '?'
		}
	};
}

const lesson: LessonInput = {
	id: 'diffraction',
	title: 'Diffraction and the limit of resolution',
	summary:
		'Shine a laser through one narrow slit and the light spreads into a band far wider than the slit. That same spreading decides how far away you can still tell a truck’s two headlights apart.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['youngs-double-slit'],
	metrics: [
		{ key: 'lam', label: 'Wavelength λ' },
		{ key: 'a', label: 'Opening a' },
		{ key: 'w', label: 'Central band' },
		{ key: 'th', label: 'Smallest angle' }
	],
	goals: [
		{
			text: 'Describe the single-slit pattern: a wide bright central band with faint bands either side',
			step: 2
		},
		{
			text: 'Explain the dark fringes by pairing up wavelets from the two halves of the slit',
			step: 3
		},
		{
			text: 'Use $a\\sin\\theta = n\\lambda$ for the dark fringes and find the width of the central band, $2\\lambda D/a$',
			step: 4
		},
		{
			text: 'Explain why a narrower slit spreads light more, and when diffraction matters',
			step: 5
		},
		{
			text: 'Use Rayleigh’s rule $\\theta_{\\min} \\approx 1.22\\lambda/a$ to find the smallest angle an eye or telescope can resolve',
			step: 7
		}
	],
	steps: [
		{
			short: 'One slit',
			chapter: 'problem',
			title: 'What does one narrow slit show?',
			body: [
				'In the lab, the same red laser now shines through a single slit, <b>0.10 mm wide</b>, about the thickness of a hair. The wall is 2.0 m away.',
				'If light went in perfectly straight lines, the wall would show a thin strip of light as narrow as the slit. What do you really see?'
			],
			callout: {
				kind: 'concept',
				text: 'The laser light has wavelength $\\lambda = 650$ nm. We call the width of the slit $a$, to keep $d$ for the gap between two slits.'
			},
			changes: ['+ laser and one slit, 0.10 mm wide', '+ wall 2.0 m away', '+ the question'],
			metrics: RED,
			scene: { entities: setUp(false) }
		},
		{
			short: 'A wide band',
			chapter: 'predict',
			title: 'A thin line, or something else?',
			body: ['The slit is 0.10 mm wide. What lands on the wall?'],
			revealBody: [
				'<b>A wide bright band in the middle, 26 mm across, with much fainter bands on either side</b>, separated by dark gaps. The light has spread out after the slit. This spreading of a wave through an opening is called <b>diffraction</b>.',
				'The central band is twice as wide as the side bands, and far brighter: the brightest side bands have less than 5 % of its brightness.'
			],
			callout: {
				kind: 'insight',
				text: 'The slit is 0.10 mm wide, but the central band is 26 mm wide: 260 times wider. Light does not travel in perfectly straight lines through a narrow gap.'
			},
			changes: [
				'~ (after you answer) − the question',
				'+ central band and side bands',
				'+ brightness graph'
			],
			metrics: RED,
			predict: {
				question: 'On the wall you see…',
				choices: [
					{
						text: 'a thin bright line, as narrow as the slit',
						hint: 'That is what straight rays would give. By Huygens’ principle, every point across the slit sends out wavelets in all forward directions.'
					},
					{
						text: 'evenly spaced stripes, all equally bright, like two slits',
						hint: 'With one slit there is no second slit to interfere with. But the wavelets from different parts of the one slit still add up with signs.'
					},
					{ text: 'a wide bright band with faint bands either side', correct: true }
				]
			},
			scene: { entities: setUp(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: setUp(true) }, metrics: { ...RED, w: '26 mm' } } : {}
		},
		{
			short: 'Pair them up',
			chapter: 'explore',
			title: 'Why are there dark gaps?',
			body: [
				'Use Huygens’ principle: every point across the slit sends out wavelets, all in step. Pick a direction θ and follow the light from each point to a far point on the wall.',
				'Pair each point in the top half with its partner $a/2$ below it, in the bottom half. When the edges differ in path by one whole $\\lambda$, every pair differs by $\\tfrac12\\lambda$: crest meets trough, pair by pair, and <b>the whole slit cancels</b>. That direction is dark.'
			],
			callout: {
				kind: 'concept',
				text: 'Straight ahead ($\\Delta = 0$) all the wavelets arrive in step: the bright middle. At $\\Delta = 1.5\\lambda$, split the slit into three; two thirds cancel, one third is left over: a faint side band. At $\\Delta = 2\\lambda$, split it into quarters that cancel in pairs: dark again.'
			},
			changes: [
				'− laser, wall and labels',
				'+ zoomed-in slit with eight wavelet sources',
				'+ rays at an angle and the path difference',
				'+ angle toggle'
			],
			metrics: RED,
			interact: {
				kind: 'toggle',
				key: 'p',
				label: 'Edge path difference',
				value: 'd1',
				options: [
					{ value: 'd0', label: 'Δ = 0' },
					{ value: 'd1', label: 'Δ = λ' },
					{ value: 'd15', label: 'Δ = 1.5λ' },
					{ value: 'd2', label: 'Δ = 2λ' }
				]
			},
			scene: pairScene('d1').scene,
			live: (v) => pairScene((String(v.p) in PAIRS ? String(v.p) : 'd1') as PairKey)
		},
		{
			short: 'Dark fringes',
			chapter: 'derive',
			title: 'Where are the dark fringes?',
			body: [
				'Step 3 showed the slit goes dark wherever the edges differ by a whole number of wavelengths. The edge path difference is $a\\sin\\theta$, just as $d\\sin\\theta$ was for two slits. So the dark fringes are at $a\\sin\\theta = n\\lambda$, with $n = 1, 2, 3, \\ldots$',
				'The angles are tiny, so as in Young’s experiment $\\sin\\theta \\approx y/D$, and the dark fringes sit at $y_n = n\\lambda D/a$. The first is 13 mm from the middle on each side, so <b>the central band is $2\\lambda D/a = 26$ mm wide</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t mix up the two rules. For two slits, $d\\sin\\theta = n\\lambda$ gives the bright fringes. For one slit, $a\\sin\\theta = n\\lambda$ gives the dark ones. And $n = 0$ is not dark: straight ahead is the brightest place of all.'
			},
			changes: [
				'− the zoomed-in slit',
				'+ side view with the first dark fringe',
				'+ dark-fringe rule',
				'+ central band working'
			],
			metrics: { ...RED, w: '26 mm' },
			scene: { entities: darkScene() }
		},
		{
			short: 'Narrow the slit',
			chapter: 'explore',
			title: 'Narrow the slit and watch the band',
			body: [
				'Drag the slider to change the width of the slit. Watch the central band.',
				'<b>A narrower slit spreads the light more.</b> Halve the slit from 0.10 mm to 0.05 mm and the central band doubles to 52 mm. Open it to 0.50 mm and the band shrinks to 5.2 mm. Smaller gap, wider pattern, the same rule you met with two slits.'
			],
			callout: {
				kind: 'insight',
				text: 'Diffraction is big only when the opening is not much wider than the wavelength. Light’s wavelength is under a thousandth of a millimetre, so a doorway casts a sharp shadow. Sound’s wavelength is about a metre, so it spreads through the doorway: you hear a friend round the corner but can’t see them.'
			},
			changes: ['− the panels and the angle', '+ laser again', '+ slit width slider'],
			metrics: explore(0.1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'a', label: 'Slit width a (mm)', min: 0.05, max: 0.5, step: 0.05, value: 0.1 }
				]
			},
			scene: explore(0.1).scene,
			live: (v) => explore(Math.round(Number(v.a) * 100) / 100)
		},
		{
			short: 'Two stars',
			chapter: 'insight',
			title: 'When do two points blur into one?',
			body: [
				'Light from a star passes through a round opening: the pupil of your eye, or a telescope’s lens. It diffracts, so even a perfect lens makes not a point but a small blurred disc with faint rings around it.',
				'Two stars close together make two overlapping discs. They can just be told apart when the centre of one lands on the first dark ring of the other. This is <b>Rayleigh’s rule</b>: the smallest angle you can resolve is $\\theta_{\\min} \\approx 1.22\\lambda/a$, in radians, where $a$ is the width of the opening.'
			],
			callout: {
				kind: 'concept',
				text: 'The 1.22 comes from the round shape: a round hole’s first dark ring is a little further out than a slit’s first dark fringe. Many books call the width $D$; here $D$ is already the distance to the wall.'
			},
			changes: [
				'− the slit and wall',
				'+ two stars and a round opening',
				'+ their blurred patterns',
				'+ separation toggle'
			],
			metrics: starsScene('just').metrics,
			interact: {
				kind: 'toggle',
				key: 's',
				label: 'Separation',
				value: 'just',
				options: [
					{ value: 'far', label: 'far apart' },
					{ value: 'just', label: 'just resolved' },
					{ value: 'close', label: 'too close' }
				]
			},
			scene: starsScene('just').scene,
			live: (v) => starsScene((String(v.s) in STARS ? String(v.s) : 'just') as StarKey)
		},
		{
			short: 'Two headlights',
			chapter: 'technique',
			title: 'How far away do two headlights merge?',
			body: [
				'At night on a long straight highway, a truck comes towards you. Far away its two headlights look like one light. Your pupil is about 3.0 mm wide, the light about 550 nm, and the headlights 1.5 m apart. How far away, in km, does the truck have to be for them to merge?'
			],
			revealBody: [
				'The smallest angle is $\\theta_{\\min} = 1.22 \\times 550 \\times 10^{-9} \\div 3.0 \\times 10^{-3} = 2.24 \\times 10^{-4}$ rad. For a tiny angle in radians, angle = gap ÷ distance, so $L = 1.5 \\div 2.24 \\times 10^{-4} = 6700$ m: <b>about 6.7 km</b>. Further than that, they blur into one.'
			],
			callout: {
				kind: 'tip',
				text: 'Magnifying a blurred image only gives a bigger blur. To see finer detail you need a wider opening or shorter waves. That is why big telescopes have mirrors metres across, and why electron microscopes, with far shorter waves, see far smaller things.'
			},
			changes: [
				'− the stars and graph',
				'+ headlights and an eye',
				'+ the question',
				'~ (after you answer) the working'
			],
			metrics: headlights(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The headlights merge at … km.',
				answer: 6.7,
				tolerance: 0.1,
				hints: [
					{
						values: [8.2],
						text: 'Remember the 1.22 for a round opening: $\\theta_{\\min} = 1.22\\lambda/a$.'
					}
				],
				otherHint:
					'First find $\\theta_{\\min} = 1.22\\lambda/a$ in radians (change nm and mm to m), then distance = 1.5 m ÷ $\\theta_{\\min}$. Give the answer in km.'
			},
			scene: headlights(false).scene,
			live: ({ revealed }) => headlights(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Light spreading out through an opening is <b>diffraction</b>. One slit gives a wide bright central band with much fainter bands either side.</li><li>Pair up wavelets from the two halves of the slit: where the edges differ by a whole number of wavelengths, everything cancels.</li><li>Dark fringes: $a\\sin\\theta = n\\lambda$ ($n = 1, 2, \\ldots$). The central band is $2\\lambda D/a$ wide, twice the side bands.</li><li>A narrower slit, or longer waves, spread the light more. Diffraction matters when the opening is not much wider than the wavelength.</li><li>A round opening blurs each point into a disc. Two points are just resolved at $\\theta_{\\min} \\approx 1.22\\lambda/a$: wider openings see finer detail.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: thousands of slits side by side. A diffraction grating turns one laser dot into a neat row of dots and splits white light into a rainbow.'
			},
			changes: ['− the headlights', '+ recap card'],
			metrics: { lam: '650 nm', a: '0.10 mm', w: '26 mm', th: '2.24 × 10⁻⁴ rad' },
			scene: {
				entities: {
					...setUp(true, false),
					rules: panel(
						16,
						50,
						208,
						[
							'dark: $a\\sin\\theta = n\\lambda$',
							'band: $2\\lambda D/a$',
							'narrower slit: wider band',
							'$\\theta_{\\min} \\approx 1.22\\lambda/a$'
						],
						{ title: 'Rules', size: 14, lineH: 34 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Light of 500 nm passes through a slit 0.20 mm wide onto a wall 1.0 m away. Width of the central bright band, in mm?',
			answer: 5,
			tolerance: 0.01,
			unit: 'mm',
			explain:
				'Width $= \\frac{2\\lambda D}{a} = \\frac{2 \\times 500 \\times 10^{-9} \\times 1.0}{0.20 \\times 10^{-3}} = 5.0 \\times 10^{-3}$ m.'
		},
		{
			kind: 'choice',
			question: 'You make the single slit narrower. The central bright band…',
			choices: [
				{ text: 'gets narrower' },
				{ text: 'gets wider', correct: true },
				{ text: 'stays the same width' },
				{ text: 'splits into equal fringes' }
			],
			explain:
				'The first dark fringe is at $a\\sin\\theta = \\lambda$: smaller $a$ means a bigger angle, so the light spreads more.'
		},
		{
			kind: 'choice',
			question: 'Why do astronomers build telescopes with very wide mirrors to see fine detail?',
			choices: [
				{
					text: 'A wider opening gives a smaller $\\theta_{\\min}$, so close points are resolved',
					correct: true
				},
				{ text: 'A wider opening makes the image bigger' },
				{ text: 'A wider mirror removes diffraction completely' },
				{ text: 'Wide mirrors shorten the wavelength of the light' }
			],
			explain:
				'$\\theta_{\\min} \\approx 1.22\\lambda/a$: the bigger $a$, the smaller the angle at which two points can be told apart.'
		}
	]
};

export default lesson;
