import type { Entity, Tone } from '@dfs/engine';
import { axes, counter, panel, plot, point, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/07-friction.md
 * No physics kit yet: the box, the stacked box, the leg and shoe, the car and
 * the ice are polygons, your arm is a thick segment, the wheels are counters,
 * and every force is a thick `segment` with an arrow head whose tail sits on
 * the object. The box keeps its ids (`box`, `push`, `fric`, …) from step 1 to
 * step 5 and in the recap, sliding between the full-width and left-half layouts.
 *
 * Numbers: box weighs 100 N (10.2 kg). Grip limit 0.5 × 100 = 50 N; sliding
 * friction 0.3 × 100 = 30 N. Two boxes: 100 N and 60 N. Car 1000 kg at 20 m/s:
 * dry 7000 N → 7 m/s², 28.6 m; wet 3500 N → 3.5 m/s², 57.1 m.
 */

type Entities = Record<string, Entity>;

const WEIGHT = 100; // N
const MU_S = 0.5;
const MU_K = 0.3;
const LIMIT = MU_S * WEIGHT; // 50 N
const SLIDE = MU_K * WEIGHT; // 30 N

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

/** Friction on a box pushed with `p` newtons, starting from rest. */
const frictionFor = (p: number, limit = LIMIT, slide = SLIDE) => (p <= limit ? p : slide);

// ── The box scene, in two layouts ───────────────────────────────────────────
interface Layout {
	/** Left edge and width of the box. */
	bx: number;
	bw: number;
	/** Floor from x0 to x1. */
	x0: number;
	x1: number;
	/** Scene units per newton. */
	perN: number;
}
const FULL: Layout = { bx: 300, bw: 120, x0: 40, x1: 760, perN: 3 };
const LEFT: Layout = { bx: 150, bw: 100, x0: 40, x1: 400, perN: 1.5 };
const FLOOR_Y = 320;
const BOX_TOP = 220;

interface BoxOpts {
	/** Friction arrow shown (false: "friction = ?"). */
	showFriction?: boolean;
	/** A second box stacked on top. */
	stacked?: boolean;
	/** Text above the box. */
	top?: string;
	limit?: number;
	slide?: number;
}

function boxScene(L: Layout, p: number, o: BoxOpts = {}): Entities {
	const { showFriction = true, stacked = false, limit = LIMIT, slide = SLIDE } = o;
	const cx = L.bx + L.bw / 2;
	const e: Entities = {
		floor: segment(L.x0, FLOOR_Y, L.x1, FLOOR_Y, { width: 4, tone: 'muted' })
	};
	// Hatching under the floor: a rough surface.
	for (let i = 0; i < 12; i++) {
		const x = L.x0 + 20 + (i * (L.x1 - L.x0 - 40)) / 11;
		e[`hatch${i}`] = segment(x, FLOOR_Y + 2, x - 10, FLOOR_Y + 12, { width: 1.5, tone: 'muted' });
	}
	e.box = rect(L.bx, BOX_TOP, L.bw, FLOOR_Y - BOX_TOP, { tone: 'given', fill: 0.35, width: 2 });
	e.books = text(cx, BOX_TOP + 24, 'books, 100 N', { size: 14, tone: 'muted', bold: false });
	if (stacked) {
		e.box2 = rect(L.bx, BOX_TOP - 100, L.bw, 100, { tone: 'given', fill: 0.35, width: 2 });
		e.books2 = text(cx, BOX_TOP - 76, 'books, 100 N', { size: 14, tone: 'muted', bold: false });
	}
	if (p > 0) {
		// Your arm and hand pressing on the box's left side.
		e.arm = segment(L.bx - 100, BOX_TOP - 30, L.bx - 12, BOX_TOP + 42, {
			width: 12,
			tone: 'teal'
		});
		e.hand = rect(L.bx - 12, BOX_TOP + 30, 12, 26, { tone: 'teal', fill: 0.6, width: 2 });
		const end = cx + p * L.perN;
		e.push = force(cx, BOX_TOP + 42, end, BOX_TOP + 42);
		e.pushL = text(end + 10, BOX_TOP + 42, `push ${p} N`, {
			size: 17,
			anchor: 'start',
			tone: 'accent'
		});
		const f = frictionFor(p, limit, slide);
		if (showFriction) {
			e.fric = force(cx, FLOOR_Y - 10, cx - f * L.perN, FLOOR_Y - 10, 'error');
			e.fricL = text(cx - (f * L.perN) / 2, FLOOR_Y + 32, `friction ${f} N`, {
				size: 17,
				tone: 'error'
			});
		} else e.fricL = text(cx, FLOOR_Y + 32, 'friction = ?', { size: 17, tone: 'unknown' });
	} else e.fricL = text(cx, BOX_TOP - 30, 'no push, no friction', { size: 17, tone: 'muted' });
	if (o.top) e.motionL = text(cx, BOX_TOP - 30, o.top, { size: 17, tone: 'result' });
	return e;
}

const state = (p: number) => (p > LIMIT ? 'sliding' : p === LIMIT ? 'just still' : 'still');

/** Step 3: the slider. */
function pushScene(p: number) {
	const sliding = p > LIMIT;
	return {
		scene: {
			entities: boxScene(FULL, p, sliding ? { top: 'sliding, speeding up →' } : {})
		},
		metrics: {
			push: `${p} N`,
			friction: `${frictionFor(p)} N`,
			limit: sliding ? `${LIMIT} N` : '?',
			motion: p > LIMIT ? 'sliding' : 'still'
		}
	};
}

// ── Step 4: the friction graph ──────────────────────────────────────────────
const GF = { x: 470, y: 70, w: 270, h: 230, xmin: 0, xmax: 70, ymin: 0, ymax: 60 };

const graph = (): Entities => ({
	gAx: axes(GF, { xstep: 10, ystep: 10, xlabel: 'your push (N)', ylabel: 'friction (N)' }),
	gStill: plot(GF, [0, 0, LIMIT, LIMIT], { tone: 'accent', width: 3 }),
	gDrop: plot(GF, [LIMIT, LIMIT, LIMIT, SLIDE], { tone: 'muted', dashed: true, width: 2 }),
	gSlide: plot(GF, [LIMIT, SLIDE, 70, SLIDE], { tone: 'error', width: 3 }),
	gLimit: point(GF, LIMIT, LIMIT, { r: 6, tone: 'accent' }),
	gLimitL: text(625, 92, 'grip limit', { size: 16, anchor: 'end', tone: 'accent' }),
	gStillL: text(540, 168, 'still', { size: 16, tone: 'accent' }),
	gSlideL: text(705, 168, 'sliding', { size: 16, tone: 'error' })
});

// ── Step 5: what sets the limit ─────────────────────────────────────────────
/** A jagged line of bumps from x0 to x1 at height y; `up` points the bumps up. */
function bumps(x0: number, x1: number, y: number, up: boolean, tone: Tone) {
	const pts: number[] = [];
	const n = 12;
	for (let i = 0; i <= n; i++) {
		const x = x0 + ((x1 - x0) * i) / n;
		const h = [0, 9, 4, 11, 2, 8][i % 6]!;
		pts.push(x, up ? y - (i % 2 ? h : 0) : y + (i % 2 ? 0 : h));
	}
	return polygon(pts, { open: true, tone, width: 2.5 });
}

function gripScene(two: boolean) {
	const w = two ? 2 * WEIGHT : WEIGHT;
	const limit = MU_S * w;
	const slide = MU_K * w;
	const e: Entities = {
		...boxScene(LEFT, limit, { stacked: two, limit, slide }),
		grip: panel(
			420,
			50,
			350,
			[
				`floor pushes up: ${w} N`,
				`grip limit $= 0.5 \\times ${w}\\ \\text{N} = ${limit}\\ \\text{N}$`,
				`sliding $= 0.3 \\times ${w}\\ \\text{N} = ${slide}\\ \\text{N}$`
			],
			{ title: 'Grip numbers for this floor', size: 17 }
		),
		bumpBox: bumps(480, 730, 300, false, 'given'),
		bumpFloor: bumps(480, 730, 312, true, 'muted'),
		bumpL: text(605, 350, 'close up: tiny bumps catch', { size: 15, tone: 'muted', bold: false })
	};
	return {
		scene: { entities: e },
		metrics: {
			push: `${limit} N`,
			friction: `${limit} N`,
			limit: `${limit} N`,
			motion: 'just still'
		}
	};
}

// ── Step 6: walking ─────────────────────────────────────────────────────────
const shoe = (dx: number, alpha?: number) =>
	polygon(
		[
			330 + dx,
			320,
			480 + dx,
			320,
			480 + dx,
			302,
			455 + dx,
			286,
			400 + dx,
			276,
			392 + dx,
			240,
			338 + dx,
			240,
			330 + dx,
			282
		],
		{ tone: 'blue', fill: 0.5, width: 2, ...(alpha === undefined ? {} : { alpha }) }
	);

function walkScene(ice: boolean) {
	const e: Entities = {
		floor: segment(40, 320, 760, 320, { width: 4, tone: ice ? 'blue' : 'muted' })
	};
	if (ice) e.ice = rect(40, 322, 720, 26, { tone: 'blue', fill: 0.2, width: 0 });
	else
		for (let i = 0; i < 12; i++) {
			const x = 60 + i * 61;
			e[`hatch${i}`] = segment(x, 322, x - 10, 332, { width: 1.5, tone: 'muted' });
		}
	e.leg = polygon([342, 240, 388, 240, 400, 110, 352, 110], {
		tone: 'teal',
		fill: 0.4,
		width: 2
	});
	if (ice) e.ghost = shoe(70, 0.3);
	e.shoe = shoe(0);
	e.fric = force(405, 310, ice ? 420 : 545, 310, 'error');
	e.fricL = text(440, 268, ice ? 'tiny grip' : 'friction pushes you forward', {
		size: 17,
		anchor: 'start',
		tone: 'error'
	});
	e.back = segment(405, 372, 285, 372, { width: 3, arrow: 'end', dashed: true, tone: 'muted' });
	e.backL = text(400, 400, 'your foot pushes back on the floor', {
		size: 16,
		tone: 'muted',
		bold: false
	});
	e.walkL = text(400, 60, ice ? 'your foot slips ←' : 'you walk →', {
		size: 22,
		tone: ice ? 'error' : 'result'
	});
	return {
		scene: { entities: e },
		metrics: ice
			? { push: 'back ←', friction: 'tiny', limit: 'tiny', motion: 'slipping' }
			: { push: 'back ←', friction: 'forward →', limit: 'big', motion: 'walking' }
	};
}

// ── Step 7: braking ─────────────────────────────────────────────────────────
const CAR_KG = 1000;
const U = 20; // m/s
const ROAD_Y = 331;
const START = 130; // car front where the brakes go on
const PER_M = 11; // scene units per metre
const PER_N_CAR = 0.02;

/** A car whose front bumper is at x. */
const carBody = (x: number, alpha?: number) =>
	polygon(
		[x - 90, 320, x, 320, x, 300, x - 20, 296, x - 32, 280, x - 65, 280, x - 76, 296, x - 90, 300],
		{ tone: 'blue', fill: 0.5, width: 2, ...(alpha === undefined ? {} : { alpha }) }
	);

function brakeScene(wet: boolean) {
	const F = wet ? 3500 : 7000;
	const a = F / CAR_KG;
	const s = (U * U) / (2 * a);
	const sTxt = s.toFixed(1);
	const front = START + s * PER_M;
	const mid = front - 45;
	const e: Entities = {
		road: segment(40, ROAD_Y, 770, ROAD_Y, { width: 4, tone: 'muted' }),
		ghostCar: carBody(START, 0.3),
		ghostW1: counter(START - 70, 322, { r: 9, tone: 'muted', opacity: 0.3 }),
		ghostW2: counter(START - 20, 322, { r: 9, tone: 'muted', opacity: 0.3 }),
		brakesL: text(START - 45, 255, 'brakes on', { size: 16, tone: 'muted', bold: false }),
		car: carBody(front),
		w1: counter(front - 70, 322, { r: 9, tone: 'muted' }),
		w2: counter(front - 20, 322, { r: 9, tone: 'muted' }),
		fric: force(mid, 310, mid - F * PER_N_CAR, 310, 'error'),
		fricL: text(front, 255, `road friction ${F} N`, { size: 16, anchor: 'end', tone: 'error' }),
		dist: segment(START, 370, front, 370, { width: 2, arrow: 'both', tone: 'result' }),
		distL: text((START + front) / 2, 395, `stops in ${sTxt} m`, { size: 17, tone: 'result' }),
		calc: panel(
			440,
			30,
			320,
			[
				`$a = \\dfrac{${F}\\ \\text{N}}{${CAR_KG}\\ \\text{kg}} = ${a}\\ \\text{m/s}^2$`,
				`$s = \\dfrac{u^2}{2a} = \\dfrac{${U}^2}{2 \\times ${a}} = ${sTxt}\\ \\text{m}$`
			],
			{ title: `Car: ${CAR_KG} kg at ${U} m/s`, size: 17 }
		)
	};
	return {
		scene: { entities: e },
		metrics: { push: '—', friction: `${F} N`, limit: `${F} N`, motion: `stops in ${sTxt} m` }
	};
}

const lesson: LessonInput = {
	id: 'friction',
	title: 'Friction: the force that grips and slows',
	summary:
		'Push a heavy box and nothing happens. Find the hidden force that pushes back, why it gives up at a limit, and why you could not walk without it.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['balanced-forces', 'mass-and-weight'],
	metrics: [
		{ key: 'push', label: 'Push' },
		{ key: 'friction', label: 'Friction' },
		{ key: 'limit', label: 'Grip limit' },
		{ key: 'motion', label: 'Motion' }
	],
	goals: [
		{
			text: 'Explain why a box you push can stay still: friction matches your push',
			step: 2
		},
		{
			text: 'Describe how friction grows with your push up to a grip limit, then drops when the box slides',
			step: 4
		},
		{
			text: 'Say what sets the grip limit: how hard the surfaces press together and how rough they are',
			step: 5
		},
		{ text: 'Explain why we need friction to walk and to brake', step: 7 }
	],
	steps: [
		{
			short: 'Push, but no move',
			chapter: 'problem',
			title: 'You push the box. Why doesn’t it move?',
			body: [
				'A box of books weighs 100 N. You push it to the right with 20 N. It <b>does not move</b>.',
				'In the last lessons, a force on something still made it start moving, unless another force cancelled it. So what is cancelling your push here?'
			],
			changes: ['+ box of books on a rough floor', '+ your 20 N push', '+ the question'],
			metrics: { push: '20 N', friction: '?', limit: '?', motion: 'still' },
			scene: {
				entities: {
					...boxScene(FULL, 20, { showFriction: false }),
					q: text(400, 70, 'It doesn’t move. Where did your push go?', {
						size: 22,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'How big is friction?',
			chapter: 'predict',
			title: 'How big is the force that holds the box?',
			body: [
				'Where the box touches the floor, the floor grips it. This grip is a force called <b>friction</b>: it acts along the surfaces where they touch, against sliding. You push with 20 N and the box stays still. How big is the friction?'
			],
			revealBody: [
				'The box stays still, so the forces on it must be <b>balanced</b>: the force to the right equals the force to the left. Your push is 20 N to the right, so friction is <b>20 N to the left</b>.',
				'The floor does not decide in advance how hard to grip. It pushes back exactly as hard as it needs to so the box does not slide.'
			],
			callout: {
				kind: 'warn',
				text: 'Friction is not bigger than your push. If it were, the forces would be unbalanced and the box would start moving backwards, towards you.'
			},
			changes: ['− the question', '~ (after you answer) + a 20 N friction arrow'],
			metrics: { push: '20 N', friction: '?', limit: '?', motion: 'still' },
			predict: {
				question: 'You push with 20 N and the box stays still. The friction on it is…',
				choices: [
					{
						text: 'zero: friction only acts when something moves',
						hint: 'With no friction, your 20 N would be the only sideways force, and the box would start moving.'
					},
					{
						text: 'more than 20 N, so it beats your push',
						hint: 'If friction were bigger, it would win and push the box back towards you.'
					},
					{ text: 'exactly 20 N, to the left', correct: true },
					{
						text: 'always the same, whatever you push',
						hint: 'Push with 10 N or 30 N and the box still stays put. For balance, friction must change to match.'
					}
				]
			},
			scene: { entities: boxScene(FULL, 20, { showFriction: false }) },
			live: ({ revealed }) => ({
				scene: { entities: boxScene(FULL, 20, { showFriction: revealed === true }) },
				metrics: {
					push: '20 N',
					friction: revealed === true ? '20 N' : '?',
					limit: '?',
					motion: 'still'
				}
			})
		},
		{
			short: 'Push harder',
			chapter: 'explore',
			title: 'Friction grows, up to a limit',
			body: [
				'Drag the slider. As you push harder, friction grows to match you, newton for newton, and the box stays still.',
				'But the floor can only grip so hard. For this box the <b>grip limit</b> is 50 N. Push past it and the box breaks free and slides. Then friction <b>drops to 30 N</b>, so the forces are unbalanced and the box speeds up.'
			],
			callout: {
				kind: 'tip',
				text: 'That drop is why a stuck box suddenly jerks forward when it starts to slide. Keeping it sliding takes less push than getting it going.'
			},
			changes: [
				'+ slider for your push',
				'~ friction follows the push, then drops when the box slides'
			],
			metrics: pushScene(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'push', label: 'Your push (N)', min: 0, max: 70, step: 5, value: 20 }]
			},
			scene: pushScene(20).scene,
			live: (v) => pushScene(Number(v.push))
		},
		{
			short: 'The friction graph',
			chapter: 'insight',
			title: 'Two kinds of friction on one graph',
			body: [
				'Here is the whole story on one graph. While the box is still, friction equals your push: a straight line up. This is <b>static friction</b> (“static” means not moving).',
				'At the grip limit, 50 N, the box starts to slide. From then on, friction stays at 30 N however hard you push. This is <b>sliding friction</b>, and it is smaller than the grip limit.'
			],
			changes: ['~ box scene moves left', '+ graph of friction against your push'],
			metrics: { push: '50 N', friction: '50 N', limit: '50 N', motion: state(LIMIT) },
			scene: { entities: { ...boxScene(LEFT, LIMIT), ...graph() } }
		},
		{
			short: 'What sets the limit',
			chapter: 'derive',
			title: 'Heavier and rougher means more grip',
			body: [
				'Up close, every surface is bumpy, even ones that feel smooth. The bumps on the box catch on the bumps of the floor, and that catching is friction.',
				'Stack a second box on top. The boxes press down twice as hard, so the floor pushes up twice as hard, and the bumps dig in further. The grip limit doubles, from 50 N to <b>100 N</b>. The <b>grip limit is a fixed fraction of how hard the surfaces press together</b>: here 0.5 of it, and 0.3 once sliding. Newtons times a plain number gives newtons.'
			],
			callout: {
				kind: 'concept',
				text: 'Physicists call these fractions the coefficients of friction, written $\\mu$ (“mew”). Rubber on dry concrete is near 1; ice on ice is about 0.03. They have no unit.'
			},
			changes: ['− graph', '+ grip panel and a close-up of the bumps', '+ toggle for a second box'],
			metrics: gripScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'boxes',
				label: 'Load',
				value: 'one',
				options: [
					{ value: 'one', label: 'One box (100 N)' },
					{ value: 'two', label: 'Two boxes (200 N)' }
				]
			},
			scene: gripScene(false).scene,
			live: (v) => gripScene(String(v.boxes) === 'two')
		},
		{
			short: 'How you walk',
			chapter: 'insight',
			title: 'Friction pushes you forwards',
			body: [
				'To walk, your foot pushes <b>backwards</b> on the floor. Friction stops your shoe sliding back, so the floor pushes your shoe <b>forwards</b>. That forward friction is what moves you.',
				'Switch to ice. Ice grips very little, so your foot slides back and you go nowhere. That is why you take tiny steps on ice.'
			],
			callout: {
				kind: 'warn',
				text: 'Friction does not always point backwards. It acts against <b>sliding</b> between two surfaces. When you walk, your shoe would slide back, so friction on it points forwards, the way you go.'
			},
			changes: ['− box scene', '+ your foot pushing off', '+ toggle: dry floor or ice'],
			metrics: walkScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'floor',
				label: 'Floor',
				value: 'dry',
				options: [
					{ value: 'dry', label: 'Dry floor' },
					{ value: 'ice', label: 'Icy floor' }
				]
			},
			scene: walkScene(false).scene,
			live: (v) => walkScene(String(v.floor) === 'ice')
		},
		{
			short: 'Stopping a car',
			chapter: 'explore',
			title: 'Why cars need more room in the rain',
			body: [
				'A 1000 kg car is going at 20 m/s (72 km/h) when the driver brakes hard. The only force slowing it is <b>friction from the road on the tyres</b>, pointing backwards.',
				'On a dry road the tyres can get 7000 N of friction, so the car slows by $7000 \\div 1000 = 7$ m/s². Using $v^2 = u^2 + 2as$ with $v = 0$, it stops in 28.6 m. Switch to a wet road: water halves the grip, so the car needs <b>twice the distance</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'That is why drivers leave a bigger gap in the rain, and why worn, smooth tyres are dangerous: less grip, longer stops.'
			},
			changes: ['− the foot', '+ a braking car', '+ toggle: dry or wet road'],
			metrics: brakeScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'road',
				label: 'Road',
				value: 'dry',
				options: [
					{ value: 'dry', label: 'Dry road' },
					{ value: 'wet', label: 'Wet road' }
				]
			},
			scene: brakeScene(false).scene,
			live: (v) => brakeScene(String(v.road) === 'wet')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Friction</b> is a force along two touching surfaces that acts against sliding.</li><li>While nothing slides, friction grows to match the push, so the forces balance.</li><li>It can only grow up to a <b>grip limit</b>. Past it, things slide, and sliding friction is smaller.</li><li>The grip limit grows when the surfaces press harder together or are rougher.</li><li>Friction lets you walk and lets cars brake. Less grip (ice, rain) means slipping and longer stops.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: you have met pushes, pulls, weight and friction. Free-body diagrams put every force on one object into a single picture.'
			},
			changes: ['− the car', '+ box with balanced push and friction', '+ recap card'],
			metrics: { push: '20 N', friction: '20 N', limit: '50 N', motion: 'still' },
			scene: {
				entities: {
					...boxScene(LEFT, 20),
					rules: panel(
						450,
						60,
						310,
						[
							'Friction acts against sliding',
							'Still: friction = push',
							'Up to a grip limit',
							'Sliding friction is smaller',
							'Needed to walk and brake'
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
			question:
				'A heavy box is pushed harder and harder until it starts to slide. Once it is sliding, the friction on it…',
			choices: [
				{ text: 'becomes a bit smaller than the grip limit', correct: true },
				{ text: 'disappears' },
				{ text: 'keeps growing' },
				{ text: 'turns to point forwards' }
			],
			explain:
				'Sliding friction is smaller than the grip limit, which is why a box is easier to keep moving than to start.'
		},
		{
			kind: 'choice',
			question: 'Which change makes the box harder to start sliding?',
			choices: [
				{ text: 'pushing it faster' },
				{ text: 'putting more books inside it', correct: true },
				{ text: 'polishing the floor' },
				{ text: 'oiling the floor' }
			],
			explain: 'A heavier box presses harder on the floor, so the grip limit grows.'
		},
		{
			kind: 'choice',
			question: 'Why do cars take longer to stop on a wet road in the monsoon?',
			choices: [
				{ text: 'Water makes the car heavier' },
				{ text: 'The tyres get less grip, so friction can’t slow them as much', correct: true },
				{ text: 'Rain pushes the car forward' },
				{ text: 'The brakes stop working' }
			],
			explain: 'Water between tyre and road lowers the grip limit, so the braking force is smaller.'
		}
	]
};

export default lesson;
