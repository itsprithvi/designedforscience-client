import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import {
	axes,
	counter,
	panel,
	plot,
	point,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-states-and-solutions/09-colligative-properties.md
 * Vapour pressure curves near 100 °C are plots (Antoine equation for water,
 * the solution's curve scaled by Raoult's x = 55.6 ÷ (55.6 + m)). The road,
 * close-ups and thermometer are built from rects, counters, segments and text.
 *
 * Numbers (python3): K_b = 0.512, K_f = 1.86 °C kg/mol. 100 + 0.512 m for
 * m = 0…2 → 100, 100.26, 100.51, 100.77, 101.02 °C. Salt 2 × 1.86 = 3.72.
 * Road: 100 ÷ 58.5 = 1.71 mol/kg, 2 × 1.86 × 1.71 = 6.36 → −6.4 °C.
 * Cooking water: 10 ÷ 58.5 = 0.171, 2 × 0.512 × 0.171 = 0.175 → 0.18 °C.
 */

type Entities = Record<string, Entity>;

const SYRUP = '#d99a2b';

/** Vapour pressure of water in kPa (Antoine, one set of constants so the curve is smooth near 100 °C). */
const vp = (T: number) => 10 ** (8.07131 - 1730.63 / (233.426 + T)) * 0.133322;

// ── Step 1: ice and syrup ───────────────────────────────────────────────────
function problemScene(): Entities {
	const out: Entities = {
		roadT: text(200, 200, 'Shimla road at −5 °C', { size: 18 }),
		road: rect(40, 280, 320, 50, { tone: 'muted', fill: 0.5, width: 1 }),
		ice: rect(40, 260, 320, 20, { tone: 'blue', fill: 0.25, width: 1 }),
		roadL: text(200, 360, 'salted ice melts at −5 °C', { size: 16 }),
		syrupT: text(590, 150, 'sugar syrup', { size: 18 }),
		syrup: glass('beaker', 590, 340, {
			w: 130,
			h: 150,
			fill: 0.6,
			liquid: SYRUP,
			liquidAlpha: 0.6,
			bubbles: 8
		}),
		syrupL: text(590, 366, 'boils above 100 °C', { size: 16 }),
		q: text(400, 412, 'One idea explains both: ?', { size: 20, tone: 'unknown' })
	};
	[60, 95, 130, 170, 205, 240, 280, 320, 345].forEach((x, i) => {
		out[`grain${i}`] = counter(x, 252 - (i % 2) * 4, { r: 5, tone: 'muted' });
	});
	return out;
}

// ── Steps 2–3: boiling point ────────────────────────────────────────────────
const BF: Frame = { x: 90, y: 70, w: 360, h: 290, xmin: 98, xmax: 102.5, ymin: 88, ymax: 112 };
const xWater = (m: number) => 55.6 / (55.6 + m);

function boilGraph(m: number): Entities {
	const Tb = 100 + 0.512 * m;
	return {
		bAxes: axes(BF, {
			xstep: 1,
			ystep: 4,
			xlabel: 'temperature (°C)',
			ylabel: 'vapour pressure (kPa)'
		}),
		air: segment(sx(BF, 98), sy(BF, 101.3), sx(BF, 102.5), sy(BF, 101.3), {
			width: 2,
			dashed: true,
			tone: 'muted'
		}),
		airL: text(sx(BF, 98) + 10, sy(BF, 101.3) - 14, 'air: 101 kPa', {
			size: 15,
			anchor: 'start',
			tone: 'muted'
		}),
		pure: plot(BF, sample(BF, vp, 60, 98, 102.5), { tone: 'blue', width: 3 }),
		pureL: text(sx(BF, 101.3) - 6, sy(BF, 108.5), 'pure water', {
			size: 15,
			anchor: 'end',
			tone: 'blue'
		}),
		soln: plot(
			BF,
			sample(BF, (T) => xWater(m) * vp(T), 60, 98, 102.5),
			{ tone: 'accent', width: 3 }
		),
		solnL: text(sx(BF, 100.6), sy(BF, 93), 'sugar solution', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		}),
		bp: point(BF, Tb, 101.3, { tone: 'result', r: 7 })
	};
}

function boiling(v: number) {
	const m = Math.max(0, Math.min(2, Math.round(v * 2) / 2));
	const dT = 0.512 * m;
	return {
		scene: {
			entities: {
				...boilGraph(m),
				card: panel(
					480,
					110,
					290,
					[
						`sugar: ${m} mol`,
						`molality $m$ = ${m} mol/kg`,
						`boils at: ${(100 + dT).toFixed(2)} °C`
					],
					{ title: 'Sugar in 1 kg of water', size: 17, highlight: 2 }
				)
			}
		},
		metrics: {
			m: `${m} mol/kg`,
			i: 1,
			dT: `${dT.toFixed(2)} °C`,
			T: `${(100 + dT).toFixed(2)} °C`
		}
	};
}

function whyScene(): Entities {
	const lo = xWater(1) * vp(100);
	return {
		...boilGraph(1),
		dp: segment(sx(BF, 100), sy(BF, 101.3), sx(BF, 100), sy(BF, lo), {
			width: 2.5,
			arrow: 'both',
			tone: 'error'
		}),
		dpLead: segment(sx(BF, 100), sy(BF, 97.4), sx(BF, 100), sy(BF, 99.2), {
			width: 1.2,
			dashed: true,
			tone: 'error'
		}),
		dpL: text(sx(BF, 100), sy(BF, 96.3), '$\\Delta p$', { size: 16, tone: 'error' }),
		dT: segment(sx(BF, 100), sy(BF, 101.3), sx(BF, 100.51) - 8, sy(BF, 101.3), {
			width: 2.5,
			arrow: 'both',
			tone: 'error'
		}),
		dTL: text(sx(BF, 100.51) + 12, sy(BF, 101.3) + 16, '$\\Delta T_b$', {
			size: 16,
			anchor: 'start',
			tone: 'error'
		}),
		why: panel(
			480,
			80,
			290,
			[
				'$\\Delta p = x_{solute} \\, p^\\circ$',
				'dilute: $x_{solute} \\approx n_{solute} \\div n_{water}$',
				'$n_{water}$ = 55.6 mol per kg',
				'so $\\Delta p \\propto m$, and $\\Delta T_b \\propto m$',
				'$\\Delta T_b = K_b \\, m$',
				'water: $K_b$ = 0.512 °C kg/mol'
			],
			{ title: 'Why $\\Delta T_b \\propto m$', size: 16, highlight: 4 }
		)
	};
}

// ── Step 4: freezing ────────────────────────────────────────────────────────
function freezeScene(): Entities {
	const out: Entities = {
		close: rect(60, 100, 350, 260, { fill: 0, width: 2 }),
		iceT: text(130, 84, 'ice', { size: 17 }),
		solT: text(330, 84, 'solution', { size: 17 })
	};
	for (let r = 0; r < 6; r++)
		for (let c = 0; c < 4; c++)
			out[`ice${r}${c}`] = counter(88 + c * 26 + (r % 2) * 13, 140 + r * 38, {
				r: 11,
				tone: 'blue'
			});
	const water: [number, number][] = [
		[280, 130],
		[330, 150],
		[385, 135],
		[300, 200],
		[355, 215],
		[280, 265],
		[345, 285],
		[390, 255],
		[290, 330],
		[375, 330]
	];
	water.forEach(([x, y], i) => (out[`w${i}`] = counter(x, y, { r: 11, tone: 'blue' })));
	const sugar: [number, number][] = [
		[315, 245],
		[392, 192],
		[333, 333]
	];
	sugar.forEach(([x, y], i) => (out[`su${i}`] = counter(x, y, { r: 14, tone: 'accent' })));
	Object.assign(out, {
		join: segment(250, 172, 222, 172, { arrow: 'end', width: 3, tone: 'blue' }),
		joinL: text(236, 152, 'joining', { size: 15, tone: 'blue' }),
		leave: segment(205, 290, 255, 290, { arrow: 'end', width: 3, tone: 'accent' }),
		leaveL: text(230, 312, 'leaving', { size: 15, tone: 'accent' }),
		frz: panel(
			440,
			90,
			330,
			[
				'pure water and ice balance at 0 °C',
				'solute: fewer molecules join the ice',
				'ice melts until it is colder',
				'$\\Delta T_f = K_f \\, m$',
				'water: $K_f$ = 1.86 °C kg/mol',
				'1 mol/kg sugar: freezes at −1.86 °C'
			],
			{ title: 'Freezing', size: 16, highlight: 3 }
		)
	});
	return out;
}

// ── Step 5: salt counts double ──────────────────────────────────────────────
const SPOTS: [number, number][] = [
	[120, 165],
	[215, 150],
	[305, 180],
	[140, 265],
	[235, 245],
	[310, 290]
];
function saltScene(revealed: boolean): Entities {
	const out: Entities = {
		boxS: rect(60, 110, 300, 220, { fill: 0, width: 2 }),
		boxN: rect(440, 110, 300, 220, { fill: 0, width: 2 }),
		sT: text(210, 90, '1 mol sugar per kg', { size: 17 }),
		nT: text(590, 90, '1 mol salt per kg', { size: 17 }),
		sL: text(210, 356, 'freezes at −1.86 °C', { size: 17 }),
		nL: text(590, 356, revealed ? '$2 \\times 1.86 = 3.72$: −3.72 °C' : 'freezes at ? °C', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		}),
		lgS: counter(470, 410, { r: 10, tone: 'accent' }),
		lgSL: text(486, 410, 'sugar', { size: 15, anchor: 'start' }),
		lgCl: counter(580, 410, { r: 12, tone: 'teal' }),
		lgClL: text(598, 410, '$\\ce{Cl-}$', { size: 15, anchor: 'start' }),
		lgNa: counter(670, 410, { r: 8, tone: 'accent' }),
		lgNaL: text(684, 410, '$\\ce{Na+}$', { size: 15, anchor: 'start' })
	};
	SPOTS.forEach(([x, y], i) => {
		out[`sug${i}`] = counter(x, y, { r: 14, tone: 'accent' });
		const cx = x + 380;
		const na: [number, number] = revealed
			? [495 + (i % 3) * 95, 150 + Math.floor(i / 3) * 110]
			: [cx - 13, y];
		const cl: [number, number] = revealed
			? [540 + (i % 3) * 95, 200 + Math.floor(i / 3) * 110]
			: [cx + 13, y];
		out[`na${i}`] = counter(na[0], na[1], { r: 10, tone: 'accent' });
		out[`cl${i}`] = counter(cl[0], cl[1], { r: 16, tone: 'teal' });
	});
	return out;
}

// ── Steps 6 and 8: thermometer ──────────────────────────────────────────────
const ty = (T: number) => 80 + (5 - T) * 20;
function thermometer(): Entities {
	const out: Entities = {
		tube: rect(120, 80, 20, 300, { tone: 'blue', fill: 0.12, width: 2 })
	};
	for (let T = 5; T >= -10; T--) {
		const major = T % 5 === 0;
		out[`tick${T + 10}`] = segment(140, ty(T), major ? 156 : 148, ty(T), { width: major ? 2 : 1 });
		if (major)
			out[`tl${T + 10}`] = text(112, ty(T), `${T < 0 ? '−' : ''}${Math.abs(T)} °C`, {
				size: 15,
				anchor: 'end'
			});
	}
	const marks: [string, number, string, 'ink' | 'blue' | 'result'][] = [
		['m0', 0, 'water freezes: 0 °C', 'ink'],
		['m1', -5, 'road: −5 °C', 'blue'],
		['m2', -6.4, 'salt water freezes: −6.4 °C', 'result']
	];
	for (const [id, T, label, tone] of marks) {
		out[id] = segment(145, ty(T), 175, ty(T), { width: 2.5, tone });
		out[`${id}L`] = text(182, ty(T) + (id === 'm2' ? 6 : 0), label, {
			size: 16,
			anchor: 'start',
			tone
		});
	}
	return out;
}

function roadScene(): Entities {
	return {
		...thermometer(),
		road: panel(
			450,
			90,
			320,
			[
				'$100 \\div 58.5 = 1.71$ mol',
				'$m = 1.71$ mol/kg',
				'ions: $i = 2$',
				'$\\Delta T_f = 2 \\times 1.86 \\times 1.71 = 6.4$ °C',
				'freezes at −6.4 °C'
			],
			{ title: '100 g of salt in 1 kg of water', size: 16, highlight: 4 }
		)
	};
}

// ── Step 7: kitchen ─────────────────────────────────────────────────────────
function kitchenScene(): Entities {
	return {
		cook: panel(
			40,
			70,
			340,
			[
				'10 g salt in 1 kg of water',
				'$m = 10 \\div 58.5 = 0.171$ mol/kg',
				'$\\Delta T_b = 2 \\times 0.512 \\times 0.171$',
				'$= 0.18$ °C: boils at 100.18 °C'
			],
			{ title: 'Salted cooking water', size: 16, highlight: 3 }
		),
		pot: glass('beaker', 210, 400, { w: 120, h: 130, fill: 0.6, liquid: 'blue', bubbles: 6 }),
		syr: panel(
			420,
			70,
			350,
			[
				'water boils off, sugar stays',
				'molality rises',
				'boiling point climbs',
				'cooks read syrup by temperature'
			],
			{ title: 'Sugar syrup', size: 16, highlight: 2 }
		),
		syrup: glass('beaker', 595, 400, {
			w: 120,
			h: 130,
			fill: 0.5,
			liquid: SYRUP,
			liquidAlpha: 0.6,
			bubbles: 8
		})
	};
}

function recapScene(): Entities {
	return {
		...thermometer(),
		rules: panel(
			450,
			90,
			320,
			[
				'colligative: counts particles',
				'$\\Delta T_b = i \\, K_b \\, m$, $K_b$ = 0.512',
				'$\\Delta T_f = i \\, K_f \\, m$, $K_f$ = 1.86',
				'$m$ = mol per kg of solvent',
				'$i$: sugar 1, $\\ce{NaCl}$ 2, $\\ce{CaCl2}$ 3'
			],
			{ size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'colligative-properties',
	title: 'Salt on roads, sugar in syrup: colligative properties',
	summary:
		'Salt melts ice on a road at −5 °C, and sugar syrup boils hotter than 100 °C. Both come from one idea, and it depends only on how many particles you dissolve.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['vapour-pressure'],
	metrics: [
		{ key: 'm', label: 'Molality' },
		{ key: 'i', label: 'Particles each' },
		{ key: 'dT', label: 'Change' },
		{ key: 'T', label: 'New point' }
	],
	goals: [
		{ text: 'Explain why a solute raises the boiling point, using vapour pressure', step: 2 },
		{ text: 'Use $\\Delta T_b = K_b \\, m$ and $\\Delta T_f = K_f \\, m$ with molality', step: 4 },
		{ text: 'Count particles: salt splits into ions, so $\\Delta T = i \\, K \\, m$', step: 5 },
		{ text: 'Work out the freezing point of salty water on a road', step: 6 }
	],
	steps: [
		{
			short: 'Ice and syrup',
			chapter: 'problem',
			title: 'Why does salt melt ice, and syrup boil hot?',
			body: [
				'On a winter morning in Shimla the road is −5 °C and covered in ice. Workers scatter salt, and the ice melts, although it is still well below 0 °C.',
				'In a kitchen, sugar syrup for gulab jamun boils at a temperature <b>above 100 °C</b>, and it gets hotter as it thickens. One idea explains both. What is it, and how big are the changes?'
			],
			changes: ['+ a salted icy road', '+ boiling syrup', '+ the question'],
			metrics: { m: '?', i: '?', dT: '?', T: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'A higher boiling point',
			chapter: 'explore',
			title: 'Dissolved sugar makes water boil hotter',
			body: [
				'From the last lesson: dissolved sugar lowers the vapour pressure. So at 100 °C a sugar solution doesn’t yet push as hard as the air. It must get <b>hotter before it boils</b>.',
				'Slide the sugar. With 1 mol of sugar in 1 kg of water the solution boils at 100.51 °C; with 2 mol, at 101.02 °C. Double the sugar, double the rise.'
			],
			callout: {
				kind: 'concept',
				text: '<b>Molality</b>, $m$, is moles of solute per kilogram of solvent (mol/kg). Unlike mol/dm³, it doesn’t change when the liquid warms and expands.'
			},
			changes: [
				'− the road and syrup',
				'+ vapour pressure curves near 100 °C',
				'+ slider for the sugar'
			],
			metrics: boiling(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'm', label: 'Sugar (mol)', min: 0, max: 2, step: 0.5, value: 1 }]
			},
			scene: boiling(1).scene,
			live: (v) => boiling(Number(v.m))
		},
		{
			short: 'Why it’s proportional',
			chapter: 'derive',
			title: 'The rise follows the molality',
			body: [
				'Raoult’s law says the vapour pressure drops by $x_{solute} \\, p^\\circ$. In a dilute solution the solute’s mole fraction is close to $n_{solute} \\div n_{water}$, and 1 kg of water is always 55.6 mol. So the drop, and the extra heating needed to make it up, are both proportional to the molality.',
				'That gives $\\Delta T_b = K_b \\, m$, where $K_b$ is a constant for the solvent: <b>0.512 °C kg/mol for water</b>. $1 \\times 0.512 = 0.51$ °C, as the graph showed.'
			],
			callout: {
				kind: 'tip',
				text: 'The formula works well for dilute solutions, up to about 1 mol/kg. Thick syrups need measured values.'
			},
			changes: [
				'− the slider',
				'+ arrows for the drop in pressure and the rise in temperature',
				'+ the reasoning'
			],
			metrics: { m: '1 mol/kg', i: 1, dT: '0.51 °C', T: '100.51 °C' },
			scene: { entities: whyScene() }
		},
		{
			short: 'A lower freezing point',
			chapter: 'insight',
			title: 'Dissolved particles make ice melt',
			body: [
				'At 0 °C, ice and pure water are in balance: molecules leave the ice as fast as they join it. Dissolved particles take up places next to the ice, so <b>fewer water molecules join</b>. Leaving wins, and the ice melts.',
				'To restore the balance, you must cool it further. The fall in freezing point follows the same rule: $\\Delta T_f = K_f \\, m$, with $K_f = 1.86$ °C kg/mol for water. 1 mol of sugar in 1 kg of water freezes at −1.86 °C.'
			],
			callout: {
				kind: 'concept',
				text: 'Boiling point rise, freezing point fall, vapour pressure drop and osmotic pressure are the four colligative properties: they depend on the number of dissolved particles, not their kind.'
			},
			changes: [
				'− the boiling graph',
				'+ a close-up of ice beside a solution',
				'+ the freezing working'
			],
			metrics: { m: '1 mol/kg', i: 1, dT: '1.86 °C', T: '−1.86 °C' },
			scene: { entities: freezeScene() }
		},
		{
			short: 'Salt counts double',
			chapter: 'predict',
			title: 'A mole of salt or a mole of sugar?',
			body: [
				'1 mol of sugar in 1 kg of water freezes at −1.86 °C. Now dissolve 1 mol of salt, sodium chloride, in 1 kg of water instead. Where does it freeze?'
			],
			revealBody: [
				'At −3.72 °C, twice as far. In water, salt splits into ions: $\\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$. One mole of salt gives <b>two moles of particles</b>, and the change counts particles.',
				'The number of particles each formula unit gives is the <b>van ’t Hoff factor</b>, $i$: 1 for sugar, 2 for $\\ce{NaCl}$, 3 for $\\ce{CaCl2}$. So $\\Delta T = i \\, K \\, m$.'
			],
			callout: {
				kind: 'warn',
				text: 'A mole is not always a mole of particles. Salts split into ions, so count the ions; the size or mass of a particle doesn’t matter at all.'
			},
			changes: [
				'− the ice close-up',
				'+ sugar and salt in water',
				'~ (after you answer) the salt splits into ions'
			],
			metrics: { m: '1 mol/kg', i: '?', dT: '1.86 °C and ?', T: '−1.86 °C and ?' },
			predict: {
				question:
					'1 mol of sugar per kg of water freezes at −1.86 °C. 1 mol of salt ($\\ce{NaCl}$) per kg of water freezes at…',
				choices: [
					{
						text: '−1.86 °C: a mole is a mole',
						hint: 'Watch what salt does in water: each $\\ce{NaCl}$ splits into two ions.'
					},
					{ text: '−3.72 °C', correct: true },
					{
						text: '−0.93 °C: salt particles are smaller than sugar',
						hint: 'Size doesn’t matter, only the number of particles.'
					},
					{
						text: 'above 0 °C: salt melts ice by heating it',
						hint: 'Dissolving salt doesn’t heat the ice; it lowers the temperature at which ice and water balance.'
					}
				]
			},
			scene: { entities: saltScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: saltScene(true) },
							metrics: {
								m: '1 mol/kg',
								i: '1 and 2',
								dT: '1.86 and 3.72 °C',
								T: '−1.86 and −3.72 °C'
							}
						}
					: {}
		},
		{
			short: 'The road',
			chapter: 'technique',
			title: 'How cold can salted ice get before it freezes?',
			body: [
				'Say melting ice gives the salt 1 kg of water for every 100 g of salt. That is $100 \\div 58.5 = 1.71$ mol, so $m = 1.71$ mol/kg, and each unit gives 2 ions.',
				'$\\Delta T_f = 2 \\times 1.86 \\times 1.71 = 6.4$ °C. The salty water only freezes at <b>−6.4 °C</b>, so at −5 °C the ice keeps melting into it. Colder hill towns use calcium chloride, which gives 3 ions per unit.'
			],
			callout: {
				kind: 'tip',
				text: 'This concentrated solution is past the formula’s best range, so −6.4 °C is an estimate. With enough salt, salty water stays liquid down to about −21 °C.'
			},
			changes: [
				'− the sugar and salt boxes',
				'+ a thermometer scale with three marks',
				'+ the road working'
			],
			metrics: { m: '1.71 mol/kg', i: 2, dT: '6.4 °C', T: '−6.4 °C' },
			scene: { entities: roadScene() }
		},
		{
			short: 'In the kitchen',
			chapter: 'insight',
			title: 'A pinch of salt hardly matters; a pan of syrup does',
			body: [
				'Many cooks salt the water for pasta or rice: about 10 g in a litre. That raises the boiling point by only 0.18 °C. The salt is there for <b>taste</b>, not to cook faster.',
				'Syrup is different. As it boils, water leaves and the sugar stays, so its molality keeps rising and so does its boiling point. Sweet makers read a syrup’s thickness from its temperature.'
			],
			callout: {
				kind: 'insight',
				text: 'Small changes still matter in a lab: measuring how far a solution’s freezing point falls is one way to find the molar mass of a new compound.'
			},
			changes: ['− the thermometer', '+ salted cooking water', '+ boiling syrup'],
			metrics: { m: '0.171 mol/kg', i: 2, dT: '0.18 °C', T: '100.18 °C' },
			scene: { entities: kitchenScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A dissolved solute lowers the vapour pressure, so the <b>boiling point rises</b> and the <b>freezing point falls</b>.</li><li>$\\Delta T_b = i \\, K_b \\, m$ and $\\Delta T_f = i \\, K_f \\, m$; for water $K_b = 0.512$ and $K_f = 1.86$ °C kg/mol.</li><li><b>Molality</b> $m$ is moles of solute per kg of solvent.</li><li>Only the number of particles counts: salts split into ions, so use $i$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next in this module: osmosis, the colligative property that makes raisins swell and keeps your blood cells the right size.'
			},
			changes: ['− the kitchen', '+ the thermometer and the rules'],
			metrics: { m: 'mol/kg', i: 'particles per unit', dT: '$i K m$', T: 'new point' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'0.50 mol of glucose is dissolved in 1.0 kg of water. By how many °C does the boiling point rise? ($K_b = 0.512$ °C kg/mol)',
			answer: 0.256,
			tolerance: 0.002,
			unit: '°C',
			explain:
				'Glucose doesn’t split, so $i = 1$: $\\Delta T_b = 1 \\times 0.512 \\times 0.50 = 0.256$ °C.'
		},
		{
			kind: 'choice',
			question:
				'0.20 mol of calcium chloride, $\\ce{CaCl2}$, is dissolved in 1.0 kg of water. It freezes at about… ($K_f = 1.86$ °C kg/mol)',
			choices: [{ text: '−0.37 °C' }, { text: '−1.12 °C', correct: true }, { text: '−0.74 °C' }],
			explain:
				'$\\ce{CaCl2}$ gives 3 ions, so $i = 3$: $\\Delta T_f = 3 \\times 1.86 \\times 0.20 = 1.12$ °C.'
		},
		{
			kind: 'choice',
			question: 'Molality is…',
			choices: [
				{ text: 'moles of solute per dm³ of solution' },
				{ text: 'moles of solute per kg of solvent', correct: true },
				{ text: 'grams of solute per kg of solvent' }
			],
			explain: 'Molality uses the mass of the solvent, so it doesn’t change with temperature.'
		}
	]
};

export default lesson;
