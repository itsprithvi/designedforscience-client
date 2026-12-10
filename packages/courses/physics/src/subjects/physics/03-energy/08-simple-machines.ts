import type { Entity } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-energy/08-simple-machines.md
 * No physics kit yet: the lever is a plank `rect` on a triangle log, turned
 * about the log with `turn` + `origin` (the rock turns with it); pulleys are
 * `circle` wheels with `segment` ropes; the ramp, deck and box are polygons.
 *
 * Model: rock 600 N at 0.5 m from the log (turning effect 300 N m), so the
 * push at d metres is 300 / d N. Pulleys: 400 N load, effort = 400 / ropes.
 * Ramp: 600 N box up 1 m, push = 600 / L N (perfect), 200 N on a real 4 m
 * ramp: 600 J out of 800 J in = 75%.
 */

type Entities = Record<string, Entity>;

const N = (v: number) => `${Math.round(v)} N`;
/** "0.5 m", "1.5 m", "2 m" */
const m = (v: number) => `${Number(v.toFixed(2))} m`;
const fmt = (v: number) => String(Number(v.toFixed(2)));

// ── The lever ───────────────────────────────────────────────────────────────
const ROCK = 600;
const ROCK_ARM = 0.5;
const MOMENT = ROCK * ROCK_ARM; // 300 N m
const STRENGTH = 200;
const PX = 120; // scene units per metre along the plank
const PIV_X = 150;
const PIV_Y = 280; // top of the log = underside of the plank
const PLANK_TOP = PIV_Y - 12;
const GROUND = 360;
const ROCK_X = PIV_X - ROCK_ARM * PX; // 90
const ARROW_PER_N = 0.2;
const TILT = (Math.asin(0.3 / 1.5) * 180) / Math.PI; // 11.5°: your end down 30 cm at 1.5 m

/** Rotate a scene point clockwise (on screen) by `deg` about the log. */
function rot(x: number, y: number, deg: number): [number, number] {
	const a = (deg * Math.PI) / 180;
	const dx = x - PIV_X;
	const dy = y - PIV_Y;
	return [PIV_X + dx * Math.cos(a) - dy * Math.sin(a), PIV_Y + dx * Math.sin(a) + dy * Math.cos(a)];
}

function ground(): Entities {
	return {
		ground: segment(30, GROUND, 550, GROUND, { width: 2, tone: 'muted' }),
		log: polygon([PIV_X, PIV_Y, PIV_X + 34, GROUND, PIV_X - 34, GROUND], {
			tone: 'teal',
			fill: 0.4
		})
	};
}

/** Plank and rock, tilted clockwise by `tilt` degrees (0 = flat). */
function plank(tilt: number, ghost = false): Entities {
	const turn = { turn: -tilt, origin: [PIV_X, PIV_Y] as [number, number] };
	const out: Entities = {
		plank: rect(60, PLANK_TOP, 460, 12, { tone: 'accent', fill: 0.5, ...turn }),
		rock: polygon(
			[66, 0, 64, -24, 76, -46, 98, -52, 114, -42, 118, -18, 114, 0].map((v, i) =>
				i % 2 ? v + PLANK_TOP : v
			),
			{ tone: 'muted', fill: 0.55, ...turn }
		),
		rockL: text(ROCK_X, PLANK_TOP - 78 - (tilt ? 12 : 0), `rock: ${N(ROCK)}`, { size: 16 })
	};
	if (ghost)
		out.plank0 = rect(60, PLANK_TOP, 460, 12, {
			tone: 'accent',
			fill: 0,
			alpha: 0.35,
			dashed: true
		});
	return out;
}

/** Downward push arrow at d metres from the log, on a plank tilted by `tilt`. */
function push(d: number, force: number, tilt = 0, label = N(force)): Entities {
	const [x, y] = rot(PIV_X + d * PX, PLANK_TOP - 4, tilt);
	const len = force * ARROW_PER_N;
	return {
		push: segment(x, y - len, x, y, { width: 4, arrow: 'end', tone: 'accent' }),
		pushL: text(x, y - len - 18, label, { size: 16, tone: 'accent' })
	};
}

/** Dimension arrows under the flat plank. */
function dims(d: number): Entities {
	const xe = PIV_X + d * PX;
	return {
		dimR: segment(ROCK_X, 385, PIV_X, 385, { width: 2, arrow: 'both', tone: 'muted' }),
		dimRL: text((ROCK_X + PIV_X) / 2, 410, m(ROCK_ARM), { size: 15, tone: 'muted' }),
		dimE: segment(PIV_X, 385, xe, 385, { width: 2, arrow: 'both', tone: 'muted' }),
		dimEL: text((PIV_X + xe) / 2, 410, m(d), { size: 15, tone: 'muted' })
	};
}

const SIDE_X = 570;
const SIDE_W = 205;
const side = (title: string, lines: string[], o: { size?: number } = {}): Entities => ({
	side: panel(SIDE_X, 50, SIDE_W, lines, { title, size: o.size ?? 15, lineH: 34 })
});

const lever = (
	load: number | string,
	effort: number | string,
	ma: number | string,
	eff: number | string
) => {
	const f = (v: number | string) => (typeof v === 'number' ? N(v) : v);
	return { load: f(load), effort: f(effort), ma, eff };
};

// ── Step 2: where to push ───────────────────────────────────────────────────
const SPOTS = [0.5, 0.75, 1, 1.5, 2, 2.5, 3];
function wherePush(d: number) {
	const F = MOMENT / d;
	const ok = F <= STRENGTH;
	return {
		scene: {
			entities: {
				...ground(),
				...plank(0),
				...push(d, F),
				...dims(d),
				...side('Your push', [
					`Rock: ${N(ROCK)} at ${m(ROCK_ARM)}`,
					`You push at ${m(d)}`,
					`Push needed: ${N(F)}`,
					`Your best: ${N(STRENGTH)}`
				]),
				status: text(SIDE_X + SIDE_W / 2, 262, ok ? 'You can do it!' : 'Too hard for you', {
					size: 18,
					tone: ok ? 'result' : 'error'
				})
			}
		},
		metrics: lever(ROCK, F, '?', '?')
	};
}

// ── Step 4: how far does it rise? ───────────────────────────────────────────
function rise(revealed: boolean) {
	const tilt = revealed ? TILT : 0;
	const [rx, ry] = rot(ROCK_X, PLANK_TOP - 52, tilt);
	return {
		scene: {
			entities: {
				...ground(),
				...plank(tilt, revealed),
				...push(1.5, STRENGTH, tilt, 'down 30 cm'),
				upL: text(rx + 70, ry + 6, revealed ? 'up 10 cm' : 'up ?', {
					size: 16,
					tone: revealed ? 'result' : 'unknown'
				}),
				...side('Your lever', [
					'MA = 3',
					'your end: down 30 cm',
					revealed ? 'rock: up 10 cm' : 'rock: up ?'
				])
			}
		},
		metrics: lever(ROCK, STRENGTH, 3, '?')
	};
}

// ── Step 6: pulleys ─────────────────────────────────────────────────────────
const LOAD = 400;
const BEAM_Y = 52;
const PUL_ARROW = 0.25;
type Setup = 'fixed' | 'movable' | 'four';
const SETUPS: Record<Setup, { name: string; ropes: number }> = {
	fixed: { name: 'One fixed pulley', ropes: 1 },
	movable: { name: 'One movable pulley', ropes: 2 },
	four: { name: 'Four ropes', ropes: 4 }
};

const rope = (x: number, y1: number, y2: number, holds: boolean) =>
	segment(x, y1, x, y2, { width: 2.5, tone: holds ? 'accent' : 'ink' });
const wheel = (x: number, y: number, r: number) => circle(x, y, r, { tone: 'ink', filled: true });

function pulleys(s: Setup) {
	const { name, ropes } = SETUPS[s];
	const F = LOAD / ropes;
	const e: Entities = {
		beam: rect(60, 40, 360, 12, { tone: 'muted', fill: 0.5 })
	};
	let freeX: number;
	let freeTop: number;
	let loadX: number;
	if (s === 'fixed') {
		e.hang1 = segment(240, BEAM_Y, 240, 110, { width: 3 });
		e.top1 = wheel(240, 110, 30);
		e.r1 = rope(210, 110, 290, true);
		freeX = 270;
		freeTop = 110;
		loadX = 210;
	} else if (s === 'movable') {
		e.hang1 = segment(240, BEAM_Y, 240, 110, { width: 3 });
		e.top1 = wheel(240, 110, 30);
		e.r1 = rope(150, BEAM_Y, 250, true);
		e.bot1 = wheel(180, 250, 30);
		e.r2 = rope(210, 110, 250, true);
		e.hangL = segment(180, 250, 180, 300, { width: 3 });
		freeX = 270;
		freeTop = 110;
		loadX = 180;
	} else {
		e.hang1 = segment(190, BEAM_Y, 190, 110, { width: 3 });
		e.top1 = wheel(190, 110, 20);
		e.hang2 = segment(270, BEAM_Y, 270, 110, { width: 3 });
		e.top2 = wheel(270, 110, 20);
		e.r1 = rope(130, BEAM_Y, 250, true);
		e.bot1 = wheel(150, 250, 20);
		e.r2 = rope(170, 110, 250, true);
		e.r3 = rope(210, 110, 250, true);
		e.bot2 = wheel(230, 250, 20);
		e.r4 = rope(250, 110, 250, true);
		e.block = segment(150, 250, 230, 250, { width: 6, tone: 'muted' });
		e.hangL = segment(190, 250, 190, 300, { width: 3 });
		freeX = 290;
		freeTop = 110;
		loadX = 190;
	}
	const loadTop = s === 'fixed' ? 290 : 300;
	const freeEnd = loadTop + 20;
	e.free = rope(freeX, freeTop, freeEnd, false);
	e.pull = segment(freeX, freeEnd, freeX, freeEnd + F * PUL_ARROW, {
		width: 4,
		arrow: 'end',
		tone: 'accent'
	});
	e.pullL = text(freeX + 14, freeEnd + (F * PUL_ARROW) / 2, N(F), {
		size: 16,
		tone: 'accent',
		anchor: 'start'
	});
	e.load = rect(loadX - 30, loadTop, 60, 50, { tone: 'muted', fill: 0.5 });
	e.loadL = text(loadX, loadTop + 72, N(LOAD), { size: 16 });
	const lines = [
		`Load: ${N(LOAD)}`,
		`Ropes holding it: ${ropes}`,
		ropes === 1 ? `Effort: ${N(F)}` : `Effort: ${N(LOAD)} ÷ ${ropes} = ${N(F)}`,
		`Lift it 1 m: pull ${ropes} m of rope`,
		`Work: ${N(F)} × ${ropes} m = ${LOAD} J`
	];
	e.side = panel(460, 60, 315, lines, { title: name, size: 16, lineH: 36 });
	return { scene: { entities: e }, metrics: lever(LOAD, F, ropes, '100%') };
}

// ── Steps 7–8: the ramp ─────────────────────────────────────────────────────
const BOX = 600;
const RPX = 80; // scene units per metre
const DECK_X = 560;
const GROUND_Y = 390;
const DECK_Y = GROUND_Y - RPX; // 1 m high
const RAMP_ARROW = 0.2;
const REAL_PUSH = 200;

function ramp(L: number, force: number, rough: boolean): Entities {
	const run = RPX * Math.sqrt(L * L - 1);
	const footX = DECK_X - run;
	const c = run / (L * RPX);
	const s = 1 / L;
	const u: [number, number] = [c, -s];
	const nrm: [number, number] = [-s, -c];
	const at = (d: number, h = 0): [number, number] => [
		footX + u[0] * d + nrm[0] * h,
		GROUND_Y + u[1] * d + nrm[1] * h
	];
	const b0 = 0.22 * L * RPX;
	const B = 30;
	const corners = [at(b0), at(b0 + B), at(b0 + B, B), at(b0, B)].flat();
	const [ax, ay] = at(b0 + B + 2, B / 2);
	const len = force * RAMP_ARROW;
	const [tx, ty] = [ax + u[0] * len, ay + u[1] * len];
	const out: Entities = {
		ground: segment(30, GROUND_Y, 680, GROUND_Y, { width: 2, tone: 'muted' }),
		ramp: polygon([footX, GROUND_Y, DECK_X, DECK_Y, DECK_X, GROUND_Y], {
			tone: 'teal',
			fill: 0.3
		}),
		deck: rect(DECK_X, DECK_Y, 70, RPX, { tone: 'muted', fill: 0.35 }),
		deckL: text(DECK_X + 35, GROUND_Y + 22, 'deck', { size: 15, tone: 'muted' }),
		hDim: segment(655, DECK_Y, 655, GROUND_Y, { width: 2, arrow: 'both', tone: 'muted' }),
		hDimL: text(655, GROUND_Y + 22, '1 m', { size: 15, tone: 'muted' }),
		box: polygon(corners, { tone: 'muted', fill: 0.55 }),
		effort: segment(ax, ay, tx, ty, { width: 4, arrow: 'end', tone: 'accent' }),
		effortL: text(tx + nrm[0] * 30, ty + nrm[1] * 30, N(force), { size: 16, tone: 'accent' })
	};
	if (rough)
		out.rough = segment(footX, GROUND_Y + 3, DECK_X, DECK_Y + 3, {
			width: 2,
			dashed: true,
			tone: 'error'
		});
	return out;
}

function rampLength(L: number) {
	const F = BOX / L;
	return {
		scene: {
			entities: {
				...ramp(L, F, false),
				side: panel(
					510,
					60,
					265,
					[
						`Lift it straight up: ${N(BOX)}`,
						`Ramp ${L} m long`,
						`Push: $600 \\times 1 \\div ${L} = ${fmt(F)}$ N`,
						`Work: $${fmt(F)} \\times ${L} = ${fmt(F * L)}$ J`
					],
					{ title: `Push a ${N(BOX)} box up 1 m`, size: 15, lineH: 38 }
				)
			}
		},
		metrics: lever(BOX, F, L, '100%')
	};
}

function realRamp(revealed: boolean) {
	return {
		scene: {
			entities: {
				...ramp(4, REAL_PUSH, true),
				side: panel(
					510,
					60,
					265,
					[
						'Work in: $200 \\times 4 = 800$ J',
						'Useful out: $600 \\times 1 = 600$ J',
						'Efficiency: $\\tfrac{600}{800} \\times 100\\%$',
						'$= 75\\%$',
						'Wasted: 200 J, as heat'
					],
					{ title: 'A real 4 m ramp', size: 15, lineH: 36, shown: revealed ? 5 : 2 }
				)
			}
		},
		metrics: lever(BOX, REAL_PUSH, 3, revealed ? '75%' : '?')
	};
}

const leverAt15 = (): Entities => ({
	...ground(),
	...plank(0),
	...push(1.5, STRENGTH),
	...dims(1.5)
});

const lesson: LessonInput = {
	id: 'simple-machines',
	title: 'Levers, pulleys and mechanical advantage',
	summary:
		'You can’t lift a 600 N rock, but with a plank and a log you can. Find out what a machine really gives you, and what it never can.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['work', 'efficiency'],
	metrics: [
		{ key: 'load', label: 'Load' },
		{ key: 'effort', label: 'Effort' },
		{ key: 'ma', label: 'Mech. adv.' },
		{ key: 'eff', label: 'Efficiency' }
	],
	goals: [
		{ text: 'Find the push a lever needs from the distances to its pivot', step: 3 },
		{ text: 'Work out mechanical advantage as load ÷ effort', step: 3 },
		{
			text: 'Explain that a machine trades a smaller force for a longer distance, so the work is never less',
			step: 5
		},
		{ text: 'Find the efficiency of a real machine and say where the wasted energy goes', step: 8 }
	],
	steps: [
		{
			short: 'A rock too heavy',
			chapter: 'problem',
			title: 'How can you move a rock you can’t lift?',
			body: [
				'A rock in your garden weighs 600 N. The hardest you can push is 200 N, so you can’t lift it.',
				'You slide a long plank under one side and rest it on a log, 0.5 m from the rock. Now you push down on the other end. <b>Where should you push</b>, and why does it help at all?'
			],
			changes: ['+ rock, plank and log', '+ your strength: 200 N'],
			metrics: lever(ROCK, '?', '?', '?'),
			scene: {
				entities: {
					...ground(),
					...plank(0),
					ask: text(400, 230, 'push here?', { size: 18, tone: 'unknown' }),
					...side('You', [
						`You can push ${N(STRENGTH)} at most`,
						`Rock: ${N(ROCK)}`,
						'Push needed: ?'
					])
				}
			}
		},
		{
			short: 'Where to push',
			chapter: 'explore',
			title: 'Push further from the log',
			body: [
				'Drag the slider to push at different places along the plank. Watch the arrow: it shows how hard you have to push to lift the rock.',
				'Push close to the log and you need the whole 600 N. Push <b>three times as far</b> from the log as the rock, at 1.5 m, and you need only a third: 200 N. Twice as far again, at 3 m, and 100 N is enough.'
			],
			changes: ['+ your push, an arrow', '+ distances from the log', '+ slider: where you push'],
			metrics: wherePush(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'd',
						label: 'Where you push (m from the log)',
						min: 0.5,
						max: 3,
						step: 0.25,
						value: 0.5,
						snaps: SPOTS
					}
				]
			},
			scene: wherePush(0.5).scene,
			live: (v) => {
				const d = Number(v.d);
				return wherePush(d > 0 ? d : 0.5);
			}
		},
		{
			short: 'Turning effect',
			chapter: 'derive',
			title: 'Force × distance must match on both sides',
			body: [
				'A force that tries to turn something about a pivot has a <b>turning effect</b>, called its <b>moment</b>: force × distance from the pivot. The rock’s moment is $600\\ \\text{N} \\times 0.5\\ \\text{m} = 300$ N m. Yours is $200\\ \\text{N} \\times 1.5\\ \\text{m} = 300$ N m.',
				'When the moments on the two sides are equal, the plank balances; push a little more and the rock lifts. This is the <b>principle of moments</b>.',
				'The force you push with is the <b>effort</b>; the force the machine moves is the <b>load</b>. <b>Mechanical advantage</b> (MA) = load ÷ effort $= 600\\ \\text{N} \\div 200\\ \\text{N} = 3$. Newtons cancel, so MA has no unit.'
			],
			callout: {
				kind: 'concept',
				text: 'You will meet moments again when you study turning and rotation. For now: a pivot, a force, and its distance from the pivot.'
			},
			changes: ['− slider', '+ moments on each side', '+ mechanical advantage'],
			metrics: lever(ROCK, STRENGTH, 3, '?'),
			scene: {
				entities: {
					...leverAt15(),
					side: panel(
						540,
						50,
						238,
						[
							'turning effect = force × distance',
							'rock: $600 \\times 0.5 = 300$ N m',
							'you: $200 \\times 1.5 = 300$ N m',
							'equal, so the plank balances',
							'$\\text{MA} = \\dfrac{600\\ \\text{N}}{200\\ \\text{N}} = 3$'
						],
						{ title: 'Turning effects about the log', size: 14, lineH: 34 }
					)
				}
			}
		},
		{
			short: 'How far does it rise?',
			chapter: 'predict',
			title: 'You push down 30 cm. How far does the rock go up?',
			body: [
				'The lever lets you lift 600 N with only 200 N. You push your end of the plank down 30 cm. How far does the rock rise?'
			],
			revealBody: [
				'<b>Only 10 cm.</b> The plank turns about the log. Your hand is 3 times as far from the log as the rock, so it swings 3 times as far: $30\\ \\text{cm} \\div 3 = 10\\ \\text{cm}$.'
			],
			changes: [
				'− the moment working',
				'+ “down 30 cm” and “up ?”',
				'~ (after you answer) the plank tilts'
			],
			metrics: rise(false).metrics,
			predict: {
				question: 'When your end goes down 30 cm, the rock goes up…',
				choices: [
					{
						text: '30 cm: the plank is one stiff piece',
						hint: 'The plank is stiff, but it turns about the log. A point far from the log swings through a bigger distance than a point close to it.'
					},
					{
						text: '90 cm: the lever makes everything 3 times bigger',
						hint: 'The rock is the end close to the log. Which end swings further when the plank turns?'
					},
					{ text: '10 cm', correct: true }
				]
			},
			scene: rise(false).scene,
			live: ({ revealed }) => rise(revealed === true)
		},
		{
			short: 'No free work',
			chapter: 'derive',
			title: 'Less force, more distance, same work',
			body: [
				'Work is force × distance. You do $200\\ \\text{N} \\times 0.3\\ \\text{m} = 60$ J of work on the plank. The plank does $600\\ \\text{N} \\times 0.1\\ \\text{m} = 60$ J of work on the rock. Newtons times metres gives joules on both sides.',
				'The lever did not make your 60 J any bigger. It <b>traded force for distance</b>: a third of the force, pushed three times as far. That is what every machine does.'
			],
			callout: {
				kind: 'warn',
				text: 'A machine never gives you more energy out than you put in. A smaller force always has to move further. In a real machine some of the work is wasted, so the work out is always a little less than the work in.'
			},
			changes: ['− “down 30 cm” and “up 10 cm”', '+ work in and work out'],
			metrics: lever(ROCK, STRENGTH, 3, '100%'),
			scene: {
				entities: {
					...ground(),
					...plank(TILT, true),
					...push(1.5, STRENGTH, TILT),
					side: panel(
						540,
						50,
						238,
						[
							'work in: $200 \\times 0.3 = 60$ J',
							'work out: $600 \\times 0.1 = 60$ J',
							'a third of the force,',
							'3 times the distance'
						],
						{ title: 'Work in and work out', size: 14, lineH: 34 }
					)
				}
			}
		},
		{
			short: 'Pulleys',
			chapter: 'explore',
			title: 'Count the ropes holding the load',
			body: [
				'A <b>pulley</b> is a wheel with a rope over it. Switch between the three set-ups and count the ropes that hold up the 400 N load.',
				'With one fixed pulley, you still pull 400 N: it only lets you pull down to lift up. When <b>2 ropes</b> share the load, each carries 200 N, so you pull 200 N, but you must pull 2 m of rope to lift it 1 m. With 4 ropes: 100 N, and 4 m of rope. The work is 400 J every time.'
			],
			callout: {
				kind: 'concept',
				text: 'These pulleys have no friction and weigh nothing. With real ones you pull a little harder, so the efficiency is below 100%.'
			},
			changes: ['− the lever', '+ pulleys, ropes and a 400 N load', '+ toggle: three set-ups'],
			metrics: pulleys('fixed').metrics,
			interact: {
				kind: 'toggle',
				key: 'setup',
				label: 'Pulleys',
				value: 'fixed',
				options: [
					{ value: 'fixed', label: 'One fixed pulley' },
					{ value: 'movable', label: 'One movable pulley' },
					{ value: 'four', label: 'Four ropes' }
				]
			},
			scene: pulleys('fixed').scene,
			live: (v) => {
				const s = String(v.setup);
				return pulleys(s === 'movable' || s === 'four' ? s : 'fixed');
			}
		},
		{
			short: 'Ramps',
			chapter: 'explore',
			title: 'A longer ramp, a smaller push',
			body: [
				'A <b>ramp</b> is a machine too. To get a 600 N box onto a deck 1 m high, you could lift it straight up with 600 N. Drag the slider to try ramps of different lengths.',
				'A 2 m ramp needs 300 N; a 6 m ramp only 100 N. The push gets smaller, but you push it further. The work is always the same: <b>600 J</b>, the work it takes to lift 600 N up 1 m.'
			],
			callout: {
				kind: 'concept',
				text: 'We are ignoring friction here: the box slides perfectly. Step 8 puts it back.'
			},
			changes: ['− pulleys', '+ ramp, deck and box', '+ slider: ramp length'],
			metrics: rampLength(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'L', label: 'Ramp length (m)', min: 2, max: 6, step: 1, value: 2 }]
			},
			scene: rampLength(2).scene,
			live: (v) => {
				const L = Math.round(Number(v.L));
				return rampLength(L >= 2 && L <= 6 ? L : 2);
			}
		},
		{
			short: 'A real ramp',
			chapter: 'predict',
			title: 'How efficient is a real ramp?',
			body: [
				'A real ramp rubs against the box. On the 4 m ramp, the perfect push was 150 N, but you actually need <b>200 N</b>. You still lift the box 1 m. What is the ramp’s efficiency?'
			],
			revealBody: [
				'<b>75%.</b> You put in 800 J of work, and 600 J of it lifts the box. The other 200 J warms the box and the ramp as they rub. The real mechanical advantage is $600 \\div 200 = 3$, less than the perfect ramp’s 4.'
			],
			changes: [
				'~ ramp fixed at 4 m, rough surface',
				'~ push becomes 200 N',
				'~ (after you answer) + efficiency working'
			],
			metrics: realRamp(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Efficiency: … %',
				answer: 75,
				tolerance: 0.5,
				hints: [
					{
						values: [133, 133.3, 133.33],
						text: 'You divided the work in by the work out. Efficiency is useful work out ÷ work in, so it can’t be over 100%.'
					},
					{
						values: [25],
						text: '25% is the part that was wasted. What share of the 800 J lifted the box?'
					},
					{
						values: [600, 800],
						text: 'Those are the two amounts of work. Divide the useful 600 J by the 800 J put in, then × 100%.'
					}
				],
				otherHint:
					'Divide the useful work out, 600 J, by the work in, 800 J, then multiply by 100%.'
			},
			scene: realRamp(false).scene,
			live: ({ revealed }) => realRamp(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>machine</b> lets a small effort move a big load: levers, pulleys and ramps.</li><li>A lever balances when force × distance from the pivot is the same on both sides.</li><li><b>Mechanical advantage</b> = load ÷ effort. It has no unit.</li><li>A machine trades force for distance: work out is never more than work in.</li><li>Real machines waste some work as heat, so their efficiency is below 100%.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: all the energy our machines and homes use has to come from somewhere. Trace it back, from your socket to the Sun.'
			},
			changes: ['− ramp', '+ lever', '+ recap card'],
			metrics: lever(ROCK, STRENGTH, 3, '100%'),
			scene: {
				entities: {
					...leverAt15(),
					side: panel(
						540,
						50,
						238,
						[
							'MA = load ÷ effort',
							'Moments balance',
							'Less force, more distance',
							'Work out ≤ work in',
							'Efficiency below 100%'
						],
						{ title: 'Rules', size: 15, lineH: 34 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 200 N rock sits 0.5 m from a lever’s pivot. You push down 2 m from the pivot on the other side. What push balances it, in newtons?',
			answer: 50,
			unit: 'N',
			explain: 'Force × distance must match: 200 × 0.5 = 100, so your push = 100 ÷ 2 = 50 N.'
		},
		{
			kind: 'choice',
			question:
				'A pulley lets you lift a 600 N load with a 150 N effort. Its mechanical advantage is…',
			choices: [{ text: '0.25' }, { text: '4', correct: true }, { text: '450' }, { text: '750' }],
			explain: 'Mechanical advantage = load ÷ effort = 600 ÷ 150 = 4. It has no unit.'
		}
	]
};

export default lesson;
