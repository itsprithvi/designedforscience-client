import type { Entity } from '@dfs/engine';
import { angle, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-trigonometry/03-heights-and-distances.md
 * Tree scene: ground at y 390, 9 scene units per metre, you stand at x 120
 * (eyes 1.5 m up) and the tree is 30 m away at x 390. Its top is 30 × tan 40°
 * above your eyes. Lighthouse scene: sea at y 400, 4 units per metre, the
 * 50 m lighthouse at x 120 and the boat 50 ÷ tan 20° ≈ 137.4 m away.
 * Your figure keeps the ids head/body so it walks between steps 2, 3 and 4.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

// Tree scene
const G = 390;
const M = 9;
const EYE = G - 1.5 * M;
const TREE_X = 120 + 30 * M;
const TOP = EYE - 30 * Math.tan(rad(40)) * M;

// Lighthouse scene
const SEA = 400;
const LM = 4;
const LX = 120;
const LTOP = SEA - 50 * LM;
const BOAT = LX + (50 / Math.tan(rad(20))) * LM;

function you(x: number): Entities {
	return {
		body: segment(x, G, x, EYE + 5, { tone: 'ink', width: 3 }),
		head: circle(x, EYE, 4, { tone: 'ink', filled: true }),
		youL: text(x - 12, EYE - 6, 'you', { size: 14, tone: 'muted', anchor: 'end', bold: false })
	};
}

function treeScene(x: number, metres: number): Entities {
	return {
		ground: segment(40, G, 760, G, { tone: 'muted', width: 2 }),
		trunk: rect(TREE_X - 6, G - 60, 12, 60, { tone: 'accent', fill: 0.6 }),
		crown: polygon([TREE_X - 40, G - 55, TREE_X + 40, G - 55, TREE_X, TOP], {
			tone: 'result',
			fill: 0.45
		}),
		...you(x),
		dist: segment(x, G + 15, TREE_X, G + 15, { tone: 'muted', width: 2, arrow: 'both' }),
		distL: text((x + TREE_X) / 2, G + 31, `${metres} m`, { size: 16, tone: 'given' })
	};
}

/** Horizontal at eye level, line of sight to the treetop, and the angle of elevation. */
function sight(x: number, label: string): Entities {
	const a = deg(Math.atan2(EYE - TOP, TREE_X - x));
	return {
		eyeLine: segment(x, EYE, TREE_X, EYE, { tone: 'muted', width: 2, dashed: true }),
		sight: segment(x, EYE, TREE_X, TOP, { tone: 'blue', width: 3 }),
		elev: angle(x, EYE, 0, a, { r: x === 120 ? 60 : 40, tone: 'given', label })
	};
}

/** The right triangle eye – trunk at eye level – treetop, with coloured sides. */
function treeTriangle(): Entities {
	return {
		tri: polygon([120, EYE, TREE_X, EYE, TREE_X, TOP], { tone: 'blue', fill: 0.15, width: 0 }),
		adj: segment(120, EYE, TREE_X, EYE, { tone: 'teal', width: 4 }),
		opp: segment(TREE_X, EYE, TREE_X, TOP, { tone: 'accent', width: 4 }),
		sight: segment(120, EYE, TREE_X, TOP, { tone: 'blue', width: 4 }),
		adjL: text(255, EYE - 16, '30 m', { size: 16, tone: 'teal' }),
		oppL: text(TREE_X + 52, (EYE + TOP) / 2, 'h', { size: 22, tone: 'accent', anchor: 'start' }),
		rK: angle(TREE_X, EYE, 90, 180, { r: 20, tone: 'ink' }),
		elev: angle(120, EYE, 0, 40, { r: 60, tone: 'given', label: '40°' })
	};
}

const HOW_TAN = [
	'know: adjacent = 30',
	'want: opposite = h',
	'opposite and adjacent → tan',
	'$\\tan 40^\\circ = h \\div 30$',
	'$h = 30 \\times \\tan 40^\\circ$'
];

function lighthouse(): Entities {
	return {
		sea: rect(40, SEA, 720, 24, { tone: 'blue', fill: 0.22, width: 0 }),
		house: polygon([LX - 20, SEA, LX + 20, SEA, LX + 12, LTOP, LX - 12, LTOP], {
			tone: 'muted',
			fill: 0.35
		}),
		lamp: rect(LX - 10, LTOP - 18, 20, 18, { tone: 'given', fill: 0.8 }),
		me: circle(LX, LTOP, 5, { tone: 'ink', filled: true }),
		hull: polygon(
			[BOAT - 26, SEA - 8, BOAT + 26, SEA - 8, BOAT + 16, SEA + 4, BOAT - 16, SEA + 4],
			{
				tone: 'accent',
				fill: 0.7
			}
		),
		mast: segment(BOAT, SEA - 8, BOAT, SEA - 38, { tone: 'ink', width: 2 }),
		sail: polygon([BOAT + 2, SEA - 36, BOAT + 2, SEA - 12, BOAT + 20, SEA - 12], {
			tone: 'given',
			fill: 0.7
		}),
		topLine: segment(LX, LTOP, 740, LTOP, { tone: 'muted', width: 2, dashed: true }),
		sight: segment(LX, LTOP, BOAT, SEA, { tone: 'blue', width: 3 }),
		dep: angle(LX, LTOP, -20, 0, { r: 90, tone: 'given', label: '20°' })
	};
}

const seaLine = () => ({
	seaLine: segment(LX, SEA, 740, SEA, { tone: 'muted', width: 2, dashed: true })
});
const elevB = () => ({
	elevB: angle(BOAT, SEA, 160, 180, { r: 50, tone: 'given', label: '20°' })
});

/** Step 9: both scenes, small, side by side. */
function recapScene(): Entities {
	// Tree: ground y 380, 6 units per metre, you at x 50.
	const g = 380;
	const s = 6;
	const eye = g - 1.5 * s;
	const tx = 50 + 30 * s;
	const top = eye - 30 * Math.tan(rad(40)) * s;
	// Lighthouse: sea y 380, 2.2 units per metre, at x 430.
	const ls = 2.2;
	const lx = 430;
	const ltop = g - 50 * ls;
	const boat = lx + (50 / Math.tan(rad(20))) * ls;
	return {
		ground: segment(30, g, 330, g, { tone: 'muted', width: 2 }),
		trunk: rect(tx - 4, g - 40, 8, 40, { tone: 'accent', fill: 0.6 }),
		crown: polygon([tx - 26, g - 37, tx + 26, g - 37, tx, top], { tone: 'result', fill: 0.45 }),
		head: circle(50, eye, 3, { tone: 'ink', filled: true }),
		tri: polygon([50, eye, tx, eye, tx, top], { tone: 'blue', fill: 0.2 }),
		elev: angle(50, eye, 0, 40, { r: 40, tone: 'given', label: '40°' }),
		treeD: text(140, g + 18, '30 m', { size: 16, tone: 'given' }),
		treeH: text(tx + 32, (eye + top) / 2, '26.7 m', { size: 16, tone: 'result', anchor: 'start' }),
		sea: rect(400, g, 370, 20, { tone: 'blue', fill: 0.22, width: 0 }),
		house: polygon([lx - 12, g, lx + 12, g, lx + 7, ltop, lx - 7, ltop], {
			tone: 'muted',
			fill: 0.35
		}),
		hull: polygon([boat - 14, g - 6, boat + 14, g - 6, boat + 8, g + 3, boat - 8, g + 3], {
			tone: 'accent',
			fill: 0.7
		}),
		topLine: segment(lx, ltop, 770, ltop, { tone: 'muted', width: 2, dashed: true }),
		tri2: polygon([lx, ltop, lx, g, boat, g], { tone: 'blue', fill: 0.2 }),
		dep: angle(lx, ltop, -20, 0, { r: 60, tone: 'given', label: '20°' }),
		houseH: text(lx - 18, (g + ltop) / 2, '50 m', { size: 16, tone: 'accent', anchor: 'end' }),
		boatD: text((lx + boat) / 2, g - 14, '137 m', { size: 16, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'heights-and-distances',
	title: 'Angles of elevation and depression',
	summary:
		'Measure a tree you cannot climb and a boat you cannot reach, with one angle and one distance.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['trig-ratios'],
	metrics: [
		{ key: 'dist', label: 'Distance' },
		{ key: 'angle', label: 'Angle' },
		{ key: 'result', label: 'Answer' }
	],
	goals: [
		{ text: 'Say what an angle of elevation and an angle of depression are', step: 6 },
		{ text: 'Find a height from a distance and an angle of elevation', step: 5 },
		{ text: 'Use the equal elevation and depression angles to find a distance', step: 8 }
	],
	steps: [
		{
			short: 'The tree',
			chapter: 'problem',
			title: 'How tall is the tree?',
			body: [
				'You stand 30 m from the base of a tall tree. You cannot climb it, and you have no tape long enough.',
				"You do have a tool to measure angles. How can one angle tell you the tree's height?"
			],
			changes: ['+ ground', '+ you', '+ tree', '+ 30 m distance'],
			metrics: { dist: '30 m', angle: '?', result: '?' },
			scene: {
				entities: {
					...treeScene(120, 30),
					q: text(TREE_X, 120, 'height = ?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Look up',
			chapter: 'explore',
			title: 'The angle of elevation',
			body: [
				'Hold your eyes level and look straight ahead: that is the <b>horizontal</b>. Now tilt up to look at the top of the tree. The line from your eye to the top is your <b>line of sight</b>.',
				'The angle you tilt up through, from the horizontal to the line of sight, is the <b>angle of elevation</b>. Here it is 40°.'
			],
			callout: {
				kind: 'concept',
				text: '"Elevation" means "raising up". The angle is always measured from the horizontal.'
			},
			changes: ['+ horizontal at eye level', '+ line of sight', '+ 40° angle'],
			metrics: { dist: '30 m', angle: '40°', result: '?' },
			scene: {
				entities: {
					...treeScene(120, 30),
					...sight(120, '40°'),
					q: text(TREE_X, 120, 'height = ?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Walk closer',
			chapter: 'predict',
			title: 'What if you walk closer?',
			body: ['You walk from 30 m away to 15 m away, and look at the same treetop.'],
			revealBody: [
				'You have to tilt your head <b>further up</b>. The angle of elevation grows from 40° to about 59°. Closer means steeper.'
			],
			changes: ['~ distance 30 m → 15 m', '~ angle 40° → 59°'],
			metrics: { dist: '15 m', angle: '?', result: '?' },
			predict: {
				question: 'Walking closer, the angle of elevation…',
				choices: [
					{ text: 'gets bigger', correct: true },
					{
						text: 'gets smaller',
						hint: 'Imagine standing right next to the trunk. Where do you look?'
					},
					{
						text: 'stays 40°',
						hint: 'The tree did not move, but your line of sight did. Watch its slope.'
					}
				]
			},
			scene: {
				entities: {
					...treeScene(255, 15),
					...sight(255, '?'),
					q: text(TREE_X, 120, 'height = ?', { size: 22, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...treeScene(255, 15),
									...sight(255, '59°'),
									q: text(TREE_X, 120, 'height = ?', { size: 22, tone: 'unknown' })
								}
							},
							metrics: { dist: '15 m', angle: '59°', result: '?' }
						}
					: {}
		},
		{
			short: 'Spot the triangle',
			chapter: 'derive',
			title: 'A right triangle is hiding here',
			body: [
				'The horizontal, the trunk and the line of sight make a right triangle. From the 40° angle, the ground distance is <b>adjacent</b> and the height above your eyes is <b>opposite</b>.',
				'The ratio that links opposite and adjacent is tangent. So $\\tan 40^\\circ = \\dfrac{h}{30}$, and multiplying both sides by 30 gives $h = 30 \\times \\tan 40^\\circ$.'
			],
			callout: {
				kind: 'insight',
				text: 'This works for any object: height above eye = distance × tan(angle of elevation).'
			},
			changes: ['~ person back to 30 m', '+ highlighted right triangle', '+ panel'],
			metrics: { dist: '30 m', angle: '40°', result: '?' },
			scene: {
				entities: {
					...treeScene(120, 30),
					...treeTriangle(),
					q: text(TREE_X, 120, 'height = ?', { size: 22, tone: 'unknown' }),
					calc: panel(470, 40, 300, HOW_TAN)
				}
			}
		},
		{
			short: 'Add your eyes',
			chapter: 'technique',
			title: 'Add the eye height',
			body: [
				'$h = 30 \\times \\tan 40^\\circ \\approx 30 \\times 0.839 \\approx 25.2$ m. But that is the height <b>above your eyes</b>, because the triangle starts at eye level.',
				'Your eyes are 1.5 m above the ground. So the tree is about 25.2 + 1.5 = <b>26.7 m</b> tall.'
			],
			callout: {
				kind: 'tip',
				text: 'Many textbook questions say "ignore the height of the observer". Then the triangle starts at the ground and you add nothing.'
			},
			changes: ['+ eye-height segment 1.5 m', '~ height ? → 26.7 m'],
			metrics: { dist: '30 m', angle: '40°', result: '26.7 m' },
			scene: {
				entities: {
					...treeScene(120, 30),
					...treeTriangle(),
					eyeH: segment(TREE_X, G, TREE_X, EYE, { tone: 'error', width: 5 }),
					eyeHL: text(TREE_X + 12, G - 7, '1.5 m', {
						size: 14,
						tone: 'error',
						anchor: 'start'
					}),
					q: text(TREE_X, 120, 'height = 26.7 m', { size: 22, tone: 'result' }),
					calc: panel(
						470,
						30,
						300,
						[
							...HOW_TAN,
							'$\\tan 40^\\circ \\approx 0.839$',
							'$h \\approx 30 \\times 0.839 \\approx 25.2$ m',
							'tree = 25.2 + 1.5 = 26.7 m'
						],
						{ highlight: 7 }
					)
				}
			}
		},
		{
			short: 'Look down',
			chapter: 'explore',
			title: 'The angle of depression',
			body: [
				'Now you stand at the top of a 50 m lighthouse and look <b>down</b> at a boat. Start with your eyes level, then tilt down to the boat.',
				'The angle you tilt down through, from the horizontal to the line of sight, is the <b>angle of depression</b>. Here it is 20°.'
			],
			callout: {
				kind: 'warn',
				text: 'Measure the angle of depression from the horizontal, never from the wall of the lighthouse. The angle against the wall here would be 70°, a different angle.'
			},
			changes: [
				'− tree scene',
				'+ lighthouse, sea and boat',
				'+ horizontal and 20° angle of depression'
			],
			metrics: { dist: '?', angle: '20°', result: '?' },
			scene: {
				entities: {
					...lighthouse(),
					wrong: angle(LX, LTOP, 270, 340, {
						r: 50,
						tone: 'error',
						label: '70° ✗',
						alpha: 0.55
					})
				}
			}
		},
		{
			short: 'Same angle',
			chapter: 'prove',
			title: 'Why the boat sees the same angle',
			body: [
				'The horizontal at the top and the sea level are <b>parallel</b>. The line of sight crosses both of them.',
				'Angles inside a "Z" shape across parallel lines are equal (alternate angles). So the angle of elevation from the boat up to the top is also <b>20°</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Angle of depression from A to B = angle of elevation from B to A.'
			},
			changes: ['+ horizontal through the boat', '+ 20° at the boat', '+ Z highlight'],
			metrics: { dist: '?', angle: '20°', result: '?' },
			scene: {
				entities: {
					...lighthouse(),
					...seaLine(),
					...elevB(),
					z: polygon([LX + 250, LTOP, LX, LTOP, BOAT, SEA, BOAT - 250, SEA], {
						open: true,
						tone: 'accent',
						width: 7,
						alpha: 0.4
					})
				}
			}
		},
		{
			short: 'How far?',
			chapter: 'technique',
			title: 'Find the distance',
			body: [
				"From the boat's 20° angle, the lighthouse is opposite (50 m) and the sea distance d is adjacent. Tangent links them: $\\tan 20^\\circ = \\dfrac{50}{d}$.",
				'Multiply both sides by d, then divide by tan 20°: $d = \\dfrac{50}{\\tan 20^\\circ} \\approx \\dfrac{50}{0.364} \\approx$ <b>137 m</b>.'
			],
			changes: ['+ highlighted triangle', '~ distance ? → 137 m'],
			metrics: { dist: '137 m', angle: '20°', result: '137 m' },
			scene: {
				entities: {
					...lighthouse(),
					...seaLine(),
					...elevB(),
					tri: polygon([BOAT, SEA, LX, SEA, LX, LTOP], { tone: 'blue', fill: 0.15, width: 0 }),
					opp: segment(LX, SEA, LX, LTOP, { tone: 'accent', width: 4 }),
					adj: segment(LX, SEA, BOAT, SEA, { tone: 'teal', width: 4 }),
					oppL: text(LX - 28, 300, '50 m', { size: 18, tone: 'accent', anchor: 'end' }),
					adjL: text((LX + BOAT) / 2, SEA - 16, 'd ≈ 137 m', { size: 18, tone: 'result' }),
					rB: angle(LX, SEA, 0, 90, { r: 20, tone: 'ink' }),
					calc: panel(440, 30, 320, [
						'$\\tan 20^\\circ = 50 \\div d$',
						'$d \\times \\tan 20^\\circ = 50$',
						'$d = 50 \\div \\tan 20^\\circ$',
						'$d \\approx 50 \\div 0.364 \\approx 137$ m'
					])
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Angle of elevation: from the horizontal, up to the line of sight.</li><li>Angle of depression: from the horizontal, down to the line of sight. Never from the vertical.</li><li>Depression from the top = elevation from the bottom (alternate angles).</li><li>Find the right triangle, label sides from your angle, pick the ratio that links known and unknown.</li><li>If the triangle starts at eye level, add the eye height.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: compass bearings, a way to give directions with angles.'
			},
			changes: ['+ both scenes side by side'],
			metrics: { dist: '137 m', angle: '20°', result: '137 m' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'You stand 30 m from the foot of a tower on level ground. The angle of elevation of the top is 45°. How tall is the tower? (Ignore your eye height.)',
			answer: 30,
			unit: 'm',
			explain: 'tan 45° = height ÷ 30 and tan 45° = 1, so the height is 30 m.'
		},
		{
			kind: 'choice',
			question:
				'From the top of a cliff, the angle of depression of a boat is 25°. From the boat, the angle of elevation of the cliff top is…',
			choices: [{ text: '65°' }, { text: '25°', correct: true }, { text: '155°' }],
			explain:
				'Both are measured from horizontal lines, which are parallel, so they are alternate angles and equal. 65° would be measured from the vertical.'
		}
	]
};

export default lesson;
