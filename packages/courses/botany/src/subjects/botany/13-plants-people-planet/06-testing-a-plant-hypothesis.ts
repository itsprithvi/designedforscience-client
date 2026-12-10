import type { Entity, Tone } from '@dfs/engine';
import { axes, circle, panel, rect, segment, table, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 13, testing-a-plant-hypothesis.
 * Facts (Cambridge 9700 A Level statistics; Mendel 1866; Fisher 1936;
 * Franklin et al., "Ending the Mendel-Fisher Controversy", 2008):
 * - Mendel's F2 seed shape: 5,474 round, 1,850 wrinkled; total 7,324.
 *   Expected 3 : 1 → 5,493 and 1,831.
 *   χ² = (5474 − 5493)²/5493 + (1850 − 1831)²/1831
 *      = 361/5493 + 361/1831 = 0.0657 + 0.1972 = 0.263 ≈ 0.26.
 *   df = 2 − 1 = 1; critical value at p = 0.05 is 3.84.
 * - Mendel's dihybrid F2: 315 round yellow, 108 round green, 101 wrinkled
 *   yellow, 32 wrinkled green; total 556. Expected 9:3:3:1 → 312.75, 104.25,
 *   104.25, 34.75. Terms 0.0162 + 0.1349 + 0.1013 + 0.2176 = 0.470.
 *   df = 3; critical value at p = 0.05 is 7.81.
 * - R. A. Fisher worked at Rothamsted Experimental Station from 1919 and
 *   developed randomised, replicated field designs (The Design of
 *   Experiments, 1935). In 1936 he argued that Mendel's results as a whole
 *   fit expectation more closely than chance would usually allow. The debate
 *   continues; no agreement that Mendel cheated; his laws are confirmed.
 * - Example of correlation without causation (earthworms and yields) is
 *   illustrative; the scatter points are made up and labelled as such.
 */

type Entities = Record<string, Entity>;

function peaCounts(q: boolean): Entities {
	const out: Entities = {
		head: text(400, 40, 'Mendel’s second generation: seed shape', { size: 18 }),
		rB: rect(150, 360 - 222, 160, 222, { tone: 'given', fill: 0.5, width: 2 }),
		rT: text(230, 385, 'round: 5,474', { size: 17, tone: 'given' }),
		wB: rect(470, 360 - 75, 160, 75, { tone: 'result', fill: 0.5, width: 2 }),
		wT: text(550, 385, 'wrinkled: 1,850', { size: 17, tone: 'result' }),
		ratio: text(400, 100, 'ratio 2.96 : 1', { size: 17 }),
		rP: circle(230, 110, 14, { tone: 'given', filled: true }),
		wP: circle(550, 240, 14, { tone: 'result', filled: false })
	};
	if (q) out.q = text(400, 220, '3 : 1, or luck?', { size: 22, tone: 'unknown' });
	return out;
}

function design(stage: number): Entities {
	const out: Entities = {
		head: text(
			400,
			36,
			stage === 0
				? 'Does a new fertiliser raise tomato yield?'
				: 'A field trial laid out in blocks',
			{
				size: 18
			}
		)
	};
	if (stage === 0) {
		out.tab = table(
			80,
			80,
			[
				['', 'Treated group', 'Control group'],
				['fertiliser', 'new fertiliser', 'none (or the usual one)'],
				['variety, soil, water', 'the same', 'the same'],
				['plants per group', 'many', 'many']
			],
			{ colW: [200, 210, 230], rowH: 52, size: 15 }
		);
		out.hyp = text(400, 320, 'Hypothesis: the new fertiliser raises yield.', {
			size: 16,
			tone: 'result'
		});
		out.one = text(400, 355, 'Change one thing; keep the rest the same.', {
			size: 16,
			bold: false
		});
		return out;
	}
	// randomised complete block design: 4 blocks × 4 treatments
	const order = [
		['A', 'C', 'B', 'D'],
		['D', 'A', 'C', 'B'],
		['B', 'D', 'A', 'C'],
		['C', 'B', 'D', 'A']
	];
	const tones: Record<string, Tone> = { A: 'muted', B: 'result', C: 'given', D: 'blue' };
	order.forEach((row, r) => {
		out[`blk${r}`] = text(90, 110 + r * 72, `block ${r + 1}`, {
			size: 15,
			anchor: 'end',
			bold: false
		});
		row.forEach((t, c) => {
			out[`p${r}${c}`] = rect(110 + c * 100, 80 + r * 72, 90, 60, {
				tone: tones[t],
				fill: 0.35,
				width: 1.5
			});
			out[`l${r}${c}`] = text(155 + c * 100, 110 + r * 72, t, { size: 18 });
		});
	});
	out.slope = segment(530, 90, 530, 350, { tone: 'blue', width: 2, arrow: 'end' });
	out.slopeT = text(545, 100, 'soil gets wetter', {
		size: 14,
		anchor: 'start',
		tone: 'blue',
		bold: false
	});
	out.key = panel(
		545,
		140,
		230,
		[
			'A: no fertiliser (control)',
			'B, C, D: three doses',
			'each in every block',
			'order drawn at random'
		],
		{
			size: 14,
			lineH: 30
		}
	);
	out.note = text(400, 410, 'Fisher’s designs at Rothamsted, England, from the 1920s', {
		size: 15,
		bold: false
	});
	return out;
}

function chiTable(stage: number): Entities {
	const rows = [
		['', 'Observed O', 'Expected E', 'O − E', '(O − E)² / E'],
		[
			'round',
			'5,474',
			stage >= 1 ? '5,493' : '?',
			stage >= 2 ? '−19' : '',
			stage >= 2 ? '0.066' : ''
		],
		[
			'wrinkled',
			'1,850',
			stage >= 1 ? '1,831' : '?',
			stage >= 2 ? '19' : '',
			stage >= 2 ? '0.197' : ''
		],
		['total', '7,324', '7,324', '', stage >= 2 ? '$\\chi^2 = 0.26$' : '']
	];
	const lines =
		stage === 0
			? [
					'$\\chi^2 = \\sum \\dfrac{(O - E)^2}{E}$',
					'O: the count you got',
					'E: the count the hypothesis predicts'
				]
			: stage === 1
				? [
						'$E_{round} = 7324 \\times \\tfrac{3}{4} = 5493$',
						'$E_{wrinkled} = 7324 \\times \\tfrac{1}{4} = 1831$'
					]
				: [
						'$\\dfrac{(-19)^2}{5493} = \\dfrac{361}{5493} = 0.066$',
						'$\\dfrac{19^2}{1831} = \\dfrac{361}{1831} = 0.197$',
						'$\\chi^2 = 0.066 + 0.197 = 0.263$'
					];
	return {
		tab: table(40, 40, rows, {
			colW: [120, 140, 140, 120, 200],
			rowH: 44,
			size: 15,
			highlightCol: stage === 1 ? 2 : stage === 2 ? 4 : undefined
		}),
		work: panel(130, 230, 540, lines, {
			size: 17,
			lineH: 34,
			title: stage === 0 ? 'The chi-squared test' : 'Working'
		})
	};
}

/** Scale 0–9 for χ². */
function chiScale(value: number, crit: number, df: number, label: string): Entities {
	const x0 = 80;
	const w = 640;
	const px = (v: number) => Math.round(x0 + (v / 9) * w);
	const out: Entities = {
		head: text(
			400,
			40,
			`How big is ${label}? (${df === 1 ? '1 degree' : `${df} degrees`} of freedom)`,
			{ size: 18 }
		),
		ok: rect(x0, 180, px(crit) - x0, 50, { tone: 'result', fill: 0.25, width: 0 }),
		bad: rect(px(crit), 180, x0 + w - px(crit), 50, { tone: 'error', fill: 0.2, width: 0 }),
		axis: segment(x0, 230, x0 + w, 230, { tone: 'ink', width: 2 }),
		okT: text((x0 + px(crit)) / 2, 160, 'fits the hypothesis', { size: 15, tone: 'result' }),
		badT: text((px(crit) + x0 + w) / 2, 160, 'reject the hypothesis', { size: 15, tone: 'error' }),
		crit: segment(px(crit), 170, px(crit), 245, { tone: 'error', width: 3 }),
		critT: text(px(crit), 270, `critical value ${crit} (p = 0.05)`, { size: 15, tone: 'error' }),
		val: segment(px(value), 175, px(value), 240, { tone: 'unknown', width: 4 }),
		valT: text(px(value) + 6, 300, `χ² = ${value}`, { size: 17, tone: 'unknown', anchor: 'start' }),
		valL: segment(px(value), 245, px(value) + 4, 285, { tone: 'unknown', width: 1.5 }),
		t0: text(x0, 250, '0', { size: 14, bold: false, tone: 'muted' }),
		t9: text(x0 + w, 250, '9', { size: 14, bold: false, tone: 'muted' }),
		note: text(400, 360, `degrees of freedom = number of categories − 1 = ${df}`, {
			size: 16,
			bold: false
		})
	};
	return out;
}

function dihybrid(): Entities {
	return {
		tab: table(
			60,
			40,
			[
				['F2 seeds', 'O', 'E (9:3:3:1 of 556)', '(O − E)² / E'],
				['round yellow', '315', '312.75', '0.016'],
				['round green', '108', '104.25', '0.135'],
				['wrinkled yellow', '101', '104.25', '0.101'],
				['wrinkled green', '32', '34.75', '0.218'],
				['', '556', '556', '$\\chi^2 = 0.47$']
			],
			{ colW: [180, 90, 220, 190], rowH: 44, size: 15, highlightRow: 5 }
		),
		work: panel(
			110,
			320,
			580,
			[
				'4 categories, so df = 4 − 1 = 3',
				'critical value at p = 0.05: 7.81',
				'0.47 is far below 7.81: a good fit to 9 : 3 : 3 : 1'
			],
			{
				size: 16,
				lineH: 30
			}
		)
	};
}

function fisher(): Entities {
	return {
		head: text(400, 40, 'Too good to be true? (1936)', { size: 18 }),
		...chiMini(),
		a: panel(
			430,
			90,
			340,
			[
				'sorting borderline peas',
				'leaving out odd counts',
				'assistants “helping”',
				'Fisher’s own assumptions'
			],
			{
				title: 'Ideas argued since',
				size: 15,
				lineH: 30
			}
		),
		b: text(400, 400, 'Mendel’s laws have been confirmed many times since.', {
			size: 16,
			tone: 'result'
		})
	};
}
function chiMini(): Entities {
	const out: Entities = {
		bx: segment(60, 330, 380, 330, { tone: 'ink', width: 2 }),
		bxT: text(220, 355, 'χ² of each experiment', { size: 14, bold: false }),
		expT: text(220, 100, 'chance should scatter results', { size: 14, bold: false }),
		expT2: text(220, 120, 'more widely than this', { size: 14, bold: false })
	};
	const xs = [72, 84, 92, 100, 108, 118, 130, 140, 160];
	xs.forEach((x, i) => {
		out[`d${i}`] = circle(x, 315 - (i % 3) * 18, 7, { tone: 'unknown', filled: true });
	});
	out.spread = segment(70, 255, 370, 255, {
		tone: 'muted',
		width: 1.5,
		dashed: true,
		arrow: 'both'
	});
	out.spreadT = text(220, 235, 'expected spread', { size: 14, tone: 'muted', bold: false });
	return out;
}

const S: Frame = { x: 140, y: 80, w: 420, h: 260, xmin: 0, xmax: 10, ymin: 0, ymax: 10 };
function correlation(): Entities {
	const pts = [
		[1, 2.2],
		[2, 2.8],
		[2.5, 3.9],
		[3.5, 3.6],
		[4, 5],
		[5, 4.8],
		[5.5, 6.1],
		[6.5, 6.4],
		[7, 7.6],
		[8, 7.4],
		[8.5, 8.6]
	];
	const out: Entities = {
		ax: axes(S, { xstep: 2, ystep: 2, xlabel: 'earthworms per m²', ylabel: 'yield' }),
		head: text(400, 28, 'More earthworms, more grain: made-up data', { size: 18 }),
		third: panel(590, 120, 190, ['damp soil', 'rich in organic matter'], {
			title: 'Hidden cause?',
			size: 14,
			lineH: 28
		}),
		a1: segment(620, 230, 570, 300, { tone: 'given', width: 2, arrow: 'end' }),
		a2: segment(700, 230, 700, 300, { tone: 'given', width: 2, arrow: 'end' }),
		a1T: text(600, 320, 'worms', { size: 14, tone: 'given' }),
		a2T: text(705, 320, 'yield', { size: 14, tone: 'given' })
	};
	pts.forEach(([x, y], i) => {
		out[`s${i}`] = circle(S.x + (x! / 10) * S.w, S.y + S.h - (y! / 10) * S.h, 6, {
			tone: 'result',
			filled: true
		});
	});
	return out;
}

const lesson: LessonInput = {
	id: 'testing-a-plant-hypothesis',
	title: 'How we know: testing a claim about plants',
	summary:
		'Mendel counted 5,474 round and 1,850 wrinkled peas. Is that 3 : 1, or did he get lucky? Learn how a fair experiment is designed, and work through the chi-squared test on Mendel’s own counts.',
	level: 'advanced',
	minutes: 11,
	version: 1,
	requires: ['dihybrid-cross', 'limiting-factors'],
	metrics: [
		{ key: 'chi', label: 'χ²' },
		{ key: 'df', label: 'Degrees of freedom' },
		{ key: 'crit', label: 'Critical value (p = 0.05)' }
	],
	goals: [
		{ text: 'Design a fair experiment with controls and replicates', step: 2 },
		{ text: 'Explain why plots are randomised', step: 3 },
		{ text: 'Calculate χ² for a 3 : 1 ratio', step: 6 },
		{ text: 'Compare χ² with the critical value for the right degrees of freedom', step: 7 },
		{ text: 'Tell correlation from causation', step: 10 }
	],
	steps: [
		{
			short: 'Lucky peas?',
			chapter: 'problem',
			title: 'Is 2.96 : 1 the same as 3 : 1?',
			body: [
				'Mendel crossed round-seeded and wrinkled-seeded pea plants, then let their offspring self-pollinate. He counted <b>5,474 round</b> and <b>1,850 wrinkled</b> seeds: a ratio of 2.96 to 1.',
				'His theory predicts 3 to 1. The counts are close, but not exact. <b>Is the gap only chance, or is the theory wrong?</b>'
			],
			changes: ['+ two bars: round and wrinkled seeds', '+ ?'],
			metrics: { chi: '?', df: '?', crit: '?' },
			scene: { entities: peaCounts(true) }
		},
		{
			short: 'A fair test',
			chapter: 'technique',
			title: 'Change one thing at a time',
			body: [
				'A <b>hypothesis</b> is a claim you can test: “this fertiliser raises tomato yield”. Grow two groups that differ in <b>one variable</b> only. The group without the fertiliser is the <b>control</b>: it shows what happens anyway.',
				'Use many plants in each group, not one. These repeats are <b>replicates</b>: one plant could be unusual, many plants average out.'
			],
			changes: ['− pea bars', '+ table: treated and control groups'],
			metrics: { chi: '?', df: '?', crit: '?' },
			scene: { entities: design(0) }
		},
		{
			short: 'Random plots',
			chapter: 'technique',
			title: 'Let chance decide where',
			body: [
				'A field is never even: one end may be wetter or richer. If all the treated plots sat at the good end, the soil, not the fertiliser, could explain the result. So each treatment’s position is drawn at <b>random</b>.',
				'Crop trials split the field into <b>blocks</b> of similar soil, with every treatment once in each block, in random order. R. A. Fisher worked out these designs at Rothamsted, England, from the 1920s.'
			],
			changes: [
				'− table',
				'+ field of 16 plots in 4 blocks',
				'+ treatments placed at random in each block'
			],
			metrics: { chi: '?', df: '?', crit: '?' },
			scene: { entities: design(1) }
		},
		{
			short: 'Chi-squared',
			chapter: 'technique',
			title: 'Measuring the gap',
			body: [
				'Even when a 3 : 1 theory is true, real counts wobble, as coin tosses rarely give exactly half heads. The <b>chi-squared test</b> ($\\chi^2$, “kai-squared”) asks whether the gap between what you saw and what you expected is bigger than chance usually gives.',
				'For each category, take observed minus expected, square it, divide by expected, and add them up.'
			],
			changes: ['− field', '+ table of observed counts', '+ the formula'],
			metrics: { chi: '?', df: '?', crit: '?' },
			scene: { entities: chiTable(0) }
		},
		{
			short: 'Expected counts',
			chapter: 'derive',
			title: 'What 3 : 1 predicts',
			body: [
				'Mendel counted 5,474 + 1,850 = <b>7,324</b> seeds. If the true ratio is 3 : 1, three quarters should be round and one quarter wrinkled.',
				'Expected round: $7324 \\times \\frac{3}{4} = 5493$. Expected wrinkled: $7324 \\times \\frac{1}{4} = 1831$. Mendel got 19 fewer round seeds and 19 more wrinkled ones than expected.'
			],
			changes: ['+ expected counts 5,493 and 1,831'],
			metrics: { chi: '?', df: '?', crit: '?' },
			scene: { entities: chiTable(1) }
		},
		{
			short: 'Working',
			chapter: 'derive',
			title: 'Working out χ²',
			body: [
				'Round: $\\frac{(5474 - 5493)^2}{5493} = \\frac{361}{5493} = 0.066$. Wrinkled: $\\frac{(1850 - 1831)^2}{1831} = \\frac{361}{1831} = 0.197$.',
				'Add them: $\\chi^2 = 0.066 + 0.197 = 0.263$, about <b>0.26</b>. Squaring makes every gap positive; dividing by E makes a gap of 19 count for more in the smaller group.'
			],
			changes: ['+ O − E and each (O − E)²/E', '+ the total, χ² = 0.26'],
			metrics: { chi: '0.26', df: '?', crit: '?' },
			scene: { entities: chiTable(2) }
		},
		{
			short: 'Critical value',
			chapter: 'prove',
			title: 'Small enough to be chance',
			body: [
				'There are 2 categories, so there is <b>1 degree of freedom</b> (categories − 1): once the round count is known, the wrinkled count is fixed. For 1 degree of freedom, the <b>critical value</b> at the 5 % level (p = 0.05) is <b>3.84</b>.',
				'If the 3 : 1 theory were true, a χ² of 3.84 or more would turn up by chance only 5 % of the time. Mendel’s 0.26 is far below it: <b>the counts fit 3 : 1</b>. The test does not prove the theory; it finds no reason to reject it.'
			],
			changes: ['− table', '+ χ² scale with the critical value 3.84', '+ Mendel’s 0.26'],
			metrics: { chi: '0.26', df: '1', crit: '3.84' },
			scene: { entities: chiScale(0.26, 3.84, 1, 'χ² for seed shape') }
		},
		{
			short: 'Four classes',
			chapter: 'derive',
			title: 'Mendel’s two-gene cross',
			body: [
				'Crossing for seed shape and colour together, Mendel counted 315, 108, 101 and 32 seeds in the four classes, 556 in all. A 9 : 3 : 3 : 1 ratio predicts 312.75, 104.25, 104.25 and 34.75.',
				'Adding the four terms gives $\\chi^2 \\approx$ <b>0.47</b>. With 4 categories there are <b>3 degrees of freedom</b>, and the critical value at p = 0.05 is <b>7.81</b>. Another good fit.'
			],
			changes: ['− scale', '+ dihybrid table', '+ df = 3, critical value 7.81'],
			metrics: { chi: '0.47', df: '3', crit: '7.81' },
			scene: { entities: dihybrid() }
		},
		{
			short: 'Too good?',
			chapter: 'insight',
			title: 'Fisher’s doubt',
			body: [
				'In 1936 Fisher put all of Mendel’s results through tests like these. Each one fitted, but taken together they fitted <b>more closely than chance usually allows</b>: real counts should miss by more, more often.',
				'Historians and statisticians still argue why. Ideas include borderline peas sorted toward the expected class, or counts left out, and some argue Fisher’s own assumptions were wrong. No one has shown that Mendel cheated, and his laws have been confirmed in countless later crosses.'
			],
			callout: {
				kind: 'insight',
				text: 'Bigger samples help: with only 8 seeds, 4 : 4 could happen by chance even if the true ratio were 3 : 1. Mendel’s thousands of seeds made a small gap meaningful.'
			},
			changes: ['− table', '+ χ² values bunched near zero', '+ ideas argued since'],
			metrics: { chi: '0.26, 0.47', df: '1, 3', crit: '3.84, 7.81' },
			scene: { entities: fisher() }
		},
		{
			short: 'Cause or link?',
			chapter: 'insight',
			title: 'Correlation is not causation',
			body: [
				'Survey farms and you may find fields with more earthworms give more grain. That is a <b>correlation</b>. It does not show that the worms cause the yield: damp soil rich in organic matter could raise both.',
				'Only an experiment that changes one thing, with controls, replicates and random allocation, can show <b>cause</b>.'
			],
			changes: [
				'− Fisher',
				'+ scatter plot: worms against yield (made-up data)',
				'+ a possible hidden cause'
			],
			metrics: { chi: '0.26, 0.47', df: '1, 3', crit: '3.84, 7.81' },
			scene: { entities: correlation() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A fair test changes <b>one variable</b>, has a <b>control</b>, uses <b>replicates</b> and places treatments at <b>random</b> (blocks in a field).</li><li>$\\chi^2 = \\sum \\frac{(O - E)^2}{E}$; <b>degrees of freedom</b> = categories − 1.</li><li>Mendel 5,474 : 1,850: E = 5,493 : 1,831, χ² ≈ 0.26 &lt; 3.84 (df 1): fits 3 : 1.</li><li>Dihybrid: χ² ≈ 0.47 &lt; 7.81 (df 3): fits 9 : 3 : 3 : 1.</li><li>Fisher (1936): the fit is suspiciously good; still debated. <b>Correlation is not causation.</b></li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'You have reached the end of the botany course map. Try a case study next.'
			},
			changes: ['~ the χ² scale again'],
			metrics: { chi: '0.26, 0.47', df: '1, 3', crit: '3.84, 7.81' },
			scene: { entities: chiScale(0.26, 3.84, 1, 'χ² for seed shape') }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 3 : 1 cross gives 70 tall and 30 dwarf plants. Expected counts are 75 and 25. What is χ²? (2 decimal places)',
			answer: 1.33,
			tolerance: 0.01,
			explain:
				'$\\frac{(70-75)^2}{75} + \\frac{(30-25)^2}{25} = 0.33 + 1.00 = 1.33$, below 3.84, so it fits 3 : 1.'
		},
		{
			kind: 'choice',
			question:
				'A student expects 3 : 1 but counts 180 tall and 20 dwarf. χ² works out at 24. With 1 degree of freedom, what should they conclude?',
			choices: [
				{ text: 'The data fit 3 : 1 well' },
				{
					text: 'χ² is above 3.84, so the counts differ from 3 : 1 by more than chance usually gives',
					correct: true
				},
				{ text: 'The test cannot be used with 200 plants' },
				{ text: 'They should use 7.81 as the critical value' }
			],
			explain: '24 is far above 3.84, the critical value for 1 degree of freedom at p = 0.05.'
		},
		{
			kind: 'choice',
			question:
				'A trial puts all fertilised plots at the wet end of a field. What is the main flaw?',
			choices: [
				{ text: 'There is no hypothesis' },
				{ text: 'There are too many plots' },
				{
					text: 'Wet soil, not the fertiliser, could cause any difference: plots were not randomised',
					correct: true
				}
			],
			explain:
				'Random placement within blocks stops soil differences from lining up with a treatment.'
		},
		{
			kind: 'number',
			question:
				'A cross sorts offspring into 4 phenotype classes. How many degrees of freedom does the χ² test have?',
			answer: 3,
			explain:
				'Degrees of freedom = categories − 1 = 4 − 1 = 3, so the critical value at p = 0.05 is 7.81.'
		}
	]
};

export default lesson;
