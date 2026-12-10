import type { Entity, Tone } from '@dfs/engine';
import { counter, numberLine, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/01-what-is-a-force.md
 * No physics kit yet: the football is a counter, ghosts are counters with
 * alpha 0.3, a force is a thick `segment` with an arrow head whose tail sits
 * on the object, and the boot, glove, hands, box and magnet are polygons.
 * The ball keeps the id `b0` from step 1 to step 3, and the box scene keeps
 * its ids (`box`, `f0`, `f0L`) from step 4 to the recap.
 *
 * Numbers: 100 g apple → 0.98 N (about 1 N); 430 g football → 4.21 N (4.2 N).
 * Arrow scale: 4 units per newton for the box, 15 units per newton in the throw.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const BALL_KG = 0.43;
/** Earth's pull on the football: "4.2". */
const BALL_PULL = (BALL_KG * G).toFixed(1);

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

/** Oval as a closed polygon. */
function oval(cx: number, cy: number, rx: number, ry: number, tone: Tone, fill: number) {
	const pts: number[] = [];
	for (let i = 0; i < 32; i++) {
		const a = (i / 32) * 2 * Math.PI;
		pts.push(
			Number((cx + rx * Math.cos(a)).toFixed(1)),
			Number((cy + ry * Math.sin(a)).toFixed(1))
		);
	}
	return polygon(pts, { tone, fill, width: 2 });
}

const ghost = (x: number, y: number, r: number) => counter(x, y, { r, tone: 'given', alpha: 0.3 });
const ball = (x: number, y: number, r: number) => counter(x, y, { r, tone: 'given' });

// ── Step 1: four things that happen to a football ──────────────────────────
const VX = [115, 305, 495, 685];
const VY = 210;
const R1 = 24;
const VIGNETTES: [name: string, change: string][] = [
	['Kick', 'still → moving'],
	['Catch', 'moving → still'],
	['Header', 'changes direction'],
	['Squeeze', 'round → squashed']
];

function fourPictures(): Entities {
	const [k, c, h, s] = VX as [number, number, number, number];
	const out: Entities = {
		// kick
		kLine: segment(k - 45, VY, k + 45, VY, { width: 2, dashed: true, tone: 'muted' }),
		kGhost: ghost(k - 45, VY, R1),
		b0: ball(k + 45, VY, R1),
		// catch
		cLine: segment(c - 50, VY, c + 15, VY, { width: 2, dashed: true, tone: 'muted' }),
		cGhost: ghost(c - 50, VY, R1),
		b1: ball(c + 15, VY, R1),
		glove: rect(c + 42, VY - 25, 14, 50, { tone: 'teal', fill: 0.5, width: 2 }),
		// header
		hLine: segment(h - 50, VY + 44, h, VY, { width: 2, dashed: true, tone: 'muted' }),
		hOut: segment(h - 12, VY - 14, h - 55, VY - 60, {
			width: 2,
			dashed: true,
			arrow: 'end',
			tone: 'muted'
		}),
		hGhost: ghost(h - 50, VY + 44, R1),
		b2: ball(h, VY, R1),
		head: counter(h + 38, VY + 26, { r: 24, style: 'person', tone: 'blue' }),
		// squeeze
		squash: oval(s, VY, 34, 18, 'given', 0.6),
		handL: rect(s - 48, VY - 20, 12, 40, { tone: 'teal', fill: 0.5, width: 2 }),
		handR: rect(s + 36, VY - 20, 12, 40, { tone: 'teal', fill: 0.5, width: 2 }),
		q: text(400, 70, 'What is the same in all four?', { size: 24, tone: 'unknown' })
	};
	VIGNETTES.forEach(([name, change], i) => {
		out[`vn${i}`] = text(VX[i]!, 300, name, { size: 20 });
		out[`vc${i}`] = text(VX[i]!, 328, change, { size: 16, tone: 'muted', bold: false });
	});
	return out;
}

// ── Step 2: the boot pushes the ball ───────────────────────────────────────
const kick = (): Entities => ({
	grass: segment(60, 285, 740, 285, { width: 3, tone: 'teal' }),
	boot: polygon([235, 110, 282, 110, 282, 200, 316, 210, 322, 240, 316, 262, 235, 262], {
		tone: 'blue',
		fill: 0.4,
		width: 2
	}),
	b0: ball(360, 240, 40),
	f0: force(360, 240, 520, 240),
	f0L: text(532, 240, 'push from the foot', { size: 18, anchor: 'start', tone: 'accent' }),
	bootL: text(285, 320, 'foot: does the pushing', { size: 16, anchor: 'end', tone: 'muted' }),
	ballL: text(335, 320, 'ball: is pushed', { size: 16, anchor: 'start', tone: 'muted' })
});

// ── Step 3: what forces do ──────────────────────────────────────────────────
type CaseKey = 'kick' | 'catch' | 'head' | 'squeeze';
const Y3 = 230;
const R3 = 18;
const CASES: Record<CaseKey, { dir: string; by: string }> = {
	kick: { dir: 'right →', by: 'foot' },
	catch: { dir: 'left ←', by: 'glove' },
	head: { dir: 'up ↑', by: 'head' },
	squeeze: { dir: 'inwards', by: 'hands' }
};

function whatForcesDo(key: CaseKey) {
	const note = text(400, 400, 'faint balls: where it was every 0.1 s', {
		size: 15,
		tone: 'muted',
		bold: false
	});
	let e: Entities;
	if (key === 'kick') {
		e = {
			g0: ghost(200, Y3, R3),
			g1: ghost(236, Y3, R3),
			g2: ghost(288, Y3, R3),
			g3: ghost(356, Y3, R3),
			b0: ball(440, Y3, R3),
			f0: force(440, Y3, 560, Y3),
			f0L: text(572, Y3, 'push from the foot', { size: 17, anchor: 'start', tone: 'accent' }),
			note
		};
	} else if (key === 'catch') {
		e = {
			g0: ghost(150, Y3, R3),
			g1: ghost(270, Y3, R3),
			g2: ghost(360, Y3, R3),
			g3: ghost(420, Y3, R3),
			b0: ball(460, Y3, R3),
			glove: rect(482, Y3 - 25, 14, 50, { tone: 'teal', fill: 0.5, width: 2 }),
			f0: force(460, Y3, 340, Y3),
			f0L: text(400, Y3 - 34, 'push from the glove', { size: 17, tone: 'accent' }),
			note
		};
	} else if (key === 'head') {
		e = {
			g0: ghost(180, 300, R3),
			g1: ghost(260, 300, R3),
			g2: ghost(340, 295, R3),
			g3: ghost(415, 278, R3),
			b0: ball(485, 250, R3),
			head: counter(500, 312, { r: 30, style: 'person', tone: 'blue' }),
			f0: force(485, 250, 485, 150),
			f0L: text(497, 160, 'push from a head', { size: 17, anchor: 'start', tone: 'accent' }),
			note
		};
	} else {
		e = {
			squash: oval(400, Y3, 80, 40, 'given', 0.5),
			handL: rect(306, Y3 - 35, 12, 70, { tone: 'teal', fill: 0.5, width: 2 }),
			handR: rect(482, Y3 - 35, 12, 70, { tone: 'teal', fill: 0.5, width: 2 }),
			f0: force(320, Y3, 380, Y3),
			f1: force(480, Y3, 420, Y3),
			f0L: text(400, Y3 - 66, 'push from each hand', { size: 17, tone: 'accent' })
		};
	}
	return {
		scene: { entities: e },
		metrics: { size: '?', dir: CASES[key].dir, by: CASES[key].by, on: 'ball' }
	};
}

// ── Steps 4, 5 and the recap: the box of books ─────────────────────────────
const BOX_X = 300; // centre
const BOX_Y = 280;
const PER_N = 4; // scene units per newton
const scaleLabels: Record<string, string> = {};
for (let v = -40; v <= 40; v += 20) scaleLabels[String(v)] = v < 0 ? `−${-v} N` : `${v} N`;

const RULES = ['1. Tail on the object', '2. Points the way it acts', '3. Length shows the size'];

/** The box with your push of `F` newtons (+ = to the right) and a panel of `lines`. */
function boxScene(F: number, lines = RULES, title = 'A force arrow') {
	const e: Entities = {
		floor: segment(40, 330, 760, 330, { width: 4, tone: 'muted' }),
		box: rect(BOX_X - 50, 230, 100, 100, { tone: 'given', fill: 0.35, width: 2 }),
		books: text(BOX_X, 252, 'books', { size: 15, tone: 'muted', bold: false }),
		scale: numberLine({
			x: 100,
			y: 385,
			width: 400,
			min: -50,
			max: 50,
			step: 10,
			labelEvery: 0,
			labels: scaleLabels
		}),
		scaleL: text(84, 385, 'scale', { size: 15, anchor: 'end', tone: 'muted', bold: false }),
		rules: panel(475, 60, 300, lines, { title, size: 17 })
	};
	if (F > 0) e.youL = counter(212, 290, { r: 40, style: 'person', tone: 'accent' });
	if (F < 0) e.youR = counter(388, 290, { r: 40, style: 'person', tone: 'accent' });
	if (F !== 0) {
		e.f0 = force(BOX_X, BOX_Y, BOX_X + F * PER_N, BOX_Y);
		e.f0L = text(BOX_X, 200, `${Math.abs(F)} N to the ${F > 0 ? 'right' : 'left'}`, {
			size: 18,
			tone: 'accent'
		});
	} else e.f0L = text(BOX_X, 200, 'no push, no arrow', { size: 18, tone: 'muted' });
	return {
		scene: { entities: e },
		metrics: {
			size: `${Math.abs(F)} N`,
			dir: F > 0 ? 'right →' : F < 0 ? 'left ←' : '—',
			by: F === 0 ? '—' : 'you',
			on: 'box'
		}
	};
}

// ── Step 6: a football thrown to a friend ───────────────────────────────────
const pathY = (x: number) => 345 - 235 * (1 - ((x - 400) / 300) ** 2);
const THROW_X = [220, 400, 580];
const PULL_LEN = Number(BALL_PULL) * 15; // 15 units per newton: 63 units

function thrown(revealed: boolean) {
	const pts: number[] = [];
	for (let x = 100; x <= 700; x += 20) pts.push(x, Number(pathY(x).toFixed(1)));
	const e: Entities = {
		ground: segment(40, 400, 760, 400, { width: 3, tone: 'teal' }),
		youL: counter(70, 364, { r: 36, style: 'person', tone: 'accent' }),
		friend: counter(730, 364, { r: 36, style: 'person', tone: 'teal' }),
		path: polygon(pts, { open: true, dashed: true, tone: 'muted', width: 2 })
	};
	THROW_X.forEach((x, i) => {
		e[`ball${i}`] = ball(x, pathY(x), 16);
		if (revealed) e[`w${i}`] = force(x, pathY(x), x, pathY(x) + PULL_LEN, 'result');
	});
	if (revealed)
		e.wL = text(400, pathY(400) + PULL_LEN + 20, `Earth’s pull, ${BALL_PULL} N`, {
			size: 17,
			tone: 'result'
		});
	else e.q = text(400, 50, 'Which forces act on it?', { size: 22, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: revealed
			? { size: `${BALL_PULL} N`, dir: 'down ↓', by: 'Earth', on: 'ball' }
			: { size: '?', dir: '?', by: '?', on: 'ball' }
	};
}

// ── Step 7: contact and non-contact ─────────────────────────────────────────
const magnet = () =>
	polygon(
		[
			560, 335, 500, 335, 480, 355, 480, 385, 500, 405, 560, 405, 560, 388, 506, 388, 498, 380, 498,
			360, 506, 352, 560, 352
		],
		{ tone: 'error', fill: 0.5, width: 2 }
	);

const lesson: LessonInput = {
	id: 'what-is-a-force',
	title: 'Pushes and pulls: drawing forces as arrows',
	summary:
		'A kick, a catch and a squeeze have one thing in common. Learn to spot it, measure it in newtons and draw it as an arrow.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-is-physics'],
	metrics: [
		{ key: 'size', label: 'Size' },
		{ key: 'dir', label: 'Direction' },
		{ key: 'by', label: 'By' },
		{ key: 'on', label: 'On' }
	],
	goals: [
		{ text: 'Say what a force is: a push or a pull by one object on another', step: 2 },
		{ text: 'Name what a force can do: start, stop, turn or squash something', step: 3 },
		{ text: 'Draw a force as an arrow with the right place, direction and length', step: 5 },
		{ text: 'Tell contact forces from non-contact forces', step: 7 }
	],
	steps: [
		{
			short: 'One word for all four',
			chapter: 'problem',
			title: 'What do a kick, a catch and a squeeze share?',
			body: [
				'A football can be kicked, caught, headed or squeezed. Each time, something different happens to it: it starts moving, stops, turns, or changes shape.',
				'Four different results. But <b>one thing is the same</b> in all four. What is it?'
			],
			changes: ['+ four things that happen to a football', '+ the question'],
			metrics: { size: '?', dir: '?', by: '?', on: '?' },
			scene: { entities: fourPictures() }
		},
		{
			short: 'Push or pull',
			chapter: 'insight',
			title: 'A force is a push or a pull',
			body: [
				'In every picture, something <b>pushes or pulls</b> on the ball: a foot, a glove, a head, two hands. A push or a pull is called a <b>force</b>.',
				'A force always involves two objects: one that does the pushing or pulling, and one that is pushed or pulled. Here the foot pushes the ball.'
			],
			callout: {
				kind: 'concept',
				text: 'Forces are measured in newtons (N), named after Isaac Newton. Holding up a 100 g apple takes a force of about 1 N.'
			},
			changes: [
				'− the other three pictures',
				'+ boot pushing the ball',
				'+ force arrow on the ball'
			],
			metrics: { size: '?', dir: 'right →', by: 'foot', on: 'ball' },
			scene: { entities: kick() }
		},
		{
			short: 'What forces do',
			chapter: 'explore',
			title: 'A force can change motion or shape',
			body: [
				'Switch between the four. Each force does one of these things: it <b>starts</b> something moving, <b>stops</b> it, <b>changes its direction</b>, or <b>changes its shape</b>.',
				'Look at the gaps between the faint balls. Wider gaps mean faster. During the kick the gaps grow; during the catch they shrink.'
			],
			callout: {
				kind: 'tip',
				text: 'Speeding up, slowing down and turning are all changes in motion. Each one needs a force.'
			},
			changes: ['− boot', '+ ghost balls every 0.1 s', '+ four cases to switch between'],
			metrics: whatForcesDo('kick').metrics,
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Force',
				value: 'kick',
				options: [
					{ value: 'kick', label: 'Kick' },
					{ value: 'catch', label: 'Catch' },
					{ value: 'head', label: 'Header' },
					{ value: 'squeeze', label: 'Squeeze' }
				]
			},
			scene: whatForcesDo('kick').scene,
			live: (v) => {
				const k = String(v.case);
				return whatForcesDo(k === 'catch' || k === 'head' || k === 'squeeze' ? k : 'kick');
			}
		},
		{
			short: 'Draw it as an arrow',
			chapter: 'derive',
			title: 'Three things every force arrow shows',
			body: [
				'You push a box of books to the right with a force of 30 N. On paper, that force is drawn as an <b>arrow</b>.',
				'The arrow starts <b>on the box</b>, because the box is the object being pushed. It <b>points</b> the way of the push. Its <b>length</b> shows the size: every 10 N gets the same length, so 30 N is three of those lengths. Read it off the scale.',
				'Why an arrow? A force has a size and a direction. An arrow is a picture that shows both at once.'
			],
			changes: [
				'− ball',
				'+ box, floor and you',
				'+ 30 N arrow with a force scale',
				'+ the three rules'
			],
			metrics: boxScene(30).metrics,
			scene: boxScene(30).scene
		},
		{
			short: 'Push harder',
			chapter: 'explore',
			title: 'A bigger force, a longer arrow',
			body: [
				'Drag the slider to change your push. A bigger force gets a longer arrow: twice the force, twice the length.',
				'Slide below zero and you push from the other side. The arrow flips to point left. The <b>direction</b> is part of the force: 20 N to the left and 20 N to the right are different forces.'
			],
			changes: ['+ slider for your push', '~ arrow length follows the slider'],
			metrics: boxScene(30).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'push',
						label: 'Your push (N), + is to the right',
						min: -50,
						max: 50,
						step: 5,
						value: 30
					}
				]
			},
			scene: boxScene(30).scene,
			live: (v) => boxScene(Number(v.push))
		},
		{
			short: 'Thrown through the air',
			chapter: 'predict',
			title: 'Which forces act on a ball in the air?',
			body: [
				'You throw a football to a friend. It flies up in a curve and comes down again. While it is in the air, after it has left your hand, which forces act on it? (Ignore the air: its push on a football is small.)'
			],
			revealBody: [
				`Only <b>Earth’s pull</b>, called <b>gravity</b>. It points straight down the whole time: on the way up, at the top, and on the way down. A 430 g football is pulled down with about ${BALL_PULL} N.`,
				'Your hand’s push stopped the moment the ball left it. The ball keeps moving with no force pushing it along. Why that happens is a later lesson.'
			],
			callout: {
				kind: 'warn',
				text: 'A moving object does not carry a force inside it. A force is something one object does to another, and it lasts only while they act on each other.'
			},
			changes: [
				'− box and scale',
				'+ thrown football at three points of its path',
				'~ (after you answer) + a down arrow on each ball'
			],
			metrics: thrown(false).metrics,
			predict: {
				question: 'While the ball is in the air, the forces on it are…',
				choices: [
					{
						text: 'the force of your throw, carrying it forward',
						hint: 'A force needs two objects acting on each other. Once the ball leaves your hand, your hand can’t push it any more.'
					},
					{
						text: 'the force of your throw, plus Earth’s pull',
						hint: 'Earth’s pull is right, but your hand stopped pushing the moment the ball left it.'
					},
					{ text: 'only Earth’s pull, downwards', correct: true },
					{
						text: 'none: nothing is touching it',
						hint: 'With no force at all, it would fly on in a straight line and never come down. Something pulls it without touching it.'
					}
				]
			},
			scene: thrown(false).scene,
			live: ({ revealed }) => thrown(revealed === true)
		},
		{
			short: 'Touching or not',
			chapter: 'insight',
			title: 'Contact forces and non-contact forces',
			body: [
				'Some forces need touching: a kick, a push, a pull on a rope. These are <b>contact forces</b>.',
				'Others reach across a gap. Earth pulls the ball without touching it, and a magnet pulls a pin through the air. These are <b>non-contact forces</b>. Both kinds are drawn the same way, as arrows on the object they act on.'
			],
			callout: {
				kind: 'insight',
				text: 'Earth’s pull on you is your weight. Gravity reaches all the way to the Moon, and keeps it going round Earth.'
			},
			changes: ['− the throw', '+ contact and non-contact lists', '+ a push and a magnet’s pull'],
			metrics: thrown(true).metrics,
			scene: {
				entities: {
					contact: panel(
						40,
						80,
						340,
						['a kick', 'a push on a box', 'a pull on a rope', 'grip of a shoe on the floor'],
						{ title: 'Contact: touching', size: 17 }
					),
					distant: panel(
						420,
						80,
						340,
						['Earth’s pull (gravity)', 'a magnet pulling a pin', 'a rubbed balloon pulling hair'],
						{ title: 'Non-contact: at a distance', size: 17 }
					),
					youL: counter(110, 370, { r: 30, style: 'person', tone: 'accent' }),
					box: rect(135, 340, 60, 60, { tone: 'given', fill: 0.35, width: 2 }),
					f0: force(165, 370, 265, 370),
					f0L: text(234, 350, 'push', { size: 16, tone: 'accent' }),
					magnet: magnet(),
					pin: counter(680, 370, { r: 16, style: 'pin' }),
					f1: force(680, 370, 590, 370),
					f1L: text(635, 350, 'pull', { size: 16, tone: 'accent' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>force</b> is a push or a pull by one object on another.</li><li>A force can start or stop motion, change its direction, or change an object’s shape.</li><li>Forces are measured in <b>newtons (N)</b>.</li><li>Draw a force as an <b>arrow</b>: tail on the object, pointing the way of the force, length showing the size.</li><li>Contact forces need touching. Non-contact forces, like gravity and magnetism, act across a gap.</li><li>A moving object does not carry a force with it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: two people push the same box from opposite sides. What happens when forces meet?'
			},
			changes: ['− the lists', '+ box with its 30 N arrow', '+ recap card'],
			metrics: boxScene(30).metrics,
			scene: boxScene(
				30,
				[
					'Force = a push or a pull',
					'Measured in newtons (N)',
					'Arrow: tail on the object',
					'Length shows the size'
				],
				'Rules'
			).scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is a non-contact force?',
			choices: [
				{ text: 'friction on a sliding book' },
				{ text: 'a hand pushing a door' },
				{ text: 'a magnet pulling a pin across a gap', correct: true },
				{ text: 'a rope pulling a cart' }
			],
			explain: 'A magnet can pull across a gap without touching. The others all need touching.'
		},
		{
			kind: 'choice',
			question: 'You squeeze a sponge and it gets flatter. This shows that a force can…',
			choices: [
				{ text: 'change an object’s shape', correct: true },
				{ text: 'only start things moving' },
				{ text: 'make an object lighter' },
				{ text: 'never act on soft things' }
			],
			explain: 'Forces can start, stop or turn things, and they can also squash or stretch them.'
		},
		{
			kind: 'choice',
			question: 'A 20 N push is drawn as a 2 cm arrow. To the same scale, a 40 N push is drawn as…',
			choices: [
				{ text: 'a 2 cm arrow' },
				{ text: 'a 4 cm arrow', correct: true },
				{ text: 'a 1 cm arrow' },
				{ text: 'a 40 cm arrow' }
			],
			explain: 'The arrow’s length shows the size of the force: twice the force, twice the length.'
		}
	]
};

export default lesson;
