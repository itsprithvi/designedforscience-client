import type { Entity, Tone } from '@dfs/engine';
import {
	balance,
	box,
	counter,
	group,
	machine,
	panel,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/06-solving-linear-equations.md
 * The balance is drawn empty and its contents are placed on the pans as
 * `cube` counters (marbles) and `box`es, at the spots the renderer hangs
 * the pans, so marbles keep their ids (lc…, rc…) from step to step.
 * Every snapshot is one moment, so "items leave both pans" is shown by
 * fading the removed items, and the balance's green "=" stands in for a glow.
 */

type Entities = Record<string, Entity>;

const SC = { x: 270, y: 190, w: 300 };
const LEFT = { x: SC.x - SC.w / 2, base: SC.y + 70 - 2 };
const RIGHT = { x: SC.x + SC.w / 2, base: SC.y + 70 - 2 };

interface Pile {
	cubes: number;
	boxes: number;
	/** How many of the cubes / boxes (from the end) are faded out. */
	fadeCubes?: number;
	fadeBoxes?: number;
	open?: string;
}

/** Cubes in rows of 6 on the pan, then boxes in rows of 4 above them. */
function pile(side: 'l' | 'r', p: Pile): Entities {
	const pan = side === 'l' ? LEFT : RIGHT;
	const out: Entities = {};
	let base = pan.base;
	for (let r = 0; r * 6 < p.cubes; r++) {
		const inRow = Math.min(6, p.cubes - r * 6);
		for (let c = 0; c < inRow; c++) {
			const i = r * 6 + c;
			out[`${side}c${i}`] = counter(pan.x + (c - (inRow - 1) / 2) * 23, base - 11, {
				style: 'cube',
				r: 10,
				tone: 'given',
				opacity: i >= p.cubes - (p.fadeCubes ?? 0) ? 0.25 : 1
			});
		}
		base -= 23;
	}
	const S = 34;
	for (let r = 0; r * 4 < p.boxes; r++) {
		const inRow = Math.min(4, p.boxes - r * 4);
		for (let c = 0; c < inRow; c++) {
			const i = r * 4 + c;
			const faded = i >= p.boxes - (p.fadeBoxes ?? 0);
			out[`${side}b${i}`] = box(pan.x + (c - (inRow - 1) / 2) * 38, base - S / 2 - 1, '$x$', {
				size: S,
				tone: faded ? 'muted' : 'unknown',
				open: p.open !== undefined,
				content: p.open
			});
		}
		base -= S + 6;
	}
	return out;
}

/** A level balance with these piles. */
const scale = (l: Pile, r: Pile, leftLabel?: string, rightLabel?: string): Entities => ({
	bal: balance(SC.x, SC.y, 1, 1, {
		w: SC.w,
		leftItems: 0,
		rightItems: 0,
		leftLabel,
		rightLabel
	}),
	...pile('l', l),
	...pile('r', r)
});

/**
 * Equal sharing: k boxes on the left, each in a ring, and k groups of m
 * cubes on the right, each in a ring. With `keepOne`, all but the first
 * ring on each side are faded.
 */
function shared(k: number, m: number, keepOne: boolean): Entities {
	const out: Entities = {
		bal: balance(SC.x, SC.y, 1, 1, { w: SC.w, leftItems: 0, rightItems: 0 })
	};
	const rows = Math.ceil(m / 2);
	for (let g = 0; g < k; g++) {
		const faded = keepOne && g > 0;
		const lx = LEFT.x + (g - (k - 1) / 2) * 46;
		out[`lb${g}`] = box(lx, LEFT.base - 20, '$x$', { size: 32, tone: faded ? 'muted' : 'unknown' });
		out[`lr${g}`] = group(lx, LEFT.base - 20, 42, 44, {
			tone: faded ? 'muted' : 'blue',
			dashed: faded
		});
		const gx = RIGHT.x + (g - (k - 1) / 2) * 50;
		for (let i = 0; i < m; i++) {
			const idx = g * m + i;
			out[`rc${idx}`] = counter(
				gx + ((i % 2) - 0.5) * 22,
				LEFT.base - 11 - Math.floor(i / 2) * 22,
				{
					style: 'cube',
					r: 10,
					tone: 'given',
					opacity: faded ? 0.25 : 1
				}
			);
		}
		out[`rr${g}`] = group(gx, LEFT.base - 11 - ((rows - 1) * 22) / 2, 48, rows * 22 + 10, {
			tone: faded ? 'muted' : 'blue',
			dashed: faded
		});
	}
	return out;
}

/** Four pens and a notebook on a shelf, each pen tagged with `tag`. */
function shelf(tag: string, tagTone: Tone = 'ink'): Entities {
	const out: Entities = {
		shelf: segment(50, 220, 390, 220, { width: 5, tone: 'muted' })
	};
	[90, 140, 190, 240].forEach((x, i) => {
		out[`pen${i}`] = rect(x - 7, 130, 14, 88, { tone: 'blue', fill: 0.6 });
		out[`tag${i}`] = text(x, 110, tag, { size: 16, tone: tagTone });
	});
	out.book = rect(285, 120, 80, 98, { tone: 'accent', fill: 0.4, label: '₹20' });
	return out;
}

const P1 = ['$3x + 4 = 19$', '$3x + 4 - 4 = 19 - 4$', '$3x = 15$'];
const P1_DONE = [...P1, '$3x \\div 3 = 15 \\div 3$', '$x = 5$'];
const panelAt = (lines: string[], highlight?: number) =>
	panel(535, 80, 240, lines, { size: 18, highlight });

const lesson: LessonInput = {
	id: 'solving-linear-equations',
	title: 'Balancing linear equations',
	summary: 'Find the number hidden in the box by keeping a balance level.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['the-equals-sign', 'simplifying-expressions'],
	metrics: [
		{ key: 'left', label: 'Left pan' },
		{ key: 'right', label: 'Right pan' },
		{ key: 'x', label: 'Each box' }
	],
	goals: [
		{ text: 'Doing the same thing to both sides keeps an equation true', step: 2 },
		{ text: 'Undo operations to get the box alone', step: 3 },
		{ text: 'Check a solution by putting it back in', step: 4 },
		{ text: 'Solve equations with boxes on both sides', step: 6 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How many marbles are in each box?',
			body: [
				'The balance is level. On the left: 3 identical boxes and 4 loose marbles. On the right: 19 marbles.',
				'Each box holds the same number of marbles. <b>How many?</b>'
			],
			changes: ['+ balance', '+ boxes and marbles', '+ equation'],
			metrics: { left: '$3x + 4$', right: 19, x: '?' },
			scene: {
				entities: {
					...scale({ cubes: 4, boxes: 3 }, { cubes: 19, boxes: 0 }),
					eq: text(640, 200, '$3x + 4 = 19$', { size: 34 })
				}
			}
		},
		{
			short: 'Same on both sides',
			chapter: 'derive',
			title: 'Take 4 marbles from each pan',
			body: [
				'The pans weigh the same. If you take the <b>same amount from both</b>, they still weigh the same, so the balance stays level.',
				'Take 4 marbles off each side. Now 3 boxes balance 15 marbles: $3x = 15$.'
			],
			callout: {
				kind: 'concept',
				text: 'The golden rule: whatever you do to one side of an equation, do to the other. Then it stays true.'
			},
			changes: ['− 4 counters left', '− 4 counters right', '+ panel p1'],
			metrics: { left: '$3x$', right: 15, x: '?' },
			scene: {
				entities: {
					...scale({ cubes: 4, boxes: 3, fadeCubes: 4 }, { cubes: 19, boxes: 0, fadeCubes: 4 }),
					mL: text(LEFT.x, 120, '$-4$', { size: 24, tone: 'error' }),
					mR: text(RIGHT.x, 120, '$-4$', { size: 24, tone: 'error' }),
					p1: panelAt(P1, 2)
				}
			}
		},
		{
			short: 'Share',
			chapter: 'technique',
			title: 'Split both sides into 3 equal groups',
			body: [
				'Three boxes balance 15 marbles. Share each side into <b>3 equal groups</b>. One box matches one group of 5.',
				'Dividing both sides by 3 keeps the balance level. So $x = 5$: each box holds 5 marbles.'
			],
			changes: ['+ groups of 3', '− two groups each side', '+ panel lines'],
			metrics: { left: '$x$', right: 5, x: 5 },
			scene: {
				entities: {
					...shared(3, 5, true),
					p1: panelAt(P1_DONE, 4)
				}
			}
		},
		{
			short: 'Check',
			chapter: 'prove',
			title: 'Put 5 back in every box',
			body: [
				'Is 5 really right? Put it back. Three boxes of 5 is 15, plus 4 loose is 19.',
				'Both sides are 19. The balance is level, so <b>$x = 5$ is the solution</b>: the number that makes the equation true.'
			],
			changes: ['~ back to the original setup', '~ boxes open', '+ check line'],
			metrics: { left: 19, right: 19, x: 5 },
			scene: {
				entities: {
					...scale({ cubes: 4, boxes: 3, open: '5' }, { cubes: 19, boxes: 0 }),
					eq: text(640, 200, '$3x + 4 = 19$', { size: 34 }),
					check: text(400, 400, '$3 \\times 5 + 4 = 15 + 4 = 19$ ✓', { size: 26, tone: 'result' })
				}
			}
		},
		{
			short: 'Your move',
			chapter: 'predict',
			title: 'What should you do first to $2x + 7 = 15$?',
			body: [
				'To get a box on its own, first remove what is around it. What is the best first move?'
			],
			revealBody: [
				'Take 7 from both sides: $2x = 8$. Then halve both: <b>$x = 4$</b>. Check: $2 \\times 4 + 7 = 15$ ✓.'
			],
			callout: {
				kind: 'warn',
				text: 'Changing only one side tips the balance. "Move the 7 across and change its sign" is a shortcut for "take 7 from both sides". Do both sides and you never need the trick.'
			},
			changes: ['− b1', '+ balance b2', '~ counters removed (after answer)', '+ panel p2'],
			metrics: { left: '$2x + 7$', right: 15, x: '?' },
			predict: {
				question: 'First move for $2x + 7 = 15$?',
				choices: [
					{ text: 'Take 7 from both sides', correct: true },
					{
						text: 'Take 7 from the left side only',
						hint: 'Watch the balance: it tips. Both sides must change.'
					},
					{
						text: 'Add 7 to both sides',
						hint: 'That gives $2x + 14 = 22$. The box is less alone than before.'
					}
				]
			},
			scene: {
				entities: {
					...scale({ cubes: 7, boxes: 2 }, { cubes: 15, boxes: 0 }),
					eq: text(640, 200, '$2x + 7 = 15$', { size: 34 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...shared(2, 4, false),
									p2: panelAt(['$2x + 7 = 15$', '$2x = 8$', '$x = 4$'], 2)
								}
							},
							metrics: { left: '$2x$', right: 8, x: 4 }
						}
					: {}
		},
		{
			short: 'Boxes both sides',
			chapter: 'technique',
			title: '$5x + 2 = 2x + 14$',
			body: [
				'Boxes on both sides? Remove the <b>same number of boxes</b> from each pan. Take 2 boxes off each: $3x + 2 = 14$.',
				'Now carry on as before. Take 2 marbles from each: $3x = 12$. Share into 3: $x = 4$. Check: $5 \\times 4 + 2 = 22$ and $2 \\times 4 + 14 = 22$ ✓.'
			],
			changes: ['− b2', '+ balance b3', '~ boxes and counters removed', '+ panel p3'],
			metrics: { left: 22, right: 22, x: 4 },
			scene: {
				entities: {
					...scale(
						{ cubes: 2, boxes: 5, fadeCubes: 2, fadeBoxes: 2 },
						{ cubes: 14, boxes: 2, fadeCubes: 2, fadeBoxes: 2 }
					),
					p3: panelAt(['$5x + 2 = 2x + 14$', '$3x + 2 = 14$', '$3x = 12$', '$x = 4$'], 3)
				}
			}
		},
		{
			short: 'Undoing',
			chapter: 'derive',
			title: 'Every operation has an undo',
			body: [
				'Sometimes the box has something taken away, like $x - 3 = 9$. Adding 3 to both sides undoes it: $x = 12$.',
				'Each operation has an opposite that undoes it. To free the box, <b>undo what was done to it</b>, on both sides. For $x \\div 4 = 3$, multiply both sides by 4: $x = 12$.'
			],
			changes: ['− balance', '+ machine and undo machine', '+ table t1'],
			metrics: { left: '$x$', right: 12, x: 12 },
			scene: {
				entities: {
					m1: machine(260, 70, '$-3$', { w: 110, h: 50, input: '$x$', output: '9' }),
					u1: text(260, 110, 'undo', { size: 14, tone: 'muted' }),
					m2: machine(260, 150, '$+3$', {
						w: 110,
						h: 50,
						input: '12',
						output: '9',
						reverse: true,
						tone: 'result'
					}),
					m3: machine(260, 260, '$\\div 4$', { w: 110, h: 50, input: '$x$', output: '3' }),
					u2: text(260, 300, 'undo', { size: 14, tone: 'muted' }),
					m4: machine(260, 340, '$\\times 4$', {
						w: 110,
						h: 50,
						input: '12',
						output: '3',
						reverse: true,
						tone: 'result'
					}),
					t1: table(
						530,
						120,
						[
							['$+$ undoes $-$'],
							['$-$ undoes $+$'],
							['$\\times$ undoes $\\div$'],
							['$\\div$ undoes $\\times$']
						],
						{ colW: 230, rowH: 48, size: 20, header: false }
					)
				}
			}
		},
		{
			short: 'Back to the shop',
			chapter: 'technique',
			title: 'Solving the pens problem',
			body: [
				'Four pens and a ₹20 notebook cost ₹100. If one pen costs ₹$p$, then four pens cost $4p$, so $4p + 20 = 100$.',
				'Take 20 from both sides: $4p = 80$. Divide both by 4: $p = 20$. Each pen costs <b>₹20</b>. Check: $80 + 20 = 100$ ✓.'
			],
			changes: ['− machines', '+ shop shelf', '+ panel p4', '~ price tags'],
			metrics: { left: 100, right: 100, x: 20 },
			scene: {
				entities: {
					...shelf('₹20', 'result'),
					bill: text(220, 290, 'Total ₹100', { size: 28 }),
					p4: panel(
						410,
						100,
						360,
						[
							'$4p + 20 = 100$',
							'$4p = 80$ (take 20 from both)',
							'$p = 20$ (divide both by 4)',
							'Check: $4 \\times 20 + 20 = 100$ ✓'
						],
						{ size: 19, lineH: 42, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An equation is a level balance.</li><li><b>Do the same thing to both sides</b> and it stays level.</li><li>Undo what was done to the box: $+$ with $-$, $\\times$ with $\\div$.</li><li>Boxes on both sides? Remove the same number of boxes from each.</li><li>Always check by putting your answer back in.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use the same moves on whole formulas, like turning $C = 30 + 10k$ into "$k = \\ldots$".'
			},
			changes: ['~ summary view'],
			metrics: { left: 19, right: 19, x: 5 },
			scene: {
				entities: {
					...scale({ cubes: 4, boxes: 3, open: '5' }, { cubes: 19, boxes: 0 }),
					p1: panelAt(P1_DONE, 4)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Solve $3x - 5 = 16$.',
			answer: 7,
			explain: 'Add 5 to both sides: $3x = 21$. Divide both sides by 3: $x = 7$.'
		},
		{
			kind: 'number',
			question: 'Solve $7x + 3 = 3x + 19$.',
			answer: 4,
			explain: 'Remove $3x$ from both sides: $4x + 3 = 19$. Then $4x = 16$, so $x = 4$.'
		},
		{
			kind: 'choice',
			question: 'What is a good first step to solve $\\frac{x}{4} - 3 = 2$?',
			choices: [
				{ text: 'Take 3 from both sides' },
				{ text: 'Add 3 to both sides', correct: true },
				{ text: 'Multiply only the left side by 4' }
			],
			explain:
				'The last thing done to $x$ was “− 3”, so undo it first: $\\frac{x}{4} = 5$, then $x = 20$.'
		}
	]
};

export default lesson;
