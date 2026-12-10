import type { Entity, Tone } from '@dfs/engine';
import { counter, group, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-algebra/07-rearranging-formulae.md
 * The kit has no car counter, `linkedTo` panels or sock/shoe icons, so:
 * the taxi is a rectangle, roof and two wheels; the connectors between the
 * numbers and letters panels are thin segments from line to line; the
 * socks-and-shoes pair is two lines of text. The two-stage machines are
 * `group` boxes joined by arrow segments.
 */

type Entities = Record<string, Entity>;

const taxi = (x: number, y: number): Entities => ({
	txBody: rect(x - 75, y - 20, 150, 46, { tone: 'given', fill: 0.8 }),
	txRoof: polygon([x - 42, y - 20, x - 26, y - 52, x + 30, y - 52, x + 46, y - 20], {
		tone: 'given',
		fill: 0.8
	}),
	txSign: text(x + 2, y - 36, 'TAXI', { size: 14 }),
	txW1: counter(x - 42, y + 28, { r: 14, tone: 'ink' }),
	txW2: counter(x + 42, y + 28, { r: 14, tone: 'ink' })
});

/** A two-stage machine in a row: start → op1 → op2 → end. */
function chain(
	id: string,
	y: number,
	parts: [string, string, string, string],
	tone: Tone
): Entities {
	const xs = [80, 250, 450, 620];
	const out: Entities = {
		[`${id}i`]: text(xs[0]!, y, parts[0], { size: 28 }),
		[`${id}o`]: text(xs[3]!, y, parts[3], { size: 28 })
	};
	[1, 2].forEach((k) => {
		out[`${id}s${k}`] = group(xs[k]!, y, 120, 56, { style: 'box', tone, filled: true });
		out[`${id}t${k}`] = text(xs[k]!, y, parts[k]!, { size: 24 });
	});
	out[`${id}a0`] = segment(108, y, 182, y, { arrow: 'end', tone, width: 3 });
	out[`${id}a1`] = segment(318, y, 382, y, { arrow: 'end', tone, width: 3 });
	out[`${id}a2`] = segment(518, y, 592, y, { arrow: 'end', tone, width: 3 });
	return out;
}

const P_NUM = [
	'$150 = 30 + 10k$',
	'$120 = 10k$ (take 30 from both)',
	'$12 = k$ (divide both by 10)'
];
const P_LET = ['$C = 30 + 10k$', '$C - 30 = 10k$', '$\\frac{C - 30}{10} = k$'];

/** Both panels side by side at y with connectors between matching lines. */
function bothPanels(y: number, links: boolean): Entities {
	const out: Entities = {
		p1: panel(30, y, 350, P_NUM, { title: 'With numbers', size: 18 }),
		p2: panel(420, y, 340, P_LET, { title: 'With letters', size: 18 })
	};
	if (links) {
		const left = [y + 34 + 17, y + 34 + 51, y + 34 + 85];
		const right = [y + 34 + 17, y + 34 + 51, y + 34 + 68 + 27];
		left.forEach((ly, i) => {
			out[`ln${i}`] = segment(382, ly, 418, right[i]!, { tone: 'muted', width: 1.5 });
		});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'rearranging-formulae',
	title: 'Changing the subject of a formula',
	summary: 'Solve once with letters and answer every question of the same kind.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['solving-linear-equations'],
	metrics: [
		{ key: 'C', label: 'Money' },
		{ key: 'k', label: 'Distance' }
	],
	goals: [
		{ text: 'A formula links quantities; its subject is the letter on its own', step: 2 },
		{ text: 'Rearrange with the same balancing moves used on numbers', step: 4 },
		{ text: 'Undo operations in reverse order', step: 7 },
		{ text: 'Check a rearranged formula with numbers', step: 5 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How far can you go for ₹150?',
			body: [
				'A taxi charges ₹30 to start plus ₹10 per km. For $k$ km, the cost is $C = 30 + 10k$ rupees.',
				'You have ₹150. <b>How many kilometres can you travel?</b> And what if you had a different amount?'
			],
			changes: ['+ taxi', '+ formula', '+ question'],
			metrics: { C: 150, k: '?' },
			scene: {
				entities: {
					...taxi(130, 220),
					f1: text(500, 110, '$C = 30 + 10k$', { size: 40 }),
					lC: text(500, 190, '$C$ = cost in ₹', { size: 22, tone: 'muted' }),
					lk: text(500, 230, '$k$ = distance in km', { size: 22, tone: 'muted' }),
					q: text(500, 330, '₹150 → $k = ?$', { size: 32, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Subject',
			chapter: 'explore',
			title: 'Which letter is "on its own"?',
			body: [
				'A <b>formula</b> is an equation that links two or more quantities, like cost and distance.',
				'The letter alone on one side is the <b>subject</b>. Here it is $C$. This formula is good for finding $C$. To find $k$ directly, we want $k$ to be the subject.'
			],
			changes: ['+ ring around C', '+ label "subject"'],
			metrics: { C: 150, k: '?' },
			scene: {
				entities: {
					f1: text(240, 180, '$C = 30 + 10k$', { size: 60, anchor: 'start' }),
					ring: group(262, 182, 70, 84, { tone: 'accent' }),
					sub: text(262, 260, 'subject', { size: 20, tone: 'accent' })
				}
			}
		},
		{
			short: 'With numbers',
			chapter: 'technique',
			title: 'First, solve it with ₹150',
			body: [
				'Put in $C = 150$ and solve like last lesson. Take 30 from both sides: $120 = 10k$.',
				'Divide both sides by 10: $k = 12$. With ₹150 you can travel <b>12 km</b>.'
			],
			changes: ['+ panel p1'],
			metrics: { C: 150, k: 12 },
			scene: {
				entities: {
					p1: panel(30, 110, 350, P_NUM, { title: 'With numbers', size: 18, highlight: 2 })
				}
			}
		},
		{
			short: 'With letters',
			chapter: 'derive',
			title: 'Now do exactly the same with $C$',
			body: [
				'Keep $C$ as a letter and make the same moves. Take 30 from both sides: $C - 30 = 10k$.',
				'Divide both sides by 10: <b>$k = \\frac{C - 30}{10}$</b>. Now $k$ is the subject.'
			],
			callout: {
				kind: 'concept',
				text: 'The fraction bar means "divide the whole top by the bottom". So $\\frac{C - 30}{10}$ means $(C - 30) \\div 10$: subtract first, then divide.'
			},
			changes: ['+ panel p2', '+ connectors'],
			metrics: { C: '$C$', k: '$\\frac{C-30}{10}$' },
			scene: { entities: bothPanels(110, true) }
		},
		{
			short: 'Test it',
			chapter: 'prove',
			title: 'Does the new formula give the right answers?',
			body: [
				'Test it. $C = 150$: $\\frac{150 - 30}{10} = \\frac{120}{10} = 12$ ✓. $C = 80$: $\\frac{50}{10} = 5$ km. Check: $30 + 10 \\times 5 = 80$ ✓.',
				'Every value of $C$ gives a distance that <b>takes you back to $C$</b> in the original formula. The new formula is right.'
			],
			changes: ['− panels', '+ formula f2', '+ slider', '+ check line'],
			metrics: { C: 80, k: 5 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'C', label: '$C$', min: 30, max: 230, step: 10, value: 80 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const C = Number(v.C);
				const k = Math.round((C - 30) / 10);
				return {
					scene: {
						entities: {
							f2: text(400, 80, '$k = \\frac{C - 30}{10}$', { size: 40 }),
							val: text(400, 210, `$k = \\frac{C - 30}{10} = \\frac{${C} - 30}{10} = ${k}$`, {
								size: 30,
								tone: 'result'
							}),
							chk: text(400, 330, `$30 + 10k = 30 + 10 \\times ${k} = ${C}$ ✓`, { size: 26 })
						}
					},
					metrics: { C, k }
				};
			}
		},
		{
			short: 'Your turn',
			chapter: 'predict',
			title: 'Make $w$ the subject of $A = lw$',
			body: ['The area $A$ of a rectangle is length × width: $A = lw$. Make $w$ the subject.'],
			revealBody: [
				'$w$ is <b>multiplied</b> by $l$. To undo that, divide both sides by $l$: $w = \\frac{A}{l}$. Check: a 6 by 4 rectangle has $A = 24$, and $\\frac{24}{6} = 4$ ✓.'
			],
			changes: ['− f2 and slider', '+ rectangle r1', '+ f3', '+ panel p3 (after answer)'],
			metrics: { C: '–', k: '–' },
			predict: {
				question: '$A = lw$. What is $w$?',
				choices: [
					{
						text: '$w = A - l$',
						hint: '$l$ multiplies $w$; subtracting undoes adding, not multiplying.'
					},
					{ text: '$w = \\frac{A}{l}$', correct: true },
					{ text: '$w = \\frac{l}{A}$', hint: 'Try $l = 6$, $A = 24$: $\\frac{6}{24}$ is not 4.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						f3: text(220, 80, '$A = lw$', { size: 36 }),
						r1: rect(100, 150, 240, 160, {
							tone: 'blue',
							sideLabels: ['$l$', '$w$', '', ''],
							label: '$A$'
						}),
						...(revealed
							? {
									p3: panel(
										410,
										120,
										360,
										[
											'$A = l \\times w$',
											'$\\frac{A}{l} = w$ (divide both by $l$)',
											'$l = 6$, $w = 4$, $A = 24$: $\\frac{24}{6} = 4$ ✓'
										],
										{ size: 18, highlight: 1 }
									)
								}
							: {})
					}
				}
			})
		},
		{
			short: 'Reverse order',
			chapter: 'insight',
			title: 'Undo the last thing first',
			body: [
				'To make $C$, the formula first multiplies $k$ by 10, then adds 30. To go back, <b>undo in reverse order</b>: take away 30 first, then divide by 10.',
				'It is like socks and shoes: socks go on first, but come off last.'
			],
			callout: {
				kind: 'warn',
				text: 'Wrong order gives nonsense. Dividing first gives $150 \\div 10 = 15$, and then $15 - 30$ goes below zero. A distance below zero is a sign something went wrong.'
			},
			changes: [
				'− rectangle',
				'+ machine and reverse machine',
				'+ socks/shoes icons',
				'+ wrong line'
			],
			metrics: { C: 150, k: 12 },
			scene: {
				entities: {
					...chain('m1', 70, ['$k$', '$\\times 10$', '$+30$', '$C$'], 'accent'),
					...chain('m2', 170, ['$C$', '$-30$', '$\\div 10$', '$k$'], 'result'),
					on: text(400, 260, 'On: socks first, then shoes', { size: 20 }),
					off: text(400, 300, 'Off: shoes first, then socks', { size: 20 }),
					wrong: text(400, 380, '$C \\div 10 - 30$ with $C = 150$: $15 - 30$ goes below zero ✗', {
						size: 20,
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'Brackets',
			chapter: 'technique',
			title: 'Perimeter: make $l$ the subject of $P = 2(l + w)$',
			body: [
				'The perimeter of a rectangle (the distance all the way round) is $P = 2(l + w)$, which means 2 times the whole of $l + w$. The last thing done to $l$ was "times 2", so undo that first: $\\frac{P}{2} = l + w$.',
				'Then take $w$ from both sides: <b>$l = \\frac{P}{2} - w$</b>. Check: a perimeter of 20 cm with width 3 cm gives length 7 cm ✓.'
			],
			changes: ['− machines', '+ rectangle r2', '+ panel p4', '+ check line'],
			metrics: { C: '–', k: '–' },
			scene: {
				entities: {
					r2: rect(80, 140, 280, 120, {
						tone: 'blue',
						fill: 0.15,
						sideLabels: ['$l$', '$w$', '', '']
					}),
					trace: rect(80, 140, 280, 120, { tone: 'accent', fill: 0, width: 4, dashed: true }),
					p4: panel(
						410,
						90,
						360,
						[
							'$P = 2(l + w)$',
							'$\\frac{P}{2} = l + w$ (divide both by 2)',
							'$\\frac{P}{2} - w = l$ (take $w$ from both)'
						],
						{ size: 18, highlight: 2 }
					),
					chk: text(400, 370, '$P = 20$, $w = 3$: $10 - 3 = 7$; and $2(7 + 3) = 20$ ✓', {
						size: 22,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>subject</b> is the letter alone on one side.</li><li>Rearrange with the balancing moves: same thing to both sides.</li><li><b>Undo in reverse order</b>: last done, first undone.</li><li>The fraction bar divides the whole top.</li><li>Test the new formula with numbers.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: special products like $(a + b)^2$ that you can see as areas.'
			},
			changes: ['~ summary view'],
			metrics: { C: 150, k: 12 },
			scene: {
				entities: {
					...bothPanels(40, true),
					...chain('m2', 320, ['$C$', '$-30$', '$\\div 10$', '$k$'], 'result')
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Make $r$ the subject of $C = 2\\pi r$.',
			choices: [
				{ text: '$r = C - 2\\pi$' },
				{ text: '$r = \\frac{C}{2\\pi}$', correct: true },
				{ text: '$r = 2\\pi C$' }
			],
			explain: '$r$ was multiplied by $2\\pi$, so divide both sides by $2\\pi$.'
		},
		{
			kind: 'choice',
			question: 'Make $x$ the subject of $y = 3x + 5$.',
			choices: [
				{ text: '$x = \\frac{y - 5}{3}$', correct: true },
				{ text: '$x = \\frac{y}{3} - 5$' },
				{ text: '$x = 3y - 5$' }
			],
			explain: 'Undo in reverse order: take 5 first, then divide the <i>whole</i> of $y - 5$ by 3.'
		},
		{
			kind: 'number',
			question: '$v = u + at$. Find $t$ when $v = 30$, $u = 10$ and $a = 4$.',
			answer: 5,
			explain: '$t = \\frac{v - u}{a} = \\frac{30 - 10}{4} = 5$.'
		}
	]
};

export default lesson;
