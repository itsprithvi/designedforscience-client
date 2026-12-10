import type { Entity, Tone } from '@dfs/engine';
import { energyProfile, glass, molecule } from '@dfs/kit-chem-2d';
import { card, circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/10-exothermic-and-endothermic.md
 * Thermometers are a rect tube, a red rect column and a circle bulb, as in
 * signs-of-a-reaction (scale: 0 °C at y 310, 60 °C at y 150). Heat-flow
 * arrows are segments. Step 4 uses one molecule entity `fuel` with
 * C, H×4, O×4 whose atoms slide from CH4 + 2O2, to loose atoms, to
 * CO2 + 2H2O (union bond list; orders tween to 0 and back).
 *
 * Checked (python3; average bond energies as in bond-enthalpy, kJ for one
 * mole, 16.0 g, of methane): broken 4 × 410 + 2 × 496 = 2632; made
 * 2 × 805 + 4 × 460 = 3450; 3450 − 2632 = 818 out (measured 802 with steam).
 * Bars at 0.07 units per kJ: 184 and 242. Temperatures are typical school
 * results: quicklime 25 → 50 °C, magnesium in dilute acid 25 → 33 °C,
 * citric acid + baking soda 25 → 17 °C, vinegar + baking soda 25 → 21 °C.
 */

type Entities = Record<string, Entity>;

// ── Thermometer and heat arrows ─────────────────────────────────────────────
const tY = (t: number) => 310 - (t / 60) * 160;

function thermometer(id: string, x: number, t: number): Entities {
	return {
		[`${id}Tube`]: rect(x - 6, 140, 12, 170, { fill: 0, width: 2, tone: 'ink' }),
		[`${id}Col`]: rect(x - 3, tY(t), 6, 310 - tY(t), { fill: 1, width: 0, tone: 'error' }),
		[`${id}Bulb`]: circle(x, 318, 10, { filled: true, tone: 'error' })
	};
}

/** Four short arrows around a beaker centred at x: out (exo) or in (endo). */
function heatArrows(id: string, x: number, out: boolean): Entities {
	const tone: Tone = out ? 'error' : 'blue';
	const o: Entities = {};
	[
		[-1, 250],
		[-1, 320],
		[1, 250],
		[1, 320]
	].forEach(([side, y], i) => {
		const near = x + side! * 80;
		const far = x + side! * 125;
		o[`${id}${i}`] = out
			? segment(near, y!, far, y!, { arrow: 'end', width: 3, tone })
			: segment(far, y!, near, y!, { arrow: 'end', width: 3, tone });
	});
	return o;
}

// ── Step 1: two beakers ─────────────────────────────────────────────────────
function twoBeakers(): Entities {
	return {
		bA: glass('beaker', 190, 370, {
			w: 130,
			h: 150,
			fill: 0.55,
			liquid: '#e9e4d8',
			liquidAlpha: 0.9,
			label: 'quicklime + water'
		}),
		...thermometer('tA', 230, 50),
		rA: text(190, 95, '25 °C → 50 °C', { size: 22, tone: 'error' }),
		bB: glass('beaker', 560, 370, {
			w: 130,
			h: 150,
			fill: 0.55,
			liquid: 'blue',
			liquidAlpha: 0.12,
			bubbles: 8,
			phase: 0.3,
			label: 'citric acid + baking soda'
		}),
		...thermometer('tB', 600, 17),
		rB: text(560, 95, '25 °C → 17 °C', { size: 22, tone: 'blue' })
	};
}

// ── Step 2: the cold beaker ─────────────────────────────────────────────────
function coldBeaker(revealed: boolean): Entities {
	const out: Entities = {
		bB: glass('beaker', 200, 370, {
			w: 130,
			h: 150,
			fill: 0.55,
			liquid: 'blue',
			liquidAlpha: 0.12,
			bubbles: 8,
			phase: 0.3,
			label: 'citric acid + baking soda'
		}),
		...thermometer('tB', 240, 17),
		rB: text(200, 95, '25 °C → 17 °C', { size: 22, tone: 'blue' })
	};
	if (revealed) {
		Object.assign(out, heatArrows('h', 200, false));
		out.ans = panel(
			430,
			130,
			340,
			['Heat flows from the water', 'into the reacting chemicals', 'and is stored in the products'],
			{ title: 'Where the heat went', size: 17, lineH: 38, highlight: 1 }
		);
	} else out.q = text(590, 230, 'Where did the heat go?', { size: 24, tone: 'unknown' });
	return out;
}

// ── Step 3: four reactions ──────────────────────────────────────────────────
type Rx = 'lime' | 'mg' | 'citric' | 'vinegar';
const RX: Record<
	Rx,
	{ label: string; end: number; liquid: string; alpha: number; bubbles: number; eq: string }
> = {
	lime: {
		label: 'quicklime + water',
		end: 50,
		liquid: '#e9e4d8',
		alpha: 0.9,
		bubbles: 0,
		eq: '$\\ce{CaO + H2O -> Ca(OH)2}$'
	},
	mg: {
		label: 'magnesium + dilute acid',
		end: 33,
		liquid: 'blue',
		alpha: 0.12,
		bubbles: 10,
		eq: '$\\ce{Mg + 2HCl -> MgCl2 + H2}$'
	},
	citric: {
		label: 'citric acid + baking soda',
		end: 17,
		liquid: 'blue',
		alpha: 0.12,
		bubbles: 8,
		eq: 'citric acid + baking soda → salt + water + carbon dioxide'
	},
	vinegar: {
		label: 'vinegar + baking soda',
		end: 21,
		liquid: '#d9b44a',
		alpha: 0.5,
		bubbles: 12,
		eq: 'vinegar + baking soda → salt + water + carbon dioxide'
	}
};

function fourReactions(rx: Rx) {
	const r = RX[rx];
	const exo = r.end > 25;
	const change = r.end - 25;
	return {
		scene: {
			entities: {
				bB: glass('beaker', 200, 370, {
					w: 130,
					h: 150,
					fill: 0.55,
					liquid: r.liquid,
					liquidAlpha: r.alpha,
					bubbles: r.bubbles,
					phase: 0.3,
					label: r.label
				}),
				...thermometer('tB', 240, r.end),
				rB: text(200, 95, `25 °C → ${r.end} °C`, { size: 22, tone: exo ? 'error' : 'blue' }),
				...heatArrows('h', 200, exo),
				kind: text(560, 150, exo ? 'EXOTHERMIC' : 'ENDOTHERMIC', {
					size: 30,
					tone: exo ? 'error' : 'blue'
				}),
				why: text(
					560,
					200,
					exo ? 'gives out heat: the mixture warms up' : 'takes in heat: the mixture cools',
					{
						size: 17
					}
				),
				eq: text(560, 300, r.eq, { size: rx === 'citric' || rx === 'vinegar' ? 15 : 22, w: 400 })
			}
		},
		metrics: {
			temp: `${change > 0 ? '+' : '−'}${Math.abs(change)} °C`,
			heat: exo ? 'out to the surroundings' : 'in from the surroundings',
			type: exo ? 'exothermic' : 'endothermic'
		}
	};
}

// ── Step 4: bonds broken and made ───────────────────────────────────────────
const ELS = ['C', 'H', 'H', 'H', 'H', 'O', 'O', 'O', 'O'];
const XY = [
	// CH4 + 2O2
	[-200, 0, -245, 0, -155, 0, -200, -45, -200, 45, -40, -40, 10, -40, -40, 40, 10, 40],
	// loose atoms
	[-120, 0, -230, -70, -230, 70, -120, -80, -120, 80, -10, -70, 70, -70, -10, 70, 70, 70],
	// CO2 + 2H2O
	[-120, 0, 5, -18, 75, -18, 5, 72, 75, 72, -175, 0, 40, -45, -65, 0, 40, 45]
];
const PAIRS = [0, 1, 0, 2, 0, 3, 0, 4, 5, 6, 7, 8, 0, 5, 0, 7, 6, 1, 6, 2, 8, 3, 8, 4];
const ORDERS = [
	[1, 1, 1, 1, 2, 2, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 1, 1]
];
const BAR = 0.07;

function bonds(stage: number) {
	const b: number[] = [];
	ORDERS[stage]!.forEach((o, k) => b.push(PAIRS[2 * k]!, PAIRS[2 * k + 1]!, o));
	const inLen = stage >= 1 ? 2632 * BAR : 0;
	const outLen = stage >= 2 ? 3450 * BAR : 0;
	const captions = [
		'methane + oxygen',
		'every bond broken: energy in',
		'new bonds made: energy out'
	];
	return {
		scene: {
			entities: {
				fuel: molecule(330, 180, { els: ELS, xy: XY[stage]!, bonds: b }, { r: 18 }),
				cap: text(250, 310, captions[stage]!, {
					size: 18,
					tone: stage === 1 ? 'error' : stage === 2 ? 'result' : 'ink'
				}),
				inL: text(470, 110, 'breaking bonds: 2632 kJ in', {
					size: 16,
					anchor: 'start',
					alpha: stage >= 1 ? 1 : 0.3
				}),
				inBar: rect(470, 130, Math.max(1, inLen), 28, { fill: 0.6, width: 0, tone: 'error' }),
				outL: text(470, 200, 'making bonds: 3450 kJ out', {
					size: 16,
					anchor: 'start',
					alpha: stage >= 2 ? 1 : 0.3
				}),
				outBar: rect(470, 220, Math.max(1, outLen), 28, { fill: 0.6, width: 0, tone: 'result' }),
				net: text(600, 300, stage >= 2 ? 'more out than in: 818 kJ out' : '', {
					size: 18,
					tone: 'result'
				}),
				note: text(625, 340, 'for 16 g of methane', { size: 15, tone: 'muted' })
			}
		},
		metrics: {
			temp: '—',
			heat: stage === 0 ? '?' : stage === 1 ? '2632 kJ in' : '2632 in, 3450 out',
			type: stage === 2 ? 'exothermic' : '?'
		}
	};
}

// ── Step 5: energy diagrams ─────────────────────────────────────────────────
function diagram(exo: boolean) {
	return {
		scene: {
			entities: {
				prof: energyProfile(90, 80, 400, 290, {
					min: 0,
					max: 160,
					reactants: exo ? 100 : 40,
					products: exo ? 40 : 100,
					peak: 140,
					reactantsLabel: 'reactants',
					productsLabel: 'products',
					showDH: true,
					dhLabel: exo ? 'energy given out' : 'energy taken in',
					xLabel: 'progress of reaction',
					yLabel: 'energy',
					tone: exo ? 'error' : 'blue'
				}),
				facts: panel(
					560,
					40,
					210,
					exo
						? ['products lower', 'energy out', 'surroundings warm']
						: ['products higher', 'energy in', 'surroundings cool'],
					{ title: exo ? 'Exothermic' : 'Endothermic', size: 16, lineH: 36, highlight: 1 }
				)
			}
		},
		metrics: {
			temp: exo ? 'rises' : 'falls',
			heat: exo ? 'out to the surroundings' : 'in from the surroundings',
			type: exo ? 'exothermic' : 'endothermic'
		}
	};
}

// ── Step 6: sort six everyday reactions ─────────────────────────────────────
const SORT: { id: string; label: string; endo: boolean }[] = [
	{ id: 'lpg', label: 'LPG burning on a stove', endo: false },
	{ id: 'photo', label: 'photosynthesis in a leaf', endo: true },
	{ id: 'resp', label: 'respiration in your cells', endo: false },
	{ id: 'lime', label: 'heating limestone', endo: true },
	{ id: 'chuna', label: 'quicklime + water', endo: false },
	{ id: 'sherbet', label: 'citric acid + baking soda', endo: true }
];
const SX = [150, 400, 650];
const SY = [120, 250];

function sorting(picked: string[], revealed: boolean) {
	const out: Entities = {};
	SORT.forEach((r, i) => {
		const x = SX[i % 3]!;
		const y = SY[Math.floor(i / 3)]!;
		const tone = revealed
			? r.endo
				? 'blue'
				: 'error'
			: picked.includes(r.id)
				? 'given'
				: undefined;
		out[`k_${r.id}`] = card(x, y, r.label, { w: 230, h: 62, size: 16, ...(tone ? { tone } : {}) });
		if (revealed)
			out[`n_${r.id}`] = text(x, y + 54, r.endo ? 'endothermic' : 'exothermic', {
				size: 15,
				tone: r.endo ? 'blue' : 'error'
			});
	});
	out.hint = text(400, 390, 'Does it give out heat, or need heat or light to keep going?', {
		size: 17,
		tone: 'muted'
	});
	return {
		scene: { entities: out },
		metrics: revealed
			? { temp: '—', heat: '3 in, 3 out', type: '3 endothermic' }
			: { temp: '—', heat: '?', type: '?' }
	};
}

const lesson: LessonInput = {
	id: 'exothermic-and-endothermic',
	title: 'Reactions that heat up and cool down',
	summary:
		'Quicklime and water get hot enough to burn you; citric acid and baking soda get cold. Find out where the heat goes, and why making bonds is what gives energy out.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['signs-of-a-reaction'],
	metrics: [
		{ key: 'temp', label: 'Temperature change' },
		{ key: 'heat', label: 'Heat moves' },
		{ key: 'type', label: 'Type' }
	],
	goals: [
		{ text: 'Explain that a cold reaction takes heat in from its surroundings', step: 2 },
		{ text: 'Name exothermic and endothermic reactions from a temperature change', step: 3 },
		{ text: 'Explain that breaking bonds takes energy in and making bonds gives it out', step: 4 },
		{ text: 'Read an energy diagram for each type', step: 5 },
		{ text: 'Sort everyday reactions into exothermic and endothermic', step: 6 }
	],
	steps: [
		{
			short: 'Hot and cold',
			chapter: 'problem',
			title: 'Why does one get hot and the other cold?',
			body: [
				'Pour water onto quicklime (chuna) and it hisses and gets hot: from 25 °C to 50 °C. Stir citric acid (nimbu sat) and baking soda into water and it fizzes and gets <b>cold</b>: down to 17 °C.',
				'Both are chemical reactions. Nothing was heated or put in a fridge. Where does the heat come from in one, and where does it go in the other?'
			],
			callout: {
				kind: 'tip',
				text: 'Use small amounts and goggles. Quicklime with water can spit and burn skin; the citric acid fizz is safe to touch.'
			},
			changes: ['+ two beakers with thermometers', '+ the two temperature changes'],
			metrics: { temp: '+25 °C, −8 °C', heat: '?', type: '?' },
			scene: { entities: twoBeakers() }
		},
		{
			short: 'Where did heat go?',
			chapter: 'predict',
			title: 'Where did the heat go?',
			body: [
				'The citric acid mixture fell from 25 °C to 17 °C, with nothing cold added. What happened to the heat?'
			],
			revealBody: [
				'The reaction <b>took heat in</b> from the water around it. That energy is now stored in the new substances, so the water is left colder.',
				'A reaction that takes in heat from its surroundings is called <b>endothermic</b> (“endo” means in).'
			],
			callout: {
				kind: 'warn',
				text: 'Cold is not a thing that flows in. Only heat moves, always from warmer to cooler. Something gets cold when heat leaves it.'
			},
			changes: ['− the hot beaker', '~ (after you answer) heat arrows point into the mixture'],
			metrics: { temp: '−8 °C', heat: '?', type: '?' },
			predict: {
				question: 'The citric acid mixture cooled from 25 °C to 17 °C. Where did the heat go?',
				choices: [
					{ text: 'Into the reacting chemicals, stored in the new substances', correct: true },
					{
						text: 'The bubbles carried cold into the water',
						hint: 'Cold is not a substance that can be carried. Something must have taken heat out of the water.'
					},
					{
						text: 'The heat was destroyed by the reaction',
						hint: 'Energy can’t be destroyed. It moved somewhere: into the chemicals.'
					},
					{
						text: 'Nowhere: dissolving always feels cold',
						hint: 'Sugar dissolves without a big chill. Here a reaction is happening, and it is taking in heat.'
					}
				]
			},
			scene: { entities: coldBeaker(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: coldBeaker(true) },
							metrics: { temp: '−8 °C', heat: 'in from the surroundings', type: 'endothermic' }
						}
					: {}
		},
		{
			short: 'Out or in',
			chapter: 'explore',
			title: 'Exothermic and endothermic',
			body: [
				'Switch between four reactions and watch the thermometer. When the mixture warms up, the reaction is giving heat out to its surroundings: it is <b>exothermic</b> (“exo” means out).',
				'When the mixture cools down, the reaction is taking heat in: it is <b>endothermic</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The surroundings are everything around the reaction: the water it happens in, the beaker, the air, your hand.'
			},
			changes: [
				'− the question',
				'+ thermometer, heat arrows and type for each reaction',
				'+ toggle: four reactions'
			],
			metrics: fourReactions('lime').metrics,
			interact: {
				kind: 'toggle',
				key: 'rx',
				label: 'Reaction',
				value: 'lime',
				options: [
					{ value: 'lime', label: 'Quicklime' },
					{ value: 'mg', label: 'Magnesium' },
					{ value: 'citric', label: 'Citric acid' },
					{ value: 'vinegar', label: 'Vinegar' }
				]
			},
			scene: fourReactions('lime').scene,
			live: (v) => {
				const r = String(v.rx ?? 'lime');
				return fourReactions((r in RX ? r : 'lime') as Rx);
			}
		},
		{
			short: 'Bonds in, bonds out',
			chapter: 'derive',
			title: 'Breaking costs energy; making pays it back',
			body: [
				'In a reaction, bonds break and new ones form. Atoms in a bond pull on each other, so pulling them apart <b>takes energy in</b>. When atoms join, energy is <b>given out</b>. Move the slider through methane burning.',
				'Breaking every bond takes about 2632 kJ for 16 g of methane; making the new bonds gives out about 3450 kJ. More comes out than went in, so the flame is exothermic. If breaking took more, it would be endothermic.'
			],
			callout: {
				kind: 'warn',
				text: 'Breaking a bond never gives out energy. The heat of a flame comes from making new, stronger bonds.'
			},
			changes: [
				'− beaker and thermometer',
				'+ methane and oxygen molecules',
				'+ energy-in and energy-out bars',
				'+ slider: stage'
			],
			metrics: bonds(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'stage', label: 'Stage', min: 0, max: 2, step: 1, value: 0 }]
			},
			scene: bonds(0).scene,
			live: (v) => bonds(Math.max(0, Math.min(2, Math.round(Number(v.stage) || 0))))
		},
		{
			short: 'Energy diagrams',
			chapter: 'insight',
			title: 'Products lower or higher',
			body: [
				'An energy diagram shows the chemicals’ stored energy as the reaction goes. In an <b>exothermic</b> reaction the products end lower: the difference has gone out as heat.',
				'In an <b>endothermic</b> reaction the products end higher: the extra energy was taken in from the surroundings. The hump is the push every reaction needs to get started, like the match that lights a stove.'
			],
			callout: {
				kind: 'insight',
				text: 'Energy is never made or lost in a reaction. It only moves between the chemicals and their surroundings.'
			},
			changes: ['− molecules and bars', '+ energy diagram', '+ toggle: exothermic | endothermic'],
			metrics: diagram(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Type',
				value: 'exo',
				options: [
					{ value: 'exo', label: 'Exothermic' },
					{ value: 'endo', label: 'Endothermic' }
				]
			},
			scene: diagram(true).scene,
			live: (v) => diagram(String(v.kind) !== 'endo')
		},
		{
			short: 'Sort them',
			chapter: 'explore',
			title: 'Which of these take energy in?',
			body: [
				'Tap every reaction that is <b>endothermic</b>: it takes in heat or light, and stops when the supply stops.'
			],
			revealBody: [
				'Photosynthesis takes in sunlight, limestone only splits while it is heated, and the citric acid fizz cools its water. Burning, respiration and quicklime with water all give heat out.'
			],
			callout: {
				kind: 'tip',
				text: 'Respiration is why you are warm: your cells release energy from food in a slow, controlled exothermic reaction.'
			},
			changes: [
				'− energy diagram',
				'+ six everyday reactions',
				'~ (after you answer) red for exothermic, blue for endothermic'
			],
			metrics: sorting([], false).metrics,
			interact: {
				kind: 'tap',
				key: 'picked',
				label: 'Tap every endothermic reaction',
				targets: SORT.map((r) => `k_${r.id}`),
				mode: 'many',
				answer: ['k_photo', 'k_lime', 'k_sherbet'],
				hints: [
					{ targets: ['k_lpg'], text: 'A gas flame heats your pan: it gives heat out.' },
					{
						targets: ['k_resp'],
						text: 'Respiration keeps your body at about 37 °C: it gives heat out.'
					},
					{ targets: ['k_chuna'], text: 'Quicklime and water get hot by themselves: exothermic.' }
				]
			},
			scene: sorting([], false).scene,
			live: (v) =>
				sorting(
					tapped(v.picked).map((t) => t.replace(/^k_/, '')),
					Boolean(v.revealed)
				)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Exothermic</b>: gives heat out; the surroundings warm up.</li><li><b>Endothermic</b>: takes heat in; the surroundings cool down.</li><li>Cold doesn’t flow in: heat flows out of the surroundings into the chemicals.</li><li>Breaking bonds takes energy in; making bonds gives energy out.</li><li>Burning and respiration are exothermic; photosynthesis is endothermic.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: acids and bases, starting with the sour and soapy substances in your kitchen.'
			},
			changes: ['− the six cards', '+ both thermometers with their heat arrows'],
			metrics: { temp: 'up or down', heat: 'out or in', type: 'exothermic, endothermic' },
			scene: {
				entities: {
					bA: glass('beaker', 190, 370, {
						w: 130,
						h: 150,
						fill: 0.55,
						liquid: '#e9e4d8',
						liquidAlpha: 0.9,
						label: 'exothermic'
					}),
					...thermometer('tA', 230, 50),
					...heatArrows('ha', 190, true),
					bB: glass('beaker', 590, 370, {
						w: 130,
						h: 150,
						fill: 0.55,
						liquid: 'blue',
						liquidAlpha: 0.12,
						label: 'endothermic'
					}),
					...thermometer('tB', 630, 17),
					...heatArrows('hb', 590, false),
					rule: text(400, 90, 'Exo: heat out. Endo: heat in.', { size: 26, tone: 'accent' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A sports cold pack turns icy cold when you squeeze it to start a reaction. The reaction is…',
			choices: [
				{ text: 'exothermic: it gives cold out' },
				{ text: 'endothermic: it takes heat in from its surroundings', correct: true },
				{ text: 'exothermic: it takes heat in' },
				{ text: 'not a reaction at all' }
			],
			explain:
				'Cold does not flow out. The reaction takes heat in from the pack and your skin, so they cool down.'
		},
		{
			kind: 'number',
			question:
				'Burning 16 g of methane: breaking the bonds takes in about 2632 kJ, and making the new bonds gives out about 3450 kJ. How much heat is given out overall?',
			answer: 818,
			unit: 'kJ',
			explain:
				'$3450 - 2632 = 818$ kJ. More energy comes out than goes in, so burning is exothermic.'
		}
	]
};

export default lesson;
