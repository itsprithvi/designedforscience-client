import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	line,
	machine,
	mapping,
	panel,
	plot,
	point,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-functions-and-graphs/07-composite-and-inverse-functions.md
 * Machines keep ids (mf, mg, s1, s2, r1, r2) so chains re-order by sliding.
 * Balls are the machines' input/output labels plus a "middle" label. The
 * socks-and-shoes picture is a short caption. Step 9 shows the problem and
 * the fix together (two mapping insets, the left half of the parabola
 * dashed) rather than as an animation.
 */

type Entities = Record<string, Entity>;

const L = 235;
const R = 505;
const MID = (L + R) / 2;
/** The f/g chain needs wider boxes for "g: double"; pull them in so the end labels fit. */
const CL = 233;
const CR = 495;
const CW = 158;

const f = (x: number) => 2 * x + 3;
const finv = (x: number) => (x - 3) / 2;

const num = (v: number) => {
	const r = Math.round(v * 100) / 100;
	return r < 0 ? `−${-r}` : String(r);
};

/** f (add 3) and g (double) in a chain; `gFirst` swaps them. */
function chain(
	gFirst: boolean,
	input?: string,
	middle?: string,
	output?: string,
	y = 110
): Entities {
	const [fx, gx] = gFirst ? [CR, CL] : [CL, CR];
	return {
		mf: machine(fx, y, '$f$: add 3', {
			w: CW,
			h: 80,
			input: gFirst ? undefined : input,
			output: gFirst ? output : undefined
		}),
		mg: machine(gx, y, '$g$: double', {
			w: CW,
			h: 80,
			input: gFirst ? input : undefined,
			output: gFirst ? undefined : output
		}),
		...(middle ? { mid: text((CL + CR) / 2, y - 30, middle, { size: 22, tone: 'accent' }) } : {})
	};
}

/** f(x) = 2x + 3 as two stages, and the reverse machine below it. */
function stages(y: number, input = '4', middle = '8', output = '11'): Entities {
	return {
		s1: machine(L, y, '$\\times 2$', { w: 110, h: 60, input }),
		s2: machine(R, y, '$+\\,3$', { w: 110, h: 60, output }),
		smid: text(MID, y - 24, middle, { size: 20, tone: 'accent' })
	};
}
function reverse(y: number, filled: boolean, back?: { middle: string; output: string }): Entities {
	return {
		r2: machine(L, y, filled ? '$\\div 2$' : '?', {
			w: 110,
			h: 60,
			reverse: true,
			tone: filled ? 'result' : 'unknown',
			input: back?.output
		}),
		r1: machine(R, y, filled ? '$-\\,3$' : '?', {
			w: 110,
			h: 60,
			reverse: true,
			tone: filled ? 'result' : 'unknown',
			output: '11'
		}),
		...(back ? { rmid: text(MID, y - 24, back.middle, { size: 20, tone: 'result' }) } : {})
	};
}

/** Graph for steps 8 and 10: x and y from −2 to 10, equal scale. */
const G: Frame = { x: 50, y: 40, w: 375, h: 375, xmin: -2, xmax: 10, ymin: -2, ymax: 10 };

function mirrorGraphs(fr: Frame, labels = true): Entities {
	return {
		ax: axes(fr, {
			xlabel: labels ? '$x$' : undefined,
			ylabel: labels ? '$y$' : undefined,
			xstep: 2,
			ystep: 2
		}),
		yx: line(fr, 1, 0, {
			dashed: true,
			tone: 'muted',
			width: 2,
			label: labels ? '$y = x$' : undefined,
			labelAt: 0.9
		}),
		fg: plot(fr, sample(fr, f, 2, -2, 3.5), {
			tone: 'blue',
			label: labels ? '$y = 2x + 3$' : undefined,
			dots: [0, 3, 1, 5, 2, 7]
		}),
		ig: plot(fr, sample(fr, finv, 2, -1, 10), {
			tone: 'accent',
			dots: [3, 0, 5, 1, 7, 2]
		}),
		sw1: segment(sx(fr, 1), sy(fr, 5), sx(fr, 5), sy(fr, 1), {
			dashed: true,
			tone: 'muted',
			width: 1.5
		}),
		sw2: segment(sx(fr, 2), sy(fr, 7), sx(fr, 7), sy(fr, 2), {
			dashed: true,
			tone: 'muted',
			width: 1.5
		})
	};
}

/** Parabola graph for step 9. */
const P: Frame = { x: 50, y: 40, w: 375, h: 375, xmin: -4, xmax: 4, ymin: -1, ymax: 10 };

const lesson: LessonInput = {
	id: 'composite-and-inverse-functions',
	title: 'Composite and inverse functions',
	summary:
		'Chain machines to build new functions, then build the machine that undoes one, and see it as a mirror image of the graph.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['what-is-a-function', 'graph-transformations'],
	metrics: [
		{ key: 'input', label: 'In' },
		{ key: 'middle', label: 'Middle' },
		{ key: 'output', label: 'Out' }
	],
	goals: [
		{
			text: 'Find $g(f(x))$ by running one machine after another, and see that order matters',
			step: 4
		},
		{ text: 'Build the inverse $f^{-1}$ by undoing the steps in reverse order', step: 6 },
		{
			text: 'See the inverse’s graph as a reflection in $y = x$, and know when no inverse exists',
			step: 9
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Does the order of the machines matter?',
			body: [
				'Machine f adds 3. Machine g doubles. You put 4 into one machine and feed its output straight into the other.',
				'Do you get the same answer whichever machine goes first?'
			],
			changes: ['+ two machines', '+ input 4', '+ two outcome slots'],
			metrics: { input: 4, middle: '?', output: '?' },
			scene: {
				entities: {
					ball: counter(70, 280, { r: 26, text: '4', tone: 'given' }),
					mf: machine(250, 150, '$f$: add 3', { w: 160, h: 80 }),
					mg: machine(550, 150, '$g$: double', { w: 160, h: 80 }),
					o1: text(310, 310, '$f$ then $g$ = ?', { size: 24, tone: 'unknown' }),
					o2: text(560, 310, '$g$ then $f$ = ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'f then g',
			chapter: 'explore',
			title: 'Feeding one machine into another',
			body: [
				'Put 4 into f: 4 + 3 = 7. Feed 7 into g: 7 × 2 = 14.',
				'We write this as $g(f(4))$, said “g of f of 4”. Work from the <b>inside out</b>: f acts first, then g. A chain like this is called a <b>composite function</b>, sometimes written $(g \\circ f)(x)$.'
			],
			changes: ['~ machines chained f → g', '+ ball path 4 → 7 → 14', '+ notation'],
			metrics: { input: 4, middle: 7, output: 14 },
			scene: {
				entities: {
					...chain(false, '4', '7', '14'),
					not: text(400, 290, '$g(f(4)) = g(7) = 14$', { size: 32, tone: 'result' })
				}
			}
		},
		{
			short: 'Swap the order',
			chapter: 'predict',
			title: 'What is $f(g(4))$?',
			body: ['Now g goes first, then f. Predict the output.'],
			revealBody: [
				'4 doubled is 8; 8 + 3 = <b>11</b>. That is not 14. <b>Order matters</b>: in general, $g(f(x))$ and $f(g(x))$ are different functions.'
			],
			changes: ['~ chain order g → f', '+ second outcome'],
			metrics: { input: 4, middle: '?', output: '?' },
			predict: {
				question: 'What is $f(g(4))$?',
				choices: [
					{ text: '14', hint: 'That was f first. Now g, doubling, goes first.' },
					{ text: '11', correct: true },
					{ text: '8', hint: 'That is only after g. Don’t forget to send it through f.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...chain(true, '4', revealed ? '8' : undefined, revealed ? '11' : '?'),
						not: text(250, 290, '$g(f(4)) = 14$', { size: 28, tone: 'muted' }),
						not2: text(550, 290, revealed ? '$f(g(4)) = 11$' : '$f(g(4)) = ?$', {
							size: 28,
							tone: revealed ? 'result' : 'unknown'
						})
					}
				},
				metrics: revealed
					? { input: 4, middle: 8, output: 11 }
					: { input: 4, middle: '?', output: '?' }
			})
		},
		{
			short: 'Any input',
			chapter: 'derive',
			title: 'Writing the chain as one rule',
			body: [
				'With x going in, f gives x + 3. Then g doubles all of it: double x and double 3, so $2(x + 3) = 2x + 6$. So $g(f(x)) = 2x + 6$.',
				'The other way, g gives 2x and f adds 3: $f(g(x)) = 2x + 3$. They differ by 3 for every input, because doubling after adding also doubles the 3.'
			],
			changes: ['~ inputs become x', '+ derivation panel'],
			metrics: { input: 'x', middle: 'x + 3', output: '2x + 6' },
			scene: {
				entities: {
					...chain(false, '$x$', '$x + 3$', '$2x + 6$'),
					work: panel(
						60,
						240,
						680,
						[
							'$g(f(x)) = g(x + 3) = 2(x + 3) = 2x + 6$',
							'$f(g(x)) = f(2x) = 2x + 3$',
							'check $x = 4$: $2 \\times 4 + 6 = 14$ ✓, $2 \\times 4 + 3 = 11$ ✓'
						],
						{ size: 20 }
					)
				}
			}
		},
		{
			short: 'Undo',
			chapter: 'explore',
			title: 'A machine that runs backwards',
			body: [
				'Here is a new f: double, then add 3. It turns 4 into 11.',
				'Suppose you only see the 11. Can you build a machine that takes 11 and gives back 4? A machine that undoes f is called the <b>inverse</b> of f, written $f^{-1}$, said “f inverse”.'
			],
			changes: ['− chain', '+ machine 2x + 3 in two stages', '+ empty reverse machine'],
			metrics: { input: 4, middle: 8, output: 11 },
			scene: {
				entities: {
					name: text(MID, 45, '$f(x) = 2x + 3$', { size: 26, tone: 'blue' }),
					...stages(130),
					...reverse(290, false),
					rname: text(MID, 360, '$f^{-1}$ ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Reverse the steps',
			chapter: 'derive',
			title: 'Undo the last step first',
			body: [
				'You put on socks, then shoes. To undo, you take off the <b>shoes first</b>, then the socks. Undoing reverses the order.',
				'f doubles, then adds 3. So $f^{-1}$ subtracts 3, then halves: $f^{-1}(x) = \\frac{x − 3}{2}$. Check: $f^{-1}(11) = 8 ÷ 2 = 4$. Running f and then $f^{-1}$ always brings x back.'
			],
			changes: ['+ reverse stages − 3, ÷ 2', '+ socks-and-shoes picture', '+ derivation panel'],
			metrics: { input: 11, middle: 8, output: 4 },
			scene: {
				entities: {
					...stages(80),
					...reverse(190, true, { middle: '8', output: '4' }),
					work: panel(
						40,
						250,
						450,
						[
							'$f$: × 2, then + 3',
							'$f^{-1}$: − 3, then ÷ 2',
							'$f^{-1}(x) = (x − 3) \\div 2$',
							'check: $f^{-1}(f(x)) = ((2x + 3) − 3) \\div 2 = 2x \\div 2 = x$ ✓'
						],
						{ size: 16, highlight: 1 }
					),
					on: text(640, 290, 'on: socks, then shoes', { size: 18, tone: 'blue' }),
					off: text(640, 340, 'off: shoes, then socks', { size: 18, tone: 'result' })
				}
			}
		},
		{
			short: 'The −1 trap',
			chapter: 'insight',
			title: '$f^{-1}$ is not $1 ÷ f$',
			body: [
				'The little “−1” in $f^{-1}$ is a label, not a sum to work out. (If you have met powers, you may have seen $5^{-1}$ mean $\\frac{1}{5}$. That is a different use.) Here it means <b>the function that undoes f</b>.',
				'$f^{-1}(11) = 4$. But $\\frac{1}{f(11)} = \\frac{1}{25}$. Completely different numbers.'
			],
			callout: {
				kind: 'warn',
				text: '$f^{-1}(x)$ means “undo f”. If you want one over f, write $\\frac{1}{f(x)}$.'
			},
			changes: ['+ two comparison cards'],
			metrics: { input: 11, middle: '—', output: 4 },
			scene: {
				entities: {
					left: text(210, 200, '$f^{-1}(11) = 4$ ✓ (undo)', { size: 26, tone: 'result' }),
					right: text(580, 200, '$1 \\div f(11) = 1 \\div 25$ ✗', { size: 26, tone: 'error' }),
					strike: segment(460, 200, 700, 200, { tone: 'error', width: 3 }),
					under: text(580, 280, '$f(11) = 2 \\times 11 + 3 = 25$', { size: 20, tone: 'muted' })
				}
			}
		},
		{
			short: 'Mirror graphs',
			chapter: 'explore',
			title: 'The inverse’s graph is a reflection',
			body: [
				'If f sends 1 to 5, then $f^{-1}$ sends 5 back to 1. So the point (1, 5) on f’s graph becomes (5, 1) on the inverse’s graph: <b>x and y swap</b>.',
				'Swapping x and y reflects a point in the line $y = x$ (the line through (0, 0), (1, 1), (2, 2), …). So the inverse’s graph is f’s graph <b>mirrored in y = x</b>.'
			],
			changes: ['− machines', '+ axes', '+ both graphs', '+ mirror line y = x', '+ swap segments'],
			metrics: { input: 1, middle: '—', output: 5 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'p',
						label: 'point on the graph of f',
						frame: G,
						x: { key: 'px', min: -1, max: 3.5, step: 0.5, value: 1 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.px);
				const y = f(x);
				return {
					scene: {
						entities: {
							...mirrorGraphs(G),
							link: segment(sx(G, x), sy(G, y), sx(G, y), sy(G, x), {
								dashed: true,
								tone: 'accent',
								width: 2
							}),
							q: point(G, y, x, { tone: 'accent', r: 8, label: true, labelPos: 'se' }),
							p: point(G, x, y, {
								tone: 'blue',
								r: 10,
								label: true,
								// Below-right near the top (the curve's label is there); right of the point at the left edge.
								labelPos: x >= 3 ? 'se' : x <= 0 ? 'ne' : 'nw'
							}),
							swap: text(
								610,
								140,
								`$(${num(x)}, ${num(y)}) \\leftrightarrow (${num(y)}, ${num(x)})$`,
								{
									size: 26
								}
							),
							il: text(610, 220, '$y = f^{-1}(x) = \\frac{x - 3}{2}$', { size: 20, tone: 'accent' })
						}
					},
					metrics: { input: num(x), middle: '—', output: num(y) }
				};
			}
		},
		{
			short: 'No way back',
			chapter: 'insight',
			title: 'When there is no inverse',
			body: [
				'$y = x^2$ sends both 3 and −3 to 9. To undo 9, which answer do you give? There are two, so the “undo” machine would not be a function. <b>$x^2$ has no inverse</b> on all numbers.',
				'A quick check: if a horizontal line hits the graph more than once, there is no inverse. Fix it by keeping only $x ≥ 0$: then 9 undoes to 3 only.'
			],
			changes: [
				'− linear graphs',
				'+ y = x²',
				'+ horizontal line test',
				'+ mapping inset',
				'~ keep only x ≥ 0'
			],
			metrics: { input: 9, middle: '—', output: '3 or −3?' },
			scene: {
				entities: {
					ax: axes(P, { xlabel: '$x$', ylabel: '$y$' }),
					left: plot(
						P,
						sample(P, (x) => x * x, 60, -3.15, 0),
						{ tone: 'muted', dashed: true, width: 2 }
					),
					right: plot(
						P,
						sample(P, (x) => x * x, 60, 0, 3.15),
						{ tone: 'blue', label: '$y = x^2$' }
					),
					h: line(P, 0, 9, { tone: 'error', dashed: true, width: 2 }),
					a: point(P, -3, 9, { tone: 'error', label: '(−3, 9)', labelPos: 'se' }),
					b: point(P, 3, 9, { tone: 'result', label: '(3, 9)', labelPos: 'se' }),
					m1: mapping(620, 135, ['9'], ['3', '−3'], [], {
						gap: 180,
						bad: [
							[0, 0],
							[0, 1]
						]
					}),
					c1: text(620, 45, 'all numbers: two answers ✗', { size: 16, tone: 'error' }),
					m2: mapping(620, 335, ['9'], ['3'], [[0, 0]], { gap: 180 }),
					c2: text(620, 255, 'only $x ≥ 0$: one answer ✓', { size: 16, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$g(f(x))$: f first, then g. Work inside out. Order matters.</li><li>$f^{-1}$ undoes f: reverse the steps <b>and</b> their order.</li><li>$f^{-1}(f(x)) = x$.</li><li>$f^{-1}(x)$ is not $\\frac{1}{f(x)}$.</li><li>The graph of $f^{-1}$ is f’s graph reflected in $y = x$.</li><li>A function has an inverse only if no two inputs share an output.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: curves that double again and again, and their mirror images in $y = x$, the log graphs.'
			},
			changes: ['+ summary picture'],
			metrics: { input: 4, middle: 7, output: 14 },
			scene: {
				entities: {
					...chain(false, '4', '7', '14', 70),
					...reverse(180, true, { middle: '8', output: '4' }),
					...mirrorGraphs({ ...G, x: 295, y: 240, w: 180, h: 180 }, false)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: '$f(x) = 2x + 3$ and $g(x) = x^2$. What is $g(f(1))$?',
			answer: 25,
			explain: 'Inside out: $f(1) = 5$, then $g(5) = 25$.'
		},
		{
			kind: 'choice',
			question: 'What is the inverse of $f(x) = 3x - 4$?',
			choices: [
				{ text: '$f^{-1}(x) = \\frac{x}{3} + 4$' },
				{ text: '$f^{-1}(x) = \\frac{x + 4}{3}$', correct: true },
				{ text: '$f^{-1}(x) = \\frac{1}{3x - 4}$' }
			],
			explain:
				'Reverse the steps and their order: f multiplies by 3 then takes 4, so add 4 first, then divide by 3.'
		},
		{
			kind: 'choice',
			question: 'Which function has no inverse when the domain is all real numbers?',
			choices: [
				{ text: '$f(x) = 2x$' },
				{ text: '$f(x) = x + 7$' },
				{ text: '$f(x) = x^2$', correct: true }
			],
			explain: '$2^2$ and $(-2)^2$ are both 4: two inputs share an output, so it cannot be undone.'
		}
	]
};

export default lesson;
