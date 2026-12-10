import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { card, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/aspirin-yield.md
 * The flask and test tubes are chem-2d `glass`; the scale and crystal heap
 * are math-2d `rect`s and a `polygon`, as in the reacting-masses lesson;
 * method cards are `card`s joined by arrow `segment`s; the yield bars are
 * `rect`s, 200 scene units per gram.
 *
 * Numbers (kit masses, checked with python3): C₇H₆O₃ 138, C₉H₈O₄ 180,
 * (CH₃CO)₂O 102, CH₃COOH 60. 2.0 ÷ 138 = 0.0145 mol → × 180 = 2.61 g.
 * 1.9 ÷ 2.61 = 73 %. Atom economy 180 ÷ 240 = 75 %. Missing 0.71 g.
 */

type Entities = Record<string, Entity>;

const THEO = (2.0 / 138) * 180; // 2.609 g
const EQ = '$\\ce{C7H6O3 + (CH3CO)2O -> C9H8O4 + CH3COOH}$';

// ── Step 1: the batch ───────────────────────────────────────────────────────
function batch(): Entities {
	return {
		flask: glass('conical', 140, 320, {
			w: 130,
			h: 150,
			fill: 0.35,
			liquid: 'blue',
			liquidAlpha: 0.12,
			solid: 0.25,
			solidColor: '#f4f4f4'
		}),
		flaskL: text(140, 360, 'crystals form as it cools', { size: 15, bold: false }),
		heap: polygon([335, 300, 358, 280, 400, 270, 442, 280, 465, 300], {
			tone: 'muted',
			fill: 0.15,
			width: 1.5
		}),
		plat: rect(280, 300, 240, 10, { tone: 'muted', fill: 0.5 }),
		body: rect(300, 310, 200, 60, { tone: 'muted', fill: 0.12 }),
		disp: rect(345, 322, 110, 36, { tone: 'ink', fill: 0.06 }),
		read: text(400, 340, '1.9 g', { size: 18, tone: 'given' }),
		scaleL: text(400, 400, 'dry aspirin crystals', { size: 16, bold: false }),
		t1: text(650, 120, '2.0 g salicylic acid in', { size: 18 }),
		arr: segment(650, 142, 650, 182, { width: 3, arrow: 'end' }),
		t2: text(650, 205, '1.9 g aspirin out', { size: 18 }),
		q: text(650, 270, 'percentage yield = ? %', { size: 20, tone: 'unknown' })
	};
}

// ── Step 2: the ester reaction ──────────────────────────────────────────────
function ester(): Entities {
	return {
		eq: text(400, 60, EQ, { size: 22 }),
		subs: table(
			30,
			105,
			[
				['', 'salicylic acid', 'ethanoic anhydride', 'aspirin', 'ethanoic acid'],
				['formula', '$\\ce{C7H6O3}$', '$\\ce{(CH3CO)2O}$', '$\\ce{C9H8O4}$', '$\\ce{CH3COOH}$'],
				['$M$ (g/mol)', '138', '102', '180', '60']
			],
			{ colW: [110, 160, 170, 150, 150], rowH: 42, size: 15, highlightCol: 3, tone: 'accent' }
		),
		link: text(400, 290, 'the –OH on the ring becomes an ester link', { size: 18 }),
		bal: text(400, 335, 'C 11 = 11 · H 12 = 12 · O 6 = 6: balanced', { size: 17, tone: 'result' }),
		cat: text(400, 385, 'warm, with a few drops of acid catalyst', {
			size: 16,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 3: the guess ───────────────────────────────────────────────────────
function guess(revealed: boolean): Entities {
	return {
		sCard: card(200, 180, '2.0 g salicylic acid', { w: 240, h: 80, tone: 'blue', size: 18 }),
		arr: segment(335, 180, 465, 180, { width: 3, arrow: 'end' }),
		arrL: text(400, 150, '1 : 1', { size: 17 }),
		aCard: card(600, 180, revealed ? '2.61 g aspirin' : '? g aspirin', {
			w: 240,
			h: 80,
			tone: revealed ? 'result' : 'unknown',
			size: 18
		}),
		m1: text(400, 290, 'salicylic acid: 138 g/mol', { size: 18, bold: false }),
		m2: text(400, 330, 'aspirin: 180 g/mol', { size: 18, bold: false }),
		...(revealed
			? {
					up: text(400, 390, '$2.0 \\times 180 \\div 138 = 2.61$ g', { size: 20, tone: 'result' })
				}
			: {})
	};
}

// ── Steps 4 and 7: method cards ─────────────────────────────────────────────
function cardRow(
	id: string,
	y: number,
	labels: string[],
	arrows: string[],
	tones: Tone[],
	captions: string[]
): Entities {
	const xs = [110, 300, 490, 680];
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`${id}c${i}`] = card(x, y, labels[i]!, { w: 160, h: 64, tone: tones[i], size: 18 });
		out[`${id}k${i}`] = text(x, y + 52, captions[i]!, { size: 15, tone: 'muted', bold: false });
	});
	for (let i = 0; i < 3; i++) {
		const x = (xs[i]! + xs[i + 1]!) / 2;
		out[`${id}a${i}`] = segment(x - 12, y, x + 12, y, { width: 2.5, arrow: 'end' });
		out[`${id}l${i}`] = text(x, y - 52, arrows[i]!, { size: 15, tone: 'muted' });
	}
	return out;
}

function method(): Entities {
	return {
		...cardRow(
			'm',
			140,
			['2.0 g', '0.0145 mol', '0.0145 mol', '2.61 g'],
			['÷ 138', '× 1 (1 : 1)', '× 180'],
			['blue', 'blue', 'blue', 'result'],
			['salicylic acid', 'salicylic acid', 'aspirin', 'aspirin']
		),
		theo: text(400, 260, 'theoretical yield: 2.61 g', { size: 20 }),
		pct: text(400, 310, '$1.9 \\div 2.61 \\times 100 = 73\\,\\%$', { size: 24, tone: 'result' }),
		lim: text(400, 375, 'salicylic acid is the limiting reagent', {
			size: 16,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 5: drag the mass collected ─────────────────────────────────────────
const PER_G = 200;
const BAR_X = 110;

function weigh(m: number) {
	// m / 2.609 × 100 = (10m) × 23 / 6 exactly, so 1.5 g rounds to 58 %, not 57 %.
	const raw = (Math.round(m * 10) * 23) / 6;
	const p = Math.round(raw);
	const verdict: [string, Tone] =
		raw > 100.05
			? ['over 100 %: the crystals must still be wet or impure', 'error']
			: raw >= 90
				? ['very high: check the crystals are fully dry', 'accent']
				: raw >= 60
					? ['a reasonable school-lab yield', 'result']
					: ['a lot was lost: left in the flask or the filtrate', 'accent'];
	const ms = m.toFixed(1);
	const e: Entities = {
		top: text(400, 45, `collected: ${ms} g`, { size: 22 }),
		theoL: text(BAR_X, 95, 'theoretical yield: 2.61 g', {
			size: 16,
			anchor: 'start',
			tone: 'muted'
		}),
		theo: rect(BAR_X, 115, THEO * PER_G, 46, { tone: 'muted', fill: 0.06, dashed: true, width: 2 }),
		act: rect(BAR_X, 175, m * PER_G, 46, {
			tone: raw > 100.05 ? 'error' : 'result',
			fill: 0.5,
			width: 1.5
		}),
		actL: text(BAR_X, 245, `actual yield: ${ms} g`, { size: 16, anchor: 'start' }),
		work: text(400, 310, `$${ms} \\div 2.61 \\times 100 = ${p}\\,\\%$`, { size: 22 }),
		verdict: text(400, 370, verdict[0], { size: 18, tone: verdict[1] })
	};
	return {
		scene: { entities: e },
		metrics: { theo: '2.61 g', actual: `${ms} g`, yield: `${p} %` }
	};
}

// ── Step 6: losses and purity ───────────────────────────────────────────────
function losses(): Entities {
	return {
		lost: panel(
			30,
			60,
			440,
			[
				'some stays dissolved in the washing water',
				'some sticks to the flask and filter paper',
				'purifying it by recrystallising loses more',
				'a little salicylic acid may not react'
			],
			{ title: 'Where the missing 0.71 g went', size: 17, lineH: 44 }
		),
		melt: text(250, 380, 'pure aspirin melts sharply at about 136 °C', { size: 16 }),
		testL: text(625, 140, 'iron(III) chloride test', { size: 17 }),
		tube1: glass('tube', 560, 330, { fill: 0.6, liquid: '#7b2d8b', liquidAlpha: 0.7 }),
		tube2: glass('tube', 690, 330, { fill: 0.6, liquid: '#e9dcae', liquidAlpha: 0.6 }),
		tube1L: text(560, 362, 'purple: impure', { size: 15, tone: 'error' }),
		tube2L: text(690, 362, 'pale: pure', { size: 15, tone: 'result' })
	};
}

function chain(): Entities {
	return {
		...cardRow(
			'r',
			150,
			['2.0 g', '2.61 g', '1.9 g', '73 %'],
			['÷ 138 × 180', 'weighed', '÷ 2.61 × 100'],
			['given', 'blue', 'blue', 'result'],
			['salicylic acid', 'aspirin in theory', 'aspirin collected', 'percentage yield']
		),
		eq: text(400, 280, EQ, { size: 22 }),
		es: text(400, 335, 'aspirin is an ester', { size: 19 })
	};
}

const START = { theo: '?', actual: '1.9 g', yield: '?' };
const DONE = { theo: '2.61 g', actual: '1.9 g', yield: '73 %' };

const study: CaseStudyInput = {
	category: 'industry',
	uses: ['percentage-yield', 'esters'],
	lesson: {
		id: 'aspirin-yield',
		title: 'Making aspirin: how much do you really get?',
		summary:
			'A student turns 2.0 g of salicylic acid into aspirin and collects 1.9 g of crystals. Work out the most they could have made, their percentage yield, and where the rest went.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'theo', label: 'Theoretical yield' },
			{ key: 'actual', label: 'Actual yield' },
			{ key: 'yield', label: 'Percentage yield' }
		],
		steps: [
			{
				short: 'A lab batch',
				chapter: 'problem',
				title: 'Is 1.9 g of aspirin a good result?',
				body: [
					'Aspirin is made from <b>salicylic acid</b>, a cousin of a chemical first found in willow bark. A student warms 2.0 g of salicylic acid with ethanoic anhydride, cools the mixture, and filters off white crystals.',
					'Once dry, the crystals weigh <b>1.9 g</b>. Is that good? To judge, you need the most aspirin 2.0 g could ever make.'
				],
				callout: {
					kind: 'tip',
					text: 'Ethanoic anhydride and the acid catalyst are corrosive, so this is done with goggles and gloves, small amounts, and in a fume cupboard.'
				},
				changes: ['+ flask of crystals', '+ scale reading 1.9 g', '+ the question'],
				metrics: START,
				scene: { entities: batch() }
			},
			{
				short: 'An ester link',
				chapter: 'insight',
				title: 'Aspirin is an ester',
				body: [
					'Salicylic acid has an –OH group on its ring, like an alcohol. In aspirin, that –OH has become an <b>ester</b> link, joined to an ethanoyl group from the anhydride. One molecule of each reactant makes one aspirin and one ethanoic acid.',
					'The esters lesson used acid + alcohol, which stops at an equilibrium. Ethanoic anhydride reacts <b>all the way</b> and makes no water to push the reaction back, so chemists use it instead of ethanoic acid.'
				],
				callout: {
					kind: 'insight',
					text: 'Atom economy: $180 \\div (180 + 60) \\times 100 = 75\\,\\%$. Even a perfect yield turns a quarter of the product mass into ethanoic acid.'
				},
				changes: [
					'− the flask and scale',
					'+ the balanced equation',
					'+ table of formulas and molar masses'
				],
				metrics: START,
				scene: { entities: ester() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'What is the theoretical yield?',
				body: [
					'The ethanoic anhydride is added in excess, so the 2.0 g of salicylic acid is the <b>limiting reagent</b>: it decides how much aspirin can form.'
				],
				revealBody: [
					'<b>2.61 g.</b> Each salicylic acid molecule becomes one heavier aspirin molecule, so 2.0 g grows to $2.0 \\times 180 \\div 138 = 2.61$ g. The next step does it with moles.'
				],
				changes: [
					'− the equation and table',
					'+ salicylic acid card → ? card',
					'~ (after you answer) 2.61 g'
				],
				metrics: START,
				predict: {
					question: 'What is the most aspirin 2.0 g of salicylic acid can make?',
					choices: [
						{
							text: '2.0 g: mass in = mass out',
							hint: 'Total mass is conserved, but the anhydride adds atoms. Each aspirin molecule (180) is heavier than the salicylic acid (138) it came from.'
						},
						{
							text: '1.9 g: that is what was made',
							hint: '1.9 g is the actual yield. The theoretical yield is the most you could make, worked out from the equation.'
						},
						{ text: '2.61 g', correct: true },
						{
							text: '1.53 g: 2.0 × 138 ÷ 180',
							hint: 'That turns the ratio upside down. One aspirin is heavier than one salicylic acid, so the mass goes up, not down.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { ...START, theo: '2.61 g' }
							}
						: {}
			},
			{
				short: 'Work it out',
				chapter: 'derive',
				title: 'Actual over theoretical, times 100',
				body: [
					'Moles of salicylic acid: $2.0 \\div 138 = 0.0145$ mol. The equation is 1 : 1, so at most 0.0145 mol of aspirin forms: $0.0145 \\times 180 = 2.61$ g. That is the <b>theoretical yield</b>.',
					'Percentage yield = actual yield ÷ theoretical yield × 100 % = $1.9 \\div 2.61 \\times 100 = $ <b>73 %</b>. About a quarter of the aspirin that could have formed never reached the scale.'
				],
				changes: ['− the guess', '+ method cards', '+ percentage yield 73 %'],
				metrics: DONE,
				scene: { entities: method() }
			},
			{
				short: 'Weigh it again',
				chapter: 'explore',
				title: 'Drag the mass collected',
				body: [
					'Drag the mass of crystals the student weighs. The theoretical yield stays at 2.61 g, because it depends only on the 2.0 g of salicylic acid.',
					'Watch what happens above 2.61 g. A yield over 100 % is impossible for pure, dry aspirin, so it is a warning sign, not a triumph.'
				],
				changes: ['− the method cards', '+ mass slider', '+ yield bar and verdict'],
				metrics: weigh(1.9).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'm', label: 'Mass collected (g)', min: 1.3, max: 2.9, step: 0.1, value: 1.9 }
					]
				},
				scene: weigh(1.9).scene,
				live: (vars) => {
					const m = Math.round(Number(vars.m) * 10) / 10;
					return weigh(Math.min(2.9, Math.max(1.3, m)));
				}
			},
			{
				short: 'Where it went',
				chapter: 'insight',
				title: 'Lost on the way, and checked for purity',
				body: [
					'$2.61 - 1.9 = 0.71$ g of aspirin went missing. Most of it was not destroyed: it stayed dissolved in the cold water used to wash the crystals, stuck to the glass and filter paper, or was lost when the crystals were purified.',
					'Purity is checked too. Pure aspirin melts sharply at about 136 °C. Iron(III) chloride turns purple with leftover salicylic acid, but not with pure aspirin.'
				],
				callout: {
					kind: 'warn',
					text: 'A yield over 100 % is not a great result. It means water or impurities were weighed with the product. Dry the crystals until their mass stops changing before you weigh them.'
				},
				changes: ['− the slider and bars', '+ where the 0.71 g went', '+ two purity tests'],
				metrics: DONE,
				scene: { entities: losses() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Aspirin is an ester, made from salicylic acid and ethanoic anhydride, one to one.</li><li>Theoretical yield comes from the limiting reagent: 2.0 g of salicylic acid can make at most 2.61 g of aspirin.</li><li>Percentage yield = actual ÷ theoretical × 100 %: 1.9 g ÷ 2.61 g = 73 %.</li><li>Product is lost in washing, filtering and purifying; a yield over 100 % means wet or impure crystals.</li><li>Chemistry used: percentage yield; esters.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Factories make thousands of tonnes of aspirin a year. There, a few percent more yield saves a lot of money and waste.'
				},
				changes: ['− the tests', '+ the whole calculation on cards'],
				metrics: DONE,
				scene: { entities: chain() }
			}
		]
	}
};

export default study;
