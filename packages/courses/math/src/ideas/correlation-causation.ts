import type { Entity } from '@dfs/engine';
import { axes, counter, group, point, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: correlation is not causation.
 * The ice-cream data are made up (one seeded generator, so they are the same
 * on every load) but follow the real pattern: temperature drives both ice-cream
 * sales and drownings, which never affect each other in the model. Every r
 * shown is computed from the dots on screen.
 */

type Entities = Record<string, Entity>;

function mulberry32(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const rng = mulberry32(323);
/** Roughly bell-shaped noise with spread about 1. */
const noise = () => (rng() + rng() + rng() + rng() - 2) * 1.7;

/** Pearson's correlation coefficient. */
function corr(xs: number[], ys: number[]): number {
	const n = xs.length;
	const mx = xs.reduce((a, b) => a + b, 0) / n;
	const my = ys.reduce((a, b) => a + b, 0) / n;
	let sxy = 0;
	let sxx = 0;
	let syy = 0;
	for (let i = 0; i < n; i++) {
		sxy += (xs[i]! - mx) * (ys[i]! - my);
		sxx += (xs[i]! - mx) ** 2;
		syy += (ys[i]! - my) ** 2;
	}
	return sxy / Math.sqrt(sxx * syy);
}
const fmtR = (r: number) => (Math.round(r * 100) / 100).toFixed(2).replace('-', '−');

/* 36 months: temperature (°C), ice-cream sales (thousand cones), drownings. */
const N = 36;
const TEMP = Array.from(
	{ length: N },
	(_, i) => 18 - 10 * Math.cos((2 * Math.PI * i) / 12) + 2 * noise()
);
const ICE = TEMP.map((t) => Math.max(5, 12 + 3 * t + 7 * noise()));
const DROWN = TEMP.map((t) => Math.max(0.3, 0.5 + 0.28 * t + 1.0 * noise()));

type Band = 'cool' | 'mild' | 'hot';
const band = (t: number): Band => (t < 13 ? 'cool' : t < 23 ? 'mild' : 'hot');
const BAND_TONE = { cool: 'blue', mild: 'given', hot: 'error' } as const;

const SF: Frame = { x: 70, y: 70, w: 400, h: 280, xmin: 0, xmax: 120, ymin: 0, ymax: 12 };

const rOf = (keep: (i: number) => boolean) => {
	const idx = TEMP.map((_, i) => i).filter(keep);
	return corr(
		idx.map((i) => ICE[i]!),
		idx.map((i) => DROWN[i]!)
	);
};
const R_ALL = rOf(() => true);
const R_HOT = rOf((i) => band(TEMP[i]!) === 'hot');
const R_COOL = rOf((i) => band(TEMP[i]!) === 'cool');
const COUNT = (b: Band) => TEMP.filter((t) => band(t) === b).length;

type Mode = 'all' | 'weather' | 'cool' | 'hot';

function scatter(mode: Mode, f: Frame = SF): Entities {
	const out: Entities = {
		sAx: axes(f, { xstep: 20, ystep: 2, grid: false }),
		sXl: text(f.x + f.w / 2, f.y + f.h + 45, 'ice-cream sales (thousand cones a month)', {
			size: 15,
			tone: 'muted'
		}),
		sYl: text(f.x, f.y - 30, 'drownings a month', { size: 15, tone: 'muted', anchor: 'start' })
	};
	for (let i = 0; i < N; i++) {
		const b = band(TEMP[i]!);
		const coloured = mode !== 'all';
		const faded = (mode === 'hot' && b !== 'hot') || (mode === 'cool' && b !== 'cool');
		out[`p${i}`] = point(f, ICE[i]!, DROWN[i]!, {
			tone: coloured ? BAND_TONE[b] : 'ink',
			r: 6,
			alpha: faded ? 0.15 : 1
		});
	}
	return out;
}

function weatherKey(): Entities {
	return {
		k1: counter(560, 290, { r: 7, tone: 'blue' }),
		k1l: text(576, 290, 'cool month (below 13 °C)', { size: 15, tone: 'ink', anchor: 'start' }),
		k2: counter(560, 320, { r: 7, tone: 'given' }),
		k2l: text(576, 320, 'mild month', { size: 15, tone: 'ink', anchor: 'start' }),
		k3: counter(560, 350, { r: 7, tone: 'error' }),
		k3l: text(576, 350, 'hot month (23 °C or more)', { size: 15, tone: 'ink', anchor: 'start' })
	};
}

/** A box with words in it (a cause diagram node). */
const node = (
	id: string,
	x: number,
	y: number,
	w: number,
	words: string,
	tone: 'blue' | 'given' | 'error' | 'accent' | 'teal' | 'muted' | 'unknown' = 'blue'
): Entities => ({
	[`${id}Box`]: group(x, y, w, 44, { style: 'box', tone }),
	[`${id}T`]: text(x, y, words, { size: 16, tone: 'ink' })
});

const tag = (x: number, y: number, words: string, w = 180): Entities => ({
	tagBox: group(x, y, w, 38, { style: 'box', tone: 'unknown', dashed: true }),
	tagText: text(x, y, words, { size: 16, tone: 'unknown' })
});

/* Pure chance: x and y drawn independently, for each sample size. */
const SIZES = [5, 10, 20, 50, 100];
const CHANCE: Record<number, { x: number[]; y: number[] }> = {};
for (const n of SIZES)
	CHANCE[n] = {
		x: Array.from({ length: n }, () => 1 + 8 * rng()),
		y: Array.from({ length: n }, () => 1 + 8 * rng())
	};
const CF: Frame = { x: 80, y: 70, w: 340, h: 280, xmin: 0, xmax: 10, ymin: 0, ymax: 10 };

function chance(n: number): Entities {
	const d = CHANCE[n]!;
	const out: Entities = {
		cAx: axes(CF, { xstep: 2, ystep: 2, grid: false }),
		cXl: text(CF.x + CF.w / 2, CF.y + CF.h + 45, 'random number A', { size: 15, tone: 'muted' }),
		cYl: text(CF.x, CF.y - 30, 'random number B', { size: 15, tone: 'muted', anchor: 'start' }),
		cR: text(600, 150, `r = ${fmtR(corr(d.x, d.y))}`, { size: 30, tone: 'result' }),
		cN: text(600, 210, `${n} random pairs`, { size: 18, tone: 'ink' }),
		cNote: text(600, 270, 'A and B are unrelated', { size: 17, tone: 'muted' })
	};
	d.x.forEach(
		(x, i) => (out[`c${i}`] = point(CF, x, d.y[i]!, { tone: 'teal', r: n > 50 ? 4 : 6 }))
	);
	return out;
}
const snap = (raw: number) =>
	SIZES.reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));

/* A fair coin-toss split of 20 people; the 10 marked "already healthy" are a hidden factor. */
const PEOPLE = 20;
const HEALTHY = new Set([0, 2, 3, 6, 9, 11, 12, 15, 17, 18]);
const SPLIT = (() => {
	const order = Array.from({ length: PEOPLE }, (_, i) => i);
	for (let i = PEOPLE - 1; i > 0; i--) {
		const j = Math.floor(rng() * (i + 1));
		[order[i], order[j]] = [order[j]!, order[i]!];
	}
	return new Set(order.slice(0, PEOPLE / 2));
})();
const healthyIn = (inA: boolean) => [...HEALTHY].filter((i) => SPLIT.has(i) === inA).length;

function trial(split: boolean): Entities {
	const out: Entities = {};
	let a = 0;
	let b = 0;
	for (let i = 0; i < PEOPLE; i++) {
		let x: number;
		let y: number;
		if (!split) {
			x = 175 + (i % 10) * 50;
			y = 150 + Math.floor(i / 10) * 60;
		} else if (SPLIT.has(i)) {
			x = 95 + (a % 5) * 50;
			y = 180 + Math.floor(a / 5) * 60;
			a++;
		} else {
			x = 505 + (b % 5) * 50;
			y = 180 + Math.floor(b / 5) * 60;
			b++;
		}
		out[`m${i}`] = counter(x, y, {
			style: 'person',
			r: 18,
			tone: HEALTHY.has(i) ? 'result' : 'muted'
		});
	}
	if (split) {
		out.gA = group(195, 210, 290, 150, {
			style: 'box',
			tone: 'accent',
			label: 'gets the treatment'
		});
		out.gB = group(605, 210, 290, 150, {
			style: 'box',
			tone: 'blue',
			label: 'gets a dummy (placebo)'
		});
		out.cA = text(195, 330, `${healthyIn(true)} of 10 already healthy`, {
			size: 16,
			tone: 'result'
		});
		out.cB = text(605, 330, `${healthyIn(false)} of 10 already healthy`, {
			size: 16,
			tone: 'result'
		});
	} else {
		out.k1 = counter(260, 320, { style: 'person', r: 12, tone: 'result' });
		out.k1l = text(278, 320, 'already healthy (hidden)', {
			size: 15,
			tone: 'ink',
			anchor: 'start'
		});
	}
	out.coin = text(400, 400, split ? 'a coin toss decides the group' : '20 volunteers', {
		size: 18,
		tone: 'ink'
	});
	return out;
}

/* A perfect U-shape: y depends completely on x, yet r = 0. */
const UF: Frame = { x: 80, y: 80, w: 340, h: 260, xmin: 0, xmax: 10, ymin: 0, ymax: 26 };
const UX = Array.from({ length: 21 }, (_, i) => i / 2);
const UY = UX.map((x) => (x - 5) ** 2);
const R_U = corr(UX, UY);

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['scatter-plots-and-correlation', 'probability-basics'],
	lesson: {
		id: 'correlation-causation',
		title: 'Correlation is not causation: the ice-cream trap',
		summary:
			'Ice-cream sales and drownings rise and fall together. Ice cream is not to blame. Here is how two things can move together without one causing the other.',
		level: 'advanced',
		minutes: 7,
		requires: [],
		version: 1,
		goals: [
			{
				text: 'Tell correlation (moving together) from causation (one makes the other happen)',
				step: 2
			},
			{ text: 'Find a hidden common cause in a scatter plot', step: 3 },
			{ text: 'See how pure chance can fake a pattern in small data', step: 5 },
			{ text: 'Explain why randomised trials can test a cause', step: 6 }
		],
		metrics: [
			{ key: 'r', label: 'Correlation r' },
			{ key: 'pts', label: 'Dots' }
		],
		steps: [
			{
				short: 'Ice cream kills?',
				chapter: 'problem',
				title: 'Does ice cream cause drowning?',
				body: [
					'Each dot is one month in a seaside town: how much ice cream was sold, and how many people drowned (made-up but realistic numbers). The more ice cream, the more drownings.',
					'A common way of thinking says: if two things rise together, one must cause the other. So should the town ban ice cream?'
				],
				changes: ['+ 36 months as dots', '+ "common idea" arrow'],
				metrics: { r: fmtR(R_ALL), pts: N },
				scene: {
					entities: {
						...scatter('all'),
						...tag(620, 110, 'common idea'),
						...node('ice', 620, 190, 200, 'eating ice cream', 'accent'),
						arrow: segment(620, 214, 620, 266, { tone: 'unknown', width: 3, arrow: 'end' }),
						...node('drown', 620, 290, 200, 'drowning', 'error')
					}
				}
			},
			{
				short: 'Moving together',
				chapter: 'insight',
				title: 'What it actually says',
				body: [
					'<b>When two things move together (a correlation), that alone does not show that one causes the other.</b>',
					'Here a hidden third thing drives both: <b>hot weather</b>. On hot days people buy more ice cream, and more people go swimming, so more people drown. Ice cream and drowning never touch each other.'
				],
				callout: {
					kind: 'concept',
					text: 'The correlation r runs from −1 to 1. Near 1: the dots rise in a tight line. Near 0: no straight-line pattern. It measures how well a straight line fits, nothing about why.'
				},
				changes: [
					'− dots',
					'+ hot weather as a common cause',
					'~ ice cream → drowning becomes a dashed "only together" link'
				],
				metrics: { r: fmtR(R_ALL), pts: N },
				scene: {
					entities: {
						...node('heat', 400, 90, 200, 'hot weather', 'error'),
						...node('ice', 200, 300, 200, 'ice-cream sales', 'accent'),
						...node('swim', 600, 210, 200, 'more swimming', 'teal'),
						...node('drown', 600, 330, 200, 'drownings', 'error'),
						a1: segment(350, 114, 230, 276, { tone: 'ink', width: 3, arrow: 'end' }),
						a2: segment(450, 114, 570, 186, { tone: 'ink', width: 3, arrow: 'end' }),
						a3: segment(600, 234, 600, 306, { tone: 'ink', width: 3, arrow: 'end' }),
						arrow: segment(300, 316, 498, 330, { tone: 'unknown', width: 2.5, dashed: true }),
						link: text(380, 370, 'move together, no cause', { size: 16, tone: 'unknown' }),
						c1: text(200, 200, 'causes', { size: 15, tone: 'muted' }),
						c2: text(560, 130, 'causes', { size: 15, tone: 'muted' })
					}
				}
			},
			{
				short: 'Find the hidden cause',
				chapter: 'explore',
				title: 'Colour the months by weather',
				body: [
					'Switch the view. Colour each month by its temperature, then look at the hot months on their own, then the cool ones.',
					'Overall the dots rise steeply. But <b>among months with similar weather</b>, r drops close to 0: within similar weather, ice-cream sales tell you almost nothing about drownings. The pattern came from the weather.'
				],
				changes: ['+ dots coloured by temperature', '+ view switch'],
				metrics: { r: fmtR(R_ALL), pts: N },
				interact: {
					kind: 'toggle',
					key: 'view',
					label: 'Show',
					value: 'all',
					options: [
						{ value: 'all', label: 'All months' },
						{ value: 'weather', label: 'By weather' },
						{ value: 'hot', label: 'Hot only' },
						{ value: 'cool', label: 'Cool only' }
					]
				},
				scene: { entities: scatter('all') },
				live: (vars) => {
					const mode = String(vars.view) as Mode;
					const r = mode === 'hot' ? R_HOT : mode === 'cool' ? R_COOL : R_ALL;
					const pts = mode === 'hot' ? COUNT('hot') : mode === 'cool' ? COUNT('cool') : N;
					return {
						scene: {
							entities: {
								...scatter(mode),
								...(mode === 'all' ? {} : weatherKey()),
								rT: text(640, 150, `r = ${fmtR(r)}`, { size: 30, tone: 'result' }),
								rL: text(
									640,
									200,
									mode === 'hot'
										? 'hot months only'
										: mode === 'cool'
											? 'cool months only'
											: 'all 36 months',
									{
										size: 17,
										tone: 'ink'
									}
								)
							}
						},
						metrics: { r: fmtR(r), pts }
					};
				}
			},
			{
				short: 'Three other stories',
				chapter: 'explore',
				title: 'Three ways to fool yourself',
				body: [
					'When A and B move together, at least three other stories can explain it besides "A causes B".',
					'<b>A common cause</b> drives both (heat → ice cream and drownings). <b>Reverse direction</b>: B causes A (fast-spinning wind turbines do not make the wind blow; the wind spins them). <b>Chance</b>: with little data, unrelated things can line up by luck.'
				],
				callout: {
					kind: 'tip',
					text: 'A famous tongue-in-cheek note in 2012 found that countries that eat more chocolate have more Nobel prize winners per person (r ≈ 0.79 across 23 countries). Nobody thinks chocolate makes Nobel winners; a likely common cause is that richer countries tend to have more of both.'
				},
				changes: ['− weather diagram', '+ three small cause diagrams'],
				metrics: { r: '—', pts: '—' },
				scene: {
					entities: {
						h1: text(140, 70, 'common cause', { size: 18, tone: 'result' }),
						...node('cc', 140, 150, 150, 'hot weather', 'error'),
						...node('ccA', 75, 300, 120, 'ice cream', 'accent'),
						...node('ccB', 210, 300, 120, 'drownings', 'error'),
						cca1: segment(120, 174, 82, 276, { tone: 'ink', width: 2.5, arrow: 'end' }),
						cca2: segment(160, 174, 203, 276, { tone: 'ink', width: 2.5, arrow: 'end' }),
						h2: text(400, 70, 'reverse direction', { size: 18, tone: 'result' }),
						...node('rvA', 400, 150, 210, 'strong wind', 'teal'),
						...node('rvB', 400, 300, 210, 'turbine spins fast', 'blue'),
						rva: segment(400, 174, 400, 276, { tone: 'ink', width: 2.5, arrow: 'end' }),
						rvx: text(400, 370, 'not turbine → wind', { size: 15, tone: 'error' }),
						h3: text(660, 70, 'chance', { size: 18, tone: 'result' }),
						...node('chA', 660, 150, 170, 'random A', 'muted'),
						...node('chB', 660, 300, 170, 'random B', 'muted'),
						cha: segment(660, 174, 660, 276, { tone: 'unknown', width: 2.5, dashed: true }),
						chx: text(660, 370, 'small data, lucky line-up', { size: 15, tone: 'muted' })
					}
				}
			},
			{
				short: 'Chance patterns',
				chapter: 'explore',
				title: 'Patterns from pure chance',
				body: [
					'Each dot here pairs two random numbers that have nothing to do with each other. Change how many pairs there are.',
					'With only a handful of dots, luck alone can give a correlation that looks strong. With many dots, r settles near 0. <b>Small data can fake a pattern.</b>'
				],
				changes: ['− diagrams', '+ random pairs', '+ number of pairs slider'],
				metrics: { r: fmtR(corr(CHANCE[5]!.x, CHANCE[5]!.y)), pts: 5 },
				interact: {
					kind: 'slider',
					controls: [{ key: 'n', label: 'Random pairs', min: 5, max: 100, value: 5, snaps: SIZES }]
				},
				scene: { entities: chance(5) },
				live: (vars) => {
					const n = snap(Number(vars.n));
					return {
						scene: { entities: chance(n) },
						metrics: { r: fmtR(corr(CHANCE[n]!.x, CHANCE[n]!.y)), pts: n }
					};
				}
			},
			{
				short: 'Test it fairly',
				chapter: 'derive',
				title: 'How to test a cause: randomise',
				body: [
					'To test whether a treatment works, scientists split volunteers into two groups <b>by chance</b>, for example by a coin toss. Hidden factors, like who was already healthy, then tend to end up spread fairly evenly between the groups.',
					'So if the treated group does better, the treatment is the likely reason, not a hidden factor. This is a <b>randomised controlled trial</b>.'
				],
				changes: ['− scatter', '+ 20 volunteers', '~ split into two groups at random'],
				metrics: { r: '—', pts: '—' },
				scene: { entities: trial(true) }
			},
			{
				short: 'Where you meet it',
				chapter: 'insight',
				title: 'Where you meet it: a medicine story',
				body: [
					'For years, studies that only <i>watched</i> people found that women taking hormone replacement therapy (HRT) after menopause had less heart disease. Many doctors thought HRT protected the heart.',
					"Then a large randomised trial, the Women's Health Initiative, gave HRT or a placebo by chance to about 16,000 women. Reported in 2002, it found <b>no heart protection</b>. A likely reason: the women who chose HRT were, on average, healthier and better off to begin with."
				],
				changes: ['− volunteers', '+ "watching" vs "randomised" comparison'],
				metrics: { r: '—', pts: '—' },
				scene: {
					entities: {
						obs: group(210, 210, 330, 220, {
							style: 'box',
							tone: 'muted',
							label: 'watching people'
						}),
						o1: text(210, 140, 'HRT users: less', { size: 17, tone: 'ink' }),
						o2: text(210, 170, 'heart disease', { size: 17, tone: 'ink' }),
						o3: text(210, 230, 'but HRT users were', { size: 16, tone: 'muted' }),
						o4: text(210, 258, 'healthier to begin with', { size: 16, tone: 'muted' }),
						o5: text(210, 300, 'looked protective', { size: 18, tone: 'unknown' }),
						vs: text(400, 210, 'vs', { size: 20, tone: 'muted' }),
						rct: group(590, 210, 330, 220, {
							style: 'box',
							tone: 'accent',
							label: 'randomised trial (2002)'
						}),
						r1: text(590, 140, 'about 16,000 women', { size: 17, tone: 'ink' }),
						r2: text(590, 170, 'HRT or placebo by chance', { size: 17, tone: 'ink' }),
						r3: text(590, 230, 'hidden factors', { size: 16, tone: 'muted' }),
						r4: text(590, 258, 'shared out evenly', { size: 16, tone: 'muted' }),
						r5: text(590, 300, 'no heart protection', { size: 18, tone: 'result' })
					}
				}
			},
			{
				short: 'What it does not say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'It does not say that correlation is useless, or that it never comes from a cause. A correlation is often the first clue. Smoking and lung cancer were first linked by correlation, and then many kinds of evidence showed that smoking really does cause it.',
					'And no correlation does not mean no connection. Here $y$ depends completely on $x$, yet $r = 0$, because r only measures <b>straight-line</b> patterns.'
				],
				callout: {
					kind: 'warn',
					text: 'Two mix-ups: "correlation proves causation" (it does not) and "correlation means nothing" (it is a clue worth testing). Also, r near 0 only means no straight-line pattern.'
				},
				changes: ['− comparison', '+ U-shaped dots with r = 0'],
				metrics: { r: fmtR(Math.abs(R_U) < 1e-9 ? 0 : R_U), pts: UX.length },
				scene: {
					entities: {
						uAx: axes(UF, { xstep: 2, ystep: 5, grid: false }),
						...Object.fromEntries(
							UX.map((x, i) => [`u${i}`, point(UF, x, UY[i]!, { tone: 'blue', r: 6 })])
						),
						uXl: text(UF.x + UF.w / 2, UF.y + UF.h + 45, 'x', { size: 16, tone: 'muted' }),
						uR: text(610, 150, 'r = 0', { size: 30, tone: 'result' }),
						uL1: text(610, 210, 'yet y = (x − 5)² exactly', { size: 17, tone: 'ink' }),
						uL2: text(610, 270, 'no straight-line pattern', { size: 17, tone: 'muted' }),
						uL3: text(610, 300, '≠ no connection', { size: 17, tone: 'error' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Correlation: two things move together. Causation: one makes the other happen.</li><li>A correlation can come from a hidden common cause, from cause running the other way, or from chance in small data.</li><li>Randomised trials share out hidden factors by chance, so they can test a cause.</li><li>Correlation is still a useful clue, and r = 0 only rules out a straight-line pattern.</li></ul>'
				],
				callout: {
					kind: 'next',
					text: 'Draw and measure correlations yourself in "Scatter plots, correlation, best-fit lines".'
				},
				changes: ['+ summary'],
				metrics: { r: fmtR(R_ALL), pts: N },
				scene: {
					entities: {
						...scatter('weather'),
						...weatherKey(),
						rT: text(640, 150, 'hot weather', { size: 26, tone: 'error' }),
						rL: text(640, 200, 'drives both', { size: 20, tone: 'ink' })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'Fires that more fire engines are sent to tend to cause more damage. What is the most likely explanation?',
				choices: [
					{ text: 'Fire engines cause damage' },
					{ text: 'Bigger fires bring more engines and do more damage', correct: true },
					{ text: 'It must be pure chance' }
				],
				explain:
					'The size of the fire is a common cause of both; correlation alone does not show that engines cause damage.'
			},
			{
				kind: 'choice',
				question: 'Which study design best tests whether a new medicine causes recovery?',
				choices: [
					{ text: 'Compare people who chose to take it with people who did not' },
					{ text: 'Ask patients whether they felt it helped' },
					{ text: 'Find a strong correlation in a big database' },
					{ text: 'Give it or a placebo to volunteers chosen by chance', correct: true }
				],
				explain:
					'Randomising shares out hidden factors between the groups, so a difference points to the medicine itself.'
			},
			{
				kind: 'choice',
				question: 'Two quantities have a correlation of r = 0. What can you conclude?',
				choices: [
					{
						text: 'They have no straight-line pattern, but could still be connected',
						correct: true
					},
					{ text: 'They cannot be related in any way' },
					{ text: 'One causes the other' }
				],
				explain: 'r measures only straight-line patterns; a perfect U-shape can have r = 0.'
			}
		]
	}
};

export default study;
