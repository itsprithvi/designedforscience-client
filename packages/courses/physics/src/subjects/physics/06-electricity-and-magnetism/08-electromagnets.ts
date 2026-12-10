import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	circle,
	compassRose,
	counter,
	panel,
	polygon,
	rect,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/08-electromagnets.md
 * No physics kit yet: the crane, car and coil are polygons; a wire seen
 * end-on is a copper counter with a dot (out of the screen) or a cross (into
 * it), drawn the same way as in 09-motor-effect; compasses are a faint disc
 * with a red/dark diamond needle; field rings are closed polygons with arrow
 * heads.
 *
 * Step 3: ring k (k = 1…I) is drawn at radius 40·I/k units, so a current of
 * I amps gives I rings, packed closer near the wire (the field ∝ I ÷ distance).
 * Step 6: the coil's field lines are drawn the textbook way (straight inside,
 * smooth Bézier loops outside, tight near the coil's edge, wider near its axis).
 * Field inside ∝ turns on the same length: 4 → 1, 6 → 1.5, 8 → 2, 10 → 2.5, 12 → 3.
 */

type Entities = Record<string, Entity>;

const r1 = (v: number) => Math.round(v * 10) / 10;
const N_TONE: Tone = 'error';

/** Points of an ellipse from angle a0 to a1 (radians, screen y down). */
function arcPts(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 24) {
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const a = a0 + ((a1 - a0) * i) / n;
		pts.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return pts;
}

/** A faint compass disc with a needle whose red N half points along (dx, dy). */
function compass(id: string, x: number, y: number, dx: number, dy: number, r = 20, needle = true) {
	const m = Math.hypot(dx, dy) || 1;
	const ux = dx / m;
	const uy = dy / m;
	const L = r - 4;
	const w = r * 0.28;
	const out: Entities = {
		[id]: polygon(arcPts(x, y, r, r, 0, 2 * Math.PI, 32).slice(0, -2), {
			tone: 'muted',
			fill: 0.12,
			width: 2
		})
	};
	if (!needle) {
		out[`${id}Q`] = text(x, y, '?', { size: 16, tone: 'unknown' });
		return out;
	}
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

type Sense = 'out' | 'in';
/** A wire seen end-on: copper disc with a dot (out of the screen) or a cross (into it). */
function wire(id: string, x: number, y: number, sense: Sense, r = 18): Entities {
	const out: Entities = { [id]: counter(x, y, { r, tone: 'accent' }) };
	if (sense === 'out') out[`${id}Dot`] = counter(x, y, { r: r * 0.28, tone: 'ink' });
	else {
		const d = r * 0.5;
		out[`${id}X1`] = segment(x - d, y - d, x + d, y + d, { width: 3 });
		out[`${id}X2`] = segment(x - d, y + d, x + d, y - d, { width: 3 });
	}
	return out;
}

/**
 * A field ring of radius r round (cx, cy). Points run anticlockwise on screen
 * for a current out of the screen, clockwise for one into it, with arrow
 * heads at the top and bottom.
 */
function fieldRing(cx: number, cy: number, r: number, sense: Sense, show = true) {
	const n = 48;
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(r1(cx + r * Math.cos(a)), r1(cy + (sense === 'out' ? -1 : 1) * r * Math.sin(a)));
	}
	const arrows = new Array<number>(n).fill(0);
	if (show) {
		arrows[12] = 1;
		arrows[36] = 1;
	}
	return polygon(pts, {
		tone: show ? 'blue' : 'muted',
		fill: 0,
		width: 1.8,
		dashed: !show,
		arrows
	});
}

// ── Steps 1 and 8: the scrapyard crane ──────────────────────────────────────
const CAR_DROP = 134; // car bottom 266 → ground 400

function crane(on: boolean, cutaway: boolean): Entities {
	const ty = on ? 0 : CAR_DROP;
	const out: Entities = {
		ground: segment(30, 400, 770, 400, { width: 3 }),
		cab: rect(70, 330, 84, 70, { tone: 'given', fill: 0.45, width: 2 }),
		mast: rect(100, 90, 24, 240, { tone: 'given', fill: 0.45, width: 2 }),
		arm: segment(112, 92, 560, 92, { width: 7, tone: 'ink' }),
		cable: segment(500, 95, 500, 160, { width: 2 }),
		disc: rect(440, 160, 120, 26, { tone: 'muted', fill: on ? 0.75 : 0.45, width: 2 }),
		car: polygon([455, 186, 545, 186, 565, 215, 590, 215, 590, 250, 410, 250, 410, 215, 435, 215], {
			tone: 'blue',
			fill: 0.4,
			width: 2,
			ty
		}),
		wheelA: circle(445, 252, 14, { tone: 'ink', filled: true, ty }),
		wheelB: circle(555, 252, 14, { tone: 'ink', filled: true, ty }),
		pile: polygon([610, 400, 630, 360, 660, 372, 690, 340, 720, 365, 745, 350, 765, 400], {
			tone: 'muted',
			fill: 0.35,
			width: 2
		}),
		pileL: text(690, 420, 'scrap pile', { size: 15, tone: 'muted' }),
		sw: text(112, 66, on ? 'switch ON' : 'switch OFF', {
			size: 16,
			tone: on ? 'result' : 'muted'
		})
	};
	if (cutaway) {
		out.discL = text(590, 150, 'coil of copper wire', { size: 15, anchor: 'start' });
		out.discL2 = text(590, 175, 'round a soft iron core', { size: 15, anchor: 'start' });
		out.discLine = segment(585, 163, 563, 170, { width: 1.5, tone: 'muted' });
	} else {
		out.discL = text(590, 165, 'electromagnet', { size: 15, anchor: 'start' });
		out.q = text(400, 40, 'How can a magnet be switched off?', { size: 22, tone: 'unknown' });
	}
	return out;
}

// ── Step 2: Ørsted's compass (top view) ─────────────────────────────────────
type Sw = 'off' | 'on' | 'rev';
const C2 = { x: 400, y: 240, r: 40 };

function oersted(s: Sw) {
	const on = s !== 'off';
	// Long thin plate = + end. 'on': + at the bottom, so current runs north (up) the middle wire.
	const plusLow = s !== 'rev';
	const swing = (60 * Math.PI) / 180;
	const dir: [number, number] =
		s === 'off'
			? [0, -1]
			: s === 'on'
				? [-Math.sin(swing), -Math.cos(swing)]
				: [Math.sin(swing), -Math.cos(swing)];
	const out: Entities = {
		...compass('comp', C2.x, C2.y, dir[0], dir[1], C2.r),
		wL: segment(160, 70, 160, 222, { width: 3 }),
		wL2: segment(160, 248, 160, 400, { width: 3 }),
		wB: segment(160, 400, 400, 400, { width: 3 }),
		wT1: segment(160, 70, 250, 70, { width: 3 }),
		wT2: segment(310, 70, 400, 70, { width: 3 }),
		wire: segment(400, 70, 400, 400, { width: 5, tone: 'accent' }),
		swA: counter(250, 70, { r: 4, tone: 'ink' }),
		swB: counter(310, 70, { r: 4, tone: 'ink' }),
		swArm: on ? segment(250, 70, 310, 70, { width: 3 }) : segment(250, 70, 300, 44, { width: 3 }),
		swL: text(280, 34, on ? 'switch on' : 'switch off', { size: 15, tone: 'muted' }),
		cellL: text(110, 235, 'cell', { size: 15, tone: 'muted', anchor: 'end' }),
		rose: compassRose(690, 110, { r: 30 }),
		over: text(600, 330, 'the wire runs over the compass', { size: 15, tone: 'muted' })
	};
	if (plusLow) {
		out.cellA = segment(149, 222, 171, 222, { width: 7 });
		out.cellB = segment(138, 248, 182, 248, { width: 3 });
	} else {
		out.cellA = segment(138, 222, 182, 222, { width: 3 });
		out.cellB = segment(149, 248, 171, 248, { width: 7 });
	}
	if (on) {
		const up = s === 'on';
		out.cur = segment(430, up ? 170 : 110, 430, up ? 110 : 170, {
			arrow: 'end',
			width: 3,
			tone: 'accent'
		});
		out.curL = text(445, 140, 'current', { size: 15, tone: 'accent', anchor: 'start' });
	}
	out.say = text(
		600,
		250,
		s === 'off'
			? 'no current: needle points north'
			: s === 'on'
				? 'current north: needle swings west'
				: 'current south: needle swings east',
		{ size: 16, w: 300 }
	);
	return {
		scene: { entities: out },
		metrics:
			s === 'off'
				? { current: '0 A', turns: 'straight wire', field: 'none' }
				: s === 'on'
					? { current: '2 A', turns: 'straight wire', field: 'needle swings west' }
					: { current: '2 A, reversed', turns: 'straight wire', field: 'needle swings east' }
	};
}

// ── Steps 3–4: the field round a straight wire, end on ─────────────────────
const W = { x: 290, y: 225 };
const SPOTS = [45, 135, 225, 315];
const COMPASS_R = 150;

function compasses(sense: Sense | 'none', show = true): Entities {
	let out: Entities = {};
	SPOTS.forEach((deg, i) => {
		const a = (deg * Math.PI) / 180;
		const x = r1(W.x + COMPASS_R * Math.cos(a));
		const y = r1(W.y - COMPASS_R * Math.sin(a));
		// Anticlockwise tangent on screen for 'out'; clockwise for 'in'; north for none.
		const s = sense === 'in' ? -1 : 1;
		const [dx, dy] = sense === 'none' ? [0, -1] : [-s * Math.sin(a), -s * Math.cos(a)];
		out = { ...out, ...compass(`k${i}`, x, y, dx, dy, 20, show) };
	});
	return out;
}

const COL = 505;
function notes(lines: [string, Tone?][]): Entities {
	const out: Entities = {};
	lines.forEach(([t, tone = 'ink'], i) => {
		out[`n${i}`] = text(COL, 150 + 40 * i, t, { size: 16, tone, anchor: 'start' });
	});
	return out;
}

function straight(I: number) {
	const out: Entities = {};
	for (let k = 1; k <= I; k++) out[`ring${k}`] = fieldRing(W.x, W.y, (40 * I) / k, 'out');
	Object.assign(out, compasses(I > 0 ? 'out' : 'none'), wire('w', W.x, W.y, 'out'));
	Object.assign(
		out,
		notes([
			['dot: current out of screen'],
			[
				I > 0 ? `field: ${I} × as strong as 1 A` : 'no current: all point north',
				I > 0 ? 'result' : 'muted'
			],
			['rings crowd near the wire', 'muted']
		])
	);
	return {
		scene: { entities: out },
		metrics: { current: `${I} A`, turns: 'straight wire', field: I > 0 ? `${I} ×` : 'none' }
	};
}

function flipped(revealed: boolean) {
	const out: Entities = {};
	[120, 60, 40].forEach((r, i) => {
		out[`ring${i + 1}`] = fieldRing(W.x, W.y, r, 'in', revealed);
	});
	Object.assign(out, compasses('in', revealed), wire('w', W.x, W.y, 'in'));
	Object.assign(
		out,
		notes([
			['cross: current into screen'],
			['current: 3 A'],
			[revealed ? 'field: clockwise' : 'field: which way?', revealed ? 'result' : 'unknown']
		])
	);
	return out;
}

// ── Step 5: the right-hand grip rule ────────────────────────────────────────
function grip(): Entities {
	const X = 220;
	const loop = (id: string, y: number): Entities => ({
		[`${id}B`]: polygon(arcPts(X, y, 95, 22, Math.PI, 2 * Math.PI), {
			open: true,
			tone: 'blue',
			width: 1.8,
			dashed: true
		}),
		[`${id}F`]: polygon(arcPts(X, y, 95, 22, Math.PI, 0), {
			open: true,
			tone: 'blue',
			width: 2.2,
			arrows: [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
		})
	});
	return {
		...loop('lt', 115),
		...loop('lb', 360),
		wire: segment(X, 50, X, 410, { width: 6, tone: 'accent' }),
		cur: segment(X + 80, 210, X + 80, 150, { arrow: 'end', width: 3, tone: 'accent' }),
		fist: polygon(
			[175, 215, 265, 215, 272, 228, 272, 290, 265, 300, 175, 300, 168, 290, 168, 228],
			{ tone: 'given', fill: 0.6, width: 2 }
		),
		thumb: polygon([206, 215, 206, 165, 211, 156, 220, 153, 229, 156, 234, 165, 234, 215], {
			tone: 'given',
			fill: 0.6,
			width: 2
		}),
		f1: segment(178, 236, 262, 236, { width: 1.5 }),
		f2: segment(178, 257, 262, 257, { width: 1.5 }),
		f3: segment(178, 278, 262, 278, { width: 1.5 }),
		thumbL: text(60, 160, 'thumb: current', { size: 15, anchor: 'start', tone: 'accent' }),
		fingL: text(60, 330, 'fingers: field', { size: 15, anchor: 'start', tone: 'blue' }),
		rule: panel(
			430,
			60,
			340,
			[
				'Grip the wire with your right hand.',
				'Thumb: along the current.',
				'Fingers: the way the field goes.'
			],
			{ title: 'Right-hand grip rule', size: 16 }
		),
		...wire('eo', 520, 320, 'out', 14),
		eoArc: arc(520, 320, 38, 110, 400, { arrow: true, tone: 'blue' }),
		eoL: text(520, 395, 'out: anticlockwise', { size: 15 }),
		...wire('ei', 690, 320, 'in', 14),
		eiArc: arc(690, 320, 38, 70, -220, { arrow: true, tone: 'blue' }),
		eiL: text(690, 395, 'in: clockwise', { size: 15 })
	};
}

// ── Steps 6–7 and 9: the coil (solenoid) ────────────────────────────────────
type Coil = { x0: number; x1: number; cy: number; R: number };

/** Points of a cubic Bézier from p0 to p3 (flat [x, y, …], without p0). */
function bezier(p0: number[], p1: number[], p2: number[], p3: number[], n = 14) {
	const pts: number[] = [];
	for (let i = 1; i <= n; i++) {
		const t = i / n;
		const u = 1 - t;
		const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
		pts.push(
			r1(w[0]! * p0[0]! + w[1]! * p1[0]! + w[2]! * p2[0]! + w[3]! * p3[0]!),
			r1(w[0]! * p0[1]! + w[1]! * p1[1]! + w[2]! * p2[1]! + w[3]! * p3[1]!)
		);
	}
	return pts;
}

/**
 * m field lines of a coil, drawn the textbook way: straight inside (arrow to
 * the right, S → N), then out of the N end and round the outside back into
 * the S end. Lines near the edge of the coil make tight loops; lines nearer
 * the axis loop wider; a line on the axis runs straight out of both ends.
 */
function coilField(id: string, c: Coil, m: number, gap: number, step: number): Entities {
	const out: Entities = {};
	const span = c.R - 8;
	const mid = (c.x0 + c.x1) / 2;
	for (let j = 0; j < m; j++) {
		const h = m === 1 ? 0 : -span + (2 * span * j) / (m - 1);
		const y = r1(c.cy + h);
		out[`${id}i${j}`] = segment(c.x0, y, c.x1, y, { tone: 'blue', width: 1.8, arrow: 'end' });
		if (Math.abs(h) < 1) {
			out[`${id}o${j}`] = segment(c.x1, y, c.x1 + 130, y, {
				tone: 'blue',
				width: 1.8,
				arrow: 'end'
			});
			out[`${id}b${j}`] = segment(c.x0 - 130, y, c.x0, y, { tone: 'blue', width: 1.8 });
			continue;
		}
		const above = h < 0;
		const rank = above ? j : m - 1 - j; // 0 = nearest the edge of the coil
		const yt = above ? c.cy - c.R - gap - step * rank : c.cy + c.R + gap + step * rank;
		const e = 35 + 40 * rank;
		const pts = [
			c.x1,
			y,
			...bezier([c.x1, y], [c.x1 + e, y], [c.x1 + e, yt], [mid, yt]),
			...bezier([mid, yt], [c.x0 - e, yt], [c.x0 - e, y], [c.x0, y])
		];
		const arrows = new Array<number>(pts.length / 2).fill(0);
		arrows[14] = 1; // at the top (or bottom) of the loop, pointing from N back to S
		out[`${id}o${j}`] = polygon(pts, { open: true, tone: 'blue', width: 1.8, arrows });
	}
	return out;
}

/** n turns: dashed back halves, solid copper front halves with the current arrow pointing down. */
function turns(id: string, c: Coil, n: number): Entities {
	const out: Entities = {};
	const rx = Math.min(10, ((c.x1 - c.x0) / n) * 0.35);
	for (let i = 0; i < n; i++) {
		const x = r1(c.x0 + ((i + 0.5) * (c.x1 - c.x0)) / n);
		out[`${id}k${i}`] = polygon(arcPts(x, c.cy, rx, c.R, Math.PI / 2, (3 * Math.PI) / 2, 12), {
			open: true,
			tone: 'muted',
			width: 1.5,
			dashed: true
		});
		const front = new Array<number>(12).fill(0);
		front[6] = 1;
		out[`${id}f${i}`] = polygon(arcPts(x, c.cy, rx, c.R, -Math.PI / 2, Math.PI / 2, 12), {
			open: true,
			tone: 'accent',
			width: 3,
			arrows: front
		});
	}
	return out;
}

const COIL6: Coil = { x0: 250, x1: 550, cy: 215, R: 55 };

function solenoid(n: number) {
	const times = String(n / 4);
	// Put S and N just beyond the widest loop (or beyond the axis line when there is one).
	const m = n / 2;
	const gap = m % 2 ? 155 : 35 + 40 * (m / 2 - 1) + 30;
	return {
		scene: {
			entities: {
				...coilField('s', COIL6, n / 2, 18, 34),
				...turns('t', COIL6, n),
				sEnd: text(COIL6.x0 - gap, 215, 'S', { size: 24, tone: 'blue' }),
				nEnd: text(COIL6.x1 + gap, 215, 'N', { size: 24, tone: N_TONE }),
				top: text(400, 34, `${n} turns, 2 A`, { size: 18 }),
				read: text(400, 412, `field inside: ${times} × as strong as with 4 turns`, {
					size: 18,
					tone: 'result'
				})
			}
		},
		metrics: { current: '2 A', turns: String(n), field: `${times} ×` }
	};
}

// ── Step 7: the iron core ───────────────────────────────────────────────────
type Core = 'air' | 'iron' | 'off';
const COIL7: Coil = { x0: 280, x1: 520, cy: 150, R: 42 };
const CLIPS = 8;

/** A paper clip hanging from (x, y), turned by `turn` degrees about its top. */
function clip(x: number, y: number, turn = 0) {
	const w = 12;
	const h = 34;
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

function core(k: Core) {
	const hanging = k === 'air' ? 1 : k === 'iron' ? 4 : 0;
	const out: Entities = {};
	if (k !== 'off') Object.assign(out, coilField('c', COIL7, k === 'iron' ? 6 : 2, 12, 26));
	if (k !== 'air')
		out.core = rect(250, COIL7.cy - 18, 300, 36, { tone: 'muted', fill: 0.55, width: 2 });
	Object.assign(out, turns('t', COIL7, 8));
	out.table = segment(60, 420, 740, 420, { width: 3 });
	// Clips: the first `hanging` at each end hang in chains; the rest lie on the table.
	let lying = 0;
	for (let i = 0; i < CLIPS; i++) {
		const end = i % 2;
		const k2 = Math.floor(i / 2);
		const ex = k === 'air' ? (end === 0 ? 286 : 514) : end === 0 ? 262 : 538;
		const top = k === 'air' ? COIL7.cy + COIL7.R + 2 : COIL7.cy + 20;
		if (k2 < hanging) out[`clip${i}`] = clip(ex, top + 36 * k2, end === 0 ? 4 : -4);
		else {
			out[`clip${i}`] = clip(330 + 44 * lying, 410, 90);
			lying++;
		}
	}
	const say =
		k === 'air'
			? 'coil alone: holds 2 clips'
			: k === 'iron'
				? 'with a soft iron core: holds 8 clips'
				: 'switched off: the clips drop';
	out.say = text(400, 340, say, { size: 18, tone: k === 'iron' ? 'result' : 'ink' });
	return {
		scene: { entities: out },
		metrics:
			k === 'air'
				? { current: '2 A', turns: '8', field: 'weak' }
				: k === 'iron'
					? { current: '2 A', turns: '8', field: 'much stronger' }
					: { current: '0 A', turns: '8', field: 'none' }
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	const c: Coil = { x0: 90, x1: 310, cy: 225, R: 50 };
	return {
		core: rect(60, 205, 280, 40, { tone: 'muted', fill: 0.55, width: 2 }),
		...turns('t', c, 8),
		sEnd: text(40, 225, 'S', { size: 22, tone: 'blue' }),
		nEnd: text(362, 225, 'N', { size: 22, tone: N_TONE }),
		head: text(420, 120, 'Stronger electromagnet:', { size: 20, anchor: 'start' }),
		r0: text(440, 175, '• more current', { size: 19, anchor: 'start' }),
		r1: text(440, 220, '• more turns', { size: 19, anchor: 'start' }),
		r2: text(440, 265, '• a soft iron core', { size: 19, anchor: 'start' }),
		off: text(420, 330, 'Switch off: the field disappears', {
			size: 18,
			anchor: 'start',
			tone: 'result'
		})
	};
}

const lesson: LessonInput = {
	id: 'electromagnets',
	title: 'A current makes a magnet',
	summary:
		'A scrapyard crane lifts a whole car, then drops it at the flick of a switch. Find how a current makes a magnet you can turn on and off.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['magnets-and-fields', 'current'],
	metrics: [
		{ key: 'current', label: 'Current' },
		{ key: 'turns', label: 'Turns' },
		{ key: 'field', label: 'Field' }
	],
	goals: [
		{ text: 'Show that a current in a wire makes a magnetic field', step: 2 },
		{
			text: 'Describe the field round a straight wire: circles, stronger with more current and closer in',
			step: 3
		},
		{ text: 'Use the right-hand grip rule to find the direction of the field', step: 5 },
		{
			text: 'Make an electromagnet stronger with more current, more turns and a soft iron core',
			step: 7
		}
	],
	steps: [
		{
			short: 'The scrapyard crane',
			chapter: 'problem',
			title: 'How can a magnet be switched off?',
			body: [
				'At a scrapyard, a crane lowers a flat disc onto an old car. Someone presses a switch, and the car rises, held only by the disc’s pull.',
				'Over the scrap pile, they switch off, and the car drops. A fridge magnet can’t do that. <b>What kind of magnet can be switched off?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A bar magnet’s field is always there. This magnet’s field comes and goes with the switch.'
			},
			changes: ['+ a crane holding a car with a disc', '+ the question'],
			metrics: { current: '?', turns: '?', field: '?' },
			scene: { entities: crane(true, false) }
		},
		{
			short: 'Ørsted’s compass',
			chapter: 'explore',
			title: 'A current moves a compass needle',
			body: [
				'In 1820, Hans Christian Ørsted noticed a compass needle twitch beside a wire whenever he switched on a current. Try it: here a wire runs north–south, over a compass.',
				'Switch on: the needle <b>swings away</b> from north. Reverse the current: it swings the other way. Switch off: it goes back to north. <b>A current makes a magnetic field.</b>'
			],
			callout: {
				kind: 'warn',
				text: 'The copper wire itself isn’t magnetic: with the switch off, the compass ignores it. The magnetism comes from the current flowing through it.'
			},
			changes: [
				'− the crane',
				'+ a circuit whose wire runs over a compass',
				'+ switch: off, on, reversed'
			],
			metrics: oersted('off').metrics,
			interact: {
				kind: 'toggle',
				key: 'sw',
				label: 'Switch',
				value: 'off',
				options: [
					{ value: 'off', label: 'Switch off' },
					{ value: 'on', label: 'Switch on' },
					{ value: 'rev', label: 'Current reversed' }
				]
			},
			scene: oersted('off').scene,
			live: (v) => {
				const k = String(v.sw);
				return oersted(k === 'on' || k === 'rev' ? k : 'off');
			}
		},
		{
			short: 'Circles round the wire',
			chapter: 'explore',
			title: 'The field circles the wire',
			body: [
				'Now look along the wire, end on. The dot means the current comes <b>out of the screen</b>, towards you. Turn up the current.',
				'The compasses line up round a circle: the field lines are <b>rings round the wire</b>. More current gives more rings, packed tighter: a stronger field. The rings crowd together close to the wire, where the field is strongest.'
			],
			callout: {
				kind: 'concept',
				text: 'Double the current and the field doubles. Go twice as far from the wire and the field halves. Our model ignores Earth’s weak field once the current flows.'
			},
			changes: [
				'− circuit and switch',
				'+ the wire seen end on, with four compasses',
				'+ current slider'
			],
			metrics: straight(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'i', label: 'Current (A)', min: 0, max: 5, step: 1, value: 0 }]
			},
			scene: straight(0).scene,
			live: (v) => straight(Math.max(0, Math.min(5, Math.round(Number(v.i)))))
		},
		{
			short: 'Flip the current',
			chapter: 'predict',
			title: 'Which way do the rings go now?',
			body: [
				'Now the current flows the other way: <b>into the screen</b>, away from you. The cross is the tail of the current’s arrow. Which way do the field lines circle?'
			],
			revealBody: [
				'They circle <b>clockwise</b>, the opposite way. Reverse the current and the field reverses, just as Ørsted’s needle swung the other way.'
			],
			callout: {
				kind: 'insight',
				text: 'The field always goes round the wire, at right angles to the current: never along the wire, and never straight out from it.'
			},
			changes: [
				'~ the current flows into the screen (3 A)',
				'~ (after you answer) the rings and needles go clockwise'
			],
			metrics: { current: '3 A, into screen', turns: 'straight wire', field: '?' },
			predict: {
				question: 'With the current into the screen, the field lines…',
				choices: [
					{
						text: 'still go anticlockwise',
						hint: 'Remember the compass under the wire: reversing the current made the needle swing the other way.'
					},
					{ text: 'go clockwise', correct: true },
					{
						text: 'point straight out from the wire, like spokes',
						hint: 'In the last step the compasses lined up round a circle, not pointing away from the wire.'
					}
				]
			},
			scene: { entities: flipped(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: flipped(true) },
							metrics: { current: '3 A, into screen', turns: 'straight wire', field: 'clockwise' }
						}
					: {}
		},
		{
			short: 'Right-hand grip rule',
			chapter: 'technique',
			title: 'The right-hand grip rule',
			body: [
				'You don’t need compasses to find the direction. Imagine gripping the wire with your <b>right hand</b>, thumb pointing along the current.',
				'Your fingers curl the way the field lines go. Thumb out of the screen: fingers curl anticlockwise. Thumb into the screen: clockwise. That matches both pictures.'
			],
			callout: {
				kind: 'tip',
				text: 'Use your right hand every time. The left hand gives the opposite answer.'
			},
			changes: [
				'− end-on view',
				'+ a wire gripped by a right hand',
				'+ the rule, and both end-on cases'
			],
			metrics: {
				current: 'up the wire',
				turns: 'straight wire',
				field: 'anticlockwise from above'
			},
			scene: { entities: grip() }
		},
		{
			short: 'Coil it up',
			chapter: 'derive',
			title: 'Coil the wire to make a bar magnet',
			body: [
				'Wind the wire into a long coil, called a <b>solenoid</b>. Inside it, the fields of all the turns point the same way and add up. Outside, the field looks just like a bar magnet’s, with an N end and an S end.',
				'Add more turns on the same length. Each turn adds its own field, so <b>more turns make a stronger field</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'To find the N end, curl your right-hand fingers round the coil the way the current flows. Your thumb points to the N end.'
			},
			changes: ['− the hand', '+ a coil carrying 2 A, with its field lines', '+ turns slider'],
			metrics: solenoid(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Turns', min: 4, max: 12, step: 2, value: 4 }]
			},
			scene: solenoid(4).scene,
			live: (v) => {
				const n = Math.max(4, Math.min(12, Math.round(Number(v.n) / 2) * 2));
				return solenoid(n);
			}
		},
		{
			short: 'An iron core',
			chapter: 'explore',
			title: 'An iron core makes it far stronger',
			body: [
				'Slide a bar of soft iron into the coil. The coil’s field turns the iron into a magnet too, and its field adds to the coil’s. Now it holds <b>many more clips</b>.',
				'Switch off the current. Soft iron loses its magnetism almost at once, and <b>the clips drop</b>. This is an <b>electromagnet</b>: a magnet you can switch on and off.'
			],
			callout: {
				kind: 'warn',
				text: 'The core must be soft iron, not steel. Steel keeps much of its magnetism after the current stops, so the clips would stay stuck.'
			},
			changes: [
				'~ a shorter coil with 8 turns',
				'+ paper clips',
				'+ switch: no core, iron core, switched off'
			],
			metrics: core('air').metrics,
			interact: {
				kind: 'toggle',
				key: 'core',
				label: 'Core',
				value: 'air',
				options: [
					{ value: 'air', label: 'No core' },
					{ value: 'iron', label: 'Iron core' },
					{ value: 'off', label: 'Iron core, off' }
				]
			},
			scene: core('air').scene,
			live: (v) => {
				const k = String(v.core);
				return core(k === 'iron' || k === 'off' ? k : 'air');
			}
		},
		{
			short: 'Back to the crane',
			chapter: 'insight',
			title: 'How the crane drops the car',
			body: [
				'The crane’s disc is a giant electromagnet: a thick coil of copper wire wound round a soft iron core. Switch on, and a large current makes the core a strong magnet that grips the steel car.',
				'Switch off, and the core stops being a magnet. The car drops. Electric bells, door locks and MRI scanners use the same idea.'
			],
			callout: {
				kind: 'insight',
				text: 'Electromagnets win whenever you need to switch a magnet off, turn it up or down, or swap its N and S ends.'
			},
			changes: [
				'− coil and clips',
				'+ the crane, with its electromagnet labelled',
				'+ switch: on or off'
			],
			metrics: { current: 'on', turns: 'hundreds', field: 'strong' },
			interact: {
				kind: 'toggle',
				key: 'crane',
				label: 'Switch',
				value: 'on',
				options: [
					{ value: 'on', label: 'Switch on' },
					{ value: 'off', label: 'Switch off' }
				]
			},
			scene: { entities: crane(true, true) },
			live: (v) =>
				String(v.crane) === 'off'
					? {
							scene: { entities: crane(false, true) },
							metrics: { current: '0 A', turns: 'hundreds', field: 'none' }
						}
					: {
							scene: { entities: crane(true, true) },
							metrics: { current: 'on', turns: 'hundreds', field: 'strong' }
						}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>current makes a magnetic field</b>. Switch off the current and the field disappears.</li><li>Round a straight wire, the field lines are <b>circles</b>. More current, or closer to the wire, means a stronger field.</li><li><b>Right-hand grip rule:</b> thumb along the current, fingers curl the way the field goes.</li><li>A coil (solenoid) makes a field like a bar magnet’s, with an N end and an S end.</li><li>An electromagnet gets stronger with <b>more current, more turns and a soft iron core</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a magnet pushes on a current. Put a wire carrying a current in a magnet’s field, and the wire moves: the motor effect.'
			},
			changes: ['− the crane', '+ an electromagnet and the three ways to make it stronger'],
			metrics: {
				current: 'more → stronger',
				turns: 'more → stronger',
				field: 'circles; N and S on a coil'
			},
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which change makes an electromagnet weaker?',
			choices: [
				{ text: 'more turns of wire' },
				{ text: 'a bigger current' },
				{ text: 'taking out its soft iron core', correct: true },
				{ text: 'adding more cells' }
			],
			explain:
				'More current, more turns and a soft iron core all make it stronger, so removing the core weakens it.'
		},
		{
			kind: 'choice',
			question: 'You switch off the current to an electromagnet holding scrap iron. What happens?',
			choices: [
				{ text: 'The field disappears and the iron drops', correct: true },
				{ text: 'It keeps holding the iron' },
				{ text: 'It holds the iron more tightly' },
				{ text: 'It repels the iron' }
			],
			explain: 'The field is made by the current, so with no current there is no magnet.'
		},
		{
			kind: 'choice',
			question:
				'Current flows upwards in a straight vertical wire. Looking down from above, the field lines go…',
			choices: [
				{ text: 'clockwise' },
				{ text: 'anticlockwise', correct: true },
				{ text: 'straight up' },
				{ text: 'straight out from the wire' }
			],
			explain:
				'Right-hand grip rule: thumb pointing up, along the current, and your fingers curl anticlockwise seen from above.'
		}
	]
};

export default lesson;
