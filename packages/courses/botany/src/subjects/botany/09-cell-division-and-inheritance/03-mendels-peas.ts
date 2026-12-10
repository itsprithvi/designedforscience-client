import type { Entity, Tone } from '@dfs/engine';
import { flower } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 09, mendels-peas.
 * Facts (NCERT Class 12 "Principles of Inheritance and Variation"; Campbell
 * ch. 14): Gregor Mendel, a monk at the abbey in Brno, crossed garden peas
 * (Pisum sativum) for seven years, 1856–1863; he presented the work in 1865
 * and it was published in 1866; it was rediscovered in 1900 by de Vries,
 * Correns and von Tschermak. He used 14 true-breeding varieties: 7 pairs
 * differing in one character each (NCERT's table: stem height tall/dwarf,
 * flower colour violet/white, flower position axial/terminal, pod shape
 * inflated/constricted, pod colour green/yellow, seed shape round/wrinkled,
 * seed colour yellow/green). Pea flowers normally self-pollinate; for a cross
 * the anthers are removed before they shed pollen (emasculation), the flower
 * is bagged and pollen from the other parent dusted on. Mendel's F2 counts:
 * 787 tall : 277 dwarf (2.84 : 1); 5474 round : 1850 wrinkled (2.96 : 1);
 * 6022 yellow : 2001 green (3.01 : 1).
 * Built from generic shapes: the pea plants, the timeline, the bar chart and
 * the "factors" picture.
 */

type Entities = Record<string, Entity>;

/** A pea plant drawn simply: stem, paired leaflets, a violet flower on top. */
function pea(id: string, x: number, base: number, h: number, tone: Tone = 'result'): Entities {
	const out: Entities = {
		[`${id}s`]: segment(x, base, x, base - h, { tone, width: 3 }),
		[`${id}f`]: circle(x, base - h - 6, 7, { tone: 'unknown', filled: true })
	};
	const pairs = Math.max(1, Math.round(h / 45));
	for (let i = 0; i < pairs; i++) {
		const y = base - ((i + 0.6) * h) / pairs;
		for (const s of [-1, 1])
			out[`${id}l${i}${s}`] = polygon(
				[x, y, x + s * 9, y - 9, x + s * 18, y - 4, x + s * 9, y + 3],
				{
					tone,
					fill: 0.45,
					width: 1.4
				}
			);
	}
	return out;
}

const BASE = 330;
const TALL = 200;
const DWARF = 70;

/** P, F1 and (optionally) F2 columns. */
function generations(show: { f1: boolean; f2: boolean; hideDwarf?: boolean }): Entities {
	const out: Entities = {
		...pea('pt', 90, BASE, TALL),
		...pea('pd', 190, BASE, DWARF),
		x: text(140, 230, '×', { size: 28 }),
		gP: text(140, 380, 'P: parents', { size: 17 }),
		ground: segment(40, BASE, 770, BASE, { tone: 'accent', width: 2 })
	};
	if (show.f1) {
		Object.assign(
			out,
			pea('f1a', 330, BASE, TALL),
			pea('f1b', 400, BASE, TALL),
			pea('f1c', 470, BASE, TALL)
		);
		out.gF1 = text(400, 380, 'F1: all tall', { size: 17 });
		out.a1 = segment(225, 200, 300, 200, { tone: 'muted', width: 2, arrow: 'end' });
	}
	if (show.f2) {
		Object.assign(
			out,
			pea('f2a', 580, BASE, TALL),
			pea('f2b', 635, BASE, TALL),
			pea('f2d', 745, BASE, TALL)
		);
		if (show.hideDwarf) out.q = text(690, 270, '?', { size: 40, tone: 'unknown' });
		else Object.assign(out, pea('f2c', 690, BASE, DWARF));
		out.gF2 = text(665, 380, show.hideDwarf ? 'F2: tall and … ?' : 'F2: tall and dwarf', {
			size: 17
		});
		out.a2 = segment(500, 200, 555, 200, { tone: 'muted', width: 2, arrow: 'end' });
		out.self = text(528, 175, 'self', { size: 14, bold: false });
	}
	return out;
}

// ── Step 2: timeline ────────────────────────────────────────────────────────
const yx = (yr: number) => Math.round(80 + (yr - 1850) * 11.6);
function timeline(): Entities {
	return {
		axis: segment(60, 230, 740, 230, { tone: 'ink', width: 2.5 }),
		band: rect(yx(1856), 215, yx(1863) - yx(1856), 30, { tone: 'result', fill: 0.4, width: 1.5 }),
		bandT: text(yx(1859.5), 180, '1856–1863: crossing peas', { size: 16, tone: 'result' }),
		k1: segment(yx(1866), 220, yx(1866), 280, { tone: 'given', width: 2 }),
		k1T: text(yx(1866), 300, '1866: paper published', { size: 16, tone: 'given' }),
		k1b: text(yx(1866), 324, '(read to a local society in 1865)', { size: 14, bold: false }),
		k2: segment(yx(1900), 180, yx(1900), 240, { tone: 'unknown', width: 2 }),
		k2T: text(yx(1900), 120, '1900: rediscovered', { size: 16, tone: 'unknown' }),
		k2b: text(yx(1900), 145, 'de Vries, Correns, von Tschermak', { size: 14, bold: false }),
		y1: text(yx(1850), 260, '1850', { size: 14, bold: false, tone: 'muted' }),
		y2: text(yx(1880), 260, '1880', { size: 14, bold: false, tone: 'muted' }),
		gap: text(yx(1883), 380, '34 years in which almost no one cited it', {
			size: 15,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Steps 3–4: the pea flower and hand-crossing ─────────────────────────────
function whyPeas(): Entities {
	return {
		f: flower(252, 230, 'insect', {
			petalTone: 'unknown',
			labels: ['anther', 'stigma'],
			highlight: ['anther', 'stigma'],
			label: 'a flower cut open (simplified)'
		}),
		info: panel(
			500,
			70,
			270,
			[
				'Self-pollinate: pure lines',
				'Easy to cross by hand',
				'Clear either/or traits',
				'Many seeds, one season',
				'Cheap to grow in a garden'
			],
			{
				title: 'Why peas',
				size: 15,
				lineH: 32
			}
		)
	};
}

function handCross(): Entities {
	return {
		f: flower(250, 235, 'insect', {
			petalTone: 'unknown',
			hide: ['stamen'],
			labels: ['stigma'],
			label: 'anthers removed early'
		}),
		d: flower(620, 235, 'insect', {
			petalTone: 'unknown',
			s: 0.6,
			pollen: true,
			label: 'pollen donor'
		}),
		brush: segment(585, 185, 272, 150, { tone: 'given', width: 2.5, dashed: true, arrow: 'end' }),
		brushT: text(430, 140, 'dust on pollen', { size: 15, tone: 'given' })
	};
}

// ── Step 5: the seven traits ────────────────────────────────────────────────
function traits(): Entities {
	return {
		tab: table(
			110,
			45,
			[
				['Character', 'Seen in every F1', 'Back in the F2'],
				['seed shape', 'round', 'wrinkled'],
				['seed colour', 'yellow', 'green'],
				['flower colour', 'violet', 'white'],
				['pod shape', 'inflated', 'constricted'],
				['pod colour', 'green', 'yellow'],
				['flower position', 'axial (along stem)', 'terminal (at tip)'],
				['stem height', 'tall', 'dwarf']
			],
			{ colW: [190, 200, 190], rowH: 42, size: 15, highlightRow: 7 }
		),
		note: text(400, 410, '14 true-breeding varieties: 7 pairs, each differing in one character', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 7: the F2 count ────────────────────────────────────────────────────
function counts(): Entities {
	const k = 250 / 787;
	return {
		axis: segment(120, 360, 470, 360, { tone: 'ink', width: 2 }),
		bt: rect(160, 360 - 787 * k, 110, 787 * k, { tone: 'result', fill: 0.5, width: 2 }),
		bd: rect(320, 360 - 277 * k, 110, 277 * k, { tone: 'given', fill: 0.5, width: 2 }),
		nt: text(215, 95, '787', { size: 22, tone: 'result' }),
		nd: text(375, 360 - 277 * k - 18, '277', { size: 22, tone: 'given' }),
		lt: text(215, 385, 'tall', { size: 17 }),
		ld: text(375, 385, 'dwarf', { size: 17 }),
		info: panel(
			510,
			110,
			260,
			['787 ÷ 277 = 2.84', 'about 3 tall : 1 dwarf', 'Dwarf plants are', 'fully dwarf, not medium'],
			{
				title: 'Mendel’s F2',
				size: 16,
				lineH: 34,
				highlight: 1
			}
		)
	};
}

// ── Step 8: factors in pairs ────────────────────────────────────────────────
function factors(): Entities {
	const out: Entities = {
		...pea('f1', 110, 300, 190),
		t1: circle(95, 340, 11, { tone: 'result', filled: true }),
		d1: circle(125, 340, 11, { tone: 'given', filled: true }),
		f1T: text(110, 375, 'F1: one of each', { size: 15 }),
		split: segment(160, 240, 250, 240, { tone: 'muted', width: 2, arrow: 'end' }),
		g1: circle(290, 200, 16, { tone: 'result', filled: true }),
		g2: circle(290, 280, 16, { tone: 'given', filled: true }),
		gT: text(290, 330, 'half the pollen and eggs', { size: 14, bold: false }),
		gT2: text(290, 350, 'carry each factor', { size: 14, bold: false }),
		keyT: text(540, 60, 'tall factor', { size: 15, tone: 'result', anchor: 'start' }),
		keyD: text(680, 60, 'dwarf factor', { size: 15, tone: 'given', anchor: 'start' }),
		keyTc: circle(525, 60, 9, { tone: 'result', filled: true }),
		keyDc: circle(665, 60, 9, { tone: 'given', filled: true })
	};
	const combos: [Tone, Tone, boolean][] = [
		['result', 'result', true],
		['result', 'given', true],
		['given', 'result', true],
		['given', 'given', false]
	];
	combos.forEach(([a, b, tall], i) => {
		const x = 430 + i * 95;
		Object.assign(out, pea(`o${i}`, x, 320, tall ? 190 : 65));
		out[`oa${i}`] = circle(x - 14, 350, 10, { tone: a, filled: true });
		out[`ob${i}`] = circle(x + 14, 350, 10, { tone: b, filled: true });
	});
	out.oT = text(573, 395, '3 tall : 1 dwarf', { size: 18, tone: 'unknown' });
	return out;
}

function otherTraits(): Entities {
	return {
		tab: table(
			90,
			90,
			[
				['F2 of the cross', 'Counted', 'Ratio'],
				['round × wrinkled seeds', '5474 : 1850', '2.96 : 1'],
				['yellow × green seeds', '6022 : 2001', '3.01 : 1'],
				['tall × dwarf stems', '787 : 277', '2.84 : 1']
			],
			{ colW: [260, 200, 160], rowH: 50, size: 16 }
		),
		note: text(400, 340, 'Every one of the seven characters gave close to 3 : 1', {
			size: 17,
			tone: 'unknown'
		})
	};
}

const lesson: LessonInput = {
	id: 'mendels-peas',
	title: 'Mendel’s peas: the monk who counted',
	summary:
		'Cross a tall pea with a dwarf one and every child is tall, not medium. Yet in the next generation dwarf plants come back. Follow Gregor Mendel’s experiments and the counts that showed how traits are passed on.',
	level: 'intermediate',
	minutes: 8,
	version: 1,
	requires: ['fertilisation-in-flowers'],
	metrics: [
		{ key: 'gen', label: 'Generation' },
		{ key: 'ratio', label: 'F2 ratio' }
	],
	goals: [
		{ text: 'Say why the garden pea suited Mendel’s experiments', step: 3 },
		{ text: 'Describe the P, F1 and F2 generations of a cross', step: 6 },
		{ text: 'Work out Mendel’s 3 : 1 ratio from his counts', step: 7 },
		{ text: 'Explain the result with factors that come in pairs', step: 8 }
	],
	steps: [
		{
			short: 'Where did short go?',
			chapter: 'problem',
			title: 'Where did “dwarf” hide?',
			body: [
				'Cross a tall pea plant with a dwarf one. You might expect medium-height children. Instead, <b>every one is tall</b>.',
				'Now let those tall children pollinate themselves and grow their seeds. Most plants are tall, but some are dwarf again, as short as the original grandparent. <b>Where was “dwarf” hiding for a generation?</b>'
			],
			changes: [
				'+ tall × dwarf parents',
				'+ their children: all tall',
				'+ grandchildren, with a question mark'
			],
			metrics: { gen: 'P → F1 → F2', ratio: '?' },
			scene: { entities: generations({ f1: true, f2: true, hideDwarf: true }) }
		},
		{
			short: 'The monk who counted',
			chapter: 'explore',
			title: 'A monk with a garden',
			body: [
				'The first person to answer was <b>Gregor Mendel</b>, a monk at an abbey in Brno, in today’s Czech Republic. For seven years, from 1856 to 1863, he crossed garden peas, $\\textit{Pisum sativum}$, in the abbey garden.',
				'What made him different was that he <b>counted</b> the offspring of every kind, over thousands of plants. He published in 1866, but the work was mostly ignored until three botanists rediscovered it in 1900.'
			],
			changes: ['− plants', '+ timeline: 1856–1863, 1866, 1900'],
			metrics: { gen: '?', ratio: '?' },
			scene: { entities: timeline() }
		},
		{
			short: 'Why peas',
			chapter: 'explore',
			title: 'Why peas were a good choice',
			body: [
				'A pea flower normally pollinates itself: its petals stay closed round the anthers and stigma. So a pea line that has selfed for generations breeds <b>true</b>: tall plants give only tall, dwarf only dwarf.',
				'Peas also show clear either/or differences, grow quickly and give many seeds. Mendel started from 14 true-breeding varieties, in 7 pairs that each differed in one character.'
			],
			changes: ['− timeline', '+ a flower with anthers and stigma picked out', '+ panel: why peas'],
			metrics: { gen: '?', ratio: '?' },
			scene: { entities: whyPeas() }
		},
		{
			short: 'Crossing by hand',
			chapter: 'technique',
			title: 'How to cross two peas',
			body: [
				'To cross two plants, Mendel opened a young flower and removed its anthers before they shed pollen (<b>emasculation</b>), so it could not pollinate itself.',
				'Then he dusted its stigma with pollen from the other parent, taking care that no stray pollen reached it. The seeds that formed in its pod were the first-generation children.'
			],
			changes: [
				'~ the flower’s anthers removed',
				'+ a donor flower, pollen brushed onto the stigma'
			],
			metrics: { gen: 'P', ratio: '?' },
			scene: { entities: handCross() }
		},
		{
			short: 'Seven characters',
			chapter: 'explore',
			title: 'Seven pairs of traits',
			body: [
				'Mendel followed seven <b>characters</b>, each with two clear forms, or <b>traits</b>. Seed shape is round or wrinkled; seed colour yellow or green; stem tall or dwarf.',
				'In every case the same thing happened: the first generation showed only one of the two traits, and the other came back in the next.'
			],
			changes: ['− flowers', '+ table: the seven characters'],
			metrics: { gen: 'P', ratio: '?' },
			scene: { entities: traits() }
		},
		{
			short: 'P and F1',
			chapter: 'explore',
			title: 'Parents and first children',
			body: [
				'Geneticists name the generations. The true-breeding parents are the <b>P</b> (parental) generation. Their children are the <b>F1</b> (first filial) generation.',
				'Tall crossed with dwarf gave an F1 that was <b>all tall</b>, as tall as the tall parent. It made no difference which parent gave the pollen and which the egg.'
			],
			changes: ['− table', '+ P generation and F1, all tall'],
			metrics: { gen: 'F1', ratio: 'all tall' },
			scene: { entities: generations({ f1: true, f2: false }) }
		},
		{
			short: 'The F2 count',
			chapter: 'prove',
			title: 'How do we know? Count them',
			body: [
				'Mendel let the F1 plants pollinate themselves and grew the seeds: the <b>F2</b>. In one experiment he counted <b>787 tall and 277 dwarf</b> plants.',
				'$787 \\div 277 = 2.84$: close to <b>3 tall for every 1 dwarf</b>. And the dwarf plants were fully dwarf, as short as the grandparent. Nothing had blended.'
			],
			callout: {
				kind: 'warn',
				text: 'The old idea of “blending”, that children are an average of their parents, cannot explain this: blended plants would be medium, and dwarf could never come back.'
			},
			changes: ['− plants', '+ bar chart: 787 tall, 277 dwarf', '+ panel: the ratio'],
			metrics: { gen: 'F2', ratio: '2.84 : 1' },
			scene: { entities: counts() }
		},
		{
			short: 'Factors in pairs',
			chapter: 'insight',
			title: 'Mendel’s explanation',
			body: [
				'Mendel proposed that each plant carries <b>two “factors”</b> for a character, one from each parent. The F1 had one tall factor and one dwarf factor, and the tall one showed.',
				'Each pollen grain or egg gets only one of the two, at random. Combine them by chance and, on average, 1 in 4 F2 plants gets two dwarf factors: <b>3 tall : 1 dwarf</b>. Today the factors are called <b>genes</b>.'
			],
			changes: [
				'+ an F1 plant with one factor of each kind',
				'+ the four ways they combine in the F2'
			],
			metrics: { gen: 'F2', ratio: '3 : 1' },
			scene: { entities: factors() }
		},
		{
			short: 'The other traits',
			chapter: 'prove',
			title: 'The same ratio, again and again',
			body: [
				'One count could be luck. Mendel repeated the experiment for all seven characters. Seed shape gave 5474 round to 1850 wrinkled (2.96 : 1); seed colour 6022 yellow to 2001 green (3.01 : 1).',
				'None of the ratios is exactly 3 : 1, because which factor each seed gets is down to chance, like tossing coins. The bigger the count, the closer it tends to come.'
			],
			changes: ['− factors picture', '+ table: Mendel’s counts for three characters'],
			metrics: { gen: 'F2', ratio: '≈ 3 : 1' },
			scene: { entities: otherTraits() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Gregor Mendel</b> crossed garden peas from 1856 to 1863, published in 1866; the work was rediscovered in 1900.</li><li>Peas self-pollinate, so lines breed <b>true</b>; crosses are made by removing anthers (<b>emasculation</b>) and adding chosen pollen.</li><li>Generations: <b>P</b> (parents), <b>F1</b> (children), <b>F2</b> (grandchildren).</li><li>Tall × dwarf: F1 <b>all tall</b>; F2 787 tall : 277 dwarf, about <b>3 : 1</b>. Dwarf hid in the F1 and came back unchanged.</li><li>Explanation: two factors (genes) per character, one from each parent; each gamete carries one.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the words for Mendel’s factors, dominant and recessive, and the Punnett square that predicts 3 : 1.'
			},
			changes: ['+ the whole cross: P, F1 and F2'],
			metrics: { gen: 'P → F1 → F2', ratio: '3 : 1' },
			scene: { entities: generations({ f1: true, f2: true }) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'True-breeding round-seeded peas are crossed with true-breeding wrinkled-seeded peas. What are the F1 seeds like?',
			choices: [
				{ text: 'All round', correct: true },
				{ text: 'All slightly wrinkled, halfway between' },
				{ text: 'Half round, half wrinkled' },
				{ text: '3 round : 1 wrinkled' }
			],
			explain:
				'Round is the trait that shows in the F1, just as tall did; wrinkled reappears only in the F2.'
		},
		{
			kind: 'number',
			question:
				'An F2 from tall × dwarf peas has 400 plants. About how many would you expect to be dwarf?',
			answer: 100,
			tolerance: 0,
			unit: 'plants',
			explain: 'About 1 in 4 F2 plants is dwarf: $400 \\div 4 = 100$.'
		},
		{
			kind: 'choice',
			question: 'Why did Mendel remove the anthers from a flower before crossing it?',
			choices: [
				{ text: 'To make the flower grow bigger seeds' },
				{ text: 'So the flower could not pollinate itself', correct: true },
				{ text: 'To stop insects visiting the flower' }
			],
			explain:
				'Pea flowers normally self-pollinate, so the anthers must go before he adds pollen from the chosen parent.'
		},
		{
			kind: 'choice',
			question:
				'A friend says children are always a blend of their parents. Which of Mendel’s results shows this is wrong?',
			choices: [
				{
					text: 'The F1 of tall × dwarf were all tall, and fully dwarf plants returned in the F2',
					correct: true
				},
				{ text: 'Pea flowers can pollinate themselves' },
				{ text: 'He studied seven characters' },
				{ text: 'His paper was ignored until 1900' }
			],
			explain:
				'Blending would give medium plants, and a blended trait could never return in its original form.'
		}
	]
};

export default lesson;
