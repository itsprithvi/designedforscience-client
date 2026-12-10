import type { Entity } from '@dfs/engine';
import { arc, circle, counter, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/09-motor-effect.md
 * No physics kit yet: magnet poles are rects (N red, S blue), field lines are
 * arrowed segments, the wire seen end-on is a copper counter with a dot
 * (current out of the screen) or a cross (into the screen), pushes are green
 * arrowed segments drawn on the wire.
 *
 * Push (step 4): 5 mN per amp (5 cm of wire in a 0.10 T field: F = BIL),
 * drawn 6 units per mN. Combined field (step 3): field lines are contours of
 * the stream function ψ = Y − k ln r around the wire (Y up), k = 22.6, so the
 * lines bunch under the wire and spread out above it.
 */

type Entities = Record<string, Entity>;
type Sense = 'out' | 'in';

// ── Shared geometry ─────────────────────────────────────────────────────────
const POLE_Y = 90;
const POLE_H = 300;
const LX = 30; // left pole: x 30–110
const RX = 450; // right pole: x 450–530
const POLE_W = 80;
const WX = 280; // wire centre
const WY = 240;
const WR = 18;
const LINES_Y = [105, 150, 195, 240, 285, 330, 375];
const FX0 = LX + POLE_W + 6; // field lines run x 116–444
const FX1 = RX - 6;
const COL = 565; // right column, anchor start
const PER_MN = 6;

/** The two facing poles; `flip` puts S on the left. */
function poles(flip = false, alpha = 1): Entities {
	const left = flip ? 'S' : 'N';
	const right = flip ? 'N' : 'S';
	const tone = (p: string) => (p === 'N' ? 'error' : 'blue');
	return {
		poleL: rect(LX, POLE_Y, POLE_W, POLE_H, { tone: tone(left), fill: 0.35, width: 2, alpha }),
		poleR: rect(RX, POLE_Y, POLE_W, POLE_H, { tone: tone(right), fill: 0.35, width: 2, alpha }),
		poleLT: text(LX + POLE_W / 2, POLE_Y + POLE_H / 2, left, { size: 40, alpha }),
		poleRT: text(RX + POLE_W / 2, POLE_Y + POLE_H / 2, right, { size: 40, alpha })
	};
}

/** Seven straight field lines from N to S (to the left when the magnet is flipped). */
function straightField(flip = false, alpha = 1): Entities {
	const out: Entities = {};
	LINES_Y.forEach((y, i) => {
		const [a, b] = flip ? [FX1, FX0] : [FX0, FX1];
		const o = { tone: 'blue' as const, width: 1.6, alpha };
		if (y === WY) {
			// Split round the wire.
			const s = flip ? -1 : 1;
			out[`f${i}`] = segment(a, y, WX - s * (WR + 6), y, o);
			out[`f${i}b`] = segment(WX + s * (WR + 6), y, b, y, { ...o, arrow: 'end' });
		} else out[`f${i}`] = segment(a, y, b, y, { ...o, arrow: 'end' });
	});
	return out;
}

/** A wire seen end-on: copper disc with a dot (out of the screen) or a cross (into it). */
function wire(id: string, x: number, y: number, sense: Sense, r = WR): Entities {
	const out: Entities = { [id]: counter(x, y, { r, tone: 'accent' }) };
	if (sense === 'out') out[`${id}Dot`] = counter(x, y, { r: r * 0.28, tone: 'ink' });
	else {
		const d = r * 0.5;
		out[`${id}X1`] = segment(x - d, y - d, x + d, y + d, { width: 3 });
		out[`${id}X2`] = segment(x - d, y + d, x + d, y - d, { width: 3 });
	}
	return out;
}

type Dir = 'up' | 'down' | 'left' | 'right';
/** A push arrow drawn on a wire of radius r at (x, y). */
function push(id: string, x: number, y: number, dir: Dir, len: number, r = WR): Entities {
	if (len <= 0) return {};
	const DIRS: Record<Dir, [number, number]> = {
		up: [0, -1],
		down: [0, 1],
		left: [-1, 0],
		right: [1, 0]
	};
	const [dx, dy] = DIRS[dir];
	const s = r + 4;
	return {
		[id]: segment(x + dx * s, y + dy * s, x + dx * (s + len), y + dy * (s + len), {
			arrow: 'end',
			width: 4,
			tone: 'result'
		})
	};
}

/** Right-column notes: lines of [text, size?, tone?]. */
function notes(lines: [string, number?, ('muted' | 'result' | 'unknown' | 'ink')?][], y0 = 130) {
	const out: Entities = {};
	lines.forEach(([t, size = 18, tone = 'ink'], i) => {
		out[`n${i}`] = text(COL, y0 + 34 * i, t, { size, tone, anchor: 'start' });
	});
	return out;
}

// ── Step 1: the fan ─────────────────────────────────────────────────────────
function fan(): Entities {
	const C = { x: 220, y: 245 };
	const out: Entities = {};
	[90, 210, 330].forEach((deg, i) => {
		const a = (deg * Math.PI) / 180;
		const u = [Math.cos(a), -Math.sin(a)];
		const p = [Math.sin(a), Math.cos(a)];
		const pt = (r: number, w: number) => [C.x + r * u[0]! + w * p[0]!, C.y + r * u[1]! + w * p[1]!];
		out[`blade${i}`] = polygon([...pt(46, -15), ...pt(168, -26), ...pt(168, 26), ...pt(46, 15)], {
			tone: 'teal',
			fill: 0.35,
			width: 2
		});
	});
	out.hub = circle(C.x, C.y, 40, { tone: 'muted', filled: true });
	out.spin = arc(C.x, C.y, 195, 20, 70, { arrow: true, tone: 'accent', label: 'spins' });
	out.fanL = text(C.x, 412, 'ceiling fan, seen from below', { size: 16, bold: false });
	out.box = rect(470, 110, 300, 220, { tone: 'muted', fill: 0.08, width: 2 });
	out.boxT = text(620, 90, 'Inside the motor', { size: 18 });
	out.mN = rect(490, 150, 50, 140, { tone: 'error', fill: 0.35, width: 2 });
	out.mNT = text(515, 220, 'N', { size: 26 });
	out.mS = rect(700, 150, 50, 140, { tone: 'blue', fill: 0.35, width: 2 });
	out.mST = text(725, 220, 'S', { size: 26 });
	out.coil = rect(580, 170, 80, 100, { tone: 'accent', fill: 0, width: 4 });
	out.axle = counter(620, 220, { r: 6, tone: 'ink' });
	out.coilL = text(620, 305, 'coil of copper wire', { size: 15, bold: false });
	out.q = text(400, 40, 'Electricity in, spinning out. What pushes the coil?', {
		size: 20,
		tone: 'unknown'
	});
	return out;
}

// ── Step 2: wire between the poles ──────────────────────────────────────────
function setup(revealed: boolean): Entities {
	return {
		...poles(),
		...straightField(),
		...wire('w', WX, WY, 'out'),
		...(revealed ? push('p', WX, WY, 'up', 10 * PER_MN) : {}),
		...notes([
			['current: 2 A'],
			['out of the screen', 16, 'muted'],
			['field: from N to S'],
			[revealed ? 'push: up' : 'push: ?', 18, revealed ? 'result' : 'unknown']
		])
	};
}

// ── Step 3: two fields meet ─────────────────────────────────────────────────
const K = 22.6;
const HALF = WX - FX0; // 164
/** One field line of the combined field, starting at height `start` (scene y) at the N pole. */
function combinedLine(start: number): number[] {
	const psi = (X: number, Y: number) => Y - K * Math.log(Math.hypot(X, Y));
	const Y0 = WY - start;
	const c = psi(-HALF, Y0);
	const neutral = K - K * Math.log(K); // ψ at the point above the wire where the fields cancel
	const pts: number[] = [];
	for (let i = 0; i <= 48; i++) {
		const X = -HALF + (2 * HALF * i) / 48;
		const roots: number[] = [];
		let prev = psi(X, -150) - c;
		for (let j = 1; j <= 300; j++) {
			const Y = -150 + j;
			const v = Math.abs(X) < 1e-6 && Math.abs(Y) < 1e-6 ? NaN : psi(X, Y) - c;
			if (Number.isFinite(v) && Number.isFinite(prev) && v < 0 !== prev < 0) roots.push(Y - 0.5);
			prev = v;
		}
		if (!roots.length) continue;
		const Y = c < neutral ? Math.min(...roots) : Math.max(...roots);
		pts.push(WX + X, WY - Y);
	}
	return pts;
}
const COMBINED = LINES_Y.map((y) => (y === 195 ? [] : combinedLine(y)));

function combinedField(): Entities {
	const out: Entities = {};
	COMBINED.forEach((pts, i) => {
		if (!pts.length) return;
		out[`c${i}`] = polygon(pts, { open: true, tone: 'blue', width: 1.6 });
		const n = pts.length;
		out[`c${i}a`] = segment(pts[n - 4]!, pts[n - 3]!, pts[n - 2]!, pts[n - 1]!, {
			arrow: 'end',
			width: 1.6,
			tone: 'blue'
		});
	});
	return out;
}

function wireField(): Entities {
	const out: Entities = {};
	[38, 66, 100].forEach((r, i) => {
		out[`ring${i}`] = arc(WX, WY, r, 10, 360, { arrow: true, tone: 'blue' });
	});
	return out;
}

type View = 'magnet' | 'wire' | 'both';
function fields(view: View) {
	const base = {
		...poles(false, view === 'wire' ? 0.25 : 1),
		...wire('w', WX, WY, 'out'),
		...push('p', WX, WY, 'up', 10 * PER_MN)
	};
	const extra: Record<View, Entities> = {
		magnet: {
			...straightField(),
			...notes([['Magnet’s field:'], ['straight lines, N to S', 15, 'muted']])
		},
		wire: {
			...wireField(),
			...notes([
				['Wire’s field:'],
				['circles round the wire', 15, 'muted'],
				['(anticlockwise)', 16, 'muted']
			])
		},
		both: {
			...combinedField(),
			...notes([
				['Both together:'],
				['below the wire: strong', 15, 'muted'],
				['above the wire: weak', 15, 'muted'],
				['push: strong → weak', 16, 'result']
			])
		}
	};
	return {
		scene: { entities: { ...base, ...extra[view] } },
		metrics: { cur: '2 A, out', push: '?', dir: 'up' }
	};
}

// ── Step 4: more current ────────────────────────────────────────────────────
const fmt = (v: number) => String(Number(v.toFixed(1)));

function current(I: number) {
	const F = 5 * I;
	const lines: [string, number?, ('muted' | 'result' | 'unknown' | 'ink')?][] = [
		[`current: ${fmt(I)} A`],
		['out of the screen', 16, 'muted'],
		[F > 0 ? `push: ${fmt(F)} mN up` : 'no push', 18, 'result']
	];
	if (I === 2) lines.push(['about the weight', 16, 'muted'], ['of a paper clip', 16, 'muted']);
	return {
		scene: {
			entities: {
				...poles(),
				...straightField(),
				...wire('w', WX, WY, 'out'),
				...push('p', WX, WY, 'up', F * PER_MN),
				...notes(lines)
			}
		},
		metrics: { cur: `${fmt(I)} A, out`, push: `${fmt(F)} mN`, dir: F > 0 ? 'up' : 'none' }
	};
}

// ── Step 5: flip it ─────────────────────────────────────────────────────────
type Flip = 'none' | 'current' | 'magnet' | 'both';
const FLIPS: Record<Flip, { magnet: boolean; sense: Sense; note: string }> = {
	none: { magnet: false, sense: 'out', note: 'nothing flipped' },
	current: { magnet: false, sense: 'in', note: 'current flipped' },
	magnet: { magnet: true, sense: 'out', note: 'magnet flipped' },
	both: { magnet: true, sense: 'in', note: 'both flipped' }
};

function flip(k: Flip) {
	const f = FLIPS[k];
	// Up when exactly zero or two things are flipped.
	const up = f.magnet === (f.sense === 'in');
	return {
		scene: {
			entities: {
				...poles(f.magnet),
				...straightField(f.magnet),
				...wire('w', WX, WY, f.sense),
				...push('p', WX, WY, up ? 'up' : 'down', 10 * PER_MN),
				...notes([
					[f.note],
					[f.sense === 'out' ? 'current: out of' : 'current: into', 15, 'muted'],
					['the screen', 15, 'muted'],
					[f.magnet ? 'field: right to left' : 'field: left to right', 15, 'muted'],
					[up ? 'push: up' : 'push: down', 18, 'result']
				])
			}
		},
		metrics: {
			cur: f.sense === 'out' ? '2 A, out' : '2 A, in',
			push: '10 mN',
			dir: up ? 'up' : 'down'
		}
	};
}

// ── Step 6: Fleming's left-hand rule ────────────────────────────────────────
function leftHand(): Entities {
	const O = { x: 200, y: 250 };
	const out: Entities = {
		finF: segment(O.x, O.y, 370, O.y, { arrow: 'end', width: 5, tone: 'blue' }),
		finC: segment(O.x, O.y, 112, 338, { arrow: 'end', width: 5, tone: 'teal' }),
		finM: segment(O.x, O.y, O.x, 92, { arrow: 'end', width: 5, tone: 'result' }),
		knuckle: counter(O.x, O.y, { r: 7, tone: 'ink' }),
		finFL: text(290, 278, 'First finger: Field', { size: 16, tone: 'blue' }),
		finCL: text(30, 372, 'seCond finger: Current', { size: 16, tone: 'teal', anchor: 'start' }),
		finML: text(216, 100, 'thuMb: Motion (push)', { size: 16, tone: 'result', anchor: 'start' }),
		handT: text(200, 40, 'Left hand', { size: 20 }),
		// Small copy of the step-2 wire.
		mpL: rect(440, 130, 40, 240, { tone: 'error', fill: 0.35, width: 2 }),
		mpLT: text(460, 250, 'N', { size: 22 }),
		mpR: rect(700, 130, 40, 240, { tone: 'blue', fill: 0.35, width: 2 }),
		mpRT: text(720, 250, 'S', { size: 22 })
	};
	[160, 205, 295, 340].forEach((y, i) => {
		out[`mf${i}`] = segment(486, y, 694, y, { arrow: 'end', width: 1.6, tone: 'blue' });
	});
	out.mf4 = segment(486, 250, 568, 250, { width: 1.6, tone: 'blue' });
	out.mf4b = segment(612, 250, 694, 250, { width: 1.6, tone: 'blue', arrow: 'end' });
	Object.assign(out, wire('mw', 590, 250, 'out', 16), push('mp', 590, 250, 'up', 56, 16));
	out.check = text(590, 400, 'field →, current out, push ↑', { size: 16 });
	return out;
}

// ── Step 7: magnet on its side ──────────────────────────────────────────────
function sideways(revealed: boolean): Entities {
	const out: Entities = {
		poleT: rect(120, 30, 320, 70, { tone: 'error', fill: 0.35, width: 2 }),
		poleTT: text(280, 65, 'N', { size: 34 }),
		poleB: rect(120, 360, 320, 70, { tone: 'blue', fill: 0.35, width: 2 }),
		poleBT: text(280, 395, 'S', { size: 34 })
	};
	[145, 190, 235, 280, 325, 370, 415].forEach((x, i) => {
		const o = { tone: 'blue' as const, width: 1.6 };
		if (x === 280) {
			out[`v${i}`] = segment(x, 106, x, 230 - WR - 6, o);
			out[`v${i}b`] = segment(x, 230 + WR + 6, x, 354, { ...o, arrow: 'end' });
		} else out[`v${i}`] = segment(x, 106, x, 354, { ...o, arrow: 'end' });
	});
	Object.assign(
		out,
		wire('w', 280, 230, 'in'),
		revealed ? push('p', 280, 230, 'left', 10 * PER_MN) : {},
		notes([
			['current: 2 A'],
			['into the screen', 16, 'muted'],
			['field: down, N to S', 16],
			[revealed ? 'push: left' : 'push: ?', 18, revealed ? 'result' : 'unknown']
		])
	);
	return out;
}

// ── Steps 8–9: a coil ───────────────────────────────────────────────────────
function coil(labels: boolean): Entities {
	const R = 90;
	const out: Entities = {
		...poles(),
		...straightField(false, 0.3),
		path: circle(WX, WY, R, { tone: 'muted', dashed: true }),
		edge: segment(WX - R + WR, WY, WX + R - WR, WY, { width: 5, tone: 'accent' }),
		...wire('sa', WX - R, WY, 'out'),
		...wire('sb', WX + R, WY, 'in'),
		...push('pa', WX - R, WY, 'up', 50),
		...push('pb', WX + R, WY, 'down', 50),
		turn: arc(WX, WY, 135, 150, 30, { arrow: true, tone: 'result', label: 'turns' })
	};
	if (labels)
		Object.assign(
			out,
			notes([
				['left side:'],
				['pushed up', 16, 'result'],
				['right side:'],
				['pushed down', 16, 'result'],
				['so the coil turns']
			])
		);
	else
		Object.assign(
			out,
			notes(
				[
					['current + field'],
					['→ a push', 16, 'result'],
					['push ⟂ field'],
					['and current', 16, 'muted'],
					['left hand:'],
					['F field, C current,', 16, 'muted'],
					['M motion', 16, 'muted']
				],
				110
			)
		);
	return out;
}

const lesson: LessonInput = {
	id: 'motor-effect',
	title: 'The motor effect: current + magnet = push',
	summary:
		'A ceiling fan has no engine and burns nothing, yet it spins all day. Put a wire carrying a current between two magnet poles and watch it jump.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['electromagnets'],
	metrics: [
		{ key: 'cur', label: 'Current' },
		{ key: 'push', label: 'Push' },
		{ key: 'dir', label: 'Direction' }
	],
	goals: [
		{
			text: 'See that a wire carrying a current across a magnet’s field is pushed, at right angles to the field',
			step: 2
		},
		{ text: 'Explain the push as the wire’s field adding to the magnet’s field', step: 3 },
		{
			text: 'Say that the push grows with the current, and flips when the current or the magnet is reversed',
			step: 5
		},
		{ text: 'Use Fleming’s left-hand rule to find the direction of the push', step: 7 },
		{ text: 'Explain how two pushes on a coil make a motor turn', step: 8 }
	],
	steps: [
		{
			short: 'A fan with no engine',
			chapter: 'problem',
			title: 'What pushes a fan round?',
			body: [
				'A ceiling fan burns no fuel and has no engine. Yet when you switch it on, it <b>spins</b>.',
				'Open up the motor in its hub and you find two things you have met already: <b>magnets</b>, and a <b>coil of copper wire</b> that carries a current. Something pushes that coil round. What is it?'
			],
			callout: {
				kind: 'concept',
				text: 'A motor turns electrical energy into kinetic energy: the energy of movement.'
			},
			changes: ['+ ceiling fan', '+ the motor inside: magnets and a coil', '+ the question'],
			metrics: { cur: '?', push: '?', dir: '?' },
			scene: { entities: fan() }
		},
		{
			short: 'Switch on',
			chapter: 'predict',
			title: 'A wire between two poles',
			body: [
				'Hang a copper wire between the poles of a strong magnet. Look at it end-on, so the wire is the orange circle. The dot means the current comes <b>out of the screen</b> towards you.',
				'Copper isn’t magnetic, so with the current off nothing happens. Now switch on 2 A. What does the wire do?'
			],
			revealBody: [
				'The wire is <b>pushed up</b>, at right angles to the field lines. A wire carrying a current across a magnetic field feels a force. This is the <b>motor effect</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The wire isn’t pulled towards N or towards S, the way a magnet pulls a pin. The push is at right angles to the field lines.'
			},
			changes: [
				'− fan',
				'+ magnet poles and field lines',
				'+ wire carrying 2 A out of the screen',
				'~ (after you answer) push arrow, up'
			],
			metrics: { cur: '2 A, out', push: '?', dir: '?' },
			predict: {
				question: 'With 2 A flowing, the wire…',
				choices: [
					{
						text: 'is pulled towards the N pole',
						hint: 'A pole pulls on iron, not on copper. The push on a current is at right angles to the field lines, not along them.'
					},
					{
						text: 'is pulled towards the S pole',
						hint: 'A pole pulls on iron, not on copper. The push on a current is at right angles to the field lines, not along them.'
					},
					{ text: 'is pushed up, across the field lines', correct: true },
					{
						text: 'stays put: magnets don’t pull on copper',
						hint: 'True with the current off. But a current makes its own magnetic field, and that changes things.'
					}
				]
			},
			scene: { entities: setup(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: setup(true) },
							metrics: { cur: '2 A, out', push: '?', dir: 'up' }
						}
					: {}
		},
		{
			short: 'Two fields meet',
			chapter: 'derive',
			title: 'Why the wire is pushed',
			body: [
				'The current makes its own magnetic field: circles round the wire, as you saw with electromagnets. Here they go anticlockwise.',
				'Now add the two fields. <b>Under the wire</b>, the circles point the same way as the magnet’s field (left to right), so the field is stronger and the lines bunch up. <b>Above the wire</b>, they point opposite ways and partly cancel, so the field is weaker.',
				'The bunched lines act like a stretched catapult band. They push the wire <b>from the strong side to the weak side</b>: up.'
			],
			callout: {
				kind: 'tip',
				text: 'Field lines behave a little like stretched rubber bands that also push each other apart. Where they crowd together, they push hardest.'
			},
			changes: ['+ switch: magnet’s field, wire’s field, both', '~ the field lines combine'],
			metrics: fields('both').metrics,
			interact: {
				kind: 'toggle',
				key: 'view',
				label: 'Show',
				value: 'both',
				options: [
					{ value: 'magnet', label: 'Magnet’s field' },
					{ value: 'wire', label: 'Wire’s field' },
					{ value: 'both', label: 'Both together' }
				]
			},
			scene: fields('both').scene,
			live: (v) => {
				const k = String(v.view);
				return fields(k === 'magnet' || k === 'wire' ? k : 'both');
			}
		},
		{
			short: 'More current',
			chapter: 'explore',
			title: 'More current, bigger push',
			body: [
				'Drag the current slider. With no current, there is no push at all. At 2 A the push is 10 mN (millinewtons; 1 mN is a thousandth of a newton), about the weight of a paper clip.',
				'Double the current to 4 A and the push <b>doubles</b> to 20 mN. The push is <b>proportional to the current</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Two other things also make the push bigger: a stronger magnet, and a longer piece of wire inside the field. Here 5 cm of wire sits in the field.'
			},
			changes: ['− switch', '+ current slider', '~ the push arrow grows and shrinks'],
			metrics: current(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'I', label: 'Current (A)', min: 0, max: 4, step: 0.5, value: 2 }]
			},
			scene: current(2).scene,
			live: (v) => current(Number(v.I))
		},
		{
			short: 'Flip it',
			chapter: 'explore',
			title: 'What reverses the push?',
			body: [
				'Try each switch. Reverse the current and the push reverses: <b>down</b> instead of up. Turn the magnet round and the push reverses too.',
				'Reverse both, and the two flips cancel: the push is <b>up</b> again, as at the start.'
			],
			callout: {
				kind: 'insight',
				text: 'So the direction of the push depends on two directions: the field’s and the current’s. The next step turns that into a rule you can carry in your hand.'
			},
			changes: ['− current slider', '+ switch: flip the current, the magnet, or both'],
			metrics: flip('none').metrics,
			interact: {
				kind: 'toggle',
				key: 'flip',
				label: 'Flip',
				value: 'none',
				options: [
					{ value: 'none', label: 'As before' },
					{ value: 'current', label: 'Flip the current' },
					{ value: 'magnet', label: 'Flip the magnet' },
					{ value: 'both', label: 'Flip both' }
				]
			},
			scene: flip('none').scene,
			live: (v) => {
				const k = String(v.flip);
				return flip(k === 'current' || k === 'magnet' || k === 'both' ? k : 'none');
			}
		},
		{
			short: 'The left-hand rule',
			chapter: 'technique',
			title: 'Fleming’s left-hand rule',
			body: [
				'Hold out your <b>left hand</b>. Point your first finger, second finger and thumb at right angles to each other, like the corner of a box.',
				'Point your <b>F</b>irst finger along the <b>F</b>ield (from N to S). Point your se<b>C</b>ond finger along the <b>C</b>urrent. Your thu<b>M</b>b now points along the <b>M</b>otion: the direction of the push.',
				'Check it on the wire: field to the right, current towards you, thumb up. That matches.'
			],
			callout: {
				kind: 'warn',
				text: 'Use your left hand. Your right hand gives exactly the opposite answer. (The right hand has its own rule, for generators, in the next lesson.)'
			},
			changes: ['− flip switch', '+ three finger arrows', '+ small copy of the wire'],
			metrics: { cur: '2 A, out', push: '10 mN', dir: 'up' },
			scene: { entities: leftHand() }
		},
		{
			short: 'Your turn',
			chapter: 'predict',
			title: 'A magnet turned on its side',
			body: [
				'Now the field points down the screen, and the current flows <b>into</b> the screen. Use your left hand. Which way is the wire pushed?'
			],
			revealBody: [
				'First finger down (the field), second finger away from you (the current): your thumb points <b>left</b>. The push is still at right angles to both the field and the current.'
			],
			changes: [
				'− finger arrows',
				'+ magnet turned on its side',
				'~ current into the screen',
				'~ (after you answer) push arrow, left'
			],
			metrics: { cur: '2 A, in', push: '10 mN', dir: '?' },
			predict: {
				question: 'The wire is pushed…',
				choices: [
					{
						text: 'down, towards S',
						hint: 'That is along the field lines. The push is always at right angles to the field.'
					},
					{ text: 'left', correct: true },
					{
						text: 'right',
						hint: 'Check the current: into the screen, so your second finger points away from you.'
					},
					{
						text: 'up, towards N',
						hint: 'That is along the field lines. The push is always at right angles to the field.'
					}
				]
			},
			scene: { entities: sideways(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sideways(true) },
							metrics: { cur: '2 A, in', push: '10 mN', dir: 'left' }
						}
					: {}
		},
		{
			short: 'Wire to motor',
			chapter: 'insight',
			title: 'Two pushes turn a coil',
			body: [
				'A motor uses a <b>coil</b>: a loop of wire. The current goes out of the screen along one side and back into the screen along the other.',
				'So the two sides are pushed opposite ways: the left side up, the right side down. Together the pushes <b>turn the coil</b>.',
				'After half a turn the sides would swap places, and the pushes would turn it back. A <b>split-ring commutator</b>, a ring cut in two that turns with the coil, reverses the current every half turn, so the coil keeps turning the same way.'
			],
			callout: {
				kind: 'tip',
				text: 'Real motors use many turns of wire, a stronger magnet and a bigger current to get a bigger turning effect. Each turn of the coil adds its own push.'
			},
			changes: [
				'− the turned magnet',
				'+ a coil seen end-on',
				'+ opposite pushes on its two sides',
				'+ turning arrow'
			],
			metrics: { cur: '2 A', push: '10 mN on each side', dir: 'the coil turns' },
			scene: { entities: coil(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A wire carrying a current across a magnetic field is <b>pushed</b>: the motor effect.</li><li>The push is at right angles to the field and to the current, never towards a pole.</li><li>It grows with the current, the strength of the magnet and the length of wire in the field.</li><li>Reverse the current or the magnet and the push reverses. Reverse both and it doesn’t.</li><li><b>Fleming’s left-hand rule:</b> First finger Field, seCond finger Current, thuMb Motion.</li><li>In a motor, the two sides of a coil are pushed opposite ways, so it turns; a commutator keeps it turning.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: run the motor backwards. Move a wire through a magnetic field and a current appears. That is a generator.'
			},
			changes: ['− labels on the coil', '+ the three rules'],
			metrics: { cur: '2 A', push: '10 mN', dir: '⟂ field and current' },
			scene: { entities: coil(false) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You reverse both the current and the magnet. The push on the wire…',
			choices: [
				{ text: 'reverses' },
				{ text: 'stays in the same direction', correct: true },
				{ text: 'disappears' },
				{ text: 'doubles' }
			],
			explain: 'Reversing one reverses the push; reversing both cancels out, so it stays the same.'
		},
		{
			kind: 'choice',
			question: 'Which change makes the push on the wire bigger?',
			choices: [
				{ text: 'a bigger current', correct: true },
				{ text: 'reversing the current' },
				{ text: 'a weaker magnet' },
				{ text: 'a shorter piece of wire in the field' }
			],
			explain:
				'The push grows with the current, the strength of the magnet and the length of wire in the field.'
		}
	]
};

export default lesson;
