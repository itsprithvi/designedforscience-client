import type { Entity } from '@dfs/engine';
import {
	counter,
	panel,
	plot,
	rect,
	segment,
	sx,
	sy,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-vectors-and-2d-motion/04-projectile-motion.md
 * No physics kit yet: the house, marbles, player and ball are math-2d
 * polygons and counters; paths are plots on metre frames; velocity arrows are
 * vectors on the scene-unit frame S. Two metre frames, each with equal scales
 * across and up:
 *   H  terrace, 64 units per m, ground y 400 (M is H lifted by a marble radius,
 *      so marble centres sit on the path);
 *   K  football field, 10.5 units per m; the ball's centre is on K's x-axis
 *      (y 390) and the grass is drawn 8 units lower.
 * Persistent ids: mD, mF (marbles), gD0–gD4 and gF0–gF4 (strobe copies), path, ball, g*.
 */

type Entities = Record<string, Entity>;
type CounterOpts = Parameters<typeof counter>[2];
type PlotOpts = Parameters<typeof plot>[2];

// ---- Physics (every number on screen comes from here) ----
const G = 9.8;
const H0 = 4.9; // m, terrace height
const U = 3; // m/s, the flick
const T_FALL = Math.sqrt((2 * H0) / G); // 1.0 s
const fallen = (t: number) => 0.5 * G * t * t;
const KICK = 20; // m/s
const rad = (d: number) => (d * Math.PI) / 180;
const kick = (deg: number) => {
	const ux = KICK * Math.cos(rad(deg));
	const uy = KICK * Math.sin(rad(deg));
	const T = (2 * uy) / G;
	return { ux, uy, T, R: ux * T, top: (uy * uy) / (2 * G) };
};
const K30 = kick(30); // 17.32, 10.00, 2.04 s, 35.3 m, 5.10 m
const f1 = (n: number) => n.toFixed(1);
const f2 = (n: number) => n.toFixed(2);
const m = (n: number, d = 1) => (Math.abs(n) < 1e-9 ? '0 m' : `${n.toFixed(d)} m`);

// ---- Layout: terrace ----
const H: Frame = { x: 40, y: 48, w: 416, h: 352, xmin: -1.5, xmax: 5, ymin: 0, ymax: 5.5 };
const R_M = 9; // marble radius
const M: Frame = { ...H, y: H.y - R_M };
const XD = 0.2; // m, where the dropped marble falls
const XF = 0.6; // m, where the flicked marble starts
const ROOF = sy(H, H0); // 86.4
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

function terrace(): Entities {
	return {
		ground: segment(20, 400, 480, 400, { width: 3, tone: 'muted' }),
		house: rect(40, ROOF, 96, 400 - ROOF, { tone: 'muted', fill: 0.3, width: 2 }),
		hA: segment(96, 230, 96, ROOF + 6, { width: 2, arrow: 'end', tone: 'muted' }),
		hB: segment(96, 270, 96, 394, { width: 2, arrow: 'end', tone: 'muted' }),
		hL: text(96, 250, `${H0} m`, { size: 16 }),
		kabir: counter(88, 64, { style: 'person', r: 18, tone: 'accent' }),
		kabirL: text(88, 30, 'Kabir', { size: 15 })
	};
}

const marbleD = (t: number, o: CounterOpts = {}) =>
	counter(sx(M, XD), sy(M, H0 - fallen(t)), { r: R_M, tone: 'teal', ...o });
const marbleF = (t: number, o: CounterOpts = {}) =>
	counter(sx(M, XF + U * t), sy(M, H0 - fallen(t)), { r: R_M, tone: 'accent', ...o });

/** The flicked marble's path from launch to time t. */
const flickPath = (t: number, o: PlotOpts = {}) => {
	const pts: number[] = [];
	for (let i = 0; i <= 40; i++) {
		const s = (t * i) / 40;
		pts.push(XF + U * s, H0 - fallen(s));
	}
	return plot(M, pts, { tone: 'accent', width: 2.5, ...o });
};

/** The two marbles at the start, with their labels. */
const atStart = (): Entities => ({
	mD: marbleD(0),
	mF: marbleF(0),
	dropL: text(140, 106, 'dropped', { size: 15, tone: 'teal', anchor: 'start' }),
	flickA: segment(188, ROOF - R_M, 232, ROOF - R_M, { width: 2.5, arrow: 'end', tone: 'accent' }),
	flickL: text(210, 56, `${U} m/s`, { size: 16, tone: 'accent' })
});

// ---- Step 2: the guess ----
function guess(revealed: boolean): Entities {
	if (!revealed)
		return {
			...terrace(),
			...atStart(),
			q: text(630, 200, 'Which lands first? ?', { size: 22 })
		};
	return {
		...terrace(),
		gD0: marbleD(0, { alpha: 0.3 }),
		gF0: marbleF(0, { alpha: 0.3 }),
		path: flickPath(T_FALL, { dashed: true }),
		mD: marbleD(T_FALL),
		mF: marbleF(T_FALL),
		q: text(630, 200, `both land after ${f1(T_FALL)} s`, { size: 22, tone: 'result' })
	};
}

// ---- Step 3: frame by frame ----
function strobe(tRaw: number) {
	const t = Math.round(tRaw * 10) / 10;
	const y = H0 - fallen(t);
	const entities: Entities = {
		...terrace(),
		path: flickPath(T_FALL, { dashed: true, alpha: 0.4 })
	};
	for (let i = 0; i < 5; i++) {
		const s = i * 0.2;
		if (s < t - 1e-9) {
			entities[`gD${i}`] = marbleD(s, { alpha: 0.3 });
			entities[`gF${i}`] = marbleF(s, { alpha: 0.3 });
		}
	}
	const yS = sy(M, y);
	entities.same = segment(sx(M, XD) + R_M + 2, yS, sx(M, XF + U * t) - R_M - 2, yS, {
		width: 2,
		dashed: true,
		tone: 'muted'
	});
	entities.mD = marbleD(t);
	entities.mF = marbleF(t);
	entities.work = panel(
		500,
		110,
		270,
		[
			`Both have fallen ${f2(fallen(t))} m`,
			`Across: ${f1(U * t)} m`,
			`Speed across: ${U} m/s, always`,
			`Speed down: ${f1(G * t)} m/s`
		],
		{ title: `After ${f1(t)} s`, size: 17, highlight: 3 }
	);
	return {
		scene: { entities },
		metrics: { t: `${f1(t)} s`, x: m(U * t), y: m(y, 2) }
	};
}

/** Dimension arrow along the ground at height y, with the label in a gap. */
function dim(id: string, x0: number, x1: number, y: number, label: string): Entities {
	const mid = (x0 + x1) / 2;
	return {
		[`${id}a`]: segment(mid - 28, y, x0, y, { width: 2, arrow: 'end', tone: 'muted' }),
		[`${id}b`]: segment(mid + 28, y, x1, y, { width: 2, arrow: 'end', tone: 'muted' }),
		[`${id}L`]: text(mid, y, label, { size: 15 })
	};
}

// ---- Steps 5–8: the football ----
const K: Frame = { x: 70, y: 180, w: 441, h: 210, xmin: 0, xmax: 42, ymin: 0, ymax: 20 };

function field(): Entities {
	return {
		grass: segment(20, 398, 515, 398, { width: 3, tone: 'muted' }),
		meera: counter(42, 378, { style: 'person', r: 16, tone: 'blue' })
	};
}

const kickPath = (deg: number) => {
	const { ux, uy, T } = kick(deg);
	const pts: number[] = [];
	for (let i = 0; i <= 60; i++) {
		const t = (T * i) / 60;
		pts.push(ux * t, Math.max(0, uy * t - 0.5 * G * t * t));
	}
	return plot(K, pts, { tone: 'result', width: 3 });
};

/** Path, ball at the launch, top marker and range arrow for one angle. */
function flight(deg: number): Entities {
	const k = kick(deg);
	const xTop = sx(K, k.R / 2);
	return {
		...field(),
		path: kickPath(deg),
		topLn: segment(xTop, sy(K, k.top) + 6, xTop, 390, { width: 2, dashed: true, tone: 'muted' }),
		topL: text(xTop, sy(K, k.top) - 16, `top ${k.top < 10 ? f2(k.top) : f1(k.top)} m`, {
			size: 15,
			tone: 'result'
		}),
		...dim('rng', sx(K, 0), sx(K, k.R), 414, `${f1(k.R)} m`),
		ball: counter(sx(K, 0), sy(K, 0), { r: 8, tone: 'accent' })
	};
}

const kickMetrics = (deg: number) => {
	const k = kick(deg);
	return { t: `${f2(k.T)} s`, x: `${f1(k.R)} m`, y: `${f2(k.top)} m` };
};

/** The kick split into parts (step 5). */
function triangle(): Entities {
	const sc = 5.2; // units per m/s
	const t0: [number, number] = [90, 160];
	const tip: [number, number] = [t0[0] + K30.ux * sc, t0[1] - K30.uy * sc];
	return {
		triT: text(150, 70, 'The kick, split', { size: 18 }),
		uKick: vector(S, t0, tip, {
			tone: 'accent',
			label: `${KICK} m/s`,
			components: true,
			componentLabels: [`${f1(K30.ux)} m/s`, `${f1(K30.uy)} m/s`]
		})
	};
}

function angleStep(degRaw: number) {
	const deg = Math.round(degRaw / 5) * 5;
	const k = kick(deg);
	return {
		scene: {
			entities: {
				...flight(deg),
				work: panel(
					525,
					90,
					250,
					[
						`Angle: ${deg}°`,
						`In the air: ${f2(k.T)} s`,
						`Range: ${f1(k.R)} m`,
						`Top: ${k.top < 10 ? f2(k.top) : f1(k.top)} m`
					],
					{ title: `Kick at ${KICK} m/s`, size: 17, highlight: 2 }
				)
			}
		},
		metrics: {
			t: `${f2(k.T)} s`,
			x: `${f1(k.R)} m`,
			y: `${k.top < 10 ? f2(k.top) : f1(k.top)} m`
		}
	};
}

// ---- Step 7: at the top ----
const T_UP = K30.T / 2;
const posAt = (t: number): [number, number] => [
	sx(K, K30.ux * t),
	sy(K, Math.max(0, K30.uy * t - 0.5 * G * t * t))
];
const VS = 3.5; // units per m/s for velocity arrows

function topScene(revealed: boolean): Entities {
	const [bx, by] = posAt(T_UP);
	const out: Entities = {
		...field(),
		path: kickPath(30)
	};
	if (revealed) {
		[0, 0.25, 0.75, 1].forEach((f, i) => {
			const t = K30.T * f;
			const [px, py] = posAt(t);
			const vy = K30.uy - G * t;
			out[`g${i}`] = counter(px, py, { r: 8, tone: 'accent', alpha: 0.35 });
			out[`v${i}`] = vector(S, [px, py], [px + K30.ux * VS, py - vy * VS], {
				tone: 'blue',
				components: true
			});
		});
		out.vTop = vector(S, [bx, by], [bx + K30.ux * VS, by], {
			tone: 'result',
			width: 4,
			label: `${f1(K30.ux)} m/s`
		});
	} else {
		out.qm = text(bx, by - 40, '?', { size: 36, tone: 'unknown' });
	}
	out.ball = counter(bx, by, { r: 8, tone: 'accent' });
	return out;
}

const topPanel = (revealed: boolean) =>
	panel(
		525,
		90,
		250,
		revealed
			? [
					'up part: 0 m/s',
					`across part: ${f1(K30.ux)} m/s`,
					`speed: ${f1(K30.ux)} m/s`,
					'acceleration: 9.8 m/s² down'
				]
			: ['up part: ?', 'across part: ?', 'speed: ?'],
		{ title: 'At the top', size: 17, highlight: revealed ? 2 : undefined }
	);

const TOP_METRICS = {
	t: `${f2(T_UP)} s`,
	x: `${f1(K30.R / 2)} m`,
	y: `${f2(K30.top)} m`
};

const lesson: LessonInput = {
	id: 'projectile-motion',
	title: 'Projectiles: two motions at once',
	summary:
		'Flick one marble off a terrace and drop another at the same instant. Which lands first? The answer explains every throw, kick and six.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['resolving-vectors', 'free-fall'],
	metrics: [
		{ key: 't', label: 'Time' },
		{ key: 'x', label: 'Across' },
		{ key: 'y', label: 'Height' }
	],
	goals: [
		{ text: 'See that a thrown object and a dropped object fall together', step: 2 },
		{ text: 'Treat the across and down motions separately, sharing one clock', step: 4 },
		{
			text: 'Split a launch velocity to find the time in the air, the range and the height',
			step: 5
		},
		{ text: 'See how the launch angle changes the range', step: 6 },
		{ text: 'Know the velocity at the top of the path', step: 7 }
	],
	steps: [
		{
			short: 'Flick or drop?',
			chapter: 'problem',
			title: 'Which marble lands first?',
			body: [
				'Kabir stands on a flat terrace 4.9 m above the lane, holding two marbles past the edge. At the same instant he <b>flicks one straight out sideways at 3 m/s</b> and lets the other one drop.',
				'Which marble reaches the ground first? And how far out from where he let go does the flicked one land?'
			],
			callout: {
				kind: 'concept',
				text: 'A thrown object moving under gravity alone is called a projectile. Marbles are small and heavy, so we ignore air resistance.'
			},
			changes: [
				'+ terrace 4.9 m high, Kabir and two marbles',
				'+ a flick of 3 m/s',
				'+ the questions'
			],
			metrics: { t: '?', x: '?', y: '4.9 m' },
			scene: {
				entities: {
					...terrace(),
					...atStart(),
					q1: text(630, 140, 'Which marble lands first?', { size: 20 }),
					q2: text(630, 200, 'Lands how far out?', { size: 20 }),
					qX: text(630, 260, '? m', { size: 40, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Which lands first?',
			body: [
				'The flicked marble has a long curved trip. The dropped one falls straight down. Make a guess.'
			],
			revealBody: [
				'<b>They land together</b>, after 1.0 s. Moving sideways does not change how fast a thing falls. The flicked marble falls exactly like the dropped one, while it also moves across.'
			],
			changes: [
				'− the questions',
				'+ “Which lands first?”',
				'~ (after you answer) both marbles land together'
			],
			metrics: { t: '?', x: '?', y: '4.9 m' },
			predict: {
				question: 'Which marble reaches the ground first?',
				choices: [
					{
						text: 'The dropped one: the flicked one has further to go',
						hint: 'The extra distance is all sideways. Down is still 4.9 m for both, and gravity pulls both the same.'
					},
					{
						text: 'The flicked one: it is moving faster',
						hint: 'Its speed is all sideways. At the start neither marble is moving downwards at all.'
					},
					{ text: 'They land together', correct: true }
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: guess(true) },
							metrics: { t: `${f1(T_FALL)} s`, x: '?', y: '0 m' }
						}
					: {}
		},
		{
			short: 'Frame by frame',
			chapter: 'explore',
			title: 'Across and down, at the same time',
			body: [
				'Drag the slider to step through the fall. Look along the dashed line: the two marbles are <b>always at the same height</b>.',
				'The flicked marble’s copies are equally spaced across, 0.6 m every 0.2 s, because it keeps its 3 m/s sideways. Downwards the gaps grow, exactly as for the dropped marble, because it gains 9.8 m/s of downward speed every second.'
			],
			callout: {
				kind: 'warn',
				text: 'Nothing pushes the marble forward once it leaves Kabir’s fingers. The only force on it is gravity, straight down. It keeps its 3 m/s across because no force changes it: Newton’s first law.'
			},
			changes: ['− the question', '+ strobe copies every 0.2 s', '+ time slider and readout'],
			metrics: strobe(0.6).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0.2, max: 1, step: 0.1, value: 0.6 }]
			},
			scene: strobe(0.6).scene,
			live: (v) => strobe(Number(v.t))
		},
		{
			short: 'Two motions, one clock',
			chapter: 'derive',
			title: 'Find the time from the fall, then the distance across',
			body: [
				'Treat the two motions separately. <b>The fall decides the time.</b> Down, the marble is in free fall from 4.9 m: $4.9 = \\tfrac12 \\times 9.8 \\times t^2$, so $t^2 = 1$ and $t = 1.0$ s.',
				'Across, it moves at a steady 3 m/s for that same 1.0 s: $x = 3\\ \\text{m/s} \\times 1.0\\ \\text{s} = 3.0$ m. The two motions share only the clock.'
			],
			callout: {
				kind: 'tip',
				text: 'Flick it twice as hard, at 6 m/s, and it still lands after 1.0 s, but 6.0 m out.'
			},
			changes: [
				'− strobe copies and slider',
				'+ the whole path and the 3.0 m landing distance',
				'+ working'
			],
			metrics: { t: `${f1(T_FALL)} s`, x: m(U * T_FALL), y: '0 m' },
			scene: {
				entities: {
					...terrace(),
					path: flickPath(T_FALL, { tone: 'result', width: 3 }),
					mD: marbleD(T_FALL),
					mF: marbleF(T_FALL),
					...dim('land', sx(H, XF), sx(H, XF + U * T_FALL), 416, m(U * T_FALL)),
					work: panel(
						490,
						100,
						285,
						[
							'Down: $h = \\tfrac12 g t^2$',
							'$4.9 = 4.9\\,t^2$, so $t = 1.0$ s',
							'Across, steady: $x = u t$',
							'$x = 3 \\times 1.0 = 3.0$ m'
						],
						{ title: 'Two motions, one clock', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'A kick at an angle',
			chapter: 'derive',
			title: 'Split the kick into across and up',
			body: [
				'Meera kicks a football at 20 m/s, 30° above the grass. Split the velocity into parts at right angles: <b>17.3 m/s across and 10.0 m/s up</b>.',
				'The up part acts like a ball thrown straight up at 10.0 m/s: it rises for 10.0 ÷ 9.8 = 1.02 s and falls for the same time, so the ball is in the air for 2.04 s. All that time it moves across at a steady 17.3 m/s: 17.3 × 2.04 = 35.3 m.'
			],
			changes: [
				'− terrace and marbles',
				'+ a football kicked at 20 m/s, 30°',
				'+ the kick split into parts',
				'+ working'
			],
			metrics: kickMetrics(30),
			scene: {
				entities: {
					...flight(30),
					...triangle(),
					work: panel(
						465,
						40,
						310,
						[
							`$u_x = 20\\cos 30° = ${f1(K30.ux)}$ m/s`,
							`$u_y = 20\\sin 30° = ${f1(K30.uy)}$ m/s`,
							`Time: $2 \\times \\dfrac{${f1(K30.uy)}}{9.8} = ${f2(K30.T)}$ s`,
							`Range: $${f1(K30.ux)} \\times ${f2(K30.T)} = ${f1(K30.R)}$ m`,
							`Top: $\\dfrac{${f1(K30.uy)}^2}{2 \\times 9.8} = ${f2(K30.top)}$ m`
						],
						{ title: 'Kick: 20 m/s at 30°', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Change the angle',
			chapter: 'explore',
			title: 'Which angle kicks furthest?',
			body: [
				'Same speed, 20 m/s, but now you choose the angle. Drag the slider and watch where the ball lands.',
				'Low kicks are fast across but come down quickly. High kicks stay up long but move across slowly. <b>45° goes furthest: 40.8 m.</b> And 30° and 60° land at the same spot, 35.3 m away, though the 60° kick climbs three times as high.'
			],
			callout: {
				kind: 'tip',
				text: 'Two angles that add up to 90°, like 30° and 60° or 15° and 75°, give the same range. With real air the best angle is a little less than 45°, and the path comes down more steeply than it went up.'
			},
			changes: [
				'− the velocity triangle',
				'+ angle slider',
				'~ path, range and height follow the angle'
			],
			metrics: angleStep(30).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'deg', label: 'Kick angle (°)', min: 10, max: 80, step: 5, value: 30 }]
			},
			scene: angleStep(30).scene,
			live: (v) => angleStep(Number(v.deg))
		},
		{
			short: 'At the top',
			chapter: 'predict',
			title: 'How fast is the ball moving at the top?',
			body: [
				'At the top of its path the ball stops rising and starts to come down. At that instant, what is its velocity?'
			],
			revealBody: [
				'At the top the up part has run out, but the across part is still <b>17.3 m/s</b>: the ball moves straight across, at its slowest speed of the whole flight. Its acceleration is still 9.8 m/s² downwards, as in any free fall.'
			],
			callout: {
				kind: 'insight',
				text: 'On the way down the up part comes back, now pointing down. The ball lands at 20 m/s, 30° below the horizontal: the kick in a mirror.'
			},
			changes: [
				'− angle slider',
				'+ the ball at the top',
				'~ (after you answer) velocity arrows along the path'
			],
			metrics: TOP_METRICS,
			predict: {
				question: 'At the very top, the ball’s velocity is…',
				choices: [
					{
						text: '0 m/s: it stops for an instant',
						hint: 'Only the upward part of the velocity runs out. Nothing has changed the across part.'
					},
					{ text: '17.3 m/s, straight across', correct: true },
					{
						text: '10.0 m/s, straight up',
						hint: 'At the top the ball has stopped rising, so its up part is 0 there.'
					},
					{
						text: '20 m/s: the speed never changes',
						hint: 'The up part shrinks on the way up, so the ball slows down until it reaches the top.'
					}
				]
			},
			scene: { entities: { ...topScene(false), work: topPanel(false) } },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: { ...topScene(true), work: topPanel(true) } } } : {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A projectile does <b>two motions at once</b>: steady across, free fall down.</li><li>A ball thrown sideways and a ball dropped from the same height <b>land together</b>.</li><li>The fall decides the time. Then distance across = speed across × time.</li><li>Split a launch velocity: $u_x = u\\cos\\theta$ across, $u_y = u\\sin\\theta$ up.</li><li>With no air, 45° gives the longest range; 30° and 60° land at the same place.</li><li>At the top, the velocity is not zero: it is the across part.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a path that curves for ever without landing. Moving in a circle.'
			},
			changes: ['− top-of-path readout', '+ recap card'],
			metrics: kickMetrics(30),
			scene: {
				entities: {
					...topScene(true),
					rules: panel(
						525,
						40,
						250,
						[
							'Across: steady speed',
							'Down: free fall',
							'Same clock for both',
							'$u_x = u\\cos\\theta$, $u_y = u\\sin\\theta$',
							'Furthest at 45° (no air)',
							'At the top: $v = u_x$'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A football kicked at 20 m/s at 75° lands at the same spot as one kicked at the same speed at…',
			choices: [{ text: '15°', correct: true }, { text: '25°' }, { text: '45°' }, { text: '60°' }],
			explain:
				'Angles that add up to 90° give the same range (like 30° and 60°), so 75° pairs with 15°.'
		},
		{
			kind: 'number',
			question:
				'A stone is thrown straight out sideways at 5 m/s from the top of a cliff 19.6 m high. How far from the foot of the cliff does it land? (Take $g = 9.8$ m/s², ignore air.)',
			answer: 10,
			tolerance: 0.1,
			unit: 'm',
			explain:
				'The fall decides the time: $19.6 = \\tfrac12 \\times 9.8 \\times t^2$, so $t = 2$ s. Across: $5 \\times 2 = 10$ m.'
		}
	]
};

export default lesson;
