import type { Entity, Tone } from '@dfs/engine';
import {
	counter,
	grid,
	group,
	panel,
	rect,
	segment,
	text,
	tree,
	type GridRegion,
	type TreeNode
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/09-probability-trees.md
 * Marbles keep the ids mk0…mk4 (3 red, then 2 blue); the marble tree keeps
 * its node ids S, R, B, RR, RB, BR, BB so its branches relabel in place.
 * The 5 × 5 grid cannot morph into the area model, so step 5 swaps it for
 * rectangles at a smaller size. In step 8 the sixth coin is drawn as the
 * root node "?" of its own small fork.
 */

type Entities = Record<string, Entity>;

const F = (a: number, b: number) => `$\\frac{${a}}{${b}}$`;

/* Step 2–3: the coin sample space. */
const GX = 200;
const GY = 130;
const GC = 90;

function coinGrid(filled: boolean): Entities {
	const cell = (r: number, c: number, tone: Tone, label: string): GridRegion => ({
		r0: r,
		c0: c,
		r1: r + 1,
		c1: c + 1,
		tone,
		label
	});
	return {
		space: grid(GX, GY, 2, 2, {
			cell: GC,
			regions: filled
				? [
						cell(0, 0, 'result', 'HH'),
						cell(0, 1, 'accent', 'HT'),
						cell(1, 0, 'accent', 'TH'),
						cell(1, 1, 'muted', 'TT')
					]
				: []
		}),
		top: text(GX + GC, GY - 58, '2nd flip', { size: 16, tone: 'muted' }),
		topH: text(GX + GC / 2, GY - 22, 'H', { size: 18 }),
		topT: text(GX + GC * 1.5, GY - 22, 'T', { size: 18 }),
		left: text(GX - 52, GY + GC, '1st flip', { size: 16, tone: 'muted', anchor: 'end' }),
		leftH: text(GX - 20, GY + GC / 2, 'H', { size: 18 }),
		leftT: text(GX - 20, GY + GC * 1.5, 'T', { size: 18 })
	};
}

const smallCoins = (): Entities => ({
	c1: counter(70, 60, { style: 'coin', tone: 'accent', r: 22, text: '?' }),
	c2: counter(130, 60, { style: 'coin', tone: 'accent', r: 22, text: '?' })
});

/** A two-level tree; `a`/`b` name the two outcomes, `lab` the branch labels. */
interface TwoLevel {
	x: number;
	dx: number;
	a: string;
	b: string;
	first: [string, string];
	second: [[string, string], [string, string]];
	ends?: string[];
	endTones?: (Tone | undefined)[];
	glow?: string[];
	faded?: boolean;
	r?: number;
	root?: string;
	endGap?: number;
}

function twoLevel(id: string, o: TwoLevel): Entities {
	const y0 = 235;
	const { x, dx, a, b } = o;
	const ys = [105, 195, 275, 365];
	const names = [a + a, a + b, b + a, b + b];
	const glow = new Set(o.glow ?? []);
	const node = (nid: string, nx: number, ny: number, label: string): TreeNode => ({
		id: nid,
		x: nx,
		y: ny,
		label,
		tone: glow.has(nid) ? 'result' : undefined,
		faded: o.faded
	});
	const nodes: TreeNode[] = [
		node('S', x, y0, o.root ?? 'start'),
		node(a, x + dx, 150, a),
		node(b, x + dx, 320, b),
		...names.map((n, i) => node(n, x + 2 * dx, ys[i]!, n))
	];
	const out: Entities = {
		[id]: tree(
			nodes,
			[
				['S', a, o.first[0]],
				['S', b, o.first[1]],
				[a, a + a, o.second[0][0]],
				[a, a + b, o.second[0][1]],
				[b, b + a, o.second[1][0]],
				[b, b + b, o.second[1][1]]
			],
			{ r: o.r ?? 22 }
		)
	};
	(o.ends ?? []).forEach((t, i) => {
		if (t)
			out[`${id}e${i}`] = text(x + 2 * dx + (o.endGap ?? 44), ys[i]!, t, {
				size: 16,
				anchor: 'start',
				tone: o.endTones?.[i]
			});
	});
	return out;
}

const COIN_TREE = (): Entities =>
	twoLevel('ct', {
		x: 470,
		dx: 110,
		a: 'H',
		b: 'T',
		first: [F(1, 2), F(1, 2)],
		second: [
			[F(1, 2), F(1, 2)],
			[F(1, 2), F(1, 2)]
		],
		ends: [F(1, 4), F(1, 4), F(1, 4), F(1, 4)],
		glow: ['HH']
	});

/* Marbles: 3 red, 2 blue. */
function bagOf(cx: number, cy: number, inside: number[], w = 140, h = 130): Entities {
	const out: Entities = { bag: group(cx, cy, w, h, { style: 'jar', tone: 'muted' }) };
	const spots = [
		[-36, -14],
		[0, -14],
		[36, -14],
		[-18, 22],
		[18, 22]
	];
	inside.forEach((m, k) => {
		const [dx, dy] = spots[k]!;
		out[`mk${m}`] = counter(cx + dx!, cy + 6 + dy!, {
			style: 'marble',
			tone: m < 3 ? 'error' : 'blue',
			r: 14
		});
	});
	return out;
}

const WITH = {
	first: [F(3, 5), F(2, 5)] as [string, string],
	second: [
		[F(3, 5), F(2, 5)],
		[F(3, 5), F(2, 5)]
	] as [[string, string], [string, string]]
};
const WITHOUT = {
	first: [F(3, 5), F(2, 5)] as [string, string],
	second: [
		[F(2, 4), F(2, 4)],
		[F(3, 4), F(1, 4)]
	] as [[string, string], [string, string]]
};

/* Step 4: the 5 × 5 grid of pairs. */
const PX = 330;
const PY = 110;
const PC = 50;

function pairGrid(): Entities {
	const out: Entities = {
		pairs: grid(PX, PY, 5, 5, {
			cell: PC,
			regions: [{ r0: 0, c0: 0, r1: 3, c1: 3, tone: 'error', label: '9' }]
		}),
		pTop: text(PX + 2.5 * PC, PY - 58, '2nd pick', { size: 16, tone: 'muted' }),
		pLeft: text(PX - 40, PY + 2.5 * PC, '1st pick', { size: 16, tone: 'muted', anchor: 'end' }),
		pNote: text(PX + 2.5 * PC, PY + 5 * PC + 30, '25 equally likely pairs', { size: 17 })
	};
	for (let i = 0; i < 5; i++) {
		const tone: Tone = i < 3 ? 'error' : 'blue';
		out[`pt${i}`] = counter(PX + (i + 0.5) * PC, PY - 22, { style: 'marble', tone, r: 11 });
		out[`pl${i}`] = counter(PX - 20, PY + (i + 0.5) * PC, { style: 'marble', tone, r: 11 });
	}
	return out;
}

/** Step 5: the unit square area model. */
function areaModel(): Entities {
	const x = 40;
	const y = 110;
	const s = 200;
	return {
		amAll: rect(x, y, s, s, { tone: 'ink', fill: 0, width: 2 }),
		am1: rect(x, y, (s * 3) / 5, s, { tone: 'error', fill: 0.25, width: 1.5 }),
		am2: rect(x, y, (s * 3) / 5, (s * 3) / 5, { tone: 'error', fill: 0.6, width: 1.5 }),
		am2L: text(x + (s * 3) / 10, y + (s * 3) / 10, '2nd red too', { size: 14 }),
		am1L: text(x + (s * 3) / 10, y + s + 22, '1st red', { size: 15, tone: 'error' }),
		amW: text(x + s / 2, y - 22, 'width $\\frac{3}{5}$ · height $\\frac{3}{5}$', { size: 14 })
	};
}

/** Step 8: five heads, then a sixth flip. */
function noMemory(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 5; i++)
		out[`h${i}`] = counter(70 + i * 95, 120, { style: 'coin', tone: 'accent', r: 30, text: 'H' });
	out.fork = tree(
		[
			{ id: 'q', x: 560, y: 120, label: '?', tone: 'unknown' },
			{ id: 'fh', x: 690, y: 65, label: 'H' },
			{ id: 'ft', x: 690, y: 175, label: 'T' }
		],
		[
			['q', 'fh', F(1, 2)],
			['q', 'ft', F(1, 2)]
		]
	);
	const nodes: TreeNode[] = Array.from({ length: 7 }, (_, i) => ({
		id: `p${i}`,
		x: 70 + i * 105,
		y: 310,
		label: i === 0 ? 'start' : 'H',
		faded: i < 6
	}));
	out.path = tree(
		nodes,
		nodes.slice(1).map((n, i): [string, string, string] => [`p${i}`, n.id, F(1, 2)]),
		{ r: 22 }
	);
	out.pathL = text(400, 380, '$\\left(\\frac{1}{2}\\right)$ six times $= \\frac{1}{64}$', {
		size: 18,
		tone: 'muted'
	});
	out.nextL = text(622, 252, 'next flip: $\\frac{1}{2}$', { size: 16, tone: 'result' });
	return out;
}

const lesson: LessonInput = {
	id: 'probability-trees',
	title: 'Probability trees and sample spaces',
	summary:
		'List every outcome, grow a tree, and see why you multiply along branches and add across them.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['sets-and-venn-diagrams', 'multiplying-fractions'],
	metrics: [
		{ key: 'hh', label: 'P(HH)' },
		{ key: 'rr', label: 'P(red, red)' },
		{ key: 'mix', label: 'P(one each)' },
		{ key: 'rrNo', label: 'P(RR) no repl.' }
	],
	goals: [
		{ text: 'List a sample space of equally likely outcomes', step: 2 },
		{ text: 'Draw a probability tree for two events', step: 3 },
		{ text: 'Multiply along branches for "this and then that"', step: 5 },
		{ text: 'Add the ends of branches for "either of these"', step: 6 },
		{ text: 'Handle "without putting back", where the second branches change', step: 7 }
	],
	steps: [
		{
			short: 'Two flips',
			chapter: 'problem',
			title: 'Flip a coin twice. What is the chance of two heads?',
			body: [
				'You flip a fair coin, then flip it again. "Fair" means heads and tails are equally likely each time.',
				'What is the chance that <b>both</b> flips land heads?'
			],
			changes: ['+ two coins showing ?'],
			metrics: { hh: '?', rr: '?', mix: '?', rrNo: '?' },
			scene: {
				entities: {
					c1: counter(320, 220, { style: 'coin', tone: 'accent', r: 44, text: '?' }),
					c2: counter(480, 220, { style: 'coin', tone: 'accent', r: 44, text: '?' }),
					q: text(400, 100, 'P(two heads) = ?', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'List everything',
			chapter: 'predict',
			title: 'List every possible outcome',
			body: ['What is P(two heads)?'],
			revealBody: [
				'List every result, in order. First flip H then H, H then T, T then H, T then T. There are <b>4</b> outcomes, all equally likely.',
				'This full list is the <b>sample space</b>. Only one of the 4 is two heads, so P(HH) $= \\frac{1}{4}$. "One of each" happens in <b>two</b> ways, HT and TH, so it has probability $\\frac{2}{4} = \\frac{1}{2}$.'
			],
			changes: ['+ 2 × 2 sample-space grid: HH, HT, TH, TT'],
			metrics: { hh: '?', rr: '?', mix: '?', rrNo: '?' },
			predict: {
				question: 'What is P(two heads)?',
				choices: [
					{ text: '$\\frac{1}{4}$', correct: true },
					{
						text: '$\\frac{1}{3}$',
						hint: "You listed 'one of each' once. Flip 1 heads, flip 2 tails is different from flip 1 tails, flip 2 heads."
					},
					{
						text: '$\\frac{1}{2}$',
						hint: 'That is the chance of heads on one flip. Both flips need to be heads.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...smallCoins(),
						...coinGrid(!!revealed),
						...(revealed
							? {
									ways: text(GX + GC, GY + 2 * GC + 34, 'one of each: 2 ways', {
										size: 17,
										tone: 'accent'
									}),
									hhL: text(560, 175, 'P(HH) $= \\frac{1}{4}$', { size: 24, tone: 'result' }),
									mixL: text(560, 255, 'P(one of each) $= \\frac{2}{4}$', {
										size: 20,
										tone: 'accent'
									})
								}
							: {})
					}
				},
				metrics: { hh: revealed ? '$\\frac{1}{4}$' : '?', rr: '?', mix: '?', rrNo: '?' }
			})
		},
		{
			short: 'Grow a tree',
			chapter: 'technique',
			title: 'The same outcomes as a tree',
			body: [
				'A <b>probability tree</b> shows events one after another. Each fork is one event. Each branch is one outcome, labelled with its probability.',
				'Follow a path from the start to an end to read one outcome. The four ends match the four cells of the grid.'
			],
			callout: {
				kind: 'tip',
				text: 'The branches from any one fork always add up to 1, because one of them must happen.'
			},
			changes: ['+ two-level coin tree with 4 ends'],
			metrics: { hh: '$\\frac{1}{4}$', rr: '?', mix: '?', rrNo: '?' },
			scene: {
				entities: {
					...smallCoins(),
					...coinGrid(true),
					...COIN_TREE()
				}
			}
		},
		{
			short: 'Marbles',
			chapter: 'explore',
			title: 'Unequal branches: two picks from a bag',
			body: [
				'A bag has 3 red and 2 blue marbles. Pick one, note it, <b>put it back</b>, then pick again.',
				'Each pick has 5 equally likely marbles, so there are $5 × 5 = 25$ equally likely pairs. The pairs with red then red fill a 3 × 3 block: 9 of the 25. So P(red, red) $= \\frac{9}{25}$.'
			],
			changes: [
				'− coin pictures',
				'+ bag of 3 red, 2 blue',
				'+ 5 × 5 grid of pairs, 9 red-red cells shaded'
			],
			metrics: { hh: '$\\frac{1}{4}$', rr: '$\\frac{9}{25}$', mix: '?', rrNo: '?' },
			scene: {
				entities: {
					...bagOf(110, 235, [0, 1, 2, 3, 4]),
					...pairGrid(),
					rrL: text(700, 235, 'P(red, red) $= \\frac{9}{25}$', { size: 18, tone: 'error' })
				}
			}
		},
		{
			short: 'Multiply along',
			chapter: 'derive',
			title: 'Why you multiply along the branches',
			body: [
				'First red happens $\\frac{3}{5}$ of the time. Of <b>those</b> times, the second pick is red $\\frac{3}{5}$ of the time. So both happen $\\frac{3}{5}$ <b>of</b> $\\frac{3}{5}$ of the time, and "of" means multiply: $\\frac{3}{5} × \\frac{3}{5} = \\frac{9}{25}$.',
				'That is why you <b>multiply along a path</b> to get the probability of "this, then that".'
			],
			callout: {
				kind: 'warn',
				text: 'Never add for "and then". $\\frac{3}{5} + \\frac{3}{5} = \\frac{6}{5}$ is more than 1, which is impossible. Both things happening can be no more likely than the first one alone, so the answer can be no bigger than $\\frac{3}{5}$.'
			},
			changes: ['~ grid becomes area model', '+ marble tree with R → R path multiplied'],
			metrics: { hh: '$\\frac{1}{4}$', rr: '$\\frac{9}{25}$', mix: '?', rrNo: '?' },
			scene: {
				entities: {
					...areaModel(),
					wrong: text(95, 390, '$\\frac{3}{5} + \\frac{3}{5} = \\frac{6}{5}$', {
						size: 16,
						tone: 'error'
					}),
					wrongX: segment(48, 390, 142, 390, { tone: 'error', width: 2.5 }),
					wrongN: text(208, 390, '✗ more than 1', { size: 15, tone: 'error' }),
					...twoLevel('mt', {
						x: 320,
						dx: 130,
						a: 'R',
						b: 'B',
						...WITH,
						ends: ['$\\frac{3}{5} × \\frac{3}{5} = \\frac{9}{25}$'],
						endTones: ['error'],
						glow: ['S', 'R', 'RR']
					})
				}
			}
		},
		{
			short: 'Add across',
			chapter: 'technique',
			title: 'One of each colour',
			body: [
				'"One of each colour" can happen in two different ways: red then blue, or blue then red. These are separate paths: you cannot follow both.',
				'So find each path by multiplying, then <b>add the ends</b>: $\\frac{6}{25} + \\frac{6}{25} = \\frac{12}{25}$. All four ends add to 1, because one of the four paths must happen.'
			],
			callout: {
				kind: 'concept',
				text: 'Multiply <b>along</b> a path (this and then that). Add <b>across</b> different ends (this path or that path).'
			},
			changes: ['+ all four end probabilities', '+ panel adding RB and BR'],
			metrics: {
				hh: '$\\frac{1}{4}$',
				rr: '$\\frac{9}{25}$',
				mix: '$\\frac{12}{25}$',
				rrNo: '?'
			},
			scene: {
				entities: {
					...twoLevel('mt', {
						x: 60,
						dx: 120,
						a: 'R',
						b: 'B',
						...WITH,
						ends: [F(9, 25), F(6, 25), F(6, 25), F(4, 25)],
						endTones: [undefined, 'result', 'result', undefined],
						glow: ['RB', 'BR']
					}),
					work: panel(
						420,
						80,
						360,
						[
							'RB: $\\frac{3}{5} × \\frac{2}{5} = \\frac{6}{25}$',
							'BR: $\\frac{2}{5} × \\frac{3}{5} = \\frac{6}{25}$',
							'One of each: $\\frac{6}{25} + \\frac{6}{25} = \\frac{12}{25}$',
							'Check: $9 + 6 + 6 + 4 = 25$,',
							'so the ends add to 1'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'No putting back',
			chapter: 'predict',
			title: 'What if you keep the first marble?',
			body: [
				'Now pick a marble and <b>do not</b> put it back. If the first was red, only 4 marbles are left: 2 red and 2 blue. The second branches must change.'
			],
			revealBody: [
				'P(red, red) $= \\frac{3}{5} × \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10}$. When the first result changes the chances for the second, the events are called <b>dependent</b>. With the marble put back, they were <b>independent</b>: the first pick did not change anything.'
			],
			changes: [
				'~ second-level branch probabilities change (without replacement)',
				'~ end probabilities'
			],
			metrics: {
				hh: '$\\frac{1}{4}$',
				rr: '$\\frac{9}{25}$',
				mix: '$\\frac{12}{25}$',
				rrNo: '?'
			},
			predict: {
				question: 'After a red is taken out and kept, what is the chance the second marble is red?',
				choices: [
					{ text: '$\\frac{2}{4}$', correct: true },
					{ text: '$\\frac{3}{5}$', hint: 'That was before. One red marble is gone now.' },
					{ text: '$\\frac{2}{5}$', hint: 'Only 4 marbles are left in the bag, not 5.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...bagOf(100, 150, [1, 2, 3, 4], 140, 120),
						mk0: counter(100, 270, { style: 'marble', tone: 'error', r: 14 }),
						keptL: text(100, 305, 'kept out', { size: 15, tone: 'muted' }),
						...twoLevel('mt', {
							x: 245,
							dx: 120,
							a: 'R',
							b: 'B',
							first: WITHOUT.first,
							second: revealed
								? WITHOUT.second
								: [
										['?', '?'],
										['?', '?']
									],
							ends: revealed
								? [
										'$\\frac{3}{5} × \\frac{2}{4} = \\frac{3}{10}$',
										'$\\frac{3}{5} × \\frac{2}{4} = \\frac{3}{10}$',
										'$\\frac{2}{5} × \\frac{3}{4} = \\frac{3}{10}$',
										'$\\frac{2}{5} × \\frac{1}{4} = \\frac{1}{10}$'
									]
								: [],
							endTones: ['error'],
							glow: revealed ? ['RR'] : []
						})
					}
				},
				metrics: {
					hh: '$\\frac{1}{4}$',
					rr: '$\\frac{9}{25}$',
					mix: '$\\frac{12}{25}$',
					rrNo: revealed ? '$\\frac{3}{10}$' : '?'
				}
			})
		},
		{
			short: 'No memory',
			chapter: 'insight',
			title: 'Five heads in a row. Is tails "due"?',
			body: [
				'A coin lands heads 5 times in a row. Many people feel tails must be "due" next. Is it?',
				'The coin has <b>no memory</b>. Coin flips are independent: every flip gets the same fork, $\\frac{1}{2}$ heads and $\\frac{1}{2}$ tails, whatever came before. Before you started, six heads in a row was unlikely, $\\frac{1}{64}$. But five heads have <b>already happened</b>, so only the last fork is left, and it is still $\\frac{1}{2}$.'
			],
			callout: {
				kind: 'warn',
				text: 'Believing that past results change the chances of independent events is called the <b>gambler’s fallacy</b>. Dice, coins and lottery balls do not "balance out" by changing their odds.'
			},
			changes: ['+ five heads and a sixth unknown flip with its own ½ fork'],
			metrics: {
				hh: '$\\frac{1}{4}$',
				rr: '$\\frac{9}{25}$',
				mix: '$\\frac{12}{25}$',
				rrNo: '$\\frac{3}{10}$'
			},
			scene: { entities: noMemory() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>sample space</b> lists every equally likely outcome; order matters (HT and TH are different).</li><li>A <b>probability tree</b> has one fork per event; branches at a fork add to 1.</li><li><b>Multiply along</b> a path for "this and then that".</li><li><b>Add across</b> separate ends for "this way or that way".</li><li>Without putting back, second branches change (dependent). Independent events have no memory.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what if you already know something happened? Conditional probability, and the surprising maths of medical tests.'
			},
			changes: ['− coin row', '+ both marble trees'],
			metrics: {
				hh: '$\\frac{1}{4}$',
				rr: '$\\frac{9}{25}$',
				mix: '$\\frac{12}{25}$',
				rrNo: '$\\frac{3}{10}$'
			},
			scene: {
				entities: {
					wT: text(190, 50, 'putting back', { size: 17, tone: 'muted' }),
					...twoLevel('mt', {
						x: 50,
						dx: 95,
						a: 'R',
						b: 'B',
						...WITH,
						root: '',
						r: 18,
						endGap: 36,
						ends: [F(9, 25), F(6, 25), F(6, 25), F(4, 25)]
					}),
					nT: text(590, 50, 'not putting back', { size: 17, tone: 'muted' }),
					...twoLevel('nt', {
						x: 450,
						dx: 95,
						a: 'R',
						b: 'B',
						...WITHOUT,
						root: '',
						r: 18,
						endGap: 36,
						ends: [F(3, 10), F(3, 10), F(3, 10), F(1, 10)]
					}),
					res: text(400, 412, 'Multiply along · Add across', { size: 20, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A bag has 3 red and 2 blue marbles. You take two without putting the first back. What is P(both red), as a decimal?',
			answer: 0.3,
			explain:
				'Multiply along the branch: $\\frac{3}{5} \\times \\frac{2}{4} = \\frac{6}{20} = 0.3$.'
		},
		{
			kind: 'choice',
			question:
				'A spinner wins with probability 0.2. You spin it twice. What is P(exactly one win)?',
			choices: [{ text: '0.16' }, { text: '0.4' }, { text: '0.32', correct: true }],
			explain:
				'Two paths: win then lose ($0.2 \\times 0.8 = 0.16$) or lose then win (0.16). Add across the ends: 0.32.'
		}
	]
};

export default lesson;
