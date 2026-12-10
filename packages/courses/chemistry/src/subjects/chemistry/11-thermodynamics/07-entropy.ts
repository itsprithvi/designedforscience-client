import type { Entity, Tone } from '@dfs/engine';
import { glass, particleBox } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-thermodynamics/07-entropy.md
 * The cold pack, the two-halves box, the freezer and the bar chart are
 * math-2d rects, segments, counters and text; water states use particleBox.
 *
 * Numbers (checked with python3): ways 2^N (N = 1…10 → 2 … 1024);
 * k = 8.31 ÷ 6.02e23 = 1.38e−23 J/K; R ln 2 = 5.76 J/(K mol).
 * S° J/(K mol): ice (0 °C) 41, H2O(l) 69.9 ≈ 70, H2O(g) 188.8 ≈ 189.
 * CaCO3 → CaO + CO2: 39.7 + 213.8 − 92.9 = +160.6. Freezing: −6010 ÷ 273
 * = −22.0; surroundings 6010 ÷ 263 / 273 / 283 = +22.9 / +22.0 / +21.2.
 */

type Entities = Record<string, Entity>;

// ── Step 1: the cold pack ──────────────────────────────────────────────────
function coldPack(): Entities {
	return {
		pouch: rect(60, 120, 200, 210, { tone: 'blue', fill: 0.18, width: 2.5 }),
		bag: rect(80, 150, 160, 150, { tone: 'blue', fill: 0, dashed: true, width: 1.5 }),
		bagL: text(160, 225, 'water bag', { size: 15, tone: 'muted' }),
		icy: text(160, 360, 'icy cold!', { size: 18, tone: 'blue' }),
		eq: text(540, 90, '$\\ce{NH4NO3(s) -> NH4+(aq) + NO3-(aq)}$', { size: 20 }),
		dh: text(540, 140, '$\\Delta H = +25.7$ kJ/mol', { size: 19 }),
		up: text(540, 180, 'takes in heat: endothermic', { size: 16, tone: 'muted' }),
		ice: text(540, 240, 'Ice melting: +6.01 kJ/mol', { size: 18 }),
		ask: text(540, 320, 'So why do they happen on their own?', { size: 19, tone: 'unknown' })
	};
}

// ── Step 2: count the ways ─────────────────────────────────────────────────
const SPOTS: [number, number][] = [
	[90, 140],
	[185, 170],
	[120, 230],
	[200, 280],
	[80, 300]
];

function halves(nRaw: number) {
	const n = Math.max(1, Math.min(10, Math.round(nRaw)));
	const ways = 2 ** n;
	const out: Entities = {
		box: rect(40, 90, 400, 240, { tone: 'muted', fill: 0, width: 2 }),
		mid: segment(240, 90, 240, 330, { dashed: true, width: 1.5, tone: 'muted' }),
		leftL: text(140, 72, 'left', { size: 15, tone: 'muted' }),
		rightL: text(340, 72, 'right', { size: 15, tone: 'muted' }),
		card: panel(
			470,
			90,
			305,
			[
				'Each one: left or right',
				`Ways: $2^{${n}}$ = ${ways}`,
				'All on the left: 1 way',
				`Chance: 1 in ${ways}`
			],
			{ title: `${n} particle${n === 1 ? '' : 's'}`, size: 17, highlight: 3 }
		)
	};
	for (let i = 0; i < n; i++) {
		const [x, y] = SPOTS[Math.floor(i / 2)]!;
		out[`p${i}`] = counter(i % 2 ? x + 200 : x, y, { r: 12, tone: 'accent' });
	}
	return {
		scene: { entities: out },
		metrics: { ways: String(ways), ds: '?', tot: '?' }
	};
}

// ── Step 3: the crystal dissolves ──────────────────────────────────────────
const SPREAD: [number, number][] = [
	[130, 215],
	[250, 230],
	[320, 205],
	[180, 260],
	[300, 290],
	[125, 300],
	[230, 320],
	[330, 350],
	[160, 355],
	[270, 365],
	[205, 215],
	[125, 255]
];

function dissolve(spread: boolean): Entities {
	const out: Entities = {
		beaker: glass('beaker', 230, 380, { w: 260, h: 260, fill: 0.75, liquid: 'blue' }),
		dh: text(600, 120, '$\\Delta H = +25.7$ kJ/mol: uphill', { size: 17, tone: 'muted' })
	};
	for (let i = 0; i < 12; i++) {
		const col = i % 4;
		const row = Math.floor(i / 4);
		const plus = (row + col) % 2 === 0;
		const [sx, sy] = SPREAD[i]!;
		out[`ion${i}`] = counter(spread ? sx : 185 + col * 30, spread ? sy : 305 + row * 30, {
			r: plus ? 12 : 14,
			tone: plus ? 'accent' : 'teal',
			text: plus ? '+' : '−'
		});
	}
	if (spread)
		out.ways = text(600, 200, 'far more ways to arrange them', { size: 18, tone: 'result' });
	return out;
}

// ── Step 4: S = k ln W ─────────────────────────────────────────────────────
function doubling(): Entities {
	return {
		gas: particleBox(40, 110, 340, 220, { n: 14, heat: 2, tone: 'blue', arrows: true }),
		mid: segment(210, 110, 210, 330, { dashed: true, width: 1.5, tone: 'muted' }),
		cap: text(210, 360, 'the gas doubles its volume', { size: 16, tone: 'muted' }),
		work: panel(
			410,
			70,
			365,
			[
				'$S = k \\ln W$',
				'Double the volume: $W \\to W \\times 2^N$',
				'$\\Delta S = k \\ln 2^N = Nk \\ln 2$',
				'1 mol: $N_A k = R$',
				'$\\Delta S = R \\ln 2 = 8.31 \\times 0.693$',
				'$= +5.76$ J/(K mol)'
			],
			{ title: 'Entropy', size: 17, highlight: 5 }
		)
	};
}

// ── Step 5: solid, liquid, gas ─────────────────────────────────────────────
const STATES: Record<string, { heat: number; cap: string }> = {
	ice: { heat: 0, cap: 'ice at 0 °C: fixed places, only vibrating' },
	liquid: { heat: 1, cap: 'liquid: particles slide past each other' },
	steam: { heat: 2, cap: 'gas: particles fly anywhere in the box' }
};
const BARS: [string, string, number][] = [
	['ice', 'ice', 41],
	['liquid', 'liquid', 70],
	['steam', 'steam', 189]
];

function phases(key: string): Entities {
	const k = STATES[key] ? key : 'liquid';
	const st = STATES[k]!;
	const out: Entities = {
		water: particleBox(40, 100, 320, 260, { n: 24, heat: st.heat, tone: 'blue' }),
		cap: text(200, 390, st.cap, { size: 16, tone: 'muted' }),
		chartT: text(600, 50, 'Entropy of 1 mol of water, J/(K mol)', { size: 15, tone: 'muted' })
	};
	BARS.forEach(([id, name, v], i) => {
		const x = 500 + 100 * i;
		const h = v * 1.4;
		const tone: Tone = id === k ? 'accent' : 'muted';
		out[`b${i}`] = rect(x - 35, 360 - h, 70, h, { tone, fill: 0.45, width: 2 });
		out[`bv${i}`] = text(x, 360 - h - 14, String(v), { size: 15, tone });
		out[`bn${i}`] = text(x, 385, name, { size: 15 });
	});
	return out;
}

// ── Step 6: ΔS of a reaction ───────────────────────────────────────────────
function reaction(): Entities {
	return {
		eq: text(400, 60, '$\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$', { size: 21 }),
		sub: text(400, 100, 'making chuna', { size: 16, tone: 'muted' }),
		data: table(
			50,
			130,
			[
				['Substance', 'S°, J/(K mol)'],
				['$\\ce{CaCO3(s)}$', '92.9'],
				['$\\ce{CaO(s)}$', '39.7'],
				['$\\ce{CO2(g)}$', '213.8'],
				['$\\ce{O2(g)}$', '205.2']
			],
			{ colW: [190, 170], rowH: 40, size: 16 }
		),
		work: panel(
			450,
			130,
			320,
			['$\\Delta S = (39.7 + 213.8) - 92.9$', '$= +160.6$ J/(K mol)', '0 mol gas → 1 mol gas'],
			{ title: 'Products − reactants', size: 17, highlight: 1 }
		),
		rule: text(400, 390, 'More moles of gas: ΔS positive', { size: 18, tone: 'result' })
	};
}

// ── Step 7: the freezer ────────────────────────────────────────────────────
const FREEZER: Record<
	string,
	{ t: string; k: number; surr: string; tot: string; verdict: string; solid: number; what: string }
> = {
	m10: {
		t: '−10 °C',
		k: 263,
		surr: '+22.9',
		tot: '+0.9',
		verdict: 'it freezes',
		solid: 0.7,
		what: 'ice'
	},
	z0: {
		t: '0 °C',
		k: 273,
		surr: '+22.0',
		tot: '0.0',
		verdict: 'ice and water stay as they are',
		solid: 0.35,
		what: 'ice + water'
	},
	p10: {
		t: '+10 °C',
		k: 283,
		surr: '+21.2',
		tot: '−0.8',
		verdict: 'it stays liquid',
		solid: 0,
		what: 'water'
	}
};

function freezer(key: string) {
	const k = FREEZER[key] ? key : 'm10';
	const f = FREEZER[k]!;
	const out: Entities = {
		box: rect(50, 100, 280, 260, { tone: 'muted', fill: 0.12, width: 2 }),
		temp: text(190, 80, `freezer at ${f.t}`, { size: 18 }),
		beaker: glass('beaker', 190, 320, {
			w: 130,
			h: 150,
			fill: 0.7,
			liquid: 'blue',
			solid: f.solid,
			solidColor: '#d6eef9'
		}),
		what: text(190, 345, f.what, { size: 16 }),
		hL: segment(120, 250, 75, 250, { arrow: 'end', width: 2.5, tone: 'error' }),
		hR: segment(260, 250, 305, 250, { arrow: 'end', width: 2.5, tone: 'error' }),
		heat: text(190, 395, '6.01 kJ/mol out', { size: 16, tone: 'error' }),
		card: panel(
			370,
			90,
			405,
			[
				'Water: $-6010 \\div 273 = -22.0$',
				`Surroundings: $+6010 \\div ${f.k}$`,
				`$= ${f.surr}$`,
				`Total: ${f.tot}, ${f.verdict}`
			],
			{ title: 'Entropy changes, J/(K mol)', size: 17, highlight: 3 }
		)
	};
	return {
		scene: { entities: out },
		metrics: { ways: '?', ds: '−22.0 J/(K mol)', tot: `${f.tot} J/(K mol)` }
	};
}

const lesson: LessonInput = {
	id: 'entropy',
	title: 'Entropy: why things spread out',
	summary:
		'An instant cold pack takes in heat, yet it works all by itself. Count the ways particles can be arranged and find the second thing, besides energy, that decides what happens.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['enthalpy-change'],
	metrics: [
		{ key: 'ways', label: 'Ways to arrange' },
		{ key: 'ds', label: 'ΔS of the change' },
		{ key: 'tot', label: 'ΔS total' }
	],
	goals: [
		{
			text: 'Explain spreading out by counting arrangements: spread-out ones vastly outnumber bunched ones',
			step: 2
		},
		{
			text: 'Use $S = k \\ln W$ to find the entropy gained when a gas doubles its volume',
			step: 4
		},
		{ text: 'Compare the entropy of solids, liquids and gases and find ΔS of a reaction', step: 6 },
		{
			text: 'Use the total entropy of system and surroundings to decide whether a change happens',
			step: 7
		}
	],
	steps: [
		{
			short: 'Cold pack',
			chapter: 'problem',
			title: 'Why does a change that takes in heat happen by itself?',
			body: [
				'An instant cold pack holds a salt, ammonium nitrate, and a sealed bag of water. Squeeze it, the bag bursts, the salt dissolves, and the pack turns icy cold. Never open one: the contents are not safe to eat.',
				'Dissolving takes in 25.7 kJ/mol of heat, so the change goes <b>uphill</b> in enthalpy. Ice melting on a warm day does too. Balls don’t roll uphill on their own. So why do these changes happen?'
			],
			callout: {
				kind: 'concept',
				text: 'You could measure this ΔH with the polystyrene-cup method from the calorimetry lesson: the temperature falls. Data books give +25.7 kJ/mol.'
			},
			changes: ['+ cold pack', '+ the dissolving equation, uphill in enthalpy', '+ the question'],
			metrics: { ways: '?', ds: '?', tot: '?' },
			scene: { entities: coldPack() }
		},
		{
			short: 'Count the ways',
			chapter: 'explore',
			title: 'Spread-out arrangements win by numbers',
			body: [
				'Each particle moves at random, so it is as likely to be in the left half as the right. With 2 particles there are $2 \\times 2 = 4$ arrangements; with N there are $2^N$. Only <b>one</b> of them has every particle on the left. Drag the slider.',
				'With 10 particles, all of them are on the left only 1 time in 1024. A mole has $6.02 \\times 10^{23}$ particles: it never happens. Particles don’t want to spread; <b>spread-out arrangements are far more numerous</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why a drop of perfume fills a room, and why it never gathers itself back into the bottle.'
			},
			changes: [
				'− cold pack',
				'+ a box with two halves',
				'+ slider: number of particles',
				'+ counting card'
			],
			metrics: { ways: '16', ds: '?', tot: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Particles, N', min: 1, max: 10, step: 1, value: 4 }]
			},
			scene: halves(4).scene,
			live: (v) => halves(Number(v.n))
		},
		{
			short: 'Why it dissolves',
			chapter: 'predict',
			title: 'The cold pack: what makes it go?',
			body: [
				'Dissolving ammonium nitrate takes in heat, so its products have more enthalpy. Yet the salt dissolves completely, all by itself. What makes it go?'
			],
			revealBody: [
				'In the crystal, each ion has one fixed place. Dissolved, the ions can be anywhere in the water: there are <b>vastly more ways to arrange them</b>. That spreading wins, even though the change costs a little energy.'
			],
			changes: [
				'− the box and slider',
				'+ a crystal in a beaker of water',
				'~ (after you answer) the ions spread through the water'
			],
			metrics: { ways: '?', ds: '?', tot: '?' },
			predict: {
				question: 'Dissolving takes in heat, yet it happens on its own. Why?',
				choices: [
					{
						text: 'heat from your hand pushes it along',
						hint: 'Nothing heats the pack. It takes heat from whatever touches it, which is why it feels cold.'
					},
					{
						text: 'the dissolved ions end up with lower energy',
						hint: 'ΔH is +25.7 kJ/mol: the dissolved ions have more enthalpy, not less.'
					},
					{
						text: 'the ions spread through the water, so there are far more ways to arrange them',
						correct: true
					}
				]
			},
			scene: { entities: dissolve(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: dissolve(true) } } : {})
		},
		{
			short: 'Measure the spreading',
			chapter: 'derive',
			title: 'Entropy: $S = k \\ln W$',
			body: [
				'<b>Entropy</b>, $S$, measures how many ways $W$ the particles and their energy can be arranged: $S = k \\ln W$. Here $k = R \\div N_A = 1.38 \\times 10^{-23}$ J/K, and ln is the natural logarithm, which turns multiplying into adding: $\\ln 2^N = N \\ln 2$.',
				'When a gas spreads into twice the space, each particle has twice the places, so $W$ grows by $2^N$. For 1 mol the entropy rises by $R \\ln 2 = $ <b>+5.76 J/(K mol)</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Ludwig Boltzmann found this formula in the 1870s; it is carved on his gravestone in Vienna. Entropy is measured in J/(K mol): joules per kelvin, per mole.'
			},
			changes: ['− beaker', '+ gas filling both halves', '+ entropy working'],
			metrics: { ways: '$2^N$ times more', ds: '+5.76 J/(K mol)', tot: '?' },
			scene: { entities: doubling() }
		},
		{
			short: 'Solid, liquid, gas',
			chapter: 'explore',
			title: 'Gases have by far the most entropy',
			body: [
				'Switch between ice, water and steam. In ice each particle stays in its place. In the liquid they can swap places. In a gas they can be <b>anywhere</b>, so the number of arrangements jumps.',
				'That is why melting raises entropy a little (41 to 70 J/(K mol)) and boiling raises it a lot (70 to 189). <b>Gases have far more entropy than liquids and solids.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'Warming any substance also raises its entropy: faster particles can share out their energy in more ways.'
			},
			changes: [
				'− gas box and working',
				'+ particles of water',
				'+ entropy bars',
				'+ switch: ice, liquid, steam'
			],
			metrics: { ways: '?', ds: '+5.76 J/(K mol)', tot: '?' },
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'Water',
				value: 'liquid',
				options: [
					{ value: 'ice', label: 'Ice' },
					{ value: 'liquid', label: 'Liquid water' },
					{ value: 'steam', label: 'Steam' }
				]
			},
			scene: { entities: phases('liquid') },
			live: (v) => ({ scene: { entities: phases(String(v.state)) } })
		},
		{
			short: 'ΔS of a reaction',
			chapter: 'technique',
			title: 'ΔS = S of products − S of reactants',
			body: [
				'Data books list a <b>standard entropy</b>, S°, for each substance: the entropy of 1 mol at 298 K and 100 kPa. As with enthalpies of formation, ΔS of a reaction is the products’ total minus the reactants’ total.',
				'Making chuna from limestone: $(39.7 + 213.8) - 92.9 = $ <b>+160.6 J/(K mol)</b>. The reaction makes a gas from solids, so entropy rises a lot.'
			],
			callout: {
				kind: 'warn',
				text: 'Elements do not have zero entropy: oxygen gas has S° = 205.2 J/(K mol). Only a perfect crystal at 0 K has zero entropy, so every substance at 298 K has a positive S°.'
			},
			changes: ['− particles and bars', '+ limestone equation', '+ entropy table', '+ working'],
			metrics: { ways: '?', ds: '+160.6 J/(K mol)', tot: '?' },
			scene: { entities: reaction() }
		},
		{
			short: 'Count the surroundings',
			chapter: 'derive',
			title: 'Water freezes even though its entropy falls',
			body: [
				'When water freezes, its entropy falls by 22.0 J/(K mol). But freezing gives out 6.01 kJ/mol of heat, and that heat spreads into the surroundings, raising <b>their</b> entropy by $\\Delta S_\\text{surr} = -\\Delta H \\div T$.',
				'Dividing by T matters: the same heat makes more difference to cold surroundings. Switch the freezer’s temperature. Water freezes only when the <b>total</b> entropy, water plus surroundings, goes up. This is the <b>second law of thermodynamics</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The entropy of one part can go down: water freezes, plants grow. Only the total, system plus surroundings, must go up in a change that happens on its own.'
			},
			changes: [
				'− limestone working',
				'+ water in a freezer',
				'+ entropy card',
				'+ switch: −10 °C, 0 °C, +10 °C'
			],
			metrics: { ways: '?', ds: '−22.0 J/(K mol)', tot: '+0.9 J/(K mol)' },
			interact: {
				kind: 'toggle',
				key: 'temp',
				label: 'Freezer',
				value: 'm10',
				options: [
					{ value: 'm10', label: '−10 °C' },
					{ value: 'z0', label: '0 °C' },
					{ value: 'p10', label: '+10 °C' }
				]
			},
			scene: freezer('m10').scene,
			live: (v) => freezer(String(v.temp))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Entropy</b>, S, counts the ways particles and energy can be arranged: $S = k \\ln W$.</li><li>Things spread out because spread-out arrangements vastly outnumber bunched ones.</li><li>Gases have far more entropy than liquids and solids; making gas raises entropy.</li><li>ΔS of a reaction = S° of products − S° of reactants, in J/(K mol).</li><li><b>Second law:</b> a change happens on its own only if the total entropy of system and surroundings goes up. The surroundings gain $-\\Delta H \\div T$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Gibbs free energy. One number, ΔG, combines ΔH and ΔS and tells you at once whether a reaction will go.'
			},
			changes: ['− freezer', '+ the three entropy rules'],
			metrics: { ways: '?', ds: '−22.0 J/(K mol)', tot: '+0.9 J/(K mol)' },
			scene: {
				entities: {
					r1: text(400, 120, '$S = k \\ln W$', { size: 30 }),
					r2: text(
						400,
						210,
						'$\\Delta S = \\Sigma S^\\circ(\\text{products}) - \\Sigma S^\\circ(\\text{reactants})$',
						{ size: 20 }
					),
					r3: text(400, 290, '$\\Delta S_\\text{total} = \\Delta S + \\Delta S_\\text{surr} > 0$', {
						size: 22,
						tone: 'result'
					}),
					r4: text(400, 350, '$\\Delta S_\\text{surr} = -\\Delta H \\div T$', {
						size: 18,
						tone: 'muted'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which has the most entropy per mole?',
			choices: [{ text: 'ice' }, { text: 'liquid water' }, { text: 'steam', correct: true }],
			explain:
				'Gas particles spread through far more space, so there are vastly more ways to arrange them.'
		},
		{
			kind: 'number',
			question:
				'$\\ce{N2O4(g) -> 2NO2(g)}$. Using $S^\\circ$ values of 304 J/(K mol) for $\\ce{N2O4}$ and 240 J/(K mol) for $\\ce{NO2}$, find ΔS in J/(K mol).',
			answer: 176,
			tolerance: 0.5,
			unit: 'J/(K mol)',
			explain:
				'$\\Delta S = 2 \\times 240 - 304 = +176$ J/(K mol): one gas molecule becomes two, so entropy rises.'
		},
		{
			kind: 'choice',
			question: 'Which change has a negative ΔS for the system?',
			choices: [
				{ text: 'water freezing', correct: true },
				{ text: 'ice melting' },
				{ text: '$\\ce{CaCO3 -> CaO + CO2}$' }
			],
			explain:
				'Freezing locks molecules into an ordered solid, so there are fewer ways to arrange them.'
		}
	]
};

export default lesson;
