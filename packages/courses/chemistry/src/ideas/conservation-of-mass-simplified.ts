import type { Entity, Tone } from '@dfs/engine';
import { balance, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import { glass, molecule } from '@dfs/kit-chem-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: conservation of mass. (The id has "-simplified" because the
 * course already has a lesson called conservation-of-mass.)
 *
 * Built from generic shapes: the log (rect + end circle), the ash heap and
 * the flame (polygons), the kitchen scales (rects + text readout) and the
 * gas puffs (counters).
 *
 * Numbers (checked by hand):
 * - CH4 + 2O2 -> CO2 + 2H2O: 16 + 2 × 32 = 80 g; 44 + 2 × 18 = 80 g.
 *   Atoms: 1 C, 4 H, 4 O on each side.
 * - 1 kg of dry wood, taken as roughly 50 % C, 6 % H, 43 % O, 1 % ash:
 *   CO2 = 0.50 × 44/12 = 1.83 kg; water = 0.06 × 18/2 = 0.54 kg;
 *   O needed = 1.83 × 32/44 + 0.54 × 16/18 = 1.33 + 0.48 = 1.81 kg,
 *   minus the wood's own 0.43 kg = 1.38 kg of oxygen from the air.
 *   In: 1.00 + 1.38 = 2.38 kg. Out: 1.83 + 0.54 + 0.01 = 2.38 kg.
 * - Steel wool: iron + oxygen -> iron oxide. Fe3O4: 167.4 -> 231.4 (× 1.38);
 *   Fe2O3: 111.6 -> 159.6 (× 1.43). So fully burned, 1 g -> about 1.4 g.
 * - Petrol: about 0.75 kg per litre, roughly 86 % carbon:
 *   0.75 × 0.86 × 44/12 = 2.4 kg; the usual quoted figure is about 2.3 kg.
 * - Fat: Meerman and Brown, BMJ 2014: of 10 kg of fat, 8.4 kg leaves as CO2
 *   breathed out and 1.6 kg as water.
 * - Mass–energy: methane gives 890 kJ per 80 g of reactants;
 *   890 000 / (3.0e8)^2 = 9.9e-12 kg, about 1 part in 10^10 of 0.080 kg.
 */

type Entities = Record<string, Entity>;

/** A red "common idea" tag. */
function tag(x: number, y: number, label = 'COMMON IDEA'): Entities {
	return {
		tagBox: rect(x, y, 170, 34, { tone: 'error', fill: 0.12, width: 2 }),
		tagText: text(x + 85, y + 17, label, { size: 16, tone: 'error' })
	};
}

/** A log lying on its side, from x to x + w, centred on y. */
function log(id: string, x: number, y: number, w: number, h = 70): Entities {
	return {
		[`${id}Body`]: rect(x, y - h / 2, w, h, { tone: 'accent', fill: 0.45, width: 2 }),
		[`${id}End`]: circle(x + w, y, h / 2, { tone: 'accent', filled: true })
	};
}

/** A small heap of grey ash centred on x with its base on y. */
function ash(id: string, x: number, y: number, w: number): Entities {
	const h = w * 0.35;
	return {
		[id]: polygon(
			[x - w / 2, y, x - w / 4, y - h * 0.8, x, y - h, x + w / 4, y - h * 0.8, x + w / 2, y],
			{
				tone: 'muted',
				fill: 0.6
			}
		)
	};
}

/** A flame centred on x with its base on y; `s` scales it (0 hides it). */
function flame(id: string, x: number, y: number, s: number): Entities {
	const k = Math.max(0.001, s);
	return {
		[id]: polygon(
			[
				x - 22 * k,
				y,
				x - 14 * k,
				y - 34 * k,
				x - 4 * k,
				y - 22 * k,
				x,
				y - 56 * k,
				x + 8 * k,
				y - 26 * k,
				x + 16 * k,
				y - 40 * k,
				x + 22 * k,
				y
			],
			{ tone: 'error', fill: 0.55, alpha: s > 0 ? 1 : 0 }
		)
	};
}

/** A kitchen scale: platform top at y, centred on cx, with a readout. */
function scale(id: string, cx: number, y: number, reading: string, tone: Tone = 'ink'): Entities {
	return {
		[`${id}Top`]: rect(cx - 120, y, 240, 10, { tone: 'muted', fill: 0.6, width: 2 }),
		[`${id}Body`]: rect(cx - 110, y + 10, 220, 60, { tone: 'muted', fill: 0.15, width: 2 }),
		[`${id}Screen`]: rect(cx - 80, y + 20, 160, 40, { tone: 'ink', fill: 0.06, width: 1.5 }),
		[`${id}Read`]: text(cx, y + 40, reading, { size: 20, tone })
	};
}

// ── Step 1: the log and the ash ─────────────────────────────────────────────
function myth(): Entities {
	return {
		...tag(40, 36),
		...log('log', 70, 200, 190),
		logL: text(165, 270, 'a 10 kg log', { size: 18 }),
		...flame('fire', 165, 165, 1),
		arrow: segment(330, 200, 450, 200, { arrow: 'end', width: 3 }),
		arrowL: text(390, 176, 'burns', { size: 16, bold: false }),
		...ash('ash', 590, 230, 120),
		ashL: text(590, 270, 'a little ash (roughly 0.1 kg)', { size: 17 }),
		q: text(590, 150, 'Where did the rest go?', { size: 20, tone: 'unknown' }),
		claim: text(400, 360, '“The fire destroyed most of the wood.”', {
			size: 24,
			tone: 'error',
			w: 700
		})
	};
}

// ── Step 2: methane burning, atom by atom ───────────────────────────────────
function methane(): Entities {
	return {
		eq: text(400, 44, '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$', { size: 24, w: 500 }),
		ch4: molecule(100, 150, 'methane'),
		ch4L: text(100, 236, '16 g', { size: 18 }),
		plus1: text(186, 150, '+', { size: 26 }),
		o2a: molecule(250, 112, 'oxygen'),
		o2b: molecule(250, 188, 'oxygen'),
		o2L: text(250, 236, '2 × 32 g', { size: 18 }),
		arrow: segment(312, 150, 392, 150, { arrow: 'end', width: 3 }),
		co2: molecule(495, 150, 'carbon-dioxide'),
		co2L: text(495, 236, '44 g', { size: 18 }),
		plus2: text(598, 150, '+', { size: 26 }),
		h2oa: molecule(690, 108, 'water'),
		h2ob: molecule(690, 186, 'water'),
		h2oL: text(690, 246, '2 × 18 g', { size: 18 }),
		count: panel(
			60,
			280,
			680,
			[
				'atoms before: 1 C, 4 H, 4 O → atoms after: 1 C, 4 H, 4 O',
				'mass: 16 g + 64 g = 80 g → 44 g + 36 g = 80 g'
			],
			{ title: 'Count and weigh', size: 18, highlight: 1 }
		)
	};
}

// ── Step 3: where 1 kg of wood goes ─────────────────────────────────────────
const KG = 250; // scene units per kg
const BX = 170;

function ledger(): Entities {
	const wood = 1.0;
	const oxy = 1.38;
	const co2 = 1.83;
	const water = 0.54;
	const ashKg = 0.01;
	return {
		head: text(400, 52, 'Burning 1 kg of dry wood (rough figures)', { size: 20, w: 600 }),
		inL: text(40, 135, 'In: 2.38 kg', { size: 18, anchor: 'start' }),
		bWood: rect(BX, 110, wood * KG, 50, { tone: 'accent', fill: 0.5, width: 2 }),
		bWoodL: text(BX + (wood * KG) / 2, 135, 'wood 1.00 kg', { size: 16 }),
		bOxy: rect(BX + wood * KG, 110, oxy * KG, 50, { tone: 'blue', fill: 0.35, width: 2 }),
		bOxyL: text(BX + wood * KG + (oxy * KG) / 2, 135, 'oxygen from the air 1.38 kg', {
			size: 16,
			w: 330
		}),
		outL: text(40, 275, 'Out: 2.38 kg', { size: 18, anchor: 'start' }),
		bCo2: rect(BX, 250, co2 * KG, 50, { tone: 'muted', fill: 0.45, width: 2 }),
		bCo2L: text(BX + (co2 * KG) / 2, 275, 'carbon dioxide 1.83 kg', { size: 16, w: 300 }),
		bWater: rect(BX + co2 * KG, 250, water * KG, 50, { tone: 'teal', fill: 0.4, width: 2 }),
		bWaterL: text(765, 322, 'water vapour 0.54 kg', { size: 16, anchor: 'end' }),
		bAsh: rect(BX + (co2 + water) * KG, 250, ashKg * KG, 50, { tone: 'ink', fill: 0.8, width: 1 }),
		bAshL: text(765, 222, 'ash 0.01 kg: the thin sliver', { size: 16, anchor: 'end' }),
		note: text(400, 390, 'The gases you can’t see carry away almost all of the mass.', {
			size: 18,
			tone: 'accent',
			w: 680
		})
	};
}

// ── Step 4: open dish vs sealed flask ───────────────────────────────────────
const PUFFS: [number, number][] = [
	[160, 230],
	[200, 205],
	[235, 235],
	[180, 170],
	[220, 150],
	[150, 120],
	[240, 105],
	[195, 95]
];
const INSIDE: [number, number][] = [
	[560, 230],
	[600, 225],
	[580, 205],
	[555, 255],
	[605, 255],
	[580, 245],
	[570, 185],
	[595, 190]
];

function burn(part: number) {
	const f = Math.max(0, Math.min(1, part));
	const left = 1 - f;
	const lit = f > 0 && f < 1 ? 0.7 : 0;
	const lost = 0.99 * f;
	const out: Entities = {
		openH: text(190, 36, 'open to the air', { size: 18 }),
		sealH: text(580, 36, 'sealed flask (a lab demo)', { size: 18 }),
		// Open dish
		dish: polygon([110, 300, 270, 300, 255, 325, 125, 325], { tone: 'muted', fill: 0.3 }),
		woodA: rect(190 - 40 * left, 270, Math.max(0.5, 80 * left), 30, {
			tone: 'accent',
			fill: 0.5,
			width: 2,
			alpha: left > 0.005 ? 1 : 0
		}),
		...ash('ashA', 190, 300, 10 + 40 * f),
		...flame('fireA', 190, 270, lit),
		...scale(
			'sA',
			190,
			325,
			lost > 0.004 ? `−${lost.toFixed(2)} g` : '0.00 g',
			lost > 0.004 ? 'error' : 'ink'
		),
		// Sealed flask
		flask: glass('round', 580, 318, { stopper: true }),
		woodB: rect(580 - 25 * left, 285, Math.max(0.5, 50 * left), 18, {
			tone: 'accent',
			fill: 0.5,
			width: 2,
			alpha: left > 0.005 ? 1 : 0
		}),
		...ash('ashB', 580, 303, 8 + 30 * f),
		...scale('sB', 580, 325, '0.00 g', 'result')
	};
	PUFFS.forEach(([x, y], i) => {
		out[`pa${i}`] = counter(x, y - 20 * f, { r: 7, tone: 'muted', opacity: 0.85 * f });
	});
	INSIDE.forEach(([x, y], i) => {
		out[`pb${i}`] = counter(x, y, { r: 6, tone: 'muted', opacity: 0.85 * f });
	});
	return { scene: { entities: out } };
}

// ── Step 5: steel wool on a balance ─────────────────────────────────────────
function steel(after: boolean): Entities {
	return {
		head: text(
			400,
			50,
			after ? 'After burning: the steel wool side goes down' : 'Before: the two pans balance',
			{ size: 20, w: 600, tone: after ? 'accent' : 'ink' }
		),
		bal: balance(400, 190, after ? 10.4 : 10, 10, {
			w: 400,
			leftItems: 3,
			rightItems: 3,
			leftTone: after ? 'ink' : 'muted',
			rightTone: 'given',
			leftLabel: after ? 'iron oxide' : 'steel wool',
			rightLabel: 'weights',
			sensitivity: 20
		}),
		word: text(
			400,
			400,
			after ? 'iron + oxygen from the air → iron oxide' : 'steel wool is fine threads of iron',
			{
				size: 20,
				w: 600
			}
		)
	};
}

// ── Step 6: everyday numbers ────────────────────────────────────────────────
function everyday(): Entities {
	const P = 150; // scene units per kg (petrol row)
	const F = 32; // scene units per kg (fat row)
	return {
		h1: text(40, 60, 'A car burns 1 litre of petrol', { size: 18, anchor: 'start' }),
		petrol: rect(40, 80, 0.75 * P, 40, { tone: 'accent', fill: 0.5, width: 2 }),
		petrolL: text(40 + 0.75 * P + 12, 100, 'petrol: about 0.75 kg', { size: 16, anchor: 'start' }),
		co2: rect(40, 130, 2.3 * P, 40, { tone: 'muted', fill: 0.45, width: 2 }),
		co2L: text(40 + 2.3 * P + 12, 150, '$\\ce{CO2}$ from the exhaust: about 2.3 kg', {
			size: 16,
			anchor: 'start'
		}),
		h2: text(40, 240, 'A person loses 10 kg of body fat', { size: 18, anchor: 'start' }),
		fat: rect(40, 260, 10 * F, 40, { tone: 'given', fill: 0.5, width: 2 }),
		fatL: text(40 + 10 * F + 12, 280, 'fat: 10 kg', { size: 16, anchor: 'start' }),
		breath: rect(40, 310, 8.4 * F, 40, { tone: 'muted', fill: 0.45, width: 2 }),
		breathL: text(40 + (8.4 * F) / 2, 330, '8.4 kg leaves in $\\ce{CO2}$', { size: 16 }),
		wet: rect(40 + 8.4 * F, 310, 1.6 * F, 40, { tone: 'teal', fill: 0.4, width: 2 }),
		wetL: text(40 + 10 * F + 12, 330, '1.6 kg leaves in water', { size: 16, anchor: 'start' }),
		breathH: text(
			40,
			372,
			'the $\\ce{CO2}$ is breathed out; the water leaves in urine, sweat and breath',
			{
				size: 15,
				anchor: 'start',
				bold: false
			}
		),
		src: text(400, 400, 'Fat figures: Meerman and Brown, BMJ, 2014', {
			size: 15,
			bold: false,
			w: 500
		})
	};
}

// ── Step 7: what it does not say ────────────────────────────────────────────
function notSay(): Entities {
	return {
		wrong: panel(
			40,
			70,
			340,
			['✗ mass vanishes in a fire', '✗ only what you can see counts', '✗ mass changes are big'],
			{ title: 'Not what it says', size: 18 }
		),
		right: panel(
			420,
			70,
			340,
			['✓ atoms are only rearranged', '✓ gases have mass too', '✓ count all that goes in and out'],
			{ title: 'What it says', size: 18, highlight: 0 }
		),
		fine1: text(400, 320, 'Fine print: the energy given out carries a tiny mass,', {
			size: 16,
			bold: false
		}),
		fine2: text(400, 344, 'about 1 part in 10 billion for methane: far too small to weigh.', {
			size: 16,
			bold: false
		})
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['conservation-of-mass', 'combustion'],
	lesson: {
		id: 'conservation-of-mass-simplified',
		title: 'Conservation of mass: fire destroys nothing',
		summary:
			'A log burns down to a handful of ash, so where did the rest go? Nowhere: not one atom is lost, and you can even watch something get heavier as it burns.',
		level: 'beginner',
		minutes: 6,
		requires: [],
		version: 1,
		goals: [
			{ text: 'State conservation of mass in terms of atoms', step: 2 },
			{ text: 'Account for the mass of a log that burns', step: 3 },
			{ text: 'Explain why burning steel wool gets heavier', step: 5 },
			{ text: 'Spot the myth that burning destroys matter', step: 7 }
		],
		metrics: [],
		steps: [
			{
				short: 'Burning a log',
				chapter: 'problem',
				title: 'Does fire destroy matter?',
				body: [
					'You may have heard of the <b>law of conservation of mass</b>. Yet a 10 kg log on a campfire burns down to a little grey ash, often around 1 % of the wood’s mass.',
					'So it is easy to think the fire destroyed the rest. Where did the other 9.9 kg go?'
				],
				changes: ['+ a burning log', '+ a little ash', '+ the common idea'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Atoms are rearranged, never lost',
				body: [
					'<b>In a chemical reaction, atoms are only rearranged: none are created or destroyed, so the total mass stays the same.</b>',
					'Take the simplest fuel, methane (natural gas). Burning breaks its molecules apart and puts the same atoms together in new ones: carbon dioxide and water. 16 g of methane and 64 g of oxygen make 44 g of carbon dioxide and 36 g of water: 80 g in, 80 g out.'
				],
				callout: {
					kind: 'insight',
					text: 'Antoine Lavoisier showed this in the 1770s and 1780s by weighing reactions with great care, including in sealed vessels.'
				},
				changes: ['− the log', '+ methane burning, atom by atom', '+ the count'],
				scene: { entities: methane() }
			},
			{
				short: 'Follow the log',
				chapter: 'explore',
				title: 'The missing mass went into the air',
				body: [
					'Wood is roughly half carbon, with hydrogen and oxygen. When it burns, its carbon and hydrogen join <b>oxygen from the air</b> and leave as carbon dioxide and water vapour: gases you can’t see.',
					'Weigh everything (rough figures for 1 kg of dry wood): 1.00 kg of wood + 1.38 kg of oxygen = 2.38 kg in. Out: 1.83 kg of carbon dioxide + 0.54 kg of water vapour + 0.01 kg of ash = 2.38 kg.'
				],
				callout: {
					kind: 'tip',
					text: 'The gases that leave weigh more than the wood itself, because oxygen from the air joined in.'
				},
				changes: ['− the molecules', '+ what goes in', '+ what comes out'],
				scene: { entities: ledger() }
			},
			{
				short: 'Open or sealed',
				chapter: 'explore',
				title: 'Trap the gases and nothing is lost',
				body: [
					'Drag the slider to burn the same small piece of wood in two places: in an open dish on a scale, and in a big sealed flask of air on a scale (a lab demonstration, done behind a safety screen).',
					'In the open dish the reading falls, because the gases escape. In the sealed flask the gases are trapped, and the reading <b>does not change at all</b>.'
				],
				changes: [
					'− the bars',
					'+ an open dish and a sealed flask on scales',
					'+ slider: wood burned'
				],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'burned', label: 'Wood burned (%)', min: 0, max: 100, step: 10, value: 50 }
					]
				},
				scene: burn(0.5).scene,
				live: (v) => burn(Math.round(Number(v.burned)) / 100)
			},
			{
				short: 'Heavier when burnt',
				chapter: 'explore',
				title: 'Steel wool gets heavier as it burns',
				body: [
					'Balance a pad of steel wool (fine threads of iron) against weights, then set it alight (in a lab, on a heatproof mat, with goggles). Switch between before and after.',
					'The steel wool side <b>goes down</b>. Iron atoms join oxygen atoms from the air to make iron oxide, a solid that stays on the pan. If every iron atom reacted, 1 g of iron would become about 1.4 g of oxide; in practice only part of it burns.'
				],
				changes: ['− the scales', '+ a balance', '+ toggle: before and after'],
				interact: {
					kind: 'toggle',
					key: 'when',
					label: 'Steel wool',
					value: 'before',
					options: [
						{ value: 'before', label: 'Before' },
						{ value: 'after', label: 'After burning' }
					]
				},
				scene: { entities: steel(false) },
				live: (v) => ({ scene: { entities: steel(String(v.when) === 'after') } })
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'Exhaust pipes and breathing out',
				body: [
					'A litre of petrol weighs about 0.75 kg, yet burning it makes about <b>2.3 kg of carbon dioxide</b>. The extra mass is oxygen taken from the air.',
					'The same bookkeeping applies to your body. When people lose fat, most of its mass leaves through the lungs: of 10 kg of fat, about 8.4 kg is breathed out as part of carbon dioxide and 1.6 kg leaves as part of water. (The carbon dioxide itself weighs far more, because oxygen breathed in joins the fat’s atoms.)'
				],
				changes: ['− the balance', '+ petrol and its carbon dioxide', '+ where lost fat goes'],
				scene: { entities: everyday() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Count everything, gases included',
				body: [
					'The law is about <b>everything</b> that goes in and comes out, gases included. If you only weigh what you can see, mass seems to vanish (a burning log) or appear from nowhere (rusting iron).'
				],
				callout: {
					kind: 'warn',
					text: 'Burning does not destroy matter or turn it into heat. And a second mix-up: the law is about atoms in chemical reactions. In nuclear reactions atoms themselves change, and measurable mass turns into energy.'
				},
				changes: ['− the bars', '+ what it does and does not say'],
				scene: { entities: notSay() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>In a chemical reaction atoms are rearranged, never created or destroyed, so total mass stays the same.</li><li>A burning log seems to lose mass because carbon dioxide and water vapour escape into the air.</li><li>Steel wool gets heavier when it burns, because oxygen from the air joins it.</li><li>Weigh everything that goes in and out, gases included, and the books always balance.</li></ul>'
				],
				changes: ['− the panels', '+ methane, atom by atom'],
				scene: { entities: methane() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'A 10 kg log burns down to about 0.1 kg of ash. Where did most of its mass go?',
				choices: [
					{ text: 'The fire destroyed it' },
					{ text: 'It all turned into heat and light' },
					{ text: 'Into the air, as carbon dioxide and water vapour', correct: true },
					{ text: 'Down into the ground under the fire' }
				],
				explain:
					'The wood’s carbon and hydrogen joined oxygen from the air and left as invisible gases; no atoms were destroyed.'
			},
			{
				kind: 'choice',
				question: 'Steel wool is set alight on one pan of a balanced scale. What happens?',
				choices: [
					{ text: 'Its side goes down: it gets heavier', correct: true },
					{ text: 'Its side goes up: burning makes it lighter' },
					{ text: 'Nothing: mass is conserved, so the pan stays level' }
				],
				explain:
					'Oxygen atoms from the air join the iron to make solid iron oxide, which stays on the pan.'
			},
			{
				kind: 'choice',
				question:
					'A small candle burns inside a sealed glass jar standing on a scale. What happens to the reading?',
				choices: [
					{ text: 'It goes down as the wax is used up' },
					{ text: 'It goes up as oxygen is used' },
					{ text: 'It goes down, then up' },
					{ text: 'It stays the same', correct: true }
				],
				explain:
					'Nothing can get in or out of the sealed jar, so every atom stays on the scale, and the total mass stays the same.'
			}
		]
	}
};

export default study;
