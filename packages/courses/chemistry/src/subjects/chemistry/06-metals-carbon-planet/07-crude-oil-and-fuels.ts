import type { Entity } from '@dfs/engine';
import { molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import {
	axes,
	card,
	panel,
	point,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/07-crude-oil-and-fuels.md
 * The fractionating column, heater, barrel and pipes are built from rects and
 * segments (no kit entity). Carbon chains are custom skeletal zigzags.
 *
 * Checked: straight-chain alkane boiling points (data book, whole °C) for
 * n = 1…20 below; the fraction cut-offs (25, 175, 255, 345 °C) put C1–C4 in
 * refinery gas, C5–C10 petrol, C11–C14 kerosene, C15–C20 diesel.
 */

type Entities = Record<string, Entity>;

const BP = [
	-162, -89, -42, -1, 36, 69, 98, 126, 151, 174, 196, 216, 235, 254, 271, 287, 302, 316, 330, 343
];
const NAMES = [
	'methane',
	'ethane',
	'propane',
	'butane',
	'pentane',
	'hexane',
	'heptane',
	'octane',
	'nonane',
	'decane'
];
const formula = (n: number) => (n === 1 ? '$\\ce{CH4}$' : `$\\ce{C${n}H${2 * n + 2}}$`);
const deg = (t: number) => `${t < 0 ? '−' : ''}${Math.abs(t)} °C`;

/** A skeletal zigzag of n carbons (each corner and end is a carbon). */
function zigzag(n: number, dx = 21, dy = 12): MoleculeSpec {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	for (let i = 0; i < n; i++) {
		els.push('C');
		xy.push(dx * i, i % 2 ? -dy : 0);
		if (i > 0) bonds.push(i - 1, i, 1);
	}
	return { els, xy, bonds };
}

// ── Step 1: the barrel and five fuels ───────────────────────────────────────
const FUELS = ['LPG', 'petrol', 'kerosene', 'diesel', 'road tar'];
function barrelScene(): Entities {
	const out: Entities = {
		barrel: rect(60, 150, 120, 150, { tone: 'ink', fill: 0.85, width: 2 }),
		barrelL: text(120, 330, 'crude oil', { size: 20 }),
		q: text(230, 310, '?', { size: 34, tone: 'unknown' })
	};
	FUELS.forEach((f, i) => {
		const y = 70 + 75 * i;
		out[`a${i}`] = segment(195, 225, 450, y, { arrow: 'end', width: 2.5, tone: 'muted' });
		out[`c${i}`] = card(560, y, f, { w: 200, h: 52, size: 19 });
	});
	return out;
}

// ── Step 2: the mixture ─────────────────────────────────────────────────────
const MIX: [number, number, number][] = [
	[3, 100, 120],
	[6, 210, 120],
	[10, 380, 120],
	[4, 630, 120],
	[16, 100, 210],
	[8, 480, 210],
	[24, 100, 300],
	[5, 640, 300]
];
function mixScene(): Entities {
	const out: Entities = {
		patch: rect(60, 70, 680, 280, { tone: 'accent', fill: 0.12, width: 2 }),
		note: text(400, 395, 'hundreds of different hydrocarbons: mixed, not joined', {
			size: 19,
			tone: 'result'
		})
	};
	MIX.forEach(([n, x, y], i) => {
		out[`m${i}`] = molecule(x, y, zigzag(n), { mode: 'skeletal' });
		out[`mL${i}`] = text(x + (21 * (n - 1)) / 2, y + 28, `C${n}`, { size: 14, tone: 'muted' });
	});
	return out;
}

// ── Step 3: propane or hexadecane ───────────────────────────────────────────
function pairScene(revealed: boolean): Entities {
	return {
		short: molecule(160, 200, zigzag(3), {
			mode: 'skeletal',
			spread: 1.6,
			label: 'propane, $\\ce{C3H8}$'
		}),
		long: molecule(380, 200, zigzag(16), { mode: 'skeletal', label: 'hexadecane, $\\ce{C16H34}$' }),
		sB: text(195, 300, revealed ? '−42 °C: a gas (in LPG)' : 'boils at ? °C', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		}),
		lB: text(538, 300, revealed ? '287 °C: a liquid (in diesel)' : 'boils at ? °C', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 4: the graph ───────────────────────────────────────────────────────
const F: Frame = { x: 90, y: 80, w: 460, h: 290, xmin: 0, xmax: 20, ymin: -200, ymax: 400 };
function graphScene(n: number) {
	const entities: Entities = {
		ax: axes(F, { xstep: 5, ystep: 100, xlabel: 'carbons', ylabel: 'boiling point (°C)' }),
		room: segment(sx(F, 0), sy(F, 25), sx(F, 20), sy(F, 25), {
			dashed: true,
			width: 2,
			tone: 'blue'
		}),
		roomL: text(sx(F, 20) - 4, sy(F, 25) - 14, 'room temperature', {
			size: 15,
			anchor: 'end',
			tone: 'blue'
		})
	};
	BP.forEach((b, i) => {
		entities[`p${i}`] = point(F, i + 1, b, {
			r: i + 1 === n ? 9 : 4,
			tone: i + 1 === n ? 'result' : 'muted'
		});
	});
	const gas = BP[n - 1]! < 20;
	Object.assign(entities, {
		nm: text(600, 140, n <= 10 ? NAMES[n - 1]! : `${n} carbons`, { size: 20, anchor: 'start' }),
		fm: text(600, 180, formula(n), { size: 22, anchor: 'start' }),
		bp: text(600, 225, `boils at ${deg(BP[n - 1]!)}`, {
			size: 19,
			anchor: 'start',
			tone: 'result'
		}),
		st: text(600, 265, gas ? 'a gas at room' : n >= 18 ? 'a solid at room' : 'a liquid at room', {
			size: 17,
			anchor: 'start'
		}),
		st2: text(600, 290, 'temperature', { size: 17, anchor: 'start' })
	});
	return {
		scene: { entities },
		metrics: { carbons: n, boils: deg(BP[n - 1]!), fraction: '?' }
	};
}

// ── Step 5: why long chains boil higher ─────────────────────────────────────
function pullScene(): Entities {
	const out: Entities = {
		boxS: rect(60, 60, 300, 170, { tone: 'muted', fill: 0, width: 2 }),
		boxL: rect(440, 60, 300, 170, { tone: 'muted', fill: 0, width: 2 }),
		s0: molecule(100, 105, zigzag(3), { mode: 'skeletal' }),
		s1: molecule(250, 120, zigzag(3), { mode: 'skeletal' }),
		s2: molecule(150, 195, zigzag(3), { mode: 'skeletal' }),
		sp: segment(130, 128, 155, 175, { dashed: true, width: 2, tone: 'accent' }),
		lS: text(210, 255, 'C3: few contacts, boils at −42 °C', { size: 16 }),
		lL: text(590, 255, 'C12: many contacts, boils at 216 °C', { size: 16 })
	};
	[105, 150, 195].forEach((y, i) => {
		out[`l${i}`] = molecule(475, y, zigzag(12), { mode: 'skeletal' });
	});
	for (let k = 0; k < 4; k++) {
		const x = 500 + 55 * k;
		out[`pa${k}`] = segment(x, 112, x, 133, { dashed: true, width: 2, tone: 'accent' });
		out[`pb${k}`] = segment(x, 157, x, 178, { dashed: true, width: 2, tone: 'accent' });
	}
	out.work = panel(
		120,
		285,
		560,
		[
			'Longer chain → more length touching its neighbours',
			'→ stronger forces between the molecules',
			'→ more energy needed to pull them apart',
			'→ higher boiling point'
		],
		{ size: 17, lineH: 30, highlight: 3 }
	);
	return out;
}

// ── Steps 6–8: the fractionating column ─────────────────────────────────────
const FRACTIONS = [
	{
		id: 'f0',
		name: 'refinery gas',
		y: 85,
		c: 'C1 to C4',
		b: 'below 25 °C',
		use: 'LPG for cooking'
	},
	{ id: 'f1', name: 'petrol', y: 140, c: 'C5 to C10', b: '25 to 175 °C', use: 'cars, scooters' },
	{
		id: 'f2',
		name: 'kerosene',
		y: 200,
		c: 'C11 to C14',
		b: '175 to 255 °C',
		use: 'jet fuel, stoves'
	},
	{
		id: 'f3',
		name: 'diesel',
		y: 260,
		c: 'C15 to C20',
		b: '255 to 345 °C',
		use: 'buses, trucks, trains'
	},
	{
		id: 'f4',
		name: 'fuel oil and bitumen',
		y: 370,
		c: 'more than 20',
		b: 'above 345 °C',
		use: 'ships, roads'
	}
];

function columnScene(sel = ''): Entities {
	const out: Entities = {
		col: rect(320, 60, 120, 330, { tone: 'ink', fill: 0.04, width: 2.5 }),
		pool: rect(322, 352, 116, 36, { tone: 'ink', fill: 0.6, width: 0 }),
		top: text(380, 42, 'top: about 25 °C', { size: 16, tone: 'blue' }),
		heat: rect(115, 340, 155, 50, { tone: 'accent', fill: 0.2, width: 2 }),
		heatL: text(192, 365, 'heater: 400 °C', { size: 15 }),
		inA: segment(25, 365, 113, 365, { arrow: 'end', width: 2.5 }),
		inL: text(68, 345, 'crude oil', { size: 15 }),
		toCol: segment(272, 365, 318, 365, { arrow: 'end', width: 2.5 }),
		vap: segment(380, 318, 380, 95, { arrow: 'end', dashed: true, width: 2.5, tone: 'accent' }),
		vapL: text(380, 336, 'vapour', { size: 14, tone: 'accent' }),
		cool: segment(298, 310, 298, 100, { arrow: 'end', width: 2.5, tone: 'blue' }),
		coolL: text(288, 290, 'cooler', { size: 15, anchor: 'end', tone: 'blue' })
	};
	[110, 170, 230, 290].forEach((y, i) => {
		out[`tray${i}`] = segment(322, y, 438, y, { width: 2, tone: 'muted' });
	});
	for (const f of FRACTIONS) {
		out[`pipe${f.id}`] = segment(440, f.y, 515, f.y, { arrow: 'end', width: 2.5 });
		out[f.id] = text(525, f.y, f.name, {
			size: 17,
			anchor: 'start',
			tone: f.id === sel ? 'result' : 'ink',
			bold: f.id === sel
		});
	}
	return out;
}

function tapScene(sel: string) {
	const f = FRACTIONS.find((q) => q.id === sel);
	const entities = columnScene(f ? f.id : '');
	entities.info = panel(
		30,
		60,
		250,
		f ? [f.name, f.c + ' carbons', 'boils ' + f.b, f.use] : ['Tap a fraction', 'on the right'],
		{ size: 16, lineH: 34, ...(f ? { highlight: 0 } : {}) }
	);
	return {
		scene: { entities },
		metrics: f
			? { carbons: f.c, boils: f.b, fraction: f.name }
			: { carbons: '?', boils: '?', fraction: '?' }
	};
}

const lesson: LessonInput = {
	id: 'crude-oil-and-fuels',
	title: 'Crude oil, fractions and fuels',
	summary:
		'LPG, petrol, diesel and road tar all come out of the same black, sticky liquid. See how one tall tower sorts it by boiling point.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['hydrocarbons', 'separating-mixtures'],
	metrics: [
		{ key: 'carbons', label: 'Carbons' },
		{ key: 'boils', label: 'Boiling point' },
		{ key: 'fraction', label: 'Fraction' }
	],
	goals: [
		{
			text: 'Describe crude oil as a mixture of hydrocarbons with chains of many lengths',
			step: 2
		},
		{ text: 'See that longer alkane chains boil at higher temperatures', step: 4 },
		{ text: 'Explain why longer chains boil higher', step: 5 },
		{
			text: 'Explain how a fractionating column separates crude oil, and name the fractions and their uses',
			step: 7
		}
	],
	steps: [
		{
			short: 'One black liquid',
			chapter: 'problem',
			title: 'How does one liquid become all these fuels?',
			body: [
				'<b>Crude oil</b>, also called petroleum, is a thick black liquid pumped up from deep under the ground or the sea bed.',
				'The LPG in a kitchen cylinder, the petrol in a scooter, the diesel in a bus and the tar on the road all come from it. But it comes out as one sticky mixture. How does a refinery split it into all these?'
			],
			callout: {
				kind: 'concept',
				text: 'Crude oil formed from tiny sea creatures buried under mud for millions of years. It is a fossil fuel: once we use it up, it will not form again in our lifetimes, so it is non-renewable.'
			},
			changes: ['+ a barrel of crude oil', '+ five fuels, each with a question mark'],
			metrics: { carbons: '?', boils: '?', fraction: '?' },
			scene: { entities: barrelScene() }
		},
		{
			short: 'A mix of chains',
			chapter: 'insight',
			title: 'Crude oil is a mixture of many hydrocarbons',
			body: [
				'Crude oil is a <b>mixture</b> of hundreds of different hydrocarbons, mostly the alkanes you met in the last lesson. Their chains run from 1 carbon to more than 40.',
				'The molecules are mixed together, not bonded to each other. So, like salt and sand, they can be separated by a physical method, without any chemical reaction.'
			],
			callout: {
				kind: 'tip',
				text: 'In these skeletal drawings, every corner and end of a zigzag is a carbon atom; the hydrogens are not drawn.'
			},
			changes: [
				'− barrel, arrows and cards',
				'+ an oil patch full of carbon chains of different lengths'
			],
			metrics: { carbons: '1 to 40+', boils: '?', fraction: '?' },
			scene: { entities: mixScene() }
		},
		{
			short: 'Short or long?',
			chapter: 'predict',
			title: 'Which boils at a higher temperature?',
			body: [
				'To separate the compounds, you need some difference between them. Here are two alkanes from crude oil: one with 3 carbons, one with 16. Which one boils at the higher temperature?'
			],
			revealBody: [
				'Propane boils at <b>−42 °C</b>, so at room temperature it is a gas. Hexadecane boils at <b>287 °C</b>. The longer the chain, the higher the boiling point.'
			],
			changes: [
				'− the oil patch',
				'+ propane and hexadecane',
				'~ (after you answer) their boiling points'
			],
			metrics: { carbons: '3 and 16', boils: '?', fraction: '?' },
			predict: {
				question:
					'Which boils at a higher temperature: propane (3 carbons) or hexadecane (16 carbons)?',
				choices: [
					{
						text: 'Propane: small molecules are harder to boil',
						hint: 'Think of a gas cylinder: propane is already a gas at room temperature.'
					},
					{ text: 'Hexadecane', correct: true },
					{
						text: 'Both the same: they are both alkanes',
						hint: 'Same family and same kinds of bond, but look at how big each molecule is.'
					},
					{
						text: 'Neither: hydrocarbons only burn, they never boil',
						hint: 'Heated without a flame, they do boil. Petrol even evaporates at room temperature.'
					}
				]
			},
			scene: { entities: pairScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pairScene(true) },
							metrics: { carbons: '3 and 16', boils: '−42 °C and 287 °C', fraction: '?' }
						}
					: {}
		},
		{
			short: 'Boiling point climbs',
			chapter: 'explore',
			title: 'Longer chain, higher boiling point',
			body: [
				'Drag the slider along the alkanes. Each extra carbon raises the boiling point: by a lot for the small ones, and a little less as the chain grows.',
				'Alkanes with 1 to 4 carbons boil below room temperature: they are <b>gases</b>. From 5 carbons on they are <b>liquids</b>, and the very long ones are waxy solids, like candle wax.'
			],
			callout: {
				kind: 'insight',
				text: 'This steady climb is what a refinery uses: if every compound boils at a different temperature, you can sort them by temperature.'
			},
			changes: [
				'− the two molecules',
				'+ graph of boiling point against carbons',
				'+ slider: number of carbons'
			],
			metrics: graphScene(8).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Carbons', min: 1, max: 20, step: 1, value: 8 }]
			},
			scene: graphScene(8).scene,
			live: (v) => graphScene(Math.max(1, Math.min(20, Math.round(Number(v.n)) || 1)))
		},
		{
			short: 'Why longer boils higher',
			chapter: 'derive',
			title: 'Long molecules hold on to each other more',
			body: [
				'Molecules pull weakly on the molecules next to them. A short molecule touches its neighbours only a little. A long chain lies alongside its neighbours, touching all along its length, so the <b>pull between molecules</b> is much stronger.',
				'To boil a liquid, you must pull its molecules apart from each other. Stronger pulls need more energy, so a higher temperature. That is why the boiling point climbs with chain length.'
			],
			callout: {
				kind: 'warn',
				text: 'Boiling does not break the C–C or C–H bonds inside a molecule. It only pulls whole molecules away from each other. Petrol vapour is still made of the same molecules as liquid petrol.'
			},
			changes: [
				'− the graph',
				'+ short chains and long chains side by side, with the pulls between them',
				'+ the reasoning panel'
			],
			metrics: { carbons: '3 and 12', boils: '−42 °C and 216 °C', fraction: '?' },
			scene: { entities: pullScene() }
		},
		{
			short: 'The tall tower',
			chapter: 'technique',
			title: 'Fractional distillation: sorting by boiling point',
			body: [
				'The crude oil is heated to about <b>400 °C</b>, and most of it turns to vapour. The vapour rises up a tall tower, the <b>fractionating column</b>, which is hottest at the bottom and coolest at the top.',
				'Each compound rises until it reaches a level cooler than its boiling point. There it condenses back to a liquid and is piped off. Long chains condense low down; short chains rise to the top. This is <b>fractional distillation</b>: distillation that collects many liquids at once.'
			],
			callout: {
				kind: 'insight',
				text: 'The longest chains, in bitumen, don’t boil even at 400 °C. They stay liquid and run out at the bottom of the column.'
			},
			changes: ['− the two boxes', '+ the fractionating column, heater and five pipes'],
			metrics: {
				carbons: '1 to 40+',
				boils: 'below 25 °C to above 345 °C',
				fraction: '5 fractions'
			},
			scene: { entities: columnScene() }
		},
		{
			short: 'Tap a fraction',
			chapter: 'explore',
			title: 'Five fractions, five jobs',
			body: [
				'Tap each fraction to see its chain lengths, its boiling range and what it is used for.',
				'Small molecules near the top are runny, catch fire easily and burn with a clean flame: good fuels for engines. Down the column the molecules get longer, so the liquids get thicker and harder to light, until bitumen, thick enough to hold road stones together.'
			],
			callout: {
				kind: 'warn',
				text: 'A fraction is not one pure compound. Petrol is still a mixture of many hydrocarbons, all with boiling points between about 25 °C and 175 °C.'
			},
			changes: ['+ tap any fraction', '+ a panel with its chains, boiling range and uses'],
			metrics: tapScene('').metrics,
			interact: {
				kind: 'tap',
				key: 'frac',
				label: 'Tap a fraction',
				mode: 'one',
				targets: FRACTIONS.map((f) => f.id)
			},
			scene: tapScene('').scene,
			live: (v) => tapScene(String(v.frac ?? ''))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Crude oil is a <b>mixture</b> of hundreds of hydrocarbons, mostly alkanes, with chains of 1 to more than 40 carbons.</li><li>The <b>longer the chain</b>, the stronger the pull between molecules and the <b>higher the boiling point</b>.</li><li>In <b>fractional distillation</b>, hot vapour rises up a column and each compound condenses where it is cooler than its boiling point.</li><li>The fractions, top to bottom: refinery gas, petrol, kerosene, diesel, fuel oil and bitumen. Each is still a mixture.</li><li>Crude oil is a fossil fuel: non-renewable.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens when these fuels burn, with plenty of air and with too little.'
			},
			changes: ['− the panel', '+ the one-line summary'],
			metrics: { carbons: '1 to 40+', boils: 'rises with chain length', fraction: '5 fractions' },
			scene: {
				entities: {
					...columnScene(),
					sum: text(
						400,
						415,
						'short chains: low boiling point, top · long chains: high boiling point, bottom',
						{ size: 17, tone: 'result' }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Fractional distillation separates the compounds in crude oil by their…',
			choices: [
				{ text: 'colour' },
				{ text: 'boiling point', correct: true },
				{ text: 'density' },
				{ text: 'reactions with oxygen' }
			],
			explain:
				'Each compound condenses at the level of the column that is cooler than its boiling point. No chemical reaction is needed.'
		},
		{
			kind: 'choice',
			question: 'Which fraction is collected at the top of the fractionating column?',
			choices: [
				{ text: 'Bitumen' },
				{ text: 'Diesel' },
				{ text: 'Refinery gas', correct: true },
				{ text: 'Fuel oil' }
			],
			explain:
				'The top is the coolest part. Only the shortest chains, with the lowest boiling points, stay as gas all the way up.'
		}
	]
};

export default lesson;
