import type { Entity, Tone } from '@dfs/engine';
import { glass, particleBox, particleLayout } from '@dfs/kit-chem-2d';
import { circle, counter, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/06-state-symbols.md
 * The three tubes keep ids tA/tB/tC (steps 1 and 4). The 12 ions in step 5
 * keep ids ag0…2, no0…2, na0…2, cl0…2 so the toggle slides each Ag⁺ next to
 * a Cl⁻ at the bottom (the precipitate) while the spectators stay up top.
 *
 * Checked (python3 atom and charge counts): AgNO3 + NaCl → AgCl + NaNO3;
 * Ag⁺ + Cl⁻ → AgCl (charge 0 = 0); CuSO4 + 2NaOH → Cu(OH)2 + Na2SO4;
 * Cu²⁺ + 2OH⁻ → Cu(OH)2 (+2 − 2 = 0). NaCl melts at 801 °C.
 */

type Entities = Record<string, Entity>;

const CLEAR = { liquid: 'blue', liquidAlpha: 0.1 };
const MILKY = '#c9ced6';
const WHITE = '#f4f4f4';
const PALE_BLUE = '#5b9bd5';
const CU_BLUE = '#2f6fb5';

// ── Steps 1 and 4: the three tubes ──────────────────────────────────────────
function tubes(): Entities {
	return {
		tA: glass('tube', 140, 300, { h: 170, fill: 0.55, ...CLEAR, label: 'silver nitrate' }),
		plus: text(220, 220, '+', { size: 30 }),
		tB: glass('tube', 300, 300, { h: 170, fill: 0.55, ...CLEAR, label: 'salt water' }),
		go: segment(370, 220, 480, 220, { arrow: 'end', width: 3, tone: 'accent' }),
		tC: glass('tube', 580, 300, {
			h: 170,
			fill: 0.7,
			liquid: MILKY,
			liquidAlpha: 0.85,
			solid: 0.1,
			solidColor: WHITE,
			label: 'mixed'
		})
	};
}

// ── Step 2: the four state symbols ──────────────────────────────────────────
type Sym = 's' | 'l' | 'g' | 'aq';
const SYMS: Record<Sym, { title: string; lines: string[]; heat: number; n: number }> = {
	s: {
		title: '(s)',
		lines: ['solid', 'e.g. $\\ce{AgCl(s)}$, the white cloud', 'packed in fixed places'],
		heat: 0,
		n: 35
	},
	l: {
		title: '(l)',
		lines: ['liquid', 'e.g. $\\ce{H2O(l)}$, pure water', 'touching, sliding past'],
		heat: 1,
		n: 35
	},
	g: {
		title: '(g)',
		lines: ['gas', 'e.g. $\\ce{CO2(g)}$, the fizz in soda', 'far apart and fast'],
		heat: 2,
		n: 12
	},
	aq: {
		title: '(aq)',
		lines: [
			'aqueous: dissolved in water',
			'e.g. $\\ce{NaCl(aq)}$, salt water',
			'spread among water'
		],
		heat: 1,
		n: 35
	}
};
const BOX = { x: 70, y: 100, w: 300, h: 220, r: 16, seed: 4 };
/** Liquid particles that become dissolved particles in (aq). */
const DISSOLVED = [3, 9, 14, 20, 26, 31];

function fourSymbols(sym: Sym) {
	const s = SYMS[sym];
	const out: Entities = {
		box: particleBox(BOX.x, BOX.y, BOX.w, BOX.h, {
			r: BOX.r,
			n: s.n,
			heat: s.heat,
			seed: BOX.seed,
			wiggle: 0,
			arrows: true
		}),
		big: text(600, 110, s.title, { size: 44, tone: 'accent' }),
		facts: panel(420, 160, 360, s.lines, { size: 16, lineH: 36, highlight: 0 })
	};
	if (sym === 'aq') {
		// Recolour a few liquid particles in place: they sit among the water.
		const lay = particleLayout(BOX.w, BOX.h, s.n, BOX.r, BOX.seed);
		DISSOLVED.forEach((i, k) => {
			const [px, py] = lay.liquid[i]!;
			out[`d${k}`] = counter(BOX.x + px, BOX.y + py, { r: BOX.r, tone: 'accent' });
		});
	}
	return {
		scene: { entities: out },
		metrics: { symbol: s.title, solid: '?', spect: '?' }
	};
}

// ── Step 3: salt water ──────────────────────────────────────────────────────
function saltWater(revealed: boolean): Entities {
	const out: Entities = {
		beaker: glass('beaker', 200, 340, {
			w: 160,
			h: 180,
			fill: 0.6,
			...CLEAR,
			label: 'salt water'
		}),
		sym: text(560, 190, revealed ? '$\\ce{NaCl(aq)}$' : '$\\ce{NaCl}$ ( ? )', {
			size: 40,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		out.water = text(560, 260, 'the water itself: $\\ce{H2O(l)}$', { size: 20 });
		out.melt = text(560, 310, 'salt melted at 801 °C: $\\ce{NaCl(l)}$', {
			size: 18,
			tone: 'muted'
		});
	}
	return out;
}

// ── Step 5: the ions ────────────────────────────────────────────────────────
type Ion = 'ag' | 'no' | 'na' | 'cl';
const ION: Record<Ion, { text: string; tone: Tone }> = {
	ag: { text: '$\\ce{Ag+}$', tone: 'muted' },
	no: { text: '$\\ce{NO3-}$', tone: 'teal' },
	na: { text: '$\\ce{Na+}$', tone: 'given' },
	cl: { text: '$\\ce{Cl-}$', tone: 'result' }
};
/** An ion: a ring with its formula inside (ids <id>c and <id>t). */
function ion(id: string, label: string, tone: Tone, x: number, y: number, r = 24, alpha = 1) {
	return {
		[`${id}c`]: circle(x, y, r, { tone, alpha }),
		[`${id}t`]: text(x, y + 1, label, { size: r > 26 ? 18 : 15, tone, alpha })
	};
}

/** Grid slots inside the beaker: 4 columns × 3 rows. */
const SLOT = (c: number, r: number): [number, number] => [115 + 90 * c, 165 + 75 * r];
const MIXED: [Ion, number][] = [
	['ag', 0],
	['na', 0],
	['no', 0],
	['cl', 0],
	['cl', 1],
	['no', 1],
	['ag', 1],
	['na', 1],
	['na', 2],
	['ag', 2],
	['cl', 2],
	['no', 2]
];
const LATER: Record<string, [number, number]> = {
	na0: [115, 160],
	no0: [205, 160],
	na1: [295, 160],
	no1: [385, 160],
	na2: [160, 240],
	no2: [340, 240],
	ag0: [120, 340],
	cl0: [170, 340],
	ag1: [230, 340],
	cl1: [280, 340],
	ag2: [340, 340],
	cl2: [390, 340]
};

function ions(later: boolean) {
	let out: Entities = {
		big: glass('beaker', 250, 380, {
			w: 380,
			h: 300,
			fill: 0.85,
			liquid: MILKY,
			liquidAlpha: later ? 0.3 : 0.12
		})
	};
	MIXED.forEach(([kind, i], k) => {
		const id = `${kind}${i}`;
		const [x, y] = later ? LATER[id]! : SLOT(k % 4, Math.floor(k / 4));
		out = { ...out, ...ion(id, ION[kind].text, ION[kind].tone, x, y) };
	});
	out.facts = panel(
		450,
		110,
		330,
		later
			? [
					'$\\ce{Ag+}$ and $\\ce{Cl-}$ → $\\ce{AgCl(s)}$',
					'$\\ce{Na+}$ and $\\ce{NO3-}$: no change',
					'These are spectator ions'
				]
			: [
					'Silver nitrate: $\\ce{Ag+}$ and $\\ce{NO3-}$',
					'Salt water: $\\ce{Na+}$ and $\\ce{Cl-}$',
					'All 12 ions move freely'
				],
		{ title: 'In the beaker', size: 16, lineH: 36, ...(later ? { highlight: 2 } : {}) }
	);
	return {
		scene: { entities: out },
		metrics: later
			? { symbol: '(aq), (s)', solid: 'AgCl', spect: 'Na⁺, NO₃⁻' }
			: { symbol: '(aq)', solid: 'AgCl', spect: '?' }
	};
}

// ── Step 7: copper hydroxide ────────────────────────────────────────────────
function copper(revealed: boolean) {
	return {
		scene: {
			entities: {
				tube: glass('tube', 140, 330, {
					h: 190,
					fill: 0.6,
					liquid: PALE_BLUE,
					liquidAlpha: 0.35,
					solid: 0.14,
					solidColor: CU_BLUE,
					label: 'blue solid forms'
				}),
				word: text(
					400,
					60,
					'copper sulfate + sodium hydroxide → copper hydroxide + sodium sulfate',
					{ size: 18, w: 720 }
				),
				...ion('cu', '$\\ce{Cu^2+}$', 'blue', 360, 200, 30),
				...ion('oh0', '$\\ce{OH-}$', 'teal', 455, 160),
				...ion('oh1', '$\\ce{OH-}$', 'teal', 455, 240, 24, revealed ? 1 : 0.2),
				line: text(
					480,
					370,
					revealed
						? '$\\ce{Cu^2+(aq) + 2OH-(aq) -> Cu(OH)2(s)}$'
						: '$\\ce{Cu^2+(aq)}$ + ? $\\ce{OH-(aq)}$ → $\\ce{Cu(OH)2(s)}$',
					{ size: 24, tone: revealed ? 'result' : 'unknown' }
				)
			}
		},
		metrics: {
			symbol: '(aq), (s)',
			solid: 'Cu(OH)₂',
			spect: revealed ? 'Na⁺, SO₄²⁻' : '?'
		}
	};
}

const lesson: LessonInput = {
	id: 'state-symbols',
	title: 'State symbols and ionic equations',
	summary:
		'Pour one clear liquid into another and a white solid appears. Add (s), (l), (g) and (aq) to say which substance is which, then find the only ions that really reacted.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['balancing-equations', 'ions'],
	metrics: [
		{ key: 'symbol', label: 'State symbol' },
		{ key: 'solid', label: 'Solid formed' },
		{ key: 'spect', label: 'Spectator ions' }
	],
	goals: [
		{ text: 'Read and write the state symbols (s), (l), (g) and (aq)', step: 2 },
		{ text: 'Tell (l) and (aq) apart', step: 3 },
		{ text: 'Add state symbols to a balanced equation and spot the precipitate', step: 4 },
		{ text: 'Find the spectator ions and write an ionic equation', step: 6 },
		{ text: 'Use charges to balance an ionic equation', step: 7 }
	],
	steps: [
		{
			short: 'Two clear liquids',
			chapter: 'problem',
			title: 'Which one is the white solid?',
			body: [
				'Pour a few drops of clear silver nitrate solution into clear salt water. At once, a <b>white solid</b> clouds the water.',
				'The balanced equation is $\\ce{AgNO3 + NaCl -> AgCl + NaNO3}$. Both products are new, but which one is the white solid? The equation doesn’t say.'
			],
			callout: {
				kind: 'tip',
				text: 'This is safe in a school lab with goggles and gloves, a few drops at a time. Silver nitrate stains skin black and harms eyes.'
			},
			changes: [
				'+ two tubes of clear liquid',
				'+ the milky mixture',
				'+ the balanced equation and the question'
			],
			metrics: { symbol: '?', solid: '?', spect: '?' },
			scene: {
				entities: {
					...tubes(),
					eq: text(400, 358, '$\\ce{AgNO3 + NaCl -> AgCl + NaNO3}$', { size: 26 }),
					q: text(400, 408, 'Which product is the white solid?', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Four symbols',
			chapter: 'explore',
			title: '(s), (l), (g) and (aq)',
			body: [
				'A <b>state symbol</b> goes in brackets after each formula. It says what that substance is like in the reaction.',
				'(s) means solid, (l) liquid and (g) gas. (aq) means <b>aqueous</b>: dissolved in water, from the Latin word for water, aqua. Switch between them and watch the particles.'
			],
			callout: {
				kind: 'concept',
				text: 'A solid that appears when two solutions are mixed is called a precipitate. It always gets (s).'
			},
			changes: [
				'− tubes and equation',
				'+ particle box',
				'+ panel for the chosen symbol',
				'+ toggle: (s), (l), (g), (aq)'
			],
			metrics: fourSymbols('s').metrics,
			interact: {
				kind: 'toggle',
				key: 'sym',
				label: 'State symbol',
				value: 's',
				options: [
					{ value: 's', label: '(s)' },
					{ value: 'l', label: '(l)' },
					{ value: 'g', label: '(g)' },
					{ value: 'aq', label: '(aq)' }
				]
			},
			scene: fourSymbols('s').scene,
			live: (v) => {
				const s = String(v.sym ?? 's');
				return fourSymbols((s in SYMS ? s : 's') as Sym);
			}
		},
		{
			short: 'Salt in water',
			chapter: 'predict',
			title: 'Is salt water (l) or (aq)?',
			body: [
				'Salt has dissolved in a beaker of water. Which state symbol goes after $\\ce{NaCl}$?'
			],
			revealBody: [
				'Dissolved salt is $\\ce{NaCl(aq)}$. Its particles are spread out <b>among water particles</b>. The water itself is a pure liquid, $\\ce{H2O(l)}$.',
				'$\\ce{NaCl(l)}$ would mean pure salt melted into a liquid. That takes a temperature of 801 °C.'
			],
			callout: {
				kind: 'warn',
				text: '(l) and (aq) are not the same. (l) is a pure substance that is liquid; (aq) is a substance dissolved in water. Most chemicals in a beaker of solution are (aq).'
			},
			changes: [
				'− particle box and panel',
				'+ beaker of salt water',
				'~ (after you answer) NaCl(aq), with H₂O(l) and NaCl(l) compared'
			],
			metrics: { symbol: '?', solid: '?', spect: '?' },
			predict: {
				question: 'Salt is dissolved in water. Which state symbol goes after $\\ce{NaCl}$?',
				choices: [
					{
						text: '(l): salt water is a liquid',
						hint: '(l) means the substance itself is liquid. Pure salt only melts at 801 °C.'
					},
					{ text: '(aq): it is dissolved in water', correct: true },
					{
						text: '(s): salt is a solid',
						hint: 'Salt was a solid in the packet. Once dissolved, its particles are spread through the water.'
					},
					{
						text: '(g): it has disappeared',
						hint: 'The salt is still there: taste it, or dry the water off and the salt is left behind.'
					}
				]
			},
			scene: { entities: saltWater(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: saltWater(true) },
							metrics: { symbol: '(aq)', solid: '?', spect: '?' }
						}
					: {}
		},
		{
			short: 'Add the symbols',
			chapter: 'technique',
			title: 'Which product is the solid?',
			body: [
				'Both starting liquids are solutions, so they get (aq). Of the products, sodium nitrate stays dissolved: (aq). <b>Silver chloride</b> doesn’t dissolve in water, so it is the white solid: (s).',
				'Now the equation tells the whole story: two clear solutions make a solid that settles out, while the other product stays in the water.'
			],
			callout: {
				kind: 'tip',
				text: 'Which products dissolve and which form solids is found by experiment. Chemists keep tables of it; you are not expected to guess.'
			},
			changes: [
				'− beaker',
				'+ the three tubes',
				'+ label on the white solid',
				'+ the equation with state symbols'
			],
			metrics: { symbol: '(aq), (s)', solid: 'AgCl', spect: '?' },
			scene: {
				entities: {
					...tubes(),
					tag: text(580, 100, 'silver chloride: (s)', { size: 18, tone: 'result' }),
					eq: text(400, 365, '$\\ce{AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)}$', {
						size: 24
					})
				}
			}
		},
		{
			short: 'Zoom into the tube',
			chapter: 'explore',
			title: 'Which ions actually change?',
			body: [
				'Dissolved silver nitrate and salt are made of ions, charged particles, floating in the water. Switch between freshly poured and a moment later.',
				'Silver ions and chloride ions <b>lock together</b> into solid silver chloride. Sodium ions and nitrate ions float about exactly as before. Ions that are the same before and after are called <b>spectator ions</b>: they watch, but take no part.'
			],
			callout: {
				kind: 'insight',
				text: 'In $\\ce{NaNO3(aq)}$ nothing has really been made: its ions were already in the water before mixing, and they still are.'
			},
			changes: [
				'− tubes and equation',
				'+ beaker of ions',
				'+ panel',
				'+ toggle: freshly poured | a moment later'
			],
			metrics: ions(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'when',
				label: 'When',
				value: 'poured',
				options: [
					{ value: 'poured', label: 'Freshly poured' },
					{ value: 'later', label: 'A moment later' }
				]
			},
			scene: ions(false).scene,
			live: (v) => ions(String(v.when) === 'later')
		},
		{
			short: 'Cross out spectators',
			chapter: 'derive',
			title: 'The ionic equation: only what changes',
			body: [
				'Write every dissolved substance as its separate ions. The solid stays together, because its ions are locked in place. Now $\\ce{Na+(aq)}$ and $\\ce{NO3-(aq)}$ appear <b>on both sides</b>, unchanged, so cross them out.',
				'What is left is the <b>ionic equation</b>: $\\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$. Its atoms balance, and so does its charge: zero on each side.'
			],
			callout: {
				kind: 'insight',
				text: 'Any dissolved chloride gives this white solid with silver nitrate, whatever its other ion. That is why the ionic equation is the real reaction.'
			},
			changes: ['− beaker and panel of ions', '+ four-step working', '+ the check line'],
			metrics: { symbol: '(aq), (s)', solid: 'AgCl', spect: 'Na⁺, NO₃⁻' },
			scene: {
				entities: {
					work: panel(
						40,
						70,
						720,
						[
							'1. Write each dissolved substance as its ions:',
							'$\\ce{Ag+ + NO3- + Na+ + Cl- -> AgCl(s) + Na+ + NO3-}$',
							'2. Cross out ions on both sides: $\\ce{Na+}$ and $\\ce{NO3-}$',
							'3. What is left: $\\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$',
							'4. Charge: (+1) + (−1) = 0 on the left, 0 on the right'
						],
						{ title: 'Writing the ionic equation', size: 18, lineH: 44, highlight: 3 }
					),
					check: text(400, 380, 'Atoms balance. Charges balance.', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How many hydroxide ions?',
			body: [
				'Mix blue copper sulfate solution with sodium hydroxide solution and a blue solid forms: copper hydroxide. The sodium and sulfate ions are spectators.',
				'A copper ion has a charge of 2+. A hydroxide ion has a charge of 1−. How many hydroxide ions does one copper ion need?'
			],
			callout: {
				kind: 'tip',
				text: 'In an ionic equation, check the atoms and then the total charge on each side.'
			},
			changes: [
				'− panel',
				'+ tube with a blue solid',
				'+ one Cu²⁺ and its OH⁻ ions',
				'~ (after you answer) the second OH⁻'
			],
			metrics: copper(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Number of OH⁻ ions',
				answer: 2,
				hints: [
					{
						values: [1],
						text: 'One OH⁻ cancels only half of the 2+ charge. The solid has no charge left over.'
					},
					{
						values: [3],
						text: 'Count the OH in $\\ce{Cu(OH)2}$: the small 2 after the bracket means 2.'
					}
				],
				otherHint: '2+ needs exactly two 1− charges to make zero.'
			},
			scene: copper(false).scene,
			live: ({ revealed }) => copper(Boolean(revealed))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>State symbols: <b>(s)</b> solid, <b>(l)</b> liquid, <b>(g)</b> gas, <b>(aq)</b> dissolved in water.</li><li>(l) is a pure liquid; anything dissolved is (aq).</li><li>A precipitate is a solid formed from two solutions: it gets (s).</li><li>Spectator ions are the same before and after; leave them out to get the <b>ionic equation</b>.</li><li>An ionic equation balances both atoms and charge.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: reactions where substances join up into one, and reactions where one substance breaks apart.'
			},
			changes: ['− tube and ions', '+ the ionic equation', '+ table of state symbols'],
			metrics: { symbol: '(s), (l), (g), (aq)', solid: 'AgCl', spect: 'Na⁺, NO₃⁻' },
			scene: {
				entities: {
					eq: text(400, 90, '$\\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$', { size: 32, tone: 'result' }),
					symbols: table(
						230,
						140,
						[
							['(s)', 'solid'],
							['(l)', 'pure liquid'],
							['(g)', 'gas'],
							['(aq)', 'dissolved in water']
						],
						{ colW: [90, 250], size: 18, header: false }
					),
					rule: text(400, 390, 'Cross out the spectators. Balance atoms and charge.', {
						size: 20,
						tone: 'accent'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A factory melts pure salt at 801 °C. How is the melted salt written?',
			choices: [
				{ text: '$\\ce{NaCl(aq)}$' },
				{ text: '$\\ce{NaCl(l)}$', correct: true },
				{ text: '$\\ce{NaCl(s)}$' },
				{ text: '$\\ce{NaCl(g)}$' }
			],
			explain:
				'Pure salt that has melted is a liquid: (l). (aq) is only for salt dissolved in water.'
		},
		{
			kind: 'choice',
			question:
				'Lead nitrate solution and potassium iodide solution make a yellow solid, lead iodide. Which ions are spectators?',
			choices: [
				{ text: '$\\ce{Pb^2+}$ and $\\ce{I-}$' },
				{ text: '$\\ce{K+}$ and $\\ce{NO3-}$', correct: true },
				{ text: '$\\ce{Pb^2+}$ and $\\ce{NO3-}$' },
				{ text: '$\\ce{K+}$ and $\\ce{I-}$' }
			],
			explain:
				'Lead and iodide ions lock together into the solid. Potassium and nitrate ions stay dissolved, the same before and after.'
		}
	]
};

export default lesson;
