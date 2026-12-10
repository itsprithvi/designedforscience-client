import type { Entity, Tone } from '@dfs/engine';
import { card, circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/acid-rain.md
 * No factory entities in the kits: the power station, chimney, smoke, cloud,
 * rain and scrubber are math-2d `rect`, `circle`, `polygon` and `segment`.
 * The method cards are as in the reacting-masses lesson (`card`s joined by
 * arrow `segment`s). Mass bars are `rect`s, 4.5 scene units per kg.
 *
 * Numbers (kit masses, checked with python3): 1 t of coal, 2 % S = 20 kg =
 * 623 mol; SO₂ 64.1 → 39.9 kg; H₂SO₄ 98.1 → 61.1 kg. Slider 0.5–3 %: S 10 × %
 * kg, SO₂ × 64.1/32.1, H₂SO₄ × 98.1/32.1. 10 000 t of coal a day → SO₂ (kg)
 * × 10 t. Scrubber 2CaCO₃ + 2SO₂ + O₂ → 2CaSO₄ + 2CO₂: 62.4 kg CaCO₃,
 * 84.9 kg CaSO₄.
 */

type Entities = Record<string, Entity>;

const M_S = 32.1;
const M_SO2 = 64.1;
const M_ACID = 98.1;
const so2Of = (s: number) => (s / M_S) * M_SO2;
const acidOf = (s: number) => (s / M_S) * M_ACID;

// ── Step 1: power station to rain cloud ─────────────────────────────────────
function picture(): Entities {
	const out: Entities = {
		ground: segment(40, 360, 760, 360, { width: 2, tone: 'muted' }),
		plant: rect(60, 260, 160, 100, { tone: 'muted', fill: 0.2, width: 2 }),
		chimney: rect(180, 110, 34, 150, { tone: 'muted', fill: 0.35, width: 2 }),
		plantL: text(120, 390, 'power station', { size: 16 }),
		coal: polygon([250, 360, 272, 332, 300, 322, 328, 334, 350, 360], {
			tone: 'ink',
			fill: 0.75,
			width: 1.5
		}),
		coalL: text(370, 390, '1 tonne of coal, 2 % sulfur', { size: 16 }),
		sm1: circle(222, 86, 18, { tone: 'muted' }),
		sm2: circle(258, 72, 24, { tone: 'muted' }),
		sm3: circle(305, 66, 28, { tone: 'muted' }),
		drift: segment(350, 70, 500, 70, { width: 3, arrow: 'end', tone: 'accent' }),
		driftL: text(425, 42, '$\\ce{SO2}$ drifts', { size: 16, tone: 'accent' }),
		cl1: circle(560, 80, 28, { tone: 'blue' }),
		cl2: circle(605, 68, 34, { tone: 'blue' }),
		cl3: circle(652, 82, 26, { tone: 'blue' }),
		so2Q: text(600, 250, '$\\ce{SO2}$ made: ? kg', { size: 19, tone: 'unknown' }),
		acidQ: text(600, 295, 'sulfuric acid in the rain: ? kg', { size: 19, tone: 'unknown' })
	};
	for (let i = 0; i < 5; i++) {
		const x = 556 + 24 * i;
		out[`r${i}`] = segment(x, 128, x - 7, 150, { width: 2, tone: 'blue' });
		out[`s${i}`] = segment(x + 10, 170, x + 3, 192, { width: 2, tone: 'blue' });
	}
	return out;
}

// ── Step 2: the two equations ───────────────────────────────────────────────
function equations(): Entities {
	return {
		eq1: text(400, 38, '$\\ce{S + O2 -> SO2}$', { size: 24 }),
		cap1: text(400, 92, '1. the sulfur burns in the furnace', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		eq2: text(400, 135, '$\\ce{2SO2 + O2 + 2H2O -> 2H2SO4}$', { size: 24 }),
		cap2: text(400, 188, '2. in the clouds it becomes sulfuric acid', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		count: table(
			215,
			210,
			[
				['atom', 'left', 'right'],
				['S', '2', '2'],
				['O', '4 + 2 + 2 = 8', '8'],
				['H', '4', '4']
			],
			{ colW: [100, 170, 100], rowH: 40, size: 17 }
		),
		sulfur: text(400, 405, '2 % of 1000 kg = 20 kg of sulfur', { size: 20, tone: 'result' })
	};
}

// ── Steps 3, 4 and 7: method cards ──────────────────────────────────────────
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

function guess(revealed: boolean): Entities {
	return {
		eq: text(400, 60, '$\\ce{S + O2 -> SO2}$', { size: 24 }),
		sCard: card(200, 220, '20 kg of sulfur', { w: 220, h: 80, tone: 'blue', size: 19 }),
		burn: segment(330, 220, 470, 220, { width: 3, arrow: 'end' }),
		burnL: text(400, 190, 'burns in air', { size: 16 }),
		gCard: card(600, 220, revealed ? '40 kg of $\\ce{SO2}$' : '? kg of $\\ce{SO2}$', {
			w: 220,
			h: 80,
			tone: revealed ? 'result' : 'unknown',
			size: 19
		}),
		...(revealed
			? {
					note: text(400, 350, 'two O atoms (32.0) join each S atom (32.1)', {
						size: 18,
						tone: 'result'
					})
				}
			: {})
	};
}

function method(): Entities {
	return {
		row1: text(400, 50, 'sulfur dioxide', { size: 18 }),
		...cardRow(
			'a',
			150,
			['20 000 g S', '623 mol S', '623 mol $\\ce{SO2}$', '39.9 kg $\\ce{SO2}$'],
			['÷ 32.1', '× 1 (1 : 1)', '× 64.1'],
			['blue', 'blue', 'blue', 'result']
		),
		row2: text(400, 225, 'sulfuric acid', { size: 18 }),
		...cardRow(
			'b',
			320,
			['20 000 g S', '623 mol S', '623 mol $\\ce{H2SO4}$', '61.1 kg $\\ce{H2SO4}$'],
			['÷ 32.1', '× 1 (1 : 1)', '× 98.1'],
			['blue', 'blue', 'blue', 'result']
		),
		sum: text(400, 405, '1 tonne of coal → 40 kg $\\ce{SO2}$ → up to 61 kg $\\ce{H2SO4}$', {
			size: 18,
			tone: 'result'
		})
	};
}

// ── Step 5: the sulfur slider ───────────────────────────────────────────────
const PER_KG = 4.5;
const BAR_X = 230;

function sulfur(pct: number) {
	const s = pct * 10;
	const g = so2Of(s);
	const a = acidOf(s);
	const rows: [string, string, number, Tone][] = [
		['bS', 'sulfur', s, 'given'],
		['bG', '$\\ce{SO2}$', g, 'muted'],
		['bA', '$\\ce{H2SO4}$', a, 'error']
	];
	const e: Entities = {
		top: text(400, 45, `1 tonne of coal with ${pct} % sulfur`, { size: 22 })
	};
	rows.forEach(([id, name, kg, tone], i) => {
		const y = 105 + 75 * i;
		const w = kg * PER_KG;
		e[`${id}L`] = text(70, y + 20, name, { size: 18, anchor: 'start' });
		e[id] = rect(BAR_X, y, w, 40, { tone, fill: 0.5, width: 1.5 });
		e[`${id}V`] = text(BAR_X + w + 12, y + 20, `${kg.toFixed(1)} kg`, {
			size: 17,
			anchor: 'start'
		});
	});
	e.per = text(400, 360, 'every 1 kg of sulfur: 2.0 kg $\\ce{SO2}$, up to 3.1 kg $\\ce{H2SO4}$', {
		size: 17,
		tone: 'muted',
		bold: false
	});
	e.day = text(
		400,
		405,
		`a big power station, about 10 000 t of coal a day: about ${Math.round(g * 10)} t of $\\ce{SO2}$ a day`,
		{ size: 16, tone: 'accent', w: 740 }
	);
	return {
		scene: { entities: e },
		metrics: { s: `${s} kg`, so2: `${g.toFixed(1)} kg`, acid: `up to ${a.toFixed(1)} kg` }
	};
}

// ── Step 6: the scrubber ────────────────────────────────────────────────────
function scrubber(): Entities {
	return {
		eq: text(400, 45, '$\\ce{2CaCO3 + 2SO2 + O2 -> 2CaSO4 + 2CO2}$', { size: 21 }),
		cap: text(400, 85, 'limestone + sulfur dioxide + oxygen → gypsum + carbon dioxide', {
			size: 15,
			tone: 'muted',
			bold: false
		}),
		work: panel(
			30,
			120,
			400,
			[
				'623 mol of $\\ce{SO2}$',
				'ratio $\\ce{CaCO3 : SO2}$ = 2 : 2 = 1 : 1',
				'limestone: 623 × 100.1 g = 62.4 kg',
				'gypsum: 623 × 136.2 g = 84.9 kg'
			],
			{ title: 'Trapping 40 kg of SO₂', size: 17, lineH: 44, highlight: 2 }
		),
		gasIn: segment(450, 330, 505, 330, { width: 3, arrow: 'end', tone: 'muted' }),
		box: rect(510, 170, 130, 190, { tone: 'blue', fill: 0.12, width: 2 }),
		boxL: text(575, 150, 'scrubber', { size: 17 }),
		sp1: segment(540, 185, 540, 260, { width: 2, dashed: true, tone: 'blue' }),
		sp2: segment(575, 185, 575, 260, { width: 2, dashed: true, tone: 'blue' }),
		sp3: segment(610, 185, 610, 260, { width: 2, dashed: true, tone: 'blue' }),
		wet: text(575, 300, 'wet limestone', { size: 15, tone: 'blue' }),
		gasOut: segment(640, 200, 690, 200, { width: 3, arrow: 'end', tone: 'result' }),
		stack: rect(695, 110, 32, 250, { tone: 'muted', fill: 0.35, width: 2 }),
		stackL: text(711, 390, 'cleaner gas', { size: 15, tone: 'result' })
	};
}

// ── Step 7: the whole chain ─────────────────────────────────────────────────
function chain(): Entities {
	return {
		...cardRow(
			'c',
			170,
			['1 t of coal, 2 % S', '20 kg S', '40 kg $\\ce{SO2}$', '61 kg $\\ce{H2SO4}$'],
			['× 2 %', '× 64.1 ÷ 32.1', '× 98.1 ÷ 64.1'],
			['given', 'blue', 'blue', 'result']
		),
		scrub: text(400, 300, 'a scrubber: 1 $\\ce{CaCO3}$ traps 1 $\\ce{SO2}$', { size: 20 })
	};
}

const DONE = { s: '20 kg', so2: '40 kg', acid: 'up to 61 kg' };

const study: CaseStudyInput = {
	category: 'planet',
	uses: ['reacting-masses', 'balancing-equations'],
	lesson: {
		id: 'acid-rain',
		title: 'Where acid rain comes from',
		summary:
			'Coal holds a little sulfur. Follow it from 1 tonne of coal up a power-station chimney and down as sulfuric acid in the rain, and see how much a scrubber can stop.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 's', label: 'Sulfur' },
			{ key: 'so2', label: 'Sulfur dioxide' },
			{ key: 'acid', label: 'Sulfuric acid' }
		],
		steps: [
			{
				short: 'Smoke to rain',
				chapter: 'problem',
				title: 'How much acid can 1 tonne of coal make?',
				body: [
					'A coal power station burns its fuel in air. Coal holds a little sulfur: say <b>2 %</b> of its mass (a typical figure; much Indian coal has less, about 0.5 %). The sulfur burns to sulfur dioxide gas, which drifts off and turns into sulfuric acid in the clouds.',
					'From <b>1 tonne</b> of coal, how much sulfur dioxide goes up the chimney, and how much acid can come down in the rain?'
				],
				callout: {
					kind: 'concept',
					text: 'Clean rain is already slightly acidic, about pH 5.6, from dissolved carbon dioxide. Rain more acidic than that is called acid rain; it can reach about pH 4.'
				},
				changes: [
					'+ power station and coal',
					'+ smoke drifting to a rain cloud',
					'+ two unknown masses'
				],
				metrics: { s: '?', so2: '?', acid: '?' },
				scene: { entities: picture() }
			},
			{
				short: 'Two equations',
				chapter: 'technique',
				title: 'From sulfur to sulfuric acid, balanced',
				body: [
					'First the sulfur burns: $\\ce{S + O2 -> SO2}$. One S and two O on each side, so it is already balanced. In the clouds, sulfur dioxide meets more oxygen and water: $\\ce{SO2 + O2 + H2O -> H2SO4}$ has 5 O on the left but only 4 on the right.',
					'Doubling the sulfur dioxide, the water and the acid balances it: $\\ce{2SO2 + O2 + 2H2O -> 2H2SO4}$. Either way, <b>each sulfur atom ends up in one $\\ce{H2SO4}$</b>. And 2 % of 1000 kg of coal is 20 kg of sulfur.'
				],
				callout: {
					kind: 'concept',
					text: 'This is the overall change. In real air it happens in several smaller steps, but the atoms add up to the same thing.'
				},
				changes: [
					'− the picture',
					'+ the two balanced equations',
					'+ atom count',
					'+ 20 kg of sulfur'
				],
				metrics: { s: '20 kg', so2: '?', acid: '?' },
				scene: { entities: equations() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: '20 kg of sulfur burns. How much SO₂?',
				body: [
					'The equation says one sulfur atom makes one sulfur dioxide molecule. The masses in the kit’s periodic table are S = 32.1 and O = 16.0.'
				],
				revealBody: [
					'<b>About 40 kg</b>: twice the mass of the sulfur. Each sulfur atom (32.1) picks up two oxygen atoms (2 × 16.0 = 32.0) from the air, so the gas weighs about twice as much.'
				],
				changes: [
					'− the equations and table',
					'+ sulfur card → ? card',
					'~ (after you answer) 40 kg'
				],
				metrics: { s: '20 kg', so2: '?', acid: '?' },
				predict: {
					question: '20 kg of sulfur burns completely. What mass of sulfur dioxide is made?',
					choices: [
						{
							text: '20 kg: the sulfur only changes form',
							hint: 'Each sulfur atom picks up two oxygen atoms from the air. Their mass is added to the gas.'
						},
						{
							text: 'Less than 20 kg: some burns away',
							hint: 'Burning never destroys atoms. Every sulfur atom is still there, now joined to oxygen.'
						},
						{ text: 'About 40 kg', correct: true },
						{
							text: '64 kg: sulfur dioxide is 64 g/mol',
							hint: '64.1 g is the mass of one mole. You have 20 kg of sulfur, which is not 1 mole: work out the moles first.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { s: '20 kg', so2: '40 kg', acid: '?' }
							}
						: {}
			},
			{
				short: 'Moles to masses',
				chapter: 'derive',
				title: 'Mass → moles → mole ratio → mass',
				body: [
					'Use the three steps from the reacting-masses lesson. 20 kg is 20 000 g, and $20\\,000 \\div 32.1 = 623$ mol of sulfur. The ratio is 1 : 1, so 623 mol of sulfur dioxide: $623 \\times 64.1 = 39\\,900$ g, about <b>40 kg</b>.',
					'Every sulfur atom can end up in one $\\ce{H2SO4}$, so the same 623 mol gives at most $623 \\times 98.1 = 61\\,100$ g: up to <b>61 kg of sulfuric acid</b> from one tonne of coal.'
				],
				callout: {
					kind: 'warn',
					text: 'The chimney gas weighs more than the sulfur that burned: 40 kg from 20 kg. Burning never makes mass vanish; oxygen from the air joins on. That is why the acid weighs three times as much as the sulfur.'
				},
				changes: ['− the guess', '+ two rows of method cards', '+ 40 kg and 61 kg'],
				metrics: DONE,
				scene: { entities: method() }
			},
			{
				short: 'Cleaner coal',
				chapter: 'explore',
				title: 'Drag the sulfur in the coal',
				body: [
					'Drag the sulfur content of the coal. The masses of sulfur dioxide and acid follow it exactly: half the sulfur, half the gas.',
					'A large coal power station burns about <b>10 000 tonnes</b> of coal a day, so even low-sulfur coal sends many tonnes of sulfur dioxide up its chimney every day.'
				],
				changes: ['− the method cards', '+ sulfur slider', '+ three mass bars'],
				metrics: sulfur(2).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'pct', label: 'Sulfur in the coal (%)', min: 0.5, max: 3, step: 0.5, value: 2 }
					]
				},
				scene: sulfur(2).scene,
				live: (vars) => {
					const p = Math.round(Number(vars.pct) * 2) / 2;
					return sulfur(Math.min(3, Math.max(0.5, p)));
				}
			},
			{
				short: 'Scrubbing the smoke',
				chapter: 'insight',
				title: 'Limestone traps sulfur dioxide',
				body: [
					'Power stations can trap sulfur dioxide before it leaves. In a <b>scrubber</b>, the smoke passes through a spray of wet, powdered limestone (calcium carbonate).',
					'The balanced equation shows one $\\ce{CaCO3}$ for every $\\ce{SO2}$. Trapping 40 kg of sulfur dioxide takes about <b>62 kg of limestone</b> and makes about 85 kg of gypsum, which can be used in plaster and cement.'
				],
				callout: {
					kind: 'insight',
					text: 'Many countries now limit the sulfur dioxide from coal power stations. Scrubbers like this one are the main way they meet the limit.'
				},
				changes: [
					'− the slider and bars',
					'+ the scrubber equation',
					'+ limestone and gypsum masses'
				],
				metrics: DONE,
				scene: { entities: scrubber() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Sulfur in coal burns to sulfur dioxide: $\\ce{S + O2 -> SO2}$.</li><li>In the clouds it becomes sulfuric acid: $\\ce{2SO2 + O2 + 2H2O -> 2H2SO4}$, balanced with whole molecules.</li><li>Mass → moles → mole ratio → mass: 20 kg of sulfur gives 40 kg of sulfur dioxide and up to 61 kg of sulfuric acid.</li><li>Products weigh more than the sulfur, because oxygen (and water) join on.</li><li>A limestone scrubber traps one $\\ce{SO2}$ for every $\\ce{CaCO3}$.</li><li>Chemistry used: reacting masses; balancing equations.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Low-sulfur coal and scrubbers have cut acid rain sharply in Europe and North America since the 1980s.'
				},
				changes: ['− the scrubber', '+ the whole chain on cards'],
				metrics: DONE,
				scene: { entities: chain() }
			}
		]
	}
};

export default study;
