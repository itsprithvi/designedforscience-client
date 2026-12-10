import type { Entity } from '@dfs/engine';
import {
	arc,
	axes,
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-oscillations-and-waves/02-pendulums-and-springs.md
 * No physics kit yet. The spring rig is the one from simple-harmonic-motion
 * (wall at x 60, middle of the motion at x 300, 10 units per cm): an open
 * zigzag polygon and a rect block whose side grows with the cube root of its
 * mass. The pendulum is the one from what-is-physics (ceiling, pin, string,
 * bob, faint ghost, dashed path); its ids (p*) stay fixed so its length and
 * angle tween between steps.
 *
 * Model: k = 50 N/m; T = 2π√(m/k): 0.5 kg → 0.63 s, 2 kg → 1.26 s.
 * Pendulum T = 2π√(L/g), g = 9.8 (Moon 1.6): 1 m → 2.01 s, Moon 4.97 s.
 * Big swings use the exact period (elliptic integral) for 10/30/60/90°.
 * Lab: L = 0.80 m, 20 swings 35.9 s → T = 1.795 s, g = 9.80 m/s².
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const G_MOON = 1.6;
const K0 = 50;
const A = 10; // cm

const springT = (m: number, k: number) => 2 * Math.PI * Math.sqrt(m / k);
const pendT = (L: number, g = G) => 2 * Math.PI * Math.sqrt(L / g);
const s2 = (t: number) => `${t.toFixed(2)} s`;
const kg = (m: number) => `${Number(m.toFixed(2))} kg`;
const gs = (g: number) => `${g} m/s²`;

const metrics = (mass: string, ts: string, tp: string, g: string) => ({ mass, ts, tp, g });

// ── The spring and block ────────────────────────────────────────────────────
const MID = 300;
const PX = 10;
const SPRING_Y = 373;
const bx = (x: number) => MID + PX * x;
const side = (m: number) => 50 * Math.cbrt(m / 0.5);

function zigzag(x1: number, x2: number, y: number): number[] {
	const lead = 10;
	const n = 12;
	const pts = [x1, y, x1 + lead, y];
	const step = (x2 - x1 - 2 * lead) / n;
	for (let i = 0; i < n; i++) pts.push(x1 + lead + step * (i + 0.5), y + (i % 2 ? 10 : -10));
	pts.push(x2 - lead, y, x2, y);
	return pts;
}

/** Wall, floor, spring (thicker when stiffer) and a block of mass m at +10 cm. */
function rig(m: number, k = K0): Entities {
	const s = side(m);
	const X = bx(A);
	return {
		wall: segment(60, 330, 60, 400, { width: 6 }),
		floor: segment(60, 400, 480, 400, { width: 3, tone: 'muted' }),
		spring: polygon(zigzag(63, X - s / 2, SPRING_Y), {
			open: true,
			width: 1.5 + k / 50,
			tone: 'muted'
		}),
		kL: text(160, 335, `k = ${k} N/m`, { size: 15, tone: 'muted' }),
		block: rect(X - s / 2, 400 - s, s, s, { tone: 'accent', fill: 0.5, label: kg(m) })
	};
}

// ── The pendulum ────────────────────────────────────────────────────────────
/** Pendulum from a pin at (x, top), string `len` units, pulled `deg` to the right. */
function pendulum(x: number, top: number, len: number, deg: number, lenLabel?: string): Entities {
	const a = (deg * Math.PI) / 180;
	const dx = len * Math.sin(a);
	const by = top + len * Math.cos(a);
	const out: Entities = {
		ceil: segment(x - 110, top, x + 110, top, { width: 5 }),
		pPath: arc(x, top, len, -90 - deg, -90 + deg, { tone: 'muted', dashed: true }),
		pGStr: segment(x, top, x - dx, by, { width: 2, tone: 'muted', alpha: 0.3 }),
		pGBob: counter(x - dx, by, { r: 16, tone: 'accent', alpha: 0.3 }),
		pStr: segment(x, top, x + dx, by, { width: 2 }),
		pPin: counter(x, top, { r: 4, tone: 'ink' }),
		pBob: counter(x + dx, by, { r: 16, tone: 'accent' })
	};
	if (lenLabel)
		out.pLen = text(x + dx / 2 + 14, top + len * 0.45, lenLabel, {
			size: 15,
			anchor: 'start',
			tone: 'muted'
		});
	return out;
}

const deg10cm = (Math.asin(0.1) * 180) / Math.PI; // 5.74°

// ── Steps 2 and 4: the position-time graph ──────────────────────────────────
const GF: Frame = { x: 90, y: 50, w: 640, h: 190, xmin: 0, xmax: 2, ymin: -12, ymax: 12 };
const curve = (m: number, k: number) =>
	sample(GF, (t) => A * Math.cos((2 * Math.PI * t) / springT(m, k)), 240);
const graph = () => axes(GF, { xstep: 0.25, ystep: 5, xlabel: 'time (s)', ylabel: 'x (cm)' });

function heavier(revealed: boolean) {
	return {
		entities: {
			...rig(2),
			graph: graph(),
			c05: plot(GF, curve(0.5, K0), { tone: 'blue' }),
			...(revealed ? { c2: plot(GF, curve(2, K0), { tone: 'accent' }) } : {}),
			t05: text(625, 320, `0.5 kg: T = ${s2(springT(0.5, K0))}`, { size: 18, tone: 'blue' }),
			t2: text(625, 365, revealed ? `2 kg: T = ${s2(springT(2, K0))}` : '2 kg: T = ? s', {
				size: 18,
				tone: revealed ? 'result' : 'unknown'
			})
		}
	};
}

function anySpring(m: number, k: number) {
	const T = springT(m, k);
	return {
		scene: {
			entities: {
				...rig(m, k),
				graph: graph(),
				c05: plot(GF, curve(0.5, K0), { tone: 'muted', dashed: true }),
				c2: plot(GF, curve(m, k), { tone: 'accent' }),
				t05: text(625, 320, '$T = 2\\pi\\sqrt{m/k}$', { size: 20 }),
				t2: text(625, 370, `= ${s2(T)}`, { size: 22, tone: 'result' })
			}
		},
		metrics: metrics(kg(m), s2(T), s2(pendT(1)), gs(G))
	};
}

// ── Step 5: forces on the bob ───────────────────────────────────────────────
const P5 = { x: 240, top: 40, len: 260, deg: 20 };
function forces(): Entities {
	const a = (P5.deg * Math.PI) / 180;
	const bxp = P5.x + P5.len * Math.sin(a);
	const byp = P5.top + P5.len * Math.cos(a);
	const W = 100; // weight arrow length
	const t = W * Math.sin(a); // part along the path
	return {
		...pendulum(P5.x, P5.top, P5.len, P5.deg),
		pPath: arc(P5.x, P5.top, P5.len, -90, -90 + P5.deg, {
			tone: 'blue',
			dashed: true,
			label: 'x'
		}),
		pGStr: segment(P5.x, P5.top, P5.x, P5.top + P5.len, {
			width: 1.5,
			tone: 'muted',
			dashed: true
		}),
		pGBob: counter(P5.x, P5.top + P5.len, { r: 4, tone: 'muted' }),
		theta: arc(P5.x, P5.top, 60, -90, -90 + P5.deg, { tone: 'muted', label: 'θ' }),
		wArr: segment(bxp, byp + 16, bxp, byp + 16 + W, { width: 3, arrow: 'end', tone: 'error' }),
		wL: text(bxp + 12, byp + 16 + W - 8, '$mg$', { size: 17, anchor: 'start', tone: 'error' }),
		tArr: segment(
			bxp - 18 * Math.cos(a),
			byp + 18 * Math.sin(a),
			bxp - (18 + t) * Math.cos(a),
			byp + (18 + t) * Math.sin(a),
			{ width: 3, arrow: 'end', tone: 'error', dashed: true }
		),
		tL: text(bxp - 92, byp + 64, '$mg\\sin\\theta$', { size: 17, tone: 'error' })
	};
}

// ── Step 6: Earth and Moon ──────────────────────────────────────────────────
const P6 = { x: 240, top: 70, len: 190 };
function moon(revealed: boolean) {
	const out: Entities = {
		...pendulum(P6.x, P6.top, P6.len, 10, '1 m'),
		tab: table(
			455,
			110,
			[
				['Where', '$g$', 'One swing'],
				['Earth', gs(G), s2(pendT(1))],
				['Moon', gs(G_MOON), revealed ? s2(pendT(1, G_MOON)) : '? s']
			],
			{ colW: [90, 115, 110], size: 17 }
		)
	};
	if (revealed) {
		out.sp1 = text(612, 285, `Spring on the Moon: ${s2(springT(0.5, K0))}`, {
			size: 17,
			tone: 'result'
		});
		out.sp2 = text(612, 325, '(no $g$ in $2\\pi\\sqrt{m/k}$)', { size: 16, tone: 'muted' });
	}
	return out;
}

// ── Step 7: big swings ──────────────────────────────────────────────────────
/** Complete elliptic integral of the first kind, by the arithmetic-geometric mean. */
function ellipK(k: number): number {
	let a = 1;
	let b = Math.sqrt(1 - k * k);
	for (let i = 0; i < 20; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
	return Math.PI / (2 * a);
}
const bigT = (deg: number) => pendT(1) * (2 / Math.PI) * ellipK(Math.sin((deg * Math.PI) / 360));

function bigSwing(deg: number) {
	const th = (deg * Math.PI) / 180;
	const less = (1 - Math.sin(th) / th) * 100;
	const T = bigT(deg);
	return {
		scene: {
			entities: {
				...pendulum(P6.x, P6.top, P6.len, deg),
				b1: text(615, 120, `pulled out to ${deg}° = ${th.toFixed(2)} rad`, { size: 18 }),
				b2: text(
					615,
					170,
					`$\\sin\\theta = ${Math.sin(th).toFixed(2)}$: ${less.toFixed(less < 10 ? 1 : 0)}% less than $\\theta$`,
					{ size: 18 }
				),
				b3: text(615, 230, `one swing: ${s2(T)}`, { size: 22, tone: 'accent' }),
				b4: text(615, 275, `formula says ${s2(pendT(1))}`, { size: 17, tone: 'muted' })
			}
		},
		metrics: metrics(kg(0.5), s2(springT(0.5, K0)), s2(T), gs(G))
	};
}

// ── Step 8: measure g ───────────────────────────────────────────────────────
const LAB_L = 0.8;
const LAB_T = 35.9 / 20; // 1.795 s
const LAB_G = (4 * Math.PI ** 2 * LAB_L) / LAB_T ** 2; // 9.80

function lab(revealed: boolean) {
	return {
		scene: {
			entities: {
				...pendulum(P6.x, P6.top, P6.len * LAB_L, 10, '0.80 m'),
				time: text(610, 75, '20 full swings: 35.9 s', { size: 20 }),
				work: panel(
					450,
					115,
					320,
					[
						`One swing: $T = 35.9 \\div 20 = ${LAB_T.toFixed(3)}$ s`,
						'$T = 2\\pi\\sqrt{L/g}$, so $g = \\frac{4\\pi^2 L}{T^2}$',
						revealed
							? `$g = 4\\pi^2 \\times 0.80 \\div 1.795^2 = ${LAB_G.toFixed(1)}\\ \\text{m/s}^2$`
							: '$g = \\ ?$'
					],
					{ title: 'Find g', size: 15, lineH: 42, highlight: revealed ? 2 : undefined }
				)
			}
		},
		metrics: metrics(
			kg(0.5),
			s2(springT(0.5, K0)),
			s2(pendT(LAB_L)),
			revealed ? gs(Number(LAB_G.toFixed(1))) : '?'
		)
	};
}

const lesson: LessonInput = {
	id: 'pendulums-and-springs',
	title: 'Pendulums and springs: what sets the period',
	summary:
		'A heavier load makes a spring bounce more slowly, but a heavier bob doesn’t slow a pendulum at all. Find out why, and use a pendulum to measure gravity.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['simple-harmonic-motion'],
	metrics: [
		{ key: 'mass', label: 'Mass' },
		{ key: 'ts', label: 'Spring period' },
		{ key: 'tp', label: 'Pendulum period' },
		{ key: 'g', label: 'Gravity' }
	],
	goals: [
		{
			text: 'Show that a spring’s period is $T = 2\\pi\\sqrt{m/k}$: heavier is slower, stiffer is faster',
			step: 3
		},
		{ text: 'Use $T = 2\\pi\\sqrt{m/k}$ for any mass and spring', step: 4 },
		{
			text: 'Show that a small pendulum swing is SHM with $T = 2\\pi\\sqrt{L/g}$, and why the mass cancels',
			step: 5
		},
		{ text: 'Predict that gravity changes a pendulum’s period but not a spring’s', step: 6 },
		{ text: 'Know that the pendulum formula only works for small swings', step: 7 },
		{ text: 'Measure $g$ by timing a pendulum', step: 8 }
	],
	steps: [
		{
			short: 'Two oscillators',
			chapter: 'problem',
			title: 'Why does mass matter for one and not the other?',
			body: [
				'You have met two oscillators. The 0.5 kg block on its spring takes 0.63 s per cycle. A 1 m pendulum takes 2.01 s per swing, and in the first lesson of the course you found that its bob’s mass makes no difference.',
				'Both are simple harmonic motion. So what sets each <b>period</b>, the time for one full cycle?'
			],
			callout: {
				kind: 'concept',
				text: 'We still ignore friction and air, and the spring’s own mass. Small swings only, for now.'
			},
			changes: ['+ block on a spring', '+ 1 m pendulum', '+ the question'],
			metrics: metrics(kg(0.5), s2(springT(0.5, K0)), s2(pendT(1)), gs(G)),
			scene: {
				entities: {
					...rig(0.5),
					sT: text(270, 290, `one cycle: ${s2(springT(0.5, K0))}`, { size: 18, tone: 'result' }),
					...pendulum(640, 50, 250, deg10cm, '1 m'),
					pM: text(640, 345, '0.5 kg', { size: 15, tone: 'muted' }),
					pT: text(640, 385, `one swing: ${s2(pendT(1))}`, { size: 18, tone: 'result' }),
					q1: text(250, 80, 'What sets the period?', { size: 24 }),
					q2: text(250, 130, 'mass? · stiffness? · length? · gravity?', {
						size: 17,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'A heavier load',
			chapter: 'predict',
			title: 'Four times the mass on the spring',
			body: [
				'Load the same spring with 2 kg instead of 0.5 kg: four times the mass. An auto-rickshaw filling up with passengers does this to its springs. Pull it to 10 cm and let go. How long is one cycle now?'
			],
			revealBody: [
				'<b>1.26 s: twice as long, not four times.</b> The same spring pulls with the same force at each position, but four times the mass gets only a quarter of the acceleration. It moves more slowly, so each cycle takes longer.',
				'A quarter of the acceleration gives half the speed, not a quarter. The next step shows why the period only doubles.'
			],
			changes: [
				'− pendulum and question',
				'~ block: 0.5 kg → 2 kg',
				'+ graph of the 0.5 kg block',
				'~ (after you answer) + the 2 kg curve'
			],
			metrics: metrics(kg(2), '?', s2(pendT(1)), gs(G)),
			predict: {
				question: 'With 2 kg on the spring, one cycle takes…',
				choices: [
					{
						text: '0.63 s: mass doesn’t change the period, as with a pendulum',
						hint: 'A pendulum’s pull grows with its mass. A spring’s doesn’t: it pulls with $kx$, whatever is on the end.'
					},
					{
						text: '2.51 s: four times the mass, four times as long',
						hint: 'It does get a quarter of the acceleration, but speed and time don’t scale the same way. Think of $T = 2\\pi/\\omega$ with $\\omega^2 = k/m$.'
					},
					{ text: '1.26 s: twice as long', correct: true },
					{
						text: '0.31 s: heavier, so it hits harder and moves faster',
						hint: 'The spring’s force doesn’t depend on the mass. The same force on more mass gives less acceleration.'
					}
				]
			},
			scene: heavier(false),
			live: ({ revealed }) =>
				revealed
					? {
							scene: heavier(true),
							metrics: metrics(kg(2), s2(springT(2, K0)), s2(pendT(1)), gs(G))
						}
					: {}
		},
		{
			short: 'Why the square root',
			chapter: 'derive',
			title: 'The spring’s period: $T = 2\\pi\\sqrt{m/k}$',
			body: [
				'In the last lesson you found the spring’s rule, $a = -\\frac{k}{m}x$, and the rule of SHM, $a = -\\omega^2 x$. They are the same rule when $\\omega^2 = \\frac{k}{m}$.',
				'The period is one turn of the circle, $T = \\frac{2\\pi}{\\omega}$, so <b>$T = 2\\pi\\sqrt{\\frac{m}{k}}$</b>. For 2 kg: $2\\pi\\sqrt{2 \\div 50} = 2\\pi \\times 0.2 = 1.26$ s.',
				'Mass is under the square root: four times the mass gives $\\sqrt{4} = 2$ times the period. A <b>stiffer</b> spring (bigger $k$) gives a shorter period.'
			],
			callout: {
				kind: 'insight',
				text: 'Units check: $\\sqrt{\\frac{\\text{kg}}{\\text{N/m}}} = \\sqrt{\\frac{\\text{kg}\\cdot\\text{m}}{\\text{kg}\\cdot\\text{m/s}^2}} = \\sqrt{\\text{s}^2} = \\text{s}$. A time, as it must be.'
			},
			changes: ['− graph', '+ “spring period” working', '+ the two patterns'],
			metrics: metrics(kg(2), s2(springT(2, K0)), s2(pendT(1)), gs(G)),
			scene: {
				entities: {
					...rig(2),
					pat1: text(220, 90, 'mass × 4 → period × 2', { size: 19 }),
					pat2: text(220, 140, 'stiffness × 4 → period ÷ 2', { size: 19 }),
					work: panel(
						450,
						40,
						320,
						[
							'Spring: $a = -\\frac{k}{m}x$',
							'SHM: $a = -\\omega^2 x$',
							'So $\\omega^2 = \\frac{k}{m}$',
							'$T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{m}{k}}$',
							`2 kg: $2\\pi\\sqrt{2/50} = ${s2(springT(2, K0))}$`
						],
						{ title: 'Spring period', size: 16, lineH: 44, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Try any spring',
			chapter: 'explore',
			title: 'Heavier is slower, stiffer is faster',
			body: [
				'Change the mass and the stiffness. Watch the curve squeeze or stretch along the time axis, while its height, the amplitude, stays 10 cm.',
				'Doubling the mass and doubling $k$ together gives the <b>same period</b>: only the ratio $m/k$ matters. Car makers use this. A heavy truck gets stiff springs so that it doesn’t bounce slowly and sickeningly.'
			],
			callout: {
				kind: 'tip',
				text: 'To halve the period, you need four times the stiffness, or a quarter of the mass.'
			},
			changes: [
				'− working',
				'+ graph with the 0.5 kg curve for comparison',
				'+ mass and stiffness sliders'
			],
			metrics: anySpring(0.5, K0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'm', label: 'Mass (kg)', min: 0.25, max: 2, step: 0.25, value: 0.5 },
					{ key: 'k', label: 'Stiffness k (N/m)', min: 25, max: 200, step: 25, value: 50 }
				]
			},
			scene: anySpring(0.5, K0).scene,
			live: (v) => anySpring(Number(v.m), Number(v.k))
		},
		{
			short: 'The pendulum',
			chapter: 'derive',
			title: 'Why a pendulum is like a spring',
			body: [
				'Gravity pulls the bob straight down with its weight, $mg$. The string takes the part along the string. The part along the bob’s path, <b>$mg\\sin\\theta$</b>, pulls it back towards the middle.',
				'For small swings, $\\sin\\theta$ is almost exactly the angle in radians, $\\frac{x}{L}$. So the pull back is $\\frac{mg}{L}x$: proportional to $x$, like a spring with $k = \\frac{mg}{L}$. That is SHM.',
				'Now the mass is in the pull <b>and</b> in the thing being moved, so it cancels: $\\omega^2 = \\frac{g}{L}$ and $T = 2\\pi\\sqrt{\\frac{L}{g}} = 2.01$ s.'
			],
			callout: {
				kind: 'warn',
				text: 'A heavier bob does not swing more slowly. Twice the mass gets twice the pull back, so it has exactly the same acceleration, like heavy and light things falling together.'
			},
			changes: [
				'− spring, block and graph',
				'+ pendulum pulled to 20°',
				'+ weight and its part along the path',
				'+ “pendulum period” working'
			],
			metrics: metrics(kg(0.5), s2(springT(0.5, K0)), s2(pendT(1)), gs(G)),
			scene: {
				entities: {
					...forces(),
					work: panel(
						430,
						40,
						340,
						[
							'Pull back: $F = -mg\\sin\\theta$',
							'Small swings: $\\sin\\theta \\approx \\theta = \\frac{x}{L}$',
							'$F = -\\frac{mg}{L}\\,x$: spring, $k = \\frac{mg}{L}$',
							'$\\omega^2 = \\frac{k}{m} = \\frac{mg}{Lm} = \\frac{g}{L}$',
							`$T = 2\\pi\\sqrt{\\frac{L}{g}} = 2\\pi\\sqrt{\\frac{1}{9.8}} = ${s2(pendT(1))}$`
						],
						{ title: 'Pendulum period', size: 15, lineH: 46, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'On the Moon',
			chapter: 'predict',
			title: 'Take the pendulum to the Moon',
			body: [
				'On the Moon, gravity is much weaker: $g = 1.6\\ \\text{m/s}^2$ instead of 9.8 m/s². An astronaut sets up the same 1 m pendulum. How long does one swing take?'
			],
			revealBody: [
				`<b>${s2(pendT(1, G_MOON))}.</b> Weaker gravity gives a weaker pull back, so the bob speeds up more gently. $T = 2\\pi\\sqrt{1 \\div 1.6} = ${pendT(1, G_MOON).toFixed(2)}$ s. Gravity is 6.1 times weaker, and $\\sqrt{6.1} = 2.47$, so the swing takes 2.47 times as long.`,
				'The block on its spring would still take 0.63 s on the Moon. A spring’s pull doesn’t come from gravity.'
			],
			changes: [
				'− arrows and working',
				'~ pendulum smaller',
				'+ Earth and Moon table',
				'~ (after you answer) “? s” → “4.97 s”',
				'~ (after you answer) + the spring on the Moon'
			],
			metrics: metrics(kg(0.5), s2(springT(0.5, K0)), '?', gs(G_MOON)),
			predict: {
				question: 'On the Moon, one swing takes…',
				choices: [
					{
						text: '2.01 s: only the length matters',
						hint: 'The pull back is $mg\\sin\\theta$. With weaker $g$ the pull is weaker, so the swing is slower.'
					},
					{
						text: '12.3 s: gravity is 6.1 times weaker, so 6.1 times as long',
						hint: '$g$ is under a square root in $T = 2\\pi\\sqrt{L/g}$, so the time grows by $\\sqrt{6.1}$, not 6.1.'
					},
					{ text: `${s2(pendT(1, G_MOON))}`, correct: true }
				]
			},
			scene: { entities: moon(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: moon(true) },
							metrics: metrics(kg(0.5), s2(springT(0.5, K0)), s2(pendT(1, G_MOON)), gs(G_MOON))
						}
					: {}
		},
		{
			short: 'Big swings',
			chapter: 'explore',
			title: 'Only for small swings',
			body: [
				'The formula used $\\sin\\theta \\approx \\theta$. Pick bigger and bigger swings and compare the two.',
				'At 10° they agree to 0.5% and the swing takes 2.01 s. At 60°, $\\sin\\theta$ is 17% smaller than $\\theta$: the pull back is weaker than the spring-like rule says, so the swing is <b>slower</b>, 2.15 s.'
			],
			callout: {
				kind: 'warn',
				text: '$T = 2\\pi\\sqrt{L/g}$ is only for small swings. Below about 15° it is better than 0.5%. Big swings take longer, so a big swing isn’t quite SHM.'
			},
			changes: ['− table', '+ swing-size choices', '+ $\\sin\\theta$ and period readouts'],
			metrics: bigSwing(60).metrics,
			interact: {
				kind: 'toggle',
				key: 'deg',
				label: 'Pulled out to',
				value: '60',
				options: [
					{ value: '10', label: '10°' },
					{ value: '30', label: '30°' },
					{ value: '60', label: '60°' },
					{ value: '90', label: '90°' }
				]
			},
			scene: bigSwing(60).scene,
			live: (v) => bigSwing(Number(v.deg))
		},
		{
			short: 'Measure g',
			chapter: 'technique',
			title: 'Weigh gravity with a piece of string',
			body: [
				'This is a classic school experiment. Riya hangs a bob on a 0.80 m string and times 20 full swings: 35.9 s. Timing 20 swings and dividing makes her reaction time matter 20 times less.',
				'Square $T = 2\\pi\\sqrt{L/g}$ and rearrange: $g = \\frac{4\\pi^2 L}{T^2}$. Work out $g$ from her numbers.'
			],
			revealBody: [
				'<b>$g = 9.8\\ \\text{m/s}^2$.</b> A string, a weight and a stopwatch measure the pull of the whole Earth.'
			],
			changes: ['− big-swing readouts', '~ string: 1 m → 0.80 m', '+ timing and “find g” working'],
			metrics: lab(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'g = … m/s²',
				answer: 9.8,
				tolerance: 0.1,
				hints: [
					{ values: [17.6], text: 'Square the period: divide by $1.795^2$, not by 1.795.' },
					{
						values: [1.56],
						text: 'The top is $4\\pi^2 L$, not $2\\pi L$: squaring $2\\pi$ gives $4\\pi^2$.'
					},
					{
						values: [0.0245, 0.02],
						text: 'Use the time for one swing, 1.795 s, not for all 20.'
					}
				],
				otherHint: 'Work out $4\\pi^2 \\times 0.80$, then divide by $1.795 \\times 1.795$.'
			},
			scene: lab(false).scene,
			live: ({ revealed }) => lab(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A spring: $\\omega^2 = \\frac{k}{m}$, so <b>$T = 2\\pi\\sqrt{m/k}$</b>. Heavier is slower; stiffer is faster.</li><li>Four times the mass gives twice the period: the mass is under a square root.</li><li>A pendulum’s pull back is $mg\\sin\\theta \\approx \\frac{mg}{L}x$, so small swings are SHM with <b>$T = 2\\pi\\sqrt{L/g}$</b>.</li><li>The bob’s mass cancels; gravity doesn’t. On the Moon a pendulum is slower, a spring isn’t.</li><li>Big swings take longer. Timing a pendulum measures $g = \\frac{4\\pi^2 L}{T^2}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: where is the energy as the block swings back and forth?'
			},
			changes: ['− lab working', '~ string back to 1 m', '+ recap card'],
			metrics: metrics(kg(0.5), s2(springT(0.5, K0)), s2(pendT(1)), gs(G)),
			scene: {
				entities: {
					...pendulum(P6.x, P6.top, P6.len, 10, '1 m'),
					rules: panel(
						430,
						50,
						340,
						[
							'Spring: $T = 2\\pi\\sqrt{m/k}$',
							'Pendulum: $T = 2\\pi\\sqrt{L/g}$',
							'Mass × 4 → spring period × 2',
							'Bob’s mass: no effect',
							'Weaker $g$: slower pendulum',
							'Small swings only (under 15°)'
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
			question: 'How must you change a pendulum to make its swing take twice as long?',
			choices: [
				{ text: 'make the string twice as long' },
				{ text: 'make the string four times as long', correct: true },
				{ text: 'make the bob twice as heavy' },
				{ text: 'make the string half as long' }
			],
			explain:
				'$T = 2\\pi\\sqrt{L/g}$: the length is under a square root, so 4 times the length gives $\\sqrt4 = 2$ times the period. The mass doesn’t matter.'
		},
		{
			kind: 'number',
			question:
				'A 2 kg mass hangs on a spring with $k = 200$ N/m. How long does one cycle take? (Round to 2 decimal places.)',
			answer: 0.63,
			tolerance: 0.01,
			unit: 's',
			explain: '$T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{2 \\div 200} = 2\\pi \\times 0.1 = 0.63$ s.'
		}
	]
};

export default lesson;
