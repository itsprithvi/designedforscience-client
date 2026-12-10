import type { Entity } from '@dfs/engine';
import { counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/bmi.md
 * The person icon spans y −0.92r…r (about 1.92r tall), so a person h metres
 * tall at PX px per metre has r = PX·h ÷ 1.92 and stands on FLOOR.
 * Arjun keeps the id `p` throughout; the band bar keeps ids band0…band3.
 */

type Entities = Record<string, Entity>;

const FLOOR = 385;
const PX = 160;
const BMI_ARJUN = 70 / 1.75 ** 2; // 22.857
const fmt1 = (v: number) => v.toFixed(1);

/** A person h metres tall standing at x, with a height marker to the left. */
function person(
	x: number,
	h: number,
	tone: 'blue' | 'accent' = 'blue',
	heightLabel = true
): Entities {
	const r = (PX * h) / 1.92;
	const top = FLOOR - PX * h;
	const out: Entities = {
		floor: segment(40, FLOOR, 400, FLOOR, { tone: 'muted', width: 2 }),
		p: counter(x, FLOOR - r, { style: 'person', r, tone })
	};
	if (heightLabel) {
		out.hBar = segment(x - 0.65 * r - 25, FLOOR, x - 0.65 * r - 25, top, {
			tone: 'teal',
			width: 2.5,
			arrow: 'both'
		});
		out.hL = text(x - 0.65 * r - 35, (FLOOR + top) / 2, `${h.toFixed(2)} m`, {
			size: 18,
			tone: 'teal',
			anchor: 'end'
		});
	}
	return out;
}

const scale = (x: number, label: string): Entities => ({
	scale: rect(x - 70, FLOOR - 2, 140, 18, { tone: 'muted', fill: 0.5, width: 2 }),
	scaleL: text(x, FLOOR + 30, label, { size: 18, tone: 'accent' })
});

const ARJUN_X = 230;

function arjun(): Entities {
	return { ...person(ARJUN_X, 1.75), ...scale(ARJUN_X, '70 kg') };
}

function substitute(revealed: boolean): Entities {
	return {
		...arjun(),
		formula: text(600, 60, 'BMI = weight ÷ height²', { size: 22 }),
		work: panel(
			440,
			110,
			330,
			revealed
				? [
						'BMI $= 70 \\div 1.75^2$',
						'$1.75^2 = 1.75 \\times 1.75 = 3.0625$',
						'$70 \\div 3.0625 \\approx 22.9$'
					]
				: ['BMI $= 70 \\div 1.75^2 = ?$'],
			{ size: 18, highlight: revealed ? 2 : undefined }
		)
	};
}

/** Step 4: a person of Arjun's build at height h. */
function buildScene(h: number): Entities {
	const w = BMI_ARJUN * h * h;
	return {
		...person(250, h),
		...scale(250, `${fmt1(w)} kg`),
		readout: table(
			430,
			100,
			[
				['Height', `${h.toFixed(2)} m`],
				['Weight', `${fmt1(w)} kg`],
				['weight ÷ height', fmt1(w / h)],
				['weight ÷ height²', fmt1(w / (h * h))]
			],
			{ colW: [200, 120], rowH: 50, header: false, size: 18, highlightRow: 3 }
		)
	};
}

// Band bar: BMI 15–35 across [x0, x0 + w].
function bands(x0: number, w: number, y: number, h = 44): Entities {
	const X = (v: number) => x0 + ((v - 15) / 20) * w;
	const parts: [number, number, 'blue' | 'result' | 'accent' | 'error', string][] = [
		[15, 18.5, 'blue', 'under'],
		[18.5, 25, 'result', 'healthy'],
		[25, 30, 'accent', 'over'],
		[30, 35, 'error', 'obesity']
	];
	const out: Entities = {};
	parts.forEach(([a, b, tone, name], i) => {
		out[`band${i}`] = rect(X(a), y, X(b) - X(a), h, { tone, fill: 0.35, width: 1.5 });
		out[`bandL${i}`] = text((X(a) + X(b)) / 2, y + h + 20, name, { size: 15, tone });
	});
	out.cut0 = text(X(18.5), y - 14, '18.5', { size: 14, tone: 'muted' });
	out.cut1 = text(X(25), y - 14, '25', { size: 14, tone: 'muted' });
	out.cut2 = text(X(30), y - 14, '30', { size: 14, tone: 'muted' });
	return out;
}
const bandX = (x0: number, w: number, v: number) => x0 + ((v - 15) / 20) * w;

const lesson: CaseStudyInput['lesson'] = {
	id: 'bmi',
	title: 'Why BMI divides by height squared',
	summary:
		"BMI is weight divided by height times height. Work it out, see why the height is squared, and learn what the number can't tell you.",
	level: 'intermediate',
	minutes: 6,
	version: 1,
	metrics: [
		{ key: 'weight', label: 'Weight' },
		{ key: 'height', label: 'Height' },
		{ key: 'bmi', label: 'BMI' }
	],
	steps: [
		{
			short: 'The number on the chart',
			chapter: 'problem',
			title: 'Where does BMI come from?',
			body: [
				"Arjun is an adult. He weighs <b>70 kg</b> and is <b>1.75 m</b> tall. His doctor's chart shows his <b>BMI</b>, short for body mass index.",
				"The formula is $\\text{BMI} = \\text{weight} \\div \\text{height}^2$, with weight in kilograms and height in metres. What is Arjun's BMI? And why square the height?"
			],
			changes: ['+ Arjun, scale and height marker', '+ formula', '+ BMI = ?'],
			metrics: { weight: '70 kg', height: '1.75 m', bmi: '?' },
			scene: {
				entities: {
					...arjun(),
					formula: text(600, 60, 'BMI = weight ÷ height²', { size: 22 }),
					q: text(600, 160, 'BMI = ?', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Substitute',
			chapter: 'predict',
			title: "Put Arjun's numbers in",
			body: [
				'To <b>substitute</b> means to put numbers in place of the words in a formula. Weight is 70 and height is 1.75, so BMI $= 70 \\div 1.75^2$.'
			],
			revealBody: [
				'First square the height: $1.75 \\times 1.75 = 3.0625$. Then divide: $70 \\div 3.0625 \\approx$ <b>22.9</b>. Its unit is kilograms per square metre, kg/m², though people usually leave it off.'
			],
			callout: {
				kind: 'warn',
				text: 'Square the height first, and use metres. 70 ÷ 1.75 × 1.75 gives back 70, because the calculator divides and then multiplies.'
			},
			predict: {
				question: "What is Arjun's BMI?",
				choices: [
					{ text: '40', hint: 'That is 70 ÷ 1.75. The height has to be squared first.' },
					{
						text: '20',
						hint: 'That is 70 ÷ (1.75 × 2). Squaring means 1.75 × 1.75, not 1.75 × 2.'
					},
					{ text: 'about 22.9', correct: true },
					{
						text: 'about 0.0023',
						hint: 'That uses the height in centimetres, 175. BMI uses metres.'
					}
				]
			},
			changes: ['+ panel', '~ (after the reveal) the working and BMI = 22.9'],
			metrics: { weight: '70 kg', height: '1.75 m', bmi: '?' },
			scene: { entities: substitute(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: substitute(true) },
							metrics: { weight: '70 kg', height: '1.75 m', bmi: '22.9' }
						}
					: {}
		},
		{
			short: 'Why squared?',
			chapter: 'derive',
			title: 'How does weight grow with height?',
			body: [
				"Taller people are heavier, even with the same build, so weight alone isn't fair. How much heavier? If a body got <b>taller only</b>, twice the height would mean twice the weight. If it grew <b>every way</b>, taller, wider and deeper, it would be $2 \\times 2 \\times 2 = 8$ times the weight: height <b>cubed</b>.",
				'Real adults are in between. In the 1830s the Belgian scientist Adolphe Quetelet measured many adults and found that weight grows roughly like height × height. So dividing by <b>height squared</b> cancels most of the height effect.'
			],
			callout: {
				kind: 'insight',
				text: 'Squaring is a rough fit to real people, not a law of nature. That is one reason BMI is only a rough number.'
			},
			changes: ['− scale, marker and panel', '+ three figures', '+ labels × 2, × 8, about × 4'],
			metrics: { weight: '70 kg', height: '1.75 m', bmi: '22.9' },
			scene: {
				entities: {
					floor: segment(40, 360, 760, 360, { tone: 'muted', width: 2 }),
					p: counter(110, 360 - 55, { style: 'person', r: 55, tone: 'blue' }),
					tall: counter(300, 360 - 55, {
						style: 'person',
						r: 55,
						tone: 'teal',
						scaleY: 2,
						origin: [300, 360]
					}),
					big: counter(600, 360 - 110, { style: 'person', r: 110, tone: 'accent' }),
					l0: text(110, 385, 'start', { size: 16 }),
					l1: text(300, 385, 'taller only: weight × 2', { size: 16, tone: 'teal' }),
					l2: text(610, 385, 'bigger every way: weight × 8', { size: 16, tone: 'accent' }),
					top: text(400, 40, 'real adults: in between, about × 4 = 2 × 2', {
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Tall and short',
			chapter: 'explore',
			title: 'Same build, different heights',
			body: [
				"Here are adults of the same build as Arjun, at different heights, following Quetelet's pattern: weight $\\approx 22.9 \\times \\text{height}^2$.",
				'Slide the height. <b>Weight ÷ height</b> climbs from 34.3 to 43.4, which would call taller people "heavier" for being tall. <b>Weight ÷ height²</b> stays at 22.9 for all of them.'
			],
			changes: ['− three figures', '+ one person and table', '+ slider'],
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'Height (m)', min: 1.5, max: 1.9, step: 0.05, value: 1.75 }]
			},
			metrics: { weight: '70.0 kg', height: '1.75 m', bmi: '22.9' },
			scene: { entities: buildScene(1.75) },
			live: (vars) => {
				const h = Math.round(Number(vars.h) * 100) / 100;
				return {
					scene: { entities: buildScene(h) },
					metrics: {
						weight: `${fmt1(BMI_ARJUN * h * h)} kg`,
						height: `${h.toFixed(2)} m`,
						bmi: '22.9'
					}
				};
			}
		},
		{
			short: 'Reading the number',
			chapter: 'insight',
			title: 'What the bands mean',
			body: [
				"For adults, the World Health Organization uses these bands: below 18.5, 18.5 to 25, 25 to 30, and 30 or more. Arjun's 22.9 sits in the middle band.",
				'Studies found that many South Asian adults face health risks at lower BMIs, so Indian guidelines start "overweight" at 23 and "obesity" at 25.'
			],
			callout: {
				kind: 'tip',
				text: "BMI is a rough screening number, not a verdict on anyone's body. It tells a doctor where to look more closely, nothing more."
			},
			changes: ['− person and table', '+ band bar', "+ Arjun's arrow", '+ Indian cut-offs'],
			metrics: { weight: '70 kg', height: '1.75 m', bmi: '22.9' },
			scene: {
				entities: {
					...bands(100, 600, 200),
					mark: segment(bandX(100, 600, BMI_ARJUN), 120, bandX(100, 600, BMI_ARJUN), 196, {
						tone: 'blue',
						width: 3,
						arrow: 'end'
					}),
					markL: text(bandX(100, 600, BMI_ARJUN), 100, 'Arjun: 22.9', { size: 18, tone: 'blue' }),
					india: text(
						400,
						340,
						'Indian guidelines for adults: overweight from 23, obesity from 25',
						{
							size: 16,
							tone: 'muted',
							w: 640
						}
					)
				}
			}
		},
		{
			short: "What it can't see",
			chapter: 'insight',
			title: 'Muscle, children, and more',
			body: [
				'A rugby player or a wrestler, 1.80 m and 100 kg, has BMI $100 \\div 1.80^2 \\approx 30.9$: in the "obesity" band. But most of that weight is <b>muscle</b>, which is heavier than fat for its size. BMI only sees weight and height.',
				'Children and teenagers are still growing, so doctors compare their BMI with charts for their age instead of these bands.'
			],
			callout: {
				kind: 'warn',
				text: "BMI can't tell muscle from fat, or see where fat sits, or how fit someone is. A doctor uses it with other checks, never on its own."
			},
			changes: ["− Arjun's arrow and Indian cut-offs", '+ athlete', '+ arrow at 30.9'],
			metrics: { weight: '100 kg', height: '1.80 m', bmi: '30.9' },
			scene: {
				entities: {
					floor: segment(40, FLOOR, 300, FLOOR, { tone: 'muted', width: 2 }),
					p: counter(165, FLOOR - 140, { style: 'person', r: 140, tone: 'accent' }),
					athL: text(165, 70, '1.80 m, 100 kg', { size: 18, tone: 'accent' }),
					calc: text(560, 110, '$100 \\div 1.80^2 \\approx 30.9$', { size: 22, w: 360 }),
					...bands(340, 420, 230, 40),
					mark: segment(bandX(340, 420, 30.86), 165, bandX(340, 420, 30.86), 226, {
						tone: 'accent',
						width: 3,
						arrow: 'end'
					}),
					markL: text(bandX(340, 420, 30.86), 150, 'athlete: 30.9', { size: 16, tone: 'accent' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>BMI = weight (kg) ÷ height (m)²: square the height first.</li><li>Arjun: $70 \\div 1.75^2 = 70 \\div 3.0625 \\approx 22.9$.</li><li>Height is squared because adult weight grows roughly like height × height.</li><li>It is a rough screening number: it can\'t see muscle, and children use age charts.</li></ul>'
			],
			callout: { kind: 'next', text: 'Maths used: squares and square roots, and substitution.' },
			changes: ['− athlete and bar', '+ Arjun with his working'],
			metrics: { weight: '70 kg', height: '1.75 m', bmi: '22.9' },
			scene: {
				entities: {
					...arjun(),
					formula: text(600, 60, 'BMI = weight ÷ height²', { size: 22 }),
					work: panel(
						440,
						110,
						330,
						['BMI $= 70 \\div 1.75^2$', '$= 70 \\div 3.0625$', '$\\approx 22.9$'],
						{ size: 18, highlight: 2 }
					)
				}
			}
		}
	]
};

const study: CaseStudyInput = {
	category: 'health',
	uses: ['squares-cubes-and-roots', 'substitution'],
	lesson
};

export default study;
