import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-properties-of-matter/05-pascals-law.md
 * No physics kit yet: the hydraulic lift is two open polylines (cylinders and
 * pipe), oil rects, piston rects, a rod and platform and a polygon car; the
 * ball with holes is a filled circle with dot holes and `segment` jets; the
 * brakes are a lever, rect cylinders, segment pipes and circle wheels.
 * The lift keeps its ids (sPist, bPist, car…) across steps 1, 4, 5, 6 and 8.
 *
 * Numbers: car 1500 kg → 14,700 N. Small piston r 2 cm (12.6 cm²); big piston
 * r 4, 6, 10, 20 cm → ratio 4, 9, 25, 100 → push 3675, 1633, 588, 147 N,
 * pressure 2924, 1300, 468, 117 kPa. Ball: 2 cm² plunger, 10 N → 50 kPa.
 * Push 1 m → 1257 cm³ → car up 1 cm; 147 J in, 147 J out. Brakes: 300 N on
 * 3 cm² → 1000 kPa; 12 cm² brake pistons → 1200 N each.
 */

type Entities = Record<string, Entity>;

const CAR_W = 14700; // N, 1500 kg × 9.8
const R_SMALL = 2; // cm

/** A force arrow, its head at (x2, y2). */
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent', width = 4) =>
	segment(x1, y1, x2, y2, { width, arrow: 'end', tone });

/** Area of a circle of radius r cm, in cm². */
const areaCm2 = (r: number) => Math.PI * r * r;
const fmt = (v: number) => String(Math.round(v));

// ── The hydraulic lift ──────────────────────────────────────────────────────
const BX = 230; // centre of the big cylinder
const PIPE_TOP = 350;
const PIPE_BOT = 378;
const S_TOP = 200; // small piston's top, normally
const B_TOP = 255; // big piston's top, normally
const UPX = 5; // scene units per cm of radius (the drawing's widths)

interface LiftOpts {
	/** Big piston radius in cm. */
	r?: number;
	/** Label on the push arrow. */
	push?: string;
	/** How far the small piston has moved down / the car up, in scene units. */
	down?: number;
	up?: number;
	/** Labels under the pistons (two lines each). */
	under?: [string, string, string?, string?];
}

function lift(o: LiftOpts = {}): Entities {
	const r = o.r ?? 20;
	const half = UPX * r;
	const L = BX - half;
	const R = BX + half;
	const sp = S_TOP + (o.down ?? 0);
	const bp = B_TOP - (o.up ?? 0);
	const rise = B_TOP - bp;
	const under = o.under ?? ['small piston', 'big piston'];
	const out: Entities = {
		// oil first, so outlines and pistons sit on top
		oilS: rect(62, sp + 10, 16, PIPE_TOP - sp - 8, { tone: 'blue', fill: 0.3, width: 0 }),
		oilP: rect(62, PIPE_TOP, R - 64, PIPE_BOT - PIPE_TOP - 2, {
			tone: 'blue',
			fill: 0.3,
			width: 0
		}),
		oilB: rect(L + 2, bp + 10, 2 * half - 4, PIPE_TOP - bp - 8, {
			tone: 'blue',
			fill: 0.3,
			width: 0
		}),
		wallIn: polygon([80, 190, 80, PIPE_TOP, L, PIPE_TOP, L, 245], { open: true, width: 3 }),
		wallOut: polygon([60, 190, 60, PIPE_BOT, R, PIPE_BOT, R, 245], { open: true, width: 3 }),
		sPist: rect(60, sp, 20, 10, { tone: 'ink', fill: 0.7 }),
		sRod: segment(70, sp, 70, sp - 50, { width: 4 }),
		sCap: segment(56, sp - 50, 84, sp - 50, { width: 5 }),
		push: arrow(70, sp - 125, 70, sp - 54),
		pushL: text(88, sp - 108, o.push ?? 'your push: ? N', {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		}),
		bPist: rect(L, bp, 2 * half, 10, { tone: 'ink', fill: 0.7 }),
		bRod: segment(BX, bp, BX, 225 - rise, { width: 10, tone: 'muted' }),
		plat: rect(130, 215 - rise, 200, 10, { tone: 'ink', fill: 0.6 }),
		carBody: rect(140, 172 - rise, 180, 28, { tone: 'accent', fill: 0.5, width: 2 }),
		carTop: polygon([165, 172 - rise, 185, 146 - rise, 270, 146 - rise, 295, 172 - rise], {
			tone: 'accent',
			fill: 0.25,
			width: 2
		}),
		wheel1: circle(170, 206 - rise, 9, { tone: 'ink', filled: true }),
		wheel2: circle(290, 206 - rise, 9, { tone: 'ink', filled: true }),
		carL: text(230, 128 - rise, 'car: 1500 kg, 14,700 N', { size: 16 }),
		underS: text(70, 398, under[0], { size: 15 }),
		underB: text(BX, 398, under[1], { size: 15 })
	};
	if (under[2]) out.underS2 = text(70, 420, under[2], { size: 14, tone: 'muted' });
	if (under[3]) out.underB2 = text(BX, 420, under[3], { size: 14, tone: 'muted' });
	return out;
}

// ── Steps 2–3: the ball with holes ──────────────────────────────────────────
const BALL = { x: 260, y: 250, r: 90 };
const HOLES = [-90, -45, 0, 45, 90, 135, -135];
const JET_PX = 0.8; // scene units per kPa
const PLUNGER = 0.0002; // m²

function ball(F: number, jets: boolean, gauges: boolean): Entities {
	const P = F / PLUNGER / 1000; // kPa
	const out: Entities = {
		ball: circle(BALL.x, BALL.y, BALL.r, { tone: 'blue', filled: true }),
		barrel: rect(80, 232, 92, 36, { tone: 'muted', fill: 0.15, width: 2 }),
		plunger: rect(100, 236, 8, 28, { tone: 'ink', fill: 0.7 }),
		pRod: segment(60, 250, 100, 250, { width: 4 }),
		pCap: segment(60, 232, 60, 268, { width: 5 }),
		push: arrow(70, 205, 150, 205),
		pushL: text(110, 184, `${F} N`, { size: 17, tone: 'accent' })
	};
	HOLES.forEach((deg, i) => {
		const a = (deg * Math.PI) / 180;
		const c = Math.cos(a);
		const s = Math.sin(a);
		const hx = BALL.x + BALL.r * c;
		const hy = BALL.y + BALL.r * s;
		out[`hole${i}`] = circle(hx, hy, 4, { tone: 'ink', filled: true });
		const len = jets ? JET_PX * P : 0;
		if (len > 0.5)
			out[`jet${i}`] = segment(hx + 6 * c, hy + 6 * s, hx + (6 + len) * c, hy + (6 + len) * s, {
				width: 4,
				tone: 'blue'
			});
	});
	if (gauges) {
		const g = `+${fmt(P)} kPa`;
		out.gTop = text(270, 140, g, { size: 15, tone: 'result', anchor: 'start' });
		out.gRight = text(362, 230, g, { size: 15, tone: 'result', anchor: 'start' });
		out.gBot = text(270, 384, g, { size: 15, tone: 'result', anchor: 'start' });
	}
	return out;
}

const ballPanel = (F: number, last: string) =>
	panel(470, 130, 300, [`${F} N on a 2 cm² plunger`, `$P = ${F} \\div 0.0002$`, last], {
		title: 'Your push',
		lineH: 36,
		size: 17,
		highlight: 2
	});

function squeeze(F: number) {
	const P = F / PLUNGER / 1000;
	return {
		scene: {
			entities: {
				...ball(F, true, true),
				work: ballPanel(F, `$= ${fmt(P)}$ kPa at every hole`)
			}
		},
		metrics: { F1: `${F} N`, P: `${fmt(P)} kPa`, F2: '—', ratio: '—' }
	};
}

// ── Steps 4–6: the numbers for the lift ─────────────────────────────────────
function liftNumbers(r: number) {
	const ratio = (r / R_SMALL) ** 2;
	const F1 = CAR_W / ratio;
	const P = CAR_W / (areaCm2(r) / 10000) / 1000; // kPa
	return { ratio, F1, P };
}

const liftMetrics = (r: number) => {
	const { ratio, F1, P } = liftNumbers(r);
	return { F1: `${fmt(F1)} N`, P: `${fmt(P)} kPa`, F2: '14,700 N', ratio: fmt(ratio) };
};

function changePiston(r: number) {
	const { ratio, F1, P } = liftNumbers(r);
	return {
		scene: {
			entities: {
				...lift({
					r,
					push: `${fmt(F1)} N`,
					under: ['small piston', 'big piston', 'radius 2 cm', `radius ${r} cm`]
				}),
				work: panel(
					380,
					120,
					390,
					[
						`$A_2 = \\pi \\times ${r}^2 = ${fmt(areaCm2(r))}\\ \\text{cm}^2$`,
						`area ratio $= ${fmt(ratio)}$`,
						`push $= 14{,}700 \\div ${fmt(ratio)} = ${fmt(F1)}$ N`,
						`$P = ${fmt(P)}$ kPa`
					],
					{ title: 'Big piston', lineH: 38, size: 17, highlight: 2 }
				)
			}
		},
		metrics: liftMetrics(r)
	};
}

// ── Step 7: car brakes ──────────────────────────────────────────────────────
const WHEELS: [number, number][] = [
	[250, 90],
	[360, 90],
	[250, 340],
	[360, 340]
];
const TRUNK_Y = 215;

function brakes(): Entities {
	const out: Entities = {
		pedal: segment(60, 80, 60, 200, { width: 6, tone: 'ink' }),
		pivot: circle(60, 80, 6, { tone: 'ink', filled: true }),
		pad: rect(44, 200, 32, 10, { tone: 'ink', fill: 0.7 }),
		pRod: segment(60, 130, 112, 130, { width: 4 }),
		master: rect(110, 115, 70, 30, { tone: 'muted', fill: 0.15, width: 2 }),
		mFluid: rect(121, 117, 57, 26, { tone: 'blue', fill: 0.3, width: 0 }),
		mPist: rect(112, 117, 8, 26, { tone: 'ink', fill: 0.7 }),
		pushL: text(90, 98, '300 N', { size: 15, tone: 'accent' }),
		mL: text(145, 165, '3 cm²', { size: 15 }),
		pipeM: segment(180, 130, 205, 130, { width: 3, tone: 'blue' }),
		pipeM2: segment(205, 130, 205, TRUNK_Y, { width: 3, tone: 'blue' }),
		trunk: segment(205, TRUNK_Y, 360, TRUNK_Y, { width: 3, tone: 'blue' })
	};
	WHEELS.forEach(([x, y], i) => {
		const top = y < TRUNK_Y;
		const edge = top ? y + 30 : y - 30; // wheel edge facing the trunk
		const pistY = top ? edge + 2 : edge - 12;
		out[`wheel${i}`] = circle(x, y, 28, { tone: 'ink', filled: true });
		out[`bPist${i}`] = rect(x - 8, pistY, 16, 10, { tone: 'accent', fill: 0.7 });
		out[`pipe${i}`] = segment(x, top ? pistY + 10 : pistY, x, TRUNK_Y, {
			width: 3,
			tone: 'blue'
		});
		out[`wL${i}`] = text(x, top ? y - 44 : y + 46, '1200 N', { size: 15, tone: 'result' });
	});
	out.work = panel(
		440,
		110,
		330,
		[
			'push: 300 N on 3 cm²',
			'$P = 300 \\div 0.0003$',
			'$= 1{,}000{,}000$ Pa',
			'each brake piston: 12 cm²',
			'$F = 1{,}000{,}000 \\times 0.0012$',
			'$= 1200$ N at every wheel'
		],
		{ title: 'Brakes', lineH: 36, size: 16, highlight: 5 }
	);
	return out;
}

const lesson: LessonInput = {
	id: 'pascals-law',
	title: 'Pascal’s law and hydraulic lifts',
	summary:
		'At a car service station, a 1500 kg car rises on a lift. The push that holds it up is about what you need to lift a bucket of water. Find out how.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['fluid-pressure'],
	metrics: [
		{ key: 'F1', label: 'Push' },
		{ key: 'P', label: 'Pressure' },
		{ key: 'F2', label: 'Force out' },
		{ key: 'ratio', label: 'Area ratio' }
	],
	goals: [
		{
			text: 'See that pressure added to a trapped liquid reaches every part of it equally',
			step: 3
		},
		{
			text: 'Use $\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}$ to find the force a hydraulic lift gives',
			step: 4
		},
		{
			text: 'Use the area of a circle to see why ten times the radius gives a hundred times the force',
			step: 5
		},
		{ text: 'Explain why a hydraulic lift doesn’t give free energy', step: 6 },
		{ text: 'Explain how hydraulic brakes push equally on every wheel', step: 7 }
	],
	steps: [
		{
			short: 'A car on a lift',
			chapter: 'problem',
			title: 'How can a small push hold up a car?',
			body: [
				'At a car service station, a 1500 kg car sits on a hydraulic lift. Its weight is $1500 \\times 9.8 = 14{,}700$ N.',
				'The lift is two pistons, a small one and a big one, joined by a pipe full of oil. Push down on the small piston and the big one rises with the car. <b>How hard must you push to hold the car up?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A piston is a disc that slides snugly inside a cylinder, like the plunger of a syringe.'
			},
			changes: ['+ hydraulic lift with a car', '+ the question'],
			metrics: { F1: '?', P: '?', F2: '14,700 N', ratio: '?' },
			scene: {
				entities: {
					...lift(),
					q: text(575, 110, 'One hand holds up a car?', { size: 20, tone: 'unknown' }),
					tbl: table(
						410,
						160,
						[
							['car’s weight', '14,700 N'],
							['your push', '?']
						],
						{ colW: [190, 140], rowH: 46, size: 18 }
					)
				}
			}
		},
		{
			short: 'Squeeze the ball',
			chapter: 'predict',
			title: 'Which holes squirt hardest?',
			body: [
				'A glass ball full of water has small holes all round it. A syringe plunger pushes into the water from the left with 10 N, on an area of 2 cm². Water squirts out of the holes.',
				'Which holes squirt hardest?'
			],
			revealBody: [
				'<b>Every hole squirts equally hard</b>, even the ones behind the plunger. The extra 50 kPa you make doesn’t stay in front of the plunger: it spreads to every part of the water.'
			],
			changes: [
				'− lift',
				'+ ball of water with holes and a syringe',
				'~ (after you answer) + equal jets from every hole'
			],
			metrics: { F1: '10 N', P: '50 kPa', F2: '—', ratio: '—' },
			predict: {
				question: 'Which holes squirt hardest?',
				choices: [
					{
						text: 'the hole straight in front of the plunger',
						hint: 'A liquid isn’t a solid rod. Its particles push on each other in every direction, not only forwards.'
					},
					{
						text: 'the holes at the bottom, because they are deepest',
						hint: 'Depth adds a little, but this ball is only 10 cm across: about 1 kPa, tiny next to the 50 kPa from your push.'
					},
					{ text: 'all of them, equally', correct: true },
					{
						text: 'the holes nearest the plunger',
						hint: 'Liquids hardly squash, so the push can’t pile up near the plunger. It is passed on everywhere.'
					}
				]
			},
			scene: {
				entities: {
					...ball(10, false, false),
					work: ballPanel(10, '$= 50{,}000\\ \\text{Pa} = 50$ kPa')
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...ball(10, true, false),
									work: ballPanel(10, '$= 50{,}000\\ \\text{Pa} = 50$ kPa')
								}
							}
						}
					: {}
		},
		{
			short: 'Push harder',
			chapter: 'explore',
			title: 'The same extra pressure everywhere',
			body: [
				'Push harder and every jet grows by the same amount; ease off and they all shrink together. The gauges always agree.',
				'This is <b>Pascal’s law</b>: pressure added to a liquid shut in a container reaches <b>every part of the liquid, and every wall, equally</b>. It works because a liquid hardly squashes, so a push on one part is passed straight on to all the rest.'
			],
			callout: {
				kind: 'tip',
				text: 'The deeper holes still have a little more pressure from the water’s own weight, as in the last lesson. Pascal’s law is about the extra pressure you add: that part is the same everywhere.'
			},
			changes: ['+ gauges on three holes', '~ jets follow the push', '+ push slider'],
			metrics: squeeze(10).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'F', label: 'Push on the plunger (N)', min: 0, max: 20, step: 2, value: 10 }
				]
			},
			scene: squeeze(10).scene,
			live: (v) => squeeze(Math.round(Number(v.F)))
		},
		{
			short: 'Small in, big out',
			chapter: 'derive',
			title: '$\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}$',
			body: [
				'Your push $F_1$ on the small piston’s area $A_1$ makes a pressure $P = F_1 \\div A_1$ in the oil. By Pascal’s law the same pressure presses on the big piston, so it pushes up with $F_2 = P \\times A_2$. Put together, $\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}$.',
				'The pistons are circles, area $\\pi r^2$. Ten times the radius gives $10 \\times 10 = 100$ times the area, so the big piston gets <b>100 times the force</b>. To hold the car you push with $14{,}700 \\div 100 = 147$ N: about the weight of a 15 kg bucket of water.'
			],
			changes: ['− ball', '+ lift with piston sizes', '+ working'],
			metrics: liftMetrics(20),
			scene: {
				entities: {
					...lift({
						push: '147 N',
						under: ['small piston', 'big piston', 'radius 2 cm', 'radius 20 cm']
					}),
					work: panel(
						380,
						100,
						390,
						[
							'$A_1 = \\pi \\times 2^2 = 12.6\\ \\text{cm}^2$',
							'$A_2 = \\pi \\times 20^2 = 1257\\ \\text{cm}^2$',
							'$\\dfrac{A_2}{A_1} = 100$',
							'$F_1 = \\dfrac{14{,}700}{100} = 147$ N',
							'$P = 117$ kPa'
						],
						{ title: 'Pressure in, pressure out', lineH: 34, size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Change the piston',
			chapter: 'explore',
			title: 'Bigger piston, smaller push',
			body: [
				'Change the size of the big piston. The small piston stays 2 cm in radius.',
				'With a 4 cm piston (twice the radius), the area is only 4 times bigger, so you need 3675 N: far too much. At 10 cm the ratio is 25 and you push 588 N. At 20 cm the ratio is 100 and you push only 147 N. The force grows with the <b>square of the radius</b>.'
			],
			changes: ['+ big-piston radius slider'],
			metrics: changePiston(10).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'r',
						label: 'Big piston radius (cm)',
						min: 4,
						max: 20,
						value: 10,
						snaps: [4, 6, 10, 20]
					}
				]
			},
			scene: changePiston(10).scene,
			live: (v) => changePiston(Number(v.r))
		},
		{
			short: 'The catch',
			chapter: 'insight',
			title: 'You push 100 times further',
			body: [
				'The oil pushed out of the small cylinder has to go somewhere. Push the small piston down 1 m and you move 1257 cm³ of oil. Spread over the big piston’s 1257 cm², that lifts the car only <b>1 cm</b>.',
				'Work = force × distance. You put in 147 N × 1 m = 147 J; the car gains 14,700 N × 0.01 m = 147 J. The force is 100 times bigger, but the distance is 100 times smaller. That is why a jack like this, pumped 10 cm at a time, needs about 100 pumps to raise a car 10 cm.'
			],
			callout: {
				kind: 'warn',
				text: 'A hydraulic lift multiplies force, not energy. Like a lever, it trades a small force over a long distance for a big force over a short one.'
			},
			changes: ['− slider', '~ small piston down, car up', '~ panel: oil and work'],
			metrics: liftMetrics(20),
			scene: {
				entities: {
					ghost: rect(60, S_TOP, 20, 10, { tone: 'ink', fill: 0.1, dashed: true, width: 1.5 }),
					...lift({
						push: '147 N',
						down: 60,
						up: 4,
						under: ['small: down 1 m', 'big: up 1 cm', '(not to scale)']
					}),
					work: panel(
						380,
						100,
						390,
						[
							'oil moved: $12.6 \\times 100 = 1257\\ \\text{cm}^3$',
							'big piston rises: $1257 \\div 1257 = 1$ cm',
							'work in: $147 \\times 1 = 147$ J',
							'work out: $14{,}700 \\times 0.01 = 147$ J'
						],
						{ title: 'Where the oil goes', lineH: 38, size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Car brakes',
			chapter: 'technique',
			title: 'One foot, four wheels',
			body: [
				'When you press a car’s brake pedal, the pedal (a lever) pushes a small <b>master piston</b> with 300 N. Its area is 3 cm², so the brake fluid’s pressure rises by $300 \\div 0.0003 = 1{,}000{,}000$ Pa.',
				'By Pascal’s law that same pressure reaches all four wheels at once. Each brake piston is 12 cm², four times bigger, so each presses its brake pad with <b>1200 N</b>, and every wheel gets the same push.'
			],
			callout: {
				kind: 'tip',
				text: 'That is why air in the brake pipes is dangerous: air squashes, so the pedal sinks and the push isn’t passed on fully. Mechanics “bleed” the brakes to get the air out.'
			},
			changes: ['− lift', '+ brake pedal, pipes and four wheels', '~ panel: brakes'],
			metrics: { F1: '300 N', P: '1000 kPa', F2: '1200 N', ratio: '4' },
			scene: { entities: brakes() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Pascal’s law:</b> pressure added to a trapped liquid reaches every part of it, and every wall, equally.</li><li>A hydraulic lift: $\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}$, so the big piston’s force is bigger by the area ratio.</li><li>Area is $\\pi r^2$: ten times the radius gives 100 times the force. 147 N holds a 14,700 N car.</li><li>It multiplies force, not energy: the small piston moves 100 times further.</li><li>Brakes, jacks, dentist’s chairs and diggers all use it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: liquids that move. Why does water speed up through a narrow pipe, and why does its pressure drop?'
			},
			changes: ['− brakes', '+ lift', '+ recap card'],
			metrics: liftMetrics(20),
			scene: {
				entities: {
					...lift({ push: '147 N' }),
					rules: panel(
						380,
						100,
						390,
						[
							'Added pressure reaches everywhere',
							'$F_1 / A_1 = F_2 / A_2$',
							'Area $\\pi r^2$: radius × 10, force × 100',
							'Force multiplied, not energy',
							'Brakes, jacks, diggers'
						],
						{ title: 'Rules', lineH: 38, size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'In a hydraulic lift, the big piston’s <b>radius</b> is made 3 times bigger, with the same small piston and the same push. The force on the big piston becomes…',
			choices: [
				{ text: '3 times bigger' },
				{ text: '6 times bigger' },
				{ text: '9 times bigger', correct: true },
				{ text: 'the same' }
			],
			explain:
				'Force = pressure × area, and area $= \\pi r^2$. Three times the radius gives $3^2 = 9$ times the area, so 9 times the force.'
		},
		{
			kind: 'number',
			question:
				'A hydraulic jack has a small piston of area 5 cm² and a big piston of area 500 cm². You push the small one with 50 N. How big a force acts on the big piston?',
			answer: 5000,
			unit: 'N',
			explain: '$F_2 = F_1 \\times \\dfrac{A_2}{A_1} = 50 \\times \\dfrac{500}{5} = 5000$ N.'
		}
	]
};

export default lesson;
