import type { Entity, Tone } from '@dfs/engine';
import { card, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/blast-furnace.md
 * No furnace entity in the kits: the blast furnace is a math-2d `polygon`
 * with `rect` layers of slag and molten iron and arrow `segment`s for what
 * goes in and out. Method cards are `card`s joined by arrow `segment`s, as
 * in the reacting-masses lesson. The ore bar is two `rect`s, 250 scene
 * units per tonne.
 *
 * Numbers (kit masses, checked with python3): Fe₂O₃ = 159.6, 69.9 % iron.
 * 10⁶ g ÷ 55.8 = 17 900 mol Fe → 8960 mol Fe₂O₃ → 1.43 t. CO: × 3/2 =
 * 26 900 mol → 753 kg; CO₂ 1.18 t; carbon 323 kg. Ore 1.43 ÷ f: 2.38, 2.04,
 * 1.79, 1.59, 1.43 t for 60–100 % oxide.
 */

type Entities = Record<string, Entity>;

const OXIDE = 1.4301; // tonnes of Fe₂O₃ per tonne of iron
const EQ = '$\\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$';

// ── The furnace ─────────────────────────────────────────────────────────────
function furnace(): Entities {
	return {
		feedL: text(200, 30, 'iron ore + coke + limestone', { size: 16 }),
		feed: segment(200, 44, 200, 92, { width: 3, arrow: 'end' }),
		shell: polygon([160, 70, 240, 70, 275, 250, 255, 320, 255, 380, 145, 380, 145, 320, 125, 250], {
			tone: 'muted',
			fill: 0.15,
			width: 2.5
		}),
		gas: segment(242, 80, 300, 62, { width: 2.5, arrow: 'end', tone: 'muted' }),
		gasL: text(308, 56, 'waste gases', { size: 15, tone: 'muted', anchor: 'start' }),
		air: segment(50, 290, 128, 290, { width: 3, arrow: 'end', tone: 'accent' }),
		airL: text(55, 266, 'hot air', { size: 16, tone: 'accent', anchor: 'start' }),
		slag: rect(147, 330, 106, 20, { tone: 'accent', fill: 0.45, width: 1 }),
		iron: rect(147, 352, 106, 26, { tone: 'error', fill: 0.6, width: 1 }),
		slagOut: segment(255, 340, 320, 340, { width: 2.5, arrow: 'end', tone: 'accent' }),
		slagL: text(328, 340, 'slag', { size: 15, tone: 'accent', anchor: 'start' }),
		ironOut: segment(255, 366, 320, 366, { width: 2.5, arrow: 'end', tone: 'error' }),
		ironL: text(328, 368, 'molten iron', { size: 15, tone: 'error', anchor: 'start' })
	};
}

function intro(): Entities {
	return {
		...furnace(),
		fe: text(560, 120, '1 tonne of iron', { size: 22 }),
		q: text(560, 170, 'needs ? tonnes of iron oxide', { size: 20, tone: 'unknown' }),
		t1: text(560, 260, 'about 200 °C at the top', { size: 16, tone: 'muted', bold: false }),
		t2: text(560, 295, 'about 2000 °C near the bottom', { size: 16, tone: 'muted', bold: false })
	};
}

function reactions(): Entities {
	return {
		...furnace(),
		inside: panel(
			400,
			80,
			370,
			[
				'$\\ce{C + O2 -> CO2}$',
				'coke burns in the hot air: heat',
				'$\\ce{CO2 + C -> 2CO}$',
				'more hot coke makes carbon monoxide',
				EQ,
				'carbon monoxide takes the oxygen'
			],
			{ title: 'Inside the furnace', size: 17, lineH: 38, highlight: 4 }
		),
		redox: text(565, 400, 'iron oxide is reduced; carbon monoxide is oxidised', { size: 15 })
	};
}

function slagScene(): Entities {
	return {
		...furnace(),
		sand: panel(
			400,
			80,
			370,
			[
				'$\\ce{CaCO3 -> CaO + CO2}$',
				'limestone breaks down in the heat',
				'$\\ce{CaO + SiO2 -> CaSiO3}$',
				'calcium oxide + sand → slag',
				'slag floats off the molten iron'
			],
			{ title: 'Removing the sand', size: 17, lineH: 40, highlight: 2 }
		)
	};
}

// ── Method cards ────────────────────────────────────────────────────────────
function cardRow(
	id: string,
	y: number,
	xs: number[],
	labels: string[],
	arrows: string[],
	tones: Tone[],
	w = 160
): Entities {
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`${id}c${i}`] = card(x, y, labels[i]!, { w, h: 64, tone: tones[i], size: 16 });
	});
	for (let i = 0; i + 1 < xs.length; i++) {
		const x = (xs[i]! + xs[i + 1]!) / 2;
		out[`${id}a${i}`] = segment(x - 12, y, x + 12, y, { width: 2.5, arrow: 'end' });
		out[`${id}l${i}`] = text(x, y - 52, arrows[i]!, { size: 15, tone: 'muted' });
	}
	return out;
}

const FOUR = [110, 300, 490, 680];
const THREE = [150, 400, 650];

function guess(revealed: boolean): Entities {
	return {
		oxCard: card(200, 200, revealed ? '1.43 t of $\\ce{Fe2O3}$' : '? t of $\\ce{Fe2O3}$', {
			w: 230,
			h: 80,
			tone: revealed ? 'result' : 'unknown',
			size: 19
		}),
		arr: segment(330, 200, 470, 200, { width: 3, arrow: 'end' }),
		arrL: text(400, 168, 'in the furnace', { size: 16 }),
		feCard: card(600, 200, '1 t of iron', { w: 230, h: 80, tone: 'blue', size: 19 }),
		pct: text(400, 320, 'iron oxide is 69.9 % iron', { size: 20 }),
		...(revealed ? { div: text(400, 370, '1 ÷ 0.699 = 1.43', { size: 20, tone: 'result' }) } : {})
	};
}

function method(): Entities {
	return {
		eq: text(400, 40, EQ, { size: 22 }),
		...cardRow(
			'm',
			150,
			FOUR,
			['1 000 000 g Fe', '17 900 mol Fe', '8960 mol $\\ce{Fe2O3}$', '1.43 t $\\ce{Fe2O3}$'],
			['÷ 55.8', '÷ 2 (ratio 1 : 2)', '× 159.6'],
			['blue', 'blue', 'blue', 'result']
		),
		check: panel(
			170,
			235,
			460,
			[
				'$\\ce{Fe2O3}$: $2 \\times 55.8 + 3 \\times 16.0 = 159.6$',
				'$8960 \\times 159.6 = 1\\,430\\,000$ g = 1.43 t',
				'1 t ÷ 0.699 = 1.43 t'
			],
			{ title: 'Check', size: 17, lineH: 40, highlight: 2 }
		)
	};
}

function gases(): Entities {
	return {
		row1: text(400, 50, 'carbon monoxide needed', { size: 18 }),
		...cardRow(
			'g',
			150,
			THREE,
			['17 900 mol Fe', '26 900 mol CO', '753 kg CO'],
			['× 3 ÷ 2', '× 28.0'],
			['blue', 'blue', 'result'],
			190
		),
		row2: text(400, 225, 'carbon dioxide given off', { size: 18 }),
		...cardRow(
			'h',
			320,
			THREE,
			['17 900 mol Fe', '26 900 mol $\\ce{CO2}$', '1.18 t $\\ce{CO2}$'],
			['× 3 ÷ 2', '× 44.0'],
			['blue', 'blue', 'error'],
			190
		),
		carbon: text(400, 405, 'carbon in that CO: 26 900 × 12.0 g = 323 kg', {
			size: 17,
			tone: 'muted'
		})
	};
}

// ── Step 6: purity of the ore ───────────────────────────────────────────────
const PER_T = 250;

function ore(f: number) {
	const total = OXIDE / (f / 100);
	const rock = total - OXIDE;
	const t = total.toFixed(2);
	const e: Entities = {
		top: text(400, 55, `ore that is ${f} % iron oxide`, { size: 22 }),
		work: text(400, 105, `ore for 1 t of iron: 1.43 ÷ ${f / 100} = ${t} t`, {
			size: 20,
			tone: 'result'
		}),
		barO: rect(100, 150, OXIDE * PER_T, 50, { tone: 'error', fill: 0.5, width: 1.5 }),
		barR: rect(100 + OXIDE * PER_T, 150, Math.max(rock * PER_T, 1), 50, {
			tone: 'muted',
			fill: 0.35,
			width: 1.5,
			alpha: rock > 0.005 ? 1 : 0
		}),
		labO: text(100, 232, 'iron oxide: 1.43 t', { size: 17, anchor: 'start', tone: 'error' }),
		labR: text(700, 232, rock > 0.005 ? `rock (mostly sand): ${rock.toFixed(2)} t` : 'rock: none', {
			size: 17,
			anchor: 'end',
			tone: 'muted'
		}),
		out: text(400, 320, 'every bit of that rock has to come out of the furnace too', {
			size: 17
		})
	};
	return {
		scene: { entities: e },
		metrics: { fe: '1 t', ox: '1.43 t', co: '753 kg', ore: `${t} t` }
	};
}

function chain(): Entities {
	return {
		...cardRow(
			'r',
			160,
			THREE,
			['1.59 t of ore', '1.43 t $\\ce{Fe2O3}$', '1 t of iron'],
			['remove 0.16 t of rock', '+ 753 kg CO'],
			['given', 'blue', 'result'],
			190
		),
		eq: text(400, 290, EQ, { size: 22 }),
		red: text(400, 345, 'iron oxide is reduced by carbon monoxide', { size: 19 })
	};
}

const START = { fe: '1 t', ox: '?', co: '?', ore: '?' };
const DONE = { fe: '1 t', ox: '1.43 t', co: '753 kg', ore: '1.59 t' };

const study: CaseStudyInput = {
	category: 'industry',
	uses: ['extracting-metals', 'reacting-masses'],
	lesson: {
		id: 'blast-furnace',
		title: 'Making iron in a blast furnace',
		summary:
			'A blast furnace turns rusty-red rock into molten iron. Work out how much iron oxide and carbon monoxide one tonne of iron needs, and what happens to the rock.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'fe', label: 'Iron' },
			{ key: 'ox', label: 'Iron oxide' },
			{ key: 'co', label: 'Carbon monoxide' },
			{ key: 'ore', label: 'Ore needed' }
		],
		steps: [
			{
				short: 'A tower of fire',
				chapter: 'problem',
				title: 'How much iron oxide makes 1 tonne of iron?',
				body: [
					'A blast furnace is a steel tower about 30 m tall, filled from the top with <b>iron ore</b>, <b>coke</b> (almost pure carbon, made from coal) and <b>limestone</b>. Hot air is blown in near the bottom, and molten iron runs out of a tap.',
					'The ore is iron oxide, $\\ce{Fe2O3}$, mixed with rock. To make 1 tonne of iron, how much iron oxide must go in?'
				],
				callout: {
					kind: 'concept',
					text: 'A big blast furnace runs day and night for years and can make about 10 000 tonnes of iron a day.'
				},
				changes: ['+ blast furnace with its inputs and outputs', '+ the question'],
				metrics: START,
				scene: { entities: intro() }
			},
			{
				short: 'Coke makes the gas',
				chapter: 'insight',
				title: 'Carbon monoxide takes the oxygen',
				body: [
					'Coke burns in the hot air and heats the furnace. The carbon dioxide made then meets more hot coke and becomes <b>carbon monoxide</b>, CO, a gas that rises through every gap in the ore.',
					'Carbon monoxide pulls the oxygen off the iron oxide: $\\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$. The iron oxide loses oxygen, so it is <b>reduced</b>; the carbon monoxide gains oxygen, so it is oxidised.'
				],
				callout: {
					kind: 'concept',
					text: 'Check the balance: 2 Fe, 3 C and 6 O on each side.'
				},
				changes: ['+ the three furnace reactions', '+ reduced and oxidised'],
				metrics: START,
				scene: { entities: reactions() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: '1 tonne of iron needs how much Fe₂O₃?',
				body: [
					'From the extracting-metals lesson: iron oxide is <b>69.9 % iron</b> by mass. The rest is oxygen, which leaves as carbon dioxide.'
				],
				revealBody: [
					'<b>1.43 t.</b> Only 69.9 % of the oxide is iron, so you need $1 \\div 0.699 = 1.43$ t of it to hold 1 t of iron. The next step checks it with moles.'
				],
				changes: [
					'− the furnace and panel',
					'+ oxide card → iron card',
					'~ (after you answer) 1.43 t'
				],
				metrics: START,
				predict: {
					question: 'What mass of pure iron oxide holds 1 tonne of iron?',
					choices: [
						{
							text: '0.70 t: iron oxide is 69.9 % iron',
							hint: '0.70 t is the iron inside 1 t of oxide. You need more oxide than the iron you want, not less.'
						},
						{
							text: '1 t: the iron just comes out',
							hint: 'The oxide also holds oxygen. That mass leaves as carbon dioxide, so you need more than 1 t.'
						},
						{ text: '1.43 t', correct: true },
						{
							text: '2 t: there are two Fe in each $\\ce{Fe2O3}$',
							hint: 'The two Fe atoms are already counted in the 69.9 %. Use the masses, not the number of atoms.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { ...START, ox: '1.43 t' }
							}
						: {}
			},
			{
				short: 'Moles to masses',
				chapter: 'derive',
				title: 'Work backwards from the iron',
				body: [
					'Mass → moles: 1 tonne is 1 000 000 g, and $1\\,000\\,000 \\div 55.8 = 17\\,900$ mol of iron. Each $\\ce{Fe2O3}$ gives 2 Fe, so you need half as many: 8960 mol of iron oxide.',
					'Moles → mass: $\\ce{Fe2O3}$ is $2 \\times 55.8 + 3 \\times 16.0 = 159.6$ g/mol, and $8960 \\times 159.6 = 1\\,430\\,000$ g = <b>1.43 t</b>. That agrees with $1 \\div 0.699$.'
				],
				callout: {
					kind: 'warn',
					text: 'When you know the part and want the whole, divide by the percentage: 1 t ÷ 0.699. Multiplying (1 t × 0.699 = 0.70 t) gives the iron in 1 t of oxide, the opposite question.'
				},
				changes: ['− the guess', '+ the method cards', '+ the check'],
				metrics: { ...START, ox: '1.43 t' },
				scene: { entities: method() }
			},
			{
				short: 'The gas bill',
				chapter: 'technique',
				title: 'How much carbon monoxide?',
				body: [
					'The equation uses 3 CO for every 2 Fe, so 17 900 mol of iron needs $17\\,900 \\times 3 \\div 2 = 26\\,900$ mol of carbon monoxide: $26\\,900 \\times 28.0$ g ≈ <b>753 kg</b>. That carbon monoxide holds 323 kg of carbon from the coke.',
					'Each CO leaves as one $\\ce{CO2}$: about <b>1.18 t</b> of carbon dioxide for every tonne of iron, from this reaction alone.'
				],
				callout: {
					kind: 'insight',
					text: 'Real furnaces burn more coke than this, for heat. Making steel releases about 1.9 t of carbon dioxide per tonne on average around the world.'
				},
				changes: ['− the method cards', '+ carbon monoxide and carbon dioxide cards'],
				metrics: { fe: '1 t', ox: '1.43 t', co: '753 kg', ore: '?' },
				scene: { entities: gases() }
			},
			{
				short: 'Rock in the ore',
				chapter: 'explore',
				title: 'Drag the purity of the ore',
				body: [
					'Ore is never pure iron oxide. Drag how much of the ore is iron oxide. The 1.43 t of iron oxide stays the same, but the less pure the ore, the more rock comes with it.',
					'Good ore, like much Indian haematite, is about 90 % iron oxide (about 62 % iron). Then 1 t of iron needs about <b>1.6 t of ore</b>.'
				],
				changes: ['− the gas cards', '+ ore slider', '+ oxide and rock bar'],
				metrics: ore(90).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'f', label: 'Iron oxide in the ore (%)', min: 60, max: 100, step: 10, value: 90 }
					]
				},
				scene: ore(90).scene,
				live: (vars) => {
					const f = Math.round(Number(vars.f) / 10) * 10;
					return ore(Math.min(100, Math.max(60, f)));
				}
			},
			{
				short: 'Limestone and slag',
				chapter: 'insight',
				title: 'Limestone carries the rock away',
				body: [
					'The sand in the ore would clog the furnace. Limestone, calcium carbonate, breaks down in the heat into <b>calcium oxide</b>, which reacts with the sand to make molten calcium silicate: <b>slag</b>.',
					'Slag is lighter than iron, so it floats on top and is tapped off separately. It is not wasted: it goes into cement and road building.'
				],
				callout: {
					kind: 'insight',
					text: 'The iron from a blast furnace still holds about 4 % carbon, which makes it brittle. Blowing oxygen through it burns most of that carbon away and turns it into steel.'
				},
				changes: ['− the slider and bar', '+ the furnace', '+ the slag reactions'],
				metrics: DONE,
				scene: { entities: slagScene() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Coke burns to make heat and carbon monoxide; carbon monoxide reduces the iron oxide: $\\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$.</li><li>1 t of iron needs 1.43 t of pure $\\ce{Fe2O3}$: divide by 69.9 %, or go mass → moles → ratio → mass.</li><li>The same reaction needs 753 kg of carbon monoxide and gives off 1.18 t of carbon dioxide.</li><li>Limestone turns the sand in the ore into slag, which floats off the molten iron.</li><li>Chemistry used: extracting metals; reacting masses.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Steel plants are testing hydrogen instead of carbon monoxide: $\\ce{Fe2O3 + 3H2 -> 2Fe + 3H2O}$ gives off water, not carbon dioxide.'
				},
				changes: ['− the furnace', '+ the whole chain on cards'],
				metrics: DONE,
				scene: { entities: chain() }
			}
		]
	}
};

export default study;
