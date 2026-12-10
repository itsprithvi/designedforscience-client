import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import {
	axes,
	chart,
	circle,
	dot,
	panel,
	plot,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: natural selection ("survival of the fittest").
 * Uses darwin-and-natural-selection (peppered moth, Darwin and Wallace,
 * Spencer's phrase) and evolution-in-action (antibiotic resistance).
 *
 * Facts (checked against the course lessons and their sources):
 * - "Survival of the fittest": Herbert Spencer, Principles of Biology (1864);
 *   Darwin adopted it in the 5th edition of the Origin (1869).
 * - Peppered moth (Biston betularia): first dark (carbonaria) moth recorded
 *   near Manchester in 1848; about 98 % dark there by 1895; Clean Air Act
 *   1956; the dark form then became rare again (Cook et al. 2012). One
 *   generation a year in Britain.
 * - J. B. S. Haldane (1924) assumed about 1 % dark in 1848 and 99 % some
 *   50 generations later, and concluded the dark form needed about a 50 %
 *   advantage; later estimates are about 15–30 % (Cook & Turner 2020,
 *   Biol. J. Linn. Soc. 129: 765). The haploid model here spreads faster
 *   than the real dominant allele, so step 5 does not tie ×1.5 to 20 years.
 * - GRAM study (Lancet 2022): about 1.27 million deaths in 2019 directly
 *   attributable to bacterial antimicrobial resistance.
 * Worked numbers in step 4 are illustrative (stated as such). The slider
 * model in step 5 is the simple one-trait model p' = pw / (pw + 1 − p),
 * starting from 1 % dark; it is labelled as a simplified model.
 * Built from generic shapes: the moths, tree trunks, bacteria (dots) and
 * the "common idea" tags; the tigers and the bird are the kit's `animal`.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function ell(cx: number, cy: number, rx: number, ry: number, n = 14): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

/** A "common idea" tag: the popular belief, not a fact. */
function tag(p: string, x: number, y: number, label = 'common idea'): Entities {
	const w = label.length * 9 + 28;
	return {
		[`${p}b`]: rect(x - w / 2, y - 15, w, 30, { tone: 'error', fill: 0.12, width: 1.5 }),
		[`${p}t`]: T(x, y, label, 15, { tone: 'error' })
	};
}

/** A peppered moth seen from above, wings spread; about 84 × 36 at k = 1. */
function moth(p: string, x: number, y: number, dark: boolean, k = 1, alpha = 1): Entities {
	const K = (v: number) => R(v * k);
	const tone: Tone = dark ? 'ink' : 'muted';
	const fill = dark ? 0.85 : 0.12;
	const o = { tone, fill, width: 1.5, alpha };
	const out: Entities = {
		[`${p}fl`]: polygon(
			[x, y - K(4), x - K(40), y - K(14), x - K(42), y + K(4), x - K(6), y + K(8)],
			o
		),
		[`${p}fr`]: polygon(
			[x, y - K(4), x + K(40), y - K(14), x + K(42), y + K(4), x + K(6), y + K(8)],
			o
		),
		[`${p}b`]: polygon(ell(x, y + K(3), K(4), K(13), 10), {
			tone: 'ink',
			fill: 0.9,
			width: 1,
			alpha
		})
	};
	if (!dark)
		[
			[-28, -4],
			[-16, 2],
			[20, -6],
			[30, 1]
		].forEach(([dx, dy], i) => {
			out[`${p}s${i}`] = circle(x + K(dx!), y + K(dy!), Math.max(1, K(2)), {
				tone: 'ink',
				filled: true
			});
		});
	return out;
}

/** A section of tree trunk. */
function trunk(p: string, x: number, y0: number, y1: number, w: number, soot: boolean): Entities {
	const out: Entities = {
		[`${p}t`]: rect(x - w / 2, y0, w, y1 - y0, {
			tone: soot ? 'ink' : 'muted',
			fill: soot ? 0.72 : 0.12,
			width: 2
		})
	};
	if (!soot)
		[
			[-0.25, 0.2],
			[0.22, 0.55],
			[-0.2, 0.85]
		].forEach(([f, t], i) => {
			out[`${p}l${i}`] = polygon(ell(x + f! * w, y0 + t! * (y1 - y0), w * 0.13, 14), {
				tone: 'result',
				fill: 0.18,
				width: 1
			});
		});
	return out;
}

// ── Step 1: the popular picture ────────────────────────────────────────────
function myth(): Entities {
	return {
		h: T(400, 45, '“Survival of the fittest” means…', 20),
		div: segment(400, 80, 400, 400, { width: 1.5, tone: 'muted', dashed: true }),
		...tag('g1', 200, 100),
		big: animal(140, 225, 'tiger', { s: 0.65 }),
		small: animal(300, 240, 'tiger', { s: 0.42, facing: 'left', alpha: 0.7 }),
		c1: T(200, 330, 'the biggest, strongest', 17),
		c1b: T(200, 356, 'animal wins', 17),
		...tag('g2', 600, 100),
		...moth('pm', 490, 225, false),
		ch: arrow(545, 225, 625, 225),
		chq: T(585, 200, '?', 22, { tone: 'unknown' }),
		...moth('dm', 690, 225, true),
		c2: T(600, 330, 'a moth turns dark', 17),
		c2b: T(600, 356, 'because it needs to hide', 17)
	};
}

// ── Step 2 / 8: the mix changes, not the moths ─────────────────────────────
const MIX = [1, 3, 6];
function generations(n = 3): Entities {
	const out: Entities = {};
	MIX.slice(0, n).forEach((dark, r) => {
		const y = 115 + r * 100;
		out[`gl${r}`] = T(110, y - 12, `generation ${r + 1}`, 16);
		out[`gn${r}`] = T(110, y + 14, `${dark} of 10 dark`, 15, { tone: 'muted', bold: false });
		for (let i = 0; i < 10; i++) {
			// dark ones spread through the row, not bunched at one end
			const isDark = (i * dark) % 10 < dark;
			Object.assign(out, moth(`m${r}_${i}`, 245 + i * 54, y, isDark, 0.58));
		}
	});
	return out;
}

// ── Step 3: variation, inheritance and the bark ────────────────────────────
function bark(): Entities {
	return {
		...trunk('tk', 200, 60, 410, 190, true),
		...moth('a0', 160, 120, false, 0.8),
		...moth('a1', 240, 200, true, 0.8),
		...moth('a2', 150, 270, true, 0.8),
		...moth('a3', 245, 330, false, 0.8),
		...moth('a4', 175, 380, true, 0.8),
		bird: animal(520, 115, 'bird', { s: 0.5, facing: 'left' }),
		peck: arrow(455, 120, 220, 120, 'error', 2),
		peck2: arrow(460, 140, 290, 320, 'error', 2),
		birdL: T(560, 175, 'a bird hunting by sight', 15, { tone: 'muted' }),
		ing: panel(
			400,
			215,
			370,
			[
				'1. variation: pale or dark wings',
				'2. inherited: young take after parents',
				'3. more young than can survive',
				'4. on sooty bark, pale ones are seen'
			],
			{ title: 'Four ingredients', size: 16, highlight: 3 }
		)
	};
}

// ── Step 4: one generation in numbers ──────────────────────────────────────
function oneGeneration(): Entities {
	return {
		work: panel(
			40,
			70,
			400,
			[
				'start: 100 moths, 10 dark, 90 pale',
				'dark survive to breed: 6 of 10 (60 %)',
				'pale survive to breed: 36 of 90 (40 %)',
				'breeders: 6 dark + 36 pale = 42',
				'$6 \\div 42 \\approx 14\\,\\%$ dark'
			],
			{ title: 'Made-up but typical numbers', size: 16, highlight: 4 }
		),
		bars: chart(520, 100, 220, 250, ['before', 'next gen.'], [[10, 14]], {
			max: 20,
			ticks: 5,
			yLabel: '% dark',
			values: true,
			catTones: ['muted', 'accent'],
			gap: 0.35
		}),
		note: T(240, 330, 'no moth changed colour;', 16, { tone: 'accent' }),
		note2: T(240, 356, 'the survivors were a different mix', 16, { tone: 'accent' })
	};
}

// ── Step 5: many generations (sliders) ─────────────────────────────────────
const F: Frame = { x: 90, y: 70, w: 420, h: 290, xmin: 0, xmax: 50, ymin: 0, ymax: 100 };
const SX = (v: number) => R(F.x + ((v - F.xmin) / (F.xmax - F.xmin)) * F.w);
const SY = (v: number) => R(F.y + F.h - ((v - F.ymin) / (F.ymax - F.ymin)) * F.h);
const P0 = 0.01;
const share = (w: number, g: number) => {
	const a = P0 * w ** g;
	return (100 * a) / (a + 1 - P0);
};
const fmtPct = (v: number) => (v >= 10 ? `${Math.round(v)}` : `${Math.round(v * 10) / 10}`);

function spread(gRaw: unknown, wRaw: unknown) {
	const gn = Number(gRaw);
	const wn = Number(wRaw);
	const g = Number.isFinite(gn) ? Math.max(0, Math.min(50, Math.round(gn))) : 20;
	const w = Number.isFinite(wn) ? Math.max(1, Math.min(2, Math.round(wn * 10) / 10)) : 1.5;
	const pts: number[] = [];
	for (let t = 0; t <= g; t++) pts.push(t, R(share(w, t)));
	if (pts.length < 4) pts.push(g, R(share(w, g)));
	const now = share(w, g);
	const e: Entities = {
		ax: axes(F, { xstep: 10, ystep: 25, xlabel: 'generations', ylabel: '% dark' }),
		pl: plot(F, pts, { tone: 'accent', width: 3 }),
		pt: circle(SX(g), SY(now), 7, { tone: 'accent', filled: true }),
		pn: panel(
			560,
			70,
			210,
			[
				'start: 1 % dark',
				`dark leave ×${w.toFixed(1)} young`,
				`after ${g} generations:`,
				`${fmtPct(now)} % dark`
			],
			{ title: 'Simplified model', size: 16, highlight: 3 }
		)
	};
	if (w === 1) e.same = T(665, 300, 'no advantage: no change', 16, { tone: 'muted' });
	return {
		scene: { entities: e },
		metrics: { gen: `${g}`, dark: `${fmtPct(now)} %` }
	};
}

// ── Step 6: antibiotic resistance ──────────────────────────────────────────
function germs(stage: 0 | 1 | 2): Entities {
	const out: Entities = {};
	const groups: [number, string][] = [
		[140, 'a mix: 1 resistant'],
		[400, 'the drug kills the rest'],
		[660, 'the survivor multiplies']
	];
	groups.forEach(([cx, label], gi) => {
		out[`gt${gi}`] = T(cx, 95, label, 16, { tone: gi === stage ? 'accent' : 'ink' });
		out[`gr${gi}`] = rect(cx - 80, 120, 160, 160, { tone: 'muted', fill: 0.05, width: 1.5 });
		for (let i = 0; i < 20; i++) {
			const x = cx - 54 + (i % 5) * 27;
			const y = 146 + Math.floor(i / 5) * 36;
			const resistant = gi === 2 || i === 7;
			const killed = gi === 1 && !resistant;
			out[`b${gi}_${i}`] = dot(x, y, {
				r: 9,
				tone: resistant ? 'accent' : 'teal',
				hollow: killed,
				alpha: killed ? 0.3 : 1
			});
		}
	});
	out.x1 = arrow(225, 200, 315, 200);
	out.x1l = T(270, 300, 'antibiotic', 15, { tone: 'muted' });
	out.x2 = arrow(485, 200, 575, 200);
	out.x2l = T(530, 300, 'a few days', 15, { tone: 'muted' });
	out.k1 = dot(110, 345, { r: 9, tone: 'accent' });
	out.k1l = T(128, 345, 'resistant variant', 15, { anchor: 'start' });
	out.k2 = dot(330, 345, { r: 9, tone: 'teal' });
	out.k2l = T(348, 345, 'killed by the drug', 15, { anchor: 'start' });
	out.gram = T(400, 400, '2019: about 1.27 million deaths caused by resistant bacteria', 16, {
		tone: 'error'
	});
	return out;
}

// ── Step 7: what it does not say ───────────────────────────────────────────
function notSaid(): Entities {
	return {
		...trunk('s', 100, 80, 290, 110, true),
		...moth('sd', 100, 150, true, 0.8),
		...moth('sp', 100, 230, false, 0.8, 0.35),
		sL: T(100, 315, 'sooty, 1890s', 15),
		sL2: T(100, 340, 'dark is fitter', 15, { tone: 'accent' }),
		...trunk('c', 290, 80, 290, 110, false),
		...moth('cd', 290, 165, true, 0.8, 0.35),
		...moth('cp', 290, 230, false, 0.8),
		cL: T(290, 315, 'cleaner, after 1956', 15),
		cL2: T(290, 340, 'pale is fitter', 15, { tone: 'accent' }),
		no: panel(
			400,
			60,
			370,
			[
				'the strongest always win',
				'an animal changes because it needs to',
				'evolution aims at a goal or “better”'
			],
			{ title: 'Natural selection does NOT say', size: 16 }
		),
		yes: panel(
			400,
			250,
			370,
			['fit = leaves more young, here and now', 'populations change, not individuals'],
			{ title: 'It says', size: 16, highlight: 0 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['darwin-and-natural-selection', 'evolution-in-action'],
	lesson: {
		id: 'natural-selection',
		title: 'Natural selection: “fittest” doesn’t mean strongest',
		summary:
			'“Survival of the fittest” is one of the most famous phrases in science, and one of the most misread. Fit does not mean strong, and no animal evolves because it needs to.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what “fit” means to a biologist', step: 2 },
			{ text: 'Work out how one generation shifts the mix', step: 4 },
			{ text: 'Watch a rare variant take over across generations', step: 5 },
			{ text: 'Explain antibiotic resistance as natural selection', step: 6 }
		],
		metrics: [
			{ key: 'dark', label: 'Dark moths' },
			{ key: 'gen', label: 'Generations' }
		],
		steps: [
			{
				short: 'The famous phrase',
				chapter: 'problem',
				title: '“Survival of the fittest”',
				body: [
					'Most people have heard that evolution is about the <b>survival of the fittest</b>. The usual picture is a contest: the biggest, strongest animal wins, and the weak die out.',
					'A second picture often comes with it: an animal changes during its life because it needs to. A moth on dark bark turns dark to hide, and passes that on. Both pictures are common, and both are wrong.'
				],
				changes: ['+ two common ideas: the strongest win; animals change because they need to'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Populations change, over generations',
				body: [
					'<b>Natural selection: when inherited differences help some individuals leave more offspring in their environment, those variants become more common in the population, generation after generation.</b>',
					'No single moth changes colour. In each generation the moths that leave more young pass on their colour, so the <b>mix</b> shifts. To a biologist, “fit” means good at leaving surviving young in that place, not strong. The phrase was coined by Herbert Spencer in 1864; Darwin borrowed it later.'
				],
				callout: {
					kind: 'insight',
					text: 'Fitness is counted in offspring, not in muscles.'
				},
				changes: [
					'− the two common ideas',
					'+ three generations of 10 moths',
					'~ the dark share grows'
				],
				metrics: { dark: '10 % → 60 %', gen: '3' },
				scene: { entities: generations() }
			},
			{
				short: 'Four ingredients',
				chapter: 'explore',
				title: 'What makes it happen',
				body: [
					'The peppered moth (<i>Biston betularia</i>) comes in a pale, speckled form and a dark form, and the colour is inherited. In industrial Manchester, soot blackened the tree bark.',
					'Birds hunt moths by sight. On dark bark, pale moths stood out and were eaten more often, so <b>dark moths more often lived to breed</b>. Variation, inheritance, more young than can survive, and unequal survival: that is all natural selection needs.'
				],
				changes: [
					'− the generations',
					'+ a sooty trunk with pale and dark moths',
					'+ a bird',
					'+ the four ingredients'
				],
				scene: { entities: bark() }
			},
			{
				short: 'One generation',
				chapter: 'derive',
				title: 'One generation, in numbers',
				body: [
					'Take 100 moths on sooty bark: 10 dark, 90 pale. Suppose birds catch more of the pale ones, so 60 % of the dark moths live to breed but only 40 % of the pale ones. These numbers are made up, to show how it works.',
					'That leaves 6 dark and 36 pale breeders. If each breeder leaves about the same number of young, of its own colour, the next generation is $6 \\div 42 \\approx$ <b>14 % dark</b> instead of 10 %. Nobody changed; the odds did.'
				],
				changes: ['− the trunk and the bird', '+ the working', '+ bars: 10 % → 14 % dark'],
				metrics: { dark: '10 % → 14 %', gen: '1' },
				scene: { entities: oneGeneration() }
			},
			{
				short: 'Many generations',
				chapter: 'explore',
				title: 'Small edges add up fast',
				body: [
					'Start with dark moths at 1 %. Drag <b>generations</b> to run time forward, and <b>advantage</b> to set how many young a dark moth leaves for every one a pale moth leaves. Peppered moths breed once a year, so a generation is a year.',
					'At ×1.5, dark moths go from 1 % to about 97 % in 20 generations. At ×1.0 nothing happens: <b>no difference in offspring, no selection</b>. From how fast dark moths really spread (about 1 % to 99 % in some 50 years), J. B. S. Haldane estimated in 1924 an edge of about ×1.5; later estimates are lower, about ×1.2 to ×1.3. This model is simplified: it ignores that dark is dominant, so it runs faster than the real moths did.'
				],
				changes: [
					'− the working',
					'+ sliders: generations and advantage',
					'+ the dark share over time'
				],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'g', label: 'Generations', min: 0, max: 50, step: 1, value: 20 },
						{ key: 'w', label: 'Advantage (×)', min: 1, max: 2, step: 0.1, value: 1.5 }
					]
				},
				metrics: spread(20, 1.5).metrics,
				scene: spread(20, 1.5).scene,
				live: (v) => spread(v.g, v.w)
			},
			{
				short: 'Superbugs',
				chapter: 'explore',
				title: 'Where you meet it: antibiotic resistance',
				body: [
					'In good conditions some bacteria divide every 20 to 30 minutes, so selection can show in days. A population of bacteria varies, and by chance a few may carry a gene that lets them survive a drug.',
					'An antibiotic kills the others; the <b>resistant survivors multiply</b> and take over. The drug did not teach the bacteria anything; it removed their competitors. Resistant bacteria directly caused about <b>1.27 million deaths in 2019</b> (GRAM study, <i>The Lancet</i>, 2022).'
				],
				changes: ['− the moth graph', '+ bacteria: before, during and after a drug'],
				scene: { entities: germs(2) }
			},
			{
				short: 'Not what it says',
				chapter: 'insight',
				title: 'What natural selection does NOT say',
				body: [
					'Fitness depends on the place. After Britain’s 1956 clean-air law the bark grew paler, pale moths became the fitter ones, and dark moths became rare again. The “winner” changed because the environment changed.',
					'Selection also has no goal. It cannot plan ahead or make something an animal needs; it can only sort the variants that already exist.'
				],
				callout: {
					kind: 'warn',
					text: 'Not “the strongest win”: a slow, small animal that leaves many young is fitter than a strong one that leaves none. And individuals do not evolve; populations do. Stretching, training or needing a trait does not change the genes you pass on.'
				},
				changes: [
					'− the bacteria',
					'+ sooty and clean bark side by side',
					'+ what it does and does not say'
				],
				scene: { entities: notSaid() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li><b>Natural selection</b>: inherited variants that leave more offspring become more common, generation by generation.</li><li><b>Fit</b> means leaving surviving young in a given environment, not being strong.</li><li>Individuals do not evolve because they need to; the mix in the population shifts.</li><li>You can watch it today: antibiotic-resistant bacteria are selected every time a drug is used.</li></ul>'
				],
				changes: ['− the bark', '+ the three generations again'],
				metrics: { dark: '10 % → 60 %', gen: '3' },
				scene: { entities: generations() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'In Darwin’s sense, which deer is the “fittest”?',
				choices: [
					{ text: 'The one that wins the most fights' },
					{ text: 'The one that lives the longest' },
					{ text: 'The one that leaves the most surviving young', correct: true },
					{ text: 'The largest one in the herd' }
				],
				explain:
					'Fitness is measured in offspring that survive to pass on their genes; strength or long life only count if they lead to that.'
			},
			{
				kind: 'choice',
				question:
					'A giraffe stretches its neck all its life to reach high leaves. What does this do to the necks of its calves?',
				choices: [
					{
						text: 'Nothing: stretching does not change the genes the calves inherit',
						correct: true
					},
					{ text: 'They are born with slightly longer necks' },
					{ text: 'They grow longer necks because the herd needs them' }
				],
				explain:
					'Changes an animal makes during its life are not inherited; necks lengthen over generations only if long-necked variants leave more young.'
			},
			{
				kind: 'choice',
				question: 'An infection stops responding to an antibiotic. What most likely happened?',
				choices: [
					{ text: 'The bacteria learned to resist the drug' },
					{ text: 'The patient’s body became immune to the antibiotic' },
					{ text: 'Each bacterium changed itself to survive' },
					{
						text: 'A few bacteria that could already survive it outlived the rest and multiplied',
						correct: true
					}
				],
				explain:
					'The drug removes the bacteria it can kill, so resistant variants that were already there take over: natural selection.'
			}
		]
	}
};

export default study;
