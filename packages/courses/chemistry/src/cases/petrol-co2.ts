import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/petrol-co2.md
 * Octane is a kit `molecule` in letters mode (flat displayed formula, 8 C and
 * 18 H). The exhaust cloud is three `circle`s; masses are drawn as `rect`
 * bars to scale (bars keep their ids so they grow on the reveal and slider).
 *
 * Numbers (python3, kit masses C 12.0, H 1.0, O 16.0): C8H18 114, CO2 44,
 * O2 32, H2O 18. 2C8H18 + 25O2 → 16CO2 + 18H2O (C 16, H 36, O 50 each side).
 * 1 L = 740 g (typical density 0.74 kg/L) → 740 / 114 = 6.491 mol →
 * × 8 = 51.93 mol CO2 → × 44 = 2285 g = 2.28 kg; O2 6.491 × 12.5 × 32 =
 * 2596 g = 2.60 kg; H2O 6.491 × 9 × 18 = 1052 g = 1.05 kg; in 0.74 + 2.60 =
 * 3.34 = 2.28 + 1.05 out. Carbon 6.491 × 96 = 623 g (84.2 %), oxygen in the
 * CO2 2285 − 623 = 1662 g; 32/44 = 73 %. Density 0.72–0.77 → 2.22–2.38 kg.
 * 15 km per litre → 2285 / 15 = 152 g per km; 35 L → 80.0 kg.
 */

type Entities = Record<string, Entity>;

const PETROL = '#e8c547';
/** kg of each substance per litre of petrol. */
const PER_L = { petrol: 0.74, o2: 2.5965, co2: 2.2849, h2o: 1.0516 };

// ── Octane, flat displayed formula ──────────────────────────────────────────
function octane(): MoleculeSpec {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	for (let i = 0; i < 8; i++) {
		els.push('C');
		xy.push(i * 44, 0);
		if (i > 0) bonds.push(i - 1, i, 1);
	}
	for (let i = 0; i < 8; i++) {
		els.push('H', 'H');
		xy.push(i * 44, -36, i * 44, 36);
		bonds.push(i, els.length - 2, 1, i, els.length - 1, 1);
	}
	els.push('H', 'H');
	xy.push(-40, 0, 7 * 44 + 40, 0);
	bonds.push(0, els.length - 2, 1, 7, els.length - 1, 1);
	return { els, xy, bonds };
}

// ── Step 1: the question ────────────────────────────────────────────────────
function question(): Entities {
	return {
		bottle: glass('jar', 170, 330, {
			w: 110,
			h: 180,
			fill: 0.8,
			liquid: PETROL,
			liquidAlpha: 0.55,
			text: '1 L',
			label: '1 litre of petrol'
		}),
		mass: text(170, 390, 'about 0.74 kg', { size: 16, bold: false, w: 160 }),
		arrow: segment(250, 240, 470, 240, { arrow: 'end', width: 3, tone: 'accent' }),
		arrowL: text(360, 210, 'burns in an engine', { size: 16, w: 200 }),
		c0: circle(560, 235, 34, { tone: 'muted', filled: true }),
		c1: circle(622, 218, 40, { tone: 'muted', filled: true }),
		c2: circle(684, 238, 34, { tone: 'muted', filled: true }),
		cloudL: text(622, 305, '$\\ce{CO2}$ from the exhaust', { size: 16, w: 240 }),
		unknown: text(622, 355, '? kg', { size: 34, tone: 'unknown', w: 160 }),
		q: text(400, 55, 'How much carbon dioxide from 1 litre of petrol?', {
			size: 21,
			tone: 'unknown',
			w: 740
		})
	};
}

// ── Step 2: octane and its equation ─────────────────────────────────────────
function model(): Entities {
	return {
		cap: text(400, 50, 'octane, $\\ce{C8H18}$: a model for petrol', { size: 18, w: 420 }),
		oct: molecule(246, 140, octane(), { mode: 'letters' }),
		eq: text(400, 240, '$\\ce{2C8H18 + 25O2 -> 16CO2 + 18H2O}$', { size: 24, w: 600 }),
		count: table(
			160,
			285,
			[
				['', 'C', 'H', 'O'],
				['left', '16', '36', '$25 \\times 2 = 50$'],
				['right', '16', '36', '$32 + 18 = 50$']
			],
			{ colW: [110, 80, 80, 210], rowH: 36, size: 16 }
		)
	};
}

// ── Steps 3 and 6: mass bars ────────────────────────────────────────────────
const BX = 230;

function bars(petrolKg: number, co2Kg: number | null, scale: number, y0: number): Entities {
	const pw = petrolKg * scale;
	const cw = (co2Kg ?? 0) * scale;
	const out: Entities = {
		pL: text(215, y0 + 18, 'petrol', { size: 17, anchor: 'end', w: 120 }),
		pBar: rect(BX, y0, Math.max(2, pw), 36, { tone: 'given', fill: 0.7, width: 1 }),
		pV: text(BX + pw + 12, y0 + 18, `${petrolKg.toFixed(petrolKg < 10 ? 2 : 1)} kg`, {
			size: 16,
			anchor: 'start',
			w: 90
		}),
		cL: text(215, y0 + 98, '$\\ce{CO2}$', { size: 17, anchor: 'end', w: 120 }),
		cBar: rect(BX, y0 + 80, Math.max(2, cw), 36, {
			tone: 'accent',
			fill: 0.7,
			width: 1,
			alpha: co2Kg === null ? 0 : 1
		})
	};
	out.cV =
		co2Kg === null
			? text(BX + 10, y0 + 98, '? kg', { size: 20, anchor: 'start', tone: 'unknown', w: 90 })
			: text(BX + cw + 12, y0 + 98, `${co2Kg.toFixed(co2Kg < 10 ? 2 : 1)} kg`, {
					size: 16,
					anchor: 'start',
					tone: 'result',
					w: 90
				});
	return out;
}

function guess(revealed: boolean): Entities {
	const out: Entities = {
		top: text(400, 80, '1 litre of petrol burns completely', { size: 20, w: 500 }),
		...bars(PER_L.petrol, revealed ? PER_L.co2 : null, 200, 150)
	};
	if (revealed)
		out.note = text(400, 340, 'about three times the mass of the petrol', {
			size: 18,
			tone: 'result',
			w: 500
		});
	return out;
}

// ── Step 4: the three steps ─────────────────────────────────────────────────
function working(): Entities {
	return {
		work: panel(
			40,
			40,
			720,
			[
				'$M(\\ce{C8H18}) = 8 \\times 12.0 + 18 \\times 1.0 = 114$ g/mol',
				'1. mass → moles: $740 \\div 114 = 6.49$ mol of octane',
				'2. mole ratio 2 : 16 = 1 : 8: $6.49 \\times 8 = 51.9$ mol of $\\ce{CO2}$',
				'3. moles → mass: $51.9 \\times 44 = 2285$ g',
				'$M(\\ce{CO2}) = 12.0 + 2 \\times 16.0 = 44$ g/mol'
			],
			{ title: 'One litre: 740 g of octane', size: 18, highlight: 3 }
		),
		eq: text(400, 300, '$\\ce{2C8H18 + 25O2 -> 16CO2 + 18H2O}$', { size: 22, w: 600 }),
		r1: text(400, 350, '1 litre of petrol → 2.28 kg of carbon dioxide', {
			size: 20,
			tone: 'result',
			w: 600
		}),
		r2: text(400, 395, 'carbon calculators use about 2.3 kg per litre', {
			size: 16,
			tone: 'muted',
			w: 500
		})
	};
}

// ── Step 5: mass in, mass out ───────────────────────────────────────────────
const MX = 150;
const MS = 180;

function balanceSheet(): Entities {
	const p = PER_L.petrol * MS;
	const o = PER_L.o2 * MS;
	const c = PER_L.co2 * MS;
	const w = PER_L.h2o * MS;
	const carbon = 0.623 * MS;
	return {
		inT: text(450, 92, 'in: 0.74 + 2.60 = 3.34 kg', { size: 17, w: 400 }),
		inL: text(130, 145, 'in', { size: 18, anchor: 'end', w: 60 }),
		pBar: rect(MX, 120, p, 50, { tone: 'given', fill: 0.7, width: 1 }),
		oBar: rect(MX + p, 120, o, 50, { tone: 'blue', fill: 0.35, width: 1 }),
		pT: text(MX + p / 2, 145, 'petrol 0.74', { size: 15, w: 120 }),
		oT: text(MX + p + o / 2, 145, 'oxygen from the air 2.60', { size: 15, w: 260 }),
		outT: text(450, 222, 'out: 2.28 + 1.05 = 3.34 kg', { size: 17, w: 400 }),
		outL: text(130, 275, 'out', { size: 18, anchor: 'end', w: 60 }),
		cBar: rect(MX, 250, c, 50, { tone: 'accent', fill: 0.6, width: 1 }),
		wBar: rect(MX + c, 250, w, 50, { tone: 'teal', fill: 0.35, width: 1 }),
		cT: text(MX + c / 2, 275, 'carbon dioxide 2.28', { size: 15, w: 220 }),
		wT: text(MX + c + w / 2, 275, 'water 1.05', { size: 15, w: 120 }),
		kBar: rect(MX, 330, carbon, 30, { tone: 'muted', fill: 0.5, width: 1 }),
		xBar: rect(MX + carbon, 330, c - carbon, 30, { tone: 'blue', fill: 0.35, width: 1 }),
		kT: text(MX + carbon / 2, 385, 'C 0.62', { size: 15, w: 80 }),
		xT: text(MX + carbon + (c - carbon) / 2, 385, 'O from the air 1.66', { size: 15, w: 200 }),
		inside: text(660, 345, 'inside the $\\ce{CO2}$', { size: 16, w: 180 })
	};
}

// ── Step 6: drag the litres ─────────────────────────────────────────────────
function litres(raw: number) {
	const L = Math.round(Math.max(1, Math.min(40, raw)));
	const m = PER_L.petrol * L;
	const o = PER_L.o2 * L;
	const c = PER_L.co2 * L;
	const ctx =
		L <= 6
			? 'a scooter’s tank holds about 5 litres'
			: L >= 30
				? 'a small car’s tank holds about 35 litres'
				: 'every litre adds another 2.28 kg of carbon dioxide';
	const f = (v: number) => v.toFixed(v < 10 ? 2 : 1);
	return {
		scene: {
			entities: {
				facts: panel(
					40,
					30,
					720,
					[
						`petrol burned: ${L} L = ${f(m)} kg`,
						`oxygen taken from the air: ${f(o)} kg`,
						`carbon dioxide made: ${f(c)} kg`
					],
					{ title: 'Burning petrol', size: 18, highlight: 2 }
				),
				ctx: text(400, 210, ctx, { size: 16, tone: 'muted', w: 520 }),
				...bars(m, c, 5, 250)
			}
		},
		metrics: { petrol: `${f(m)} kg`, o2: `${f(o)} kg`, co2: `${f(c)} kg` }
	};
}

const START = { petrol: '0.74 kg', o2: '?', co2: '?' };
const DONE = { petrol: '0.74 kg', o2: '2.60 kg', co2: '2.28 kg' };

const study: CaseStudyInput = {
	category: 'planet',
	uses: ['reacting-masses', 'combustion'],
	lesson: {
		id: 'petrol-co2',
		title: 'A litre of petrol makes 2.3 kg of CO₂',
		summary:
			'A litre of petrol weighs 0.74 kg, yet burning it puts about 2.3 kg of carbon dioxide into the air. Work it out from the equation, and find where the extra mass comes from.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'petrol', label: 'Petrol' },
			{ key: 'o2', label: 'Oxygen used' },
			{ key: 'co2', label: 'CO₂ made' }
		],
		steps: [
			{
				short: 'A litre of petrol',
				chapter: 'problem',
				title: 'How much carbon dioxide does 1 litre of petrol make?',
				body: [
					'A scooter or car burns petrol in its engine, and carbon dioxide, $\\ce{CO2}$, comes out of the exhaust pipe. One litre of petrol has a mass of about <b>0.74 kg</b> (a typical value).',
					'What mass of carbon dioxide does that one litre make when it burns?'
				],
				callout: {
					kind: 'concept',
					text: 'Petrol is lighter than water: a litre of water is 1 kg, a litre of petrol only about 0.74 kg. That is why spilt petrol floats on a puddle.'
				},
				changes: ['+ a litre of petrol', '+ the engine', '+ ? kg of carbon dioxide'],
				metrics: START,
				scene: { entities: question() }
			},
			{
				short: 'Petrol as octane',
				chapter: 'insight',
				title: 'Model petrol as octane, then balance the burning',
				body: [
					'Petrol is a mixture of many hydrocarbons, compounds of only carbon and hydrogen. Chemists often model it as one of them, <b>octane</b>, $\\ce{C8H18}$. About 84 % of its mass is carbon, close to real petrol (about 85 to 87 %).',
					'Burned in plenty of air (complete combustion), every carbon atom ends up in carbon dioxide and every hydrogen atom in water: $\\ce{2C8H18 + 25O2 -> 16CO2 + 18H2O}$. Count: 16 C, 36 H and 50 O on each side.'
				],
				callout: {
					kind: 'tip',
					text: 'Balance carbon first, then hydrogen, then oxygen. One octane needs 12.5 $\\ce{O2}$, so double everything to get whole numbers.'
				},
				changes: [
					'− bottle and engine',
					'+ octane molecule',
					'+ balanced equation',
					'+ atom count'
				],
				metrics: START,
				scene: { entities: model() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: '0.74 kg of petrol burns. How much CO₂?',
				body: [
					'Make a guess before you work it out. Think about where every atom in the carbon dioxide comes from.'
				],
				revealBody: [
					'<b>About 2.3 kg</b>, three times the mass of the petrol. Each carbon atom (12) picks up two oxygen atoms ($2 \\times 16 = 32$) from the air, so the gas weighs far more than the fuel.'
				],
				changes: [
					'− the equation',
					'+ petrol and carbon dioxide masses',
					'~ (after you answer) the carbon dioxide bar'
				],
				metrics: START,
				predict: {
					question:
						'1 litre of petrol (0.74 kg) burns completely. What mass of carbon dioxide comes out?',
					choices: [
						{
							text: 'Less than 0.74 kg: burning uses the petrol up',
							hint: 'Atoms are never destroyed in burning. Every carbon atom in the petrol is still there, inside a CO₂ molecule.'
						},
						{
							text: 'Exactly 0.74 kg: mass is conserved',
							hint: 'Mass is conserved, but count everything that goes in: oxygen from the air joins the carbon too.'
						},
						{ text: 'About 2.3 kg: more than the petrol itself', correct: true },
						{
							text: 'Almost none: most of it becomes water',
							hint: 'Most of petrol’s mass, about 84 %, is carbon, and all of that carbon leaves as CO₂.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { ...START, co2: '≈ 2.3 kg' }
							}
						: {}
			},
			{
				short: 'Three steps',
				chapter: 'derive',
				title: 'Mass to moles, mole ratio, moles to mass',
				body: [
					'Use the three steps from reacting masses. <b>1.</b> Octane is $8 \\times 12.0 + 18 \\times 1.0 = 114$ g/mol, so 740 g is $740 \\div 114 = 6.49$ mol. <b>2.</b> The equation’s ratio is 2 octane to 16 $\\ce{CO2}$, which is 1 : 8: $6.49 \\times 8 = 51.9$ mol of $\\ce{CO2}$.',
					'<b>3.</b> Carbon dioxide is 44 g/mol: $51.9 \\times 44 = 2285$ g. One litre of petrol makes <b>2.28 kg</b> of carbon dioxide, close to the 2.3 kg that carbon calculators use.'
				],
				callout: {
					kind: 'tip',
					text: 'Real petrol is 0.72 to 0.77 kg per litre, so the answer sits between about 2.2 and 2.4 kg. 0.74 kg is a typical value.'
				},
				changes: ['− the bars', '+ the three steps', '+ molar masses'],
				metrics: { ...START, co2: '2.28 kg' },
				scene: { entities: working() }
			},
			{
				short: 'Where it comes from',
				chapter: 'insight',
				title: 'The extra mass is oxygen from the air',
				body: [
					'Do the same sums for the other substances. 6.49 mol of octane needs $6.49 \\times 12.5 = 81.1$ mol of oxygen, <b>2.60 kg</b>, and makes $6.49 \\times 9 = 58.4$ mol of water, 1.05 kg.',
					'In: $0.74 + 2.60 = 3.34$ kg. Out: $2.28 + 1.05 = 3.34$ kg. Mass is conserved. Of the 2.28 kg of carbon dioxide, only 0.62 kg is carbon from the petrol; <b>1.66 kg is oxygen</b> taken from the air.'
				],
				callout: {
					kind: 'warn',
					text: 'Burning does not make fuel vanish, and carbon dioxide is not “petrol turned into gas”. 32 of every 44 grams of carbon dioxide, about 73 %, is oxygen that came from the air.'
				},
				changes: [
					'− the working',
					'+ mass in and mass out bars',
					'+ carbon and oxygen inside the CO₂'
				],
				metrics: DONE,
				scene: { entities: balanceSheet() }
			},
			{
				short: 'Fill the tank',
				chapter: 'explore',
				title: 'Drag the litres',
				body: [
					'Drag to choose how many litres burn. Every litre makes another 2.28 kg of carbon dioxide and uses 2.60 kg of oxygen from the air.',
					'A small car that goes about 15 km on a litre (a typical value) makes $2285 \\div 15 \\approx$ <b>150 g of carbon dioxide per km</b>. A full 35-litre tank makes about 80 kg, heavier than most adults.'
				],
				changes: ['− the mass sheet', '+ litres slider', '~ bars and masses follow'],
				metrics: litres(5).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'L', label: 'Petrol burned (litres)', min: 1, max: 40, step: 1, value: 5 }
					]
				},
				scene: litres(5).scene,
				live: (v) => litres(Number(v.L))
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Model petrol as octane: $\\ce{2C8H18 + 25O2 -> 16CO2 + 18H2O}$.</li><li>1 litre = 0.74 kg = 6.49 mol of octane → × 8 = 51.9 mol of $\\ce{CO2}$ → × 44 = <b>2.28 kg</b>.</li><li>The carbon dioxide outweighs the petrol because 32 of every 44 g of it is oxygen from the air.</li><li>Mass is conserved: $0.74 + 2.60 = 2.28 + 1.05 = 3.34$ kg.</li><li>Chemistry used: reacting masses; combustion.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The same sum works for any fuel: find the mass of carbon in it, and every 12 g of carbon becomes 44 g of carbon dioxide.'
				},
				changes: ['− slider and bars', '+ the equation and the answer'],
				metrics: DONE,
				scene: {
					entities: {
						eq: text(400, 75, '$\\ce{2C8H18 + 25O2 -> 16CO2 + 18H2O}$', { size: 24, w: 620 }),
						r1: text(400, 165, '0.74 kg → 6.49 mol → × 8 → 51.9 mol → 2.28 kg of $\\ce{CO2}$', {
							size: 19,
							bold: false,
							w: 720
						}),
						r2: text(400, 225, '32 of every 44 g of $\\ce{CO2}$ is oxygen from the air', {
							size: 19,
							bold: false,
							w: 700
						}),
						r3: text(400, 300, '1 litre of petrol → about 2.3 kg of carbon dioxide', {
							size: 22,
							tone: 'result',
							w: 720
						}),
						r4: text(400, 360, 'in $0.74 + 2.60$ = out $2.28 + 1.05$ = 3.34 kg', {
							size: 18,
							bold: false,
							w: 600
						})
					}
				}
			}
		]
	}
};

export default study;
