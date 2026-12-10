import type { Entity } from '@dfs/engine';
import { block, group, panel, placeChart, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/01-place-value.md
 * The 243 cubes keep the ids u0…u242 through steps 1–4, so they slide from
 * the heap into rods, then flats, then above the chart (bundling is shown by
 * the cubes lining up into rod and flat shapes).
 */

type Entities = Record<string, Entity>;

const N = 243;

/** Deterministic pseudo-random numbers for the heap. */
function rng(seed: number) {
	let s = seed;
	return () => {
		s = (s * 1103515245 + 12345) % 2147483648;
		return s / 2147483648;
	};
}

/** An untidy mound of 243 unit cubes on the left. */
function heap(): Entities {
	const r = rng(7);
	const out: Entities = {};
	for (let i = 0; i < N; i++) {
		const u = r();
		const v = r();
		const h = 240 * (1 - Math.abs(2 * u - 1) ** 1.6) + 30;
		out[`u${i}`] = block(40 + 370 * u, 400 - v * h, 'unit', { s: 10 });
	}
	return out;
}

/**
 * Cubes u0…u242 arranged as `flats` flats, then rods, then 3 loose ones.
 * u0–u2 stay loose; the rest fill flats first, then rods.
 */
function bundled(o: {
	flats: number;
	s: number;
	flatX: (f: number) => number;
	rodX: (k: number) => number;
	looseX: (i: number) => number;
	top: number;
}): Entities {
	const out: Entities = {};
	const { s, top } = o;
	for (let i = 0; i < 3; i++) out[`u${i}`] = block(o.looseX(i), top + 9 * s, 'unit', { s });
	for (let i = 3; i < N; i++) {
		const j = i - 3;
		if (j < o.flats * 100) {
			const f = Math.floor(j / 100);
			const c = j % 10;
			const r = Math.floor((j % 100) / 10);
			out[`u${i}`] = block(o.flatX(f) + c * s, top + r * s, 'unit', { s });
		} else {
			const k = Math.floor((j - o.flats * 100) / 10);
			const r = (j - o.flats * 100) % 10;
			out[`u${i}`] = block(o.rodX(k), top + r * s, 'unit', { s });
		}
	}
	return out;
}

const digitCards = (): Entities =>
	Object.fromEntries(
		Array.from({ length: 10 }, (_, d) => [
			`d${d}`,
			text(510 + (d % 5) * 55, d < 5 ? 210 : 270, String(d), { size: 34, tone: 'ink' })
		])
	);

const howMany = (): Entities => ({
	q: text(620, 120, 'How many? ?', { size: 30, tone: 'unknown' })
});

/** Cube, flat, rod and unit in a row (bottoms at `base`) with × 10 arrows between them. */
function blockRow(xs: [number, number, number, number], base: number, s = 6): Entities {
	const [cx, fx, rx, ux] = xs;
	const cubeW = 10 * s + 4 * s;
	const arrow = (from: number, to: number, id: string): Entities => ({
		[id]: segment(from, base - 30, to, base - 30, { arrow: 'end', tone: 'accent', label: '× 10' })
	});
	return {
		cube: block(cx - cubeW / 2, base - 14 * s, 'cube', { s, tone: 'teal' }),
		flat: block(fx - 5 * s, base - 10 * s, 'flat', { s }),
		rod: block(rx - s / 2, base - 10 * s, 'rod', { s }),
		unit: block(ux - s / 2, base - s, 'unit', { s }),
		...arrow(ux - 12, rx + 12, 'x1'),
		...arrow(rx - 12, fx + 5 * s + 10, 'x2'),
		...arrow(fx - 5 * s - 10, cx + cubeW / 2 + 6, 'x3')
	};
}

/** Two-line header labels drawn over a place chart's (blank) heading cells. */
function heads(names: string[], x: number, topY: number, colW: number): Entities {
	const out: Entities = {};
	names.forEach((n, i) => {
		const cx = x + i * colW + colW / 2;
		const words = n.split(' ');
		if (words.length === 1) out[`h${i}`] = text(cx, topY + 17, n, { size: 14, bold: false });
		else {
			out[`h${i}`] = text(cx, topY + 9, words[0]!, { size: 14, bold: false });
			out[`h${i}b`] = text(cx, topY + 25, words.slice(1).join(' '), { size: 14, bold: false });
		}
	});
	return out;
}

const SYSTEMS = {
	intl: {
		names: [
			'Ten millions',
			'Millions',
			'Hundred thousands',
			'Ten thousands',
			'Thousands',
			'Hundreds',
			'Tens',
			'Ones'
		],
		groups: [
			{ from: 0, to: 1, label: 'Millions' },
			{ from: 2, to: 4, label: 'Thousands' },
			{ from: 5, to: 7, label: 'Ones' }
		],
		number: '12,345,678',
		read: 'twelve million, three hundred forty-five thousand, six hundred seventy-eight'
	},
	indian: {
		names: [
			'Crores',
			'Ten lakhs',
			'Lakhs',
			'Ten thousands',
			'Thousands',
			'Hundreds',
			'Tens',
			'Ones'
		],
		groups: [
			{ from: 0, to: 0, label: 'Crores' },
			{ from: 1, to: 2, label: 'Lakhs' },
			{ from: 3, to: 4, label: 'Thousands' },
			{ from: 5, to: 7, label: 'Ones' }
		],
		number: '1,23,45,678',
		read: 'one crore, twenty-three lakh, forty-five thousand, six hundred seventy-eight'
	}
} as const;

const lesson: LessonInput = {
	id: 'place-value',
	title: 'Base-10 and place value (incl. lakh/crore)',
	summary:
		'How only ten digits can write any number, from 7 to one crore, and why a digit’s position changes what it is worth.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['what-is-a-number', 'addition-as-combining'],
	metrics: [
		{ key: 'hundreds', label: 'Hundreds' },
		{ key: 'tens', label: 'Tens' },
		{ key: 'ones', label: 'Ones' }
	],
	goals: [
		{
			text: 'Bundle ten ones into a ten, ten tens into a hundred, ten hundreds into a thousand',
			step: 3
		},
		{ text: 'Read a number from a place-value chart', step: 4 },
		{ text: 'A digit’s value depends on its place; zero holds an empty place', step: 6 },
		{ text: 'Read and write big numbers in both the international and Indian systems', step: 8 }
	],
	steps: [
		{
			short: 'Too many to count',
			chapter: 'problem',
			title: 'How can ten digits write every number?',
			body: [
				'Here is a heap of small cubes. Counting them one by one would take ages, and you’d likely lose track.',
				'And here’s a puzzle: we only have ten digits, 0 to 9. How can ten symbols write a number this big, or a million times bigger? The answer is <b>bundling</b>.'
			],
			changes: ['+ heap of 243 unit cubes', '+ ten digit cards', '+ "How many? ?"'],
			metrics: { hundreds: '?', tens: '?', ones: '?' },
			scene: { entities: { ...heap(), ...digitCards(), ...howMany() } }
		},
		{
			short: 'Make tens',
			chapter: 'explore',
			title: 'Bundle ten ones into a ten',
			body: [
				'Whenever you have ten loose cubes, snap them into a rod. A rod is worth <b>ten</b> ones. We call it a <b>ten</b>.',
				'After bundling, there are 24 rods and 3 loose cubes. Only 3 are left loose, because any 10 loose ones would make another rod.'
			],
			changes: ['~ units fuse into 24 rods', '~ 3 loose units remain'],
			metrics: { hundreds: '?', tens: 24, ones: 3 },
			scene: {
				entities: {
					...bundled({
						flats: 0,
						s: 10,
						top: 170,
						flatX: () => 0,
						rodX: (k) => 40 + k * 15,
						looseX: (i) => 415 + i * 16
					}),
					...digitCards(),
					...howMany()
				}
			}
		},
		{
			short: 'Make hundreds',
			chapter: 'explore',
			title: 'Bundle ten tens into a hundred',
			body: [
				'Do it again. Ten rods side by side make a flat square. A flat holds 10 tens, which is 100 ones. We call it a <b>hundred</b>.',
				'Now the heap is <b>2 hundreds, 4 tens and 3 ones</b>. Each pile has fewer than ten, so no more bundling is possible.'
			],
			changes: ['~ 20 rods become 2 flats', '+ labels under each pile'],
			metrics: { hundreds: 2, tens: 4, ones: 3 },
			scene: {
				entities: {
					...bundled({
						flats: 2,
						s: 10,
						top: 170,
						flatX: (f) => 40 + f * 115,
						rodX: (k) => 300 + k * 16,
						looseX: (i) => 390 + i * 16
					}),
					l0: text(147, 300, '2 hundreds', { size: 18, tone: 'accent' }),
					l1: text(329, 300, '4 tens', { size: 18, tone: 'accent' }),
					l2: text(414, 300, '3 ones', { size: 18, tone: 'accent' }),
					...digitCards(),
					...howMany()
				}
			}
		},
		{
			short: 'The chart',
			chapter: 'technique',
			title: 'Write each pile’s count in its own column',
			body: [
				'Give each pile its own column. Write how many are in each: 2, 4, 3. Read together, that is <b>243</b>.',
				'Because no pile ever has more than 9, one digit per column is always enough. This is why ten digits can write any number. Each digit’s <b>place</b> tells you what it counts: hundreds, tens or ones. This is called <b>place value</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'In India and the UK people often say “two hundred <b>and</b> forty-three”; in the US, “two hundred forty-three”. Both mean the same number.'
			},
			changes: [
				'+ placeChart H | T | O',
				'~ blocks move above their columns',
				'+ digits 2, 4, 3',
				'+ "243 = 200 + 40 + 3"'
			],
			metrics: { hundreds: 2, tens: 4, ones: 3 },
			scene: {
				entities: {
					...bundled({
						flats: 2,
						s: 6,
						top: 160,
						flatX: (f) => 185 + f * 70,
						rodX: (k) => 376 + k * 14,
						looseX: (i) => 532 + i * 14
					}),
					chart: placeChart(175, 235, ['Hundreds', 'Tens', 'Ones'], ['2', '4', '3'], {
						colW: 150,
						h: 110
					}),
					num: text(400, 60, '243', { size: 40, tone: 'result' }),
					words: text(400, 110, 'two hundred and forty-three', {
						size: 20,
						tone: 'muted',
						bold: false
					}),
					work: panel(250, 365, 300, ['$243 = 200 + 40 + 3$'])
				}
			}
		},
		{
			short: 'Same digit, new value',
			chapter: 'predict',
			title: 'What is the 5 worth?',
			body: ['Both numbers contain a 5. In 352, what is the 5 worth? In 523?'],
			revealBody: [
				'In 352 the 5 is in the tens column, so it means 5 tens = <b>50</b>. In 523 it is in the hundreds column: 5 hundreds = <b>500</b>. The digit is the same; its <b>place</b> makes it ten times bigger.'
			],
			changes: [
				'− blocks',
				'+ two charts "352" and "523"',
				'~ (after you answer) 5 rods appear beside the first 5, 5 flats beside the second'
			],
			metrics: { hundreds: 5, tens: 2, ones: 3 },
			predict: {
				question: 'In 352 the 5 is worth… and in 523 it is worth…',
				choices: [
					{
						text: '5 and 5',
						hint: 'Which column is each 5 in? A digit counts the things in its column.'
					},
					{ text: '50 and 500', correct: true },
					{ text: '500 and 50', hint: 'Check again: in 352, the 5 is the middle digit.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const charts: Entities = {
					c1: placeChart(60, 40, ['Hundreds', 'Tens', 'Ones'], ['3', '5', '2'], {
						colW: 110,
						h: 110,
						highlight: [1],
						tone: 'unknown'
					}),
					c2: placeChart(60, 230, ['Hundreds', 'Tens', 'Ones'], ['5', '2', '3'], {
						colW: 110,
						h: 110,
						highlight: [0],
						tone: 'unknown'
					})
				};
				if (!revealed)
					return {
						scene: {
							entities: {
								...charts,
								q1: text(590, 95, 'the 5 is worth ?', { size: 24, tone: 'unknown' }),
								q2: text(590, 285, 'the 5 is worth ?', { size: 24, tone: 'unknown' })
							}
						}
					};
				const out: Entities = { ...charts };
				for (let k = 0; k < 5; k++) {
					out[`rod${k}`] = block(430 + k * 16, 55, 'rod', { s: 8 });
					out[`flat${k}`] = block(420 + k * 68, 245, 'flat', { s: 6 });
				}
				return {
					scene: {
						entities: {
							...out,
							q1: text(640, 95, '5 tens = 50', { size: 24, tone: 'result' }),
							q2: text(586, 340, '5 hundreds = 500', { size: 24, tone: 'result' })
						}
					}
				};
			}
		},
		{
			short: 'Zero holds the place',
			chapter: 'insight',
			title: 'Why we need zero',
			body: [
				'Three hundreds, no tens, five ones. If you leave the tens column blank, then take the chart away, you’d read <b>35</b>, which is a much smaller number.',
				'So we write <b>0</b> in the empty column: <b>305</b>. Zero here means “nothing in this place”, and it keeps the other digits in their correct places.'
			],
			callout: {
				kind: 'warn',
				text: '“Three hundred and five” is not 3005. With four digits, the 3 is pushed one place further left, into a bigger place than hundreds (you meet it next step). Write one digit per place: 3 hundreds, 0 tens, 5 ones is 305.'
			},
			changes: [
				'− two charts',
				'+ chart for 3 hundreds and 5 ones',
				'~ blank collapses to "35", then fixed with 0 → "305"',
				'+ "3005" card crossed out'
			],
			metrics: { hundreds: 3, tens: 0, ones: 5 },
			scene: {
				entities: {
					...Object.fromEntries(
						Array.from({ length: 3 }, (_, k) => [
							`flat${k}`,
							block(47 + k * 35, 60, 'flat', { s: 3 })
						])
					),
					...Object.fromEntries(
						Array.from({ length: 5 }, (_, k) => [
							`one${k}`,
							block(287 + k * 12, 82, 'unit', { s: 8 })
						])
					),
					c1: placeChart(40, 105, ['Hundreds', 'Tens', 'Ones'], ['3', '0', '5'], {
						colW: 110,
						h: 110,
						highlight: [1]
					}),
					blank: text(90, 270, '3 _ 5', { size: 30 }),
					toBlank: segment(135, 270, 180, 270, { arrow: 'end', tone: 'error' }),
					wrong: text(220, 270, '35', { size: 30, tone: 'error' }),
					fixed: text(205, 340, '305', { size: 40, tone: 'result' }),
					card: group(595, 230, 340, 330, { style: 'box', tone: 'muted' }),
					bad: text(595, 110, '3005', { size: 36, tone: 'error' }),
					strike: segment(545, 110, 645, 110, { tone: 'error', width: 4 }),
					c2: placeChart(
						445,
						160,
						['Thousands', 'Hundreds', 'Tens', 'Ones'],
						['3', '0', '0', '5'],
						{
							colW: 75,
							h: 100
						}
					),
					badWords: text(595, 300, '3 thousands, 0 hundreds, 0 tens, 5 ones', {
						size: 15,
						bold: false
					})
				}
			}
		},
		{
			short: 'Ten times bigger',
			chapter: 'derive',
			title: 'Every place is worth ten of the place to its right',
			body: [
				'Ten hundreds stack into a cube: a <b>thousand</b>. Look at the pattern. 10 ones make a ten, 10 tens make a hundred, 10 hundreds make a thousand.',
				'Each time you move <b>one place to the left</b>, a digit is worth <b>ten times</b> as much. It never stops: ten thousands, hundred thousands, and so on. Because everything is built from tens, we call this the <b>base-10</b> system.'
			],
			changes: [
				'~ 10 flats become a cube',
				'+ Thousands column',
				'+ × 10 arrows between columns',
				'+ faded columns further left'
			],
			metrics: { hundreds: 1, tens: 1, ones: 1 },
			scene: {
				entities: {
					...blockRow([337.5, 462.5, 587.5, 712.5], 200),
					chart: placeChart(
						25,
						240,
						['Hundred thousands', 'Ten thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'],
						[null, null, null, null, null, null],
						{ colW: 125, h: 110, fade: [0, 1] }
					)
				}
			}
		},
		{
			short: 'Big numbers, two ways',
			chapter: 'technique',
			title: 'Commas, lakhs and millions',
			body: [
				'Long numbers are hard to read, so we split the digits into groups with commas. The <b>international system</b> groups them in threes from the right: thousands, then millions. The <b>Indian system</b> takes three digits first, then groups of two: thousands, then <b>lakhs</b>, then <b>crores</b>.',
				'It is the <b>same number</b> either way. Only the commas and the names change. One lakh is a hundred thousand. One crore is ten million.'
			],
			changes: [
				'− thousand cube',
				'+ 8-column chart with 12345678',
				'+ toggle for grouping',
				'+ conversion table'
			],
			metrics: { hundreds: 6, tens: 7, ones: 8 },
			interact: {
				kind: 'toggle',
				key: 'system',
				label: 'System',
				value: 'intl',
				options: [
					{ value: 'intl', label: 'International' },
					{ value: 'indian', label: 'Indian' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const sys = String(v.system) === 'indian' ? SYSTEMS.indian : SYSTEMS.intl;
				return {
					scene: {
						entities: {
							chart: placeChart(40, 30, Array<string>(8).fill(''), '12345678'.split(''), {
								colW: 90,
								h: 100,
								groups: sys.groups.map((g) => ({ ...g }))
							}),
							...heads([...sys.names], 40, 56, 90),
							num: text(400, 190, sys.number, { size: 34, tone: 'result' }),
							read: text(400, 232, sys.read, { size: 16, tone: 'muted', bold: false }),
							conv: table(
								140,
								272,
								[
									['1 thousand = 1,000'],
									['1 lakh = 1,00,000 = 100,000'],
									['10 lakh = 10,00,000 = 1,000,000 = 1 million'],
									['1 crore = 1,00,00,000 = 10,000,000 = 10 million']
								],
								{ colW: 520, rowH: 36, header: false, size: 16 }
							)
						}
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Ten of one size bundle into one of the next: 10 ones = 1 ten, 10 tens = 1 hundred, 10 hundreds = 1 thousand.</li><li>A digit’s <b>place</b> sets its value: in 352 the 5 is worth 50.</li><li>Each place is worth <b>ten times</b> the place to its right.</li><li><b>Zero</b> holds an empty place: 305 is not 35.</li><li>International: 12,345,678 (millions). Indian: 1,23,45,678 (lakhs, crores). 1 lakh = 100,000; 1 crore = 10 million.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: add and subtract big numbers by trading blocks: carrying and borrowing.'
			},
			changes: ['− chart and toggle', '+ recap panel'],
			metrics: { hundreds: 2, tens: 4, ones: 3 },
			scene: {
				entities: {
					...blockRow([190, 360, 503, 623], 180),
					rules: panel(
						200,
						205,
						400,
						[
							'10 ones = 1 ten; 10 tens = 1 hundred',
							'10 hundreds = 1 thousand',
							'in 352 the 5 is worth 50',
							'305 is not 35',
							'1 lakh = 100,000; 1 crore = 10 million'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the value of the digit 7 in 4,705?',
			answer: 700,
			explain: 'The 7 is in the hundreds place, so it is worth 7 hundreds = 700.'
		},
		{
			kind: 'choice',
			question: 'How do you read 25,00,000 in the Indian system?',
			choices: [
				{ text: 'twenty-five thousand' },
				{ text: 'two lakh fifty thousand' },
				{ text: 'twenty-five lakh', correct: true }
			],
			explain: 'In the Indian system the commas mark lakhs: 25,00,000 is 25 lakh (2.5 million).'
		}
	]
};

export default lesson;
