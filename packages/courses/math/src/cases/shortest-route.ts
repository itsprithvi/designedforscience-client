import type { Entity } from '@dfs/engine';
import {
	card,
	dot,
	grid,
	panel,
	polygon,
	rect,
	segment,
	slots,
	table,
	text
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/shortest-route.md
 * Junction (i, j): i east 0–3, j north 0–3, drawn at (MX + i·B, MY − j·B).
 * Roads keep ids h<i><j> (east from (i, j)) and v<i><j> (north from (i, j)),
 * with labels th<i><j> / tv<i><j>. Junction cards are c<i><j>.
 * Best times come from the "keep the smaller way in" rule (only east and
 * north moves), worked out in bestTimes() for any main-road speed.
 */

type Entities = Record<string, Entity>;

const B = 110;
const MX = 70;
const MY = 400;
const jx = (i: number) => MX + i * B;
const jy = (j: number) => MY - j * B;

/** Speeds in km/h; 'M' is the main road (its speed is the slider). */
type Speed = number | 'M';
// H[j][i]: road east from (i, j). V[j][i]: road north from (i, j).
const H: Speed[][] = [
	[30, 30, 30],
	['M', 'M', 'M'],
	[30, 20, 30],
	[30, 30, 30]
];
const V: Speed[][] = [
	[30, 20, 30, 60],
	[30, 30, 30, 30],
	[30, 10, 30, 30]
];

/** Minutes to drive one 0.5 km block at `kmh`. */
const minutes = (kmh: number) => (0.5 / kmh) * 60;
const speedOf = (s: Speed, main: number) => (s === 'M' ? main : s);
const fmt = (v: number) => String(Math.round(v * 100) / 100);

function bestTimes(main: number) {
	const best: number[][] = [];
	const from: ('E' | 'N' | '')[][] = [];
	for (let i = 0; i < 4; i++) {
		best.push([]);
		from.push([]);
	}
	for (let j = 0; j < 4; j++)
		for (let i = 0; i < 4; i++) {
			if (i === 0 && j === 0) {
				best[0]![0] = 0;
				from[0]![0] = '';
				continue;
			}
			let t = Infinity;
			let f: 'E' | 'N' | '' = '';
			if (i > 0) {
				const c = best[i - 1]![j]! + minutes(speedOf(H[j]![i - 1]!, main));
				if (c < t) [t, f] = [c, 'E'];
			}
			if (j > 0) {
				const c = best[i]![j - 1]! + minutes(speedOf(V[j - 1]![i]!, main));
				if (c < t) [t, f] = [c, 'N'];
			}
			best[i]![j] = t;
			from[i]![j] = f;
		}
	let i = 3;
	let j = 3;
	let way = '';
	while (i > 0 || j > 0) {
		const f = from[i]![j]!;
		way = f + way;
		if (f === 'E') i--;
		else j--;
	}
	return { best, way, time: best[3]![3]! };
}

/** Scene points of a route given as letters. */
function routePoints(way: string): number[] {
	let i = 0;
	let j = 0;
	const pts = [jx(0), jy(0)];
	for (const m of way) {
		if (m === 'E') i++;
		else j++;
		pts.push(jx(i), jy(j));
	}
	return pts;
}

/** Road tone and width for a speed (only once speeds are shown). */
function roadLook(kmh: number) {
	if (kmh >= 60) return { tone: 'teal' as const, width: 8 };
	if (kmh <= 10) return { tone: 'error' as const, width: 6 };
	if (kmh <= 20) return { tone: 'accent' as const, width: 5 };
	return { tone: 'muted' as const, width: 5 };
}

/** The street map; with `main` the roads are coloured and labelled by time. */
function map(main?: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < 3; i++)
		for (let j = 0; j < 3; j++)
			out[`blk${i}${j}`] = rect(jx(i) + 14, jy(j + 1) + 14, B - 28, B - 28, {
				tone: 'muted',
				fill: 0.15,
				width: 0
			});
	const plain = { tone: 'muted' as const, width: 5 };
	for (let j = 0; j < 4; j++)
		for (let i = 0; i < 3; i++) {
			const kmh = main === undefined ? 0 : speedOf(H[j]![i]!, main);
			out[`h${i}${j}`] = segment(jx(i), jy(j), jx(i + 1), jy(j), main ? roadLook(kmh) : plain);
			if (main)
				out[`th${i}${j}`] = text((jx(i) + jx(i + 1)) / 2, jy(j) - 14, fmt(minutes(kmh)), {
					size: 14,
					tone: roadLook(kmh).tone === 'muted' ? 'ink' : roadLook(kmh).tone
				});
		}
	for (let j = 0; j < 3; j++)
		for (let i = 0; i < 4; i++) {
			const kmh = main === undefined ? 0 : speedOf(V[j]![i]!, main);
			out[`v${i}${j}`] = segment(jx(i), jy(j), jx(i), jy(j + 1), main ? roadLook(kmh) : plain);
			if (main)
				out[`tv${i}${j}`] = text(jx(i) + 8, (jy(j) + jy(j + 1)) / 2, fmt(minutes(kmh)), {
					size: 14,
					anchor: 'start',
					tone: roadLook(kmh).tone === 'muted' ? 'ink' : roadLook(kmh).tone
				});
		}
	out.home = dot(jx(0), jy(0), { tone: 'given', r: 11, label: 'Home', labelPos: 'below' });
	out.school = dot(jx(3), jy(3), { tone: 'result', r: 11, label: 'School', labelPos: 'above' });
	return out;
}

const route = (way: string, tone: 'accent' | 'blue' = 'accent'): Entities => ({
	route: polygon(routePoints(way), {
		open: true,
		tone,
		width: tone === 'blue' ? 11 : 7,
		alpha: tone === 'blue' ? 0.55 : 0.75
	})
});

/** Best-time cards at every junction, home and school included. */
function junctionCards(best: number[][]): Entities {
	const out: Entities = {};
	for (let i = 0; i < 4; i++)
		for (let j = 0; j < 4; j++)
			out[`c${i}${j}`] = card(jx(i), jy(j), fmt(best[i]![j]!), {
				w: 40,
				h: 26,
				size: 14,
				tone: i === 3 && j === 3 ? 'result' : undefined
			});
	return out;
}

const legend = (): Entities => ({
	leg0: text(450, 300, 'minutes per block:', { size: 16, tone: 'muted', anchor: 'start' }),
	leg1: segment(450, 330, 490, 330, { tone: 'teal', width: 8 }),
	leg1L: text(500, 330, '60 km/h: 0.5', { size: 15, anchor: 'start', tone: 'teal' }),
	leg2: segment(620, 330, 660, 330, { tone: 'muted', width: 5 }),
	leg2L: text(670, 330, '30 km/h: 1', { size: 15, anchor: 'start' }),
	leg3: segment(450, 365, 490, 365, { tone: 'accent', width: 5 }),
	leg3L: text(500, 365, '20 km/h: 1.5', { size: 15, anchor: 'start', tone: 'accent' }),
	leg4: segment(620, 365, 660, 365, { tone: 'error', width: 6 }),
	leg4L: text(670, 365, '10 km/h: 3', { size: 15, anchor: 'start', tone: 'error' })
});

function rushScene(main: number): Entities {
	const r = bestTimes(main);
	return {
		...map(main),
		...route(r.way, 'blue'),
		...junctionCards(r.best),
		mainL: text(450, 120, `main road: ${main} km/h`, { size: 20, tone: 'teal', anchor: 'start' }),
		mainT: text(450, 155, `= ${fmt(minutes(main))} min a block`, {
			size: 18,
			tone: 'teal',
			anchor: 'start'
		}),
		bestL: text(450, 210, `best: ${r.way}, ${fmt(r.time)} min`, {
			size: 20,
			tone: 'result',
			anchor: 'start'
		}),
		...legend()
	};
}

const ALL_ROUTES: string[] = [];
for (let a = 0; a < 6; a++)
	for (let b = a + 1; b < 6; b++)
		for (let c = b + 1; c < 6; c++)
			ALL_ROUTES.push(
				Array.from({ length: 6 }, (_, k) => (k === a || k === b || k === c ? 'E' : 'N')).join('')
			);
const ROUTE_ROWS = Array.from({ length: 5 }, (_, r) => ALL_ROUTES.slice(r * 4, r * 4 + 4));

const BIG_CELL = 30;

const lesson: CaseStudyInput['lesson'] = {
	id: 'shortest-route',
	title: 'How maps find the fastest route',
	summary:
		'Even a small grid of streets hides thousands of routes. See the trick that lets a map app skip almost all of them.',
	level: 'advanced',
	minutes: 7,
	version: 1,
	metrics: [
		{ key: 'routes', label: 'Routes' },
		{ key: 'time', label: 'Best time' },
		{ key: 'way', label: 'Best way' }
	],
	steps: [
		{
			short: 'Home to school',
			chapter: 'problem',
			title: 'Which way is fastest?',
			body: [
				'Meera rides her scooter from home to school through a grid of streets. Each block is 500 m long.',
				'There are many ways through the grid. Her map app picks the fastest in a blink. How does it do that without trying every single route?'
			],
			changes: ['+ street map', '+ Home and School', '+ question'],
			metrics: { routes: '?', time: '?', way: '?' },
			scene: {
				entities: {
					...map(),
					q: text(600, 180, 'fastest way = ?', { size: 26, tone: 'unknown' }),
					blockL: text(600, 240, 'each block: 500 m', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'Routes as letters',
			chapter: 'technique',
			title: 'Write a route as letters',
			body: [
				'A shortest route never goes backwards. It always makes <b>3 moves east</b> and <b>3 moves north</b>: 6 blocks, 3 km.',
				'So we can write any route as 6 letters, E for east and N for north. This one is E E N E N N. Different routes are different orders of three Es and three Ns.'
			],
			changes: ['+ one route highlighted', '+ six letter slots'],
			metrics: { routes: '?', time: '?', way: '?' },
			scene: {
				entities: {
					...map(),
					...route('EENENN'),
					letters: slots(440, 170, ['E', 'E', 'N', 'E', 'N', 'N'], {
						w: 46,
						h: 52,
						gap: 8,
						sep: '',
						size: 24,
						captions: ['1', '2', '3', '4', '5', '6']
					}),
					lettersL: text(600, 130, 'E = east, N = north', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'Count them',
			chapter: 'derive',
			title: 'How many routes?',
			body: [
				'A route is fixed once you choose <b>which 3 of the 6 places</b> hold an E. The Ns fill the rest.',
				"Choosing 3 things from 6, when order inside the choice doesn't matter, is a <b>combination</b>: $\\binom{6}{3} = \\dfrac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$. There are 20 shortest routes."
			],
			changes: ['− letter slots', '+ panel', '+ list of all 20 routes'],
			metrics: { routes: 20, time: '?', way: '?' },
			scene: {
				entities: {
					...map(),
					...route('EENENN'),
					work: panel(
						440,
						24,
						330,
						[
							'6 moves, choose 3 places for E',
							'$\\binom{6}{3} = \\dfrac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1}$',
							'$= 120 \\div 6 = 20$ routes'
						],
						{ size: 17, highlight: 2 }
					),
					list: table(440, 222, ROUTE_ROWS, {
						colW: 82,
						rowH: 38,
						header: false,
						size: 15
					})
				}
			}
		},
		{
			short: 'A bigger city',
			chapter: 'predict',
			title: 'A city of 10 by 10 blocks',
			body: [
				'Now the city is 10 blocks by 10 blocks. Every shortest route makes 10 moves east and 10 moves north.'
			],
			revealBody: [
				'$\\binom{20}{10} = 184{,}756$ routes. A real city has thousands of junctions, and the count explodes far past anything a computer could check one by one. The app must be smarter.'
			],
			predict: {
				question: 'How many shortest routes are there?',
				choices: [
					{
						text: '20',
						hint: '20 is the number of moves in each route. Count the ways to place the 10 Es among them.'
					},
					{
						text: '100',
						hint: '100 is the number of blocks. Routes are counted by where the Es go.'
					},
					{
						text: 'about 1,000',
						hint: 'Far more. A 3 × 3 city already has 20, and every extra street multiplies the choices.'
					},
					{ text: 'about 185,000', correct: true }
				]
			},
			changes: ['− small map', '+ 10 × 10 grid', '+ routes = ?'],
			metrics: { routes: '?', time: '?', way: '?' },
			scene: { entities: bigCity(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: bigCity(true) },
							metrics: { routes: '184,756', time: '?', way: '?' }
						}
					: {}
		},
		{
			short: 'Time on each road',
			chapter: 'technique',
			title: 'Time = distance ÷ speed',
			body: [
				'Each block is 0.5 km. Time = distance ÷ speed, so at 30 km/h a block takes $0.5 \\div 30 = \\frac{1}{60}$ of an hour: <b>1 minute</b>.',
				'The main road and the flyover allow 60 km/h, so a block there takes half a minute. The narrow lanes take 1.5 minutes, and the crowded market lane takes 3.'
			],
			changes: ['− 10 × 10 grid', '+ small map with road times', '+ panel'],
			metrics: { routes: 20, time: '?', way: '?' },
			scene: {
				entities: {
					...map(60),
					work: panel(
						440,
						24,
						330,
						[
							'time = distance ÷ speed',
							'60 km/h: $0.5 \\div 60$ h = 0.5 min',
							'30 km/h: $0.5 \\div 30$ h = 1 min',
							'20 km/h: $0.5 \\div 20$ h = 1.5 min',
							'10 km/h: $0.5 \\div 10$ h = 3 min'
						],
						{ size: 17 }
					),
					...legend()
				}
			}
		},
		{
			short: 'Best time so far',
			chapter: 'insight',
			title: 'Keep only the best time to each junction',
			body: [
				"Home gets 0. At every other junction, look at the ways in, from the left and from below. Add each one's best time to the time on its road and <b>keep only the smaller</b>. The slower way in can never be part of the fastest route, so forget it.",
				'Fill the junctions in order and the school gets <b>4.5 minutes</b>, by N E E E N N: up one block, along the main road, then north.'
			],
			callout: {
				kind: 'insight',
				text: 'Map apps use faster versions of this idea, first written down by Edsger Dijkstra in 1959. Instead of millions of routes, they look at each road about once.'
			},
			changes: ['+ best time at each junction', '+ fastest route highlighted', '− panel'],
			metrics: { routes: 20, time: '4.5 min', way: 'NEEENN' },
			scene: { entities: rushScene(60) }
		},
		{
			short: 'Rush hour',
			chapter: 'explore',
			title: 'Slow down the main road',
			body: [
				'At rush hour the main road gets crowded. Slide its speed down and watch the best times change.',
				'Below 36 km/h, the app stops using the main road. The best route becomes E E E N N N: along the bottom, up the flyover, then north, 5.5 minutes.'
			],
			callout: {
				kind: 'warn',
				text: 'Shortest is not the same as fastest. All 20 routes here are 3 km long, yet at 60 km/h on the main road they take anything from 4.5 to 8.5 minutes.'
			},
			changes: ['+ slider', '~ main road times, best times and route follow the speed'],
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'main', label: 'Main road speed (km/h)', min: 10, max: 60, step: 10, value: 60 }
				]
			},
			metrics: { routes: 20, time: '4.5 min', way: 'NEEENN' },
			scene: { entities: rushScene(60) },
			live: (vars) => {
				const main = Number(vars.main);
				const r = bestTimes(main);
				return {
					scene: { entities: rushScene(main) },
					metrics: { routes: 20, time: `${fmt(r.time)} min`, way: r.way }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A 3 × 3 grid has $\\binom{6}{3} = 20$ shortest routes; a 10 × 10 grid has $\\binom{20}{10} = 184{,}756$.</li><li>Time on each road = distance ÷ speed.</li><li>Keep only the best time to each junction, and the fastest route falls out without trying every route.</li></ul>'
			],
			callout: { kind: 'next', text: 'Maths used: rates and speed, and combinations.' },
			changes: ['− slider'],
			metrics: { routes: 20, time: '4.5 min', way: 'NEEENN' },
			scene: { entities: rushScene(60) }
		}
	]
};

function bigCity(revealed: boolean): Entities {
	const x = 70;
	const y = 70;
	return {
		city: grid(x, y, 10, 10, { cell: BIG_CELL, tone: 'muted' }),
		home: dot(x, y + 10 * BIG_CELL, { tone: 'given', r: 11, label: 'Home', labelPos: 'below' }),
		school: dot(x + 10 * BIG_CELL, y, {
			tone: 'result',
			r: 11,
			label: 'School',
			labelPos: 'above'
		}),
		q: text(590, 190, revealed ? '$\\tbinom{20}{10} = 184{,}756$ routes' : 'routes = ?', {
			size: 26,
			tone: revealed ? 'result' : 'unknown',
			w: 340
		}),
		blockL: text(590, 250, '10 moves E + 10 moves N', { size: 18, tone: 'muted' })
	};
}

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['rates-and-speed', 'combinations'],
	lesson
};

export default study;
