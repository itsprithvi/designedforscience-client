import type { Entity, Tone } from '@dfs/engine';
import {
	angle,
	counter,
	dot,
	circle,
	panel,
	pie,
	polygon,
	ray,
	rect,
	segment,
	table,
	text,
	type AngleEntity
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/08-quadrilaterals-and-polygons.md
 * The honeycomb cell keeps the id `hex` from the honeycomb (step 1) into the
 * row of polygons (step 2) and back as the big hexagon (steps 6–7).
 * The family tree (step 8) is drawn from small polygons, text and segments,
 * because the kit's `tree` nodes are too small for shape drawings.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
/** Direction from p to q in degrees, counter-clockwise as on paper. */
const dir = (p: Pt, q: Pt) => deg(Math.atan2(p[1] - q[1], q[0] - p[0]));

/** Vertices of a regular n-gon, the first at angle `start` (degrees), going anticlockwise. */
function vertices(cx: number, cy: number, R: number, n: number, start = 90): Pt[] {
	return Array.from({ length: n }, (_, k) => {
		const a = rad(start + (360 * k) / n);
		return [cx + R * Math.cos(a), cy - R * Math.sin(a)] as Pt;
	});
}
const flat = (pts: Pt[]) => pts.flat();

/** Interior angle mark at each corner of a regular n-gon. */
function regularArcs(
	id: string,
	cx: number,
	cy: number,
	R: number,
	n: number,
	start: number,
	o: Partial<AngleEntity> = {}
): Entities {
	const out: Entities = {};
	vertices(cx, cy, R, n, start).forEach(([x, y], k) => {
		const phi = start + (360 * k) / n;
		out[`${id}${k}`] = angle(x, y, phi + 90 + 180 / n, phi + 270 - 180 / n, o);
	});
	return out;
}

/** The angle mark at v inside the corner between the directions to p and q. */
function arcAt(v: Pt, p: Pt, q: Pt, o: Partial<AngleEntity> = {}) {
	const d1 = dir(v, p);
	const d2 = dir(v, q);
	const sweep = (((d2 - d1) % 360) + 360) % 360;
	return sweep <= 180 ? angle(v[0], v[1], d1, d2, o) : angle(v[0], v[1], d2, d1, o);
}

/** Interior angle (degrees) at v between p and q, for convex corners. */
function cornerAngle(v: Pt, p: Pt, q: Pt) {
	const u = [p[0] - v[0], p[1] - v[1]];
	const w = [q[0] - v[0], q[1] - v[1]];
	const c = (u[0]! * w[0]! + u[1]! * w[1]!) / (Math.hypot(u[0]!, u[1]!) * Math.hypot(w[0]!, w[1]!));
	return deg(Math.acos(Math.max(-1, Math.min(1, c))));
}

/** Round values to whole numbers that still add up to the rounded total. */
function roundToTotal(values: number[], total: number): number[] {
	const floors = values.map(Math.floor);
	let left = total - floors.reduce((a, b) => a + b, 0);
	const order = values.map((v, i) => ({ i, r: v - Math.floor(v) })).sort((a, b) => b.r - a.r);
	for (const { i } of order) {
		if (left <= 0) break;
		floors[i] = floors[i]! + 1;
		left -= 1;
	}
	return floors;
}

/** A point `d` units from v along the bisector of the corner p-v-q (into the shape). */
function inside(v: Pt, p: Pt, q: Pt, d: number): Pt {
	const a = [p[0] - v[0], p[1] - v[1]];
	const b = [q[0] - v[0], q[1] - v[1]];
	const la = Math.hypot(a[0]!, a[1]!);
	const lb = Math.hypot(b[0]!, b[1]!);
	const m = [a[0]! / la + b[0]! / lb, a[1]! / la + b[1]! / lb];
	const lm = Math.hypot(m[0]!, m[1]!) || 1;
	return [v[0] + (m[0]! / lm) * d, v[1] + (m[1]! / lm) * d];
}

/* ---------- Step 1: honeycomb ---------- */

const HONEY = { cx: 400, cy: 235, R: 75 };
function honeycomb(): Entities {
	const { cx, cy, R } = HONEY;
	const out: Entities = {};
	for (let k = 0; k < 6; k++) {
		const a = rad(60 * k);
		const d = R * Math.sqrt(3);
		out[`h${k}`] = polygon(flat(vertices(cx + d * Math.cos(a), cy - d * Math.sin(a), R, 6)), {
			tone: 'accent',
			fill: 0.15
		});
	}
	out.hex = polygon(flat(vertices(cx, cy, R, 6)), { tone: 'accent', fill: 0.5, width: 3 });
	const [vx, vy] = vertices(cx, cy, R, 6)[2]!;
	out.q = angle(vx, vy, 330, 450, { r: 22, tone: 'unknown', label: '?' });
	return out;
}

/* ---------- Step 2: row of regular polygons ---------- */

const ROW: { id: string; n: number; x: number; start: number; name: string }[] = [
	{ id: 's3', n: 3, x: 100, start: 90, name: 'triangle (3)' },
	{ id: 's4', n: 4, x: 250, start: 45, name: 'quadrilateral (4)' },
	{ id: 's5', n: 5, x: 400, start: 90, name: 'pentagon (5)' },
	{ id: 'hex', n: 6, x: 550, start: 90, name: 'hexagon (6)' },
	{ id: 's8', n: 8, x: 700, start: 22.5, name: 'octagon (8)' }
];
function polygonRow(): Entities {
	const out: Entities = {};
	for (const s of ROW) {
		out[s.id] = polygon(flat(vertices(s.x, 210, 55, s.n, s.start)), {
			tone: s.id === 'hex' ? 'accent' : 'blue',
			fill: s.id === 'hex' ? 0.5 : 0.25,
			ticks: Array<number>(s.n).fill(1)
		});
		Object.assign(out, regularArcs(`${s.id}a`, s.x, 210, 55, s.n, s.start, { r: 12 }));
		out[`${s.id}n`] = text(s.x, 300, s.name, { size: 16 });
	}
	return out;
}

/* ---------- Step 3: quadrilateral ABCD with a diagonal ---------- */

function quad(A: Pt, B: Pt, C: Pt, D: Pt): { entities: Entities; angles: number[] } {
	const raw = [
		cornerAngle(A, D, B),
		cornerAngle(B, A, C),
		cornerAngle(C, B, D),
		cornerAngle(D, C, A)
	];
	const angles = roundToTotal(raw, 360);
	const P = [A, B, C, D];
	const out: Entities = {
		t1: polygon([...A, ...B, ...C], { tone: 'accent', fill: 0.22, width: 0 }),
		t2: polygon([...A, ...C, ...D], { tone: 'blue', fill: 0.22, width: 0 }),
		quad: polygon([...A, ...B, ...C, ...D], {
			fill: 0,
			tone: 'ink',
			cornerLabels: ['A', 'B', 'C', 'D']
		}),
		diag: segment(A[0], A[1], C[0], C[1], { width: 2.5, dashed: true }),
		// Triangle ABC's three angles in orange, triangle ACD's in blue.
		a1: arcAt(A, B, C, { r: 26, tone: 'accent' }),
		b1: arcAt(B, A, C, { r: 26, tone: 'accent' }),
		c1: arcAt(C, B, A, { r: 26, tone: 'accent' }),
		a2: arcAt(A, C, D, { r: 26, tone: 'blue' }),
		c2: arcAt(C, A, D, { r: 26, tone: 'blue' }),
		d2: arcAt(D, C, A, { r: 26, tone: 'blue' })
	};
	// The diagonal runs close to the bisector at A and C, so nudge those labels
	// off it, towards B's side.
	const ac = [C[0] - A[0], C[1] - A[1]];
	const lac = Math.hypot(ac[0]!, ac[1]!) || 1;
	let nx = -ac[1]! / lac;
	let ny = ac[0]! / lac;
	if ((B[0] - A[0]) * nx + (B[1] - A[1]) * ny < 0) [nx, ny] = [-nx, -ny];
	P.forEach((v, i) => {
		const [x, y] = inside(v, P[(i + 3) % 4]!, P[(i + 1) % 4]!, 58);
		const push = i % 2 === 0 ? 16 : 0;
		out[`v${i}`] = text(x + nx * push, y + ny * push, `${angles[i]}°`, { size: 15 });
	});
	P.forEach((v, i) => {
		out[`h${'ABCD'[i]}`] = dot(v[0], v[1], { r: 8, tone: 'accent' });
	});
	return { entities: out, angles };
}

/* ---------- Step 4: pentagon ---------- */

const PENT: Pt[] = [
	[180, 390],
	[430, 390],
	[480, 210],
	[300, 80],
	[110, 220]
];

/* ---------- Steps 5–7: regular polygons with triangles from one corner ---------- */

function fan(id: string, pts: Pt[], tones: Tone[] = ['given', 'blue']): Entities {
	const out: Entities = {};
	for (let i = 1; i + 1 < pts.length; i++)
		out[`${id}${i - 1}`] = polygon([...pts[0]!, ...pts[i]!, ...pts[i + 1]!], {
			tone: tones[(i - 1) % tones.length],
			fill: 0.3,
			width: 1.5
		});
	return out;
}

const BIGHEX = { cx: 210, cy: 240, R: 140 };
const bigHex = () => vertices(BIGHEX.cx, BIGHEX.cy, BIGHEX.R, 6);

/** Three regular hexagons of size R meeting at the point (px, py), with their 120° corners. */
function threeCells(id: string, px: number, py: number, R: number, labels: boolean): Entities {
	const d = R;
	const centres: Pt[] = [
		[px, py + d],
		[px + d * Math.cos(rad(30)), py - d * Math.sin(rad(30))],
		[px + d * Math.cos(rad(150)), py - d * Math.sin(rad(150))]
	];
	const out: Entities = {};
	centres.forEach(([x, y], i) => {
		out[`${id}${i}`] = polygon(flat(vertices(x, y, R, 6)), { tone: 'accent', fill: 0.3 });
	});
	const arcs: [number, number][] = [
		[210, 330],
		[330, 450],
		[90, 210]
	];
	arcs.forEach(([f, t], i) => {
		out[`${id}a${i}`] = angle(px, py, f, t, {
			r: 20,
			tone: 'result',
			label: labels ? '120°' : undefined
		});
	});
	return out;
}

/* ---------- Step 8: family tree ---------- */

function icon(kind: string, x: number, y: number, s = 1): Entities {
	const P = (pts: number[]) => pts.map((v, i) => (i % 2 ? y + v * s : x + v * s));
	const rightAngles = (id: string, w: number, h: number): Entities => {
		const c: Pt[] = [
			[x - w, y + h],
			[x + w, y + h],
			[x + w, y - h],
			[x - w, y - h]
		];
		const out: Entities = {};
		c.forEach((v, i) => {
			out[`${id}r${i}`] = arcAt(v, c[(i + 3) % 4]!, c[(i + 1) % 4]!, { r: 14 * s, tone: 'ink' });
		});
		return out;
	};
	const o = { tone: 'blue' as Tone, fill: 0.25 };
	switch (kind) {
		case 'quadrilateral':
			return { [kind]: polygon(P([-28, 16, 30, 18, 22, -16, -18, -12]), o) };
		case 'trapezium':
			return {
				[kind]: polygon(P([-30, 16, 30, 16, 16, -16, -14, -16]), { ...o, arrows: [1, 0, 1, 0] })
			};
		case 'kite':
			return {
				[kind]: polygon(P([0, 22, 20, -4, 0, -18, -20, -4]), { ...o, ticks: [1, 2, 2, 1] })
			};
		case 'parallelogram':
			return {
				[kind]: polygon(P([-30, 16, 18, 16, 30, -16, -18, -16]), { ...o, arrows: [1, 2, 1, 2] })
			};
		case 'rectangle':
			return {
				[kind]: polygon(P([-30, 16, 30, 16, 30, -16, -30, -16]), o),
				...rightAngles(kind, 30 * s, 16 * s)
			};
		case 'rhombus':
			return { [kind]: polygon(P([0, 20, 30, 0, 0, -20, -30, 0]), { ...o, ticks: [1, 1, 1, 1] }) };
		default:
			return {
				[kind]: polygon(P([-18, 18, 18, 18, 18, -18, -18, -18]), { ...o, ticks: [1, 1, 1, 1] }),
				...rightAngles(kind, 18 * s, 18 * s)
			};
	}
}

const TREE: Record<string, Pt> = {
	quadrilateral: [400, 50],
	trapezium: [220, 135],
	kite: [600, 135],
	parallelogram: [220, 220],
	rectangle: [130, 305],
	rhombus: [400, 305],
	square: [260, 390]
};
const TREE_EDGES: [string, string][] = [
	['quadrilateral', 'trapezium'],
	['quadrilateral', 'kite'],
	['trapezium', 'parallelogram'],
	['parallelogram', 'rectangle'],
	['parallelogram', 'rhombus'],
	['kite', 'rhombus'],
	['rectangle', 'square'],
	['rhombus', 'square']
];

function familyTree(): Entities {
	const out: Entities = {};
	TREE_EDGES.forEach(([p, c], i) => {
		const a = TREE[p]!;
		const b = TREE[c]!;
		out[`edge${i}`] = segment(a[0], a[1] + 30, b[0], b[1] - 30, { width: 2, tone: 'muted' });
	});
	for (const [name, [x, y]] of Object.entries(TREE)) {
		Object.assign(out, icon(name, x, y, 1.25));
		out[`${name}T`] = text(x + 48, y, name, { size: 16, anchor: 'start' });
	}
	return out;
}

/** The recap's small tree: names only. */
const MINI: Record<string, Pt> = {
	quadrilateral: [660, 80],
	trapezium: [595, 150],
	kite: [735, 150],
	parallelogram: [595, 220],
	rectangle: [565, 290],
	rhombus: [690, 290],
	square: [625, 360]
};
function miniTree(): Entities {
	const out: Entities = {};
	TREE_EDGES.forEach(([p, c], i) => {
		const a = MINI[p]!;
		const b = MINI[c]!;
		out[`me${i}`] = segment(a[0], a[1] + 11, b[0], b[1] - 11, { width: 1.5, tone: 'muted' });
	});
	for (const [name, [x, y]] of Object.entries(MINI))
		out[`mt${name}`] = text(x, y, name, { size: 14 });
	return out;
}

const sumRows = (to: number) => [
	['$n$', 'triangles', 'angle sum'],
	...Array.from({ length: to - 2 }, (_, i) => [String(i + 3), String(i + 1), `${(i + 1) * 180}°`])
];

const lesson: LessonInput = {
	id: 'quadrilaterals-and-polygons',
	title: 'Quadrilateral family; polygon angle sums',
	summary: 'Why every honeycomb corner is 120°, and why a square really is a rectangle.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['triangles'],
	metrics: [
		{ key: 'n', label: 'Sides' },
		{ key: 'tris', label: 'Triangles' },
		{ key: 'sum', label: 'Angle sum' },
		{ key: 'each', label: 'Each' }
	],
	goals: [
		{ text: 'Name polygons and know what “regular” means', step: 2 },
		{ text: 'Derive the angle sum $(n - 2) \\times 180°$', step: 5 },
		{ text: 'Find one angle of a regular polygon, and use exterior angles', step: 7 },
		{
			text: 'Place square, rectangle, rhombus, parallelogram, trapezium and kite in one family tree',
			step: 9
		}
	],
	steps: [
		{
			short: 'Honeycomb',
			chapter: 'problem',
			title: 'What angle does a bee build?',
			body: [
				'Each cell of a honeycomb is a six-sided shape with equal sides and equal corners. The cells fit together with no gaps.',
				'How big is each corner? You will find out without measuring.'
			],
			changes: ['+ honeycomb with one highlighted cell'],
			metrics: { n: 6, tris: '?', sum: '?', each: '?' },
			scene: { entities: honeycomb() }
		},
		{
			short: 'Polygons',
			chapter: 'explore',
			title: 'Shapes made of straight sides',
			body: [
				'A <b>polygon</b> is a flat, closed shape made of straight sides. Its name counts its sides: triangle (3), <b>quadrilateral</b> (4), pentagon (5), hexagon (6), octagon (8).',
				'A polygon is <b>regular</b> if all its sides are equal <b>and</b> all its angles are equal. The honeycomb cell is a regular hexagon.'
			],
			changes: ['+ row of named polygons'],
			metrics: { n: 6, tris: '?', sum: '?', each: '?' },
			scene: {
				entities: {
					...polygonRow(),
					note: text(400, 380, 'regular: equal sides (ticks) and equal angles (arcs)', {
						size: 16,
						tone: 'muted',
						bold: false
					})
				}
			}
		},
		{
			short: 'Four corners',
			chapter: 'derive',
			title: 'A quadrilateral’s angles add to 360°',
			body: [
				'Draw one <b>diagonal</b>: a line from one corner to a corner that is not next to it. It cuts the quadrilateral into <b>two triangles</b>.',
				'Every angle of the quadrilateral is made of triangle angles, and every triangle angle is used once. Each triangle adds to 180°, so the four angles add to <b>2 × 180° = 360°</b>.'
			],
			changes: ['− polygon row', '+ quadrilateral ABCD split by a diagonal'],
			metrics: { n: 4, tris: 2, sum: '360°', each: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'hA',
						label: 'corner A',
						x: { key: 'ax', min: 80, max: 200, step: 20, value: 100 },
						y: { key: 'ay', min: 320, max: 400, step: 20, value: 380 }
					},
					{
						target: 'hB',
						label: 'corner B',
						x: { key: 'bx', min: 360, max: 480, step: 20, value: 460 },
						y: { key: 'by', min: 320, max: 400, step: 20, value: 400 }
					},
					{
						target: 'hC',
						label: 'corner C',
						x: { key: 'cx', min: 360, max: 480, step: 20, value: 440 },
						y: { key: 'cy', min: 80, max: 180, step: 20, value: 140 }
					},
					{
						target: 'hD',
						label: 'corner D',
						x: { key: 'dx', min: 80, max: 200, step: 20, value: 160 },
						y: { key: 'dy', min: 80, max: 180, step: 20, value: 180 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const { entities, angles } = quad(
					[Number(v.ax), Number(v.ay)],
					[Number(v.bx), Number(v.by)],
					[Number(v.cx), Number(v.cy)],
					[Number(v.dx), Number(v.dy)]
				);
				return {
					scene: {
						entities: {
							...entities,
							work: panel(
								515,
								60,
								262,
								[
									'2 triangles × 180° = 360°',
									`$${angles.map((a) => `${a}^\\circ`).join(' + ')}$`,
									'$= 360^\\circ$'
								],
								{ title: 'A + B + C + D', size: 15 }
							),
							hint: text(646, 230, 'Drag a corner.', { size: 16, tone: 'muted', bold: false })
						}
					}
				};
			}
		},
		{
			short: 'Five corners',
			chapter: 'predict',
			title: 'What about a pentagon?',
			body: [
				'A pentagon has five corners. Draw diagonals from one single corner, as many as you can.',
				'How many triangles will you get, and what will the angles add to?'
			],
			changes: ['~ quadrilateral becomes a pentagon'],
			metrics: { n: 5, tris: '?', sum: '?', each: '?' },
			predict: {
				question: 'The angles of a pentagon add to…',
				choices: [
					{ text: '450°', hint: 'That is 360° + 90°. Count the triangles instead.' },
					{ text: '540°', correct: true },
					{
						text: '900°',
						hint: 'From one corner, you can’t draw a diagonal to the two corners next to it.'
					}
				]
			},
			scene: {
				entities: {
					pent: polygon(flat(PENT), { tone: 'blue', fill: 0.15 }),
					glow: circle(PENT[0]![0], PENT[0]![1], 18, { tone: 'accent' }),
					g0: dot(PENT[0]![0], PENT[0]![1], { r: 9, tone: 'accent' }),
					work: panel(530, 150, 240, ['diagonals from one corner', '? triangles', 'sum = ?'])
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...fan('pt', PENT, ['accent', 'blue', 'given']),
									pent: polygon(flat(PENT), { tone: 'blue', fill: 0 }),
									dg1: segment(...PENT[0]!, ...PENT[2]!, { width: 2.5 }),
									dg2: segment(...PENT[0]!, ...PENT[3]!, { width: 2.5 }),
									glow: circle(PENT[0]![0], PENT[0]![1], 18, { tone: 'accent' }),
									g0: dot(PENT[0]![0], PENT[0]![1], { r: 9, tone: 'accent' }),
									work: panel(
										530,
										150,
										240,
										['2 diagonals', '3 triangles', '$3 \\times 180° = 540°$'],
										{ highlight: 2 }
									)
								}
							},
							metrics: { n: 5, tris: 3, sum: '540°', each: '?' }
						}
					: {}
		},
		{
			short: 'Any polygon',
			chapter: 'derive',
			title: 'The angle-sum rule',
			body: [
				'From one corner you can’t draw a diagonal to itself or to its two neighbours. Each diagonal you can draw makes one more triangle. You always get <b>two fewer triangles than sides</b>.',
				'So a polygon with $n$ sides has angles adding to <b>$(n - 2) \\times 180°$</b>. Each extra side adds one triangle, so 180° more.'
			],
			callout: {
				kind: 'warn',
				text: 'The sum does not grow by 90° per side. Square: 360°. Pentagon: 540°. That is 180° more for one more side.'
			},
			changes: ['+ slider and table'],
			metrics: { n: 6, tris: 4, sum: '720°', each: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Sides $n$', min: 3, max: 10, value: 6 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Number(v.n);
				const pts = vertices(210, 240, 165, n);
				return {
					scene: {
						entities: {
							...fan('f', pts),
							poly: polygon(flat(pts), { tone: 'ink', fill: 0, width: 3 }),
							corner: dot(pts[0]![0], pts[0]![1], { r: 9, tone: 'accent' }),
							sums: table(430, 60, sumRows(n), {
								colW: [80, 110, 140],
								rowH: 32,
								highlightRow: n - 2
							})
						}
					},
					metrics: { n, tris: n - 2, sum: `${(n - 2) * 180}°`, each: '?' }
				};
			}
		},
		{
			short: 'The bee’s angle',
			chapter: 'technique',
			title: 'One corner of a regular hexagon',
			body: [
				'A hexagon has 6 sides, so its angles add to $(6 - 2) \\times 180° = 720°$. In a regular hexagon all six are equal: 720° ÷ 6 = <b>120°</b>.',
				'Three cells meet at each point of the honeycomb: 3 × 120° = 360°, a full turn. That is why they fit with no gaps.'
			],
			changes: ['~ hex corners filled in 120°', '+ three cells meeting at a point'],
			metrics: { n: 6, tris: 4, sum: '720°', each: '120°' },
			scene: {
				entities: {
					...fan('hx', bigHex()),
					hex: polygon(flat(bigHex()), { tone: 'accent', fill: 0, width: 3 }),
					...regularArcs('ha', BIGHEX.cx, BIGHEX.cy, BIGHEX.R, 6, 90, {
						r: 24,
						tone: 'result',
						label: '120°'
					}),
					work: panel(380, 40, 390, ['sum = (6 − 2) × 180° = 720°', 'each = 720° ÷ 6 = 120°']),
					...threeCells('m', 575, 290, 60, true),
					meet: text(575, 170, '120° + 120° + 120° = 360°', { size: 18, tone: 'result' })
				}
			}
		},
		{
			short: 'Walking round',
			chapter: 'derive',
			title: 'Exterior angles add to 360°',
			body: [
				'Walk round the hexagon. At each corner you turn a little: that turn is the <b>exterior angle</b>. When you get back to the start you face the same way again, so you have turned exactly <b>one full turn: 360°</b>.',
				'That is true for any polygon without dents. For the regular hexagon, each turn is 360° ÷ 6 = 60°, and 60° + 120° = 180°, because each exterior and interior angle make a straight line.'
			],
			changes: ['+ extended sides, walker and turn meter'],
			metrics: { n: 6, tris: 4, sum: '720°', each: '120° (exterior 60°)' },
			scene: {
				entities: {
					hex: polygon(flat(bigHex()), { tone: 'accent', fill: 0.2, width: 3 }),
					...Object.fromEntries(
						bigHex().flatMap(([x, y], k): [string, Entity][] => {
							const phi = 90 + 60 * k;
							return [
								[`ext${k}`, ray(x, y, phi + 60, 50, { dashed: true, tone: 'muted' })],
								[`ea${k}`, angle(x, y, phi + 60, phi + 120, { r: 24, tone: 'blue', label: '60°' })]
							];
						})
					),
					walker: counter(bigHex()[0]![0], bigHex()[0]![1], { r: 11, tone: 'accent' }),
					meter: pie(600, 250, 70, 6, { shaded: 6, tone: 'blue' }),
					meterL: text(600, 350, '6 turns × 60° = 360°', { size: 18, tone: 'result' }),
					work: panel(430, 40, 340, ['each turn = 360° ÷ 6 = 60°', '60° + 120° = 180°'])
				}
			}
		},
		{
			short: 'Four-sided family',
			chapter: 'explore',
			title: 'The quadrilateral family tree',
			body: [
				'Each shape is defined by what it <b>must</b> have. A <b>trapezium</b> (trapezoid in the USA) has at least one pair of parallel sides. A <b>parallelogram</b> has two pairs. A <b>rectangle</b> has four right angles. A <b>rhombus</b> has four equal sides. A <b>kite</b> has two pairs of equal sides next to each other.',
				'A shape lower in the tree has everything the shapes above it have. A rectangle is a parallelogram: its two right angles on one side are co-interior angles adding to 180°, so its opposite sides are parallel.'
			],
			callout: {
				kind: 'tip',
				text: 'Some books say a trapezium has exactly one pair of parallel sides, so a parallelogram doesn’t count. Check which your course uses.'
			},
			changes: ['− hexagon', '+ family tree'],
			metrics: { n: 4, tris: 2, sum: '360°', each: '?' },
			scene: { entities: familyTree() }
		},
		{
			short: 'Is a square a rectangle?',
			chapter: 'insight',
			title: 'A square is a special rectangle',
			body: [
				'A rectangle only has to have <b>four right angles</b>. Nothing says its sides must be different. A square has four right angles, so it <b>is</b> a rectangle. A square also has four equal sides, so it is a rhombus too.'
			],
			callout: {
				kind: 'warn',
				text: '“A square is not a rectangle” is a very common mistake. Think “every square is a rectangle, but not every rectangle is a square”, in the same way that every cat is an animal but not every animal is a cat.'
			},
			changes: ['− family tree', '+ rectangle that squeezes into a square'],
			metrics: { n: 4, tris: 2, sum: '360°', each: '90°' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'w', label: 'Width', min: 150, max: 300, step: 10, value: 300 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const w = Number(v.w);
				const sq = w === 150;
				const x = 230 - w / 2;
				const y = 155;
				const c: Pt[] = [
					[x, y],
					[x + w, y],
					[x + w, y + 150],
					[x, y + 150]
				];
				const marks: Entities = {};
				c.forEach((p, i) => {
					marks[`ra${i}`] = arcAt(p, c[(i + 3) % 4]!, c[(i + 1) % 4]!, { r: 30, tone: 'result' });
				});
				return {
					scene: {
						entities: {
							shape: rect(x, y, w, 150, {
								tone: sq ? 'result' : 'blue',
								fill: 0.25,
								ticks: sq ? [1, 1, 1, 1] : [0, 0, 0, 0],
								label: sq ? 'square' : undefined
							}),
							...marks,
							wLab: text(230, y - 24, `${w} px`, { size: 16 }),
							hLab: text(x + w + 14, y + 75, '150 px', { size: 16, anchor: 'start' }),
							isRect: text(560, 170, 'rectangle ✓', { size: 24, tone: 'result' }),
							isRhom: text(560, 230, sq ? 'rhombus ✓' : 'rhombus ✗', {
								size: 24,
								tone: sq ? 'result' : 'muted'
							}),
							isSq: text(560, 290, sq ? 'square ✓' : 'square ✗', {
								size: 24,
								tone: sq ? 'result' : 'muted'
							})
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
				'<ul class="takeaways"><li>A polygon with $n$ sides splits into $n - 2$ triangles from one corner.</li><li>Its angles add to $(n - 2) \\times 180°$. A quadrilateral: 360°.</li><li>Regular polygon: each angle = angle sum ÷ $n$. Exterior angles of any polygon (without dents) add to 360°.</li><li>Each quadrilateral is defined by what it must have; a square is a rectangle and a rhombus.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: sliding, turning, flipping and zooming shapes, and what stays the same when you do.'
			},
			changes: ['+ summary'],
			metrics: { n: 6, tris: 4, sum: '720°', each: '120°' },
			scene: {
				entities: {
					...threeCells('m', 150, 230, 55, true),
					meet: text(150, 375, '3 × 120° = 360°', { size: 18, tone: 'result' }),
					sums: table(270, 110, sumRows(8), { colW: [55, 95, 105], rowH: 30, size: 15 }),
					...miniTree()
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How big is each angle of a regular octagon (8 equal sides)?',
			answer: 135,
			unit: '°',
			explain:
				'The angle sum is $(8 - 2) \\times 180° = 1080°$. Shared between 8 equal angles: $1080° \\div 8 = 135°$.'
		},
		{
			kind: 'choice',
			question: 'Which statement is true?',
			choices: [
				{ text: 'Every rhombus is a square' },
				{ text: 'Every square is a rhombus', correct: true },
				{ text: 'Every rectangle is a square' }
			],
			explain:
				'A rhombus only needs four equal sides, and a square has them. A rhombus or rectangle need not have both equal sides and right angles.'
		}
	]
};

export default lesson;
