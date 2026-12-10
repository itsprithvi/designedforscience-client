import type { Entity } from '@dfs/engine';
import {
	angle,
	arc,
	at,
	axes,
	dot,
	interval,
	numberLine,
	panel,
	point,
	segment,
	sx,
	sy,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/09-complex-numbers.md
 * The storyboard's 100 px per unit number line is 800 wide, so it is 90 px
 * per unit here (x 40…760, 0 at x = 400). Arrows on it use the frame L, which
 * matches the line. The turning arrow keeps the id `arr` and turns with the
 * placement prop `turn` about 0, so it sweeps round instead of sliding.
 * The Argand plane is the storyboard's 32 px grid with its origin moved to
 * (300, 290) to leave room for panels. Its vertical axis is labelled i, 2i, …
 * by hand (axes with no y ticks, plus faint grid lines and text labels).
 */

type Entities = Record<string, Entity>;

const NL = { x: 40, y: 300, width: 720, min: -4, max: 4 };
const NX = (v: number) => at(NL, v);
/** Graph frame lined up with the number line: 90 px per unit, 0 at (400, 300). */
const L: Frame = { x: 40, y: 30, w: 720, h: 360, xmin: -4, xmax: 4, ymin: -1, ymax: 3 };
const O: [number, number] = [400, 300];

const line = (): Entities => ({ nl: numberLine({ ...NL, step: 1 }) });

/** Arrow from 0 to `len`, turned `turn` degrees about 0. */
const arrow = (len: number, turn: number, tone: 'given' | 'result' = 'given'): Entity => ({
	...vector(L, [0, 0], [len, 0], { tone, width: 4 }),
	turn,
	origin: O
});

/** Argand plane: real −5…6, imaginary −4…7, 32 px per unit, origin (300, 290). */
const A: Frame = { x: 140, y: 66, w: 352, h: 352, xmin: -5, xmax: 6, ymin: -4, ymax: 7 };

const minus = (s: string) => s.replace(/-/g, '−');

/** "a + bi" with true minus signs, "i" for 1i, and parts dropped when 0. */
function fmt(a: number, b: number): string {
	const im = (n: number) => (n === 1 ? 'i' : n === -1 ? '−i' : `${minus(String(n))}i`);
	if (b === 0) return minus(String(a));
	if (a === 0) return im(b);
	return `${minus(String(a))} ${b > 0 ? '+' : '−'} ${Math.abs(b) === 1 ? 'i' : `${Math.abs(b)}i`}`;
}

function argand(skip: number[] = []): Entities {
	const out: Entities = {
		ax: axes(A, { xstep: 1, ystep: 100, xlabel: 'real', ylabel: 'imaginary' })
	};
	for (let v = A.ymin; v <= A.ymax; v++) {
		if (v === 0 || skip.includes(v)) continue;
		out[`gy${v}`] = {
			...segment(A.x, sy(A, v), A.x + A.w, sy(A, v), { tone: 'muted', width: 0.8 }),
			alpha: 0.45
		};
		out[`iy${v}`] = text(sx(A, 0) - 14, sy(A, v), fmt(0, v), {
			size: 14,
			anchor: 'end',
			bold: false
		});
	}
	return out;
}

const zLive = (a: number, b: number) => ({
	scene: {
		entities: {
			...argand(),
			z: point(A, a, b, {
				tone: 'given',
				r: 9,
				guides: true,
				label: fmt(a, b),
				labelPos: `${b >= 6 ? 's' : 'n'}${a >= 4 ? 'w' : 'e'}` as const
			}),
			hint: text(650, 120, 'Drag the point.', { size: 17, tone: 'muted', bold: false }),
			read: text(650, 180, `${fmt(a, b)}`, { size: 26, tone: 'given' }),
			parts: text(650, 225, `${minus(String(a))} along, ${minus(String(b))} up`, {
				size: 17,
				bold: false
			})
		}
	},
	metrics: { z: fmt(a, b), re: minus(String(a)), im: minus(String(b)) }
});

const round = (v: number, d = 2) => {
	const r = Math.round(v * 10 ** d) / 10 ** d;
	return r === 0 ? 0 : r;
};

const sumScene = (revealed: boolean): Entities => ({
	...argand(),
	va: vector(A, [0, 0], [3, 2], { tone: 'given', label: '$3 + 2i$', labelSide: 'right' }),
	vb: vector(A, [3, 2], [4, 6], { tone: 'blue', label: '$1 + 4i$', labelSide: 'right' }),
	zs: point(A, 4, 6, { tone: 'result', r: 9, label: '4 + 6i', labelPos: 'ne' }),
	work: panel(530, 70, 250, ['$(3 + 2i) + (1 + 4i)$', '$= (3 + 1) + (2 + 4)i$', '$= 4 + 6i$'], {
		highlight: 2
	}),
	...(revealed
		? {
				ans: panel(
					530,
					230,
					250,
					['$(2 + 3i) + (4 - i)$', '$= (2 + 4) + (3 - 1)i$', '$= 6 + 2i$'],
					{
						highlight: 2
					}
				)
			}
		: {})
});

const lesson: LessonInput = {
	id: 'complex-numbers',
	title: 'Complex numbers and the Argand plane',
	summary: 'Find a number whose square is −1 by stepping off the number line with a quarter turn.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['number-systems', 'the-cartesian-plane'],
	metrics: [
		{ key: 'z', label: 'Number' },
		{ key: 're', label: 'Real part' },
		{ key: 'im', label: 'Imaginary part' }
	],
	goals: [
		{ text: 'See why no number on the number line squares to −1', step: 2 },
		{
			text: 'Understand multiplying by −1 as a half turn and $i$ as a quarter turn, so $i^2 = -1$',
			step: 5
		},
		{ text: 'Plot $a + bi$ on the Argand plane', step: 6 },
		{ text: 'Add and subtract complex numbers', step: 7 }
	],
	steps: [
		{
			short: '? × ? = −1',
			chapter: 'problem',
			title: 'Which number times itself gives −1?',
			body: [
				'$3 \\times 3 = 9$. $(-3) \\times (-3) = 9$. $0 \\times 0 = 0$.',
				'Is there any number that gives <b>−1</b> when you multiply it by itself?'
			],
			changes: ['+ number line', '+ question'],
			metrics: { z: '?', re: '?', im: '?' },
			scene: {
				entities: {
					...line(),
					q: text(400, 150, '? × ? = −1', { size: 40, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Not on the line',
			chapter: 'explore',
			title: 'Squares are never negative',
			body: [
				'Slide the number along. Positive times positive is positive. Negative times negative is also positive. Zero gives zero.',
				'So <b>no number on the number line</b> has a square of −1. If such a number exists, it must live somewhere else.'
			],
			changes: ['+ slider', '+ dots x and x²', '+ shaded negative half'],
			metrics: { z: '?', re: '?', im: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'x', label: 'x', min: -2, max: 2, step: 0.1, value: -1.5 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = round(Number(v.x), 1);
				const x2 = round(x * x);
				return {
					scene: {
						entities: {
							neg: { ...interval(NX(-4), NX(0), 300, { tone: 'error' }), alpha: 0.35 },
							...line(),
							none: text(220, 245, 'no square lands here', { size: 17, tone: 'error' }),
							dx: dot(NX(x), 300, { r: 10, tone: 'given', label: 'x', labelPos: 'above' }),
							dx2: dot(NX(x2), 300, { r: 10, tone: 'result' }),
							lx2: text(NX(x2), 248, 'x²', { size: 16, tone: 'result' }),
							read: text(400, 130, `$x = ${x}$,   $x^2 = ${x2}$`, { size: 28 })
						}
					}
				};
			}
		},
		{
			short: '−1 is a half turn',
			chapter: 'insight',
			title: 'Multiplying by −1 turns an arrow around',
			body: [
				'Think of a number as an arrow from 0. Multiplying by −1 sends 3 to −3, 5 to −5: it <b>turns the arrow halfway round</b>, through 180°.',
				'Doing it twice turns it all the way round, back to the start. That is why $(-1) \\times (-1) = 1$.'
			],
			changes: ['− slider and dots', '+ arrow 0 → 3', '+ half-turn animation', '+ 180° arc'],
			metrics: { z: '−3', re: '−3', im: 0 },
			scene: {
				entities: {
					...line(),
					start: { ...arrow(3, 0), alpha: 0.35 },
					half: angle(400, 300, 0, 180, { r: 80, tone: 'accent', label: '180°' }),
					arr: arrow(3, 180, 'result'),
					eq: text(400, 110, '$3 \\times (-1) = -3$', { size: 30 })
				}
			}
		},
		{
			short: 'Half of a half turn',
			chapter: 'predict',
			title: 'What, done twice, makes a half turn?',
			body: [
				'We want a number $i$ with $i \\times i = -1$. Multiplying by −1 is a half turn.',
				'So multiplying by $i$, done twice, must make a half turn. What could multiplying by $i$ do?'
			],
			changes: ['~ arrow to 0 → 1', '+ "?" at top of arc'],
			metrics: { z: 1, re: 1, im: 0 },
			predict: {
				question: 'Multiplying by $i$ should…',
				choices: [
					{ text: 'turn the arrow a quarter turn (90°)', correct: true },
					{
						text: 'turn it a half turn (180°)',
						hint: 'Two half turns bring you all the way round, giving +1, not −1.'
					},
					{
						text: 'double its length',
						hint: 'Doubling twice makes it 4 times as long, still pointing right.'
					}
				]
			},
			scene: {
				entities: {
					...line(),
					half: { ...angle(400, 300, 0, 180, { r: 90, tone: 'accent' }), alpha: 0.35 },
					q: text(400, 180, '?', { size: 34, tone: 'unknown' }),
					arr: arrow(1, 0)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...line(),
									half: { ...angle(400, 300, 0, 180, { r: 90, tone: 'accent' }), alpha: 0.35 },
									q1: arc(400, 300, 120, 2, 88, { tone: 'result', arrow: true, label: '90°' }),
									q2: arc(400, 300, 120, 92, 178, { tone: 'result', arrow: true, label: '90°' }),
									next: { ...arrow(1, 180, 'result'), alpha: 0.4 },
									arr: arrow(1, 90)
								}
							}
						}
					: {}
		},
		{
			short: 'i² = −1',
			chapter: 'derive',
			title: 'Two quarter turns make a half turn',
			body: [
				'Define multiplying by $i$ as a <b>quarter turn anticlockwise</b>. Then $1 \\times i = i$ is an arrow pointing straight up, off the number line.',
				'Multiply by $i$ again: another quarter turn, so it points at −1. Two quarter turns are a half turn, so <b>$i \\times i = -1$</b>. We call $i$ the <b>imaginary unit</b>.'
			],
			callout: {
				kind: 'insight',
				text: '$i$ was not on the number line because it is not left or right of 0. It is <b>up</b>.'
			},
			changes: ['~ arrow points up', '+ two 90° arcs', '+ panel'],
			metrics: { z: 'i', re: 0, im: 1 },
			scene: {
				entities: {
					...line(),
					q1: arc(400, 300, 60, 2, 88, { tone: 'result', arrow: true, label: '× i' }),
					q2: arc(400, 300, 60, 92, 178, { tone: 'blue', arrow: true, label: '× i' }),
					next: { ...arrow(1, 180, 'result'), alpha: 0.5 },
					arr: arrow(1, 90),
					tip: text(425, 200, '$i$', { size: 24, tone: 'given' }),
					work: panel(
						440,
						40,
						340,
						[
							'$1 \\times i = i$ (quarter turn)',
							'$i \\times i = -1$ (two quarter turns)',
							'$i^2 = -1$'
						],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Argand plane',
			chapter: 'explore',
			title: 'A plane of numbers',
			body: [
				'If $i$ points up, then $2i$ is 2 up, $-i$ is 1 down, and so on. Put the ordinary number line across and the $i$-line upright: this is the <b>Argand plane</b> (or complex plane).',
				'A <b>complex number</b> $a + bi$ is the point $a$ along and $b$ up. In $3 + 2i$, 3 is the <b>real part</b> and 2 is the <b>imaginary part</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Every ordinary number is still here: 5 is $5 + 0i$, sitting on the real axis. "Imaginary" is only a historical name; these numbers are as real a tool as negatives.'
			},
			changes: ['− number line', '+ axes (real and imaginary)', '+ dot 3 + 2i with guides'],
			metrics: { z: '3 + 2i', re: 3, im: 2 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'z',
						label: 'point z',
						frame: A,
						x: { key: 'a', min: -5, max: 6, step: 1, value: 3 },
						y: { key: 'b', min: -4, max: 7, step: 1, value: 2 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => zLive(Math.round(Number(v.a)), Math.round(Number(v.b)))
		},
		{
			short: 'Adding',
			chapter: 'technique',
			title: 'Add the parts separately',
			body: [
				'To add $(3 + 2i) + (1 + 4i)$, walk to $3 + 2i$, then walk 1 more along and 4 more up. You end at $4 + 6i$.',
				'So you <b>add the real parts and add the imaginary parts</b>. Subtracting works the same way: $(5 + 2i) - (1 + 6i) = 4 - 4i$.'
			],
			revealBody: ['The imaginary part is $3 + (-1) = 2$, so $(2 + 3i) + (4 - i) = 6 + 2i$.'],
			changes: ['+ two walking arrows', '+ result dot', '+ panel'],
			metrics: { z: '4 + 6i', re: 4, im: 6 },
			interact: {
				kind: 'input',
				prompt: '$(2 + 3i) + (4 - i)$: what is the real part?',
				answer: 6,
				hints: [{ values: [2], text: 'That is the imaginary part. Add the real parts: $2 + 4$.' }],
				otherHint: 'The real parts are the numbers without $i$: 2 and 4.'
			},
			scene: { entities: sumScene(false) },
			live: ({ revealed }) => ({ scene: { entities: sumScene(revealed) } })
		},
		{
			short: 'A common trap',
			chapter: 'insight',
			title: '$i^2$ is −1, every time',
			body: [
				'A common slip is to treat $i$ like an ordinary letter and forget what $i^2$ is, or to say $i^2 = 1$. Remember the picture: two quarter turns point backwards. <b>$i^2 = -1$</b>.',
				'That means $x^2 = -4$ has two answers: $2i$ and $-2i$. Both square to −4.'
			],
			callout: { kind: 'warn', text: 'Whenever $i^2$ appears, replace it with −1 straight away.' },
			changes: ['− walking arrows', '+ panel with squares', '+ dots ±2i'],
			metrics: { z: '2i', re: 0, im: 2 },
			scene: {
				entities: {
					...argand([2, -2]),
					p2: point(A, 0, 2, { tone: 'given', r: 9, label: '2i', labelPos: 'ne' }),
					m2: point(A, 0, -2, { tone: 'blue', r: 9, label: '−2i', labelPos: 'se' }),
					s1: segment(sx(A, 0) - 8, sy(A, 2) + 4, sx(A, -4) + 8, sy(A, 0) - 6, {
						tone: 'given',
						width: 2.5,
						dashed: true,
						arrow: 'end'
					}),
					s2: segment(sx(A, 0) - 8, sy(A, -2) - 4, sx(A, -4) + 8, sy(A, 0) + 6, {
						tone: 'blue',
						width: 2.5,
						dashed: true,
						arrow: 'end'
					}),
					m4: point(A, -4, 0, { tone: 'result', r: 9 }),
					sq: text(sx(A, -4), sy(A, 0) - 70, 'square: −4', { size: 16, tone: 'result' }),
					work: panel(
						510,
						60,
						270,
						[
							'✗ $i^2 = 1$',
							'✓ $i^2 = -1$',
							'$(2i)^2 = 2 \\times 2 \\times i \\times i$',
							'$= 4 \\times (-1) = -4$',
							'$(-2i)^2 = (-2) \\times (-2) \\times i \\times i$',
							'$= -4$'
						],
						{ size: 15, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>No number on the number line squares to −1.</li><li>Multiplying by −1 is a half turn; multiplying by $i$ is a quarter turn. So <b>$i^2 = -1$</b>.</li><li>A complex number $a + bi$ is a point: $a$ along the real axis, $b$ up the imaginary axis.</li><li>Add or subtract the real parts and the imaginary parts separately.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what does multiplying by $i$, or by any complex number, do to the whole plane? Turns and stretches.'
			},
			changes: ['− panel', '+ summary arrows'],
			metrics: { z: '3 + 2i', re: 3, im: 2 },
			scene: {
				entities: {
					...argand(),
					one: vector(A, [0, 0], [1, 0], { tone: 'given', width: 4 }),
					up: vector(A, [0, 0], [0, 1], { tone: 'blue', width: 4 }),
					back: vector(A, [0, 0], [-1, 0], { tone: 'result', width: 4 }),
					t1: arc(sx(A, 0), sy(A, 0), 22, 5, 85, { tone: 'blue', arrow: true }),
					t2: arc(sx(A, 0), sy(A, 0), 22, 95, 175, { tone: 'result', arrow: true }),
					z: point(A, 3, 2, { tone: 'given', r: 9, guides: true, label: '3 + 2i' }),
					rule: panel(
						530,
						120,
						250,
						['$\\times i$ = quarter turn', '$i^2 = -1$', '$a + bi$ = point $(a, b)$'],
						{
							highlight: 1
						}
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Where is $-2 + 3i$ on the Argand plane?',
			choices: [
				{ text: '2 left of 0, 3 up', correct: true },
				{ text: '2 right of 0, 3 up' },
				{ text: '3 right of 0, 2 down' }
			],
			explain:
				'The real part −2 is along the real axis (left), and the imaginary part 3 is up the imaginary axis.'
		},
		{
			kind: 'number',
			question: '$(5 - 2i) - (1 - 6i)$: what is the imaginary part?',
			answer: 4,
			explain: 'Subtract the imaginary parts: $-2 - (-6) = 4$. The answer is $4 + 4i$.'
		}
	]
};

export default lesson;
