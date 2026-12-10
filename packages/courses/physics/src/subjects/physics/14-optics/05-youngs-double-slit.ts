import type { Entity } from '@dfs/engine';
import {
	angle,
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
 * Storyboard: curriculum/14-optics/05-youngs-double-slit.md
 * No physics kit yet: the laser is a rect with a faint polygon beam, the slide
 * three rects with gaps, the wall a thin rect, fringes a pool of rects
 * (b0…b28, hidden with alpha 0 off the wall) and the brightness graph a plot
 * of 4cos²(πy/β). Waves (step 3) are plots on scene-unit frames, arcs split
 * by NaN breaks; bright/dark lines are the hyperbolas |S₂P − S₁P| = nλ.
 * Not to scale: slits drawn 120 units apart, wall pattern 8 units per mm.
 *
 * Red laser 650 nm, d = 0.25 mm, D = 2.0 m → β = 5.2 mm. d = 0.125 mm → 10.4 mm.
 * Green laser: d = 0.30 mm, D = 1.5 m, 10 spacings 26.6 mm → λ = 532 nm.
 */

type Entities = Record<string, Entity>;

const SLX = 240; // slide
const WX = 560; // wall
const MID = 225; // middle of the pattern
const TOP = 40;
const BOT = 410;
const HALF = 180; // bars stay within MID ± HALF
const MM = 8; // scene units per mm on the wall
const NB = 14; // bars b0…b28 for n = −14…14

/** "5.2", "10.4", "2.66" */
const num = (v: number, d = 2) => String(Number(v.toFixed(d)));
/** Fringe width in mm. */
const betaMM = (lamNm: number, Dm: number, dMm: number) => (lamNm * 1e-6 * Dm) / dMm;

/** A frame whose data units are scene units, with y measured up from the stage bottom. */
const sceneFrame = (x: number, y: number, w: number, h: number): Frame => ({
	x,
	y,
	w,
	h,
	xmin: x,
	xmax: x + w,
	ymin: 450 - y - h,
	ymax: 450 - y
});
/** Scene point → data point on a sceneFrame. */
const up = (y: number) => 450 - y;

// ── Apparatus ───────────────────────────────────────────────────────────────
function laser(colour: string, show = true): Entities {
	const a = show ? 1 : 0;
	return {
		laser: rect(40, 205, 80, 40, { tone: 'ink', fill: 0.85, width: 2, alpha: a }),
		laserL: text(80, 265, `${colour} laser`, { size: 15, alpha: a })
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

/** The black slide with slits at y1 and y2. */
function slide(y1: number, y2: number, label = true): Entities {
	const g = 8;
	const e: Entities = {
		sl1: rect(SLX - 4, 50, 8, y1 - g - 50, { tone: 'ink', fill: 0.9, width: 1 }),
		sl2: rect(SLX - 4, y1 + g, 8, y2 - y1 - 2 * g, { tone: 'ink', fill: 0.9, width: 1 }),
		sl3: rect(SLX - 4, y2 + g, 8, 400 - y2 - g, { tone: 'ink', fill: 0.9, width: 1 })
	};
	if (label) e.slL = text(SLX, 32, 'two slits', { size: 15 });
	return e;
}

const wall = (): Entities => ({
	wall: rect(WX - 4, TOP, 8, BOT - TOP, { tone: 'muted', fill: 0.5, width: 1 }),
	wallL: text(WX, 26, 'wall', { size: 15, tone: 'muted' })
});

function dLabel(y1: number, y2: number, label: string): Entities {
	return {
		dDim: segment(252, y1 + 6, 252, y2 - 6, { width: 2, arrow: 'both', tone: 'muted' }),
		dL: text(262, (y1 + y2) / 2, label, { size: 15, anchor: 'start' })
	};
}

const bigD = (label: string): Entities => ({
	DDim: segment(SLX, 422, WX, 422, { width: 2, arrow: 'both', tone: 'muted' }),
	DL: text((SLX + WX) / 2, 404, label, { size: 15 })
});

/** Bars on the wall at the given heights above MID (n = −14…14). */
function barsAt(pos: (n: number) => number | null, h: number, show = true): Entities {
	const e: Entities = {};
	for (let n = -NB; n <= NB; n++) {
		const p = pos(n);
		const ok = show && p !== null && Math.abs(p) <= HALF;
		const y = MID - Math.max(-HALF, Math.min(HALF, p ?? 0));
		e[`b${n + NB}`] = rect(WX - 14, y - h / 2, 28, h, {
			tone: 'accent',
			fill: 0.85,
			width: 1,
			alpha: ok ? 1 : 0
		});
	}
	return e;
}

/** Equally spaced fringes, β in scene units. */
const fringes = (bs: number, show = true) =>
	barsAt((n) => n * bs, Math.max(4, Math.min(16, 0.45 * bs)), show);

// Brightness graph: x = brightness (× one slit), y = height on the wall.
const FI: Frame = {
	x: 600,
	y: TOP,
	w: 160,
	h: BOT - TOP,
	xmin: 0,
	xmax: 4.4,
	ymin: -185,
	ymax: 185
};

function brightness(bs: number, show = true): Entities {
	const a = show ? 1 : 0;
	const pts: number[] = [];
	for (let i = 0; i <= 740; i++) {
		const y = -185 + i / 2;
		pts.push(4 * Math.cos((Math.PI * y) / bs) ** 2, y);
	}
	const one = FI.x + FI.w / 4.4;
	return {
		bright: plot(FI, pts, { tone: 'result', width: 2, alpha: a }),
		oneLine: segment(one, TOP, one, BOT, { dashed: true, width: 1.5, tone: 'muted', alpha: a }),
		oneL: text(one, 26, 'one slit', { size: 14, tone: 'muted', alpha: a }),
		fourL: text(FI.x + (4 * FI.w) / 4.4, 26, '4 ×', { size: 14, tone: 'result', alpha: a }),
		brightL: text(680, 424, 'brightness', { size: 14, tone: 'result', alpha: a })
	};
}

const RED_BS = 5.2 * MM; // 41.6
const S1Y = 165;
const S2Y = 285;

/** Steps 1–2 and the recap: the red laser set-up. */
function redSetUp(revealed: boolean): Entities {
	return {
		...laser('red'),
		...beam(),
		...slide(S1Y, S2Y),
		...wall(),
		...dLabel(S1Y, S2Y, 'd = 0.25 mm'),
		...bigD('D = 2.0 m'),
		...fringes(RED_BS, revealed),
		...brightness(RED_BS, revealed),
		...(revealed ? {} : { q: text(620, MID, '?', { size: 40, tone: 'unknown' }) })
	};
}

// ── Step 3: waves from two slits ────────────────────────────────────────────
const LAM = 16; // drawn wavelength
const AH = (S2Y - S1Y) / 2; // 60, half the slit gap
const FW = sceneFrame(SLX + 4, TOP, WX - 4 - SLX - 4, BOT - TOP);
const FP = sceneFrame(128, 140, 108, 170);
const LW = WX - SLX; // 320, slide to wall

/** Height above MID of the line where S₂P − S₁P = nλ, at distance x past the slide. */
function hyper(n: number, x: number) {
	const A = (n * LAM) / 2;
	if (A === 0) return 0;
	const B2 = AH * AH - A * A;
	return Math.sign(A) * Math.abs(A) * Math.sqrt(1 + (x * x) / B2);
}

function crests(cy: number, t: number) {
	const pts: number[] = [];
	for (let k = 0; k < 27; k++) {
		const r = (k + t) * LAM;
		for (let i = 0; i <= 36; i++) {
			const a = -Math.PI / 2 + (Math.PI * i) / 36;
			pts.push(SLX + r * Math.cos(a), up(cy - r * Math.sin(a)));
		}
		pts.push(SLX, NaN);
	}
	return pts;
}

function incoming(t: number) {
	const pts: number[] = [];
	for (let k = 1; k <= 8; k++) {
		const x = SLX - (k - t) * LAM;
		pts.push(x, up(150), x, up(300), x, NaN);
	}
	return pts;
}

const lineOf = (n: number) => {
	const pts: number[] = [];
	for (let i = 0; i <= 60; i++) {
		const x = 4 + ((LW - 4) * i) / 60;
		pts.push(SLX + x, up(MID - hyper(n, x)));
	}
	return pts;
};

function waves(t: number) {
	const lines: Entities = {};
	[-3, -2, -1, 0, 1, 2, 3].forEach((n, i) => {
		lines[`br${i}`] = plot(FW, lineOf(n), { tone: 'result', width: 2.5 });
	});
	[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].forEach((n, i) => {
		lines[`dk${i}`] = plot(FW, lineOf(n), { tone: 'muted', width: 1.5, dashed: true });
	});
	return {
		scene: {
			entities: {
				...laser('red'),
				...beam(false),
				...slide(S1Y, S2Y),
				...wall(),
				inc: plot(FP, incoming(t), { tone: 'blue', width: 1.5, alpha: 0.6 }),
				cr1: plot(FW, crests(S1Y, t), { tone: 'blue', width: 1.2, alpha: 0.45 }),
				cr2: plot(FW, crests(S2Y, t), { tone: 'blue', width: 1.2, alpha: 0.45 }),
				...lines,
				...barsAt((n) => (Math.abs(n) <= 3 ? hyper(n, LW) : null), 12),
				kCrest: segment(586, 70, 616, 70, { tone: 'blue', width: 1.5 }),
				kCrestL: text(624, 70, 'crest of a wave', { size: 15, anchor: 'start' }),
				kBright: segment(586, 120, 616, 120, { tone: 'result', width: 3 }),
				kBrightL: text(624, 120, 'bright line', { size: 15, anchor: 'start', tone: 'result' }),
				kBright2: text(624, 144, '(crest meets crest)', {
					size: 14,
					anchor: 'start',
					tone: 'muted'
				}),
				kDark: segment(586, 190, 616, 190, { tone: 'muted', width: 2, dashed: true }),
				kDarkL: text(624, 190, 'dark line', { size: 15, anchor: 'start' }),
				kDark2: text(624, 214, '(crest meets trough)', {
					size: 14,
					anchor: 'start',
					tone: 'muted'
				}),
				clock: text(680, 300, `time = ${num(t, 3)} periods`, { size: 17 })
			}
		},
		metrics: { lam: '650 nm', d: '0.25 mm', D: '2.0 m', beta: '?' }
	};
}

// ── Steps 4–5: path difference ──────────────────────────────────────────────
const PATHS = {
	mid: { n: 0, delta: '$\\Delta = 0$', word: 'bright' },
	dark: { n: 0.5, delta: '$\\Delta = \\tfrac12\\lambda$', word: 'dark' },
	b1: { n: 1, delta: '$\\Delta = 1\\lambda$', word: 'bright' },
	b2: { n: 2, delta: '$\\Delta = 2\\lambda$', word: 'bright' }
} as const;
type PathKey = keyof typeof PATHS;

const sLabels = (): Entities => ({
	s1L: text(252, S1Y - 18, 'S₁', { size: 16, anchor: 'start' }),
	s2L: text(228, S2Y + 20, 'S₂', { size: 16, anchor: 'end' })
});

/** P at n fringe widths up the wall, with both paths and the Δ construction. */
function pathPicture(n: number): Entities {
	const py = MID - n * RED_BS;
	const ux = WX - SLX;
	const uy = py - S2Y;
	const len = Math.hypot(ux, uy);
	const [dx, dy] = [ux / len, uy / len];
	// Foot of the perpendicular from S₁ onto S₂P: Δ = (S₁ − S₂)·u.
	const delta = (S1Y - S2Y) * dy;
	const fx = SLX + delta * dx;
	const fy = S2Y + delta * dy;
	const th = (Math.atan2(S2Y - py, ux) * 180) / Math.PI;
	const show = n > 0 ? 1 : 0;
	return {
		centre: segment(SLX, MID, WX, MID, { dashed: true, width: 1.5, tone: 'muted' }),
		path1: segment(SLX, S1Y, WX, py, { tone: 'accent', width: 2.5 }),
		path2: segment(SLX, S2Y, WX, py, { tone: 'blue', width: 2.5 }),
		perp: segment(SLX, S1Y, fx, fy, { dashed: true, width: 1.5, tone: 'ink', alpha: show }),
		piece: segment(SLX, S2Y, fx, fy, { tone: 'result', width: 6, alpha: show }),
		pieceL: text((SLX + fx) / 2 + 14, (S2Y + fy) / 2 + 16, 'Δ', {
			size: 18,
			tone: 'result',
			alpha: show
		}),
		thS2: angle(SLX, S2Y, 0, th, { r: 44, label: 'θ', tone: 'accent', alpha: show }),
		pt: counter(WX, py, { r: 7, tone: 'accent' }),
		ptL: text(574, py - 12, 'P', { size: 16, tone: 'accent', anchor: 'start' })
	};
}

function pathScene(key: PathKey) {
	const c = PATHS[key];
	return {
		scene: {
			entities: {
				...slide(S1Y, S2Y),
				...wall(),
				...fringes(RED_BS),
				...sLabels(),
				...pathPicture(c.n),
				work: panel(
					24,
					TOP,
					190,
					[
						'S₂P − S₁P $= \\Delta$',
						'$\\Delta = d\\sin\\theta$',
						'bright: $\\Delta = n\\lambda$',
						'dark: $\\Delta = (n + \\tfrac12)\\lambda$'
					],
					{ title: 'Path difference', size: 15, lineH: 34, highlight: 1 }
				),
				atP: text(610, 150, 'At P:', { size: 17, anchor: 'start' }),
				atD: text(610, 186, c.delta, { size: 18, anchor: 'start' }),
				atW: text(610, 222, c.word, { size: 20, anchor: 'start', tone: 'result' })
			}
		},
		metrics: { lam: '650 nm', d: '0.25 mm', D: '2.0 m', beta: '?' }
	};
}

function widthScene(): Entities {
	const py = MID - RED_BS;
	const th = (Math.atan2(MID - py, WX - SLX) * 180) / Math.PI;
	return {
		...slide(S1Y, S2Y),
		...wall(),
		...fringes(RED_BS),
		...sLabels(),
		...pathPicture(1),
		mp: segment(SLX, MID, WX, py, { dashed: true, width: 1.5, tone: 'ink' }),
		thM: angle(SLX, MID, 0, th, { r: 80, label: 'θ', tone: 'ink' }),
		yDim: segment(538, MID, 538, py, { width: 2, arrow: 'both', tone: 'muted' }),
		yL: text(528, (MID + py) / 2, 'y', { size: 17, anchor: 'end' }),
		...bigD('D = 2.0 m'),
		work: panel(
			24,
			TOP,
			190,
			[
				'$\\sin\\theta = \\Delta/d$',
				'$\\tan\\theta = y/D$',
				'tiny θ: $\\sin\\theta \\approx \\tan\\theta$',
				'bright: $d\\,y/D = n\\lambda$',
				'$y_n = n\\lambda D/d$'
			],
			{ title: 'Small angles', size: 15, lineH: 34, highlight: 4 }
		),
		calc: panel(
			590,
			TOP,
			190,
			[
				'$\\beta = \\frac{\\lambda D}{d}$',
				'$= \\frac{650 \\times 10^{-9} \\times 2.0}{0.25 \\times 10^{-3}}$',
				'$= 5.2 \\times 10^{-3}$ m',
				'$= 5.2$ mm'
			],
			{ title: 'Fringe width', size: 15, lineH: 34, highlight: 3 }
		)
	};
}

// ── Step 6: closer slits ────────────────────────────────────────────────────
function closer(revealed: boolean) {
	const bs = 10.4 * MM;
	return {
		scene: {
			entities: {
				...laser('red'),
				...beam(),
				...slide(195, 255),
				...wall(),
				...dLabel(195, 255, 'd = 0.125 mm'),
				...bigD('D = 2.0 m'),
				...fringes(bs, revealed),
				...brightness(bs, revealed),
				...(revealed
					? { betaT: text(400, 70, 'β = 10.4 mm', { size: 20, tone: 'result' }) }
					: { q: text(620, MID, '?', { size: 40, tone: 'unknown' }) })
			}
		},
		metrics: { lam: '650 nm', d: '0.125 mm', D: '2.0 m', beta: revealed ? '10.4 mm' : '?' }
	};
}

// ── Step 7: colour and distance ─────────────────────────────────────────────
const colourOf = (nm: number) =>
	nm < 440
		? 'violet'
		: nm < 490
			? 'blue'
			: nm < 570
				? 'green'
				: nm < 590
					? 'yellow'
					: nm < 620
						? 'orange'
						: 'red';

function explore(nm: number, Dm: number) {
	const b = betaMM(nm, Dm, 0.25);
	const bs = b * MM;
	return {
		scene: {
			entities: {
				...laser(colourOf(nm)),
				...beam(),
				...slide(S1Y, S2Y),
				...wall(),
				...dLabel(S1Y, S2Y, 'd = 0.25 mm'),
				...bigD(`D = ${Dm.toFixed(1)} m`),
				...fringes(bs),
				...brightness(bs),
				betaT: text(400, 70, `β = ${num(b, 1)} mm`, { size: 20, tone: 'result' })
			}
		},
		metrics: { lam: `${nm} nm`, d: '0.25 mm', D: `${Dm.toFixed(1)} m`, beta: `${num(b, 1)} mm` }
	};
}

// ── Step 8: measure λ ───────────────────────────────────────────────────────
function measure(revealed: boolean) {
	const bs = 2.66 * MM;
	const lines = ['$d = 0.30$ mm, $D = 1.5$ m', '10 spacings: 26.6 mm'];
	if (revealed)
		lines.push(
			'$\\beta = 26.6 \\div 10 = 2.66$ mm',
			'$\\lambda = \\beta d / D$',
			'$\\beta d = 7.98 \\times 10^{-7}$ m²',
			'$\\lambda = 5.32 \\times 10^{-7}$ m',
			'$= 532$ nm'
		);
	return {
		scene: {
			entities: {
				...laser('green', false),
				...beam(false),
				...slide(S1Y, S2Y),
				...wall(),
				...dLabel(S1Y, S2Y, 'd = 0.30 mm'),
				...bigD('D = 1.5 m'),
				...fringes(bs),
				...brightness(bs),
				tenDim: segment(530, MID + 5 * bs, 530, MID - 5 * bs, {
					width: 2,
					arrow: 'both',
					tone: 'muted'
				}),
				tenL: text(520, MID - 13, '10 spacings', { size: 15, anchor: 'end' }),
				tenL2: text(520, MID + 13, '= 26.6 mm', { size: 15, anchor: 'end' }),
				work: panel(16, 50, 208, lines, {
					title: 'Green laser',
					size: 14,
					lineH: 32,
					...(revealed ? { highlight: 6 } : {})
				})
			}
		},
		metrics: { lam: revealed ? '532 nm' : '?', d: '0.30 mm', D: '1.5 m', beta: '2.66 mm' }
	};
}

const RED = { lam: '650 nm', d: '0.25 mm', D: '2.0 m', beta: '?' };

const lesson: LessonInput = {
	id: 'youngs-double-slit',
	title: 'Young’s double slit',
	summary:
		'Shine a laser through two slits and the wall shows not two lines but a whole row of stripes. Use them to measure a wave far too small to see.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['huygens-principle', 'superposition'],
	metrics: [
		{ key: 'lam', label: 'Wavelength λ' },
		{ key: 'd', label: 'Slit gap d' },
		{ key: 'D', label: 'To the wall D' },
		{ key: 'beta', label: 'Fringe width β' }
	],
	goals: [
		{
			text: 'Describe what two slits make on a wall: equally spaced bright and dark fringes',
			step: 2
		},
		{ text: 'Explain the fringes with wavelets from two slits that stay in step', step: 3 },
		{
			text: 'Show that the path difference to a point on the wall is $\\Delta = d\\sin\\theta$',
			step: 4
		},
		{ text: 'Derive and use the fringe width $\\beta = \\lambda D/d$', step: 5 },
		{ text: 'Measure the wavelength of light from a fringe pattern', step: 8 }
	],
	steps: [
		{
			short: 'Two slits',
			chapter: 'problem',
			title: 'What will two slits show on the wall?',
			body: [
				'In a school lab, a red laser shines on a glass slide painted black, with two thin slits scratched in it <b>0.25 mm apart</b>. The light lands on a wall 2.0 m away.',
				'Light travels in straight lines, so you might expect two bright lines on the wall, one behind each slit. What do you really see?'
			],
			callout: {
				kind: 'concept',
				text: 'The laser makes light of one wavelength, $\\lambda = 650$ nm (a nanometre is a billionth of a metre). The drawing is not to scale: the real slits are far closer together than they look.'
			},
			changes: ['+ laser and two slits, 0.25 mm apart', '+ wall 2.0 m away', '+ the question'],
			metrics: RED,
			scene: { entities: redSetUp(false) }
		},
		{
			short: 'Stripes',
			chapter: 'predict',
			title: 'Two lines, or something else?',
			body: ['The light from each slit lands on the same wall. What pattern appears?'],
			revealBody: [
				'<b>A row of evenly spaced bright and dark stripes</b>, called <b>interference fringes</b>. The middle of the pattern, straight ahead of the gap between the slits, is bright.',
				'Cover one slit and the stripes vanish: you get one smooth, fainter patch. The stripes need both slits.'
			],
			callout: {
				kind: 'warn',
				text: 'The dark fringes are not light destroyed. The light missing there turns up in the bright fringes: double the wave height means four times the brightness ($2^2 = 4$), so they are four times as bright as one slit alone.'
			},
			changes: [
				'~ (after you answer) − the question',
				'+ bright and dark fringes on the wall',
				'+ brightness graph'
			],
			metrics: RED,
			predict: {
				question: 'On the wall you see…',
				choices: [
					{
						text: 'two bright lines, one behind each slit',
						hint: 'That is what straight rays would give. But light spreads out from a narrow slit (Huygens’ wavelets), so the light from the two slits overlaps on the wall.'
					},
					{
						text: 'one bright patch, twice as bright as one slit',
						hint: 'Where waves overlap they add with signs. In some places a crest from one slit meets a trough from the other.'
					},
					{ text: 'a row of bright and dark stripes', correct: true }
				]
			},
			scene: { entities: redSetUp(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: redSetUp(true) } } : {})
		},
		{
			short: 'Waves from two slits',
			chapter: 'explore',
			title: 'Where crest meets crest',
			body: [
				'Why stripes? Here is the space between the slits and the wall, with the waves drawn hugely bigger. The laser’s wavefronts reach both slits at the same moment, so by Huygens’ principle each slit becomes a new source, sending out wavelets <b>in step</b>.',
				'Each circle is a crest. Drag the time: the crests move outward, but the places where crest meets crest stay put. Along these <b>bright lines</b> the waves always add; along the dashed <b>dark lines</b>, crest always meets trough. It is the hall of loudspeakers from Superposition, made with light.'
			],
			callout: {
				kind: 'insight',
				text: 'This works only because both slits are lit by the same laser, so they stay in step: they are <b>coherent sources</b>. Two separate bulbs change their timing at random, far too fast to see, and the stripes would blur away.'
			},
			changes: [
				'− beam, labels and graph',
				'+ wavefronts from each slit',
				'+ bright and dark lines',
				'+ time slider'
			],
			metrics: waves(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (periods)', min: 0, max: 1, step: 0.125, value: 0 }]
			},
			scene: waves(0).scene,
			live: (v) => waves(Number(v.t))
		},
		{
			short: 'Path difference',
			chapter: 'derive',
			title: 'How much further from one slit?',
			body: [
				'Pick a point P on the wall. Its light comes from both slits, but the path from S₂ is a little longer. The extra length is the <b>path difference</b> $\\Delta$.',
				'The wall is very far away, so the two paths are almost parallel. Then the extra piece is one side of a tiny right-angled triangle at the slits, with the slit gap $d$ as its longest side: $\\Delta = d\\sin\\theta$, where $\\theta$ is the angle up from the middle.'
			],
			callout: {
				kind: 'concept',
				text: 'From Superposition: bright where $\\Delta = n\\lambda$, dark where $\\Delta = (n + \\tfrac12)\\lambda$. So the bright fringes sit at the angles where $d\\sin\\theta = n\\lambda$ ($n = 0, 1, 2, \\ldots$).'
			},
			changes: [
				'− waves and laser',
				'+ point P and its two paths',
				'+ path difference working',
				'+ P toggle'
			],
			metrics: pathScene('b1').metrics,
			interact: {
				kind: 'toggle',
				key: 'p',
				label: 'Point P',
				value: 'b1',
				options: [
					{ value: 'mid', label: 'middle' },
					{ value: 'dark', label: '1st dark' },
					{ value: 'b1', label: '1st bright' },
					{ value: 'b2', label: '2nd bright' }
				]
			},
			scene: pathScene('b1').scene,
			live: (v) => pathScene((String(v.p) in PATHS ? String(v.p) : 'b1') as PathKey)
		},
		{
			short: 'Fringe width',
			chapter: 'derive',
			title: 'How far apart are the fringes?',
			body: [
				'Now find where the bright fringes land. The big triangle from the slits to P gives $\\tan\\theta = y/D$, where $y$ is P’s height above the middle of the pattern. The angles are tiny: the first bright fringe is only 0.15° from the middle, and for tiny angles $\\sin\\theta$ and $\\tan\\theta$ are almost equal.',
				'So $d\\,y/D = n\\lambda$, and the $n$th bright fringe is at $y_n = n\\lambda D/d$. Neighbouring fringes are all the same distance apart, the <b>fringe width</b> $\\beta = \\lambda D/d$. For the red laser, $\\beta = 5.2$ mm.'
			],
			callout: {
				kind: 'tip',
				text: 'Check the units: m × m ÷ m = m. And check with the angle: $\\tan 0.149° \\times 2.0$ m $= 0.0052$ m $= 5.2$ mm.'
			},
			changes: [
				'− the toggle',
				'+ the big triangle, y and D',
				'~ small-angle working',
				'+ fringe width panel'
			],
			metrics: { ...RED, beta: '5.2 mm' },
			scene: { entities: widthScene() }
		},
		{
			short: 'Closer slits',
			chapter: 'predict',
			title: 'Move the slits closer together',
			body: [
				'A new slide has its two slits half as far apart: $d = 0.125$ mm. Same laser, same wall. What happens to the fringes?'
			],
			revealBody: [
				'<b>They spread out to twice the spacing: $\\beta = 10.4$ mm.</b> With the slits closer, the path difference $d\\sin\\theta$ grows more slowly, so you must go to a bigger angle before it reaches one whole wavelength.'
			],
			callout: {
				kind: 'insight',
				text: 'Smaller gap, wider pattern. This “smaller makes wider” rule comes back in the next lesson, where a narrower single slit spreads light more.'
			},
			changes: [
				'− the triangles and panels',
				'+ laser again',
				'~ slits half as far apart',
				'~ (after you answer) wider fringes'
			],
			metrics: closer(false).metrics,
			predict: {
				question: 'With the slits closer together, the fringes are…',
				choices: [
					{
						text: 'closer together',
						hint: 'Look at $\\beta = \\lambda D/d$: $d$ is on the bottom, so a smaller $d$ gives a bigger $\\beta$.'
					},
					{ text: 'twice as far apart', correct: true },
					{
						text: 'the same: only the colour sets the spacing',
						hint: 'Colour matters, but so does the gap: with closer slits the path difference grows more slowly as you move up the wall.'
					}
				]
			},
			scene: closer(false).scene,
			live: ({ revealed }) => closer(revealed === true)
		},
		{
			short: 'Colour and distance',
			chapter: 'explore',
			title: 'Change the colour and the wall',
			body: [
				'Back to slits 0.25 mm apart. Now change the laser’s colour and move the wall. Watch the fringe width.',
				'Longer wavelengths (red) give wider fringes than shorter ones (violet), and a wall further away spreads them out too: <b>$\\beta$ grows with both $\\lambda$ and $D$</b>. At 400 nm and 1.0 m the fringes are only 1.6 mm apart; at 700 nm and 3.0 m, 8.4 mm.'
			],
			callout: {
				kind: 'tip',
				text: 'That is why white light through two slits gives a white central fringe with coloured edges on the others: each colour makes its own fringes, and the violet ones sit closest to the middle.'
			},
			changes: ['~ slits back to 0.25 mm', '+ wavelength and distance sliders'],
			metrics: explore(650, 2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'lam', label: 'Wavelength (nm)', min: 400, max: 700, step: 10, value: 650 },
					{ key: 'D', label: 'Distance to wall D (m)', min: 1, max: 3, step: 0.5, value: 2 }
				]
			},
			scene: explore(650, 2).scene,
			live: (v) => explore(Number(v.lam), Number(v.D))
		},
		{
			short: 'Measure λ',
			chapter: 'technique',
			title: 'Measure the wavelength of a green laser',
			body: [
				'Turn the formula round and the fringes become a ruler for light: $\\lambda = \\beta d/D$. A green laser shines through slits 0.30 mm apart onto a wall 1.5 m away. Ten fringe spacings measure 26.6 mm. What is the wavelength, in nm?'
			],
			revealBody: [
				'One spacing is $\\beta = 26.6 \\div 10 = 2.66$ mm. Then $\\lambda = \\frac{2.66 \\times 10^{-3} \\times 0.30 \\times 10^{-3}}{1.5} = 5.32 \\times 10^{-7}$ m, which is <b>532 nm</b>. Measuring ten spacings and dividing makes the small error of your ruler ten times smaller.'
			],
			callout: {
				kind: 'tip',
				text: 'Young did this around 1801 and used it to work out the wavelengths of the colours of sunlight, all less than a thousandth of a millimetre.'
			},
			changes: [
				'− laser',
				'~ green light, new slits and wall',
				'+ ten spacings measured',
				'~ (after you answer) the working'
			],
			metrics: measure(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The wavelength is … nm.',
				answer: 532,
				tolerance: 2,
				hints: [
					{
						values: [5320],
						text: '26.6 mm is ten spacings. Divide by 10 first to get one fringe width.'
					}
				],
				otherHint:
					'Find $\\beta = 26.6 \\div 10$ mm, change mm to m, then $\\lambda = \\beta d/D$. Give the answer in nm ($10^{-9}$ m).'
			},
			scene: measure(false).scene,
			live: ({ revealed }) => measure(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Light through two slits makes <b>interference fringes</b>: equally spaced bright and dark stripes, bright in the middle.</li><li>Each slit sends out wavelets in step (coherent sources); where they arrive in step it is bright, out of step it is dark.</li><li>The path difference to a point on the wall is $\\Delta = d\\sin\\theta$. Bright: $d\\sin\\theta = n\\lambda$. Dark: $d\\sin\\theta = (n + \\tfrac12)\\lambda$.</li><li>For a far wall, fringes are $\\beta = \\lambda D/d$ apart: wider for longer waves, a further wall or closer slits.</li><li>Measure $\\beta$, $d$ and $D$ and you get the wavelength: $\\lambda = \\beta d/D$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what does one slit do on its own? Its light spreads out too, and that spreading limits how sharp any camera, telescope or eye can be.'
			},
			changes: ['− the green laser', '+ recap card'],
			metrics: { ...RED, beta: '5.2 mm' },
			scene: {
				entities: {
					...laser('red', false),
					...beam(false),
					...slide(S1Y, S2Y),
					...wall(),
					...dLabel(S1Y, S2Y, 'd = 0.25 mm'),
					...bigD('D = 2.0 m'),
					...fringes(RED_BS),
					...brightness(RED_BS),
					rules: panel(
						16,
						50,
						208,
						[
							'bright: $d\\sin\\theta = n\\lambda$',
							'dark: $d\\sin\\theta = (n + \\tfrac12)\\lambda$',
							'$\\beta = \\lambda D/d$',
							'$\\lambda = \\beta d/D$',
							'needs coherent slits'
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
				'Light of wavelength 600 nm passes through two slits 0.30 mm apart onto a wall 1.5 m away. Fringe spacing, in mm?',
			answer: 3,
			tolerance: 0.01,
			unit: 'mm',
			explain:
				'$\\beta = \\frac{\\lambda D}{d} = \\frac{600 \\times 10^{-9} \\times 1.5}{0.30 \\times 10^{-3}} = 3.0 \\times 10^{-3}$ m $= 3.0$ mm.'
		},
		{
			kind: 'choice',
			question:
				'The red laser is swapped for a blue one, with the same slits and wall. The fringes become…',
			choices: [
				{ text: 'wider apart' },
				{ text: 'closer together', correct: true },
				{ text: 'the same, just blue' },
				{ text: 'a single bright patch' }
			],
			explain:
				'$\\beta = \\lambda D/d$ and blue light has a shorter wavelength, so the fringes are closer together.'
		}
	]
};

export default lesson;
