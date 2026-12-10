import type { Entity, Tone } from '@dfs/engine';
import { at, dot, group, jump, numberLine, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/06-multiplying-and-dividing-integers.md
 * The line keeps the id `line`: horizontal for the jumps, then vertical
 * (positive up) for the pattern dots.
 */

type Entities = Record<string, Entity>;

const HY = 380;
const HLINE = { x: 60, y: HY, width: 680, min: -10, max: 10 };
const HX = (v: number) => at(HLINE, v);

/** Vertical line at x 130, −7 (y 415) to 7 (y 23). */
const VX = 130;
const VLINE = { x: VX, y: 415, width: 392, min: -7, max: 7, vertical: true };
const VY = (v: number) => at(VLINE, v);
const vline = (labels?: Record<string, string>) =>
	numberLine({ ...VLINE, step: 1, labels, tone: 'ink' });

/** The two product cards: along the top, or stacked on the right beside the vertical line. */
function cards(c1: string, c2: string, side: boolean, t1: Tone = 'unknown', t2: Tone = 'unknown') {
	const p1 = side ? { x: 665, y: 70, w: 220 } : { x: 220, y: 70, w: 300 };
	const p2 = side ? { x: 665, y: 135, w: 220 } : { x: 580, y: 70, w: 300 };
	return {
		card1: group(p1.x, p1.y, p1.w, 50, { style: 'box', tone: 'muted' }),
		c1: text(p1.x, p1.y, c1, { size: 20, tone: t1 }),
		card2: group(p2.x, p2.y, p2.w, 50, { style: 'box', tone: 'muted' }),
		c2: text(p2.x, p2.y, c2, { size: 20, tone: t2 })
	};
}

/** Dots on the vertical line, with arrows and step labels between neighbours. */
function ladder(prefix: string, values: number[], step: string, tones: Tone[]): Entities {
	const out: Entities = {};
	values.forEach((v, i) => {
		out[`${prefix}${i}`] = dot(VX, VY(v), { tone: tones[i] ?? 'given', r: 8 });
		const next = values[i + 1];
		if (next === undefined) return;
		const dir = Math.sign(VY(next) - VY(v));
		out[`${prefix}a${i}`] = segment(VX + 32, VY(v) + dir * 6, VX + 32, VY(next) - dir * 6, {
			arrow: 'end',
			tone: 'accent',
			width: 2
		});
		out[`${prefix}t${i}`] = text(VX + 58, (VY(v) + VY(next)) / 2, step, {
			size: 16,
			tone: 'accent'
		});
	});
	return out;
}

const PATTERN_A = [
	'$3 \\times 2 = 6$',
	'$2 \\times 2 = 4$',
	'$1 \\times 2 = 2$',
	'$0 \\times 2 = 0$',
	'$(-1) \\times 2 = ?$',
	'$(-2) \\times 2 = ?$',
	'$(-3) \\times 2 = ?$'
];

const patternB = (filled: boolean) =>
	table(
		300,
		100,
		[
			['$(-3) \\times 2 = -6$'],
			['$(-3) \\times 1 = -3$'],
			['$(-3) \\times 0 = 0$'],
			[filled ? '$(-3) \\times (-1) = 3$' : '$(-3) \\times (-1) = ?$'],
			[filled ? '$(-3) \\times (-2) = 6$' : '$(-3) \\times (-2) = ?$']
		],
		{ colW: 240, rowH: 44, header: false, size: 18, highlightRow: filled ? 4 : undefined }
	);

const signTable = (x: number, y: number, small = false, div = false) =>
	small
		? table(
				x,
				y,
				[
					[div ? '× ÷' : '×', '+', '−'],
					['+', '+', '−'],
					['−', '−', '+']
				],
				{ colW: [70, 60, 60], rowH: 44, size: 18 }
			)
		: table(
				x,
				y,
				[
					['×', '+', '−'],
					['+', '$3 \\times 2 = 6$ (+)', '$3 \\times (-2) = -6$ (−)'],
					['−', '$(-3) \\times 2 = -6$ (−)', '$(-3) \\times (-2) = 6$ (+)']
				],
				{ colW: [60, 230, 230], rowH: 70, size: 17 }
			);

const lesson: LessonInput = {
	id: 'multiplying-and-dividing-integers',
	title: 'Why − × − = +',
	summary:
		'Don’t memorise the sign rules. Watch a pattern force a negative times a negative to be positive, then check it with debts.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: [
		'adding-and-subtracting-integers',
		'multiplication-as-repeated-addition',
		'division-as-sharing'
	],
	metrics: [
		{ key: 'a', label: 'First' },
		{ key: 'b', label: 'Second' },
		{ key: 'product', label: 'Answer' }
	],
	goals: [
		{ text: 'Positive × negative is negative, by repeated addition', step: 2 },
		{ text: 'Negative × positive is negative, by a pattern', step: 3 },
		{ text: 'Negative × negative is positive, by a pattern and by debts', step: 6 },
		{ text: 'The same sign rules work for division', step: 8 }
	],
	steps: [
		{
			short: 'Two products',
			chapter: 'problem',
			title: 'What are $3 \\times (-2)$ and $(-3) \\times (-2)$?',
			body: [
				'You know 3 × 2 = 6: three groups of 2. But what happens when one of the numbers is negative? Or both?',
				'The first one we can work out from what multiplying means. The second needs a clever idea. Let’s start.'
			],
			changes: ['+ line −10 to 10', '+ two product cards'],
			metrics: { a: '?', b: '?', product: '?' },
			scene: {
				entities: {
					line: numberLine({ ...HLINE, step: 1 }),
					...cards('$3 \\times (-2) = ?$', '$(-3) \\times (-2) = ?$', false)
				}
			}
		},
		{
			short: 'Three groups of −2',
			chapter: 'explore',
			title: '$3 \\times (-2)$: add −2 three times',
			body: [
				'Multiplication is repeated addition. So 3 × (−2) means three lots of −2: (−2) + (−2) + (−2).',
				'Adding a negative moves you left. Three jumps of 2 to the left, starting at 0, land on <b>−6</b>. Like spending ₹2 a day for 3 days: your money goes down by ₹6.'
			],
			changes: [
				'+ start dot at 0',
				'+ three left jumps of 2',
				'+ end dot at −6',
				'+ panel line',
				'~ card 1 "?" → "−6"'
			],
			metrics: { a: 3, b: -2, product: -6 },
			scene: {
				entities: {
					line: numberLine({ ...HLINE, step: 1 }),
					...cards('$3 \\times (-2) = -6$', '$(-3) \\times (-2) = ?$', false, 'result'),
					...Object.fromEntries(
						[0, 1, 2].map((i) => [
							`j${i}`,
							jump(HX(-2 * i), HX(-2 * i - 2), HY, { height: 40, label: '−2' })
						])
					),
					from: dot(HX(0), HY, { tone: 'given' }),
					to: dot(HX(-6), HY, { tone: 'result' }),
					work: panel(60, 150, 420, ['$3 \\times (-2) = (-2) + (-2) + (-2) = -6$']),
					spend: group(630, 177, 280, 54, { style: 'box', tone: 'muted', dashed: true }),
					spendT: text(630, 177, 'Spend ₹2 a day for 3 days: −₹6', { size: 16 })
				}
			}
		},
		{
			short: 'Negative times positive',
			chapter: 'derive',
			title: '$(-3) \\times 2$: follow the pattern',
			body: [
				'What about (−3) × 2? “Minus three groups” doesn’t mean much. So look at a pattern instead. As the first number goes down by 1, the answer goes <b>down by 2</b> each time: 6, 4, 2, 0.',
				'Keep going below zero. The answers carry on dropping by 2: −2, −4, <b>−6</b>. So (−3) × 2 = −6, the same as 2 × (−3). A positive times a negative, either way round, is <b>negative</b>.'
			],
			changes: [
				'− left jumps',
				'~ line turns vertical',
				'+ pattern table A',
				'+ answer dots stepping down by 2'
			],
			metrics: { a: -3, b: 2, product: -6 },
			scene: {
				entities: {
					line: vline(),
					...cards('$3 \\times (-2) = -6$', '$(-3) \\times (-2) = ?$', true, 'result'),
					patternA: table(
						300,
						40,
						PATTERN_A.map((r) => [r]),
						{ colW: 240, rowH: 46, header: false, size: 18 }
					),
					...ladder('p', [6, 4, 2, 0, -2, -4, -6], '−2', [
						'given',
						'given',
						'given',
						'given',
						'result',
						'result',
						'result'
					])
				}
			}
		},
		{
			short: 'Negative times negative',
			chapter: 'predict',
			title: 'What comes next in this pattern?',
			body: [
				'Now keep the first number at −3 and make the second number go down: 2, 1, 0, −1, −2.',
				'The answers go −6, −3, 0. Each time they go <b>up by 3</b>. What should (−3) × (−1) be?'
			],
			changes: ['− pattern table A', '+ pattern table B', '+ dots at −6, −3, 0 with "+3" arrows'],
			metrics: { a: -3, b: -1, product: '?' },
			predict: {
				question: '$(-3) \\times (-1)$ is…',
				choices: [
					{
						text: '−3',
						hint: 'The answers have been going up by 3 each row. What is 0 + 3?'
					},
					{ text: '3', correct: true },
					{ text: '0', hint: '0 was the row before. The pattern hasn’t stopped.' },
					{ text: '−4', hint: 'Look at how much the answer changes each row: always +3.' }
				]
			},
			scene: {
				entities: {
					line: vline(),
					...cards('$3 \\times (-2) = -6$', '$(-3) \\times (-2) = ?$', true, 'result'),
					patternB: patternB(false),
					...ladder('q', [-6, -3, 0], '+3', ['given', 'given', 'given'])
				}
			}
		},
		{
			short: 'The pattern decides',
			chapter: 'derive',
			title: 'The answers keep climbing past zero',
			body: [
				'The pattern goes up by 3 every row, so it can’t stop at zero. Next comes <b>3</b>, then <b>6</b>.',
				'So (−3) × (−2) = 6. A negative times a negative is <b>positive</b>. Any other answer would break a pattern that works everywhere else.'
			],
			changes: ['+ rows and dots for 3 and 6', '~ card 2 "?" → "6"'],
			metrics: { a: -3, b: -2, product: 6 },
			scene: {
				entities: {
					line: vline(),
					...cards('$3 \\times (-2) = -6$', '$(-3) \\times (-2) = 6$', true, 'result', 'result'),
					patternB: patternB(true),
					...ladder('q', [-6, -3, 0, 3, 6], '+3', ['given', 'given', 'given', 'result', 'result'])
				}
			}
		},
		{
			short: 'Taking away debts',
			chapter: 'prove',
			title: 'Why it makes sense: removing debts',
			body: [
				'Think of a negative first number as “take away that many times”. 3 × (−2) is <b>adding</b> three debts of ₹2: you go down by ₹6.',
				'(−3) × (−2) is <b>taking away</b> three debts of ₹2. If someone cancels three ₹2 debts you owe, you are ₹6 <b>better off</b>. That change is +6.'
			],
			callout: {
				kind: 'insight',
				text: 'Multiplying by a negative flips the answer to the other side of zero. Flip twice, and you are back on the positive side.'
			},
			changes: [
				'− pattern table B',
				'+ money skin',
				'+ three debt notes removed one at a time',
				'~ wallet dot climbs by 2 each time',
				'+ panel lines'
			],
			metrics: { a: -3, b: -2, product: 6 },
			scene: {
				entities: {
					line: vline({ '0': 'nothing' }),
					...ladder('w', [-6, -4, -2, 0], '+2', ['muted', 'muted', 'muted', 'result']),
					wallet: text(VX + 30, VY(0) - 30, 'wallet', { size: 16, anchor: 'start' }),
					...Object.fromEntries(
						[0, 1, 2].flatMap((i): [string, Entity][] => {
							const x = 330 + i * 120;
							return [
								[`n${i}`, group(x, 300, 90, 50, { style: 'box', tone: 'error', filled: true })],
								[`nt${i}`, text(x, 300, '−₹2', { size: 20, tone: 'error' })],
								[`nx${i}`, segment(x - 40, 280, x + 40, 320, { tone: 'muted', width: 3 })]
							];
						})
					),
					work: panel(
						260,
						60,
						510,
						[
							'$3 \\times (-2)$: add 3 debts of ₹2 → −6',
							'$(-3) \\times (-2)$: take away 3 debts of ₹2 → +6'
						],
						{ highlight: 1 }
					)
				}
			}
		},
		{
			short: 'The sign rules',
			chapter: 'technique',
			title: 'All four sign rules, all explained',
			body: [
				'Put the four cases together. <b>Same signs give a positive</b> product. <b>Different signs give a negative</b> product. And you found each of these yourself.',
				'A handy check: count the negative numbers being multiplied. An even count gives a positive answer; an odd count gives a negative one.'
			],
			callout: {
				kind: 'warn',
				text: 'The sign rule is for multiplying and dividing only. When adding, (−2) + (−3) is two steps left, then three more: <b>−5</b>, not 5.'
			},
			changes: ['− money skin', '+ sign table', '+ addition warning card'],
			metrics: { a: -3, b: -2, product: 6 },
			scene: {
				entities: {
					signs: signTable(140, 60),
					second: text(430, 38, 'second number →', { size: 15, tone: 'muted' }),
					first1: text(95, 190, 'first', { size: 15, tone: 'muted' }),
					first2: text(95, 210, 'number', { size: 15, tone: 'muted' }),
					tag1: text(545, 190, 'step 2', { size: 14, tone: 'muted', bold: false }),
					tag2: text(315, 260, 'step 3', { size: 14, tone: 'muted', bold: false }),
					tag3: text(545, 260, 'step 5', { size: 14, tone: 'muted', bold: false }),
					warn: group(400, 350, 380, 70, { style: 'box', tone: 'error' }),
					w1: text(330, 350, '$(-2) + (-3) = 5$ ✗', { size: 22, tone: 'error' }),
					w2: text(520, 350, '→ −5', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Dividing',
			chapter: 'derive',
			title: 'Division follows the same signs',
			body: [
				'Division undoes multiplication. To find −6 ÷ 3, ask: “3 times what makes −6?” You know 3 × (−2) = −6, so −6 ÷ 3 = <b>−2</b>.',
				'To find 6 ÷ (−3), ask: “(−3) times what makes 6?” You know (−3) × (−2) = 6, so the answer is <b>−2</b>. The signs follow the same rule: same signs give positive, different signs give negative.'
			],
			changes: ['− warning card', '+ division fact families', '~ sign table gains "÷"'],
			metrics: { a: 6, b: -3, product: -2 },
			scene: {
				entities: {
					families: panel(
						40,
						60,
						460,
						[
							'$3 \\times (-2) = -6$',
							'→ $-6 \\div 3 = -2$ and $-6 \\div (-2) = 3$',
							'$(-3) \\times (-2) = 6$',
							'→ $6 \\div (-3) = -2$ and $6 \\div (-2) = -3$'
						],
						{ highlight: 3 }
					),
					signs: signTable(540, 60, true, true),
					rule: text(400, 320, 'same signs → +    different signs → −', {
						size: 20,
						tone: 'accent'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Positive × negative: repeated addition of a negative, so <b>negative</b>: 3 × (−2) = −6.</li><li>Negative × positive: the pattern keeps falling, so <b>negative</b>: (−3) × 2 = −6.</li><li>Negative × negative: the pattern keeps rising, so <b>positive</b>: (−3) × (−2) = 6.</li><li>Same signs → positive. Different signs → negative. The same for ÷.</li><li>These rules are for × and ÷ only. (−2) + (−3) = −5.</li></ul>'
			],
			callout: { kind: 'next', text: 'Next: multiplying bigger numbers with area grids.' },
			changes: ['− division panel', '+ recap panel'],
			metrics: { a: -3, b: -2, product: 6 },
			scene: {
				entities: {
					line: vline(),
					...ladder('q', [-6, -3, 0, 3, 6], '+3', ['given', 'given', 'given', 'result', 'result']),
					signs: signTable(230, 60, true, true),
					rules: panel(
						440,
						60,
						340,
						[
							'$3 \\times (-2) = -6$',
							'$(-3) \\times 2 = -6$',
							'$(-3) \\times (-2) = 6$',
							'Same signs → +; different → −',
							'$(-2) + (-3) = -5$'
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
			question: 'Work out $(-24) \\div (-6)$.',
			answer: 4,
			explain: 'Same signs give a positive answer, and $24 \\div 6 = 4$.'
		},
		{
			kind: 'choice',
			question: 'What is $(-2) \\times (-3) \\times (-1)$?',
			choices: [{ text: '6' }, { text: '−6', correct: true }, { text: '−5' }],
			explain: '$(-2) \\times (-3) = 6$, then $6 \\times (-1) = -6$.'
		}
	]
};

export default lesson;
