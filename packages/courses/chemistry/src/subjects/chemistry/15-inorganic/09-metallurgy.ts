import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import {
	axes,
	panel,
	plot,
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
 * Storyboard: curriculum/15-inorganic/09-metallurgy.md
 * Ellingham lines per mol O2 (ΔG ≈ ΔH − TΔS, kJ): C→CO −221 − 0.179T; FeO −544 + 0.138T;
 * Al2O3 −1117 + 0.209T; Cu2O −337 + 0.152T. Couples: FeO 323 − 0.317T (zero at 1019 K);
 * Al2O3 896 − 0.388T (zero at 2309 K). 2ZnS + 3O2 → 2ZnO + 2SO2; Fe2O3 + 3CO → 2Fe + 3CO2.
 * The diagram is axes + straight plots; furnace, cell and flow chart are math-2d shapes.
 */

type Entities = Record<string, Entity>;

/** Round half away from zero (so −152.5 → −153). */
const r0 = (v: number) => Math.sign(v) * Math.round(Math.abs(v));
const signed = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');

interface Line {
	h: number;
	s: number;
	tone: Tone;
	label: string;
	at: number;
}
const LINES: Record<string, Line> = {
	cu: { h: -337, s: 0.152, tone: 'muted', label: '$\\ce{Cu2O}$', at: 800 },
	fe: { h: -544, s: 0.138, tone: 'blue', label: '$\\ce{FeO}$', at: 1700 },
	al: { h: -1117, s: 0.209, tone: 'accent', label: '$\\ce{Al2O3}$', at: 800 },
	co: { h: -221, s: -0.179, tone: 'result', label: 'C → CO', at: 1700 }
};
const G = (k: string, T: number) => LINES[k]!.h + LINES[k]!.s * T;

const BIG: Frame = { x: 80, y: 50, w: 420, h: 330, xmin: 400, xmax: 2400, ymin: -1200, ymax: 0 };
const SMALL: Frame = { x: 70, y: 70, w: 300, h: 260, xmin: 400, xmax: 2400, ymin: -1200, ymax: 0 };

function diagram(F: Frame, keys: string[], labels = true): Entities {
	const e: Entities = {
		ax: axes(F, {
			xstep: F.w < 400 ? 800 : 400,
			ystep: 200,
			ylabel: 'ΔG° (kJ/mol O₂)'
		}),
		tK: text(F.x + F.w - 60, F.y - 22, 'temperature (K) →', { size: 14, tone: 'muted' })
	};
	for (const k of keys) {
		const l = LINES[k]!;
		e[`ln${k}`] = plot(F, [400, G(k, 400), 2400, G(k, 2400)], { tone: l.tone, width: 3 });
		if (labels)
			e[`lb${k}`] = text(sx(F, l.at), sy(F, G(k, l.at)) - 16, l.label, {
				size: 15,
				tone: l.tone
			});
	}
	return e;
}

// ── Step 1 ─────────────────────────────────────────────────────────────────
function furnaceAndCell(): Entities {
	return {
		bf: polygon([110, 360, 90, 200, 130, 80, 190, 80, 230, 200, 210, 360], {
			tone: 'given',
			fill: 0.3
		}),
		bfT: text(160, 220, 'coke + ore', { size: 15 }),
		bfL: text(160, 395, 'blast furnace: iron', { size: 16 }),
		cell: rect(300, 230, 180, 130, { tone: 'blue', fill: 0.2 }),
		rod1: rect(342, 180, 16, 110, { tone: 'ink', fill: 0.6 }),
		rod2: rect(422, 180, 16, 110, { tone: 'ink', fill: 0.6 }),
		cellL: text(390, 395, 'electric cell: aluminium', { size: 16 }),
		q: text(650, 200, '?', { size: 56, tone: 'unknown' }),
		q1: text(650, 290, 'Could carbon win aluminium', { size: 16 }),
		q2: text(650, 320, 'if the furnace were hotter?', { size: 16 })
	};
}

// ── Step 2 ─────────────────────────────────────────────────────────────────
function stages(): Entities {
	const names = ['1 concentrate', '2 roast or calcine', '3 reduce', '4 refine'];
	const notes = [
		['froth flotation', 'magnetic separation'],
		['sulfide → oxide', 'carbonate → oxide'],
		['carbon, CO or a metal', 'or electrolysis'],
		['electrolysis', 'zone refining']
	];
	const e: Entities = {};
	names.forEach((n, i) => {
		const x = 22 + i * 195;
		e[`bx${i}`] = rect(x, 110, 170, 80, { tone: 'blue', fill: 0.12 });
		e[`bt${i}`] = text(x + 85, 150, n, { size: 14 });
		e[`n${i}a`] = text(x + 85, 240, notes[i]![0]!, { size: 15, tone: 'muted' });
		e[`n${i}b`] = text(x + 85, 270, notes[i]![1]!, { size: 15, tone: 'muted' });
		if (i < 3) e[`ar${i}`] = segment(x + 172, 150, x + 193, 150, { width: 2.2, arrow: 'end' });
	});
	e.roast = text(400, 345, '$\\ce{2ZnS + 3O2 -> 2ZnO + 2SO2}$ (roasting)', { size: 18 });
	e.calc = text(400, 390, '$\\ce{ZnCO3 -> ZnO + CO2}$ (calcining)', { size: 18 });
	return e;
}

// ── Steps 3–6: Ellingham diagram ───────────────────────────────────────────
function predictScene(revealed: boolean): Entities {
	const e: Entities = {
		...diagram(BIG, revealed ? ['fe', 'co'] : ['fe']),
		pn: panel(
			530,
			60,
			250,
			revealed
				? ['$\\ce{FeO}$ line: rises', 'C → CO line: falls', 'cross near 1000 K']
				: ['$\\ce{FeO}$ line: rises', 'C → CO line: ?'],
			{ size: 17 }
		)
	};
	if (!revealed)
		e.q = text(sx(BIG, 400) + 24, sy(BIG, G('co', 400)), '?', { size: 30, tone: 'unknown' });
	return e;
}

const SLOPES = [
	'$\\Delta G = \\Delta H - T\\Delta S$',
	'slope $= -\\Delta S$',
	'$\\ce{2C + O2 -> 2CO}$',
	'gas 1 → 2: $\\Delta S = +179$ J/K',
	'so the line falls',
	'$\\ce{2Fe + O2 -> 2FeO}$',
	'gas 1 → 0: $\\Delta S = -138$ J/K',
	'so the line rises'
];

function heatScene(Tin: number) {
	const T = Math.max(500, Math.min(2400, Math.round(Tin / 100) * 100));
	const fe = r0(323 - 0.317 * T);
	const al = r0(896 - 0.388 * T);
	return {
		scene: {
			entities: {
				...diagram(BIG, ['cu', 'fe', 'al', 'co']),
				tl: segment(sx(BIG, T), BIG.y, sx(BIG, T), BIG.y + BIG.h, {
					width: 2,
					dashed: true,
					tone: 'ink'
				}),
				pn: panel(
					530,
					60,
					250,
					[
						`at ${T} K:`,
						`C + FeO: ΔG = ${signed(fe)} kJ`,
						fe < 0 ? 'carbon works' : 'carbon fails',
						`C + Al₂O₃: ΔG = ${signed(al)} kJ`,
						al < 0 ? 'carbon works' : 'carbon fails'
					],
					{ size: 16 }
				)
			}
		},
		metrics: { T: `${T} K`, dg: `${signed(fe)} kJ`, ok: fe < 0 ? 'yes' : 'no', met: 'iron' }
	};
}

function crossScene(revealed: boolean): Entities {
	const cx = sx(BIG, 1019);
	const cy = sy(BIG, G('fe', 1019));
	const e: Entities = {
		...diagram(BIG, ['fe', 'co']),
		pn: panel(
			530,
			60,
			250,
			[
				'$\\ce{2FeO + 2C -> 2Fe + 2CO}$',
				'$\\Delta H = +323$ kJ',
				'$\\Delta S = +317$ J/K',
				'$\\Delta G = 0$ at $T = \\tfrac{\\Delta H}{\\Delta S}$',
				revealed ? '$T = \\tfrac{323\\,000}{317} = 1019$ K' : '$T = \\ ?$ K'
			],
			{ size: 16, ...(revealed ? { highlight: 4 } : {}) }
		)
	};
	if (revealed) {
		e.cross = plot(BIG, [1019, G('fe', 1019)], { dots: [1019, G('fe', 1019)], tone: 'ink' });
		e.crossL = text(cx, cy + 28, '1019 K', { size: 16 });
	} else e.crossQ = text(cx, cy + 30, '?', { size: 28, tone: 'unknown' });
	return e;
}

// ── Step 7 ─────────────────────────────────────────────────────────────────
function refining(): Entities {
	return {
		bk: glass('beaker', 220, 400, {
			w: 300,
			h: 240,
			fill: 0.75,
			liquid: '#8ec5ea',
			liquidAlpha: 0.5
		}),
		an: rect(110, 140, 34, 240, { tone: 'given', fill: 0.75 }),
		ca: rect(300, 140, 12, 240, { tone: 'accent', fill: 0.75 }),
		mud: rect(98, 382, 58, 10, { tone: 'muted', fill: 0.7 }),
		w1: polygon([127, 140, 127, 110, 195, 110], { open: true, fill: 0, tone: 'ink', width: 2 }),
		w2: polygon([306, 140, 306, 110, 245, 110], { open: true, fill: 0, tone: 'ink', width: 2 }),
		dc: rect(195, 98, 50, 24, { tone: 'ink', fill: 0.15 }),
		dcL: text(220, 72, 'DC supply', { size: 15 }),
		plus: text(110, 100, '+', { size: 20 }),
		minus: text(325, 100, '−', { size: 20 }),
		ionA: segment(160, 270, 285, 270, { width: 2.2, arrow: 'end', tone: 'blue' }),
		ionL: text(222, 248, '$\\ce{Cu^2+}$', { size: 17, tone: 'blue' }),
		anL: text(130, 425, 'anode: impure Cu', { size: 15 }),
		caL: text(320, 425, 'cathode: pure Cu', { size: 15 }),
		pn: panel(
			420,
			60,
			355,
			[
				'anode: $\\ce{Cu -> Cu^2+ + 2e-}$',
				'cathode: $\\ce{Cu^2+ + 2e- -> Cu}$',
				'anode mud: Ag, Au (valuable)',
				'zone refining: Si, Ge for chips',
				'van Arkel: Zr, Ti via iodides',
				'Mond: Ni via $\\ce{Ni(CO)4}$'
			],
			{ size: 16 }
		)
	};
}

const RULES = [
	'concentrate, roast, reduce, refine',
	'$\\Delta G = \\Delta H - T\\Delta S$; slope $= -\\Delta S$',
	'lower line holds oxygen more firmly',
	'C → CO falls: carbon improves when hot',
	'feasible above $T = \\Delta H / \\Delta S$',
	'refining: electrolysis, zone, Mond'
];

const lesson: LessonInput = {
	id: 'metallurgy',
	title: 'Metallurgy: ores, Ellingham and refining',
	summary:
		'Carbon pulls iron out of its ore, but not aluminium. One graph of Gibbs energy against temperature predicts which reducing agent works, and above what temperature.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['extracting-metals', 'gibbs-free-energy'],
	metrics: [
		{ key: 'T', label: 'Temperature' },
		{ key: 'dg', label: 'ΔG (C + FeO)' },
		{ key: 'ok', label: 'Carbon works?' },
		{ key: 'met', label: 'Metal' }
	],
	goals: [
		{ text: 'Describe the four stages: concentrate, roast or calcine, reduce, refine', step: 2 },
		{ text: 'Read an Ellingham diagram: a lower line holds its oxygen more firmly', step: 3 },
		{
			text: 'Explain the slopes from $\\Delta G = \\Delta H - T\\Delta S$ and the gas count',
			step: 4
		},
		{
			text: 'Use the diagram to decide whether carbon can reduce an oxide at a given temperature',
			step: 5
		},
		{ text: 'Calculate the temperature above which a reduction becomes feasible', step: 6 },
		{ text: 'Describe electrolytic refining of copper and name other refining methods', step: 7 }
	],
	steps: [
		{
			short: 'Coke or electricity?',
			chapter: 'problem',
			title: 'Carbon for iron, but not for aluminium?',
			body: [
				'In a blast furnace, coke (carbon) takes the oxygen out of iron ore at well over 1000 °C. For aluminium, carbon is useless at furnace temperatures: aluminium oxide is split with huge amounts of electricity instead.',
				'Would carbon work for aluminium if the furnace were hotter still? <b>Can you predict which reducing agent works, and above what temperature?</b>'
			],
			callout: {
				kind: 'concept',
				text: '<b>Metallurgy</b> is the science of getting metals out of ores and purifying them. Real furnaces and cells run only in industrial plants, with heavy safety equipment.'
			},
			changes: ['+ blast furnace', '+ aluminium cell'],
			metrics: { T: '?', dg: '?', ok: '?', met: 'iron and aluminium' },
			scene: { entities: furnaceAndCell() }
		},
		{
			short: 'Ore to metal',
			chapter: 'technique',
			title: 'Four stages from rock to metal',
			body: [
				'An <b>ore</b> is rock with enough metal to be worth mining. First it is <b>concentrated</b>: in froth flotation, powdered sulfide ore is stirred with water, pine oil and air; the ore sticks to the froth and the sand sinks.',
				'Sulfide ores are <b>roasted</b> in air and carbonates are <b>calcined</b> (heated), both giving an oxide. The oxide is then <b>reduced</b> to the metal, and finally the metal is <b>refined</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Roasting releases sulfur dioxide. Modern smelters capture it and turn it into sulfuric acid instead of letting it escape.'
			},
			changes: ['− furnace and cell', '+ four stages', '+ roasting and calcining equations'],
			metrics: { T: '?', dg: '?', ok: '?', met: 'zinc' },
			scene: { entities: stages() }
		},
		{
			short: 'Hotter carbon?',
			chapter: 'predict',
			title: 'Which way does carbon’s line go?',
			body: [
				'This graph shows ΔG°, the Gibbs energy change, for making an oxide from one mole of oxygen. The more negative ΔG°, the more firmly the element holds its oxygen. Iron’s line <b>rises</b> as it gets hotter.',
				'Now the line for carbon burning to carbon monoxide. As the temperature rises, which way does it go?'
			],
			revealBody: [
				'<b>Down.</b> Making carbon monoxide gets more favourable as it gets hotter. Above about 1000 K the carbon line drops below iron’s: carbon now holds oxygen more firmly than iron does, so it can pull oxygen out of iron oxide.'
			],
			callout: {
				kind: 'insight',
				text: 'A graph like this, with a line for each oxide, is an <b>Ellingham diagram</b>, after Harold Ellingham, who drew the first one in 1944. Lower on the diagram means a more stable oxide.'
			},
			changes: [
				'− the stages',
				'+ ΔG° axes with the iron oxide line',
				'~ (after you answer) the carbon line'
			],
			metrics: { T: '400–2400 K', dg: '?', ok: '?', met: 'iron' },
			predict: {
				question: 'As it gets hotter, the line for $\\ce{2C + O2 -> 2CO}$…',
				choices: [
					{
						text: 'goes up, like iron’s: heat makes every oxide less stable',
						hint: 'Count the gas: $\\ce{2C + O2 -> 2CO}$ turns one mole of gas into two. What does that do to the entropy?'
					},
					{ text: 'goes down', correct: true },
					{
						text: 'stays flat: ΔH hardly changes with temperature',
						hint: 'ΔH barely changes, but $\\Delta G = \\Delta H - T\\Delta S$ has a T in it, and here ΔS is large.'
					}
				]
			},
			scene: { entities: predictScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: predictScene(true) },
							metrics: { T: '400–2400 K', dg: '?', ok: 'above ~1000 K', met: 'iron' }
						}
					: {}
		},
		{
			short: 'Reading the slopes',
			chapter: 'derive',
			title: 'The slope is set by the gas',
			body: [
				'Gibbs energy is $\\Delta G = \\Delta H - T\\Delta S$. Plotted against temperature T, that is a straight line with slope $-\\Delta S$. So the slope shows the entropy change, which is mostly about the gas.',
				'Making a metal oxide uses up oxygen gas, so ΔS is negative and the line rises. Burning carbon to CO turns one mole of gas into two: ΔS is positive, so the line falls.'
			],
			callout: {
				kind: 'warn',
				text: 'An Ellingham diagram tells you whether a reduction is <b>possible</b>, not how fast it goes. A reaction with a negative ΔG can still be too slow without heat.'
			},
			changes: ['~ the panel explains the slopes'],
			metrics: { T: '400–2400 K', dg: '?', ok: 'above ~1000 K', met: 'iron' },
			scene: {
				entities: {
					...diagram(BIG, ['fe', 'co']),
					pn: panel(530, 50, 250, SLOPES, { size: 15 })
				}
			}
		},
		{
			short: 'Turn up the heat',
			chapter: 'explore',
			title: 'Slide the furnace temperature',
			body: [
				'Drag the temperature. Where the carbon line lies <b>below</b> a metal’s line, carbon holds oxygen more tightly, so it can reduce that metal’s oxide. The ΔG of the reduction is the gap between the two lines.',
				'Copper oxide gives way at any furnace temperature, and iron oxide above about 1000 K. Aluminium oxide holds out until about 2300 K: far too hot to be practical.'
			],
			callout: {
				kind: 'insight',
				text: 'In a real blast furnace much of the reducing is done by carbon monoxide: $\\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$. Aluminium is made by electrolysis of alumina dissolved in molten cryolite, below 1000 °C.'
			},
			changes: [
				'− the slope panel',
				'+ copper and aluminium oxide lines',
				'+ temperature line and readout',
				'+ temperature slider'
			],
			metrics: heatScene(1500).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Temperature (K)', min: 500, max: 2400, step: 100, value: 1500 }
				]
			},
			scene: heatScene(1500).scene,
			live: (v) => heatScene(Number(v.t))
		},
		{
			short: 'Find the crossover',
			chapter: 'technique',
			title: 'Exactly where the lines cross',
			body: [
				'Subtract iron’s line from carbon’s and you get the reduction itself: $\\ce{2FeO + 2C -> 2Fe + 2CO}$, with $\\Delta H = +323$ kJ and $\\Delta S = +317$ J/K, per mole of oxygen moved.',
				'It becomes possible when ΔG reaches zero: $0 = \\Delta H - T\\Delta S$, so $T = \\Delta H / \\Delta S$. Turn kJ into J first. Above what temperature, in K, can carbon reduce iron(II) oxide?'
			],
			revealBody: [
				'$T = 323\\,000 \\div 317 =$ <b>1019 K</b>, about 746 °C. Real furnaces run far hotter, so the reaction is fast as well as possible.'
			],
			callout: {
				kind: 'tip',
				text: 'Where two lines cross, ΔG for the reduction is zero. Reading the crossing off the graph gives the same temperature without the sum.'
			},
			changes: [
				'− copper and aluminium lines',
				'+ reduction data',
				'~ (after you answer) the crossing at 1019 K'
			],
			metrics: { T: '?', dg: '0 at the crossing', ok: '?', met: 'iron' },
			interact: {
				kind: 'input',
				prompt: 'Carbon reduces FeO above … K',
				answer: 1019,
				tolerance: 10,
				hints: [
					{
						values: [1.02, 1.019, 1],
						text: 'That divides kJ by J/K. Turn 323 kJ into 323 000 J first.'
					},
					{ values: [746], text: 'That is in °C. The formula gives kelvin directly: keep 1019.' }
				],
				otherHint: 'Use $T = \\Delta H \\div \\Delta S = 323\\,000 \\div 317$.'
			},
			scene: { entities: crossScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: crossScene(true) },
							metrics: { T: '1019 K', dg: '0 at the crossing', ok: 'above 1019 K', met: 'iron' }
						}
					: {}
		},
		{
			short: 'Refining copper',
			chapter: 'insight',
			title: 'Copper pure enough for wires',
			body: [
				'Copper for electric wires must be 99.99 % pure. In <b>electrolytic refining</b>, a slab of impure copper is the anode and a thin sheet of pure copper the cathode, in copper sulfate solution. Copper dissolves from the anode and plates onto the cathode.',
				'Silver and gold in the slab don’t dissolve; they fall as <b>anode mud</b>, which is worth recovering. Other metals need other tricks, listed on the card.'
			],
			callout: {
				kind: 'concept',
				text: 'In zone refining, a heater moves slowly along a rod of silicon. Impurities prefer to stay in the molten zone, so they are swept to one end, leaving silicon pure enough for computer chips.'
			},
			changes: ['− the graph and panel', '+ copper refining cell', '+ refining methods'],
			metrics: { T: '—', dg: '—', ok: '—', met: 'copper' },
			scene: { entities: refining() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>From ore to metal: <b>concentrate</b> (froth flotation), <b>roast</b> or <b>calcine</b> to an oxide, <b>reduce</b>, <b>refine</b>.</li><li>An <b>Ellingham diagram</b> plots ΔG° for forming each oxide against T; a lower line holds oxygen more firmly.</li><li>Slope = −ΔS: oxide lines rise (gas used up); the C → CO line falls (gas made), so carbon improves as it gets hotter.</li><li>Carbon reduces FeO above $T = \\Delta H/\\Delta S = 1019$ K; $\\ce{Al2O3}$ only above about 2300 K, so aluminium needs electrolysis.</li><li>Electrolytic refining moves copper from an impure anode to a pure cathode, leaving silver and gold in the anode mud.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: organic chemistry again, with the carbonyl group of aldehydes and ketones.'
			},
			changes: ['− the cell', '+ small Ellingham diagram', '+ rules card'],
			metrics: { T: '1019 K', dg: '0', ok: 'above 1019 K', met: 'iron' },
			scene: {
				entities: {
					...diagram(SMALL, ['cu', 'fe', 'al', 'co'], false),
					rules: panel(420, 60, 355, RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In which order are the stages of getting a metal from a sulfide ore carried out?',
			choices: [
				{ text: 'roast, concentrate, refine, reduce' },
				{ text: 'reduce, roast, concentrate, refine' },
				{ text: 'concentrate, reduce, roast, refine' },
				{ text: 'concentrate, roast, reduce, refine', correct: true }
			],
			explain:
				'First concentrate the ore (froth flotation), roast it to the oxide, reduce the oxide to the metal, then refine the metal.'
		},
		{
			kind: 'number',
			question:
				'Carbon reducing aluminium oxide has $\\Delta H = +896$ kJ and $\\Delta S = +388$ J/K per mole of oxygen moved. Above what temperature is it possible? Round to the nearest kelvin.',
			answer: 2309,
			tolerance: 1,
			unit: 'K',
			explain:
				'$T = \\Delta H / \\Delta S = 896{,}000 \\div 388 \\approx 2309$ K: far too hot for a practical furnace.'
		},
		{
			kind: 'choice',
			question:
				'In the electrolytic refining of copper, where does the impure copper go, and what happens to the silver in it?',
			choices: [
				{ text: 'it is the cathode; silver plates onto it' },
				{ text: 'it is the anode; silver falls as anode mud', correct: true },
				{ text: 'it is the anode; silver dissolves and plates onto the cathode' },
				{ text: 'it is dissolved in the solution; silver floats' }
			],
			explain:
				'Copper dissolves from the impure anode and plates onto the pure cathode. Silver and gold don’t dissolve and collect below the anode.'
		}
	]
};

export default lesson;
