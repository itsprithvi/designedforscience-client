import type { Entity } from '@dfs/engine';
import { balance, card, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import { isoBox, type IsoFrame } from '@dfs/kit-iso-3d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-measurement/05-mass-volume-density.md
 * No physics kit yet: the water tank and measuring cylinders are polygons
 * (outline, water, ticks), objects on the balance pans are polygons sitting on
 * the pans, and the boxes are iso-3d isoBoxes. The wood and steel blocks keep
 * their ids (wood, steel) so they slide off the balance into the tank.
 *
 * Numbers: box 5 × 4 × 3 = 60 cm³; pebble 26 g, water 50 → 60 mL, 10 cm³,
 * 2.6 g/cm³; wood 100 g in 200 cm³ = 0.5 g/cm³; 100 g of steel at 7.9 g/cm³
 * is 100 / 7.9 = 12.7 cm³; 1 m³ = 1,000,000 cm³, so 1 g/cm³ = 1000 kg/m³.
 */

type Entities = Record<string, Entity>;

const WOOD = 0.5; // g/cm³, pine
const STEEL = 7.9; // g/cm³
const BLOCK_MASS = 100; // g
const WOOD_VOL = BLOCK_MASS / WOOD; // 200 cm³
const STEEL_VOL = (BLOCK_MASS / STEEL).toFixed(1); // "12.7"

/** 19300 → "19,300" */
const commas = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/** 1 → "1000", 19.3 → "19,300" (commas only from five digits, as in the text). */
const kgPerM3 = (gPerCm3: number) => {
	const n = Math.round(gPerCm3 * 1000);
	return n >= 10000 ? commas(n) : String(n);
};

// ── Water tank: open-topped outline and water up to `water` ─────────────────
function tank(x0: number, y0: number, x1: number, y1: number, water: number): Entities {
	return {
		water: rect(x0 + 2, water, x1 - x0 - 4, y1 - water - 2, { tone: 'blue', fill: 0.25, width: 0 }),
		tank: polygon([x0, y0, x0, y1, x1, y1, x1, y0], { open: true, width: 3 })
	};
}

/** Step 1 and the recap: a log floating half under, a nail on the bottom. */
function logAndNail(big: boolean): Entities {
	if (big)
		return {
			log: rect(120, 205, 180, 50, { tone: 'accent', fill: 0.6 }),
			...tank(60, 170, 440, 410, 230),
			logL: text(210, 188, 'log, 30 kg', { size: 16 }),
			nail: rect(340, 400, 60, 8, { tone: 'ink', fill: 0.8 }),
			nailL: text(370, 378, 'nail, 5 g', { size: 16 })
		};
	return {
		log: rect(70, 197, 130, 46, { tone: 'accent', fill: 0.6 }),
		...tank(30, 160, 300, 400, 220),
		logL: text(135, 180, 'log, 30 kg', { size: 16 }),
		nail: rect(220, 390, 50, 8, { tone: 'ink', fill: 0.8 }),
		nailL: text(245, 368, 'nail, 5 g', { size: 16 })
	};
}

// ── The balance: pivot (270, 190), beam 340, so pans at x 100 and 440, y 260 ─
const PAN_L = 100;
const PAN_R = 440;
const PAN_Y = 258; // where things rest on a pan

const scale = (o: { left?: string; right?: string; rightItems?: number }) =>
	balance(270, 190, 1, 1, {
		w: 340,
		leftItems: 0,
		rightItems: o.rightItems ?? 0,
		leftLabel: o.left ?? '',
		rightLabel: o.right ?? '',
		sign: true
	});

const pebbleOnPan = () =>
	polygon(
		[
			PAN_L - 18,
			PAN_Y,
			PAN_L - 14,
			PAN_Y - 15,
			PAN_L - 1,
			PAN_Y - 23,
			PAN_L + 14,
			PAN_Y - 20,
			PAN_L + 21,
			PAN_Y - 8,
			PAN_L + 17,
			PAN_Y
		],
		{ tone: 'muted', fill: 0.5 }
	);

// ── Measuring cylinders: 0–100 mL from y 385 up to y 105 ────────────────────
const CYL_BOTTOM = 385;
const PX_PER_ML = 2.8;
const mlY = (ml: number) => CYL_BOTTOM - ml * PX_PER_ML;

function cylinder(id: string, x: number, ml: number, caption: string, pebble: boolean): Entities {
	const out: Entities = {
		[`${id}W`]: rect(x + 2, mlY(ml), 56, ml * PX_PER_ML - 2, { tone: 'blue', fill: 0.3, width: 0 }),
		[`${id}T`]: polygon([x, mlY(104), x, CYL_BOTTOM, x + 60, CYL_BOTTOM, x + 60, mlY(104)], {
			open: true,
			width: 3
		}),
		[`${id}C`]: text(x + 30, 412, caption, { size: 16, tone: 'muted' }),
		[`${id}A`]: segment(x + 110, mlY(ml), x + 66, mlY(ml), {
			width: 2,
			arrow: 'end',
			tone: 'accent'
		}),
		[`${id}AL`]: text(x + 116, mlY(ml), `${ml} mL`, { size: 16, anchor: 'start', tone: 'accent' })
	};
	for (let m = 0; m <= 100; m += 5) {
		const major = m % 20 === 0;
		out[`${id}t${m}`] = segment(x, mlY(m), x + (major ? 16 : 9), mlY(m), { width: 1.5 });
		if (major)
			out[`${id}n${m}`] = text(x - 8, mlY(m), String(m), {
				size: 14,
				anchor: 'end',
				tone: 'muted'
			});
	}
	if (pebble)
		out.peb = polygon(
			[x + 14, 383, x + 17, 368, x + 30, 361, x + 44, 365, x + 48, 377, x + 44, 383],
			{ tone: 'muted', fill: 0.5 }
		);
	return out;
}

// ── Steps 5–6: wood and steel, on the balance or in the tank ────────────────
const TANK2 = { x0: 545, y0: 230, x1: 775, y1: 410, water: 270 };

const woodOnPan = () => rect(PAN_L - 45, PAN_Y - 36, 90, 36, { tone: 'accent', fill: 0.6 });
const steelOnPan = () => rect(PAN_R - 10.5, PAN_Y - 21, 21, 21, { tone: 'ink', fill: 0.8 });
const woodInTank = () => rect(565, 252, 90, 36, { tone: 'accent', fill: 0.6 });
const steelInTank = () => rect(700, 387, 21, 21, { tone: 'ink', fill: 0.8 });

function sameMass(revealed: boolean) {
	const t = TANK2;
	const entities: Entities = revealed
		? {
				bal: scale({}),
				wood: woodInTank(),
				steel: steelInTank(),
				...tank(t.x0, t.y0, t.x1, t.y1, t.water),
				woodL: text(610, 212, 'wood floats', { size: 16, tone: 'result' }),
				steelL: text(700, 366, 'steel sinks', { size: 16, tone: 'error' })
			}
		: {
				bal: scale({ left: 'wood, 100 g', right: 'steel, 100 g' }),
				...tank(t.x0, t.y0, t.x1, t.y1, t.water),
				wood: woodOnPan(),
				steel: steelOnPan(),
				tankL: text(660, 212, 'water', { size: 16, tone: 'muted' })
			};
	return {
		scene: { entities },
		metrics: { mass: `${BLOCK_MASS} g`, volume: '?', density: '?' }
	};
}

// ── Step 7: cut the wooden block ────────────────────────────────────────────
const BLOCK_F: IsoFrame = { ox: 170, oy: 150, s: 22 };

function cut(L: number) {
	const vol = 5 * 4 * L;
	const mass = vol * WOOD;
	return {
		scene: {
			entities: {
				blk: isoBox(BLOCK_F, L, 5, 4, {
					grid: true,
					tone: 'accent',
					labels: { w: `${L} cm`, d: '5 cm', h: '4 cm' }
				}),
				work: panel(
					420,
					110,
					355,
					[
						`Length: ${L} cm`,
						`Volume: $5 \\times 4 \\times ${L} = ${vol}\\ \\text{cm}^3$`,
						`Mass: ${mass} g`,
						`Density: $${mass} \\div ${vol} = ${WOOD}\\ \\text{g/cm}^3$`
					],
					{ title: 'This piece', size: 17, highlight: 3 }
				),
				every: text(597, 330, 'Every piece floats', { size: 20, tone: 'result' })
			}
		},
		metrics: { mass: `${mass} g`, volume: `${vol} cm³`, density: `${WOOD} g/cm³` }
	};
}

// ── Steps 8–9: the density table ────────────────────────────────────────────
const MATERIALS: [name: string, density: number, fmt: string][] = [
	['cork', 0.24, '0.24'],
	['pine wood', 0.5, '0.5'],
	['ice', 0.92, '0.92'],
	['water', 1, '1.00'],
	['our pebble', 2.6, '2.6'],
	['steel', 7.9, '7.9'],
	['gold', 19.3, '19.3']
];

function densityTable(si: boolean) {
	const rows = [
		si ? ['Material', 'g/cm³', 'In water', 'kg/m³'] : ['Material', 'g/cm³', 'In water'],
		...MATERIALS.map(([name, d, fmt]) => {
			const row = [name, fmt, d < 1 ? 'floats' : d > 1 ? 'sinks' : '—'];
			if (si) row.push(kgPerM3(d));
			return row;
		})
	];
	return table(30, 60, rows, {
		colW: si ? [150, 90, 100, 100] : [150, 90, 100],
		rowH: 40,
		header: true,
		size: 17,
		highlightRow: 4
	});
}

const lesson: LessonInput = {
	id: 'mass-volume-density',
	title: 'Mass, volume and density: sink or float?',
	summary:
		'A 30 kg log floats and a 5 g nail sinks. Measure mass and volume, and find the one number that decides sink or float.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['si-units', 'measuring-length'],
	metrics: [
		{ key: 'mass', label: 'Mass' },
		{ key: 'volume', label: 'Volume' },
		{ key: 'density', label: 'Density' }
	],
	goals: [
		{ text: 'Measure mass with a balance, in grams and kilograms', step: 2 },
		{ text: 'Find the volume of a box and of an odd-shaped stone', step: 4 },
		{ text: 'Work out density as mass ÷ volume', step: 6 },
		{ text: 'Use density to predict sink or float, in g/cm³ and kg/m³', step: 9 }
	],
	steps: [
		{
			short: 'Log and nail',
			chapter: 'problem',
			title: 'Why does a big log float and a tiny nail sink?',
			body: [
				'A 30 kg log, as heavy as a 10-year-old child, floats on a river. A 5 g steel nail sinks straight to the bottom.',
				'So “heavy things sink” is wrong. <b>What does decide whether something sinks or floats?</b> To find out, you need to measure two things about each object.'
			],
			changes: ['+ tank of water', '+ floating log and sunken nail', '+ the question'],
			metrics: { mass: '?', volume: '?', density: '?' },
			scene: {
				entities: {
					...logAndNail(true),
					q: text(610, 150, 'Heavy things sink?', { size: 26 }),
					qM: text(610, 260, '?', { size: 72, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Mass',
			chapter: 'explore',
			title: 'Mass: how much stuff',
			body: [
				'The <b>mass</b> of an object is how much stuff (matter) is in it. We measure it with a balance: put the object on one pan and known masses on the other until the beam is level.',
				'This pebble balances 20 g + 5 g + 1 g, so its mass is 26 g. The SI unit of mass is the kilogram (kg), and 1 kg = 1000 g.'
			],
			changes: ['− tank', '+ balance with a pebble and masses', '+ mass card'],
			metrics: { mass: '26 g', volume: '?', density: '?' },
			scene: {
				entities: {
					bal: scale({ left: 'pebble', right: '20 g + 5 g + 1 g', rightItems: 3 }),
					peb: pebbleOnPan(),
					work: panel(
						540,
						130,
						235,
						['Pebble: 26 g', '$1\\ \\text{kg} = 1000\\ \\text{g}$', 'SI unit: kilogram'],
						{ title: 'Mass', size: 17, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Volume of a box',
			chapter: 'explore',
			title: 'Volume: how much space',
			body: [
				'The <b>volume</b> of an object is how much space it takes up. We measure it in cubic centimetres (cm³): one cm³ is a cube 1 cm along each edge.',
				'This box holds 5 cubes along, 4 across and 3 up: 5 × 4 × 3 = <b>60 cm³</b>. For any box, volume = length × width × height. A millilitre (mL) is the same as 1 cm³.'
			],
			changes: ['− balance', '+ box of 1 cm cubes', '+ volume working'],
			metrics: { mass: '?', volume: '60 cm³', density: '?' },
			scene: {
				entities: {
					box: isoBox({ ox: 200, oy: 170, s: 36 }, 5, 4, 3, {
						grid: true,
						tone: 'teal',
						labels: { w: '5 cm', d: '4 cm', h: '3 cm' }
					}),
					work: panel(
						430,
						110,
						330,
						[
							'$5 \\times 4 \\times 3 = 60$ cubes',
							'$V = 60\\ \\text{cm}^3$',
							'$1\\ \\text{cm}^3 = 1\\ \\text{mL}$',
							'$1000\\ \\text{cm}^3 = 1\\ \\text{L}$'
						],
						{ title: 'Volume', highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Volume of a stone',
			chapter: 'technique',
			title: 'The volume of a lumpy pebble',
			body: [
				'A pebble has no edges to measure. So put water in a <b>measuring cylinder</b>, read the level, then lower the pebble in. The pebble pushes the water up by its own volume.',
				'The water rises from 50 mL to 60 mL. So the pebble’s volume is 60 − 50 = <b>10 cm³</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Water curves up at the sides of the tube. Read the level at the bottom of the curve, with your eye level with the water.'
			},
			changes: ['− box', '+ measuring cylinders, before and after', '+ pebble working'],
			metrics: { mass: '26 g', volume: '10 cm³', density: '?' },
			scene: {
				entities: {
					...cylinder('cA', 110, 50, 'before', false),
					...cylinder('cB', 330, 60, 'after', true),
					work: panel(
						540,
						130,
						235,
						[
							'Before: 50 mL',
							'After: 60 mL',
							'$60 - 50 = 10\\ \\text{mL}$',
							'$= 10\\ \\text{cm}^3$'
						],
						{ title: 'Pebble', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Same mass',
			chapter: 'predict',
			title: 'Wood and steel with the same mass',
			body: [
				'These two blocks balance, so they have the same mass: 100 g each. The wooden block is much bigger.',
				'You drop both blocks into the water. What happens?'
			],
			revealBody: [
				'The <b>wood floats</b> and the <b>steel sinks</b>, though they have exactly the same mass. So mass alone does not decide. Size alone does not decide either: the bigger block is the one that floats.'
			],
			changes: [
				'− cylinders',
				'+ balance with wood and steel',
				'+ tank',
				'~ (after you answer) the blocks drop into the water'
			],
			metrics: sameMass(false).metrics,
			predict: {
				question: 'Drop both blocks in water. What happens?',
				choices: [
					{
						text: 'both sink: they are equally heavy',
						hint: 'Equal mass doesn’t mean they behave the same. Think of a log and a nail.'
					},
					{
						text: 'the big wooden block sinks: it is bigger',
						hint: 'A big log floats on a river. Being big doesn’t make something sink.'
					},
					{ text: 'the wood floats and the steel sinks', correct: true },
					{
						text: 'both float',
						hint: 'Steel is very tightly packed stuff. A steel nail sinks.'
					}
				]
			},
			scene: sameMass(false).scene,
			live: ({ revealed }) => sameMass(revealed === true)
		},
		{
			short: 'Density',
			chapter: 'derive',
			title: 'Density: mass in each cubic centimetre',
			body: [
				`The 100 g of wood is spread through ${WOOD_VOL} cm³. The 100 g of steel is packed into only ${STEEL_VOL} cm³. What matters is <b>how much mass is packed into each cubic centimetre</b>. This is the <b>density</b>.`,
				`Density = mass ÷ volume. Wood: 100 g ÷ ${WOOD_VOL} cm³ = ${WOOD} g/cm³. Steel: 100 g ÷ ${STEEL_VOL} cm³ = ${STEEL} g/cm³. The units divide too: g ÷ cm³ gives g/cm³, said “grams per cubic centimetre”.`,
				'Water’s density is 1 g/cm³. Wood is less dense than water, so it floats. Steel is denser, so it sinks.'
			],
			changes: ['− balance', '+ each block’s volume', '+ density working'],
			metrics: { mass: '100 g', volume: `${WOOD_VOL} cm³`, density: `${WOOD} g/cm³` },
			scene: {
				entities: {
					wood: woodInTank(),
					steel: steelInTank(),
					...tank(TANK2.x0, TANK2.y0, TANK2.x1, TANK2.y1, TANK2.water),
					woodL: text(610, 212, `wood: ${WOOD_VOL} cm³`, { size: 16, tone: 'accent' }),
					steelL: text(690, 366, `steel: ${STEEL_VOL} cm³`, { size: 16 }),
					rule: text(270, 70, 'density = mass ÷ volume', { size: 26 }),
					work: panel(
						30,
						120,
						480,
						[
							`Wood: $100\\ \\text{g} \\div ${WOOD_VOL}\\ \\text{cm}^3 = ${WOOD}\\ \\text{g/cm}^3$`,
							`Steel: $100\\ \\text{g} \\div ${STEEL_VOL}\\ \\text{cm}^3 = ${STEEL}\\ \\text{g/cm}^3$`,
							'Water: $1\\ \\text{g/cm}^3$'
						],
						{ title: 'Same 100 g', highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Cut the block',
			chapter: 'explore',
			title: 'Cut the wood: does the density change?',
			body: [
				'Saw the block shorter. Drag the slider and watch the mass, the volume and the density.',
				'Half the block has half the volume and half the mass, so mass ÷ volume stays the same: <b>0.5 g/cm³ for every piece</b>. Density belongs to the material, not to the size of the piece. Every piece of this wood floats.'
			],
			callout: {
				kind: 'warn',
				text: 'Many people think heavy things sink. Mass doesn’t decide; density does. A 30 kg log (0.5 g/cm³) floats, while a 5 g nail (7.9 g/cm³) sinks.'
			},
			changes: ['− tank and working', '+ wooden block you can cut', '+ length slider'],
			metrics: cut(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'len', label: 'Block length (cm)', min: 1, max: 10, step: 1, value: 10 }]
			},
			scene: cut(10).scene,
			live: (v) => cut(Math.max(1, Math.min(10, Math.round(Number(v.len) || 10))))
		},
		{
			short: 'Sink or float',
			chapter: 'insight',
			title: 'Compare with water',
			body: [
				'Put the densities in a table, from least to most dense. Water sits in the middle at 1.00 g/cm³.',
				'Anything <b>less dense than water floats</b>, and anything denser sinks. Our pebble (26 g ÷ 10 cm³ = 2.6 g/cm³) sinks. Ice (0.92 g/cm³) floats, which is why icebergs float.'
			],
			callout: {
				kind: 'insight',
				text: 'A steel ship floats because it is mostly air inside. Its total mass ÷ its total volume is less than 1 g/cm³.'
			},
			changes: ['− wooden block', '+ table of densities', '+ the sink-or-float rule'],
			metrics: { mass: '26 g', volume: '10 cm³', density: '2.6 g/cm³' },
			scene: {
				entities: {
					tbl: densityTable(false),
					less: card(620, 170, 'less than 1 g/cm³ → floats', {
						w: 280,
						h: 56,
						size: 17,
						tone: 'result'
					}),
					more: card(620, 260, 'more than 1 g/cm³ → sinks', {
						w: 280,
						h: 56,
						size: 17,
						tone: 'error'
					})
				}
			}
		},
		{
			short: 'SI units',
			chapter: 'derive',
			title: 'The same densities in kg/m³',
			body: [
				'The SI unit of density is the kilogram per cubic metre (kg/m³). A cubic metre is a cube 1 m along each edge.',
				'A metre is 100 cm, so a cubic metre holds 100 × 100 × 100 = 1,000,000 cm³. Filled with water, at 1 g in each cm³, that is 1,000,000 g = <b>1000 kg</b>. So water is 1000 kg/m³, and every density in g/cm³ becomes <b>1000 times bigger</b> in kg/m³.'
			],
			changes: ['− sink-or-float cards', '+ kg/m³ column', '+ cubic-metre working'],
			metrics: { mass: '1000 kg', volume: '1 m³', density: '1000 kg/m³' },
			scene: {
				entities: {
					tbl: densityTable(true),
					work: panel(
						490,
						70,
						285,
						[
							'$1\\ \\text{m} = 100\\ \\text{cm}$',
							'$1\\ \\text{m}^3 = 100 \\times 100 \\times 100$',
							'$= 1\\,000\\,000\\ \\text{cm}^3$',
							'mass $= 1\\,000\\,000\\ \\text{g}$',
							'$= 1000\\ \\text{kg}$'
						],
						{ title: '1 m³ of water', size: 17, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Mass</b> is how much stuff is in an object; a balance measures it. 1 kg = 1000 g.</li><li><b>Volume</b> is how much space it takes: length × width × height for a box, or the rise of water in a measuring cylinder. 1 cm³ = 1 mL.</li><li><b>Density = mass ÷ volume</b>. It belongs to the material, not the size of the piece.</li><li>Less dense than water (1 g/cm³) floats; denser sinks.</li><li>1 g/cm³ = 1000 kg/m³.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: powers of ten. How do you write the size of an atom and of a galaxy without a page of zeros?'
			},
			changes: ['− table and working', '+ log and nail', '+ recap card'],
			metrics: { mass: '30 kg', volume: `${commas(30000 / WOOD)} cm³`, density: `${WOOD} g/cm³` },
			scene: {
				entities: {
					...logAndNail(false),
					rules: panel(
						330,
						60,
						440,
						[
							'Mass: how much stuff (balance)',
							'Volume: l × w × h, or water rise',
							'Density = mass ÷ volume',
							'Less dense than water floats',
							'1 g/cm³ = 1000 kg/m³'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A stone has a mass of 30 g. Dropped into a measuring cylinder, it makes the water rise from 40 mL to 52 mL. What is its density, in g/cm³?',
			answer: 2.5,
			unit: 'g/cm³',
			explain: 'Volume = 52 − 40 = 12 cm³, so density = 30 g ÷ 12 cm³ = 2.5 g/cm³.'
		},
		{
			kind: 'choice',
			question:
				'A big block of candle wax floats on water. You cut off a tiny piece and drop it in. The tiny piece…',
			choices: [
				{ text: 'sinks, because it is too small to float' },
				{ text: 'floats too', correct: true },
				{ text: 'floats only halfway' },
				{ text: 'sinks slowly' }
			],
			explain:
				'Density belongs to the material, not the size of the piece, so every piece of the wax floats.'
		},
		{
			kind: 'choice',
			question: 'A kind of oil has a density of 0.8 g/cm³. In kg/m³ that is…',
			choices: [
				{ text: '0.0008 kg/m³' },
				{ text: '80 kg/m³' },
				{ text: '800 kg/m³', correct: true },
				{ text: '8000 kg/m³' }
			],
			explain: 'A density in g/cm³ becomes 1000 times bigger in kg/m³: 0.8 × 1000 = 800.'
		}
	]
};

export default lesson;
