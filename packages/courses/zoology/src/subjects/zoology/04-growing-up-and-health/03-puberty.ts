import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 04, `puberty`.
 * Pictures built here from generic shapes: a voice trace, vocal folds seen
 * from above, the hormone signal, the cycle chart and the timing bars.
 * Facts: NCERT Class 8 ch. 10 (Reaching the age of adolescence: growth
 * spurt, voice box, sweat and sebaceous glands, testosterone and oestrogen,
 * pituitary control, menstruation, wet dreams); NCERT Class 12 ch. 2
 * (menstrual cycle: average 28/29 days, ovulation about day 14, flow 3–5
 * days); Guyton (pituitary LH and FSH drive the gonads; ovulation about
 * 14 days before the next period; testosterone lengthens and thickens the
 * vocal folds). Timing ranges: NHS “Early or delayed puberty” (signs before
 * 8 in girls or 9 in boys, or none by 13 in girls or 14 in boys, are worth a
 * doctor’s check). Adult cycle length 21–35 days is typical (ACOG); cycles
 * are often longer and irregular in the first years after periods start.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

// ── Step 1: a voice cracking ────────────────────────────────────────────────
function crack(): Entities {
	const pts: number[] = [];
	let ph = 0;
	for (let x = 80; x <= 720; x += 3) {
		// High pitch, a sudden jump down, back up, then settling low.
		const f = x < 330 ? 0.5 : x < 380 ? 0.2 : x < 430 ? 0.5 : 0.2;
		ph += f * 3 * 0.35;
		pts.push(x, 200 + Math.sin(ph) * 45);
	}
	return {
		trace: polygon(pts, { open: true, tone: 'accent', width: 2.5 }),
		hi: T(200, 120, 'higher pitch', 16),
		jump: T(380, 300, 'a sudden jump', 16, { tone: 'error' }),
		box: rect(330, 140, 100, 120, { tone: 'error', fill: 0, width: 2, dashed: true }),
		lo: T(600, 120, 'lower pitch', 16),
		cap: T(400, 360, 'a teenager’s voice, recorded while speaking', 15, {
			tone: 'muted',
			bold: false
		}),
		q: T(400, 60, 'Why does it crack?', 22, { tone: 'unknown' })
	};
}

// ── Step 2: the signal from the brain ───────────────────────────────────────
function signal(): Entities {
	return {
		head: circle(150, 150, 75, { tone: 'muted', filled: true }),
		pit: circle(165, 185, 9, { tone: 'unknown', filled: true }),
		pitL: T(150, 255, 'pituitary gland', 16, { tone: 'unknown' }),
		pitN: T(150, 278, 'at the base of the brain', 15, { bold: false }),
		blood: T(330, 95, 'hormones in the blood', 15, { tone: 'error', bold: false }),
		a1: arrow(240, 150, 440, 110, 'error', 3),
		a2: arrow(240, 175, 440, 280, 'error', 3),
		ov: panel(450, 60, 300, ['make oestrogen (estrogen)', 'and progesterone'], {
			title: 'Ovaries',
			size: 16
		}),
		te: panel(450, 235, 300, ['make testosterone'], { title: 'Testes', size: 16 }),
		note: T(400, 400, 'These hormones travel in the blood and start the changes of puberty', 16)
	};
}

// ── Step 3: vocal folds seen from above ─────────────────────────────────────
function folds(): Entities {
	const pair = (p: string, cx: number, len: number, gap: number, w: number): Entities => ({
		[`${p}l`]: segment(cx, 140, cx - gap, 140 + len, { tone: 'accent', width: w }),
		[`${p}r`]: segment(cx, 140, cx + gap, 140 + len, { tone: 'accent', width: w })
	});
	return {
		...pair('c', 230, 110, 22, 6),
		...pair('a', 570, 170, 30, 10),
		front: T(400, 120, 'front of the neck', 15, { tone: 'muted', bold: false }),
		cL: T(230, 300, 'before puberty', 17),
		cN: T(230, 325, 'shorter, thinner folds: higher notes', 15, { bold: false }),
		aL: T(570, 355, 'after puberty, with testosterone', 17),
		aN: T(570, 380, 'longer, thicker folds: lower notes', 15, { bold: false }),
		title: T(400, 60, 'Vocal folds (vocal cords), seen from above', 18)
	};
}

// ── Step 4: changes in every body ───────────────────────────────────────────
function allBodies(): Entities {
	return {
		t: table(
			70,
			60,
			[
				['Change', 'Why'],
				['Growth spurt: taller, quickly', 'hormones speed up bone growth'],
				['Hair in armpits and around genitals', 'sex hormones'],
				['More sweat, stronger body odour', 'new sweat glands switch on'],
				['Oilier skin, spots (acne)', 'oil glands become busier'],
				['New, strong feelings and moods', 'the brain is changing too']
			],
			{ colW: [360, 300], rowH: 50, size: 16 }
		),
		note: T(400, 385, 'These happen in almost everyone, at their own pace', 16, { tone: 'accent' })
	};
}

// ── Step 5: changes that usually differ ─────────────────────────────────────
function differs(): Entities {
	return {
		t: table(
			60,
			50,
			[
				['With mostly oestrogen', 'With mostly testosterone'],
				['Breasts develop (often the first sign)', 'Testes grow first, then the penis'],
				['Hips widen', 'Shoulders broaden, more muscle'],
				['Ovaries start releasing eggs', 'Testes start making sperm'],
				['Periods begin', 'Semen may be released in sleep'],
				['Voice deepens a little', 'Voice deepens a lot; facial hair']
			],
			{ colW: [340, 340], rowH: 50, size: 16 }
		),
		note: T(400, 375, 'Both sexes make some of both hormones; the balance differs', 16, {
			tone: 'unknown'
		})
	};
}

// ── Steps 6 and 7: the cycle ────────────────────────────────────────────────
function cycle(stage: 1 | 2): Entities {
	const x0 = 90;
	const W = 620;
	const base = 330;
	const X = (d: number) => x0 + ((d - 1) / 28) * W;
	// Lining thickness (px) by day: shed on days 1–5, thickens, held after ovulation.
	const thick = (d: number) =>
		d <= 5
			? 40 - d * 6
			: d <= 14
				? 10 + (d - 5) * 9
				: d <= 26
					? 91 + (d - 14) * 2.5
					: 121 - (d - 26) * 30;
	const days = stage === 1 ? 26 : 29;
	const pts: number[] = [X(1), base];
	for (let d = 1; d <= days; d += 0.5) pts.push(X(d), base - Math.max(4, Math.min(thick(d), 125)));
	pts.push(X(days), base);
	const out: Entities = {
		axis: segment(x0, base, x0 + W, base, { width: 2 }),
		lining: polygon(pts, { tone: 'error', fill: 0.25, width: 2 }),
		yL: T(x0 + 10, 110, 'thickness of the uterus lining', 15, {
			anchor: 'start',
			bold: false,
			tone: 'error'
		}),
		period: rect(X(1), base + 8, X(6) - X(1), 18, { tone: 'error', fill: 0.6, width: 0 }),
		periodL: T(X(3.5), base + 45, 'period', 15, { tone: 'error' }),
		ov: segment(X(14), base, X(14), 175, { tone: 'unknown', width: 2, dashed: true }),
		ovL: T(X(14), 160, 'egg released (ovulation)', 15, { tone: 'unknown' }),
		dL: T(X(14), base + 45, 'day 14', 15, { bold: false }),
		d1: T(X(1), base + 70, 'day 1', 15, { bold: false })
	};
	if (stage === 2) {
		out.next = rect(X(29), base + 8, 20, 18, { tone: 'error', fill: 0.6, width: 0 });
		out.nextL = T(X(29) - 10, base + 70, 'next period', 15, { tone: 'error', anchor: 'end' });
		out.drop = arrow(X(27.3), 112, X(28.3), 280, 'error', 2.5);
		out.dropL = T(X(28.5), 92, 'no fertilised egg: lining breaks down', 15, {
			tone: 'error',
			anchor: 'end'
		});
	}
	return out;
}

// ── Step 8: timing ──────────────────────────────────────────────────────────
function timing(): Entities {
	const x0 = 110;
	const X = (age: number) => x0 + ((age - 6) / 12) * 600;
	const out: Entities = {
		axis: segment(x0, 340, x0 + 600, 340, { width: 2 }),
		axL: T(400, 400, 'age in years', 15, { tone: 'muted', bold: false })
	};
	for (let a = 6; a <= 18; a += 2) {
		out[`t${a}`] = segment(X(a), 334, X(a), 346, { width: 2 });
		out[`n${a}`] = T(X(a), 365, String(a), 15, { tone: 'muted' });
	}
	const bars: [string, number, number, Tone, number][] = [
		['puberty usually starts (girls)', 8, 13, 'error', 110],
		['puberty usually starts (boys)', 9, 14, 'blue', 190],
		['first period, most people', 10, 15, 'accent', 270]
	];
	bars.forEach(([l, a, b, tone, y], i) => {
		out[`b${i}`] = rect(X(a), y, X(b) - X(a), 26, { tone, fill: 0.35, width: 2 });
		// The last label sits left of its bar so it stays on the stage.
		out[`bl${i}`] =
			i === 2
				? T(X(a) - 12, y + 13, l, 15, { anchor: 'end', tone })
				: T(X(b) + 12, y + 13, l, 15, { anchor: 'start', tone });
	});
	out.head = T(400, 60, 'Typical ranges: a wide window, not a deadline', 18);
	return out;
}

// ── Step 9: myths ───────────────────────────────────────────────────────────
function myths(): Entities {
	return {
		t: table(
			40,
			50,
			[
				['What some people say', 'What is true'],
				['Period blood is dirty or impure', 'It is blood and lining tissue, like any blood'],
				['Do not bathe, cook or exercise', 'All are safe; washing and moving often help'],
				['Touching pickles will spoil them', 'A period cannot spoil food'],
				['A period means you are unwell', 'It is a sign of a healthy, working body'],
				['Periods are only girls’ business', 'Knowing the facts helps everyone']
			],
			{ colW: [300, 420], rowH: 50, size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'puberty',
	title: 'Puberty: what changes and why',
	summary:
		'Why does a teenager’s voice crack? Follow the hormone signals that start puberty, the changes every body goes through, how the monthly cycle works, and why there is no single “right” age.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['human-reproduction-basics', 'hormones-intro'],
	metrics: [
		{ key: 'signal', label: 'Signal' },
		{ key: 'change', label: 'Change' }
	],
	goals: [
		{ text: 'Explain how the pituitary gland and sex hormones start puberty', step: 2 },
		{ text: 'Explain why the voice deepens and can crack', step: 3 },
		{ text: 'List the changes of puberty and which ones differ between sexes', step: 5 },
		{ text: 'Describe the menstrual cycle in outline', step: 7 },
		{ text: 'Recognise the wide typical range of timing, and correct common myths', step: 9 }
	],
	steps: [
		{
			short: 'Voice crack',
			chapter: 'problem',
			title: 'A voice that will not behave',
			body: [
				'A boy of thirteen is answering a question in class. Halfway through a word his voice jumps from low to high, then drops again. Nobody chose it, and it can happen to anyone during these years.',
				'<b>What is happening inside the throat, and what set it off?</b>'
			],
			changes: ['+ a voice trace with a sudden jump', '+ the question'],
			metrics: { signal: '?', change: 'voice' },
			scene: { entities: crack() }
		},
		{
			short: 'The signal',
			chapter: 'explore',
			title: 'It starts in the brain',
			body: [
				'Somewhere between about 8 and 14, the brain changes the signals it sends to the <b>pituitary gland</b>, a pea-sized gland at its base. The pituitary releases hormones that travel in the blood to the ovaries or the testes.',
				'These organs wake up and make <b>sex hormones</b>: mainly <b>oestrogen</b> (estrogen) in the ovaries and <b>testosterone</b> in the testes. A <b>hormone</b> is a chemical messenger carried in the blood. The years of change they set off are <b>puberty</b>.'
			],
			changes: ['− voice trace', '+ pituitary gland', '+ hormone arrows to ovaries and testes'],
			metrics: { signal: 'pituitary → sex hormones', change: '?' },
			scene: { entities: signal() }
		},
		{
			short: 'The voice box',
			chapter: 'insight',
			title: 'A bigger instrument, played by learners',
			body: [
				'Your voice comes from two folds of tissue in the <b>larynx</b> (voice box), which vibrate as air passes. Like guitar strings, longer and thicker folds vibrate more slowly and make lower notes.',
				'Testosterone makes the larynx and the folds grow quickly. While they grow, the muscles that tune them are adjusting, so the voice can slip suddenly between its old and new range. That slip is the <b>crack</b>. It settles within a year or two. The bigger larynx can show as an <b>Adam’s apple</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Girls’ voices deepen at puberty too, but only a little. The larynx grows far more with testosterone.'
			},
			changes: ['− hormone diagram', '+ vocal folds before and after puberty'],
			metrics: { signal: 'testosterone', change: 'longer vocal folds' },
			scene: { entities: folds() }
		},
		{
			short: 'Everyone',
			chapter: 'explore',
			title: 'Changes in every body',
			body: [
				'Puberty brings a <b>growth spurt</b>: you may grow several centimetres in a year. Hair grows under the arms and around the genitals (pubic hair). New sweat glands switch on, so body odour gets stronger; oil glands in the skin get busier, which can cause spots (acne).',
				'The brain changes too. Strong feelings, new attractions and quick changes of mood are part of puberty, not a fault in you.'
			],
			changes: ['− vocal folds', '+ table: changes in everyone'],
			metrics: { signal: 'sex hormones', change: 'growth, hair, sweat' },
			scene: { entities: allBodies() }
		},
		{
			short: 'Differences',
			chapter: 'explore',
			title: 'Changes that usually differ',
			body: [
				'With mostly oestrogen, breasts develop, the hips widen, the ovaries start to release eggs and periods begin. With mostly testosterone, the testes and penis grow, the testes start making sperm, the shoulders broaden and facial hair grows.',
				'Semen can be released during sleep, often called a <b>wet dream</b>. It is common and harmless. Both sexes make some of both hormones; the balance is what differs.'
			],
			changes: ['− table of shared changes', '+ table: changes that usually differ'],
			metrics: { signal: 'oestrogen or testosterone', change: 'body shape, gametes' },
			scene: { entities: differs() }
		},
		{
			short: 'The cycle',
			chapter: 'explore',
			title: 'A monthly cycle begins',
			body: [
				'Once the ovaries are active, the body runs a repeating cycle of about a month: the <b>menstrual cycle</b>. Day 1 is the first day of a period.',
				'After the period, oestrogen makes the lining of the uterus grow thick and blood-rich, ready in case an embryo arrives. Around the middle of the cycle an ovary releases one egg: <b>ovulation</b>. A second hormone, progesterone, then keeps the lining in place.'
			],
			changes: [
				'− table',
				'+ chart: thickness of the uterus lining over the days',
				'+ ovulation marked'
			],
			metrics: { signal: 'oestrogen, progesterone', change: 'lining thickens' },
			scene: { entities: cycle(1) }
		},
		{
			short: 'The period',
			chapter: 'insight',
			title: 'Why a period happens',
			body: [
				'If the egg is not fertilised, hormone levels fall after about two weeks. The thick lining breaks down and leaves through the vagina with some blood. This is a <b>period</b> (<b>menstruation</b>). It usually lasts about 3 to 7 days, and then the cycle starts again.',
				'An average cycle is about 28 days, but anything from about 21 to 35 days is typical in adults. In the first year or two, cycles are often longer and irregular. Ovulation comes about <b>14 days before the next period</b>, so in a 28-day cycle it is around day 14.'
			],
			callout: {
				kind: 'concept',
				text: 'If an egg is fertilised and implants, the lining is kept and periods stop: the link to the last lesson.'
			},
			changes: ['~ the lining breaks down at the end', '+ the next period'],
			metrics: { signal: 'hormones fall', change: 'lining shed' },
			scene: { entities: cycle(2) }
		},
		{
			short: 'When',
			chapter: 'insight',
			title: 'No single right age',
			body: [
				'Puberty usually starts between about 8 and 13 in girls and between about 9 and 14 in boys. Most first periods come between about 10 and 15. Two healthy friends of the same age can be years apart, and both are typical.',
				'It is worth seeing a doctor if signs start before 8 in girls or 9 in boys, or have not started by 13 in girls or 14 in boys. The same goes for periods that are very heavy or painful enough to stop you doing things.'
			],
			changes: ['− cycle chart', '+ bars: typical age ranges'],
			metrics: { signal: 'sex hormones', change: 'timing varies' },
			scene: { entities: timing() }
		},
		{
			short: 'Myths',
			chapter: 'insight',
			title: 'Myths about periods',
			body: [
				'Many families pass down rules about periods. Some are kind; many come from not knowing how the body works. Period blood is ordinary blood and lining tissue. It is not dirty or a sign of illness.',
				'Bathing, cooking, playing sport, going to school or a place of worship cannot be harmed by a period. Pads, cups or tampons, changed regularly, and washing are all that hygiene needs.'
			],
			callout: {
				kind: 'warn',
				text: 'Nothing about a period is shameful. Missing school or meals because of a myth harms health; the period itself does not.'
			},
			changes: ['− age bars', '+ table: myths and facts'],
			metrics: { signal: 'sex hormones', change: 'myths corrected' },
			scene: { entities: myths() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The brain signals the <b>pituitary gland</b>, which tells the ovaries or testes to make <b>sex hormones</b>: <b>oestrogen</b> and <b>testosterone</b>.</li><li>Testosterone makes the <b>larynx</b> and vocal folds grow, so the voice deepens and can crack for a while.</li><li>Everyone: growth spurt, body hair, sweat, oily skin, strong feelings. Other changes differ with the hormone balance.</li><li>The <b>menstrual cycle</b>: the lining thickens, <b>ovulation</b> about 14 days before the next period, and if no egg is fertilised the lining is shed as a <b>period</b>.</li><li>Timing varies widely; puberty from about 8–14 is typical.</li></ul>',
				'So what: if a child asks about these changes, the plain facts and the correct words are the kindest answer.'
			],
			callout: { kind: 'next', text: 'Next: why you look like your family, but not exactly.' },
			changes: ['− myths table', '+ the cycle chart again'],
			metrics: { signal: 'sex hormones', change: 'puberty' },
			scene: { entities: cycle(2) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Which hormone, made mainly in the testes, makes the vocal folds grow longer and thicker?',
			choices: [
				{ text: 'Oestrogen' },
				{ text: 'Insulin' },
				{ text: 'Testosterone', correct: true },
				{ text: 'Adrenaline' }
			],
			explain:
				'Testosterone from the testes drives the growth of the larynx and vocal folds that deepens the voice.'
		},
		{
			kind: 'number',
			question:
				'A person’s cycles are regularly 30 days long. Counting the first day of a period as day 1, on about which day is the egg released?',
			answer: 16,
			tolerance: 1,
			unit: 'day',
			explain: 'Ovulation comes about 14 days before the next period, and 30 − 14 = 16.'
		},
		{
			kind: 'choice',
			question:
				'Priya and Meera are both 11. Priya has started her periods; Meera shows no signs yet. What does this most likely mean?',
			choices: [
				{ text: 'Both are within the typical range', correct: true },
				{ text: 'Meera should see a doctor straight away' },
				{ text: 'Priya started too early and is unwell' }
			],
			explain:
				'Puberty and first periods start across a wide range of ages, and 11 is inside it either way.'
		},
		{
			kind: 'choice',
			question: 'Why does a period happen?',
			choices: [
				{ text: 'The body is getting rid of impure blood' },
				{
					text: 'The thick uterus lining breaks down when no egg has been fertilised',
					correct: true
				},
				{ text: 'An egg bursts inside the uterus every month' }
			],
			explain:
				'Hormones fall when there is no embryo, so the lining built up for one is shed with some blood.'
		}
	]
};

export default lesson;
