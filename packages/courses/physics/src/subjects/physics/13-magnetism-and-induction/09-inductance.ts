import type { Entity } from '@dfs/engine';
import {
	arc,
	axes,
	circle,
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/09-inductance.md
 * No physics kit yet: a coil in a circuit is the inductor symbol (five arc
 * humps, with two core lines for an iron core), the cell two plates, meters a
 * circle with a letter, and two coils on an iron rod rows of polygon ellipses
 * as in transformers-and-mains.
 *
 * Lab coil: L = 1.2 H, 12 Ω, 6 V: I = 0.50(1 − e^(−t/0.10)), back-EMF = 6 − 12I,
 * rate = back-EMF / L (5.0 A/s at switch-on). Choke: 1.6 H, 0.40 A stopped in
 * 1.0 ms → 640 V; ½ × 1.6 × 0.40² = 0.128 J. Mutual: 0.050 H × 20 A/s = 1.0 V.
 */

type Entities = Record<string, Entity>;

const LAB = { V: 6, R: 12, L: 1.2 };
const TAU = LAB.L / LAB.R;
const I_MAX = LAB.V / LAB.R;
const growth = (t: number) => I_MAX * (1 - Math.exp(-t / TAU));
const backEmf = (t: number) => LAB.V - LAB.R * growth(t);
const CHOKE_L = 1.6;
const energy = (I: number) => 0.5 * CHOKE_L * I * I;

/** Ellipse as a polygon. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 28) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

/** Inductor symbol: five humps from x0 along y, with optional iron-core lines. */
function humps(pre: string, x0: number, y: number, core: boolean, r = 13): Entities {
	const out: Entities = {};
	for (let i = 0; i < 5; i++)
		out[`${pre}${i}`] = arc(x0 + r + 2 * r * i, y, r, 180, 0, { tone: 'ink' });
	if (core) {
		out[`${pre}c1`] = segment(x0, y - r - 8, x0 + 10 * r, y - r - 8, { width: 2 });
		out[`${pre}c2`] = segment(x0, y - r - 14, x0 + 10 * r, y - r - 14, { width: 2 });
	}
	return out;
}

const wire = (pts: number[]) => polygon(pts, { open: true, width: 2 });

// ── the tube light and its choke (steps 1, 5, 8) ────────────────────────────
function tubeLight(kick: string | null): Entities {
	return {
		tube: rect(100, 80, 300, 36, { tone: 'blue', fill: 0.2, width: 2 }),
		tubeL: text(250, 58, 'tube light', { size: 16 }),
		wL: wire([100, 98, 60, 98, 60, 266]),
		src: circle(60, 290, 24, { tone: 'ink' }),
		srcT: text(60, 290, '~', { size: 26 }),
		srcL: text(96, 290, '230 V AC', { size: 16, anchor: 'start' }),
		wB1: wire([60, 314, 60, 380, 170, 380]),
		...humps('ch', 170, 380, true),
		wB2: wire([300, 380, 440, 380, 440, 98, 400, 98]),
		chL: text(235, 412, 'choke', { size: 16 }),
		wS1: wire([130, 116, 130, 200, 230, 200]),
		st: circle(250, 200, 20, { tone: 'muted' }),
		wS2: wire([270, 200, 370, 200, 370, 116]),
		stL: text(250, 238, 'starter', { size: 15, tone: 'muted' }),
		...(kick ? { kick: text(250, 152, kick, { size: 18, tone: 'result', bold: true }) } : {})
	};
}

// ── steps 2–3: switching on a lab coil ──────────────────────────────────────
const G2: Frame = { x: 420, y: 70, w: 330, h: 260, xmin: 0, xmax: 0.5, ymin: 0, ymax: 0.6 };

function labCircuit(emf: number | null): Entities {
	const out: Entities = {
		w1: wire([60, 210, 60, 120, 130, 120]),
		...humps('cl', 130, 120, false),
		w2: wire([260, 120, 320, 120, 320, 205]),
		amm: circle(320, 225, 20, { tone: 'ink' }),
		ammT: text(320, 225, 'A', { size: 18 }),
		w3: wire([320, 245, 320, 330, 210, 330]),
		sw: segment(160, 330, 210, 330, { width: 3 }),
		swP: counter(160, 330, { r: 4, tone: 'ink' }),
		swL: text(185, 354, 'switch', { size: 15, tone: 'muted' }),
		w4: wire([160, 330, 60, 330, 60, 240]),
		cellA: segment(40, 210, 80, 210, { width: 2.5 }),
		cellB: segment(50, 240, 70, 240, { width: 5 }),
		cellL: text(92, 225, '6 V', { size: 16, anchor: 'start' }),
		coilL: text(195, 76, 'coil: 1.2 H, 12 Ω', { size: 16 })
	};
	if (emf !== null && emf > 0.1) {
		const len = emf * 15;
		out.back = segment(195 + len / 2, 158, 195 - len / 2, 158, {
			arrow: 'end',
			tone: 'teal',
			width: 3
		});
		out.backL = text(195, 186, 'back-EMF', { size: 15, tone: 'teal' });
	}
	return out;
}

function graphBase(F: Frame): Entities {
	return {
		ax: axes(F, { xstep: 0.1, ystep: 0.1, ylabel: 'current (A)' }),
		cap: plot(F, [0, I_MAX, F.xmax, I_MAX], { tone: 'muted', dashed: true, width: 2 })
	};
}

function guessScene(revealed: boolean): Entities {
	return {
		...labCircuit(null),
		...graphBase(G2),
		capL: text(640, 96, '0.50 A = 6 V ÷ 12 Ω', { size: 15, tone: 'muted' }),
		tL: text(G2.x + G2.w / 2, 372, 'time after switch-on (s)', { size: 15 }),
		...(revealed
			? { curve: plot(G2, sample(G2, growth, 100), { tone: 'result', width: 3.5 }) }
			: { q: text(G2.x + G2.w / 2, 230, 'current = ?', { size: 20, tone: 'unknown' }) })
	};
}

const one = (x: number) => (Math.abs(x) < 0.005 ? '0' : x.toFixed(x < 0.1 ? 2 : 1));

function growScene(t: number) {
	const I = growth(t);
	const e = backEmf(t);
	const n = Math.max(2, Math.round(t * 200));
	return {
		scene: {
			entities: {
				...labCircuit(e),
				...graphBase(G2),
				capL: text(640, 96, '0.50 A = 6 V ÷ 12 Ω', { size: 15, tone: 'muted' }),
				tL: text(G2.x + G2.w / 2, 372, 'time after switch-on (s)', { size: 15 }),
				curve: plot(G2, sample(G2, growth, n, 0, t), { tone: 'result', width: 3.5 }),
				dot: counter(sx(G2, t), sy(G2, I), { r: 7, tone: 'result' }),
				r1: text(G2.x + G2.w / 2, 398, `current: ${I.toFixed(2)} A`, { size: 16 }),
				r2: text(G2.x + G2.w / 2, 421, `coil pushes back with ${one(e)} V`, {
					size: 16,
					tone: 'teal'
				})
			}
		},
		metrics: {
			L: '1.2 H',
			rate: `${one(e / LAB.L)} A/s`,
			emf: `${one(e)} V`,
			E: '—'
		}
	};
}

// ── step 4: the rule ────────────────────────────────────────────────────────
const G4: Frame = { x: 60, y: 70, w: 330, h: 260, xmin: 0, xmax: 0.5, ymin: 0, ymax: 0.6 };

function ruleScene(): Entities {
	return {
		...graphBase(G4),
		curve: plot(G4, sample(G4, growth, 100), { tone: 'result', width: 3.5 }),
		tan: plot(G4, [0, 0, 0.12, 0.6], { tone: 'accent', dashed: true, width: 2.5 }),
		tanL: text(sx(G4, 0.14), sy(G4, 0.3), 'slope 5.0 A/s', {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		}),
		tL: text(G4.x + G4.w / 2, 372, 'time after switch-on (s)', { size: 15 }),
		work: panel(
			440,
			80,
			335,
			[
				'Flux linkage: $N\\Phi = LI$',
				'$\\varepsilon = -\\Delta(N\\Phi)/\\Delta t = -L\\,\\Delta I/\\Delta t$',
				'$L = 6.0 \\div 5.0 = 1.2$ H',
				'1 H = 1 V s/A',
				'Long coil: $L = \\mu_0 N^2 A / l$'
			],
			{ title: 'Self-induction', highlight: 1, size: 16 }
		)
	};
}

// ── step 5: the choke's kick ────────────────────────────────────────────────
function kickScene(revealed: boolean) {
	return {
		scene: {
			entities: {
				...tubeLight(revealed ? '640 V kick' : null),
				work: panel(
					470,
					120,
					305,
					revealed
						? [
								'$L = 1.6$ H',
								'0.40 A drops to 0 in 1.0 ms',
								'$\\varepsilon = 1.6 \\times 0.40 \\div 0.0010$',
								'$\\varepsilon = 640$ V'
							]
						: [
								'$L = 1.6$ H',
								'0.40 A drops to 0 in 1.0 ms',
								'$\\varepsilon = L\\,\\Delta I / \\Delta t = ?$'
							],
					{ title: 'Find the kick', highlight: revealed ? 3 : 2, size: 17 }
				)
			}
		},
		metrics: { L: '1.6 H', rate: '400 A/s', emf: revealed ? '640 V' : '?', E: '—' }
	};
}

// ── step 6: energy in the field ─────────────────────────────────────────────
const G6: Frame = { x: 60, y: 70, w: 330, h: 260, xmin: 0, xmax: 0.7, ymin: 0, ymax: 0.5 };

function energyScene(I: number) {
	const link = CHOKE_L * I;
	const E = energy(I);
	return {
		scene: {
			entities: {
				ax: axes(G6, { xstep: 0.1, ystep: 0.1, ylabel: 'current (A)' }),
				line: plot(G6, [0, 0, 0.7, 0.7 / CHOKE_L], { tone: 'ink', width: 2.5 }),
				tri: polygon([0, 0, link, 0, link, I], { frame: G6, tone: 'accent', fill: 0.35 }),
				dot: counter(sx(G6, link), sy(G6, I), { r: 7, tone: 'accent' }),
				tL: text(G6.x + G6.w / 2, 372, 'flux linkage $N\\Phi$ (Wb)', { size: 15 }),
				work: panel(
					440,
					80,
					335,
					[
						'Push $I$ while $N\\Phi$ grows',
						'Work $= I \\times \\Delta(N\\Phi)$: a thin strip',
						'All strips: $\\tfrac12 \\times I \\times LI$',
						'$E = \\tfrac12 LI^2$',
						`$E = \\tfrac12 \\times 1.6 \\times ${I.toFixed(2)}^2 = ${E.toFixed(3)}$ J`
					],
					{ title: 'Energy stored', highlight: 4, size: 16 }
				)
			}
		},
		metrics: { L: '1.6 H', rate: '—', emf: '—', E: `${E.toFixed(3)} J` }
	};
}

// ── step 7: two coils ───────────────────────────────────────────────────────
type Trend = 'rising' | 'steady' | 'falling';

function mutualScene(k: Trend) {
	const out: Entities = {
		rod: rect(90, 214, 380, 12, { tone: 'muted', fill: 0.4, width: 1.5 })
	};
	for (let i = 0; i < 6; i++) {
		out[`a${i}`] = polygon(ellipse(110 + 28 * i, 220, 8, 50), {
			tone: 'accent',
			width: 2.5,
			fill: 0
		});
		out[`b${i}`] = polygon(ellipse(310 + 28 * i, 220, 8, 50), {
			tone: 'accent',
			width: 2.5,
			fill: 0
		});
	}
	const len = k === 'rising' ? 120 : k === 'steady' ? 80 : 40;
	const reading = k === 'rising' ? '+1.0 V' : k === 'steady' ? '0 V' : '−1.0 V';
	Object.assign(out, {
		c1L: text(180, 300, 'coil 1', { size: 16 }),
		c2L: text(380, 300, 'coil 2', { size: 16 }),
		cur: segment(120, 140, 120 + len, 140, { arrow: 'end', tone: 'teal', width: 4 }),
		curL: text(180, 112, `current ${k}`, { size: 15, tone: 'teal' }),
		wa1: wire([110, 270, 110, 355, 130, 355]),
		wa2: wire([250, 270, 250, 355, 230, 355]),
		sup: rect(130, 330, 100, 50, { tone: 'muted', fill: 0.15, width: 2 }),
		supL: text(180, 355, 'supply', { size: 15 }),
		wb1: wire([310, 270, 310, 355, 358, 355]),
		wb2: wire([450, 270, 450, 355, 402, 355]),
		met: circle(380, 355, 22, { tone: 'ink' }),
		metT: text(380, 355, 'V', { size: 18 }),
		metL: text(380, 405, `reads ${reading}`, {
			size: 16,
			tone: k === 'steady' ? 'muted' : 'result'
		}),
		work: panel(
			500,
			120,
			275,
			[
				k === 'steady' ? 'Coil 1: steady current' : `Coil 1: ${k} at 20 A/s`,
				'$\\varepsilon_2 = -M\\,\\Delta I_1 / \\Delta t$',
				k === 'steady' ? 'Size: $0.050 \\times 0 = 0$ V' : 'Size: $0.050 \\times 20 = 1.0$ V'
			],
			{ title: 'M = 0.050 H', highlight: 2, size: 16 }
		)
	});
	return {
		scene: { entities: out },
		metrics: {
			L: 'M = 0.050 H',
			rate: k === 'rising' ? '20 A/s' : k === 'steady' ? '0 A/s' : '−20 A/s',
			emf: k === 'rising' ? '1.0 V' : k === 'steady' ? '0 V' : '−1.0 V',
			E: '—'
		}
	};
}

const asTrend = (v: unknown): Trend =>
	String(v) === 'steady' ? 'steady' : String(v) === 'falling' ? 'falling' : 'rising';

const lesson: LessonInput = {
	id: 'inductance',
	title: 'Self- and mutual inductance',
	summary:
		'An old tube light’s choke turns the 230 V mains into a kick of over 600 V, with one coil of wire. Find out how a coil fights changes in its own current, and where it hides the energy.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['faradays-law'],
	metrics: [
		{ key: 'L', label: 'Inductance' },
		{ key: 'rate', label: 'Change rate' },
		{ key: 'emf', label: 'Induced EMF' },
		{ key: 'E', label: 'Energy' }
	],
	goals: [
		{
			text: 'Explain self-induction: a changing current in a coil makes an EMF in the same coil',
			step: 3
		},
		{ text: 'Use $\\varepsilon = -L\\,\\Delta I/\\Delta t$ and the henry', step: 5 },
		{ text: 'Find the energy stored in a coil, $\\tfrac12 LI^2$', step: 6 },
		{ text: 'Explain mutual inductance between two coils', step: 7 }
	],
	steps: [
		{
			short: 'The choke',
			chapter: 'problem',
			title: 'Where does the tube light’s kick come from?',
			body: [
				'An old-style tube light has a <b>choke</b>: a coil of copper wire wound on an iron core. When you switch on, the starter lets current flow through the choke for a moment, then breaks the circuit.',
				'At that instant the tube gets a kick of several hundred volts, far more than the 230 V mains, and it lights. There is only one coil. <b>Where does the extra voltage come from?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'You saw in Faraday’s law that a changing flux makes an EMF. The flux through the choke is made by its own current.'
			},
			changes: ['+ tube light circuit', '+ choke and starter', '+ the question'],
			metrics: { L: '1.6 H', rate: '?', emf: '?', E: '?' },
			scene: {
				entities: {
					...tubeLight(null),
					n0: text(470, 120, 'mains: 230 V', { size: 18, anchor: 'start' }),
					n1: text(470, 170, 'the tube needs several', { size: 18, anchor: 'start' }),
					n2: text(470, 196, 'hundred volts to start', { size: 18, anchor: 'start' }),
					n3: text(470, 250, 'choke’s kick: ? V', { size: 18, anchor: 'start', tone: 'unknown' })
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Switch on a big coil',
			body: [
				'A coil has resistance 12 Ω, so with a 6 V cell the current ends up at $6 \\div 12 = 0.50$ A. Close the switch. How does the current get there?'
			],
			revealBody: [
				'It <b>grows gradually</b>: about 0.32 A after 0.1 s, almost 0.50 A after 0.5 s. A plain 12 Ω resistor would jump to 0.50 A at once. Something in the coil holds the current back while it changes.'
			],
			changes: [
				'− tube light',
				'+ coil, cell and switch',
				'+ current graph',
				'~ (after you answer) the current curve'
			],
			metrics: { L: '1.2 H', rate: '?', emf: '?', E: '—' },
			predict: {
				question: 'After you close the switch, the current…',
				choices: [
					{
						text: 'jumps to 0.50 A at once',
						hint: 'A sudden jump in current would make a sudden jump in the coil’s flux, and that would induce a huge EMF pushing back.'
					},
					{ text: 'grows gradually up to 0.50 A', correct: true },
					{
						text: 'never flows: a coil blocks current',
						hint: 'The coil is copper wire. Once the current stops changing, it flows like in any 12 Ω wire.'
					},
					{
						text: 'jumps above 0.50 A, then settles down',
						hint: 'Nothing pushes harder than the 6 V cell. The coil can only push back, never add.'
					}
				]
			},
			scene: { entities: guessScene(false) },
			live: ({ revealed }) => ({ scene: { entities: guessScene(revealed === true) } })
		},
		{
			short: 'The coil pushes back',
			chapter: 'explore',
			title: 'Watching the current grow',
			body: [
				'As the current grows, the flux through the coil grows, and by Lenz’s law the coil makes an EMF that <b>opposes the change</b>: a back-EMF. At the start it pushes back with the full 6.0 V, so the current starts from zero.',
				'As the current levels off, the change slows and the back-EMF fades: 2.2 V at 0.1 s, almost nothing by 0.5 s. A coil’s own current inducing an EMF in it is <b>self-induction</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A coil fights only <b>changes</b> in current. Once the current is steady, the back-EMF is zero and the coil is just a 12 Ω piece of wire.'
			},
			changes: ['+ time slider', '+ back-EMF readout', '~ curve drawn up to the chosen time'],
			metrics: growScene(0.1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Time after switch-on (s)', min: 0, max: 0.5, step: 0.05, value: 0.1 }
				]
			},
			scene: growScene(0.1).scene,
			live: (v) => growScene(Number(v.t))
		},
		{
			short: 'Inductance',
			chapter: 'derive',
			title: 'The rule: ε = −L ΔI/Δt',
			body: [
				'The coil’s flux is made by its own current, so the flux through all its turns, $N\\Phi$, is proportional to the current: $N\\Phi = LI$. The constant $L$ is the coil’s <b>inductance</b>.',
				'Faraday’s law then gives <b>$\\varepsilon = -L\\,\\Delta I / \\Delta t$</b>. At switch-on the current grows at 5.0 A/s and the back-EMF is 6.0 V, so $L = 6.0 \\div 5.0 = 1.2$ H. The unit is the <b>henry</b> (H): 1 H gives 1 V when the current changes by 1 A each second.',
				'For a long coil, $L = \\mu_0 N^2 A / l$, with $\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A. $N^2$ because every turn makes flux and every turn feels it. 1000 turns, 10 cm long, 10 cm² across, give only 12.6 mH. An iron core multiplies that hundreds of times.'
			],
			callout: {
				kind: 'concept',
				text: 'The minus sign is Lenz’s law again: the induced EMF always opposes the change in current.'
			},
			changes: ['− circuit', '+ slope at switch-on', '+ the rule'],
			metrics: { L: '1.2 H', rate: '5.0 A/s', emf: '6.0 V', E: '—' },
			scene: { entities: ruleScene() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The choke’s kick',
			body: [
				'The choke has an inductance of 1.6 H and carries 0.40 A. The starter breaks the circuit, and the current falls to zero in 1.0 ms (a thousandth of a second). How big is the EMF?'
			],
			revealBody: [
				'$\\varepsilon = L\\,\\Delta I / \\Delta t = 1.6 \\times 0.40 \\div 0.0010 = 640$ V. The choke fights the sudden fall in its current with a <b>640 V kick</b>, and that lights the tube. The faster the current stops, the bigger the kick.'
			],
			callout: {
				kind: 'warn',
				text: 'This is why switching off a big coil makes a spark at the switch. Electronics put a diode across relay coils to give the current a gentle way to die away.'
			},
			changes: ['− graph', '+ tube light circuit', '~ (after you answer) the kick fills in'],
			metrics: kickScene(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'EMF, in volts',
				answer: 640,
				tolerance: 5,
				hints: [
					{ values: [0.64], text: '1.0 ms is 0.0010 s, not 1 s. Divide by 0.0010.' },
					{ values: [4], text: 'Multiply L by the rate: 1.6 × (0.40 ÷ 0.0010).' },
					{
						values: [230],
						text: 'The kick comes from the coil, not the mains. Use $L\\,\\Delta I/\\Delta t$.'
					}
				],
				otherHint: 'Rate = 0.40 A ÷ 0.0010 s = 400 A/s. Multiply by 1.6 H.'
			},
			scene: kickScene(false).scene,
			live: ({ revealed }) => kickScene(revealed === true)
		},
		{
			short: 'Energy in the field',
			chapter: 'derive',
			title: 'Where the kick’s energy was hiding',
			body: [
				'While the current builds up, the source must push it against the back-EMF. Each small growth in flux linkage, $\\Delta(N\\Phi)$, costs work $I \\times \\Delta(N\\Phi)$: a thin strip under the line. Add the strips and you get the triangle.',
				'Its area is $\\tfrac12 \\times I \\times LI$, so the energy stored is <b>$E = \\tfrac12 LI^2$</b>. The choke at 0.40 A holds 0.128 J in its magnetic field. When the current is cut, that energy comes back out as the kick.'
			],
			callout: {
				kind: 'tip',
				text: 'Twice the current, four times the energy: drag the slider from 0.20 A (0.032 J) to 0.40 A (0.128 J). It is the same shape as $\\tfrac12 mv^2$, with $L$ in place of mass.'
			},
			changes: ['− tube light', '+ flux-linkage graph', '+ current slider'],
			metrics: energyScene(0.4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'i', label: 'Current (A)', min: 0, max: 0.4, step: 0.05, value: 0.4 }]
			},
			scene: energyScene(0.4).scene,
			live: (v) => energyScene(Number(v.i))
		},
		{
			short: 'Two coils',
			chapter: 'explore',
			title: 'Mutual inductance',
			body: [
				'Put a second coil next to the first. The flux made by coil 1’s current passes through coil 2 too. Change the current in coil 1, and an EMF appears in coil 2: <b>mutual induction</b>.',
				'$\\varepsilon_2 = -M\\,\\Delta I_1 / \\Delta t$, where $M$ is the <b>mutual inductance</b>, in henries. Here $M = 0.050$ H, so 20 A/s gives 1.0 V. Steady current, no EMF. Falling current, the EMF reverses.'
			],
			callout: {
				kind: 'insight',
				text: 'This is how the transformer you met earlier works, and how a phone charges on a wireless pad. $M$ is the same both ways round, and it grows with more turns, closer coils and an iron core.'
			},
			changes: ['− graph', '+ two coils on an iron rod', '+ toggle: rising, steady, falling'],
			metrics: mutualScene('rising').metrics,
			interact: {
				kind: 'toggle',
				key: 'trend',
				label: 'Coil 1 current',
				value: 'rising',
				options: [
					{ value: 'rising', label: 'Rising' },
					{ value: 'steady', label: 'Steady' },
					{ value: 'falling', label: 'Falling' }
				]
			},
			scene: mutualScene('rising').scene,
			live: (v) => mutualScene(asTrend(v.trend))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A changing current in a coil induces an EMF in the <b>same coil</b> that opposes the change: self-induction.</li><li><b>$\\varepsilon = -L\\,\\Delta I/\\Delta t$</b>. 1 H gives 1 V for a change of 1 A each second.</li><li>A coil fights only changes: current in it grows and dies away gradually, and cutting it fast gives a big kick.</li><li>A coil stores energy in its field: <b>$E = \\tfrac12 LI^2$</b>.</li><li>Two coils: $\\varepsilon_2 = -M\\,\\Delta I_1/\\Delta t$. That is the transformer.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the mains current changes all the time. You will describe AC with rms values and rotating arrows, ready for coils in AC circuits.'
			},
			changes: ['− two coils', '+ recap card'],
			metrics: { L: '1.6 H', rate: '400 A/s', emf: '640 V', E: '0.128 J' },
			scene: {
				entities: {
					...tubeLight('640 V kick'),
					rules: panel(
						470,
						70,
						305,
						[
							'$\\varepsilon = -L\\,\\Delta I/\\Delta t$',
							'1 H = 1 V s/A',
							'Fights changes, not current',
							'$E = \\tfrac12 LI^2$',
							'$\\varepsilon_2 = -M\\,\\Delta I_1/\\Delta t$'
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
				'A coil of 2.0 H carries a steady 3.0 A. How much energy is stored in its magnetic field?',
			answer: 9,
			tolerance: 0.05,
			unit: 'J',
			explain: '$E = \\tfrac12 LI^2 = \\tfrac12 \\times 2.0 \\times 3.0^2 = 9.0$ J.'
		},
		{
			kind: 'number',
			question: 'The current in a 0.50 H coil falls by 4.0 A in 0.020 s. Size of the induced EMF?',
			answer: 100,
			tolerance: 0.5,
			unit: 'V',
			explain: '$\\varepsilon = L\\,\\Delta I/\\Delta t = 0.50 \\times 4.0/0.020 = 100$ V.'
		},
		{
			kind: 'choice',
			question:
				'A large coil carries a current. Why can a spark jump across the switch when you open it?',
			choices: [
				{ text: 'The coil was storing charge like a capacitor' },
				{
					text: 'The fast fall in current induces a large EMF that opposes the change',
					correct: true
				},
				{ text: 'The switch has extra resistance when it opens' },
				{ text: 'The battery voltage rises when the circuit breaks' }
			],
			explain:
				'$\\varepsilon = -L\\,\\Delta I/\\Delta t$: stopping the current in a very short time makes a very large EMF.'
		}
	]
};

export default lesson;
