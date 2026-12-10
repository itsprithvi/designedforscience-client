import type { Entity, Tone } from '@dfs/engine';
import {
	angle,
	circle,
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-optics/07-diffraction-grating.md
 * No physics kit yet: the laser and torch are rects, the sodium lamp a
 * counter, the grating a thin rect (in close-up, a barrier of rects with
 * gaps), rays segments, spots counters. Colours of light use the tones from
 * dispersion-and-colour (red error, orange accent, yellow given, green result,
 * blue blue, violet unknown).
 *
 * Grating 600 lines per mm: d = 1667 nm. 650 nm: θ1 = 22.95°, θ2 = 51.26°,
 * no θ3 (sin = 1.17), 5 spots. Wall 50 cm away: 120 scene units, so a spot is
 * 120 tan θ from the centre (21.2 cm → 50.8 units, 62.3 cm → 149.6 units).
 * Sodium 589 nm: θ1 = 20.7°, θ2 = 45.0°.
 * Stable ids: laser, beam, grating, wall, sp0…sp6 (order n is sp(n+3)),
 * ry0…ry6 (rays), sl0…sl6 (spot labels), work.
 */

type Entities = Record<string, Entity>;

const D_NM = 1e6 / 600; // slit spacing, nm
const AY = 215; // the straight-through line
const GX = 300; // grating
const WX = 420; // wall
const K = 120; // 50 cm in scene units
const TOP = 28; // highest point a ray may reach
const BOT = 402; // lowest

const deg = (r: number) => (r * 180) / Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;
/** Angle of order n for wavelength nm, in degrees, or null if sin θ > 1. */
const orderAngle = (nm: number, n: number) => {
	const s = (n * nm) / D_NM;
	return Math.abs(s) < 1 ? deg(Math.asin(s)) : null;
};
const maxOrder = (nm: number) => Math.floor(D_NM / nm - 1e-9);
const one = (x: number) => x.toFixed(1);
const nLabel = (n: number) => (n < 0 ? `n = −${-n}` : `n = ${n}`);

/** Tone for a wavelength in nm. */
function toneOf(nm: number): Tone {
	if (nm < 450) return 'unknown';
	if (nm < 495) return 'blue';
	if (nm < 570) return 'result';
	if (nm < 590) return 'given';
	if (nm < 620) return 'accent';
	return 'error';
}
function colourName(nm: number) {
	return (
		{ unknown: 'violet', blue: 'blue', result: 'green', given: 'yellow', accent: 'orange' }[
			toneOf(nm) as string
		] ?? 'red'
	);
}

/** A ray from the grating at θ degrees (positive = up). Returns its end and whether it lands on the wall. */
function rayEnd(th: number) {
	const t = Math.tan(rad(th));
	const y = AY - K * t;
	if (y >= TOP && y <= BOT) return { x: WX, y, onWall: true };
	const yb = y < TOP ? TOP : BOT;
	return { x: GX + (AY - yb) / t, y: yb, onWall: false };
}

// ── The set-up ──────────────────────────────────────────────────────────────
interface SourceOpts {
	kind?: 'laser' | 'torch' | 'lamp';
	label?: string;
	tone?: Tone;
}

function source(o: SourceOpts = {}): Entities {
	const tone = o.tone ?? 'error';
	const kind = o.kind ?? 'laser';
	const out: Entities = {
		beam: segment(kind === 'lamp' ? 112 : 130, AY, GX - 4, AY, {
			tone,
			width: kind === 'torch' ? 5 : 3
		}),
		srcL: text(36, 182, o.label ?? 'red laser, 650 nm', {
			size: 15,
			anchor: 'start',
			tone: kind === 'torch' ? 'ink' : tone
		})
	};
	if (kind === 'lamp') out.lamp = counter(85, AY, { r: 24, style: 'lamp', tone: 'given' });
	else out.laser = rect(40, AY - 12, 90, 24, { tone: 'ink', fill: kind === 'torch' ? 0.2 : 0.8 });
	return out;
}

function apparatus(): Entities {
	return {
		grating: rect(GX - 4, 150, 8, 130, { tone: 'blue', fill: 0.4 }),
		gL1: text(GX - 12, 300, 'grating', { size: 15, anchor: 'end' }),
		gL2: text(GX - 12, 320, '600 lines per mm', { size: 15, anchor: 'end' }),
		wall: segment(WX, 20, WX, 410, { width: 6, tone: 'muted' }),
		dist: segment(GX + 4, 419, WX - 4, 419, { width: 1.5, arrow: 'both', tone: 'muted' }),
		distL: text(GX - 8, 419, '50 cm', { size: 14, anchor: 'end', tone: 'muted' })
	};
}

interface OrderOpts {
	/** Orders to draw (absolute value at most this). */
	upTo?: number;
	labels?: boolean;
}

/** Rays and spots for every allowed order up to `upTo`, for wavelength nm. */
function orders(nm: number, o: OrderOpts = {}): Entities {
	const tone = toneOf(nm);
	const upTo = Math.min(o.upTo ?? 3, maxOrder(nm));
	const out: Entities = {};
	for (let n = -3; n <= 3; n++) {
		const th = orderAngle(nm, n);
		if (th === null || Math.abs(n) > upTo) continue;
		const i = n + 3;
		if (n === 0) {
			out[`sp${i}`] = counter(WX, AY, { r: 7, tone });
			if (o.labels !== false)
				out[`sl${i}`] = text(WX + 14, AY, nLabel(0), { size: 15, anchor: 'start' });
			continue;
		}
		const e = rayEnd(th);
		out[`ry${i}`] = segment(GX, AY, e.x, e.y, { tone, width: 2.5 });
		if (e.onWall) {
			out[`sp${i}`] = counter(WX, e.y, { r: 7, tone });
			if (o.labels !== false)
				out[`sl${i}`] = text(WX + 14, e.y, nLabel(n), { size: 15, anchor: 'start' });
		}
	}
	return out;
}

const RED = 650;
const TH1 = orderAngle(RED, 1)!; // 22.95
const TH2 = orderAngle(RED, 2)!; // 51.26
const SPOTS_RED = '5';

// ── Step 1 ──────────────────────────────────────────────────────────────────
function problemScene(): Entities {
	return {
		...source(),
		...apparatus(),
		...orders(RED, { upTo: 0, labels: false }),
		wallL: text(WX + 14, 400, 'wall', { size: 15, anchor: 'start', tone: 'muted' }),
		qUp: text(WX + 24, 140, '?', { size: 30, tone: 'unknown' }),
		qDn: text(WX + 24, 290, '?', { size: 30, tone: 'unknown' }),
		q1: text(620, 195, 'Where are the other spots?', { size: 18, tone: 'unknown' }),
		q2: text(620, 228, 'How many?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: two slits to many ───────────────────────────────────────────────
const FG: Frame = { x: 80, y: 120, w: 640, h: 220, xmin: -60, xmax: 60, ymin: 0, ymax: 1.08 };

function manySlits(N: number) {
	return (thDeg: number) => {
		const beta = (Math.PI * D_NM * Math.sin(rad(thDeg))) / RED;
		const s = Math.sin(beta);
		if (Math.abs(s) < 1e-9) return 1;
		return (Math.sin(N * beta) / (N * s)) ** 2;
	};
}

function slitsScene(N: number): Entities {
	const out: Entities = {
		nL: text(80, 50, `${N} slits`, { size: 24, anchor: 'start', tone: 'accent' }),
		curve: plot(FG, sample(FG, manySlits(N), 1200), { tone: 'error', width: 2.5 }),
		base: segment(FG.x, FG.y + FG.h, FG.x + FG.w, FG.y + FG.h, { width: 2, tone: 'ink' }),
		axisL: text(400, 388, 'angle from straight on', { size: 15, tone: 'muted' }),
		note: text(400, 414, 'each graph scaled to the same height', { size: 14, tone: 'muted' })
	};
	for (const t of [-60, -30, 0, 30, 60])
		out[`tk${t + 60}`] = text(sx(FG, t), 360, `${t < 0 ? '−' : ''}${Math.abs(t)}°`, {
			size: 14,
			tone: 'muted'
		});
	for (let n = -2; n <= 2; n++) {
		const th = orderAngle(RED, n)!;
		out[`ol${n + 2}`] = segment(sx(FG, th), FG.y, sx(FG, th), FG.y + FG.h, {
			dashed: true,
			width: 1.5,
			tone: 'muted'
		});
		out[`oL${n + 2}`] = text(sx(FG, th), 100, nLabel(n), { size: 15, tone: 'muted' });
	}
	return out;
}

// ── Step 3: close-up of four slits ──────────────────────────────────────────
const BX = 200;
const SLITS = [85, 165, 245, 325];
const CT = 28; // drawn angle, degrees below the normal
const U = [Math.cos(rad(CT)), Math.sin(rad(CT))] as const;
const DS = 80; // slit spacing in the close-up

function closeUp(): Entities {
	const out: Entities = {};
	const edges = [30, ...SLITS.flatMap((y) => [y - 6, y + 6]), 410];
	for (let i = 0; i < edges.length; i += 2)
		out[`bar${i / 2}`] = rect(BX - 6, edges[i]!, 12, edges[i + 1]! - edges[i]!, {
			tone: 'ink',
			fill: 0.8
		});
	SLITS.forEach((y, i) => {
		out[`in${i}`] = segment(60, y, 175, y, { tone: 'error', width: 2, arrow: 'end' });
		out[`cr${i}`] = segment(BX, y, BX + 190 * U[0], y + 190 * U[1], { tone: 'error', width: 2.5 });
	});
	const A = [BX, SLITS[1]!] as const;
	const F = [A[0] + DS * Math.sin(rad(CT)) * U[0], A[1] + DS * Math.sin(rad(CT)) * U[1]] as const;
	const B = [BX, SLITS[2]!] as const;
	return {
		...out,
		inL: text(118, 45, 'light in step', { size: 15, tone: 'error' }),
		outL: text(420, 45, 'to the same spot on a far wall', { size: 15, tone: 'error' }),
		dDim: segment(186, A[1] + 3, 186, B[1] - 3, { width: 1.5, arrow: 'both', tone: 'muted' }),
		dL: text(178, (A[1] + B[1]) / 2, '$d$', { size: 18, anchor: 'end' }),
		tri: polygon([A[0], A[1], F[0], F[1], B[0], B[1]], { tone: 'result', fill: 0.25, width: 2 }),
		extra: segment(A[0], A[1], F[0], F[1], { tone: 'result', width: 5 }),
		extraL: text(F[0] + 14, F[1] - 18, '$d\\sin\\theta$', {
			size: 18,
			anchor: 'start',
			tone: 'result'
		}),
		thB: angle(B[0], B[1], 90 - CT, 90, { r: 30, label: 'θ', tone: 'result' }),
		norm: segment(BX, SLITS[3]!, BX + 150, SLITS[3]!, { dashed: true, width: 1.5, tone: 'muted' }),
		thN: angle(BX, SLITS[3]!, -CT, 0, { r: 70, label: 'θ' }),
		work: panel(
			450,
			90,
			325,
			[
				'extra path, next slit: $d\\sin\\theta$',
				'all in step: $d\\sin\\theta = n\\lambda$',
				'$d = \\frac{1\\ \\text{mm}}{600} = 1.667\\ \\mu\\text{m}$',
				'$n = 0, \\pm1, \\pm2, \\ldots$'
			],
			{ title: 'Grating rule', size: 17, highlight: 1 }
		)
	};
}

// ── Steps 4–5 ───────────────────────────────────────────────────────────────
function firstOrder(): Entities {
	return {
		...source(),
		...apparatus(),
		...orders(RED, { upTo: 1 }),
		th: angle(GX, AY, 0, TH1, { r: 64, tone: 'error' }),
		thL: text(352, 166, `${one(TH1)}°`, { size: 15, tone: 'error' }),
		work: panel(
			500,
			110,
			275,
			[
				'$\\sin\\theta_1 = \\dfrac{\\lambda}{d} = \\dfrac{0.650}{1.667} = 0.390$',
				`$\\theta_1 = ${one(TH1)}°$`,
				'on the wall, 50 cm away:',
				`$50 \\times \\tan ${one(TH1)}° = 21.2$ cm`
			],
			{ title: 'First order, n = 1', size: 16, lineH: 40, highlight: 1 }
		)
	};
}

function howMany(revealed: boolean) {
	const entities: Entities = {
		...source(),
		...apparatus(),
		...orders(RED, { upTo: revealed ? 2 : 1 })
	};
	if (revealed)
		entities.work = panel(
			500,
			110,
			275,
			[
				'$n = 2$: $\\sin\\theta = 0.780$',
				`so $\\theta = ${one(TH2)}°$`,
				'$n = 3$: $\\sin\\theta = 1.17$',
				'no angle has $\\sin\\theta > 1$',
				'5 spots'
			],
			{ title: 'Higher orders', size: 16, highlight: 4 }
		);
	else entities.q = text(620, 110, 'n = 2, 3, …?', { size: 22, tone: 'unknown' });
	return {
		scene: { entities },
		metrics: {
			lambda: '650 nm',
			d: '1.67 μm',
			theta: `${one(TH1)}°`,
			spots: revealed ? SPOTS_RED : '?'
		}
	};
}

// ── Step 6: wavelength slider ───────────────────────────────────────────────
function colourScene(nm: number) {
	const tone = toneOf(nm);
	const th1 = orderAngle(nm, 1)!;
	const th2 = orderAngle(nm, 2)!;
	const th3 = orderAngle(nm, 3);
	const n = maxOrder(nm);
	const third = th3 === null ? 'third order: none' : `third order: ${one(th3)}°`;
	const offWall = th3 !== null && !rayEnd(th3).onWall;
	return {
		scene: {
			entities: {
				...source({ label: `${colourName(nm)} laser, ${nm} nm`, tone }),
				...apparatus(),
				...orders(nm),
				rd1: text(520, 110, `first order: ${one(th1)}°`, { size: 17, anchor: 'start', tone }),
				rd2: text(520, 145, `second order: ${one(th2)}°`, { size: 17, anchor: 'start', tone }),
				rd3: text(520, 180, third, { size: 17, anchor: 'start', tone }),
				...(offWall
					? {
							rd3b: text(520, 208, '(it misses the wall)', {
								size: 15,
								anchor: 'start',
								tone: 'muted'
							})
						}
					: {}),
				rd4: text(520, 245, `${2 * n + 1} spots`, { size: 20, anchor: 'start', tone: 'result' })
			}
		},
		metrics: { lambda: `${nm} nm`, d: '1.67 μm', theta: `${one(th1)}°`, spots: String(2 * n + 1) }
	};
}

// ── Step 7: white light ─────────────────────────────────────────────────────
const WHITE = [400, 460, 520, 580, 620, 700];

function whiteScene(): Entities {
	const out: Entities = {
		...source({ kind: 'torch', label: 'white light', tone: 'muted' }),
		...apparatus(),
		sp3: circle(WX, AY, 7, { tone: 'ink', filled: true }),
		sl3: text(WX + 14, AY, 'white', { size: 15, anchor: 'start' })
	};
	const ys = WHITE.map((nm) => AY - K * Math.tan(rad(orderAngle(nm, 1)!)));
	WHITE.forEach((nm, i) => {
		const th = orderAngle(nm, 1)!;
		// the coloured strip on the wall: each colour fills halfway to its neighbours
		const a = i === 0 ? ys[0]! + 2 : (ys[i - 1]! + ys[i]!) / 2;
		const b = i === WHITE.length - 1 ? ys[i]! - 2 : (ys[i]! + ys[i + 1]!) / 2;
		for (const side of [1, -1]) {
			const e = rayEnd(side * th);
			const key = side > 0 ? 'u' : 'd';
			out[`w${key}${i}`] = segment(GX, AY, e.x, e.y, { tone: toneOf(nm), width: 1.8 });
			out[`c${key}${i}`] = segment(WX, AY + side * (a - AY), WX, AY + side * (b - AY), {
				tone: toneOf(nm),
				width: 9
			});
		}
	});
	const yv = rayEnd(orderAngle(400, 1)!).y;
	const yr = rayEnd(orderAngle(700, 1)!).y;
	out.vL = text(WX + 14, yv, 'violet', { size: 14, anchor: 'start', tone: 'unknown' });
	out.rL = text(WX + 14, yr, 'red', { size: 14, anchor: 'start', tone: 'error' });
	out.work = panel(
		520,
		110,
		255,
		[
			`violet 400 nm: ${one(orderAngle(400, 1)!)}°`,
			`green 520 nm: ${one(orderAngle(520, 1)!)}°`,
			`red 700 nm: ${one(orderAngle(700, 1)!)}°`,
			'red is bent the most'
		],
		{ title: 'First-order spectrum', size: 16, highlight: 3 }
	);
	return out;
}

// ── Step 8: sodium lamp ─────────────────────────────────────────────────────
const NA = 589;
const NA1 = orderAngle(NA, 1)!; // 20.7

function sodium(revealed: boolean) {
	const lines = ['$d = 1.667\\ \\mu$m $= 1667$ nm', `$\\theta_1 = ${one(NA1)}°$`];
	if (revealed)
		lines.push(
			'$\\lambda = 1667 \\times 0.3535 = 589$ nm',
			`check: $n = 2$ at ${one(orderAngle(NA, 2)!)}°`
		);
	else lines.push('$\\lambda = d\\sin\\theta_1 = ?$');
	return {
		scene: {
			entities: {
				...source({ kind: 'lamp', label: 'sodium lamp', tone: 'given' }),
				...apparatus(),
				...orders(NA, { upTo: 2, labels: revealed }),
				th: angle(GX, AY, 0, NA1, { r: 64, tone: 'given' }),
				thL: text(352, 170, `${one(NA1)}°`, { size: 15, tone: 'ink' }),
				work: panel(520, 110, 255, lines, { title: 'Sodium lamp', size: 16, highlight: 2 })
			}
		},
		metrics: { lambda: revealed ? '589 nm' : '?', d: '1.67 μm', theta: `${one(NA1)}°`, spots: '5' }
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...source(),
		...apparatus(),
		...orders(RED),
		rules: panel(
			492,
			60,
			283,
			[
				'$d\\sin\\theta = n\\lambda$',
				'600 lines per mm: $d = 1.667\\ \\mu$m',
				'more slits: sharper lines',
				'$\\sin\\theta \\le 1$: the orders run out',
				'longer λ, bigger angle',
				'white light → spectra'
			],
			{ title: 'Rules', size: 15, lineH: 32 }
		)
	};
}

const RED_METRICS = { lambda: '650 nm', d: '1.67 μm', theta: `${one(TH1)}°`, spots: SPOTS_RED };

const lesson: LessonInput = {
	id: 'diffraction-grating',
	title: 'Diffraction gratings and spectra',
	summary:
		'Shine a laser pointer through a slide ruled with 600 lines per millimetre and one dot becomes a row of five. Find out where each dot lands, why there are exactly five, and how the same trick splits white light into a rainbow.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['diffraction'],
	metrics: [
		{ key: 'lambda', label: 'Wavelength λ' },
		{ key: 'd', label: 'Slit spacing d' },
		{ key: 'theta', label: 'First-order angle' },
		{ key: 'spots', label: 'Spots' }
	],
	goals: [
		{
			text: 'See that many evenly spaced slits make sharp, bright lines in the same places as two slits',
			step: 2
		},
		{
			text: 'Prove the grating rule $d\\sin\\theta = n\\lambda$ from the path difference between neighbouring slits',
			step: 3
		},
		{ text: 'Find the angle of each bright spot, and why there are only a few of them', step: 5 },
		{
			text: 'Explain why a grating spreads white light into spectra, with red bent the most',
			step: 7
		},
		{ text: 'Measure a wavelength with a grating', step: 8 }
	],
	steps: [
		{
			short: 'A row of spots',
			chapter: 'problem',
			title: 'One laser, a row of dots',
			body: [
				'In the physics lab you shine a red laser pointer through a glass slide called a <b>diffraction grating</b>. It has 600 fine scratches in every millimetre, with clear glass between them: 600 tiny slits side by side.',
				'On a wall 50 cm away you don’t see one dot. You see a <b>row of bright red dots</b>, one straight ahead and others above and below it. Where does each dot land, and how many are there?'
			],
			callout: {
				kind: 'concept',
				text: 'The laser’s wavelength is 650 nm ($650 \\times 10^{-9}$ m). We use one colour of light, from a laser, so every slit sends out waves in step.'
			},
			changes: [
				'+ red laser, 650 nm',
				'+ grating, 600 lines per mm',
				'+ wall 50 cm away, with the straight-through spot',
				'+ “?” marks'
			],
			metrics: { lambda: '650 nm', d: '?', theta: '?', spots: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'More slits, sharper',
			chapter: 'explore',
			title: 'From two slits to six hundred',
			body: [
				'In Young’s experiment two slits made a pattern of bright and dark fringes. Now switch to 5 slits, then 20, all the same distance apart.',
				'The bright lines stay in <b>exactly the same places</b>. What changes is their shape: with more slits each line gets narrower and the dark gaps between them get wider. A real grating lights up hundreds of slits, so its lines are sharp, bright spots.'
			],
			callout: {
				kind: 'tip',
				text: 'The bright lines also get much brighter, because more slits let more light through and it all piles into the narrow lines. We have scaled each graph to the same height, and ignored the dimming from each slit’s own width.'
			},
			changes: [
				'− the set-up',
				'+ brightness graph for 2 slits',
				'+ dashed lines where the bright lines are',
				'+ slits toggle'
			],
			metrics: { lambda: '650 nm', d: '?', theta: '?', spots: '?' },
			interact: {
				kind: 'toggle',
				key: 'n',
				label: 'Slits',
				value: '2',
				options: [
					{ value: '2', label: '2' },
					{ value: '5', label: '5' },
					{ value: '20', label: '20' }
				]
			},
			scene: { entities: slitsScene(2) },
			live: (v) => {
				const N = Number(v.n);
				return { scene: { entities: slitsScene(N === 5 || N === 20 ? N : 2) } };
			}
		},
		{
			short: 'The grating rule',
			chapter: 'derive',
			title: 'When are all the waves in step?',
			body: [
				'The wall is far away compared with the slits, so the rays from every slit to one spot are parallel, at the same angle $\\theta$. Look at two neighbouring slits a distance $d$ apart. The shaded right-angled triangle shows the upper ray travels an extra <b>$d\\sin\\theta$</b>.',
				'If that extra distance is a whole number of wavelengths, $n\\lambda$, the waves from these two slits arrive in step. Then the next pair is in step too, and the next: all 600 add up. So the bright spots are where <b>$d\\sin\\theta = n\\lambda$</b>. The number $n$ is called the <b>order</b> of the spot.'
			],
			callout: {
				kind: 'warn',
				text: '$d$ is the gap between neighbouring lines, not the number of lines. A grating with 600 lines per mm has $d = 1 \\div 600$ mm $= 0.001667$ mm $= 1.667\\ \\mu$m (micrometres). Putting $d = 600$ into the rule gives nonsense.'
			},
			changes: [
				'− the graph',
				'+ close-up of four slits and parallel rays',
				'+ the path-difference triangle',
				'+ grating rule'
			],
			metrics: { lambda: '650 nm', d: '1.67 μm', theta: '?', spots: '?' },
			scene: { entities: closeUp() }
		},
		{
			short: 'The first spots',
			chapter: 'technique',
			title: 'Where the first spots land',
			body: [
				'Put $n = 1$ into the rule: $\\sin\\theta_1 = \\frac{\\lambda}{d}$. Write both lengths in micrometres: $\\frac{0.650}{1.667} = 0.390$, so $\\theta_1 = 23.0°$.',
				'The same happens on the other side ($n = -1$), and the straight-through spot is $n = 0$. On the wall 50 cm away, each first spot is $50 \\times \\tan 23.0° =$ <b>21.2 cm</b> from the centre.'
			],
			changes: [
				'− the close-up',
				'+ the set-up again',
				'+ first-order rays and spots at ±23.0°',
				'+ the working'
			],
			metrics: { lambda: '650 nm', d: '1.67 μm', theta: `${one(TH1)}°`, spots: '?' },
			scene: { entities: firstOrder() }
		},
		{
			short: 'How many spots?',
			chapter: 'predict',
			title: 'How many spots in all?',
			body: [
				'You have found spots for $n = 0$ and $n = \\pm1$. Each higher order is at a bigger angle. How many spots will the wall show in all?'
			],
			revealBody: [
				'<b>Five.</b> For $n = 2$, $\\sin\\theta = 2 \\times 0.390 = 0.780$, so $\\theta = 51.3°$, 62.3 cm from the centre. For $n = 3$ you would need $\\sin\\theta = 1.17$, but the sine of an angle is never more than 1: even at 90°, along the grating, it is only 1. So there is no third spot.'
			],
			changes: [
				'− the working',
				'~ (after you answer) + spots for n = ±2',
				'+ why n = 3 is impossible'
			],
			metrics: howMany(false).metrics,
			predict: {
				question: 'With this laser and grating, the wall shows…',
				choices: [
					{
						text: '3 spots',
						hint: 'Try $n = 2$: $\\sin\\theta = 2 \\times 0.390 = 0.780$. Is there an angle with that sine?'
					},
					{ text: '5 spots', correct: true },
					{
						text: '7 spots',
						hint: 'For $n = 3$ you need $\\sin\\theta = 3 \\times 0.390$. Work it out: can a sine be that big?'
					},
					{
						text: 'spots forever, getting fainter',
						hint: 'Each order needs a bigger $\\sin\\theta$, and $\\sin\\theta$ stops at 1. The orders run out.'
					}
				]
			},
			scene: howMany(false).scene,
			live: ({ revealed }) => howMany(revealed === true)
		},
		{
			short: 'Change the colour',
			chapter: 'explore',
			title: 'Change the wavelength',
			body: [
				'Swap the red laser for other colours. Longer wavelengths are <b>bent further</b>: at 700 nm the first spot is at 24.8°, at 420 nm only 14.6°. The rule says why: $\\sin\\theta_1 = \\frac{\\lambda}{d}$ grows with $\\lambda$.',
				'Watch the count too. Below 555 nm a third order appears, because $\\frac{3\\lambda}{d}$ drops below 1. Shorter waves give more spots.'
			],
			changes: [
				'− the panel',
				'+ wavelength slider',
				'~ rays and spots follow the wavelength',
				'+ readouts'
			],
			metrics: colourScene(RED).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'nm', label: 'Wavelength λ (nm)', min: 420, max: 700, step: 10, value: 650 }
				]
			},
			scene: colourScene(RED).scene,
			live: (v) => {
				const nm = Number(v.nm);
				return colourScene(nm >= 420 && nm <= 700 ? Math.round(nm / 10) * 10 : RED);
			}
		},
		{
			short: 'White light',
			chapter: 'insight',
			title: 'White light makes rainbows',
			body: [
				'White light is every wavelength at once. Straight ahead ($n = 0$) every colour goes through together, so the centre stays white. In every other order, each wavelength goes to its own angle, so the light spreads into a <b>spectrum</b>, a rainbow on each side.',
				'Violet lands nearest the centre and red farthest out. Further out is a second, wider spectrum (28.7° to 57.1°), and it overlaps the third. A CD’s tracks are 1.6 μm apart, nearly the same as this grating, so they reflect light into rainbows the same way.'
			],
			callout: {
				kind: 'insight',
				text: 'A prism bends violet the most. A grating does the opposite: red, with the longest wavelength, is bent the most. Gratings also spread colours far more evenly, which is why spectrometers use them.'
			},
			changes: [
				'− slider and readouts',
				'~ laser → white light',
				'+ first-order spectra on both sides',
				'+ panel'
			],
			metrics: {
				lambda: '400–700 nm',
				d: '1.67 μm',
				theta: '13.9° to 24.8°',
				spots: 'a spectrum on each side'
			},
			scene: { entities: whiteScene() }
		},
		{
			short: 'Measure a wavelength',
			chapter: 'technique',
			title: 'What colour is a street light?',
			body: [
				'The orange-yellow street lights in many cities are sodium lamps. Shine one through the same grating and the first-order lines appear at <b>20.7°</b> from the centre. What is the wavelength of sodium light?'
			],
			revealBody: [
				'$\\lambda = d\\sin\\theta_1 = 1667\\ \\text{nm} \\times \\sin 20.7° = 1667 \\times 0.3535 =$ <b>589 nm</b>, yellow light.',
				'Check with the second order: $\\sin\\theta_2 = \\frac{2 \\times 589}{1667} = 0.707$, so $\\theta_2 = 45.0°$. Measuring angles like this is how scientists read the colours in starlight.'
			],
			changes: [
				'− white light and spectra',
				'+ sodium lamp and its spots',
				'+ the working',
				'~ (after you answer) λ = 589 nm'
			],
			metrics: sodium(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The wavelength of sodium light is … nm.',
				answer: 589,
				tolerance: 3,
				hints: [
					{
						values: [0.589, 0.59],
						text: 'That is in micrometres. Multiply by 1000 to get nanometres.'
					},
					{
						values: [1667, 600],
						text: 'Use $\\lambda = d\\sin\\theta$ with $d = 1667$ nm and $\\theta = 20.7°$.'
					},
					{
						values: [1602, 1600],
						text: 'Your calculator may be in radians. Switch it to degrees: $\\sin 20.7° = 0.3535$.'
					}
				],
				otherHint: 'Rearrange $d\\sin\\theta = n\\lambda$ with $n = 1$: $\\lambda = d\\sin\\theta$.'
			},
			scene: sodium(false).scene,
			live: ({ revealed }) => sodium(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A grating is hundreds of evenly spaced slits. More slits keep the bright lines in the same places but make them <b>sharp and bright</b>.</li><li>Neighbouring slits differ in path by $d\\sin\\theta$, so the bright lines are where <b>$d\\sin\\theta = n\\lambda$</b>.</li><li>$d$ is the spacing: 600 lines per mm means $d = 1.667\\ \\mu$m.</li><li>$\\sin\\theta \\le 1$, so the orders run out: the highest is the whole number just below $d/\\lambda$.</li><li>Longer wavelengths are bent more, so white light spreads into spectra with red outermost.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: light waves wiggle across their direction of travel. Which way they wiggle is polarisation, and it is how sunglasses cut glare.'
			},
			changes: ['− sodium lamp', '+ the red-laser pattern', '+ recap card'],
			metrics: RED_METRICS,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Light of 600 nm falls on a grating with 500 lines per mm. What is the highest order $n$ you can see?',
			answer: 3,
			explain:
				'$d = 1/500$ mm $= 2000$ nm, and $d/\\lambda = 2000/600 = 3.3$. Since $\\sin\\theta \\le 1$, the highest order is 3.'
		},
		{
			kind: 'choice',
			question:
				'White light passes through a grating. In each first-order spectrum, which colour is furthest from the centre?',
			choices: [
				{ text: 'violet' },
				{ text: 'green' },
				{ text: 'red', correct: true },
				{ text: 'all colours land at the same place' }
			],
			explain:
				'$d\\sin\\theta = n\\lambda$: the longest wavelength, red, is bent through the biggest angle.'
		},
		{
			kind: 'choice',
			question:
				'A grating with many more slits, at the same spacing, replaces a few slits. The bright lines…',
			choices: [
				{ text: 'move further apart' },
				{ text: 'stay in the same places but get sharper and brighter', correct: true },
				{ text: 'move closer together' },
				{ text: 'get wider and dimmer' }
			],
			explain:
				'The positions depend only on $d\\sin\\theta = n\\lambda$. More slits make each line sharper and brighter.'
		}
	]
};

export default lesson;
