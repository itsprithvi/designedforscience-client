import type { Entity, Tone } from '@dfs/engine';
import { burner, glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/hard-water-soap.md
 * Soap ions are drawn as in fats-and-soaps (a blue "−" counter head and a
 * segment tail); the calcium ion is an accent "2+" counter and the sodium
 * ions small teal "+" counters. They keep their ids (s0, s1, ca, na0, na1)
 * so they slide into the scum clump. The flame test rig (teardrop flame,
 * wire loop) is built as in tests-for-ions; scum is a grey `rect`.
 *
 * Numbers (python3, kit masses Ca 40.1, C 12.0, H 1.0, O 16.0, Na 23.0):
 * CaCO3 100.1; 300 mg/L → 300 / 100.1 = 3.00 mmol Ca²⁺ per litre; soap
 * (sodium stearate, 306 as in fats-and-soaps) 2 × 3.0 = 6.0 mmol →
 * 6.0 × 306 = 1836 mg ≈ 1.8 g per litre; 15 L bucket 27.5 g ≈ 28 g; scum
 * (C17H35COO)2Ca 606.1, 3.0 × 606 = 1818 mg ≈ 1.8 g. Mass check
 * 2 × 306 + 40.1 = 652.1 = 606.1 + 2 × 23.0. Washing soda Na2CO3 106.0:
 * 3.0 mmol = 318 mg ≈ 0.32 g. Slider (g per litre) = 2 × h / 100.1 × 0.306:
 * 0, 0.31, 0.61, 0.92, 1.22, 1.53, 1.83, 2.14, 2.45, 2.75, 3.06 for
 * h = 0 … 500. Hardness classes (mg/L as CaCO3): soft 0–60, moderately hard
 * 61–120, hard 121–180, very hard above 180.
 */

type Entities = Record<string, Entity>;

const WATER = '#b9d3ea';
const CACO3 = 100.1;
const SOAP = 306;

const soapG = (h: number) => (2 * (h / CACO3) * SOAP) / 1000;
const classOf = (h: number): [string, Tone] =>
	h <= 60
		? ['soft', 'result']
		: h <= 120
			? ['moderately hard', 'given']
			: h <= 180
				? ['hard', 'accent']
				: ['very hard', 'error'];

// ── Step 1: the bucket and the report ───────────────────────────────────────
function question(): Entities {
	return {
		bucket: glass('beaker', 190, 370, {
			w: 200,
			h: 220,
			fill: 0.7,
			liquid: WATER,
			liquidAlpha: 0.5,
			label: 'borewell water + soap'
		}),
		scum: rect(92, 200, 196, 16, { tone: 'muted', fill: 0.7, width: 1 }),
		scumL: text(190, 120, 'grey scum, no lather', { size: 16, tone: 'muted' }),
		report: panel(
			400,
			110,
			370,
			[
				'Total hardness: 300 mg/L',
				'(measured as $\\ce{CaCO3}$)',
				'Soap added: scum, no foam',
				'Soap wasted per litre: ?'
			],
			{ title: 'Water test report', size: 17, highlight: 3 }
		),
		q: text(400, 50, 'How much soap turns to scum in each litre?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: tests on kettle fur ─────────────────────────────────────────────
function tests(): Entities {
	return {
		bunsen: burner('bunsen', 150, 420, { flame: 0, air: true }),
		flame: polygon([134, 330, 166, 330, 171, 300, 162, 262, 150, 215, 138, 262, 129, 300], {
			tone: 'accent',
			fill: 0.7,
			width: 1.5
		}),
		wire: segment(255, 215, 170, 266, { width: 3, tone: 'muted' }),
		loop: circle(165, 270, 6, { tone: 'muted' }),
		flameL: text(150, 170, 'orange-red flame', { size: 16, tone: 'accent', w: 170 }),
		tube: glass('tube', 330, 390, {
			fill: 0.45,
			liquid: '#e3eef2',
			liquidAlpha: 0.6,
			bubbles: 8,
			solid: 0.08,
			solidColor: '#f2f2f2',
			label: 'fur + acid'
		}),
		fizzL: text(330, 205, 'fizz: $\\ce{CO2}$', { size: 16, w: 110 }),
		facts: panel(
			430,
			80,
			340,
			[
				'flame: orange-red',
				'→ calcium ions, $\\ce{Ca^2+}$',
				'fizzes with acid → carbonate',
				'so kettle fur is $\\ce{CaCO3}$'
			],
			{ title: 'Tests on kettle fur', size: 17, highlight: 1 }
		),
		from: text(600, 310, 'The $\\ce{Ca^2+}$ came from the water', { size: 17, w: 340 })
	};
}

// ── Steps 3 and 4: soap ions meet a calcium ion ─────────────────────────────
function soapIon(id: string, hx: number, y: number, dir: 1 | -1): Entities {
	return {
		[`${id}t`]: segment(hx + dir * 14, y, hx + dir * 160, y, { width: 3 }),
		[id]: counter(hx, y, { r: 14, tone: 'blue', text: '−' })
	};
}

function ions(clumped: boolean): Entities {
	const y = 200;
	const out: Entities = {
		...soapIon('s0', clumped ? 362 : 290, y, -1),
		...soapIon('s1', clumped ? 438 : 510, y, 1),
		ca: counter(400, clumped ? y : 120, { r: 18, tone: 'accent', text: '2+' }),
		na0: counter(clumped ? 220 : 250, 290, { r: 12, tone: 'teal', text: '+' }),
		na1: counter(clumped ? 580 : 550, 290, { r: 12, tone: 'teal', text: '+' })
	};
	if (clumped) {
		out.scumL = text(400, 250, 'calcium stearate: a solid that does not dissolve', {
			size: 16,
			tone: 'result',
			w: 420
		});
		out.naL = text(400, 290, '$\\ce{Na+}$ ions stay dissolved', { size: 15, bold: false, w: 260 });
	} else {
		out.caL = text(400, 75, '$\\ce{Ca^2+}$ from the hard water', { size: 16, w: 300 });
		out.soapL = text(200, 160, 'stearate ion (soap)', { size: 15, bold: false, w: 180 });
		out.naL = text(400, 290, '$\\ce{Na+}$ from the soap', { size: 15, bold: false, w: 200 });
		out.q = text(400, 200, '?', { size: 40, tone: 'unknown' });
	}
	return out;
}

function equation(): Entities {
	return {
		...ions(true),
		eq: text(400, 340, '$\\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca(s)}$', { size: 20, w: 700 }),
		charge: text(400, 380, 'charge: $2 \\times (-1) + 2 = 0$, a neutral solid', {
			size: 16,
			bold: false,
			w: 600
		}),
		mass: text(400, 412, 'mass: $2 \\times 306 + 40.1 = 606.1 + 2 \\times 23.0 = 652.1$', {
			size: 16,
			bold: false,
			w: 600
		})
	};
}

// ── Step 5: the working ─────────────────────────────────────────────────────
function working(): Entities {
	return {
		work: panel(
			40,
			40,
			720,
			[
				'$\\ce{CaCO3}$: $40.1 + 12.0 + 3 \\times 16.0 = 100.1$ g/mol',
				'$\\ce{Ca^2+}$: $300 \\div 100.1 = 3.0$ mmol in each litre',
				'soap ions: $2 \\times 3.0 = 6.0$ mmol',
				'sodium stearate: $6.0 \\times 306 = 1836$ mg ≈ 1.8 g',
				'scum made: $3.0 \\times 606 = 1818$ mg ≈ 1.8 g'
			],
			{ title: 'One litre of water at 300 mg/L', size: 18, highlight: 3 }
		),
		r1: text(400, 300, 'About 1.8 g of soap wasted in every litre, before any lather', {
			size: 20,
			tone: 'result',
			w: 720
		}),
		r2: text(400, 345, 'A 15-litre bucket: about 28 g of soap', { size: 18, bold: false, w: 500 }),
		r3: text(400, 390, '1 mmol = one thousandth of a mole', { size: 16, tone: 'muted', w: 400 })
	};
}

// ── Step 6: drag the hardness ───────────────────────────────────────────────
function hardness(raw: number) {
	const h = Math.round(Math.max(0, Math.min(500, raw)) / 50) * 50;
	const mmol = h / CACO3;
	const g = soapG(h);
	const [cls, tone] = classOf(h);
	const th = Math.max(1, h / 25);
	return {
		scene: {
			entities: {
				bucket: glass('beaker', 190, 380, {
					w: 200,
					h: 220,
					fill: 0.7,
					liquid: WATER,
					liquidAlpha: 0.5,
					label: '1 litre + soap'
				}),
				scum: rect(92, 226 - th, 196, th, {
					tone: 'muted',
					fill: 0.7,
					width: 1,
					alpha: h > 0 ? 1 : 0
				}),
				cls: text(190, 120, cls, { size: 20, tone, w: 220 }),
				facts: panel(
					400,
					50,
					370,
					[
						`Hardness: ${h} mg/L`,
						`$\\ce{Ca^2+}$: ${mmol.toFixed(1)} mmol`,
						`Soap wasted: ${g.toFixed(2)} g`,
						`15-litre bucket: ${(15 * g).toFixed(0)} g`
					],
					{ title: 'Per litre of water', size: 17, highlight: 2 }
				),
				barL: text(400, 280, 'soap wasted per litre', { size: 16, anchor: 'start', w: 260 }),
				bar: rect(400, 300, Math.max(2, g * 120), 30, { tone: 'accent', fill: 0.6, width: 1 }),
				b0: text(400, 355, '0 g', { size: 15, anchor: 'start', bold: false, w: 60 }),
				b3: text(760, 355, '3 g', { size: 15, anchor: 'end', bold: false, w: 60 }),
				tick: segment(760, 296, 760, 336, { width: 1.5, tone: 'muted', dashed: true })
			}
		},
		metrics: {
			hard: `${h} mg/L`,
			ca: `${mmol.toFixed(1)} mmol/L`,
			ratio: '2 : 1',
			soap: `${g.toFixed(2)} g/L`
		}
	};
}

// ── Step 7: three fixes ─────────────────────────────────────────────────────
function fixes(): Entities {
	return {
		fixes: table(
			40,
			60,
			[
				['Fix', 'What happens to the $\\ce{Ca^2+}$'],
				['detergent', 'its calcium salt dissolves: no scum'],
				['washing soda', '$\\ce{Ca^2+ + CO3^2- -> CaCO3(s)}$'],
				['boiling', '$\\ce{Ca(HCO3)2 -> CaCO3 + H2O + CO2}$']
			],
			{ colW: [190, 530], rowH: 52, size: 17, highlightRow: 2 }
		),
		r1: text(400, 320, '0.32 g of washing soda saves 1.8 g of soap per litre', {
			size: 19,
			tone: 'result',
			w: 720
		}),
		r2: text(400, 365, '$\\ce{Na2CO3}$: $3.0$ mmol $\\times 106$ g/mol $= 318$ mg', {
			size: 17,
			bold: false,
			w: 520
		})
	};
}

const START = { hard: '300 mg/L', ca: '?', ratio: '?', soap: '?' };
const FOUND = { hard: '300 mg/L', ca: 'present', ratio: '?', soap: '?' };
const DONE = { hard: '300 mg/L', ca: '3.0 mmol/L', ratio: '2 : 1', soap: '≈ 1.8 g/L' };

const study: CaseStudyInput = {
	category: 'home',
	uses: ['fats-and-soaps', 'tests-for-ions'],
	lesson: {
		id: 'hard-water-soap',
		title: 'Why soap won’t lather in hard water',
		summary:
			'In borewell water, soap turns into grey scum before it makes any foam. Find the calcium ions to blame, and work out how many grams of soap each litre wastes.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'hard', label: 'Hardness' },
			{ key: 'ca', label: 'Ca²⁺ per litre' },
			{ key: 'ratio', label: 'Soap : Ca²⁺' },
			{ key: 'soap', label: 'Soap wasted' }
		],
		steps: [
			{
				short: 'Scum, not lather',
				chapter: 'problem',
				title: 'How much soap does hard water waste?',
				body: [
					'In many towns the water comes from a borewell. Rub soap in a bucket of it and you get a grey, sticky <b>scum</b> instead of lather. You keep adding soap until, at last, some foam appears.',
					'A water test says the hardness is <b>300 mg/L</b> (a typical borewell value). How many grams of soap turn into scum in each litre before any lather forms?'
				],
				callout: {
					kind: 'concept',
					text: 'Lather is the foam of tiny bubbles that soap makes. It appears only when there is free soap left in the water.'
				},
				changes: ['+ borewell water with scum', '+ water test report', '+ the question'],
				metrics: START,
				scene: { entities: question() }
			},
			{
				short: 'Find the culprit',
				chapter: 'insight',
				title: 'Kettle fur gives the water away',
				body: [
					'Kettles in hard-water towns grow a white crust inside, called fur or scale. It comes out of the water. Test a few crumbs as in the lesson on testing for ions (goggles on, dilute acid, a few drops).',
					'The flame turns <b>orange-red</b>: calcium ions, $\\ce{Ca^2+}$. The crumbs fizz with acid, and the gas turns limewater milky: carbonate. So the fur is calcium carbonate, and the water carries dissolved <b>calcium ions</b>.'
				],
				callout: {
					kind: 'concept',
					text: 'Hard water is water with dissolved $\\ce{Ca^2+}$ (and often $\\ce{Mg^2+}$) ions, picked up from rocks such as limestone. “300 mg/L as $\\ce{CaCO3}$” means those ions in one litre would make 300 mg of calcium carbonate.'
				},
				changes: [
					'− bucket and report',
					'+ flame test: orange-red',
					'+ acid test: fizz',
					'+ results card'
				],
				metrics: FOUND,
				scene: { entities: tests() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'What does calcium do to soap?',
				body: [
					'Soap is sodium stearate: a sodium ion, $\\ce{Na+}$, and a long stearate ion with a $\\ce{-COO-}$ head. In hard water, the stearate ions meet calcium ions.'
				],
				revealBody: [
					'<b>Calcium ions grab soap ions.</b> Each $\\ce{Ca^2+}$ pulls two stearate ions together into calcium stearate, a solid that does not dissolve: the scum. That soap can no longer clean.'
				],
				changes: [
					'− the tests',
					'+ two soap ions and a calcium ion',
					'~ (after you answer) they clump into scum'
				],
				metrics: FOUND,
				predict: {
					question: 'Why does soap make scum instead of lather in hard water?',
					choices: [
						{
							text: 'Hard water is dirty, and the scum is the dirt',
							hint: 'Hard water can be perfectly clean. Filter it and the scum still forms, because the cause is dissolved ions, which pass through filters.'
						},
						{
							text: 'Calcium ions join soap ions into a solid that does not dissolve',
							correct: true
						},
						{
							text: 'Calcium breaks the soap molecules into pieces',
							hint: 'The stearate ion stays whole. It only swaps its partner, from Na⁺ to Ca²⁺.'
						},
						{
							text: 'Soap cannot dissolve because hard water is thicker',
							hint: 'Hard water flows like any water. A few hundred milligrams of ions per litre don’t make it thicker.'
						}
					]
				},
				scene: { entities: ions(false) },
				live: ({ revealed }) => (revealed ? { scene: { entities: ions(true) } } : {})
			},
			{
				short: 'Two for one',
				chapter: 'insight',
				title: 'Each calcium ion takes two soap ions',
				body: [
					'A calcium ion has a 2+ charge; a stearate ion has only 1−. So it takes <b>two</b> stearate ions to cancel one calcium ion and make a neutral solid. The sodium ions are spectator ions: they stay dissolved.',
					'Check the masses, with 306 g/mol for soap as in the fats lesson: $2 \\times 306 + 40.1 = 652.1$, and $606.1 + 2 \\times 23.0 = 652.1$. Nothing is lost; the soap only changes partner.'
				],
				callout: {
					kind: 'warn',
					text: 'The ratio is 2 soap ions to 1 calcium ion, not 1 : 1. Forget the 2 and you will work out only half of the soap that is wasted.'
				},
				changes: ['+ the ionic equation', '+ charge and mass check'],
				metrics: { ...FOUND, ratio: '2 : 1' },
				scene: { entities: equation() }
			},
			{
				short: 'Count the soap',
				chapter: 'derive',
				title: '300 mg/L wastes about 1.8 g of soap per litre',
				body: [
					'Go through moles, as in the soap-making sum. Calcium carbonate is $40.1 + 12.0 + 3 \\times 16.0 = 100.1$ g/mol, so 300 mg is $300 \\div 100.1 = 3.0$ <b>millimoles</b> (mmol, thousandths of a mole) of $\\ce{Ca^2+}$ in each litre.',
					'Each calcium ion takes two soap ions: $2 \\times 3.0 = 6.0$ mmol of sodium stearate. At 306 g/mol that is $6.0 \\times 306 = 1836$ mg: <b>about 1.8 g of soap</b> turned into scum in every litre, before any lather.'
				],
				callout: {
					kind: 'tip',
					text: 'A 15-litre bucket of this water wastes about 28 g of soap. Real soap bars also hold water, other fats and perfume, so even more of the bar goes.'
				},
				changes: ['− the ions', '+ the working', '+ soap wasted per litre and per bucket'],
				metrics: DONE,
				scene: { entities: working() }
			},
			{
				short: 'Harder or softer',
				chapter: 'explore',
				title: 'Drag the hardness',
				body: [
					'Drag the hardness from 0 (rainwater) to 500 mg/L. Every 100 mg/L adds 1.0 mmol of $\\ce{Ca^2+}$ per litre, and that eats about <b>0.6 g more soap</b>.',
					'Water above about 180 mg/L is called <b>very hard</b>. India’s drinking-water standard (BIS) accepts up to 200 mg/L, and many borewells are well above that.'
				],
				changes: ['− the working', '+ hardness slider', '~ scum, numbers and bar follow'],
				metrics: hardness(300).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'h', label: 'Hardness (mg/L)', min: 0, max: 500, step: 50, value: 300 }]
				},
				scene: hardness(300).scene,
				live: (v) => hardness(Number(v.h))
			},
			{
				short: 'Beat the scum',
				chapter: 'insight',
				title: 'Three ways to stop the waste',
				body: [
					'<b>Detergents</b> have a $\\ce{-SO3-}$ head, and their calcium salts dissolve, so they lather even in hard water. <b>Washing soda</b>, $\\ce{Na2CO3}$, takes the calcium out first as solid calcium carbonate.',
					'Washing soda is 106 g/mol, so 3.0 mmol of it, <b>0.32 g</b>, removes the $\\ce{Ca^2+}$ from a litre of our water and saves 1.8 g of soap. Boiling removes some hardness too: that is where kettle fur comes from.'
				],
				callout: {
					kind: 'tip',
					text: 'Boiling works only on hardness from calcium hydrogencarbonate (temporary hardness). Hardness from calcium sulfate (permanent hardness) stays when you boil, but washing soda removes both.'
				},
				changes: ['− slider and bar', '+ table of three fixes', '+ washing soda’s sum'],
				metrics: DONE,
				scene: { entities: fixes() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Hard water carries dissolved $\\ce{Ca^2+}$ ions: kettle fur gives an orange-red flame and fizzes with acid.</li><li>Calcium ions join soap ions into insoluble calcium stearate, the scum: $\\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca(s)}$.</li><li>Two soap ions per calcium ion: 300 mg/L as $\\ce{CaCO3}$ is 3.0 mmol of $\\ce{Ca^2+}$, which wastes 6.0 mmol of soap, about <b>1.8 g per litre</b>.</li><li>Detergents and washing soda stop the waste.</li><li>Chemistry used: fats, soaps and detergents; testing for gases and ions.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Scum is soap that has already been used up: by calcium instead of by dirt.'
				},
				changes: ['− the table', '+ the scum equation and the sum'],
				metrics: DONE,
				scene: {
					entities: {
						eq: text(400, 80, '$\\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca(s)}$', {
							size: 22,
							w: 740
						}),
						r1: text(400, 170, '300 mg/L as $\\ce{CaCO3}$ → 3.0 mmol of $\\ce{Ca^2+}$ per litre', {
							size: 19,
							bold: false,
							w: 700
						}),
						r2: text(400, 220, '× 2 soap ions each → 6.0 mmol of soap', {
							size: 19,
							bold: false,
							w: 700
						}),
						r3: text(400, 270, '× 306 g/mol → about 1.8 g of soap wasted per litre', {
							size: 20,
							tone: 'result',
							w: 720
						}),
						r4: text(400, 350, 'Detergent or washing soda stops the waste', { size: 19, w: 600 })
					}
				}
			}
		]
	}
};

export default study;
