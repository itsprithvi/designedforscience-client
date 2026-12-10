import type { Entity, Tone } from '@dfs/engine';
import { cell, chromosome, punnett } from '@dfs/kit-bio-2d';
import { circle, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 04, `inheritance-basics`.
 * Faces, the eye-colour range and the gamete sums are built here from
 * circles, text and panels; chromosomes, the cell and the Punnett squares
 * come from the bio kit.
 * Facts: NCERT Class 10 ch. 8 (Heredity: two copies of each trait, one from
 * each parent; sex determination, the father’s sperm carries X or Y);
 * NCERT Class 12 ch. 4–5. Humans: 46 chromosomes in 23 pairs, gametes 23.
 * Eye colour is polygenic (OCA2 and HERC2 plus several other genes); two
 * blue-eyed parents can occasionally have a brown-eyed child (Campbell;
 * Sturm and Larsson 2009). 2^23 = 8,388,608 chromosome combinations per
 * gamete from independent assortment alone; crossing over adds more.
 * Mendel is taught in full in Botany; this lesson is the human version.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

const BROWN: Tone = 'accent';
const BLUE: Tone = 'blue';

/** A plain face with eyes of one colour. */
function face(p: string, x: number, y: number, eye: Tone, r = 55): Entities {
	return {
		[`${p}h`]: circle(x, y, r, { tone: 'muted', filled: true }),
		[`${p}e1`]: circle(x - r * 0.35, y - r * 0.1, r * 0.17, { tone: eye, filled: true }),
		[`${p}e2`]: circle(x + r * 0.35, y - r * 0.1, r * 0.17, { tone: eye, filled: true }),
		[`${p}p1`]: circle(x - r * 0.35, y - r * 0.1, r * 0.06, { tone: 'ink', filled: true }),
		[`${p}p2`]: circle(x + r * 0.35, y - r * 0.1, r * 0.06, { tone: 'ink', filled: true })
	};
}

// ── Step 1: the puzzle ──────────────────────────────────────────────────────
function family(withGenes = false): Entities {
	return {
		...face('m', 200, 130, BROWN),
		mL: T(200, 210, withGenes ? 'mother: brown, Bb' : 'mother: brown eyes', 16, { tone: BROWN }),
		...face('f', 600, 130, BROWN),
		fL: T(600, 210, withGenes ? 'father: brown, Bb' : 'father: brown eyes', 16, { tone: BROWN }),
		j: segment(255, 130, 545, 130, { tone: 'muted', width: 2 }),
		d: segment(400, 130, 400, 240, { tone: 'muted', width: 2 }),
		...face('c', 400, 300, BLUE, 48),
		cL: T(400, 375, withGenes ? 'child: blue, bb' : 'child: blue eyes', 16, { tone: BLUE }),
		q: T(520, 300, withGenes ? 'one b from each parent' : '?', withGenes ? 16 : 40, {
			tone: 'unknown',
			anchor: 'start'
		})
	};
}

// ── Step 2: where the instructions live ─────────────────────────────────────
function where(): Entities {
	return {
		c: cell(210, 225, 'animal', {
			s: 0.75,
			detail: 'simple',
			highlight: 'nucleus',
			labels: ['nucleus']
		}),
		z: arrow(345, 225, 470, 225, 'unknown', 3),
		ch: chromosome(590, 215, 'single', {
			h: 200,
			genes: [{ at: 0.22, text: 'eye colour' }],
			labels: ['chromatid']
		}),
		chL: T(590, 360, 'one chromosome: a long DNA molecule', 15, { tone: 'unknown' }),
		note: T(400, 410, '46 chromosomes in the nucleus of nearly every cell', 16)
	};
}

// ── Step 3: half from each parent ───────────────────────────────────────────
function halves(): Entities {
	return {
		egg: circle(140, 130, 55, { tone: 'error', filled: true }),
		eggL: T(140, 130, '23', 24, { tone: 'error' }),
		eggN: T(140, 210, 'egg: 23 chromosomes', 15, { tone: 'error' }),
		sp: circle(140, 330, 30, { tone: BLUE, filled: true }),
		spL: T(140, 330, '23', 20, { tone: BLUE }),
		spN: T(140, 385, 'sperm: 23 chromosomes', 15, { tone: BLUE }),
		a1: arrow(205, 150, 320, 210, 'muted'),
		a2: arrow(180, 315, 320, 250, 'muted'),
		z: circle(400, 230, 70, { tone: 'unknown', filled: true }),
		zL: T(400, 230, '46', 28, { tone: 'unknown' }),
		zN: T(400, 325, 'zygote: 23 pairs', 16, { tone: 'unknown' }),
		pair: chromosome(640, 225, 'pair', {
			s: 0.9,
			label: 'one pair: one from each parent'
		})
	};
}

// ── Step 4: two copies of each gene ─────────────────────────────────────────
function twoCopies(): Entities {
	return {
		pair: chromosome(400, 210, 'pair', {
			h: 220,
			genes: [{ at: 0.2, text: 'B' }],
			genes2: ['b'],
			labels: ['genes', 'pair']
		}),
		mL: T(250, 120, 'from mother', 16, { tone: 'error' }),
		fL: T(550, 120, 'from father', 16, { tone: 'blue' }),
		note: T(400, 405, 'Same gene, two versions: B (brown) and b (blue)', 17)
	};
}

// ── Step 5: dominant and recessive ──────────────────────────────────────────
function threeCombos(): Entities {
	const one = (p: string, x: number, a: string, b: string, eye: Tone, l: string): Entities => ({
		[`${p}c`]: chromosome(x, 170, 'pair', { s: 0.75, genes: [{ at: 0.2, text: a }], genes2: [b] }),
		...face(`${p}f`, x, 320, eye, 38),
		[`${p}L`]: T(x, 385, l, 16, { tone: eye })
	});
	return {
		...one('a', 150, 'B', 'B', BROWN, 'BB: brown'),
		...one('b', 400, 'B', 'b', BROWN, 'Bb: brown'),
		...one('c', 650, 'b', 'b', BLUE, 'bb: blue'),
		key: T(400, 50, 'B shows whenever it is present; b shows only in bb', 16, { tone: 'unknown' })
	};
}

// ── Steps 6 and 7: the Punnett square ───────────────────────────────────────
function square(fill: number): Entities {
	const out: Entities = {
		p: punnett(330, 230, ['Bb', 'Bb'], {
			s: 1.5,
			fill,
			shade: fill >= 1 ? ['bb'] : [],
			shadeTone: 'blue',
			ratio: fill >= 1,
			titles: ['mother Bb', 'father Bb']
		})
	};
	out.side = T(540, 140, fill >= 1 ? 'Each child:' : 'Each parent gives', 17, { anchor: 'start' });
	if (fill >= 1) {
		out.s1 = T(540, 180, '3 in 4 chance: brown', 16, { anchor: 'start', tone: BROWN });
		out.s2 = T(540, 210, '1 in 4 chance: blue', 16, { anchor: 'start', tone: BLUE });
		out.s3 = T(540, 260, 'a new chance', 16, { anchor: 'start', bold: false });
		out.s4 = T(540, 285, 'for every child', 16, { anchor: 'start', bold: false });
	} else {
		out.s1 = T(540, 180, 'either B or b,', 16, { anchor: 'start', bold: false });
		out.s2 = T(540, 210, 'with equal chance', 16, { anchor: 'start', bold: false });
	}
	return out;
}

// ── Step 8: really many genes ───────────────────────────────────────────────
function spectrum(): Entities {
	const tones: Tone[] = ['blue', 'muted', 'teal', 'result', 'given', 'accent', 'ink'];
	const names = ['blue', 'grey', 'blue-green', 'green', 'hazel', 'light brown', 'dark brown'];
	const out: Entities = {
		h1: T(400, 60, 'The model: one gene, two colours', 17, { tone: 'muted' }),
		b1: circle(330, 120, 22, { tone: BROWN, filled: true }),
		b2: circle(470, 120, 22, { tone: BLUE, filled: true }),
		h2: T(400, 200, 'Real eyes: several genes, many shades', 17)
	};
	tones.forEach((t, i) => {
		const x = 100 + i * 100;
		out[`e${i}`] = circle(x, 270, 30, { tone: t, filled: true });
		out[`p${i}`] = circle(x, 270, 10, { tone: 'ink', filled: true });
		out[`n${i}`] = T(x, i % 2 ? 350 : 325, names[i]!, 15, { bold: false });
	});
	out.note = T(400, 405, 'Most traits, like height and skin colour, depend on many genes', 16, {
		tone: 'unknown'
	});
	return out;
}

// ── Step 9: boy or girl ─────────────────────────────────────────────────────
function sexes(): Entities {
	return {
		p: punnett(330, 240, ['Aa', 'Aa'], {
			s: 1.5,
			gametesTop: ['X', 'X'],
			gametesSide: ['X', 'Y'],
			shade: ['XY'],
			shadeTone: 'unknown',
			titles: ['mother XX', 'father XY']
		}),
		r1: T(540, 170, 'XX: girl', 17, { anchor: 'start' }),
		r2: T(540, 205, 'XY: boy', 17, { anchor: 'start', tone: 'unknown' }),
		r3: T(540, 260, 'every egg carries X;', 16, { anchor: 'start', bold: false }),
		r4: T(540, 285, 'the sperm brings X or Y', 16, { anchor: 'start', bold: false })
	};
}

// ── Step 10: why brothers and sisters differ ────────────────────────────────
function combos(): Entities {
	return {
		pn: panel(
			90,
			70,
			620,
			[
				'Each egg or sperm gets one chromosome of each pair, at random',
				'Ways to pick one from each of 23 pairs: $2^{23} \\approx 8.4$ million',
				'From two parents: 8.4 million × 8.4 million, about 70 million million',
				'Swapping of pieces within each pair adds even more'
			],
			{ title: 'Why no two children are alike', size: 17, lineH: 44 }
		),
		tw: T(400, 330, 'Identical twins: one zygote that split in two, so the same genes', 16, {
			tone: 'unknown'
		}),
		tw2: T(400, 365, 'Non-identical twins: two eggs, two sperm, like any siblings', 16, {
			bold: false
		})
	};
}

const lesson: LessonInput = {
	id: 'inheritance-basics',
	title: 'Why you look like your family (and not exactly)',
	summary:
		'Two brown-eyed parents have a blue-eyed child. Find where the instructions for your body are kept, why you get one copy from each parent, how one version can hide another, and which parent decides boy or girl.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['human-reproduction-basics'],
	metrics: [
		{ key: 'mother', label: 'From mother' },
		{ key: 'father', label: 'From father' }
	],
	goals: [
		{ text: 'Say where genes are: on chromosomes in the nucleus', step: 2 },
		{ text: 'Explain why you have two copies of each gene, one from each parent', step: 4 },
		{ text: 'Use dominant and recessive to explain a hidden trait', step: 5 },
		{ text: 'Work out chances with a Punnett square', step: 7 },
		{ text: 'Explain why the sperm decides whether a baby is XX or XY', step: 9 }
	],
	steps: [
		{
			short: 'Blue eyes?',
			chapter: 'problem',
			title: 'Where did the blue eyes come from?',
			body: [
				'A couple both have brown eyes. So did their parents, as far as anyone remembers. Their daughter is born with blue eyes, and stays blue-eyed as she grows.',
				'Relatives joke that she must have come from somewhere else. She did not. <b>How can a child show a feature that neither parent shows?</b>'
			],
			changes: ['+ two brown-eyed parents', '+ a blue-eyed child', '+ the question'],
			metrics: { mother: '?', father: '?' },
			scene: { entities: family() }
		},
		{
			short: 'Instructions',
			chapter: 'explore',
			title: 'Where the instructions are kept',
			body: [
				'Almost every cell in your body has a <b>nucleus</b>, and in it are 46 long threads called <b>chromosomes</b>. Each chromosome is one very long molecule of <b>DNA</b>.',
				'Along a chromosome lie hundreds or thousands of <b>genes</b>. A gene is a stretch of DNA carrying one instruction, usually for making one protein. In the iris, for example, proteins built from such instructions make the brown pigment of brown eyes.'
			],
			changes: ['− family', '+ a cell with its nucleus', '+ one chromosome with a gene marked'],
			metrics: { mother: '?', father: '?' },
			scene: { entities: where() }
		},
		{
			short: 'Half each',
			chapter: 'explore',
			title: 'Half from each parent',
			body: [
				'An egg carries 23 chromosomes and so does a sperm. At fertilisation they make one cell with 46, in <b>23 pairs</b>. In every pair, one chromosome came from your mother and the other from your father.',
				'That is the first half of the answer: you carry two sets of instructions, one from each side of the family.'
			],
			changes: ['− cell', '+ egg 23 + sperm 23 → zygote 46', '+ one chromosome pair'],
			metrics: { mother: '23 chromosomes', father: '23 chromosomes' },
			scene: { entities: halves() }
		},
		{
			short: 'Two copies',
			chapter: 'explore',
			title: 'Two copies of every gene',
			body: [
				'The two chromosomes of a pair carry the same genes in the same places. So you have <b>two copies of each gene</b>, one from each parent.',
				'The two copies can be different versions. Different versions of one gene are called <b>alleles</b>. For our simple model of eye colour, call them <b>B</b> (makes lots of brown pigment) and <b>b</b> (makes little).'
			],
			changes: [
				'− egg, sperm and zygote',
				'+ a chromosome pair, larger',
				'+ alleles B and b marked'
			],
			metrics: { mother: 'B or b', father: 'B or b' },
			scene: { entities: twoCopies() }
		},
		{
			short: 'Hiding',
			chapter: 'insight',
			title: 'One version can hide another',
			body: [
				'With <b>BB</b> the eyes are brown. With <b>bb</b> they are blue. With <b>Bb</b> they are brown too, because one B already makes plenty of pigment.',
				'An allele that shows when one copy is present is <b>dominant</b>. One that shows only when both copies are the same is <b>recessive</b>. A Bb person carries a hidden b they can pass on.'
			],
			callout: {
				kind: 'warn',
				text: 'Dominant does not mean common or stronger. A dominant allele can be rare, and a recessive one can be very common.'
			},
			changes: ['− single pair', '+ three pairs: BB, Bb, bb and the eyes each makes'],
			metrics: { mother: 'B or b', father: 'B or b' },
			scene: { entities: threeCombos() }
		},
		{
			short: 'The parents',
			chapter: 'derive',
			title: 'Two brown-eyed carriers',
			body: [
				'Now back to the family. Suppose both parents are <b>Bb</b>: brown-eyed, each with a hidden b. Each egg the mother makes carries B or b, with equal chance. So does each sperm.',
				'A <b>Punnett square</b> lays out every pairing of egg and sperm. The eggs go along the top, the sperm down the side.'
			],
			callout: {
				kind: 'tip',
				text: 'Gregor Mendel worked out these rules with pea plants in the 1860s; they are taught in full in Botany. This is the human version.'
			},
			changes: ['− three pairs', '+ an empty Punnett square: B or b from each parent'],
			metrics: { mother: 'Bb', father: 'Bb' },
			scene: { entities: square(0) }
		},
		{
			short: 'The chances',
			chapter: 'derive',
			title: 'One chance in four',
			body: [
				'Fill the square: BB, Bb, Bb, bb. Three of the four boxes give brown eyes; one, <b>bb</b>, gives blue. So each child of these parents has a <b>1 in 4 chance</b> (25 %) of blue eyes.',
				'The blue-eyed daughter got a b from her mother and a b from her father. Nothing strange happened: two hidden copies met.'
			],
			callout: {
				kind: 'warn',
				text: '1 in 4 is a chance for each child, not a quota. Such a couple could have four brown-eyed children, or two blue-eyed ones.'
			},
			changes: ['~ the square fills in', '+ bb shaded', '+ ratio 3 : 1'],
			metrics: { mother: 'b', father: 'b' },
			scene: { entities: square(1) }
		},
		{
			short: 'Real eyes',
			chapter: 'insight',
			title: 'The model, and the real thing',
			body: [
				'This one-gene model explains a lot, but it is a simplification. Eye colour really depends on <b>several genes</b> working together, which is why eyes come in so many shades: grey, green, hazel, light and dark brown.',
				'So real families can surprise the model. Two blue-eyed parents occasionally have a brown-eyed child. The idea of dominant and recessive alleles still holds; eyes just involve more than one gene.'
			],
			changes: ['− Punnett square', '+ one-gene model beside the real range of eye colours'],
			metrics: { mother: 'several genes', father: 'several genes' },
			scene: { entities: spectrum() }
		},
		{
			short: 'Boy or girl',
			chapter: 'explore',
			title: 'Who decides boy or girl?',
			body: [
				'One of the 23 pairs decides sex. Females usually have two <b>X</b> chromosomes (<b>XX</b>); males usually have an X and a much smaller <b>Y</b> (<b>XY</b>).',
				'The mother can pass on only an X, so every egg carries X. The father passes on X or Y, so about half his sperm carry each. <b>Whether the baby is XX or XY depends on the sperm.</b> The chance is close to 1 in 2 every time.'
			],
			callout: {
				kind: 'warn',
				text: 'A mother does not decide the sex of her baby, by diet, prayer or anything else. Blaming a woman for having daughters has no basis in biology.'
			},
			changes: ['− eye colours', '+ Punnett square: X eggs and X or Y sperm'],
			metrics: { mother: 'X', father: 'X or Y' },
			scene: { entities: sexes() }
		},
		{
			short: 'Not exactly',
			chapter: 'insight',
			title: 'Why you are not a copy of your sibling',
			body: [
				'Each egg or sperm gets one chromosome from each pair, picked at random. With 23 pairs that is $2^{23}$, about 8.4 million different mixes from each parent, and pieces swapped between partner chromosomes add even more.',
				'So brothers and sisters share a lot but are never identical, unless they are <b>identical twins</b>: one zygote that split into two embryos, carrying the same genes.'
			],
			changes: [
				'− Punnett square',
				'+ panel: the number of possible mixes',
				'+ identical and non-identical twins'
			],
			metrics: { mother: '1 of 8.4 million mixes', father: '1 of 8.4 million mixes' },
			scene: { entities: combos() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Genes</b> are instructions on <b>chromosomes</b> in the nucleus; humans have 46 chromosomes in 23 pairs.</li><li>You get one chromosome of each pair, so one copy of each gene, from each parent. Versions of a gene are <b>alleles</b>.</li><li>A <b>dominant</b> allele shows with one copy; a <b>recessive</b> one only with two. Carriers can pass on a hidden allele.</li><li>A <b>Punnett square</b> gives the chances: Bb × Bb gives 1 in 4 bb.</li><li>Eggs carry X; sperm carry X or Y, so the sperm decides XX or XY.</li></ul>',
				'So what: this is why doctors ask about your family’s health. Some conditions run in families through hidden recessive alleles.'
			],
			callout: {
				kind: 'next',
				text: 'Next: germs, the bacteria, viruses, fungi and protozoa that share our world.'
			},
			changes: ['− panel', '+ the family again, with alleles'],
			metrics: { mother: 'b', father: 'b' },
			scene: { entities: family(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'In the one-gene model, a blue-eyed mother (bb) and a father with two B alleles (BB) have a child. What colour will the child’s eyes be?',
			choices: [
				{ text: 'Blue, like the mother' },
				{ text: 'Brown, because the child is Bb', correct: true },
				{ text: 'Half the children blue, half brown' }
			],
			explain:
				'Every child gets b from the mother and B from the father, so all are Bb and brown-eyed.'
		},
		{
			kind: 'number',
			question:
				'Two parents are both Bb. What is the chance, as a percentage, that their next child is bb?',
			answer: 25,
			tolerance: 0,
			unit: '%',
			explain: 'One of the four equally likely boxes of the Punnett square is bb: 1 in 4, or 25 %.'
		},
		{
			kind: 'choice',
			question:
				'A couple have three daughters. Which statement about the sex of a baby is correct?',
			choices: [
				{ text: 'The mother’s egg decides it' },
				{ text: 'Their next baby is almost sure to be a boy' },
				{ text: 'What the mother eats can change it' },
				{ text: 'The father’s sperm, carrying X or Y, decides it', correct: true }
			],
			explain:
				'Every egg carries X; whether the sperm brings an X or a Y decides XX or XY, with about a 1 in 2 chance each time.'
		},
		{
			kind: 'choice',
			question:
				'Two Bb parents already have three brown-eyed children. What is the chance their fourth child has blue eyes?',
			choices: [
				{ text: 'Almost certain, since one in four should be blue' },
				{ text: 'Zero, since the pattern is already set' },
				{ text: '1 in 4, the same as for every child', correct: true }
			],
			explain:
				'Each child is a fresh pairing of one egg and one sperm, so the chance is 1 in 4 every time.'
		}
	]
};

export default lesson;
