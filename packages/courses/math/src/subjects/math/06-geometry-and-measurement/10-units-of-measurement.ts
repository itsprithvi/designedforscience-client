import type { Entity } from '@dfs/engine';
import {
	arc,
	balance,
	bar,
	circle,
	numberLine,
	panel,
	placeChart,
	polygon,
	rect,
	ruler,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/10-units-of-measurement.md
 * The two kitchen scales (ids scL…, scR…) and the balance `bal` keep their
 * ids from step 1 to step 8, so the bag's display and the balance change in
 * place. Hand spans are drawn as arcs; the bag, parcel, rice and everyday
 * objects are simple polygons.
 */

type Entities = Record<string, Entity>;

/* ---------- Steps 1 and 8: two kitchen scales and a balance ---------- */

/** A kitchen scale centred at x with a display reading `reading`. */
function scale(id: string, x: number, reading: string, lit = false): Entities {
	return {
		[`${id}p`]: rect(x - 60, 290, 120, 12, { tone: 'muted', fill: 0.5 }),
		[`${id}b`]: rect(x - 70, 302, 140, 70, { tone: 'muted', fill: 0.2 }),
		[`${id}d`]: rect(x - 50, 314, 100, 42, { tone: lit ? 'result' : 'ink', fill: 0.08 }),
		[`${id}t`]: text(x, 335, reading, { size: 22, tone: lit ? 'result' : 'ink' })
	};
}

/** School bag sitting on the left scale (platform top y = 290). */
function schoolBag(x: number): Entities {
	return {
		bag: polygon([x - 45, 290, x + 45, 290, x + 40, 200, x - 40, 200], {
			tone: 'blue',
			fill: 0.45,
			label: 'bag'
		}),
		strap: polygon([x - 22, 200, x - 18, 175, x + 18, 175, x + 22, 200], {
			open: true,
			tone: 'blue',
			fill: 0,
			width: 4
		})
	};
}

/** Parcel sitting on the right scale. */
function parcel(x: number): Entities {
	return {
		box: rect(x - 50, 205, 100, 85, { tone: 'given', fill: 0.45, label: 'parcel' }),
		tape: segment(x, 205, x, 230, { width: 3, tone: 'muted' })
	};
}

const SX_L = 110;
const SX_R = 690;

/* ---------- Steps 4 and 9: the prefix table ---------- */

const b = (u: string) => `$\\mathbf{${u}}$`;
const PREFIX_ROWS = [
	['', 'kilo- (× 1000)', 'base unit', 'centi- (÷ 100)', 'milli- (÷ 1000)'],
	['length (metre, m)', b('km'), b('m'), b('cm'), b('mm')],
	['mass (gram, g)', b('kg'), b('g'), '—', b('mg')],
	['capacity (litre, L)', 'kL', b('L'), '—', b('mL')]
];
const prefixTable = (y: number) =>
	table(40, y, PREFIX_ROWS, { colW: [190, 135, 115, 135, 145], rowH: 40, size: 16 });

/* ---------- Step 6: rice bags ---------- */

/** A sack of rice standing on y = 330, `h` tall. */
const sack = (x: number, h: number, o: Record<string, unknown> = {}) =>
	polygon([x - 55, 330, x + 55, 330, x + 48, 330 - h, x - 48, 330 - h], {
		tone: 'given',
		fill: 0.45,
		...o
	});

/* ---------- Step 7: place chart ---------- */

const HEADS = ['thousands', 'hundreds', 'tens', 'ones', 'tenths'];

const lesson: LessonInput = {
	id: 'units-of-measurement',
	title: 'Length, mass, capacity; converting units',
	summary:
		'Is 2.5 kg more or less than 2300 g? Learn the three prefixes that make every metric conversion the same.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['decimals-and-place-value'],
	metrics: [
		{ key: 'bag', label: 'Bag' },
		{ key: 'box', label: 'Parcel' },
		{ key: 'unit', label: 'Unit' }
	],
	goals: [
		{ text: 'Know that measuring means counting copies of a unit', step: 2 },
		{
			text: 'Know the metric units for length, mass and capacity and the prefixes kilo-, centi-, milli-',
			step: 4
		},
		{ text: 'Convert between units, and know when to multiply and when to divide', step: 7 }
	],
	steps: [
		{
			short: 'Which is heavier?',
			chapter: 'problem',
			title: '2.5 kg or 2300 g?',
			body: [
				'Your bag weighs 2.5 kg. A parcel weighs 2300 g.',
				'2300 looks much bigger than 2.5. But is the parcel really heavier?'
			],
			changes: ['+ two scales with different units'],
			metrics: { bag: '2.5 kg', box: '2300 g', unit: '?' },
			scene: {
				entities: {
					...scale('scL', SX_L, '2.5 kg'),
					...schoolBag(SX_L),
					...scale('scR', SX_R, '2300 g'),
					...parcel(SX_R),
					bal: balance(400, 170, 0, 0, { w: 160, leftItems: 0, rightItems: 0, sign: false }),
					q: text(400, 100, '?', { size: 40, tone: 'unknown' })
				}
			}
		},
		{
			short: 'What measuring means',
			chapter: 'explore',
			title: 'Measuring is counting units',
			body: [
				'To measure something, you choose a <b>unit</b> and count how many copies fit. This table is 8 of one person’s hand spans, but 10 of a smaller hand’s spans.',
				'Hands are different sizes, so people agreed on fixed units that are the same everywhere. For length the main one is the <b>metre</b> (m). The table is 1.5 m long.'
			],
			changes: ['− scales', '+ table measured by hand spans, then a metre ruler'],
			metrics: { bag: '2.5 kg', box: '2300 g', unit: '?' },
			scene: {
				entities: {
					table: rect(100, 222, 600, 16, { tone: 'given', fill: 0.6 }),
					...Object.fromEntries(
						Array.from({ length: 8 }, (_, i) => [
							`big${i}`,
							arc(137.5 + 75 * i, 222, 37.5, 180, 0, { tone: 'accent' })
						])
					),
					...Object.fromEntries(
						Array.from({ length: 8 }, (_, i) => [
							`bn${i}`,
							text(137.5 + 75 * i, 205, String(i + 1), { size: 14, tone: 'accent' })
						])
					),
					...Object.fromEntries(
						Array.from({ length: 10 }, (_, i) => [
							`small${i}`,
							arc(130 + 60 * i, 238, 30, 180, 360, { tone: 'blue' })
						])
					),
					...Object.fromEntries(
						Array.from({ length: 10 }, (_, i) => [
							`sn${i}`,
							text(130 + 60 * i, 253, String(i + 1), { size: 14, tone: 'blue' })
						])
					),
					bigL: text(100, 160, 'big hand: 8 spans', { size: 18, tone: 'accent', anchor: 'start' }),
					smallL: text(100, 292, 'smaller hand: 10 spans', {
						size: 18,
						tone: 'blue',
						anchor: 'start'
					}),
					// The second ruler drops a row so the shared "100" labels don't collide.
					m1: ruler(100, 304, 400, 0, 100, { major: 10, minor: 5, unit: 'cm' }),
					m2: ruler(500, 354, 200, 100, 150, { major: 10, minor: 5, unit: 'cm', alpha: 0.45 }),
					mL: text(400, 418, 'a 1 m ruler fits 1.5 times: the table is 1.5 m', {
						size: 18,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Bigger and smaller units',
			chapter: 'explore',
			title: 'Kilometres, metres, centimetres, millimetres',
			body: [
				'Cut a metre into 100 equal pieces: each is a <b>centimetre</b> (cm), about the width of a fingernail. Cut a centimetre into 10: each is a <b>millimetre</b> (mm).',
				'Put 1000 metres end to end: that is a <b>kilometre</b> (km), about a 12-minute walk.'
			],
			changes: ['− table', '+ zoomable metre ruler'],
			metrics: { bag: '2.5 kg', box: '2300 g', unit: '?' },
			scene: {
				entities: {
					mL: text(400, 42, '1 m = 100 cm', { size: 18 }),
					m1: ruler(100, 62, 600, 0, 100, { major: 10, minor: 10, unit: 'cm' }),
					zoom: rect(100, 62, 60, 46, { tone: 'accent', fill: 0.15, width: 2.5 }),
					z1: segment(100, 108, 150, 180, { dashed: true, width: 1.5, tone: 'accent' }),
					z2: segment(160, 108, 650, 180, { dashed: true, width: 1.5, tone: 'accent' }),
					m2: ruler(150, 180, 500, 0, 10, { major: 1, minor: 10, unit: 'cm' }),
					m2L: text(400, 250, 'zoom in: 1 cm = 10 mm', { size: 18, tone: 'accent' }),
					road: numberLine({ x: 100, y: 340, width: 600, min: 0, max: 1000, step: 100 }),
					step: rect(100, 326, 4, 14, { tone: 'result', fill: 1, width: 1 }),
					roadL: text(400, 296, 'zoom out: 1 km = 1000 m, and 1 m is one tiny step', {
						size: 18,
						tone: 'result'
					}),
					roadU: text(400, 400, 'metres along a 1 km road', {
						size: 16,
						tone: 'muted',
						bold: false
					})
				}
			}
		},
		{
			short: 'Three prefixes',
			chapter: 'explore',
			title: 'The same three words for everything',
			body: [
				'<b>Mass</b> is how much stuff is in something; you feel it as heaviness. It is measured in <b>grams</b> (g). <b>Capacity</b> is how much a container holds, measured in <b>litres</b> (L).',
				'The same front words work for all of them. <b>kilo-</b> means 1000 of: 1 kg = 1000 g. <b>centi-</b> means one hundredth of: 1 cm is $\\frac{1}{100}$ m. <b>milli-</b> means one thousandth of: 1 mL is $\\frac{1}{1000}$ L.'
			],
			callout: {
				kind: 'tip',
				text: 'Learn three prefixes, and you know every metric unit. A tonne is 1000 kg.'
			},
			changes: ['− ruler', '+ prefix table with everyday examples'],
			metrics: { bag: '2.5 kg', box: '2300 g', unit: '?' },
			scene: {
				entities: {
					prefixes: prefixTable(30),
					// Paperclip: a wire bent into nested loops.
					clip: polygon(
						[132, 330, 132, 270, 140, 262, 152, 270, 152, 340, 144, 350, 124, 340, 124, 280],
						{ open: true, tone: 'muted', fill: 0, width: 3 }
					),
					clipL: text(138, 380, 'paperclip: about 1 g', { size: 16 }),
					rice: sack(340, 90, { label: 'rice' }),
					riceL: text(340, 380, 'bag of rice: 1 kg', { size: 16 }),
					spoon: circle(530, 300, 18, { tone: 'muted', filled: true }),
					spoonH: segment(545, 290, 610, 255, { width: 6, tone: 'muted' }),
					spoonL: text(560, 380, 'teaspoon: 5 mL', { size: 16 }),
					bottle: rect(690, 270, 50, 80, { tone: 'blue', fill: 0.3 }),
					neck: rect(703, 250, 24, 20, { tone: 'blue', fill: 0.3 }),
					cap: rect(700, 240, 30, 10, { tone: 'ink', fill: 0.6 }),
					bottleL: text(715, 380, 'bottle: 1 L', { size: 16 })
				}
			}
		},
		{
			short: 'Why multiply?',
			chapter: 'derive',
			title: 'Big unit to small unit',
			body: [
				'How many centimetres in 3 m? Each metre is 100 cm, so 3 m is 3 groups of 100: <b>3 × 100 = 300 cm</b>. Changing to a <b>smaller</b> unit means <b>more</b> pieces, so you <b>multiply</b>.',
				'Going the other way, 450 cm makes 4 full metres and half of another. You are making groups of 100, so you <b>divide</b>: 450 ÷ 100 = <b>4.5 m</b>.'
			],
			changes: ['− prefix table', '+ metre bars split into centimetres'],
			metrics: { bag: '2.5 kg', box: '2300 g', unit: '?' },
			scene: {
				entities: {
					...Object.fromEntries(
						[0, 1, 2].flatMap((i): [string, Entity][] => [
							[
								`mb${i}`,
								// 25-unit gaps keep the end labels of neighbouring bars apart.
								ruler(112 + 200 * i, 62, 175, 100 * i, 100 * (i + 1), {
									major: 50,
									minor: 50,
									unit: i === 2 ? 'cm' : undefined
								})
							],
							[`ml${i}`, text(199.5 + 200 * i, 42, '1 m', { size: 18, tone: 'accent' })]
						])
					),
					up: panel(170, 125, 460, ['3 m = 3 groups of 100 cm', '= 3 × 100 cm = 300 cm'], {
						highlight: 1
					}),
					strip: bar(130, 285, 540, 5, {
						widths: [100, 100, 100, 100, 50],
						shaded: 4,
						tone: 'blue',
						partLabels: ['100 cm', '100 cm', '100 cm', '100 cm', '50 cm'],
						label: '450 cm',
						below: '4 full metres and half a metre'
					}),
					down: panel(200, 372, 400, ['450 cm = 450 ÷ 100 m = 4.5 m'], { highlight: 0 })
				}
			}
		},
		{
			short: 'Kilograms to grams',
			chapter: 'predict',
			title: 'How many grams is 2.5 kg?',
			body: [
				'1 kg is 1000 g. Your bag is 2.5 kg: two full kilograms and half of another.',
				'How many grams is that?'
			],
			callout: {
				kind: 'warn',
				text: 'Going to a smaller unit always gives a bigger number. If your answer got smaller, you divided when you should have multiplied.'
			},
			changes: ['− metre bars', '+ 2.5 bags of rice'],
			metrics: { bag: '2.5 kg', box: '2300 g', unit: '?' },
			predict: {
				question: '2.5 kg = ? g',
				choices: [
					{
						text: '25 g',
						hint: 'Grams are tiny. Can 25 paperclips weigh as much as two bags of rice?'
					},
					{ text: '250 g', hint: 'Each whole kilogram alone is 1000 g.' },
					{ text: '2500 g', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						r0: sack(140, 150, { label: '1 kg' }),
						r1: sack(300, 150, { label: '1 kg' }),
						r2: sack(460, 75, { label: '½ kg' }),
						r0g: text(140, 360, '1000 g', { size: 18 }),
						r1g: text(300, 360, '1000 g', { size: 18 }),
						r2g: text(460, 360, revealed ? '500 g' : '?', {
							size: 18,
							tone: revealed ? 'ink' : 'unknown'
						}),
						work: panel(
							560,
							150,
							215,
							revealed ? ['2.5 kg = ? g', '2.5 × 1000 = 2500 g'] : ['2.5 kg = ? g'],
							{ highlight: revealed ? 1 : undefined }
						)
					}
				}
			})
		},
		{
			short: 'The place chart shortcut',
			chapter: 'technique',
			title: 'Multiplying by 1000 moves digits',
			body: [
				'Multiplying by 10 moves every digit one place to the left. Multiplying by 1000 is three times × 10, so every digit moves <b>three places</b> left.',
				'2.5 becomes 2500. Dividing by 1000 moves digits three places right: 2300 g ÷ 1000 = 2.3 kg.'
			],
			changes: ['− rice bags', '+ place chart with digits shifting'],
			metrics: { bag: '2500 g', box: '2300 g', unit: 'g' },
			scene: {
				entities: {
					before: placeChart(40, 30, HEADS, [null, null, null, '2', '5'], {
						colW: 95,
						h: 110,
						pointAfter: 3,
						highlight: [3, 4]
					}),
					...Object.fromEntries(
						[0, 1, 2].map((i) => [
							`x10_${i}`,
							text(135 + 95 * i, 180, '× 10', { size: 16, tone: 'accent' })
						])
					),
					shift: segment(375, 200, 90, 200, { arrow: 'end', width: 3, tone: 'accent' }),
					shiftL: text(232, 220, '3 places left', { size: 15, tone: 'accent', bold: false }),
					after: placeChart(40, 245, HEADS, ['2', '5', '0', '0', null], {
						colW: 95,
						h: 110,
						pointAfter: 3,
						highlight: [0, 1]
					}),
					work: panel(555, 140, 225, ['$2.5 \\times 1000 = 2500$', '$2300 \\div 1000 = 2.3$'], {
						title: 'Shift the digits',
						highlight: 0
					}),
					res: text(282, 395, '2.5 kg = 2500 g', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Compare fairly',
			chapter: 'technique',
			title: 'Same units, then compare',
			body: [
				'Now both are in grams: the bag is 2500 g and the parcel is 2300 g. The <b>bag is heavier</b>, by 2500 − 2300 = 200 g.',
				'You could also change both to kilograms: 2.5 kg and 2.3 kg. The answer is the same. What matters is that the units match.'
			],
			changes: ['~ bag display 2.5 kg → 2500 g', '+ balance tilting toward the bag'],
			metrics: { bag: '2500 g', box: '2300 g', unit: 'g' },
			scene: {
				entities: {
					...scale('scL', SX_L, '2500 g', true),
					...schoolBag(SX_L),
					...scale('scR', SX_R, '2300 g', true),
					...parcel(SX_R),
					bal: balance(400, 130, 2500, 2300, {
						w: 200,
						leftItems: 1,
						rightItems: 1,
						sensitivity: 0.04,
						sign: false,
						leftTone: 'blue',
						leftLabel: 'bag',
						rightLabel: 'parcel'
					}),
					diff: text(400, 400, '2500 g − 2300 g = 200 g', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Measuring is counting how many units fit.</li><li>kilo- = 1000; centi- = $\\frac{1}{100}$; milli- = $\\frac{1}{1000}$. These work for metres, grams and litres.</li><li>1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 L = 1000 mL.</li><li>To a smaller unit: multiply. To a bigger unit: divide.</li><li>Always change to the same unit before you compare.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use these units to measure around a shape (perimeter) and inside it (area).'
			},
			changes: ['+ conversion arrows'],
			metrics: { bag: '2500 g', box: '2300 g', unit: 'g' },
			scene: {
				entities: {
					prefixes: prefixTable(30),
					toSmall: segment(180, 260, 620, 260, { arrow: 'end', width: 4, tone: 'result' }),
					toSmallL: text(400, 235, 'bigger unit → smaller unit: × (more pieces)', {
						size: 18,
						tone: 'result'
					}),
					toBig: segment(620, 340, 180, 340, { arrow: 'end', width: 4, tone: 'blue' }),
					toBigL: text(400, 315, 'smaller unit → bigger unit: ÷ (fewer pieces)', {
						size: 18,
						tone: 'blue'
					}),
					facts: text(400, 395, '1 km = 1000 m · 1 m = 100 cm · 1 kg = 1000 g · 1 L = 1000 mL', {
						size: 16,
						bold: false
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Convert 3.2 km to metres.',
			answer: 3200,
			unit: 'm',
			explain:
				'1 km = 1000 m, and to go to a smaller unit you multiply: $3.2 \\times 1000 = 3200$ m.'
		},
		{
			kind: 'choice',
			question: 'Which is heavier: a bag of 1.8 kg of rice or a bag of 1750 g of rice?',
			choices: [
				{ text: 'the 1750 g bag' },
				{ text: 'the 1.8 kg bag', correct: true },
				{ text: 'they are the same' }
			],
			explain: 'Change to the same unit first: 1.8 kg = 1800 g, which is more than 1750 g.'
		}
	]
};

export default lesson;
