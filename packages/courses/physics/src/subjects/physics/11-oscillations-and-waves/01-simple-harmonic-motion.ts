import type { Entity } from '@dfs/engine';
import {
	arc,
	axes,
	circle,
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
 * Storyboard: curriculum/11-oscillations-and-waves/01-simple-harmonic-motion.md
 * No physics kit yet: the spring is an open zigzag polygon recomputed for each
 * block position, the block a rect polygon, forces arrow segments. Scene scale
 * 10 units per cm, middle of the motion at x = 300. The turntable circle is
 * centred straight above the middle, so the ball's shadow on the ruler and the
 * block share the same x. Persistent ids: wall, floor, spring, block, ruler*,
 * force, ball, radius, drop, shadow, turn, graph, c10, c20.
 *
 * Model: m = 0.5 kg, k = 50 N/m, so a = −100x, ω = 10 rad/s, T = 2π/10 = 0.628 s,
 * f = 1.59 Hz, top speed ωA = 1.0 m/s, biggest force 5.0 N.
 */

type Entities = Record<string, Entity>;

const M = 0.5; // kg
const K = 50; // N/m
const W = Math.sqrt(K / M); // 10 rad/s
const A = 10; // cm
const T = (2 * Math.PI) / W; // 0.628 s

const MID = 300; // scene x of x = 0
const PX = 10; // scene units per cm
const RULER_Y = 280;
const BLOCK_TOP = 348;
const SPRING_Y = 373;
const CX = MID;
const CY = 140; // circle centre
const N_PER = 15; // arrow scene units per newton

const bx = (x: number) => MID + PX * x;
/** Spring force in newtons for a displacement of x cm (right = +). */
const force = (x: number) => -K * (x / 100);
/** Speed (m/s) at position x cm while oscillating with amplitude A cm. */
const speedAt = (x: number, amp = A) => (W * Math.sqrt(Math.max(0, amp * amp - x * x))) / 100;

/** "+10 cm", "−5 cm", "0 cm" */
const cm = (x: number) => {
	const v = Number(x.toFixed(1));
	return v === 0 ? '0 cm' : `${v > 0 ? '+' : '−'}${Math.abs(v)} cm`;
};
/** "−5 N", "+2.5 N", "0 N" */
const newtons = (f: number) => {
	const v = Number(f.toFixed(2));
	return v === 0 ? '0 N' : `${v > 0 ? '+' : '−'}${Math.abs(v)} N`;
};
const ms = (v: number) => `${v.toFixed(Math.abs(v) < 1e-9 ? 0 : 2).replace(/(\.\d)0$/, '$1')} m/s`;
const secs = (t: number) => (t === 0 ? '0 s' : `${t.toFixed(2)} s`);

const metricsAt = (x: number, speed: string | number, t: string) => ({
	x: cm(x),
	force: newtons(force(x)),
	speed,
	time: t
});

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

/** Wall, floor, spring, block at x cm, and the ruler. */
function rig(x: number): Entities {
	const X = bx(x);
	return {
		wall: segment(60, 330, 60, 400, { width: 6 }),
		floor: segment(60, 400, 480, 400, { width: 3, tone: 'muted' }),
		spring: polygon(zigzag(63, X - 25, SPRING_Y), { open: true, width: 2.5, tone: 'muted' }),
		block: rect(X - 25, BLOCK_TOP, 50, 50, { tone: 'accent', fill: 0.5, label: '0.5 kg' }),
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

/** Force arrow on the block, 15 units per newton, at height 328. */
function forceArrow(x: number): Entities {
	const f = force(x);
	const X = bx(x);
	return {
		force: segment(X, 328, X + N_PER * f, 328, {
			width: 3,
			arrow: 'end',
			tone: 'error',
			alpha: Math.abs(f) < 0.01 ? 0 : 1
		})
	};
}

// ── Step 2: Hooke's law ─────────────────────────────────────────────────────
const paren = (v: string) => (v.startsWith('-') ? `(${v})` : v);
const num = (v: number, d = 2) => `${Number(v.toFixed(d))}`;

function hooke(x: number) {
	const xm = num(x / 100);
	const f = force(x);
	const a = f / M;
	return {
		scene: {
			entities: {
				...rig(x),
				...forceArrow(x),
				work: panel(
					490,
					80,
					280,
					[
						`$x = ${x > 0 ? '+' : ''}${x}\\ \\text{cm} = ${xm}\\ \\text{m}$`,
						`$F = -kx = -50 \\times ${paren(xm)} = ${num(f)}\\ \\text{N}$`,
						`$a = F/m = ${paren(num(f))} \\div 0.5 = ${num(a)}\\ \\text{m/s}^2$`
					],
					{ title: 'Hooke’s law', size: 15 }
				)
			}
		},
		metrics: metricsAt(x, '?', '0 s')
	};
}

// ── Step 3: fastest where? ──────────────────────────────────────────────────
function fastest(revealed: boolean) {
	const out: Entities = {
		...rig(A),
		q1: text(620, 140, 'Let go from +10 cm.', { size: 20 })
	};
	if (revealed) {
		for (let i = 0; i <= 6; i++)
			out[`st${i}`] = counter(bx(A * Math.cos((2 * Math.PI * i) / 12)), RULER_Y, {
				r: 7,
				tone: 'accent',
				opacity: 0.7
			});
		out.stL = text(MID, 245, `one dot every ${(T / 12).toFixed(3)} s`, {
			size: 16,
			tone: 'accent'
		});
		out.top = text(620, 200, `top speed ${ms(speedAt(0))} at $x = 0$`, {
			size: 18,
			tone: 'result'
		});
	}
	return out;
}

// ── Steps 4–5: the shadow of a circle ───────────────────────────────────────
const R = A * PX; // 100 scene units

function wheel(deg: number): Entities {
	const th = (deg * Math.PI) / 180;
	const x = A * Math.cos(th);
	const ballX = CX + R * Math.cos(th);
	const ballY = CY - R * Math.sin(th);
	return {
		lightT: text(110, 45, 'light from above', { size: 14, tone: 'muted' }),
		light1: segment(85, 62, 85, 92, { width: 2, arrow: 'end', tone: 'muted' }),
		light2: segment(135, 62, 135, 92, { width: 2, arrow: 'end', tone: 'muted' }),
		wheel: circle(CX, CY, R, { tone: 'muted' }),
		hub: counter(CX, CY, { r: 4, tone: 'ink' }),
		radius: segment(CX, CY, ballX, ballY, { width: 2, tone: 'muted' }),
		turn: arc(CX, CY, 28, 0, Math.max(deg, 0.01), {
			tone: 'muted',
			label: deg >= 30 ? 'θ' : undefined,
			alpha: deg > 0 ? 1 : 0
		}),
		drop: segment(ballX, ballY + 13, bx(x), RULER_Y - 8, {
			width: 1.5,
			dashed: true,
			tone: 'blue'
		}),
		ball: counter(ballX, ballY, { r: 12, tone: 'blue' }),
		shadow: counter(bx(x), RULER_Y, { r: 6, tone: 'ink' })
	};
}

function shadow(deg: number) {
	const th = (deg * Math.PI) / 180;
	const x = A * Math.cos(th);
	const t = th / W;
	return {
		scene: {
			entities: {
				...rig(x),
				...wheel(deg),
				r1: text(610, 130, `turned θ = ${deg}°`, { size: 20 }),
				r2: text(610, 175, `shadow at x = ${cm(x)}`, { size: 20, tone: 'blue' }),
				r3: text(610, 220, `block at x = ${cm(x)}`, { size: 20, tone: 'accent' })
			}
		},
		metrics: metricsAt(x, ms(speedAt(x)), secs(t))
	};
}

// Step 5: the ball held at 60°.
const B60X = CX + R * Math.cos(Math.PI / 3);
const B60Y = CY - R * Math.sin(Math.PI / 3);
const ACC_PX = 6; // scene units per m/s²

// ── Steps 6–7: the graph ────────────────────────────────────────────────────
const G6: Frame = { x: 490, y: 60, w: 270, h: 240, xmin: 0, xmax: 1.26, ymin: -20, ymax: 20 };
const G7: Frame = { ...G6, x: 90, w: 650, h: 270 };
const xOf = (amp: number) => (t: number) => amp * Math.cos(W * t);

const graphAxes = (F: Frame) =>
	axes(F, { xstep: 0.2, ystep: 10, xlabel: 'time (s)', ylabel: 'x (cm)' });

function bigPull(revealed: boolean) {
	return {
		entities: {
			graph: graphAxes(G7),
			c10: plot(G7, sample(G7, xOf(10), 160), { tone: 'blue' }),
			...(revealed ? { c20: plot(G7, sample(G7, xOf(20), 160), { tone: 'accent' }) } : {}),
			ask: text(
				415,
				395,
				revealed ? `both: $T = ${T.toFixed(2)}$ s` : 'Now let go from +20 cm: period ?',
				{
					size: 22,
					tone: revealed ? 'result' : 'unknown'
				}
			)
		}
	};
}

const lesson: LessonInput = {
	id: 'simple-harmonic-motion',
	title: 'Simple harmonic motion: the shadow of a circle',
	summary:
		'A block bouncing on a spring and the shadow of a ball going round a circle move in exactly the same way. Find out why, and what it means for every oscillation.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['circular-motion', 'hookes-law'],
	metrics: [
		{ key: 'x', label: 'Position' },
		{ key: 'force', label: 'Force' },
		{ key: 'speed', label: 'Speed' },
		{ key: 'time', label: 'Time' }
	],
	goals: [
		{
			text: 'Describe the restoring force: it grows with the displacement and points back to the middle',
			step: 2
		},
		{ text: 'Say where an oscillating block is fastest and where it stops', step: 3 },
		{
			text: 'See that the block moves exactly like the shadow of a ball going round a circle',
			step: 4
		},
		{ text: 'Show that both obey $a = -\\omega^2 x$, the rule of simple harmonic motion', step: 5 },
		{ text: 'Read amplitude, period and frequency from $x = A\\cos\\omega t$', step: 6 }
	],
	steps: [
		{
			short: 'A block on a spring',
			chapter: 'problem',
			title: 'How does a bouncing block move?',
			body: [
				'A 0.5 kg block sits on a smooth floor, joined to a wall by a spring. You pull it 10 cm to the right and let go. It slides back and forth, again and again.',
				'Where is the block at each moment? We want a rule for its position $x$ at any time $t$.'
			],
			callout: {
				kind: 'concept',
				text: 'We ignore friction, so it never stops. Real springs slow down slowly; a later lesson adds that back.'
			},
			changes: [
				'+ wall, floor and spring',
				'+ 0.5 kg block, pulled to +10 cm',
				'+ ruler',
				'+ the question'
			],
			metrics: metricsAt(A, '?', '0 s'),
			scene: {
				entities: {
					...rig(A),
					q1: text(620, 120, 'Pull it to +10 cm and let go.', { size: 20, tone: 'muted' }),
					q2: text(620, 165, 'Where is it at each moment?', { size: 22 }),
					qT: text(620, 250, '$x(t) = \\ ?$', { size: 44, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The spring pulls back',
			chapter: 'explore',
			title: 'The restoring force',
			body: [
				'The middle, $x = 0$, is where the spring is neither stretched nor squashed. The distance from there is the <b>displacement</b> $x$, positive to the right.',
				'Drag the block. The spring always pulls it <b>back towards the middle</b>, and twice as far gives twice the force. This is Hooke’s law, $F = -kx$, with $k = 50$ N/m. The minus sign means “back towards the middle”.'
			],
			callout: {
				kind: 'tip',
				text: 'Dividing by the mass: $a = -\\frac{k}{m}x = -100\\,x$. The acceleration is always proportional to the displacement, and opposite to it.'
			},
			changes: ['− the question', '+ force arrow', '+ Hooke’s law working', '+ position slider'],
			metrics: hooke(A).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: 'Position (cm)', min: -10, max: 10, step: 1, value: 10 }]
			},
			scene: hooke(A).scene,
			live: (v) => hooke(Number(v.x))
		},
		{
			short: 'Fastest where?',
			chapter: 'predict',
			title: 'Where does it move fastest?',
			body: [
				'The spring pulls hardest at the ends and not at all in the middle. So where is the block moving fastest?'
			],
			revealBody: [
				'<b>In the middle.</b> All the way from +10 cm to 0 the spring pulls it forward, so it keeps speeding up. Past the middle the spring pulls backwards, so it slows down and stops at −10 cm.',
				`The dots show where the block is at equal time steps. They are far apart in the middle (fast) and bunched at the ends (slow, then stopped). The top speed is ${ms(speedAt(0))}.`
			],
			changes: ['− panel', '~ (after you answer) + strobe dots at equal time steps'],
			metrics: metricsAt(A, '?', '0 s'),
			predict: {
				question: 'The block moves fastest…',
				choices: [
					{
						text: 'at the ends, where the spring pulls hardest',
						hint: 'At each end the block has to stop for an instant to turn round. A big force there means a big change in speed, not a big speed.'
					},
					{ text: 'in the middle, where the spring doesn’t pull at all', correct: true },
					{
						text: 'at the same speed all the way across',
						hint: 'It must stop at each end to turn round, so its speed can’t stay the same.'
					}
				]
			},
			scene: { entities: fastest(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: fastest(true) },
							metrics: metricsAt(0, ms(speedAt(0)), secs(T / 4))
						}
					: {}
		},
		{
			short: 'The shadow',
			chapter: 'explore',
			title: 'A ball going round a circle',
			body: [
				`A ball goes round a circle of radius 10 cm at a steady rate: <b>10 radians every second</b>, so one turn ($2\\pi$ rad) takes ${T.toFixed(2)} s. Light shines straight down, so the ball’s shadow falls on the ruler.`,
				'Turn the ball. The shadow slides back and forth between +10 cm and −10 cm, and the block on the spring is <b>exactly under it</b> every moment, if both start at +10 cm together.'
			],
			callout: {
				kind: 'concept',
				text: 'The shadow’s position is $x = A\\cos\\theta$, with $A = 10$ cm. At 60°, $x = 10 \\cos 60° = 5$ cm.'
			},
			changes: ['+ circle with a ball', '+ shadow on the ruler', '+ angle slider'],
			metrics: shadow(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'deg', label: 'Angle turned (°)', min: 0, max: 360, step: 15, value: 0 }]
			},
			scene: shadow(0).scene,
			live: (v) => shadow(Number(v.deg))
		},
		{
			short: 'Same rule',
			chapter: 'derive',
			title: 'Why the shadow obeys the spring’s rule',
			body: [
				'Anything going round a circle at steady speed is always accelerating <b>towards the centre</b>, by $\\omega^2 A$ (you met this with circular motion). Here that is $10^2 \\times 0.10 = 10\\ \\text{m/s}^2$.',
				'The shadow only feels the across part of that arrow. At 60°, $x = 5$ cm and the across part is $-5\\ \\text{m/s}^2$. In general it is $a_x = -\\omega^2 x$.',
				'That is the spring’s rule, $a = -100\\,x$, with $\\omega^2 = 100$. Same rule, same start, so <b>the same motion</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Units check: $\\omega^2$ has units $(\\text{rad/s})^2 = \\text{s}^{-2}$, and $k/m$ has units $\\frac{\\text{N/m}}{\\text{kg}} = \\frac{\\text{kg m/s}^2}{\\text{m kg}} = \\text{s}^{-2}$. They match.'
			},
			changes: [
				'+ acceleration arrow towards the centre',
				'+ its across part',
				'+ “same rule” working'
			],
			metrics: metricsAt(5, ms(speedAt(5)), secs(Math.PI / 3 / W)),
			scene: {
				entities: {
					...rig(5),
					...wheel(60),
					acc: segment(
						B60X,
						B60Y,
						B60X - 10 * ACC_PX * 0.5,
						B60Y + 10 * ACC_PX * Math.sin(Math.PI / 3),
						{
							width: 3,
							arrow: 'end',
							tone: 'error'
						}
					),
					accL: text(408, 100, '$10\\ \\text{m/s}^2$', {
						size: 15,
						anchor: 'start',
						tone: 'error'
					}),
					accX: segment(B60X - 14, B60Y, B60X - 14 - 5 * ACC_PX, B60Y, {
						width: 3,
						arrow: 'end',
						dashed: true,
						tone: 'error'
					}),
					accXL: text(B60X - 29, 30, '$-5\\ \\text{m/s}^2$', {
						size: 15,
						tone: 'error'
					}),
					work: panel(
						470,
						60,
						300,
						[
							'Circle: $a = \\omega^2 A = 10$ m/s²',
							'Across: $a_x = -\\omega^2 A\\cos\\theta = -\\omega^2 x$',
							'Spring: $a = -\\frac{k}{m}x = -100\\,x$',
							'Same when $\\omega^2 = \\frac{k}{m} = 100$'
						],
						{ title: 'Same rule', size: 14, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'The graph',
			chapter: 'insight',
			title: 'Simple harmonic motion',
			body: [
				'Any motion with $a = -\\omega^2 x$ is called <b>simple harmonic motion</b> (SHM). Its graph is a cosine curve: $x = A\\cos\\omega t$.',
				`The <b>amplitude</b> $A$ is the biggest displacement, 10 cm. The <b>period</b> $T$ is the time for one full cycle, one turn of the circle: $T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{10} = ${T.toFixed(2)}$ s. The <b>frequency</b> is cycles per second: $f = \\frac{1}{T} = ${(1 / T).toFixed(2)}$ Hz. $\\omega$ is called the angular frequency.`
			],
			callout: {
				kind: 'concept',
				text: 'Not every back-and-forth is SHM. A ball bouncing on the floor isn’t: gravity pulls it down with the same force wherever it is. SHM needs a force proportional to $x$, pointing back to the middle.'
			},
			changes: [
				'− arrows and working',
				'+ graph of $x$ against time',
				'+ amplitude and period labels'
			],
			metrics: metricsAt(A, ms(0), '0 s'),
			scene: {
				entities: {
					...rig(A),
					...wheel(0),
					graph: graphAxes(G6),
					c10: plot(G6, sample(G6, xOf(10), 120), { tone: 'blue' }),
					ampA: segment(sx(G6, T), sy(G6, 0), sx(G6, T), sy(G6, 10), {
						width: 2,
						arrow: 'both',
						tone: 'accent'
					}),
					ampL: text(sx(G6, T), sy(G6, 10) - 20, '$A = 10$ cm', { size: 15, tone: 'accent' }),
					perA: segment(sx(G6, 0), sy(G6, -14), sx(G6, T), sy(G6, -14), {
						width: 2,
						arrow: 'both',
						tone: 'accent'
					}),
					perL: text(sx(G6, T / 2), sy(G6, -14) + 18, `$T = ${T.toFixed(2)}$ s`, {
						size: 15,
						tone: 'accent'
					}),
					law: text(625, 345, '$x = A\\cos\\omega t$', { size: 24 })
				}
			}
		},
		{
			short: 'A bigger pull',
			chapter: 'predict',
			title: 'Pull it out twice as far',
			body: [
				'Now pull the block out to +20 cm and let go. What happens to the period, the time for one full cycle?'
			],
			revealBody: [
				`<b>The period stays ${T.toFixed(2)} s.</b> Twice as far to go, but the spring pulls twice as hard, so the block moves twice as fast. Its top speed is now ${ms(speedAt(0, 20))}.`,
				`On the circle: a circle twice as big, turning at the same 10 rad/s, still takes ${T.toFixed(2)} s per turn. The period depends only on $\\omega$, not on $A$.`
			],
			callout: {
				kind: 'warn',
				text: 'Many people expect a bigger swing to take longer. In SHM it doesn’t: the period doesn’t depend on the amplitude. That is why springs and small pendulum swings keep good time.'
			},
			changes: ['− circle and block', '~ graph widens', '~ (after you answer) + the 20 cm curve'],
			metrics: metricsAt(20, ms(0), '0 s'),
			predict: {
				question: 'With a 20 cm pull, one cycle takes…',
				choices: [
					{
						text: `${(2 * T).toFixed(2)} s: twice as far, twice as long`,
						hint: 'It does go twice as far, but the force is twice as big too, so it moves twice as fast.'
					},
					{
						text: `${(T / 2).toFixed(2)} s: a harder pull, so half the time`,
						hint: 'The bigger force makes it go faster, but it also has twice as far to travel.'
					},
					{ text: `${T.toFixed(2)} s: the same as before`, correct: true }
				]
			},
			scene: bigPull(false),
			live: ({ revealed }) => (revealed ? { scene: bigPull(true) } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A spring pulls back with $F = -kx$: proportional to the displacement, towards the middle.</li><li>That gives $a = -\\omega^2 x$, the rule of <b>simple harmonic motion</b>.</li><li>SHM is the <b>shadow of steady circular motion</b>: $x = A\\cos\\omega t$.</li><li>Fastest in the middle (top speed $\\omega A$), stopped at the ends, where the force is biggest.</li><li>Period $T = 2\\pi/\\omega$, frequency $f = 1/T$. The period <b>doesn’t depend on the amplitude</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what sets $\\omega$? Pendulums and springs, and why $\\omega^2 = k/m$.'
			},
			changes: ['− graph', '+ circle and block', '+ recap card'],
			metrics: metricsAt(A, ms(0), '0 s'),
			scene: {
				entities: {
					...rig(A),
					...wheel(0),
					rules: panel(
						470,
						60,
						300,
						[
							'$F = -kx$: back to the middle',
							'$a = -\\omega^2 x$: SHM',
							'$x = A\\cos\\omega t$: a circle’s shadow',
							'Fastest in the middle',
							'$T = 2\\pi/\\omega$, for any $A$'
						],
						{ title: 'Rules', size: 15 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A block on a spring does simple harmonic motion. Where is its acceleration biggest?',
			choices: [
				{ text: 'at the two ends of its swing', correct: true },
				{ text: 'in the middle, where it moves fastest' },
				{ text: 'the same everywhere' },
				{ text: 'nowhere: SHM has no acceleration' }
			],
			explain:
				'$a = -\\omega^2 x$, so the acceleration is biggest where the displacement is biggest: at the ends. In the middle it is zero.'
		},
		{
			kind: 'number',
			question:
				'A block does SHM with angular frequency $\\omega = 4\\pi$ rad/s. What is its frequency?',
			answer: 2,
			unit: 'Hz',
			explain:
				'$f = \\dfrac{\\omega}{2\\pi} = \\dfrac{4\\pi}{2\\pi} = 2$ Hz, so the period is 0.5 s.'
		}
	]
};

export default lesson;
