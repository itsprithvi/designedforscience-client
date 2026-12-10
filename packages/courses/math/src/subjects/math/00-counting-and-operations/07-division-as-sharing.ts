import type { Entity, Tone } from '@dfs/engine';
import { counter, group, panel, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-counting-and-operations/07-division-as-sharing.md
 * Laddoos keep the ids l0…l13 through the sharing steps, so they slide from
 * the tray to the plates, into boxes and into the array. Laddoo k is dealt
 * to friend k % 3 in round ⌊k / 3⌋, which is also its row and column in the
 * 3 × 4 array.
 */

type Entities = Record<string, Entity>;

const TRAY = { x: 400, y: 120 };
const PLATE_Y = 320;
const PLATES3 = [200, 400, 600];
const NAMES = ['Meera', 'Tom', 'Arjun'];

const laddoo = (x: number, y: number, tone: Tone = 'given') => counter(x, y, { r: 13, tone });

const tray = () => group(TRAY.x, TRAY.y, 300, 110, { style: 'tray', tone: 'muted' });

/** Small jitter so the pile on the tray looks loose. */
const JIT: [number, number][] = [
	[0, 3],
	[-4, -2],
	[5, 0],
	[-2, 4],
	[3, -3],
	[-5, 1],
	[2, 2],
	[4, -4],
	[-3, 0],
	[1, 4],
	[-4, -3],
	[3, 2]
];

/** The first n laddoos in a loose pile on the tray. */
function pile(n: number): Entities {
	const out: Entities = {};
	for (let k = 0; k < n; k++) {
		const r = Math.floor(k / 4);
		const c = k % 4;
		const [jx, jy] = JIT[k % JIT.length]!;
		out[`l${k}`] = laddoo(TRAY.x + (c - 1.5) * 48 + jx, TRAY.y + (r - 1) * 32 + jy / 2);
	}
	return out;
}

const plates3 = (): Entities =>
	Object.fromEntries(
		PLATES3.map((x, p) => [
			`plate${p}`,
			group(x, PLATE_Y, 160, 90, {
				style: 'plate',
				tone: 'muted',
				label: NAMES[p],
				labelPos: 'bottom'
			})
		])
	);

/** The first n laddoos dealt round by round onto the three plates. */
function dealt(n: number): Entities {
	const out: Entities = {};
	for (let k = 0; k < n; k++)
		out[`l${k}`] = laddoo(PLATES3[k % 3]! + (Math.floor(k / 3) - 1.5) * 30, PLATE_Y);
	return out;
}

/** Laddoos as a 3 × 4 array: row = friend, column = round. */
function array(x0: number, y0: number, gap: number): Entities {
	const out: Entities = {};
	for (let k = 0; k < 12; k++)
		out[`l${k}`] = laddoo(x0 + Math.floor(k / 3) * gap, y0 + (k % 3) * gap);
	return out;
}

/** Step 6/7: 17 marbles and 5 children's plates. */
const PLATES5 = [120, 260, 400, 540, 680];
const plates5 = (): Entities =>
	Object.fromEntries(
		PLATES5.map((x, p) => [
			`plate${p}`,
			group(x, PLATE_Y, 120, 80, { style: 'plate', tone: 'muted' })
		])
	);
const marble = (x: number, y: number, tone: Tone = 'blue') =>
	counter(x, y, { style: 'marble', r: 13, tone });

function marblesOnTray(): Entities {
	const out: Entities = {};
	for (let k = 0; k < 17; k++)
		out[`m${k}`] = marble(TRAY.x + ((k % 6) - 2.5) * 40, TRAY.y + (Math.floor(k / 6) - 1) * 30);
	return out;
}

/** 17 marbles dealt in 3 rounds; the last 2 stay on the tray. `hopped` tints round 3. */
function marblesDealt(hopped = false): Entities {
	const out: Entities = {};
	for (let k = 0; k < 15; k++) {
		const round = Math.floor(k / 5);
		out[`m${k}`] = marble(
			PLATES5[k % 5]! + (round - 1) * 30,
			PLATE_Y,
			hopped && round === 2 ? 'teal' : 'blue'
		);
	}
	out.m15 = marble(TRAY.x - 20, TRAY.y, 'accent');
	out.m16 = marble(TRAY.x + 20, TRAY.y, 'accent');
	return out;
}

const CASES: Record<
	string,
	{ total: number; groups: number; each: number | string; left: number | string }
> = {
	by1: { total: 6, groups: 1, each: 6, left: 0 },
	self: { total: 6, groups: 6, each: 1, left: 0 },
	zeroTop: { total: 0, groups: 3, each: 0, left: 0 },
	by0: { total: 6, groups: 0, each: 'no answer', left: '—' }
};

function divisionCard(key: string): Entities {
	const out: Entities = {};
	const row = (n: number, w: number, h: number, per: number) => {
		const gap = Math.min(170, 640 / n);
		for (let p = 0; p < n; p++) {
			const x = 400 + (p - (n - 1) / 2) * gap;
			out[`plate${p}`] = group(x, 280, w, h, { style: 'plate', tone: 'muted' });
			for (let i = 0; i < per; i++) out[`c${p}_${i}`] = laddoo(x + (i - (per - 1) / 2) * 30, 280);
		}
	};
	switch (key) {
		case 'self':
			out.eq = text(400, 110, '$6 \\div 6 = 1$', { size: 34, tone: 'result' });
			row(6, 80, 60, 1);
			break;
		case 'zeroTop':
			out.eq = text(400, 110, '$0 \\div 3 = 0$', { size: 34, tone: 'result' });
			row(3, 140, 80, 0);
			break;
		case 'by0':
			out.eq = text(400, 80, '$6 \\div 0 = ?$', { size: 34, tone: 'unknown' });
			out.none = text(400, 135, 'no answer', { size: 26, tone: 'error' });
			for (let b = 0; b < 5; b++)
				out[`box${b}`] = group(160 + b * 120, 260, 90, 56, {
					style: 'box',
					tone: 'muted',
					dashed: true,
					label: '0',
					labelPos: 'top'
				});
			out.packed = text(400, 340, 'packed so far: 0 (never 6)', { size: 20, tone: 'muted' });
			for (let i = 0; i < 6; i++) out[`c${i}`] = laddoo(325 + i * 30, 395);
			break;
		default:
			out.eq = text(400, 110, '$6 \\div 1 = 6$', { size: 34, tone: 'result' });
			row(1, 240, 90, 6);
	}
	return out;
}

const lesson: LessonInput = {
	id: 'division-as-sharing',
	title: 'Division: sharing, grouping, remainders',
	summary:
		'Division shares things out fairly, or packs them into equal groups. See why it undoes multiplication, what a remainder is, and why you can’t divide by zero.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['multiplication-as-repeated-addition', 'subtraction-as-taking-away'],
	metrics: [
		{ key: 'total', label: 'Total' },
		{ key: 'groups', label: 'Groups' },
		{ key: 'each', label: 'Each' },
		{ key: 'left', label: 'Left over' }
	],
	goals: [
		{ text: 'Division as fair sharing', step: 2 },
		{ text: 'Division as making equal groups', step: 3 },
		{ text: 'Division undoes multiplication', step: 4 },
		{
			text: 'Remainders, and why a remainder is always smaller than the number you divide by',
			step: 7
		},
		{ text: 'Dividing by zero has no answer', step: 8 }
	],
	steps: [
		{
			short: 'Fair shares',
			chapter: 'problem',
			title: 'How many laddoos does each friend get?',
			body: [
				'You have 12 laddoos and 3 friends. You want to be fair: everyone gets the same number, and you share out as many as you can.',
				'How many does each friend get? Let’s share them and watch closely.'
			],
			changes: ['+ tray with 12 laddoos', '+ 3 empty plates', '+ "? each"'],
			metrics: { total: 12, groups: 3, each: '?', left: '?' },
			scene: {
				entities: {
					tray: tray(),
					...pile(12),
					...plates3(),
					q: text(670, TRAY.y, '? each', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Deal them out',
			chapter: 'explore',
			title: 'Share one at a time, round and round',
			body: [
				'Give one laddoo to each friend, then another round, then another. After 4 rounds the tray is empty.',
				'Each friend has <b>4</b>. Splitting a number into equal shares is called <b>division</b>. We write <b>12 ÷ 3 = 4</b>, read “12 divided by 3 equals 4”.'
			],
			callout: {
				kind: 'concept',
				text: 'In 12 ÷ 3 = 4, the 12 is the number being shared, the 3 is the number you divide by (the <b>divisor</b>), and the 4 is the answer (the <b>quotient</b>).'
			},
			changes: [
				'~ laddoos dealt onto plates in 4 rounds',
				'~ "?" → "4"',
				'+ panel line "12 ÷ 3 = 4"'
			],
			metrics: { total: 12, groups: 3, each: 4, left: 0 },
			scene: {
				entities: {
					tray: tray(),
					...plates3(),
					...dealt(12),
					round: text(400, 222, 'Round 4', { size: 20, tone: 'muted' }),
					q: text(670, TRAY.y, '4 each', { size: 28, tone: 'result' }),
					work: panel(40, 90, 190, ['$12 \\div 3 = 4$'], { size: 22, lineH: 40 })
				}
			}
		},
		{
			short: 'Packing boxes',
			chapter: 'explore',
			title: 'Or: how many boxes of 3?',
			body: [
				'Here is a different question with the same numbers. A sweet shop packs laddoos in boxes of 3. How many boxes can it fill with 12?',
				'Take away 3 at a time: 12, 9, 6, 3, 0. That is <b>4</b> boxes. This is division too, 12 ÷ 3 = 4, but now 3 is the <b>size</b> of each group and 4 is the number of groups.'
			],
			callout: {
				kind: 'insight',
				text: 'Division answers two questions. “How many in each share?” and “How many groups of this size?” Both give the same number.'
			},
			changes: ['~ plates replaced by boxes of 3', '+ 4 filled boxes', '+ label "4 boxes"'],
			metrics: { total: 12, groups: 4, each: 3, left: 0 },
			scene: {
				entities: {
					tray: tray(),
					...Object.fromEntries(
						[160, 320, 480, 640].map((x, b) => [
							`box${b}`,
							group(x, PLATE_Y, 120, 60, { style: 'box', tone: 'muted' })
						])
					),
					...Object.fromEntries(
						Array.from({ length: 12 }, (_, k) => [
							`l${k}`,
							laddoo([160, 320, 480, 640][Math.floor(k / 3)]! + ((k % 3) - 1) * 32, PLATE_Y)
						])
					),
					boxes: text(400, 395, '4 boxes', { size: 26, tone: 'result' })
				}
			}
		},
		{
			short: 'Undo multiplication',
			chapter: 'derive',
			title: 'Why division undoes multiplication',
			body: [
				'Put each friend’s 4 laddoos in a row. You get 3 rows of 4: that is the array for <b>3 × 4 = 12</b>.',
				'Sharing 12 into 3 rows gives 4 in each: 12 ÷ 3 = 4. Read the same array by columns: 4 columns of 3, so 12 ÷ 4 = 3. Division and multiplication describe the <b>same array</b>, so one undoes the other.'
			],
			callout: {
				kind: 'tip',
				text: 'To find 12 ÷ 3, ask “3 times what makes 12?” Your times tables already hold every division answer.'
			},
			changes: ['− boxes', '~ laddoos form a 3 × 4 array', '+ fact-family lines'],
			metrics: { total: 12, groups: 3, each: 4, left: 0 },
			scene: {
				entities: {
					...Object.fromEntries(
						[0, 1, 2].map((r) => [
							`rowRing${r}`,
							group(290, 180 + r * 60, 240, 46, { tone: 'blue', dashed: true })
						])
					),
					...array(200, 180, 60),
					rowsLabel: text(290, 125, '3 rows of 4', { size: 20, tone: 'blue' }),
					colsLabel: text(290, 345, '4 columns of 3', { size: 20, tone: 'muted' }),
					family: panel(
						480,
						140,
						240,
						['$3 \\times 4 = 12$', '$4 \\times 3 = 12$', '$12 \\div 3 = 4$', '$12 \\div 4 = 3$'],
						{ size: 22, lineH: 40, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Left over',
			chapter: 'explore',
			title: 'What if it doesn’t share out exactly?',
			body: [
				'Now there are 14 laddoos. Deal them out: after 4 rounds each friend has 4, and <b>2</b> are left. Two is not enough for another full round.',
				'The leftover is called the <b>remainder</b>. We write 14 ÷ 3 = 4 <b>remainder 2</b> (often shortened to “4 r 2”). Check it: 3 plates of 4 is 12, and 12 + 2 = 14.'
			],
			changes: [
				'~ tray now holds 14',
				'~ deal 4 rounds',
				'+ 2 leftover laddoos highlighted',
				'+ panel "14 ÷ 3 = 4 r 2" and check "3 × 4 + 2 = 14"'
			],
			metrics: { total: 14, groups: 3, each: 4, left: 2 },
			scene: {
				entities: {
					tray: tray(),
					...plates3(),
					...dealt(12),
					l12: laddoo(TRAY.x - 20, TRAY.y, 'accent'),
					l13: laddoo(TRAY.x + 20, TRAY.y, 'accent'),
					q: text(670, TRAY.y, '4 each', { size: 28, tone: 'result' }),
					work: panel(30, 70, 210, ['$14 \\div 3 = 4$ r 2', '$3 \\times 4 + 2 = 14$'], {
						size: 20,
						lineH: 40
					})
				}
			}
		},
		{
			short: 'Your turn',
			chapter: 'predict',
			title: 'Share 17 among 5',
			body: [
				'17 marbles are shared among 5 children. How many does each get, and how many are left?'
			],
			revealBody: [
				'3 rounds use up 15 marbles (5 × 3 = 15). <b>2</b> are left, too few for another round. So 17 ÷ 5 = <b>3 r 2</b>.'
			],
			changes: [
				'~ 17 counters, 5 plates',
				'+ "17 ÷ 5 = ? r ?"',
				'~ (after you answer) deal 3 rounds, 2 left, text fills in'
			],
			metrics: { total: 17, groups: 5, each: '?', left: '?' },
			predict: {
				question: '17 ÷ 5 is…',
				choices: [
					{ text: '3 r 2', correct: true },
					{ text: '2 r 7', hint: 'With 7 left over, could you give everyone one more?' },
					{ text: '4 r 3', hint: '4 each needs 5 × 4 = 20 marbles. Do you have that many?' }
				]
			},
			scene: {
				entities: {
					tray: tray(),
					...marblesOnTray(),
					...plates5(),
					q: text(670, TRAY.y, '17 ÷ 5 = ? r ?', { size: 24, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									tray: tray(),
									...marblesDealt(),
									...plates5(),
									q: text(670, TRAY.y, '17 ÷ 5 = 3 r 2', { size: 24, tone: 'result' })
								}
							},
							metrics: { total: 17, groups: 5, each: 3, left: 2 }
						}
					: {}
		},
		{
			short: 'How big can it be?',
			chapter: 'prove',
			title: 'Why the remainder is smaller than the divisor',
			body: [
				'Suppose someone stops sharing early: 2 each, with 7 left. But 7 is enough to give each of the 5 children another one. Do that, and you get 3 each with 2 left.',
				'You keep dealing rounds until the leftover is <b>too small for another round</b>. So the remainder must always be <b>smaller than the number you divide by</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'If your remainder is as big as the divisor (or bigger), you stopped too soon. Share another round.'
			},
			changes: ['+ wrong "2 r 7" state', '~ one more round dealt', '~ result "3 r 2"'],
			metrics: { total: 17, groups: 5, each: 3, left: 2 },
			scene: {
				entities: {
					tray: tray(),
					...marblesDealt(true),
					...plates5(),
					wrong: text(670, 85, '2 r 7', { size: 26, tone: 'error' }),
					q: text(670, 145, '3 r 2', { size: 30, tone: 'result' }),
					work: panel(30, 70, 210, ['2 each, 7 left', 'one more round', '3 each, 2 left'], {
						size: 16,
						lineH: 30,
						highlight: 2
					})
				}
			}
		},
		{
			short: 'Zero and one',
			chapter: 'derive',
			title: 'Dividing with 1 and 0',
			body: [
				'6 ÷ 1: one group holds all 6. 6 ÷ 6: six groups of 1. 0 ÷ 3: nothing to share, so everyone gets 0.',
				'Now 6 ÷ 0. Ask: “0 times what makes 6?” Groups of 0 hold nothing. Add as many empty boxes as you like, and the total stays 0. It can never reach 6. So <b>dividing by zero has no answer</b>. We say it is <b>undefined</b>.'
			],
			changes: ['− marbles', '+ toggle with four division cards'],
			metrics: { total: 6, groups: 1, each: 6, left: 0 },
			interact: {
				kind: 'toggle',
				key: 'card',
				label: 'Card',
				value: 'by1',
				options: [
					{ value: 'by1', label: '$6 \\div 1$' },
					{ value: 'self', label: '$6 \\div 6$' },
					{ value: 'zeroTop', label: '$0 \\div 3$' },
					{ value: 'by0', label: '$6 \\div 0$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const key = String(v.card) in CASES ? String(v.card) : 'by1';
				const c = CASES[key]!;
				return {
					scene: { entities: divisionCard(key) },
					metrics: { total: c.total, groups: c.groups, each: c.each, left: c.left }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Division</b> shares into equal parts, or counts how many equal groups fit.</li><li>12 ÷ 3 = 4 because 3 × 4 = 12: division <b>undoes</b> multiplication.</li><li>What is left over is the <b>remainder</b>. It is always smaller than the divisor.</li><li>Check: divisor × quotient + remainder = the number you started with.</li><li>n ÷ 1 = n, n ÷ n = 1 (for n not 0), 0 ÷ n = 0, and <b>n ÷ 0 has no answer</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: some rules about order and grouping that make calculations much faster.'
			},
			changes: ['− toggle', '+ recap panel'],
			metrics: { total: 12, groups: 3, each: 4, left: 0 },
			scene: {
				entities: {
					...array(110, 180, 55),
					rules: panel(
						340,
						80,
						430,
						[
							'$12 \\div 3 = 4$ because $3 \\times 4 = 12$',
							'remainder < divisor',
							'divisor × quotient + remainder = start',
							'$n \\div 1 = n$,  $n \\div n = 1$,  $0 \\div n = 0$',
							'$n \\div 0$ has no answer'
						],
						{ title: 'Rules', size: 17, lineH: 34 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'24 samosas are shared fairly among 4 friends. How many samosas does each friend get?',
			answer: 6,
			unit: 'samosas',
			explain: '$24 \\div 4 = 6$, because $4 \\times 6 = 24$.'
		},
		{
			kind: 'choice',
			question: 'Someone writes $20 \\div 6 = 2$ r 8. What is wrong?',
			choices: [
				{ text: 'Nothing, it is correct' },
				{ text: 'The remainder 8 is bigger than 6, so another group of 6 fits', correct: true },
				{ text: 'A remainder must always be 0' }
			],
			explain: 'While 6 or more are left, you can make another group. The right answer is 3 r 2.'
		}
	]
};

export default lesson;
