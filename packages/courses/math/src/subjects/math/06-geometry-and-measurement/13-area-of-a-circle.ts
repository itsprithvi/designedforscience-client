import type { Entity } from '@dfs/engine';
import {
	angle,
	arc,
	circle,
	grid,
	panel,
	polygon,
	rect,
	sector,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/13-area-of-a-circle.md
 * The cut circle keeps ids c0…, the rearranged row keeps ids k0…, so the
 * slices slide when the slider re-cuts the circle. Pizzas keep pl/pm1/pm2.
 * Scale for the pizzas: 1 cm = 6 scene units.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;

/** A circle cut into n equal sectors: top half blue, bottom half red, with the two half-edges coloured. */
function cutCircle(cx: number, cy: number, r: number, n: number): Entities {
	const out: Entities = {};
	const a = 360 / n;
	for (let i = 0; i < n; i++)
		out[`c${i}`] = sector(cx, cy, r, i * a, (i + 1) * a, {
			tone: i * a < 180 ? 'blue' : 'error'
		});
	out.edgeTop = arc(cx, cy, r, 0, 180, { tone: 'blue' });
	out.edgeBot = arc(cx, cy, r, 180, 360, { tone: 'error' });
	return out;
}

/** Geometry of the rearranged row of n sectors of radius R. */
function rowSize(R: number, n: number) {
	const a = 360 / n;
	const c = 2 * R * Math.sin(rad(a / 2));
	return { a, c, h: R * Math.cos(rad(a / 2)), width: (n / 2 + 0.5) * c };
}

/**
 * The n sectors lined up, interlocking: blue ones with their arc at the
 * bottom, red ones with their arc at the top. (x0, top) is the top-left.
 */
function row(x0: number, top: number, R: number, n: number): Entities {
	const out: Entities = {};
	const { a, c, h } = rowSize(R, n);
	for (let k = 0; k < n / 2; k++) {
		out[`k${2 * k}`] = sector(x0 + k * c + c / 2, top, R, 270 - a / 2, 270 + a / 2, {
			tone: 'blue'
		});
		out[`k${2 * k + 1}`] = sector(x0 + (k + 1) * c, top + h, R, 90 - a / 2, 90 + a / 2, {
			tone: 'error'
		});
	}
	return out;
}

/** Ghost rectangle πR × R centred on the row. */
function ghostRect(x0: number, top: number, R: number, n: number): Entities {
	const { h, width } = rowSize(R, n);
	const w = Math.PI * R;
	return {
		ghost: rect(x0 + width / 2 - w / 2, top - (R - h) / 2, w, R, {
			fill: 0,
			dashed: true,
			tone: 'ink',
			width: 2
		})
	};
}

/* Pizzas: large 30 cm across (r 90), medium 20 cm across (r 60). */
const pizza = (cx: number, cy: number, r: number, lab: string) =>
	circle(cx, cy, r, { filled: true, tone: 'accent', label: lab });

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
function fracTex(t: number) {
	if (t === 0) return '0';
	if (t === 360) return '1';
	const g = gcd(t, 360);
	return `\\frac{${t / g}}{${360 / g}}`;
}

/* Step 8 circle (r = 10 cm). */
const SC = { x: 210, y: 225, r: 150 };

const lesson: LessonInput = {
	id: 'area-of-a-circle',
	title: 'Unrolling a circle; sectors',
	summary:
		'Slice a pizza into thin wedges, line them up, and the circle turns into a rectangle. Its area is πr².',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['circles-and-pi', 'exponents'],
	metrics: [
		{ key: 'slices', label: 'Slices' },
		{ key: 'w', label: 'Width' },
		{ key: 'h', label: 'Height' },
		{ key: 'A', label: 'Area' }
	],
	goals: [
		{ text: 'Estimate a circle’s area as a little more than 3 "radius squares"', step: 2 },
		{ text: 'Derive $A = \\pi r^2$ by rearranging sectors into a near-rectangle', step: 5 },
		{ text: 'Avoid mixing up $r^2$, $2r$ and the diameter', step: 6 },
		{ text: 'Find the area and arc length of a sector', step: 8 }
	],
	steps: [
		{
			short: 'Pizza deal',
			chapter: 'problem',
			title: 'One big pizza or two medium?',
			body: [
				'A shop sells one large pizza, 30 cm across, or two medium pizzas, 20 cm across each. Same price.',
				'Two pizzas is 40 cm of "across" against 30 cm. But you eat the <b>area</b>, not the width. Which deal really gives more?'
			],
			changes: ['+ one large and two medium pizzas'],
			metrics: { slices: '?', w: '?', h: '?', A: '?' },
			scene: {
				entities: {
					q: text(400, 45, 'Which gives more pizza?', { size: 26, tone: 'unknown' }),
					tagL: text(170, 112, '\\$12', { size: 22 }),
					tagM: text(555, 142, '\\$12 for both', { size: 22 }),
					pl: pizza(170, 235, 90, '30 cm across'),
					pm1: pizza(470, 235, 60, '20 cm across'),
					pm2: pizza(640, 235, 60, '20 cm across'),
					al: text(170, 235, '? cm²', { size: 22, tone: 'unknown' }),
					am1: text(470, 235, '? cm²', { size: 20, tone: 'unknown' }),
					am2: text(640, 235, '? cm²', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Squares of radius',
			chapter: 'predict',
			title: 'How many radius squares fit in a circle?',
			body: [
				'Draw a square whose side is the radius. Its area is $r \\times r$, written <b>$r^2$</b> ("r squared"). Call it a radius square.',
				'The big square around the circle holds exactly 4 radius squares. The tilted square inside holds 2. How many radius squares does the circle hold?'
			],
			changes: ['− pizzas', '+ circle with one radius square'],
			metrics: { slices: '?', w: '?', h: '?', A: 'between 2 and 4 radius squares' },
			predict: {
				question: 'The circle’s area is about…',
				choices: [
					{
						text: '2 radius squares',
						hint: 'The tilted square sits inside the circle, with space left over around it.'
					},
					{ text: 'a little more than 3', correct: true },
					{
						text: '4 radius squares',
						hint: 'The big square has empty corners outside the circle.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const solid = revealed ? 1 : 0.35;
				return {
					scene: {
						entities: {
							outer: rect(110, 80, 300, 300, {
								fill: revealed ? 0.08 : 0,
								dashed: !revealed,
								tone: 'muted',
								alpha: solid
							}),
							c: circle(260, 230, 150, { filled: true, tone: 'given' }),
							inner: polygon([410, 230, 260, 80, 110, 230, 260, 380], {
								fill: revealed ? 0.12 : 0,
								dashed: !revealed,
								tone: 'teal',
								alpha: solid
							}),
							sq: rect(260, 80, 150, 150, { tone: 'accent', fill: 0.3, label: '$r \\times r$' }),
							...(revealed
								? {
										work: panel(
											430,
											140,
											348,
											[
												'big square: $4r^2$',
												'circle: a little more than $3r^2$',
												'tilted square: $2r^2$'
											],
											{ highlight: 1, title: 'Area of the circle' }
										)
									}
								: {
										q: text(615, 230, 'Area = ? radius squares', { size: 22, tone: 'unknown' })
									})
						}
					}
				};
			}
		},
		{
			short: 'Cut into wedges',
			chapter: 'derive',
			title: 'Slice it like a pizza',
			body: [
				'Cut the circle into 8 equal slices. Each slice, between two radii, is called a <b>sector</b>.',
				'Line them up, point down, point up, point down... They fit together into a bumpy shape. Half the circle’s edge (blue) runs along the bottom. The other half (red) runs along the top.'
			],
			changes: ['~ circle cut into 8 sectors and rearranged'],
			metrics: { slices: 8, w: '?', h: '?', A: '?' },
			scene: {
				entities: {
					...cutCircle(130, 225, 95, 8),
					...row(270, 170, 110, 8)
				}
			}
		},
		{
			short: 'Thinner slices',
			chapter: 'derive',
			title: 'The bumps flatten out',
			body: [
				'Cut more, thinner slices. The bumps get smaller and the ends stand up straight. The shape gets <b>closer and closer to a rectangle</b>.',
				'Its height is the length of a slice’s side: the radius, $r$. Its width is the bottom edge, which is <b>half the circumference</b>.'
			],
			changes: ['~ more sectors; shape becomes almost a rectangle'],
			metrics: { slices: 8, w: '½ C', h: 'r', A: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Slices', min: 8, max: 64, step: 8, value: 8 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Number(v.n);
				const { width } = rowSize(110, n);
				return {
					scene: {
						entities: {
							...cutCircle(130, 225, 95, n),
							...row(270, 170, 110, n),
							...ghostRect(270, 170, 110, n),
							hl: text(250, 225, '$r$', { size: 24, tone: 'accent' }),
							wl: text(270 + width / 2, 315, 'half the circumference', {
								size: 18,
								tone: 'blue'
							})
						}
					},
					metrics: { slices: n, w: '½ C', h: 'r', A: '?' }
				};
			}
		},
		{
			short: 'Read the rectangle',
			chapter: 'derive',
			title: 'Area = π × r × r',
			body: [
				'The whole circumference is $2\\pi r$, so half of it is <b>$\\pi r$</b>. That is the width. The height is $r$.',
				'A rectangle’s area is width × height: $\\pi r \\times r$. So the area of a circle is <b>$A = \\pi r^2$</b>. That is π radius squares: a little more than 3, as you predicted.'
			],
			changes: ['+ width and height labels', '+ formula'],
			metrics: { slices: 64, w: 'πr', h: 'r', A: 'πr²' },
			scene: {
				entities: {
					...row(224.6, 80, 110, 64),
					...ghostRect(224.6, 80, 110, 64),
					hl: text(200, 135, '$r$', { size: 24, tone: 'accent' }),
					wl: text(400, 222, '$\\frac{1}{2} \\times 2\\pi r = \\pi r$', {
						size: 20,
						tone: 'blue'
					}),
					work: panel(
						220,
						272,
						360,
						[
							'width = half of $2\\pi r$ = $\\pi r$',
							'height = $r$',
							'area = $\\pi r \\times r = \\pi r^2$'
						],
						{ highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Common slips',
			chapter: 'insight',
			title: '$r^2$ is not $2r$',
			body: [
				'$r^2$ means $r \\times r$: the area of a square with side $r$. For $r = 3$, that is 9, not 6. The area is $\\pi \\times 9 \\approx$ <b>28.3 cm²</b>.',
				'$\\pi \\times 2r$ is a different thing: it is the <b>circumference</b>, a length. And if you put in the diameter instead of the radius, you get 4 times the right area.'
			],
			callout: {
				kind: 'warn',
				text: 'Check that you have the radius. If you are given the diameter, halve it first. Then square it: multiply it by itself.'
			},
			changes: ['− the rectangle', '+ worked cards for r = 3'],
			metrics: { slices: '—', w: '—', h: '—', A: '28.3 cm²' },
			scene: {
				entities: {
					c: circle(130, 140, 90, { filled: true, tone: 'given' }),
					rr: segment(130, 140, 220, 140, { tone: 'accent', label: 'r = 3 cm' }),
					sqs: grid(88, 300, 3, 3, { cell: 28, shaded: 9, tone: 'accent' }),
					sqsL: text(130, 272, '$r^2 = 9$ squares', { size: 17 }),
					ok: panel(
						270,
						40,
						240,
						['$r^2 = 3 \\times 3 = 9$', '$A = \\pi \\times 9 \\approx 28.3$ cm²'],
						{
							title: '✓ right',
							size: 16
						}
					),
					bad: panel(530, 40, 240, ['$2r = 6$', '$\\pi \\times 6 \\approx 18.8$'], {
						title: '✗ wrong',
						size: 16
					}),
					dia: panel(
						270,
						190,
						500,
						['using the diameter 6:', '$\\pi \\times 36 \\approx 113.1$, which is 4 times too big'],
						{ title: '✗ wrong', size: 16 }
					)
				}
			}
		},
		{
			short: 'Settle the deal',
			chapter: 'technique',
			title: 'Big pizza wins',
			body: [
				'Large: radius 15 cm, so $A = \\pi \\times 15 \\times 15 \\approx 706.9$ cm². Medium: radius 10 cm, so $A \\approx 314.2$ cm² each, or 628.3 cm² for two.',
				'The <b>one large pizza has about 78.5 cm² more</b>. Doubling the radius makes the area 4 times as big, because the radius is used twice.'
			],
			changes: ['− r = 3 cards', '+ pizzas with areas'],
			metrics: { slices: '—', w: '—', h: '—', A: '706.9 vs 628.3 cm²' },
			scene: {
				entities: {
					pl: pizza(130, 150, 90, '30 cm across'),
					// Two mediums' worth of area (628.3 of 706.9 cm²) laid on the large one: a crescent is left.
					cover: circle(135.15, 150, 84.85, { filled: true, tone: 'blue', dashed: true }),
					pm1: pizza(90, 330, 60, '20 cm across'),
					pm2: pizza(230, 330, 60, '20 cm across'),
					work: panel(
						330,
						60,
						440,
						[
							'large: r = 15, A = π × 225 ≈ 706.9 cm²',
							'medium: r = 10, A = π × 100 ≈ 314.2 cm² each',
							'two medium ≈ 628.3 cm²',
							'difference ≈ 78.5 cm²'
						],
						{ highlight: 3, size: 16 }
					),
					note: text(550, 260, 'blue: two mediums cut and laid on the large one', {
						size: 15,
						tone: 'blue',
						bold: false,
						w: 430
					})
				}
			}
		},
		{
			short: 'Part of a circle',
			chapter: 'explore',
			title: 'Sectors and arcs',
			body: [
				'A sector with angle 72° is $\\frac{72}{360} = \\frac{1}{5}$ of the full turn, so it is $\\frac{1}{5}$ of the circle. Its area is $\\frac{1}{5}$ of $\\pi r^2$, and its curved edge, the <b>arc</b>, is $\\frac{1}{5}$ of the circumference.',
				'In general: sector area = $\\frac{\\theta}{360} \\times \\pi r^2$ and arc length = $\\frac{\\theta}{360} \\times 2\\pi r$, where θ (the Greek letter theta) is the angle at the centre.'
			],
			changes: ['− pizzas', '+ sector with adjustable angle'],
			metrics: { slices: '1 sector', w: '—', h: '—', A: '≈ 62.8 cm²' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Angle θ', min: 0, max: 360, step: 1, value: 72 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = Number(v.t);
				const f = fracTex(t);
				const area = (t / 360) * Math.PI * 100;
				const len = (t / 360) * 2 * Math.PI * 10;
				const edge: Entities =
					t >= 360
						? { arcFull: circle(SC.x, SC.y, SC.r, { tone: 'accent' }) }
						: t > 0
							? { arc: arc(SC.x, SC.y, SC.r, 0, t, { tone: 'accent' }) }
							: {};
				return {
					scene: {
						entities: {
							s: sector(SC.x, SC.y, SC.r, 0, t, { ghost: true, tone: 'given' }),
							...edge,
							rr: segment(SC.x, SC.y, SC.x - SC.r, SC.y, { tone: 'ink', label: 'r = 10 cm' }),
							...(t > 0 && t < 360
								? { ang: angle(SC.x, SC.y, 0, t, { r: 30, label: `${t}°` }) }
								: {}),
							work: panel(
								400,
								130,
								380,
								[
									`fraction $= \\frac{${t}}{360} = ${f}$`,
									`sector area $= ${f} \\times \\pi \\times 100 \\approx ${area.toFixed(1)}$ cm²`,
									`arc length $= ${f} \\times 2 \\times \\pi \\times 10 \\approx ${len.toFixed(1)}$ cm`
								],
								{ size: 17 }
							)
						}
					},
					metrics: { slices: '1 sector', w: '—', h: '—', A: `≈ ${area.toFixed(1)} cm²` }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Cut a circle into thin sectors and rearrange: you get a near-rectangle $\\pi r$ wide and $r$ tall.</li><li>Area of a circle: $A = \\pi r^2$ (about 3.14 radius squares).</li><li>$r^2 = r \\times r$, not $2r$. Halve a diameter before using it.</li><li>Sector area = $\\frac{\\theta}{360} \\times \\pi r^2$. Arc length = $\\frac{\\theta}{360} \\times 2\\pi r$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: wrap a label round a tin can. Circle areas help you find the whole outside of a 3D shape.'
			},
			changes: ['+ summary'],
			metrics: { slices: 64, w: 'πr', h: 'r', A: 'πr²' },
			scene: {
				entities: {
					...cutCircle(115, 150, 80, 64),
					...row(245, 110, 80, 64),
					hl: text(226, 150, '$r$', { size: 22, tone: 'accent' }),
					wl: text(245 + rowSize(80, 64).width / 2, 218, '$\\pi r$', { size: 22, tone: 'blue' }),
					s: sector(650, 160, 90, 0, 72, { ghost: true, tone: 'given', label: '72°' }),
					sl: text(630, 280, '$\\frac{72}{360} = \\frac{1}{5}$ of the circle', { size: 18 }),
					f: text(400, 360, '$A = \\pi r^2$', { size: 34, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A round table top has radius 10 cm. Using $\\pi \\approx 3.14$, what is its area?',
			answer: 314,
			unit: 'cm²',
			explain: '$A = \\pi r^2 \\approx 3.14 \\times 10 \\times 10 = 314$ cm².'
		},
		{
			kind: 'choice',
			question: 'A circle has a <b>diameter</b> of 6 cm. Its area is…',
			choices: [
				{ text: '$36\\pi$ cm²' },
				{ text: '$9\\pi$ cm²', correct: true },
				{ text: '$6\\pi$ cm²' }
			],
			explain:
				'Halve the diameter first: $r = 3$, so $A = \\pi \\times 3^2 = 9\\pi$ cm². $36\\pi$ used the diameter; $6\\pi$ used $2r$ instead of $r^2$.'
		}
	]
};

export default lesson;
