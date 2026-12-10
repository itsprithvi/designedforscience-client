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
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-oscillations-and-waves/04-damping-and-resonance.md
 * No physics kit yet. The rig is the one from energy-in-shm (wall at x 60,
 * middle of the motion at x 300, 10 scene units per cm), without the ruler:
 * the graphs show the position. Damping is a teal tray of oil under the
 * block; the driver is a teal motor rect left of the wall. The swing in step 1
 * is the pendulum from pendulums-and-springs with a seat and a child.
 * Persistent ids: wall, floor, spring, block, oil, motor*, graph (x-t), rc
 * (resonance axes), xc, pk0–pk3, envU/envD, curve, curve2.
 *
 * Model: m = 0.5 kg, k = 50 N/m, ω0 = 10 rad/s, T = 0.628 s, f0 = 1.59 Hz.
 * Light damping keeps 80% of the amplitude per cycle: γ = ln 1.25 / T =
 * 0.355 /s. Heavy = critical: x = 10(1 + 10t)e^(−10t). Driven with F0/m =
 * 1 m/s² (1 cm static push): A = 1/√((ω0² − ω²)² + (2γω)²) m; peak 14.1 cm
 * at 1.59 Hz, 7.1 cm with 2γ.
 */

type Entities = Record<string, Entity>;

const M = 0.5; // kg
const K = 50; // N/m
const W0 = Math.sqrt(K / M); // 10 rad/s
const T = (2 * Math.PI) / W0; // 0.628 s
const F0 = 1 / T; // 1.59 Hz
const KEEP = 0.8; // amplitude kept per cycle (light damping)
const GAMMA = Math.log(1 / KEEP) / T; // 0.355 /s
const A0 = 10; // cm

/** Steady amplitude (cm) when pushed at f Hz, with damping factor `g`. */
const driven = (f: number, g = GAMMA) => {
	const w = 2 * Math.PI * f;
	return 100 / Math.sqrt((W0 * W0 - w * w) ** 2 + (2 * g * w) ** 2);
};
const PEAK = 100 / (2 * GAMMA * Math.sqrt(W0 * W0 - GAMMA * GAMMA)); // 14.1 cm

const energy = (amp: number) => 0.5 * K * (amp / 100) ** 2;
const J = (v: number) => `${Number(v.toFixed(3))} J`;
const cm1 = (v: number) => `${Number(v.toFixed(1))} cm`;
const hz = (f: number, d = 2) => `${f.toFixed(d)} Hz`;
const NAT = hz(F0);

const m4 = (amp: string, en: string, fpush: string, f0 = NAT) => ({ amp, energy: en, fpush, f0 });

// ── Step 1: the swing ───────────────────────────────────────────────────────
function swing(): Entities {
	const x = 200;
	const top = 50;
	const len = 250;
	const a = (25 * Math.PI) / 180;
	const dx = len * Math.sin(a);
	const by = top + len * Math.cos(a);
	const seat = (cx: number, alpha: number, id: string): Entities => ({
		[`${id}Rope`]: segment(x, top, cx, by, { width: 2, tone: alpha < 1 ? 'muted' : 'ink', alpha }),
		[`${id}Seat`]: rect(cx - 22, by, 44, 8, { tone: 'teal', fill: 0.7, alpha }),
		[`${id}Kid`]: counter(cx, by - 16, { r: 14, tone: 'accent', alpha })
	});
	return {
		bar: segment(x - 110, top, x + 110, top, { width: 5 }),
		path: arc(x, top, len, -115, -65, { tone: 'muted', dashed: true }),
		...seat(x - dx, 0.3, 'sg'),
		...seat(x + dx, 1, 'sw'),
		pin: counter(x, top, { r: 4, tone: 'ink' })
	};
}

// ── The spring, block and oil ───────────────────────────────────────────────
const MID = 300;
const PX = 10;
const BLOCK_TOP = 348;
const SPRING_Y = 373;
const bx = (x: number) => MID + PX * x;

function zigzag(x1: number, x2: number, y: number): number[] {
	const lead = 10;
	const n = 12;
	const pts = [x1, y, x1 + lead, y];
	const step = (x2 - x1 - 2 * lead) / n;
	for (let i = 0; i < n; i++) pts.push(x1 + lead + step * (i + 0.5), y + (i % 2 ? 10 : -10));
	pts.push(x2 - lead, y, x2, y);
	return pts;
}

/** Wall, floor, spring, block at x cm; optional oil tray and motor. */
function rig(x: number, o: { oil?: boolean; motor?: boolean } = {}): Entities {
	const X = bx(x);
	const oil = o.oil ?? true;
	const out: Entities = {
		wall: segment(60, 330, 60, 400, { width: 6 }),
		floor: segment(60, 400, 480, 400, { width: 3, tone: 'muted' }),
		oil: rect(140, 384, 330, 16, { tone: 'teal', fill: 0.35, width: 1, alpha: oil ? 1 : 0 }),
		oilL: text(455, 418, 'oil', { size: 14, tone: 'teal', alpha: oil ? 1 : 0 }),
		spring: polygon(zigzag(63, X - 25, SPRING_Y), { open: true, width: 2.5, tone: 'muted' }),
		block: rect(X - 25, BLOCK_TOP, 50, 50, { tone: 'accent', fill: 0.5, label: '0.5 kg' })
	};
	if (o.motor) {
		out.motor = rect(22, 345, 32, 50, { tone: 'teal', fill: 0.4, width: 2 });
		out.motorA = segment(27, 370, 49, 370, { width: 2, arrow: 'both', tone: 'ink' });
		out.motorL = text(24, 326, 'motor', { size: 14, anchor: 'start', tone: 'teal' });
	}
	return out;
}

// ── Steps 2–4: position against time ────────────────────────────────────────
const GF: Frame = { x: 90, y: 50, w: 640, h: 190, xmin: 0, xmax: 3, ymin: -12, ymax: 12 };
const graph = () => axes(GF, { xstep: 0.5, ystep: 5, xlabel: 'time (s)', ylabel: 'x (cm)' });

type Damp = 'none' | 'light' | 'heavy';
const motion: Record<Damp, (t: number) => number> = {
	none: (t) => A0 * Math.cos(W0 * t),
	light: (t) => A0 * KEEP ** (t / T) * Math.cos(W0 * t),
	heavy: (t) => A0 * (1 + W0 * t) * Math.exp(-W0 * t)
};
const CASE: Record<Damp, string> = {
	none: 'No damping: it never dies away',
	light: 'Light: 8 cm after one cycle',
	heavy: 'Heavy: creeps back, no swing'
};

function damping(d: Damp): Entities {
	return {
		...rig(A0, { oil: d !== 'none' }),
		graph: graph(),
		xc: plot(GF, sample(GF, motion[d], 300), { tone: 'blue', width: 2.5 }),
		say: text(625, 340, CASE[d], { size: 17 })
	};
}

/** Dots on the light-damping peaks; `n` of them labelled and visible. */
function peaks(n: number): Entities {
	const out: Entities = {};
	for (let i = 0; i <= 3; i++) {
		const a = A0 * KEEP ** i;
		const X = sx(GF, i * T);
		const Y = sy(GF, a);
		out[`pk${i}`] = counter(X, Y, {
			r: 6,
			tone: i === 3 ? 'result' : 'accent',
			alpha: i < n ? 1 : 0
		});
		if (i < n)
			out[`pkL${i}`] = text(X + 10, Y - 12, cm1(a), {
				size: 15,
				anchor: 'start',
				tone: i === 3 ? 'result' : 'accent'
			});
	}
	return out;
}

function threeCycles(revealed: boolean): Entities {
	return {
		...rig(A0),
		graph: graph(),
		xc: plot(GF, sample(GF, motion.light, 300), { tone: 'blue', width: 2.5 }),
		...peaks(revealed ? 4 : 2),
		say: text(625, 340, revealed ? 'after 3 cycles: 5.1 cm' : 'after 3 cycles: ? cm', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

const envelope = (s: number) => (t: number) => s * A0 * KEEP ** (t / T);

// ── Steps 5–9: driven ───────────────────────────────────────────────────────
const RF: Frame = { x: 90, y: 50, w: 641, h: 180, xmin: 0, xmax: 3, ymin: 0, ymax: 16 };
const resAxes = () =>
	axes(RF, { xstep: 0.5, ystep: 4, xlabel: 'push rate (Hz)', ylabel: 'amplitude (cm)' });
const resCurve = () =>
	plot(
		RF,
		sample(RF, (f) => driven(f), 600),
		{ tone: 'blue', width: 2.5 }
	);
const peakLabel = () =>
	text(sx(RF, 1.66), sy(RF, PEAK), `peak ${cm1(PEAK)} at ${NAT}`, {
		size: 15,
		anchor: 'start',
		tone: 'blue'
	});
const PEAK2 = 100 / (4 * GAMMA * Math.sqrt(W0 * W0 - 4 * GAMMA * GAMMA)); // 7.1 cm
const curve2 = () =>
	plot(
		RF,
		sample(RF, (f) => driven(f, 2 * GAMMA), 600),
		{
			tone: 'accent',
			dashed: true,
			width: 2.5
		}
	);
const curve2Label = () =>
	text(sx(RF, 1.85), sy(RF, PEAK2), `twice the damping: ${cm1(PEAK2)}`, {
		size: 15,
		anchor: 'start',
		tone: 'accent'
	});

const RATES = [0.5, 1.6, 3.0];
function pushTable(revealed: boolean): Entities {
	return {
		...rig(0, { motor: true }),
		tab: table(
			220,
			60,
			[['Push rate', 'Swing'], ...RATES.map((f) => [hz(f, 1), revealed ? cm1(driven(f)) : '? cm'])],
			{ colW: [200, 160], size: 18 }
		),
		note: text(400, 250, 'On its own, one push would move the block 1 cm.', {
			size: 17,
			tone: 'muted'
		})
	};
}

function resonance(f: number) {
	const a = driven(f);
	return {
		scene: {
			entities: {
				...rig(0, { motor: true }),
				rc: resAxes(),
				curve: resCurve(),
				peakL: peakLabel(),
				dot: counter(sx(RF, f), sy(RF, a), { r: 7, tone: 'accent' }),
				swingA: segment(bx(-a), 325, bx(a), 325, {
					width: 2.5,
					arrow: 'both',
					tone: 'accent',
					alpha: a >= 0.8 ? 1 : 0
				}),
				say: text(625, 340, `${hz(f, 1)} → ${cm1(a)}`, { size: 20, tone: 'result' })
			}
		},
		metrics: m4(cm1(a), J(energy(a)), hz(f, 1))
	};
}

const atPeak = m4(cm1(PEAK), J(energy(PEAK)), NAT);

const lesson: LessonInput = {
	id: 'damping-and-resonance',
	title: 'Damping, forced oscillations and resonance',
	summary:
		'A swing left alone dies away, yet small pushes at the right moments send it higher and higher. Find out where the energy goes, and why the timing of a push matters more than its size.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['energy-in-shm'],
	metrics: [
		{ key: 'amp', label: 'Amplitude' },
		{ key: 'energy', label: 'Energy' },
		{ key: 'fpush', label: 'Push rate' },
		{ key: 'f0', label: 'Natural freq.' }
	],
	goals: [
		{
			text: 'Describe damping: energy leaks into thermal stores, and the swing dies away',
			step: 2
		},
		{
			text: 'Show that light damping takes the same fraction of the amplitude every cycle',
			step: 4
		},
		{ text: 'Find the push rate that builds the biggest swing: the natural frequency', step: 5 },
		{
			text: 'Describe forced oscillations and resonance: a driven oscillator moves at the driving frequency, and swings most when it matches the natural frequency',
			step: 6
		},
		{ text: 'Explain how damping sets the height of the resonance peak', step: 7 }
	],
	steps: [
		{
			short: 'A swing in the park',
			chapter: 'problem',
			title: 'When should you push a swing?',
			body: [
				'Your little cousin sits on a swing (a jhoola) in the park. Left alone, each swing is a little smaller than the last, and soon it stops.',
				'But small pushes at the right moments make it go higher and higher. <b>Why does a swing die away</b>, and what are the right moments?'
			],
			callout: {
				kind: 'concept',
				text: 'With 2.2 m ropes, one swing there and back takes $T = 2\\pi\\sqrt{L/g} = 3.0$ s, as you found for pendulums.'
			},
			changes: ['+ swing pulled back', '+ the question'],
			metrics: m4('?', '?', '?', '?'),
			scene: {
				entities: {
					...swing(),
					q1: text(590, 120, 'Left alone: each swing is smaller', { size: 17, tone: 'muted' }),
					q2: text(590, 165, 'Pushed: higher and higher?', { size: 19 }),
					q3: text(590, 240, 'one swing: 3.0 s', { size: 19, tone: 'given' }),
					q4: text(590, 290, 'push every ? s', { size: 26, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Dying away',
			chapter: 'explore',
			title: 'Damping: where the energy leaks',
			body: [
				'Back to the 0.5 kg block on its 50 N/m spring, pulled to 10 cm, holding 0.25 J. Now it slides through oil. The oil drags on it and moves some energy into the oil’s <b>thermal store</b> every cycle. This is <b>damping</b>.',
				'Switch the damping. With light damping the swings shrink, but each cycle still takes 0.63 s. With heavy damping the block creeps back to the middle without swinging at all.'
			],
			callout: {
				kind: 'tip',
				text: 'A car’s shock absorbers are heavy dampers. After a speed breaker the car settles at once instead of bouncing up and down.'
			},
			changes: [
				'− swing',
				'+ block on a spring in oil',
				'+ graph of position against time',
				'+ damping switch'
			],
			metrics: m4('10 cm', J(energy(A0)), 'none'),
			interact: {
				kind: 'toggle',
				key: 'damp',
				label: 'Damping',
				value: 'light',
				options: [
					{ value: 'none', label: 'none' },
					{ value: 'light', label: 'light' },
					{ value: 'heavy', label: 'heavy' }
				]
			},
			scene: { entities: damping('light') },
			live: (v) => {
				const d = String(v.damp);
				return { scene: { entities: damping(d === 'none' || d === 'heavy' ? d : 'light') } };
			}
		},
		{
			short: 'Three cycles later',
			chapter: 'predict',
			title: 'How big after three cycles?',
			body: [
				'With light damping, the 10 cm swing is 8 cm one cycle later. How big is it after three cycles?'
			],
			revealBody: [
				'<b>5.1 cm.</b> Each cycle keeps <b>80%</b> of the amplitude; it doesn’t lose 2 cm each time. 10 → 8 → 6.4 → 5.12 cm. Smaller swings lose less, because the block moves more slowly through the oil.'
			],
			callout: {
				kind: 'warn',
				text: 'A damped swing doesn’t lose the same amount every cycle. It loses the same <b>fraction</b>, so it shrinks quickly at first and then more and more slowly.'
			},
			changes: [
				'− damping switch',
				'+ dots on the peaks',
				'~ (after you answer) + the dots at 2 and 3 cycles'
			],
			metrics: m4('?', '?', 'none'),
			predict: {
				question: 'After three cycles the amplitude is…',
				choices: [
					{
						text: '4 cm: 2 cm less every cycle',
						hint: 'Smaller swings move more slowly, so the oil drags less. The loss shrinks every cycle too.'
					},
					{ text: '5.1 cm', correct: true },
					{ text: '6.4 cm', hint: 'That’s after two cycles. One more: 80% of 6.4 cm.' }
				]
			},
			scene: { entities: threeCycles(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: threeCycles(true) },
							metrics: m4(cm1(A0 * KEEP ** 3), J(energy(A0 * KEEP ** 3)), 'none')
						}
					: {}
		},
		{
			short: 'The same fraction',
			chapter: 'derive',
			title: 'Why the same fraction every cycle',
			body: [
				'The oil’s drag grows with speed, and a swing of amplitude $A$ has speeds in proportion to $A$. So the energy lost in a cycle, drag × distance, grows as $A \\times A = A^2$.',
				'The energy stored, $\\tfrac12 kA^2$, grows as $A^2$ too. So every cycle loses the <b>same fraction</b> of what is left. Amplitude × 0.8 means energy × $0.8^2 = 0.64$: 0.25 J, then 0.16 J, then 0.10 J.'
			],
			callout: {
				kind: 'insight',
				text: 'After $n$ cycles, $A = 10 \\times 0.8^n$ cm. Something that shrinks by the same fraction each time decays <b>exponentially</b>, like the dashed curves through the peaks.'
			},
			changes: ['− rig', '+ dashed curves through the peaks', '+ “why the same fraction” working'],
			metrics: m4(cm1(A0 * KEEP ** 3), J(energy(A0 * KEEP ** 3)), 'none'),
			scene: {
				entities: {
					graph: graph(),
					xc: plot(GF, sample(GF, motion.light, 300), { tone: 'blue', width: 2.5 }),
					envU: plot(GF, sample(GF, envelope(1), 80), { tone: 'accent', dashed: true }),
					envD: plot(GF, sample(GF, envelope(-1), 80), { tone: 'accent', dashed: true }),
					...peaks(4),
					work: panel(
						40,
						272,
						720,
						[
							'Drag ∝ speed ∝ $A$, so energy lost per cycle ∝ $A^2$',
							'Energy stored $= \\tfrac12 kA^2$ ∝ $A^2$ too',
							'Amplitude × 0.8, energy × $0.8^2 = 0.64$ each cycle'
						],
						{ title: 'Why the same fraction', size: 16, lineH: 32, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Pushing in time',
			chapter: 'predict',
			title: 'Which rhythm builds the biggest swing?',
			body: [
				'Now a motor shakes the end of the spring back and forth. Its push is gentle: on its own it would move the block only 1 cm. You choose how many pushes per second.',
				'Which push rate builds the biggest swing?'
			],
			revealBody: [
				'<b>1.6 pushes per second</b>, the block’s own rhythm: its <b>natural frequency</b>, 1.59 Hz. Every push then arrives as the block moves the same way, so every push adds energy. The swing grows to about 14 cm.',
				'Too fast or too slow, and many pushes arrive at the wrong moment and take energy back out. At 3 Hz the block barely moves: 0.4 cm. For the swing in the park, the right moments are one push every 3.0 s.'
			],
			changes: [
				'− graph and working',
				'+ block in the middle, driven by a motor',
				'+ table of push rates',
				'~ (after you answer) the table fills in'
			],
			metrics: m4('?', '?', '?'),
			predict: {
				question: 'The biggest swing comes from pushing…',
				choices: [
					{
						text: '3 times a second: more pushes, more energy',
						hint: 'Fast pushes keep arriving while the block is still coming back towards the motor, so about half of them slow it down.'
					},
					{ text: '1.6 times a second, the block’s own rhythm', correct: true },
					{
						text: '0.5 times a second: slow, long pushes',
						hint: 'Slow pushes only carry the block along with the motor: about 1 cm, the size of the push itself.'
					}
				]
			},
			scene: { entities: pushTable(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pushTable(true) },
							metrics: m4(cm1(driven(1.6)), J(energy(driven(1.6))), hz(1.6, 1))
						}
					: {}
		},
		{
			short: 'Resonance',
			chapter: 'explore',
			title: 'Resonance',
			body: [
				'Move the push rate. After a few cycles the block always swings at the <b>motor’s rate</b>, not its own. How big it swings depends on how close the two rates are.',
				'The swing is biggest, 14.1 cm, when the push rate matches the natural frequency, 1.59 Hz. This is <b>resonance</b>. A push worth 1 cm builds a swing 14 times bigger.'
			],
			callout: {
				kind: 'concept',
				text: 'Well below the natural frequency, the block moves along with the push. Well above it, the block can’t keep up and hardly moves.'
			},
			changes: ['− table', '+ amplitude against push rate', '+ push-rate slider'],
			metrics: resonance(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'f', label: 'Push rate (Hz)', min: 0.5, max: 3, step: 0.1, value: 0.5 }]
			},
			scene: resonance(0.5).scene,
			live: (v) => resonance(Number(v.f))
		},
		{
			short: 'The height of the peak',
			chapter: 'derive',
			title: 'What sets the height of the peak?',
			body: [
				'Each cycle the motor puts energy in: its fixed push × distance, which grows as $A$. The oil takes energy out, which grows as $A^2$. The swing grows until the two match.',
				'Make the oil twice as draggy and the losses catch up at <b>half</b> the amplitude: the peak drops from 14.1 cm to 7.1 cm, and spreads wider.'
			],
			callout: {
				kind: 'insight',
				text: 'With no damping at all, nothing would stop the growth. Every real oscillator has some damping, so every real resonance peak has a top.'
			},
			changes: [
				'− rig and slider',
				'+ curve for twice the damping',
				'+ “energy in = energy out” working'
			],
			metrics: atPeak,
			scene: {
				entities: {
					rc: resAxes(),
					curve: resCurve(),
					peakL: peakLabel(),
					curve2: curve2(),
					curve2L: curve2Label(),
					work: panel(
						90,
						285,
						640,
						[
							'Push in per cycle: fixed force × distance ∝ $A$',
							'Oil out per cycle ∝ $A^2$',
							'They match at a fixed $A$: twice the damping, half the peak'
						],
						{ title: 'Energy in = energy out', size: 16, lineH: 32, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Resonance everywhere',
			chapter: 'insight',
			title: 'Useful, and sometimes dangerous',
			body: [
				'A sitar has extra strings under the played ones. When a note matches one of them, it rings by resonance and gives the sitar its shimmer. A radio picks out one station in a similar way.',
				'Resonance can break things too. Soldiers break step when they cross a bridge, so their marching can’t feed the bridge’s natural frequency. A bus panel rattles at one engine speed and goes quiet at others.'
			],
			callout: {
				kind: 'warn',
				text: 'Resonance doesn’t need a big force. It needs a <b>small push, in step, every cycle</b>: the 1 cm push built a 14 cm swing.'
			},
			changes: ['− working', '+ examples of resonance'],
			metrics: atPeak,
			scene: {
				entities: {
					rc: resAxes(),
					curve: resCurve(),
					peakL: peakLabel(),
					curve2: curve2(),
					curve2L: curve2Label(),
					ex1: text(410, 305, 'A sitar’s spare strings ring when a note matches them', {
						size: 17
					}),
					ex2: text(410, 350, 'Soldiers break step on a bridge', { size: 17 }),
					ex3: text(410, 395, 'A bus panel rattles at one engine speed', { size: 17 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Damping moves an oscillator’s energy into thermal stores, so its <b>amplitude dies away</b>.</li><li>Light damping takes the <b>same fraction</b> every cycle (here the amplitude keeps 80%) and hardly changes the period.</li><li>A driven oscillator settles to swing at the <b>driving frequency</b>.</li><li><b>Resonance:</b> the biggest swing comes when the driving frequency matches the natural frequency.</li><li>Less damping gives a taller, sharper peak: twice the damping, half the peak.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: an oscillation that travels. Waves, and the equation $y = A\\sin(kx - \\omega t)$.'
			},
			changes: ['− graph', '+ driven rig', '+ recap card'],
			metrics: atPeak,
			scene: {
				entities: {
					...rig(0, { motor: true }),
					rules: panel(
						470,
						50,
						300,
						[
							'Damping: energy → thermal',
							'Same fraction lost per cycle',
							'Driven: moves at the push rate',
							'Resonance: push rate $= f_0$',
							'2 × damping → $\\tfrac12$ the peak'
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
			question: 'A forced oscillator swings with the biggest amplitude when…',
			choices: [
				{ text: 'the push is as strong as possible' },
				{ text: 'the push rate matches its natural frequency', correct: true },
				{ text: 'the push rate is twice its natural frequency' },
				{ text: 'the push rate is as slow as possible' }
			],
			explain:
				'That is resonance: every push arrives as the oscillator moves the same way, so every push adds energy.'
		},
		{
			kind: 'number',
			question:
				'A damped swing keeps 90% of its amplitude each cycle. It starts at 20 cm. What is its amplitude after two cycles?',
			answer: 16.2,
			tolerance: 0.05,
			unit: 'cm',
			explain: 'The same fraction each cycle: $20 \\times 0.9 \\times 0.9 = 16.2$ cm.'
		}
	]
};

export default lesson;
