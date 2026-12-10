import type { Entity } from '@dfs/engine';
import { glass, phColor, phScale } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/04-buffers.md
 * The buffer is a box of 20 counters (ids p0…p19): even ids start as HA
 * (blue), odd ids as A⁻ (accent). Added H⁺ counters slide onto an A⁻ and fade.
 *
 * Numbers: 0.001 mol H⁺ in 1 dm³ water → pH 3.00. pKa 4.74 (Ka 1.8e-5).
 * 0.1/0.1 buffer + 0.001 mol H⁺: 4.74 + log(0.099/0.101) = 4.73 (ratio 0.98).
 * Model 10/10: +2 H⁺ → 8/12, 4.74 − 0.18 = 4.56; +2 OH⁻ → 12/8, 4.92.
 * 0.2/0.1: 4.74 + 0.30 = 5.04. Blood: 6.1 + log 20 = 7.40.
 */

type Entities = Record<string, Entity>;

/** Particle centre i (a jittered 5 × 4 grid inside the box x 60–400, y 80–360). */
function spot(i: number): [number, number] {
	const jx = [6, -8, 4, -5, 9, -3, 7, -9, 2, -6];
	const jy = [-7, 5, 8, -4, 3, -9, 6, 2, -6, 7];
	return [100 + (i % 5) * 65 + jx[i % 10]!, 120 + Math.floor(i / 5) * 65 + jy[(i * 3) % 10]!];
}

/** The box: `toHA` are A⁻ ids now HA, `toA` are HA ids now A⁻. */
function box(toHA: number[] = [], toA: number[] = []): Entities {
	const out: Entities = { bx: rect(60, 80, 340, 280, { tone: 'muted', fill: 0.05 }) };
	for (let i = 0; i < 20; i++) {
		const ha = (i % 2 === 0 && !toA.includes(i)) || toHA.includes(i);
		const [x, y] = spot(i);
		out[`p${i}`] = counter(x, y, { r: 18, tone: ha ? 'blue' : 'accent', text: ha ? 'HA' : 'A⁻' });
	}
	out.lg1 = counter(80, 398, { r: 12, tone: 'blue' });
	out.lg1T = text(98, 398, '$\\ce{CH3COOH}$ (HA)', { size: 15, anchor: 'start' });
	out.lg2 = counter(250, 398, { r: 12, tone: 'accent' });
	out.lg2T = text(268, 398, '$\\ce{CH3COO-}$ (A⁻)', { size: 15, anchor: 'start' });
	return out;
}

// ── step 3: where does the H⁺ go? ──────────────────────────────────────────
const CATCH = [1, 7];

function acidIn(revealed: boolean): Entities {
	const out: Entities = revealed ? box(CATCH) : box();
	CATCH.forEach((id, k) => {
		const [x, y] = spot(id);
		out[`hp${k}`] = revealed
			? counter(x, y, { r: 12, tone: 'error', text: '+', alpha: 0 })
			: counter(170 + k * 60, 45, { r: 12, tone: 'error', text: '+' });
	});
	out.hpL = text(250 + 60, 45, '+ 2 $\\ce{H+}$', { size: 17, tone: 'error', anchor: 'start' });
	out.info = panel(
		415,
		90,
		360,
		revealed
			? ['$\\ce{CH3COO- + H+ -> CH3COOH}$', 'pH: 4.74 → 4.73 (1 cm³ of acid)']
			: ['$\\ce{H+}$ added: where does it go?', 'pH: 4.74 → ?'],
		{ size: 16, ...(revealed ? { highlight: 0 } : {}) }
	);
	return out;
}

// ── step 5: add acid or alkali ─────────────────────────────────────────────
function dose(add: string) {
	if (add === 'acid')
		return {
			scene: {
				entities: {
					...box(CATCH),
					info: panel(
						415,
						90,
						360,
						[
							'$\\ce{CH3COO- + H+ -> CH3COOH}$',
							'HA: 12, A⁻: 8',
							'pH $= 4.74 + \\log_{10}(8/12) = 4.56$'
						],
						{ size: 16, highlight: 2 }
					)
				}
			},
			metrics: { ph: '4.56', ratio: '0.67' }
		};
	if (add === 'alkali')
		return {
			scene: {
				entities: {
					...box([], [4, 12]),
					info: panel(
						415,
						90,
						360,
						[
							'$\\ce{CH3COOH + OH- -> CH3COO- + H2O}$',
							'HA: 8, A⁻: 12',
							'pH $= 4.74 + \\log_{10}(12/8) = 4.92$'
						],
						{ size: 16, highlight: 2 }
					)
				}
			},
			metrics: { ph: '4.92', ratio: '1.5' }
		};
	return {
		scene: {
			entities: {
				...box(),
				info: panel(
					415,
					90,
					360,
					[
						'$\\ce{CH3COOH <=> CH3COO- + H+}$',
						'HA: 10, A⁻: 10',
						'pH $= 4.74 + \\log_{10}(10/10) = 4.74$'
					],
					{ size: 16, highlight: 2 }
				)
			}
		},
		metrics: { ph: '4.74', ratio: '1' }
	};
}

// ── step 6 ─────────────────────────────────────────────────────────────────
function designScene(revealed: boolean): Entities {
	return {
		chk: panel(
			60,
			50,
			680,
			[
				'A⁻: 0.1 − 0.001 = 0.099 mol',
				'HA: 0.1 + 0.001 = 0.101 mol',
				'$\\mathrm{pH} = 4.74 + \\log_{10}\\dfrac{0.099}{0.101} = 4.73$'
			],
			{ title: 'Check step 1', size: 17 }
		),
		des: panel(
			60,
			236,
			680,
			[
				'0.1 mol/dm³ ethanoic acid + 0.2 mol/dm³ sodium ethanoate',
				'$\\mathrm{pH} = 4.74 + \\log_{10}\\dfrac{0.2}{0.1}$',
				revealed ? '$= 4.74 + 0.30 = 5.04$' : '$= 4.74 + \\log_{10} 2 = \\ ?$'
			],
			{ title: 'More base than acid', size: 17, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

const BOX_PANEL = () =>
	panel(
		415,
		90,
		360,
		[
			'HA: $\\ce{CH3COOH}$, 0.1 mol/dm³',
			'A⁻: $\\ce{CH3COO-}$, 0.1 mol/dm³',
			'(the A⁻ comes from sodium ethanoate)',
			'pH = 4.74'
		],
		{ title: 'Ethanoic acid buffer', size: 16 }
	);

const lesson: LessonInput = {
	id: 'buffers',
	title: 'Buffers: how blood holds pH 7.4',
	summary:
		'A drop of acid crashes the pH of water from 7 to 3, but the same drop in a buffer moves it by 0.01. Two stores of particles, and one log equation, explain how your blood stays at 7.4.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['ph-calculations'],
	metrics: [
		{ key: 'ph', label: 'pH' },
		{ key: 'ratio', label: '$[\\ce{A-}]/[\\ce{HA}]$' }
	],
	goals: [
		{ text: 'Describe a buffer as a weak acid with plenty of its conjugate base', step: 2 },
		{
			text: 'Explain how the conjugate base removes added $\\ce{H+}$ and the acid removes added $\\ce{OH-}$',
			step: 5
		},
		{
			text: 'Derive $\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}\\dfrac{[\\ce{A-}]}{[\\ce{HA}]}$',
			step: 4
		},
		{ text: 'Calculate the pH of a buffer, and its small change when acid is added', step: 6 },
		{ text: 'Explain blood’s carbonic acid–hydrogencarbonate buffer', step: 7 }
	],
	steps: [
		{
			short: 'Blood at 7.4',
			chapter: 'problem',
			title: 'Why doesn’t your blood turn acidic?',
			body: [
				'When you sprint, your muscles release acids into your blood. Yet blood stays between pH 7.35 and 7.45; outside that range you would be seriously ill.',
				'Try it in a lab. Add 1 cm³ of 1 mol/dm³ hydrochloric acid to a litre of pure water: the pH crashes from 7 to 3. Add the same to a litre of a <b>buffer</b> solution, and the pH barely moves. <b>How?</b>'
			],
			callout: {
				kind: 'tip',
				text: '1 cm³ of 1 mol/dm³ acid is 0.001 mol of $\\ce{H+}$. In a litre of water that is $10^{-3}$ mol/dm³: pH 3, ten thousand times more $\\ce{H+}$ than before.'
			},
			changes: ['+ two beakers', '+ the same drop of acid into each'],
			metrics: { ph: '?', ratio: '?' },
			scene: {
				entities: {
					top: text(400, 50, '+ 1 cm³ of 1 mol/dm³ HCl to each', { size: 20 }),
					aL: segment(230, 80, 230, 180, { arrow: 'end', tone: 'error' }),
					aR: segment(570, 80, 570, 180, { arrow: 'end', tone: 'error' }),
					bL: glass('beaker', 230, 330, { fill: 0.6, liquid: phColor(3), liquidAlpha: 0.6 }),
					bLn: text(230, 358, '1 dm³ pure water', { size: 18 }),
					bLp: text(230, 392, 'pH 7 → 3', { size: 20, tone: 'error' }),
					bR: glass('beaker', 570, 330, {
						fill: 0.6,
						liquid: phColor(4.74),
						liquidAlpha: 0.6
					}),
					bRn: text(570, 358, '1 dm³ buffer', { size: 18 }),
					bRp: text(570, 392, 'pH 4.74 → ?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Inside a buffer',
			chapter: 'explore',
			title: 'A weak acid and its conjugate base, together',
			body: [
				'A buffer is a weak acid mixed with plenty of its own conjugate base. A common lab buffer is 0.1 mol/dm³ ethanoic acid with 0.1 mol/dm³ sodium ethanoate, which supplies ethanoate ions.',
				'So the solution holds two big stores: whole acid molecules, <b>HA</b>, ready to give a proton, and ethanoate ions, <b>A⁻</b>, ready to take one.'
			],
			callout: {
				kind: 'concept',
				text: 'In plain ethanoic acid only about 1 molecule in 75 is ionised, so there is hardly any A⁻. Adding sodium ethanoate makes both stores large.'
			},
			changes: ['− the beakers', '+ a box of HA and A⁻ particles', '+ the buffer’s recipe'],
			metrics: { ph: '4.74', ratio: '1' },
			scene: {
				entities: {
					...box(),
					info: BOX_PANEL(),
					eq: text(595, 330, '$\\ce{CH3COOH <=> CH3COO- + H+}$', { size: 18 })
				}
			}
		},
		{
			short: 'Where does H⁺ go?',
			chapter: 'predict',
			title: 'Add acid: where does the H⁺ go?',
			body: [
				'Now add some acid to the buffer: extra $\\ce{H+}$ ions arrive.',
				'What happens to them?'
			],
			revealBody: [
				'<b>Ethanoate ions mop them up:</b> $\\ce{CH3COO- + H+ -> CH3COOH}$. The added $\\ce{H+}$ is locked inside weak acid molecules, which hardly ionise again.',
				'The 1 cm³ of acid from step 1 changes this buffer’s pH from 4.74 to only 4.73.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why a buffer needs a <b>weak</b> acid. Its conjugate base holds on to protons. The $\\ce{Cl-}$ of a strong acid would let them go again.'
			},
			changes: [
				'+ two H⁺ ions',
				'~ panel asks where they go',
				'~ (after you answer) two A⁻ become HA'
			],
			metrics: { ph: '?', ratio: '?' },
			predict: {
				question: 'The added H⁺ ions…',
				choices: [
					{
						text: 'stay free in the water, so the pH falls a lot',
						hint: 'That’s what happens in pure water. In a buffer, something grabs them.'
					},
					{ text: 'are taken by ethanoate ions, making ethanoic acid', correct: true },
					{
						text: 'are taken by ethanoic acid molecules',
						hint: 'HA already has its proton. It’s the conjugate base, A⁻, that takes protons.'
					},
					{
						text: 'are neutralised by water',
						hint: 'Water takes a proton only to become H₃O⁺, which is still the acid. The pH would still fall a lot.'
					}
				]
			},
			scene: { entities: acidIn(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: acidIn(true) }, metrics: { ph: '4.73', ratio: '0.98' } }
					: {}
		},
		{
			short: 'The buffer equation',
			chapter: 'derive',
			title: 'Why the pH depends on the ratio',
			body: [
				'Start from $K_a$ and rearrange it for $[\\ce{H+}]$. Then take minus the log of both sides, as in the pH lesson. The result is the <b>Henderson–Hasselbalch equation</b>.',
				'The pH depends on the pKa and on the <b>ratio</b> of base to acid, not on how much water there is. With equal amounts the ratio is 1, $\\log_{10} 1 = 0$, and the pH equals the pKa: 4.74.'
			],
			callout: {
				kind: 'tip',
				text: 'Logs turn multiplying into adding: $-\\log_{10}(K_a \\times r) = -\\log_{10} K_a - \\log_{10} r$. Turning the fraction upside down changes the sign of its log.'
			},
			changes: [
				'− the box of particles',
				'+ the $K_a$ expression',
				'+ rearranging into the buffer equation'
			],
			metrics: { ph: '4.74', ratio: '1' },
			scene: {
				entities: {
					ka: text(230, 95, '$K_a = [\\ce{H+}][\\ce{A-}] \\,/\\, [\\ce{HA}]$', {
						size: 28,
						w: 320
					}),
					hh: text(590, 95, 'Henderson–Hasselbalch', { size: 18, tone: 'muted' }),
					work: panel(
						60,
						180,
						680,
						[
							'rearrange: $[\\ce{H+}] = K_a \\times \\dfrac{[\\ce{HA}]}{[\\ce{A-}]}$',
							'take $-\\log_{10}$: $\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}\\dfrac{[\\ce{A-}]}{[\\ce{HA}]}$',
							'equal amounts: $\\log_{10} 1 = 0$, so pH = pKa = 4.74'
						],
						{ size: 18, highlight: 1, lineH: 40 }
					)
				}
			}
		},
		{
			short: 'Acid or alkali',
			chapter: 'explore',
			title: 'Add acid, add alkali',
			body: [
				'Switch between adding a little acid and a little alkali. The model has 10 HA and 10 A⁻; each dose is 2 particles.',
				'Added $\\ce{H+}$ turns A⁻ into HA. Added $\\ce{OH-}$ takes a proton from HA, making A⁻ and water. Either way the ratio shifts only a little, so <b>the pH moves only a little</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'This dose is huge: it uses up a fifth of one store. Even so the pH moves only 0.18. A real dose, like the 1 cm³ in step 1, moves it by about 0.01.'
			},
			changes: ['− the equation panel', '+ the box again', '+ add switch', '+ live pH working'],
			metrics: dose('none').metrics,
			interact: {
				kind: 'toggle',
				key: 'add',
				label: 'Add',
				value: 'none',
				options: [
					{ value: 'none', label: 'nothing' },
					{ value: 'acid', label: '2 H⁺' },
					{ value: 'alkali', label: '2 OH⁻' }
				]
			},
			scene: dose('none').scene,
			live: (v) => dose(String(v.add))
		},
		{
			short: 'Design a buffer',
			chapter: 'technique',
			title: 'Calculate a buffer’s pH',
			body: [
				'Check the claim from step 1. A litre of buffer holds 0.1 mol of each. Adding 0.001 mol of $\\ce{H+}$ turns 0.001 mol of A⁻ into HA, so the ratio becomes 0.099/0.101 and the pH 4.73.',
				'To make a buffer with a higher pH, use more base than acid. What is the pH with 0.2 mol/dm³ sodium ethanoate and 0.1 mol/dm³ ethanoic acid?'
			],
			revealBody: [
				'<b>5.04.</b> The ratio is 2 and $\\log_{10} 2 = 0.30$. A buffer works best within about 1 pH unit of its pKa, where both stores are still large.'
			],
			callout: {
				kind: 'concept',
				text: 'To make a buffer for a different pH, choose a weak acid whose pKa is close to the pH you want, then fine-tune the ratio.'
			},
			changes: [
				'− the box',
				'+ check of step 1',
				'+ a buffer with twice as much base',
				'~ (after you answer) its pH fills in'
			],
			metrics: { ph: '?', ratio: '2' },
			interact: {
				kind: 'input',
				prompt: 'pH of the buffer: …',
				answer: 5.04,
				tolerance: 0.02,
				hints: [
					{
						values: [4.44],
						text: 'You used the ratio upside down. It is base over acid: 0.2 ÷ 0.1.'
					},
					{
						values: [4.74],
						text: 'That’s the pKa, the pH when the amounts are equal. Here there is twice as much base.'
					}
				],
				otherHint: 'pH = 4.74 + log₁₀(0.2 ÷ 0.1).'
			},
			scene: { entities: designScene(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: designScene(true) }, metrics: { ph: '5.04', ratio: '2' } }
					: {}
		},
		{
			short: 'Blood’s buffer',
			chapter: 'insight',
			title: 'Blood: carbonic acid and hydrogencarbonate',
			body: [
				'Your blood’s main buffer is carbonic acid, $\\ce{H2CO3}$, made from dissolved carbon dioxide, with its conjugate base, hydrogencarbonate, $\\ce{HCO3-}$. Blood holds about 20 times more base than acid.',
				'The buffer equation gives 6.1 + log₁₀ 20 = <b>7.4</b>. When acid enters, $\\ce{HCO3-}$ takes it up as $\\ce{H2CO3}$, which breaks into $\\ce{CO2}$ and water. You breathe that $\\ce{CO2}$ out, which is one reason you pant after a sprint.'
			],
			callout: {
				kind: 'warn',
				text: 'A buffer doesn’t hold the pH at 7, and it can’t resist for ever. It keeps the pH near its own pKa, and once one store (A⁻ or HA) runs out, the pH changes fast.'
			},
			changes: [
				'− the calculation panels',
				'+ blood’s equilibrium',
				'+ blood’s buffer worked',
				'+ pH scale at 7.4'
			],
			metrics: { ph: '7.4', ratio: '20' },
			scene: {
				entities: {
					eq: text(400, 60, '$\\ce{CO2 + H2O <=> H2CO3 <=> H+ + HCO3-}$', { size: 24 }),
					blood: panel(
						60,
						110,
						380,
						[
							'$\\mathrm{p}K_a = 6.1$',
							'$[\\ce{HCO3-}] : [\\ce{H2CO3}] = 20 : 1$',
							'$\\mathrm{pH} = 6.1 + \\log_{10} 20 = 6.1 + 1.30 = 7.4$'
						],
						{ title: 'In blood (37 °C)', size: 17, highlight: 2 }
					),
					scale: phScale(460, 200, 315, { value: 7.4, valueLabel: 'blood 7.4' }),
					range: text(618, 275, 'healthy: 7.35 to 7.45', { size: 16, tone: 'muted' }),
					breathe: text(400, 360, 'you breathe out the $\\ce{CO2}$', { size: 18, tone: 'blue' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>buffer</b> is a weak acid (HA) with plenty of its conjugate base (A⁻).</li><li>Added $\\ce{H+}$ is taken by A⁻; added $\\ce{OH-}$ is taken by HA. The ratio changes only a little.</li><li>$\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}\\dfrac{[\\ce{A-}]}{[\\ce{HA}]}$: equal amounts give pH = pKa.</li><li>A buffer keeps the pH near its pKa, not at 7, and it fails once a store runs out.</li><li>Blood uses $\\ce{H2CO3}$ and $\\ce{HCO3-}$ (ratio 1 : 20) to stay at pH 7.4, helped by breathing out $\\ce{CO2}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: “insoluble” salts dissolve a little too. Another equilibrium constant, $K_{sp}$, says exactly how much.'
			},
			changes: ['− blood’s buffer', '+ the box of particles', '+ recap card'],
			metrics: { ph: '4.74', ratio: '1' },
			scene: {
				entities: {
					...box(),
					rules: panel(
						415,
						90,
						360,
						[
							'buffer = weak acid + its conjugate base',
							'A⁻ mops up $\\ce{H+}$; HA mops up $\\ce{OH-}$',
							'$\\mathrm{pH} = \\mathrm{p}K_a + \\log_{10}\\dfrac{[\\ce{A-}]}{[\\ce{HA}]}$',
							'equal amounts: pH = pKa',
							'blood: $\\ce{H2CO3}$ / $\\ce{HCO3-}$, pH 7.4'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which mixture makes a buffer?',
			choices: [
				{ text: 'hydrochloric acid with sodium chloride' },
				{ text: 'sodium hydroxide with sodium chloride' },
				{ text: 'methanoic acid with sodium methanoate', correct: true },
				{ text: 'pure water with a little salt' }
			],
			explain:
				'A buffer needs a weak acid together with plenty of its own conjugate base. Hydrochloric acid is strong, and the others have no weak acid at all.'
		},
		{
			kind: 'number',
			question:
				'An ethanoic acid buffer (pKa 4.74) has $[\\ce{A-}] = 0.05$ and $[\\ce{HA}] = 0.5$ mol/dm³. What is its pH? Give 2 decimal places.',
			answer: 3.74,
			tolerance: 0.01,
			explain:
				'$\\mathrm{pH} = 4.74 + \\log_{10}(0.05/0.5) = 4.74 + \\log_{10} 0.1 = 4.74 - 1 = 3.74$.'
		},
		{
			kind: 'choice',
			question: 'You add an equal volume of water to a buffer. What happens to its pH?',
			choices: [
				{ text: 'It stays about the same', correct: true },
				{ text: 'It moves to 7' },
				{ text: 'It rises by 1' },
				{ text: 'It halves' }
			],
			explain:
				'Both $\\ce{HA}$ and $\\ce{A-}$ are diluted by the same factor, so their ratio, and so the pH, hardly changes.'
		}
	]
};

export default lesson;
