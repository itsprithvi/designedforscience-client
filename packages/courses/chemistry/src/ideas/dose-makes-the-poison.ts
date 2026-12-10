import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import { glass, molecule } from '@dfs/kit-chem-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the dose makes the poison (Paracelsus). Health topic: the text
 * explains what agencies and studies report and never gives advice.
 *
 * Built from generic shapes: the two bottles (rects), the dose axes (segment
 * + coloured rect zones + text ticks), the pointer (segment + polygon), the
 * orange (filled circle), the vitamin C box (rect + text).
 *
 * Numbers and sources:
 * - Paracelsus (1493–1541), Septem Defensiones, 1538: paraphrased.
 * - Caffeine: EFSA (2015): up to 400 mg a day raises no safety concern for
 *   healthy adults (pregnancy excluded); about 90 mg in a 200 mL cup of
 *   filter coffee. US FDA (2018): toxic effects such as seizures with rapid
 *   intake of about 1200 mg. Fatal cases are usually several grams, often
 *   from pills or pure powder; about 10 g is the figure usually quoted.
 * - Botulinum toxin: estimated lethal dose for a 70 kg adult about
 *   0.09–0.15 µg injected (Arnon et al., JAMA 2001). A grain of table salt:
 *   a 0.3 mm cube, 0.027 mm³ × 2.16 mg/mm³ ≈ 0.06 mg = 60 µg.
 *   10 g ÷ 0.1 µg = 10^8: about a hundred million times.
 * - Water: kidneys clear roughly 1 litre an hour at most; drinking several
 *   litres in a few hours has caused fatal hyponatraemia.
 * - Formulas: H2O, NaCl, CH3COOH, C6H8O7 (citric acid), C8H10N4O2
 *   (caffeine), C6H8O6 (ascorbic acid).
 */

type Entities = Record<string, Entity>;

function tag(x: number, y: number): Entities {
	return {
		tagBox: rect(x, y, 170, 34, { tone: 'error', fill: 0.12, width: 2 }),
		tagText: text(x + 85, y + 17, 'COMMON IDEA', { size: 16, tone: 'error' })
	};
}

/** A bottle with its body from (x, y) to (x + 120, y + 180). */
function bottle(id: string, x: number, y: number, tone: Tone, words: [string, string]): Entities {
	return {
		[`${id}Neck`]: rect(x + 38, y - 40, 44, 40, { tone, fill: 0.2, width: 2 }),
		[`${id}Body`]: rect(x, y, 120, 180, { tone, fill: 0.2, width: 2 }),
		[`${id}Lab`]: text(x + 60, y + 78, words[0], { size: 17, tone }),
		[`${id}Lab2`]: text(x + 60, y + 102, words[1], { size: 17, tone })
	};
}

// ── Step 1: natural vs chemical ─────────────────────────────────────────────
function myth(): Entities {
	return {
		...tag(40, 24),
		...bottle('a', 150, 120, 'result', ['100 %', 'natural']),
		aL: text(210, 330, '“safe”', { size: 20, tone: 'error' }),
		...bottle('b', 530, 120, 'muted', ['contains', 'chemicals']),
		bL: text(590, 330, '“harmful”', { size: 20, tone: 'error' }),
		claim: text(400, 395, '“Chemicals are bad; natural things are safe.”', {
			size: 22,
			tone: 'error',
			w: 700
		})
	};
}

// ── Step 2: the dose axis ───────────────────────────────────────────────────
function doseAxis(): Entities {
	return {
		head: text(400, 60, 'One substance, more and more of it', { size: 20, w: 600 }),
		z1: rect(80, 180, 250, 50, { tone: 'result', fill: 0.35, width: 1.5 }),
		z1L: text(205, 205, 'no harm', { size: 17 }),
		z2: rect(330, 180, 230, 50, { tone: 'accent', fill: 0.35, width: 1.5 }),
		z2L: text(445, 205, 'harmful', { size: 17 }),
		z3: rect(560, 180, 180, 50, { tone: 'error', fill: 0.35, width: 1.5 }),
		z3L: text(650, 205, 'deadly', { size: 17 }),
		axis: segment(80, 260, 750, 260, { arrow: 'end', width: 3 }),
		axisL: text(415, 290, 'dose: how much gets into your body', { size: 17, bold: false, w: 500 }),
		quote: text(400, 355, 'Paracelsus, 1538 (paraphrased):', { size: 17, tone: 'accent' }),
		quote2: text(400, 382, '“Everything is a poison; only the dose decides.”', {
			size: 19,
			tone: 'accent'
		})
	};
}

// ── Step 3: everything is chemicals ─────────────────────────────────────────
function everything(): Entities {
	return {
		water: molecule(115, 190, 'water', { r: 26, label: '$\\ce{H2O}$' }),
		waterL: text(115, 290, 'you: more than', { size: 16 }),
		waterL2: text(115, 312, 'half water', { size: 16 }),
		tab: table(
			230,
			70,
			[
				['In…', 'a chemical in it', 'formula'],
				['water', 'water', '$\\ce{H2O}$'],
				['table salt', 'sodium chloride', '$\\ce{NaCl}$'],
				['vinegar', 'ethanoic (acetic) acid', '$\\ce{CH3COOH}$'],
				['lemon juice', 'citric acid', '$\\ce{C6H8O7}$'],
				['coffee, tea', 'caffeine', '$\\ce{C8H10N4O2}$']
			],
			{ colW: [130, 220, 180], rowH: 44 }
		),
		cap: text(400, 380, 'Natural or made in a factory, it is all chemicals.', { size: 18, w: 700 })
	};
}

// ── Step 4: caffeine dose slider ────────────────────────────────────────────
const AX0 = 80;
const DEC = 640 / 3; // 10 mg … 10 000 mg over 640 units
const xOf = (mg: number) => AX0 + (Math.log10(mg) - 1) * DEC;
const fmtMg = (mg: number) =>
	mg >= 1000 ? `${(mg / 1000).toLocaleString('en-US')} g` : `${mg} mg`;

function caffeine(mgIn: number) {
	const mg = Math.max(10, Math.min(10000, mgIn));
	const cups = mg / 90;
	const cupText =
		cups < 1
			? `about ${cups.toFixed(1)} of a cup`
			: `about ${Math.round(cups)} cup${Math.round(cups) === 1 ? '' : 's'}`;
	const zone =
		mg <= 400
			? 'Within EFSA’s figure: no safety concern for healthy adults in a day'
			: mg < 1200
				? 'Above EFSA’s daily figure for healthy adults'
				: mg < 5000
					? 'FDA: toxic effects such as seizures reported with ~1.2 g taken quickly'
					: 'Fatal cases reported, usually from pills or pure powder';
	const tone: Tone = mg <= 400 ? 'result' : mg < 1200 ? 'given' : mg < 5000 ? 'accent' : 'error';
	const px = xOf(mg);
	return {
		scene: {
			entities: {
				read: text(400, 50, `Caffeine: ${fmtMg(mg)} ≈ ${cupText} of filter coffee`, {
					size: 20,
					w: 720
				}),
				zoneL: text(400, 90, zone, { size: 17, w: 720, tone }),
				t10: text(xOf(10), 160, '10 mg', { size: 15, bold: false }),
				t100: text(xOf(100), 160, '100 mg', { size: 15, bold: false }),
				t1000: text(xOf(1000), 160, '1 g', { size: 15, bold: false }),
				t10000: text(xOf(10000), 160, '10 g', { size: 15, bold: false }),
				z1: rect(xOf(10), 180, xOf(400) - xOf(10), 40, { tone: 'result', fill: 0.35, width: 1.5 }),
				z2: rect(xOf(400), 180, xOf(1200) - xOf(400), 40, {
					tone: 'given',
					fill: 0.35,
					width: 1.5
				}),
				z3: rect(xOf(1200), 180, xOf(5000) - xOf(1200), 40, {
					tone: 'accent',
					fill: 0.35,
					width: 1.5
				}),
				z4: rect(xOf(5000), 180, xOf(10000) - xOf(5000), 40, {
					tone: 'error',
					fill: 0.35,
					width: 1.5
				}),
				z1L: text((xOf(10) + xOf(400)) / 2, 245, 'EFSA daily figure', { size: 15 }),
				z2L: text((xOf(400) + xOf(1200)) / 2, 275, 'above it', { size: 15 }),
				z3L: text((xOf(1200) + xOf(5000)) / 2, 245, 'toxic effects', { size: 15 }),
				z4L: text((xOf(5000) + xOf(10000)) / 2, 275, 'deaths', { size: 15 }),
				ptr: segment(px, 172, px, 228, { width: 4, tone: 'ink' }),
				note: text(400, 350, 'What food-safety agencies report, not advice:', {
					size: 16,
					bold: false
				}),
				note2: text(400, 374, 'children, pregnancy and some medicines change the numbers.', {
					size: 16,
					bold: false
				})
			}
		}
	};
}

// ── Step 5: vitamin C, two sources ──────────────────────────────────────────
function vitaminC(lab: boolean): Entities {
	return {
		orange: circle(160, 200, 70, { tone: 'accent', filled: true, alpha: lab ? 0.3 : 1 }),
		orangeL: text(160, 300, 'from an orange', { size: 17, alpha: lab ? 0.4 : 1 }),
		flask: glass('conical', 640, 270, { fill: 0.5, liquid: 'given', alpha: lab ? 1 : 0.3 }),
		flaskL: text(640, 300, 'made in a factory', { size: 17, alpha: lab ? 1 : 0.4 }),
		box: rect(300, 150, 200, 100, { tone: 'result', fill: 0.15, width: 2 }),
		formula: text(400, 185, '$\\ce{C6H8O6}$', { size: 26 }),
		name: text(400, 225, 'vitamin C', { size: 16, bold: false }),
		inA: segment(235, 200, 295, 200, { arrow: 'end', width: 3, alpha: lab ? 0 : 1 }),
		inB: segment(570, 200, 505, 200, { arrow: 'end', width: 3, alpha: lab ? 1 : 0 }),
		cap: text(400, 370, 'Same atoms, same arrangement: the very same molecule.', {
			size: 18,
			w: 700,
			tone: 'result'
		})
	};
}

// ── Step 6: how much it takes ───────────────────────────────────────────────
const G0 = 80;
const GDEC = 640 / 11; // 10^−7 g … 10^4 g
const gx = (g: number) => G0 + (Math.log10(g) + 7) * GDEC;

function potency(): Entities {
	const ticks: [string, number][] = [
		['0.1 µg', 1e-7],
		['10 µg', 1e-5],
		['1 mg', 1e-3],
		['0.1 g', 1e-1],
		['10 g', 1e1],
		['1 kg', 1e3]
	];
	const out: Entities = {
		head: text(400, 40, 'Roughly how much can kill an adult (log scale)', { size: 19, w: 700 }),
		axis: segment(G0, 220, 760, 220, { arrow: 'end', width: 3 })
	};
	ticks.forEach(([l, g], i) => {
		out[`tk${i}`] = segment(gx(g), 212, gx(g), 228, { width: 2 });
		out[`tl${i}`] = text(gx(g), 250, l, { size: 15, bold: false });
	});
	const mark = (
		id: string,
		g: number,
		tone: Tone,
		words: string[],
		up: boolean,
		anchor: 'start' | 'middle' | 'end'
	) => {
		out[id] = circle(gx(g), 220, 8, { tone, filled: true });
		words.forEach((w, i) => {
			const y = up ? 160 - 22 * (words.length - 1 - i) : 300 + 22 * i;
			out[`${id}L${i}`] = text(gx(g), y, w, { size: 16, tone, anchor });
		});
		out[`${id}S`] = segment(gx(g), up ? 172 : 268, gx(g), up ? 208 : 232, { width: 1.5, tone });
	};
	mark(
		'bot',
		1e-7,
		'error',
		['botulinum toxin (from bacteria):', 'about 0.1 µg, injected'],
		true,
		'start'
	);
	mark('salt', 6e-5, 'muted', ['for scale: one grain', 'of salt is about 60 µg'], false, 'middle');
	mark('caf', 10, 'accent', ['caffeine: about 10 g'], true, 'middle');
	mark('wat', 6000, 'blue', ['water: several litres', 'within a few hours'], false, 'end');
	return out;
}

// ── Step 7: what it does not say ────────────────────────────────────────────
function notSay(): Entities {
	return {
		wrong: panel(
			40,
			70,
			340,
			['✗ natural means safe', '✗ “chemical” means harmful', '✗ all substances are equally risky'],
			{
				title: 'Not what it says',
				size: 17
			}
		),
		right: panel(
			420,
			70,
			340,
			['✓ everything is chemicals', '✓ harm depends on the dose', '✓ and on the substance'],
			{
				title: 'What it says',
				size: 17,
				highlight: 1
			}
		),
		fine: text(400, 320, 'What counts as a big dose depends hugely on the substance:', {
			size: 16,
			bold: false
		}),
		fine2: text(400, 344, 'by the amount that can kill, injected botulinum toxin is about', {
			size: 16,
			bold: false
		}),
		fine3: text(400, 368, 'a hundred million times more potent than swallowed caffeine.', {
			size: 16,
			bold: false
		})
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['what-is-chemistry', 'compounds-and-molecules'],
	lesson: {
		id: 'dose-makes-the-poison',
		title: '“Chemical-free”? The dose makes the poison',
		summary:
			'“Natural” sounds safe and “chemicals” sound scary. But everything, you included, is made of chemicals, and water can kill while one of nature’s own toxins is the deadliest known.',
		level: 'beginner',
		minutes: 6,
		requires: [],
		version: 1,
		goals: [
			{ text: 'State what “the dose makes the poison” means', step: 2 },
			{ text: 'Explain why everything is made of chemicals', step: 3 },
			{ text: 'Explain why a molecule’s source does not change it', step: 5 },
			{ text: 'Compare how much of different substances causes harm', step: 6 }
		],
		metrics: [],
		steps: [
			{
				short: 'Natural or not',
				chapter: 'problem',
				title: 'Are “chemicals” the bad guys?',
				body: [
					'Shop shelves are full of labels like <b>“chemical-free”</b> and <b>“100 % natural”</b>. The idea behind them is common: chemicals are harmful, and natural things are safe.',
					'Is that how harm really works?'
				],
				changes: ['+ two bottles', '+ the common idea'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'The dose makes the poison',
				body: [
					'<b>Everything is made of chemicals, natural or not, and whether a substance harms you depends mainly on how much of it gets into your body: the dose.</b>',
					'Around 1538 the physician Paracelsus put it this way: everything is a poison, and only the dose decides whether it harms. A tiny amount of a substance may do nothing; a large amount of the same substance can kill.'
				],
				changes: ['− the bottles', '+ a dose scale'],
				scene: { entities: doseAxis() }
			},
			{
				short: 'All chemicals',
				chapter: 'explore',
				title: 'Everything is chemicals',
				body: [
					'A <b>chemical</b> is any substance with a definite make-up of atoms. Water is a chemical ($\\ce{H2O}$). So is the salt on your table, the acids in vinegar and lemons, and the caffeine in coffee and tea.',
					'Your body is chemicals too: more than half of it is water. A truly “chemical-free” product would be an empty bottle (and even then the bottle is made of chemicals).'
				],
				changes: ['− the dose scale', '+ a water molecule', '+ everyday chemicals'],
				scene: { entities: everything() }
			},
			{
				short: 'Turn up the dose',
				chapter: 'explore',
				title: 'One substance, many doses',
				body: [
					'Drag the slider to change how much caffeine is taken. A 200 mL cup of filter coffee has about 90 mg. The European food-safety agency (EFSA) says up to 400 mg a day raises no safety concern for healthy adults.',
					'The US Food and Drug Administration (FDA) reports seizures when about 1200 mg is taken quickly, and deaths have happened at several grams, usually from pills or pure powder. <b>Same molecule; only the dose changed.</b>'
				],
				changes: ['− the table', '+ a caffeine dose scale', '+ slider: dose'],
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'mg',
							label: 'Caffeine (mg)',
							min: 10,
							max: 10000,
							value: 90,
							snaps: [10, 30, 90, 200, 400, 800, 1200, 3000, 6000, 10000]
						}
					]
				},
				scene: caffeine(90).scene,
				live: (v) => caffeine(Math.round(Number(v.mg)))
			},
			{
				short: 'Natural vs made',
				chapter: 'explore',
				title: 'A molecule doesn’t remember where it came from',
				body: [
					'Vitamin C from an orange and vitamin C made in a factory are <b>the same molecule</b>, $\\ce{C6H8O6}$. Switch between them: same atoms, same arrangement, same effect in your body.',
					'So “natural” versus “synthetic” tells you where a substance came from, not whether it is safe. What matters is which substance it is, and how much.'
				],
				changes: ['− the caffeine scale', '+ vitamin C from two sources', '+ toggle: source'],
				interact: {
					kind: 'toggle',
					key: 'source',
					label: 'Source',
					value: 'orange',
					options: [
						{ value: 'orange', label: 'An orange' },
						{ value: 'factory', label: 'A factory' }
					]
				},
				scene: { entities: vitaminC(false) },
				live: (v) => ({ scene: { entities: vitaminC(String(v.source) === 'factory') } })
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'Nature’s deadliest, and too much water',
				body: [
					'The most toxic substance known is natural. <b>Botulinum toxin</b>, made by bacteria, can kill an adult at an estimated 0.1 µg when injected: far less than one grain of salt. Yet doctors inject tiny, carefully measured amounts of it (as Botox) to treat muscle spasms.',
					'At the other end is water. Kidneys can clear roughly 1 litre an hour at most, and drinking several litres within a few hours has killed people by diluting the salt in their blood.'
				],
				changes: ['− the vitamin C', '+ a log scale of deadly amounts'],
				scene: { entities: potency() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Dose matters, and so does the substance',
				body: [
					'The dose is not the only thing that matters. Substances differ hugely in how much it takes to harm: by the amount that can kill, injected botulinum toxin is about a hundred million times more potent than swallowed caffeine. Body size, age, how a substance gets in, and how long you are exposed matter too.'
				],
				callout: {
					kind: 'warn',
					text: '“Natural” does not mean safe, and “chemical” does not mean harmful. A second mix-up: “the dose makes the poison” does not mean every substance is equally risky, or that small amounts of anything are always fine.'
				},
				changes: ['− the log scale', '+ what it does and does not say'],
				scene: { entities: notSay() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Everything is made of chemicals: water, salt, oranges and you.</li><li>Whether a substance harms depends mainly on the dose: how much gets in.</li><li>Natural is not the same as safe: botulinum toxin is natural, and too much water can kill.</li><li>A molecule is the same whether it comes from a plant or a factory.</li></ul>'
				],
				changes: ['− the panels', '+ the dose scale'],
				scene: { entities: doseAxis() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'A shampoo bottle says “chemical-free”. What is true?',
				choices: [
					{ text: 'It contains only natural ingredients, so no chemicals' },
					{ text: 'It is safer than any other shampoo' },
					{ text: 'Everything in it, water included, is made of chemicals', correct: true },
					{ text: 'It must contain only water' }
				],
				explain:
					'Every substance, natural or not, is a chemical, so “chemical-free” cannot be literally true.'
			},
			{
				kind: 'choice',
				question: 'How does vitamin C made in a factory compare with vitamin C from an orange?',
				choices: [
					{ text: 'It is the same molecule, so it acts the same in your body', correct: true },
					{ text: 'It is a weaker copy of the natural one' },
					{ text: 'It is more dangerous because it is synthetic' }
				],
				explain:
					'Both are $\\ce{C6H8O6}$ with the same arrangement of atoms; a molecule does not carry a record of where it came from.'
			},
			{
				kind: 'choice',
				question: 'Which is closest to what “the dose makes the poison” means?',
				choices: [
					{ text: 'Natural substances are never harmful' },
					{ text: 'Any amount of a toxic substance will kill you' },
					{ text: 'All substances are equally dangerous' },
					{
						text: 'Whether something harms you depends on how much of it gets into your body',
						correct: true
					}
				],
				explain:
					'Even water is harmful in a big enough dose, and even a potent toxin can be used safely in tiny, controlled amounts.'
			}
		]
	}
};

export default study;
