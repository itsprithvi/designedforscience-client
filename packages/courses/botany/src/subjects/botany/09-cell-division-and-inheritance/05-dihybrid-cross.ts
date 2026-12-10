import type { Entity } from '@dfs/engine';
import { chromosome, punnett } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 09, dihybrid-cross.
 * Facts (NCERT Class 12 "Principles of Inheritance and Variation"; Campbell
 * ch. 14): round yellow (RRYY) × wrinkled green (rryy) → F1 RrYy, all round
 * yellow. Mendel's F2: 315 round yellow, 108 round green, 101 wrinkled
 * yellow, 32 wrinkled green (556). Per gene: round 423 : wrinkled 133 (3.18 :
 * 1); yellow 416 : green 140 (2.97 : 1). Expected 9 : 3 : 3 : 1 of 556 =
 * 312.75 : 104.25 : 104.25 : 34.75. Law of independent assortment; product
 * rule 3/4 × 3/4 = 9/16. Test cross RrYy × rryy → 1 : 1 : 1 : 1.
 * The wrinkled (r) allele: an extra stretch of DNA (a transposon-like
 * insertion) inside the gene for starch-branching enzyme I (Bhattacharyya et
 * al., Cell 1990); rr seeds make less starch and keep more sugar, take up more
 * water as they develop and wrinkle as they dry.
 * Built from generic shapes: the seeds and the gene diagram.
 */

type Entities = Record<string, Entity>;

/** A pea seed: round or wrinkled, yellow or green. */
function seed(id: string, x: number, y: number, round: boolean, yellow: boolean, r = 18): Entities {
	const tone = yellow ? 'given' : 'result';
	if (round) return { [id]: circle(x, y, r, { tone, filled: true }) };
	const pts: number[] = [];
	const n = 14;
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const rr = r * (i % 2 ? 0.78 : 1);
		pts.push(Math.round(x + Math.cos(a) * rr), Math.round(y + Math.sin(a) * rr));
	}
	return { [id]: polygon(pts, { tone, fill: 0.35, width: 2 }) };
}

const KINDS: [string, boolean, boolean, number][] = [
	['round yellow', true, true, 315],
	['round green', true, false, 108],
	['wrinkled yellow', false, true, 101],
	['wrinkled green', false, false, 32]
];

// ── Step 1: the four counts ─────────────────────────────────────────────────
function opening(): Entities {
	const out: Entities = {};
	KINDS.forEach(([name, round, yellow, n], i) => {
		const x = 115 + i * 190;
		Object.assign(out, seed(`s${i}`, x, 150, round, yellow, 34));
		out[`n${i}`] = text(x, 225, String(n), { size: 26 });
		out[`k${i}`] = text(x, 260, name, { size: 16, bold: false });
	});
	out.ratio = text(400, 350, '315 : 108 : 101 : 32 = ?', { size: 24, tone: 'unknown' });
	out.cap = text(400, 60, 'Mendel’s F2 seeds, from one cross', { size: 16, bold: false });
	return out;
}

// ── Step 2: P and F1 ────────────────────────────────────────────────────────
function parents(): Entities {
	return {
		...seed('pa', 150, 140, true, true, 34),
		...seed('pb', 350, 140, false, false, 34),
		x: text(250, 140, '×', { size: 30 }),
		ga: text(150, 205, 'RRYY', { size: 18 }),
		gb: text(350, 205, 'rryy', { size: 18 }),
		pT: text(250, 60, 'P: round yellow × wrinkled green', { size: 16 }),
		arrow: segment(250, 235, 250, 290, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...seed('f1', 250, 340, true, true, 34),
		gf: text(250, 405, 'F1: RrYy, all round yellow', { size: 17 }),
		key: panel(
			500,
			120,
			270,
			['R round, r wrinkled', 'Y yellow, y green', 'R and Y are dominant'],
			{
				title: 'Two genes',
				size: 16,
				lineH: 34
			}
		)
	};
}

// ── Step 3: one gene at a time ──────────────────────────────────────────────
function perGene(): Entities {
	return {
		tab: table(
			110,
			90,
			[
				['Look only at…', 'Counts', 'Ratio'],
				['shape', '423 round : 133 wrinkled', '3.18 : 1'],
				['colour', '416 yellow : 140 green', '2.97 : 1']
			],
			{ colW: [170, 280, 130], rowH: 52, size: 16 }
		),
		s1: text(400, 290, 'round = 315 + 108; wrinkled = 101 + 32', { size: 15, bold: false }),
		s2: text(400, 318, 'yellow = 315 + 101; green = 108 + 32', { size: 15, bold: false }),
		res: text(400, 380, 'Each gene on its own still gives about 3 : 1', {
			size: 18,
			tone: 'unknown'
		})
	};
}

// ── Step 4: four kinds of gamete ────────────────────────────────────────────
function gametesScene(): Entities {
	const out: Entities = {
		c1: chromosome(110, 210, 'pair', {
			h: 150,
			genes: [{ at: 0.25, text: 'R' }],
			genes2: ['r'],
			bands: false
		}),
		c2: chromosome(260, 225, 'pair', {
			h: 90,
			genes: [{ at: 0.3, text: 'Y' }],
			genes2: ['y'],
			bands: false
		}),
		lbl: text(185, 350, 'F1: RrYy (two pairs)', { size: 16 })
	};
	['RY', 'Ry', 'rY', 'ry'].forEach((g, i) => {
		const y = 70 + i * 95;
		out[`a${i}`] = segment(330, 215, 470, y, { tone: 'muted', width: 1.6, arrow: 'end' });
		out[`g${i}`] = circle(520, y, 34, { tone: 'unknown', filled: true });
		out[`gt${i}`] = text(520, y, g, { size: 20, tone: 'unknown' });
		out[`p${i}`] = text(640, y, '¼ of gametes', { size: 16, bold: false });
	});
	return out;
}

// ── Steps 5–7: the 16-box square ────────────────────────────────────────────
function square(
	fill: number,
	shade: string[],
	ratio: boolean,
	lines: string[],
	title: string
): Entities {
	return {
		ps: punnett(250, 245, ['RrYy', 'RrYy'], {
			fill,
			shade,
			shadeTone: 'given',
			ratio,
			titles: ['pollen', 'eggs'],
			s: 1.25
		}),
		info: panel(480, 90, 290, lines, { title, size: 15, lineH: 32 })
	};
}

// ── Step 8: the product rule ────────────────────────────────────────────────
function product(): Entities {
	const out: Entities = {
		info: panel(
			330,
			76,
			440,
			[
				'round: $\\tfrac34$, yellow: $\\tfrac34$',
				'round yellow: $\\tfrac34 \\times \\tfrac34 = \\tfrac{9}{16}$',
				'round green: $\\tfrac34 \\times \\tfrac14 = \\tfrac{3}{16}$',
				'wrinkled yellow: $\\tfrac14 \\times \\tfrac34 = \\tfrac{3}{16}$',
				'wrinkled green: $\\tfrac14 \\times \\tfrac14 = \\tfrac{1}{16}$'
			],
			{ title: 'Multiply the chances', size: 16, lineH: 36 }
		)
	};
	KINDS.forEach(([, round, yellow], i) => {
		Object.assign(out, seed(`s${i}`, 295, 164 + i * 36, round, yellow, 14));
	});
	out.ratio = text(550, 330, '9 : 3 : 3 : 1', { size: 22, tone: 'unknown' });
	return out;
}

// ── Step 9: test cross ──────────────────────────────────────────────────────
function testCross(): Entities {
	return {
		ps: punnett(260, 225, ['RrYy', 'rryy'], { ratio: true, titles: ['F1 (RrYy)', 'rryy'], s: 1.1 }),
		info: panel(
			490,
			110,
			280,
			[
				'rryy gives only ry gametes',
				'so every F1 gamete shows',
				'up directly in an offspring',
				'1 : 1 : 1 : 1'
			],
			{
				title: 'Test cross',
				size: 15,
				lineH: 32,
				highlight: 3
			}
		)
	};
}

// ── Step 10: the wrinkled gene ──────────────────────────────────────────────
function wrinkledGene(): Entities {
	return {
		...seed('rs', 110, 130, true, false, 40),
		...seed('ws', 110, 320, false, false, 40),
		rT: text(110, 190, 'R: round', { size: 16 }),
		wT: text(110, 380, 'rr: wrinkled', { size: 16 }),
		g1: rect(220, 115, 400, 30, { tone: 'unknown', fill: 0.3, width: 2 }),
		g1T: text(420, 95, 'gene for a starch-making enzyme', { size: 15 }),
		g1R: text(420, 175, 'enzyme works: sugar → starch', { size: 16, tone: 'result' }),
		g2a: rect(220, 305, 170, 30, { tone: 'unknown', fill: 0.3, width: 2 }),
		ins: rect(390, 305, 80, 30, { tone: 'error', fill: 0.5, width: 2 }),
		g2b: rect(470, 305, 230, 30, { tone: 'unknown', fill: 0.3, width: 2 }),
		insL: segment(430, 300, 470, 255, { tone: 'muted', width: 1.2 }),
		insT: text(478, 250, 'extra piece of DNA', { size: 15, anchor: 'start', tone: 'error' }),
		g2R: text(460, 370, 'no working enzyme: less starch, more sugar', { size: 16, tone: 'given' }),
		g2R2: text(460, 396, 'seed takes up more water, then shrinks as it dries', {
			size: 15,
			bold: false
		})
	};
}

const lesson: LessonInput = {
	id: 'dihybrid-cross',
	title: 'Two genes at once: 9 : 3 : 3 : 1',
	summary:
		'Mendel crossed round yellow peas with wrinkled green ones and counted 315 : 108 : 101 : 32 in the F2. Find the ratio hiding in those numbers, and the rule it reveals about how genes are passed on.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['monohybrid-cross'],
	metrics: [
		{ key: 'gam', label: 'Gamete kinds' },
		{ key: 'ratio', label: 'F2 ratio' }
	],
	goals: [
		{ text: 'Show that each gene alone still gives 3 : 1', step: 3 },
		{ text: 'List the four gametes of a double heterozygote', step: 4 },
		{ text: 'Get 9 : 3 : 3 : 1 from a 16-box Punnett square', step: 7 },
		{ text: 'Use the product rule to get the same ratio', step: 8 },
		{ text: 'Predict the dihybrid test cross ratio', step: 9 }
	],
	steps: [
		{
			short: 'Four kinds of seed',
			chapter: 'problem',
			title: 'What ratio is this?',
			body: [
				'Mendel now followed two characters at once: seed shape and seed colour. In the F2 of one cross he sorted the seeds into four kinds and counted them: <b>315 : 108 : 101 : 32</b>.',
				'Those numbers look messy. Is there a simple ratio inside them, the way 787 : 277 hid 3 : 1?'
			],
			changes: ['+ four kinds of F2 seed and their counts', '+ the ratio as a question'],
			metrics: { gam: '?', ratio: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'P and F1',
			chapter: 'explore',
			title: 'The cross',
			body: [
				'He crossed a true-breeding plant with round yellow seeds (<b>RRYY</b>) with one with wrinkled green seeds (<b>rryy</b>). Round (R) and yellow (Y) are the dominant alleles.',
				'Every F1 seed was round and yellow, as expected: they were all <b>RrYy</b>, heterozygous for both genes. The F1 plants were then left to pollinate themselves.'
			],
			changes: ['− counts', '+ P seeds, F1 seed', '+ panel: the two genes'],
			metrics: { gam: '?', ratio: 'F1 all round yellow' },
			scene: { entities: parents() }
		},
		{
			short: 'One gene at a time',
			chapter: 'derive',
			title: 'Look at one gene at a time',
			body: [
				'Ignore colour and add up shapes: 315 + 108 = 423 round and 101 + 32 = 133 wrinkled, about <b>3 : 1</b>. Ignore shape: 416 yellow to 140 green, also about <b>3 : 1</b>.',
				'So each gene still behaves exactly as in a one-gene cross. The new question is how the two combine.'
			],
			changes: ['− seeds', '+ table: shape alone and colour alone'],
			metrics: { gam: '?', ratio: '3 : 1 for each gene' },
			scene: { entities: perGene() }
		},
		{
			short: 'Four kinds of gamete',
			chapter: 'insight',
			title: 'The genes sort independently',
			body: [
				'An RrYy plant puts one shape allele and one colour allele into each gamete. If which shape allele goes in has no effect on which colour allele goes in, there are four equally likely gametes: <b>RY, Ry, rY, ry</b>.',
				'This is Mendel’s <b>law of independent assortment</b>. Meiosis explains it: the two chromosome pairs line up independently of each other.'
			],
			changes: [
				'− table',
				'+ an F1 cell’s two chromosome pairs',
				'+ its four kinds of gamete, ¼ each'
			],
			metrics: { gam: 4, ratio: '?' },
			scene: { entities: gametesScene() }
		},
		{
			short: 'A 16-box square',
			chapter: 'technique',
			title: 'Sixteen boxes',
			body: [
				'Four kinds of pollen and four kinds of egg make a Punnett square of $4 \\times 4 = 16$ boxes. Each box is one equally likely offspring.',
				'Fill it the same way as before: top gamete plus side gamete, with the dominant letter first in each gene.'
			],
			changes: ['− chromosomes', '+ an empty 16-box Punnett square'],
			metrics: { gam: 4, ratio: '?' },
			scene: {
				entities: square(
					0,
					[],
					false,
					['4 pollen gametes on top', '4 egg gametes on the side', '16 equally likely boxes'],
					'Set up'
				)
			}
		},
		{
			short: 'Count round yellow',
			chapter: 'derive',
			title: 'Count each kind',
			body: [
				'Shade every box with at least one R and at least one Y: these seeds are round and yellow. There are <b>9</b> of them.',
				'Counting the rest the same way gives 3 round green (R but yy), 3 wrinkled yellow (rr but Y) and 1 wrinkled green (rryy).'
			],
			changes: ['~ the square fills in', '~ the 9 round yellow boxes shaded'],
			metrics: { gam: 4, ratio: '9 : ? : ? : ?' },
			scene: {
				entities: square(
					1,
					['RY'],
					false,
					[
						'Round yellow (R_Y_): 9',
						'Round green (R_yy): 3',
						'Wrinkled yellow (rrY_): 3',
						'Wrinkled green (rryy): 1'
					],
					'Count'
				)
			}
		},
		{
			short: '9 : 3 : 3 : 1',
			chapter: 'prove',
			title: 'Check it against the peas',
			body: [
				'So the prediction is <b>9 : 3 : 3 : 1</b>. Of Mendel’s 556 seeds that would be about 313 : 104 : 104 : 35.',
				'He counted 315 : 108 : 101 : 32. The match is close, and only one box in 16, rryy, gives wrinkled green seeds: the rarest kind.'
			],
			changes: [
				'~ the single wrinkled green box shaded',
				'+ ratio 9 : 3 : 3 : 1',
				'~ panel: expected and counted'
			],
			metrics: { gam: 4, ratio: '9 : 3 : 3 : 1' },
			scene: {
				entities: square(
					1,
					['ry'],
					true,
					['Expected of 556:', '313 : 104 : 104 : 35', 'Mendel counted:', '315 : 108 : 101 : 32'],
					'Compare'
				)
			}
		},
		{
			short: 'Product rule',
			chapter: 'derive',
			title: 'A shortcut: multiply',
			body: [
				'Because the genes sort independently, you can treat them separately and multiply. The chance a seed is round is ¾ and the chance it is yellow is ¾, so the chance it is both is $\\tfrac34 \\times \\tfrac34 = \\tfrac{9}{16}$.',
				'This is the <b>product rule</b> of probability. It gives 9 : 3 : 3 : 1 without drawing 16 boxes, and works for three or more genes too.'
			],
			changes: ['− square', '+ panel: the four chances multiplied'],
			metrics: { gam: 4, ratio: '9 : 3 : 3 : 1' },
			scene: { entities: product() }
		},
		{
			short: 'Test cross',
			chapter: 'technique',
			title: 'The two-gene test cross',
			body: [
				'Cross an F1 plant (RrYy) with a wrinkled green one (rryy), which gives only ry gametes. Each F1 gamete then shows directly in the offspring.',
				'The four kinds come out <b>1 : 1 : 1 : 1</b>, showing that the F1 made its four gametes in equal numbers.'
			],
			changes: ['− panel', '+ a test-cross Punnett square: 1 : 1 : 1 : 1'],
			metrics: { gam: 4, ratio: '1 : 1 : 1 : 1' },
			scene: { entities: testCross() }
		},
		{
			short: 'The wrinkled gene',
			chapter: 'insight',
			title: 'What makes a pea wrinkled?',
			body: [
				'In 1990 researchers found Mendel’s seed-shape gene. It codes for an enzyme that helps turn sugar into starch. The wrinkled allele carries an <b>extra stretch of DNA</b> inside the gene, so no working enzyme is made.',
				'An rr seed builds less starch and keeps more sugar. It takes up extra water while growing, then shrinks and wrinkles as it dries. That is also why wrinkled peas taste sweeter.'
			],
			changes: [
				'− square',
				'+ round and wrinkled seeds',
				'+ the gene, with an extra piece of DNA in the wrinkled allele'
			],
			metrics: { gam: 4, ratio: '9 : 3 : 3 : 1' },
			scene: { entities: wrinkledGene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>RRYY × rryy gives F1 <b>RrYy</b>, all round yellow.</li><li>Each gene alone still gives 3 : 1.</li><li><b>Law of independent assortment</b>: the alleles of different genes go into gametes independently, so RrYy makes RY, Ry, rY, ry equally.</li><li>16-box Punnett square, or the <b>product rule</b> (¾ × ¾ = 9/16): F2 <b>9 : 3 : 3 : 1</b>. Mendel counted 315 : 108 : 101 : 32.</li><li>Test cross RrYy × rryy: <b>1 : 1 : 1 : 1</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: crosses where Mendel’s neat ratios seem to break, such as pink flowers from red and white.'
			},
			changes: ['~ the filled 16-box square'],
			metrics: { gam: 4, ratio: '9 : 3 : 3 : 1' },
			scene: {
				entities: square(
					1,
					['ry'],
					true,
					['9 round yellow', '3 round green', '3 wrinkled yellow', '1 wrinkled green'],
					'9 : 3 : 3 : 1'
				)
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Two RrYy pea plants are crossed and give 160 seeds. About how many do you expect to be wrinkled and green?',
			answer: 10,
			unit: 'seeds',
			explain: 'Wrinkled green is 1 in 16: $160 \\div 16 = 10$.'
		},
		{
			kind: 'choice',
			question: 'Which gametes can a plant with genotype RrYy make?',
			choices: [
				{ text: 'Rr and Yy' },
				{ text: 'RY and ry only' },
				{ text: 'RY, Ry, rY and ry, in equal numbers', correct: true },
				{ text: 'R, r, Y and y' }
			],
			explain:
				'Each gamete gets one allele of each gene, and the genes assort independently, giving four equal kinds.'
		},
		{
			kind: 'choice',
			question:
				'An RrYy plant is crossed with an rryy plant. What ratio of seed types do you expect?',
			choices: [
				{ text: '9 : 3 : 3 : 1' },
				{ text: '3 : 1' },
				{ text: '1 : 2 : 1' },
				{ text: '1 : 1 : 1 : 1', correct: true }
			],
			explain:
				'The rryy parent adds only ry, so the four equally common F1 gametes each show as one kind of seed.'
		},
		{
			kind: 'choice',
			question:
				'Using the product rule, what fraction of the F2 from RrYy × RrYy is round and green?',
			choices: [
				{ text: '1/16' },
				{ text: '3/16', correct: true },
				{ text: '9/16' },
				{ text: '1/4' }
			],
			explain:
				'Round is ¾ and green is ¼, so round green is $\\tfrac34 \\times \\tfrac14 = \\tfrac{3}{16}$.'
		}
	]
};

export default lesson;
