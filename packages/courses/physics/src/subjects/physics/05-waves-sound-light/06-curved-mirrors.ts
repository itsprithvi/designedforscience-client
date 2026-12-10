import type { Entity } from '@dfs/engine';
import { angle, arc, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/06-curved-mirrors.md
 * No physics kit yet: a curved mirror is a thick blue arc with short hatching
 * segments on its back, C/F/P are counter dots, rays are segments. Steps 2–4
 * reflect rays on the real arc (exact geometry); steps 5–8 use ray-diagram
 * rules, bouncing at the mirror's middle line.
 *
 * Scale: 6 scene units per cm along the axis, R = 40 cm (240 units), f = 20 cm.
 * Object/image heights: 15 units per cm, object 3 cm. Concave, f = 20:
 * u = 10 → 20 cm behind, ×2 upright; u = 20 → no image; u = 30 → 60 cm, ×2
 * upside down; u = 40 → 40 cm, ×1; u = 50 → 33.3 cm; u = 60 → 30 cm, ×0.5;
 * u = 70 → 28 cm, ×0.4. Convex, u = 30 → 12 cm behind, ×0.4.
 */

type Entities = Record<string, Entity>;
type Tone = 'accent' | 'given' | 'muted' | 'result';

const rad = (d: number) => (d * Math.PI) / 180;
const SX = 6; // scene units per cm along the axis
const SY = 15; // scene units per cm up and down (objects and images)
const Y = 240; // principal axis
const R = 240; // radius of curvature, scene units (40 cm)
const P = 640; // pole of the concave mirror
const C = P - R; // 400
const F = P - R / 2; // 520
const FCM = 20; // focal length, cm
const H_OBJ = 3; // object height, cm

/** "33.3", "60", "0.4" */
const fmt = (x: number) => String(Number(x.toFixed(1)));

const ray = (x1: number, y1: number, x2: number, y2: number, tone: Tone, arrow = true) =>
	segment(x1, y1, x2, y2, { tone, width: 2.5, ...(arrow ? { arrow: 'end' as const } : {}) });

const traced = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'given') =>
	segment(x1, y1, x2, y2, { tone, width: 2, dashed: true });

/** Carry the line P→T on past T and stop at the stage edge (or after `max` units). */
function onward(px: number, py: number, tx: number, ty: number, max = 600) {
	const dx = tx - px;
	const dy = ty - py;
	const len = Math.hypot(dx, dy) || 1;
	let t = max / len;
	if (dx < 0) t = Math.min(t, (40 - px) / dx);
	if (dx > 0) t = Math.min(t, (770 - px) / dx);
	if (dy < 0) t = Math.min(t, (30 - py) / dy);
	if (dy > 0) t = Math.min(t, (420 - py) / dy);
	return [px + t * dx, py + t * dy] as const;
}

/**
 * A mirror cut from a ball centred at (cx, Y), from angle a0 to a1 (degrees),
 * hatched on the outside (`out` = 1) or the inside (`out` = −1).
 */
function curved(cx: number, a0: number, a1: number, out: 1 | -1, alpha = 1): Entities {
	const pts: number[] = [];
	for (let k = 0; k <= 20; k++) {
		const a = rad(a0 + (k / 20) * (a1 - a0));
		pts.push(cx + R * Math.cos(a), Y - R * Math.sin(a));
	}
	const res: Entities = {
		mirror: polygon(pts, { open: true, tone: 'blue', width: 6, alpha })
	};
	for (let k = 0; k < 9; k++) {
		const a = rad(a0 + ((k + 0.5) / 9) * (a1 - a0));
		const x = cx + R * Math.cos(a);
		const y = Y - R * Math.sin(a);
		const r2 = R + out * 16;
		res[`h${k}`] = segment(x, y, cx + r2 * Math.cos(a + 0.05), Y - r2 * Math.sin(a + 0.05), {
			tone: 'muted',
			width: 1.5,
			alpha
		});
	}
	return res;
}

const concave = (alpha = 1) => curved(C, -25, 25, 1, alpha);

const axis = (x1 = 30, x2 = 770): Entities => ({
	axis: segment(x1, Y, x2, Y, { tone: 'muted', width: 1.5, dashed: true })
});

/** A labelled point on the axis (C, F or P). */
function mark(id: string, x: number, label: string, below = true, alpha = 1): Entities {
	return {
		[id]: counter(x, Y, { r: 5, tone: 'ink', alpha }),
		[`${id}L`]: text(x, below ? Y + 24 : Y - 24, label, { size: 17, alpha })
	};
}

/** Point where a ray parallel to the axis, at height h (units, up +), meets a concave arc. */
const hit = (h: number) => [C + Math.sqrt(R * R - h * h), Y - h] as const;

// ── Step 1: the two sides of a spoon ────────────────────────────────────────
function spoon(id: string, x: number, label: string, look: string): Entities {
	const pts: number[] = [];
	for (let k = 0; k < 36; k++) {
		const t = (k / 36) * 2 * Math.PI;
		pts.push(x + 72 * Math.cos(t), 200 + 98 * Math.sin(t));
	}
	return {
		[`${id}Bowl`]: polygon(pts, { tone: 'muted', fill: 0.18, width: 3 }),
		[`${id}Handle`]: rect(x - 9, 298, 18, 100, { tone: 'muted', fill: 0.3, width: 2 }),
		[`${id}L`]: text(x, 80, label, { size: 17 }),
		[`${id}Look`]: text(x + 22, 350, look, { size: 16, tone: 'result', anchor: 'start' })
	};
}

function spoons(): Entities {
	return {
		...spoon('a', 200, 'inside of the bowl', 'upside down'),
		...spoon('b', 540, 'back of the spoon', 'upright and small'),
		youA: counter(200, 200, {
			style: 'person',
			r: 30,
			tone: 'accent',
			flipY: -1,
			origin: [200, 200]
		}),
		youB: counter(540, 205, { style: 'person', r: 18, tone: 'accent' }),
		q: text(400, 36, 'Same spoon, two different images. Why?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: slices of a ball ────────────────────────────────────────────────
const NORMALS = [-20, -10, 0, 10, 20];

function slices(kind: 'concave' | 'convex') {
	const cave = kind === 'concave';
	const out: Entities = {
		ball: arc(C, Y, R, -50, 50, { tone: 'muted', dashed: true }),
		...curved(C, -25, 25, cave ? 1 : -1),
		...mark('C', C, 'C'),
		Pdot: counter(P, Y, { r: 5, tone: 'ink' }),
		PL: text(cave ? P + 18 : P - 18, Y + 24, 'P', { size: 17 }),
		dimR: segment(C, 130, P, 130, { arrow: 'both', width: 2, tone: 'muted' }),
		dimRL: text((C + P) / 2, 112, 'R = 40 cm', { size: 17 })
	};
	NORMALS.forEach((a, k) => {
		const c = Math.cos(rad(a));
		const s = Math.sin(rad(a));
		const r1 = cave ? 30 : R;
		const r2 = cave ? R : R + 90;
		out[`n${k}`] = segment(C + r1 * c, Y - r1 * s, C + r2 * c, Y - r2 * s, {
			tone: 'muted',
			width: 1.5,
			dashed: true
		});
	});
	out.light = cave
		? segment(110, 330, 230, 330, { arrow: 'end', tone: 'accent', width: 3 })
		: segment(770, 400, 690, 360, { arrow: 'end', tone: 'accent', width: 3 });
	out.lightL = cave
		? text(170, 358, 'light comes from here', { size: 15, tone: 'accent' })
		: text(770, 425, 'light comes from here', { size: 15, tone: 'accent', anchor: 'end' });
	out.kindL = text(
		255,
		60,
		cave
			? 'concave: caves in, like the bowl of a spoon'
			: 'convex: bulges out, like the back of a spoon',
		{ size: 17, tone: 'blue' }
	);
	return {
		scene: { entities: out },
		metrics: { R: '40 cm', f: '?', u: '?', img: '?' }
	};
}

// ── Step 3: parallel light meets at F ───────────────────────────────────────
const HEIGHTS = [70, 30, -30, -70];

function sunlight(revealed: boolean): Entities {
	const out: Entities = {
		...axis(),
		...concave(),
		...mark('C', C, 'C')
	};
	HEIGHTS.forEach((h, k) => {
		const [hx, hy] = hit(h);
		out[`in${k}`] = ray(40, hy, hx, hy, 'accent', !revealed);
		if (revealed) {
			const [ex, ey] = onward(hx, hy, F, Y, 330);
			out[`out${k}`] = ray(hx, hy, ex, ey, 'given');
		}
	});
	if (revealed) {
		out.F = counter(F, Y, { r: 5, tone: 'ink' });
		out.FL = text(F, Y + 32, 'focus F', { size: 17 });
		out.dimF = segment(F, 395, P, 395, { arrow: 'both', width: 2, tone: 'result' });
		out.dimFL = text((F + P) / 2, 415, 'f = 20 cm', { size: 17, tone: 'result' });
	} else
		out.q = text(400, 60, 'Where do the rays go after they bounce?', { size: 22, tone: 'unknown' });
	out.sunL = text(150, 140, 'parallel light from the Sun', { size: 16, tone: 'accent' });
	return out;
}

// ── Step 4: why f = R/2 ─────────────────────────────────────────────────────
/** The point r units from (x, y) in direction d (degrees, counter-clockwise). */
const at = (x: number, y: number, d: number, r: number) =>
	[x + r * Math.cos(rad(d)), y - r * Math.sin(rad(d))] as const;

function focusProof(): Entities {
	const h = 60;
	const [mx, my] = hit(h);
	const th = (Math.asin(h / R) * 180) / Math.PI; // angle of CM above the axis
	const fx = C + R / (2 * Math.cos(rad(th))); // where the bounced ray really crosses
	const [ex, ey] = onward(mx, my, fx, Y, 260);
	return {
		...axis(330, 770),
		...concave(),
		...mark('C', C, 'C'),
		F: counter(fx, Y, { r: 5, tone: 'ink' }),
		FL: text(fx, Y + 24, 'F', { size: 17 }),
		Pdot: counter(P, Y, { r: 5, tone: 'ink' }),
		PL: text(P + 18, Y + 24, 'P', { size: 17 }),
		in1: ray(340, my, mx, my, 'accent', false),
		out1: ray(mx, my, ex, ey, 'given'),
		normal: segment(C, Y, mx + 0.25 * (mx - C), my + 0.25 * (my - Y), {
			tone: 'muted',
			width: 1.5,
			dashed: true
		}),
		tri: polygon([C, Y, fx, Y, mx, my], { tone: 'given', fill: 0.2, width: 1 }),
		aIn: angle(mx, my, 180, 180 + th, { r: 72, tone: 'accent' }),
		aOut: angle(mx, my, 180 + th, 180 + 2 * th, { r: 92, tone: 'given' }),
		aC: angle(C, Y, 0, th, { r: 60, tone: 'accent' }),
		thIn: text(...at(mx, my, 180 + th / 2, 92), '$\\theta$', { size: 18, tone: 'accent' }),
		thOut: text(...at(mx, my, 180 + 1.5 * th, 112), '$\\theta$', { size: 18, tone: 'given' }),
		thC: text(...at(C, Y, th / 2, 80), '$\\theta$', { size: 18, tone: 'accent' }),
		mL: text(mx - 8, my - 26, '$M$', { size: 18, anchor: 'end' }),
		work: panel(
			30,
			40,
			290,
			[
				'$CM$ is a normal (a radius)',
				'in and out: both $\\theta$',
				'ray parallel to $CP$: $\\theta$ at $C$',
				'two equal angles: $CF = FM$',
				'$FM \\approx FP$, so $f = \\tfrac12 R$'
			],
			{ title: 'Why $f = \\tfrac12 R$', size: 16, lineH: 36, highlight: 4 }
		)
	};
}

// ── Step 5: the image in a concave mirror ───────────────────────────────────
interface Image {
	v: number; // cm; negative = behind the mirror; Infinity = none
	m: number; // magnification (− = upside down)
}

function concaveImage(u: number): Image {
	if (u === FCM) return { v: Infinity, m: Infinity };
	const v = (u * FCM) / (u - FCM);
	return { v, m: -v / u };
}

function sizeWord(m: number) {
	const a = Math.abs(m);
	if (Math.abs(a - 1) < 0.01) return 'same size';
	if (Math.abs(a - 0.5) < 0.01) return 'half as tall';
	if (Math.abs(a - 2 / 3) < 0.01) return 'two-thirds as tall';
	return `${fmt(a)}× as tall`;
}

function describe(img: Image) {
	if (!Number.isFinite(img.v)) return 'no image: the light leaves parallel';
	const where = img.v > 0 ? `${fmt(img.v)} cm away` : `${fmt(-img.v)} cm behind`;
	return `${where}, ${img.m < 0 ? 'upside down' : 'upright'}, ${sizeWord(img.m)}`;
}

/** Ray diagram for an object u cm in front of a mirror whose pole is at `pole`. */
function diagram(u: number, pole: number, focusX: number, img: Image): Entities {
	const ox = pole - SX * u;
	const top = Y - SY * H_OBJ;
	const out: Entities = {
		obj: segment(ox, Y, ox, top, { arrow: 'end', tone: 'accent', width: 4 }),
		objL: text(ox, top - 18, 'object', { size: 15, tone: 'accent' })
	};
	// Ray 1: parallel to the axis, then through (or away from) the focus.
	out.r1a = ray(ox, top, pole, top, 'given', false);
	const [e1x, e1y] =
		focusX < pole
			? onward(pole, top, focusX, Y)
			: onward(pole, top, 2 * pole - focusX, 2 * top - Y);
	out.r1b = ray(pole, top, e1x, e1y, 'given');
	// Ray 2: to the pole, back at an equal angle.
	out.r2a = ray(ox, top, pole, Y, 'accent', false);
	const [e2x, e2y] = onward(pole, Y, ox, 2 * Y - top);
	out.r2b = ray(pole, Y, e2x, e2y, 'accent');
	if (Number.isFinite(img.v)) {
		const ix = pole - SX * img.v;
		const tip = Y - SY * H_OBJ * img.m;
		out.img = segment(ix, Y, ix, tip, { arrow: 'end', tone: 'result', width: 4 });
		out.imgL = text(ix, tip + (img.m < 0 ? 22 : -18), 'image', { size: 15, tone: 'result' });
		if (img.v < 0) {
			out.t1 = traced(pole, top, ix, tip);
			out.t2 = traced(pole, Y, ix, tip, 'accent');
		}
	}
	return out;
}

function candle(u: number) {
	const img = concaveImage(u);
	const d = describe(img);
	return {
		scene: {
			entities: {
				...axis(),
				...concave(),
				...mark('C', C, 'C'),
				...mark('F', F, 'F'),
				Pdot: counter(P, Y, { r: 5, tone: 'ink' }),
				PL: text(P + 18, Y + 24, 'P', { size: 17 }),
				...diagram(u, P, F, img),
				read: text(770, 50, `u = ${u} cm → ${Number.isFinite(img.v) ? 'image ' : ''}${d}`, {
					size: 17,
					tone: 'result',
					anchor: 'end'
				})
			}
		},
		metrics: { R: '40 cm', f: '20 cm', u: `${u} cm`, img: d }
	};
}

// ── Step 6: a bulb at the focus ─────────────────────────────────────────────
function torchBeam(): Entities {
	const out: Entities = {
		...axis(),
		...concave(),
		...mark('C', C, 'C'),
		bulb: counter(F, Y, { r: 10, tone: 'given' }),
		bulbL: text(F - 10, Y + 42, 'bulb at F', { size: 16 })
	};
	HEIGHTS.forEach((h, k) => {
		const [hx, hy] = hit(h);
		out[`in${k}`] = ray(F, Y, hx, hy, 'given');
		out[`out${k}`] = ray(hx, hy, 60, hy, 'given');
	});
	out.beamL = text(150, 140, 'a parallel beam', { size: 17, tone: 'given' });
	out.useL = text(150, 360, 'torch, car headlight', { size: 16, tone: 'muted' });
	return out;
}

// ── Step 7: convex mirrors ──────────────────────────────────────────────────
const VP = 520; // pole of the convex mirror
const VC = VP + R; // 760
const VF = VP + R / 2; // 640

function convexMirror(alpha = 1): Entities {
	return curved(VC, 155, 205, -1, alpha);
}

function convexScene(kind: 'light' | 'car') {
	const out: Entities = {
		...axis(),
		...convexMirror(),
		...mark('F', VF, 'F'),
		...mark('C', VC, 'C'),
		Pdot: counter(VP, Y, { r: 5, tone: 'ink' }),
		PL: text(VP - 18, Y + 24, 'P', { size: 17 })
	};
	if (kind === 'light') {
		HEIGHTS.forEach((h, k) => {
			const hx = VC - Math.sqrt(R * R - h * h);
			const hy = Y - h;
			out[`in${k}`] = ray(40, hy, hx, hy, 'accent');
			const [ex, ey] = onward(hx, hy, 2 * hx - VF, 2 * hy - Y, 260);
			out[`out${k}`] = ray(hx, hy, ex, ey, 'given');
			out[`t${k}`] = traced(hx, hy, VF, Y);
		});
		out.kindL = text(250, 60, 'spreads out, as if from F', { size: 18, tone: 'given' });
	} else {
		const u = 30;
		const v = (u * FCM) / (u + FCM); // 12 cm behind
		Object.assign(out, diagram(u, VP, VF, { v: -v, m: v / u }));
		out.objL = text(VP - SX * u, Y - SY * H_OBJ - 18, 'the car, 30 cm away', {
			size: 15,
			tone: 'accent'
		});
		out.imgL = text(660, 178, 'image: upright, 0.4× as tall', { size: 15, tone: 'result' });
	}
	return {
		scene: { entities: out },
		metrics:
			kind === 'light'
				? { R: '40 cm', f: '20 cm (behind)', u: '?', img: 'rays spread out' }
				: {
						R: '40 cm',
						f: '20 cm (behind)',
						u: '30 cm',
						img: '12 cm behind, upright, 0.4× as tall'
					}
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const out: Entities = {};
	const left = sunlight(true);
	delete left.dimF;
	delete left.dimFL;
	delete left.sunL;
	for (const [k, e] of Object.entries(left))
		out[`L_${k}`] = { ...e, scale: 0.5, origin: [400, Y], tx: -190, ty: -40 };
	const right = convexScene('light').scene.entities;
	delete right.kindL;
	for (const [k, e] of Object.entries(right))
		out[`R_${k}`] = { ...e, scale: 0.5, origin: [400, Y], tx: 190, ty: -40 };
	out.rule = text(
		400,
		390,
		'Concave gathers light at F. Convex spreads it out. $f = \\tfrac12 R$.',
		{
			size: 20
		}
	);
	return out;
}

const lesson: LessonInput = {
	id: 'curved-mirrors',
	title: 'Curved mirrors: spoons and shaving mirrors',
	summary:
		'Look into a shiny spoon and you are upside down; turn it over and you are upright and tiny. One rule of reflection explains both, and the torch, the solar cooker and the car mirror too.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['reflection'],
	metrics: [
		{ key: 'R', label: 'Radius of curvature' },
		{ key: 'f', label: 'Focal length' },
		{ key: 'u', label: 'Object distance' },
		{ key: 'img', label: 'Image' }
	],
	goals: [
		{
			text: 'Tell concave and convex mirrors apart, and name the centre of curvature, the radius of curvature and the pole',
			step: 2
		},
		{
			text: 'See that parallel light meets at the focus of a concave mirror, and prove that the focal length is half the radius of curvature',
			step: 4
		},
		{
			text: 'Find the image in a concave mirror with two rays, and see when it is upside down or upright and bigger',
			step: 5
		},
		{
			text: 'Explain why a convex mirror always gives a small upright image and a wide view',
			step: 7
		}
	],
	steps: [
		{
			short: 'Two sides of a spoon',
			chapter: 'problem',
			title: 'Why does a spoon turn you upside down?',
			body: [
				'Look into the bowl of a shiny steel spoon, held at arm’s length. Your face is <b>upside down</b>.',
				'Turn the spoon over and look at its back. Now you are <b>upright</b>, but smaller. It is the same spoon and the same light. <b>Why does the curve flip you on one side and shrink you on the other?</b>'
			],
			changes: ['+ two spoons', '+ the two images you see'],
			metrics: { R: '?', f: '?', u: '?', img: '?' },
			scene: { entities: spoons() }
		},
		{
			short: 'Slices of a ball',
			chapter: 'explore',
			title: 'Concave and convex',
			body: [
				'A curved mirror is a slice of a hollow shiny ball. If light hits the inside, it is <b>concave</b> (it caves in). If light hits the outside, it is <b>convex</b> (it bulges out).',
				'The centre of the ball is the <b>centre of curvature</b> C, and its radius is the <b>radius of curvature</b> R. The middle of the mirror is the <b>pole</b> P. Each tiny bit of the mirror is a flat mirror whose normal points straight at C. So the law of reflection still works, bit by bit.'
			],
			changes: [
				'− spoons',
				'+ mirror cut from a ball',
				'+ C, P and R = 40 cm',
				'+ normals through C',
				'+ switch: concave or convex'
			],
			metrics: slices('concave').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Mirror',
				value: 'concave',
				options: [
					{ value: 'concave', label: 'Concave' },
					{ value: 'convex', label: 'Convex' }
				]
			},
			scene: slices('concave').scene,
			live: (v) => slices(String(v.kind) === 'convex' ? 'convex' : 'concave')
		},
		{
			short: 'Sunlight on a mirror',
			chapter: 'predict',
			title: 'Where does parallel light go?',
			body: [
				'Sunlight arrives in parallel rays. Point a concave mirror at the Sun. Where do the rays go after they bounce?'
			],
			revealBody: [
				'Each ray bounces off its little bit of mirror with $r = i$, and they all cross at one point: the <b>focus</b> F. Its distance from the mirror is the <b>focal length</b> $f$. Here $f = 20$ cm, half of $R$.'
			],
			callout: {
				kind: 'warn',
				text: 'The focus is not the centre of curvature. Parallel light meets halfway between C and the mirror: $f = 20$ cm, not 40 cm.'
			},
			changes: [
				'− toggle',
				'+ four parallel rays',
				'~ (after you answer) the rays bounce through the focus'
			],
			metrics: { R: '40 cm', f: '?', u: '?', img: '?' },
			predict: {
				question: 'After bouncing, the parallel rays…',
				choices: [
					{
						text: 'come straight back, still parallel',
						hint: 'Only a flat mirror sends them back parallel. Here each bit of mirror is tilted a different way.'
					},
					{ text: 'all meet at one point, halfway to C', correct: true },
					{
						text: 'all meet at the centre of curvature C',
						hint: 'A ray only comes straight back if it travels along a normal, through C. These rays are parallel to the axis.'
					},
					{
						text: 'spread out',
						hint: 'Spreading out is what a convex mirror does. The concave mirror’s bits are tilted inwards.'
					}
				]
			},
			scene: { entities: sunlight(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sunlight(true) },
							metrics: { R: '40 cm', f: '20 cm', u: '?', img: '?' }
						}
					: {}
		},
		{
			short: 'Why halfway?',
			chapter: 'derive',
			title: 'The focal length is half the radius',
			body: [
				'Follow one ray. The normal at M is the radius CM. The ray arrives at angle $\\theta$ to it and leaves at $\\theta$ on the other side.',
				'The incoming ray is parallel to the axis, so CM also makes angle $\\theta$ with the axis at C. A triangle with two equal angles has two equal sides, so $CF = FM$. For a gently curved mirror FM is almost the same as FP. So F sits halfway: <b>$f = \\tfrac12 R$</b>, and $\\tfrac12 \\times 40$ cm $= 20$ cm.'
			],
			callout: {
				kind: 'tip',
				text: 'Rays far from the axis cross a little closer to the mirror (a ray 10 cm out crosses 19.3 cm away), so the image blurs. That is why real mirrors are only gently curved.'
			},
			changes: [
				'− the other three rays',
				'+ the normal CM and three equal angles',
				'+ the reasoning, line by line'
			],
			metrics: { R: '40 cm', f: '20 cm', u: '?', img: '?' },
			scene: { entities: focusProof() }
		},
		{
			short: 'Move the object',
			chapter: 'explore',
			title: 'Upside down, or upright and bigger',
			body: [
				'Use two rays you can predict. A ray parallel to the axis bounces through F. A ray to the pole bounces back at an equal angle, because the normal there is the axis. Where they cross is the image.',
				'Slide the object. Farther than F, the image is <b>real and upside down</b>: the spoon held at arm’s length. Closer than F, the rays spread out and seem to come from behind the mirror: an <b>upright, bigger, virtual</b> image. That is the shaving mirror.'
			],
			callout: {
				kind: 'concept',
				text: 'A real image is where light really meets: you can catch it on paper. A virtual image is where light only seems to come from.'
			},
			changes: [
				'− the derivation',
				'+ object arrow and its image',
				'+ two rays from its tip',
				'+ object-distance slider'
			],
			metrics: candle(30).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'u', label: 'Object distance (cm)', min: 10, max: 70, step: 10, value: 30 }
				]
			},
			scene: candle(30).scene,
			live: (v) => candle(Number(v.u))
		},
		{
			short: 'Torches and cookers',
			chapter: 'insight',
			title: 'Run the light backwards',
			body: [
				'Light can always run backwards along its path. Parallel light bounces through F, so light that starts at F bounces out <b>parallel</b>.',
				'That is how a torch works: its bulb sits at the focus of a concave reflector, and the beam stays narrow for a long way. A solar cooker does the reverse. Its big concave dish catches parallel sunlight and gathers it at F, where the pot sits.'
			],
			changes: ['− object and slider', '+ bulb at the focus', '+ parallel beam going out'],
			metrics: { R: '40 cm', f: '20 cm', u: '20 cm (the bulb)', img: 'none: a parallel beam' },
			scene: { entities: torchBeam() }
		},
		{
			short: 'Car mirrors',
			chapter: 'explore',
			title: 'Convex mirrors: small, upright, wide',
			body: [
				'On a convex mirror the bits tilt outwards, so parallel light spreads out as if it came from a focus <b>behind</b> the mirror.',
				'Every image in a convex mirror is <b>upright, smaller and virtual</b>, wherever the object is. Small images mean a lot fits in, so you see a <b>wide view</b>. That is why car side mirrors and the round mirrors on sharp hill-road bends are convex.'
			],
			callout: {
				kind: 'warn',
				text: 'Because the image is small, your brain thinks the car is far away. That is why car mirrors warn: “Objects in mirror are closer than they appear.”'
			},
			changes: ['− bulb', '+ convex mirror with F behind it', '+ switch: parallel light or a car'],
			metrics: convexScene('light').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Show',
				value: 'light',
				options: [
					{ value: 'light', label: 'Parallel light' },
					{ value: 'car', label: 'A car behind you' }
				]
			},
			scene: convexScene('light').scene,
			live: (v) => convexScene(String(v.kind) === 'car' ? 'car' : 'light')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A curved mirror is a slice of a ball: <b>concave</b> caves in, <b>convex</b> bulges out.</li><li>Each tiny bit obeys $r = i$, with its normal pointing at the centre of curvature C.</li><li>Parallel light meets at the <b>focus</b> F of a concave mirror: <b>$f = \\tfrac12 R$</b>.</li><li>Concave: far object → real, upside down. Closer than F → upright, bigger, virtual.</li><li>Convex: always upright, smaller and virtual, with a wide view.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: light doesn’t only bounce. When it passes into water or glass it bends, and a straw looks broken.'
			},
			changes: ['− toggle', '+ both mirrors and the rule'],
			metrics: { R: '40 cm', f: '20 cm', u: '?', img: '?' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A concave mirror has a radius of curvature of 40 cm. What is its focal length, in cm?',
			answer: 20,
			unit: 'cm',
			explain: '$f = \\tfrac12 R = \\tfrac12 \\times 40 = 20$ cm.'
		},
		{
			kind: 'choice',
			question: 'Shops use convex mirrors to watch the aisles. Why?',
			choices: [
				{ text: 'They make things bigger' },
				{ text: 'They give a wide view, with small upright images', correct: true },
				{ text: 'They make real images' },
				{ text: 'They focus sunlight' }
			],
			explain:
				'A convex mirror always gives an upright, smaller, virtual image, and shows a wide area.'
		},
		{
			kind: 'choice',
			question:
				'You hold your face closer than the focus of a concave make-up mirror. Your image is…',
			choices: [
				{ text: 'upright, bigger and virtual', correct: true },
				{ text: 'upside down and real' },
				{ text: 'upright and smaller' },
				{ text: 'not formed at all' }
			],
			explain: 'Closer than F, a concave mirror gives an upright, magnified, virtual image.'
		}
	]
};

export default lesson;
