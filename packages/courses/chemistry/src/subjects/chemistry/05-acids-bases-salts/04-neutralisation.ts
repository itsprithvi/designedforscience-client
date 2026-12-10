import type { Entity } from '@dfs/engine';
import { burner, glass, phColor, phScale } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-acids-bases-salts/04-neutralisation.md
 * 10 cm³ of dilute HCl (pH 1, 0.1 mol/dm³) and NaOH of the same
 * concentration. pH after 0…14 cm³ (python3): 1.00, 1.18, 1.37, 1.60, 1.95,
 * 7, 11.96, 12.22. Model: one counter = 2 cm³'s worth, so 5 H⁺ + 5 Cl⁻;
 * each 2 cm³ adds Na⁺ + OH⁻. An H⁺ turns into H₂O in place (same id h0…h4).
 * The evaporating dish is a half-ellipse polygon (no kit entity for it).
 */

type Entities = Record<string, Entity>;

const PH = [1.0, 1.2, 1.4, 1.6, 2.0, 7.0, 12.0, 12.2];
const SLOT = (c: number, r: number): [number, number] => [85 + 50 * c, 185 + 52 * r];

const ion = (x: number, y: number, kind: 'H' | 'Cl' | 'Na' | 'OH' | 'W') =>
	counter(x, y, {
		r: 18,
		tone: { H: 'error', Cl: 'result', Na: 'given', OH: 'blue', W: 'teal' }[kind] as
			'error' | 'result' | 'given' | 'blue' | 'teal',
		text: {
			H: '$\\ce{H+}$',
			Cl: '$\\ce{Cl-}$',
			Na: '$\\ce{Na+}$',
			OH: '$\\ce{OH-}$',
			W: '$\\ce{H2O}$'
		}[kind]
	});

/** The big beaker with its ions after `vol` cm³ of sodium hydroxide. */
function beakerOfIons(vol: number, label: string): Entities {
	const n = Math.round(vol / 2);
	const ph = PH[n]!;
	const out: Entities = {
		big: glass('beaker', 210, 390, {
			w: 320,
			h: 280,
			fill: 0.85,
			liquid: phColor(ph),
			liquidAlpha: 0.25,
			label
		})
	};
	for (let i = 0; i < 5; i++) {
		const [x, y] = SLOT(i, 0);
		out[`h${i}`] = ion(x, y, i < n ? 'W' : 'H');
		const [cx, cy] = SLOT(i, 1);
		out[`cl${i}`] = ion(cx, cy, 'Cl');
	}
	for (let j = 0; j < n; j++) {
		const [x, y] = j < 6 ? SLOT(j, 2) : SLOT(5, 3);
		out[`na${j}`] = ion(x, y, 'Na');
		if (j >= 5) {
			const [ox, oy] = SLOT(j - 5, 3);
			out[`oh${j}`] = ion(ox, oy, 'OH');
		}
	}
	return out;
}

function adding(vol: number) {
	const n = Math.round(vol / 2);
	const ph = PH[n]!;
	const p = ph.toFixed(1);
	return {
		scene: {
			entities: {
				...beakerOfIons(vol, 'hydrochloric acid + indicator'),
				facts: panel(
					400,
					40,
					370,
					[
						`Sodium hydroxide added: ${vol} cm³`,
						`H⁺ left: ${Math.max(0, 5 - n)}`,
						`OH⁻ left: ${Math.max(0, n - 5)}`,
						`pH ${p}`
					],
					{ title: 'In the beaker', size: 18, highlight: 3 }
				),
				scale: phScale(400, 330, 375, { value: ph, valueLabel: `pH ${p}` })
			}
		},
		metrics: { added: `${vol} cm³`, ph: p, salt: '?' }
	};
}

// ── Step 3: evaporating dish ────────────────────────────────────────────────
function bowl(cx: number, top: number, rx: number, ry: number, k = 16): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= k; i++) {
		const a = (Math.PI * i) / k;
		pts.push(cx - rx * Math.cos(a), top + ry * Math.sin(a));
	}
	return pts;
}

function evaporate(revealed: boolean): Entities {
	const out: Entities = {
		dish: polygon(bowl(400, 250, 90, 40), { fill: 0, width: 2.5 }),
		legL: segment(330, 268, 300, 390, { width: 3 }),
		legR: segment(470, 268, 500, 390, { width: 3 }),
		gauze: segment(310, 290, 490, 290, { width: 3, tone: 'muted' }),
		flame: burner('bunsen', 400, 420, { flame: 0.5, air: true })
	};
	if (!revealed) {
		out.liquid = polygon(bowl(400, 262, 80, 26), { tone: 'blue', fill: 0.3, width: 1.5 });
		out.lab = text(200, 210, 'the neutral liquid, pH 7', { size: 17, w: 240 });
	} else {
		for (let i = 0; i < 7; i++)
			out[`x${i}`] = counter(352 + 16 * i, 274 + (i % 2 ? 4 : 0), { r: 7, tone: 'muted' });
		out.lab = text(200, 210, 'white crystals: sodium chloride', { size: 17, w: 300 });
	}
	out.arrowL = segment(240, 228, 330, 262, { arrow: 'end', width: 2, tone: 'muted' });
	return out;
}

// ── Step 5: naming salts ────────────────────────────────────────────────────
type Pair = 'hcl' | 'h2so4' | 'hno3' | 'mg';
const PAIRS: Record<
	Pair,
	{ word: string; eq: string; metal: string; ending: string; salt: string; row: number }
> = {
	hcl: {
		word: 'sodium hydroxide + hydrochloric acid → sodium chloride + water',
		eq: '$\\ce{NaOH + HCl -> NaCl + H2O}$',
		metal: 'sodium',
		ending: 'chloride',
		salt: 'sodium chloride',
		row: 1
	},
	h2so4: {
		word: 'sodium hydroxide + sulfuric acid → sodium sulfate + water',
		eq: '$\\ce{2NaOH + H2SO4 -> Na2SO4 + 2H2O}$',
		metal: 'sodium',
		ending: 'sulfate',
		salt: 'sodium sulfate',
		row: 2
	},
	hno3: {
		word: 'potassium hydroxide + nitric acid → potassium nitrate + water',
		eq: '$\\ce{KOH + HNO3 -> KNO3 + H2O}$',
		metal: 'potassium',
		ending: 'nitrate',
		salt: 'potassium nitrate',
		row: 3
	},
	mg: {
		word: 'magnesium hydroxide + hydrochloric acid → magnesium chloride + water',
		eq: '$\\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$',
		metal: 'magnesium',
		ending: 'chloride',
		salt: 'magnesium chloride',
		row: 1
	}
};

function naming(k: Pair) {
	const p = PAIRS[k];
	return {
		scene: {
			entities: {
				word: text(400, 50, p.word, { size: 17, w: 740 }),
				eq: text(400, 105, p.eq, { size: 26, w: 600 }),
				endings: table(
					40,
					170,
					[
						['Acid', 'Salt ends in'],
						['hydrochloric acid', 'chloride'],
						['sulfuric acid', 'sulfate'],
						['nitric acid', 'nitrate']
					],
					{ colW: [200, 170], rowH: 44, size: 17, highlightRow: p.row }
				),
				name: panel(
					460,
					170,
					310,
					[
						`Metal from the base: ${p.metal}`,
						`Ending from the acid: ${p.ending}`,
						`Salt: ${p.salt}`
					],
					{ title: 'The salt', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { added: '–', ph: '7.0', salt: p.salt }
	};
}

const lesson: LessonInput = {
	id: 'neutralisation',
	title: 'Neutralisation: acid + base → salt + water',
	summary:
		'Mix a burning acid with a burning alkali in the right amounts and you get salty water. Watch the ions that make it happen.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['ph-scale', 'balancing-equations'],
	metrics: [
		{ key: 'added', label: 'Alkali added' },
		{ key: 'ph', label: 'pH' },
		{ key: 'salt', label: 'Salt made' }
	],
	goals: [
		{ text: 'Follow the pH as an alkali is added to an acid', step: 2 },
		{ text: 'Say that acid + base → salt + water', step: 3 },
		{
			text: 'Write and balance the equation, and show that $\\ce{H+ + OH- -> H2O}$ is the real change',
			step: 4
		},
		{ text: 'Name the salt made by any acid and base', step: 5 },
		{ text: 'Give everyday uses of neutralisation', step: 6 }
	],
	steps: [
		{
			short: 'Acid meets alkali',
			chapter: 'problem',
			title: 'What happens when an acid meets an alkali?',
			body: [
				'Dilute hydrochloric acid has a pH of 1. Dilute sodium hydroxide, an alkali, has a pH of 13. Both burn skin, so both are handled with goggles and gloves.',
				'Pour one into the other in the right amounts and something surprising happens. What do they turn into, and what is the pH at the end?'
			],
			callout: {
				kind: 'concept',
				text: 'Last lesson: acids are full of $\\ce{H+}$ ions, alkalis are full of $\\ce{OH-}$ ions.'
			},
			changes: ['+ acid at pH 1', '+ alkali at pH 13', '+ the mixture, with a ?'],
			metrics: { added: '?', ph: '?', salt: '?' },
			scene: {
				entities: {
					acid: glass('beaker', 120, 300, {
						fill: 0.6,
						liquid: phColor(1),
						liquidAlpha: 0.6,
						label: 'hydrochloric acid'
					}),
					acidPh: text(120, 350, 'pH 1', { size: 17, tone: 'error' }),
					alk: glass('beaker', 330, 300, {
						fill: 0.6,
						liquid: phColor(13),
						liquidAlpha: 0.6,
						label: 'sodium hydroxide'
					}),
					alkPh: text(330, 350, 'pH 13', { size: 17, tone: 'blue' }),
					mix: segment(420, 240, 540, 240, { arrow: 'end', width: 3, tone: 'accent' }),
					mixL: text(480, 215, 'mix', { size: 18 }),
					out: glass('beaker', 650, 300, {
						fill: 0.75,
						liquid: '#cfd8dc',
						liquidAlpha: 0.4,
						label: 'mixed'
					}),
					outQ: text(650, 250, '?', { size: 40, tone: 'unknown' }),
					outPh: text(650, 350, 'pH ?', { size: 17, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Add the alkali',
			chapter: 'explore',
			title: 'Each $\\ce{OH-}$ meets an $\\ce{H+}$ and they become water',
			body: [
				'Drag the slider to add sodium hydroxide. Every hydroxide ion, $\\ce{OH-}$, grabs a hydrogen ion, $\\ce{H+}$, and the two become a <b>water molecule</b>, $\\ce{H2O}$.',
				'At 10 cm³ every $\\ce{H+}$ is used up and nothing is spare: the liquid is <b>neutral</b>, pH 7. Add more and spare $\\ce{OH-}$ make it alkaline. This cancelling is called <b>neutralisation</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The pH hardly moves at first: with only one $\\ce{H+}$ in five left, it is still pH 2. The pH scale counts in tens, so it jumps only when the last of the acid goes.'
			},
			changes: [
				'− three small beakers',
				'+ big beaker of acid with its ions',
				'+ slider: sodium hydroxide added',
				'+ pH scale'
			],
			metrics: adding(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'vol', label: 'Sodium hydroxide (cm³)', min: 0, max: 14, step: 2, value: 0 }
				]
			},
			scene: adding(0).scene,
			live: (v) => adding(Math.max(0, Math.min(14, 2 * Math.round(Number(v.vol) / 2))))
		},
		{
			short: 'What is left?',
			chapter: 'predict',
			title: 'Boil off the water. What is left in the dish?',
			body: [
				'Take the liquid made at exactly 10 cm³, pH 7. Heat it gently in an evaporating dish until all the water has gone. What will you find?'
			],
			revealBody: [
				'<b>White crystals of salt</b>: sodium chloride, $\\ce{NaCl}$, the same compound as table salt. The $\\ce{Na+}$ from the alkali and the $\\ce{Cl-}$ from the acid were in the water all along. Take the water away and they pack together into crystals.',
				'So an acid and a base don’t vanish. They make a <b>salt and water</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Wear goggles while evaporating, and never taste a salt made in a lab: it may hold traces of acid or alkali.'
			},
			changes: [
				'− beaker, panel and scale',
				'+ evaporating dish over a gentle flame',
				'~ (after you answer) the water goes; white crystals appear'
			],
			metrics: { added: '10 cm³', ph: '7.0', salt: '?' },
			predict: {
				question: 'After all the water has boiled off, the dish holds…',
				choices: [
					{
						text: 'nothing: the acid and alkali destroyed each other',
						hint: 'Atoms are never destroyed. The Na⁺ and Cl⁻ ions were still in the water.'
					},
					{
						text: 'a mixture of acid crystals and alkali crystals',
						hint: 'The H⁺ and OH⁻ joined to make water. Without them, it is not an acid or an alkali any more.'
					},
					{ text: 'white crystals of a new substance: a salt', correct: true }
				]
			},
			scene: { entities: evaporate(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: evaporate(true) },
							metrics: { added: '10 cm³', ph: '7.0', salt: 'sodium chloride' }
						}
					: {}
		},
		{
			short: 'The equation',
			chapter: 'derive',
			title: 'Acid + base → salt + water, atom by atom',
			body: [
				'Write it as an equation. Count each kind of atom on both sides: one Na, one O, two H and one Cl on each side. It <b>balances</b>, so no atoms are made or lost.',
				'The only real change is $\\ce{H+ + OH- -> H2O}$: the acid’s hydrogen ion and the alkali’s hydroxide ion join to make water. The other two ions, $\\ce{Na+}$ and $\\ce{Cl-}$, are the <b>salt</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A salt is the compound made when the hydrogen of an acid is replaced by a metal. Here sodium takes the place of the hydrogen in HCl.'
			},
			changes: [
				'− dish and burner',
				'+ word equation and balanced equation',
				'+ atom count',
				'+ the real change'
			],
			metrics: { added: '10 cm³', ph: '7.0', salt: 'sodium chloride' },
			scene: {
				entities: {
					word: text(400, 50, PAIRS.hcl.word, { size: 17, w: 740 }),
					eq: text(400, 105, PAIRS.hcl.eq, { size: 26, w: 600 }),
					count: table(
						40,
						160,
						[
							['Atom', 'Left', 'Right'],
							['Na', '1', '1'],
							['O', '1', '1'],
							['H', '2', '2'],
							['Cl', '1', '1']
						],
						{ colW: [110, 100, 100], rowH: 44, size: 18 }
					),
					real: panel(
						420,
						160,
						350,
						[
							'$\\ce{H+ + OH- -> H2O}$',
							'$\\ce{Na+}$ and $\\ce{Cl-}$ don’t change',
							'Dry them out: $\\ce{NaCl}$ crystals'
						],
						{ title: 'The real change', size: 18, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Naming salts',
			chapter: 'technique',
			title: 'The metal comes from the base, the ending from the acid',
			body: [
				'Switch between the pairs. The salt’s name has two parts: the <b>metal from the base</b>, then an ending from the acid. Hydrochloric acid makes chlorides, sulfuric acid makes sulfates and nitric acid makes nitrates.',
				'Every equation still balances. Sulfuric acid, $\\ce{H2SO4}$, has two hydrogens to replace, so it needs two $\\ce{NaOH}$ and makes two waters.'
			],
			callout: {
				kind: 'tip',
				text: 'Check a balanced equation by counting each atom on both sides, as in the last step.'
			},
			changes: [
				'~ the equation is for the chosen pair',
				'+ acid-to-ending table',
				'+ switch: four acid and base pairs'
			],
			metrics: naming('hcl').metrics,
			interact: {
				kind: 'toggle',
				key: 'pair',
				label: 'Acid and base',
				value: 'hcl',
				options: [
					{ value: 'hcl', label: 'NaOH + HCl' },
					{ value: 'h2so4', label: 'NaOH + H₂SO₄' },
					{ value: 'hno3', label: 'KOH + HNO₃' },
					{ value: 'mg', label: 'Mg(OH)₂ + HCl' }
				]
			},
			scene: naming('hcl').scene,
			live: (v) => {
				const k = String(v.pair);
				return naming(k === 'h2so4' || k === 'hno3' || k === 'mg' ? k : 'hcl');
			}
		},
		{
			short: 'Everyday uses',
			chapter: 'insight',
			title: 'Neutralisation at home, on the farm and in your mouth',
			body: [
				'Too much stomach acid? An antacid neutralises some of it. Soil too acidic for crops? Farmers spread chuna, slaked lime. After sweets, bacteria in your mouth make acid that attacks teeth; alkaline toothpaste neutralises it.',
				'Neutralisation also gives out <b>heat</b>: mix an acid and an alkali and the beaker gets slightly warm.'
			],
			callout: {
				kind: 'warn',
				text: '“Salt” does not only mean table salt. Any compound made from an acid and a base is a salt, and many are harmful: copper sulfate is poisonous.'
			},
			changes: ['− equations and panel', '+ table of everyday neutralisations'],
			metrics: { added: '–', ph: 'towards 7', salt: 'depends on the acid and base' },
			scene: {
				entities: {
					uses: table(
						40,
						60,
						[
							['Problem', 'Base that fixes it'],
							['acidity after a spicy meal', 'antacid, $\\ce{Mg(OH)2}$'],
							['soil too acidic for crops', 'chuna (slaked lime), $\\ce{Ca(OH)2}$'],
							['acid from sweets attacks teeth', 'toothpaste (alkaline)'],
							['ant bite (methanoic acid)', 'baking soda paste']
						],
						{ colW: [380, 340], rowH: 50, size: 17 }
					),
					heat: text(400, 370, 'Neutralisation gives out heat: the beaker gets warm.', {
						size: 20
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Neutralisation:</b> acid + base → salt + water.</li><li>The real change is $\\ce{H+ + OH- -> H2O}$. The other ions make the salt.</li><li>At exactly the right amount the mixture is neutral, pH 7. The pH jumps there.</li><li>A salt is named from the metal in the base and the acid: chloride, sulfate, nitrate.</li><li>Antacids, chuna on soil and toothpaste all work by neutralisation.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: acids also react with metals and with carbonates like marble. What gas fizzes out?'
			},
			changes: ['− table', '+ the neutral beaker', '+ the rules'],
			metrics: { added: '10 cm³', ph: '7.0', salt: 'sodium chloride' },
			scene: {
				entities: {
					...beakerOfIons(10, 'neutral: salt water'),
					r1: text(590, 140, 'acid + base → salt + water', { size: 20, w: 360 }),
					r2: text(590, 200, '$\\ce{H+ + OH- -> H2O}$', { size: 22, w: 300 }),
					r3: text(590, 260, 'salt = metal + acid ending', { size: 20, w: 360 }),
					r4: text(590, 320, 'neutral: pH 7', { size: 20, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Potassium hydroxide neutralises nitric acid. What salt is made?',
			choices: [
				{ text: 'Potassium chloride' },
				{ text: 'Sodium nitrate' },
				{ text: 'Potassium sulfate' },
				{ text: 'Potassium nitrate', correct: true }
			],
			explain:
				'The metal comes from the base (potassium) and the ending from the acid (nitric acid makes nitrates).'
		},
		{
			kind: 'choice',
			question:
				'You keep adding sodium hydroxide after the acid has all been neutralised. The mixture becomes…',
			choices: [
				{ text: 'alkaline, above pH 7', correct: true },
				{ text: 'neutral, stuck at pH 7' },
				{ text: 'acidic again, below pH 7' },
				{ text: 'pure water' }
			],
			explain:
				'Once every $\\ce{H+}$ is used up, the extra $\\ce{OH-}$ ions have nothing to cancel, so the liquid turns alkaline.'
		}
	]
};

export default lesson;
