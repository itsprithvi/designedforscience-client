import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-modern-chemistry/06-nuclear-half-life.md
 * Checked (python3), ln 2 = 0.693, carbon-14 half-life 5730 years:
 *   λ = 0.693 / 5730 = 1.21e-4 per year = 2.30e-10 per minute.
 *   1 g C: 6.02e23 / 12.0 = 5.0e22 atoms; × 1.2e-12 = 6.0e10 C-14; A = λN = 13.8 ≈ 14 per minute.
 *   Charcoal 8.1 / 14 = 0.579; ln(14/8.1) = 0.547; t = 5730 × 0.547 / 0.693 = 4523 ≈ 4520 years.
 *   N + n → C + p: tops 14 + 1 = 14 + 1, bottoms 7 + 0 = 6 + 1.
 *   50,000 years: 2^(−50000/5730) = 0.0024 (0.24%), 14 × 0.0024 = 0.03 per minute per gram.
 */

type Entities = Record<string, Entity>;

const HALF = 5730;
const LAM = '$1.21 \\times 10^{-4}$ per year';

/** Thousands separator from 10,000 up (5730 stays as it is). */
const fmt = (n: number) => {
	const r = Math.round(n);
	return r >= 10000 ? String(r).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : String(r);
};

// ── steps 1 and 7: wood and charcoal ────────────────────────────────────────
const COAL = [84, 252, 120, 228, 176, 224, 232, 240, 240, 276, 200, 296, 128, 294, 88, 280];

function puzzle(): Entities {
	return {
		log: rect(70, 90, 180, 45, { tone: 'teal', fill: 0.5 }),
		logL: text(160, 160, 'fresh wood', { size: 17 }),
		logL2: text(160, 188, '14 decays per minute per gram', { size: 15, tone: 'muted' }),
		coal: polygon(COAL, { tone: 'ink', fill: 0.8 }),
		coalL: text(160, 322, 'charcoal from the hearth', { size: 17 }),
		coalL2: text(160, 350, '8.1 decays per minute per gram', { size: 15, tone: 'muted' }),
		know: panel(
			400,
			110,
			370,
			[
				'fresh wood: 14 per minute per g',
				'charcoal: 8.1 per minute per g',
				'carbon-14 half-life: 5730 years',
				'age: ? years'
			],
			{ title: 'What we know', size: 16, lineH: 46, highlight: 3 }
		)
	};
}

// ── step 2: 100 nuclei decaying at random ───────────────────────────────────
/** Decay time of each nucleus in years: random, seeded, half-life 5730 years. */
const DECAY = [
	910, 14490, 6690, 9350, 1770, 3230, 28450, 26850, 9290, 14250, 750, 2460, 10970, 9510, 1450,
	23160, 4870, 11790, 210, 2500, 18270, 850, 4480, 14280, 6270, 30680, 5770, 850, 40, 7750, 1660,
	20, 1670, 24440, 1780, 2080, 14060, 8490, 6570, 8530, 7180, 3220, 4860, 11390, 5600, 9200, 30,
	6940, 4620, 4920, 7680, 13700, 5170, 9530, 2960, 5810, 30, 1140, 24450, 3210, 50, 22030, 11130,
	5270, 5270, 11820, 4940, 6270, 1550, 620, 3500, 9540, 9490, 7600, 11150, 290, 21180, 50, 13190,
	2340, 1170, 16210, 1910, 17690, 3670, 500, 15290, 18930, 80, 13720, 28500, 4620, 130, 12240, 3110,
	790, 12620, 6380, 4550, 260
];
const leftAt = (years: number) => DECAY.filter((t) => t > years).length;
const G: Frame = { x: 450, y: 80, w: 300, h: 250, xmin: 0, xmax: 4, ymin: 0, ymax: 100 };

function random(raw: number) {
	const q = Math.min(4, Math.max(0, Math.round(raw * 4) / 4));
	const years = q * HALF;
	const left = leftAt(years);
	const e: Entities = {};
	DECAY.forEach((t, i) => {
		const gone = t <= years;
		e[`n${i}`] = counter(60 + (i % 10) * 27, 95 + Math.floor(i / 10) * 27, {
			r: 11,
			tone: gone ? 'blue' : 'accent',
			opacity: gone ? 0.35 : 1
		});
	});
	const stairs: number[] = [];
	for (let k = 0; k <= 80; k++) {
		const h = (q * k) / 80;
		stairs.push(h, leftAt(h * HALF));
	}
	Object.assign(e, {
		key1: counter(70, 372, { r: 8, tone: 'accent' }),
		key1L: text(86, 372, 'carbon-14', { size: 15, anchor: 'start' }),
		key2: counter(70, 404, { r: 8, tone: 'blue', opacity: 0.35 }),
		key2L: text(86, 404, 'decayed: now nitrogen-14', { size: 15, anchor: 'start' }),
		ax: axes(G, { xstep: 1, ystep: 25, xlabel: 'half-lives passed', ylabel: 'nuclei left' }),
		ideal: plot(G, Array.from({ length: 41 }, (_, k) => [k / 10, 100 * 0.5 ** (k / 10)]).flat(), {
			tone: 'muted',
			width: 1.5,
			dashed: true
		}),
		stairs: plot(G, stairs, { tone: 'accent', width: 2.5 }),
		now: point(G, q, left, { tone: 'accent', r: 6 }),
		cap: text(600, 405, `after ${fmt(years)} years: ${left} left`, { size: 16 })
	});
	return {
		scene: { entities: e },
		metrics: { t: `${fmt(years)} years`, left: `${left} of 100`, half: '5730 years', lam: '?' }
	};
}

// ── step 3: no memory ───────────────────────────────────────────────────────
function memory(revealed: boolean) {
	const ans = revealed ? '1 in 2' : '?';
	const tone = revealed ? 'result' : 'unknown';
	return {
		scene: {
			entities: {
				young: counter(200, 180, { r: 42, tone: 'accent', text: '' }),
				old: counter(600, 180, { r: 42, tone: 'accent', text: '' }),
				youngC: text(200, 180, 'C-14', { size: 18 }),
				oldC: text(600, 180, 'C-14', { size: 18 }),
				youngL: text(200, 245, 'made in the air today', { size: 16 }),
				oldL: text(600, 245, 'has lasted 5730 years', { size: 16 }),
				ask: text(400, 300, 'chance it decays in the next 5730 years:', {
					size: 17,
					tone: 'muted'
				}),
				youngA: text(200, 355, ans, { size: 24, tone }),
				oldA: text(600, 355, ans, { size: 24, tone })
			} as Entities
		},
		metrics: { t: '5730 years', left: '50%', half: '5730 years', lam: '?' }
	};
}

// ── step 4: first order ─────────────────────────────────────────────────────
function firstOrder(): Entities {
	return {
		law: panel(
			30,
			50,
			390,
			[
				'each nucleus: chance $\\lambda$ per year',
				'decays per year $= \\lambda N$',
				'$N = N_0\\,e^{-\\lambda t}$',
				'$t_{1/2} = \\dfrac{0.693}{\\lambda}$',
				'carbon-14: $\\lambda = \\dfrac{0.693}{5730\\ \\text{y}}$',
				'$= 1.21 \\times 10^{-4}$ per year'
			],
			{ title: 'First order, like any half-life', size: 16, lineH: 42, highlight: 5 }
		),
		gram: panel(
			440,
			50,
			340,
			[
				'$\\dfrac{6.02 \\times 10^{23}}{12.0} = 5.0 \\times 10^{22}$ atoms',
				'1.2 in $10^{12}$ is carbon-14',
				'$N = 6.0 \\times 10^{10}$ nuclei',
				'$\\lambda = 2.3 \\times 10^{-10}$ per minute',
				'$A = \\lambda N = 14$ per minute'
			],
			{ title: '1 g of carbon in fresh wood', size: 16, lineH: 42, highlight: 4 }
		)
	};
}

// ── step 5: the carbon-14 cycle ─────────────────────────────────────────────
const BOX_X = [20, 210, 400, 590];
const BOX_TEXT = [
	['carbon-14 in air', 'as $\\ce{^{14}CO2}$'],
	['a living tree', 'takes in $\\ce{CO2}$'],
	['it dies:', 'no more top-ups'],
	['carbon-14 halves', 'every 5730 years']
];

function cycle(): Entities {
	const e: Entities = {
		make: text(400, 55, '$\\ce{^{14}_{7}N + ^{1}_{0}n -> ^{14}_{6}C + ^{1}_{1}p}$', { size: 24 }),
		makeL: text(400, 100, 'high in the air: neutrons from cosmic rays hit nitrogen', {
			size: 15,
			tone: 'muted'
		}),
		alive: text(197, 320, 'alive: steady 14 per minute per g', { size: 15, tone: 'result' }),
		dead: text(587, 320, 'dead: 14 → 7 → 3.5 …', { size: 15, tone: 'accent' })
	};
	BOX_X.forEach((x, i) => {
		e[`box${i}`] = rect(x, 170, 165, 90, { tone: i < 2 ? 'result' : 'accent', fill: 0.12 });
		e[`box${i}a`] = text(x + 82, 200, BOX_TEXT[i]![0]!, { size: 15 });
		e[`box${i}b`] = text(x + 82, 232, BOX_TEXT[i]![1]!, { size: 15 });
		if (i < 3) e[`arr${i}`] = segment(x + 167, 215, x + 188, 215, { width: 2.5, arrow: 'end' });
	});
	return e;
}

// ── step 6: ages with logs ──────────────────────────────────────────────────
const C: Frame = { x: 480, y: 70, w: 270, h: 250, xmin: 0, xmax: 23000, ymin: 0, ymax: 100 };
const curve = () =>
	Array.from({ length: 47 }, (_, k) => [k * 500, 100 * 0.5 ** ((k * 500) / HALF)]).flat();

function logs(raw: number) {
	const p = Math.min(90, Math.max(10, Math.round(raw / 10) * 10));
	const age = (HALF * Math.log(100 / p)) / Math.LN2;
	return {
		scene: {
			entities: {
				work: panel(
					30,
					50,
					400,
					[
						'$\\dfrac{A}{A_0} = \\dfrac{N}{N_0} = e^{-\\lambda t}$',
						'$t = \\dfrac{\\ln(A_0/A)}{\\lambda} = 5730 \\times \\dfrac{\\ln(A_0/A)}{0.693}$',
						`${p}% left: $t = 5730 \\times \\dfrac{\\ln(1/${(p / 100).toFixed(2)})}{0.693}$`,
						`$=$ ${fmt(age)} years`
					],
					{ title: 'Age from the count', size: 16, lineH: 44, highlight: 3 }
				),
				cax: axes(C, { xstep: HALF, ystep: 25, xlabel: 'years', ylabel: '% left' }),
				ccurve: plot(C, curve(), { tone: 'accent', width: 3 }),
				level: plot(C, [0, p, age, p], { tone: 'muted', width: 1.5, dashed: true }),
				guide: plot(C, [age, p, age, 0], { tone: 'muted', width: 1.5, dashed: true }),
				cdot: point(C, age, p, { tone: 'accent', r: 7 })
			} as Entities
		},
		metrics: { t: `${fmt(age)} years`, left: `${p}%`, half: '5730 years', lam: LAM }
	};
}

// ── step 7: date the hearth ─────────────────────────────────────────────────
function hearth(revealed: boolean) {
	return {
		scene: {
			entities: {
				coal: polygon(COAL, { tone: 'ink', fill: 0.8 }),
				coalL: text(160, 322, 'charcoal from the hearth', { size: 17 }),
				coalL2: text(160, 350, '8.1 decays per minute per gram', { size: 15, tone: 'muted' }),
				turn: panel(
					340,
					60,
					420,
					revealed
						? [
								'fresh: 14 per minute per g',
								'charcoal: 8.1 per minute per g',
								'$\\ln(14/8.1) = 0.547$',
								'$t = 5730 \\times 0.547 \\div 0.693$',
								'$= 4520$ years'
							]
						: [
								'fresh: 14 per minute per g',
								'charcoal: 8.1 per minute per g',
								'$\\ln(14/8.1) = 0.547$',
								'age = ? years'
							],
					{ title: 'Your turn', size: 16, lineH: 48, highlight: revealed ? 4 : 3 }
				)
			} as Entities
		},
		metrics: {
			t: revealed ? '4520 years' : '?',
			left: '58%',
			half: '5730 years',
			lam: LAM
		}
	};
}

// ── step 8: other clocks ────────────────────────────────────────────────────
function clocks(): Entities {
	return {
		tab: table(
			30,
			60,
			[
				['isotope', 'half-life', 'used for'],
				['carbon-14', '5730 years', 'wood, bone, cloth: up to 50,000 years'],
				['potassium-40', '1.25 billion years', 'volcanic rocks'],
				['uranium-238', '4.5 billion years', 'the oldest rocks'],
				['technetium-99m', '6.0 hours', 'hospital scans']
			],
			{ colW: [170, 180, 390], rowH: 48, size: 16, header: true, highlightRow: 1 }
		),
		lim1: text(400, 340, 'after 50,000 years: 0.24% of the carbon-14 is left', { size: 17 }),
		lim2: text(400, 375, 'about 0.03 decays per minute per gram: too few to count well', {
			size: 15,
			tone: 'muted'
		})
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
const R: Frame = { x: 80, y: 90, w: 260, h: 240, xmin: 0, xmax: 23000, ymin: 0, ymax: 100 };

function recapScene(): Entities {
	return {
		rax: axes(R, { xstep: HALF, ystep: 25, xlabel: 'years', ylabel: '% left' }),
		rcurve: plot(R, curve(), {
			tone: 'accent',
			width: 3,
			dots: [HALF, 50, 2 * HALF, 25, 3 * HALF, 12.5]
		}),
		rules: panel(
			400,
			50,
			375,
			[
				'Each nucleus decays at random',
				'Rate $= \\lambda N$: first order',
				'$t_{1/2} = 0.693 / \\lambda$',
				'$t = 5730 \\times \\ln(A_0/A) \\div 0.693$',
				'The clock starts at death',
				'Carbon-14: up to about 50,000 years'
			],
			{ title: 'Rules', size: 16, lineH: 46 }
		)
	};
}

const lesson: LessonInput = {
	id: 'nuclear-half-life',
	title: 'Half-life and carbon dating',
	summary:
		'Charcoal from a Harappan hearth still gives a few carbon-14 clicks a minute. Count them, and you can tell how many thousand years ago the fire burned.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['radioactivity', 'half-life-kinetics'],
	metrics: [
		{ key: 't', label: 'Time' },
		{ key: 'left', label: 'Carbon-14 left' },
		{ key: 'half', label: 'Half-life' },
		{ key: 'lam', label: 'Decay constant λ' }
	],
	goals: [
		{
			text: 'See that each nucleus decays at random, yet a large sample halves in a fixed time',
			step: 2
		},
		{
			text: 'Explain why decay is first order: rate $= \\lambda N$ and $t_{1/2} = 0.693/\\lambda$',
			step: 4
		},
		{ text: 'Explain how carbon-14 dating works and what it can date', step: 5 },
		{ text: 'Find an age from a count rate using logarithms', step: 7 }
	],
	steps: [
		{
			short: 'Harappan charcoal',
			chapter: 'problem',
			title: 'How old is the charcoal from this hearth?',
			body: [
				'Archaeologists digging at a Harappan town find charcoal from an old hearth. In a lab, each gram of its carbon gives <b>8.1 carbon-14 decays per minute</b>. Each gram of carbon in fresh wood gives about 14.',
				'Carbon-14 is the beta emitter from the last lesson. Nobody wrote down when this fire burned. <b>How many years ago did that wood stop growing?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A decay counter clicks once for every nucleus that decays. Fewer clicks from each gram means fewer carbon-14 nuclei are left in it.'
			},
			changes: ['+ fresh wood and ancient charcoal', '+ what we know'],
			metrics: { t: '?', left: '?', half: '5730 years', lam: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Random, yet regular',
			chapter: 'explore',
			title: 'Watch 100 carbon-14 nuclei decay',
			body: [
				'Here are 100 carbon-14 nuclei. Drag the slider to run time forward. Each nucleus has the same chance of decaying in any year, and <b>you can’t tell which one will go next</b>: they turn into nitrogen-14 at random places.',
				'Yet the count is regular. After one half-life, 5730 years, 50 are left; after two, 25; after three, 12. With billions of nuclei the count follows the smooth curve almost exactly.'
			],
			callout: {
				kind: 'tip',
				text: 'This is the halving you met with hydrogen peroxide. After two half-lives a quarter is left, not none: radioactive decay is a first-order process.'
			},
			changes: [
				'− wood, charcoal and panel',
				'+ grid of 100 carbon-14 nuclei',
				'+ graph of nuclei left',
				'+ slider: time'
			],
			metrics: random(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'q', label: 'Half-lives passed', min: 0, max: 4, step: 0.25, value: 1 }]
			},
			scene: random(1).scene,
			live: (v) => random(Number(v.q))
		},
		{
			short: 'No memory',
			chapter: 'predict',
			title: 'This nucleus has lasted 5730 years. Is it due?',
			body: [
				'Take one carbon-14 nucleus that has already survived 5730 years, and one made in the air today. Which is more likely to decay in the next 5730 years?'
			],
			revealBody: [
				'<b>Neither: each has a 1 in 2 chance.</b> A nucleus has no memory and does not age. Its chance of decaying each year is a fixed number, the <b>decay constant</b> $\\lambda$, however long it has lasted.',
				'That is why a sample halves again and again instead of running out.'
			],
			callout: {
				kind: 'warn',
				text: 'The nuclei left after one half-life are not “stronger” and not “nearly used up”. Each one is exactly like a new carbon-14 nucleus.'
			},
			changes: [
				'− grid and graph',
				'+ a new and an old carbon-14 nucleus',
				'~ (after you answer) the chances fill in'
			],
			metrics: memory(false).metrics,
			predict: {
				question: 'In the next 5730 years, which nucleus is more likely to decay?',
				choices: [
					{
						text: 'the old one: it is nearly worn out',
						hint: 'Nuclei don’t wear out. Nothing inside an old carbon-14 nucleus has changed.'
					},
					{
						text: 'the new one: the old one has shown it is a stable kind',
						hint: 'Every carbon-14 nucleus is the same kind. Lasting so far was luck, not strength.'
					},
					{ text: 'both the same: 1 in 2 each', correct: true },
					{
						text: 'the old one, for certain: its 5730 years are up',
						hint: 'The half-life is not a lifetime. Half of all carbon-14 nuclei last longer than 5730 years.'
					}
				]
			},
			scene: memory(false).scene,
			live: ({ revealed }) => memory(revealed === true)
		},
		{
			short: 'Rate = λN',
			chapter: 'derive',
			title: 'Why it halves: rate = λN',
			body: [
				'Every nucleus has the same chance $\\lambda$ of decaying each year, so the number decaying per year is $\\lambda N$: twice the nuclei, twice the decays. That is a <b>first-order</b> rate, like rate $= k[A]$.',
				'So the same maths applies: $N = N_0\\,e^{-\\lambda t}$ and $t_{1/2} = 0.693/\\lambda$. Check it against the counter: 1 g of fresh carbon holds $6.0 \\times 10^{10}$ carbon-14 nuclei, and $\\lambda N$ comes to <b>14 decays per minute</b>, exactly what is measured.'
			],
			callout: {
				kind: 'tip',
				text: 'The count rate, or activity, is $\\lambda N$, so it falls in step with $N$. Comparing counts is comparing nuclei: 8.1 out of 14 means 58% of the carbon-14 is left.'
			},
			changes: ['− the two nuclei', '+ first-order working', '+ the count from 1 g of carbon'],
			metrics: { t: '?', left: '58%', half: '5730 years', lam: LAM },
			scene: { entities: firstOrder() }
		},
		{
			short: 'Starting the clock',
			chapter: 'insight',
			title: 'Where carbon-14 comes from, and when the clock starts',
			body: [
				'High in the air, neutrons from cosmic rays hit nitrogen and make carbon-14, which joins oxygen as carbon dioxide. Plants take it in and animals eat the plants, so <b>every living thing has the same share of carbon-14</b> as the air.',
				'When the plant or animal dies, the topping-up stops and <b>the clock starts</b>: its carbon-14 halves every 5730 years and is never replaced.'
			],
			callout: {
				kind: 'warn',
				text: 'Carbon dating works only on things that were once alive (wood, bone, cloth, seeds), and it dates when they died. It can’t date a rock, a metal pot or a stone tool directly.'
			},
			changes: ['− working', '+ how carbon-14 is made', '+ from air to tree to charcoal'],
			metrics: { t: 'starts at death', left: '100% at death', half: '5730 years', lam: LAM },
			scene: { entities: cycle() }
		},
		{
			short: 'Any fraction',
			chapter: 'technique',
			title: 'Ages from any fraction, with logarithms',
			body: [
				'Most samples don’t have a neat half or quarter left. Take logs of $N/N_0 = e^{-\\lambda t}$ to get $t = \\ln(N_0/N)/\\lambda$; ln is the natural log, which undoes $e$. Drag the slider to choose how much is left.',
				'With 30% left, $t = 5730 \\times \\ln(1/0.30) \\div 0.693 \\approx 9950$ years. Check against the graph: 30% is between one half-life (50%) and two (25%), and so is 9950 years.'
			],
			callout: {
				kind: 'tip',
				text: 'You can use the counts directly: $A_0/A$ is the fresh count divided by the sample’s count, because the count is proportional to the nuclei left.'
			},
			changes: ['− the four boxes', '+ the log formula', '+ carbon-14 curve', '+ slider: % left'],
			metrics: logs(30).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'Carbon-14 left (%)', min: 10, max: 90, step: 10, value: 30 }]
			},
			scene: logs(30).scene,
			live: (v) => logs(Number(v.p))
		},
		{
			short: 'Date the hearth',
			chapter: 'technique',
			title: 'How old is the Harappan charcoal?',
			body: [
				'Back to the hearth. Fresh wood gives 14 decays per minute per gram of carbon; the charcoal gives 8.1. How many years ago did the wood stop growing? Round to the nearest 10 years.'
			],
			revealBody: [
				'<b>About 4,520 years.</b> $t = 5730 \\times \\ln(14/8.1) \\div 0.693 = 5730 \\times 0.547 \\div 0.693 \\approx 4520$ years.',
				'That fits the Harappan cities, which flourished about 4,500 years ago. Check: 8.1 is more than half of 14, so the age is less than one half-life.'
			],
			changes: [
				'− the log panel and graph',
				'+ the charcoal',
				'+ your turn',
				'~ (after you answer) the age fills in'
			],
			metrics: hearth(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Age of the charcoal: … years',
				answer: 4520,
				tolerance: 120,
				hints: [
					{
						values: [5730],
						text: 'That would leave half, 7 per minute. 8.1 is more than half of 14, so it is younger than one half-life.'
					},
					{
						values: [4830],
						text: 'That treats the fall as a straight line. The count falls along a curve, so use $t = 5730 \\times \\ln(14/8.1) \\div 0.693$.'
					}
				],
				otherHint: 'Work out $\\ln(14 \\div 8.1)$, multiply by 5730, then divide by 0.693.'
			},
			scene: hearth(false).scene,
			live: ({ revealed }) => hearth(revealed === true)
		},
		{
			short: 'Other clocks',
			chapter: 'insight',
			title: 'Pick the clock to fit the age',
			body: [
				'After about 50,000 years only 0.24% of the carbon-14 is left: about 0.03 decays per minute in each gram, too few to count well. That is the limit of carbon dating.',
				'For older things, pick an isotope with a <b>longer half-life</b>, like potassium-40 or uranium-238 for rocks. Hospitals want the opposite: technetium-99m shows up well in a scan and, after two days (8 half-lives), only 0.4% is left in the body.'
			],
			callout: {
				kind: 'insight',
				text: 'Heating, crushing or dissolving a sample doesn’t change its half-life. Decay happens in the nucleus, out of reach of chemistry, which is what makes it a clock you can trust.'
			},
			changes: ['− the charcoal', '+ table of isotope clocks', '+ the limit of carbon dating'],
			metrics: {
				t: 'up to 50,000 years',
				left: '0.24% at 50,000 years',
				half: '5730 years',
				lam: LAM
			},
			scene: { entities: clocks() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Each nucleus decays at random, but a large sample <b>halves in a fixed time</b>, its half-life.</li><li>Decay is first order: rate $= \\lambda N$, so $N = N_0\\,e^{-\\lambda t}$ and $t_{1/2} = 0.693/\\lambda$.</li><li>A nucleus has no memory: after $n$ half-lives, $(\\tfrac12)^n$ is left, never zero.</li><li>Living things keep the air’s share of carbon-14; at death it starts to halve every 5730 years.</li><li>Age $= t_{1/2} \\times \\ln(A_0/A) \\div 0.693$. Carbon-14 dates once-living things up to about 50,000 years.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: fission and fusion. A nucleus can also split in two, or two can join, giving out millions of times the energy of any chemical reaction.'
			},
			changes: ['− table', '+ small carbon-14 curve', '+ rules'],
			metrics: { t: '4520 years', left: '58%', half: '5730 years', lam: LAM },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A radioactive sample holds 80 g of an isotope. How much of it is left after 4 half-lives?',
			answer: 5,
			unit: 'g',
			explain: '$80 \\times (\\tfrac12)^4 = 80 \\div 16 = 5$ g.'
		},
		{
			kind: 'number',
			question:
				'Carbon-14 has a half-life of 5730 years. How long does it take for a sample’s carbon-14 to fall to 25% of its starting amount?',
			answer: 11460,
			unit: 'years',
			explain: '25% is a half of a half: two half-lives, $2 \\times 5730 = 11{,}460$ years.'
		},
		{
			kind: 'choice',
			question: 'Why can’t carbon-14 date a bone that is a million years old?',
			choices: [
				{ text: 'Bones never contain carbon' },
				{ text: 'Old nuclei decay faster, so the clock runs out' },
				{ text: 'Far too little carbon-14 is left to count', correct: true },
				{ text: 'Carbon-14 turns back into carbon-12' }
			],
			explain:
				'After about 50,000 years only 0.24% is left; after a million years there is essentially none, so a longer-lived isotope is needed.'
		}
	]
};

export default lesson;
