import type { Entity, Tone } from '@dfs/engine';
import { angle, arc, circle, dot, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/14-circle-theorems.md
 * The circle sits left of centre (O = (230, 235), radius 160) so the proof
 * panels fit on the right. Positions on the circle are angles from O,
 * anticlockwise from rightward, as in the storyboard. Draggable points
 * use `project` to turn the pointer into an angle around O.
 */

type Entities = Record<string, Entity>;
type Pt = { x: number; y: number };

const O: Pt = { x: 230, y: 235 };
const R = 160;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Point on a circle (centre c, radius r) at angle d degrees. */
const at = (d: number, c: Pt = O, r = R): Pt => ({
	x: c.x + r * Math.cos(rad(d)),
	y: c.y - r * Math.sin(rad(d))
});
/** Direction from p to q in degrees, anticlockwise from rightward. */
const dir = (p: Pt, q: Pt) => deg(Math.atan2(-(q.y - p.y), q.x - p.x));
/** Angle at v between the rays to p and q (the one under 180°), in degrees. */
const between = (v: Pt, p: Pt, q: Pt) => {
	const d = Math.abs(dir(v, p) - dir(v, q)) % 360;
	return Math.min(d, 360 - d);
};

/** An angle mark at v between rays to p and q (the side under 180°). */
function mark(v: Pt, p: Pt, q: Pt, o: { r?: number; label?: string; tone?: Tone } = {}) {
	const a = dir(v, p);
	const b = dir(v, q);
	const sweep = (((b - a) % 360) + 360) % 360;
	return sweep <= 180
		? angle(v.x, v.y, a, b, { r: 30, ...o })
		: angle(v.x, v.y, b, a, { r: 30, ...o });
}

const seg = (p: Pt, q: Pt, o: Parameters<typeof segment>[4] = {}) =>
	segment(p.x, p.y, q.x, q.y, { width: 2.5, ...o });
const pt = (p: Pt, lab: string, o: Parameters<typeof dot>[2] = {}) =>
	dot(p.x, p.y, { r: 7, label: lab, ...o });

/** Angle of a pointer position around O, in [0, 360). */
const pointerDeg = (p: Pt) => ((dir(O, p) % 360) + 360) % 360;

/** Keep a dragged point on the major arc of A(200°)–B(340°): values 340…560 (mod 360). */
function onMajorArc(p: Pt) {
	let t = pointerDeg(p);
	if (t < 340) t += 360;
	if (t > 560) t = t < 630 ? 560 : 340;
	return t;
}

const A0 = 200;
const B0 = 340;
const ring = () => ({ ring: circle(O.x, O.y, R, { tone: 'ink' }) });
const chordAB = (a = A0, b = B0) => ({ ab: seg(at(a), at(b)) });
const goalPosts = (a = A0, b = B0): Entities => ({
	A: pt(at(a), 'A', { labelPos: 'below', tone: 'ink' }),
	B: pt(at(b), 'B', { labelPos: 'below', tone: 'ink' })
});

/** A viewer at angle d: sight lines to A and B, an angle mark, and the point. */
function viewer(
	id: string,
	d: number,
	lab: string,
	angLabel: string,
	tone: Tone = 'given'
): Entities {
	const P = at(d);
	return {
		[`${id}a`]: seg(P, at(A0), { tone: 'muted', width: 2 }),
		[`${id}b`]: seg(P, at(B0), { tone: 'muted', width: 2 }),
		[`${id}m`]: mark(P, at(A0), at(B0), { label: angLabel, r: 28 }),
		[id]: pt(P, lab, { tone })
	};
}

/** The major segment above chord AB, as a polygon. */
function majorSegment(): Entities {
	const pts: number[] = [];
	for (let d = B0; d <= A0 + 360; d += 5) {
		const p = at(d);
		pts.push(p.x, p.y);
	}
	return { seg: polygon(pts, { tone: 'teal', fill: 0.14, width: 0 }) };
}

/** Step 4: the proof figure with P at angle p (on the major arc). */
function proof(p: number): { scene: { entities: Entities }; metrics: Record<string, string> } {
	const P = at(p);
	const A = at(A0);
	const B = at(B0);
	const Q = at(p + 180);
	const x = Math.round(between(P, O, A));
	const t = ((p % 360) + 360) % 360;
	const inside = t > 20 && t < 160;
	const y = inside ? 70 - x : Math.round(between(P, O, B));
	const lines = inside
		? [
				'OA = OP (radii), so triangle OPA',
				'is isosceles: two angles x',
				'AOQ is an exterior angle: x + x = 2x',
				'in the same way, BOQ = 2y',
				'AOB = 2x + 2y = 2 × (x + y) = 2 × APB',
				`x = ${x}°, y = ${y}°`,
				'so AOB = 140° and APB = 70°'
			]
		: y > x
			? [
					'OA = OP (radii), so triangle OPA',
					'is isosceles: two angles x',
					'AOQ = x + x = 2x, BOQ = 2y',
					'O is outside angle APB, so subtract:',
					'AOB = 2y − 2x and APB = y − x',
					`x = ${x}°, y = ${y}°`,
					'so AOB = 140° and APB = 70°'
				]
			: [
					'OA = OP (radii), so triangle OPA',
					'is isosceles: two angles x',
					'AOQ = x + x = 2x, BOQ = 2y',
					'O is outside angle APB, so subtract:',
					'AOB = 2x − 2y and APB = x − y',
					`x = ${x}°, y = ${y}°`,
					'so AOB = 140° and APB = 70°'
				];
	return {
		scene: {
			entities: {
				...ring(),
				tA: polygon([P.x, P.y, O.x, O.y, A.x, A.y], { tone: 'result', fill: 0.2, width: 0 }),
				tB: polygon([P.x, P.y, O.x, O.y, B.x, B.y], { tone: 'blue', fill: 0.2, width: 0 }),
				...chordAB(),
				diam: seg(P, Q, { dashed: true, tone: 'muted', width: 2 }),
				pa: seg(P, A, { width: 2 }),
				pb: seg(P, B, { width: 2 }),
				oa: polygon([O.x, O.y, A.x, A.y], { open: true, ticks: [1], tone: 'blue', width: 2.5 }),
				ob: polygon([O.x, O.y, B.x, B.y], { open: true, ticks: [1], tone: 'blue', width: 2.5 }),
				op: polygon([O.x, O.y, P.x, P.y], { open: true, ticks: [1], tone: 'blue', width: 2.5 }),
				mPx: mark(P, O, A, { label: 'x', tone: 'result', r: 40 }),
				mPy: mark(P, O, B, { label: 'y', tone: 'blue', r: 52 }),
				mAx: mark(A, O, P, { label: 'x', tone: 'result', r: 30 }),
				mBy: mark(B, O, P, { label: 'y', tone: 'blue', r: 30 }),
				mO2x: mark(O, A, Q, { label: '2x', tone: 'result', r: 26 }),
				mO2y: mark(O, B, Q, { label: '2y', tone: 'blue', r: 38 }),
				...goalPosts(),
				O: pt(O, 'O', { tone: 'ink', r: 5, labelPos: 'above' }),
				Q: pt(Q, 'Q', { tone: 'muted', r: 5, labelPos: 'below' }),
				P: pt(P, 'P', { tone: 'given' }),
				work: panel(420, 60, 360, lines, { size: 15, lineH: 32, highlight: 4 })
			}
		},
		metrics: { centre: '140°', edge: '70°' }
	};
}

/** A small diagram for the recap: circle centre (cx, cy), radius 70. */
function mini(id: string, cx: number, cy: number, kind: 1 | 2 | 3 | 4, title: string): Entities {
	const c = { x: cx, y: cy };
	const r = 70;
	const P = (d: number) => at(d, c, r);
	const out: Entities = {
		[`${id}c`]: circle(cx, cy, r, { tone: 'ink' }),
		[`${id}t`]: text(cx, cy + r + 34, title, { size: 16, w: 186 })
	};
	const lines = (pairs: [Pt, Pt][], tone: Tone = 'ink') =>
		pairs.forEach(([p, q], i) => (out[`${id}l${tone}${i}`] = seg(p, q, { width: 2, tone })));
	if (kind === 1) {
		lines([
			[P(90), P(200)],
			[P(90), P(340)]
		]);
		lines(
			[
				[c, P(200)],
				[c, P(340)]
			],
			'blue'
		);
		out[`${id}m1`] = angle(cx, cy, 200, 340, { r: 16, label: '140°', tone: 'blue' });
		out[`${id}m2`] = mark(P(90), P(200), P(340), { r: 16, label: '70°' });
	} else if (kind === 2) {
		lines([
			[P(180), P(0)],
			[P(120), P(180)],
			[P(120), P(0)]
		]);
		out[`${id}m1`] = mark(P(120), P(180), P(0), { r: 22 });
		out[`${id}m2`] = text(cx + 12, cy - 30, '90°', { size: 16, tone: 'accent' });
	} else if (kind === 3) {
		lines([
			[P(200), P(340)],
			[P(140), P(200)],
			[P(140), P(340)],
			[P(50), P(200)],
			[P(50), P(340)]
		]);
		out[`${id}m1`] = mark(P(140), P(200), P(340), { r: 16, label: '70°' });
		out[`${id}m2`] = mark(P(50), P(200), P(340), { r: 16, label: '70°', tone: 'blue' });
	} else {
		const q = [P(200), P(270), P(340), P(90)];
		out[`${id}q`] = polygon(
			q.flatMap((p) => [p.x, p.y]),
			{ tone: 'teal', fill: 0.15 }
		);
		out[`${id}m1`] = mark(P(90), P(200), P(340), { r: 16, label: '70°' });
		out[`${id}m2`] = mark(P(270), P(200), P(340), { r: 14, label: '110°', tone: 'blue' });
	}
	return out;
}

const lesson: LessonInput = {
	id: 'circle-theorems',
	title: 'Circle theorems: angles',
	summary:
		'Stand anywhere on a circle and a goal on it looks exactly as wide. Two isosceles triangles explain why, and four rules follow.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['circles-and-pi', 'triangles'],
	metrics: [
		{ key: 'centre', label: 'At centre' },
		{ key: 'edge', label: 'At edge' }
	],
	goals: [
		{ text: 'Know the words chord, arc, subtend and segment', step: 2 },
		{ text: 'Prove the angle at the centre is twice the angle at the edge', step: 4 },
		{ text: 'Derive the semicircle, same-segment and cyclic-quadrilateral rules from it', step: 7 },
		{ text: 'Use the rules together to find missing angles', step: 8 }
	],
	steps: [
		{
			short: 'Watching the goal',
			chapter: 'problem',
			title: 'Who sees the widest goal?',
			body: [
				'A goal is marked by two posts, A and B, on a circular path. Three friends stand at different places on the same path, on the far side of the goal.',
				'Each friend sees the goal between their two lines of sight. Who sees the <b>widest angle</b>?'
			],
			changes: ['+ circle, goalposts and three viewers'],
			metrics: { centre: '?', edge: '?, ?, ?' },
			scene: {
				entities: {
					...ring(),
					...chordAB(),
					...viewer('p1', 150, 'P₁', '?'),
					...viewer('p2', 90, 'P₂', '?'),
					...viewer('p3', 30, 'P₃', '?'),
					...goalPosts(),
					q: text(600, 220, 'Who sees the widest angle?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Circle words',
			chapter: 'explore',
			title: 'Chords, arcs and angles that stand on them',
			body: [
				'A <b>chord</b> is a straight line joining two points on a circle, like AB. It splits the circle’s edge into two <b>arcs</b>: a short one (the minor arc) and a long one (the major arc).',
				'The angle AOB at the centre and the angle APB at the edge both <b>stand on</b> the same arc: the minor arc AB. We also say the chord AB <b>subtends</b> these angles.'
			],
			changes: ['− P₁ and P₃', '+ chord, arcs and the centre angle'],
			metrics: { centre: '?', edge: '?' },
			scene: {
				entities: {
					...ring(),
					major: arc(O.x, O.y, R, B0, A0 + 360, { tone: 'teal', dashed: true }),
					minor: arc(O.x, O.y, R, A0, B0, { tone: 'accent' }),
					minorL: text(O.x, 417, 'minor arc', { size: 17, tone: 'accent' }),
					majorL: text(O.x + 150, 55, 'major arc', { size: 17, tone: 'teal' }),
					ab: seg(at(A0), at(B0)),
					// Below the chord, left of the centre angle's "?" label.
					abL: text(150, 310, 'chord', { size: 16, bold: true }),
					oa: seg(O, at(A0), { tone: 'blue' }),
					ob: seg(O, at(B0), { tone: 'blue' }),
					mO: angle(O.x, O.y, A0, B0, { r: 30, label: '?', tone: 'blue' }),
					...viewer('p2', 90, 'P', '?'),
					...goalPosts(),
					O: pt(O, 'O', { tone: 'ink', r: 5 })
				}
			}
		},
		{
			short: 'Centre vs edge',
			chapter: 'predict',
			title: 'Guess the angle at the edge',
			body: [
				'The angle at the centre, AOB, is 140°. The angle at the edge, APB, stands on the same arc.',
				'How big do you think APB is?'
			],
			changes: ['~ centre angle = 140°'],
			metrics: { centre: '140°', edge: '?' },
			predict: {
				question: 'Angle APB is…',
				choices: [
					{
						text: '140°',
						hint: 'P is further from A and B than O is. Does the goal look as wide from further away?'
					},
					{ text: '70°', correct: true },
					{ text: '280°', hint: 'An angle in a triangle can’t be bigger than 180°.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...ring(),
						minor: arc(O.x, O.y, R, A0, B0, { tone: 'accent' }),
						ab: seg(at(A0), at(B0)),
						oa: seg(O, at(A0), { tone: 'blue' }),
						ob: seg(O, at(B0), { tone: 'blue' }),
						mO: angle(O.x, O.y, A0, B0, { r: 30, label: '140°', tone: 'blue' }),
						...viewer('p2', 90, 'P', revealed ? '70°' : '?'),
						...goalPosts(),
						O: pt(O, 'O', { tone: 'ink', r: 5 }),
						q: text(600, 220, revealed ? 'APB = 70°' : 'APB = ?', {
							size: 26,
							tone: revealed ? 'result' : 'unknown'
						})
					}
				},
				metrics: { centre: '140°', edge: revealed ? '70°' : '?' }
			})
		},
		{
			short: 'The key proof',
			chapter: 'prove',
			title: 'The angle at the centre is twice the angle at the edge',
			body: [
				'Draw the line from P through the centre. OA and OP are both radii, so triangle OPA is <b>isosceles</b>: its two base angles are equal. Call each one x. Angle AOQ is an exterior angle of this triangle, so it equals the two far angles added: 2x.',
				'The same happens on the other side with y. So the centre angle is $2x + 2y$, and the edge angle is $x + y$. <b>The angle at the centre is twice the angle at the edge</b>: 140° = 2 × 70°.'
			],
			callout: {
				kind: 'warn',
				text: 'It is the centre angle that is double, not the edge angle. And both angles must stand on the same arc.'
			},
			changes: ['+ diameter through P', '+ two isosceles triangles with marked angles'],
			metrics: { centre: '140°', edge: '70°' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						x: { key: 'p', min: 348, max: 552, step: 0, value: 450 },
						project: (p) => ({ p: onMajorArc(p) })
					}
				]
			},
			scene: { entities: {} },
			live: (v) => proof(Number(v.p))
		},
		{
			short: 'Half a circle',
			chapter: 'derive',
			title: 'The angle in a semicircle is 90°',
			body: [
				'Now make the chord a <b>diameter</b>: a chord through the centre. The angle at the centre is now a straight line: 180°.',
				'So the angle at the edge is half of that: <b>90°</b>. Any triangle with a diameter as one side and its third corner on the circle has a right angle at that corner.'
			],
			callout: {
				kind: 'tip',
				text: 'In the UK, the USA and many other countries, this fact is called <b>Thales’ theorem</b>. In India, that name usually means a different fact, about a line parallel to one side of a triangle.'
			},
			changes: ['~ chord AB becomes a diameter'],
			metrics: { centre: '180°', edge: '90°' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						x: { key: 'p', min: 8, max: 352, step: 0, value: 110 },
						project: (p) => {
							const t = pointerDeg(p);
							return { p: Math.abs(t - 180) < 8 ? (t < 180 ? 172 : 188) : t };
						}
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const d = Number(v.p);
				const P = at(d);
				const A = at(180);
				const B = at(0);
				const up = d < 180;
				return {
					scene: {
						entities: {
							...ring(),
							ab: seg(A, B),
							mO: angle(O.x, O.y, up ? 180 : 0, up ? 360 : 180, {
								r: 30,
								label: '180°',
								tone: 'blue'
							}),
							pa: seg(P, A, { width: 2 }),
							pb: seg(P, B, { width: 2 }),
							mP: mark(P, A, B, { r: 30 }),
							mPl: text(P.x + (O.x - P.x) * 0.3, P.y + (O.y - P.y) * 0.3, '90°', {
								size: 18,
								tone: 'accent'
							}),
							A: pt(A, 'A', { tone: 'ink', labelPos: up ? 'below' : 'above' }),
							B: pt(B, 'B', { tone: 'ink', labelPos: up ? 'below' : 'above' }),
							O: pt(O, 'O', { tone: 'ink', r: 5, labelPos: up ? 'below' : 'above' }),
							P: pt(P, 'P', { tone: 'given', labelPos: up ? 'above' : 'below' }),
							q: text(600, 220, 'APB = 90°', { size: 26, tone: 'result' })
						}
					},
					metrics: { centre: '180°', edge: '90°' }
				};
			}
		},
		{
			short: 'Back to the goal',
			chapter: 'derive',
			title: 'Angles in the same segment are equal',
			body: [
				'A chord cuts the circle into two pieces, each called a <b>segment</b>. All three friends are in the same segment. Each of their angles stands on the same arc AB, so each is half of the same centre angle, 140°.',
				'So they <b>all see 70°</b>. Nobody sees a wider goal. <b>Angles in the same segment are equal.</b>'
			],
			changes: ['~ A and B back to 200° and 340°', '+ P₁, P₃', '~ all edge angles = 70°'],
			metrics: { centre: '140°', edge: '70°, 70°, 70°' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'p1',
						label: 'friend P₁',
						x: { key: 'p1', min: 348, max: 552, step: 0, value: 510 },
						project: (p) => ({ p1: onMajorArc(p) })
					},
					{
						target: 'p2',
						label: 'friend P₂',
						x: { key: 'p2', min: 348, max: 552, step: 0, value: 450 },
						project: (p) => ({ p2: onMajorArc(p) })
					},
					{
						target: 'p3',
						label: 'friend P₃',
						x: { key: 'p3', min: 348, max: 552, step: 0, value: 390 },
						project: (p) => ({ p3: onMajorArc(p) })
					}
				]
			},
			scene: { entities: {} },
			live: (v) => ({
				scene: {
					entities: {
						...majorSegment(),
						...ring(),
						...chordAB(),
						segL: text(O.x, 266, 'segment', { size: 17, tone: 'teal' }),
						...viewer('p1', Number(v.p1), 'P₁', '70°'),
						...viewer('p2', Number(v.p2), 'P₂', '70°', 'blue'),
						...viewer('p3', Number(v.p3), 'P₃', '70°', 'teal'),
						...goalPosts(),
						q: text(600, 220, 'Everyone sees 70°', { size: 24, tone: 'result' })
					}
				},
				metrics: { centre: '140°', edge: '70°, 70°, 70°' }
			})
		},
		{
			short: 'Four corners',
			chapter: 'derive',
			title: 'Opposite angles of a cyclic quadrilateral add to 180°',
			body: [
				'A friend at S, on the <b>other side</b> of the goal, does not see 70°. S is in the other segment, and its angle stands on the long arc. Its centre angle is the reflex angle 220°, so S sees 110°.',
				'A quadrilateral with all four corners on a circle is called <b>cyclic</b>. Opposite corners P and S stand on the two arcs, whose centre angles fill the whole turn: 360°. Half of that is <b>180°</b>. Here 70° + 110° = 180°.'
			],
			changes: ['− P₁, P₃', '+ corner S and the cyclic quadrilateral'],
			metrics: { centre: '140° and 220°', edge: '70° and 110°' },
			scene: {
				entities: {
					...ring(),
					quad: polygon(
						[at(A0), at(270), at(B0), at(90)].flatMap((p) => [p.x, p.y]),
						{ tone: 'teal', fill: 0.12 }
					),
					oa: seg(O, at(A0), { tone: 'blue', width: 2 }),
					ob: seg(O, at(B0), { tone: 'blue', width: 2 }),
					mO: angle(O.x, O.y, A0, B0, { r: 24, label: '140°', tone: 'blue' }),
					mOr: angle(O.x, O.y, B0, A0 + 360, { r: 40, label: '220°', tone: 'accent' }),
					p2m: mark(at(90), at(A0), at(B0), { label: '70°', r: 28 }),
					sm: mark(at(270), at(A0), at(B0), { label: '110°', r: 28, tone: 'accent' }),
					...goalPosts(),
					p2: pt(at(90), 'P', { tone: 'given' }),
					S: pt(at(270), 'S', { tone: 'accent', labelPos: 'below' }),
					O: pt(O, 'O', { tone: 'ink', r: 5, labelPos: 'below' }),
					work: panel(440, 150, 320, ['P + S = ½ × 140° + ½ × 220°', '= ½ × 360° = 180°'], {
						highlight: 1,
						size: 17
					})
				}
			}
		},
		{
			short: 'Using the rules',
			chapter: 'technique',
			title: 'Three angles from one',
			body: [
				'AB is a diameter and angle CAB is 30°. C is on the circle, so angle ACB is in a semicircle: <b>90°</b>. Triangle ABC then gives angle ABC = 180° − 90° − 30° = <b>60°</b>.',
				'B and D are in the same segment of chord AC. Both angles stand on arc AC, so angle ADC = angle ABC = <b>60°</b>.'
			],
			changes: ['− goal picture', '+ worked diagram with four points'],
			metrics: { centre: '180°', edge: '90°, 60°, 60°' },
			scene: {
				entities: {
					...ring(),
					ab: seg(at(180), at(0)),
					ac: seg(at(180), at(60), { width: 2 }),
					cb: seg(at(60), at(0), { width: 2 }),
					ad: seg(at(180), at(250), { width: 2, tone: 'teal' }),
					dc: seg(at(250), at(60), { width: 2, tone: 'teal' }),
					mA: mark(at(180), at(60), at(0), { label: '30°', r: 46, tone: 'given' }),
					mC: mark(at(60), at(180), at(0), { r: 30 }),
					mCl: text(at(60).x - 4, at(60).y + 40, '90°', { size: 16, tone: 'accent' }),
					mB: mark(at(0), at(180), at(60), { label: '60°', r: 34, tone: 'blue' }),
					mD: mark(at(250), at(180), at(60), { label: '60°', r: 34, tone: 'teal' }),
					A: pt(at(180), 'A', { tone: 'ink', labelPos: 'below' }),
					B: pt(at(0), 'B', { tone: 'ink', labelPos: 'below' }),
					C: pt(at(60), 'C', { tone: 'ink' }),
					D: pt(at(250), 'D', { tone: 'ink', labelPos: 'below' }),
					O: pt(O, 'O', { tone: 'ink', r: 5, labelPos: 'below' }),
					work: panel(
						420,
						110,
						360,
						[
							'ACB = 90° (angle in a semicircle)',
							'ABC = 180° − 90° − 30° = 60°',
							'(triangle)',
							'ADC = ABC = 60° (same segment:',
							'both stand on arc AC)'
						],
						{ size: 16, lineH: 32 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Angle at the centre = 2 × angle at the edge, on the same arc (two isosceles triangles).</li><li>Angle in a semicircle = 90° (also called Thales’ theorem).</li><li>Angles in the same segment are equal.</li><li>Opposite angles of a cyclic quadrilateral add to 180°.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: chords and tangents. Why a line from the centre cuts a chord exactly in half, and why a tangent meets the radius at 90°.'
			},
			changes: ['+ four rule cards'],
			metrics: { centre: '140°', edge: '70°' },
			scene: {
				entities: {
					...mini('r1', 110, 190, 1, 'centre = 2 × edge'),
					...mini('r2', 300, 190, 2, 'semicircle: 90°'),
					...mini('r3', 490, 190, 3, 'same segment: equal'),
					...mini('r4', 680, 190, 4, 'opposite angles: 180°')
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'ABCD is a cyclic quadrilateral (all four corners on a circle). Angle A = 85°. What is angle C, opposite it?',
			answer: 95,
			unit: '°',
			explain: 'Opposite angles of a cyclic quadrilateral add to 180°: 180° − 85° = 95°.'
		},
		{
			kind: 'choice',
			question:
				'An angle at the edge of a circle, standing on an arc, is 35°. The angle at the centre on the same arc is…',
			choices: [{ text: '17.5°' }, { text: '35°' }, { text: '70°', correct: true }],
			explain: 'The angle at the centre is twice the angle at the edge: $2 \\times 35° = 70°$.'
		}
	]
};

export default lesson;
