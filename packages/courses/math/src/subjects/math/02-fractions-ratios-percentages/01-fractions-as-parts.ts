import type { Entity } from '@dfs/engine';
import { at, bar, counter, dot, group, numberLine, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/01-fractions-as-parts.md
 * The chocolate bar keeps the id `choc` and the friends `f1`…`f4`, so they
 * stay put (or slide) between steps.
 */

type Entities = Record<string, Entity>;

const fr = (a: number | string, b: number | string) => `$\\frac{${a}}{${b}}$`;

/** Number-line label key, matching the kit's rounding of tick values. */
const key = (v: number) => String(Math.round(v * 1e9) / 1e9);

/** Bar geometry for steps 1–5. */
const BX = 100;
const BY = 110;
const BW = 440;
const BH = 60;

function friends(y = 380, tone: 'blue' | 'result' = 'blue'): Entities {
	const out: Entities = {};
	[220, 290, 360, 430].forEach((x, i) => {
		out[`f${i + 1}`] = counter(x, y, { r: 20, tone, text: String(i + 1) });
	});
	return out;
}

const choc = (o: Parameters<typeof bar>[4] = {}, parts = 4) =>
	bar(BX, BY, BW, parts, { h: BH, tone: 'given', below: '1 bar', ...o });

/** Step 3: equal or unequal cuts. */
function cuts(mode: string): Entities {
	const unequal = mode === 'unequal';
	return {
		choc: choc(unequal ? { widths: [4, 3, 2, 1] } : {}),
		bad: bar(BX, 230, BW, 4, { h: BH, tone: 'given', widths: [4, 3, 2, 1] }),
		tag: text(660, BY + BH / 2, unequal ? 'not quarters' : 'quarters', {
			size: 22,
			tone: unequal ? 'error' : 'result'
		}),
		...friends()
	};
}

/** Step 5: n of 4 parts shaded. */
function taken(n: number): Entities {
	const badge = n === 4 ? '= 1 whole' : n === 0 ? '= 0' : undefined;
	return {
		choc: choc({ shaded: n }),
		frac: text(620, BY + BH / 2, fr(n, 4), { size: 44, tone: 'result' }),
		...(badge ? { badge: text(620, 220, badge, { size: 22, tone: 'accent' }) } : {}),
		...friends()
	};
}

/** Fraction wall rows for step 7. */
function wall(): Entities {
	const out: Entities = {};
	const x = 160;
	const w = 480;
	const h = 50;
	const ys = [40, 115, 190, 265, 340];
	[2, 3, 4, 5, 6].forEach((n, i) => {
		const y = ys[i]!;
		out[`w${n}`] = bar(x, y, w, n, {
			h,
			shaded: 1,
			tone: 'given',
			partLabels: [fr(1, n)]
		});
		if (i < 4) {
			const next = ys[i + 1]!;
			out[`g${n}`] = segment(x + w / n, y + h, x + w / (n + 1), next, {
				dashed: true,
				tone: 'accent',
				width: 2
			});
		}
	});
	return out;
}

const LINE = numberLine({
	x: 160,
	y: 300,
	width: 480,
	min: 0,
	max: 1,
	step: 0.25,
	labels: { [key(0.25)]: fr(1, 4), [key(0.5)]: fr(2, 4), [key(0.75)]: fr(3, 4) }
});

const lesson: LessonInput = {
	id: 'fractions-as-parts',
	title: 'Fractions as parts of a whole',
	summary:
		'Cut one thing into equal parts and discover a new kind of number that lives between 0 and 1.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['division-as-sharing', 'the-number-line'],
	metrics: [
		{ key: 'parts', label: 'Equal parts' },
		{ key: 'taken', label: 'Taken' },
		{ key: 'frac', label: 'Fraction' }
	],
	goals: [
		{ text: 'A fraction counts <b>equal</b> parts of one whole', step: 4 },
		{
			text: 'The bottom number says how many equal parts; the top says how many we take',
			step: 5
		},
		{ text: 'More equal parts means each part is smaller', step: 7 },
		{ text: 'A fraction is a number with its own place on the number line', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'One bar, four friends. How much each?',
			body: [
				'Four friends share one chocolate bar. They want it to be fair: everyone gets exactly the same amount.',
				'Each friend gets less than 1 whole bar, but more than 0. So what number is it? None of 0, 1, 2, 3… fits. We need a new kind of number.'
			],
			changes: ['+ bar', '+ 4 friends', '+ question'],
			metrics: { parts: '?', taken: '?', frac: '?' },
			scene: {
				entities: {
					q: text(320, 55, 'Each friend gets ?', { size: 28, tone: 'unknown' }),
					choc: choc({}, 1),
					...friends()
				}
			}
		},
		{
			short: 'Cut fairly',
			chapter: 'explore',
			title: 'Cut the whole into equal parts',
			body: [
				'To share fairly, cut the bar into <b>4 equal parts</b>. Equal means every part is exactly the same size.',
				'Each friend takes one part. You already know this from sharing: 1 bar shared among 4.'
			],
			changes: ['~ choc cut into 4 equal parts'],
			metrics: { parts: 4, taken: '?', frac: '?' },
			scene: {
				entities: {
					q: text(320, 55, 'Each friend gets ?', { size: 28, tone: 'unknown' }),
					choc: choc({ partLabels: Array<string>(4).fill('same size') }),
					...friends()
				}
			}
		},
		{
			short: 'Equal matters',
			chapter: 'explore',
			title: 'Are these quarters too?',
			body: [
				'This bar is also cut into 4 pieces. But the pieces are different sizes.',
				'If you got the smallest piece, would that be fair? No. These pieces are <b>not quarters</b>, even though there are 4 of them.'
			],
			callout: {
				kind: 'warn',
				text: 'Counting pieces is not enough. A fraction only works when every part is the same size.'
			},
			changes: ['+ bad (bar with 4 unequal parts)'],
			metrics: { parts: 4, taken: '?', frac: '?' },
			interact: {
				kind: 'toggle',
				key: 'cuts',
				label: 'Cuts',
				value: 'equal',
				options: [
					{ value: 'equal', label: 'equal cuts' },
					{ value: 'unequal', label: 'unequal cuts' }
				]
			},
			scene: { entities: cuts('equal') },
			live: (v) => ({ scene: { entities: cuts(String(v.cuts)) } })
		},
		{
			short: 'Name it',
			chapter: 'explore',
			title: 'One of four equal parts: one quarter',
			body: [
				'One part out of 4 equal parts is written $\\frac{1}{4}$ and read “one quarter” or “one fourth”. This is a <b>fraction</b>: a number that counts equal parts of a whole.',
				'The bottom number is the <b>denominator</b>. It says how many equal parts the whole is cut into. The top number is the <b>numerator</b>. It says how many of those parts we count.'
			],
			callout: {
				kind: 'concept',
				text: 'Denominator = how many equal parts in one whole. Numerator = how many parts we take.'
			},
			changes: ['− bad', '+ shaded part 1', '+ fraction label 1/4'],
			metrics: { parts: 4, taken: 1, frac: '1/4' },
			// The storyboard's arrows are drawn as word tags beside the fraction.
			scene: {
				entities: {
					choc: choc({ shaded: 1 }),
					took: text(BX + BW / 8, 80, '1 taken', { size: 16, tone: 'result' }),
					frac: text(620, BY + BH / 2, fr(1, 4), { size: 44, tone: 'result' }),
					num: text(655, BY + 12, '← numerator', { size: 16, anchor: 'start', tone: 'accent' }),
					den: text(655, BY + 50, '← denominator', {
						size: 16,
						anchor: 'start',
						tone: 'accent'
					}),
					...friends()
				}
			}
		},
		{
			short: 'Take more',
			chapter: 'explore',
			title: 'Three quarters, four quarters',
			body: [
				'Shade 3 parts and you have $\\frac{3}{4}$: three of the four equal parts.',
				'Drag the slider. At $\\frac{4}{4}$, every part is shaded: that is <b>the whole bar</b>, so $\\frac{4}{4} = 1$. At $\\frac{0}{4}$, nothing is shaded, so $\\frac{0}{4} = 0$.'
			],
			changes: ['~ shaded 1 → 3 parts', '~ label 1/4 → 3/4', '+ slider'],
			metrics: { parts: 4, taken: 3, frac: '3/4' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'taken', label: 'Parts taken', min: 0, max: 4, value: 3 }]
			},
			scene: { entities: taken(3) },
			live: (v) => {
				const n = Number(v.taken);
				return { scene: { entities: taken(n) }, metrics: { parts: 4, taken: n, frac: `${n}/4` } };
			}
		},
		{
			short: 'Which is more?',
			chapter: 'predict',
			title: 'One third or one fifth?',
			body: [
				'Here is the same size bar shared two ways. One is shared by 3 friends, the other by 5 friends.',
				'Which is bigger: $\\frac{1}{3}$ or $\\frac{1}{5}$? Choose before you look closely.'
			],
			changes: ['− choc', '+ thirds bar', '+ fifths bar'],
			metrics: { parts: '?', taken: 1, frac: '?' },
			predict: {
				question: 'Which is bigger?',
				choices: [
					{ text: '$\\frac{1}{3}$', correct: true },
					{
						text: '$\\frac{1}{5}$',
						hint: '5 is bigger than 3, but look at the size of each piece. More people sharing means less for each.'
					},
					{
						text: 'They are the same',
						hint: 'Both are 1 piece, but are the pieces the same size?'
					}
				]
			},
			scene: {
				entities: {
					thirds: bar(100, 120, 480, 3, { shaded: 1, tone: 'given', label: '?' }),
					fifths: bar(100, 270, 480, 5, { shaded: 1, tone: 'given', label: '?' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									thirds: bar(100, 120, 480, 3, { shaded: 1, tone: 'given', label: fr(1, 3) }),
									fifths: bar(100, 270, 480, 5, { shaded: 1, tone: 'given', label: fr(1, 5) }),
									o3: group(100 + 80, 144, 166, 58, { style: 'box', tone: 'result' }),
									o5: group(100 + 48, 294, 102, 58, { style: 'box', tone: 'result' }),
									big: text(680, 144, 'bigger', { size: 20, tone: 'result' }),
									small: text(680, 294, 'smaller', { size: 20, tone: 'muted' })
								}
							}
						}
					: {}
		},
		{
			short: 'Why smaller',
			chapter: 'derive',
			title: 'More parts means smaller parts',
			body: [
				'The whole is always the same bar. When you cut it into more equal parts, each part must be smaller, because the same amount is shared out among more parts.',
				'So <b>the bigger the denominator, the smaller each part</b>. $\\frac{1}{3}$ is bigger than $\\frac{1}{5}$, even though 3 is smaller than 5.'
			],
			callout: {
				kind: 'warn',
				text: 'A fraction’s size is not the size of its numbers. $\\frac{1}{6}$ has a bigger number on the bottom, but it is the smallest piece here.'
			},
			changes: ['~ two bars → fraction wall of five bars'],
			metrics: { parts: '2…6', taken: 1, frac: '1/2 … 1/6' },
			scene: { entities: wall() }
		},
		{
			short: 'A place to live',
			chapter: 'insight',
			title: 'A fraction is a point on the number line',
			body: [
				'You already know the <b>number line</b>: every number has its own place on it. Look at the gap between 0 and 1. Cut that gap into 4 equal gaps.',
				'Walk 3 of those gaps from 0. You stop at $\\frac{3}{4}$. So $\\frac{3}{4}$ is not only a piece of chocolate: it is a <b>number</b> with its own place, between 0 and 1.'
			],
			callout: {
				kind: 'concept',
				text: 'Every fraction is a point on the number line. $\\frac{3}{4}$ is 3 equal steps of size $\\frac{1}{4}$ from 0.'
			},
			changes: ['+ numberLine 0 to 1 cut into quarters', '+ dot at 3/4'],
			metrics: { parts: 4, taken: 3, frac: '3/4' },
			scene: {
				entities: {
					choc: bar(160, 120, 480, 4, { h: BH, shaded: 3, tone: 'given', label: fr(3, 4) }),
					guide: segment(at(LINE, 0.75), 186, at(LINE, 0.75), 288, {
						dashed: true,
						tone: 'accent',
						width: 2
					}),
					line: LINE,
					p: dot(at(LINE, 0.75), LINE.y, { tone: 'result', r: 10 })
				}
			}
		},
		{
			short: 'Sharing again',
			chapter: 'insight',
			title: 'A fraction is a division',
			body: [
				'Now share <b>3</b> bars among 4 friends. Cut every bar into quarters. Each friend gets one quarter from each bar: 3 quarters, which is $\\frac{3}{4}$ of a bar.',
				'So $3 \\div 4 = \\frac{3}{4}$. The line in a fraction means “shared equally among”, that is, <b>divided by</b>.'
			],
			callout: {
				kind: 'insight',
				text: '$\\frac{\\text{top}}{\\text{bottom}}$ = top ÷ bottom. A fraction is the answer to a sharing problem.'
			},
			changes: ['− numberLine, dot and choc', '+ 3 bars', '+ panel'],
			metrics: { parts: 4, taken: 3, frac: '3/4' },
			// Friend colours are shown as friend numbers in each part; friend 1's share is shaded.
			scene: {
				entities: {
					...Object.fromEntries(
						[40, 290, 540].map((x, i) => [
							`b${i + 1}`,
							bar(x, 60, 220, 4, {
								h: 50,
								shaded: [0],
								tone: 'result',
								partLabels: ['1', '2', '3', '4'],
								below: `bar ${i + 1}`
							})
						])
					),
					...Object.fromEntries(
						[0, 1, 2, 3].map((i) => [
							`f${i + 1}`,
							counter(310 + i * 60, 185, {
								r: 20,
								tone: i === 0 ? 'result' : 'blue',
								text: String(i + 1)
							})
						])
					),
					calc: panel(200, 245, 400, [
						'3 bars shared among 4',
						'each gets 3 quarters',
						'$3 \\div 4 = \\frac{3}{4}$'
					])
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A fraction counts <b>equal</b> parts of one whole.</li><li>Denominator (bottom) = how many equal parts. Numerator (top) = how many we take.</li><li>$\\frac{4}{4} = 1$ whole, and $\\frac{0}{4} = 0$.</li><li>More equal parts means smaller parts: $\\frac{1}{5} < \\frac{1}{3}$.</li><li>A fraction is a number: it has its own point on the number line.</li><li>$\\frac{3}{4}$ also means $3 \\div 4$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how to find $\\frac{3}{4}$ of 20 sweets, not only of one bar.'
			},
			metrics: { parts: 4, taken: 3, frac: '3/4' },
			scene: {
				entities: {
					choc: bar(160, 90, 480, 4, { h: BH, shaded: 3, tone: 'given' }),
					guide: segment(at(LINE, 0.75), 156, at(LINE, 0.75), 238, {
						dashed: true,
						tone: 'accent',
						width: 2
					}),
					line: { ...LINE, y: 250 },
					p: dot(at(LINE, 0.75), 250, { tone: 'result', r: 10 }),
					eq: text(400, 360, '$\\frac{3}{4} = 3 \\div 4$', { size: 32, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A roti is torn into 4 pieces of different sizes. Is one piece $\\frac{1}{4}$ of the roti?',
			choices: [
				{ text: 'Yes, it is one of 4 pieces' },
				{ text: 'No, the 4 pieces must be equal', correct: true },
				{ text: 'Only if it is the biggest piece' }
			],
			explain: 'A quarter is one of 4 <b>equal</b> parts. Unequal pieces are not quarters.'
		},
		{
			kind: 'choice',
			question: 'In $\\frac{3}{5}$, what does the 5 tell you?',
			choices: [
				{ text: 'how many parts we take' },
				{ text: 'how many equal parts the whole is cut into', correct: true },
				{ text: 'how big the whole is' }
			],
			explain:
				'The denominator (bottom) is the number of equal parts; the numerator (top) is how many of them we take.'
		}
	]
};

export default lesson;
