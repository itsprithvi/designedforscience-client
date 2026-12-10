import type { Entity, Tone } from '@dfs/engine';
import { at, bar, dot, jump, numberLine, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/06-adding-subtracting-fractions.md
 * A bar can only have one shading colour, so a two-colour sum (blue pieces
 * next to orange pieces) is drawn as two bars placed end to end.
 */

type Entities = Record<string, Entity>;

const fr = (a: number | string, b: number | string) => `$\\frac{${a}}{${b}}$`;
const key = (v: number) => String(Math.round(v * 1e9) / 1e9);

/** The walk: 0 to 1 km. */
function km(y: number, n: number, labels: Record<string, string> = {}) {
	return numberLine({
		x: 100,
		y,
		width: 600,
		min: 0,
		max: 1,
		step: 1 / n,
		labelEvery: 0,
		labels: { '0': '0', '1': '1', ...labels }
	});
}

/** The two legs of the walk on a line, ending at the school dot. */
function walk(
	y: number,
	n: number,
	school: string | undefined,
	labels: Record<string, string> = {}
) {
	const line = km(y, n, labels);
	return {
		km: line,
		unit: text(745, y, 'km', { size: 18, tone: 'muted' }),
		j1: jump(at(line, 0), at(line, 0.5), y, {
			height: 70,
			label: '$\\frac{1}{2}$ km',
			tone: 'blue'
		}),
		j2: jump(at(line, 0.5), at(line, 5 / 6), y, {
			height: 50,
			label: '$\\frac{1}{3}$ km',
			tone: 'given'
		}),
		school: dot(at(line, 5 / 6), y, {
			tone: school ? 'result' : 'unknown',
			label: school,
			labelPos: 'below'
		})
	} as Entities;
}

/**
 * One bar of `parts` pieces drawn as coloured runs placed end to end:
 * runs = [[count, tone], …]; leftover pieces are unshaded.
 */
function runs(id: string, x: number, y: number, w: number, parts: number, rs: [number, Tone][]) {
	const out: Entities = {};
	let used = 0;
	rs.forEach(([n, tone], i) => {
		out[`${id}${i}`] = bar(x + (w * used) / parts, y, (w * n) / parts, n, { shaded: n, tone });
		used += n;
	});
	if (used < parts)
		out[`${id}${rs.length}`] = bar(
			x + (w * used) / parts,
			y,
			(w * (parts - used)) / parts,
			parts - used
		);
	return out;
}

const lesson: LessonInput = {
	id: 'adding-subtracting-fractions',
	title: 'Adding and subtracting fractions',
	summary: 'Why one half plus one third is not two fifths, and the method that always works.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['equivalent-fractions', 'hcf-and-lcm'],
	metrics: [
		{ key: 'first', label: 'First' },
		{ key: 'second', label: 'Second' },
		{ key: 'piece', label: 'Piece size' },
		{ key: 'result', label: 'Result' }
	],
	goals: [
		{
			text: 'Add and subtract fractions with the same denominator by counting pieces',
			step: 2
		},
		{ text: 'Explain why denominators are never added', step: 4 },
		{ text: 'Rename to a common denominator, then add or subtract', step: 5 },
		{ text: 'Use the LCM to keep numbers small, and simplify the answer', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Half a km plus a third of a km',
			body: [
				'You walk $\\frac{1}{2}$ km to the bus stop. Then you walk $\\frac{1}{3}$ km more to school.',
				'How far did you walk altogether? The picture shows the answer is somewhere between $\\frac{1}{2}$ and 1. But which number?'
			],
			changes: ['+ number line in km', '+ two jumps', '+ question'],
			metrics: { first: '1/2', second: '1/3', piece: '?', result: '?' },
			scene: {
				entities: {
					...walk(130, 2, '?', { '0.5': fr(1, 2) }),
					bus: text(400, 195, 'bus stop', { size: 15, tone: 'muted' }),
					schoolT: text(600, 195, 'school', { size: 15, tone: 'muted' }),
					q: text(400, 290, '$\\frac{1}{2} + \\frac{1}{3} = ?$', { size: 34, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Same pieces',
			chapter: 'explore',
			title: 'Same-size pieces: count them',
			body: [
				'First, a friendlier sum: $\\frac{2}{7} + \\frac{3}{7}$. Both are counted in sevenths, so it is like 2 apples + 3 apples. You get 5 sevenths.',
				'The bottom number stays 7, because the <b>size of each piece doesn’t change</b> when you put them together.'
			],
			callout: {
				kind: 'tip',
				text: 'Say it in words: “2 sevenths plus 3 sevenths is 5 sevenths”. The denominator is the name of the piece, like “apples”.'
			},
			changes: ['+ two bars in sevenths merging into one'],
			metrics: { first: '2/7', second: '3/7', piece: '7ths', result: '5/7' },
			scene: {
				entities: {
					a: bar(60, 70, 300, 7, { shaded: 2, tone: 'blue', label: fr(2, 7) }),
					plus: text(400, 94, '+', { size: 32 }),
					b: bar(440, 70, 300, 7, { shaded: 3, tone: 'given', label: fr(3, 7) }),
					sumL: text(400, 172, `= ${fr(5, 7)}`, { size: 24, tone: 'result' }),
					...runs('sum', 150, 200, 500, 7, [
						[2, 'blue'],
						[3, 'given']
					]),
					calc: panel(200, 290, 400, [
						'2 sevenths + 3 sevenths = 5 sevenths',
						'$\\frac{2}{7} + \\frac{3}{7} = \\frac{5}{7}$'
					])
				}
			}
		},
		{
			short: 'The trap',
			chapter: 'predict',
			title: 'Is it two fifths?',
			body: [
				'For $\\frac{1}{2} + \\frac{1}{3}$, a tempting answer is to add the tops and add the bottoms: $\\frac{1+1}{2+3} = \\frac{2}{5}$.',
				'Could the total walk be $\\frac{2}{5}$ km?'
			],
			callout: {
				kind: 'warn',
				text: 'Never add the denominators. $\\frac{2}{5}$ is less than $\\frac{1}{2}$, but the walk was more than $\\frac{1}{2}$ km.'
			},
			changes: ['− sevenths bars', '+ comparison bars 1/2 and 2/5'],
			metrics: { first: '1/2', second: '1/3', piece: '?', result: '?' },
			predict: {
				question: 'Is $\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}$?',
				choices: [
					{ text: 'No', correct: true },
					{
						text: 'Yes',
						hint: 'Compare the bars. You walked half a km first, and then even more. Is $\\frac{2}{5}$ more than $\\frac{1}{2}$?'
					}
				]
			},
			scene: {
				entities: {
					...walk(130, 2, '?', { '0.5': fr(1, 2) }),
					half: bar(100, 232, 600, 2, { shaded: 1, tone: 'blue', label: '?' }),
					fifths: bar(100, 340, 600, 5, { shaded: 2, tone: 'given', label: '?' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...walk(130, 2, '?', { '0.5': fr(1, 2) }),
									half: bar(100, 232, 600, 2, { shaded: 1, tone: 'blue', label: fr(1, 2) }),
									fifths: bar(100, 340, 600, 5, { shaded: 2, tone: 'given', label: fr(2, 5) }),
									guide: segment(400, 222, 400, 398, { dashed: true, tone: 'accent', width: 2 }),
									cross: text(745, 364, '✗', { size: 40, tone: 'error' })
								}
							}
						}
					: {}
		},
		{
			short: 'Why it fails',
			chapter: 'derive',
			title: 'Halves and thirds are different-size pieces',
			body: [
				'You can only count pieces together when they are the <b>same size</b>. A half and a third are different sizes, so “1 piece + 1 piece = 2 pieces” means nothing. Two of what?',
				'Cut both into sixths, because 6 is a multiple of both 2 and 3. A half becomes 3 sixths, and a third becomes 2 sixths. Now every piece is a sixth.'
			],
			changes: ['~ comparison bars → 1/2 and 1/3, re-cut into sixths'],
			metrics: { first: '3/6', second: '2/6', piece: '6ths', result: '?' },
			scene: {
				entities: {
					half: bar(100, 120, 600, 6, {
						shaded: 3,
						tone: 'blue',
						label: `${fr(1, 2)} = ${fr(3, 6)}`
					}),
					fifths: bar(100, 250, 600, 6, {
						shaded: 2,
						tone: 'given',
						label: `${fr(1, 3)} = ${fr(2, 6)}`
					}),
					tag: text(400, 360, '6 is a multiple of 2 and of 3', { size: 18, tone: 'accent' })
				}
			}
		},
		{
			short: 'Add',
			chapter: 'technique',
			title: 'Now count the sixths',
			body: [
				'3 sixths + 2 sixths = 5 sixths. So you walked <b>$\\frac{5}{6}$ km</b>.',
				'On the number line, the school is at $\\frac{5}{6}$: more than a half, less than 1, as the picture promised.'
			],
			callout: {
				kind: 'concept',
				text: 'To add fractions: rename them with a common denominator, add the numerators, keep the denominator.'
			},
			changes: ['~ pieces combined', '~ dot ? → 5/6', '+ panel'],
			metrics: { first: '3/6', second: '2/6', piece: '6ths', result: '5/6' },
			scene: {
				entities: {
					...runs('sum', 100, 40, 600, 6, [
						[3, 'blue'],
						[2, 'given']
					]),
					...walk(200, 6, undefined, { [key(0.5)]: fr(3, 6), [key(5 / 6)]: fr(5, 6) }),
					calc: panel(
						250,
						265,
						300,
						[
							'$\\frac{1}{2} = \\frac{3}{6}$',
							'$\\frac{1}{3} = \\frac{2}{6}$',
							'$\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$'
						],
						{ lineH: 30, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Use the LCM',
			chapter: 'technique',
			title: 'Pick the smallest common denominator',
			body: [
				'For $\\frac{1}{6} + \\frac{3}{4}$, you could use $6 \\times 4 = 24$ as the denominator. It works, but the numbers get big.',
				'The <b>LCM</b> of 6 and 4 is 12, the smallest number both go into. $\\frac{2}{12} + \\frac{9}{12} = \\frac{11}{12}$.'
			],
			changes: ['~ new sum 1/6 + 3/4', '~ panel'],
			metrics: { first: '2/12', second: '9/12', piece: '12ths', result: '11/12' },
			scene: {
				entities: {
					a: bar(40, 80, 400, 12, { shaded: 2, tone: 'blue', label: `${fr(1, 6)} = ${fr(2, 12)}` }),
					b: bar(40, 190, 400, 12, {
						shaded: 9,
						tone: 'given',
						label: `${fr(3, 4)} = ${fr(9, 12)}`
					}),
					sumL: text(240, 270, fr(11, 12), { size: 24, tone: 'result' }),
					...runs('sum', 40, 300, 400, 12, [
						[2, 'blue'],
						[9, 'given']
					]),
					calc: panel(
						470,
						60,
						310,
						[
							'multiples of 6: 6, 12, 18, 24',
							'multiples of 4: 4, 8, 12',
							'LCM = 12',
							`${fr(1, 6)} = ${fr(2, 12)}, ${fr(3, 4)} = ${fr(9, 12)}`,
							'$\\frac{2}{12} + \\frac{9}{12} = \\frac{11}{12}$'
						],
						{ size: 16, lineH: 40, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Take away',
			chapter: 'explore',
			title: 'Subtracting works the same way',
			body: [
				'Subtracting needs the same-size pieces too. For $\\frac{3}{4} - \\frac{1}{3}$, the LCM of 4 and 3 is 12.',
				'$\\frac{3}{4} = \\frac{9}{12}$ and $\\frac{1}{3} = \\frac{4}{12}$. Take 4 twelfths away from 9 twelfths: <b>$\\frac{5}{12}$</b> is left.'
			],
			changes: ['~ new example 3/4 − 1/3', '+ leftward jump', '~ panel'],
			metrics: { first: '9/12', second: '4/12', piece: '12ths', result: '5/12' },
			scene: {
				entities: (() => {
					const line = km(270, 12, { [key(5 / 12)]: fr(5, 12), [key(9 / 12)]: fr(9, 12) });
					return {
						gone: bar(350, 60, 200, 4, {
							h: 36,
							shaded: 4,
							tone: 'error',
							label: `${fr(1, 3)} = ${fr(4, 12)}`
						}),
						a: bar(100, 130, 600, 12, { shaded: 5, tone: 'given' }),
						line,
						back: jump(at(line, 9 / 12), at(line, 5 / 12), 270, {
							height: 50,
							tone: 'error',
							label: '$-\\frac{4}{12}$'
						}),
						calc: panel(
							150,
							335,
							500,
							['$\\frac{3}{4} - \\frac{1}{3} = \\frac{9}{12} - \\frac{4}{12} = \\frac{5}{12}$'],
							{ lineH: 48 }
						)
					};
				})()
			}
		},
		{
			short: 'Tidy up',
			chapter: 'technique',
			title: 'Simplify the answer',
			body: [
				'After adding, check whether the answer can be simplified. $\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{6} + \\frac{2}{6} = \\frac{3}{6}$.',
				'3 and 6 share the factor 3, so $\\frac{3}{6} = \\frac{1}{2}$. Both are correct, but <b>$\\frac{1}{2}$ is the simplest form</b>.'
			],
			changes: ['~ new example', '+ merge animation', '~ panel'],
			metrics: { first: '1/6', second: '2/6', piece: '6ths', result: '1/2' },
			scene: {
				entities: {
					sixL: text(400, 50, `${fr(1, 6)} + ${fr(2, 6)} = ${fr(3, 6)}`, { size: 24 }),
					...runs('six', 100, 85, 600, 6, [
						[1, 'blue'],
						[2, 'given']
					]),
					half: bar(100, 200, 600, 2, { shaded: 1, tone: 'result', label: fr(1, 2) }),
					calc: panel(
						180,
						285,
						440,
						[
							'$\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{6} + \\frac{2}{6} = \\frac{3}{6}$',
							'HCF of 3 and 6 is 3',
							'$\\frac{3}{6} = \\frac{1}{2}$'
						],
						{ highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Only same-size pieces can be added or taken away.</li><li>Rename both fractions with a common denominator (the LCM keeps it small).</li><li>Add or subtract the numerators. Keep the denominator.</li><li>Never add or subtract the denominators.</li><li>Simplify the answer if you can.</li></ul>'
			],
			callout: { kind: 'next', text: 'Next: what does it mean to multiply two fractions?' },
			metrics: { first: '1/2', second: '1/3', piece: '6ths', result: '5/6' },
			scene: {
				entities: {
					...walk(170, 6, undefined, { [key(0.5)]: fr(3, 6), [key(5 / 6)]: fr(5, 6) }),
					calc: panel(
						180,
						270,
						440,
						['$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$'],
						{ lineH: 50, size: 20 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is $\\frac{2}{3} + \\frac{1}{4}$?',
			choices: [
				{ text: '$\\frac{3}{7}$' },
				{ text: '$\\frac{3}{12}$' },
				{ text: '$\\frac{11}{12}$', correct: true }
			],
			explain:
				'Rename to twelfths: $\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}$. Never add the denominators.'
		},
		{
			kind: 'choice',
			question: 'What is $\\frac{5}{6} - \\frac{1}{3}$?',
			choices: [
				{ text: '$\\frac{4}{3}$' },
				{ text: '$\\frac{1}{2}$', correct: true },
				{ text: '$\\frac{4}{6}$' }
			],
			explain:
				'$\\frac{1}{3} = \\frac{2}{6}$, so $\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$.'
		}
	]
};

export default lesson;
