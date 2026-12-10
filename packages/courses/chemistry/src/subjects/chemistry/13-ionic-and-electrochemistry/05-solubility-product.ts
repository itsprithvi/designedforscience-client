import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { counter, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/05-solubility-product.md
 * The crystal is 18 counters (ids x0…x17, Ag⁺ where row + column is even);
 * free ions are f0…f3. A precipitate is a glass with `solid` and a grey liquid.
 *
 * Numbers (masses from the kit): AgCl Ksp 1.8e-10 → s = 1.34e-5 mol/dm³ ×
 * 143.4 = 1.9 mg/dm³. CaF₂ 3.9e-11 → s = (Ksp/4)^(1/3) = 2.1e-4, × 78.1 = 17 mg.
 * BaSO₄ 1.1e-10 → s = 1.05e-5, × 233.4 = 2.4 mg. Tap water [Cl⁻] = 1e-3:
 * Q = 10^(n − 3) > 1.8e-10 from n = −6. Common ion: 1.8e-10/0.1 = 1.8e-9,
 * 1.34e-5/1.8e-9 = 7450 ("about 7,500").
 */

type Entities = Record<string, Entity>;

const CLOUDY = { liquid: '#b8bcc4', liquidAlpha: 0.7, solid: 0.1, solidColor: '#8d939c' };
const CLEAR = { liquid: 'blue', liquidAlpha: 0.15 };

const ion = (x: number, y: number, ag: boolean) =>
	counter(x, y, { r: 15, tone: ag ? 'muted' : 'result', text: ag ? 'Ag⁺' : 'Cl⁻' });

// ── step 2: the crystal swaps ions with the water ──────────────────────────
const cell = (i: number): [number, number] => [135 + (i % 6) * 34, 290 + Math.floor(i / 6) * 34];
const isAg = (i: number) => ((i % 6) + Math.floor(i / 6)) % 2 === 0;

function crystal(later: boolean): Entities {
	const out: Entities = {
		bk: glass('beaker', 220, 380, { w: 300, h: 260, fill: 0.85, ...CLEAR })
	};
	for (let i = 0; i < 18; i++) {
		const [x, y] = i === 2 && later ? [250, 215] : cell(i);
		out[`x${i}`] = ion(x, y, isAg(i));
	}
	const [cx, cy] = cell(2);
	out.f0 = later ? ion(cx, cy, true) : ion(115, 200, true);
	out.f1 = ion(195, 245, false);
	out.f2 = ion(300, 185, false);
	out.f3 = ion(150, 180, true);
	out.info = panel(
		440,
		110,
		330,
		[
			'$\\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$',
			'rate of dissolving = rate of precipitating',
			'4 ions in the water, at both moments'
		],
		{ title: 'Saturated solution', size: 16, highlight: 1 }
	);
	return out;
}

// ── step 4: fluorite ───────────────────────────────────────────────────────
function fluorite(revealed: boolean): Entities {
	const out: Entities = {
		eq: text(400, 55, '$\\ce{CaF2(s) <=> Ca^2+(aq) + 2F-(aq)}$', { size: 24 })
	};
	[130, 290].forEach((x, k) => {
		out[`ca${k}`] = counter(x, 200, { r: 24, tone: 'teal', text: 'Ca' });
		out[`fa${k}`] = counter(x + 56, 170, { r: 15, tone: 'accent', text: 'F⁻' });
		out[`fb${k}`] = counter(x + 56, 230, { r: 15, tone: 'accent', text: 'F⁻' });
	});
	out.cL = text(150, 300, '$[\\ce{Ca^2+}] = s$', { size: 20, tone: 'teal' });
	out.fL = text(320, 300, '$[\\ce{F-}] = 2s$', { size: 20, tone: 'accent' });
	out.work = panel(
		430,
		110,
		340,
		revealed
			? [
					'$K_{sp} = [\\ce{Ca^2+}][\\ce{F-}]^2$',
					'$= s \\times (2s)^2 = 4s^3$',
					'$s = \\sqrt[3]{3.9 \\times 10^{-11} \\div 4} = 2.1 \\times 10^{-4}$',
					'about 17 mg per litre'
				]
			: ['$K_{sp} = [\\ce{Ca^2+}][\\ce{F-}]^2$', '$= s \\times (2s)^2 = \\ ?$'],
		{ size: 17, ...(revealed ? { highlight: 1 } : {}) }
	);
	return out;
}

// ── step 5: Q against Ksp ──────────────────────────────────────────────────
function qScene(n: number) {
	const k = Math.max(-9, Math.min(-5, Math.round(n)));
	const q = k - 3;
	const ppt = 10 ** q > 1.8e-10;
	return {
		scene: {
			entities: {
				bk: glass('beaker', 200, 360, { fill: 0.65, ...(ppt ? CLOUDY : CLEAR) }),
				bkL: text(200, 390, 'tap water + silver ions', { size: 17 }),
				work: panel(
					380,
					90,
					390,
					[
						'$[\\ce{Cl-}] = 10^{-3}$ (tap water)',
						`$[\\ce{Ag+}] = 10^{${k}}$`,
						`$Q = [\\ce{Ag+}][\\ce{Cl-}] = 10^{${q}}$`,
						'$K_{sp} = 1.8 \\times 10^{-10}$',
						ppt ? '$Q > K_{sp}$: precipitate forms' : '$Q < K_{sp}$: stays clear'
					],
					{ size: 17, highlight: 4 }
				)
			}
		},
		metrics: { s: '?', ksp: '$1.8 \\times 10^{-10}$', q: `$10^{${q}}$` }
	};
}

// ── step 6: barium meal ────────────────────────────────────────────────────
function bariumScene(revealed: boolean): Entities {
	return {
		bk: glass('beaker', 180, 330, { fill: 0.6, ...CLOUDY }),
		bkL: text(180, 360, 'barium sulfate in water', { size: 17 }),
		work: panel(
			340,
			90,
			430,
			[
				'$\\ce{BaSO4(s) <=> Ba^2+(aq) + SO4^2-(aq)}$',
				'$K_{sp} = [\\ce{Ba^2+}][\\ce{SO4^2-}] = s^2 = 1.1 \\times 10^{-10}$',
				`$s = \\sqrt{1.1 \\times 10^{-10}} = ${revealed ? '1.05' : '\\ ?'} \\times 10^{-5}$ mol/dm³`,
				...(revealed ? ['× 233.4 g/mol = 2.4 mg per litre'] : [])
			],
			{ size: 17, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
}

const lesson: LessonInput = {
	id: 'solubility-product',
	title: 'Solubility product Ksp',
	summary:
		'Two clear liquids make a white cloud the moment they mix. An equilibrium constant, Ksp, says how much of an “insoluble” salt really dissolves and exactly when a precipitate must appear.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['equilibrium-constant', 'solubility-and-temperature'],
	metrics: [
		{ key: 's', label: 'Solubility' },
		{ key: 'ksp', label: '$K_{sp}$' },
		{ key: 'q', label: '$Q$' }
	],
	goals: [
		{
			text: 'Describe a saturated solution of a sparingly soluble salt as a dynamic equilibrium',
			step: 2
		},
		{ text: 'Write $K_{sp}$ and find the solubility $s$ of an AB salt', step: 3 },
		{
			text: 'Write $K_{sp}$ for an AB₂ salt and see why $K_{sp}$ values can’t always be compared directly',
			step: 4
		},
		{ text: 'Predict a precipitate by comparing the ionic product $Q$ with $K_{sp}$', step: 5 },
		{ text: 'Explain the common ion effect', step: 7 }
	],
	steps: [
		{
			short: 'A white cloud',
			chapter: 'problem',
			title: 'Two clear liquids, one white cloud',
			body: [
				'Pour a few drops of silver nitrate solution into salt water. Both liquids are clear, yet at once a <b>white cloud</b> forms and slowly settles: solid silver chloride, a <b>precipitate</b>.',
				'Silver chloride is called insoluble. Does none of it dissolve at all? And why does the cloud appear only once enough of both ions is there?'
			],
			callout: {
				kind: 'tip',
				text: 'Wear gloves and goggles: silver nitrate stains skin dark brown for days. Use a few drops, and pour the waste into the bottle your teacher provides.'
			},
			changes: [
				'+ two test tubes of clear solution',
				'+ a beaker with a white precipitate',
				'+ the equation'
			],
			metrics: { s: '?', ksp: '?', q: '?' },
			scene: {
				entities: {
					t1: glass('tube', 120, 260, { fill: 0.6, ...CLEAR }),
					t1a: text(120, 285, 'silver nitrate', { size: 16 }),
					t1b: text(120, 310, '$\\ce{AgNO3(aq)}$', { size: 16 }),
					t2: glass('tube', 260, 260, { fill: 0.6, ...CLEAR }),
					t2a: text(260, 285, 'salt water', { size: 16 }),
					t2b: text(260, 310, '$\\ce{NaCl(aq)}$', { size: 16 }),
					ar: segment(320, 200, 470, 200, { arrow: 'end' }),
					bk: glass('beaker', 560, 260, { fill: 0.6, ...CLOUDY }),
					bkL: text(560, 285, 'a white precipitate', { size: 16 }),
					eq: text(400, 350, '$\\ce{AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)}$', {
						size: 22
					}),
					q: text(400, 400, 'insoluble, but how insoluble?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Saturated',
			chapter: 'explore',
			title: 'Dissolving and precipitating at the same rate',
			body: [
				'Shake solid silver chloride with water. A few ions break away from the crystal into the water; a few ions in the water bump into the crystal and stick. Flip between two moments.',
				'Soon the two rates are equal: a <b>dynamic equilibrium</b>. The solution is <b>saturated</b>: it holds as much silver chloride as it can at that temperature.'
			],
			callout: {
				kind: 'concept',
				text: 'The number of ions in the water stays the same, but they are not the same ions. Particles keep swapping places.'
			},
			changes: [
				'− the tubes and equation',
				'+ a crystal in water, with free ions',
				'+ moment switch'
			],
			metrics: { s: '?', ksp: '?', q: '?' },
			interact: {
				kind: 'toggle',
				key: 'moment',
				label: 'Moment',
				value: 'first',
				options: [
					{ value: 'first', label: 'first' },
					{ value: 'later', label: 'a moment later' }
				]
			},
			scene: { entities: crystal(false) },
			live: (v) => ({ scene: { entities: crystal(String(v.moment) === 'later') } })
		},
		{
			short: 'Ksp',
			chapter: 'derive',
			title: 'The solubility product, $K_{sp}$',
			body: [
				'Write the equilibrium constant for the saturated solution. The solid is left out, as water was for $K_a$: adding more solid doesn’t make the ions any more concentrated. The result is the <b>solubility product</b>, $K_{sp}$.',
				'If $s$ mol/dm³ of silver chloride dissolves, it makes $s$ of each ion, so $K_{sp} = s^2$. At 25 °C, $K_{sp} = 1.8 \\times 10^{-10}$, so <b>$s = 1.3 \\times 10^{-5}$ mol/dm³</b>: about 1.9 mg in a litre.'
			],
			callout: {
				kind: 'warn',
				text: '“Insoluble” never means none dissolves. Silver chloride dissolves 1.9 mg per litre: tiny, but enough to matter in chemistry and in rivers.'
			},
			changes: ['− the beaker', '+ the $K_{sp}$ expression', '+ working for silver chloride'],
			metrics: { s: '$1.3 \\times 10^{-5}$', ksp: '$1.8 \\times 10^{-10}$', q: '?' },
			scene: {
				entities: {
					eq: text(400, 55, '$\\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$', { size: 24 }),
					ksp: text(210, 140, '$K_{sp} = [\\ce{Ag+}][\\ce{Cl-}]$', { size: 30, w: 340 }),
					n1: text(210, 215, 'the solid is left out:', { size: 16, tone: 'muted' }),
					n2: text(210, 241, 'more solid doesn’t change [ions]', { size: 16, tone: 'muted' }),
					work: panel(
						410,
						100,
						360,
						[
							'$K_{sp} = 1.8 \\times 10^{-10}$ mol²/dm⁶',
							'$[\\ce{Ag+}] = [\\ce{Cl-}] = s$, so $K_{sp} = s^2$',
							'$s = \\sqrt{1.8 \\times 10^{-10}} = 1.3 \\times 10^{-5}$ mol/dm³',
							'× 143.4 g/mol = 1.9 mg per litre'
						],
						{ title: 'Silver chloride, 25 °C', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Two fluorides',
			chapter: 'predict',
			title: 'Fluorite: one Ca²⁺, two F⁻',
			body: [
				'Fluorite, calcium fluoride, is the mineral that gives fluorine its name. Each $\\ce{CaF2}$ that dissolves releases one $\\ce{Ca^2+}$ and two $\\ce{F-}$, and the 2 in the equation becomes a power in $K_{sp}$.',
				'If $s$ mol/dm³ dissolves, what is $K_{sp}$?'
			],
			revealBody: [
				'<b>$K_{sp} = 4s^3$.</b> The ions are $s$ of $\\ce{Ca^2+}$ and $2s$ of $\\ce{F-}$, and the $\\ce{F-}$ term is squared: $s \\times (2s)^2 = 4s^3$.',
				'Fluorite’s $K_{sp}$ is $3.9 \\times 10^{-11}$, smaller than silver chloride’s, yet it dissolves more: $s = 2.1 \\times 10^{-4}$ mol/dm³, about 17 mg per litre.'
			],
			callout: {
				kind: 'insight',
				text: 'Compare $K_{sp}$ values only for salts with the same pattern, such as AB with AB. For different patterns, work out $s$ first: a smaller $K_{sp}$ can still mean a more soluble salt.'
			},
			changes: [
				'− silver chloride working',
				'+ fluorite’s ions',
				'~ (after you answer) $K_{sp} = 4s^3$ and fluorite’s solubility'
			],
			metrics: { s: '?', ksp: '$3.9 \\times 10^{-11}$', q: '?' },
			predict: {
				question: 'For CaF₂, Ksp = …',
				choices: [
					{
						text: '$s^2$',
						hint: 'Count the ions: each CaF₂ gives one Ca²⁺ but two F⁻.'
					},
					{
						text: '$2s^2$',
						hint: '[F⁻] is 2s, and the whole of it is squared: (2s)² = 4s².'
					},
					{ text: '$4s^3$', correct: true },
					{
						text: '$s^3$',
						hint: 'Close, but [F⁻] is 2s, and (2s)² is 4s², not s².'
					}
				]
			},
			scene: { entities: fluorite(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: fluorite(true) },
							metrics: { s: '$2.1 \\times 10^{-4}$', ksp: '$3.9 \\times 10^{-11}$', q: '?' }
						}
					: {}
		},
		{
			short: 'Q against Ksp',
			chapter: 'explore',
			title: 'Will a precipitate form?',
			body: [
				'Tap water often holds about 0.001 mol/dm³ of chloride ions. Add silver ions with the slider. At any moment, the product of the ion concentrations is called the <b>ionic product</b>, $Q$.',
				'While $Q$ is less than $K_{sp}$, any solid would dissolve, so the water stays clear. Once <b>$Q$ goes above $K_{sp}$</b>, ions must leave the water as solid until $Q$ falls back to $K_{sp}$: a precipitate forms.'
			],
			callout: {
				kind: 'tip',
				text: 'This is the silver nitrate test for chloride ions: even the small amount of chloride in tap water turns cloudy when enough silver ions are added.'
			},
			changes: [
				'− fluorite’s ions',
				'+ a beaker of tap water',
				'+ $Q$ against $K_{sp}$ working',
				'+ silver ion slider'
			],
			metrics: qScene(-8).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'log₁₀[Ag⁺]', min: -9, max: -5, step: 1, value: -8 }]
			},
			scene: qScene(-8).scene,
			live: (v) => qScene(Number(v.n))
		},
		{
			short: 'Barium meal',
			chapter: 'technique',
			title: 'A barium meal: safe because it barely dissolves',
			body: [
				'Before an X-ray of the stomach, patients drink a “barium meal”: barium sulfate stirred into water. Barium ions are poisonous, so why is it safe?',
				'Barium sulfate’s $K_{sp}$ is $1.1 \\times 10^{-10}$ at 25 °C. Find its solubility $s$.'
			],
			revealBody: [
				'<b>$s = 1.05 \\times 10^{-5}$ mol/dm³</b>, about 2.4 mg per litre. So little dissolves that hardly any barium ions reach the blood, while the solid blocks X-rays and outlines the gut.'
			],
			callout: {
				kind: 'tip',
				text: 'Its safety also depends on purity: hospitals use a specially made and tested product, never any other barium compound.'
			},
			changes: [
				'− tap water',
				'+ a barium sulfate suspension',
				'+ $K_{sp}$ working',
				'~ (after you answer) the solubility fills in'
			],
			metrics: { s: '?', ksp: '$1.1 \\times 10^{-10}$', q: '?' },
			interact: {
				kind: 'input',
				prompt: 's = ? × 10⁻⁵ mol/dm³',
				answer: 1.05,
				tolerance: 0.03,
				hints: [
					{
						values: [1.1],
						text: 'That’s the number in $K_{sp}$. Take the square root: $s = \\sqrt{K_{sp}}$.'
					}
				],
				otherHint:
					'Work out $\\sqrt{1.1 \\times 10^{-10}}$ and write it as a number times $10^{-5}$.'
			},
			scene: { entities: bariumScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: bariumScene(true) },
							metrics: { s: '$1.05 \\times 10^{-5}$', ksp: '$1.1 \\times 10^{-10}$', q: '?' }
						}
					: {}
		},
		{
			short: 'Common ion',
			chapter: 'insight',
			title: 'Add a common ion: even less dissolves',
			body: [
				'Now shake silver chloride with salt water that already holds 0.1 mol/dm³ of $\\ce{Cl-}$. The equilibrium $\\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$ already has plenty of one product, so it shifts left (Le Chatelier).',
				'$K_{sp}$ stays the same, so $[\\ce{Ag+}] = 1.8 \\times 10^{-10} \\div 0.1 = 1.8 \\times 10^{-9}$ mol/dm³: <b>about 7,500 times less</b> than in pure water. This is the <b>common ion effect</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Chemists use it to get a precipitate out as completely as possible: they add a little more of one of its ions than is needed.'
			},
			changes: [
				'− the barium sulfate',
				'+ silver chloride in pure water and in salt water',
				'+ common ion working'
			],
			metrics: { s: '$1.8 \\times 10^{-9}$', ksp: '$1.8 \\times 10^{-10}$', q: '?' },
			scene: {
				entities: {
					bL: glass('beaker', 220, 220, {
						fill: 0.6,
						...CLEAR,
						solid: 0.08,
						solidColor: '#8d939c'
					}),
					bLn: text(220, 248, 'pure water', { size: 17 }),
					bLs: text(220, 278, '$s = 1.3 \\times 10^{-5}$', { size: 18 }),
					bR: glass('beaker', 580, 220, {
						fill: 0.6,
						...CLEAR,
						solid: 0.08,
						solidColor: '#8d939c'
					}),
					bRn: text(580, 248, '0.1 mol/dm³ NaCl', { size: 17 }),
					bRs: text(580, 278, '$s = 1.8 \\times 10^{-9}$', { size: 18, tone: 'result' }),
					work: panel(
						90,
						320,
						620,
						[
							'$s = [\\ce{Ag+}] = K_{sp} \\div [\\ce{Cl-}] = 1.8 \\times 10^{-10} \\div 0.1 = 1.8 \\times 10^{-9}$',
							'about 7,500 times less than in pure water'
						],
						{ size: 17, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A saturated solution of a sparingly soluble salt is a <b>dynamic equilibrium</b>: ions dissolve and precipitate at equal rates.</li><li>The <b>solubility product</b> $K_{sp}$ is the product of the ion concentrations, each raised to its number in the equation; the solid is left out.</li><li>For AB, $K_{sp} = s^2$; for AB₂, $K_{sp} = 4s^3$. Compare salts by $s$, not by $K_{sp}$, when their patterns differ.</li><li>If the ionic product $Q$ is above $K_{sp}$, a precipitate forms.</li><li>A <b>common ion</b> pushes the equilibrium left, so less of the salt dissolves.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a new way to follow electrons. Oxidation numbers track who gains and who loses them.'
			},
			changes: ['− the two beakers', '+ the precipitate', '+ recap card'],
			metrics: { s: '$1.3 \\times 10^{-5}$', ksp: '$1.8 \\times 10^{-10}$', q: '?' },
			scene: {
				entities: {
					bk: glass('beaker', 170, 330, { fill: 0.6, ...CLOUDY }),
					bkL: text(170, 358, 'silver chloride', { size: 17 }),
					rules: panel(
						330,
						80,
						440,
						[
							'saturated: dissolving = precipitating',
							'$K_{sp}$: ion concentrations multiplied',
							'AB: $K_{sp} = s^2$; AB₂: $K_{sp} = 4s^3$',
							'$Q > K_{sp}$: a precipitate forms',
							'a common ion makes less dissolve'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Lead iodide dissolves as $\\ce{PbI2(s) <=> Pb^2+(aq) + 2I-(aq)}$. What is its $K_{sp}$ expression?',
			choices: [
				{ text: '$[\\ce{Pb^2+}][\\ce{I-}]$' },
				{ text: '$[\\ce{Pb^2+}][\\ce{I-}]^2$', correct: true },
				{ text: '$[\\ce{Pb^2+}] \\times 2[\\ce{I-}]$' },
				{ text: '$\\dfrac{[\\ce{Pb^2+}][\\ce{I-}]^2}{[\\ce{PbI2}]}$' }
			],
			explain:
				'Each ion concentration is raised to its number in the equation, and the solid is left out.'
		},
		{
			kind: 'number',
			question:
				'A salt XY dissolves to give one $\\ce{X+}$ and one $\\ce{Y-}$. Its $K_{sp}$ is $4.0 \\times 10^{-10}$. Find its solubility $s$ as ? × 10⁻⁵ mol/dm³.',
			answer: 2,
			tolerance: 0.01,
			explain:
				'For a 1 : 1 salt $K_{sp} = s^2$, so $s = \\sqrt{4.0 \\times 10^{-10}} = 2.0 \\times 10^{-5}$ mol/dm³.'
		},
		{
			kind: 'choice',
			question: 'In which liquid does the least silver chloride dissolve?',
			choices: [
				{ text: 'pure water' },
				{ text: '0.1 mol/dm³ sodium nitrate solution' },
				{ text: 'warm pure water' },
				{ text: '0.1 mol/dm³ sodium chloride solution', correct: true }
			],
			explain:
				'Sodium chloride already supplies $\\ce{Cl-}$, a common ion, so the equilibrium shifts left and far less silver chloride dissolves.'
		}
	]
};

export default lesson;
