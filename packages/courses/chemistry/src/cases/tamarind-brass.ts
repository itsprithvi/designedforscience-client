import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/tamarind-brass.md
 * No kit entity for a lamp or a pot: the brass lamp (a kuthu vilakku) is a
 * polygon base, a rect stem and a half-ellipse polygon bowl in tone `given`,
 * with a brown (`accent`) copy on top whose `alpha` is the dull layer. The
 * close-up is a brass slab (rect) with six copper oxide counters (o0…o5) on
 * it; each one that reacts slides up into the pulp as a Cu²⁺ ion, and a
 * water counter (w0…w5) appears above it. The tamarind lump is a polygon.
 *
 * Model: 6 units of copper oxide; each needs 2 H⁺: CuO + 2H⁺ → Cu²⁺ + H₂O
 * (Cu 1 = 1, O 1 = 1, H 2 = 2, charge 2+ = 2+). 12 H⁺ clear the layer;
 * more is extra acid left on the bare brass. With tartaric acid (C4H6O6,
 * gives 2 H⁺): CuO + C4H6O6 → CuC4H4O6 + H2O (Cu 1, C 4, H 6, O 7 on each
 * side). Brass is copper and zinc; the dull layer is mostly copper oxide.
 */

type Entities = Record<string, Entity>;

const UNITS = 6;

// ── The lamp ────────────────────────────────────────────────────────────────
function halfEllipse(cx: number, cy: number, rx: number, ry: number, n = 12): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const a = (Math.PI * i) / n;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

/** A brass lamp centred at cx, base at y 360; `dull` 0–1 is the brown layer. */
function lamp(id: string, cx: number, dull: number, s = 1): Entities {
	const Y = (v: number) => 360 - (360 - v) * s;
	const parts = {
		base: polygon(
			[cx - 70 * s, Y(360), cx + 70 * s, Y(360), cx + 40 * s, Y(330), cx - 40 * s, Y(330)],
			{}
		),
		stem: rect(cx - 10 * s, Y(200), 20 * s, Y(330) - Y(200), {}),
		bowl: polygon(halfEllipse(cx, Y(170), 80 * s, 40 * s), {}),
		lip: rect(cx - 84 * s, Y(162), 168 * s, 10 * s, {})
	};
	const out: Entities = {};
	for (const [k, e] of Object.entries(parts)) {
		out[`${id}${k}`] = { ...e, tone: 'given', fill: 0.75, width: 2 };
		out[`${id}${k}D`] = { ...e, tone: 'accent', fill: 0.9, width: 0, alpha: dull };
	}
	return out;
}

/** A lump of tamarind pulp. */
const tamarind = (id: string, x: number, y: number): Entities => ({
	[id]: polygon(
		[
			x - 40,
			y,
			x - 28,
			y - 22,
			x,
			y - 28,
			x + 30,
			y - 20,
			x + 42,
			y + 2,
			x + 24,
			y + 22,
			x - 22,
			y + 20
		],
		{ tone: 'accent', fill: 0.85, width: 2 }
	)
});

// ── Step 1 ──────────────────────────────────────────────────────────────────
function question(): Entities {
	return {
		...lamp('a', 170, 0.8),
		...lamp('b', 630, 0),
		...tamarind('tam', 400, 175),
		arrow: segment(310, 230, 490, 230, { arrow: 'end', width: 3, tone: 'accent' }),
		arrowL: text(400, 265, 'rub with tamarind', { size: 17 }),
		aL: text(170, 395, 'dull and brown', { size: 17 }),
		bL: text(630, 395, 'shiny again', { size: 17, tone: 'result' }),
		q: text(400, 50, 'What does the tamarind take off?', { size: 22, tone: 'unknown' })
	};
}

// ── The close-up: brass, its oxide layer and the pulp ───────────────────────
const OX = (i: number) => 95 + 66 * i;

/** Key to the balls in the close-up. */
function legend(): Entities {
	const rows: [Tone, string][] = [
		['accent', 'copper oxide, $\\ce{CuO}$'],
		['blue', 'copper ion, $\\ce{Cu^2+}$'],
		['teal', 'water, $\\ce{H2O}$'],
		['error', 'hydrogen ion, $\\ce{H+}$']
	];
	const out: Entities = {};
	rows.forEach(([tone, name], i) => {
		out[`k${i}`] = counter(510, 290 + 28 * i, { r: 9, tone });
		out[`k${i}L`] = text(528, 290 + 28 * i, name, {
			size: 15,
			anchor: 'start',
			bold: false,
			w: 240
		});
	});
	return out;
}

function surface(h: number) {
	const used = Math.min(UNITS, Math.floor(h / 2));
	const extra = Math.max(0, h - 2 * UNITS);
	const out: Entities = {
		pulp: rect(60, 80, 400, 250, { tone: 'accent', fill: 0.12, width: 0 }),
		pulpL: text(260, 60, 'tamarind pulp (watery acid)', { size: 16, tone: 'accent' }),
		slab: rect(60, 330, 400, 50, { tone: 'given', fill: 0.75, width: 2 }),
		slabL: text(260, 405, 'brass: copper and zinc', { size: 16 })
	};
	for (let i = 0; i < UNITS; i++) {
		const gone = i < used;
		out[`o${i}`] = counter(OX(i), gone ? 230 : 308, { r: 20, tone: gone ? 'blue' : 'accent' });
		if (gone) out[`w${i}`] = counter(OX(i), 160, { r: 20, tone: 'teal' });
	}
	for (let j = 0; j < extra; j++)
		out[`x${j}`] = counter(120 + 90 * j, 110, { r: 14, tone: 'error' });
	const last =
		extra > 0
			? `Extra acid: ${extra} $\\ce{H+}$`
			: used === UNITS
				? 'Layer gone: shiny brass'
				: 'Layer still dull';
	return {
		scene: {
			entities: {
				...out,
				facts: panel(
					490,
					80,
					290,
					[
						`$\\ce{H+}$ added: ${h}`,
						`Copper oxide left: ${UNITS - used} of ${UNITS}`,
						`Made: ${used} $\\ce{Cu^2+}$ + ${used} $\\ce{H2O}$`,
						last
					],
					{ title: 'On the surface', size: 17, highlight: 3 }
				),
				...legend(),
				key: text(635, 410, 'Each ball stands for billions.', { size: 15, bold: false, w: 290 })
			}
		},
		metrics: {
			cuo: `${UNITS - used} of ${UNITS}`,
			hplus: h,
			extra: extra > 0 ? `${extra} H⁺` : 'none'
		}
	};
}

// ── Step 2: what the dull layer is ──────────────────────────────────────────
function layer(): Entities {
	const out: Entities = {
		slab: rect(60, 330, 400, 50, { tone: 'given', fill: 0.75, width: 2 }),
		slabL: text(260, 405, 'brass: copper and zinc', { size: 16 }),
		oxL: text(260, 255, 'dull layer: copper oxide', { size: 17, tone: 'accent' }),
		airL: text(260, 60, 'oxygen in the air', { size: 16, tone: 'error' }),
		eq: text(620, 250, '$\\ce{2Cu + O2 -> 2CuO}$', { size: 22, w: 300 }),
		eqL: text(620, 290, 'copper + oxygen → copper oxide', { size: 16, bold: false, w: 300 }),
		base: text(620, 360, 'A metal oxide is a base.', { size: 18, tone: 'blue', w: 300 })
	};
	for (let i = 0; i < UNITS; i++) out[`o${i}`] = counter(OX(i), 308, { r: 20, tone: 'accent' });
	[110, 230, 350].forEach((x, i) => {
		out[`m${i}a`] = counter(x - 13, 120, { r: 13, tone: 'error', text: 'O' });
		out[`m${i}b`] = counter(x + 13, 120, { r: 13, tone: 'error', text: 'O' });
		out[`m${i}v`] = segment(x, 145, x, 205, {
			arrow: 'end',
			width: 2,
			tone: 'error',
			dashed: true
		});
	});
	return out;
}

// ── Step 3: why does it work? ───────────────────────────────────────────────
function why(revealed: boolean): Entities {
	const out: Entities = {
		...lamp('a', 200, revealed ? 0 : 0.8),
		...tamarind('tam', 400, 120)
	};
	if (revealed) {
		out.ans = text(600, 235, 'acid + copper oxide (a base)', { size: 18, tone: 'result', w: 320 });
		out.ans2 = text(600, 270, '→ salt + water', { size: 18, tone: 'result', w: 320 });
	} else out.ans = text(590, 250, '?', { size: 64, tone: 'unknown' });
	return out;
}

// ── Step 5: the balanced equation ───────────────────────────────────────────
function equation(): Entities {
	return {
		eq: text(400, 55, '$\\ce{CuO + 2H+ -> Cu^2+ + H2O}$', { size: 26, tone: 'result', w: 500 }),
		tab: table(
			50,
			110,
			[
				['', 'left', 'right'],
				['Cu', '1', '1'],
				['O', '1', '1'],
				['H', '2', '2'],
				['charge', '2+', '2+']
			],
			{ colW: [110, 90, 90], rowH: 40 }
		),
		full: panel(
			400,
			110,
			380,
			[
				'tartaric acid: $\\ce{C4H6O6}$',
				'each molecule gives 2 $\\ce{H+}$',
				'$\\ce{CuO + C4H6O6 -> CuC4H4O6 + H2O}$',
				'base + acid → salt + water'
			],
			{ title: 'With the acid in tamarind', size: 16, highlight: 3 }
		),
		note: text(400, 380, 'The salt, copper tartrate, washes away with the pulp.', {
			size: 18,
			bold: false,
			w: 700
		})
	};
}

// ── Step 6: rinse, and lined pots ───────────────────────────────────────────
function care(): Entities {
	return {
		...lamp('a', 190, 0, 0.85),
		aL: text(190, 395, 'rinse and dry it', { size: 17, tone: 'result' }),
		pot: polygon(halfEllipse(590, 220, 140, 120), { tone: 'given', fill: 0.75, width: 2.5 }),
		lining: polygon(halfEllipse(590, 220, 124, 104), { tone: 'muted', fill: 0.45, width: 1.5 }),
		rim: rect(440, 212, 300, 12, { tone: 'given', fill: 0.85, width: 2 }),
		liningL: text(590, 270, 'tin lining (kalai)', { size: 16 }),
		potL: text(590, 395, 'brass pot for sour food', { size: 17 })
	};
}

const DONE = { cuo: '0 of 6', hplus: 12, extra: 'none' };

const study: CaseStudyInput = {
	category: 'home',
	uses: ['neutralisation', 'acids-and-metals'],
	lesson: {
		id: 'tamarind-brass',
		title: 'How tamarind cleans a brass lamp',
		summary:
			'Rub a dull brown brass lamp with tamarind and it shines gold again. The acid in tamarind neutralises the copper oxide on the surface and leaves the brass alone.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'cuo', label: 'Copper oxide left' },
			{ key: 'hplus', label: 'H⁺ added' },
			{ key: 'extra', label: 'Extra acid' }
		],
		steps: [
			{
				short: 'A dull lamp',
				chapter: 'problem',
				title: 'Why does tamarind make brass shine?',
				body: [
					'A brass lamp that stands for a few months goes dull and brown. Rub it with a lump of soaked tamarind, rinse it, and it shines gold again.',
					'Tamarind is sour, so it holds an acid. What does the acid take off the lamp, and why doesn’t it eat the brass too?'
				],
				callout: {
					kind: 'concept',
					text: 'Brass is an alloy, a mixture of metals: mostly copper with some zinc.'
				},
				changes: ['+ a dull brass lamp', '+ the same lamp after tamarind', '+ the question'],
				metrics: { cuo: '?', hplus: 0, extra: '?' },
				scene: { entities: question() }
			},
			{
				short: 'The dull layer',
				chapter: 'insight',
				title: 'The dull layer is copper oxide',
				body: [
					'Over months, copper atoms on the surface join with oxygen from the air. They make a thin brown-black layer of <b>copper oxide</b>, which hides the gold colour underneath.',
					'Copper oxide is a <b>metal oxide</b>, and metal oxides are <b>bases</b>. That is the clue: a base is something an acid can cancel.'
				],
				callout: {
					kind: 'insight',
					text: 'Real tarnish on brass is mostly copper oxide, with a little zinc oxide and other copper compounds. We draw it as copper oxide.'
				},
				changes: ['− the lamps', '+ close-up of the brass surface', '+ the copper oxide layer'],
				metrics: { cuo: '6 of 6', hplus: 0, extra: '?' },
				scene: { entities: layer() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How does the tamarind clean it?',
				body: [
					'You rub the lamp with tamarind pulp and it comes up shiny. Make a guess before you look closer.'
				],
				revealBody: [
					'<b>It neutralises the copper oxide.</b> The acid reacts with the base on the surface and turns it into a salt and water, which rinse away. The copper underneath doesn’t react with the acid at all.'
				],
				changes: [
					'− the close-up',
					'+ the lamp and the tamarind',
					'~ (after you answer) the answer'
				],
				metrics: { cuo: '6 of 6', hplus: 0, extra: '?' },
				predict: {
					question: 'Why does rubbing with tamarind make the brass shine?',
					choices: [
						{
							text: 'It scrubs the dirt off, like sandpaper',
							hint: 'Soft pulp is a poor scrubber. Rub with a wet cloth alone and the lamp stays dull.'
						},
						{
							text: 'The acid dissolves a thin layer of the brass',
							hint: 'Copper is below hydrogen in the reactivity series, so dilute acid doesn’t react with it.'
						},
						{ text: 'The acid reacts with the copper oxide, a base', correct: true },
						{
							text: 'Tamarind paints a shiny coat on top',
							hint: 'Rinse the lamp and nothing of the tamarind is left. Something was taken off, not added.'
						}
					]
				},
				scene: { entities: why(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: why(true) },
								metrics: { cuo: '0 of 6', hplus: 12, extra: 'none' }
							}
						: {}
			},
			{
				short: 'Add the acid',
				chapter: 'explore',
				title: 'Each copper oxide needs two hydrogen ions',
				body: [
					'Drag the slider to add hydrogen ions, $\\ce{H+}$, from the tamarind. Each copper oxide on the surface takes <b>two</b> of them and becomes a copper ion, $\\ce{Cu^2+}$, and a water molecule. Both drift off into the pulp.',
					'Twelve $\\ce{H+}$ clear all six. Keep adding and the extra acid has no oxide left to react with: it sits on the bare brass.'
				],
				changes: ['− the lamp', '+ the brass surface under the pulp', '+ slider: H⁺ added'],
				metrics: surface(0).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'h', label: 'H⁺ added', min: 0, max: 16, step: 2, value: 0 }]
				},
				scene: surface(0).scene,
				live: (v) => surface(Math.max(0, Math.min(16, Math.round(Number(v.h) / 2) * 2)))
			},
			{
				short: 'The equation',
				chapter: 'derive',
				title: 'Acid + metal oxide → salt + water',
				body: [
					'The change on the surface is $\\ce{CuO + 2H+ -> Cu^2+ + H2O}$. Count it: one copper, one oxygen and two hydrogen on each side, and a charge of 2+ on each side. It balances.',
					'The acid in tamarind is mostly <b>tartaric acid</b>, $\\ce{C4H6O6}$, and each molecule can give two $\\ce{H+}$. Written in full, acid + base gives a <b>salt and water</b>: neutralisation, the same as acid and alkali.'
				],
				callout: {
					kind: 'tip',
					text: 'Lemon juice works too, with citric acid. Any acid you can eat will do, because it is the $\\ce{H+}$ that does the job.'
				},
				changes: [
					'− the slider',
					'+ the equation, counted',
					'+ the full equation with tartaric acid'
				],
				metrics: DONE,
				scene: { entities: equation() }
			},
			{
				short: 'Rinse it off',
				chapter: 'insight',
				title: 'Rinse the acid away when you are done',
				body: [
					'Rinse the lamp well and dry it. Brass is part zinc, and zinc is <b>above hydrogen</b> in the reactivity series, so acid left on the bare metal slowly starts on the zinc.',
					'This is also why brass and copper pots for sour food, like tamarind rasam, are traditionally lined with <b>tin</b> (kalai). Without it, the acid would carry copper into the food, and too much copper makes you ill.'
				],
				callout: {
					kind: 'warn',
					text: 'The acid cleans brass by reacting with the oxide, a base, not by eating the metal. Once the oxide is gone, though, leftover acid has only the metal to work on. Rinse it off.'
				},
				changes: ['− the equations', '+ the clean lamp', '+ a tin-lined brass pot'],
				metrics: DONE,
				scene: { entities: care() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Brass goes dull as its copper joins with oxygen: a layer of <b>copper oxide</b>.</li><li>Copper oxide is a base. The acid in tamarind neutralises it: $\\ce{CuO + 2H+ -> Cu^2+ + H2O}$.</li><li>Copper is below hydrogen, so the acid leaves the copper itself alone.</li><li>Rinse the acid off afterwards: the zinc in brass does react with acid.</li><li>Chemistry used: neutralisation; acids and metals.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Copper roofs and statues turn green for a similar reason: the copper slowly reacts with air and water to make new compounds on its surface.'
				},
				changes: ['− the pot', '+ rules'],
				metrics: DONE,
				scene: {
					entities: {
						...lamp('a', 190, 0),
						rules: panel(
							390,
							100,
							380,
							[
								'dull layer: copper oxide, a base',
								'acid + base → salt + water',
								'$\\ce{CuO + 2H+ -> Cu^2+ + H2O}$'
							],
							{ title: 'Rules', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
