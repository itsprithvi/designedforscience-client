import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, plot, polygon, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 11, how-species-form.
 * Finch heads, gene-pool jars, the Hardy–Weinberg area square, selection
 * curves, islands and radiation fans are all built from generic shapes.
 * Facts: Darwin's finches, about 17–18 species from one ancestor (Campbell;
 * Lamichhaney et al. 2015). Large ground finch (Geospiza magnirostris), warbler
 * finch (Certhidea olivacea), common cactus finch (G. scandens), medium ground
 * finch (G. fortis). Peter and Rosemary Grant, Daphne Major: after the 1977
 * drought, finches with deeper beaks survived (large hard seeds) and the next
 * generation's average beak was deeper (Boag and Grant 1981). Curves in steps
 * 6–7 are schematic. Hardy–Weinberg: p + q = 1, p² + 2pq + q² = 1; Campbell's
 * five conditions; NCERT's five factors (gene migration, genetic drift,
 * mutation, genetic recombination, natural selection). Ellis–van Creveld
 * syndrome common among the Old Order Amish of Pennsylvania (founder effect).
 * Chromosomes: horse 2n = 64, donkey 2n = 62, mule 63 (usually sterile).
 * Stabilising selection: human birth weight; disruptive: black-bellied
 * seedcracker (Pyrenestes ostrinus) beak sizes. Australian marsupial
 * radiation (NCERT): kangaroo, koala, sugar glider, marsupial mole, numbat,
 * Tasmanian wolf (thylacine, last known one died 1936).
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 100) / 100;

function ell(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

// ── Step 1: finch heads ─────────────────────────────────────────────────────
type Beak = 'thick' | 'medium' | 'long' | 'thin';
const BEAKS: Record<Beak, number[]> = {
	thick: [28, -22, 88, 2, 28, 26],
	medium: [32, -12, 78, 2, 32, 14],
	long: [34, -8, 98, 4, 34, 8],
	thin: [36, -5, 90, 2, 36, 6]
};

function finch(p: string, x: number, y: number, beak: Beak): Entities {
	const b = BEAKS[beak];
	return {
		[`${p}h`]: circle(x, y, 40, { tone: 'given', filled: true }),
		[`${p}bk`]: polygon(
			b.map((v, i) => (i % 2 === 0 ? x + v : y + v)),
			{ tone: 'ink', fill: 0.75, width: 1.5 }
		),
		[`${p}e`]: circle(x + 12, y - 10, 5, { tone: 'ink', filled: true })
	};
}

function finches(): Entities {
	const f: [Beak, string, string, string][] = [
		['thick', 'large ground finch', 'cracks hard seeds', '$\\textit{Geospiza magnirostris}$'],
		['medium', 'medium ground finch', 'smaller seeds', '$\\textit{Geospiza fortis}$'],
		['long', 'cactus finch', 'probes cactus flowers', '$\\textit{Geospiza scandens}$'],
		['thin', 'warbler finch', 'picks insects', '$\\textit{Certhidea olivacea}$']
	];
	const out: Entities = {
		q: text(400, 360, 'One kind of finch arrived. Now there are about 18. How?', {
			size: 18,
			tone: 'unknown'
		})
	};
	f.forEach(([b, n, use, latin], i) => {
		const x = 90 + i * 185;
		Object.assign(out, finch(`f${i}`, x, 140, b));
		out[`n${i}`] = text(x + 30, 220, n, { size: 15 });
		out[`u${i}`] = text(x + 30, 246, use, { size: 15, bold: false });
		out[`l${i}`] = text(x + 30, 278, latin, { size: 14, bold: false, tone: 'muted' });
	});
	return out;
}

// ── Step 2: gene pool ───────────────────────────────────────────────────────
function genePool(): Entities {
	const out: Entities = {
		jar: polygon([80, 80, 80, 380, 380, 380, 380, 80], { open: true, tone: 'muted', width: 3 }),
		jt: text(230, 410, 'all the copies of one gene in a population', { size: 15, bold: false })
	};
	for (let i = 0; i < 50; i++) {
		const c = i % 10;
		const r = Math.floor(i / 10);
		const A = (i * 7) % 10 < 6;
		out[`g${i}`] = circle(110 + c * 27 + (r % 2) * 8, 170 + r * 40, 10, {
			tone: A ? 'blue' : 'given',
			filled: true
		});
	}
	out.a = text(590, 120, '30 copies of A (blue)', { size: 17, tone: 'blue' });
	out.b = text(590, 160, '20 copies of a (amber)', { size: 17, tone: 'given' });
	out.p = text(590, 240, '$p = 30/50 = 0.6$', { size: 20 });
	out.q2 = text(590, 290, '$q = 20/50 = 0.4$', { size: 20 });
	out.s = text(590, 350, '$p + q = 1$', { size: 20, tone: 'accent' });
	return out;
}

// ── Step 3: the Hardy–Weinberg square (slider) ──────────────────────────────
function hwSquare(pRaw: number) {
	const p = Math.min(0.9, Math.max(0.1, Math.round(pRaw * 10) / 10));
	const q = R(1 - p);
	const S = 300;
	const x0 = 70;
	const y0 = 70;
	const a = R(p * S);
	const pct = (v: number) => `${Math.round(v * 100)} %`;
	const out: Entities = {
		AA: rect(x0, y0, a, a, { tone: 'blue', fill: 0.45, width: 1.5 }),
		Aa1: rect(x0 + a, y0, S - a, a, { tone: 'teal', fill: 0.35, width: 1.5 }),
		Aa2: rect(x0, y0 + a, a, S - a, { tone: 'teal', fill: 0.35, width: 1.5 }),
		aa: rect(x0 + a, y0 + a, S - a, S - a, { tone: 'given', fill: 0.5, width: 1.5 }),
		tA: text(R(x0 + a / 2), 50, `A: ${p}`, { size: 16, tone: 'blue' }),
		ta: text(R(x0 + a + (S - a) / 2), 50, `a: ${q}`, { size: 16, tone: 'given' }),
		sA: text(R(x0 + a / 2), R(y0 + a / 2), 'AA', { size: p >= 0.3 ? 18 : 14 }),
		sa: text(R(x0 + a + (S - a) / 2), R(y0 + a + (S - a) / 2), 'aa', { size: q >= 0.3 ? 18 : 14 }),
		eggs: text(220, 400, 'sperm along the top, eggs down the side', {
			size: 15,
			bold: false,
			tone: 'muted'
		}),
		pn: panel(
			430,
			70,
			340,
			[
				`$p = ${p}$, $q = ${q}$`,
				`AA: $p^2$ = ${pct(p * p)}`,
				`Aa: $2pq$ = ${pct(2 * p * q)}`,
				`aa: $q^2$ = ${pct(q * q)}`,
				'$p^2 + 2pq + q^2 = 1$'
			],
			{ title: 'Random mating gives', size: 18, highlight: 4 }
		)
	};
	return { scene: { entities: out }, metrics: { p: String(p), q: String(q) } };
}

// ── Step 4: what disturbs the balance ───────────────────────────────────────
function disturbers(): Entities {
	const items: [string, string, number, number][] = [
		['mutation', 'new alleles appear', 130, 90],
		['gene flow', 'migrants bring alleles', 400, 60],
		['genetic drift', 'chance in small groups', 670, 90],
		['non-random mating', 'mates chosen by trait', 170, 340],
		['natural selection', 'some breed more', 630, 340]
	];
	const out: Entities = {
		c: rect(290, 175, 220, 90, { tone: 'result', fill: 0.15, width: 2 }),
		ct: text(400, 207, 'Hardy–Weinberg', { size: 18, tone: 'result' }),
		ct2: text(400, 235, 'equilibrium: no change', { size: 15, bold: false })
	};
	items.forEach(([a, b, x, y], i) => {
		out[`r${i}`] = rect(x - 105, y - 30, 210, 60, { tone: 'error', fill: 0.08, width: 1.5 });
		out[`a${i}`] = text(x, y - 9, a, { size: 16, tone: 'error' });
		out[`b${i}`] = text(x, y + 14, b, { size: 14, bold: false });
		const tx = x < 400 ? 290 : x > 400 ? 510 : 400;
		const ty = y < 220 ? 175 : 265;
		out[`x${i}`] = segment(x, y + (y < 220 ? 30 : -30), tx, ty, {
			arrow: 'end',
			tone: 'error',
			width: 1.5
		});
	});
	return out;
}

// ── Step 5: drift and founders ──────────────────────────────────────────────
function founders(): Entities {
	const out: Entities = {
		big: polygon(ell(200, 220, 160, 130), { tone: 'result', fill: 0.08, width: 2 }),
		bigT: text(200, 380, 'mainland: half blue, half amber', { size: 15, bold: false }),
		small: polygon(ell(620, 220, 90, 70), { tone: 'result', fill: 0.08, width: 2 }),
		smallT: text(620, 330, 'island founders: 4 blue, 1 amber', { size: 15, bold: false }),
		ar: segment(370, 220, 520, 220, { arrow: 'end', width: 2.5 }),
		art: text(445, 196, 'a few by chance', { size: 15 }),
		k: text(
			400,
			415,
			'founder effect: a new population starts from a small, unrepresentative sample',
			{ size: 15, tone: 'accent' }
		)
	};
	for (let i = 0; i < 30; i++) {
		const c = i % 6;
		const r = Math.floor(i / 6);
		out[`m${i}`] = circle(110 + c * 36, 150 + r * 34, 11, {
			tone: i % 2 === 0 ? 'blue' : 'given',
			filled: true
		});
	}
	[
		[590, 200, 'blue'],
		[625, 190, 'blue'],
		[660, 210, 'blue'],
		[600, 240, 'given'],
		[640, 245, 'blue']
	].forEach(([x, y, t], i) => {
		out[`s${i}`] = circle(x as number, y as number, 11, { tone: t as Tone, filled: true });
	});
	return out;
}

// ── Steps 6–7: selection curves ─────────────────────────────────────────────
const SF: Frame = { x: 80, y: 70, w: 420, h: 260, xmin: 0, xmax: 10, ymin: 0, ymax: 1 };
const gauss =
	(m: number, s: number, h = 1) =>
	(x: number) =>
		h * Math.exp(-((x - m) ** 2) / (2 * s * s));
const curve = (f: (x: number) => number) => {
	const out: number[] = [];
	for (let i = 0; i <= 50; i++) {
		const x = i / 5;
		out.push(x, R(f(x)));
	}
	return out;
};

function base(xl: string): Entities {
	return {
		bx: segment(SF.x, SF.y + SF.h, SF.x + SF.w + 10, SF.y + SF.h, { arrow: 'end', width: 2 }),
		by: segment(SF.x, SF.y + SF.h, SF.x, SF.y - 10, { arrow: 'end', width: 2 }),
		bxl: text(SF.x + SF.w / 2, SF.y + SF.h + 28, xl, { size: 15 }),
		byl: text(SF.x, SF.y - 26, 'number of birds', { size: 15, anchor: 'start' })
	};
}

function grants(): Entities {
	return {
		...base('beak depth (deeper →)'),
		before: plot(SF, curve(gauss(4.6, 1.4, 0.8)), { tone: 'muted', width: 2.5, dashed: true }),
		after: plot(SF, curve(gauss(5.6, 1.4, 0.8)), { tone: 'accent', width: 3 }),
		lb: text(620, 120, 'before the 1977 drought', { size: 15, tone: 'muted' }),
		la: text(620, 160, 'their young, after it', { size: 15, tone: 'accent' }),
		k: text(620, 230, 'small soft seeds ran out;', { size: 15, bold: false }),
		k2: text(620, 254, 'deep beaks cracked the hard ones', { size: 15, bold: false }),
		sc: text(620, 320, 'schematic curves', { size: 14, bold: false, tone: 'muted' })
	};
}

function selectionKind(kind: string) {
	const before = curve(gauss(5, 1.5, 0.75));
	let after: number[];
	let name: string;
	let ex: string;
	let ex2: string;
	if (kind === 'directional') {
		after = curve(gauss(6.5, 1.5, 0.75));
		name = 'directional';
		ex = 'one extreme favoured:';
		ex2 = 'finch beaks in a drought';
	} else if (kind === 'disruptive') {
		after = curve((x) => gauss(2.9, 0.9, 0.7)(x) + gauss(7.1, 0.9, 0.7)(x));
		name = 'disruptive';
		ex = 'both extremes favoured:';
		ex2 = 'seedcracker beaks, big or small';
	} else {
		after = curve(gauss(5, 0.9, 0.95));
		name = 'stabilising';
		ex = 'the middle favoured:';
		ex2 = 'human birth weight';
	}
	return {
		scene: {
			entities: {
				...base('trait, for example size'),
				before: plot(SF, before, { tone: 'muted', width: 2.5, dashed: true }),
				after: plot(SF, after, { tone: 'accent', width: 3 }),
				lb: text(640, 100, 'before (dashed)', { size: 15, tone: 'muted' }),
				la: text(640, 130, 'after selection', { size: 15, tone: 'accent' }),
				nm: text(640, 200, name, { size: 22, tone: 'accent' }),
				e1: text(640, 250, ex, { size: 15 }),
				e2: text(640, 276, ex2, { size: 15, bold: false })
			}
		},
		metrics: { p: '—', q: '—' }
	};
}

// ── Step 8: what is a species? ──────────────────────────────────────────────
function box(
	p: string,
	x: number,
	y: number,
	w: number,
	a: string,
	b: string,
	tone: Tone
): Entities {
	return {
		[`${p}r`]: rect(x - w / 2, y - 36, w, 72, { tone, fill: 0.12, width: 2 }),
		[`${p}a`]: text(x, y - 12, a, { size: 17 }),
		[`${p}b`]: text(x, y + 14, b, { size: 15, bold: false })
	};
}

function species(): Entities {
	return {
		...box('h', 150, 110, 220, 'horse', '64 chromosomes', 'given'),
		...box('d', 650, 110, 220, 'donkey', '62 chromosomes', 'muted'),
		...box('m', 400, 270, 260, 'mule', '63: usually sterile', 'error'),
		a1: segment(200, 150, 330, 230, { arrow: 'end', width: 2 }),
		a2: segment(600, 150, 470, 230, { arrow: 'end', width: 2 }),
		k: text(400, 370, 'unmatched chromosomes cannot pair to make eggs or sperm', {
			size: 15,
			bold: false
		}),
		k2: text(400, 405, 'so horses and donkeys stay separate species', { size: 16, tone: 'accent' })
	};
}

// ── Step 9: isolation ───────────────────────────────────────────────────────
function islands(): Entities {
	const out: Entities = {};
	const stages: [number, string, string][] = [
		[140, 'one population', 'interbreeding'],
		[400, 'split by sea', 'no gene flow'],
		[660, 'many generations later', 'cannot interbreed']
	];
	stages.forEach(([x, a, b], s) => {
		out[`sea${s}`] = rect(x - 120, 90, 240, 200, { tone: 'blue', fill: 0.08, width: 1.5 });
		if (s === 0)
			out[`L${s}`] = polygon(ell(x, 190, 90, 70), { tone: 'result', fill: 0.2, width: 2 });
		else {
			out[`L${s}`] = polygon(ell(x - 55, 190, 50, 60), { tone: 'result', fill: 0.2, width: 2 });
			out[`M${s}`] = polygon(ell(x + 60, 190, 45, 55), { tone: 'result', fill: 0.2, width: 2 });
		}
		for (let i = 0; i < 6; i++) {
			const left = s === 0 ? i < 6 : i < 3;
			const cx =
				s === 0 ? x - 45 + (i % 3) * 45 : left ? x - 75 + (i % 3) * 20 : x + 40 + (i % 3) * 20;
			const cy = s === 0 ? 170 + Math.floor(i / 3) * 40 : 175 + (i % 2) * 30;
			const tone: Tone = s === 2 && !left ? 'given' : 'blue';
			out[`d${s}_${i}`] = circle(cx, cy, 9, { tone, filled: true });
		}
		out[`a${s}`] = text(x, 320, a, { size: 16 });
		out[`b${s}`] = text(x, 346, b, { size: 15, bold: false });
	});
	out.k = text(400, 405, 'geographical isolation → different changes → reproductive isolation', {
		size: 16,
		tone: 'accent'
	});
	return out;
}

// ── Step 10: adaptive radiation ─────────────────────────────────────────────
function fan(
	p: string,
	cx: number,
	cy: number,
	tips: string[],
	root: string,
	tone: Tone
): Entities {
	const out: Entities = {
		[`${p}c`]: circle(cx, cy, 10, { tone, filled: true }),
		[`${p}ct`]: text(cx, cy + 30, root, { size: 15 })
	};
	tips.forEach((t, i) => {
		const a = Math.PI * (0.92 - (0.84 * i) / (tips.length - 1));
		const x = R(cx + 120 * Math.cos(a));
		const y = R(cy - 190 * Math.sin(a));
		out[`${p}l${i}`] = segment(cx, cy, x, y + 12, { tone, width: 2 });
		out[`${p}t${i}`] = text(x, y, t, { size: 15, bold: false });
	});
	return out;
}

function radiation(): Entities {
	return {
		...fan(
			'f',
			200,
			300,
			['seed-eaters', 'cactus finches', 'tree finches', 'warbler finch', 'woodpecker finch'],
			'one ancestral finch',
			'given'
		),
		...fan(
			'm',
			600,
			300,
			['kangaroo', 'koala', 'sugar glider', 'marsupial mole', 'Tasmanian wolf'],
			'early marsupials',
			'accent'
		),
		h1: text(200, 360, 'Galápagos finches', { size: 17, tone: 'given' }),
		h2: text(600, 360, 'Australian marsupials', { size: 17, tone: 'accent' }),
		k: text(400, 410, 'adaptive radiation: one ancestor spreads into many ways of life', {
			size: 16
		})
	};
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...finch('f0', 70, 90, 'thick'),
		...finch('f3', 70, 220, 'thin'),
		pn: panel(
			200,
			40,
			570,
			[
				'$p + q = 1$,  $p^2 + 2pq + q^2 = 1$: no change',
				'disturbed by mutation, gene flow, drift,',
				'non-random mating, natural selection',
				'selection: stabilising, directional, disruptive',
				'species: interbreed, fertile young',
				'isolation → new species; radiation → many'
			],
			{ size: 17 }
		)
	};
}

const lesson: LessonInput = {
	id: 'how-species-form',
	title: 'Drift, Hardy–Weinberg and new species',
	summary:
		'Darwin’s finches on neighbouring islands have very different beaks. Gene pools, chance, selection and isolation explain how one kind became many.',
	level: 'advanced',
	minutes: 11,
	version: 1,
	requires: ['evidence-for-evolution', 'chromosomes-and-karyotype'],
	metrics: [
		{ key: 'p', label: 'Frequency of A (p)' },
		{ key: 'q', label: 'Frequency of a (q)' }
	],
	goals: [
		{ text: 'Use the Hardy–Weinberg equation', step: 3 },
		{ text: 'Name the five things that change allele frequencies', step: 4 },
		{ text: 'Tell stabilising, directional and disruptive selection apart', step: 7 },
		{ text: 'Explain how isolation leads to new species and adaptive radiation', step: 10 }
	],
	steps: [
		{
			short: 'Darwin’s finches',
			chapter: 'problem',
			title: 'One finch, many beaks',
			body: [
				'On the Galápagos Islands, about 1,000 km off Ecuador, live about 18 species of small finches. Some have thick beaks that crack hard seeds, some long beaks for cactus flowers, some thin beaks for insects.',
				'DNA shows they all descend from one kind of finch that reached the islands from the mainland. <b>How did one species become many?</b>'
			],
			changes: ['+ four finch heads with different beaks'],
			metrics: { p: '?', q: '?' },
			scene: { entities: finches() }
		},
		{
			short: 'Gene pool',
			chapter: 'explore',
			title: 'Evolution is a change in a gene pool',
			body: [
				'Different versions of a gene are called <b>alleles</b>. Picture every copy of one gene in a population of 25 animals: 50 copies, since each animal has two. If 30 are allele A and 20 are allele a, the <b>allele frequency</b> of A is $p = 0.6$ and of a is $q = 0.4$.',
				'All the genes of a population together are its <b>gene pool</b>. In these terms, evolution is a change in allele frequencies from one generation to the next.'
			],
			changes: ['− the finches', '+ a jar of 50 gene copies: 30 A, 20 a'],
			metrics: { p: '0.6', q: '0.4' },
			scene: { entities: genePool() }
		},
		{
			short: 'Hardy–Weinberg',
			chapter: 'derive',
			title: 'If mating is random: p² + 2pq + q² = 1',
			body: [
				'If sperm and eggs meet at random, the chance of an AA baby is $p \\times p = p^2$, of aa is $q^2$, and of Aa is $2pq$ (A from either parent). Drag $p$: the square’s areas are these shares.',
				'Then the next generation has the same allele frequencies again. In 1908 Godfrey Hardy and Wilhelm Weinberg each showed this: with nothing acting on it, a gene pool stays in <b>Hardy–Weinberg equilibrium</b>.'
			],
			changes: ['− the jar', '+ a square split into AA, Aa and aa', '+ a slider: frequency of A'],
			metrics: hwSquare(0.6).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'p', label: 'Frequency of A (p)', min: 0.1, max: 0.9, step: 0.1, value: 0.6 }
				]
			},
			scene: hwSquare(0.6).scene,
			live: (v) => hwSquare(Number(v.p) || 0.6)
		},
		{
			short: 'What breaks it',
			chapter: 'insight',
			title: 'No change is the baseline; five things disturb it',
			body: [
				'The equilibrium holds only if there is no mutation, no gene flow (migrants joining or leaving), a very large population, random mating and no natural selection. Real populations rarely meet all five, so frequencies drift away.',
				'That makes Hardy–Weinberg useful: when measured frequencies differ from it, something is acting. NCERT lists the factors as gene migration (gene flow), genetic drift, mutation, genetic recombination and natural selection; many university texts list non-random mating in place of recombination.'
			],
			changes: ['− the square', '+ the equilibrium, with five forces that disturb it'],
			metrics: { p: '0.6', q: '0.4' },
			scene: { entities: disturbers() }
		},
		{
			short: 'Drift',
			chapter: 'explore',
			title: 'Chance matters most in small groups',
			body: [
				'In a small population, which individuals happen to breed can shift allele frequencies by luck alone. This is <b>genetic drift</b>. It can make an allele common or lose it entirely, whether it is useful or not.',
				'When a few individuals start a new population, it carries only their alleles: the <b>founder effect</b>. Among the Old Order Amish of Pennsylvania, descended from a few hundred founders, a rare inherited condition, Ellis–van Creveld syndrome, is far more common than elsewhere.'
			],
			changes: [
				'− the five forces',
				'+ a mainland population, half and half',
				'+ five founders on an island: 4 blue, 1 amber'
			],
			metrics: { p: '0.5 → 0.8', q: '0.5 → 0.2' },
			scene: { entities: founders() }
		},
		{
			short: 'Drought finches',
			chapter: 'prove',
			title: 'Watching selection on Daphne Major',
			body: [
				'Peter and Rosemary Grant measured nearly every medium ground finch on the tiny island of Daphne Major for decades. In the 1977 drought, small soft seeds ran out and the birds were left with large, hard ones. Most finches died.',
				'Survivors had, on average, deeper beaks, which crack hard seeds. Beak depth is inherited, so their young also had deeper beaks on average. Natural selection had changed the population in one generation.'
			],
			changes: ['− the islands', '+ beak-depth curves before and after the drought (schematic)'],
			metrics: { p: '—', q: '—' },
			scene: { entities: grants() }
		},
		{
			short: 'Three patterns',
			chapter: 'explore',
			title: 'Selection can push, squeeze or split',
			body: [
				'Switch between the three patterns. <b>Stabilising</b> selection favours the middle and trims both extremes: very small and very large babies have historically had lower survival. <b>Directional</b> selection favours one extreme, as in the drought finches.',
				'<b>Disruptive</b> selection favours both extremes over the middle. African seedcracker finches have either small or large beaks, each suited to a different kind of seed; medium beaks do worse.'
			],
			changes: [
				'~ general curves: before (dashed) and after selection',
				'+ a toggle: stabilising, directional, disruptive'
			],
			metrics: { p: '—', q: '—' },
			interact: {
				kind: 'toggle',
				key: 'k',
				label: 'Kind of selection',
				value: 'stabilising',
				options: [
					{ value: 'stabilising', label: 'stabilising' },
					{ value: 'directional', label: 'directional' },
					{ value: 'disruptive', label: 'disruptive' }
				]
			},
			scene: selectionKind('stabilising').scene,
			live: (v) => selectionKind(String(v.k))
		},
		{
			short: 'Species',
			chapter: 'explore',
			title: 'What makes a species a species?',
			body: [
				'A common definition: a <b>species</b> is a group of populations whose members can interbreed in nature and produce fertile young. A horse and a donkey can mate, but their young, a mule, is usually sterile.',
				'Horses have 64 chromosomes, donkeys 62, so a mule has 63. Its chromosomes cannot pair up properly to make eggs or sperm. Something that stops two groups producing fertile young is a <b>reproductive barrier</b>.'
			],
			changes: ['− the curves', '+ horse × donkey → mule, with chromosome numbers'],
			metrics: { p: '—', q: '—' },
			scene: { entities: species() }
		},
		{
			short: 'Isolation',
			chapter: 'derive',
			title: 'Split a population and wait',
			body: [
				'Suppose sea, a river or a mountain range splits one population in two. With no gene flow between them, each part gathers its own mutations, drifts by chance and is selected by its own surroundings.',
				'Given enough generations, they may become so different that they could no longer interbreed even if they met. A new species has formed. Speciation after geographical separation is called <b>allopatric</b> (“other homeland”) speciation; it can also happen without separation, more rarely in animals.'
			],
			changes: ['− the mule', '+ three panels: one population, split by sea, two species'],
			metrics: { p: '—', q: '—' },
			scene: { entities: islands() }
		},
		{
			short: 'Radiation',
			chapter: 'insight',
			title: 'One ancestor, many ways of life',
			body: [
				'On the Galápagos, finches spread over islands with different foods; repeated isolation and selection gave species with different beaks. When one ancestor evolves into many species filling different ways of life, it is called <b>adaptive radiation</b>.',
				'In Australia, early marsupials (pouched mammals) radiated into kangaroos, koalas, sugar gliders, marsupial moles and the Tasmanian wolf. Many resemble placental mammals elsewhere, such as the Tasmanian wolf and the wolf: <b>convergent evolution</b>. The last known Tasmanian wolf died in 1936.'
			],
			changes: ['− the islands', '+ two fans: Galápagos finches and Australian marsupials'],
			metrics: { p: '—', q: '—' },
			scene: { entities: radiation() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Evolution is a change in <b>allele frequencies</b> in a gene pool.</li><li><b>Hardy–Weinberg</b>: $p + q = 1$ and $p^2 + 2pq + q^2 = 1$; with no outside forces, frequencies stay the same.</li><li>Mutation, gene flow, <b>genetic drift</b>, non-random mating and natural selection change them (NCERT lists recombination instead of non-random mating).</li><li><b>Founder effect</b>: a small starting group carries a chance sample of alleles.</li><li>Selection can be <b>stabilising, directional or disruptive</b>.</li><li>Isolation stops gene flow; populations diverge into new <b>species</b>; one ancestor can radiate into many (<b>adaptive radiation</b>).</li></ul>',
				'Genetic counsellors use the Hardy–Weinberg equation to estimate how many people carry a recessive condition in a community.'
			],
			callout: {
				kind: 'next',
				text: 'Next: half a billion years of animals squeezed into one calendar year.'
			},
			changes: ['− the fans', '+ a summary card'],
			metrics: { p: '—', q: '—' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In a population in Hardy–Weinberg equilibrium, 16 % of people show a recessive trait (aa). What percentage are carriers (Aa)?',
			answer: 48,
			tolerance: 0.5,
			unit: '%',
			explain:
				'$q^2 = 0.16$ so $q = 0.4$ and $p = 0.6$; carriers are $2pq = 2 \\times 0.6 \\times 0.4 = 0.48$, or 48 %.'
		},
		{
			kind: 'choice',
			question:
				'Babies of middle birth weight have historically survived best. This is an example of:',
			choices: [
				{ text: 'directional selection' },
				{ text: 'stabilising selection', correct: true },
				{ text: 'disruptive selection' },
				{ text: 'genetic drift' }
			],
			explain: 'Selection against both extremes, favouring the middle, is stabilising selection.'
		},
		{
			kind: 'choice',
			question:
				'Thirty birds blown to a new island happen to carry a rare allele at a high frequency. The new population keeps it. This is:',
			choices: [
				{ text: 'natural selection, because the allele must be useful' },
				{ text: 'gene flow from the mainland' },
				{ text: 'Lamarckian inheritance' },
				{ text: 'the founder effect, a form of genetic drift', correct: true }
			],
			explain: 'A small founding group carries a chance sample of alleles, useful or not.'
		},
		{
			kind: 'choice',
			question: 'Why are horses and donkeys counted as separate species even though they can mate?',
			choices: [
				{ text: 'Their young, mules, are usually sterile', correct: true },
				{ text: 'They look different' },
				{ text: 'They live on different continents' },
				{ text: 'They eat different food' }
			],
			explain:
				'Under the biological species concept, members of one species produce fertile young together.'
		}
	]
};

export default lesson;
