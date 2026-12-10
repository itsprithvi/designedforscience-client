import type { Entity } from '@dfs/engine';
import {
	arc,
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/03-rotational-motion.md
 * No physics kit yet: the ceiling fan (seen from below) is a `circle` hub and
 * three blade polygons turned together about the centre with `turn` +
 * `origin` (anticlockwise on screen). Blade tips 0.60 m out are drawn at 150
 * scene units. Graphs share fixed ids (graph, wt, wEnd, area, work).
 *
 * Speeding up: 0 → 30 rad/s in 6 s, α = 5 rad/s², θ = ½αt² = 90 rad
 * (14.3 turns). Stopping: 30 → 0 rad/s in 15 s, α = −2 rad/s², θ = 225 rad.
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const W_MAX = 30; // rad/s
const T_UP = 6; // s
const ALPHA = W_MAX / T_UP; // 5 rad/s²
const T_STOP = 15; // s
const ALPHA_STOP = -W_MAX / T_STOP; // −2 rad/s²
const THETA_UP = 0.5 * ALPHA * T_UP * T_UP; // 90 rad
const THETA_STOP = (W_MAX * W_MAX) / (2 * -ALPHA_STOP); // 225 rad
const TIP = 0.6; // m
const T_SNAP = 2; // s, the moment shown in step 6
const omegaAt = (t: number) => ALPHA * t;
const thetaAt = (t: number) => 0.5 * ALPHA * t * t;
const turns = (th: number) => (th / (2 * Math.PI)).toFixed(1);
/** "−2", "2.5" with a true minus sign. */
const num = (v: number) => {
	const s = String(Math.abs(Math.round(v * 100) / 100));
	return v < 0 ? `−${s}` : s;
};
const rads = (v: number) => `${num(v)} rad/s`;
const rads2 = (v: number) => `${num(v)} rad/s²`;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

// ---- Fan layout ----
const CX = 190;
const CY = 225;
const R = 150; // scene units for the 0.60 m blade
const PX = R / TIP; // 250 scene units per metre

/** Blade outline pointing at `a` degrees (anticlockwise on screen). */
function bladeAt(a: number): number[] {
	const shape = [24, -9, R - 6, -17, R, -10, R, 10, R - 6, 17, 24, 9];
	const c = Math.cos(rad(a));
	const s = Math.sin(rad(a));
	const out: number[] = [];
	for (let i = 0; i < shape.length; i += 2) {
		const x = shape[i]!;
		const y = shape[i + 1]!;
		out.push(CX + x * c + y * s, CY - x * s + y * c);
	}
	return out;
}

/** The fan turned anticlockwise by `phi` degrees (blade b0 is the marked one). */
function fan(phi: number, spin = false): Entities {
	const turn = { turn: ((phi % 360) + 360) % 360, origin: [CX, CY] as [number, number] };
	const out: Entities = {
		b0: polygon(bladeAt(0), { tone: 'accent', fill: 0.55, ...turn }),
		b1: polygon(bladeAt(120), { tone: 'muted', fill: 0.4, ...turn }),
		b2: polygon(bladeAt(240), { tone: 'muted', fill: 0.4, ...turn }),
		hub: circle(CX, CY, 26, { tone: 'ink', filled: true }),
		below: text(CX, 410, 'seen from below', { size: 15, tone: 'muted' })
	};
	if (spin) out.spin = arc(CX, CY, 172, 30, 75, { arrow: true, tone: 'result', label: 'ω' });
	return out;
}

const phiAt = (t: number) => deg(thetaAt(t));

// ---- Graphs ----
const F_UP: Frame = { x: 470, y: 60, w: 270, h: 140, xmin: 0, xmax: 6, ymin: 0, ymax: 30 };
const F_STOP: Frame = { ...F_UP, xmax: 15 };
const graphAxes = (F: Frame, xstep: number): Entities => ({
	graph: axes(F, { xstep, ystep: 10, xlabel: 'time (s)', ylabel: 'ω (rad/s)' })
});

/** ω–t line for speeding up, drawn as far as time t. */
const upLine = (t: number): Entities => ({
	...graphAxes(F_UP, 1),
	wt: plot(F_UP, [0, 0, t, omegaAt(t)], { tone: 'accent', width: 3 }),
	wEnd: point(F_UP, t, omegaAt(t), { r: 6, tone: 'accent' })
});

const card = (title: string, lines: string[], highlight?: number): Entities => ({
	work: panel(450, 262, 320, lines, { title, size: 16, lineH: 28, highlight })
});

const metrics = (t: string, w: string, alpha: string, theta: string) => ({ t, w, alpha, theta });
const FULL = metrics(`${T_UP} s`, rads(W_MAX), rads2(ALPHA), '?');

// ---- Step 2 ----
function speeding(t: number) {
	return {
		scene: {
			entities: {
				...fan(phiAt(t)),
				...upLine(t),
				...card(`After ${t} s`, [
					`$\\omega$ = ${rads(omegaAt(t))}`,
					`gain: ${rads(ALPHA)} every second`
				])
			}
		},
		metrics: metrics(`${t} s`, rads(omegaAt(t)), '?', '?')
	};
}

// ---- Step 3: slope triangle ----
function slope(): Entities {
	const [x0, y0] = [sx(F_UP, 2), sy(F_UP, 10)];
	const [x1, y1] = [sx(F_UP, 6), sy(F_UP, 30)];
	return {
		run: segment(x0, y0, x1, y0, { width: 2, dashed: true, tone: 'result' }),
		rise: segment(x1, y0, x1, y1, { width: 2, dashed: true, tone: 'result' }),
		runL: text((x0 + x1) / 2, y0 + 14, '4 s', { size: 15, tone: 'result' }),
		riseL: text(x1 - 6, sy(F_UP, 16), '20 rad/s', { size: 15, tone: 'result', anchor: 'end' })
	};
}

// ---- Step 4: area under the graph ----
function guess(revealed: boolean): Entities {
	const out: Entities = { ...fan(phiAt(T_UP), true), ...upLine(T_UP) };
	if (revealed) {
		out.area = polygon([0, 0, T_UP, 0, T_UP, W_MAX], {
			frame: F_UP,
			tone: 'result',
			fill: 0.3,
			width: 1.5
		});
		out.areaL = text(sx(F_UP, 4), sy(F_UP, 7), `${THETA_UP} rad`, { size: 16, tone: 'result' });
		Object.assign(
			out,
			card(
				`In ${T_UP} s`,
				[
					`average: (0 + 30) ÷ 2 = ${rads(W_MAX / 2)}`,
					`angle: ${W_MAX / 2} × ${T_UP} = ${THETA_UP} rad`,
					`turns: ${THETA_UP} ÷ 2π = ${turns(THETA_UP)}`
				],
				2
			)
		);
	} else
		Object.assign(
			out,
			card(`In ${T_UP} s`, ['start: 0 rad/s', `end: ${rads(W_MAX)}`, 'angle turned: ? rad'])
		);
	return out;
}

// ---- Step 6: a point on the blade ----
function onBlade(r: number) {
	const w = omegaAt(T_SNAP);
	const v = w * r;
	const a = ALPHA * r;
	const x = CX + r * PX;
	const len = v * 20;
	return {
		scene: {
			entities: {
				...fan(0),
				path: circle(CX, CY, r * PX, { tone: 'result', dashed: true }),
				vArrow: segment(x, CY, x, CY - len, { width: 3.5, arrow: 'end', tone: 'result' }),
				vL: text(x, CY - len - 14, `${v.toFixed(1)} m/s`, { size: 15, tone: 'result' }),
				dot: counter(x, CY, { r: 7, tone: 'result' }),
				work: panel(
					450,
					80,
					320,
					[
						`Every point: $\\omega$ = ${rads(w)}`,
						`and $\\alpha$ = ${rads2(ALPHA)}`,
						`This point: r = ${r.toFixed(2)} m`,
						`speed $v = \\omega r$ = ${v.toFixed(1)} m/s`,
						`$a = \\alpha r$ = ${a.toFixed(1)} m/s²`
					],
					{ title: `At t = ${T_SNAP} s`, size: 16, lineH: 32, highlight: 3 }
				)
			}
		},
		metrics: metrics(`${T_SNAP} s`, rads(w), rads2(ALPHA), `${num(thetaAt(T_SNAP))} rad`)
	};
}

// ---- Step 7: switching off ----
function stopping(revealed: boolean): Entities {
	const out: Entities = {
		...fan(0),
		...graphAxes(F_STOP, 3),
		wt: plot(F_STOP, [0, W_MAX, T_STOP, 0], { tone: 'accent', width: 3 }),
		wEnd: point(F_STOP, T_STOP, 0, { r: 6, tone: 'accent' }),
		...card(
			'Switched off',
			[
				`$\\omega_0$ = ${rads(W_MAX)}, $\\omega$ = 0`,
				`stops after ${T_STOP} s`,
				`$\\alpha$ = (0 − 30) ÷ 15 = ${rads2(ALPHA_STOP)}`,
				revealed
					? `$\\theta$ = ${THETA_STOP} rad ≈ ${turns(THETA_STOP)} turns`
					: '$\\theta$ = ? rad'
			],
			3
		)
	};
	if (revealed) {
		out.area = polygon([0, 0, T_STOP, 0, 0, W_MAX], {
			frame: F_STOP,
			tone: 'result',
			fill: 0.3,
			width: 1.5
		});
		out.areaL = text(sx(F_STOP, 4), sy(F_STOP, 8), `${THETA_STOP} rad`, {
			size: 16,
			tone: 'result'
		});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'rotational-motion',
	title: 'Angular velocity and angular acceleration',
	summary:
		'Switch on a ceiling fan and it takes a few seconds to reach full speed. How many turns does it make on the way?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['circular-motion', 'equations-of-motion'],
	metrics: [
		{ key: 't', label: 'Time' },
		{ key: 'w', label: 'Angular velocity' },
		{ key: 'alpha', label: 'Angular acceleration' },
		{ key: 'theta', label: 'Angle turned' }
	],
	goals: [
		{
			text: 'Find the angular acceleration $\\alpha = \\Delta\\omega / \\Delta t$, in rad/s²',
			step: 3
		},
		{ text: 'Give angular velocity a direction: which way something turns', step: 3 },
		{ text: 'Use the equations of motion for turning, in radians', step: 5 },
		{ text: 'Link spin to a point’s motion: $v = \\omega r$ and $a = \\alpha r$', step: 6 }
	],
	steps: [
		{
			short: 'Fan switched on',
			chapter: 'problem',
			title: 'How many turns does the fan make while it speeds up?',
			body: [
				'Meena switches on the ceiling fan. It starts from rest and speeds up steadily, reaching full speed, 30 rad/s (radians per second), after 6 s. That is about 286 turns a minute.',
				'<b>How many turns does the fan make while it is speeding up?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Remember radians from circular motion: one full turn is $2\\pi$ rad, about 6.28 rad.'
			},
			changes: ['+ ceiling fan, seen from below', '+ the question'],
			metrics: metrics(`${T_UP} s`, rads(W_MAX), '?', '?'),
			scene: {
				entities: {
					...fan(0),
					q1: text(605, 170, 'From rest to 30 rad/s in 6 s', { size: 20 }),
					q2: text(605, 220, 'Turns on the way: ?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Speeding up',
			chapter: 'explore',
			title: 'Watch the angular velocity grow',
			body: [
				'Drag the slider to run time forward. Every second, the fan’s angular velocity grows by the same amount: <b>5 rad/s every second</b>.',
				'On a graph of angular velocity against time this makes a straight line, like the velocity of a car speeding up steadily.'
			],
			changes: ['− question', '+ ω–t graph', '+ time slider'],
			metrics: speeding(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 6, step: 1, value: 2 }]
			},
			scene: speeding(2).scene,
			live: (v) => speeding(Math.round(Number(v.t)))
		},
		{
			short: 'Angular acceleration',
			chapter: 'derive',
			title: 'Angular acceleration = change in ω ÷ time',
			body: [
				'How fast the angular velocity changes is the <b>angular acceleration</b>, $\\alpha$ (the Greek letter alpha): $\\alpha = \\Delta\\omega \\div \\Delta t$. For the fan, $\\alpha = (30 - 0) \\div 6 = 5$ rad/s². It is the slope of the graph.',
				'Angular <b>velocity</b> also has a direction: which way it turns. Call anticlockwise positive and clockwise negative. When a fan slows down, $\\alpha$ has the opposite sign to $\\omega$.'
			],
			callout: {
				kind: 'concept',
				text: 'Physicists draw $\\omega$ as an arrow along the axle. Curl the fingers of your right hand the way it turns: your thumb points along $\\omega$. This fan turns anticlockwise as you look up at it, so $\\omega$ points down, towards you.'
			},
			changes: [
				'− slider',
				'+ slope triangle',
				'+ turning arrow ω',
				'+ angular acceleration working'
			],
			metrics: FULL,
			scene: {
				entities: {
					...fan(phiAt(T_UP), true),
					...upLine(T_UP),
					...slope(),
					...card('Angular acceleration', [
						'$\\alpha = \\dfrac{\\Delta\\omega}{\\Delta t}$',
						'$= \\dfrac{20\\ \\text{rad/s}}{4\\ \\text{s}} = 5\\ \\text{rad/s}^2$',
						'the slope of the ω–t graph'
					])
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'How many turns in those 6 s?',
			body: ['The fan went from 0 to 30 rad/s in 6 s. Through what angle did it turn?'],
			revealBody: [
				'Its average angular velocity is $(0 + 30) \\div 2 = 15$ rad/s, so in 6 s it turns $15 \\times 6 = 90$ rad. That is the <b>area under the graph</b>, the shaded triangle.',
				'In turns: $90 \\div 2\\pi =$ <b>14.3 turns</b>.'
			],
			changes: [
				'− slope triangle',
				'+ angle turned: ?',
				'~ (after you answer) the area under the graph is shaded: 90 rad'
			],
			metrics: FULL,
			predict: {
				question: 'While speeding up for 6 s, the fan turns through…',
				choices: [
					{
						text: '180 rad (about 29 turns): 30 rad/s for 6 s',
						hint: 'It only reached 30 rad/s at the very end. For most of the 6 s it was turning slower.'
					},
					{ text: '90 rad (about 14 turns)', correct: true },
					{
						text: '30 rad (about 5 turns): its top angular velocity',
						hint: '30 rad/s says how fast it turns, not how far. The angle also depends on how long it turned.'
					}
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: guess(true) },
							metrics: { ...FULL, theta: `${THETA_UP} rad` }
						}
					: {}
		},
		{
			short: 'Same equations',
			chapter: 'derive',
			title: 'The equations of motion, for turning',
			body: [
				'Turning with a steady angular acceleration works like moving in a line with a steady acceleration. Swap the letters: distance $s$ → angle $\\theta$, velocities $u, v$ → $\\omega_0, \\omega$, and acceleration $a$ → $\\alpha$.',
				'Check with the fan: $\\theta = \\tfrac12 \\times 5 \\times 6^2 = 90$ rad, the same as the area. And $\\omega^2 = 2 \\times 5 \\times 90 = 900$, so $\\omega = 30$ rad/s ✓.'
			],
			callout: {
				kind: 'warn',
				text: 'Use radians in these equations, not degrees or turns. Convert at the end: turns = $\\theta \\div 2\\pi$.'
			},
			changes: ['− graph', '+ table: straight line and turning', '+ check with the fan'],
			metrics: { ...FULL, theta: `${THETA_UP} rad` },
			scene: {
				entities: {
					...fan(phiAt(T_UP), true),
					eqs: table(
						420,
						50,
						[
							['Straight line', 'Turning'],
							['$v = u + at$', '$\\omega = \\omega_0 + \\alpha t$'],
							['$s = ut + \\tfrac12 at^2$', '$\\theta = \\omega_0 t + \\tfrac12 \\alpha t^2$'],
							['$v^2 = u^2 + 2as$', '$\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$']
						],
						{ colW: [160, 190], rowH: 44, header: true, size: 16 }
					),
					work: panel(
						420,
						262,
						350,
						[
							'$\\theta = 0 + \\tfrac12 \\times 5 \\times 6^2 = 90$ rad ✓',
							'$\\omega^2 = 0 + 2 \\times 5 \\times 90 = 900$',
							'$\\omega = 30$ rad/s ✓'
						],
						{ title: 'Check with the fan', size: 16, lineH: 34 }
					)
				}
			}
		},
		{
			short: 'Hub or tip?',
			chapter: 'explore',
			title: 'Same spin, different speeds',
			body: [
				'Every point on the fan turns through the same angle, so they all share one $\\omega$ and one $\\alpha$. But a point farther out goes round a bigger circle.',
				'Its speed is $v = \\omega r$, and that speed grows by $a = \\alpha r$ each second: its <b>tangential acceleration</b>, along the way it is moving. At the 0.60 m tip: $v = 10 \\times 0.6 = 6$ m/s, growing by 3 m/s each second.'
			],
			callout: {
				kind: 'insight',
				text: '$a = \\alpha r$ comes straight from $v = \\omega r$: if $\\omega$ grows by 5 rad/s each second, $v$ grows by $5 \\times r$ m/s each second.'
			},
			changes: [
				'− table and check',
				'+ a point on the blade',
				'+ its speed arrow',
				'+ distance slider'
			],
			metrics: onBlade(0.4).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'r',
						label: 'Distance from the centre (m)',
						min: 0.2,
						max: 0.6,
						step: 0.1,
						value: 0.4
					}
				]
			},
			scene: onBlade(0.4).scene,
			live: (v) => onBlade(Math.round(Number(v.r) * 10) / 10)
		},
		{
			short: 'Switching off',
			chapter: 'technique',
			title: 'How far does the fan turn while stopping?',
			body: [
				'Meena switches the fan off. It slows steadily from 30 rad/s and stops after 15 s. Its angular acceleration is $(0 - 30) \\div 15 = -2$ rad/s²: negative, because it is slowing down.',
				'Use $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$ to find the angle it turns while stopping.'
			],
			revealBody: [
				'$0 = 30^2 + 2 \\times (-2) \\times \\theta$, so $4\\theta = 900$ and $\\theta =$ <b>225 rad</b>, about 35.8 turns. That is 2.5 times as many turns as it made speeding up.'
			],
			callout: {
				kind: 'tip',
				text: 'Check with the area: the triangle under the graph is $\\tfrac12 \\times 15 \\times 30 = 225$ rad.'
			},
			changes: ['− point and arrow', '+ ω–t graph for stopping', '+ the working, angle unknown'],
			metrics: metrics(`${T_STOP} s`, rads(0), rads2(ALPHA_STOP), '?'),
			interact: {
				kind: 'input',
				prompt: 'While stopping, the fan turns through … rad',
				answer: THETA_STOP,
				tolerance: 1,
				hints: [
					{
						values: [450],
						text: 'That’s 30 rad/s for the whole 15 s. The fan slows down all the time, so its average is only 15 rad/s.'
					},
					{
						values: [112.5],
						text: 'Check the 2 in $2\\alpha\\theta$: $2 \\times (-2) = -4$, so $4\\theta = 900$.'
					},
					{
						values: [35.8, 36],
						text: 'That’s the number of turns. The question asks for radians.'
					},
					{
						values: [-225],
						text: 'The fan keeps turning the same way while it slows, so the angle is positive.'
					}
				],
				otherHint:
					'Put $\\omega = 0$, $\\omega_0 = 30$ and $\\alpha = -2$ into $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$, then solve for $\\theta$.'
			},
			scene: { entities: stopping(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: stopping(true) },
							metrics: metrics(`${T_STOP} s`, rads(0), rads2(ALPHA_STOP), `${THETA_STOP} rad`)
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Angular velocity</b> $\\omega$ is the angle turned each second (rad/s), with a direction: which way it turns.</li><li><b>Angular acceleration</b> $\\alpha = \\Delta\\omega / \\Delta t$, in rad/s². When $\\alpha$ and $\\omega$ have opposite signs, it is slowing down.</li><li>With a steady $\\alpha$: $\\omega = \\omega_0 + \\alpha t$, $\\theta = \\omega_0 t + \\tfrac12\\alpha t^2$, $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$, all <b>in radians</b>.</li><li>Every point shares $\\omega$ and $\\alpha$; a point at radius $r$ has speed $v = \\omega r$ and tangential acceleration $a = \\alpha r$.</li><li>The fan: 90 rad (14.3 turns) speeding up, 225 rad (35.8 turns) stopping.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why is a heavy wheel hard to spin up? It depends on where its mass is: the moment of inertia.'
			},
			changes: ['− stopping graph', '+ recap card'],
			metrics: { ...FULL, theta: `${THETA_UP} rad` },
			scene: {
				entities: {
					...fan(0, true),
					work: panel(
						450,
						70,
						320,
						[
							'$\\alpha = \\Delta\\omega / \\Delta t$, in rad/s²',
							'$\\omega = \\omega_0 + \\alpha t$',
							'$\\theta = \\omega_0 t + \\tfrac12 \\alpha t^2$',
							'$\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$',
							'$v = \\omega r$, $a = \\alpha r$'
						],
						{ title: 'Rules', size: 17, lineH: 38 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A fan blade speeds up. Compare a point at its tip with a point halfway along. Which is true?',
			choices: [
				{ text: 'the tip has a bigger angular velocity' },
				{ text: 'both points move at the same speed' },
				{ text: 'both share one $\\omega$, but the tip moves twice as fast', correct: true },
				{ text: 'the halfway point has a bigger angular acceleration' }
			],
			explain:
				'Every point turns through the same angle, so $\\omega$ and $\\alpha$ are shared. Speed $v = \\omega r$ doubles with twice the radius.'
		},
		{
			kind: 'number',
			question:
				'A grinding wheel starts from rest and speeds up steadily at 4 rad/s². What is its angular velocity after 5 s?',
			answer: 20,
			unit: 'rad/s',
			explain: '$\\omega = \\omega_0 + \\alpha t = 0 + 4 \\times 5 = 20$ rad/s.'
		}
	]
};

export default lesson;
