import type { Entity, Tone } from '@dfs/engine';
import { card, circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-energy/09-energy-resources.md
 * No physics kit yet: energy chains are `card`s joined by `segment` arrows,
 * the Sun is a filled `circle`, and the Sankey-style arrow is built from
 * polygons (100 units wide for 1000 J, split 35 / 65).
 *
 * Round numbers for illustration (not measured data): a coal power station
 * is about 35% efficient; coal → power station → wires → charger delivers
 * about a quarter (0.35 × 0.92 × 0.85 ≈ 0.27). A phone charge is ~50,000 J.
 * No national statistics: India's mix is described in words only.
 */

type Entities = Record<string, Entity>;

const metrics = (res = '?', store = '?', renew = '?', eff = '?') => ({ res, store, renew, eff });

// ── Step 1: the socket ──────────────────────────────────────────────────────
function socketScene(): Entities {
	const out: Entities = {
		ask: text(400, 60, 'Where does this energy come from?', { size: 22, tone: 'unknown' }),
		socket: rect(640, 170, 100, 100, { tone: 'muted', fill: 0.25 }),
		hole1: circle(675, 200, 8, { tone: 'ink', filled: true }),
		hole2: circle(705, 200, 8, { tone: 'ink', filled: true }),
		hole3: circle(690, 240, 9, { tone: 'ink', filled: true }),
		cable: segment(690, 270, 690, 330, { width: 3 }),
		phone: rect(665, 330, 50, 90, { tone: 'blue', fill: 0.3 })
	};
	[110, 290, 470].forEach((x, i) => {
		out[`q${i}`] = card(x, 220, '?', { w: 110, h: 60, size: 24, tone: 'unknown' });
		out[`qa${i}`] = segment(x + 60, 220, i < 2 ? x + 120 : 630, 220, {
			width: 3,
			arrow: 'end',
			tone: 'accent'
		});
	});
	return out;
}

// ── Steps 2–3: the power-station chain ──────────────────────────────────────
type Station = 'coal' | 'nuclear' | 'hydro' | 'wind';
const STATIONS: Record<
	Station,
	{ c1: string; a1: string; c2: string; a2: string; res: string; store: string }
> = {
	coal: {
		c1: 'Coal: chemical store',
		a1: 'burns',
		c2: 'Boiler: hot steam',
		a2: 'pushes',
		res: 'Coal',
		store: 'Chemical'
	},
	nuclear: {
		c1: 'Uranium: nuclear store',
		a1: 'atoms split',
		c2: 'Reactor: hot steam',
		a2: 'pushes',
		res: 'Uranium',
		store: 'Nuclear'
	},
	hydro: {
		c1: 'Dam: gravitational',
		a1: 'falls',
		c2: 'Rushing water: kinetic',
		a2: 'pushes',
		res: 'Water in a dam',
		store: 'Gravitational'
	},
	wind: {
		c1: 'Wind: kinetic store',
		a1: 'blows',
		c2: 'Big blades catch it',
		a2: 'turn',
		res: 'Wind',
		store: 'Kinetic'
	}
};

const CARD = { w: 200, h: 60, size: 14 };
const arrowL = (x: number, y: number, s: string) => text(x, y, s, { size: 15, tone: 'accent' });
const arrow = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { width: 3, arrow: 'end', tone: 'accent' });

function chain(k: Station, caption: boolean) {
	const s = STATIONS[k];
	const e: Entities = {
		c1: card(120, 140, s.c1, { ...CARD, tone: 'blue' }),
		a1: arrow(224, 140, 296, 140),
		a1L: arrowL(260, 92, s.a1),
		c2: card(400, 140, s.c2, { ...CARD, tone: 'blue' }),
		a2: arrow(504, 140, 576, 140),
		a2L: arrowL(540, 92, s.a2),
		c3: card(680, 140, 'Turbine: kinetic store', { ...CARD, tone: 'accent' }),
		a3: arrow(680, 174, 680, 266),
		a3L: text(696, 220, 'turns', { size: 15, tone: 'accent', anchor: 'start' }),
		c4: card(680, 300, 'Generator: current', { ...CARD, tone: 'accent' }),
		a4: arrow(576, 300, 504, 300),
		a4L: arrowL(540, 252, 'current'),
		c5: card(400, 300, 'Wires and pylons', { ...CARD, tone: 'result' }),
		a5: arrow(296, 300, 224, 300),
		a5L: arrowL(260, 252, 'current'),
		c6: card(120, 300, 'Your socket', { ...CARD, tone: 'result' })
	};
	if (caption)
		e.cap = text(400, 395, 'turbine → generator → wires: the same every time', {
			size: 17,
			tone: 'muted'
		});
	return { scene: { entities: e }, metrics: metrics(s.res, s.store) };
}

// ── Step 4: back to the Sun ─────────────────────────────────────────────────
const SUN: [number, number] = [130, 225];
const SUN_R = 60;
const ROOTS: [id: string, before: string, after: string][] = [
	['coal', 'Coal', 'Coal: plants grew in sunlight'],
	['hydro', 'Hydro', 'Hydro: sunshine lifts water up'],
	['wind', 'Wind', 'Wind: sunshine warms air unevenly'],
	['nuc', 'Nuclear', 'Nuclear: made in old stars']
];

function sun(): Entities {
	return {
		sun: circle(SUN[0], SUN[1], SUN_R, { tone: 'accent', filled: true }),
		sunL: text(SUN[0], SUN[1] + SUN_R + 26, 'the Sun', { size: 17 })
	};
}

function backToSun(revealed: boolean) {
	const e: Entities = { ...sun() };
	ROOTS.forEach(([id, before, after], i) => {
		const y = 90 + i * 90;
		const nuclear = id === 'nuc';
		e[`r_${id}`] = card(595, y, revealed ? after : before, {
			w: 330,
			h: 56,
			size: 15,
			tone: revealed ? (nuclear ? 'error' : 'result') : 'blue'
		});
		if (revealed && !nuclear) {
			const a = Math.atan2(y - SUN[1], 425 - SUN[0]);
			e[`s_${id}`] = arrow(
				SUN[0] + (SUN_R + 8) * Math.cos(a),
				SUN[1] + (SUN_R + 8) * Math.sin(a),
				422,
				y
			);
		}
	});
	return { scene: { entities: e } };
}

// ── Step 5: where the coal's energy goes ────────────────────────────────────
function sankey(): Entities {
	const arcPts = (r: number, reverse: boolean) => {
		const pts: number[] = [];
		for (let i = 0; i <= 8; i++) {
			const phi = ((reverse ? 8 - i : i) / 8) * (Math.PI / 2);
			pts.push(
				Number((300 + r * Math.sin(phi)).toFixed(1)),
				Number((270 - r * Math.cos(phi)).toFixed(1))
			);
		}
		return pts;
	};
	return {
		inBand: rect(60, 140, 240, 100, { tone: 'blue', fill: 0.45, width: 1.5 }),
		inL: text(60, 118, '1000 J in the coal', { size: 17, anchor: 'start', tone: 'blue' }),
		useful: polygon([300, 140, 560, 140, 560, 128, 600, 157.5, 560, 187, 560, 175, 300, 175], {
			tone: 'result',
			fill: 0.5,
			width: 1.5
		}),
		usefulL: text(612, 148, '350 J electrical', { size: 17, anchor: 'start', tone: 'result' }),
		usefulL2: text(612, 172, 'useful', { size: 15, anchor: 'start', tone: 'result' }),
		waste: polygon(
			[
				...arcPts(95, false),
				395,
				350,
				407,
				350,
				362.5,
				395,
				318,
				350,
				330,
				350,
				...arcPts(30, true)
			],
			{ tone: 'error', fill: 0.4, width: 1.5 }
		),
		wasteL: text(420, 368, '650 J thermal: wasted', { size: 17, anchor: 'start', tone: 'error' }),
		wasteL2: text(420, 394, '(hot gases, cooling towers)', {
			size: 15,
			anchor: 'start',
			tone: 'error'
		}),
		eff: panel(
			540,
			200,
			235,
			[
				'useful ÷ total × 100%',
				'$\\dfrac{350\\ \\text{J}}{1000\\ \\text{J}} \\times 100\\% = 35\\%$'
			],
			{ title: 'Efficiency', size: 16, lineH: 36 }
		)
	};
}

// ── Step 6: renewable or not? ───────────────────────────────────────────────
const RESOURCES: [id: string, name: string, renewable: boolean][] = [
	['rCoal', 'Coal', false],
	['rWind', 'Wind', true],
	['rGas', 'Natural gas', false],
	['rSolar', 'Solar', true],
	['rBio', 'Biofuel', true],
	['rUranium', 'Uranium (nuclear)', false],
	['rHydro', 'Hydro', true],
	['rOil', 'Oil', false]
];
const RENEWABLE = RESOURCES.filter((r) => r[2]).map((r) => r[0]);

function sortScene(picked: string[], done: boolean) {
	const e: Entities = {};
	RESOURCES.forEach(([id, name, renewable], i) => {
		const on = picked.includes(id);
		const tone: Tone | undefined = on ? 'result' : done && !renewable ? 'muted' : undefined;
		e[id] = card(115 + (i % 4) * 190, 170 + Math.floor(i / 4) * 100, on ? `${name} ✓` : name, {
			w: 180,
			h: 60,
			size: 16,
			tone
		});
	});
	e.def = text(
		400,
		370,
		done ? 'Renewable: nature replaces it as fast as we use it' : 'Renewable = ?',
		{ size: 19, tone: done ? 'result' : 'unknown' }
	);
	return {
		scene: { entities: e },
		metrics: metrics('?', '?', done ? '4 of 8' : '?')
	};
}

// ── Step 8: from coal to your phone ─────────────────────────────────────────
function phoneChain(revealed: boolean) {
	const box = (x: number, w: number, label: string, tone?: Tone) =>
		card(x, 210, label, { w, h: 70, size: 14, tone });
	const e: Entities = {
		top: text(400, 100, 'About $\\tfrac14$ of the coal’s energy reaches the battery', {
			size: 18
		}),
		p0: box(95, 150, revealed ? 'Coal: 200,000 J' : 'Coal: ? J', revealed ? 'result' : 'unknown'),
		pa0: arrow(172, 210, 196, 210),
		p1: box(262, 130, 'Power station'),
		pa1: arrow(329, 210, 353, 210),
		p2: box(400, 90, 'Wires'),
		pa2: arrow(447, 210, 471, 210),
		p3: box(527, 110, 'Charger'),
		pa3: arrow(584, 210, 608, 210),
		p4: box(694, 170, 'Battery: 50,000 J', 'result'),
		heat: text(
			400,
			335,
			revealed ? '150,000 J wasted as heat on the way' : 'wasted as heat on the way',
			{ size: 17, tone: 'error' }
		)
	};
	[262, 400, 527].forEach((x, i) => {
		e[`h${i}`] = segment(x, 250, x, 305, { width: 2.5, arrow: 'end', tone: 'muted' });
	});
	return {
		scene: { entities: e },
		metrics: metrics('Coal', 'Chemical', 'No', 'about 25%')
	};
}

const lesson: LessonInput = {
	id: 'energy-resources',
	title: 'Energy resources: from the Sun to your socket',
	summary:
		'You plug in your phone. Follow its energy back through wires, turbines and coal, all the way to the Sun, and find out which resources will never run out.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['efficiency'],
	metrics: [
		{ key: 'res', label: 'Resource' },
		{ key: 'store', label: 'Store' },
		{ key: 'renew', label: 'Renewable?' },
		{ key: 'eff', label: 'Efficiency' }
	],
	goals: [
		{
			text: 'Explain how most power stations turn a store of energy into an electric current',
			step: 3
		},
		{
			text: 'Trace energy resources back to the Sun, and name the ones that don’t come from it',
			step: 4
		},
		{ text: 'Use efficiency to see how much of a fuel’s energy is wasted', step: 5 },
		{ text: 'Sort resources into renewable and non-renewable, and compare them', step: 7 }
	],
	steps: [
		{
			short: 'Plug it in',
			chapter: 'problem',
			title: 'Where does the energy in your socket come from?',
			body: [
				'You plug your phone in, and energy flows into its battery. But the socket doesn’t make energy: it is the end of a long chain.',
				'Where does that chain start? Behind the wall are wires. The wires lead to a power station, many kilometres away. And the power station gets its energy from…?'
			],
			changes: ['+ socket, cable and phone', '+ a chain of unknowns'],
			metrics: metrics(),
			scene: { entities: socketScene() }
		},
		{
			short: 'The power station',
			chapter: 'insight',
			title: 'Most power stations spin a turbine',
			body: [
				'In a coal power station, coal burns and boils water. The steam rushes through a <b>turbine</b>, a wheel of blades, and makes it spin. The turbine turns a <b>generator</b>, which makes an electric current. Wires carry the current to your home.',
				'Follow the stores you met at the start of this module: <b>chemical</b> in the coal, <b>thermal</b> in the steam, <b>kinetic</b> in the turbine, then carried away by an electric current.'
			],
			changes: ['− socket and phone', '+ the chain inside a coal power station'],
			metrics: chain('coal', false).metrics,
			scene: chain('coal', false).scene
		},
		{
			short: 'Other stations',
			chapter: 'explore',
			title: 'Different starts, same ending',
			body: [
				'Switch between four kinds of power station. Each starts with a different store, but almost all of them end the same way: something <b>spins a turbine</b>, the turbine turns a generator, and wires carry the current away.',
				'Solar panels are the odd one out. They have no turbine: sunlight falling on them makes an electric current directly.'
			],
			changes: ['+ toggle: coal, nuclear, hydro, wind', '+ caption: the same ending'],
			metrics: chain('coal', true).metrics,
			interact: {
				kind: 'toggle',
				key: 'station',
				label: 'Power station',
				value: 'coal',
				options: [
					{ value: 'coal', label: 'Coal' },
					{ value: 'nuclear', label: 'Nuclear' },
					{ value: 'hydro', label: 'Hydro' },
					{ value: 'wind', label: 'Wind' }
				]
			},
			scene: chain('coal', true).scene,
			live: (v) => {
				const k = String(v.station);
				return chain(k in STATIONS ? (k as Station) : 'coal', true);
			}
		},
		{
			short: 'Back to the Sun',
			chapter: 'predict',
			title: 'Which one did not get its energy from the Sun?',
			body: [
				'Keep following the chains backwards. Three of these four resources got their energy from the Sun. Which one did not?'
			],
			revealBody: [
				'<b>Nuclear.</b> Uranium was made in exploding stars long before the Earth formed. The other three lead back to the Sun.',
				'Coal formed from plants that grew in sunlight millions of years ago. The Sun lifts water into the sky (it evaporates, then falls as rain on hills) and that fills the dams. And the Sun warms land and sea unevenly, which makes the air move: wind.'
			],
			changes: [
				'− the power station chain',
				'+ the Sun and four resources',
				'~ (after you answer) + arrows from the Sun'
			],
			metrics: metrics(),
			predict: {
				question: 'Which one did NOT get its energy from the Sun?',
				choices: [
					{
						text: 'Coal: it comes out of the ground',
						hint: 'Coal is made from plants that lived millions of years ago. Where did those plants get their energy?'
					},
					{
						text: 'Hydro: water runs downhill by itself',
						hint: 'Water only runs downhill after something has lifted it up. What carries water up into the sky?'
					},
					{
						text: 'Wind',
						hint: 'Wind blows because some places are warmer than others. What warms them?'
					},
					{ text: 'Nuclear', correct: true }
				]
			},
			scene: backToSun(false).scene,
			live: ({ revealed }) => backToSun(revealed === true)
		},
		{
			short: 'Where coal goes',
			chapter: 'derive',
			title: 'Only about a third becomes electricity',
			body: [
				'Burning fuel to boil water wastes a lot. In a typical coal power station, for every 1000 J of energy in the coal, only about 350 J leaves as electrical energy. The other 650 J heats the air and the water in the cooling towers.',
				'Efficiency is useful energy out ÷ energy in × 100%: $\\dfrac{350\\ \\text{J}}{1000\\ \\text{J}} \\times 100\\% = 35\\%$. Joules cancel, leaving a percentage.',
				'The 650 J is not destroyed. But it is <b>spread out</b> as warm air and water, and nobody can collect it again. That is why a resource can run out even though energy never does.'
			],
			callout: {
				kind: 'concept',
				text: 'These are round numbers for a typical station. Newer stations do a little better; none come close to 100%.'
			},
			changes: [
				'− the Sun and cards',
				'+ energy arrow: 1000 J in, 350 J out',
				'+ efficiency working'
			],
			metrics: metrics('Coal', 'Chemical', '?', '35%'),
			scene: { entities: sankey() }
		},
		{
			short: 'Will it run out?',
			chapter: 'explore',
			title: 'Renewable or not?',
			body: [
				'A <b>renewable</b> resource is one that nature replaces as fast as we use it. Sunshine comes back every morning; rain refills the dams; new crops grow every year.',
				'A <b>non-renewable</b> resource took millions of years to form, or can’t be made again at all. Once we use it, it’s gone. Tap every renewable resource.'
			],
			changes: ['− energy arrow', '+ eight resource cards', '~ cards light up as you tap'],
			metrics: sortScene([], false).metrics,
			interact: {
				kind: 'tap',
				key: 'renew',
				label: 'Tap every renewable resource',
				mode: 'many',
				targets: RESOURCES.map((r) => r[0]),
				answer: RENEWABLE,
				hints: [
					{
						targets: ['rCoal', 'rGas', 'rOil'],
						text: 'These formed from living things over millions of years. We burn them far faster than they form.'
					},
					{
						targets: ['rUranium'],
						text: 'Nuclear power burns nothing, but uranium is dug out of the ground and isn’t replaced.'
					}
				]
			},
			scene: sortScene([], false).scene,
			live: (v) => {
				const picked = tapped(v.renew).filter((id) => RENEWABLE.includes(id));
				const done = v.revealed === true || RENEWABLE.every((id) => picked.includes(id));
				return sortScene(done ? RENEWABLE : picked, done);
			}
		},
		{
			short: 'Compare them',
			chapter: 'insight',
			title: 'Every resource has a catch',
			body: [
				'Burning coal, gas and biofuel gives out carbon dioxide, which warms the planet; with biofuel, new crops take some of it back in. Coal and gas will run out. Solar and wind never run out, but they come and go with the weather and the time of day.',
				'In India, most electricity still comes from burning coal, while solar and wind are growing fast. Every country uses a <b>mix</b>, so that something is always working.'
			],
			callout: {
				kind: 'warn',
				text: 'Renewable doesn’t mean problem-free. Solar panels give nothing at night, wind turbines stop in still air, and big dams flood valleys. Non-renewable doesn’t mean useless: it is often there exactly when we need it.'
			},
			changes: ['− resource cards', '+ comparison table'],
			metrics: metrics('?', '?', '4 of 7'),
			scene: {
				entities: {
					tbl: table(
						110,
						40,
						[
							['Resource', 'Renewable?', 'Burns fuel?', 'Works any time?'],
							['Coal', 'no', 'yes', 'yes'],
							['Natural gas', 'no', 'yes', 'yes'],
							['Nuclear', 'no', 'no', 'yes'],
							['Hydro', 'yes', 'no', 'if it rains'],
							['Wind', 'yes', 'no', 'only when windy'],
							['Solar', 'yes', 'no', 'only in daylight'],
							['Biofuel', 'yes', 'yes', 'yes']
						],
						{ colW: [150, 130, 130, 170], rowH: 44, header: true, size: 16 }
					)
				}
			}
		},
		{
			short: 'Phone from coal',
			chapter: 'predict',
			title: 'How much coal energy charges your phone?',
			body: [
				'A full charge puts about 50,000 J into your phone’s battery. Suppose the electricity comes from coal. The power station, the wires and the charger each waste some, so only about a quarter of the coal’s energy reaches the battery.',
				'How much energy did the coal have to give out?'
			],
			revealBody: [
				'<b>200,000 J.</b> A quarter of it is 50,000 J, so the whole is $4 \\times 50{,}000\\ \\text{J} = 200{,}000\\ \\text{J}$. The other 150,000 J warmed the power station, the wires and the charger. That is roughly 10 g of coal for one charge.'
			],
			changes: [
				'− table',
				'+ chain from coal to your phone',
				'~ (after you answer) coal card filled in'
			],
			metrics: phoneChain(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Energy from the coal: … J',
				answer: 200000,
				tolerance: 0,
				hints: [
					{
						values: [12500],
						text: 'You took a quarter of 50,000 J. But 50,000 J is the quarter that arrived. What is the whole?'
					},
					{
						values: [50000],
						text: 'That is what reaches the battery. The coal had to give out more, because most is wasted.'
					},
					{
						values: [150000],
						text: 'That is the part that was wasted. Add the 50,000 J that reached the battery.'
					}
				],
				otherHint: '50,000 J is a quarter of the coal’s energy. Multiply by 4 to get the whole.'
			},
			scene: phoneChain(false).scene,
			live: ({ revealed }) => phoneChain(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Most power stations use a store of energy to <b>spin a turbine</b>, which turns a generator; solar panels make a current directly.</li><li>Coal, oil, gas, wind, hydro, biofuel and food all trace back to the <b>Sun</b>. Nuclear does not.</li><li>Burning fuel is wasteful: a coal station is only about 35% efficient.</li><li><b>Renewable</b> resources are replaced by nature; non-renewable ones run out.</li><li>Every resource has a catch, so countries use a mix.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: much of our energy ends up in thermal stores. What is that, really? Look inside solids, liquids and gases at their jiggling particles.'
			},
			changes: ['− the chain', '+ the Sun', '+ recap card'],
			metrics: metrics(),
			scene: {
				entities: {
					...sun(),
					rules: panel(
						300,
						60,
						440,
						[
							'Store → turbine → generator → wires',
							'Almost everything traces back to the Sun',
							'Coal power: about 35% efficient',
							'Renewable: nature replaces it',
							'Every resource has a catch: use a mix'
						],
						{ title: 'Rules', size: 17, lineH: 38 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is a renewable resource?',
			choices: [
				{ text: 'coal' },
				{ text: 'natural gas' },
				{ text: 'wind', correct: true },
				{ text: 'uranium' }
			],
			explain: 'Wind is replaced by nature all the time. Coal, gas and uranium run out.'
		},
		{
			kind: 'number',
			question:
				'A solar panel gets 1000 J of sunlight each second and is 20% efficient. How much electrical energy does it give each second, in joules?',
			answer: 200,
			unit: 'J',
			explain: '20% of 1000 J is 200 J. The rest warms the panel.'
		}
	]
};

export default lesson;
