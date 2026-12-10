import type { Entity } from '@dfs/engine';
import {
	counter,
	plot,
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
 * Storyboard: curriculum/05-waves-sound-light/01-what-is-a-wave.md
 * No physics kit yet: the pond is one polygon whose top edge is the ripple
 * curve, the rope is a `plot` on a Frame, the slinky is a row of segments and
 * the bead rope is counters joined by segments.
 *
 * Rope model: y = 0.2 sin(2π(x/2 − t/2)) m. Crests are 2 m apart, a crest
 * moves 1 m every second, amplitude 20 cm. The tracked crest is at
 * x = 0.5 + t m; the ribbon at x = 1.5 m sits at 20 sin(2π(0.75 − t/2)) cm.
 */

type Entities = Record<string, Entity>;

/** Format a number without trailing zeros: 0.25, 1, 1.5. */
const num = (v: number) => String(Number(v.toFixed(2)));

// ── The pond (steps 1–2) ────────────────────────────────────────────────────
const PX = 120; // scene units per metre
const STONE_X = 100; // where the stone went in
const REST = 240; // still water level
const BOTTOM = 360;
const RIPPLE = 14; // drawn ripple height (real ripples: about 2 cm)
const BALL_M = 3; // ball distance from the stone, m

/** Ripple height (scene units, up = positive) at distance d m from the stone, front at `front` m. */
function ripple(d: number, front: number) {
	const a = Math.abs(d);
	if (a > front || a < front - 2) return 0;
	return RIPPLE * Math.sin((2 * Math.PI * (front - a)) / 0.5);
}

function pond(front: number, question: string, revealed = false): Entities {
	const pts: number[] = [];
	for (let x = 40; x <= 700; x += 4) pts.push(x, REST - ripple((x - STONE_X) / PX, front));
	pts.push(700, BOTTOM, 40, BOTTOM);
	const bx = STONE_X + BALL_M * PX;
	const by = REST - ripple(BALL_M, front) - 8;
	const out: Entities = {
		water: polygon(pts, { tone: 'blue', fill: 0.35, width: 2 }),
		bank: polygon([700, BOTTOM, 700, REST, 780, 195, 780, BOTTOM], {
			tone: 'teal',
			fill: 0.45,
			width: 2
		}),
		bankL: text(745, 170, 'bank', { size: 16 }),
		stone: segment(STONE_X, 150, STONE_X, 226, {
			dashed: true,
			arrow: 'end',
			width: 2,
			tone: 'muted'
		}),
		stoneL: text(STONE_X, 135, 'stone', { size: 16 }),
		d1: segment(STONE_X + 4, 395, bx - 4, 395, { arrow: 'both', width: 2, label: '3 m' }),
		d2: segment(bx + 4, 395, 696, 395, { arrow: 'both', width: 2, label: '2 m' }),
		q: text(400, 70, question, { size: 22, tone: 'unknown' })
	};
	if (revealed) {
		out.ghostUp = counter(bx, by - RIPPLE, { r: 14, tone: 'error', alpha: 0.35 });
		out.ghostDown = counter(bx, by + RIPPLE, { r: 14, tone: 'error', alpha: 0.35 });
		out.bob = segment(bx + 26, by - 20, bx + 26, by + 20, {
			arrow: 'both',
			width: 2.5,
			tone: 'error'
		});
		out.ballL = text(bx, 185, 'ball: only bobbed up and down', { size: 16, tone: 'error' });
	} else out.ballL = text(bx, 200, 'ball', { size: 16 });
	out.ball = counter(bx, by, { r: 14, tone: 'error' });
	return out;
}

// ── The rope (steps 3, 5, 6, 8) ─────────────────────────────────────────────
const F: Frame = { x: 80, y: 150, w: 640, h: 192, xmin: 0, xmax: 4, ymin: -0.6, ymax: 0.6 };
const A = 0.2; // amplitude, m
/** Rope height in metres at position x (m) and time t (s). */
const height = (x: number, t: number) => A * Math.sin(2 * Math.PI * (x / 2 - t / 2));
const RIBBON_M = 1.5;

const rope = (t: number): Entities => ({
	rest: segment(F.x, sy(F, 0), F.x + F.w, sy(F, 0), { dashed: true, width: 1.5, tone: 'muted' }),
	rope: plot(
		F,
		sample(F, (x) => height(x, t), 160),
		{ tone: 'accent', width: 4 }
	)
});

const ribbon = (t: number): Entities => ({
	ribbon: counter(sx(F, RIBBON_M), sy(F, height(RIBBON_M, t)), { r: 9, tone: 'error' })
});

/** "20 cm down", "14 cm up", "at the rest line" */
function wiggleWord(t: number) {
	const cm = Math.round(height(RIBBON_M, t) * 100);
	if (cm === 0) return 'at the rest line';
	return `${Math.abs(cm)} cm ${cm > 0 ? 'up' : 'down'}`;
}

function ropeAt(t: number) {
	const xc = sx(F, 0.5 + t);
	const out: Entities = {
		...rope(t),
		hand: rect(64, sy(F, height(0, t)) - 12, 16, 24, { tone: 'ink', fill: 0.8, width: 2 }),
		handL: text(72, 312, 'hand', { size: 16 }),
		path: segment(sx(F, RIBBON_M), sy(F, A), sx(F, RIBBON_M), sy(F, -A), {
			dashed: true,
			width: 1.5,
			tone: 'muted'
		}),
		...ribbon(t),
		ribbonL: text(sx(F, RIBBON_M), 300, 'ribbon', { size: 16, tone: 'error' }),
		crest: segment(xc, 165, xc, 202, { arrow: 'end', width: 3, tone: 'accent' }),
		crestL: text(xc, 150, 'this crest', { size: 16, tone: 'accent' }),
		start: segment(sx(F, 0.5), 102, sx(F, 0.5), 118, { width: 2, tone: 'muted' }),
		read: text(400, 385, `t = ${num(t)} s: crest moved ${num(t)} m, ribbon moved along 0 m`, {
			size: 18
		})
	};
	if (t > 0)
		out.moved = segment(sx(F, 0.5), 110, xc, 110, {
			arrow: 'end',
			width: 2.5,
			tone: 'accent',
			label: `moved ${num(t)} m`
		});
	else out.movedL = text(sx(F, 0.5), 84, 'moved 0 m', { size: 16, tone: 'accent' });
	return {
		scene: { entities: out },
		metrics: { wave: `${num(t)} m`, along: '0 m', wiggle: wiggleWord(t) }
	};
}

// ── Step 4: three snapshots of a bead rope ──────────────────────────────────
const ROWS = [
	{ t: 1, y: 130 },
	{ t: 2, y: 240 },
	{ t: 3, y: 350 }
];
const PULSE_SPEED = 0.75; // m per second
const beadX = (xm: number) => 160 + 160 * xm;

function snapshots(): Entities {
	const out: Entities = {
		track: segment(beadX(1.5), 60, beadX(1.5), 368, { dashed: true, width: 1.5, tone: 'muted' })
	};
	ROWS.forEach(({ t, y }, r) => {
		const c = PULSE_SPEED * t;
		const ys: number[] = [];
		for (let k = 0; k <= 12; k++) {
			const xm = k * 0.25;
			ys.push(y - 50 * Math.exp(-(((xm - c) / 0.3) ** 2)));
		}
		for (let k = 0; k < 12; k++)
			out[`j${r}_${k}`] = segment(beadX(k * 0.25), ys[k]!, beadX((k + 1) * 0.25), ys[k + 1]!, {
				width: 2,
				tone: 'muted'
			});
		ys.forEach((by, k) => {
			out[`b${r}_${k}`] = counter(beadX(k * 0.25), by, { r: 8, tone: k === 6 ? 'error' : 'blue' });
		});
		out[`t${r}`] = text(70, y, `t = ${t} s`, { size: 17 });
	});
	out.energy = segment(beadX(0), 405, beadX(3), 405, {
		arrow: 'end',
		width: 2.5,
		tone: 'accent',
		label: 'energy travels this way'
	});
	return out;
}

// ── Step 5: transverse or longitudinal ──────────────────────────────────────
const travel = segment(250, 110, 550, 110, {
	arrow: 'end',
	width: 3,
	tone: 'accent',
	label: 'the wave travels this way'
});

function kinds(kind: 'rope' | 'slinky') {
	const out: Entities = { travel };
	if (kind === 'rope') {
		Object.assign(out, rope(0), ribbon(0));
		out.wig = segment(sx(F, RIBBON_M) - 22, sy(F, A), sx(F, RIBBON_M) - 22, sy(F, -A), {
			arrow: 'both',
			width: 3,
			tone: 'error'
		});
		out.name = text(400, 340, 'Transverse wave', { size: 22 });
		out.desc = text(400, 372, 'each bit moves across the way the wave travels', {
			size: 17,
			bold: false
		});
	} else {
		let mx = 0;
		for (let i = 0; i <= 30; i++) {
			const x0 = 100 + 20 * i;
			const x = x0 + 12 * Math.sin((2 * Math.PI * (x0 - 100)) / 200);
			if (i === 12) mx = x;
			out[`c${i}`] = segment(x, 175, x, 265, {
				width: i === 12 ? 4 : 2.5,
				tone: i === 12 ? 'error' : 'ink'
			});
		}
		out.wig = segment(mx - 22, 285, mx + 22, 285, { arrow: 'both', width: 3, tone: 'error' });
		out.sq = text(400, 155, 'squashed', { size: 16, tone: 'muted' });
		out.st = text(300, 155, 'stretched', { size: 16, tone: 'muted' });
		out.name = text(400, 340, 'Longitudinal wave', { size: 22 });
		out.desc = text(400, 372, 'each bit moves back and forth along the way the wave travels', {
			size: 17,
			bold: false
		});
	}
	return {
		scene: { entities: out },
		metrics:
			kind === 'rope'
				? { wave: '→ along the rope', along: '0 m', wiggle: 'up and down' }
				: { wave: '→ along the slinky', along: '0 m', wiggle: 'back and forth' }
	};
}

// ── Step 6: parts of a wave ─────────────────────────────────────────────────
function parts(): Entities {
	const cx = sx(F, 2.5);
	const tx = sx(F, 3.5) + 15;
	return {
		...rope(0),
		restL: text(90, 262, 'rest position', { size: 15, tone: 'muted', anchor: 'start' }),
		crestL: text(cx, 196, 'crest', { size: 17 }),
		troughL: text(sx(F, 3.5), 300, 'trough', { size: 17 }),
		amp: segment(cx, sy(F, 0) - 2, cx, sy(F, A) + 2, { arrow: 'both', width: 2.5, tone: 'result' }),
		ampL: text(cx - 25, 175, 'amplitude = 20 cm', { size: 16, tone: 'result', anchor: 'end' }),
		ct: segment(tx, sy(F, -A), tx, sy(F, A), {
			arrow: 'both',
			width: 2,
			tone: 'muted',
			alpha: 0.6
		}),
		ctL: text(770, 196, 'crest to trough = 40 cm', { size: 15, tone: 'muted', anchor: 'end' })
	};
}

const lesson: LessonInput = {
	id: 'what-is-a-wave',
	title: 'Waves carry energy, not stuff',
	summary:
		'Drop a stone in a pond and the ripples reach the bank. Does the water go with them? Watch a wave pass and find out what really travels.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-is-energy'],
	metrics: [
		{ key: 'wave', label: 'Wave moved' },
		{ key: 'along', label: 'Marker moved along' },
		{ key: 'wiggle', label: 'Marker’s wiggle' }
	],
	goals: [
		{ text: 'See that a wave moves along while the water or rope only wiggles in place', step: 3 },
		{
			text: 'Say what a wave is: a travelling disturbance that carries energy, not stuff',
			step: 4
		},
		{ text: 'Tell transverse and longitudinal waves apart', step: 5 },
		{ text: 'Name the crest, trough and amplitude of a wave', step: 6 }
	],
	steps: [
		{
			short: 'Ripples on a pond',
			chapter: 'problem',
			title: 'Does the water travel with the ripples?',
			body: [
				'Drop a stone into a still pond. Rings of ripples spread out from the splash, all the way to the bank 5 m away.',
				'A ball floats on the water, 3 m from the splash. The ripples will reach it in a moment. <b>Will the ripples carry the ball to the bank?</b>'
			],
			changes: [
				'+ pond with a bank',
				'+ ripples spreading from the stone',
				'+ floating ball, 3 m out'
			],
			metrics: { wave: '?', along: '?', wiggle: '?' },
			scene: { entities: pond(2.4, 'Does the ball travel to the bank with the ripples?') }
		},
		{
			short: 'Watch the ball',
			chapter: 'predict',
			title: 'Where does the ball end up?',
			body: [
				'The ripples arrive at the ball, pass under it and move on to the bank. What does the ball do?'
			],
			revealBody: [
				'The ball <b>bobs up and down</b> as each ripple passes, then sits still again, in the same place. The ripples reached the bank. The ball, and the water around it, did not.'
			],
			changes: [
				'~ the question',
				'~ (after you answer) the ripples pass the ball and reach the bank'
			],
			metrics: { wave: '?', along: '?', wiggle: '?' },
			predict: {
				question: 'As the ripples pass, the ball…',
				choices: [
					{
						text: 'rides the ripples all the way to the bank',
						hint: 'The ripples reach the bank, but the water they pass through stays where it is. The ball floats on that water.'
					},
					{
						text: 'is pushed a little closer to the bank by each ripple',
						hint: 'Each ripple nudges the ball forward and then back by the same amount, so it ends where it started.'
					},
					{ text: 'bobs up and down and stays where it is', correct: true },
					{
						text: 'sinks as the ripples go over it',
						hint: 'A floating ball stays on the surface. The surface itself rises and falls under it.'
					}
				]
			},
			scene: { entities: pond(2.4, 'Where will the ball end up?') },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pond(5.5, 'Where will the ball end up?', true) },
							metrics: { wave: '5 m', along: '0 m', wiggle: 'up and down 2 cm' }
						}
					: {}
		},
		{
			short: 'A wave on a rope',
			chapter: 'explore',
			title: 'The wave moves on, the rope stays',
			body: [
				'Shake one end of a long rope up and down, again and again. Drag the time slider and watch two things: the marked crest, and the red ribbon tied to the rope.',
				'The crest moves along the rope, <b>1 m every second</b>. The ribbon only goes up and down, 20 cm each way. After 2 s the crest has moved 2 m, and the ribbon has not moved along at all.'
			],
			callout: {
				kind: 'warn',
				text: 'The wave moves along, but the rope and the water don’t travel with it. Watch a floating ball closely and it also rocks a little forward and back, but it ends up where it started.'
			},
			changes: ['− pond', '+ rope shaken at one end', '+ red ribbon on the rope', '+ time slider'],
			metrics: ropeAt(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 2, step: 0.25, value: 0 }]
			},
			scene: ropeAt(0).scene,
			live: (v) => ropeAt(Number(v.t))
		},
		{
			short: 'Bit by bit',
			chapter: 'derive',
			title: 'Each bit copies its neighbour',
			body: [
				'Think of the rope as a chain of beads. When your hand flicks the first bead up, it pulls on the next one, which pulls on the next. Each bead <b>copies its neighbour, a moment later</b>.',
				'So the bump moves along, 0.75 m every second, while each bead only goes up and back down. The red bead was still, then moving, then still again: the bump gave it energy and passed that energy on.',
				'The energy came from your hand. A <b>wave</b> is a disturbance that travels, carrying energy from place to place without carrying the stuff along.'
			],
			callout: {
				kind: 'concept',
				text: 'A single bump is called a pulse. A wave made of many bumps, one after another, is a train of pulses.'
			},
			changes: [
				'− rope and slider',
				'+ three snapshots of a bead rope with one pulse',
				'+ red bead at 1.5 m',
				'+ energy arrow'
			],
			metrics: { wave: '1.5 m', along: '0 m', wiggle: 'up and back down' },
			scene: { entities: snapshots() }
		},
		{
			short: 'Two ways to wiggle',
			chapter: 'explore',
			title: 'Transverse and longitudinal waves',
			body: [
				'There are two ways to wiggle. Shake a rope up and down and each bit moves <b>across</b> the way the wave travels. That is a <b>transverse</b> wave.',
				'Push and pull the end of a slinky and each coil moves <b>back and forth along</b> the way the wave travels. The coils bunch up and spread out. That is a <b>longitudinal</b> wave.'
			],
			callout: {
				kind: 'tip',
				text: 'Sound is a longitudinal wave: air particles bunch up and spread out as it passes. You will meet it soon.'
			},
			changes: ['− snapshots', '+ switch: rope or slinky', '+ direction of travel'],
			metrics: kinds('rope').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Wave',
				value: 'rope',
				options: [
					{ value: 'rope', label: 'Rope: up and down' },
					{ value: 'slinky', label: 'Slinky: push and pull' }
				]
			},
			scene: kinds('rope').scene,
			live: (v) => kinds(String(v.kind) === 'slinky' ? 'slinky' : 'rope')
		},
		{
			short: 'Parts of a wave',
			chapter: 'insight',
			title: 'Crest, trough and amplitude',
			body: [
				'The highest points of a wave are <b>crests</b> and the lowest points are <b>troughs</b>. The rest position is where the rope lies when there is no wave.',
				'The <b>amplitude</b> is how far the rope moves away from its rest position: from the rest line up to a crest. For this rope it is 20 cm. A wave with a bigger amplitude carries more energy. That is why a big sea wave can knock you over and a ripple can’t.'
			],
			callout: {
				kind: 'warn',
				text: 'Amplitude is not the height from trough to crest. That is twice the amplitude: here 40 cm, not 20 cm.'
			},
			changes: ['− slinky', '+ labels: crest, trough, rest position', '+ amplitude arrow'],
			metrics: { wave: '0 m', along: '0 m', wiggle: '20 cm each way' },
			scene: { entities: parts() }
		},
		{
			short: 'Waves everywhere',
			chapter: 'insight',
			title: 'Sound, light and earthquakes are waves too',
			body: [
				'You meet waves all day. Sound is a wave in the air. An earthquake is a wave in the rock: the ground shakes, but your town doesn’t move to the next one.',
				'Light is a wave too, and it is special: it needs no stuff to wiggle. Sunlight crosses about 150 million km of empty space to warm you. Every one of these waves carries <b>energy</b>, not stuff.'
			],
			changes: ['− rope', '+ table of waves'],
			metrics: { wave: '150 million km (sunlight)', along: '0 m', wiggle: 'depends on the wave' },
			scene: {
				entities: {
					waves: table(
						60,
						80,
						[
							['Wave', 'What wiggles', 'Carries energy to'],
							['Pond ripple', 'the water surface', 'the bank'],
							['Sound', 'the air', 'your ear'],
							['Earthquake', 'the rock', 'towns far away'],
							['Light', 'no stuff at all', 'your eye']
						],
						{ colW: [190, 250, 240], rowH: 52, header: true, size: 18 }
					),
					all: text(400, 385, 'All of them carry energy. None of them carries the stuff along.', {
						size: 18
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>wave</b> is a disturbance that travels, carrying <b>energy</b> from place to place.</li><li>The water, rope or air only wiggles in place: a floating ball bobs and stays put.</li><li>Each bit copies its neighbour a moment later. That is how the wave moves on.</li><li><b>Transverse:</b> bits move across the way the wave travels. <b>Longitudinal:</b> back and forth along it.</li><li><b>Amplitude</b> is from the rest position to a crest. A bigger amplitude carries more energy.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how far apart are the crests, how often do they come, and how fast does a wave go?'
			},
			changes: ['− table', '+ the rope and the rule'],
			metrics: { wave: '1 m every second', along: '0 m', wiggle: '20 cm each way' },
			scene: {
				entities: {
					travel,
					...rope(0),
					...ribbon(0),
					wig: kinds('rope').scene.entities.wig!,
					name: text(400, 360, 'Waves carry energy, not stuff.', { size: 26 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A Mexican wave goes round a cricket stadium: each fan stands up and sits down. What travels round the stadium?',
			choices: [
				{ text: 'the fans' },
				{ text: 'the pattern of standing up', correct: true },
				{ text: 'the seats' },
				{ text: 'nothing at all' }
			],
			explain:
				'Each fan stays in place. Only the disturbance moves on, like water bobbing as a ripple passes.'
		},
		{
			kind: 'choice',
			question: 'You shake one end of a rope up and down, and a wave runs along it. This wave is…',
			choices: [
				{ text: 'longitudinal, because the rope moves along' },
				{ text: 'transverse, because the rope moves across the way the wave goes', correct: true },
				{ text: 'not a wave' },
				{ text: 'longitudinal, because it carries energy' }
			],
			explain: 'The rope moves up and down while the wave travels along it: across, so transverse.'
		},
		{
			kind: 'number',
			question:
				'A wave’s crests are 30 cm above the rest position and its troughs 30 cm below. What is its amplitude, in cm?',
			answer: 30,
			unit: 'cm',
			explain: 'Amplitude is measured from the rest position to a crest, not crest to trough.'
		}
	]
};

export default lesson;
