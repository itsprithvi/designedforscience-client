import type { Entity, Tone } from '@dfs/engine';
import { arc, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/11-dispersion-and-colour.md
 * No physics kit yet: prisms are polygons and rays are segments traced with
 * Snell's law (vector form) in this file. Real crown-glass indices give red
 * 38.1° to violet 39.8° of turning; the picture uses indices spread 8 times
 * wider (1.517 + 8(n − 1.517)) so the colours can be told apart, and says so.
 * The raindrop uses water (red 1.331, violet 1.343), spread 3 times wider.
 * Step 4 redraws the same prism pieces at 0.55 times the size (same ids).
 */

type Entities = Record<string, Entity>;
type V = [number, number];

// ── The six colours ─────────────────────────────────────────────────────────
interface Colour {
	name: string;
	tone: Tone;
	/** Real refractive index of crown glass. */
	n: number;
	/** Real angle turned by the prism (50° in, 60° corner), as shown. */
	turn: string;
	/** Speed in the glass, km/s. */
	speed: string;
}
const COLOURS: Colour[] = [
	{ name: 'red', tone: 'error', n: 1.51, turn: '38.1°', speed: '198 700 km/s' },
	{ name: 'orange', tone: 'accent', n: 1.513, turn: '38.3°', speed: '198 300 km/s' },
	{ name: 'yellow', tone: 'given', n: 1.515, turn: '38.5°', speed: '198 000 km/s' },
	{ name: 'green', tone: 'result', n: 1.519, turn: '38.9°', speed: '197 500 km/s' },
	{ name: 'blue', tone: 'blue', n: 1.523, turn: '39.2°', speed: '197 000 km/s' },
	{ name: 'violet', tone: 'unknown', n: 1.53, turn: '39.8°', speed: '196 100 km/s' }
];
/** Drawn index: the real spread between colours, 8 times wider. */
const drawn = (n: number) => 1.517 + 8 * (n - 1.517);

// ── Vector helpers ──────────────────────────────────────────────────────────
const add = (p: V, d: V, t: number): V => [p[0] + t * d[0], p[1] + t * d[1]];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1];
/** Refract direction d at a surface whose unit normal `nrm` points back towards the incoming side; eta = n1 / n2. */
function refract(d: V, nrm: V, eta: number): V {
	const ci = -dot(d, nrm);
	const k = Math.max(0, 1 - eta * eta * (1 - ci * ci));
	const a = eta * ci - Math.sqrt(k);
	return [eta * d[0] + a * nrm[0], eta * d[1] + a * nrm[1]];
}
/** Where the ray p + t d meets the line through a and b. */
function meet(p: V, d: V, a: V, b: V): V {
	const ex = b[0] - a[0];
	const ey = b[1] - a[1];
	const den = -d[0] * ey + d[1] * ex;
	const rx = a[0] - p[0];
	const ry = a[1] - p[1];
	const t = (-rx * ey + ry * ex) / den;
	return add(p, d, t);
}
/** Point on the ray p + t d where x = x0. */
const atX = (p: V, d: V, x0: number): V => add(p, d, (x0 - p[0]) / d[0]);

// ── The prism set-up (scene units at full size) ─────────────────────────────
const SIDE = 230;
const H = (SIDE * Math.sqrt(3)) / 2;
const A: V = [330, 100];
const B: V = [330 - SIDE / 2, 100 + H];
const C: V = [330 + SIDE / 2, 100 + H];
const GAP = 16;
const TL: V = [A[0] + GAP, A[1]];
const TR: V = [A[0] + GAP + SIDE, A[1]];
const BT: V = [C[0] + GAP, C[1]];
const R3 = Math.sqrt(3) / 2;
const D0: V = [Math.cos((20 * Math.PI) / 180), -Math.sin((20 * Math.PI) / 180)];
const E1: V = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
const START = atX(E1, D0, 40);
const SCREEN_X = 690;

interface Path {
	e2: V;
	/** Where the ray from the first prism lands on the screen. */
	hit: V;
	/** Second prism: entry and exit points. */
	f1: V;
	f2: V;
}
function trace(n: number): Path {
	const nd = drawn(n);
	const d1 = refract(D0, [-R3, -0.5], 1 / nd);
	const e2 = meet(E1, d1, A, C);
	const d2 = refract(d1, [-R3, 0.5], nd);
	const hit = atX(e2, d2, SCREEN_X);
	const f1 = meet(e2, d2, TL, BT);
	const d3 = refract(d2, [-R3, 0.5], 1 / nd);
	const f2 = meet(f1, d3, TR, BT);
	return { e2, hit, f1, f2 };
}
const PATHS = COLOURS.map((c) => trace(c.n));

/** Placement: full size (k = 1) or shrunk towards the top-left corner (step 4). */
interface Place {
	k: number;
}
const FULL: Place = { k: 1 };
const SMALL: Place = { k: 0.55 };
const m = (p: Place, v: V): V => [20 + p.k * (v[0] - 20), 70 + p.k * (v[1] - 70)];
const seg = (p: Place, a: V, b: V, o: Partial<Parameters<typeof segment>[4]> = {}) => {
	const [x1, y1] = m(p, a);
	const [x2, y2] = m(p, b);
	return segment(x1, y1, x2, y2, o);
};
const poly = (p: Place, pts: V[], o: Parameters<typeof polygon>[1] = {}) =>
	polygon(
		pts.flatMap((v) => m(p, v)),
		o
	);

/** Beam, prism and screen; with `labels` the beam and prism are named. */
function base(p: Place, labels = true): Entities {
	const out: Entities = {
		prism: poly(p, [A, B, C], { tone: 'blue', fill: 0.18 }),
		screen: poly(
			p,
			[
				[SCREEN_X, 110],
				[SCREEN_X + 12, 110],
				[SCREEN_X + 12, 395],
				[SCREEN_X, 395]
			],
			{ tone: 'muted', fill: 0.15 }
		),
		beam: seg(p, START, E1, { tone: 'ink', width: 4 })
	};
	if (labels) {
		const [lx, ly] = m(p, [330, 322]);
		out.prismL = text(lx, ly, 'glass prism', { size: 16 });
		const [bx, by] = m(p, [140, 222]);
		out.beamL = text(bx, by, 'white sunlight', { size: 16 });
	}
	return out;
}

/** Colour names beside the screen, evenly spaced from the red hit to the violet hit (at least 19 apart). */
const NAME_GAP = Math.max(19, (PATHS[5]!.hit[1] - PATHS[0]!.hit[1]) / 5);
const NAME_MID = (PATHS[0]!.hit[1] + PATHS[5]!.hit[1]) / 2;
const NAME_Y = COLOURS.map((_, i) => NAME_MID + (i - 2.5) * NAME_GAP);

/** Six coloured rays from the first prism to the screen, with colour names. */
function fan(p: Place, names: 'all' | 'ends' | 'none' = 'all'): Entities {
	const out: Entities = {};
	COLOURS.forEach((c, i) => {
		const q = PATHS[i]!;
		out[`a${i}`] = seg(p, E1, q.e2, { tone: c.tone, width: 2.5 });
		out[`b${i}`] = seg(p, q.e2, q.hit, { tone: c.tone, width: 2.5 });
		const show = names === 'all' || (names === 'ends' && (i === 0 || i === 5));
		if (show) {
			const [x, y] = m(p, [SCREEN_X + 22, NAME_Y[i]!]);
			out[`n${i}`] = text(x, y, c.name, { size: 14, tone: c.tone, anchor: 'start' });
		}
	});
	return out;
}

const NOTE = text(778, 418, 'spread drawn wider than real', {
	size: 14,
	tone: 'muted',
	anchor: 'end',
	bold: false
});

// ── Steps 1–2 ───────────────────────────────────────────────────────────────
function question(q: string, revealed: boolean): Entities {
	const out: Entities = { ...base(FULL), q: text(360, 40, q, { size: 22, tone: 'unknown' }) };
	if (revealed) Object.assign(out, fan(FULL), { note: NOTE });
	else out.mark = text(740, 250, '?', { size: 44, tone: 'unknown' });
	return out;
}

// ── Step 3: one colour at a time ────────────────────────────────────────────
function oneColour(i: number) {
	const c = COLOURS[i]!;
	const q = PATHS[i]!;
	const end = atX(E1, D0, 680);
	const out: Entities = {
		...base(FULL),
		straight: segment(E1[0], E1[1], end[0], end[1], { dashed: true, width: 1.5, tone: 'muted' }),
		straightL: text(560, 62, 'straight on', { size: 15, tone: 'muted' }),
		a: segment(E1[0], E1[1], q.e2[0], q.e2[1], { tone: c.tone, width: 3.5 }),
		b: segment(q.e2[0], q.e2[1], q.hit[0], q.hit[1], { tone: c.tone, width: 3.5 }),
		read: text(360, 395, `${c.name}: turned by ${c.turn}`, { size: 20, tone: c.tone }),
		note: NOTE
	};
	COLOURS.forEach((cc, j) => {
		const y = PATHS[j]!.hit[1];
		out[`t${j}`] = segment(SCREEN_X + 14, y, SCREEN_X + (j === i ? 34 : 24), y, {
			tone: cc.tone,
			width: j === i ? 4 : 2
		});
	});
	out.tL = text(SCREEN_X + 40, q.hit[1], c.name, { size: 14, tone: c.tone, anchor: 'start' });
	return {
		scene: { entities: out },
		metrics: { light: `${c.name} light`, see: `${c.name} light`, turn: c.turn }
	};
}

// ── Step 4: why the colours split ───────────────────────────────────────────
function why(): Entities {
	return {
		...base(SMALL, false),
		...fan(SMALL, 'ends'),
		speeds: panel(
			458,
			95,
			318,
			[
				'any colour in air: 300 000 km/s',
				'red in glass: 198 700 km/s',
				'green in glass: 197 500 km/s',
				'violet in glass: 196 100 km/s',
				'slower in glass → bends more'
			],
			{ title: 'Speed of light', size: 16, highlight: 4 }
		),
		note: text(230, 300, 'spread drawn wider than real', { size: 14, tone: 'muted', bold: false })
	};
}

// ── Step 5: back to white ───────────────────────────────────────────────────
function twoPrisms(two: boolean) {
	const out: Entities = {
		...base(FULL),
		prism2: polygon([...TL, ...TR, ...BT], { tone: 'blue', fill: 0.18, alpha: two ? 1 : 0 })
	};
	if (!two) {
		Object.assign(out, fan(FULL), { note: NOTE });
		return {
			scene: { entities: out },
			metrics: {
				light: 'white sunlight',
				see: 'six colours, red to violet',
				turn: 'red 38.1° to violet 39.8°'
			}
		};
	}
	COLOURS.forEach((c, i) => {
		const q = PATHS[i]!;
		out[`a${i}`] = segment(E1[0], E1[1], q.e2[0], q.e2[1], { tone: c.tone, width: 2.5 });
		out[`b${i}`] = segment(q.e2[0], q.e2[1], q.f1[0], q.f1[1], { tone: c.tone, width: 2.5 });
		out[`c${i}`] = segment(q.f1[0], q.f1[1], q.f2[0], q.f2[1], { tone: c.tone, width: 2.5 });
	});
	const r0 = PATHS[0]!.f2;
	const v0 = PATHS[5]!.f2;
	const r1 = atX(r0, D0, SCREEN_X);
	const v1 = atX(v0, D0, SCREEN_X);
	out.white = polygon([...r0, ...r1, ...v1, ...v0], { tone: 'muted', fill: 0.3, width: 1.5 });
	const mid = add(r0, D0, (SCREEN_X - r0[0]) / D0[0] / 2);
	out.whiteL = text(mid[0] - 10, mid[1] - 34, 'white again', { size: 16 });
	out.patch = rect(SCREEN_X - 4, r1[1] - 2, 20, v1[1] - r1[1] + 4, { tone: 'ink', fill: 0 });
	out.patchL = text(SCREEN_X + 24, (r1[1] + v1[1]) / 2, 'white', { size: 15, anchor: 'start' });
	return {
		scene: { entities: out },
		metrics: { light: 'white sunlight', see: 'white light again', turn: '0° overall' }
	};
}

// ── Step 6: a raindrop ──────────────────────────────────────────────────────
const DROP: V = [600, 150];
const DR = 95;
const IN_ANGLE = (59 * Math.PI) / 180;
const DROP_IN: V = [DROP[0] - DR * Math.cos(IN_ANGLE), DROP[1] - DR * Math.sin(IN_ANGLE)];
/** Chord end: from p (on the drop) along d to the far side. */
const across = (p: V, d: V): V => add(p, d, -2 * dot([p[0] - DROP[0], p[1] - DROP[1]], d));
const normal = (p: V): V => [(p[0] - DROP[0]) / DR, (p[1] - DROP[1]) / DR];

function dropRay(nReal: number) {
	const n = 1.337 + 3 * (nReal - 1.337);
	const d1 = refract([1, 0], normal(DROP_IN), 1 / n);
	const back = across(DROP_IN, d1);
	const nb = normal(back);
	const k = 2 * dot(d1, nb);
	const d2: V = [d1[0] - k * nb[0], d1[1] - k * nb[1]];
	const out = across(back, d2);
	const no = normal(out);
	const d3 = refract(d2, [-no[0], -no[1]], n);
	const end = add(out, d3, (360 - out[1]) / d3[1]);
	/** Angle below the "back towards the Sun" direction, degrees. */
	const below = (Math.atan2(d3[1], -d3[0]) * 180) / Math.PI;
	return { back, out, end, below };
}

function rainbow(): Entities {
	const red = dropRay(1.331);
	const vio = dropRay(1.343);
	const X = red.out;
	const ent: Entities = {
		drop: circle(DROP[0], DROP[1], DR, { tone: 'blue', filled: true }),
		sun: segment(40, DROP_IN[1], DROP_IN[0], DROP_IN[1], { tone: 'ink', width: 4 }),
		sun2: segment(40, DROP_IN[1] + 40, 470, DROP_IN[1] + 40, {
			tone: 'ink',
			width: 2,
			alpha: 0.5,
			arrow: 'end'
		}),
		sunL: text(200, 46, 'sunlight, from behind you', { size: 16 }),
		inL: text(DROP_IN[0] - 4, 46, '1 bends in', { size: 15, tone: 'muted', anchor: 'start' })
	};
	(
		[
			['r', red, 'error'],
			['v', vio, 'unknown']
		] as const
	).forEach(([id, r, tone]) => {
		ent[`${id}1`] = segment(DROP_IN[0], DROP_IN[1], r.back[0], r.back[1], { tone, width: 2.5 });
		ent[`${id}2`] = segment(r.back[0], r.back[1], r.out[0], r.out[1], { tone, width: 2.5 });
		ent[`${id}3`] = segment(r.out[0], r.out[1], r.end[0], r.end[1], {
			tone,
			width: 3,
			arrow: 'end'
		});
	});
	ent.backL = text(red.back[0] + 12, red.back[1] - 22, '2 bounces', {
		size: 15,
		tone: 'muted',
		anchor: 'start'
	});
	ent.outL = text(X[0] + 16, X[1] + 16, '3 bends out', {
		size: 15,
		tone: 'muted',
		anchor: 'start'
	});
	ent.ref = segment(X[0], X[1], X[0] - 150, X[1], { dashed: true, width: 1.5, tone: 'muted' });
	ent.ang = arc(X[0], X[1], 72, 180, 180 + red.below, { tone: 'error', label: '42°' });
	ent.redL = text(red.end[0] + 14, red.end[1] - 4, 'red', {
		size: 15,
		tone: 'error',
		anchor: 'start'
	});
	ent.vioL = text(vio.end[0] - 14, vio.end[1] - 4, 'violet', {
		size: 15,
		tone: 'unknown',
		anchor: 'end'
	});
	ent.you = counter((red.end[0] + vio.end[0]) / 2 - 20, 398, { r: 26, style: 'person' });
	ent.youL = text((red.end[0] + vio.end[0]) / 2 - 60, 404, 'you', { size: 15, anchor: 'end' });
	ent.note = NOTE;
	return ent;
}

// ── Step 7: the colour of things ────────────────────────────────────────────
type Lamp = 'white' | 'red' | 'green';
const LAMP_TONE: Record<Lamp, Tone> = { white: 'ink', red: 'error', green: 'result' };

function leaf(cx: number, cy: number, tone: Tone): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 16; i++) {
		const t = -1 + i / 8;
		pts.push(cx + 75 * t, cy - 34 * (1 - t * t) * (1 + 0.25 * t));
	}
	for (let i = 15; i >= 1; i--) {
		const t = -1 + i / 8;
		pts.push(cx + 75 * t, cy + 30 * (1 - t * t) * (1 - 0.2 * t));
	}
	return {
		leaf: polygon(pts, { tone, fill: 0.7 }),
		rib: segment(cx - 85, cy + 6, cx + 70, cy - 2, { tone: 'ink', width: 2 })
	};
}

function things(lamp: Lamp) {
	const lt = LAMP_TONE[lamp];
	const look = {
		white: [
			['looks red', 'throws back red', 'error'],
			['looks green', 'throws back green', 'result'],
			['looks white', 'throws back every colour', 'ink']
		],
		red: [
			['looks red', 'throws back red', 'error'],
			['looks black', 'throws back nothing', 'muted'],
			['looks red', 'throws back red', 'error']
		],
		green: [
			['looks black', 'throws back nothing', 'muted'],
			['looks green', 'throws back green', 'result'],
			['looks green', 'throws back green', 'result']
		]
	}[lamp] as [string, string, Tone][];
	const xs = [170, 400, 630];
	const out: Entities = {
		lamp: counter(400, 62, { r: 32, style: 'lamp', tone: lamp === 'white' ? 'given' : lt }),
		lampL: text(450, 50, `${lamp} light`, { size: 16, tone: lt, anchor: 'start' }),
		bm0: segment(380, 100, 195, 205, { tone: lt, width: 2.5, arrow: 'end' }),
		bm1: segment(400, 104, 400, 208, { tone: lt, width: 2.5, arrow: 'end' }),
		bm2: segment(420, 100, 600, 205, { tone: lt, width: 2.5, arrow: 'end' }),
		apple: counter(xs[0]!, 262, { r: 42, style: 'apple', tone: look[0]![2] }),
		...leaf(xs[1]!, 262, look[1]![2]),
		paper: rect(575, 222, 110, 80, {
			tone: look[2]![2],
			fill: lamp === 'white' ? 0 : 0.35,
			width: 2
		})
	};
	xs.forEach((x, i) => {
		const [a, b, t] = look[i]!;
		out[`look${i}`] = text(x, 345, a, { size: 18, tone: t });
		out[`back${i}`] = text(x, 375, b, { size: 15, tone: 'muted', bold: false });
	});
	const names = ['apple', 'leaf', 'paper'];
	const colourOf = (s: string) => s.replace('looks ', '');
	return {
		scene: { entities: out },
		metrics: {
			light: `${lamp} light`,
			see: look.map((l, i) => `${names[i]} ${colourOf(l[0])}`).join(', '),
			turn: 'none: the light only bounces'
		}
	};
}

// ── Step 8 ──────────────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...base(FULL),
		...fan(FULL),
		note: NOTE,
		rule: text(360, 40, 'White light is a mix of colours.', { size: 24 })
	};
}

const lesson: LessonInput = {
	id: 'dispersion-and-colour',
	title: 'Prisms, rainbows and colour',
	summary:
		'Clear glass and white sunlight, yet the wall fills with colours. Find out where they were hiding, how raindrops paint a rainbow and why a leaf looks green.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['refraction'],
	metrics: [
		{ key: 'light', label: 'Light in' },
		{ key: 'see', label: 'You see' },
		{ key: 'turn', label: 'Turned by' }
	],
	goals: [
		{ text: 'See that a prism spreads white light into a band of colours', step: 2 },
		{ text: 'Find that violet bends most and red least', step: 3 },
		{
			text: 'Explain dispersion: each colour slows down by a different amount in glass',
			step: 4
		},
		{ text: 'Show that the colours join back into white, so white light is a mix', step: 5 },
		{ text: 'Explain how raindrops make a rainbow', step: 6 },
		{
			text: 'Explain why things look coloured, and why colour changes under coloured light',
			step: 7
		}
	],
	steps: [
		{
			short: 'Colours from clear glass',
			chapter: 'problem',
			title: 'Where do the colours come from?',
			body: [
				'Sunlight shines through a clear glass prism, a triangle of glass. On the wall behind it appears a band of colours: red, orange, yellow, green, blue and violet.',
				'The glass has no colour, and sunlight looks white. <b>So where do the colours come from?</b>'
			],
			changes: ['+ beam of white sunlight', '+ glass prism', '+ screen'],
			metrics: { light: 'white sunlight', see: '?', turn: '?' },
			scene: { entities: question('Clear glass, white light… colours?', false) }
		},
		{
			short: 'Clear glass, colours',
			chapter: 'predict',
			title: 'Does the glass make the colours?',
			body: [
				'The light goes into the glass white and comes out as colours. Which is it: does the glass make them, or were they there all along?'
			],
			revealBody: [
				'The colours were <b>already in the sunlight</b>. White light is a mix of colours. The prism doesn’t add them; it spreads them out, because each colour bends by a slightly different amount.'
			],
			callout: {
				kind: 'concept',
				text: 'This band of colours is called a spectrum. Newton named seven: violet, indigo, blue, green, yellow, orange, red (VIBGYOR). Indigo is hard to pick out, so many books list six.'
			},
			changes: ['~ the question', '~ (after you answer) six colours fan out onto the screen'],
			metrics: { light: 'white sunlight', see: '?', turn: '?' },
			predict: {
				question: 'The colours come from…',
				choices: [
					{
						text: 'the glass, which colours the light like a filter',
						hint: 'A coloured filter takes colours away and leaves one. Here every colour comes out, and the glass is clear.'
					},
					{
						text: 'the sunlight: white light is a mix of colours, and the prism spreads them out',
						correct: true
					},
					{
						text: 'the sharp corners of the prism, which scratch the light',
						hint: 'The colours appear even where the light passes far from the corners, through the middle of the faces.'
					},
					{
						text: 'the light getting tired in the glass and changing colour',
						hint: 'Light comes out of the glass as fast as it went in. Nothing is used up; the colours only go different ways.'
					}
				]
			},
			scene: { entities: question('Where do the colours come from?', false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: question('Where do the colours come from?', true) },
							metrics: {
								light: 'white sunlight',
								see: 'six colours, red to violet',
								turn: 'violet most, red least'
							}
						}
					: {}
		},
		{
			short: 'One colour at a time',
			chapter: 'explore',
			title: 'Which colour bends the most?',
			body: [
				'Send in one colour at a time and measure how far the prism turns it. Drag the slider from red to violet.',
				'Every colour bends, but not equally. Red turns by 38.1°, green by 38.9° and <b>violet by 39.8°: violet bends most, red least</b>. The difference is under 2°, so the picture spreads the colours wider than they really are.'
			],
			changes: [
				'− the white fan',
				'+ one colour at a time',
				'+ “straight on” line',
				'+ colour slider'
			],
			metrics: oneColour(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'c', label: 'Colour (red → violet)', min: 0, max: 5, step: 1, value: 3 }]
			},
			scene: oneColour(3).scene,
			live: (v) => {
				const c = Math.round(Number(v.c));
				return oneColour(Number.isFinite(c) ? Math.max(0, Math.min(5, c)) : 3);
			}
		},
		{
			short: 'Why colours split',
			chapter: 'derive',
			title: 'Each colour slows down by a different amount',
			body: [
				'You met the reason in refraction: light bends at the glass because it <b>slows down</b> there. In air every colour travels at the same speed, 300 000 km/s.',
				'In glass the colours slow by different amounts. Violet slows the most, to 196 100 km/s, and red the least, to 198 700 km/s. The more a colour slows, the more it bends. Splitting white light into colours like this is called <b>dispersion</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Refractive index = speed in air ÷ speed in glass. For this glass it is 1.51 for red and 1.53 for violet: the bigger the number, the more that colour bends.'
			},
			changes: [
				'~ prism picture moves to the left',
				'+ the six colours again',
				'+ panel of speeds'
			],
			metrics: {
				light: 'white sunlight',
				see: 'six colours, red to violet',
				turn: 'red 38.1° to violet 39.8°'
			},
			scene: { entities: why() }
		},
		{
			short: 'Back to white',
			chapter: 'prove',
			title: 'Can the colours make white again?',
			body: [
				'Here is a test. If the first prism had added the colours, a second prism should add even more. Newton tried it in 1666: he put a second prism, upside down, in the path of the colours.',
				'Switch it on. The second prism bends each colour back by the same amount the first bent it. The colours overlap again and the patch on the screen is <b>white</b>. So white light really is a mix of all the colours.'
			],
			changes: [
				'+ switch: one prism or two',
				'+ (two prisms) upside-down second prism',
				'~ (two prisms) a white patch on the screen'
			],
			metrics: twoPrisms(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'prisms',
				label: 'Prisms',
				value: 'one',
				options: [
					{ value: 'one', label: 'One prism' },
					{ value: 'two', label: 'Add an upside-down prism' }
				]
			},
			scene: twoPrisms(false).scene,
			live: (v) => twoPrisms(String(v.prisms) === 'two')
		},
		{
			short: 'Rainbows',
			chapter: 'insight',
			title: 'A rainbow is a sky full of tiny prisms',
			body: [
				'Each raindrop works like a tiny prism. Sunlight goes in and bends, <b>bounces off the back</b> of the drop, and bends again on the way out. The colours split, just as in the glass.',
				'Red comes back out at about 42° to the sunlight’s direction, violet at about 41°. So red reaches your eye from drops higher in the sky and violet from lower ones. That is why red is on the outside of the bow.'
			],
			callout: {
				kind: 'warn',
				text: 'You can’t see a rainbow by looking towards the Sun. The light comes back out of the drops towards the Sun’s side, so you need the Sun behind you and rain in front of you.'
			},
			changes: [
				'− prisms',
				'+ one big raindrop',
				'+ sunlight from behind',
				'+ red and violet coming back out'
			],
			metrics: {
				light: 'sunlight',
				see: 'red on the outside, violet inside',
				turn: 'red 138°, violet 139°'
			},
			scene: { entities: rainbow() }
		},
		{
			short: 'The colour of things',
			chapter: 'explore',
			title: 'Why is a leaf green?',
			body: [
				'A leaf doesn’t make light. White light falls on it, and the leaf soaks up (absorbs) most of the colours and throws back (reflects) the green. Green is the colour that reaches your eye. White paper throws back every colour, so it looks white.',
				'Switch the lamp to red. The leaf <b>has no green to throw back</b>, so it sends almost nothing to your eye and looks black.'
			],
			callout: {
				kind: 'warn',
				text: 'A green leaf doesn’t give out green light. It only throws back the green that is already in the light falling on it. In light with no green in it, the leaf looks black.'
			},
			changes: [
				'− raindrop',
				'+ lamp, apple, leaf and paper',
				'+ switch: white, red or green light'
			],
			metrics: things('white').metrics,
			interact: {
				kind: 'toggle',
				key: 'lamp',
				label: 'Lamp',
				value: 'white',
				options: [
					{ value: 'white', label: 'White light' },
					{ value: 'red', label: 'Red light' },
					{ value: 'green', label: 'Green light' }
				]
			},
			scene: things('white').scene,
			live: (v) => {
				const l = String(v.lamp);
				return things(l === 'red' || l === 'green' ? l : 'white');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>White light</b> is a mix of colours: red, orange, yellow, green, blue, violet.</li><li>A prism spreads them out because each colour slows down by a different amount in glass: <b>dispersion</b>.</li><li>Violet slows most and bends most; red bends least.</li><li>A second, upside-down prism joins the colours back into white.</li><li>Raindrops split sunlight too: with the Sun behind you, you see a rainbow, red on the outside.</li><li>Things look coloured because they throw back some colours and soak up the rest.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: past red and past violet there is more light that your eyes can’t see, from radio waves to gamma rays.'
			},
			changes: ['− lamp and things', '+ the prism and its spectrum'],
			metrics: {
				light: 'white sunlight',
				see: 'six colours, red to violet',
				turn: 'red 38.1° to violet 39.8°'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'White light passes through a prism. Which colour bends the most?',
			choices: [
				{ text: 'red' },
				{ text: 'yellow' },
				{ text: 'green' },
				{ text: 'violet', correct: true }
			],
			explain: 'Violet slows down most in glass, so it bends most. Red bends least.'
		},
		{
			kind: 'choice',
			question: 'A rose looks red in white light because it…',
			choices: [
				{ text: 'makes red light' },
				{ text: 'throws back red light and soaks up the other colours', correct: true },
				{ text: 'soaks up red light' },
				{ text: 'throws back every colour' }
			],
			explain: 'We see the colours an object reflects; the rest are absorbed.'
		},
		{
			kind: 'choice',
			question: 'Where must the Sun be for you to see a rainbow in the monsoon rain?',
			choices: [
				{ text: 'behind you', correct: true },
				{ text: 'straight in front of you' },
				{ text: 'directly overhead' },
				{ text: 'anywhere at all' }
			],
			explain: 'Raindrops in front of you split the sunlight coming from behind you.'
		}
	]
};

export default lesson;
