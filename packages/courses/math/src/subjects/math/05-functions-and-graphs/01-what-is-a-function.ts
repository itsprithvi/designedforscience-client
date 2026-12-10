import type { Entity } from '@dfs/engine';
import { machine, mapping, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-functions-and-graphs/01-what-is-a-function.md
 * The machine keeps the id `m` and the table `t` throughout. Balls rolling
 * in and out are shown as the machine's input/output labels.
 */

type Entities = Record<string, Entity>;

/** The machine on the left half, with the in/out table on the right. */
const MX = 270;
const MY = 210;

function inOut(rows: string[][], highlightRow?: number): Entities {
	return {
		t: table(570, 130, [['In', 'Out', ''], ...rows], { colW: [70, 70, 50], highlightRow })
	};
}

/** Under-the-machine part labels. */
const parts = (): Entities => ({
	l1: text(MX - 175, MY + 80, 'input', { size: 16, tone: 'muted' }),
	l2: text(MX, MY + 80, 'rule', { size: 16, tone: 'muted' }),
	l3: text(MX + 175, MY + 80, 'output', { size: 16, tone: 'muted' })
});

const RULES: { rule: string; out5: number }[] = [
	{ rule: 'add 4', out5: 9 },
	{ rule: '× 2, then + 1', out5: 11 },
	{ rule: '× 3, then − 2', out5: 13 }
];

function ruleCards(tested: boolean): Entities {
	const out: Entities = {};
	RULES.forEach((r, i) => {
		out[`card${i}`] = panel(
			45 + i * 250,
			220,
			210,
			tested ? [r.rule, '3 → 7 ✓', `5 → ${r.out5} ${r.out5 === 11 ? '✓' : '✗'}`] : [r.rule],
			{ highlight: tested && r.out5 === 11 ? 2 : undefined }
		);
	});
	return out;
}

const FAMILY = {
	people: ['Asha', 'Ravi', 'Mei', 'Tom'],
	months: ['Jan', 'Mar', 'Jul']
};

const lesson: LessonInput = {
	id: 'what-is-a-function',
	title: 'Function machines',
	summary:
		'A function is a machine with one dependable rule, and once you can name it, you can predict any output.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['substitution'],
	metrics: [
		{ key: 'input', label: 'In' },
		{ key: 'rule', label: 'Rule' },
		{ key: 'output', label: 'Out' }
	],
	goals: [
		{ text: 'Describe a function as input → rule → output', step: 2 },
		{ text: 'Find a rule from input–output pairs and test it on every pair', step: 4 },
		{ text: 'Use function notation $f(x)$ and tell functions from non-functions', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What comes out when 10 goes in?',
			body: [
				'A mystery machine takes a number in and pushes a number out. When 3 went in, 7 came out. When 5 went in, 11 came out.',
				'What will come out when you put in <b>10</b>? Hold on to your guess.'
			],
			changes: ['+ machine with hidden rule', '+ table of in/out pairs'],
			metrics: { input: 10, rule: '?', output: '?' },
			scene: {
				entities: {
					m: machine(MX, MY, '?', { tone: 'unknown', input: '10', output: '?' }),
					...inOut([
						['3', '7', ''],
						['5', '11', ''],
						['10', '?', '']
					])
				}
			}
		},
		{
			short: 'In, rule, out',
			chapter: 'explore',
			title: 'Every machine has three parts',
			body: [
				'The number you put in is the <b>input</b>. The number that comes out is the <b>output</b>. In between, the machine follows a <b>rule</b>: the same instructions every time.',
				'Our job is to find the rule. Then we can predict any output without running the machine.'
			],
			changes: ['+ ball 3 in', '+ ball 7 out', '+ part labels'],
			metrics: { input: 3, rule: '?', output: 7 },
			scene: {
				entities: {
					m: machine(MX, MY, '?', { tone: 'unknown', input: '3', output: '7' }),
					...parts(),
					...inOut(
						[
							['3', '7', ''],
							['5', '11', ''],
							['10', '?', '']
						],
						1
					)
				}
			}
		},
		{
			short: 'Guess the rule',
			chapter: 'predict',
			title: 'Which rule is hiding in the box?',
			body: [
				'All three rules turn 3 into 7. So one pair is not enough to know the rule. Test each rule on the <b>second</b> pair too.'
			],
			revealBody: ['Only “× 2, then + 1” also turns 5 into 11. The others fail.'],
			callout: {
				kind: 'tip',
				text: 'A rule that fits one pair might be a lucky guess. Always test it on every pair you have.'
			},
			changes: ['+ three rule cards', '+ ✓/✗ checks'],
			metrics: { input: 5, rule: '?', output: 11 },
			predict: {
				question: 'Which rule turns 3 into 7 and 5 into 11?',
				choices: [
					{ text: 'add 4', hint: 'Try it on 5. Do you get 11?' },
					{ text: '× 2, then + 1', correct: true },
					{ text: '× 3, then − 2', hint: '3 × 5 − 2 is 13, not 11.' }
				]
			},
			scene: {
				entities: {
					m: machine(400, 110, '?', { tone: 'unknown', input: '5', output: '11' }),
					...ruleCards(false)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									m: machine(400, 110, '?', { tone: 'unknown', input: '5', output: '11' }),
									...ruleCards(true)
								}
							}
						}
					: {}
		},
		{
			short: 'Use the rule',
			chapter: 'derive',
			title: 'Trust it, then use it',
			body: [
				'The rule “double, then add 1” works for every pair we have. Try one more to be safe: 1 doubled is 2, and 2 + 1 = 3. ✓',
				'Now we can answer the question without guessing. 10 doubled is 20, and 20 + 1 = <b>21</b>.'
			],
			changes: ['~ machine rule revealed', '+ check row (1, 3)', '~ (10, ?) → (10, 21)'],
			metrics: { input: 10, rule: '× 2, + 1', output: 21 },
			scene: {
				entities: {
					m: machine(MX, MY, '× 2, + 1', { tone: 'result', input: '10', output: '21' }),
					work: text(MX, MY + 85, '$10 \\times 2 = 20,\\ 20 + 1 = 21$', { size: 20 }),
					...inOut(
						[
							['3', '7', '✓'],
							['5', '11', '✓'],
							['1', '3', '✓'],
							['10', '21', '']
						],
						4
					)
				}
			}
		},
		{
			short: 'Give it a name',
			chapter: 'technique',
			title: 'Writing a rule as $f(x)$',
			body: [
				'Mathematicians give the rule a name, usually <b>f</b>, and call the input <b>x</b>. Then “double, then add 1” is written $f(x) = 2x + 1$.',
				'$f(10)$, said “f of 10”, means <b>the output when 10 goes in</b>. So $f(10) = 2 × 10 + 1 = 21$, and $f(3) = 7$.'
			],
			callout: {
				kind: 'concept',
				text: 'A <b>function</b> is a rule that gives exactly one output for each input.'
			},
			changes: ['+ name plate f', '+ f(x) = 2x + 1', '~ input reads x'],
			metrics: { input: 'x', rule: 'f(x) = 2x + 1', output: '2x + 1' },
			scene: {
				entities: {
					rule: text(400, 60, '$f(x) = 2x + 1$', { size: 32, tone: 'result' }),
					name: text(400, 140, '$f$', { size: 28, tone: 'accent' }),
					m: machine(400, 215, '× 2, + 1', { tone: 'result', input: '$x$', output: '$2x + 1$' }),
					use: text(400, 330, '$f(10) = 2 \\times 10 + 1 = 21$', { size: 26 })
				}
			}
		},
		{
			short: 'Not a multiplication',
			chapter: 'insight',
			title: '$f(3)$ does not mean $f \\times 3$',
			body: [
				'In most algebra, a letter next to a bracket means multiply. Here it does not. The f is a <b>name</b>, like the name of a machine.',
				'So $f(3)$ means “put 3 into f”. Read it as “f of 3”, never “f times 3”.'
			],
			callout: {
				kind: 'warn',
				text: 'f(x) is one thing: the output. You cannot split it into f and x.'
			},
			changes: ['+ crossed-out card', '+ f(3) = 7 example'],
			metrics: { input: 3, rule: 'f(x) = 2x + 1', output: 7 },
			scene: {
				entities: {
					wrong: text(160, 220, '$f(3) = f \\times 3$  ✗', { size: 26, tone: 'error' }),
					strike: segment(70, 220, 250, 220, { tone: 'error', width: 3 }),
					name: text(540, 150, '$f$', { size: 28, tone: 'accent' }),
					m: machine(540, 220, '× 2, + 1', { w: 140, tone: 'result', input: '3', output: '7' }),
					right: text(540, 320, '$f(3) = 7$  ✓', { size: 26, tone: 'result' })
				}
			}
		},
		{
			short: 'Function or not?',
			chapter: 'explore',
			title: 'Exactly one output for each input',
			body: [
				'Each person has exactly one birth month, so “person → birth month” is a function. Asha and Ravi share March, and that is fine: two inputs may share an output.',
				'But “month → person” gives March two outputs, Asha and Ravi. A machine that could answer either way cannot be trusted, so <b>it is not a function</b>.'
			],
			changes: ['+ mapping diagram', '+ toggle between the two directions'],
			metrics: { input: 'Mar', rule: 'month → person', output: 'Asha or Ravi?' },
			interact: {
				kind: 'toggle',
				key: 'dir',
				label: 'Direction',
				value: 'pm',
				options: [
					{ value: 'pm', label: 'person → month' },
					{ value: 'mp', label: 'month → person' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const pm = String(v.dir) !== 'mp';
				const map = pm
					? mapping(
							400,
							240,
							FAMILY.people,
							FAMILY.months,
							[
								[0, 1],
								[1, 1],
								[2, 2],
								[3, 0]
							],
							{ labels: ['person', 'birth month'] }
						)
					: mapping(
							400,
							240,
							FAMILY.months,
							FAMILY.people,
							[
								[2, 2],
								[0, 3]
							],
							{
								labels: ['month', 'person'],
								bad: [
									[1, 0],
									[1, 1]
								]
							}
						);
				return {
					scene: {
						entities: {
							map,
							badge: text(400, 400, pm ? 'function ✓' : 'not a function ✗', {
								size: 26,
								tone: pm ? 'result' : 'error'
							})
						}
					},
					metrics: pm
						? { input: 'Asha', rule: 'person → month', output: 'Mar' }
						: { input: 'Mar', rule: 'month → person', output: 'Asha or Ravi?' }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>function</b> takes an input, follows one rule, and gives exactly one output.</li><li>Find a rule by testing it on <b>every</b> pair, not one.</li><li>$f(x) = 2x + 1$ names the rule; $f(10)$ is the output for 10, here 21.</li><li>$f(3)$ means “f of 3”, not “f times 3”.</li><li>Two inputs may share an output; one input may not have two outputs.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: which inputs is a function allowed to take, and which outputs can it actually make?'
			},
			changes: ['− mapping', '+ full table'],
			metrics: { input: 10, rule: 'f(x) = 2x + 1', output: 21 },
			scene: {
				entities: {
					rule: text(MX, 90, '$f(x) = 2x + 1$', { size: 28, tone: 'result' }),
					name: text(MX, MY - 70, '$f$', { size: 28, tone: 'accent' }),
					m: machine(MX, MY, '× 2, + 1', { tone: 'result', input: '10', output: '21' }),
					t: table(
						570,
						110,
						[
							['$x$', '$f(x)$', ''],
							['1', '3', ''],
							['3', '7', ''],
							['5', '11', ''],
							['10', '21', '']
						],
						{ colW: [70, 70, 50] }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: '$f(x) = 3x - 2$. What is $f(4)$?',
			answer: 10,
			explain: 'Put 4 in for $x$: $3 \\times 4 - 2 = 10$.'
		},
		{
			kind: 'choice',
			question:
				'A machine gives 5 when 2 goes in, but another time gives 7 when 2 goes in. Is it a function?',
			choices: [
				{ text: 'Yes, outputs may change' },
				{ text: 'No, one input has two outputs', correct: true },
				{ text: 'Yes, if 2 is an allowed input' }
			],
			explain: 'A function gives exactly one output for each input.'
		}
	]
};

export default lesson;
