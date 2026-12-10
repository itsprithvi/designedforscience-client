import type { Entity, Tone } from '@dfs/engine';
import { card, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/cement-co2.md
 * The kiln is a tilted `polygon` tube with a polygon flame and a rect
 * chimney; the scale is built from `rect`s as in reacting-masses; the
 * split, stacked and cement bars are `rect`s.
 *
 * Numbers (python3, kit masses Ca 40.1, C 12.0, O 16.0): CaCO₃ 100.1,
 * CaO 56.1, CO₂ 44.0; 44.0 ÷ 100.1 = 44 %. 10⁶ ÷ 100.1 = 9990 mol →
 * 560 kg CaO + 440 kg CO₂ (as in reacting-masses). Clinker taken as 65 %
 * CaO (typical): 650 000 ÷ 56.1 = 11 590 mol → 1160 kg limestone, 509.8 ≈
 * 510 kg CO₂; rock 60 % of the total (typical) → about 850 kg, fuel about
 * 340 kg. Slider: 509.8 × share, to the nearest 10 kg: 480 (95 %) … 250
 * (50 %); saved 1 − share ÷ 95. Ca(OH)₂ + CO₂ → CaCO₃ + H₂O balances.
 */

type Entities = Record<string, Entity>;

const LIME = '$\\ce{CaCO3 -> CaO + CO2}$';
const CO2_CLINKER = ((650_000 / 56.1) * 44.0) / 1000; // kg of CO₂ per tonne of clinker, 509.8

// ── Step 1: the kiln ────────────────────────────────────────────────────────
function kiln(): Entities {
	return {
		tube: polygon([120, 150, 560, 250, 560, 310, 120, 210], { tone: 'muted', fill: 0.25 }),
		flame: polygon([565, 280, 605, 262, 625, 280, 605, 298], { tone: 'error', fill: 0.6 }),
		inA: segment(50, 110, 112, 158, { arrow: 'end', width: 3, tone: 'accent' }),
		inL: text(120, 80, 'limestone, 1 tonne', { size: 17 }),
		outA: segment(560, 318, 615, 372, { arrow: 'end', width: 3, tone: 'accent' }),
		outL: text(640, 400, 'quicklime → clinker', { size: 17 }),
		chim: rect(285, 75, 30, 112, { tone: 'muted', fill: 0.5, width: 2 }),
		upA: segment(300, 68, 300, 26, { arrow: 'end', width: 3, tone: 'unknown' }),
		upL: text(330, 48, '$\\ce{CO2}$: ? kg', { size: 20, tone: 'unknown', anchor: 'start' }),
		hot: text(300, 330, 'heated to about 1450 °C', { size: 17, tone: 'muted' })
	};
}

// ── Step 2: a tonne on the scale ────────────────────────────────────────────
function tonne(revealed: boolean): Entities {
	return {
		scP: rect(60, 290, 240, 10, { tone: 'muted', fill: 0.5 }),
		scB: rect(80, 300, 200, 60, { tone: 'muted', fill: 0.12 }),
		scD: rect(125, 312, 110, 36, { tone: 'ink', fill: 0.06 }),
		scR: text(180, 330, '1000 kg', { size: 18, bold: true, tone: 'given' }),
		pile: polygon([100, 290, 130, 262, 180, 248, 230, 262, 260, 290], {
			tone: 'muted',
			fill: 0.6
		}),
		pileL: text(180, 395, 'limestone', { size: 17 }),
		heatA: segment(330, 250, 470, 250, { arrow: 'end', width: 3, tone: 'accent' }),
		heatL: text(400, 222, 'heat', { size: 17, tone: 'muted' }),
		ans: text(620, 250, revealed ? '$\\ce{CO2}$ = 440 kg' : '$\\ce{CO2}$ = ? kg', {
			size: 24,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Steps 3 and 7: the split bar ────────────────────────────────────────────
const BAR_W = 640; // scene units for 100.1 g
function split(y: number): Entities {
	const w1 = (BAR_W * 56.1) / 100.1;
	return {
		cao: rect(80, y, w1, 60, { tone: 'given', fill: 0.45, width: 2 }),
		caoL: text(80 + w1 / 2, y + 30, '$\\ce{CaO}$ 56.1 g', { size: 18 }),
		co2: rect(80 + w1, y, BAR_W - w1, 60, { tone: 'unknown', fill: 0.45, width: 2 }),
		co2L: text(80 + w1 + (BAR_W - w1) / 2, y + 30, '$\\ce{CO2}$ 44.0 g', { size: 18 })
	};
}

// ── Step 4: the method as cards ─────────────────────────────────────────────
function methodRow(): Entities {
	const xs = [110, 300, 490, 680];
	const labels = [
		'$10^6$ g $\\ce{CaCO3}$',
		'9990 mol $\\ce{CaCO3}$',
		'9990 mol $\\ce{CO2}$',
		'440 kg $\\ce{CO2}$'
	];
	const arrows = ['÷ 100.1', '1 : 1', '× 44.0'];
	const tones: Tone[] = ['blue', 'blue', 'blue', 'result'];
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`card${i}`] = card(x, 100, labels[i]!, { w: 150, h: 70, tone: tones[i], size: 16 });
	});
	for (let i = 0; i < 3; i++) {
		const x = (xs[i]! + xs[i + 1]!) / 2;
		out[`arr${i}`] = segment(x - 10, 100, x + 10, 100, { width: 2.5, arrow: 'end' });
		out[`arrL${i}`] = text(x, 44, arrows[i]!, { size: 16, tone: 'muted' });
	}
	return out;
}

// ── Step 6: less clinker ────────────────────────────────────────────────────
const PER = BAR_W / 100; // scene units per percent
function blend(share: number) {
	const kg = Math.round((CO2_CLINKER * share) / 100 / 10) * 10;
	const saved = Math.round((1 - share / 95) * 100);
	const w = PER * share;
	const e: Entities = {
		cemT: text(400, 66, '1 tonne of cement', { size: 18 }),
		clk: rect(80, 96, w, 56, { tone: 'blue', fill: 0.45, width: 2 }),
		clkL: text(80 + w / 2, 124, `clinker ${share} %`, { size: 17 }),
		rest: rect(80 + w, 96, BAR_W - w, 56, { tone: 'muted', fill: 0.15, width: 2 }),
		restL: text(720, 176, `rest ${100 - share} %: gypsum, fly ash or slag`, {
			size: 15,
			tone: 'muted',
			anchor: 'end'
		}),
		gasT: text(400, 228, '$\\ce{CO2}$ from the limestone', { size: 18 }),
		gas: rect(80, 256, w, 56, { tone: 'unknown', fill: 0.45, width: 2 }),
		gasL: text(80 + w / 2, 284, `about ${kg} kg`, { size: 17 }),
		saved: text(400, 370, `saved compared with 95 % clinker: ${saved} %`, {
			size: 18,
			tone: saved > 0 ? 'result' : 'muted'
		})
	};
	return { scene: { entities: e } };
}

const START = { lime: '?', pct: '?', clink: '?' };
const SPLIT = { lime: '440 kg', pct: '44 %', clink: '?' };
const DONE = { lime: '440 kg', pct: '44 %', clink: '510 kg' };

const study: CaseStudyInput = {
	category: 'industry',
	uses: ['combination-and-decomposition', 'reacting-masses'],
	lesson: {
		id: 'cement-co2',
		title: 'Why cement is a big CO₂ source',
		summary:
			'Making cement gives off carbon dioxide even before any fuel is burned. One balanced equation shows that 44 % of every tonne of limestone leaves the kiln as gas.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'lime', label: 'CO₂ per t lime' },
			{ key: 'pct', label: 'Mass lost as CO₂' },
			{ key: 'clink', label: 'CO₂ per t clinker' }
		],
		steps: [
			{
				short: 'A cement kiln',
				chapter: 'problem',
				title: 'Where does a cement works’ CO₂ come from?',
				body: [
					'To make cement, crushed limestone and a little clay are heated to about <b>1450 °C</b> in a long, slowly turning kiln. Out comes clinker, which is ground into cement powder.',
					'Burning fuel for that heat makes carbon dioxide, of course. But the limestone itself gives off carbon dioxide too. How much comes from <b>1 tonne of limestone</b>, before any fuel is counted?'
				],
				changes: ['+ the kiln', '+ limestone in, clinker out', '+ the question'],
				metrics: START,
				scene: { entities: kiln() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'One tonne of limestone in. How much CO₂ out?',
				body: [
					'Think about where the carbon dioxide could come from. Then guess, before you work it out.'
				],
				revealBody: [
					'<b>About 440 kg</b>, almost half the tonne. The kiln sends 44 % of the limestone’s mass up the chimney as carbon dioxide. The next steps show why.'
				],
				changes: ['− the kiln', '+ a tonne of limestone on a scale', '~ (after you answer) 440 kg'],
				metrics: START,
				predict: {
					question: 'Heating 1 tonne of limestone, with no fuel counted, gives off about…',
					choices: [
						{
							text: 'None: CO₂ only comes from burning fuel',
							hint: 'Heating limestone breaks it apart, and one of the pieces is carbon dioxide. It was locked in the rock.'
						},
						{
							text: 'A few kilograms: a gas weighs almost nothing',
							hint: 'A gas has mass like anything else. Mass is never lost in a reaction, so count it with molar masses.'
						},
						{ text: 'About 440 kg', correct: true },
						{
							text: 'More than 1 tonne, like burning petrol',
							hint: 'Petrol’s carbon joins oxygen from the air, so its CO₂ is heavier than the fuel. Here no oxygen is added: the CO₂ is a piece of the limestone, so it must weigh less than the tonne.'
						}
					]
				},
				scene: { entities: tonne(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: tonne(true) },
								metrics: { ...START, lime: '440 kg' }
							}
						: {}
			},
			{
				short: 'Rock breaks apart',
				chapter: 'derive',
				title: 'A decomposition: one substance in, two out',
				body: [
					'Heat breaks calcium carbonate into <b>quicklime</b> (calcium oxide) and carbon dioxide. One substance gives two: a <b>decomposition</b>, as in the combination-and-decomposition lesson.',
					'1 mol of each: 100.1 g of limestone gives 56.1 g of quicklime and 44.0 g of carbon dioxide. No mass is lost, but $44.0 \\div 100.1 = $ <b>44 %</b> of it leaves as a gas.'
				],
				changes: [
					'− the scale',
					'+ the equation and molar masses',
					'+ the split bar: 56 % and 44 %'
				],
				metrics: SPLIT,
				scene: {
					entities: {
						eq: text(400, 56, LIME, { size: 26 }),
						mass: text(400, 106, '100.1 g → 56.1 g + 44.0 g', { size: 20 }),
						...split(160),
						frac: text(580, 258, '44.0 ÷ 100.1 = 44 %', { size: 20, tone: 'result' }),
						atoms: panel(80, 290, 330, ['Ca: 1 → 1', 'C: 1 → 1', 'O: 3 → 1 + 2'], {
							title: 'Atoms on each side',
							size: 17,
							lineH: 30
						})
					}
				}
			},
			{
				short: 'One tonne',
				chapter: 'derive',
				title: 'Scale it up to a tonne with moles',
				body: [
					'The reacting-masses method: <b>mass → moles → ratio → mass</b>. One tonne is 1 000 000 g, which is $1\\,000\\,000 \\div 100.1 = 9990$ mol of calcium carbonate.',
					'Each mole gives one mole of carbon dioxide: $9990 \\times 44.0 \\approx$ <b>440 kg</b>. The other 560 kg stays behind as quicklime.'
				],
				callout: {
					kind: 'warn',
					text: 'This carbon dioxide does not come from burning. No fuel or oxygen is involved: it was locked inside the rock. So even a kiln heated by clean electricity would still release these 440 kg.'
				},
				changes: ['− the split bar', '+ the method as cards', '+ tonne-scale working'],
				metrics: SPLIT,
				scene: {
					entities: {
						...methodRow(),
						work: panel(
							40,
							190,
							720,
							[
								'$n = 1\\,000\\,000 \\div 100.1 = 9990$ mol',
								'ratio 1 : 1 : 1',
								'$\\ce{CaO}$: $9990 \\times 56.1$ = 560 kg',
								'$\\ce{CO2}$: $9990 \\times 44.0$ = 440 kg',
								'check: 560 + 440 = 1000 kg'
							],
							{ title: '1 tonne of limestone', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Per tonne of clinker',
				chapter: 'derive',
				title: 'How much CO₂ is locked in a tonne of clinker?',
				body: [
					'Clinker is about <b>65 % calcium oxide</b>, so a tonne holds about 650 kg of it. That is $650\\,000 \\div 56.1 = 11\\,590$ mol, and every mole of calcium oxide set free one mole of carbon dioxide: <b>510 kg</b>.',
					'Breaking limestone apart also takes in heat (it is endothermic), so fuel is burned to keep the kiln hot. Typically the fuel adds about 340 kg more: about <b>60 %</b> of the carbon dioxide comes from the rock, 40 % from the fuel.'
				],
				changes: ['− the cards', '+ clinker working', '+ bar: rock and fuel'],
				metrics: DONE,
				scene: {
					entities: {
						clinker: panel(
							40,
							70,
							720,
							[
								'about 65 % $\\ce{CaO}$: 650 kg (typical)',
								'$n = 650\\,000 \\div 56.1 = 11\\,590$ mol',
								'limestone used: $11\\,590 \\times 100.1$ = 1160 kg',
								'$\\ce{CO2}$: $11\\,590 \\times 44.0$ = 510 kg'
							],
							{ title: '1 tonne of clinker', size: 17, highlight: 3 }
						),
						stackT: text(400, 296, '$\\ce{CO2}$ per tonne of clinker: about 850 kg', { size: 18 }),
						rock: rect(40, 326, 432, 48, { tone: 'unknown', fill: 0.45, width: 2 }),
						rockL: text(256, 350, 'from the limestone: 510 kg', { size: 16 }),
						fuel: rect(472, 326, 288, 48, { tone: 'muted', fill: 0.2, width: 2 }),
						fuelL: text(616, 350, 'from fuel: about 340 kg', { size: 16 })
					}
				}
			},
			{
				short: 'Less clinker',
				chapter: 'explore',
				title: 'Swap some clinker for ash or slag',
				body: [
					'Ordinary Portland cement is about 95 % clinker. Some cements replace part of it with <b>fly ash</b> from coal power stations or <b>slag</b> from steelworks. In India, Portland pozzolana cement is common: it mixes in 15–35 % fly ash.',
					'Drag the clinker share down. Less clinker means less limestone to break apart, and the limestone’s carbon dioxide falls in step.'
				],
				callout: {
					kind: 'insight',
					text: 'Concrete slowly takes some carbon dioxide back over many years: $\\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$. It wins back only a part of what the kiln released.'
				},
				changes: ['− the clinker working', '+ clinker slider', '+ cement and CO₂ bars'],
				metrics: DONE,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'share', label: 'Clinker in cement (%)', min: 50, max: 95, step: 5, value: 95 }
					]
				},
				scene: blend(95).scene,
				live: (v) => blend(Number(v.share))
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Heating limestone is a decomposition: $\\ce{CaCO3 -> CaO + CO2}$.</li><li>100.1 g gives 56.1 g of quicklime and 44.0 g of carbon dioxide: 44 % of the mass leaves as gas.</li><li>One tonne of limestone gives off about 440 kg of carbon dioxide before any fuel is burned.</li><li>A tonne of clinker holds about 510 kg of the rock’s carbon dioxide; fuel adds more. Using less clinker cuts it.</li><li>Chemistry used: combination and decomposition; reacting masses.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Cleaner fuel can cut the fuel’s share, but not the rock’s. That is why cement makers are testing ways to capture the carbon dioxide at the chimney.'
				},
				changes: ['− the bars and slider', '+ the split bar with the answer', '+ the rules'],
				metrics: DONE,
				scene: {
					entities: {
						...split(60),
						ans: text(400, 168, '1 tonne of limestone → 440 kg of $\\ce{CO2}$', {
							size: 20,
							tone: 'result'
						}),
						rules: panel(
							160,
							210,
							480,
							[
								LIME,
								'100.1 g → 56.1 g + 44.0 g',
								'1 t limestone → 440 kg $\\ce{CO2}$',
								'the rock’s $\\ce{CO2}$ needs no fuel'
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
