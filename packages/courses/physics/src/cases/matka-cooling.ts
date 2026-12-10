import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/matka-cooling.md
 * No physics kit yet: the matka is a polygon (as in the latent-heat lesson)
 * with a rect rim and a blue polygon of water inside; drops on its outside
 * are small counters and vapour leaving is dashed segments. The thermometer
 * is a rect tube, a counter bulb and a rect column, 10 scene units per °C
 * (25 °C at y 350). The wall close-up (step 2) is rects and counters. Ids
 * stay fixed (pot, rim, water, tTube, tCol…) so the pot slides between steps.
 *
 * Numbers (checked with python3): 1 kg of water at 40 °C; 10 g evaporates.
 * Q = mL = 0.010 × 2 260 000 = 22 600 J; ΔT = 22 600 ÷ (1 × 4200) = 5.38 °C,
 * so 40 → 34.6 °C. Per gram: 2260 J to evaporate vs 4.2 J to warm by 1 °C,
 * 538 times more. Slider: 5 g 2.7 °C, 15 g 8.1 °C, 20 g 10.8 °C (29.2 °C).
 * At room temperature L is about 2 400 000 J/kg (2 406 000 at 40 °C), so
 * 10 g really gives about 5.7 °C.
 */

type Entities = Record<string, Entity>;

const L_BOIL = 2_260_000; // J/kg
const C_WATER = 4200; // J/(kg·°C)
const M_WATER = 1; // kg
const AIR = 40; // °C
const G0 = 10; // grams evaporated

const energy = (g: number) => (g / 1000) * L_BOIL;
const drop = (g: number) => energy(g) / (M_WATER * C_WATER);
const f1 = (x: number) => x.toFixed(1);
/** 22600 → '22 600' (or '22\\,600' for KaTeX). */
const big = (n: number, tex = false) => {
	const r = Math.round(n);
	if (r < 10000) return `${r}`;
	const s = `${Math.floor(r / 1000)}${tex ? '\\,' : ' '}${String(r % 1000).padStart(3, '0')}`;
	return s;
};

// ── The matka ───────────────────────────────────────────────────────────────
/** A matka centred on x = cx, neck top at y = top, scaled by s. */
function matka(cx: number, top: number, s = 1, opts: { glazed?: boolean; id?: string } = {}) {
	const id = opts.id ?? '';
	const P = (pts: number[]) => pts.map((v, i) => (i % 2 === 0 ? cx + v * s : top + v * s));
	const e: Entities = {
		[`${id}pot`]: polygon(
			P([
				-30, 14, 30, 14, 42, 38, 95, 78, 115, 138, 95, 203, 50, 238, -50, 238, -95, 203, -115, 138,
				-95, 78, -42, 38
			]),
			{ tone: opts.glazed ? 'teal' : 'accent', fill: opts.glazed ? 0.6 : 0.4, width: 2.5 }
		),
		[`${id}rim`]: rect(cx - 36 * s, top, 72 * s, 14 * s, {
			tone: opts.glazed ? 'teal' : 'accent',
			fill: 0.6,
			width: 2
		}),
		[`${id}water`]: polygon(
			P([-86, 88, 86, 88, 103, 138, 86, 196, 45, 225, -45, 225, -86, 196, -103, 138]),
			{ tone: 'blue', fill: 0.3, width: 0 }
		)
	};
	if (!opts.glazed) {
		const drops: [number, number][] = [
			[-104, 110],
			[112, 160],
			[-110, 170],
			[96, 214],
			[-70, 232],
			[106, 100]
		];
		drops.forEach(([x, y], i) => {
			e[`${id}d${i}`] = counter(cx + x * s, top + y * s, { r: 5, tone: 'blue' });
		});
	}
	return e;
}

/** Vapour leaving the outside of a matka centred at cx (top at `top`). */
function vapour(cx: number, top: number): Entities {
	const e: Entities = {};
	const outs: [number, number, number, number][] = [
		[-118, 120, -150, 90],
		[-120, 175, -158, 160],
		[120, 145, 158, 118],
		[112, 200, 150, 196]
	];
	outs.forEach(([x0, y0, x1, y1], i) => {
		e[`v${i}`] = segment(cx + x0, top + y0, cx + x1, top + y1, {
			width: 2.5,
			dashed: true,
			tone: 'muted',
			arrow: 'end'
		});
	});
	return e;
}

// ── The thermometer ─────────────────────────────────────────────────────────
const T_Y = (T: number) => 350 - (T - 25) * 10;
const TX = 420;

function thermo(T: number | null, tone: Tone = 'ink'): Entities {
	const top = T_Y(T ?? AIR);
	const e: Entities = {
		tTube: rect(TX - 8, 150, 16, 222, { tone: 'muted', fill: 0.08, width: 1.5 }),
		tBulb: counter(TX, 382, { r: 14, tone: 'error' }),
		tCol: rect(TX - 4, top, 8, 374 - top, { tone: 'error', fill: 0.9, width: 0 }),
		tRead: text(TX, 124, T === null ? '? °C' : `${f1(T)} °C`, {
			size: 20,
			tone: T === null ? 'unknown' : tone
		}),
		tName: text(TX, 92, 'water', { size: 15, tone: 'muted', bold: false })
	};
	[30, 35, 40].forEach((v) => {
		e[`tT${v}`] = segment(TX + 8, T_Y(v), TX + 16, T_Y(v), { width: 2, tone: 'muted' });
		e[`tL${v}`] = text(TX + 20, T_Y(v), `${v}`, { size: 14, anchor: 'start', tone: 'muted' });
	});
	return e;
}

const CX = 200;
const TOP = 136;

const airLabel = (): Entities => ({
	air: text(40, 50, `air: ${AIR} °C`, { size: 18, anchor: 'start', tone: 'error' })
});

function potAndThermo(T: number | null, tone: Tone = 'ink'): Entities {
	return {
		...airLabel(),
		...matka(CX, TOP),
		...vapour(CX, TOP),
		waterL: text(CX, TOP + 160, '1 kg of water', { size: 16 }),
		...thermo(T, tone)
	};
}

// ── Step 2: close-up of the wall ────────────────────────────────────────────
function wall(): Entities {
	const e: Entities = {
		...airLabel(),
		...matka(CX, TOP),
		waterL: text(CX, TOP + 160, '1 kg of water', { size: 16 }),
		zoom: circle(CX + 112, TOP + 138, 26, { dashed: true, tone: 'ink' }),
		zoomLine: segment(CX + 138, TOP + 138, 470, TOP + 138, {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		}),
		inside: rect(480, 130, 100, 230, { tone: 'blue', fill: 0.25, width: 0 }),
		clay: rect(580, 130, 70, 230, { tone: 'accent', fill: 0.45, width: 2 }),
		insideL: text(530, 104, 'water inside', { size: 15, tone: 'muted', bold: false }),
		clayL: text(615, 80, 'clay', { size: 15, tone: 'muted', bold: false }),
		outL: text(715, 104, 'air', { size: 15, tone: 'muted', bold: false }),
		fastL: text(706, 384, 'fast ones escape', { size: 15 }),
		eL: text(530, 384, 'energy from inside', { size: 15, tone: 'error' })
	};
	// Pores: three thin channels of water through the clay.
	[170, 245, 320].forEach((y, i) => {
		e[`pore${i}`] = rect(580, y - 5, 70, 10, { tone: 'blue', fill: 0.6, width: 0 });
	});
	// Water particles inside.
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 3; c++)
			e[`w${r}${c}`] = counter(502 + 28 * c, 160 + 52 * r, { r: 8, tone: 'blue' });
	// Fast particles leaving the outside surface.
	(
		[
			[690, 160, 30],
			[700, 245, -10],
			[688, 318, 20]
		] as [number, number, number][]
	).forEach(([x, y, deg], i) => {
		const a = (deg * Math.PI) / 180;
		e[`f${i}`] = counter(x, y, { r: 8, tone: 'blue' });
		e[`fa${i}`] = segment(
			x + 11 * Math.cos(a),
			y - 11 * Math.sin(a),
			x + 46 * Math.cos(a),
			y - 46 * Math.sin(a),
			{ arrow: 'end', width: 2.5, tone: 'accent' }
		);
	});
	// Energy arrows: from the water inside into the clay.
	[200, 290].forEach((y, i) => {
		e[`e${i}`] = segment(548, y, 600, y, { arrow: 'end', width: 3, tone: 'error' });
	});
	return e;
}

// ── Step 5: how much evaporates ─────────────────────────────────────────────
function evaporate(g: number) {
	const Q = energy(g);
	const dT = drop(g);
	const T = AIR - dT;
	return {
		scene: {
			entities: {
				...potAndThermo(T, 'result'),
				work: panel(
					480,
					110,
					300,
					[
						`$Q = ${g / 1000} \\times 2\\,260\\,000$`,
						`$= ${big(Q, true)}$ J`,
						`$\\Delta T = ${big(Q, true)} \\div 4200 = ${f1(dT)}$ °C`,
						`water: ${f1(T)} °C`
					],
					{ title: `${g} g evaporates`, size: 17, highlight: 3 }
				)
			}
		},
		metrics: { Q: `${big(Q)} J`, dT: `${f1(dT)} °C`, T: `${f1(T)} °C` }
	};
}

const START = { Q: '?', dT: '?', T: `${AIR} °C` };
const DONE = evaporate(G0).metrics;
const T10 = f1(AIR - drop(G0)); // 34.6
const D10 = f1(drop(G0)); // 5.4

const study: CaseStudyInput = {
	category: 'home',
	uses: ['latent-heat', 'specific-heat'],
	lesson: {
		id: 'matka-cooling',
		title: 'How a clay pot cools water with no power',
		summary:
			'On a 40 °C summer day, water from a clay matka tastes cool, with no fridge and no electricity. A few grams of water leaving through the clay take the heat with them.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'Q', label: 'Energy taken' },
			{ key: 'dT', label: 'Cooling' },
			{ key: 'T', label: 'Water temperature' }
		],
		steps: [
			{
				short: 'A clay matka',
				chapter: 'problem',
				title: 'How does a clay pot cool water?',
				body: [
					'It is a 40 °C summer day. A clay pot, a <b>matka</b>, holds 1 kg of water, as warm as the air. Its outside feels damp: water slowly seeps through the clay and evaporates.',
					'Say 10 g of water evaporates from the outside. How much cooler does the water inside get?'
				],
				changes: ['+ matka with 1 kg of water', '+ thermometer: ? °C', '+ the question'],
				metrics: START,
				scene: {
					entities: {
						...potAndThermo(null),
						info: panel(
							480,
							110,
							300,
							['air: 40 °C', 'water: 1 kg, at 40 °C', '10 g evaporates outside'],
							{ title: 'The matka', size: 17 }
						),
						q: text(630, 300, 'water: ? °C', { size: 30, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Through the clay',
				chapter: 'insight',
				title: 'Water leaks out, and takes energy with it',
				body: [
					'Baked clay is full of tiny holes, called <b>pores</b>. Water creeps through them to the outside, where it evaporates, as sweat does on your skin.',
					'Only the fastest particles break free into the air, and each one takes energy to escape: the <b>latent heat</b>. That energy comes from the water left behind, through the clay. So the water inside cools.'
				],
				changes: ['− the panel', '+ close-up of the clay wall', '+ fast particles escaping'],
				metrics: START,
				scene: { entities: wall() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How much can 10 g cool 1 kg?',
				body: [
					'10 g is only one hundredth of the water in the pot. Make a guess before you work it out.'
				],
				revealBody: [
					`<b>About 5 °C.</b> The water drops from 40 °C to about ${T10} °C. Evaporating a gram of water takes far more energy than warming or cooling it by a degree.`
				],
				changes: ['~ (after you answer) the thermometer'],
				metrics: START,
				predict: {
					question:
						'When 10 g of water evaporates from the outside, the 1 kg inside cools by about…',
					choices: [
						{
							text: '0.1 °C: 10 g is tiny next to 1 kg',
							hint: 'Mass is not the whole story. Evaporating 1 g takes about 2260 J, but cooling 1 g by 1 °C gives only 4.2 J.'
						},
						{ text: 'About 5 °C', correct: true },
						{
							text: 'Not at all: water only evaporates at 100 °C',
							hint: 'Water boils at 100 °C, but it evaporates at any temperature, from its surface. Wet clothes dry on a line.'
						},
						{
							text: 'It doesn’t need to: clay is a cold material',
							hint: 'Clay left in the sun is as warm as the air. The cooling comes from the water leaving it.'
						}
					]
				},
				scene: { entities: potAndThermo(null) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: potAndThermo(AIR - drop(G0), 'result') },
								metrics: { Q: '?', dT: `${D10} °C`, T: `${T10} °C` }
							}
						: {}
			},
			{
				short: 'Follow the energy',
				chapter: 'derive',
				title: 'Energy out of the water = energy to evaporate',
				body: [
					'Evaporating 10 g takes $Q = mL = 0.010 \\times 2\\,260\\,000 = 22\\,600$ J (latent heat). All of it comes out of the 1 kg of water inside.',
					`Losing 22 600 J cools the water by $\\Delta T = Q \\div (mc) = 22\\,600 \\div (1 \\times 4200) = ${D10}$ °C (specific heat capacity). So it ends at <b>about ${T10} °C</b>. The units: J ÷ (kg × J/(kg·°C)) leaves °C.`
				],
				callout: {
					kind: 'tip',
					text: 'We used water’s latent heat at 100 °C. Evaporating at room temperature takes a little more, about 2 400 000 J/kg, so the real cooling is a little bigger: about 5.7 °C.'
				},
				changes: ['+ the working: energy out = energy in', '~ thermometer at 34.6 °C'],
				metrics: DONE,
				scene: {
					entities: {
						...potAndThermo(AIR - drop(G0), 'result'),
						work: panel(
							480,
							80,
							300,
							[
								'evaporate: $Q = mL$',
								'$= 0.010 \\times 2\\,260\\,000$',
								'$= 22\\,600$ J',
								'cool: $\\Delta T = \\dfrac{Q}{mc}$',
								`$= \\dfrac{22\\,600}{1 \\times 4200} = ${D10}$ °C`
							],
							{ title: 'Follow the energy', size: 16, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'More or less water',
				chapter: 'explore',
				title: 'More water evaporates, more cooling',
				body: [
					'Drag the slider to change how much water evaporates from the outside. Each gram carries away 2260 J, and every 4200 J it takes cools the 1 kg inside by 1 °C.',
					'So each gram cools the water by about 0.54 °C. Twice as much evaporating gives <b>twice the cooling</b>.'
				],
				changes: ['~ grams evaporated follow the slider', '~ the thermometer and the working'],
				metrics: evaporate(G0).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'g', label: 'Water evaporated (g)', min: 0, max: 20, step: 1, value: G0 }
					]
				},
				scene: evaporate(G0).scene,
				live: (vars) => evaporate(Math.min(20, Math.max(0, Math.round(Number(vars.g)))))
			},
			{
				short: 'Dry air, bare clay',
				chapter: 'insight',
				title: 'When a matka works well, and when it doesn’t',
				body: [
					'Water evaporates fastest into <b>warm, dry, moving air</b>. On a hot, dry, breezy day, a matka cools well. On a humid day the air already holds a lot of water vapour, less evaporates, and the water barely cools.',
					'The warm air also keeps heating the pot. The water settles where the heat flowing in matches the heat carried away: usually several degrees below the air.'
				],
				callout: {
					kind: 'warn',
					text: 'The clay is not cold by itself. Paint or glaze a matka and its pores are sealed: no water gets out, nothing evaporates, and the water stays as warm as the air.'
				},
				changes: ['− the slider', '+ a painted pot beside the clay one'],
				metrics: DONE,
				scene: {
					entities: {
						...airLabel(),
						...matka(200, 120, 0.9),
						...vapour(200, 120),
						bareL: text(200, 380, 'bare clay: cools', { size: 17, tone: 'result' }),
						...matka(560, 120, 0.9, { glazed: true, id: 'g' }),
						glazedL: text(560, 380, 'painted: stays at 40 °C', { size: 17, tone: 'error' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Water seeps through the clay’s pores and <b>evaporates</b> from the outside.</li><li>Evaporating takes latent heat: $Q = mL$, 22 600 J for 10 g.</li><li>That energy leaves the water inside: $\\Delta T = Q \\div (mc)$, about 5.4 °C for 1 kg.</li><li>It works best in hot, dry, breezy air, and only if the clay is bare.</li><li>Physics used: latent heat; specific heat capacity.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Your body uses the same trick: sweat evaporating from your skin carries away more than 2000 J for every gram.'
				},
				changes: ['− the painted pot', '+ rules'],
				metrics: DONE,
				scene: {
					entities: {
						...potAndThermo(AIR - drop(G0), 'result'),
						rules: panel(
							480,
							110,
							300,
							[
								'evaporate: $Q = mL$',
								'cool: $\\Delta T = Q \\div (mc)$',
								`10 g out: 1 kg cools ${D10} °C`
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
