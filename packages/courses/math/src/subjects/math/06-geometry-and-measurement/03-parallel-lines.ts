import type { Entity, Tone } from '@dfs/engine';
import { angle, arc, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/03-parallel-lines.md
 * The storyboard uses an 800 × 500 stage. Here the tracks sit at y = 140 and
 * y = 320 (still 180 apart) and the road crosses track 1 at P (300, 140), so
 * the working panels fit between the tracks on the right.
 * The road runs at 60°; the eight angle marks keep ids p1…p4 and q1…q4.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;
const at = (x: number, y: number, d: number, r: number): [number, number] => [
	x + r * Math.cos(rad(d)),
	y - r * Math.sin(rad(d))
];

const Y1 = 140;
const Y2 = 320;
const ROAD = 60;
const P: [number, number] = [300, Y1];
const Q: [number, number] = [300 - (Y2 - Y1) / Math.tan(rad(ROAD)), Y2];
const R = 34;

/** The four angles at a crossing: [from, sweep] for 1 top-right, 2 top-left, 3 bottom-left, 4 bottom-right. */
const quarters = (track: number): [number, number][] => [
	[track, ROAD - track],
	[ROAD, track + 180 - ROAD],
	[track + 180, ROAD + 180 - track - 180],
	[ROAD + 180, track + 360 - ROAD - 180]
];

/**
 * Angle mark k (1–4) at a crossing, with its label further out for thin
 * angles (sized for the longest label, "p2 = 120°") so it clears both lines.
 */
function mark(
	name: 'p' | 'q',
	k: number,
	value: string,
	tone: Tone,
	track = 0,
	labelled = true
): Entities {
	const [x, y] = name === 'p' ? P : Q;
	const [from, sweep] = quarters(track)[k - 1]!;
	const dist = Math.max(R + 20, Math.min(120, 51 / Math.sin(rad(sweep / 2))));
	const [lx, ly] = at(x, y, from + sweep / 2, dist);
	const out: Entities = { [`${name}${k}`]: angle(x, y, from, from + sweep, { r: R, tone }) };
	if (labelled) out[`${name}${k}L`] = text(lx, ly, `${name}${k} = ${value}`, { size: 17, tone });
	return out;
}

/** Track: a rail with faint sleepers. `turn` tilts it about its crossing point. */
function track(id: string, y: number, o: { arrows?: boolean; turn?: number } = {}): Entities {
	const place = o.turn ? { turn: o.turn, origin: Q } : { turn: 0, origin: Q };
	const out: Entities = {
		[id]: polygon([20, y, 780, y], { open: true, width: 3, arrows: [o.arrows ? 1 : 0], ...place })
	};
	for (let x = 40; x <= 760; x += 40)
		out[`${id}s${x}`] = segment(x, y - 7, x, y + 7, {
			width: 2,
			tone: 'muted',
			alpha: 0.5,
			...place
		});
	return out;
}

/** The road, top to bottom of the stage. */
const road = (alpha = 1) => {
	const [tx, ty] = at(P[0], P[1], ROAD, 100 / Math.sin(rad(ROAD)));
	const [bx, by] = at(Q[0], Q[1], ROAD + 180, 100 / Math.sin(rad(ROAD)));
	return { road: segment(bx, by, tx, ty, { width: 4, alpha }) };
};

const scene = (o: { arrows?: boolean; tilt?: number; roadAlpha?: number } = {}): Entities => ({
	...track('t1', Y1, { arrows: o.arrows }),
	...track('t2', Y2, { arrows: o.arrows, turn: o.tilt }),
	...road(o.roadAlpha)
});

const allTop = (tone: Tone = 'accent'): Entities => ({
	...mark('p', 1, '60°', tone),
	...mark('p', 2, '120°', tone),
	...mark('p', 3, '60°', tone),
	...mark('p', 4, '120°', tone)
});
const allBot = (tone: Tone = 'accent'): Entities => ({
	...mark('q', 1, '60°', tone),
	...mark('q', 2, '120°', tone),
	...mark('q', 3, '60°', tone),
	...mark('q', 4, '120°', tone)
});
const unknownBot = (): Entities => ({
	...mark('q', 1, '?', 'unknown'),
	...mark('q', 2, '?', 'unknown'),
	...mark('q', 3, '?', 'unknown'),
	...mark('q', 4, '?', 'unknown')
});

/**
 * Ghost of track 1 and P's four angles, slid by (dx, dy) and faded to `alpha`.
 * It starts 104 units in from the left so it still ends on stage after sliding to Q.
 */
function ghost(dx: number, dy: number, alpha: number): Entities {
	const place = { tx: dx, ty: dy, alpha };
	const out: Entities = {
		gT: polygon([20 + (P[0] - Q[0]), Y1, 780, Y1], {
			open: true,
			width: 3,
			tone: 'teal',
			...place
		})
	};
	quarters(0).forEach(([from, sweep], i) => {
		out[`g${i + 1}`] = angle(P[0], P[1], from, from + sweep, { r: R, tone: 'teal', ...place });
	});
	return out;
}

/** A traced letter shape (F, Z or C) along the lines. */
const trace = (pts: number[]) => ({
	shape: polygon(pts, { open: true, width: 7, tone: 'result', alpha: 0.45 })
});

const TOP = '60°, 120°, 60°, 120°';

const lesson: LessonInput = {
	id: 'parallel-lines',
	title: 'Parallel lines and transversals',
	summary:
		'A road crosses two railway tracks and makes eight angles. Measure one and you know them all.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['angle-relationships'],
	metrics: [
		{ key: 'top', label: 'Top crossing' },
		{ key: 'bot', label: 'Bottom crossing' }
	],
	goals: [
		{ text: 'Know what parallel lines and a transversal are', step: 2 },
		{ text: 'See why corresponding angles are equal', step: 4 },
		{
			text: 'Show that alternate angles are equal and co-interior angles add to 180°',
			step: 7
		},
		{ text: 'Know these facts only hold for parallel lines', step: 8 }
	],
	steps: [
		{
			short: 'Tracks and a road',
			chapter: 'problem',
			title: 'Eight angles from one measurement?',
			body: [
				'A straight road crosses two straight railway tracks. Where it meets each track, it makes four angles. That is eight angles in all.',
				'A surveyor measures only one of them: <b>60°</b>. Can you find all the other seven?'
			],
			changes: ['+ two tracks, one road, eight angles (one known)'],
			metrics: { top: '60°, ?, ?, ?', bot: '?, ?, ?, ?' },
			scene: {
				entities: {
					...scene(),
					...mark('p', 1, '60°', 'accent'),
					...mark('p', 2, '?', 'unknown'),
					...mark('p', 3, '?', 'unknown'),
					...mark('p', 4, '?', 'unknown'),
					...unknownBot()
				}
			}
		},
		{
			short: 'Parallel',
			chapter: 'explore',
			title: 'Lines that never meet',
			body: [
				'The two tracks point in <b>exactly the same direction</b>. They stay the same distance apart forever and never meet. Lines like this are <b>parallel</b>. We show it with matching arrow marks.',
				'A line that cuts across two or more lines is called a <b>transversal</b>. Our road is a transversal.'
			],
			changes: ['+ parallel arrow marks', '+ three equal gap markers'],
			metrics: { top: '60°, ?, ?, ?', bot: '?, ?, ?, ?' },
			scene: {
				entities: {
					...scene({ arrows: true, roadAlpha: 0.3 }),
					...mark('p', 1, '60°', 'accent'),
					...mark('p', 2, '?', 'unknown'),
					...mark('p', 3, '?', 'unknown'),
					...mark('p', 4, '?', 'unknown'),
					...unknownBot(),
					gap1: segment(70, Y1, 70, Y2, { arrow: 'both', tone: 'blue', label: '180 px' }),
					gap2: segment(450, Y1, 450, Y2, { arrow: 'both', tone: 'blue', label: '180 px' }),
					gap3: segment(680, Y1, 680, Y2, { arrow: 'both', tone: 'blue', label: '180 px' })
				}
			}
		},
		{
			short: 'Top crossing',
			chapter: 'technique',
			title: 'Fill in the first four',
			body: [
				'You already know how to do the top crossing. p2 sits on a straight line with p1, so p2 = 180° − 60° = 120°.',
				'p3 is vertically opposite p1, so it is 60°. p4 is vertically opposite p2, so it is 120°.'
			],
			changes: ['− gap markers', '~ p2, p3, p4 filled in'],
			metrics: { top: TOP, bot: '?, ?, ?, ?' },
			scene: {
				entities: {
					...scene({ arrows: true }),
					...ghost(0, 0, 0),
					...allTop(),
					...unknownBot(),
					work: panel(
						400,
						170,
						380,
						[
							'p2 = 180° − 60° = 120° (straight line)',
							'p3 = p1 = 60° (vertically opposite)',
							'p4 = p2 = 120° (vertically opposite)'
						],
						{ lineH: 30, size: 14 }
					)
				}
			}
		},
		{
			short: 'Slide the crossing',
			chapter: 'derive',
			title: 'Why the bottom crossing is a copy',
			body: [
				'Track 2 points in exactly the same direction as track 1. So slide track 1 down along the road. It never turns while it slides, so it lands right on top of track 2.',
				'Everything at P lands on Q. The angles at Q are <b>copies</b> of the angles at P. Angles in matching positions, like p1 and q1, are called <b>corresponding angles</b>. With parallel lines, they are equal.'
			],
			callout: {
				kind: 'tip',
				text: 'Corresponding angles often make an "F" shape (sometimes back-to-front or upside down).'
			},
			changes: ['+ ghost of track 1 slides onto track 2', '~ q1–q4 filled in'],
			metrics: { top: TOP, bot: TOP },
			scene: {
				entities: {
					...trace([P[0] + 110, Y1, ...P, ...at(P[0], P[1], ROAD, 80), ...P, ...Q, Q[0] + 110, Y2]),
					...scene({ arrows: true }),
					...ghost(Q[0] - P[0], Y2 - Y1, 0.35),
					...allTop(),
					...allBot(),
					...mark('p', 1, '60°', 'result'),
					...mark('q', 1, '60°', 'result')
				}
			}
		},
		{
			short: 'Between the lines',
			chapter: 'predict',
			title: 'Guess the angle in the Z',
			body: [
				'Look at the two angles <b>between</b> the tracks, on <b>opposite sides</b> of the road. They are tucked inside a "Z". Angles like this are called <b>alternate angles</b>.',
				'p3 is 60°. Guess q1.'
			],
			changes: ['~ only p3 and q1 shown', '+ Z shape'],
			metrics: { top: TOP, bot: '?, 120°, 60°, 120°' },
			predict: {
				question: 'How big is q1?',
				choices: [
					{ text: '60°', correct: true },
					{
						text: '120°',
						hint: '120° angles are the wide ones. Is q1 wide or narrow in the picture?'
					},
					{ text: '30°', hint: 'Nothing here adds to 90°. Try sliding the top crossing down.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...trace([P[0] - 120, Y1, ...P, ...Q, Q[0] + 120, Y2]),
						...scene({ arrows: true }),
						...mark('p', 3, '60°', 'result'),
						...(revealed ? mark('q', 1, '60°', 'result') : mark('q', 1, '?', 'unknown'))
					}
				},
				metrics: { top: TOP, bot: revealed ? TOP : '?, 120°, 60°, 120°' }
			})
		},
		{
			short: 'Why Z angles match',
			chapter: 'prove',
			title: 'Alternate angles are equal',
			body: [
				'p3 equals p1, because they are vertically opposite. p1 equals q1, because they are corresponding.',
				'So p3 equals q1. <b>Alternate angles are equal</b> whenever the lines are parallel.'
			],
			changes: ['+ p1 and two linking arrows', '~ q1 = 60°'],
			metrics: { top: TOP, bot: TOP },
			scene: {
				entities: {
					...scene({ arrows: true }),
					...mark('p', 1, '60°', 'accent'),
					...mark('p', 3, '60°', 'result'),
					...mark('q', 1, '60°', 'result'),
					vo: arc(P[0], P[1], 55, 210, 30, { arrow: true, tone: 'blue' }),
					voL: text(240, 55, 'vertically opposite', { size: 16, tone: 'blue' }),
					co: segment(...at(P[0], P[1], 25, 45), ...at(Q[0], Q[1], 50, 48), {
						arrow: 'end',
						tone: 'blue'
					}),
					coL: text(370, 230, 'corresponding', { size: 16, tone: 'blue' }),
					work: panel(
						470,
						170,
						300,
						['p3 = p1 (vertically opposite)', 'p1 = q1 (corresponding)', 'so p3 = q1'],
						{
							lineH: 30,
							size: 15
						}
					)
				}
			}
		},
		{
			short: 'The C shape',
			chapter: 'derive',
			title: 'Co-interior angles add to 180°',
			body: [
				'Now take two angles <b>between</b> the tracks, on the <b>same side</b> of the road. They sit inside a "C". These are <b>co-interior angles</b> (also called same-side interior angles).',
				'q2 and q1 make a straight line, so they add to 180°. And q1 is the same as p3. So <b>p3 + q2 = 180°</b>: 60° + 120°. Co-interior angles are supplementary, not equal.'
			],
			changes: ['~ highlight moves to p3 and q2', '+ C shape'],
			metrics: { top: TOP, bot: TOP },
			scene: {
				entities: {
					...trace([P[0] - 120, Y1, ...P, ...Q, Q[0] - 120, Y2]),
					...scene({ arrows: true }),
					...mark('p', 3, '60°', 'result'),
					...mark('q', 1, '60°', 'accent'),
					...mark('q', 2, '120°', 'result'),
					work: panel(
						470,
						170,
						300,
						['q2 + q1 = 180° (straight line)', 'q1 = p3 (alternate)', 'so q2 + p3 = 180°'],
						{ lineH: 30, size: 15 }
					)
				}
			}
		},
		{
			short: 'Only if parallel',
			chapter: 'insight',
			title: 'What if the tracks are not parallel?',
			body: [
				'Tilt the bottom track a little. Now it points in a different direction from the top one. Sliding the top crossing down no longer lands on it.',
				'So q1 becomes 45°, not 60°. <b>Corresponding and alternate angles are only equal when the lines are parallel.</b>'
			],
			callout: {
				kind: 'warn',
				text: 'Never use "Z angles are equal" until you know the lines are parallel. The reverse also works: if corresponding angles are equal, the lines must be parallel.'
			},
			changes: ['~ track 2 can tilt'],
			metrics: { top: TOP, bot: TOP },
			interact: {
				kind: 'toggle',
				key: 'tracks',
				label: 'Track 2',
				value: 'parallel',
				options: [
					{ value: 'parallel', label: 'parallel' },
					{ value: 'tilted', label: 'tilted' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const tilted = String(v.tracks) === 'tilted';
				const t = tilted ? 15 : 0;
				const sizes = quarters(t).map(([, s]) => `${Math.round(s)}°`);
				return {
					scene: {
						entities: {
							...scene({ arrows: !tilted, tilt: t }),
							...allTop(),
							...sizes.reduce<Entities>(
								(out, s, i) => ({
									...out,
									...mark('q', i + 1, s, tilted ? 'error' : 'accent', t)
								}),
								{}
							)
						}
					},
					metrics: { top: TOP, bot: sizes.join(', ') }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Parallel lines point the same way and never meet.</li><li>Corresponding angles (F) are equal: one crossing is a slid copy of the other.</li><li>Alternate angles (Z) are equal.</li><li>Co-interior angles (C) add to 180°.</li><li>These only work when the lines are parallel.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: draw one parallel line through the top of a triangle, and these facts prove that its angles always add to 180°.'
			},
			changes: ['~ arcs coloured by size', '+ F, Z, C icons'],
			metrics: { top: TOP, bot: TOP },
			scene: {
				entities: {
					...scene({ arrows: true }),
					...mark('p', 1, '60°', 'blue'),
					...mark('p', 2, '120°', 'teal'),
					...mark('p', 3, '60°', 'blue'),
					...mark('p', 4, '120°', 'teal'),
					...mark('q', 1, '60°', 'blue'),
					...mark('q', 2, '120°', 'teal'),
					...mark('q', 3, '60°', 'blue'),
					...mark('q', 4, '120°', 'teal'),
					iF: polygon([540, 182, 505, 182, 505, 215, 535, 215, 505, 215, 505, 250], {
						open: true,
						width: 5,
						tone: 'result'
					}),
					iZ: polygon([605, 182, 645, 182, 605, 250, 645, 250], {
						open: true,
						width: 5,
						tone: 'result'
					}),
					iC: polygon([750, 182, 710, 182, 710, 250, 750, 250], {
						open: true,
						width: 5,
						tone: 'result'
					}),
					iFL: text(520, 275, 'corresponding', { size: 14, bold: false }),
					iZL: text(625, 275, 'alternate', { size: 14, bold: false }),
					iCL: text(730, 275, 'co-interior', { size: 14, bold: false })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A transversal crosses two parallel lines. One co-interior angle is 70°. The other co-interior angle is…',
			choices: [{ text: '70°' }, { text: '20°' }, { text: '110°', correct: true }],
			explain: 'Co-interior (C) angles add to 180°, so the other is 180° − 70° = 110°.'
		},
		{
			kind: 'choice',
			question:
				'A line crosses two other lines. The alternate angles it makes are 72° and 75°. What can you say?',
			choices: [
				{ text: 'The two lines are not parallel', correct: true },
				{ text: 'The two lines are parallel' },
				{ text: 'Alternate angles are never equal' }
			],
			explain:
				'If the lines were parallel, the alternate angles would be equal. They differ, so the lines will meet somewhere.'
		}
	]
};

export default lesson;
