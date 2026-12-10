import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/solar-panel-roof.md
 * No physics kit yet: the left half is a house (walls and door rects, a
 * trapezoid roof polygon, ground segment at y 380) with ten panel slots on
 * the roof in two rows of five (p0…p9, bottom row first: dashed outlines
 * when empty, filled blue when a panel is there) and the Sun (filled circle)
 * with two ray arrows. The right half (x 450–770) holds the working.
 *
 * Numbers (checked with python3): sunlight on a 2 m² panel 1000 × 2 = 2000 W;
 * at 20%, 400 W out and 1600 W heats the panel. 400 W × 5 h = 2 kWh a day,
 * 60 kWh a month. Home: 300 ÷ 30 = 10 kWh a day → 10 ÷ 2 = 5 panels = 2 kW on
 * 10 m²; 2000 ÷ 230 = 8.70 A. n panels: 60n kWh a month, 0.4n kW. Trap:
 * 400 × 12 × 30 = 144 kWh. Day curve 1000 sin³(π(t − 6)/12): area
 * 1000 × 12 × 4/(3π) = 5093 Wh per m², about 5 full-sun hours.
 */

type Entities = Record<string, Entity>;

const PANEL_W = 400; // W per panel in full sun
const MONTH = 60; // kWh per panel per month
const NEED = 300; // kWh the home uses a month

// ── The house ───────────────────────────────────────────────────────────────
const GROUND = 380;
const ROOF_TOP = 160;
const EAVES = 250;
const SLANT = 50 / 90; // the roof's sides move out 50 units over its 90 units of height
const roofL = (y: number) => 140 - (y - ROOF_TOP) * SLANT;
const roofR = (y: number) => 320 + (y - ROOF_TOP) * SLANT;

/** Corners of slot i (0–4 bottom row, 5–9 top row), as a flat point list. */
function slot(i: number): number[] {
	const [yt, yb] = i < 5 ? [210, 242] : [172, 204];
	const c = i % 5;
	const corners = (y: number) => {
		const l = roofL(y) + 12;
		const w = (roofR(y) - 12 - l - 16) / 5;
		return [l + c * (w + 4), l + c * (w + 4) + w];
	};
	const [tl, tr] = corners(yt);
	const [bl, br] = corners(yb);
	return [tl!, yt, tr!, yt, br!, yb, bl!, yb];
}

/** House, Sun and ten slots with the first n holding panels. */
function house(n: number): Entities {
	const e: Entities = {
		sunL: text(30, 40, 'sunlight: about 1000 W per m²', { size: 16, anchor: 'start' }),
		sun: circle(372, 62, 24, { tone: 'accent', filled: true }),
		ray1: segment(352, 84, 312, 146, { width: 2.5, arrow: 'end', tone: 'accent' }),
		ray2: segment(370, 94, 356, 150, { width: 2.5, arrow: 'end', tone: 'accent' }),
		roof: polygon([140, ROOF_TOP, 320, ROOF_TOP, 370, EAVES, 90, EAVES], {
			tone: 'muted',
			fill: 0.2,
			width: 2
		}),
		walls: rect(115, EAVES, 250, GROUND - EAVES, { tone: 'muted', fill: 0.1, width: 2 }),
		door: rect(220, 320, 40, GROUND - 320, { tone: 'muted', fill: 0.35, width: 2 }),
		ground: segment(30, GROUND, 410, GROUND, { width: 3, tone: 'muted' }),
		homeL: text(220, 408, 'home: 300 kWh a month', { size: 16, tone: 'given' })
	};
	for (let i = 0; i < 10; i++)
		e[`p${i}`] =
			i < n
				? polygon(slot(i), { tone: 'blue', fill: 0.7, width: 1.5 })
				: polygon(slot(i), { tone: 'muted', fill: 0, width: 1.2, dashed: true });
	return e;
}

const RX = 450; // left edge of the right-hand working
const RW = 320;

const known = (): Entities => ({
	known: panel(
		RX,
		60,
		RW,
		[
			'home uses 300 kWh a month',
			'sunlight: about 1000 W per m²',
			'one panel: 2 m², 20% efficient',
			'panels needed: ?'
		],
		{ title: 'What we know', size: 16, lineH: 32, highlight: 3 }
	)
});

/** A labelled bar on a fixed scale: `scale` units per W or kWh. */
function bar(id: string, y: number, value: number, scale: number, label: string, tone: Tone) {
	return {
		[`${id}L`]: text(RX, y, label, { size: 16, anchor: 'start', tone }),
		[id]: rect(RX, y + 14, Math.max(2, value * scale), 24, {
			tone,
			fill: 0.6,
			width: 1.5
		})
	};
}

// ── Step 4: sunlight through the day ─────────────────────────────────────────
const FD: Frame = { x: 510, y: 60, w: 250, h: 150, xmin: 6, xmax: 18, ymin: 0, ymax: 1000 };
const sunlight = (t: number) => 1000 * Math.max(0, Math.sin((Math.PI * (t - 6)) / 12)) ** 3;

function day(): Entities {
	return {
		dayAx: axes(FD, {
			xstep: 3,
			ystep: 500,
			xlabel: 'time of day (h)',
			ylabel: 'sunlight (W per m²)'
		}),
		dayCurve: plot(FD, sample(FD, sunlight, 120), { tone: 'accent', width: 3 }),
		fullSun: polygon([9.5, 0, 14.5, 0, 14.5, 1000, 9.5, 1000], {
			frame: FD,
			tone: 'result',
			fill: 0.08,
			dashed: true,
			width: 1.5
		}),
		fullSunL: text(sx(FD, 12), sy(FD, 0) + 58, '5 full-sun hours: same area', {
			size: 15,
			tone: 'result'
		}),
		dayCalc: panel(
			RX,
			300,
			RW,
			['a day: $400 \\text{ W} \\times 5 \\text{ h} = 2$ kWh', 'a month: $2 \\times 30 = 60$ kWh'],
			{ title: 'One panel', size: 16, lineH: 34, highlight: 1 }
		)
	};
}

// ── Step 5: fill the roof ────────────────────────────────────────────────────
const KWH = 300 / 600; // scene units per kWh (600 kWh fills 300 units)

function fill(n: number) {
	const made = MONTH * n;
	const kw = Math.round(PANEL_W * n) / 1000;
	const cover =
		made < NEED
			? `covers ${Math.round((made / NEED) * 100)}% of the home’s units`
			: made === NEED
				? 'covers all of the home’s units'
				: `all covered, ${made - NEED} kWh spare`;
	return {
		scene: {
			entities: {
				...house(n),
				...bar('make', 70, made, KWH, `panels make: ${made} kWh a month`, 'result'),
				...bar('use', 150, NEED, KWH, 'home uses: 300 kWh a month', 'given'),
				need: segment(RX + NEED * KWH, 74, RX + NEED * KWH, 200, {
					width: 1.5,
					dashed: true,
					tone: 'given'
				}),
				fillKw: text(RX, 260, `${n} panel${n === 1 ? '' : 's'} × 400 W = ${kw} kW`, {
					size: 18,
					anchor: 'start'
				}),
				fillCover: text(RX, 300, cover, {
					size: 18,
					anchor: 'start',
					tone: made >= NEED ? 'result' : 'ink'
				})
			}
		},
		metrics: { pp: '400 W', n, P: `${kw} kW`, E: `${made} kWh` }
	};
}

const doneMetrics = { pp: '400 W', n: 5, P: '2 kW', E: '300 kWh' };

const study: CaseStudyInput = {
	category: 'energy',
	uses: ['power', 'efficiency', 'electrical-power'],
	lesson: {
		id: 'solar-panel-roof',
		title: 'How many solar panels does a home need?',
		summary:
			'Sunlight pours about 1000 W onto every square metre of a roof. Work out how much of it a panel turns into electricity, and how many panels cover a home’s monthly units.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'pp', label: 'One panel' },
			{ key: 'n', label: 'Panels' },
			{ key: 'P', label: 'Total power' },
			{ key: 'E', label: 'Per month' }
		],
		steps: [
			{
				short: 'Panels on a roof',
				chapter: 'problem',
				title: 'How many panels does this home need?',
				body: [
					'This home uses about <b>300 units a month</b>. One unit is one kilowatt-hour (kWh), so that is 10 kWh a day.',
					'Each solar panel is about 2 m² and turns about 20% of the sunlight on it into electricity. How many panels does the roof need?'
				],
				changes: ['+ a house with an empty roof', '+ what we know'],
				metrics: { pp: '?', n: '?', P: '?', E: '?' },
				scene: {
					entities: {
						...house(0),
						ask: text(230, 136, '? panels', { size: 20, tone: 'unknown' }),
						...known()
					}
				}
			},
			{
				short: 'One panel',
				chapter: 'predict',
				title: 'What does one panel give?',
				body: [
					'Full sunlight brings about 1000 W to every square metre. One panel covers 2 m² and is 20% efficient.'
				],
				revealBody: [
					'<b>400 W</b>: 20% of the 2000 W of sunlight on the panel. The next step follows the rest.'
				],
				changes: ['+ one panel', '~ (after you answer) its power'],
				metrics: { pp: '?', n: 1, P: '?', E: '?' },
				predict: {
					question: 'How much electrical power does one panel give in full sun?',
					choices: [
						{
							text: '2000 W: all the sunlight that lands on it',
							hint: 'That is the sunlight going in. A panel is only about 20% efficient, so most of it never becomes electricity.'
						},
						{
							text: '1000 W: sunlight is 1000 W',
							hint: '1000 W lands on each square metre. The panel is 2 m², and only 20% of the light becomes electricity.'
						},
						{
							text: '200 W: 20% of 1000 W',
							hint: 'Close! But 1000 W is for one square metre, and the panel covers 2 m².'
						},
						{ text: '400 W', correct: true }
					]
				},
				scene: {
					entities: {
						...house(1),
						...known(),
						one: text(RX, 270, 'one panel in full sun: ? W', {
							size: 18,
							anchor: 'start',
							tone: 'unknown'
						})
					}
				},
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: {
										...house(1),
										...known(),
										one: text(RX, 270, 'one panel in full sun: 400 W', {
											size: 18,
											anchor: 'start',
											tone: 'result'
										})
									}
								},
								metrics: { pp: '400 W', n: 1, P: '?', E: '?' }
							}
						: {}
			},
			{
				short: 'Useful out',
				chapter: 'derive',
				title: 'Where the sunlight goes',
				body: [
					'The sunlight brings $1000 \\times 2 = 2000$ W to the panel. Efficiency is useful out ÷ total in, so useful out = efficiency × total in: $0.20 \\times 2000 =$ <b>400 W</b> of electricity.',
					'The other 1600 W is not lost: it warms the panel and the air around it. That is why panels feel hot on a sunny day.'
				],
				callout: {
					kind: 'concept',
					text: '$400 + 1600 = 2000$ W: energy in equals energy out. Efficiency only says how much of it is useful.'
				},
				changes: ['− what we know', '+ the panel’s power worked out', '+ bars: in, useful, wasted'],
				metrics: { pp: '400 W', n: 1, P: '400 W', E: '?' },
				scene: {
					entities: {
						...house(1),
						calc: panel(
							RX,
							40,
							RW,
							[
								'sunlight in: $1000 \\times 2 = 2000$ W',
								'efficiency: 20% $= 0.20$',
								'useful out: $0.20 \\times 2000 = 400$ W',
								'wasted: $2000 - 400 = 1600$ W'
							],
							{ title: 'One panel in full sun', size: 16, lineH: 32, highlight: 2 }
						),
						...bar('in', 236, 2000, 0.15, 'sunlight in: 2000 W', 'accent'),
						...bar('out', 300, 400, 0.15, 'electricity: 400 W', 'result'),
						...bar('waste', 364, 1600, 0.15, 'heats the panel: 1600 W', 'muted')
					}
				}
			},
			{
				short: 'Hours of sun',
				chapter: 'derive',
				title: 'From watts to units',
				body: [
					'The Sun is only near full strength around noon. Over a whole day, a panel collects about as much as <b>5 hours of full sun</b> (a typical figure for sunny places, much of India included).',
					'Energy = power × time: $400 \\text{ W} \\times 5 \\text{ h} = 2000$ Wh $= 2$ kWh a day. In 30 days, one panel makes $2 \\times 30 = 60$ kWh: 60 units.'
				],
				callout: {
					kind: 'warn',
					text: 'Daylight lasts about 12 hours, but don’t multiply by 12. That gives $400 \\times 12 \\times 30 = 144$ kWh a month, more than twice the truth. Morning and evening sunlight is weak and slanted, and some days are cloudy.'
				},
				changes: ['− bars', '+ sunlight through the day', '+ one panel’s energy a day and a month'],
				metrics: { pp: '400 W', n: 1, P: '400 W', E: '60 kWh' },
				scene: { entities: { ...house(1), ...day() } }
			},
			{
				short: 'Fill the roof',
				chapter: 'explore',
				title: 'Add panels until the home is covered',
				body: [
					'Drag the slider to put panels on the roof. Each one adds 400 W in full sun and 60 kWh a month.',
					'Find the smallest number of panels that makes as many units as the home uses.'
				],
				changes: ['− graph', '+ panels you choose', '+ bars: panels make, home uses'],
				metrics: fill(2).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'n', label: 'Panels', min: 1, max: 10, step: 1, value: 2 }]
				},
				scene: fill(2).scene,
				live: (vars) => fill(Math.min(10, Math.max(1, Math.round(Number(vars.n) || 1))))
			},
			{
				short: 'Five panels',
				chapter: 'derive',
				title: 'Five panels: 2 kW',
				body: [
					'The home needs 10 kWh a day and one panel makes 2 kWh, so it needs $10 \\div 2 =$ <b>5 panels</b>: 2 kW of panels on 10 m² of roof.',
					'At noon the inverter sends 2000 W into the home’s 230 V wiring. From $P = V \\times I$, the current is $2000 \\div 230 \\approx 8.7$ A: about the same as a geyser draws.'
				],
				callout: {
					kind: 'insight',
					text: 'Those 300 units would cost about ₹2,100 a month at a typical ₹7 a unit. In practice installers add a little extra for losses and cloudy weeks.'
				},
				changes: ['− slider and bars', '+ the count worked out', '+ the current at noon'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...house(5),
						calc: panel(
							RX,
							40,
							RW,
							[
								'needed a day: $300 \\div 30 = 10$ kWh',
								'one panel a day: 2 kWh',
								'panels: $10 \\div 2 = 5$',
								'$5 \\times 400$ W $= 2000$ W $= 2$ kW',
								'roof area: $5 \\times 2 = 10$ m²',
								'at noon: $I = 2000 \\div 230 \\approx 8.7$ A'
							],
							{ title: 'The home’s roof', size: 16, lineH: 34, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>One 2 m² panel at 20%: $0.20 \\times 2000 = 400$ W in full sun; the rest heats the panel.</li><li>Energy = power × time: about 5 full-sun hours a day gives 2 kWh, or 60 kWh a month.</li><li>300 units a month ÷ 60 = 5 panels = 2 kW, sending about 8.7 A at 230 V at noon.</li><li>Use full-sun hours, not hours of daylight.</li><li>Physics used: power; efficiency; electrical power.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'In a cloudier place with 3 full-sun hours a day, each panel makes only 36 kWh a month, and the same home needs 9 panels.'
				},
				changes: ['− the working', '+ the sizing rules'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...house(5),
						rules: panel(
							RX - 20,
							60,
							RW + 20,
							[
								'power = sunlight × area × efficiency',
								'energy = power × full-sun hours',
								'panels = units needed ÷ units/panel'
							],
							{ title: 'Sizing solar panels', size: 15, lineH: 34 }
						)
					}
				}
			}
		]
	}
};

export default study;
