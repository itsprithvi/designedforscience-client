import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	counter,
	panel,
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
 * Storyboard: curriculum/11-oscillations-and-waves/03-energy-in-shm.md
 * No physics kit yet. The rig is the one from simple-harmonic-motion (wall at
 * x 60, middle of the motion at x 300, 10 scene units per cm, ruler at y 280):
 * an open zigzag polygon and a rect block. The energy bars are outline +
 * filled rects as in conservation-of-energy (ids nameE/valE/barE/fillE, K the
 * same, total). Graphs share the ids fs (force-stretch), bowl (energy against
 * position, steps 6 and 8) and et (energy against time).
 *
 * Model: m = 0.5 kg, k = 50 N/m, A = 10 cm, ω = 10 rad/s, T = 0.628 s.
 * Total ½kA² = 0.25 J = ½ × 0.5 × 1.0². Half and half at A/√2 = 7.07 cm.
 * A = 20 cm → 1.0 J, top speed 2.0 m/s.
 */

type Entities = Record<string, Entity>;

const M = 0.5; // kg
const K = 50; // N/m
const W = Math.sqrt(K / M); // 10 rad/s
const A = 10; // cm
const T = (2 * Math.PI) / W; // 0.628 s
const TOTAL = 0.5 * K * (A / 100) ** 2; // 0.25 J
const HALF_X = A / Math.SQRT2; // 7.07 cm

const MID = 300;
const PX = 10;
const RULER_Y = 280;
const BLOCK_TOP = 348;
const SPRING_Y = 373;
const bx = (x: number) => MID + PX * x;

/** Elastic energy (J) at a displacement of x cm. */
const elastic = (x: number) => 0.5 * K * (x / 100) ** 2;
/** Speed (m/s) at x cm with amplitude A. */
const speedAt = (x: number) => Math.sqrt((2 * Math.max(0, TOTAL - elastic(x))) / M);

/** "0.25 J", "0.063 J", "0 J" */
const J = (v: number) => `${Number(v.toFixed(3))} J`;
/** "1.0 m/s", "0.8 m/s", "0 m/s" */
const ms = (v: number) => `${v.toFixed(Math.abs(v) < 1e-9 ? 0 : 2).replace(/(\.\d)0$/, '$1')} m/s`;
/** "+10 cm", "−5 cm", "0 cm" */
const cm = (x: number) => {
	const v = Number(x.toFixed(1));
	return v === 0 ? '0 cm' : `${v > 0 ? '+' : '−'}${Math.abs(v)} cm`;
};

const m4 = (x: string, el: string, kin: string, speed: string) => ({
	x,
	elastic: el,
	kinetic: kin,
	speed
});
/** Metrics for the block at x cm, all filled in. */
const metricsAt = (x: number) => m4(cm(x), J(elastic(x)), J(TOTAL - elastic(x)), ms(speedAt(x)));

// ── The spring and block ────────────────────────────────────────────────────
function zigzag(x1: number, x2: number, y: number): number[] {
	const lead = 10;
	const n = 12;
	const pts = [x1, y, x1 + lead, y];
	const step = (x2 - x1 - 2 * lead) / n;
	for (let i = 0; i < n; i++) pts.push(x1 + lead + step * (i + 0.5), y + (i % 2 ? 10 : -10));
	pts.push(x2 - lead, y, x2, y);
	return pts;
}

/** Wall, floor, spring, block at x cm (hidden when `show` is false), and the ruler. */
function rig(x: number, show = true): Entities {
	const X = bx(x);
	const alpha = show ? 1 : 0;
	return {
		wall: segment(60, 330, 60, 400, { width: 6 }),
		floor: segment(60, 400, 480, 400, { width: 3, tone: 'muted' }),
		spring: polygon(zigzag(63, X - 25, SPRING_Y), {
			open: true,
			width: 2.5,
			tone: 'muted',
			alpha
		}),
		block: rect(X - 25, BLOCK_TOP, 50, 50, { tone: 'accent', fill: 0.5, label: '0.5 kg', alpha }),
		ruler: segment(bx(-10), RULER_Y, bx(10), RULER_Y, { width: 2, tone: 'muted' }),
		...Object.fromEntries(
			[-10, -5, 0, 5, 10].map((v) => [
				`rt${v}`,
				segment(bx(v), RULER_Y - 6, bx(v), RULER_Y + 6, { width: 2, tone: 'muted' })
			])
		),
		rlM: text(bx(-10), 300, '−10 cm', { size: 14, tone: 'muted' }),
		rl0: text(bx(0), 300, '0', { size: 14, tone: 'muted' }),
		rlP: text(bx(10), 300, '+10 cm', { size: 14, tone: 'muted' })
	};
}

// ── Energy bars ─────────────────────────────────────────────────────────────
const BAR_X = 480;
const BAR_W = 290;
const ROWS: { key: 'E' | 'K'; name: string; tone: Tone }[] = [
	{ key: 'E', name: 'Elastic (spring)', tone: 'blue' },
	{ key: 'K', name: 'Kinetic (moving)', tone: 'accent' }
];

/** Two bars on a scale of 0.25 J; `vals` null shows them empty with "? J". */
function bars(vals: { E: number; K: number } | null): Entities {
	const out: Entities = {};
	ROWS.forEach(({ key, name, tone }, i) => {
		const y = 130 + i * 65;
		const v = vals ? vals[key] : 0;
		out[`name${key}`] = text(BAR_X, y, name, { size: 16, anchor: 'start' });
		out[`val${key}`] = text(BAR_X + BAR_W, y, vals ? J(v) : '? J', {
			size: 16,
			anchor: 'end',
			tone: vals ? tone : 'unknown'
		});
		out[`bar${key}`] = rect(BAR_X, y + 12, BAR_W, 24, { tone: 'muted', fill: 0, width: 1.5 });
		out[`fill${key}`] = rect(BAR_X, y + 12, Math.max(0.01, (BAR_W * v) / TOTAL), 24, {
			tone,
			fill: 0.6,
			width: 1.5,
			alpha: v > 1e-9 ? 1 : 0
		});
	});
	out.total = text(BAR_X + BAR_W / 2, 270, vals ? `Total: ${J(TOTAL)}` : 'Total: ? J', {
		size: 20,
		tone: vals ? 'ink' : 'unknown'
	});
	return out;
}
const barsAt = (x: number) => bars({ E: elastic(x), K: TOTAL - elastic(x) });

// ── Steps 2–3: force against stretch ────────────────────────────────────────
const FS: Frame = { x: 470, y: 80, w: 280, h: 220, xmin: 0, xmax: 12, ymin: 0, ymax: 6 };

function forceGraph(shaded: boolean, small: boolean): Entities {
	const out: Entities = {
		fs: axes(FS, { xstep: 2, ystep: 1, xlabel: 'stretch (cm)', ylabel: 'force (N)' }),
		fLine: plot(FS, [0, 0, 10, 5], { tone: 'blue', width: 3, dots: [10, 5] }),
		fEnd: text(sx(FS, 10), sy(FS, 5) - 18, '5 N at 10 cm', { size: 15, tone: 'blue' })
	};
	if (shaded) {
		out.tri = polygon([0, 0, 10, 0, 10, 5], { frame: FS, tone: 'result', fill: 0.3, width: 1 });
		out.triL = text(652, 270, 'area = 0.25 J', { size: 15, tone: 'result' });
	}
	if (small) {
		out.tri5 = polygon([0, 0, 5, 0, 5, 2.5], { frame: FS, tone: 'ink', dashed: true, width: 2 });
		out.tri5L = text(553, 285, '0.063 J', { size: 14 });
	}
	return out;
}

function pull(revealed: boolean): Entities {
	return {
		...rig(A),
		...forceGraph(revealed, false),
		q1: text(240, 110, 'You pull it out to 10 cm.', { size: 18 }),
		q2: text(240, 150, 'The spring’s pull grows from 0 to 5 N.', { size: 18, tone: 'muted' })
	};
}

// ── Step 5: half and half ───────────────────────────────────────────────────
function halfHalf(revealed: boolean): Entities {
	const out: Entities = {
		...rig(revealed ? HALF_X : A, revealed),
		...bars({ E: TOTAL / 2, K: TOTAL / 2 })
	};
	if (revealed) {
		out.at71 = text(bx(HALF_X), 328, '7.1 cm', { size: 15, tone: 'result' });
		out.ghost = counter(bx(5), RULER_Y, { r: 7, tone: 'blue', alpha: 0.5 });
		out.ghostL = text(330, 240, 'halfway: only $\\tfrac14$ in the spring', {
			size: 15,
			tone: 'blue'
		});
	} else {
		out.ask = text(bx(5), 245, '?', { size: 30, tone: 'unknown' });
	}
	return out;
}

// ── Steps 6 and 8: the energy bowl ──────────────────────────────────────────
const B6: Frame = { x: 60, y: 60, w: 340, h: 270, xmin: -10, xmax: 10, ymin: 0, ymax: 0.3 };
const B8: Frame = { x: 90, y: 60, w: 640, h: 270, xmin: -20, xmax: 20, ymin: 0, ymax: 1.1 };
const bowlAxes = (F: Frame, xstep: number, ystep: number) =>
	axes(F, { xstep, ystep, xlabel: 'position (cm)', ylabel: 'energy (J)' });

function bowl6(): Entities {
	const F = B6;
	const w = 0.6; // half the bar width, cm
	const e6 = elastic(6);
	return {
		bowl: bowlAxes(F, 5, 0.1),
		uCurve: plot(F, sample(F, elastic, 100), { tone: 'blue', width: 3 }),
		tot: plot(F, [-10, TOTAL, 10, TOTAL], { tone: 'ink', dashed: true }),
		totL: text(sx(F, -5.5), sy(F, TOTAL) - 14, 'total 0.25 J', { size: 15 }),
		barEl: polygon([6 - w, 0, 6 + w, 0, 6 + w, e6, 6 - w, e6], {
			frame: F,
			tone: 'blue',
			fill: 0.6,
			width: 1.5
		}),
		barKin: polygon([6 - w, e6, 6 + w, e6, 6 + w, TOTAL, 6 - w, TOTAL], {
			frame: F,
			tone: 'accent',
			fill: 0.6,
			width: 1.5
		}),
		barElL: text(130, 405, 'elastic 0.09 J', { size: 15, tone: 'blue' }),
		barKinL: text(300, 405, 'kinetic 0.16 J', { size: 15, tone: 'accent' }),
		work: panel(
			445,
			60,
			325,
			[
				'$\\tfrac12 mv^2 + \\tfrac12 kx^2 = \\tfrac12 kA^2$',
				'$v^2 = \\frac{k}{m}(A^2 - x^2)$',
				'$v = \\omega\\sqrt{A^2 - x^2}$',
				'6 cm: $10\\sqrt{0.10^2 - 0.06^2} = 0.80$ m/s'
			],
			{ title: 'Speed from energy', size: 16, lineH: 40, highlight: 2 }
		)
	};
}

function bowl8(revealed: boolean): Entities {
	const F = B8;
	const out: Entities = {
		bowl: bowlAxes(F, 5, 0.25),
		uCurve: plot(F, sample(F, elastic, 160), { tone: 'blue', width: 3 }),
		tot: plot(F, [-20, TOTAL, 20, TOTAL], { tone: 'ink', dashed: true }),
		totL: text(sx(F, 19.5), sy(F, TOTAL) - 14, '10 cm: 0.25 J', { size: 15, anchor: 'end' }),
		ask: text(415, 405, revealed ? 'Total: 1.0 J' : 'Now pull to 20 cm: total ? J', {
			size: 22,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		out.tot20 = plot(F, [-20, 1, 20, 1], { tone: 'result', dashed: true });
		out.tot20L = text(sx(F, -19), sy(F, 1) - 14, '20 cm: 1.0 J', {
			size: 15,
			anchor: 'start',
			tone: 'result'
		});
	}
	return out;
}

// ── Step 7: energy against time ─────────────────────────────────────────────
const ET: Frame = { x: 90, y: 60, w: 650, h: 240, xmin: 0, xmax: T, ymin: 0, ymax: 0.3 };

function overTime(): Entities {
	const F = ET;
	return {
		et: axes(F, { xstep: 0.1, ystep: 0.1, xlabel: 'time (s)', ylabel: 'energy (J)' }),
		eEl: plot(
			F,
			sample(F, (t) => TOTAL * Math.cos(W * t) ** 2, 160),
			{ tone: 'blue', width: 3 }
		),
		eKin: plot(
			F,
			sample(F, (t) => TOTAL * Math.sin(W * t) ** 2, 160),
			{
				tone: 'accent',
				width: 3
			}
		),
		eTot: plot(F, [0, TOTAL, T, TOTAL], { tone: 'ink', dashed: true }),
		lgEl: text(230, 370, 'elastic', { size: 16, tone: 'blue' }),
		lgKin: text(380, 370, 'kinetic', { size: 16, tone: 'accent' }),
		lgTot: text(560, 370, 'total 0.25 J (dashed)', { size: 16 }),
		cap: text(415, 410, 'one cycle: 0.63 s · each store repeats every 0.31 s', {
			size: 17,
			tone: 'muted'
		})
	};
}

const lesson: LessonInput = {
	id: 'energy-in-shm',
	title: 'Energy in an oscillator',
	summary:
		'A block on a spring stops dead at each end, yet keeps going for ever. Follow its energy between the spring and the motion, and find the speed anywhere without a stopwatch.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['simple-harmonic-motion', 'conservation-of-energy'],
	metrics: [
		{ key: 'x', label: 'Position' },
		{ key: 'elastic', label: 'Elastic' },
		{ key: 'kinetic', label: 'Kinetic' },
		{ key: 'speed', label: 'Speed' }
	],
	goals: [
		{
			text: 'Find the energy stored in a stretched spring as the area under its force-stretch graph',
			step: 2
		},
		{ text: 'Use $E = \\tfrac12 kx^2$ for the energy in a spring', step: 3 },
		{
			text: 'Follow the energy between the elastic and kinetic stores, with the total fixed',
			step: 4
		},
		{ text: 'Find the speed anywhere from energy: $v = \\omega\\sqrt{A^2 - x^2}$', step: 6 },
		{ text: 'See that the energy grows as the amplitude squared', step: 8 }
	],
	steps: [
		{
			short: 'Stopped at the ends',
			chapter: 'problem',
			title: 'Where is the energy when it stops?',
			body: [
				'The 0.5 kg block is pulled to +10 cm on its 50 N/m spring and let go. It stops for an instant at each end. In the middle it moves at 1.0 m/s, as you found in the first lesson of this module.',
				'So <b>where is its energy</b> when it stops, and how much does it have?'
			],
			callout: {
				kind: 'concept',
				text: 'Energy is held in stores. Here there are two: the <b>elastic</b> store of the stretched or squashed spring, and the <b>kinetic</b> store of the moving block.'
			},
			changes: [
				'+ block on a spring, pulled to +10 cm',
				'+ two empty energy bars',
				'+ the question'
			],
			metrics: m4(cm(A), '?', '?', ms(0)),
			scene: {
				entities: {
					...rig(A),
					...bars(null),
					q1: text(240, 90, 'Where is its energy when it stops?', { size: 20 }),
					stopL: text(bx(10), 222, 'stopped here', { size: 15, tone: 'muted' }),
					stopA: segment(bx(10), 234, bx(10), 262, { width: 2, arrow: 'end', tone: 'muted' }),
					fastL: text(bx(0), 255, '1.0 m/s here', { size: 15, tone: 'accent' })
				}
			}
		},
		{
			short: 'Pulling it out',
			chapter: 'predict',
			title: 'How much work does the pull take?',
			body: [
				'To store energy in the spring, you pull the block slowly from 0 to 10 cm. Work is force × distance. But the force isn’t fixed: by Hooke’s law it grows from 0 at the start to $50 \\times 0.10 = 5$ N at 10 cm. How much work do you do?'
			],
			revealBody: [
				'<b>0.25 J.</b> When the force changes, the work is the <b>area under the force-distance graph</b>, just as distance is the area under a velocity-time graph. Here the area is a triangle: $\\tfrac12 \\times 0.10\\ \\text{m} \\times 5\\ \\text{N} = 0.25$ J.',
				'You only pulled with 5 N at the very end. On average you pulled with half of that, 2.5 N, over 0.10 m.'
			],
			changes: [
				'− energy bars',
				'+ graph of force against stretch',
				'~ (after you answer) + the shaded area'
			],
			metrics: m4(cm(A), '?', J(0), ms(0)),
			predict: {
				question: 'Pulling it out to 10 cm takes…',
				choices: [
					{
						text: '0.5 J: 5 N × 0.10 m',
						hint: '5 N is the force only at the very end. At the start the spring hardly pulls at all.'
					},
					{ text: '0.25 J', correct: true },
					{
						text: '50 J: 5 N × 10 cm',
						hint: 'Work in joules needs newtons × metres. 10 cm is 0.10 m.'
					}
				]
			},
			scene: { entities: pull(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: pull(true) }, metrics: m4(cm(A), J(TOTAL), J(0), ms(0)) }
					: {}
		},
		{
			short: 'Energy in a spring',
			chapter: 'derive',
			title: '$E = \\tfrac12 kx^2$',
			body: [
				'For any stretch $x$, the triangle has base $x$ and height $kx$. Its area is $\\tfrac12 \\times x \\times kx$, so the energy stored in the spring is <b>$E = \\tfrac12 kx^2$</b>. It is the same for a squash.',
				'Because $x$ is squared, half the stretch stores only <b>a quarter</b> of the energy: 0.063 J at 5 cm against 0.25 J at 10 cm.'
			],
			callout: {
				kind: 'insight',
				text: 'Units check: $\\frac{\\text{N}}{\\text{m}} \\times \\text{m}^2 = \\text{N}\\,\\text{m} = \\text{J}$. Energy, as it must be.'
			},
			changes: ['− question texts', '+ “energy in a spring” working', '+ smaller triangle at 5 cm'],
			metrics: metricsAt(A),
			scene: {
				entities: {
					...rig(A),
					...forceGraph(true, true),
					work: panel(
						40,
						40,
						400,
						[
							'Force at stretch $x$: $F = kx$',
							'Work = area = $\\tfrac12 \\times x \\times kx$',
							'$E = \\tfrac12 kx^2$',
							'10 cm: $\\tfrac12 \\times 50 \\times 0.10^2 = 0.25$ J',
							'5 cm: $\\tfrac12 \\times 50 \\times 0.05^2 = 0.063$ J'
						],
						{ title: 'Energy in a spring', size: 16, lineH: 36, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'The trade',
			chapter: 'explore',
			title: 'From the spring to the motion and back',
			body: [
				'Move the block. Away from the middle, the spring holds energy, $\\tfrac12 kx^2$. The rest is in the block’s motion, $\\tfrac12 mv^2$. <b>The total stays 0.25 J</b> everywhere: energy is never made or destroyed.',
				'At the middle it is all kinetic: $\\tfrac12 \\times 0.5 \\times v^2 = 0.25$ gives $v = 1.0$ m/s. At 6 cm the spring holds 0.09 J, leaving 0.16 J to move at 0.80 m/s.'
			],
			callout: {
				kind: 'warn',
				text: 'At the ends the block has no kinetic energy, but its energy isn’t gone. All 0.25 J is in the stretched (or squashed) spring, ready to push it back.'
			},
			changes: ['− graph and working', '+ energy bars', '+ position slider'],
			metrics: metricsAt(A),
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: 'Position (cm)', min: -10, max: 10, step: 1, value: 10 }]
			},
			scene: { entities: { ...rig(A), ...barsAt(A) } },
			live: (v) => {
				const x = Number(v.x);
				return { scene: { entities: { ...rig(x), ...barsAt(x) } }, metrics: metricsAt(x) };
			}
		},
		{
			short: 'Half and half',
			chapter: 'predict',
			title: 'Where is the energy shared equally?',
			body: [
				'Somewhere between the middle and the end, the energy is shared equally: 0.125 J in the spring and 0.125 J in the motion. Where is the block then?'
			],
			revealBody: [
				'<b>At 7.1 cm, not 5 cm.</b> Halfway out the spring holds only a quarter of the energy, because $x$ is squared. For half, $\\tfrac12 kx^2 = 0.125$ J, so $x^2 = 0.005\\ \\text{m}^2$ and $x = 0.071$ m.'
			],
			changes: [
				'− block',
				'+ “?” marker',
				'~ bars: half and half',
				'~ (after you answer) + block at 7.1 cm and a faint one at 5 cm'
			],
			metrics: m4('?', J(TOTAL / 2), J(TOTAL / 2), ms(speedAt(HALF_X))),
			predict: {
				question: 'The energy is half in the spring, half in the motion, at…',
				choices: [
					{
						text: '5 cm, halfway out',
						hint: 'At 5 cm the spring holds $\\tfrac12 \\times 50 \\times 0.05^2 = 0.063$ J: a quarter of 0.25 J, not half.'
					},
					{ text: '7.1 cm', correct: true },
					{
						text: '2.5 cm, a quarter of the way out',
						hint: 'Closer to the middle the spring holds even less. You need to go further out.'
					}
				]
			},
			scene: { entities: halfHalf(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: halfHalf(true) },
							metrics: m4(cm(HALF_X), J(TOTAL / 2), J(TOTAL / 2), ms(speedAt(HALF_X)))
						}
					: {}
		},
		{
			short: 'The energy bowl',
			chapter: 'derive',
			title: 'Speed from energy',
			body: [
				'Draw the spring’s energy against position and you get a <b>bowl</b>. The block is like a marble rolling in it: it climbs the side until the bowl’s height reaches the total, 0.25 J, then rolls back.',
				'At any point, kinetic = total − elastic. Write that out and solve for $v$: $v = \\omega\\sqrt{A^2 - x^2}$, with $\\omega^2 = \\frac{k}{m}$. At 6 cm, $v = 10 \\times 0.08 = 0.80$ m/s. No stopwatch needed.'
			],
			callout: {
				kind: 'tip',
				text: 'At $x = 0$ this gives the top speed $v = \\omega A$, and at $x = \\pm A$ it gives 0, the two facts from the first lesson of this module.'
			},
			changes: ['− rig and bars', '+ energy bowl graph', '+ “speed from energy” working'],
			metrics: metricsAt(6),
			scene: { entities: bowl6() }
		},
		{
			short: 'Over time',
			chapter: 'insight',
			title: 'Each store fills and empties twice a cycle',
			body: [
				'Plot both stores against time over one cycle. The spring is full at both ends, $t = 0$ and $t = 0.31$ s, and the motion is fastest at the middle twice. So each store fills and empties <b>twice per cycle</b>, every 0.31 s.',
				'The two curves always add up to the flat line. A pendulum does the same, trading between its gravitational and kinetic stores, like the swing in the energy lessons.'
			],
			callout: {
				kind: 'concept',
				text: 'Position repeats every 0.63 s, but energy repeats every 0.31 s: energy doesn’t care which side the block is on.'
			},
			changes: ['− bowl and working', '+ energy against time over one cycle'],
			metrics: metricsAt(A),
			scene: { entities: overTime() }
		},
		{
			short: 'A bigger pull',
			chapter: 'predict',
			title: 'Twice the amplitude',
			body: [
				'Now pull the block out to 20 cm instead of 10 cm and let go. How much energy does it have?'
			],
			revealBody: [
				'<b>1.0 J, four times as much.</b> $\\tfrac12 \\times 50 \\times 0.20^2 = 1.0$ J. Check with the motion: the top speed is now $\\omega A = 2.0$ m/s, and $\\tfrac12 \\times 0.5 \\times 2.0^2 = 1.0$ J.'
			],
			callout: {
				kind: 'warn',
				text: 'An oscillator’s energy grows as the <b>square</b> of its amplitude. Twice the swing needs four times the energy, which is why big vibrations, like an earthquake’s, carry so much.'
			},
			changes: ['− time graph', '+ wider energy bowl', '~ (after you answer) + the 1.0 J line'],
			metrics: m4(cm(20), '?', J(0), ms(0)),
			predict: {
				question: 'Pulled to 20 cm, the total energy is…',
				choices: [
					{
						text: '0.25 J: the same spring, the same energy',
						hint: 'You pull much further, and with a bigger force at the end, so you do more work.'
					},
					{
						text: '0.5 J: twice as far, twice the energy',
						hint: 'The force at the end is twice as big too, so the triangle is twice as wide and twice as tall.'
					},
					{ text: '1.0 J', correct: true }
				]
			},
			scene: { entities: bowl8(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: bowl8(true) },
							metrics: m4(cm(20), J(elastic(20)), J(0), ms(0))
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The energy in a spring is the area under its force-stretch graph: <b>$E = \\tfrac12 kx^2$</b>.</li><li>In SHM, energy trades between the elastic and kinetic stores; the <b>total stays $\\tfrac12 kA^2$</b>.</li><li>At the ends it is all elastic; in the middle it is all kinetic, $\\tfrac12 mv_{max}^2$.</li><li>Speed anywhere: $v = \\omega\\sqrt{A^2 - x^2}$. Half and half at $x = A/\\sqrt2$, not $A/2$.</li><li>Twice the amplitude stores <b>four times</b> the energy.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: real oscillators lose energy. Damping, and how a small push at the right moment builds a huge swing.'
			},
			changes: ['− graph', '+ rig at +10 cm', '+ recap card'],
			metrics: metricsAt(A),
			scene: {
				entities: {
					...rig(A),
					rules: panel(
						470,
						50,
						300,
						[
							'$E = \\tfrac12 kx^2$',
							'Total $= \\tfrac12 kA^2$, fixed',
							'Ends: all elastic',
							'Middle: all kinetic',
							'$v = \\omega\\sqrt{A^2 - x^2}$',
							'$2A$ → $4E$'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'At the very end of its swing, where the block stops for an instant, its energy is…',
			choices: [
				{ text: 'all kinetic' },
				{ text: 'all stored in the spring', correct: true },
				{ text: 'half kinetic, half in the spring' },
				{ text: 'zero' }
			],
			explain:
				'At the end $v = 0$, so there is no kinetic energy: the whole total, $\\tfrac12 kA^2$, is stored in the spring.'
		},
		{
			kind: 'number',
			question:
				'A 2 kg block on a 200 N/m spring is pulled out 10 cm and let go on a smooth floor. What is its top speed?',
			answer: 1,
			tolerance: 0.01,
			unit: 'm/s',
			explain:
				'Stored energy $\\tfrac12 \\times 200 \\times 0.1^2 = 1$ J becomes all kinetic in the middle: $\\tfrac12 \\times 2 \\times v^2 = 1$, so $v = 1$ m/s.'
		}
	]
};

export default lesson;
