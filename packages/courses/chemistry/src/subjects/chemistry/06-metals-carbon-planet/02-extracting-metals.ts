import type { Entity, Tone } from '@dfs/engine';
import { burner, glass } from '@dfs/kit-chem-2d';
import { card, circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/02-extracting-metals.md
 * Rocks are polygons; atoms are outlined circles with text (ids f0…f3, o0…o5,
 * c0…c2 so the oxygen slides onto the carbon); the electrolysis cell is built
 * from rects (no kit entity). The ladder cards keep ids L0…L10 so carbon can
 * slide in between aluminium and zinc.
 *
 * Numbers (python3, kit masses Fe 55.8, O 16.0): Fe2O3 = 159.6; iron
 * 111.6 / 159.6 = 69.92 % → 69.9 %; 500 kg ore → 349.6 kg iron.
 */

type Entities = Record<string, Entity>;

const FE = 2 * 55.8;
const FE2O3 = FE + 3 * 16.0;
const FRAC = FE / FE2O3;

// ── The ladder (right side) ─────────────────────────────────────────────────
const METALS: [string, string][] = [
	['potassium', 'K'],
	['sodium', 'Na'],
	['calcium', 'Ca'],
	['magnesium', 'Mg'],
	['aluminium', 'Al'],
	['zinc', 'Zn'],
	['iron', 'Fe'],
	['lead', 'Pb'],
	['copper', 'Cu'],
	['silver', 'Ag'],
	['gold', 'Au']
];
const LX = 590;

/** Ladder: `withC` inserts carbon after aluminium; `tones` highlights metals by index. */
function ladder(withC: boolean, tones: Record<number, Tone> = {}, cTone?: Tone): Entities {
	const out: Entities = {};
	const step = withC ? 27 : 29;
	const top = withC ? 70 : 72;
	const h = withC ? 23 : 25;
	METALS.forEach(([name, sym], i) => {
		const slot = withC && i >= 5 ? i + 1 : i;
		out[`L${i}`] = card(LX, top + step * slot, `${name} (${sym})`, {
			w: 150,
			h,
			size: 14,
			...(tones[i] ? { tone: tones[i] } : {})
		});
	});
	if (withC)
		out.LC = card(LX, top + step * 5, 'carbon (C)', { w: 150, h, size: 14, tone: cTone ?? 'teal' });
	out.most = text(LX, 46, 'most reactive', { size: 15, tone: 'muted' });
	out.least = text(LX, 400, 'least reactive', { size: 15, tone: 'muted' });
	return out;
}
const slotY = (slot: number) => 70 + 27 * slot;

// ── Step 2: rocks ───────────────────────────────────────────────────────────
type Rock = 'gold' | 'haem' | 'baux';
const ROCK_PTS = [90, 190, 130, 110, 230, 92, 330, 120, 352, 200, 310, 262, 180, 270, 105, 240];
const ROCKS: Record<
	Rock,
	{
		tone: Tone;
		fill: number;
		name: string;
		formula: string;
		found: string;
		idx: number;
		metrics: Record<string, string>;
	}
> = {
	gold: {
		tone: 'muted',
		fill: 0.35,
		name: 'gold nugget in quartz',
		formula: '$\\ce{Au}$, the pure metal',
		found: 'Found as: the metal itself',
		idx: 10,
		metrics: { metal: 'gold', found: 'the pure metal', method: '?', iron: '?' }
	},
	haem: {
		tone: 'error',
		fill: 0.55,
		name: 'haematite (iron ore)',
		formula: '$\\ce{Fe2O3}$, iron oxide',
		found: 'Found as: a compound',
		idx: 6,
		metrics: { metal: 'iron', found: 'iron oxide', method: '?', iron: '?' }
	},
	baux: {
		tone: 'given',
		fill: 0.55,
		name: 'bauxite (aluminium ore)',
		formula: '$\\ce{Al2O3}$, aluminium oxide',
		found: 'Found as: a compound',
		idx: 4,
		metrics: { metal: 'aluminium', found: 'aluminium oxide', method: '?', iron: '?' }
	}
};

function rockScene(k: Rock) {
	const r = ROCKS[k];
	const entities: Entities = {
		rock: polygon(ROCK_PTS, { tone: r.tone, fill: r.fill, width: 2.5 }),
		rockN: text(220, 310, r.name, { size: 19 }),
		rockF: text(220, 345, r.formula, { size: 18, bold: false }),
		rockA: text(220, 380, r.found, { size: 17, tone: k === 'gold' ? 'result' : 'accent' }),
		...ladder(false, { [r.idx]: 'blue' })
	};
	if (k === 'gold')
		entities.nugget = polygon([200, 160, 238, 148, 262, 176, 244, 206, 206, 200], {
			tone: 'given',
			fill: 0.95,
			width: 2
		});
	return { scene: { entities }, metrics: r.metrics };
}

// ── Step 3: the oxygen moves to the carbon ──────────────────────────────────
function atomC(id: string, x: number, y: number, sym: string, tone: Tone): Entities {
	return {
		[`${id}c`]: circle(x, y, 20, { tone }),
		[`${id}t`]: text(x, y + 1, sym, { size: 16, tone })
	};
}

function oxideScene(revealed: boolean): Entities {
	let out: Entities = {};
	// Before: two rows O Fe O Fe O; carbon atoms on the right.
	const before = {
		o: [
			[90, 170],
			[210, 170],
			[330, 170],
			[90, 240],
			[210, 240],
			[330, 240]
		],
		f: [
			[150, 170],
			[270, 170],
			[150, 240],
			[270, 240]
		],
		c: [
			[500, 205],
			[580, 205],
			[660, 205]
		]
	};
	const after = {
		o: [
			[480, 110],
			[560, 110],
			[480, 190],
			[560, 190],
			[480, 270],
			[560, 270]
		],
		f: [
			[120, 300],
			[165, 300],
			[210, 300],
			[255, 300]
		],
		c: [
			[520, 110],
			[520, 190],
			[520, 270]
		]
	};
	const P = revealed ? after : before;
	P.o.forEach(([x, y], i) => (out = { ...out, ...atomC(`o${i}`, x!, y!, 'O', 'error') }));
	P.f.forEach(([x, y], i) => (out = { ...out, ...atomC(`f${i}`, x!, y!, 'Fe', 'muted') }));
	P.c.forEach(([x, y], i) => (out = { ...out, ...atomC(`c${i}`, x!, y!, 'C', 'ink') }));
	if (revealed) {
		out.ironL = text(188, 345, 'iron', { size: 18 });
		out.co2L = text(520, 325, 'carbon dioxide', { size: 18 });
		out.eq = text(400, 405, '$\\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$', { size: 24, tone: 'result' });
	} else {
		out.oxL = text(210, 300, 'iron oxide, $\\ce{Fe2O3}$', { size: 18 });
		out.heat = text(420, 205, '+ heat', { size: 18, tone: 'accent' });
		out.cL = text(580, 255, 'carbon', { size: 18 });
		out.q = text(400, 370, '?', { size: 56, tone: 'unknown' });
	}
	return out;
}

// ── Step 5: heating oxides with carbon ──────────────────────────────────────
type Ox = 'cu' | 'fe' | 'al';
const OXIDES: Record<
	Ox,
	{
		name: string;
		powder: string;
		idx: number;
		ok: boolean;
		result: string;
		eq?: string;
		metrics: Record<string, string>;
	}
> = {
	cu: {
		name: 'copper oxide + carbon',
		powder: '#2b2b2b',
		idx: 8,
		ok: true,
		result: 'Red-brown copper forms',
		eq: '$\\ce{2CuO + C -> 2Cu + CO2}$',
		metrics: { metal: 'copper', found: 'copper oxide', method: 'heat with carbon', iron: '?' }
	},
	fe: {
		name: 'iron oxide + carbon',
		powder: '#9b3b22',
		idx: 6,
		ok: true,
		result: 'Iron forms',
		eq: '$\\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$',
		metrics: { metal: 'iron', found: 'iron oxide', method: 'heat with carbon', iron: '?' }
	},
	al: {
		name: 'aluminium oxide + carbon',
		powder: '#f2f2f2',
		idx: 4,
		ok: false,
		result: 'No reaction',
		metrics: { metal: 'aluminium', found: 'aluminium oxide', method: 'not carbon', iron: '?' }
	}
};

function heatScene(k: Ox) {
	const o = OXIDES[k];
	const entities: Entities = {
		tube: glass('tube', 110, 250, { w: 40, h: 150, solid: 0.22, solidColor: o.powder }),
		bun: burner('bunsen', 110, 420, { flame: 0.8, air: true }),
		expT: text(330, 110, o.name, { size: 19 }),
		expH: text(330, 145, 'heated strongly', { size: 16, tone: 'muted', bold: false }),
		res: text(330, 200, o.result, { size: 20, tone: o.ok ? 'result' : 'error' }),
		why: text(330, 235, o.ok ? 'the metal is below carbon' : 'aluminium is above carbon', {
			size: 16,
			bold: false
		}),
		...ladder(true, { [o.idx]: o.ok ? 'blue' : 'error' })
	};
	if (o.eq) entities.eq = text(330, 300, o.eq, { size: 21 });
	return { scene: { entities }, metrics: o.metrics };
}

// ── Step 6: electrolysis and the three methods ──────────────────────────────
function brackets(): Entities {
	const b = (id: string, from: number, to: number, lines: string[], tone: Tone): Entities => {
		const y0 = slotY(from) - 10;
		const y1 = slotY(to) + 10;
		const out: Entities = {
			[`${id}B`]: segment(673, y0, 673, y1, { width: 3, tone })
		};
		lines.forEach((l, i) => {
			out[`${id}T${i}`] = text(682, (y0 + y1) / 2 + (i - (lines.length - 1) / 2) * 19, l, {
				size: 14,
				anchor: 'start',
				tone
			});
		});
		return out;
	};
	return {
		...b('e', 0, 4, ['electricity'], 'accent'),
		...b('c', 6, 9, ['heat with', 'carbon'], 'teal'),
		...b('p', 10, 11, ['found', 'pure'], 'result')
	};
}

function cellScene(): Entities {
	return {
		tank: rect(60, 170, 330, 190, { fill: 0.15, width: 3, tone: 'ink' }),
		melt: rect(72, 190, 306, 140, { tone: 'given', fill: 0.45, width: 0 }),
		pool: rect(72, 330, 306, 24, { tone: 'muted', fill: 0.75, width: 0 }),
		a1: rect(110, 120, 50, 140, { tone: 'ink', fill: 0.7, width: 2 }),
		a2: rect(200, 120, 50, 140, { tone: 'ink', fill: 0.7, width: 2 }),
		a3: rect(290, 120, 50, 140, { tone: 'ink', fill: 0.7, width: 2 }),
		plus: text(225, 92, '+ carbon blocks', { size: 17, tone: 'accent' }),
		minus: text(225, 392, '− carbon lining', { size: 17, tone: 'blue' }),
		meltL: text(225, 292, 'molten aluminium oxide', { size: 16 }),
		poolL: text(225, 420, 'aluminium collects at the bottom', { size: 15, tone: 'muted' }),
		...ladder(true, { 4: 'error' }),
		...brackets()
	};
}

// ── Step 7: percentage bar ──────────────────────────────────────────────────
const fmt = (v: number) => (Math.round(v * 10) / 10).toFixed(1);

function percentScene(m: number) {
	const iron = m * FRAC;
	const w = m * 0.68;
	const wi = w * FRAC;
	return {
		scene: {
			entities: {
				work: panel(
					60,
					40,
					680,
					[
						'$\\ce{Fe2O3}$: 2 × 55.8 + 3 × 16.0 = 159.6',
						'iron in it: 2 × 55.8 = 111.6',
						'111.6 ÷ 159.6 = 0.699 = 69.9 %',
						`${m} kg of ore → ${fmt(iron)} kg of iron`
					],
					{ title: 'How much of iron oxide is iron?', size: 18, highlight: 3 }
				),
				barI: rect(60, 300, wi, 50, { tone: 'muted', fill: 0.7, width: 2 }),
				barO: rect(60 + wi, 300, w - wi, 50, { tone: 'error', fill: 0.5, width: 2 }),
				ironL: text(60, 278, `iron ${fmt(iron)} kg (69.9 %)`, { size: 17, anchor: 'start' }),
				oxL: text(60, 380, `oxygen ${fmt(m - iron)} kg (30.1 %)`, {
					size: 17,
					anchor: 'start',
					tone: 'error'
				}),
				loadL: text(740, 420, `load: ${m} kg of iron oxide`, {
					size: 16,
					anchor: 'end',
					tone: 'muted'
				})
			}
		},
		metrics: {
			metal: 'iron',
			found: 'iron oxide',
			method: 'heat with carbon',
			iron: `${fmt(iron)} kg`
		}
	};
}

const lesson: LessonInput = {
	id: 'extracting-metals',
	title: 'Getting metals out of rock',
	summary:
		'Aluminium is the most common metal in the ground, yet people were making iron 3000 years before they could make aluminium. The reactivity series explains why.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['reactivity-series', 'oxidation-and-reduction'],
	metrics: [
		{ key: 'metal', label: 'Metal' },
		{ key: 'found', label: 'Found as' },
		{ key: 'method', label: 'Extracted by' },
		{ key: 'iron', label: 'Iron you get' }
	],
	goals: [
		{
			text: 'Say what an ore is, and why unreactive metals are found pure while reactive ones are locked in compounds',
			step: 2
		},
		{ text: 'Explain how heating with carbon takes oxygen away from a metal oxide', step: 3 },
		{ text: 'Name the metal oxide as reduced and carbon as oxidised', step: 4 },
		{
			text: 'Use carbon’s place in the series to choose carbon or electrolysis for a metal',
			step: 6
		},
		{ text: 'Work out the percentage of iron in iron oxide and the iron in a load of ore', step: 7 }
	],
	steps: [
		{
			short: 'Common but late',
			chapter: 'problem',
			title: 'Why was the most common metal the last one we could make?',
			body: [
				'Aluminium is the most common metal in the Earth’s crust: about 8 % of it. Iron is about 5 %, and gold and copper are only tiny traces.',
				'Yet people were making copper 7000 years ago and iron 3000 years ago. Pure aluminium was first made in 1825, and for 60 years it was <b>more precious than gold</b>. Why was the most common metal the hardest to get?'
			],
			callout: {
				kind: 'concept',
				text: 'The Earth’s crust is the thin rocky outer layer of the planet, the part we can dig into.'
			},
			changes: ['+ table of four metals: how common, when first made', '+ the question'],
			metrics: { metal: '?', found: '?', method: '?', iron: '?' },
			scene: {
				entities: {
					tab: table(
						70,
						70,
						[
							['metal', 'in the Earth’s crust', 'first made pure'],
							['gold', 'a tiny trace', 'over 6000 years ago'],
							['copper', 'a tiny trace', 'about 7000 years ago'],
							['iron', 'about 5 %', 'about 3000 years ago'],
							['aluminium', 'about 8 %', '1825 (cheap after 1886)']
						],
						{ colW: [150, 230, 280], rowH: 46, size: 17, highlightRow: 4 }
					),
					q: text(400, 375, 'Most aluminium, yet made last. Why?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Locked in rock',
			chapter: 'explore',
			title: 'Some metals are found pure; most are locked in compounds',
			body: [
				'Gold is so unreactive that it sits in rock as the pure metal. You only have to dig it out and wash it.',
				'Iron and aluminium react with oxygen, so in the ground they are joined to it as <b>oxides</b>. A rock with enough of a metal compound to be worth mining is called an <b>ore</b>. Switch between the three rocks and see where each metal sits on the ladder.'
			],
			callout: {
				kind: 'insight',
				text: 'The higher a metal is in the series, the more tightly it holds on to the oxygen, and the harder it is to pull away.'
			},
			changes: [
				'− table',
				'+ a rock sample and the reactivity ladder',
				'+ switch: gold, haematite, bauxite'
			],
			metrics: rockScene('gold').metrics,
			interact: {
				kind: 'toggle',
				key: 'rock',
				label: 'Rock',
				value: 'gold',
				options: [
					{ value: 'gold', label: 'Gold' },
					{ value: 'haem', label: 'Haematite' },
					{ value: 'baux', label: 'Bauxite' }
				]
			},
			scene: rockScene('gold').scene,
			live: (v) => {
				const k = String(v.rock);
				return rockScene(k === 'haem' || k === 'baux' ? k : 'gold');
			}
		},
		{
			short: 'Pull off the oxygen',
			chapter: 'predict',
			title: 'How do you get iron out of iron oxide?',
			body: [
				'In iron ore, iron atoms are joined to oxygen atoms. To get iron, you must take the oxygen away. What could do that?'
			],
			revealBody: [
				'Heat the ore with <b>carbon</b> (charcoal or coke). Carbon pulls the oxygen off the iron and leaves as carbon dioxide gas. What is left behind is iron metal.',
				'This is what the first iron makers did in charcoal fires 3000 years ago, and what a blast furnace does today, at well over 1000 °C.'
			],
			callout: {
				kind: 'warn',
				text: 'Heating iron ore on its own does not give iron: melt it and you get molten iron oxide. The oxygen is bonded to the iron, so something has to pull it away.'
			},
			changes: [
				'+ iron oxide as particles',
				'+ carbon atoms and heat',
				'~ (after you answer) the oxygen moves to the carbon; iron is left'
			],
			metrics: { metal: 'iron', found: 'iron oxide', method: '?', iron: '?' },
			predict: {
				question: 'What takes the oxygen away from iron oxide?',
				choices: [
					{
						text: 'Heating it very strongly on its own',
						hint: 'Heat alone only melts it. Molten iron oxide is still iron oxide.'
					},
					{ text: 'Heating it with carbon', correct: true },
					{
						text: 'Dissolving it in water',
						hint: 'Iron oxide doesn’t dissolve in water: rust doesn’t wash off a bike.'
					},
					{
						text: 'Crushing it into a fine powder',
						hint: 'Crushing makes smaller pieces of iron oxide, not iron.'
					}
				]
			},
			scene: { entities: oxideScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: oxideScene(true) },
							metrics: { metal: 'iron', found: 'iron oxide', method: 'heat with carbon', iron: '?' }
						}
					: {}
		},
		{
			short: 'Reduced and oxidised',
			chapter: 'insight',
			title: 'The oxide is reduced; the carbon is oxidised',
			body: [
				'Look at what happens to each substance. The iron oxide <b>loses oxygen</b>: chemists say it is <b>reduced</b>. The carbon <b>gains oxygen</b>: it is <b>oxidised</b>.',
				'One can’t happen without the other, because the oxygen has to go somewhere. That is why it is called a <b>redox</b> reaction: reduction and oxidation together.'
			],
			callout: {
				kind: 'warn',
				text: '“Reduced” doesn’t mean made smaller. Here it means oxygen has been taken away. Getting a metal from its oxide is always a reduction.'
			},
			changes: [
				'− particles',
				'+ the equation',
				'+ what happens to each side: reduced and oxidised'
			],
			metrics: { metal: 'iron', found: 'iron oxide', method: 'reduction with carbon', iron: '?' },
			scene: {
				entities: {
					eq: text(400, 90, '$\\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$', { size: 30 }),
					red: panel(60, 160, 320, ['loses oxygen', 'is reduced'], {
						title: 'iron oxide → iron',
						size: 20,
						highlight: 1
					}),
					ox: panel(420, 160, 320, ['gains oxygen', 'is oxidised'], {
						title: 'carbon → carbon dioxide',
						size: 20,
						highlight: 1
					}),
					both: text(400, 350, 'Both happen together: a redox reaction', {
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Carbon’s place',
			chapter: 'derive',
			title: 'Carbon only beats metals below it',
			body: [
				'Taking oxygen from a metal oxide is a contest, like displacement. Carbon wins only against a metal that holds oxygen less tightly than carbon does. So chemists put <b>carbon in the series</b>, between aluminium and zinc.',
				'Switch between the three oxides. Carbon takes the oxygen from copper oxide and iron oxide, which are below it, but it <b>can’t</b> take it from aluminium oxide.'
			],
			callout: {
				kind: 'insight',
				text: 'Below carbon: heat with carbon. Above carbon: carbon is not strong enough.'
			},
			changes: [
				'− the panels',
				'+ carbon slides into the ladder',
				'+ switch: three oxides heated with carbon'
			],
			metrics: heatScene('cu').metrics,
			interact: {
				kind: 'toggle',
				key: 'ox',
				label: 'Oxide',
				value: 'cu',
				options: [
					{ value: 'cu', label: 'Copper oxide' },
					{ value: 'fe', label: 'Iron oxide' },
					{ value: 'al', label: 'Aluminium oxide' }
				]
			},
			scene: heatScene('cu').scene,
			live: (v) => {
				const k = String(v.ox);
				return heatScene(k === 'fe' || k === 'al' ? k : 'cu');
			}
		},
		{
			short: 'Too reactive for carbon',
			chapter: 'insight',
			title: 'Aluminium needs electricity',
			body: [
				'Aluminium is above carbon, so no furnace can free it. Instead, aluminium oxide is melted and a huge electric current is passed through it. This is <b>electrolysis</b>: splitting a compound with electricity. Aluminium metal collects at the bottom.',
				'A cheap way to do this was only found in 1886, which is why aluminium was so precious before then. The same goes for sodium, magnesium and the other metals at the top.'
			],
			callout: {
				kind: 'concept',
				text: 'A metal’s place in the series picks the method: electricity for the top, carbon for the middle, and a spade for the bottom.'
			},
			changes: [
				'− tube and burner',
				'+ electrolysis cell for aluminium',
				'+ the ladder split into three methods'
			],
			metrics: { metal: 'aluminium', found: 'aluminium oxide', method: 'electrolysis', iron: '?' },
			scene: { entities: cellScene() }
		},
		{
			short: 'How much iron?',
			chapter: 'technique',
			title: 'Iron oxide is 69.9 % iron',
			body: [
				'How much iron can you get from iron ore? Use the masses from the periodic table: iron 55.8, oxygen 16.0. One unit of $\\ce{Fe2O3}$ has a mass of 159.6, and 111.6 of that is iron.',
				'So <b>69.9 %</b> of iron oxide is iron, whatever the amount. Slide the load of ore and watch the iron part of the bar grow in step.'
			],
			callout: {
				kind: 'tip',
				text: 'To find a percentage of a mass, multiply by the percentage and divide by 100: 69.9 % of 500 kg is 500 × 69.9 ÷ 100 = 349.5 kg (349.6 kg if you keep every digit of 69.92 %).'
			},
			changes: [
				'− cell and ladder',
				'+ percentage working',
				'+ bar for the load of ore, split into iron and oxygen',
				'+ slider for the load'
			],
			metrics: percentScene(500).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'load', label: 'Iron oxide (kg)', min: 100, max: 1000, step: 100, value: 500 }
				]
			},
			scene: percentScene(500).scene,
			live: (v) => percentScene(Number(v.load))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>ore</b> is rock with enough of a metal compound to be worth mining. Very unreactive metals, like gold, are found pure.</li><li>Getting a metal from its oxide means taking the oxygen away: the oxide is <b>reduced</b>.</li><li>Metals below carbon in the series are extracted by heating the oxide with carbon: $\\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$.</li><li>Metals above carbon, like aluminium, need <b>electrolysis</b>, which is why they were made so late.</li><li>Iron oxide is 69.9 % iron by mass.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: iron is easy to make but slowly turns back into iron oxide. That is rusting, and you will see how to stop it.'
			},
			changes: ['− bar and working', '+ the summary panel'],
			metrics: {
				metal: 'all',
				found: 'pure or in ores',
				method: 'carbon or electrolysis',
				iron: '69.9 % of the ore'
			},
			scene: {
				entities: {
					sum: panel(
						40,
						90,
						420,
						[
							'Ore: rock with a metal compound',
							'Below carbon: heat with carbon',
							'Above carbon: electrolysis',
							'Losing oxygen = reduction'
						],
						{ title: 'Getting metals out', size: 18 }
					),
					...ladder(true),
					...brackets()
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which metal can be extracted by heating its oxide with carbon?',
			choices: [
				{ text: 'Aluminium' },
				{ text: 'Zinc', correct: true },
				{ text: 'Magnesium' },
				{ text: 'Sodium' }
			],
			explain:
				'Carbon only takes oxygen from metals below it in the series. Zinc is below carbon; the other three are above it and need electrolysis.'
		},
		{
			kind: 'number',
			question:
				'Iron oxide is 69.9 % iron by mass. How much iron can be made from 200 kg of iron oxide? Give your answer to 1 decimal place.',
			answer: 139.8,
			tolerance: 0.1,
			unit: 'kg',
			explain: '$200 \\times 0.699 = 139.8$ kg. The rest is oxygen, taken away by the carbon.'
		}
	]
};

export default lesson;
