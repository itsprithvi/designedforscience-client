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
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-nuclear-and-particles/04-half-life.md
 * No physics kit yet: nuclei are `counter`s in a 10 × 10 grid that fade at
 * fixed decay times (drawn once at random with a half-life of 8 days, seeded,
 * rounded to 0.1 day); jars are `rect`s; decay curves use `axes`, `plot`, `point`.
 *
 * Numbers: ln 2 = 0.693. Iodine-131 T½ = 8.0 days, λ = 0.087 per day
 * (1.0e-6 per second); 400 MBq → N = 4.0e14 nuclei = 0.087 μg. Carbon-14
 * T½ = 5730 years, λ = 1.21e-4 per year; a quarter left → 11,460 years;
 * 30% left → 5730 · ln(1/0.3) / 0.693 = 9953 years.
 */

type Entities = Record<string, Entity>;

const LN2 = Math.log(2);
const fmt = (v: number) => Math.round(v).toLocaleString('en-US');

// ── Decay times (days) of the 100 iodine-131 nuclei in step 3 ──────────────
// Left at 8, 16, 24, 32 days: 49, 25, 12, 6.
const DECAY = [
	9.1, 1.3, 4.9, 5.6, 5.3, 5.6, 14.3, 19.7, 3.8, 46.0, 1.6, 4.2, 35.6, 3.5, 5.2, 14.7, 0.3, 7.8,
	0.3, 4.3, 14.3, 14.7, 15.1, 36.3, 1.5, 18.2, 12.6, 21.8, 1.3, 1.9, 4.9, 1.4, 2.7, 13.5, 0.1, 19.6,
	3.9, 12.6, 25.6, 6.8, 1.2, 22.2, 4.3, 0.3, 4.8, 21.3, 67.5, 4.6, 15.7, 57.4, 10.7, 1.2, 18.9,
	28.1, 13.4, 13.0, 1.0, 9.1, 26.5, 18.0, 0.9, 28.3, 8.6, 10.0, 3.7, 1.6, 2.2, 23.6, 10.6, 1.0, 4.9,
	5.6, 10.9, 20.1, 26.2, 9.4, 3.2, 8.5, 7.9, 0.4, 36.5, 5.0, 3.2, 20.7, 13.4, 24.9, 16.1, 2.6, 10.3,
	17.8, 0.9, 2.6, 0.4, 15.7, 2.0, 4.0, 13.2, 5.9, 1.4, 4.7
];
const SORTED = [...DECAY].sort((a, b) => a - b);
const leftAt = (t: number) => DECAY.filter((d) => d > t).length;

// ── Step 1: wood and charcoal ──────────────────────────────────────────────
const CHARCOAL = [90, 312, 104, 284, 140, 272, 186, 276, 222, 290, 230, 318, 200, 332, 130, 330];

function woodScene(): Entities {
	return {
		log: rect(60, 140, 200, 60, { tone: 'teal', fill: 0.5 }),
		logL1: text(160, 222, 'fresh wood', { size: 17 }),
		logL2: text(160, 247, 'carbon-14: 100%', { size: 15, tone: 'muted' }),
		coal: polygon(CHARCOAL, { tone: 'ink', fill: 0.8 }),
		coalL1: text(160, 362, 'charcoal from an ancient fire', { size: 17 }),
		coalL2: text(160, 387, 'carbon-14: 25%', { size: 15, tone: 'muted' }),
		ask: panel(380, 140, 390, ['carbon-14 left: $\\tfrac14$ of fresh wood', 'age: ? years'], {
			size: 18,
			highlight: 1
		})
	};
}

// ── Step 2: three jars ─────────────────────────────────────────────────────
const JARS: [number, string, number, string][] = [
	[80, '0 days', 1, '800,000'],
	[330, '8 days', 0.5, '400,000'],
	[580, '16 days', 0.25, '200,000']
];

function jarScene(revealed: boolean): Entities {
	const out: Entities = {};
	JARS.forEach(([x, day, share, count], i) => {
		const shown = i < 2 || revealed;
		out[`jar${i}`] = rect(x, 170, 140, 160, { tone: 'muted', fill: 0.06 });
		out[`jar${i}D`] = text(x + 70, 360, day, { size: 17 });
		if (shown)
			out[`jar${i}F`] = rect(x + 3, 330 - 157 * share, 134, 157 * share - 1, {
				tone: 'teal',
				fill: 0.5
			});
		out[`jar${i}N`] = text(x + 70, 145, shown ? count : '?', {
			size: 20,
			tone: !shown ? 'unknown' : i === 2 ? 'result' : 'ink'
		});
		if (!shown) out[`jar${i}Q`] = text(x + 70, 255, '?', { size: 40, tone: 'unknown' });
	});
	return out;
}

// ── Step 3: 100 nuclei ─────────────────────────────────────────────────────
const G3: Frame = { x: 430, y: 80, w: 320, h: 260, xmin: 0, xmax: 32, ymin: 0, ymax: 100 };

function stairs(t: number): number[] {
	const pts = [0, 100];
	let n = 100;
	for (const d of SORTED) {
		if (d > t) break;
		pts.push(d, n, d, n - 1);
		n -= 1;
	}
	pts.push(t, n);
	return pts;
}

function gridScene(t: number) {
	const n = leftAt(t);
	const out: Entities = {};
	DECAY.forEach((d, i) => {
		const alive = d > t;
		out[`n${i}`] = counter(60 + (i % 10) * 27, 100 + Math.floor(i / 10) * 27, {
			r: 11,
			tone: alive ? 'accent' : 'muted',
			opacity: alive ? 1 : 0.35
		});
	});
	Object.assign(out, {
		keyA: counter(66, 380, { r: 7, tone: 'accent' }),
		keyAL: text(80, 380, 'iodine-131', { size: 15, anchor: 'start' }),
		keyD: counter(66, 408, { r: 7, tone: 'muted', opacity: 0.35 }),
		keyDL: text(80, 408, 'decayed: now xenon-131', { size: 15, anchor: 'start', tone: 'muted' }),
		ax: axes(G3, { xstep: 8, ystep: 25, xlabel: 'time (days)', ylabel: 'nuclei left' }),
		ideal: plot(
			G3,
			sample(G3, (x) => 100 * 0.5 ** (x / 8), 64),
			{ tone: 'muted', dashed: true }
		),
		real: plot(G3, stairs(t), { tone: 'accent', width: 2.5 }),
		now: point(G3, t, n, { tone: 'accent', label: String(n), labelPos: n > 85 ? 'se' : 'ne' })
	});
	return {
		scene: { entities: out },
		metrics: { t: `${t} days`, left: `${n} of 100`, half: '8.0 days', lam: '?' }
	};
}

// ── Step 4: the decay law ──────────────────────────────────────────────────
const G4: Frame = { x: 495, y: 80, w: 255, h: 260, xmin: 0, xmax: 32, ymin: 0, ymax: 100 };

function lawGraph(): Entities {
	return {
		ax: axes(G4, { xstep: 8, ystep: 25, xlabel: 'time (days)', ylabel: '% left' }),
		ideal: plot(
			G4,
			sample(G4, (x) => 100 * 0.5 ** (x / 8), 64),
			{ tone: 'accent', width: 2.5 }
		),
		h1: point(G4, 8, 50, { tone: 'result', guides: true, label: '50', labelPos: 'ne' }),
		h2: point(G4, 16, 25, { tone: 'result', guides: true, label: '25', labelPos: 'ne' }),
		h3: point(G4, 24, 12.5, { tone: 'result', guides: true, label: '12.5', labelPos: 'ne' })
	};
}

// ── Step 5: four isotopes ──────────────────────────────────────────────────
type Iso = {
	key: string;
	name: string;
	use: string;
	T: number;
	unit: string;
	tm: string;
	lam: string;
};
const ISOTOPES: Iso[] = [
	{
		key: 'i',
		name: 'iodine-131',
		use: 'thyroid treatment',
		T: 8,
		unit: 'days',
		tm: '8.0 days',
		lam: '0.087 per day'
	},
	{
		key: 'co',
		name: 'cobalt-60',
		use: 'cancer therapy',
		T: 5.3,
		unit: 'years',
		tm: '5.3 years',
		lam: '0.13 per year'
	},
	{
		key: 'c',
		name: 'carbon-14',
		use: 'dating',
		T: 5730,
		unit: 'years',
		tm: '5730 years',
		lam: '$1.21 \\times 10^{-4}$ per year'
	},
	{
		key: 'u',
		name: 'uranium-238',
		use: 'dating rocks',
		T: 4.5,
		unit: 'billion years',
		tm: '4.5 billion years',
		lam: '$1.5 \\times 10^{-10}$ per year'
	}
];

function isoScene(key: string) {
	const iso = ISOTOPES.find((s) => s.key === key) ?? ISOTOPES[0]!;
	const F: Frame = { x: 120, y: 100, w: 560, h: 240, xmin: 0, xmax: 4 * iso.T, ymin: 0, ymax: 100 };
	const out: Entities = {
		cap: text(400, 45, `${iso.name}: ${iso.use}`, { size: 20, tone: 'accent' }),
		ax: axes(F, { xstep: iso.T, ystep: 25, xlabel: `time (${iso.unit})`, ylabel: '% left' }),
		ideal: plot(
			F,
			sample(F, (x) => 100 * 0.5 ** (x / iso.T), 64),
			{ tone: 'accent', width: 2.5 }
		)
	};
	[50, 25, 12.5, 6.25].forEach((p, i) => {
		out[`h${i}`] = point(F, (i + 1) * iso.T, p, { tone: 'result', label: `${p}%`, labelPos: 'ne' });
	});
	return {
		scene: { entities: out },
		metrics: { t: iso.tm, left: '50%', half: iso.tm, lam: iso.lam }
	};
}

// ── Step 6: activity ───────────────────────────────────────────────────────
const G6: Frame = { x: 520, y: 90, w: 230, h: 250, xmin: 0, xmax: 32, ymin: 0, ymax: 400 };

function activityScene(): Entities {
	const out: Entities = {
		work: panel(
			30,
			60,
			420,
			[
				'$A$ = decays per second, in becquerels',
				'$A = \\lambda N$',
				'$\\lambda = 0.693 \\div (8.0 \\times 86\\,400\\ \\text{s}) = 1.0 \\times 10^{-6}$ /s',
				'400 MBq: $N = 4.0 \\times 10^{14}$ nuclei',
				'That is only 0.087 μg of iodine'
			],
			{ title: 'Activity', size: 17, highlight: 4 }
		),
		ax: axes(G6, { xstep: 8, ystep: 100, xlabel: 'time (days)', ylabel: 'activity (MBq)' }),
		curve: plot(
			G6,
			sample(G6, (x) => 400 * 0.5 ** (x / 8), 64),
			{ tone: 'accent', width: 2.5 }
		)
	};
	[400, 200, 100, 50, 25].forEach((a, i) => {
		out[`a${i}`] = point(G6, i * 8, a, { tone: 'result' });
	});
	return out;
}

// ── Steps 7–9: carbon-14 ───────────────────────────────────────────────────
const C14 = 5730;
const GC: Frame = { x: 400, y: 90, w: 350, h: 240, xmin: 0, xmax: 23000, ymin: 0, ymax: 100 };
const c14 = (F: Frame) =>
	plot(
		F,
		sample(F, (x) => 100 * 0.5 ** (x / C14), 80),
		{ tone: 'accent', width: 2.5 }
	);
const ageOf = (pct: number) => (C14 * Math.log(100 / pct)) / LN2;

function carbonGraph(pct: number, label: string, guides: boolean): Entities {
	const t = ageOf(pct);
	return {
		ax: axes(GC, { xstep: C14, ystep: 25, xlabel: 'time (years)', ylabel: '% carbon-14 left' }),
		curve: c14(GC),
		level: segment(GC.x, sy(GC, pct), GC.x + GC.w, sy(GC, pct), { tone: 'muted', dashed: true }),
		at: point(GC, t, pct, { tone: 'result', guides, label, labelPos: t > 15000 ? 'nw' : 'ne' })
	};
}

function datingScene(revealed: boolean): Entities {
	return {
		coal: polygon(
			CHARCOAL.map((v, i) => (i % 2 === 0 ? 0.6 * v + 20 : 0.6 * v - 20)),
			{ tone: 'ink', fill: 0.8 }
		),
		coalL: text(100, 215, '25% left', { size: 17 }),
		work: panel(
			30,
			250,
			300,
			[
				'$100\\% \\to 50\\% \\to 25\\%$',
				revealed ? '$2 \\times 5730 = 11\\,460$ years' : 'age $= \\ ?$'
			],
			{ size: 18, ...(revealed ? { highlight: 1 } : {}) }
		),
		...carbonGraph(25, revealed ? '11,460 years' : '?', revealed)
	};
}

function logScene(pct: number) {
	const t = ageOf(pct);
	const f = pct / 100;
	return {
		scene: {
			entities: {
				work: panel(
					30,
					60,
					340,
					[
						'$\\dfrac{N}{N_0} = e^{-\\lambda t}$',
						'$t = \\dfrac{\\ln(N_0/N)}{\\lambda} = T_{1/2} \\times \\dfrac{\\ln(N_0/N)}{\\ln 2}$',
						`${pct}% left: $t = 5730 \\times \\dfrac{\\ln(1/${f})}{0.693}$`,
						`$= ${fmt(t).replace(',', '{,}')}$ years`
					],
					{ title: 'Age from the fraction left', size: 17, highlight: 3 }
				),
				...carbonGraph(pct, `${fmt(t)} years`, true)
			}
		},
		metrics: { t: `${fmt(t)} years`, left: `${pct}%`, half: '5730 years', lam: LAM_C }
	};
}

const LAM_C = '$1.21 \\times 10^{-4}$ per year';
const GR: Frame = { x: 60, y: 110, w: 270, h: 220, xmin: 0, xmax: 23000, ymin: 0, ymax: 100 };

const RECAP_RULES = [
	'Each nucleus decays at random',
	'Half-life: time for half to decay',
	'$N = N_0\\,e^{-\\lambda t}$, $T_{1/2} = 0.693/\\lambda$',
	'Activity $A = \\lambda N$ (Bq)',
	'$t = T_{1/2} \\times \\ln(N_0/N) / \\ln 2$'
];

const lesson: LessonInput = {
	id: 'half-life',
	title: 'Half-life and the decay law',
	summary:
		'Charcoal from an ancient fire still holds a little carbon-14. How much is left tells you, to within a few decades, how many thousand years ago the fire went out.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['radioactivity'],
	metrics: [
		{ key: 't', label: 'Time' },
		{ key: 'left', label: 'Left' },
		{ key: 'half', label: 'Half-life' },
		{ key: 'lam', label: 'Decay const λ' }
	],
	goals: [
		{
			text: 'Predict that a radioactive sample halves, then halves again, instead of running out',
			step: 2
		},
		{
			text: 'See that each nucleus decays at a random moment, yet a large sample halves in a fixed time',
			step: 3
		},
		{
			text: 'Use $N = N_0\\,(\\tfrac12)^{t/T_{1/2}} = N_0\\,e^{-\\lambda t}$ and $T_{1/2} = 0.693/\\lambda$',
			step: 4
		},
		{ text: 'Use activity $A = \\lambda N$, in becquerels', step: 6 },
		{ text: 'Find an age from the fraction left, with half-lives and with logarithms', step: 8 }
	],
	steps: [
		{
			short: 'Old charcoal',
			chapter: 'problem',
			title: 'How old is this charcoal?',
			body: [
				'Archaeologists dig up charcoal from a cooking fire in an ancient settlement. Measured in a lab, it holds only <b>a quarter of the carbon-14</b> that the same mass of fresh wood holds.',
				'Carbon-14 is radioactive. It slowly turns into nitrogen-14 by beta decay. Nobody wrote down when this fire burned. <b>How many years ago did that wood stop growing?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'While a tree is alive it keeps taking in carbon-14 from the air, so its share stays steady. When it dies the topping-up stops, and the carbon-14 starts to run down.'
			},
			changes: ['+ fresh wood and ancient charcoal', '+ the question panel'],
			metrics: { t: '?', left: '25%', half: '?', lam: '?' },
			scene: { entities: woodScene() }
		},
		{
			short: 'What’s left?',
			chapter: 'predict',
			title: 'After two half-lives, how many are left?',
			body: [
				'A hospital uses <b>iodine-131</b>, a beta emitter, to treat an overactive thyroid gland. A sample starts with 800,000 iodine-131 nuclei. After 8 days, 400,000 are left. That time, for half the nuclei to decay, is the <b>half-life</b>, $T_{1/2}$.',
				'How many will be left after 16 days?'
			],
			revealBody: [
				'<b>200,000.</b> In the second 8 days, half of what is left decays: half of 400,000. The sample doesn’t run out; it <b>halves again</b>, and again, every 8 days.'
			],
			changes: [
				'− wood and charcoal',
				'+ three jars of iodine-131 nuclei',
				'~ (after you answer) the third jar fills to a quarter'
			],
			metrics: { t: '16 days', left: '?', half: '8.0 days', lam: '?' },
			predict: {
				question: 'After 16 days, the sample has…',
				choices: [
					{
						text: 'none: 400,000 went in 8 days, so the other 400,000 go in the next 8',
						hint: 'Fewer nuclei are left to decay in the second 8 days, so fewer decay. Each one has the same chance as before.'
					},
					{ text: '200,000: half of what was left', correct: true },
					{
						text: '400,000 still: the ones left are the strong ones that won’t decay',
						hint: 'A nucleus has no memory. A survivor is as likely to decay in the next 8 days as any nucleus was at the start.'
					}
				]
			},
			scene: { entities: jarScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: jarScene(true) },
							metrics: { t: '16 days', left: '25%', half: '8.0 days', lam: '?' }
						}
					: {}
		},
		{
			short: 'Random, yet regular',
			chapter: 'explore',
			title: 'Watch 100 nuclei decay',
			body: [
				'Drag the slider to run time forward. Every nucleus has the same small chance of decaying each day, about 8%. <b>You can’t tell which one will go next</b>: they blink out at random all over the grid.',
				'Yet the total is regular. After 8 days about half are left (here 49), after 16 days about a quarter (25), after 24 days about an eighth (12). With millions of nuclei, the count follows the smooth curve almost exactly.'
			],
			callout: {
				kind: 'tip',
				text: 'Each decayed iodine-131 nucleus has become xenon-131: a beta decay, so $Z$ goes from 53 to 54.'
			},
			changes: ['− jars', '+ grid of 100 nuclei', '+ graph of nuclei left', '+ time slider'],
			metrics: gridScene(8).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (days)', min: 0, max: 32, step: 1, value: 8 }]
			},
			scene: gridScene(8).scene,
			live: (v) => gridScene(Number(v.t))
		},
		{
			short: 'The decay law',
			chapter: 'derive',
			title: 'Same fraction in equal times',
			body: [
				'Each nucleus has the same chance $\\lambda$ of decaying in each second, called the <b>decay constant</b>. So the number decaying per second is $\\lambda N$: twice as many nuclei, twice as many decays. As $N$ falls, the decays slow down.',
				'Losing the same fraction in equal times gives the exponential curve you met with a capacitor emptying: $N = N_0\\,e^{-\\lambda t}$. It halves every $T_{1/2} = 0.693/\\lambda$. For iodine-131, $\\lambda = 0.693 \\div 8.0$ days $= 0.087$ per day.'
			],
			callout: {
				kind: 'warn',
				text: 'A half-life is not half the time the sample lasts. After 2 half-lives a quarter is left, after 3 an eighth, after 10 about a thousandth. The curve gets closer and closer to zero but never quite reaches it.'
			},
			changes: [
				'− grid and slider',
				'+ panel: the decay law',
				'~ graph: smooth curve with halving points'
			],
			metrics: { t: '8 days', left: '50%', half: '8.0 days', lam: '0.087 per day' },
			scene: {
				entities: {
					law: panel(
						30,
						60,
						415,
						[
							'Each nucleus: chance $\\lambda$ per unit time',
							'Decays per second $= \\lambda N$',
							'$N = N_0\\,(\\tfrac12)^{t/T_{1/2}} = N_0\\,e^{-\\lambda t}$',
							'Half when $e^{-\\lambda T_{1/2}} = \\tfrac12$:',
							'$T_{1/2} = \\dfrac{\\ln 2}{\\lambda} = \\dfrac{0.693}{\\lambda}$'
						],
						{ title: 'The decay law', size: 17, highlight: 2 }
					),
					...lawGraph()
				}
			}
		},
		{
			short: 'Many clocks',
			chapter: 'explore',
			title: 'Same curve, very different times',
			body: [
				'Use the toggle to pick an isotope. Every one follows the <b>same curve</b>: half left after one half-life, a quarter after two. Only the time on the axis changes.',
				'Half-lives range from a fraction of a second to billions of years. Iodine-131 lasts days, cobalt-60 years, carbon-14 thousands of years, and uranium-238 has been decaying since the Earth formed and is only about half gone.'
			],
			callout: {
				kind: 'insight',
				text: 'Heating, crushing or burning a sample doesn’t change its half-life. Decay happens inside the nucleus, out of reach of chemistry, so each isotope keeps time like a clock.'
			},
			changes: [
				'− the decay-law panel',
				'~ graph: time in half-lives of the chosen isotope',
				'+ isotope toggle'
			],
			metrics: isoScene('i').metrics,
			interact: {
				kind: 'toggle',
				key: 'iso',
				label: 'Isotope',
				value: 'i',
				options: ISOTOPES.map((s) => ({ value: s.key, label: s.name }))
			},
			scene: isoScene('i').scene,
			live: (v) => isoScene(String(v.iso))
		},
		{
			short: 'Activity',
			chapter: 'insight',
			title: 'Counting decays: activity',
			body: [
				'A Geiger counter clicks once for each radiation it catches, so what we measure is the <b>activity</b>: decays per second. Its unit is the <b>becquerel</b>: 1 Bq = 1 decay per second. Since $A = \\lambda N$, the activity halves whenever $N$ halves.',
				'A patient might swallow an iodine-131 capsule of 400 MBq, 400 million decays every second. That is $4.0 \\times 10^{14}$ nuclei, yet less than a tenth of a microgram. After 8 days it is down to 200 MBq, after 16 days 100 MBq.'
			],
			callout: {
				kind: 'tip',
				text: 'That is why the patient is asked to keep away from small children and pregnant women for some days: the activity has to fall by several half-lives.'
			},
			changes: [
				'− toggle and isotope graph',
				'+ panel: activity',
				'+ graph of activity against time'
			],
			metrics: {
				t: '8 days',
				left: '50%',
				half: '8.0 days',
				lam: '$1.0 \\times 10^{-6}$ per second'
			},
			scene: { entities: activityScene() }
		},
		{
			short: 'Date the charcoal',
			chapter: 'technique',
			title: 'Back to the charcoal',
			body: [
				'Carbon-14 has a half-life of 5730 years. The charcoal has a quarter of the carbon-14 that fresh wood has.',
				'How many years ago did the tree die?'
			],
			revealBody: [
				'<b>About 11,460 years.</b> One half-life takes it from 100% to 50%, a second from 50% to 25%: $2 \\times 5730 = 11\\,460$ years. The fire burned more than eleven thousand years ago.'
			],
			changes: [
				'− activity panel and graph',
				'+ the charcoal',
				'+ carbon-14 curve with a 25% line',
				'~ (after you answer) the age fills in'
			],
			metrics: { t: '?', left: '25%', half: '5730 years', lam: LAM_C },
			interact: {
				kind: 'input',
				prompt: 'Age of the charcoal, in years: …',
				answer: 11460,
				tolerance: 100,
				hints: [
					{
						values: [5730],
						text: 'One half-life leaves a half, not a quarter. How many halvings take 100% to 25%?'
					},
					{
						values: [2865],
						text: 'That’s half a half-life. A quarter left means two whole half-lives have passed.'
					},
					{ values: [17190], text: 'Three half-lives would leave an eighth. A quarter needs two.' },
					{ values: [22920], text: 'Four half-lives would leave a sixteenth. A quarter needs two.' }
				],
				otherHint: 'Count the halvings from 100% to 25%, then multiply by 5730 years.'
			},
			scene: { entities: datingScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: datingScene(true) },
							metrics: { t: '11,460 years', left: '25%', half: '5730 years', lam: LAM_C }
						}
					: {}
		},
		{
			short: 'Any fraction',
			chapter: 'technique',
			title: 'Ages from any fraction, with logarithms',
			body: [
				'Most samples don’t have a neat quarter left. Take logarithms of the decay law: if $N/N_0 = e^{-\\lambda t}$, then $t = \\ln(N_0/N)/\\lambda$. Drag the slider to choose how much carbon-14 is left.',
				'With 30% left, $t = 5730 \\times \\ln(1/0.3) \\div 0.693 \\approx 9950$ years. Check against the graph: 30% is between one half-life (50%) and two (25%), and so is 9950 years.'
			],
			callout: {
				kind: 'tip',
				text: 'After about 50,000 years less than 0.3% of the carbon-14 is left, too little to measure well. That is the limit of carbon dating; older rocks are dated with longer-lived isotopes like uranium-238.'
			},
			changes: ['− the charcoal', '+ panel: the log formula', '+ slider for the fraction left'],
			metrics: logScene(30).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'Carbon-14 left (%)', min: 10, max: 90, step: 10, value: 30 }]
			},
			scene: logScene(30).scene,
			live: (v) => logScene(Number(v.p))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>You can’t say when one nucleus will decay, but a large sample <b>halves in a fixed time</b>, its half-life $T_{1/2}$.</li><li>After $n$ half-lives, $(\\tfrac12)^n$ is left: a half, a quarter, an eighth… It never quite reaches zero.</li><li>Decay law: $N = N_0\\,e^{-\\lambda t}$, with decay constant $\\lambda$ and $T_{1/2} = 0.693/\\lambda$.</li><li><b>Activity</b> $A = \\lambda N$ is measured in becquerels (decays per second); it halves with $N$.</li><li>Each isotope has its own half-life, from seconds to billions of years; heat and chemistry don’t change it.</li><li>Age from the fraction left: $t = T_{1/2} \\times \\ln(N_0/N) / \\ln 2$. Carbon-14 dates things up to about 50,000 years old.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: where does the energy of decay come from? From mass itself, through $E = mc^2$.'
			},
			changes: ['− the log panel and slider', '+ small carbon-14 graph', '+ recap card'],
			metrics: { t: '11,460 years', left: '25%', half: '5730 years', lam: LAM_C },
			scene: {
				entities: {
					ax: axes(GR, { xstep: C14, ystep: 25, xlabel: 'time (years)', ylabel: '% left' }),
					curve: c14(GR),
					h1: point(GR, C14, 50, { tone: 'result' }),
					h2: point(GR, 2 * C14, 25, { tone: 'result' }),
					h3: point(GR, 3 * C14, 12.5, { tone: 'result' }),
					rules: panel(400, 60, 370, RECAP_RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A sample of iodine-131 (half-life 8 days) has an activity of 1600 Bq. What is its activity 32 days later?',
			answer: 100,
			unit: 'Bq',
			explain: '32 days is 4 half-lives: $1600 \\times (\\tfrac12)^4 = 1600/16 = 100$ Bq.'
		},
		{
			kind: 'choice',
			question: 'A radioactive sample is heated to 500 °C. Its half-life…',
			choices: [
				{ text: 'gets shorter' },
				{ text: 'gets longer' },
				{ text: 'stays the same', correct: true },
				{ text: 'drops to zero' }
			],
			explain: 'Decay happens inside the nucleus; heat and chemistry do not change the half-life.'
		},
		{
			kind: 'number',
			question:
				'An isotope has a half-life of 10 s. Its decay constant $\\lambda$, in per second, to 4 decimal places?',
			answer: 0.0693,
			tolerance: 0.0001,
			unit: 'per second',
			explain: '$\\lambda = 0.693/T_{1/2} = 0.693/10 = 0.0693$ per second.'
		}
	]
};

export default lesson;
