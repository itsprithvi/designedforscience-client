import type { Entity } from '@dfs/engine';
import { glass, phColor, phScale } from '@dfs/kit-chem-2d';
import { counter, panel, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/03-ph-calculations.md
 *
 * Numbers: 10⁻²/10⁻⁴ = 100; −log(2.5e-3) = 2.60; 0.1 M HCl diluted tenfold n
 * times: pH 1 + n. Kw = 1.0e-14 (25 °C): water pH 7; 0.01 M NaOH pH 12.
 * Ethanoic acid 0.1 M, Ka 1.8e-5: √(1.8e-6) = 1.34e-3, pH 2.87.
 */

type Entities = Record<string, Entity>;

const LEMON_SCALE = () =>
	phScale(100, 70, 600, { items: [2, 4], itemLabels: ['lemon juice', 'tomato juice'] });

// ── step 3: lemon's 100 parts against tomato's 1 ───────────────────────────
function partsScene(revealed: boolean): Entities {
	const out: Entities = { scale: LEMON_SCALE() };
	if (revealed) {
		for (let i = 0; i < 100; i++)
			out[`d${i}`] = counter(105 + (i % 10) * 15, 195 + Math.floor(i / 10) * 15, {
				r: 6,
				tone: 'accent'
			});
		out.lemL = text(172, 360, 'lemon: 100 parts', { size: 17, tone: 'accent' });
	} else {
		out.lemQ = text(172, 262, '?', { size: 56, tone: 'unknown' });
		out.lemL = text(172, 360, 'lemon: ? parts', { size: 17, tone: 'unknown' });
	}
	out.tom = counter(365, 262, { r: 6, tone: 'accent' });
	out.tomL = text(365, 360, 'tomato: 1 part', { size: 17, tone: 'accent' });
	out.work = panel(
		450,
		180,
		320,
		[
			'lemon: $[\\ce{H+}] = 10^{-2} = 0.01$',
			'tomato: $[\\ce{H+}] = 10^{-4} = 0.0001$',
			revealed ? '$0.01 \\div 0.0001 = 100$' : 'ratio = ?'
		],
		{ size: 16, ...(revealed ? { highlight: 2 } : {}) }
	);
	return out;
}

// ── step 5: dilution slider ────────────────────────────────────────────────
const H_TEXT = ['0.1', '0.01', '10^{-3}', '10^{-4}', '10^{-5}', '10^{-6}'];

function dilute(n: number) {
	const k = Math.max(0, Math.min(5, Math.round(n)));
	const ph = 1 + k;
	const h = H_TEXT[k]!;
	return {
		scene: {
			entities: {
				bk: glass('beaker', 200, 360, { fill: 0.6, liquid: phColor(ph), liquidAlpha: 0.6 }),
				bkL: text(200, 390, 'hydrochloric acid', { size: 17 }),
				scale: phScale(380, 90, 390, { value: ph, valueLabel: `pH ${ph}` }),
				work: panel(
					380,
					200,
					390,
					[
						`$[\\ce{H+}] = [\\ce{HCl}] = ${h}$ mol/dm³`,
						`$\\mathrm{pH} = -\\log_{10}(${h}) = ${ph}$`
					],
					{ size: 17, highlight: 1 }
				),
				note: text(
					575,
					330,
					`diluted ${k === 0 ? 'not yet' : `×10, ${k} time${k > 1 ? 's' : ''}`}`,
					{
						size: 17,
						tone: 'muted'
					}
				)
			}
		},
		metrics: { h: `$${h}$`, ph, oh: '?' }
	};
}

// ── step 7: weak acid ──────────────────────────────────────────────────────
function weakScene(revealed: boolean): Entities {
	return {
		eq: text(400, 55, '$\\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$', { size: 24 }),
		ice: table(
			60,
			95,
			[
				['', '$\\ce{CH3COOH}$', '$\\ce{H+}$', '$\\ce{CH3COO-}$'],
				['start', '0.1', '0', '0'],
				['equilibrium', '$0.1 - x$', '$x$', '$x$']
			],
			{ colW: [140, 170, 80, 110], rowH: 40, header: true, size: 17 }
		),
		tiny1: text(660, 135, 'x is tiny, so', { size: 17, tone: 'muted' }),
		tiny2: text(660, 165, '$0.1 - x \\approx 0.1$', { size: 17, tone: 'muted' }),
		work: panel(
			60,
			235,
			680,
			[
				'$K_a = \\dfrac{x \\cdot x}{0.1 - x} \\approx \\dfrac{x^2}{0.1}$',
				'$x = \\sqrt{K_a \\times c} = \\sqrt{1.8 \\times 10^{-5} \\times 0.1} = 1.34 \\times 10^{-3}$',
				`$\\mathrm{pH} = -\\log_{10}(1.34 \\times 10^{-3}) = ${revealed ? '2.87' : '\\ ?'}$`
			],
			{ size: 17, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

const lesson: LessonInput = {
	id: 'ph-calculations',
	title: 'Calculating pH',
	summary:
		'Lemon juice is pH 2 and tomato juice is pH 4, but lemon juice is not twice as acidic. It has a hundred times more H⁺, and a logarithm explains why.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['strong-and-weak-acids'],
	metrics: [
		{ key: 'h', label: '$[\\ce{H+}]$' },
		{ key: 'ph', label: 'pH' },
		{ key: 'oh', label: '$[\\ce{OH-}]$' }
	],
	goals: [
		{ text: 'Link pH to $[\\ce{H+}]$ as powers of ten: one pH step is a factor of 10', step: 3 },
		{
			text: 'Use $\\mathrm{pH} = -\\log_{10}[\\ce{H+}]$ and $[\\ce{H+}] = 10^{-\\mathrm{pH}}$',
			step: 4
		},
		{ text: 'Calculate the pH of a strong acid, and see what dilution does', step: 5 },
		{
			text: 'Use $K_w = [\\ce{H+}][\\ce{OH-}] = 1.0 \\times 10^{-14}$ to find the pH of an alkali',
			step: 6
		},
		{ text: 'Calculate the pH of a weak acid with $[\\ce{H+}] = \\sqrt{K_a c}$', step: 7 }
	],
	steps: [
		{
			short: 'Lemon or tomato?',
			chapter: 'problem',
			title: 'Is lemon juice twice as acidic as tomato juice?',
			body: [
				'Lemon juice has a pH of about 2. Tomato juice has a pH of about 4. Lower pH means more acidic, and 4 is twice 2.',
				'So is lemon juice twice as acidic as tomato juice? To answer, you need to know what the pH number actually counts.'
			],
			callout: {
				kind: 'concept',
				text: 'pH measures the concentration of $\\ce{H3O+}$ ions in mol/dm³, written $[\\ce{H3O+}]$, or $[\\ce{H+}]$ for short.'
			},
			changes: ['+ pH scale with lemon and tomato marked', '+ two glasses of juice'],
			metrics: { h: '?', ph: '?', oh: '?' },
			scene: {
				entities: {
					scale: LEMON_SCALE(),
					gL: glass('beaker', 260, 340, { fill: 0.6, liquid: phColor(2), liquidAlpha: 0.6 }),
					gLp: text(260, 365, 'pH 2', { size: 18 }),
					gR: glass('beaker', 540, 340, { fill: 0.6, liquid: phColor(4), liquidAlpha: 0.6 }),
					gRp: text(540, 365, 'pH 4', { size: 18 }),
					q: text(400, 405, 'twice as acidic?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Powers of ten',
			chapter: 'explore',
			title: 'Each pH step is ten times',
			body: [
				'Look at the pattern. pH 1 means 0.1 mol/dm³ of $\\ce{H+}$, pH 2 means 0.01, pH 3 means 0.001. Each step <b>up</b> the pH scale divides $[\\ce{H+}]$ by ten.',
				'The pH is the power of ten with its minus sign dropped: $[\\ce{H+}] = 10^{-\\mathrm{pH}}$. Pure water, at pH 7, has only $10^{-7}$ mol/dm³.'
			],
			callout: {
				kind: 'tip',
				text: 'This is why pH exists: it turns tiny numbers like 0.0000001 into friendly ones like 7.'
			},
			changes: ['− juices and scale', '+ table of pH and $[\\ce{H+}]$', '+ “÷ 10” steps'],
			metrics: { h: '$10^{-7}$', ph: 7, oh: '?' },
			scene: {
				entities: {
					tbl: table(
						110,
						70,
						[
							['pH', '$[\\ce{H+}]$ (mol/dm³)', 'as a power of 10'],
							['1', '0.1', '$10^{-1}$'],
							['2', '0.01', '$10^{-2}$'],
							['3', '0.001', '$10^{-3}$'],
							['4', '0.0001', '$10^{-4}$'],
							['7', '0.0000001', '$10^{-7}$']
						],
						{ colW: [120, 220, 200], rowH: 40, header: true, size: 17 }
					),
					d1: text(700, 150, '÷ 10', { size: 16, tone: 'accent' }),
					d2: text(700, 190, '÷ 10', { size: 16, tone: 'accent' }),
					d3: text(700, 230, '÷ 10', { size: 16, tone: 'accent' }),
					rule: text(400, 360, 'pH = the power of ten, without its minus sign', {
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'How many times?',
			chapter: 'predict',
			title: 'How much more H⁺ is in lemon juice?',
			body: [
				'Use the pattern. Lemon juice is pH 2 and tomato juice is pH 4.',
				'How many times more $\\ce{H+}$ is there in lemon juice?'
			],
			revealBody: [
				'<b>100 times.</b> pH 2 is $10^{-2}$ = 0.01 mol/dm³; pH 4 is $10^{-4}$ = 0.0001 mol/dm³. Two steps of ten: $10 \\times 10 = 100$.'
			],
			callout: {
				kind: 'warn',
				text: 'pH is not a straight count. A drop of 1 in pH means <b>ten times</b> more $\\ce{H+}$, and a drop of 2 means a hundred times. Lemon juice isn’t twice as acidic as tomato juice; it has 100 times the $\\ce{H+}$.'
			},
			changes: [
				'− the table',
				'+ pH scale',
				'+ $\\ce{H+}$ shown as parts',
				'~ (after you answer) lemon’s 100 parts appear'
			],
			metrics: { h: '?', ph: 2, oh: '?' },
			predict: {
				question: 'Lemon juice (pH 2) has how many times more H⁺ than tomato juice (pH 4)?',
				choices: [
					{
						text: '2 times',
						hint: 'That would be true if pH counted H⁺ directly. Each step of 1 in pH is ten times.'
					},
					{
						text: '10 times',
						hint: 'That’s one pH step. Lemon is two steps below tomato: 10 × 10.'
					},
					{ text: '100 times', correct: true },
					{
						text: '1000 times',
						hint: 'That would be three steps. The gap from 2 to 4 is two steps.'
					}
				]
			},
			scene: { entities: partsScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: partsScene(true) },
							metrics: { h: '$10^{-2}$', ph: 2, oh: '?' }
						}
					: {}
		},
		{
			short: 'The log formula',
			chapter: 'derive',
			title: 'pH $= -\\log_{10}[\\ce{H+}]$',
			body: [
				'The pattern says $[\\ce{H+}] = 10^{-\\mathrm{pH}}$. To get the pH out of the power, use a logarithm: the log of a number is the power of ten that makes it. So $\\log_{10}(10^{-3}) = -3$.',
				'Change the sign and you have the pH: <b>$\\mathrm{pH} = -\\log_{10}[\\ce{H+}]$</b>. It works between whole numbers too: $2.5 \\times 10^{-3}$ mol/dm³ of $\\ce{H+}$ gives pH 2.60.'
			],
			callout: {
				kind: 'tip',
				text: 'On a calculator, take the log of the concentration and change the sign. To go back, use the $10^x$ key: $[\\ce{H+}] = 10^{-\\mathrm{pH}}$.'
			},
			changes: ['− scale and counters', '+ the pH formula', '+ two worked examples'],
			metrics: { h: '$2.5 \\times 10^{-3}$', ph: '2.60', oh: '?' },
			scene: {
				entities: {
					f: text(400, 80, '$\\mathrm{pH} = -\\log_{10}[\\ce{H+}]$', { size: 34, w: 500 }),
					why: panel(
						50,
						150,
						340,
						[
							'$[\\ce{H+}] = 10^{-3}$',
							'$\\log_{10}(10^{-3}) = -3$',
							'the log undoes the power',
							'change the sign: pH = 3'
						],
						{ title: 'Why the log', size: 16, highlight: 3 }
					),
					mid: panel(
						420,
						150,
						350,
						[
							'$[\\ce{H+}] = 2.5 \\times 10^{-3}$',
							'$\\mathrm{pH} = -\\log_{10}(2.5 \\times 10^{-3})$',
							'$= 2.60$',
							'and back: $[\\ce{H+}] = 10^{-\\mathrm{pH}}$'
						],
						{ title: 'Between whole numbers', size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Dilute it',
			chapter: 'explore',
			title: 'Dilute a strong acid',
			body: [
				'Hydrochloric acid is strong, so every HCl gives its proton and $[\\ce{H+}]$ equals the acid’s concentration. Start at 0.1 mol/dm³ (pH 1) and dilute it ten times, again and again.',
				'Each tenfold dilution raises the pH by exactly 1. A hundredfold dilution raises it by 2.'
			],
			callout: {
				kind: 'insight',
				text: 'Dilute forever and the pH creeps towards 7 but never passes it: water’s own $\\ce{H+}$ ions, $10^{-7}$ mol/dm³, take over. You can’t dilute an acid into an alkali.'
			},
			changes: [
				'− the formula panels',
				'+ a beaker of hydrochloric acid',
				'+ pH scale with pointer',
				'+ dilution slider'
			],
			metrics: dilute(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Tenfold dilutions', min: 0, max: 5, step: 1, value: 0 }]
			},
			scene: dilute(0).scene,
			live: (v) => dilute(Number(v.n))
		},
		{
			short: 'Alkalis and Kw',
			chapter: 'technique',
			title: 'Alkalis: water’s own ions',
			body: [
				'Water ionises a tiny bit by itself: one water molecule gives a proton to another. At 25 °C the product $[\\ce{H+}][\\ce{OH-}]$ is always $1.0 \\times 10^{-14}$. This constant is the <b>ionic product of water</b>, $K_w$.',
				'In pure water the two are equal, so each is $10^{-7}$: pH 7. In an alkali, find $[\\ce{H+}]$ from $K_w$. 0.01 mol/dm³ sodium hydroxide has $[\\ce{H+}] = 10^{-12}$, so <b>pH 12</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Neutral means $[\\ce{H+}] = [\\ce{OH-}]$. That is pH 7 only at 25 °C. In hot water $K_w$ is bigger, so neutral water there has a pH below 7.'
			},
			changes: [
				'− beaker and scale',
				'+ water’s equilibrium and $K_w$',
				'+ pure water and sodium hydroxide worked'
			],
			metrics: { h: '$10^{-12}$', ph: 12, oh: '$10^{-2}$' },
			scene: {
				entities: {
					eq: text(400, 55, '$\\ce{H2O + H2O <=> H3O+ + OH-}$', { size: 24 }),
					kw: text(400, 115, '$K_w = [\\ce{H+}][\\ce{OH-}] = 1.0 \\times 10^{-14}$ at 25 °C', {
						size: 26,
						w: 640
					}),
					pure: panel(
						50,
						180,
						340,
						[
							'$[\\ce{H+}] = [\\ce{OH-}]$',
							'$[\\ce{H+}]^2 = 10^{-14}$',
							'$[\\ce{H+}] = 10^{-7}$: pH 7'
						],
						{ title: 'Pure water', size: 17, highlight: 2 }
					),
					alk: panel(
						420,
						180,
						350,
						[
							'$[\\ce{OH-}] = 0.01 = 10^{-2}$',
							'$[\\ce{H+}] = 10^{-14} \\div 10^{-2} = 10^{-12}$',
							'pH = 12'
						],
						{ title: '0.01 mol/dm³ NaOH', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Weak acid pH',
			chapter: 'derive',
			title: 'The pH of a weak acid',
			body: [
				'A weak acid doesn’t give all its protons, so $[\\ce{H+}]$ is not the acid’s concentration. Use $K_a$ instead. Call the $\\ce{H+}$ made $x$: the same amount of ethanoate forms, and $x$ of the acid is used up.',
				'So little ionises that $0.1 - x$ is almost exactly 0.1. Then $K_a = x^2/c$, so <b>$[\\ce{H+}] = \\sqrt{K_a \\times c}$</b>. What is the pH of 0.1 mol/dm³ ethanoic acid?'
			],
			revealBody: [
				'<b>pH 2.87</b>, the 2.9 measured in the last lesson. $[\\ce{H+}] = 1.34 \\times 10^{-3}$ mol/dm³, almost 75 times less than in 0.1 mol/dm³ hydrochloric acid.'
			],
			callout: {
				kind: 'tip',
				text: 'The shortcut works while only a few per cent of the acid ionises. For a weak acid that ionises more, solve the full equation.'
			},
			changes: [
				'− $K_w$ and the panels',
				'+ ethanoic acid’s equilibrium',
				'+ start and equilibrium table',
				'+ the square-root working',
				'~ (after you answer) the pH fills in'
			],
			metrics: { h: '$1.34 \\times 10^{-3}$', ph: '?', oh: '?' },
			interact: {
				kind: 'input',
				prompt: 'pH of 0.1 mol/dm³ ethanoic acid: …',
				answer: 2.87,
				tolerance: 0.05,
				hints: [
					{
						values: [1],
						text: 'pH 1 would mean every molecule ionised, as in hydrochloric acid. Ethanoic acid is weak: use $x = \\sqrt{K_a c}$.'
					},
					{
						values: [5.74],
						text: 'You found $-\\log_{10}(K_a c)$. Take the square root first: $x = \\sqrt{K_a c}$.'
					},
					{
						values: [4.74],
						text: 'That’s the pKa of ethanoic acid, not the pH of this solution.'
					}
				],
				otherHint:
					'Work out $\\sqrt{1.8 \\times 10^{-5} \\times 0.1}$, then take $-\\log_{10}$ of it.'
			},
			scene: { entities: weakScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: weakScene(true) },
							metrics: { h: '$1.34 \\times 10^{-3}$', ph: '2.87', oh: '?' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$\\mathrm{pH} = -\\log_{10}[\\ce{H+}]$, and back again $[\\ce{H+}] = 10^{-\\mathrm{pH}}$.</li><li>One pH step is a <b>factor of ten</b> in $[\\ce{H+}]$: pH 2 has 100 times the $\\ce{H+}$ of pH 4.</li><li>For a strong acid, $[\\ce{H+}]$ equals the acid’s concentration. Diluting tenfold raises the pH by 1, but never past 7.</li><li>$K_w = [\\ce{H+}][\\ce{OH-}] = 1.0 \\times 10^{-14}$ at 25 °C: use it for alkalis.</li><li>For a weak acid, $[\\ce{H+}] = \\sqrt{K_a c}$ while only a little ionises.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: blood stays at pH 7.4 even when acids pour into it. A buffer is how.'
			},
			changes: ['− the working', '+ pH scale with four solutions', '+ recap card'],
			metrics: { h: '$1.34 \\times 10^{-3}$', ph: '2.87', oh: '?' },
			scene: {
				entities: {
					scale: phScale(100, 80, 600, {
						items: [2, 4, 7, 12],
						itemLabels: ['lemon', 'tomato', 'water', '0.01 M NaOH']
					}),
					rules: panel(
						110,
						200,
						580,
						[
							'$\\mathrm{pH} = -\\log_{10}[\\ce{H+}]$; $[\\ce{H+}] = 10^{-\\mathrm{pH}}$',
							'1 pH step = 10 times the $\\ce{H+}$',
							'strong acid: $[\\ce{H+}] = c$',
							'$K_w = [\\ce{H+}][\\ce{OH-}] = 1.0 \\times 10^{-14}$',
							'weak acid: $[\\ce{H+}] = \\sqrt{K_a c}$'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the pH of 0.001 mol/dm³ hydrochloric acid?',
			answer: 3,
			explain: 'HCl is strong, so $[\\ce{H+}] = 0.001 = 10^{-3}$ mol/dm³ and $\\mathrm{pH} = 3$.'
		},
		{
			kind: 'number',
			question: 'What is the pH of 0.1 mol/dm³ sodium hydroxide solution at 25 °C?',
			answer: 13,
			explain:
				'$[\\ce{OH-}] = 10^{-1}$, so $[\\ce{H+}] = 10^{-14} \\div 10^{-1} = 10^{-13}$ mol/dm³: pH 13.'
		},
		{
			kind: 'choice',
			question: 'A solution has $[\\ce{H+}] = 1 \\times 10^{-9}$ mol/dm³ at 25 °C. It is…',
			choices: [
				{ text: 'acidic, pH 9' },
				{ text: 'alkaline, pH 9', correct: true },
				{ text: 'acidic, pH −9' },
				{ text: 'neutral, pH 7' }
			],
			explain:
				'$\\mathrm{pH} = -\\log_{10}(10^{-9}) = 9$. That is above 7, so there is less $\\ce{H+}$ than in pure water: alkaline.'
		}
	]
};

export default lesson;
