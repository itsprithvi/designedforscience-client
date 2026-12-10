import type { Entity, Tone } from '@dfs/engine';
import {
	at,
	circle,
	dot,
	group,
	jump,
	numberLine,
	panel,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/05-adding-and-subtracting-integers.md
 * One −10…10 line along the bottom; walks are unit hops j0, j1, … above it.
 */

type Entities = Record<string, Entity>;

const Y = 380;
const LINE = { x: 60, y: Y, width: 680, min: -10, max: 10 };
const X = (v: number) => at(LINE, v);
const line = (labels?: Record<string, string>) => ({
	line: numberLine({ ...LINE, step: 1, labels })
});

/** A walk of unit hops from `from` to `to`, numbered 1, 2, 3, … unless `numbered` is false. */
function walk(from: number, to: number, o: { numbered?: boolean; glow?: number } = {}): Entities {
	const out: Entities = {};
	const dir = Math.sign(to - from);
	const n = Math.abs(to - from);
	for (let i = 0; i < n; i++) {
		const a = from + i * dir;
		out[`j${i}`] = jump(X(a), X(a + dir), Y, {
			height: 28,
			tone: (i === o.glow ? 'accent' : 'result') as Tone,
			label: o.numbered === false ? undefined : String(i + 1)
		});
	}
	return out;
}

const ends = (from: number, to: number): Entities => ({
	from: dot(X(from), Y, { tone: 'given' }),
	to: dot(X(to), Y, { tone: 'result' })
});

/** The two puzzle cards along the top. */
function cards(first: string, second: string, t1: Tone = 'unknown', t2: Tone = 'unknown') {
	return {
		card1: group(220, 70, 380, 60, { style: 'box', tone: 'muted' }),
		thermo: segment(55, 52, 55, 80, { tone: 'error', width: 5 }),
		bulb: circle(55, 86, 7, { tone: 'error', filled: true }),
		c1: text(235, 70, first, { size: 18, tone: t1 }),
		card2: group(610, 70, 300, 60, { style: 'box', tone: 'muted' }),
		c2: text(610, 70, second, { size: 24, tone: t2 })
	};
}

const CASES: Record<string, { start: number; move: number; label: string; row: number }> = {
	a: { start: 2, move: -6, label: '−6', row: 0 },
	b: { start: 5, move: 2, label: '+2', row: 1 },
	c: { start: -3, move: -4, label: '−4', row: 2 },
	d: { start: -1, move: 5, label: '+5', row: 3 }
};

const lesson: LessonInput = {
	id: 'adding-and-subtracting-integers',
	title: 'Walking left and right with integers',
	summary:
		'Adding and subtracting integers is walking on the number line. Find out, from patterns, why taking away a negative moves you right.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['negative-numbers'],
	metrics: [
		{ key: 'start', label: 'Start' },
		{ key: 'move', label: 'Move' },
		{ key: 'end', label: 'End' }
	],
	goals: [
		{
			text: 'Adding a positive moves right; subtracting a positive moves left, even past 0',
			step: 3
		},
		{ text: 'Adding a negative moves left', step: 4 },
		{ text: 'Subtracting a negative moves right, and why', step: 6 },
		{ text: 'Subtracting a number is the same as adding its opposite', step: 8 }
	],
	steps: [
		{
			short: 'Two puzzles',
			chapter: 'problem',
			title: 'What are $-3 + 5$ and $5 - (-2)$?',
			body: [
				'At dawn the temperature is −3 °C. By noon it’s 5 degrees warmer. What is it at noon?',
				'And a stranger one: 5 − (−2). Taking away a negative number? By the end of this lesson, both will make sense.'
			],
			callout: {
				kind: 'tip',
				text: 'We put a negative number in brackets, like (−2), when it comes after a + or − sign. That keeps the two signs from running together.'
			},
			changes: ['+ line −10 to 10', '+ two puzzle cards'],
			metrics: { start: '?', move: '?', end: '?' },
			scene: {
				entities: {
					...line(),
					...cards('−3 °C, then 5 degrees warmer: ? °C', '$5 - (-2) = ?$')
				}
			}
		},
		{
			short: 'Adding a positive',
			chapter: 'explore',
			title: 'Adding a positive: walk right',
			body: [
				'You already know adding a positive number means moving <b>right</b>. That still works when you start below zero.',
				'Start at −3 and take 5 steps right: −2, −1, 0, 1, 2. You cross zero on the way. At noon it’s <b>2 °C</b>. So −3 + 5 = 2.'
			],
			changes: ['+ start dot at −3', '+ 5-hop jump right', '+ end dot at 2', '~ card 1 "?" → "2"'],
			metrics: { start: -3, move: '+5', end: 2 },
			scene: {
				entities: {
					...line(),
					...cards('$-3 + 5 = 2$ °C', '$5 - (-2) = ?$', 'result'),
					...walk(-3, 2, { glow: 2 }),
					...ends(-3, 2)
				}
			}
		},
		{
			short: 'Subtracting a positive',
			chapter: 'explore',
			title: 'Subtracting a positive: walk left, even past zero',
			body: [
				'Subtracting a positive number means moving <b>left</b>. Start at 2 and take away 6: six steps left, through 0, to <b>−4</b>. So 2 − 6 = −4.',
				'Remember 3 − 9, which had no answer with counting numbers alone? Now it does: start at 3, walk 9 steps left, and you land on −6.'
			],
			changes: [
				'− walk from −3',
				'+ dot at 2',
				'+ 6-hop jump left',
				'+ end dot at −4',
				'+ note "3 − 9 = −6"'
			],
			metrics: { start: 2, move: -6, end: -4 },
			scene: {
				entities: {
					...line(),
					...cards('$-3 + 5 = 2$ °C', '$5 - (-2) = ?$', 'result'),
					...walk(2, -4),
					...ends(2, -4),
					work: panel(100, 160, 280, ['$2 - 6 = -4$']),
					note: group(590, 190, 240, 60, { style: 'box', tone: 'muted', dashed: true }),
					noteT: text(590, 190, '$3 - 9 = -6$', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Adding a negative',
			chapter: 'predict',
			title: 'What happens when you add a negative?',
			body: [
				'You have ₹4. Then someone adds a <b>debt</b> of ₹6 to your account: you now owe ₹6 too. Adding a debt is adding −6. Are you richer or poorer?'
			],
			revealBody: [
				'Poorer. Use your ₹4 to pay part of the debt, and you still owe ₹2. So 4 + (−6) = <b>−2</b>. On the line, <b>adding a negative moves you left</b>, the same as subtracting the positive: 4 + (−6) = 4 − 6.'
			],
			changes: [
				'− previous jump',
				'+ money skin',
				'+ wallet dot at 4',
				'+ debt note −₹6',
				'~ (after you answer) 6-hop jump left to −2'
			],
			metrics: { start: 4, move: '+(−6)', end: '?' },
			predict: {
				question: '$4 + (-6)$ is…',
				choices: [
					{ text: '10', hint: 'Adding a debt doesn’t give you more money.' },
					{ text: '−2', correct: true },
					{
						text: '2',
						hint: 'You pay ₹4 of a ₹6 debt. Do you have money, or do you still owe?'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const skin: Entities = {
					...line({ '0': 'nothing' }),
					...cards('$-3 + 5 = 2$ °C', '$5 - (-2) = ?$', 'result'),
					have: text(700, 300, 'rupees you have →', { size: 15, tone: 'result', anchor: 'end' }),
					owe: text(100, 300, '← rupees you owe', { size: 15, tone: 'error', anchor: 'start' }),
					from: dot(X(4), Y, { tone: 'given', label: revealed ? undefined : '₹4' }),
					debt: group(X(4), 190, 90, 44, { style: 'box', tone: 'error', filled: true }),
					debtT: text(X(4), 190, '−₹6', { size: 22, tone: 'error' })
				};
				if (!revealed)
					return {
						scene: {
							entities: {
								...skin,
								arrow: segment(X(4), 215, X(4), 340, { arrow: 'end', tone: 'error' }),
								eq: text(240, 190, '$4 + (-6) = ?$', { size: 30, tone: 'unknown' })
							}
						}
					};
				return {
					scene: {
						entities: {
							...skin,
							...walk(4, -2),
							to: dot(X(-2), Y, { tone: 'result' }),
							eq: text(240, 190, '$4 + (-6) = -2$', { size: 30, tone: 'result' })
						}
					},
					metrics: { start: 4, move: '+(−6)', end: -2 }
				};
			}
		},
		{
			short: 'Subtracting a negative',
			chapter: 'derive',
			title: 'A pattern shows what $5 - (-2)$ must be',
			body: [
				'Look down this list. Each time, you take away <b>one less</b> than the line before. So each time, the answer goes <b>up by 1</b>: 2, 3, 4, 5.',
				'Keep the pattern going. After 0 comes −1: taking away −1 is taking away one less than 0, so the answer must go up again, to <b>6</b>. Then 5 − (−2) = <b>7</b>. Subtracting a negative moves you <b>right</b>.'
			],
			changes: [
				'− money skin',
				'+ pattern table',
				'+ answer dots marching right',
				'~ card 2 "?" → "7"'
			],
			metrics: { start: 5, move: '−(−2)', end: 7 },
			scene: {
				entities: {
					...line(),
					...cards('$-3 + 5 = 2$ °C', '$5 - (-2) = 7$', 'result', 'result'),
					pattern: table(
						290,
						120,
						[
							['$5 - 3 = 2$'],
							['$5 - 2 = 3$'],
							['$5 - 1 = 4$'],
							['$5 - 0 = 5$'],
							['$5 - (-1) = ?$'],
							['$5 - (-2) = ?$']
						],
						{ colW: 220, rowH: 34, header: false, size: 18 }
					),
					down1: segment(272, 125, 272, 315, { arrow: 'end', tone: 'accent' }),
					down1T: text(262, 220, 'take away 1 less', {
						size: 15,
						tone: 'accent',
						anchor: 'end'
					}),
					down2: segment(528, 125, 528, 315, { arrow: 'end', tone: 'result' }),
					down2T: text(540, 220, 'answer goes up by 1', {
						size: 15,
						tone: 'result',
						anchor: 'start'
					}),
					...Object.fromEntries(
						[2, 3, 4, 5, 6, 7].map((v) => [
							`a${v}`,
							dot(X(v), Y, {
								tone: v > 5 ? 'result' : 'given',
								label: v > 5 ? String(v) : undefined
							})
						])
					)
				}
			}
		},
		{
			short: 'Check it another way',
			chapter: 'prove',
			title: 'Why it must be 7: subtraction undoes addition',
			body: [
				'Here’s a second reason. Subtraction undoes addition. 5 − (−2) asks: “what must I add to −2 to get 5?”',
				'Walk from −2 to 5: that’s <b>7 steps right</b>. So −2 + 7 = 5, which means 5 − (−2) = 7. Two different reasons, the same answer. That’s how you know it’s true.'
			],
			callout: {
				kind: 'insight',
				text: 'Subtracting a negative is the same as adding a positive: 5 − (−2) = 5 + 2. Removing a debt of ₹2 leaves you ₹2 better off.'
			},
			changes: ['− pattern table', '+ dots at −2 and 5', '+ 7-hop jump', '+ panel lines'],
			metrics: { start: 5, move: '−(−2)', end: 7 },
			scene: {
				entities: {
					...line(),
					...cards('$-3 + 5 = 2$ °C', '$5 - (-2) = 7$', 'result', 'result'),
					...walk(-2, 5, { numbered: false }),
					...ends(-2, 5),
					plus7: text(X(1.5), 330, '+7', { size: 22, tone: 'result' }),
					work: panel(250, 150, 300, ['$-2 + 7 = 5$', 'so $5 - (-2) = 7$'])
				}
			}
		},
		{
			short: 'The two-minus trap',
			chapter: 'insight',
			title: '$-3 - 4$ is not 7',
			body: [
				'A common mistake: seeing two minus signs in −3 − 4 and thinking “two minuses make a plus”, then writing 7 (or 1).',
				'But here, nothing negative is being <b>taken away</b>. You start at −3 and take away 4, a positive number. So walk 4 steps <b>left</b>: −4, −5, −6, −7. The answer is <b>−7</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Only subtracting a negative, like − (−4), turns into adding. A minus sign in front of the first number, as in −3, only says where you start.'
			},
			changes: ['− previous jump', '+ wrong card', '+ walk from −3 to −7'],
			metrics: { start: -3, move: -4, end: -7 },
			scene: {
				entities: {
					...line(),
					wrong: group(210, 150, 340, 150, { style: 'box', tone: 'error' }),
					w1: text(210, 125, '$-3 - 4 = 7$ ✗', { size: 30, tone: 'error' }),
					w2: text(210, 180, '(“two minuses make a plus”)', { size: 16, tone: 'error' }),
					right: group(590, 150, 340, 150, { style: 'box', tone: 'result' }),
					r1: text(590, 150, '$-3 - 4 = -7$', { size: 30, tone: 'result' }),
					...walk(-3, -7),
					...ends(-3, -7)
				}
			}
		},
		{
			short: 'One rule for subtraction',
			chapter: 'technique',
			title: 'Subtracting = adding the opposite',
			body: [
				'Every example fits one rule: <b>subtracting a number is the same as adding its opposite</b>. Taking away 6 is the same walk as adding −6. Taking away −2 is the same walk as adding 2.',
				'So any subtraction can be turned into an addition, and then you walk: positive moves right, negative moves left.'
			],
			changes: ['− cards', '+ two-column panel', '+ toggle between the four walks'],
			metrics: { start: -1, move: '+5', end: 4 },
			interact: {
				kind: 'toggle',
				key: 'walk',
				label: 'Walk',
				value: 'd',
				options: [
					{ value: 'a', label: '$2 - 6$' },
					{ value: 'b', label: '$5 - (-2)$' },
					{ value: 'c', label: '$-3 - 4$' },
					{ value: 'd', label: '$-1 - (-5)$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = CASES[String(v.walk)] ?? CASES.d!;
				const end = c.start + c.move;
				return {
					scene: {
						entities: {
							...line(),
							rules: panel(
								150,
								40,
								500,
								[
									'$2 - 6 \\;\\leftrightarrow\\; 2 + (-6) = -4$',
									'$5 - (-2) \\;\\leftrightarrow\\; 5 + 2 = 7$',
									'$-3 - 4 \\;\\leftrightarrow\\; -3 + (-4) = -7$',
									'$-1 - (-5) \\;\\leftrightarrow\\; -1 + 5 = 4$'
								],
								{ highlight: c.row }
							),
							...walk(c.start, end),
							...ends(c.start, end)
						}
					},
					metrics: { start: c.start, move: c.label, end }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Adding a <b>positive</b>: move <b>right</b>. Adding a <b>negative</b>: move <b>left</b>.</li><li>Subtracting a <b>positive</b>: move <b>left</b>, past zero if needed: 2 − 6 = −4.</li><li>Subtracting a <b>negative</b>: move <b>right</b>: 5 − (−2) = 7. The pattern and “subtraction undoes addition” both show it.</li><li>Subtracting a number = adding its opposite.</li><li>−3 − 4 = −7: “two minuses make a plus” only applies to − (−…).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: multiplying and dividing with negatives, and why − × − = +.'
			},
			changes: ['− toggle', '+ recap panel'],
			metrics: { start: 5, move: '−(−2)', end: 7 },
			scene: {
				entities: {
					...line(),
					...walk(5, 7),
					...ends(5, 7),
					rules: panel(
						150,
						40,
						500,
						[
							'Add a positive: right. Add a negative: left',
							'Subtract a positive: left ($2 - 6 = -4$)',
							'Subtract a negative: right ($5 - (-2) = 7$)',
							'$a - b = a + (\\text{opposite of } b)$',
							'$-3 - 4 = -7$, not 7'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Work out $-3 - (-8)$.',
			answer: 5,
			explain: 'Subtracting −8 is the same as adding 8: $-3 + 8 = 5$.'
		},
		{
			kind: 'choice',
			question: 'In Shimla it is −2 °C at dawn and the temperature rises by 7 °C. What is it now?',
			choices: [{ text: '−9 °C' }, { text: '9 °C' }, { text: '5 °C', correct: true }],
			explain: 'Start at −2 and move 7 steps right: −1, 0, 1, 2, 3, 4, 5.'
		},
		{
			kind: 'choice',
			question: 'Which is the same as $6 - (-4)$?',
			choices: [{ text: '6 − 4' }, { text: '6 + 4', correct: true }, { text: '−6 + 4' }],
			explain:
				'Subtracting a number is the same as adding its opposite, and the opposite of −4 is 4.'
		}
	]
};

export default lesson;
