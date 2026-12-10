import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import {
	axes,
	panel,
	plot,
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
 * Storyboard: curriculum/12-kinetics-and-equilibrium/07-arrhenius-equation.md
 * Ea = 50 kJ/mol, R = 8.31 J/(mol K) (as in factors-affecting-rate).
 * k compared with 20 °C: 40 °C × 3.71, 60 °C × 11.8, 80 °C × 32.8, 100 °C × 81.8, 120 °C × 186.
 * e^(−Ea/RT): 1.2e-9, 4.5e-9, 1.4e-8, 4.0e-8, 9.9e-8, 2.2e-7.
 * 20 → 30 °C: Ea 25 → × 1.40, 50 → × 1.97, 100 → × 3.88.
 * ln k graph: k = 2.0 min⁻¹ at 20 °C; ln k 0.693, 1.371, 2.005, 2.600 at 1000/T 3.413, 3.300, 3.195, 3.096;
 * slope −6017 K; Ea = 6017 × 8.31 = 50 000 J/mol.
 * Doubling 20 → 30 °C: Ea = 0.693 × 8.31 ÷ 1.13e-4 = 51 kJ/mol.
 * Cooker 100 → 120 °C: e^(6017 × 1.36e-4) = e^0.821 = 2.27; 40 ÷ 2.27 = 17.6 ≈ 18 min.
 */

type Entities = Record<string, Entity>;

const R = 8.31;
const EA = 50000;
const frac = (T: number, ea = EA) => Math.exp(-ea / (R * T));

// ── step 1 & 7: pan and pressure cooker ─────────────────────────────────────
function cooker(x: number, base: number, s = 1): Entities {
	const w = 160 * s;
	const h = 100 * s;
	return {
		ckBody: rect(x - w / 2, base - h, w, h, { tone: 'muted', fill: 0.35 }),
		ckLid: rect(x - w / 2 - 10 * s, base - h - 14 * s, w + 20 * s, 14 * s, {
			tone: 'ink',
			fill: 0.6
		}),
		ckWeight: rect(x - 10 * s, base - h - 34 * s, 20 * s, 20 * s, { tone: 'ink', fill: 0.85 })
	};
}

function kitchen(): Entities {
	return {
		pan: glass('beaker', 200, 300, {
			w: 160,
			h: 110,
			fill: 0.6,
			liquid: 'accent',
			liquidAlpha: 0.3,
			bubbles: 6
		}),
		panL: text(200, 330, 'open pan: 100 °C', { size: 16 }),
		panT: text(200, 140, '40 min', { size: 22 }),
		...cooker(580, 300),
		ckL: text(580, 330, 'pressure cooker: 120 °C', { size: 16 }),
		ckT: text(580, 140, '? min', { size: 22, tone: 'unknown' }),
		guess: text(400, 400, 'Rule of thumb: × 2 per 10 °C, so 10 min?', { size: 16, tone: 'muted' })
	};
}

// ── step 2: k against temperature ───────────────────────────────────────────
const G: Frame = { x: 90, y: 70, w: 330, h: 290, xmin: 0, xmax: 120, ymin: 0, ymax: 200 };
const ratio20 = (c: number) => frac(c + 273) / frac(293);
const TEMPS = [20, 40, 60, 80, 100, 120];
const RATIO_TXT: Record<number, string> = {
	20: '× 1',
	40: '× 3.7',
	60: '× 12',
	80: '× 33',
	100: '× 82',
	120: '× 186'
};
const sci = (v: number) => {
	const p = Math.floor(Math.log10(v));
	return `$${(v / 10 ** p).toFixed(1)} \\times 10^{${p}}$`;
};

function climb(cRaw: number) {
	const c = TEMPS.reduce((a, b) => (Math.abs(b - cRaw) < Math.abs(a - cRaw) ? b : a), 20);
	const T = c + 273;
	return {
		scene: {
			entities: {
				ax: axes(G, {
					xstep: 20,
					ystep: 50,
					xlabel: 'temperature (°C)',
					ylabel: 'k compared with 20 °C'
				}),
				cv: plot(G, sample(G, ratio20, 80, 0, 120), {
					tone: 'blue',
					width: 3,
					dots: [c, ratio20(c)]
				}),
				work: panel(
					470,
					70,
					300,
					[
						`T = ${T} K`,
						`$E_a \\div RT$ = ${(EA / (R * T)).toFixed(1)}`,
						`$e^{-E_a/RT}$ = ${sci(frac(T))}`,
						`k: ${RATIO_TXT[c]}`
					],
					{ title: '$E_a$ = 50 kJ/mol', size: 17, lineH: 46, highlight: 3 }
				)
			}
		},
		metrics: { T: `${c} °C`, Ea: '50 kJ/mol', k: RATIO_TXT[c]!, time: '?' }
	};
}

// ── step 3: the two parts ───────────────────────────────────────────────────
function twoParts(): Entities {
	return {
		eq: text(400, 130, '$k = A\\,e^{-E_a/RT}$', { size: 40 }),
		aArrow: segment(350, 160, 220, 225, { width: 2.5, arrow: 'end', tone: 'muted' }),
		eArrow: segment(450, 160, 580, 225, { width: 2.5, arrow: 'end', tone: 'muted' }),
		pA: panel(
			60,
			235,
			320,
			['how often particles collide', 'the right way round', 'barely changes with T'],
			{ title: 'A', size: 17, lineH: 42 }
		),
		pE: panel(
			420,
			235,
			320,
			['fraction of collisions', 'hard enough to react', 'grows fast with T'],
			{ title: '$e^{-E_a/RT}$', size: 17, lineH: 42, highlight: 2 }
		)
	};
}

// ── step 4: low hill or high hill ───────────────────────────────────────────
const HILLS = [
	{ ea: 25, r: 1.4, txt: '× 1.4' },
	{ ea: 50, r: 1.97, txt: '× 1.97' },
	{ ea: 100, r: 3.88, txt: '× 3.9' }
];
const BASE = 370;

function hills(revealed: boolean) {
	const e: Entities = {
		tab: table(
			60,
			110,
			[
				['$E_a$ (kJ/mol)', '20 → 30 °C'],
				...HILLS.map((h) => [String(h.ea), revealed ? h.txt : '?'])
			],
			{ colW: [160, 150], rowH: 50, size: 17, ...(revealed ? { highlightRow: 3 } : {}) }
		),
		base: segment(440, BASE, 740, BASE, { width: 2 })
	};
	HILLS.forEach((h, i) => {
		const x = 490 + i * 100;
		const ht = revealed ? h.r * 60 : 4;
		e[`bar${i}`] = rect(x - 30, BASE - ht, 60, ht, {
			tone: i === 2 ? 'result' : 'blue',
			fill: 0.6
		});
		e[`barL${i}`] = text(x, BASE + 22, `${h.ea} kJ/mol`, { size: 15 });
		if (revealed)
			e[`barV${i}`] = text(x, BASE - ht - 18, h.txt, {
				size: 16,
				tone: i === 2 ? 'result' : 'ink'
			});
	});
	return {
		scene: { entities: e },
		metrics: {
			T: '20 → 30 °C',
			Ea: '25, 50, 100 kJ/mol',
			k: revealed ? '× 1.4, × 1.97, × 3.9' : '?',
			time: '?'
		}
	};
}

// ── step 5: ln k against 1/T ────────────────────────────────────────────────
const L: Frame = { x: 90, y: 70, w: 320, h: 280, xmin: 3.05, xmax: 3.45, ymin: 0, ymax: 3 };
const lnk = (inv: number) => Math.log(2.0) - (EA / R / 1000) * (inv - 1000 / 293);
const PTS = [20, 30, 40, 50].map((c) => 1000 / (c + 273));

function lnGraph(): Entities {
	const dots: number[] = [];
	for (const x of PTS) dots.push(x, lnk(x));
	const [x50, x20] = [PTS[3]!, PTS[0]!];
	return {
		ax: axes(L, { xstep: 0.1, ystep: 1, xlabel: '1000/T (1/K)', ylabel: 'ln k' }),
		ln: plot(L, sample(L, lnk, 2, 3.07, 3.43), { tone: 'accent', width: 2.5, dots }),
		triH: segment(sx(L, x50), sy(L, lnk(x50)), sx(L, x20), sy(L, lnk(x50)), {
			width: 1.8,
			tone: 'muted',
			dashed: true
		}),
		triV: segment(sx(L, x20), sy(L, lnk(x50)), sx(L, x20), sy(L, lnk(x20)), {
			width: 1.8,
			tone: 'muted',
			dashed: true
		}),
		d20: text(sx(L, x20) + 10, sy(L, lnk(x20)) + 22, '20 °C', { size: 15, anchor: 'start' }),
		d50: text(sx(L, x50) - 4, sy(L, lnk(x50)) - 24, '50 °C', { size: 15 }),
		work: panel(
			450,
			60,
			330,
			[
				'$\\ln k = \\ln A - \\dfrac{E_a}{R} \\times \\dfrac{1}{T}$',
				'a line: $y = c + mx$',
				'slope $= -6.02 \\times 10^{3}$ K',
				'$E_a = 6020 \\times 8.31$',
				'$E_a$ = 50 000 J/mol = 50 kJ/mol'
			],
			{ title: 'k = 2.0 per min at 20 °C', size: 16, lineH: 44, highlight: 4 }
		)
	};
}

// ── step 6: two temperatures ────────────────────────────────────────────────
const S: Frame = { x: 560, y: 120, w: 180, h: 180, xmin: 0.001, xmax: 1, ymin: 0, ymax: 1 };

function twoTemps(revealed: boolean) {
	const lines = revealed
		? [
				'$\\ln \\dfrac{k_2}{k_1} = \\dfrac{E_a}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$',
				'$\\dfrac{1}{293} - \\dfrac{1}{303} = 1.13 \\times 10^{-4}$',
				'$E_a = 0.693 \\times 8.31 \\div 1.13 \\times 10^{-4}$',
				'$E_a$ = 51 000 J/mol = 51 kJ/mol'
			]
		: [
				'$\\ln \\dfrac{k_2}{k_1} = \\dfrac{E_a}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$',
				'k doubles: $\\ln 2 = 0.693$',
				'$T_1$ = 293 K, $T_2$ = 303 K',
				'$E_a$ = ? kJ/mol'
			];
	return {
		scene: {
			entities: {
				work: panel(40, 60, 460, lines, {
					title: 'Your turn',
					size: 17,
					lineH: 46,
					highlight: 3
				}),
				ax2: axes(S, { xstep: 2, ystep: 2, xlabel: '1/T', ylabel: 'ln k', grid: false }),
				two: plot(S, [0.2, 0.75, 0.8, 0.25], {
					tone: 'accent',
					width: 2.5,
					dots: [0.2, 0.75, 0.8, 0.25]
				}),
				t30: text(sx(S, 0.2) + 12, sy(S, 0.75) - 22, '30 °C', { size: 15, anchor: 'start' }),
				t20: text(sx(S, 0.8) + 10, sy(S, 0.25) + 22, '20 °C', { size: 15, anchor: 'start' })
			}
		},
		metrics: { T: '20 → 30 °C', Ea: revealed ? '51 kJ/mol' : '?', k: '× 2', time: '?' }
	};
}

// ── step 7: back to the cooker ──────────────────────────────────────────────
function backToCooker(): Entities {
	return {
		pan: glass('beaker', 110, 260, {
			w: 110,
			h: 80,
			fill: 0.6,
			liquid: 'accent',
			liquidAlpha: 0.3,
			bubbles: 4
		}),
		panL: text(110, 285, 'open pan', { size: 15 }),
		panT: text(110, 140, '100 °C: 40 min', { size: 17 }),
		...cooker(285, 260, 0.7),
		ckL: text(285, 285, 'pressure cooker', { size: 15 }),
		ckT: text(285, 140, '120 °C: 18 min', { size: 17, tone: 'result' }),
		work: panel(
			400,
			60,
			380,
			[
				'373 K → 393 K',
				'$\\dfrac{1}{373} - \\dfrac{1}{393} = 1.36 \\times 10^{-4}$',
				'$6017 \\times 1.36 \\times 10^{-4} = 0.82$',
				'k: $e^{0.82}$ = × 2.27',
				'time: 40 ÷ 2.27 = 18 min'
			],
			{ title: '$E_a$ = 50 kJ/mol', size: 17, lineH: 46, highlight: 4 }
		),
		guess: text(200, 380, 'rule of thumb said × 4: too hopeful', { size: 15, tone: 'muted' })
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
const RL: Frame = { x: 80, y: 190, w: 260, h: 170, xmin: 3.05, xmax: 3.45, ymin: 0, ymax: 3 };

function recapScene(): Entities {
	const dots: number[] = [];
	for (const x of PTS) dots.push(x, lnk(x));
	return {
		eq: text(210, 110, '$k = A\\,e^{-E_a/RT}$', { size: 34 }),
		ax: axes(RL, { xstep: 0.1, ystep: 1, xlabel: '1000/T', ylabel: 'ln k' }),
		ln: plot(RL, sample(RL, lnk, 2, 3.07, 3.43), { tone: 'accent', width: 2.5, dots }),
		slope: text(285, 200, 'slope $= -E_a/R$', { size: 15, tone: 'accent' }),
		rules: panel(
			420,
			60,
			360,
			[
				'$A$: collisions the right way round',
				'$e^{-E_a/RT}$: fraction hard enough',
				'higher $E_a$: bigger effect of heat',
				'slope of ln k against 1/T $= -E_a/R$',
				'T in K, $E_a$ in J/mol'
			],
			{ title: 'Rules', size: 16, lineH: 44 }
		)
	};
}

const lesson: LessonInput = {
	id: 'arrhenius-equation',
	title: 'The Arrhenius equation',
	summary:
		'A pressure cooker cooks dal in less than half the time, but not in a quarter of it. One equation says exactly how a rate constant grows with temperature, and lets you find the height of the energy hill from two measurements.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['factors-affecting-rate', 'rate-equations'],
	metrics: [
		{ key: 'T', label: 'Temperature' },
		{ key: 'Ea', label: 'Activation energy' },
		{ key: 'k', label: 'k compared' },
		{ key: 'time', label: 'Cooking time' }
	],
	goals: [
		{
			text: 'Use $k = A\\,e^{-E_a/RT}$ to see how the rate constant grows with temperature',
			step: 2
		},
		{ text: 'Explain what $A$ and $e^{-E_a/RT}$ each stand for', step: 3 },
		{ text: 'Find $E_a$ from the slope of a graph of $\\ln k$ against $1/T$', step: 5 },
		{ text: 'Find $E_a$ from rate constants at two temperatures', step: 6 }
	],
	steps: [
		{
			short: 'Pressure cooker',
			chapter: 'problem',
			title: 'How much faster does the cooker cook?',
			body: [
				'Dal takes about 40 minutes to soften in an open pan, at 100 °C. A pressure cooker raises the boiling point of water to about 120 °C. How long does it take now?',
				'The rule of thumb from earlier says the rate doubles every 10 °C: × 4, so 10 minutes. That is too hopeful: the rule is only rough. You need the real law.'
			],
			callout: {
				kind: 'concept',
				text: 'Model: treat softening as one reaction with a typical activation energy, $E_a$ = 50 kJ/mol.'
			},
			changes: ['+ open pan, 40 min', '+ pressure cooker, ? min', '+ the rule-of-thumb guess'],
			metrics: { T: '100 → 120 °C', Ea: '50 kJ/mol', k: '?', time: '?' },
			scene: { entities: kitchen() }
		},
		{
			short: 'Hotter, bigger k',
			chapter: 'explore',
			title: 'The rate constant climbs steeply',
			body: [
				'Collision theory says only collisions with energy at least $E_a$ can react. The fraction of collisions that hard is <b>$e^{-E_a/RT}$</b>, with T in kelvin and R = 8.31 J/(mol K). Drag the temperature up.',
				'At 20 °C only about 1 collision in 800 million is hard enough. Each 20 °C step multiplies that fraction again, so the curve bends upward: by 120 °C, $k$ is <b>186 times</b> bigger.'
			],
			callout: {
				kind: 'tip',
				text: '$e$ is a number, 2.718…. $e^{-x}$ shrinks very fast as $x$ grows, so a small change in $E_a/RT$ makes a big change in the fraction.'
			},
			changes: ['− pans', '+ graph of k against temperature', '+ working', '+ slider: temperature'],
			metrics: climb(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'c', label: 'Temperature (°C)', min: 20, max: 120, step: 20, value: 20 }]
			},
			scene: climb(20).scene,
			live: (v) => climb(Number(v.c))
		},
		{
			short: 'Two parts',
			chapter: 'derive',
			title: 'Hit right, hit hard: the two parts of k',
			body: [
				'Collision theory says a reaction needs particles to <b>hit right</b> (the right way round) and <b>hit hard</b> (energy at least $E_a$). The rate constant is the product of the two.',
				'$A$, the <b>frequency factor</b>, counts the collisions that come the right way round. $e^{-E_a/RT}$ is the fraction of them hard enough. Together: <b>$k = A\\,e^{-E_a/RT}$</b>, the Arrhenius equation.'
			],
			callout: {
				kind: 'concept',
				text: 'Heating changes $A$ only a little. Almost all of the speed-up comes from the exponential part.'
			},
			changes: ['− graph and panel', '+ the Arrhenius equation', '+ what each part means'],
			metrics: { T: 'any', Ea: '50 kJ/mol', k: '$A\\,e^{-E_a/RT}$', time: '?' },
			scene: { entities: twoParts() }
		},
		{
			short: 'Which speeds up more?',
			chapter: 'predict',
			title: 'Low hill or high hill?',
			body: [
				'Three reactions have different activation energies: 25, 50 and 100 kJ/mol. Warm each one from 20 °C to 30 °C. Which one speeds up the most?'
			],
			revealBody: [
				'<b>The one with the highest hill.</b> Comparing 30 °C with 20 °C, $k$ grows by $e^{(E_a/R)(1/293 - 1/303)}$. $E_a$ sits in the power, so doubling it squares the speed-up: 1.97 × 1.97 = 3.9.'
			],
			callout: {
				kind: 'warn',
				text: '“Twice as fast every 10 °C” fits only reactions with $E_a$ near 50 kJ/mol. A low hill barely notices the heat; a high hill notices it a lot.'
			},
			changes: [
				'− equation',
				'+ table of three reactions',
				'~ (after you answer) the speed-ups fill in'
			],
			metrics: hills(false).metrics,
			predict: {
				question: 'Warmed from 20 °C to 30 °C, which speeds up the most?',
				choices: [
					{
						text: 'The 25 kJ/mol one: it is the easiest reaction',
						hint: 'An easy reaction already has plenty of hard-enough collisions. Warming it adds relatively few.'
					},
					{
						text: 'All three double, by the rule of thumb',
						hint: 'The rule of thumb is a rough guide. The speed-up depends on how high the hill is.'
					},
					{ text: 'The 100 kJ/mol one: it has the highest hill', correct: true }
				]
			},
			scene: hills(false).scene,
			live: ({ revealed }) => hills(revealed === true)
		},
		{
			short: 'A straight line',
			chapter: 'derive',
			title: 'Take logs and the curve goes straight',
			body: [
				'Measure $k$ at a few temperatures. Plotted against temperature, it curves. Take the natural log of both sides of $k = A\\,e^{-E_a/RT}$ and you get <b>$\\ln k = \\ln A - \\tfrac{E_a}{R} \\times \\tfrac{1}{T}$</b>.',
				'That is a straight line, $y = c + mx$, with $y = \\ln k$ and $x = 1/T$. Its slope is $-E_a/R$. Here the slope is −6020 K, so $E_a = 6020 \\times 8.31$ = <b>50 kJ/mol</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'ln undoes $e$: $\\ln(e^{x}) = x$. That is why the exponential turns into a straight line.'
			},
			changes: ['− table and bars', '+ graph of ln k against 1/T', '+ working'],
			metrics: { T: '20–50 °C', Ea: '50 kJ/mol', k: '2.0 → 13.5 per min', time: '?' },
			scene: { entities: lnGraph() }
		},
		{
			short: 'Two temperatures',
			chapter: 'technique',
			title: 'Find $E_a$ from the rule of thumb',
			body: [
				'You need only two points for a line. Write $\\ln k$ at $T_1$ and at $T_2$ and subtract: $A$ cancels, leaving the two-temperature form on the card.',
				'A reaction doubles its rate constant from 20 °C to 30 °C. What is its activation energy, in kJ/mol?'
			],
			revealBody: [
				'$\\ln 2 = 0.693$, and $\\tfrac{1}{293} - \\tfrac{1}{303} = 1.13 \\times 10^{-4}$. So $E_a = 0.693 \\times 8.31 \\div 1.13 \\times 10^{-4}$ = 51 000 J/mol, <b>about 51 kJ/mol</b>. The rule of thumb is a hidden $E_a$ of about 50 kJ/mol.'
			],
			changes: [
				'− ln k graph',
				'+ working',
				'+ two points',
				'~ (after you answer) the working fills in'
			],
			metrics: twoTemps(false).metrics,
			interact: {
				kind: 'input',
				prompt: '$E_a$ = … kJ/mol',
				answer: 51,
				tolerance: 1.5,
				hints: [
					{
						values: [51000, 51100, 50963, 51137],
						text: 'That is in J/mol. Divide by 1000 for kJ/mol.'
					},
					{
						values: [0.35, 0.346, 346, 345.6],
						text: 'Use kelvin: 20 °C is 293 K and 30 °C is 303 K.'
					}
				],
				otherHint: 'Work out $1/293 - 1/303$, then $E_a = 0.693 \\times 8.31 \\div$ that.'
			},
			scene: twoTemps(false).scene,
			live: ({ revealed }) => twoTemps(revealed === true)
		},
		{
			short: 'Back to the cooker',
			chapter: 'insight',
			title: 'Why the cooker is × 2.3, not × 4',
			body: [
				'Use the same formula for the cooker: 100 °C is 373 K and 120 °C is 393 K. The rate constant grows by $e^{0.82}$ = <b>× 2.27</b>, so the dal needs 40 ÷ 2.27, about <b>18 minutes</b>.',
				'Why not × 4? What matters is the change in $1/T$. At 373 K, 10 °C changes $1/T$ less than it does at room temperature, so each 10 °C step gives only about × 1.5.'
			],
			callout: {
				kind: 'warn',
				text: 'Always put T in kelvin (add 273) and $E_a$ in J/mol, to match R = 8.31 J/(mol K). With °C, 0 °C would make $1/T$ infinite.'
			},
			changes: ['− two-point graph', '+ pan and cooker again', '+ working for the cooker'],
			metrics: { T: '100 → 120 °C', Ea: '50 kJ/mol', k: '× 2.27', time: '18 min' },
			scene: { entities: backToCooker() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Arrhenius equation</b>: $k = A\\,e^{-E_a/RT}$, with T in kelvin and R = 8.31 J/(mol K).</li><li>$A$ counts collisions the right way round; $e^{-E_a/RT}$ is the fraction hard enough.</li><li>The higher $E_a$, the more a rise in temperature speeds the reaction up.</li><li>A graph of $\\ln k$ against $1/T$ is a straight line with slope $-E_a/R$.</li><li>Two temperatures: $\\ln \\tfrac{k_2}{k_1} = \\tfrac{E_a}{R}\\left(\\tfrac{1}{T_1} - \\tfrac{1}{T_2}\\right)$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: most reactions happen in several small steps. The slowest one decides the rate equation.'
			},
			changes: ['− pan and cooker', '+ equation and graph', '+ rules'],
			metrics: {
				T: 'in kelvin',
				Ea: 'from the slope',
				k: '$A\\,e^{-E_a/RT}$',
				time: '18 min'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A graph of $\\ln k$ against $1/T$ is a straight line. Its slope is…',
			choices: [{ text: '$-E_a/R$', correct: true }, { text: '$E_a/R$' }, { text: '$-R/E_a$' }],
			explain:
				'Taking logs: $\\ln k = \\ln A - \\tfrac{E_a}{R} \\cdot \\tfrac{1}{T}$, so the slope is $-E_a/R$.'
		},
		{
			kind: 'number',
			question:
				'A graph of $\\ln k$ against $1/T$ has a slope of −6000 K. What is $E_a$ in kJ/mol? ($R = 8.31$ J/(mol K))',
			answer: 49.9,
			tolerance: 0.1,
			unit: 'kJ/mol',
			explain: '$E_a = 6000 \\times 8.31 = 49\\,860$ J/mol $\\approx 49.9$ kJ/mol.'
		},
		{
			kind: 'choice',
			question: 'A catalyst lowers $E_a$. In $k = A\\,e^{-E_a/RT}$, why does $k$ get bigger?',
			choices: [
				{ text: '$A$ gets bigger' },
				{ text: '$e^{-E_a/RT}$ gets bigger: more collisions are hard enough', correct: true },
				{ text: '$T$ gets bigger' }
			],
			explain:
				'A smaller $E_a$ makes the exponent less negative, so a bigger fraction of collisions clear the hill.'
		}
	]
};

export default lesson;
