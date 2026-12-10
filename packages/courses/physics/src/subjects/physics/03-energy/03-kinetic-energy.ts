import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-energy/03-kinetic-energy.md
 * No physics kit yet: a car is a rect body, a polygon cabin and two filled
 * circle wheels (ids `${id}Body`, `${id}Cab`, `${id}W1`, `${id}W2`); a faint
 * copy (alpha 0.35) marks where it stops. The road is rect strips with a
 * dashed "brakes on" line. Forces are thick arrowed segments with the tail on
 * the car; distances are two-headed dimension lines.
 *
 * Model: 1000 kg cars, brakes push back with a steady 5000 N, level road, no
 * air, no thinking time. KE = ½mv²; braking distance = KE ÷ 5000 N.
 * 10 m/s → 50 000 J, 10 m; 20 m/s → 200 000 J, 40 m; 30 m/s → 450 000 J, 90 m.
 * At the 10 m mark the fast car has 150 000 J left: v = √300 = 17.3 m/s (62 km/h).
 * Cricket ball ½ × 0.16 × 30² = 72 J.
 */

type Entities = Record<string, Entity>;

const MASS = 1000; // kg
const BRAKE = 5000; // N
const PX_M = 12; // scene units per metre on the two-lane road
const PX1 = 6; // scene units per metre on the single lane (up to 90 m)
const LINE = 200; // "brakes on" line, two-lane road
const LINE1 = 160; // "brakes on" line, single lane
const CAR_L = 64;

const ke = (v: number) => 0.5 * MASS * v * v;
const brakeDist = (v: number) => ke(v) / BRAKE;
/** 200000 → "200 000" */
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
/** 200000 → "200\,000" for KaTeX */
const kfmt = (n: number) => fmt(n).replace(/ /g, '\\,');
const kmh = (v: number) => Math.round(v * 3.6);
const speedLabel = (v: number) => `${v} m/s (${kmh(v)} km/h)`;

/** A side-view car whose front bumper is at x, wheels on the line y = base. */
function car(id: string, x: number, base: number, tone: Tone, alpha = 1): Entities {
	const b = x - CAR_L;
	return {
		[`${id}Body`]: rect(b, base - 26, CAR_L, 18, { tone, fill: 0.55, width: 2, alpha }),
		[`${id}Cab`]: polygon(
			[b + 12, base - 26, b + 20, base - 42, b + 42, base - 42, b + 50, base - 26],
			{
				tone,
				fill: 0.25,
				width: 2,
				alpha
			}
		),
		[`${id}W1`]: circle(b + 14, base - 8, 8, { filled: true, tone: 'ink', alpha }),
		[`${id}W2`]: circle(b + CAR_L - 14, base - 8, 8, { filled: true, tone: 'ink', alpha })
	};
}

/** Two-headed dimension line from x1 to x2 at height y, labelled at its right end. */
function dim(id: string, x1: number, x2: number, y: number, label: string, tone: Tone = 'given') {
	const out: Entities = {
		[`${id}L`]: text(x2 + 10, y, label, { size: 16, anchor: 'start', tone })
	};
	if (x2 - x1 > 1) out[id] = segment(x1, y, x2, y, { width: 2, arrow: 'both', tone });
	return out;
}

// ── Two-lane road (steps 1–3 and 7) ─────────────────────────────────────────
const ROAD_TOP = 40;
const ROAD_BOT = 240;
const BASE_A = 112;
const BASE_B = 212;
const X10 = LINE + 10 * PX_M;
const X20 = LINE + 20 * PX_M;
const X40 = LINE + 40 * PX_M;

const road2 = (): Entities => ({
	road: rect(30, ROAD_TOP, 740, ROAD_BOT - ROAD_TOP, { tone: 'muted', fill: 0.12, width: 1.5 }),
	mid: segment(30, (ROAD_TOP + ROAD_BOT) / 2, 770, (ROAD_TOP + ROAD_BOT) / 2, {
		width: 2,
		dashed: true,
		tone: 'muted'
	}),
	line: segment(LINE, ROAD_TOP, LINE, ROAD_BOT, { width: 2.5, dashed: true, tone: 'error' }),
	lineL: text(LINE, ROAD_BOT + 18, 'brakes on', { size: 15, tone: 'error', bold: false })
});

/** Both cars at the line, with labels and braking distances (null = "?"). */
function twoCars(fast: number | null, extra: Entities = {}): Entities {
	return {
		...road2(),
		...car('carA', LINE, BASE_A, 'blue'),
		...car('carAG', X10, BASE_A, 'blue', 0.35),
		spA: text(LINE - 10, BASE_A - 54, speedLabel(10), { size: 16, anchor: 'end', tone: 'blue' }),
		...dim('dA', LINE, X10, BASE_A + 14, '10 m', 'blue'),
		...car('carB', LINE, BASE_B, 'accent'),
		...(fast === null ? {} : car('carBG', LINE + fast * PX_M, BASE_B, 'accent', 0.35)),
		spB: text(LINE - 10, BASE_B - 54, speedLabel(20), { size: 16, anchor: 'end', tone: 'accent' }),
		...(fast === null
			? { dBL: text(LINE + 12, BASE_B + 14, '? m', { size: 16, anchor: 'start', tone: 'unknown' }) }
			: dim('dB', LINE, LINE + fast * PX_M, BASE_B + 14, `${fast} m`, 'result')),
		...extra
	};
}

const met = (v: number | string, k: number | string, d: number | string) => ({
	v: typeof v === 'number' ? `${v} m/s` : v,
	ke: typeof k === 'number' ? `${fmt(k)} J` : k,
	brake: typeof d === 'number' ? `${Number(d.toFixed(1))} m` : d
});

function guess(revealed: boolean) {
	const extra: Entities = {
		q1: text(400, 310, 'Same car, same brakes', { size: 22, tone: 'muted' })
	};
	if (revealed) {
		extra.not20 = segment(X20, BASE_B - 40, X20, BASE_B + 4, {
			width: 2,
			dashed: true,
			tone: 'muted'
		});
		extra.not20L = text(X20, ROAD_BOT + 18, 'not 20 m', { size: 15, tone: 'muted', bold: false });
	}
	return {
		scene: { entities: twoCars(revealed ? 40 : null, extra) },
		metrics: met(20, '?', revealed ? 40 : '?')
	};
}

/** A backward braking arrow on a car at the line. */
const brakeArrow = (id: string, base: number): Entities => ({
	[id]: segment(LINE - CAR_L / 2, base - 17, LINE - CAR_L / 2 - 60, base - 17, {
		width: 4,
		arrow: 'end',
		tone: 'error'
	}),
	[`${id}L`]: text(LINE - CAR_L / 2 - 66, base - 17, '5000 N', {
		size: 15,
		anchor: 'end',
		tone: 'error'
	})
});

// ── Step 4: speeding up from rest ───────────────────────────────────────────
const derivation = (): Entities => ({
	road: rect(30, 110, 420, 140, { tone: 'muted', fill: 0.12, width: 1.5 }),
	line: segment(120, 110, 120, 250, { width: 2.5, dashed: true, tone: 'muted' }),
	lineL: text(120, 268, 'start', { size: 15, tone: 'muted', bold: false }),
	...car('carB', 120, 200, 'accent'),
	mL: text(78, 138, 'mass $m$', { size: 17, tone: 'accent' }),
	push: segment(120, 183, 180, 183, { width: 4, arrow: 'end', tone: 'accent' }),
	pushL: text(190, 183, '$F$', { size: 18, anchor: 'start', tone: 'accent' }),
	...car('carBG', 410, 200, 'accent', 0.35),
	vL: text(378, 138, 'speed $v$', { size: 17, tone: 'result' }),
	dB: segment(120, 216, 410, 216, { width: 2, arrow: 'both', tone: 'given' }),
	dBL: text(265, 236, '$s$', { size: 18, tone: 'given' }),
	units: text(
		240,
		330,
		'$\\text{kg} \\times (\\text{m/s})^2 = \\text{N} \\times \\text{m} = \\text{J}$',
		{
			size: 18,
			w: 420
		}
	),
	steps: panel(
		480,
		50,
		290,
		[
			'$W = F \\times s$',
			'$F = ma$',
			'$v^2 = 0 + 2as$, so $s = \\dfrac{v^2}{2a}$',
			'$W = ma \\times \\dfrac{v^2}{2a}$',
			'$W = \\tfrac12 mv^2$'
		],
		{ title: 'Speeding up from rest', size: 17, lineH: 40, highlight: 4 }
	)
});

// ── Steps 5, 6 and 9: one lane and the graph ────────────────────────────────
const BASE1 = 126;
const road1 = (): Entities => ({
	road: rect(30, 40, 740, 112, { tone: 'muted', fill: 0.12, width: 1.5 }),
	line: segment(LINE1, 40, LINE1, 152, { width: 2.5, dashed: true, tone: 'error' }),
	lineL: text(LINE1, 168, 'brakes on', { size: 15, tone: 'error', bold: false })
});

function oneCar(v: number): Entities {
	const d = brakeDist(v);
	return {
		...road1(),
		...car('carB', LINE1 + d * PX1, BASE1, 'accent'),
		spB: text(40, 60, `${v} m/s`, { size: 16, anchor: 'start', tone: 'accent' }),
		...dim('dB', LINE1, LINE1 + d * PX1, BASE1 + 13, `${Number(d.toFixed(1))} m`, 'result')
	};
}

const GF: Frame = { x: 90, y: 215, w: 300, h: 165, xmin: 0, xmax: 30, ymin: 0, ymax: 500 };
const curve = () => {
	const pts: number[] = [];
	for (let v = 0; v <= 30; v++) pts.push(v, ke(v) / 1000);
	return plot(GF, pts, { tone: 'accent', width: 3 });
};
const graph = (): Entities => ({
	graph: axes(GF, {
		xstep: 10,
		ystep: 100,
		xlabel: 'speed (m/s)',
		ylabel: 'kinetic energy (kJ)'
	}),
	curve: curve()
});

function explore(v: number) {
	const k = ke(v);
	const d = brakeDist(v);
	return {
		scene: {
			entities: {
				...oneCar(v),
				...graph(),
				p20: point(GF, v, k / 1000, { r: 7, tone: 'result' }),
				calc: panel(
					470,
					200,
					300,
					[
						`$v$ = ${speedLabel(v)}`,
						`$KE = \\tfrac12 \\times 1000 \\times ${v}^2$`,
						`$= ${kfmt(k)}$ J`,
						`braking: $${kfmt(k)} \\div 5000 = ${Number(d.toFixed(1))}$ m`
					],
					{ title: 'This speed', size: 16, lineH: 38, highlight: 2 }
				)
			}
		},
		metrics: met(v, k, d)
	};
}

// ── Step 7: at the 10 m mark ────────────────────────────────────────────────
const LEFT = ke(20) - ke(10); // 150 000 J
const V_LEFT = Math.sqrt((2 * LEFT) / MASS); // 17.3 m/s

// ── Step 8: a cricket ball ──────────────────────────────────────────────────
const BALL_M = 0.16;
const BALL_V = 30;
const BALL_KE = 0.5 * BALL_M * BALL_V * BALL_V; // 72 J

function cricket(revealed: boolean) {
	const lines = [
		'$m = 0.16$ kg',
		'$v = 30$ m/s',
		`$KE = \\tfrac12 mv^2 =$ ${revealed ? '' : '? J'}`
	];
	if (revealed) lines.push('$= \\tfrac12 \\times 0.16 \\times 900$', `$= ${BALL_KE}$ J`);
	return {
		scene: {
			entities: {
				pitch: rect(40, 260, 420, 40, { tone: 'teal', fill: 0.25, width: 1.5 }),
				bowler: counter(100, 220, { r: 40, style: 'person', tone: 'accent' }),
				ball: counter(250, 200, { r: 12, style: 'dot', tone: 'error' }),
				move: segment(270, 200, 400, 200, { width: 4, arrow: 'end', tone: 'accent' }),
				moveL: text(335, 176, '30 m/s', { size: 17, tone: 'accent' }),
				calc: panel(490, 110, 280, lines, {
					title: 'Kinetic energy',
					size: 18,
					lineH: 40,
					highlight: lines.length - 1
				})
			}
		},
		metrics: met(BALL_V, revealed ? `${BALL_KE} J` : '?', '—')
	};
}

const lesson: LessonInput = {
	id: 'kinetic-energy',
	title: 'Kinetic energy: why speed costs so much',
	summary:
		'Two identical cars brake hard, one going twice as fast as the other. Find out why it needs four times the road to stop, and where the formula for kinetic energy comes from.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['work', 'equations-of-motion'],
	metrics: [
		{ key: 'v', label: 'Speed' },
		{ key: 'ke', label: 'Kinetic energy' },
		{ key: 'brake', label: 'Braking distance' }
	],
	goals: [
		{ text: 'Explain how the brakes’ work measures kinetic energy', step: 3 },
		{ text: 'Get $KE = \\tfrac12 mv^2$ from work and $v^2 = u^2 + 2as$', step: 4 },
		{
			text: 'Explain why doubling the speed makes the energy and the braking distance four times as big',
			step: 6
		},
		{ text: 'Calculate kinetic energy in joules', step: 8 }
	],
	steps: [
		{
			short: 'Two cars brake',
			chapter: 'problem',
			title: 'Twice as fast: how much further to stop?',
			body: [
				'Two identical cars brake as hard as they can on a dry road. The first is going at 10 m/s (36 km/h). Once its brakes go on, it stops in 10 m.',
				'The second car is going twice as fast: 20 m/s (72 km/h). Its brakes are just as good. How far does it travel before it stops?'
			],
			changes: [
				'+ two-lane road with a “brakes on” line',
				'+ two cars, 10 m/s and 20 m/s',
				'+ the question'
			],
			metrics: met(20, '?', '?'),
			scene: {
				entities: twoCars(null, {
					q1: text(400, 310, 'Same car, same brakes.', { size: 22 }),
					q2: text(400, 350, 'Twice as fast: how far?', { size: 22, tone: 'unknown' })
				})
			}
		},
		{
			short: 'How far?',
			chapter: 'predict',
			title: 'Guess before you see it',
			body: [
				'The slow car needs 10 m to stop. The fast car goes twice as fast, with the same brakes. How far does it go once its brakes are on?'
			],
			revealBody: [
				'<b>40 m: four times as far.</b> Twice the speed needs four times the road. To see why, look at the energy the brakes have to take away.'
			],
			changes: [
				'~ question → “Same car, same brakes”',
				'~ (after you answer) + where the fast car stops: 40 m'
			],
			metrics: guess(false).metrics,
			predict: {
				question: 'The car at 20 m/s stops in…',
				choices: [
					{
						text: '20 m: twice as fast, twice as far',
						hint: 'That would be true if its energy only doubled. Does a car at twice the speed carry twice the energy, or more?'
					},
					{ text: '40 m', correct: true },
					{
						text: '10 m: same brakes, same distance',
						hint: 'The brakes push back just as hard, but the faster car has more energy for them to take away, so they need more road.'
					},
					{
						text: '30 m',
						hint: 'Close, but too short. Think about how much more energy the faster car carries.'
					}
				]
			},
			scene: guess(false).scene,
			live: ({ revealed }) => guess(revealed === true)
		},
		{
			short: 'Brakes do work',
			chapter: 'insight',
			title: 'The brakes’ work measures the energy',
			body: [
				'The brakes push back on each car with 5000 N, against the way it moves. Over the braking distance, that force does work: it takes energy out of the car’s <b>kinetic store</b> and puts it into the thermal stores of the brakes, which get hot.',
				`The car stops when its kinetic store is empty. So the brakes’ work tells you how much kinetic energy the car had: ${fmt(ke(10))} J at 10 m/s, and <b>${fmt(ke(20))} J</b> at 20 m/s. Twice the speed, four times the energy.`
			],
			callout: {
				kind: 'concept',
				text: '$1000\\ \\text{J}$ is one kilojoule, $1\\ \\text{kJ}$. So 50 000 J is 50 kJ.'
			},
			changes: ['− “not 20 m”', '+ 5000 N braking force on each car', '+ the brakes’ work'],
			metrics: met(20, ke(20), 40),
			scene: {
				entities: twoCars(40, {
					...brakeArrow('bA', BASE_A),
					...brakeArrow('bB', BASE_B),
					work: panel(
						130,
						268,
						540,
						[
							`Slow car: $5000\\ \\text{N} \\times 10\\ \\text{m} = ${kfmt(ke(10))}\\ \\text{J}$`,
							`Fast car: $5000\\ \\text{N} \\times 40\\ \\text{m} = ${kfmt(ke(20))}\\ \\text{J}$`
						],
						{ title: 'Work done by the brakes', size: 18, lineH: 40, highlight: 1 }
					)
				})
			}
		},
		{
			short: 'Deriving the formula',
			chapter: 'derive',
			title: 'Kinetic energy = $\\tfrac12 mv^2$',
			body: [
				'Run braking backwards. A steady force $F$ speeds a car of mass $m$ up from rest. After a distance $s$ it reaches speed $v$. The work the force did, $W = F \\times s$, is now in the car’s kinetic store.',
				'From Newton’s second law, $F = ma$. From the equation of motion $v^2 = u^2 + 2as$ with $u = 0$, $s = v^2 \\div 2a$. Multiply them: the $a$ cancels, and <b>$KE = \\tfrac12 mv^2$</b>.',
				'Check the units: $\\text{kg} \\times \\text{m}^2/\\text{s}^2$ is $(\\text{kg} \\times \\text{m/s}^2) \\times \\text{m}$, a newton times a metre, which is a joule. And the slow car: $\\tfrac12 \\times 1000 \\times 10^2 = 50\\,000\\ \\text{J}$ ✓.'
			],
			changes: ['− two-lane road', '+ one car speeding up from rest', '+ the derivation'],
			metrics: met(10, ke(10), 10),
			scene: { entities: derivation() }
		},
		{
			short: 'Speed it up',
			chapter: 'explore',
			title: 'Drag the speed and watch the energy',
			body: [
				'Drag the slider to change the car’s speed. The brakes stay the same: 5000 N.',
				'The graph is not a straight line. It curves upwards, faster and faster, because the speed is <b>squared</b>. Each extra 10 m/s costs more energy than the last, and the braking distance grows just as fast.'
			],
			changes: ['− derivation', '+ speed slider', '+ graph of kinetic energy against speed'],
			metrics: explore(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'v', label: 'Speed (m/s)', min: 0, max: 30, step: 1, value: 10 }]
			},
			scene: explore(10).scene,
			live: (vars) => explore(Number(vars.v))
		},
		{
			short: 'The square',
			chapter: 'insight',
			title: 'Double the speed, four times the energy',
			body: [
				'In $\\tfrac12 mv^2$ the speed is multiplied by itself. Double it and $v^2$ is $2 \\times 2 = 4$ times as big. Triple it and $v^2$ is $3 \\times 3 = 9$ times as big.',
				'The mass is not squared. A van with twice the mass of the car, at the same speed, has twice the energy. <b>Speed counts far more than mass.</b>'
			],
			callout: {
				kind: 'warn',
				text: 'Kinetic energy does not grow in step with speed. Going twice as fast gives the brakes four times as much energy to remove, so you need four times the braking distance.'
			},
			changes: ['− slider and car', '+ points at 10, 20, 30 m/s', '+ table of $v^2$ and energy'],
			metrics: met(20, ke(20), 40),
			scene: {
				entities: {
					...graph(),
					p10: point(GF, 10, ke(10) / 1000, { r: 7, tone: 'blue' }),
					p20: point(GF, 20, ke(20) / 1000, { r: 7, tone: 'result' }),
					p30: point(GF, 30, ke(30) / 1000, { r: 7, tone: 'error' }),
					squares: table(
						430,
						60,
						[
							['$v$', '$v^2$', '$KE$', 'braking'],
							...[10, 20, 30].map((v) => [
								`${v} m/s`,
								String(v * v),
								`${fmt(ke(v))} J`,
								`${brakeDist(v)} m`
							])
						],
						{ colW: [80, 60, 120, 80], rowH: 42, size: 16, header: true, highlightRow: 2 }
					),
					x2: text(600, 270, 'speed × 2 → energy × 4', { size: 19, tone: 'result' }),
					x3: text(600, 310, 'speed × 3 → energy × 9', { size: 19, tone: 'error' })
				}
			}
		},
		{
			short: 'Speed limits',
			chapter: 'insight',
			title: 'Why a few km/h matter',
			body: [
				`Over their first 10 m of braking, both cars lose the same ${fmt(ke(10))} J, because the brakes do the same work. The slow car has nothing left and stops.`,
				`The fast car still has ${fmt(LEFT)} J. That is a speed of about ${Math.round(V_LEFT)} m/s, or <b>${kmh(V_LEFT)} km/h</b>. If something is in the road 10 m ahead, one car stops in time and the other hits it at ${kmh(V_LEFT)} km/h.`
			],
			callout: {
				kind: 'tip',
				text: 'Real stopping distance also includes the thinking distance, covered before your foot reaches the brake. That part only doubles when speed doubles; the braking part grows four times.'
			},
			changes: ['− table and graph', '+ two cars at the 10 m mark', '+ energy left at 10 m'],
			metrics: met(Math.round(V_LEFT), LEFT, 40),
			scene: {
				entities: {
					...road2(),
					...car('carA', X10, BASE_A, 'blue'),
					stopA: text(X10 + 12, BASE_A - 20, 'stopped', {
						size: 16,
						anchor: 'start',
						tone: 'blue'
					}),
					...car('carB', X10, BASE_B, 'accent'),
					...car('carBG', X40, BASE_B, 'accent', 0.35),
					mark: segment(X10, ROAD_TOP, X10, ROAD_BOT, { width: 2, dashed: true, tone: 'ink' }),
					markL: text(X10, ROAD_BOT + 18, '10 m', { size: 15 }),
					still: text(
						X10 + 12,
						BASE_B - 20,
						`still ${Math.round(V_LEFT)} m/s (${kmh(V_LEFT)} km/h)`,
						{
							size: 16,
							anchor: 'start',
							tone: 'error'
						}
					),
					left: panel(
						130,
						270,
						540,
						[
							'slow car: 0 J left',
							`fast car: $${kfmt(ke(20))} - ${kfmt(ke(10))} = ${kfmt(LEFT)}$ J left`,
							`$\\tfrac12 \\times 1000 \\times v^2 = ${kfmt(LEFT)}$, so $v \\approx ${Math.round(V_LEFT)}$ m/s`
						],
						{ title: 'At the 10 m mark', size: 17, lineH: 36, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'A cricket ball',
			chapter: 'technique',
			title: 'The energy of a fast ball',
			body: [
				'A cricket ball has a mass of 0.16 kg. A fast bowler sends it down the pitch at 30 m/s (108 km/h). How much energy is in its kinetic store?'
			],
			revealBody: [
				'<b>72 J.</b> Square the speed first: $30^2 = 900$. Then $\\tfrac12 \\times 0.16 \\times 900 = 72\\ \\text{J}$. That is about the energy to lift a 7 kg bag of rice up 1 m, packed into a ball that fits in your hand.'
			],
			changes: [
				'− road and cars',
				'+ cricket ball at 30 m/s',
				'~ (after you answer) + the working'
			],
			metrics: cricket(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Kinetic energy of the ball: … J',
				answer: BALL_KE,
				tolerance: 0,
				hints: [
					{ values: [2.4], text: 'Remember to square the speed: $30^2 = 900$, not 30.' },
					{ values: [144], text: 'You forgot the $\\tfrac12$. Halve your answer.' },
					{
						values: [4.8],
						text: 'Use $\\tfrac12 mv^2$: halve the mass and multiply by the speed squared.'
					},
					{ values: [11.52], text: 'Square only the speed, not the mass.' }
				],
				otherHint: '$KE = \\tfrac12 \\times m \\times v^2 = \\tfrac12 \\times 0.16 \\times 30^2$.'
			},
			scene: cricket(false).scene,
			live: ({ revealed }) => cricket(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A moving thing has energy in its <b>kinetic store</b>: $KE = \\tfrac12 mv^2$, in joules.</li><li>It comes from work: $F \\times s$ with $F = ma$ and $v^2 = 2as$ gives $\\tfrac12 mv^2$.</li><li>Double the mass, double the energy. <b>Double the speed, four times the energy.</b></li><li>Brakes do work to remove kinetic energy, so the braking distance grows with speed squared.</li><li>That is why lower speed limits save lives.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: lifting something also stores energy. How much does a lift put into its gravitational store?'
			},
			changes: ['− cricket ball', '+ car on the road', '+ recap card'],
			metrics: met(20, ke(20), 40),
			scene: {
				entities: {
					...oneCar(20),
					rules: panel(
						130,
						200,
						540,
						[
							'$KE = \\tfrac12 mv^2$ (kg, m/s → J)',
							'Double the mass → double the energy',
							'Double the speed → four times the energy',
							'Braking distance grows with $v^2$',
							'Slower speeds save lives'
						],
						{ title: 'Rules', size: 17, lineH: 36 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A 1000 kg car moves at 10 m/s. What is its kinetic energy, in joules?',
			answer: 50000,
			unit: 'J',
			explain: '$KE = \\tfrac12 \\times 1000 \\times 10^2 = 50\\,000$ J.'
		},
		{
			kind: 'choice',
			question: 'A scooter’s speed goes from 20 km/h to 60 km/h. Its kinetic energy becomes…',
			choices: [
				{ text: '3 times bigger' },
				{ text: '6 times bigger' },
				{ text: '9 times bigger', correct: true },
				{ text: '27 times bigger' }
			],
			explain: 'Three times the speed gives $3^2 = 9$ times the energy.'
		}
	]
};

export default lesson;
