import type { Entity } from '@dfs/engine';
import {
	arc,
	circle,
	counter,
	panel,
	polygon,
	rect,
	sector,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/geostationary-orbit.md
 * Seen from above the North Pole, so the Earth spins anticlockwise.
 * Map scale (steps 2–8): centre (260, 225), 4 scene units per 1,000 km.
 * Lap times come from Kepler's law T = 2π √(r³ / GM), GM = 398,600 km³/s²,
 * which gives 23 h 56 min at r = 42,164 km.
 */

type Entities = Record<string, Entity>;

const CX = 260;
const CY = 225;
const K = 4 / 1000;
const RE = 6378;
const GEO = 42164;
const GM = 398600.4418;
const DAY = 23 + 56 / 60;

const lapHours = (rKm: number) => (2 * Math.PI * Math.sqrt(rKm ** 3 / GM)) / 3600;
const rad = (d: number) => (d * Math.PI) / 180;
const at = (cx: number, cy: number, r: number, a: number): [number, number] => [
	cx + r * Math.cos(rad(a)),
	cy - r * Math.sin(rad(a))
];
const hm = (h: number) => {
	let H = Math.floor(h);
	let m = Math.round((h - H) * 60);
	if (m === 60) {
		H += 1;
		m = 0;
	}
	return `${H} h ${m} min`;
};
const km = (v: number) => Math.round(v).toLocaleString('en-US');

/** Land shapes in unit coordinates (y up), drawn on a disc of radius r. */
const LAND: [number, number][][] = [
	[
		[-0.2, 0.85],
		[0.3, 0.9],
		[0.55, 0.6],
		[0.2, 0.42],
		[-0.1, 0.55]
	],
	[
		[-0.8, 0.1],
		[-0.5, 0.3],
		[-0.35, -0.1],
		[-0.6, -0.5],
		[-0.85, -0.3]
	],
	[
		[0.4, -0.2],
		[0.75, -0.1],
		[0.7, -0.6],
		[0.35, -0.7]
	]
];

/** Earth disc with land, turned `spin` degrees, and your roof (a red dot) on it. */
function earth(cx: number, cy: number, r: number, spin = 0): Entities {
	const out: Entities = { earth: sector(cx, cy, r, 0, 360, { tone: 'blue' }) };
	LAND.forEach((shape, i) => {
		out[`land${i}`] = polygon(
			shape.flatMap(([x, y]) => [cx + x * r, cy - y * r]),
			{ tone: 'result', fill: 0.6, width: 1, turn: spin, origin: [cx, cy] }
		);
	});
	const [rx, ry] = at(cx, cy, r, 90 + spin);
	out.roof = counter(rx, ry, { r: Math.max(4, r / 22), tone: 'error' });
	return out;
}

/** A satellite: body and two solar panels, centred at (x, y). */
function sat(p: string, x: number, y: number, s = 1, alpha = 1): Entities {
	return {
		[`${p}Body`]: rect(x - 5 * s, y - 5 * s, 10 * s, 10 * s, { tone: 'given', fill: 0.85, alpha }),
		[`${p}L`]: rect(x - 19 * s, y - 3.5 * s, 12 * s, 7 * s, { tone: 'blue', fill: 0.7, alpha }),
		[`${p}R`]: rect(x + 7 * s, y - 3.5 * s, 12 * s, 7 * s, { tone: 'blue', fill: 0.7, alpha })
	};
}

function stars(): Entities {
	const spots: [number, number][] = [
		[40, 40],
		[150, 32],
		[36, 300],
		[110, 420],
		[455, 425],
		[30, 170],
		[420, 36],
		[200, 410]
	];
	const out: Entities = {};
	spots.forEach(([x, y], i) => {
		out[`star${i}`] = counter(x, y, { r: 2.5, tone: 'muted' });
	});
	return out;
}

const orbit = (id: string, rKm: number, o = {}) => ({
	[id]: circle(CX, CY, rKm * K, { tone: 'muted', dashed: true, ...o })
});

const RE_S = RE * K;
const GEO_S = GEO * K;

function geoScene(): Entities {
	return {
		...stars(),
		...earth(CX, CY, RE_S),
		...orbit('orbit', GEO),
		...sat('sat', CX, CY - GEO_S, 1.2),
		link: segment(CX, CY - RE_S - 3, CX, CY - GEO_S + 8, {
			tone: 'error',
			width: 1.5,
			dashed: true
		})
	};
}

function fourTimes(revealed: boolean): Entities {
	const [ax, ay] = at(CX, CY, 10000 * K, 40);
	const [bx, by] = at(CX, CY, 40000 * K, 40);
	return {
		...stars(),
		...earth(CX, CY, RE_S),
		...orbit('orbitA', 10000),
		...orbit('orbit', 40000),
		...sat('satA', ax, ay, 0.8),
		...sat('sat', bx, by, 1.2),
		aL: text(ax + 18, ay - 18, 'A', { size: 16, tone: 'ink', anchor: 'start' }),
		bL: text(bx + 24, by - 20, 'B', { size: 16, tone: 'ink', anchor: 'start' }),
		calc: panel(
			470,
			140,
			310,
			[
				'A: 10,000 km, 1 lap: 2.8 h',
				revealed ? 'B: 40,000 km, 1 lap: 22.1 h' : 'B: 40,000 km, 1 lap: ?'
			],
			{ highlight: revealed ? 1 : undefined }
		)
	};
}

const SIX = 6;

function sliderScene(rThousand: number): Entities {
	const r = rThousand * 1000;
	const T = lapHours(r);
	const spin = (360 * SIX) / DAY;
	const turned = (360 * SIX) / T;
	const lead = turned - spin;
	const [sx, sy] = at(CX, CY, r * K, 90 + turned);
	const [rx, ry] = at(CX, CY, RE_S, 90 + spin);
	const where =
		Math.abs(lead) < 1 ? 'still overhead' : lead > 0 ? 'satellite ahead' : 'satellite behind';
	return {
		...stars(),
		...earth(CX, CY, RE_S, spin),
		...orbit('orbit', r),
		...sat('ghost', CX, CY - r * K, 1.2, 0.3),
		...sat('sat', sx, sy, 1.2),
		link: segment(rx, ry, sx, sy, { tone: 'error', width: 1.5, dashed: true }),
		calc: panel(
			490,
			90,
			290,
			[
				`one lap: ${hm(T)}`,
				`in 6 h, satellite turns ${km(turned)}°`,
				'in 6 h, your roof turns 90°',
				where
			],
			{ highlight: 3 }
		)
	};
}

const caseStudy: CaseStudyInput = {
	category: 'space',
	uses: ['exponents', 'fractional-exponents', 'circles-and-pi', 'rates-and-speed'],
	lesson: {
		id: 'geostationary-orbit',
		title: 'The satellite that never moves',
		summary:
			'A TV dish points at one spot in the sky for years. Find out how high its satellite must fly, and how fast, with powers, roots and π.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'r', label: 'From centre' },
			{ key: 'h', label: 'Height' },
			{ key: 'T', label: 'One lap' },
			{ key: 'v', label: 'Speed' }
		],
		steps: [
			{
				short: 'The dish',
				chapter: 'problem',
				title: 'The satellite that never moves',
				body: [
					'A TV dish on a roof in India points at one spot in the sky, and it never has to move. The satellite it listens to seems to hang still.',
					'But nothing can hang still in space: it would fall. So the satellite must be moving. <b>How high up must it be?</b>'
				],
				changes: ['+ Earth and stars', '+ dish on your roof', '+ satellite, "height = ? km"'],
				metrics: { r: '?', h: '?', T: '?', v: '?' },
				scene: {
					entities: {
						...stars(),
						...earth(200, 320, 110),
						dishPole: segment(200, 210, 200, 196, { tone: 'ink', width: 2 }),
						dish: arc(200, 186, 12, 200, 340, { tone: 'ink' }),
						...sat('sat', 600, 90, 2),
						link: segment(206, 186, 580, 100, { tone: 'error', width: 2, dashed: true }),
						q: text(450, 170, 'height = ? km', { size: 24, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Keep pace',
				chapter: 'explore',
				title: 'Moving with the Earth',
				body: [
					'The Earth spins once every <b>23 hours 56 minutes</b>. (The 24-hour day is 4 minutes longer, because the Earth also moves around the Sun.)',
					'A satellite above the equator that circles once in exactly that time, in the same direction, keeps pace with the ground below it. From your roof, it never moves.'
				],
				callout: {
					kind: 'concept',
					text: '"Geostationary" means "staying still above the Earth": "geo" means Earth.'
				},
				changes: ['~ zoom out', '+ spin arrow', '+ orbit', '+ faint copies 6 hours later'],
				metrics: { r: '?', h: '?', T: '23 h 56 min', v: '?' },
				scene: {
					entities: {
						...geoScene(),
						spin: arc(CX, CY, 40, 30, 150, { tone: 'ink', arrow: true }),
						roof6: counter(CX - RE_S, CY, { r: 4, tone: 'error', alpha: 0.45 }),
						...sat('sat6', CX - GEO_S, CY, 1.2, 0.45),
						link6: segment(CX - RE_S - 3, CY, CX - GEO_S + 8, CY, {
							tone: 'error',
							width: 1.5,
							dashed: true,
							alpha: 0.45
						}),
						l6: text(CX - GEO_S + 10, CY + 34, '6 hours later', {
							size: 16,
							tone: 'muted',
							anchor: 'start'
						}),
						lap: text(600, 225, 'one lap = 23 h 56 min', { size: 20, tone: 'given' })
					}
				}
			},
			{
				short: 'Further is slower',
				chapter: 'derive',
				title: 'A rule about squares and cubes',
				body: [
					"Things that circle the Earth further out go round more slowly. A space station about 400 km up (6,771 km from Earth's centre) takes about 92.4 minutes per lap. The Moon, 384,400 km away, takes 27.32 days: 39,341 minutes.",
					"Work out $r^3 \\div T^2$ for each: both give about <b>36 million</b>. This is <b>Kepler's third law</b>: for everything circling the Earth, $T^2$ grows in step with $r^3$ ($T^2 \\propto r^3$)."
				],
				callout: {
					kind: 'insight',
					text: 'Johannes Kepler found this rule from the planets in 1619. Later, Isaac Newton showed that gravity makes it true.'
				},
				changes: ['+ space station orbit', '+ table', '+ Moon arrow'],
				metrics: { r: '?', h: '?', T: '23 h 56 min', v: '?' },
				scene: {
					entities: {
						...stars(),
						...earth(CX, CY, RE_S),
						...orbit('orbitA', 6771),
						...sat('satA', CX + 6771 * K * 0.7071, CY - 6771 * K * 0.7071, 0.6),
						stL: text(CX, CY + 50, 'space station', {
							size: 14,
							tone: 'muted',
							anchor: 'middle'
						}),
						kepler: table(
							390,
							60,
							[
								['orbit', 'r (km)', 'T (min)', '$r^3 \\div T^2$'],
								['station', '6,771', '92.4', '36.4 million'],
								['Moon', '384,400', '39,341', '36.7 million']
							],
							{ colW: [80, 90, 80, 130], rowH: 44, size: 16 }
						),
						moon: segment(CX + 40, 400, 760, 400, { tone: 'muted', width: 2, arrow: 'end' }),
						moonL: text(560, 380, 'Moon: 384,400 km away', { size: 16, tone: 'muted' })
					}
				}
			},
			{
				short: '4 times further',
				chapter: 'predict',
				title: 'Four times as far out',
				body: [
					"One satellite circles 10,000 km from Earth's centre, taking about 2.8 hours per lap. Another is 4 times as far out, at 40,000 km."
				],
				revealBody: [
					'$4^3 = 64$, so $T^2$ is 64 times bigger, and T is $\\sqrt{64} = $ <b>8 times</b> longer: about $2.8 \\times 8 \\approx 22$ hours. (More exactly, 2.76 × 8 = 22.1 h.)'
				],
				changes: [
					'− table and station',
					'+ orbits at 10,000 km and 40,000 km',
					'~ after the reveal: "1 lap: 22.1 h"'
				],
				metrics: { r: '?', h: '?', T: '?', v: '?' },
				predict: {
					question: '4 times further out, one lap takes how many times as long?',
					choices: [
						{
							text: '4 times',
							hint: 'Further out, the path is longer and the satellite is also slower. Both make the lap longer.'
						},
						{ text: '8 times', correct: true },
						{ text: '16 times', hint: 'The rule uses $r^3$, not $r^2$: $T^2$ grows like $4^3$.' },
						{
							text: '64 times',
							hint: '64 is how much $T^2$ grows. T itself grows by the square root of that.'
						}
					]
				},
				scene: { entities: fourTimes(false) },
				live: ({ revealed }) => ({ scene: { entities: fourTimes(Boolean(revealed)) } })
			},
			{
				short: 'Find the height',
				chapter: 'explore',
				title: 'Find the orbit that keeps pace',
				body: [
					'Drag the slider to move the orbit in or out. Both start above your roof. After 6 hours, see where the satellite is compared with your roof.',
					'Close in, the satellite races ahead. Far out, it falls behind. Near <b>42,000 km</b> from the centre, it stays overhead.'
				],
				changes: [
					'− second orbit',
					'+ slider for the orbit',
					'+ roof and satellite after 6 hours',
					'+ panel'
				],
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'r',
							label: "Distance from Earth's centre (thousand km)",
							min: 7,
							max: 50,
							step: 0.1,
							value: 20
						}
					]
				},
				scene: { entities: sliderScene(20) },
				metrics: sliderMetrics(20),
				live: (vars) => ({
					scene: { entities: sliderScene(Number(vars.r)) },
					metrics: sliderMetrics(Number(vars.r))
				})
			},
			{
				short: 'Exactly where',
				chapter: 'derive',
				title: 'Use a fractional power',
				body: [
					"23 h 56 min is 1,436 minutes, about 15.54 times the station's 92.4. Since $T^2 \\propto r^3$, $r^3$ must be $15.54^2 \\approx 241.5$ times bigger. So r is $\\sqrt[3]{241.5} = 15.54^{2/3} \\approx 6.228$ times bigger: $6{,}771 \\times 6.228 \\approx 42{,}170$ km.",
					"With more exact numbers, space agencies get <b>42,164 km</b> from Earth's centre."
				],
				callout: {
					kind: 'warn',
					text: "That is not the height above the ground. Subtract Earth's radius, about 6,378 km at the equator: $42{,}164 - 6{,}378 = 35{,}786$ km up."
				},
				changes: ['~ orbit to 42,164 km', '+ radius and height labels', '+ panel'],
				metrics: { r: '42,164 km', h: '35,786 km', T: '23 h 56 min', v: '?' },
				scene: {
					entities: {
						...geoScene(),
						radius: segment(CX, CY, CX + GEO_S, CY, { tone: 'given', width: 2 }),
						radiusL: text(CX + GEO_S / 2 + 10, CY + 18, '42,164 km', { size: 16, tone: 'given' }),
						upL: text(CX + 10, CY - (RE_S + GEO_S) / 2, '35,786 km up', {
							size: 16,
							tone: 'error',
							anchor: 'start'
						}),
						calc: panel(
							450,
							40,
							330,
							[
								'$T$: $1436 \\div 92.4 \\approx 15.54$ times',
								'$r^3$: $15.54^2 \\approx 241.5$ times',
								'$r$: $15.54^{2/3} = \\sqrt[3]{241.5} \\approx 6.228$',
								'$r \\approx 6771 \\times 6.228 \\approx 42{,}170$ km',
								'height $\\approx 42{,}164 - 6{,}378 = 35{,}786$'
							],
							{ highlight: 4, size: 16 }
						)
					}
				}
			},
			{
				short: 'How fast',
				chapter: 'derive',
				title: 'Speed = distance ÷ time',
				body: [
					'One lap is the circumference of the orbit: $2\\pi r = 2 \\times 3.1416 \\times 42{,}164 \\approx 264{,}900$ km. It takes 23 h 56 min, which is 86,160 seconds.',
					'Speed = distance ÷ time: $264{,}900 \\div 86{,}160 \\approx$ <b>3.07 km/s</b>. That is about 11,000 km/h, more than 12 times as fast as a passenger jet (about 900 km/h).'
				],
				changes: ['~ orbit highlighted', '+ arrow along the orbit', '~ panel'],
				metrics: { r: '42,164 km', h: '35,786 km', T: '23 h 56 min', v: '3.07 km/s' },
				scene: {
					entities: {
						...geoScene(),
						lapArc: arc(CX, CY, GEO_S, 100, 440, { tone: 'result', arrow: true }),
						calc: panel(
							450,
							40,
							330,
							[
								'one lap $= 2\\pi r$',
								'$= 2 \\times 3.1416 \\times 42{,}164$',
								'$\\approx 264{,}900$ km',
								'time = 86,160 s',
								'speed $\\approx 264{,}900 \\div 86{,}160$',
								'$\\approx 3.07$ km/s'
							],
							{ highlight: 5, size: 16 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A geostationary satellite circles once every 23 h 56 min, the time the Earth takes to spin once, so it stays above one spot.</li><li>Kepler\'s law $T^2 \\propto r^3$ fixes the distance: $r = 6{,}771 \\times 15.54^{2/3} \\approx 42{,}164$ km from the centre, 35,786 km up.</li><li>Speed = $2\\pi r \\div T \\approx 3.07$ km/s.</li></ul>',
					'<b>Maths used:</b> exponents (squares and cubes), fractional exponents (the power $\\frac{2}{3}$), circles and π (the length of one lap) and speed = distance ÷ time.'
				],
				changes: ['− panel', '+ height and speed labels'],
				metrics: { r: '42,164 km', h: '35,786 km', T: '23 h 56 min', v: '3.07 km/s' },
				scene: {
					entities: {
						...geoScene(),
						upL: text(CX + 10, CY - (RE_S + GEO_S) / 2, '35,786 km up', {
							size: 18,
							tone: 'error',
							anchor: 'start'
						}),
						speedL: text(CX + 30, CY - GEO_S - 4, '3.07 km/s', {
							size: 18,
							tone: 'result',
							anchor: 'start'
						}),
						rule: text(620, 225, '$T^2 \\propto r^3$', { size: 30, tone: 'ink' })
					}
				}
			}
		]
	}
};

function sliderMetrics(rThousand: number) {
	const r = rThousand * 1000;
	return { r: `${km(r)} km`, h: `${km(r - RE)} km`, T: hm(lapHours(r)), v: '?' };
}

export default caseStudy;
