import type { Entity, Tone } from '@dfs/engine';
import { balance, counter, group, panel, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-counting-and-operations/05-the-equals-sign.md
 * The balance draws its own cubes in a single colour, so where a pan needs
 * mixed colours (3 red + 4 blue) the cubes are drawn as `cube` counters at
 * the exact spots the balance would use. Cubes keep ids by colour, so
 * "walking round the scale" in step 4 slides them across.
 */

type Entities = Record<string, Entity>;

const SCALE = { x: 400, y: 230, w: 440 };
const RED: Tone = 'accent';
const BLUE: Tone = 'blue';
const GREEN: Tone = 'teal';
const YELLOW: Tone = 'given';

/** Where the two pans hang for given weights (same maths as the balance renderer). */
function panPoints(left: number, right: number) {
	const deg = Math.max(-14, Math.min(14, (right - left) * 4));
	const a = (deg * Math.PI) / 180;
	const half = SCALE.w / 2;
	return {
		left: { x: SCALE.x - half * Math.cos(a), y: SCALE.y - half * Math.sin(a) },
		right: { x: SCALE.x + half * Math.cos(a), y: SCALE.y + half * Math.sin(a) }
	};
}

/** Cube counters stacked on a pan hanging from (px, py), six to a row. */
function cubesOn(cubes: [string, Tone][], px: number, py: number): Entities {
	const out: Entities = {};
	const by = py + 70;
	const n = cubes.length;
	cubes.forEach(([id, tone], i) => {
		const row = Math.floor(i / 6);
		const inRow = Math.min(6, n - row * 6);
		const col = i % 6;
		out[id] = counter(px - (inRow * 23) / 2 + col * 23 + 10, by - 12 - row * 23, {
			style: 'cube',
			r: 10,
			tone
		});
	});
	return out;
}

const run = (prefix: string, n: number, tone: Tone): [string, Tone][] =>
	Array.from({ length: n }, (_, i) => [`${prefix}${i}`, tone]);

/** A balance with our own cubes on each pan. */
function scale(
	leftCubes: [string, Tone][],
	rightCubes: [string, Tone][],
	o: { leftLabel?: string; rightLabel?: string; sign?: boolean } = {}
): Entities {
	const l = leftCubes.length;
	const r = rightCubes.length;
	const p = panPoints(l, r);
	return {
		scale: balance(SCALE.x, SCALE.y, l, r, {
			w: SCALE.w,
			leftItems: 0,
			rightItems: 0,
			leftLabel: o.leftLabel,
			rightLabel: o.rightLabel,
			sign: o.sign ?? true
		}),
		...cubesOn(leftCubes, p.left.x, p.left.y),
		...cubesOn(rightCubes, p.right.x, p.right.y)
	};
}

/** "3 + 4 = ☐ + 5", with the box in its own text so it can change colour. */
const puzzle = (box = '☐', boxTone: Tone = 'unknown', y = 60, size = 34): Entities => {
	const gap = size * 0.75;
	return {
		eqL: text(400 - gap, y, '3 + 4 =', { size, anchor: 'end' }),
		box: text(400, y, box, { size, tone: boxTone }),
		eqR: text(400 + gap, y, '+ 5', { size, anchor: 'start' })
	};
};

const RED3 = run('red', 3, RED);
const BLUE4 = run('blue', 4, BLUE);
const GREEN7 = run('green', 7, GREEN);

const CASES: Record<
	string,
	{
		statement: string;
		left: [string, Tone][];
		right: [string, Tone][];
		leftLabel: string;
		rightLabel: string;
		lifted?: number;
	}
> = {
	same: {
		statement: '$8 = 8$',
		left: run('blue', 8, BLUE),
		right: run('green', 8, GREEN),
		leftLabel: '8',
		rightLabel: '8'
	},
	plus: {
		statement: '$5 + 1 = 7$',
		left: [...run('blue', 5, BLUE), ['red0', RED]],
		right: run('green', 7, GREEN),
		leftLabel: '$5 + 1$',
		rightLabel: '7'
	},
	minus: {
		statement: '$9 - 3 = 6$',
		left: run('blue', 6, BLUE),
		right: run('green', 6, GREEN),
		leftLabel: '$9 - 3$',
		rightLabel: '6',
		lifted: 3
	}
};

const lesson: LessonInput = {
	id: 'the-equals-sign',
	title: 'What “=” really means (a balance)',
	summary:
		'The equals sign does not mean “the answer comes next”. It means both sides weigh the same, and that one idea unlocks all of algebra.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['addition-as-combining', 'subtraction-as-taking-away'],
	metrics: [
		{ key: 'left', label: 'Left pan' },
		{ key: 'right', label: 'Right pan' },
		{ key: 'level', label: 'Level?' }
	],
	goals: [
		{ text: '“=” means both sides are the same amount', step: 3 },
		{ text: 'Read equations with the answer on the left, or with sums on both sides', step: 4 },
		{ text: 'Decide whether a statement with “=” is true or false', step: 6 },
		{ text: 'Doing the same thing to both sides keeps them equal', step: 7 }
	],
	steps: [
		{
			short: 'The box puzzle',
			chapter: 'problem',
			title: 'What number goes in the box?',
			body: [
				'Here is a puzzle that trips up a lot of people, young and old.',
				'What number goes in the box? Some say 7. Some say 12. Hold your answer in your head. By the end of this lesson you will know for sure, and why.'
			],
			changes: ['+ equation with a box', '+ three answer chips'],
			metrics: { left: '?', right: '?', level: '?' },
			scene: {
				entities: {
					...puzzle('☐', 'unknown', 160, 48),
					...Object.fromEntries(
						['7', '12', '2'].flatMap((v, i): [string, Entity][] => [
							[
								`chip${i}`,
								group(290 + i * 110, 300, 80, 56, { style: 'box', tone: 'muted', dashed: true })
							],
							[`chipText${i}`, text(290 + i * 110, 300, v, { size: 26, tone: 'muted' })]
						])
					)
				}
			}
		},
		{
			short: 'A balance',
			chapter: 'explore',
			title: 'Meet the balance scale',
			body: [
				'A <b>balance scale</b> has two pans. The heavier pan goes down. If both pans hold the same weight, the beam stays <b>level</b>.',
				'We’ll use identical cubes, so the side with more cubes is heavier. Put 3 cubes on the left. The left side drops.'
			],
			changes: [
				'~ equation moves up',
				'+ balance',
				'+ 3 cubes on the left pan',
				'~ beam tilts left'
			],
			metrics: { left: 3, right: 0, level: 'no' },
			scene: { entities: { ...puzzle(), ...scale(RED3, [], { sign: false }) } }
		},
		{
			short: 'Level means equal',
			chapter: 'insight',
			title: '“=” means the pans balance',
			body: [
				'Now the left pan holds 3 + 4 cubes and the right pan holds 7. The beam is level.',
				'That is exactly what <b>=</b> says: the amount on the left is the <b>same as</b> the amount on the right. It is a statement about balance, not an instruction to write an answer.'
			],
			callout: {
				kind: 'concept',
				text: 'The equals sign “=” means “is the same amount as”. Both sides must have the same value.'
			},
			changes: ['+ 4 cubes left', '+ 7 cubes right', '~ beam level', '+ labels "3 + 4", "7", "="'],
			metrics: { left: 7, right: 7, level: 'yes' },
			scene: {
				entities: {
					...puzzle(),
					...scale([...RED3, ...BLUE4], GREEN7, { leftLabel: '$3 + 4$', rightLabel: '7' })
				}
			}
		},
		{
			short: 'Either way round',
			chapter: 'explore',
			title: '$7 = 3 + 4$ is true too',
			body: [
				'Walk round to the other side of the scale. Now the 7 cubes are on your left. Is the beam still level? Yes: nothing has moved.',
				'So <b>7 = 3 + 4</b> is as correct as 3 + 4 = 7. And with sums on both sides, like 3 + 4 = 5 + 2, both pans hold 7, so that is true as well.'
			],
			changes: ['~ scene mirrored; labels read "7 = 3 + 4"'],
			metrics: { left: 7, right: 7, level: 'yes' },
			scene: {
				entities: {
					...puzzle(),
					...scale(GREEN7, [...RED3, ...BLUE4], { leftLabel: '7', rightLabel: '$3 + 4$' })
				}
			}
		},
		{
			short: 'Back to the box',
			chapter: 'predict',
			title: 'Now solve the puzzle',
			body: [
				'Back to the puzzle: 3 + 4 = ☐ + 5. The left pan holds 7 cubes. The right pan has 5 cubes and a space for more.',
				'How many cubes must go in the space to make the beam level?'
			],
			revealBody: ['<b>2</b>. Then the right pan holds 2 + 5 = 7, the same as the left.'],
			callout: {
				kind: 'warn',
				text: 'The answer 7 comes from reading “=” as “write the answer here”. But with 7 in the box, the right pan would hold 7 + 5 = 12 and the beam would crash down on the right. The answer 12 comes from adding every number you can see.'
			},
			changes: [
				'+ 5 cubes and an empty slot on the right',
				'~ beam tilted left',
				'~ (after you answer) 2 cubes fill the slot, beam levels, box shows "2"'
			],
			metrics: { left: 7, right: 5, level: 'no' },
			predict: {
				question: '3 + 4 = ☐ + 5. The box is…',
				choices: [
					{ text: '7', hint: 'Put 7 in the right pan with the 5. Is it level?' },
					{ text: '12', hint: '12 would make the right pan hold 17. Count both pans.' },
					{ text: '2', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				if (revealed)
					return {
						scene: {
							entities: {
								...puzzle('2', 'result'),
								...scale(
									[...RED3, ...BLUE4],
									[...run('yellow', 5, YELLOW), ...run('fill', 2, 'result')],
									{
										leftLabel: '$3 + 4$',
										rightLabel: '$2 + 5$'
									}
								)
							}
						},
						metrics: { left: 7, right: 7, level: 'yes' }
					};
				const p = panPoints(7, 5);
				return {
					scene: {
						entities: {
							...puzzle(),
							scale: balance(SCALE.x, SCALE.y, 7, 5, {
								w: SCALE.w,
								leftItems: 0,
								rightItems: 5,
								rightTone: YELLOW,
								rightSlot: true,
								leftLabel: '$3 + 4$',
								rightLabel: '☐ + 5'
							}),
							...cubesOn([...RED3, ...BLUE4], p.left.x, p.left.y)
						}
					}
				};
			}
		},
		{
			short: 'True or false?',
			chapter: 'explore',
			title: 'Some “=” statements are false',
			body: [
				'A statement with “=” can be <b>true</b> or <b>false</b>. Check it with the balance.',
				'5 + 1 = 7 is false: the left pan holds 6, the right holds 7. We write that as 5 + 1 <b>≠</b> 7, where ≠ means “is not equal to”. The other two statements are true.'
			],
			changes: ['+ toggle with three statements', '~ balance updates per statement'],
			metrics: { left: 6, right: 7, level: 'no' },
			interact: {
				kind: 'toggle',
				key: 'statement',
				label: 'Statement',
				value: 'plus',
				options: [
					{ value: 'same', label: '$8 = 8$' },
					{ value: 'plus', label: '$5 + 1 = 7$' },
					{ value: 'minus', label: '$9 - 3 = 6$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = CASES[String(v.statement)] ?? CASES.plus!;
				const l = c.left.length;
				const r = c.right.length;
				const level = l === r;
				const lifted: Entities = {};
				if (c.lifted) {
					const p = panPoints(l, r).left;
					for (let i = 0; i < c.lifted; i++)
						lifted[`lift${i}`] = counter(p.x - 50 - i * 24, p.y + 15, {
							style: 'cube',
							r: 10,
							tone: 'muted',
							crossed: true
						});
				}
				return {
					scene: {
						entities: {
							statement: text(400, 60, c.statement, { size: 34 }),
							verdict: text(400, 115, level ? 'true' : 'false', {
								size: 26,
								tone: level ? 'result' : 'error'
							}),
							...scale(c.left, c.right, { leftLabel: c.leftLabel, rightLabel: c.rightLabel }),
							...lifted
						}
					},
					metrics: { left: l, right: r, level: level ? 'yes' : 'no' }
				};
			}
		},
		{
			short: 'Same to both sides',
			chapter: 'derive',
			title: 'Why you must change both sides together',
			body: [
				'Start level: 4 cubes on each pan. Add 2 cubes to the left only, and the beam tips. The two sides are no longer equal.',
				'Add 2 to the right as well, and it is level again. Both pans grew by the same amount, so they still match. Taking the same number off both sides works the same way.'
			],
			callout: {
				kind: 'insight',
				text: 'If two sides are equal, they stay equal when you do the <b>same thing to both</b>. This is the key to solving equations in algebra.'
			},
			changes: [
				'~ pans reset to 4 and 4',
				'+ 2 cubes left (tilt)',
				'+ 2 cubes right (level)',
				'− 1 cube from each side (level)'
			],
			metrics: { left: 5, right: 5, level: 'yes' },
			scene: {
				entities: {
					stages: panel(
						180,
						25,
						440,
						[
							'$4 = 4$',
							'$4 + 2 \\ne 4$ (tips)',
							'$4 + 2 = 4 + 2$ (level)',
							'$4 + 2 - 1 = 4 + 2 - 1$ (level)'
						],
						{ size: 18, lineH: 32, highlight: 3 }
					),
					...scale(
						[...run('blue', 4, BLUE), ['red0', RED]],
						[...run('green', 4, GREEN), ['red1', RED]],
						{ leftLabel: '$4 + 2 - 1$', rightLabel: '$4 + 2 - 1$' }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>=</b> means “is the same amount as”. Both sides must balance.</li><li>The answer can be on either side: 7 = 3 + 4 is true.</li><li>Both sides can be sums: 3 + 4 = 2 + 5.</li><li><b>≠</b> means “is not equal to”: 5 + 1 ≠ 7.</li><li>Doing the <b>same thing to both sides</b> keeps them equal.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: adding the same number again and again has its own name, multiplication.'
			},
			changes: ['− toggle', '+ recap panel'],
			metrics: { left: 7, right: 7, level: 'yes' },
			scene: {
				entities: {
					rules: panel(
						180,
						20,
						440,
						[
							'$=$ means “is the same amount as”',
							'$7 = 3 + 4$ is true',
							'$3 + 4 = 2 + 5$',
							'$5 + 1 \\ne 7$',
							'Same thing to both sides keeps them equal'
						],
						{ title: 'Rules', size: 16, lineH: 30 }
					),
					...scale(
						[...RED3, ...BLUE4],
						[...run('fill', 2, 'result'), ...run('yellow', 5, YELLOW)],
						{
							leftLabel: '$3 + 4$',
							rightLabel: '$2 + 5$'
						}
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Fill the box so both sides balance: 6 + 2 = 4 + ☐',
			answer: 4,
			explain: 'The left side is 8, so the right side must also be 8, and $4 + 4 = 8$.'
		},
		{
			kind: 'choice',
			question: 'Is $8 = 5 + 3$ a true statement?',
			choices: [
				{ text: 'No, the answer must come after “=”' },
				{ text: 'No, because 8 is bigger' },
				{ text: 'Yes, both sides are 8', correct: true }
			],
			explain:
				'“=” means both sides are the same amount. It does not matter which side the sum is on.'
		}
	]
};

export default lesson;
