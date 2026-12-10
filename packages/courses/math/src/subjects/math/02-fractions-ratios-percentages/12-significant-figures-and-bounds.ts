import type { Entity } from '@dfs/engine';
import {
	at,
	circle,
	dot,
	interval,
	jump,
	numberLine,
	panel,
	segment,
	text,
	type NumberLineEntity
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/12-significant-figures-and-bounds.md
 * The pencil is two thick segments (body and tip) lying on a cm ruler.
 * Step 4's digit chart is drawn from `text` and `circle` (one row per number),
 * because the kit's placeChart holds only one number.
 */

type Entities = Record<string, Entity>;

/** Ruler 0–10 cm with mm ticks, and the pencil (7.4 cm) lying on top. */
function rulerAndPencil(y: number): Entities {
	const ruler = numberLine({ x: 80, y, width: 640, min: 0, max: 10, step: 0.1, labelEvery: 10 });
	const end = at(ruler, 7.4);
	return {
		ruler,
		pencil: segment(at(ruler, 0), y - 40, end - 14, y - 40, { width: 16, tone: 'accent' }),
		tip: segment(end - 14, y - 40, end, y - 40, { width: 6, tone: 'ink' })
	};
}

/** The pencil's number line, 7.3 to 7.5 cm with hundredth ticks. */
const pencilLine = (y: number): NumberLineEntity =>
	numberLine({ x: 100, y, width: 600, min: 7.3, max: 7.5, step: 0.01, labelEvery: 5 });

/** Place-value headings for step 4, and the x of each column. */
const PLACES = ['10 000', '1000', '100', '10', '1', '0.1', '0.01', '0.001', '0.0001', '0.00001'];
const colX = (i: number) => 112 + i * 64 + (i >= 5 ? 24 : 0);
const ORD = ['1st', '2nd', '3rd', '4th', '5th'];

/**
 * One number in the digit chart: `digits` start in column `from`; the digits
 * from index `first` on are significant (numbered and coloured), earlier ones grey.
 */
function digitRow(
	id: string,
	y: number,
	from: number,
	digits: string,
	first: number,
	point: boolean
): Entities {
	const out: Entities = {};
	[...digits].forEach((d, k) => {
		const x = colX(from + k);
		const sig = k >= first;
		out[`${id}d${k}`] = text(x, y, d, { size: 30, tone: sig ? 'result' : 'muted' });
		if (sig) out[`${id}n${k}`] = text(x, y - 32, ORD[k - first]!, { size: 14, tone: 'accent' });
	});
	out[`${id}ring`] = circle(colX(from + first), y, 21, { tone: 'accent' });
	if (point) out[`${id}pt`] = text((colX(4) + colX(5)) / 2, y + 6, '.', { size: 34 });
	return out;
}

const UNITS: Record<string, { value: string; unit: string; half: string; lo: number; hi: number }> =
	{
		'1': { value: '5 kg', unit: '1 kg', half: '0.5 kg', lo: 4.5, hi: 5.5 },
		'0.1': { value: '5.0 kg', unit: '0.1 kg', half: '0.05 kg', lo: 4.95, hi: 5.05 },
		'0.01': { value: '5.00 kg', unit: '0.01 kg', half: '0.005 kg', lo: 4.995, hi: 5.005 }
	};

const lesson: LessonInput = {
	id: 'significant-figures-and-bounds',
	title: 'Decimal places, significant figures, bounds',
	summary:
		'Round decimals sensibly, and work out the smallest and largest a rounded measurement could really be.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['decimal-operations', 'rounding-and-estimation'],
	metrics: [
		{ key: 'value', label: 'Value' },
		{ key: 'rounded', label: 'Rounded' },
		{ key: 'lower', label: 'Lower bound' },
		{ key: 'upper', label: 'Upper bound' }
	],
	goals: [
		{ text: 'Round to a number of decimal places', step: 2 },
		{ text: 'Find and round to significant figures, keeping placeholder zeros', step: 5 },
		{ text: 'Find the lower and upper bounds of a rounded value', step: 7 },
		{ text: 'Explain why the upper bound itself does not round to the value', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'How long could the pencil really be?',
			body: [
				'A pencil is measured as 7.4 cm, to the nearest millimetre. A millimetre is 0.1 cm.',
				'The real length could be a tiny bit more or less than 7.4 cm. What is the shortest it could be? What is the longest?'
			],
			changes: ['+ ruler and pencil', '+ question'],
			metrics: { value: 7.4, rounded: '?', lower: '?', upper: '?' },
			scene: {
				entities: {
					...rulerAndPencil(260),
					label: text(400, 130, '7.4 cm (to the nearest mm)', { size: 24 }),
					q: text(400, 360, 'shortest? longest?', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Decimal places',
			chapter: 'technique',
			title: 'Round 3.276 to 1 decimal place',
			body: [
				'<b>Decimal places</b> (d.p.) are the digits after the decimal point. To round 3.276 to 1 d.p., find the two 1-d.p. numbers either side: 3.2 and 3.3.',
				'3.276 is past the halfway point, 3.25, so it is nearer 3.3. The quick test: look at the <b>next digit</b> (here 7). If it is 5 or more, round up; if it is less than 5, round down.'
			],
			changes: ['+ zoomed number line 3.2–3.3', '+ dot at 3.276'],
			metrics: { value: 3.276, rounded: 3.3, lower: '?', upper: '?' },
			scene: {
				entities: {
					...rulerAndPencil(100),
					line: numberLine({
						x: 100,
						y: 300,
						width: 600,
						min: 3.2,
						max: 3.3,
						step: 0.01,
						labelEvery: 5,
						labels: { '3.25': '3.25 halfway' }
					}),
					half: segment(400, 280, 400, 320, { width: 4, tone: 'accent' }),
					arrow: jump(556, 700, 300, { height: 80, label: 'nearer 3.3' }),
					p: dot(556, 300, { label: '3.276', labelPos: 'below', tone: 'result' })
				}
			}
		},
		{
			short: 'A tricky one',
			chapter: 'predict',
			title: '2.96 to 1 decimal place',
			body: ['Round 2.96 to 1 decimal place. The next digit after the tenths is 6.'],
			callout: {
				kind: 'tip',
				text: 'Keep the zero in 3.0. It tells the reader the value is accurate to 1 decimal place.'
			},
			changes: ['~ number line 2.9–3.0', '~ dot at 2.96'],
			metrics: { value: 2.96, rounded: '?', lower: '?', upper: '?' },
			predict: {
				question: '2.96 to 1 d.p. = ?',
				choices: [
					{ text: '3.0', correct: true },
					{
						text: '2.10',
						hint: 'Rounding up 9 tenths gives 10 tenths, which is 1 whole, not 10 in the tenths place.'
					},
					{ text: '2.9', hint: 'The next digit is 6, which is 5 or more, so round up.' },
					{
						text: '3',
						hint: 'Close! 3 is the right size, but 1 d.p. means one digit after the point.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						line: numberLine({
							x: 100,
							y: 250,
							width: 600,
							min: 2.9,
							max: 3,
							step: 0.01,
							labelEvery: 0,
							labels: revealed
								? { '2.9': '2.9', '2.95': '2.95', '3': '3.0' }
								: { '2.9': '2.9', '2.95': '2.95' }
						}),
						p: dot(revealed ? 700 : 460, 250, {
							label: revealed ? '3.0' : '2.96',
							tone: revealed ? 'result' : 'given'
						}),
						...(revealed
							? { arrow: jump(460, 700, 250, { height: 90, label: 'round up', dashed: true }) }
							: {})
					}
				},
				metrics: { value: 2.96, rounded: revealed ? '3.0' : '?', lower: '?', upper: '?' }
			})
		},
		{
			short: 'Significant figures',
			chapter: 'explore',
			title: 'Which digits really matter?',
			body: [
				'<b>Significant figures</b> (s.f.) are the digits that tell you about the size of a number, counting from the <b>first non-zero digit</b>. In 48,372 the first significant figure is 4 (it is worth 40,000).',
				'In 0.00406 the zeros at the front only hold places, so they are not significant. The first significant figure is 4. The 0 between 4 and 6 <b>is</b> significant, because it sits between non-zero digits. So 0.00406 has 3 significant figures.'
			],
			callout: {
				kind: 'concept',
				text: 'Leading zeros are not significant. Zeros between non-zero digits are.'
			},
			changes: ['− number line', '+ place chart with three numbers'],
			metrics: { value: 0.00406, rounded: '?', lower: '?', upper: '?' },
			scene: {
				entities: {
					...Object.fromEntries(
						PLACES.map((h, i) => [`h${i}`, text(colX(i), 60, h, { size: 14, tone: 'muted' })])
					),
					rule: segment(60, 80, 772, 80, { width: 1.5, tone: 'muted' }),
					...digitRow('a', 150, 0, '48372', 0, false),
					...digitRow('b', 260, 4, '000406', 3, true),
					...digitRow('c', 370, 4, '507', 0, true)
				}
			}
		},
		{
			short: 'Round to s.f.',
			chapter: 'technique',
			title: 'Keep the size: placeholder zeros',
			body: [
				'To round 48,372 to 2 s.f., keep the first two significant figures (4 and 8) and look at the next digit, 3. It is less than 5, so round down.',
				'The answer is <b>48,000</b>, not 48. The zeros hold the places so the number keeps its size. In the same way, 0.004068 to 2 s.f. is 0.0041.'
			],
			callout: {
				kind: 'warn',
				text: 'Never drop the placeholder zeros. 48 is about a thousandth of 48,372; 48,000 is close to it.'
			},
			changes: ['− place chart', '+ number line 48,000–49,000', '+ panel'],
			metrics: { value: 48372, rounded: 48000, lower: '?', upper: '?' },
			scene: {
				entities: {
					line: numberLine({
						x: 100,
						y: 130,
						width: 600,
						min: 48000,
						max: 49000,
						step: 100,
						labelEvery: 0,
						labels: { '48000': '48,000', '48500': '48,500', '49000': '49,000' }
					}),
					arrow: jump(323, 100, 130, { height: 50, below: true, label: 'round down' }),
					p: dot(323, 130, { label: '48,372', tone: 'given' }),
					to: dot(100, 130, { tone: 'result', r: 7 }),
					calc: panel(
						50,
						240,
						540,
						[
							'48,372 to 2 s.f.: next digit 3 → round down → 48,000',
							'0.004068 to 2 s.f.: next digit 6 → round up → 0.0041'
						],
						{ size: 17 }
					),
					wrong: text(690, 285, '48', { size: 44, tone: 'error' }),
					cross: segment(655, 310, 725, 260, { tone: 'error', width: 4 }),
					wrongLabel: text(690, 345, 'not 48', { size: 18, tone: 'error' })
				}
			}
		},
		{
			short: 'Back to the pencil',
			chapter: 'explore',
			title: 'Which lengths round to 7.4?',
			body: [
				'The pencil was rounded to 1 d.p. Which real lengths would round to 7.4?',
				'Anything from <b>7.35</b> up to, but not including, <b>7.45</b>. 7.35 rounds up to 7.4. 7.36, 7.4 and 7.44 round to 7.4. But 7.34 rounds down to 7.3, and 7.46 rounds up to 7.5.'
			],
			changes: ['− panel', '+ number line 7.3–7.5', '+ shaded band 7.35–7.45', '+ sample dots'],
			metrics: { value: 7.4, rounded: 7.4, lower: '?', upper: '?' },
			scene: {
				entities: {
					line: pencilLine(290),
					band: interval(250, 550, 290),
					...(Object.fromEntries(
						(
							[
								[7.34, '7.34 → 7.3', 230, 'muted'],
								[7.36, '7.36 → 7.4', 160, 'result'],
								[7.4, '7.4 → 7.4', 230, 'result'],
								[7.44, '7.44 → 7.4', 160, 'result'],
								[7.46, '7.46 → 7.5', 230, 'muted']
							] as const
						).flatMap(([v, label, y, tone], k) => {
							const x = 100 + (v - 7.3) * 3000;
							return [
								[`drop${k}`, segment(x, y, x, 280, { dashed: true, tone: 'muted', width: 1.5 })],
								[`s${k}`, dot(x, y, { label, tone })]
							];
						})
					) as Entities)
				}
			}
		},
		{
			short: 'Why half',
			chapter: 'derive',
			title: 'Half a unit each side',
			body: [
				'Rounding to the nearest 0.1 means the true length is <b>at most half of 0.1</b> away from 7.4. Half of 0.1 is 0.05.',
				'So the <b>lower bound</b> (smallest possible value) is $7.4 - 0.05 = 7.35$ cm and the <b>upper bound</b> is $7.4 + 0.05 = 7.45$ cm. We write $7.35 \\le L < 7.45$, where $L$ is the length, “≤” means “less than or equal to”, and “&lt;” means “less than”.'
			],
			callout: {
				kind: 'concept',
				text: 'Bounds = rounded value ± half of the unit you rounded to.'
			},
			changes: ['+ two half-unit jumps', '+ panel'],
			metrics: { value: 7.4, rounded: 7.4, lower: 7.35, upper: 7.45 },
			scene: {
				entities: {
					line: pencilLine(140),
					band: interval(250, 550, 140),
					left: jump(400, 250, 140, { height: 55, label: '− 0.05' }),
					right: jump(400, 550, 140, { height: 55, label: '+ 0.05' }),
					calc: panel(
						170,
						205,
						460,
						[
							'unit of rounding = 0.1',
							'half of 0.1 = 0.05',
							'lower bound = 7.4 − 0.05 = 7.35',
							'upper bound = 7.4 + 0.05 = 7.45',
							'$7.35 \\le L < 7.45$'
						],
						{ highlight: 4 }
					)
				}
			}
		},
		{
			short: 'The open end',
			chapter: 'insight',
			title: 'Why “less than” 7.45, not 7.44',
			body: [
				'Is the upper bound 7.44? No: 7.449 also rounds to 7.4. So does 7.4499, and 7.44999. You can always get closer to 7.45, so there is <b>no largest number</b> that rounds to 7.4.',
				'7.45 itself rounds up to 7.5, so it is not allowed. That is why we use 7.45 as the upper bound with “&lt;”, and draw an open circle there.'
			],
			callout: {
				kind: 'warn',
				text: 'The upper bound is 7.45, not 7.44 or 7.449. Use “&lt;” for the upper bound and “≤” for the lower bound.'
			},
			changes: ['~ zoom on the right end', '+ open circle at 7.45', '+ filled circle at 7.35'],
			metrics: { value: 7.4, rounded: 7.4, lower: 7.35, upper: 7.45 },
			scene: {
				entities: {
					line: pencilLine(100),
					band: interval(250, 550, 100, { start: 'closed', end: 'open' }),
					guideL: segment(520, 112, 60, 262, { dashed: true, tone: 'muted', width: 1.5 }),
					guideR: segment(550, 112, 500, 262, { dashed: true, tone: 'muted', width: 1.5 }),
					zoom: numberLine({
						x: 60,
						y: 290,
						width: 440,
						min: 7.44,
						max: 7.45,
						step: 0.001,
						labelEvery: 0,
						labels: { '7.44': '7.44', '7.449': '7.449', '7.45': '7.45' }
					}),
					z0: dot(60, 290, { r: 7, tone: 'result' }),
					z1: dot(456, 290, { r: 7, tone: 'result' }),
					z2: dot(495.6, 290, { r: 5, tone: 'result' }),
					z3: dot(499.56, 290, { r: 4, tone: 'result' }),
					zEnd: dot(500, 290, { r: 9, hollow: true, tone: 'error' }),
					calc: panel(
						545,
						180,
						230,
						['7.44 → 7.4', '7.449 → 7.4', '7.4499 → 7.4', '7.44999 → 7.4', '7.45 → 7.5'],
						{ highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Other units',
			chapter: 'technique',
			title: 'A bag of rice to the nearest kilogram',
			body: [
				'The same idea works for any unit. A bag of rice weighs 5 kg to the nearest kg. Half of 1 kg is 0.5 kg.',
				'So the mass $m$ is between 4.5 kg and 5.5 kg: $4.5 \\le m < 5.5$. The more precise the rounding, the narrower the band.'
			],
			changes: ['~ new example: 5 kg', '~ band 4.5–5.5', '+ unit slider'],
			metrics: { value: 5, rounded: 5, lower: 4.5, upper: 5.5 },
			interact: {
				kind: 'toggle',
				key: 'unit',
				label: 'Rounded to the nearest',
				value: '1',
				options: [
					{ value: '1', label: '1 kg' },
					{ value: '0.1', label: '0.1 kg' },
					{ value: '0.01', label: '0.01 kg' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const u = UNITS[String(v.unit)] ?? UNITS['1']!;
				const line = numberLine({
					x: 100,
					y: 190,
					width: 600,
					min: 4,
					max: 6,
					step: 0.1,
					labelEvery: 5
				});
				return {
					scene: {
						entities: {
							line,
							band: interval(at(line, u.lo), at(line, u.hi), 190, {
								start: 'closed',
								end: 'open',
								label: u.value
							}),
							calc: panel(
								170,
								270,
								460,
								[
									`${u.value} to the nearest ${u.unit === '1 kg' ? 'kg' : u.unit}`,
									`half of ${u.unit} = ${u.half}`,
									`$${u.lo} \\le m < ${u.hi}$`
								],
								{ highlight: 2 }
							)
						}
					},
					metrics: {
						value: u.value.replace(' kg', ''),
						rounded: u.value.replace(' kg', ''),
						lower: u.lo,
						upper: u.hi
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Decimal places count digits after the point. Look at the next digit: 5 or more rounds up.</li><li>Significant figures start at the first non-zero digit. Leading zeros don’t count; zeros in between do.</li><li>Keep placeholder zeros so the number keeps its size.</li><li>Bounds: rounded value ± half the rounding unit.</li><li>Lower bound uses ≤; upper bound uses &lt;.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: percentages of amounts on a 10 × 10 grid.'
			},
			metrics: { value: 7.4, rounded: 7.4, lower: 7.35, upper: 7.45 },
			scene: {
				entities: {
					bounds: text(400, 80, '$7.35 \\le L < 7.45$', { size: 30, tone: 'result' }),
					line: pencilLine(170),
					band: interval(250, 550, 170, { start: 'closed', end: 'open' }),
					sf: panel(230, 280, 340, ['48,372 → 48,000 (2 s.f.)'], { size: 20, lineH: 40 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Round 48,620 to 2 significant figures.',
			choices: [{ text: '49' }, { text: '48,000' }, { text: '49,000', correct: true }],
			explain:
				'The first two significant digits are 4 and 8; the next digit is 6, so round up to 49 thousand. Keep the placeholder zeros.'
		},
		{
			kind: 'number',
			question: 'Round 0.004726 to 2 significant figures.',
			answer: 0.0047,
			explain:
				'Leading zeros don’t count: the first two significant digits are 4 and 7, and the next digit (2) rounds down.'
		},
		{
			kind: 'choice',
			question: 'A length $L$ is 6.3 cm, to 1 decimal place. Which describes $L$?',
			choices: [
				{ text: '$6.2 \\le L < 6.4$' },
				{ text: '$6.25 \\le L < 6.35$', correct: true },
				{ text: '$6.25 \\le L \\le 6.34$' }
			],
			explain: 'Half of 0.1 is 0.05 each side. Lengths up to (but not including) 6.35 round to 6.3.'
		}
	]
};

export default lesson;
