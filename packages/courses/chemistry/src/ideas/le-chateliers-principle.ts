import type { Entity, Tone } from '@dfs/engine';
import { axes, card, plot, rect, sample, segment, text, type Frame } from '@dfs/kit-math-2d';
import { particleBox } from '@dfs/kit-chem-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: Le Chatelier's principle (and what equilibrium really is).
 * Built from generic shapes: the amount bars are math-2d `rect`s, the plant
 * loop is `card`s joined by `segment` arrows. The flask is a chem-2d
 * `particleBox`.
 *
 * Toy model (amounts in any units, volume V): N₂ + 3H₂ ⇌ 2NH₃ with
 * K = n(NH₃)² V² / (n(N₂) n(H₂)³). Balance 10 : 30 : 6 at V = 1 gives
 * K = 36 / 270 000 = 1/7500. Each push is solved exactly by bisection, so
 * the bars always obey K: add 10 N₂ → about 19.3 : 27.8 : 7.4; halve V
 * (double pressure) → about 8.6 : 25.7 : 8.9; heat (toy: K falls to a
 * quarter) → about 11.2 : 33.5 : 3.7; remove all NH₃ → about 8.0 : 24.1 : 3.9.
 * Time curves: x = 3(1 − e^−t) from 13 : 39 : 0 levels off at 10 : 30 : 6.
 * Rates (any units): forward 4 + 8e^−t, backward 4(1 − e^−t), both → 4.
 * Haber: ΔH = −92 kJ per mol of the equation (2 mol NH₃), 450 °C, 200 atm,
 * iron, about 15 % per pass (as in the haber-fertiliser case).
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{N2 + 3H2 <=> 2NH3}$';
const NAMES = ['$\\ce{N2}$', '$\\ce{H2}$', '$\\ce{NH3}$'];
const TONES: Tone[] = ['blue', 'accent', 'result'];
const BASE: Amounts = [10, 30, 6];
const K0 = 36 / 270000;

type Amounts = [number, number, number];

/** Shift x (mol of the equation) that brings the mixture back to K. */
function settle(a: Amounts, V: number, K: number): Amounts {
	const f = (x: number) =>
		2 * Math.log(a[2] + 2 * x) + 2 * Math.log(V) - Math.log(a[0] - x) - 3 * Math.log(a[1] - 3 * x);
	let lo = -a[2] / 2 + 1e-9;
	let hi = Math.min(a[0], a[1] / 3) - 1e-9;
	for (let i = 0; i < 80; i++) {
		const mid = (lo + hi) / 2;
		if (f(mid) > Math.log(K)) hi = mid;
		else lo = mid;
	}
	const x = (lo + hi) / 2;
	return [a[0] - x, a[1] - 3 * x, a[2] + 2 * x];
}

const fmt = (v: number) => (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, '');
const total = (a: Amounts) => a[0] + a[1] + a[2];

// ── Amount bars: one group of three ─────────────────────────────────────────
const BASEY = 330;
const PX = 5.5;
function bars(g: number, cx: number, a: Amounts, title: string, titleTone: Tone = 'ink'): Entities {
	const out: Entities = {
		[`t${g}`]: text(cx, 112, title, { size: 16, tone: titleTone }),
		[`base${g}`]: segment(cx - 85, BASEY, cx + 85, BASEY, { width: 2, tone: 'muted' })
	};
	a.forEach((v, i) => {
		const x = cx + (i - 1) * 54;
		const h = Math.max(1, v * PX);
		out[`b${g}${i}`] = rect(x - 20, BASEY - h, 40, h, { tone: TONES[i], fill: 0.55, width: 1.5 });
		out[`v${g}${i}`] = text(x, BASEY - h - 12, fmt(v), { size: 14, bold: false });
		out[`n${g}${i}`] = text(x, BASEY + 20, NAMES[i]!, { size: 15 });
	});
	return out;
}

function withoutTitle(e: Entities): Entities {
	const out = { ...e };
	for (const k of Object.keys(out)) if (/^t\d$/.test(k)) delete out[k];
	return out;
}

// ── Step 1: the popular picture ─────────────────────────────────────────────
function myth(): Entities {
	return {
		eq: text(400, 42, EQ, { size: 24 }),
		tag: card(400, 92, 'common idea', { w: 170, h: 36, tone: 'unknown', size: 16 }),
		flask: particleBox(70, 140, 260, 210, {
			n: 12,
			tone: 'blue',
			n2: 12,
			tone2: 'result',
			heat: 2,
			diffuse: 1,
			phase: 0,
			wiggle: 0,
			seed: 7,
			lid: true
		}),
		flaskL: text(200, 378, 'a sealed flask “at equilibrium”', { size: 16 }),
		m1: text(570, 175, '“the reaction has stopped”', { size: 19, tone: 'unknown' }),
		m2: text(570, 225, '“half reactants, half products”', { size: 19, tone: 'unknown' }),
		key1: text(520, 285, 'blue: $\\ce{N2}$ and $\\ce{H2}$', {
			size: 15,
			tone: 'blue',
			anchor: 'start'
		}),
		key2: text(520, 315, 'green: $\\ce{NH3}$', { size: 15, tone: 'result', anchor: 'start' }),
		q: text(570, 380, 'Is that what equilibrium means?', { size: 19, tone: 'unknown' })
	};
}

// ── Step 2: the one-sentence idea ───────────────────────────────────────────
function idea(): Entities {
	return {
		eq: text(400, 42, EQ, { size: 24 }),
		fwd: segment(300, 72, 500, 72, { width: 3, arrow: 'end', tone: 'result' }),
		fwdL: text(400, 92, 'forward: as fast as…', { size: 15, tone: 'result' }),
		back: segment(500, 108, 300, 108, { width: 3, arrow: 'end', tone: 'accent' }),
		backL: text(400, 128, '…backward', { size: 15, tone: 'accent' }),
		...withoutTitle(bars(1, 400, BASE, '')),
		note: text(400, 385, 'amounts steady, but not equal: 10 : 30 : 6 in this picture', {
			size: 17,
			tone: 'result'
		})
	};
}

// ── Steps 3–4: amounts and rates over time ──────────────────────────────────
const F: Frame = { x: 110, y: 60, w: 470, h: 300, xmin: 0, xmax: 5, ymin: 0, ymax: 40 };
const R: Frame = { ...F, ymax: 12 };
const xt = (t: number) => 3 * (1 - Math.exp(-t));

function amountsOverTime(): Entities {
	const curves: [number, (t: number) => number][] = [
		[0, (t) => 13 - xt(t)],
		[1, (t) => 39 - 3 * xt(t)],
		[2, (t) => 2 * xt(t)]
	];
	const out: Entities = {
		ax: axes(F, { xstep: 1, ystep: 10, xlabel: 'time', ylabel: 'amount' })
	};
	for (const [i, fn] of curves) {
		out[`c${i}`] = plot(F, sample(F, fn, 60), { tone: TONES[i], width: 3 });
		const end = fn(20);
		out[`cl${i}`] = text(600, F.y + F.h - (end / 40) * F.h, `${NAMES[i]} ${fmt(end)}`, {
			size: 16,
			tone: TONES[i],
			anchor: 'start'
		});
	}
	out.flat = text(320, 405, 'the lines go flat at different heights', { size: 17 });
	return out;
}

function ratesOverTime(): Entities {
	return {
		ax: axes(R, { xstep: 1, ystep: 4, xlabel: 'time', ylabel: 'rate' }),
		c0: plot(
			R,
			sample(R, (t) => 4 + 8 * Math.exp(-t), 60),
			{ tone: 'result', width: 3 }
		),
		c1: plot(
			R,
			sample(R, (t) => 4 * (1 - Math.exp(-t)), 60),
			{ tone: 'accent', width: 3 }
		),
		cl0: text(200, 95, 'forward', { size: 16, tone: 'result', anchor: 'start' }),
		cl1: text(200, 335, 'backward', { size: 16, tone: 'accent', anchor: 'start' }),
		meet: text(600, 210, 'equal, not zero', { size: 16, anchor: 'start' }),
		meetA: segment(596, 216, 560, 254, { width: 2, arrow: 'end' }),
		flat: text(345, 405, 'both keep going; they cancel out', { size: 17 })
	};
}

// ── Step 5: push it and watch it push back ──────────────────────────────────
type Push = 'add' | 'squeeze' | 'heat' | 'remove';
const PUSHES: Record<Push, { say: string; after: Amounts; V: number; K: number; result: string }> =
	{
		add: {
			say: 'pump in 10 more $\\ce{N2}$',
			after: [20, 30, 6],
			V: 1,
			K: K0,
			result: 'some of the extra $\\ce{N2}$ is used up: it shifts right, toward $\\ce{NH3}$'
		},
		squeeze: {
			say: 'squeeze to half the volume: double pressure',
			after: BASE,
			V: 0.5,
			K: K0,
			result: 'it shifts right, to fewer gas molecules: 4 molecules make only 2 $\\ce{NH3}$'
		},
		heat: {
			say: 'heat it (the forward reaction gives out heat)',
			after: BASE,
			V: 1,
			K: K0 / 4,
			result: 'it shifts left, the way that takes heat in: less $\\ce{NH3}$'
		},
		remove: {
			say: 'cool the gas so the $\\ce{NH3}$ turns liquid, and drain it off',
			after: [10, 30, 0],
			V: 1,
			K: K0,
			result: 'more $\\ce{NH3}$ forms from the leftover gas: it shifts right'
		}
	};

function push(raw: string) {
	const key: Push = raw in PUSHES ? (raw as Push) : 'add';
	const p = PUSHES[key];
	const end = settle(p.after, p.V, p.K);
	const e: Entities = {
		eq: text(400, 34, EQ, { size: 22 }),
		say: text(400, 72, p.say, { size: 17, tone: 'unknown' }),
		...bars(0, 140, BASE, 'at balance'),
		a01: segment(238, 230, 268, 230, { width: 2.5, arrow: 'end' }),
		...bars(1, 400, p.after, 'just after the push', 'unknown'),
		a12: segment(498, 230, 528, 230, { width: 2.5, arrow: 'end' }),
		...bars(2, 660, end, 'new balance', 'result'),
		res: text(400, 378, p.result, { size: 16, tone: 'result', w: 740 }),
		tot: text(
			400,
			414,
			`all molecules: ${fmt(total(BASE))} → ${fmt(total(p.after))} → ${fmt(total(end))}`,
			{ size: 15, tone: 'muted', bold: false }
		)
	};
	return { scene: { entities: e } };
}

// ── Step 6: the Haber process ───────────────────────────────────────────────
function haber(): Entities {
	return {
		eq: text(400, 36, EQ + '   ΔH = −92 kJ/mol', { size: 21 }),
		in: card(110, 120, '$\\ce{N2}$ + $\\ce{H2}$ in', { w: 150, h: 56, tone: 'given', size: 16 }),
		a1: segment(190, 120, 235, 120, { width: 2.5, arrow: 'end' }),
		convT: text(360, 72, 'converter', { size: 15, tone: 'blue' }),
		conv: card(360, 120, '450 °C, 200 atm, iron', {
			w: 230,
			h: 70,
			tone: 'blue',
			size: 16
		}),
		a2: segment(480, 120, 525, 120, { width: 2.5, arrow: 'end' }),
		coolT: text(640, 72, 'cooler', { size: 15, tone: 'result' }),
		cool: card(640, 120, 'NH₃ turns liquid', {
			w: 220,
			h: 70,
			tone: 'result',
			size: 16
		}),
		out: segment(640, 160, 640, 205, { width: 2.5, arrow: 'end', tone: 'result' }),
		outL: text(640, 225, 'liquid ammonia out', { size: 15, tone: 'result' }),
		r1: segment(560, 160, 560, 190, { width: 2.5 }),
		r2: segment(560, 190, 360, 190, { width: 2.5 }),
		r3: segment(360, 190, 360, 160, { width: 2.5, arrow: 'end' }),
		rL: text(450, 210, 'unreacted gas recycled', { size: 15, tone: 'muted', bold: false }),
		p1: text(60, 275, 'high pressure: 4 molecules → 2, so it shifts toward ammonia', {
			size: 16,
			anchor: 'start'
		}),
		p2: text(
			60,
			315,
			'cooler would give more ammonia, but far too slowly: 450 °C is a compromise',
			{
				size: 16,
				anchor: 'start'
			}
		),
		p3: text(60, 355, 'taking ammonia away keeps pulling the reaction forward', {
			size: 16,
			anchor: 'start'
		}),
		p4: text(60, 395, 'the iron catalyst gets there faster but does not move the balance', {
			size: 16,
			anchor: 'start',
			tone: 'muted'
		})
	};
}

// ── Step 7: myth versus reality ─────────────────────────────────────────────
function versus(): Entities {
	const rows: [string, string][] = [
		['the reaction has stopped', 'both ways, at equal rates'],
		['equal amounts', 'steady amounts, often very unequal'],
		['it undoes a push completely', 'it only partly counteracts it'],
		['a catalyst shifts it', 'a catalyst only gets there faster']
	];
	const out: Entities = {
		hm: text(200, 45, 'common idea', { size: 18, tone: 'unknown' }),
		hr: text(580, 45, 'what chemists mean', { size: 18, tone: 'result' })
	};
	rows.forEach(([m, r], i) => {
		const y = 110 + i * 85;
		out[`m${i}`] = card(200, y, m, { w: 300, h: 60, tone: 'unknown', size: 16, crossed: true });
		out[`ar${i}`] = segment(365, y, 405, y, { width: 2.5, arrow: 'end' });
		out[`r${i}`] = card(580, y, r, { w: 320, h: 60, tone: 'result', size: 16 });
	});
	return out;
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	const end = settle([20, 30, 6], 1, K0);
	return {
		eq: text(400, 42, EQ, { size: 24 }),
		...bars(0, 140, BASE, 'at balance'),
		a01: segment(238, 230, 268, 230, { width: 2.5, arrow: 'end' }),
		...bars(1, 400, [20, 30, 6], 'push', 'unknown'),
		a12: segment(498, 230, 528, 230, { width: 2.5, arrow: 'end' }),
		...bars(2, 660, end, 'pushes back, partly', 'result'),
		res: text(400, 395, 'push an equilibrium and it shifts to ease the push', {
			size: 18,
			tone: 'result'
		})
	};
}

const idea_: CaseStudyInput = {
	category: 'ideas',
	uses: ['dynamic-equilibrium', 'le-chatelier', 'haber-process'],
	lesson: {
		id: 'le-chateliers-principle',
		title: 'Le Chatelier: equilibrium never stops',
		summary:
			'“At equilibrium the reaction stops, half and half.” Neither is true. See the two-way traffic underneath, and how a mixture pushes back when you push it.',
		level: 'intermediate',
		minutes: 7,
		requires: [],
		version: 1,
		goals: [
			{ text: 'See that amounts at equilibrium are steady, but usually not equal', step: 3 },
			{ text: 'Explain why equilibrium is dynamic: both reactions go on at equal rates', step: 4 },
			{
				text: 'Predict how adding a substance, squeezing or heating shifts an equilibrium',
				step: 5
			},
			{ text: 'Explain the conditions of the Haber process with Le Chatelier’s principle', step: 6 }
		],
		metrics: [],
		steps: [
			{
				short: 'The usual picture',
				chapter: 'problem',
				title: 'What most people think equilibrium is',
				body: [
					'Nitrogen and hydrogen can make ammonia, and ammonia can split back into them: $\\ce{N2 + 3H2 <=> 2NH3}$. Leave them in a sealed flask and the amounts soon stop changing. Chemists say the mixture has reached <b>equilibrium</b>.',
					'Most people picture this as the end of the story: the reaction has stopped, with half reactants and half products. Le Chatelier’s principle is then “something about it moving when you change things”.'
				],
				changes: ['+ the equation', '+ a sealed flask', '+ the common idea, as a claim'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'What equilibrium really is',
				body: [
					'<b>At equilibrium, the forward and backward reactions both keep going at the same rate, so the amounts stay steady, but they are rarely equal.</b>',
					'Ammonia is made every second, and ammonia splits every second, equally fast. In this picture the steady mixture has 10 parts nitrogen, 30 hydrogen and 6 ammonia.'
				],
				callout: {
					kind: 'insight',
					text: 'Equilibrium is a balance of two motions, like an escalator you walk down while it carries you up: busy, yet you stay in one place.'
				},
				changes: ['− the flask', '+ forward and backward arrows', '+ steady, unequal amounts'],
				scene: { entities: idea() }
			},
			{
				short: 'Steady, not equal',
				chapter: 'explore',
				title: 'Start with no ammonia at all',
				body: [
					'Fill the flask with nitrogen and hydrogen only. At first ammonia forms quickly. The reactants fall and ammonia rises.',
					'Then all three lines go <b>flat</b>, at different heights. Nothing in the rule says “half and half”. Where they settle depends on the reaction and the conditions; some equilibria lie almost entirely on one side.'
				],
				changes: ['− the bars', '+ amount–time graph for all three gases'],
				scene: { entities: amountsOverTime() }
			},
			{
				short: 'Two-way traffic',
				chapter: 'derive',
				title: 'Why the lines go flat',
				body: [
					'Now plot how fast each reaction runs. As reactants are used up, the forward reaction slows. As ammonia builds up, the backward reaction speeds up.',
					'They meet: <b>forward rate = backward rate</b>. Each second, as much ammonia splits as forms, so the amounts stop changing, but neither rate is zero. If you could tag one nitrogen atom, you would see it move into ammonia and back out again, over and over.'
				],
				callout: {
					kind: 'tip',
					text: 'Chemists can do this tagging with heavy hydrogen (deuterium). Mix an equilibrium mixture made with it into one made with ordinary hydrogen: the heavy atoms soon spread into both the hydrogen and the ammonia, while the amounts stay the same.'
				},
				changes: [
					'~ amounts → rates',
					'+ forward and backward rate curves',
					'+ the point where they meet'
				],
				scene: { entities: ratesOverTime() }
			},
			{
				short: 'Push it',
				chapter: 'explore',
				title: 'Le Chatelier: push it and it pushes back',
				body: [
					'Le Chatelier’s principle: <b>if you disturb a mixture at equilibrium, it shifts in the direction that partly counteracts the change</b>, then settles at a new balance.',
					'Choose a push. Watch the middle bars (just after) and the right bars (the new balance). The amounts in this picture are worked out exactly from the same rule each time, in made-up units.'
				],
				callout: {
					kind: 'insight',
					text: 'Adding, removing or squeezing does not change the equilibrium constant K; the mixture moves to satisfy it again. Changing the temperature changes K itself.'
				},
				changes: [
					'− the graph',
					'+ three sets of bars: before, just after, new balance',
					'+ a choice of push'
				],
				interact: {
					kind: 'toggle',
					key: 'push',
					label: 'Push',
					value: 'add',
					options: [
						{ value: 'add', label: 'add N₂' },
						{ value: 'squeeze', label: 'squeeze' },
						{ value: 'heat', label: 'heat' },
						{ value: 'remove', label: 'remove NH₃' }
					]
				},
				scene: push('add').scene,
				live: (vars) => push(String(vars.push))
			},
			{
				short: 'The Haber process',
				chapter: 'explore',
				title: 'Where you meet it: making ammonia',
				body: [
					'Haber plants make well over 100 million tonnes of ammonia a year, mostly for fertiliser. Each step is Le Chatelier at work.',
					'The forward reaction gives out heat (ΔH = −92 kJ/mol), so a cooler converter would give more ammonia at equilibrium, but far too slowly. Plants run at about <b>450 °C and 200 atm</b> with an iron catalyst. Only about 15 % turns to ammonia per pass, less than the equilibrium share, because the gas leaves the converter before it gets there. So the ammonia is cooled to a liquid and removed, and the rest is recycled.'
				],
				callout: {
					kind: 'concept',
					text: 'Researchers estimate that food grown with nitrogen from the Haber process feeds about half the people alive today.'
				},
				changes: ['− the bars', '+ the plant loop', '+ four reasons for its conditions'],
				scene: { entities: haber() }
			},
			{
				short: 'What it isn’t',
				chapter: 'insight',
				title: 'What Le Chatelier does not say',
				body: [
					'Equilibrium is not a stop, and it is not half and half. The reactions carry on in both directions; the amounts are whatever makes the two rates equal.',
					'And the push-back is only partial: add 10 nitrogen and the mixture uses up a little of it, but ends with more nitrogen than before. The principle tells you the direction of the shift, not its size; for numbers, chemists use the equilibrium constant K.'
				],
				callout: {
					kind: 'warn',
					text: 'A catalyst does not shift an equilibrium. It speeds up both directions equally, so the same mixture is reached sooner.'
				},
				changes: ['− the plant', '+ four common ideas, crossed out', '+ what chemists mean'],
				scene: { entities: versus() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>At equilibrium, forward and backward reactions both run, at equal rates.</li><li>The amounts are steady but rarely equal.</li><li>Push it (add, remove, squeeze, heat) and it shifts to partly undo the push.</li><li>The Haber process uses this: high pressure and removing ammonia push the reaction forward.</li></ul>'
				],
				changes: ['− the comparison', '+ one push and its partial push-back'],
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A sealed flask of nitrogen, hydrogen and ammonia has reached equilibrium. Which is true?',
				choices: [
					{ text: 'No more ammonia is being made' },
					{ text: 'There must be equal amounts of reactants and products' },
					{ text: 'Ammonia forms and splits up at the same rate', correct: true },
					{ text: 'Only the backward reaction is still going' }
				],
				explain:
					'Equilibrium is dynamic: both reactions continue at equal rates, so the amounts stay steady without being equal.'
			},
			{
				kind: 'choice',
				question: 'A Haber plant raises the pressure. What happens to the equilibrium?',
				choices: [
					{
						text: 'It shifts toward ammonia, because that side has fewer gas molecules (4 become 2)',
						correct: true
					},
					{
						text: 'It shifts toward nitrogen and hydrogen, because pressure breaks molecules apart'
					},
					{ text: 'Nothing changes; pressure only changes the speed' }
				],
				explain:
					'Higher pressure is partly relieved by making fewer gas molecules, so the mixture shifts to the ammonia side.'
			},
			{
				kind: 'choice',
				question:
					'Extra nitrogen is pumped into a mixture at equilibrium. Once it settles, how much nitrogen is there?',
				choices: [
					{ text: 'Exactly as much as before the push' },
					{ text: 'More than before, but less than just after the push', correct: true },
					{ text: 'Less than before the push' }
				],
				explain:
					'The mixture uses up some of the extra nitrogen to make ammonia, which only partly counteracts the change.'
			}
		]
	}
};

export default idea_;
