import type { Entity } from '@dfs/engine';
import {
	arc,
	axes,
	circle,
	counter,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/10-generators.md
 * No physics kit yet: the coil is a row of polygon ellipses (one drawn loop
 * per 25 turns), the bar magnet two rects, the centre-zero meter a box with a
 * scale arc and a needle segment (0.5° per mV). Poles, field lines and end-on
 * wires (dot = current out of the screen, cross = into it) match motor-effect.
 *
 * Reading (steps 3–4): 0.2 mV × turns × speed (m/s): 200 turns, 1 m/s → 40 mV.
 * Turning coil (step 7): V = 6 sin θ volts; side A starts at the bottom and
 * goes anticlockwise, so it moves up (current into the screen) for 0° < θ < 180°.
 */

type Entities = Record<string, Entity>;
type Sense = 'out' | 'in' | 'none';
type Tone4 = 'muted' | 'result' | 'unknown' | 'ink';

const COL = 565;

/** Right-column notes. */
function notes(lines: [string, number?, Tone4?][], x = COL, y0 = 130) {
	const out: Entities = {};
	lines.forEach(([t, size = 18, tone = 'ink'], i) => {
		out[`n${i}`] = text(x, y0 + 34 * i, t, { size, tone, anchor: 'start' });
	});
	return out;
}

/** Ellipse as a polygon. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 28) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

/** A wire seen end-on: copper disc with a dot (out of the screen), a cross (into it) or nothing. */
function wire(id: string, x: number, y: number, sense: Sense, r = 18): Entities {
	const out: Entities = { [id]: counter(x, y, { r, tone: 'accent' }) };
	if (sense === 'out') out[`${id}Dot`] = counter(x, y, { r: r * 0.28, tone: 'ink' });
	else if (sense === 'in') {
		const d = r * 0.5;
		out[`${id}X1`] = segment(x - d, y - d, x + d, y + d, { width: 3 });
		out[`${id}X2`] = segment(x - d, y + d, x + d, y - d, { width: 3 });
	}
	return out;
}

// ── Step 1: the bicycle dynamo ──────────────────────────────────────────────
function bicycle(): Entities {
	const W = { x: 220, y: 270 };
	const out: Entities = {
		tyre: circle(W.x, W.y, 130, { tone: 'ink' }),
		rim: circle(W.x, W.y, 115, { tone: 'muted' })
	};
	for (let i = 0; i < 8; i++) {
		const a = (i * Math.PI) / 4 + 0.2;
		out[`spoke${i}`] = segment(
			W.x + 10 * Math.cos(a),
			W.y + 10 * Math.sin(a),
			W.x + 113 * Math.cos(a),
			W.y + 113 * Math.sin(a),
			{ width: 1.5, tone: 'muted' }
		);
	}
	out.hub = counter(W.x, W.y, { r: 10, tone: 'muted' });
	out.dynamo = rect(302, 100, 36, 72, { tone: 'muted', fill: 0.5, width: 2 });
	out.roller = counter(320, 180, { r: 9, tone: 'ink' });
	out.dynamoL = text(348, 140, 'dynamo', { size: 16, anchor: 'start' });
	out.wire1 = polygon([312, 100, 312, 70, 515, 70, 528, 134], { open: true, width: 2 });
	out.wire2 = polygon([328, 100, 328, 86, 500, 86, 518, 140], { open: true, width: 2 });
	out.lamp = circle(540, 160, 28, { tone: 'accent', filled: true });
	[-60, -30, 0, 30, 60].forEach((deg, i) => {
		const a = (deg * Math.PI) / 180;
		out[`ray${i}`] = segment(
			540 + 36 * Math.cos(a),
			160 + 36 * Math.sin(a),
			540 + 54 * Math.cos(a),
			160 + 54 * Math.sin(a),
			{ width: 2.5, tone: 'accent' }
		);
	});
	out.lampL = text(540, 215, 'lamp', { size: 16 });
	out.on = text(540, 280, 'pedalling: lamp on', { size: 17 });
	out.off = text(540, 312, 'stopped: lamp off', { size: 17, bold: false });
	out.noBat = text(540, 350, 'no battery', { size: 17, tone: 'muted' });
	out.q = text(400, 40, 'No battery. Where does the lamp’s current come from?', {
		size: 20,
		tone: 'unknown'
	});
	return out;
}

// ── Steps 2–4: magnet, coil and meter ───────────────────────────────────────
const COIL = { x0: 340, x1: 520, y: 220, ry: 60 };
const MAG_W = 80; // each half
const MAG_Y = 200;
const NEEDLE = { x: 670, y: 265, len: 85 };

function coilLoops(turns: number): Entities {
	const n = Math.round(turns / 25);
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const x = COIL.x0 + ((COIL.x1 - COIL.x0) * (i + 0.5)) / n;
		out[`loop${i}`] = polygon(ellipse(x, COIL.y, 10, COIL.ry), {
			open: false,
			tone: 'accent',
			fill: 0,
			width: 2.5
		});
	}
	out.coilL = text(430, 300, `coil: ${turns} turns`, { size: 16 });
	return out;
}

/** Bar magnet with its left end at x; `nRight` puts the N half on the right. */
function magnet(x: number, nRight: boolean): Entities {
	const [lp, rp] = nRight ? ['S', 'N'] : ['N', 'S'];
	const tone = (p: string) => (p === 'N' ? 'error' : 'blue');
	// Ids follow the pole, so turning the magnet round slides the halves past each other.
	const half = (p: string, hx: number): Entities => ({
		[`mag${p}`]: rect(hx, MAG_Y, MAG_W, 40, { tone: tone(p), fill: 0.6, width: 2 }),
		[`mag${p}T`]: text(hx + MAG_W / 2, MAG_Y + 20, p, { size: 20 })
	});
	return { ...half(lp, x), ...half(rp, x + MAG_W) };
}

function meter(mv: number | null): Entities {
	const th = ((mv ?? 0) * 0.5 * Math.PI) / 180;
	const sign = mv === null ? '?' : mv > 0 ? `+${mv}` : String(mv);
	return {
		meterBox: rect(580, 130, 180, 150, { tone: 'muted', fill: 0.06, width: 2 }),
		scale: arc(NEEDLE.x, NEEDLE.y, 95, 150, 30, { tone: 'ink' }),
		zero: text(NEEDLE.x, 155, '0', { size: 16 }),
		minus: text(603, 200, '−', { size: 20 }),
		plus: text(737, 200, '+', { size: 20 }),
		needle: segment(
			NEEDLE.x,
			NEEDLE.y,
			NEEDLE.x + NEEDLE.len * Math.sin(th),
			NEEDLE.y - NEEDLE.len * Math.cos(th),
			{ width: 3, tone: 'error' }
		),
		pivot: counter(NEEDLE.x, NEEDLE.y, { r: 5, tone: 'ink' }),
		wireA: polygon([351, 280, 351, 330, 740, 330, 740, 280], { open: true, width: 2 }),
		wireB: polygon([509, 280, 509, 305, 600, 305, 600, 280], { open: true, width: 2 }),
		reading: text(670, 368, `reading: ${sign} mV`, {
			size: 18,
			tone: mv === null ? 'unknown' : 'ink'
		})
	};
}

/** Motion arrow above the magnet: len > 0 pushes in (right), len < 0 pulls out. */
function motionArrow(len: number, words: string): Entities {
	const out: Entities = { moveL: text(300, 112, words, { size: 17 }) };
	if (len !== 0)
		out.move =
			len > 0
				? segment(250, 140, 250 + len, 140, { arrow: 'end', width: 4, tone: 'teal' })
				: segment(350, 140, 350 + len, 140, { arrow: 'end', width: 4, tone: 'teal' });
	return out;
}

const INSIDE = 350;
const HALF_IN = 250;

function resting(revealed: boolean): Entities {
	return {
		...magnet(INSIDE, true),
		...coilLoops(200),
		...motionArrow(0, 'held still'),
		...meter(revealed ? 0 : null)
	};
}

type Move = 'in' | 'still' | 'out' | 'sIn';
const MOVES: Record<Move, { x: number; nRight: boolean; len: number; words: string; mv: number }> =
	{
		in: { x: HALF_IN, nRight: true, len: 70, words: 'pushing in', mv: 40 },
		still: { x: INSIDE, nRight: true, len: 0, words: 'held still', mv: 0 },
		out: { x: HALF_IN, nRight: true, len: -70, words: 'pulling out', mv: -40 },
		sIn: { x: HALF_IN, nRight: false, len: 70, words: 'pushing in, S end first', mv: -40 }
	};
const MOVE_METRICS: Record<Move, { motion: string; meter: string; cur: string }> = {
	in: { motion: 'N end in, 1 m/s', meter: '+40 mV', cur: 'one way' },
	still: { motion: 'held still', meter: '0 mV', cur: 'none' },
	out: { motion: 'N end out, 1 m/s', meter: '−40 mV', cur: 'the other way' },
	sIn: { motion: 'S end in, 1 m/s', meter: '−40 mV', cur: 'the other way' }
};

function moves(k: Move) {
	const m = MOVES[k];
	return {
		scene: {
			entities: {
				...magnet(m.x, m.nRight),
				...coilLoops(200),
				...motionArrow(m.len, m.words),
				...meter(m.mv)
			}
		},
		metrics: MOVE_METRICS[k]
	};
}

const fmt = (v: number) => String(Number(v.toFixed(1)));

function faster(v: number, turns: number) {
	const mv = Math.round(0.2 * turns * v);
	return {
		scene: {
			entities: {
				...magnet(HALF_IN, true),
				...coilLoops(turns),
				...motionArrow(v * 50, v > 0 ? `pushing in at ${fmt(v)} m/s` : 'held still'),
				...meter(mv)
			}
		},
		metrics: {
			motion: v > 0 ? `N end in, ${fmt(v)} m/s` : 'held still',
			meter: `${mv} mV`,
			cur: mv > 0 ? 'one way' : 'none'
		}
	};
}

// ── Steps 5–6: a wire moving through a field ────────────────────────────────
const POLE_Y = 90;
const POLE_H = 300;
const LINES_Y = [105, 150, 195, 240, 285, 330, 375];

function polesAt(lx: number, rx: number, w: number, alpha = 1, size = 40): Entities {
	return {
		poleL: rect(lx, POLE_Y, w, POLE_H, { tone: 'error', fill: 0.35, width: 2, alpha }),
		poleR: rect(rx, POLE_Y, w, POLE_H, { tone: 'blue', fill: 0.35, width: 2, alpha }),
		poleLT: text(lx + w / 2, POLE_Y + POLE_H / 2, 'N', { size, alpha }),
		poleRT: text(rx + w / 2, POLE_Y + POLE_H / 2, 'S', { size, alpha })
	};
}

/** Field lines from x0 to x1; the one at the wire's height is split round (wx, r) if given. */
function field(x0: number, x1: number, alpha = 1, wx?: number, r = 18): Entities {
	const out: Entities = {};
	LINES_Y.forEach((y, i) => {
		const o = { tone: 'blue' as const, width: 1.6, alpha };
		if (wx !== undefined && y === 240) {
			out[`f${i}`] = segment(x0, y, wx - r - 6, y, o);
			out[`f${i}b`] = segment(wx + r + 6, y, x1, y, { ...o, arrow: 'end' });
		} else out[`f${i}`] = segment(x0, y, x1, y, { ...o, arrow: 'end' });
	});
	return out;
}

type Motion = 'up' | 'still' | 'down';
const MOTION: Record<Motion, { sense: Sense; lines: string[]; m: [string, string] }> = {
	up: {
		sense: 'in',
		lines: ['wire moves up', 'its charges move too', 'push: along the wire', 'into the screen'],
		m: ['wire up', 'into the screen']
	},
	still: {
		sense: 'none',
		lines: ['wire held still', 'its charges stay put', 'no push on them', 'none'],
		m: ['held still', 'none']
	},
	down: {
		sense: 'out',
		lines: ['wire moves down', 'its charges move too', 'push: along the wire', 'out of the screen'],
		m: ['wire down', 'out of the screen']
	}
};

function moving(k: Motion) {
	const m = MOTION[k];
	const ent: Entities = {
		...polesAt(30, 450, 80),
		...field(116, 444, 1, 280),
		...wire('w', 280, 240, m.sense),
		...notes([
			[m.lines[0]!, 18, 'ink'],
			[m.lines[1]!, 15, 'muted'],
			[m.lines[2]!, 15, 'muted'],
			['current:', 16, 'result'],
			[m.lines[3]!, 16, 'result']
		])
	};
	if (k !== 'still')
		ent.vel = segment(280, k === 'up' ? 218 : 262, 280, k === 'up' ? 148 : 332, {
			arrow: 'end',
			width: 4,
			tone: 'teal'
		});
	return { scene: { entities: ent }, metrics: { motion: m.m[0], meter: '—', cur: m.m[1] } };
}

function rightHand(): Entities {
	const O = { x: 200, y: 250 };
	const out: Entities = {
		finF: segment(O.x, O.y, 370, O.y, { arrow: 'end', width: 5, tone: 'blue' }),
		finC: segment(O.x, O.y, 275, 175, { arrow: 'end', width: 5, tone: 'teal' }),
		finM: segment(O.x, O.y, O.x, 92, { arrow: 'end', width: 5, tone: 'result' }),
		knuckle: counter(O.x, O.y, { r: 7, tone: 'ink' }),
		finFL: text(290, 278, 'First finger: Field', { size: 16, tone: 'blue' }),
		finCL: text(285, 160, 'seCond finger: Current', { size: 15, tone: 'teal', anchor: 'start' }),
		finML: text(216, 100, 'thuMb: Motion', { size: 16, tone: 'result', anchor: 'start' }),
		handT: text(200, 40, 'Right hand', { size: 20 }),
		mpL: rect(510, 130, 34, 240, { tone: 'error', fill: 0.35, width: 2 }),
		mpLT: text(527, 250, 'N', { size: 20 }),
		mpR: rect(726, 130, 34, 240, { tone: 'blue', fill: 0.35, width: 2 }),
		mpRT: text(743, 250, 'S', { size: 20 })
	};
	[160, 205, 295, 340].forEach((y, i) => {
		out[`mf${i}`] = segment(550, y, 720, y, { arrow: 'end', width: 1.6, tone: 'blue' });
	});
	out.mf4 = segment(550, 250, 613, 250, { width: 1.6, tone: 'blue' });
	out.mf4b = segment(657, 250, 720, 250, { width: 1.6, tone: 'blue', arrow: 'end' });
	Object.assign(out, wire('mw', 635, 250, 'in', 16));
	out.mv = segment(635, 230, 635, 176, { arrow: 'end', width: 4, tone: 'teal' });
	out.check = text(635, 400, 'motion ↑, field →, current in', { size: 16 });
	return out;
}

// ── Steps 7–9: a turning coil ───────────────────────────────────────────────
const C = { x: 230, y: 240, R: 85 };
const G: Frame = { x: 490, y: 110, w: 260, h: 220, xmin: 0, xmax: 360, ymin: -7, ymax: 7 };
const volts = (deg: number) => 6 * Math.sin((deg * Math.PI) / 180);

function turning(deg: number) {
	const phi = ((deg - 90) * Math.PI) / 180;
	const ax = C.x + C.R * Math.cos(phi);
	const ay = C.y - C.R * Math.sin(phi);
	const bx = 2 * C.x - ax;
	const by = 2 * C.y - ay;
	const V = volts(deg);
	const small = Math.abs(V) < 1e-6;
	// Side A moves up for 0° < θ < 180°: current into the screen (right-hand rule).
	const senseA: Sense = small ? 'none' : V > 0 ? 'in' : 'out';
	const senseB: Sense = small ? 'none' : V > 0 ? 'out' : 'in';
	const lx = C.x + (C.R + 32) * Math.cos(phi);
	const ly = C.y - (C.R + 32) * Math.sin(phi);
	const n = Math.max(2, Math.round(deg / 5));
	const ent: Entities = {
		...polesAt(30, 370, 60, 1, 32),
		...field(96, 364, 0.35),
		path: circle(C.x, C.y, C.R, { tone: 'muted', dashed: true }),
		edge: segment(ax, ay, bx, by, { width: 5, tone: 'accent' }),
		...wire('sa', ax, ay, senseA, 15),
		...wire('sb', bx, by, senseB, 15),
		sideL: text(lx, ly, 'A', { size: 16 }),
		axes: axes(G, { xstep: 90, ystep: 3, ylabel: 'voltage (V)' }),
		full: plot(G, sample(G, volts, 72), { tone: 'muted', dashed: true, width: 2 }),
		trace: plot(G, sample(G, volts, n, 0, deg), { tone: 'result', width: 3.5 }),
		dot: counter(sx(G, deg), sy(G, V), { r: 7, tone: 'result' }),
		xl: text(G.x + G.w / 2, 378, 'angle turned (°)', { size: 15 })
	};
	return {
		scene: { entities: ent },
		metrics: {
			motion: `turned ${deg}°`,
			meter: `${(Math.round(V * 10) / 10 || 0).toFixed(1)} V`,
			cur: small ? 'none' : V > 0 ? 'one way' : 'the other way'
		}
	};
}

const T: Frame = { x: 80, y: 110, w: 480, h: 240, xmin: 0, xmax: 40, ymin: -7, ymax: 7 };
function mains(): Entities {
	const f = (t: number) => 6 * Math.sin((2 * Math.PI * t) / 20);
	return {
		taxes: axes(T, { xstep: 10, ystep: 3, ylabel: 'voltage (V)' }),
		wave: plot(T, sample(T, f, 160), { tone: 'result', width: 3.5 }),
		cycle: segment(sx(T, 20), 80, sx(T, 40), 80, {
			arrow: 'both',
			width: 2,
			tone: 'accent',
			label: 'one turn = 20 ms'
		}),
		tl: text(T.x + T.w / 2, 395, 'time (ms)', { size: 15 }),
		...notes(
			[
				['50 turns a second', 15, 'ink'],
				['= 50 cycles a second', 15, 'muted'],
				['= 50 Hz', 20, 'result'],
				['current flips', 15, 'ink'],
				['100 times a second', 15, 'muted']
			],
			588,
			140
		)
	};
}

const lesson: LessonInput = {
	id: 'generators',
	title: 'Generators: moving a magnet makes current',
	summary:
		'A bicycle lamp with no battery glows while you pedal and dies when you stop. Find out how moving a magnet makes a current, and why the mains in your home flips 50 times a second.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['motor-effect'],
	metrics: [
		{ key: 'motion', label: 'Motion' },
		{ key: 'meter', label: 'Meter' },
		{ key: 'cur', label: 'Current' }
	],
	goals: [
		{
			text: 'See that a magnet and a coil make a current only while one moves relative to the other',
			step: 2
		},
		{
			text: 'Say how the direction of the current depends on the direction of motion and the pole',
			step: 3
		},
		{ text: 'Say that faster motion and more turns give a bigger voltage', step: 4 },
		{
			text: 'Explain the current as the motor effect acting on the charges in a moving wire, and use Fleming’s right-hand rule',
			step: 6
		},
		{ text: 'Explain why a turning coil makes alternating current, and what 50 Hz means', step: 8 }
	],
	steps: [
		{
			short: 'A lamp with no battery',
			chapter: 'problem',
			title: 'Where does the lamp’s current come from?',
			body: [
				'A bicycle dynamo is a small box pressed against the tyre. As the wheel turns, it spins a little wheel on top of the dynamo, and the lamp <b>glows</b>.',
				'Stop pedalling and the lamp goes dark. There is no battery anywhere. So where does the current come from?'
			],
			callout: {
				kind: 'concept',
				text: 'Inside the dynamo is a magnet that spins next to a coil of copper wire. You met that pair in the motor. Here it runs the other way round.'
			},
			changes: ['+ bicycle wheel with a dynamo', '+ lamp', '+ the question'],
			metrics: { motion: '?', meter: '?', cur: '?' },
			scene: { entities: bicycle() }
		},
		{
			short: 'A magnet in a coil',
			chapter: 'predict',
			title: 'A magnet resting inside a coil',
			body: [
				'Push a bar magnet into a coil, then <b>hold it still</b> there. The coil is joined to a sensitive meter, with zero in the middle of its scale, that shows any voltage, either way.',
				'The magnet’s field passes right through every turn of the coil. What does the meter read?'
			],
			revealBody: [
				'<b>Zero.</b> A magnet resting in a coil makes no current, however strong it is. Something has to change: the magnet has to <b>move</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The current never comes out of the magnet, and the magnet never runs down. The energy comes from whoever moves the magnet. No movement, no current.'
			},
			changes: [
				'− bicycle',
				'+ coil, magnet and meter',
				'~ (after you answer) the needle rests at 0'
			],
			metrics: { motion: 'held still', meter: '?', cur: '?' },
			predict: {
				question: 'With the magnet held still inside the coil, the meter reads…',
				choices: [
					{
						text: 'a steady voltage: the field passes through the coil',
						hint: 'A field sitting still does nothing to the charges in the wire. Something must change.'
					},
					{ text: 'zero', correct: true },
					{
						text: 'a voltage that slowly fades as the magnet runs down',
						hint: 'A magnet doesn’t run down by sitting in a coil. Look for what is missing: movement.'
					}
				]
			},
			scene: { entities: resting(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: resting(true) },
							metrics: { motion: 'held still', meter: '0 mV', cur: 'none' }
						}
					: {}
		},
		{
			short: 'In and out',
			chapter: 'explore',
			title: 'Move the magnet and the needle swings',
			body: [
				'Try each one. While the magnet moves in, the needle swings one way. Hold it still and the needle drops back to zero. Pull it out and the needle swings the <b>other way</b>.',
				'Turn the magnet round and push the S end in: the needle swings the other way again. The current flows only <b>while something moves</b>, and its direction depends on the motion and on the pole.'
			],
			callout: {
				kind: 'tip',
				text: 'It doesn’t matter which one moves. Hold the magnet still and move the coil over it, and you get the same readings. Only the movement of one relative to the other counts.'
			},
			changes: [
				'+ switch: push in, hold still, pull out, push the S end in',
				'~ the needle swings'
			],
			metrics: moves('in').metrics,
			interact: {
				kind: 'toggle',
				key: 'move',
				label: 'Magnet',
				value: 'in',
				options: [
					{ value: 'in', label: 'Push in' },
					{ value: 'still', label: 'Hold still' },
					{ value: 'out', label: 'Pull out' },
					{ value: 'sIn', label: 'Push S end in' }
				]
			},
			scene: moves('in').scene,
			live: (v) => {
				const k = String(v.move);
				return moves(k === 'still' || k === 'out' || k === 'sIn' ? k : 'in');
			}
		},
		{
			short: 'Faster, more turns',
			chapter: 'explore',
			title: 'What makes a bigger voltage?',
			body: [
				'Push the magnet in <b>faster</b>: the reading grows. At 1 m/s the 200-turn coil gives 40 mV (millivolts); at 2 m/s, 80 mV. Twice as fast, twice the voltage.',
				'Now give the coil <b>more turns</b>. Each turn makes its own small voltage, and they add up: 300 turns give 1.5 times as much as 200.'
			],
			callout: {
				kind: 'concept',
				text: 'A stronger magnet works too. All three make the field through the coil change faster, and the faster it changes, the bigger the voltage.'
			},
			changes: ['− switch', '+ speed and turns sliders', '~ the needle and the coil grow'],
			metrics: faster(1, 200).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'v', label: 'Speed (m/s)', min: 0, max: 2, step: 0.5, value: 1 },
					{ key: 'n', label: 'Turns', min: 100, max: 300, step: 100, value: 200 }
				]
			},
			scene: faster(1, 200).scene,
			live: (v) => faster(Number(v.v), Number(v.n))
		},
		{
			short: 'Why it works',
			chapter: 'derive',
			title: 'The motor effect, run backwards',
			body: [
				'Why should moving make a current? Look at one wire moving up through a magnet’s field. Every charge inside the wire moves up with it.',
				'In the last lesson you saw that a charge moving across a field gets a <b>push at right angles</b> (the motor effect). For these charges, that push points <b>along the wire</b>. So the charges flow along it: a current, here into the screen.',
				'Move the wire down and the push, and the current, reverse. Hold it still: no motion, no push, no current.'
			],
			callout: {
				kind: 'insight',
				text: 'A motor: current in, movement out. A generator: movement in, current out. It is the same push, used in opposite directions.'
			},
			changes: [
				'− coil and meter',
				'+ wire between magnet poles',
				'+ switch: move up, hold still, move down'
			],
			metrics: moving('up').metrics,
			interact: {
				kind: 'toggle',
				key: 'motion',
				label: 'Wire',
				value: 'up',
				options: [
					{ value: 'up', label: 'Move up' },
					{ value: 'still', label: 'Hold still' },
					{ value: 'down', label: 'Move down' }
				]
			},
			scene: moving('up').scene,
			live: (v) => {
				const k = String(v.motion);
				return moving(k === 'still' || k === 'down' ? k : 'up');
			}
		},
		{
			short: 'The right-hand rule',
			chapter: 'technique',
			title: 'Fleming’s right-hand rule',
			body: [
				'For a generator, use your <b>right hand</b>, fingers at right angles like the corner of a box.',
				'Point your thu<b>M</b>b along the <b>M</b>otion of the wire and your <b>F</b>irst finger along the <b>F</b>ield (N to S). Your se<b>C</b>ond finger then points along the <b>C</b>urrent.',
				'Check it: thumb up, first finger right, and your second finger points <b>into the screen</b>, as in step 5.'
			],
			callout: {
				kind: 'warn',
				text: 'Left hand for motors, right hand for generators. Using the wrong hand gives exactly the opposite direction. One way to remember: gene<b>R</b>ators, <b>R</b>ight hand.'
			},
			changes: [
				'− switch',
				'+ three finger arrows (right hand)',
				'+ small copy of the moving wire'
			],
			metrics: { motion: 'wire up', meter: '—', cur: 'into the screen' },
			scene: { entities: rightHand() }
		},
		{
			short: 'A turning coil',
			chapter: 'explore',
			title: 'Spin a coil, and the current swings both ways',
			body: [
				'A real generator turns a coil in a magnetic field. Turn it with the slider. This model coil, turned 50 times a second, gives up to 6 V.',
				'When the sides move <b>straight across</b> the field lines (90°), the voltage is biggest: 6 V. When they slide <b>along</b> the lines (0° and 180°), it drops to zero.',
				'After half a turn each side is moving the other way, so the current <b>reverses</b>. A current that keeps reversing like this is <b>alternating current</b> (AC).'
			],
			callout: {
				kind: 'concept',
				text: 'The coil connects to the outside through two slip rings, one for each end of the coil, so the alternating current reaches the lamp. (A motor’s split ring would flip it back into one direction.)'
			},
			changes: [
				'− finger arrows',
				'+ coil turning between the poles',
				'+ voltage graph',
				'+ angle slider'
			],
			metrics: turning(90).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'Angle turned (°)', min: 0, max: 360, step: 30, value: 90 }]
			},
			scene: turning(90).scene,
			live: (v) => turning(Number(v.a))
		},
		{
			short: '50 times a second',
			chapter: 'insight',
			title: 'Why the mains is 50 Hz',
			body: [
				'Each turn of the coil makes one full wave: one <b>cycle</b>. Turn it 50 times a second and you get 50 cycles a second. Cycles per second are measured in <b>hertz</b> (Hz): this is 50 Hz.',
				'The generators in Indian power stations turn their magnets 50 times a second (3000 times a minute), so the mains supply in your home is <b>AC at 50 Hz</b>. Its current flips direction 100 times every second, too fast for a lamp to flicker.'
			],
			callout: {
				kind: 'tip',
				text: 'In a power station, a turbine spins the generator. Big generators spin a magnet inside fixed coils instead of a coil between magnets. Only the relative movement matters.'
			},
			changes: ['− coil', '+ time graph of two cycles', '+ 50 Hz'],
			metrics: { motion: '50 turns a second', meter: 'peak 6.0 V', cur: 'AC, 50 Hz' },
			scene: { entities: mains() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Moving a magnet and a coil relative to each other makes a voltage, and a current if the circuit is complete. <b>No movement, no current.</b></li><li>Reverse the motion, or the pole, and the current reverses.</li><li><b>Faster</b> movement, <b>more turns</b> and a <b>stronger magnet</b> make a bigger voltage.</li><li>The charges in a moving wire feel the motor-effect push along the wire. Direction: <b>Fleming’s right-hand rule</b> (thuMb Motion, First finger Field, seCond finger Current).</li><li>A coil turning in a field makes <b>alternating current</b>. Indian mains: 50 Hz, 50 cycles every second.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: an alternating current keeps changing, so its magnetic field keeps changing. A transformer uses that to change 11,000 V into the 230 V at your socket.'
			},
			changes: ['− time graph', '+ the coil and its full wave'],
			metrics: { motion: 'one full turn', meter: '0 V to ±6.0 V', cur: 'AC' },
			scene: turning(360).scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Pushing a magnet into a coil makes the meter swing right. Pulling it out makes the meter…',
			choices: [
				{ text: 'swing right again' },
				{ text: 'swing left', correct: true },
				{ text: 'stay at zero' },
				{ text: 'swing right, twice as far' }
			],
			explain: 'Reverse the motion and the current reverses.'
		},
		{
			kind: 'choice',
			question: 'Which change gives a bigger voltage from a bicycle dynamo?',
			choices: [
				{ text: 'pedalling faster', correct: true },
				{ text: 'pedalling slower' },
				{ text: 'using fewer turns of wire' },
				{ text: 'using a weaker magnet' }
			],
			explain: 'Faster movement, more turns and a stronger magnet all make a bigger voltage.'
		},
		{
			kind: 'number',
			question: 'Indian mains is 50 Hz AC. How many cycles does it go through in one minute?',
			answer: 3000,
			unit: 'cycles',
			explain: '50 cycles every second × 60 s = 3000 cycles.'
		}
	]
};

export default lesson;
