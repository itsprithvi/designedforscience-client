import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/pressure-cooker.md
 * No physics kit yet: the pan and cooker are rects and polygons (pot, water,
 * lid, handle, whistle), flames are polygon triangles and steam dashed
 * segments; the thermometer is a rect tube, a counter bulb and a rect column
 * (4 scene units per °C, 80 °C at y 330). Ids stay fixed (pot, water, lid…)
 * so the cooker slides between steps.
 *
 * Numbers (checked with python3): boiling point of water from the Antoine
 * equation (mmHg, °C; A, B, C = 8.07131, 1730.63, 233.426 below 100 °C and
 * 8.14019, 1810.94, 244.485 above): 66 kPa → 88 °C, 101 kPa → 100 °C,
 * 200 kPa → 120 °C. Whistle 0.1 kg: W = 0.98 N on a 3.5 mm vent,
 * A = π × 1.75² mm² = 9.62 × 10⁻⁶ m² → 101 900 Pa ≈ 100 kPa extra.
 * Opening at 120 °C: 4200 × 20 = 84 000 J per kg → 84 000 ÷ 2 260 000 =
 * 0.037 kg of steam; at about 1.67 m³ per kg that is about 62 L.
 */

type Entities = Record<string, Entity>;

/** Boiling point of water (°C) at pressure p (kPa), from the Antoine fit. */
function boil(p: number): number {
	const mmHg = Math.log10(p / 0.133322);
	const hi = 1810.94 / (8.14019 - mmHg) - 244.485;
	return hi >= 100 ? hi : 1730.63 / (8.07131 - mmHg) - 233.426;
}

// ── Pots, flames and the thermometer ────────────────────────────────────────
const POT_TOP = 210;
const POT_BOT = 340;

function flame(cx: number, tall = false): Entities {
	const h = tall ? 50 : 34;
	const e: Entities = {
		burner: segment(cx - 80, 384, cx + 80, 384, { width: 4, tone: 'muted' })
	};
	[-40, 0, 40].forEach((dx, i) => {
		e[`fl${i}`] = polygon([cx + dx - 14, 380, cx + dx, 380 - h, cx + dx + 14, 380], {
			tone: 'accent',
			fill: 0.7,
			width: 1.5
		});
	});
	return e;
}

function pot(cx: number): Entities {
	return {
		pot: rect(cx - 100, POT_TOP, 200, POT_BOT - POT_TOP, { tone: 'muted', fill: 0.25, width: 2 }),
		water: rect(cx - 94, 262, 188, 74, { tone: 'blue', fill: 0.35, width: 0 })
	};
}

function steam(cx: number, n = 3): Entities {
	const e: Entities = {};
	for (let i = 0; i < n; i++) {
		const x = cx - 50 + (100 * i) / Math.max(1, n - 1);
		e[`st${i}`] = segment(x, POT_TOP - 14, x - 10, POT_TOP - 64, {
			width: 2.5,
			dashed: true,
			tone: 'muted'
		});
	}
	return e;
}

/** The cooker's lid, handle and whistle; `open` lifts the lid off. */
function lid(cx: number, open = false): Entities {
	const dy = open ? -60 : 0;
	const dx = open ? -30 : 0;
	return {
		lid: polygon(
			[
				cx - 108 + dx,
				POT_TOP + dy,
				cx + 108 + dx,
				POT_TOP + dy,
				cx + 90 + dx,
				POT_TOP - 18 + dy,
				cx - 90 + dx,
				POT_TOP - 18 + dy
			],
			{ tone: 'ink', fill: 0.45, width: 2 }
		),
		whistle: rect(cx - 8 + dx, POT_TOP - 50 + dy, 16, 32, { tone: 'error', fill: 0.6, width: 2 }),
		handle: segment(cx + 100, POT_TOP + 14, cx + 170, POT_TOP + 14, { width: 8, tone: 'ink' })
	};
}

const T_Y = (T: number) => 330 - (T - 80) * 4;

/** Thermometer at x = tx reading T °C (null: unknown). */
function thermo(
	id: string,
	tx: number,
	T: number | null,
	tone: 'result' | 'ink' = 'ink'
): Entities {
	const top = T_Y(T ?? 100);
	return {
		[`${id}Tube`]: rect(tx - 8, 120, 16, 222, { tone: 'muted', fill: 0.08, width: 1.5 }),
		[`${id}Bulb`]: counter(tx, 352, { r: 14, tone: 'error' }),
		[`${id}Col`]: rect(tx - 4, top, 8, 344 - top, { tone: 'error', fill: 0.9, width: 0 }),
		[`${id}T100`]: segment(tx + 8, T_Y(100), tx + 16, T_Y(100), { width: 2, tone: 'muted' }),
		[`${id}T120`]: segment(tx + 8, T_Y(120), tx + 16, T_Y(120), { width: 2, tone: 'muted' }),
		[`${id}L100`]: text(tx + 20, T_Y(100), '100', { size: 14, anchor: 'start', tone: 'muted' }),
		[`${id}L120`]: text(tx + 20, T_Y(120), '120', { size: 14, anchor: 'start', tone: 'muted' }),
		[`${id}R`]: text(tx, 96, T === null ? '? °C' : `${Math.round(T)} °C`, {
			size: 20,
			tone: T === null ? 'unknown' : tone
		})
	};
}

// ── Steps 1 and 3: pan and cooker ───────────────────────────────────────────
function both(cooker: number | null): Entities {
	const cookerFlames: Entities = {};
	for (const [k, v] of Object.entries(flame(590))) cookerFlames[`c${k}`] = v;
	return {
		...flame(170),
		...cookerFlames,
		panPot: rect(70, POT_TOP, 200, POT_BOT - POT_TOP, { tone: 'muted', fill: 0.25, width: 2 }),
		panWater: rect(76, 262, 188, 74, { tone: 'blue', fill: 0.35, width: 0 }),
		...steam(170),
		...thermo('p', 320, 100),
		panL: text(170, 418, 'open pan', { size: 17 }),
		...pot(590),
		...lid(590),
		...thermo('c', 420, cooker, 'result'),
		cookL: text(590, 418, 'pressure cooker', { size: 17 })
	};
}

// ── Step 4: steam particles in the cooker ───────────────────────────────────
function particles(cx: number): Entities {
	const e: Entities = {};
	const spots: [number, number][] = [
		[-80, 226],
		[-50, 244],
		[-20, 228],
		[10, 246],
		[40, 226],
		[70, 242],
		[-65, 252],
		[55, 252]
	];
	spots.forEach(([dx, y], i) => {
		e[`sp${i}`] = counter(cx + dx, y, { r: 5, tone: 'muted' });
	});
	return e;
}

// ── Step 5: the boiling point graph ─────────────────────────────────────────
const F: Frame = { x: 90, y: 60, w: 380, h: 290, xmin: 50, xmax: 200, ymin: 80, ymax: 125 };
const CURVE = sample(F, boil, 60, 60, 200).map((v) => Math.round(v * 100) / 100);

function where(p: number): string {
	if (p <= 72) return 'like Leh, about 3,500 m up';
	if (p >= 96 && p <= 106) return 'like the air at sea level';
	if (p >= 190) return 'like a cooker at full whistle';
	return '';
}

function graph(p: number) {
	const T = boil(p);
	const Tr = Math.round(T);
	return {
		scene: {
			entities: {
				ax: axes(F, {
					xstep: 25,
					ystep: 10,
					xlabel: 'pressure (kPa)',
					ylabel: 'boiling point (°C)'
				}),
				curve: plot(F, CURVE, { tone: 'blue', width: 3 }),
				pt: point(F, p, T, { tone: 'error', r: 7, guides: true }),
				...thermo('c', 560, T, 'result'),
				pL: text(610, 200, `${p} kPa`, { size: 20, anchor: 'start' }),
				tL: text(610, 236, `boils at ${Tr} °C`, { size: 20, anchor: 'start', tone: 'result' }),
				...(where(p)
					? { whereL: text(640, 400, where(p), { size: 16, tone: 'muted', w: 260 }) }
					: {})
			}
		},
		metrics: { p: `${p} kPa`, T: `${Tr} °C` }
	};
}

// ── Step 6: the lid off ─────────────────────────────────────────────────────
function burst(cx: number): Entities {
	const e: Entities = {};
	[-70, -35, 0, 35, 70].forEach((dx, i) => {
		e[`st${i}`] = segment(cx + dx * 0.6, POT_TOP - 6, cx + dx * 1.3, POT_TOP - 110, {
			width: 3,
			dashed: true,
			tone: 'error'
		});
	});
	return e;
}

const study: CaseStudyInput = {
	category: 'home',
	uses: ['gas-pressure-and-volume', 'latent-heat'],
	lesson: {
		id: 'pressure-cooker',
		title: 'How a pressure cooker cooks faster',
		summary:
			'Boiling water in a pan is stuck at 100 °C. Seal the lid, trap the steam, and the water boils at about 120 °C. Here is how the whistle sets the temperature.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'p', label: 'Pressure' },
			{ key: 'T', label: 'Boiling point' }
		],
		steps: [
			{
				short: 'Pan or cooker',
				chapter: 'problem',
				title: 'Why does dal cook faster in a pressure cooker?',
				body: [
					'Dal takes far longer to cook in an open pan than in a pressure cooker, even on the same flame. In the pan, the water boils at <b>100 °C</b>.',
					'Inside the sealed cooker the water boils too. How hot is it in there, and why does that cook food faster?'
				],
				changes: ['+ open pan at 100 °C', '+ pressure cooker at ? °C'],
				metrics: { p: '?', T: '?' },
				scene: { entities: both(null) }
			},
			{
				short: 'Stuck at 100 °C',
				chapter: 'insight',
				title: 'A bigger flame doesn’t make boiling water hotter',
				body: [
					'Heat a pan of water and its temperature climbs until it boils. Then it stops rising, as on the flat part of the heating curve. The flame’s energy now pulls water particles apart into steam: <b>latent heat</b>.',
					'Each kilogram of steam takes about 2 260 000 J. Turn the flame up and you make steam faster, but the water stays at 100 °C.'
				],
				callout: {
					kind: 'warn',
					text: 'In an open pan, a bigger flame means more steam, not hotter water. Boiling water at normal air pressure stays at about 100 °C however hard you heat it.'
				},
				changes: ['− cooker', '~ bigger flame, more steam', '+ panel: where the energy goes'],
				metrics: { p: '101 kPa', T: '100 °C' },
				scene: {
					entities: {
						...flame(170, true),
						panPot: rect(70, POT_TOP, 200, POT_BOT - POT_TOP, {
							tone: 'muted',
							fill: 0.25,
							width: 2
						}),
						panWater: rect(76, 262, 188, 74, { tone: 'blue', fill: 0.35, width: 0 }),
						...steam(170, 5),
						...thermo('p', 320, 100),
						panL: text(170, 418, 'open pan', { size: 17 }),
						calc: panel(
							420,
							90,
							350,
							[
								'water warms up to 100 °C',
								'then the temperature stops rising',
								'the flame’s energy turns water into steam',
								'1 kg of steam: $2\\,260\\,000$ J'
							],
							{ title: 'Open pan', size: 17, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How hot inside the cooker?',
				body: ['The cooker’s lid seals in the steam. Only when the whistle lifts can any escape.'],
				revealBody: [
					'<b>About 120 °C</b>. The trapped steam roughly doubles the pressure, and at that pressure water boils 20 °C hotter.'
				],
				changes: ['~ (after you answer) the cooker’s thermometer'],
				metrics: { p: '?', T: '?' },
				predict: {
					question: 'When the cooker whistles, how hot is the boiling water inside?',
					choices: [
						{
							text: '100 °C: boiling water is always 100 °C',
							hint: '100 °C is the boiling point at normal air pressure, about 101 kPa. The sealed lid traps the steam and raises the pressure.'
						},
						{ text: 'About 120 °C', correct: true },
						{
							text: 'About 200 °C: double the pressure, double the temperature',
							hint: 'Pressure and boiling point do not grow in step. Doubling the pressure raises the boiling point by about 20 °C.'
						},
						{
							text: 'As hot as the flame: hundreds of degrees',
							hint: 'While there is water inside, it keeps boiling. Boiling uses up the extra energy, so the temperature stays at the boiling point.'
						}
					]
				},
				scene: { entities: both(null) },
				live: ({ revealed }) =>
					revealed ? { scene: { entities: both(120) }, metrics: { p: '?', T: '120 °C' } } : {}
			},
			{
				short: 'The whistle',
				chapter: 'derive',
				title: 'The whistle sets the pressure',
				body: [
					'A steam bubble can only grow inside water if its particles push out as hard as the water is pushed in. With more pressure on top, they need more energy: a <b>higher temperature</b>.',
					'A typical whistle, about 100 g, sits on a vent about 3.5 mm across. It lifts when the steam pushes harder than its weight: about 100 kPa extra, so about 200 kPa inside. Measured, water boils there at about 120 °C.'
				],
				callout: {
					kind: 'concept',
					text: 'The steam is a gas trapped in a fixed space. As more water boils, more particles hit the walls, harder and more often: the pressure rises until the whistle lifts.'
				},
				changes: ['− pan', '+ steam particles', '+ the whistle’s pressure worked out'],
				metrics: { p: '200 kPa', T: '120 °C' },
				scene: {
					entities: {
						...flame(190),
						...pot(190),
						...lid(190),
						...particles(190),
						wL: text(190, 104, 'whistle: 100 g', { size: 16, tone: 'error' }),
						vL: text(190, 134, 'vent: 3.5 mm across', { size: 16, tone: 'muted' }),
						calc: panel(
							400,
							50,
							370,
							[
								'whistle: $W = 0.1 \\times 9.8 = 0.98$ N',
								'vent: $A \\approx 9.6 \\times 10^{-6}$ m²',
								'extra $p = \\dfrac{F}{A} = \\dfrac{0.98}{9.6 \\times 10^{-6}}$',
								'$\\approx 102\\,000$ Pa $\\approx 100$ kPa',
								'inside: $101 + 100 \\approx 200$ kPa',
								'measured: water boils at about 120 °C'
							],
							{ title: 'How much pressure?', size: 16, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Change the pressure',
				chapter: 'explore',
				title: 'Boiling point and pressure',
				body: [
					'Drag the pressure. In Leh, a town about 3,500 m up in the mountains, the air pressure is about 66 kPa: water boils at about 88 °C, and dal takes even longer.',
					'At sea level, 101 kPa gives 100 °C. In the cooker, about 200 kPa gives about 120 °C.'
				],
				callout: {
					kind: 'tip',
					text: 'That is why many families in hill towns use a pressure cooker for almost everything: it gives back the heat the thin air takes away.'
				},
				changes: ['− cooker and panel', '+ boiling point graph', '+ thermometer'],
				metrics: graph(101).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'p', label: 'Pressure (kPa)', min: 60, max: 200, step: 1, value: 101 }]
				},
				scene: graph(101).scene,
				live: (vars) => graph(Math.min(200, Math.max(60, Math.round(Number(vars.p)))))
			},
			{
				short: 'Wait before opening',
				chapter: 'insight',
				title: 'Why you never force the lid open',
				body: [
					'The water inside is at about 120 °C, kept from boiling only by the pressure. Open the lid and the pressure drops to 101 kPa: the water is suddenly 20 °C above its boiling point.',
					'Each kilogram gives out $4200 \\times 20 = 84\\,000$ J as it drops to 100 °C. That boils about 37 g into steam at once: about <b>60 litres</b>, carrying hot dal with it.'
				],
				callout: {
					kind: 'warn',
					text: 'Let the cooker cool, or let the steam out through the whistle, before opening it. Steam burns are worse than boiling water: the steam gives its latent heat to your skin too.'
				},
				changes: ['− graph', '+ cooker with the lid off', '+ the burst of steam worked out'],
				metrics: { p: '101 kPa', T: '100 °C' },
				scene: {
					entities: {
						...flame(190),
						...pot(190),
						...lid(190, true),
						...burst(190),
						calc: panel(
							400,
							80,
							370,
							[
								'pressure falls to 101 kPa',
								'1 kg cools 20 °C: $4200 \\times 20 = 84\\,000$ J',
								'boils $84\\,000 \\div 2\\,260\\,000 \\approx 0.037$ kg',
								'37 g of steam: about 60 litres'
							],
							{ title: 'Open it at 120 °C', size: 16, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Boiling water stays at its boiling point: extra heat becomes latent heat in the steam.</li><li>The sealed lid traps steam, so the pressure inside rises (gas pressure).</li><li>The whistle lets steam out at about 100 kPa extra: about 200 kPa inside.</li><li>At 200 kPa water boils at about 120 °C, so food cooks much faster.</li><li>Physics used: gas pressure and volume; latent heat.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Hospitals clean their tools the same way: an autoclave holds steam at about 121 °C, hot enough to kill germs that survive boiling.'
				},
				changes: ['− lid off', '+ cooker at 120 °C', '+ rules'],
				metrics: { p: '200 kPa', T: '120 °C' },
				scene: {
					entities: {
						...flame(170),
						...pot(170),
						...lid(170),
						...thermo('c', 385, 120, 'result'),
						rules: panel(
							450,
							90,
							320,
							[
								'open pan: 101 kPa → 100 °C',
								'cooker: about 200 kPa → about 120 °C',
								'more pressure → higher boiling point'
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
