import type { Entity, Tone } from '@dfs/engine';
import { chart, circle, dot, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the Hardy–Weinberg principle.
 * Uses inheritance-basics (dominant and recessive alleles), how-species-form
 * (gene pools, Hardy–Weinberg, the forces that change it) and
 * genetic-disorders (cystic fibrosis, Huntington's disease).
 *
 * Facts:
 * - 1908: G. H. Hardy (letter in Science) and Wilhelm Weinberg showed it
 *   independently. Hardy answered a question passed on by Reginald Punnett:
 *   why does a dominant trait such as brachydactyly (short fingers) not
 *   spread until 3 in 4 people have it (Udny Yule's objection)?
 * - p + q = 1; p² + 2pq + q² = 1; A in the next generation = p² + pq = p.
 * - Conditions: no selection, mutation, migration (gene flow), genetic drift
 *   (very large population) or non-random mating.
 * - q = 0.1: aa 1 %, Aa 18 %; copies of a: 18 in carriers, 2 in aa, so 90 %
 *   of a alleles are in carriers.
 * - Cystic fibrosis (autosomal recessive): roughly 1 in 2,500 to 3,500
 *   births in people of northern European ancestry; carriers about 1 in 25.
 *   With 1 in 2,500: q = 1/50 = 0.02, 2pq = 2 × 0.98 × 0.02 = 0.0392 ≈ 1 in
 *   25.5; 0.0392 / 0.0004 = 98, about 100 carriers per affected baby.
 * - Huntington's disease: autosomal dominant, affects about 5–10 in 100,000
 *   people of European ancestry, so its allele is far below 1 %.
 * - ABO: the O allele (i) is recessive to Iᴬ and Iᴮ, yet it is the most
 *   common ABO allele in most populations. India: about 37 % of blood donors
 *   are group O in large surveys (e.g. Agrawal et al. 2014, about 37 %), so
 *   q(O) ≈ √0.37 ≈ 0.61 if Hardy–Weinberg holds.
 * Step 1's chart is labelled as the common (wrong) idea.
 * Built from generic shapes: gene-pool jars and alleles, the area square,
 * the allele bars, the people grids and the "common idea" tag.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 100) / 100;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const A_TONE: Tone = 'blue';
const a_TONE: Tone = 'given';

function tag(p: string, x: number, y: number, label = 'common idea'): Entities {
	const w = label.length * 9 + 28;
	return {
		[`${p}b`]: rect(x - w / 2, y - 15, w, 30, { tone: 'error', fill: 0.12, width: 1.5 }),
		[`${p}t`]: T(x, y, label, 15, { tone: 'error' })
	};
}

// ── Step 1: the popular picture ────────────────────────────────────────────
function myth(): Entities {
	return {
		c: chart(
			100,
			90,
			360,
			260,
			['1', '2', '3', '4', '5'],
			[
				[50, 62, 75, 88, 100],
				[50, 38, 25, 12, 0]
			],
			{
				max: 100,
				ticks: 25,
				tones: [A_TONE, a_TONE],
				legend: ['A (dominant)', 'a (recessive)'],
				gap: 0.25
			}
		),
		cx: T(280, 385, 'generation', 15, { tone: 'muted' }),
		yl: T(100, 32, '% of alleles in the gene pool', 15, { tone: 'muted', anchor: 'start' }),
		...tag('tg', 620, 110),
		m1: T(620, 180, 'dominant A', 18, { tone: A_TONE }),
		m1b: T(620, 206, '“wins” and spreads', 17),
		m2: T(620, 270, 'recessive a', 18, { tone: a_TONE }),
		m2b: T(620, 296, 'fades away', 17)
	};
}

// ── Steps 2 and 8: gene-pool jars ──────────────────────────────────────────
const SMALL_A = [1, 5, 8]; // which of the 10 balls are a (30 %)
function jars(): Entities {
	const out: Entities = {};
	[150, 400, 650].forEach((x, j) => {
		out[`j${j}`] = polygon([x - 75, 110, x - 75, 300, x + 75, 300, x + 75, 110], {
			open: true,
			tone: 'muted',
			width: 3
		});
		for (let i = 0; i < 10; i++) {
			const col = i % 3;
			const row = Math.floor(i / 3);
			const bx = i === 9 ? x : x - 42 + col * 42;
			const by = 278 - row * 40;
			const small = SMALL_A.includes(i);
			const tone = small ? a_TONE : A_TONE;
			out[`b${j}_${i}`] = circle(bx, by, 16, { tone });
			out[`l${j}_${i}`] = T(bx, by, small ? 'a' : 'A', 15, { tone });
		}
		out[`c${j}`] = T(x, 330, `generation ${j + 1}`, 16);
		out[`d${j}`] = T(x, 356, '7 A : 3 a', 16, { tone: 'muted', bold: false });
	});
	out.x1 = segment(232, 205, 318, 205, { arrow: 'end', width: 2.5 });
	out.x2 = segment(482, 205, 568, 205, { arrow: 'end', width: 2.5 });
	out.cap = T(400, 55, 'random mating, nothing else acting', 17, { tone: 'muted' });
	out.res = T(400, 405, 'the mix stays at 70 % A, 30 % a', 18, { tone: 'result' });
	return out;
}

// ── Steps 3–4: the area square ─────────────────────────────────────────────
const X0 = 70;
const Y0 = 110;
const S = 250;
const pct = (v: number) => `${Math.round(v * 1000) / 1000}`;
function square(p: number, bars: boolean) {
	const q = R(1 - p);
	const a = R(p * S);
	const big = (v: number) => (v >= 0.25 ? 18 : 14);
	const out: Entities = {
		AA: rect(X0, Y0, a, a, { tone: A_TONE, fill: 0.4, width: 1.5 }),
		Aa1: rect(X0 + a, Y0, S - a, a, { tone: 'teal', fill: 0.3, width: 1.5 }),
		Aa2: rect(X0, Y0 + a, a, S - a, { tone: 'teal', fill: 0.3, width: 1.5 }),
		aa: rect(X0 + a, Y0 + a, S - a, S - a, { tone: a_TONE, fill: 0.5, width: 1.5 }),
		tA: T(R(X0 + a / 2), Y0 - 20, `A ${p}`, 15, { tone: A_TONE }),
		ta: T(R(X0 + a + (S - a) / 2), Y0 - 44, `a ${q}`, 15, { tone: a_TONE }),
		sA: T(X0 - 26, R(Y0 + a / 2), 'A', 16, { tone: A_TONE }),
		sa: T(X0 - 26, R(Y0 + a + (S - a) / 2), 'a', 16, { tone: a_TONE }),
		gA: T(R(X0 + a / 2), R(Y0 + a / 2), 'AA', big(p)),
		ga: T(R(X0 + a + (S - a) / 2), R(Y0 + a + (S - a) / 2), 'aa', big(q)),
		eg: T(X0 + S / 2, Y0 + S + 30, 'sperm along the top, eggs down the side', 14, {
			tone: 'muted',
			bold: false
		}),
		pn: panel(
			380,
			60,
			390,
			[
				`AA: $p^2 = ${pct(p * p)}$`,
				`Aa: $2pq = ${pct(2 * p * q)}$`,
				`aa: $q^2 = ${pct(q * q)}$`,
				`next generation’s A: $p^2 + pq = ${pct(p * p + p * q)}$`
			],
			{ title: `Random mating, p = ${p}`, size: 17, highlight: 3 }
		)
	};
	if (bars)
		[0, 1, 2].forEach((g) => {
			const y = 275 + g * 46;
			const w = 300;
			out[`gl${g}`] = T(450, y + 14, `gen ${g + 1}`, 15, { anchor: 'end' });
			out[`gA${g}`] = rect(460, y, R(w * p), 28, { tone: A_TONE, fill: 0.5, width: 1.5 });
			out[`ga${g}`] = rect(R(460 + w * p), y, R(w * q), 28, {
				tone: a_TONE,
				fill: 0.5,
				width: 1.5
			});
		});
	return { scene: { entities: out }, metrics: { p: `${p}`, q: `${q}` } };
}
const clampP = (v: unknown) => {
	const n = Number(v);
	return Number.isFinite(n) ? Math.max(0.05, Math.min(0.95, Math.round(n * 20) / 20)) : 0.7;
};

// ── Step 5: hidden in carriers ─────────────────────────────────────────────
function carriers(): Entities {
	const out: Entities = {};
	// 100 people for q = 0.1: 1 aa, 18 Aa, 81 AA, spread through the grid
	const rank = Array.from({ length: 100 }, (_, i) => i).sort(
		(u, v) => ((u * 37) % 100) - ((v * 37) % 100)
	);
	const kind = new Map<number, Tone>();
	rank.forEach((i, r) => kind.set(i, r === 0 ? a_TONE : r <= 18 ? 'teal' : A_TONE));
	for (let i = 0; i < 100; i++) {
		const x = 70 + (i % 10) * 30;
		const y = 75 + Math.floor(i / 10) * 30;
		const tone = kind.get(i)!;
		out[`p${i}`] = dot(x, y, {
			r: tone === A_TONE ? 8 : 10,
			tone,
			alpha: tone === A_TONE ? 0.45 : 1
		});
	}
	out.k1 = dot(70, 395, { r: 8, tone: A_TONE, alpha: 0.45 });
	out.k1l = T(84, 395, 'AA', 15, { anchor: 'start' });
	out.k2 = dot(140, 395, { r: 10, tone: 'teal' });
	out.k2l = T(156, 395, 'Aa carrier', 15, { anchor: 'start' });
	out.k3 = dot(270, 395, { r: 10, tone: a_TONE });
	out.k3l = T(286, 395, 'aa', 15, { anchor: 'start' });
	out.pn = panel(
		400,
		60,
		370,
		[
			'aa (shows the trait): $q^2$ = 1 in 100',
			'Aa carriers: $2pq$ = 18 in 100',
			'copies of a: 18 in carriers, 2 in aa',
			'9 in 10 copies of a are hidden'
		],
		{ title: 'If q = 0.1 (1 allele in 10 is a)', size: 16, highlight: 3 }
	);
	out.note = T(585, 300, 'selection against aa cannot see them', 16, { tone: 'accent' });
	out.note2 = T(585, 326, 'so recessive alleles linger', 16, { tone: 'accent' });
	return out;
}

// ── Step 6: cystic fibrosis ────────────────────────────────────────────────
function cf(): Entities {
	const out: Entities = {
		pn: panel(
			40,
			60,
			400,
			[
				'babies with CF: about 1 in 2,500 $= q^2$',
				'$q = \\sqrt{1/2500} = 1/50 = 0.02$',
				'carriers: $2pq \\approx 2 \\times 0.98 \\times 0.02 \\approx 0.04$',
				'about 1 in 25 people is a carrier'
			],
			{ title: 'Cystic fibrosis, roughly', size: 16, highlight: 3 }
		),
		gl: T(610, 70, '25 people', 16),
		cl: T(610, 300, 'about 1 in 25 carries it', 16, { tone: 'teal' }),
		ratio: T(400, 370, 'about 100 carriers for every baby with CF', 18, { tone: 'accent' }),
		use: T(400, 405, 'genetic counsellors use this sum to estimate carrier risk', 15, {
			tone: 'muted',
			bold: false
		})
	};
	for (let i = 0; i < 25; i++) {
		const x = 530 + (i % 5) * 40;
		const y = 110 + Math.floor(i / 5) * 40;
		out[`p${i}`] = dot(x, y, {
			r: i === 12 ? 12 : 10,
			tone: i === 12 ? 'teal' : A_TONE,
			alpha: i === 12 ? 1 : 0.45
		});
	}
	return out;
}

// ── Step 7: dominant is not the same as common ─────────────────────────────
function notSaid(): Entities {
	const W = 640;
	return {
		h1: T(80, 70, 'Huntington’s disease allele: dominant', 16, { anchor: 'start' }),
		f1: rect(80, 90, W, 30, { tone: 'muted', fill: 0.05, width: 1.5 }),
		v1: rect(80, 90, 4, 30, { tone: 'error', fill: 0.8, width: 1 }),
		v1l: T(100, 105, 'far below 1 % of alleles', 15, { anchor: 'start', tone: 'error' }),
		h2: T(80, 160, 'blood group O allele: recessive', 16, { anchor: 'start' }),
		f2: rect(80, 180, W, 30, { tone: 'muted', fill: 0.05, width: 1.5 }),
		v2: rect(80, 180, R(W * 0.61), 30, { tone: A_TONE, fill: 0.5, width: 1.5 }),
		v2l: T(R(80 + W * 0.61) + 14, 195, 'about 6 in 10 in India', 15, {
			anchor: 'start',
			tone: A_TONE
		}),
		no: panel(
			80,
			250,
			W,
			[
				'dominant alleles spread; recessive ones die out',
				'populations never change (it is only a baseline)',
				'3 : 1 holds for a population (it is for $Aa \\times Aa$ parents)'
			],
			{ title: 'Hardy–Weinberg does NOT say', size: 16 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['inheritance-basics', 'how-species-form', 'genetic-disorders'],
	lesson: {
		id: 'hardy-weinberg',
		title: 'Hardy–Weinberg: dominant doesn’t mean winning',
		summary:
			'Surely dominant genes take over and recessive ones die out? In 1908 a mathematician showed why they don’t, and why a rare recessive allele can hide in 1 person in 25.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'State the Hardy–Weinberg principle in one sentence', step: 2 },
			{ text: 'Use $p^2 + 2pq + q^2 = 1$', step: 3 },
			{ text: 'See why recessive alleles hide in carriers', step: 5 },
			{ text: 'Estimate a carrier rate from a disease rate', step: 6 }
		],
		metrics: [
			{ key: 'p', label: 'A (p)' },
			{ key: 'q', label: 'a (q)' }
		],
		steps: [
			{
				short: 'Dominant wins?',
				chapter: 'problem',
				title: 'Do dominant alleles take over?',
				body: [
					'A gene comes in versions called <b>alleles</b>. A dominant allele (A) shows even when you carry one copy; a recessive one (a) shows only with two. Many people assume that dominant alleles therefore spread, and recessive ones slowly vanish.',
					'In 1908 the geneticist Reginald Punnett met exactly this objection: if short fingers (brachydactyly) are dominant, why don’t 3 in 4 people end up with them? He took the question to the mathematician G. H. Hardy.'
				],
				changes: ['+ the common idea: A rises to 100 %, a falls to 0'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Nothing changes unless something acts',
				body: [
					'<b>Hardy–Weinberg: if nothing acts on a gene, the share of each allele in a population stays the same, generation after generation, whether the allele is dominant or recessive.</b>',
					'Hardy, and the doctor Wilhelm Weinberg independently, showed this in 1908. “Nothing acts” means no selection, no mutation, no migration, no chance drift (a very large population) and random mating. Dominance only decides which trait shows; it does not make an allele spread.'
				],
				callout: {
					kind: 'insight',
					text: 'Think of the gene pool as a jar of alleles. Mating draws pairs from the jar; it does not change what is in it.'
				},
				changes: ['− the chart', '+ three gene-pool jars, each 7 A : 3 a'],
				metrics: { p: '0.7', q: '0.3' },
				scene: { entities: jars() }
			},
			{
				short: 'One generation',
				chapter: 'derive',
				title: 'Shuffle the jar once',
				body: [
					'Call the share of A <b>p</b> and the share of a <b>q</b>, so $p + q = 1$. Pair alleles at random: AA turns up with chance $p^2$, Aa with $2pq$ (A from either parent), aa with $q^2$. Together $p^2 + 2pq + q^2 = 1$.',
					'With $p = 0.7$: 49 % AA, 42 % Aa, 9 % aa. Count the A alleles back: all of the AA plus half of the Aa, $0.49 + 0.21 = 0.7$. <b>Exactly where it started.</b>'
				],
				changes: ['− the jars', '+ the area square for p = 0.7', '+ the working'],
				metrics: { p: '0.7', q: '0.3' },
				scene: square(0.7, false).scene
			},
			{
				short: 'Try any p',
				chapter: 'explore',
				title: 'Any starting mix stays put',
				body: [
					'Drag <b>p</b>. The square reshapes, but the next generation’s A always comes back to p, so the bars for generations 1, 2 and 3 stay the same length.',
					'That holds for a rare dominant allele (small p) just as well as for a common one. In algebra: $p^2 + pq = p(p + q) = p$.'
				],
				changes: ['+ slider: p', '+ allele bars for three generations'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'p', label: 'Share of A (p)', min: 0.05, max: 0.95, step: 0.05, value: 0.7 }
					]
				},
				metrics: square(0.7, true).metrics,
				scene: square(0.7, true).scene,
				live: (v) => square(clampP(v.p), true)
			},
			{
				short: 'Hidden in carriers',
				chapter: 'explore',
				title: 'Where recessive alleles hide',
				body: [
					'Take a rarer allele: $q = 0.1$. Then only $q^2$ = 1 person in 100 is aa and shows the trait, but $2pq$ = 18 in 100 are <b>carriers</b> (Aa) who look the same as AA.',
					'Of the 20 copies of a in these 100 people, 18 sit in carriers. When an allele is rare, <b>most of its copies are hidden</b>, which is why even selection against a recessive trait removes the allele only slowly.'
				],
				changes: ['− the square and bars', '+ 100 people: 81 AA, 18 Aa, 1 aa'],
				metrics: { p: '0.9', q: '0.1' },
				scene: { entities: carriers() }
			},
			{
				short: 'Carrier risk',
				chapter: 'insight',
				title: 'Where you meet it: carrier screening',
				body: [
					'Cystic fibrosis is a recessive condition. Among people of northern European ancestry, roughly 1 baby in 2,500 to 3,500 is born with it. Take 1 in 2,500 as $q^2$: then $q = 1/50$, and carriers are $2pq \\approx$ <b>1 in 25</b>.',
					'So for every baby born with it there are about 100 healthy carriers. Measured carrier rates are close to this, and genetic counsellors use the same sum to estimate risk.'
				],
				changes: ['− the 100 people', '+ the cystic fibrosis working', '+ 25 people, one carrier'],
				metrics: { p: '0.98', q: '0.02' },
				scene: { entities: cf() }
			},
			{
				short: 'Not what it says',
				chapter: 'insight',
				title: 'What Hardy–Weinberg does NOT say',
				body: [
					'Dominant does not mean common. The allele for Huntington’s disease is dominant and rare. The allele for blood group O is recessive, yet it is the most common ABO allele in most populations: in India about 37 % of people are group O, so roughly $\\sqrt{0.37} \\approx 0.6$ of ABO alleles are O.',
					'Nor does Hardy–Weinberg claim that real populations never change. It is the <b>baseline</b>: when measured numbers drift away from $p^2 : 2pq : q^2$, or allele shares change, something (selection, migration, drift, mutation or mate choice) is acting. A change in allele shares is evolution.'
				],
				callout: {
					kind: 'warn',
					text: 'Not “dominant alleles spread and recessive ones disappear”: dominance decides what you see, not how common an allele becomes. And the 3 : 1 ratio is for the children of two Aa parents, not a target for a whole population.'
				},
				changes: [
					'− the cystic fibrosis working',
					'+ two alleles: dominant but rare, recessive but common',
					'+ what it does not say'
				],
				scene: { entities: notSaid() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li><b>Hardy–Weinberg</b>: with no selection, mutation, migration, drift or mate choice, allele shares stay the same every generation.</li><li>Random mating gives $p^2 + 2pq + q^2 = 1$, and the next generation’s A is $p^2 + pq = p$.</li><li>Dominant does not mean spreading: rare recessive alleles hide mostly in healthy carriers.</li><li>It is the baseline: a departure from it shows that something is acting, often evolution.</li></ul>'
				],
				changes: ['− the bars', '+ the gene-pool jars again'],
				metrics: { p: '0.7', q: '0.3' },
				scene: { entities: jars() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A dominant allele makes up 10 % of a large gene pool. If nothing acts on it (no selection, mutation, migration, drift or mate choice), what is it after 10 generations?',
				choices: [
					{ text: 'More than 10 %, because dominant alleles spread' },
					{ text: 'Still 10 %', correct: true },
					{ text: 'Less than 10 %, because it is rare' },
					{ text: '75 %, the 3 : 1 ratio' }
				],
				explain:
					'Random mating reshuffles alleles into pairs but does not change their shares; dominance only affects which trait shows.'
			},
			{
				kind: 'choice',
				question:
					'1 person in 10,000 has a recessive condition (aa). Roughly what share of people are carriers (Aa)?',
				choices: [
					{ text: '1 in 10,000' },
					{ text: '1 in 5,000' },
					{ text: 'About 1 in 50', correct: true },
					{ text: 'About 1 in 2' }
				],
				explain:
					'$q^2 = 1/10{,}000$ gives $q = 0.01$, so $2pq \\approx 2 \\times 0.99 \\times 0.01 \\approx 0.02$: about 1 in 50.'
			},
			{
				kind: 'choice',
				question:
					'In a large population, the genotype shares are far from $p^2 : 2pq : q^2$. What does this suggest?',
				choices: [
					{
						text: 'Something such as selection, migration, drift or mate choice is acting on that gene',
						correct: true
					},
					{ text: 'The dominant allele is taking over, as dominant alleles do' },
					{ text: 'The population has stopped evolving' }
				],
				explain:
					'Hardy–Weinberg is the no-change baseline; a clear departure from it points to a force at work, such as selection or non-random mating.'
			}
		]
	}
};

export default study;
