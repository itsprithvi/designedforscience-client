import type { Entity } from '@dfs/engine';
import { burner, glass, particleBox } from '@dfs/kit-chem-2d';
import {
	card,
	circle,
	counter,
	panel,
	polygon,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/04-changes-of-state.md
 * Drawing style from what-is-chemistry: water particles are a blue
 * particleBox whose `heat` (0 ice, 1 water, 2 steam) tweens.
 *
 * Heating 1 g of ice from −10 °C (python3): ice 2.1 J/(g °C) × 10 = 21 J;
 * melt 334 J (to 355 J); water 4.18 × 100 = 418 J (to 773 J); boil 2260 J
 * (to 3033 J); steam 2.0 × 10 = 20 J (to 3053 J). 334 ÷ 4.18 ≈ 80,
 * 2260 ÷ 4.18 ≈ 540. The graph's axes are drawn by hand because the math
 * `axes` puts the x-axis at 0 °C, across the middle of this graph.
 */

type Entities = Record<string, Entity>;

// ── Step 1: ice on a flame ──────────────────────────────────────────────────
function thermometer(x: number, top: number, bottom: number, level: number): Entities {
	return {
		thTube: rect(x - 6, top, 12, bottom - top, { fill: 0, width: 2 }),
		thLevel: rect(x - 3, level, 6, bottom - level, { tone: 'error', fill: 0.9, width: 0 }),
		thBulb: circle(x, bottom + 8, 10, { tone: 'error', filled: true })
	};
}

function stuck(): Entities {
	return {
		flame: burner('bunsen', 180, 420, { flame: 0.5, air: true }),
		gauze: segment(95, 284, 265, 284, { width: 3 }),
		cup: glass('beaker', 180, 282, { w: 130, h: 120, fill: 0.25, liquid: 'blue' }),
		ice1: rect(132, 232, 30, 28, { tone: 'blue', fill: 0.25, width: 2 }),
		ice2: rect(162, 248, 30, 28, { tone: 'blue', fill: 0.25, width: 2 }),
		ice3: rect(140, 202, 30, 28, { tone: 'blue', fill: 0.25, width: 2 }),
		...thermometer(222, 110, 262, 200),
		thL: text(222, 88, '0 °C', { size: 20, tone: 'error' }),
		r1: text(560, 180, 'Flame on for 5 minutes…', { size: 20 }),
		r2: text(560, 212, 'the thermometer still reads 0 °C', { size: 20 }),
		q: text(560, 300, '?', { size: 72, tone: 'unknown' })
	};
}

// ── Step 2: where does the heat go ──────────────────────────────────────────
function whereHeat(revealed: boolean): Entities {
	const out: Entities = {
		box: particleBox(220, 100, 360, 250, {
			n: 30,
			r: 12,
			heat: revealed ? 1 : 0.5,
			tone: 'blue',
			seed: 6,
			phase: revealed ? 1 : 0.5
		}),
		h1: segment(310, 410, 310, 370, { arrow: 'end', width: 4, tone: 'accent' }),
		h2: segment(400, 410, 400, 370, { arrow: 'end', width: 4, tone: 'accent' }),
		h3: segment(490, 410, 490, 370, { arrow: 'end', width: 4, tone: 'accent' }),
		hL: text(530, 395, 'heat in', { size: 17, anchor: 'start', tone: 'accent' })
	};
	if (revealed)
		out.free = text(400, 72, 'heat frees particles from their fixed places', {
			size: 18,
			tone: 'result'
		});
	return out;
}

// ── Step 3: heating curve ───────────────────────────────────────────────────
const F: Frame = { x: 80, y: 70, w: 380, h: 260, xmin: 0, xmax: 3200, ymin: -20, ymax: 120 };
const CURVE: [number, number][] = [
	[0, -10],
	[21, 0],
	[355, 0],
	[773, 100],
	[3033, 100],
	[3053, 110]
];

/** Temperature (°C) of 1 g after q joules, along the curve. */
function tempAt(q: number): number {
	for (let i = 1; i < CURVE.length; i++) {
		const [q0, t0] = CURVE[i - 1]!;
		const [q1, t1] = CURVE[i]!;
		if (q <= q1) return t0 + ((t1 - t0) * (q - q0)) / (q1 - q0);
	}
	return CURVE[CURVE.length - 1]![1];
}

/** particleBox heat (0 solid → 1 liquid → 2 gas) after q joules. */
function heatAt(q: number): number {
	if (q <= 21) return 0;
	if (q <= 355) return (q - 21) / 334;
	if (q <= 773) return 1;
	if (q <= 3033) return 1 + (q - 773) / 2260;
	return 2;
}

function stateAt(q: number): string {
	if (q < 21) return 'solid (ice)';
	if (q < 355) return 'melting';
	if (q < 773) return 'liquid (water)';
	if (q < 3033) return 'boiling';
	return 'gas (steam)';
}

function heatingCurve(q: number) {
	const t = tempAt(q);
	const out: Entities = {
		yAxis: segment(F.x, F.y + F.h, F.x, F.y - 10, { width: 2, arrow: 'end' }),
		xAxis: segment(F.x, F.y + F.h, F.x + F.w + 10, F.y + F.h, { width: 2, arrow: 'end' }),
		yLab: text(F.x - 10, 40, 'temperature (°C)', { size: 15, anchor: 'start' }),
		xLab: text(F.x + F.w, 385, 'heat added to 1 g (J)', { size: 15, anchor: 'end' })
	};
	for (const v of [-20, 0, 50, 100])
		out[`ty${v}`] = text(F.x - 8, sy(F, v), String(v).replace('-', '−'), {
			size: 14,
			anchor: 'end',
			bold: false
		});
	for (const v of [0, 1000, 2000, 3000])
		out[`tx${v}`] = text(sx(F, v), F.y + F.h + 20, v === 0 ? '0' : `${v / 1000}000`, {
			size: 14,
			bold: false
		});
	out.zero = segment(F.x, sy(F, 0), F.x + F.w, sy(F, 0), {
		width: 1,
		dashed: true,
		tone: 'muted'
	});
	out.curve = polygon(CURVE.flat(), {
		frame: F,
		open: true,
		tone: 'accent',
		width: 3,
		fill: 0
	});
	out.meltL = text(140, sy(F, 0) + 18, 'melting', { size: 15, anchor: 'start', tone: 'accent' });
	out.boilL = text(310, sy(F, 100) - 16, 'boiling at 100 °C', { size: 15, tone: 'accent' });
	out.dot = counter(sx(F, q), sy(F, t), { r: 8, tone: 'error' });
	out.box = particleBox(520, 90, 240, 200, {
		n: 24,
		r: 10,
		heat: heatAt(q),
		tone: 'blue',
		seed: 7,
		arrows: true,
		phase: q / 800
	});
	out.boxL = text(640, 320, stateAt(q), { size: 20 });
	return {
		scene: { entities: out },
		metrics: { temp: `${Math.round(t)} °C`.replace('-', '−'), state: stateAt(q), heat: `${q} J` }
	};
}

// ── Step 4: hidden heat ─────────────────────────────────────────────────────
const PER_J = 0.12;

function hiddenHeat(): Entities {
	const bars: [string, string, number, number, 'blue' | 'accent' | 'error'][] = [
		['melt', 'melt 1 g of ice: 334 J', 334, 130, 'blue'],
		['warm', 'warm 1 g of water 0 → 100 °C: 418 J', 418, 220, 'accent'],
		['boil', 'boil 1 g of water: 2260 J', 2260, 310, 'error']
	];
	const out: Entities = {};
	for (const [id, label, j, y, tone] of bars) {
		out[id] = rect(60, y, j * PER_J, 34, { tone, fill: 0.5, width: 2 });
		out[`${id}L`] = text(60, y - 18, label, { size: 16, anchor: 'start' });
	}
	out.work = panel(
		430,
		110,
		340,
		[
			'Warm 1 g of water by 1 °C: 4.18 J',
			'Melt 1 g of ice: 334 J',
			'334 ÷ 4.18 ≈ 80',
			'Boil 1 g of water: 2260 J',
			'2260 ÷ 4.18 ≈ 540'
		],
		{ title: 'Compare', size: 16, highlight: 4 }
	);
	return out;
}

// ── Step 5: the four changes ────────────────────────────────────────────────
const BOXES: [string, number, number, string][] = [
	['sBox', 60, 0, 'Solid'],
	['lBox', 300, 1, 'Liquid'],
	['gBox', 540, 2, 'Gas']
];
const CHANGE_CARDS: [string, string, number, number, number][] = [
	['melt', 'Melting', 280, 130, 1],
	['boil', 'Boiling', 520, 130, 1],
	['freeze', 'Freezing', 280, 380, -1],
	['cond', 'Condensing', 520, 380, -1]
];
const EXPLAIN: Record<string, [string, string]> = {
	none: ['Tap a change to see what the particles do.', ''],
	melt: [
		'Melting: solid → liquid. Heat breaks particles',
		'out of their fixed places. Ice melts at 0 °C.'
	],
	boil: [
		'Boiling: liquid → gas. Particles escape the',
		'liquid completely. Water boils at 100 °C.'
	],
	freeze: [
		'Freezing: liquid → solid. Cooled particles',
		'settle into fixed places: 0 °C for water.'
	],
	cond: ['Condensing: gas → liquid. Cooled particles', 'cling together, like steam on a cold lid.']
};

function cycle(picked: string, top?: string): Entities {
	const out: Entities = {};
	for (const [id, x, heat, label] of BOXES)
		out[id] = particleBox(x, 190, 200, 140, {
			n: 16,
			r: 9,
			heat,
			tone: 'blue',
			seed: 8,
			lid: heat === 2,
			arrows: true,
			label
		});
	for (const [id, label, x, y, dir] of CHANGE_CARDS) {
		out[`${id}A`] = segment(x - 110 * dir, y, x + 110 * dir, y, {
			arrow: 'end',
			width: 3,
			tone: dir > 0 ? 'error' : 'blue'
		});
		out[id] = card(x, y, label, {
			w: 130,
			h: 44,
			size: 16,
			...(picked === id ? { tone: 'accent' as const } : {})
		});
	}
	if (top !== undefined) out.e1 = text(400, 50, top, { size: 18 });
	else {
		const [l1, l2] = EXPLAIN[picked] ?? EXPLAIN.none!;
		out.e1 = text(400, 40, l1, { size: 17 });
		if (l2) out.e2 = text(400, 66, l2, { size: 17 });
	}
	return out;
}

// ── Step 6: drying clothes ──────────────────────────────────────────────────
function drying(revealed: boolean): Entities {
	const out: Entities = {
		l1: text(160, 200, 'Wet shirt on a line', { size: 18 }),
		l2: text(160, 228, '30 °C, dry by evening', { size: 17, bold: false }),
		box: particleBox(330, 170, 400, 200, { n: 40, r: 10, heat: 1, tone: 'blue', seed: 9 })
	};
	if (revealed) {
		const esc: [number, number][] = [
			[400, 230],
			[500, 200],
			[600, 245],
			[680, 205]
		];
		esc.forEach(([x, y], i) => {
			out[`e${i}`] = counter(x, y, { r: 10, tone: 'blue' });
			out[`ea${i}`] = segment(x, y - 14, x, y - 40, { arrow: 'end', width: 2, tone: 'muted' });
		});
		out.escL = text(530, 130, 'the fastest particles escape from the surface', {
			size: 17,
			tone: 'result'
		});
	}
	return out;
}

const KNOWN = { temp: '0 °C and 100 °C', state: 'all four changes', heat: '334 J, 2260 J' };

const lesson: LessonInput = {
	id: 'changes-of-state',
	title: 'Melting, boiling, condensing, freezing',
	summary:
		'Keep a flame under melting ice and the thermometer sits stuck at 0 °C. Where is all that heat going?',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['solids-liquids-gases'],
	metrics: [
		{ key: 'temp', label: 'Temperature' },
		{ key: 'state', label: 'State' },
		{ key: 'heat', label: 'Heat added' }
	],
	goals: [
		{ text: 'Explain where the heat goes while ice melts at a steady 0 °C', step: 2 },
		{ text: 'Read a heating curve from ice to steam', step: 3 },
		{ text: 'Work out how much heat melting and boiling take compared with warming', step: 4 },
		{ text: 'Name the four changes of state and what the particles do in each', step: 5 },
		{ text: 'Tell evaporation from boiling', step: 6 }
	],
	steps: [
		{
			short: 'Stuck at 0 °C',
			chapter: 'problem',
			title: 'The flame is on. Why doesn’t it get hotter?',
			body: [
				'Put some ice from the freezer in a beaker and heat it. The thermometer climbs to 0 °C and then stops. Five minutes later, with the flame still on, it <b>still reads 0 °C</b>.',
				'The flame is pouring heat in. Why isn’t the temperature going up?'
			],
			callout: {
				kind: 'tip',
				text: 'Safe to try with an adult: use a small flame, stand the beaker on a gauze, and handle hot glass with tongs.'
			},
			changes: ['+ ice in a beaker on a flame', '+ thermometer at 0 °C', '+ the question'],
			metrics: { temp: '?', state: '?', heat: '?' },
			scene: { entities: stuck() }
		},
		{
			short: 'Where does heat go?',
			chapter: 'predict',
			title: 'Where does the heat go while ice melts?',
			body: [
				'The ice is melting at 0 °C, with heat flowing in from the flame. What is that heat doing?'
			],
			revealBody: [
				'The heat is <b>breaking particles free</b> from their fixed places. Each particle in the ice is held by the pull of its neighbours; it takes energy to pull it loose so it can slide.',
				'The temperature measures how fast particles jiggle on average. While the heat is busy freeing particles, they don’t speed up, so the temperature stays at 0 °C until the last bit of ice has melted.'
			],
			changes: [
				'− beaker, flame and thermometer',
				'+ half-melted ice as particles',
				'+ heat arrows',
				'~ (after you answer) the ice melts and the label appears'
			],
			metrics: { temp: '0 °C', state: 'melting', heat: '?' },
			predict: {
				question: 'While ice melts at 0 °C, the heat from the flame…',
				choices: [
					{
						text: 'is lost into the air',
						hint: 'If the heat were lost, the ice wouldn’t melt. Something is using it.'
					},
					{ text: 'breaks particles free from their fixed places', correct: true },
					{
						text: 'can’t get in until the ice has melted',
						hint: 'The ice is melting the whole time, and melting needs heat. So heat is getting in.'
					},
					{
						text: 'makes the particles bigger',
						hint: 'Particles never change size. Think about what holds them in their places.'
					}
				]
			},
			scene: { entities: whereHeat(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: whereHeat(true) },
							metrics: { temp: '0 °C', state: 'melting', heat: 'frees particles' }
						}
					: {}
		},
		{
			short: 'Heating curve',
			chapter: 'explore',
			title: 'From ice to steam: two flat steps',
			body: [
				'Drag the slider to keep heating 1 g of ice from the freezer, at −10 °C. The temperature rises, then <b>stays flat</b> at 0 °C while the ice melts, rises again, and stays flat at 100 °C while the water boils.',
				'On each flat part, heat is pulling particles apart instead of speeding them up. Watch the particle box: it melts on the first flat part and boils on the second.'
			],
			callout: {
				kind: 'warn',
				text: 'Heat and temperature are not the same. Heat is energy flowing in. Temperature tells you how fast the particles jiggle. On the flat parts, heat goes in but the temperature doesn’t change.'
			},
			changes: ['− heat arrows', '+ heating curve with a moving dot', '+ slider: heat added'],
			metrics: heatingCurve(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'q', label: 'Heat added (J)', min: 0, max: 3050, step: 50, value: 0 }]
			},
			scene: heatingCurve(0).scene,
			live: (v) => heatingCurve(Math.max(0, Math.min(3050, Number(v.q) || 0)))
		},
		{
			short: 'Hidden heat',
			chapter: 'derive',
			title: 'Melting takes as much heat as warming by 80 °C',
			body: [
				'Warming 1 g of water by 1 °C takes 4.18 joules (J) of heat. Melting 1 g of ice takes 334 J. Since 334 ÷ 4.18 ≈ 80, <b>melting ice takes as much heat as warming the water by 80 °C</b>.',
				'Boiling is even hungrier: 2260 J for 1 g, the same as warming it by about 540 °C. In a gas the particles must be pulled completely away from each other, not only loosened.'
			],
			callout: {
				kind: 'insight',
				text: 'That heat comes back out when steam condenses. 1 g of steam on your skin gives out about 10 times as much heat as 1 g of boiling water. That is why steam from a pressure cooker burns so badly.'
			},
			changes: ['− graph and particle box', '+ three heat bars', '+ comparison panel'],
			metrics: { temp: '0 °C and 100 °C', state: 'melting, boiling', heat: '334 J, 2260 J' },
			scene: { entities: hiddenHeat() }
		},
		{
			short: 'Four changes',
			chapter: 'explore',
			title: 'Melting, boiling, condensing, freezing',
			body: [
				'Tap each change. Heating goes left to right: <b>melting</b> (solid to liquid) and <b>boiling</b> (liquid to gas). Cooling goes right to left: <b>condensing</b> (gas to liquid) and <b>freezing</b> (liquid to solid).',
				'For water, melting and freezing both happen at 0 °C, and boiling and condensing at 100 °C. Freezing gives back the heat melting took; condensing gives back the heat boiling took.'
			],
			callout: {
				kind: 'warn',
				text: 'Particles don’t grow when they are heated, or shrink when cooled. Only their speed and spacing change.'
			},
			changes: ['− bars and panel', '+ solid, liquid and gas boxes', '+ four change cards to tap'],
			metrics: KNOWN,
			interact: {
				kind: 'tap',
				key: 'change',
				label: 'Tap a change of state',
				mode: 'one',
				targets: CHANGE_CARDS.map((c) => c[0])
			},
			scene: { entities: cycle('none') },
			live: (v) => ({ scene: { entities: cycle(String(v.change ?? 'none') || 'none') } })
		},
		{
			short: 'Drying clothes',
			chapter: 'predict',
			title: 'How do wet clothes dry at 30 °C?',
			body: [
				'A wet shirt on a line dries in a few hours at 30 °C. But water boils at 100 °C. How did the water turn into a gas?'
			],
			revealBody: [
				'Particles in a liquid don’t all move at the same speed. At the surface, a few of the <b>fastest particles</b> break free and fly off into the air. This is <b>evaporation</b>, and it happens at any temperature.',
				'Boiling is different: at 100 °C, bubbles of gas form all through the liquid. Evaporation only happens at the surface, slowly; warmth, wind and spreading the shirt out speed it up.'
			],
			changes: [
				'− the cycle',
				'+ water in a wet shirt, as particles',
				'~ (after you answer) fast particles escape from the surface'
			],
			metrics: { temp: '30 °C', state: 'evaporating', heat: '?' },
			predict: {
				question: 'The water in the shirt turns into a gas at 30 °C because…',
				choices: [
					{
						text: 'the sun heats the shirt to 100 °C',
						hint: 'A shirt in the sun feels warm, not boiling. It even dries in the shade.'
					},
					{ text: 'the fastest particles escape from the surface', correct: true },
					{
						text: 'the cloth soaks the water up and hides it',
						hint: 'Weigh the shirt: it gets lighter as it dries. The water has really left.'
					},
					{
						text: 'air particles carry the water particles away in pieces',
						hint: 'Water particles don’t break into pieces. They leave whole, as a gas.'
					}
				]
			},
			scene: { entities: drying(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: drying(true) } } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Heating: <b>melting</b> (solid → liquid) and <b>boiling</b> (liquid → gas). Cooling: <b>condensing</b> and <b>freezing</b>.</li><li>While a substance melts or boils, heat frees particles instead of speeding them up, so the temperature stays flat.</li><li>Melting 1 g of ice takes 334 J; boiling 1 g of water takes 2260 J. Cooling gives that heat back.</li><li><b>Evaporation</b> happens at any temperature: the fastest particles escape from the surface.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why can you smell food cooking from another room? Particles on the move: diffusion.'
			},
			changes: ['− shirt water', '+ the four changes of state, with water’s temperatures'],
			metrics: KNOWN,
			scene: {
				entities: cycle('none', 'Water: melts and freezes at 0 °C, boils and condenses at 100 °C')
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Melting 1 g of ice at 0 °C takes 334 J of heat. How much heat does it take to melt 10 g of ice at 0 °C?',
			answer: 3340,
			unit: 'J',
			explain: 'Ten times the ice needs ten times the heat: $10 \\times 334 = 3340$ J.'
		},
		{
			kind: 'choice',
			question:
				'On a cold morning, water drops form on the inside of a bus window. Water vapour in the air has…',
			choices: [
				{ text: 'evaporated' },
				{ text: 'condensed', correct: true },
				{ text: 'melted' },
				{ text: 'frozen' }
			],
			explain:
				'A gas turning into a liquid is condensing. Cooling makes the water vapour particles slow down and gather into drops.'
		}
	]
};

export default lesson;
