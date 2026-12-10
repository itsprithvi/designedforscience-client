import type { Entity } from '@dfs/engine';
import {
	arc,
	at,
	bar,
	dot,
	grid,
	numberLine,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-powers-roots-logs/06-irrational-numbers-and-surds.md
 * The unit square (sq) and its diagonal (diag) keep their ids, so they grow
 * onto the number line in step 3. The overlapping-squares proof is drawn as
 * a tile grid with see-through squares on top (no sliding animation).
 */

type Entities = Record<string, Entity>;

/** Unit square of side u with bottom-left (x, y), plus its diagonal. */
function unitSquare(x: number, y: number, u: number, labels = true): Entities {
	return {
		sq: polygon([x, y - u, x + u, y - u, x + u, y, x, y], {
			tone: 'blue',
			fill: 0.12,
			sideLabels: labels ? ['1', '1', '1', '1'] : undefined
		}),
		diag: segment(x, y, x + u, y - u, { tone: 'accent', width: 4 })
	};
}

/**
 * The overlap picture: a p-square of tiles with two q-squares in opposite
 * corners, unit c, top-left (x, y).
 */
function overlap(
	id: string,
	x: number,
	y: number,
	p: number,
	q: number,
	c: number,
	tiles = true
): Entities {
	const P = p * c;
	const Q = q * c;
	const k = (p - q) * c;
	const out: Entities = {};
	if (tiles) out[`${id}g`] = grid(x, y, p, p, { cell: c });
	else out[`${id}g`] = rect(x, y, P, P, { fill: 0, tone: 'ink' });
	out[`${id}q1`] = rect(x, y + k, Q, Q, { tone: 'blue', fill: 0.3 });
	out[`${id}q2`] = rect(x + k, y, Q, Q, { tone: 'blue', fill: 0.3 });
	out[`${id}m`] = rect(x + k, y + k, Q - k, Q - k, {
		tone: 'ink',
		fill: 0.45,
		label: tiles ? '2q − p' : undefined
	});
	out[`${id}c1`] = rect(x, y, k, k, {
		tone: 'muted',
		fill: 0,
		label: tiles ? 'p − q' : undefined
	});
	out[`${id}c2`] = rect(x + Q, y + Q, k, k, {
		tone: 'muted',
		fill: 0,
		label: tiles ? 'p − q' : undefined
	});
	return out;
}

/* Number line for the near-miss fractions: 1.39 … 1.43. */
const ZL = {
	x: 100,
	y: 340,
	width: 600,
	min: 1.39,
	max: 1.43,
	step: 0.005,
	labelEvery: 0,
	labels: { '1.39': '1.39', '1.4': '1.40', '1.41': '1.41', '1.42': '1.42', '1.43': '1.43' }
};

const fractionTable = (all: boolean) =>
	table(
		110,
		30,
		[
			['Fraction', 'Squared', 'Test'],
			[
				'$\\frac{7}{5}$',
				'$\\frac{49}{25}$',
				all ? 'needs $49 = 2 \\times 25 = 50$ ✗ (off by 1)' : '?'
			],
			...(all
				? [
						[
							'$\\frac{17}{12}$',
							'$\\frac{289}{144}$',
							'needs $289 = 2 \\times 144 = 288$ ✗ (off by 1)'
						],
						['$\\frac{41}{29}$', '$\\frac{1681}{841}$', 'needs $1681 = 1682$ ✗']
					]
				: [])
		],
		{ colW: [90, 110, 380], rowH: 36, size: 16 }
	);

const lesson: LessonInput = {
	id: 'irrational-numbers-and-surds',
	title: '√2 on the number line; surds',
	summary:
		'The diagonal of a 1-by-1 square is a real length you can draw, yet no fraction can ever name it exactly. Here is the picture proof.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['squares-cubes-and-roots', 'pythagoras-theorem', 'decimals-and-place-value'],
	metrics: [
		{ key: 'guess', label: 'Fraction' },
		{ key: 'squared', label: 'Squared' },
		{ key: 'gap', label: 'Off by' }
	],
	goals: [
		{ text: 'Find the diagonal of a unit square and mark $\\sqrt{2}$ on the number line', step: 3 },
		{ text: 'Prove that $\\sqrt{2}$ is not a fraction', step: 6 },
		{ text: 'Say what an irrational number is', step: 7 },
		{
			text: 'Simplify surds like $\\sqrt{12} = 2\\sqrt{3}$, and avoid splitting a root across +',
			step: 9
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How long is the diagonal of a 1-by-1 square?',
			body: [
				'Here is a square with sides exactly 1 unit long. Its diagonal runs from one corner to the opposite corner.',
				'The diagonal is a real line you can draw and measure. How long is it, exactly?'
			],
			changes: ['+ unit square', '+ diagonal labelled ?'],
			metrics: { guess: '?', squared: '?', gap: '?' },
			scene: {
				entities: {
					...unitSquare(130, 330, 200),
					q: text(250, 250, '?', { size: 36, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Square on it',
			chapter: 'explore',
			title: 'The diagonal’s square has area 2',
			body: [
				'Build a square on the diagonal. It is made of 4 triangles, each half of the unit square. So its area is $4 \\times \\frac{1}{2} = 2$.',
				'Pythagoras says the same: $d^2 = 1^2 + 1^2 = 2$. So the diagonal is the number whose square is 2: <b>$d = \\sqrt{2}$</b>.'
			],
			changes: ['+ tilted square on the diagonal made of 4 half-squares', '+ panel lines'],
			metrics: { guess: '?', squared: 2, gap: '?' },
			scene: {
				entities: {
					...unitSquare(90, 190, 140, false),
					t1: polygon([90, 190, 230, 50, 230, 190], { tone: 'accent', fill: 0.35 }),
					t2: polygon([230, 50, 370, 190, 230, 190], { tone: 'accent', fill: 0.2 }),
					t3: polygon([370, 190, 230, 330, 230, 190], { tone: 'accent', fill: 0.35 }),
					t4: polygon([230, 330, 90, 190, 230, 190], { tone: 'accent', fill: 0.2 }),
					area: text(230, 380, 'area $= 4 \\times \\frac{1}{2} = 2$', { size: 22 }),
					work: panel(430, 120, 330, ['Pythagoras: $d^2 = 1^2 + 1^2 = 2$', '$d = \\sqrt{2}$'], {
						size: 20,
						highlight: 1
					})
				}
			}
		},
		{
			short: 'On the line',
			chapter: 'explore',
			title: 'Swing the diagonal down onto the line',
			body: [
				'Stand the square on a number line with one corner at 0. Put a compass point at 0, open it to the diagonal, and swing it down to the line.',
				'It lands on a definite point between 1.4 and 1.5. That point is <b>$\\sqrt{2}$</b>. It is a true number, with its own place on the line.'
			],
			changes: ['− tilted square', '+ number line', '+ arc swinging the diagonal down', '+ dot √2'],
			metrics: { guess: '?', squared: 2, gap: '?' },
			scene: {
				entities: {
					nl: numberLine({
						x: 100,
						y: 360,
						width: 600,
						min: 0,
						max: 2,
						step: 0.1,
						labelEvery: 0,
						labels: { '0': '0', '1': '1', '1.4': '1.4', '1.5': '1.5', '2': '2' }
					}),
					...unitSquare(100, 360, 300, false),
					swing: arc(100, 360, 300 * Math.SQRT2, 45, 0, {
						tone: 'accent',
						dashed: true,
						arrow: true
					}),
					r2: dot(100 + 300 * Math.SQRT2, 360, { r: 9, tone: 'result' }),
					r2L: text(575, 320, '$\\sqrt{2}$', { size: 24, tone: 'result' })
				}
			}
		},
		{
			short: 'Try fractions',
			chapter: 'predict',
			title: 'Is $\\sqrt{2}$ equal to $\\frac{7}{5}$?',
			body: ['Is $\\frac{7}{5}$ exactly $\\sqrt{2}$?'],
			revealBody: [
				'If $\\sqrt{2}$ were a fraction $\\frac{p}{q}$, then $\\frac{p}{q} \\times \\frac{p}{q} = \\frac{p \\times p}{q \\times q} = 2$. The top must be twice the bottom, which means <b>$p \\times p = 2 \\times q \\times q$</b>. Try $\\frac{7}{5}$: $7 \\times 7 = 49$, but $2 \\times 5 \\times 5 = 50$. So close!',
				'Try $\\frac{17}{12}$: $289$ against $288$. Off by one again. Fractions get closer and closer, but none has hit exactly.'
			],
			changes: ['+ table of near-miss fractions', '+ fraction dots near √2'],
			metrics: { guess: '7/5', squared: '49/25', gap: '?' },
			predict: {
				question: 'Is $\\frac{7}{5}$ exactly $\\sqrt{2}$?',
				choices: [
					{
						text: 'Yes',
						hint: 'Square it: $\\frac{7}{5} \\times \\frac{7}{5} = \\frac{49}{25}$. Is that exactly 2?'
					},
					{ text: 'No, but close', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const fdot = (id: string, v: number, label: string, below = false): Entities => ({
					[id]: dot(at(ZL, v), ZL.y, { r: 7, tone: 'blue' }),
					[`${id}L`]: text(at(ZL, v), below ? ZL.y + 60 : ZL.y - 42, label, {
						size: 18,
						tone: 'blue'
					})
				});
				return {
					scene: {
						entities: {
							tab: fractionTable(revealed),
							nl: numberLine(ZL),
							r2: dot(at(ZL, Math.SQRT2), ZL.y, { r: 9, tone: 'result', hollow: true }),
							r2L: text(at(ZL, Math.SQRT2), 282, '$\\sqrt{2}$', { size: 20, tone: 'result' }),
							...fdot('f1', 7 / 5, '$\\frac{7}{5}$'),
							...(revealed
								? {
										...fdot('f2', 17 / 12, '$\\frac{17}{12}$'),
										...fdot('f3', 41 / 29, '$\\frac{41}{29}$', true)
									}
								: {})
						}
					},
					metrics: revealed
						? { guess: '17/12', squared: '289/144', gap: '1/144' }
						: { guess: '7/5', squared: '49/25', gap: '?' }
				};
			}
		},
		{
			short: 'Suppose it works',
			chapter: 'prove',
			title: 'Suppose some whole-number square is exactly twice another',
			body: [
				'Let’s imagine $\\sqrt{2}$ <b>is</b> a fraction $\\frac{p}{q}$, with $p$ and $q$ whole numbers. Then $p \\times p = 2 \\times q \\times q$. In tiles: one big square of $p$ by $p$ tiles has exactly as many tiles as two smaller squares of $q$ by $q$ together.',
				'If there were such squares, there would be a <b>smallest</b> such pair. Pick that smallest pair. We’ll show this leads to something impossible.'
			],
			changes: ['− number line and table', '+ one p-square and two q-squares'],
			metrics: { guess: 'p/q', squared: 2, gap: '0?' },
			scene: {
				entities: {
					Pg: grid(60, 100, 7, 7, { cell: 30, topLabel: '$p$', leftLabel: '$p$' }),
					PL: text(165, 345, 'p × p tiles', { size: 18 }),
					Q1: grid(340, 130, 5, 5, { cell: 30, shaded: 25, tone: 'blue', topLabel: '$q$' }),
					Q2: grid(540, 130, 5, 5, { cell: 30, shaded: 25, tone: 'blue', topLabel: '$q$' }),
					QL: text(515, 320, 'q × q tiles each', { size: 18 }),
					sup: text(400, 400, 'suppose p × p = 2 × q × q, with p as small as possible', {
						size: 18,
						w: 700,
						tone: 'accent'
					})
				}
			}
		},
		{
			short: 'The squeeze',
			chapter: 'prove',
			title: 'The overlap makes an even smaller pair',
			body: [
				'Put the two small squares inside the big one, in opposite corners. They overlap in the middle and leave two corners uncovered. Because the two small squares have exactly the big square’s number of tiles, the doubly covered middle square must have <b>exactly as many tiles as the two empty corner squares together</b>. The two corners are the same size, and every side is a whole number of tiles.',
				'So the middle square is exactly twice a corner square: a new, smaller pair of the same kind, which is impossible, since we started with the smallest. So no such squares exist, and <b>$\\sqrt{2}$ is not a fraction</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'This kind of argument is called proof by contradiction: assume something, and show it leads to nonsense.'
			},
			changes: [
				'~ q-squares placed in opposite corners',
				'+ overlap and corner squares',
				'+ smaller copy of the picture',
				'+ contradiction stamp'
			],
			metrics: { guess: 'none', squared: '—', gap: 'never 0' },
			scene: {
				entities: {
					...overlap('o', 60, 80, 7, 5, 36),
					eq: text(560, 110, 'dark area = white area', { size: 20 }),
					...overlap('s', 500, 170, 3, 2, 36, false),
					sL: text(554, 305, 'a smaller pair', { size: 16, tone: 'muted' }),
					stamp: text(560, 370, '✗ smaller than the smallest!', { size: 22, tone: 'error' })
				}
			}
		},
		{
			short: 'Irrational',
			chapter: 'insight',
			title: 'Numbers that are not ratios',
			body: [
				'A number that can be written as a fraction of whole numbers is <b>rational</b> (from “ratio”). A number that can’t is <b>irrational</b>. $\\sqrt{2}$ is irrational. So are $\\sqrt{3}$, $\\sqrt{5}$, the square root of every whole number that is not a square number, and $\\pi$.',
				'As decimals, irrational numbers <b>never end and never repeat</b>. $\\frac{1}{3} = 0.333\\ldots$ goes on forever, but it repeats, so it is rational.'
			],
			changes: ['− squares', '+ number line with rational and irrational dots'],
			metrics: { guess: '—', squared: '—', gap: '—' },
			scene: {
				entities: (() => {
					const L = { x: 80, y: 250, width: 640, min: 0, max: 4, step: 1 };
					const lead = (v: number, x: number, y: number) =>
						segment(at(L, v), L.y + 10, x, y, { tone: 'muted', width: 1.5, dashed: true });
					return {
						nl: numberLine(L),
						h1: dot(at(L, 0.5), L.y, { r: 7, tone: 'blue' }),
						h1L: text(at(L, 0.5), 205, '$\\frac{1}{2}$', { size: 18, tone: 'blue' }),
						h2: dot(at(L, 0.75), L.y, { r: 7, tone: 'blue' }),
						h2L: text(at(L, 0.75) + 6, 205, '$\\frac{3}{4}$', { size: 18, tone: 'blue' }),
						h3: dot(at(L, 2), L.y, { r: 7, tone: 'blue' }),
						h3L: text(at(L, 2), 205, '$2 = \\frac{2}{1}$', { size: 18, tone: 'blue' }),
						third: text(180, 130, '$\\frac{1}{3} = 0.\\underline{3}33\\ldots$', {
							size: 20,
							tone: 'blue'
						}),
						i1: dot(at(L, Math.SQRT2), L.y, { r: 7, tone: 'accent' }),
						i1k: lead(Math.SQRT2, 230, 318),
						i1L: text(230, 335, '$\\sqrt{2} = 1.41421356\\ldots$', { size: 17, tone: 'accent' }),
						i2: dot(at(L, Math.sqrt(3)), L.y, { r: 7, tone: 'accent' }),
						i2k: lead(Math.sqrt(3), 420, 368),
						i2L: text(420, 385, '$\\sqrt{3} = 1.7320508\\ldots$', { size: 17, tone: 'accent' }),
						i3: dot(at(L, Math.PI), L.y, { r: 7, tone: 'accent' }),
						i3k: lead(Math.PI, 610, 318),
						i3L: text(610, 335, '$\\pi = 3.14159265\\ldots$', { size: 17, tone: 'accent' }),
						kR: text(620, 80, 'rational', { size: 20, tone: 'blue' }),
						kI: text(620, 120, 'irrational', { size: 20, tone: 'accent' })
					};
				})()
			}
		},
		{
			short: 'Surds',
			chapter: 'derive',
			title: 'Keep the root, and simplify it',
			body: [
				'A root left in root form, like $\\sqrt{2}$ or $\\sqrt{3}$, is called a <b>surd</b>. Writing 1.414 rounds it; writing $\\sqrt{2}$ keeps it exact.',
				'To simplify $\\sqrt{12}$, split off a square number: $12 = 4 \\times 3$. Since $\\sqrt{4} \\times \\sqrt{3}$ times itself regroups to $4 \\times 3 = 12$, we get $\\sqrt{4 \\times 3} = \\sqrt{4} \\times \\sqrt{3}$, which is <b>$2\\sqrt{3}$</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Look for the biggest square factor: $\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}$.'
			},
			changes: ['− number line', '+ panel splitting √12', '+ check by regrouping'],
			metrics: { guess: '—', squared: 12, gap: '—' },
			interact: {
				kind: 'input',
				prompt: 'Simplify $\\sqrt{50}$ as $a\\sqrt{b}$. Type $a$.',
				answer: 5,
				otherHint: 'Which square number goes into 50?'
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						four: grid(60, 80, 2, 2, {
							cell: 50,
							regions: [{ r0: 0, r1: 2, c0: 0, c1: 2, tone: 'given', label: '4' }]
						}),
						three: bar(60, 230, 150, 3, { h: 50, shaded: 3, tone: 'teal', below: '3' }),
						work: panel(
							290,
							40,
							480,
							[
								'$\\sqrt{12} = \\sqrt{4 \\times 3}$',
								'$(\\sqrt{4} \\times \\sqrt{3}) \\times (\\sqrt{4} \\times \\sqrt{3})$',
								'$= (\\sqrt4 \\times \\sqrt4) \\times (\\sqrt3 \\times \\sqrt3) = 4 \\times 3 = 12$'
							],
							{ size: 17 }
						),
						res: text(530, 270, '$\\sqrt{12} = \\sqrt{4} \\times \\sqrt{3} = 2\\sqrt{3}$', {
							size: 24,
							tone: 'result'
						}),
						...(revealed
							? {
									ans: text(400, 380, '$\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$', {
										size: 24,
										tone: 'result'
									})
								}
							: {})
					}
				}
			})
		},
		{
			short: 'Not over +',
			chapter: 'insight',
			title: '$\\sqrt{9 + 16}$ is not $\\sqrt{9} + \\sqrt{16}$',
			body: [
				'Roots split over ×, but <b>not over +</b>. $\\sqrt{9 + 16} = \\sqrt{25} = 5$. But $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$.',
				'The triangle shows why. Walking along the two short sides is 7. The direct route, the hypotenuse, is only 5.'
			],
			callout: {
				kind: 'warn',
				text: '$\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$, but $\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$. Add first, then take the root.'
			},
			changes: ['− surd panel', '+ 3-4-5 triangle', '+ correct and crossed-out calculations'],
			metrics: { guess: '—', squared: 25, gap: '—' },
			scene: {
				entities: {
					tri: polygon([100, 340, 300, 340, 100, 190], {
						tone: 'blue',
						fill: 0.15,
						sideLabels: ['4', '5', '3']
					}),
					walk: polygon([60, 190, 60, 380, 300, 380], { open: true, dashed: true, tone: 'error' }),
					walkL: text(180, 410, '3 + 4 = 7', { size: 18, tone: 'error' }),
					ok: text(580, 170, '$\\sqrt{9 + 16} = \\sqrt{25} = 5$', { size: 26, tone: 'result' }),
					bad: text(580, 260, '$\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$ ✗', { size: 24, tone: 'error' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The diagonal of a 1-by-1 square is $\\sqrt{2}$, a real point on the number line.</li><li>If $\\sqrt{2} = \\frac{p}{q}$, a square would be exactly twice another; the overlap picture shows that is impossible.</li><li>Rational: a fraction of whole numbers. Irrational: not a fraction; decimal never ends or repeats.</li><li>A surd keeps a root exact. Simplify by splitting off a square: $\\sqrt{12} = 2\\sqrt{3}$.</li><li>Roots split over ×, never over +.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the whole family of numbers, from counting numbers to the real numbers, and where each fits.'
			},
			changes: ['~ summary view'],
			metrics: { guess: 'none', squared: 2, gap: 'never 0' },
			scene: {
				entities: {
					nl: numberLine({
						x: 60,
						y: 380,
						width: 420,
						min: 0,
						max: 2,
						step: 0.1,
						labelEvery: 10
					}),
					...unitSquare(60, 380, 210, false),
					swing: arc(60, 380, 210 * Math.SQRT2, 45, 0, {
						tone: 'accent',
						dashed: true,
						arrow: true
					}),
					r2: dot(60 + 210 * Math.SQRT2, 380, { r: 9, tone: 'result' }),
					r2L: text(395, 345, '$\\sqrt{2}$', { size: 22, tone: 'result' }),
					...overlap('o', 560, 120, 7, 5, 24, false)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Simplify $\\sqrt{48}$.',
			choices: [
				{ text: '$16\\sqrt{3}$' },
				{ text: '$4\\sqrt{3}$', correct: true },
				{ text: '$3\\sqrt{4}$' }
			],
			explain:
				'Split off the biggest square: $\\sqrt{48} = \\sqrt{16} \\times \\sqrt{3} = 4\\sqrt{3}$.'
		},
		{
			kind: 'choice',
			question: 'Which of these numbers is irrational?',
			choices: [
				{ text: '$\\sqrt{49}$' },
				{ text: '0.25' },
				{ text: '$\\sqrt{7}$', correct: true },
				{ text: '$\\frac{22}{7}$' }
			],
			explain:
				'7 is not a square number, so $\\sqrt{7}$ is not a fraction. $\\sqrt{49} = 7$, $0.25 = \\frac{1}{4}$, and $\\frac{22}{7}$ is a fraction.'
		}
	]
};

export default lesson;
