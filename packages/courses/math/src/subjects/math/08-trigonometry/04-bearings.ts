import type { Entity } from '@dfs/engine';
import { angle, compassRose, dot, panel, polygon, ray, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-trigonometry/04-bearings.md
 * Port P at (250, 360), 25 scene units per km. A bearing b (clockwise from
 * North) points along the screen angle 90° − b (counter-clockwise from East),
 * which is what `angle` and `ray` take. The ship S is 10 km on 060° from P.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const KM = 25;
const P: Pt = [250, 360];

/** The point `km` from `from` on bearing `b`. */
const along = (from: Pt, b: number, km: number): Pt => [
	from[0] + km * KM * Math.sin(rad(b)),
	from[1] - km * KM * Math.cos(rad(b))
];
/** Screen angle (counter-clockwise from East) of bearing b. */
const math = (b: number) => 90 - b;

const S = along(P, 60, 10);
const Q: Pt = [P[0], S[1]];

/** Arc from North clockwise round to bearing b, at point c. */
const bearingArc = (c: Pt, b: number, o: Parameters<typeof angle>[4] = {}) =>
	angle(c[0], c[1], math(b), 90, { r: 50, ...o });

function port(): Entities {
	return {
		cP: compassRose(P[0], P[1]),
		port: dot(P[0], P[1], { r: 6, tone: 'ink' }),
		portL: text(236, 388, 'port P', { size: 16, anchor: 'end' })
	};
}

function ship(label = true): Entities {
	const [x, y] = S;
	return {
		ship: polygon([x - 16, y - 4, x + 16, y - 4, x + 10, y + 7, x - 10, y + 7], {
			tone: 'accent',
			fill: 0.8
		}),
		...(label ? { shipL: text(x + 24, y, 'ship', { size: 16, anchor: 'start' }) } : {})
	};
}

const path = (tone: 'blue' | 'muted' = 'blue') => ({
	path: segment(P[0], P[1], S[0], S[1], { tone, width: 3, arrow: 'end' })
});
const pathL = (value = '10 km') => ({
	pathL: text(370, 318, value, { size: 18, tone: 'blue', anchor: 'start' })
});

function triangle(north: string, east: string): Entities {
	return {
		tri: polygon([...P, ...Q, ...S], { tone: 'blue', fill: 0.12, width: 0 }),
		pq: segment(P[0], P[1], Q[0], Q[1], { tone: 'teal', width: 4 }),
		qs: segment(S[0], S[1], Q[0], Q[1], { tone: 'accent', width: 4, dashed: true }),
		pqL: text(238, 300, north, { size: 18, tone: 'teal', anchor: 'end' }),
		qsL: text((Q[0] + S[0]) / 2, Q[1] - 18, east, { size: 18, tone: 'accent' }),
		rQ: angle(Q[0], Q[1], 270, 360, { r: 20, tone: 'ink' })
	};
}

const homeLine = () => ({
	cS: compassRose(S[0], S[1]),
	home: segment(S[0], S[1], P[0], P[1], { tone: 'accent', width: 3, dashed: true, arrow: 'end' })
});

// Step 8: B is 10 km on 300° from A.
const A: Pt = [520, 330];
const B = along(A, 300, 10);

const lesson: LessonInput = {
	id: 'bearings',
	title: 'Compass bearings',
	summary:
		'Give any direction as one three-figure number, and find the way home by turning it around.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['heights-and-distances', 'angle-relationships'],
	metrics: [
		{ key: 'brg', label: 'Bearing' },
		{ key: 'north', label: 'North' },
		{ key: 'east', label: 'East' }
	],
	goals: [
		{ text: 'Read and write three-figure bearings, measured clockwise from North', step: 2 },
		{ text: 'Split a journey into north and east parts with sin and cos', step: 5 },
		{ text: 'Find a back bearing, and explain why it differs by 180°', step: 7 }
	],
	steps: [
		{
			short: 'The voyage',
			chapter: 'problem',
			title: 'Where is the ship now?',
			body: [
				'A ship leaves port and sails 10 km. Its captain writes the direction as <b>060°</b>.',
				'How far north and how far east of the port is the ship now? And what direction should it sail to get home?'
			],
			changes: ['+ port', '+ compass', '+ 10 km path', '+ ship'],
			metrics: { brg: '060°', north: '?', east: '?' },
			scene: {
				entities: {
					...path(),
					...pathL(),
					...port(),
					...ship(),
					q: text(600, 80, 'north = ?   east = ?   way home = ?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'What a bearing is',
			chapter: 'explore',
			title: 'Start at North, turn clockwise',
			body: [
				'A <b>bearing</b> is an angle measured from North, turning <b>clockwise</b> (the way clock hands move).',
				'We always write three figures: East is 090°, South is 180°, West is 270°. So "60°" is written <b>060°</b>, which leaves no room for mistakes.'
			],
			callout: {
				kind: 'concept',
				text: 'Bearing: start facing North, turn clockwise, write three figures.'
			},
			changes: ['+ sweeping ray with angle', '+ 000°, 090°, 180°, 270° labels'],
			metrics: { brg: '060°', north: '?', east: '?' },
			scene: {
				entities: {
					...path('muted'),
					...port(),
					cP: compassRose(P[0], P[1], { bearings: true }),
					...ship(),
					turn: ray(P[0], P[1], math(60), 200, { tone: 'accent' }),
					arc: bearingArc(P, 60, { r: 60, tone: 'accent', label: '060°' })
				}
			}
		},
		{
			short: 'Which way?',
			chapter: 'predict',
			title: 'Where does 135° point?',
			body: ['Using the rule, which way does a bearing of 135° point?'],
			revealBody: [
				'90° gets you to East, and 45° more is halfway to South. That is <b>south-east</b>.'
			],
			changes: ['+ three candidate rays', '~ SE ray confirmed'],
			metrics: { brg: '135°', north: '?', east: '?' },
			predict: {
				question: 'A bearing of 135° points…',
				choices: [
					{ text: 'South-east', correct: true },
					{
						text: 'North-east',
						hint: 'North-east is halfway to 090°, which is 045°. Keep turning.'
					},
					{ text: 'South-west', hint: 'South-west is past 180°. You have turned too far.' }
				]
			},
			scene: { entities: whichWay(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: whichWay(true) } } : {})
		},
		{
			short: 'Not a graph angle',
			chapter: 'explore',
			title: 'A bearing is not a graph angle',
			body: [
				'On a graph, angles start at the positive x-axis (East) and turn anticlockwise. Bearings do the opposite: they start at North and turn clockwise.',
				'The same "60" gives two different directions. The ship follows the <b>blue</b> one.'
			],
			callout: {
				kind: 'warn',
				text: 'Always start from the North line and turn clockwise. Draw the North arrow first at every point you measure from.'
			},
			changes: ['+ grey graph-angle ray for comparison'],
			metrics: { brg: '060°', north: '?', east: '?' },
			scene: {
				entities: {
					...path(),
					...port(),
					...ship(),
					graph: ray(P[0], P[1], 60, 250, { tone: 'muted', dashed: true }),
					aB: bearingArc(P, 60, { r: 70, tone: 'blue' }),
					aG: angle(P[0], P[1], 0, 60, { r: 45, tone: 'muted' }),
					brgL: text(400, 322, 'bearing 060°', { size: 18, tone: 'blue', anchor: 'start' }),
					graphL: text(390, 130, 'graph angle 60° = bearing 030°', {
						size: 18,
						tone: 'muted',
						anchor: 'start'
					})
				}
			}
		},
		{
			short: 'North and east',
			chapter: 'derive',
			title: 'Split the journey with a right triangle',
			body: [
				'Draw a line from the ship straight across to the North line. This makes a right triangle with the 60° at the port.',
				'From the 60° angle, the North part is <b>adjacent</b> and the East part is <b>opposite</b>. So north = 10 × cos 60° = 5 km and east = 10 × sin 60° ≈ 8.66 km.'
			],
			callout: {
				kind: 'tip',
				text: 'For a bearing under 090°, north = distance × cos(bearing) and east = distance × sin(bearing). For other bearings, find the angle with the nearest North or South line first.'
			},
			changes: ['+ right triangle PQS', '+ panel'],
			metrics: { brg: '060°', north: '5 km', east: '8.66 km' },
			scene: {
				entities: {
					...triangle('north = 5 km', 'east ≈ 8.66 km'),
					...path(),
					...pathL(),
					...port(),
					...ship(),
					a60: angle(P[0], P[1], 30, 90, { r: 50, tone: 'given', label: '60°' }),
					calc: panel(372, 40, 408, [
						'north = adjacent = $10 \\times \\cos 60^\\circ = 5$ km',
						'east = opposite = $10 \\times \\sin 60^\\circ \\approx 8.66$ km'
					])
				}
			}
		},
		{
			short: 'Going home',
			chapter: 'explore',
			title: 'What bearing takes the ship home?',
			body: [
				'To go home, the ship measures a new bearing <b>from where it is</b>. Draw a North arrow at the ship, then turn clockwise until you face the port.',
				'You turn past East and past South, and keep going. How far round is that?'
			],
			changes: ['+ compass at the ship', '+ path home', '+ bearing ?'],
			metrics: { brg: '?', north: '5 km', east: '8.66 km' },
			scene: {
				entities: {
					...path('muted'),
					...port(),
					...ship(false),
					...homeLine(),
					aS: bearingArc(S, 240, { r: 44, tone: 'unknown', label: '?' })
				}
			}
		},
		{
			short: 'Why 180° more',
			chapter: 'prove',
			title: 'Parallel North lines give the answer',
			body: [
				'All North lines are <b>parallel</b>. The path crosses the North line at the port and the South line at the ship, making a "Z" shape, so the two marked angles are equal: 60°.',
				'Turning from North to South at the ship is 180°. Then 60° more brings you to the port. So the way home is 180° + 60° = <b>240°</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Back bearing = bearing + 180°. If that is 360° or more, subtract 180° instead.'
			},
			changes: ['~ arc at S split into 180° + 60°', '+ Z highlight', '~ bearing ? → 240°'],
			metrics: { brg: '240°', north: '5 km', east: '8.66 km' },
			scene: {
				entities: {
					z: polygon([P[0], P[1] - 105, ...P, ...S, S[0], S[1] + 105], {
						open: true,
						tone: 'accent',
						width: 8,
						alpha: 0.3
					}),
					...path('muted'),
					...port(),
					...ship(false),
					...homeLine(),
					a180: angle(S[0], S[1], 270, 90, { r: 60, tone: 'blue', label: '180°' }),
					a60S: angle(S[0], S[1], 210, 270, { r: 44, tone: 'accent', label: '60°' }),
					a60P: angle(P[0], P[1], 30, 90, { r: 50, tone: 'accent', label: '60°' }),
					calc: panel(
						470,
						30,
						310,
						[
							'North lines at P and S are parallel',
							'alternate angles: 60° = 60°',
							'bearing home = 180° + 60° = 240°'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Another one',
			chapter: 'technique',
			title: 'Back bearing of 300°',
			body: [
				'B is on a bearing of 300° from A. What is the bearing of A from B?',
				'Adding 180° gives 480°, which is more than a full turn. So subtract instead: 300° − 180° = <b>120°</b>. Check on the picture: from B, A lies 30° south of East, between 090° and 180°.'
			],
			changes: ['− voyage', '+ points A and B', '+ panel'],
			metrics: { brg: '120°', north: '–', east: '–' },
			scene: {
				entities: {
					cA: compassRose(A[0], A[1]),
					cB: compassRose(B[0], B[1]),
					ab: segment(A[0], A[1], B[0], B[1], { tone: 'blue', width: 3, arrow: 'end' }),
					pA: dot(A[0], A[1], { r: 6, tone: 'ink' }),
					pB: dot(B[0], B[1], { r: 6, tone: 'ink' }),
					lA: text(A[0] - 20, A[1] - 34, 'A', { size: 20 }),
					lB: text(B[0] - 19, B[1] + 33, 'B', { size: 20 }),
					aA: bearingArc(A, 300, { r: 28, tone: 'blue', label: '300°' }),
					aB: bearingArc(B, 120, { r: 40, tone: 'accent', label: '120°' }),
					calc: panel(40, 40, 330, ['300° + 180° = 480° (too big)', '300° − 180° = 120°'], {
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A bearing starts at North and turns clockwise. Always write three figures: 060°, not 60°.</li><li>Draw a North arrow at the point you measure from.</li><li>A right triangle splits a journey: north = d × cos θ, east = d × sin θ (θ from the North line).</li><li>Back bearing = bearing ± 180°, because North lines are parallel.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: "Next: radians, a new way to measure angles using the circle's own radius."
			},
			changes: ['− A and B', '+ voyage summary'],
			metrics: { brg: '060°', north: '5 km', east: '8.66 km' },
			scene: {
				entities: {
					...triangle('5 km', '8.66 km'),
					...path(),
					...pathL(),
					...port(),
					...ship(false),
					cS: compassRose(S[0], S[1]),
					a60: bearingArc(P, 60, { tone: 'blue', label: '060°' }),
					aS: bearingArc(S, 240, { r: 44, tone: 'accent', label: '240°' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'The bearing of B from A is 070°. What is the bearing of A from B?',
			choices: [{ text: '110°' }, { text: '290°' }, { text: '250°', correct: true }],
			explain: 'The back bearing is 180° more: 070° + 180° = 250°.'
		},
		{
			kind: 'choice',
			question: 'A bearing of 270° points…',
			choices: [{ text: 'west', correct: true }, { text: 'east' }, { text: 'south' }],
			explain: 'Start at North and turn 270° clockwise: 90° is east, 180° is south, 270° is west.'
		}
	]
};

/** Step 3: a big compass with three candidate rays; the reveal confirms 135° (south-east). */
function whichWay(revealed: boolean): Entities {
	const c: Pt = [400, 230];
	const out: Entities = {
		big: compassRose(c[0], c[1], { r: 80, bearings: true })
	};
	for (const b of [45, 135, 225])
		out[`c${b}`] = ray(c[0], c[1], math(b), 150, {
			tone: revealed && b === 135 ? 'accent' : 'muted',
			dashed: !(revealed && b === 135)
		});
	if (revealed) out.a135 = bearingArc(c, 135, { r: 50, tone: 'accent', label: '135°' });
	return out;
}

export default lesson;
