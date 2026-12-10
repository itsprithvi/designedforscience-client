import type { Entity, Tone } from '@dfs/engine';
import { bar, card, grid, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: Bayes' theorem and the false-positive surprise.
 * Natural frequencies for 100,000 people: 1 in 1,000 ill, a test that
 * catches 99% of ill people (sensitivity) and clears 99% of healthy people
 * (specificity). The tree's cards keep their ids (tRoot, tIll, …) so the
 * tree grows step by step. Explanation only: no medical advice.
 */

type Entities = Record<string, Entity>;

const sep = (v: number) => v.toLocaleString('en-US');
const POP = 100000;

/** Counts for a disease that affects 1 in `rare` people. */
function counts(rare: number) {
	const ill = POP / rare;
	const tp = 0.99 * ill;
	const fp = 0.01 * (POP - ill);
	return { ill, tp, fp, ppv: tp / (tp + fp) };
}
const about = (v: number) =>
	Math.abs(v - Math.round(v)) < 1e-6 ? sep(Math.round(v)) : `≈ ${sep(Math.round(v))}`;
const pctText = (p: number) => `${(p * 100).toFixed(p >= 0.01 ? 1 : 2)}%`;

const myth = (x: number, y: number, w: number, label: string): Entities => ({
	mythTag: text(x - w / 2 + 8, y - 38, 'common idea', {
		size: 14,
		tone: 'unknown',
		anchor: 'start'
	}),
	myth: card(x, y, label, { w, h: 50, size: 17, tone: 'unknown' })
});

/** A test strip with a "+" in its window. */
function strip(x: number, y: number): Entities {
	return {
		stick: rect(x - 30, y - 95, 60, 190, { tone: 'muted', fill: 0.15, width: 2 }),
		window: rect(x - 20, y - 28, 40, 56, { tone: 'ink', fill: 0, width: 2 }),
		plus: text(x, y, '+', { size: 34, tone: 'error' })
	};
}

interface TreeOpts {
	level2?: boolean;
	/** Fade everything except the positive results. */
	positives?: boolean;
}

/** The natural-frequency tree built from cards and lines. */
function freqTree(o: TreeOpts = {}): Entities {
	const fade = (keep: boolean) => (o.positives && !keep ? 0.35 : 1);
	const node = (x: number, y: number, label: string, tone: Tone, keep = false, w = 170) =>
		card(x, y, label, { w, h: 48, size: 17, tone, alpha: fade(keep) });
	const edge = (x1: number, y1: number, x2: number, y2: number, keep = false) =>
		segment(x1, y1, x2, y2, { tone: 'muted', width: 2, alpha: fade(keep) });
	const note = (x: number, y: number, label: string, keep = false) =>
		text(x, y, label, { size: 15, tone: 'muted', anchor: 'end', bold: false, alpha: fade(keep) });
	const out: Entities = {
		tRoot: node(105, 225, '100,000 people', 'ink', false, 160),
		tIll: node(345, 120, '100 ill', 'error', true),
		tWell: node(345, 330, '99,900 healthy', 'muted', true),
		eIll: edge(185, 215, 260, 130),
		nIll: note(205, 160, '1 in 1,000'),
		eWell: edge(185, 235, 260, 320)
	};
	if (o.level2) {
		Object.assign(out, {
			tIp: node(620, 65, '99 test +', 'error', true),
			tIn: node(620, 170, '1 test −', 'teal'),
			tWp: node(620, 280, '999 test +', 'accent', true),
			tWn: node(620, 385, '98,901 test −', 'muted'),
			eIp: edge(430, 110, 535, 72, true),
			nIp: note(525, 60, '99% caught', true),
			eIn: edge(430, 130, 535, 163),
			eWp: edge(430, 320, 535, 287, true),
			nWp: note(525, 262, '1% false alarm', true),
			eWn: edge(430, 340, 535, 378)
		});
	}
	return out;
}

/** Step 5: all 1,098 positive tests as dots, the 99 ill ones in red (18 rows of 61). */
function positives(): Entities {
	return {
		pos: grid(126, 80, 18, 61, {
			cell: 9,
			tone: 'error',
			shaded: 99,
			regions: [
				{ r0: 1, r1: 2, c0: 38, c1: 61, tone: 'accent' },
				{ r0: 2, r1: 18, c0: 0, c1: 61, tone: 'accent' }
			]
		}),
		posIll: text(126, 55, '99 ill', { size: 17, tone: 'error', anchor: 'start' }),
		posWell: text(675, 55, '999 healthy (false alarms)', {
			size: 17,
			tone: 'accent',
			anchor: 'end'
		}),
		calc: panel(
			150,
			270,
			500,
			['$P(\\text{ill} \\mid +) = \\dfrac{99}{99 + 999} = \\dfrac{99}{1098} \\approx 0.09$'],
			{ size: 19 }
		),
		posL: text(400, 400, 'all 1,098 positive tests: about 9% come from ill people', {
			size: 17,
			tone: 'result'
		})
	};
}

const RARES = [10, 100, 1000, 10000];

/** Step 6: positives split into true and false alarms, for a chosen rarity. */
function rarity(rare: number): Entities {
	const c = counts(rare);
	return {
		rareL: text(400, 60, `disease: 1 in ${sep(rare)} people · out of 100,000 tested`, {
			size: 18,
			tone: 'ink'
		}),
		split: bar(80, 120, 640, 2, {
			widths: [c.tp, c.fp],
			shaded: [0],
			tone: 'error',
			h: 60,
			label: 'all positive tests'
		}),
		tpL: text(80, 220, `ill, test +: ${about(c.tp)}`, { size: 18, tone: 'error', anchor: 'start' }),
		fpL: text(720, 220, `healthy, test +: ${about(c.fp)}`, {
			size: 18,
			tone: 'accent',
			anchor: 'end'
		}),
		ppvL: text(400, 300, 'chance you are ill, if you test positive:', { size: 18, tone: 'ink' }),
		ppv: text(400, 350, pctText(c.ppv), { size: 34, tone: 'result' }),
		sameTest: text(400, 410, 'the same 99% test every time', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

/** Step 7: re-testing the 1,098 positives with a second, independent test. */
function secondTest(): Entities {
	return {
		first: card(140, 225, '1,098 positive', { w: 190, h: 56, size: 18, tone: 'accent' }),
		firstL: text(140, 280, 'after test 1', { size: 16, tone: 'muted' }),
		again1: card(450, 140, '≈ 98 ill: + again', { w: 230, h: 56, size: 18, tone: 'error' }),
		again2: card(450, 310, '≈ 10 healthy: + again', { w: 230, h: 56, size: 18, tone: 'accent' }),
		a1: segment(235, 210, 335, 150, { tone: 'muted', width: 2 }),
		a1L: text(265, 160, '99% of 99', { size: 15, tone: 'muted', anchor: 'end', bold: false }),
		a2: segment(235, 240, 335, 300, { tone: 'muted', width: 2 }),
		a2L: text(268, 305, '1% of 999', { size: 15, tone: 'muted', bold: false }),
		res: card(672, 225, '98 ÷ 108 ≈ 91%', { w: 200, h: 60, size: 18, tone: 'result' }),
		resL: text(672, 285, 'ill, after two +', { size: 16, tone: 'result', bold: false }),
		indep: text(400, 405, 'assumes the two tests make their mistakes independently', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

/** Step 8: the two different questions. */
function twoQuestions(): Entities {
	return {
		q1: card(200, 150, '$P(+ \\mid \\text{ill}) = 99\\%$', {
			w: 300,
			h: 64,
			size: 22,
			tone: 'blue'
		}),
		q1L: text(200, 215, 'if ill, how often the test says +', {
			size: 15,
			tone: 'blue',
			bold: false
		}),
		neq: text(400, 150, '≠', { size: 40, tone: 'error' }),
		q2: card(600, 150, '$P(\\text{ill} \\mid +) \\approx 9\\%$', {
			w: 300,
			h: 64,
			size: 22,
			tone: 'result'
		}),
		q2L: text(600, 215, 'if +, how likely you are ill', { size: 15, tone: 'result', bold: false }),
		before: card(250, 330, 'before the test: 0.1%', { w: 280, h: 52, size: 18, tone: 'muted' }),
		after: card(580, 330, 'after a +: about 9%', { w: 280, h: 52, size: 18, tone: 'result' }),
		upArrow: segment(395, 330, 435, 330, { tone: 'result', width: 3, arrow: 'end' }),
		ninety: text(415, 395, 'about 90 times more likely than before', { size: 16, tone: 'result' })
	};
}

const SOLVED = { ill: 100, positives: '1,098', chance: '≈ 9%' };

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['conditional-probability-and-bayes', 'probability-trees', 'percentages'],
	lesson: {
		id: 'bayes-theorem',
		title: "Bayes' theorem: why a positive test can be a false alarm",
		summary:
			'A 99% accurate test says you have a rare disease. The chance it is right can be about 9%. Count 100,000 people to see why.',
		level: 'advanced',
		minutes: 7,
		requires: [],
		version: 1,
		goals: [
			{
				text: "State Bayes' idea: how rare something is changes what a positive test means.",
				step: 2
			},
			{
				text: 'Use natural frequencies to find the chance of being ill after a positive test.',
				step: 5
			},
			{ text: 'Tell P(+ | ill) apart from P(ill | +).', step: 8 }
		],
		metrics: [
			{ key: 'ill', label: 'Ill (per 100,000)' },
			{ key: 'positives', label: 'Positive tests' },
			{ key: 'chance', label: 'Ill if positive' }
		],
		steps: [
			{
				short: 'A positive test',
				chapter: 'problem',
				title: 'A 99% accurate test says "positive"',
				body: [
					'A disease affects <b>1 in every 1,000</b> people. A test for it is <b>99% accurate</b>: it catches 99% of people who have the disease, and correctly clears 99% of people who do not.',
					'A random person takes the test and it comes back positive. Most people conclude: <b>there is a 99% chance they have the disease</b>.'
				],
				changes: ['+ test strip', '+ the facts', '+ the common idea'],
				metrics: { ill: '?', positives: '?', chance: '?' },
				scene: {
					entities: {
						...strip(140, 200),
						f1: text(270, 120, 'disease: 1 in 1,000 people', { size: 20, anchor: 'start' }),
						f2: text(270, 165, 'test: 99% accurate', { size: 20, anchor: 'start' }),
						f3: text(270, 210, 'result: positive', { size: 20, tone: 'error', anchor: 'start' }),
						...myth(400, 360, 520, 'a positive means a 99% chance of being ill')
					}
				}
			},
			{
				short: 'Rarity matters',
				chapter: 'insight',
				title: 'It depends on how rare the disease is',
				body: [
					"<b>What a positive test means depends on how common the disease is, not only on how accurate the test is.</b> This is the heart of <b>Bayes' theorem</b>: update what you believed before with the new evidence.",
					'Here, the false alarms from the many healthy people outnumber the true positives about 10 to 1. A positive means roughly a <b>9%</b> chance of being ill.'
				],
				changes: ['− test strip', '+ all positive tests, split', '+ 9%'],
				metrics: SOLVED,
				scene: {
					entities: {
						split: bar(80, 140, 640, 2, {
							widths: [99, 999],
							shaded: [0],
							tone: 'error',
							h: 60,
							label: 'all 1,098 positive tests'
						}),
						tpL: text(80, 240, 'ill: 99', { size: 18, tone: 'error', anchor: 'start' }),
						fpL: text(720, 240, 'healthy (false alarms): 999', {
							size: 18,
							tone: 'accent',
							anchor: 'end'
						}),
						wrong: card(250, 340, '99%', { w: 140, h: 60, size: 26, tone: 'muted', crossed: true }),
						right: card(550, 340, '≈ 9%', { w: 140, h: 60, size: 26, tone: 'result' })
					}
				}
			},
			{
				short: 'Who is ill',
				chapter: 'explore',
				title: 'Picture 100,000 people',
				body: [
					'Counting people is easier than juggling percentages. Imagine <b>100,000</b> people taking the test.',
					'1 in 1,000 of them is ill: <b>100 people</b>. The other <b>99,900</b> are healthy.'
				],
				changes: ['− bar', '+ 100,000 people', '+ ill or healthy'],
				metrics: { ill: 100, positives: '?', chance: '?' },
				scene: { entities: freqTree() }
			},
			{
				short: 'Test everyone',
				chapter: 'explore',
				title: 'Test all of them',
				body: [
					'Of the 100 ill people, the test catches 99%: <b>99 test positive</b> and 1 is missed.',
					'Of the 99,900 healthy people, 1% get a false alarm: <b>999 test positive</b>. A small error rate on a huge group makes a lot of false alarms.'
				],
				changes: ['+ test results on each branch'],
				metrics: { ill: 100, positives: '1,098', chance: '?' },
				scene: { entities: freqTree({ level2: true }) }
			},
			{
				short: 'Gather positives',
				chapter: 'derive',
				title: 'Keep only the positives',
				body: [
					'Everyone who tests positive: $99 + 999 = 1098$ people. Only 99 of them are ill, so the chance of being ill after a positive is $99 \\div 1098 \\approx 9\\%$.',
					'This is <b>Bayes\' theorem</b>: $P(\\text{ill} \\mid +) = \\dfrac{P(+ \\mid \\text{ill}) \\times P(\\text{ill})}{P(+)} = \\dfrac{0.99 \\times 0.001}{0.01098} \\approx 0.09$. The bar $\\mid$ means "given that".'
				],
				changes: ['− tree', '+ all 1,098 positives as dots', '+ panel'],
				metrics: SOLVED,
				scene: { entities: positives() }
			},
			{
				short: 'Change the rarity',
				chapter: 'explore',
				title: 'Make the disease rarer or more common',
				body: [
					'Keep the same 99% test and change how common the disease is. Watch the true positives (red) against the false alarms.',
					'If 1 in 10 people is ill, a positive means about 92%. At 1 in 100, it is 50/50. At 1 in 10,000, under 1%. <b>The rarer the disease, the more a positive is likely to be a false alarm.</b>'
				],
				changes: ['− dots', '+ true vs false positives', '+ rarity slider'],
				metrics: { ill: 100, positives: '1,098', chance: pctText(counts(1000).ppv) },
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'rare',
							label: 'Disease: 1 in …',
							min: 10,
							max: 10000,
							value: 1000,
							snaps: RARES
						}
					]
				},
				scene: { entities: rarity(1000) },
				live: (vars) => {
					const raw = Number(vars.rare);
					const rare = RARES.reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));
					const c = counts(rare);
					return {
						scene: { entities: rarity(rare) },
						metrics: {
							ill: sep(c.ill),
							positives: about(c.tp + c.fp),
							chance: pctText(c.ppv)
						}
					};
				}
			},
			{
				short: 'A second test',
				chapter: 'insight',
				title: 'Where you meet it: screening',
				body: [
					'This is why screening tests for rare conditions are usually followed by a different, confirming test before anyone draws conclusions.',
					'Re-test the 1,098 positives: about 98 of the 99 ill people test positive again, but only about 10 of the 999 healthy ones. Now a positive means about <b>91%</b>. The first positive raised the starting chance; the second raises it again.'
				],
				callout: {
					kind: 'tip',
					text: "This assumes the second test's mistakes are independent of the first's. Real tests do not always manage that, so real numbers differ."
				},
				changes: ['− bar', '+ second test on the 1,098 positives'],
				metrics: { ill: 100, positives: '≈ 108', chance: '≈ 91%' },
				scene: { entities: secondTest() }
			},
			{
				short: 'What it does not say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'It does not say the test is useless, or that a positive means nothing. A positive took the chance from 0.1% to about 9%: roughly 90 times higher.',
					'The mix-up is between two different questions: "if ill, how often is the test positive?" (99%) and "if positive, how likely is illness?" (about 9%). And the 9% is for a random person: someone with symptoms starts from a higher chance, so the same positive means more.'
				],
				callout: {
					kind: 'warn',
					text: "$P(+ \\mid \\text{ill})$ and $P(\\text{ill} \\mid +)$ are not the same. Swapping them is so common in courtrooms that it has a name: the prosecutor's fallacy."
				},
				changes: ['− second test', '+ the two questions', '+ before and after'],
				metrics: SOLVED,
				scene: { entities: twoQuestions() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A test\'s accuracy is not the chance that your result is right: how common the condition is matters.</li><li>Count people: 100,000 → 100 ill → 99 true positives, but 999 false alarms.</li><li>Bayes\' theorem: $P(\\text{ill} \\mid +) = 99 \\div 1098 \\approx 9\\%$.</li><li>$P(+ \\mid \\text{ill}) \\ne P(\\text{ill} \\mid +)$; a second, independent test helps.</li></ul>'
				],
				changes: ['− questions', '+ the tree with the positives picked out'],
				metrics: SOLVED,
				scene: { entities: freqTree({ level2: true, positives: true }) }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A disease affects 1 in 1,000 people. A test catches 99% of cases and clears 99% of healthy people. A random person tests positive. Roughly how likely are they to be ill?',
				choices: [
					{ text: 'About 99%' },
					{ text: 'About 50%' },
					{ text: 'About 9%', correct: true },
					{ text: 'About 0.1%' }
				],
				explain:
					'In 100,000 people: 99 true positives and 999 false alarms, so $99 \\div 1098 \\approx 9\\%$.'
			},
			{
				kind: 'choice',
				question:
					'The same 99% test is used for a disease that affects 1 in 100 people. What does a positive mean now?',
				choices: [
					{ text: 'About a 50% chance of being ill', correct: true },
					{ text: 'Still about 9%' },
					{ text: 'About 99%' }
				],
				explain:
					'Out of 100,000: 1,000 ill give 990 true positives, and 99,000 healthy give 990 false alarms: half and half.'
			},
			{
				kind: 'choice',
				question: 'Which of these is the same as "the test is 99% sensitive"?',
				choices: [
					{ text: '99% of people who test positive are ill' },
					{ text: '99% of ill people test positive', correct: true },
					{ text: '99% of healthy people test negative' }
				],
				explain:
					'Sensitivity is $P(+ \\mid \\text{ill})$; the chance of being ill after a positive, $P(\\text{ill} \\mid +)$, also depends on how rare the disease is.'
			}
		]
	}
};

export default idea;
