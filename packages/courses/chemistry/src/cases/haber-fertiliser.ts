import type { Entity, Tone } from '@dfs/engine';
import { card, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/haber-fertiliser.md
 * The plant, urea bag and field are math-2d `rect`s, `segment`s and `text`;
 * the method cards are as in the reacting-masses lesson (`card`s joined by
 * arrow `segment`s). CO₂ bars are `rect`s, 3 scene units per kg.
 *
 * Numbers (kit masses H 1.0, C 12.0, N 14.0, O 16.0; checked with python3):
 * urea CO(NH₂)₂ 60.0 g/mol, 28.0/60.0 = 47 % N. One 45 kg bag = 750 mol urea
 * → 1500 mol NH₃ = 25.5 kg ← 750 mol N₂ (21 kg) + 2250 mol H₂ (4.5 kg); the
 * same 28 : 6 : 34 as the lesson's 28 t N₂ + 6 t H₂ → 34 t NH₃.
 * CH₄ + 2H₂O → CO₂ + 4H₂: 2250/4 = 562.5 mol CO₂ = 24.75 kg ≈ 25 kg per bag;
 * 6 t H₂ → 33 t CO₂; 0.97 t CO₂ per t NH₃. Coal C + 2H₂O → CO₂ + 2H₂: 49.5 kg.
 * Typical real plants (estimates): about 2 t (gas), 4 t (coal) CO₂ per t NH₃
 * → 51 kg, 102 kg per bag. India about 35 Mt urea a year → 19 Mt (gas) or
 * 38.5 Mt (coal) CO₂ from the chemistry. Urea takes in 750 mol CO₂ = 33 kg
 * per bag; urea + water → 2NH₃ + CO₂ gives it back in the soil.
 * Haber step gives out 92/2 = 46 kJ per mol NH₃ = 2.7 GJ per tonne.
 */

type Entities = Record<string, Entity>;

// ── Step 1: from air and gas to a farmer's field ────────────────────────────
function bag(id: string, x: number, y: number): Entities {
	return {
		[id]: rect(x, y, 110, 120, { tone: 'muted', fill: 0.3, width: 2 }),
		[`${id}T`]: text(x + 55, y + 42, 'urea', { size: 18 }),
		[`${id}K`]: text(x + 55, y + 78, '45 kg', { size: 18 })
	};
}

function picture(): Entities {
	return {
		ground: segment(40, 360, 760, 360, { width: 2, tone: 'muted' }),
		field: rect(40, 330, 330, 30, { tone: 'result', fill: 0.45, width: 1.5 }),
		...bag('bag', 150, 200),
		bagL: text(205, 392, 'a 45 kg bag of urea', { size: 16 }),
		air: text(580, 40, 'air: 78 % $\\ce{N2}$', { size: 17, tone: 'blue' }),
		airA: segment(580, 58, 580, 88, { width: 2.5, arrow: 'end', tone: 'blue' }),
		plant: rect(490, 92, 180, 86, { tone: 'muted', fill: 0.2, width: 2 }),
		plantL: text(580, 135, 'ammonia plant', { size: 17 }),
		gasA: segment(580, 210, 580, 182, { width: 2.5, arrow: 'end', tone: 'accent' }),
		gas: text(580, 230, 'natural gas + steam', { size: 16, tone: 'accent' }),
		toBag: segment(485, 150, 275, 215, { width: 2.5, arrow: 'end' }),
		h2Q: text(580, 300, 'hydrogen needed: ? kg', { size: 19, tone: 'unknown' }),
		co2Q: text(580, 345, '$\\ce{CO2}$ made: ? kg', { size: 19, tone: 'unknown' })
	};
}

// ── Step 2: two equations ───────────────────────────────────────────────────
function equations(): Entities {
	return {
		eq1: text(400, 45, '$\\ce{N2 + 3H2 <=> 2NH3}$', { size: 24 }),
		cap1: text(400, 82, '1. Haber process: 450 °C, 200 atm, iron catalyst, about 15 % per pass', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		eq2: text(400, 130, '$\\ce{2NH3 + CO2 -> CO(NH2)2 + H2O}$', { size: 24 }),
		cap2: text(400, 167, '2. urea plant: ammonia + carbon dioxide → urea + water', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		count: table(
			215,
			192,
			[
				['atom', 'left', 'right'],
				['N', '2', '2'],
				['H', '6', '4 + 2 = 6'],
				['C', '1', '1'],
				['O', '2', '1 + 1 = 2']
			],
			{ colW: [100, 120, 150], rowH: 37, size: 17 }
		),
		nPct: text(400, 410, 'pure urea: 28.0 ÷ 60.0 = 47 % nitrogen (bags say 46 %)', {
			size: 18,
			tone: 'result'
		})
	};
}

// ── Steps 3 and 8: method cards ─────────────────────────────────────────────
function cardRow(
	id: string,
	y: number,
	labels: string[],
	arrows: string[],
	tones: Tone[],
	w = 160
): Entities {
	const xs = [110, 300, 490, 680];
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`${id}c${i}`] = card(x, y, labels[i]!, { w, h: 64, tone: tones[i], size: 16 });
	});
	for (let i = 0; i < 3; i++) {
		const x = (xs[i]! + xs[i + 1]!) / 2;
		out[`${id}a${i}`] = segment(x - 12, y, x + 12, y, { width: 2.5, arrow: 'end' });
		out[`${id}l${i}`] = text(x, y - 52, arrows[i]!, { size: 15, tone: 'muted' });
	}
	return out;
}

function oneBag(): Entities {
	return {
		row1: text(400, 38, 'the ammonia in one bag', { size: 18 }),
		...cardRow(
			'a',
			130,
			['45 kg urea', '750 mol urea', '1500 mol $\\ce{NH3}$', '25.5 kg $\\ce{NH3}$'],
			['÷ 60.0', '× 2 (2 : 1)', '× 17.0'],
			['given', 'blue', 'blue', 'result']
		),
		toN: segment(465, 164, 330, 246, { width: 2.5, arrow: 'end' }),
		toNL: text(360, 200, '÷ 2', { size: 15, tone: 'muted' }),
		toH: segment(515, 164, 580, 246, { width: 2.5, arrow: 'end' }),
		toHL: text(610, 200, '× 3 ÷ 2', { size: 15, tone: 'muted' }),
		nCard: card(280, 280, '750 mol $\\ce{N2}$ = 21 kg', { w: 240, h: 64, tone: 'blue', size: 16 }),
		hCard: card(600, 280, '2250 mol $\\ce{H2}$ = 4.5 kg', {
			w: 240,
			h: 64,
			tone: 'accent',
			size: 16
		}),
		sum: text(400, 370, 'one bag: 21 kg $\\ce{N2}$ + 4.5 kg $\\ce{H2}$ → 25.5 kg $\\ce{NH3}$', {
			size: 18,
			tone: 'result'
		}),
		lesson: text(400, 410, 'the lesson’s plant: 28 t + 6 t → 34 t, the same 28 : 6 : 34', {
			size: 16,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 4: where does the energy go? ───────────────────────────────────────
const PARTS: [string, string][] = [
	['pN', 'nitrogen from air'],
	['pH', 'hydrogen from gas'],
	['pP', 'squeeze: 200 atm'],
	['pT', 'heat: 450 °C']
];

function cost(revealed: boolean): Entities {
	const e: Entities = {
		q: text(400, 50, 'Which job uses most of the energy?', { size: 20 }),
		q2: text(400, 88, 'four jobs in an ammonia plant', { size: 16, tone: 'muted', bold: false })
	};
	PARTS.forEach(([id, label], i) => {
		const win = id === 'pH';
		e[id] = card(250 + 300 * (i % 2), 155 + 85 * Math.floor(i / 2), label, {
			w: 250,
			h: 66,
			size: 16,
			tone: revealed ? (win ? 'result' : 'muted') : 'blue'
		});
	});
	if (revealed) {
		e.n1 = text(400, 310, 'most of the natural gas goes into making hydrogen', {
			size: 18,
			tone: 'result'
		});
		e.n2 = text(400, 352, 'the Haber step gives heat out: 46 kJ per mol of $\\ce{NH3}$', {
			size: 16
		});
		e.n3 = text(400, 394, 'about 2.7 GJ per tonne, used to warm the incoming gas', {
			size: 16,
			tone: 'muted',
			bold: false
		});
	}
	return e;
}

// ── Step 5: CO₂ from making the hydrogen ────────────────────────────────────
function co2Work(): Entities {
	return {
		eq: text(400, 45, '$\\ce{CH4 + 2H2O -> CO2 + 4H2}$', { size: 24 }),
		cap: text(
			400,
			82,
			'methane + steam → carbon dioxide + hydrogen (about 800–900 °C, nickel catalyst)',
			{
				size: 15,
				tone: 'muted',
				bold: false
			}
		),
		check: text(400, 116, 'C: 1 = 1   H: 4 + 4 = 8 = 8   O: 2 = 2', { size: 15, tone: 'muted' }),
		work: panel(
			40,
			145,
			450,
			[
				'one bag needs 4.5 kg $\\ce{H2}$ = 2250 mol',
				'$\\ce{CO2 : H2}$ = 1 : 4 → 2250 ÷ 4 = 562.5 mol',
				'562.5 × 44.0 g = 24.75 kg ≈ 25 kg',
				'lesson’s plant: 6 t $\\ce{H2}$ → 33 t $\\ce{CO2}$'
			],
			{ title: 'CO₂ for one bag of urea', size: 17, lineH: 44, highlight: 2 }
		),
		...bag('bag', 580, 160),
		co2: text(635, 320, '25 kg of $\\ce{CO2}$', { size: 18, tone: 'accent' }),
		co2L: text(635, 352, 'for 45 kg of urea', { size: 15, tone: 'muted', bold: false }),
		perT: text(400, 410, '1 tonne of ammonia: at least 0.97 t of $\\ce{CO2}$', {
			size: 18,
			tone: 'result'
		})
	};
}

// ── Step 6: where the hydrogen comes from (toggle) ──────────────────────────
type Source = 'gas' | 'coal' | 'solar';
const PER_KG = 3;
const BAR_X = 250;
const SOURCES: Record<
	Source,
	{ eq: string; cap: string; chem: number; real: number | null; india: string; note: string }
> = {
	gas: {
		eq: '$\\ce{CH4 + 2H2O -> CO2 + 4H2}$',
		cap: 'natural gas + steam: 1 $\\ce{CO2}$ for every 4 $\\ce{H2}$',
		chem: 24.75,
		real: 51,
		india: 'India, about 35 million t of urea a year: at least 19 million t of $\\ce{CO2}$',
		note: 'most of the world’s hydrogen is made this way today'
	},
	coal: {
		eq: '$\\ce{C + 2H2O -> CO2 + 2H2}$',
		cap: 'coal + steam, overall: 1 $\\ce{CO2}$ for every 2 $\\ce{H2}$',
		chem: 49.5,
		real: 102,
		india: 'India, about 35 million t of urea a year: at least 38.5 million t of $\\ce{CO2}$',
		note: 'most ammonia plants in China use coal'
	},
	solar: {
		eq: '$\\ce{2H2O -> 2H2 + O2}$',
		cap: 'splitting water with wind or solar electricity: no $\\ce{CO2}$',
		chem: 0,
		real: null,
		india: 'India, about 35 million t of urea a year: almost no $\\ce{CO2}$ from the hydrogen',
		note: 'it needs about 50 kWh of electricity per kg of hydrogen'
	}
};

function source(raw: string) {
	const key: Source = raw === 'coal' || raw === 'solar' ? raw : 'gas';
	const s = SOURCES[key];
	const chemW = Math.max(2, s.chem * PER_KG);
	const realW = Math.max(2, (s.real ?? 0) * PER_KG);
	const chemV = `${Math.round(s.chem)} kg`;
	const e: Entities = {
		eq: text(400, 45, s.eq, { size: 24 }),
		cap: text(400, 82, s.cap, { size: 16, tone: 'muted', bold: false }),
		head: text(400, 115, '$\\ce{CO2}$ for one 45 kg bag of urea', { size: 17 }),
		chemL: text(60, 160, 'chemistry alone', { size: 17, anchor: 'start' }),
		chem: rect(BAR_X, 138, chemW, 44, { tone: 'accent', fill: 0.5, width: 1.5 }),
		chemV: text(BAR_X + chemW + 12, 160, chemV, { size: 17, anchor: 'start' }),
		realL: text(60, 235, 'typical real plant', { size: 17, anchor: 'start' }),
		real: rect(BAR_X, 213, realW, 44, { tone: 'error', fill: 0.5, width: 1.5 }),
		realV: text(BAR_X + realW + 12, 235, s.real === null ? 'close to 0' : `about ${s.real} kg`, {
			size: 17,
			anchor: 'start'
		}),
		bagLine: text(400, 300, 'every bag: 4.5 kg of hydrogen, 25.5 kg of ammonia', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		india: text(400, 350, s.india, { size: 16, tone: 'accent', w: 740 }),
		note: text(400, 400, s.note, { size: 16, tone: 'muted', bold: false })
	};
	return {
		scene: { entities: e },
		metrics: {
			nh3: '25.5 kg',
			h2: '4.5 kg',
			co2: key === 'solar' ? 'close to 0' : `at least ${chemV}`
		}
	};
}

// ── Step 7: urea only borrows CO₂ ───────────────────────────────────────────
function borrowed(): Entities {
	return {
		eq1: text(400, 45, '$\\ce{2NH3 + CO2 -> CO(NH2)2 + H2O}$', { size: 22 }),
		cap1: text(400, 80, 'at the factory: one 45 kg bag takes in 33 kg of $\\ce{CO2}$', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		plant: rect(60, 140, 170, 100, { tone: 'muted', fill: 0.2, width: 2 }),
		plantL: text(145, 190, 'urea plant', { size: 17 }),
		a1: segment(240, 190, 315, 190, { width: 2.5, arrow: 'end' }),
		...bag('bag', 330, 130),
		a2: segment(450, 190, 525, 190, { width: 2.5, arrow: 'end' }),
		field: rect(540, 200, 200, 40, { tone: 'result', fill: 0.45, width: 1.5 }),
		fieldL: text(640, 170, 'moist soil', { size: 16 }),
		up1: segment(580, 196, 580, 120, { width: 2.5, arrow: 'end', tone: 'accent' }),
		up2: segment(700, 196, 700, 120, { width: 2.5, arrow: 'end', tone: 'accent' }),
		back: text(640, 270, '33 kg of $\\ce{CO2}$ comes back out', { size: 15, tone: 'accent' }),
		eq2: text(400, 325, '$\\ce{CO(NH2)2 + H2O -> 2NH3 + CO2}$', { size: 22 }),
		cap2: text(400, 362, 'in the field, within a few days, urea breaks down again', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		world: text(
			400,
			405,
			'making ammonia: about 2 % of the world’s energy, over 1 % of its $\\ce{CO2}$',
			{
				size: 15,
				w: 740
			}
		)
	};
}

// ── Step 8: the whole chain ─────────────────────────────────────────────────
function chain(): Entities {
	return {
		...cardRow(
			'c',
			170,
			['45 kg urea', '25.5 kg $\\ce{NH3}$', '4.5 kg $\\ce{H2}$', '25 kg $\\ce{CO2}$'],
			['moles × 2', '3 H₂ per 2 NH₃', '1 CO₂ per 4 H₂'],
			['given', 'blue', 'accent', 'result']
		),
		cond: text(400, 280, 'Haber: 450 °C, 200 atm, iron, about 15 % per pass, the rest recycled', {
			size: 17
		}),
		clean: text(400, 330, 'cleaner hydrogen → cleaner fertiliser', { size: 19, tone: 'result' })
	};
}

const SOFAR = { nh3: '25.5 kg', h2: '4.5 kg', co2: '?' };
const DONE = { nh3: '25.5 kg', h2: '4.5 kg', co2: 'at least 25 kg' };

const study: CaseStudyInput = {
	category: 'industry',
	uses: ['haber-process', 'le-chatelier'],
	lesson: {
		id: 'haber-fertiliser',
		title: 'Bread from air: making fertiliser',
		summary:
			'About half the food on Earth grows with nitrogen pulled from the air. Follow one 45 kg bag of urea back to the hydrogen it needs, and the carbon dioxide that hydrogen costs.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'nh3', label: 'Ammonia' },
			{ key: 'h2', label: 'Hydrogen' },
			{ key: 'co2', label: 'CO₂ made' }
		],
		steps: [
			{
				short: 'Bread from air',
				chapter: 'problem',
				title: 'What does one bag of urea really cost?',
				body: [
					'A farmer in Punjab spreads a <b>45 kg bag of urea</b> on a wheat field. Urea is the fertiliser Indian farmers use most: about 35 million tonnes a year. Its nitrogen came from the air, through the Haber process.',
					'Nitrogen from the air is free. The hydrogen is not: it is made from natural gas, and that makes carbon dioxide. How much hydrogen does one bag need, and how much $\\ce{CO2}$ comes with it?'
				],
				callout: {
					kind: 'concept',
					text: 'Researchers estimate that about half the people alive today eat food grown with nitrogen from the Haber process.'
				},
				changes: ['+ a field and a bag of urea', '+ the ammonia plant', '+ two unknown masses'],
				metrics: { nh3: '?', h2: '?', co2: '?' },
				scene: { entities: picture() }
			},
			{
				short: 'Air to urea',
				chapter: 'technique',
				title: 'From air to ammonia to urea',
				body: [
					'First the Haber process, from the lesson: $\\ce{N2 + 3H2 <=> 2NH3}$, ΔH = −92 kJ/mol. Le Chatelier says cold and high pressure give the most ammonia, but cold is too slow, so plants run at <b>450 °C and 200 atm</b> with iron. About 15 % reacts per pass; the rest is recycled.',
					'Then ammonia meets carbon dioxide to make urea, $\\ce{CO(NH2)2}$. Count the atoms: both equations balance. Urea is a solid that is easy to bag, and almost half its mass is nitrogen.'
				],
				callout: {
					kind: 'concept',
					text: 'Taking the liquid ammonia out of the converter also pulls the equilibrium to the right, as Le Chatelier predicts.'
				},
				changes: [
					'− the picture',
					'+ the two balanced equations',
					'+ atom count',
					'+ 47 % nitrogen'
				],
				metrics: { nh3: '?', h2: '?', co2: '?' },
				scene: { entities: equations() }
			},
			{
				short: 'One bag in moles',
				chapter: 'derive',
				title: 'What goes into one bag?',
				body: [
					'Urea is 60.0 g/mol, so 45 kg is $45\\,000 \\div 60.0 = 750$ mol. Each urea holds two N atoms, from two $\\ce{NH3}$: 1500 mol of ammonia, $1500 \\times 17.0 = 25\\,500$ g, <b>25.5 kg</b>.',
					'From $\\ce{N2 + 3H2 -> 2NH3}$, 1500 mol of ammonia needs 750 mol of nitrogen (21 kg) and 2250 mol of hydrogen: $2250 \\times 2.0 = 4500$ g, <b>4.5 kg of hydrogen</b>. It is the same 28 : 6 : 34 as the lesson’s 28 t of nitrogen.'
				],
				callout: {
					kind: 'tip',
					text: 'Check with mass: 21 kg + 4.5 kg = 25.5 kg. Atoms are not made or lost.'
				},
				changes: ['− the equations', '+ method cards for one bag', '+ 21 kg N₂ and 4.5 kg H₂'],
				metrics: SOFAR,
				scene: { entities: oneBag() }
			},
			{
				short: 'Where’s the cost?',
				chapter: 'predict',
				title: 'Where does the energy go?',
				body: [
					'An ammonia plant does four big jobs. A typical modern one uses about 30 GJ of energy for every tonne of ammonia (a typical figure for a natural-gas plant).'
				],
				revealBody: [
					'<b>Making the hydrogen.</b> Natural gas is both the raw material and the fuel for it, and it is most of the 30 GJ. The Haber step itself gives heat out: 92 ÷ 2 = 46 kJ per mole of ammonia, about 2.7 GJ per tonne, which warms the incoming gas.'
				],
				changes: [
					'− the method cards',
					'+ four jobs on cards',
					'~ (after you answer) the hydrogen card lights up'
				],
				metrics: SOFAR,
				predict: {
					question: 'Which job uses most of the energy in an ammonia plant?',
					choices: [
						{
							text: 'Getting nitrogen out of the air',
							hint: 'Air is 78 % nitrogen, and it costs little to separate. The hard part is the other gas.'
						},
						{ text: 'Making the hydrogen', correct: true },
						{
							text: 'Squeezing the gases to 200 atm',
							hint: 'The compressors use a lot of power, but less than the natural gas that goes into making hydrogen.'
						},
						{
							text: 'Heating the converter to 450 °C',
							hint: 'The Haber reaction is exothermic (ΔH = −92 kJ/mol). Once running, it keeps itself hot.'
						}
					]
				},
				scene: { entities: cost(false) },
				live: ({ revealed }) => (revealed ? { scene: { entities: cost(true) } } : {})
			},
			{
				short: 'CO₂ from hydrogen',
				chapter: 'derive',
				title: 'The carbon dioxide in a bag of urea',
				body: [
					'Most hydrogen is made from methane and steam: $\\ce{CH4 + 2H2O -> CO2 + 4H2}$ (this is the overall change of two steps). Every 4 $\\ce{H2}$ come with one $\\ce{CO2}$.',
					'One bag needs 2250 mol of hydrogen, so $2250 \\div 4 = 562.5$ mol of $\\ce{CO2}$: $562.5 \\times 44.0 = 24\\,750$ g, about <b>25 kg of $\\ce{CO2}$</b> for 45 kg of urea. The lesson’s plant, making 34 t of ammonia, gives 33 t of it.'
				],
				callout: {
					kind: 'concept',
					text: 'That is the chemistry alone. Real plants also burn gas to heat the steam reformer, so they give out roughly twice as much: about 2 t of CO₂ per tonne of ammonia (a typical figure).'
				},
				changes: ['− the four jobs', '+ the methane–steam equation', '+ 25 kg of CO₂ per bag'],
				metrics: DONE,
				scene: { entities: co2Work() }
			},
			{
				short: 'Hydrogen sources',
				chapter: 'explore',
				title: 'Change where the hydrogen comes from',
				body: [
					'Switch the source of the hydrogen. The bag still needs the same 4.5 kg, but the carbon dioxide changes a lot.',
					'Coal holds less hydrogen than methane, so each $\\ce{H2}$ costs twice the $\\ce{CO2}$. Splitting water with wind or solar electricity makes <b>green hydrogen</b> with almost none, but it needs a lot of cheap clean electricity.'
				],
				callout: {
					kind: 'insight',
					text: 'India’s National Green Hydrogen Mission aims to make hydrogen from water with renewable power, partly for fertiliser.'
				},
				changes: ['− the working', '+ source toggle', '+ two CO₂ bars'],
				metrics: source('gas').metrics,
				interact: {
					kind: 'toggle',
					key: 'src',
					label: 'Hydrogen from',
					value: 'gas',
					options: [
						{ value: 'gas', label: 'natural gas' },
						{ value: 'coal', label: 'coal' },
						{ value: 'solar', label: 'water + solar' }
					]
				},
				scene: source('gas').scene,
				live: (vars) => source(String(vars.src))
			},
			{
				short: 'Borrowed CO₂',
				chapter: 'insight',
				title: 'Does urea lock the carbon dioxide away?',
				body: [
					'The urea plant takes in carbon dioxide: 750 mol, <b>33 kg per bag</b>. It looks as if the fertiliser soaks up the gas made with the hydrogen.',
					'But in moist soil, an enzyme turns urea back into ammonia and carbon dioxide within a few days. The 33 kg goes back into the air. Plants then use the nitrogen, which was the point all along.'
				],
				callout: {
					kind: 'warn',
					text: 'Urea only borrows its carbon dioxide; it does not store it. The real climate cost of fertiliser is the CO₂ from making the hydrogen, plus the fuel burned to make it.'
				},
				changes: ['− the toggle and bars', '+ factory → bag → field', '+ urea breaking down'],
				metrics: DONE,
				scene: { entities: borrowed() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The Haber process, $\\ce{N2 + 3H2 <=> 2NH3}$, at 450 °C and 200 atm with iron, feeds about half the world.</li><li>Ammonia and carbon dioxide make urea: $\\ce{2NH3 + CO2 -> CO(NH2)2 + H2O}$. One 45 kg bag is made from 25.5 kg of ammonia.</li><li>That needs 4.5 kg of hydrogen. Made from methane, it costs at least 25 kg of $\\ce{CO2}$; coal doubles it; green hydrogen from water avoids it.</li><li>Urea’s own $\\ce{CO2}$ is released again in the soil.</li><li>Chemistry used: the Haber process; Le Chatelier’s principle.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The nitrogen is free; the hydrogen is the cost. Cleaner hydrogen is the key to cleaner fertiliser.'
				},
				changes: ['− the cycle', '+ the whole chain on cards'],
				metrics: DONE,
				scene: { entities: chain() }
			}
		]
	}
};

export default study;
