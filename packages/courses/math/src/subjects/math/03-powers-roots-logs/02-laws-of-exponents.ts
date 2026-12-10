import type { Entity, Tone } from '@dfs/engine';
import { bar, counter, group, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-powers-roots-logs/02-laws-of-exponents.md
 * Layout: the work happens on the left (x < 470); the "Laws found" panel
 * sits on the right in every step and reveals one more line per law.
 * Cancelled factor chips are drawn crossed and faded (no linked fade-out).
 */

type Entities = Record<string, Entity>;

const LAWS = [
	'$a^m \\times a^n = a^{m+n}$',
	'$(a^m)^n = a^{m \\times n}$',
	'$a^m \\div a^n = a^{m-n}$',
	'$a^0 = 1$ (for any base except 0)',
	'$a^{-n} = \\frac{1}{a^n}$',
	'$a^n \\times b^n = (a \\times b)^n$'
];

const laws = (shown: number, highlight?: number): Entities => ({
	laws: panel(470, 60, 310, LAWS, { title: 'Laws found', shown, highlight, size: 16 })
});

const chip = (x: number, y: number, o: { t?: string; tone?: Tone; label?: string } = {}) =>
	counter(x, y, { r: 18, text: o.t ?? '2', tone: o.tone ?? 'blue', label: o.label });

const gone = (x: number, y: number, tone: Tone = 'blue') =>
	counter(x, y, { r: 18, text: '2', tone, crossed: true, opacity: 0.45 });

/* Powers of 2 from 2^4 down to 2^lo, with ÷ 2 between rows. */
const VALUES: Record<number, string> = {
	4: '16',
	3: '8',
	2: '4',
	1: '2',
	0: '1',
	[-1]: '$\\frac{1}{2}$',
	[-2]: '$\\frac{1}{4}$',
	[-3]: '$\\frac{1}{8}$'
};
const pow = (k: number) => `$2^{${k}}$`;
function halving(lo: number, zero = '1'): string[][] {
	const rows = [['Power', 'Value', '']];
	for (let k = 4; k >= lo; k--)
		rows.push([pow(k), k === 0 ? zero : VALUES[k]!, k < 4 ? '÷ 2' : '']);
	return rows;
}
const TAB = { colW: [70, 60, 60], rowH: 30 };

/** Halving bars beside rows 2^0…2^-3 of the table at (30, 40) with rowH 30. */
function halvingBars(): Entities {
	// Row tops: header 40, 2^4 70, 2^3 100, 2^2 130, 2^1 160, 2^0 190, then fraction rows of 45.
	const tops = [190, 220, 265, 310];
	const heights = [30, 45, 45, 45];
	const out: Entities = {};
	tops.forEach((t, i) => {
		out[`hb${i}`] = bar(240, t + 6, 200 / 2 ** i, 1, {
			h: heights[i]! - 12,
			shaded: 1,
			tone: 'accent'
		});
	});
	return out;
}

const fracTeX = (k: number) => (k >= 0 ? String(2 ** k) : `\\frac{1}{${2 ** -k}}`);
const fracText = (k: number) => (k >= 0 ? String(2 ** k) : `1/${2 ** -k}`);

/** Three 2 × 5 pairs, each ringed and labelled. */
function pairs(): Entities {
	const out: Entities = {};
	[90, 250, 410].forEach((x, i) => {
		out[`c${i}`] = chip(x, 120);
		out[`f${i}`] = chip(x, 180, { t: '5', tone: 'accent' });
		out[`g${i}`] = group(x, 150, 70, 130, { style: 'ring', tone: 'teal' });
		out[`p${i}`] = text(x, 240, '$2 \\times 5 = 10$', { size: 16 });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'laws-of-exponents',
	title: 'Laws of powers, zero and negative exponents',
	summary:
		'Count factors to discover the laws of powers, then follow a halving pattern to find out what 2⁰ and 2⁻³ have to mean.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['exponents', 'dividing-fractions', 'adding-and-subtracting-integers'],
	metrics: [
		{ key: 'm', label: 'm' },
		{ key: 'n', label: 'n' },
		{ key: 'law', label: 'Result' },
		{ key: 'value', label: 'Value' }
	],
	goals: [
		{ text: 'Derive the product law $a^m \\times a^n = a^{m+n}$ by counting factors', step: 2 },
		{ text: 'Derive the power and quotient laws', step: 4 },
		{ text: 'Show from a pattern that $a^0 = 1$', step: 6 },
		{ text: 'Show that a negative exponent means “1 divided by” a power', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Is there a shortcut for $2^3 \\times 2^4$? And what is $2^0$?',
			body: [
				'Powers are repeated multiplication: $2^3 = 2 \\times 2 \\times 2$. Now we want to multiply and divide powers without writing out every factor.',
				'And there is a puzzle: $2^0$ would mean “zero 2s multiplied”. What could that be? Let’s find out by counting, not guessing.'
			],
			changes: ['+ two questions', '+ empty “Laws found” panel'],
			metrics: { m: 3, n: 4, law: '?', value: '?' },
			scene: {
				entities: {
					q1: text(250, 150, '$2^3 \\times 2^4 = ?$', { size: 40, tone: 'unknown' }),
					q2: text(250, 280, '$2^0 = ?$', { size: 40, tone: 'unknown' }),
					...laws(0)
				}
			}
		},
		{
			short: 'Multiplying',
			chapter: 'derive',
			title: 'Count the factors: exponents add',
			body: [
				'$2^3$ is three 2s and $2^4$ is four 2s. Multiplying them puts all the 2s in one long row: $3 + 4 = 7$ of them. So $2^3 \\times 2^4 = 2^7 = 128$.',
				'This works for any base. Using letters to stand for any numbers: <b>$a^m \\times a^n = a^{m+n}$</b>. When you multiply powers of the same base, add the exponents.'
			],
			callout: {
				kind: 'warn',
				text: 'Add the exponents, don’t multiply them: $2^3 \\times 2^4$ is $2^7$, not $2^{12}$. Count the chips if in doubt.'
			},
			changes: ['~ product expands into 7 chips', '+ panel line: product law'],
			metrics: { m: 3, n: 4, law: 7, value: 128 },
			scene: {
				entities: {
					q1: text(250, 70, '$2^3 \\times 2^4$', { size: 32 }),
					c0: chip(70, 170, { label: '1' }),
					c1: chip(120, 170, { label: '2' }),
					c2: chip(170, 170, { label: '3' }),
					times: text(212, 170, '×', { size: 26 }),
					c3: chip(255, 170, { tone: 'accent', label: '4' }),
					c4: chip(305, 170, { tone: 'accent', label: '5' }),
					c5: chip(355, 170, { tone: 'accent', label: '6' }),
					c6: chip(405, 170, { tone: 'accent', label: '7' }),
					res: text(250, 270, '$2^7 = 128$', { size: 38, tone: 'result' }),
					...laws(1, 0)
				}
			}
		},
		{
			short: 'Power of a power',
			chapter: 'predict',
			title: 'What is $(2^3)^2$?',
			body: ['What is $(2^3)^2$?'],
			revealBody: [
				'$(2^3)^2$ means $2^3$ squared: $2^3 \\times 2^3$. That is two groups of three 2s, so <b>$2 \\times 3 = 6$</b> twos: $2^6 = 64$.',
				'In general, $(a^m)^n$ is $n$ groups of $m$ copies, so $(a^m)^n = a^{m \\times n}$. Here the exponents multiply, because you are counting groups of groups.'
			],
			changes: ['~ new expression (2³)²', '+ two groups of three chips', '+ panel line: power law'],
			metrics: { m: 3, n: 2, law: '?', value: '?' },
			predict: {
				question: 'What is $(2^3)^2$?',
				choices: [
					{
						text: '$2^5$',
						hint: 'That adds 3 + 2. Write it out: $2^3 \\times 2^3$. How many 2s?'
					},
					{ text: '$2^6$', correct: true },
					{ text: '$2^9$', hint: 'That is $3 \\times 3$. There are only 2 groups of three.' }
				]
			},
			scene: {
				entities: {
					q1: text(250, 180, '$(2^3)^2 = ?$', { size: 44, tone: 'unknown' }),
					...laws(1)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									q1: text(250, 70, '$(2^3)^2 = 2^3 \\times 2^3$', { size: 30 }),
									c0: chip(80, 170, { label: '1' }),
									c1: chip(130, 170, { label: '2' }),
									c2: chip(180, 170, { label: '3' }),
									times: text(250, 170, '×', { size: 26 }),
									c3: chip(320, 170, { label: '4' }),
									c4: chip(370, 170, { label: '5' }),
									c5: chip(420, 170, { label: '6' }),
									g1: group(130, 170, 150, 54, { style: 'ring', tone: 'blue' }),
									g2: group(370, 170, 150, 54, { style: 'ring', tone: 'blue' }),
									res: text(250, 270, '$2^6 = 64$', { size: 38, tone: 'result' }),
									...laws(2, 1)
								}
							},
							metrics: { m: 3, n: 2, law: 6, value: 64 }
						}
					: {}
		},
		{
			short: 'Dividing',
			chapter: 'derive',
			title: 'Cancel the factors: exponents subtract',
			body: [
				'$2^5 \\div 2^2$ can be written as a fraction with five 2s on top and two 2s below. Each 2 on the bottom cancels one 2 on top, because $2 \\div 2 = 1$.',
				'Two pairs cancel, leaving $5 - 2 = 3$ twos: $2^3 = 8$. So <b>$a^m \\div a^n = a^{m-n}$</b>: dividing powers of the same base subtracts the exponents.'
			],
			changes: [
				'− groups',
				'+ fraction of chips with cancelling pairs',
				'+ panel line: quotient law'
			],
			metrics: { m: 5, n: 2, law: 3, value: 8 },
			scene: {
				entities: {
					c0: gone(70, 110),
					c1: gone(150, 110),
					c2: chip(230, 110),
					c3: chip(310, 110),
					c4: chip(390, 110),
					bar: segment(40, 160, 430, 160, { width: 3, tone: 'ink' }),
					b0: gone(70, 210),
					b1: gone(150, 210),
					p0: text(70, 260, '$2 \\div 2 = 1$', { size: 15, tone: 'muted' }),
					p1: text(150, 290, '$2 \\div 2 = 1$', { size: 15, tone: 'muted' }),
					res: text(250, 360, '$2^5 \\div 2^2 = 2^3 = 8$', { size: 30, tone: 'result' }),
					...laws(3, 2)
				}
			}
		},
		{
			short: 'The pattern',
			chapter: 'derive',
			title: 'Walk down the powers of 2',
			body: [
				'Write the powers of 2 in a column, biggest first. Each time the exponent goes down by 1, you remove one factor of 2, so the value is <b>divided by 2</b>: 16, 8, 4, 2.',
				'Keep the pattern going one more step. The exponent goes from 1 to 0, so divide by 2 once more: $2 \\div 2 = 1$. The pattern says <b>$2^0 = 1$</b>.'
			],
			changes: ['− fraction', '+ table of powers of 2 with ÷ 2 arrows', '~ 2⁰ row filled with 1'],
			metrics: { m: 0, n: '?', law: 0, value: 1 },
			scene: {
				entities: {
					tab: table(30, 40, halving(0), { ...TAB, highlightRow: 5 }),
					note: text(360, 205, '$2 \\div 2 = 1$', { size: 26, tone: 'result' }),
					...laws(3)
				}
			}
		},
		{
			short: 'Zero exponent',
			chapter: 'insight',
			title: 'Two routes, same answer: $a^0 = 1$',
			body: [
				'Check with the quotient law. $2^3 \\div 2^3 = 2^{3-3} = 2^0$. But any number divided by itself is 1. So $2^0$ <b>has to be 1</b> for the law to keep working.',
				'The same reasoning works for any base that is not 0: $5^0 = 1$, $10^0 = 1$. (Dividing by 0 makes no sense, so 0 is left out.)'
			],
			callout: {
				kind: 'warn',
				text: '$2^0$ is 1, not 0. “Zero 2s” means every 2 has cancelled away, as in $2^3 \\div 2^3$, and what is left is 1.'
			},
			changes: [
				'+ cancelling fraction 2³ ÷ 2³',
				'+ two routes meeting at 2⁰ = 1',
				'+ panel line: zero exponent'
			],
			metrics: { m: 3, n: 3, law: 0, value: 1 },
			scene: {
				entities: {
					tab: table(30, 40, halving(0), { ...TAB, highlightRow: 5 }),
					c0: gone(290, 80),
					c1: gone(340, 80),
					c2: gone(390, 80),
					bar: segment(265, 115, 415, 115, { width: 3, tone: 'ink' }),
					b0: gone(290, 150),
					b1: gone(340, 150),
					b2: gone(390, 150),
					one: text(440, 115, '$= 1$', { size: 26 }),
					r1: text(370, 215, '$2^3 \\div 2^3 = 2^{3-3} = 2^0$', { size: 18 }),
					r2: text(370, 250, 'anything ÷ itself = 1', { size: 16, tone: 'muted' }),
					meet: text(370, 310, '$2^0 = 1$', { size: 34, tone: 'result' }),
					ghost: text(125, 320, '$2^0 = 0$ ✗', { size: 24, tone: 'error' }),
					...laws(4, 3)
				}
			}
		},
		{
			short: 'Below zero',
			chapter: 'derive',
			title: 'Keep halving: negative exponents',
			body: [
				'Nothing stops the pattern at 0. Each step down still divides by 2. So $2^{-1} = 1 \\div 2 = \\frac{1}{2}$. Then $2^{-2} = \\frac{1}{4}$ and $2^{-3} = \\frac{1}{8}$.',
				'Look at the denominators: 2, 4, 8, which are $2^1$, $2^2$, $2^3$. So <b>$2^{-3} = \\frac{1}{2^3}$</b>. A negative exponent means “1 divided by the power”.'
			],
			changes: ['~ table extends to 2⁻¹, 2⁻², 2⁻³', '+ halving bars'],
			metrics: { m: -3, n: '?', law: -3, value: '1/8' },
			scene: {
				entities: {
					tab: table(30, 40, halving(-3), { ...TAB, highlightRow: 8 }),
					...halvingBars(),
					...laws(4)
				}
			}
		},
		{
			short: 'Check the law',
			chapter: 'insight',
			title: '$2^2 \\div 2^5$ agrees',
			body: [
				'Try $2^2 \\div 2^5$ by cancelling. Two 2s cancel, leaving 1 on top and three 2s below: $\\frac{1}{8}$. The quotient law says $2^{2-5} = 2^{-3}$. Both routes agree.',
				'So <b>$a^{-n} = \\frac{1}{a^n}$</b>. A negative exponent makes a small positive fraction, not a negative number.'
			],
			callout: {
				kind: 'tip',
				text: 'The minus sign in the exponent means “divide”, not “below zero”: $2^{-3} = \\frac{1}{8}$, never $-8$.'
			},
			changes: [
				'~ table hidden',
				'+ cancelling fraction 2² ÷ 2⁵',
				'+ panel line: negative exponent'
			],
			metrics: { m: 2, n: 5, law: -3, value: '1/8' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Exponent', min: -4, max: 4, value: -3 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = Number(v.k);
				const steps =
					k === 0
						? 'this is $2^0 = 1$'
						: `${Math.abs(k)} ${k > 0 ? '× 2' : '÷ 2'} step${Math.abs(k) > 1 ? 's' : ''} from $2^0 = 1$`;
				return {
					scene: {
						entities: {
							c0: gone(60, 70),
							c1: gone(110, 70),
							bar: segment(35, 105, 285, 105, { width: 3, tone: 'ink' }),
							b0: gone(60, 140),
							b1: gone(110, 140),
							b2: chip(160, 140),
							b3: chip(210, 140),
							b4: chip(260, 140),
							one: text(350, 105, '$= \\frac{1}{8}$', { size: 26 }),
							r1: text(130, 215, '$2^{2-5} = 2^{-3}$', { size: 22 }),
							meet: text(340, 215, '$2^{-3} = \\frac{1}{8}$', { size: 24, tone: 'result' }),
							ghost: text(340, 275, '$2^{-3} = -8$ ✗', { size: 22, tone: 'error' }),
							...laws(5, 4),
							read: text(130, 360, `$2^{${k}} = ${fracTeX(k)}$`, { size: 28, tone: 'accent' }),
							note: text(440, 360, steps, { size: 18 }),
							hb0: bar(40, 400, 40 * 2 ** k, 1, { h: 22, shaded: 1, tone: 'accent' })
						}
					},
					metrics: { m: 2, n: 5, law: k, value: fracText(k) }
				};
			}
		},
		{
			short: 'Same exponent',
			chapter: 'derive',
			title: '$2^3 \\times 5^3 = 10^3$',
			body: [
				'$2^3 \\times 5^3$ has three 2s and three 5s. Multiplication can be done in any order, so pair each 2 with a 5. Each pair is 10, and there are 3 pairs: $10^3 = 1000$.',
				'So <b>$a^n \\times b^n = (a \\times b)^n$</b> when the exponents match. If neither the bases nor the exponents match, there is no shortcut: work each power out.'
			],
			changes: ['− fraction', '+ 2s and 5s pairing into 10s', '+ panel line: same exponent law'],
			metrics: { m: 3, n: 3, law: 3, value: 1000 },
			scene: {
				entities: {
					q1: text(250, 50, '$2^3 \\times 5^3$', { size: 30 }),
					...pairs(),
					res: text(250, 290, '$10 \\times 10 \\times 10 = 10^3 = 1000$', {
						size: 24,
						tone: 'result'
					}),
					...laws(6, 5),
					note: text(
						400,
						385,
						'$2^3 \\times 3^2$: different bases and exponents, no shortcut; work it out: 8 × 9 = 72',
						{ size: 16, tone: 'muted', w: 720 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$a^m \\times a^n = a^{m+n}$: multiplying puts the factors in one row.</li><li>$(a^m)^n = a^{m \\times n}$: groups of groups.</li><li>$a^m \\div a^n = a^{m-n}$: matching factors cancel.</li><li>$a^0 = 1$ and $a^{-n} = \\frac{1}{a^n}$ (base not 0): each step down the pattern divides by $a$.</li><li>$a^n \\times b^n = (a \\times b)^n$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: standard form, which uses powers of 10 to write huge and tiny numbers.'
			},
			changes: ['~ summary view'],
			metrics: { m: '?', n: '?', law: '?', value: '?' },
			scene: {
				entities: {
					tab: table(30, 40, halving(-3), TAB),
					...halvingBars(),
					...laws(6)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is $5^7 \\div 5^4$?',
			choices: [{ text: '$5^{11}$' }, { text: '$1^3$' }, { text: '$5^3$', correct: true }],
			explain: 'Four factors of 5 cancel, leaving three: subtract the exponents, $7 - 4 = 3$.'
		},
		{
			kind: 'number',
			question: 'What is $2^{-3}$ as a decimal?',
			answer: 0.125,
			explain: '$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8} = 0.125$.'
		},
		{
			kind: 'choice',
			question: 'What is $7^0$?',
			choices: [{ text: '0' }, { text: '1', correct: true }, { text: '7' }],
			explain:
				'Walking down the powers divides by 7 each step: $7^1 = 7$, so $7^0 = 7 \\div 7 = 1$.'
		}
	]
};

export default lesson;
