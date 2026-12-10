import type { Entity, Tone } from '@dfs/engine';
import { burner, glass, molecule } from '@dfs/kit-chem-2d';
import { panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-thermodynamics/01-enthalpy-change.md
 * Enthalpy diagrams have no kit entity: they are level segments with text
 * labels, a vertical axis segment and a ΔH arrow segment. Diagram ids
 * (axis, rLv, pLv, dhA…) stay fixed so levels slide between steps.
 *
 * Numbers (checked with python3): CH4 + 2O2 → CO2 + 2H2O(l) −890 kJ/mol
 * (data book −890.3); with steam −802 (difference 88 = 2 × 44.0).
 * CH4 = 16.0 g/mol; n mol → 890n kJ (0.5…3 mol → 445…2670 kJ).
 * CaCO3 → CaO + CO2: −635.1 − 393.5 + 1206.9 = +178.3 ≈ +178 kJ/mol.
 * Ice melting +6.01 ≈ +6.0 kJ/mol.
 */

type Entities = Record<string, Entity>;

const DH = 890;
const EXO = '− (exothermic)';
const ENDO = '+ (endothermic)';
const MINUS = '−';

/** A horizontal enthalpy level with its label above. */
function level(id: string, x1: number, x2: number, y: number, label: string, below = false) {
	return {
		[id]: segment(x1, y, x2, y, { width: 4 }),
		[`${id}L`]: text((x1 + x2) / 2, below ? y + 24 : y - 22, label, { size: 17 })
	};
}

/** A vertical ΔH arrow from y1 to y2 at x, label to one side. */
function dhArrow(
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

const axis = (): Entities => ({
	axis: segment(90, 410, 90, 60, { arrow: 'end', width: 2.5 }),
	axisL: text(104, 40, 'Enthalpy, H', { size: 16, tone: 'muted', anchor: 'start' })
});

const guide = (x1: number, x2: number, y: number) =>
	segment(x1, y, x2, y, { width: 1.5, dashed: true, tone: 'muted' });

// ── Steps 3 and 4: the enthalpy diagram ────────────────────────────────────
interface Case {
	r: string;
	p: string;
	yR: number;
	yP: number;
	dh: string;
	note: string;
	metrics: Record<string, string>;
}

const CASES: Record<string, Case> = {
	methane: {
		r: '$\\ce{CH4 + 2O2}$',
		p: '$\\ce{CO2 + 2H2O}$',
		yR: 130,
		yP: 330,
		dh: '−890 kJ/mol',
		note: 'Surroundings get warmer',
		metrics: { sign: EXO, dh: '−890 kJ/mol', heat: '890 kJ' }
	},
	chuna: {
		r: '$\\ce{CaCO3}$',
		p: '$\\ce{CaO + CO2}$',
		yR: 300,
		yP: 170,
		dh: '+178 kJ/mol',
		note: 'Surroundings get colder: the kiln must keep heating',
		metrics: { sign: ENDO, dh: '+178 kJ/mol', heat: '−178 kJ' }
	},
	ice: {
		r: '$\\ce{H2O(s)}$',
		p: '$\\ce{H2O(l)}$',
		yR: 280,
		yP: 200,
		dh: '+6.0 kJ/mol',
		note: 'Surroundings get colder: your drink cools',
		metrics: { sign: ENDO, dh: '+6.0 kJ/mol', heat: '−6.0 kJ' }
	}
};

function diagram(c: Case, bottom: string, extra: Entities = {}): Entities {
	return {
		...axis(),
		...level('rLv', 150, 330, c.yR, c.r),
		...level('pLv', 450, 630, c.yP, c.p),
		guide: guide(330, 700, c.yR),
		...dhArrow('dhA', 680, c.yR, c.yP, c.dh, -1),
		bottom: text(400, 405, bottom, { size: 18 }),
		...extra
	};
}

function whichSign(revealed: boolean): Entities {
	const m = CASES.methane!;
	if (revealed)
		return diagram(m, '$\\Delta H = H_\\text{products} - H_\\text{reactants}$', {
			heatOut: text(540, 362, 'heat out to the surroundings', { size: 15, tone: 'error' })
		});
	return {
		...axis(),
		...level('rLv', 150, 330, m.yR, m.r),
		...level('pLv', 450, 630, m.yR, m.p),
		ask: text(390, 130, '?', { size: 40, tone: 'unknown' }),
		bottom: text(400, 405, '$\\Delta H = H_\\text{products} - H_\\text{reactants}$', { size: 18 })
	};
}

function upOrDown(key: string) {
	const c = CASES[key] ?? CASES.methane!;
	return {
		scene: {
			entities: diagram(c, c.note, {
				scale: text(775, 372, 'not to scale', { size: 14, tone: 'muted', anchor: 'end' })
			})
		},
		metrics: c.metrics
	};
}

// ── Step 5: burn more gas ──────────────────────────────────────────────────
const fmtN = (n: number) => `${Number(n.toFixed(1))}`;

function burnMore(n: number) {
	const count = Math.round(n * 2);
	const heat = Math.round(n * DH);
	const h = (heat / 2670) * 300;
	const out: Entities = {
		molT: text(210, 100, 'Methane burned', { size: 18 }),
		molK: text(210, 345, 'each = 0.5 mol (8.0 g)', { size: 15, tone: 'muted' })
	};
	for (let i = 0; i < count; i++) {
		const x = 130 + 80 * (i % 3);
		const y = i < 3 ? 175 : 275;
		out[`m${i}`] = molecule(x, y, 'methane', { mode: 'ball', r: 13, spread: 0.55 });
	}
	out.work = panel(
		380,
		110,
		240,
		[
			`Moles: ${fmtN(n)} mol`,
			`Mass: ${(n * 16).toFixed(1)} g`,
			`Heat out = ${fmtN(n)} × 890 kJ`,
			`= ${heat} kJ`,
			`$\\Delta H = ${MINUS}890$ kJ/mol`
		],
		{ title: 'Burning methane', size: 17, highlight: 4 }
	);
	out.bar = rect(660, 400 - h, 80, h, { tone: 'error', fill: 0.4, width: 2 });
	out.barV = text(700, 400 - h - 18, `${heat} kJ`, { size: 17, tone: 'error' });
	out.barL = text(700, 420, 'heat out', { size: 15 });
	return {
		scene: { entities: out },
		metrics: { sign: EXO, dh: '−890 kJ/mol', heat: `${heat} kJ` }
	};
}

// ── Step 6: run it backwards ───────────────────────────────────────────────
function backwards(): Entities {
	const m = CASES.methane!;
	return {
		...axis(),
		...level('rLv', 150, 330, m.yR, m.r),
		...level('pLv', 450, 630, m.yP, m.p),
		guide: guide(330, 580, m.yR),
		guide2: guide(390, 450, m.yP),
		...dhArrow('dhA', 400, m.yR, m.yP, 'forward: −890', -1),
		...dhArrow('upA', 560, m.yP, m.yR, 'backward: +890', 1, 'result'),
		bottom: text(400, 405, '$\\ce{CO2 + 2H2O -> CH4 + 2O2}$   $\\Delta H = +890$ kJ/mol', {
			size: 18
		})
	};
}

// ── Step 7: states matter ──────────────────────────────────────────────────
function states(): Entities {
	return {
		...level('rLv', 70, 250, 100, '$\\ce{CH4(g) + 2O2(g)}$'),
		...level('pLv', 120, 280, 260, '$\\ce{CO2(g) + 2H2O(g)}$', true),
		lq: segment(300, 340, 470, 340, { width: 4 }),
		lqL: text(385, 364, '$\\ce{CO2(g) + 2H2O(l)}$', { size: 17 }),
		guide: guide(250, 470, 100),
		...dhArrow('dhA', 140, 100, 260, '−802 kJ/mol', 1),
		...dhArrow('upA', 460, 100, 340, '−890 kJ/mol', -1),
		...dhArrow('vap', 290, 260, 340, '88 = 2 × 44', 1, 'accent'),
		std: panel(
			500,
			60,
			270,
			['298 K (25 °C)', '100 kPa (1 bar)', 'States: (s), (l), (g)', 'Written $\\Delta H^\\circ$'],
			{ title: 'Standard conditions', size: 17 }
		)
	};
}

// ── Step 8: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	const side = (id: string, dx: number, exo: boolean): Entities => {
		const yR = exo ? 130 : 290;
		const yP = exo ? 290 : 130;
		return {
			[`${id}T`]: text(210 + dx, 60, exo ? 'Exothermic' : 'Endothermic', { size: 20 }),
			[`${id}R`]: segment(80 + dx, yR, 190 + dx, yR, { width: 4 }),
			[`${id}RL`]: text(135 + dx, yR - 20, 'reactants', { size: 15 }),
			[`${id}P`]: segment(230 + dx, yP, 340 + dx, yP, { width: 4 }),
			[`${id}PL`]: text(285 + dx, yP - 20, 'products', { size: 15 }),
			...dhArrow(`${id}A`, 210 + dx, yR, yP, exo ? '$\\Delta H < 0$' : '$\\Delta H > 0$', 1),
			[`${id}C`]: text(210 + dx, 335, exo ? 'surroundings warm up' : 'surroundings cool down', {
				size: 16,
				bold: false
			})
		};
	};
	return {
		...side('ex', 0, true),
		...side('en', 380, false),
		bottom: text(400, 400, '$\\Delta H = H_\\text{products} - H_\\text{reactants}$', { size: 20 })
	};
}

const lesson: LessonInput = {
	id: 'enthalpy-change',
	title: 'Enthalpy change: ΔH',
	summary:
		'A gas stove’s data book says −890 kJ/mol. Find out why heat coming out gets a minus sign, and what one number tells you about any amount of fuel.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['exothermic-and-endothermic', 'the-mole'],
	metrics: [
		{ key: 'sign', label: 'Sign of ΔH' },
		{ key: 'dh', label: 'ΔH' },
		{ key: 'heat', label: 'Heat to surroundings' }
	],
	goals: [
		{ text: 'Define enthalpy, the system and the surroundings', step: 2 },
		{
			text: 'Say why an exothermic change has a negative ΔH and an endothermic one a positive ΔH',
			step: 4
		},
		{
			text: 'Scale ΔH with the amount reacting, and flip its sign for the reverse reaction',
			step: 6
		},
		{
			text: 'Write a thermochemical equation with state symbols and standard conditions',
			step: 7
		}
	],
	steps: [
		{
			short: 'Gas stove',
			chapter: 'problem',
			title: 'What does "−890 kJ/mol" mean?',
			body: [
				'Many kitchens cook on piped natural gas, which is mostly methane, $\\ce{CH4}$. A chemistry data book writes its burning like this, with "$\\Delta H = -890$ kJ/mol" beside it.',
				'The flame plainly gives out heat. So why is there a <b>minus sign</b>? What does "per mol" count? And what is H?'
			],
			callout: {
				kind: 'concept',
				text: 'kJ means kilojoule, 1000 joules. Warming 1 litre of water by 1 °C takes about 4.2 kJ.'
			},
			changes: [
				'+ gas burner heating water',
				'+ the equation with ΔH = −890 kJ/mol',
				'+ three questions'
			],
			metrics: { sign: '?', dh: '?', heat: '?' },
			scene: {
				entities: {
					stove: burner('bunsen', 150, 410, { flame: 1, air: true }),
					pan: glass('beaker', 150, 225, { fill: 0.6, w: 110, h: 110 }),
					eq: text(530, 90, '$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$', { size: 20 }),
					dhT: text(530, 150, '$\\Delta H = -890$ kJ/mol', { size: 22 }),
					q1: text(530, 240, 'Why a minus sign?', { size: 20, tone: 'unknown' }),
					q2: text(530, 290, 'Per mole of what?', { size: 20, tone: 'unknown' }),
					q3: text(530, 340, 'What is H?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'System and surroundings',
			chapter: 'explore',
			title: 'Chemicals store energy: enthalpy, H',
			body: [
				'Every substance stores energy, in its bonds and in the motion of its particles. When a change happens at constant pressure, the energy that comes out or goes in is heat. This stored energy is called <b>enthalpy</b>, symbol $H$.',
				'We split the world in two. The <b>system</b> is the reacting chemicals. The <b>surroundings</b> are everything else: the water, the pan, the air, you.',
				'Nobody can measure $H$ itself, only how much it changes: $\\Delta H$, said "delta H". The Greek letter Δ means "change in".'
			],
			callout: {
				kind: 'concept',
				text: 'Constant pressure means open to the air, like a pan on a stove or a beaker on a bench. Most reactions you meet happen this way.'
			},
			changes: [
				'− stove and questions',
				'+ system inside a dashed box, surroundings outside',
				'+ enthalpy card'
			],
			metrics: { sign: '?', dh: '?', heat: '?' },
			scene: {
				entities: {
					pan: glass('beaker', 220, 340, {
						fill: 0.55,
						w: 110,
						h: 120,
						liquid: 'teal',
						bubbles: 6,
						phase: 0.3
					}),
					sys: rect(130, 175, 180, 195, { fill: 0, dashed: true, width: 2, tone: 'muted' }),
					sysL: text(220, 150, 'system: the reacting chemicals', { size: 16 }),
					h1: segment(316, 230, 366, 210, { arrow: 'end', width: 2.5, tone: 'error' }),
					h2: segment(316, 272, 370, 272, { arrow: 'end', width: 2.5, tone: 'error' }),
					h3: segment(316, 314, 366, 334, { arrow: 'end', width: 2.5, tone: 'error' }),
					surL: text(220, 405, 'surroundings: the water, pan, air, you…', { size: 16 }),
					card: panel(
						400,
						120,
						370,
						[
							'Energy stored in the chemicals',
							'In bonds and moving particles',
							'Heat flow at constant pressure',
							'We can only measure changes: ΔH'
						],
						{ title: 'Enthalpy, H', size: 17 }
					)
				}
			}
		},
		{
			short: 'Which sign?',
			chapter: 'predict',
			title: 'Heat comes out. Is ΔH positive or negative?',
			body: [
				'$\\Delta H$ is defined as the enthalpy of the products minus the enthalpy of the reactants. When methane burns, heat flows out of the chemicals into the pan and the air.',
				'So for burning methane, is $\\Delta H$ positive or negative?'
			],
			revealBody: [
				'The products sit <b>lower</b> than the reactants. The chemicals lost 890 kJ for every mole of methane, so $\\Delta H = -890$ kJ/mol.',
				'The 890 kJ is not lost. It went into the surroundings as heat: the pan, the water, the air.'
			],
			callout: {
				kind: 'warn',
				text: 'The sign is from the chemicals’ point of view. Negative ΔH means the chemicals lost energy and the surroundings got warmer.'
			},
			changes: [
				'+ enthalpy diagram',
				'+ reactants and products levels',
				'~ (after you answer) the products drop 890 kJ/mol below the reactants'
			],
			metrics: { sign: '?', dh: '?', heat: '?' },
			predict: {
				question: 'Burning methane gives out heat. Its ΔH is…',
				choices: [
					{
						text: 'positive, because heat is produced',
						hint: 'Heat is produced for the surroundings, but it leaves the chemicals. ΔH tracks the chemicals, and they end up with less.'
					},
					{ text: 'negative, because the chemicals end up with less energy', correct: true },
					{
						text: 'zero, because energy is never made or destroyed',
						hint: 'Total energy is conserved, but it moves: the chemicals lose 890 kJ and the surroundings gain 890 kJ. ΔH counts only the chemicals.'
					}
				]
			},
			scene: { entities: whichSign(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: whichSign(true) }, metrics: CASES.methane!.metrics } : {}
		},
		{
			short: 'Up or down?',
			chapter: 'explore',
			title: 'Exothermic goes down, endothermic goes up',
			body: [
				'Switch between the three changes. When the arrow points <b>down</b>, the chemicals lose energy: ΔH is negative and the change is <b>exothermic</b>. When it points <b>up</b>, they gain energy: ΔH is positive and the change is <b>endothermic</b>.',
				'Chuna (quicklime, $\\ce{CaO}$) is made by heating limestone, $\\ce{CaCO3}$, in a kiln at about 900 °C. The kiln must keep supplying heat, because the products hold 178 kJ/mol more enthalpy than the limestone.'
			],
			callout: {
				kind: 'insight',
				text: 'Melting ice is a physical change, but it has a ΔH too. That is why ice cools your drink: it takes heat from the drink.'
			},
			changes: [
				'+ switch: methane burns, making chuna, ice melts',
				'~ the levels and the ΔH arrow move'
			],
			metrics: upOrDown('methane').metrics,
			interact: {
				kind: 'toggle',
				key: 'change',
				label: 'Change',
				value: 'methane',
				options: [
					{ value: 'methane', label: 'Methane burns' },
					{ value: 'chuna', label: 'Making chuna' },
					{ value: 'ice', label: 'Ice melts' }
				]
			},
			scene: upOrDown('methane').scene,
			live: (v) => upOrDown(String(v.change))
		},
		{
			short: 'Burn more gas',
			chapter: 'explore',
			title: 'Burn twice as much, get twice the heat',
			body: [
				'"kJ/mol" means kilojoules for each mole of the equation as written: 1 mol of $\\ce{CH4}$ reacting with 2 mol of $\\ce{O2}$. Drag the slider to burn more or less methane.',
				'The heat given out grows in step with the amount: <b>heat = moles × 890 kJ</b>. But ΔH stays −890 kJ/mol, because it is always quoted per mole.'
			],
			callout: {
				kind: 'tip',
				text: 'One mole of methane is 16.0 g ($12.0 + 4 \\times 1.0$), so 8.0 g is 0.5 mol and gives out 445 kJ.'
			},
			changes: [
				'− enthalpy diagram',
				'+ methane molecules, 0.5 mol each',
				'+ working card and heat bar',
				'+ slider for moles burned'
			],
			metrics: burnMore(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'n', label: 'Methane burned (mol)', min: 0.5, max: 3, step: 0.5, value: 1 }
				]
			},
			scene: burnMore(1).scene,
			live: (v) => burnMore(Number(v.n))
		},
		{
			short: 'Run it backwards',
			chapter: 'prove',
			title: 'Reverse a reaction, flip the sign of ΔH',
			body: [
				'Imagine turning carbon dioxide and water back into methane and oxygen. Plants do something like this with sunlight. The chemicals must climb back up the same 890 kJ, so $\\Delta H = +890$ kJ/mol.',
				'Why exactly +890? If going back cost only 800 kJ, you could burn methane (get 890 kJ), remake it (pay 800 kJ) and keep 90 kJ every lap, forever. Energy would come from nowhere, and that <b>never happens</b>. So the two ΔH values are equal and opposite.'
			],
			callout: {
				kind: 'concept',
				text: 'This is the law of conservation of energy: energy can move and change form, but it is never made or destroyed.'
			},
			changes: [
				'− molecules, card and heat bar',
				'+ enthalpy diagram with a forward and a backward arrow',
				'+ the reverse equation'
			],
			metrics: { sign: '+ (backwards)', dh: '+890 kJ/mol', heat: '−890 kJ' },
			scene: { entities: backwards() }
		},
		{
			short: 'States matter',
			chapter: 'technique',
			title: 'Write the states, and the conditions',
			body: [
				'A thermochemical equation gives the state of every substance, because changing state changes H too. If the water comes out as steam, $2 \\times 44 = 88$ kJ stays in the steam, so only 802 kJ comes out as heat.',
				'Data-book values are measured under <b>standard conditions</b>: 298 K (25 °C) and 100 kPa (1 bar), with each substance in its normal state. They are written $\\Delta H^\\circ$, said "delta H standard". Some books write $\\Delta H^\\ominus$.'
			],
			callout: {
				kind: 'tip',
				text: 'Always write the state symbols (s), (l), (g) and (aq) in an equation that has a ΔH.'
			},
			changes: [
				'− the two arrows',
				'+ a steam level and a liquid-water level',
				'+ standard conditions card'
			],
			metrics: { sign: EXO, dh: '−890 kJ/mol (liquid water)', heat: '890 kJ' },
			scene: { entities: states() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Enthalpy</b> $H$ is the energy stored in chemicals; we measure only its change, $\\Delta H = H_\\text{products} - H_\\text{reactants}$.</li><li>Exothermic: chemicals lose energy, <b>ΔH is negative</b>, surroundings warm up.</li><li>Endothermic: chemicals gain energy, <b>ΔH is positive</b>, surroundings cool down.</li><li>ΔH is per mole of the equation as written: twice the moles, twice the heat.</li><li>Reverse the reaction, flip the sign. Always give state symbols; $\\Delta H^\\circ$ means 298 K and 100 kPa.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how do you actually measure ΔH? With a polystyrene cup and a thermometer.'
			},
			changes: ['− the three-level diagram', '+ exothermic and endothermic side by side'],
			metrics: { sign: '− exo, + endo', dh: '−890 kJ/mol (methane)', heat: '890 kJ per mol' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Ammonium nitrate dissolves in water and the beaker turns cold. The ΔH of dissolving is…',
			choices: [
				{ text: 'negative, because the beaker loses heat' },
				{ text: 'positive, because the chemicals take in energy', correct: true },
				{ text: 'zero, because no new substance forms' }
			],
			explain:
				'The chemicals take energy from the water, so they gain enthalpy: endothermic, ΔH positive.'
		},
		{
			kind: 'number',
			question:
				'$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$, ΔH = −890 kJ/mol. How many kJ of heat are given out when 24 g of methane ($M = 16.0$ g/mol) burns?',
			answer: 1335,
			tolerance: 1,
			unit: 'kJ',
			explain: '$24 \\div 16.0 = 1.5$ mol, and $1.5 \\times 890 = 1335$ kJ.'
		},
		{
			kind: 'choice',
			question:
				'$\\ce{CaCO3 -> CaO + CO2}$ has ΔH = +178 kJ/mol. What is ΔH for $\\ce{CaO + CO2 -> CaCO3}$?',
			choices: [
				{ text: '+178 kJ/mol' },
				{ text: '−178 kJ/mol', correct: true },
				{ text: '−356 kJ/mol' }
			],
			explain: 'Reverse the reaction, flip the sign.'
		}
	]
};

export default lesson;
