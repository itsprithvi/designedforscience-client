import type { Entity, Tone } from '@dfs/engine';
import {
	iso,
	isoCone,
	isoCube,
	isoCylinder,
	isoPrism,
	isoSphere,
	net,
	type IsoFrame,
	type NetFace
} from '@dfs/kit-iso-3d';
import { circle, dot, panel, polygon, rect, sector, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/16-3d-shapes-and-nets.md
 * Step 2 turns a cube drawn from polygons (the iso kit has a fixed view), so
 * the learner can drag a knob to spin it and see the hidden edges. Step 3
 * has six solids, more than a toggle allows, so the learner taps their names.
 */

type Entities = Record<string, Entity>;
type Pt = { x: number; y: number };
type V3 = [number, number, number];

const rad = (d: number) => (d * Math.PI) / 180;

/* ---------- The three six-square patterns ---------- */

/** A: a row of four with one square above and one below the second (a cross). */
const PAT_A: NetFace[] = [
	{ c: 1, r: 1, tone: 'given' },
	{ c: 0, r: 1, hinge: 'right', tone: 'blue' },
	{ c: 2, r: 1, hinge: 'left', tone: 'blue' },
	{ c: 3, r: 1, hinge: 'left', tone: 'teal' },
	{ c: 1, r: 0, hinge: 'bottom', tone: 'accent' },
	{ c: 1, r: 2, hinge: 'top', tone: 'accent' }
];
/** B: a 2 × 3 block. */
const PAT_B: NetFace[] = [
	{ c: 0, r: 0, hinge: 'right' },
	{ c: 1, r: 0, hinge: 'bottom' },
	{ c: 2, r: 0, hinge: 'left' },
	{ c: 0, r: 1, hinge: 'right' },
	{ c: 1, r: 1 },
	{ c: 2, r: 1, hinge: 'left' }
];
/** C: a row of five with one square above the first. */
const PAT_C: NetFace[] = [
	{ c: 0, r: 0, hinge: 'bottom' },
	{ c: 0, r: 1, hinge: 'right' },
	{ c: 1, r: 1 },
	{ c: 2, r: 1, hinge: 'left' },
	{ c: 3, r: 1, hinge: 'left' },
	{ c: 4, r: 1, hinge: 'left' }
];

const CELL = 44;
const PAT_POS = { A: { x: 60, y: 215 }, B: { x: 316, y: 237 }, C: { x: 528, y: 237 } };

function patterns(o: {
	fold?: number;
	labels?: [string, string, string];
	tones?: [Tone, Tone, Tone];
}): Entities {
	const f = o.fold ?? 0;
	const lab = o.labels ?? ['?', '?', '?'];
	const tn = o.tones ?? ['unknown', 'unknown', 'unknown'];
	return {
		nA: net(PAT_POS.A.x, PAT_POS.A.y, CELL, PAT_A, { fold: f }),
		nB: net(PAT_POS.B.x, PAT_POS.B.y, CELL, PAT_B, {
			fold: f,
			clash: f > 0 ? [0, 2] : undefined
		}),
		nC: net(PAT_POS.C.x, PAT_POS.C.y, CELL, PAT_C, {
			fold: f,
			clash: f > 0 ? [1, 5] : undefined
		}),
		hA: text(PAT_POS.A.x + 2 * CELL, 195, 'A', { size: 22 }),
		hB: text(PAT_POS.B.x + 1.5 * CELL, 195, 'B', { size: 22 }),
		hC: text(PAT_POS.C.x + 2.5 * CELL, 195, 'C', { size: 22 }),
		qA: text(PAT_POS.A.x + 2 * CELL, 375, lab[0], { size: 20, tone: tn[0] }),
		qB: text(PAT_POS.B.x + 1.5 * CELL, 375, lab[1], { size: 20, tone: tn[1] }),
		qC: text(PAT_POS.C.x + 2.5 * CELL, 375, lab[2], { size: 20, tone: tn[2] })
	};
}

/* ---------- Step 2: a cube that turns ---------- */

const CUBE_V: V3[] = [
	[-1, -1, -1],
	[1, -1, -1],
	[1, 1, -1],
	[-1, 1, -1],
	[-1, -1, 1],
	[1, -1, 1],
	[1, 1, 1],
	[-1, 1, 1]
];
/** Faces: corner indices and outward normal. */
const CUBE_F: { v: number[]; n: V3; tone: Tone }[] = [
	{ v: [4, 5, 6, 7], n: [0, 0, 1], tone: 'given' },
	{ v: [0, 1, 2, 3], n: [0, 0, -1], tone: 'given' },
	{ v: [1, 2, 6, 5], n: [1, 0, 0], tone: 'blue' },
	{ v: [0, 3, 7, 4], n: [-1, 0, 0], tone: 'blue' },
	{ v: [2, 3, 7, 6], n: [0, 1, 0], tone: 'teal' },
	{ v: [0, 1, 5, 4], n: [0, -1, 0], tone: 'teal' }
];
const CUBE_E: [number, number][] = [
	[0, 1],
	[1, 2],
	[2, 3],
	[3, 0],
	[4, 5],
	[5, 6],
	[6, 7],
	[7, 4],
	[0, 4],
	[1, 5],
	[2, 6],
	[3, 7]
];

/** Cube (half-side a) at (cx, cy), turned phi degrees about the upright axis, seen from 30° above. */
function turningCube(phi: number, cx = 400, cy = 200, a = 80): Entities {
	const c = Math.cos(rad(phi));
	const s = Math.sin(rad(phi));
	const al = rad(30);
	const turn = ([x, y, z]: V3): V3 => [x * c - y * s, x * s + y * c, z];
	const P = (v: V3): Pt => {
		const [x, y, z] = turn(v);
		return { x: cx + x * a, y: cy - (y * Math.sin(al) + z * Math.cos(al)) * a };
	};
	const seen = CUBE_F.map((f) => {
		const n = turn(f.n);
		return n[1] * Math.cos(al) - n[2] * Math.sin(al) < -1e-9;
	});
	const out: Entities = {};
	CUBE_F.forEach((f, i) => {
		if (!seen[i]) return;
		out[`f${i}`] = polygon(
			f.v.flatMap((k) => {
				const p = P(CUBE_V[k]!);
				return [p.x, p.y];
			}),
			{ tone: f.tone, fill: 0.35, width: 0 }
		);
	});
	CUBE_E.forEach(([p, q], i) => {
		const front = CUBE_F.some((f, k) => seen[k] && f.v.includes(p) && f.v.includes(q));
		const A = P(CUBE_V[p]!);
		const B = P(CUBE_V[q]!);
		out[`e${i}`] = segment(A.x, A.y, B.x, B.y, {
			width: front ? 2.5 : 1.6,
			dashed: !front,
			tone: front ? 'ink' : 'muted'
		});
	});
	CUBE_V.forEach((v, i) => {
		const p = P(v);
		const front = CUBE_F.some((f, k) => seen[k] && f.v.includes(i));
		out[`v${i}`] = dot(p.x, p.y, { r: 5, tone: 'accent', alpha: front ? 1 : 0.45 });
	});
	return out;
}

/* ---------- Step 3: the solid family ---------- */

const S3 = 45;
/** Frame whose floor point (x, y) lands on scene point (tx, ty). */
const frameAt = (x: number, y: number, tx: number, ty: number, s: number): IsoFrame => ({
	ox: tx - (x - y) * Math.cos(Math.PI / 6) * s,
	oy: ty - (x + y) * Math.sin(Math.PI / 6) * s,
	s
});

/** Dashed cross-section of a prism with floor polygon `base`, at heights zs. */
function slices(f: IsoFrame, base: [number, number][], zs: number[]): Entities {
	const out: Entities = {};
	zs.forEach((z, i) => {
		out[`cut${i}`] = polygon(
			base.flatMap(([x, y]) => [...iso(f, x, y, z)]),
			{ tone: 'accent', fill: 0.2, dashed: true, width: 2 }
		);
	});
	return out;
}

const SOLIDS = ['cuboid', 'tprism', 'pyramid', 'cylinder', 'cone', 'sphere'] as const;
type SolidId = (typeof SOLIDS)[number];
const SOLID_INFO: Record<
	SolidId,
	{ name: string; note: string; F: number | string; E: number | string; V: number | string }
> = {
	cuboid: { name: 'cuboid', note: 'a prism: same cross-section', F: 6, E: 12, V: 8 },
	tprism: { name: 'triangular prism', note: 'a prism: same cross-section', F: 5, E: 9, V: 6 },
	pyramid: { name: 'square pyramid', note: 'triangles rise to the apex', F: 5, E: 8, V: 5 },
	cylinder: { name: 'cylinder', note: 'circle cross-section', F: '—', E: '—', V: '—' },
	cone: { name: 'cone', note: 'circle base, curved side to an apex', F: '—', E: '—', V: '—' },
	sphere: { name: 'sphere', note: 'a perfect ball', F: '—', E: '—', V: '—' }
};
const NAME_X: Record<SolidId, number> = {
	cuboid: 70,
	tprism: 195,
	pyramid: 340,
	cylinder: 470,
	cone: 575,
	sphere: 670
};

function solid(id: SolidId): Entities {
	const T = { x: 260, y: 320 };
	if (id === 'cuboid') {
		const base: [number, number][] = [
			[0, 0],
			[3, 0],
			[3, 2],
			[0, 2]
		];
		const f = frameAt(1.5, 1, T.x, T.y, S3);
		return { solid: isoPrism(f, base, 3, { hidden: true }), ...slices(f, base, [1, 2]) };
	}
	if (id === 'tprism') {
		const base: [number, number][] = [
			[0, 0],
			[3, 0],
			[0, 2.5]
		];
		const f = frameAt(1, 0.8, T.x, T.y, S3);
		return {
			solid: isoPrism(f, base, 3, { hidden: true, tone: 'teal' }),
			...slices(f, base, [1, 2])
		};
	}
	if (id === 'pyramid') {
		const base: [number, number][] = [
			[0, 0],
			[3, 0],
			[3, 3],
			[0, 3]
		];
		const f = frameAt(1.5, 1.5, T.x, T.y - 10, S3);
		const [ax, ay] = iso(f, 1.5, 1.5, 3.5);
		return {
			solid: isoPrism(f, base, 3.5, { pyramid: true, hidden: true, tone: 'given' }),
			apex: text(ax + 40, ay, 'apex', { size: 17, tone: 'accent' })
		};
	}
	const f = { ox: T.x, oy: T.y + 10, s: S3 };
	if (id === 'cylinder') return { solid: isoCylinder(f, 1.6, 3, { hidden: true, tone: 'teal' }) };
	if (id === 'cone') return { solid: isoCone(f, 1.6, 3.5, { hidden: true, tone: 'given' }) };
	return { solid: isoSphere({ ...f, oy: T.y + 20 }, 1.7, { tone: 'accent' }) };
}

/* ---------- Step 4: the cube unfolding ---------- */

/** Pattern A net folding: the far wall rides on the end of the wall it hangs from. */
function foldingCross(x: number, y: number, cell: number, fold: number, idBase = 'fold'): Entities {
	const k = Math.cos((Math.min(1, Math.max(0, fold)) * Math.PI) / 2);
	return {
		[idBase]: net(x, y, cell, PAT_A.slice(0, 3).concat(PAT_A.slice(4)), { fold }),
		[`${idBase}End`]: net(x, y, cell, [PAT_A[3]!], { fold, tx: -(cell - cell * k) })
	};
}

/* ---------- Step 6: curved solids and their nets ---------- */

function curvedNet(kind: string): Entities {
	const f = { ox: 160, oy: 330, s: 45 };
	const u = 30; // net scale: 30 units per unit
	if (kind === 'cone') {
		const r = 1.5;
		const h = 3;
		const l = Math.hypot(r, h);
		const ang = (360 * r) / l;
		const apex = { x: 520, y: 70 };
		return {
			solid: isoCone(f, r, h, { tone: 'given', hidden: true }),
			fan: sector(apex.x, apex.y, l * u, 270 - ang / 2, 270 + ang / 2, { tone: 'given' }),
			base: circle(apex.x, apex.y + l * u + r * u, r * u, { filled: true, tone: 'given' }),
			lab: text(660, 150, 'fan + circle', { size: 18, tone: 'accent' })
		};
	}
	if (kind === 'sphere') {
		const out: Entities = { solid: isoSphere({ ...f, oy: 320 }, 1.6, { tone: 'accent' }) };
		for (let k = 0; k < 6; k++)
			out[`peel${k}`] = sector(520, 215, 105, k * 60 + 10, k * 60 + 50, { tone: 'accent' });
		out.lab = text(520, 375, 'the peel tears and crumples', { size: 18, tone: 'error' });
		return out;
	}
	const r = 1.5;
	const h = 3;
	const w = 2 * Math.PI * r * u;
	const x0 = 520 - w / 2;
	const y0 = 225 - (h * u) / 2;
	return {
		solid: isoCylinder(f, r, h, { tone: 'teal', hidden: true }),
		lid: circle(520, y0 - r * u, r * u, { filled: true, tone: 'teal' }),
		label: rect(x0, y0, w, h * u, { tone: 'teal', fill: 0.3 }),
		base: circle(520, y0 + h * u + r * u, r * u, { filled: true, tone: 'teal' }),
		edge: segment(x0, y0 + h * u, x0 + w, y0 + h * u, { tone: 'accent', width: 5 }),
		lab: text(520, 412, 'long side = distance round the circle', { size: 16, tone: 'accent' })
	};
}

/* ---------- Step 8: a cube with one corner sliced off ---------- */

function slicedCube(cut: number): Entities {
	const f: IsoFrame = { ox: 220, oy: 215, s: 40 };
	const n = 4;
	const P = (x: number, y: number, z: number) => [...iso(f, x, y, z)];
	const poly = (pts: V3[], tone: Tone, fill: number) =>
		polygon(
			pts.flatMap((p) => P(...p)),
			{ tone, fill }
		);
	const c = n - cut;
	const out: Entities = {
		h1: segment(...(P(0, 0, 0) as [number, number]), ...(P(n, 0, 0) as [number, number]), {
			dashed: true,
			width: 1.4,
			tone: 'muted'
		}),
		h2: segment(...(P(0, 0, 0) as [number, number]), ...(P(0, n, 0) as [number, number]), {
			dashed: true,
			width: 1.4,
			tone: 'muted'
		}),
		h3: segment(...(P(0, 0, 0) as [number, number]), ...(P(0, 0, n) as [number, number]), {
			dashed: true,
			width: 1.4,
			tone: 'muted'
		}),
		top: poly(
			[
				[0, 0, n],
				[n, 0, n],
				[n, c, n],
				[c, n, n],
				[0, n, n]
			],
			'blue',
			0.25
		),
		right: poly(
			[
				[n, 0, 0],
				[n, n, 0],
				[n, n, c],
				[n, c, n],
				[n, 0, n]
			],
			'blue',
			0.45
		),
		left: poly(
			[
				[0, n, 0],
				[n, n, 0],
				[n, n, c],
				[c, n, n],
				[0, n, n]
			],
			'blue',
			0.6
		),
		tri: poly(
			[
				[c, n, n],
				[n, c, n],
				[n, n, c]
			],
			'accent',
			0.55
		)
	};
	// The three new corners.
	(
		[
			[c, n, n],
			[n, c, n],
			[n, n, c]
		] as V3[]
	).forEach((p, i) => {
		const [x, y] = P(...p) as [number, number];
		out[`nv${i}`] = dot(x, y, { r: 6, tone: 'accent' });
	});
	return out;
}

/* ---------- Step 7/9: small solids for the counts table ---------- */

function smallSolids(x: number, ys: number[]): Entities {
	return {
		s1: isoCube({ ox: x, oy: ys[0]! - 4, s: 22 }, 1, { tone: 'blue' }),
		s2: isoPrism(
			{ ox: x + 4, oy: ys[1]! - 16, s: 26 },
			[
				[0, 0],
				[1.2, 0],
				[0, 1]
			],
			0.9,
			{ tone: 'teal' }
		),
		s3: isoPrism(
			{ ox: x, oy: ys[2]! - 6, s: 24 },
			[
				[0, 0],
				[1, 0],
				[1, 1],
				[0, 1]
			],
			1.3,
			{ pyramid: true, tone: 'given' }
		)
	};
}

const COUNTS = [
	['solid', '$V$', '$E$', '$F$', '$V - E + F$'],
	['cube', '8', '12', '6', '2'],
	['triangular prism', '6', '9', '5', '2'],
	['square pyramid', '5', '8', '5', '2']
];

const lesson: LessonInput = {
	id: '3d-shapes-and-nets',
	title: '3D shapes and their nets',
	summary:
		'Flatten a box and you get a net. Learn which flat patterns fold into solids, and a counting rule that never fails.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['perimeter-and-area'],
	metrics: [
		{ key: 'F', label: 'Faces' },
		{ key: 'E', label: 'Edges' },
		{ key: 'V', label: 'Vertices' }
	],
	goals: [
		{ text: 'Count the faces, edges and vertices of a solid', step: 2 },
		{ text: 'Name prisms, pyramids, cylinders, cones and spheres', step: 3 },
		{ text: 'Decide whether a flat pattern is a net of a cube', step: 5 },
		{ text: 'Use Euler’s rule $V - E + F = 2$ and see why it holds', step: 8 }
	],
	steps: [
		{
			short: 'Which ones fold?',
			chapter: 'problem',
			title: 'Which flat shape folds into a dice?',
			body: [
				'A dice is a cube. Here are three flat patterns, each made of six squares.',
				'Which of them could you cut out and fold into a closed cube, with no gaps and no overlaps?'
			],
			changes: ['+ three six-square patterns', '+ cube dice'],
			metrics: { F: '?', E: '?', V: '?' },
			scene: {
				entities: {
					dice: isoCube({ ox: 400, oy: 95, s: 55 }, 1, { tone: 'given' }),
					...patterns({})
				}
			}
		},
		{
			short: 'Faces, edges, vertices',
			chapter: 'explore',
			title: 'Counting the parts of a solid',
			body: [
				'Flat shapes have length and width. <b>Solids</b>, or 3D shapes, also have height. A flat surface of a solid is a <b>face</b>. A line where two faces meet is an <b>edge</b>. A corner where edges meet is a <b>vertex</b> (plural: vertices).',
				'A cube has <b>6 faces, 12 edges and 8 vertices</b>. Turn it as you count: some edges hide at the back.'
			],
			changes: ['− the patterns', '+ turning cube with counted parts'],
			metrics: { F: 6, E: 12, V: 8 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'knob',
						label: 'the turning knob',
						x: { key: 'k', min: 250, max: 550, step: 0, value: 275 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const k = Number(v.k);
				return {
					scene: {
						entities: {
							...turningCube(((k - 250) / 300) * 360),
							track: segment(250, 395, 550, 395, { width: 4, tone: 'muted' }),
							knob: dot(k, 395, { r: 11, tone: 'given' }),
							turnL: text(400, 365, 'drag to turn', { size: 16, tone: 'muted', bold: false }),
							parts: panel(610, 140, 170, ['6 faces', '12 edges', '8 vertices'], {
								title: 'A cube has'
							})
						}
					},
					metrics: { F: 6, E: 12, V: 8 }
				};
			}
		},
		{
			short: 'The solid family',
			chapter: 'explore',
			title: 'Prisms, pyramids and curved solids',
			body: [
				'A <b>prism</b> has the same shape all the way through, like a pencil or a loaf of bread: cut it anywhere across and you see the same <b>cross-section</b>. A cuboid and a triangular prism are prisms.',
				'A <b>pyramid</b> has a flat base, with triangles rising from its edges to one point, the <b>apex</b>. A <b>cylinder</b> is like a prism with a circle cross-section. A <b>cone</b> has a circle base and a curved side up to an apex. A <b>sphere</b> is a perfect ball.'
			],
			changes: ['~ cube replaced by a toggle of six solids'],
			metrics: { F: 6, E: 12, V: 8 },
			interact: {
				kind: 'tap',
				key: 'pick',
				label: 'Tap a name to see that solid',
				targets: SOLIDS.map((s) => `n_${s}`),
				mode: 'one'
			},
			scene: { entities: {} },
			live: (v) => {
				const picked = String(v.pick).replace('n_', '');
				const id: SolidId = (SOLIDS as readonly string[]).includes(picked)
					? (picked as SolidId)
					: 'cuboid';
				const info = SOLID_INFO[id];
				const names: Entities = {};
				for (const s of SOLIDS)
					names[`n_${s}`] = text(NAME_X[s], 418, SOLID_INFO[s].name, {
						size: 16,
						tone: s === id ? 'result' : 'muted'
					});
				return {
					scene: {
						entities: {
							...solid(id),
							title: text(590, 170, info.name, { size: 26 }),
							note: text(590, 210, info.note, { size: 17, tone: 'accent', bold: false }),
							...names
						}
					},
					metrics: { F: info.F, E: info.E, V: info.V }
				};
			}
		},
		{
			short: 'Unfold it',
			chapter: 'explore',
			title: 'What a net is',
			body: [
				'Cut a box along some of its edges and lay it flat. The flat shape you get is a <b>net</b>: a pattern that folds up into the solid, with every face used exactly once.',
				'The area of the net is the area of all the faces added up. You will use that in the next lesson.'
			],
			changes: ['~ cube unfolds into a cross-shaped net'],
			metrics: { F: 6, E: 12, V: 8 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'fold', label: 'Fold', min: 0, max: 1, step: 0.05, value: 0 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const f = Number(v.fold);
				return {
					scene: {
						entities: {
							...foldingCross(80, 110, 70, f),
							cube: isoCube({ ox: 610, oy: 200, s: 90 }, 1, { tone: 'given', alpha: f }),
							flatL: text(220, 370, f < 0.05 ? 'flat net' : 'folding…', {
								size: 18,
								tone: 'muted'
							}),
							cubeL: text(610, 370, f > 0.95 ? 'closed cube' : '', { size: 18, tone: 'result' })
						}
					},
					metrics: { F: 6, E: 12, V: 8 }
				};
			}
		},
		{
			short: 'Test the patterns',
			chapter: 'predict',
			title: 'Which pattern makes a cube?',
			body: [
				'Picture folding each pattern. One square stays on the table as the base; the others fold up around it.',
				'Which pattern closes into a cube?'
			],
			callout: {
				kind: 'warn',
				text: 'Six squares are not enough on their own. If two squares would fold onto the same face, or four squares make a block, the pattern fails.'
			},
			changes: ['+ patterns A, B, C'],
			metrics: { F: 6, E: 12, V: 8 },
			predict: {
				question: 'Which pattern folds into a cube?',
				choices: [
					{ text: 'A only', correct: true },
					{
						text: 'B only',
						hint: 'In a 2 × 3 block, the corner squares meet at the middle and can’t stand up as separate walls.'
					},
					{
						text: 'all three',
						hint: 'Pattern C has five in a row. Five walls in a ring is one too many.'
					}
				],
				explain: 'There are exactly 11 different nets of a cube.'
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: revealed
						? {
								...patterns({
									fold: 0.6,
									labels: ['closes', 'jams', 'overlaps'],
									tones: ['result', 'error', 'error']
								}),
								note: text(400, 90, 'Red squares would land on a face already used.', {
									size: 18,
									tone: 'error',
									bold: false
								}),
								eleven: text(400, 415, 'There are exactly 11 different nets of a cube.', {
									size: 17,
									tone: 'accent'
								})
							}
						: patterns({})
				}
			})
		},
		{
			short: 'Curved solids',
			chapter: 'explore',
			title: 'Cylinders, cones and the sphere',
			body: [
				'Peel the label off a tin. It is a <b>rectangle</b>, and its long side is exactly the distance round the circle. So a cylinder’s net is one rectangle and two circles.',
				'A cone unrolls into a fan-shaped piece of a circle, plus a circle for its base. A sphere has <b>no net</b>: try flattening orange peel and it always tears or crumples.'
			],
			changes: ['− cube patterns', '+ curved solids unrolling (toggle)'],
			metrics: { F: '—', E: '—', V: '—' },
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Solid',
				value: 'cylinder',
				options: [
					{ value: 'cylinder', label: 'cylinder' },
					{ value: 'cone', label: 'cone' },
					{ value: 'sphere', label: 'sphere' }
				]
			},
			scene: { entities: {} },
			live: (v) => ({ scene: { entities: curvedNet(String(v.kind)) } })
		},
		{
			short: 'Counts pattern',
			chapter: 'explore',
			title: 'Faces, edges, vertices together',
			body: [
				'A solid made only of flat faces is called a <b>polyhedron</b>. Count V, E and F for some of them.',
				'Now work out $V - E + F$ for each one. Every time, the answer is <b>2</b>.'
			],
			changes: ['− curved solids', '+ table of counts'],
			metrics: { F: '6, 5, 5', E: '12, 9, 8', V: '8, 6, 5' },
			scene: {
				entities: {
					...smallSolids(200, [170, 230, 290]),
					counts: table(270, 80, COUNTS, {
						colW: [180, 60, 60, 60, 130],
						rowH: 60,
						highlightCol: 4
					})
				}
			}
		},
		{
			short: 'Why it stays 2',
			chapter: 'derive',
			title: 'Euler’s rule: $V - E + F = 2$',
			body: [
				'Slice one corner off a cube. You lose 1 vertex but gain 3: V goes up by 2. You gain 3 edges and 1 face. So $V - E + F$ changes by $2 - 3 + 1 = 0$. <b>It doesn’t change at all.</b>',
				'Changes like this, slicing, adding a point, joining faces, always balance out. That is why this count is the same for these solids. It is called <b>Euler’s rule</b>: $V - E + F = 2$, for any polyhedron without holes through it.'
			],
			callout: {
				kind: 'insight',
				text: 'Mathematicians later proved it for every such polyhedron, by showing every possible change balances like this one.'
			},
			changes: ['~ cube corner sliced off', '+ updated counts'],
			metrics: { F: 7, E: 15, V: 10 },
			scene: {
				entities: {
					...slicedCube(1.4),
					work: panel(
						440,
						60,
						336,
						[
							'V: 8 → 10 (lost 1, gained 3)',
							'E: 12 → 15 (gained 3)',
							'F: 6 → 7 (gained 1)',
							'change in $V - E + F = +2 - 3 + 1 = 0$',
							'cube: $8 - 12 + 6 = 2$',
							'sliced cube: $10 - 15 + 7 = 2$'
						],
						{ size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Solids have faces, edges and vertices. A cube: 6 faces, 12 edges, 8 vertices.</li><li>Prisms have the same cross-section all through; pyramids rise from a base to an apex.</li><li>A net is a flat pattern that folds into the solid, using every face once.</li><li>Not every six-square pattern makes a cube; there are exactly 11 that do.</li><li>A cylinder’s net is a rectangle and two circles. A sphere has no net.</li><li>For a polyhedron without holes, $V - E + F = 2$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: add up the areas in a net to find the surface area of a solid.'
			},
			changes: ['+ summary'],
			metrics: { F: 6, E: 12, V: 8 },
			scene: {
				entities: {
					...foldingCross(40, 60, 40, 0.35),
					cyLid: circle(130, 260, 22, { filled: true, tone: 'teal' }),
					cyLabel: rect(130 - Math.PI * 22, 282, 2 * Math.PI * 22, 70, { tone: 'teal', fill: 0.3 }),
					cyBase: circle(130, 374, 22, { filled: true, tone: 'teal' }),
					counts: table(320, 110, COUNTS, { colW: [150, 50, 50, 50, 110], rowH: 44, size: 15 }),
					euler: text(525, 340, '$V - E + F = 2$', { size: 30, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A triangular prism has 5 faces and 6 vertices. Use $V - E + F = 2$ to find how many edges it has.',
			answer: 9,
			explain: '$6 - E + 5 = 2$, so $E = 9$: three on each triangle end and three joining them.'
		},
		{
			kind: 'choice',
			question: 'A square-based pyramid has…',
			choices: [
				{ text: '4 faces, 8 edges, 4 vertices' },
				{ text: '5 faces, 6 edges, 5 vertices' },
				{ text: '5 faces, 8 edges, 5 vertices', correct: true }
			],
			explain:
				'One square and four triangles (5 faces), 4 base edges and 4 up to the apex (8 edges), 4 base corners and the apex (5 vertices). Check: $5 - 8 + 5 = 2$.'
		}
	]
};

export default lesson;
