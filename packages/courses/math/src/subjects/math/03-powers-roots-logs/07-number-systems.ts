import type { Entity, Tone } from '@dfs/engine';
import { arc, at, dot, jump, nestedSets, numberLine, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-powers-roots-logs/07-number-systems.md
 * The nine number cards are text entities that keep their ids, so they move
 * from the scattered pile into their family. nestedSets cannot shade only
 * "ℝ outside ℚ", so the outer box is tinted orange and labelled
 * "irrational" in that band. In step 9 every card can be dragged back out
 * and re-dropped; a wrong drop turns the card red and shows its hint (it
 * does not bounce back).
 */

type Entities = Record<string, Entity>;
type Family = 'N' | 'Z' | 'Q' | 'I';

const TONE: Record<Family, Tone> = { N: 'blue', Z: 'result', Q: 'teal', I: 'accent' };

/* Nested boxes: same geometry as the nestedSets renderer (outermost first). */
const NS = { x: 390, y: 50, w: 380, h: 370 };
const BOXES = [0, 1, 2, 3].map((i) => {
	const w = NS.w * (1 - (i / 4) * 0.78);
	const h = NS.h * (1 - (i / 4) * 0.72);
	return { x: NS.x + 10 * i, y: NS.y + NS.h - h - 10 * i, w, h };
});

/** Innermost family whose box holds (x, y), or null outside ℝ. */
function familyAt(x: number, y: number): Family | null {
	const fams: Family[] = ['I', 'Q', 'Z', 'N'];
	let found: Family | null = null;
	BOXES.forEach((b, i) => {
		if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) found = fams[i]!;
	});
	return found;
}

/** How many families are named so far (0 = unlabelled rings). */
function rings(named: number, glow?: number): Entities {
	const sets: { label: string; tone: Tone }[] = [
		{ label: 'ℝ real numbers', tone: 'accent' },
		{ label: 'ℚ rational numbers', tone: 'teal' },
		{ label: 'ℤ integers', tone: 'result' },
		{ label: 'ℕ natural numbers', tone: 'blue' }
	];
	const hidden: { label: string; tone: Tone } = { label: '', tone: 'muted' };
	const shown = sets.map((s, i) => (4 - i <= named ? s : hidden));
	const out: Entities = { sets: nestedSets(NS.x, NS.y, NS.w, NS.h, shown, { glow }) };
	if (named >= 4) out.irr = text(440, 78, 'irrational', { size: 15, tone: 'accent' });
	return out;
}

interface Card {
	id: string;
	/** Accessible name in the drag step. */
	name: string;
	label: string;
	fam: Family;
	pile: [number, number];
	/** Waiting place before the card is sorted (two rows under the line). */
	row: [number, number];
	home: [number, number];
	/** One-line hint for a wrong drop in step 9. */
	hint: string;
}

const CARDS: Card[] = [
	{
		id: 'k5',
		name: '5',
		label: '5',
		fam: 'N',
		pile: [70, 90],
		row: [40, 382],
		home: [470, 300],
		hint: '5 is a counting number. Which family is innermost?'
	},
	{
		id: 'k0',
		name: '0',
		label: '0',
		fam: 'Z',
		pile: [200, 70],
		row: [60, 382],
		home: [470, 192],
		hint: '0 is not a counting number. Is it an integer?'
	},
	{
		id: 'km3',
		name: '−3',
		label: '−3',
		fam: 'Z',
		pile: [320, 110],
		row: [140, 382],
		home: [610, 300],
		hint: '−3 is below zero. Which family has negatives?'
	},
	{
		id: 'k34',
		name: '3/4',
		label: '$\\frac{3}{4}$',
		fam: 'Q',
		pile: [110, 190],
		row: [220, 382],
		home: [440, 145],
		hint: '3/4 is a fraction. Which family holds fractions?'
	},
	{
		id: 'k25',
		name: '0.25',
		label: '0.25',
		fam: 'Q',
		pile: [250, 170],
		row: [300, 382],
		home: [500, 150],
		hint: '0.25 = 1/4. Is that a fraction?'
	},
	{
		id: 'k33',
		name: '0.333…',
		label: '$0.333\\ldots$',
		fam: 'Q',
		pile: [90, 300],
		row: [80, 414],
		home: [600, 150],
		hint: '0.333… = 1/3. Is that a fraction?'
	},
	{
		id: 'kr2',
		name: '√2',
		label: '$\\sqrt{2}$',
		fam: 'I',
		pile: [220, 270],
		row: [180, 414],
		home: [520, 80],
		hint: '√2 is not a fraction. Where do irrationals go?'
	},
	{
		id: 'kpi',
		name: 'π',
		label: '$\\pi$',
		fam: 'I',
		pile: [330, 240],
		row: [250, 414],
		home: [580, 80],
		hint: 'π is not a fraction. Where do irrationals go?'
	},
	{
		id: 'kr9',
		name: '3 (√9)',
		label: '$\\sqrt{9}$',
		fam: 'N',
		pile: [290, 350],
		row: [320, 414],
		home: [530, 350],
		hint: '√9 = 3. What is the smallest family for 3?'
	}
];

/** Cards: those in `sorted` sit in their family, the rest wait in a row (or the pile). */
function cards(sorted: string[], pile = false): Entities {
	const out: Entities = {};
	for (const c of CARDS) {
		const done = sorted.includes(c.id);
		const [x, y] = done ? c.home : pile ? c.pile : c.row;
		const label = done && c.id === 'kr9' ? '3' : c.label;
		out[c.id] = text(x, y, label, { size: pile ? 26 : 22, tone: done ? TONE[c.fam] : 'ink' });
	}
	return out;
}

/* Number line on the left. */
const NL = { x: 30, y: 300, width: 340, min: -4, max: 5, step: 1 };
const P = (v: number) => at(NL, v);
const dots = (id: string, vs: number[], tone: Tone): Entities =>
	Object.fromEntries(vs.map((v, i) => [`${id}${i}`, dot(P(v), NL.y, { r: 6, tone })]));

const NAT = () => dots('n', [1, 2, 3, 4, 5], 'blue');
const INT = () => dots('z', [0, -1, -2, -3, -4], 'result');
const RAT = () => dots('q', [3 / 4, -1 / 2, 1 / 3, 3 / 2], 'teal');
const IRR = () => dots('i', [Math.SQRT2, Math.PI, -Math.sqrt(3)], 'accent');

const S2 = ['k5'];
const S3 = [...S2, 'k0', 'km3'];
const S4 = [...S3, 'k34', 'k25'];
const S5 = [...S4, 'k33'];
const S6 = [...S5, 'kr2', 'kpi'];
const S8 = [...S6, 'kr9'];

/* Zoomed line for π and 22/7. */
const ZL = {
	x: 30,
	y: 230,
	width: 340,
	min: 3.14,
	max: 3.144,
	step: 0.001,
	labelEvery: 0,
	labels: {
		'3.14': '3.140',
		'3.141': '3.141',
		'3.142': '3.142',
		'3.143': '3.143',
		'3.144': '3.144'
	}
};

const lesson: LessonInput = {
	id: 'number-systems',
	title: 'Natural, integer, rational, irrational, real',
	summary:
		'Each family of numbers was invented to answer a question the last one couldn’t. Together they fill the whole number line.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['irrational-numbers-and-surds', 'negative-numbers', 'visual-division'],
	metrics: [
		{ key: 'number', label: 'Number' },
		{ key: 'family', label: 'Smallest family' },
		{ key: 'sorted', label: 'Sorted' }
	],
	goals: [
		{ text: 'Describe natural numbers and integers, and why integers were needed', step: 3 },
		{ text: 'Describe rational numbers and why their decimals end or repeat', step: 5 },
		{ text: 'Place irrational numbers and see that rational + irrational = real numbers', step: 6 },
		{ text: 'Sort any number into its smallest family', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Where does each number belong?',
			body: [
				'All nine cards are numbers. But some are counting numbers, some are below zero, some are fractions, and some, like $\\sqrt{2}$, can’t be written as fractions at all.',
				'Mathematicians group numbers into <b>families</b>, also called <b>sets</b>: collections of numbers that share a property. Which family does each card belong to?'
			],
			changes: ['+ nine number cards', '+ empty nested rings'],
			metrics: { number: '?', family: '?', sorted: 0 },
			scene: {
				entities: {
					...rings(0),
					...cards([], true),
					q: text(200, 410, 'Which family? ?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Counting numbers',
			chapter: 'explore',
			title: 'Natural numbers: 1, 2, 3, …',
			body: [
				'The first numbers anyone used were for counting: 1, 2, 3, 4… These are the <b>natural numbers</b>, written $\\mathbb{N}$.',
				'Add two natural numbers, or multiply them, and you always get another natural number. The card 5 goes here.'
			],
			callout: {
				kind: 'tip',
				text: 'Books disagree about 0. In India, natural numbers start at 1 and “whole numbers” are 0, 1, 2, 3…. Many other books include 0 in $\\mathbb{N}$. Check which your course uses.'
			},
			changes: [
				'+ number line with natural-number dots',
				'~ inner ring labelled ℕ',
				'~ card 5 placed'
			],
			metrics: { number: 5, family: 'natural', sorted: 1 },
			scene: {
				entities: {
					...rings(1, 3),
					nl: numberLine(NL),
					...NAT(),
					more: text(355, 270, '…', { size: 22, tone: 'blue' }),
					...cards(S2)
				}
			}
		},
		{
			short: 'Below zero',
			chapter: 'explore',
			title: '$3 - 5$ needs the integers',
			body: [
				'Natural numbers can’t answer $3 - 5$. Walking 5 left from 3 takes you past 1, off the end of the natural numbers. So we add 0 and the negatives: …, −3, −2, −1, 0, 1, 2, 3, …',
				'These are the <b>integers</b>, written $\\mathbb{Z}$ (from the German word “Zahlen”, meaning numbers). Every natural number is an integer too, so ℕ sits <b>inside</b> ℤ.'
			],
			changes: [
				'+ jump 3 − 5',
				'+ dots for 0 and negatives',
				'~ second ring labelled ℤ',
				'~ cards 0 and −3 placed'
			],
			metrics: { number: -3, family: 'integer', sorted: 3 },
			scene: {
				entities: {
					...rings(2, 2),
					nl: numberLine(NL),
					...NAT(),
					...INT(),
					j: jump(P(3), P(-2), NL.y, { height: 70, label: '3 − 5', tone: 'error' }),
					...cards(S3)
				}
			}
		},
		{
			short: 'Fractions',
			chapter: 'explore',
			title: '$3 \\div 4$ needs the rationals',
			body: [
				'Integers can’t answer $3 \\div 4$. We need fractions. A <b>rational number</b> is any number that can be written as $\\frac{p}{q}$, where $p$ and $q$ are integers and $q$ is not 0. They are written $\\mathbb{Q}$, for “quotient”, the answer to a division.',
				'$\\frac{3}{4}$ is rational, and so is $0.25 = \\frac{1}{4}$. Every integer is rational too: $5 = \\frac{5}{1}$ and $-3 = \\frac{-3}{1}$. So ℤ sits inside ℚ.'
			],
			changes: [
				'+ quarter divisions and rational dots',
				'~ third ring labelled ℚ',
				'~ cards ¾ and 0.25 placed'
			],
			metrics: { number: '3/4', family: 'rational', sorted: 5 },
			scene: {
				entities: {
					...rings(3, 1),
					nl: numberLine(NL),
					...Object.fromEntries(
						[0.25, 0.5, 0.75].map((v, i) => [
							`qt${i}`,
							segment(P(v), NL.y - 12, P(v), NL.y + 12, { width: 1.5, tone: 'teal' })
						])
					),
					...NAT(),
					...INT(),
					...RAT(),
					...cards(S4),
					five: text(525, 330, '$5 = \\frac{5}{1}$', { size: 15, tone: 'muted' })
				}
			}
		},
		{
			short: 'End or repeat',
			chapter: 'derive',
			title: 'Why a fraction’s decimal must end or repeat',
			body: [
				'Work out $1 \\div 7$ by long division. Each step leaves a remainder smaller than 7, so it can only be 0, 1, 2, 3, 4, 5 or 6. If it is ever 0, the decimal ends.',
				'If not, there are only 6 possible remainders, so one <b>must come back</b>, and from then on the same digits repeat forever. Dividing by any whole number works the same way, so every fraction’s decimal either ends or repeats. That’s why $0.333\\ldots = \\frac{1}{3}$ is rational.'
			],
			changes: ['+ long division of 1 ÷ 7 with remainder tracker', '~ card 0.333… placed'],
			metrics: { number: '0.333…', family: 'rational', sorted: 6 },
			scene: {
				entities: {
					...rings(3, 1),
					div: panel(
						30,
						40,
						340,
						[
							'$10 \\div 7 = 1$ remainder 3',
							'$30 \\div 7 = 4$ remainder 2',
							'$20 \\div 7 = 2$ remainder 6',
							'$60 \\div 7 = 8$ remainder 4',
							'$40 \\div 7 = 5$ remainder 5',
							'$50 \\div 7 = 7$ remainder 1',
							'$\\frac{1}{7} = 0.142857\\,142857\\ldots$'
						],
						{ title: '1 ÷ 7, long division', size: 16, lineH: 30, highlight: 5 }
					),
					track: text(200, 345, 'remainders: 1, 3, 2, 6, 4, 5, then 1 again', {
						size: 16,
						tone: 'accent',
						w: 340
					}),
					...cards(S5),
					third: text(676, 168, '$= \\frac{1}{3}$', { size: 15, tone: 'teal' })
				}
			}
		},
		{
			short: 'The gaps',
			chapter: 'explore',
			title: 'Irrationals fill the gaps: the real numbers',
			body: [
				'You proved $\\sqrt{2}$ is not a fraction. Yet it is a point on the line. Numbers like this, with decimals that never end and never repeat, are the <b>irrational numbers</b>. $\\pi$ is one too.',
				'Put the rationals and the irrationals together and every point on the number line has a number. All of them together are the <b>real numbers</b>, written $\\mathbb{R}$.'
			],
			changes: [
				'~ number line gains irrational dots',
				'~ outer ring labelled ℝ, irrational part shaded',
				'~ cards √2 and π placed'
			],
			metrics: { number: '√2', family: 'irrational', sorted: 8 },
			scene: {
				entities: {
					...rings(4, 0),
					nl: numberLine(NL),
					...NAT(),
					...INT(),
					...RAT(),
					swing: arc(P(0), NL.y, P(Math.SQRT2) - P(0), 45, 0, {
						tone: 'accent',
						dashed: true,
						arrow: true
					}),
					...IRR(),
					...cards(S6)
				}
			}
		},
		{
			short: 'The whole picture',
			chapter: 'insight',
			title: 'Boxes inside boxes',
			body: [
				'Each family sits inside the next: <b>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</b> (the sign ⊂ means “sits inside”). Each new family was needed to answer a question the one before couldn’t.',
				'The irrational numbers are not inside ℚ. They are the <b>rest of ℝ</b>: every real number is either rational or irrational, never both.'
			],
			changes: ['− number line', '~ nested rings fully labelled', '+ arrows with the questions'],
			metrics: { number: '—', family: '—', sorted: 8 },
			scene: {
				entities: {
					...rings(4),
					qR: text(250, 80, '$\\sqrt{2}$?', { size: 20, tone: 'accent' }),
					aR: segment(285, 80, 400, 80, { arrow: 'end', width: 2, tone: 'accent' }),
					qQ: text(250, 140, '3 ÷ 4?', { size: 20, tone: 'teal' }),
					aQ: segment(295, 140, 408, 140, { arrow: 'end', width: 2, tone: 'teal' }),
					qZ: text(250, 195, '3 − 5?', { size: 20, tone: 'result' }),
					aZ: segment(295, 195, 416, 195, { arrow: 'end', width: 2, tone: 'result' }),
					chain: text(190, 300, 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', { size: 28 }),
					...cards(S6)
				}
			}
		},
		{
			short: 'Where is √9?',
			chapter: 'predict',
			title: 'Where does $\\sqrt{9}$ go?',
			body: ['What is the smallest family that $\\sqrt{9}$ belongs to?'],
			revealBody: [
				'$\\sqrt{9}$ has a root sign, like $\\sqrt{2}$. But $3 \\times 3 = 9$, so $\\sqrt{9} = 3$.',
				'3 is a counting number, so $\\sqrt{9}$ belongs in <b>ℕ</b>, the innermost family. Always work out what a number <b>is</b> before you sort it.'
			],
			changes: ['~ card √9 flips to 3 and drops into ℕ'],
			metrics: { number: '√9', family: '?', sorted: 8 },
			predict: {
				question: 'What is the smallest family that $\\sqrt{9}$ belongs to?',
				choices: [
					{ text: 'natural', correct: true },
					{
						text: 'rational',
						hint: 'It is rational, but there’s a smaller family. What is $\\sqrt{9}$?'
					},
					{ text: 'irrational', hint: 'Work it out first: which number times itself is 9?' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const sorted = revealed ? S8 : S6;
				const base = cards(sorted);
				if (!revealed) base.kr9 = text(200, 220, '$\\sqrt{9}$', { size: 40 });
				return {
					scene: { entities: { ...rings(4, revealed ? 3 : undefined), ...base } },
					metrics: revealed
						? { number: '√9', family: 'natural', sorted: 9 }
						: { number: '√9', family: '?', sorted: 8 }
				};
			}
		},
		{
			short: 'π is not 22/7',
			chapter: 'insight',
			title: '$\\frac{22}{7}$ is close to $\\pi$, not equal',
			body: [
				'You may have been told to use $\\frac{22}{7}$ for $\\pi$. That is a handy approximation, but $\\frac{22}{7} = 3.142857\\ldots$ while $\\pi = 3.141592\\ldots$. They differ in the third decimal place.',
				'$\\frac{22}{7}$ is a fraction, so its decimal repeats. $\\pi$ is irrational, so <b>no fraction equals it exactly</b>.'
			],
			callout: {
				kind: 'warn',
				text: '“Use $\\frac{22}{7}$ for $\\pi$” means “use it as an approximation”. $\\pi$ itself is irrational.'
			},
			changes: ['+ zoomed number line with π and 22/7', '+ crossed-out π = 22/7'],
			metrics: { number: 'π', family: 'irrational', sorted: 9 },
			interact: {
				kind: 'drag',
				// The wide 0.333… card stops sooner, so it stays on the stage.
				handles: CARDS.map((c) => {
					const wide = c.id === 'k33';
					return {
						target: c.id,
						label: `card ${c.name}`,
						x: {
							key: `${c.id}x`,
							min: wide ? 66 : 30,
							max: wide ? 734 : 770,
							step: 0,
							value: c.home[0]
						},
						y: { key: `${c.id}y`, min: 40, max: 420, step: 0, value: c.home[1] }
					};
				})
			},
			scene: { entities: {} },
			live: (v) => {
				const moved: Entities = {};
				let wrong: Card | undefined;
				for (const c of CARDS) {
					const x = Number(v[`${c.id}x`]);
					const y = Number(v[`${c.id}y`]);
					const ok = familyAt(x, y) === c.fam;
					if (!ok && !wrong) wrong = c;
					moved[c.id] = text(x, y, c.id === 'kr9' ? '3' : c.label, {
						size: 22,
						tone: ok ? TONE[c.fam] : 'error'
					});
				}
				return {
					scene: {
						entities: {
							...rings(4),
							zl: numberLine(ZL),
							pi: dot(at(ZL, Math.PI), ZL.y, { r: 8, tone: 'accent' }),
							piK: segment(at(ZL, Math.PI), 175, at(ZL, Math.PI), 220, {
								tone: 'muted',
								width: 1.5,
								dashed: true
							}),
							piL: text(170, 160, '$\\pi = 3.14159\\ldots$', { size: 18, tone: 'accent' }),
							sv: dot(at(ZL, 22 / 7), ZL.y, { r: 8, tone: 'teal' }),
							svK: segment(at(ZL, 22 / 7), 128, at(ZL, 22 / 7), 220, {
								tone: 'muted',
								width: 1.5,
								dashed: true
							}),
							svL: text(285, 105, '$\\frac{22}{7} = 3.142857\\ldots$', { size: 18, tone: 'teal' }),
							bad: text(200, 300, '$\\pi = \\frac{22}{7}$ ✗', { size: 24, tone: 'error' }),
							...cards(S8),
							...moved,
							...(wrong
								? {
										hint: text(200, 370, wrong.hint, {
											size: 16,
											tone: 'error',
											w: 330
										})
									}
								: {})
						}
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Natural numbers ℕ: 1, 2, 3, … (some books include 0).</li><li>Integers ℤ: the naturals, 0 and the negatives.</li><li>Rationals ℚ: anything written $\\frac{p}{q}$ (integers, $q \\neq 0$); decimals end or repeat.</li><li>Irrationals: real numbers that are not fractions; decimals never end or repeat.</li><li>Reals ℝ: rationals and irrationals together fill the whole line. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: even the real numbers can’t answer every question. Complex numbers step off the line into a plane.'
			},
			changes: ['~ summary view'],
			metrics: { number: '—', family: '—', sorted: 9 },
			scene: {
				entities: {
					...rings(4),
					chain: text(200, 150, 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', { size: 28 }),
					nl: numberLine(NL),
					...NAT(),
					...INT(),
					...RAT(),
					...IRR(),
					...cards(S8)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the smallest family that −4 belongs to?',
			choices: [
				{ text: 'natural numbers' },
				{ text: 'integers', correct: true },
				{ text: 'irrational numbers' }
			],
			explain:
				'−4 is not a counting number, but it is a whole number below zero, so it is an integer (and therefore rational and real too).'
		},
		{
			kind: 'choice',
			question: 'Which statement is true?',
			choices: [
				{ text: 'Every rational number is an integer' },
				{ text: 'Every integer is a rational number', correct: true },
				{ text: '0.333… is irrational' }
			],
			explain:
				'Any integer $n$ can be written $\\frac{n}{1}$. $\\frac{1}{2}$ is rational but not an integer, and 0.333… $= \\frac{1}{3}$ repeats.'
		}
	]
};

export default lesson;
