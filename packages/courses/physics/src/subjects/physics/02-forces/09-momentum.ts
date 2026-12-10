import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	rect,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/09-momentum.md
 * No physics kit yet: jumpers and the runner are person counters, the car and
 * cart are rects with circle wheels, velocity arrows are blue segments and
 * momentum / force arrows thick accent segments. The force–time graph is
 * `axes` plus a rect bar whose area is the impulse (ids graph, bar, areaL from
 * step 5 to the recap, so the bar reshapes as the slider moves).
 *
 * Numbers: jumper 50 kg at 4 m/s (a 0.82 m drop) → 200 kg·m/s;
 * 0.02 s → 10 000 N, 0.2 s → 1000 N, 0.5 s → 400 N. Runner 60 × 5 = car
 * 1500 × 0.2 = 300 kg·m/s → 300 N to stop in 1 s. Airbag 900 kg·m/s:
 * 90 000 N / 6000 N; crumple zone 15 000 kg·m/s: 300 000 N / 75 000 N;
 * catch 4 kg·m/s: 400 N / 40 N.
 */

type Entities = Record<string, Entity>;

/** "−12" with a true minus sign; up to 2 decimals. */
const num = (v: number) => {
	const r = Math.round(v * 100) / 100;
	return r < 0 ? `−${-r}` : String(r);
};
/** 10000 → "10 000" (thin space for 5+ digits, as in SI style). */
const big = (v: number) => {
	const s = String(Math.round(v));
	return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : s;
};

/** A force or momentum arrow, tail on the object. */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });
/** A velocity arrow (thinner, blue). */
const vel = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { width: 3, arrow: 'end', tone: 'blue' });

const person = (x: number, y: number, r = 40, tone: Tone = 'teal') =>
	counter(x, y, { r, style: 'person', tone });

// ── Step 1: two landings ────────────────────────────────────────────────────
const landings = (): Entities => ({
	ground: segment(60, 360, 740, 360, { width: 4, tone: 'muted' }),
	j0: person(220, 320),
	j1: person(580, 320),
	v0: vel(220, 150, 220, 230),
	v1: vel(580, 150, 580, 230),
	v0L: text(234, 190, '4 m/s', { size: 17, anchor: 'start', tone: 'blue' }),
	v1L: text(594, 190, '4 m/s', { size: 17, anchor: 'start', tone: 'blue' }),
	n0: text(220, 395, 'stiff legs', { size: 18 }),
	n1: text(580, 395, 'bent knees', { size: 18 }),
	q: text(400, 70, 'Which landing needs the bigger force?', { size: 24, tone: 'unknown' })
});

// ── Step 2: runner or car ───────────────────────────────────────────────────
function car(x: number, y: number): Entities {
	// body 160 × 45 centred at x, wheels resting on the ground at y
	return {
		carB: rect(x - 80, y - 60, 160, 45, { tone: 'given', fill: 0.8, width: 2 }),
		carC: rect(x - 40, y - 88, 80, 28, { tone: 'given', fill: 0.4, width: 2 }),
		carW1: circle(x - 50, y - 12, 12, { filled: true }),
		carW2: circle(x + 50, y - 12, 12, { filled: true })
	};
}

function runnerOrCar(revealed: boolean) {
	const e: Entities = {
		ground: segment(40, 330, 760, 330, { width: 4, tone: 'muted' }),
		run: person(200, 285, 44),
		runM: text(200, 218, '60 kg', { size: 18 }),
		runV: text(258, 285, '5 m/s →', { size: 17, anchor: 'start', tone: 'blue' }),
		...car(550, 330),
		carM: text(550, 218, '1500 kg', { size: 18 }),
		carV: text(642, 290, '0.2 m/s →', { size: 17, anchor: 'start', tone: 'blue' })
	};
	if (revealed) {
		e.runF = text(200, 370, 'stop it in 1 s: 300 N', { size: 17, tone: 'result' });
		e.carF = text(550, 370, 'stop it in 1 s: 300 N', { size: 17, tone: 'result' });
		e.runP = text(200, 404, '$60 \\times 5 = 300$', { size: 17, tone: 'muted' });
		e.carP = text(550, 404, '$1500 \\times 0.2 = 300$', { size: 17, tone: 'muted' });
	} else {
		e.runF = text(200, 370, 'stop it in 1 s: ? N', { size: 17, tone: 'unknown' });
		e.carF = text(550, 370, 'stop it in 1 s: ? N', { size: 17, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: { m: '?', v: '?', p: '?', F: revealed ? '300 N' : '?' }
	};
}

// ── Step 3: where mv comes from ─────────────────────────────────────────────
const runnerMomentum = (): Entities => ({
	ground: segment(440, 300, 760, 300, { width: 4, tone: 'muted' }),
	run: person(590, 250, 44),
	runV: vel(590, 180, 690, 180),
	runVL: text(640, 154, '$v$ = 5 m/s', { size: 17, tone: 'blue', w: 110 }),
	runP: force(590, 340, 740, 340),
	runPL: text(665, 375, '$p$ = 300 kg·m/s', { size: 17, tone: 'accent' }),
	why: panel(
		30,
		50,
		370,
		[
			'$F = ma$',
			'$a = \\dfrac{v - u}{t}$',
			'$F = \\dfrac{m(v - u)}{t}$',
			'$Ft = mv - mu$',
			'momentum: $p = mv$'
		],
		{ title: 'Where $mv$ comes from', size: 18, highlight: 4 }
	)
});

// ── Step 4: the cart with sliders ───────────────────────────────────────────
const CART_X = 400;
const TRACK_Y = 330;

function cart(m: number, v: number) {
	const w = 50 + 10 * m;
	const p = m * v;
	const e: Entities = {
		track: segment(60, TRACK_Y, 740, TRACK_Y, { width: 4, tone: 'muted' }),
		cartB: rect(CART_X - w / 2, TRACK_Y - 62, w, 40, { tone: 'given', fill: 0.8, width: 2 }),
		cartW1: circle(CART_X - w / 2 + 16, TRACK_Y - 11, 10, { filled: true }),
		cartW2: circle(CART_X + w / 2 - 16, TRACK_Y - 11, 10, { filled: true }),
		cartM: text(CART_X, TRACK_Y - 42, `${m} kg`, { size: 16 }),
		eq: text(
			400,
			70,
			`$p = m \\times v = ${m} \\times ${v < 0 ? `(${num(v)})` : num(v)} = ${num(p)}$ kg·m/s`,
			{ size: 24, w: 520 }
		)
	};
	if (v !== 0) {
		e.vA = vel(CART_X, 200, CART_X + 20 * v, 200);
		e.vL = text(CART_X + 10 * v, 172, `$v$ = ${num(v)} m/s`, { size: 17, tone: 'blue', w: 120 });
		e.pA = force(CART_X, 372, CART_X + 5 * p, 372);
		e.pL = text(CART_X + 2.5 * p, 404, `$p$ = ${num(p)} kg·m/s`, {
			size: 17,
			tone: 'accent',
			w: 160
		});
	} else e.vL = text(CART_X, 172, '$p = 0$: not moving', { size: 18, tone: 'muted', w: 200 });
	return {
		scene: { entities: e },
		metrics: { m: `${m} kg`, v: `${num(v)} m/s`, p: `${num(p)} kg·m/s`, F: '—' }
	};
}

// ── Steps 5, 6 and the recap: the force–time graph ──────────────────────────
const G: Frame = { x: 480, y: 90, w: 260, h: 250, xmin: 0, xmax: 0.5, ymin: 0, ymax: 10000 };
const IMPULSE = 200; // N s: 50 kg × 4 m/s

function graph(t: number): Entities {
	const F = IMPULSE / t;
	return {
		graph: axes(G, { xstep: 0.1, ystep: 2000, xlabel: 'time (s)', ylabel: 'force (N)' }),
		bar: rect(sx(G, 0), sy(G, F), sx(G, t) - sx(G, 0), sy(G, 0) - sy(G, F), {
			tone: 'error',
			fill: 0.45,
			width: 2
		}),
		areaL: text(650, 130, 'area = 200 N s', { size: 17, tone: 'error' })
	};
}

/** "10 000" or "≈ 6667" for the force after a stop of `t` seconds. */
const stopForce = (t: number) => {
	const F = IMPULSE / t;
	return Math.abs(F - Math.round(F)) < 1e-6 ? big(F) : `≈ ${big(F)}`;
};

/** "= 10\\,000" or "\\approx 6667", for KaTeX. */
const texForce = (t: number) =>
	stopForce(t).startsWith('≈')
		? `\\approx ${stopForce(t).slice(2).replace('\u2009', '\\,')}`
		: `= ${stopForce(t).replace('\u2009', '\\,')}`;

function landing(t: number) {
	const F = IMPULSE / t;
	const len = F * 0.02; // 0.02 units per newton
	const ts = num(t);
	return {
		scene: {
			entities: {
				ground: segment(40, 350, 400, 350, { width: 4, tone: 'muted' }),
				j0: person(170, 310),
				fUp: force(170, 310, 170, 310 - len),
				fUpL: text(222, Math.min(290, 310 - len + 10), `${stopForce(t)} N`, {
					size: 17,
					anchor: 'start',
					tone: 'accent'
				}),
				cap: text(170, 392, `stops in ${ts} s`, { size: 18, tone: 'muted' }),
				eq: text(210, 50, `$F = 200 \\div ${ts} ${texForce(t)}$ N`, { size: 20, w: 340 }),
				...graph(t)
			}
		},
		metrics: { m: '50 kg', v: '4 m/s', p: '200 kg·m/s', F: `${stopForce(t)} N` }
	};
}

// ── Step 7: hard and soft stops ─────────────────────────────────────────────
const stop = (t: number, F: number) => `${t} s → ${big(F)} N`;

const lesson: LessonInput = {
	id: 'momentum',
	title: 'Momentum and impulse',
	summary:
		'Why does landing with bent knees hurt less than landing stiff? Meet momentum, and the trick behind airbags and crumple zones.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['newtons-second-law'],
	metrics: [
		{ key: 'm', label: 'Mass' },
		{ key: 'v', label: 'Velocity' },
		{ key: 'p', label: 'Momentum' },
		{ key: 'F', label: 'Force' }
	],
	goals: [
		{ text: 'Work out momentum as mass × velocity, in kg·m/s', step: 3 },
		{ text: 'Say why momentum has a direction', step: 4 },
		{ text: 'Use impulse: force × time = change in momentum', step: 5 },
		{
			text: 'Explain why a longer stop means a smaller force: knees, airbags, crumple zones',
			step: 7
		}
	],
	steps: [
		{
			short: 'Stiff or bent knees',
			chapter: 'problem',
			title: 'Same speed, same stop. Why does one hurt?',
			body: [
				'You jump off a wall about 80 cm high and hit the ground at about 4 m/s. Land with <b>stiff legs</b> and you feel a hard jolt. Land with <b>bent knees</b> and it feels fine.',
				'Either way, you start at 4 m/s and end standing still. So why does one landing hurt so much more than the other?'
			],
			changes: ['+ two jumpers landing at 4 m/s', '+ the question'],
			metrics: { m: '50 kg', v: '4 m/s', p: '?', F: '?' },
			scene: { entities: landings() }
		},
		{
			short: 'Runner or car',
			chapter: 'predict',
			title: 'Which is harder to stop?',
			body: [
				'A 60 kg runner moves at 5 m/s. A 1500 kg car creeps along at 0.2 m/s. You want to stop each of them in 1 second.',
				'Which one needs the bigger force?'
			],
			revealBody: [
				'<b>They need the same force: 300 N each.</b> The runner slows by 5 m/s in 1 s, so $a = 5$ m/s² and $F = 60 \\times 5 = 300$ N. The car slows by 0.2 m/s in 1 s, so $F = 1500 \\times 0.2 = 300$ N.',
				'The car is 25 times heavier, but the runner is 25 times faster. What matters is <b>mass × velocity</b>, and that is 300 for both.'
			],
			changes: [
				'− jumpers',
				'+ a runner and a car',
				'~ (after you answer) the force to stop each one'
			],
			metrics: runnerOrCar(false).metrics,
			predict: {
				question: 'To stop each one in 1 s, which needs the bigger force?',
				choices: [
					{
						text: 'the runner, because it is faster',
						hint: 'Speed matters, but so does mass. Work out each force with $F = ma$: the runner’s $a$ is 5 m/s², the car’s is 0.2 m/s².'
					},
					{
						text: 'the car, because it is heavier',
						hint: 'Mass matters, but so does speed. The car only has to lose 0.2 m/s. Work out each force with $F = ma$.'
					},
					{ text: 'both need the same force', correct: true },
					{
						text: 'the car needs no force: it is hardly moving',
						hint: 'Even a slow car keeps rolling until something pushes it. Losing 0.2 m/s in 1 s still takes $1500 \\times 0.2$ newtons.'
					}
				]
			},
			scene: runnerOrCar(false).scene,
			live: ({ revealed }) => runnerOrCar(revealed === true)
		},
		{
			short: 'Momentum',
			chapter: 'derive',
			title: 'Mass × velocity gets a name: momentum',
			body: [
				'Why did both need 300 N? Start from $F = ma$. Acceleration is the change in velocity per second, $a = \\tfrac{v - u}{t}$, with $u$ the start velocity. Put that in and multiply both sides by $t$: $Ft = mv - mu$.',
				'Mass × velocity turns up on its own. It is called <b>momentum</b>, written $p$: $p = mv$. Its unit is kg × m/s, written <b>kg·m/s</b>. The runner has $60 \\times 5 = 300$ kg·m/s, and so does the car.'
			],
			callout: {
				kind: 'concept',
				text: 'Momentum is not a force. A moving object has momentum; a force is needed only to change it, as the next steps show.'
			},
			changes: ['− car', '+ runner with velocity and momentum arrows', '+ where $mv$ comes from'],
			metrics: { m: '60 kg', v: '5 m/s', p: '300 kg·m/s', F: '300 N' },
			scene: { entities: runnerMomentum() }
		},
		{
			short: 'Mass and velocity',
			chapter: 'explore',
			title: 'Try it: change the mass and the velocity',
			body: [
				'Drag the sliders. Double the mass and the momentum doubles. Double the velocity and it doubles too.',
				'Try 2 kg at 6 m/s, then 6 kg at 2 m/s: the same 12 kg·m/s. Now slide the velocity below zero. The cart rolls left and its momentum is <b>negative</b>: momentum has a direction, the same as the velocity.'
			],
			callout: {
				kind: 'tip',
				text: 'Pick one direction as + (here, right). Anything moving the other way gets a − sign, for velocity and for momentum.'
			},
			changes: [
				'− runner',
				'+ cart with sliders for mass and velocity',
				'+ velocity and momentum arrows'
			],
			metrics: cart(4, 3).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'm', label: 'Mass (kg)', min: 1, max: 8, step: 1, value: 4 },
					{ key: 'v', label: 'Velocity (m/s), + is right', min: -6, max: 6, step: 1, value: 3 }
				]
			},
			scene: cart(4, 3).scene,
			live: (v) => cart(Math.round(Number(v.m)), Math.round(Number(v.v)))
		},
		{
			short: 'Impulse',
			chapter: 'insight',
			title: 'Force × time = change in momentum',
			body: [
				'Go back to $Ft = mv - mu$. The right side is the <b>change in momentum</b>. The left side, force × time, is called the <b>impulse</b>. Its unit is N s, the same as kg·m/s.',
				'Your 50 kg body lands at 4 m/s: 200 kg·m/s. To stop, you must lose all 200. Stiff legs stop you in about 0.02 s, so the force is $200 \\div 0.02 = 10\\,000$ N. That is the jolt.',
				'(The ground also holds up your weight, about 490 N. Leave that aside: it is the same in every landing.)'
			],
			callout: {
				kind: 'insight',
				text: 'On the graph, force × time is the area of the bar. The impulse is the area.'
			},
			changes: ['− cart', '+ the landing worked out', '+ force–time graph with a tall thin bar'],
			metrics: { m: '50 kg', v: '4 m/s', p: '200 kg·m/s', F: `${big(10000)} N` },
			scene: {
				entities: {
					sums: panel(
						30,
						60,
						380,
						[
							'before: $p = 50 \\times 4 = 200$ kg·m/s',
							'after: $p = 0$',
							'change: 200 kg·m/s',
							'so $F \\times t = 200$ N s',
							'stiff legs stop you in 0.02 s',
							'$F = 200 \\div 0.02 = 10\\,000$ N'
						],
						{ title: 'Stiff-legged landing', size: 17, highlight: 5 }
					),
					...graph(0.02)
				}
			}
		},
		{
			short: 'Take longer to stop',
			chapter: 'explore',
			title: 'Bend your knees: stretch the time',
			body: [
				'Drag the slider to make the stop take longer. Bending your knees stretches it from 0.02 s to about 0.2 s. The force drops from 10 000 N to <b>1000 N</b>: ten times the time, a tenth of the force.',
				'The bar gets wider and lower, but its area stays the same: the change in momentum is 200 kg·m/s whatever you do.'
			],
			callout: {
				kind: 'warn',
				text: 'Bending your knees does not make the change in momentum smaller. You still go from 200 kg·m/s to 0. It makes the stop take longer, so the force is smaller.'
			},
			changes: [
				'− panel',
				'+ jumper with the force from the ground',
				'+ slider for the stopping time'
			],
			metrics: landing(0.02).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Stopping time (s)', min: 0.02, max: 0.5, step: 0.01, value: 0.02 }
				]
			},
			scene: landing(0.02).scene,
			live: (v) => {
				const t = Math.round(Number(v.t) * 100) / 100;
				return landing(Math.min(0.5, Math.max(0.02, t)));
			}
		},
		{
			short: 'Soft stops save lives',
			chapter: 'insight',
			title: 'Airbags, crumple zones and soft hands',
			body: [
				'Crash safety uses the same trick. A 60 kg passenger at 15 m/s (54 km/h) has 900 kg·m/s. An <b>airbag</b> stops them in about 0.15 s instead of 0.01 s against a hard dashboard: 6000 N instead of 90 000 N.',
				'A <b>crumple zone</b> is a car front built to fold, so a 1000 kg car takes 0.2 s to stop instead of 0.05 s. When you catch a cricket ball, pull your hands back with it: same idea.'
			],
			callout: {
				kind: 'tip',
				text: 'Helmets, gym mats, sand pits and bubble wrap all work the same way: they make the stop take longer.'
			},
			changes: ['− jumper and graph', '+ table of hard and soft stops'],
			metrics: { m: '60 kg', v: '15 m/s', p: '900 kg·m/s', F: '6000 N' },
			scene: {
				entities: {
					stops: table(
						40,
						80,
						[
							['', 'change in $p$', 'hard stop', 'soft stop'],
							['Airbag', '900 kg·m/s', stop(0.01, 90000), stop(0.15, 6000)],
							['Crumple zone', `${big(15000)} kg·m/s`, stop(0.05, 300000), stop(0.2, 75000)],
							['Catching a ball', '4 kg·m/s', stop(0.01, 400), stop(0.1, 40)]
						],
						{ colW: [170, 160, 210, 180], rowH: 56, size: 16, highlightCol: 3, tone: 'result' }
					),
					moral: text(400, 370, 'Same change in momentum. Longer time, smaller force.', {
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Momentum</b> is mass × velocity: $p = mv$, in kg·m/s.</li><li>Momentum has a direction, the same as the velocity.</li><li><b>Impulse</b> is force × time, and it equals the change in momentum: $Ft = mv - mu$.</li><li>For the same change in momentum, a longer stop means a smaller force.</li><li>That is why you bend your knees, and why cars have airbags and crumple zones.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: two carts crash and stick together. Where does the momentum go?'
			},
			changes: ['− table', '+ graph at bent knees', '+ recap card'],
			metrics: { m: '50 kg', v: '4 m/s', p: '200 kg·m/s', F: '1000 N' },
			scene: {
				entities: {
					rules: panel(
						30,
						70,
						390,
						[
							'$p = mv$, in kg·m/s',
							'same direction as $v$',
							'impulse $Ft$ = change in $p$',
							'longer stop → smaller force'
						],
						{ title: 'Rules', size: 18 }
					),
					...graph(0.2)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A 0.16 kg cricket ball moves at 25 m/s. What is its momentum, in kg·m/s?',
			answer: 4,
			unit: 'kg·m/s',
			explain: '$p = mv = 0.16 \\times 25 = 4$ kg·m/s.'
		},
		{
			kind: 'number',
			question:
				'A 60 kg skater moving at 2 m/s is stopped in 0.5 s. What average force stops her, in newtons?',
			answer: 240,
			unit: 'N',
			explain: 'Change in momentum = 60 × 2 = 120 kg·m/s, so $F = 120 \\div 0.5 = 240$ N.'
		},
		{
			kind: 'choice',
			question: 'Why do you bend your knees when you land after a jump?',
			choices: [
				{ text: 'It makes your momentum smaller' },
				{ text: 'It makes the stop take longer, so the force is smaller', correct: true },
				{ text: 'It makes the stop shorter, so it hurts less' },
				{ text: 'It cancels your weight' }
			],
			explain:
				'The change in momentum is the same either way. Spreading it over a longer time means a smaller force.'
		}
	]
};

export default lesson;
