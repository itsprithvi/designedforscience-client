import type { Entity, Tone } from '@dfs/engine';
import {
	at,
	counter,
	dot,
	grid,
	group,
	interval,
	machine,
	numberLine,
	rect,
	segment,
	text,
	type GridRegion
} from '@dfs/kit-math-2d';
import { isoCube } from '@dfs/kit-iso-3d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-powers-roots-logs/03-squares-cubes-and-roots.md
 * The 49 tiles t0…t48 keep their ids from the heap (step 1) to the 7 × 7
 * square (step 3). Cubes are isoCubes filled with unit blocks (`count`),
 * so they read as stacked layers. Chained machines in step 8
 * are drawn from boxes and arrows, since two machine entities side by side
 * do not fit on the stage.
 */

type Entities = Record<string, Entity>;

/** A cube of n × n × n unit blocks, stacked layer by layer, bottom corner at (ox, oy + n·s). */
const blocks = (ox: number, oy: number, n: number, s: number) =>
	isoCube({ ox, oy, s }, n, { count: n ** 3, tone: 'given' });

/** 49 loose tiles in a heap (fixed pseudo-random spots). */
function heap(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 49; i++) {
		const a = (i * 137.5 * Math.PI) / 180;
		const r = 13 * Math.sqrt(i + 1);
		out[`t${i}`] = counter(220 + r * Math.cos(a) * 1.5, 240 + r * Math.sin(a), {
			style: 'cube',
			r: 10,
			tone: 'given'
		});
	}
	return out;
}

/** The 49 tiles as a 7 × 7 square with top-left (x, y). */
function tiles7(x: number, y: number, pitch = 30): Entities {
	const out: Entities = {};
	for (let i = 0; i < 49; i++)
		out[`t${i}`] = counter(x + (i % 7) * pitch, y + Math.floor(i / 7) * pitch, {
			style: 'cube',
			r: pitch * 0.43,
			tone: 'given'
		});
	return out;
}

/** A chain "a → [r1] → b → [r2] → c" drawn with boxes and arrows, centred on y. */
function chain(
	id: string,
	y: number,
	vals: [string, string, string],
	rules: [string, string]
): Entities {
	const out: Entities = {
		[`${id}v0`]: text(160, y, vals[0], { size: 26 }),
		[`${id}v1`]: text(420, y, vals[1], { size: 26 }),
		[`${id}v2`]: text(680, y, vals[2], { size: 26, tone: 'result' })
	};
	[290, 550].forEach((cx, i) => {
		out[`${id}m${i}`] = group(cx, y, 110, 54, { style: 'box', tone: 'accent', filled: true });
		out[`${id}r${i}`] = text(cx, y, rules[i]!, { size: 20 });
		out[`${id}i${i}`] = segment(cx - 105, y, cx - 60, y, {
			arrow: 'end',
			width: 2.5,
			tone: 'accent'
		});
		out[`${id}o${i}`] = segment(cx + 60, y, cx + 105, y, {
			arrow: 'end',
			width: 2.5,
			tone: 'accent'
		});
	});
	return out;
}

const SQUARES = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144];

/** The square grown from 1 × 1 by L-shapes, one colour per layer. */
const L_TONES: Tone[] = ['given', 'blue', 'teal', 'accent', 'result'];
function lRegions(n: number): GridRegion[] {
	const out: GridRegion[] = [{ r0: 0, r1: 1, c0: 0, c1: 1, tone: L_TONES[0]! }];
	for (let k = 1; k < n; k++) {
		const tone = L_TONES[k % L_TONES.length]!;
		out.push({ r0: 0, r1: k + 1, c0: k, c1: k + 1, tone });
		out.push({ r0: k, r1: k + 1, c0: 0, c1: k, tone });
	}
	return out;
}

const NL = { x: 100, y: 330, width: 600, min: 0, max: 6, step: 1 };

const lesson: LessonInput = {
	id: 'squares-cubes-and-roots',
	title: 'Squares, cubes and roots',
	summary:
		'Build squares and cubes from tiles and blocks, then run the question backwards: how long is the side?',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['exponents'],
	metrics: [
		{ key: 'side', label: 'Side' },
		{ key: 'total', label: 'Total' },
		{ key: 'kind', label: 'Shape' }
	],
	goals: [
		{ text: 'Picture square numbers as squares of tiles', step: 2 },
		{ text: 'Find a square root by asking “which side length?”', step: 3 },
		{ text: 'Place a root between two whole numbers when it isn’t exact', step: 5 },
		{ text: 'Picture cube numbers and cube roots with blocks', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: '49 tiles in a square: how long is each side?',
			body: [
				'You have 49 square tiles. You want to lay all of them as one solid square, with no gaps and none left over.',
				'How many tiles must go along each side?'
			],
			changes: ['+ 49 loose tiles', '+ empty square outline with side = ?'],
			metrics: { side: '?', total: 49, kind: 'square' },
			scene: {
				entities: {
					...heap(),
					outline: rect(470, 110, 220, 220, { dashed: true, fill: 0, tone: 'unknown' }),
					side: text(580, 365, 'side = ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Square numbers',
			chapter: 'explore',
			title: 'A square with side $n$ holds $n^2$ tiles',
			body: [
				'A square with 3 tiles along each side has 3 rows of 3: $3 \\times 3 = 3^2 = 9$ tiles. That is why $3^2$ is called “3 squared”.',
				'The numbers you get this way, 1, 4, 9, 16, 25, 36, 49…, are called <b>square numbers</b> (or perfect squares).'
			],
			changes: ['+ growing square grid', '+ chips 1, 4, 9, 16, 25'],
			metrics: { side: 5, total: 25, kind: 'square' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'side', label: 'Side', min: 1, max: 12, value: 5 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Number(v.side);
				const cell = Math.min(50, Math.floor(300 / n));
				const chips: Entities = {};
				for (let k = 1; k <= n; k++)
					chips[`ch${k}`] = counter(480 + ((k - 1) % 6) * 52, k <= 6 ? 150 : 220, {
						r: 21,
						text: String(SQUARES[k - 1]),
						tone: k === n ? 'result' : 'given'
					});
				return {
					scene: {
						entities: {
							sq: grid(80, 50, n, n, { cell, shaded: n * n, tone: 'given' }),
							eq: text(230, 395, `$${n}^2 = ${n} \\times ${n} = ${n * n}$`, { size: 24 }),
							chipsL: text(610, 100, 'square numbers', { size: 16, tone: 'muted' }),
							...chips
						}
					},
					metrics: { side: n, total: n * n, kind: 'square' }
				};
			}
		},
		{
			short: 'Going backwards',
			chapter: 'derive',
			title: 'A square root asks: which side length?',
			body: [
				'The 49 tiles make a 7 by 7 square, because $7 \\times 7 = 49$. So each side has <b>7 tiles</b>.',
				'Going from 49 back to 7 is called taking the <b>square root</b>, written $\\sqrt{49} = 7$. It asks: <b>which number times itself makes 49?</b> Square roots undo squaring.'
			],
			callout: {
				kind: 'tip',
				text: 'If you have met negative numbers, $-7 \\times -7 = 49$ too. The √ sign always means the root that is not negative, so $\\sqrt{49} = 7$.'
			},
			changes: ['~ tiles form a 7 × 7 square', '+ machine square ↔ √'],
			metrics: { side: 7, total: 49, kind: 'square' },
			scene: {
				entities: {
					...tiles7(70, 90),
					edge: text(160, 310, '7', { size: 24, tone: 'accent' }),
					m1: machine(560, 140, 'square it', { w: 140, h: 80, input: '7', output: '49' }),
					m2: machine(560, 300, '$\\sqrt{\\;}$', {
						w: 140,
						h: 80,
						input: '7',
						output: '49',
						reverse: true,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'What is √16?',
			chapter: 'predict',
			title: 'What is $\\sqrt{16}$?',
			body: ['What is $\\sqrt{16}$?'],
			revealBody: [
				'Which number times itself makes 16? $4 \\times 4 = 16$, so $\\sqrt{16} = 4$.',
				'Halving gives 8, but an 8 by 8 square needs 64 tiles, four times too many. A square root is <b>not half</b> of the number.'
			],
			callout: {
				kind: 'warn',
				text: 'To check a square root, multiply it by itself. $8 \\times 8 = 64$, so $\\sqrt{16}$ can’t be 8.'
			},
			changes: ['− machine', '+ 4 × 4 square', '+ red 8 × 8 ghost'],
			metrics: { side: '?', total: 16, kind: 'square' },
			predict: {
				question: 'What is $\\sqrt{16}$?',
				choices: [
					{ text: '8', hint: 'That’s half of 16. Try 8 × 8: is it 16?' },
					{ text: '4', correct: true },
					{
						text: '256',
						hint: 'That’s 16 squared. A root goes the other way: which side makes 16 tiles?'
					}
				]
			},
			scene: { entities: { q: text(400, 200, '$\\sqrt{16} = ?$', { size: 56, tone: 'unknown' }) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									q: text(400, 60, '$\\sqrt{16} = 4$', { size: 40, tone: 'result' }),
									sq: grid(140, 160, 4, 4, { cell: 30, shaded: 16, tone: 'result' }),
									sqL: text(200, 310, '$4 \\times 4 = 16$', { size: 20, tone: 'result' }),
									ghost: grid(440, 150, 8, 8, { cell: 30 }),
									ghostO: rect(440, 150, 240, 240, { tone: 'error', fill: 0.08, dashed: true }),
									ghostL: text(560, 415, '8 × 8 = 64, not 16 ✗', { size: 18, tone: 'error' })
								}
							},
							metrics: { side: 4, total: 16, kind: 'square' }
						}
					: {}
		},
		{
			short: 'Between squares',
			chapter: 'derive',
			title: '$\\sqrt{20}$ is between 4 and 5',
			body: [
				'20 is not a square number. 16 tiles make a 4 by 4 square, with 4 left over. A 5 by 5 square would need 25.',
				'If you could cut tiles into pieces, a square made from exactly 20 tiles would have a side <b>between 4 and 5</b>. $\\sqrt{20}$ is a number, but not a whole number. Since $16 < 20 < 25$, we know $4 < \\sqrt{20} < 5$.'
			],
			callout: {
				kind: 'insight',
				text: 'To place any square root, find the two square numbers on either side.'
			},
			changes: [
				'~ 20 tiles: 4 × 4 plus 4 left over',
				'+ 5 × 5 outline',
				'+ number line with √20 between 4 and 5'
			],
			metrics: { side: '4 to 5', total: 20, kind: 'square' },
			scene: {
				entities: {
					sq: grid(80, 50, 4, 4, { cell: 28, shaded: 16, tone: 'given' }),
					...Object.fromEntries(
						[0, 1, 2, 3].map((i) => [
							`l${i}`,
							counter(240 + i * 32, 106, { style: 'cube', r: 12, tone: 'error' })
						])
					),
					sqL: text(200, 190, '16 + 4 left over', { size: 18 }),
					five: grid(500, 40, 5, 5, { cell: 28, shaded: 20, tone: 'given' }),
					fiveL: text(570, 205, '5 × 5 needs 25', { size: 18 }),
					nl: numberLine(NL),
					iv: interval(at(NL, 4), at(NL, 5), NL.y, { tone: 'accent' }),
					d4: dot(at(NL, 4), NL.y, { r: 7, tone: 'given' }),
					d5: dot(at(NL, 5), NL.y, { r: 7, tone: 'given' }),
					r20: dot(at(NL, Math.sqrt(20)), NL.y, {
						r: 8,
						tone: 'result',
						label: '$\\sqrt{20}$'
					}),
					ineq: text(400, 400, '$4 < \\sqrt{20} < 5$', { size: 24, tone: 'result' })
				}
			}
		},
		{
			short: 'Cube numbers',
			chapter: 'explore',
			title: 'A cube with side $n$ holds $n^3$ blocks',
			body: [
				'Now stack blocks into a cube. A cube 3 blocks along each edge has 3 layers, each a 3 by 3 square: $3 \\times 3 \\times 3 = 3^3 = 27$ blocks. That’s why $3^3$ is “3 cubed”.',
				'The numbers 1, 8, 27, 64, 125… are the <b>cube numbers</b>.'
			],
			changes: [
				'− tiles and number line',
				'+ growing cubes built in layers',
				'+ cube number chips'
			],
			metrics: { side: 3, total: 27, kind: 'cube' },
			scene: {
				entities: {
					k1: blocks(154, 248, 1, 22),
					k2: blocks(261, 226, 2, 22),
					k3: blocks(406, 204, 3, 22),
					k4: blocks(589, 182, 4, 22),
					l1: text(154, 300, '$1^3 = 1$', { size: 18 }),
					l2: text(261, 300, '$2^3 = 8$', { size: 18 }),
					l3: text(406, 300, '$3^3 = 27$', { size: 18 }),
					l4: text(589, 300, '$4^3 = 64$', { size: 18 }),
					...Object.fromEntries(
						[1, 8, 27, 64, 125].map((v, i) => [
							`ch${i}`,
							counter(200 + i * 100, 375, { r: 22, text: String(v), tone: 'given' })
						])
					)
				}
			}
		},
		{
			short: 'Cube roots',
			chapter: 'explore',
			title: 'A cube root asks: which edge length?',
			body: [
				'64 blocks make a cube 4 blocks along each edge, since $4 \\times 4 \\times 4 = 64$.',
				'Going back from 64 to 4 is the <b>cube root</b>, written $\\sqrt[3]{64} = 4$. The small 3 means “which number, used <b>three</b> times in a multiplication, makes 64?”'
			],
			changes: ['~ 64 blocks form a 4 × 4 × 4 cube', '+ cube root notation'],
			metrics: { side: 4, total: 64, kind: 'cube' },
			scene: {
				entities: {
					k4: blocks(250, 228, 4, 38),
					edge: text(168, 372, '4', { size: 24, tone: 'accent' }),
					root: text(600, 190, '$\\sqrt[3]{64} = 4$', { size: 48, tone: 'result' }),
					small: text(600, 280, 'the small 3: used three times', { size: 18, tone: 'accent' })
				}
			}
		},
		{
			short: 'Undoing',
			chapter: 'insight',
			title: 'Squaring and square-rooting cancel out',
			body: [
				'Square a number, then take the square root, and you are back where you started: $\\sqrt{6^2} = \\sqrt{36} = 6$. The other order works too: $(\\sqrt{36})^2 = 6^2 = 36$.',
				'Cubing and cube-rooting undo each other in the same way. Each pair is like walking forward, then walking back the same way.'
			],
			changes: ['− cube', '+ two chained machines for squares', '+ a pair for cubes'],
			metrics: { side: 6, total: 36, kind: 'square' },
			scene: {
				entities: {
					...chain('a', 100, ['6', '36', '6'], ['square it', '$\\sqrt{\\;}$']),
					...chain('b', 220, ['36', '6', '36'], ['$\\sqrt{\\;}$', 'square it']),
					...chain('c', 340, ['3', '27', '3'], ['cube it', '$\\sqrt[3]{\\;}$'])
				}
			}
		},
		{
			short: 'The next square',
			chapter: 'derive',
			title: 'Each square grows by an odd number of tiles',
			body: [
				'To grow a 3 by 3 square into a 4 by 4 one, add a row of 3, a column of 3 and one corner tile: $3 + 3 + 1 = 7$ tiles, in an L shape.',
				'Each L is the old side twice, plus one corner. Growing from sides 1, 2, 3, 4 adds 3, 5, 7, 9 tiles. So the gaps between square numbers are the <b>odd numbers</b>, and square numbers spread further apart as they grow.'
			],
			changes: ['− machines', '+ square growing by coloured L-shapes'],
			metrics: { side: 5, total: 25, kind: 'square' },
			scene: {
				entities: {
					sq: grid(80, 80, 5, 5, { cell: 56, regions: lRegions(5) }),
					...Object.fromEntries(
						['$1 + 3 = 4$', '$4 + 5 = 9$', '$9 + 7 = 16$', '$16 + 9 = 25$'].map((s, i) => [
							`g${i}`,
							text(560, 120 + i * 60, s, { size: 26, tone: L_TONES[i + 1] })
						])
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$n^2$ (“$n$ squared”) tiles make a square with side $n$. $n^3$ (“$n$ cubed”) blocks make a cube with edge $n$.</li><li>$\\sqrt{x}$ asks: which number, not negative, times itself makes $x$?</li><li>$\\sqrt[3]{x}$ asks: which number, used three times, makes $x$?</li><li>A root is not half the number. Check by multiplying back.</li><li>Roots of non-square numbers sit between whole numbers: $4 < \\sqrt{20} < 5$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: roots can be written as powers too, with fractions in the exponent.'
			},
			changes: ['~ summary view'],
			metrics: { side: 7, total: 49, kind: 'square' },
			scene: {
				entities: {
					...tiles7(95, 95, 30),
					r2: text(185, 340, '$\\sqrt{49} = 7$', { size: 28, tone: 'result' }),
					k4: blocks(580, 209, 4, 34),
					r3: text(580, 380, '$\\sqrt[3]{64} = 4$', { size: 28, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is $\\sqrt[3]{125}$?',
			answer: 5,
			explain: '$5 \\times 5 \\times 5 = 125$, so a cube of 125 blocks has edge 5.'
		},
		{
			kind: 'choice',
			question: 'Between which two whole numbers does $\\sqrt{50}$ lie?',
			choices: [{ text: '6 and 7' }, { text: '7 and 8', correct: true }, { text: '24 and 26' }],
			explain: '$7^2 = 49$ and $8^2 = 64$, and 50 is between them. A root is not half the number.'
		}
	]
};

export default lesson;
