import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/11-batteries-and-fuel-cells.md
 * Batteries, the cut-open dry cell, the lead–acid cell and the fuel cell are
 * built from rects, segments, circles and counters (no battery entity).
 *
 * Checks: lead–acid E°cell = 1.69 − (−0.36) = 2.05 V; 6 × 2.05 = 12.3 ≈ 12 V.
 * Pb + SO4²⁻ → PbSO4 + 2e⁻ (charge −2 = −2); PbO2 + 4H⁺ + SO4²⁻ + 2e⁻ →
 * PbSO4 + 2H2O (O 6 = 6, H 4 = 4, charge 0 = 0); overall Pb + PbO2 + 2H2SO4 →
 * 2PbSO4 + 2H2O (Pb 2, S 2, O 10, H 4). Fuel cell: 2H2 → 4H⁺ + 4e⁻;
 * O2 + 4H⁺ + 4e⁻ → 2H2O; E°cell = 1.23 − 0.00 = 1.23 V. Li −3.04 V.
 * Practice: 4 × 1.5 = 6.0 V; 4 × 1.10 = 4.4 V; 2.0 A × 3600 s = 7200 C →
 * 0.0746 mol e⁻ → 0.0373 mol H2 × 2.0 g/mol = 0.0746 g ≈ 0.075 g.
 */

type Entities = Record<string, Entity>;

// ── step 1: three batteries ────────────────────────────────────────────────
function three(): Entities {
	return {
		aa: rect(110, 180, 60, 150, { tone: 'teal', fill: 0.4, width: 2 }),
		aaN: rect(128, 168, 24, 12, { tone: 'muted', fill: 0.6, width: 1.5 }),
		aaV: text(140, 255, '1.5 V', { size: 18 }),
		aaL: text(140, 365, 'AA cell', { size: 17 }),
		ph: rect(300, 170, 120, 160, { tone: 'blue', fill: 0.3, width: 2 }),
		phV: text(360, 250, '3.7 V', { size: 18 }),
		phL: text(360, 365, 'phone battery', { size: 17 }),
		car: rect(540, 200, 200, 130, { tone: 'muted', fill: 0.35, width: 2 }),
		carA: rect(570, 186, 24, 14, { tone: 'ink', fill: 0.6, width: 1.5 }),
		carB: rect(686, 186, 24, 14, { tone: 'ink', fill: 0.6, width: 1.5 }),
		carV: text(640, 265, '12 V', { size: 18 }),
		carL: text(640, 365, 'car battery', { size: 17 }),
		q: text(400, 80, 'Why these voltages? Why do two recharge?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: inside a dry cell ──────────────────────────────────────────────
function dryCell(open: boolean): Entities {
	const out: Entities = {
		cs: rect(150, 90, 120, 290, {
			tone: open ? 'muted' : 'teal',
			fill: open ? 0.5 : 0.4,
			width: 2
		}),
		nub: rect(190, 75, 40, 15, { tone: 'muted', fill: 0.6, width: 1.5 })
	};
	if (open) {
		out.paste = rect(162, 102, 96, 266, { tone: 'given', fill: 0.3, width: 1 });
		out.mno2 = rect(178, 120, 64, 232, { tone: 'ink', fill: 0.45, width: 1 });
		out.rod = rect(202, 90, 16, 250, { tone: 'ink', fill: 0.9, width: 1 });
		const labels: [number, string, number, number][] = [
			[120, 'carbon rod: cathode (+)', 218, 120],
			[190, 'manganese dioxide', 240, 190],
			[260, 'moist paste carries ions', 256, 260],
			[340, 'zinc case: anode (−)', 270, 340]
		];
		labels.forEach(([y, t, tx, ty], k) => {
			out[`k${k}`] = segment(330, y, tx + 4, ty, { width: 1.5, tone: 'muted' });
			out[`l${k}`] = text(340, y, t, { size: 17, anchor: 'start' });
		});
		out.eq = text(560, 405, 'case: $\\ce{Zn -> Zn^2+ + 2e-}$', { size: 18 });
	} else {
		out.v = text(210, 235, '1.5 V', { size: 22 });
		out.lab = text(210, 405, 'a zinc–carbon AA cell', { size: 17 });
	}
	return out;
}

// ── step 3: AA against D ───────────────────────────────────────────────────
function sizes(revealed: boolean): Entities {
	const v = revealed ? '1.5 V' : '? V';
	const tone = revealed ? 'result' : 'unknown';
	return {
		aa: rect(212, 210, 66, 130, { tone: 'teal', fill: 0.4, width: 2 }),
		aaN: rect(235, 200, 20, 10, { tone: 'muted', fill: 0.6, width: 1.5 }),
		aaV: text(245, 275, v, { size: 16, tone }),
		aaL: text(245, 365, 'AA cell', { size: 17 }),
		d: rect(440, 130, 130, 210, { tone: 'teal', fill: 0.4, width: 2 }),
		dN: rect(490, 116, 30, 14, { tone: 'muted', fill: 0.6, width: 1.5 }),
		dV: text(505, 235, v, { size: 22, tone }),
		dL: text(505, 365, 'D cell', { size: 17 }),
		...(revealed
			? {
					cap: text(400, 410, 'same reactions, same voltage; the D cell lasts longer', { size: 18 })
				}
			: {})
	};
}

// ── steps 4 and 5: the lead–acid cell ──────────────────────────────────────
function leadAcid(mode: 'plain' | 'discharge' | 'charge'): Entities {
	const out: Entities = {
		bk: glass('beaker', 200, 360, { w: 220, h: 200, fill: 0.75, liquid: 'blue', liquidAlpha: 0.1 }),
		pb: rect(140, 170, 30, 180, { tone: 'muted', fill: 0.6, width: 2 }),
		po: rect(230, 170, 30, 180, { tone: 'ink', fill: 0.75, width: 2 }),
		w1: segment(155, 170, 155, 100, { width: 2.5 }),
		w2: segment(155, 100, 166, 100, { width: 2.5 }),
		w3: segment(234, 100, 245, 100, { width: 2.5 }),
		w4: segment(245, 100, 245, 170, { width: 2.5 }),
		lA: text(130, 388, 'lead (−)', { size: 16 }),
		lB: text(275, 388, 'lead dioxide (+)', { size: 16 }),
		lS: text(200, 414, 'sulfuric acid', { size: 16 })
	};
	if (mode === 'charge') {
		out.ld = rect(166, 82, 68, 36, { tone: 'given', fill: 0.3, width: 2 });
		out.ldL = text(200, 100, 'charger', { size: 14 });
	} else {
		out.ld = circle(200, 100, 22, { tone: 'given', filled: true });
		out.ldL = text(200, 100, 'bulb', { size: 14 });
	}
	if (mode !== 'plain') {
		const dis = mode === 'discharge';
		out.fa = dis
			? segment(132, 152, 132, 102, { arrow: 'end', tone: 'blue', width: 3 })
			: segment(132, 102, 132, 152, { arrow: 'end', tone: 'blue', width: 3 });
		out.fb = dis
			? segment(268, 102, 268, 152, { arrow: 'end', tone: 'blue', width: 3 })
			: segment(268, 152, 268, 102, { arrow: 'end', tone: 'blue', width: 3 });
		out.faL = text(108, 127, '$\\ce{e-}$', { size: 18, tone: 'blue' });
		out.cA = rect(135, 250, 40, 100, { tone: 'muted', fill: dis ? 0.35 : 0, width: dis ? 1.5 : 0 });
		out.cB = rect(225, 250, 40, 100, { tone: 'muted', fill: dis ? 0.35 : 0, width: dis ? 1.5 : 0 });
		out.info = panel(
			360,
			90,
			410,
			dis
				? [
						'running (discharging):',
						'$\\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$',
						'both plates coat with $\\ce{PbSO4}$',
						'electricity out'
					]
				: [
						'charging:',
						'$\\ce{2PbSO4 + 2H2O -> Pb + PbO2 + 2H2SO4}$',
						'back to Pb and $\\ce{PbO2}$',
						'electricity in: this is electrolysis'
					],
			{ size: 17, highlight: 1 }
		);
	} else {
		out.info = panel(
			360,
			60,
			410,
			[
				'anode (lead), $E^\\circ = -0.36$ V:',
				'$\\ce{Pb + SO4^2- -> PbSO4 + 2e-}$',
				'cathode (lead dioxide), $E^\\circ = +1.69$ V:',
				'$\\ce{PbO2 + 4H+ + SO4^2- + 2e- -> PbSO4 + 2H2O}$',
				'$E^\\circ_{cell} = 1.69 - (-0.36) = 2.05$ V',
				'6 cells in series: about 12 V'
			],
			{ size: 16, highlight: 4 }
		);
	}
	return out;
}

// ── step 6: lithium-ion ────────────────────────────────────────────────────
function lithiumIon(): Entities {
	const out: Entities = {
		box: rect(90, 140, 620, 200, { tone: 'ink', fill: 0, width: 2 }),
		sep: segment(400, 150, 400, 330, { width: 2, dashed: true, tone: 'muted' }),
		gL: text(190, 362, 'graphite (−)', { size: 17 }),
		oL: text(590, 362, 'metal oxide (+)', { size: 17 }),
		run: segment(300, 110, 500, 110, { arrow: 'end', tone: 'accent', width: 3 }),
		runL: text(400, 82, 'running: $\\ce{Li+}$ moves to the oxide', { size: 18 }),
		chg: text(400, 405, 'charging: $\\ce{Li+}$ is pushed back into the graphite', {
			size: 17,
			tone: 'muted'
		})
	};
	[160, 200, 240, 280, 320].forEach((y, k) => {
		out[`g${k}`] = segment(120, y, 270, y, { width: 3 });
	});
	[540, 590, 640].forEach((x, i) =>
		[180, 225, 270, 315].forEach((y, j) => {
			out[`o${i}${j}`] = counter(x, y, { r: 12, tone: 'muted' });
		})
	);
	(
		[
			[330, 200],
			[460, 260],
			[350, 300]
		] as const
	).forEach(([x, y], k) => {
		out[`li${k}`] = counter(x, y, { r: 15, tone: 'accent', text: 'Li', label: '+' });
	});
	return out;
}

// ── step 7: hydrogen fuel cell ─────────────────────────────────────────────
function fuelCell(revealed: boolean): Entities {
	return {
		box: rect(90, 140, 280, 190, { tone: 'ink', fill: 0.05, width: 2 }),
		mem: rect(222, 145, 16, 180, { tone: 'teal', fill: 0.45, width: 1.5 }),
		an: rect(170, 145, 12, 180, { tone: 'muted', fill: 0.7, width: 1.5 }),
		ca: rect(278, 145, 12, 180, { tone: 'muted', fill: 0.7, width: 1.5 }),
		w1: segment(176, 140, 176, 80, { width: 2.5 }),
		w2: segment(176, 80, 214, 80, { width: 2.5 }),
		w3: segment(246, 80, 284, 80, { width: 2.5 }),
		w4: segment(284, 80, 284, 140, { width: 2.5 }),
		bulb: circle(230, 80, 16, { tone: 'given', filled: true }),
		fe: segment(110, 105, 160, 105, { arrow: 'end', tone: 'blue', width: 2.5 }),
		feL: text(135, 85, '$\\ce{e-}$', { size: 17, tone: 'blue' }),
		hIn: segment(30, 290, 88, 290, { arrow: 'end', width: 2.5 }),
		hL: text(60, 268, '$\\ce{H2}$', { size: 18 }),
		oIn: segment(440, 250, 372, 250, { arrow: 'end', width: 2.5 }),
		oL: text(415, 226, '$\\ce{O2}$', { size: 18 }),
		wOut: segment(330, 332, 330, 380, { arrow: 'end', width: 2.5 }),
		wL: text(330, 405, '$\\ce{H2O}$ out', { size: 17 }),
		anL: text(130, 160, '−', { size: 22 }),
		caL: text(330, 160, '+', { size: 22 }),
		memL: text(170, 360, 'membrane lets $\\ce{H+}$ through', { size: 15 }),
		work: panel(
			465,
			80,
			310,
			revealed
				? [
						'−: $\\ce{2H2 -> 4H+ + 4e-}$',
						'+: $\\ce{O2 + 4H+ + 4e- -> 2H2O}$',
						'$E^\\circ$: 0.00 V and +1.23 V',
						'$E^\\circ_{cell} = 1.23 - 0.00 = 1.23$ V',
						'overall: $\\ce{2H2 + O2 -> 2H2O}$'
					]
				: [
						'−: $\\ce{2H2 -> 4H+ + 4e-}$',
						'+: $\\ce{O2 + 4H+ + 4e- -> 2H2O}$',
						'$E^\\circ$: 0.00 V and +1.23 V',
						'$E^\\circ_{cell} = \\ ?$ V'
					],
			{ size: 16, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
}

const lesson: LessonInput = {
	id: 'batteries-and-fuel-cells',
	title: 'Batteries and fuel cells',
	summary:
		'An AA cell gives 1.5 V, a phone battery 3.7 V and a car battery 12 V. Electrode potentials explain each one, why some recharge, and how a fuel cell runs on hydrogen.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['electrode-potentials'],
	metrics: [
		{ key: 'v', label: 'Voltage' },
		{ key: 'kind', label: 'Type' },
		{ key: 'recharge', label: 'Rechargeable' }
	],
	goals: [
		{ text: 'Describe a dry cell as a primary cell', step: 2 },
		{ text: 'Explain that voltage depends on the reactions, not the size', step: 3 },
		{ text: 'Work out the voltage of a lead–acid cell and explain recharging', step: 5 },
		{ text: 'Explain how a hydrogen fuel cell works and find its $E^\\circ_{cell}$', step: 7 }
	],
	steps: [
		{
			short: 'Three batteries',
			chapter: 'problem',
			title: 'Why 1.5 V, 3.7 V and 12 V?',
			body: [
				'An AA cell gives 1.5 V, a phone battery 3.7 V and a car battery 12 V. The AA cell is thrown away when flat; the other two can be recharged hundreds of times.',
				'Every one of them is a galvanic cell. What decides its voltage, and what lets some run backwards?'
			],
			callout: {
				kind: 'concept',
				text: 'Strictly, a cell is one pair of electrodes and a battery is several cells joined together. A car battery is six cells.'
			},
			changes: ['+ an AA cell, a phone battery and a car battery', '+ the questions'],
			metrics: { v: '?', kind: '?', recharge: '?' },
			scene: { entities: three() }
		},
		{
			short: 'Inside an AA',
			chapter: 'explore',
			title: 'Inside a dry cell',
			body: [
				'An everyday zinc–carbon cell is a galvanic cell with no runny liquid: a <b>dry cell</b>. The zinc case is the anode. A carbon rod in the middle, packed in manganese dioxide, is the cathode, and a moist paste carries the ions.',
				'Zinc atoms give up electrons, $\\ce{Zn -> Zn^2+ + 2e-}$, and manganese dioxide takes them. When the chemicals are used up the cell is flat. It can’t be recharged: it is a <b>primary cell</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Alkaline cells use the same zinc and manganese dioxide with a potassium hydroxide paste. They last longer, but they also give 1.5 V.'
			},
			changes: ['− the three batteries', '+ a big AA cell', '+ view switch'],
			metrics: { v: '1.5 V', kind: 'primary', recharge: 'no' },
			interact: {
				kind: 'toggle',
				key: 'view',
				label: 'View',
				value: 'outside',
				options: [
					{ value: 'outside', label: 'outside' },
					{ value: 'open', label: 'cut open' }
				]
			},
			scene: { entities: dryCell(false) },
			live: (v) => ({ scene: { entities: dryCell(String(v.view) === 'open') } })
		},
		{
			short: 'Bigger cell?',
			chapter: 'predict',
			title: 'Does a bigger cell give more volts?',
			body: [
				'A big D cell for a torch holds far more zinc and manganese dioxide than an AA cell. What voltage does it give?'
			],
			revealBody: [
				'<b>1.5 V, the same.</b> The voltage comes from the reactions, from the gap between the two electrode potentials. The size only decides how much reaction there is to use, so the D cell lasts longer.',
				'To get a higher voltage you need a different pair of reactions, or cells joined in series.'
			],
			callout: {
				kind: 'warn',
				text: 'A bigger battery does not mean more volts. A D cell and an AA cell both give 1.5 V. Size sets how long a cell lasts; the chemistry sets its voltage.'
			},
			changes: [
				'− the cut-open cell',
				'+ an AA cell and a D cell',
				'~ (after you answer) both voltages'
			],
			metrics: { v: '?', kind: 'primary', recharge: 'no' },
			predict: {
				question: 'A D cell gives…',
				choices: [
					{ text: '1.5 V, the same as an AA', correct: true },
					{
						text: 'more than 1.5 V',
						hint: 'Voltage depends on which reactions happen, not on how much stuff there is.'
					},
					{
						text: 'less than 1.5 V',
						hint: 'More zinc doesn’t weaken the push. The same reactions give the same voltage.'
					}
				]
			},
			scene: { entities: sizes(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sizes(true) },
							metrics: { v: '1.5 V', kind: 'primary', recharge: 'no' }
						}
					: {}
		},
		{
			short: 'Lead–acid',
			chapter: 'derive',
			title: 'The car battery: lead and lead dioxide',
			body: [
				'A car battery has plates of lead and lead dioxide in sulfuric acid. Both plates turn into lead sulfate as the cell works. Using the electrode potentials, $E^\\circ_{cell} = 1.69 - (-0.36) = 2.05$ V.',
				'One cell gives about 2 V, so six cells joined in series give the <b>12 V</b> a car needs. Voltages of cells in series add up.'
			],
			callout: {
				kind: 'tip',
				text: 'Car batteries hold strong sulfuric acid. They are sealed for a reason: never open one, and recycle old ones properly, because lead is toxic.'
			},
			changes: ['− the AA and D cells', '+ one lead–acid cell with a bulb', '+ its half-equations'],
			metrics: { v: '2.05 V per cell', kind: '?', recharge: '?' },
			scene: { entities: leadAcid('plain') }
		},
		{
			short: 'Recharging',
			chapter: 'explore',
			title: 'Push the electrons back: recharging',
			body: [
				'As the car runs, both plates become lead sulfate. But lead sulfate stays stuck to the plates, so the reaction can be pushed back. The car’s alternator, a generator, forces electrons the other way.',
				'Charging is electrolysis: it turns lead sulfate back into lead and lead dioxide. A cell that can be recharged like this is a <b>secondary cell</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A cell is rechargeable only if its reaction can be cleanly reversed, with the products kept on the electrodes. In a zinc–carbon cell they can’t, so it is thrown away.'
			},
			changes: [
				'~ the half-equations become the overall reaction',
				'+ electron arrows',
				'+ mode switch'
			],
			metrics: { v: '2.05 V per cell', kind: 'secondary', recharge: 'yes' },
			interact: {
				kind: 'toggle',
				key: 'mode',
				label: 'Mode',
				value: 'discharge',
				options: [
					{ value: 'discharge', label: 'running' },
					{ value: 'charge', label: 'charging' }
				]
			},
			scene: { entities: leadAcid('discharge') },
			live: (v) => ({
				scene: { entities: leadAcid(String(v.mode) === 'charge' ? 'charge' : 'discharge') }
			})
		},
		{
			short: 'Lithium-ion',
			chapter: 'insight',
			title: 'Lithium-ion: ions shuttle back and forth',
			body: [
				'A phone battery uses lithium, the metal at the very bottom of the electrochemical series ($E^\\circ = -3.04$ V). That huge gap gives about <b>3.7 V</b> from one cell.',
				'There is no lithium metal and no water inside. Lithium ions slip in between layers of graphite as the phone charges, and move back into a metal oxide as it runs. Light and powerful, it runs phones, laptops and electric scooters.'
			],
			callout: {
				kind: 'tip',
				text: 'A damaged or swollen lithium battery can catch fire. Never pierce or crush one, use the right charger, and recycle old ones.'
			},
			changes: [
				'− the lead–acid cell',
				'+ graphite and metal oxide electrodes',
				'+ lithium ions moving between them'
			],
			metrics: { v: '3.7 V', kind: 'secondary', recharge: 'yes' },
			scene: { entities: lithiumIon() }
		},
		{
			short: 'Fuel cell',
			chapter: 'technique',
			title: 'A fuel cell runs on hydrogen',
			body: [
				'A fuel cell never goes flat: fuel and oxygen are fed in all the time. In a hydrogen fuel cell, hydrogen gives electrons at the anode, $\\ce{2H2 -> 4H+ + 4e-}$, and oxygen takes them at the cathode, $\\ce{O2 + 4H+ + 4e- -> 2H2O}$.',
				'The hydrogen half-cell is the standard hydrogen electrode, 0.00 V, and $E^\\circ$ for oxygen is +1.23 V. What is $E^\\circ_{cell}$?'
			],
			revealBody: [
				'<b>1.23 V.</b> $E^\\circ_{cell} = 1.23 - 0.00 = 1.23$ V. The overall reaction is $\\ce{2H2 + O2 -> 2H2O}$: the only product is water.',
				'Hydrogen buses and the spacecraft that flew to the Moon used fuel cells. Roadside breath testers use a tiny one that runs on alcohol instead of hydrogen.'
			],
			callout: {
				kind: 'tip',
				text: 'A fuel cell is not free energy: the hydrogen has to be made first, ideally by electrolysis of water using solar or wind power.'
			},
			changes: [
				'− the lithium-ion cell',
				'+ a hydrogen fuel cell',
				'+ its half-equations',
				'~ (after you answer) the cell voltage'
			],
			metrics: { v: '?', kind: 'fuel cell', recharge: 'refuel' },
			interact: {
				kind: 'input',
				prompt: 'E°cell = ? V',
				answer: 1.23,
				tolerance: 0.01,
				hints: [
					{
						values: [-1.23],
						text: 'Oxygen’s half-cell is the cathode (higher up), so it goes first: 1.23 − 0.00.'
					},
					{
						values: [2.46],
						text: 'Don’t double E° for the 2 in the equation: a voltage doesn’t depend on how many molecules react.'
					}
				],
				otherHint: 'Cathode minus anode: 1.23 − 0.00.'
			},
			scene: { entities: fuelCell(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: fuelCell(true) },
							metrics: { v: '1.23 V', kind: 'fuel cell', recharge: 'refuel' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every battery is a galvanic cell: its voltage is the <b>gap between two electrode potentials</b>, and cells in series add up.</li><li>Size sets how long a cell lasts, not its voltage.</li><li>A <b>primary cell</b> (zinc–carbon) is used once; a <b>secondary cell</b> (lead–acid, lithium-ion) is recharged by electrolysis.</li><li>Lithium’s very negative $E^\\circ$ gives lithium-ion cells about 3.7 V.</li><li>A <b>fuel cell</b> is fed fuel and oxygen all the time; hydrogen and oxygen give 1.23 V and only water.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a new module. Carbon builds millions of compounds, and you’ll start by learning to draw them.'
			},
			changes: ['− the fuel cell', '+ table of cells', '+ the rule for voltage'],
			metrics: { v: '1.5 to 12 V', kind: 'all', recharge: 'some' },
			scene: {
				entities: {
					tbl: table(
						100,
						70,
						[
							['cell', 'voltage', 'recharge?'],
							['zinc–carbon (AA)', '1.5 V', 'no'],
							['lead–acid (car)', '2 V × 6 = 12 V', 'yes'],
							['lithium-ion (phone)', '3.7 V', 'yes'],
							['hydrogen fuel cell', '1.23 V at most', 'refuel']
						],
						{ colW: [250, 200, 150], rowH: 46, size: 18 }
					),
					rule: text(400, 340, 'voltage = the gap between the two $E^\\circ$ values', {
						size: 20,
						tone: 'result'
					}),
					rule2: text(400, 380, 'size = how long it lasts', { size: 18, tone: 'muted' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A motorcycle needs a 6 V lead–acid battery. Each lead–acid cell gives about 2 V. How many cells are joined in series?',
			answer: 3,
			unit: 'cells',
			explain: 'Voltages of cells in series add: $3 \\times 2 = 6$ V.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a secondary (rechargeable) cell?',
			choices: [
				{ text: 'a zinc–carbon AA cell' },
				{ text: 'a hydrogen fuel cell' },
				{ text: 'a lithium-ion phone battery', correct: true },
				{ text: 'a zinc–carbon D cell' }
			],
			explain:
				'A lithium-ion cell can be pushed back by charging. Zinc–carbon cells are primary cells, and a fuel cell is refuelled, not recharged.'
		},
		{
			kind: 'choice',
			question: 'What is the only chemical product of a hydrogen–oxygen fuel cell?',
			choices: [
				{ text: 'carbon dioxide' },
				{ text: 'water', correct: true },
				{ text: 'hydrogen peroxide' },
				{ text: 'lead sulfate' }
			],
			explain:
				'Overall, $\\ce{2H2 + O2 -> 2H2O}$: the fuel cell turns hydrogen and oxygen into water and electricity.'
		}
	]
};

export default lesson;
