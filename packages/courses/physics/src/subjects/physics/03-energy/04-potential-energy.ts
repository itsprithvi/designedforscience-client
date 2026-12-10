import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-energy/04-potential-energy.md
 * No physics kit yet: the landing, stairs and ramp are polygons, the box is a
 * labelled rect (id `box`, with a faint copy `ghost` where it started), a
 * force is a thick `segment` with an arrow head whose tail sits on the box,
 * and the gravitational bar is an outline + filled rect as in what-is-energy.
 *
 * Numbers: box 10 kg, weight 98 N, landing 3 m: E = 98h J, 294 J at the top.
 * Ramp 5 m long, 4 m across, 3 m high: push 58.8 N × 5 m = 294 J. Stairs:
 * 6 rises of 0.5 m, 49 J each = 294 J. Girl 50 kg up 9 m: 4410 J.
 * Scale: 70 units per metre (ground y 390, landing top y 180).
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const MASS = 10;
const WEIGHT = MASS * G; // 98 N
const TOP = 3;
const EP_TOP = WEIGHT * TOP; // 294 J
const RAMP_L = 5;
const RAMP_PUSH = (WEIGHT * TOP) / RAMP_L; // 58.8 N
const STEPS = 6;
const RISE = TOP / STEPS; // 0.5 m

/** Round to 0.1 so float noise never shows: "98", "147", "58.8". */
const r1 = (v: number) => String(Math.round(v * 10) / 10);
const J = (v: number) => `${r1(v)} J`;
const m = (h: number) => `${r1(h)} m`;

// ── The big picture: ground, landing, dimension line ────────────────────────
const GROUND = 390;
const PXM = 70;
const PATH_X = 80; // stairs and ramp run from here…
const LAND_X = 360; // …to the landing, 4 m (280 units) across
const LAND_R = 440;
const LAND_TOP = GROUND - TOP * PXM; // 180
const BOX_W = 50;
const BOX_H = 44;
const LIFT_X = 330; // centre of the box when lifted straight up
const ON_LAND_X = 400; // centre of the box on the landing
const START_X = 50; // centre of the box at the foot of the stairs or ramp
const ARROW_PER_N = 0.6;

const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

function landing(): Entities {
	return {
		ground: segment(25, GROUND, LAND_R, GROUND, { width: 4, tone: 'teal' }),
		land: rect(LAND_X, LAND_TOP, LAND_R - LAND_X, GROUND - LAND_TOP, {
			tone: 'muted',
			fill: 0.3,
			width: 2
		}),
		dim: segment(452, GROUND, 452, LAND_TOP, { width: 1.5, arrow: 'both', tone: 'muted' }),
		dimL: text(460, (GROUND + LAND_TOP) / 2, '3 m', { size: 16, anchor: 'start', tone: 'muted' })
	};
}

/** The 10 kg box, centred at x with its bottom at y. */
function box(id: string, x: number, bottom: number, alpha = 1): Entities {
	return {
		[id]: rect(x - BOX_W / 2, bottom - BOX_H, BOX_W, BOX_H, {
			tone: 'given',
			fill: 0.5,
			width: 2,
			label: '10 kg',
			alpha
		})
	};
}

const boxAt = (h: number) => box('box', LIFT_X, GROUND - h * PXM);

/** Stairs of six steps from (x0, ground) up to (x0 + w, ground − ht). */
function stairsPts(x0: number, ground: number, w: number, ht: number): number[] {
	const t = w / STEPS;
	const r = ht / STEPS;
	const pts = [x0, ground];
	for (let i = 0; i < STEPS; i++)
		pts.push(x0 + i * t, ground - (i + 1) * r, x0 + (i + 1) * t, ground - (i + 1) * r);
	pts.push(x0 + w, ground);
	return pts;
}

// ── Steps 1–4 and the recap ─────────────────────────────────────────────────
const question = (a: string, b: string, tone: Tone = 'ink'): Entities => ({
	q1: text(615, 180, a, { size: 22, tone }),
	q2: text(615, 215, b, { size: 22, tone })
});

/** Step 3: the box lifted h metres, with the work line and the bar. */
function lift(h: number) {
	const bottom = GROUND - h * PXM;
	const top = bottom - BOX_H;
	const ep = WEIGHT * h;
	const BAR_X = 495;
	const BAR_W = 275;
	const e: Entities = {
		...landing(),
		...boxAt(h),
		up: force(LIFT_X, top, LIFT_X, top - WEIGHT * ARROW_PER_N),
		upL: text(LIFT_X - 12, top - 30, `lift ${r1(WEIGHT)} N`, {
			size: 16,
			anchor: 'end',
			tone: 'accent'
		}),
		hL: text(LIFT_X - 36, bottom - 18, `h = ${m(h)}`, { size: 16, anchor: 'end', tone: 'accent' }),
		work1: text(632, 110, 'Work done = force × distance', { size: 18 }),
		work2: text(632, 150, `${r1(WEIGHT)} N × ${m(h)} = ${J(ep)}`, { size: 20, tone: 'accent' }),
		barN: text(BAR_X, 225, 'Gravitational store', { size: 16, anchor: 'start' }),
		barV: text(BAR_X + BAR_W, 225, J(ep), { size: 16, anchor: 'end', tone: 'blue' }),
		bar: rect(BAR_X, 240, BAR_W, 26, { tone: 'muted', fill: 0, width: 1.5 })
	};
	if (ep > 0)
		e.barF = rect(BAR_X, 240, (BAR_W * ep) / EP_TOP, 26, { tone: 'blue', fill: 0.6, width: 1.5 });
	return {
		scene: { entities: e },
		metrics: { m: '10 kg', W: '98 N', h: m(h), Ep: J(ep) }
	};
}

/** The box on the landing with a faint copy where it started. */
const onLanding = (ghostX = LIFT_X): Entities => ({
	...landing(),
	...box('ghost', ghostX, GROUND, 0.35),
	...box('box', ON_LAND_X, LAND_TOP)
});

// ── Step 5: three small pictures ────────────────────────────────────────────
type Way = 'up' | 'stairs' | 'ramp';
const WAYS: [Way, string][] = [
	['up', 'Straight up'],
	['stairs', 'Stairs'],
	['ramp', 'Ramp, 5 m long']
];

function minis(revealed: boolean): Entities {
	const e: Entities = {};
	const S = 40; // units per metre
	const g = 330;
	const lt = g - TOP * S; // 210
	WAYS.forEach(([way, name], i) => {
		const ox = 40 + i * 260;
		const lx = ox + 160;
		e[`mGround${i}`] = segment(ox, g, ox + 220, g, { width: 3, tone: 'teal' });
		e[`mLand${i}`] = rect(lx, lt, 50, g - lt, { tone: 'muted', fill: 0.3, width: 2 });
		e[`mName${i}`] = text(ox + 110, 150, name, { size: 18 });
		if (way === 'up') {
			e[`mPath${i}`] = segment(lx - 14, g - 26, lx - 14, lt - 8, {
				width: 2,
				dashed: true,
				arrow: 'end',
				tone: 'accent'
			});
			e[`mGhost${i}`] = rect(lx - 26, g - 22, 24, 22, { tone: 'given', fill: 0.5, alpha: 0.35 });
		} else {
			e[`mPath${i}`] =
				way === 'stairs'
					? polygon(stairsPts(ox, g, 160, TOP * S), { tone: 'teal', fill: 0.3, width: 2 })
					: polygon([ox, g, lx, lt, lx, g], { tone: 'teal', fill: 0.3, width: 2 });
			e[`mGhost${i}`] = rect(ox - 30, g - 22, 24, 22, {
				tone: 'given',
				fill: 0.5,
				alpha: 0.35
			});
		}
		e[`mBox${i}`] = rect(lx + 13, lt - 22, 24, 22, { tone: 'given', fill: 0.5, width: 2 });
		e[`mE${i}`] = text(ox + 110, 375, revealed ? J(EP_TOP) : '? J', {
			size: 22,
			tone: revealed ? 'result' : 'unknown'
		});
	});
	return e;
}

// ── Step 6: the path doesn't matter ─────────────────────────────────────────
function paths(way: Way) {
	const e: Entities = { ...onLanding(way === 'up' ? LIFT_X : START_X) };
	let lines: string[];
	if (way === 'up') {
		e.route = segment(LIFT_X, GROUND - BOX_H - 8, LIFT_X, LAND_TOP - 24, {
			width: 2.5,
			dashed: true,
			arrow: 'end',
			tone: 'accent'
		});
		lines = [
			`Push: ${r1(WEIGHT)} N`,
			'Distance: 3 m (straight up)',
			`Work: ${r1(WEIGHT)} N × 3 m = ${J(EP_TOP)}`
		];
	} else if (way === 'stairs') {
		e.route = polygon(stairsPts(PATH_X, GROUND, LAND_X - PATH_X, TOP * PXM), {
			tone: 'teal',
			fill: 0.3,
			width: 2
		});
		lines = [
			`Each rise: ${r1(WEIGHT)} N × ${m(RISE)} = ${J(WEIGHT * RISE)}`,
			'Flat parts: no lifting, 0 J',
			`Work: ${STEPS} × ${J(WEIGHT * RISE)} = ${J(EP_TOP)}`
		];
	} else {
		e.route = polygon([PATH_X, GROUND, LAND_X, LAND_TOP, LAND_X, GROUND], {
			tone: 'teal',
			fill: 0.3,
			width: 2
		});
		e.rampL = text(186, 250, '5 m', { size: 16, tone: 'teal' });
		lines = [
			`Push along the ramp: ${r1(RAMP_PUSH)} N`,
			'Distance: 5 m (along the ramp)',
			`Work: ${r1(RAMP_PUSH)} N × 5 m = ${J(EP_TOP)}`
		];
	}
	e.work = panel(495, 120, 280, lines, { title: 'Work done', size: 15, lineH: 40 });
	return { scene: { entities: e } };
}

// ── Step 7: up three floors ─────────────────────────────────────────────────
const GIRL_M = 50;
const FLOORS_H = 9;
const GIRL_EP = GIRL_M * G * FLOORS_H; // 4410 J

function floors(revealed: boolean) {
	const S = 30;
	const e: Entities = {
		fGround: segment(40, GROUND, 330, GROUND, { width: 4, tone: 'teal' })
	};
	['Ground floor', '1st floor', '2nd floor', '3rd floor'].forEach((name, i) => {
		const y = GROUND - i * 3 * S;
		if (i > 0) e[`floor${i}`] = segment(40, y, 330, y, { width: 3, tone: 'muted' });
		e[`floorL${i}`] = text(50, y - 18, name, { size: 15, anchor: 'start', tone: 'muted' });
	});
	e.girl0 = counter(250, GROUND - 24, { r: 22, style: 'person', tone: 'accent', alpha: 0.35 });
	e.girl = counter(250, GROUND - FLOORS_H * S - 24, { r: 22, style: 'person', tone: 'accent' });
	e.fDim = segment(355, GROUND, 355, GROUND - FLOORS_H * S, {
		width: 1.5,
		arrow: 'both',
		tone: 'muted'
	});
	e.fDimL = text(365, GROUND - (FLOORS_H * S) / 2, '9 m', {
		size: 16,
		anchor: 'start',
		tone: 'muted'
	});
	e.given = panel(
		460,
		110,
		310,
		[
			`$m$ = ${GIRL_M} kg`,
			'$g$ = 9.8 m/s²',
			`$h$ = ${FLOORS_H} m`,
			revealed ? `$E_p = 50 \\times 9.8 \\times 9 = ${r1(GIRL_EP)}$ J` : '$E_p$ = ? J'
		],
		{ title: 'Climbing three floors', size: 16, lineH: 40, highlight: revealed ? 3 : undefined }
	);
	return {
		scene: { entities: e },
		metrics: { m: '50 kg', W: '490 N', h: '9 m', Ep: revealed ? J(GIRL_EP) : '?' }
	};
}

const boxMetrics = (h: string, Ep: string) => ({ m: '10 kg', W: '98 N', h, Ep });

const lesson: LessonInput = {
	id: 'potential-energy',
	title: 'Gravitational potential energy: lifting up',
	summary:
		'Carry a box up the stairs, or push it up a long ramp. Which puts more energy into it? Find the formula, and the surprise that the path doesn’t matter.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['work', 'mass-and-weight'],
	metrics: [
		{ key: 'm', label: 'Mass' },
		{ key: 'W', label: 'Weight' },
		{ key: 'h', label: 'Height' },
		{ key: 'Ep', label: 'Energy' }
	],
	goals: [
		{ text: 'Explain why lifting something puts energy into its gravitational store', step: 3 },
		{ text: 'Work out gravitational potential energy with $E_p = mgh$', step: 4 },
		{ text: 'Show that only the height gained matters, not the path taken', step: 6 },
		{ text: 'Use $E_p = mgh$ for a real climb', step: 7 }
	],
	steps: [
		{
			short: 'Up to the landing',
			chapter: 'problem',
			title: 'How much energy does lifting store?',
			body: [
				'You need to get a 10 kg box of books up to a landing 3 m above the ground. You could carry it up the stairs, push it up a long ramp, or haul it straight up on a rope.',
				'Lifting the box puts energy into it. How much? And does the way you take it up change the answer?'
			],
			changes: ['+ landing 3 m up', '+ 10 kg box on the ground', '+ the question'],
			metrics: { m: '10 kg', W: '?', h: '?', Ep: '?' },
			scene: {
				entities: {
					...landing(),
					...boxAt(0),
					unk: text(ON_LAND_X, 150, '? J', { size: 24, tone: 'unknown' }),
					...question('How much energy', 'goes into the box?')
				}
			}
		},
		{
			short: 'Lift it steadily',
			chapter: 'explore',
			title: 'To lift it, push up with its weight',
			body: [
				'Gravity pulls the box down with its <b>weight</b>: $W = mg = 10\\ \\text{kg} \\times 9.8\\ \\text{m/s}^2 = 98\\ \\text{N}$. To lift it at a steady speed, you pull up with a force equal to its weight, 98 N.',
				'The two forces balance, so the box rises steadily, with no speeding up. Getting it started takes a tiny bit more for a moment, and stopping a tiny bit less; that evens out.'
			],
			callout: {
				kind: 'concept',
				text: 'A force that moves something along its direction does <b>work</b>: work = force × distance. The work done is the energy moved, in joules.'
			},
			changes: [
				'− “? J”',
				'~ box raised 1 m',
				'+ lift and weight arrows',
				'~ question → “lift = weight = 98 N”'
			],
			metrics: boxMetrics('1 m', '?'),
			scene: {
				entities: {
					...landing(),
					...boxAt(1),
					up: force(
						LIFT_X,
						GROUND - PXM - BOX_H,
						LIFT_X,
						GROUND - PXM - BOX_H - WEIGHT * ARROW_PER_N
					),
					upL: text(LIFT_X - 12, GROUND - PXM - BOX_H - 30, 'lift 98 N', {
						size: 16,
						anchor: 'end',
						tone: 'accent'
					}),
					down: force(LIFT_X, GROUND - PXM, LIFT_X, GROUND - PXM + WEIGHT * ARROW_PER_N, 'result'),
					downL: text(LIFT_X - 12, GROUND - 30, 'weight 98 N', {
						size: 16,
						anchor: 'end',
						tone: 'result'
					}),
					...question('Steady lift:', 'lift = weight = 98 N', 'accent')
				}
			}
		},
		{
			short: 'Higher and higher',
			chapter: 'explore',
			title: 'Every metre up adds 98 J',
			body: [
				'Drag the slider to lift the box. Your 98 N pull moves it up $h$ metres, so the work you do is $98\\ \\text{N} \\times h$.',
				'That work doesn’t vanish. It goes into the box’s <b>gravitational store</b>, and the bar fills: 98 J for each metre. At the landing, 3 m up, the store holds 294 J. Let go, and that energy comes back as the box falls.'
			],
			callout: {
				kind: 'insight',
				text: 'The energy in the gravitational store is called <b>gravitational potential energy</b> (“potential” because it can turn back into movement later). Its symbol is $E_p$.'
			},
			changes: ['− weight arrow', '+ height slider', '+ work line and gravitational bar'],
			metrics: lift(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'Height lifted (m)', min: 0, max: 3, step: 0.1, value: 1 }]
			},
			scene: lift(1).scene,
			live: (v) => lift(Number(v.h))
		},
		{
			short: 'The formula',
			chapter: 'derive',
			title: 'Weight × height: $E_p = mgh$',
			body: [
				'Put the pieces together. The force you need is the weight, $mg$. The distance it moves up is the height, $h$. Work is force × distance, so the energy stored is',
				'$E_p = m \\times g \\times h$, or <b>$E_p = mgh$</b>.',
				'For the box: $10\\ \\text{kg} \\times 9.8\\ \\text{m/s}^2 \\times 3\\ \\text{m} = 294\\ \\text{J}$. The units multiply too: kg × m/s² is a newton, and a newton × a metre is a joule.'
			],
			callout: {
				kind: 'tip',
				text: 'Twice the mass stores twice the energy. Twice the height stores twice the energy too. On the Moon, where $g = 1.6$ m/s², the same lift stores far less.'
			},
			changes: [
				'− slider, work line and bar',
				'+ box on the landing, faint copy on the ground',
				'+ the formula, step by step'
			],
			metrics: boxMetrics('3 m', J(EP_TOP)),
			scene: {
				entities: {
					...onLanding(),
					formula: panel(
						495,
						60,
						280,
						[
							'Force needed = weight = $mg$',
							'Distance moved up = $h$',
							'Work = force × distance',
							'$E_p = mg \\times h = mgh$',
							'$10 \\times 9.8 \\times 3 = 294$ J',
							'kg × m/s² × m = N × m = J'
						],
						{ title: 'Energy stored', size: 16, lineH: 44, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Which way?',
			chapter: 'predict',
			title: 'Straight up, stairs or ramp?',
			body: [
				'Three ways to take the same 10 kg box up to the same 3 m landing: straight up on a rope, up the stairs, or up a smooth ramp 5 m long. Which puts the most energy into the box’s gravitational store?'
			],
			revealBody: [
				'<b>All three store the same 294 J.</b> The box ends 3 m higher in every case, and $E_p = mgh$ only asks how high it ends up, not how it got there. The next step shows why.'
			],
			changes: [
				'− the big landing and panel',
				'+ three ways up, side by side',
				'~ (after you answer) each “? J” → “294 J”'
			],
			metrics: boxMetrics('3 m', '?'),
			predict: {
				question: 'Which way stores the most energy in the box?',
				choices: [
					{
						text: 'the ramp: the path is longest',
						hint: 'On the ramp you push a long way, but the push is smaller. Is the box any higher at the end?'
					},
					{
						text: 'the stairs: climbing is the hardest work',
						hint: 'Walking along each flat step doesn’t lift the box at all. Only the rises do.'
					},
					{
						text: 'straight up: it’s the most direct',
						hint: 'Straight up is the shortest path, but the box ends at the same height as on the other two.'
					},
					{ text: 'all three store the same', correct: true }
				]
			},
			scene: { entities: minis(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: minis(true) }, metrics: boxMetrics('3 m', J(EP_TOP)) } : {}
		},
		{
			short: 'Only height counts',
			chapter: 'insight',
			title: 'The path doesn’t matter, only the height',
			body: [
				'Switch between the three paths. On the ramp you push a longer way, 5 m, but a smooth ramp needs a smaller push, only 58.8 N (a spring balance would show it). On the stairs, only the rises lift the box; carrying it across a flat step at a steady height doesn’t lift it at all.',
				'Every path does the same work, 294 J, because every path lifts the box the same 3 m. <b>Only the height gained matters.</b>'
			],
			callout: {
				kind: 'warn',
				text: 'The $h$ in $E_p = mgh$ is the height gained, measured straight up. It is never the length of the ramp or the distance you walked. Using 5 m for the ramp would give 490 J, which is wrong.'
			},
			changes: [
				'− three small pictures',
				'+ big landing again',
				'+ three paths to switch between, each with its work'
			],
			metrics: boxMetrics('3 m', J(EP_TOP)),
			interact: {
				kind: 'toggle',
				key: 'way',
				label: 'Path',
				value: 'up',
				options: [
					{ value: 'up', label: 'Straight up' },
					{ value: 'stairs', label: 'Stairs' },
					{ value: 'ramp', label: 'Ramp' }
				]
			},
			scene: paths('up').scene,
			live: (v) => {
				const w = String(v.way);
				return paths(w === 'stairs' || w === 'ramp' ? w : 'up');
			}
		},
		{
			short: 'Up three floors',
			chapter: 'technique',
			title: 'Your turn: climbing three floors',
			body: [
				'A girl with a mass of 50 kg walks up the stairs from the ground floor to the 3rd floor, 9 m higher. How much energy goes into her gravitational store?'
			],
			revealBody: [
				'<b>4410 J.</b> $E_p = mgh = 50\\ \\text{kg} \\times 9.8\\ \\text{m/s}^2 \\times 9\\ \\text{m} = 4410\\ \\text{J}$. Taking the lift would store exactly the same, because she ends up 9 m higher either way.'
			],
			callout: {
				kind: 'tip',
				text: 'Height is always measured from a level you choose; here, the ground floor. What matters is the change: from the 1st floor (3 m) to the 3rd (9 m) she gains $50 \\times 9.8 \\times 6 = 2940$ J, whichever floor you call zero.'
			},
			changes: [
				'− landing and paths',
				'+ three-floor building with a girl',
				'~ (after you answer) the energy line fills in'
			],
			metrics: floors(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Energy stored: … J',
				answer: GIRL_EP,
				tolerance: 1,
				hints: [
					{
						values: [GIRL_M * FLOORS_H],
						text: 'You multiplied the mass by the height. The force is her weight, mass × 9.8.'
					},
					{
						values: [490],
						text: '490 N is her weight. Now multiply by the height she climbs.'
					},
					{
						values: [1470],
						text: 'That is one floor, 3 m. She climbs three floors, 9 m.'
					}
				],
				otherHint: 'Multiply all three: $E_p = m \\times g \\times h$.'
			},
			scene: floors(false).scene,
			live: ({ revealed }) => floors(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Lifting something takes a force equal to its <b>weight</b>, $mg$.</li><li>The work done lifting it goes into its <b>gravitational store</b>: its gravitational potential energy.</li><li><b>$E_p = mgh$</b>, in joules, with $m$ in kg, $g = 9.8$ m/s² and $h$ in metres.</li><li>$h$ is the <b>height gained</b>, measured straight up. The path doesn’t matter.</li><li>The energy can come back: let go, and it turns into movement.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: let the box fall, and watch its gravitational energy turn into kinetic energy without a single joule going missing.'
			},
			changes: ['− building', '+ landing and box', '+ recap card'],
			metrics: boxMetrics('3 m', J(EP_TOP)),
			scene: {
				entities: {
					...onLanding(),
					rules: panel(
						495,
						70,
						280,
						[
							'Lifting force = weight, $mg$',
							'The work done is stored',
							'$E_p = mgh$, in joules',
							'$h$ = height gained (vertical)',
							'The path doesn’t matter'
						],
						{ title: 'Rules', size: 15, lineH: 40 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 2 kg box is lifted 3 m onto a shelf. How much energy goes into its gravitational store, in joules? (Use $g = 9.8$ m/s².)',
			answer: 58.8,
			unit: 'J',
			explain: '$E_p = mgh = 2 \\times 9.8 \\times 3 = 58.8$ J.'
		},
		{
			kind: 'choice',
			question: 'You lift the same bag twice as high. Its gravitational potential energy becomes…',
			choices: [
				{ text: 'the same' },
				{ text: 'twice as much', correct: true },
				{ text: 'four times as much' },
				{ text: 'half as much' }
			],
			explain: '$E_p = mgh$, so doubling $h$ doubles the energy.'
		}
	]
};

export default lesson;
