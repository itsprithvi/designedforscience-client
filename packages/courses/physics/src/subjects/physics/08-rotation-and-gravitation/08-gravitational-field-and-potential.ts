import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/08-gravitational-field-and-potential.md
 * No physics kit yet: the Earth is a filled circle, the satellite a rect body
 * with two rect panels (ids sat, satW1, satW2; a dashed copy is ghost*), field
 * arrows are segments pointing at the centre. Persistent ids: earth, sat*,
 * ghost*, dimA/dimL (the 6400 km dimension line).
 *
 * g = 9.8 N/kg at R = 6.4 × 10⁶ m, so GM/R = gR = 62.72 MJ/kg. At n Earth radii:
 * g = 9.8/n², V = −62.72/n MJ/kg, energy to lift 1 kg from R = 62.72(1 − 1/n) MJ,
 * mgh guess = 62.72(n − 1) MJ. Satellite 1000 kg to 2R: 3.14 × 10¹⁰ J (mgh 6.27 × 10¹⁰ J).
 */

type Entities = Record<string, Entity>;

const G0 = 9.8; // N/kg at the ground
const R_KM = 6400;
const GR = 62.72; // MJ/kg = gR
const field = (n: number) => G0 / (n * n);
const lift = (n: number) => GR * (1 - 1 / n);
const boxGuess = (n: number) => GR * (n - 1);
const mj = (v: number) => v.toFixed(1);
/** "6400 km", "12 800 km" */
function km(n: number) {
	const v = Math.round(n * R_KM);
	const s = String(v);
	return `${v >= 10000 ? `${s.slice(0, -3)} ${s.slice(-3)}` : s} km`;
}
const gStr = (n: number) => `${field(n).toFixed(2)} N/kg`;

const metricsOf = (r: string, g: string, V: string, E: string) => ({ r, g, V, E });

/** Satellite drawing centred at (cx, cy); a dashed outline when ghost. */
function satellite(id: string, cx: number, cy: number, ghost = false): Entities {
	const o = ghost ? { dashed: true, fill: 0, tone: 'muted' as const } : undefined;
	return {
		[id]: rect(cx - 8, cy - 7, 16, 14, o ?? { tone: 'given', fill: 0.7 }),
		[`${id}W1`]: rect(cx - 30, cy - 4, 20, 8, o ?? { tone: 'blue', fill: 0.5 }),
		[`${id}W2`]: rect(cx + 10, cy - 4, 20, 8, o ?? { tone: 'blue', fill: 0.5 })
	};
}

const EARTH_BIG = (label = true) =>
	circle(150, 260, 80, { tone: 'blue', filled: true, label: label ? 'Earth' : undefined });

/** Earth, the satellite at the ground or at 2R, the other spot dashed, and the dimension line. */
function launch(up: boolean): Entities {
	return {
		earth: EARTH_BIG(),
		...satellite('sat', 150, up ? 100 : 170),
		...satellite('ghost', 150, up ? 170 : 100, true),
		dimA: segment(250, 180, 250, 100, { width: 1.5, arrow: 'both', tone: 'muted' }),
		dimL: text(258, 140, '6400 km', { size: 15, tone: 'muted', anchor: 'start' })
	};
}

// ── Step 2: field arrows ────────────────────────────────────────────────────
const FX = 210;
const FY = 230;
function ring(prefix: string, rho: number, n: number): Entities {
	const len = field(n) * 14;
	const out: Entities = {};
	for (let i = 0; i < 8; i++) {
		const a = (i * Math.PI) / 4;
		const c = Math.cos(a);
		const s = Math.sin(a);
		out[`${prefix}${i}`] = segment(
			FX + rho * c,
			FY - rho * s,
			FX + (rho - len) * c,
			FY - (rho - len) * s,
			{ width: 2.5, arrow: 'end', tone: 'error' }
		);
	}
	return out;
}

// ── Step 3: the space station ───────────────────────────────────────────────
const ISS_N = 6800 / 6400;
function station(revealed: boolean) {
	const g = field(ISS_N);
	const out: Entities = {
		earth: circle(200, 300, 110, { tone: 'blue', filled: true }),
		earthT: text(200, 330, 'Earth', { size: 16, tone: 'muted' }),
		...satellite('sat', 200, 178),
		satT: text(200, 145, 'space station, 400 km up', { size: 16, tone: 'muted' }),
		t1: text(590, 170, 'Ground: 9.8 N/kg', { size: 20 }),
		t2: text(590, 215, revealed ? '9.8 × (6400 ÷ 6800)² = 8.7 N/kg' : '400 km up: ? N/kg', {
			size: revealed ? 18 : 20,
			tone: revealed ? 'result' : 'unknown'
		}),
		t3: text(590, 260, '6400 + 400 = 6800 km from the centre', { size: 16, tone: 'muted' })
	};
	if (revealed) {
		out.satF = segment(200, 186, 200, 186 + g * 6, { width: 3, arrow: 'end', tone: 'error' });
		out.satL = text(212, 242, `${g.toFixed(1)} N/kg`, {
			size: 16,
			tone: 'error',
			anchor: 'start'
		});
	} else out.satL = text(215, 242, '?', { size: 24, tone: 'unknown' });
	return {
		scene: { entities: out },
		metrics: metricsOf('6800 km', revealed ? `${g.toFixed(1)} N/kg` : '?', '?', '?')
	};
}

// ── Step 4: area under the graph ────────────────────────────────────────────
const AF: Frame = { x: 70, y: 60, w: 400, h: 300, xmin: 0, xmax: 5, ymin: 0, ymax: 10 };

function areaPoints(n: number): number[] {
	const pts = [1, 0];
	const k = 30;
	for (let i = 0; i <= k; i++) {
		const x = 1 + ((n - 1) * i) / k;
		pts.push(x, field(x));
	}
	pts.push(n, 0);
	return pts;
}

function area(n: number) {
	return {
		scene: {
			entities: {
				graph: axes(AF, {
					xstep: 1,
					ystep: 2,
					xlabel: 'distance from the centre (Earth radii)',
					ylabel: 'g (N/kg)'
				}),
				box: polygon([1, 0, n, 0, n, G0, 1, G0], {
					frame: AF,
					dashed: true,
					fill: 0,
					tone: 'muted'
				}),
				shade: polygon(areaPoints(n), { frame: AF, fill: 0.35, tone: 'result' }),
				curve: plot(
					AF,
					sample(AF, (x) => field(x), 100, 1, 5),
					{ tone: 'error' }
				),
				read: panel(
					500,
					90,
					270,
					[
						'Shaded area (true):',
						`${mj(lift(n))} MJ`,
						'Dashed box ($mgh$):',
						`${mj(boxGuess(n))} MJ`
					],
					{ title: `Lift 1 kg from R to ${n}R`, size: 16, highlight: 1 }
				)
			}
		},
		metrics: metricsOf(km(n), gStr(n), '?', `${mj(lift(n))} MJ/kg`)
	};
}

// ── Step 6: potential at 2R ─────────────────────────────────────────────────
const VF: Frame = { x: 70, y: 60, w: 400, h: 320, xmin: 0, xmax: 5, ymin: -70, ymax: 0 };

function twice(revealed: boolean) {
	const x2 = sx(VF, 2);
	const out: Entities = {
		graph: axes(VF, {
			xstep: 1,
			ystep: 10,
			xlabel: 'distance (Earth radii)',
			ylabel: 'V (MJ/kg)'
		}),
		curve: plot(
			VF,
			sample(VF, (x) => -GR / x, 100, 1, 5),
			{ tone: 'accent' }
		),
		ground: point(VF, 1, -GR, { tone: 'given', label: 'ground', labelPos: 'se' }),
		t1: text(620, 170, 'Ground (R): −62.7 MJ/kg', { size: 19 }),
		t2: text(620, 215, revealed ? '2R: −62.7 ÷ 2 = −31.4 MJ/kg' : '2R: ? MJ/kg', {
			size: 19,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		out.p2 = point(VF, 2, -GR / 2, { tone: 'result', label: '−31.4', labelPos: 'se' });
		out.t3 = text(620, 260, 'Climb R → 2R: 31.4 MJ/kg ✓', { size: 18, tone: 'result' });
	} else {
		out.guide = segment(x2, sy(VF, -8), x2, sy(VF, -66), {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		});
		out.q = text(x2 + 18, sy(VF, -45), '?', { size: 26, tone: 'unknown' });
	}
	return {
		scene: { entities: out },
		metrics: metricsOf(
			km(2),
			gStr(2),
			revealed ? '−31.4 MJ/kg' : '?',
			revealed ? '31.4 MJ/kg' : '?'
		)
	};
}

const lesson: LessonInput = {
	id: 'gravitational-field-and-potential',
	title: 'Gravitational field and potential',
	summary:
		'A rocket lifts a satellite 6400 km up, and mgh gets the energy wrong by a factor of two. Find out why, and meet the field and the potential that get it right.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['universal-gravitation', 'potential-energy'],
	metrics: [
		{ key: 'r', label: 'Distance' },
		{ key: 'g', label: 'Field' },
		{ key: 'V', label: 'Potential' },
		{ key: 'E', label: 'Energy' }
	],
	goals: [
		{ text: 'Define the field strength $g = F/m = GM/r^2$, in N/kg', step: 2 },
		{ text: 'Work out $g$ high above the ground', step: 3 },
		{ text: 'See the energy to lift 1 kg as the area under the graph of $g$', step: 4 },
		{ text: 'Use the potential $V = -GM/r$, with zero far away', step: 5 },
		{ text: 'Find the energy to lift a satellite from the change in potential', step: 7 }
	],
	steps: [
		{
			short: 'Lifting a satellite',
			chapter: 'problem',
			title: 'How much energy does it take to lift a satellite?',
			body: [
				'A rocket must lift a 1000 kg satellite to 6400 km above the ground, one Earth radius up. Leave out the speed it needs to orbit: how much energy does it take only to raise it there?',
				'$E_p = mgh$ gives $6.27 \\times 10^{10}$ J. But that formula assumes $g = 9.8$ N/kg all the way up, and you know gravity weakens with height. <b>Is $mgh$ right here?</b>'
			],
			changes: [
				'+ the Earth and a 1000 kg satellite',
				'+ where it must go, 6400 km up',
				'+ the mgh answer, and the question'
			],
			metrics: metricsOf('6400 km', '9.8 N/kg', '?', '?'),
			scene: {
				entities: {
					...launch(false),
					satT: text(112, 170, '1000 kg', { size: 15, tone: 'muted', anchor: 'end' }),
					guess: panel(
						380,
						110,
						390,
						[
							'$E = mgh = 1000 \\times 9.8 \\times 6.4 \\times 10^6$',
							'$E = 6.27 \\times 10^{10}$ J'
						],
						{ title: 'If g stayed 9.8 N/kg', size: 17, highlight: 1 }
					),
					ask: text(575, 260, 'Is that right?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The field',
			chapter: 'derive',
			title: 'The pull on each kilogram, everywhere',
			body: [
				'Instead of one pair of masses, describe the pull at every point around the Earth. Put a 1 kg test mass there: the force on it is the <b>gravitational field strength</b>, $g = F/m$, in newtons per kilogram (N/kg).',
				'From the law of gravitation with $m = 1$ kg, $g = \\dfrac{GM}{r^2}$, where $M$ is the Earth’s mass. Every arrow points at the centre, and they shrink as $1/r^2$. At the ground, $g = 9.8$ N/kg.'
			],
			callout: {
				kind: 'concept',
				text: 'N/kg and m/s² are the same unit, because 1 N = 1 kg m/s². So $g$ is both the pull on each kilogram and the acceleration of anything falling freely there.'
			},
			changes: ['− satellite and panel', '+ field arrows at 2R and 3R', '+ g = GM/r²'],
			metrics: metricsOf('6400 km', '9.8 N/kg', '?', '?'),
			scene: {
				entities: {
					earth: circle(FX, FY, 60, { tone: 'blue', filled: true }),
					earthT: text(FX, FY, 'Earth', { size: 16, tone: 'muted' }),
					r2: circle(FX, FY, 120, { dashed: true, tone: 'muted' }),
					r3: circle(FX, FY, 180, { dashed: true, tone: 'muted' }),
					...ring('f2_', 120, 2),
					...ring('f3_', 180, 3),
					l2: text(FX + 10, FY - 137, `2R: ${gStr(2)}`, {
						size: 14,
						tone: 'error',
						anchor: 'start'
					}),
					l3: text(FX + 10, FY - 194, `3R: ${gStr(3)}`, {
						size: 14,
						tone: 'error',
						anchor: 'start'
					}),
					law: panel(
						430,
						80,
						340,
						[
							'$g = \\dfrac{F}{m}$ (N/kg)',
							'$g = \\dfrac{GM}{r^2}$',
							'Ground: $g = \\dfrac{6.67 \\times 10^{-11} \\times 6.0 \\times 10^{24}}{(6.4 \\times 10^6)^2}$',
							'$g = 9.77 \\approx 9.8$ N/kg'
						],
						{ title: 'Gravitational field strength', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'The space station',
			chapter: 'predict',
			title: 'What is g at the space station?',
			body: [
				'The International Space Station orbits 400 km above the ground, so it is 6800 km from the Earth’s centre. Astronauts inside float about. What is the field strength $g$ up there?'
			],
			revealBody: [
				'$g = 9.8 \\times \\left(\\dfrac{6400}{6800}\\right)^2 = $ <b>8.7 N/kg</b>, only 11% less than on the ground. 400 km is small next to the Earth’s 6400 km radius.'
			],
			callout: {
				kind: 'warn',
				text: 'Astronauts don’t float because there is no gravity. At 400 km, $g$ is still 8.7 N/kg. They float because they and the station are falling round the Earth together; the next lesson shows how.'
			},
			changes: [
				'− rings and arrows',
				'+ a big Earth with the space station',
				'~ (after you answer) + its 8.7 N/kg arrow'
			],
			metrics: station(false).metrics,
			predict: {
				question: 'At the space station, g is about…',
				choices: [
					{
						text: '0 N/kg: astronauts float, so there is no gravity',
						hint: 'The station is only 400 km up; the Earth still pulls hard there. Without that pull it would fly off in a straight line.'
					},
					{
						text: '9.8 N/kg: 400 km is too little to matter',
						hint: '400 km is small next to 6400 km, but not nothing. Work out $(6400 \\div 6800)^2$.'
					},
					{ text: '8.7 N/kg', correct: true },
					{
						text: '4.9 N/kg: half as much',
						hint: 'Half would need you 1.41 times as far from the centre, about 9050 km. The station is only 6800 km out.'
					}
				]
			},
			scene: station(false).scene,
			live: ({ revealed }) => station(revealed === true)
		},
		{
			short: 'Area under the graph',
			chapter: 'explore',
			title: 'The energy to lift 1 kg is an area',
			body: [
				'To lift 1 kg you push up with its weight, $g$ newtons, so each metre up costs $g$ joules. Force × distance is the <b>area under the graph</b> of $g$ against distance.',
				'Drag the slider. The shaded area is the real energy. The dashed box is what $mgh$ assumes: $g = 9.8$ N/kg all the way up. Up to 2R, the real energy is 31.4 MJ per kilogram (a megajoule, MJ, is a million joules): <b>half</b> of the 62.7 MJ from $mgh$.'
			],
			callout: {
				kind: 'tip',
				text: 'Near the ground the curve is almost flat, so the box and the area agree. That is why $mgh$ works for stairs, hills and aeroplanes.'
			},
			changes: [
				'− Earth and station',
				'+ graph of g against distance',
				'+ shaded area and mgh box',
				'+ height slider'
			],
			metrics: area(2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'n', label: 'Lift to (Earth radii)', min: 1.5, max: 5, step: 0.5, value: 2 }
				]
			},
			scene: area(2).scene,
			live: (v) => area(Number(v.n))
		},
		{
			short: 'All the way out',
			chapter: 'derive',
			title: 'Gravitational potential: zero far away',
			body: [
				'Keep lifting farther. Each extra step costs less, because the pull out there is weaker. Add it all up, all the way out, and the total is never more than <b>62.7 MJ per kilogram</b>.',
				'So call “very far away” the zero of energy. The <b>gravitational potential</b> $V$ at a point is the energy per kilogram there, measured from that zero. On the ground each kilogram is 62.7 MJ short of zero, so $V = -62.7$ MJ/kg. In general $V = -\\dfrac{GM}{r}$, and a mass $m$ has potential energy $U = mV$.'
			],
			callout: {
				kind: 'concept',
				text: 'Potential is per kilogram (J/kg); potential energy belongs to one object (J). On the ground $GM/R = gR$, because $g = GM/R^2$.'
			},
			changes: ['− graph and slider', '+ table: lifting farther and farther', '+ V = −GM/r'],
			metrics: metricsOf('6400 km', '9.8 N/kg', '−62.7 MJ/kg', '62.7 MJ/kg'),
			scene: {
				entities: {
					tbl: table(
						40,
						80,
						[
							['Lift 1 kg from R to', 'Energy needed'],
							['2R', `${mj(lift(2))} MJ`],
							['5R', `${mj(lift(5))} MJ`],
							['10R', `${mj(lift(10))} MJ`],
							['100R', `${mj(lift(100))} MJ`],
							['very far away', `${mj(GR)} MJ`]
						],
						{ colW: [190, 150], highlightRow: 5, size: 17 }
					),
					never: text(210, 345, 'never more than 62.7 MJ', { size: 18, tone: 'result' }),
					pot: panel(
						410,
						70,
						360,
						[
							'$V = -\\dfrac{GM}{r}$ (J/kg)',
							'Ground: $V = -\\dfrac{GM}{R} = -gR$',
							'$= -9.8 \\times 6.4 \\times 10^6$ J/kg',
							'$= -62.7$ MJ/kg',
							'Energy: $U = mV = -\\dfrac{GMm}{r}$'
						],
						{ title: 'Gravitational potential', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Twice as far',
			chapter: 'predict',
			title: 'What is the potential at 2R?',
			body: [
				'On the ground the potential is −62.7 MJ/kg. At 2R, twice as far from the centre, $V = -GM/r$. What is the potential there?'
			],
			revealBody: [
				'<b>−31.4 MJ/kg</b>: half of −62.7, because $V$ goes as $1/r$. It is higher (nearer zero) than on the ground.',
				'The step up, $-31.4 - (-62.7) = 31.4$ MJ/kg, is exactly the area you found under the $g$ graph from R to 2R.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t mix up field and potential. The field $g = GM/r^2$ falls as $1/r^2$. The potential $V = -GM/r$ goes as $1/r$, is always negative, and rises towards zero far away.'
			},
			changes: [
				'− table and panel',
				'+ graph of potential against distance',
				'~ (after you answer) + the point at 2R'
			],
			metrics: twice(false).metrics,
			predict: {
				question: 'At 2R the potential is…',
				choices: [
					{
						text: '−125 MJ/kg: twice as far, twice as much',
						hint: 'Farther out you are closer to escaping, so the potential is nearer zero, not further below it.'
					},
					{ text: '−31.4 MJ/kg', correct: true },
					{
						text: '−15.7 MJ/kg: a quarter, like the field',
						hint: 'The field falls as $1/r^2$, but the potential goes as $1/r$. Twice as far halves it.'
					}
				]
			},
			scene: twice(false).scene,
			live: ({ revealed }) => twice(revealed === true)
		},
		{
			short: 'The satellite',
			chapter: 'technique',
			title: 'The satellite, done properly',
			body: [
				'Now answer the satellite question. The change in potential energy is the mass times the change in potential: $\\Delta U = m\\,(V_2 - V_1)$.',
				'From −62.7 to −31.4 MJ/kg is a rise of 31.4 MJ/kg, so the rocket must give the satellite <b>$3.14 \\times 10^{10}$ J</b>. That is half of what $mgh$ said, because $g$ is weaker higher up.'
			],
			callout: {
				kind: 'tip',
				text: '$mgh$ is still fine near the ground. Up a 100 m tower, $g$ changes so little that the two answers differ by less than 0.002%.'
			},
			changes: ['− potential graph', '+ the satellite, lifted to 2R', '+ working with potentials'],
			metrics: metricsOf(km(2), gStr(2), '−31.4 MJ/kg', '3.14 × 10¹⁰ J'),
			scene: {
				entities: {
					...launch(true),
					work: panel(
						330,
						80,
						440,
						[
							'$\\Delta U = m\\,(V_2 - V_1)$',
							'$V_1 = -62.7$ MJ/kg, $V_2 = -31.4$ MJ/kg',
							'$\\Delta U = 1000 \\times 31.4 \\times 10^6$ J',
							'$\\Delta U = 3.14 \\times 10^{10}$ J',
							'$mgh$ said $6.27 \\times 10^{10}$ J: twice too much'
						],
						{ title: 'Energy to lift 1000 kg from R to 2R', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Field strength</b> $g = F/m = \\dfrac{GM}{r^2}$, in N/kg: the pull on each kilogram. It falls as $1/r^2$.</li><li>At the space station, 400 km up, $g$ is still 8.7 N/kg.</li><li>The energy to lift 1 kg is the <b>area under the $g$ graph</b>; $mgh$ only works while $g$ hardly changes.</li><li><b>Potential</b> $V = -\\dfrac{GM}{r}$, in J/kg, zero far away: −62.7 MJ/kg on the ground.</li><li>Energy to move a mass: $\\Delta U = m\\,(V_2 - V_1)$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how fast must a satellite move to stay up, and how fast to escape the Earth’s pull for good?'
			},
			changes: ['− working', '+ recap card'],
			metrics: metricsOf(km(2), gStr(2), '−31.4 MJ/kg', '3.14 × 10¹⁰ J'),
			scene: {
				entities: {
					...launch(true),
					rules: panel(
						330,
						70,
						440,
						[
							'Field: $g = \\dfrac{GM}{r^2}$ (N/kg)',
							'Lifting energy = area under $g$',
							'Potential: $V = -\\dfrac{GM}{r}$ (J/kg)',
							'$\\Delta U = m\\,(V_2 - V_1)$',
							'$mgh$: only near the ground'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why is the gravitational potential near the Earth a <b>negative</b> number?',
			choices: [
				{
					text: 'Zero is taken far away, and each kilogram needs energy to get out there',
					correct: true
				},
				{ text: 'Gravity pulls downwards, and down is negative' },
				{ text: 'Potential is negative wherever $g$ is less than 9.8 N/kg' },
				{ text: 'The Earth’s mass is counted as negative' }
			],
			explain:
				'With zero far away, a mass near the Earth is short of energy: you must add energy to lift it out to zero, so $V = -GM/r$.'
		},
		{
			kind: 'number',
			question:
				'The potential on the ground is −62.7 MJ/kg. What is it at 4R, four times as far from the Earth’s centre? (Give your answer in MJ/kg, to 1 decimal place.)',
			answer: -15.7,
			tolerance: 0.1,
			unit: 'MJ/kg',
			explain: '$V = -GM/r$ goes as $1/r$, so at 4R it is $-62.7 \\div 4 = -15.7$ MJ/kg.'
		}
	]
};

export default lesson;
