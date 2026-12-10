import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-states-and-solutions/10-osmosis.md
 * No membrane entity in the kits: the tank is an open polygon split by a
 * dashed segment, the water is two rects whose tops move, and particles are
 * counters. The blood cell is a circle over a faded counter.
 *
 * Numbers (python3): π = i c R T with c in mol/dm³ gives kPa. 0.1 × 8.31 ×
 * 298 = 247.6 → 248 kPa (25.3 m of water). Blood 0.30 × 8.31 × 310 = 773;
 * saline 0.308 → 793; 3 % salt 1.03 → 2640 kPa. Protein n = 0.249 × 0.100 ÷
 * (8.31 × 300) = 9.99e-6 mol, M = 1.0e5 g/mol. Seawater 2 × 0.6 × 8.31 × 298
 * = 2972 → about 3000 kPa.
 */

type Entities = Record<string, Entity>;
type XY = [number, number];

// ── The tank ────────────────────────────────────────────────────────────────
function tank(yL: number, yR: number): Entities {
	return {
		waterL: rect(62, yL, 176, 378 - yL, { tone: 'blue', fill: 0.22, width: 0 }),
		waterR: rect(242, yR, 176, 378 - yR, { tone: 'blue', fill: 0.22, width: 0 }),
		walls: polygon([60, 100, 60, 380, 420, 380, 420, 100], { open: true, width: 3 }),
		mem: segment(240, 110, 240, 380, { dashed: true, width: 3, tone: 'muted' }),
		memL: text(240, 86, 'membrane', { size: 15, tone: 'muted' })
	};
}

const WATER_L: XY[] = [
	[100, 300],
	[150, 330],
	[200, 295],
	[120, 355],
	[185, 355],
	[215, 330]
];
const WATER_R: XY[] = [
	[270, 335],
	[375, 300],
	[330, 358]
];
const SUGAR: XY[] = [
	[305, 305],
	[365, 345],
	[385, 250]
];

function dots(id: string, list: XY[], r: number, tone: 'blue' | 'accent' | 'teal'): Entities {
	const out: Entities = {};
	list.forEach(([x, y], i) => (out[`${id}${i}`] = counter(x, y, { r, tone })));
	return out;
}

function sugarTank(t: number): Entities {
	return {
		...tank(200 + 15 * t, 200 - 15 * t),
		...dots('wl', WATER_L, 7, 'blue'),
		...dots('wr', WATER_R, 7, 'blue'),
		...dots('su', SUGAR, 13, 'accent')
	};
}

// ── Step 1: raisins and cucumber ────────────────────────────────────────────
function problemScene(): Entities {
	const out: Entities = {
		rT: text(170, 140, 'raisins in water, overnight', { size: 17 }),
		beaker: glass('beaker', 170, 330, { w: 150, h: 150, fill: 0.65, liquid: 'blue' }),
		rL: text(170, 356, 'they swell', { size: 16 }),
		cT: text(590, 140, 'salted cucumber, 1 hour', { size: 17 }),
		plate: rect(460, 300, 260, 16, { tone: 'muted', fill: 0.5, width: 1 }),
		cL: text(590, 356, 'water seeps out', { size: 16 }),
		q: text(400, 410, 'Which way does water move, and why? ?', { size: 20, tone: 'unknown' })
	};
	(
		[
			[130, 300],
			[175, 280],
			[215, 305]
		] as XY[]
	).forEach(([x, y], i) => (out[`raisin${i}`] = counter(x, y, { r: 15, tone: 'accent' })));
	[520, 590, 660].forEach((x, i) => (out[`cuc${i}`] = counter(x, 270, { r: 26, tone: 'result' })));
	(
		[
			[480, 290],
			[555, 292],
			[625, 290],
			[700, 292],
			[540, 240],
			[680, 238]
		] as XY[]
	).forEach(([x, y], i) => (out[`drop${i}`] = counter(x, y, { r: 6, tone: 'blue' })));
	return out;
}

// ── Step 2: through the membrane ────────────────────────────────────────────
function flow(v: number) {
	const t = Math.max(0, Math.min(4, Math.round(v)));
	const L = 80 * (1 - t / 4);
	const out: Entities = sugarTank(t);
	if (t < 4) {
		out.net = segment(240 - L / 2, 272, 240 + L / 2, 272, {
			arrow: 'end',
			width: 3,
			tone: 'accent'
		});
		out.netL = text(232, 254, 'net flow', { size: 15, anchor: 'end', tone: 'accent' });
	}
	out.card = panel(
		450,
		110,
		320,
		[
			`time: ${t} h`,
			`height difference: ${3 * t} cm`,
			`net flow: ${t < 4 ? 'into the sugar side' : 'stopped'}`
		],
		{ title: 'Pure water | sugar solution', size: 17, highlight: 2 }
	);
	return {
		scene: { entities: out },
		metrics: {
			c: '0 and some',
			pi: '?',
			flow: t < 4 ? 'into the sugar side' : 'stopped'
		}
	};
}

// ── Step 3: salt or sugar ───────────────────────────────────────────────────
const SUGAR3: XY[] = [
	[120, 300],
	[190, 330],
	[150, 250]
];
const PAIRS: XY[] = [
	[290, 300],
	[360, 330],
	[320, 250]
];
const NA_SPLIT: XY[] = [
	[275, 250],
	[395, 300],
	[350, 345]
];
const CL_SPLIT: XY[] = [
	[345, 255],
	[290, 320],
	[395, 358]
];
function saltScene(revealed: boolean): Entities {
	const out: Entities = {
		...tank(200, 200),
		...dots('s3', SUGAR3, 13, 'accent'),
		sL: text(150, 404, '0.1 mol/dm³ sugar', { size: 16 }),
		nL: text(330, 404, '0.1 mol/dm³ salt', { size: 16 }),
		card: panel(
			450,
			110,
			320,
			revealed
				? ['sugar side: 0.1 mol/dm³', 'salt side: 0.2 mol/dm³', 'water flows into the salt side']
				: ['sugar side: 0.1 mol/dm³', 'salt side: ? mol/dm³'],
			{ title: 'Particles', size: 17, highlight: revealed ? 2 : undefined }
		)
	};
	PAIRS.forEach(([x, y], i) => {
		const na = revealed ? NA_SPLIT[i]! : ([x - 11, y] as XY);
		const cl = revealed ? CL_SPLIT[i]! : ([x + 12, y] as XY);
		out[`na${i}`] = counter(na[0], na[1], { r: 9, tone: 'accent' });
		out[`cl${i}`] = counter(cl[0], cl[1], { r: 14, tone: 'teal' });
	});
	if (revealed) {
		out.net = segment(200, 225, 280, 225, { arrow: 'end', width: 3, tone: 'accent' });
		out.netL = text(232, 210, 'water', { size: 15, anchor: 'end', tone: 'accent' });
	}
	return out;
}

// ── Steps 4 and 8: osmotic pressure ─────────────────────────────────────────
function pressureTank(): Entities {
	return {
		...sugarTank(4),
		piA: segment(440, 140, 440, 260, { arrow: 'both', width: 2.5, tone: 'error' }),
		piL: text(450, 200, '$\\pi$', { size: 18, anchor: 'start', tone: 'error' })
	};
}

function pressureScene(): Entities {
	return {
		...pressureTank(),
		law: panel(
			470,
			80,
			300,
			[
				'$\\pi V = n R T$, as for a gas',
				'$\\pi = c R T$',
				'with ions: $\\pi = i \\, c R T$',
				'0.1 mol/dm³ sugar at 298 K:',
				'$\\pi = 0.1 \\times 8.31 \\times 298 = 248$ kPa',
				'enough to hold up 25 m of water'
			],
			{ title: 'Osmotic pressure', size: 16, highlight: 4 }
		)
	};
}

// ── Step 5: blood cells ─────────────────────────────────────────────────────
type Bath = 'water' | 'saline' | 'brine';
const BATHS = {
	water: {
		name: 'Pure water',
		r: 85,
		arrows: 'in',
		say: 'swells and can burst',
		c: '0',
		pi: '0',
		flow: 'into the cell'
	},
	saline: {
		name: 'Saline drip, 0.9 %',
		r: 65,
		arrows: 'none',
		say: 'stays the same',
		c: '0.308',
		pi: '793',
		flow: 'none'
	},
	brine: {
		name: '3 % salt water',
		r: 45,
		arrows: 'out',
		say: 'shrinks',
		c: '1.03',
		pi: '2640',
		flow: 'out of the cell'
	}
};
function cell(k: Bath) {
	const b = BATHS[k];
	const out: Entities = {
		bath: rect(60, 90, 340, 300, { tone: 'blue', fill: 0.15, width: 1.5 }),
		cellFill: counter(230, 230, { r: b.r, tone: 'error', opacity: 0.22 }),
		cellRim: circle(230, 230, b.r, { tone: 'error' }),
		cellL: text(230, 372, b.say, { size: 17 })
	};
	if (b.arrows !== 'none')
		[45, 135, 225, 315].forEach((a, i) => {
			const c = Math.cos((a * Math.PI) / 180);
			const s = -Math.sin((a * Math.PI) / 180);
			const near = b.r + 10;
			const far = b.r + 46;
			const [r1, r2] = b.arrows === 'in' ? [far, near] : [near, far];
			out[`arr${i}`] = segment(230 + r1 * c, 230 + r1 * s, 230 + r2 * c, 230 + r2 * s, {
				arrow: 'end',
				width: 3,
				tone: 'blue'
			});
		});
	out.card = panel(
		450,
		110,
		320,
		[
			`particles outside: ${b.c} mol/dm³`,
			'inside the cell: 0.30 mol/dm³',
			`outside $\\pi$ at 37 °C: ${b.pi} kPa`,
			`water flows: ${b.flow}`
		],
		{ title: b.name, size: 17, highlight: 3 }
	);
	return {
		scene: { entities: out },
		metrics: {
			c: `${b.c} mol/dm³`,
			pi: `${b.pi} kPa`,
			flow: b.flow
		}
	};
}

// ── Step 6: protein ─────────────────────────────────────────────────────────
function proteinScene(): Entities {
	return {
		osm: panel(
			40,
			80,
			360,
			[
				'1.00 g protein in 100 cm³, 300 K',
				'$\\pi$ = 0.249 kPa (2.5 cm of water)',
				'$n = \\pi V \\div RT$',
				'$= 0.249 \\times 0.100 \\div (8.31 \\times 300)$',
				'$= 1.0 \\times 10^{-5}$ mol',
				'$M = 1.00 \\div (1.0 \\times 10^{-5}) = 1.0 \\times 10^5$ g/mol'
			],
			{ title: 'Osmotic pressure', size: 15, highlight: 5 }
		),
		frz: panel(
			420,
			80,
			350,
			[
				'$m \\approx 1.0 \\times 10^{-4}$ mol/kg',
				'$\\Delta T_f = 1.86 \\times 10^{-4}$ °C',
				'0.000186 °C: too small to measure'
			],
			{ title: 'Freezing point instead', size: 15, highlight: 2 }
		)
	};
}

// ── Step 7: reverse osmosis ─────────────────────────────────────────────────
function reverseScene(): Entities {
	return {
		...tank(210, 190),
		...dots('wl', WATER_L, 7, 'blue'),
		...dots(
			'ron',
			[
				[280, 300],
				[350, 262],
				[390, 340]
			],
			9,
			'accent'
		),
		...dots(
			'roc',
			[
				[320, 340],
				[385, 295],
				[280, 355]
			],
			14,
			'teal'
		),
		piston: rect(244, 176, 172, 14, { tone: 'muted', fill: 0.6, width: 1.5 }),
		push: segment(330, 50, 330, 170, { arrow: 'end', width: 4, tone: 'error' }),
		pushL: text(318, 58, 'push > 3000 kPa', { size: 16, anchor: 'end', tone: 'error' }),
		out: segment(280, 230, 200, 230, { arrow: 'end', width: 3, tone: 'blue' }),
		outL: text(232, 250, 'pure water', { size: 15, anchor: 'end', tone: 'blue' }),
		ro: panel(
			470,
			90,
			300,
			[
				'seawater: about 0.6 mol/dm³ NaCl',
				'$\\pi = 2 \\times 0.6 \\times 8.31 \\times 298$',
				'$\\pi \\approx 3000$ kPa',
				'push harder: pure water comes out',
				'home RO purifiers work the same way'
			],
			{ title: 'Reverse osmosis', size: 15, highlight: 3 }
		)
	};
}

function recapScene(): Entities {
	return {
		...pressureTank(),
		rules: panel(
			470,
			90,
			300,
			[
				'water flows towards more particles',
				'$\\pi = i \\, c R T$',
				'same particles: no net flow',
				'push > $\\pi$: reverse osmosis'
			],
			{ size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'osmosis',
	title: 'Osmotic pressure',
	summary:
		'Raisins swell overnight in water, and salted cucumber slices sit in a puddle. Water moves through thin skins towards more dissolved particles, and it pushes surprisingly hard.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['colligative-properties'],
	metrics: [
		{ key: 'c', label: 'Particles' },
		{ key: 'pi', label: 'Osmotic pressure' },
		{ key: 'flow', label: 'Water flows' }
	],
	goals: [
		{ text: 'Explain why water crosses a membrane towards more dissolved particles', step: 2 },
		{ text: 'Count particles, including ions, to predict the direction of flow', step: 3 },
		{ text: 'Use $\\pi = i \\, c R T$', step: 4 },
		{ text: 'Explain what happens to a blood cell in different solutions', step: 5 },
		{ text: 'Find a molar mass from an osmotic pressure, and explain reverse osmosis', step: 7 }
	],
	steps: [
		{
			short: 'Swelling raisins',
			chapter: 'problem',
			title: 'Where does the water go?',
			body: [
				'Drop kishmish (raisins) into a glass of water and leave them overnight. By morning they are <b>plump</b>: water has gone into them.',
				'Now sprinkle salt on cucumber slices for achaar. Within an hour they are limp and sitting in a puddle: water has come <b>out</b>. Raisins gain water and cucumbers lose it. What decides the direction?'
			],
			changes: ['+ raisins swelling in water', '+ salted cucumber losing water', '+ the question'],
			metrics: { c: '?', pi: '?', flow: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Through the membrane',
			chapter: 'explore',
			title: 'Water crosses towards the sugar',
			body: [
				'The membrane, like a raisin’s skin, has holes big enough for small water molecules but too small for sugar. Water molecules hit it from both sides. On the sugar side some hits are by sugar molecules, which bounce back, so <b>more water crosses into the sugar</b> than out of it.',
				'Slide the time. The sugar side rises until the extra weight of liquid pushes water back as fast as it arrives. That moving of water through a membrane towards more particles is <b>osmosis</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A membrane that lets the solvent through but not the solute is called semipermeable. Cell walls, raisin skins and the film inside an RO purifier all work like this.'
			},
			changes: [
				'− the raisins and cucumber',
				'+ a tank split by a membrane',
				'+ slider for the time'
			],
			metrics: flow(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (h)', min: 0, max: 4, step: 1, value: 0 }]
			},
			scene: flow(0).scene,
			live: (v) => flow(Number(v.t))
		},
		{
			short: 'Salt or sugar?',
			chapter: 'predict',
			title: 'Same concentration, different particles',
			body: [
				'The membrane now has 0.1 mol/dm³ of sugar on one side and 0.1 mol/dm³ of salt on the other. Which way does water flow?'
			],
			revealBody: [
				'Into the salt. In water each $\\ce{NaCl}$ splits into $\\ce{Na+}$ and $\\ce{Cl-}$, so the salt side has <b>0.2 mol/dm³ of particles</b> against the sugar side’s 0.1. Water moves towards more particles, as in every colligative property.'
			],
			changes: [
				'− the moving levels',
				'+ sugar on one side, salt on the other',
				'~ (after you answer) salt splits into ions and water flows in'
			],
			metrics: { c: '0.1 and ? mol/dm³', pi: '?', flow: '?' },
			predict: {
				question:
					'0.1 mol/dm³ of sugar is on one side of a membrane and 0.1 mol/dm³ of salt ($\\ce{NaCl}$) on the other. Water flows…',
				choices: [
					{
						text: 'nowhere: the concentrations are equal',
						hint: 'Count particles, not formula units. What does salt do in water?'
					},
					{ text: 'into the salt side', correct: true },
					{
						text: 'into the sugar side: big sugar molecules pull water harder',
						hint: 'Size doesn’t matter; only the number of dissolved particles does.'
					},
					{
						text: 'out of the salt side: water moves away from the stronger solution',
						hint: 'Water moves towards the side with more dissolved particles, not away from it.'
					}
				]
			},
			scene: { entities: saltScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: saltScene(true) },
							metrics: { c: '0.1 and 0.2 mol/dm³', pi: '?', flow: 'into the salt side' }
						}
					: {}
		},
		{
			short: 'How hard it pushes',
			chapter: 'derive',
			title: 'Osmotic pressure: $\\pi = i \\, c R T$',
			body: [
				'The pressure needed to stop osmosis is the <b>osmotic pressure</b>, $\\pi$ (pi). The dissolved particles behave like a gas spread through the water, and van ’t Hoff found the same law: $\\pi V = nRT$, so $\\pi = cRT$, with $c$ in mol/dm³.',
				'For 0.1 mol/dm³ of sugar at 25 °C: $\\pi = 0.1 \\times 8.31 \\times 298 = $ <b>248 kPa</b>, more than twice the air’s push. For salts, multiply by $i$, as before.'
			],
			callout: {
				kind: 'tip',
				text: 'With $c$ in mol/dm³, $R = 8.31$ and $T$ in kelvin, $\\pi$ comes out in kPa, because 1 J/dm³ is 1 kPa.'
			},
			changes: [
				'− the sugar and salt',
				'+ the risen tank with the pressure marked',
				'+ the osmotic pressure working'
			],
			metrics: { c: '0.1 mol/dm³', pi: '248 kPa', flow: 'stopped by $\\pi$' },
			scene: { entities: pressureScene() }
		},
		{
			short: 'Blood cells',
			chapter: 'explore',
			title: 'Too much water, too little, just right',
			body: [
				'A red blood cell holds about 0.30 mol/dm³ of particles, an osmotic pressure of about 770 kPa at body temperature. In pure water, water rushes in and the cell <b>swells and can burst</b>. In 3 % salt water, water leaves and the cell shrinks.',
				'A saline drip is 0.9 % salt: 0.154 mol/dm³ of $\\ce{NaCl}$, or 0.308 mol/dm³ of ions, the same as the cell. No net flow, so the cells stay healthy. Such a solution is <b>isotonic</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Water does not move “from strong to weak”. It moves towards the side with more dissolved particles, which is why raisins swell and salted cucumbers go limp.'
			},
			changes: [
				'− the tank',
				'+ a red blood cell in a liquid',
				'+ switch: pure water, saline drip, 3 % salt'
			],
			metrics: cell('saline').metrics,
			interact: {
				kind: 'toggle',
				key: 'bath',
				label: 'Liquid',
				value: 'saline',
				options: [
					{ value: 'water', label: 'Pure water' },
					{ value: 'saline', label: 'Saline drip, 0.9 %' },
					{ value: 'brine', label: '3 % salt water' }
				]
			},
			scene: cell('saline').scene,
			live: (v) => {
				const k = String(v.bath);
				return cell(k === 'water' || k === 'brine' ? k : 'saline');
			}
		},
		{
			short: 'Weighing a protein',
			chapter: 'technique',
			title: 'A tiny pressure that is easy to measure',
			body: [
				'A new protein has huge molecules, so 1.00 g of it in 100 cm³ of water gives very few particles. At 300 K its osmotic pressure is 0.249 kPa, which still lifts water <b>2.5 cm</b> up a thin tube: easy to see.',
				'Rearrange: $n = \\pi V \\div RT = 1.0 \\times 10^{-5}$ mol, so the molar mass is $1.00 \\div (1.0 \\times 10^{-5}) = 1.0 \\times 10^5$ g/mol. The same solution would freeze only 0.000186 °C lower, far too little to measure.'
			],
			callout: { kind: 'tip', text: 'Use $V$ in dm³: 100 cm³ = 0.100 dm³.' },
			changes: ['− the blood cell', '+ the protein working', '+ the freezing point for comparison'],
			metrics: { c: '$1.0 \\times 10^{-4}$ mol/dm³', pi: '0.249 kPa', flow: 'into the protein' },
			scene: { entities: proteinScene() }
		},
		{
			short: 'Reverse osmosis',
			chapter: 'insight',
			title: 'Push harder, and water flows back out pure',
			body: [
				'Seawater is about 0.6 mol/dm³ of salt, so its osmotic pressure is about $2 \\times 0.6 \\times 8.31 \\times 298 \\approx 3000$ kPa, thirty times the air’s push. Press on seawater harder than that, and water is forced <b>backwards</b> through the membrane, leaving the salt behind.',
				'This is reverse osmosis. Desalination plants near Chennai make drinking water from the sea this way, and the RO purifier in a kitchen pushes tap water through a similar membrane.'
			],
			callout: {
				kind: 'concept',
				text: 'Reverse osmosis needs a pump because it runs against the natural direction: from more particles to fewer.'
			},
			changes: ['− the protein working', '+ seawater under a piston', '+ pure water pushed out'],
			metrics: { c: '1.2 mol/dm³', pi: 'about 3000 kPa', flow: 'out of the seawater (pushed)' },
			scene: { entities: reverseScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In <b>osmosis</b>, water crosses a semipermeable membrane towards the side with more dissolved particles.</li><li>The <b>osmotic pressure</b> that stops it is $\\pi = i \\, c R T$.</li><li>Count ions: 0.1 mol/dm³ of salt is 0.2 mol/dm³ of particles.</li><li>Equal particles on both sides (isotonic): no net flow.</li><li>Push harder than $\\pi$ and water flows backwards: reverse osmosis.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next in the course: energetics, where the energy of every change you have seen gets measured.'
			},
			changes: ['− the reverse osmosis rig', '+ the tank and the rules'],
			metrics: {
				c: 'mol/dm³ of particles',
				pi: '$i c R T$',
				flow: 'towards more particles'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'What is the osmotic pressure of 0.20 mol/dm³ glucose at 300 K, to the nearest kPa? ($\\pi = icRT$, $R = 8.31$)',
			answer: 498.6,
			tolerance: 1,
			unit: 'kPa',
			explain:
				'Glucose doesn’t split ($i = 1$): $\\pi = 0.20 \\times 8.31 \\times 300 = 498.6 \\approx 499$ kPa.'
		},
		{
			kind: 'choice',
			question: 'A red blood cell is put into pure water. What happens?',
			choices: [
				{ text: 'It shrinks, as water leaves it' },
				{ text: 'It swells, as water flows in', correct: true },
				{ text: 'Nothing: water is neutral' }
			],
			explain: 'The cell holds dissolved particles, so water crosses its membrane into it.'
		},
		{
			kind: 'choice',
			question:
				'In reverse osmosis, seawater is pushed harder than its osmotic pressure. Water then…',
			choices: [
				{
					text: 'flows out of the seawater, through the membrane, to the pure side',
					correct: true
				},
				{ text: 'flows into the seawater faster' },
				{ text: 'stops moving altogether' }
			],
			explain:
				'Pushing harder than $\\pi$ reverses the flow, which is how desalination plants make drinking water.'
		}
	]
};

export default lesson;
