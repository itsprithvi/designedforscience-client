import type { Entity, Tone } from '@dfs/engine';
import {
	iso,
	isoBox,
	isoCone,
	isoCube,
	isoCylinder,
	isoPrism,
	isoSphere,
	net,
	type IsoFrame,
	type NetFace
} from '@dfs/kit-iso-3d';
import { dot, grid, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/18-volume.md
 * The tin (r 6, h 12), cone (r 6, h 12) and ball (r 6) keep the ids `tin`,
 * `cone` and `ball` wherever they appear, so they slide and resize between
 * steps. Water is the kit's `fill` (0–1); the pours in step 5 show as the
 * tin filling while the cone empties, with marks at ⅓, ⅔ and full.
 */

type Entities = Record<string, Entity>;
type V3 = [number, number, number];

const R = 6;
const H = 12;

const tin = (f: IsoFrame, o: Parameters<typeof isoCylinder>[3] = {}) =>
	isoCylinder(f, R, H, { tone: 'teal', ...o });
const cone = (f: IsoFrame, o: Parameters<typeof isoCone>[3] = {}) =>
	isoCone(f, R, H, { tone: 'given', ...o });
const ball = (f: IsoFrame, o: Parameters<typeof isoSphere>[2] = {}) =>
	isoSphere(f, R, { tone: 'accent', ...o });

/* ---------- Step 3: the triangular prism as 10 stacked 1 cm slices ---------- */

const TRI: [number, number][] = [
	[0, 0],
	[4, 0],
	[0, 3]
];

function prismSlices(f: IsoFrame, n: number): Entities {
	const out: Entities = {};
	for (let k = 0; k < n; k++)
		out[`sl${k}`] = isoPrism({ ...f, oy: f.oy - k * f.s }, TRI, 1, {
			tone: k % 2 ? 'teal' : 'blue'
		});
	return out;
}

/* ---------- Step 4: the tin as 12 stacked discs ---------- */

function discs(f: IsoFrame): Entities {
	const out: Entities = {};
	for (let k = 0; k < H; k++)
		out[`d${k}`] = isoCylinder({ ...f, oy: f.oy - k * f.s }, R, 1, {
			tone: k % 2 ? 'teal' : 'blue'
		});
	return out;
}

/* ---------- Step 6: a 6 cm cube cut into three pyramids ---------- */

function splitCube(f: IsoFrame): Entities {
	const P = (p: V3) => [...iso(f, ...p)];
	const poly = (pts: V3[], tone: Tone, fill: number) =>
		polygon(
			pts.flatMap((p) => P(p)),
			{ tone, fill }
		);
	const line = (a: V3, b: V3, tone: Tone = 'muted') => {
		const [x1, y1] = P(a) as [number, number];
		const [x2, y2] = P(b) as [number, number];
		return segment(x1, y1, x2, y2, { dashed: true, width: 1.6, tone });
	};
	const n = 6;
	// The marked corner: top, back, left.
	const A: V3 = [0, 0, n];
	const [ax, ay] = P(A) as [number, number];
	return {
		hx: line([0, 0, 0], [n, 0, 0]),
		hy: line([0, 0, 0], [0, n, 0]),
		hz: line([0, 0, 0], A),
		inner: line(A, [n, n, 0], 'given'),
		pRight: poly(
			[
				[n, 0, 0],
				[n, n, 0],
				[n, n, n],
				[n, 0, n]
			],
			'blue',
			0.45
		),
		pRightTop: poly([A, [n, 0, n], [n, n, n]], 'blue', 0.25),
		pLeft: poly(
			[
				[0, n, 0],
				[n, n, 0],
				[n, n, n],
				[0, n, n]
			],
			'teal',
			0.55
		),
		pLeftTop: poly([A, [n, n, n], [0, n, n]], 'teal', 0.25),
		corner: dot(ax, ay, { r: 7, tone: 'accent', label: 'corner' })
	};
}

/** One of the three identical pyramids: square base 6 × 6, apex 6 above a corner. */
const pyramid = (f: IsoFrame, tone: Tone) =>
	isoPrism(
		f,
		[
			[0, 0],
			[6, 0],
			[6, 6],
			[0, 6]
		],
		6,
		{ pyramid: true, apex: [0, 0], hidden: true, tone }
	);

/* ---------- Step 8: the 4 × 3 × 2 box as a net of 1 cm squares ---------- */

const BOX_NET: (NetFace & { w: number; h: number })[] = [
	{ c: 2, r: 2, w: 4, h: 3, tone: 'given' },
	{ c: 2, r: 0, w: 4, h: 2, hinge: 'bottom', tone: 'blue' },
	{ c: 0, r: 2, w: 2, h: 3, hinge: 'right', tone: 'teal' },
	{ c: 6, r: 2, w: 2, h: 3, hinge: 'left', tone: 'teal' },
	{ c: 2, r: 5, w: 4, h: 2, hinge: 'top', tone: 'blue' },
	{ c: 2, r: 7, w: 4, h: 3, hinge: 'top', tone: 'given' }
];

function boxNet(x: number, y: number, cell: number): Entities {
	const out: Entities = { bn: net(x, y, cell, BOX_NET) };
	BOX_NET.forEach((q, i) => {
		out[`bg${i}`] = grid(x + q.c * cell, y + q.r * cell, q.h, q.w, {
			cell,
			regions: [{ r0: 0, c0: 0, r1: q.h, c1: q.w, tone: q.tone ?? 'blue' }]
		});
	});
	return out;
}

/* ---------- Frames ---------- */

/* Step 1: the three containers side by side (1 cm = 12 units). */
const F1 = {
	ball: { ox: 140, oy: 345, s: 12 },
	tin: { ox: 400, oy: 345, s: 12 },
	cone: { ox: 660, oy: 345, s: 12 }
};
/* Steps 4–5: tin on the left, cone beside it. */
const TIN5: IsoFrame = { ox: 200, oy: 370, s: 12 };
const CONE5: IsoFrame = { ox: 470, oy: 370, s: 12 };
/* Step 2: the box, 1 cm = 40 units. */
const BOX2: IsoFrame = { ox: 200, oy: 185, s: 40 };

/** Tick marks and pour numbers at ⅓, ⅔ and full on the tin's right side. */
function pourMarks(f: IsoFrame): Entities {
	const out: Entities = {};
	const x = f.ox + Math.SQRT2 * Math.cos(Math.PI / 6) * R * f.s;
	[4, 8, 12].forEach((z, i) => {
		const y = f.oy - z * f.s;
		out[`tick${i}`] = segment(x - 8, y, x + 12, y, { width: 3, tone: 'accent' });
		out[`pour${i}`] = text(x + 20, y, String(i + 1), { size: 18, tone: 'accent', anchor: 'start' });
	});
	return out;
}

const VOL = {
	cyl: '1357.2 cm³',
	con: '452.4 cm³',
	sph: '904.8 cm³'
};

const lesson: LessonInput = {
	id: 'volume',
	title: 'Volume: stacking layers; cones and spheres',
	summary:
		'A tin, a cone and a ball of the same width hold amounts in the ratio 3 : 1 : 2. Pour water to see why.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['surface-area'],
	metrics: [
		{ key: 'cyl', label: 'Tin' },
		{ key: 'con', label: 'Cone' },
		{ key: 'sph', label: 'Ball' }
	],
	goals: [
		{ text: 'Find volume by stacking layers: base area × height', step: 4 },
		{ text: 'See that a cone holds ⅓ of its cylinder, and why', step: 6 },
		{
			text: 'See that a sphere holds ⅔ of the tin that fits it: $\\frac{4}{3}\\pi r^3$',
			step: 7
		},
		{ text: 'Use the right units: cm² for area, cm³ for volume, and 1 L = 1000 cm³', step: 9 }
	],
	steps: [
		{
			short: 'Tin, cone, ball',
			chapter: 'problem',
			title: 'Which holds the most?',
			body: [
				'A ball has radius 6 cm. A tin fits the ball exactly: radius 6 cm, height 12 cm. A cone has the same base and the same height as the tin.',
				'Fill each with water. Which holds the most, and how do the three amounts compare?'
			],
			changes: ['+ ball, tin and cone of matching sizes'],
			metrics: { cyl: '?', con: '?', sph: '?' },
			scene: {
				entities: {
					ball: ball(F1.ball),
					tin: tin(F1.tin),
					cone: cone(F1.cone),
					ballL: text(140, 80, 'ball: r = 6 cm', { size: 17 }),
					tinL: text(400, 80, 'tin: r = 6 cm, h = 12 cm', { size: 17 }),
					coneL: text(660, 80, 'cone: r = 6 cm, h = 12 cm', { size: 17 }),
					ballV: text(140, 112, 'volume: ?', { size: 18, tone: 'unknown' }),
					tinV: text(400, 112, 'volume: ?', { size: 18, tone: 'unknown' }),
					coneV: text(660, 112, 'volume: ?', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Counting cubes',
			chapter: 'explore',
			title: 'Volume: how many unit cubes fit?',
			body: [
				'<b>Volume</b> is the amount of space inside a solid. To measure it, count how many 1 cm cubes fill it. Each one is a <b>cubic centimetre</b>, written 1 cm³.',
				'The bottom layer of this box holds 4 × 3 = 12 cubes. There are 2 layers, so <b>24 cubes</b>. The volume is 24 cm³.'
			],
			changes: ['− the three containers', '+ cuboid filled layer by layer'],
			metrics: { cyl: '?', con: '?', sph: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'layers', label: 'Layers', min: 0, max: 2, step: 1, value: 1 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const layers = Math.round(Number(v.layers));
				const cubes = layers * 12;
				return {
					scene: {
						entities: {
							box: isoBox(BOX2, 4, 3, 2, {
								glass: true,
								count: cubes,
								tone: 'blue',
								labels: { w: '4 cm', d: '3 cm', h: '2 cm' }
							}),
							cubesL: text(220, 380, `${cubes} cubes`, { size: 22, tone: 'result' }),
							work: panel(
								420,
								150,
								350,
								['one layer = 4 × 3 = 12 cubes', '2 layers = 12 × 2 = 24 cubes = 24 cm³'],
								{ size: 17, shown: Math.max(1, layers), highlight: layers === 2 ? 1 : 0 }
							)
						}
					},
					metrics: { cyl: '?', con: '?', sph: '?' }
				};
			}
		},
		{
			short: 'Any prism',
			chapter: 'derive',
			title: 'Volume = base area × height',
			body: [
				'Each 1 cm layer holds as many cubes as the <b>base area</b>. The height says how many layers there are. So <b>volume = base area × height</b>. For a cuboid that is length × width × height.',
				'This works for <b>any prism</b>, because it has the same cross-section all the way up. The triangular prism has base area 6 cm² and 10 layers: 60 cm³.'
			],
			changes: ['+ triangular prism built from stacked slices'],
			metrics: { cyl: '?', con: '?', sph: '?' },
			scene: {
				entities: {
					box: isoBox({ ox: 150, oy: 150, s: 28 }, 4, 3, 2, {
						glass: true,
						count: 12,
						tone: 'result'
					}),
					baseL: text(160, 272, 'base area 12 cm²', { size: 17, tone: 'result' }),
					...prismSlices({ ox: 480, oy: 250, s: 20 }, 10),
					slicesL: text(570, 120, '10 slices', { size: 17, anchor: 'start' }),
					slicesL2: text(570, 150, 'each 6 cm², 1 cm thick', { size: 17, anchor: 'start' }),
					work: panel(
						60,
						305,
						680,
						[
							'cuboid: 12 × 2 = 24 cm³',
							'triangular prism: base area = ½ × 3 × 4 = 6 cm²',
							'volume = 6 × 10 = 60 cm³'
						],
						{ size: 16, lineH: 32, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Stacking circles',
			chapter: 'derive',
			title: 'Volume of a cylinder: $\\pi r^2 h$',
			body: [
				'A cylinder is a stack of circles, like a pile of coins. Its base is a circle, with area $\\pi r^2$. So its volume is base area × height: <b>$V = \\pi r^2 h$</b>.',
				'For the tin: $36\\pi \\times 12 = 432\\pi \\approx$ <b>1357.2 cm³</b>.'
			],
			changes: ['− cuboid and prism', '+ tin built from stacked discs'],
			metrics: { cyl: VOL.cyl, con: '?', sph: '?' },
			scene: {
				entities: {
					...discs(TIN5),
					tin: tin(TIN5, { glass: true }),
					discL: text(200, 140, '12 discs, each 1 cm thick', { size: 17 }),
					work: panel(
						380,
						150,
						390,
						['base area = π × 6 × 6 = 36π cm²', 'volume = 36π × 12 = 432π ≈ 1357.2 cm³'],
						{ size: 17, highlight: 1 }
					),
					f: text(575, 300, '$V = \\pi r^2 h$', { size: 30, tone: 'result' })
				}
			}
		},
		{
			short: 'Pour the cone',
			chapter: 'predict',
			title: 'How many cones fill the tin?',
			body: [
				'The cone has the same base and height as the tin. Fill the cone with water and pour it into the tin. How many cones does it take to fill the tin?'
			],
			revealBody: [
				'It takes exactly <b>3</b>. So a cone holds one third of its cylinder: <b>$V = \\frac{1}{3}\\pi r^2 h$</b> = 144π ≈ <b>452.4 cm³</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Not a half: a third. The cone narrows to a point, so most of its space is near the bottom, and there is less of it than it looks.'
			},
			changes: ['+ cone pouring into the tin three times'],
			metrics: { cyl: VOL.cyl, con: '?', sph: '?' },
			predict: {
				question: 'How many full cones fill the tin?',
				choices: [
					{ text: '2', hint: 'Watch the first pour. Does the water reach halfway?' },
					{ text: '3', correct: true },
					{ text: '4', hint: 'Count the pours until the tin is exactly full.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						tin: tin(TIN5, { glass: true, fill: revealed ? 1 : 0 }),
						cone: cone(CONE5, { glass: true, fill: revealed ? 0 : 1 }),
						coneL: text(470, 200, revealed ? 'poured 3 times' : 'full of water', {
							size: 17,
							tone: 'blue'
						}),
						count: text(670, 290, revealed ? '3 cones' : '? cones', {
							size: 28,
							tone: revealed ? 'result' : 'unknown'
						}),
						...(revealed
							? {
									...pourMarks(TIN5),
									work: panel(300, 40, 480, ['cone = ⅓ × tin = ⅓ × 432π = 144π ≈ 452.4 cm³'], {
										size: 16
									})
								}
							: {})
					}
				},
				metrics: { cyl: VOL.cyl, con: revealed ? VOL.con : '?', sph: '?' }
			})
		},
		{
			short: 'Why a third?',
			chapter: 'derive',
			title: 'Three pyramids make a cube',
			body: [
				'Pouring shows a third. Here is a reason. A cube can be cut into <b>three identical pyramids</b>, all with their point at the same corner. Each has a square face of the cube as its base, and the cube’s side as its height.',
				'So each pyramid is <b>⅓ of the cube</b>: ⅓ × base area × height. A cone is like a pyramid with a round base, and the same ⅓ holds for it.'
			],
			callout: {
				kind: 'insight',
				text: 'A pyramid and a cone with the same base area and height hold the same amount. Both are ⅓ × base area × height.'
			},
			changes: ['− tin and cone', '+ cube splitting into three equal pyramids'],
			metrics: { cyl: VOL.cyl, con: VOL.con, sph: '?' },
			scene: {
				entities: {
					...splitCube({ ox: 130, oy: 160, s: 16 }),
					cubeL: text(130, 285, 'cube, side 6 cm', { size: 17 }),
					py0: pyramid({ ox: 340, oy: 170, s: 12 }, 'given'),
					py1: pyramid({ ox: 490, oy: 170, s: 12 }, 'blue'),
					py2: pyramid({ ox: 640, oy: 170, s: 12 }, 'teal'),
					pyL: text(490, 275, '3 identical pyramids', { size: 17 }),
					work: panel(
						60,
						310,
						680,
						[
							'cube = 6 × 6 × 6 = 216 cm³',
							'3 equal pyramids, each with base 6 × 6 and height 6',
							'one pyramid = 216 ÷ 3 = 72 cm³ = ⅓ × base area × height'
						],
						{ size: 16, lineH: 32, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Ball in the tin',
			chapter: 'derive',
			title: 'Archimedes’ sphere: ⅔ of the tin',
			body: [
				'Put the ball in the tin. The gaps around it hold exactly <b>one cone</b> of water. So the ball fills the rest: tin minus cone, $1 - \\frac{1}{3} = \\frac{2}{3}$ of the tin. Archimedes discovered this.',
				'The tin is $2r$ tall, so it holds $\\pi r^2 \\times 2r = 2\\pi r^3$. Two thirds of that is <b>$V = \\frac{4}{3}\\pi r^3$</b>. For our ball: 288π ≈ <b>904.8 cm³</b>. Tin : cone : ball = 3 : 1 : 2.'
			],
			changes: ['− cube and pyramids', '+ ball in the tin', '+ one cone of water filling the gaps'],
			metrics: { cyl: VOL.cyl, con: VOL.con, sph: VOL.sph },
			scene: {
				entities: {
					// Water first, then the ball on top of it: the gaps round the ball are full.
					tin: tin({ ox: 170, oy: 245, s: 10 }, { glass: true, fill: 1 }),
					ball: ball({ ox: 170, oy: 245, s: 10 }),
					cone: cone({ ox: 400, oy: 245, s: 10 }, { glass: true, fill: 0 }),
					coneL: text(400, 100, 'emptied into the gaps', { size: 15, tone: 'blue' }),
					s1: text(520, 120, 'ball in the tin', { size: 17, anchor: 'start' }),
					s2: text(520, 155, '+ water from 1 cone', { size: 17, anchor: 'start', tone: 'blue' }),
					s3: text(520, 190, '= tin, exactly full', { size: 17, anchor: 'start', tone: 'result' }),
					work: panel(
						60,
						298,
						680,
						[
							'ball + 1 cone = tin',
							'ball = tin − cone = 432π − 144π = 288π ≈ 904.8 cm³',
							'in general: $2\\pi r^3 - \\frac{2}{3}\\pi r^3 = \\frac{4}{3}\\pi r^3$'
						],
						{ size: 16, lineH: 30, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Squares or cubes?',
			chapter: 'insight',
			title: 'cm² for the skin, cm³ for the inside',
			body: [
				'The same box has surface area 52 cm² and volume 24 cm³. These measure <b>different things</b>. Surface area counts squares on the outside, in cm² or m². Volume counts cubes inside, in cm³ or m³.',
				'A cube 1 m on each side is 100 cm long, wide and tall. It holds 100 × 100 × 100 = <b>1 000 000 cm³</b>, not 100.'
			],
			callout: {
				kind: 'warn',
				text: '1 m = 100 cm, 1 m² = 10 000 cm², and 1 m³ = 1 000 000 cm³. Volume units multiply in three directions.'
			},
			changes: ['− ball, tin and cone', '+ cuboid as net and as cubes', '+ 1 m cube'],
			metrics: { cyl: VOL.cyl, con: VOL.con, sph: VOL.sph },
			scene: {
				entities: {
					...boxNet(50, 45, 15),
					netL: text(110, 225, 'surface area 52 cm²', { size: 16, tone: 'result' }),
					box: isoBox({ ox: 340, oy: 105, s: 26 }, 4, 3, 2, { count: 24, tone: 'blue' }),
					boxL: text(355, 225, 'volume 24 cm³', { size: 16, tone: 'result' }),
					metre: isoCube({ ox: 620, oy: 140, s: 100 }, 1, {
						glass: true,
						labels: { w: '100 cm' }
					}),
					layer: isoBox({ ox: 620, oy: 140, s: 100 }, 1, 1, 0.05, { tone: 'accent' }),
					layerL: text(620, 268, '1 layer: 100 × 100 = 10 000 cubes', { size: 15 }),
					layersL: text(620, 292, '100 layers fill the cube', { size: 15 }),
					work: panel(165, 330, 470, ['1 m³ = 100 × 100 × 100 = 1 000 000 cm³'], {
						size: 18,
						highlight: 0
					})
				}
			}
		},
		{
			short: 'Litres',
			chapter: 'technique',
			title: 'How many litres?',
			body: [
				'A cube 10 cm on each side holds 10 × 10 × 10 = 1000 cm³. That is exactly <b>1 litre</b>. So 1 cm³ is one thousandth of a litre: <b>1 mL</b>.',
				'To change cm³ to litres, divide by 1000. The tin holds 1357.2 cm³ ≈ <b>1.36 L</b>, the ball about 0.90 L and the cone about 0.45 L.'
			],
			changes: ['− 1 m cube', '+ 10 cm cube holding 1 litre', '~ volumes shown in litres'],
			metrics: { cyl: '≈ 1.36 L', con: '≈ 0.45 L', sph: '≈ 0.90 L' },
			scene: {
				entities: {
					// 1 cm = 8 units for the cube, the bottle and the 1 cm cube.
					litre: isoBox({ ox: 110, oy: 115, s: 8 }, 10, 10, 10, {
						glass: true,
						fill: 1,
						labels: { w: '10 cm' }
					}),
					litreL: text(110, 225, 'full: 1 L', { size: 16, tone: 'blue' }),
					// A 1 L bottle: radius 5 cm, height 1000 ÷ 25π ≈ 12.7 cm, now poured out.
					bottle: isoCylinder({ ox: 265, oy: 200, s: 8 }, 5, 1000 / (25 * Math.PI), {
						glass: true,
						fill: 0,
						tone: 'blue'
					}),
					bottleL: text(265, 250, '1 L bottle, emptied', { size: 15 }),
					one: isoCube({ ox: 375, oy: 180, s: 8 }, 1, { tone: 'blue' }),
					oneL: text(375, 212, '1 cm³ = 1 mL', { size: 15 }),
					work: panel(
						440,
						40,
						330,
						[
							'10 × 10 × 10 = 1000 cm³ = 1 L',
							'1 cm³ = 1 mL',
							'tin: 1357.2 cm³ ≈ 1.36 L',
							'cone: 452.4 cm³ ≈ 0.45 L',
							'ball: 904.8 cm³ ≈ 0.90 L'
						],
						{ size: 16, lineH: 32, highlight: 0 }
					),
					ball: ball({ ox: 150, oy: 405, s: 5 }),
					tin: tin({ ox: 400, oy: 405, s: 5 }),
					cone: cone({ ox: 650, oy: 405, s: 5 }),
					ballL: text(150, 300, 'ball ≈ 0.90 L', { size: 17, tone: 'result' }),
					tinL: text(400, 300, 'tin ≈ 1.36 L', { size: 17, tone: 'result' }),
					coneL: text(650, 300, 'cone ≈ 0.45 L', { size: 17, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Volume counts unit cubes inside a solid (cm³, m³).</li><li>Prism or cylinder: volume = base area × height. Cylinder: $\\pi r^2 h$.</li><li>Cone or pyramid: ⅓ × base area × height. Cone: $\\frac{1}{3}\\pi r^2 h$.</li><li>Sphere: ⅔ of the tin that fits it: $\\frac{4}{3}\\pi r^3$. Tin : cone : ball = 3 : 1 : 2.</li><li>1 L = 1000 cm³, 1 mL = 1 cm³, 1 m³ = 1 000 000 cm³.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next, in coordinate geometry: put shapes on a grid of numbers and measure them with algebra.'
			},
			changes: ['+ summary'],
			metrics: { cyl: VOL.cyl, con: VOL.con, sph: VOL.sph },
			scene: {
				entities: {
					tin: tin({ ox: 90, oy: 165, s: 6 }),
					cone: cone({ ox: 220, oy: 165, s: 6 }),
					ball: ball({ ox: 350, oy: 165, s: 6 }),
					// The water each one holds, poured into matching tins: 3 : 1 : 2.
					w0: tin({ ox: 90, oy: 385, s: 6 }, { glass: true, fill: 1, tone: 'blue' }),
					w1: tin({ ox: 220, oy: 385, s: 6 }, { glass: true, fill: 1 / 3, tone: 'blue' }),
					w2: tin({ ox: 350, oy: 385, s: 6 }, { glass: true, fill: 2 / 3, tone: 'blue' }),
					ratio: text(220, 228, 'water each holds: 3 : 1 : 2', { size: 17, tone: 'result' }),
					work: panel(
						440,
						60,
						330,
						[
							'tin: $V = \\pi r^2 h$',
							'cone: $V = \\frac{1}{3}\\pi r^2 h$',
							'ball: $V = \\frac{4}{3}\\pi r^3$',
							'tin : cone : ball = 3 : 1 : 2',
							'1 L = 1000 cm³'
						],
						{ size: 17, title: 'Volume' }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A box measures 20 cm × 10 cm × 5 cm and is full of water. How many litres of water is that?',
			answer: 1,
			unit: 'L',
			explain: 'Volume $= 20 \\times 10 \\times 5 = 1000$ cm³, and 1000 cm³ = 1 L.'
		},
		{
			kind: 'choice',
			question:
				'A cone and a cylinder have the same base and the same height. The cylinder holds 150 cm³. The cone holds…',
			choices: [{ text: '75 cm³' }, { text: '100 cm³' }, { text: '50 cm³', correct: true }],
			explain:
				'A cone is $\\frac{1}{3}$ of the cylinder with the same base and height: $150 \\div 3 = 50$ cm³.'
		}
	]
};

export default lesson;
