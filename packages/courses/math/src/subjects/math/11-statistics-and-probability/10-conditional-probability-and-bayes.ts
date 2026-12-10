import type { Entity, Tone } from '@dfs/engine';
import {
	card,
	counter,
	grid,
	panel,
	rect,
	text,
	tree,
	venn,
	type GridRegion,
	type VennEntity
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/10-conditional-probability-and-bayes.md
 * The 1000 people are one 25 × 40 `grid` of dots coloured by regions. Dots
 * cannot carry "+"/"−" badges, so test results are colours with a key:
 * red = ill and positive, teal = ill and negative, orange = healthy and
 * positive (false positive), grey = healthy and negative. False positives
 * are scattered with a small seeded RNG. In steps 2–3 the fact cards are
 * reduced to the test-strip icon in the corner.
 */

type Entities = Record<string, Entity>;

/** Small deterministic RNG (mulberry32). */
function rng(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const ROWS = 25;
const COLS = 40;
const GX = 25;
const GY = 95;
const CELL = 10;

interface Prev {
	ill: number;
	tp: number;
	fp: number;
	/** The ill people fill a rows × cols block in the top-left corner. */
	block: [number, number];
	answer: string;
}
const PREV: Record<number, Prev> = {
	1: { ill: 10, tp: 9, fp: 99, block: [2, 5], answer: '8.3%' },
	10: { ill: 100, tp: 90, fp: 90, block: [10, 10], answer: '50%' },
	50: { ill: 500, tp: 450, fp: 50, block: [25, 20], answer: '90%' }
};

type Stage = 'ill' | 'testIll' | 'testAll';

/** Tone of every one of the 1000 cells, row by row. */
function cellTones(p: Prev, stage: Stage, seed = 7): (Tone | undefined)[] {
	const tones = Array<Tone | undefined>(ROWS * COLS).fill(undefined);
	const [br, bc] = p.block;
	const healthy: number[] = [];
	for (let r = 0; r < ROWS; r++)
		for (let c = 0; c < COLS; c++) {
			const i = r * COLS + c;
			if (r < br && c < bc) {
				const k = r * bc + c;
				tones[i] = stage === 'ill' ? 'error' : k < p.tp ? 'error' : 'teal';
			} else healthy.push(i);
		}
	if (stage === 'testAll') {
		const rand = rng(seed);
		const pool = [...healthy];
		for (let n = 0; n < p.fp; n++) {
			const j = Math.floor(rand() * pool.length);
			tones[pool[j]!] = 'accent';
			pool.splice(j, 1);
		}
	}
	return tones;
}

/** Runs of equal tone along each row become grid regions. */
function toRegions(tones: (Tone | undefined)[]): GridRegion[] {
	const out: GridRegion[] = [];
	for (let r = 0; r < ROWS; r++) {
		let c = 0;
		while (c < COLS) {
			const t = tones[r * COLS + c];
			let e = c + 1;
			while (e < COLS && tones[r * COLS + e] === t) e++;
			if (t) out.push({ r0: r, c0: c, r1: r + 1, c1: e, tone: t });
			c = e;
		}
	}
	return out;
}

const KEYS: Record<Stage, [Tone, string][]> = {
	ill: [
		['error', 'ill'],
		['muted', 'healthy']
	],
	testIll: [
		['error', 'ill, tests +'],
		['teal', 'ill, tests −'],
		['muted', 'healthy, not tested yet']
	],
	testAll: [
		['error', 'ill, +'],
		['teal', 'ill, −'],
		['accent', 'healthy, + (false +)'],
		['muted', 'healthy, −']
	]
};

/** The 1000-person grid with its labels and colour key. */
function people(p: Prev, stage: Stage): Entities {
	const out: Entities = {
		crowd: grid(GX, GY, ROWS, COLS, {
			cell: CELL,
			dots: true,
			tone: 'muted',
			regions: toRegions(cellTones(p, stage))
		}),
		illL: text(GX, 72, `ill: ${p.ill}`, { size: 16, tone: 'error', anchor: 'start' }),
		wellL: text(GX + COLS * CELL, 72, `healthy: ${1000 - p.ill}`, {
			size: 16,
			tone: 'muted',
			anchor: 'end'
		})
	};
	const keys = KEYS[stage];
	keys.forEach(([tone, name], i) => {
		const col = i % 2;
		const row = Math.floor(i / 2);
		const x = GX + 8 + col * 215;
		const y = 372 + row * 30;
		out[`k${i}`] = counter(x, y, { r: 7, tone });
		out[`kL${i}`] = text(x + 14, y, name, { size: 14, anchor: 'start', bold: false });
	});
	return out;
}

/** The natural-frequency tree (right-hand column, or centred for the recap). */
function freqTree(
	p: Prev,
	o: { ill?: boolean; healthy?: boolean; x?: number; dx?: number; ring?: boolean } = {}
): Entities {
	const x = o.x ?? 475;
	const dx = o.dx ?? 128;
	const ring = (t: Tone | undefined) => (o.ring ? t : undefined);
	const nodes = [
		{ id: 'all', x, y: 235, label: '1000' },
		{ id: 'ill', x: x + dx, y: 140, label: `ill ${p.ill}`, tone: 'error' as Tone },
		...(o.ill === false
			? []
			: [
					{ id: 'ip', x: x + 2 * dx, y: 95, label: `+ ${p.tp}`, tone: ring('result') },
					{ id: 'in', x: x + 2 * dx, y: 185, label: `− ${p.ill - p.tp}` }
				]),
		...(o.healthy
			? [
					{ id: 'well', x: x + dx, y: 330, label: `healthy ${1000 - p.ill}` },
					{ id: 'wp', x: x + 2 * dx, y: 285, label: `+ ${p.fp}`, tone: ring('result') },
					{ id: 'wn', x: x + 2 * dx, y: 375, label: `− ${1000 - p.ill - p.fp}` }
				]
			: [])
	];
	const edges: [string, string][] = [
		['all', 'ill'],
		['ill', 'ip'],
		['ill', 'in'],
		['all', 'well'],
		['well', 'wp'],
		['well', 'wn']
	];
	const ids = new Set(nodes.map((n) => n.id));
	return {
		ft: tree(
			nodes,
			edges.filter(([a, b]) => ids.has(a) && ids.has(b)),
			{ r: 32 }
		)
	};
}

const P1 = PREV[1]!;

/* The class Venn diagram from the sets lesson. */
const classVenn = (o: Partial<VennEntity> = {}) =>
	venn(230, 235, ['C: cricket', 'F: football'], {
		r: 95,
		sep: 120,
		rect: { w: 420, h: 340, label: 'ξ: class (30)' },
		left: ['10'],
		both: ['8'],
		right: ['7'],
		outside: ['5'],
		outsideAt: [230, 375],
		...o
	});

/** The test strip: a stick with a result window. */
function strip(x: number, y: number, s = 1): Entities {
	return {
		stick: rect(x - 28 * s, y - 85 * s, 56 * s, 170 * s, { tone: 'muted', fill: 0.15, width: 2 }),
		window: rect(x - 18 * s, y - 25 * s, 36 * s, 50 * s, { tone: 'ink', fill: 0, width: 2 }),
		plus: text(x, y, '+', { size: Math.max(16, 34 * s), tone: 'error' })
	};
}

/** Step 7–8: the 108 positives in one block, 9 ill first. */
function positives(x: number, y: number, cell: number): Entities {
	return {
		pos: grid(x, y, 9, 12, {
			cell,
			dots: true,
			tone: 'accent',
			regions: [{ r0: 0, c0: 0, r1: 1, c1: 9, tone: 'error' }]
		})
	};
}

const lesson: LessonInput = {
	id: 'conditional-probability-and-bayes',
	title: "Conditional probability and Bayes' theorem",
	summary:
		'A test is 90% accurate and you test positive. Count 1000 people and discover the real chance is about 8%.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['probability-trees'],
	metrics: [
		{ key: 'ill', label: 'Ill' },
		{ key: 'truePos', label: 'True positives' },
		{ key: 'falsePos', label: 'False positives' },
		{ key: 'answer', label: 'P(ill | +)' }
	],
	goals: [
		{ text: 'Find a conditional probability by shrinking the whole to the given group', step: 2 },
		{ text: 'See that P(A | B) and P(B | A) are different', step: 3 },
		{ text: "Use natural frequencies (1000 people) to sort a test's results", step: 6 },
		{ text: "Find P(ill | positive) and connect it to Bayes' theorem", step: 8 },
		{ text: 'See how the answer depends on how rare the illness is', step: 9 }
	],
	steps: [
		{
			short: 'The test',
			chapter: 'problem',
			title: 'You test positive. How worried should you be?',
			body: [
				'A rare illness affects 1 in every 100 people. A test for it gets the right answer 90% of the time, for ill people and for healthy people.',
				'You take the test, and it comes back <b>positive</b>. What is the chance that you really have the illness?'
			],
			changes: ['+ test strip and three fact cards'],
			metrics: { ill: '?', truePos: '?', falsePos: '?', answer: '?' },
			scene: {
				entities: {
					...strip(100, 220),
					f0: card(465, 100, '1 in 100 people have the illness', { w: 560, h: 52, size: 17 }),
					f1: card(465, 175, 'If you are ill, the test is positive 90% of the time', {
						w: 560,
						h: 52,
						size: 17
					}),
					f2: card(465, 250, 'If you are healthy, the test is negative 90% of the time', {
						w: 560,
						h: 52,
						size: 17
					}),
					q: text(465, 350, 'P(ill, given a positive test) = ?', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Given that',
			chapter: 'explore',
			title: '"Given that" shrinks the whole',
			body: [
				'Remember the class: 18 play cricket, 15 football, 8 both. Pick a <b>cricket player</b> at random. What is the chance they also play football?',
				'Now the whole is only the 18 cricket players. 8 of them play football: $\\frac{8}{18} = \\frac{4}{9}$. This is a <b>conditional probability</b>, written P(F | C) and read "the probability of F <b>given</b> C".'
			],
			callout: {
				kind: 'concept',
				text: 'P(A | B) $= \\dfrac{\\text{number in both A and B}}{\\text{number in B}}$. The given event B becomes the new whole. Dividing top and bottom by the total gives the same rule with probabilities: P(A | B) $= \\dfrac{\\text{P(A and B)}}{\\text{P(B)}}$.'
			},
			changes: [
				'+ class Venn diagram',
				'~ cricket circle becomes the whole; rest dimmed',
				'+ panel P(F | C) = 4/9'
			],
			metrics: { ill: '?', truePos: '?', falsePos: '?', answer: '?' },
			scene: {
				entities: {
					...strip(740, 90, 0.4),
					v: classVenn({ shade: ['left', 'both'], dim: true, glow: 'both' }),
					whole: text(175, 352, 'whole: 18 students', { size: 15, tone: 'result' }),
					work: panel(470, 160, 240, ['P(F | C) $= \\frac{8}{18} = \\frac{4}{9}$'], {
						size: 18,
						highlight: 0
					})
				}
			}
		},
		{
			short: 'Flip it',
			chapter: 'insight',
			title: 'Is P(C | F) the same?',
			body: [
				'Swap the question: pick a <b>football player</b>. What is the chance they play cricket? The overlap is still 8, but now the whole is 15: P(C | F) $= \\frac{8}{15}$.',
				'Same overlap, different whole, different answer. The order inside P( | ) matters.'
			],
			callout: {
				kind: 'warn',
				text: 'P(A | B) and P(B | A) are usually <b>different</b>. Always ask: which group is the whole?'
			},
			changes: ['~ football circle becomes the whole', '+ P(C | F) = 8/15'],
			metrics: { ill: '?', truePos: '?', falsePos: '?', answer: '?' },
			scene: {
				entities: {
					...strip(740, 90, 0.4),
					v: classVenn({ shade: ['both', 'right'], dim: true, glow: 'both' }),
					whole: text(290, 352, 'whole: 15 students', { size: 15, tone: 'result' }),
					work: panel(
						470,
						160,
						240,
						[
							'P(F | C) $= \\frac{8}{18} = \\frac{4}{9}$',
							'P(C | F) $= \\frac{8}{15}$',
							'$\\frac{8}{18}$ vs $\\frac{8}{15}$'
						],
						{ size: 18, highlight: 1 }
					)
				}
			}
		},
		{
			short: '1000 people',
			chapter: 'explore',
			title: 'Imagine 1000 people',
			body: [
				'Percentages are hard to picture. Counting people is easier. Imagine <b>1000 people</b> taking the test.',
				'1 in 100 has the illness, so 10 of the 1000 are ill. The other 990 are healthy. Already you can see how rare the illness is.'
			],
			callout: {
				kind: 'tip',
				text: 'Turning probabilities into counts of people like this is called using <b>natural frequencies</b>.'
			},
			changes: ['− Venn', '+ grid of 1000 people, 10 marked ill'],
			metrics: { ill: 10, truePos: '?', falsePos: '?', answer: '?' },
			scene: { entities: { ...people(P1, 'ill') } }
		},
		{
			short: 'Test the ill',
			chapter: 'explore',
			title: 'Test the 10 ill people',
			body: [
				'The test catches the illness 90% of the time. 90% of 10 ill people is <b>9</b>. They test positive, correctly. One ill person is missed and tests negative.'
			],
			changes: ['+ test badges on the 10 ill people', '+ tree branch: ill 10 → +9, −1'],
			metrics: { ill: 10, truePos: 9, falsePos: '?', answer: '?' },
			scene: { entities: { ...people(P1, 'testIll'), ...freqTree(P1) } }
		},
		{
			short: 'Test the healthy',
			chapter: 'explore',
			title: 'Test the 990 healthy people',
			body: [
				'The test is right for healthy people 90% of the time, so it is <b>wrong</b> 10% of the time. 10% of 990 is <b>99</b>.',
				'These 99 healthy people test positive even though they are well. They are called <b>false positives</b>. The 9 ill people who tested positive are <b>true positives</b>.'
			],
			changes: [
				'+ 99 false-positive badges among the healthy',
				'+ tree branch: healthy 990 → +99, −891'
			],
			metrics: { ill: 10, truePos: 9, falsePos: 99, answer: '?' },
			scene: {
				entities: {
					...people(P1, 'testAll'),
					...freqTree(P1, { healthy: true }),
					calc: text(605, 420, '10% of 990 = 99', { size: 15, tone: 'accent' })
				}
			}
		},
		{
			short: 'All the positives',
			chapter: 'predict',
			title: 'You are one of the positives. Which group are you in?',
			body: [
				'You tested positive, so you are one of these people. Everyone else no longer matters. Given a positive test, the positives are the new whole.',
				'There are $9 + 99 = 108$ positives. Only 9 of them are ill.'
			],
			changes: ['− everyone with a negative test', '+ block of 108 positives (9 ill, 99 healthy)'],
			metrics: { ill: 10, truePos: 9, falsePos: 99, answer: '?' },
			predict: {
				question: 'If you test positive, about how likely is it that you are ill?',
				choices: [
					{ text: 'About 8%', correct: true },
					{ text: 'About 90%', hint: 'Count the red people among all the positives.' },
					{
						text: 'About 50%',
						hint: 'Are there as many ill positives as healthy positives?'
					}
				]
			},
			scene: {
				entities: {
					...positives(70, 120, 26),
					posL: text(226, 80, 'everyone who tested positive: 108', { size: 17 }),
					k0: counter(80, 385, { r: 7, tone: 'error' }),
					kL0: text(94, 385, 'ill: 9', { size: 15, anchor: 'start' }),
					k1: counter(220, 385, { r: 7, tone: 'accent' }),
					kL1: text(234, 385, 'healthy: 99', { size: 15, anchor: 'start' }),
					...freqTree(P1, { healthy: true, ring: true })
				}
			}
		},
		{
			short: 'The answer',
			chapter: 'derive',
			title: "About 1 in 12, and Bayes' theorem",
			body: [
				'Only 9 of the 108 positives are ill: $\\frac{9}{108} = \\frac{1}{12}$, about <b>8.3%</b>. A positive result raised your chance from 1% to about 8%, but you are still very likely to be healthy.',
				"The counts give a rule called <b>Bayes' theorem</b>. The top, $0.9 × 0.01$, is the true positives, 9 out of 1000. The bottom, P(+) $= \\frac{108}{1000} = 0.108$, is all positives."
			],
			callout: {
				kind: 'warn',
				text: 'P(positive | ill) = 90% is not P(ill | positive). They have different wholes: the 10 ill people versus the 108 positive people.'
			},
			changes: ['+ answer ringed', "+ panel with 9/108 and Bayes' theorem"],
			metrics: { ill: 10, truePos: 9, falsePos: 99, answer: '8.3%' },
			scene: {
				entities: {
					...positives(30, 110, 18),
					ringed: rect(26, 106, 9 * 18 + 8, 18 + 8, { tone: 'error', fill: 0, width: 3 }),
					posL: text(138, 80, 'positives: 108', { size: 16 }),
					work: panel(
						285,
						60,
						495,
						[
							'P(ill | +) $= \\frac{9}{9 + 99} = \\frac{9}{108} = \\frac{1}{12} ≈ 8.3\\%$',
							'Bayes: P(ill | +) $= \\dfrac{\\text{P(+ | ill)} × \\text{P(ill)}}{\\text{P(+)}}$',
							'$= \\dfrac{0.9 × 0.01}{0.108} ≈ 0.083$'
						],
						{ size: 17, lineH: 40, highlight: 0 }
					),
					cmpA: text(530, 330, 'P(+ | ill) = 90%', { size: 20, tone: 'muted' }),
					cmpB: text(530, 380, 'P(ill | +) ≈ 8.3%', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'How rare?',
			chapter: 'insight',
			title: 'What if the illness were common?',
			body: [
				'The test stays the same. Only how common the illness is changes. Drag the slider.',
				'When 1 in 10 people is ill, a positive means a 50% chance. When half are ill, it means 90%. The rarer the illness, the more the false positives from the huge healthy group swamp the true ones.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why doctors often repeat a positive test, or test only people with symptoms. That changes the "whole" to a group where the illness is less rare.'
			},
			changes: ['+ slider for how common the illness is', '~ counts update'],
			metrics: { ill: 10, truePos: 9, falsePos: 99, answer: '8.3%' },
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'prev',
						label: 'How common the illness is (%)',
						min: 1,
						max: 50,
						value: 1,
						snaps: [1, 10, 50]
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const raw = Number(v.prev);
				const key = [1, 10, 50].reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));
				const p = PREV[key]!;
				return {
					scene: {
						entities: {
							...people(p, 'testAll'),
							...freqTree(p, { healthy: true, ring: true }),
							ans: text(605, 420, `P(ill | +) = ${p.tp}/${p.tp + p.fp} = ${p.answer}`, {
								size: 15,
								tone: 'result'
							})
						}
					},
					metrics: { ill: p.ill, truePos: p.tp, falsePos: p.fp, answer: p.answer }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>P(A | B) means "A, given B". B becomes the new whole.</li><li>P(A | B) and P(B | A) are usually different.</li><li>For tests, imagine 1000 people and count: true positives and false positives.</li><li>P(ill | +) = true positives ÷ all positives.</li><li>Bayes’ theorem: P(A | B) $= \\dfrac{P(B | A) × P(A)}{P(B)}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: repeat the same chance many times. How many successes should you expect? The binomial distribution.'
			},
			changes: ['− slider and grid', '+ final tree'],
			metrics: { ill: 10, truePos: 9, falsePos: 99, answer: '8.3%' },
			scene: {
				entities: {
					...freqTree(P1, { healthy: true, ring: true, x: 200, dx: 180 }),
					res: text(400, 38, 'P(ill | +) = 9/108 ≈ 8%', { size: 22, tone: 'result' }),
					ringL: text(700, 235, 'all positives: 108', { size: 15, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In a class of 30, 12 students wear glasses, and 3 of those 12 are left-handed. What is P(left-handed | glasses), as a decimal?',
			answer: 0.25,
			explain: 'Given glasses, the whole is now the 12 glasses-wearers: $\\frac{3}{12} = 0.25$.'
		},
		{
			kind: 'choice',
			question:
				'Out of 1000 people tested, there are 20 true positives and 80 false positives. You test positive. What is P(ill | positive)?',
			choices: [{ text: '20%', correct: true }, { text: '2%' }, { text: '80%' }],
			explain: 'Only the positives count now: 20 of the $20 + 80 = 100$ positives are ill, so 20%.'
		}
	]
};

export default lesson;
