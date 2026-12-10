import type { Entity, Tone } from '@dfs/engine';
import { burner } from '@dfs/kit-chem-2d';
import { panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-thermodynamics/05-formation-and-combustion.md
 * Level pictures, cycles and the bar chart are math-2d segments, rects and
 * text. The formation picture is to scale (0.5 units per kJ/mol, zero at
 * y 150); the ethanol cycle too (300 units for 1644.4 kJ/mol).
 *
 * Numbers (checked with python3; ΔfH° kJ/mol: CO2 −393.5, H2O(l) −285.8,
 * CH4 −74.8, C2H5OH(l) −277.7, C4H10 −125.6, C2H2 +227.4):
 * ethanol ΔcH° = 2(−393.5) + 3(−285.8) + 277.7 = −1366.7; methane −890.3;
 * butane −2877.4; hydrogen −285.8. Per gram 142.9, 55.6, 29.7, 49.6 kJ/g.
 * Methane ΔfH° from combustion: −393.5 + 2(−285.8) + 890.3 = −74.8.
 */

type Entities = Record<string, Entity>;

function arrow(
	id: string,
	x: number,
	y1: number,
	y2: number,
	label: string,
	side: 1 | -1,
	tone: Tone = 'unknown'
): Entities {
	return {
		[id]: segment(x, y1, x, y2, { arrow: 'end', width: 3, tone }),
		[`${id}L`]: text(x + side * 12, (y1 + y2) / 2, label, {
			size: 17,
			tone,
			anchor: side > 0 ? 'start' : 'end'
		})
	};
}

// ── Steps 2–3: formation enthalpies as heights ─────────────────────────────
const ZERO = 150;
const LEVELS: [string, string, number, number][] = [
	['c2h2', '$\\ce{C2H2(g)}$', 227.4, 110],
	['ch4', '$\\ce{CH4(g)}$', -74.8, 230],
	['etoh', '$\\ce{C2H5OH(l)}$', -277.7, 350],
	['h2o', '$\\ce{H2O(l)}$', -285.8, 470],
	['co2', '$\\ce{CO2(g)}$', -393.5, 590]
];
const signed = (v: number) => (v > 0 ? `+${v.toFixed(1)}` : `−${(-v).toFixed(1)}`);

function seaLevel(bottom: string, bottomTone: Tone = 'ink', solidZero = false): Entities {
	const out: Entities = {
		zero: segment(90, ZERO, 760, ZERO, {
			width: solidZero ? 3 : 2,
			dashed: !solidZero,
			tone: solidZero ? 'result' : 'muted'
		}),
		zeroL: text(760, ZERO - 20, 'elements in their standard states: 0', {
			size: 15,
			tone: 'muted',
			anchor: 'end'
		})
	};
	for (const [id, f, v, x] of LEVELS) {
		const y = ZERO - v * 0.5;
		out[`${id}D`] = segment(x + 40, ZERO, x + 40, y, { width: 1.5, dashed: true, tone: 'muted' });
		out[`${id}Lv`] = segment(x, y, x + 80, y, { width: 4, tone: v > 0 ? 'error' : 'blue' });
		// Above the zero line, the labels go beside the level, clear of its drop line.
		const lx = v > 0 ? x + 88 : x + 40;
		const anchor = v > 0 ? 'start' : 'middle';
		out[`${id}F`] = text(lx, v > 0 ? y : y + 22, f, { size: 16, anchor });
		out[`${id}V`] = text(lx, v > 0 ? y + 22 : y + 44, signed(v), {
			size: 15,
			tone: 'muted',
			anchor
		});
	}
	out.bottom = text(400, 418, bottom, { size: 17, tone: bottomTone });
	return out;
}

const CO2_FORM = '$\\ce{C(s) + O2(g) -> CO2(g)}$   $\\Delta_f H^\\circ = -393.5$ kJ/mol';

// ── Step 4: the ethanol cycle ──────────────────────────────────────────────
const K = 300 / 1644.4;
const Y_EL = 70;
const Y_R = Y_EL + 277.7 * K; // 121
const Y_P = Y_EL + 1644.4 * K; // 370

function cycle(): Entities {
	return {
		el: segment(40, Y_EL, 400, Y_EL, { width: 4 }),
		elL: text(220, Y_EL - 22, '$\\ce{2C(s) + 3H2(g) + 7/2O2(g)}$', { size: 17 }),
		re: segment(40, Y_R, 240, Y_R, { width: 4 }),
		reL: text(150, Y_R + 24, '$\\ce{C2H5OH(l) + 3O2(g)}$', { size: 16 }),
		pr: segment(40, Y_P, 400, Y_P, { width: 4 }),
		prL: text(220, Y_P + 24, '$\\ce{2CO2(g) + 3H2O(l)}$', { size: 17 }),
		...arrow('up', 230, Y_R, Y_EL, '+277.7', 1, 'error'),
		...arrow('dn', 380, Y_EL, Y_P, '−1644.4', 1, 'blue'),
		...arrow('dc', 55, Y_R, Y_P, '$\\Delta_c H^\\circ = -1366.7$', 1, 'result'),
		work: panel(
			480,
			70,
			290,
			[
				'Products:',
				'$2(-393.5) + 3(-285.8)$',
				'$= -1644.4$',
				'Reactants: $-277.7 + 3(0)$',
				'$\\Delta H = -1644.4 - (-277.7)$',
				'$= -1366.7$ kJ/mol'
			],
			{ title: 'Products − reactants', size: 16, highlight: 5 }
		)
	};
}

// ── Step 5: fuels compared ─────────────────────────────────────────────────
interface Fuel {
	name: string;
	short: string;
	eq: string;
	dfh: string;
	dch: string;
	m: string;
	perg: number;
}

const FUELS: Record<string, Fuel> = {
	hydrogen: {
		name: 'Hydrogen',
		short: '$\\ce{H2}$',
		eq: '$\\ce{H2(g) + 1/2O2(g) -> H2O(l)}$',
		dfh: '0 (an element)',
		dch: '−285.8',
		m: '2.0',
		perg: 142.9
	},
	methane: {
		name: 'Methane',
		short: '$\\ce{CH4}$',
		eq: '$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$',
		dfh: '−74.8',
		dch: '−890.3',
		m: '16.0',
		perg: 55.6
	},
	ethanol: {
		name: 'Ethanol',
		short: '$\\ce{C2H5OH}$',
		eq: '$\\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}$',
		dfh: '−277.7',
		dch: '−1366.7',
		m: '46.0',
		perg: 29.7
	},
	butane: {
		name: 'Butane (LPG)',
		short: '$\\ce{C4H10}$',
		eq: '$\\ce{C4H10(g) + 13/2O2(g) -> 4CO2(g) + 5H2O(l)}$',
		dfh: '−125.6',
		dch: '−2877.4',
		m: '58.0',
		perg: 49.6
	}
};
const ORDER = ['hydrogen', 'methane', 'ethanol', 'butane'];

function fuels(key: string) {
	const k = FUELS[key] ? key : 'ethanol';
	const f = FUELS[k]!;
	const out: Entities = {
		eq: text(400, 60, f.eq, { size: 20 }),
		card: panel(
			60,
			110,
			380,
			[
				`ΔfH° of fuel: ${f.dfh}`,
				`$\\Delta_c H^\\circ$ = ${f.dch} kJ/mol`,
				`Molar mass: ${f.m} g/mol`,
				`Heat per gram: ${f.perg.toFixed(1)} kJ/g`
			],
			{ title: f.name, size: 18, highlight: 3 }
		),
		chartT: text(625, 110, 'Heat per gram (kJ/g)', { size: 15, tone: 'muted' })
	};
	ORDER.forEach((id, i) => {
		const g = FUELS[id]!;
		const x = 500 + 70 * i;
		const h = g.perg * 1.6;
		const tone: Tone = id === k ? 'accent' : 'muted';
		out[`b${i}`] = rect(x - 25, 380 - h, 50, h, { tone, fill: 0.45, width: 2 });
		out[`bv${i}`] = text(x, 380 - h - 14, g.perg.toFixed(1), { size: 15, tone });
		out[`bn${i}`] = text(x, 402, g.short, { size: 15 });
	});
	const dfhMetric = f.dfh.startsWith('0') ? '0 kJ/mol' : `${f.dfh} kJ/mol`;
	return {
		scene: { entities: out },
		metrics: { dfh: dfhMetric, dch: `${f.dch} kJ/mol`, perg: `${f.perg.toFixed(1)} kJ/g` }
	};
}

// ── Step 6: methane from combustion data ───────────────────────────────────
function triangle(revealed: boolean): Entities {
	const out: Entities = {
		tl: text(170, 110, '$\\ce{C(s) + 2H2(g) + 2O2(g)}$', { size: 18 }),
		tr: text(630, 110, '$\\ce{CH4(g) + 2O2(g)}$', { size: 18 }),
		bt: text(400, 330, '$\\ce{CO2(g) + 2H2O(l)}$', { size: 18 }),
		form: segment(310, 110, 520, 110, { arrow: 'end', width: 3, tone: 'unknown' }),
		formL: text(415, 85, revealed ? '$\\Delta_f H^\\circ = -74.8$' : '$\\Delta_f H^\\circ = ?$', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		}),
		left: segment(190, 140, 330, 305, { arrow: 'end', width: 3, tone: 'blue' }),
		leftL: text(245, 240, '$-393.5 + 2(-285.8)$', { size: 17, anchor: 'end', tone: 'blue' }),
		right: segment(610, 140, 470, 305, { arrow: 'end', width: 3, tone: 'blue' }),
		rightL: text(555, 240, '−890.3', { size: 17, anchor: 'start', tone: 'blue' })
	};
	if (revealed) {
		out.w1 = text(400, 380, '$x + (-890.3) = -393.5 + 2(-285.8)$', { size: 18 });
		out.w2 = text(400, 412, '$x = -965.1 + 890.3 = -74.8$ kJ/mol', { size: 18, tone: 'result' });
	}
	return out;
}

// ── Step 7: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		r1: text(
			400,
			130,
			'$\\Delta H = \\Sigma\\Delta_f H^\\circ(\\text{products}) - \\Sigma\\Delta_f H^\\circ(\\text{reactants})$',
			{ size: 20 }
		),
		r2: text(
			400,
			210,
			'$\\Delta H = \\Sigma\\Delta_c H^\\circ(\\text{reactants}) - \\Sigma\\Delta_c H^\\circ(\\text{products})$',
			{ size: 20 }
		),
		r3: text(400, 290, 'Elements in their standard states: $\\Delta_f H^\\circ = 0$', { size: 19 }),
		r4: text(400, 360, 'Not sure which way? Draw the cycle.', { size: 20, tone: 'result' })
	};
}

const ETOH = { dfh: '−277.7 kJ/mol', dch: '?', perg: '?' };

const lesson: LessonInput = {
	id: 'formation-and-combustion',
	title: 'Enthalpies of formation and combustion',
	summary:
		'India’s E20 petrol is one-fifth ethanol. With one short table of formation enthalpies you can work out the heat of burning ethanol, or of almost any reaction you like.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['hess-law'],
	metrics: [
		{ key: 'dfh', label: 'ΔfH° of fuel' },
		{ key: 'dch', label: 'ΔcH° of fuel' },
		{ key: 'perg', label: 'Heat per gram' }
	],
	goals: [
		{
			text: 'Define the standard enthalpy of formation, and say why it is zero for elements',
			step: 3
		},
		{ text: 'Find ΔH of a reaction from formation enthalpies: products − reactants', step: 4 },
		{ text: 'Define the standard enthalpy of combustion and compare fuels per gram', step: 5 },
		{ text: 'Find an enthalpy of formation from combustion data', step: 6 }
	],
	steps: [
		{
			short: 'E20 petrol',
			chapter: 'problem',
			title: 'How much heat does burning ethanol give?',
			body: [
				'Many petrol pumps in India now sell E20: petrol mixed with 20 % ethanol, $\\ce{C2H5OH}$, made from sugarcane. Ethanol also burns in spirit lamps. How much heat does one mole of it give out?',
				'You could measure it. But chemists need ΔH for millions of reactions, far too many to measure and list one by one. Is there a shortcut?'
			],
			callout: {
				kind: 'concept',
				text: 'Ethanol burns completely like this when there is plenty of air. Check the balance: 2 C, 6 H and 7 O on each side.'
			},
			changes: ['+ spirit lamp burning ethanol', '+ the equation with ΔH = ?', '+ the question'],
			metrics: { dfh: '?', dch: '?', perg: '?' },
			scene: {
				entities: {
					lamp: burner('lamp', 150, 380, { flame: 1, label: 'ethanol' }),
					eq: text(500, 110, '$\\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}$', { size: 19 }),
					ask: text(500, 170, '$\\Delta H = ?$', { size: 24, tone: 'unknown' }),
					e20: text(500, 250, 'E20 petrol: 20 % ethanol', { size: 17, tone: 'muted' }),
					many: text(500, 310, 'Millions of possible reactions…', { size: 18 }),
					q: text(500, 345, 'Can one short table cover them all?', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Sea level',
			chapter: 'explore',
			title: 'Enthalpy of formation: height above or below the elements',
			body: [
				'The <b>standard enthalpy of formation</b>, $\\Delta_f H^\\circ$, is the enthalpy change when <b>1 mole of a compound is made from its elements</b>, each in its standard state (its normal form at 298 K and 100 kPa). For carbon dioxide: $\\ce{C(s) + O2(g) -> CO2(g)}$, −393.5 kJ/mol.',
				'Think of the elements as sea level. Most compounds sit below it: they are lower in enthalpy than their elements. A few, like ethyne (acetylene), sit above.'
			],
			callout: {
				kind: 'insight',
				text: 'Every reaction moves atoms from one compound to others. So if you know where every compound sits relative to the elements, you know ΔH for any reaction between them.'
			},
			changes: [
				'− lamp and equation',
				'+ zero line for the elements',
				'+ five compounds at their formation enthalpies'
			],
			metrics: ETOH,
			scene: { entities: seaLevel(CO2_FORM) }
		},
		{
			short: 'Elements are zero',
			chapter: 'predict',
			title: 'What is ΔfH° for oxygen gas?',
			body: [
				'Oxygen gas, $\\ce{O2(g)}$, is how oxygen normally exists at 298 K and 100 kPa. What is its standard enthalpy of formation?'
			],
			revealBody: [
				'Making $\\ce{O2(g)}$ from its element in its standard state means making $\\ce{O2(g)}$ from $\\ce{O2(g)}$: <b>no change at all</b>. So $\\Delta_f H^\\circ = 0$ for every element in its standard state: $\\ce{O2(g)}$, $\\ce{H2(g)}$, $\\ce{C}$(graphite), $\\ce{Fe(s)}$.'
			],
			callout: {
				kind: 'warn',
				text: 'Zero only for the standard state. Ozone, $\\ce{O3}$, oxygen atoms and diamond are not the standard forms, so their ΔfH° is not zero.'
			},
			changes: ['~ the bottom line asks about O2', '~ (after you answer) O2 sits on the zero line'],
			metrics: ETOH,
			predict: {
				question: 'ΔfH° of $\\ce{O2(g)}$ is…',
				choices: [
					{
						text: '+496 kJ/mol, the energy to break O=O',
						hint: 'Breaking O=O gives oxygen atoms, not $\\ce{O2}$. Formation means making $\\ce{O2(g)}$ from the element in its standard state, which is $\\ce{O2(g)}$ itself.'
					},
					{ text: '0 kJ/mol', correct: true },
					{
						text: '−496 kJ/mol, the energy released making O=O',
						hint: 'There are no atoms to start from. The standard state of oxygen is already $\\ce{O2(g)}$, so nothing has to happen.'
					}
				]
			},
			scene: { entities: seaLevel('$\\ce{O2(g)}$: $\\Delta_f H^\\circ = ?$', 'unknown') },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: seaLevel(
									'$\\ce{O2(g)}$: $\\Delta_f H^\\circ = 0$, already an element',
									'result',
									true
								)
							}
						}
					: {}
		},
		{
			short: 'Through the elements',
			chapter: 'derive',
			title: 'ΔH = formation of products − formation of reactants',
			body: [
				'Take a detour through the elements. First un-make the reactants into elements: that reverses their formation, so it costs $+277.7$ kJ (the oxygen is already an element: 0). Then make the products from those elements: $2(-393.5) + 3(-285.8) = -1644.4$ kJ.',
				'By Hess’s law the direct route gives the same total: $-1644.4 + 277.7 = $ <b>−1366.7 kJ/mol</b>. In general, <b>ΔH = ΣΔfH°(products) − ΣΔfH°(reactants)</b>, where Σ means "add up".'
			],
			callout: {
				kind: 'tip',
				text: 'Multiply each ΔfH° by its number in the equation: 2 moles of $\\ce{CO2}$ means $2 \\times (-393.5)$.'
			},
			changes: ['− level picture', '+ cycle through the elements', '+ working'],
			metrics: { dfh: '−277.7 kJ/mol', dch: '−1366.7 kJ/mol', perg: '?' },
			scene: { entities: cycle() }
		},
		{
			short: 'Which fuel?',
			chapter: 'explore',
			title: 'Enthalpy of combustion: fuels compared',
			body: [
				'The <b>standard enthalpy of combustion</b>, $\\Delta_c H^\\circ$, is the enthalpy change when <b>1 mole of a substance burns completely in oxygen</b> under standard conditions. Every value here comes from the formation table, using products − reactants.',
				'Switch between the fuels. Butane gives the most per mole, but hydrogen gives by far the most <b>per gram</b>. Ethanol already contains an oxygen atom, so it is partly burnt: it gives only about 30 kJ/g. That is why an E20 car goes a little less far on each litre.'
			],
			callout: {
				kind: 'insight',
				text: '$\\Delta_c H^\\circ$ of hydrogen and $\\Delta_f H^\\circ$ of water are the same number, −285.8 kJ/mol, because they describe the same reaction.'
			},
			changes: [
				'− cycle',
				'+ fuel card',
				'+ heat-per-gram bar chart',
				'+ switch: hydrogen, methane, ethanol, butane'
			],
			metrics: fuels('ethanol').metrics,
			interact: {
				kind: 'toggle',
				key: 'fuel',
				label: 'Fuel',
				value: 'ethanol',
				options: [
					{ value: 'hydrogen', label: 'Hydrogen' },
					{ value: 'methane', label: 'Methane' },
					{ value: 'ethanol', label: 'Ethanol' },
					{ value: 'butane', label: 'Butane (LPG)' }
				]
			},
			scene: fuels('ethanol').scene,
			live: (v) => fuels(String(v.fuel))
		},
		{
			short: 'Formation from burning',
			chapter: 'technique',
			title: 'Your turn: ΔfH° of methane from combustion data',
			body: [
				'Carbon and hydrogen won’t react cleanly to make methane, so its ΔfH° can’t be measured directly. But all three of them burn easily: carbon −393.5, hydrogen −285.8 and methane −890.3 kJ/mol.',
				'Both routes from the top left reach $\\ce{CO2}$ and water. Use the cycle to find ΔfH° of methane, in kJ/mol.'
			],
			revealBody: [
				'Route 1 (burn the elements) = route 2 (make methane, then burn it): $x + (-890.3) = -393.5 + 2(-285.8) = -965.1$. So $x = $ <b>−74.8 kJ/mol</b>, the value in the table.'
			],
			callout: {
				kind: 'warn',
				text: 'With combustion data the rule turns round: ΔH = ΣΔcH°(reactants) − ΣΔcH°(products). Don’t memorise which way; draw the cycle and the arrows show you.'
			},
			changes: [
				'− fuel card and chart',
				'+ triangle cycle with combustion arrows',
				'~ (after you answer) the working'
			],
			metrics: { dfh: '?', dch: '−890.3 kJ/mol', perg: '55.6 kJ/g' },
			interact: {
				kind: 'input',
				prompt: 'ΔfH° of methane in kJ/mol (include the sign)',
				answer: -74.8,
				tolerance: 0.1,
				hints: [
					{
						values: [74.8],
						text: 'Right size. Methane sits below its elements: the elements burn to give more heat than methane does.'
					},
					{
						values: [-1855.4],
						text: 'Methane’s burning is the route you reverse, so its −890.3 changes sign.'
					},
					{
						values: [-965.1],
						text: 'That is route 1 alone. Now take away methane’s burning: x = −965.1 − (−890.3).'
					},
					{ values: [211], text: 'Hydrogen appears twice: 2 × (−285.8).' }
				],
				otherHint: 'x + (−890.3) = −393.5 + 2 × (−285.8). Solve for x.'
			},
			scene: { entities: triangle(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: triangle(true) },
							metrics: { dfh: '−74.8 kJ/mol', dch: '−890.3 kJ/mol', perg: '55.6 kJ/g' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>$\\Delta_f H^\\circ$:</b> enthalpy change making 1 mol of a compound from its elements in their standard states. Zero for those elements.</li><li><b>$\\Delta_c H^\\circ$:</b> enthalpy change when 1 mol of a substance burns completely in oxygen.</li><li>From formation data: ΔH = Σ(products) − Σ(reactants).</li><li>From combustion data: ΔH = Σ(reactants) − Σ(products).</li><li>Both come from Hess’s law. Multiply each value by its number in the equation.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: lattice energy. A Hess’s law cycle, the Born–Haber cycle, measures how strongly ions hold together in a crystal.'
			},
			changes: ['− triangle cycle', '+ the two rules and the zero rule'],
			metrics: { dfh: '−74.8 kJ/mol (methane)', dch: '−890.3 kJ/mol', perg: '55.6 kJ/g' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these has a standard enthalpy of formation that is NOT zero?',
			choices: [
				{ text: '$\\ce{N2(g)}$' },
				{ text: '$\\ce{Fe(s)}$' },
				{ text: '$\\ce{H2O(l)}$', correct: true },
				{ text: '$\\ce{C}$(graphite)' }
			],
			explain:
				'Elements in their standard states have $\\Delta_f H^\\circ = 0$; water is a compound.'
		},
		{
			kind: 'number',
			question:
				'Use $\\Delta_f H^\\circ$ values (kJ/mol): $\\ce{C2H2}$ +227.4, $\\ce{CO2}$ −393.5, $\\ce{H2O(l)}$ −285.8. Find ΔH for $\\ce{C2H2 + 5/2O2 -> 2CO2 + H2O(l)}$ in kJ/mol (include the sign).',
			answer: -1300.2,
			tolerance: 0.5,
			unit: 'kJ/mol',
			explain:
				'Σ(products) − Σ(reactants) $= [2(-393.5) + (-285.8)] - [227.4 + 0] = -1300.2$ kJ/mol.'
		},
		{
			kind: 'choice',
			question:
				'Why is $\\Delta_c H^\\circ$ of hydrogen equal to $\\Delta_f H^\\circ$ of liquid water?',
			choices: [
				{
					text: 'Burning 1 mol of $\\ce{H2}$ makes 1 mol of water from its elements',
					correct: true
				},
				{ text: 'Both are always zero' },
				{ text: 'Hydrogen and water have the same molar mass' }
			],
			explain:
				'$\\ce{H2(g) + 1/2O2(g) -> H2O(l)}$ fits both definitions, so both are −285.8 kJ/mol.'
		}
	]
};

export default lesson;
