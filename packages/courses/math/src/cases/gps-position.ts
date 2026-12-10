import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	point,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/gps-position.md
 * Sky scene: curved ground along the bottom, phone at (400, 315).
 * Flat map: x 0–20, y 0–16 at 25 scene units per square. Satellites A(5, 5),
 * B(14, 8), C(9, 12); the phone is 5, 5 and 4 squares away, at P(9, 8).
 * Circles A and B also meet at Q(10, 5), which is √50 ≈ 7.07 from C.
 */

type Entities = Record<string, Entity>;

const G: Frame = { x: 40, y: 25, w: 475, h: 400, xmin: 0, xmax: 19, ymin: 0, ymax: 16 };
const U = 25;
const mx = (x: number) => G.x + x * U;
const my = (y: number) => G.y + G.h - y * U;

const SATS = {
	A: { x: 5, y: 5, r: 5 },
	B: { x: 14, y: 8, r: 5 },
	C: { x: 9, y: 12, r: 4 }
} as const;
type SatName = keyof typeof SATS;

/** A satellite: body and two solar panels, centred at (x, y). */
function sat(p: string, x: number, y: number, s = 1): Entities {
	return {
		[`${p}Body`]: rect(x - 6 * s, y - 6 * s, 12 * s, 12 * s, { tone: 'given', fill: 0.85 }),
		[`${p}L`]: rect(x - 22 * s, y - 4 * s, 14 * s, 8 * s, { tone: 'blue', fill: 0.7 }),
		[`${p}R`]: rect(x + 8 * s, y - 4 * s, 14 * s, 8 * s, { tone: 'blue', fill: 0.7 })
	};
}

const PHONE: [number, number] = [400, 315];

function ground(): Entities {
	const pts: number[] = [];
	for (let x = 30; x <= 770; x += 20) pts.push(x, 335 + (x - 400) ** 2 / 2400);
	pts.push(770, 430, 30, 430);
	return { ground: polygon(pts, { tone: 'teal', fill: 0.25, width: 1.5 }) };
}

function phone(found: boolean): Entities {
	const [x, y] = PHONE;
	return {
		phone: rect(x - 14, y - 26, 28, 48, { tone: 'ink', fill: 0.15, width: 2 }),
		dot: counter(x, y - 2, { r: 5, tone: found ? 'blue' : 'muted' })
	};
}

const SKY: Record<string, [number, number]> = {
	A: [120, 70],
	B: [330, 44],
	C: [600, 70],
	D: [720, 150]
};

function sky(names: string[], found: boolean): Entities {
	const out: Entities = { ...ground(), ...phone(found) };
	for (const n of names) {
		const [x, y] = SKY[n]!;
		Object.assign(out, sat(`s${n}`, x, y, 1.2));
		out[`sig${n}`] = segment(x, y + 8, PHONE[0], PHONE[1] - 28, {
			tone: 'error',
			width: 1.5,
			dashed: true
		});
		out[`l${n}`] = text(x, y - 24, n, { size: 16, tone: 'ink' });
	}
	return out;
}

function map(names: SatName[]): Entities {
	const out: Entities = { ax: axes(G, { xstep: 2, ystep: 2, grid: true }) };
	for (const n of names) {
		const s = SATS[n];
		Object.assign(out, sat(`s${n}`, mx(s.x), my(s.y), 0.9));
		out[`l${n}`] = text(mx(s.x), my(s.y) - 22, n, { size: 16, tone: 'ink' });
	}
	return out;
}

const ring = (n: SatName, o = {}) => {
	const s = SATS[n];
	return { [`c${n}`]: circle(mx(s.x), my(s.y), s.r * U, { tone: 'blue', ...o }) };
};

function predictScene(revealed: boolean): Entities {
	const out: Entities = {
		...map(['A']),
		note: text(650, 200, 'you are 5 squares from A', { size: 18, tone: 'given' })
	};
	if (revealed) {
		Object.assign(out, ring('A'));
		[0, 60, 135, 210, 300].forEach((a, i) => {
			const r = (a * Math.PI) / 180;
			out[`e${i}`] = point(G, 5 + 5 * Math.cos(r), 5 + 5 * Math.sin(r), { tone: 'result', r: 5 });
		});
	} else out.q = text(mx(5) + 70, my(5) - 40, '?', { size: 40, tone: 'unknown' });
	return out;
}

function toggleScene(n: number): Entities {
	const names: SatName[] = (['A', 'B', 'C'] as const).slice(0, n);
	const out: Entities = { ...map(['A', 'B', 'C']) };
	for (const s of names) Object.assign(out, ring(s));
	if (n >= 2) {
		out.P = point(G, 9, 8, {
			tone: n === 3 ? 'result' : 'unknown',
			r: 8,
			label: n === 3 ? 'you' : '?',
			labelPos: 'ne'
		});
		out.Q = point(G, 10, 5, {
			tone: 'unknown',
			r: 8,
			label: '?',
			labelPos: 'se',
			alpha: n === 3 ? 0.25 : 1
		});
	}
	return out;
}

const toggleMetrics = (n: number) => ({
	n,
	dist: '5 squares',
	pos: n === 3 ? '(9, 8)' : '?'
});

const caseStudy: CaseStudyInput = {
	category: 'space',
	uses: ['rates-and-speed', 'equation-of-a-circle', 'distance-formula'],
	lesson: {
		id: 'gps-position',
		title: 'How your phone knows where you are',
		summary:
			'Your phone times signals from satellites, turns each time into a distance, and finds the one spot where the circles meet.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'n', label: 'Satellites' },
			{ key: 'dist', label: 'Distance to A' },
			{ key: 'pos', label: 'Position' }
		],
		steps: [
			{
				short: 'The blue dot',
				chapter: 'problem',
				title: 'How does your phone know where you are?',
				body: [
					"Your phone's map shows a blue dot exactly where you stand. Nobody told it where you are.",
					'High above, satellites keep sending radio signals that say "this is satellite A, and the time is now…". How can a few signals give your position?'
				],
				changes: ['+ ground and phone', '+ three satellites', '+ signals', '+ "you are here = ?"'],
				metrics: { n: '?', dist: '?', pos: '?' },
				scene: {
					entities: {
						...sky(['A', 'B', 'C'], false),
						q: text(428, 296, 'you are here = ?', { size: 20, tone: 'unknown', anchor: 'start' })
					}
				}
			},
			{
				short: 'Time to distance',
				chapter: 'derive',
				title: 'A travel time is a distance',
				body: [
					'The phone compares the time in the signal with its own clock. Say the signal took <b>0.07 seconds</b> to arrive.',
					'Radio signals travel at the speed of light: about 300,000 km every second. Distance = speed × time $= 300{,}000 \\times 0.07 = $ <b>21,000 km</b>. So you are 21,000 km from satellite A.'
				],
				callout: {
					kind: 'concept',
					text: 'Radio waves are a kind of light, which you cannot see. They travel at the speed of light, about 300,000 km/s.'
				},
				changes: ['− satellites B and C', '+ "0.07 s" on the signal', '+ panel'],
				metrics: { n: 1, dist: '21,000 km', pos: '?' },
				scene: {
					entities: {
						...sky(['A'], false),
						tL: text(255, 190, '0.07 s', { size: 20, tone: 'error', anchor: 'end' }),
						calc: panel(
							470,
							40,
							310,
							[
								'light: about 300,000 km/s',
								'time = 0.07 s',
								'distance = speed × time',
								'$= 300{,}000 \\times 0.07$',
								'$= 21{,}000$ km'
							],
							{ highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Where could you be?',
				chapter: 'predict',
				title: 'One distance, many places',
				body: [
					'To see the idea, picture it flat: a map with the satellites on it. Here, your phone is <b>5 squares</b> from satellite A.'
				],
				revealBody: [
					'Every spot 5 squares from A fits, and together they make a <b>circle</b> with A at its centre. (In real, 3D space it is a sphere: the surface of a ball.)'
				],
				changes: [
					'− sky scene',
					'+ flat map',
					'+ satellite A',
					'~ after the reveal: circle around A'
				],
				metrics: { n: 1, dist: '5 squares', pos: '?' },
				predict: {
					question: 'You are exactly 5 squares from A. Where could you be?',
					choices: [
						{
							text: 'at one exact spot',
							hint: 'A distance has no direction. Which other spots are also 5 squares from A?'
						},
						{ text: 'anywhere on a circle around A', correct: true },
						{
							text: 'somewhere on one straight line from A',
							hint: 'That line points one way only. Spots in other directions can be just as far.'
						}
					]
				},
				scene: { entities: predictScene(false) },
				live: ({ revealed }) => ({ scene: { entities: predictScene(Boolean(revealed)) } })
			},
			{
				short: 'More satellites',
				chapter: 'explore',
				title: 'Add satellites one at a time',
				body: [
					'Switch between one, two and three satellites. Each satellite gives one circle, and you must be on <b>all</b> of them.',
					'Two circles usually meet at two points, so two satellites leave two possible places. The third circle passes through only one of them: <b>(9, 8)</b>.'
				],
				changes: ['+ satellites B and C', '+ toggle', '~ circles and crossing points update'],
				interact: {
					kind: 'toggle',
					key: 'n',
					label: 'Satellites heard',
					value: '1',
					options: [
						{ value: '1', label: '1' },
						{ value: '2', label: '2' },
						{ value: '3', label: '3' }
					]
				},
				scene: { entities: toggleScene(1) },
				metrics: toggleMetrics(1),
				live: (vars) => {
					const n = Number(vars.n);
					return { scene: { entities: toggleScene(n) }, metrics: toggleMetrics(n) };
				}
			},
			{
				short: 'Check it',
				chapter: 'derive',
				title: 'Check with the distance formula',
				body: [
					'Circle A is every point 5 squares from A(5, 5): $(x-5)^2 + (y-5)^2 = 25$. P(9, 8) fits: $4^2 + 3^2 = 25$. So does Q(10, 5): $5^2 + 0^2 = 25$. Both also fit circle B.',
					'Satellite C(9, 12) says you are 4 squares away. Distance formula: P is $\\sqrt{0^2 + 4^2} = 4$ away, but Q is $\\sqrt{1^2 + 7^2} = \\sqrt{50} \\approx 7.07$. So you are at <b>P(9, 8)</b>.'
				],
				changes: ['+ points P and Q', '+ lines from C', '+ panel'],
				metrics: { n: 3, dist: '5 squares', pos: '(9, 8)' },
				scene: {
					entities: {
						...map(['A', 'B', 'C']),
						...ring('A'),
						...ring('B'),
						...ring('C'),
						toP: segment(mx(9), my(12), mx(9), my(8), { tone: 'result', width: 3 }),
						toQ: segment(mx(9), my(12), mx(10), my(5), { tone: 'error', width: 2, dashed: true }),
						P: point(G, 9, 8, { tone: 'result', r: 8, label: 'P', labelPos: 'nw' }),
						Q: point(G, 10, 5, { tone: 'unknown', r: 8, label: 'Q', labelPos: 'se' }),
						calc: panel(
							530,
							40,
							250,
							[
								'A: $(x-5)^2 + (y-5)^2 = 25$',
								'P: $4^2 + 3^2 = 25$ ✓',
								'Q: $5^2 + 0^2 = 25$ ✓',
								'to C(9, 12):',
								'P: $\\sqrt{0^2 + 4^2} = 4$ ✓',
								'Q: $\\sqrt{1^2 + 7^2} \\approx 7.07$ ✗'
							],
							{ highlight: 4, size: 16 }
						)
					}
				}
			},
			{
				short: 'Exact clocks',
				chapter: 'insight',
				title: 'Why the clocks must be perfect',
				body: [
					'Every distance comes from a time, and light is very fast. A clock that is wrong by just <b>one millionth of a second</b> moves the circle by $300{,}000 \\times 0.000001 = 0.3$ km: 300 m.',
					"Satellites carry very exact atomic clocks. Your phone's clock is not that good, so it listens to a <b>fourth satellite</b> and uses the extra circle to correct its own clock."
				],
				callout: {
					kind: 'warn',
					text: 'A tiny timing error is a big distance error. 0.001 s would put you 300 km away.'
				},
				changes: ['− flat map', '+ sky scene with four satellites', '+ panel'],
				metrics: { n: 4, dist: '21,000 km', pos: 'found' },
				scene: {
					entities: {
						...sky(['A', 'B', 'C', 'D'], true),
						calc: panel(
							30,
							196,
							230,
							['clock error: 0.000001 s', '× 300,000 km/s', '= 0.3 km = 300 m'],
							{ highlight: 2, size: 16 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Distance = speed × time: 0.07 s at about 300,000 km/s is about 21,000 km.</li><li>Knowing your distance from one satellite puts you somewhere on a circle around it (a sphere in 3D).</li><li>Two circles meet at two points; a third circle picks one. A fourth satellite fixes the phone\'s clock.</li></ul>',
					'<b>Maths used:</b> speed = distance ÷ time, the equation of a circle and the distance formula.'
				],
				changes: ['− sky scene', '+ flat map with three circles'],
				metrics: { n: 3, dist: '5 squares', pos: '(9, 8)' },
				scene: { entities: toggleScene(3) }
			}
		]
	}
};

export default caseStudy;
