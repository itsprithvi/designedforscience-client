import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/02-equilibrium-and-centre-of-mass.md
 * No physics kit yet: the see-saw plank is a `rect` turned about the top of
 * a triangle pivot (`turn` + `origin`); Arjun and Priya are person counters
 * kept upright at the turned seat points. Scale: 100 scene units per metre
 * from the pivot at (290, 272); weight arrows 0.15 units per newton. The
 * almirah is a `rect` turned about its right bottom edge, 150 units per metre.
 * Persistent ids: plank, pivot, ground, arjun, priya (+L labels, +W arrows),
 * dimA, dimP, cmDot, almirah, work (right-hand panel).
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const W_A = 200; // N, Arjun
const W_P = 400; // N, Priya
const D_A = 2; // m, Arjun from the pivot
const BAL = (W_A * D_A) / W_P; // 1 m: where Priya balances
const nm = (t: number) => `${Math.round(t)} N·m`;
const m2 = (d: number) => d.toFixed(2);
const rad = (d: number) => (d * Math.PI) / 180;

// ---- See-saw layout ----
const PIV_X = 290;
const PIV_Y = 272; // top of the pivot = underside of the plank
const PLANK_TOP = 260;
const PX = 100; // scene units per metre
const FS = 0.15; // scene units per newton
const GROUND = 370;
const TILT = 6; // degrees drawn for an unbalanced plank
const PANEL_X = 520;
const PANEL_W = 260;

/** Rotate a scene point clockwise (on screen) by `deg` about the pivot. */
function rot(x: number, y: number, deg: number): [number, number] {
	const a = rad(deg);
	const dx = x - PIV_X;
	const dy = y - PIV_Y;
	return [PIV_X + dx * Math.cos(a) - dy * Math.sin(a), PIV_Y + dx * Math.sin(a) + dy * Math.cos(a)];
}

/** Clockwise tilt for Priya at dP metres: towards the bigger torque. */
const tiltFor = (dP: number) => {
	const net = W_P * dP - W_A * D_A;
	return Math.abs(net) < 1e-9 ? 0 : Math.sign(net) * TILT;
};

function base(): Entities {
	return {
		ground: segment(50, GROUND, 740, GROUND, { width: 2, tone: 'muted' }),
		pivot: polygon([PIV_X, PIV_Y, PIV_X - 26, GROUND, PIV_X + 26, GROUND], {
			tone: 'teal',
			fill: 0.4
		})
	};
}

/** The plank, tilted clockwise by `tilt` degrees, with optional 0.5 m marks. */
function plank(tilt: number, ticks = false): Entities {
	const turn = { turn: -tilt, origin: [PIV_X, PIV_Y] as [number, number] };
	const out: Entities = {
		plank: rect(PIV_X - 2.2 * PX, PLANK_TOP, 4.4 * PX, PIV_Y - PLANK_TOP, {
			tone: 'accent',
			fill: 0.5,
			...turn
		})
	};
	if (ticks)
		[-1.5, -1, -0.5, 0.5, 1, 1.5].forEach((d, i) => {
			const x = PIV_X + d * PX;
			out[`tk${i}`] = segment(x, PLANK_TOP, x, PIV_Y, { width: 1.5, tone: 'ink', ...turn });
		});
	return out;
}

/** A child sitting d metres from the pivot (negative = left) on a tilted plank. */
function kid(id: 'arjun' | 'priya', d: number, tilt: number, name: string): Entities {
	const r = id === 'arjun' ? 26 : 30;
	const [sx, sy] = rot(PIV_X + d * PX, PLANK_TOP, tilt);
	return {
		[id]: counter(sx, sy - r, { style: 'person', r, tone: id === 'arjun' ? 'blue' : 'teal' }),
		[`${id}L`]: text(sx, sy - 1.92 * r - 14, name, { size: 15 })
	};
}

/** Priya standing on the ground, waiting. */
const priyaWaiting = (): Entities => ({
	priya: counter(600, GROUND - 30, { style: 'person', r: 30, tone: 'teal' }),
	priyaL: text(600, GROUND - 74, 'Priya · 400 N', { size: 15 })
});

/** Weight arrow pointing down from the underside of the plank at d metres. */
function weight(id: 'arjun' | 'priya', d: number, F: number, tilt: number): Entities {
	const [x, y] = rot(PIV_X + d * PX, PIV_Y, tilt);
	const len = F * FS;
	return {
		[`${id}W`]: segment(x, y, x, y + len, { width: 3.5, arrow: 'end', tone: 'accent' }),
		[`${id}WL`]: text(x + 8, y + len / 2 + 2, `${F} N`, {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		})
	};
}

/** Dimension lines from the pivot to Arjun and (optionally) to Priya. */
function dims(dP?: number): Entities {
	const xa = PIV_X - D_A * PX;
	const out: Entities = {
		dimA: segment(xa, 135, PIV_X, 135, { width: 2, arrow: 'both', tone: 'muted' }),
		dimAL: text((xa + PIV_X) / 2, 117, `${D_A} m`, { size: 16 })
	};
	if (dP !== undefined) {
		const xp = PIV_X + dP * PX;
		out.dimP = segment(PIV_X, 135, xp, 135, { width: 2, arrow: 'both', tone: 'muted' });
		out.dimPL = text((PIV_X + xp) / 2, 117, Number.isInteger(dP) ? `${dP} m` : `${m2(dP)} m`, {
			size: 16
		});
	}
	return out;
}

/** The see-saw with Priya at dP metres, its tilt, arrows and dimension lines. */
function seesaw(dP: number, o: { arrows?: boolean; dims?: boolean; full?: boolean } = {}) {
	const tilt = tiltFor(dP);
	const out: Entities = {
		...base(),
		...plank(tilt, true),
		...kid('arjun', -D_A, tilt, o.full ? 'Arjun · 200 N' : 'Arjun'),
		...kid('priya', dP, tilt, o.full ? 'Priya · 400 N' : 'Priya')
	};
	if (o.arrows)
		Object.assign(out, weight('arjun', -D_A, W_A, tilt), weight('priya', dP, W_P, tilt));
	if (o.dims !== false) Object.assign(out, dims(dP));
	return out;
}

/** The pivot's upward push on the plank. */
const support = (): Entities => ({
	up: segment(PIV_X, PLANK_TOP, PIV_X, PLANK_TOP - (W_A + W_P) * FS, {
		width: 3.5,
		arrow: 'end',
		tone: 'result'
	}),
	upL: text(PIV_X + 10, 200, `${W_A + W_P} N`, { size: 15, tone: 'result', anchor: 'start' })
});

const side = (title: string, lines: string[], highlight?: number): Entities => ({
	work: panel(PANEL_X, 40, PANEL_W, lines, { title, size: 15, lineH: 30, highlight })
});

// ---- Steps 1–2 ----
function start(): Entities {
	return {
		...base(),
		...plank(-TILT),
		...kid('arjun', -D_A, -TILT, 'Arjun · 200 N'),
		...dims(),
		...priyaWaiting()
	};
}

function guess(revealed: boolean): Entities {
	if (!revealed)
		return {
			...base(),
			...plank(-TILT, true),
			...kid('arjun', -D_A, -TILT, 'Arjun · 200 N'),
			...dims(),
			...priyaWaiting()
		};
	return {
		...seesaw(BAL, { full: true }),
		stat: text(650, 100, 'balanced', { size: 22, tone: 'result' })
	};
}

// ---- Step 3: slide Priya ----
function slide(dP: number) {
	const anti = W_A * D_A;
	const clock = W_P * dP;
	const status: [string, Tone] =
		Math.abs(clock - anti) < 1e-9
			? ['Balanced ✓', 'result']
			: clock > anti
				? ['Priya’s side goes down', 'error']
				: ['Arjun’s side goes down', 'error'];
	return {
		scene: {
			entities: {
				...seesaw(dP, { arrows: true }),
				...side('Turning effects', [
					'Anticlockwise (Arjun):',
					`${W_A} × ${D_A} = ${nm(anti)}`,
					'Clockwise (Priya):',
					`${W_P} × ${m2(dP)} = ${nm(clock)}`
				]),
				stat: text(PANEL_X + PANEL_W / 2, 225, status[0], { size: 18, tone: status[1] })
			}
		},
		metrics: { anti: nm(anti), clock: nm(clock), cm: '?', tilt: '?' }
	};
}

const BALANCED = { anti: nm(W_A * D_A), clock: nm(W_P * BAL) };

// ---- Step 5: objects on a finger ----
type Obj = 'ruler' | 'bat' | 'hammer';
const OBJ_NOTES: Record<Obj, string> = {
	ruler: 'A ruler balances at its middle.',
	bat: 'A bat balances nearer its heavy blade.',
	hammer: 'A hammer balances close to its heavy head.'
};
const OBJ_CM: Record<Obj, string> = {
	ruler: 'at the middle',
	bat: 'nearer the blade',
	hammer: 'close to the head'
};

function balanced(obj: Obj) {
	let parts: Entities;
	let cx: number;
	let cy: number;
	let bottom: number;
	if (obj === 'ruler') {
		cx = 400;
		cy = 213;
		bottom = 222;
		parts = {
			obj: rect(200, 205, 400, 17, { tone: 'accent', fill: 0.4 }),
			endL: text(212, 242, '0 cm', { size: 15, tone: 'muted' }),
			endR: text(578, 242, '100 cm', { size: 15, tone: 'muted' })
		};
	} else if (obj === 'bat') {
		cx = 469;
		cy = 213;
		bottom = 229;
		parts = {
			obj: rect(170, 207, 160, 12, { tone: 'muted', fill: 0.5 }),
			obj2: polygon([330, 200, 630, 194, 630, 232, 330, 226], { tone: 'accent', fill: 0.4 }),
			endL: text(250, 240, 'handle', { size: 15, tone: 'muted' }),
			endR: text(580, 254, 'blade', { size: 15, tone: 'muted' })
		};
	} else {
		cx = 536;
		cy = 213;
		bottom = 219;
		parts = {
			obj: rect(220, 207, 346, 12, { tone: 'muted', fill: 0.5 }),
			obj2: rect(566, 168, 36, 90, { tone: 'accent', fill: 0.5 }),
			endL: text(330, 240, 'handle', { size: 15, tone: 'muted' }),
			endR: text(612, 213, 'head', { size: 15, tone: 'muted', anchor: 'start' })
		};
	}
	return {
		scene: {
			entities: {
				...parts,
				finger: polygon([cx, bottom, cx - 22, 300, cx + 22, 300], { tone: 'teal', fill: 0.4 }),
				fingerL: text(cx, 322, 'your finger', { size: 15, tone: 'teal' }),
				cmLine: segment(cx, 162, cx, cy - 10, { width: 2, dashed: true, tone: 'result' }),
				cmDot: counter(cx, cy, { r: 6, tone: 'result' }),
				cmL: text(cx, 148, 'centre of mass', { size: 16, tone: 'result' }),
				note: text(400, 385, OBJ_NOTES[obj], { size: 19 })
			}
		},
		metrics: { cm: OBJ_CM[obj] }
	};
}

// ---- Step 6: their centre of mass ----
function together(): Entities {
	const xa = PIV_X - D_A * PX;
	const xp = PIV_X + BAL * PX;
	const out = seesaw(BAL, { arrows: true, dims: false });
	return {
		...out,
		dimAP: segment(xa, 395, xp, 395, { width: 2, arrow: 'both', tone: 'muted' }),
		dimAPL: text((xa + xp) / 2, 414, `${D_A + BAL} m`, { size: 16 }),
		cmLine: segment(PIV_X, 160, PIV_X, 228, { width: 2, dashed: true, tone: 'result' }),
		cmDot: counter(PIV_X, 236, { r: 6, tone: 'result' }),
		cmL: text(PIV_X, 146, 'centre of mass', { size: 16, tone: 'result' }),
		work: panel(
			PANEL_X,
			40,
			PANEL_W,
			[
				'$x = \\dfrac{W_A x_A + W_P x_P}{W_A + W_P}$',
				`$= \\dfrac{${W_A} \\times 0 + ${W_P} \\times ${D_A + BAL}}{${W_A} + ${W_P}}$`,
				`$= \\dfrac{${W_P * (D_A + BAL)}}{${W_A + W_P}} = ${(W_P * (D_A + BAL)) / (W_A + W_P)}\\ \\text{m}$`,
				'right over the pivot'
			],
			{ title: 'Measured from Arjun', size: 15, lineH: 34, highlight: 3 }
		)
	};
}

// ---- Step 7: the almirah ----
const AW = 0.6; // m wide
const AH = 1.6; // m tall
const CM_H = 0.8; // m, centre of mass height
const APX = 150; // scene units per metre
const EDGE_X = 300;
const FLOOR = 390;

/** Rotate about the almirah's right bottom edge, clockwise by deg. */
function arot(dx: number, dy: number, deg: number): [number, number] {
	const a = rad(deg);
	return [
		EDGE_X + dx * Math.cos(a) - dy * Math.sin(a),
		FLOOR + dx * Math.sin(a) + dy * Math.cos(a)
	];
}

function almirah(deg: number) {
	const [cx, cy] = arot((-AW / 2) * APX, -CM_H * APX, deg);
	const offset = -(AW / 2) * Math.cos(rad(deg)) + CM_H * Math.sin(rad(deg)); // m past the edge
	const falls = offset < 0;
	const wLen = 50;
	return {
		scene: {
			entities: {
				floor: segment(60, FLOOR, 480, FLOOR, { width: 2, tone: 'muted' }),
				almirah: rect(EDGE_X - AW * APX, FLOOR - AH * APX, AW * APX, AH * APX, {
					tone: 'blue',
					fill: 0.35,
					turn: -deg,
					origin: [EDGE_X, FLOOR]
				}),
				handle: segment(EDGE_X - 10, FLOOR - 140, EDGE_X - 10, FLOOR - 100, {
					width: 3,
					tone: 'ink',
					turn: -deg,
					origin: [EDGE_X, FLOOR]
				}),
				wArrow: segment(cx, cy, cx, cy + wLen, { width: 3, arrow: 'end', tone: 'accent' }),
				wL: text(cx - 10, cy + wLen / 2 + 4, 'W', { size: 16, tone: 'accent', anchor: 'end' }),
				drop: segment(cx, cy + wLen, cx, FLOOR, {
					width: 2,
					dashed: true,
					tone: falls ? 'result' : 'error'
				}),
				cmDot: counter(cx, cy, { r: 6, tone: 'result' }),
				edge: counter(EDGE_X, FLOOR, { r: 5, tone: 'ink' }),
				edgeL: text(EDGE_X + 10, FLOOR + 22, 'edge', { size: 15, tone: 'muted', anchor: 'start' }),
				work: panel(
					PANEL_X,
					60,
					PANEL_W,
					[
						`${AW} m wide, ${AH} m tall`,
						`Tilt: ${deg}°`,
						'Its weight line lands',
						falls ? 'inside the base' : 'outside the base',
						falls ? 'It falls back ✓' : 'It topples ✗'
					],
					{ title: 'Almirah', size: 15, lineH: 30, highlight: falls ? 4 : undefined }
				)
			}
		},
		metrics: { anti: '?', clock: '?', cm: `${CM_H} m up`, tilt: `${deg}°` }
	};
}

const lesson: LessonInput = {
	id: 'equilibrium-and-centre-of-mass',
	title: 'Balancing: equilibrium and the centre of mass',
	summary:
		'Priya weighs twice as much as her little brother. Where must she sit so the see-saw balances, and why does a tall almirah topple over?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['torque', 'balanced-forces'],
	metrics: [
		{ key: 'anti', label: 'Anticlockwise' },
		{ key: 'clock', label: 'Clockwise' },
		{ key: 'cm', label: 'Centre of mass' },
		{ key: 'tilt', label: 'Tilt' }
	],
	goals: [
		{ text: 'Balance a see-saw: anticlockwise torque = clockwise torque', step: 3 },
		{
			text: 'State the two conditions for equilibrium: no net force and no net torque',
			step: 4
		},
		{ text: 'Find the centre of mass of two bodies', step: 6 },
		{
			text: 'Tell when an object topples: its centre of mass passes over the edge of its base',
			step: 7
		}
	],
	steps: [
		{
			short: 'A see-saw',
			chapter: 'problem',
			title: 'Where must Priya sit to balance the see-saw?',
			body: [
				'Arjun weighs 200 N (newtons). He sits on the end of a see-saw, 2 m from the pivot, and his end goes down.',
				'His big sister Priya weighs 400 N, twice as much. <b>Where must she sit so the see-saw balances level?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Our model: the plank’s own weight is ignored for now, and each child’s weight acts at the spot where they sit.'
			},
			changes: [
				'+ see-saw',
				'+ Arjun on the left end, 2 m from the pivot',
				'+ Priya, waiting',
				'+ the question'
			],
			metrics: { anti: '?', clock: '?', cm: '?', tilt: '?' },
			scene: {
				entities: {
					...start(),
					q1: text(650, 80, 'Where must Priya sit', { size: 20 }),
					q2: text(650, 112, 'so it balances?', { size: 20 })
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Where should Priya sit?',
			body: [
				'Priya can sit anywhere on her side of the pivot. Where will the see-saw balance level?'
			],
			revealBody: [
				'Priya sits <b>1 m</b> from the pivot, half as far out as Arjun, and the see-saw balances level.',
				'Twice the weight at half the distance: $400\\ \\text{N} \\times 1\\ \\text{m} = 400$ N·m, the same as Arjun’s $200\\ \\text{N} \\times 2\\ \\text{m} = 400$ N·m.'
			],
			changes: [
				'+ marks every 0.5 m',
				'~ (after you answer) Priya sits 1 m from the pivot and the plank levels'
			],
			metrics: { anti: '?', clock: '?', cm: '?', tilt: '?' },
			predict: {
				question: 'Priya (400 N) should sit…',
				choices: [
					{
						text: 'at the other end, 2 m out, the same distance as Arjun',
						hint: 'Equal distances balance only equal weights. At 2 m, Priya’s end would go down.'
					},
					{ text: '1 m from the pivot, half as far out as Arjun', correct: true },
					{
						text: 'nowhere: the heavier side always goes down',
						hint: 'Weight isn’t the only thing that counts. Remember the spanner: distance from the pivot counts too.'
					}
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: guess(true) },
							metrics: { ...BALANCED, cm: '?', tilt: '?' }
						}
					: {}
		},
		{
			short: 'Slide Priya',
			chapter: 'explore',
			title: 'Turning effects on each side',
			body: [
				'Drag the slider to move Priya. Arjun’s weight turns the plank anticlockwise; Priya’s turns it clockwise.',
				'The see-saw balances only when the two turning effects are equal: <b>anticlockwise torque = clockwise torque</b>. This is the <b>principle of moments</b> you met with levers.'
			],
			changes: ['+ weight arrows', '+ distance slider', '+ turning effects on each side'],
			metrics: slide(1.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'd',
						label: 'Priya’s distance from the pivot (m)',
						min: 0.5,
						max: 2,
						step: 0.25,
						value: 1.5
					}
				]
			},
			scene: slide(1.5).scene,
			live: (v) => slide(Math.round(Number(v.d) * 4) / 4)
		},
		{
			short: 'Two conditions',
			chapter: 'derive',
			title: 'Balanced means no turning and no shove',
			body: [
				'The plank isn’t moving at all, so the forces on it must balance too. The pivot pushes up on the plank with $200 + 400 =$ <b>600 N</b>.',
				'An object is in <b>equilibrium</b> when two things are true: the forces on it add up to zero (no net force) <b>and</b> the torques on it add up to zero (no net torque).'
			],
			callout: {
				kind: 'warn',
				text: 'Balanced forces are not enough. Push a steering wheel up on one side and down on the other, equally hard: the forces cancel, yet the wheel turns.'
			},
			changes: [
				'− slider',
				'~ Priya at 1 m, level',
				'+ the pivot’s 600 N push',
				'+ both conditions'
			],
			metrics: { ...BALANCED, cm: '?', tilt: '?' },
			scene: {
				entities: {
					...seesaw(BAL, { arrows: true }),
					...support(),
					...side(
						'Equilibrium',
						[
							'Torques: 200 × 2 = 400 × 1',
							'net torque = 0 ✓',
							'Forces: 600 N up,',
							'200 N + 400 N down',
							'net force = 0 ✓'
						],
						4
					)
				}
			}
		},
		{
			short: 'Centre of mass',
			chapter: 'explore',
			title: 'The point where all the weight seems to act',
			body: [
				'Balance a ruler on one finger: it balances only at its middle. Gravity pulls on every bit of it, but the ruler acts as if all its weight were at one point, its <b>centre of mass</b> (also called its centre of gravity).',
				'Try the bat and the hammer. Their centre of mass is <b>nearer the heavy end</b>, so that is where they balance.'
			],
			callout: {
				kind: 'concept',
				text: 'Hold an object right under its centre of mass and its weight passes through your finger. Then the weight has no turning effect, so it balances.'
			},
			changes: [
				'− see-saw',
				'+ an object balanced on a finger',
				'+ its centre of mass',
				'+ toggle: ruler, bat, hammer'
			],
			metrics: balanced('ruler').metrics,
			interact: {
				kind: 'toggle',
				key: 'obj',
				label: 'Object',
				value: 'ruler',
				options: [
					{ value: 'ruler', label: 'Metre ruler' },
					{ value: 'bat', label: 'Cricket bat' },
					{ value: 'hammer', label: 'Hammer' }
				]
			},
			scene: balanced('ruler').scene,
			live: (v) => {
				const o = String(v.obj);
				return balanced(o === 'bat' || o === 'hammer' ? o : 'ruler');
			}
		},
		{
			short: 'Finding it',
			chapter: 'derive',
			title: 'Where is Arjun and Priya’s centre of mass?',
			body: [
				'The centre of mass of two weights is their balance point. Measure every distance from Arjun. Multiply each weight by its distance, add these up, and divide by the total weight.',
				'Priya is 3 m from Arjun, so $x = (200 \\times 0 + 400 \\times 3) \\div 600 = 2$ m: <b>right above the pivot</b>. Their 600 N acts through the pivot and has no turning effect. That’s why the see-saw balanced.'
			],
			callout: {
				kind: 'tip',
				text: 'Weight is mass × $g$, and $g$ cancels top and bottom. So you can use masses instead: $x = \\dfrac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$.'
			},
			changes: [
				'− object and finger',
				'+ see-saw, balanced',
				'+ their centre of mass, 2 m from Arjun'
			],
			metrics: { ...BALANCED, cm: '2 m from Arjun', tilt: '?' },
			scene: { entities: together() }
		},
		{
			short: 'Tipping over',
			chapter: 'explore',
			title: 'When does an almirah topple?',
			body: [
				'Someone tilts an almirah (a tall cupboard) onto one edge and lets go. Drag the slider to tilt it further.',
				'While the line straight down from the centre of mass lands <b>inside the base</b>, the weight turns the almirah back. Once that line passes the edge, the weight turns it the other way, and it topples. Here that happens beyond about 21°.'
			],
			callout: {
				kind: 'tip',
				text: 'Put heavy things on the bottom shelves. If the centre of mass drops from 0.8 m to 0.6 m high, the almirah can tilt up to about 27° before it topples.'
			},
			changes: [
				'− see-saw',
				'+ almirah on its edge',
				'+ line down from its centre of mass',
				'+ tilt slider'
			],
			metrics: almirah(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'tilt', label: 'Tilt (°)', min: 0, max: 30, step: 5, value: 10 }]
			},
			scene: almirah(10).scene,
			live: (v) => almirah(Math.round(Number(v.tilt) / 5) * 5)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A see-saw balances when <b>anticlockwise torque = clockwise torque</b> (the principle of moments).</li><li><b>Equilibrium</b> needs both: no net force and no net torque.</li><li>An object’s weight acts at its <b>centre of mass</b>: $x = \\dfrac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$.</li><li>It balances when supported right under its centre of mass, and <b>topples</b> once that point passes over the edge of its base.</li><li>Priya: 400 N × 1 m = Arjun’s 200 N × 2 m; the pivot pushes up 600 N.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how fast things spin, and how fast that spin changes: angular velocity and angular acceleration.'
			},
			changes: ['− almirah', '+ see-saw', '+ recap card'],
			metrics: { ...BALANCED, cm: '2 m from Arjun', tilt: '?' },
			scene: {
				entities: {
					...seesaw(BAL, { arrows: true }),
					...support(),
					...side('Rules', [
						'Turning effects cancel',
						'Forces cancel too',
						'Weight: centre of mass',
						'Past the edge, it topples'
					])
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A tilted almirah will topple over once…',
			choices: [
				{ text: 'it is tilted past 45°' },
				{
					text: 'the line straight down from its centre of mass passes outside its base',
					correct: true
				},
				{ text: 'its centre of mass is above its base' },
				{ text: 'its weight gets bigger than the floor’s push' }
			],
			explain:
				'While the weight acts through a point inside the base it turns the almirah back. Past the edge, the weight turns it over.'
		},
		{
			kind: 'number',
			question:
				'Kiran (300 N) sits 1.5 m from the pivot of a see-saw. How far from the pivot, on the other side, must Ravi (450 N) sit to balance it?',
			answer: 1,
			tolerance: 0.01,
			unit: 'm',
			explain: 'Moments balance: $300 \\times 1.5 = 450 \\times d$, so $d = 450 \\div 450 = 1$ m.'
		}
	]
};

export default lesson;
