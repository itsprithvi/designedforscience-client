import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import {
	axes,
	line,
	panel,
	plot,
	sample,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/06-half-life-kinetics.md
 * [H2O2] = 0.80 × 0.5^(t/10) mol/dm³ (t in min): 0.80, 0.40, 0.20, 0.10, 0.050, 0.025.
 * k = ln 2 / 10 = 0.0693 min⁻¹ = 1.16 × 10⁻³ s⁻¹. Rates k[A]: at 0.80 → 0.0554, at 0.40 → 0.0277 mol dm⁻³ min⁻¹.
 * ln[A]: −0.223, −0.916, −1.609, −2.303, −2.996, −3.689 (slope −0.0693 per min).
 * Zero order with the same first half-life: [A] = 0.80 − 0.04t → half-lives 10, 5, 2.5 min.
 * Second order: 1/[A] = 1.25 + 0.125t → half-lives 10, 20, 40 min.
 */

type Entities = Record<string, Entity>;

const A0 = 0.8;
const K = Math.LN2 / 10;
const conc = (t: number) => A0 * 0.5 ** (t / 10);
const fmt = (v: number) => (v >= 0.1 ? v.toFixed(2) : v.toFixed(3));

const F: Frame = { x: 90, y: 80, w: 330, h: 270, xmin: 0, xmax: 50, ymin: 0, ymax: 0.9 };
const graphAxes = () =>
	axes(F, { xstep: 10, ystep: 0.2, xlabel: 'time (min)', ylabel: '[$\\ce{H2O2}$] (mol/dm³)' });

function halfGuides(n: number): Entities {
	const e: Entities = {};
	for (let i = 1; i <= n; i++) {
		const t = 10 * i;
		const y = conc(t);
		const X = F.x + (t / 50) * F.w;
		const Y = F.y + F.h - (y / 0.9) * F.h;
		e[`gv${i}`] = segment(X, F.y + F.h, X, Y, { width: 1.5, tone: 'accent', dashed: true });
		e[`gh${i}`] = segment(F.x, Y, X, Y, { width: 1.5, tone: 'accent', dashed: true });
	}
	return e;
}

// ── step 1 ──────────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		tab: table(
			60,
			90,
			[
				['time (min)', '[$\\ce{H2O2}$] (mol/dm³)'],
				['0', '0.80'],
				['10', '0.40'],
				['20', '0.20'],
				['30', '?']
			],
			{ colW: [140, 220], rowH: 46, size: 17, highlightRow: 4 }
		),
		eq: text(240, 370, '$\\ce{2H2O2 -> 2H2O + O2}$', { size: 18 }),
		b: glass('beaker', 620, 320, {
			fill: 0.6,
			liquid: 'blue',
			liquidAlpha: 0.2,
			bubbles: 5,
			label: 'with a catalyst, 25 °C'
		}),
		q: text(620, 110, 'Halves every 10 min?', { size: 18, tone: 'unknown' })
	};
}

// ── step 2: watch it decay ──────────────────────────────────────────────────
function decay(tRaw: number) {
	const t = Math.min(50, Math.max(0, Math.round(tRaw / 5) * 5));
	const c = conc(t);
	const n = Math.floor(t / 10 + 1e-9);
	return {
		scene: {
			entities: {
				ax: graphAxes(),
				cv: plot(F, sample(F, conc, 60, 0, Math.max(0.5, t)), {
					tone: 'blue',
					width: 3,
					dots: [t, c]
				}),
				...halfGuides(n),
				r1: text(610, 120, `after ${t} min`, { size: 18 }),
				r2: text(610, 165, `[$\\ce{H2O2}$] = ${fmt(c)} mol/dm³`, { size: 17 }),
				r3: text(610, 210, `fraction left: ${t % 10 === 0 ? `1/${2 ** n}` : fmt(c / A0)}`, {
					size: 17,
					tone: 'result'
				})
			}
		},
		metrics: { t: `${t} min`, conc: `${fmt(c)} mol/dm³`, halves: String(t / 10), k: '?' }
	};
}

// ── step 3: start at 0.40 ───────────────────────────────────────────────────
function startHalf(revealed: boolean) {
	const e: Entities = {
		ax: graphAxes(),
		cv: plot(F, sample(F, conc, 60), { tone: 'blue', width: 3, dots: [10, 0.4] }),
		r1: text(610, 120, 'start the clock at 0.40', { size: 17 }),
		r2: text(610, 165, 'time to reach 0.20 = ?', { size: 17, tone: revealed ? 'ink' : 'unknown' })
	};
	if (revealed) {
		Object.assign(e, halfGuides(3));
		e.r2 = text(610, 165, 'time to reach 0.20: 10 min', { size: 17, tone: 'result' });
		e.r3 = text(610, 210, '0.80 → 0.40: 10 min', { size: 16 });
		e.r4 = text(610, 245, '0.40 → 0.20: 10 min', { size: 16 });
		e.r5 = text(610, 280, '0.20 → 0.10: 10 min', { size: 16 });
	}
	return {
		scene: { entities: e },
		metrics: { t: '10 min', conc: '0.40 mol/dm³', halves: revealed ? 'every 10 min' : '?', k: '?' }
	};
}

// ── step 4: why it is constant ──────────────────────────────────────────────
function why(): Entities {
	return {
		ax: graphAxes(),
		cv: plot(F, sample(F, conc, 60), { tone: 'blue', width: 3, dots: [0, 0.8, 10, 0.4] }),
		t0: line(F, -K * 0.8, 0.8, { tone: 'accent', width: 2.5 }),
		t1: line(F, -K * 0.4, 0.4 + K * 0.4 * 10, { tone: 'accent', width: 2.5 }),
		work: panel(
			440,
			60,
			340,
			[
				'rate $= k[A]$',
				'0.80: rate 0.055 per min',
				'0.40: rate 0.028 per min',
				'same fraction lost each minute',
				'$[A] = [A]_0 e^{-kt}$',
				'$t_{1/2} = \\dfrac{\\ln 2}{k} = \\dfrac{0.693}{k}$'
			],
			{ title: 'First order', size: 16, lineH: 44, highlight: 5 }
		)
	};
}

// ── step 5: compare orders ──────────────────────────────────────────────────
const ORD: Record<
	string,
	{
		f: (t: number) => number;
		marks: number[];
		l1: string;
		l2: string;
		tone: 'blue' | 'result' | 'accent';
	}
> = {
	zero: {
		f: (t) => Math.max(0, 0.8 - 0.04 * t),
		marks: [10, 15, 17.5],
		l1: 'Zero order: straight down',
		l2: 'half-lives: 10, 5, 2.5 min',
		tone: 'blue'
	},
	first: {
		f: conc,
		marks: [10, 20, 30],
		l1: 'First order: halves steadily',
		l2: 'half-lives: 10, 10, 10 min',
		tone: 'result'
	},
	second: {
		f: (t) => 1 / (1.25 + 0.125 * t),
		marks: [10, 30],
		l1: 'Second order: slows a lot',
		l2: 'half-lives: 10, 20, 40 min',
		tone: 'accent'
	}
};

function orders(which: string) {
	const key = ORD[which] ? which : 'first';
	const o = ORD[key]!;
	const dots: number[] = [];
	o.marks.forEach((t) => dots.push(t, o.f(t)));
	return {
		scene: {
			entities: {
				ax: graphAxes(),
				cv: plot(F, sample(F, o.f, 100), { tone: o.tone, width: 3, dots }),
				l1: text(610, 130, o.l1, { size: 17 }),
				l2: text(610, 175, o.l2, { size: 17, tone: o.tone }),
				l3: text(610, 240, 'each curve starts at 0.80', { size: 15, tone: 'muted' }),
				l4: text(610, 270, 'and first halves at 10 min', { size: 15, tone: 'muted' })
			}
		},
		metrics: {
			t: '0–50 min',
			conc: '0.80 → …',
			halves: key === 'first' ? 'constant' : key === 'zero' ? 'shrinking' : 'growing',
			k: '0.0693 min⁻¹'
		}
	};
}

// ── step 6: the ln graph ────────────────────────────────────────────────────
const L: Frame = { x: 100, y: 70, w: 320, h: 290, xmin: 0, xmax: 50, ymin: -4, ymax: 0 };

function lnGraph(): Entities {
	const dots: number[] = [];
	for (let t = 0; t <= 50; t += 10) dots.push(t, Math.log(conc(t)));
	return {
		ax: axes(L, { xstep: 10, ystep: 1, xlabel: '', ylabel: '' }),
		yl: text(250, 395, 'time (min) →   up: ln [$\\ce{H2O2}$]', { size: 15, tone: 'muted' }),
		ln: plot(
			L,
			sample(L, (t) => Math.log(conc(t)), 20),
			{ tone: 'result', width: 3, dots }
		),
		work: panel(
			450,
			60,
			325,
			[
				'$\\ln[A] = \\ln[A]_0 - kt$',
				'a straight line, slope $-k$',
				'slope $= \\dfrac{-3.689 - (-0.223)}{50}$',
				'$k = 0.0693$ per min',
				'$t_{1/2} = 0.693 \\div 0.0693 = 10$ min'
			],
			{ title: 'Test for first order', size: 16, lineH: 46, highlight: 3 }
		)
	};
}

// ── step 7: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				work: panel(
					50,
					70,
					440,
					revealed
						? [
								'50 min = 5 half-lives',
								'$0.80 \\to 0.40 \\to 0.20 \\to 0.10 \\to 0.050 \\to 0.025$',
								'or: $0.80 \\times (\\tfrac{1}{2})^5 = 0.80 \\div 32$',
								'= 0.025 mol/dm³'
							]
						: ['start: 0.80 mol/dm³', 'half-life: 10 min', '[$\\ce{H2O2}$] after 50 min = ?'],
					{ title: 'Your turn', size: 17, lineH: 50, highlight: revealed ? 3 : -1 }
				),
				b: glass('beaker', 650, 330, {
					fill: 0.6,
					liquid: 'blue',
					liquidAlpha: revealed ? 0.05 : 0.2,
					label: '50 min later'
				})
			}
		},
		metrics: { t: '50 min', conc: revealed ? '0.025 mol/dm³' : '?', halves: '5', k: '0.0693 min⁻¹' }
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		ax: graphAxes(),
		cv: plot(F, sample(F, conc, 60), { tone: 'blue', width: 3 }),
		...halfGuides(3),
		rules: panel(
			440,
			60,
			340,
			[
				'first order: rate $= k[A]$',
				'constant half-life $t_{1/2}$',
				'$t_{1/2} = 0.693 / k$',
				'after $n$ half-lives: $(\\tfrac{1}{2})^n$ left',
				'ln[A] against t: straight line'
			],
			{ title: 'Rules', size: 16, lineH: 46 }
		)
	};
}

const lesson: LessonInput = {
	id: 'half-life-kinetics',
	title: 'First-order reactions and half-life',
	summary:
		'Hydrogen peroxide breaking down on a catalyst halves every 10 minutes, whether you start with a lot or a little. See why first-order reactions have a half-life that never changes.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['rate-equations'],
	metrics: [
		{ key: 't', label: 'Time' },
		{ key: 'conc', label: '[H₂O₂]' },
		{ key: 'halves', label: 'Half-lives' },
		{ key: 'k', label: 'Rate constant k' }
	],
	goals: [
		{ text: 'Read a half-life off a concentration–time graph', step: 2 },
		{ text: 'Explain why a first-order reaction has a constant half-life', step: 4 },
		{ text: 'Use $t_{1/2} = 0.693/k$ and the ln graph to find k', step: 6 },
		{ text: 'Work out how much is left after a number of half-lives', step: 7 }
	],
	steps: [
		{
			short: 'Halving',
			chapter: 'problem',
			title: 'Does it keep halving?',
			body: [
				'Hydrogen peroxide breaks down into water and oxygen. With a little catalyst at 25 °C, its concentration falls from 0.80 to 0.40 mol/dm³ in 10 minutes, then to 0.20 in the next 10 minutes.',
				'The amount that disappears gets smaller each time, yet the time stays the same. What will it be at 30 minutes, and <b>why</b> does it halve so regularly?'
			],
			callout: {
				kind: 'concept',
				text: 'Square brackets mean concentration: [$\\ce{H2O2}$] is in mol/dm³ (mol/L).'
			},
			changes: ['+ table of concentrations', '+ beaker', '+ the question'],
			metrics: { t: '?', conc: '?', halves: '?', k: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Watch it fall',
			chapter: 'explore',
			title: 'The same time for every halving',
			body: [
				'Drag the time slider. Every 10 minutes the concentration halves: 0.80, 0.40, 0.20, 0.10… The time to halve is the <b>half-life</b>, $t_{1/2}$.',
				'Here $t_{1/2}$ = 10 min, and it is the same for every halving. At 30 minutes, 0.10 mol/dm³ is left.'
			],
			callout: {
				kind: 'warn',
				text: 'Two half-lives do not use it all up. After one half-life, half is left; after two, a <b>quarter</b>; after three, an eighth.'
			},
			changes: ['− table', '+ graph that fills in over time', '+ slider: time'],
			metrics: decay(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (min)', min: 0, max: 50, step: 5, value: 0 }]
			},
			scene: decay(0).scene,
			live: (v) => decay(Number(v.t))
		},
		{
			short: 'Start with less',
			chapter: 'predict',
			title: 'Start the clock at 0.40',
			body: [
				'Suppose you start timing when the concentration is already 0.40 mol/dm³. How long until it is 0.20 mol/dm³?'
			],
			revealBody: [
				'<b>10 minutes</b>, the same as before. Each halving takes 10 minutes, wherever you start.',
				'A half-life that doesn’t depend on the starting concentration is the mark of a <b>first-order</b> reaction.'
			],
			changes: ['− slider', '+ the full curve', '~ (after you answer) the halvings are marked'],
			metrics: startHalf(false).metrics,
			predict: {
				question: 'From 0.40 to 0.20 takes…',
				choices: [
					{
						text: '5 minutes: half as much, so half the time',
						hint: 'There is less to lose, but it is also lost more slowly. Read the graph from 0.40 down to 0.20.'
					},
					{ text: '10 minutes, the same as before', correct: true },
					{
						text: '20 minutes: it slows down, so it takes longer',
						hint: 'It does slow down, but there is only half as much to lose. The two effects cancel: 10 minutes.'
					}
				]
			},
			scene: startHalf(false).scene,
			live: ({ revealed }) => startHalf(revealed === true)
		},
		{
			short: 'Why it is constant',
			chapter: 'derive',
			title: 'Half the amount, half the rate',
			body: [
				'This reaction is first order: rate $= k[\\ce{H2O2}]$. At 0.80 the tangent is steep; at 0.40 it is exactly <b>half as steep</b>. Half as much to lose, lost half as fast: the same time.',
				'Put another way, each minute the same <b>fraction</b> disappears. Solving rate $= k[A]$ gives $[A] = [A]_0 e^{-kt}$, and setting $[A] = \\tfrac{1}{2}[A]_0$ gives <b>$t_{1/2} = \\tfrac{\\ln 2}{k} = \\tfrac{0.693}{k}$</b>.'
			],
			callout: {
				kind: 'tip',
				text: '$e^{-kt}$ is an exponential decay; ln is the natural logarithm, which undoes $e$. ln 2 = 0.693.'
			},
			changes: ['~ halving marks off', '+ tangents at 0.80 and 0.40', '+ working'],
			metrics: { t: '0 and 10 min', conc: '0.80 and 0.40', halves: '1', k: '0.0693 min⁻¹' },
			scene: { entities: why() }
		},
		{
			short: 'Other orders',
			chapter: 'explore',
			title: 'Only first order keeps a steady half-life',
			body: [
				'Compare three reactions that all start at 0.80 mol/dm³ and first halve at 10 minutes. Switch between them and read the half-lives.',
				'Zero order loses the same <b>amount</b> each minute, so its half-lives shrink. Second order slows down even more, so its half-lives grow. Only first order keeps them equal.'
			],
			callout: {
				kind: 'insight',
				text: 'Radioactive decay is first order too, which is why every radioactive isotope has a fixed half-life.'
			},
			changes: [
				'− tangents and working',
				'+ curve with halving dots',
				'+ switch: zero, first, second order'
			],
			metrics: orders('first').metrics,
			interact: {
				kind: 'toggle',
				key: 'o',
				label: 'Order',
				value: 'first',
				options: [
					{ value: 'zero', label: 'Zero' },
					{ value: 'first', label: 'First' },
					{ value: 'second', label: 'Second' }
				]
			},
			scene: orders('first').scene,
			live: (v) => orders(String(v.o))
		},
		{
			short: 'The ln graph',
			chapter: 'technique',
			title: 'A straight-line test',
			body: [
				'Take the natural log of each concentration and plot ln[$\\ce{H2O2}$] against time. For a first-order reaction the points lie on a <b>straight line</b>: $\\ln[A] = \\ln[A]_0 - kt$.',
				'Its slope is $-k$. Here the slope is $-0.0693$ per minute, so $k$ = 0.0693 min⁻¹ and $t_{1/2} = 0.693 \\div 0.0693 = 10$ min.'
			],
			callout: {
				kind: 'tip',
				text: 'In seconds: $k = 0.0693 \\div 60 = 1.16 \\times 10^{-3}$ s⁻¹. A curved ln graph means the reaction is not first order.'
			},
			changes: ['− curve', '+ ln graph with a straight line', '+ working for k'],
			metrics: {
				t: '0–50 min',
				conc: 'ln falls steadily',
				halves: 'every 10 min',
				k: '0.0693 min⁻¹'
			},
			scene: { entities: lnGraph() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How much is left after 50 minutes?',
			body: [
				'Start with 0.80 mol/dm³ of hydrogen peroxide; the half-life is 10 minutes. What is the concentration after 50 minutes, in mol/dm³?'
			],
			revealBody: [
				'50 minutes is 5 half-lives: $0.80 \\to 0.40 \\to 0.20 \\to 0.10 \\to 0.050 \\to$ <b>0.025 mol/dm³</b>. That is $(\\tfrac{1}{2})^5 = \\tfrac{1}{32}$ of the start.'
			],
			changes: ['− ln graph', '+ working', '~ (after you answer) the working fills in'],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: '[H₂O₂] after 50 min = … mol/dm³',
				answer: 0.025,
				tolerance: 0.001,
				hints: [
					{ values: [0], text: 'Halving never reaches zero. Halve 0.80 five times.' },
					{ values: [0.05], text: 'That is after 4 half-lives (40 min). Halve once more.' },
					{
						values: [0.16],
						text: 'That is 0.80 ÷ 5. Each half-life divides by 2, so 5 of them divide by 32.'
					}
				],
				otherHint: '50 ÷ 10 = 5 half-lives. Halve 0.80 five times.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>half-life</b> $t_{1/2}$ is the time for a concentration to fall to half.</li><li>A <b>first-order</b> reaction (rate $= k[A]$) has a constant half-life: half the amount, lost half as fast.</li><li>$t_{1/2} = \\tfrac{\\ln 2}{k} = \\tfrac{0.693}{k}$, whatever the starting concentration.</li><li>After $n$ half-lives, $(\\tfrac{1}{2})^n$ is left: never zero.</li><li>A straight line of ln[A] against time, slope $-k$, shows a reaction is first order.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the Arrhenius equation. Exactly how does k change with temperature?'
			},
			changes: ['− working', '+ curve with three half-lives', '+ rules'],
			metrics: {
				t: '10 min each',
				conc: '0.80 → 0.40 → 0.20 → 0.10',
				halves: 'constant',
				k: '0.0693 min⁻¹'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A first-order reaction has $k = 0.0231$ s⁻¹. What is its half-life in seconds? ($t_{1/2} = 0.693 \\div k$)',
			answer: 30,
			tolerance: 0.5,
			unit: 's',
			explain: '$t_{1/2} = 0.693 \\div 0.0231 = 30$ s.'
		},
		{
			kind: 'choice',
			question: 'What fraction of a first-order reactant is left after 3 half-lives?',
			choices: [
				{ text: '$\\tfrac{1}{6}$' },
				{ text: 'none' },
				{ text: '$\\tfrac{1}{8}$', correct: true },
				{ text: '$\\tfrac{1}{3}$' }
			],
			explain: 'Each half-life halves what is left: $(\\tfrac12)^3 = \\tfrac18$.'
		},
		{
			kind: 'choice',
			question: 'The starting concentration of a first-order reactant is doubled. Its half-life…',
			choices: [{ text: 'doubles' }, { text: 'stays the same', correct: true }, { text: 'halves' }],
			explain: 'For first order, $t_{1/2} = 0.693 \\div k$, which doesn’t depend on concentration.'
		}
	]
};

export default lesson;
