import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/salt-and-ice-kulfi.md
 * The matka is a polygon pot with rect ice cubes, two cone moulds and salt
 * grains (counters). The thermometer is built from rects, a circle, ticks
 * and text; its red column (`col`) keeps its id so it slides between steps.
 * The freezing-point graph is axes + plot: the formula line and, in step 6,
 * measured freezing points of salt water.
 *
 * Numbers (python3), constants as in colligative-properties and
 * changes-of-state: K_f = 1.86 °C kg/mol, NaCl 58.5 g/mol, i = 2; ice
 * 2.1 J/(g °C), melting 334 J/g.
 * 100 g salt per kg water: 100 ÷ 58.5 = 1.71 mol/kg; 2 × 1.86 × 1.71 = 6.36
 * → −6.4 °C. Slider (g per kg): 0 → 0, 50 → 3.18, 100 → 6.36, 150 → 9.54,
 * 200 → 12.72, 250 → 15.90, 300 → 19.08 °C. Kulfi mix (typical) freezes at
 * about −3 °C: needs more than 3 × 58.5 ÷ 3.72 = 47 g per kg.
 * Cooling 1 kg of ice by 10 °C: 2.1 × 1000 × 10 = 21 000 J; 21 000 ÷ 334
 * = 62.9 ≈ 63 g of ice melts (6 %).
 * Saturated brine (eutectic): 23.3 % NaCl by mass = 304 g per kg water =
 * 5.2 mol/kg; formula 2 × 1.86 × 5.2 = 19.3 °C, measured −21.1 °C.
 * Measured freezing points (CRC): 5 % (52.6 g/kg) −3.05, 10 % (111) −6.56,
 * 15 % (176) −10.89, 20 % (250) −16.46, 23.3 % (304) −21.1 °C.
 */

type Entities = Record<string, Entity>;

const KF = 1.86;
const M_NACL = 58.5;
/** Fall in freezing point (°C) for g grams of salt per kg of water (formula). */
const drop = (g: number) => (2 * KF * g) / M_NACL;
/** Temperature with a true minus sign. */
const deg = (t: number) =>
	Math.abs(t) < 0.05 ? '0 °C' : `${t < 0 ? '−' : ''}${Math.abs(t).toFixed(1)} °C`;

// ── Step 1: the matka ───────────────────────────────────────────────────────
const POT = [
	150, 170, 125, 192, 100, 232, 90, 280, 104, 330, 140, 370, 190, 392, 290, 392, 340, 370, 376, 330,
	390, 280, 380, 232, 355, 192, 330, 170
];
const CUBES: [number, number][] = [
	[125, 230],
	[115, 285],
	[150, 260],
	[228, 205],
	[236, 250],
	[322, 215],
	[345, 260],
	[320, 290],
	[140, 320],
	[190, 315],
	[240, 330],
	[290, 320],
	[180, 355],
	[250, 360]
];
const GRAINS: [number, number][] = [
	[132, 222],
	[161, 252],
	[243, 197],
	[333, 207],
	[201, 307],
	[301, 312],
	[150, 312],
	[261, 352]
];

function matka(): Entities {
	const out: Entities = {
		pot: polygon(POT, { tone: 'accent', fill: 0.18, width: 2.5 }),
		potL: text(240, 414, 'matka (clay pot)', { size: 16, bold: false }),
		mA: polygon([170, 140, 216, 140, 193, 292], { tone: 'muted', fill: 0.35, width: 2 }),
		mB: polygon([264, 140, 310, 140, 287, 292], { tone: 'muted', fill: 0.35, width: 2 }),
		mL: text(240, 112, 'kulfi moulds', { size: 16, bold: false }),
		q: text(400, 50, 'How cold does salted ice get, and why?', { size: 22, tone: 'unknown' }),
		facts: panel(
			450,
			150,
			320,
			['ice on its own: 0 °C', 'kulfi mix freezes: about −3 °C', 'ice + coarse salt: ? °C'],
			{ title: 'In the matka', size: 17, highlight: 2 }
		)
	};
	CUBES.forEach(
		([x, y], i) =>
			(out[`ice${i}`] = rect(x - 12, y - 12, 24, 24, { tone: 'blue', fill: 0.25, width: 1.5 }))
	);
	GRAINS.forEach(([x, y], i) => (out[`g${i}`] = counter(x, y, { r: 4, tone: 'muted' })));
	return out;
}

// ── Thermometer (steps 2 and 7) ─────────────────────────────────────────────
const ty = (T: number) => 60 + (5 - T) * 11;

type Mark = [id: string, T: number, label: string, tone: 'ink' | 'blue' | 'given' | 'result'];

function thermometer(T: number, marks: Mark[]): Entities {
	const out: Entities = {
		tube: rect(112, 50, 16, 352, { tone: 'blue', fill: 0.08, width: 2 }),
		bulb: circle(120, 404, 14, { tone: 'error', filled: true }),
		col: rect(115, ty(T), 10, 402 - ty(T), { tone: 'error', fill: 0.85, width: 0 })
	};
	for (let t = 5; t >= -25; t--) {
		const major = t % 5 === 0;
		out[`tk${t + 25}`] = segment(128, ty(t), major ? 140 : 134, ty(t), { width: major ? 2 : 1 });
		if (major)
			out[`tl${t + 25}`] = text(102, ty(t), deg(t).replace('.0', ''), {
				size: 14,
				anchor: 'end',
				bold: false
			});
	}
	for (const [id, t, label, tone] of marks) {
		out[id] = segment(146, ty(t), 170, ty(t), { width: 2.5, tone });
		out[`${id}L`] = text(178, ty(t), label, { size: 16, anchor: 'start', tone, w: 260 });
	}
	return out;
}

// ── Step 2: guess ───────────────────────────────────────────────────────────
function guess(revealed: boolean): Entities {
	const marks: Mark[] = [
		['k0', 0, 'ice alone: 0 °C', 'ink'],
		['k3', -3, 'kulfi freezes: −3 °C', 'given']
	];
	if (revealed) marks.push(['k10', -10, 'ice + salt: about −10 °C', 'result']);
	const out = thermometer(revealed ? -10 : 0, marks);
	out.what = text(600, 120, 'Salt on the ice:', { size: 20 });
	if (revealed) {
		out.ans = text(600, 200, 'colder than 0 °C', { size: 24, tone: 'result' });
		out.ans2 = text(600, 250, 'cold enough to freeze kulfi', { size: 18, bold: false });
	} else out.ans = text(600, 210, '?', { size: 72, tone: 'unknown' });
	return out;
}

// ── Step 3: close-up of ice and brine ───────────────────────────────────────
function closeUp(): Entities {
	const out: Entities = {
		box: rect(40, 100, 360, 260, { fill: 0, width: 2 }),
		iceT: text(110, 80, 'ice', { size: 17 }),
		brT: text(300, 80, 'salty water (brine)', { size: 17 })
	};
	for (let r = 0; r < 6; r++)
		for (let c = 0; c < 4; c++)
			out[`ic${r}${c}`] = counter(66 + c * 26 + (r % 2) * 13, 130 + r * 40, {
				r: 11,
				tone: 'blue'
			});
	const water: [number, number][] = [
		[265, 125],
		[330, 135],
		[375, 175],
		[290, 205],
		[260, 260],
		[340, 245],
		[375, 300],
		[270, 330],
		[330, 335]
	];
	water.forEach(([x, y], i) => (out[`w${i}`] = counter(x, y, { r: 11, tone: 'blue' })));
	const ions: [number, number][] = [
		[300, 160],
		[372, 230],
		[300, 290]
	];
	ions.forEach(([x, y], i) => {
		out[`na${i}`] = counter(x - 12, y, { r: 8, tone: 'accent' });
		out[`cl${i}`] = counter(x + 14, y + 4, { r: 12, tone: 'teal' });
	});
	Object.assign(out, {
		join: segment(232, 165, 206, 165, { arrow: 'end', width: 3, tone: 'blue' }),
		joinL: text(219, 145, 'joining', { size: 15, tone: 'blue' }),
		leave: segment(196, 300, 236, 300, { arrow: 'end', width: 3, tone: 'accent' }),
		leaveL: text(216, 322, 'leaving', { size: 15, tone: 'accent' }),
		lgW: counter(60, 400, { r: 9, tone: 'blue' }),
		lgWL: text(74, 400, 'water', { size: 15, anchor: 'start', bold: false }),
		lgNa: counter(150, 400, { r: 7, tone: 'accent' }),
		lgNaL: text(162, 400, '$\\ce{Na+}$', { size: 15, anchor: 'start' }),
		lgCl: counter(230, 400, { r: 10, tone: 'teal' }),
		lgClL: text(245, 400, '$\\ce{Cl-}$', { size: 15, anchor: 'start' }),
		calc: panel(
			430,
			100,
			340,
			[
				'100 g of salt per kg of water',
				'$100 \\div 58.5 = 1.71$ mol/kg',
				'ions: $i = 2$',
				'$\\Delta T_f = 2 \\times 1.86 \\times 1.71$',
				'$= 6.4$ °C',
				'brine freezes at −6.4 °C'
			],
			{ title: 'The brine’s freezing point', size: 16, highlight: 5 }
		)
	});
	return out;
}

// ── Step 4: where the heat comes from ───────────────────────────────────────
function heatFlow(): Entities {
	return {
		kulfi: rect(50, 70, 340, 56, { tone: 'given', fill: 0.2, width: 2 }),
		kulfiT: text(220, 98, 'kulfi mix', { size: 17 }),
		melt: rect(50, 190, 340, 64, { tone: 'blue', fill: 0.2, width: 2 }),
		meltT: text(220, 211, 'melting ice', { size: 17 }),
		meltT2: text(220, 237, 'needs 334 J per gram', { size: 15, bold: false }),
		rest: rect(50, 318, 340, 56, { tone: 'muted', fill: 0.2, width: 2 }),
		restT: text(220, 346, 'the rest of the ice and brine', { size: 16 }),
		h1: segment(220, 130, 220, 184, { arrow: 'end', width: 3, tone: 'error' }),
		h1L: text(232, 157, 'heat', { size: 15, anchor: 'start', tone: 'error' }),
		h2: segment(220, 314, 220, 260, { arrow: 'end', width: 3, tone: 'error' }),
		h2L: text(232, 287, 'heat', { size: 15, anchor: 'start', tone: 'error' }),
		cools: text(220, 405, 'both lose heat, so both get colder', { size: 16, bold: false, w: 360 }),
		calc: panel(
			430,
			100,
			340,
			[
				'melt 1 g of ice: 334 J',
				'cool 1 kg of ice by 10 °C:',
				'$2.1 \\times 1000 \\times 10 = 21\\,000$ J',
				'$21\\,000 \\div 334 \\approx 63$ g melts',
				'the other 94 % is 10 °C colder'
			],
			{ title: 'Where the heat comes from', size: 16, highlight: 3 }
		)
	};
}

// ── Steps 5 and 6: the freezing-point graph ─────────────────────────────────
const F: Frame = { x: 90, y: 70, w: 330, h: 290, xmin: 0, xmax: 350, ymin: 0, ymax: 25 };
const SAT = 304;
const MEASURED: [number, number][] = [
	[0, 0],
	[52.6, 3.05],
	[111.1, 6.56],
	[176.5, 10.89],
	[250, 16.46],
	[SAT, 21.1]
];

function graphBase(): Entities {
	return {
		ax: axes(F, {
			xstep: 50,
			ystep: 5,
			xlabel: 'salt per kg of water (g)',
			ylabel: 'fall in freezing point (°C)'
		}),
		kulfiLine: segment(sx(F, 0), sy(F, 3), sx(F, 350), sy(F, 3), {
			width: 2,
			dashed: true,
			tone: 'given'
		}),
		kulfiL: text(sx(F, 290), sy(F, 3) + 16, 'kulfi freezes (−3 °C)', {
			size: 15,
			anchor: 'end',
			tone: 'given'
		}),
		formula: plot(F, sample(F, drop, 20, 0, 320), { tone: 'blue', width: 3 })
	};
}

const kulfiState = (dT: number) => (dT < 3 ? 'stays runny' : dT < 5 ? 'freezes slowly' : 'freezes');

function saltSlider(raw: number) {
	const g = Math.max(0, Math.min(300, Math.round(raw / 50) * 50));
	const m = g / M_NACL;
	const dT = drop(g);
	return {
		scene: {
			entities: {
				...graphBase(),
				formulaL: text(335, 185, 'formula', { size: 15, anchor: 'start', tone: 'blue' }),
				now: point(F, g, dT, { tone: 'result', r: 7 }),
				card: panel(
					460,
					90,
					310,
					[
						`salt: ${g} g per kg of water`,
						`$m = ${g} \\div 58.5 = ${m.toFixed(2)}$ mol/kg`,
						`$\\Delta T_f = 2 \\times 1.86 \\times ${m.toFixed(2)}$`,
						`brine freezes at ${deg(-dT)}`,
						`kulfi: ${kulfiState(dT)}`
					],
					{ title: 'Salt in the brine', size: 16, highlight: 3 }
				)
			}
		},
		metrics: { temp: g === 0 ? '0 °C' : `down to ${deg(-dT)}`, fp: deg(-dT), kulfi: kulfiState(dT) }
	};
}

function limitScene(): Entities {
	const out: Entities = {
		...graphBase(),
		formulaL: text(290, 225, 'formula', { size: 15, anchor: 'start', tone: 'blue' }),
		measured: plot(F, MEASURED.flat(), { tone: 'error', width: 3 }),
		measuredL: text(262, 185, 'measured', { size: 15, anchor: 'end', tone: 'error' }),
		wall: segment(sx(F, SAT), sy(F, 25), sx(F, SAT), sy(F, 0), {
			width: 2,
			dashed: true,
			tone: 'muted'
		}),
		wallL: text(sx(F, SAT) - 8, 92, 'saturated', { size: 15, anchor: 'end', tone: 'muted' }),
		card: panel(
			460,
			90,
			310,
			[
				'saturated: 304 g per kg water',
				'that is 5.2 mol/kg',
				'$\\Delta T_f = 2 \\times 1.86 \\times 5.2 = 19$ °C',
				'measured: freezes at −21 °C',
				'more salt stays undissolved'
			],
			{ title: 'The limit', size: 16, highlight: 3 }
		)
	};
	MEASURED.slice(1).forEach(
		([g, d], i) => (out[`pt${i}`] = point(F, g, d, { tone: 'error', r: 5 }))
	);
	return out;
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...thermometer(-21, [
			['k0', 0, 'plain ice: 0 °C', 'ink'],
			['k3', -3, 'kulfi freezes: −3 °C', 'given'],
			['k6', -6.4, '100 g salt per kg: −6.4 °C', 'blue'],
			['k21', -21, 'saturated brine: −21 °C', 'result']
		]),
		rules: panel(
			460,
			90,
			310,
			[
				'salt + wet ice → brine',
				'brine freezes below 0 °C',
				'$\\Delta T_f = i \\, K_f \\, m$',
				'melting takes 334 J per g',
				'that heat leaves the kulfi',
				'floor: about −21 °C'
			],
			{ size: 16 }
		)
	};
}

const START = { temp: '?', fp: '?', kulfi: 'runny' };
const DONE = { temp: 'down to −21 °C', fp: '−21 °C (saturated)', kulfi: 'frozen' };

const study: CaseStudyInput = {
	category: 'kitchen',
	uses: ['colligative-properties', 'changes-of-state'],
	lesson: {
		id: 'salt-and-ice-kulfi',
		title: 'Making kulfi colder with salt',
		summary:
			'Ice on its own can’t freeze kulfi, but ice with a few handfuls of salt can. The salt makes the ice melt, and melting pulls heat out of everything around it.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'temp', label: 'Ice and salt' },
			{ key: 'fp', label: 'Brine freezes at' },
			{ key: 'kulfi', label: 'Kulfi' }
		],
		steps: [
			{
				short: 'The kulfi matka',
				chapter: 'problem',
				title: 'How can ice freeze something colder than itself?',
				body: [
					'A kulfi seller packs metal moulds of sweet, thickened milk into a clay pot, a <b>matka</b>, full of crushed ice and coarse salt (sodium chloride, $\\ce{NaCl}$).',
					'Ice on its own sits at 0 °C. But the sugar in kulfi mix means it only starts to freeze at about −3 °C (a typical value). So how does salted ice get the pot below 0 °C, and how cold can it go?'
				],
				callout: {
					kind: 'concept',
					text: 'Heat always flows from hotter to colder. Kulfi can only freeze if what surrounds it is colder than −3 °C.'
				},
				changes: ['+ the matka with ice and moulds', '+ salt on the ice', '+ the question'],
				metrics: START,
				scene: { entities: matka() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'What does salt do to the temperature of ice?',
				body: [
					'The ice in the matka is melting slowly at 0 °C. Now you throw two big handfuls of salt over it and stir. Guess before you read on.'
				],
				revealBody: [
					'It gets <b>colder than 0 °C</b>: about −10 °C in a well-salted matka (a typical reading). The ice melts faster, yet the thermometer falls. The next steps show why.'
				],
				changes: [
					'− the matka',
					'+ a thermometer at 0 °C',
					'~ (after you answer) the reading falls'
				],
				metrics: { temp: '0 °C, then ?', fp: '?', kulfi: 'runny' },
				predict: {
					question: 'You stir salt into ice at 0 °C. The temperature…',
					choices: [
						{
							text: 'stays at 0 °C: melting ice always stays at 0 °C',
							hint: 'Pure ice melts at 0 °C. Salt changes the water around the ice, and with it the melting temperature.'
						},
						{
							text: 'rises: salt melts ice, so it must warm it',
							hint: 'Melting takes heat in. With no flame, that heat has to come from the ice and the water themselves.'
						},
						{ text: 'falls below 0 °C', correct: true },
						{
							text: 'stays at 0 °C, but the ice lasts longer',
							hint: 'Salted ice melts faster, not slower. Watch the thermometer.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { temp: 'about −10 °C', fp: '?', kulfi: 'freezing' }
							}
						: {}
			},
			{
				short: 'Salt makes brine',
				chapter: 'insight',
				title: 'Salty water freezes below 0 °C',
				body: [
					'Ice always has a thin film of liquid water on it. The salt dissolves in that film and makes <b>brine</b>, salty water. In water the salt splits into ions: $\\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$.',
					'The ions get in the way of water molecules joining the ice, so the brine freezes below 0 °C. With 100 g of salt per kg of water it freezes at −6.4 °C. At 0 °C the ice is warmer than that, so it <b>keeps melting</b>.'
				],
				callout: {
					kind: 'tip',
					text: 'This is the same sum as salt on an icy road: $\\Delta T_f = i \\, K_f \\, m$, with $K_f = 1.86$ °C kg/mol for water and $i = 2$ for salt.'
				},
				changes: [
					'− the thermometer',
					'+ a close-up of ice beside brine',
					'+ the freezing-point working'
				],
				metrics: { temp: '0 °C, melting', fp: '−6.4 °C', kulfi: 'runny' },
				scene: { entities: closeUp() }
			},
			{
				short: 'Melting takes heat',
				chapter: 'derive',
				title: 'The melting ice pulls heat out of everything',
				body: [
					'Melting 1 g of ice takes 334 J of heat. In the matka there is no flame, so the melting ice <b>takes that heat from what it touches</b>: the kulfi mix, the brine and the rest of the ice. They all get colder.',
					'A little melting goes a long way. Cooling 1 kg of ice by 10 °C takes out $2.1 \\times 1000 \\times 10 = 21\\,000$ J, and $21\\,000 \\div 334 \\approx 63$ g. Melting only about 63 g of ice cools the rest by 10 °C. It stops at the brine’s freezing point, where ice and brine balance again.'
				],
				callout: {
					kind: 'warn',
					text: 'Salt doesn’t heat the ice to melt it, and it doesn’t carry any “cold” of its own. The melting itself soaks up heat, so salted ice gets colder, not warmer.'
				},
				changes: ['− the close-up', '+ heat flowing into the melting ice', '+ the heat working'],
				metrics: { temp: 'falling to −6.4 °C', fp: '−6.4 °C', kulfi: 'freezing' },
				scene: { entities: heatFlow() }
			},
			{
				short: 'More salt',
				chapter: 'explore',
				title: 'How much salt does kulfi need?',
				body: [
					'Slide the salt. Each 50 g per kg of water lowers the freezing point by about 3.2 °C, and the matka cools until it reaches that temperature.',
					'With no salt the ice stays at 0 °C and the kulfi stays runny. Around 50 g per kg it only just passes −3 °C; at 100 g and more, the brine is <b>cold enough to freeze the kulfi</b> well.'
				],
				callout: {
					kind: 'tip',
					text: 'Strong brines are past the formula’s best range, so the higher readings are estimates. The next step compares them with measured values.'
				},
				changes: [
					'− the heat diagram',
					'+ a freezing-point graph',
					'+ slider: salt per kg of water'
				],
				metrics: saltSlider(100).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'salt',
							label: 'Salt per kg of water (g)',
							min: 0,
							max: 300,
							step: 50,
							value: 100
						}
					]
				},
				scene: saltSlider(100).scene,
				live: (v) => saltSlider(Number(v.salt))
			},
			{
				short: 'Why −21 °C',
				chapter: 'insight',
				title: 'Why brine stops at about −21 °C',
				body: [
					'Water can only dissolve so much salt: about 304 g per kg of water in this cold. That <b>saturated</b> brine freezes at −21 °C, ice and salt crystals together. More salt stays undissolved, so the matka can’t get colder.',
					'The formula gives $2 \\times 1.86 \\times 5.2 \\approx 19$ °C, a freezing point of about −19 °C. That is close but not exact: the measured value is −21 °C. In strong brine the ions crowd each other, and the simple formula is only an estimate.'
				],
				callout: {
					kind: 'insight',
					text: 'A real matka rarely gets that cold: heat leaks in from the warm air, and not all the salt dissolves. A hand-cranked ice-cream churn works the same way, with its can turning in ice and salt.'
				},
				changes: ['− the slider', '+ measured freezing points', '+ the saturation limit'],
				metrics: DONE,
				scene: { entities: limitScene() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Salt dissolves in the wet film on ice and makes <b>brine</b>, which freezes below 0 °C: $\\Delta T_f = i \\, K_f \\, m$.</li><li>Ice at 0 °C is warmer than the brine’s freezing point, so it keeps melting.</li><li>Melting takes <b>334 J per gram</b>; with no flame, that heat comes out of the ice, the brine and the kulfi, so they all get colder.</li><li>Saturated brine freezes at about <b>−21 °C</b>, the coldest salt and ice can get.</li><li>Chemistry used: colligative properties; changes of state.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Road salt works the other way round: there the air is the cold part, and the salt makes the ice melt into brine that won’t refreeze.'
				},
				changes: ['− the graph', '+ the thermometer with four marks', '+ the rules'],
				metrics: DONE,
				scene: { entities: recapScene() }
			}
		]
	}
};

export default study;
