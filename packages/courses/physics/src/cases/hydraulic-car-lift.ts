import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/hydraulic-car-lift.md
 * No physics kit yet: the jack is drawn as in the pascals-law lesson, mirrored
 * (big cylinder on the left, centre x 160; small pump cylinder on the right,
 * x 300–320): open polylines for the walls and pipe, blue oil rects, piston
 * rects, a rod and platform and a polygon car. Ids stay the same in every
 * step, so the car slides up in the pumping step. The one-way valve is a
 * small red circle where the pump cylinder meets the pipe.
 *
 * Numbers (checked with python3): pistons of radius 2 cm and 20 cm,
 * A1 = 12.57 cm², A2 = 1257 cm², ratio 100. Car 10,000 N (about 1020 kg).
 * Push 100 N → P = 100 ÷ 0.0012566 = 79,600 Pa ≈ 80 kPa; × 0.1257 m² =
 * 10,000 N. Each pump: hand 5 cm down → car 0.5 mm up; 200 pumps → hand
 * 10 m, car 10 cm; work 100 × 10 = 10,000 × 0.1 = 1000 J. Ratio 1000 would
 * need a big piston of radius 2 × √1000 = 63 cm.
 */

type Entities = Record<string, Entity>;

const PUSH = 100; // N
const PER_PUMP = 5; // cm the small piston moves on each pump

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

// ── The jack ────────────────────────────────────────────────────────────────
const BX = 160; // centre of the big cylinder
const L = 60; // big cylinder walls (radius 20 cm drawn 100 wide each side)
const R = 260;
const SL = 300; // small cylinder walls
const SR = 320;
const SC = 310;
const PIPE_TOP = 350;
const PIPE_BOT = 378;
const S_TOP = 200; // small piston's top
const B_TOP = 255; // big piston's top
const UP_PX = 3; // scene units per cm the car rises

interface JackOpts {
	push?: string;
	pushTone?: Tone;
	/** How far the car has risen, in cm. */
	rise?: number;
	valve?: boolean;
}

function jack(o: JackOpts = {}): Entities {
	const up = (o.rise ?? 0) * UP_PX;
	const sp = S_TOP;
	const bp = B_TOP - up;
	const e: Entities = {
		oilB: rect(L + 2, bp + 10, R - L - 4, PIPE_TOP - bp - 8, { tone: 'blue', fill: 0.3, width: 0 }),
		oilP: rect(L + 2, PIPE_TOP, SR - L - 4, PIPE_BOT - PIPE_TOP - 2, {
			tone: 'blue',
			fill: 0.3,
			width: 0
		}),
		oilS: rect(SL + 2, sp + 10, 16, PIPE_TOP - sp - 8, { tone: 'blue', fill: 0.3, width: 0 }),
		wallIn: polygon([R, 245, R, PIPE_TOP, SL, PIPE_TOP, SL, 190], { open: true, width: 3 }),
		wallOut: polygon([L, 245, L, PIPE_BOT, SR, PIPE_BOT, SR, 190], { open: true, width: 3 }),
		sPist: rect(SL, sp, 20, 10, { tone: 'ink', fill: 0.7 }),
		sRod: segment(SC, sp, SC, sp - 50, { width: 4 }),
		sCap: segment(SC - 14, sp - 50, SC + 14, sp - 50, { width: 5 }),
		push: arrow(SC, sp - 125, SC, sp - 54),
		pushL: text(SC + 18, sp - 108, o.push ?? 'your push: ? N', {
			size: 16,
			tone: o.pushTone ?? 'unknown',
			anchor: 'start'
		}),
		bPist: rect(L, bp, R - L, 10, { tone: 'ink', fill: 0.7 }),
		bRod: segment(BX, bp, BX, 225 - up, { width: 10, tone: 'muted' }),
		plat: rect(60, 215 - up, 200, 10, { tone: 'ink', fill: 0.6 }),
		carBody: rect(70, 172 - up, 180, 28, { tone: 'accent', fill: 0.5, width: 2 }),
		carTop: polygon([95, 172 - up, 115, 146 - up, 200, 146 - up, 225, 172 - up], {
			tone: 'accent',
			fill: 0.25,
			width: 2
		}),
		wheel1: circle(100, 206 - up, 9, { tone: 'ink', filled: true }),
		wheel2: circle(220, 206 - up, 9, { tone: 'ink', filled: true }),
		carL: text(BX, 126 - up, 'car: 10,000 N', { size: 16 }),
		underB: text(BX, 400, 'big piston', { size: 15 }),
		underB2: text(BX, 422, 'radius 20 cm', { size: 14, tone: 'muted' }),
		underS: text(SC, 400, 'small piston', { size: 15 }),
		underS2: text(SC, 422, 'radius 2 cm', { size: 14, tone: 'muted' })
	};
	if (o.valve) {
		e.valve = circle(SC, PIPE_TOP + 14, 7, { tone: 'error', filled: true });
		e.valveL = text(SR + 12, PIPE_TOP + 14, 'one-way valve', {
			size: 15,
			tone: 'error',
			anchor: 'start'
		});
	}
	return e;
}

const pushText = (revealed: boolean) => (revealed ? 'your push: 100 N' : 'your push: ? N');

function question(revealed: boolean): Entities {
	return {
		...jack({ push: pushText(revealed), pushTone: revealed ? 'result' : 'unknown' }),
		q: text(595, 70, revealed ? 'yes: one hand, 100 N' : 'One hand lifts a car?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		}),
		tbl: table(
			430,
			150,
			[
				['car’s weight', '10,000 N'],
				['your push', revealed ? '100 N' : '?']
			],
			{ colW: [190, 140], rowH: 46, size: 18 }
		)
	};
}

// ── Step 4: pumping ─────────────────────────────────────────────────────────
function pumping(n: number) {
	const hand = (n * PER_PUMP) / 100; // m
	const rise = (n * PER_PUMP) / 100; // cm: 100 times less than the hand
	const work = PUSH * hand; // J
	return {
		scene: {
			entities: {
				...jack({ push: 'your push: 100 N', pushTone: 'accent', rise }),
				work: panel(
					430,
					140,
					340,
					[
						`pumps: ${n}`,
						`hand: $${n} \\times 5$ cm $= ${hand}$ m`,
						`car: $${n} \\times 0.5$ mm $= ${rise}$ cm`,
						`work in: $100 \\times ${hand} = ${work}$ J`,
						`work out: $10{,}000 \\times ${rise / 100} = ${work}$ J`
					],
					{ title: 'Pump the handle', size: 16, lineH: 38, highlight: 2 }
				)
			}
		},
		metrics: { F1: '100 N', P: '80 kPa', F2: '10,000 N', rise: `${rise} cm` }
	};
}

const study: CaseStudyInput = {
	category: 'transport',
	uses: ['pascals-law', 'pressure'],
	lesson: {
		id: 'hydraulic-car-lift',
		title: 'Lifting a car with one hand',
		summary:
			'A mechanic raises a car by pumping a small handle. Find out how a 100 N push holds up a 10,000 N car, and what the catch is.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'F1', label: 'Your push' },
			{ key: 'P', label: 'Oil pressure' },
			{ key: 'F2', label: 'Lift force' },
			{ key: 'rise', label: 'Car rises' }
		],
		steps: [
			{
				short: 'One hand, one car',
				chapter: 'problem',
				title: 'How can one hand lift a car?',
				body: [
					'A small car of about 1020 kg weighs <b>10,000 N</b>. A mechanic lifts it with a hydraulic jack: two pistons joined by a pipe full of oil.',
					'The small piston has a radius of 2 cm; the big one under the car has a radius of 20 cm. <b>How hard must the mechanic push</b> on the small piston to hold the car up?'
				],
				changes: ['+ jack with a car on top', '+ the two piston sizes', '+ your push: ? N'],
				metrics: { F1: '?', P: '?', F2: '10,000 N', rise: '0 cm' },
				scene: { entities: question(false) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How hard do you push?',
				body: [
					'The big piston’s radius is <b>10 times</b> the small one’s. Pressure you add to the oil reaches every part of it equally: that is Pascal’s law.'
				],
				revealBody: [
					'<b>About 100 N</b>: the weight of a 10 kg bag of rice. Ten times the radius gives a hundred times the force. The next step shows why.'
				],
				changes: ['~ (after you answer) your push: 100 N'],
				metrics: { F1: '?', P: '?', F2: '10,000 N', rise: '0 cm' },
				predict: {
					question: 'How hard must you push to hold up the 10,000 N car?',
					choices: [
						{
							text: '10,000 N: oil can’t make a force bigger',
							hint: 'Oil passes on pressure, not force. The same pressure on a bigger area gives a bigger force.'
						},
						{
							text: '1000 N: ten times the radius, ten times the force',
							hint: 'The force depends on the area, and the area of a circle grows with the radius squared.'
						},
						{ text: '100 N', correct: true },
						{
							text: '10 N',
							hint: 'That needs an area 1000 times bigger: a big piston of radius about 63 cm.'
						}
					]
				},
				scene: { entities: question(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: question(true) },
								metrics: { F1: '100 N', P: '?', F2: '10,000 N', rise: '0 cm' }
							}
						: {}
			},
			{
				short: 'Work it out',
				chapter: 'derive',
				title: 'Same pressure, 100 times the area',
				body: [
					'Your 100 N on the small piston’s 12.6 cm² makes a pressure $P = F \\div A$ of about <b>80,000 Pa</b> (80 kPa) in the oil.',
					'By Pascal’s law the same 80 kPa pushes on the big piston. Its area is $\\pi \\times 20^2 = 1257$ cm², 100 times bigger, so it pushes up with 100 times the force: <b>10,000 N</b>.'
				],
				callout: {
					kind: 'insight',
					text: '80 kPa is less than the air pressure in a car tyre (about 220 kPa, a typical figure). The jack doesn’t need a huge pressure, only a big area for it to push on.'
				},
				changes: ['− the question', '+ the working'],
				metrics: { F1: '100 N', P: '80 kPa', F2: '10,000 N', rise: '0 cm' },
				scene: {
					entities: {
						...jack({ push: 'your push: 100 N', pushTone: 'accent' }),
						work: panel(
							430,
							140,
							340,
							[
								'$A_1 = \\pi \\times 2^2 = 12.6\\ \\text{cm}^2$',
								'$P = 100 \\div 0.00126 \\approx 80{,}000$ Pa',
								'$A_2 = \\pi \\times 20^2 = 1257\\ \\text{cm}^2$',
								'$F_2 = 80{,}000 \\times 0.1257 \\approx 10{,}000$ N',
								'area × 100, so force × 100'
							],
							{ title: 'Pressure in, pressure out', size: 16, lineH: 38, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Pump it up',
				chapter: 'explore',
				title: 'How far do you push?',
				body: [
					'The jack is pumped: each push moves the small piston down <b>5 cm</b>, and a valve lets it refill with oil from a tank as it comes back up. Drag the number of pumps.',
					'The oil pushed out of the small cylinder is spread over an area 100 times bigger, so the car rises only <b>0.5 mm</b> each pump. To raise it 10 cm takes 200 pumps: 10 m of pushing.'
				],
				callout: {
					kind: 'warn',
					text: 'A jack multiplies force, not energy. Work = force × distance: 100 N × 10 m = 1000 J in, 10,000 N × 0.1 m = 1000 J out. A hundred times the force means a hundred times less distance.'
				},
				changes: ['− the working', '+ pump slider', '~ the car rises'],
				metrics: pumping(100).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'n', label: 'Pumps', min: 0, max: 200, step: 20, value: 100 }]
				},
				scene: pumping(100).scene,
				live: (vars) => {
					const n = Math.round(Number(vars.n) / 20) * 20;
					return pumping(Math.min(200, Math.max(0, n)));
				}
			},
			{
				short: 'Hands off',
				chapter: 'insight',
				title: 'Why the car stays up',
				body: [
					'Between pumps the mechanic lets go, yet the car doesn’t sink. A <b>one-way valve</b> lets oil into the big cylinder but not back out.',
					'With the valve shut, the trapped oil stays at 80 kPa and keeps pushing up on the big piston with 10,000 N. To lower the car, the mechanic opens a release valve and the oil flows back to the tank.'
				],
				callout: {
					kind: 'tip',
					text: 'Seals can leak, so a jack is for lifting, not for holding. Never work under a car held up only by a jack: put strong stands under it first.'
				},
				changes: ['− slider', '+ the one-way valve', '~ car held 10 cm up'],
				metrics: { F1: '0 N', P: '80 kPa', F2: '10,000 N', rise: '10 cm' },
				scene: {
					entities: {
						...jack({ push: 'your push: 0 N', pushTone: 'muted', rise: 10, valve: true }),
						hold: panel(
							430,
							150,
							340,
							['valve shut: oil trapped', 'pressure stays 80 kPa', 'big piston: 10,000 N up'],
							{ title: 'Holding', size: 16, lineH: 38 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Pressure = force ÷ area: 100 N on 12.6 cm² is about 80 kPa.</li><li>Pascal’s law: that pressure reaches the big piston unchanged.</li><li>Radius × 10 means area × 100, so 100 N holds up 10,000 N.</li><li>The catch: the small piston moves 100 times further than the car rises.</li><li>Physics used: Pascal’s law; pressure.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Car brakes, dentist’s chairs, diggers and aeroplane flaps all use the same trick: a small push on a small piston, a big force on a big one.'
				},
				changes: ['− valve', '+ recap card'],
				metrics: { F1: '100 N', P: '80 kPa', F2: '10,000 N', rise: '10 cm' },
				scene: {
					entities: {
						...jack({ push: 'your push: 100 N', pushTone: 'accent', rise: 10 }),
						rules: panel(
							430,
							140,
							340,
							[
								'$P = F \\div A$: 80 kPa',
								'same pressure everywhere',
								'area × 100: force × 100',
								'distance ÷ 100: same energy'
							],
							{ title: 'Rules', size: 16, lineH: 38 }
						)
					}
				}
			}
		]
	}
};

export default study;
