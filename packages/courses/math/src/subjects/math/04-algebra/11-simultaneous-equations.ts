import type { Entity } from '@dfs/engine';
import { axes, counter, line, panel, point, table, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/11-simultaneous-equations.md
 * Samosas are orange counters marked "S", teas teal cubes marked "T". The
 * receipt icons keep ids (r1s0…, r2t0) so they fade in place in step 5.
 */

type Entities = Record<string, Entity>;

/** The samosa graph: s across 0–40, t up 0–60. */
const F: Frame = { x: 360, y: 40, w: 400, h: 360, xmin: 0, xmax: 40, ymin: 0, ymax: 60 };
/** The same graph, shrunk to the right. */
const M: Frame = { x: 570, y: 60, w: 190, h: 220, xmin: 0, xmax: 40, ymin: 0, ymax: 60 };

function samosaGraph(f: Frame, big: boolean, cross: 'none' | 'dot' | 'glow' = 'none'): Entities {
	const out: Entities = {
		a1: axes(f, {
			xstep: big ? 5 : 10,
			ystep: big ? 10 : 20,
			xlabel: '$s$ (₹)',
			ylabel: '$t$ (₹)'
		}),
		l1: line(f, -1, 35, { tone: 'blue', label: big ? '$s + t = 35$' : undefined, labelAt: 0.75 }),
		l2: line(f, -2, 50, { tone: 'accent', label: big ? '$2s + t = 50$' : undefined, labelAt: 0.1 })
	};
	if (cross !== 'none')
		out.X = point(f, 15, 20, {
			tone: 'result',
			r: cross === 'glow' ? 12 : 9,
			label: '$(15, 20)$',
			labelPos: 'ne'
		});
	return out;
}

const sam = (x: number, y: number, o = {}) =>
	counter(x, y, { r: 18, tone: 'accent', text: 'S', ...o });
const tea = (x: number, y: number, o = {}) =>
	counter(x, y, { r: 18, style: 'cube', tone: 'teal', text: 'T', ...o });

/** The two receipts as rows of icons; `fade` greys out the matching icons. */
function receipts(x: number, y1: number, y2: number, fade = false): Entities {
	const f = fade ? { opacity: 0.25, crossed: true } : {};
	return {
		r1s0: sam(x, y1),
		r1s1: sam(x + 50, y1, f),
		r1t0: tea(x + 100, y1, f),
		r1p: text(x + 190, y1, fade ? '₹50 − ₹35' : '= ₹50', { size: 22, w: 140 }),
		r2s0: sam(x + 50, y2, f),
		r2t0: tea(x + 100, y2, f),
		r2p: text(x + 190, y2, '= ₹35', { size: 22, w: 140, tone: fade ? 'muted' : 'ink' })
	};
}

const P1 = [
	'$(2s + t) - (s + t) = 50 - 35$',
	'$s = 15$',
	'$15 + t = 35$',
	'$t = 20$',
	'Check: $2 \\times 15 + 20 = 50$ ✓'
];

/** Small x/y frame for step 7. */
const S: Frame = { x: 540, y: 50, w: 220, h: 300, xmin: -1, xmax: 5, ymin: -1, ymax: 9 };
/** Frame for the three cases in step 9. */
const T: Frame = { x: 70, y: 40, w: 340, h: 370, xmin: -3, xmax: 5, ymin: -3, ymax: 7 };

const CASES: Record<
	string,
	{ lines: [[number, number], [number, number]]; say: string; cross?: [number, number] }
> = {
	A: {
		lines: [
			[1, 1],
			[-1, 5]
		],
		say: 'one solution',
		cross: [2, 3]
	},
	B: {
		lines: [
			[2, 1],
			[2, -3]
		],
		say: 'no solution'
	},
	C: {
		lines: [
			[2, 1],
			[2, 1]
		],
		say: 'infinitely many solutions'
	}
};

const EQS: Record<string, [string, string]> = {
	A: ['$y = x + 1$', '$y = -x + 5$'],
	B: ['$y = 2x + 1$', '$y = 2x - 3$'],
	C: ['$y = 2x + 1$', '$2y = 4x + 2$']
};

const dash = { s: '–', t: '–', ok: '–' };

const lesson: LessonInput = {
	id: 'simultaneous-equations',
	title: 'Two equations, two lines',
	summary: 'Two clues, two unknowns: find the one point that fits both.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['solving-linear-equations', 'equation-of-a-line'],
	metrics: [
		{ key: 's', label: 'Samosa' },
		{ key: 't', label: 'Tea' },
		{ key: 'ok', label: 'Fits' }
	],
	goals: [
		{ text: 'One equation in two unknowns has many solutions, which form a line', step: 2 },
		{ text: 'The solution of two equations is where their lines cross', step: 4 },
		{ text: 'Solve by elimination: subtract one equation from the other', step: 5 },
		{ text: 'Solve by substitution, and know when there is no solution or many', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What does one samosa cost?',
			body: [
				'At a tea stall, 2 samosas and 1 tea cost ₹50. Another day, 1 samosa and 1 tea cost ₹35. Prices did not change.',
				'Let $s$ be the price of a samosa and $t$ the price of a tea, in rupees. <b>What are $s$ and $t$?</b>'
			],
			changes: ['+ two receipts', '+ question'],
			metrics: { s: '?', t: '?', ok: '?' },
			scene: {
				entities: {
					...receipts(260, 140, 230),
					q: text(400, 340, 'Samosa = ₹?, Tea = ₹?', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'One clue',
			chapter: 'explore',
			title: 'One equation, many answers',
			body: [
				'Take the second receipt alone: $s + t = 35$. A samosa at ₹10 and tea at ₹25 works. So does ₹15 and ₹20. So does ₹20 and ₹15.',
				'All the pairs that work lie on <b>one straight line</b>: $t = 35 - s$. One clue is not enough to choose.'
			],
			changes: ['+ equation e1', '+ table', '+ axes', '+ points', '+ blue line'],
			metrics: { s: '?', t: '?', ok: 1 },
			scene: {
				entities: {
					e1: text(160, 70, '$s + t = 35$', { size: 28, tone: 'blue' }),
					t1: table(
						50,
						120,
						[
							['$s$', '$t$'],
							['10', '25'],
							['15', '20'],
							['20', '15'],
							['25', '10']
						],
						{ colW: [110, 110] }
					),
					a1: axes(F, { xstep: 5, ystep: 10, xlabel: '$s$ (₹)', ylabel: '$t$ (₹)' }),
					l1: line(F, -1, 35, { tone: 'blue', label: '$t = 35 - s$', labelAt: 0.75 }),
					q0: point(F, 10, 25, { tone: 'blue' }),
					q1: point(F, 15, 20, { tone: 'blue' }),
					q2: point(F, 20, 15, { tone: 'blue' }),
					q3: point(F, 25, 10, { tone: 'blue' })
				}
			}
		},
		{
			short: 'Second clue',
			chapter: 'explore',
			title: 'The other receipt is another line',
			body: [
				'The first receipt says $2s + t = 50$, which rearranges to $t = 50 - 2s$. That is a second line, steeper than the first.',
				'A pair that fits <b>both</b> receipts must lie on both lines at once. Drag the point and look for where <b>Fits</b> reaches 2.'
			],
			changes: ['+ equation e2', '+ orange line', '+ draggable point'],
			metrics: { s: '?', t: '?', ok: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						frame: F,
						x: { key: 'ps', min: 0, max: 40, step: 1, value: 30 },
						y: { key: 'pt', min: 0, max: 60, step: 1, value: 40 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const s = Number(v.ps);
				const t = Number(v.pt);
				const ok = (s + t === 35 ? 1 : 0) + (2 * s + t === 50 ? 1 : 0);
				return {
					scene: {
						entities: {
							e1: text(170, 80, '$s + t = 35$', { size: 26, tone: 'blue' }),
							e2: text(170, 140, '$2s + t = 50$', { size: 26, tone: 'accent' }),
							fits: text(170, 260, `fits ${ok} of 2`, {
								size: 24,
								tone: ok === 2 ? 'result' : ok === 1 ? 'ink' : 'muted'
							}),
							hint: text(170, 320, 'Drag the point.', { size: 18, tone: 'muted', bold: false }),
							...samosaGraph(F, true),
							P: point(F, s, t, {
								tone: ok === 2 ? 'result' : 'unknown',
								r: 10,
								label: true,
								labelPos: s > 30 ? 'nw' : 'ne'
							})
						}
					},
					metrics: { s, t, ok }
				};
			}
		},
		{
			short: 'Where they meet',
			chapter: 'predict',
			title: 'Where do the lines cross?',
			body: [
				'The lines cross at one point. That point is the only pair of prices that fits both receipts.'
			],
			revealBody: [
				'They meet at $(15, 20)$: a samosa costs <b>₹15</b> and a tea costs <b>₹20</b>. Check both receipts: $15 + 20 = 35$ ✓ and $30 + 20 = 50$ ✓.'
			],
			changes: ['+ crossing dot (after answer)', '+ check panel'],
			metrics: { s: '?', t: '?', ok: '?' },
			predict: {
				question: 'Where do the lines cross?',
				choices: [
					{
						text: '$(10, 25)$',
						hint: 'It fits $s + t = 35$, but $2 \\times 10 + 25 = 45$, not 50.'
					},
					{ text: '$(15, 20)$', correct: true },
					{ text: '$(20, 15)$', hint: '$2 \\times 20 + 15 = 55$, not 50.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						e1: text(170, 80, '$s + t = 35$', { size: 26, tone: 'blue' }),
						e2: text(170, 140, '$2s + t = 50$', { size: 26, tone: 'accent' }),
						...samosaGraph(F, true, revealed ? 'glow' : 'none'),
						...(revealed
							? {
									p0: panel(30, 200, 290, ['$15 + 20 = 35$ ✓', '$2 \\times 15 + 20 = 50$ ✓'], {
										size: 18
									})
								}
							: {
									q: text(170, 250, 'crossing: $(\\;?\\;, \\;?\\;)$', { size: 22, tone: 'unknown' })
								})
					}
				},
				metrics: revealed ? { s: 15, t: 20, ok: 2 } : { s: '?', t: '?', ok: '?' }
			})
		},
		{
			short: 'Elimination',
			chapter: 'derive',
			title: 'Subtract one receipt from the other',
			body: [
				'Receipt 1 has one samosa more than receipt 2, and everything else is the same. So the extra ₹15 must be <b>the price of that samosa</b>.',
				'In symbols: subtract the equations, left from left and right from right. Equal amounts taken from equal amounts stay equal. $(2s + t) - (s + t) = 50 - 35$, so $s = 15$.'
			],
			callout: {
				kind: 'warn',
				text: 'Subtract every term, on both sides: $2s - s$, $t - t$ and $50 - 35$. Missing one, or a sign, gives a wrong answer.'
			},
			changes: ['~ graph shrinks', '+ receipt icons', '~ matching icons cancel', '+ panel p1'],
			metrics: { s: 15, t: '?', ok: '–' },
			scene: {
				entities: {
					...receipts(70, 100, 180, true),
					res: text(220, 250, '1 samosa = ₹15', { size: 24, tone: 'result' }),
					...samosaGraph(M, false),
					p1: panel(40, 300, 460, P1.slice(0, 2), { highlight: 1 })
				}
			}
		},
		{
			short: 'Back-substitute',
			chapter: 'technique',
			title: 'Now find the tea',
			body: [
				'Put $s = 15$ into either equation. Using $s + t = 35$: $15 + t = 35$, so $t = 20$.',
				'Always <b>check in the other equation</b>: $2 \\times 15 + 20 = 50$ ✓. The algebra and the graph agree.'
			],
			changes: ['+ panel lines'],
			metrics: { s: 15, t: 20, ok: 2 },
			scene: {
				entities: {
					...samosaGraph(M, false, 'glow'),
					p1: panel(40, 90, 460, P1, { highlight: 4 })
				}
			}
		},
		{
			short: 'Make them match',
			chapter: 'technique',
			title: 'When nothing cancels yet',
			body: [
				'Here no term matches. But doubling equation ② gives $6x + 2y = 18$. Doubling both sides keeps it true. Now both have $2y$.',
				'Subtract ① from it: $5x = 10$, so $x = 2$. Then $2 + 2y = 8$ gives $y = 3$. The lines cross at <b>$(2, 3)$</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'If the matching terms have opposite signs, like $+y$ and $-y$, add the equations instead: $y + (-y) = 0$ cancels them.'
			},
			changes: ['− receipts', '+ panel p2', '+ small axes with two lines'],
			metrics: { s: '–', t: '–', ok: 2 },
			scene: {
				entities: {
					p2: panel(
						30,
						50,
						450,
						[
							'① $x + 2y = 8$',
							'② $3x + y = 9$',
							'②×2: $6x + 2y = 18$',
							'②×2 − ①: $5x = 10$',
							'$x = 2$',
							'$2 + 2y = 8$, $y = 3$',
							'Check ②: $6 + 3 = 9$ ✓'
						],
						{ highlight: 3, size: 17, lineH: 40 }
					),
					a2: axes(S, { ystep: 2, xlabel: '$x$', ylabel: '$y$' }),
					m1: line(S, -0.5, 4, { tone: 'blue', label: '①', labelAt: 0.9 }),
					m2: line(S, -3, 9, { tone: 'accent', label: '②', labelAt: 0.05 }),
					X: point(S, 2, 3, { tone: 'result', label: '$(2, 3)$' })
				}
			}
		},
		{
			short: 'Substitution',
			chapter: 'technique',
			title: 'Another way: swap one letter out',
			body: [
				'Back to the samosas. The second receipt, $s + t = 35$, rearranges to $t = 35 - s$. So $t$ and $35 - s$ are the same number: put $35 - s$ in place of $t$ in $2s + t = 50$.',
				'That leaves one unknown: $2s + 35 - s = 50$. Since $2s - s = s$, this is $s + 35 = 50$, so $s = 15$ and $t = 20$. <b>Same answer</b>, by a different road.'
			],
			changes: ['− panel p2', '+ panel p3'],
			metrics: { s: 15, t: 20, ok: 2 },
			scene: {
				entities: {
					p3: panel(
						30,
						90,
						500,
						[
							'From $s + t = 35$: $t = 35 - s$',
							'Into $2s + t = 50$: $2s + 35 - s = 50$',
							'$s + 35 = 50$',
							'$s = 15$, $t = 35 - 15 = 20$'
						],
						{ highlight: 3, size: 17, lineH: 40 }
					),
					...samosaGraph(M, false, 'glow')
				}
			}
		},
		{
			short: 'Not always one answer',
			chapter: 'insight',
			title: 'Parallel lines and the same line',
			body: [
				'Two lines usually cross once. But lines with the same slope and different starting points are parallel and <b>never meet</b>: no pair fits both equations.',
				'And if both equations describe the same line, every point on it works: <b>infinitely many</b> solutions.'
			],
			changes: ['− panels', '+ axes a2', '+ toggle of three cases'],
			metrics: dash,
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Case',
				value: 'A',
				options: [
					{ value: 'A', label: 'A: crossing' },
					{ value: 'B', label: 'B: parallel' },
					{ value: 'C', label: 'C: same line' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = String(v.case) in CASES ? String(v.case) : 'A';
				const c = CASES[k]!;
				const [e1, e2] = EQS[k]!;
				const out: Entities = {
					a2: axes(T, { xlabel: '$x$', ylabel: '$y$' }),
					m1: line(T, c.lines[0][0], c.lines[0][1], { tone: 'blue', width: k === 'C' ? 7 : 3 }),
					m2: line(T, c.lines[1][0], c.lines[1][1], {
						tone: 'accent',
						dashed: k === 'C'
					}),
					e1: text(600, 110, e1, { size: 24, tone: 'blue' }),
					e2: text(600, 170, e2, { size: 24, tone: 'accent' }),
					say: text(600, 260, c.say, { size: 24, tone: k === 'B' ? 'error' : 'result', w: 320 })
				};
				if (c.cross)
					out.X = point(T, c.cross[0], c.cross[1], { tone: 'result', label: '$(2, 3)$' });
				return { scene: { entities: out }, metrics: dash };
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>One equation in two unknowns is a line of possible answers.</li><li>The solution of two equations is <b>where the lines cross</b>.</li><li>Elimination: make one letter match, then subtract the equations.</li><li>Substitution: rearrange one, put it into the other.</li><li>Find both values and check in both equations.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: linear programming, where crossing points of lines become the corners of a region, and the best choice sits at a corner.'
			},
			changes: ['~ summary view'],
			metrics: { s: 15, t: 20, ok: 2 },
			scene: {
				entities: {
					...samosaGraph({ ...F, x: 60, w: 330 }, true, 'glow'),
					p1: panel(430, 100, 350, P1, { size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Solve $x + y = 10$ and $x - y = 4$.',
			choices: [
				{ text: '$x = 3,\\ y = 7$' },
				{ text: '$x = 7,\\ y = 3$', correct: true },
				{ text: '$x = 6,\\ y = 4$' }
			],
			explain:
				'Add the equations: $2x = 14$, so $x = 7$; then $y = 10 - 7 = 3$. Check: $7 - 3 = 4$.'
		},
		{
			kind: 'number',
			question:
				'2 samosas and 1 chai cost ₹50. 1 samosa and 1 chai cost ₹35. How much is one samosa?',
			answer: 15,
			unit: '₹',
			explain: 'Subtract the second receipt from the first: one samosa = $50 - 35 = 15$.'
		},
		{
			kind: 'choice',
			question:
				'Two equations give parallel lines (not the same line). How many solutions are there?',
			choices: [{ text: 'one' }, { text: 'infinitely many' }, { text: 'none', correct: true }],
			explain: 'Parallel lines never cross, so no pair of values fits both equations.'
		}
	]
};

export default lesson;
