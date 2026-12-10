import type { Entity } from '@dfs/engine';
import {
	angle,
	arc,
	circle,
	dot,
	grid,
	panel,
	polygon,
	ray,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/09-symmetry-and-transformations.md
 * Every copy is the original shape plus placement props: petals turn about
 * the pattern's centre (turn/origin), the translated flag slides (tx/ty), the
 * mirror image flips (flipX about the mirror line) and the tracing-paper
 * copies are the same shape with alpha. Ids stay fixed so they animate.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;

/* ---------- The petal pattern (steps 1 and 8) ---------- */

const C0: Pt = [400, 235];
/** One kite-shaped petal pointing right from the centre. */
const PETAL = [410, 235, 470, 200, 550, 235, 470, 270];
/** The dot on the petal's left edge (seen looking outward), so turns are visible. */
const PETAL_DOT: Pt = [462, 220];

/** A point turned `a` degrees anticlockwise about the pattern centre. */
const turnPt = ([x, y]: Pt, a: number): Pt => [
	C0[0] + (x - C0[0]) * Math.cos(rad(a)) + (y - C0[1]) * Math.sin(rad(a)),
	C0[1] - (x - C0[0]) * Math.sin(rad(a)) + (y - C0[1]) * Math.cos(rad(a))
];

/** Four petals. `place` moves/shrinks the whole pattern (for step 8). */
function petals(known: boolean, place: Record<string, unknown> = {}): Entities {
	const out: Entities = {};
	for (let i = 0; i < 4; i++) {
		const first = i === 0;
		const p = { turn: 90 * i, origin: C0, ...place };
		out[`p${i}`] = polygon(PETAL, {
			tone: first ? 'accent' : known ? 'blue' : 'muted',
			fill: first || known ? 0.45 : 0,
			dashed: !first && !known,
			...p
		});
		out[`pd${i}`] = dot(PETAL_DOT[0], PETAL_DOT[1], { r: 6, tone: 'ink', ...p });
		if (!first && !known) {
			const [x, y] = turnPt([490, 250], 90 * i);
			out[`pq${i}`] = text(x, y, '?', { size: 22, tone: 'unknown' });
		}
	}
	return out;
}

/* ---------- Squared paper (steps 4–6) ---------- */

const CELL = 36;
const GX = 112;
const GY = 45;
const gx = (c: number) => GX + CELL * c;
const gy = (r: number) => GY + CELL * r;
const paper = () => ({ g: grid(GX, GY, 10, 16, { cell: CELL }) });

/** Flag with its foot at grid (c, r): pole 3 squares up, flag 2 squares wide at the top. */
const flag = (c: number, r: number) => [
	gx(c),
	gy(r),
	gx(c),
	gy(r - 3),
	gx(c + 2),
	gy(r - 2.5),
	gx(c),
	gy(r - 2)
];
const flagCorners = (c: number, r: number): [number, number][] => [
	[c, r],
	[c, r - 3],
	[c + 2, r - 2.5],
	[c, r - 2]
];

/** Rows counted down from the top, so the drag frame's y runs downward. */
const PAPER_FRAME: Frame = {
	x: GX,
	y: GY,
	w: 16 * CELL,
	h: 10 * CELL,
	xmin: 0,
	xmax: 16,
	ymin: 10,
	ymax: 0
};
const MIRROR_X = gx(8);

function reflection(c: number, r: number): Entities {
	const out: Entities = {
		...paper(),
		m: segment(MIRROR_X, 32, MIRROR_X, 418, { dashed: true, width: 3, tone: 'error' }),
		mL: text(MIRROR_X + 16, 30, 'm', { size: 18, tone: 'error' })
	};
	flagCorners(c, r).forEach(([cc, rr], i) => {
		out[`perp${i}`] = segment(gx(cc), gy(rr), gx(16 - cc), gy(rr), {
			dashed: true,
			width: 1.5,
			tone: 'muted'
		});
	});
	out.F = polygon(flag(c, r), { tone: 'given', fill: 0.6 });
	out.F2 = polygon(flag(c, r), {
		tone: 'blue',
		fill: 0.6,
		tx: 0,
		ty: 0,
		flipX: -1,
		origin: [MIRROR_X, 0]
	});
	const d = 8 - (c + 2);
	if (d > 0) {
		const y = gy(r - 2.5) - 14;
		out.dL = text((gx(c + 2) + MIRROR_X) / 2, y, String(d), { size: 18, tone: 'accent' });
		out.dR = text((gx(14 - c) + MIRROR_X) / 2, y, String(d), { size: 18, tone: 'accent' });
	}
	out.hF = dot(gx(c), gy(r), { r: 8, tone: 'accent' });
	out.Fl = text(gx(c) - 16, gy(r) - 20, 'F', { size: 18 });
	out.F2l = text(gx(16 - c) + 16, gy(r) - 20, 'F′', { size: 18 });
	return out;
}

/* ---------- Rotation about O (step 6) ---------- */

const O6: Pt = [gx(7), gy(5)];

/* ---------- Enlargement (step 7): its own finer paper ---------- */

const EC = 28;
const EO: Pt = [80 + EC, 40 + 12 * EC];
const ep = (rx: number, ry: number): number[] => [EO[0] + EC * rx, EO[1] - EC * ry];
const TRI: Pt[] = [
	[1, 1],
	[3, 1],
	[1, 4]
];
const nice = (v: number) => String(Math.round(v * 100) / 100);

function enlargement(k: number): Entities {
	const out: Entities = { g: grid(80, 40, 13, 12, { cell: EC }) };
	TRI.forEach(([x, y], i) => {
		const len = 3 * Math.hypot(x, y) * EC + 10;
		out[`ray${i}`] = ray(EO[0], EO[1], (Math.atan2(y, x) * 180) / Math.PI, len, {
			tone: 'muted',
			dashed: true
		});
	});
	out.T = polygon(
		TRI.flatMap(([x, y]) => ep(x, y)),
		{ tone: 'given', fill: 0.5, label: 'T' }
	);
	out.T2 = polygon(
		TRI.flatMap(([x, y]) => ep(k * x, k * y)),
		{
			tone: 'result',
			fill: 0.15,
			width: 3,
			label: k > 1 ? 'T′' : undefined,
			sideLabels: k >= 2 ? [nice(2 * k), '', nice(3 * k)] : undefined
		}
	);
	if (k === 2)
		out.mid = polygon([...ep(4, 2), ...ep(4, 5), ...ep(2, 5)], {
			dashed: true,
			fill: 0,
			tone: 'result'
		});
	out.O = dot(EO[0], EO[1], { r: 7, tone: 'ink', label: 'O', labelPos: 'below' });
	return out;
}

/* ---------- Step 3: shapes turning on a pin ---------- */

const SHAPES: Record<
	string,
	{ pts: number[]; mark: Pt; step: number; order: number; lines: number; name: string }
> = {
	square: {
		pts: [300, 135, 500, 135, 500, 335, 300, 335],
		mark: [312, 147],
		step: 90,
		order: 4,
		lines: 4,
		name: 'square'
	},
	triangle: {
		pts: [400, 115, 400 - 120 * Math.cos(rad(30)), 295, 400 + 120 * Math.cos(rad(30)), 295],
		mark: [400, 132],
		step: 120,
		order: 3,
		lines: 3,
		name: 'equilateral triangle'
	},
	s: {
		pts: [375, 185, 475, 185, 475, 235, 425, 235, 425, 285, 325, 285, 325, 235, 375, 235],
		mark: [463, 197],
		step: 180,
		order: 2,
		lines: 0,
		name: 'S-shape'
	}
};
const PIN: Pt = [400, 235];

/** Recap icon: a triangle with its corners `d` along the rays at 20°, 50° and 80° from c. */
const fromCentre = ([x, y]: Pt, d: number) =>
	[20, 50, 80].flatMap((a) => [x + d * Math.cos(rad(a)), y - d * Math.sin(rad(a))]);

const lesson: LessonInput = {
	id: 'symmetry-and-transformations',
	title: 'Symmetry, translation, rotation, reflection, enlargement',
	summary:
		'Slide it, turn it, flip it, zoom it. Four moves build every rangoli, logo and tiled floor.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['points-lines-and-angles'],
	metrics: [
		{ key: 'lines', label: 'Lines of symmetry' },
		{ key: 'order', label: 'Order' },
		{ key: 'move', label: 'Move' },
		{ key: 'k', label: 'Scale factor' }
	],
	goals: [
		{ text: 'Find lines of symmetry and the order of rotational symmetry', step: 3 },
		{ text: 'Describe a translation, a reflection and a rotation exactly', step: 6 },
		{ text: 'Enlarge a shape from a centre by a scale factor', step: 7 },
		{ text: 'Know which moves keep size and which keep only shape', step: 8 }
	],
	steps: [
		{
			short: 'One piece, many copies',
			chapter: 'problem',
			title: 'How was this pattern made?',
			body: [
				'This pattern is made from one petal, copied three more times. The copies are not drawn again from scratch.',
				'What exactly was done to the first petal to make the others?'
			],
			changes: ['+ pattern of four petals, one highlighted'],
			metrics: { lines: '?', order: '?', move: '?', k: '?' },
			scene: { entities: { ...petals(false), c: dot(C0[0], C0[1], { r: 5, tone: 'ink' }) } }
		},
		{
			short: 'Fold lines',
			chapter: 'predict',
			title: 'Line symmetry',
			body: [
				'If you can fold a shape so the two halves land <b>exactly</b> on each other, the fold is a <b>line of symmetry</b> (or mirror line). A heart has one.',
				'How many lines of symmetry does a rectangle have?'
			],
			callout: {
				kind: 'warn',
				text: 'Folding a rectangle along a diagonal does not work: the corners stick out. A rectangle that is not a square has only 2 lines of symmetry. A square has 4.'
			},
			changes: ['− pattern', '+ folding heart', '+ rectangle with four candidate fold lines'],
			metrics: { lines: '?', order: '?', move: 'fold', k: '?' },
			predict: {
				question: 'How many lines of symmetry does this rectangle have?',
				choices: [
					{ text: '2', correct: true },
					{ text: '4', hint: 'Watch the diagonal fold. Do the corners land on each other?' },
					{ text: '0', hint: 'Try folding it in half from top to bottom.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => {
				const heartPts: number[] = [];
				for (let i = 0; i < 48; i++) {
					const t = (i / 48) * 2 * Math.PI;
					const x = 16 * Math.sin(t) ** 3;
					const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
					heartPts.push(150 + 4.6 * x, 225 - 4.6 * y);
				}
				// The rectangle reflected in its diagonal: the same rectangle turned by twice the diagonal's angle.
				const tilt = (2 * Math.atan2(160, 280) * 180) / Math.PI;
				const ok = revealed ? 'result' : 'muted';
				const bad = revealed ? 'error' : 'muted';
				return {
					scene: {
						entities: {
							heart: polygon(heartPts, { tone: 'error', fill: 0.35 }),
							hfold: segment(150, 135, 150, 315, { dashed: true, width: 2.5, tone: 'result' }),
							hl: text(150, 360, 'heart: 1 line', { size: 16 }),
							...(revealed
								? {
										ghost: rect(360, 155, 280, 160, {
											tone: 'error',
											fill: 0.15,
											alpha: 0.6,
											dashed: true,
											turn: tilt,
											origin: [500, 235]
										})
									}
								: {}),
							box: rect(360, 155, 280, 160, { tone: 'blue', fill: 0.3 }),
							f1: segment(500, 135, 500, 335, { dashed: true, width: 3, tone: ok }),
							f2: segment(340, 235, 660, 235, { dashed: true, width: 3, tone: ok }),
							f3: segment(346, 147, 654, 323, { dashed: true, width: 3, tone: bad }),
							f4: segment(346, 323, 654, 147, { dashed: true, width: 3, tone: bad }),
							...(revealed
								? {
										verdict: text(500, 40, 'middle folds match ✓ · diagonal folds don’t ✗', {
											size: 18,
											tone: 'result'
										})
									}
								: {})
						}
					},
					metrics: { lines: revealed ? 2 : '?', order: '?', move: 'fold', k: '?' }
				};
			}
		},
		{
			short: 'Turning to match',
			chapter: 'explore',
			title: 'Rotational symmetry',
			body: [
				'Pin a shape at its centre and turn it. Count how many times it fits <b>exactly</b> on its outline during one full turn. That number is its <b>order of rotational symmetry</b>.',
				'A square fits 4 times (every 90°), so its order is 4. An equilateral triangle: order 3. A shape that only fits once, at the end of the full turn, has order 1: no rotational symmetry.'
			],
			changes: ['− rectangle', '+ square turning on a pin'],
			metrics: { lines: 4, order: 4, move: 'turn', k: '?' },
			interact: {
				kind: 'toggle',
				key: 'shape',
				label: 'Shape',
				value: 'square',
				options: [
					{ value: 'square', label: 'Square' },
					{ value: 'triangle', label: 'Equilateral triangle' },
					{ value: 's', label: 'S-shape' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const s = SHAPES[String(v.shape)] ?? SHAPES.square!;
				const fits = Array.from({ length: s.order }, (_, i) => String(i + 1)).join(', ');
				return {
					scene: {
						entities: {
							outline: polygon(s.pts, { dashed: true, fill: 0, tone: 'muted' }),
							shape: polygon(s.pts, {
								tone: 'accent',
								fill: 0.4,
								turn: -s.step,
								origin: PIN
							}),
							mark: dot(s.mark[0], s.mark[1], { r: 7, tone: 'ink', turn: -s.step, origin: PIN }),
							pin: dot(PIN[0], PIN[1], { r: 5, tone: 'ink' }),
							turnArc: arc(PIN[0], PIN[1], 150, 60, 60 - s.step, { arrow: true, tone: 'blue' }),
							turnL: text(150, 150, `turned ${s.step}° clockwise: it fits`, {
								size: 16,
								bold: false
							}),
							count: text(150, 250, `fits: ${fits}`, { size: 22, tone: 'result' }),
							name: text(150, 300, `${s.name}: order ${s.order}`, { size: 16 })
						}
					},
					metrics: { lines: s.lines, order: s.order, move: 'turn', k: '?' }
				};
			}
		},
		{
			short: 'Sliding',
			chapter: 'explore',
			title: 'Translation: slide without turning',
			body: [
				'A <b>translation</b> slides a shape. Every point moves the <b>same distance in the same direction</b>. Nothing turns and nothing flips.',
				'To describe it, say how far across and how far up or down: here, <b>6 squares right and 2 squares up</b>. The flag keeps its size, its shape and the way it faces.'
			],
			changes: ['− turning shapes', '+ grid, flag and its translated copy'],
			metrics: { lines: '—', order: '—', move: 'translation', k: '?' },
			scene: {
				entities: {
					...paper(),
					...Object.fromEntries(
						flagCorners(2, 8).map(([c, r], i) => [
							`v${i}`,
							segment(gx(c), gy(r), gx(c + 6), gy(r - 2), {
								arrow: 'end',
								width: 2,
								tone: 'muted',
								dashed: true
							})
						])
					),
					F: polygon(flag(2, 8), { tone: 'given', fill: 0.6 }),
					F2: polygon(flag(2, 8), {
						tone: 'blue',
						fill: 0.6,
						tx: 6 * CELL,
						ty: -2 * CELL,
						flipX: 1,
						origin: [MIRROR_X, 0]
					}),
					Fl: text(gx(2) - 16, gy(8) - 20, 'F', { size: 18 }),
					F2l: text(gx(10) + 16, gy(6) - 10, 'F′', { size: 18 }),
					vec: text(gx(6), gy(8) + 10, '6 right, 2 up', { size: 18, tone: 'accent' })
				}
			}
		},
		{
			short: 'Mirror',
			chapter: 'derive',
			title: 'Reflection: same distance, other side',
			body: [
				'A <b>reflection</b> flips a shape over a mirror line. Every point goes <b>straight across</b> the line, at a right angle to it, and lands the <b>same distance</b> on the other side.',
				'Why? Fold the page along the mirror line: each point lands on its image. A point 2 squares from the mirror lands 2 squares on the other side. The shape keeps its size, but now faces the other way, as in a real mirror.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t slide the shape across the mirror. Measure each corner’s distance to the mirror, straight across, and copy it on the other side.'
			},
			changes: ['− translation arrow and F′', '+ mirror line and reflected flag'],
			metrics: { lines: '—', order: '—', move: 'reflection', k: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'hF',
						label: 'the foot of flag F',
						frame: PAPER_FRAME,
						x: { key: 'fc', min: 0, max: 6, step: 1, value: 4 },
						y: { key: 'fr', min: 3, max: 10, step: 1, value: 8 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => ({ scene: { entities: reflection(Number(v.fc), Number(v.fr)) } })
		},
		{
			short: 'Turning about a point',
			chapter: 'explore',
			title: 'Rotation: centre, angle, direction',
			body: [
				'A <b>rotation</b> turns a shape about a fixed point, called the <b>centre of rotation</b>. To describe it, give three things: the centre, the angle, and the direction (clockwise or anticlockwise).',
				'Every point stays the <b>same distance</b> from the centre and turns through the <b>same angle</b>. The foot of the flag was 3 squares right of O; after 90° clockwise, it is 3 squares below O.'
			],
			changes: ['− mirror and its image', '+ centre O and the flag turned 90° clockwise'],
			metrics: { lines: '—', order: '—', move: 'rotation 90° clockwise', k: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'Turn (clockwise)', min: 0, max: 360, step: 15, value: 90 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const full = a === 0 || a === 360;
				return {
					scene: {
						entities: {
							...paper(),
							...(a === 360
								? { path: circle(O6[0], O6[1], 3 * CELL, { dashed: true, tone: 'accent' }) }
								: a > 0
									? {
											path: arc(O6[0], O6[1], 3 * CELL, 0, -a, {
												dashed: true,
												tone: 'accent',
												arrow: true
											})
										}
									: {}),
							F: polygon(flag(10, 5), { tone: 'given', fill: 0.6 }),
							Ft: polygon(flag(10, 5), {
								tone: 'blue',
								fill: 0.5,
								alpha: 0.55,
								turn: -a,
								origin: O6
							}),
							...(full
								? {}
								: { at: angle(O6[0], O6[1], -a, 0, { r: 30, tone: 'accent', label: `${a}°` }) }),
							O: dot(O6[0], O6[1], { r: 7, tone: 'ink' }),
							Ol: text(O6[0] - 18, O6[1] - 18, 'O', { size: 18 })
						}
					},
					metrics: {
						lines: '—',
						order: '—',
						move: a === 0 ? 'rotation 0°' : `rotation ${a}° clockwise`,
						k: '?'
					}
				};
			}
		},
		{
			short: 'Zoom from a point',
			chapter: 'derive',
			title: 'Enlargement: centre and scale factor',
			body: [
				'An <b>enlargement</b> zooms a shape from a centre. Each image point lies on the ray from the centre through the original point, <b>k times as far away</b>. The number k is the <b>scale factor</b>. Here k = 2.',
				'Every side becomes 2 times as long: legs 2 and 3 become 4 and 6. The angles do not change. But look inside: <b>4 copies</b> of the small triangle fit in the big one, because it is 2 times as long and 2 times as tall.'
			],
			callout: {
				kind: 'insight',
				text: 'A scale factor between 0 and 1 shrinks the shape. k = ½ makes every length half as long.'
			},
			changes: ['− rotation', '+ centre O, rays, triangle and its enlargement'],
			metrics: { lines: '—', order: '—', move: 'enlargement', k: 2 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Scale factor $k$', min: 0.5, max: 3, step: 0.5, value: 2 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = Number(v.k);
				return {
					scene: {
						entities: {
							...enlargement(k),
							work: panel(
								450,
								80,
								320,
								[
									`scale factor $k = ${nice(k)}$`,
									'T: legs 2 and 3',
									`T′: legs ${nice(2 * k)} and ${nice(3 * k)}`,
									'angles: unchanged',
									k === 2 ? '4 copies of T fit inside T′' : `lengths × ${nice(k)}`
								],
								{ highlight: 2 }
							)
						}
					},
					metrics: { lines: '—', order: '—', move: 'enlargement', k }
				};
			}
		},
		{
			short: 'What stays the same',
			chapter: 'insight',
			title: 'Back to the pattern',
			body: [
				'The pattern is one petal, <b>rotated 90°</b> about the centre three times. So it has rotational symmetry of order 4.',
				'Slides, flips and turns never change size or shape: the copy is an exact match. An enlargement keeps the shape and all the angles, but changes the size.'
			],
			changes: ['− grid', '+ pattern rebuilt by rotation', '+ summary table'],
			metrics: { lines: 0, order: 4, move: 'rotation 90°', k: 1 },
			scene: {
				entities: {
					...petals(true, { tx: -250, ty: -10, scale: 0.8 }),
					trace: polygon(PETAL, {
						dashed: true,
						fill: 0.1,
						tone: 'ink',
						alpha: 0.6,
						tx: -250,
						ty: -10,
						scale: 0.8,
						turn: 90,
						origin: C0
					}),
					c: dot(150, 225, { r: 5, tone: 'ink' }),
					...Object.fromEntries(
						[0, 1, 2].map((i) => [
							`turn${i}`,
							arc(150, 225, 126, 15 + 90 * i, 75 + 90 * i, {
								arrow: true,
								tone: 'accent',
								label: '90°'
							})
						])
					),
					keeps: table(
						288,
						130,
						[
							['move', 'size kept?', 'shape kept?', 'faces same way?'],
							['translation', 'yes', 'yes', 'yes'],
							['reflection', 'yes', 'yes', 'no (flipped)'],
							['rotation', 'yes', 'yes', 'turned'],
							['enlargement', 'no', 'yes (angles kept)', 'yes']
						],
						{ colW: [105, 90, 155, 135], size: 14, highlightRow: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Line of symmetry: a fold where the halves match. Order of rotational symmetry: matches in one full turn.</li><li>Translation: every point slides the same distance in the same direction.</li><li>Reflection: every point goes straight across the mirror, same distance on the other side.</li><li>Rotation: give the centre, the angle and the direction.</li><li>Enlargement: give the centre and the scale factor; lengths × k, angles unchanged.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later: a small grid of numbers, called a matrix, can do each of these moves to every point at once.'
			},
			changes: ['+ summary icons'],
			metrics: { lines: 0, order: 4, move: '—', k: '—' },
			scene: {
				entities: {
					// Translation: an arrow.
					i1: segment(55, 215, 165, 185, { arrow: 'end', width: 5, tone: 'accent' }),
					// Reflection: a mirror with a shape and its flipped image.
					i2m: segment(300, 140, 300, 260, { dashed: true, width: 3, tone: 'error' }),
					i2a: polygon([290, 170, 290, 230, 240, 230], { tone: 'given', fill: 0.5 }),
					i2b: polygon([290, 170, 290, 230, 240, 230], {
						tone: 'blue',
						fill: 0.5,
						flipX: -1,
						origin: [300, 0]
					}),
					// Rotation: a curved arrow round a dot.
					i3d: dot(500, 200, { r: 6, tone: 'ink' }),
					i3a: arc(500, 200, 50, 120, -150, { arrow: true, tone: 'accent' }),
					// Enlargement: rays from a dot.
					i4d: dot(640, 250, { r: 6, tone: 'ink' }),
					i4r0: ray(640, 250, 20, 130, { tone: 'muted' }),
					i4r1: ray(640, 250, 50, 130, { tone: 'muted' }),
					i4r2: ray(640, 250, 80, 130, { tone: 'muted' }),
					i4s: polygon(fromCentre([640, 250], 45), { tone: 'given', fill: 0.5 }),
					i4b: polygon(fromCentre([640, 250], 105), { tone: 'result', fill: 0.25 }),
					n1: text(110, 300, 'translation', { size: 18 }),
					n2: text(300, 300, 'reflection', { size: 18 }),
					n3: text(500, 300, 'rotation', { size: 18 }),
					n4: text(690, 300, 'enlargement', { size: 18 }),
					s1: text(110, 330, 'slide', { size: 16, tone: 'muted', bold: false }),
					s2: text(300, 330, 'flip', { size: 16, tone: 'muted', bold: false }),
					s3: text(500, 330, 'turn', { size: 16, tone: 'muted', bold: false }),
					s4: text(690, 330, 'zoom', { size: 16, tone: 'muted', bold: false })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the order of rotational symmetry of an equilateral triangle?',
			answer: 3,
			explain:
				'It looks the same after turns of 120°, 240° and 360°: three matches in one full turn.'
		},
		{
			kind: 'choice',
			question: 'A triangle is enlarged with scale factor 2. What happens to its angles?',
			choices: [
				{ text: 'They double' },
				{ text: 'They halve' },
				{ text: 'They stay the same', correct: true }
			],
			explain:
				'Enlargement multiplies lengths by the scale factor, but the shape is unchanged, so every angle stays the same.'
		}
	]
};

export default lesson;
