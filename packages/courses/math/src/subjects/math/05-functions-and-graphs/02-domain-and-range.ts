import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	dot,
	interval,
	machine,
	mapping,
	panel,
	plot,
	point,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-functions-and-graphs/02-domain-and-range.md
 * The codomain "strip of whole numbers" is shortened to a few values with
 * "…" so the range ring (which spans neighbouring rows) holds only 5–20.
 * The y-axis shadow is a thick segment (interval is horizontal only).
 */

type Entities = Record<string, Entity>;

const f = (x: number) => 2 * x + 1;

/** Graph for steps 6–8: x −1…5, y −1…9. */
const F: Frame = { x: 70, y: 50, w: 360, h: 360, xmin: -1, xmax: 5, ymin: -1, ymax: 9 };
/** Smaller copy for the recap, beside the mapping. */
const F2: Frame = { x: 470, y: 60, w: 290, h: 330, xmin: -1, xmax: 5, ymin: -1, ymax: 9 };

const graph = (fr: Frame): Entities => ({
	ax: axes(fr, { xlabel: '$x$', ylabel: '$y$' }),
	f: plot(fr, sample(fr, f, 30, 0, 3), { dots: [0, 1, 3, 7] })
});

function shadows(fr: Frame, labels = true): Entities {
	const x0 = sx(fr, 0);
	const y0 = sy(fr, 0);
	return {
		dom: interval(sx(fr, 0), sx(fr, 3), y0, {
			tone: 'blue',
			start: 'closed',
			end: 'closed',
			label: labels ? 'domain' : undefined
		}),
		ran: segment(x0, sy(fr, 1), x0, sy(fr, 7), { tone: 'teal', width: 8 }),
		ranA: dot(x0, sy(fr, 1), { r: 6, tone: 'teal' }),
		ranB: dot(x0, sy(fr, 7), { r: 6, tone: 'teal' }),
		...(labels
			? {
					ranL: text(x0 + 16, sy(fr, 4), 'range', { size: 16, tone: 'teal', anchor: 'start' })
				}
			: {})
	};
}

const DOMAIN = ['1', '2', '3', '4'];
const CODOMAIN = ['0, 1, …', '5', '10', '15', '20', '…'];
const ARROWS: [number, number][] = [
	[0, 1],
	[1, 2],
	[2, 3],
	[3, 4]
];

const pizzaMap = (x: number, gap: number, ring: boolean) =>
	mapping(x, 240, DOMAIN, CODOMAIN, ARROWS, {
		gap,
		labels: ['Domain', 'Codomain: whole numbers'],
		range: ring ? [1, 2, 3, 4] : undefined
	});

const TAGS = [
	{ v: '12', ok: false },
	{ v: '15', ok: true },
	{ v: '25', ok: false }
];

function tags(revealed: boolean): Entities {
	const out: Entities = {};
	TAGS.forEach((t, i) => {
		out[`tag${i}`] = text(690, 170 + i * 60, `\\$${t.v}${revealed ? (t.ok ? '  ✓' : '  ✗') : ''}`, {
			size: 24,
			tone: revealed ? (t.ok ? 'result' : 'error') : 'unknown'
		});
	});
	return out;
}

const fmt = (v: number) => String(Math.round(v * 100) / 100);

const lesson: LessonInput = {
	id: 'domain-and-range',
	title: 'Domain, codomain and range',
	summary:
		'Every function has inputs it accepts, outputs it promises, and outputs it really makes, and a graph shows all three as shadows.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['what-is-a-function', 'the-cartesian-plane'],
	metrics: [
		{ key: 'domain', label: 'Domain' },
		{ key: 'codomain', label: 'Codomain' },
		{ key: 'range', label: 'Range' }
	],
	goals: [
		{
			text: 'Name the domain (allowed inputs) of a function, including inputs a rule cannot accept',
			step: 5
		},
		{
			text: 'Tell the codomain (allowed outputs) from the range (outputs actually produced)',
			step: 4
		},
		{ text: 'Read domain and range from a graph as shadows on the axes', step: 7 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Can the bill be \\$12?',
			body: [
				'A pizza shop sells boxes of 1, 2, 3 or 4 pizzas. Each pizza costs \\$5, so the cost is $c(n) = 5n$, where n is the number of pizzas.',
				'Can you order 2.5 pizzas? Could your bill ever be \\$12? Let’s find out which inputs and outputs this function really has.'
			],
			changes: ['+ pizza machine', '+ two questions'],
			metrics: { domain: '?', codomain: '?', range: '?' },
			scene: {
				entities: {
					m: machine(400, 250, 'cost = 5 × n', { w: 210, input: 'n pizzas', output: '\\$ ?' }),
					q1: text(210, 90, 'Order 2.5 pizzas?', { size: 24, tone: 'unknown' }),
					q2: text(590, 90, 'Bill of \\$12?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Allowed inputs',
			chapter: 'explore',
			title: 'The domain: what can go in',
			body: [
				'The shop only sells boxes of 1, 2, 3 or 4. So the only inputs this function accepts are 1, 2, 3 and 4.',
				'The set (collection) of all allowed inputs is the <b>domain</b>. We write it with curly brackets: {1, 2, 3, 4}. 2.5 is not in the domain, so you cannot order 2.5 pizzas here.'
			],
			changes: ['+ domain oval {1, 2, 3, 4}', '+ 2.5 crossed out'],
			metrics: { domain: '{1, 2, 3, 4}', codomain: '?', range: '?' },
			scene: {
				entities: {
					map: mapping(340, 220, DOMAIN, [], [], { gap: 300, labels: ['Domain', ''] }),
					out: counter(190, 380, { r: 24, text: '2.5', tone: 'muted', crossed: true })
				}
			}
		},
		{
			short: 'Allowed outputs',
			chapter: 'explore',
			title: 'The codomain: where outputs are allowed to land',
			body: [
				'The shop’s bills are always whole numbers of dollars. So we say the outputs belong to the whole numbers 0, 1, 2, 3, …. This chosen set of allowed outputs is called the <b>codomain</b>.',
				'Now follow the arrows: 1 → 5, 2 → 10, 3 → 15, 4 → 20. Every arrow lands somewhere in the codomain.'
			],
			changes: ['+ codomain oval of whole numbers', '+ four arrows'],
			metrics: { domain: '{1, 2, 3, 4}', codomain: 'whole numbers', range: '?' },
			scene: { entities: { map: pizzaMap(340, 300, false) } }
		},
		{
			short: 'What really comes out',
			chapter: 'predict',
			title: 'The range: outputs you actually get',
			body: ['Which of these bills can really happen: \\$12, \\$15 or \\$25?'],
			revealBody: [
				'Only <b>\\$15</b>. The outputs that actually come out are {5, 10, 15, 20}. This set is the <b>range</b>. It sits inside the codomain, but it is smaller: 12 is a whole number, yet no order costs \\$12.'
			],
			callout: {
				kind: 'concept',
				text: 'Domain: inputs allowed. Codomain: outputs allowed. Range: outputs actually produced. The range is always part of the codomain.'
			},
			changes: ['+ range ring around 5, 10, 15, 20', '+ test tags'],
			metrics: { domain: '{1, 2, 3, 4}', codomain: 'whole numbers', range: '?' },
			predict: {
				question: 'Which bill is possible?',
				choices: [
					{ text: '\\$12', hint: 'Is 12 a multiple of 5?' },
					{ text: '\\$15', correct: true },
					{ text: '\\$25', hint: 'That needs 5 pizzas. Is 5 in the domain?' }
				]
			},
			scene: { entities: { map: pizzaMap(340, 300, false), ...tags(false) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									map: pizzaMap(340, 300, true),
									rangeL: text(490, 410, 'Range', { size: 18, tone: 'result' }),
									...tags(true)
								}
							},
							metrics: {
								domain: '{1, 2, 3, 4}',
								codomain: 'whole numbers',
								range: '{5, 10, 15, 20}'
							}
						}
					: {}
		},
		{
			short: 'No output',
			chapter: 'derive',
			title: 'Why $12 ÷ x$ cannot take 0',
			body: [
				'Sometimes the rule itself forbids an input. Take $g(x) = 12 ÷ x$. Dividing 12 by 4 asks “what times 4 makes 12?” (3).',
				'So 12 ÷ 0 asks “what times 0 makes 12?” But anything times 0 is 0, never 12. There is <b>no answer</b>, so 0 must be left out of the domain. The domain of g is every number <b>except 0</b>.'
			],
			changes: ['~ machine becomes g(x) = 12 ÷ x', '+ input 0 rejected', '+ reasoning panel'],
			metrics: { domain: 'all numbers except 0', codomain: 'all numbers', range: '?' },
			scene: {
				entities: {
					m: machine(400, 100, '$g(x) = 12 \\div x$', {
						w: 220,
						tone: 'error',
						input: '0',
						output: 'no answer'
					}),
					t: table(
						40,
						210,
						[
							['$x$', '1', '2', '3', '4', '6', '0'],
							['$g(x)$', '12', '6', '4', '3', '2', '✗']
						],
						{ colW: [70, 46, 46, 46, 46, 46, 46], header: false }
					),
					why: panel(
						440,
						190,
						330,
						[
							'$12 \\div 0 = ?$ means $? \\times 0 = 12$',
							'any number × 0 = 0, never 12',
							'so $12 \\div 0$ has no answer'
						],
						{ highlight: 2, size: 17 }
					)
				}
			}
		},
		{
			short: 'Inputs on a line',
			chapter: 'explore',
			title: 'When the domain is a stretch of numbers',
			body: [
				'Take $f(x) = 2x + 1$, but only for inputs from 0 to 3. We write the domain as $0 ≤ x ≤ 3$, where ≤ means “less than or equal to”. Every number in that stretch is allowed, including 1.5 and 2.25.',
				'Each allowed input x gives one point (x, f(x)) on the graph. Drag P from end to end and watch both of its coordinates.'
			],
			changes: ['− machine', '+ axes', '+ graph from (0, 1) to (3, 7)', '+ draggable point'],
			metrics: { domain: '0 ≤ x ≤ 3', codomain: 'all numbers', range: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'p',
						label: 'point P',
						frame: F,
						x: { key: 'px', min: 0, max: 3, step: 0.25, value: 1.5 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const x = Number(v.px);
				return {
					scene: {
						entities: {
							...graph(F),
							p: point(F, x, f(x), {
								tone: 'accent',
								r: 10,
								label: true,
								guides: true,
								labelPos: 'nw'
							}),
							work: panel(
								480,
								140,
								280,
								[`$x = ${fmt(x)}$`, `$f(x) = 2 \\times ${fmt(x)} + 1 = ${fmt(f(x))}$`],
								{ title: 'Point P' }
							),
							dom: text(620, 300, 'domain: $0 ≤ x ≤ 3$', { size: 20, tone: 'blue' })
						}
					}
				};
			}
		},
		{
			short: 'Shadows',
			chapter: 'insight',
			title: 'Domain and range are the graph’s shadows',
			body: [
				'Shine a light straight down onto the graph. Its shadow on the x-axis covers 0 to 3: that is the <b>domain</b>.',
				'Shine a light from the side. Its shadow on the y-axis covers 1 to 7: that is the <b>range</b>, $1 ≤ y ≤ 7$. Inputs live on the x-axis; outputs live on the y-axis.'
			],
			changes: ['+ shadow on x-axis (domain)', '+ shadow on y-axis (range)'],
			metrics: { domain: '0 ≤ x ≤ 3', codomain: 'all numbers', range: '1 ≤ y ≤ 7' },
			scene: {
				entities: {
					...graph(F),
					...shadows(F),
					l1: text(620, 170, 'domain: $0 ≤ x ≤ 3$', { size: 22, tone: 'blue' }),
					l2: text(620, 240, 'range: $1 ≤ y ≤ 7$', { size: 22, tone: 'teal' })
				}
			}
		},
		{
			short: 'Two meanings of range',
			chapter: 'insight',
			title: 'Not “biggest minus smallest”',
			body: [
				'In statistics, the “range” of some data is one number: biggest minus smallest. That is a different meaning of the same word.',
				'For a function, the range is <b>the whole set of outputs</b>, here every number from 1 to 7. Writing “6” would lose all of them.'
			],
			callout: {
				kind: 'warn',
				text: 'For functions, give the range as a set or a stretch of numbers, like {5, 10, 15, 20} or $1 ≤ y ≤ 7$, never as a single difference.'
			},
			changes: ['+ crossed-out statistics card'],
			metrics: { domain: '0 ≤ x ≤ 3', codomain: 'all numbers', range: '1 ≤ y ≤ 7' },
			scene: {
				entities: {
					...graph(F),
					...shadows(F),
					wrong: text(620, 150, 'range = 7 − 1 = 6  ✗', { size: 22, tone: 'error' }),
					strike: segment(520, 150, 720, 150, { tone: 'error', width: 3 }),
					right: text(620, 250, 'range = all outputs from 1 to 7  ✓', {
						size: 20,
						tone: 'result',
						w: 260
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Domain</b>: all the inputs a function allows.</li><li><b>Codomain</b>: the set the outputs are allowed to belong to.</li><li><b>Range</b>: the outputs actually produced. It is part of the codomain.</li><li>Some rules forbid inputs: you cannot divide by 0.</li><li>On a graph, the domain is the shadow on the x-axis; the range is the shadow on the y-axis.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: turn a function’s input–output pairs into points and draw its graph.'
			},
			changes: ['+ pizza mapping', '~ graph with shadows'],
			metrics: { domain: '0 ≤ x ≤ 3', codomain: 'all numbers', range: '1 ≤ y ≤ 7' },
			scene: {
				entities: {
					map: mapping(210, 240, DOMAIN, CODOMAIN, ARROWS, {
						gap: 220,
						labels: ['Domain', 'Codomain'],
						range: [1, 2, 3, 4]
					}),
					...graph(F2),
					...shadows(F2, false)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'For $f(x) = \\frac{12}{x}$, which input is not allowed?',
			choices: [{ text: '12' }, { text: '0', correct: true }, { text: '−1' }],
			explain: 'You cannot divide by 0, so 0 is not in the domain.'
		},
		{
			kind: 'choice',
			question: '$f(x) = x^2$ for every real number $x$. What is its range?',
			choices: [
				{ text: 'all real numbers' },
				{ text: 'all numbers $\\ge 0$', correct: true },
				{ text: 'all numbers $> 0$' }
			],
			explain:
				'Squares are never negative, and $0^2 = 0$, so the outputs are all numbers 0 or more.'
		}
	]
};

export default lesson;
