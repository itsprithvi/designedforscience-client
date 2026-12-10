import type { Entity } from '@dfs/engine';
import {
	angle,
	arc,
	circle,
	counter,
	panel,
	segment,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-vectors-and-2d-motion/05-circular-motion.md
 * No physics kit yet: the merry-go-round is a filled circle with spokes that
 * turn about the centre (`turn` + `origin`), the riders are lettered
 * counters, and velocities are vectors on the scene-unit frame S. Top view,
 * 60 scene units per metre, centre (220, 230), angles anticlockwise from the
 * right. Persistent ids: disc, sp0–sp3, pole, anu, dev, arcA/arcD, ball.
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const T = 6; // s per turn
const RA = 1; // m, Anu
const RD = 3; // m, Dev
const OMEGA = (2 * Math.PI) / T; // 1.047 rad/s
const VA = OMEGA * RA; // 1.05 m/s
const VD = OMEGA * RD; // 3.14 m/s
const ACC = (VD * VD) / RD; // 3.29 m/s²
const rad = (d: number) => (d * Math.PI) / 180;
const ONE_RAD = 180 / Math.PI; // 57.3°
const f2 = (n: number) => n.toFixed(2);
const W = `${f2(OMEGA)} rad/s`;
const SA = `${f2(VA)} m/s`;
const SD = `${f2(VD)} m/s`;
const AD = `${f2(ACC)} m/s²`;

// ---- Layout ----
const CX = 220;
const CY = 230;
const PX = 60; // scene units per metre
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };
const pos = (r: number, deg: number): [number, number] => [
	CX + r * PX * Math.cos(rad(deg)),
	CY - r * PX * Math.sin(rad(deg))
];

/** Disc, spokes (turned by `deg`), pole and both riders at angle `deg`. */
function ride(deg: number): Entities {
	const out: Entities = {
		disc: circle(CX, CY, 190, { tone: 'muted', filled: true })
	};
	[45, 135, 225, 315].forEach((a, i) => {
		const [x, y] = pos(185 / PX, a);
		out[`sp${i}`] = segment(CX, CY, x, y, {
			width: 2,
			tone: 'muted',
			turn: deg,
			origin: [CX, CY]
		});
	});
	const [ax, ay] = pos(RA, deg);
	const [dx, dy] = pos(RD, deg);
	out.pole = counter(CX, CY, { r: 8, tone: 'muted' });
	out.anu = counter(ax, ay, { r: 13, tone: 'blue', text: 'A' });
	out.dev = counter(dx, dy, { r: 13, tone: 'teal', text: 'D' });
	return out;
}

const labels = (): Entities => ({
	anuL: text(280, 262, 'Anu, 1 m', { size: 15, tone: 'blue' }),
	devL: text(400, 262, 'Dev, 3 m', { size: 15, tone: 'teal' }),
	spin: arc(CX, CY, 205, 100, 140, { arrow: true, tone: 'muted' })
});

// ---- Step 2: the guess ----
function guess(revealed: boolean): Entities {
	const out: Entities = { ...ride(0), ...labels() };
	out.q1 = text(610, 120, `One turn every ${T} s`, { size: 20 });
	if (revealed) {
		out.pathA = circle(CX, CY, RA * PX, { tone: 'blue', dashed: true });
		out.pathD = circle(CX, CY, RD * PX, { tone: 'teal', dashed: true });
		out.qA = text(610, 230, `Anu: ${f2(2 * Math.PI * RA)} m per turn → ${SA}`, {
			size: 17,
			tone: 'result'
		});
		out.qD = text(610, 280, `Dev: ${f2(2 * Math.PI * RD)} m per turn → ${SD}`, {
			size: 17,
			tone: 'result'
		});
	} else {
		out.qA = text(610, 230, 'Anu: ? m/s', { size: 20, tone: 'unknown' });
		out.qD = text(610, 280, 'Dev: ? m/s', { size: 20, tone: 'unknown' });
	}
	return out;
}

/** The ride turned by `deg`, with the start line, angle mark and arcs so far. */
function turned(deg: number): Entities {
	const out: Entities = {
		...ride(deg),
		start: segment(CX, CY, CX + 190, CY, { width: 2, dashed: true, tone: 'muted' })
	};
	const [lx, ly] = pos(RD + 0.15, deg);
	out.line = segment(CX, CY, lx, ly, { width: 2, tone: 'ink' });
	if (deg >= 360 - 1e-9) {
		out.fullA = circle(CX, CY, RA * PX, { tone: 'blue', dashed: true });
		out.fullD = circle(CX, CY, RD * PX, { tone: 'teal', dashed: true });
	} else if (deg > 0) {
		out.arcA = arc(CX, CY, RA * PX, 0, deg, { tone: 'blue' });
		out.arcD = arc(CX, CY, RD * PX, 0, deg, { tone: 'teal' });
		out.ang = angle(CX, CY, 0, deg, { r: 28, tone: 'accent' });
	}
	// Keep the riders on top of the line and arcs.
	const { anu, dev } = out;
	delete out.anu;
	delete out.dev;
	out.anu = anu!;
	out.dev = dev!;
	return out;
}

// ---- Step 3: watch it turn ----
function turning(tRaw: number) {
	const t = Math.round(tRaw);
	const deg = (360 * t) / T;
	const th = rad(deg);
	return {
		scene: {
			entities: {
				...turned(deg),
				work: panel(
					470,
					120,
					300,
					[`Both turned: ${deg}°`, `Anu’s arc: ${f2(RA * th)} m`, `Dev’s arc: ${f2(RD * th)} m`],
					{ title: `After ${t} s`, size: 18, highlight: 2 }
				)
			}
		},
		metrics: { w: '?', vA: SA, vD: SD, a: '?' }
	};
}

/** Arc-length labels for the ride at `deg`. */
const arcLabels = (deg: number, a: string, d: string): Entities => {
	const [ax, ay] = pos(1.45, deg / 2);
	const [dx, dy] = pos(3.6, deg / 2);
	return {
		arcAL: text(ax, ay, a, { size: 15, tone: 'blue' }),
		arcDL: text(dx, dy, d, { size: 15, tone: 'teal' })
	};
};

// ---- Step 6: the ball on a string ----
const RB = 150; // scene units, 2.5 m
function sling(revealed: boolean): Entities {
	const bx = CX + RB;
	const out: Entities = {
		bPath: circle(CX, CY, RB, { tone: 'muted', dashed: true }),
		hand: counter(CX, CY, { r: 10, tone: 'muted' }),
		pA: arc(CX, CY, RB, 4, 70, { dashed: true, tone: 'muted', alpha: revealed ? 0.3 : 1 }),
		pAL: text(273, 68, 'A', { size: 18, alpha: revealed ? 0.3 : 1 }),
		pB: segment(bx + 14, CY, 520, CY, {
			width: 2.5,
			dashed: !revealed,
			tone: 'muted',
			alpha: revealed ? 0.3 : 1
		}),
		pBL: text(538, CY, 'B', { size: 18, alpha: revealed ? 0.3 : 1 }),
		pC: segment(bx, CY - 14, bx, 50, {
			width: revealed ? 3 : 2.5,
			dashed: !revealed,
			tone: revealed ? 'result' : 'muted'
		}),
		pCL: text(bx, 34, 'C', { size: 18, tone: revealed ? 'result' : 'ink' })
	};
	if (revealed) {
		out.ball = counter(bx, 100, { r: 10, tone: 'accent' });
		out.snapL = text(bx + 20, 100, 'along the tangent', {
			size: 16,
			tone: 'result',
			anchor: 'start'
		});
	} else {
		out.string = segment(CX, CY, bx - 10, CY, { width: 2, tone: 'ink' });
		out.ball = counter(bx, CY, { r: 10, tone: 'accent' });
		out.snapL = text(bx + 6, CY + 28, 'snaps here', { size: 15, anchor: 'start' });
	}
	return out;
}

// ---- Step 7: velocity keeps turning ----
const VS = 25; // scene units per m/s
/** Dev's velocity arrow at angle `deg` (tangent, anticlockwise). */
const devVel = (deg: number, o: Parameters<typeof vector>[3] = {}) => {
	const [x, y] = pos(RD, deg);
	return vector(S, [x, y], [x - VD * VS * Math.sin(rad(deg)), y - VD * VS * Math.cos(rad(deg))], {
		tone: 'teal',
		...o
	});
};
const signed = (n: number) => {
	const r = Math.round(n * 100) / 100;
	return r === 0 ? '0.00' : r > 0 ? `+${r.toFixed(2)}` : `-${(-r).toFixed(2)}`;
};

function velocityStep(degRaw: number) {
	const deg = Math.round(degRaw / 30) * 30;
	const out: Entities = { ...ride(deg) };
	[0, 90, 180, 270].forEach((g, i) => {
		out[`gv${i}`] = devVel(g, { ghost: true });
	});
	out.vD = devVel(deg, { components: true, width: 4 });
	out.kx = segment(470, 400, 510, 400, { width: 2, arrow: 'end', tone: 'muted' });
	out.kxL = text(522, 400, '$x$', { size: 16, anchor: 'start' });
	out.ky = segment(470, 400, 470, 360, { width: 2, arrow: 'end', tone: 'muted' });
	out.kyL = text(470, 346, '$y$', { size: 16 });
	out.work = panel(
		520,
		120,
		255,
		[
			`speed: ${SD}`,
			`$v_x = ${signed(-VD * Math.sin(rad(deg)))}$ m/s`,
			`$v_y = ${signed(VD * Math.cos(rad(deg)))}$ m/s`
		],
		{ title: `Dev at ${deg}°`, size: 18, highlight: 2 }
	);
	return { scene: { entities: out } };
}

// ---- Step 8: towards the centre ----
const TV = 40; // scene units per m/s in the velocity triangle
const TAIL: [number, number] = [740, 120];
const tri = (deg: number): [number, number] => [
	TAIL[0] - VD * TV * Math.sin(rad(deg)),
	TAIL[1] - VD * TV * Math.cos(rad(deg))
];

/** Dev at 90° with his velocity and acceleration (steps 8 and 9). */
function devAtTop(): Entities {
	const [dx, dy] = pos(RD, 90);
	return {
		...ride(90),
		vD: devVel(90, { width: 3, label: '$v_2$' }),
		acc: vector(S, [dx, dy + 16], [dx, dy + 16 + ACC * 18], {
			tone: 'result',
			width: 4,
			label: '$a$'
		})
	};
}

function centripetal(): Entities {
	const [gx, gy] = pos(RD, 60);
	const v1 = tri(60);
	const v2 = tri(90);
	return {
		devG: counter(gx, gy, { r: 13, tone: 'teal', text: 'D', alpha: 0.35 }),
		vG: devVel(60, { width: 3, alpha: 0.5, label: '$v_1$', labelSide: 'right' }),
		...devAtTop(),
		triT: text(600, 30, 'Velocities, tip to tail', { size: 16 }),
		t1: vector(S, TAIL, v1, { tone: 'teal', label: '$v_1$', labelSide: 'right' }),
		t2: vector(S, TAIL, v2, { tone: 'teal', label: '$v_2$' }),
		tD: vector(S, v1, v2, { tone: 'result', width: 4, label: '$\\Delta v$' }),
		work: panel(
			440,
			170,
			335,
			[
				'$v$ turns by $\\Delta\\theta$, like the radius',
				'$\\Delta v \\approx v\\,\\Delta\\theta$',
				'$a = \\dfrac{\\Delta v}{\\Delta t} = v\\omega = \\omega^2 r = \\dfrac{v^2}{r}$',
				`Dev: $\\dfrac{${f2(VD)}^2}{${RD}} = ${f2(ACC)}\\ \\text{m/s}^2$`
			],
			{ title: 'Centripetal acceleration', size: 17, highlight: 3 }
		)
	};
}

const BEFORE = { w: '?', vA: '?', vD: '?', a: '?' };
const SPEEDS = { w: '?', vA: SA, vD: SD, a: '?' };
const WITH_W = { w: W, vA: SA, vD: SD, a: '?' };
const ALL = { w: W, vA: SA, vD: SD, a: AD };

const lesson: LessonInput = {
	id: 'circular-motion',
	title: 'Moving in a circle: angular speed',
	summary:
		'Anu and Dev ride the same merry-go-round, turning together. Why is Dev moving three times as fast?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['resolving-vectors', 'velocity'],
	metrics: [
		{ key: 'w', label: 'Angular speed' },
		{ key: 'vA', label: 'Anu’s speed' },
		{ key: 'vD', label: 'Dev’s speed' },
		{ key: 'a', label: 'Dev’s acceleration' }
	],
	goals: [
		{ text: 'See that riders turning together can move at different speeds', step: 2 },
		{ text: 'Measure angles in radians: angle = arc ÷ radius', step: 4 },
		{ text: 'Find the angular speed $\\omega$ and use $v = \\omega r$', step: 5 },
		{ text: 'See that an object leaving a circle flies off along the tangent', step: 6 },
		{
			text: 'Explain why steady motion in a circle is accelerated, towards the centre, with $a = v^2/r$',
			step: 8
		}
	],
	steps: [
		{
			short: 'Two riders',
			chapter: 'problem',
			title: 'Who is moving faster?',
			body: [
				'Anu and Dev ride a merry-go-round at the village fair. Anu sits 1 m from the centre; Dev stands near the edge, 3 m out. The ride turns once every <b>6 s</b>.',
				'They always stay in line with the centre. So are they moving at the same speed?'
			],
			callout: {
				kind: 'concept',
				text: 'We look down from above and treat each rider as a dot. The ride turns at a steady rate.'
			},
			changes: ['+ merry-go-round, seen from above', '+ Anu at 1 m, Dev at 3 m', '+ the question'],
			metrics: BEFORE,
			scene: {
				entities: {
					...guess(false),
					q2: text(610, 175, 'Who is moving faster?', { size: 20 })
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Who covers more ground?',
			body: ['Both riders go round once every 6 s. Who is moving faster?'],
			revealBody: [
				'In 6 s Anu goes once round a circle of radius 1 m: $2\\pi \\times 1 = 6.28$ m, so 1.05 m/s. Dev’s circle is 3 times as big: 18.85 m, so 3.14 m/s. <b>Dev moves 3 times as fast</b>, though they turn together.'
			],
			changes: ['− “Who is moving faster?”', '~ (after you answer) both paths and both speeds'],
			metrics: BEFORE,
			predict: {
				question: 'Who is moving faster?',
				choices: [
					{
						text: 'Neither: they go round together',
						hint: 'They do turn together, once every 6 s. But Dev’s circle is much bigger, so he covers more ground in the same 6 s.'
					},
					{
						text: 'Anu: she is nearer the middle',
						hint: 'Anu’s circle is the small one. She covers less ground in each turn.'
					},
					{ text: 'Dev: his circle is bigger', correct: true }
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: guess(true) }, metrics: SPEEDS } : {}
		},
		{
			short: 'Watch it turn',
			chapter: 'explore',
			title: 'Same angle, different distance',
			body: [
				'Drag the slider to let the ride turn. Every second, both riders turn through the same angle, <b>60°</b>. That angle is what they share.',
				'The distance along the arc is different: Dev’s arc is always 3 times as long as Anu’s, because his radius is 3 times as big.'
			],
			changes: ['− labels and paths', '+ the ride turns, with arcs and the angle', '+ time slider'],
			metrics: SPEEDS,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 6, step: 1, value: 2 }]
			},
			scene: turning(2).scene,
			live: (v) => turning(Number(v.t))
		},
		{
			short: 'Radians',
			chapter: 'derive',
			title: 'Measure the angle with the arc',
			body: [
				'Physicists measure turning in <b>radians</b>: angle = arc length ÷ radius. When the arc is as long as the radius, the angle is 1 radian, about 57.3°. Here Dev’s arc is 3 m on a 3 m radius, and Anu’s is 1 m on 1 m: both 1 rad.',
				'A full turn is the whole circle, $2\\pi r$, divided by $r$: $2\\pi$ rad ≈ 6.28 rad = 360°. Turn it round: arc $s = r\\theta$.'
			],
			changes: [
				'− time slider',
				'~ ride turned to 1 rad',
				'+ arc and radius lengths',
				'+ radians working'
			],
			metrics: SPEEDS,
			scene: {
				entities: {
					...turned(ONE_RAD),
					...arcLabels(ONE_RAD, '1 m', '3 m'),
					radL: text(370, 250, '3 m', { size: 15 }),
					work: panel(
						455,
						50,
						320,
						[
							'angle (rad) = arc ÷ radius',
							'Dev: $3\\ \\text{m} \\div 3\\ \\text{m} = 1$ rad',
							'Anu: $1\\ \\text{m} \\div 1\\ \\text{m} = 1$ rad',
							`1 rad = ${ONE_RAD.toFixed(1)}°`,
							'Full turn: $2\\pi$ rad = 360°',
							'So arc $s = r\\theta$'
						],
						{ title: 'Radians', size: 16, highlight: 5 }
					)
				}
			}
		},
		{
			short: 'Angular speed',
			chapter: 'derive',
			title: 'One angular speed, many speeds',
			body: [
				'The angle turned each second is the <b>angular speed</b>, $\\omega$ (the Greek letter omega): $\\omega = \\theta \\div t$. One turn, $2\\pi$ rad, takes 6 s, so $\\omega = 2\\pi \\div 6 = 1.05$ rad/s, the same for every rider.',
				'Divide $s = r\\theta$ by the time and you get $v = \\omega r$. The time for one turn is the period, $T$; the turns each second are the frequency, $f = 1/T$, here 0.167 Hz.'
			],
			callout: {
				kind: 'insight',
				text: 'A radian is a length divided by a length, so it has no real unit: rad/s × m gives m/s.'
			},
			changes: ['~ ride at 60°, after 1 s', '~ arcs show 1 s of travel', '+ angular speed working'],
			metrics: WITH_W,
			scene: {
				entities: {
					...turned(60),
					...arcLabels(60, `${f2(VA)} m`, `${f2(VD)} m`),
					work: panel(
						455,
						40,
						320,
						[
							`$\\omega = \\dfrac{\\theta}{t} = \\dfrac{2\\pi}{6\\ \\text{s}} = ${f2(OMEGA)}$ rad/s`,
							'$v = \\dfrac{s}{t} = \\dfrac{r\\theta}{t} = \\omega r$',
							`Anu: $${f2(OMEGA)} \\times 1 = ${f2(VA)}$ m/s`,
							`Dev: $\\tfrac{2\\pi}{6} \\times 3 = ${f2(VD)}$ m/s`,
							'$T = 6$ s, $\\omega = \\dfrac{2\\pi}{T}$'
						],
						{ title: 'Angular speed', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Snap!',
			chapter: 'predict',
			title: 'Where does the ball go when the string snaps?',
			body: [
				'Swing a ball on a string in a flat circle, anticlockwise. The string snaps just as the ball reaches the point shown. Which path does the ball take?'
			],
			revealBody: [
				'<b>Path C, along the tangent</b>, the line that just touches the circle there. The string was the only thing pulling the ball towards the middle. Once it snaps, no force turns the ball, so it carries straight on the way it was moving (Newton’s first law).'
			],
			callout: {
				kind: 'insight',
				text: 'Spin a wet umbrella in the monsoon: the drops fly off in straight lines along tangents, not straight outwards.'
			},
			changes: [
				'− merry-go-round',
				'+ ball on a string',
				'+ three possible paths',
				'~ (after you answer) the ball flies off along C'
			],
			metrics: WITH_W,
			predict: {
				question: 'When the string snaps, the ball…',
				choices: [
					{
						text: 'keeps curving round (path A)',
						hint: 'Curving needs a pull towards the centre. With the string gone, nothing pulls the ball sideways.'
					},
					{
						text: 'flies straight outwards, away from the hand (path B)',
						hint: 'At that instant the ball is moving up the page, not outwards. Nothing pushes it outwards.'
					},
					{ text: 'flies off straight, along the tangent (path C)', correct: true }
				]
			},
			scene: { entities: sling(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: sling(true) } } : {})
		},
		{
			short: 'Velocity keeps turning',
			chapter: 'explore',
			title: 'Steady speed, changing velocity',
			body: [
				'Drag the slider to move Dev round his circle. His velocity arrow always points along the tangent, and it is <b>always the same length</b>: 3.14 m/s.',
				'But its direction keeps turning. Split it into parts, as you did with resolving vectors: $v_x$ and $v_y$ change all the time, so the velocity is changing.'
			],
			callout: {
				kind: 'warn',
				text: 'Steady speed is not steady velocity. Dev’s speed never changes, but his direction does, all the time. A changing velocity means Dev is accelerating.'
			},
			changes: [
				'− ball on a string',
				'+ merry-go-round again',
				'+ Dev’s velocity and its parts',
				'+ position slider'
			],
			metrics: WITH_W,
			interact: {
				kind: 'slider',
				controls: [{ key: 'deg', label: 'Dev’s angle (°)', min: 0, max: 330, step: 30, value: 60 }]
			},
			scene: velocityStep(60).scene,
			live: (v) => velocityStep(Number(v.deg))
		},
		{
			short: 'Towards the centre',
			chapter: 'derive',
			title: 'The acceleration points to the centre',
			body: [
				'Compare Dev’s velocity 0.5 s apart. Draw both arrows from one point: the change, $\\Delta v$, <b>points towards the centre</b> of the circle. So does the acceleration. It is called centripetal (centre-seeking) acceleration.',
				'The velocity arrow turns through the same angle as the radius, so $\\Delta v \\approx v\\,\\Delta\\theta$ (arc = radius × angle again). Divide by the time: $a = v\\omega = v^2/r$. For Dev, $3.14^2 \\div 3 = 3.29$ m/s².'
			],
			changes: [
				'− position slider',
				'+ two velocities 0.5 s apart, tip to tail',
				'+ acceleration towards the centre',
				'+ working'
			],
			metrics: ALL,
			scene: { entities: centripetal() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Everything on a turning ride shares one <b>angular speed</b> $\\omega$, the angle turned each second.</li><li>Angle in radians = arc ÷ radius; a full turn is $2\\pi$ rad = 360°.</li><li>$\\omega = 2\\pi/T$, and the speed is $v = \\omega r$: <b>further out means faster</b>.</li><li>The velocity points along the tangent; let go and the object flies off along it.</li><li>Steady speed in a circle is still <b>accelerated, towards the centre</b>: $a = v^2/r = \\omega^2 r$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what force gives that acceleration towards the centre?'
			},
			changes: ['− tip-to-tail velocities', '+ recap card'],
			metrics: ALL,
			scene: {
				entities: {
					...devAtTop(),
					rules: panel(
						440,
						60,
						335,
						[
							'$\\omega = \\theta \\div t$, in rad/s',
							'$\\theta = s \\div r$; $2\\pi$ rad = 360°',
							'$\\omega = 2\\pi \\div T$',
							'$v = \\omega r$',
							'Velocity along the tangent',
							'$a = v^2 \\div r$, towards the centre'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'On a turning merry-go-round, which quantity is the <b>same</b> for a rider near the centre and a rider at the edge?',
			choices: [
				{ text: 'speed' },
				{ text: 'distance covered in one turn' },
				{ text: 'angular speed', correct: true },
				{ text: 'acceleration towards the centre' }
			],
			explain:
				'Both turn through the same angle each second, so they share $\\omega$. Speed $v = \\omega r$ and acceleration $\\omega^2 r$ both grow with the radius.'
		},
		{
			kind: 'number',
			question:
				'A wheel turns once every 2 s. How fast is a point 0.5 m from its centre moving? (Round to 2 decimal places.)',
			answer: 1.57,
			tolerance: 0.01,
			unit: 'm/s',
			explain:
				'$\\omega = 2\\pi \\div 2 = \\pi$ rad/s, so $v = \\omega r = 3.14 \\times 0.5 = 1.57$ m/s.'
		}
	]
};

export default lesson;
