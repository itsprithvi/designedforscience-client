import type { Entity, Tone } from '@dfs/engine';
import {
	angle,
	arc,
	circle,
	counter,
	panel,
	rect,
	segment,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/01-magnetic-force-on-charges.md
 * No physics kit yet: the field into the screen is a faint box of "×" marks
 * (kept clear of the particle and its arrows), a field in the plane is a set
 * of faint arrows, the particle is a counter with "+" or "−", and a force
 * into the screen is a ⊗ drawn from a circle and two crossed segments.
 * Stable ids: p (the particle), vArr, fArr, path, box, boxL, crosses x<i>_<j>.
 *
 * F = qvB sin θ with q = 1.60 × 10⁻¹⁹ C: v = 2.0 × 10⁶ m/s, B = 0.50 T → 1.6 × 10⁻¹³ N;
 * v = 4.0 × 10⁶ m/s, B = 1.0 T → 6.4 × 10⁻¹³ N; step 7 (4.0 × 10⁶ m/s, 0.50 T, 30°) → 1.6 × 10⁻¹³ N.
 */

type Entities = Record<string, Entity>;

const Q = 1.6e-19;
/** Force in newtons for a speed in units of 10⁶ m/s, a field in tesla and an angle in degrees. */
const force = (v6: number, B: number, deg = 90) => Q * v6 * 1e6 * B * sinD(deg);
/** sin of an angle in degrees, rounded so that sin 180° is exactly 0. */
function sinD(deg: number) {
	return Math.round(Math.sin((deg * Math.PI) / 180) * 1e9) / 1e9;
}

/** "$1.6 \times 10^{-13}$ N" (two significant figures); "0 N" for no force. */
function sci(x: number, unit = 'N'): string {
	if (Math.abs(x) < 1e-30) return `0 ${unit}`;
	let exp = Math.floor(Math.log10(x));
	let mant = (x / 10 ** exp).toFixed(1);
	if (mant === '10.0') {
		exp += 1;
		mant = '1.0';
	}
	return `$${mant} \\times 10^{${exp}}$ ${unit}`;
}
const speed = (v6: number) => (v6 === 0 ? '0 m/s' : `$${v6.toFixed(1)} \\times 10^{6}$ m/s`);
const tesla = (B: number) => `${B.toFixed(2)} T`;

/** A frame whose units are scene units, for `vector`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

// ── pieces ──────────────────────────────────────────────────────────────────

/**
 * The field into the screen: a faint box with "×" marks every 60 units.
 * `clear(x, y)` returns true where a mark would sit on something important.
 */
function fieldIn(
	x0: number,
	y0: number,
	x1: number,
	y1: number,
	clear: (x: number, y: number) => boolean,
	o: { label?: string; alpha?: number } = {}
): Entities {
	const out: Entities = {
		box: rect(x0, y0, x1 - x0, y1 - y0, { tone: 'blue', fill: 0.06 })
	};
	if (o.label) out.boxL = text((x0 + x1) / 2, y0 - 16, o.label, { size: 16, tone: 'blue' });
	for (let i = 0; x0 + 30 + i * 60 < x1 - 10; i++)
		for (let j = 0; y0 + 30 + j * 60 < y1 - 10; j++) {
			const x = x0 + 30 + i * 60;
			const y = y0 + 30 + j * 60;
			if (!clear(x, y))
				out[`x${i}_${j}`] = text(x, y, '×', { size: 20, tone: 'muted', alpha: o.alpha ?? 1 });
		}
	return out;
}

/** True if (x, y) is within `m` of the segment from (ax, ay) to (bx, by). */
function nearSeg(x: number, y: number, ax: number, ay: number, bx: number, by: number, m: number) {
	const dx = bx - ax;
	const dy = by - ay;
	const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
	return Math.hypot(x - ax - t * dx, y - ay - t * dy) < m;
}
const near = (x: number, y: number, cx: number, cy: number, r: number) =>
	Math.hypot(x - cx, y - cy) < r;

/** A charged particle: a proton (accent, "+") or an electron (blue, "−"). */
const particle = (x: number, y: number, kind: 'proton' | 'electron' = 'proton', alpha = 1) =>
	counter(x, y, {
		r: 14,
		tone: kind === 'proton' ? 'accent' : 'blue',
		text: kind === 'proton' ? '+' : '−',
		alpha
	});

const arrow = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	tone: Tone,
	lab?: string,
	alpha = 1
) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width: 3, alpha, ...(lab ? { label: lab } : {}) });

/** ⊗: a force into the screen, radius r (0 hides it). */
function intoScreen(id: string, x: number, y: number, r: number, tone: Tone = 'error'): Entities {
	const k = r * 0.62;
	return {
		[`${id}C`]: circle(x, y, r, { tone }),
		[`${id}A`]: segment(x - k, y - k, x + k, y + k, { tone, width: 3, alpha: r > 0.5 ? 1 : 0 }),
		[`${id}B`]: segment(x - k, y + k, x + k, y - k, { tone, width: 3, alpha: r > 0.5 ? 1 : 0 })
	};
}

/** Faint field lines pointing right (field in the plane of the screen). */
function fieldAcross(ys: number[], label: string): Entities {
	const out: Entities = {};
	ys.forEach((y, i) => {
		out[`fl${i}`] = segment(40, y, 440, y, { arrow: 'end', tone: 'blue', width: 2, alpha: 0.45 });
	});
	out.flL = text(452, ys[0]!, label, { size: 16, tone: 'blue', anchor: 'start' });
	return out;
}

// ── steps 1–2: the beam enters the field ────────────────────────────────────
const P1 = { x: 390, y: 300 };
const PATH1 = { cx: 390, cy: 100, r: 200, from: -64, to: -28 };
const onArc = (x: number, y: number, a: typeof PATH1, m: number) => {
	const d = Math.hypot(x - a.cx, y - a.cy);
	const ang = (Math.atan2(-(y - a.cy), x - a.cx) * 180) / Math.PI;
	return Math.abs(d - a.r) < m && ang >= a.from - 8 && ang <= a.to + 8;
};

function beamScene(revealed: boolean): Entities {
	const clear = (x: number, y: number) =>
		near(x, y, P1.x, P1.y, 42) ||
		nearSeg(x, y, 330, 300, 500, 300, 24) ||
		near(x, y, 449, 282, 26) ||
		nearSeg(x, y, P1.x, 284, P1.x, 190, 26) ||
		near(x, y, 372, 237, 26) ||
		near(x, y, P1.x, 245, 40) ||
		(revealed && onArc(x, y, PATH1, 22));
	return {
		...fieldIn(330, 50, 760, 410, clear, { label: 'B = 0.50 T, into the screen' }),
		src: rect(30, 280, 90, 40, { tone: 'accent', fill: 0.3 }),
		srcL: text(75, 262, 'proton source', { size: 15 }),
		beam: segment(120, 300, 372, 300, { dashed: true, tone: 'muted', width: 2 }),
		p: particle(P1.x, P1.y),
		vArr: arrow(408, 300, 490, 300, 'blue', '$v$'),
		...(revealed
			? {
					fArr: arrow(P1.x, 284, P1.x, 190, 'error', '$F$'),
					path: arc(PATH1.cx, PATH1.cy, PATH1.r, PATH1.from, PATH1.to, {
						dashed: true,
						arrow: true,
						tone: 'accent'
					})
				}
			: { fQ: text(P1.x, 245, 'F = ?', { size: 20, tone: 'unknown' }) })
	};
}

// ── steps 3, 5, 6, 9: the field box on the left ─────────────────────────────
const P3 = { x: 200, y: 320 };
const V_UNIT = 37.5; // scene units per 10⁶ m/s
const F_UNIT = 30; // scene units per 10⁻¹³ N
const PATH9 = { cx: 200, cy: 120, r: 200, from: -64, to: -28 };

/** Crosses kept clear of the step-3 arrows at their longest. */
const clearLeft = (x: number, y: number) =>
	near(x, y, P3.x, P3.y, 40) ||
	nearSeg(x, y, P3.x, P3.y, 380, P3.y, 26) ||
	nearSeg(x, y, P3.x, P3.y, P3.x, 100, 26);

function pushScene(v6: number, B: number) {
	const F = force(v6, B);
	const vl = v6 * V_UNIT;
	const fl = (F / 1e-13) * F_UNIT;
	return {
		scene: {
			entities: {
				...fieldIn(40, 50, 420, 410, clearLeft, {
					label: `B = ${tesla(B)}, into the screen`,
					alpha: 0.15 + 0.85 * B
				}),
				p: particle(P3.x, P3.y),
				...(vl > 0 ? { vArr: arrow(218, P3.y, 218 + vl, P3.y, 'blue', '$v$') } : {}),
				...(fl > 0.5 ? { fArr: arrow(P3.x, 302, P3.x, 302 - fl, 'error', '$F$') } : {}),
				work: panel(
					460,
					120,
					300,
					[`$v =$ ${speed(v6)}`, `$B =$ ${tesla(B)}`, F > 0 ? `$F =$ ${sci(F)}` : 'no push'],
					{ title: 'Push on the proton', highlight: 2 }
				)
			}
		},
		metrics: { v: speed(v6), B: tesla(B), angle: '90°', F: sci(F) }
	};
}

/** The default step-3 picture (2.0 × 10⁶ m/s, 0.50 T). */
const leftPicture = (): Entities => {
	const e: Entities = { ...pushScene(2, 0.5).scene.entities };
	delete e.work;
	return e;
};

// ── step 4: turn the motion ─────────────────────────────────────────────────
const LINES = [70, 130, 190, 310, 370];
const P4 = { x: 240, y: 250 };

function angleScene(deg: number) {
	const a = (deg * Math.PI) / 180;
	const tip: [number, number] = [P4.x + 130 * Math.cos(a), P4.y - 130 * Math.sin(a)];
	const F = force(2, 0.5, deg);
	const s = sinD(deg);
	const legs = deg > 0 && deg < 180 && deg !== 90;
	return {
		scene: {
			entities: {
				...fieldAcross(LINES, '$B$'),
				p: particle(P4.x, P4.y),
				vArr: vector(S, [P4.x, P4.y], tip, {
					tone: 'blue',
					label: '$v$',
					components: legs,
					...(legs ? { componentLabels: ['along', 'across'] as [string, string] } : {})
				}),
				pushT: text(650, 60, 'Push on the proton', { size: 18 }),
				...intoScreen('fx', 650, 150, F > 1e-20 ? 40 * s : 0),
				pushL: text(650, 215, F > 1e-20 ? 'into the screen' : 'no push', {
					size: 16,
					tone: F > 1e-20 ? 'error' : 'muted'
				}),
				work: panel(
					520,
					250,
					260,
					[
						`$\\theta = ${deg}^\\circ$`,
						`$\\sin\\theta = ${Math.abs(s).toFixed(2)}$`,
						`$F =$ ${sci(F)}`
					],
					{ title: 'v = 2.0 × 10⁶ m/s, B = 0.50 T', highlight: 2 }
				)
			}
		},
		metrics: { v: speed(2), B: tesla(0.5), angle: `${deg}°`, F: sci(F) }
	};
}

// ── step 6: proton or electron ──────────────────────────────────────────────
const P6 = { x: 200, y: 240 };
const clear6 = (x: number, y: number) =>
	near(x, y, P6.x, P6.y, 40) ||
	nearSeg(x, y, P6.x, P6.y, 310, P6.y, 26) ||
	nearSeg(x, y, P6.x, 130, P6.x, 350, 26) ||
	nearSeg(x, y, 110, 390, 290, 390, 30);

function chargeScene(kind: 'proton' | 'electron'): Entities {
	const up = kind === 'proton';
	return {
		...fieldIn(40, 50, 420, 410, clear6, { label: 'B = 0.50 T, into the screen' }),
		p: particle(P6.x, P6.y, kind),
		vArr: arrow(218, P6.y, 300, P6.y, 'blue', '$v$'),
		fArr: up
			? arrow(P6.x, 222, P6.x, 142, 'error', '$F$')
			: arrow(P6.x, 258, P6.x, 338, 'error', '$F$'),
		cur: up
			? segment(120, 390, 280, 390, {
					arrow: 'end',
					dashed: true,
					tone: 'muted',
					width: 2.5,
					label: 'current'
				})
			: segment(280, 390, 120, 390, {
					arrow: 'end',
					dashed: true,
					tone: 'muted',
					width: 2.5,
					label: 'current'
				}),
		work: panel(
			450,
			70,
			320,
			[
				'First finger: Field (into screen)',
				'seCond finger: Current',
				'thuMb: force',
				up ? 'Proton: current → right' : 'Electron: current → left',
				up ? 'Force: up' : 'Force: down'
			],
			{ title: 'Left-hand rule', highlight: 4, size: 17 }
		)
	};
}

// ── step 7: a proton at 30° ─────────────────────────────────────────────────
const P7 = { x: 200, y: 280 };
const LINES7 = [70, 130, 190, 370];

function angledProblem(revealed: boolean) {
	const a = Math.PI / 6;
	const tip: [number, number] = [P7.x + 150 * Math.cos(a), P7.y - 150 * Math.sin(a)];
	const F = force(4, 0.5, 30);
	return {
		scene: {
			entities: {
				...fieldAcross(LINES7, '$B = 0.50$ T'),
				ref: segment(216, P7.y, 380, P7.y, { dashed: true, tone: 'blue', width: 2 }),
				refL: text(310, P7.y + 22, 'field direction', { size: 15, tone: 'blue' }),
				p: particle(P7.x, P7.y),
				vArr: vector(S, [P7.x, P7.y], tip, { tone: 'blue', label: '$4.0 \\times 10^{6}$ m/s' }),
				ang: angle(P7.x, P7.y, 0, 30, { r: 60, label: '30°' }),
				...(revealed ? intoScreen('fx', 150, 330, 16) : {}),
				...(revealed ? { fxL: text(150, 365, 'F', { size: 16, tone: 'error' }) } : {}),
				work: panel(
					505,
					110,
					275,
					revealed
						? [
								'$F = qvB\\sin\\theta$',
								'$F = (1.60 \\times 10^{-19})(4.0 \\times 10^{6})$',
								'$\\qquad \\times\\ (0.50)(0.50)$',
								`$F =$ ${sci(F)}`,
								'into the screen'
							]
						: ['$F = qvB\\sin\\theta$', '$F = ?$'],
					{ title: 'Find F', highlight: revealed ? 3 : 1, size: 17 }
				)
			}
		},
		metrics: { v: speed(4), B: tesla(0.5), angle: '30°', F: revealed ? sci(F) : '?' }
	};
}

// ── step 8: round in a circle ───────────────────────────────────────────────
const C8 = { x: 400, y: 235, r: 130 };

function circleScene(): Entities {
	const clear = (x: number, y: number) => {
		const d = Math.hypot(x - C8.x, y - C8.y);
		return d > 60 && d < 165;
	};
	// [px, py, v from x, y, v to x, y, F from x, y, F to x, y]
	const spots: [number, number, number, number, number, number, number, number, number, number][] =
		[
			[400, 365, 418, 365, 490, 365, 400, 347, 400, 290],
			[530, 235, 530, 217, 530, 150, 512, 235, 455, 235],
			[400, 105, 382, 105, 310, 105, 400, 123, 400, 180],
			[270, 235, 270, 253, 270, 320, 288, 235, 345, 235]
		];
	const out: Entities = {
		...fieldIn(170, 50, 630, 420, clear, { label: 'B = 0.50 T, into the screen' }),
		path: circle(C8.x, C8.y, C8.r, { tone: 'accent', dashed: true })
	};
	spots.forEach(([px, py, vx1, vy1, vx2, vy2, fx1, fy1, fx2, fy2], i) => {
		const main = i === 0;
		const al = main ? 1 : 0.35;
		out[main ? 'p' : `g${i}`] = particle(px, py, 'proton', al);
		out[main ? 'vArr' : `gv${i}`] = arrow(vx1, vy1, vx2, vy2, 'blue', main ? '$v$' : undefined, al);
		out[main ? 'fArr' : `gf${i}`] = arrow(
			fx1,
			fy1,
			fx2,
			fy2,
			'error',
			main ? '$F$' : undefined,
			al
		);
	});
	out.s1 = text(710, 170, 'speed stays', { size: 16 });
	out.s2 = text(710, 195, '$2.0 \\times 10^{6}$ m/s', { size: 16, tone: 'blue' });
	out.s3 = text(710, 260, 'F always points', { size: 16 });
	out.s4 = text(710, 285, 'to the centre', { size: 16, tone: 'error' });
	return out;
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const clear = (x: number, y: number) => clearLeft(x, y) || onArc(x, y, PATH9, 22);
	return {
		...fieldIn(40, 50, 420, 410, clear, { label: 'B = 0.50 T, into the screen' }),
		p: particle(P3.x, P3.y),
		vArr: arrow(218, P3.y, 293, P3.y, 'blue', '$v$'),
		fArr: arrow(P3.x, 302, P3.x, 254, 'error', '$F$'),
		path: arc(PATH9.cx, PATH9.cy, PATH9.r, PATH9.from, PATH9.to, {
			dashed: true,
			arrow: true,
			tone: 'accent'
		}),
		rules: panel(
			440,
			60,
			340,
			[
				'$F = qvB\\sin\\theta$',
				'No push at rest or along the field',
				'Direction: left-hand rule',
				'Negative charge: push flips',
				'Turns it, never speeds it up'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const M_DEFAULT = { v: speed(2), B: tesla(0.5), angle: '90°', F: sci(force(2, 0.5)) };

const lesson: LessonInput = {
	id: 'magnetic-force-on-charges',
	title: 'The force on a moving charge',
	summary:
		'A magnet never touches a proton, yet it bends its path. Find which way the push points, how strong it is, and why it never speeds the proton up.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['motor-effect', 'electric-field'],
	metrics: [
		{ key: 'v', label: 'Speed' },
		{ key: 'B', label: 'Field' },
		{ key: 'angle', label: 'Angle' },
		{ key: 'F', label: 'Force' }
	],
	goals: [
		{ text: 'Find the direction of the magnetic force on a moving charge', step: 6 },
		{ text: 'Calculate its size with $F = qvB\\sin\\theta$', step: 7 },
		{ text: "Explain why the force changes a charge's direction but never its speed", step: 8 }
	],
	steps: [
		{
			short: 'A beam meets a magnet',
			chapter: 'problem',
			title: 'Does a magnet push a moving proton?',
			body: [
				'A <b>proton</b> is a tiny particle with a positive charge of $1.60 \\times 10^{-19}$ C (coulombs). Here a beam of protons flies at $2.0 \\times 10^6$ m/s into a magnetic field.',
				'The field is 0.50 T (tesla, the unit of magnetic field), about as strong as a big lab magnet. It points straight into the screen. The magnet never touches the protons. <b>Does it push them at all?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Each × is the tail of an arrow flying away from you into the screen. A dot ⊙ would be an arrow tip coming out towards you.'
			},
			changes: ['+ proton beam', '+ magnetic field into the screen'],
			metrics: { ...M_DEFAULT, F: '?' },
			scene: { entities: beamScene(false) }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Which way is the push?',
			body: [
				'The proton moves to the right. The field points into the screen. Which way does the field push the proton?'
			],
			revealBody: [
				'The push is <b>up the screen</b>: at right angles to the proton’s motion, and at right angles to the field. So the beam curves upward.',
				'This sideways push is the <b>magnetic force</b> on a moving charge. Many people guess “forward” or “along the field”. Neither is right.'
			],
			changes: ['~ (after you answer) force arrow F, pointing up', '+ curved path'],
			metrics: { ...M_DEFAULT, F: '?' },
			predict: {
				question: 'The magnetic field pushes the proton…',
				choices: [
					{
						text: 'forward, along its motion, so it speeds up',
						hint: 'A push along the motion would speed the proton up. Its speed stays $2.0 \\times 10^6$ m/s, so the push must be sideways.'
					},
					{
						text: 'into the screen, along the field',
						hint: 'That is how an electric field pushes a charge. A magnetic field pushes at right angles to its own direction.'
					},
					{ text: 'up the screen, at right angles to both', correct: true },
					{
						text: 'not at all: magnets only pull on iron',
						hint: 'Magnets act on more than iron. They push on any charge moving across their field.'
					}
				]
			},
			scene: { entities: beamScene(false) },
			live: ({ revealed }) => ({ scene: { entities: beamScene(revealed === true) } })
		},
		{
			short: 'Faster, stronger',
			chapter: 'explore',
			title: 'What makes the push bigger?',
			body: [
				'Drag the sliders. Set the speed to 0: the push vanishes. Double the speed, or double the field, and the push doubles.',
				'So the force is proportional to the speed $v$ and to the field $B$. A bigger charge is pushed harder too: twice the charge, twice the force.'
			],
			callout: {
				kind: 'warn',
				text: 'A charge sitting still feels no magnetic force at all, however strong the magnet. An electric field is different: it pushes on charges even when they are still.'
			},
			changes: ['~ field box moves left', '+ speed and field sliders', '+ force readout'],
			metrics: pushScene(2, 0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'v', label: 'Speed (× 10⁶ m/s)', min: 0, max: 4, step: 0.5, value: 2 },
					{ key: 'B', label: 'Field (T)', min: 0, max: 1, step: 0.1, value: 0.5 }
				]
			},
			scene: pushScene(2, 0.5).scene,
			live: (v) => pushScene(Number(v.v), Number(v.B))
		},
		{
			short: 'Along or across',
			chapter: 'explore',
			title: 'Does the direction of motion matter?',
			body: [
				'Now the field points across the screen, to the right. Turn the proton’s direction of motion with the slider.',
				'Moving <b>along</b> the field lines (0° or 180°), there is no push at all. The push is biggest at 90°. Only the part of the motion <b>across</b> the field counts, and that part is $v\\sin\\theta$.',
				'Here the push points into the screen: at right angles to the field and to the motion again.'
			],
			callout: {
				kind: 'tip',
				text: '$\\sin\\theta$ is 0 at 0°, 0.5 at 30°, 1 at 90° and 0 again at 180°. It measures how much of the motion is across the field.'
			},
			changes: ['~ field now points to the right', '+ angle slider', '+ push into the screen (⊗)'],
			metrics: angleScene(90).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'theta',
						label: 'Angle θ (°)',
						min: 0,
						max: 180,
						value: 90,
						snaps: [0, 30, 45, 60, 90, 120, 135, 150, 180]
					}
				]
			},
			scene: angleScene(90).scene,
			live: (v) => angleScene(Number(v.theta))
		},
		{
			short: 'Put it together',
			chapter: 'derive',
			title: 'The rule: F = qvB sin θ',
			body: [
				'Each change multiplied the force: twice the charge, the speed or the field gives twice the push, and only the across part $v\\sin\\theta$ counts. Multiply them all: <b>$F = qvB\\sin\\theta$</b>.',
				'For our proton at 90°: $F = 1.60 \\times 10^{-19}\\ \\text{C} \\times 2.0 \\times 10^{6}\\ \\text{m/s} \\times 0.50\\ \\text{T} \\times 1 = 1.6 \\times 10^{-13}$ N.',
				'This rule defines the tesla: a 1 T field pushes with 1 N on a 1 C charge moving across it at 1 m/s. So C × m/s × T gives N.'
			],
			callout: {
				kind: 'concept',
				text: 'Our model ignores gravity. The proton’s weight is about $1.6 \\times 10^{-26}$ N, ten million million times smaller than this push.'
			},
			changes: ['− angle picture', '+ field into the screen again', '+ the rule, worked out'],
			metrics: M_DEFAULT,
			scene: {
				entities: {
					...leftPicture(),
					work: panel(
						445,
						100,
						335,
						[
							'$F$ grows with $q$, $v$, $B$ and $\\sin\\theta$',
							'$F = qvB\\sin\\theta$',
							'$F = (1.60 \\times 10^{-19})(2.0 \\times 10^{6})(0.50)(1)$',
							'$F = 1.6 \\times 10^{-13}$ N'
						],
						{ title: 'Building the rule', highlight: 3, size: 16 }
					)
				}
			}
		},
		{
			short: 'Proton or electron',
			chapter: 'technique',
			title: 'Finding the direction',
			body: [
				'You met Fleming’s left-hand rule for a wire carrying a current. A moving positive charge <b>is</b> a current, so the same rule works: point your second finger along the proton’s motion.',
				'Switch to an electron moving the same way. Its charge is negative, so its current points backwards, and the push flips to <b>down</b>. The size is the same, $1.6 \\times 10^{-13}$ N, because its charge has the same size.'
			],
			callout: {
				kind: 'warn',
				text: 'Many people use the electron’s motion as the current and get the direction backwards. For a negative charge, point your second finger against its motion.'
			},
			changes: [
				'~ field box back to step-5 position',
				'+ left-hand rule',
				'+ proton / electron switch'
			],
			metrics: M_DEFAULT,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Particle',
				value: 'proton',
				options: [
					{ value: 'proton', label: 'Proton (+)' },
					{ value: 'electron', label: 'Electron (−)' }
				]
			},
			scene: { entities: chargeScene('proton') },
			live: (v) => ({
				scene: { entities: chargeScene(String(v.kind) === 'electron' ? 'electron' : 'proton') }
			})
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'A proton crossing at an angle',
			body: [
				'A proton moves at $4.0 \\times 10^6$ m/s, at 30° to a 0.50 T field. How big is the push on it?'
			],
			revealBody: [
				'$F = qvB\\sin\\theta = 1.60 \\times 10^{-19} \\times 4.0 \\times 10^{6} \\times 0.50 \\times 0.50 = 1.6 \\times 10^{-13}$ N, into the screen.',
				'Twice the speed of before, but only half of the motion is across the field: the same push as before.'
			],
			changes: [
				'− left-hand rule',
				'+ a proton at 30° to the field',
				'~ (after you answer) the working fills in'
			],
			metrics: angledProblem(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'F = … × 10⁻¹³ N',
				answer: 1.6,
				tolerance: 0.05,
				hints: [
					{ values: [3.2], text: 'That is the push at 90°. At 30°, multiply by sin 30° = 0.5.' },
					{
						values: [2.77, 2.8],
						text: 'You used cos 30°. The force uses sin θ, the part of the motion across the field.'
					},
					{ values: [6.4], text: 'Check the field: it is 0.50 T, not 1 T.' }
				],
				otherHint: 'Multiply q × v × B × sin 30°: 1.60 × 10⁻¹⁹ × 4.0 × 10⁶ × 0.50 × 0.5.'
			},
			scene: angledProblem(false).scene,
			live: ({ revealed }) => angledProblem(revealed === true)
		},
		{
			short: 'Sideways forever',
			chapter: 'insight',
			title: 'Why the path becomes a circle',
			body: [
				'The push is always at right angles to the motion. So it can turn the proton, but it can never speed it up or slow it down.',
				'As the proton turns, the push turns with it, always pointing to the same centre. The path closes into a <b>circle</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A force at right angles to the motion does no work, so the proton’s kinetic energy never changes. The next lesson uses this circle to build a particle accelerator.'
			},
			changes: ['− angle problem', '+ circular path', '+ the proton at four points on it'],
			metrics: M_DEFAULT,
			scene: { entities: circleScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A magnetic field pushes on a charge only while it <b>moves</b> across the field.</li><li>Size: <b>$F = qvB\\sin\\theta$</b>. No push at rest, and none along the field lines.</li><li>Direction: Fleming’s left-hand rule, with the current along a positive charge’s motion. Negative charges are pushed the other way.</li><li>The push is at right angles to the motion, so it changes the direction, never the speed.</li><li>1 T pushes with 1 N on 1 C moving across it at 1 m/s.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a push that always points sideways bends charges into circles. That idea builds the cyclotron.'
			},
			changes: ['− circle', '+ recap card'],
			metrics: M_DEFAULT,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'An electron moves straight along the magnetic field lines. The magnetic force on it is…',
			choices: [
				{ text: '$qvB$, at right angles to the field' },
				{ text: 'zero', correct: true },
				{ text: '$qvB$, along the field' },
				{ text: 'zero only if it is moving slowly' }
			],
			explain:
				'Along the field $\\theta = 0$, so $\\sin\\theta = 0$ and $F = qvB\\sin\\theta = 0$ at any speed.'
		},
		{
			kind: 'number',
			question:
				'A proton ($q = 1.6 \\times 10^{-19}$ C) moves at $3.0 \\times 10^6$ m/s at right angles to a 0.20 T field. $F = \\ldots \\times 10^{-14}$ N',
			answer: 9.6,
			tolerance: 0.05,
			explain:
				'$F = qvB = 1.6 \\times 10^{-19} \\times 3.0 \\times 10^6 \\times 0.20 = 9.6 \\times 10^{-14}$ N.'
		},
		{
			kind: 'choice',
			question:
				'A charged particle moves through a steady magnetic field (and no other field). Its speed…',
			choices: [
				{ text: 'keeps increasing' },
				{ text: 'keeps decreasing' },
				{ text: 'stays the same', correct: true },
				{ text: 'drops to zero' }
			],
			explain:
				'The magnetic push is always at right angles to the motion, so it turns the particle but does no work on it.'
		}
	]
};

export default lesson;
