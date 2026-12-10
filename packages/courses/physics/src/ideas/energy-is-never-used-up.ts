import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: energy is never used up.
 * No physics kit: energy stores are stacked bars built from rects (2 scene
 * units per joule; gravitational blue, kinetic orange, thermal red), the box
 * is a rect, the battery and power station are rects and polygons, spread-out
 * heat is a scatter of faint counters.
 *
 * Numbers (checked with python3): 5 kg box lifted 2 m: 5 × 9.8 × 2 = 98 J.
 * At height h: gravitational 49h J, kinetic 98 − 49h J, speed √(2 × 9.8 ×
 * (2 − h)): at the floor √39.2 = 6.26 m/s. Ignoring air resistance.
 * Car: ½ × 1200 × 20² = 240 000 J; into 10 kg of steel (c ≈ 490 J/(kg·°C))
 * that is 240 000 ÷ 4900 ≈ 49 °C, "roughly 50 °C".
 * Power station: typically roughly a third to a half of the fuel's energy becomes
 * electrical; drawn as 35 J out of every 100 J.
 */

type Entities = Record<string, Entity>;

const TOTAL = 98; // joules
const PX_J = 2;
const BASE = 380; // bottom of the bars

interface Store {
	key: string;
	name: string;
	tone: Tone;
}
const STORES: Store[] = [
	{ key: 'gp', name: 'gravitational', tone: 'blue' },
	{ key: 'ke', name: 'kinetic (movement)', tone: 'accent' },
	{ key: 'th', name: 'thermal (heat)', tone: 'error' }
];

/** A stacked bar at x (48 wide) of the three stores, with a total on top. */
function stack(id: string, x: number, values: number[], caption: string): Entities {
	const e: Entities = {};
	let y = BASE;
	STORES.forEach((st, i) => {
		const h = (values[i] ?? 0) * PX_J;
		if (h > 0)
			e[`${id}${st.key}`] = rect(x - 24, y - h, 48, h, {
				tone: st.tone,
				fill: 0.7,
				width: 1.5
			});
		y -= h;
	});
	const total = values.reduce((a, b) => a + b, 0);
	e[`${id}T`] = text(x, y - 18, `${Math.round(total)} J`, { size: 17, tone: 'result' });
	e[`${id}C`] = text(x, BASE + 26, caption, { size: 15 });
	return e;
}

/** Colour key for the stores, in a row at y. */
function legend(x: number, y: number): Entities {
	const e: Entities = {};
	STORES.forEach((s, i) => {
		e[`lg${s.key}`] = rect(x, y + i * 28 - 8, 16, 16, { tone: s.tone, fill: 0.7, width: 1 });
		e[`lt${s.key}`] = text(x + 26, y + i * 28, s.name, { size: 15, anchor: 'start', bold: false });
	});
	return e;
}

/** Common-idea tag. */
const tag = (x: number, y: number, w: number, claim: string, id = 'tag'): Entities => ({
	[`${id}Box`]: rect(x, y, w, 76, { tone: 'error', fill: 0.1, width: 1.5 }),
	[`${id}Head`]: text(x + w / 2, y + 20, 'COMMON IDEA', { size: 14, tone: 'error' }),
	[`${id}Text`]: text(x + w / 2, y + 52, claim, { size: 17 })
});

// ── Step 1: the everyday picture ────────────────────────────────────────────
function everyday(): Entities {
	return {
		batt: rect(130, 180, 100, 170, { width: 3 }),
		battTop: rect(160, 166, 40, 14, { width: 2, tone: 'ink', fill: 0.6 }),
		battLow: rect(136, 330, 88, 14, { tone: 'error', fill: 0.7, width: 1 }),
		battL: text(180, 385, 'phone battery: 2%', { size: 16 }),
		...tag(40, 60, 300, '“The energy got used up.”', 'tagA'),
		plant: rect(470, 250, 180, 100, { tone: 'muted', fill: 0.35, width: 2 }),
		roof: polygon([470, 250, 530, 215, 530, 250, 590, 215, 590, 250], {
			tone: 'muted',
			fill: 0.35,
			width: 2
		}),
		chim: rect(610, 170, 26, 80, { tone: 'muted', fill: 0.5, width: 2 }),
		smoke: counter(635, 150, { r: 12, tone: 'muted', opacity: 0.35 }),
		pylon: segment(650, 290, 760, 290, { width: 3, tone: 'given' }),
		plantL: text(560, 385, 'power station', { size: 16 }),
		...tag(440, 60, 330, '“Power stations make energy.”', 'tagB')
	};
}

// ── Step 2 and 8: three moments, one total ──────────────────────────────────
function threeMoments(): Entities {
	return {
		...legend(560, 90),
		...stack('s1', 160, [98, 0, 0], 'box on the shelf'),
		...stack('s2', 310, [49, 49, 0], 'halfway down'),
		...stack('s3', 460, [0, 0, 98], 'after it lands'),
		same: segment(120, BASE - TOTAL * PX_J, 500, BASE - TOTAL * PX_J, {
			width: 2,
			dashed: true,
			tone: 'result'
		}),
		sameL: text(650, 250, 'same total every time', { size: 18, tone: 'result' })
	};
}

// ── Steps 3–5: the box ──────────────────────────────────────────────────────
const FLOOR = 380;
const PX_M = 80;
const BOX = 40;

function scene(
	h: number,
	opts: { shelf?: boolean; landed?: boolean; person?: boolean } = {}
): Entities {
	const y = FLOOR - BOX - h * PX_M;
	const e: Entities = {
		floor: segment(30, FLOOR, 470, FLOOR, { width: 4, tone: 'teal' }),
		shelf: rect(120, FLOOR - 2 * PX_M, 130, 10, { tone: 'given', fill: 0.6, width: 1.5 }),
		shelfLeg: segment(130, FLOOR - 2 * PX_M + 10, 130, FLOOR, { width: 4, tone: 'given' }),
		box: rect(opts.shelf ? 190 : 290, y, BOX, BOX, { tone: 'given', fill: 0.7, width: 2 }),
		boxL: text(opts.shelf ? 210 : 310, y - 18, '5 kg', { size: 15 })
	};
	if (opts.person) e.lifter = counter(360, FLOOR - 50, { style: 'person', r: 50, tone: 'blue' });
	return e;
}

function fall(hRaw: number) {
	const h = Math.min(2, Math.max(0, Math.round(hRaw * 4) / 4));
	const gp = 49 * h;
	const ke = TOTAL - gp;
	const v = Math.sqrt(2 * 9.8 * (2 - h));
	const e: Entities = {
		...scene(h),
		hArrow:
			h > 0
				? segment(350, FLOOR, 350, FLOOR - h * PX_M, { width: 2, arrow: 'both', tone: 'blue' })
				: segment(350, FLOOR, 350, FLOOR - 1, { width: 2, tone: 'blue', alpha: 0 }),
		hL: text(362, FLOOR - (Math.max(h, 0.25) * PX_M) / 2, `${h} m`, {
			size: 16,
			anchor: 'start',
			tone: 'blue'
		}),
		...stack('s', 520, [gp, ke, 0], 'energy now'),
		...legend(580, 120)
	};
	// Velocity arrow beside the box, from its top, 6 units per m/s (fits beside it).
	const top = FLOOR - BOX - h * PX_M;
	if (h < 2)
		e.vel = segment(272, top, 272, top + 6 * v, { width: 4, arrow: 'end', tone: 'accent' });
	return {
		scene: { entities: e },
		metrics: {
			h: `${h} m`,
			gp: `${Math.round(gp * 10) / 10} J`,
			ke: `${Math.round(ke * 10) / 10} J`,
			v: `${Math.round(v * 100) / 100} m/s`
		}
	};
}

/** Spread-out heat: faint dots scattered over a region. */
function dots(prefix: string, x0: number, y0: number, w: number, h: number, n: number): Entities {
	const e: Entities = {};
	for (let i = 0; i < n; i++) {
		// A fixed pseudo-random scatter, the same on every render.
		const frac = (v: number) => v - Math.floor(v);
		const fx = frac(Math.sin(i * 12.9898 + 1) * 43758.5453);
		const fy = frac(Math.sin(i * 78.233 + 2) * 43758.5453);
		e[`${prefix}${i}`] = counter(x0 + 8 + fx * (w - 16), y0 + 8 + fy * (h - 16), {
			r: 5,
			tone: 'error',
			opacity: 0.45
		});
	}
	return e;
}

// ── Step 6: a braking car and a power station ───────────────────────────────
function realWorld(): Entities {
	return {
		road: segment(30, 330, 380, 330, { width: 4 }),
		car: rect(80, 260, 180, 45, { tone: 'blue', fill: 0.4, width: 2 }),
		cab: polygon([110, 260, 135, 222, 210, 222, 235, 260], { tone: 'blue', fill: 0.2, width: 2 }),
		disc1: circle(120, 308, 20, { tone: 'error', filled: true }),
		disc2: circle(225, 308, 20, { tone: 'error', filled: true }),
		v: segment(270, 245, 350, 245, { width: 4, arrow: 'end', tone: 'accent' }),
		vL: text(310, 222, '20 m/s', { size: 16, tone: 'accent' }),
		carCalc: panel(
			30,
			40,
			350,
			[
				'1200 kg at 20 m/s (72 km/h)',
				'kinetic: $\\tfrac12 \\times 1200 \\times 20^2$',
				'$= 240\\,000$ J → hot brakes'
			],
			{ title: 'BRAKING TO A STOP', size: 16, highlight: 2 }
		),
		hot: text(175, 375, 'brakes heat up', { size: 16, tone: 'error' }),
		inBar: rect(470, BASE - 200, 60, 200, { tone: 'muted', fill: 0.6, width: 1.5 }),
		inL: text(500, BASE + 26, 'fuel in: 100 J', { size: 15 }),
		elec: rect(620, BASE - 70, 60, 70, { tone: 'blue', fill: 0.7, width: 1.5 }),
		heat: rect(620, BASE - 200, 60, 130, { tone: 'error', fill: 0.7, width: 1.5 }),
		elecL: text(690, BASE - 46, 'about 35 J', { size: 15, anchor: 'start', tone: 'blue' }),
		elecL2: text(690, BASE - 24, 'electrical', { size: 15, anchor: 'start', tone: 'blue' }),
		heatL: text(690, BASE - 150, 'about 65 J', { size: 15, anchor: 'start', tone: 'error' }),
		heatL2: text(690, BASE - 128, 'heat', { size: 15, anchor: 'start', tone: 'error' }),
		arrow: segment(540, BASE - 100, 610, BASE - 100, { width: 3, arrow: 'end' }),
		plantT: text(600, 140, 'a power station', { size: 17 })
	};
}

// ── Step 7: concentrated against spread out ─────────────────────────────────
function spread(): Entities {
	return {
		fuel: rect(90, 150, 140, 180, { tone: 'error', fill: 0.75, width: 2 }),
		fuelT: text(160, 240, '100 J', { size: 22 }),
		fuelL: text(160, 370, 'packed in fuel: useful', { size: 16 }),
		arrow: segment(270, 240, 380, 240, { width: 4, arrow: 'end', tone: 'muted' }),
		arrowL: text(325, 205, 'by itself', { size: 15, tone: 'muted' }),
		room: rect(410, 90, 360, 260, { tone: 'muted', fill: 0.04, dashed: true, width: 1.5 }),
		...dots('d', 410, 90, 360, 260, 40),
		roomT: text(590, 70, '100 J', { size: 20 }),
		roomL: text(590, 380, 'spread as warmth: hard to use', { size: 16 }),
		back: text(325, 300, 'back? very hard', { size: 15, tone: 'error' })
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['conservation-of-energy', 'potential-energy', 'kinetic-energy', 'efficiency'],
	lesson: {
		id: 'energy-is-never-used-up',
		title: 'Energy is never used up (so what runs out?)',
		summary:
			'Batteries go flat and fuel burns away, yet physics says energy can never be destroyed. Follow 98 joules from start to finish and see where it really goes.',
		level: 'beginner',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what conservation of energy really says', step: 2 },
			{ text: 'Follow energy from one store to another as a box falls', step: 4 },
			{ text: 'Find where “used up” energy goes', step: 5 },
			{ text: 'Explain what an energy crisis is really short of', step: 7 }
		],
		metrics: [
			{ key: 'h', label: 'Height' },
			{ key: 'gp', label: 'Gravitational' },
			{ key: 'ke', label: 'Kinetic' },
			{ key: 'v', label: 'Speed' }
		],
		steps: [
			{
				short: 'The usual picture',
				chapter: 'problem',
				title: 'Where does the energy go?',
				body: [
					'Your phone battery goes from full to almost empty. We say the energy was <b>used up</b>. A power station, we say, <b>makes</b> energy.',
					'Physics says neither is true. Energy cannot be destroyed, and it cannot be made. So where does it go, and why do we keep needing more?'
				],
				changes: ['+ a flat phone battery', '+ a power station', '+ two common ideas'],
				scene: { entities: everyday() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'The total never changes',
				body: [
					'The law of conservation of energy: <b>energy is never made or destroyed; it only moves from one store to another, and the total stays the same.</b>',
					'A <i>store</i> is a way energy is held: in height (gravitational), in movement (kinetic), as heat (thermal), in fuel and food (chemical). The bars show a box that falls off a shelf: three moments, one total.'
				],
				callout: {
					kind: 'insight',
					text: 'Energy is measured in joules (J). Whatever happens, the joules can be counted again afterwards, and none are missing.'
				},
				changes: ['− battery and power station', '+ energy bars for a falling box'],
				scene: { entities: threeMoments() }
			},
			{
				short: 'Lift the box',
				chapter: 'derive',
				title: 'Lifting stores energy in height',
				body: [
					'You lift a 5 kg box onto a shelf 2 m up. The energy in its gravitational store grows by $mgh = 5 \\times 9.8 \\times 2 =$ <b>98 J</b>, about 100 J.',
					'Those joules came from the chemical store of the food in your body. (Your muscles also warm up while you lift: that energy is not lost either, just not counted here.)'
				],
				changes: ['− the three bars', '+ you, a shelf and a 5 kg box', '+ the gravitational store'],
				metrics: { h: '2 m', gp: '98 J', ke: '0 J', v: '0 m/s' },
				scene: {
					entities: {
						...scene(2, { shelf: true, person: true }),
						...stack('s', 520, [98, 0, 0], 'energy now'),
						...legend(580, 120),
						calc: panel(260, 30, 230, ['$mgh = 5 \\times 9.8 \\times 2$', '$= 98$ J'], {
							title: 'GRAVITATIONAL STORE',
							size: 17,
							highlight: 1
						})
					}
				}
			},
			{
				short: 'Let it fall',
				chapter: 'explore',
				title: 'Height turns into speed',
				body: [
					'The box slides off and falls. Drag the slider to move it down. The gravitational bar shrinks, and the kinetic bar grows by exactly as much.',
					'The total stays 98 J at every height (ignoring air resistance). Just before it lands, all 98 J are kinetic: the box moves at about 6.3 m/s.'
				],
				changes: ['− you', '+ a height slider', '~ the bar splits into two stores'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'h', label: 'Height of the box (m)', min: 0, max: 2, step: 0.25, value: 1 }
					]
				},
				metrics: fall(1).metrics,
				scene: fall(1).scene,
				live: (vars) => fall(Number(vars.h))
			},
			{
				short: 'Thud',
				chapter: 'explore',
				title: 'The landing: where “used up” energy goes',
				body: [
					'The box hits the floor and stops. Its 98 J of movement have not vanished. They went into <b>heat</b> (the box and floor warm a little) and into the sound of the thud, which also ends up as heat.',
					'The heat spreads out into the floor and the air. The warming is far too small to feel, but all 98 J are still there.'
				],
				changes: ['~ the box on the floor', '~ the bar is all thermal now', '+ heat spreading out'],
				metrics: { h: '0 m', gp: '0 J', ke: '0 J', v: '0 m/s' },
				scene: {
					entities: {
						...scene(0),
						...dots('d', 200, 300, 260, 80, 16),
						...stack('s', 520, [0, 0, 98], 'energy now'),
						...legend(580, 120),
						thud: text(310, 260, 'thud', { size: 18, tone: 'error' })
					}
				}
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'Brakes and power stations',
				body: [
					'A 1200 kg car at 20 m/s (72 km/h) has 240 000 J of kinetic energy. To stop, the brakes turn all of it into heat. If it all went into 10 kg of steel brake discs, they would warm by <b>roughly 50 °C</b>.',
					'A power station makes no energy. It moves it from fuel (or wind, water or sunlight) into electricity. A typical fuel-burning plant turns only roughly a third to a half of it into electricity; the rest leaves as heat.'
				],
				changes: ['− the box', '+ a braking car', '+ where a power station’s energy goes'],
				scene: { entities: realWorld() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'So what are we running out of?',
				body: [
					'Energy is never used up, but it does <b>spread out</b>. Packed into fuel, a battery or a raised box, it is easy to use. Spread out as warmth in the air, it is the same number of joules, but almost impossible to gather back and use.',
					'So an “energy crisis” is a shortage of <b>useful</b> energy: fuel, electricity, stored energy. “Saving energy” means not letting it spread out for nothing.'
				],
				callout: {
					kind: 'warn',
					text: 'Energy is not used up, and power stations do not make it. And conservation does not mean you can get it all back: energy spreads out by itself, but does not gather back together by itself.'
				},
				changes: ['− car and power station', '+ packed energy against spread-out energy'],
				scene: { entities: spread() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Energy is never made or destroyed; it moves between stores, and the total stays the same.</li><li>Lifting 5 kg by 2 m stores 98 J; falling turns it into kinetic energy, then heat.</li><li>“Used up” energy has spread out, mostly as heat.</li><li>What runs out is useful, concentrated energy, not energy itself.</li></ul>'
				],
				changes: ['+ the three moments again'],
				scene: { entities: threeMoments() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'Your phone battery goes from 100% to 0%. What happened to most of the energy?',
				choices: [
					{ text: 'It was destroyed as the phone used it' },
					{ text: 'It spread out as heat in the phone and the air around it', correct: true },
					{ text: 'It is still in the battery, but locked' },
					{ text: 'It turned into electric charge that was used up' }
				],
				explain:
					'The screen’s light and the speaker’s sound end up as heat too, so the energy ends up spread out as a tiny warming of the surroundings.'
			},
			{
				kind: 'choice',
				question:
					'A 5 kg box falls 2 m from a shelf, with no air resistance. How much kinetic energy does it have just before it lands?',
				choices: [
					{ text: '9.8 J' },
					{ text: '49 J' },
					{ text: '98 J', correct: true },
					{ text: '196 J' }
				],
				explain:
					'All of the 98 J in the gravitational store ($5 \\times 9.8 \\times 2$) has moved into the kinetic store.'
			},
			{
				kind: 'choice',
				question: 'If energy is never destroyed, why do people still talk about an energy crisis?',
				choices: [
					{
						text: 'Useful, concentrated energy runs low: once spread out as heat, energy is very hard to use again',
						correct: true
					},
					{ text: 'Because energy really is destroyed in power stations' },
					{ text: 'Because each use destroys a little of the energy' }
				],
				explain:
					'The joules are all still there, but spread out as warmth they can no longer easily do useful jobs.'
			}
		]
	}
};

export default study;
