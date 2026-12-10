import type { Entity } from '@dfs/engine';
import {
	arc,
	circle,
	dot,
	interval,
	numberLine,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/12-circles-and-pi.md
 * The wheel (ids rim, hub, sp0…sp3, mark) is one diameter of 140 px = 70 cm,
 * so the ground scale is 1 cm = 2 px. Rolling one turn is the same entities
 * with tx = 2π × 70 px and turn = −360 about the wheel's centre, so after the
 * predict the wheel rolls along the ground and the paint mark lands at
 * about 220 cm.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;

/* ---------- The wheel (steps 1, 4, 8) ---------- */

const W: Pt = [180, 310];
const WR = 70;
const GROUND = 380;
const ROLL = 2 * Math.PI * WR; // 439.8 px = 219.9 cm

function wheel(rolled: boolean): Entities {
	const p = { tx: rolled ? ROLL : 0, turn: rolled ? -360 : 0, origin: W };
	const out: Entities = {
		rim: circle(W[0], W[1], WR, { tone: 'ink', ...p }),
		tyre: circle(W[0], W[1], WR - 7, { tone: 'muted', ...p }),
		hub: circle(W[0], W[1], 8, { tone: 'ink', filled: true, ...p })
	};
	[45, 135, 225, 315].forEach((a, i) => {
		out[`sp${i}`] = segment(
			W[0] + 8 * Math.cos(rad(a)),
			W[1] - 8 * Math.sin(rad(a)),
			W[0] + (WR - 7) * Math.cos(rad(a)),
			W[1] - (WR - 7) * Math.sin(rad(a)),
			{ width: 2, tone: 'muted', ...p }
		);
	});
	out.mark = dot(W[0], GROUND, { r: 7, tone: 'error', ...p });
	return out;
}

const ground = (): Entities => ({
	ground: segment(30, GROUND, 770, GROUND, { width: 4, tone: 'muted' }),
	scaleLine: numberLine({
		x: W[0],
		y: GROUND,
		width: 500,
		min: 0,
		max: 250,
		step: 10,
		labelEvery: 5
	})
});

/* ---------- Circle c (steps 2–3) ---------- */

const O: Pt = [400, 250];
const R = 150;
const on = (c: Pt, r: number, a: number): Pt => [
	c[0] + r * Math.cos(rad(a)),
	c[1] - r * Math.sin(rad(a))
];

/* ---------- Regular polygons inside and outside a circle (steps 6–7) ---------- */

/** Regular n-gon with corners at distance `r` from c, the first at angle `start`. */
function ngon(c: Pt, r: number, n: number, start = 0): number[] {
	return Array.from({ length: n }, (_, k) => on(c, r, start + (360 * k) / n)).flat();
}

function trap(id: string, c: Pt, r: number, n: number): Entities {
	const start = 90;
	return {
		[`${id}c`]: circle(c[0], c[1], r, { tone: 'result' }),
		[`${id}in`]: polygon(ngon(c, r, n, start), { tone: 'blue', fill: 0.15, width: 1.5 }),
		[`${id}out`]: polygon(ngon(c, r / Math.cos(Math.PI / n), n, start + 180 / n), {
			tone: 'accent',
			fill: 0,
			width: 1.5
		}),
		[`${id}l`]: text(c[0], c[1] + r + 30, `${n} sides`, { size: 16 })
	};
}

/* ---------- Step 7: the zoomed number line ---------- */

const ZL = { x: 80, width: 640, min: 3.13, max: 3.15 };
const zx = (v: number) => ZL.x + ((v - ZL.min) / (ZL.max - ZL.min)) * ZL.width;

const lesson: LessonInput = {
	id: 'circles-and-pi',
	title: 'Radius, diameter, circumference and π',
	summary:
		'Roll any wheel once and it travels a little more than three of its own widths. That “little more” is π.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['perimeter-and-area', 'decimal-operations'],
	metrics: [
		{ key: 'd', label: 'Diameter' },
		{ key: 'C', label: 'Circumference' },
		{ key: 'ratio', label: 'C ÷ d' }
	],
	goals: [
		{ text: 'Name the centre, radius, diameter, chord and circumference', step: 3 },
		{ text: 'Discover that circumference ÷ diameter is the same for every circle: π', step: 5 },
		{
			text: 'Show why π is between 3 and 4, and know that 3.14 and 22/7 are only close to it',
			step: 7
		},
		{ text: 'Use $C = \\pi d = 2\\pi r$', step: 8 }
	],
	steps: [
		{
			short: 'One turn of a wheel',
			chapter: 'problem',
			title: 'How far does one turn go?',
			body: [
				'A bicycle wheel is 70 cm across. Put a paint mark on the tyre where it touches the ground. Roll the wheel forward exactly one full turn, until the mark touches the ground again.',
				'How far has the wheel travelled?'
			],
			changes: ['+ wheel on the ground with a paint mark'],
			metrics: { d: '70 cm', C: '?', ratio: '?' },
			scene: {
				entities: {
					...ground(),
					...wheel(false),
					width: segment(95, GROUND, 95, W[1] - WR, { arrow: 'both', width: 2, tone: 'blue' }),
					widthL: text(85, W[1], '70 cm', { size: 16, tone: 'blue', anchor: 'end' }),
					land: segment(W[0] + ROLL, 330, W[0] + ROLL, GROUND, {
						dashed: true,
						width: 2,
						tone: 'unknown'
					}),
					q: text(W[0] + ROLL, 305, '?', { size: 32, tone: 'unknown' }),
					unit: text(702, 408, 'cm', { size: 15, tone: 'muted', anchor: 'start', bold: false })
				}
			}
		},
		{
			short: 'What a circle is',
			chapter: 'explore',
			title: 'Every point the same distance from the centre',
			body: [
				'Pin one end of a string, tie a pencil to the other end, and swing it round. You draw a <b>circle</b>: every point on it is the <b>same distance</b> from the pin.',
				'The pin is the <b>centre</b>. The distance from the centre to the circle is the <b>radius</b>, $r$. Every radius of a circle is the same length.'
			],
			changes: ['− wheel', '+ circle drawn with a string'],
			metrics: { d: '?', C: '?', ratio: '?' },
			scene: {
				entities: {
					c: circle(O[0], O[1], R, { tone: 'result' }),
					string: segment(O[0], O[1], ...on(O, R, 30), {
						width: 2.5,
						tone: 'accent',
						label: 'string 150 px'
					}),
					pencil: polygon(
						[
							...on(O, R, 30),
							...on(O, R + 14, 33),
							...on(O, R + 60, 35),
							...on(O, R + 60, 31),
							...on(O, R + 14, 29)
						],
						{ tone: 'given', fill: 0.7 }
					),
					r1: segment(O[0], O[1], ...on(O, R, 150), { width: 2.5, tone: 'blue', label: '150 px' }),
					r2: segment(O[0], O[1], ...on(O, R, 270), { width: 2.5, tone: 'blue' }),
					r2L: text(O[0] + 10, 330, '150 px', { size: 16, tone: 'blue', anchor: 'start' }),
					O: dot(O[0], O[1], { r: 7, tone: 'ink' }),
					Ol: text(O[0] - 14, O[1] + 24, 'centre (pin)', { size: 16, anchor: 'end' }),
					rl: text(640, 330, 'every radius $r$ = 150 px', { size: 18, tone: 'blue' })
				}
			}
		},
		{
			short: 'Across and around',
			chapter: 'explore',
			title: 'Diameter, chord and circumference',
			body: [
				'A straight line from one side of the circle to the other <b>through the centre</b> is a <b>diameter</b>, $d$. It is two radii end to end, so $d = 2r$.',
				'Any straight line joining two points on the circle is a <b>chord</b>; the diameter is the longest chord. The distance all the way <b>round</b> the circle is its <b>circumference</b>, $C$. It is the circle’s perimeter.'
			],
			callout: {
				kind: 'tip',
				text: 'Radius is half the diameter. If a problem gives you one, double or halve it to get the other.'
			},
			changes: ['+ diameter, chord and glowing circumference'],
			metrics: { d: '300 px', C: '?', ratio: '?' },
			scene: {
				entities: {
					glow: circle(O[0], O[1], R + 5, { tone: 'result' }),
					c: circle(O[0], O[1], R, { tone: 'result' }),
					rA: segment(O[0] - R, O[1], O[0], O[1], { width: 4, tone: 'blue', label: '$r$' }),
					rB: segment(O[0], O[1], O[0] + R, O[1], { width: 4, tone: 'accent', label: '$r$' }),
					dl: text(O[0], O[1] + 30, 'diameter $d = 2r$', { size: 18 }),
					chord: segment(...on(O, R, 150), ...on(O, R, 60), { width: 3, tone: 'teal' }),
					chordL: text(360, 172, 'chord', { size: 18, tone: 'teal' }),
					O: dot(O[0], O[1], { r: 7, tone: 'ink' }),
					cl: text(O[0], 74, 'circumference $C$: the distance round', { size: 18, tone: 'result' })
				}
			}
		},
		{
			short: 'A rough guess',
			chapter: 'predict',
			title: 'How many diameters fit round?',
			body: [
				'Imagine laying diameters of the wheel along the ground. If the wheel rolls one full turn, how many diameters will it cover?'
			],
			changes: ['− circle c', '+ wheel with three diameters laid on the ground'],
			metrics: { d: '70 cm', C: '?', ratio: '?' },
			predict: {
				question: 'One full turn covers about how many diameters?',
				choices: [
					{ text: 'about 2', hint: 'Going round is longer than going across and back.' },
					{ text: 'a little more than 3', correct: true },
					{
						text: 'about 4',
						hint: 'Watch the roll: the mark lands before the end of the fourth diameter.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const out: Entities = { ...ground() };
				[0, 1, 2].forEach((i) => {
					out[`dia${i}`] = segment(W[0] + 2 * WR * i, 366, W[0] + 2 * WR * (i + 1), 366, {
						width: 6,
						tone: i === 1 ? 'accent' : 'blue'
					});
					out[`diaL${i}`] = text([265, 390, 530][i]!, 348, '70 cm', {
						size: 15,
						tone: i === 1 ? 'accent' : 'blue'
					});
				});
				Object.assign(out, wheel(revealed));
				if (revealed) {
					out.land = segment(W[0] + ROLL, 225, W[0] + ROLL, GROUND, {
						dashed: true,
						width: 2,
						tone: 'result'
					});
					out.q = text(W[0] + ROLL, 210, 'about 220 cm', { size: 20, tone: 'result' });
				} else out.q = text(W[0] + ROLL, 305, '?', { size: 32, tone: 'unknown' });
				return {
					scene: { entities: out },
					metrics: revealed
						? { d: '70 cm', C: '≈ 220 cm', ratio: 'a little more than 3' }
						: { d: '70 cm', C: '?', ratio: '?' }
				};
			}
		},
		{
			short: 'Every circle the same',
			chapter: 'explore',
			title: 'Measuring many circles',
			body: [
				'Wrap a string round a jar lid, a mug and a plate. Measure each string and each diameter. Divide the circumference by the diameter.',
				'Every time you get about <b>3.14</b>. This number is the same for every circle, tiny or huge. It has a name: <b>π</b>, the Greek letter “pi”. So $C \\div d = \\pi$.'
			],
			callout: {
				kind: 'insight',
				text: 'Why always the same? Make a circle twice as wide and every part of it, including the way round, becomes twice as long. The ratio can’t change.'
			},
			changes: ['− wheel', '+ table of measured circles'],
			metrics: { d: '7, 10, 20 cm', C: '22.0, 31.4, 62.8 cm', ratio: 3.14 },
			scene: {
				entities: {
					...Object.fromEntries(
						(
							[
								['lid', 70, 7, 'jar lid'],
								['mug', 160, 10, 'mug'],
								['plate', 300, 20, 'plate']
							] as const
						).flatMap(([id, x, d, name]): [string, Entity][] => [
							[`${id}C`, circle(x, 300, d * 3, { tone: 'accent', filled: true })],
							[`${id}D`, segment(x - d * 3, 300, x + d * 3, 300, { width: 2, dashed: true })],
							[`${id}L`, text(x, 385, name, { size: 16 })]
						])
					),
					data: table(
						400,
						60,
						[
							['', '$d$', '$C$ (string)', '$C \\div d$'],
							['jar lid', '7 cm', '22.0 cm', '3.14'],
							['mug', '10 cm', '31.4 cm', '3.14'],
							['plate', '20 cm', '62.8 cm', '3.14']
						],
						{ colW: [95, 75, 115, 85], highlightCol: 3 }
					),
					pi: text(585, 290, '$C \\div d = \\pi \\approx 3.14$', { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'Trapped between shapes',
			chapter: 'prove',
			title: 'Why π is between 3 and 4',
			body: [
				'Set a compass to the radius and step it round the circle. It fits <b>exactly six times</b>, making a hexagon inside. Each side is $r$, so the hexagon’s perimeter is $6r = 3d$. Straight paths are shortest, so the circle is longer: $C > 3d$.',
				'A square drawn tightly around the circle has sides equal to $d$, so its perimeter is $4d$. The circle fits inside it, so $C < 4d$. That traps π: <b>between 3 and 4</b>.'
			],
			changes: ['− table', '+ hexagon inside and square outside the circle'],
			metrics: { d: '300 px', C: 'between 900 and 1200 px', ratio: 'between 3 and 4' },
			scene: {
				entities: {
					sq: rect(50, 100, 300, 300, {
						tone: 'accent',
						fill: 0.08,
						sideLabels: ['$d$', '', '', '']
					}),
					c: circle(200, 250, R, { tone: 'result' }),
					hex: polygon(ngon([200, 250], R, 6), { tone: 'blue', fill: 0.2 }),
					...Object.fromEntries(
						Array.from({ length: 6 }, (_, k) => [
							`spoke${k}`,
							segment(200, 250, ...on([200, 250], R, 60 * k), {
								width: 1.5,
								tone: 'blue',
								label: k === 0 ? '$r$' : undefined
							})
						])
					),
					...Object.fromEntries(
						Array.from({ length: 6 }, (_, k) => {
							const [vx, vy] = on([200, 250], R, 60 * k);
							const dir = 60 * k + 120;
							return [`step${k}`, arc(vx, vy, R, dir - 7, dir + 7, { tone: 'ink' })];
						})
					),
					O: dot(200, 250, { r: 6, tone: 'ink' }),
					work: panel(
						372,
						110,
						406,
						[
							'hexagon round $= 6r = 3d$ (shorter than $C$)',
							'square round $= 4d$ (longer than $C$)',
							'so $3d < C < 4d$, and $3 < \\pi < 4$'
						],
						{ size: 16, highlight: 2 }
					),
					trap: text(580, 300, '$3 < \\pi < 4$', { size: 32, tone: 'result' })
				}
			}
		},
		{
			short: 'The digits never end',
			chapter: 'insight',
			title: 'π is not 3.14 and not 22/7',
			body: [
				'Use polygons with more sides and the trap gets tighter. Over 2000 years ago Archimedes used 96 sides to show that π is between 3.1408 and 3.1429.',
				'π = 3.14159265… Its digits go on forever and never fall into a repeating pattern. So no fraction is exactly π. <b>3.14 and 22/7 are handy approximations</b>: 3.14 is a little too small, and 22/7 = 3.142857… is a little too big.'
			],
			callout: {
				kind: 'warn',
				text: 'π is not exactly 22/7. Use 22/7 or 3.14 when a question asks you to, and give the answer as approximate.'
			},
			changes: ['~ polygons get more sides', '+ zoomed number line with 3.14, π and 22/7'],
			metrics: { d: 1, C: 'π', ratio: '3.14159…' },
			scene: {
				entities: {
					...trap('n6', [110, 115], 58, 6),
					...trap('n12', [290, 115], 58, 12),
					...trap('n24', [470, 115], 58, 24),
					...trap('n96', [650, 115], 58, 96),
					arch: interval(zx(3.1408), zx(3.1429), 300, { tone: 'teal' }),
					zoomLine: numberLine({ ...ZL, y: 300, step: 0.002, labelEvery: 5 }),
					p314: dot(zx(3.14), 300, { r: 7, tone: 'blue' }),
					pPi: dot(zx(Math.PI), 300, { r: 7, tone: 'result' }),
					p227: dot(zx(22 / 7), 300, { r: 7, tone: 'accent' }),
					l314: text(zx(3.14) - 8, 272, '3.14', { size: 16, tone: 'blue', anchor: 'end' }),
					lPi: text(zx(Math.PI), 356, 'π = 3.14159…', { size: 17, tone: 'result' }),
					l227: text(zx(22 / 7) + 8, 272, '22/7 = 3.142857…', {
						size: 16,
						tone: 'accent',
						anchor: 'start'
					}),
					lArch: text(400, 400, 'Archimedes, 96 sides: π is between 3.1408 and 3.1429', {
						size: 16,
						tone: 'teal'
					})
				}
			}
		},
		{
			short: 'The wheel, solved',
			chapter: 'technique',
			title: '$C = \\pi d = 2 \\pi r$',
			body: [
				'Since $C \\div d = \\pi$, the circumference is <b>$C = \\pi \\times d$</b>. And since $d = 2r$, it is also <b>$C = 2 \\pi r$</b>.',
				'For the wheel: $C \\approx 3.14 \\times 70 = 219.8$ cm. Using 22/7 gives 220 cm. The true answer is about 219.9 cm, so one turn moves the bicycle about <b>2.2 m</b>.'
			],
			changes: ['− polygons', '+ wheel solved'],
			metrics: { d: '70 cm', C: '≈ 219.9 cm', ratio: 'π' },
			scene: {
				entities: {
					...ground(),
					start: circle(W[0], W[1], WR, { tone: 'muted', dashed: true, alpha: 0.6 }),
					...wheel(true),
					dist: segment(W[0], 226, W[0] + ROLL, 226, {
						arrow: 'both',
						width: 2.5,
						tone: 'result',
						label: 'one turn ≈ 219.9 cm'
					}),
					work: panel(
						150,
						16,
						500,
						[
							'$C = \\pi \\times d$',
							'$C \\approx 3.14 \\times 70 = 219.8$ cm',
							'(using 22/7: $\\frac{22}{7} \\times 70 = 220$ cm)',
							'$C = 2 \\times \\pi \\times r$ (since $d = 2r$)'
						],
						{ lineH: 30, size: 17, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A circle is every point the same distance (the radius $r$) from the centre.</li><li>Diameter $d = 2r$; a chord joins two points on the circle; the circumference is the distance round.</li><li>For every circle, $C \\div d = \\pi \\approx 3.14159…$</li><li>π is between 3 and 4 (hexagon inside, square outside). 3.14 and 22/7 are only approximations.</li><li>$C = \\pi d = 2\\pi r$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how much space is inside a circle? Cut it like a pizza and rearrange the slices.'
			},
			changes: ['+ labelled summary circle'],
			metrics: { d: '70 cm', C: '≈ 219.9 cm', ratio: 'π' },
			scene: {
				entities: {
					c: circle(220, 225, R, { tone: 'result' }),
					dia: segment(70, 225, 370, 225, { width: 3, tone: 'blue', label: 'diameter $d$' }),
					rad: segment(220, 225, 220, 375, { width: 3, tone: 'accent' }),
					radL: text(230, 320, 'radius $r$', { size: 16, tone: 'accent', anchor: 'start' }),
					chord: segment(...on([220, 225], R, 125), ...on([220, 225], R, 35), {
						width: 3,
						tone: 'teal'
					}),
					chordL: text(240, 96, 'chord', { size: 16, tone: 'teal' }),
					O: dot(220, 225, { r: 6, tone: 'ink' }),
					OL: text(205, 245, 'centre', { size: 15, anchor: 'end' }),
					cL: text(220, 404, 'circumference $C$', { size: 17, tone: 'result' }),
					card: panel(
						440,
						130,
						320,
						['$C = \\pi d = 2\\pi r$', '$\\pi \\approx 3.14159\\ldots$', '$3 < \\pi < 4$'],
						{ title: 'Remember', size: 20, highlight: 0 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A cycle wheel has a diameter of 70 cm. Using $\\pi \\approx \\frac{22}{7}$, how far does it roll in one full turn?',
			answer: 220,
			unit: 'cm',
			explain: '$C = \\pi d \\approx \\frac{22}{7} \\times 70 = 220$ cm.'
		},
		{
			kind: 'choice',
			question: 'A circle has radius 4 cm. Its circumference is…',
			choices: [
				{ text: '$4\\pi$ cm' },
				{ text: '$8\\pi$ cm', correct: true },
				{ text: '$16\\pi$ cm' }
			],
			explain:
				'$C = 2\\pi r = 2 \\times \\pi \\times 4 = 8\\pi$ cm. $4\\pi$ forgets the 2; $16\\pi$ squares the radius, which is for area.'
		}
	]
};

export default lesson;
