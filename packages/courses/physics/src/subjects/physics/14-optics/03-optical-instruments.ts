import type { Entity } from '@dfs/engine';
import { angle, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-optics/03-optical-instruments.md
 * No physics kit yet: lenses are polygons, rays are segments that bend at the
 * lens plane (thin lens), object and image are arrows, the eye is a circle with
 * a small lens, the Moon and the view are polygon circles. Pictures are not to
 * scale: heights and angles are stretched (straight lines stay straight).
 * Stable ids: axis, eye/eyeLens, ant, lens/lens2, r1…r3 (in) / o1…o3 (out),
 * tube, obj/eyep, view, moon, cr0…cr3, read, work.
 *
 * Moon 3474 km / 384 400 km = 0.00904 rad = 0.518° (0.52°). Ant 5 mm at 25 cm:
 * 0.020 rad = 1.15°. Loupe f = 5 cm: M = 25/5 = 5 (5.7°); f = 10 cm: 2.5.
 * Microscope f_o = 2.0, u = 2.2 → v = 22, |m_o| = 10; f_e = 5 → 5; M = 50.
 * Telescope 100/5 = 20 → 10.4°; image 0.90 cm. Input 150/3.0 = 50 → 26°.
 */

type Entities = Record<string, Entity>;

const MOON_DEG = 0.518; // the Moon's angle at the bare eye
const deg = (rad: number) => (rad * 180) / Math.PI;
/** "10.4", "5", "2.5" */
const num = (v: number, d = 1) => String(Number(v.toFixed(d)));

/** A converging lens centred on (x, cy): half-height H, half-thickness T in the middle. */
function lensShape(x: number, cy: number, H: number, T: number, alpha = 1): Entity {
	const pts: number[] = [];
	for (let i = 0; i <= 12; i++) {
		const t = -1 + i / 6;
		pts.push(x + T * (1 - t * t), cy + H * t);
	}
	for (let i = 11; i >= 1; i--) {
		const t = -1 + i / 6;
		pts.push(x - T * (1 - t * t), cy + H * t);
	}
	return polygon(pts, { tone: 'blue', fill: 0.25, alpha });
}

/** A circle as a polygon, so it can be filled. */
function disc(cx: number, cy: number, r: number, o: Record<string, unknown> = {}): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 48; i++) {
		const a = (i * Math.PI) / 24;
		pts.push(cx + r * Math.cos(a), cy + r * Math.sin(a));
	}
	return polygon(pts, o);
}

/** A side view of an eye looking left: the eyeball and its lens at the front. */
function eye(x: number, y: number, r = 22): Entities {
	return {
		eye: circle(x, y, r, { tone: 'ink' }),
		eyeLens: lensShape(x - r + 5, y, r * 0.45, 3)
	};
}

const ray = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	tone: 'given' | 'accent',
	end = false
) => segment(x1, y1, x2, y2, { tone, width: 2.5, ...(end ? { arrow: 'end' as const } : {}) });

/** An upright (or upside-down) arrow standing on the axis. */
const arrow = (x: number, y0: number, y1: number, tone: 'accent' | 'result', width = 4) =>
	segment(x, y0, x, y1, { arrow: 'end', tone, width });

// ── Step 1: a tiny Moon ─────────────────────────────────────────────────────
function moonScene(): Entities {
	const my = 150;
	return {
		sky: rect(40, 95, 120, 110, { tone: 'ink', fill: 0.85, width: 1 }),
		moon: disc(100, my, 14, { tone: 'accent', fill: 0.9, width: 1.5 }),
		moonL: text(100, 224, 'full Moon', { size: 15 }),
		...eye(730, my),
		top: segment(100, my - 14, 708, my, { tone: 'muted', width: 1.5 }),
		bot: segment(100, my + 14, 708, my, { tone: 'muted', width: 1.5 }),
		angL: text(640, 124, '0.52°', { size: 17, tone: 'given' }),
		tube: rect(160, 285, 400, 30, { tone: 'muted', fill: 0.15, width: 2 }),
		obj: lensShape(160, 300, 45, 6),
		eyep: lensShape(560, 300, 14, 5),
		objL: text(160, 370, 'objective, $f_o$ = 100 cm', { size: 15 }),
		eyepL: text(560, 345, 'eyepiece, $f_e$ = 5 cm', { size: 15 }),
		q: text(680, 300, 'Moon through it: ?', { size: 17, tone: 'unknown' })
	};
}

// ── Step 2: the angle at the eye ────────────────────────────────────────────
const Y2 = 230;
const EYE2 = 730;
const FRONT2 = 708; // front of the eye
const S2 = 6; // scene units per cm (distance)
const ANT = 30; // half the drawn ant height

const antDeg = (d: number) => deg(Math.atan(0.5 / d));

function antScene(d: number) {
	const ax = FRONT2 - S2 * d;
	const blur = d < 25;
	const a = deg(Math.atan(ANT / (S2 * d)));
	const th = num(antDeg(d), 2);
	return {
		scene: {
			entities: {
				axis: segment(25, Y2, FRONT2, Y2, { tone: 'muted', width: 1.5 }),
				...eye(EYE2, Y2),
				ant: arrow(ax, Y2 + ANT, Y2 - ANT, 'accent'),
				antG1: {
					...arrow(ax - 6, Y2 + ANT, Y2 - ANT, 'accent', 2),
					dashed: true,
					alpha: blur ? 0.5 : 0
				},
				antG2: {
					...arrow(ax + 6, Y2 + ANT, Y2 - ANT, 'accent', 2),
					dashed: true,
					alpha: blur ? 0.5 : 0
				},
				antL: text(ax, Y2 - 52, 'ant, 5 mm', { size: 15, tone: 'accent' }),
				top: segment(ax, Y2 - ANT, FRONT2, Y2, { tone: 'given', width: 2 }),
				bot: segment(ax, Y2 + ANT, FRONT2, Y2, { tone: 'given', width: 2 }),
				ang: angle(FRONT2, Y2, 180 - a, 180 + a, { r: 36, tone: 'result' }),
				dim: segment(ax, Y2 + 62, FRONT2, Y2 + 62, { arrow: 'both', width: 2, tone: 'muted' }),
				dimL: text((ax + FRONT2) / 2, Y2 + 82, `${d} cm`, { size: 16 }),
				blurL: text(Math.min(ax, 640), Y2 - 82, 'too close: blurred', {
					size: 16,
					tone: 'error',
					alpha: blur ? 1 : 0
				}),
				read: text(330, 90, `angle at your eye: ${th}°`, { size: 20, tone: 'result' })
			}
		},
		metrics: {
			look: `ant, 5 mm, ${d} cm away`,
			th0: blur ? `${th}° (blurred)` : `${th}°`,
			th: '?',
			M: '?'
		}
	};
}

// ── Step 3: which magnifier? ────────────────────────────────────────────────
function magnifiers(revealed: boolean): Entities {
	return {
		lens: lensShape(230, 210, 80, 7),
		lens2: lensShape(560, 210, 25, 9),
		lensL: text(230, 320, 'reading lens, +10 D, 8 cm wide', { size: 15 }),
		lens2L: text(560, 320, 'jeweller’s loupe, +20 D, 2 cm wide', { size: 15 }),
		m1: text(230, 95, revealed ? '2.5 ×' : '?', {
			size: revealed ? 26 : 34,
			tone: revealed ? 'result' : 'unknown'
		}),
		m2: text(560, 95, revealed ? '5 ×' : '?', {
			size: revealed ? 26 : 34,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 4: the magnifying glass ────────────────────────────────────────────
const Y4 = 200;
const L4 = 420;
const F4 = 100; // f = 5 cm at 20 units per cm
const H4 = 50; // ant 5 mm, drawn 50 units

function loupeScene(): Entities {
	const fx = L4 - F4;
	const tipY = Y4 - H4;
	const s = H4 / F4; // slope of the outgoing rays
	const end = 452;
	return {
		axis: segment(25, Y4, 500, Y4, { tone: 'muted', width: 1.5 }),
		lens2: lensShape(L4, Y4, 90, 10),
		lens2L: text(L4, 312, 'loupe, $f$ = 5 cm', { size: 15 }),
		F: counter(fx, Y4, { r: 5, tone: 'ink' }),
		FL: text(fx, Y4 + 22, 'F', { size: 16 }),
		ant: arrow(fx, Y4, tipY, 'accent'),
		antL: text(fx, tipY - 20, 'ant', { size: 15, tone: 'accent' }),
		r1: ray(fx, tipY, L4, tipY, 'given'),
		o1: ray(L4, tipY, end, tipY + s * (end - L4), 'given', true),
		r2: ray(fx, tipY, L4, Y4, 'given'),
		o2: ray(L4, Y4, end, Y4 + s * (end - L4), 'given', true),
		ang: angle(L4, Y4, 180 - deg(Math.atan(s)), 180, { r: 62, tone: 'result' }),
		angL: text(L4 - 78, Y4 - 16, 'θ', { size: 17, tone: 'result' }),
		...eye(472, Y4),
		work: panel(
			515,
			40,
			265,
			[
				'Eye alone, ant at 25 cm:',
				'$\\theta_0 = \\dfrac{h}{D}$',
				'Lens, ant at F: $\\theta = \\dfrac{h}{f}$',
				'$M = \\dfrac{\\theta}{\\theta_0} = \\dfrac{D}{f}$',
				'$\\dfrac{25\\text{ cm}}{5\\text{ cm}} = 5$'
			],
			{ title: 'Magnifying glass', highlight: 3, lineH: 30 }
		)
	};
}

// ── Step 5: the compound microscope ─────────────────────────────────────────
const Y5 = 110;
const S5 = 22; // units per cm
const OX5 = 108; // objective
const CX5 = OX5 - S5 * 2.2; // cell
const IX5 = OX5 + S5 * 22; // real image, 592
const EX5 = IX5 + S5 * 5; // eyepiece, 702
const H5 = 14; // drawn cell height
const IMG5 = H5 * 10; // image 10 × taller, upside down

function microscopeScene(): Entities {
	const tip = Y5 - H5;
	const itip = Y5 + IMG5; // 250
	const exit = (yAt: number) => {
		const s = (Y5 - itip) / (EX5 - IX5); // slope through the eyepiece centre
		return ray(EX5, yAt, 752, yAt + s * (752 - EX5), 'accent', true);
	};
	return {
		axis: segment(25, Y5, 775, Y5, { tone: 'muted', width: 1.5 }),
		ant: arrow(CX5, Y5, tip, 'accent'),
		antL: text(CX5 - 4, tip - 20, 'cell', { size: 15, tone: 'accent' }),
		obj: lensShape(OX5, Y5, 28, 8),
		objL: text(30, 186, 'objective, $f_o$ = 2.0 cm', { size: 15, anchor: 'start' }),
		r1: ray(CX5, tip, OX5, tip, 'given'),
		o1: ray(OX5, tip, IX5, itip, 'given'),
		r2: ray(CX5, tip, OX5, Y5, 'given'),
		o2: ray(OX5, Y5, IX5, itip, 'given'),
		img: arrow(IX5, Y5, itip, 'result'),
		imgL: text(IX5, itip + 22, 'real image, 10 ×, upside down', { size: 15, tone: 'result' }),
		eyep: lensShape(EX5, Y5, 60, 8),
		eyepL: text(EX5 - 15, 30, 'eyepiece, $f_e$ = 5.0 cm', { size: 15 }),
		r3: ray(IX5, itip, EX5, Y5, 'accent'),
		o3: exit(Y5),
		r4: ray(IX5, itip, EX5, Y5 + 50, 'accent'),
		o4: exit(Y5 + 50),
		work: panel(
			30,
			230,
			390,
			[
				'Objective: $v = 22$ cm for $u = 2.2$ cm',
				'$|m_o| = \\dfrac{v}{u} = \\dfrac{22}{2.2} = 10$',
				'Eyepiece: $M_e = \\dfrac{D}{f_e} = \\dfrac{25}{5} = 5$',
				'$M = 10 \\times 5 = 50$'
			],
			{ title: 'Compound microscope', highlight: 3, lineH: 30 }
		)
	};
}

// ── Step 6: the telescope ───────────────────────────────────────────────────
const Y6 = 150;
const OX6 = 120;
const FP6 = OX6 + 5 * 100; // focal plane, 620
const EX6 = FP6 + 5 * 5; // eyepiece, 645
const S0 = 0.08; // drawn tilt of the incoming light (much bigger than 0.52°)

function telescopeRays(): Entities {
	const iy = Y6 + S0 * (FP6 - OX6); // 190, image point
	const sOut = (Y6 - iy) / (EX6 - FP6); // slope of the light leaving the eyepiece
	const out: Entities = {};
	[-50, 0, 50].forEach((h, k) => {
		const y = Y6 + h;
		out[`r${k + 1}`] = ray(30, y - S0 * (OX6 - 30), OX6, y, 'given');
		const s = (iy - y) / (FP6 - OX6);
		const ye = y + s * (EX6 - OX6);
		out[`o${k + 1}`] = ray(OX6, y, EX6, ye, 'given');
		out[`e${k + 1}`] = ray(EX6, ye, 705, ye + sOut * (705 - EX6), 'accent', true);
	});
	out.obj = lensShape(OX6, Y6, 72, 7);
	out.eyep = lensShape(EX6, Y6, 50, 7);
	out.img = counter(FP6, iy, { r: 5, tone: 'result' });
	return {
		...out,
		axis: segment(25, Y6, 775, Y6, { tone: 'muted', width: 1.5 }),
		srcL: text(30, 36, 'light from the top of the Moon', { size: 15, anchor: 'start' }),
		th0: angle(OX6, Y6, 180 - deg(Math.atan(S0)), 180, { r: 70, tone: 'given' }),
		th0L: text(72, 126, 'θ₀', { size: 15, tone: 'given' }),
		thA: angle(EX6, Y6, 0, deg(Math.atan(-sOut)), { r: 30, tone: 'accent' }),
		thL: text(692, 136, 'θ', { size: 17, tone: 'accent' }),
		hDim: segment(FP6, Y6 + 3, FP6, iy - 6, { width: 1.5, tone: 'muted' }),
		hL: text(608, 170, '$h$', { size: 15, anchor: 'end' }),
		dim: segment(OX6, 60, FP6, 60, { arrow: 'both', width: 2, tone: 'muted' }),
		dimL: text((OX6 + FP6) / 2, 42, '$f_o$ = 100 cm', { size: 16 }),
		objL: text(120, 245, 'objective, $f_o$ = 100 cm', { size: 15 }),
		eyepL: text(690, 214, 'eyepiece, $f_e$ = 5 cm', { size: 15 }),
		work: panel(
			255,
			232,
			505,
			[
				'Objective: image at its focus, $h = f_o\\,\\theta_0$',
				'Eyepiece: $\\theta = \\dfrac{h}{f_e}$',
				'$M = \\dfrac{\\theta}{\\theta_0} = \\dfrac{f_o}{f_e}$',
				'$100 \\div 5 = 20$: $0.52^\\circ \\to 10.4^\\circ$'
			],
			{ title: 'Telescope', highlight: 2, lineH: 30 }
		)
	};
}

// ── Steps 7–9: the view through the eyepiece ────────────────────────────────
const VX = 600;
const VY = 225;
const VR = 150;
const MOON_K = 2.8; // drawn Moon radius per unit of magnifying power
const CRATERS = [
	[-0.35, -0.3, 0.16],
	[0.3, -0.1, 0.12],
	[-0.05, 0.35, 0.2],
	[0.4, 0.4, 0.08]
] as const;

function view(M: number, show = true, cx = VX, cy = VY, R = VR): Entities {
	const r = MOON_K * M;
	const a = show ? 1 : 0;
	const e: Entities = {
		view: disc(cx, cy, R, { tone: 'ink', fill: 0, width: 2.5 }),
		moon: disc(cx, cy, r, { tone: 'accent', fill: 0.35, width: 2, alpha: a })
	};
	CRATERS.forEach(([dx, dy, cr], k) => {
		e[`cr${k}`] = circle(cx + dx * r, cy + dy * r, Math.max(1, cr * r), {
			tone: 'muted',
			alpha: a
		});
	});
	return e;
}

/** The telescope tube to scale: objective at x 40, eyepiece fe cm behind its focus. */
function tube(fo: number, fe: number, k: number): Entities {
	const L = k * (fo + fe);
	return {
		tube: rect(40, 212, L, 26, { tone: 'muted', fill: 0.15, width: 2 }),
		obj: lensShape(40, 225, 32, 6),
		eyep: lensShape(40 + L, 225, 12, 5)
	};
}

function eyepieceScene(fe: number) {
	const M = 100 / fe;
	const th = num(MOON_DEG * M);
	return {
		scene: {
			entities: {
				...tube(100, fe, 3),
				tubeL: text(40 + 1.5 * (100 + fe), 190, `tube: ${num(100 + fe)} cm`, { size: 16 }),
				ref: disc(60, 320, MOON_K, { tone: 'accent', fill: 0.6, width: 1 }),
				refL: text(76, 320, '← bare eye, same scale', { size: 15, anchor: 'start' }),
				read: text(230, 110, `$M = \\dfrac{100}{${num(fe)}} = ${num(M)}$`, {
					size: 20,
					tone: 'result'
				}),
				...view(M),
				viewL: text(VX, 405, `Moon looks ${th}° wide`, { size: 17, tone: 'result' })
			}
		},
		metrics: { look: 'the Moon', th0: '0.52°', th: `${th}°`, M: num(M) }
	};
}

function clubScene(revealed: boolean) {
	return {
		scene: {
			entities: {
				...tube(150, 3, 2),
				objL: text(60, 170, '$f_o$ = 150 cm', { size: 16 }),
				eyepL: text(346, 280, '$f_e$ = 3.0 cm', { size: 16 }),
				read: text(200, 110, revealed ? 'M = 50' : 'M = ?', {
					size: 24,
					tone: revealed ? 'result' : 'unknown'
				}),
				...view(50, revealed),
				viewL: text(VX, 405, 'Moon looks 26° wide', {
					size: 17,
					tone: 'result',
					alpha: revealed ? 1 : 0
				})
			}
		},
		metrics: revealed
			? { look: 'the Moon', th0: '0.52°', th: '26°', M: '50' }
			: { look: 'the Moon', th0: '0.52°', th: '?', M: '?' }
	};
}

function recapScene(): Entities {
	return {
		...view(20, true, 200, 215, 150),
		viewL: text(200, 395, 'through the telescope: 20 ×', { size: 16, tone: 'result' }),
		work: panel(
			400,
			80,
			370,
			[
				'Magnifier: $M = \\dfrac{D}{f}$',
				'Microscope: $M = m_o \\times \\dfrac{D}{f_e}$',
				'Telescope: $M = \\dfrac{f_o}{f_e}$'
			],
			{ title: 'Magnifying power', highlight: 2 }
		)
	};
}

const lesson: LessonInput = {
	id: 'optical-instruments',
	title: 'Microscopes and telescopes',
	summary:
		'The Moon covers only half a degree of your sky. Two lenses make it fill ten degrees. Find out why “how big” really means “what angle”, and how microscopes and telescopes make that angle bigger.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['lens-power-and-combinations', 'the-eye'],
	metrics: [
		{ key: 'look', label: 'Looking at' },
		{ key: 'th0', label: 'Eye alone' },
		{ key: 'th', label: 'With the lens' },
		{ key: 'M', label: 'Magnifying' }
	],
	goals: [
		{
			text: 'Explain that how big something looks depends on the angle it makes at your eye',
			step: 2
		},
		{ text: 'Derive the magnifying power of a magnifying glass, $M = \\frac{D}{f}$', step: 4 },
		{
			text: 'Explain the compound microscope as an objective’s real image magnified by an eyepiece',
			step: 5
		},
		{
			text: 'Derive the magnifying power of a telescope, $M = \\frac{f_o}{f_e}$, and use it',
			step: 8
		}
	],
	steps: [
		{
			short: 'A tiny Moon',
			chapter: 'problem',
			title: 'How do two lenses make the Moon bigger?',
			body: [
				'The full Moon is 3474 km across and 384 000 km away. From your window it covers an angle of only about <b>half a degree</b>. Its craters are too small to make out.',
				'A school telescope has two lenses: a long-focus lens at the front and a short-focus one at your eye. Through it, the craters are plain to see. <b>How much bigger does it make the Moon look, and why?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Half a degree is about the width of your little fingernail held at arm’s length.'
			},
			changes: [
				'+ the Moon and your eye',
				'+ a telescope, objective 100 cm, eyepiece 5 cm',
				'+ “?”'
			],
			metrics: { look: 'the Moon, 3474 km', th0: '0.52°', th: '?', M: '?' },
			scene: { entities: moonScene() }
		},
		{
			short: 'Angle at the eye',
			chapter: 'explore',
			title: 'What makes something look big?',
			body: [
				'Slide the ant towards your eye. It doesn’t grow, but it makes a <b>bigger angle</b> at your eye, and the picture on your retina grows with it. How big a thing looks is its angle: its <b>angular size</b>.',
				'For small angles, angle (in radians) = height ÷ distance. Closer than 25 cm, your near point, the ant blurs. So the best your bare eye can do is $\\frac{5\\text{ mm}}{250\\text{ mm}} = 0.020$ rad $= 1.15°$.'
			],
			changes: ['− sky and telescope', '+ an ant and the angle it makes', '+ distance slider'],
			metrics: antScene(25).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'd', label: 'Distance (cm)', min: 10, max: 100, step: 5, value: 25 }]
			},
			scene: antScene(25).scene,
			live: (v) => antScene(Number(v.d))
		},
		{
			short: 'Which magnifier?',
			chapter: 'predict',
			title: 'Big lens or small lens?',
			body: [
				'You want to look at the ant through a magnifying glass. You can have a wide <b>+10 D</b> reading lens or a small <b>+20 D</b> jeweller’s loupe. Which makes the ant look bigger?'
			],
			revealBody: [
				'The loupe: it makes the ant look <b>5 times</b> bigger, the reading lens only 2.5 times. The width of a lens only decides how much light it collects and how much you see at once. The next step shows why the power is what counts.'
			],
			changes: [
				'− slider and angle',
				'+ a wide +10 D lens and a small +20 D loupe',
				'~ (after you answer) how much each magnifies'
			],
			metrics: { look: 'ant, 5 mm', th0: '1.15°', th: '?', M: '?' },
			predict: {
				question: 'Which makes the ant look bigger?',
				choices: [
					{
						text: 'the wide reading lens: more glass bends more light',
						hint: 'Width decides how much light a lens gathers, not how sharply it bends it. Bending is set by the curve of the faces, which the power measures.'
					},
					{ text: 'the small +20 D loupe', correct: true },
					{
						text: 'both the same: a magnifying glass is a magnifying glass',
						hint: 'The two lenses have different powers, so different focal lengths. A stronger lens bends light more sharply.'
					}
				]
			},
			scene: { entities: magnifiers(false) },
			live: ({ revealed }) => ({
				scene: { entities: magnifiers(revealed === true) },
				metrics:
					revealed === true
						? { look: 'ant, 5 mm', th0: '1.15°', th: '5.7°', M: '5 (loupe)' }
						: { look: 'ant, 5 mm', th0: '1.15°', th: '?', M: '?' }
			})
		},
		{
			short: 'Magnifying glass',
			chapter: 'derive',
			title: 'Why $M = \\frac{D}{f}$',
			body: [
				'Hold the loupe so the ant sits at its focus. Rays from the ant’s tip leave the lens <b>parallel</b>, so your relaxed eye sees the ant at an angle $\\theta = \\frac{h}{f}$, read off the ray through the centre, which goes straight.',
				'Without the lens, the best is $\\theta_0 = \\frac{h}{D}$ with $D = 25$ cm. The ratio is the <b>magnifying power</b> $M = \\frac{\\theta}{\\theta_0} = \\frac{D}{f}$. For the loupe, $f = 5$ cm and $M = 5$; for the reading lens, $f = 10$ cm and $M = 2.5$.'
			],
			callout: {
				kind: 'tip',
				text: 'Move the ant a little inside F and the image comes in to 25 cm: then $M = 1 + \\frac{D}{f} = 6$, a little more, but your eye has to strain to focus.'
			},
			changes: [
				'− the reading lens',
				'+ the ant at the loupe’s focus, with two rays',
				'+ the working'
			],
			metrics: { look: 'ant, 5 mm', th0: '1.15°', th: '5.7°', M: '5' },
			scene: { entities: loupeScene() }
		},
		{
			short: 'Compound microscope',
			chapter: 'derive',
			title: 'Two lenses: magnify, then magnify again',
			body: [
				'A microscope puts the cell <b>just beyond the focus</b> of a strong, short-focus lens, the objective. It makes a real, upside-down image 22 cm away, <b>10 times</b> as tall as the cell.',
				'The eyepiece is a magnifying glass for that image, placed so the image sits at its focus. It multiplies the angle by another $\\frac{25}{5} = 5$. Together: <b>$M = 10 \\times 5 = 50$</b>. A 0.2 mm onion cell, 0.046° to your bare eye, now covers 2.3°.'
			],
			callout: {
				kind: 'insight',
				text: 'The final view is upside down. Slide makers and microscope users get used to moving the slide the “wrong” way.'
			},
			changes: [
				'− the loupe',
				'+ objective, real image, eyepiece',
				'+ the working: the two magnifications multiply'
			],
			metrics: { look: 'onion cell, 0.2 mm', th0: '0.046°', th: '2.3°', M: '50' },
			scene: { entities: microscopeScene() }
		},
		{
			short: 'Telescope',
			chapter: 'derive',
			title: 'Why $M = \\frac{f_o}{f_e}$',
			body: [
				'Light from one edge of the Moon arrives as parallel rays, tilted by $\\theta_0$. The objective brings them to a point on its focal plane, a height $h = f_o\\theta_0$ from the axis. The eyepiece’s focus is at the same place, so the light leaves it parallel again, tilted by $\\theta = \\frac{h}{f_e}$.',
				'Divide: <b>$M = \\frac{f_o}{f_e}$</b> $= \\frac{100}{5} = 20$. The Moon now covers $20 \\times 0.52° = 10.4°$, and the craters show. The two lenses are $f_o + f_e = 105$ cm apart.'
			],
			callout: {
				kind: 'warn',
				text: 'The telescope doesn’t make a big Moon inside the tube. Its image is only $100 \\times 0.00904 = 0.90$ cm across. What the telescope enlarges is the angle at your eye.'
			},
			changes: [
				'− the microscope',
				'+ objective and eyepiece 105 cm apart',
				'+ the working: the angle grows by $\\frac{f_o}{f_e}$'
			],
			metrics: { look: 'the Moon, 3474 km', th0: '0.52°', th: '10.4°', M: '20' },
			scene: { entities: telescopeRays() }
		},
		{
			short: 'Swap the eyepiece',
			chapter: 'explore',
			title: 'Change the eyepiece',
			body: [
				'Telescopes come with a box of eyepieces. Slide to swap them. A <b>shorter</b> eyepiece focal length gives a bigger magnifying power, and the tube gets slightly shorter, since the lenses sit $f_o + f_e$ apart.',
				'With $f_e = 2.5$ cm, $M = 40$ and the Moon almost fills the view. With $f_e = 25$ cm, $M$ is only 4.'
			],
			changes: ['− the rays', '+ the view through the eyepiece', '+ eyepiece slider'],
			metrics: eyepieceScene(5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'fe', label: 'Eyepiece $f_e$ (cm)', min: 2.5, max: 25, step: 2.5, value: 5 }
				]
			},
			scene: eyepieceScene(5).scene,
			live: (v) => eyepieceScene(Number(v.fe))
		},
		{
			short: 'Kavalur telescope',
			chapter: 'technique',
			title: 'Work out the magnifying power',
			body: [
				'At a stargazing night near the Kavalur observatory, a club telescope has an objective of focal length 150 cm and an eyepiece of 3.0 cm. What is its magnifying power?'
			],
			revealBody: [
				'$M = \\frac{f_o}{f_e} = \\frac{150}{3.0} = 50$. The half-degree Moon now spans about $50 \\times 0.52° = 26°$, and the lenses are $153$ cm apart.'
			],
			changes: [
				'− slider',
				'+ a telescope with 150 cm and 3.0 cm lenses',
				'~ (after you answer) the Moon at 50 ×'
			],
			metrics: clubScene(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Magnifying power M = …',
				answer: 50,
				tolerance: 0.1,
				hints: [
					{
						values: [153],
						text: 'That is how far apart the lenses are, $f_o + f_e$. The magnifying power is a ratio.'
					},
					{
						values: [0.02],
						text: 'Upside down: the long-focus objective goes on top, $\\frac{f_o}{f_e}$.'
					},
					{
						values: [450],
						text: 'Multiplying gives $\\text{cm}^2$. Magnifying power has no unit: divide the two focal lengths.'
					}
				],
				otherHint: 'Use $M = \\frac{f_o}{f_e}$ with both in cm.'
			},
			scene: clubScene(false).scene,
			live: ({ revealed }) => clubScene(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>How big a thing looks is the <b>angle</b> it makes at your eye. Your bare eye does best at $D = 25$ cm.</li><li>Magnifying glass, object at F: <b>$M = \\frac{D}{f}$</b>. The power counts, not the width.</li><li>Microscope: the objective makes a real, enlarged image; the eyepiece magnifies it. <b>$M = m_o \\times \\frac{D}{f_e}$</b>.</li><li>Telescope: <b>$M = \\frac{f_o}{f_e}$</b>, lenses $f_o + f_e$ apart. It enlarges the angle, not the image.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why light bends at all. Picture light as a wave, and let every point on it start a new wave.'
			},
			changes: ['− the club telescope', '+ recap card'],
			metrics: { look: 'the Moon', th0: '0.52°', th: '10.4°', M: '20' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A magnifying glass has focal length 4.0 cm. Its magnifying power with the object at the focus ($D = 25$ cm)?',
			answer: 6.25,
			tolerance: 0.01,
			explain: '$M = D/f = 25/4.0 = 6.25$.'
		},
		{
			kind: 'choice',
			question: 'You want a telescope with more magnifying power. You should use…',
			choices: [
				{ text: 'a shorter objective and a longer eyepiece' },
				{ text: 'a wider objective of the same focal length' },
				{ text: 'a longer objective and a shorter eyepiece', correct: true },
				{ text: 'two lenses of equal focal length' }
			],
			explain:
				'$M = f_o/f_e$: a long objective focal length and a short eyepiece focal length give a big ratio.'
		},
		{
			kind: 'choice',
			question: 'A telescope makes the Moon look bigger because it…',
			choices: [
				{ text: 'makes a real image bigger than the Moon' },
				{ text: 'brings the Moon closer to you' },
				{ text: 'enlarges the angle the Moon makes at your eye', correct: true },
				{ text: 'lets in more light, which makes things bigger' }
			],
			explain:
				'How big something looks is the angle it makes at your eye; a telescope enlarges that angle, not the object.'
		}
	]
};

export default lesson;
