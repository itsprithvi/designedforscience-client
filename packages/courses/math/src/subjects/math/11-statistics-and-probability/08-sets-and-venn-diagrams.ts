import type { Entity, Tone } from '@dfs/engine';
import {
	chart,
	counter,
	group,
	panel,
	segment,
	text,
	venn,
	type VennEntity
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-statistics-and-probability/08-sets-and-venn-diagrams.md
 * The 30 students keep the ids st0…st29 so they slide from the class block
 * into the Venn regions. Counters cannot wear two badges, so the badge
 * count is a small tally panel instead; the step-7 "spotlight" pick is not
 * drawn. Before the step-4 reveal the 25 players stand in one neutral block
 * across both circles, so the overlap count is not given away.
 */

type Entities = Record<string, Entity>;

const RECT_A = { w: 520, h: 350, label: 'ξ: class (30)' };
/** Steps 3–4: the Venn diagram on the right, the class block on the left. */
const VA = { x: 500, y: 225, r: 105, sep: 130 };
/** Steps 5–9: the Venn diagram on the left, working on the right. */
const VB = { x: 230, y: 235, r: 95, sep: 120 };
const RECT_B = { w: 420, h: 340, label: 'ξ: class (30)' };

const LABELS: [string, string] = ['C: cricket', 'F: football'];

/** The class as a 5 × 6 block of student icons. */
function classBlock(o: { opacity?: number; tones?: Tone[] } = {}): Entities {
	const out: Entities = {};
	for (let i = 0; i < 30; i++)
		out[`st${i}`] = counter(60 + (i % 5) * 36, 100 + Math.floor(i / 5) * 36, {
			style: 'person',
			r: 13,
			tone: o.tones?.[i] ?? 'blue',
			opacity: o.opacity
		});
	return out;
}

/** Students standing in the Venn regions (diagram VA). */
function inRegions(): Entities {
	const out: Entities = {};
	const put = (from: number, n: number, cols: number[], y0: number, tone: Tone) => {
		for (let k = 0; k < n; k++)
			out[`st${from + k}`] = counter(
				cols[k % cols.length]!,
				y0 + Math.floor(k / cols.length) * 24,
				{
					style: 'person',
					r: 10,
					tone
				}
			);
	};
	put(0, 10, [382, 406], 177, 'error');
	put(10, 8, [488, 512], 189, 'accent');
	put(18, 7, [594, 618], 189, 'blue');
	put(25, 5, [452, 476, 500, 524, 548], 352, 'muted');
	return out;
}

/** Before the reveal: 25 players in one block across both circles, 5 below. */
function unsorted(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 25; i++)
		out[`st${i}`] = counter(448 + (i % 5) * 26, 173 + Math.floor(i / 5) * 26, {
			style: 'person',
			r: 10,
			tone: 'teal'
		});
	for (let k = 0; k < 5; k++)
		out[`st${25 + k}`] = counter(452 + k * 24, 352, { style: 'person', r: 10, tone: 'muted' });
	return out;
}

const tally = () =>
	panel(
		20,
		120,
		220,
		['Red badges: 18', 'Blue badges: 15', '$18 + 15 = 33$ badges', 'Students inside circles: 25'],
		{ size: 14, lineH: 30, title: 'Badges' }
	);

/** The filled diagram on the left (VB). */
const filled = (o: Partial<VennEntity> = {}) =>
	venn(VB.x, VB.y, LABELS, {
		r: VB.r,
		sep: VB.sep,
		rect: RECT_B,
		left: ['10'],
		both: ['8'],
		right: ['7'],
		outside: ['5'],
		outsideAt: [VB.x, 375],
		...o
	});

const REGIONS: Record<
	string,
	{ shade: VennEntity['shade']; sym: string; read: string; count: string }
> = {
	and: { shade: ['both'], sym: 'C ∩ F = 8', read: '"C and F": in both', count: '8' },
	or: {
		shade: ['left', 'both', 'right'],
		sym: 'C ∪ F = 25',
		read: '"C or F": in at least one',
		count: '25'
	},
	not: {
		shade: ['right', 'outside'],
		sym: 'C′ = 12',
		read: '"not C": outside C',
		count: '12'
	}
};

const lesson: LessonInput = {
	id: 'sets-and-venn-diagrams',
	title: 'Sets and Venn diagrams',
	summary:
		'Two overlapping circles solve puzzles about "and", "or" and "neither", and fix a classic probability mistake.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['probability-basics'],
	metrics: [
		{ key: 'both', label: 'Both' },
		{ key: 'either', label: 'C or F' },
		{ key: 'pEither', label: 'P(C or F)' }
	],
	goals: [
		{ text: 'Know what a set and its elements are', step: 2 },
		{ text: 'Draw two overlapping sets inside a universal set', step: 3 },
		{ text: 'Use the overlap to find how many are in both', step: 5 },
		{ text: 'Name the regions: intersection, union, complement', step: 6 },
		{ text: 'Use the addition rule: P(A or B) = P(A) + P(B) − P(A and B)', step: 7 }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'How many play both?',
			body: [
				'A class has 30 students. 18 play cricket. 15 play football. 5 play neither sport.',
				'But $18 + 15 = 33$, which is more than 30. How can that be? And how many students play <b>both</b>?'
			],
			changes: ['+ 30 student icons', '+ facts list with "Both: ?"'],
			metrics: { both: '?', either: '?', pEither: '?' },
			scene: {
				entities: {
					...classBlock(),
					f0: text(330, 110, 'Class: 30', { size: 22, anchor: 'start' }),
					f1: text(330, 160, 'Cricket: 18', { size: 22, anchor: 'start', tone: 'error' }),
					f2: text(330, 210, 'Football: 15', { size: 22, anchor: 'start', tone: 'blue' }),
					f3: text(330, 260, 'Neither: 5', { size: 22, anchor: 'start', tone: 'muted' }),
					f4: text(330, 310, 'Both: ?', { size: 22, anchor: 'start', tone: 'unknown' })
				}
			}
		},
		{
			short: 'Sets',
			chapter: 'explore',
			title: 'A set is a collection',
			body: [
				'A <b>set</b> is a collection of things, called its <b>elements</b>. You write a set with curly brackets: $A = \\{2, 4, 6\\}$ is the set of even numbers on a die.',
				'The symbol $∈$ means "is an element of". So $4 ∈ A$ says "4 is in set A".'
			],
			callout: {
				kind: 'concept',
				text: 'The set of everything you are talking about is the <b>universal set</b>, written $ξ$ (or $U$ in many books). Here, the universal set is the whole class.'
			},
			changes: ['+ example set A = {2, 4, 6}', '~ students faded'],
			metrics: { both: '?', either: '?', pEither: '?' },
			scene: {
				entities: {
					...classBlock({ opacity: 0.25 }),
					setA: group(540, 200, 260, 130, {
						style: 'ring',
						tone: 'blue',
						label: 'A = {2, 4, 6}',
						labelPos: 'top'
					}),
					a2: text(470, 200, '2', { size: 30 }),
					a4: text(540, 200, '4', { size: 30, tone: 'result' }),
					a6: text(610, 200, '6', { size: 30 }),
					inA: text(540, 320, '$4 ∈ A$', { size: 28, tone: 'result' }),
					inAr: text(540, 360, '(read "4 is in A")', { size: 16, tone: 'muted', bold: false })
				}
			}
		},
		{
			short: 'Two circles',
			chapter: 'technique',
			title: 'Draw the class as a Venn diagram',
			body: [
				'A <b>Venn diagram</b> draws each set as a circle inside a rectangle that stands for the universal set.',
				'The circles <b>overlap</b> because some students could be in both. Anyone outside both circles plays neither sport. Every student sits in exactly one region.'
			],
			changes: [
				'− example set',
				'+ Venn diagram with C and F overlapping inside the class rectangle'
			],
			metrics: { both: '?', either: '?', pEither: '?' },
			scene: {
				entities: {
					...classBlock({ opacity: 0.25 }),
					v: venn(VA.x, VA.y, LABELS, {
						r: VA.r,
						sep: VA.sep,
						rect: RECT_A,
						both: ['?'],
						shade: ['both'],
						outside: ['neither'],
						outsideAt: [VA.x, 362]
					})
				}
			}
		},
		{
			short: 'Count twice',
			chapter: 'predict',
			title: 'Where did the extra 3 come from?',
			body: [
				'5 students play neither, so $30 − 5 = 25$ students play at least one sport. Give each cricket player a red badge and each football player a blue badge.',
				'There are 33 badges but only 25 students wearing them. Some students must wear <b>two</b> badges.'
			],
			changes: ['~ students move into the regions', '+ badges and badge count'],
			metrics: { both: '?', either: 25, pEither: '?' },
			predict: {
				question: 'How many students play both sports?',
				choices: [
					{ text: '8', correct: true },
					{
						text: '3',
						hint: '33 − 30 uses the whole class, but 5 play neither. Only 25 wear badges.'
					},
					{
						text: '13',
						hint: 'Try 33 badges minus 25 students: each extra badge is one student with two.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...(revealed ? inRegions() : unsorted()),
						v: venn(VA.x, VA.y, LABELS, {
							r: VA.r,
							sep: VA.sep,
							rect: RECT_A,
							outside: ['neither'],
							outsideAt: [VA.x, 384]
						}),
						tally: tally()
					}
				},
				metrics: { both: revealed ? 8 : '?', either: 25, pEither: '?' }
			})
		},
		{
			short: 'Fill the regions',
			chapter: 'derive',
			title: 'Fill every region',
			body: [
				'The 33 badges are on 25 students, so $33 − 25 = 8$ students have two badges: they play <b>both</b>.',
				'Fill the middle first. Then cricket only is $18 − 8 = 10$ and football only is $15 − 8 = 7$. Check that every student is counted once: $10 + 8 + 7 + 5 = 30$.'
			],
			callout: {
				kind: 'tip',
				text: 'In Venn problems, always fill the overlap first, then work outwards.'
			},
			changes: ['+ region counts 10, 8, 7, 5', '+ panel'],
			metrics: { both: 8, either: 25, pEither: '?' },
			scene: {
				entities: {
					v: filled({ glow: 'both' }),
					work: panel(
						460,
						110,
						320,
						[
							'Both: $33 − 25 = 8$',
							'Cricket only: $18 − 8 = 10$',
							'Football only: $15 − 8 = 7$',
							'Check: $10 + 8 + 7 + 5 = 30$ ✓'
						],
						{ size: 16, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Name the regions',
			chapter: 'explore',
			title: '"And", "or" and "not"',
			body: [
				'The overlap is the <b>intersection</b>, $C ∩ F$, read "C and F": students in <b>both</b> sets. That is 8.',
				'Everything inside either circle is the <b>union</b>, $C ∪ F$, read "C or F": students in at least one set, including those in both. That is 25. Everything outside C is the <b>complement</b>, $C′$, read "not C": $30 − 18 = 12$.'
			],
			callout: {
				kind: 'warn',
				text: 'In maths, "or" includes "both". "C or F" counts the 8 who play both sports too.'
			},
			changes: ['+ toggle highlighting intersection, union and complement'],
			metrics: { both: 8, either: 25, pEither: '?' },
			interact: {
				kind: 'toggle',
				key: 'region',
				label: 'Region',
				value: 'and',
				options: [
					{ value: 'and', label: 'C ∩ F' },
					{ value: 'or', label: 'C ∪ F' },
					{ value: 'not', label: 'C′' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const r = REGIONS[String(v.region)] ?? REGIONS.and!;
				return {
					scene: {
						entities: {
							v: filled({ shade: r.shade, dim: true }),
							sym: text(615, 190, r.sym, { size: 32, tone: 'result' }),
							read: text(615, 245, r.read, { size: 17, bold: false })
						}
					}
				};
			}
		},
		{
			short: 'The addition rule',
			chapter: 'derive',
			title: 'Probability of cricket OR football',
			body: [
				'Pick a student at random. What is the chance they play cricket or football?',
				'Adding $\\frac{18}{30} + \\frac{15}{30}$ gives $\\frac{33}{30}$, more than 1, which is impossible. The overlap was counted twice, once in each circle. Take it away once: $\\frac{18}{30} + \\frac{15}{30} − \\frac{8}{30} = \\frac{25}{30} = \\frac{5}{6}$.'
			],
			callout: {
				kind: 'concept',
				text: '<b>Addition rule:</b> P(A ∪ B) = P(A) + P(B) − P(A ∩ B). If A and B cannot both happen, the overlap is empty, and P(A ∪ B) = P(A) + P(B). Such events are called <b>mutually exclusive</b>.'
			},
			changes: [
				'+ random pick',
				'+ panel deriving the addition rule',
				'~ overlap shown counted twice, then once'
			],
			metrics: { both: 8, either: 25, pEither: '$\\frac{5}{6}$' },
			scene: {
				entities: {
					v: filled({ shade: ['left', 'both', 'right'], both: ['8 ×2'] }),
					twice: text(VB.x, 352, 'overlap counted twice: take 8 away once', {
						size: 14,
						tone: 'accent'
					}),
					work: panel(
						455,
						60,
						325,
						[
							'P(C) $= \\frac{18}{30}$',
							'P(F) $= \\frac{15}{30}$',
							'P(C ∩ F) $= \\frac{8}{30}$',
							'Adding P(C) + P(F)',
							'counts the overlap twice',
							'P(C ∪ F) $= \\frac{18}{30} + \\frac{15}{30} − \\frac{8}{30}$',
							'$= \\frac{25}{30} = \\frac{5}{6}$'
						],
						{ size: 15, lineH: 28, highlight: 6 }
					)
				}
			}
		},
		{
			short: 'And is not add',
			chapter: 'insight',
			title: 'What about cricket AND football?',
			body: [
				'Some people think "and" means "add". But "cricket <b>and</b> football" means the students in <b>both</b> circles: only the overlap, 8 students. So P(C ∩ F) $= \\frac{8}{30} = \\frac{4}{15}$.',
				'"Both" is a stricter condition than either one alone, so its probability can be <b>no bigger</b> than either of them. Here it is much smaller.'
			],
			callout: {
				kind: 'warn',
				text: 'Never add to find P(A and B). "And" is the overlap; it can be at most as big as the smaller set.'
			},
			changes: ['+ overlap highlighted with right and wrong calculations'],
			metrics: { both: 8, either: 25, pEither: '$\\frac{5}{6}$' },
			scene: {
				entities: {
					v: filled({ shade: ['both'], dim: true }),
					wrong: text(615, 90, 'P(C and F) $= \\frac{18}{30} + \\frac{15}{30}$ ✗', {
						size: 18,
						tone: 'error'
					}),
					strike: segment(475, 90, 755, 90, { tone: 'error', width: 3 }),
					right: text(615, 160, 'P(C ∩ F) $= \\frac{8}{30} = \\frac{4}{15}$ ✓', {
						size: 18,
						tone: 'result'
					}),
					cmp: chart(500, 240, 250, 140, ['P(C)', 'P(F)', 'P(C ∩ F)'], [[0.6, 0.5, 0.27]], {
						max: 0.7,
						values: true,
						catTones: ['error', 'blue', 'accent'],
						highlight: [2]
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>set</b> is a collection of elements; $ξ$ is the universal set.</li><li>$A ∩ B$ (and) is the overlap; $A ∪ B$ (or) is everything in either; $A′$ (not) is everything outside A.</li><li>Fill a Venn diagram from the overlap outwards, then check the total.</li><li>P(A ∪ B) = P(A) + P(B) − P(A ∩ B).</li><li>"And" is the overlap. It is never found by adding.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens when one thing happens <b>after</b> another, like two coin flips? Probability trees.'
			},
			changes: ['− panel and calculations'],
			metrics: { both: 8, either: 25, pEither: '$\\frac{5}{6}$' },
			scene: {
				entities: {
					v: filled(),
					names: panel(
						475,
						90,
						290,
						['∩ (and): $C ∩ F = 8$', '∪ (or): $C ∪ F = 25$', '′ (not): $C′ = 12$'],
						{
							size: 17
						}
					),
					res: text(620, 300, 'Both = 8 · P(C ∪ F) = 5/6', { size: 19, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In a class of 30, 18 drink tea, 15 drink coffee and 7 drink both. How many drink neither?',
			answer: 4,
			explain:
				'Tea or coffee: $18 + 15 - 7 = 26$ (the 7 were counted twice). Neither: $30 - 26 = 4$.'
		},
		{
			kind: 'choice',
			question: 'P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. What is P(A ∪ B)?',
			choices: [{ text: '0.9' }, { text: '0.7', correct: true }, { text: '0.2' }],
			explain: 'P(A ∪ B) = 0.5 + 0.4 − 0.2 = 0.7. Just adding (0.9) counts the overlap twice.'
		}
	]
};

export default lesson;
