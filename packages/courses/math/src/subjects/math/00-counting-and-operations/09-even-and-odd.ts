import type { Entity, Tone } from '@dfs/engine';
import { counter, grid, group, panel, table, text, tile, type GridRegion } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-counting-and-operations/09-even-and-odd.md
 * Children are plain counters. In step 4 the learner taps number boxes
 * (tap, many) to colour them.
 */

type Entities = Record<string, Entity>;

const EVEN: Tone = 'blue';
const ODD: Tone = 'accent';

const child = (x: number, y: number, tone: Tone = 'given') => counter(x, y, { tone });

/** Loose crowd positions for 13 children. */
const CROWD: [number, number][] = [
	[250, 190],
	[335, 175],
	[410, 200],
	[490, 180],
	[570, 195],
	[230, 265],
	[315, 255],
	[400, 275],
	[480, 250],
	[560, 270],
	[280, 335],
	[380, 345],
	[505, 330]
];

/** Pairs in rings (2 per row) starting at (x, y), plus lone children. */
function paired(
	prefix: string,
	pairs: number,
	x: number,
	y: number,
	o: { rowGap?: number; lone?: [number, number][]; loneTone?: Tone } = {}
): Entities {
	const out: Entities = {};
	const rowGap = o.rowGap ?? 60;
	let k = 0;
	for (let p = 0; p < pairs; p++) {
		const cx = x + (p % 2) * 110;
		const cy = y + Math.floor(p / 2) * rowGap;
		out[`${prefix}Ring${p}`] = group(cx, cy, 76, 40, { tone: 'muted' });
		out[`${prefix}${k++}`] = child(cx - 16, cy);
		out[`${prefix}${k++}`] = child(cx + 16, cy);
	}
	for (const [lx, ly] of o.lone ?? []) out[`${prefix}${k++}`] = child(lx, ly, o.loneTone ?? ODD);
	return out;
}

/** A stack of n counters in two columns (pairs), lone top counter highlighted. */
function stack(
	prefix: string,
	n: number,
	cx: number,
	bottom: number,
	o: { r?: number; gap?: number; tone?: Tone; startRow?: number } = {}
): Entities {
	const out: Entities = {};
	const r = o.r ?? 8;
	const gap = o.gap ?? 20;
	for (let i = 0; i < n; i++) {
		const row = Math.floor(i / 2) + (o.startRow ?? 0);
		const lone = i === n - 1 && n % 2 === 1;
		out[`${prefix}${i}`] = counter(cx + ((i % 2) - 0.5) * gap, bottom - row * gap, {
			r,
			tone: lone ? ODD : (o.tone ?? 'given')
		});
	}
	return out;
}

/**
 * Number boxes 0–10; boxes 1…upTo (or the listed boxes) coloured even/odd,
 * box 0 blue if `zero`. With `tappable`, boxes 1–10 are tiles `box1`…`box10`
 * the learner can tap.
 */
function numberRow(
	y: number,
	upTo: number | number[],
	zero: boolean,
	stacks: boolean,
	tappable = false
): Entities {
	const cell = 50;
	const x0 = 125;
	const coloured = Array.isArray(upTo) ? upTo : Array.from({ length: upTo }, (_, i) => i + 1);
	const tone = (i: number): Tone => (i % 2 ? ODD : EVEN);
	const regions: GridRegion[] = [];
	for (const i of zero ? [0, ...coloured] : coloured)
		if (!tappable || i === 0) regions.push({ r0: 0, r1: 1, c0: i, c1: i + 1, tone: tone(i) });
	const out: Entities = { row: grid(x0, y, 1, 11, { cell, regions }) };
	for (let i = 0; i <= 10; i++) {
		const cx = x0 + i * cell + cell / 2;
		if (tappable && i > 0)
			out[`box${i}`] = tile(x0 + i * cell, y, '1', {
				w: cell,
				h: cell,
				label: String(i),
				tone: coloured.includes(i) ? tone(i) : 'muted'
			});
		else out[`num${i}`] = text(cx, y + cell / 2, String(i), { size: 20 });
		if (stacks) Object.assign(out, stack(`st${i}_`, i, cx, y - 20));
	}
	return out;
}

/** A tiny "a + b" picture: pairs as columns of two dots, singles highlighted. */
function sumPicture(id: string, a: number, b: number, cx: number, cy: number): Entities {
	const out: Entities = {};
	const cols: Tone[][] = [];
	const add = (n: number, tone: Tone) => {
		for (let i = 0; i < Math.floor(n / 2); i++) cols.push([tone, tone]);
		if (n % 2) cols.push([ODD]);
	};
	add(a, EVEN);
	add(b, 'teal');
	const gap = 13;
	cols.forEach((col, c) => {
		col.forEach((tone, r) => {
			out[`${id}_${c}_${r}`] = counter(
				cx + (c - (cols.length - 1) / 2) * gap,
				cy + (r - 0.5) * 14,
				{
					r: 5,
					tone
				}
			);
		});
	});
	return out;
}

/** Table of the three cases with a picture per row. */
function casesTable(y: number, rowH: number): Entities {
	const colW = [140, 150, 140, 280];
	const x = 45;
	const rows: [string, number, number, string, string][] = [
		['even + even', 4, 6, '$4 + 6 = 10$', 'even (no singles)'],
		['even + odd', 4, 5, '$4 + 5 = 9$', 'odd (one single)'],
		['odd + odd', 5, 7, '$5 + 7 = 12$', 'even (two singles pair)']
	];
	const out: Entities = {
		cases: table(
			x,
			y,
			[['Sum', 'Picture', 'Example', 'Result'], ...rows.map(([s, , , e, r]) => [s, '', e, r])],
			{ colW, rowH, size: 17 }
		)
	};
	rows.forEach(([, a, b], i) =>
		Object.assign(
			out,
			sumPicture(`pic${i}`, a, b, x + colW[0]! + colW[1]! / 2, y + (i + 1.5) * rowH)
		)
	);
	return out;
}

/** Step 6: a number as rods of ten (5 pairs each) plus paired ones. */
function tensAndOnes(id: string, tens: number, ones: number, x0: number): Entities {
	const out: Entities = {};
	const cy = 220;
	for (let t = 0; t < tens; t++) {
		const rx = x0 + t * 40;
		out[`${id}Rod${t}`] = group(rx, cy, 34, 104, { style: 'box', tone: EVEN });
		for (let i = 0; i < 10; i++)
			out[`${id}R${t}_${i}`] = counter(
				rx + ((i % 2) - 0.5) * 14,
				cy - 36 + Math.floor(i / 2) * 18,
				{
					r: 6,
					tone: EVEN
				}
			);
	}
	const ux = x0 + tens * 40 + 10;
	for (let i = 0; i < ones; i++) {
		const lone = i === ones - 1 && ones % 2 === 1;
		out[`${id}U${i}`] = counter(ux + ((i % 2) - 0.5) * 16, cy + 36 - Math.floor(i / 2) * 18, {
			r: 7,
			tone: lone ? ODD : 'given'
		});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'even-and-odd',
	title: 'Even and odd numbers',
	summary:
		'Pair things up and see what’s left over. That one test sorts every whole number, explains why zero is even, and predicts what happens when you add.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['division-as-sharing'],
	metrics: [
		{ key: 'n', label: 'Number' },
		{ key: 'pairs', label: 'Pairs' },
		{ key: 'left', label: 'Left over' }
	],
	goals: [
		{ text: 'Even means “pairs up with none left”; odd means “one left over”', step: 2 },
		{ text: 'Even and odd numbers take turns as you count, and 0 is even', step: 5 },
		{ text: 'The ones digit tells you whether any whole number is even or odd', step: 6 },
		{ text: 'Predict whether a sum is even or odd', step: 8 }
	],
	steps: [
		{
			short: 'Partners',
			chapter: 'problem',
			title: 'Will anyone be left without a partner?',
			body: [
				'13 children are going to play a game in pairs. Every child needs exactly one partner.',
				'Will everyone get a partner, or will someone be left out?'
			],
			changes: ['+ 13 children', '+ question text'],
			metrics: { n: 13, pairs: '?', left: '?' },
			scene: {
				entities: {
					q: text(640, 80, '13 children, play in pairs. Anyone left out?', {
						size: 22,
						anchor: 'end'
					}),
					qMark: text(655, 80, '?', { size: 28, anchor: 'start', tone: 'unknown' }),
					...Object.fromEntries(CROWD.map(([x, y], k) => [`c${k}`, child(x, y)]))
				}
			}
		},
		{
			short: 'Pair them up',
			chapter: 'explore',
			title: 'Make pairs and look at what’s left',
			body: [
				'Pair them up. 13 children make 6 pairs, and <b>1</b> child is left over. If there were 12 children, they would make 6 pairs with nobody left.',
				'A number that pairs up with <b>none left over</b> is called <b>even</b>. A number that leaves <b>one left over</b> is called <b>odd</b>. So 12 is even and 13 is odd.'
			],
			changes: [
				'+ pair rings around 6 pairs',
				'~ lone child highlighted',
				'+ second picture of 12 in 6 pairs'
			],
			metrics: { n: 13, pairs: 6, left: 1 },
			scene: {
				entities: {
					lab13: text(195, 110, '13: odd', { size: 24, tone: ODD }),
					...paired('c', 6, 110, 180, { lone: [[320, 240]] }),
					lab12: text(585, 110, '12: even', { size: 24, tone: EVEN }),
					...paired('k', 6, 530, 180)
				}
			}
		},
		{
			short: 'Never two left',
			chapter: 'derive',
			title: 'Why there’s never more than one left over',
			body: [
				'Could two children be left over? Then those two could pair with each other. You keep pairing until fewer than two remain. So the leftover is always <b>0 or 1</b>.',
				'This is division by 2 with a remainder. Even numbers give <b>remainder 0</b>, odd numbers give <b>remainder 1</b>. So an even number is always 2 × something: 12 = 2 × 6.'
			],
			changes: [
				'+ wrong picture with 3 alone',
				'~ two join a pair',
				'+ panel lines "13 ÷ 2 = 6 r 1", "12 ÷ 2 = 6 r 0"'
			],
			metrics: { n: 13, pairs: 6, left: 1 },
			scene: {
				entities: {
					...paired('w', 5, 100, 120, {
						rowGap: 55,
						lone: [
							[300, 120],
							[300, 175],
							[300, 230]
						],
						loneTone: 'error'
					}),
					wrongLab: text(200, 275, 'not finished: 3 left', { size: 18, tone: 'error' }),
					arrow: text(400, 175, '→', { size: 34, tone: 'muted' }),
					...paired('c', 6, 480, 120, { rowGap: 55, lone: [[680, 175]] }),
					rightLab: text(570, 275, '6 pairs, 1 left', { size: 18, tone: 'result' }),
					work: panel(270, 305, 260, ['$13 \\div 2 = 6$ r 1', '$12 \\div 2 = 6$ r 0'], {
						size: 20,
						lineH: 38
					})
				}
			}
		},
		{
			short: 'Taking turns',
			chapter: 'explore',
			title: 'Even, odd, even, odd…',
			body: [
				'Tap each number from 1 to 10 and see whether its counters pair up.',
				'Notice the pattern: odd, even, odd, even… Each new number adds <b>one</b> counter. If the last counter had a partner, the new one is alone. If it was alone, the new one becomes its partner. So even and odd <b>take turns</b>.'
			],
			changes: [
				'− children',
				'+ row of numbers 0–10 with paired counter stacks',
				'~ boxes colour as tapped'
			],
			metrics: { n: '?', pairs: '?', left: '?' },
			interact: {
				kind: 'tap',
				key: 'boxes',
				label: 'Tap the numbers 1 to 10',
				mode: 'many',
				targets: Array.from({ length: 10 }, (_, i) => `box${i + 1}`)
			},
			scene: { entities: {} },
			live: (v) => {
				const picked = tapped(v.boxes).map((id) => Number(id.slice(3)));
				const n = picked.at(-1);
				return {
					scene: { entities: numberRow(340, picked, false, true, true) },
					metrics:
						n === undefined
							? { n: '?', pairs: '?', left: '?' }
							: { n, pairs: Math.floor(n / 2), left: n % 2 }
				};
			}
		},
		{
			short: 'What about zero?',
			chapter: 'predict',
			title: 'Is 0 even, odd, or neither?',
			body: ['The pattern goes odd, even, odd, even from 1. What about 0? No counters at all.'],
			revealBody: [
				'Zero is <b>even</b>. With 0 counters you make 0 pairs, and <b>nothing is left over</b>. That is exactly the test for even. It also fits the pattern: 1 is odd, so the number before it must be even. And 0 ÷ 2 = 0 with remainder 0.'
			],
			callout: {
				kind: 'warn',
				text: 'Lots of people think 0 is neither even nor odd. But 0 passes the even test perfectly: no counter is without a partner.'
			},
			changes: ['+ question on box 0', '~ (after you answer) box 0 turns blue'],
			metrics: { n: 0, pairs: '?', left: '?' },
			predict: {
				question: '0 is…',
				choices: [
					{ text: 'even', correct: true },
					{ text: 'odd', hint: 'Is anything left over when you have 0 counters?' },
					{
						text: 'neither',
						hint: 'Use the test: pairs with none left over means even. Does 0 pass?'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...numberRow(340, 10, revealed, true),
						zeroRing: group(150, 365, 64, 64, {
							tone: revealed ? EVEN : 'unknown',
							dashed: !revealed
						}),
						q: text(400, 120, revealed ? '0: even' : '0: even? odd? neither?', {
							size: 28,
							tone: revealed ? 'result' : 'unknown'
						})
					}
				},
				metrics: revealed ? { n: 0, pairs: 0, left: 0 } : { n: 0, pairs: '?', left: '?' }
			})
		},
		{
			short: 'Big numbers',
			chapter: 'derive',
			title: 'Only the last digit matters',
			body: [
				'In 34, the 3 counts bundles of ten and the 4 counts single ones. Each bundle of ten is 5 pairs, so <b>every ten pairs up</b> with nothing left. Only the 4 singles decide. 4 pairs up, so 34 is even.',
				'57 is 5 tens and 7 singles. The tens all pair up; 7 leaves one over, so 57 is odd. Bigger bundles (hundreds, thousands) are made of tens, so they pair up too. For any whole number (0, 1, 2, 3, …), look at the <b>last digit</b>, called the ones digit: 0, 2, 4, 6, 8 means even; 1, 3, 5, 7, 9 means odd.'
			],
			changes: [
				'− number row',
				'+ 34 as 3 rods + 4 units, paired',
				'+ 57 as 5 rods + 7 units, paired'
			],
			metrics: { n: 57, pairs: 28, left: 1 },
			scene: {
				entities: {
					...tensAndOnes('a', 3, 4, 120),
					labA: text(165, 320, '34: even', { size: 24, tone: EVEN }),
					...tensAndOnes('b', 5, 7, 430),
					labB: text(530, 320, '57: odd', { size: 24, tone: ODD })
				}
			}
		},
		{
			short: 'Odd plus odd',
			chapter: 'predict',
			title: 'What do you get when you add two odd numbers?',
			body: [
				'Take 5 and 7. Both are odd: each has one counter without a partner. Push the two stacks together. Is the total even or odd?'
			],
			revealBody: [
				'The two lonely counters <b>pair with each other</b>. Everything is paired: 5 + 7 = 12, which is even. That happens for any two odd numbers, because there are always exactly two singles to pair up.'
			],
			changes: [
				'− 34 and 57',
				'+ stacks of 5 and 7',
				'~ (after you answer) stacks merge, the two singles pair up'
			],
			metrics: { n: 12, pairs: '?', left: '?' },
			predict: {
				question: 'odd + odd is…',
				choices: [
					{
						text: 'odd',
						hint: 'Look at the two lonely counters. What happens when they meet?'
					},
					{ text: 'even', correct: true },
					{
						text: 'it depends',
						hint: 'Every odd number has exactly one single. Two odd numbers bring exactly two.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				if (!revealed)
					return {
						scene: {
							entities: {
								q: text(400, 80, 'odd + odd = ?', { size: 30, tone: 'unknown' }),
								...stack('p', 5, 280, 330, { r: 12, gap: 30 }),
								...stack('q', 7, 520, 330, { r: 12, gap: 30, tone: 'teal' }),
								lab5: text(280, 375, '5', { size: 24 }),
								lab7: text(520, 375, '7', { size: 24 })
							}
						}
					};
				const out: Entities = {
					q: text(400, 80, 'odd + odd = even', { size: 30, tone: 'result' }),
					...stack('p', 4, 400, 330, { r: 12, gap: 30 }),
					...stack('q', 6, 400, 330, { r: 12, gap: 30, tone: 'teal', startRow: 2 }),
					p4: counter(385, 180, { r: 12, tone: 'result' }),
					q6: counter(415, 180, { r: 12, tone: 'result' }),
					lab12: text(400, 375, '$5 + 7 = 12$', { size: 24, tone: 'result' })
				};
				return { scene: { entities: out }, metrics: { n: 12, pairs: 6, left: 0 } };
			}
		},
		{
			short: 'All the cases',
			chapter: 'derive',
			title: 'Even and odd sums, all three cases',
			body: [
				'Count the singles. Even + even: no singles, so even. Even + odd: one single, so odd. Odd + odd: two singles that pair up, so even.',
				'You can now check a sum without working it out. 37 + 48 must be odd, because one is odd and one is even. (It is 85.)'
			],
			changes: ['− merged stack', '+ three-row table with pictures'],
			metrics: { n: 85, pairs: 42, left: 1 },
			scene: {
				entities: {
					...casesTable(70, 64),
					check: text(400, 370, '$37 + 48$: odd + even → odd (85)', { size: 22, tone: ODD })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Even</b>: pairs up with none left over (÷ 2 leaves remainder 0).</li><li><b>Odd</b>: one left over (÷ 2 leaves remainder 1).</li><li>Even and odd take turns, and <b>0 is even</b>.</li><li>The <b>ones digit</b> decides: 0, 2, 4, 6, 8 even; 1, 3, 5, 7, 9 odd.</li><li>even + even = even, even + odd = odd, odd + odd = even.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why the ones digit matters so much. Place value, and how ten digits can write any number.'
			},
			changes: ['+ coloured number row', '+ recap panel'],
			metrics: { n: 13, pairs: 6, left: 1 },
			scene: {
				entities: {
					...casesTable(40, 56),
					...numberRow(320, 10, true, false)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Is 3,458 even or odd?',
			choices: [
				{ text: 'odd' },
				{ text: 'even', correct: true },
				{ text: 'you have to count to find out' }
			],
			explain: 'Only the ones digit matters. It is 8, which is even, so 3,458 is even.'
		},
		{
			kind: 'choice',
			question: 'An even number plus an odd number is…',
			choices: [
				{ text: 'always even' },
				{ text: 'always odd', correct: true },
				{ text: 'sometimes even, sometimes odd' }
			],
			explain:
				'The even number pairs up completely; the odd one leaves one over, so the total has one left over.'
		}
	]
};

export default lesson;
