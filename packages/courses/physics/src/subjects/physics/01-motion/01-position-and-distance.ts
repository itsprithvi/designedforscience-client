import type { Entity, Tone } from '@dfs/engine';
import { at, counter, numberLine, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-motion/01-position-and-distance.md
 * No physics kit yet: the road is a thick segment with a number line under
 * it, Riya is a `person` counter (id `riya`) that slides along the road, and
 * each walk is an arrow in its own row under the line (ids w0, w1, and `disp`
 * for the displacement), so arrows grow and shrink between steps.
 *
 * Road positions (east is +): bus stop −200 m, home 0 m, friend +100 m,
 * shop +400 m. Via the shop: distance 700 m, displacement +100 m.
 */

type Entities = Record<string, Entity>;

const BUS = -200;
const HOME = 0;
const FRIEND = 100;
const SHOP = 400;

/** "+400 m", "−200 m", "0 m" (true minus sign). */
const signed = (v: number) => (v > 0 ? `+${v} m` : v < 0 ? `−${-v} m` : '0 m');
/** "400 m" */
const metres = (v: number) => `${Math.abs(v)} m`;

// ── The road ────────────────────────────────────────────────────────────────
const NL = { x: 60, y: 250, width: 680, min: -300, max: 500 };
const X = (v: number) => at(NL, v);
const ROAD_Y = 214;
const RIYA_Y = 188;
/** Walk rows under the number line; the last row holds the displacement. */
const ROWS = [330, 370, 410];

const roadLabels: Record<string, string> = {};
for (let v = NL.min; v <= NL.max; v += 100) roadLabels[String(v)] = signed(v).replace('+', '');

function house(cx: number, tone: Tone) {
	return polygon([cx - 30, 160, cx + 30, 160, cx + 30, 124, cx, 96, cx - 30, 124], {
		tone,
		fill: 0.35,
		width: 2
	});
}

/** The street: road, bus stop, home, friend's house and shop, with names. */
const street = (): Entities => ({
	road: segment(40, ROAD_Y, 760, ROAD_Y, { width: 8, tone: 'muted' }),
	busPost: segment(X(BUS), 160, X(BUS), 114, { width: 3, tone: 'ink' }),
	busSign: rect(X(BUS) - 16, 94, 32, 22, { tone: 'blue', fill: 0.5, width: 2 }),
	busN: text(X(BUS), 74, 'Bus stop', { size: 16 }),
	home: house(X(HOME), 'accent'),
	homeN: text(X(HOME), 74, 'Home', { size: 16 }),
	friend: house(X(FRIEND), 'teal'),
	friendN: text(X(FRIEND), 74, 'Friend', { size: 16 }),
	shop: rect(X(SHOP) - 45, 106, 90, 54, { tone: 'given', fill: 0.4, width: 2 }),
	shopN: text(X(SHOP), 74, 'Shop', { size: 16 })
});

const riya = (pos: number): Entities => ({
	riya: counter(X(pos), RIYA_Y, { r: 22, style: 'person', tone: 'accent' })
});

const scale = (): Entities => ({
	line: numberLine({ ...NL, step: 100, labels: roadLabels }),
	west: text(NL.x, 300, '← west', { size: 15, anchor: 'start', tone: 'muted' }),
	east: text(NL.x + NL.width, 300, 'east →', { size: 15, anchor: 'end', tone: 'muted' })
});

/** One walk arrow from position `a` to `b` in row `row`, labelled above its middle. */
function walk(id: string, a: number, b: number, row: number, label: string, tone: Tone = 'accent') {
	const y = ROWS[row]!;
	return {
		[id]: segment(X(a), y, X(b), y, { width: 3, arrow: 'end', tone }),
		[`${id}L`]: text((X(a) + X(b)) / 2, y - 16, label, { size: 16, tone })
	} as Entities;
}

/** A trip: its legs (start at home) as walk arrows, plus the displacement arrow. */
function trip(stops: number[], signedLabels: boolean, showDisp: boolean): Entities {
	let out: Entities = {};
	for (let i = 0; i + 1 < stops.length; i++) {
		const d = stops[i + 1]! - stops[i]!;
		out = {
			...out,
			...walk(`w${i}`, stops[i]!, stops[i + 1]!, i, signedLabels ? signed(d) : metres(d))
		};
	}
	const end = stops.at(-1)!;
	if (showDisp)
		out =
			end === stops[0]
				? {
						...out,
						dispT: text(400, ROWS[2]!, 'displacement 0 m: back where she started', {
							size: 16,
							tone: 'result'
						})
					}
				: {
						...out,
						...walk('disp', stops[0]!, end, 2, `displacement ${signed(end - stops[0]!)}`, 'result')
					};
	return out;
}

const pathLength = (stops: number[]) =>
	stops.slice(1).reduce((sum, s, i) => sum + Math.abs(s - stops[i]!), 0);

// ── Step 3: Riya anywhere on the road ───────────────────────────────────────
function anywhere(pos: number) {
	const where = pos === 0 ? 'at home' : `${Math.abs(pos)} m ${pos > 0 ? 'east' : 'west'} of home`;
	const out: Entities = {
		...street(),
		...riya(pos),
		...scale(),
		readA: text(400, 352, `position = ${signed(pos)}`, { size: 20, tone: 'accent' }),
		readB: text(400, 384, where, { size: 17, tone: 'muted' })
	};
	if (pos !== 0)
		out.posLine = segment(X(HOME), 320, X(pos), 320, { width: 3, dashed: true, tone: 'accent' });
	return {
		scene: { entities: out },
		metrics: { pos: signed(pos), dist: '?', disp: '?' }
	};
}

// ── Step 6: four trips ──────────────────────────────────────────────────────
type TripKey = 'straight' | 'shop' | 'bus' | 'round';
const TRIPS: Record<TripKey, number[]> = {
	straight: [HOME, FRIEND],
	shop: [HOME, SHOP, FRIEND],
	bus: [HOME, BUS, FRIEND],
	round: [HOME, SHOP, HOME]
};

function fourTrips(key: TripKey) {
	const stops = TRIPS[key];
	const end = stops.at(-1)!;
	return {
		scene: {
			entities: { ...street(), ...riya(end), ...scale(), ...trip(stops, true, true) }
		},
		metrics: { pos: signed(end), dist: `${pathLength(stops)} m`, disp: signed(end - stops[0]!) }
	};
}

// ── Step 7: three lengths of a 50 m pool ────────────────────────────────────
const PL = { x: 100, y: 210, width: 600, min: 0, max: 50 };
const PX = (v: number) => at(PL, v);
const POOL_ROWS = [280, 320, 360, 405];

function poolWalk(
	id: string,
	a: number,
	b: number,
	row: number,
	label: string,
	tone: Tone = 'accent'
) {
	const y = POOL_ROWS[row]!;
	return {
		[id]: segment(PX(a), y, PX(b), y, { width: 3, arrow: 'end', tone }),
		[`${id}L`]: text((PX(a) + PX(b)) / 2, y - 16, label, { size: 16, tone })
	} as Entities;
}

const poolLabels: Record<string, string> = {};
for (let v = 0; v <= 50; v += 10) poolLabels[String(v)] = `${v} m`;

function pool(revealed: boolean) {
	return {
		scene: {
			entities: {
				pool: rect(PL.x, 110, PL.width, 70, { tone: 'blue', fill: 0.25, width: 2 }),
				wallA: text(PL.x, 88, 'start wall', { size: 16, tone: 'muted' }),
				wallB: text(PL.x + PL.width, 88, 'far wall', { size: 16, tone: 'muted' }),
				swim: counter(PX(50) - 20, 145, { r: 14, tone: 'accent' }),
				pline: numberLine({ ...PL, step: 10, labels: poolLabels }),
				...poolWalk('p0', 0, 50, 0, '+50 m'),
				...poolWalk('p1', 50, 0, 1, '−50 m'),
				...poolWalk('p2', 0, 50, 2, '+50 m'),
				...(revealed
					? poolWalk('pdisp', 0, 50, 3, 'displacement +50 m', 'result')
					: { pq: text(400, POOL_ROWS[3]!, 'displacement = ? m', { size: 18, tone: 'unknown' }) })
			}
		},
		metrics: {
			pos: revealed ? signed(50) : '?',
			dist: '150 m',
			disp: revealed ? signed(50) : '?'
		}
	};
}

const VIA_SHOP = TRIPS.shop;

const lesson: LessonInput = {
	id: 'position-and-distance',
	title: 'Where is it? Position, distance, displacement',
	summary:
		'Riya walks to the shop and part of the way back. How far did she go? There are two right answers, and you will learn when to use each.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['si-units'],
	metrics: [
		{ key: 'pos', label: 'Position' },
		{ key: 'dist', label: 'Distance' },
		{ key: 'disp', label: 'Displacement' }
	],
	goals: [
		{ text: 'Give a position from an origin, using + and − for direction', step: 3 },
		{ text: 'Find the distance travelled along a path', step: 4 },
		{ text: 'Find displacement as end position − start position', step: 5 },
		{ text: 'Tell distance and displacement apart', step: 6 }
	],
	steps: [
		{
			short: 'A walk to the shop',
			chapter: 'problem',
			title: 'How far did Riya go?',
			body: [
				'Riya walks from her home to the shop, 400 m (metres) along a straight road. Then she walks 300 m back the way she came, to her friend’s house.',
				'How far did Riya go? And <b>how far from home</b> is she now? These sound like the same question. They are not.'
			],
			callout: {
				kind: 'concept',
				text: 'We treat Riya as a dot on a straight road. Her size and how she swings her arms don’t matter here, only where she is.'
			},
			changes: [
				'+ road: bus stop, home, friend’s house, shop',
				'+ Riya’s two walks',
				'+ the two questions'
			],
			metrics: { pos: '?', dist: '?', disp: '?' },
			scene: {
				entities: {
					...street(),
					...riya(HOME),
					...walk('w0', HOME, SHOP, 0, '400 m'),
					...walk('w1', SHOP, FRIEND, 1, '300 m back'),
					q1: text(400, 412, 'How far did she go? How far from home is she?', {
						size: 18,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Pick a starting point',
			chapter: 'insight',
			title: 'Position: where, and measured from where?',
			body: [
				'To say where something is, you need a <b>starting point</b> and a direction. Here the starting point is Riya’s home, marked 0 m. Going east counts as +, and going west counts as −.',
				'The <b>position</b> of something is where it is, measured from the starting point. The shop’s position is +400 m: 400 m east of home. The bus stop is at −200 m: 200 m west of home.'
			],
			callout: {
				kind: 'concept',
				text: 'The starting point is called the origin. You may choose any origin you like, but then you must keep the same one.'
			},
			changes: [
				'− the walks and questions',
				'+ number line under the road, 0 m at home',
				'+ east is +, west is −'
			],
			metrics: { pos: signed(HOME), dist: '?', disp: '?' },
			scene: { entities: { ...street(), ...riya(HOME), ...scale() } }
		},
		{
			short: 'Move Riya',
			chapter: 'explore',
			title: 'Plus and minus mean east and west',
			body: [
				'Drag the slider to move Riya along the road. Watch her position change.',
				'East of home her position is positive. West of home it is negative. A minus sign here doesn’t mean “less than nothing”. It means <b>the other direction</b>.'
			],
			changes: ['+ position slider', '+ dashed line from home to Riya, with a readout'],
			metrics: anywhere(SHOP).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'pos', label: 'Riya’s position (m)', min: -300, max: 500, step: 50, value: SHOP }
				]
			},
			scene: anywhere(SHOP).scene,
			live: (v) => anywhere(Number(v.pos))
		},
		{
			short: 'Count the steps',
			chapter: 'predict',
			title: 'What does her step counter show?',
			body: [
				'Riya’s phone has a step counter. It adds up how far her feet carry her. She walks from home to the shop, then back to her friend’s house. What does the counter show?'
			],
			revealBody: [
				'<b>700 m</b>: 400 m to the shop, plus 300 m back. Every step counts, whichever way she walks.',
				'This total is called the <b>distance</b>: the length of the whole path travelled. Distance only ever adds up, so it is never negative.'
			],
			changes: [
				'+ the two walks, under the number line',
				'+ step counter',
				'~ (after you answer) “?” → “700 m”'
			],
			metrics: { pos: signed(FRIEND), dist: '?', disp: '?' },
			predict: {
				question: 'Riya’s step counter shows…',
				choices: [
					{
						text: '100 m',
						hint: '100 m is how far she ends up from home. Her feet walked much farther than that.'
					},
					{
						text: '400 m',
						hint: '400 m is only the walk to the shop. Walking back takes steps too.'
					},
					{ text: '700 m', correct: true }
				]
			},
			scene: {
				entities: {
					...street(),
					...riya(FRIEND),
					...scale(),
					...trip(VIA_SHOP, false, false),
					counterT: text(400, 412, 'Step counter: ? m', { size: 20, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...street(),
									...riya(FRIEND),
									...scale(),
									...trip(VIA_SHOP, false, false),
									counterT: text(400, 412, `Step counter: ${pathLength(VIA_SHOP)} m`, {
										size: 20,
										tone: 'result'
									})
								}
							},
							metrics: { pos: signed(FRIEND), dist: `${pathLength(VIA_SHOP)} m`, disp: '?' }
						}
					: {}
		},
		{
			short: 'From start to finish',
			chapter: 'derive',
			title: 'Displacement: start to finish, in a straight line',
			body: [
				'Distance adds up the whole path. <b>Displacement</b> only cares where you start and where you finish: how far, and which way, in a straight line.',
				'Use the positions: $\\text{end} - \\text{start} = 100\\ \\text{m} - 0\\ \\text{m} = +100\\ \\text{m}$. Or add the walks with their signs: $(+400\\ \\text{m}) + (-300\\ \\text{m}) = +100\\ \\text{m}$. Both give 100 m east of home.'
			],
			callout: {
				kind: 'tip',
				text: 'Metres minus metres is still metres, the way 5 apples − 2 apples is 3 apples. So displacement is in metres too, with a + or − for its direction.'
			},
			changes: [
				'− step counter',
				'~ walks labelled +400 m and −300 m',
				'+ displacement arrow, home to friend’s house'
			],
			metrics: { pos: signed(FRIEND), dist: `${pathLength(VIA_SHOP)} m`, disp: signed(FRIEND) },
			scene: {
				entities: { ...street(), ...riya(FRIEND), ...scale(), ...trip(VIA_SHOP, true, true) }
			}
		},
		{
			short: 'Four trips',
			chapter: 'explore',
			title: 'Same finish, different distances',
			body: [
				'Switch between Riya’s trips. Three of them end at her friend’s house, so they all have the same displacement, +100 m. Their distances are very different.',
				'The last trip ends where it started. She walked 800 m, but her displacement is <b>zero</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Distance and displacement are not two names for the same thing. Distance is the whole path. Displacement is the straight line from start to finish, with a direction. Displacement can never be bigger than the distance.'
			},
			changes: ['+ four trips to switch between'],
			metrics: fourTrips('shop').metrics,
			interact: {
				kind: 'toggle',
				key: 'trip',
				label: 'Trip',
				value: 'shop',
				options: [
					{ value: 'straight', label: 'Straight there' },
					{ value: 'shop', label: 'Via the shop' },
					{ value: 'bus', label: 'Via the bus stop' },
					{ value: 'round', label: 'Shop and home' }
				]
			},
			scene: fourTrips('shop').scene,
			live: (v) => {
				const k = String(v.trip);
				return fourTrips(k === 'straight' || k === 'bus' || k === 'round' ? k : 'shop');
			}
		},
		{
			short: 'Lengths of a pool',
			chapter: 'predict',
			title: 'A swim of three lengths',
			body: [
				'A swimming pool is 50 m long. Meera swims 3 lengths: there, back, and there again. Her distance is 150 m. What is her displacement?'
			],
			revealBody: [
				'<b>+50 m</b>. She finishes at the far wall, 50 m from where she started. The 150 m is her distance, and the +50 m is her displacement.'
			],
			callout: {
				kind: 'insight',
				text: 'In a 100 m race in a 50 m pool, swimmers finish at the wall they started from: distance 100 m, displacement 0 m.'
			},
			changes: [
				'− road and Riya',
				'+ 50 m pool with a swimmer',
				'+ three lengths',
				'~ (after you answer) + displacement arrow'
			],
			metrics: pool(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Meera’s displacement is … m.',
				answer: 50,
				tolerance: 0,
				hints: [
					{
						values: [150],
						text: '150 m is her distance, the whole swim. Displacement only compares where she starts and finishes.'
					},
					{
						values: [0],
						text: 'That would be right after 2 lengths. After 3 lengths she is at the far wall.'
					},
					{ values: [-50], text: 'The far wall is in the + direction from the start wall.' }
				],
				otherHint: 'Where does she start? Where does she finish? Displacement = end − start.'
			},
			scene: pool(false).scene,
			live: ({ revealed }) => pool(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Position</b>: where something is, measured from an origin, with + and − for the two directions.</li><li><b>Distance</b>: the length of the whole path. It only adds up, and it is never negative.</li><li><b>Displacement</b> = end position − start position: a straight line, with a direction.</li><li>The same start and finish give the same displacement, whatever the path.</li><li>Displacement is never bigger than distance.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Riya walked 700 m. How quickly? Distance per second is called speed.'
			},
			changes: ['− pool', '+ recap card', '+ Riya’s trip via the shop'],
			metrics: { pos: signed(FRIEND), dist: `${pathLength(VIA_SHOP)} m`, disp: signed(FRIEND) },
			scene: {
				entities: {
					rules: panel(
						150,
						30,
						500,
						[
							'Position: where, from an origin (+ and −)',
							'Distance: the whole path, never negative',
							'Displacement = end − start',
							'Displacement ≤ distance'
						],
						{ title: 'Rules', size: 17, lineH: 30 }
					),
					...scale(),
					...trip(VIA_SHOP, true, true)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You walk 300 m to a shop and 300 m back home by the same road. What are your distance and displacement?',
			choices: [
				{ text: 'distance 0 m, displacement 600 m' },
				{ text: 'distance 600 m, displacement 0 m', correct: true },
				{ text: 'distance 600 m, displacement 600 m' },
				{ text: 'distance 300 m, displacement 0 m' }
			],
			explain:
				'Distance adds up the whole path. Displacement is end − start, and you ended where you started.'
		},
		{
			kind: 'number',
			question:
				'A cat starts at position −4 m and runs in a straight line to +6 m. What is its displacement, in metres?',
			answer: 10,
			unit: 'm',
			explain: 'Displacement = end − start = 6 − (−4) = 10 m, in the + direction.'
		}
	]
};

export default lesson;
