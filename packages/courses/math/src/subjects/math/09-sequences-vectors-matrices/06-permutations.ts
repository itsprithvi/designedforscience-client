import type { Entity, Tone } from '@dfs/engine';
import {
	counter,
	group,
	panel,
	podium,
	rect,
	segment,
	slots,
	table,
	text,
	tileRow
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/06-permutations.md
 * Runners keep the ids r0…r7 (step 2 keeps r0…r3, relabelled A–D). The
 * 4 × 4 gold/silver grid is a table with the impossible diagonal cells
 * covered by red boxes. The BOOK step shows the 24 orders as 12 cells, each
 * holding one order and its O₁ ↔ O₂ swap; the "merge" is the panel's
 * 24 ÷ 2! = 12 rather than an animation.
 */

type Entities = Record<string, Entity>;

const TONES: Tone[] = ['given', 'blue', 'teal', 'accent', 'result', 'error', 'unknown', 'muted'];

/** Eight numbered runners along y = 90. */
const runners = (y = 90, r = 22): Entities =>
	Object.fromEntries(
		Array.from({ length: 8 }, (_, i) => [
			`r${i}`,
			counter(120 + i * 80, y, { tone: TONES[i], r, text: String(i + 1) })
		])
	);

const LETTERS = ['A', 'B', 'C', 'D'];

/** Gold (rows) × silver (columns) table for 4 runners. */
function podiumTable(): Entities {
	const X = 130;
	const Y = 140;
	const W0 = 150;
	const W = 80;
	const H = 44;
	const rows = [
		['gold ↓ silver →', ...LETTERS],
		...LETTERS.map((g, i) => [g, ...LETTERS.map((s, j) => (i === j ? '' : `${g}, ${s}`))])
	];
	const out: Entities = {
		gt: table(X, Y, rows, { colW: [W0, W, W, W, W], rowH: H, size: 17 })
	};
	LETTERS.forEach((_, i) => {
		const x = X + W0 + i * W;
		const y = Y + (i + 1) * H;
		out[`x${i}a`] = segment(x + 14, y + 8, x + W - 14, y + H - 8, { tone: 'error', width: 3 });
		out[`x${i}b`] = segment(x + 14, y + H - 8, x + W - 14, y + 8, { tone: 'error', width: 3 });
	});
	return out;
}

/** All orders of B, O₁, O₂, K paired with their O₁ ↔ O₂ swap. */
function bookPairs(): string[] {
	const items = ['B', 'O₁', 'O₂', 'K'];
	const perms: string[][] = [];
	const go = (rest: string[], acc: string[]) => {
		if (!rest.length) perms.push(acc);
		rest.forEach((x, i) => go([...rest.slice(0, i), ...rest.slice(i + 1)], [...acc, x]));
	};
	go(items, []);
	const pairs: string[] = [];
	for (const p of perms) {
		const i = p.indexOf('O₁');
		const j = p.indexOf('O₂');
		if (i > j) continue;
		const q = [...p];
		q[i] = 'O₂';
		q[j] = 'O₁';
		pairs.push(`${p.join('')} / ${q.join('')}`);
	}
	return pairs;
}

const PODIUM_SLOTS = { w: 80, h: 80, gap: 50, captions: ['Gold', 'Silver', 'Bronze'] };

const lesson: LessonInput = {
	id: 'permutations',
	title: 'Permutations: order matters',
	summary:
		'Count every possible podium in a race of 8 runners, and see where the formula comes from.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['counting-principle'],
	metrics: [
		{ key: 'n', label: 'Items' },
		{ key: 'r', label: 'Places' },
		{ key: 'ways', label: 'Arrangements' }
	],
	goals: [
		{ text: 'Count ordered choices with slots', step: 2 },
		{ text: 'Write the count as ${}^nP_r = n(n-1)\\cdots(n-r+1)$', step: 4 },
		{ text: 'Derive ${}^nP_r = \\dfrac{n!}{(n-r)!}$', step: 5 },
		{ text: 'Handle repeated letters by dividing out swaps', step: 8 }
	],
	steps: [
		{
			short: 'Podiums?',
			chapter: 'problem',
			title: 'How many different podiums?',
			body: [
				'Eight runners are in a final. The first three get gold, silver and bronze.',
				'How many <b>different podiums</b> are possible? A podium is who gets gold, who gets silver and who gets bronze.'
			],
			changes: ['+ 8 runners', '+ podium with 3 places'],
			metrics: { n: 8, r: 3, ways: '?' },
			scene: {
				entities: {
					...runners(),
					pod: podium(400, 410, { names: ['?', '?', '?'], size: 26 }),
					gL: text(400, 232, 'Gold', { size: 16, tone: 'muted' }),
					sL: text(290, 272, 'Silver', { size: 16, tone: 'muted' }),
					bL: text(510, 298, 'Bronze', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: '4 runners',
			chapter: 'explore',
			title: '4 runners, 2 medals',
			body: [
				'Start smaller: 4 runners, only gold and silver. Gold could go to any of 4. Silver goes to someone else: 3 options left.',
				'The grid shows it: 16 cells, but the 4 on the diagonal are impossible (one runner cannot win both). That leaves <b>4 × 3 = 12</b> podiums.'
			],
			changes: ['~ runners 8 → 4', '+ 4 × 4 grid', '+ diagonal crossed out', '+ panel'],
			metrics: { n: 4, r: 2, ways: 12 },
			scene: {
				entities: {
					...Object.fromEntries(
						LETTERS.map((l, i) => [
							`r${i}`,
							counter(280 + i * 80, 70, { tone: TONES[i], r: 22, text: l })
						])
					),
					...podiumTable(),
					work: panel(640, 230, 140, ['$4 \\times 3 = 12$'])
				}
			}
		},
		{
			short: '8 runners',
			chapter: 'predict',
			title: 'Back to 8 runners and 3 medals',
			body: [
				'Use slots. How many runners could take gold? Once gold is taken, how many are left for silver? Then bronze?'
			],
			changes: ['− grid', '~ runners back to 8', '+ three slots'],
			metrics: { n: 8, r: 3, ways: '?' },
			predict: {
				question: 'How many podiums with 8 runners?',
				choices: [
					{ text: '336', correct: true },
					{ text: '512', hint: 'That is 8 × 8 × 8, as if one runner could win two medals.' },
					{ text: '24', hint: 'That is 4 × 3 × 2. Start from 8 runners.' },
					{
						text: '56',
						hint: 'That counts groups of 3 without caring who got which medal. Here gold and silver are different.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...runners(),
						sl: slots(205, 190, revealed ? [8, 7, 6] : ['?', '?', '?'], PODIUM_SLOTS),
						...(revealed
							? { work: panel(250, 330, 300, ['$8 \\times 7 \\times 6 = 336$'], { highlight: 0 }) }
							: {})
					}
				},
				metrics: { n: 8, r: 3, ways: revealed ? 336 : '?' }
			})
		},
		{
			short: 'Name it',
			chapter: 'derive',
			title: 'Count down $r$ times',
			body: [
				'An ordered choice of $r$ things from $n$ different things is called a <b>permutation</b>. We write the number of them as ${}^nP_r$ (also $P(n, r)$).',
				'Fill $r$ slots, counting down by 1 each time: ${}^nP_r = n(n-1)(n-2)\\cdots$, with exactly $r$ numbers. The last slot has $n - r + 1$ options: $8 - 3 + 1 = 6$. ✓'
			],
			changes: ['~ panel to general rule', '+ brace over slots'],
			metrics: { n: 8, r: 3, ways: 336 },
			scene: {
				entities: {
					...runners(60, 20),
					brace: segment(205, 140, 545, 140, { tone: 'accent', width: 3 }),
					braceL: segment(205, 140, 205, 152, { tone: 'accent', width: 3 }),
					braceR: segment(545, 140, 545, 152, { tone: 'accent', width: 3 }),
					braceT: text(375, 122, '3 slots', { size: 16, tone: 'accent' }),
					sl: slots(205, 160, [8, 7, 6], PODIUM_SLOTS),
					work: panel(170, 290, 460, [
						'${}^8P_3 = 8 \\times 7 \\times 6 = 336$',
						'${}^nP_r = n \\times (n-1) \\times \\dots$ ($r$ numbers)',
						'last number = $n - r + 1$'
					])
				}
			}
		},
		{
			short: 'Factorial form',
			chapter: 'derive',
			title: 'Cut a full line-up short',
			body: [
				'Imagine lining up <b>all</b> 8 runners: $8!$ ways. The podium only cares about the first 3 places. The other 5 runners can be in any of $5!$ orders, and the podium does not change.',
				'So $8 \\times 7 \\times 6 = \\dfrac{8!}{5!}$. In general, <b>${}^nP_r = \\dfrac{n!}{(n-r)!}$</b>. When $r = n$, this gives $\\dfrac{n!}{0!} = n!$, because $0! = 1$.'
			],
			changes: ['+ 8 full slots split 3 | 5', '~ panel to factorial form'],
			metrics: { n: 8, r: 3, ways: 336 },
			scene: {
				entities: {
					sl: slots(69, 60, [8, 7, 6, 5, 4, 3, 2, 1], {
						w: 60,
						h: 60,
						gap: 26,
						size: 22,
						seps: ['×', '×', '|', '×', '×', '×', '×'],
						tones: ['result', 'result', 'result', 'muted', 'muted', 'muted', 'muted', 'muted']
					}),
					podL: text(168, 158, 'the podium: 3 places', { size: 16, tone: 'result' }),
					restL: text(516, 158, 'the other 5 runners: 5!', { size: 16, tone: 'muted' }),
					work: panel(
						200,
						200,
						400,
						[
							'$8! = 8 \\times 7 \\times 6 \\times 5!$',
							'$8 \\times 7 \\times 6 = \\dfrac{8!}{5!}$',
							'${}^nP_r = \\dfrac{n!}{(n-r)!}$'
						],
						{ highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Order matters',
			chapter: 'insight',
			title: 'Swap two winners, new podium',
			body: [
				'Gold A, silver B, bronze C is <b>not</b> the same result as gold C, silver B, bronze A. Ask the runners! Swapping places gives a different podium, so each order is counted separately.',
				'But if three runners were picked for a relay team with no positions, both lists would be the same team. That is a different kind of count, coming next.'
			],
			callout: {
				kind: 'warn',
				text: 'Test: "If I swap two of the chosen items, is it a different result?" Yes → permutation (order matters). No → you are choosing a group, not an order.'
			},
			changes: ['− slots', '+ two podiums', '+ team ring'],
			metrics: { n: 3, r: 3, ways: 6 },
			scene: {
				entities: {
					podA: podium(210, 280, { stepW: 75, stepH: 110, names: ['A', 'B', 'C'], size: 24 }),
					podB: podium(590, 280, { stepW: 75, stepH: 110, names: ['C', 'B', 'A'], size: 24 }),
					ne: text(400, 220, '≠', { size: 48, tone: 'error' }),
					team: group(330, 365, 200, 70, { style: 'ring', tone: 'accent' }),
					tA: counter(280, 365, { tone: TONES[0], r: 20, text: 'A' }),
					tB: counter(330, 365, { tone: TONES[1], r: 20, text: 'B' }),
					tC: counter(380, 365, { tone: TONES[2], r: 20, text: 'C' }),
					teamL: text(560, 352, 'team {A, B, C}', { size: 18 }),
					same: text(560, 382, 'same team', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'MATHS',
			chapter: 'technique',
			title: 'Arranging the letters of MATHS',
			body: [
				'All 5 letters of MATHS are different, so they can be arranged in $5! = $ <b>120</b> ways (most are not real words, but they still count).',
				'If you use only 3 of the letters, in order, there are ${}^5P_3 = 5 \\times 4 \\times 3 = $ <b>60</b> arrangements.'
			],
			changes: ['− podiums', '+ letter tiles', '+ two rows of slots'],
			metrics: { n: 5, r: 3, ways: 60 },
			interact: {
				kind: 'input',
				prompt: 'A club of 10 picks a president and a secretary. How many ways?',
				answer: 90,
				hints: [
					{ values: [100], text: 'That is 10 × 10. One person cannot hold both jobs.' },
					{
						values: [45],
						text: 'President A, secretary B differs from president B, secretary A. Count both.'
					},
					{
						values: [19],
						text: 'That is 10 + 9. The choices come one after the other, so multiply.'
					}
				],
				otherHint: 'Two slots: 10 options for president, then 9 left for secretary.'
			},
			scene: {
				entities: {
					tiles: tileRow(225, 30, ['M', 'A', 'T', 'H', 'S'], { w: 70, h: 56, size: 26, gap: 2 }),
					row1: slots(60, 140, [5, 4, 3, 2, 1], {
						w: 64,
						h: 64,
						gap: 34,
						size: 24,
						result: '$= 5! = 120$'
					}),
					row2: slots(60, 280, [5, 4, 3], {
						w: 64,
						h: 64,
						gap: 34,
						size: 24,
						result: '$= {}^5P_3 = 60$'
					})
				}
			}
		},
		{
			short: 'BOOK',
			chapter: 'derive',
			title: "BOOK has two O's",
			body: [
				"If the two O's were different, BOOK would have $4! = 24$ arrangements. But swapping the two O's gives the same word, so every word was counted <b>twice</b>.",
				'So there are $24 \\div 2 = $ <b>12</b> different arrangements. In general, divide by $k!$ for a letter repeated $k$ times, because that is how many ways the copies could swap among themselves.'
			],
			changes: ['− MATHS tiles', '+ BOOK tiles', '+ table of 24 → 12'],
			metrics: { n: 4, r: 4, ways: 12 },
			scene: {
				entities: {
					bB: counter(310, 45, { tone: 'given', r: 22, text: 'B' }),
					bO1: counter(370, 45, { tone: 'blue', r: 22, text: 'O₁' }),
					bO2: counter(430, 45, { tone: 'teal', r: 22, text: 'O₂' }),
					bK: counter(490, 45, { tone: 'given', r: 22, text: 'K' }),
					orders: (() => {
						const p = bookPairs();
						return table(
							40,
							95,
							[0, 1, 2, 3].map((r) => [p[r * 3]!, p[r * 3 + 1]!, p[r * 3 + 2]!]),
							{ colW: 240, rowH: 44, size: 17, header: false }
						);
					})(),
					work: panel(
						230,
						290,
						340,
						['$4! = 24$', 'each word counted twice', '$24 \\div 2! = 12$'],
						{
							highlight: 2,
							lineH: 32
						}
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>permutation</b> is an ordered choice: swapping items gives a new result.</li><li>${}^nP_r = n(n-1)\\cdots(n-r+1)$: fill $r$ slots counting down.</li><li>${}^nP_r = \\dfrac{n!}{(n-r)!}$: a full line-up, ignoring the order of the ones left out.</li><li>Repeated items: divide by $k!$ for each item repeated $k$ times.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: when order does <b>not</b> matter, like picking a team. You will divide out the orderings.'
			},
			changes: ['− BOOK table', '+ podium summary'],
			metrics: { n: 8, r: 3, ways: 336 },
			scene: {
				entities: {
					pod: podium(220, 400, { stepW: 90, stepH: 120 }),
					sl: slots(60, 60, [8, 7, 6], {
						...PODIUM_SLOTS,
						w: 70,
						h: 70,
						gap: 44,
						result: '$= 336$'
					}),
					rule: text(590, 300, '${}^nP_r = \\dfrac{n!}{(n-r)!}$', { size: 30, tone: 'result' }),
					box: rect(470, 250, 240, 100, { tone: 'result', fill: 0.08, width: 2 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many different arrangements are there of the letters of LEVEL?',
			answer: 30,
			explain: '5 letters with L twice and E twice: $\\frac{5!}{2!\\,2!} = \\frac{120}{4} = 30$.'
		},
		{
			kind: 'choice',
			question: 'What is ${}^6P_2$?',
			choices: [{ text: '15' }, { text: '36' }, { text: '30', correct: true }],
			explain:
				'Fill 2 slots counting down: $6 \\times 5 = 30$. 36 allows repeats; 15 ignores order (that is ${}^6C_2$).'
		}
	]
};

export default lesson;
