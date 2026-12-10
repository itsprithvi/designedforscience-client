import type { Entity } from '@dfs/engine';
import { counter, numberLine, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-relativity-and-cosmos/03-time-dilation.md
 * No physics kit yet: a light clock is two mirror `segment`s with a light
 * pulse `counter`; one tick seen from the ground is a zigzag of two
 * `segment`s from a ghost copy of the clock (where the tick began) to the
 * clock (where it ends). Ids stay fixed (a* = the ship's clock, b* = the
 * ground clock) so the clocks slide between steps.
 *
 * c = 3.00 × 10⁸ m/s; mirrors 1.5 m apart, so one tick at rest is 10 ns.
 * Clock scale 60 units per metre (1.5 m = 90 units). Sky: 34 units per km.
 */

type Entities = Record<string, Entity>;

const S = 60;
const GAP = 1.5 * S;
const gammaOf = (v: number) => 1 / Math.sqrt(1 - v * v);
/** How far the clock moves in one tick (scene units): v·γ·T₀ with T₀ = 10 ns. */
const tickWidth = (v: number) => v * 3e8 * 10e-9 * gammaOf(v) * S;

/**
 * One tick of a light clock whose top mirror is at y = top: the ghost where
 * the tick began (x0), the clock where it ends (x0 + w), the zigzag between
 * them and the pulse back on the bottom mirror. w may be negative (moving left).
 */
function clockTick(p: string, x0: number, w: number, top: number, showPath = true): Entities {
	const bot = top + GAP;
	const x1 = x0 + w;
	const d = Math.abs(w) < 1 ? 8 : 0; // at rest, draw the up and down trips side by side
	const pathAlpha = showPath ? 1 : 0;
	const ghost = Math.abs(w) < 1 ? 0 : 0.3;
	return {
		[`${p}gT`]: segment(x0 - 30, top, x0 + 30, top, { width: 5, tone: 'blue', alpha: ghost }),
		[`${p}gB`]: segment(x0 - 30, bot, x0 + 30, bot, { width: 5, tone: 'blue', alpha: ghost }),
		[`${p}T`]: segment(x1 - 30, top, x1 + 30, top, { width: 5, tone: 'blue' }),
		[`${p}B`]: segment(x1 - 30, bot, x1 + 30, bot, { width: 5, tone: 'blue' }),
		[`${p}P1`]: segment(x0 - d, bot - 6, x0 + w / 2 - d, top + 6, {
			width: 2.5,
			arrow: 'end',
			tone: 'accent',
			alpha: pathAlpha
		}),
		[`${p}P2`]: segment(x0 + w / 2 + d, top + 6, x1 + d, bot - 6, {
			width: 2.5,
			arrow: 'end',
			tone: 'accent',
			alpha: pathAlpha
		}),
		[`${p}Dot`]: counter(x1, bot - 9, { r: 6, tone: 'accent' })
	};
}

/** The 1.5 m gap marked beside a clock at x, top mirror at y = top. */
function gapMark(x: number, top: number): Entities {
	return {
		gapA: segment(x - 45, top, x - 45, top + GAP, { width: 2, arrow: 'both' }),
		gapL: text(x - 52, top + GAP / 2, '1.5 m', { size: 15, anchor: 'end' })
	};
}

/** Speed arrow above a clock ending at x1 (top mirror at y = top): 100 units per c. */
function speedArrow(x1: number, top: number, v: number, dir = 1): Entities {
	const len = Math.max(1, v * 100);
	const y = top - 30;
	return {
		spd: segment(x1 - (dir * len) / 2, y, x1 + (dir * len) / 2, y, {
			width: 3,
			arrow: 'end',
			alpha: v > 0 ? 1 : 0
		}),
		spdL: text(x1, y - 20, v > 0 ? `${v}c` : 'at rest', { size: 16 })
	};
}

// ── Steps 1 and 7: the sky ─────────────────────────────────────────────────
const SKY_TOP = 60;
const KM = 34;
function sky(solved: boolean): Entities {
	return {
		scale: numberLine({
			x: 130,
			y: 400,
			width: 10 * KM,
			min: 0,
			max: 10,
			step: 2,
			vertical: true,
			labels: { 0: 'ground', 2: '2 km', 4: '4 km', 6: '6 km', 8: '8 km', 10: '10 km' }
		}),
		ground: segment(160, 400, 760, 400, { width: 2.5 }),
		muon: counter(300, SKY_TOP, { r: 9, tone: 'accent' }),
		muonL: text(318, SKY_TOP, 'muon made here', { size: 15, anchor: 'start', tone: 'accent' }),
		fall: solved
			? segment(300, SKY_TOP + 14, 300, SKY_TOP + 6.6 * KM, {
					width: 3,
					arrow: 'end',
					tone: 'accent'
				})
			: segment(300, SKY_TOP + 14, 300, 372, { width: 2.5, arrow: 'end', dashed: true }),
		fallL: text(318, 170, '6.6 km in one average life', {
			size: 15,
			anchor: 'start',
			tone: 'accent',
			alpha: solved ? 1 : 0
		}),
		mark: segment(270, SKY_TOP + 0.66 * KM, 330, SKY_TOP + 0.66 * KM, {
			width: 3,
			tone: 'error',
			alpha: solved ? 0.4 : 1
		}),
		markL: text(
			345,
			100,
			solved ? '660 m' : '660 m: as far as 2.2 μs takes it, even at light speed',
			{ size: 14, anchor: 'start', tone: 'error', alpha: solved ? 0.6 : 1 }
		),
		det: rect(275, 382, 50, 18, { tone: 'ink', fill: 0.3 }),
		detL: solved
			? text(265, 391, 'detector', { size: 15, anchor: 'end' })
			: text(340, 391, 'muons arrive here!', { size: 15, anchor: 'start' })
	};
}

// ── Step 3: the clock on a spaceship ───────────────────────────────────────
const X0 = 120;
const TOP = 150;
const W06 = tickWidth(0.6); // 2.25 m = 135 units

function moving(revealed: boolean) {
	const x1 = X0 + W06;
	return {
		scene: {
			entities: {
				head: text(400, 45, 'Seen from the ground', { size: 20 }),
				cabin: rect(x1 - 48, TOP - 14, 96, GAP + 28, { tone: 'blue', fill: 0.06 }),
				...clockTick('a', X0, W06, TOP, revealed),
				...gapMark(X0, TOP),
				...speedArrow(x1, TOP - 14, 0.6),
				slantL: text(146, 188, '1.875 m', {
					size: 15,
					anchor: 'end',
					tone: 'accent',
					alpha: revealed ? 1 : 0
				}),
				q: revealed
					? text(600, 210, 'one tick: 12.5 ns', { size: 30, tone: 'result' })
					: text(600, 210, 'one tick: ?', { size: 34, tone: 'unknown' })
			}
		},
		metrics: { v: '0.6c', own: '10 ns', ground: revealed ? '12.5 ns' : '?', gamma: '?' }
	};
}

// ── Step 4: any speed ──────────────────────────────────────────────────────
function tickNumbers(v: number) {
	const g = gammaOf(v);
	return { path: (3 * g).toFixed(2), tick: (10 * g).toFixed(1), g: g.toFixed(2) };
}

function anySpeed(v: number) {
	const w = tickWidth(v);
	const n = tickNumbers(v);
	return {
		scene: {
			entities: {
				head: text(400, 45, 'Seen from the ground', { size: 20 }),
				...clockTick('a', X0, w, TOP),
				...gapMark(X0, TOP),
				...speedArrow(X0 + w, TOP - 14, v),
				work: panel(
					545,
					250,
					230,
					[`path: ${n.path} m`, `tick: ${n.tick} ns`, `$\\gamma$ = ${n.tick} ÷ 10 = ${n.g}`],
					{ title: 'One tick, from the ground', size: 16 }
				)
			}
		},
		metrics: {
			v: v > 0 ? `${v}c` : '0 (at rest)',
			own: '10 ns',
			ground: `${n.tick} ns`,
			gamma: n.g
		}
	};
}

// ── Step 6: two clocks, two watchers ───────────────────────────────────────
type Watcher = 'ground' | 'ship';
const TOP_A = 80;
const TOP_B = 250;
function both(w: Watcher) {
	const fromGround = w === 'ground';
	return {
		scene: {
			entities: {
				head: text(400, 40, fromGround ? 'Watching from the ground' : 'Watching from the ship', {
					size: 20
				}),
				...(fromGround ? clockTick('a', X0, W06, TOP_A) : clockTick('a', 190, 0, TOP_A)),
				...(fromGround ? clockTick('b', 190, 0, TOP_B) : clockTick('b', X0 + W06, -W06, TOP_B)),
				aL1: text(
					340,
					TOP_A + 30,
					fromGround ? 'ship’s clock, moving at 0.6c →' : 'ship’s clock, at rest',
					{ size: 17, anchor: 'start' }
				),
				aL2: text(340, TOP_A + 60, fromGround ? '12.5 ns per tick' : '10 ns per tick', {
					size: 17,
					anchor: 'start',
					tone: fromGround ? 'error' : 'result'
				}),
				bL1: text(
					340,
					TOP_B + 30,
					fromGround ? 'ground clock, at rest' : '← ground clock, moving at 0.6c',
					{ size: 17, anchor: 'start' }
				),
				bL2: text(340, TOP_B + 60, fromGround ? '10 ns per tick' : '12.5 ns per tick', {
					size: 17,
					anchor: 'start',
					tone: fromGround ? 'result' : 'error'
				})
			}
		},
		metrics: { v: '0.6c', own: '10 ns', ground: '12.5 ns', gamma: '1.25' }
	};
}

const lesson: LessonInput = {
	id: 'time-dilation',
	title: 'Moving clocks run slow: the light clock',
	summary:
		'Muons are made 10 km up and live only 2.2 millionths of a second, too short to reach the ground even at light speed. Yet they rain down on you every minute. A clock made of light explains how.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['speed-of-light'],
	metrics: [
		{ key: 'v', label: 'Clock speed' },
		{ key: 'own', label: 'Time on board' },
		{ key: 'ground', label: 'Time seen from ground' },
		{ key: 'gamma', label: 'Slow-down factor γ' }
	],
	goals: [
		{ text: 'Find the tick of a light clock at rest: $T_0 = 2L/c$', step: 2 },
		{
			text: 'Predict whether a moving light clock ticks faster or slower, seen from the ground',
			step: 3
		},
		{
			text: 'Derive $T = \\gamma T_0$ with $\\gamma = 1/\\sqrt{1 - v^2/c^2}$ from Pythagoras’ theorem',
			step: 5
		},
		{ text: 'Explain why the muons reach the ground', step: 7 }
	],
	steps: [
		{
			short: 'Muons from the sky',
			chapter: 'problem',
			title: 'How do muons reach the ground?',
			body: [
				'About 10 km up, cosmic rays from space smash into air atoms and make tiny particles called <b>muons</b>. A muon lives only about 2.2 μs (millionths of a second) on average, then breaks up. They fly down at 99.5% of the speed of light.',
				'Even at the speed of light, 2.2 μs is enough for only 660 m. Yet about one muon passes through every square centimetre of the ground (and of you) each minute. <b>How do they get 10 km?</b>'
			],
			changes: ['+ the sky, 10 km high', '+ a muon, and how far it should get'],
			metrics: { v: '0.995c', own: '2.2 μs', ground: '?', gamma: '?' },
			scene: {
				entities: {
					...sky(false),
					q: text(620, 250, 'how?', { size: 40, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A clock made of light',
			chapter: 'insight',
			title: 'The simplest clock there is',
			body: [
				'To see what motion does to time, build the simplest clock: two mirrors 1.5 m apart, with a pulse of light bouncing between them. Each trip up and back is <b>one tick</b>.',
				'Light goes 3.0 m in each tick at $3.00 \\times 10^8$ m/s, so one tick takes $1.0 \\times 10^{-8}$ s: 10 ns (nanoseconds, billionths of a second). For mirrors a distance $L$ apart, the tick is $T_0 = 2L/c$.'
			],
			callout: {
				kind: 'concept',
				text: 'Anything that repeats can be a clock: a swinging pendulum, a quartz crystal, a beating heart. The light clock is the easiest one to reason about, because you know exactly how fast light goes.'
			},
			changes: ['− the sky', '+ a light clock', '+ working: one tick = 10 ns'],
			metrics: { v: '0 (at rest)', own: '10 ns', ground: '10 ns', gamma: '?' },
			scene: {
				entities: {
					...clockTick('a', 200, 0, TOP),
					...gapMark(200, TOP),
					mirT: text(240, TOP, 'mirror', { size: 15, anchor: 'start', tone: 'blue' }),
					mirB: text(240, TOP + GAP, 'mirror', { size: 15, anchor: 'start', tone: 'blue' }),
					work: panel(
						400,
						110,
						375,
						[
							'up and back: $2 \\times 1.5 = 3.0$ m',
							'time $= 3.0 \\div (3.00 \\times 10^8)$ s',
							'$= 1.0 \\times 10^{-8}$ s $= 10$ ns',
							'$T_0 = 2L/c$'
						],
						{ title: 'One tick', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'The clock moves',
			chapter: 'predict',
			title: 'Does the moving clock tick faster or slower?',
			body: [
				'Put the light clock on a spaceship flying past at $0.6c$. On board, the astronaut sees the light go straight up and down: 10 ns per tick, as before.',
				'Now watch the same clock from the ground. Remember: the light’s speed is $c$ for you too (last lesson). <b>Seen from the ground, how long does one tick take?</b>'
			],
			revealBody: [
				'<b>Longer: 12.5 ns.</b> From the ground, the clock moves sideways while the light travels, so the light goes along a slanted zigzag. Each slant is 1.875 m, longer than the 1.5 m gap.',
				'The light still goes at $c$, so the longer path takes longer: $3.75\\ \\text{m} \\div (3.00 \\times 10^8\\ \\text{m/s}) = 12.5$ ns. The moving clock <b>ticks slower</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'This is not about light taking time to reach your eyes. Ground clocks placed all along the path time the tick where it happens, with no delay to allow for. The slowing is in the moving clock itself.'
			},
			changes: [
				'− panel',
				'+ the clock on a spaceship at 0.6c',
				'~ (after you answer) the light’s zigzag path'
			],
			metrics: moving(false).metrics,
			predict: {
				question: 'Timed from the ground, one tick of the moving clock lasts…',
				choices: [
					{
						text: 'less than 10 ns: the clock is rushing along',
						hint: 'Follow the light: from the ground it goes up a slant and down a slant. Is that path longer or shorter than 3.0 m?'
					},
					{
						text: 'exactly 10 ns: a tick is a tick',
						hint: 'From the ground the light’s path is longer than 3.0 m, and its speed is still $c$. Can the time stay the same?'
					},
					{ text: 'more than 10 ns', correct: true },
					{
						text: 'more than 10 ns, but only because its light takes time to reach you',
						hint: 'Ground clocks right beside the moving clock time it on the spot, with no delay. The tick is still longer: the slowing is real.'
					}
				]
			},
			scene: moving(false).scene,
			live: ({ revealed }) => moving(revealed === true)
		},
		{
			short: 'Faster and faster',
			chapter: 'explore',
			title: 'Turn up the speed',
			body: [
				'Drag the speed from 0 up to $0.9c$. The faster the clock goes, the further it moves during each tick, the longer the zigzag, and the longer each tick lasts.',
				'At everyday speeds the change is too tiny to see. At $0.6c$ each tick takes 1.25 times as long; at $0.9c$, <b>2.29 times</b> as long: 22.9 ns instead of 10 ns.'
			],
			callout: {
				kind: 'tip',
				text: 'The number “how many times longer” is called $\\gamma$ (the Greek letter gamma). On board, every tick is still 10 ns.'
			},
			changes: ['− cabin', '+ a speed slider', '+ panel: path, tick and γ'],
			metrics: anySpeed(0.6).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'v', label: 'Speed (× c)', min: 0, max: 0.9, step: 0.1, value: 0.6 }]
			},
			scene: anySpeed(0.6).scene,
			live: (v) => anySpeed(Math.round(Math.max(0, Math.min(0.9, Number(v.v))) * 10) / 10)
		},
		{
			short: 'Pythagoras finds γ',
			chapter: 'derive',
			title: 'How much slower? Pythagoras’ theorem',
			body: [
				'In half a tick, timed from the ground, the light goes $cT/2$ along the slant while the clock moves $vT/2$ sideways and the light climbs $L$. These make a right-angled triangle, so <b>Pythagoras’ theorem</b> applies: $(cT/2)^2 = L^2 + (vT/2)^2$.',
				'Solve for $T$ (take the $(vT/2)^2$ to the left, then take square roots) and you get $T = \\gamma T_0$, where $\\gamma = 1/\\sqrt{1 - v^2/c^2}$. This is <b>time dilation</b>: dilation means stretching. At $0.6c$, $\\gamma = 1.25$, so 10 ns stretches to 12.5 ns.'
			],
			callout: {
				kind: 'insight',
				text: 'Since $v$ is less than $c$, $1 - v^2/c^2$ is less than 1, so $\\gamma$ is always at least 1. A moving clock always runs slow, never fast. And as $v$ gets close to $c$, $\\gamma$ grows without limit.'
			},
			changes: ['− the moving clock', '+ one half tick as a triangle', '+ working: T = γT₀'],
			metrics: { v: '0.6c', own: '10 ns', ground: '12.5 ns', gamma: '1.25' },
			scene: {
				entities: {
					tri: polygon([90, 390, 225, 390, 225, 210], { tone: 'accent', fill: 0.08 }),
					right: polygon([211, 390, 211, 376, 225, 376], { open: true, width: 1.5 }),
					triB: text(158, 414, '$vT/2$ = 1.125 m', { size: 15 }),
					triR1: text(235, 290, '$L$', { size: 16, anchor: 'start' }),
					triR2: text(235, 312, '1.5 m', { size: 15, anchor: 'start' }),
					triH1: text(140, 280, '$cT/2$', { size: 16, anchor: 'end', tone: 'accent' }),
					triH2: text(140, 302, '1.875 m', { size: 15, anchor: 'end', tone: 'accent' }),
					work: panel(
						300,
						60,
						475,
						[
							'Half a tick, from the ground, takes $T/2$',
							'Pythagoras: $(cT/2)^2 = L^2 + (vT/2)^2$',
							'$T = \\dfrac{2L/c}{\\sqrt{1 - v^2/c^2}} = \\dfrac{T_0}{\\sqrt{1 - v^2/c^2}}$',
							'So $T = \\gamma T_0$, with $\\gamma = 1/\\sqrt{1 - v^2/c^2}$',
							'$0.6c$: $\\gamma = 1/\\sqrt{1 - 0.36} = 1.25$'
						],
						{ size: 17, lineH: 38, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Whose clock is slow?',
			chapter: 'insight',
			title: 'Every clock, and both ways',
			body: [
				'Is it only light clocks? If the astronaut’s wristwatch kept 10 ns ticks while her light clock slowed, comparing them would tell her she was moving. The last two lessons say no experiment can. So <b>every</b> clock on board slows by the same $\\gamma$: watches, heartbeats, ageing.',
				'Now switch the watcher. To the astronaut, she is at rest and the <b>ground’s</b> clock moves, so the ground’s clock runs slow. Each sees the other’s clock run slow, and both are right.'
			],
			callout: {
				kind: 'warn',
				text: 'Time dilation is not a trick of signals or a broken clock. On board everything feels normal: 10 ns per tick. And neither clock is “really” the slow one: there is no true frame to decide.'
			},
			changes: [
				'− triangle',
				'+ two clocks: the ship’s and the ground’s',
				'+ switch: watch from the ground or the ship'
			],
			metrics: both('ground').metrics,
			interact: {
				kind: 'toggle',
				key: 'who',
				label: 'Watching from',
				value: 'ground',
				options: [
					{ value: 'ground', label: 'The ground' },
					{ value: 'ship', label: 'The ship' }
				]
			},
			scene: both('ground').scene,
			live: (v) => both(String(v.who) === 'ship' ? 'ship' : 'ground')
		},
		{
			short: 'The muons, solved',
			chapter: 'insight',
			title: 'Why the muons make it',
			body: [
				'A muon is a tiny clock: on its own time it lasts 2.2 μs on average. But it moves at $0.995c$, where $\\gamma = 10.0$. Timed from the ground, its life stretches ten times, to <b>22 μs</b>: long enough to cover 6.6 km on average.',
				'The 10 km trip takes 33.5 μs, about one and a half stretched lives, so <b>about 1 in 5</b> muons reach the ground, instead of 1 in 4 million. Detectors on mountains and at sea level count what time dilation predicts.'
			],
			callout: {
				kind: 'next',
				text: 'To the muon, its own clock is normal: it still lives 2.2 μs. So how does it cross 10 km of air? The next lesson’s answer: for the muon, the air is much thinner than 10 km.'
			},
			changes: ['− the two clocks', '+ the sky again', '+ the muon’s stretched life'],
			metrics: { v: '0.995c', own: '2.2 μs', ground: '22 μs', gamma: '10.0' },
			scene: {
				entities: {
					...sky(true),
					work: panel(
						400,
						210,
						375,
						[
							'$\\gamma = 1/\\sqrt{1 - 0.995^2} = 10.0$',
							'from the ground: $2.2 \\times 10.0 = 22$ μs',
							'10 km takes 33.5 μs: about 1.5 lives',
							'reach the ground: about 1 in 5',
							'without slowing: 1 in 4 million'
						],
						{ title: 'Muon at 0.995c', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A light clock ticks once every $T_0 = 2L/c$ on board.</li><li>Seen from the ground, a moving clock’s light goes a longer zigzag at the same $c$, so each tick <b>takes longer</b>.</li><li>Pythagoras gives $T = \\gamma T_0$ with <b>$\\gamma = 1/\\sqrt{1 - v^2/c^2}$</b>, never less than 1.</li><li>All clocks slow equally (watches, hearts, muons), and each watcher sees the other’s clocks run slow.</li><li>Muons reach the ground because their 2.2 μs lives stretch to 22 μs.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if moving clocks run slow, moving rulers must shrink, and the muon’s 10 km of air gets much shorter.'
			},
			changes: ['− the sky', '+ the moving clock', '+ recap card'],
			metrics: { v: '0.6c', own: '10 ns', ground: '12.5 ns', gamma: '1.25' },
			scene: {
				entities: {
					...clockTick('a', 80, W06, TOP),
					...speedArrow(80 + W06, TOP - 14, 0.6),
					tickL: text(150, TOP + GAP + 40, 'one tick: 12.5 ns', { size: 16, tone: 'accent' }),
					rules: panel(
						330,
						50,
						445,
						[
							'At rest: $T_0 = 2L/c$',
							'Moving: $T = \\gamma T_0$',
							'$\\gamma = 1/\\sqrt{1 - v^2/c^2} \\ge 1$',
							'Every clock slows, both ways',
							'Muons live 22 μs, not 2.2 μs'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A light clock ticks every 10 ns on board a ship moving at $0.6c$. How long does one tick last, timed from the ground?',
			answer: 12.5,
			tolerance: 0.05,
			unit: 'ns',
			explain:
				'$\\gamma = 1/\\sqrt{1 - 0.36} = 1/0.8 = 1.25$, so $T = \\gamma T_0 = 1.25 \\times 10 = 12.5$ ns.'
		},
		{
			kind: 'choice',
			question:
				'An astronaut on the moving ship watches clocks on Earth. To her, the Earth clocks…',
			choices: [
				{ text: 'run fast' },
				{ text: 'run slow', correct: true },
				{ text: 'run at the same rate' },
				{ text: 'stop' }
			],
			explain: 'It works both ways: each watcher sees the other’s clocks run slow.'
		},
		{
			kind: 'choice',
			question: 'Which of these values of $\\gamma$ is impossible?',
			choices: [{ text: '1' }, { text: '1.25' }, { text: '0.8', correct: true }, { text: '10' }],
			explain:
				'$\\gamma = 1/\\sqrt{1 - v^2/c^2}$ is never less than 1: moving clocks only ever run slow.'
		}
	]
};

export default lesson;
