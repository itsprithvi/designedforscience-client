import type { Entity } from '@dfs/engine';
import {
	axes,
	card,
	grid,
	panel,
	plot,
	point,
	sample,
	segment,
	table,
	text,
	type Frame,
	type GridRegion
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: half-life. Built from generic math-2d shapes: the sample of atoms
 * is a 10 × 10 `grid` drawn as dots (undecayed = shaded, decayed = a 1 × 1
 * region each); graphs are `axes` + `plot` + `point`.
 *
 * Each atom gets a random lifetime from a seeded generator, measured in
 * half-lives: L = −log₂(u), so P(still there after n) = 2^−n and the atom
 * has no memory. Counts on the grids are whatever the draw gives.
 * Scatter after one half-life (one standard deviation, √(N/4)): N = 10 → 1.6
 * (32 %), 100 → 5 (10 %), 10,000 → 50 (1 %), 6 × 10¹⁰ → 1.2 × 10⁵
 * (0.0004 %). 6 × 10¹⁰ carbon-14 atoms per gram of living carbon, as in the
 * carbon-dating case. Half-lives: carbon-14 5730 years, iodine-131 about
 * 8 days, uranium-238 about 4.5 billion years. 3 × 5730 = 17,190 years.
 * 50,000 years: 2^(−8.73) = 0.24 % left.
 */

type Entities = Record<string, Entity>;

const HALF = 5730;

function lifetimes(seed: number, n = 100): number[] {
	let a = seed >>> 0;
	const rnd = () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	return Array.from({ length: n }, () => -Math.log2(1 - rnd()));
}

const RUN_A = lifetimes(73);
const RUN_B = lifetimes(72);

function atoms(x: number, y: number, cell: number, life: number[], t: number) {
	const alive: number[] = [];
	const regions: GridRegion[] = [];
	life.forEach((L, i) => {
		if (L > t) alive.push(i);
		else
			regions.push({
				r0: Math.floor(i / 10),
				c0: i % 10,
				r1: Math.floor(i / 10) + 1,
				c1: (i % 10) + 1,
				tone: 'blue'
			});
	});
	return {
		entity: grid(x, y, 10, 10, { cell, dots: true, tone: 'accent', shaded: alive, regions }),
		left: alive.length
	};
}

// ── Steps 1, 2, 8: the curve ────────────────────────────────────────────────
const F: Frame = { x: 100, y: 60, w: 400, h: 290, xmin: 0, xmax: 6, ymin: 0, ymax: 100 };
const halving = (t: number) => 100 * Math.pow(2, -t);
const straight = (t: number) => Math.max(0, 100 - 50 * t);

function curveAxes(): Entities {
	return { ax: axes(F, { xstep: 1, ystep: 25, xlabel: 'half-lives', ylabel: '% left' }) };
}

function myth(): Entities {
	return {
		...curveAxes(),
		c: plot(F, sample(F, straight, 61), { tone: 'unknown', width: 3, dashed: true }),
		tag: card(650, 70, 'common idea', { w: 170, h: 36, tone: 'unknown', size: 16 }),
		m1: text(650, 140, '1 half-life: half gone', { size: 17, tone: 'unknown' }),
		m2: text(650, 180, '2 half-lives: all gone', { size: 17, tone: 'unknown' }),
		eg: text(650, 260, 'carbon-14: half-life 5730 years', { size: 16, w: 250 }),
		q: text(650, 330, 'All gone after 11,460 years?', { size: 18, tone: 'unknown', w: 250 })
	};
}

function idea(): Entities {
	const dots = [1, 2, 3, 4].map((n) => [n, halving(n)] as const);
	const out: Entities = {
		...curveAxes(),
		c: plot(F, sample(F, halving, 61), { tone: 'accent', width: 3 })
	};
	const lab = ['1/2', '1/4', '1/8', '1/16'];
	dots.forEach(([n, v], i) => {
		out[`d${i}`] = point(F, n, v, { tone: 'accent', label: lab[i], labelPos: 'ne' });
	});
	out.r1 = text(650, 140, 'each half-life halves', { size: 17, tone: 'result' });
	out.r2 = text(650, 175, 'what is left', { size: 17, tone: 'result' });
	out.r3 = text(650, 240, '100 → 50 → 25 → 12.5 → …', { size: 17 });
	out.r4 = text(650, 300, 'after 2 half-lives:', { size: 16, bold: false });
	out.r5 = text(650, 330, 'a quarter is still there', { size: 17, tone: 'accent' });
	return out;
}

// ── Step 3: watch 100 atoms ─────────────────────────────────────────────────
function watch(raw: number) {
	const n = Math.min(6, Math.max(0, Math.round(raw)));
	const { entity, left } = atoms(60, 50, 28, RUN_A, n);
	const ideal = 100 / Math.pow(2, n);
	const e: Entities = {
		g: entity,
		k1: text(60, 365, '● carbon-14', { size: 15, anchor: 'start', tone: 'accent' }),
		k2: text(60, 395, '● decayed: now nitrogen-14', { size: 15, anchor: 'start', tone: 'blue' }),
		info: panel(
			400,
			60,
			370,
			[
				`half-lives gone by: ${n}`,
				`time: ${(n * HALF).toLocaleString('en-US')} years`,
				`halving rule: $100 \\div 2^{${n}}$ = ${ideal % 1 === 0 ? ideal : ideal.toFixed(2).replace(/0$/, '')}`,
				`atoms left in this sample: ${left}`
			],
			{ title: '100 carbon-14 atoms', size: 16, lineH: 46, highlight: 3 }
		),
		note: text(585, 330, 'close to the rule, not exact', { size: 16, tone: 'muted', bold: false })
	};
	return { scene: { entities: e } };
}

// ── Step 4: two samples, one half-life ──────────────────────────────────────
function twoRuns(): Entities {
	const a = atoms(70, 60, 24, RUN_A, 1);
	const b = atoms(490, 60, 24, RUN_B, 1);
	return {
		g: a.entity,
		g2: b.entity,
		ta: text(190, 330, `sample A: ${a.left} left`, { size: 18 }),
		tb: text(610, 330, `sample B: ${b.left} left`, { size: 18 }),
		same: text(400, 175, 'same', { size: 16, tone: 'muted' }),
		same2: text(400, 200, 'rule', { size: 16, tone: 'muted' }),
		r: text(400, 380, 'each atom: a 50 % chance per half-life, like a coin toss', {
			size: 17,
			tone: 'result'
		}),
		r2: text(400, 412, 'which ones go, and exactly how many, is down to chance', {
			size: 16,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 5: big numbers make it exact ───────────────────────────────────────
function bigNumbers(): Entities {
	return {
		h: text(400, 45, 'left after one half-life, and its typical scatter', { size: 18 }),
		tab: table(
			110,
			75,
			[
				['atoms at the start', 'left after one half-life', 'scatter'],
				['10', '5 ± 1.6', '± 32 %'],
				['100', '50 ± 5', '± 10 %'],
				['10 000', '5000 ± 50', '± 1 %'],
				['$6 \\times 10^{10}$', '$3 \\times 10^{10}$ ± 120 000', '± 0.0004 %']
			],
			{ colW: [180, 260, 140], rowH: 50, size: 16 }
		),
		g1: text(
			400,
			360,
			'$6 \\times 10^{10}$: the carbon-14 atoms in 1 g of carbon from a living thing',
			{
				size: 16,
				tone: 'muted',
				bold: false,
				w: 740
			}
		),
		g2: text(400, 405, 'with that many atoms, the halving rule is as good as exact', {
			size: 18,
			tone: 'result'
		})
	};
}

// ── Step 6: carbon dating ───────────────────────────────────────────────────
const D: Frame = { x: 100, y: 50, w: 380, h: 260, xmin: 0, xmax: 30000, ymin: 0, ymax: 1 };

function dating(): Entities {
	return {
		ax: axes(D, { xstep: HALF, ystep: 0.25, xlabel: 'years', ylabel: 'share left' }),
		c: plot(
			D,
			sample(D, (t) => Math.pow(2, -t / HALF), 61),
			{ tone: 'accent', width: 3 }
		),
		d0: point(D, HALF, 0.5, { tone: 'accent', label: '1/2', labelPos: 'ne' }),
		d1: point(D, 2 * HALF, 0.25, { tone: 'accent', label: '1/4', labelPos: 'ne' }),
		d2: point(D, 3 * HALF, 0.125, {
			tone: 'result',
			label: 'bone: 1/8',
			labelPos: 'ne',
			guides: true
		}),
		tab: table(
			505,
			60,
			[
				['isotope', 'half-life'],
				['carbon-14', '5730 years'],
				['iodine-131', 'about 8 days'],
				['uranium-238', '4.5 billion years']
			],
			{ colW: [115, 155], rowH: 40, size: 15 }
		),
		b1: text(400, 375, 'a bone with 1/8 of living carbon-14: 3 × 5730 = 17,190 years old', {
			size: 17,
			tone: 'result',
			w: 740
		}),
		b2: text(400, 412, 'after about 50,000 years only 0.24 % is left: too little to date well', {
			size: 15,
			tone: 'muted',
			bold: false,
			w: 740
		})
	};
}

// ── Step 7: myth versus reality ─────────────────────────────────────────────
function versus(): Entities {
	const rows: [string, string][] = [
		['all gone after 2 half-lives', '1/4 left after 2, 1/8 after 3, …'],
		['each atom lasts one half-life', 'each decays at a random moment'],
		['an old atom is “due” to decay', 'no memory: always 50 % per half-life'],
		['heat would speed it up', 'heat and chemistry barely affect it']
	];
	const out: Entities = {
		hm: text(200, 45, 'common idea', { size: 18, tone: 'unknown' }),
		hr: text(580, 45, 'what physicists and chemists mean', { size: 18, tone: 'result' })
	};
	rows.forEach(([m, r], i) => {
		const y = 110 + i * 85;
		out[`m${i}`] = card(200, y, m, { w: 300, h: 60, tone: 'unknown', size: 16, crossed: true });
		out[`ar${i}`] = segment(365, y, 405, y, { width: 2.5, arrow: 'end' });
		out[`r${i}`] = card(580, y, r, { w: 320, h: 60, tone: 'result', size: 16 });
	});
	return out;
}

function recap(): Entities {
	const out = idea();
	out.c2 = plot(F, sample(F, straight, 61), { tone: 'unknown', width: 2, dashed: true });
	out.r4 = text(650, 300, 'not the dashed line:', { size: 16, bold: false });
	out.r5 = text(650, 330, 'never “all gone” in two', { size: 17, tone: 'accent' });
	return out;
}

const idea_: CaseStudyInput = {
	category: 'ideas',
	uses: ['isotopes', 'radioactivity', 'nuclear-half-life'],
	lesson: {
		id: 'half-life',
		title: 'Half-life: never all gone in two',
		summary:
			'After two half-lives, a radioactive sample is not gone: a quarter is still there. Watch 100 atoms decay at random and see where the rule comes from.',
		level: 'advanced',
		minutes: 6,
		requires: [],
		version: 1,
		goals: [
			{ text: 'Use the halving rule: 1/2, 1/4, 1/8 left after 1, 2, 3 half-lives', step: 2 },
			{ text: 'See that each nucleus decays at a random moment', step: 4 },
			{ text: 'Explain why the rule is exact only for huge numbers of atoms', step: 5 },
			{ text: 'Date a bone from the carbon-14 left in it', step: 6 }
		],
		metrics: [],
		steps: [
			{
				short: 'The usual picture',
				chapter: 'problem',
				title: 'What most people think a half-life is',
				body: [
					'Radioactive atoms change into other atoms over time. Carbon-14, found in every living thing, has a <b>half-life</b> of 5730 years.',
					'Many people read “half-life” as half of a lifetime: half the sample goes in the first 5730 years, the other half in the next 5730, and after two half-lives it is all gone. The dashed line shows that picture.'
				],
				changes: ['+ graph of the amount left', '+ the common idea, as a dashed line'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'What a half-life really is',
				body: [
					'<b>In each half-life, half of whatever is left decays, so you have 1/2, then 1/4, then 1/8 of the start, and so on.</b>',
					'The second half-life does not finish the job; it halves the half that remained. The curve gets ever closer to zero but, for a big sample, takes a very long time to get there.'
				],
				changes: ['~ the straight line bends into a halving curve', '+ 1/2, 1/4, 1/8, 1/16 marked'],
				scene: { entities: idea() }
			},
			{
				short: 'Watch 100 atoms',
				chapter: 'explore',
				title: 'Watch 100 atoms decay',
				body: [
					'Here are 100 carbon-14 atoms. Move the slider one half-life at a time. Each atom that decays changes colour: it has become nitrogen-14.',
					'Count what is left and compare it with the halving rule. It is <b>close, but not exact</b>. Why not?'
				],
				changes: ['− the graph', '+ 100 atoms', '+ half-lives slider and counts'],
				interact: {
					kind: 'slider',
					controls: [{ key: 'n', label: 'Half-lives gone by', min: 0, max: 6, step: 1, value: 1 }]
				},
				scene: watch(1).scene,
				live: (vars) => watch(Number(vars.n))
			},
			{
				short: 'A game of chance',
				chapter: 'derive',
				title: 'Each atom decays at random',
				body: [
					'No one can say when a particular nucleus will decay. In each half-life, each one has a <b>50 % chance</b>, like tossing a coin, and the coin has no memory: an atom that has lasted 10,000 years has the same chance as a new one.',
					'So two samples of 100 lose about half each, but different atoms, and not exactly 50. The half-life is a rule about large numbers of atoms, not a timer inside each one.'
				],
				changes: ['~ one sample becomes two', '+ the count of each after one half-life'],
				scene: { entities: twoRuns() }
			},
			{
				short: 'Big numbers',
				chapter: 'explore',
				title: 'Why the rule works so well',
				body: [
					'The more atoms, the smaller the scatter compared with the total. Ten atoms after one half-life might leave 3 or 7; a hundred, roughly 45 to 55.',
					'Real samples hold billions upon billions of atoms. One gram of carbon from a living thing holds about $6 \\times 10^{10}$ carbon-14 atoms, so after one half-life the number left is typically within about <b>0.0004 %</b> of exactly half.'
				],
				changes: ['− the atoms', '+ table: sample size and scatter'],
				scene: { entities: bigNumbers() }
			},
			{
				short: 'Carbon dating',
				chapter: 'explore',
				title: 'Where you meet it: dating a bone',
				body: [
					'Living things keep taking in carbon-14: plants from carbon dioxide in the air, animals with their food. After death, no more comes in, and what is there halves every 5730 years.',
					'A bone with 1/8 of the carbon-14 of living things has gone through three half-lives: $3 \\times 5730 = 17\\,190$ years. Other isotopes tick at very different rates, from about 8 days for iodine-131, used in medicine, to 4.5 billion years for uranium-238.'
				],
				changes: ['− the table', '+ the carbon-14 curve in years', '+ a table of half-lives'],
				scene: { entities: dating() }
			},
			{
				short: 'What it isn’t',
				chapter: 'insight',
				title: 'What half-life does not say',
				body: [
					'Two half-lives leave a quarter, not nothing. And a half-life is not how long each atom lives: some decay in the first second, some last many half-lives.',
					'Nor does an atom get “due”. Its chance of decaying in the next half-life is always 50 %, however long it has waited.'
				],
				callout: {
					kind: 'warn',
					text: 'Half-life is not half a lifetime. Heating, squeezing or reacting the atoms barely changes it, which is why it works as a clock.'
				},
				changes: [
					'− the dating graph',
					'+ four common ideas, crossed out',
					'+ what scientists mean'
				],
				scene: { entities: versus() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Each half-life halves what is left: 1/2, 1/4, 1/8, …</li><li>After two half-lives, a quarter is still there.</li><li>Each nucleus decays at a random moment, with no memory.</li><li>With huge numbers of atoms the rule is as good as exact, so it can date bones and rocks.</li></ul>'
				],
				changes: ['− the comparison', '+ the halving curve beside the common idea'],
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A sample holds 80 g of a radioactive isotope. How much of that isotope is left after two half-lives?',
				choices: [
					{ text: '0 g' },
					{ text: '20 g', correct: true },
					{ text: '40 g' },
					{ text: '10 g' }
				],
				explain: 'Each half-life halves what is left: 80 g → 40 g → 20 g.'
			},
			{
				kind: 'choice',
				question:
					'One carbon-14 atom has already lasted 10,000 years. What is its chance of decaying in the next 5730 years?',
				choices: [
					{ text: 'More than 50 %, because it is overdue' },
					{ text: 'Less than 50 %, because it has proved to be a long-lived one' },
					{ text: '50 %, the same as any carbon-14 atom', correct: true }
				],
				explain:
					'Decay has no memory: every carbon-14 nucleus has the same 50 % chance per half-life, whatever its age.'
			},
			{
				kind: 'choice',
				question: 'A sample has only 10 radioactive atoms. After one half-life, how many are left?',
				choices: [
					{ text: 'Probably about 5, but it could easily be 3 or 7', correct: true },
					{ text: 'Exactly 5' },
					{ text: 'None' }
				],
				explain:
					'Each atom decays at random, so the halving rule is only exact on average; with few atoms the scatter is large.'
			}
		]
	}
};

export default idea_;
