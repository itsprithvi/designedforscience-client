import type { Entity, Tone } from '@dfs/engine';
import {
	bar,
	chart,
	group,
	panel,
	polygon,
	segment,
	table,
	text,
	tree,
	type TreeNode
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/11-binomial-distribution.md
 * Question cards are built from a `group` box with text. The 16-end tree
 * is too dense for a fraction on every branch, so only the first fork is
 * labelled (R ¼, W ¾) and a note says every R/W branch is the same. The
 * "fulcrum" under the bar chart is a triangle at the mean (the kit's
 * fulcrum draws its own beam of dots, not a pivot under a chart).
 */

type Entities = Record<string, Entity>;

const choose = (n: number, k: number) => {
	let r = 1;
	for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
	return Math.round(r);
};
const pmf = (n: number, k: number, p = 0.25) => choose(n, k) * p ** k * (1 - p) ** (n - k);

/* Step 1–2: the four question cards. */
const GUESS = [1, 3, 0, 2];
const OPTS = ['A', 'B', 'C', 'D'];

function cards(small: boolean): Entities {
	const out: Entities = {};
	for (let i = 0; i < 4; i++) {
		const cx = 130 + i * 180;
		if (!small) {
			out[`qc${i}`] = group(cx, 240, 150, 200, { style: 'box', tone: 'muted' });
			out[`qt${i}`] = text(cx, 165, `Q${i + 1}`, { size: 20 });
			OPTS.forEach((o, j) => {
				out[`qo${i}${j}`] = text(cx - 20, 205 + j * 36, o, { size: 18, bold: false });
			});
			out[`qk${i}`] = text(cx + 22, 205 + GUESS[i]! * 36, '✓', { size: 20, tone: 'accent' });
		} else {
			out[`qc${i}`] = group(cx, 85, 150, 90, { style: 'box', tone: 'muted' });
			out[`qt${i}`] = text(cx, 60, `Q${i + 1}`, { size: 18 });
			OPTS.forEach((o, j) => {
				out[`qo${i}${j}`] = text(cx - 51 + j * 34, 102, o, { size: 16, bold: false });
			});
			out[`qk${i}`] = text(cx - 51 + GUESS[i]! * 34, 80, '✓', { size: 16, tone: 'accent' });
			out[`qs${i}`] = bar(cx - 70, 150, 140, 4, {
				h: 30,
				shaded: 1,
				tone: 'result'
			});
		}
	}
	return out;
}

/* Steps 3–5: the 4-level tree. Leaf i spells i in binary, R = 0, W = 1. */
const PATHS = Array.from({ length: 16 }, (_, i) =>
	[3, 2, 1, 0].map((b) => ((i >> b) & 1 ? 'W' : 'R')).join('')
);
const leafY = (i: number) => 32 + i * 25.5;

function bigTree(o: { glow?: string; faded?: boolean; x0?: number; dx?: number } = {}): Entities {
	const x0 = o.x0 ?? 30;
	const dx = o.dx ?? 60;
	const nodes: TreeNode[] = [];
	const edges: [string, string, string?][] = [];
	const add = (prefix: string): number => {
		const depth = prefix.length;
		let y: number;
		if (depth === 4) y = leafY(PATHS.indexOf(prefix));
		else {
			const a = add(prefix + 'R');
			const b = add(prefix + 'W');
			y = (a + b) / 2;
		}
		const on = !!o.glow && o.glow.startsWith(prefix);
		nodes.push({
			id: prefix || 'root',
			x: x0 + depth * dx,
			y,
			label: depth ? prefix.at(-1)! : '',
			tone: on ? 'result' : undefined,
			faded: o.faded
		});
		if (depth)
			edges.push([
				prefix.slice(0, -1) || 'root',
				prefix,
				depth === 1 ? (prefix === 'R' ? '$\\frac{1}{4}$' : '$\\frac{3}{4}$') : undefined
			]);
		return y;
	};
	add('');
	return { bt: tree(nodes, edges, { r: 12 }) };
}

/** The 16 path strings beside the leaves. */
function pathList(glow: boolean): Entities {
	const out: Entities = {};
	PATHS.forEach((p, i) => {
		const two = p.split('').filter((c) => c === 'R').length === 2;
		out[`pl${i}`] = text(300, leafY(i), p, {
			size: 15,
			anchor: 'start',
			tone: glow && two ? 'result' : 'muted',
			bold: glow && two
		});
	});
	return out;
}

/* Steps 6–9: the distribution as a bar chart. */
function dist(
	n: number,
	o: { x?: number; y?: number; w?: number; h?: number; tones?: Tone[] } = {}
) {
	const ks = Array.from({ length: n + 1 }, (_, k) => k);
	return chart(
		o.x ?? 80,
		o.y ?? 70,
		o.w ?? 290,
		o.h ?? 250,
		ks.map(String),
		[ks.map((k) => pmf(n, k))],
		{
			max: 0.5,
			ticks: 0.1,
			yLabel: 'probability',
			gap: 0.25,
			catTones: o.tones,
			marks: n === 4 ? ['0.32', '0.42', '0.21', '0.05', '0.004'] : undefined
		}
	);
}

const TABLE = [
	['k', 'ways', 'one path', 'probability'],
	['0', '1', '$\\frac{81}{256}$', '0.32'],
	['1', '4', '$\\frac{27}{256}$', '0.42'],
	['2', '6', '$\\frac{9}{256}$', '0.21'],
	['3', '4', '$\\frac{3}{256}$', '0.05'],
	['4', '1', '$\\frac{1}{256}$', '0.004']
];

const xLabel = (x: number, y: number) => text(x, y, 'number right', { size: 15, tone: 'muted' });

const lesson: LessonInput = {
	id: 'binomial-distribution',
	title: 'The binomial distribution',
	summary:
		'Guess every answer on a quiz. Count the paths on a tree to find the chance of each possible score.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['probability-trees', 'combinations', 'exponents'],
	metrics: [
		{ key: 'path', label: 'One path' },
		{ key: 'ways', label: 'Ways' },
		{ key: 'p2', label: 'P(X = 2)' },
		{ key: 'mean', label: 'Mean' }
	],
	goals: [
		{
			text: 'Recognise a binomial situation: fixed trials, two outcomes, same chance, independent',
			step: 2
		},
		{ text: 'Find the probability of one path by multiplying', step: 3 },
		{ text: 'Count paths with combinations and get P(exactly k successes)', step: 5 },
		{ text: 'Draw the whole distribution and find its mean, $np$', step: 8 },
		{ text: 'Find "at least one" correctly', step: 7 }
	],
	steps: [
		{
			short: 'The quiz',
			chapter: 'problem',
			title: 'Guess all 4 answers. Chance of exactly 2 right?',
			body: [
				'A quiz has 4 questions. Each has 4 options and only one is right. You guess every answer at random.',
				'What is the chance you get <b>exactly 2</b> right? Not 1, not 3: exactly 2.'
			],
			changes: ['+ four question cards with guessed answers'],
			metrics: { path: '?', ways: '?', p2: '?', mean: '?' },
			scene: {
				entities: {
					...cards(false),
					q: text(400, 70, 'P(exactly 2 right) = ?', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'One guess',
			chapter: 'explore',
			title: 'Each guess is the same little experiment',
			body: [
				'Each guess is a <b>trial</b> with two possible results: right (a "success") or wrong. The chance of success is $p = \\frac{1}{4}$, and of failure $1 − p = \\frac{3}{4}$.',
				'There are $n = 4$ trials, every trial has the same chance, and they do not affect each other. When all four things are true, the number of successes follows a <b>binomial distribution</b>.'
			],
			callout: {
				kind: 'concept',
				text: '<b>Binomial</b> means "two names": every trial ends in one of two results.'
			},
			changes: ['+ right/wrong strip on each card', '+ checklist of 4 conditions'],
			metrics: { path: '?', ways: '?', p2: '?', mean: '?' },
			scene: {
				entities: {
					...cards(true),
					stripL: text(400, 205, 'green: right, $\\frac{1}{4}$ · white: wrong, $\\frac{3}{4}$', {
						size: 16
					}),
					check: panel(
						140,
						240,
						520,
						[
							'✓ fixed number of tries: 4',
							'✓ two outcomes each: right or wrong',
							'✓ same chance each time: $\\frac{1}{4}$',
							'✓ independent: one guess does not affect another'
						],
						{ size: 16, lineH: 32 }
					)
				}
			}
		},
		{
			short: 'One path',
			chapter: 'technique',
			title: 'The chance of one particular order',
			body: [
				'Draw a tree: one fork per question, so 4 levels and $2 × 2 × 2 × 2 = 16$ ends. Follow the path "right, right, wrong, wrong" and multiply along it, as in any tree:',
				'$\\frac{1}{4} × \\frac{1}{4} × \\frac{3}{4} × \\frac{3}{4} = \\frac{1 × 1 × 3 × 3}{4 × 4 × 4 × 4} = \\frac{9}{256}$.'
			],
			callout: {
				kind: 'tip',
				text: 'A small raised number is a shortcut for repeated multiplying: $\\left(\\frac{1}{4}\\right)^2 = \\frac{1}{4} × \\frac{1}{4}$. So this path is $\\left(\\frac{1}{4}\\right)^2 × \\left(\\frac{3}{4}\\right)^2$.'
			},
			changes: ['− cards', '+ 4-level tree with path RRWW highlighted'],
			metrics: { path: '$\\frac{9}{256}$', ways: '?', p2: '?', mean: '?' },
			scene: {
				entities: {
					...bigTree({ glow: 'RRWW' }),
					end: text(
						300,
						leafY(3),
						'$\\frac{1}{4} × \\frac{1}{4} × \\frac{3}{4} × \\frac{3}{4} = \\frac{9}{256}$',
						{ size: 16, anchor: 'start', tone: 'result' }
					),
					key: text(570, 250, 'every R branch: $\\frac{1}{4}$', { size: 16 }),
					key2: text(570, 290, 'every W branch: $\\frac{3}{4}$', { size: 16 }),
					note: text(
						570,
						350,
						'$\\left(\\frac{1}{4}\\right)^2$ means $\\frac{1}{4} × \\frac{1}{4}$',
						{
							size: 16,
							tone: 'muted'
						}
					)
				}
			}
		},
		{
			short: 'Other orders',
			chapter: 'predict',
			title: 'How many paths have exactly 2 right?',
			body: [
				'"Exactly 2 right" does not say <b>which</b> two. Right on Q1 and Q2 counts; so does right on Q2 and Q4.',
				'Every such path has two R branches and two W branches, so every one has the same probability, $\\frac{9}{256}$. You only need to know how many there are.'
			],
			changes: ['+ list of 16 path strings; 6 with exactly 2 R highlighted'],
			metrics: { path: '$\\frac{9}{256}$', ways: '?', p2: '?', mean: '?' },
			predict: {
				question: 'How many paths have exactly 2 right?',
				choices: [
					{ text: '6', correct: true },
					{ text: '4', hint: 'Try listing them: RRWW, RWRW, … keep going.' },
					{
						text: '2',
						hint: 'RRWW and WWRR are two, but the rights can also be split up, like RWRW.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...bigTree(),
						...pathList(!!revealed),
						...(revealed ? { count: text(560, 220, '6 paths', { size: 30, tone: 'result' }) } : {})
					}
				},
				metrics: { path: '$\\frac{9}{256}$', ways: revealed ? 6 : '?', p2: '?', mean: '?' }
			})
		},
		{
			short: 'Count and multiply',
			chapter: 'derive',
			title: 'Ways × one path',
			body: [
				'Picking which 2 of the 4 questions are right is a <b>combination</b>: order does not matter. That is $\\binom{4}{2}$ ("4 choose 2", also written ${}^4C_2$) $= 6$ ways. Add the 6 equal paths, which is the same as multiplying by 6:',
				'P(exactly 2 right) $= 6 × \\frac{9}{256} = \\frac{54}{256} ≈ 0.21$, about 1 chance in 5.'
			],
			callout: {
				kind: 'concept',
				text: 'For $n$ trials with success chance $p$, the probability of exactly $k$ successes is P(X = k) $= \\binom{n}{k} p^k (1 − p)^{n − k}$: the number of paths × the chance of one path. Here X stands for "the number of successes".'
			},
			changes: ['+ panel deriving P(X = 2) and the general formula'],
			metrics: { path: '$\\frac{9}{256}$', ways: 6, p2: '$\\frac{54}{256} ≈ 0.21$', mean: '?' },
			scene: {
				entities: {
					...bigTree(),
					...pathList(true),
					work: panel(
						370,
						70,
						410,
						[
							'Ways to choose which 2 of the 4',
							'questions are right: $\\binom{4}{2} = {}^4C_2 = 6$',
							'Each path: $\\left(\\frac{1}{4}\\right)^2 \\left(\\frac{3}{4}\\right)^2 = \\frac{9}{256}$',
							'P(X = 2) $= 6 × \\frac{9}{256} = \\frac{54}{256} ≈ 0.21$',
							'P(X = k) $= \\binom{n}{k}\\, p^k\\, (1 − p)^{n − k}$'
						],
						{ size: 16, lineH: 34, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Every score',
			chapter: 'explore',
			title: 'The whole distribution',
			body: [
				'Use the same idea for every possible score, from 0 right to 4 right. The numbers of ways are 1, 4, 6, 4, 1.',
				'The probabilities add up to exactly 1: $81 + 108 + 54 + 12 + 1 = 256$. Getting all 4 right by guessing has a chance of only $\\frac{1}{256}$.'
			],
			changes: ['+ bar chart of P(X = k) for k = 0 to 4', '+ table of ways and probabilities'],
			metrics: { path: '—', ways: '1, 4, 6, 4, 1', p2: 0.21, mean: '?' },
			scene: {
				entities: {
					dist: dist(4),
					xl: xLabel(225, 362),
					tab: table(420, 70, TABLE, { colW: [50, 70, 110, 120], rowH: 36, size: 15 })
				}
			}
		},
		{
			short: 'At least one',
			chapter: 'insight',
			title: 'Are you sure to get at least one right?',
			body: [
				'A friend reasons: "Each question gives a $\\frac{1}{4}$ chance, and there are 4, so $\\frac{1}{4} × 4 = 1$. I am certain to get one right." But the bar chart shows a 32% chance of getting <b>none</b>.',
				'Adding counts the paths with two or more rights several times, like the overlap in a Venn diagram. Instead, use the opposite: P(at least one) $= 1 − $ P(none) $= 1 − \\frac{81}{256} = \\frac{175}{256} ≈ 68\\%$.'
			],
			callout: {
				kind: 'warn',
				text: 'For "at least one", do not add the chances of each trial. Find P(none) by multiplying, then take it away from 1.'
			},
			changes: [
				'+ wrong "add" line, crossed out',
				'~ 0 bar highlighted',
				'+ panel with 1 − P(none)'
			],
			metrics: { path: '—', ways: '—', p2: 0.21, mean: '?' },
			scene: {
				entities: {
					dist: dist(4, { tones: ['accent', 'result', 'result', 'result', 'result'] }),
					xl: xLabel(225, 362),
					wrong: text(
						600,
						90,
						'$\\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} = 1$ → certain? ✗',
						{ size: 17, tone: 'error' }
					),
					strike: segment(445, 90, 755, 90, { tone: 'error', width: 3 }),
					work: panel(
						420,
						150,
						360,
						[
							'P(none right) $= \\left(\\frac{3}{4}\\right)^4 = \\frac{81}{256}$',
							'P(at least one) $= 1 − \\frac{81}{256}$',
							'$= \\frac{175}{256} ≈ 0.68$'
						],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Mean and shape',
			chapter: 'explore',
			title: 'On average, how many right?',
			body: [
				'On average, guessing 4 questions with a $\\frac{1}{4}$ chance gets $4 × \\frac{1}{4} = 1$ right. The <b>mean</b> of a binomial distribution is $np$. It is the balance point of the bars.',
				'But exactly 1 right happens only about 42% of the time. Drag n up to 20: the mean becomes 5, and the bars spread out into a hump around it.'
			],
			callout: {
				kind: 'tip',
				text: 'The mean $np$ is what you expect on average over many quizzes, not a promise about one quiz.'
			},
			changes: ['+ balance point at the mean', '+ slider for n, from 4 to 20'],
			metrics: { path: '—', ways: '—', p2: 0.21, mean: 1 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Number of questions, n', min: 4, max: 20, value: 4 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Math.max(4, Math.min(20, Math.round(Number(v.n))));
				const mean = n / 4;
				const X = 80;
				const W = 640;
				const mx = X + ((mean + 0.5) * W) / (n + 1);
				return {
					scene: {
						entities: {
							dist: dist(n, { x: X, y: 70, w: W, h: 270 }),
							xl: xLabel(700, 385),
							pivot: polygon([mx, 372, mx - 13, 394, mx + 13, 394], {
								tone: 'accent',
								fill: 0.8,
								width: 2
							}),
							pivotL: text(Math.max(200, mx), 414, `mean $= np = ${n} × \\frac{1}{4} = ${mean}$`, {
								size: 16,
								tone: 'accent'
							})
						}
					},
					metrics: { path: '—', ways: '—', p2: 0.21, mean }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Binomial: $n$ independent trials, each a success with the same chance $p$.</li><li>One path with $k$ successes: $p^k (1 − p)^{n − k}$.</li><li>Number of such paths: $\\binom{n}{k}$.</li><li>P(X = k) $= \\binom{n}{k} p^k (1 − p)^{n − k}$; all the probabilities add to 1.</li><li>P(at least one) $= 1 − $ P(none). Mean $= np$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: make the number of trials huge, and the bars smooth out into a famous shape, the bell curve.'
			},
			changes: ['− slider and fulcrum', '+ summary'],
			metrics: { path: '$\\frac{9}{256}$', ways: 6, p2: 0.21, mean: 1 },
			scene: {
				entities: {
					...bigTree({ faded: true }),
					dist: dist(4, { x: 420, y: 80, w: 330, h: 240 }),
					xl: xLabel(585, 372),
					res: text(585, 410, 'P(exactly 2 right) = 54/256 ≈ 0.21', { size: 17, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'X follows a binomial distribution with $n = 10$ and $p = 0.3$. What is the mean of X?',
			answer: 3,
			explain: 'Mean $= np = 10 \\times 0.3 = 3$.'
		},
		{
			kind: 'choice',
			question: 'A fair coin is flipped 3 times. What is P(exactly 2 heads)?',
			choices: [
				{ text: '$\\frac{1}{8}$' },
				{ text: '$\\frac{3}{8}$', correct: true },
				{ text: '$\\frac{2}{3}$' }
			],
			explain:
				'$\\binom{3}{2} = 3$ paths (HHT, HTH, THH), each with probability $\\frac{1}{8}$: $3 \\times \\frac{1}{8} = \\frac{3}{8}$.'
		}
	]
};

export default lesson;
