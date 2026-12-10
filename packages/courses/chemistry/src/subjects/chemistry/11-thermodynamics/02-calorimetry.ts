import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { counter, grid, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-thermodynamics/02-calorimetry.md
 * No kit entity for a polystyrene cup or a thermometer: the cup is a
 * polygon (wider at the top) with a liquid polygon and a lid rect; the
 * thermometer is a tube rect, a column segment and a bulb counter, scale
 * 15–35 °C. Cup and thermometer ids stay fixed so they slide between steps.
 *
 * Numbers (checked with python3), c = 4.18 J/(g °C), 1.00 g/cm³:
 * 100 g × 4.18 × 6.8 °C = 2842.4 J; n = 0.050 mol; ΔH = −56.8 kJ/mol.
 * Concentration 0.5–2.0 mol/dm³ → ΔT 3.4–13.6 °C, ΔH −56.8 each time.
 * Zinc: 50 × 4.18 × 10.0 = 2090 J; n = 0.010 mol; ΔH = −209 kJ/mol.
 */

type Entities = Record<string, Entity>;

const C_WATER = 4.18;
const START = 21.0;
const RISE = 6.8;
const T_MIN = 15;
const T_MAX = 35;

const deg = (t: number) => `${t.toFixed(1)} °C`;

// ── Thermometer (15–35 °C) ─────────────────────────────────────────────────
function thermometer(id: string, x: number, bulbY: number, T: number | null, len = 220): Entities {
	const top = bulbY - 10 - len;
	const zero = bulbY - 20;
	const t = T === null ? T_MIN + 2 : T;
	const colTop = zero - ((len - 40) * (t - T_MIN)) / (T_MAX - T_MIN);
	return {
		[`${id}Tube`]: rect(x - 7, top, 14, len, { tone: 'muted', fill: 0, width: 2 }),
		[`${id}Col`]: segment(x, bulbY, x, colTop, { width: 6, tone: 'error' }),
		[`${id}Bulb`]: counter(x, bulbY, { r: 11, tone: 'error' }),
		[`${id}Read`]: text(x, top - 18, T === null ? '? °C' : deg(T), {
			size: 19,
			tone: T === null ? 'unknown' : 'error'
		})
	};
}

// ── Polystyrene cup ────────────────────────────────────────────────────────
interface CupOpts {
	h?: number;
	wTop?: number;
	wBot?: number;
	fill?: number;
	liquid?: Tone;
	/** Zinc powder at the bottom. */
	powder?: boolean;
}

/** A polystyrene cup with lid, base centre (cx, by), and a thermometer through the lid. */
function cup(cx: number, by: number, T: number | null, o: CupOpts = {}, id = 'cup'): Entities {
	const h = o.h ?? 150;
	const wTop = o.wTop ?? 130;
	const wBot = o.wBot ?? 96;
	const fill = o.fill ?? 0.6;
	const top = by - h;
	const halfAt = (y: number) => wBot / 2 + ((wTop - wBot) / 2) * ((by - y) / h);
	const ly = by - h * fill;
	const out: Entities = {
		[`${id}Liq`]: polygon(
			[
				cx - halfAt(ly) + 4,
				ly,
				cx + halfAt(ly) - 4,
				ly,
				cx + wBot / 2 - 4,
				by - 3,
				cx - wBot / 2 + 4,
				by - 3
			],
			{ tone: o.liquid ?? 'blue', fill: 0.3, width: 0 }
		),
		[id]: polygon([cx - wTop / 2, top, cx + wTop / 2, top, cx + wBot / 2, by, cx - wBot / 2, by], {
			fill: 0,
			width: 3
		}),
		[`${id}Lid`]: rect(cx - wTop / 2 - 6, top - 12, wTop + 12, 12, {
			tone: 'muted',
			fill: 0.3,
			width: 2
		})
	};
	if (o.powder)
		out[`${id}Zn`] = rect(cx - wBot / 2 + 6, by - 14, wBot - 12, 10, {
			tone: 'muted',
			fill: 0.8,
			width: 0
		});
	return { ...out, ...thermometer(`${id}T`, cx + wBot / 4, by - 26, T, h + 60) };
}

// ── Step 1 ─────────────────────────────────────────────────────────────────
const EQ = '$\\ce{HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)}$';

function cupTest(): Entities {
	return {
		eq: text(400, 45, EQ, { size: 19 }),
		cylA: glass('cylinder', 75, 380, { fill: 0.5, w: 46, h: 190, label: '50 cm³ HCl' }),
		cylB: glass('cylinder', 195, 380, { fill: 0.5, w: 46, h: 190, label: '50 cm³ NaOH' }),
		pour: segment(258, 300, 334, 300, { arrow: 'end', width: 3, tone: 'accent' }),
		...cup(440, 390, START + RISE),
		s0: text(650, 170, `start: ${deg(START)}`, { size: 19 }),
		s1: text(650, 215, `end: ${deg(START + RISE)}`, { size: 19 }),
		ask: text(650, 300, '$\\Delta H = ?$ kJ/mol', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: the parts of the calorimeter ───────────────────────────────────
function parts(): Entities {
	const big = { h: 220, wTop: 190, wBot: 140, fill: 0.62 };
	const out: Entities = { ...cup(220, 400, START + RISE, big) };
	// Thermometer is at x = 220 + 35 = 255; liquid from y ≈ 264 to 397.
	const heat: [number, number, number, number][] = [
		[200, 330, 150, 330],
		[200, 310, 160, 280],
		[205, 352, 165, 380]
	];
	heat.forEach(([x1, y1, x2, y2], i) => {
		out[`hx${i}`] = segment(x1, y1, x2, y2, { arrow: 'end', width: 2.5, tone: 'error' });
	});
	const labels: [string, number, number, number][] = [
		['Thermometer: reads the temperature', 90, 262, 100],
		['Lid: stops heat escaping upward', 170, 312, 168],
		['Polystyrene: an insulator', 250, 304, 250],
		['Solution, mostly water: catches the heat', 330, 285, 330]
	];
	labels.forEach(([t, y, tx, ty], i) => {
		out[`lb${i}`] = text(400, y, t, { size: 16, anchor: 'start' });
		out[`ld${i}`] = segment(392, y, tx, ty, { width: 1.5, tone: 'muted' });
	});
	return out;
}

// ── Step 3: the 1 g × 1 °C grid ────────────────────────────────────────────
function warming(): Entities {
	return {
		sq: grid(60, 120, 5, 10, { cell: 30, shaded: [0], tone: 'given' }),
		sqT: text(210, 100, '10 g', { size: 17 }),
		sqL: text(50, 195, '5 °C', { size: 17, anchor: 'end' }),
		sqK1: text(205, 300, '1 square = 1 g warmed by 1 °C = 4.18 J', { size: 15 }),
		sqK2: text(210, 335, '50 squares × 4.18 J = 209 J', { size: 16, tone: 'result' }),
		work: panel(
			400,
			90,
			370,
			[
				'$q = m \\times c \\times \\Delta T$',
				'$m = 100$ g (100 cm³ × 1.00 g/cm³)',
				'$c = 4.18$ J/(g °C)',
				'$\\Delta T = 27.8 - 21.0 = 6.8$ °C',
				'$q = 100 \\times 4.18 \\times 6.8 = 2842$ J',
				'$q \\approx 2.84$ kJ'
			],
			{ title: 'Heat into the water', size: 17, highlight: 5 }
		)
	};
}

// ── Step 4: double it ──────────────────────────────────────────────────────
function doubled(revealed: boolean): Entities {
	return {
		...cup(220, 380, START + RISE, { fill: 0.45 }),
		cupN: text(220, 412, '50 + 50 cm³: rise 6.8 °C', { size: 17 }),
		...cup(560, 380, revealed ? START + RISE : null, { fill: 0.85 }, 'cup2'),
		cup2N: text(560, 412, `100 + 100 cm³: rise ${revealed ? '6.8 °C' : '?'}`, {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Steps 5–7: working beside one cup ──────────────────────────────────────
const P = { x: 330, y: 70, w: 440 };

function perMole(): Entities {
	return {
		...cup(180, 390, START + RISE),
		work: panel(
			P.x,
			P.y,
			P.w,
			[
				'$n = 1.0$ mol/dm³ × 0.050 dm³',
				'$n = 0.050$ mol of acid',
				'$q = 2.84$ kJ',
				'$\\Delta H = -q \\div n$',
				'$\\Delta H = -2.84 \\div 0.050$',
				'$\\Delta H = -56.8$ kJ/mol'
			],
			{ title: 'From heat to ΔH', size: 18, highlight: 5 }
		)
	};
}

const fmtC = (c: number) => c.toFixed(1);

function stronger(conc: number) {
	const n = conc * 0.05;
	const dT = RISE * conc;
	const q = 100 * C_WATER * dT;
	const dh = -q / n / 1000;
	return {
		scene: {
			entities: {
				...cup(180, 390, START + dT),
				work: panel(
					P.x,
					P.y,
					P.w,
					[
						`Concentration: ${fmtC(conc)} mol/dm³`,
						`Moles: ${n.toFixed(3)} mol`,
						`Rise: ${dT.toFixed(1)} °C`,
						`$q = 100 \\times 4.18 \\times ${dT.toFixed(1)} = ${Math.round(q)}$ J`,
						`$\\Delta H = ${dh.toFixed(1)}$ kJ/mol`
					],
					{ title: '50 cm³ of each', size: 18, highlight: 4 }
				)
			}
		},
		metrics: {
			dT: deg(dT),
			q: `${(q / 1000).toFixed(2)} kJ`,
			n: `${n.toFixed(3)} mol`,
			dh: `${dh.toFixed(1).replace('-', '−')} kJ/mol`
		}
	};
}

function leaks(): Entities {
	const out: Entities = { ...cup(180, 390, START + RISE) };
	const arrows: [number, number, number, number][] = [
		[118, 300, 78, 290],
		[124, 350, 84, 360],
		[242, 330, 290, 330],
		[150, 222, 150, 180],
		[180, 222, 190, 180]
	];
	arrows.forEach(([x1, y1, x2, y2], i) => {
		out[`lk${i}`] = segment(x1, y1, x2, y2, { arrow: 'end', width: 2.5, tone: 'error' });
	});
	out.work = panel(
		P.x,
		P.y,
		P.w,
		[
			'Our result: −56.8 kJ/mol',
			'Data book: −57.1 kJ/mol',
			'Lost: heat into cup, air, thermometer',
			'Assumed: 1.00 g/cm³ and 4.18 J/(g °C)'
		],
		{ title: 'Our answer vs the data book', size: 18 }
	);
	return out;
}

// ── Step 8: zinc in copper sulfate ─────────────────────────────────────────
function zinc(revealed: boolean): Entities {
	const lines = revealed
		? [
				'$q = 50 \\times 4.18 \\times 10.0 = 2090$ J',
				'$n = 0.20 \\times 0.050 = 0.010$ mol',
				'$\\Delta H = -2.09 \\div 0.010$',
				'$\\Delta H = -209$ kJ/mol'
			]
		: [
				'50 cm³ of 0.20 mol/dm³ $\\ce{CuSO4}$',
				'Excess zinc powder',
				'Rise: 21.0 → 31.0 °C, so 10.0 °C',
				'$\\Delta H = ?$ kJ/mol'
			];
	return {
		eq: text(400, 45, '$\\ce{Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)}$', { size: 19 }),
		...cup(180, 390, 31.0, { liquid: 'blue', powder: true }),
		work: panel(P.x, 110, P.w, lines, {
			title: revealed ? 'Working' : 'Your data',
			size: 18,
			highlight: revealed ? 3 : undefined
		})
	};
}

// ── Step 9: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...cup(180, 390, START + RISE),
		f1: text(540, 150, '$q = m \\times c \\times \\Delta T$', { size: 26 }),
		f2: text(540, 230, '$n$ = concentration × volume', { size: 22 }),
		f3: text(540, 310, '$\\Delta H = -q \\div n$', { size: 26, tone: 'result' })
	};
}

const MAIN = { dT: '6.8 °C', q: '2.84 kJ', n: '0.050 mol', dh: '−56.8 kJ/mol' };

const lesson: LessonInput = {
	id: 'calorimetry',
	title: 'Measuring ΔH with a coffee cup',
	summary:
		'A polystyrene cup, a thermometer and two clear liquids. Turn a 6.8 °C rise into kJ per mole, and find out why your answer always comes out a little small.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['enthalpy-change'],
	metrics: [
		{ key: 'dT', label: 'Temperature rise' },
		{ key: 'q', label: 'Heat, q' },
		{ key: 'n', label: 'Moles' },
		{ key: 'dh', label: 'ΔH' }
	],
	goals: [
		{ text: 'Explain why the water in the cup catches the heat of the reaction', step: 2 },
		{
			text: 'Use $q = m \\times c \\times \\Delta T$ to find the heat absorbed by the water',
			step: 3
		},
		{ text: 'Turn the heat into ΔH per mole, with the right sign', step: 5 },
		{
			text: 'Explain why measured values come out too small, and do a calculation on your own',
			step: 8
		}
	],
	steps: [
		{
			short: 'The cup test',
			chapter: 'problem',
			title: 'How much heat does 1 mole of acid give?',
			body: [
				'Pour 50 cm³ of hydrochloric acid into a polystyrene cup, then 50 cm³ of sodium hydroxide solution. Both are 1.0 mol/dm³ (1.0 M) and both start at 21.0 °C. Stir, and the thermometer climbs to 27.8 °C.',
				'Heat came out, so ΔH is negative. But how many kJ for each mole? A thermometer measures temperature, not kilojoules. How do you get from one to the other?'
			],
			callout: {
				kind: 'concept',
				text: 'Safety: use dilute solutions, small amounts and goggles. Even dilute acid and alkali sting if they get in your eyes.'
			},
			changes: [
				'+ two cylinders of solution',
				'+ polystyrene cup with a lid and a thermometer',
				'+ the start and end temperatures'
			],
			metrics: { dT: '?', q: '?', n: '?', dh: '?' },
			scene: { entities: cupTest() }
		},
		{
			short: 'Why a cup?',
			chapter: 'explore',
			title: 'The water catches the heat',
			body: [
				'The reaction happens between particles dissolved in the water. The heat it gives out goes straight into that water, which warms up. So <b>the water is our heat catcher</b>: its temperature rise tells us how much heat came out.',
				'A polystyrene cup with a lid is a cheap <b>calorimeter</b>, which means "heat measurer". Polystyrene is a poor conductor of heat, so little heat escapes before you read the thermometer.'
			],
			callout: {
				kind: 'insight',
				text: 'Here the reacting particles are the system and the water is the surroundings. Heat out of the system is heat into the water.'
			},
			changes: [
				'− cylinders and equation',
				'~ the cup grows',
				'+ labels for each part',
				'+ heat arrows into the water'
			],
			metrics: { dT: '6.8 °C', q: '?', n: '?', dh: '?' },
			scene: { entities: parts() }
		},
		{
			short: 'Warming water',
			chapter: 'derive',
			title: 'Heat = mass × 4.18 × temperature rise',
			body: [
				'It takes 4.18 J to warm 1 g of water by 1 °C. This is the <b>specific heat capacity</b> of water, $c = 4.18$ J/(g °C). Each square in the grid is 1 g warmed by 1 °C, and costs 4.18 J.',
				'10 g warmed by 5 °C is 50 squares: $50 \\times 4.18 = 209$ J. In general, $q = m \\times c \\times \\Delta T$.',
				'Our cup holds 100 cm³ of solution. Treat it as water, 1.00 g/cm³, so $m = 100$ g and $q = 100 \\times 4.18 \\times 6.8 = 2842$ J, about 2.84 kJ.'
			],
			changes: ['− the cup', '+ grid of 1 g × 1 °C squares', '+ heat working'],
			metrics: { dT: '6.8 °C', q: '2.84 kJ', n: '?', dh: '?' },
			scene: { entities: warming() }
		},
		{
			short: 'Double it',
			chapter: 'predict',
			title: 'Double both volumes. What happens to the rise?',
			body: [
				'You repeat the experiment with 100 cm³ of each solution, the same 1.0 mol/dm³. Twice as much acid reacts. What happens to the temperature rise?'
			],
			revealBody: [
				'Twice the moles give twice the heat, 5.68 kJ. But that heat is shared by twice the mass of water, 200 g. The two doublings cancel: the rise is still <b>6.8 °C</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A bigger temperature rise does not mean a bigger ΔH. The rise depends on how much water shares the heat; ΔH is per mole of reaction.'
			},
			changes: [
				'− grid and working',
				'+ two cups: 50 + 50 cm³ and 100 + 100 cm³',
				'~ (after you answer) the second thermometer reads 27.8 °C'
			],
			metrics: { dT: '6.8 °C', q: '2.84 kJ', n: '?', dh: '?' },
			predict: {
				question: 'With 100 cm³ of each solution, the temperature rises by…',
				choices: [
					{
						text: '13.6 °C, twice as much',
						hint: 'Twice the acid does give twice the heat. But that heat now warms 200 g of water instead of 100 g.'
					},
					{ text: '6.8 °C, the same', correct: true },
					{
						text: '3.4 °C, half as much',
						hint: 'The water doubled, but so did the heat. Half the rise would need the same heat in twice the water.'
					}
				]
			},
			scene: { entities: doubled(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: doubled(true) },
							metrics: { dT: '6.8 °C', q: '5.68 kJ', n: '?', dh: '?' }
						}
					: {}
		},
		{
			short: 'Per mole',
			chapter: 'derive',
			title: 'Divide by the moles, and add the sign',
			body: [
				'Moles of acid = concentration × volume in dm³. 50 cm³ is 0.050 dm³, so $n = 1.0 \\times 0.050 = 0.050$ mol. There is the same amount of NaOH, so they react exactly, making 0.050 mol of water.',
				'0.050 mol gave 2.84 kJ, so 1 mol gives $2.84 \\div 0.050 = 56.8$ kJ. The temperature <b>rose</b>, so the chemicals lost energy: $\\Delta H = -56.8$ kJ/mol.'
			],
			callout: {
				kind: 'tip',
				text: 'ΔH = −q ÷ n. A temperature rise gives a minus sign (exothermic); a fall gives a plus sign (endothermic).'
			},
			changes: ['− second cup', '+ working from q to ΔH'],
			metrics: MAIN,
			scene: { entities: perMole() }
		},
		{
			short: 'Stronger solutions',
			chapter: 'explore',
			title: 'Change the concentration, and ΔH stays put',
			body: [
				'Drag the slider to use stronger or weaker solutions, still 50 cm³ of each. More moles react in the same 100 g of water, so the temperature rises further.',
				'Heat and moles grow together, so <b>ΔH stays at −56.8 kJ/mol</b>. That is what makes ΔH useful: it belongs to the reaction, not to the amount you used.'
			],
			callout: {
				kind: 'insight',
				text: 'Any strong acid with any strong alkali gives about −57 kJ/mol, because every one of them is really the same reaction: $\\ce{H+(aq) + OH-(aq) -> H2O(l)}$.'
			},
			changes: ['+ slider for the concentration', '~ the thermometer and the working update'],
			metrics: stronger(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'conc', label: 'Concentration (mol/dm³)', min: 0.5, max: 2, step: 0.5, value: 1 }
				]
			},
			scene: stronger(1).scene,
			live: (v) => stronger(Number(v.conc))
		},
		{
			short: 'Lost heat',
			chapter: 'insight',
			title: 'Why the cup gives a slightly small answer',
			body: [
				'Careful measurements give −57.1 kJ/mol. Ours is a little smaller because some heat leaked into the cup, the thermometer and the air. That heat never showed up on the thermometer.',
				'We also treated the solution as pure water: 1.00 g/cm³ and 4.18 J/(g °C). Better calorimeters add insulation and a lid, read the temperature quickly, and correct for heat lost while the liquid cools.'
			],
			callout: {
				kind: 'warn',
				text: 'For a reaction that gives out heat, lost heat makes the rise smaller, so the size of ΔH comes out too small, never too big.'
			},
			changes: ['− slider', '+ heat escaping from the cup', '+ comparison with the data book'],
			metrics: MAIN,
			scene: { entities: leaks() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Zinc in copper sulfate: find ΔH',
			body: [
				'Your turn. 50 cm³ of 0.20 mol/dm³ copper(II) sulfate solution is put in the cup, and excess zinc powder is stirred in, so every copper ion reacts. The temperature rises from 21.0 °C to 31.0 °C.',
				'Find ΔH in kJ per mole of copper sulfate. Treat the solution as water.'
			],
			revealBody: [
				'$q = 50 \\times 4.18 \\times 10.0 = 2090$ J, about 2.09 kJ. Moles: $0.20 \\times 0.050 = 0.010$ mol. So $\\Delta H = -2.09 \\div 0.010 = $ <b>−209 kJ/mol</b>. Careful work gives about −217 kJ/mol; again some heat escaped.'
			],
			callout: {
				kind: 'tip',
				text: 'Safety: copper sulfate is harmful if swallowed, and zinc powder must be kept away from flames. Goggles on, small amounts.'
			},
			changes: [
				'+ blue copper sulfate with zinc powder',
				'+ your data',
				'~ (after you answer) the working'
			],
			metrics: { dT: '10.0 °C', q: '?', n: '?', dh: '?' },
			interact: {
				kind: 'input',
				prompt: 'ΔH in kJ/mol (include the sign)',
				answer: -209,
				tolerance: 1,
				hints: [
					{
						values: [209],
						text: 'Right size. The temperature rose, so the chemicals lost energy: what sign does ΔH take?'
					},
					{
						values: [2090, 2.09, -2090, -2.09],
						text: 'That is q, the heat. Now divide by the moles: 0.20 × 0.050 = 0.010 mol.'
					},
					{
						values: [-418, 418],
						text: 'The cup holds 50 cm³ this time, so m = 50 g, not 100 g.'
					}
				],
				otherHint: 'q = 50 × 4.18 × 10.0 J. Then ΔH = −q ÷ n, with n = 0.010 mol.'
			},
			scene: { entities: zinc(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: zinc(true) },
							metrics: { dT: '10.0 °C', q: '2.09 kJ', n: '0.010 mol', dh: '−209 kJ/mol' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A polystyrene cup with a lid is a simple <b>calorimeter</b>: the water catches the heat of the reaction.</li><li>Heat absorbed by the water: <b>$q = m \\times c \\times \\Delta T$</b>, with $c = 4.18$ J/(g °C) for water.</li><li>ΔH per mole: <b>$\\Delta H = -q \\div n$</b>. Temperature rises → ΔH negative; falls → ΔH positive.</li><li>Changing the amounts changes the rise, not ΔH.</li><li>Heat lost to the cup and air makes measured values too small.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: some reactions can’t be done in a cup at all. Hess’s law finds their ΔH from reactions that can.'
			},
			changes: ['− data panel and equation', '+ the three formulas'],
			metrics: MAIN,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A reaction warms 50 g of water by 4.0 °C. How much heat did the water take in? ($c = 4.18$ J/(g °C))',
			answer: 836,
			tolerance: 1,
			unit: 'J',
			explain: '$q = m c \\Delta T = 50 \\times 4.18 \\times 4.0 = 836$ J.'
		},
		{
			kind: 'choice',
			question: 'In that experiment, 0.020 mol of reactant was used. ΔH is…',
			choices: [
				{ text: '−41.8 kJ/mol', correct: true },
				{ text: '+41.8 kJ/mol' },
				{ text: '−836 kJ/mol' }
			],
			explain:
				'$\\Delta H = -q \\div n = -0.836 \\div 0.020 = -41.8$ kJ/mol. The temperature rose, so ΔH is negative.'
		},
		{
			kind: 'choice',
			question:
				'Coffee-cup values of ΔH usually come out less negative than data-book values. Why?',
			choices: [
				{ text: 'The thermometer reads too high' },
				{ text: 'Some heat escapes to the cup and the air', correct: true },
				{ text: 'The reaction makes extra heat in a cup' }
			],
			explain: 'Heat that leaves the water isn’t counted in $q$, so the measured ΔH is too small.'
		}
	]
};

export default lesson;
