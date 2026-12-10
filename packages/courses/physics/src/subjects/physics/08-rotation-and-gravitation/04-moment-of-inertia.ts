import type { Entity } from '@dfs/engine';
import { angle, arc, circle, counter, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/04-moment-of-inertia.md
 * No physics kit yet: each rod is a segment on a counter axle with two
 * counter balls, turned together with `turn` + `origin`; shapes are circles
 * with 16 dots (d0–d15) that slide to show where the mass is. Top view,
 * 300 scene units per metre. Persistent ids: Arod/Ab0/Ab1/Aax/Atw (rod A,
 * also the single rod in steps 3–4), the same with B for rod B.
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const TAU = 2; // N·m from the motor
const M_BALL = 2; // kg, each ball
const RA = 0.25; // m, rod A
const RB = 0.5; // m, rod B
const inertia = (r: number) => 2 * M_BALL * r * r; // kg·m²
const alphaOf = (r: number) => TAU / inertia(r); // rad/s²
/** Angle turned from rest in the first 0.5 s, in degrees: ½αt². */
const turnedDeg = (r: number) => (0.5 * alphaOf(r) * 0.25 * 180) / Math.PI;
const f1 = (n: number) => n.toFixed(1);
const f2 = (n: number) => n.toFixed(2);

// ---- Layout ----
const PX = 300; // scene units per metre
const HALF = 0.5 * PX; // half the 1 m rod

/** A rod turning about its middle at (cx, cy), balls r metres out, turned by deg. */
function rod(p: string, cx: number, cy: number, r: number, deg = 0, twist = true): Entities {
	const turn = { turn: deg, origin: [cx, cy] as [number, number] };
	const out: Entities = {
		[`${p}rod`]: segment(cx - HALF, cy, cx + HALF, cy, { width: 6, tone: 'blue', ...turn }),
		[`${p}ax`]: counter(cx, cy, { r: 9, tone: 'muted' }),
		[`${p}b0`]: counter(cx - r * PX, cy, { r: 16, tone: 'accent', ...turn }),
		[`${p}b1`]: counter(cx + r * PX, cy, { r: 16, tone: 'accent', ...turn })
	};
	if (twist) out[`${p}tw`] = arc(cx, cy, 30, 215, 325, { arrow: true, tone: 'teal' });
	return out;
}

/** Dashed start line and the angle turned. */
const turnedMark = (p: string, cx: number, cy: number, deg: number): Entities => ({
	[`${p}S`]: segment(cx, cy, cx + HALF + 20, cy, { width: 2, dashed: true, tone: 'muted' }),
	[`${p}A`]: angle(cx, cy, 0, deg, { r: 52, tone: 'result' })
});

// ---- Steps 1–2: two rods ----
const AX = 200;
const BX = 600;
const RY = 170;

function twoRods(revealed: boolean, question: boolean): Entities {
	const dA = revealed ? turnedDeg(RA) : 0;
	const dB = revealed ? turnedDeg(RB) : 0;
	const out: Entities = {
		each: text(400, 34, `each ball ${M_BALL} kg`, { size: 16, tone: 'muted' }),
		...(revealed ? turnedMark('A', AX, RY, dA) : {}),
		...(revealed ? turnedMark('B', BX, RY, dB) : {}),
		...rod('A', AX, RY, RA, dA),
		...rod('B', BX, RY, RB, dB),
		Atl: text(AX + 14, RY + 62, `${TAU} N·m`, { size: 15, tone: 'teal' }),
		Btl: text(BX + 14, RY + 62, `${TAU} N·m`, { size: 15, tone: 'teal' }),
		Al: text(AX, 330, `A: balls ${RA} m out`, { size: 17 }),
		Bl: text(BX, 330, `B: balls ${RB} m out`, { size: 17 })
	};
	if (question) out.q = text(400, 400, 'Which spins up faster?', { size: 22 });
	if (revealed) {
		out.Ar1 = text(AX, 362, `turned ${Math.round(dA)}° in 0.5 s`, { size: 16, tone: 'result' });
		out.Ar2 = text(AX, 392, `after 1 s: ${Math.round(alphaOf(RA))} rad/s`, {
			size: 16,
			tone: 'result'
		});
		out.Br1 = text(BX, 362, `turned ${Math.round(dB)}° in 0.5 s`, { size: 16, tone: 'result' });
		out.Br2 = text(BX, 392, `after 1 s: ${Math.round(alphaOf(RB))} rad/s`, {
			size: 16,
			tone: 'result'
		});
	}
	return out;
}

// ---- Step 3: slide the balls ----
const SX = 250;
const SY = 210;

function slide(raw: number) {
	const r = Math.round(raw * 100) / 100;
	const deg = turnedDeg(r);
	return {
		scene: {
			entities: {
				...turnedMark('A', SX, SY, deg),
				...rod('A', SX, SY, r, deg),
				work: panel(
					470,
					150,
					300,
					[
						`Balls from the axle: ${f2(r)} m`,
						`Turns in 0.5 s: ${Math.round(deg)}°`,
						`Angular acceleration: ${f1(alphaOf(r))} rad/s²`
					],
					{ title: `Torque ${TAU} N·m`, lineH: 34, size: 17, highlight: 2 }
				)
			}
		},
		metrics: { tau: `${TAU} N·m`, mass: '4 kg', I: '?', alpha: `${f1(alphaOf(r))} rad/s²` }
	};
}

// ---- Step 4: why r squared ----
function whyR2(): Entities {
	const bx = SX + RB * PX; // 400
	return {
		...rod('A', SX, SY, RB, 0, false),
		path: arc(SX, SY, RB * PX, 8, 48, { dashed: true, tone: 'muted' }),
		pathL: text(342, 86, '$a = \\alpha r$', { size: 17, tone: 'muted', anchor: 'end' }),
		F: segment(bx, SY - 18, bx, SY - 90, { width: 3.5, arrow: 'end', tone: 'accent' }),
		FL: text(bx + 12, SY - 54, '$F$', { size: 18, tone: 'accent', anchor: 'start' }),
		dimR: segment(SX, SY + 36, bx, SY + 36, { width: 2, arrow: 'both', tone: 'muted' }),
		dimRL: text((SX + bx) / 2, SY + 60, `$r$ = ${RB} m`, { size: 16 }),
		work: panel(
			455,
			110,
			320,
			[
				'along its path: $a = \\alpha r$',
				'force needed: $F = ma = m\\alpha r$',
				'torque needed: $\\tau = F r = m r^2 \\alpha$',
				'two balls: $\\tau = (\\sum m r^2)\\,\\alpha$',
				'$I = \\sum m r^2$, so $\\tau = I\\alpha$'
			],
			{ title: 'One ball, mass $m$, at $r$', lineH: 36, size: 16, highlight: 4 }
		)
	};
}

// ---- Step 5: ring, disc or ball ----
type Shape = 'ring' | 'disc' | 'ball';
const M_SHAPE = 2; // kg
const R_SHAPE = 0.3; // m
const SHAPES: Record<Shape, { name: string; k: number; kTex: string; rings: [number, number][] }> =
	{
		ring: { name: 'Ring', k: 1, kTex: '', rings: [[148, 16]] },
		disc: {
			name: 'Disc',
			k: 0.5,
			kTex: '\\tfrac12',
			rings: [
				[48, 4],
				[95, 5],
				[136, 7]
			]
		},
		ball: {
			name: 'Solid ball',
			k: 0.4,
			kTex: '\\tfrac25',
			rings: [
				[40, 6],
				[85, 6],
				[128, 4]
			]
		}
	};
const CX5 = 250;
const CY5 = 215;

function shape(s: Shape) {
	const sh = SHAPES[s];
	const I = sh.k * M_SHAPE * R_SHAPE * R_SHAPE;
	const a = TAU / I;
	const ents: Entities = {
		outline: circle(CX5, CY5, R_SHAPE * 500, { tone: 'blue', filled: s !== 'ring' })
	};
	let i = 0;
	sh.rings.forEach(([r, n], j) => {
		for (let q = 0; q < n; q++) {
			const t = ((q + 0.5 * j) / n) * 2 * Math.PI;
			ents[`d${i++}`] = counter(CX5 + r * Math.cos(t), CY5 + r * Math.sin(t), {
				r: 7,
				tone: 'accent'
			});
		}
	});
	ents.axle = counter(CX5, CY5, { r: 5, tone: 'ink' });
	ents.cap = text(CX5, 405, `${M_SHAPE} kg, radius ${R_SHAPE} m`, { size: 16, tone: 'muted' });
	const k = sh.kTex ? `${sh.kTex} ` : '';
	const Is = s === 'ball' ? I.toFixed(3) : f2(I);
	ents.work = panel(
		460,
		150,
		310,
		[
			`${sh.name}: $I = ${k}MR^2$`,
			`$I = ${k}${s === 'ring' ? '' : '\\times '}${M_SHAPE} \\times ${R_SHAPE}^2 = ${Is}$ kg·m²`,
			`With ${TAU} N·m: $\\alpha$ = ${f1(a)} rad/s²`
		],
		{ lineH: 40, size: 17, highlight: 1 }
	);
	return {
		scene: { entities: ents },
		metrics: {
			tau: `${TAU} N·m`,
			mass: `${M_SHAPE} kg`,
			I: `${Is} kg·m²`,
			alpha: `${f1(a)} rad/s²`
		}
	};
}

// ---- Step 6: change the axle ----
function axles(): Entities {
	const cy = 180;
	const lx = 200;
	const ex = 455; // axle at the end
	return {
		...rod('A', lx, cy, RB),
		Rrod: segment(ex, cy, ex + 2 * HALF, cy, { width: 6, tone: 'blue' }),
		Rax: counter(ex, cy, { r: 9, tone: 'muted' }),
		Rb0: counter(ex, cy, { r: 16, tone: 'accent' }),
		Rb1: counter(ex + 2 * HALF, cy, { r: 16, tone: 'accent' }),
		Rtw: arc(ex, cy, 30, 215, 325, { arrow: true, tone: 'teal' }),
		Lt: text(lx, 265, 'about the middle', { size: 17 }),
		Lf: text(lx, 300, `$2 \\times 0.5^2 + 2 \\times 0.5^2 = 1.0$ kg·m²`, { size: 16 }),
		Rt: text(605, 265, 'about one end', { size: 17 }),
		Rf: text(605, 300, `$2 \\times 0^2 + 2 \\times 1^2 = 2.0$ kg·m²`, { size: 16 }),
		same: text(400, 385, `Same ${TAU} N·m: 2 rad/s² and 1 rad/s²`, { size: 19, tone: 'result' })
	};
}

// ---- Step 7: a potter's wheel ----
const WHEEL_M = 20; // kg
const WHEEL_R = 0.3; // m
const PUSH = 15; // N at the rim
const WHEEL_I = 0.5 * WHEEL_M * WHEEL_R * WHEEL_R; // 0.9 kg·m²
const WHEEL_TAU = PUSH * WHEEL_R; // 4.5 N·m
const WHEEL_A = Math.round(WHEEL_TAU / WHEEL_I); // 5 rad/s²
const OMEGA2 = WHEEL_A * 2; // rad/s after 2 s

function potter(): Entities {
	const cx = 230;
	const cy = 230;
	const R = 150;
	return {
		wheel: circle(cx, cy, R, { tone: 'muted', filled: true }),
		radius: segment(cx, cy, cx + R, cy, { width: 2, tone: 'ink' }),
		radiusL: text(cx + 92, cy + 22, `${WHEEL_R} m`, { size: 15 }),
		clay: counter(cx, cy, { r: 26, tone: 'accent' }),
		push: segment(cx + R, cy, cx + R, cy - 75, { width: 3.5, arrow: 'end', tone: 'accent' }),
		pushL: text(cx + R + 12, cy - 40, `${PUSH} N`, { size: 16, tone: 'accent', anchor: 'start' }),
		spin: arc(cx, cy, R + 22, 100, 160, { arrow: true, tone: 'teal' }),
		cap: text(cx, 410, `stone disc, ${WHEEL_M} kg`, { size: 16, tone: 'muted' }),
		work: panel(
			440,
			100,
			335,
			[
				`$I = \\tfrac12 \\times ${WHEEL_M} \\times ${WHEEL_R}^2 = ${f1(WHEEL_I)}$ kg·m²`,
				`$\\tau = F r = ${PUSH} \\times ${WHEEL_R} = ${f1(WHEEL_TAU)}$ N·m`,
				`$\\alpha = \\tau \\div I = ${f1(WHEEL_TAU)} \\div ${f1(WHEEL_I)} = ${WHEEL_A}$ rad/s²`,
				`after 2 s: $\\omega = ${WHEEL_A} \\times 2 = ${OMEGA2}$ rad/s`,
				`≈ ${f1(OMEGA2 / (2 * Math.PI))} turns each second`
			],
			{ title: 'Potter’s wheel', lineH: 40, size: 16, highlight: 4 }
		)
	};
}

// ---- Step 8: recap ----
function recap(): Entities {
	const cy = 110;
	return {
		...rod('A', AX, cy, RA, 0, false),
		...rod('B', BX, cy, RB, 0, false),
		Al: text(AX, 165, `A: ${Math.round(alphaOf(RA))} rad/s²`, { size: 17, tone: 'result' }),
		Bl: text(BX, 165, `B: ${Math.round(alphaOf(RB))} rad/s²`, { size: 17, tone: 'result' }),
		rules: panel(
			150,
			205,
			500,
			[
				'$I = \\sum m r^2$, in kg·m²',
				'$\\tau = I\\alpha$ (like $F = ma$)',
				'Ring $MR^2$, disc $\\tfrac12 MR^2$, ball $\\tfrac25 MR^2$',
				'$I$ depends on the axis'
			],
			{ title: 'Rules', lineH: 38, size: 17 }
		)
	};
}

const base = { tau: `${TAU} N·m`, mass: '4 kg' };

const lesson: LessonInput = {
	id: 'moment-of-inertia',
	title: 'Moment of inertia: why mass far out is harder to spin',
	summary:
		'Two rods carry the same two 2 kg balls and get the same twist. Why does one spin up four times faster than the other?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['rotational-motion', 'torque'],
	metrics: [
		{ key: 'tau', label: 'Torque' },
		{ key: 'mass', label: 'Mass' },
		{ key: 'I', label: 'Moment of inertia' },
		{ key: 'alpha', label: 'Angular acceleration' }
	],
	goals: [
		{ text: 'See that the same mass, placed farther from the axle, is harder to spin up', step: 2 },
		{ text: 'See that twice the distance gives a quarter of the angular acceleration', step: 3 },
		{ text: 'Derive $I = \\sum m r^2$ and $\\tau = I\\alpha$', step: 4 },
		{ text: 'Compare a ring, a disc and a ball, and see that $I$ depends on the axis', step: 6 },
		{ text: 'Use $\\tau = I\\alpha$ to find how fast a potter’s wheel spins up', step: 7 }
	],
	steps: [
		{
			short: 'Same balls, same twist',
			chapter: 'problem',
			title: 'Which rod spins up faster?',
			body: [
				'Two light rods turn on axles at their middles. Each carries the same two 2 kg balls, so each has <b>4 kg</b> to spin. On rod A the balls sit 0.25 m from the axle; on rod B they sit at the ends, 0.5 m out.',
				'A small motor gives each axle the same steady twist: a torque of 2 N·m. Ignore friction and the rods’ own mass.'
			],
			callout: {
				kind: 'concept',
				text: 'Recall: angular acceleration, $\\alpha$ (alpha), is how fast the spin rate grows: how many rad/s it gains each second. Its unit is rad/s².'
			},
			changes: [
				'+ two rods, seen from above',
				'+ two 2 kg balls on each',
				'+ the same 2 N·m twist on each'
			],
			metrics: { ...base, I: '?', alpha: '?' },
			scene: { entities: twoRods(false, true) }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Same mass, same twist: same spin?',
			body: ['Both rods start at rest and get the same 2 N·m. Which spins up faster?'],
			revealBody: [
				'<b>Rod A, four times faster.</b> In the first half second it turns 57°; rod B turns only 14°. After 1 s, A spins at 8 rad/s and B at 2 rad/s.',
				'Same mass, same twist, yet B is four times harder to spin up. For turning, it matters <b>where</b> the mass is, not only how much there is.'
			],
			changes: ['− the question', '~ (after you answer) both rods turn for 0.5 s'],
			metrics: { ...base, I: '?', alpha: '?' },
			predict: {
				question: 'Which rod spins up faster?',
				choices: [
					{
						text: 'both the same: they have the same mass',
						hint: 'The mass is the same, but in B it sits farther from the axle. For turning, that matters.'
					},
					{
						text: 'rod B: balls far out act like longer levers',
						hint: 'A longer lever helps the force that twists. Here the twist is the same 2 N·m. Balls far out have farther to go each turn.'
					},
					{ text: 'rod A, with the balls near the axle', correct: true }
				]
			},
			scene: { entities: twoRods(false, false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: twoRods(true, false) },
							metrics: { ...base, I: '?', alpha: 'A 8, B 2 rad/s²' }
						}
					: {}
		},
		{
			short: 'Slide the balls',
			chapter: 'explore',
			title: 'Twice as far out, four times harder',
			body: [
				'Drag the slider to move both balls along the rod. The torque stays 2 N·m.',
				'At 0.25 m the rod gains 8 rad/s every second; at 0.5 m, only 2. <b>Twice the distance, a quarter of the angular acceleration.</b> At 0.1 m it nearly makes a full turn in the first half second.'
			],
			changes: ['− rod A', '~ one rod, balls at the slider’s distance', '+ distance slider'],
			metrics: slide(RA).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'r', label: 'Balls from the axle (m)', min: 0.1, max: 0.5, step: 0.05, value: RA }
				]
			},
			scene: slide(RA).scene,
			live: (v) => slide(Number(v.r))
		},
		{
			short: 'Why r squared',
			chapter: 'derive',
			title: '$\\tau = I\\alpha$, with $I = \\sum m r^2$',
			body: [
				'Each ball moves round a circle. If the spin rate gains $\\alpha$ each second, the ball’s speed gains $\\alpha r$ (from $v = \\omega r$). Twice as far out, it must speed up twice as much, so it needs twice the force: $F = m\\alpha r$.',
				'That force acts at distance $r$, so its torque is $F r = m r^2 \\alpha$. <b>One $r$ for the extra speed, one for the lever.</b> Add up every ball and $\\tau = I\\alpha$, where $I = \\sum m r^2$ is the <b>moment of inertia</b>, in kg·m².',
				'Rod A: $I = 2 \\times 2 \\times 0.25^2 = 0.25$ kg·m², $\\alpha = 2 \\div 0.25 = 8$ rad/s². Rod B: $I = 1.0$, $\\alpha = 2$ rad/s².'
			],
			callout: {
				kind: 'insight',
				text: '$\\tau = I\\alpha$ is $F = ma$ for turning: torque in place of force, angular acceleration in place of acceleration, moment of inertia in place of mass.'
			},
			changes: [
				'− distance slider',
				'+ force on one ball and its path',
				'+ working: $I = \\sum m r^2$'
			],
			metrics: {
				...base,
				I: `${f1(inertia(RB))} kg·m²`,
				alpha: `${f1(alphaOf(RB))} rad/s²`
			},
			scene: { entities: whyR2() }
		},
		{
			short: 'Ring, disc or ball',
			chapter: 'explore',
			title: 'Same mass, different shapes',
			body: [
				'Each shape has mass 2 kg and radius 0.3 m, spinning about an axle through its centre. Switch between them.',
				'In a ring every bit of mass is at the rim, so $I = MR^2$. A disc has much of its mass nearer the middle: adding up $m r^2$ for all its bits (a job for calculus) gives $I = \\tfrac12 MR^2$, half as much. A solid ball has even more mass near the axle: $I = \\tfrac25 MR^2$.'
			],
			callout: {
				kind: 'concept',
				text: 'Moment of inertia measures how the mass is spread out around the axis, not only how much mass there is.'
			},
			changes: ['− the rod', '+ ring, disc or ball, 2 kg', '+ toggle'],
			metrics: shape('ring').metrics,
			interact: {
				kind: 'toggle',
				key: 'shape',
				label: 'Shape',
				value: 'ring',
				options: [
					{ value: 'ring', label: 'ring' },
					{ value: 'disc', label: 'disc' },
					{ value: 'ball', label: 'solid ball' }
				]
			},
			scene: shape('ring').scene,
			live: (v) => {
				const s = String(v.shape);
				return shape(s === 'disc' || s === 'ball' ? s : 'ring');
			}
		},
		{
			short: 'Which axle?',
			chapter: 'insight',
			title: 'Change the axle, change $I$',
			body: [
				'Take rod B and move the axle to one end. The ball at the axle now has $r = 0$ and adds nothing; the other is 1 m out and adds $2 \\times 1^2 = 2$ kg·m².',
				'About its middle the rod has $I = 1.0$ kg·m²; about one end, <b>2.0 kg·m²</b>. The same 2 N·m now gives only 1 rad/s².'
			],
			callout: {
				kind: 'warn',
				text: 'An object doesn’t have one moment of inertia, the way it has one mass. $I$ depends on the axis it turns about, so always say which axis.'
			},
			changes: ['− shapes', '+ rod B about its middle', '+ rod B about one end'],
			metrics: { ...base, I: '2.0 kg·m² (one end)', alpha: '1.0 rad/s²' },
			scene: { entities: axles() }
		},
		{
			short: 'A potter’s wheel',
			chapter: 'technique',
			title: 'How fast does the potter’s wheel spin up?',
			body: [
				'A potter’s wheel is a solid stone disc of 20 kg and radius 0.3 m. The potter pushes its rim with 15 N, along the edge. Ignore friction.',
				'Its moment of inertia is $\\tfrac12 MR^2 = 0.9$ kg·m². The push gives $\\tau = 15 \\times 0.3 = 4.5$ N·m, so $\\alpha = 4.5 \\div 0.9 = 5$ rad/s². The spin rate grows by 5 rad/s every second: after 2 s it is <b>10 rad/s</b>, about 95 turns a minute.'
			],
			callout: {
				kind: 'tip',
				text: 'Units check: N·m ÷ kg·m² = (kg·m/s²)·m ÷ (kg·m²) = 1/s², which is rad/s² (a radian has no real unit).'
			},
			changes: ['− rods', '+ potter’s wheel with a 15 N push', '+ working'],
			metrics: {
				tau: `${f1(WHEEL_TAU)} N·m`,
				mass: `${WHEEL_M} kg`,
				I: `${f1(WHEEL_I)} kg·m²`,
				alpha: `${WHEEL_A} rad/s²`
			},
			scene: { entities: potter() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>For turning, <b>where</b> the mass is matters, not only how much.</li><li>Moment of inertia: $I = \\sum m r^2$, in kg·m². Twice as far out, four times the $I$.</li><li>Turning version of $F = ma$: $\\tau = I\\alpha$.</li><li>Ring $MR^2$, disc $\\tfrac12 MR^2$, solid ball $\\tfrac25 MR^2$, each about its centre.</li><li>$I$ depends on the axis: rod B has 1.0 kg·m² about its middle, 2.0 about one end.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens when a spinning thing pulls its mass inwards? The spinning skater.'
			},
			changes: ['− potter’s wheel', '+ rods A and B', '+ recap card'],
			metrics: { ...base, I: '0.25 and 1.0 kg·m²', alpha: '8 and 2 rad/s²' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A ring, a disc and a solid ball all have the same mass and radius. Which is the hardest to spin up about its centre?',
			choices: [
				{ text: 'the ring', correct: true },
				{ text: 'the disc' },
				{ text: 'the solid ball' },
				{ text: 'they are all the same, since the mass is the same' }
			],
			explain:
				'The ring has all its mass at the rim, so its $I = MR^2$ is the biggest (disc $\\tfrac12 MR^2$, ball $\\tfrac25 MR^2$).'
		},
		{
			kind: 'number',
			question:
				'Two 1 kg balls sit 0.5 m either side of an axle on a light rod. A torque of 1 N·m acts. What is the angular acceleration?',
			answer: 2,
			unit: 'rad/s²',
			explain:
				'$I = 2 \\times 1 \\times 0.5^2 = 0.5$ kg·m², so $\\alpha = \\tau \\div I = 1 \\div 0.5 = 2$ rad/s².'
		}
	]
};

export default lesson;
