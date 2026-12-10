import type { Entity, Tone } from '@dfs/engine';
import { burner, glass, molecule } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: bond energy. Molecules are chem-2d; the H–H molecule is one
 * two-atom spec whose positions and bond order change, so the atoms slide
 * apart. Energy ladders are math-2d segments and text, to scale at
 * 0.08 units per kJ/mol (step 3 uses 0.5 units per kJ/mol). The
 * myth-vs-reality cards on step 7 are rects and text.
 *
 * Numbers (python3; the same average bond enthalpies as the bond-enthalpy
 * lesson): H–H 436. CH₄ + 2O₂ → CO₂ + 2H₂O: broken 4 × 410 + 2 × 496 =
 * 1640 + 992 = 2632; formed 2 × 805 + 4 × 460 = 1610 + 1840 = 3450;
 * ΔH = 2632 − 3450 = −818 kJ/mol (measured −802 with steam, −890 with
 * liquid water). 890 ÷ 16.0 = 55.6 ≈ 56 kJ/g. Kettle: 1 kg of water
 * 20 → 100 °C: 4.18 × 1000 × 80 = 334 400 J = 334 kJ; 334 ÷ 55.6 = 6.0 g.
 */

type Entities = Record<string, Entity>;

function tag(id: string, x: number, y: number, w: number, words: string, tone: Tone = 'error') {
	return {
		[id]: rect(x, y, w, 34, { tone, fill: 0.12, width: 1.5 }),
		[`${id}T`]: text(x + w / 2, y + 17, words, { size: 16, tone, w: w - 10 })
	};
}

const SMALL = { mode: 'ball' as const, r: 14, spread: 0.7 };

// ── Step 1: a gas flame ─────────────────────────────────────────────────────
function flame(): Entities {
	return {
		...tag('myth', 200, 24, 560, 'common idea: energy comes out when bonds break'),
		gas: burner('bunsen', 100, 400, { flame: 1, air: true, label: 'methane flame' }),
		ch4: molecule(260, 140, 'methane', SMALL),
		plus1: text(350, 140, '+', { size: 28 }),
		o2a: molecule(430, 140, 'oxygen', SMALL),
		o2b: molecule(540, 140, 'oxygen', SMALL),
		down: segment(450, 195, 450, 250, { arrow: 'end', width: 3, tone: 'accent' }),
		co2: molecule(290, 310, 'carbon-dioxide', SMALL),
		plus2: text(410, 310, '+', { size: 28 }),
		h2oa: molecule(500, 310, 'water', SMALL),
		h2ob: molecule(630, 310, 'water', SMALL),
		heat: text(640, 215, 'heat out', { size: 20, tone: 'error' }),
		ask: text(460, 405, 'Where does the heat come from?', { size: 20, tone: 'unknown', w: 500 })
	};
}

// ── Steps 2 and 3: one H–H bond ─────────────────────────────────────────────
const hh = (apart: boolean) => ({
	els: ['H', 'H'],
	xy: apart ? [-90, 0, 90, 0] : [-30, 0, 30, 0],
	bonds: [0, 1, apart ? 0 : 1]
});

function breakMake(): Entities {
	return {
		h2: molecule(170, 230, hh(false), { r: 40 }),
		h2L: text(170, 290, 'joined: H–H', { size: 18 }),
		hApart: molecule(600, 230, hh(true), { r: 40 }),
		hApartL: text(600, 290, 'apart: H + H', { size: 18 }),
		inA: segment(270, 170, 470, 170, { arrow: 'end', width: 3, tone: 'error' }),
		inL: text(370, 140, 'break: 436 kJ/mol in', { size: 18, tone: 'error' }),
		outA: segment(470, 340, 270, 340, { arrow: 'end', width: 3, tone: 'result' }),
		outL: text(370, 370, 'form: 436 kJ/mol out', { size: 18, tone: 'result' }),
		rule: text(400, 420, 'breaking costs energy; making gives it back', { size: 19, w: 600 })
	};
}

const LAD_X = 470;
const LOW = 360;
const HIGH = LOW - 436 * 0.5;
function ladder(state: string) {
	const apart = state === 'apart';
	return {
		scene: {
			entities: {
				h2: molecule(200, apart ? 200 : 300, hh(apart), { r: 40 }),
				h2L: text(200, 400, apart ? 'pulled apart: H + H' : 'joined: H–H', { size: 18 }),
				top: segment(LAD_X, HIGH, LAD_X + 130, HIGH, { width: 3 }),
				topL: text(LAD_X + 140, HIGH, 'H + H apart', { size: 17, anchor: 'start' }),
				bot: segment(LAD_X, LOW, LAD_X + 130, LOW, { width: 3 }),
				botL: text(LAD_X + 140, LOW, 'H–H joined', { size: 17, anchor: 'start' }),
				gap: segment(LAD_X + 65, LOW - 4, LAD_X + 65, HIGH + 4, {
					...(apart ? { arrow: 'end' as const } : {}),
					width: 3,
					tone: apart ? 'error' : 'muted',
					dashed: !apart
				}),
				gapL: text(LAD_X - 10, (LOW + HIGH) / 2, apart ? '436 kJ/mol put in' : '436 kJ/mol', {
					size: 17,
					anchor: 'end',
					tone: apart ? 'error' : 'muted'
				}),
				now: counter(LAD_X + 65, apart ? HIGH : LOW, { r: 9, tone: 'accent' }),
				eT: text(LAD_X + 65, 100, 'energy', { size: 16, tone: 'muted' }),
				hint: text(200, 90, apart ? 'apart: higher energy' : 'joined: lower energy', {
					size: 18,
					tone: apart ? 'error' : 'result'
				})
			}
		}
	};
}

// ── Steps 4 and 5: burning methane, bond by bond ────────────────────────────
const K = 0.08;
const BASE = 330;
const ATOMS = BASE - 2632 * K;
const PROD = ATOMS + 3450 * K;
function methaneLadder(formed: boolean): Entities {
	const e: Entities = {
		base: segment(470, BASE, 620, BASE, { width: 3 }),
		baseL: text(630, BASE, '$\\ce{CH4 + 2O2}$', { size: 17, anchor: 'start' }),
		atoms: segment(470, ATOMS, 620, ATOMS, { width: 3 }),
		atomsL: text(630, ATOMS, 'all atoms apart', { size: 17, anchor: 'start' }),
		up: segment(505, BASE - 4, 505, ATOMS + 4, { arrow: 'end', width: 3, tone: 'error' }),
		upL: text(515, (BASE + ATOMS) / 2, '2632 in', { size: 17, anchor: 'start', tone: 'error' })
	};
	if (formed) {
		e.prod = segment(470, PROD, 620, PROD, { width: 3, tone: 'result' });
		e.prodL = text(630, PROD, '$\\ce{CO2 + 2H2O}$', { size: 17, anchor: 'start', tone: 'result' });
		e.dn = segment(600, ATOMS + 4, 600, PROD - 4, { arrow: 'end', width: 3, tone: 'result' });
		e.dnL = text(610, 290, '3450 out', { size: 17, anchor: 'start', tone: 'result' });
	}
	return e;
}

function broken(): Entities {
	return {
		ch4: molecule(90, 110, 'methane', SMALL),
		plus1: text(165, 110, '+', { size: 26 }),
		o2a: molecule(225, 110, 'oxygen', SMALL),
		o2b: molecule(320, 110, 'oxygen', SMALL),
		work: panel(
			30,
			200,
			380,
			['4 C–H: $4 \\times 410 = 1640$', '2 O=O: $2 \\times 496 = 992$', 'total in: 2632 kJ'],
			{ title: 'Bonds broken (kJ/mol)', size: 17, highlight: 2 }
		),
		...methaneLadder(false)
	};
}

function formedAll(): Entities {
	return {
		work: panel(
			30,
			50,
			380,
			[
				'broken: 2632 kJ in',
				'2 C=O: $2 \\times 805 = 1610$',
				'4 O–H: $4 \\times 460 = 1840$',
				'formed: 3450 kJ out',
				'net: $2632 - 3450 = -818$ kJ'
			],
			{ title: 'Bonds formed (kJ/mol)', size: 17, highlight: 4 }
		),
		net: text(220, 330, 'more out than in: exothermic', { size: 18, tone: 'result', w: 380 }),
		...methaneLadder(true)
	};
}

// ── Step 6: boil a kettle ───────────────────────────────────────────────────
function kettle(): Entities {
	return {
		gas: burner('bunsen', 130, 420, { flame: 0.7, air: true }),
		pot: glass('beaker', 130, 250, { fill: 0.7, liquid: 'blue', label: '' }),
		potL: text(130, 90, '1 kg of water', { size: 17 }),
		work: panel(
			280,
			60,
			490,
			[
				'methane: 890 kJ per mol (16.0 g)',
				'$890 \\div 16.0 \\approx 56$ kJ per gram',
				'1 kg of water, 20 → 100 °C:',
				'$4.18 \\times 1000 \\times 80 = 334$ kJ',
				'$334 \\div 56 \\approx 6$ g of methane'
			],
			{ title: 'Heat from new bonds', size: 17, highlight: 4 }
		),
		note: text(525, 330, 'if no heat were lost; real stoves need more', {
			size: 16,
			tone: 'muted',
			w: 480
		})
	};
}

// ── Step 7: myth against reality ────────────────────────────────────────────
function cards(): Entities {
	return {
		mythC: rect(40, 60, 340, 300, { tone: 'error', fill: 0.06, width: 2 }),
		mythT: text(210, 90, 'common idea', { size: 18, tone: 'error' }),
		mythM: molecule(210, 170, hh(true), { r: 36, spread: 0.6 }),
		mythS: text(210, 240, 'bond breaks → energy out', { size: 18, tone: 'error', w: 320 }),
		mythX: segment(70, 300, 350, 300, { width: 3, tone: 'error' }),
		mythW: text(210, 330, 'wrong', { size: 18, tone: 'error' }),
		realC: rect(420, 60, 340, 300, { tone: 'result', fill: 0.06, width: 2 }),
		realT: text(590, 90, 'what happens', { size: 18, tone: 'result' }),
		realM: molecule(590, 170, hh(false), { r: 36 }),
		realS: text(590, 240, 'break: energy in', { size: 18, tone: 'error' }),
		realS2: text(590, 275, 'form: energy out', { size: 18, tone: 'result' }),
		realS3: text(590, 320, 'net = in − out', { size: 18 }),
		fuel: text(400, 405, 'the energy belongs to fuel + oxygen together', { size: 18, w: 640 })
	};
}

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['exothermic-and-endothermic', 'combustion', 'bond-enthalpy'],
	lesson: {
		id: 'bond-energy',
		title: 'Bond energy: breaking bonds never releases energy',
		summary:
			'Fuel and food are said to have energy “stored in their bonds” that comes out when the bonds break. It is the other way round: breaking a bond always costs energy.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say that breaking a bond takes energy and making one gives it out', step: 2 },
			{ text: 'Count the bonds broken and formed when methane burns', step: 5 },
			{ text: 'Explain why burning a fuel gives out heat overall', step: 5 },
			{ text: 'Turn the energy of a fuel into a real-world amount', step: 6 }
		],
		metrics: [],
		steps: [
			{
				short: 'A gas flame',
				chapter: 'problem',
				title: 'Where does a flame’s energy come from?',
				body: [
					'A gas stove burns methane: $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$. It gives out a lot of heat.',
					'You may have heard that fuel and food have energy “stored in their bonds”, which comes out when the bonds break. It sounds right. Let’s check it with a single bond.'
				],
				changes: ['+ a methane flame', '+ the reaction', '+ the common idea'],
				scene: { entities: flame() }
			},
			{
				short: 'Breaking costs',
				chapter: 'insight',
				title: 'What actually happens to a bond',
				body: [
					'<b>Breaking a bond always takes energy in; energy comes out only when new bonds form.</b>',
					'A bond holds two atoms together. To pull them apart you must put work in, like pulling two magnets apart. When atoms snap together into a bond, the same amount comes back out. For H–H it is 436 kJ per mole of bonds.'
				],
				callout: {
					kind: 'insight',
					text: 'A bond is a lower-energy arrangement than the separate atoms. That is what makes it a bond.'
				},
				changes: [
					'− the flame and the reaction',
					'+ a hydrogen molecule, joined and apart',
					'+ energy in and out'
				],
				scene: { entities: breakMake() }
			},
			{
				short: 'Pull it apart',
				chapter: 'explore',
				title: 'Climb the energy ladder',
				body: [
					'Switch between joined and apart. The joined molecule sits <b>lower</b> on the energy ladder. Pulling the atoms apart lifts them up by 436 kJ/mol, energy you have to supply (as heat or light, for example).',
					'Let them snap back together and they drop down again, giving the 436 kJ/mol out. Bonds are not batteries that release energy when they break.'
				],
				changes: ['− the two pictures', '+ toggle: joined or apart', '+ an energy ladder'],
				interact: {
					kind: 'toggle',
					key: 'state',
					label: 'The molecule',
					value: 'joined',
					options: [
						{ value: 'joined', label: 'joined' },
						{ value: 'apart', label: 'apart' }
					]
				},
				scene: ladder('joined').scene,
				live: (v) => ladder(String(v.state) === 'apart' ? 'apart' : 'joined')
			},
			{
				short: 'Bonds broken',
				chapter: 'derive',
				title: 'Burning methane, part 1: pay to break',
				body: [
					'To burn one mole of methane, picture first breaking every bond: four C–H bonds and two O=O bonds. Using average bond enthalpies (data-book values), that costs $1640 + 992 = $ <b>2632 kJ</b>.',
					'Real flames don’t pull every atom apart first, but energy is the same whichever way you go, so this bookkeeping gives the right total.'
				],
				changes: ['− the hydrogen molecule', '+ the bonds broken', '+ the climb up: 2632 kJ in'],
				scene: { entities: broken() }
			},
			{
				short: 'Bonds formed',
				chapter: 'derive',
				title: 'Part 2: new bonds pay back more',
				body: [
					'Now the atoms join as carbon dioxide and water: two C=O bonds and four O–H bonds. Forming them gives out $1610 + 1840 = $ <b>3450 kJ</b>.',
					'In minus out: $2632 - 3450 = -818$ kJ/mol. The new bonds are <b>stronger in total</b> than the old ones, so more energy comes out than went in. (Measured, with the water as steam: −802 kJ/mol; average bond values are only approximate.)'
				],
				callout: {
					kind: 'insight',
					text: 'A fuel gives out heat because the products’ bonds are stronger in total than the bonds of the fuel and oxygen. The weak link is O=O: 496 kJ/mol, against 805 kJ/mol for each C=O in carbon dioxide.'
				},
				changes: ['− the molecules', '+ the bonds formed', '+ the drop down: 3450 kJ out'],
				scene: { entities: formedAll() }
			},
			{
				short: 'Boil a kettle',
				chapter: 'explore',
				title: 'Where you meet it: heating water on a gas stove',
				body: [
					'Measured with the water ending up liquid, burning methane gives out <b>890 kJ per mole</b>, or about 56 kJ for every gram of methane.',
					'Heating 1 kg of water from 20 °C to 100 °C needs $4.18 \\times 1000 \\times 80$ J = 334 kJ. That is only about 6 g of methane, if no heat were lost. Every bit of that heat comes from new C=O and O–H bonds forming.'
				],
				changes: ['− the energy ladder', '+ a pan of water on a flame', '+ the heat sum'],
				scene: { entities: kettle() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What “energy in bonds” does not mean',
				body: [
					'No chemical bond gives out energy as it breaks. A reaction gives out energy only if the bonds it forms are stronger, in total, than the bonds it breaks.',
					'So the energy of a fuel is not inside the fuel alone: it belongs to <b>the fuel and the oxygen together</b>. Methane sealed in a cylinder with no oxygen gives out no heat.'
				],
				callout: {
					kind: 'warn',
					text: '“Energy stored in bonds” and “high-energy bonds” (said of ATP in your cells) are shorthand. When ATP reacts with water, energy comes out because the products, with their new bonds and the water around them, are more stable overall, not because a bond breaking releases energy.'
				},
				changes: ['− the kettle', '+ the common idea, crossed out', '+ what really happens'],
				scene: { entities: cards() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Breaking a bond <b>always takes energy in</b>; forming a bond gives energy out.</li><li>Burning methane: 2632 kJ in to break bonds, 3450 kJ out to form new ones: −818 kJ/mol from average values.</li><li>A fuel gives out heat because the products’ bonds are stronger in total.</li><li>The energy belongs to the fuel and the oxygen together, not to the fuel’s bonds alone.</li></ul>'
				],
				changes: ['− the cards', '+ the methane ladder again'],
				scene: { entities: formedAll() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'When the bond between two atoms breaks, energy is…',
				choices: [
					{ text: 'released, as heat or light' },
					{ text: 'taken in: breaking a bond always costs energy', correct: true },
					{ text: 'neither taken in nor released' }
				],
				explain:
					'Bonded atoms are lower in energy than separate ones, so pulling them apart always needs energy put in.'
			},
			{
				kind: 'choice',
				question: 'Burning methane gives out heat overall because…',
				choices: [
					{ text: 'its C–H bonds release energy as they break' },
					{ text: 'the oxygen is already hot' },
					{
						text: 'the bonds formed in carbon dioxide and water are stronger in total than the bonds broken',
						correct: true
					}
				],
				explain:
					'Breaking bonds costs 2632 kJ/mol, forming the new ones gives back 3450 kJ/mol, so more comes out than goes in.'
			},
			{
				kind: 'choice',
				question:
					'A reaction breaks bonds worth 1000 kJ and forms bonds worth 800 kJ. What is it overall?',
				choices: [
					{ text: 'Endothermic: it takes in 200 kJ', correct: true },
					{ text: 'Exothermic: it gives out 200 kJ' },
					{ text: 'Exothermic: it gives out 1800 kJ' }
				],
				explain:
					'1000 kJ goes in to break bonds and only 800 kJ comes back out, so overall it takes in 200 kJ.'
			}
		]
	}
};

export default idea;
