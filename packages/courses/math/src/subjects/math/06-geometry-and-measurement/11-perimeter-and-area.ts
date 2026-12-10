import type { Entity } from '@dfs/engine';
import {
	angle,
	circle,
	grid,
	group,
	panel,
	point,
	polygon,
	rect,
	ruler,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/11-perimeter-and-area.md
 * One grid unit is 40 px. The three gardens keep the ids gd0…gd2 between
 * steps 1 and 5. Cut-and-move pieces are the original shape plus placement
 * props: the parallelogram's end triangle slides (tx), and the turned copies
 * of the triangle and trapezium are the same points with turn: 180 about the
 * midpoint of the side they fit against. A faint copy (alpha) shows where
 * each moved piece came from.
 */

type Entities = Record<string, Entity>;

const U = 40;

/* ---------- Steps 1 and 5: three gardens with 12 m of fence ---------- */

const GARDENS = [
	{ x: 80, y: 180, l: 5, w: 1, cx: 180 },
	{ x: 320, y: 180, l: 4, w: 2, cx: 400 },
	{ x: 560, y: 180, l: 3, w: 3, cx: 620 }
];

function gardens(filled: boolean): Entities {
	const out: Entities = { paper: grid(40, 100, 6, 18, { cell: U, alpha: 0.5 }) };
	GARDENS.forEach((g, i) => {
		if (filled)
			out[`fill${i}`] = grid(g.x, g.y, g.w, g.l, { cell: U, shaded: g.l * g.w, tone: 'result' });
		out[`gd${i}`] = rect(g.x, g.y, g.l * U, g.w * U, {
			fill: 0,
			tone: 'accent',
			width: 4,
			sideLabels: [`${g.l} m`, `${g.w} m`, '', '']
		});
		out[`gl${i}`] = text(
			g.cx,
			370,
			filled ? `fence: 12 m · space: ${g.l * g.w} m²` : 'fence: 12 m · space: ?',
			{ size: 16, tone: filled && i === 2 ? 'result' : 'ink' }
		);
	});
	return out;
}

/* ---------- Steps 2–3: the 4 by 3 rectangle ---------- */

const R0 = { x: 240, y: 140 };

/* ---------- Step 4: drag the corner ---------- */

const DRAG: Frame = { x: 80, y: 80, w: 8 * U, h: 6 * U, xmin: 0, xmax: 8, ymin: 6, ymax: 0 };

function rows(l: number, w: number): Entities {
	const out: Entities = {
		paper: grid(DRAG.x, DRAG.y, 6, 8, { cell: U, alpha: 0.4 }),
		cells: grid(DRAG.x, DRAG.y, w, l, {
			cell: U,
			shaded: l * w,
			tone: 'given',
			topLabel: `${l}`,
			leftLabel: `${w}`
		})
	};
	for (let r = 0; r < w; r++)
		out[`row${r}`] = group(DRAG.x + (l * U) / 2, DRAG.y + r * U + U / 2, l * U - 6, U - 8, {
			style: 'box',
			tone: 'accent'
		});
	out.corner = point(DRAG, l, w, { r: 9, tone: 'accent' });
	return out;
}

/* ---------- Steps 6–8: cut and rearrange ---------- */

/** Height marker: dashed vertical from (x, top) to (x, bottom), with a right angle. */
function height(x: number, top: number, bottom: number, label: string, right = true): Entities {
	return {
		h: segment(x, top, x, bottom, { dashed: true, width: 2.5, tone: 'accent' }),
		hr: angle(x, bottom, right ? 0 : 90, right ? 90 : 180, { r: 24, tone: 'accent' }),
		hl: text(x + (right ? 10 : -10), (top + bottom) / 2, label, {
			size: 16,
			tone: 'accent',
			anchor: right ? 'start' : 'end'
		})
	};
}

/* ---------- Step 10: recap cards ---------- */

function card(id: string, x: number, shape: number[], formula: string): Entities {
	return {
		[`${id}c`]: group(x, 130, 170, 160, { style: 'box', tone: 'muted' }),
		[`${id}s`]: polygon(shape, { tone: 'blue', fill: 0.3 }),
		[`${id}f`]: text(x, 190, formula, { size: 17 })
	};
}

const lesson: LessonInput = {
	id: 'perimeter-and-area',
	title: 'Perimeter and area: cut and rearrange',
	summary:
		'Same fence, different gardens. Measure around and inside shapes, then cut and slide them to find every area rule.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['units-of-measurement', 'visual-multiplication', 'points-lines-and-angles'],
	metrics: [
		{ key: 'P', label: 'Perimeter' },
		{ key: 'A', label: 'Area' }
	],
	goals: [
		{ text: 'Find perimeter by walking round the edge', step: 2 },
		{ text: 'Find area by counting squares, and explain area = length × width', step: 4 },
		{ text: 'Derive the areas of a parallelogram, a triangle and a trapezium', step: 8 },
		{ text: 'Use square units correctly, including 1 m² = 10 000 cm²', step: 9 }
	],
	steps: [
		{
			short: 'Twelve metres of fence',
			chapter: 'problem',
			title: 'Which garden holds the most?',
			body: [
				'You have exactly 12 m of fence. You want a rectangular vegetable patch, with sides in whole metres.',
				'Here are three ways to use all 12 m. Do they all give the same amount of ground to grow on?'
			],
			changes: ['+ fence coil', '+ three rectangle outlines'],
			metrics: { P: '12 m', A: '?' },
			scene: {
				entities: {
					coil0: circle(370, 52, 12, { tone: 'accent' }),
					coil1: circle(370, 52, 19, { tone: 'accent' }),
					coil2: circle(370, 52, 26, { tone: 'accent' }),
					coilL: text(410, 52, '12 m', { size: 20, tone: 'accent', anchor: 'start' }),
					...gardens(false)
				}
			}
		},
		{
			short: 'Around the edge',
			chapter: 'explore',
			title: 'Perimeter: walk round it',
			body: [
				'The <b>perimeter</b> of a shape is the total distance <b>around its edge</b>. Walk round it and add up every side.',
				'This rectangle is 4 long and 3 wide. Its perimeter is 4 + 3 + 4 + 3 = <b>14 units</b>. Perimeter is a length, so it uses length units, like m or cm.'
			],
			changes: ['− the three gardens', '+ 4 by 3 rectangle with a walker'],
			metrics: { P: 14, A: '?' },
			scene: {
				entities: {
					paper: grid(120, 60, 8, 9, { cell: U, alpha: 0.5 }),
					shape: rect(R0.x, R0.y, 4 * U, 3 * U, {
						tone: 'blue',
						fill: 0.12,
						sideLabels: ['4', '3', '4', '3']
					}),
					w0: segment(R0.x, R0.y, R0.x + 4 * U, R0.y, { arrow: 'end', width: 4, tone: 'accent' }),
					w1: segment(R0.x + 4 * U, R0.y, R0.x + 4 * U, R0.y + 3 * U, {
						arrow: 'end',
						width: 4,
						tone: 'accent'
					}),
					w2: segment(R0.x + 4 * U, R0.y + 3 * U, R0.x, R0.y + 3 * U, {
						arrow: 'end',
						width: 4,
						tone: 'accent'
					}),
					w3: segment(R0.x, R0.y + 3 * U, R0.x, R0.y, { arrow: 'end', width: 4, tone: 'accent' }),
					walker: circle(R0.x, R0.y, 10, { tone: 'accent', filled: true }),
					work: panel(520, 170, 255, ['$P = 4 + 3 + 4 + 3$', '$= 14$ units'], {
						title: 'Perimeter',
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Inside the edge',
			chapter: 'explore',
			title: 'Area: count the squares',
			body: [
				'The <b>area</b> of a shape is how much <b>flat space is inside</b> it. To measure it, count how many unit squares cover it, with no gaps and no overlaps.',
				'This rectangle holds <b>12 squares</b>. If each square is 1 cm by 1 cm, that is a <b>square centimetre</b>, written 1 cm². So the area is 12 cm².'
			],
			callout: {
				kind: 'warn',
				text: 'Perimeter is in cm (a length). Area is in cm² (a count of squares). “12 cm” and “12 cm²” mean different things.'
			},
			changes: ['~ rectangle filled with 12 unit squares'],
			metrics: { P: '14 cm', A: '12 cm²' },
			scene: {
				entities: {
					paper: grid(120, 60, 8, 9, { cell: U, alpha: 0.5 }),
					cells: grid(R0.x, R0.y, 3, 4, { cell: U, shaded: 11, tone: 'given' }),
					shape: rect(R0.x, R0.y, 4 * U, 3 * U, { tone: 'blue', fill: 0 }),
					...Object.fromEntries(
						Array.from({ length: 12 }, (_, i) => [
							`n${i}`,
							text(
								R0.x + (i % 4) * U + U / 2,
								R0.y + Math.floor(i / 4) * U + U / 2,
								String(i + 1),
								{
									size: 16
								}
							)
						])
					),
					lift: rect(R0.x + 3 * U, R0.y + 2 * U, U, U, {
						tone: 'accent',
						fill: 0.6,
						tx: 260,
						ty: -40
					}),
					liftL: text(640, 250, '1 cm by 1 cm = 1 cm²', { size: 18, tone: 'accent' }),
					work: panel(520, 320, 255, ['area = 12 squares = 12 cm²'], { size: 16 })
				}
			}
		},
		{
			short: 'Rows of squares',
			chapter: 'derive',
			title: 'Why area = length × width',
			body: [
				'You don’t need to count one by one. The squares sit in <b>rows</b>: 3 rows, each with 4 squares. That is 3 groups of 4, which is $3 \\times 4 = 12$.',
				'So for any rectangle, <b>area = length × width</b>. A square has equal sides, so its area is side × side.'
			],
			changes: ['+ row outlines', '+ 3 by 3 square'],
			metrics: { P: '14 cm', A: '12 cm²' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'corner',
						label: 'bottom-right corner of the rectangle',
						frame: DRAG,
						x: { key: 'l', min: 1, max: 8, step: 1, value: 4 },
						y: { key: 'w', min: 1, max: 6, step: 1, value: 3 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const l = Number(v.l);
				const w = Number(v.w);
				const A = l * w;
				return {
					scene: {
						entities: {
							...rows(l, w),
							sq: grid(470, 80, 3, 3, {
								cell: U,
								shaded: 9,
								tone: 'blue',
								topLabel: '3',
								leftLabel: '3'
							}),
							sqL: text(530, 222, 'side × side = 9', { size: 16, tone: 'blue' }),
							work: panel(
								440,
								260,
								340,
								[
									`${w} rows of ${l} = $${w} \\times ${l} = ${A}$`,
									'Area of rectangle = length × width'
								],
								{ size: 16, highlight: 0 }
							),
							hint: text(610, 375, 'Drag the corner.', { size: 16, tone: 'muted', bold: false })
						}
					},
					metrics: { P: `${2 * (l + w)} cm`, A: `${A} cm²` }
				};
			}
		},
		{
			short: 'Same fence?',
			chapter: 'predict',
			title: 'Same perimeter, same area?',
			body: ['All three gardens use exactly 12 m of fence. Do they all hold the same area?'],
			callout: {
				kind: 'warn',
				text: 'Same perimeter does not mean same area. The squarer the rectangle, the more it holds.'
			},
			changes: ['− the 4 by 3 rectangle', '+ three gardens with perimeter 12 m'],
			metrics: { P: '12 m', A: '?' },
			predict: {
				question: 'Which garden has the most space?',
				choices: [
					{ text: 'all the same', hint: 'Count the squares inside each one.' },
					{ text: '5 × 1', hint: 'It is long, but how many squares fit inside?' },
					{ text: '3 × 3', correct: true }
				]
			},
			scene: { entities: gardens(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: gardens(true) }, metrics: { P: '12 m', A: '5, 8, 9 m²' } }
					: {}
		},
		{
			short: 'Slanted rectangle',
			chapter: 'derive',
			title: 'Area of a parallelogram',
			body: [
				'A <b>parallelogram</b> is a four-sided shape whose opposite sides are <b>parallel</b>: they point the same way and stay the same distance apart, like railway tracks. It looks like a rectangle pushed over. Its <b>height</b> is the distance straight up from the base to the top, at a right angle to the base.',
				'Cut the triangle off one end and slide it to the other. It fits exactly, and you have a <b>rectangle</b> with the same base and height. Nothing was added or lost, so area of a parallelogram = <b>base × height</b> = 6 × 4 = 24.'
			],
			callout: {
				kind: 'warn',
				text: 'Use the straight-up height, not the slanted side. The slanted side is longer than the height, and gives too big an answer.'
			},
			changes: ['− gardens', '+ parallelogram cut and rearranged into a rectangle'],
			metrics: { P: '—', A: 24 },
			scene: {
				entities: {
					paper: grid(120, 180, 6, 10, { cell: U, alpha: 0.5 }),
					ghost: polygon([160, 380, 240, 380, 240, 220], {
						tone: 'given',
						fill: 0.2,
						dashed: true,
						alpha: 0.6
					}),
					rest: polygon([240, 380, 400, 380, 480, 220, 240, 220], { tone: 'blue', fill: 0.35 }),
					piece: polygon([160, 380, 240, 380, 240, 220], {
						tone: 'given',
						fill: 0.6,
						tx: 6 * U,
						ty: 0
					}),
					slide: segment(200, 330, 430, 330, { arrow: 'end', width: 2.5, tone: 'given' }),
					...height(240, 220, 380, 'height 4'),
					base: text(360, 405, 'base 6', { size: 16, tone: 'blue' }),
					slant: text(150, 150, 'slanted side, not the height', { size: 15, tone: 'error' }),
					slantP: segment(160, 162, 196, 290, { width: 1.5, tone: 'error' }),
					work: panel(540, 200, 235, ['area = base × height', '= 6 × 4 = 24'], { highlight: 1 })
				}
			}
		},
		{
			short: 'Half of a parallelogram',
			chapter: 'derive',
			title: 'Area of a triangle',
			body: [
				'Take a triangle and make an exact copy. Turn the copy upside down and fit it against the triangle. Together they make a <b>parallelogram</b> with the same base and the same height.',
				'The parallelogram is base × height. The triangle is exactly half of it. So area of a triangle = <b>½ × base × height</b> = ½ × 6 × 4 = 12.'
			],
			changes: ['− parallelogram', '+ triangle and its turned copy'],
			metrics: { P: '—', A: 12 },
			scene: {
				entities: {
					paper: grid(120, 180, 6, 9, { cell: U, alpha: 0.5 }),
					tri: polygon([160, 380, 400, 380, 240, 220], { tone: 'blue', fill: 0.45 }),
					copy: polygon([160, 380, 400, 380, 240, 220], {
						tone: 'given',
						fill: 0.45,
						dashed: true,
						turn: 180,
						origin: [320, 300]
					}),
					pivot: circle(320, 300, 5, { tone: 'ink', filled: true }),
					...height(240, 220, 380, 'height 4', false),
					base: text(280, 405, 'base 6', { size: 16, tone: 'blue' }),
					work: panel(
						498,
						170,
						280,
						[
							'two triangles = parallelogram',
							'$= 6 \\times 4 = 24$',
							'one triangle $= \\frac{1}{2} \\times 6 \\times 4 = 12$'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Two copies again',
			chapter: 'derive',
			title: 'Area of a trapezium',
			body: [
				'A <b>trapezium</b> (trapezoid in the USA) has a pair of parallel sides, of different lengths here: a = 3 and b = 7.',
				'Copy it, turn the copy upside down, and fit them together. They make a parallelogram with base $a + b = 10$ and the same height 4. So area of a trapezium = <b>½ × (a + b) × height</b> = ½ × 10 × 4 = 20.'
			],
			changes: ['− triangle', '+ trapezium and its turned copy'],
			metrics: { P: '—', A: 20 },
			scene: {
				entities: {
					paper: grid(80, 180, 6, 14, { cell: U, alpha: 0.5 }),
					trap: polygon([120, 380, 400, 380, 320, 220, 200, 220], { tone: 'blue', fill: 0.45 }),
					copy: polygon([120, 380, 400, 380, 320, 220, 200, 220], {
						tone: 'given',
						fill: 0.45,
						dashed: true,
						turn: 180,
						origin: [360, 300]
					}),
					...height(200, 220, 380, 'h = 4'),
					aT: text(260, 204, 'a = 3', { size: 16, tone: 'blue' }),
					bB: text(260, 404, 'b = 7', { size: 16, tone: 'blue' }),
					aB: text(460, 404, 'a = 3', { size: 16, tone: 'given' }),
					bT: text(460, 204, 'b = 7', { size: 16, tone: 'given' }),
					work: panel(
						120,
						40,
						560,
						[
							'two trapeziums $= (a + b) \\times h = 10 \\times 4 = 40$',
							'one trapezium $= \\frac{1}{2} \\times (a + b) \\times h = 20$'
						],
						{ size: 17, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Converting area units',
			chapter: 'insight',
			title: '1 m² is not 100 cm²',
			body: [
				'A square metre (1 m²) is a square 1 m long and 1 m wide. Each side is 100 cm.',
				'So it holds 100 rows of 100 small square centimetres: 100 × 100 = <b>10 000 cm²</b>. Area units grow much faster than length units, because you multiply in two directions.'
			],
			callout: {
				kind: 'warn',
				text: '1 m = 100 cm, but 1 m² = 10 000 cm², not 100 cm².'
			},
			changes: ['− trapezium', '+ 1 m square filled with centimetre squares'],
			metrics: { P: '4 m', A: '1 m² = 10 000 cm²' },
			scene: {
				entities: {
					top: ruler(120, 50, 300, 0, 100, { major: 10, minor: 10, unit: 'cm' }),
					m2: grid(120, 115, 10, 10, { cell: 30, shaded: [0], tone: 'accent' }),
					side: text(105, 265, '100 cm', { size: 16, anchor: 'end' }),
					z1: segment(150, 115, 480, 60, { dashed: true, width: 1.5, tone: 'accent' }),
					z2: segment(150, 145, 480, 200, { dashed: true, width: 1.5, tone: 'accent' }),
					zoom: grid(480, 60, 10, 10, { cell: 14, shaded: 100, tone: 'accent' }),
					zoomL: text(700, 110, 'one 10 cm square', { size: 15 }),
					zoomL2: text(700, 135, '= 10 × 10 = 100 cm²', { size: 15 }),
					rowsL: text(600, 232, '100 of these blocks fill 1 m²', { size: 15, tone: 'muted' }),
					work: panel(445, 270, 330, ['1 m² = 100 cm × 100 cm', '$= 10\\,000$ cm²'], {
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Perimeter = distance round the edge (cm, m). Area = squares inside (cm², m²).</li><li>Same perimeter can give different areas.</li><li>Rectangle: length × width. Parallelogram: base × height (cut and slide).</li><li>Triangle: ½ × base × height (half a parallelogram).</li><li>Trapezium: ½ × (a + b) × height (two copies make a parallelogram).</li><li>Height is straight up from the base, at a right angle. 1 m² = 10 000 cm².</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the perimeter of a circle, and the special number π that appears in every circle.'
			},
			changes: ['+ summary cards'],
			metrics: { P: '12 m', A: '9 m²' },
			scene: {
				entities: {
					...card('r', 115, [65, 80, 165, 80, 165, 150, 65, 150], '$l \\times w$'),
					...card('p', 305, [255, 150, 330, 150, 355, 80, 280, 80], '$b \\times h$'),
					...card('t', 495, [440, 150, 550, 150, 470, 75], '$\\frac{1}{2}\\,b\\,h$'),
					...card('z', 685, [630, 150, 740, 150, 710, 80, 660, 80], '$\\frac{1}{2}(a + b)\\,h$'),
					best: grid(120, 260, 3, 3, { cell: 40, shaded: 9, tone: 'result' }),
					bestL: text(180, 400, 'best: 9 m²', { size: 18, tone: 'result' }),
					unit: rect(420, 260, 120, 120, { tone: 'accent', fill: 0.2, label: '1 m²' }),
					unitL: text(480, 400, '1 m² = 10 000 cm²', { size: 18, tone: 'accent' }),
					hgt: text(680, 320, 'height ⟂ base', { size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A triangle has a base of 10 cm and a height of 6 cm. What is its area?',
			answer: 30,
			unit: 'cm²',
			explain:
				'Area $= \\frac{1}{2} \\times 10 \\times 6 = 30$ cm², half of a 10 by 6 parallelogram.'
		},
		{
			kind: 'choice',
			question: 'A rug has an area of 2 m². How many cm² is that?',
			choices: [{ text: '200 cm²' }, { text: '2000 cm²' }, { text: '20 000 cm²', correct: true }],
			explain: '1 m² is 100 cm by 100 cm = 10 000 cm², so 2 m² = 20 000 cm².'
		}
	]
};

export default lesson;
