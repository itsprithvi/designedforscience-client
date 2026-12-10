import type { Entity, Tone } from '@dfs/engine';
import { bar, counter, group, interval, panel, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/02-fraction-of-a-quantity.md
 * The 20 sweets keep the ids s0…s19 so they slide from the pile into a row,
 * into rings, and back. The 30 students in step 6 are c0…c29.
 */

type Entities = Record<string, Entity>;

const MIX: Tone[] = ['given', 'blue', 'teal', 'result', 'accent'];
const sweet = (i: number, x: number, y: number, o: Partial<Parameters<typeof counter>[2]> = {}) =>
	counter(x, y, { tone: MIX[i % MIX.length], ...o });

/** A loose pile (a sunflower spiral) at the centre. */
function pile(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 20; i++) {
		const r = 21 * Math.sqrt(i + 0.5);
		const a = i * 2.39996;
		out[`s${i}`] = sweet(i, 400 + r * Math.cos(a), 250 + r * Math.sin(a));
	}
	return out;
}

/** All 20 in one row inside one ring. */
function row(): Entities {
	const out: Entities = {
		whole: group(400, 230, 730, 70, { label: '1 whole = 20', labelPos: 'top' })
	};
	for (let i = 0; i < 20; i++) out[`s${i}`] = sweet(i, 400 + (i - 9.5) * 34, 230);
	return out;
}

const RING_X = [105, 295, 485, 675];
const RING_Y = 170;

/** 20 sweets in 4 rings of 5; `take` rings highlighted, the rest faded. */
function rings(take = 0, y = RING_Y): Entities {
	const out: Entities = {};
	RING_X.forEach((cx, g) => {
		const on = g < take;
		const off = take > 0 && !on;
		out[`g${g + 1}`] = group(cx, y, 170, 70, {
			tone: on ? 'result' : 'muted',
			filled: on,
			dashed: off,
			label: '5',
			labelPos: 'bottom'
		});
		for (let i = 0; i < 5; i++) {
			const k = g * 5 + i;
			out[`s${k}`] = sweet(k, cx + (i - 2) * 32, y, { opacity: off ? 0.35 : 1 });
		}
	});
	return out;
}

const STUDENT_GROUP_X = [90, 240, 390, 540, 690];

/** 30 students: one row in one ring, or 5 rings of 6 with `take` highlighted. */
function students(split: boolean, take = 0): Entities {
	const out: Entities = {};
	if (!split) {
		out.ring = group(400, 200, 750, 60, { label: '1 whole = 30' });
		for (let i = 0; i < 30; i++)
			out[`c${i}`] = counter(400 + (i - 14.5) * 24, 200, { r: 10, tone: 'blue' });
		return out;
	}
	STUDENT_GROUP_X.forEach((cx, g) => {
		const on = g < take;
		out[`ring${g}`] = group(cx, 200, 140, 60, {
			tone: on ? 'result' : 'muted',
			filled: on,
			label: '6',
			labelPos: 'bottom'
		});
		for (let i = 0; i < 6; i++)
			out[`c${g * 6 + i}`] = counter(cx + (i - 2.5) * 22, 200, {
				r: 9,
				tone: 'blue',
				opacity: on ? 1 : 0.4
			});
	});
	return out;
}

type Cur = 'inr' | 'usd';
const money = (cur: Cur, n: number) => (cur === 'inr' ? `₹${n}` : `\\$${n}`);

function moneyBar(cur: Cur): Entities {
	return {
		money: bar(100, 150, 600, 5, {
			h: 56,
			shaded: 3,
			tone: 'result',
			label: money(cur, 450),
			partLabels: Array<string>(5).fill(money(cur, 90)),
			below: `$\\frac{3}{5}$ of ${money(cur, 450)} = ${money(cur, 270)}`
		}),
		calc: panel(220, 270, 360, ['$450 \\div 5 = 90$', '$90 \\times 3 = 270$'])
	};
}

const SUMMARY = '$\\frac{3}{4}$ of 20 $= 20 \\div 4 \\times 3 = 15$';

const lesson: LessonInput = {
	id: 'fraction-of-a-quantity',
	title: 'Finding ¾ of 20',
	summary:
		'When the whole is a group of things, a fraction tells you how to split it and how much to take.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['fractions-as-parts'],
	metrics: [
		{ key: 'whole', label: 'Whole' },
		{ key: 'onePart', label: 'One part' },
		{ key: 'answer', label: 'Answer' }
	],
	goals: [
		{ text: 'The whole can be a group, split into equal groups', step: 3 },
		{
			text: 'To find a fraction of an amount: divide by the bottom, multiply by the top',
			step: 5
		},
		{ text: 'Use a bar model for bigger amounts', step: 7 },
		{ text: 'Work backwards from a part to the whole', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What is three quarters of 20 sweets?',
			body: [
				'You have 20 sweets. You promise $\\frac{3}{4}$ of them to your class party.',
				'How many sweets is that? In the last lesson the whole was one chocolate bar. Now the whole is a whole <b>group</b>.'
			],
			changes: ['+ 20 sweets', '+ question'],
			metrics: { whole: '?', onePart: '?', answer: '?' },
			scene: {
				entities: {
					q: text(400, 60, '$\\frac{3}{4}$ of 20 = ?', { size: 34, tone: 'unknown' }),
					...pile()
				}
			}
		},
		{
			short: 'The whole',
			chapter: 'explore',
			title: 'The whole is all 20 sweets',
			body: [
				'The whole does not have to be one object. Here, <b>the whole is all 20 sweets together</b>.',
				'$\\frac{3}{4}$ still means the same thing: cut the whole into 4 equal parts, then take 3 of them.'
			],
			changes: ['~ sweets arranged in a row', '+ ring "1 whole = 20"'],
			metrics: { whole: 20, onePart: '?', answer: '?' },
			scene: {
				entities: {
					q: text(400, 60, '$\\frac{3}{4}$ of 20 = ?', { size: 34, tone: 'unknown' }),
					...row()
				}
			}
		},
		{
			short: 'Four equal groups',
			chapter: 'explore',
			title: 'Split into 4 equal groups',
			body: [
				'The denominator is 4, so share the 20 sweets into <b>4 equal groups</b>. Each group gets $20 \\div 4 = 5$ sweets.',
				'One group is $\\frac{1}{4}$ of 20. So $\\frac{1}{4}$ of 20 is 5.'
			],
			changes: ['~ one ring → 4 rings of 5', '+ panel line 1'],
			metrics: { whole: 20, onePart: 5, answer: '?' },
			scene: {
				entities: {
					...rings(),
					calc: panel(220, 270, 360, ['$20 \\div 4 = 5$', '$5 \\times 3 = 15$', SUMMARY], {
						shown: 1
					})
				}
			}
		},
		{
			short: 'Take three',
			chapter: 'explore',
			title: 'Take 3 of the groups',
			body: [
				'The numerator is 3, so take <b>3 of the 4 groups</b>. That is $5 + 5 + 5 = 15$ sweets.',
				'So $\\frac{3}{4}$ of 20 is 15. The 5 sweets left over are the other $\\frac{1}{4}$.'
			],
			changes: ['~ 3 groups highlighted', '+ panel line 2'],
			metrics: { whole: 20, onePart: 5, answer: 15 },
			scene: {
				entities: {
					...rings(3),
					calc: panel(220, 270, 360, ['$20 \\div 4 = 5$', '$5 \\times 3 = 15$', SUMMARY], {
						shown: 2
					})
				}
			}
		},
		{
			short: 'Why it works',
			chapter: 'derive',
			title: 'Divide by the bottom, multiply by the top',
			body: [
				'Look at what you did. The bottom number told you <b>how many equal groups</b> to make, so you divided by 4. The top number told you <b>how many groups to take</b>, so you multiplied by 3.',
				'This always works, because it is exactly what a fraction means: equal parts, then some of them.'
			],
			callout: { kind: 'concept', text: '$\\frac{a}{b}$ of an amount = amount ÷ $b$ × $a$.' },
			changes: ['+ summary line linked to the picture'],
			metrics: { whole: 20, onePart: 5, answer: 15 },
			scene: {
				entities: {
					div: text(400, 45, '÷ 4: four equal groups', { size: 20, tone: 'accent' }),
					take: interval(RING_X[0]! - 85, RING_X[2]! + 85, RING_Y - 35, {
						style: 'brace',
						tone: 'result',
						label: '× 3: take three groups'
					}),
					...rings(3),
					calc: panel(220, 270, 360, ['$20 \\div 4 = 5$', '$5 \\times 3 = 15$', SUMMARY], {
						highlight: 2
					})
				}
			}
		},
		{
			short: 'Try one',
			chapter: 'predict',
			title: 'What is two fifths of 30?',
			body: [
				'Your turn. There are 30 students and $\\frac{2}{5}$ of them play football.',
				'How many play football? Pick before the groups appear.'
			],
			changes: ['− 20 sweets', '+ 30 counters', '~ question'],
			metrics: { whole: 30, onePart: '?', answer: '?' },
			predict: {
				question: '$\\frac{2}{5}$ of 30 = ?',
				choices: [
					{ text: '12', correct: true },
					{ text: '6', hint: '6 is one fifth. How many fifths do you need?' },
					{ text: '15', hint: '15 is half of 30. Split into 5 groups, not 2.' },
					{ text: '75', hint: 'A part of 30 can’t be more than 30. Divide by 5 first.' }
				]
			},
			scene: {
				entities: {
					q: text(400, 80, '$\\frac{2}{5}$ of 30 = ?', { size: 34, tone: 'unknown' }),
					...students(false)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									q: text(400, 80, '$\\frac{2}{5}$ of 30 = 12', { size: 34, tone: 'result' }),
									...students(true, 2),
									calc: panel(220, 290, 360, ['$30 \\div 5 \\times 2 = 12$'])
								}
							},
							metrics: { whole: 30, onePart: 6, answer: 12 }
						}
					: {}
		},
		{
			short: 'Bigger numbers',
			chapter: 'technique',
			title: 'A bar model for money',
			body: [
				'With big amounts, drawing 450 counters is too slow. Draw a <b>bar</b> instead and let it stand for the whole amount.',
				'To find $\\frac{3}{5}$ of ₹450: cut the bar into 5 equal parts, so each is $450 \\div 5 = 90$. Take 3 parts: $90 \\times 3 = 270$. So $\\frac{3}{5}$ of ₹450 is ₹270. The same works for \\$450.'
			],
			changes: ['− counters', '+ bar model ₹450 in 5 parts'],
			metrics: { whole: 450, onePart: 90, answer: 270 },
			interact: {
				kind: 'toggle',
				key: 'cur',
				label: 'Currency',
				value: 'inr',
				options: [
					{ value: 'inr', label: '₹' },
					{ value: 'usd', label: '\\$' }
				]
			},
			scene: { entities: moneyBar('inr') },
			live: (v) => ({ scene: { entities: moneyBar(v.cur === 'usd' ? 'usd' : 'inr') } })
		},
		{
			short: 'A check',
			chapter: 'insight',
			title: 'Don’t use the numbers the wrong way round',
			body: [
				'A common slip is to divide by the top number and multiply by the bottom. Try it: 20 sweets will not even share into 3 equal groups of whole sweets. Two are left over.',
				'Use a quick check: $\\frac{3}{4}$ is less than 1 whole, so $\\frac{3}{4}$ of 20 must be <b>less than 20</b>. 15 passes the check.'
			],
			callout: {
				kind: 'warn',
				text: 'Bottom number: how many equal groups (divide). Top number: how many groups you take (multiply).'
			},
			changes: ['+ wrong attempt (3 groups, 2 left over)', '+ correct panel'],
			metrics: { whole: 20, onePart: 5, answer: 15 },
			scene: {
				entities: (() => {
					const out: Entities = {
						wrongHead: text(210, 70, '3 groups: 2 left over', { size: 18, tone: 'error' }),
						rightHead: text(600, 70, '4 groups of 5, take 3', { size: 18, tone: 'result' })
					};
					// Wrong: 3 rings of 6 (in 2 rows of 3) and 2 left over.
					[80, 200, 320].forEach((cx, g) => {
						out[`w${g}`] = group(cx, 180, 110, 84, {
							tone: 'muted',
							label: '6',
							labelPos: 'bottom'
						});
						for (let i = 0; i < 6; i++) {
							const k = g * 6 + i;
							out[`s${k}`] = sweet(k, cx + ((i % 3) - 1) * 30, 165 + Math.floor(i / 3) * 30);
						}
					});
					out.s18 = counter(396, 165, { tone: 'error' });
					out.s19 = counter(396, 195, { tone: 'error' });
					// Right: 4 rings of 5 (in columns), 3 highlighted.
					[480, 560, 640, 720].forEach((cx, g) => {
						const on = g < 3;
						out[`r${g}`] = group(cx, 180, 60, 140, {
							tone: on ? 'result' : 'muted',
							filled: on,
							dashed: !on
						});
						for (let i = 0; i < 5; i++)
							out[`t${g * 5 + i}`] = counter(cx, 132 + i * 24, {
								r: 10,
								tone: MIX[(g * 5 + i) % MIX.length],
								opacity: on ? 1 : 0.35
							});
					});
					out.wrong = panel(40, 290, 340, ['$20 \\div 3 \\times 4 = ?$'], { title: 'wrong way' });
					out.right = panel(440, 290, 320, ['$20 \\div 4 \\times 3 = 15$'], {
						title: 'right way',
						highlight: 0
					});
					return out;
				})()
			}
		},
		{
			short: 'Backwards',
			chapter: 'explore',
			title: 'From a part back to the whole',
			body: [
				'Sometimes you know the part, not the whole. “$\\frac{1}{4}$ of a number is 6. What is the number?”',
				'One of 4 equal parts is 6. All 4 parts together are $6 \\times 4 = 24$. So the number is <b>24</b>. Check: $24 \\div 4 = 6$. ✓'
			],
			callout: {
				kind: 'tip',
				text: 'To go back to the whole, find one part, then multiply by how many parts make the whole.'
			},
			changes: ['− counters', '+ bar with one part known', '~ whole ? → 24'],
			metrics: { whole: 24, onePart: 6, answer: 6 },
			scene: {
				entities: {
					mystery: bar(150, 150, 500, 4, {
						h: 56,
						shaded: [0],
						tone: 'result',
						label: '24',
						partLabels: ['6', '6', '6', '6'],
						below: '$\\frac{1}{4}$ of the number is 6'
					}),
					calc: panel(250, 280, 300, ['$6 \\times 4 = 24$', '$24 \\div 4 = 6$ ✓'])
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The whole can be a group or an amount, not only one object.</li><li>Bottom number: split the whole into that many equal groups (divide).</li><li>Top number: take that many groups (multiply).</li><li>Check: a fraction less than 1 gives less than the whole.</li><li>To find the whole from one part: multiply by the number of parts.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: a fraction <b>of a fraction</b>, like $\\frac{1}{2}$ of $\\frac{3}{4}$, which turns into multiplication.'
			},
			metrics: { whole: 20, onePart: 5, answer: 15 },
			scene: {
				entities: {
					...rings(3),
					calc: panel(200, 280, 400, [SUMMARY], { size: 20, lineH: 44 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is $\\frac{3}{8}$ of 40?',
			answer: 15,
			explain: 'Divide by the bottom: $40 \\div 8 = 5$. Multiply by the top: $5 \\times 3 = 15$.'
		},
		{
			kind: 'choice',
			question: 'Priya says $\\frac{2}{3}$ of 12 is 18. What went wrong?',
			choices: [
				{ text: 'Nothing, 18 is right' },
				{ text: 'She divided by 2 and multiplied by 3, the wrong way round', correct: true },
				{ text: 'She forgot to simplify' }
			],
			explain:
				'Divide by the bottom (3) and multiply by the top (2): $12 \\div 3 \\times 2 = 8$. A fraction less than 1 must give less than 12.'
		},
		{
			kind: 'number',
			question: 'A third of Kiran’s pocket money is ₹50. How many rupees is all of it?',
			answer: 150,
			unit: '₹',
			explain: 'One of 3 equal parts is ₹50, so the whole is $3 \\times 50 = 150$.'
		}
	]
};

export default lesson;
