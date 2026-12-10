import type { Entity } from '@dfs/engine';
import { at, dot, numberLine, panel, rect, text, tile } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/14-quadratic-formula.md
 * The derivation is two side-by-side panels (letters | our example) that
 * grow a line at a time; ids dl/dr stay the same so they extend in place.
 * The "box" around the formula is a highlighted panel line.
 */

type Entities = Record<string, Entity>;

const LEFT = [
	'$ax^2 + bx + c = 0$',
	'$4a^2x^2 + 4abx + 4ac = 0$',
	'$4a^2x^2 + 4abx = -4ac$',
	'$4a^2x^2 + 4abx + b^2 = b^2 - 4ac$',
	'$(2ax + b)^2 = b^2 - 4ac$',
	'$2ax + b = \\pm\\sqrt{b^2 - 4ac}$',
	'$2ax = -b \\pm \\sqrt{b^2 - 4ac}$',
	'$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$'
];
const RIGHT = [
	'$2x^2 + 4x - 6 = 0$',
	'$16x^2 + 32x - 48 = 0$',
	'$16x^2 + 32x = 48$',
	'$16x^2 + 32x + 16 = 64$',
	'$(4x + 4)^2 = 64$',
	'$4x + 4 = \\pm 8$',
	'$4x = -4 \\pm 8$',
	'$x = 1$ or $x = -3$'
];

/** The two derivation panels showing the first `n` lines. */
const derivation = (n: number, y = 30, highlight?: number): Entities => ({
	dl: panel(20, y, 420, LEFT.slice(0, n), { title: 'letters', size: 16, highlight }),
	dr: panel(460, y, 320, RIGHT.slice(0, n), { title: 'our example', size: 16, highlight })
});

const NL = { x: 120, y: 330, width: 560, min: -4, max: 4, step: 1 };

const CASES: Record<
	string,
	{ lines: string[]; D: number; roots: number[]; abc: string; tone: 'result' | 'error' }
> = {
	A: {
		lines: ['$x^2 - 2x - 3 = 0$: $D = 4 + 12 = 16 > 0$', '→ $x = \\frac{2 \\pm 4}{2}$ = 3 or −1'],
		D: 16,
		roots: [3, -1],
		abc: '1, −2, −3',
		tone: 'result'
	},
	B: {
		lines: ['$x^2 - 2x + 1 = 0$: $D = 0$', '→ $x = \\frac{2 \\pm 0}{2} = 1$'],
		D: 0,
		roots: [1],
		abc: '1, −2, 1',
		tone: 'result'
	},
	C: {
		lines: ['$x^2 - 2x + 5 = 0$: $D = -16 < 0$', '→ no solution on the number line'],
		D: -16,
		roots: [],
		abc: '1, −2, 5',
		tone: 'error'
	}
};

const FORMULA = '$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$';

const lesson: LessonInput = {
	id: 'quadratic-formula',
	title: 'Quadratic formula and the discriminant',
	summary:
		'Complete the square once with letters, and you get one formula that solves every quadratic.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['completing-the-square', 'decimals-and-place-value'],
	metrics: [
		{ key: 'abc', label: '$a, b, c$' },
		{ key: 'D', label: '$b^2 - 4ac$' },
		{ key: 'sols', label: 'Answers' }
	],
	goals: [
		{ text: 'Write any quadratic as $ax^2 + bx + c = 0$ and read off $a$, $b$, $c$', step: 2 },
		{
			text: 'Derive $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ by completing the square',
			step: 5
		},
		{ text: 'Use the formula carefully with negative numbers', step: 6 },
		{
			text: 'The discriminant $b^2 - 4ac$ tells you how many solutions there are',
			step: 8
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'One recipe for every quadratic?',
			body: [
				'Here is $2x^2 + 4x - 6 = 0$. You could complete the square. But then you would have to start again for the next equation, and the next.',
				'Is there <b>one recipe</b> that solves every quadratic at once?'
			],
			changes: ['+ main equation', '+ drifting examples', '+ question'],
			metrics: { abc: '?', D: '?', sols: '?' },
			scene: {
				entities: {
					e1: text(400, 90, '$2x^2 + 4x - 6 = 0$', { size: 34 }),
					f1: text(180, 200, '$x^2 - 5x + 6 = 0$', { size: 20, tone: 'muted' }),
					f2: text(420, 240, '$3x^2 + x - 7 = 0$', { size: 20, tone: 'muted' }),
					f3: text(640, 200, '$x^2 + x + 1 = 0$', { size: 20, tone: 'muted' }),
					q: text(400, 350, '$x = ?$ for all of them?', { size: 28, tone: 'unknown', w: 400 })
				}
			}
		},
		{
			short: 'Name the parts',
			chapter: 'explore',
			title: 'Every quadratic looks like $ax^2 + bx + c = 0$',
			body: [
				'Every quadratic can be arranged as $ax^2 + bx + c = 0$. The numbers $a$, $b$ and $c$ are its <b>coefficients</b>. $a$ cannot be 0, or there would be no $x^2$.',
				'For $2x^2 + 4x - 6 = 0$: $a = 2$, $b = 4$, and $c = -6$. The sign belongs to the number.'
			],
			changes: ['+ general form', '+ coloured links'],
			metrics: { abc: '2, 4, −6', D: '?', sols: '?' },
			scene: {
				entities: {
					e2: text(400, 80, '$ax^2 + bx + c = 0$', { size: 34 }),
					e1: text(400, 180, '$2x^2 + 4x - 6 = 0$', { size: 34 }),
					ka: text(220, 300, '$a = 2$', { size: 26, tone: 'blue' }),
					kb: text(400, 300, '$b = 4$', { size: 26, tone: 'result' }),
					kc: text(580, 300, '$c = -6$', { size: 26, tone: 'accent' })
				}
			}
		},
		{
			short: 'Clear the way',
			chapter: 'derive',
			title: 'Multiply by $4a$, move $c$ across',
			body: [
				'A clever first move: multiply both sides by $4a$. For us that is × 8. The balance stays level, and it makes the square easier to complete.',
				'Then move the plain number to the right: take $4ac$ from both sides. Now the left has only the $x^2$ and $x$ terms.'
			],
			callout: {
				kind: 'insight',
				text: 'This “multiply by $4a$” trick is credited to the Indian mathematician Śrīdhara (Sridharacharya), more than a thousand years ago. In India the result is often called Sridharacharya’s formula.'
			},
			changes: ['− drifting examples', '+ two aligned panels, lines 1–3'],
			metrics: { abc: '2, 4, −6', D: '?', sols: '?' },
			scene: {
				entities: {
					...derivation(3, 60),
					n2: text(230, 250, 'line 2: × $4a$ (here × 8)', { size: 16, tone: 'muted', w: 360 }),
					n3: text(230, 285, 'line 3: take $4ac$ from both', { size: 16, tone: 'muted', w: 360 })
				}
			}
		},
		{
			short: 'Complete the square',
			chapter: 'derive',
			title: 'Add $b^2$ to both sides',
			body: [
				'$4a^2x^2$ is a square of side $2ax$. The $4abx$ splits into two strips, each $2ax$ by $b$. The missing corner is $b \\times b$.',
				'Add $b^2$ to both sides and the square is complete: <b>$(2ax + b)^2 = b^2 - 4ac$</b>. For us, $(4x + 4)^2 = 64$.'
			],
			changes: ['+ tile picture with corner', '+ panel lines 4–5'],
			metrics: { abc: '2, 4, −6', D: 64, sols: '?' },
			scene: {
				entities: {
					...derivation(5, 20, 4),
					sq: tile(330, 270, 'x2', { xl: 110, ul: 40, label: '$4a^2x^2$' }),
					// The standing strip is too narrow for its label, so it is written beside it.
					s1: tile(440, 270, 'x', { xl: 110, ul: 40, label: '' }),
					s1L: text(490, 325, '$2abx$', { size: 18, anchor: 'start' }),
					s2: tile(330, 380, 'x', { xl: 110, ul: 40, flat: true, label: '$2abx$' }),
					cn: tile(440, 380, '1', { xl: 110, ul: 40, label: '$b^2$' }),
					top: text(405, 256, '$2ax + b$', { size: 17, tone: 'accent' }),
					left: text(318, 345, '$2ax + b$', { size: 17, tone: 'accent', anchor: 'end' })
				}
			}
		},
		{
			short: 'Take the root',
			chapter: 'derive',
			title: 'Undo the square, then free $x$',
			body: [
				'Take square roots, remembering $\\pm$: $2ax + b = \\pm\\sqrt{b^2 - 4ac}$. Take $b$ from both sides, then divide both by $2a$.',
				'That gives the <b>quadratic formula</b>: $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. For us, $4x = -4 + 8$ or $-4 - 8$, so $x = 1$ or $x = -3$.'
			],
			changes: ['− tile picture', '+ panel lines 6–8', '+ box around formula'],
			metrics: { abc: '2, 4, −6', D: 64, sols: '1, −3' },
			scene: { entities: derivation(8, 20, 7) }
		},
		{
			short: 'Use it',
			chapter: 'technique',
			title: 'Plug in carefully',
			body: [
				'Now use the formula directly. Work out $b^2 - 4ac$ first. Since $c$ is negative, $-4 \\times 2 \\times (-6) = +48$.',
				'Then $x = \\frac{-4 \\pm 8}{4}$, which gives $1$ or $-3$. Both check out ✓. Same answers as before, with <b>no new thinking</b> needed.'
			],
			callout: {
				kind: 'warn',
				text: 'Put negative numbers in brackets. If $b = -2$, then $-b = 2$ and $b^2 = (-2)^2 = 4$. And the fraction line divides the whole top, $-b \\pm \\sqrt{\\ldots}$, by $2a$.'
			},
			changes: ['− derivation panels', '+ panel p3', '+ checks'],
			metrics: { abc: '2, 4, −6', D: 64, sols: '1, −3' },
			scene: {
				entities: {
					p3: panel(
						40,
						40,
						560,
						[
							'$a = 2$, $b = 4$, $c = -6$',
							'$b^2 - 4ac = 16 - 4 \\times 2 \\times (-6) = 16 + 48 = 64$',
							'$x = \\dfrac{-4 \\pm \\sqrt{64}}{2 \\times 2} = \\dfrac{-4 \\pm 8}{4}$',
							'$x = \\frac{4}{4} = 1$ or $x = \\frac{-12}{4} = -3$'
						],
						{ size: 18, lineH: 40, highlight: 3 }
					),
					k1: text(200, 360, '$x = 1$: $2 + 4 - 6 = 0$ ✓', { size: 18, tone: 'result', w: 300 }),
					k2: text(560, 360, '$x = -3$: $18 - 12 - 6 = 0$ ✓', { size: 18, tone: 'result', w: 300 })
				}
			}
		},
		{
			short: 'The discriminant',
			chapter: 'predict',
			title: 'What if $b^2 - 4ac$ is negative?',
			body: [
				'The part under the square root, $b^2 - 4ac$, is called the <b>discriminant</b> (it “discriminates”, or tells apart, the cases).',
				'For $x^2 - 2x + 5 = 0$ it is $4 - 20 = -16$. The formula asks for $\\sqrt{-16}$. How many solutions do you think there are?'
			],
			changes: ['− panel p3', '+ discriminant card'],
			metrics: { abc: '1, −2, 5', D: -16, sols: '?' },
			predict: {
				question: 'If $b^2 - 4ac < 0$, how many solutions on the number line?',
				choices: [
					{
						text: '2',
						hint: 'Which number, times itself, gives $-16$? Positive × positive and negative × negative are both positive.'
					},
					{ text: '1', hint: 'One solution happens when the discriminant is exactly 0.' },
					{ text: '0', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						name: text(400, 60, '$b^2 - 4ac$ is called the discriminant', { size: 24, w: 520 }),
						card: panel(
							130,
							110,
							540,
							['$x^2 - 2x + 5 = 0$: $(-2)^2 - 4 \\times 1 \\times 5 = 4 - 20 = -16$'],
							{ size: 18 }
						),
						root: text(400, 260, '$x = \\dfrac{2 \\pm \\sqrt{-16}}{2}$', {
							size: 30,
							tone: 'error'
						}),
						...(revealed
							? {
									none: text(400, 360, 'no number squared gives −16: 0 solutions', {
										size: 20,
										tone: 'error',
										w: 520
									})
								}
							: {})
					}
				},
				metrics: { abc: '1, −2, 5', D: -16, sols: revealed ? 0 : '?' }
			})
		},
		{
			short: 'Three cases',
			chapter: 'insight',
			title: 'Two, one or none',
			body: [
				'No number squared is negative, so when $D < 0$ there is <b>no solution</b> on the number line. When $D = 0$, $\\pm 0$ gives the same number twice: <b>one solution</b>. When $D > 0$: <b>two solutions</b>.',
				'You can know how many answers to expect before you finish solving.'
			],
			callout: {
				kind: 'tip',
				text: 'Much later in the course you will meet a new kind of number that does solve the $D < 0$ case.'
			},
			changes: ['+ toggle of three cards', '+ number line with 2/1/0 dots'],
			metrics: { abc: '1, −2, −3', D: 16, sols: 2 },
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Case',
				value: 'A',
				options: [
					{ value: 'A', label: '$D > 0$' },
					{ value: 'B', label: '$D = 0$' },
					{ value: 'C', label: '$D < 0$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = CASES[String(v.case)] ?? CASES.A!;
				const out: Entities = {
					card: panel(170, 60, 460, c.lines, { size: 18, lineH: 44 }),
					nl: numberLine(NL)
				};
				c.roots.forEach((r, i) => {
					out[`d${i}`] = dot(at(NL, r), NL.y, { tone: c.tone, label: String(r).replace('-', '−') });
				});
				return {
					scene: { entities: out },
					metrics: { abc: c.abc, D: c.D, sols: c.roots.length }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Write the quadratic as $ax^2 + bx + c = 0$ and read off $a$, $b$, $c$.</li><li><b>$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$</b>, from completing the square.</li><li>Use brackets for negatives; divide the whole top by $2a$.</li><li>Discriminant $b^2 - 4ac$: positive → two, zero → one, negative → none on the number line.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: polynomials with $x^3$ and beyond, and a shortcut for finding their factors.'
			},
			changes: ['~ summary view'],
			metrics: { abc: '2, 4, −6', D: 64, sols: '1, −3' },
			scene: {
				entities: {
					frame: rect(220, 50, 360, 130, { tone: 'result', fill: 0.08 }),
					f: text(400, 115, FORMULA, { size: 34, w: 340, tone: 'result' }),
					cases: panel(
						190,
						230,
						420,
						['$D > 0$: two solutions', '$D = 0$: one solution', '$D < 0$: none on the number line'],
						{ size: 18, title: 'Discriminant $D = b^2 - 4ac$' }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'How many solutions on the number line does $x^2 - 6x + 9 = 0$ have?',
			choices: [{ text: 'two' }, { text: 'one', correct: true }, { text: 'none' }],
			explain: '$b^2 - 4ac = 36 - 36 = 0$, so there is exactly one solution, $x = 3$.'
		},
		{
			kind: 'number',
			question: 'Use the formula to find the larger solution of $x^2 - 4x - 5 = 0$.',
			answer: 5,
			explain:
				'$x = \\frac{4 \\pm \\sqrt{16 + 20}}{2} = \\frac{4 \\pm 6}{2}$, so $x = 5$ or $x = -1$.'
		},
		{
			kind: 'number',
			question: 'What is the discriminant of $2x^2 + 3x - 7 = 0$?',
			answer: 65,
			explain: '$b^2 - 4ac = 3^2 - 4 \\times 2 \\times (-7) = 9 + 56 = 65$.'
		}
	]
};

export default lesson;
