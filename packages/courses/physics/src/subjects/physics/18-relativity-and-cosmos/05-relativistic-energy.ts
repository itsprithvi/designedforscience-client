import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-relativity-and-cosmos/05-relativistic-energy.md
 * No physics kit yet: Bertozzi's racetrack is `rect`s (gun, timers), a
 * `segment` track and a `counter` electron; the energy–momentum triangle is a
 * `polygon` with coloured `segment` sides whose upright side follows pc.
 *
 * c = 3.00e8 m/s; electron mc² = 9.11e-31 × 9e16 = 8.2e-14 J = 0.51 MeV.
 * K = mc²: Newton v = √2 c = 1.41c (19.8 ns over 8.4 m); real γ = 2,
 * v = 0.866c (32.3 ns). LHC: 6.8 TeV / 938 MeV → γ = 7,250, v = 0.99999999c,
 * about 3 m/s slower than light. Sunlight on a 1 m² mirror: 2 × 1361 / c = 9 μN.
 */

type Entities = Record<string, Entity>;

// ── Steps 1–2: Bertozzi's racetrack ────────────────────────────────────────
function racetrack(revealed: boolean) {
	const lines = [
		'kinetic energy: $mc^2$ = 0.51 MeV',
		'$\\tfrac12 mv^2 = mc^2$, so $v = \\sqrt2\\,c = 1.41c$',
		'time over 8.4 m: 19.8 ns'
	];
	return {
		scene: {
			entities: {
				gun: rect(30, 95, 70, 50, { tone: 'ink', fill: 0.25 }),
				gunL: text(65, 165, 'electron gun', { size: 14 }),
				track: segment(100, 120, 700, 120, { width: 2.5 }),
				t1: rect(126, 100, 8, 40, { tone: 'muted', fill: 0.6 }),
				t2: rect(686, 100, 8, 40, { tone: 'muted', fill: 0.6 }),
				t1L: text(130, 85, 'timer', { size: 14, tone: 'muted' }),
				t2L: text(690, 85, revealed ? '32.3 ns' : 'timer', {
					size: 14,
					tone: revealed ? 'result' : 'muted'
				}),
				e: counter(revealed ? 665 : 155, 120, { r: 8, tone: 'accent' }),
				dim: segment(130, 182, 690, 182, { width: 2, arrow: 'both' }),
				dimL: text(410, 204, '8.4 m', { size: 15 }),
				newton: panel(
					40,
					225,
					440,
					revealed ? [...lines, 'measured: 32.3 ns, so $v = 0.87c$'] : lines,
					{ title: 'Newton’s prediction', size: 16, ...(revealed ? { highlight: 3 } : {}) }
				),
				meas: text(630, 320, revealed ? 'measured: 0.87c' : 'measured: ?', {
					size: 28,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: {
			ke: '1 mc²',
			newton: '1.41c',
			speed: revealed ? '0.87c' : '?',
			gamma: revealed ? '2' : '?'
		}
	};
}

// ── Step 3: energy against speed ───────────────────────────────────────────
const F3: Frame = { x: 70, y: 60, w: 420, h: 320, xmin: 0, xmax: 10, ymin: 0, ymax: 2 };
const realV = (k: number) => Math.sqrt(1 - 1 / (1 + k) ** 2);
const newtonV = (k: number) => Math.sqrt(2 * k);

/** K (× mc²) → γ, real v, Newton v, MeV, as printed in the storyboard. */
const ENERGIES: [number, string, string, string, string][] = [
	[0.25, '1.25', '0.600', '0.707', '0.13'],
	[0.5, '1.5', '0.745', '1.00', '0.26'],
	[1, '2', '0.866', '1.41', '0.51'],
	[2, '3', '0.943', '2.00', '1.0'],
	[4, '5', '0.980', '2.83', '2.0'],
	[9, '10', '0.995', '4.24', '4.6']
];

function nearestRow<T extends [number, ...unknown[]]>(rows: T[], x: number): T {
	return rows.reduce((best, r) => (Math.abs(r[0] - x) < Math.abs(best[0] - x) ? r : best));
}

function energyGraph(raw: number) {
	const [k, g, v, n, mev] = nearestRow(ENERGIES, raw);
	const nv = newtonV(k);
	return {
		scene: {
			entities: {
				ax: axes(F3, {
					xstep: 1,
					ystep: 0.5,
					xlabel: 'kinetic energy (× mc²)',
					ylabel: 'speed (× c)'
				}),
				cLine: plot(F3, [0, 1, 10, 1], { tone: 'error', dashed: true, width: 2 }),
				cLineL: text(340, 204, 'speed of light', { size: 15, tone: 'error' }),
				newtonC: plot(F3, sample(F3, newtonV, 80, 0, 2), { tone: 'muted', dashed: true }),
				newtonL: text(166, 80, 'Newton', { size: 15, anchor: 'start', tone: 'muted' }),
				realC: plot(F3, sample(F3, realV, 120), { tone: 'blue', width: 2.5 }),
				realL: text(300, 252, 'real', { size: 15, tone: 'blue' }),
				pN: point(F3, k, Math.min(nv, 2), { tone: 'muted', r: 6, alpha: nv <= 2 ? 1 : 0 }),
				pR: point(F3, k, realV(k), { tone: 'blue', r: 7 }),
				info: panel(
					520,
					90,
					255,
					[
						`energy: ${k} $mc^2$`,
						`= ${mev} MeV`,
						`Newton: ${n}$c$`,
						`real: ${v}$c$`,
						`$\\gamma$ = ${g}`
					],
					{ title: 'This electron', size: 15, highlight: 3 }
				),
				off: text(648, 340, nv > 2 ? 'Newton’s point: off the top' : '', {
					size: 14,
					tone: 'muted'
				})
			}
		},
		metrics: { ke: `${k} mc²`, newton: `${n}c`, speed: `${v}c`, gamma: g }
	};
}

// ── Steps 5, 6 and 8: the energy–momentum triangle ─────────────────────────
/** Speed (× c) → γ and pc (× mc²) as printed; the drawing uses exact values. */
const TRI: [number, string, string, string][] = [
	[0, '1', '0', '0'],
	[0.6, '1.25', '0.75', '0.25 mc²'],
	[0.8, '1.67', '1.33', '0.67 mc²'],
	[0.866, '2', '1.73', '1 mc²'],
	[0.943, '3', '2.83', '2 mc²']
];
const exactB = (b: number) => (b === 0.866 ? Math.sqrt(3) / 2 : b === 0.943 ? Math.sqrt(8) / 3 : b);

/** Right angle at (ox + base, oy); `base` units per mc². */
function triangle(ox: number, oy: number, base: number, b: number, alpha = 1): Entities {
	const be = exactB(b);
	const pc = be / Math.sqrt(1 - be * be);
	const rx = ox + base;
	const h = base * pc;
	const top = oy - h;
	const [, g, pcS] = nearestRow(TRI, b);
	return {
		triFill: polygon([ox, oy, rx, oy, rx, top], { tone: 'result', fill: 0.08, width: 0.5, alpha }),
		triBase: segment(ox, oy, rx, oy, { width: 3, tone: 'blue', alpha }),
		triUp: segment(rx, oy, rx, top, { width: 3, tone: 'accent', alpha: h > 0 ? alpha : 0 }),
		triHyp: segment(ox, oy, rx, top, { width: 3, tone: 'result', alpha: h > 0 ? alpha : 0 }),
		triBaseL: text(ox + base / 2, oy + 22, '$mc^2$', { size: 16, tone: 'blue', alpha }),
		triUpL: text(rx + 12, oy - h / 2, h > 0 ? `$pc$ = ${pcS}` : '$pc$ = 0', {
			size: 16,
			anchor: 'start',
			tone: 'accent',
			alpha
		}),
		triHypL: text(ox + base / 2 - 12, oy - h / 2 - 8, `$E$ = ${g}`, {
			size: 16,
			anchor: 'end',
			tone: 'result',
			alpha: h > 0 ? alpha : 0
		})
	};
}

function triangleScene(raw: number) {
	const [b, g, pc, ke] = nearestRow(TRI, raw);
	const eq = b === 0 || b === 0.6 ? '=' : '\\approx';
	return {
		scene: {
			entities: {
				...triangle(100, 400, 120, b),
				work: panel(
					400,
					80,
					375,
					[
						'$p = \\gamma m v$',
						`$v$ = ${b === 0 ? '0' : `${b}$c$`}, $\\gamma$ = ${g}`,
						`$pc$ = ${pc} $mc^2$, $E$ = ${g} $mc^2$`,
						`check: $${g}^2 ${eq} ${pc}^2 + 1^2$`
					],
					{ title: 'In units of $mc^2$', size: 16, highlight: 3 }
				)
			}
		},
		metrics: { ke, newton: '—', speed: b === 0 ? '0' : `${b}c`, gamma: g }
	};
}

// ── Step 7: γ against speed ────────────────────────────────────────────────
const F7: Frame = { x: 70, y: 60, w: 400, h: 320, xmin: 0, xmax: 1, ymin: 0, ymax: 12 };
const gammaOf = (b: number) => 1 / Math.sqrt(1 - b * b);

const lesson: LessonInput = {
	id: 'relativistic-energy',
	title: 'Energy, momentum and E = mc²',
	summary:
		'Give an electron enough energy and Newton says it should fly at 1.4 times the speed of light. It doesn’t. Where does the energy go?',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['length-contraction', 'mass-energy'],
	metrics: [
		{ key: 'ke', label: 'Kinetic energy' },
		{ key: 'newton', label: 'Newton says' },
		{ key: 'speed', label: 'Measured speed' },
		{ key: 'gamma', label: '$\\gamma$' }
	],
	goals: [
		{ text: 'Predict the speed of an electron given energy $mc^2$, and see Newton fail', step: 2 },
		{
			text: 'Use $E = \\gamma mc^2$ and kinetic energy $(\\gamma - 1)mc^2$, and see they match $\\tfrac12 mv^2$ at low speed',
			step: 4
		},
		{
			text: 'Link energy and momentum: $E^2 = (pc)^2 + (mc^2)^2$, a right-angled triangle',
			step: 5
		},
		{
			text: 'Explain why nothing with mass reaches $c$, and why light, with no mass, still has energy and momentum',
			step: 7
		}
	],
	steps: [
		{
			short: 'Bertozzi’s racetrack',
			chapter: 'problem',
			title: 'How fast does the electron go?',
			body: [
				'An electron gun gives each electron <b>0.51 MeV</b> of kinetic energy. That is exactly its own $mc^2$, the energy locked in its mass ($E = mc^2$, from the nuclear lessons).',
				'Newton’s $\\tfrac12 mv^2 = mc^2$ gives $v = \\sqrt2\\,c = 1.41c$: faster than light. A timer at each end of an 8.4 m track measures the real speed. <b>What does it find?</b>'
			],
			callout: {
				kind: 'concept',
				text: '1 MeV (a million electronvolts) is $1.6 \\times 10^{-13}$ J. An electron’s $mc^2$ is $9.11 \\times 10^{-31} \\times (3.00 \\times 10^8)^2 = 8.2 \\times 10^{-14}$ J, which is 0.51 MeV.'
			},
			changes: [
				'+ an electron gun and an 8.4 m track',
				'+ timers at both ends',
				'+ Newton’s prediction'
			],
			metrics: racetrack(false).metrics,
			scene: racetrack(false).scene
		},
		{
			short: 'Faster than light?',
			chapter: 'predict',
			title: 'What speed does the timer measure?',
			body: ['Newton says 1.41c. What does the timer really show?'],
			revealBody: [
				'The electron takes <b>32.3 ns</b>, so its speed is $8.4 \\div (32.3 \\times 10^{-9}) = 2.6 \\times 10^8$ m/s $= 0.87c$. Slower than light, and far slower than Newton said.',
				'Bertozzi kept adding energy: 1 MeV, 4.5 MeV, 15 MeV. The electrons got closer and closer to $c$, but <b>never reached it</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Energy does not turn into speed the way $\\tfrac12 mv^2$ says. Near $c$, extra energy buys almost no extra speed.'
			},
			changes: [
				'~ (after you answer) the electron reaches the far timer',
				'+ the measured time and speed'
			],
			metrics: racetrack(false).metrics,
			predict: {
				question: 'The timer shows…',
				choices: [
					{
						text: '1.41c: Newton is right',
						hint: 'Nothing has ever been timed going faster than light. Could Bertozzi’s electrons be the first?'
					},
					{
						text: 'exactly c: it speeds up to light speed and stops there',
						hint: 'Reaching exactly $c$ would need endless energy. The gun gave only 0.51 MeV.'
					},
					{ text: '0.87c', correct: true },
					{
						text: '0.5c: the energy turns into extra mass instead',
						hint: 'The electron’s mass stays the same. All 0.51 MeV is kinetic energy: the question is how fast that is.'
					}
				]
			},
			scene: racetrack(false).scene,
			live: ({ revealed }) => racetrack(revealed === true)
		},
		{
			short: 'Energy and speed',
			chapter: 'explore',
			title: 'More energy, but hardly more speed',
			body: [
				'Drag the slider to give the electron more energy. Newton’s speed (dashed) climbs past the speed of light at $1.41c$ and keeps going.',
				'The real speed (blue) bends over and <b>creeps towards $c$</b>. Nine times $mc^2$ gets the electron only to $0.995c$. At low energy the two curves start together.'
			],
			callout: {
				kind: 'insight',
				text: 'The slow-down is not friction or any force. Each extra joule still goes into the electron. It is the link between energy and speed that changes near $c$.'
			},
			changes: ['− the track', '+ energy–speed graph: Newton and real', '+ energy slider'],
			metrics: energyGraph(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'k',
						label: 'Kinetic energy (× mc²)',
						min: 0.25,
						max: 9,
						value: 1,
						snaps: ENERGIES.map(([k]) => k)
					}
				]
			},
			scene: energyGraph(1).scene,
			live: (v) => energyGraph(Number(v.k))
		},
		{
			short: 'Total energy',
			chapter: 'derive',
			title: 'Energy is γmc²',
			body: [
				'Einstein found that a moving body’s total energy is <b>$E = \\gamma mc^2$</b>. At rest $\\gamma = 1$, and this is $E = mc^2$: the rest energy. The rest is kinetic energy: $K = (\\gamma - 1)mc^2$.',
				'At everyday speeds $(\\gamma - 1)mc^2$ is almost exactly $\\tfrac12 mv^2$, so Newton works there. For the electron, $K = mc^2$ means $\\gamma = 2$, and $\\sqrt{1 - \\tfrac14} = 0.866$: <b>the measured $0.87c$</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Units check: $\\gamma$ has no unit, so $\\gamma mc^2$ is $\\text{kg} \\times (\\text{m/s})^2 = \\text{J}$, an energy.'
			},
			changes: ['− the graph', '+ stacked energy bar: rest + kinetic', '+ working: E = γmc²'],
			metrics: { ke: '1 mc²', newton: '1.41c', speed: '0.866c', gamma: '2' },
			scene: {
				entities: {
					rest: rect(80, 230, 80, 150, { tone: 'blue', fill: 0.3 }),
					restL: text(120, 305, '$mc^2$', { size: 17 }),
					kin: rect(80, 80, 80, 150, { tone: 'accent', fill: 0.3 }),
					kinL: text(120, 155, '$K$', { size: 17 }),
					brace: segment(182, 80, 182, 380, { width: 2, arrow: 'both', tone: 'result' }),
					braceL: text(194, 230, '$E = \\gamma mc^2$', {
						size: 16,
						anchor: 'start',
						tone: 'result'
					}),
					barL: text(120, 405, 'electron, $\\gamma = 2$', { size: 15 }),
					work: panel(
						330,
						60,
						445,
						[
							'total: $E = \\gamma mc^2$',
							'at rest, $\\gamma = 1$: $E = mc^2$',
							'kinetic: $K = (\\gamma - 1)mc^2$',
							'at $0.1c$: $\\gamma - 1 = 0.00504 \\approx \\tfrac12 (0.1)^2$',
							'electron: $K = mc^2$ → $\\gamma = 2$ → $v = 0.866c$'
						],
						{ size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'The energy triangle',
			chapter: 'explore',
			title: 'Energy and momentum make a right angle',
			body: [
				'Momentum grows the same way as energy: <b>$p = \\gamma mv$</b>. Drag the slider. The energy $E$, the momentum $pc$ and the rest energy $mc^2$ always fit a right-angled triangle: $E^2 = (pc)^2 + (mc^2)^2$.',
				'Why? $E^2 - (pc)^2 = \\gamma^2 m^2c^4(1 - v^2/c^2)$, and $\\gamma^2(1 - v^2/c^2) = 1$. So the difference is always $(mc^2)^2$: the bottom side never changes.'
			],
			callout: {
				kind: 'tip',
				text: 'This is Pythagoras: the longest side squared equals the other two squared and added. At $0.8c$, in units of $mc^2$: $\\gamma = \\tfrac53 = 1.67$, $pc = \\tfrac43 = 1.33$, and $(\\tfrac53)^2 = (\\tfrac43)^2 + 1^2$.'
			},
			changes: ['− the energy bar', '+ the energy–momentum triangle', '+ speed slider'],
			metrics: triangleScene(0.8).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'b',
						label: 'Speed (× c)',
						min: 0,
						max: 0.943,
						value: 0.8,
						snaps: TRI.map(([b]) => b)
					}
				]
			},
			scene: triangleScene(0.8).scene,
			live: (v) => triangleScene(Number(v.b))
		},
		{
			short: 'Light has no mass',
			chapter: 'insight',
			title: 'What if the mass is zero?',
			body: [
				'Light has <b>no mass</b>. Then the bottom side of the triangle vanishes and $E = pc$: light carries momentum $p = E/c$. Sunlight really pushes. On a 1 m² mirror in space near Earth it pushes with about 9 millionths of a newton.',
				'That is enough to steer a solar sail. Japan’s IKAROS sailed past Venus in 2010 pushed by sunlight alone.'
			],
			callout: {
				kind: 'warn',
				text: 'Old books say a body’s mass grows with speed. Physicists now keep the mass $m$ the same in every frame. What grows without limit is the energy $\\gamma mc^2$ and the momentum $\\gamma mv$.'
			},
			changes: [
				'~ the electron’s triangle fades',
				'+ light: a triangle with no bottom side',
				'+ panel: light’s momentum'
			],
			metrics: { ke: '—', newton: '—', speed: '1c (light)', gamma: '—' },
			scene: {
				entities: {
					...triangle(100, 400, 120, 0.943, 0.3),
					light: segment(330, 400, 330, 61, { width: 3, arrow: 'end', tone: 'accent' }),
					lightL: text(342, 230, 'light:', { size: 16, anchor: 'start', tone: 'accent' }),
					lightL2: text(342, 256, '$E = pc$', { size: 16, anchor: 'start', tone: 'accent' }),
					work: panel(
						470,
						90,
						305,
						[
							'light: $m = 0$',
							'so $E = pc$, or $p = E/c$',
							'sunlight on a 1 m² mirror:',
							'a push of 9 μN'
						],
						{ size: 16, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'The speed limit',
			chapter: 'insight',
			title: 'Why nothing with mass reaches c',
			body: [
				'As $v$ gets close to $c$, $\\gamma$ shoots up without limit, and so does the energy $\\gamma mc^2$. Reaching $c$ would take <b>infinite energy</b>. Nothing with mass can get there.',
				'The Large Hadron Collider near Geneva gives protons 7,250 times their rest energy. They reach 0.99999999$c$: about 3 m/s slower than light, and <b>never faster</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Light, with no mass, has no choice: it always moves at exactly $c$. Anything with mass always moves slower.'
			},
			changes: ['− the triangles', '+ graph of γ against speed', '+ panel: LHC protons'],
			metrics: { ke: '7,249 mc²', newton: '120c', speed: '0.99999999c', gamma: '7,250' },
			scene: {
				entities: {
					ax: axes(F7, { xstep: 0.2, ystep: 2, xlabel: 'speed (× c)', ylabel: 'γ' }),
					cLine: plot(F7, [1, 0, 1, 12], { tone: 'error', dashed: true, width: 2 }),
					cLineL: text(482, 75, '$c$', { size: 17, anchor: 'start', tone: 'error' }),
					gCurve: plot(F7, sample(F7, gammaOf, 160, 0, 0.9965), { tone: 'blue', width: 2.5 }),
					lhc: panel(
						505,
						90,
						270,
						[
							'rest energy: 938 MeV',
							'energy: 6.8 TeV',
							'$\\gamma$ = 7,250',
							'$v$ = 0.99999999$c$',
							'3 m/s slower than light'
						],
						{ title: 'Fastest protons (LHC)', size: 15, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Energy is not $\\tfrac12 mv^2$ near $c$: more energy brings the speed ever closer to $c$, never past it.</li><li>Total energy <b>$E = \\gamma mc^2$</b>: rest energy $mc^2$ plus kinetic energy $(\\gamma - 1)mc^2$.</li><li>At everyday speeds $(\\gamma - 1)mc^2 \\approx \\tfrac12 mv^2$, so Newton still works there.</li><li>Momentum $p = \\gamma mv$, and <b>$E^2 = (pc)^2 + (mc^2)^2$</b>. Light ($m = 0$) has $E = pc$.</li><li>The mass $m$ never changes. Reaching $c$ would take infinite energy.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: gravity. Einstein’s other big idea: mass bends space and time, and clocks run slower near the Earth.'
			},
			changes: ['− the γ graph', '+ the triangle, smaller', '+ recap card'],
			metrics: { ke: '1 mc²', newton: '1.41c', speed: '0.866c', gamma: '2' },
			scene: {
				entities: {
					...triangle(70, 330, 90, 0.8),
					rules: panel(
						330,
						60,
						445,
						[
							'$K = (\\gamma - 1)mc^2 \\approx \\tfrac12 mv^2$ when slow',
							'$E = \\gamma mc^2$; at rest $E = mc^2$',
							'$p = \\gamma mv$; $E^2 = (pc)^2 + (mc^2)^2$',
							'Light: $E = pc$',
							'Mass never changes; $c$ is out of reach'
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
				'An electron ($mc^2 = 0.51$ MeV) moves with $\\gamma = 3$. What is its kinetic energy?',
			answer: 1.02,
			tolerance: 0.01,
			unit: 'MeV',
			explain: '$K = (\\gamma - 1)mc^2 = 2 \\times 0.51 = 1.02$ MeV.'
		},
		{
			kind: 'choice',
			question: 'You keep giving an electron more and more energy. Its speed…',
			choices: [
				{ text: 'grows without limit' },
				{ text: 'passes $c$ once its kinetic energy is bigger than $mc^2$' },
				{ text: 'gets ever closer to $c$ but never reaches it', correct: true },
				{ text: 'stays the same; only its mass grows' }
			],
			explain:
				'$E = \\gamma mc^2$: reaching $c$ would need $\\gamma$ infinite, so infinite energy. The mass $m$ never changes.'
		},
		{
			kind: 'choice',
			question: 'A photon has no mass. Its energy $E$ and momentum $p$ are linked by…',
			choices: [
				{ text: '$E = pc$', correct: true },
				{ text: '$E = 0$' },
				{ text: '$E = \\tfrac12 pc$' },
				{ text: '$E = p^2c^2$' }
			],
			explain: '$E^2 = (pc)^2 + (mc^2)^2$ with $m = 0$ gives $E = pc$.'
		}
	]
};

export default lesson;
