import type { Entity } from '@dfs/engine';
import { glass, molecule, particleBox, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-states-and-solutions/02-ideal-gas-equation.md
 * The lighter and gas syringe are rects and segments; gas is a chem-2d
 * particleBox. Butane has no molecule preset, so it is built from a spec.
 *
 * Numbers (python3): one mole pV ÷ T = 8.31, 8.30, 8.30, 8.31 (all ≈ 8.3).
 * Flask 24.0 dm³, 293 K: p = n × 8.31 × 293 ÷ 24.0 = 101, 203, 304, 406 kPa.
 * Lighter: n = 101 × 0.100 ÷ (8.31 × 293) = 0.00415 mol; M = 0.24 ÷ 0.00415
 * = 57.9 ≈ 58 g/mol = C4H10. Mistakes: cm³ → n 4.15, M 0.058; °C → n 0.0608,
 * M 3.95 ≈ 4. Densities at RTP: 16, 29, 58 ÷ 24.0 = 0.67, 1.2, 2.4 g/dm³.
 */

type Entities = Record<string, Entity>;

// ── Step 1: lighter and gas syringe ─────────────────────────────────────────
const BX = 200;
function lighterScene(): Entities {
	const out: Entities = {
		lighter: rect(60, 150, 50, 120, { tone: 'blue', fill: 0.5, width: 2 }),
		valve: rect(77, 136, 16, 14, { tone: 'ink', fill: 0.6, width: 2 }),
		lighterL: text(85, 292, 'lighter', { size: 15, tone: 'muted' }),
		tube1: segment(85, 136, 85, 100, { width: 4 }),
		tube2: segment(85, 100, 150, 100, { width: 4 }),
		tube3: segment(150, 100, 150, 140, { width: 4 }),
		tube4: segment(150, 140, 170, 140, { width: 4 }),
		tip: rect(170, 132, 30, 16, { fill: 0, width: 2 }),
		barrel: rect(BX, 110, 300, 60, { fill: 0, width: 2.5 }),
		gas: particleBox(BX + 2, 113, 296, 54, { n: 12, r: 6, heat: 2, outline: false, seed: 9 }),
		head: rect(500, 113, 12, 54, { tone: 'ink', fill: 0.6, width: 2 }),
		rod: segment(512, 140, 640, 140, { width: 6 }),
		thumb: segment(640, 115, 640, 165, { width: 8 }),
		gasL: text(350, 90, '100 cm³ of gas', { size: 18 }),
		measured: panel(
			200,
			230,
			420,
			[
				'Mass lost by the lighter: 0.24 g',
				'Volume of gas: 100 cm³',
				'at 20 °C and 101 kPa',
				'Molar mass: ? g/mol'
			],
			{ title: 'Measured', size: 18 }
		)
	};
	for (let k = 1; k <= 5; k++) {
		const x = BX + 60 * k;
		out[`tick${k}`] = segment(x, 160, x, 170, { width: 2 });
		out[`tickL${k}`] = text(x, 186, String(20 * k), { size: 14, tone: 'muted', bold: false });
	}
	return out;
}

// ── Step 2: one mole in four conditions ─────────────────────────────────────
function oneMoleTable(): Entities {
	return {
		mole: table(
			90,
			70,
			[
				['p (kPa)', 'V (dm³)', 'T (K)', 'pV ÷ T'],
				['101.3', '22.4', '273', '8.3'],
				['101.3', '24.0', '293', '8.3'],
				['202.6', '12.0', '293', '8.3'],
				['50.7', '48.0', '293', '8.3']
			],
			{ colW: [140, 140, 140, 160], size: 18, highlightCol: 3 }
		),
		combined: text(400, 340, '$\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$', { size: 26 })
	};
}

// ── Step 3: hydrogen and carbon dioxide jars ────────────────────────────────
function twoJars(revealed: boolean): Entities {
	const jar = (x: number, r: number, tone: 'blue' | 'error', seed: number) =>
		particleBox(x, 110, 240, 240, { n: 10, r, tone, heat: 2, arrows: true, lid: true, seed });
	return {
		jarH: jar(90, 6, 'blue', 21),
		jarC: jar(470, 12, 'error', 22),
		rtp: text(400, 80, 'RTP: 20 °C, 1 atm', { size: 18 }),
		lH: text(210, 372, '24.0 dm³ of $\\ce{H2}$', { size: 17 }),
		lC: text(590, 372, '24.0 dm³ of $\\ce{CO2}$', { size: 17 }),
		cH: text(210, 404, revealed ? '1 mol ($6.02 \\times 10^{23}$): 2.0 g' : 'molecules: ?', {
			size: 16,
			tone: revealed ? 'result' : 'unknown'
		}),
		cC: text(590, 404, revealed ? '1 mol ($6.02 \\times 10^{23}$): 44.0 g' : 'molecules: ?', {
			size: 16,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 4: R and the equation ──────────────────────────────────────────────
function meetR(): Entities {
	return {
		rWork: panel(
			60,
			70,
			400,
			[
				'$pV \\div T = 101.3 \\times 22.4 \\div 273$',
				'$= 8.31$',
				'call it $R$',
				'$n$ moles: $n$ times the volume',
				'$pV \\div T = nR$'
			],
			{ title: 'One mole at STP', size: 18, highlight: 4 }
		),
		eq: text(620, 140, '$pV = nRT$', { size: 40, tone: 'result' }),
		symbols: table(
			490,
			210,
			[
				['p', 'pressure (kPa)'],
				['V', 'volume (dm³)'],
				['n', 'amount (mol)'],
				['R', '8.31 J/(mol K)'],
				['T', 'temperature (K)']
			],
			{ colW: [60, 220], header: false, size: 17 }
		)
	};
}

// ── Step 5: more moles in a rigid flask ─────────────────────────────────────
function pumpIn(v: number) {
	const n = [1, 2, 3, 4].includes(v) ? v : 1;
	const p = Math.round((n * 8.31 * 293) / 24.0);
	return {
		scene: {
			entities: {
				flask: particleBox(60, 90, 300, 300, {
					n: 6 * n,
					r: 10,
					heat: 2,
					arrows: true,
					lid: true,
					seed: 31
				}),
				flaskL: text(210, 66, '24.0 dm³ at 293 K', { size: 18 }),
				pCard: panel(
					410,
					110,
					360,
					['$p = n \\times 8.31 \\times 293 \\div 24.0$', `$n$ = ${n} mol`, `$p$ = ${p} kPa`],
					{ title: 'p = nRT ÷ V', size: 18, highlight: 2 }
				)
			}
		},
		metrics: { p: `${p} kPa`, V: '24.0 dm³', T: '293 K', n: `${n} mol` }
	};
}

// ── Step 6: butane ──────────────────────────────────────────────────────────
const L = 56;
const BUTANE: MoleculeSpec = (() => {
	const els: string[] = ['C', 'C', 'C', 'C'];
	const xy: number[] = [];
	const bonds: number[] = [0, 1, 1, 1, 2, 1, 2, 3, 1];
	const cx = [-1.5, -0.5, 0.5, 1.5];
	cx.forEach((x) => xy.push(x * L, 0));
	cx.forEach((x, i) => {
		for (const y of [-1, 1]) {
			els.push('H');
			xy.push(x * L, y * L);
			bonds.push(i, els.length - 1, 1);
		}
	});
	for (const [x, c] of [
		[-2.5, 0],
		[2.5, 3]
	] as const) {
		els.push('H');
		xy.push(x * L, 0);
		bonds.push(c, els.length - 1, 1);
	}
	return { els, xy, bonds };
})();

function butaneScene(): Entities {
	return {
		butane: molecule(180, 200, BUTANE, { mode: 'letters', label: 'butane, $\\ce{C4H10}$' }),
		work: panel(
			350,
			70,
			420,
			[
				'$n = pV \\div RT$',
				'$n = 101 \\times 0.100 \\div (8.31 \\times 293)$',
				'$n = 0.00415$ mol',
				'$M = 0.24 \\div 0.00415 = 58$ g/mol',
				'$\\ce{C4H10}$: 4 × 12.0 + 10 × 1.0 = 58.0'
			],
			{ title: 'Lighter gas', size: 18, highlight: 3 }
		)
	};
}

// ── Step 7: unit traps ──────────────────────────────────────────────────────
type Trap = 'right' | 'cm3' | 'degC';
function traps(k: Trap) {
	const cases = {
		right: {
			title: 'Right units',
			lines: [
				'V = 0.100 dm³, T = 293 K',
				'$n = 101 \\times 0.100 \\div (8.31 \\times 293) = 0.00415$ mol',
				'$M = 0.24 \\div 0.00415$'
			],
			answer: 'M = 58 g/mol: butane',
			ok: true,
			metrics: { p: '101 kPa', V: '0.100 dm³', T: '293 K', n: '0.00415 mol' }
		},
		cm3: {
			title: 'cm³ left in',
			lines: [
				'V = 100 (cm³), T = 293 K',
				'$n = 101 \\times 100 \\div (8.31 \\times 293) = 4.15$ mol',
				'$M = 0.24 \\div 4.15$'
			],
			answer: 'M = 0.058 g/mol: lighter than any atom!',
			ok: false,
			metrics: { p: '101 kPa', V: '100 (wrong)', T: '293 K', n: '4.15 mol' }
		},
		degC: {
			title: '°C left in',
			lines: [
				'V = 0.100 dm³, T = 20 (°C)',
				'$n = 101 \\times 0.100 \\div (8.31 \\times 20) = 0.0608$ mol',
				'$M = 0.24 \\div 0.0608$'
			],
			answer: 'M = 4 g/mol: that would be helium',
			ok: false,
			metrics: { p: '101 kPa', V: '0.100 dm³', T: '20 (wrong)', n: '0.0608 mol' }
		}
	}[k];
	return {
		scene: {
			entities: {
				trap: panel(120, 70, 560, cases.lines, { title: cases.title, size: 18 }),
				answer: text(400, 330, cases.answer, { size: 26, tone: cases.ok ? 'result' : 'error' })
			}
		},
		metrics: cases.metrics
	};
}

// ── Step 8: densities ───────────────────────────────────────────────────────
function densityScene(): Entities {
	const out: Entities = {};
	const jars: [number, string, string, 'blue' | 'muted' | 'error'][] = [
		[140, 'methane', '0.67 g/dm³', 'blue'],
		[330, 'air', '1.2 g/dm³', 'muted'],
		[520, 'butane (LPG)', '2.4 g/dm³', 'error']
	];
	jars.forEach(([x, name, d, tone], i) => {
		out[`jar${i}`] = glass('jar', x, 330, { w: 80, h: 140, label: name });
		out[`jarGas${i}`] = particleBox(x - 34, 200, 68, 124, {
			n: 8,
			r: 7,
			tone,
			heat: 2,
			outline: false,
			seed: 41 + i
		});
		out[`jarD${i}`] = text(x, 168, d, { size: 17, tone: 'result' });
	});
	out.rule = panel(600, 110, 170, ['density', '$= M \\div 24.0$', 'g per dm³'], {
		title: 'At RTP',
		size: 17
	});
	out.same = text(400, 405, 'same moles in each jar, different masses', { size: 17 });
	return out;
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		eq: text(400, 110, '$pV = nRT$', { size: 40, tone: 'result' }),
		how: panel(160, 170, 480, [
			'$R = 8.31$ J/(mol K)',
			'p in kPa, V in dm³, T in K',
			'$n = pV \\div RT$',
			'$M$ = mass ÷ $n$'
		])
	};
}

const lesson: LessonInput = {
	id: 'ideal-gas-equation',
	title: 'pV = nRT',
	summary:
		'A lighter loses 0.24 g of gas that fills a 100 cm³ syringe. One equation tells you how many moles that is, and which gas was inside.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['gas-laws'],
	metrics: [
		{ key: 'p', label: 'Pressure' },
		{ key: 'V', label: 'Volume' },
		{ key: 'T', label: 'Temperature' },
		{ key: 'n', label: 'Amount' }
	],
	goals: [
		{
			text: 'Combine the gas laws into $pV \\div T$ = constant for a fixed amount of gas',
			step: 2
		},
		{
			text: 'Explain why equal volumes of gases at the same temperature and pressure hold equal numbers of moles',
			step: 3
		},
		{ text: 'Find $R$ and write the ideal gas equation, $pV = nRT$', step: 4 },
		{ text: 'Use $pV = nRT$ with the right units to find moles and molar mass', step: 7 }
	],
	steps: [
		{
			short: 'Gas from a lighter',
			chapter: 'problem',
			title: 'Which gas is inside a lighter?',
			body: [
				'A teacher weighs a disposable lighter, lets some of its gas out into a gas syringe, then weighs the lighter again. It is 0.24 g lighter, and the syringe holds 100 cm³ of gas at 20 °C and 101 kPa.',
				'How many moles of gas is that? And how heavy is one mole of it? The answer tells you which gas is inside.'
			],
			callout: {
				kind: 'warn',
				text: 'Lighter gas burns easily. This is done by a teacher, in a well-aired room, with no flames anywhere nearby.'
			},
			changes: ['+ lighter and gas syringe', '+ the measurements', '+ the question'],
			metrics: { p: '101 kPa', V: '100 cm³', T: '20 °C', n: '?' },
			scene: { entities: lighterScene() }
		},
		{
			short: 'Three laws, one rule',
			chapter: 'derive',
			title: 'pV ÷ T stays the same',
			body: [
				'Boyle’s law says pV stays the same when T is fixed. Charles’s law says V ÷ T stays the same when p is fixed. Put them together: for a fixed amount of gas, <b>pV ÷ T stays the same</b>, whatever you change.',
				'Look at one mole of gas squeezed, stretched, warmed and cooled. pV ÷ T comes out at about 8.3 every time.'
			],
			callout: {
				kind: 'tip',
				text: 'This combined gas law handles a change of pressure and temperature at once, like a balloon rising into thin, cold air.'
			},
			changes: ['− lighter, syringe and card', '+ table for one mole', '+ the combined gas law'],
			metrics: { p: 'changes', V: 'changes', T: 'changes', n: '1 mol' },
			scene: { entities: oneMoleTable() }
		},
		{
			short: 'Same space, same count',
			chapter: 'predict',
			title: 'Hydrogen or carbon dioxide: which has more molecules?',
			body: [
				'Two jars, each holding 24.0 dm³ of gas at RTP. One holds hydrogen, $\\ce{H2}$, the lightest gas. The other holds carbon dioxide, $\\ce{CO2}$, whose molecules are 22 times heavier and much bigger. Which jar holds more molecules?'
			],
			revealBody: [
				'They hold the <b>same number</b>: one mole each. A gas molecule is tiny compared with the empty space around it, so its size barely matters. And at the same temperature, heavy molecules move more slowly but hit as hard on average, so the same number of them gives the same pressure.',
				'The hydrogen jar’s gas weighs 2.0 g; the carbon dioxide jar’s gas weighs 44.0 g. Same count, different masses. This is <b>Avogadro’s law</b>.'
			],
			changes: [
				'− table and equation',
				'+ a jar of hydrogen and a jar of carbon dioxide',
				'~ (after you answer) one mole in each'
			],
			metrics: { p: '1 atm', V: '24.0 dm³ each', T: '293 K', n: '?' },
			predict: {
				question:
					'24.0 dm³ of $\\ce{H2}$ and 24.0 dm³ of $\\ce{CO2}$, both at RTP. Which holds more molecules?',
				choices: [
					{
						text: 'the $\\ce{CO2}$: its molecules are heavier',
						hint: 'Heavier molecules make the gas heavier, but a gas’s pressure depends on how many particles hit the walls, not how heavy each is.'
					},
					{
						text: 'the $\\ce{H2}$: its molecules are smaller, so more fit in',
						hint: 'Gas molecules are tiny compared with the gaps between them, so their size hardly changes how many fit.'
					},
					{ text: 'they hold the same number', correct: true },
					{
						text: 'you can’t tell without weighing them',
						hint: 'You met this in the molar gas volume lesson: one mole of any gas fills 24.0 dm³ at RTP.'
					}
				]
			},
			scene: { entities: twoJars(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: twoJars(true) },
							metrics: { p: '1 atm', V: '24.0 dm³ each', T: '293 K', n: '1 mol each' }
						}
					: {}
		},
		{
			short: 'Meet R',
			chapter: 'derive',
			title: 'pV = nRT',
			body: [
				'For one mole, pV ÷ T is the same for every gas: $101.3 \\times 22.4 \\div 273 = 8.31$. This number is the <b>gas constant</b>, $R = 8.31$ J/(mol K).',
				'Two moles fill twice the volume, so pV ÷ T is twice as big; n moles give n × R. Multiply both sides by T and you get the <b>ideal gas equation</b>: $pV = nRT$.'
			],
			callout: {
				kind: 'tip',
				text: 'With p in kPa and V in dm³, pV comes out in joules, because 1 kPa × 1 dm³ = 1000 Pa × 0.001 m³ = 1 J. Pa with m³ works too. Mixing kPa with m³ does not.'
			},
			changes: ['− the jars', '+ the working for R', '+ the ideal gas equation and its symbols'],
			metrics: { p: 'kPa', V: 'dm³', T: 'K', n: 'mol' },
			scene: { entities: meetR() }
		},
		{
			short: 'Pump in more',
			chapter: 'explore',
			title: 'More moles in the same flask',
			body: [
				'A rigid flask holds 24.0 dm³ at 20 °C (293 K). Pump in more gas and watch the pressure.',
				'One mole gives 101 kPa, about 1 atm. Two moles give 203 kPa, and four moles 406 kPa. Twice the particles make <b>twice the hits</b> on the walls each second, so the pressure is proportional to the amount.'
			],
			callout: {
				kind: 'insight',
				text: 'That is how a bicycle pump works: each stroke pushes more moles of air into the same tyre, so the pressure climbs.'
			},
			changes: [
				'− the working for R',
				'+ a rigid flask of gas',
				'+ slider for the amount',
				'+ p = nRT ÷ V card'
			],
			metrics: pumpIn(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Amount (mol)', min: 1, max: 4, step: 1, value: 1 }]
			},
			scene: pumpIn(1).scene,
			live: (v) => pumpIn(Number(v.n))
		},
		{
			short: 'Which gas?',
			chapter: 'technique',
			title: 'The gas is butane',
			body: [
				'Rearrange $pV = nRT$ to $n = pV \\div RT$. Put in p = 101 kPa, V = 100 cm³ = 0.100 dm³ and T = 20 + 273 = 293 K: the syringe holds 0.00415 mol.',
				'Molar mass is mass ÷ moles: $0.24 \\div 0.00415 = 58$ g/mol. Butane, $\\ce{C4H10}$, has a molar mass of 4 × 12.0 + 10 × 1.0 = 58.0 g/mol. The lighter holds <b>butane</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Molar mass (M) is the mass of one mole, in g/mol. You can find it for any gas by weighing it and measuring p, V and T.'
			},
			changes: [
				'− the flask and card',
				'+ butane’s structure',
				'+ the working for the lighter gas'
			],
			metrics: { p: '101 kPa', V: '0.100 dm³', T: '293 K', n: '0.00415 mol' },
			scene: { entities: butaneScene() }
		},
		{
			short: 'Unit traps',
			chapter: 'insight',
			title: 'Two ways to get it badly wrong',
			body: [
				'Switch between the cases. The same measurements give three very different answers, and only one is right.',
				'Leave the volume in cm³ and you get 1000 times too many moles. Leave the temperature in °C and you get about 15 times too many. Neither is a mistake you can spot from the arithmetic, only from the units.'
			],
			callout: {
				kind: 'warn',
				text: 'Before using $pV = nRT$, convert: p to kPa, V to dm³ (divide cm³ by 1000) and T to kelvin (add 273). Then R = 8.31 fits.'
			},
			changes: ['− molecule and working', '+ switch: right units, cm³ left in, °C left in'],
			metrics: traps('right').metrics,
			interact: {
				kind: 'toggle',
				key: 'trap',
				label: 'Units',
				value: 'right',
				options: [
					{ value: 'right', label: 'Right units' },
					{ value: 'cm3', label: 'cm³ left in' },
					{ value: 'degC', label: '°C left in' }
				]
			},
			scene: traps('right').scene,
			live: (v) => {
				const k = String(v.trap);
				return traps(k === 'cm3' || k === 'degC' ? k : 'right');
			}
		},
		{
			short: 'Heavier than air',
			chapter: 'insight',
			title: 'Why a gas leak sinks to the floor',
			body: [
				'Every jar holds the same number of moles, so the jar with the heaviest molecules holds the densest gas. At RTP, one mole fills 24.0 dm³, so density = M ÷ 24.0. Butane: 58 ÷ 24.0 = 2.4 g/dm³. Air: 29 ÷ 24.0 = 1.2 g/dm³.',
				'Cooking gas (LPG) is mostly butane and propane, about twice as dense as air. A leak <b>sinks</b> and collects near the floor. Open doors and windows, and don’t touch any switch or flame. Natural gas (methane, 16 g/mol) is lighter than air and rises.'
			],
			callout: {
				kind: 'insight',
				text: 'From $pV = nRT$: density = mass ÷ volume = $pM \\div RT$. Denser at high pressure, thinner when hot.'
			},
			changes: ['− the switch', '+ jars of methane, air and butane', '+ densities'],
			metrics: { p: '1 atm', V: '24.0 dm³ per mol', T: '293 K', n: 'same in each jar' },
			scene: { entities: densityScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>For a fixed amount of gas, <b>pV ÷ T stays the same</b>: the gas laws in one rule.</li><li>Equal volumes of any gases at the same temperature and pressure hold <b>equal numbers of moles</b>.</li><li>The <b>ideal gas equation</b> is $pV = nRT$, with $R = 8.31$ J/(mol K).</li><li>Use kPa, dm³ and kelvin (or Pa, m³ and kelvin). Then $n = pV \\div RT$, and molar mass = mass ÷ n.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what pressure and temperature really are, at the level of the molecules, and how fast air molecules fly.'
			},
			changes: ['− the jars', '+ the equation and how to use it'],
			metrics: { p: 'kPa', V: 'dm³', T: 'K', n: 'pV ÷ RT' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A gas fills 8.31 dm³ at 100 kPa and 250 K. How many moles of gas are there? ($R = 8.31$ J/(mol K))',
			answer: 0.4,
			tolerance: 0.01,
			unit: 'mol',
			explain: '$n = pV \\div RT = 100 \\times 8.31 \\div (8.31 \\times 250) = 0.40$ mol.'
		},
		{
			kind: 'choice',
			question:
				'A student puts $T = 20$ (°C) into $n = pV \\div RT$ instead of 293 K. The answer comes out…',
			choices: [
				{ text: 'about 15 times too small' },
				{ text: 'about 15 times too big', correct: true },
				{ text: 'only slightly wrong' }
			],
			explain:
				'$T$ is on the bottom, and 20 is about 15 times smaller than 293, so $n$ is about 15 times too big.'
		},
		{
			kind: 'choice',
			question: '0.0100 mol of a gas has a mass of 0.32 g. The gas could be…',
			choices: [
				{ text: '$\\ce{CH4}$' },
				{ text: '$\\ce{CO2}$' },
				{ text: '$\\ce{O2}$', correct: true },
				{ text: '$\\ce{N2}$' }
			],
			explain: 'Molar mass = mass ÷ n $= 0.32 \\div 0.0100 = 32$ g/mol, which matches $\\ce{O2}$.'
		}
	]
};

export default lesson;
