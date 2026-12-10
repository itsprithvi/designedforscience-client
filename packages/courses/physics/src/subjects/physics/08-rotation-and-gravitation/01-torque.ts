import type { Entity, Tone } from '@dfs/engine';
import {
	angle,
	arc,
	circle,
	counter,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/01-torque.md
 * No physics kit yet: the nut, spanner, pipe and door are math-2d polygons,
 * circles and counters; forces are arrowed segments in scene units.
 * Scale: 900 scene units per metre out from the nut at (630, 150); force
 * arrows 0.45 units per newton. Persistent ids: nut, ring, handle, pipe,
 * push (the main force arrow), pushL, dimA/dimL (dimension line).
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const NEEDED = 50; // N·m to turn the nut
const ROHAN = 200; // N, the most Rohan can push
const PIPE_D = 0.3; // m, where he pushes on the pipe
const rad = (d: number) => (d * Math.PI) / 180;
const torque = (F: number, r: number, deg = 90) => F * r * Math.sin(rad(deg));
const m2 = (d: number) => `${d.toFixed(2)} m`;
const newtons = (F: number) => `${Math.round(F)} N`;
const nm1 = (t: number) => `${t.toFixed(1)} N·m`;

// ---- Layout ----
const NX = 630;
const NY = 150;
const PX = 900; // scene units per metre
const FS = 0.45; // scene units per newton
const xAt = (d: number) => NX - PX * d;
const PIPE_TOP = 142;
const PIPE_BOTTOM = 158;

function hexagon(cx: number, cy: number, r: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i < 6; i++) {
		const a = rad(30 + i * 60);
		pts.push(cx + r * Math.cos(a), cy + r * Math.sin(a));
	}
	return pts;
}

/** Nut, ring and handle; the pipe on the handle or lying on the floor. */
function spanner(pipe: 'on' | 'floor' | 'none'): Entities {
	const out: Entities = {
		handle: rect(xAt(0.22), NY - 6, xAt(0) - 34 - xAt(0.22), 12, { tone: 'blue', fill: 0.6 }),
		ring: circle(NX, NY, 34, { tone: 'blue' }),
		nut: polygon(hexagon(NX, NY, 20), { tone: 'muted', fill: 0.6 }),
		nutL: text(NX, 210, 'nut (pivot)', { size: 15, tone: 'muted' })
	};
	if (pipe === 'on')
		out.pipe = rect(xAt(0.5), PIPE_TOP, xAt(0.15) - xAt(0.5), PIPE_BOTTOM - PIPE_TOP, {
			tone: 'muted',
			fill: 0.45
		});
	if (pipe === 'floor') {
		out.pipe = rect(xAt(0.5), 400, xAt(0.15) - xAt(0.5), PIPE_BOTTOM - PIPE_TOP, {
			tone: 'muted',
			fill: 0.45
		});
		out.pipeL = text((xAt(0.5) + xAt(0.15)) / 2, 380, 'a metal pipe', { size: 15, tone: 'muted' });
	}
	return out;
}

/** A straight-down push of F newtons, d metres from the nut. */
function downPush(id: string, d: number, F: number, tone: Tone = 'accent', side: 1 | -1 = 1) {
	const x = xAt(d);
	const len = F * FS;
	return {
		[id]: segment(x, PIPE_BOTTOM, x, PIPE_BOTTOM + len, { width: 3.5, arrow: 'end', tone }),
		[`${id}L`]: text(x + side * 10, PIPE_BOTTOM + len / 2 + 4, newtons(F), {
			size: 16,
			tone,
			anchor: side === 1 ? 'start' : 'end'
		})
	} as Entities;
}

/** Dimension line above the spanner from the push to the nut. */
const dim = (d: number, label = m2(d)): Entities => ({
	dimA: segment(xAt(d), 100, NX, 100, { width: 2, arrow: 'both', tone: 'muted' }),
	dimL: text((xAt(d) + NX) / 2, 80, label, { size: 17 })
});

const status = (s: string, tone: Tone): Entities => ({
	stat: text(NX, 245, s, { size: 20, tone })
});

// ---- Steps 1–2 ----
const question = (): Entities => ({
	q1: text(330, 330, 'How can Rohan turn it', { size: 22 }),
	q2: text(330, 365, 'without pushing harder?', { size: 22 })
});

function guess(revealed: boolean): Entities {
	if (!revealed)
		return {
			...spanner('floor'),
			...downPush('push', 0.2, ROHAN),
			...dim(0.2),
			...status('stuck', 'error')
		};
	return {
		...spanner('on'),
		...downPush('push', PIPE_D, ROHAN),
		...dim(PIPE_D),
		turn: arc(NX, NY, 50, -60, 60, { arrow: true, tone: 'result' }),
		...status('it turns!', 'result')
	};
}

// ---- Step 3: force needed at any distance ----
function farther(d: number) {
	const F = NEEDED / d;
	const ok = F <= ROHAN + 1e-9;
	const limitY = PIPE_BOTTOM + ROHAN * FS;
	return {
		scene: {
			entities: {
				...spanner('on'),
				limit: segment(170, limitY, 600, limitY, { width: 2, dashed: true, tone: 'error' }),
				limitL: text(175, limitY + 16, 'Rohan’s limit (200 N)', {
					size: 15,
					tone: 'error',
					anchor: 'start'
				}),
				...downPush('push', d, F, ok ? 'accent' : 'error'),
				...dim(d),
				work: panel(
					180,
					320,
					440,
					[
						`Distance from the nut: ${m2(d)}`,
						`Force needed: ${newtons(F)}`,
						ok ? 'Rohan can do it ✓' : 'Too hard for Rohan ✗'
					],
					{ lineH: 28, size: 17, highlight: 1 }
				)
			}
		},
		metrics: { force: newtons(F), dist: m2(d), angle: '90°', torque: '?' }
	};
}

// ---- Steps 5–6: a tilted push at 0.30 m ----
const PUSH_X = xAt(PIPE_D); // 360
const PUSH_LEN = ROHAN * FS; // 90

function tiltedArrow(deg: number): Entities {
	const a = rad(deg);
	const lx = Math.max(deg / 2, 12); // beyond the arrow tip, clear of the pipe
	return {
		push: segment(PUSH_X, NY, PUSH_X + PUSH_LEN * Math.cos(a), NY + PUSH_LEN * Math.sin(a), {
			width: 3.5,
			arrow: 'end',
			tone: 'accent'
		}),
		pushL: text(PUSH_X - 12, NY + 40, '200 N', { size: 16, tone: 'accent', anchor: 'end' }),
		ang: angle(PUSH_X, NY, -deg, 0, { r: 40, tone: 'result' }),
		angL: text(PUSH_X + 120 * Math.cos(rad(lx)), NY + 120 * Math.sin(rad(lx)) + 6, `${deg}°`, {
			size: 16,
			tone: 'result'
		})
	};
}

function tilted(deg: number) {
	const t = torque(ROHAN, PIPE_D, deg);
	const ok = t >= NEEDED;
	return {
		scene: {
			entities: {
				...spanner('on'),
				...tiltedArrow(deg),
				...dim(PIPE_D),
				work: panel(
					180,
					300,
					440,
					[
						`Angle to the spanner: ${deg}°`,
						`Turning effect: ${nm1(t)}`,
						ok ? 'It turns ✓' : 'Stuck ✗'
					],
					{ lineH: 32, size: 17, highlight: 1 }
				)
			}
		},
		metrics: { force: newtons(ROHAN), dist: m2(PIPE_D), angle: `${deg}°`, torque: nm1(t) }
	};
}

/** Step 6: the line of action and the perpendicular distance at 30°. */
function perpendicular(): Entities {
	const deg = 30;
	const u = [Math.cos(rad(deg)), Math.sin(rad(deg))] as const;
	const t = (NX - PUSH_X) * u[0] + 0 * u[1]; // projection of pivot onto the line
	const fx = PUSH_X + t * u[0];
	const fy = NY + t * u[1];
	const dPerp = PIPE_D * Math.sin(rad(deg)); // 0.15 m
	const parts = spanner('on');
	delete parts.nutL; // the perpendicular runs through the label
	return {
		...parts,
		...tiltedArrow(deg),
		...dim(PIPE_D, `r = ${m2(PIPE_D)}`),
		line: segment(PUSH_X + PUSH_LEN * u[0], NY + PUSH_LEN * u[1], fx + 30 * u[0], fy + 30 * u[1], {
			width: 2,
			dashed: true,
			tone: 'muted'
		}),
		perp: segment(NX, NY, fx, fy, { width: 3, tone: 'teal' }),
		perpA: angle(fx, fy, 60, 150, { r: 22, tone: 'teal' }),
		perpL: text(586, 250, `$d_\\perp$ = ${m2(dPerp)}`, {
			size: 17,
			tone: 'teal',
			anchor: 'start'
		}),
		work: panel(
			30,
			285,
			420,
			[
				'$\\tau = F \\times d_\\perp$',
				`$d_\\perp = r\\sin\\theta = ${PIPE_D.toFixed(2)} \\times \\sin 30°$`,
				`$d_\\perp = ${dPerp.toFixed(2)}\\ \\text{m}$`,
				`$\\tau = ${ROHAN} \\times ${dPerp.toFixed(2)} = ${torque(ROHAN, PIPE_D, deg).toFixed(0)}\\ \\text{N}\\cdot\\text{m}$`
			],
			{ lineH: 30, size: 17, highlight: 3 }
		)
	};
}

// ---- Step 7: a door from above ----
const HX = 110;
const HY = 200;
const DOOR_PX = 700; // scene units per metre
const DOOR_FS = 5; // scene units per newton
const DOOR_T = 4; // N·m to open
const DOOR_PUSHES: [d: number, tone: Tone][] = [
	[0.8, 'result'],
	[0.4, 'accent'],
	[0.1, 'accent']
];

function door(): Entities {
	const out: Entities = {
		above: text(400, 50, 'seen from above', { size: 16, tone: 'muted' }),
		wall: segment(30, HY, HX - 8, HY, { width: 7, tone: 'ink' }),
		slab: rect(HX, HY - 7, 0.8 * DOOR_PX, 14, { tone: 'muted', fill: 0.4 }),
		knob: counter(HX + 0.8 * DOOR_PX - 22, HY - 16, { r: 6, tone: 'ink' }),
		hinge: counter(HX, HY, { r: 7, tone: 'ink' }),
		hingeL: text(HX - 10, HY + 34, 'hinge', { size: 15, tone: 'muted', anchor: 'end' }),
		swing: arc(HX, HY, 130, -6, -32, { arrow: true, dashed: true, tone: 'muted' }),
		all: text(560, 380, `Every push gives ${DOOR_T} N·m`, { size: 20, tone: 'result' })
	};
	DOOR_PUSHES.forEach(([d, tone], i) => {
		const x = HX + d * DOOR_PX;
		const F = DOOR_T / d;
		const len = F * DOOR_FS;
		out[`dp${i}`] = segment(x, HY + 7, x, HY + 7 + len, { width: 3.5, arrow: 'end', tone });
		out[`dpF${i}`] = text(x + 10, HY + 7 + len / 2 + (i === 0 ? 14 : 0), newtons(F), {
			size: 16,
			tone,
			anchor: 'start'
		});
		out[`dpD${i}`] = text(x, HY - 34, `${d} m`, { size: 16 });
	});
	return out;
}

const DOOR_METRICS = { force: '5 N', dist: '0.8 m', angle: '90°', torque: `${DOOR_T} N·m` };

const lesson: LessonInput = {
	id: 'torque',
	title: 'Torque: the turning effect of a force',
	summary:
		'Rohan pushes as hard as he can and the stuck nut won’t move. Without pushing any harder, how can he turn it?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['what-is-a-force', 'simple-machines'],
	metrics: [
		{ key: 'force', label: 'Force' },
		{ key: 'dist', label: 'Distance' },
		{ key: 'angle', label: 'Angle' },
		{ key: 'torque', label: 'Turning effect' }
	],
	goals: [
		{ text: 'See that a force turns more the farther from the pivot it acts', step: 3 },
		{ text: 'Calculate torque as force × distance, in N·m', step: 4 },
		{ text: 'See that a push along the spanner gives no turning', step: 5 },
		{ text: 'Use the perpendicular distance: $\\tau = F r \\sin\\theta$', step: 6 }
	],
	steps: [
		{
			short: 'A stuck nut',
			chapter: 'problem',
			title: 'How can Rohan turn the nut without pushing harder?',
			body: [
				'Rohan’s bicycle wheel is held on by a stuck nut. He fits a spanner (a wrench) and pushes down on its end, 0.20 m from the nut, as hard as he can: 200 N (newtons).',
				'The nut doesn’t move, and he can’t push any harder. <b>Is there a way to make the same 200 N turn the nut?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The point something turns about is called the pivot. Here the pivot is the centre of the nut.'
			},
			changes: ['+ nut and spanner', '+ Rohan’s 200 N push, 0.20 m from the nut', '+ the question'],
			metrics: { force: '200 N', dist: '0.20 m', angle: '90°', torque: '?' },
			scene: {
				entities: {
					...spanner('none'),
					...downPush('push', 0.2, ROHAN),
					...dim(0.2),
					...status('stuck', 'error'),
					...question()
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'What will turn the nut?',
			body: [
				'Rohan finds a metal pipe that fits over the spanner’s handle. He still can’t push harder than 200 N. What will make the nut turn?'
			],
			revealBody: [
				'He slides the pipe over the handle and pushes the same 200 N at right angles, 0.30 m from the nut. <b>The nut turns.</b>',
				'The same force, farther from the pivot, has a bigger turning effect. That is why wheel spanners have long handles.'
			],
			changes: [
				'+ a metal pipe',
				'~ (after you answer) the pipe goes on the handle and the push moves out to 0.30 m'
			],
			metrics: { force: '200 N', dist: '0.20 m', angle: '90°', torque: '?' },
			predict: {
				question: 'With the same 200 N, Rohan should…',
				choices: [
					{
						text: 'push nearer the nut, where it is stuck',
						hint: 'Pushing nearer the pivot turns it less, not more. Try opening a door by pushing next to its hinges.'
					},
					{
						text: 'push along the spanner, straight towards the nut',
						hint: 'A push aimed straight at the pivot only shoves the nut sideways. It can’t turn it.'
					},
					{
						text: 'put the pipe on the handle and push at right angles, farther out',
						correct: true
					},
					{
						text: 'give up: only a bigger force can turn it',
						hint: 'The size of a force isn’t the only thing that matters. Where you push matters too.'
					}
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: guess(true) },
							metrics: { force: '200 N', dist: m2(PIPE_D), angle: '90°', torque: '?' }
						}
					: {}
		},
		{
			short: 'Farther out',
			chapter: 'explore',
			title: 'How hard must you push?',
			body: [
				'Drag the slider to push at different distances from the nut. The arrow shows the force needed to turn the nut, measured with a force meter.',
				'The farther out you push, the <b>less force</b> you need. From 0.25 m outwards, Rohan’s 200 N is enough. Nearer the nut, it isn’t.'
			],
			changes: [
				'− curved arrow',
				'+ arrow for the force needed',
				'+ Rohan’s 200 N limit',
				'+ distance slider'
			],
			metrics: farther(0.25).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'd',
						label: 'Distance from the nut (m)',
						min: 0.15,
						max: 0.5,
						step: 0.05,
						value: 0.25
					}
				]
			},
			scene: farther(0.25).scene,
			live: (v) => farther(Math.round(Number(v.d) * 100) / 100)
		},
		{
			short: 'Force × distance',
			chapter: 'derive',
			title: 'Turning effect = force × distance',
			body: [
				'Multiply each force by its distance from the pivot. Every time you get the same answer: <b>50</b>. Half the distance needs twice the force.',
				'So the turning effect of a force is force × distance. It is called the <b>moment</b> of the force, or the <b>torque</b>: $\\tau = F \\times d$ ($\\tau$ is the Greek letter tau). Its unit is the newton metre (N·m).',
				'Rohan’s first push gave 200 N × 0.20 m = 40 N·m. The nut needs 50 N·m, so it stayed stuck.'
			],
			callout: {
				kind: 'concept',
				text: 'A newton metre has the same units as a joule, but torque is not energy. Always write torque in N·m.'
			},
			changes: [
				'− slider and limit line',
				'+ three pushes that turn the nut',
				'+ table: force × distance = 50 N·m',
				'+ $\\tau = F \\times d$'
			],
			metrics: {
				force: '200 N',
				dist: '0.20 m',
				angle: '90°',
				torque: `${Math.round(torque(ROHAN, 0.2))} N·m`
			},
			scene: {
				entities: {
					...spanner('on'),
					...downPush('push', 0.5, NEEDED / 0.5),
					...downPush('p2', 0.25, NEEDED / 0.25, 'accent', -1),
					...downPush('p3', 0.2, NEEDED / 0.2),
					tbl: table(
						185,
						285,
						[
							['Distance', 'Force needed', 'Force × distance'],
							...[0.5, 0.25, 0.2].map((d) => [
								m2(d),
								newtons(NEEDED / d),
								`${Math.round((NEEDED / d) * d)} N·m`
							])
						],
						{ colW: [130, 140, 160], rowH: 34, header: true, size: 16 }
					),
					law: text(700, 350, '$\\tau = F \\times d$', { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'Which way you push',
			chapter: 'explore',
			title: 'The angle matters too',
			body: [
				'Rohan pushes 200 N at 0.30 m again, but now he tilts his push. Drag the slider to change the angle between his push and the spanner.',
				'At 90° (right angles) the turning effect is 60 N·m. As the push tilts towards the nut, it shrinks. Pushing along the spanner (0°) gives <b>no turning at all</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A bigger force doesn’t always turn more. A push aimed straight along the spanner has zero turning effect, however hard you push.'
			},
			changes: ['− three arrows and table', '+ one 200 N push at 0.30 m', '+ angle slider'],
			metrics: tilted(90).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'angle', label: 'Angle to the spanner (°)', min: 0, max: 90, step: 15, value: 90 }
				]
			},
			scene: tilted(90).scene,
			live: (v) => tilted(Number(v.angle))
		},
		{
			short: 'The distance that counts',
			chapter: 'derive',
			title: 'Use the distance at right angles to the push',
			body: [
				'Why does tilting the push weaken it? Draw a dashed line along the push: its <b>line of action</b>. The distance that counts is the shortest distance from the pivot to that line, which meets it at right angles.',
				'At 30° that distance is $0.30 \\times \\sin 30° = 0.15$ m, so the torque is $200 \\times 0.15 = 30$ N·m. In general, <b>$\\tau = F\\,r\\sin\\theta$</b>. ($\\sin\\theta$ is the side opposite the angle ÷ the longest side of a right-angled triangle.)'
			],
			callout: {
				kind: 'tip',
				text: 'At 90°, $\\sin 90° = 1$, so you get the full $F \\times r$. At 0°, $\\sin 0° = 0$: no turning.'
			},
			changes: [
				'~ angle fixed at 30°',
				'+ line of action',
				'+ perpendicular distance 0.15 m',
				'+ working'
			],
			metrics: { force: '200 N', dist: m2(PIPE_D), angle: '30°', torque: '30 N·m' },
			scene: { entities: perpendicular() }
		},
		{
			short: 'Doors and handles',
			chapter: 'insight',
			title: 'Why door handles are far from the hinges',
			body: [
				'The same rule explains doors. Suppose this door needs a torque of 4 N·m to swing open.',
				'Push at the handle, 0.8 m from the hinges, and you need 4 ÷ 0.8 = <b>5 N</b>. Push in the middle, 0.4 m out: 10 N. Push 0.1 m from the hinges: 40 N, eight times harder than at the handle.'
			],
			callout: {
				kind: 'insight',
				text: 'Steering wheels, bottle openers, taps and see-saws all use the same idea: a force far from the pivot turns more.'
			},
			changes: ['− spanner and nut', '+ door seen from above', '+ three pushes, each 4 N·m'],
			metrics: DOOR_METRICS,
			scene: { entities: door() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Torque</b> (the moment of a force) is its turning effect about a pivot.</li><li>$\\tau = F \\times d$, where $d$ is the distance from the pivot at right angles to the force. Unit: N·m.</li><li>Farther from the pivot, you need <b>less force</b> for the same torque.</li><li>A tilted push gives $\\tau = F\\,r\\sin\\theta$. A push along the spanner gives no torque.</li><li>Rohan: 200 N × 0.20 m = 40 N·m (stuck); 200 N × 0.30 m = 60 N·m (turns).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: when do two turning effects cancel? Balancing see-saws and finding the centre of mass.'
			},
			changes: ['− door', '+ recap card'],
			metrics: { force: '200 N', dist: m2(PIPE_D), angle: '90°', torque: '60 N·m' },
			scene: {
				entities: {
					...spanner('on'),
					...downPush('push', PIPE_D, ROHAN),
					...dim(PIPE_D),
					rules: panel(
						180,
						262,
						440,
						[
							'Torque = force × perpendicular distance',
							'$\\tau = F\\,r\\sin\\theta$, in N·m',
							'Farther out: less force, same torque',
							'Push through the pivot: no torque'
						],
						{ title: 'Rules', lineH: 30, size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which push gives the <b>biggest</b> turning effect on a nut?',
			choices: [
				{ text: '200 N at right angles, 0.10 m from the nut' },
				{ text: '150 N at right angles, 0.15 m from the nut' },
				{ text: '100 N at right angles, 0.30 m from the nut', correct: true },
				{ text: '100 N along the spanner, 0.30 m from the nut' }
			],
			explain:
				'Torque = force × distance: 20, 22.5 and 30 N·m. A push along the spanner gives no turning at all.'
		},
		{
			kind: 'number',
			question:
				'Rohan pushes a spanner with 40 N, 0.5 m from the nut, but at 30° to the spanner. What torque does he give? (Use $\\sin 30° = 0.5$.)',
			answer: 10,
			unit: 'N·m',
			explain: '$\\tau = F\\,r\\sin\\theta = 40 \\times 0.5 \\times 0.5 = 10$ N·m.'
		}
	]
};

export default lesson;
