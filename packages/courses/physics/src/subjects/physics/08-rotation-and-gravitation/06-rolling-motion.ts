import type { Entity, Tone } from '@dfs/engine';
import { arc, circle, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/06-rolling-motion.md
 * No physics kit yet: the four identical ramps are tilted lanes (segments)
 * drawn side by side; each roller is a circle or counter placed along its
 * lane, with a spoke turned (`turn` + `origin`) by distance ÷ drawn radius so
 * it visibly rolls. The drawn tilt is gentler than the real 30° so the
 * lanes fit. Persistent ids: lane0–3, nm0–3, obj0–3 (+ sp0–sp2 spokes),
 * tm0–3 (finish times).
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const G = 9.8;
const H = 1.0; // m, ramp height
const LEN = 2.0; // m, ramp length
const SIN = H / LEN; // sin 30°
type Kind = 'ring' | 'disc' | 'ball' | 'block' | 'hollow';
const K: Record<Kind, number> = { block: 0, ball: 0.4, disc: 0.5, hollow: 2 / 3, ring: 1 };
const speed = (k: number) => Math.sqrt((2 * G * H) / (1 + k));
const accel = (k: number) => (G * SIN) / (1 + k);
const finish = (k: number) => Math.sqrt((2 * LEN) / accel(k));
const along = (k: number, t: number) => Math.min(LEN, 0.5 * accel(k) * t * t);
const pct = (x: number) => `${Math.round(x * 100)}%`;
const f2 = (n: number) => n.toFixed(2);
const T_BALL = finish(K.ball); // 1.069 s

// ---- Layout: lanes ----
const X0 = 200;
const X1 = 680;
const DROP = 48;
const LANE_Y = [100, 180, 260, 340];
const LANE_LEN = Math.hypot(X1 - X0, DROP);
const UX = (X1 - X0) / LANE_LEN;
const UY = DROP / LANE_LEN;
const NX = UY; // normal pointing up-right of the lane
const NY = -UX;

interface Racer {
	kind: Kind;
	name: string;
	r: number; // drawn radius
	tone: Tone;
}
const RACERS: Racer[] = [
	{ kind: 'ring', name: 'ring', r: 24, tone: 'accent' },
	{ kind: 'disc', name: 'disc', r: 18, tone: 'teal' },
	{ kind: 'ball', name: 'marble', r: 11, tone: 'blue' },
	{ kind: 'block', name: 'sliding block', r: 13, tone: 'muted' }
];

/** Point on lane i, s metres down it, lifted h units off the surface. */
function onLane(i: number, s: number, h: number): [number, number] {
	const d = (s / LEN) * LANE_LEN;
	return [X0 + UX * d + NX * h, LANE_Y[i]! + UY * d + NY * h];
}

function racer(i: number, rc: Racer, s: number, label = rc.name): Entities {
	const y0 = LANE_Y[i]!;
	const out: Entities = {
		[`lane${i}`]: segment(X0, y0, X1, y0 + DROP, { width: 3, tone: 'ink' }),
		[`nm${i}`]: text(170, y0 - 10, label, { size: 16, tone: rc.tone, anchor: 'end' })
	};
	if (rc.kind === 'block') {
		const [ax, ay] = onLane(i, s, 0);
		const b = 13;
		out[`obj${i}`] = polygon(
			[
				ax - UX * b,
				ay - UY * b,
				ax + UX * b,
				ay + UY * b,
				ax + UX * b + NX * 2 * b,
				ay + UY * b + NY * 2 * b,
				ax - UX * b + NX * 2 * b,
				ay - UY * b + NY * 2 * b
			],
			{ tone: rc.tone, fill: 0.7 }
		);
		return out;
	}
	const [cx, cy] = onLane(i, s, rc.r);
	const turned = -(((s / LEN) * LANE_LEN) / rc.r) * (180 / Math.PI);
	const spin = { turn: turned, origin: [cx, cy] as [number, number] };
	if (rc.kind === 'ball') {
		out[`obj${i}`] = counter(cx, cy, { r: rc.r, style: 'marble', tone: rc.tone });
	} else if (rc.kind === 'hollow') {
		out[`obj${i}`] = circle(cx, cy, rc.r, { tone: rc.tone });
		out[`sp${i}`] = segment(cx - rc.r, cy, cx + rc.r, cy, { width: 2, tone: rc.tone, ...spin });
	} else {
		out[`obj${i}`] = circle(cx, cy, rc.r, { tone: rc.tone, filled: rc.kind === 'disc' });
		out[`sp${i}`] = segment(cx - rc.r, cy, cx + rc.r, cy, { width: 2.5, tone: rc.tone, ...spin });
	}
	return out;
}

const finishLine = (): Entities => ({
	fin: segment(X1, 80, X1, 410, { width: 2, dashed: true, tone: 'muted' }),
	finL: text(X1, 62, 'finish', { size: 15, tone: 'muted' })
});

const timeAt = (i: number, s: string, tone: Tone = 'ink'): Entities => ({
	[`tm${i}`]: text(X1 + 8, LANE_Y[i]! + DROP + 20, s, { size: 16, tone, anchor: 'start' })
});

const header = (): Entities => ({
	head: text(330, 30, `each ramp: ${LEN.toFixed(1)} m long, ${H.toFixed(1)} m high`, {
		size: 16,
		tone: 'muted'
	})
});

// ---- Steps 1–2 ----
function race3(revealed: boolean): Entities {
	const out: Entities = { ...header(), ...finishLine() };
	RACERS.slice(0, 3).forEach((rc, i) => {
		const s = revealed ? along(K[rc.kind], T_BALL) : 0;
		Object.assign(out, racer(i, rc, s));
		Object.assign(
			out,
			revealed
				? timeAt(i, `${f2(finish(K[rc.kind]))} s`, rc.kind === 'ball' ? 'result' : 'ink')
				: timeAt(i, '? s', 'unknown')
		);
	});
	return out;
}

// ---- Step 3: v = ωR ----
function rollOnce(): Entities {
	const R = 50;
	const gy = 365;
	const x0 = 100;
	const x1 = x0 + 2 * Math.PI * R; // 414
	const wheel = (p: string, x: number, alpha: number): Entities => ({
		[`${p}w`]: circle(x, gy - R, R, { tone: 'teal', alpha }),
		[`${p}s`]: segment(x - R, gy - R, x + R, gy - R, { width: 2.5, tone: 'teal', alpha }),
		[`${p}d`]: counter(x, gy, { r: 6, tone: 'accent', alpha })
	});
	return {
		ground: segment(40, gy, 760, gy, { width: 3, tone: 'ink' }),
		...wheel('g', x0, 0.3),
		...wheel('', x1, 1),
		dim: segment(x0, gy + 24, x1, gy + 24, { width: 2, arrow: 'both', tone: 'muted' }),
		dimL: text((x0 + x1) / 2, gy + 48, 'one turn: $2\\pi R$', { size: 17 }),
		om: arc(x1, gy - R, R + 18, 125, 55, { arrow: true, tone: 'accent' }),
		omL: text(x1 + 70, gy - 2 * R - 10, '$\\omega$', { size: 20, tone: 'accent' }),
		v: segment(x1 + R + 10, gy - R, x1 + R + 90, gy - R, {
			width: 3.5,
			arrow: 'end',
			tone: 'blue'
		}),
		vL: text(x1 + R + 50, gy - R - 18, '$v$', { size: 20, tone: 'blue' }),
		work: panel(
			40,
			24,
			380,
			[
				'moves $2\\pi R$: $v = 2\\pi R / T$',
				'turns $2\\pi$ rad: $\\omega = 2\\pi / T$',
				'rolling: $v = \\omega R$'
			],
			{ title: 'One turn in time $T$', lineH: 40, size: 17, highlight: 2 }
		)
	};
}

// ---- Step 4: the energy split ----
type Shape4 = 'block' | 'ring' | 'disc' | 'ball';
const SHAPE4: Record<Shape4, { name: string; kTex: string; ratio: string }> = {
	block: { name: 'sliding block', kTex: '0', ratio: '1 : 0' },
	ring: { name: 'ring', kTex: '1', ratio: '1 : 1' },
	disc: { name: 'disc', kTex: '\\tfrac12', ratio: '1 : \\tfrac12' },
	ball: { name: 'solid ball', kTex: '\\tfrac25', ratio: '1 : \\tfrac25' }
};
const BAR_W = 400;
const BX = 270;

function split(s: Shape4) {
	const k = K[s];
	const move = 1 / (1 + k);
	const spinShare = k / (1 + k);
	const sx = 130;
	const sy = 135;
	const R = 55;
	const shape: Entities =
		s === 'block'
			? { pic: rect(sx - R, sy - R, 2 * R, 2 * R, { tone: 'muted', fill: 0.6 }) }
			: s === 'ball'
				? { pic: counter(sx, sy, { r: R, style: 'marble', tone: 'blue' }) }
				: {
						pic: circle(sx, sy, R, { tone: s === 'ring' ? 'accent' : 'teal', filled: s === 'disc' })
					};
	const sh = SHAPE4[s];
	return {
		scene: {
			entities: {
				...shape,
				picL: text(sx, sy + R + 24, sh.name, { size: 17 }),
				mL: text(BX, 70, `moving along, $\\tfrac12 mv^2$: ${pct(move)}`, {
					size: 17,
					tone: 'blue',
					anchor: 'start'
				}),
				mBox: rect(BX, 84, BAR_W, 30, { tone: 'muted', fill: 0.08 }),
				mBar: rect(BX, 84, Math.max(0.5, move * BAR_W), 30, { tone: 'blue', fill: 0.7 }),
				sL: text(BX, 150, `spinning, $\\tfrac12 I\\omega^2$: ${pct(spinShare)}`, {
					size: 17,
					tone: 'accent',
					anchor: 'start'
				}),
				sBox: rect(BX, 164, BAR_W, 30, { tone: 'muted', fill: 0.08 }),
				sBar: rect(BX, 164, Math.max(0.5, spinShare * BAR_W), 30, { tone: 'accent', fill: 0.7 }),
				work: panel(
					60,
					240,
					680,
					[
						'$\\tfrac12 I\\omega^2 = \\tfrac12 (k\\,mR^2)\\left(\\dfrac{v}{R}\\right)^2 = k \\times \\tfrac12 mv^2$',
						`${sh.name}: $k = ${sh.kTex}$`,
						`moving : spinning = $${sh.ratio}$`
					],
					{ lineH: 46, size: 17, highlight: 2 }
				)
			}
		},
		metrics: { move: pct(move), spin: pct(spinShare), v: '?', t: '?' }
	};
}

// ---- Step 5: speed at the bottom ----
const speedTable = (x: number, y: number) =>
	table(
		x,
		y,
		[
			['Shape', '$k$', '$v$'],
			['sliding block', '0', `${f2(speed(K.block))} m/s`],
			['solid ball', '$\\tfrac25$', `${f2(speed(K.ball))} m/s`],
			['disc', '$\\tfrac12$', `${f2(speed(K.disc))} m/s`],
			['ring', '1', `${f2(speed(K.ring))} m/s`]
		],
		{ colW: [140, 56, 110], rowH: 42, header: true, size: 16 }
	);

function derive(): Entities {
	return {
		work: panel(
			25,
			50,
			415,
			[
				'$mgh = \\tfrac12 mv^2 + k\\,\\tfrac12 mv^2$',
				'$mgh = (1 + k)\\,\\tfrac12 mv^2$',
				'$v = \\sqrt{\\dfrac{2gh}{1+k}}$',
				`ball: $v = \\sqrt{\\dfrac{2 \\times ${G} \\times ${H.toFixed(1)}}{1.4}} = ${f2(speed(K.ball))}$ m/s`
			],
			{ title: 'Energy at the top = energy at the bottom', lineH: 62, size: 17, highlight: 2 }
		),
		tbl: speedTable(460, 110)
	};
}

// ---- Step 6: replay ----
function replay(raw: number) {
	const t = Math.round(raw * 10) / 10;
	const out: Entities = {
		clock: text(330, 30, `t = ${t.toFixed(1)} s`, { size: 20, tone: 'accent' }),
		...finishLine()
	};
	RACERS.forEach((rc, i) => {
		const k = K[rc.kind];
		Object.assign(out, racer(i, rc, along(k, t)));
		if (t >= finish(k)) Object.assign(out, timeAt(i, `${f2(finish(k))} s`, 'result'));
	});
	return {
		scene: { entities: out },
		metrics: {
			move: pct(1 / (1 + K.ball)),
			spin: pct(K.ball / (1 + K.ball)),
			v: `${f2(speed(K.ball))} m/s`,
			t: `${f2(T_BALL)} s`
		}
	};
}

// ---- Step 7: hollow or solid ----
function hollowSolid(): Entities {
	const solid: Racer = { kind: 'ball', name: 'solid ball', r: 18, tone: 'accent' };
	const hollow: Racer = { kind: 'hollow', name: 'hollow ball', r: 18, tone: 'accent' };
	const solidParts = racer(1, solid, LEN);
	// A filled counter for the solid ball (not the glass marble look).
	const [cx, cy] = onLane(1, LEN, 18);
	solidParts.obj1 = counter(cx, cy, { r: 18, tone: 'accent' });
	return {
		...header(),
		...finishLine(),
		...solidParts,
		...racer(2, hollow, along(K.hollow, T_BALL)),
		...timeAt(1, `${f2(finish(K.ball))} s`, 'result'),
		...timeAt(2, `${f2(finish(K.hollow))} s`),
		ks: text(400, 395, 'solid $k = \\tfrac25$ · hollow $k = \\tfrac23$', { size: 18 })
	};
}

// ---- Step 8 ----
function recap(): Entities {
	return {
		tbl: speedTable(30, 100),
		rules: panel(
			365,
			70,
			410,
			[
				'Rolling: $v = \\omega R$',
				'Spin energy $= k \\times \\tfrac12 mv^2$',
				'$v = \\sqrt{2gh/(1+k)}$: no $m$, no $R$',
				'Smaller $k$ wins the race'
			],
			{ title: 'Rules', lineH: 40, size: 17 }
		)
	};
}

const none = { move: '?', spin: '?', v: '?', t: '?' };
const ballMetrics = {
	move: pct(1 / (1 + K.ball)),
	spin: pct(K.ball / (1 + K.ball)),
	v: `${f2(speed(K.ball))} m/s`
};

const lesson: LessonInput = {
	id: 'rolling-motion',
	title: 'Rolling: which reaches the bottom first?',
	summary:
		'A steel ring, a wooden disc and a glass marble race down the same ramp. The winner has nothing to do with which is heaviest or biggest.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['moment-of-inertia', 'conservation-of-energy'],
	metrics: [
		{ key: 'move', label: 'Moving share' },
		{ key: 'spin', label: 'Spinning share' },
		{ key: 'v', label: 'Speed' },
		{ key: 't', label: 'Time' }
	],
	goals: [
		{ text: 'See that rolling shapes don’t arrive together, whatever their mass or size', step: 2 },
		{ text: 'Use the rolling condition $v = \\omega R$', step: 3 },
		{ text: 'Split a roller’s energy into moving and spinning parts', step: 4 },
		{ text: 'Derive $v = \\sqrt{2gh/(1+k)}$ and see that mass and radius cancel', step: 5 },
		{ text: 'Use the race to tell a hollow ball from a solid one', step: 7 }
	],
	steps: [
		{
			short: 'The race',
			chapter: 'problem',
			title: 'Which one wins?',
			body: [
				'Arjun lets go of three things at the top of three identical ramps, each 2.0 m long and 1.0 m high: a steel ring (300 g, 10 cm across), a solid wooden disc (500 g, 8 cm across) and a glass marble (20 g, 2 cm across).',
				'All three roll without slipping. Which one reaches the bottom first?'
			],
			callout: {
				kind: 'concept',
				text: 'Rolling means moving along and spinning at once, with no sliding where the object touches the ramp. Ignore air resistance.'
			},
			changes: ['+ three ramps', '+ ring, disc and marble at the top', '+ the question'],
			metrics: none,
			scene: { entities: race3(false) }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Heaviest, biggest, or does it not matter?',
			body: ['Which reaches the bottom first?'],
			revealBody: [
				'<b>The marble wins</b>, in 1.07 s. The disc is close behind at 1.11 s, and the ring comes last at 1.28 s, though it is neither the lightest nor the smallest.'
			],
			changes: ['~ (after you answer) the race is run'],
			metrics: none,
			predict: {
				question: 'Which reaches the bottom first?',
				choices: [
					{
						text: 'all three together: everything falls at the same rate',
						hint: 'Sliding things on a smooth ramp would tie. But these also have to spin, and spinning costs each shape a different share of its energy.'
					},
					{
						text: 'the ring: it is the biggest',
						hint: 'Size isn’t what matters. The ring has all its mass at the rim, which makes it hard to spin.'
					},
					{
						text: 'the disc: it is the heaviest',
						hint: 'As in free fall, the mass cancels out. Something else decides the winner.'
					},
					{ text: 'the marble', correct: true }
				]
			},
			scene: { entities: race3(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: race3(true) },
							metrics: { ...none, t: `${f2(T_BALL)} s` }
						}
					: {}
		},
		{
			short: 'Rolling',
			chapter: 'derive',
			title: 'Rolling: $v = \\omega R$',
			body: [
				'Roll a wheel through one full turn. It lays its whole rim on the ground, so it moves forward one circumference, $2\\pi R$, while it turns through $2\\pi$ rad.',
				'Divide both by the time for one turn: speed $v = 2\\pi R / T$ and spin rate $\\omega = 2\\pi / T$. So for anything that rolls without slipping, <b>$v = \\omega R$</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The point touching the ground is still for an instant: the forward motion and the spin cancel there. So the ground grips without sliding, and that friction takes no energy.'
			},
			changes: ['− ramps and race', '+ a wheel rolling one turn', '+ working: $v = \\omega R$'],
			metrics: none,
			scene: { entities: rollOnce() }
		},
		{
			short: 'Moving and spinning',
			chapter: 'explore',
			title: 'Where the energy goes',
			body: [
				'At the bottom, all the energy $mgh$ has gone into motion. Part moves the object along, $\\tfrac12 mv^2$; part spins it, $\\tfrac12 I\\omega^2$. Switch shapes to see the split.',
				'Write $I = k\\,mR^2$ and $\\omega = v/R$: the spin energy is <b>$k$ times the moving energy</b>. The ring ($k = 1$) puts half into spinning; the solid ball ($k = \\tfrac25$) only 29%. A frictionless block doesn’t spin at all.'
			],
			changes: ['− wheel', '+ one shape and its energy split', '+ toggle'],
			metrics: split('ring').metrics,
			interact: {
				kind: 'toggle',
				key: 'shape',
				label: 'Shape',
				value: 'ring',
				options: [
					{ value: 'block', label: 'sliding block' },
					{ value: 'ring', label: 'ring' },
					{ value: 'disc', label: 'disc' },
					{ value: 'ball', label: 'solid ball' }
				]
			},
			scene: split('ring').scene,
			live: (v) => {
				const s = String(v.shape);
				return split(s === 'block' || s === 'disc' || s === 'ball' ? s : 'ring');
			}
		},
		{
			short: 'Speed at the bottom',
			chapter: 'derive',
			title: '$v = \\sqrt{\\dfrac{2gh}{1+k}}$: mass and size cancel',
			body: [
				'Energy is conserved: $mgh = \\tfrac12 mv^2 + k\\,\\tfrac12 mv^2 = (1 + k)\\,\\tfrac12 mv^2$. Divide by $m$ and solve: $v = \\sqrt{2gh/(1+k)}$.',
				'There is <b>no $m$ and no $R$</b> left. A heavy steel ring and a light plastic one tie; a big disc and a small coin tie. Only the shape number $k$ matters, and the smaller $k$ is, the faster it goes.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t expect the heaviest or the biggest roller to win. Mass and radius cancel; what counts is how the mass is spread, $k = I/(mR^2)$.'
			},
			changes: ['− shape and bars', '+ the derivation', '+ table of speeds'],
			metrics: { ...ballMetrics, t: '?' },
			scene: { entities: derive() }
		},
		{
			short: 'Replay the race',
			chapter: 'explore',
			title: 'Smaller $k$, bigger head start',
			body: [
				'Drag the slider to run the race in slow motion. Each object speeds up steadily, with $a = g\\sin\\theta \\div (1+k)$, so the order never changes: smallest $k$ in front.',
				'The frictionless block, which doesn’t spin, wins in 0.90 s. Of the rollers, the marble is first, then the disc, and the ring is last at 1.28 s.'
			],
			changes: ['− derivation and table', '+ four lanes, with a sliding block', '+ time slider'],
			metrics: replay(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 1.3, step: 0.1, value: 0.5 }]
			},
			scene: replay(0.5).scene,
			live: (v) => replay(Number(v.t))
		},
		{
			short: 'Hollow or solid?',
			chapter: 'insight',
			title: 'Tell them apart without cutting them open',
			body: [
				'Two balls look the same and weigh the same, but one is hollow. Race them down the ramp.',
				'The hollow ball has its mass out at the shell, so $k = \\tfrac23$ and it reaches only 3.43 m/s, against 3.74 m/s for the solid one. It arrives <b>0.10 s later</b>. Rolling tells you what is inside.'
			],
			callout: {
				kind: 'tip',
				text: 'Try it at home: roll a full can and an empty can down a sloping book. The empty can has all its mass at the rim, like a ring, and arrives last.'
			},
			changes: ['− four lanes', '+ a solid ball and a hollow ball'],
			metrics: {
				move: pct(1 / (1 + K.hollow)),
				spin: pct(K.hollow / (1 + K.hollow)),
				v: `${f2(speed(K.hollow))} m/s`,
				t: `${f2(finish(K.hollow))} s`
			},
			scene: { entities: hollowSolid() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Rolling without slipping: $v = \\omega R$, and the ground’s grip takes no energy.</li><li>A roller’s energy is shared: $\\tfrac12 mv^2$ moving and $\\tfrac12 I\\omega^2 = k \\times \\tfrac12 mv^2$ spinning.</li><li>Speed at the bottom: $v = \\sqrt{2gh/(1+k)}$; mass and radius cancel.</li><li>Smaller $k$ wins: solid ball, then disc, then hollow ball, then ring.</li><li>On the 1.0 m ramp: marble 3.74 m/s in 1.07 s; ring 3.13 m/s in 1.28 s.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: from spinning things to the force that holds the planets in orbit, Newton’s law of gravitation.'
			},
			changes: ['− lanes', '+ table', '+ recap card'],
			metrics: { ...ballMetrics, t: `${f2(T_BALL)} s` },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A heavy steel ring and a light plastic ring of a different size race down the same ramp, rolling without slipping. Which arrives first?',
			choices: [
				{ text: 'the heavy steel ring' },
				{ text: 'the smaller ring' },
				{ text: 'the bigger ring' },
				{ text: 'they arrive together', correct: true }
			],
			explain:
				'$v = \\sqrt{2gh/(1+k)}$ has no mass and no radius in it. Both rings have $k = 1$, so they tie.'
		},
		{
			kind: 'number',
			question:
				'A solid disc ($k = \\tfrac12$) rolls without slipping down a ramp 0.6 m high, from rest. How fast is it moving at the bottom? (Take $g = 9.8$ m/s².)',
			answer: 2.8,
			tolerance: 0.05,
			unit: 'm/s',
			explain: '$v = \\sqrt{\\dfrac{2 \\times 9.8 \\times 0.6}{1.5}} = \\sqrt{7.84} = 2.8$ m/s.'
		}
	]
};

export default lesson;
