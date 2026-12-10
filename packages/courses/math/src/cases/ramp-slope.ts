import type { Entity } from '@dfs/engine';
import {
	angle,
	circle,
	counter,
	grid,
	panel,
	polygon,
	rect,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/ramp-slope.md
 * Doorway scene to scale: 60 units per metre, pavement at y 360, the library
 * at x 700–780 with its floor 0.6 m up (y 324). The ramp is a triangle from
 * its foot to the door; it keeps the id `ramp` so it stretches with the run.
 * The wheelchair user (ids wc*) rolls from the pavement to the door.
 */

type Entities = Record<string, Entity>;

const G = 360;
const M = 60;
const RISE = 0.6;
const DOOR = 700;
const FLOOR = G - RISE * M;

const deg = (r: number) => (r * 180) / Math.PI;
const fmt1 = (v: number) => String(Math.round(v * 10) / 10);

function library(stepsAlpha = 1): Entities {
	const s = 0.3 * M;
	const h = 0.15 * M;
	const x0 = DOOR - 4 * s;
	const pts = [x0, G];
	for (let i = 0; i < 4; i++)
		pts.push(x0 + i * s, G - (i + 1) * h, x0 + (i + 1) * s, G - (i + 1) * h);
	pts.push(DOOR, G);
	return {
		ground: segment(20, G, 780, G, { tone: 'muted', width: 3 }),
		wall: rect(DOOR, 120, 80, FLOOR - 120, { tone: 'accent', fill: 0.25 }),
		roof: polygon([DOOR - 10, 120, 790 - 10, 120, 740, 80], { tone: 'error', fill: 0.45 }),
		sign: text(740, 145, 'LIBRARY', { size: 14, tone: 'ink' }),
		plinth: rect(DOOR, FLOOR, 80, G - FLOOR, { tone: 'muted', fill: 0.55 }),
		door: rect(724, FLOOR - 88, 34, 88, { tone: 'blue', fill: 0.55 }),
		steps: polygon(pts, { tone: 'muted', fill: 0.5, alpha: stepsAlpha })
	};
}

function wheelchair(x: number, gy: number): Entities {
	return {
		wcWheel: circle(x, gy - 16, 16, { tone: 'ink' }),
		wcCaster: circle(x + 22, gy - 5, 5, { tone: 'ink' }),
		wcSeat: segment(x - 8, gy - 30, x + 18, gy - 30, { tone: 'ink', width: 3 }),
		wcBack: segment(x - 8, gy - 30, x - 10, gy - 58, { tone: 'ink', width: 3 }),
		wcFoot: segment(x + 18, gy - 30, x + 24, gy - 10, { tone: 'ink', width: 3 }),
		wcPerson: counter(x + 4, gy - 50, { style: 'person', r: 18, tone: 'blue' })
	};
}

const riseMark = (): Entities => ({
	riseA: segment(DOOR - 10, FLOOR, DOOR - 10, G, { tone: 'given', width: 2.5, arrow: 'both' }),
	riseL: text(DOOR - 18, FLOOR - 22, '0.6 m', { size: 18, tone: 'given', anchor: 'end' })
});

function ramp(run: number, tone: 'result' | 'error' | 'unknown', dashed = false): Entities {
	const foot = DOOR - run * M;
	return {
		ramp: polygon([foot, G, DOOR, G, DOOR, FLOOR], {
			tone,
			fill: dashed ? 0 : 0.55,
			dashed
		})
	};
}

function runMark(run: number, label: string, tone: 'result' | 'error' | 'unknown'): Entities {
	const foot = DOOR - run * M;
	return {
		runA: segment(foot, G + 22, DOOR, G + 22, { tone, width: 2.5, arrow: 'both' }),
		runL: text((foot + DOOR) / 2, G + 46, label, { size: 18, tone })
	};
}

function doorway(
	run: number,
	label: string,
	tone: 'result' | 'unknown',
	dashed: boolean
): Entities {
	return {
		...library(dashed ? 1 : 0.35),
		...ramp(run, tone, dashed),
		...riseMark(),
		...runMark(run, label, tone),
		...wheelchair(dashed ? 70 : DOOR - run * M - 50, G)
	};
}

/** Step 5: any run. */
function tryRamp(run: number): Entities {
	const ok = run / RISE >= 12 - 1e-9;
	const tone = ok ? 'result' : 'error';
	const foot = DOOR - run * M;
	const a = deg(Math.atan(RISE / run));
	return {
		...library(0.35),
		...ramp(run, tone),
		...riseMark(),
		...runMark(run, `${fmt1(run)} m`, tone),
		...wheelchair(Math.max(40, foot - 50), G),
		ang: angle(foot, G, 0, a, { r: 90, tone: 'given' }),
		angL:
			run * M > 200
				? text(foot + 96, G - 30, `${fmt1(a)}°`, { size: 18, tone: 'given', anchor: 'start' })
				: text(foot, 255, `${fmt1(a)}°`, { size: 18, tone: 'given' }),
		verdict: text(300, 200, ok ? 'OK: 1 : 12 or gentler' : 'too steep', { size: 26, tone })
	};
}

/** Steps 2 and 6: the 1 : 12 triangle on a grid of 50-unit squares. */
function bigTriangle(labels: { run: string; rise: string }, withAngle: boolean): Entities {
	return {
		cells: grid(80, 310, 1, 12, { cell: 50 }),
		tri: polygon([80, 360, 680, 360, 680, 310], { tone: 'result', fill: 0.45 }),
		runL: text(380, 395, labels.run, { size: 20, tone: 'ink' }),
		riseL: text(680, 285, labels.rise, { size: 20, tone: 'ink', anchor: 'end' }),
		...(withAngle
			? { ang: angle(80, 360, 0, deg(Math.atan(1 / 12)), { r: 72, tone: 'given', label: 'θ' }) }
			: {})
	};
}

const TAN = [
	'$\\tan \\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}} = \\dfrac{1}{12}$',
	'$\\tan \\theta \\approx 0.083$',
	'$\\theta = \\tan^{-1}(0.083) \\approx 4.8^\\circ$'
];

const RATIO = ['rise : run = 1 : 12', 'run = 12 × rise', '$= 12 \\times 0.6$ m', '$= 7.2$ m'];

const study: CaseStudyInput = {
	category: 'world',
	uses: ['slope', 'ratios', 'trig-ratios'],
	lesson: {
		id: 'ramp-slope',
		title: 'How steep can a wheelchair ramp be?',
		summary:
			'A ramp rule of "1 in 12" turns four small steps into a 7.2 m ramp. Slope, ratio and tangent explain why.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		metrics: [
			{ key: 'rise', label: 'Rise' },
			{ key: 'run', label: 'Run' },
			{ key: 'slope', label: 'Slope' },
			{ key: 'angle', label: 'Angle' }
		],
		steps: [
			{
				short: 'Four steps',
				chapter: 'problem',
				title: 'A ramp for the front door',
				body: [
					"A library's front door is up 4 steps, <b>0.6 m</b> above the pavement. Someone in a wheelchair cannot use steps, so the library will build a ramp.",
					'Too steep, and the ramp is hard to push up and dangerous to roll down. How long must the ramp be?'
				],
				changes: ['+ library and steps', '+ wheelchair user', '+ 0.6 m rise', '+ ramp ?'],
				metrics: { rise: '0.6 m', run: '?', slope: '?', angle: '?' },
				scene: { entities: doorway(4, 'run = ?', 'unknown', true) }
			},
			{
				short: 'Rise and run',
				chapter: 'insight',
				title: 'What "1 : 12" means',
				body: [
					'The <b>slope</b> of a ramp compares how far it goes up (the <b>rise</b>) with how far it goes along the ground (the <b>run</b>). Slope = rise ÷ run.',
					'Building guidelines in many countries, India among them, say a wheelchair ramp may be no steeper than <b>1 : 12</b>: up 1 for every 12 along. As a fraction, that is a slope of $\\frac{1}{12}$.'
				],
				callout: {
					kind: 'concept',
					text: 'A ratio like 1 : 12 works in any unit: 1 cm up for 12 cm along, or 1 m up for 12 m along.'
				},
				changes: ['− doorway', '+ 1 : 12 ramp on a grid'],
				metrics: { rise: '1', run: '12', slope: '1 : 12', angle: '?' },
				scene: {
					entities: {
						...bigTriangle({ run: 'run = 12', rise: 'rise = 1' }, false),
						big: text(380, 150, '1 : 12', { size: 48, tone: 'result' })
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How long is the ramp?',
				body: ['The door is 0.6 m up. The ramp must be no steeper than 1 : 12.'],
				revealBody: [
					'<b>7.2 m</b>: 12 times the rise. Much longer than most people expect for 4 steps.'
				],
				changes: ['~ ramp ? → 7.2 m'],
				metrics: { rise: '0.6 m', run: '?', slope: '1 : 12', angle: '?' },
				predict: {
					question: 'How far along the ground must the ramp run?',
					choices: [
						{
							text: '1.2 m',
							hint: 'That is 0.6 × 2, a slope of 1 : 2. You need 12 along for every 1 up.'
						},
						{
							text: 'About 5 m',
							hint: 'Check it: 0.6 ÷ 5 = 0.12, steeper than 1 ÷ 12 ≈ 0.083.'
						},
						{ text: '7.2 m', correct: true },
						{ text: '12 m', hint: 'That fits a 1 m rise. This rise is only 0.6 m.' }
					]
				},
				scene: { entities: doorway(4, 'run = ?', 'unknown', true) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: doorway(7.2, 'run = 7.2 m', 'result', false) },
								metrics: { rise: '0.6 m', run: '7.2 m', slope: '1 : 12', angle: '?' }
							}
						: {}
			},
			{
				short: 'Use the ratio',
				chapter: 'derive',
				title: '12 times the rise',
				body: [
					'Equal ratios: rise : run = 1 : 12, so the run is 12 times the rise. $12 \\times 0.6 = 7.2$ m.',
					'The sloping surface itself is a little longer than the run, about 7.22 m. Long ramps also need flat landings to rest on, so real ramps often turn back and forth.'
				],
				changes: ['+ panel', '~ ramp solid'],
				metrics: { rise: '0.6 m', run: '7.2 m', slope: '1 : 12', angle: '?' },
				scene: {
					entities: {
						...doorway(7.2, 'run = 7.2 m', 'result', false),
						calc: panel(40, 40, 300, RATIO, { highlight: 3 })
					}
				}
			},
			{
				short: 'Try other ramps',
				chapter: 'explore',
				title: 'Shorter means steeper',
				body: [
					'Drag the slider to change the run. A shorter ramp saves space but gets steeper. Anything steeper than 1 : 12 turns red.',
					'Watch the angle too. Even the 1 : 12 ramp tilts less than 5°.'
				],
				changes: ['~ ramp follows the slider', '+ angle', '+ verdict'],
				metrics: { rise: '0.6 m', run: '7.2 m', slope: '1 : 12', angle: '4.8°' },
				interact: {
					kind: 'slider',
					controls: [{ key: 'run', label: 'Run (m)', min: 1.2, max: 10, step: 0.1, value: 7.2 }]
				},
				scene: { entities: tryRamp(7.2) },
				live: (vars) => {
					const run = Math.round(Number(vars.run) * 10) / 10;
					return {
						scene: { entities: tryRamp(run) },
						metrics: {
							rise: '0.6 m',
							run: `${fmt1(run)} m`,
							slope: `1 : ${fmt1(run / RISE)}`,
							angle: `${fmt1(deg(Math.atan(RISE / run)))}°`
						}
					};
				}
			},
			{
				short: 'The angle',
				chapter: 'derive',
				title: 'How steep is 1 : 12 in degrees?',
				body: [
					'In the right triangle, the rise is <b>opposite</b> the angle θ at the foot of the ramp, and the run is <b>adjacent</b> to it. So $\\tan \\theta = \\frac{1}{12} \\approx 0.083$.',
					'Ask a calculator which angle has this tangent (the $\\tan^{-1}$ key): <b>about 4.8°</b>. It looks gentle, but it is a long push for tired arms.'
				],
				callout: {
					kind: 'warn',
					text: '1 : 12 is not 12°, and not 12%. It is about 4.8°, or a rise of about 8.3 m for every 100 m along (8.3%).'
				},
				changes: ['− doorway', '+ triangle with angle θ', '+ panel'],
				metrics: { rise: '1', run: '12', slope: '1 : 12', angle: '4.8°' },
				scene: {
					entities: {
						...bigTriangle({ run: 'adjacent = 12', rise: 'opposite = 1' }, true),
						calc: panel(100, 60, 380, TAN, { highlight: 2, lineH: 52 })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Slope = rise ÷ run. A ramp rule of 1 : 12 means 1 up for every 12 along.</li><li>A 0.6 m rise needs a run of $12 \\times 0.6 = 7.2$ m.</li><li>$\\tan \\theta = 1 \\div 12$, so θ ≈ 4.8°.</li><li>1 : 12 is about 8.3%, not 12° or 12%.</li><li>Maths used: slope; ratios; trig ratios.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The same ratio thinking works for roads, roofs and railway lines: a sign saying "8%" on a hill means 8 m up for every 100 m along.'
				},
				changes: ['~ wheelchair user at the door', '+ labels'],
				metrics: { rise: '0.6 m', run: '7.2 m', slope: '1 : 12', angle: '4.8°' },
				scene: {
					entities: {
						...library(0.35),
						...ramp(7.2, 'result'),
						...riseMark(),
						...runMark(7.2, '7.2 m', 'result'),
						...wheelchair(735, FLOOR),
						ang: angle(DOOR - 7.2 * M, G, 0, deg(Math.atan(1 / 12)), { r: 90, tone: 'given' }),
						angL: text(DOOR - 7.2 * M + 96, G - 30, '4.8°', {
							size: 18,
							tone: 'given',
							anchor: 'start'
						})
					}
				}
			}
		]
	}
};

export default study;
