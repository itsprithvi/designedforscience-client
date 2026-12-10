import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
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
 * Storyboard: curriculum/01-motion/07-equations-of-motion.md
 * No physics kit yet: the car is a polygon body with two circle wheels. The
 * graph keeps fixed ids (graph, vt, pu, pv, card); the area under the line is
 * one polygon `trap` (four corners) or a rectangle `rectU` plus triangle `triT`.
 *
 * Car: u = 10 m/s, a = 2 m/s², t = 5 s → v = 20 m/s, s = 50 + 25 = 75 m,
 * v² = 400 = 100 + 2 × 2 × 75. Cyclist: u = 8, v = 0, s = 16 → a = −2 m/s².
 */

type Entities = Record<string, Entity>;

const U = 10;
const A = 2;
const T = 5;

/** "−1.5", "56.25" with a true minus sign. */
const num = (v: number) => {
	const s = String(Math.abs(Math.round(v * 100) / 100));
	return v < 0 ? `−${s}` : s;
};
const ms = (v: number) => `${num(v)} m/s`;
const ms2 = (v: number) => `${num(v)} m/s²`;
const m = (v: number) => `${num(v)} m`;

const endV = (a: number) => U + a * T;
const disp = (a: number) => U * T + 0.5 * a * T * T;

const F: Frame = { x: 80, y: 70, w: 360, h: 280, xmin: 0, xmax: 6, ymin: 0, ymax: 30 };

/** The car's graph: axes, the straight line from u to v, and its two end points. */
const graph = (a = A): Entities => ({
	graph: axes(F, { xstep: 1, ystep: 5, xlabel: 'time (s)', ylabel: 'velocity (m/s)' }),
	vt: plot(F, [0, U, T, endV(a)], { tone: 'accent', width: 3 }),
	pu: point(F, 0, U, { r: 6, tone: 'accent' }),
	pv: point(F, T, endV(a), { r: 6, tone: 'accent' })
});

const card = (title: string, lines: string[], highlight?: number) =>
	panel(470, 80, 300, lines, { title, size: 16, lineH: 32, highlight });

const trap = (a: number, tone: 'unknown' | 'result'): Entities => ({
	trap: polygon([0, 0, T, 0, T, endV(a), 0, U], { frame: F, tone, fill: 0.3, width: 1.5 })
});
/** Label inside the area, halfway up its middle (so it stays inside when a < 0). */
const trapLabel = (s: string, tone: 'unknown' | 'result', a = A) => ({
	trapL: text(sx(F, 2.5), sy(F, (U + endV(a)) / 4), s, { size: 20, tone })
});

const endLabel = (s: string, tone: 'unknown' | 'result') => ({
	vL: text(sx(F, T) - 10, sy(F, endV(A)) - 18, s, { size: 17, tone, anchor: 'end' })
});
const startLabel = () => ({
	uL: text(sx(F, 0) + 12, sy(F, U) + 26, '$u$ = 10 m/s', { size: 17, anchor: 'start' })
});

// ── Step 1: the car on the highway ──────────────────────────────────────────
function car(id: string, x: number, alpha: number): Entities {
	return {
		[id]: polygon(
			[x, 248, x, 230, x + 18, 214, x + 58, 214, x + 72, 230, x + 80, 230, x + 80, 248],
			{
				tone: 'accent',
				fill: 0.7,
				width: 2,
				alpha
			}
		),
		[`${id}W1`]: circle(x + 18, 250, 8, { filled: true, tone: 'ink', alpha }),
		[`${id}W2`]: circle(x + 62, 250, 8, { filled: true, tone: 'ink', alpha })
	};
}

const highway = (): Entities => ({
	givens: text(400, 70, 'Starts at 10 m/s · speeds up by 2 m/s every second · for 5 s', {
		size: 18
	}),
	road: segment(40, 264, 760, 264, { width: 8, tone: 'muted' }),
	...car('car', 90, 1),
	carL: text(130, 190, '10 m/s', { size: 18, tone: 'given' }),
	...car('ghost', 600, 0.35),
	ghostL: text(640, 190, '$v$ = ? m/s', { size: 18, tone: 'unknown' }),
	gap: segment(130, 305, 640, 305, { width: 2.5, arrow: 'end', tone: 'unknown' }),
	gapL: text(385, 332, '$s$ = ? m', { size: 18, tone: 'unknown' }),
	q: text(400, 400, 'How fast after 5 s? How far in those 5 s?', { size: 18, tone: 'unknown' })
});

// ── Step 3: the slope triangle ──────────────────────────────────────────────
const dash = { width: 2.5, dashed: true, tone: 'blue' as const };
const slope = (): Entities => ({
	run: segment(sx(F, 0), sy(F, U), sx(F, T), sy(F, U), dash),
	runL: text(sx(F, 3.5), sy(F, U) + 22, '$t$ = 5 s', { size: 16, tone: 'blue' }),
	rise: segment(sx(F, T), sy(F, U), sx(F, T), sy(F, endV(A)), dash),
	riseL: text(sx(F, T) + 10, sy(F, 15), '$v - u$', { size: 16, tone: 'blue', anchor: 'start' })
});

// ── Step 4: how far? ────────────────────────────────────────────────────────
function howFar(revealed: boolean) {
	const tone = revealed ? 'result' : 'unknown';
	return {
		scene: {
			entities: {
				...graph(),
				...trap(A, tone),
				...trapLabel(revealed ? '75 m' : '$s$ = ? m', tone),
				card: card('What we know', ['$u$ = 10 m/s', '$v$ = 20 m/s', '$a$ = 2 m/s²', '$t$ = 5 s'])
			}
		},
		metrics: { v: ms(endV(A)), s: revealed ? m(disp(A)) : '?', a: ms2(A) }
	};
}

// ── Step 5: rectangle + triangle ────────────────────────────────────────────
const pieces = (): Entities => ({
	rectU: polygon([0, 0, T, 0, T, U, 0, U], { frame: F, tone: 'blue', fill: 0.3, width: 1.5 }),
	rectL: text(sx(F, 2.5), sy(F, 5), '$ut$ = 50 m', { size: 18, tone: 'blue' }),
	triT: polygon([0, U, T, U, T, endV(A)], { frame: F, tone: 'accent', fill: 0.3, width: 1.5 }),
	triL: text(sx(F, 3.4), sy(F, 13.3), '25 m', { size: 16, tone: 'accent' }),
	atL: text(sx(F, T) + 10, sy(F, 15), '$at$', { size: 16, tone: 'accent', anchor: 'start' })
});

// ── Step 7: change the acceleration ─────────────────────────────────────────
function allThree(aRaw: number) {
	const a = Math.max(-2, Math.min(3, aRaw));
	const v = endV(a);
	const s = disp(a);
	return {
		scene: {
			entities: {
				...graph(a),
				...trap(a, 'result'),
				...trapLabel(m(s), 'result', a),
				card: card('All three', [
					`$v = u + at$ = ${ms(v)}`,
					`$s = ut + \\tfrac12 at^2$ = ${m(s)}`,
					`$v^2$ = ${num(v * v)} m²/s²`,
					`$u^2 + 2as$ = ${num(U * U + 2 * a * s)} m²/s²`
				])
			}
		},
		metrics: { v: ms(v), s: m(s), a: ms2(a) }
	};
}

// ── Step 8: the cyclist ─────────────────────────────────────────────────────
function cyclist(revealed: boolean) {
	return {
		scene: {
			entities: {
				which: table(
					40,
					100,
					[
						['Equation', 'Uses $t$?'],
						['$v = u + at$', 'yes'],
						['$s = ut + \\tfrac12 at^2$', 'yes'],
						['$v^2 = u^2 + 2as$', 'no']
					],
					{ colW: [230, 110], rowH: 46, size: 17, highlightRow: 3 }
				),
				card: panel(
					450,
					80,
					310,
					[
						'$u$ = 8 m/s',
						'$v$ = 0 m/s (stops)',
						'$s$ = 16 m',
						'$a$ = ?',
						'$t$: not given, not asked'
					],
					{ title: 'The cyclist', size: 16, lineH: 32 }
				),
				work: revealed
					? text(400, 380, '$0 = 64 + 32a$, so $a = -2\\ \\text{m/s}^2$', {
							size: 20,
							tone: 'result'
						})
					: text(400, 380, '$a$ = ? m/s²', { size: 20, tone: 'unknown' })
			}
		},
		metrics: { v: ms(0), s: m(16), a: revealed ? ms2(-2) : '?' }
	};
}

const lesson: LessonInput = {
	id: 'equations-of-motion',
	title: 'The three equations of motion',
	summary:
		'A car joins the highway, speeding up as it goes. Three short equations, read straight off its velocity-time graph, tell you how fast and how far without drawing anything.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['velocity-time-graphs'],
	metrics: [
		{ key: 'v', label: 'End velocity' },
		{ key: 's', label: 'Displacement' },
		{ key: 'a', label: 'Acceleration' }
	],
	goals: [
		{
			text: 'Name the five quantities $u$, $v$, $a$, $t$ and $s$ on a velocity-time graph',
			step: 2
		},
		{ text: 'Get $v = u + at$ from the slope', step: 3 },
		{ text: 'Get $s = ut + \\tfrac12 at^2$ from the area', step: 5 },
		{ text: 'Get $v^2 = u^2 + 2as$ by removing the time', step: 6 },
		{ text: 'Pick the equation that fits what you know', step: 8 }
	],
	steps: [
		{
			short: 'Joining the highway',
			chapter: 'problem',
			title: 'How fast, and how far?',
			body: [
				'A car joins a highway at 10 m/s. The driver speeds up steadily: 2 m/s faster every second, for 5 seconds.',
				'How fast is the car going at the end? And <b>how far does it go</b> in those 5 seconds? You could draw its velocity-time graph every time. Or you could find three equations that do it for you.'
			],
			callout: {
				kind: 'concept',
				text: 'We treat the car as a dot moving forwards along a straight road, speeding up at a steady rate. Steady acceleration is the one thing these equations need.'
			},
			changes: ['+ road and car', '+ the car 5 s later, faint', '+ the two questions'],
			metrics: { v: '?', s: '?', a: ms2(A) },
			scene: { entities: highway() }
		},
		{
			short: 'Five letters',
			chapter: 'insight',
			title: 'Five letters for one straight line',
			body: [
				'Here is the car’s velocity-time graph. It starts at 10 m/s and climbs 2 m/s every second, so it is a straight line.',
				'Physicists use the same five letters every time: <b>$u$</b> for the start velocity, <b>$v$</b> for the end velocity, <b>$a$</b> for the acceleration, <b>$t$</b> for the time and <b>$s$</b> for the displacement. We know three of them. We want the other two.'
			],
			changes: ['− road and cars', '+ velocity-time graph of the car', '+ the five letters'],
			metrics: { v: '?', s: '?', a: ms2(A) },
			scene: {
				entities: {
					...graph(),
					...startLabel(),
					...endLabel('$v$ = ?', 'unknown'),
					card: card('The five letters', [
						'$u$: start velocity = 10 m/s',
						'$v$: end velocity = ?',
						'$a$: acceleration = 2 m/s²',
						'$t$: time = 5 s',
						'$s$: displacement = ?'
					])
				}
			}
		},
		{
			short: 'v = u + at',
			chapter: 'derive',
			title: 'The slope gives the first equation',
			body: [
				'The slope is the acceleration: up ÷ across. Up is the change in velocity, $v - u$. Across is the time, $t$. So $a = \\dfrac{v - u}{t}$.',
				'Multiply both sides by $t$, then add $u$ to both sides: <b>$v = u + at$</b>. In words: end velocity = start velocity + the velocity you gained. For the car, $v = 10 + 2 \\times 5 = 20$ m/s.'
			],
			callout: {
				kind: 'tip',
				text: 'Units check: $a \\times t$ is $\\text{m/s}^2 \\times \\text{s} = \\text{m/s}$, a velocity, so it can be added to $u$.'
			},
			changes: ['+ slope triangle', '~ card: the slope, rearranged', '~ “v = ?” → “v = 20 m/s”'],
			metrics: { v: ms(endV(A)), s: '?', a: ms2(A) },
			scene: {
				entities: {
					...graph(),
					...startLabel(),
					...slope(),
					...endLabel('$v$ = 20 m/s', 'result'),
					card: card(
						'Slope = acceleration',
						[
							'$a = \\dfrac{v - u}{t}$',
							'$at = v - u$',
							'$v = u + at$',
							'$v = 10 + 2 \\times 5 = 20$ m/s'
						],
						2
					)
				}
			}
		},
		{
			short: 'How far?',
			chapter: 'predict',
			title: 'How far does the car go in 5 s?',
			body: ['The car went from 10 m/s to 20 m/s in 5 s. How far did it go?'],
			revealBody: [
				'<b>75 m</b>. Its velocity rose steadily from 10 to 20 m/s, so its average velocity was 15 m/s, halfway between. $15\\ \\text{m/s} \\times 5\\ \\text{s} = 75\\ \\text{m}$: the shaded area.'
			],
			changes: [
				'− slope triangle',
				'+ shaded area under the line',
				'~ card: what we know',
				'~ (after you answer) “? m” → “75 m”'
			],
			metrics: howFar(false).metrics,
			predict: {
				question: 'In those 5 s the car goes…',
				choices: [
					{
						text: '50 m',
						hint: '50 m = 10 m/s × 5 s. That is how far it would go if it stayed at 10 m/s, but it sped up.'
					},
					{ text: '75 m', correct: true },
					{
						text: '100 m',
						hint: '100 m = 20 m/s × 5 s. That needs 20 m/s the whole time, but it only reached 20 m/s at the end.'
					}
				]
			},
			scene: howFar(false).scene,
			live: ({ revealed }) => howFar(revealed === true)
		},
		{
			short: 's = ut + ½at²',
			chapter: 'derive',
			title: 'The area gives the second equation',
			body: [
				'Cut the area into a rectangle and a triangle. The rectangle is $u$ high and $t$ wide: area $ut$. That is how far the car would go at its start velocity.',
				'The triangle is $t$ wide and $v - u = at$ high: area $\\tfrac12 \\times t \\times at = \\tfrac12 at^2$. That is the extra distance from speeding up. Together: <b>$s = ut + \\tfrac12 at^2$</b>. For the car: $50 + 25 = 75$ m.'
			],
			changes: [
				'~ shaded area splits into a rectangle and a triangle',
				'~ card: area of each piece'
			],
			metrics: { v: ms(endV(A)), s: m(disp(A)), a: ms2(A) },
			scene: {
				entities: {
					...graph(),
					...pieces(),
					card: card(
						'Area = displacement',
						[
							'rectangle: $u \\times t = ut$',
							'triangle: $\\tfrac12 \\times t \\times at = \\tfrac12 at^2$',
							'$s = ut + \\tfrac12 at^2$',
							'$= 50 + 25 = 75$ m'
						],
						2
					)
				}
			}
		},
		{
			short: 'v² = u² + 2as',
			chapter: 'derive',
			title: 'The third equation needs no time',
			body: [
				'The area is also average velocity × time: $s = \\tfrac12(u + v)\\,t$. From the first equation, $t = \\dfrac{v - u}{a}$. Put that in place of $t$, and the time disappears.',
				'Multiplying out $(v + u)(v - u)$ gives $v^2 - u^2$, because the $uv$ parts cancel. So $2as = v^2 - u^2$, or <b>$v^2 = u^2 + 2as$</b>. Use it when nobody tells you the time.'
			],
			changes: ['~ rectangle and triangle join into one area', '~ card: removing the time'],
			metrics: { v: ms(endV(A)), s: m(disp(A)), a: ms2(A) },
			scene: {
				entities: {
					...graph(),
					...trap(A, 'result'),
					...trapLabel('75 m', 'result'),
					card: card(
						'No time needed',
						[
							'$s = \\tfrac12(u + v)\\,t$',
							'$t = \\dfrac{v - u}{a}$',
							'$s = \\dfrac{(v + u)(v - u)}{2a}$',
							'$2as = v^2 - u^2$',
							'$v^2 = u^2 + 2as$',
							'$400 = 100 + 2 \\times 2 \\times 75$ ✓'
						],
						4
					)
				}
			}
		},
		{
			short: 'Change the acceleration',
			chapter: 'explore',
			title: 'All three agree, for any steady acceleration',
			body: [
				'Drag the slider to change the acceleration. A negative acceleration means the driver brakes, and the line slopes down.',
				'Whatever you choose, $v^2$ and $u^2 + 2as$ always come out the same. At −2 m/s² the car stops at exactly 5 s, after 25 m.'
			],
			callout: {
				kind: 'warn',
				text: 'The three equations work only when the acceleration stays the same, so the velocity-time graph is one straight line. For the metro trip, which sped up, cruised and braked, use them one part at a time.'
			},
			changes: ['+ acceleration slider', '~ card: all three equations, live'],
			metrics: allThree(A).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'a', label: 'Acceleration $a$ (m/s²)', min: -2, max: 3, step: 0.5, value: A }
				]
			},
			scene: allThree(A).scene,
			live: (v) => allThree(Math.round(Number(v.a) * 2) / 2)
		},
		{
			short: 'Pick the equation',
			chapter: 'technique',
			title: 'A cyclist brakes: which equation?',
			body: [
				'A cyclist riding at 8 m/s brakes steadily and stops in 16 m. What is her acceleration?',
				'Write down what you know, and what you want. The time is not given and not asked for, so <b>pick the equation without $t$</b>: $v^2 = u^2 + 2as$.'
			],
			revealBody: [
				'$0^2 = 8^2 + 2 \\times a \\times 16$, so $0 = 64 + 32a$ and $a = -2\\ \\text{m/s}^2$. The minus sign means she is slowing down: she loses 2 m/s every second.'
			],
			changes: [
				'− graph',
				'+ the three equations: which uses t?',
				'+ what we know about the cyclist',
				'~ (after you answer) the working, a = −2 m/s²'
			],
			metrics: cyclist(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The cyclist’s acceleration is … m/s²',
				answer: -2,
				tolerance: 0,
				hints: [
					{
						values: [2],
						text: 'Right size, wrong sign. She is slowing down, so her acceleration is negative.'
					},
					{
						values: [-4, 4],
						text: 'Remember the 2 in $2as$: $2 \\times 16 = 32$, and $32a$ must cancel the 64.'
					},
					{
						values: [-0.5, 0.5],
						text: 'Check the division: $32a = -64$, so $a = -64 \\div 32$.'
					}
				],
				otherHint: 'Put $v = 0$, $u = 8$ and $s = 16$ into $v^2 = u^2 + 2as$, then solve for $a$.'
			},
			scene: cyclist(false).scene,
			live: ({ revealed }) => cyclist(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>$v = u + at$</b>: from the slope. End velocity = start velocity + velocity gained.</li><li><b>$s = ut + \\tfrac12 at^2$</b>: from the area, a rectangle plus a triangle.</li><li><b>$v^2 = u^2 + 2as$</b>: the time removed. Use it when $t$ is not given or asked.</li><li>List $u$, $v$, $a$, $s$, $t$; pick the equation that leaves out the one you don’t need.</li><li>They work only for a steady acceleration. Slowing down means $a$ is negative.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: drop a ball and it speeds up by the same amount every second. That steady acceleration is 9.8 m/s², and these equations describe every fall.'
			},
			changes: ['− table and cyclist', '+ the car’s graph', '+ the three equations'],
			metrics: { v: ms(endV(A)), s: m(disp(A)), a: ms2(A) },
			scene: {
				entities: {
					...graph(),
					...pieces(),
					card: card('Three equations', [
						'$v = u + at$ (the slope)',
						'$s = ut + \\tfrac12 at^2$ (the area)',
						'$v^2 = u^2 + 2as$ (no $t$)',
						'Steady acceleration only'
					])
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You know $u$, $a$ and $t$, and you want the distance $s$. Which equation should you use?',
			choices: [
				{ text: '$v = u + at$' },
				{ text: '$v^2 = u^2 + 2as$' },
				{ text: '$s = ut + \\tfrac12 at^2$', correct: true },
				{ text: 'none of them' }
			],
			explain: 'It links $s$ to $u$, $a$ and $t$, and leaves out $v$, which you don’t need.'
		},
		{
			kind: 'number',
			question:
				'A car starts from rest and speeds up at 2 m/s² over 25 m. How fast is it going then, in m/s?',
			answer: 10,
			unit: 'm/s',
			explain: '$v^2 = 0 + 2 \\times 2 \\times 25 = 100$, so $v = 10$ m/s.'
		}
	]
};

export default lesson;
