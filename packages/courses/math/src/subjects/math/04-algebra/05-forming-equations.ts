import type { Entity, Tone } from '@dfs/engine';
import {
	at,
	balance,
	box,
	counter,
	dot,
	group,
	jump,
	numberLine,
	panel,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/05-forming-equations.md
 * The two-stage word machine is drawn from `group` boxes and arrow
 * segments (the kit's `machine` has one stage). On the balance, the loose
 * counters are the balance's own cubes; the two n boxes sit on top of them
 * at the spot the renderer hangs the left pan, and open to show the number
 * tried. There is no glow, so a level balance shows a green "=" and a ✓ line.
 * Teachers and students are plain counters; pens are thin rectangles.
 */

type Entities = Record<string, Entity>;

const SCALE = { x: 400, y: 190, w: 440 };

/** Where the left pan's base is for given weights (same maths as the renderer). */
function leftPanBase(left: number, right: number) {
	const deg = Math.max(-14, Math.min(14, (right - left) * 4));
	const a = (deg * Math.PI) / 180;
	const half = SCALE.w / 2;
	return { x: SCALE.x - half * Math.cos(a), y: SCALE.y - half * Math.sin(a) + 70 };
}

/** Balance with 2n + 5 on the left (two n boxes on 5 cubes) and 17 on the right. */
function asha(n: number | undefined): Entities {
	const left = n === undefined ? 17 : 2 * n + 5;
	const p = leftPanBase(left, 17);
	const by = p.y - 2 - 23 - 24;
	const open = n !== undefined;
	return {
		b1: balance(SCALE.x, SCALE.y, left, 17, {
			w: SCALE.w,
			leftItems: 5,
			rightItems: 17,
			leftLabel: '$2n + 5$',
			rightLabel: '17'
		}),
		bn1: box(p.x - 25, by, '$n$', {
			size: 44,
			tone: 'unknown',
			open,
			content: open ? String(n) : undefined
		}),
		bn2: box(p.x + 25, by, '$n$', {
			size: 44,
			tone: 'unknown',
			open,
			content: open ? String(n) : undefined
		})
	};
}

/** Asha's words in a speech bubble centred at (400, y). */
const bubble = (y: number, size = 24): Entities => ({
	s1: group(400, y, 560, size * 4.2, { style: 'box', tone: 'blue', filled: true }),
	s1a: text(400, y - size * 0.9, 'I think of a number.', { size, bold: false }),
	s1b: text(400, y + size * 0.9, 'I double it, then add 5. I get 17.', { size, bold: false })
});

/** A stage of the word machine: a filled box with the operation in words. */
const stage = (id: string, x: number, y: number, words: string): Entities => ({
	[id]: group(x, y, 140, 64, { style: 'box', tone: 'accent', filled: true }),
	[`${id}t`]: text(x, y, words, { size: 22 })
});

const arrow = (id: string, x1: number, x2: number, y: number, tone: Tone = 'muted') => ({
	[id]: segment(x1, y, x2, y, { arrow: 'end', tone, width: 3 })
});

/** Four pens and a notebook on a shelf, each pen tagged with `tag`. */
function shelf(tag: string, tagTone: Tone = 'ink'): Entities {
	const out: Entities = {
		shelf: segment(50, 220, 390, 220, { width: 5, tone: 'muted' })
	};
	[90, 140, 190, 240].forEach((x, i) => {
		out[`pen${i}`] = rect(x - 7, 130, 14, 88, { tone: 'blue', fill: 0.6 });
		out[`tag${i}`] = text(x, 110, tag, { size: 16, tone: tagTone });
	});
	out.book = rect(285, 120, 80, 98, { tone: 'accent', fill: 0.4, label: '₹20' });
	return out;
}

const NL = { x: 80, y: 250, width: 640, min: 0, max: 15 };

const lesson: LessonInput = {
	id: 'forming-equations',
	title: 'Turning words into equations',
	summary: 'Translate a word puzzle, phrase by phrase, into a balance that maths can solve.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['variables-and-expressions'],
	metrics: [
		{ key: 'n', label: 'Guess' },
		{ key: 'left', label: 'Left pan' },
		{ key: 'right', label: 'Right pan' }
	],
	goals: [
		{ text: 'Name the unknown with a variable and say what it stands for', step: 2 },
		{ text: 'An equation says two expressions are equal, like a level balance', step: 4 },
		{ text: 'Translate phrases like "more than", "less than" and "times as many"', step: 6 },
		{ text: 'Test a translation with a small number', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Can you write this puzzle in maths?',
			body: [
				'Asha says: "I think of a number. I double it, then add 5. I get 17."',
				'Before finding her number, we need to <b>write the puzzle in maths</b>. How?'
			],
			changes: ['+ speech bubble', '+ question'],
			metrics: { n: '?', left: '?', right: '?' },
			scene: {
				entities: {
					...bubble(140),
					q: text(400, 330, 'In maths: ?', { size: 34, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Name it',
			chapter: 'explore',
			title: 'Give the unknown a name',
			body: [
				'The unknown is Asha’s number. Put it in a box and call it $n$.',
				'Always write down <b>what your letter stands for</b>, in a full sentence: "Let $n$ be Asha’s number." If there are units, include them, like "$n$ cm".'
			],
			changes: ['+ box n', '+ key sentence'],
			metrics: { n: '?', left: '?', right: '?' },
			scene: {
				entities: {
					...bubble(120),
					arr: segment(462, 176, 462, 226, { arrow: 'end', tone: 'unknown', width: 2.5 }),
					bn1: box(462, 262, '$n$', { size: 60, tone: 'unknown' }),
					key: text(400, 350, 'Let $n$ = Asha’s number', { size: 28 }),
					q: text(400, 405, 'In maths: ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Build it',
			chapter: 'technique',
			title: 'Follow the words one phrase at a time',
			body: [
				'Read the words in order. "A number": $n$. "Double it": $2n$. "Then add 5": $2n + 5$.',
				'"I get 17" says the result equals 17. So the puzzle is <b>$2n + 5 = 17$</b>.'
			],
			changes: ['+ machine m1', '~ q → 2n + 5 = 17'],
			metrics: { n: '?', left: '$2n + 5$', right: 17 },
			scene: {
				entities: {
					...bubble(70, 20),
					bn1: box(90, 210, '$n$', { size: 56, tone: 'unknown' }),
					...arrow('a1', 126, 182, 210),
					...stage('m1', 260, 210, 'double'),
					...arrow('a2', 338, 422, 210),
					...stage('m2', 500, 210, 'add 5'),
					...arrow('a3', 578, 650, 210),
					out: text(705, 210, '17', { size: 34, tone: 'result' }),
					x0: text(90, 280, '$n$', { size: 26 }),
					x1: text(260, 280, '$2n$', { size: 26 }),
					x2: text(500, 280, '$2n + 5$', { size: 26 }),
					x3: text(705, 280, '$= 17$', { size: 26 }),
					q: text(400, 375, '$2n + 5 = 17$', { size: 38, tone: 'result' })
				}
			}
		},
		{
			short: 'Equation',
			chapter: 'insight',
			title: 'An equation is a balance',
			body: [
				'An <b>equation</b> says two expressions are equal. Think of a balance: the left pan holds $2n + 5$, the right pan holds 17.',
				'The equation is only true when the pans are level. Try numbers in the box. Only $n = 6$ balances: $2 \\times 6 + 5 = 17$.'
			],
			callout: {
				kind: 'concept',
				text: '$2n + 5$ is an expression (a recipe). $2n + 5 = 17$ is an equation (a statement that can be true or false).'
			},
			changes: ['+ balance b1', '+ slider'],
			metrics: { n: 3, left: 11, right: 17 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Try a number', min: 0, max: 10, value: 3 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Number(v.n);
				const left = 2 * n + 5;
				const ok = left === 17;
				return {
					scene: {
						entities: {
							q: text(400, 40, '$2n + 5 = 17$', { size: 28 }),
							...asha(n),
							st: text(
								400,
								405,
								`$2 \\times ${n} + 5 = ${left}$ ${ok ? '$= 17$ ✓' : `$\\ne 17$`}`,
								{ size: 24, tone: ok ? 'result' : 'error' }
							)
						}
					},
					metrics: { n, left, right: 17 }
				};
			}
		},
		{
			short: 'Careful words',
			chapter: 'predict',
			title: '"5 times as many students as teachers"',
			body: [
				'A school has 5 times as many students as teachers. Let $s$ be the number of students and $t$ the number of teachers.',
				'Which equation is right? Think it through.'
			],
			callout: {
				kind: 'warn',
				text: 'Test with a small number. If there are 2 teachers, there are 10 students. $s = 5t$ gives $10 = 5 \\times 2$ ✓. $5s = t$ would give 50 = 2 ✗.'
			},
			changes: ['− balance', '+ teacher and student groups (after answer)', '+ q'],
			metrics: { n: '–', left: '–', right: '–' },
			predict: {
				question: 'Which equation says there are 5 times as many students as teachers?',
				choices: [
					{
						text: '$5s = t$',
						hint: 'Try 2 teachers. Then $5s = 2$ would mean fewer students than teachers.'
					},
					{ text: '$s = 5t$', correct: true },
					{
						text: '$s + 5 = t$',
						hint: '"Times as many" means multiply, and there are more students, not more teachers.'
					}
				]
			},
			scene: {
				entities: {
					q: text(400, 80, '$s$ = students, $t$ = teachers. Which equation?', { size: 26 })
				}
			},
			live: ({ revealed }) => {
				if (!revealed) return {};
				const out: Entities = {
					q: text(400, 80, '$s$ = students, $t$ = teachers. Which equation?', { size: 26 }),
					g1: group(200, 240, 180, 130, { style: 'ring', tone: 'blue', label: 'teachers' }),
					g2: group(530, 240, 340, 150, { style: 'ring', tone: 'given', label: 'students' }),
					eq: text(400, 380, '$s = 5t$: $10 = 5 \\times 2$ ✓', { size: 28, tone: 'result' })
				};
				out.t0 = counter(170, 240, { r: 18, tone: 'blue' });
				out.t1 = counter(230, 240, { r: 18, tone: 'blue' });
				for (let i = 0; i < 10; i++)
					out[`s${i}`] = counter(430 + (i % 5) * 50, 215 + Math.floor(i / 5) * 50, {
						r: 14,
						tone: 'given'
					});
				return { scene: { entities: out }, metrics: { n: '–', left: '–', right: '–' } };
			}
		},
		{
			short: 'Word list',
			chapter: 'technique',
			title: 'Common phrases and their symbols',
			body: [
				'Many words point to the same symbol. Here are the common ones.',
				'Use the table as a guide, not a rule to memorise. <b>Always ask what the sentence means</b>, then check with a number.'
			],
			changes: ['− groups', '+ table t1'],
			metrics: { n: '–', left: '–', right: '–' },
			scene: {
				entities: {
					t1: table(
						100,
						95,
						[
							['is, equals, gives, makes', '$=$'],
							['more than, plus, increased by, total', '$+$'],
							['less than, minus, decreased by, difference', '$-$'],
							['times, twice, double, product, of', '$\\times$'],
							['shared equally, divided by, half of', '$\\div$']
						],
						{ colW: [480, 120], rowH: 52, size: 20, header: false }
					)
				}
			}
		},
		{
			short: 'Order matters',
			chapter: 'prove',
			title: 'Why "5 less than $n$" is $n - 5$',
			body: [
				'"5 less than $n$" means start at $n$ and go down 5. Test with $n = 12$: 5 less than 12 is 7.',
				'$12 - 5 = 7$ matches. $5 - 12$ would start at 5 and go down 12, far below 7, so it does not match. So "5 less than $n$" is <b>$n - 5$</b>. The test number told us which order is right.'
			],
			changes: ['− table', '+ number line', '+ jump', '+ test rows'],
			metrics: { n: 12, left: 7, right: 7 },
			scene: {
				entities: {
					l1: numberLine(NL),
					j1: jump(at(NL, 12), at(NL, 7), NL.y, { height: 90, label: '5 less', tone: 'accent' }),
					d1: dot(at(NL, 12), NL.y, { tone: 'given' }),
					d1l: text(at(NL, 12), NL.y + 58, '$n = 12$', { size: 20, tone: 'given' }),
					d2: dot(at(NL, 7), NL.y, { tone: 'result' }),
					r1: text(400, 350, '$n - 5 = 12 - 5 = 7$ ✓', { size: 26, tone: 'result' }),
					r2: text(400, 400, '$5 - n = 5 - 12$: goes below 0, not 7 ✗', {
						size: 22,
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'A real one',
			chapter: 'technique',
			title: 'Pens and a notebook',
			body: [
				'Four pens and a ₹20 notebook cost ₹100 altogether. All the pens cost the same.',
				'Let $p$ be the price of one pen in rupees. Four pens cost $4p$, add the notebook: $4p + 20$. That equals the bill: <b>$4p + 20 = 100$</b>.'
			],
			changes: ['− number line', '+ shop shelf', '+ panel p1'],
			metrics: { n: '–', left: '$4p + 20$', right: 100 },
			scene: {
				entities: {
					...shelf('₹$p$'),
					bill: text(220, 290, 'Total ₹100', { size: 28 }),
					p1: panel(
						410,
						100,
						370,
						[
							'Let $p$ = price of one pen in ₹',
							'4 pens: $4p$',
							'plus notebook: $4p + 20$',
							'$4p + 20 = 100$'
						],
						{ size: 19, lineH: 42, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Start with "Let $n$ be …" and say what the letter means.</li><li>Translate <b>phrase by phrase</b>, in order.</li><li>An equation says two sides are equal, like a level balance.</li><li>"5 less than $n$" is $n - 5$; "5 times as many $s$ as $t$" is $s = 5t$.</li><li><b>Test with a small number</b> to catch mistakes.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: find the number in the box by keeping the balance level.'
			},
			changes: ['~ summary view'],
			metrics: { n: 6, left: 17, right: 17 },
			scene: {
				entities: {
					key: text(400, 50, 'Let $n$ = Asha’s number', { size: 28 }),
					...asha(undefined)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which equation says “7 less than twice a number $n$ is 15”?',
			choices: [
				{ text: '$7 - 2n = 15$' },
				{ text: '$2n - 7 = 15$', correct: true },
				{ text: '$2(n - 7) = 15$' }
			],
			explain: '“Twice $n$” is $2n$, and “7 less than” it means take 7 away from it: $2n - 7$.'
		},
		{
			kind: 'choice',
			question:
				'A notebook costs ₹20 more than a pen, which costs $p$ rupees. 3 pens and 1 notebook cost ₹80. Which equation fits?',
			choices: [
				{ text: '$3p + 20 = 80$' },
				{ text: '$3(p + 20) = 80$' },
				{ text: '$3p + p + 20 = 80$', correct: true }
			],
			explain:
				'The notebook costs $p + 20$, and the three pens cost $3p$. Together: $3p + (p + 20) = 80$.'
		}
	]
};

export default lesson;
