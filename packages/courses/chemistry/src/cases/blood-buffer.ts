import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/blood-buffer.md
 * Blood is a chem-2d test tube with dark-red liquid. The two stores are rect
 * bars, 8 scene units per mmol/L. For the narrow pH range the kit's phScale
 * is too coarse, so steps 5 and 6 use a zoomed band built from rects:
 * pH 7.0–7.8 across x 60–740 (850 units per pH), healthy 7.35–7.45 shaded.
 *
 * Numbers (python3): pH = 6.1 + log10([HCO3⁻] ÷ (0.03 × pCO2)), pCO2 in mmHg.
 * 24 ÷ (0.03 × 40) = 24 ÷ 1.2 = 20, log 20 = 1.30 → 7.40. [H⁺] = 10^−7.40 =
 * 4.0 × 10⁻⁸ mol/dm³; 10^0.1 = 1.26. Trap: 6.1 + log(24 ÷ 40) = 5.88.
 * Slider: 20 → 7.70, 30 → 7.53, 35 → 7.46, 45 → 7.35, 50 → 7.30,
 * 60 → 7.22, 80 → 7.10. Sprint (example): HCO3⁻ 24 → 19: at 40 mmHg
 * 6.1 + log(19 ÷ 1.2) = 7.30; panting to 32 mmHg: 6.1 + log(19 ÷ 0.96) = 7.40.
 */

type Entities = Record<string, Entity>;

const PKA = 6.1;
const K = 0.03; // mmol/L of dissolved CO₂ per mmHg
const BASE = 24; // mmol/L of HCO₃⁻
const ph = (hco3: number, pco2: number) => PKA + Math.log10(hco3 / (K * pco2));
const f2 = (x: number) => x.toFixed(2);
const fK = (x: number) => Number((K * x).toFixed(2)).toString();

const BLOOD = '#a4161a';

function tube(): Entities {
	return {
		blood: glass('tube', 110, 340, {
			w: 50,
			h: 220,
			fill: 0.8,
			liquid: BLOOD,
			liquidAlpha: 0.75,
			label: 'blood sample'
		})
	};
}

// ── The two stores ──────────────────────────────────────────────────────────
const BAR_Y = 360; // bottom of the bars
function stores(): Entities {
	const acid = K * 40;
	return {
		eq: text(400, 50, '$\\ce{CO2 + H2O <=> H2CO3 <=> H+ + HCO3-}$', { size: 22, w: 720 }),
		acidBar: rect(110, BAR_Y - acid * 8, 90, acid * 8, { tone: 'error', fill: 0.6, width: 2 }),
		baseBar: rect(250, BAR_Y - BASE * 8, 90, BASE * 8, { tone: 'blue', fill: 0.5, width: 2 }),
		acidL: text(155, BAR_Y - acid * 8 - 50, 'acid store', { size: 16, tone: 'error' }),
		acidN: text(155, BAR_Y - acid * 8 - 24, '1.2 mmol/L', { size: 16, tone: 'error' }),
		baseL: text(295, BAR_Y + 22, 'base store: 24 mmol/L', { size: 16, tone: 'blue' }),
		floor: segment(90, BAR_Y, 360, BAR_Y, { width: 2, tone: 'muted' })
	};
}

// ── A zoomed pH band, 7.0 to 7.8 ────────────────────────────────────────────
const BX = (p: number) => 60 + (p - 7) * 850;
const BAND_Y = 300;
function band(marks: { id: string; p: number; tone: Tone; label: string }[]): Entities {
	const e: Entities = {
		band: rect(BX(7), BAND_Y, BX(7.8) - BX(7), 36, { tone: 'muted', fill: 0.08, width: 1.5 }),
		ok: rect(BX(7.35), BAND_Y, BX(7.45) - BX(7.35), 36, { tone: 'result', fill: 0.35, width: 0 }),
		acidosis: text(BX(7.15), BAND_Y + 18, 'too acidic', { size: 15, tone: 'error' }),
		alkalosis: text(BX(7.63), BAND_Y + 18, 'too alkaline', { size: 15, tone: 'blue' })
	};
	[7.0, 7.2, 7.4, 7.6, 7.8].forEach((p, i) => {
		e[`tk${i}`] = segment(BX(p), BAND_Y + 36, BX(p), BAND_Y + 46, { width: 2, tone: 'muted' });
		e[`tl${i}`] = text(BX(p), BAND_Y + 64, p.toFixed(1), { size: 15, tone: 'muted' });
	});
	e.okL = text(BX(7.4), BAND_Y + 100, 'healthy: 7.35 to 7.45', { size: 15, tone: 'result' });
	marks.forEach((m) => {
		const x = BX(Math.max(7, Math.min(7.8, m.p)));
		e[m.id] = segment(x, BAND_Y - 26, x, BAND_Y - 4, { arrow: 'end', width: 3, tone: m.tone });
		e[`${m.id}L`] = text(x, BAND_Y - 44, m.label, { size: 16, tone: m.tone });
	});
	return e;
}

const status = (p: number) =>
	p < 7.35 - 0.001 ? 'too acidic' : p > 7.45 + 0.001 ? 'too alkaline' : 'healthy';
const statusTone = (p: number): Tone =>
	p < 7.35 - 0.001 ? 'error' : p > 7.45 + 0.001 ? 'blue' : 'result';

// ── Step 5: change the CO₂ ──────────────────────────────────────────────────
function breathe(pco2: number) {
	const p = ph(BASE, pco2);
	const acid = fK(pco2);
	return {
		scene: {
			entities: {
				work: panel(
					40,
					40,
					460,
					[
						`$p\\ce{CO2}$ = ${pco2} mmHg`,
						`dissolved $\\ce{CO2}$: $0.03 \\times ${pco2} = ${acid}$ mmol/L`,
						`pH $= 6.1 + \\log_{10}(24 \\div ${acid}) = ${f2(p)}$`
					],
					{ title: 'Your blood', size: 17, highlight: 2 }
				),
				big: text(640, 90, `pH ${f2(p)}`, { size: 30, tone: statusTone(p) }),
				state: text(640, 140, status(p), { size: 18, tone: statusTone(p) }),
				...band([{ id: 'now', p, tone: statusTone(p), label: f2(p) }])
			}
		},
		metrics: { ratio: `${(BASE / (K * pco2)).toFixed(1)} : 1`, ph: f2(p), co2: `${pco2} mmHg` }
	};
}

const START = { ratio: '?', ph: '?', co2: '40 mmHg' };
const RATIO = { ratio: '20 : 1', ph: '?', co2: '40 mmHg' };
const DONE = { ratio: '20 : 1', ph: '7.40', co2: '40 mmHg' };

const clampCo2 = (v: unknown) => Math.max(20, Math.min(80, Math.round(Number(v) / 5) * 5));

const study: CaseStudyInput = {
	category: 'body',
	uses: ['buffers', 'ph-calculations'],
	lesson: {
		id: 'blood-buffer',
		title: 'Why your blood stays at pH 7.4',
		summary:
			'A blood test gives two numbers: hydrogencarbonate and carbon dioxide. Put them in the buffer equation and out comes 7.40, and the reason you pant after a sprint.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'ratio', label: 'Base : acid' },
			{ key: 'ph', label: 'Blood pH' },
			{ key: 'co2', label: 'CO₂ pressure' }
		],
		steps: [
			{
				short: 'A blood test',
				chapter: 'problem',
				title: 'What sets your blood at pH 7.4?',
				body: [
					'Healthy blood stays between <b>pH 7.35 and 7.45</b>. Outside that narrow range, enzymes stop working well, and you become seriously ill.',
					'A hospital blood test measures two things: hydrogencarbonate, 24 mmol/L, and the pressure of carbon dioxide, 40 mmHg (normal values). Can you get the pH from those two numbers?'
				],
				callout: {
					kind: 'concept',
					text: 'Doctors measure blood gases in mmHg (millimetres of mercury). 40 mmHg is about 5.3 kPa. mmol/L is millimoles per litre (per dm³).'
				},
				changes: ['+ a blood sample', '+ the blood test', '+ the question'],
				metrics: START,
				scene: {
					entities: {
						...tube(),
						info: panel(
							260,
							90,
							440,
							[
								'hydrogencarbonate, $\\ce{HCO3-}$: 24 mmol/L',
								'carbon dioxide, $p\\ce{CO2}$: 40 mmHg',
								'healthy: pH 7.35 to 7.45',
								'this blood: pH ?'
							],
							{ title: 'Blood test', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Two stores',
				chapter: 'insight',
				title: 'A weak acid and its base, in your blood',
				body: [
					'Carbon dioxide from your cells dissolves in blood and makes <b>carbonic acid</b>, a weak acid. Its conjugate base is hydrogencarbonate, $\\ce{HCO3-}$. Together they are a buffer.',
					'The acid store is the dissolved carbon dioxide: 0.03 mmol/L for every mmHg, so $0.03 \\times 40 = 1.2$ mmol/L. The base store is 24 mmol/L, <b>20 times</b> bigger.'
				],
				callout: {
					kind: 'concept',
					text: 'Nearly all the carbonic acid falls apart into $\\ce{CO2}$ and water, so the dissolved $\\ce{CO2}$ counts as the acid. Its pKa at body temperature is 6.1.'
				},
				changes: ['− the sample and panel', '+ the buffer equilibrium', '+ the two stores as bars'],
				metrics: RATIO,
				scene: {
					entities: {
						...stores(),
						facts: panel(
							410,
							110,
							360,
							[
								'acid: $0.03 \\times 40 = 1.2$ mmol/L',
								'base: $\\ce{HCO3-}$ = 24 mmol/L',
								'base : acid = $24 \\div 1.2 = 20$',
								'pKa = 6.1 (at 37 °C)'
							],
							{ title: 'Blood’s buffer', size: 17, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Twenty times more base than acid',
				body: [
					'The pKa is 6.1, and there is 20 times more base than acid. Make a guess before you work it out.'
				],
				revealBody: [
					'<b>pH 7.4.</b> The base store pushes the pH above the pKa, but only by $\\log_{10} 20 = 1.30$, not by 20.'
				],
				changes: ['~ (after you answer) the pH appears'],
				metrics: RATIO,
				predict: {
					question: 'The pH of this blood is about…',
					choices: [
						{
							text: '7.0: a buffer keeps things neutral',
							hint: 'A buffer holds the pH near its own pKa, shifted by the ratio. It has nothing special to do with 7.'
						},
						{
							text: '6.1: a buffer’s pH equals its pKa',
							hint: 'Only when acid and base are equal, so the ratio is 1 and its log is 0. Here the ratio is 20.'
						},
						{ text: '7.4', correct: true },
						{
							text: 'About 26: add the 20 to the 6.1',
							hint: 'The buffer equation uses the log of the ratio. $\\log_{10} 20$ is only 1.30.'
						}
					]
				},
				scene: {
					entities: {
						...stores(),
						q: text(590, 220, 'pH = ?', { size: 30, tone: 'unknown' })
					}
				},
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: {
										...stores(),
										q: text(590, 220, 'pH 7.40', { size: 30, tone: 'result' })
									}
								},
								metrics: DONE
							}
						: {}
			},
			{
				short: 'The buffer equation',
				chapter: 'derive',
				title: 'pH = pKa + log(base ÷ acid)',
				body: [
					'Use the buffer equation from the buffers lesson, with the dissolved carbon dioxide as the acid: $\\mathrm{pH} = 6.1 + \\log_{10}(24 \\div 1.2) = 6.1 + \\log_{10} 20 = 6.1 + 1.30 = $ <b>7.40</b>.',
					'Back to hydrogen ions with $[\\ce{H+}] = 10^{-\\mathrm{pH}}$: $10^{-7.40} = 4.0 \\times 10^{-8}$ mol/dm³. A fall of only 0.1 in pH means $10^{0.1} = 1.26$ times the $\\ce{H+}$: 26 % more.'
				],
				callout: {
					kind: 'warn',
					text: 'Don’t put the 40 mmHg in as the acid. It is a pressure, not a concentration: $6.1 + \\log_{10}(24 \\div 40) = 5.88$, which no living person has. First turn it into mmol/L: $0.03 \\times 40 = 1.2$.'
				},
				changes: ['− the bars', '+ the working', '+ zoomed pH scale'],
				metrics: DONE,
				scene: {
					entities: {
						work: panel(
							40,
							30,
							720,
							[
								'$\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}(\\text{base} \\div \\text{acid})$',
								'$= 6.1 + \\log_{10}(24 \\div (0.03 \\times 40))$',
								'$= 6.1 + \\log_{10} 20 = 6.1 + 1.30 = 7.40$',
								'$[\\ce{H+}] = 10^{-7.40} = 4.0 \\times 10^{-8}$ mol/dm³'
							],
							{ title: 'The buffer equation', size: 17, highlight: 2 }
						),
						...band([{ id: 'now', p: 7.4, tone: 'result', label: '7.40' }])
					}
				}
			},
			{
				short: 'Breathe in and out',
				chapter: 'explore',
				title: 'Your breathing sets the acid store',
				body: [
					'Drag the slider to change the carbon dioxide in your blood. Breathe slowly, or hold your breath, and carbon dioxide builds up. Breathe fast and you blow it off.',
					'More carbon dioxide means a bigger acid store and a <b>lower pH</b>. At 50 mmHg the blood is already at 7.30, too acidic. At 30 mmHg it is 7.53, too alkaline.'
				],
				changes: ['− the working', '+ slider: carbon dioxide pressure', '~ the pH follows'],
				metrics: breathe(40).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'co2', label: 'CO₂ pressure (mmHg)', min: 20, max: 80, step: 5, value: 40 }
					]
				},
				scene: breathe(40).scene,
				live: (v) => breathe(clampCo2(v.co2))
			},
			{
				short: 'After a sprint',
				chapter: 'insight',
				title: 'Why you pant after a sprint',
				body: [
					'Sprinting muscles make lactic acid. Its $\\ce{H+}$ is mopped up by hydrogencarbonate, so the base store falls: say from 24 to 19 mmol/L (an example). With the same breathing, the pH would drop to 7.30.',
					'So you <b>pant</b>. Fast breathing blows off carbon dioxide, down to about 32 mmHg, and the acid store shrinks to 0.96 mmol/L. The ratio is back near 20, and the pH back to 7.40.'
				],
				callout: {
					kind: 'insight',
					text: 'Your lungs fix the acid store in minutes. Over hours and days, your kidneys adjust the base store too.'
				},
				changes: [
					'− the slider',
					'+ a sprint: base store 24 → 19',
					'+ two pointers: before and after panting'
				],
				metrics: { ratio: '20 : 1', ph: '7.30 → 7.40', co2: '40 → 32 mmHg' },
				scene: {
					entities: {
						work: panel(
							40,
							30,
							720,
							[
								'lactic acid uses up $\\ce{HCO3-}$: 24 → 19 mmol/L',
								'same breathing: $6.1 + \\log_{10}(19 \\div 1.2) = 7.30$',
								'panting, 32 mmHg: $0.03 \\times 32 = 0.96$ mmol/L',
								'$6.1 + \\log_{10}(19 \\div 0.96) = 7.40$'
							],
							{ title: 'After a sprint', size: 17, highlight: 3 }
						),
						...band([
							{ id: 'now', p: ph(19, 40), tone: 'error', label: '7.30' },
							{ id: 'pant', p: ph(19, 32), tone: 'result', label: '7.40' }
						])
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Blood is buffered by dissolved <b>carbon dioxide</b> (the acid) and <b>hydrogencarbonate</b> (the base).</li><li>Acid store: $0.03 \\times p\\ce{CO2}$ = 1.2 mmol/L. Base store: 24 mmol/L. Ratio 20.</li><li>$\\mathrm{pH} = 6.1 + \\log_{10} 20 = 7.40$, and $[\\ce{H+}] = 4.0 \\times 10^{-8}$ mol/dm³.</li><li>Breathing changes the acid store: more $\\ce{CO2}$, lower pH. Panting brings the pH back after a sprint.</li><li>Chemistry used: buffers; pH calculations.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Breathing into a paper bag used to be advice for over-breathing, to keep carbon dioxide in. Doctors no longer recommend it, but the chemistry behind the idea is this buffer.'
				},
				changes: ['− the sprint working', '+ the blood sample and the rules'],
				metrics: DONE,
				scene: {
					entities: {
						...tube(),
						rules: panel(
							260,
							90,
							470,
							[
								'acid: dissolved $\\ce{CO2}$ = $0.03 \\times p\\ce{CO2}$',
								'base: $\\ce{HCO3-}$, about 24 mmol/L',
								'$\\mathrm{pH} = 6.1 + \\log_{10}(\\text{base} \\div \\text{acid})$',
								'more $\\ce{CO2}$ → lower pH'
							],
							{ title: 'Rules', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
