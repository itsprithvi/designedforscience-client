import type { Entity, Tone } from '@dfs/engine';
import {
	iso,
	isoBox,
	isoCone,
	isoCylinder,
	isoPrism,
	isoSphere,
	net,
	type IsoFrame,
	type NetFace
} from '@dfs/kit-iso-3d';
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
 * Storyboard: curriculum/06-geometry-and-measurement/17-surface-area.md
 * The party hat (r = 6 cm, h = 8 cm) keeps the id `hat` and its frame HF
 * in every step it appears. Flat pieces are drawn at their own scale
 * (stated beside each helper).
 */

type Entities = Record<string, Entity>;

const HF: IsoFrame = { ox: 210, oy: 320, s: 17 };
const hat = (o: Parameters<typeof isoCone>[3] = {}) =>
	isoCone(HF, 6, 8, { tone: 'given', hidden: true, ...o });
const APEX = iso(HF, 0, 0, 8);
const RIM = { x: HF.ox + Math.SQRT2 * Math.cos(Math.PI / 6) * 6 * HF.s, y: HF.oy };

/* ---------- The 4 × 3 × 2 box and its net ---------- */

const CELL = 22; // 1 cm
const NET_X = 310;
const NET_Y = 40;
const BOX_NET: (NetFace & { w: number; h: number })[] = [
	{ c: 2, r: 2, w: 4, h: 3, tone: 'given', label: '12' },
	{ c: 2, r: 0, w: 4, h: 2, hinge: 'bottom', tone: 'blue', label: '8' },
	{ c: 0, r: 2, w: 2, h: 3, hinge: 'right', tone: 'teal', label: '6' },
	{ c: 6, r: 2, w: 2, h: 3, hinge: 'left', tone: 'teal', label: '6' },
	{ c: 2, r: 5, w: 4, h: 2, hinge: 'top', tone: 'blue', label: '8' }
];
const LID: NetFace & { w: number; h: number } = {
	c: 2,
	r: 7,
	w: 4,
	h: 3,
	hinge: 'top',
	tone: 'given',
	label: '12'
};

/** The box net at fold f (0 flat, 1 closed), with 1 cm squares while it lies flat. */
function boxNet(f: number, x = NET_X, y = NET_Y, cell = CELL, id = 'bn', squares = true): Entities {
	const k = Math.cos((Math.min(1, Math.max(0, f)) * Math.PI) / 2);
	const lift = -(2 * cell) * (1 - k);
	const out: Entities = {
		[id]: net(x, y, cell, BOX_NET, { fold: f }),
		[`${id}Lid`]: net(x, y, cell, [LID], { fold: f, ty: lift })
	};
	if (squares) {
		const a = Math.max(0, 1 - f * 5);
		[...BOX_NET, LID].forEach((q, i) => {
			out[`${id}g${i}`] = grid(x + q.c * cell, y + q.r * cell, q.h, q.w, {
				cell,
				// No region label: the net's own face labels name each face.
				regions: [{ r0: 0, c0: 0, r1: q.h, c1: q.w, tone: q.tone ?? 'blue' }],
				alpha: a,
				ty: q === LID ? lift : 0
			});
		});
	}
	return out;
}

/* ---------- The triangular prism (3-4-5 ends, 10 long) ---------- */

/** Unfolded prism, 1 cm = u: three side rectangles in a row with the two ends on the 4 cm side. */
function prismNet(x0: number, y0: number, u: number, labels = true): Entities {
	const w3 = 3 * u;
	const w4 = 4 * u;
	const w5 = 5 * u;
	const h = 10 * u;
	const out: Entities = {
		s3: rect(x0, y0, w3, h, { tone: 'blue', fill: 0.3 }),
		s4: rect(x0 + w3, y0, w4, h, { tone: 'teal', fill: 0.3 }),
		s5: rect(x0 + w3 + w4, y0, w5, h, { tone: 'blue', fill: 0.3 }),
		e1: polygon([x0 + w3, y0, x0 + w3 + w4, y0, x0 + w3, y0 - 3 * u], {
			tone: 'given',
			fill: 0.4
		}),
		e2: polygon([x0 + w3, y0 + h, x0 + w3 + w4, y0 + h, x0 + w3, y0 + h + 3 * u], {
			tone: 'given',
			fill: 0.4
		})
	};
	if (labels)
		Object.assign(out, {
			l3: text(x0 + w3 / 2, y0 + h / 2, '3', { size: 18 }),
			l4: text(x0 + w3 + w4 / 2, y0 + h / 2, '4', { size: 18 }),
			l5: text(x0 + w3 + w4 + w5 / 2, y0 + h / 2, '5', { size: 18 }),
			lh: text(x0 - 10, y0 + h / 2, '10 cm', { size: 16, anchor: 'end' }),
			lw: text(x0 + (w3 + w4 + w5) / 2, y0 + h + 3 * u + 22, '3 + 4 + 5 = 12 cm', {
				size: 17,
				tone: 'accent'
			})
		});
	return out;
}

/* ---------- The can (r = 3, h = 10) and its net ---------- */

/** Can net, 1 cm = u, label rectangle centred at cx with top y0. */
function canNet(cx: number, y0: number, u: number, highlight = true): Entities {
	const w = 2 * Math.PI * 3 * u;
	const h = 10 * u;
	return {
		cLid: circle(cx, y0 - 3 * u, 3 * u, { filled: true, tone: 'teal' }),
		cLabel: rect(cx - w / 2, y0, w, h, { tone: 'given', fill: 0.35 }),
		cBase: circle(cx, y0 + h + 3 * u, 3 * u, { filled: true, tone: 'teal' }),
		...(highlight
			? {
					cEdge: segment(cx - w / 2, y0, cx + w / 2, y0, { tone: 'accent', width: 5 }),
					cEdgeL: text(cx, y0 + 22, '$2\\pi \\times 3 = 6\\pi$ cm', { size: 17, tone: 'accent' }),
					cH: text(cx - w / 2 - 10, y0 + h / 2, '10 cm', { size: 16, anchor: 'end' })
				}
			: {})
	};
}

/* ---------- The hat's fan (radius 10, angle 216°) ---------- */

const FAN_ANGLE = 216;
const fan = (cx: number, cy: number, r: number, o: Parameters<typeof sector>[5] = {}) =>
	sector(cx, cy, r, 270 - FAN_ANGLE / 2, 270 + FAN_ANGLE / 2, { tone: 'given', ...o });

const lesson: LessonInput = {
	id: 'surface-area',
	title: 'Surface area: unfold and add',
	summary:
		'How much card makes a party hat? Unfold it flat, and Pythagoras finds the one length you are missing.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['3d-shapes-and-nets', 'area-of-a-circle', 'pythagoras-theorem'],
	metrics: [
		{ key: 'SA', label: 'Surface area' },
		{ key: 'l', label: 'Slant height' },
		{ key: 'hat', label: 'Card for hat' }
	],
	goals: [
		{ text: 'Find surface area as the area of the net', step: 2 },
		{ text: 'Find the surface area of prisms and cylinders', step: 4 },
		{
			text: 'Use Pythagoras to find a cone’s slant height, then its curved area $\\pi r l$',
			step: 7
		},
		{ text: 'Know that a sphere’s surface is $4\\pi r^2$', step: 8 }
	],
	steps: [
		{
			short: 'Party hat',
			chapter: 'problem',
			title: 'How much card for one hat?',
			body: [
				'A party hat is a cone with no base. Its radius, from the centre of the bottom to the edge, is 6 cm, and it is 8 cm tall.',
				'How much card do you need to make one? The hat is curved, so you can’t count squares on it directly.'
			],
			changes: ['+ party-hat cone', '+ sheet of card'],
			metrics: { SA: '?', l: '?', hat: '?' },
			scene: {
				entities: {
					hat: hat({ labels: { h: '8 cm', r: '6 cm' } }),
					card: rect(470, 140, 260, 180, { tone: 'given', fill: 0.15, label: 'card: ? cm²' })
				}
			}
		},
		{
			short: 'Unfold the box',
			chapter: 'explore',
			title: 'Surface area is the area of the net',
			body: [
				'The <b>surface area</b> of a solid is the total area of its outside. Unfold the solid into its net and add up the area of every face.',
				'This box has two faces of 4 × 3 = 12, two of 4 × 2 = 8, and two of 3 × 2 = 6. That is <b>52 cm²</b>. Surface area counts squares, so it is in cm² or m².'
			],
			callout: {
				kind: 'warn',
				text: 'Count every face, including the bottom and the back. The net shows them all; a drawing hides half of them.'
			},
			changes: ['− party hat', '+ cuboid unfolding into its net'],
			metrics: { SA: '52 cm²', l: '?', hat: '?' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'fold', label: 'Fold (1 = closed)', min: 0, max: 1, step: 0.05, value: 1 }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const f = Number(v.fold);
				return {
					scene: {
						entities: {
							box: isoBox({ ox: 150, oy: 120, s: 30 }, 4, 3, 2, {
								grid: true,
								hidden: true,
								tone: 'given',
								labels: { w: '4', d: '3', h: '2' },
								alpha: Math.max(0.15, f)
							}),
							...boxNet(f),
							work: panel(510, 70, 260, ['2 × 12 + 2 × 8 + 2 × 6', '= 24 + 16 + 12 = 52 cm²'], {
								highlight: 1
							})
						}
					},
					metrics: { SA: '52 cm²', l: '?', hat: '?' }
				};
			}
		},
		{
			short: 'Walls of a prism',
			chapter: 'derive',
			title: 'Two ends plus one long rectangle',
			body: [
				'A prism has two equal ends. Its side faces are rectangles, all as long as the prism. Lay them flat side by side and they make <b>one long rectangle</b>. Its width is the distance round the end, the end’s perimeter.',
				'So surface area = 2 × end area + perimeter of end × length. Here: 2 × 6 + 12 × 10 = <b>132 cm²</b>.'
			],
			changes: ['− cuboid', '+ triangular prism unfolding'],
			metrics: { SA: '132 cm²', l: '?', hat: '?' },
			scene: {
				entities: {
					prism: isoPrism(
						{ ox: 110, oy: 330, s: 16 },
						[
							[0, 0],
							[4, 0],
							[0, 3]
						],
						10,
						{ hidden: true, tone: 'teal' }
					),
					...prismNet(230, 110, 16),
					work: panel(
						440,
						150,
						340,
						[
							'two ends = 2 × (½ × 3 × 4) = 12 cm²',
							'sides = (3 + 4 + 5) × 10 = 120 cm²',
							'total = 132 cm²'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Unroll the can',
			chapter: 'derive',
			title: 'Surface area of a cylinder',
			body: [
				'A cylinder is like a prism with circle ends. Peel off the label: it is a <b>rectangle</b>. Its height is the can’s height. Its length went once round the circle, so it is the circumference, $2\\pi r$. The curved part is $2\\pi r h$.',
				'Add the two circle ends, $\\pi r^2$ each. Total: <b>$2\\pi r h + 2\\pi r^2$</b>. For this can: 60π + 18π = 78π ≈ <b>245.0 cm²</b> of metal.'
			],
			changes: ['− prism', '+ can unrolling into a rectangle and two circles'],
			metrics: { SA: '245.0 cm²', l: '?', hat: '?' },
			scene: {
				entities: {
					can: isoCylinder({ ox: 110, oy: 350, s: 18 }, 3, 10, {
						tone: 'teal',
						hidden: true,
						labels: { r: '3 cm', h: '10 cm' }
					}),
					...canNet(360, 155, 12),
					work: panel(
						520,
						110,
						260,
						[
							'curved part = $2\\pi r \\times h$',
							'$= 6\\pi \\times 10 = 60\\pi$',
							'two ends = $2 \\times \\pi r^2$',
							'$= 2 \\times 9\\pi = 18\\pi$',
							'total = $78\\pi \\approx 245.0$ cm²'
						],
						{ size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Unroll the hat',
			chapter: 'predict',
			title: 'What is the radius of the fan?',
			body: [
				'Cut the hat from the tip straight down its side, and lay it flat. You get a fan: a <b>sector</b> of a circle, with its point at the hat’s tip.',
				'How long are the fan’s straight edges, its radius?'
			],
			changes: ['~ hat cut and unrolling into a sector'],
			metrics: { SA: '—', l: '?', hat: '?' },
			predict: {
				question: 'The radius of the fan is…',
				choices: [
					{
						text: '8 cm, the height',
						hint: 'The cut runs down the sloping side, not down the middle. Which is longer?'
					},
					{
						text: '6 cm, the base radius',
						hint: 'The base radius is across the bottom. The cut starts at the tip.'
					},
					{ text: 'the length down the side from tip to edge', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const C = { x: 590, y: 190 };
				const r = 110;
				const e1 = {
					x: C.x + r * Math.cos((162 * Math.PI) / 180),
					y: C.y - r * Math.sin((162 * Math.PI) / 180)
				};
				const e2 = {
					x: C.x + r * Math.cos((18 * Math.PI) / 180),
					y: C.y - r * Math.sin((18 * Math.PI) / 180)
				};
				const lab = revealed ? 'slant' : '?';
				const tone = revealed ? 'result' : 'unknown';
				return {
					scene: {
						entities: {
							hat: hat({ labels: { h: '8 cm', r: '6 cm' } }),
							cut: segment(APEX[0], APEX[1], RIM.x, RIM.y, {
								tone: revealed ? 'result' : 'error',
								width: revealed ? 5 : 3,
								dashed: !revealed
							}),
							cutL: text(
								RIM.x + 10,
								(APEX[1] + RIM.y) / 2 - 20,
								revealed ? 'slant height' : 'cut',
								{
									size: 16,
									anchor: 'start',
									tone: revealed ? 'result' : 'error'
								}
							),
							fan: fan(C.x, C.y, r),
							f1: segment(C.x, C.y, e1.x, e1.y, { tone: revealed ? 'result' : 'ink', width: 3 }),
							f2: segment(C.x, C.y, e2.x, e2.y, { tone: revealed ? 'result' : 'ink', width: 3 }),
							q1: text((C.x + e1.x) / 2 - 4, (C.y + e1.y) / 2 - 22, lab, { size: 18, tone }),
							q2: text((C.x + e2.x) / 2 + 4, (C.y + e2.y) / 2 - 22, lab, { size: 18, tone })
						}
					},
					metrics: { SA: '—', l: revealed ? 'slant height' : '?', hat: '?' }
				};
			}
		},
		{
			short: 'The slant height',
			chapter: 'derive',
			title: 'Pythagoras finds the slant',
			body: [
				'The distance from the tip down the side to the edge of the base is the <b>slant height</b>, $l$. It is the fan’s radius.',
				'The height, the base radius and the slant height make a <b>right triangle</b>, with the right angle at the centre of the base. The slant height is the hypotenuse. By Pythagoras, $l^2 = 6^2 + 8^2 = 100$, so <b>$l = 10$ cm</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The height (8 cm) goes straight down the middle. The slant height (10 cm) runs down the side. Unrolling uses the slant height.'
			},
			changes: ['+ right triangle inside the cone'],
			metrics: { SA: '—', l: '10 cm', hat: '?' },
			scene: {
				entities: {
					hat: hat({ alpha: 0.6 }),
					tri: polygon([APEX[0], APEX[1], HF.ox, HF.oy, RIM.x, RIM.y], {
						tone: 'accent',
						fill: 0.25,
						width: 3
					}),
					ra: angle(HF.ox, HF.oy, 0, 90, { r: 18, tone: 'ink' }),
					hL: text(HF.ox - 12, (APEX[1] + HF.oy) / 2, '8 cm', { size: 17, anchor: 'end' }),
					rL: text((HF.ox + RIM.x) / 2, HF.oy + 18, '6 cm', { size: 17 }),
					lL: text((APEX[0] + RIM.x) / 2 + 16, (APEX[1] + RIM.y) / 2 - 10, '$l$', {
						size: 22,
						anchor: 'start',
						tone: 'result'
					}),
					work: panel(
						430,
						150,
						340,
						['$l^2 = 6^2 + 8^2 = 36 + 64 = 100$', '$l = \\sqrt{100} = 10$ cm'],
						{ highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Area of the fan',
			chapter: 'derive',
			title: 'Curved surface of a cone: $\\pi r l$',
			body: [
				'The fan’s curved edge wrapped round the base, so it is $2\\pi r = 12\\pi$ long. The whole circle of radius 10 would be $20\\pi$ round. So the fan is $\\frac{12\\pi}{20\\pi} = \\frac{3}{5}$ of that circle, and its area is $\\frac{3}{5} \\times \\pi \\times 10^2 = 60\\pi$.',
				'The hat needs <b>about 188.5 cm²</b> of card. In general the fan is $\\frac{r}{l}$ of the circle, so the curved area of a cone is $\\frac{r}{l} \\times \\pi l^2 = $ <b>$\\pi r l$</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A closed cone also has a circle base. Total surface = $\\pi r l + \\pi r^2$. For this cone: $60\\pi + 36\\pi = 96\\pi \\approx 301.6$ cm².'
			},
			changes: ['+ ghost full circle behind the fan', '~ hat = 188.5 cm²'],
			metrics: { SA: '188.5 cm²', l: '10 cm', hat: '188.5 cm²' },
			scene: {
				entities: {
					fan: fan(220, 215, 150, { ghost: true }),
					edge: arc(220, 215, 150, 270 - FAN_ANGLE / 2, 270 + FAN_ANGLE / 2, {
						tone: 'accent'
					}),
					rad: segment(
						220,
						215,
						220 + 150 * Math.cos((18 * Math.PI) / 180),
						215 - 150 * Math.sin((18 * Math.PI) / 180),
						{
							width: 2.5,
							label: '10 cm'
						}
					),
					edgeL: text(220, 395, 'curved edge $= 12\\pi$', { size: 17, tone: 'accent' }),
					fullL: text(220, 40, 'whole circle: $20\\pi$ round', { size: 16, tone: 'muted' }),
					work: panel(
						410,
						90,
						370,
						[
							'fraction of the full circle',
							'$= 12\\pi \\div 20\\pi = \\frac{3}{5}$',
							'fan area $= \\frac{3}{5} \\times \\pi \\times 10^2 = 60\\pi \\approx 188.5$ cm²',
							'in general: $\\frac{r}{l} \\times \\pi l^2 = \\pi r l$'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'The ball’s skin',
			chapter: 'insight',
			title: 'Surface of a sphere: $4\\pi r^2$',
			body: [
				'A sphere has no net, so you can’t unfold it. But peel an orange and press the peel flat: it fills <b>four circles</b> as wide as the orange. A sphere’s surface area is <b>$4\\pi r^2$</b>.',
				'Archimedes proved this exactly. The ball’s surface equals the curved side of a tin that fits it, $2\\pi r \\times 2r = 4\\pi r^2$. Near the top, a band of the ball is a small ring, but it is tilted, so it is wider along its slope. The two effects cancel exactly. For radius 6: 144π ≈ <b>452.4 cm²</b>.'
			],
			changes: [
				'− hat and fan',
				'+ orange peel filling four circles',
				'+ ball in tin with matching bands'
			],
			metrics: { SA: '452.4 cm²', l: '—', hat: '188.5 cm²' },
			scene: {
				entities: (() => {
					const s = 8;
					const R = Math.sqrt(1.5) * 6 * s;
					const out: Entities = {
						orange: isoSphere({ ox: 95, oy: 150, s }, 6, { tone: 'accent' })
					};
					[225, 345, 465, 585].forEach((x, i) => {
						out[`peel${i}`] = circle(x, 102, R - 3, { filled: true, tone: 'accent' });
					});
					out.peelL = text(405, 185, 'the peel fills 4 circles of radius $r$', { size: 16 });
					const tin: IsoFrame = { ox: 110, oy: 395, s };
					const ball: IsoFrame = { ox: 270, oy: 395, s };
					out.tin = isoCylinder(tin, 6, 12, { glass: true });
					out.ball = isoSphere(ball, 6, { tone: 'accent' });
					// Matching 1 cm bands at the same heights through both.
					const bands: [number, Tone][] = [
						[5.5, 'blue'],
						[10.3, 'teal']
					];
					bands.forEach(([z, tone], i) => {
						const rz = Math.sqrt(36 - (z + 0.5 - 6) ** 2);
						out[`tb${i}`] = isoCylinder({ ...tin, oy: tin.oy - z * s }, 6, 1, { tone });
						out[`bb${i}`] = isoCylinder({ ...ball, oy: ball.oy - z * s }, rz, 1, { tone });
					});
					out.bandL = text(190, 228, 'same area', { size: 16, tone: 'blue' });
					out.work = panel(
						400,
						250,
						380,
						[
							'sphere $= 4 \\times \\pi r^2$',
							'$=$ tin’s curved side $= 2\\pi r \\times 2r = 4\\pi r^2$',
							'$r = 6$: $4\\pi \\times 36 = 144\\pi \\approx 452.4$ cm²'
						],
						{ size: 16, highlight: 2 }
					);
					return out;
				})()
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Surface area = total area of the outside = area of the net. Units: cm², m².</li><li>Prism: 2 × end area + perimeter of end × length.</li><li>Cylinder: $2\\pi r h + 2\\pi r^2$ (a rectangle and two circles).</li><li>Cone: find the slant height with Pythagoras, $l^2 = r^2 + h^2$. Curved area $= \\pi r l$; add $\\pi r^2$ for the base.</li><li>Sphere: $4\\pi r^2$, four circles of the same radius.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: not the skin but the space inside. Volume, by stacking layers and pouring water.'
			},
			changes: ['+ summary cards'],
			metrics: { SA: '—', l: '10 cm', hat: '188.5 cm²' },
			scene: {
				entities: {
					...boxNet(0, 54, 85, 9, 'k1', false),
					...prismNet(191, 115, 9, false),
					...canNet(400, 135, 6, false),
					hfan: fan(555, 140, 60),
					htri: polygon([530, 225, 530, 261, 557, 261], { tone: 'accent', fill: 0.3 }),
					...Object.fromEntries(
						[
							[682, 122],
							[738, 122],
							[682, 178],
							[738, 178]
						].map(([x, y], i) => [`o${i}`, circle(x!, y!, 26, { filled: true, tone: 'accent' })])
					),
					// Staggered in two rows so the longer captions don't run into each other.
					t1: text(90, 300, 'area of the net', { size: 15 }),
					t2: text(245, 332, '2 ends + long rectangle', { size: 15 }),
					t3: text(400, 300, 'rectangle + 2 circles', { size: 15 }),
					t4: text(555, 332, 'fan: $\\pi r l$', { size: 15 }),
					t5: text(710, 300, '4 circles: $4\\pi r^2$', { size: 15 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the surface area of a cube with edges of 3 cm?',
			answer: 54,
			unit: 'cm²',
			explain: 'Its net is 6 squares, each $3 \\times 3 = 9$ cm²: $6 \\times 9 = 54$ cm².'
		},
		{
			kind: 'choice',
			question: 'A cone has base radius 3 cm and height 4 cm. Its curved surface area is…',
			choices: [
				{ text: '$12\\pi$ cm²' },
				{ text: '$15\\pi$ cm²', correct: true },
				{ text: '$9\\pi$ cm²' }
			],
			explain:
				'First the slant height: $l = \\sqrt{3^2 + 4^2} = 5$. Then $\\pi r l = \\pi \\times 3 \\times 5 = 15\\pi$. $12\\pi$ wrongly uses the height.'
		}
	]
};

export default lesson;
