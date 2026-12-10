import type { Entity, Tone } from '@dfs/engine';
import { angle, arc, circle, dot, panel, ray, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/02-angle-relationships.md
 * The storyboard uses an 800 × 500 stage; the layout is fitted to 800 × 450,
 * so the scissors sit higher (O at (400, 155)) to leave room for the panels.
 * Line 1 runs along 20°/200°; line 2 along u/u+180° (u = 160° unless dragged).
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;
const norm = (d: number) => ((d % 360) + 360) % 360;
const at = (x: number, y: number, d: number, r: number): [number, number] => [
	x + r * Math.cos(rad(d)),
	y - r * Math.sin(rad(d))
];

/**
 * Label for an angle mark of radius r: outside the arc, and further out for
 * thin angles so the label (about 5 units per character each side) clears both arms.
 */
function arcLabel(
	x: number,
	y: number,
	from: number,
	sweep: number,
	r: number,
	label: string,
	tone?: Tone,
	far?: number
) {
	const halfW = label.length * 5.1;
	const dist = far
		? far
		: sweep >= 180
			? r + 20
			: Math.max(r + 20, Math.min(120, (1.1 * halfW) / Math.sin(rad(sweep / 2))));
	const [lx, ly] = at(x, y, from + sweep / 2, dist);
	return text(lx, ly, label, { size: 17, tone });
}

/** Angle mark from `from` turning `sweep` degrees anticlockwise, with its label. */
function mark(
	id: string,
	x: number,
	y: number,
	from: number,
	sweep: number,
	label: string,
	o: { r?: number; tone?: Tone; far?: number } = {}
): Entities {
	if (sweep < 0.5) return {};
	const r = o.r ?? 38;
	return {
		[id]: angle(x, y, from, from + sweep, { r, tone: o.tone }),
		[`${id}L`]: arcLabel(x, y, from, sweep, r, label, o.tone, o.far)
	};
}

const O = { x: 400, y: 155 };
const H = 130;

/** The open scissors: line 1 along 20°/200°, line 2 along u/u+180°. */
function scissors(
	u: number,
	labels: { a: string; b: string; c: string; d: string },
	o: { hi?: 'c'; rings?: boolean; handle?: boolean } = {}
): Entities {
	const [x1, y1] = at(O.x, O.y, 20, H);
	const [x2, y2] = at(O.x, O.y, 200, H);
	const [x3, y3] = at(O.x, O.y, u, H);
	const [x4, y4] = at(O.x, O.y, u + 180, H);
	const a = 200 - u;
	const b = u - 20;
	// A thin angle next to the drag handle puts its label beyond the handle.
	const far = (sweep: number) => (o.handle && sweep < 30 ? H + 50 : undefined);
	const out: Entities = {
		...mark('a', O.x, O.y, u + 180 - 360, a, labels.a, { tone: 'given' }),
		...mark('b', O.x, O.y, 20, b, labels.b, { tone: 'unknown', far: far(b) }),
		...mark('c', O.x, O.y, u, a, labels.c, {
			tone: o.hi === 'c' ? 'accent' : 'unknown',
			r: o.hi === 'c' ? 46 : 38,
			far: far(a)
		}),
		...mark('d', O.x, O.y, 200, b, labels.d, { tone: 'unknown' }),
		l1: segment(x2, y2, x1, y1, { width: 3 }),
		l2: segment(x4, y4, x3, y3, { width: 3 }),
		O: dot(O.x, O.y, { r: 5, tone: 'ink' })
	};
	if (o.rings) {
		const [rx1, ry1] = at(O.x, O.y, 200, H + 20);
		const [rx2, ry2] = at(O.x, O.y, u, H + 20);
		out.ring1 = circle(rx1, ry1, 16, { tone: 'muted', alpha: 0.6 });
		out.ring2 = circle(rx2, ry2, 16, { tone: 'muted', alpha: 0.6 });
	}
	if (o.handle) out.h = dot(x3, y3, { r: 9, tone: 'accent' });
	return out;
}

const start = { a: 'a = 40°', b: 'b = ?', c: 'c = ?', d: 'd = ?' };
const solved = { a: 'a = 40°', b: 'b = 140°', c: 'c = 40°', d: 'd = 140°' };

/** A straight line through (x, y) split by a ray at `t` degrees into p and q. */
function straight(x: number, y: number, half: number, t: number, len: number): Entities {
	return {
		l1: segment(x - half, y, x + half, y, { width: 3, arrow: 'both' }),
		r: ray(x, y, t, len),
		...mark('p', x, y, 0, t, `p = ${t}°`, { r: 45, tone: 'given' }),
		...mark('q', x, y, t, 180 - t, `q = ${180 - t}°`, { r: 45, tone: 'blue' }),
		O: dot(x, y, { r: 5, tone: 'ink' })
	};
}

/** Directions of the four rays around P (step 5). */
const P = { x: 400, y: 235 };
const RAYS = [0, 100, 190, 280];

const lesson: LessonInput = {
	id: 'angle-relationships',
	title: 'Complementary, supplementary and vertically opposite angles',
	summary: 'Measure one angle of an open pair of scissors and you know all four. Here is why.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['points-lines-and-angles'],
	metrics: [
		{ key: 'a', label: 'a' },
		{ key: 'b', label: 'b' },
		{ key: 'c', label: 'c' },
		{ key: 'd', label: 'd' }
	],
	goals: [
		{ text: 'Angles on a straight line add to 180°; angles at a point add to 360°', step: 5 },
		{ text: 'Use the words complementary and supplementary correctly', step: 4 },
		{ text: 'Prove that vertically opposite angles are equal', step: 7 }
	],
	steps: [
		{
			short: 'Scissors',
			chapter: 'problem',
			title: 'One angle known, three to find',
			body: [
				'A pair of scissors is open. The blades cross and make four angles around one point.',
				'You measure one of them: <b>40°</b>. Can you find the other three without measuring again?'
			],
			changes: ['+ two crossing lines with one angle labelled 40°'],
			metrics: { a: '40°', b: '?', c: '?', d: '?' },
			scene: { entities: scissors(160, start, { rings: true }) }
		},
		{
			short: 'Straight line',
			chapter: 'derive',
			title: 'Angles on a straight line add to 180°',
			body: [
				'A straight line through a point is a <b>half turn</b>: 180°. Draw a ray out of it and the half turn is split into two angles.',
				'These two angles sit side by side, sharing an arm. Angles like that are called <b>adjacent</b>. Together they still make the half turn, so <b>they add to 180°</b>. Here 60° + 120° = 180°.'
			],
			changes: ['− line 2', '+ one ray splitting the straight angle'],
			metrics: { a: '40°', b: '?', c: '?', d: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Turn the ray', min: 0, max: 180, step: 1, value: 60 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const t = Number(v.t);
				return {
					scene: {
						entities: {
							...straight(400, 280, 270, t, 200),
							work: panel(280, 315, 240, ['p + q = 180°', `${t}° + ${180 - t}° = 180°`])
						}
					}
				};
			}
		},
		{
			short: 'Supplementary',
			chapter: 'explore',
			title: 'A pair that makes a straight line',
			body: [
				'Two angles that add up to 180° are called <b>supplementary</b>. Each one is the <b>supplement</b> of the other.',
				'40° and 140° are supplementary. To find a supplement, take the angle away from 180°: 180° − 40° = 140°.'
			],
			changes: ['~ ray moves to 40°', '+ label "supplementary"'],
			metrics: { a: '40°', b: '?', c: '?', d: '?' },
			scene: {
				entities: {
					...straight(400, 280, 270, 40, 200),
					sup: text(400, 330, 'supplementary', { size: 22, tone: 'accent' })
				}
			}
		},
		{
			short: 'Complementary',
			chapter: 'explore',
			title: 'A pair that makes a square corner',
			body: [
				'Now split a <b>right angle</b> (90°) instead. Two angles that add up to 90° are called <b>complementary</b>. Here 30° + 60° = 90°.',
				'Find a complement by taking the angle away from 90°: 90° − 30° = 60°.'
			],
			callout: {
				kind: 'warn',
				text: 'People often swap the two words. Look at the pictures: complementary angles fill a square corner (90°). Supplementary angles fill a straight line (180°).'
			},
			changes: ['+ right angle split into 30° and 60°'],
			metrics: { a: '40°', b: '?', c: '?', d: '?' },
			scene: {
				entities: {
					...straight(210, 280, 180, 40, 150),
					sup: text(210, 330, 'supplementary', { size: 22, tone: 'accent' }),
					sq: angle(560, 350, 0, 90, { r: 28, tone: 'ink' }),
					...mark('m', 560, 350, 0, 30, '30°', { r: 60, tone: 'given' }),
					...mark('n', 560, 350, 30, 60, '60°', { r: 60, tone: 'blue' }),
					q0: ray(560, 350, 0, 190),
					q90: ray(560, 350, 90, 190),
					q30: ray(560, 350, 30, 190),
					Q: dot(560, 350, { r: 5, tone: 'ink', label: 'Q', labelPos: 'below' }),
					com: text(660, 405, 'complementary', { size: 22, tone: 'accent' })
				}
			}
		},
		{
			short: 'Full turn',
			chapter: 'derive',
			title: 'Angles at a point add to 360°',
			body: [
				'Now go all the way round a point. However many angles you cut it into, together they make <b>one full turn</b>. So angles around a point add to <b>360°</b>.'
			],
			changes: ['+ four angles filling a full turn'],
			metrics: { a: '40°', b: '?', c: '?', d: '?' },
			interact: {
				kind: 'drag',
				handles: RAYS.map((d, i) => ({
					target: `h${i}`,
					label: `ray ${i + 1}`,
					x: { key: `r${i}`, min: 0, max: 360, step: 1, value: d },
					project: (p: { x: number; y: number }) => ({
						[`r${i}`]: norm((Math.atan2(P.y - p.y, p.x - P.x) * 180) / Math.PI)
					})
				}))
			},
			scene: { entities: {} },
			live: (v) => {
				const dirs = RAYS.map((_, i) => norm(Number(v[`r${i}`])));
				const sorted = [...dirs].sort((x, y) => x - y);
				const out: Entities = {};
				const sizes: number[] = [];
				const tones: Tone[] = ['given', 'blue', 'teal', 'accent'];
				sorted.forEach((d, i) => {
					const next = i === 3 ? sorted[0]! + 360 : sorted[i + 1]!;
					const s = Math.round(next - d);
					sizes.push(s);
					Object.assign(out, mark(`s${i}`, P.x, P.y, d, s, `${s}°`, { r: 40, tone: tones[i] }));
				});
				dirs.forEach((d, i) => {
					const [hx, hy] = at(P.x, P.y, d, 160);
					out[`ray${i}`] = ray(P.x, P.y, d, 160);
					out[`h${i}`] = dot(hx, hy, { r: 8, tone: 'accent' });
				});
				out.P = dot(P.x, P.y, { r: 5, tone: 'ink', label: 'P', labelPos: 'below' });
				out.work = panel(30, 30, 330, [`${sizes.map((s) => `${s}°`).join(' + ')} = 360°`]);
				return { scene: { entities: out } };
			}
		},
		{
			short: 'Guess the opposite',
			chapter: 'predict',
			title: 'What is the angle opposite 40°?',
			body: [
				'The angle straight across the crossing point from a is c. Angles placed like this are called <b>vertically opposite</b> angles (in the USA: vertical angles). They share a vertex but no arm.',
				'Before we work it out, guess.'
			],
			changes: ['~ angle c highlighted'],
			metrics: { a: '40°', b: '?', c: '?', d: '?' },
			predict: {
				question: 'How big is angle c?',
				choices: [
					{ text: '40°', correct: true },
					{
						text: '140°',
						hint: '140° is the angle next to a, on the same straight line. c is across from a.'
					},
					{
						text: '50°',
						hint: '50° would make c and a add to 90°. Nothing here is a square corner.'
					}
				]
			},
			scene: { entities: scissors(160, start, { hi: 'c', rings: true }) }
		},
		{
			short: 'Why they are equal',
			chapter: 'prove',
			title: 'Vertically opposite angles are equal',
			body: [
				'Angles a and b sit on one straight line, so a + b = 180°. Angles b and c sit on the other straight line, so b + c = 180°.',
				'Both a and c are "whatever makes 180° with b". So they must be the same size. <b>Vertically opposite angles are always equal.</b>'
			],
			callout: {
				kind: 'insight',
				text: 'This works for any crossing, at any angle. We never used the number 40.'
			},
			changes: ['~ c = 40°'],
			metrics: { a: '40°', b: '?', c: '40°', d: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'h',
						label: 'end of line 2',
						x: { key: 'u', min: 30, max: 190, step: 1, value: 160 },
						project: (p) => {
							let d = norm((Math.atan2(O.y - p.y, p.x - O.x) * 180) / Math.PI);
							if (d >= 200) d -= 180;
							else if (d < 20) d += 180;
							return { u: d };
						}
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const u = Number(v.u);
				const a = 200 - u;
				const b = u - 20;
				const moved = u !== 160;
				return {
					scene: {
						entities: {
							...scissors(
								u,
								{
									a: `a = ${a}°`,
									b: moved ? `b = ${b}°` : 'b = ?',
									c: `c = ${a}°`,
									d: moved ? `d = ${b}°` : 'd = ?'
								},
								{ hi: 'c', handle: true }
							),
							work: panel(100, 300, 600, [
								'a + b = 180° (straight line)',
								'b + c = 180° (straight line)',
								'a and c each add with b to make 180°, so a = c'
							])
						}
					},
					metrics: { a: `${a}°`, b: '?', c: `${a}°`, d: '?' }
				};
			}
		},
		{
			short: 'Solve the scissors',
			chapter: 'technique',
			title: 'All four angles',
			body: [
				'b is on a straight line with a, so b = 180° − 40° = <b>140°</b>. d is opposite b, so d = 140° too.',
				'Check with the full turn: 40° + 140° + 40° + 140° = 360°. It works.'
			],
			changes: ['~ b = 140°', '~ d = 140°'],
			metrics: { a: '40°', b: '140°', c: '40°', d: '140°' },
			scene: {
				entities: {
					...scissors(160, solved, { rings: true }),
					work: panel(100, 300, 600, [
						'b = 180° − 40° = 140°',
						'd = b = 140°',
						'check: 40° + 140° + 40° + 140° = 360°'
					])
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Complementary angles add to 90° (a square corner).</li><li>Supplementary angles add to 180° (a straight line).</li><li>Angles on a straight line add to 180°; angles around a point add to 360°.</li><li>Vertically opposite angles are equal, because each makes 180° with the same neighbour.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: cross two parallel lines with a third line and eight angles appear. Most of them are copies of each other.'
			},
			changes: ['+ summary icons'],
			metrics: { a: '40°', b: '140°', c: '40°', d: '140°' },
			scene: {
				entities: {
					...scissors(160, solved, { rings: true }),
					i90: angle(150, 400, 0, 90, { r: 30, arms: 80, tone: 'given' }),
					i90L: text(225, 345, '90°', { size: 20 }),
					i180: segment(310, 400, 490, 400, { width: 3 }),
					i180a: angle(400, 400, 0, 180, { r: 30, tone: 'blue' }),
					i180L: text(400, 345, '180°', { size: 20 }),
					i360: arc(640, 365, 38, 5, 350, { arrow: true, tone: 'teal' }),
					i360O: dot(640, 365, { r: 5, tone: 'ink' }),
					i360L: text(720, 365, '360°', { size: 20 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Two angles are complementary. One of them is 35°. How big is the other?',
			answer: 55,
			unit: '°',
			explain: 'Complementary angles add to 90°, so the other is 90° − 35° = 55°.'
		},
		{
			kind: 'choice',
			question:
				'Two straight roads cross. One of the four angles is 115°. The angle next to it, along the same road, is…',
			choices: [{ text: '115°' }, { text: '65°', correct: true }, { text: '245°' }],
			explain:
				'Neighbouring angles on a straight line add to 180°: 180° − 115° = 65°. The 115° one is the angle opposite.'
		}
	]
};

export default lesson;
