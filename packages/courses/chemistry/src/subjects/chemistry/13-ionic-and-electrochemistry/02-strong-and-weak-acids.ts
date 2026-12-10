import type { Entity } from '@dfs/engine';
import { glass, phColor, phScale } from '@dfs/kit-chem-2d';
import {
	axes,
	counter,
	panel,
	plot,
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
 * Storyboard: curriculum/13-ionic-and-electrochemistry/02-strong-and-weak-acids.md
 * 100 acid molecules are a 10 × 10 block of counters (ids c0…c99): blue kept
 * its proton, red gave it away.
 *
 * Numbers (x²/(c − x) = Ka solved exactly, c = 0.1 mol/dm³): ethanoic 1.8e-5 →
 * 1.33% (1 of 100, "1 in 75"), pH 2.88; citric 7.4e-4 → 8.2% (8 of 100);
 * carbonic 4.5e-7 → 0.21% (0 of 100, "1 in 470"). Ka from data:
 * (1.34e-3)²/0.0987 = 1.82e-5. pKa: ethanoic 4.74, methanoic 3.74, citric
 * 3.13, carbonic 6.35. 2 M ethanoic 0.30%, pH 2.22; 0.01 M HCl pH 2.0.
 * Hydrogen: 0.005 mol acid → 0.0025 mol H₂ × 24 dm³/mol (RTP) = 60 cm³.
 * The hydrogen curves are shape only: 60(1 − e^(−t/1.5)) and 60(1 − e^(−t/6)).
 */

type Entities = Record<string, Entity>;

/** The 10 × 10 block; `k` molecules (spread evenly) have given their proton. */
function block(k: number): Entities {
	const red = new Set(Array.from({ length: k }, (_, j) => Math.floor(((j + 0.5) * 100) / k)));
	const out: Entities = {};
	for (let i = 0; i < 100; i++) {
		out[`c${i}`] = counter(80 + (i % 10) * 26, 100 + Math.floor(i / 10) * 26, {
			r: 10,
			tone: red.has(i) ? 'error' : 'blue'
		});
	}
	out.lg1 = counter(80, 382, { r: 10, tone: 'blue' });
	out.lg1T = text(98, 382, 'kept its proton', { size: 15, anchor: 'start' });
	out.lg2 = counter(80, 410, { r: 10, tone: 'error' });
	out.lg2T = text(98, 410, 'gave its proton away', { size: 15, anchor: 'start' });
	return out;
}

const CE_HCL = '$\\ce{HCl + H2O -> H3O+ + Cl-}$';
const CE_ETH = '$\\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$';

function twoAcids(acid: string) {
	const strong = acid === 'hcl';
	return {
		scene: {
			entities: {
				...block(strong ? 100 : 1),
				info: panel(
					380,
					100,
					390,
					strong
						? ['100 gave their proton', 'strong acid: ionises completely']
						: ['about 1 gave its proton (1 in 75)', 'weak acid: ionises partly'],
					{ title: 'Out of 100 molecules', size: 17, highlight: 1 }
				),
				eq: text(575, 300, strong ? CE_HCL : CE_ETH, { size: 18 })
			}
		},
		metrics: { ion: strong ? '100%' : '1.3%', ka: '?', pka: '?' }
	};
}

// ── step 3 ─────────────────────────────────────────────────────────────────
function strongOrConc(revealed: boolean): Entities {
	const t = revealed ? 'result' : 'unknown';
	return {
		bL: glass('beaker', 230, 300, { fill: 0.6, liquid: phColor(2), liquidAlpha: 0.6 }),
		bLn: text(230, 70, '2 mol/dm³ ethanoic acid', { size: 18 }),
		bLp: text(230, 340, revealed ? 'pH 2.2' : 'pH ?', { size: 18, tone: t }),
		bLi: text(230, 372, revealed ? 'ionised: 0.3%' : 'ionised: ?', { size: 18, tone: t }),
		bR: glass('beaker', 570, 300, { fill: 0.6, liquid: phColor(2), liquidAlpha: 0.6 }),
		bRn: text(570, 70, '0.01 mol/dm³ hydrochloric acid', { size: 18 }),
		bRp: text(570, 340, revealed ? 'pH 2.0' : 'pH ?', { size: 18, tone: t }),
		bRi: text(570, 372, revealed ? 'ionised: 100%' : 'ionised: ?', { size: 18, tone: t })
	};
}

// ── step 5 ─────────────────────────────────────────────────────────────────
const ACIDS: Record<string, { row: number; k: number; ion: string; ka: string }> = {
	hcl: { row: 1, k: 100, ion: '100%', ka: '$> 10^{6}$' },
	citric: { row: 2, k: 8, ion: '8.2%', ka: '$7.4 \\times 10^{-4}$' },
	ethanoic: { row: 3, k: 1, ion: '1.3%', ka: '$1.8 \\times 10^{-5}$' },
	carbonic: { row: 4, k: 0, ion: '0.21%', ka: '$4.5 \\times 10^{-7}$' }
};

function fourAcids(acid: string) {
	const a = ACIDS[acid] ?? ACIDS.ethanoic!;
	const caption =
		a.k === 0 ? 'fewer than 1 of 100 ionised (1 in 470)' : `${a.k} of 100 molecules ionised`;
	return {
		scene: {
			entities: {
				...block(a.k),
				acids: table(
					360,
					80,
					[
						['Acid', 'Found in', '$K_a$'],
						['hydrochloric', 'stomach', '$> 10^{6}$'],
						['citric', 'lemons', '$7.4 \\times 10^{-4}$'],
						['ethanoic', 'vinegar', '$1.8 \\times 10^{-5}$'],
						['carbonic', 'fizzy drinks', '$4.5 \\times 10^{-7}$']
					],
					{ colW: [140, 130, 140], rowH: 42, header: true, size: 16, highlightRow: a.row }
				),
				cap1: text(565, 320, 'at 0.1 mol/dm³:', { size: 17, tone: 'muted' }),
				cap2: text(565, 350, caption, { size: 18, tone: 'result' })
			}
		},
		metrics: { ion: a.ion, ka: a.ka, pka: '?' }
	};
}

// ── step 6 ─────────────────────────────────────────────────────────────────
function pkaScene(revealed: boolean): Entities {
	return {
		pk: table(
			110,
			70,
			[
				['Acid', '$K_a$', '$\\mathrm{p}K_a$'],
				['citric', '$7.4 \\times 10^{-4}$', '3.13'],
				['methanoic', '$1.8 \\times 10^{-4}$', revealed ? '3.74' : '?'],
				['ethanoic', '$1.8 \\times 10^{-5}$', '4.74'],
				['carbonic', '$4.5 \\times 10^{-7}$', '6.35']
			],
			{ colW: [200, 200, 180], rowH: 40, header: true, size: 17, highlightRow: 2 }
		),
		rule: panel(
			110,
			290,
			580,
			[
				'$\\mathrm{p}K_a = -\\log_{10} K_a$',
				'ethanoic acid: $-\\log_{10}(1.8 \\times 10^{-5}) = 4.74$',
				`methanoic acid: $-\\log_{10}(1.8 \\times 10^{-4}) = ${revealed ? '3.74' : '\\ ?'}$`
			],
			{ size: 17, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

// ── step 7 ─────────────────────────────────────────────────────────────────
const F: Frame = { x: 90, y: 70, w: 360, h: 270, xmin: 0, xmax: 20, ymin: 0, ymax: 70 };

function hydrogenScene(): Entities {
	return {
		ax: axes(F, { xstep: 5, ystep: 20, xlabel: 'time', ylabel: 'hydrogen (cm³)' }),
		top: segment(sx(F, 0), sy(F, 60), sx(F, 20), sy(F, 60), { tone: 'muted', dashed: true }),
		topL: text(sx(F, 11), sy(F, 66), '60 cm³', { size: 15, tone: 'muted' }),
		fast: plot(
			F,
			sample(F, (t) => 60 * (1 - Math.exp(-t / 1.5))),
			{ tone: 'error' }
		),
		slow: plot(
			F,
			sample(F, (t) => 60 * (1 - Math.exp(-t / 6))),
			{ tone: 'blue' }
		),
		fastL: text(sx(F, 1.5), sy(F, 66), 'hydrochloric', {
			size: 15,
			tone: 'error',
			anchor: 'start'
		}),
		slowL: text(sx(F, 13), sy(F, 30), 'ethanoic', { size: 15, tone: 'blue', anchor: 'start' }),
		work: panel(
			490,
			90,
			280,
			[
				'$0.05 \\times 0.1 = 0.005$ mol acid',
				'$\\ce{Mg + 2HCl -> MgCl2 + H2}$',
				'$0.005 \\div 2 = 0.0025$ mol $\\ce{H2}$',
				'× 24 dm³/mol (RTP) = 60 cm³'
			],
			{ title: '50 cm³ of 0.1 mol/dm³ acid', size: 16, highlight: 3 }
		)
	};
}

const M_KA = { ion: '1.3%', ka: '$1.8 \\times 10^{-5}$' };

const lesson: LessonInput = {
	id: 'strong-and-weak-acids',
	title: 'Strong and weak acids: Ka',
	summary:
		'Two acids at the same concentration fizz at very different speeds. Count how many molecules actually give their proton away, and one number, Ka, tells you which acid is strong.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['bronsted-lowry', 'equilibrium-constant'],
	metrics: [
		{ key: 'ion', label: 'Ionised' },
		{ key: 'ka', label: '$K_a$' },
		{ key: 'pka', label: 'p$K_a$' }
	],
	goals: [
		{
			text: 'Describe a strong acid as fully ionised and a weak acid as partly ionised, at equilibrium',
			step: 2
		},
		{ text: 'Tell strength apart from concentration', step: 3 },
		{ text: 'Write $K_a$ for a weak acid and calculate it from measurements', step: 4 },
		{ text: 'Rank acids by $K_a$ and by $\\mathrm{p}K_a = -\\log_{10} K_a$', step: 6 },
		{
			text: 'Explain why a weak acid reacts more slowly but gives the same amount of product',
			step: 7
		}
	],
	steps: [
		{
			short: 'Same label, new fizz',
			chapter: 'problem',
			title: 'Same concentration, different acid',
			body: [
				'Two bottles on a shelf both say 0.1 mol/dm³ (0.1 M). One holds hydrochloric acid; the other holds ethanoic acid, the acid in vinegar. Each litre has the same number of acid molecules.',
				'Yet universal indicator turns red in one and orange in the other: pH 1 against pH 2.9. Drop magnesium ribbon into each and one fizzes hard, the other gently. <b>What is different?</b>'
			],
			callout: {
				kind: 'tip',
				text: 'Use dilute acids, small pieces of magnesium and goggles. The gas given off is hydrogen, so keep flames away.'
			},
			changes: ['+ two beakers of acid with magnesium', '+ the pH scale with both acids marked'],
			metrics: { ion: '?', ka: '?', pka: '?' },
			scene: {
				entities: {
					scale: phScale(100, 70, 600, {
						items: [1, 2.9],
						itemLabels: ['hydrochloric', 'ethanoic']
					}),
					bL: glass('beaker', 230, 360, {
						fill: 0.6,
						liquid: phColor(1),
						liquidAlpha: 0.6,
						bubbles: 12,
						phase: 0.5
					}),
					bLn: text(230, 385, '0.1 mol/dm³ hydrochloric acid', { size: 17 }),
					bR: glass('beaker', 570, 360, {
						fill: 0.6,
						liquid: phColor(2.9),
						liquidAlpha: 0.6,
						bubbles: 3,
						phase: 0.5
					}),
					bRn: text(570, 385, '0.1 mol/dm³ ethanoic acid', { size: 17 })
				}
			}
		},
		{
			short: 'Count the protons',
			chapter: 'explore',
			title: '100 molecules in each beaker',
			body: [
				'Zoom in on 100 acid molecules in each beaker. Flip the switch between the two acids.',
				'In hydrochloric acid <b>every</b> HCl molecule has given its proton to water. In ethanoic acid only about <b>1 molecule in 75</b> has; the rest stay whole. Forward and backward reactions balance in a dynamic equilibrium that sits far to the left.',
				'An acid that ionises completely is a <b>strong acid</b>. One that ionises only partly is a <b>weak acid</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Ionise means split into ions. A one-way arrow, →, says a reaction goes to completion; ⇌ says it stops at an equilibrium.'
			},
			changes: ['− beakers and pH scale', '+ 100 molecules', '+ acid switch'],
			metrics: twoAcids('ethanoic').metrics,
			interact: {
				kind: 'toggle',
				key: 'acid',
				label: 'Acid',
				value: 'ethanoic',
				options: [
					{ value: 'hcl', label: 'hydrochloric' },
					{ value: 'ethanoic', label: 'ethanoic' }
				]
			},
			scene: twoAcids('ethanoic').scene,
			live: (v) => twoAcids(String(v.acid))
		},
		{
			short: 'Strong or concentrated?',
			chapter: 'predict',
			title: 'Which one is the strong acid?',
			body: [
				'The left beaker holds ethanoic acid 200 times more concentrated than the hydrochloric acid on the right.',
				'Which one is the strong acid?'
			],
			revealBody: [
				'<b>Hydrochloric acid is the strong one</b>, even at 0.01 mol/dm³: every molecule still gives its proton. Ethanoic acid stays weak however much you add. At 2 mol/dm³ only about 0.3% of its molecules ionise.',
				'Their pH is almost the same, 2.2 and 2.0. Many molecules each rarely ionised can make about as many $\\ce{H3O+}$ ions as a few molecules that all ionise.'
			],
			callout: {
				kind: 'warn',
				text: '<b>Strong does not mean concentrated.</b> Concentration says how much acid is in each litre; strength says what fraction of its molecules give away a proton. You can have a dilute strong acid or a concentrated weak one.'
			},
			changes: [
				'− the 100 molecules',
				'+ two beakers',
				'~ (after you answer) pH and % ionised fill in'
			],
			metrics: { ion: '?', ka: '?', pka: '?' },
			predict: {
				question: 'Which is the strong acid?',
				choices: [
					{
						text: 'the 2 mol/dm³ ethanoic acid: it is 200 times more concentrated',
						hint: 'That makes it concentrated: lots of acid molecules in each litre. But only about 3 in every 1000 of them give their proton.'
					},
					{ text: 'the 0.01 mol/dm³ hydrochloric acid', correct: true },
					{
						text: 'both: their pH is almost the same',
						hint: 'Their pH is close, but for different reasons. Strength is about the fraction of molecules that ionise.'
					}
				]
			},
			scene: { entities: strongOrConc(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: strongOrConc(true) } } : {})
		},
		{
			short: 'Measuring weakness',
			chapter: 'derive',
			title: 'The acid dissociation constant, $K_a$',
			body: [
				'Every equilibrium has a constant, K: products over reactants, each as a concentration in mol/dm³. For an acid in water it is called the <b>acid dissociation constant</b>, $K_a$.',
				'Water is left out. There is so much of it, 55.6 mol/dm³, that its concentration hardly changes, so it is folded into the constant.',
				'Measurements on 0.1 mol/dm³ ethanoic acid find only $1.34 \\times 10^{-3}$ mol/dm³ of $\\ce{H3O+}$, and the same of ethanoate. Put the numbers in: <b>$K_a = 1.8 \\times 10^{-5}$ mol/dm³</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A small $K_a$ means a weak acid: the ions on top of the fraction are tiny compared with the whole molecules underneath. A strong acid’s $K_a$ is huge; HCl’s is more than a million.'
			},
			changes: [
				'− the two beakers',
				'+ the equilibrium',
				'+ the $K_a$ expression',
				'+ working for ethanoic acid'
			],
			metrics: { ...M_KA, pka: '?' },
			scene: {
				entities: {
					eq: text(400, 55, CE_ETH, { size: 24 }),
					ka: text(220, 175, '$K_a = [\\ce{H3O+}][\\ce{CH3COO-}] \\,/\\, [\\ce{CH3COOH}]$', {
						size: 20,
						w: 400
					}),
					note1: text(215, 280, 'water is left out:', { size: 16, tone: 'muted' }),
					note2: text(215, 306, '55.6 mol/dm³, hardly changes', { size: 16, tone: 'muted' }),
					work: panel(
						430,
						110,
						340,
						[
							'$[\\ce{H3O+}] = [\\ce{CH3COO-}] = 1.34 \\times 10^{-3}$',
							'$[\\ce{CH3COOH}] = 0.1 - 0.00134 = 0.0987$',
							'$K_a = \\dfrac{(1.34 \\times 10^{-3})^2}{0.0987}$',
							'$= 1.8 \\times 10^{-5}$ mol/dm³'
						],
						{ title: '0.1 mol/dm³ ethanoic acid', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Four acids',
			chapter: 'explore',
			title: 'A bigger $K_a$, a stronger acid',
			body: [
				'Here are four acids, each at 0.1 mol/dm³. Switch between them and watch how many of the 100 molecules give away a proton.',
				'The bigger $K_a$, the more molecules ionise: <b>a bigger $K_a$ means a stronger acid</b>. Lemon’s citric acid is stronger than vinegar’s ethanoic acid, and the carbonic acid in fizzy drinks is weaker still: about 1 molecule in 470.'
			],
			callout: {
				kind: 'tip',
				text: 'Citric acid has three protons to give. The $K_a$ here is for the first one, which leaves most easily.'
			},
			changes: [
				'− the working',
				'+ the 100 molecules again',
				'+ table of four acids',
				'+ acid switch'
			],
			metrics: fourAcids('ethanoic').metrics,
			interact: {
				kind: 'toggle',
				key: 'acid',
				label: 'Acid',
				value: 'ethanoic',
				options: [
					{ value: 'hcl', label: 'hydrochloric' },
					{ value: 'citric', label: 'citric' },
					{ value: 'ethanoic', label: 'ethanoic' },
					{ value: 'carbonic', label: 'carbonic' }
				]
			},
			scene: fourAcids('ethanoic').scene,
			live: (v) => fourAcids(String(v.acid))
		},
		{
			short: 'pKa',
			chapter: 'technique',
			title: 'Friendlier numbers: $\\mathrm{p}K_a$',
			body: [
				'$K_a$ values have awkward powers of ten, so chemists use a logarithm: $\\mathrm{p}K_a = -\\log_{10} K_a$. The log of a number is the power of ten that makes it, so $10^{-5}$ gives a pKa of 5.',
				'The minus sign flips the order: <b>the smaller the pKa, the stronger the acid</b>. Each step of 1 in pKa is a factor of 10 in $K_a$.',
				'Methanoic acid, from ant stings, has $K_a = 1.8 \\times 10^{-4}$. What is its pKa?'
			],
			revealBody: [
				'<b>3.74.</b> Its $K_a$ is 10 times bigger than ethanoic acid’s, so its pKa is exactly 1 smaller: 4.74 − 1 = 3.74. Methanoic acid is the stronger of the two.'
			],
			callout: {
				kind: 'concept',
				text: 'The “p” in pKa, and in pH, means “take minus the log”. The next lesson uses it to calculate pH.'
			},
			changes: [
				'− the 100 molecules and the table of uses',
				'+ table of $K_a$ and pKa',
				'+ the pKa rule',
				'~ (after you answer) methanoic acid’s pKa fills in'
			],
			metrics: { ...M_KA, pka: '4.74' },
			interact: {
				kind: 'input',
				prompt: 'pKa of methanoic acid: …',
				answer: 3.74,
				tolerance: 0.02,
				hints: [
					{
						values: [-3.74],
						text: 'Keep the minus sign in front of the log: it makes pKa positive.'
					},
					{
						values: [4.74],
						text: 'That’s ethanoic acid. Methanoic acid’s $K_a$ is 10 times bigger, so its pKa is 1 smaller.'
					}
				],
				otherHint: 'Work out $-\\log_{10}(1.8 \\times 10^{-4})$ on a calculator.'
			},
			scene: { entities: pkaScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: pkaScene(true) } } : {})
		},
		{
			short: 'Slower, not less',
			chapter: 'insight',
			title: 'A weak acid gives the same hydrogen, slowly',
			body: [
				'Add plenty of magnesium to 50 cm³ of each acid and collect the hydrogen. Hydrochloric acid gives it fast, ethanoic acid slowly. But in the end <b>both give 60 cm³</b>.',
				'As magnesium uses up the $\\ce{H3O+}$ ions, the ethanoic acid equilibrium shifts to the right (Le Chatelier) and more molecules ionise, until every one has given its proton. A weak acid reacts <b>more slowly, not less</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A strong acid’s conjugate base is very weak: $\\ce{Cl-}$ almost never takes a proton back. Ethanoate, the conjugate base of a weak acid, takes protons back easily, and that holds the equilibrium on the left.'
			},
			changes: [
				'− the tables',
				'+ graph of hydrogen against time',
				'+ working for the final volume'
			],
			metrics: { ...M_KA, pka: '4.74' },
			scene: { entities: hydrogenScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>strong acid</b> ionises completely; a <b>weak acid</b> ionises only partly and reaches an equilibrium.</li><li><b>Strength is not concentration</b>: one is the fraction that ionises, the other is how much acid is in each litre.</li><li>For $\\ce{HA + H2O <=> A- + H3O+}$, $K_a = \\dfrac{[\\ce{H3O+}][\\ce{A-}]}{[\\ce{HA}]}$; water is left out.</li><li>A bigger $K_a$ means a stronger acid. $\\mathrm{p}K_a = -\\log_{10} K_a$, so a smaller pKa means a stronger acid.</li><li>A weak acid reacts more slowly but gives the same amount of product in the end.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: turn concentrations into pH, for strong acids, alkalis and weak acids.'
			},
			changes: ['− the graph', '+ ethanoic acid’s 100 molecules', '+ recap card'],
			metrics: { ...M_KA, pka: '4.74' },
			scene: {
				entities: {
					...block(1),
					rules: panel(
						380,
						90,
						390,
						[
							'strong: ionises completely (→)',
							'weak: ionises partly (⇌)',
							'strength ≠ concentration',
							'$K_a = [\\ce{H3O+}][\\ce{A-}]/[\\ce{HA}]$',
							'bigger $K_a$ = smaller pKa = stronger'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Methanoic acid has pKa 3.74 and ethanoic acid has pKa 4.74. Which statement is true?',
			choices: [
				{ text: 'Ethanoic acid is stronger, because its pKa is bigger' },
				{ text: 'Methanoic acid’s $K_a$ is 10 times bigger than ethanoic acid’s', correct: true },
				{ text: 'Methanoic acid’s $K_a$ is 1 bigger than ethanoic acid’s' },
				{ text: 'Both are weak, so they are equally strong' }
			],
			explain:
				'A smaller pKa means a stronger acid, and each step of 1 in pKa is a factor of 10 in $K_a$.'
		},
		{
			kind: 'choice',
			question:
				'A bottle is labelled “2 mol/dm³ ethanoic acid”. A student says it is a strong acid because it is concentrated. Is that right?',
			choices: [
				{ text: 'Yes: more acid in each litre makes an acid strong' },
				{ text: 'Yes: anything above 1 mol/dm³ counts as strong' },
				{
					text: 'No: strength is the fraction that ionises, and ethanoic acid ionises only partly',
					correct: true
				}
			],
			explain:
				'Concentration is how much acid is in each litre; strength is how much of it gives away protons. Concentrated ethanoic acid is still a weak acid.'
		},
		{
			kind: 'number',
			question: 'An acid has $K_a = 1.0 \\times 10^{-5}$ mol/dm³. What is its pKa?',
			answer: 5,
			explain: '$\\mathrm{p}K_a = -\\log_{10}(10^{-5}) = 5$.'
		}
	]
};

export default lesson;
