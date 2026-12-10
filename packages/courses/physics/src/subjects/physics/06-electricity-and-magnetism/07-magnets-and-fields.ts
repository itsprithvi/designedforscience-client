import type { Entity, Tone } from '@dfs/engine';
import { compassRose, counter, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/07-magnets-and-fields.md
 * No physics kit yet: a bar magnet is two rects (N red, S blue) with letters,
 * a compass is a faint disc with a two-coloured diamond needle, paper clips
 * are rounded outlines, and field lines are open polygons traced from a
 * point-pole model (each pole a point just inside the end of the magnet,
 * field ∝ 1/r² from each pole, N positive, S negative) with an arrow head
 * half-way along. Lines are traced once, when the lesson loads.
 *
 * Step 5 readout: |B| at the compass ÷ |B| at the start (400, 90), same model.
 */

type Entities = Record<string, Entity>;
type Pole = { x: number; y: number; q: 1 | -1 };
type Box = { x0: number; y0: number; x1: number; y1: number };

const N_TONE: Tone = 'error';
const S_TONE: Tone = 'blue';
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Points of a circle (or ellipse) as a flat array. */
function ring(cx: number, cy: number, rx: number, ry = rx, n = 32) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return pts;
}

/**
 * A horizontal bar magnet from x0 to x1 (centre line cy, height h). `nRight`
 * puts the N half on the right. Extra props (turn, origin) go on both halves.
 */
function magnet(
	id: string,
	x0: number,
	x1: number,
	cy: number,
	h: number,
	nRight = true,
	o: Record<string, unknown> = {},
	letters = true
): Entities {
	const mid = (x0 + x1) / 2;
	const size = h >= 50 ? 24 : 18;
	const out: Entities = {
		[`${id}L`]: rect(x0, cy - h / 2, mid - x0, h, {
			tone: nRight ? S_TONE : N_TONE,
			fill: 0.55,
			width: 2,
			...o
		}),
		[`${id}R`]: rect(mid, cy - h / 2, x1 - mid, h, {
			tone: nRight ? N_TONE : S_TONE,
			fill: 0.55,
			width: 2,
			...o
		})
	};
	if (letters) {
		out[`${id}Lt`] = text((x0 + mid) / 2, cy, nRight ? 'S' : 'N', { size });
		out[`${id}Rt`] = text((mid + x1) / 2, cy, nRight ? 'N' : 'S', { size });
	}
	return out;
}

/** A paper clip hanging from (x, y), turned by `turn` degrees about its top. */
function clip(x: number, y: number, turn = 0) {
	const w = 12;
	const h = 34;
	// A stadium: top semicircle, right side, bottom semicircle, left side.
	const st: number[] = [];
	for (let i = 0; i <= 8; i++) {
		const a = Math.PI + (Math.PI * i) / 8;
		st.push(r1(x + (w / 2) * Math.cos(a)), r1(y + w / 2 + (w / 2) * Math.sin(a)));
	}
	for (let i = 0; i <= 8; i++) {
		const a = (Math.PI * i) / 8;
		st.push(r1(x + (w / 2) * Math.cos(a)), r1(y + h - w / 2 + (w / 2) * Math.sin(a)));
	}
	return polygon(st, { tone: 'muted', fill: 0, width: 2, turn, origin: [x, y] });
}

// ── The point-pole field model ──────────────────────────────────────────────
function field(poles: Pole[], x: number, y: number): [number, number] {
	let bx = 0;
	let by = 0;
	for (const p of poles) {
		const dx = x - p.x;
		const dy = y - p.y;
		const r = Math.hypot(dx, dy);
		if (r < 1e-6) continue;
		bx += (p.q * dx) / r ** 3;
		by += (p.q * dy) / r ** 3;
	}
	return [bx, by];
}

const inBox = (b: Box, x: number, y: number) => x >= b.x0 && x <= b.x1 && y >= b.y0 && y <= b.y1;

/**
 * Trace one field line from (x, y) along the field. Points inside a magnet
 * at the start are skipped; the line stops when it enters a magnet again,
 * reaches an S pole, leaves the box, or meets a neutral point.
 */
function trace(
	poles: Pole[],
	bodies: Box[],
	box: Box,
	x: number,
	y: number,
	dir: 1 | -1 = 1
): { pts: number[]; hit: boolean } {
	const ds = 2.5;
	const pts: number[] = [];
	let started = false;
	let hit = false;
	for (let i = 0; i < 1600; i++) {
		const inside = bodies.some((b) => inBox(b, x, y));
		if (!started && !inside) started = true;
		if (started) {
			if (inside || !inBox(box, x, y)) {
				if (inside) pts.push(r1(x), r1(y));
				hit = inside;
				break;
			}
			if (i % 3 === 0) pts.push(r1(x), r1(y));
		}
		const [ax, ay] = field(poles, x, y);
		const m = Math.hypot(ax, ay);
		if (m < 1e-9) break;
		const mx = x + ((dir * ds) / 2) * (ax / m);
		const my = y + ((dir * ds) / 2) * (ay / m);
		const [bx, by] = field(poles, mx, my);
		const mb = Math.hypot(bx, by);
		if (mb < 1e-9) break;
		x += dir * ds * (bx / mb);
		y += dir * ds * (by / mb);
		if (poles.some((p) => p.q === -dir && Math.hypot(x - p.x, y - p.y) < 6)) {
			hit = true;
			break;
		}
	}
	return { pts, hit };
}

/** Field line as an open polygon with one arrow head half-way along. */
function fieldLine(pts: number[]) {
	const n = pts.length / 2;
	const arrows = new Array<number>(Math.max(1, n - 1)).fill(0);
	if (n > 3) arrows[Math.floor((n - 1) / 2)] = 1;
	return polygon(pts, { open: true, tone: 'blue', width: 1.8, arrows });
}

/** Field lines starting around each N pole at the given angles (degrees, screen y down). */
function lines(
	prefix: string,
	poles: Pole[],
	bodies: Box[],
	box: Box,
	starts: { pole: Pole; angles: number[] }[]
): Entities {
	const out: Entities = {};
	let k = 0;
	for (const { pole, angles } of starts)
		for (const a of angles) {
			const rad = (a * Math.PI) / 180;
			// From an S pole, trace backwards (against the field) and reverse, so arrows still point
			// N → S. Those that reach a magnet are already drawn from its N pole, so skip them.
			const dir = pole.q > 0 ? 1 : -1;
			const t = trace(
				poles,
				bodies,
				box,
				pole.x + 6 * Math.cos(rad),
				pole.y + 6 * Math.sin(rad),
				dir
			);
			if (dir < 0 && t.hit) continue;
			let pts = t.pts;
			if (dir < 0) {
				const rev: number[] = [];
				for (let i = pts.length - 2; i >= 0; i -= 2) rev.push(pts[i]!, pts[i + 1]!);
				pts = rev;
			}
			if (pts.length >= 8) out[`${prefix}${k++}`] = fieldLine(pts);
		}
	return out;
}

/** Ghost compass needles (no discs) part-way along each field line, pointing along it. */
function needlesOn(prefix: string, lineSet: Entities, poles: Pole[], at = 0.3): Entities {
	let out: Entities = {};
	let k = 0;
	for (const e of Object.values(lineSet)) {
		const pts = e.points as number[];
		const n = pts.length / 2;
		if (n < 24) continue;
		const i = Math.floor(n * at);
		const x = pts[2 * i]!;
		const y = pts[2 * i + 1]!;
		const [bx, by] = field(poles, x, y);
		out = { ...out, ...compass(`${prefix}${k++}`, x, y, bx, by, 14, false) };
	}
	return out;
}

/** A compass at (x, y): faint disc and a needle whose red N half points along (dx, dy). */
function compass(id: string, x: number, y: number, dx: number, dy: number, r = 24, disc = true) {
	const m = Math.hypot(dx, dy) || 1;
	const ux = dx / m;
	const uy = dy / m;
	const L = r - 5;
	const w = r * 0.28;
	const out: Entities = {};
	if (disc) out[id] = polygon(ring(x, y, r), { tone: 'muted', fill: 0.12, width: 2 });
	out[`${id}N`] = polygon(
		[
			r1(x + L * ux),
			r1(y + L * uy),
			r1(x - w * uy),
			r1(y + w * ux),
			r1(x + w * uy),
			r1(y - w * ux)
		],
		{ tone: N_TONE, fill: 0.9, width: 1.5 }
	);
	out[`${id}S`] = polygon(
		[
			r1(x - L * ux),
			r1(y - L * uy),
			r1(x - w * uy),
			r1(y + w * ux),
			r1(x + w * uy),
			r1(y - w * ux)
		],
		{ tone: 'ink', fill: 0.35, width: 1.5 }
	);
	return out;
}

/** A force arrow drawn on an object. */
const force = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width: 4, tone: 'accent' });

// ── Step 1: clips at the ends ───────────────────────────────────────────────
function clips(): Entities {
	const out: Entities = { ...magnet('m', 250, 550, 200, 60) };
	// Bunches at each end: chains hanging below, and clips fanning off the end faces.
	const hang: [number, number, number][] = [
		[262, 232, 8],
		[262, 268, 14],
		[262, 304, -6],
		[290, 232, -8],
		[290, 268, -14],
		[538, 232, -8],
		[538, 268, -14],
		[538, 304, 6],
		[510, 232, 8],
		[510, 268, 14],
		[248, 186, -70],
		[248, 210, -100],
		[552, 186, 70],
		[552, 210, 100]
	];
	hang.forEach(([x, y, t], i) => {
		out[`c${i}`] = clip(x, y, t);
	});
	out.cMid = clip(400, 232, 0);
	out.note = text(400, 395, 'almost nothing sticks to the middle', { size: 17, tone: 'muted' });
	out.q = text(400, 60, 'Why do clips cling only to the ends?', { size: 22, tone: 'unknown' });
	return out;
}

// ── Step 2: the magnet turns north–south ────────────────────────────────────
function hanging(): Entities {
	return {
		...magnet('m', 250, 550, 200, 60, true, { turn: 90, origin: [400, 200] }, false),
		mLt: text(400, 290, 'S', { size: 24 }),
		mRt: text(400, 110, 'N', { size: 24 }),
		pivot: counter(400, 200, { r: 6, tone: 'ink' }),
		pivotL: text(300, 200, 'thread', { size: 15, tone: 'muted', anchor: 'end' }),
		pivotLine: segment(310, 200, 390, 200, { width: 1.5, tone: 'muted', dashed: true }),
		nL: text(460, 110, 'north-seeking pole (N)', { size: 17, anchor: 'start', tone: N_TONE }),
		sL: text(460, 290, 'south-seeking pole (S)', { size: 17, anchor: 'start', tone: S_TONE }),
		rose: compassRose(690, 380, { r: 30 }),
		settle: text(170, 395, 'settles pointing north–south', { size: 17 })
	};
}

// ── Step 3: the rule ────────────────────────────────────────────────────────
type Obj = 'nn' | 'ns' | 'fe' | 'al';
const OBJS: Record<
	Obj,
	{ rule: string; why: string; poles: string; force: string; arrows: 'in' | 'out' | 'none' }
> = {
	nn: {
		rule: 'Like poles repel',
		why: 'two N poles push each other apart',
		poles: 'N + N',
		force: 'repel',
		arrows: 'out'
	},
	ns: {
		rule: 'Unlike poles attract',
		why: 'an N and an S pull each other together',
		poles: 'N + S',
		force: 'attract',
		arrows: 'in'
	},
	fe: {
		rule: 'Magnets attract iron',
		why: 'either pole pulls on iron, which is not a magnet',
		poles: 'N + iron',
		force: 'attract',
		arrows: 'in'
	},
	al: {
		rule: 'No force on aluminium',
		why: 'aluminium is not a magnetic material',
		poles: 'N + aluminium',
		force: 'none',
		arrows: 'none'
	}
};

function rule(o: Obj) {
	const p = OBJS[o];
	const out: Entities = { ...magnet('a', 90, 330, 200, 50) };
	if (o === 'nn' || o === 'ns') Object.assign(out, magnet('b', 470, 710, 200, 50, o === 'ns'));
	else {
		out.bar = rect(470, 175, 240, 50, { tone: 'muted', fill: o === 'fe' ? 0.45 : 0.15, width: 2 });
		out.barT = text(590, 200, o === 'fe' ? 'iron' : 'aluminium', { size: 18 });
	}
	if (p.arrows === 'out') {
		out.fA = force(210, 140, 140, 140);
		out.fB = force(590, 140, 660, 140);
	} else if (p.arrows === 'in') {
		out.fA = force(210, 140, 280, 140);
		out.fB = force(590, 140, 520, 140);
	}
	out.rule = text(400, 300, p.rule, { size: 24 });
	out.why = text(400, 340, p.why, { size: 17, bold: false });
	return {
		scene: { entities: out },
		metrics: { poles: p.poles, force: p.force, field: '?' }
	};
}

// ── Step 4: snap it in half ─────────────────────────────────────────────────
function snap(revealed: boolean) {
	const out: Entities = {};
	if (!revealed) {
		Object.assign(out, {
			mS: rect(200, 170, 200, 60, { tone: S_TONE, fill: 0.55, width: 2 }),
			mN: rect(400, 170, 200, 60, { tone: N_TONE, fill: 0.55, width: 2 }),
			mSt: text(250, 200, 'S', { size: 24 }),
			mNt: text(550, 200, 'N', { size: 24 }),
			cut: segment(400, 140, 400, 260, { width: 2.5, dashed: true, tone: 'accent' }),
			cutL: text(400, 115, 'snap here', { size: 17, tone: 'accent' }),
			q1: text(250, 300, '?', { size: 26, tone: 'unknown' }),
			q2: text(550, 300, '?', { size: 26, tone: 'unknown' })
		});
	} else {
		Object.assign(out, {
			mS: rect(120, 170, 120, 60, { tone: S_TONE, fill: 0.55, width: 2 }),
			aN: rect(240, 170, 120, 60, { tone: N_TONE, fill: 0.55, width: 2 }),
			bS: rect(440, 170, 120, 60, { tone: S_TONE, fill: 0.55, width: 2 }),
			mN: rect(560, 170, 120, 60, { tone: N_TONE, fill: 0.55, width: 2 }),
			mSt: text(180, 200, 'S', { size: 24 }),
			aNt: text(300, 200, 'N', { size: 24 }),
			bSt: text(500, 200, 'S', { size: 24 }),
			mNt: text(620, 200, 'N', { size: 24 }),
			fA: force(300, 135, 360, 135),
			fB: force(500, 135, 440, 135),
			pullL: text(400, 100, 'pull together at the break', { size: 17, tone: 'accent' }),
			newL: text(400, 290, 'new poles appear at the break', { size: 17 }),
			whole: text(400, 330, 'two whole magnets, each with N and S', { size: 17, tone: 'result' })
		});
	}
	return out;
}

// ── Step 5: map the field with a compass ────────────────────────────────────
const MAG = { x0: 320, x1: 480, cy: 225, h: 40 };
const POLES: Pole[] = [
	{ x: 330, y: 225, q: -1 },
	{ x: 470, y: 225, q: 1 }
];
const START = { x: 400, y: 90 };
const strength = (x: number, y: number) => Math.hypot(...field(POLES, x, y));
const REF = strength(START.x, START.y);

/** Keep the compass off the magnet: inside x 300–500, y 190–270 it moves just above or below. */
function placed(x: number, y: number) {
	if (x >= 300 && x <= 500 && y >= 190 && y <= 270) return { x, y: y < 225 ? 170 : 290 };
	return { x, y };
}

function mapping(xIn: number, yIn: number) {
	const { x, y } = placed(xIn, yIn);
	const [bx, by] = field(POLES, x, y);
	const times = String(Number((strength(x, y) / REF).toPrecision(2)));
	return {
		scene: {
			entities: {
				...magnet('m', MAG.x0, MAG.x1, MAG.cy, MAG.h),
				...compass('comp', x, y, bx, by, 28),
				read: text(400, 415, `field here: ${times} × as strong as at the start`, { size: 18 })
			}
		},
		metrics: { poles: 'N and S', force: '—', field: `${times} ×` }
	};
}

// ── Step 6: field lines ─────────────────────────────────────────────────────
const BOX6: Box = { x0: 30, y0: 62, x1: 770, y1: 388 };
const BODY6: Box = { x0: MAG.x0, y0: MAG.cy - MAG.h / 2, x1: MAG.x1, y1: MAG.cy + MAG.h / 2 };
const LINES6 = lines('fl', POLES, [BODY6], BOX6, [
	{ pole: POLES[1]!, angles: [0, 22, -22, 45, -45, 70, -70, 100, -100, 135, -135] },
	// Lines that run off the picture on the right come back in on the left, into S.
	{ pole: POLES[0]!, angles: [180, 158, -158, 135, -135] }
]);

function fieldLines(): Entities {
	return {
		...LINES6,
		...magnet('m', MAG.x0, MAG.x1, MAG.cy, MAG.h),
		...needlesOn('g', LINES6, POLES),
		top: text(400, 34, 'Lines leave N and curve round into S', { size: 18 }),
		bottom: text(400, 414, 'crowded near the poles: strong field', { size: 17, tone: 'result' })
	};
}

// ── Step 7: two magnets ─────────────────────────────────────────────────────
const BOX7: Box = { x0: 30, y0: 62, x1: 770, y1: 368 };

function pair(facing: 'ns' | 'nn') {
	const attract = facing === 'ns';
	const poles: Pole[] = [
		{ x: 110, y: 225, q: -1 },
		{ x: 250, y: 225, q: 1 },
		{ x: 550, y: 225, q: attract ? -1 : 1 },
		{ x: 690, y: 225, q: attract ? 1 : -1 }
	];
	const bodies: Box[] = [
		{ x0: 100, y0: 205, x1: 260, y1: 245 },
		{ x0: 540, y0: 205, x1: 700, y1: 245 }
	];
	const fan = [0, 20, -20, 40, -40, 65, -65, 95, -95, 130, -130];
	const starts = attract
		? [
				{ pole: poles[1]!, angles: fan },
				{ pole: poles[3]!, angles: [0, 30, -30, 60, -60, 100, -100, 140, -140] },
				{ pole: poles[0]!, angles: [180, 160, -160, 140, -140] }
			]
		: [
				{ pole: poles[1]!, angles: fan },
				{
					pole: poles[2]!,
					angles: [180, 160, -160, 140, -140, 115, -115, 85, -85, 50, -50]
				}
			];
	const out: Entities = {
		...lines('pl', poles, bodies, BOX7, starts),
		...magnet('a', 100, 260, 225, 40),
		...magnet('b', 540, 700, 225, 40, attract)
	};
	if (attract) {
		out.fA = force(180, 175, 240, 175);
		out.fB = force(620, 175, 560, 175);
		out.say = text(400, 405, 'lines run straight across the gap: they pull together', { size: 17 });
	} else {
		out.fA = force(180, 175, 120, 175);
		out.fB = force(620, 175, 680, 175);
		out.np = counter(400, 225, { r: 6, tone: 'accent' });
		out.say = text(400, 405, 'lines swerve apart: they push; the dot is the neutral point', {
			size: 17
		});
	}
	return {
		scene: { entities: out },
		metrics: attract
			? { poles: 'N + S', force: 'attract', field: 'lines join across' }
			: { poles: 'N + N', force: 'repel', field: 'neutral point between' }
	};
}

// ── Step 8: Earth is a magnet ───────────────────────────────────────────────
const EARTH = { x: 400, y: 235, r: 140 };
const EPOLES: Pole[] = [
	{ x: 400, y: 205, q: -1 }, // S pole near the geographic North Pole (top)
	{ x: 400, y: 265, q: 1 }
];
const EBODY: Box = { x0: 388, y0: 195, x1: 412, y1: 275 };
const EBOX: Box = { x0: 150, y0: 44, x1: 640, y1: 404 };
const ELINES = lines('el', EPOLES, [EBODY], EBOX, [
	{ pole: EPOLES[1]!, angles: [15, 35, 55, 75, 105, 125, 145, 165] },
	{ pole: EPOLES[0]!, angles: [-15, -35, -55, -75, -105, -125, -145, -165] }
]);

function earth(): Entities {
	// The compass sits just outside the surface at latitude 20° N, on the left.
	const a = (160 * Math.PI) / 180;
	const cx = EARTH.x + 172 * Math.cos(a);
	const cy = EARTH.y - 172 * Math.sin(a);
	const [bx, by] = field(EPOLES, cx, cy);
	return {
		globe: polygon(ring(EARTH.x, EARTH.y, EARTH.r, EARTH.r, 48), {
			tone: 'teal',
			fill: 0.15,
			width: 2
		}),
		...ELINES,
		eS: rect(388, 195, 24, 40, { tone: S_TONE, fill: 0.55, width: 2 }),
		eN: rect(388, 235, 24, 40, { tone: N_TONE, fill: 0.55, width: 2 }),
		eSt: text(400, 215, 'S', { size: 16 }),
		eNt: text(400, 255, 'N', { size: 16 }),
		...compass('ec', r1(cx), r1(cy), bx, by, 20),
		ecL: text(25, 160, 'compass in India', { size: 16, anchor: 'start' }),
		ecLine: segment(150, 166, r1(cx - 20), r1(cy - 4), { width: 1.5, tone: 'muted' }),
		gnL: text(400, 24, 'geographic North Pole', { size: 16 }),
		gsL: text(400, 420, 'geographic South Pole', { size: 16 }),
		note1: text(712, 220, 'Earth’s magnet:', { size: 15, tone: S_TONE }),
		note2: text(712, 245, 'S end in the north', { size: 15, tone: S_TONE })
	};
}

// ── Step 9: recap rows ──────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...magnet('r0a', 60, 160, 110, 34, true),
		...magnet('r0b', 220, 320, 110, 34, false),
		r0fA: force(110, 80, 70, 80),
		r0fB: force(270, 80, 310, 80),
		r0w: text(370, 110, 'Like poles repel', { size: 20, anchor: 'start' }),
		...magnet('r1a', 60, 160, 220, 34, true),
		...magnet('r1b', 220, 320, 220, 34, true),
		r1fA: force(110, 190, 150, 190),
		r1fB: force(270, 190, 230, 190),
		r1w: text(370, 220, 'Unlike poles attract', { size: 20, anchor: 'start' }),
		...magnet('r2a', 60, 160, 330, 34, true),
		r2bar: rect(220, 313, 100, 34, { tone: 'muted', fill: 0.45, width: 2 }),
		r2barT: text(270, 330, 'iron', { size: 16 }),
		r2fA: force(110, 300, 150, 300),
		r2fB: force(270, 300, 230, 300),
		r2w: text(370, 330, 'Either pole attracts iron', { size: 20, anchor: 'start' })
	};
}

const lesson: LessonInput = {
	id: 'magnets-and-fields',
	title: 'Magnets and magnetic fields',
	summary:
		'Dip a magnet in paper clips and they cling only to its ends. Find the poles, the push-and-pull rule, and the invisible field a compass can map.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-is-a-force'],
	metrics: [
		{ key: 'poles', label: 'Poles' },
		{ key: 'force', label: 'Force' },
		{ key: 'field', label: 'Field' }
	],
	goals: [
		{
			text: 'Say that every magnet has a north pole and a south pole, where its pull is strongest',
			step: 2
		},
		{
			text: 'Use the rule: like poles repel, unlike poles attract, and either pole attracts iron',
			step: 3
		},
		{ text: 'Map a magnetic field with a compass and draw it as field lines', step: 6 },
		{ text: 'Explain why a compass points north: Earth acts like a giant magnet', step: 8 }
	],
	steps: [
		{
			short: 'Clips at the ends',
			chapter: 'problem',
			title: 'Why do clips cling only to the ends?',
			body: [
				'Dip a bar magnet into a box of paper clips and lift it out. Clips hang in bunches from <b>both ends</b>, but almost none stick to the middle.',
				'A compass needle is a tiny magnet too, and it always swings to point north. Where is a magnet’s pull strongest, and what is the compass feeling?'
			],
			callout: {
				kind: 'concept',
				text: 'A magnet’s pull is a non-contact force: it reaches across a gap, like Earth’s pull on a falling ball.'
			},
			changes: ['+ a bar magnet with clips at both ends', '+ the question'],
			metrics: { poles: '?', force: '?', field: '?' },
			scene: { entities: clips() }
		},
		{
			short: 'Two poles',
			chapter: 'explore',
			title: 'Every magnet has a north pole and a south pole',
			body: [
				'The ends, where the pull is strongest, are the magnet’s <b>poles</b>. Hang the magnet from a thread at its middle so it can turn freely. It swings, then settles pointing north–south.',
				'The end that points north is the <b>north-seeking pole</b>, or N pole. The other end is the <b>south-seeking pole</b>, or S pole. Every magnet has both.'
			],
			callout: {
				kind: 'tip',
				text: 'Turn it and let go: the same end always swings back to the north. A compass is just this: a light magnet balanced on a pin.'
			},
			changes: [
				'− the clips',
				'~ the magnet hangs from a thread and turns north–south',
				'+ compass directions'
			],
			metrics: { poles: 'N and S', force: '?', field: '?' },
			scene: { entities: hanging() }
		},
		{
			short: 'The rule',
			chapter: 'explore',
			title: 'Like poles repel, unlike poles attract',
			body: [
				'Bring something near the N pole of a magnet, and try each choice. Two N poles <b>repel</b>: they push each other apart, and so do two S poles. An N and an S <b>attract</b>: they pull each other together.',
				'Iron is pulled by either pole, even though it isn’t a magnet itself. Aluminium isn’t pulled at all.'
			],
			callout: {
				kind: 'warn',
				text: 'Magnets don’t attract all metals. Only iron, most steels, nickel and cobalt are pulled. Aluminium, copper and gold feel nothing, just like plastic and paper.'
			},
			changes: [
				'− thread and compass directions',
				'+ a magnet and a second object',
				'+ switch between four objects'
			],
			metrics: rule('nn').metrics,
			interact: {
				kind: 'toggle',
				key: 'obj',
				label: 'Near the N pole',
				value: 'nn',
				options: [
					{ value: 'nn', label: 'N pole' },
					{ value: 'ns', label: 'S pole' },
					{ value: 'fe', label: 'iron' },
					{ value: 'al', label: 'aluminium' }
				]
			},
			scene: rule('nn').scene,
			live: (v) => {
				const k = String(v.obj);
				return rule(k === 'ns' || k === 'fe' || k === 'al' ? k : 'nn');
			}
		},
		{
			short: 'Snap it in half',
			chapter: 'predict',
			title: 'What happens if you snap a magnet in half?',
			body: [
				'You snap a bar magnet in the middle. Now the N pole is on one piece and the S pole is on the other. What do you get?'
			],
			revealBody: [
				'You get <b>two smaller magnets</b>, each with its own N and S. New poles appear at the break, so the pieces still pull together there.',
				'Break them again and again: every piece, however small, has both poles. You can never get an N pole on its own.'
			],
			callout: {
				kind: 'warn',
				text: 'N and S always come in pairs. A magnet isn’t an N lump glued to an S lump: it is made of tiny magnets all lined up the same way.'
			},
			changes: [
				'− the second object',
				'~ one magnet, marked where it snaps',
				'~ (after you answer) two magnets, each with N and S'
			],
			metrics: { poles: '?', force: '?', field: '?' },
			predict: {
				question: 'Snapping the magnet in half gives…',
				choices: [
					{
						text: 'an N piece and an S piece',
						hint: 'Each half is made of the same stuff as the whole magnet. Why would one half have only one pole?'
					},
					{ text: 'two smaller magnets, each with N and S', correct: true },
					{
						text: 'two pieces that are no longer magnets',
						hint: 'Breaking doesn’t undo the magnetism of the material inside. Each piece still picks up clips.'
					}
				]
			},
			scene: { entities: snap(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: snap(true) },
							metrics: { poles: '2 N, 2 S', force: 'attract at the break', field: '?' }
						}
					: {}
		},
		{
			short: 'Map the field',
			chapter: 'explore',
			title: 'A compass maps the field',
			body: [
				'The space around a magnet where it pushes or pulls is its <b>magnetic field</b>. You can’t see it, but a small compass can. Its N end points the way the field points at that spot.',
				'Drag the compass round the magnet. The needle points <b>away from N and round towards S</b>, and the field is strongest near the poles.'
			],
			callout: {
				kind: 'concept',
				text: 'Our model treats each pole as a point just inside the end of the magnet. The readout compares the field with its strength where the compass started.'
			},
			changes: ['− the two halves', '+ one magnet and a compass you can drag', '+ field readout'],
			metrics: mapping(START.x, START.y).metrics,
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'comp',
						label: 'the compass',
						x: { key: 'x', min: 60, max: 740, step: 20, value: START.x },
						y: { key: 'y', min: 70, max: 370, step: 20, value: START.y }
					}
				]
			},
			scene: mapping(START.x, START.y).scene,
			live: (v) => mapping(Number(v.x), Number(v.y))
		},
		{
			short: 'Field lines',
			chapter: 'derive',
			title: 'Join the needles to get field lines',
			body: [
				'Put compasses all round the magnet and join their needles, head to tail. You get smooth curves called <b>field lines</b>. The arrow on each line shows which way a compass would point.',
				'Lines leave the N pole and curve round into the S pole. Where they <b>crowd together</b>, near the poles, the field is strongest. That is why the clips clung to the ends.'
			],
			callout: {
				kind: 'warn',
				text: 'Field lines are a drawing, not strings. The field is everywhere between them too. Two lines never cross, because a compass can point only one way at each spot.'
			},
			changes: [
				'− the compass you dragged',
				'+ compass needles all round',
				'+ field lines from N to S'
			],
			metrics: { poles: 'N and S', force: '—', field: 'strongest at the poles' },
			scene: { entities: fieldLines() }
		},
		{
			short: 'Two magnets',
			chapter: 'insight',
			title: 'Field lines show the push and the pull',
			body: [
				'Put two magnets end to end. With N facing S, the lines run <b>straight across the gap</b> from one magnet to the other, and the magnets pull together.',
				'With N facing N, the lines <b>swerve away</b> from each other, and the magnets push apart. Halfway between, the two fields cancel at a <b>neutral point</b>, where the field is zero.'
			],
			callout: {
				kind: 'tip',
				text: 'Sprinkle iron filings on paper over the magnets and tap it. The filings line up along the field and draw this pattern for you.'
			},
			changes: ['− the needles', '+ a second magnet', '+ switch: N facing S or N facing N'],
			metrics: pair('ns').metrics,
			interact: {
				kind: 'toggle',
				key: 'facing',
				label: 'Facing poles',
				value: 'ns',
				options: [
					{ value: 'ns', label: 'N facing S' },
					{ value: 'nn', label: 'N facing N' }
				]
			},
			scene: pair('ns').scene,
			live: (v) => pair(String(v.facing) === 'nn' ? 'nn' : 'ns')
		},
		{
			short: 'Earth is a magnet',
			chapter: 'insight',
			title: 'Why a compass points north',
			body: [
				'Earth acts like a giant bar magnet, with field lines curving from the far south round to the far north. A compass needle lines up with Earth’s field, so its N end points north, in Delhi or in London.',
				'Unlike poles attract. So the magnetic pole near the geographic North Pole must be an <b>S pole</b>: it pulls the N end of every compass.'
			],
			callout: {
				kind: 'warn',
				text: 'The place called the North Magnetic Pole is, magnetically, a south pole. Its name comes from geography, not from the magnet.'
			},
			changes: [
				'− the two magnets',
				'+ Earth with a magnet inside',
				'+ Earth’s field lines',
				'+ a compass in India'
			],
			metrics: {
				poles: 'S near the North Pole',
				force: 'pulls the N end north',
				field: 'Earth’s field'
			},
			scene: { entities: earth() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every magnet has an <b>N pole and an S pole</b>, where its pull is strongest. They always come in pairs.</li><li><b>Like poles repel; unlike poles attract.</b> Either pole attracts iron, most steels, nickel and cobalt.</li><li>The <b>magnetic field</b> is the space where a magnet pushes or pulls. A compass points along it.</li><li>Field lines go from N round to S. Lines close together mean a strong field.</li><li>Earth acts like a giant magnet, so a compass’s N end points north.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: magnets aren’t the only things with a field. An electric current makes one too, and you can switch it on and off.'
			},
			changes: ['− Earth', '+ the three rules'],
			metrics: { poles: 'N and S', force: 'like repel, unlike attract', field: 'N to S' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You bring the N pole of one magnet near the N pole of another. They…',
			choices: [
				{ text: 'attract' },
				{ text: 'repel', correct: true },
				{ text: 'do nothing' },
				{ text: 'swap poles' }
			],
			explain: 'Like poles repel; unlike poles attract.'
		},
		{
			kind: 'choice',
			question: 'Which of these is NOT attracted by a magnet?',
			choices: [
				{ text: 'an iron nail' },
				{ text: 'a steel pin' },
				{ text: 'an aluminium can', correct: true },
				{ text: 'a nickel strip' }
			],
			explain: 'Iron, most steels, nickel and cobalt are attracted. Aluminium is not.'
		},
		{
			kind: 'choice',
			question: 'On a field-line drawing, the lines are close together near the poles. This means…',
			choices: [
				{ text: 'the field is strong there', correct: true },
				{ text: 'the field is weak there' },
				{ text: 'there is no field there' },
				{ text: 'the poles are neutral' }
			],
			explain: 'Lines close together mean a strong field.'
		}
	]
};

export default lesson;
