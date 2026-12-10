import type { Entity } from '@dfs/engine';
import { glass, particleBox } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-states-and-solutions/05-partial-pressures.md
 * Mixtures are chem-2d particleBoxes with two kinds of particle. The
 * mountain is a polygon, stacked bars are rects, and the gas-over-water
 * apparatus is a conical flask plus rects and segments.
 *
 * Numbers (python3): flask 24.0 dm³ at 289 K: 1 mol → 100.1 kPa, 2 mol →
 * 200.1 kPa. Air at 101 kPa: 78.8, 21.2, 1.0 kPa. O2 = 0.21 × p: 101 → 21.2,
 * 78 → 16.4, 66 → 13.9, 34 → 7.1 kPa. Over water: 101 − 2.3 = 98.7 kPa;
 * n = 98.7 × 0.120 ÷ (8.31 × 293) = 0.00486 mol; Mg 0.118 g. Heliox: 1 mol
 * each, 150 kPa each of 300 kPa; oxygen 32 ÷ 36 = 89 % of the mass.
 */

type Entities = Record<string, Entity>;

// ── Mountain ────────────────────────────────────────────────────────────────
function mountain(): Entities {
	return {
		mtn: polygon([30, 400, 260, 90, 490, 400], { tone: 'muted', fill: 0.3, width: 2 }),
		snow: polygon([225, 137, 260, 90, 295, 137], { tone: 'blue', fill: 0.08, width: 1.5 })
	};
}

function problemScene(): Entities {
	return {
		...mountain(),
		topL: text(260, 64, 'summit: 34 kPa, 21 % oxygen', { size: 17 }),
		footL: text(260, 418, 'sea level: 101 kPa, 21 % oxygen', { size: 17 }),
		push: panel(520, 120, 250, ['at sea level: ? kPa', 'at the summit: ? kPa'], {
			title: 'Oxygen’s push',
			size: 18
		})
	};
}

// ── Step 2: a model box of air ──────────────────────────────────────────────
type Mix = 'n2' | 'o2' | 'both';
function airBox(k: Mix) {
	const n = k === 'o2' ? 0 : 8;
	const n2 = k === 'n2' ? 0 : 2;
	const hl = k === 'n2' ? 0 : k === 'o2' ? 1 : 2;
	const metrics = {
		n2: { total: '80 kPa', pA: '80 kPa', x: '0.8', n: '8 of 10' },
		o2: { total: '20 kPa', pA: '20 kPa', x: '0.2', n: '2 of 10' },
		both: { total: '100 kPa', pA: '80 + 20 kPa', x: '0.8 and 0.2', n: '10 particles' }
	}[k];
	return {
		scene: {
			entities: {
				air: particleBox(60, 90, 300, 300, {
					n,
					n2,
					r: 11,
					tone: 'blue',
					tone2: 'error',
					diffuse: 1,
					heat: 2,
					arrows: true,
					lid: true,
					seed: 61
				}),
				model: panel(
					410,
					110,
					360,
					['nitrogen alone: 80 kPa', 'oxygen alone: 20 kPa', 'both together: 100 kPa'],
					{ title: 'A model box of air', size: 18, highlight: hl }
				)
			}
		},
		metrics
	};
}

// ── Step 3: add oxygen to nitrogen ──────────────────────────────────────────
function addGas(revealed: boolean): Entities {
	const box = (x: number, n2: number) =>
		particleBox(x, 110, 240, 240, {
			n: 6,
			n2,
			r: 11,
			tone: 'blue',
			tone2: 'error',
			diffuse: 1,
			heat: 2,
			arrows: true,
			lid: true,
			seed: 63
		});
	return {
		head: text(400, 78, '24.0 dm³ flask at 289 K (16 °C)', { size: 18 }),
		flaskA: box(60, 0),
		flaskB: box(480, 6),
		lA: text(180, 374, '1 mol $\\ce{N2}$: 100 kPa', { size: 17 }),
		lB: text(600, 374, revealed ? '100 + 100 = 200 kPa' : '? kPa', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		}),
		add: segment(320, 230, 460, 230, { arrow: 'end', width: 3, tone: 'accent' }),
		addL: text(390, 206, '+ 1 mol $\\ce{O2}$', { size: 16, tone: 'accent' })
	};
}

// ── Step 4 and 8: air split by mole fraction ────────────────────────────────
function airBar(): Entities {
	return {
		barAr: rect(80, 90, 100, 3, { tone: 'muted', fill: 0.8, width: 1 }),
		barO2: rect(80, 93, 100, 63, { tone: 'error', fill: 0.6, width: 1 }),
		barN2: rect(80, 156, 100, 234, { tone: 'blue', fill: 0.5, width: 1 }),
		barT: text(130, 66, 'air: 101 kPa', { size: 17 }),
		lAr: text(195, 88, 'Ar: 1 kPa', { size: 15, anchor: 'start', tone: 'muted' }),
		lO2: text(195, 125, '$\\ce{O2}$: 21 kPa', { size: 16, anchor: 'start', tone: 'error' }),
		lN2: text(195, 273, '$\\ce{N2}$: 79 kPa', { size: 16, anchor: 'start', tone: 'blue' })
	};
}

function daltonScene(): Entities {
	return {
		...airBar(),
		law: panel(
			360,
			80,
			410,
			[
				'$p_{total} = p_A + p_B + \\dots$',
				'$p_A = n_A RT \\div V$',
				'$p_A \\div p_{total} = n_A \\div n_{total} = x_A$',
				'$p_A = x_A \\, p_{total}$',
				'air: $p(\\ce{O2}) = 0.21 \\times 101 = 21$ kPa'
			],
			{ title: 'Dalton’s law', size: 18, highlight: 3 }
		)
	};
}

// ── Step 5: climb the mountain ──────────────────────────────────────────────
const PLACES = [
	{ name: 'Mumbai (sea level)', h: 0, p: 101 },
	{ name: 'Shimla', h: 2200, p: 78 },
	{ name: 'Leh', h: 3500, p: 66 },
	{ name: 'Everest summit', h: 8849, p: 34 }
];
function climb(v: number) {
	const pl = PLACES[Math.max(0, Math.min(3, Math.round(v)))] ?? PLACES[0]!;
	const y = 400 - (310 * pl.h) / 8849;
	const x = 30 + (230 * (400 - y)) / 310;
	const po2 = (0.21 * pl.p).toFixed(1);
	return {
		scene: {
			entities: {
				...mountain(),
				climber: counter(x + 4, y - 12, { r: 9, tone: 'accent' }),
				place: panel(
					520,
					100,
					250,
					[
						`height: ${pl.h === 0 ? '0' : pl.h.toLocaleString('en-US').replace(',', ' ')} m`,
						`total: ${pl.p} kPa`,
						'oxygen: 21 %',
						`$p(\\ce{O2}) = 0.21 \\times ${pl.p}$`,
						`= ${po2} kPa`
					],
					{ title: pl.name, size: 17, highlight: 4 }
				)
			}
		},
		metrics: {
			total: `${pl.p} kPa`,
			pA: `${po2} kPa`,
			x: '0.21',
			n: 'less air higher up'
		}
	};
}

// ── Step 6: hydrogen over water ─────────────────────────────────────────────
function overWater(): Entities {
	return {
		flask: glass('conical', 110, 390, {
			w: 100,
			h: 120,
			fill: 0.3,
			liquid: 'teal',
			bubbles: 4,
			label: 'magnesium + dilute acid'
		}),
		t1: segment(110, 270, 110, 240, { width: 4 }),
		t2: segment(110, 240, 240, 240, { width: 4 }),
		t3: segment(240, 240, 240, 390, { width: 4 }),
		t4: segment(240, 390, 300, 390, { width: 4 }),
		t5: segment(300, 390, 300, 372, { width: 4 }),
		trough: rect(220, 300, 200, 100, { tone: 'blue', fill: 0.25, width: 2 }),
		cylWater: rect(272, 200, 56, 178, { tone: 'blue', fill: 0.35, width: 0 }),
		cylGas: particleBox(272, 112, 56, 86, { n: 6, r: 6, heat: 2, outline: false, seed: 65 }),
		cylinder: rect(270, 110, 60, 270, { fill: 0, width: 2.5 }),
		gasL: text(300, 88, '120 cm³ of gas at 20 °C', { size: 16 }),
		wet: panel(
			450,
			70,
			320,
			[
				'$\\ce{Mg + 2HCl -> MgCl2 + H2}$',
				'total: 101 kPa',
				'water vapour: 2.3 kPa',
				'$p(\\ce{H2}) = 101 - 2.3 = 98.7$ kPa',
				'$n = 98.7 \\times 0.120 \\div (8.31 \\times 293)$',
				'$n = 0.00486$ mol of $\\ce{H2}$'
			],
			{ title: 'Wet hydrogen', size: 16, highlight: 5 }
		)
	};
}

// ── Step 7: heliox ──────────────────────────────────────────────────────────
function heliox(): Entities {
	return {
		massT: text(220, 80, 'by mass', { size: 18 }),
		massHe: rect(160, 100, 120, 29, { tone: 'teal', fill: 0.6, width: 1 }),
		massO2: rect(160, 129, 120, 231, { tone: 'error', fill: 0.5, width: 1 }),
		massHeL: text(150, 114, 'helium 11 %', { size: 15, anchor: 'end', tone: 'teal' }),
		massO2L: text(220, 245, 'oxygen 89 %', { size: 16 }),
		molT: text(480, 80, 'by moles', { size: 18 }),
		molHe: rect(420, 100, 120, 130, { tone: 'teal', fill: 0.6, width: 1 }),
		molO2: rect(420, 230, 120, 130, { tone: 'error', fill: 0.5, width: 1 }),
		molHeL: text(480, 165, 'helium 50 %', { size: 16 }),
		molO2L: text(480, 295, 'oxygen 50 %', { size: 16 }),
		hx: panel(
			555,
			100,
			220,
			['4.0 g He = 1.0 mol', '32.0 g $\\ce{O2}$ = 1.0 mol', '150 kPa each'],
			{
				title: 'Heliox at 300 kPa',
				size: 16,
				highlight: 2
			}
		)
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...airBar(),
		rules: panel(360, 90, 410, [
			'$p_{total} = p_A + p_B + \\dots$',
			'$p_A = x_A \\, p_{total}$',
			'$x_A = n_A \\div n_{total}$',
			'over water: subtract water vapour'
		])
	};
}

const lesson: LessonInput = {
	id: 'partial-pressures',
	title: 'Dalton’s law of partial pressures',
	summary:
		'The air on top of Mount Everest is still 21 % oxygen, yet climbers gasp for breath. Each gas in a mixture pushes on its own, and the pushes add up.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['ideal-gas-equation'],
	metrics: [
		{ key: 'total', label: 'Total' },
		{ key: 'pA', label: 'Partial' },
		{ key: 'x', label: 'Mole fraction' },
		{ key: 'n', label: 'Moles' }
	],
	goals: [
		{
			text: 'Explain why each gas in a mixture exerts its own pressure, and the pressures add up',
			step: 3
		},
		{
			text: 'Use Dalton’s law, $p_{total} = p_A + p_B + \\dots$, and $p_A = x_A \\, p_{total}$',
			step: 4
		},
		{ text: 'Find the partial pressure of oxygen at different heights', step: 5 },
		{ text: 'Correct for water vapour when a gas is collected over water', step: 6 }
	],
	steps: [
		{
			short: 'Thin air',
			chapter: 'problem',
			title: 'Still 21 % oxygen, so why gasp?',
			body: [
				'Air is a mixture: by moles, 78 % nitrogen, 21 % oxygen and about 1 % argon. At the top of Mount Everest (8849 m) the air is <b>still 21 % oxygen</b>. Yet climbers struggle for every breath, and most carry bottled oxygen.',
				'The air pressure up there is only about 34 kPa, a third of the 101 kPa at sea level. How hard does the oxygen alone push, at the bottom and at the top?'
			],
			callout: {
				kind: 'concept',
				text: 'Mole percentages count particles: in every 100 particles of air, about 78 are nitrogen molecules and 21 are oxygen molecules.'
			},
			changes: ['+ a mountain with pressures at the foot and the summit', '+ the question'],
			metrics: { total: '101 kPa and 34 kPa', pA: '?', x: '0.21', n: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Each gas alone',
			chapter: 'explore',
			title: 'Every gas hits the walls on its own',
			body: [
				'Here is a model box of air: 10 particles, 8 of nitrogen and 2 of oxygen, at 100 kPa. Switch off the oxygen. The nitrogen particles hit the walls as often as before, so they push with 80 kPa.',
				'Now switch to oxygen only: 20 kPa. With both, the hits add: 80 + 20 = 100 kPa. Gas particles are far apart and don’t pull on each other, so each gas <b>pushes as if it were alone</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The pressure one gas in a mixture would exert if it filled the container alone is its <b>partial pressure</b>.'
			},
			changes: ['− the mountain', '+ a model box of air', '+ switch: nitrogen, oxygen, both'],
			metrics: airBox('both').metrics,
			interact: {
				kind: 'toggle',
				key: 'mix',
				label: 'In the box',
				value: 'both',
				options: [
					{ value: 'n2', label: 'Nitrogen only' },
					{ value: 'o2', label: 'Oxygen only' },
					{ value: 'both', label: 'Both' }
				]
			},
			scene: airBox('both').scene,
			live: (v) => {
				const k = String(v.mix);
				return airBox(k === 'n2' || k === 'o2' ? k : 'both');
			}
		},
		{
			short: 'Add a second gas',
			chapter: 'predict',
			title: 'Pump oxygen into a flask of nitrogen',
			body: [
				'A rigid 24.0 dm³ flask at 16 °C (289 K) holds 1 mol of nitrogen, at 100 kPa. You pump in 1 mol of oxygen as well, keeping the same flask and temperature. What is the pressure now?'
			],
			revealBody: [
				'The nitrogen molecules hit the walls as often and as hard as before, pushing 100 kPa. The new oxygen molecules add <b>their own hits</b>: another 100 kPa, since $1 \\times 8.31 \\times 289 \\div 24.0 = 100$ kPa.',
				'Total: 200 kPa. The gas is mostly empty space, so a second gas doesn’t hide in the gaps; it adds to the pushing.'
			],
			changes: [
				'− the model box',
				'+ a flask of nitrogen',
				'+ the same flask with oxygen added',
				'~ (after you answer) 200 kPa'
			],
			metrics: { total: '?', pA: '100 kPa (nitrogen)', x: '?', n: '2 mol' },
			predict: {
				question:
					'1 mol of $\\ce{O2}$ is added to a flask holding 1 mol of $\\ce{N2}$ at 100 kPa, same volume and temperature. The pressure becomes…',
				choices: [
					{
						text: '100 kPa: the oxygen fills the gaps',
						hint: 'A gas is mostly empty space, but every oxygen molecule still hits the walls. More molecules, more hits.'
					},
					{ text: '200 kPa', correct: true },
					{
						text: '50 kPa for each gas, 100 kPa in all',
						hint: 'The nitrogen molecules still hit the walls as often as before; adding oxygen doesn’t slow them down.'
					},
					{
						text: 'more than 200 kPa: oxygen is heavier',
						hint: 'At the same temperature, heavier molecules move more slowly, so a mole of any gas pushes the same.'
					}
				]
			},
			scene: { entities: addGas(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: addGas(true) },
							metrics: { total: '200 kPa', pA: '100 kPa (nitrogen)', x: '0.5', n: '2 mol' }
						}
					: {}
		},
		{
			short: 'Dalton’s law',
			chapter: 'derive',
			title: 'Pressures add; each share follows the moles',
			body: [
				'<b>Dalton’s law</b>: the total pressure of a mixture is the sum of the partial pressures, $p_{total} = p_A + p_B + \\dots$. Each gas obeys $pV = nRT$ on its own, so its partial pressure is $n_A RT \\div V$.',
				'Divide by the total: $p_A \\div p_{total} = n_A \\div n_{total}$. That share of the moles is the <b>mole fraction</b>, $x_A$. So $p_A = x_A \\, p_{total}$: in air at 101 kPa, oxygen pushes $0.21 \\times 101 = 21$ kPa.'
			],
			callout: {
				kind: 'tip',
				text: 'Mole fractions of all the gases in a mixture add up to 1, in the same way that the partial pressures add up to the total.'
			},
			changes: ['− the flasks', '+ a bar of air split by mole fraction', '+ Dalton’s law working'],
			metrics: { total: '101 kPa', pA: '21 kPa (oxygen)', x: '0.21', n: 'any' },
			scene: { entities: daltonScene() }
		},
		{
			short: 'Climb the mountain',
			chapter: 'explore',
			title: 'Less air, less oxygen push',
			body: [
				'Climb the mountain. Oxygen stays 21 % of the air all the way up, but the total pressure falls, so oxygen’s partial pressure falls with it: 21.2 kPa at sea level, 13.9 kPa in Leh and only <b>7.1 kPa</b> on the summit of Everest, a third of sea level.',
				'Your lungs take in oxygen faster when its partial pressure is higher. That is why visitors to Leh rest for a day or two when they arrive, and why most climbers breathe bottled oxygen near the top of Everest.'
			],
			callout: {
				kind: 'warn',
				text: 'Mountain air does not contain a smaller share of oxygen. It is still 21 % oxygen; there is less air in every breath, so the oxygen pushes less.'
			},
			changes: [
				'− the bar and working',
				'+ the mountain with a climber',
				'+ slider for the height'
			],
			metrics: climb(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'place', label: 'Place', min: 0, max: 3, step: 1, value: 0 }]
			},
			scene: climb(0).scene,
			live: (v) => climb(Number(v.place))
		},
		{
			short: 'Gas over water',
			chapter: 'technique',
			title: 'Hydrogen collected over water is never pure',
			body: [
				'Magnesium reacts with dilute hydrochloric acid, and the hydrogen bubbles into an upside-down cylinder of water. But water evaporates into the gas, so the cylinder holds hydrogen <b>and water vapour</b>. At 20 °C the water vapour pushes 2.3 kPa.',
				'The total inside matches the air outside, 101 kPa, so the hydrogen’s partial pressure is $101 - 2.3 = 98.7$ kPa. Then $n = pV \\div RT = 0.00486$ mol of $\\ce{H2}$, which came from $0.00486 \\times 24.3 = 0.118$ g of magnesium.'
			],
			callout: {
				kind: 'tip',
				text: 'This is safe in a school lab with small pieces of magnesium, dilute acid, goggles and no flames nearby: hydrogen burns.'
			},
			changes: [
				'− the mountain',
				'+ hydrogen collected over water',
				'+ working with the water vapour taken away'
			],
			metrics: { total: '101 kPa', pA: '98.7 kPa (hydrogen)', x: '0.977', n: '0.00486 mol' },
			scene: { entities: overWater() }
		},
		{
			short: 'Moles, not mass',
			chapter: 'insight',
			title: 'The heavy gas doesn’t push harder',
			body: [
				'Deep-sea divers sometimes breathe heliox, a mixture of helium and oxygen. Take 4.0 g of helium and 32.0 g of oxygen: 1.0 mol of each. By mass the mixture is 89 % oxygen, but by moles it is half and half.',
				'At a total of 300 kPa each gas pushes <b>150 kPa</b>. Partial pressure follows the share of moles, because pressure comes from the number of hits, and the heavy molecules move more slowly.'
			],
			callout: {
				kind: 'warn',
				text: 'Always use mole fractions, not mass fractions, for partial pressures. Convert grams to moles first.'
			},
			changes: ['− the apparatus', '+ heliox split by mass and by moles', '+ heliox working'],
			metrics: { total: '300 kPa', pA: '150 kPa each', x: '0.5', n: '1.0 mol each' },
			scene: { entities: heliox() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a mixture, each gas exerts its own <b>partial pressure</b>, as if it were alone.</li><li><b>Dalton’s law:</b> the total pressure is the sum of the partial pressures.</li><li>A gas’s partial pressure is its <b>mole fraction</b> × the total pressure: moles, not mass.</li><li>Gas collected over water also holds water vapour: subtract its pressure.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next in this module: crystals and unit cells, how particles stack when a substance turns solid.'
			},
			changes: ['− the heliox bars', '+ the air bar and the rules'],
			metrics: {
				total: 'sum of partials',
				pA: 'x × total',
				x: '$n_A \\div n_{total}$',
				n: 'any'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A cylinder holds 3 mol of $\\ce{N2}$ and 1 mol of $\\ce{O2}$ at a total pressure of 200 kPa. What is the partial pressure of the oxygen?',
			answer: 50,
			tolerance: 0.5,
			unit: 'kPa',
			explain:
				'Mole fraction of $\\ce{O2}$ $= 1 \\div 4 = 0.25$, so $p = 0.25 \\times 200 = 50$ kPa.'
		},
		{
			kind: 'choice',
			question:
				'Hydrogen is collected over water at a total pressure of 100.0 kPa. Water vapour adds 3.2 kPa. The pressure of the hydrogen alone is…',
			choices: [{ text: '96.8 kPa', correct: true }, { text: '103.2 kPa' }, { text: '100.0 kPa' }],
			explain: 'The total is hydrogen plus water vapour, so subtract: $100.0 - 3.2 = 96.8$ kPa.'
		},
		{
			kind: 'choice',
			question:
				'A flask holds 1 g of $\\ce{H2}$ and 16 g of $\\ce{O2}$. Their partial pressures are…',
			choices: [
				{ text: '16 times bigger for oxygen' },
				{ text: '16 times bigger for hydrogen' },
				{ text: 'equal', correct: true }
			],
			explain: 'Partial pressure depends on moles, not mass: both are 0.5 mol.'
		}
	]
};

export default lesson;
