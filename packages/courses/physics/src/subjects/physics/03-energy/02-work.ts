import type { Entity, Tone } from '@dfs/engine';
import { card, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-energy/02-work.md
 * No physics kit yet: the box of books is a rect (box) with a faint copy at
 * its start (boxG); you and the porter are `person` counters; bags and the
 * suitcase are `suitcase` counters. A force is a thick `segment` with an
 * arrow head whose tail sits on the object (f, label fL). Distances are
 * two-headed dimension lines (dim, label dimL). The energy bar is an outline
 * rect (bar) with a filled rect (barF), as in what-is-energy.
 *
 * Numbers: W = F × s. Box 50 N × 4 m = 200 J; slider 10–100 N, 0–5 m (0–500 J).
 * Bag 40 N: carried 8 m on the flat → 0 J; lifted 1.5 m → 60 J. Wall 200 N,
 * 0 m → 0 J. Porter: 200 N × 1.5 m = 300 J, walking 50 m adds 0 J.
 */

type Entities = Record<string, Entity>;

const FLOOR = 180; // steps 1–4 and 8
const PX_M = 80; // scene units per metre for the box
const PX_N = 1.2; // scene units per newton for force arrows
const X0 = 130; // box centre at the start
const BOX = 60;
const PUSH = 50;
const DIST = 4;

const J = (v: number) => `${Number(v.toFixed(1))} J`;
const N = (v: number) => `${v} N`;
const M = (v: number) => `${Number(v.toFixed(1))} m`;

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

/** A two-headed horizontal dimension line from x1 to x2 at height y, labelled below. */
function dimH(x1: number, x2: number, y: number, label: string): Entities {
	const out: Entities = {
		dimL: text((x1 + x2) / 2, y + 20, label, { size: 16, tone: 'given' })
	};
	if (x2 - x1 > 1) out.dim = segment(x1, y, x2, y, { width: 2, arrow: 'both', tone: 'given' });
	return out;
}

/** A two-headed vertical dimension line at x from y1 (bottom) to y2 (top). */
const dimV = (x: number, y1: number, y2: number, label: string): Entities => ({
	dim: segment(x, y1, x, y2, { width: 2, arrow: 'both', tone: 'given' }),
	dimL: text(x + 12, (y1 + y2) / 2, label, { size: 16, anchor: 'start', tone: 'given' })
});

const floor = (x1 = 30, x2 = 770, y = FLOOR) => segment(x1, y, x2, y, { width: 4, tone: 'muted' });

const person = (id: string, x: number, yFloor: number, r = 36, alpha = 1): Entities => ({
	[id]: counter(x, yFloor - r, { r, style: 'person', tone: 'accent', alpha })
});

// ── Steps 1–4 and 8: the box of books ───────────────────────────────────────
/** The box pushed with F newtons, after sliding s metres. */
function boxScene(F: number, s: number): Entities {
	const bx = X0 + s * PX_M;
	const top = FLOOR - BOX;
	const out: Entities = {
		floor: floor(),
		box: rect(bx - BOX / 2, top, BOX, BOX, { tone: 'given', fill: 0.3, width: 2 }),
		boxL: text(bx, FLOOR - 16, 'books', { size: 14, bold: false }),
		...person('you', bx - BOX / 2 - 38, FLOOR),
		f: force(bx + BOX / 2, top + 20, bx + BOX / 2 + F * PX_N, top + 20),
		fL: text(bx + BOX / 2 + F * PX_N + 10, top + 20, N(F), {
			size: 17,
			anchor: 'start',
			tone: 'accent'
		}),
		...dimH(X0, bx, FLOOR + 22, M(s))
	};
	if (s >= 2)
		out.boxG = rect(X0 - BOX / 2, top, BOX, BOX, {
			tone: 'given',
			fill: 0.3,
			width: 2,
			alpha: 0.35
		});
	return out;
}

const metrics = (F: number | string, s: number | string, W: number | string) => ({
	force: typeof F === 'number' ? N(F) : F,
	dist: typeof s === 'number' ? M(s) : s,
	work: typeof W === 'number' ? J(W) : W
});

// ── Step 2: the transfer ────────────────────────────────────────────────────
const transfer = (): Entities => ({
	from: card(160, 320, 'Chemical: you (food)', { w: 260, h: 56, size: 15, tone: 'blue' }),
	way: segment(296, 320, 500, 320, { width: 3, arrow: 'end', tone: 'accent' }),
	wayL: text(395, 300, 'by your push (a force)', { size: 15, tone: 'accent' }),
	to: card(640, 320, 'Kinetic + thermal: box and floor', {
		w: 270,
		h: 56,
		size: 14,
		tone: 'result'
	})
});

// ── Step 3: sliders ─────────────────────────────────────────────────────────
const BAR_X = 130;
const BAR_W = 520;
const BAR_MAX = 500;

function explore(F: number, s: number) {
	const W = F * s;
	const e: Entities = {
		...boxScene(F, s),
		barN: text(BAR_X, 280, 'Energy moved by your push', { size: 16, anchor: 'start' }),
		barV: text(BAR_X + BAR_W, 280, J(W), { size: 16, anchor: 'end', tone: 'result' }),
		bar: rect(BAR_X, 296, BAR_W, 26, { tone: 'muted', fill: 0, width: 1.5 })
	};
	if (W > 0)
		e.barF = rect(BAR_X, 296, (BAR_W * W) / BAR_MAX, 26, { tone: 'result', fill: 0.6, width: 1.5 });
	e.each = text(BAR_X + BAR_W / 2, 375, `Each metre adds ${F} J`, { size: 18, tone: 'accent' });
	return { scene: { entities: e }, metrics: metrics(F, s, W) };
}

// ── Steps 5–7: bigger pictures on a lower floor ─────────────────────────────
const FLOOR2 = 330;
const BAG = 40; // N
const BAG_R = 18;

/** You carrying the bag, faint at the start and solid 8 m on. */
function carry(x0: number, pxPerM: number, labelLeft: boolean): Entities {
	const x1 = x0 + 8 * pxPerM;
	const bagY = FLOOR2 - 40;
	const fTop = bagY - BAG_R - BAG * 1.5;
	return {
		floor: floor(30, labelLeft ? 470 : 770, FLOOR2),
		...person('youG', x0, FLOOR2, 40, 0.35),
		bagG: counter(x0 + 46, bagY, { r: BAG_R, style: 'suitcase', tone: 'given', alpha: 0.35 }),
		...person('you', x1, FLOOR2, 40),
		bag: counter(x1 + 46, bagY, { r: BAG_R, style: 'suitcase', tone: 'given' }),
		f: force(x1 + 46, bagY - BAG_R, x1 + 46, fTop),
		fL: labelLeft
			? text(x1 + 34, fTop + 6, '40 N up', { size: 16, anchor: 'end', tone: 'accent' })
			: text(x1 + 58, fTop + 16, '40 N up', { size: 17, anchor: 'start', tone: 'accent' }),
		...dimH(x0, x1, FLOOR2 + 25, '8 m')
	};
}

function carryStep(revealed: boolean) {
	const e = carry(100, 55, false);
	if (revealed)
		e.ans = text(400, 410, 'moved up: 0 m, so $W = 40 \\times 0 = 0$ J', {
			size: 18,
			tone: 'result'
		});
	return {
		scene: { entities: e },
		metrics: metrics(BAG, revealed ? 0 : '?', revealed ? 0 : '?')
	};
}

// ── Step 6: which distance counts ───────────────────────────────────────────
type Case = 'push' | 'lift' | 'carry' | 'wall';
const CASES: Record<Case, { F: number; dir: string; moves: string; along: number }> = {
	push: { F: 50, dir: 'sideways', moves: '4 m sideways', along: 4 },
	lift: { F: 40, dir: 'up', moves: '1.5 m up', along: 1.5 },
	carry: { F: 40, dir: 'up', moves: '8 m sideways', along: 0 },
	wall: { F: 200, dir: 'sideways', moves: '0 m', along: 0 }
};

function casePicture(c: Case): Entities {
	if (c === 'push') {
		const top = FLOOR2 - BOX;
		const bx = 90 + 4 * 70;
		return {
			floor: floor(30, 470, FLOOR2),
			boxG: rect(90 - BOX / 2, top, BOX, BOX, { tone: 'given', fill: 0.3, width: 2, alpha: 0.35 }),
			box: rect(bx - BOX / 2, top, BOX, BOX, { tone: 'given', fill: 0.3, width: 2 }),
			boxL: text(bx, FLOOR2 - 16, 'books', { size: 14, bold: false }),
			...person('you', bx - BOX / 2 - 38, FLOOR2),
			f: force(bx + BOX / 2, top + 30, bx + BOX / 2 + 50 * PX_N, top + 30),
			fL: text(bx + BOX / 2 + 30, top - 2, '50 N', { size: 17, tone: 'accent' }),
			...dimH(90, bx, FLOOR2 + 25, '4 m')
		};
	}
	if (c === 'lift') {
		const shelf = FLOOR2 - 1.5 * 100;
		const bagTop = shelf - 2 * BAG_R;
		return {
			floor: floor(30, 470, FLOOR2),
			shelf: segment(200, shelf, 330, shelf, { width: 5, tone: 'muted' }),
			shelfL: text(265, shelf + 20, 'shelf', { size: 15, tone: 'muted', bold: false }),
			...person('you', 110, FLOOR2, 40),
			bagG: counter(260, FLOOR2 - BAG_R, {
				r: BAG_R,
				style: 'suitcase',
				tone: 'given',
				alpha: 0.35
			}),
			bag: counter(260, shelf - BAG_R, { r: BAG_R, style: 'suitcase', tone: 'given' }),
			f: force(260, bagTop, 260, bagTop - BAG * 1.5),
			fL: text(274, bagTop - 40, '40 N up', { size: 17, anchor: 'start', tone: 'accent' }),
			...dimV(390, FLOOR2, shelf, '1.5 m')
		};
	}
	if (c === 'carry') return carry(80, 40, true);
	return {
		floor: floor(30, 470, FLOOR2),
		wall: rect(330, 130, 40, FLOOR2 - 130, { tone: 'muted', fill: 0.45, width: 2 }),
		...person('you', 285, FLOOR2, 40),
		f: force(350, 250, 450, 250),
		fL: text(400, 228, '200 N', { size: 17, tone: 'accent' }),
		still: text(200, 380, 'the wall moves 0 m', { size: 17, tone: 'given' })
	};
}

function caseStep(c: Case) {
	const { F, dir, moves, along } = CASES[c];
	const W = F * along;
	return {
		scene: {
			entities: {
				...casePicture(c),
				why: panel(
					500,
					100,
					270,
					[
						`Force: ${N(F)}, ${dir}`,
						`Moves: ${moves}`,
						`Along the force: ${M(along)}`,
						`$W = ${F} \\times ${along} = ${W}$ J`
					],
					{ title: 'Along the force?', size: 17, lineH: 40, highlight: 3 }
				)
			}
		},
		metrics: metrics(F, along, W)
	};
}

// ── Step 7: the porter ──────────────────────────────────────────────────────
const CASE_W = 200; // N
const LIFT = 1.5; // m
const WALK = 50; // m
const PORTER = CASE_W * LIFT; // 300 J

function porter(revealed: boolean) {
	const head = 231;
	const lines = [
		'Lift: 200 N up, moves 1.5 m up',
		'Walk: 200 N up, moves 0 m up',
		revealed ? `Total work = ${PORTER} J` : 'Total work = ? J'
	];
	if (revealed)
		lines.splice(
			2,
			0,
			`Lift: $${CASE_W} \\times ${LIFT} = ${PORTER}$ J`,
			`Walk: $${CASE_W} \\times 0 = 0$ J`
		);
	return {
		scene: {
			entities: {
				floor: floor(30, 480, FLOOR2),
				caseG: counter(55, FLOOR2 - BAG_R, {
					r: BAG_R,
					style: 'suitcase',
					tone: 'given',
					alpha: 0.35
				}),
				...person('you', 120, FLOOR2, 40),
				suit: counter(120, head, { r: BAG_R, style: 'suitcase', tone: 'given' }),
				f: force(120, head - BAG_R, 120, head - BAG_R - 50),
				fL: text(134, head - BAG_R - 34, '200 N up', { size: 16, anchor: 'start', tone: 'accent' }),
				...dimV(185, FLOOR2, head, '1.5 m'),
				...person('youG', 420, FLOOR2, 40, 0.35),
				suitG: counter(420, head, { r: BAG_R, style: 'suitcase', tone: 'given', alpha: 0.35 }),
				walk: segment(150, 370, 400, 370, {
					width: 2.5,
					arrow: 'end',
					dashed: true,
					tone: 'muted'
				}),
				walkL: text(275, 392, `walks ${WALK} m`, { size: 16, tone: 'muted' }),
				work: panel(500, 90, 275, lines, {
					title: 'Work on the suitcase',
					size: 15,
					lineH: 36,
					highlight: lines.length - 1
				})
			}
		},
		metrics: metrics(CASE_W, revealed ? LIFT : '?', revealed ? PORTER : '?')
	};
}

const lesson: LessonInput = {
	id: 'work',
	title: 'Work: force times distance',
	summary:
		'Push a box of books across the floor and count the joules you hand over. Then find out why carrying a heavy bag across a room does no work on it at all.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-is-energy', 'what-is-a-force'],
	metrics: [
		{ key: 'force', label: 'Force' },
		{ key: 'dist', label: 'Distance along' },
		{ key: 'work', label: 'Work' }
	],
	goals: [
		{ text: 'Say what work is: the energy a force moves when it moves something', step: 2 },
		{ text: 'Work it out with $W = F \\times s$, in joules', step: 4 },
		{ text: 'Use only the distance moved along the force', step: 6 }
	],
	steps: [
		{
			short: 'Push a box',
			chapter: 'problem',
			title: 'How much energy did your push hand over?',
			body: [
				'You push a heavy box of books across the floor. Your push is 50 N, and the box slides 4 m.',
				'Pushing tires you out, so energy left you. Where did it go, and <b>how many joules</b> did you hand over?'
			],
			changes: ['+ box of books on a floor', '+ 50 N push, 4 m slide', '+ the question'],
			metrics: metrics(PUSH, DIST, '?'),
			scene: {
				entities: {
					...boxScene(PUSH, DIST),
					q: text(400, 310, 'Energy handed over: $W$ = ? J', { size: 24, tone: 'unknown' })
				}
			}
		},
		{
			short: 'What work is',
			chapter: 'insight',
			title: 'A force that moves something moves energy',
			body: [
				'When a force moves the thing it pushes, it moves energy from one store to another. Physics calls the energy moved by a force <b>work</b>.',
				'Your push moves energy out of the chemical store in your body (from food) into the box’s kinetic store. The box rubs on the floor, so much of it ends up in the thermal stores of the box and the floor.'
			],
			callout: {
				kind: 'concept',
				text: 'Work is measured in joules, like all energy. A force of 1 N pushing something 1 m moves 1 J. That is about the energy to lift an apple 1 m.'
			},
			changes: ['− the question', '+ transfer: your chemical store → box and floor'],
			metrics: metrics(PUSH, DIST, '?'),
			scene: { entities: { ...boxScene(PUSH, DIST), ...transfer() } }
		},
		{
			short: 'More push, more slide',
			chapter: 'explore',
			title: 'Change the push and the distance',
			body: [
				'Drag the sliders. Push harder, or push for longer, and watch the energy bar.',
				'With a 50 N push, every metre the box slides adds another 50 J. Double the push and each metre adds twice as much. Push for twice as far and you hand over twice as much.'
			],
			changes: ['− transfer row', '+ force and distance sliders', '+ energy bar'],
			metrics: explore(PUSH, DIST).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'F', label: 'Push (N)', min: 10, max: 100, step: 10, value: PUSH },
					{ key: 's', label: 'Distance (m)', min: 0, max: 5, step: 0.5, value: DIST }
				]
			},
			scene: explore(PUSH, DIST).scene,
			live: (v) => explore(Number(v.F), Number(v.s))
		},
		{
			short: 'W = F × s',
			chapter: 'derive',
			title: 'Work = force × distance',
			body: [
				'Put the results in a table. Doubling the distance doubles the work. Doubling the force doubles it too. Each time, the work is the force multiplied by the distance:',
				'<b>$W = F \\times s$</b>, where $F$ is the force in newtons and $s$ is the distance moved in metres.',
				'Units multiply like numbers: newtons times metres gives newton metres, and $1\\ \\text{N m} = 1\\ \\text{J}$. So your push handed over $50\\ \\text{N} \\times 4\\ \\text{m} = 200\\ \\text{J}$.'
			],
			callout: {
				kind: 'insight',
				text: 'The joule is named after James Prescott Joule, who showed that the same amount of work, spent turning a paddle in water, always warms the water by the same amount.'
			},
			changes: ['− sliders and bar', '+ table of results', '+ $W = F \\times s$'],
			metrics: metrics(PUSH, DIST, PUSH * DIST),
			scene: {
				entities: {
					...boxScene(PUSH, DIST),
					results: table(
						40,
						250,
						[
							['Push $F$', 'Distance $s$', 'Work $W$'],
							...(
								[
									[50, 1],
									[50, 2],
									[50, 4],
									[100, 4]
								] as const
							).map(([F, s]) => [N(F), M(s), J(F * s)])
						],
						{ colW: [110, 130, 110], rowH: 34, size: 16, header: true, highlightRow: 3 }
					),
					rule: panel(
						450,
						250,
						300,
						[
							'$W = F \\times s$',
							'$= 50\\ \\text{N} \\times 4\\ \\text{m}$',
							'$= 200\\ \\text{N m}$',
							'$= 200\\ \\text{J}$'
						],
						{ title: 'The rule', size: 18, lineH: 32, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Carry a bag',
			chapter: 'predict',
			title: 'Carrying a bag across a room',
			body: [
				'You hold a bag that weighs 40 N and walk 8 m across a flat room at a steady speed. To hold the bag, your hand pushes up on it with 40 N.',
				'How much work does your upward push do on the bag?'
			],
			revealBody: [
				'<b>None: 0 J.</b> Your force points up, but the bag moves sideways. It moves 0 m up, the way your force points, so $W = 40\\ \\text{N} \\times 0\\ \\text{m} = 0\\ \\text{J}$.',
				'Check with energy: the bag ends at the same height and the same speed, so none of its stores changed. No energy went into it.'
			],
			callout: {
				kind: 'warn',
				text: 'Tired is not the same as work. Your arm muscles use energy to stay tight while you hold the bag, and that energy warms you up. None of it goes into the bag, so no work is done on the bag.'
			},
			changes: [
				'− box, table and rule',
				'+ you carrying a 40 N bag 8 m',
				'~ (after you answer) + “moved up: 0 m”'
			],
			metrics: carryStep(false).metrics,
			predict: {
				question: 'Your 40 N upward push on the bag does…',
				choices: [
					{
						text: '320 J: 40 N × 8 m',
						hint: 'The 8 m is sideways, but your force points up. Which way does the bag move along your force?'
					},
					{ text: '0 J: the bag doesn’t move up at all', correct: true },
					{
						text: 'a lot, because your arms get tired',
						hint: 'Tired arms show that energy left your muscles. Did any of it go into the bag? Its height and speed don’t change.'
					},
					{
						text: '40 J: the force is 40 N',
						hint: 'Work is force times a distance. How far does the bag move up?'
					}
				]
			},
			scene: carryStep(false).scene,
			live: ({ revealed }) => carryStep(revealed === true)
		},
		{
			short: 'Which distance counts',
			chapter: 'explore',
			title: 'Only the distance along the force counts',
			body: [
				'Switch between the four cases. In each one, ask: <b>how far does the thing move the way the force points?</b> That distance is the $s$ in $W = F \\times s$.',
				'Lifting the bag moves it up, along your force, so you hand over 60 J: it ends in the bag’s gravitational store. Carrying it sideways, or pushing a wall that doesn’t move, gives a distance of 0 m along the force, so the work is 0 J.'
			],
			changes: [
				'− the carry question',
				'+ four cases to switch between',
				'+ “Along the force?” panel'
			],
			metrics: caseStep('lift').metrics,
			interact: {
				kind: 'toggle',
				key: 'c',
				label: 'Case',
				value: 'lift',
				options: [
					{ value: 'push', label: 'Push the box' },
					{ value: 'lift', label: 'Lift the bag' },
					{ value: 'carry', label: 'Carry the bag' },
					{ value: 'wall', label: 'Push a wall' }
				]
			},
			scene: caseStep('lift').scene,
			live: (v) => {
				const c = String(v.c);
				return caseStep(c in CASES ? (c as Case) : 'lift');
			}
		},
		{
			short: 'The porter',
			chapter: 'technique',
			title: 'A porter at the station',
			body: [
				'A porter lifts a suitcase that weighs 200 N from the platform onto his head, 1.5 m up. Then he carries it 50 m along the flat platform to the train.',
				'How much work does his upward push do on the suitcase, in total?'
			],
			revealBody: [
				'<b>300 J.</b> Lifting: $200\\ \\text{N} \\times 1.5\\ \\text{m} = 300\\ \\text{J}$, which goes into the suitcase’s gravitational store. Walking: the suitcase moves 0 m up, so his upward push does 0 J. The walk tires him, but it puts no energy into the suitcase.'
			],
			changes: [
				'− the four cases',
				'+ porter lifting and walking',
				'~ (after you answer) + the work for each part'
			],
			metrics: porter(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Total work on the suitcase: … J',
				answer: PORTER,
				tolerance: 0,
				hints: [
					{
						values: [CASE_W * WALK],
						text: 'You used the 50 m walk. His push points up, and the walk is sideways.'
					},
					{
						values: [CASE_W * (WALK + LIFT)],
						text: 'Only the distance along the force counts. The 50 m walk is sideways, so it adds 0 J.'
					},
					{
						values: [0],
						text: 'The walk does no work, but the lift does: the suitcase moves 1.5 m up, the way his push points.'
					},
					{
						values: [CASE_W],
						text: '200 N is the force. Multiply it by the distance moved up.'
					}
				],
				otherHint:
					'Work = force × distance along the force: 200 N × 1.5 m for the lift, and 0 J for the walk.'
			},
			scene: porter(false).scene,
			live: ({ revealed }) => porter(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Work</b> is the energy a force moves when it moves something.</li><li><b>$W = F \\times s$</b>: force in newtons times distance in metres gives work in joules.</li><li>$1\\ \\text{J} = 1\\ \\text{N} \\times 1\\ \\text{m}$.</li><li>Only the distance moved <b>along the force</b> counts. No movement along the force means no work.</li><li>Feeling tired is not the same as doing work on something.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: your work made the box move. How much energy does a moving thing hold? That is its kinetic energy, and it grows much faster than you might think.'
			},
			changes: ['− porter', '+ box of books', '+ recap card'],
			metrics: metrics(PUSH, DIST, PUSH * DIST),
			scene: {
				entities: {
					...boxScene(PUSH, DIST),
					rules: panel(
						150,
						250,
						500,
						[
							'Work = energy moved by a force',
							'$W = F \\times s$ (newtons × metres = joules)',
							'Only the distance along the force counts',
							'No movement along the force: no work'
						],
						{ title: 'Rules', size: 17, lineH: 34 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'You push a shopping trolley with a 30 N force for 12 m. How much work do you do, in joules?',
			answer: 360,
			unit: 'J',
			explain: '$W = F \\times s = 30 \\times 12 = 360$ J.'
		},
		{
			kind: 'choice',
			question:
				'You push hard on a wall for a whole minute and feel tired. The work you do on the wall is…',
			choices: [
				{ text: 'a lot, because you feel tired' },
				{ text: '0 J, because the wall doesn’t move', correct: true },
				{ text: 'force × 60 s' },
				{ text: 'impossible to say' }
			],
			explain:
				'Work needs movement along the force. Feeling tired is not the same as doing work on something.'
		}
	]
};

export default lesson;
