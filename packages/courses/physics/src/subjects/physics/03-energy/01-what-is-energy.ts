import type { Entity, Tone } from '@dfs/engine';
import {
	card,
	circle,
	counter,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-energy/01-what-is-energy.md
 * No physics kit yet: the skate ramp and the hill are polygons, the skater is
 * a `person` counter (id `sk`) placed on the ramp curve for a given height,
 * and the energy bars are outline + filled rectangles (ids barG/barK/barT and
 * fillG/fillK/fillT), so they grow and shrink between steps.
 *
 * Model: skater + board 50 kg on a 2 m ramp, g = 9.8 m/s². Gravitational
 * store = 490h J (980 J at the top). With no friction the kinetic store is
 * 980 − 490h J. On a real ramp 98 J goes to thermal stores each crossing.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const MASS = 50;
const TOP = 2;
const PER_M = MASS * G; // 490 J for each metre of height
const E0 = PER_M * TOP; // 980 J
const LOSS = E0 / 10; // 98 J per crossing

const J = (v: number) => `${Math.round(v)} J`;
/** "1 m", "1.8 m" */
const m = (h: number) => `${Number(h.toFixed(1))} m`;
const speed = (h: number) => Math.sqrt(2 * G * (TOP - h));

// ── The ramp ────────────────────────────────────────────────────────────────
const CX = 220;
const HALF = 180;
const RAMP_TOP = 140;
const RAMP_LOW = 380;
const PX_PER_M = (RAMP_LOW - RAMP_TOP) / TOP; // 120
const curveY = (x: number) => RAMP_LOW - (RAMP_LOW - RAMP_TOP) * ((x - CX) / HALF) ** 2;
/** Scene x of the ramp surface at height h, on the left (−1) or right (+1) side. */
const xAt = (h: number, side: -1 | 1) => CX + side * HALF * Math.sqrt(Math.max(0, h) / TOP);

function ramp(): Entities {
	const pts: number[] = [];
	for (let x = CX - HALF; x <= CX + HALF; x += 15) pts.push(x, Number(curveY(x).toFixed(1)));
	pts.push(CX + HALF, 400, CX - HALF, 400);
	return {
		ramp: polygon(pts, { tone: 'muted', fill: 0.3, width: 2 }),
		topLine: segment(CX - HALF, RAMP_TOP, CX + HALF, RAMP_TOP, {
			width: 2,
			dashed: true,
			tone: 'muted'
		}),
		topL: text(CX, RAMP_TOP - 16, '2 m', { size: 16, tone: 'muted' }),
		lowL: text(CX, 418, '0 m', { size: 15, tone: 'muted', bold: false })
	};
}

/** The skater standing on the ramp at height h. */
function skater(id: string, h: number, side: -1 | 1, alpha = 1): Entities {
	const x = xAt(h, side);
	const y = RAMP_LOW - h * PX_PER_M;
	return { [id]: counter(x, y - 22, { r: 22, style: 'person', tone: 'accent', alpha }) };
}

// ── Energy bars ─────────────────────────────────────────────────────────────
const BAR_X = 440;
const BAR_W = 320;
const BAR_ROWS: [key: 'G' | 'K' | 'T', name: string, y: number, tone: Tone][] = [
	['G', 'Gravitational', 150, 'blue'],
	['K', 'Kinetic', 215, 'accent'],
	['T', 'Thermal', 280, 'muted']
];

/** Three bars on a scale of `max` joules; a value of null shows "?". */
function bars(vals: { G: number; K: number; T: number | null }, max = E0, total = max): Entities {
	const out: Entities = {
		barsTitle: text(BAR_X + BAR_W / 2, 105, 'Energy stores', { size: 18 })
	};
	for (const [key, name, y, tone] of BAR_ROWS) {
		const v = vals[key];
		out[`name${key}`] = text(BAR_X, y, name, { size: 16, anchor: 'start' });
		out[`val${key}`] = text(BAR_X + BAR_W, y, v === null ? '? J' : J(v), {
			size: 16,
			anchor: 'end',
			tone: v === null ? 'unknown' : tone
		});
		out[`bar${key}`] = rect(BAR_X, y + 12, BAR_W, 24, { tone: 'muted', fill: 0, width: 1.5 });
		if (v !== null && v > 0)
			out[`fill${key}`] = rect(BAR_X, y + 12, (BAR_W * v) / max, 24, {
				tone,
				fill: 0.6,
				width: 1.5
			});
	}
	out.total = text(BAR_X + BAR_W / 2, 350, `Total: ${J(total)}`, { size: 20 });
	return out;
}

const energy = (
	G0: number | string,
	K: number | string,
	T: number | string,
	total: number | string
) => {
	const f = (v: number | string) => (typeof v === 'number' ? J(v) : v);
	return { grav: f(G0), kin: f(K), therm: f(T), total: f(total) };
};

// ── Step 4: roll down ───────────────────────────────────────────────────────
function rollDown(h: number) {
	const Gs = PER_M * h;
	return {
		scene: {
			entities: {
				...ramp(),
				...skater('sk', h, -1),
				read: text(CX, 60, `height ${m(h)} · speed ${speed(h).toFixed(1)} m/s`, {
					size: 18,
					tone: 'accent'
				}),
				...bars({ G: Gs, K: E0 - Gs, T: 0 })
			}
		},
		metrics: energy(Gs, E0 - Gs, 0, E0)
	};
}

// ── Step 6: a real ramp ─────────────────────────────────────────────────────
type Moment = '0' | '1' | '5' | '10';
function realRide(n: number) {
	const T = LOSS * n;
	const h = (E0 - T) / PER_M; // 2 − 0.2n m
	const side: -1 | 1 = n % 2 === 0 ? -1 : 1;
	return {
		scene: {
			entities: {
				...ramp(),
				...skater('sk', h, side),
				read: text(CX, 60, h > 0 ? `highest point: ${m(h)}` : 'stopped at the bottom', {
					size: 18,
					tone: 'accent'
				}),
				...bars({ G: E0 - T, K: 0, T })
			}
		},
		metrics: energy(E0 - T, 0, T, E0)
	};
}

// ── Step 7: four ways energy moves ──────────────────────────────────────────
const TRANSFERS: [from: string, way: string, to: string][] = [
	['Gravitational: skater high', 'by a force (Earth’s pull)', 'Kinetic: skater fast'],
	['Chemical: battery', 'by an electric current', 'Kinetic: toy car moving'],
	['Thermal: hot cup of chai', 'by heating', 'Thermal: your hands'],
	['Nuclear: the Sun', 'by radiation (light)', 'Thermal: the ground']
];

function transfers(): Entities {
	const out: Entities = {};
	TRANSFERS.forEach(([from, way, to], i) => {
		const y = 100 + i * 85;
		out[`from${i}`] = card(150, y, from, { w: 250, h: 50, size: 15, tone: 'blue' });
		out[`way${i}`] = segment(285, y, 515, y, { width: 3, arrow: 'end', tone: 'accent' });
		out[`wayL${i}`] = text(400, y - 16, way, { size: 15, tone: 'accent' });
		out[`to${i}`] = card(650, y, to, { w: 250, h: 50, size: 15, tone: 'result' });
	});
	return out;
}

// ── Step 8: a bicycle rolling downhill ──────────────────────────────────────
const BIKE_START = 6000;
const BIKE_KIN = 5400;
const BIKE_HEAT = BIKE_START - BIKE_KIN; // 600 J

/** A bicycle and rider standing on ground level `yb`, centred at x. */
function bike(id: string, x: number, yb: number, alpha: number): Entities {
	const wy = yb - 14;
	return {
		[`${id}W1`]: circle(x - 17, wy, 14, { tone: 'ink', alpha }),
		[`${id}W2`]: circle(x + 17, wy, 14, { tone: 'ink', alpha }),
		[`${id}F1`]: segment(x - 17, wy, x, wy - 16, { width: 3, tone: 'teal', alpha }),
		[`${id}F2`]: segment(x, wy - 16, x + 17, wy, { width: 3, tone: 'teal', alpha }),
		[`${id}R`]: counter(x, yb - 48, { r: 16, style: 'person', tone: 'accent', alpha })
	};
}

function downhill(revealed: boolean) {
	return {
		scene: {
			entities: {
				hill: polygon([40, 150, 100, 150, 330, 380, 420, 380, 420, 400, 40, 400], {
					tone: 'teal',
					fill: 0.3,
					width: 2
				}),
				...bike('top', 66, 150, 0.35),
				...bike('bot', 380, 380, 1),
				topL: text(110, 112, `top: ${BIKE_START} J`, { size: 16, anchor: 'start', tone: 'blue' }),
				botL: text(380, 418, 'bottom', { size: 15, tone: 'muted', bold: false }),
				...bars({ G: 0, K: BIKE_KIN, T: revealed ? BIKE_HEAT : null }, BIKE_START)
			}
		},
		metrics: energy(0, BIKE_KIN, revealed ? BIKE_HEAT : '?', BIKE_START)
	};
}

const lesson: LessonInput = {
	id: 'what-is-energy',
	title: 'Energy: stores and transfers',
	summary:
		'A skater rolls down a ramp and up the other side. Follow her energy from store to store and find the one number that never changes.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-is-physics'],
	metrics: [
		{ key: 'grav', label: 'Gravitational' },
		{ key: 'kin', label: 'Kinetic' },
		{ key: 'therm', label: 'Thermal' },
		{ key: 'total', label: 'Total' }
	],
	goals: [
		{ text: 'Name the main energy stores and give an example of each', step: 3 },
		{ text: 'Follow energy moving between stores as something happens', step: 4 },
		{ text: 'Use the rule that the total energy stays the same', step: 5 },
		{
			text: 'Name the four ways energy moves: force, electric current, heating, radiation',
			step: 7
		}
	],
	steps: [
		{
			short: 'A skater lets go',
			chapter: 'problem',
			title: 'Where does her speed come from?',
			body: [
				'A skater stands at the top of a ramp 2 m high. She lets go. A second later she is zooming across the bottom, then rolling up the other side.',
				'Nobody pushed her. So where did her speed come from? And why do skaters always slow down and stop in the end?'
			],
			changes: ['+ skate ramp, 2 m high', '+ skater at the top', '+ the question'],
			metrics: energy('?', '?', '?', '?'),
			scene: {
				entities: {
					...ramp(),
					...skater('sk', TOP, -1),
					q1: text(600, 150, 'Where does her speed', { size: 24 }),
					q2: text(600, 185, 'come from?', { size: 24 }),
					qT: text(600, 280, '?', { size: 64, tone: 'unknown' })
				}
			}
		},
		{
			short: 'How high?',
			chapter: 'predict',
			title: 'How high up the other side?',
			body: [
				'Imagine a perfect ramp: nothing rubs, and there is no air to push back. The skater lets go from 2 m. How high does she get up the other side?'
			],
			revealBody: [
				'<b>Exactly 2 m.</b> On a perfect ramp she rolls up to the height she started from, stops for a moment, and rolls back, again and again.',
				'Height turned into speed, then speed turned back into height. Something was kept all the way through. Physics calls it <b>energy</b>.'
			],
			changes: [
				'~ question → “No friction, no air”',
				'+ “how high?” over the right edge',
				'~ (after you answer) + faint skater at 2 m on the right'
			],
			metrics: energy('?', '?', '?', '?'),
			predict: {
				question: 'On a perfect ramp, she gets up the other side to…',
				choices: [
					{
						text: 'less than 2 m: her energy gets used up on the way',
						hint: 'On a perfect ramp nothing rubs or pushes back, so nothing takes her energy away.'
					},
					{ text: 'exactly 2 m, where she started', correct: true },
					{
						text: 'more than 2 m: she’s going so fast at the bottom',
						hint: 'Her speed at the bottom came from her height. It can buy back the same height, but not more.'
					},
					{
						text: 'nowhere: she stops at the bottom',
						hint: 'Nothing at the bottom pushes against her, so nothing stops her there.'
					}
				]
			},
			scene: {
				entities: {
					...ramp(),
					...skater('sk', TOP, -1),
					q1: text(600, 150, 'No friction, no air', { size: 22, tone: 'muted' }),
					how: text(CX + HALF - 10, 90, 'how high?', { size: 18, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...ramp(),
									...skater('sk', TOP, -1),
									...skater('skR', TOP, 1, 0.4),
									q1: text(600, 150, 'No friction, no air', { size: 22, tone: 'muted' }),
									how: text(CX + HALF - 10, 80, '2 m ✓', { size: 18, tone: 'result' })
								}
							}
						}
					: {}
		},
		{
			short: 'Energy stores',
			chapter: 'insight',
			title: 'Energy is kept in stores',
			body: [
				'<b>Energy</b> is an amount that physics keeps track of. You can’t see it, but you can measure it. It is held in different <b>stores</b>, and it moves from store to store when things happen.',
				'At the top, the skater’s energy is in her <b>gravitational store</b>, because she is high up. Anything moving has energy in its <b>kinetic store</b>. Energy is measured in <b>joules</b> (J).'
			],
			callout: {
				kind: 'concept',
				text: `Lifting a 100 g apple up 1 m puts about 1 J into its gravitational store. The skater and her board (${MASS} kg) at the top of the 2 m ramp have ${J(E0)}.`
			},
			changes: ['− “how high?”', '+ list of energy stores', `+ “At the top: ${J(E0)}”`],
			metrics: energy(E0, 0, '?', '?'),
			scene: {
				entities: {
					...ramp(),
					...skater('sk', TOP, -1),
					stores: panel(
						440,
						60,
						330,
						[
							'Kinetic: moving things',
							'Gravitational: things lifted up',
							'Elastic: stretched or squashed',
							'Chemical: food, fuel, batteries',
							'Thermal: warm things',
							'Nuclear: the centres of atoms'
						],
						{ title: 'Energy stores', size: 16, lineH: 32 }
					),
					atTop: text(605, 345, `At the top: ${J(E0)}`, { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Roll down',
			chapter: 'explore',
			title: 'From one store to another',
			body: [
				'Drag the slider to roll the skater down. Watch the bars.',
				`As she drops, energy moves from her gravitational store to her kinetic store: less height, more speed. Add the bars at any point and you always get <b>${J(E0)}</b>.`
			],
			callout: {
				kind: 'concept',
				text: 'Our model ignores friction and air for now. Step 6 puts them back.'
			},
			changes: ['− list of stores', '+ energy bars and total', '+ height slider'],
			metrics: rollDown(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'Skater’s height (m)', min: 0, max: 2, step: 0.1, value: 1 }]
			},
			scene: rollDown(1).scene,
			live: (v) => rollDown(Number(v.h))
		},
		{
			short: 'The trade',
			chapter: 'derive',
			title: `Every metre down moves ${J(PER_M)}`,
			body: [
				`Put three moments in a table. At 2 m, all ${J(E0)} is gravitational. At 1 m, it is split: ${J(PER_M)} and ${J(PER_M)}. At the bottom, all ${J(E0)} is kinetic.`,
				`Each metre she drops moves the same ${J(PER_M)} out of one store and into the other. Nothing is added and nothing is lost, so the total can’t change: $490\\ \\text{J} + 490\\ \\text{J} = 980\\ \\text{J}$. Joules plus joules gives joules.`,
				`That is why she climbs back to exactly 2 m: at 2 m, all ${J(E0)} is back in the gravitational store.`
			],
			callout: {
				kind: 'insight',
				text: 'Every experiment ever done agrees: energy is never made from nothing and never destroyed. It only moves between stores. A later lesson tests this rule in detail.'
			},
			changes: [
				'− bars and slider',
				'+ faint skaters at 2 m and 0 m',
				'+ table of the three moments'
			],
			metrics: energy(PER_M, E0 - PER_M, 0, E0),
			scene: {
				entities: {
					...ramp(),
					...skater('sk2', 2, -1, 0.35),
					...skater('sk', 1, -1),
					...skater('sk0', 0, -1, 0.35),
					h1: text(xAt(1, -1) + 24, RAMP_LOW - PX_PER_M - 22, '1 m', {
						size: 15,
						anchor: 'start',
						tone: 'accent'
					}),
					tbl: table(
						420,
						110,
						[
							['Height', 'Gravitational', 'Kinetic', 'Total'],
							...[2, 1, 0].map((h) => [m(h), J(PER_M * h), J(E0 - PER_M * h), J(E0)])
						],
						{ colW: [62, 124, 86, 80], rowH: 44, header: true, size: 15, highlightRow: 2 }
					),
					tr1: text(596, 330, `Each 1 m down moves ${J(PER_M)}`, { size: 17 }),
					tr2: text(596, 356, 'from gravitational to kinetic.', { size: 17 })
				}
			}
		},
		{
			short: 'A real ramp',
			chapter: 'explore',
			title: 'Where does the “lost” energy go?',
			body: [
				`On a real ramp the wheels rub and the air pushes back. Each time she crosses, about ${J(LOSS)} goes into the <b>thermal stores</b> of the wheels, the ramp and the air: they get a tiny bit warmer. (Some is carried off as sound, which ends up warming the air too.)`,
				`Switch through her ride. She reaches 1.8 m, then lower each time, and finally stops at the bottom. The thermal bar grows, and the total stays ${J(E0)}.`
			],
			callout: {
				kind: 'warn',
				text: 'Energy is never used up. When something “runs out of energy”, the energy has moved, usually into thermal stores, spread out so thinly that it is hard to use again.'
			},
			changes: ['− table', '+ thermal store fills', '+ four moments to switch between'],
			metrics: realRide(1).metrics,
			interact: {
				kind: 'toggle',
				key: 'n',
				label: 'Her ride',
				value: '1',
				options: [
					{ value: '0', label: 'Start' },
					{ value: '1', label: 'After 1 crossing' },
					{ value: '5', label: 'After 5' },
					{ value: '10', label: 'After 10' }
				]
			},
			scene: realRide(1).scene,
			live: (v) => {
				const k = String(v.n) as Moment;
				return realRide(['0', '1', '5', '10'].includes(k) ? Number(k) : 1);
			}
		},
		{
			short: 'How energy moves',
			chapter: 'insight',
			title: 'Four ways energy moves',
			body: [
				'Energy moves from store to store in four ways: by a <b>force</b>, by an <b>electric current</b>, by <b>heating</b>, and by <b>radiation</b> such as light.',
				'For the skater, Earth’s pull (a force) moved energy from her gravitational store to her kinetic store. Each row shows one way energy can move.'
			],
			callout: {
				kind: 'tip',
				text: 'To describe anything that happens, say three things: which store the energy starts in, how it moves, and which store it ends in.'
			},
			changes: ['− ramp and bars', '+ four transfers, store → way → store'],
			metrics: energy(0, 0, E0, E0),
			scene: { entities: transfers() }
		},
		{
			short: 'Down a hill',
			chapter: 'predict',
			title: 'A bicycle rolling downhill',
			body: [
				`At the top of a hill, a cyclist and her bicycle have ${BIKE_START} J in their gravitational store. She rolls down without pedalling. At the bottom, her kinetic store has ${BIKE_KIN} J. How much energy went into thermal stores on the way?`
			],
			revealBody: [
				`<b>${BIKE_HEAT} J.</b> The total is still ${BIKE_START} J, so $${BIKE_START}\\ \\text{J} - ${BIKE_KIN}\\ \\text{J} = ${BIKE_HEAT}\\ \\text{J}$ went into the thermal stores of the tyres, the road and the air.`
			],
			changes: [
				'− transfer rows',
				'+ hill with a cyclist',
				`~ bars rescaled to ${BIKE_START} J`,
				'~ (after you answer) thermal bar fills'
			],
			metrics: downhill(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Energy moved to thermal stores: … J',
				answer: BIKE_HEAT,
				tolerance: 0,
				hints: [
					{
						values: [BIKE_START + BIKE_KIN],
						text: `You added the two. The total stays ${BIKE_START} J, so take away what is in the kinetic store.`
					},
					{
						values: [BIKE_KIN],
						text: `${BIKE_KIN} J is in the kinetic store. How much of the ${BIKE_START} J is missing from it?`
					},
					{
						values: [BIKE_START],
						text: `${BIKE_START} J is the total. Most of it is in the kinetic store.`
					}
				],
				otherHint: `The total stays the same: start with ${BIKE_START} J and take away the ${BIKE_KIN} J in the kinetic store.`
			},
			scene: downhill(false).scene,
			live: ({ revealed }) => downhill(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Energy</b> is measured in joules (J). It is held in <b>stores</b>: kinetic, gravitational, elastic, chemical, thermal, nuclear.</li><li>When something happens, energy <b>moves</b> from one store to another.</li><li>It moves by a force, an electric current, heating, or radiation.</li><li>The <b>total</b> stays the same: energy is never made or used up.</li><li>“Lost” energy usually ends up spread out in thermal stores.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: when a force moves something, it moves energy. How much? That amount is called work.'
			},
			changes: ['− hill and bars', '+ ramp and skater', '+ recap card'],
			metrics: energy(E0, 0, 0, E0),
			scene: {
				entities: {
					...ramp(),
					...skater('sk', TOP, -1),
					rules: panel(
						440,
						60,
						330,
						[
							'Energy is measured in joules (J)',
							'It is held in stores',
							'It moves between stores',
							'The total never changes',
							'Wasted energy ends up thermal'
						],
						{ title: 'Rules', size: 16, lineH: 32 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'After lunch you cycle up a hill. Energy moves mainly from…',
			choices: [
				{ text: 'your thermal store to your kinetic store' },
				{ text: 'your chemical store (from food) to your gravitational store', correct: true },
				{ text: 'your gravitational store to your chemical store' },
				{ text: 'nowhere: cycling makes new energy' }
			],
			explain:
				'Food’s chemical energy lifts you, filling your gravitational store (and warming you too).'
		},
		{
			kind: 'number',
			question:
				'A kettle takes in 2000 J. 1800 J goes into heating the water. How much energy goes elsewhere, in joules?',
			answer: 200,
			unit: 'J',
			explain:
				'The total stays the same: 2000 − 1800 = 200 J, mostly to warm the kettle and the air.'
		}
	]
};

export default lesson;
