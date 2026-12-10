import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/02-balanced-forces.md
 * No physics kit yet: people are `person` counters, the rope, ice and ground
 * are segments, the flag, box, book and table are polygons, and a force is a
 * thick `segment` with an arrow head whose tail sits on the object.
 * The tug of war keeps its ids in steps 1 and 4; the box scene keeps its ids
 * (`box`, `f1`, `f2`, `res`) from step 2 to the recap, and the 10 N resultant
 * (`res`) slides down into the tip-to-tail rows in step 3.
 *
 * Numbers: 300 N each way → 0 N. Box: +40 + (−30) = +10 N; same way +70 N.
 * Slider: resultant = R − 300 N for R = 0…500 N. Book 0.5 kg × 9.8 = 4.9 N.
 * Arrow scales: rope 0.4 units/N, box 4 units/N, book 10 units/N.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
/** Weight of the 500 g book: "4.9". */
const BOOK_W = (0.5 * G).toFixed(1);

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

/** "30 N →", "20 N ←" or "0 N" for a signed force (+ = right). */
const signed = (F: number) => (F > 0 ? `${F} N →` : F < 0 ? `${-F} N ←` : '0 N');
const moves = (F: number) =>
	F > 0 ? 'starts moving →' : F < 0 ? 'starts moving ←' : 'stays still';

// ── Steps 1 and 4: tug of war ───────────────────────────────────────────────
const ROPE_Y = 262;
const ROPE_PER_N = 0.4;
const LEFT_PULL = 300;

function tugOfWar(right: number, withResultant: boolean) {
	const e: Entities = {
		ground: segment(30, 300, 770, 300, { width: 3, tone: 'teal' }),
		rope: segment(180, ROPE_Y, 620, ROPE_Y, { width: 3, tone: 'muted' }),
		flag: polygon([400, ROPE_Y, 390, ROPE_Y + 30, 410, ROPE_Y + 30], {
			tone: 'error',
			fill: 0.6,
			width: 2
		}),
		fL: force(400, ROPE_Y, 400 - LEFT_PULL * ROPE_PER_N, ROPE_Y),
		fLL: text(340, ROPE_Y - 24, `${LEFT_PULL} N`, { size: 17, tone: 'accent' })
	};
	[60, 110, 160].forEach((x, i) => {
		e[`tl${i}`] = counter(x, 270, { r: 30, style: 'person', tone: 'blue' });
	});
	[640, 690, 740].forEach((x, i) => {
		e[`tr${i}`] = counter(x, 270, { r: 30, style: 'person', tone: 'teal' });
	});
	if (right > 0) {
		e.fR = force(400, ROPE_Y, 400 + right * ROPE_PER_N, ROPE_Y, 'blue');
		e.fRL = text(400 + right * ROPE_PER_N * 0.5, ROPE_Y - 24, `${right} N`, {
			size: 17,
			tone: 'blue'
		});
	} else e.fRL = text(430, ROPE_Y - 24, '0 N', { size: 17, tone: 'blue' });

	const net = right - LEFT_PULL;
	if (withResultant) {
		if (net !== 0) {
			e.res = force(400, 350, 400 + net * ROPE_PER_N, 350, 'result');
			e.resL = text(400, 378, `resultant ${signed(net)}`, { size: 17, tone: 'result' });
		} else e.resL = text(400, 350, 'resultant 0 N', { size: 17, tone: 'result' });
		e.effect = text(
			400,
			415,
			net === 0
				? 'balanced: the flag stays still'
				: `unbalanced: the rope starts moving ${net > 0 ? 'right' : 'left'}`,
			{ size: 18, tone: net === 0 ? 'result' : 'accent' }
		);
	}
	return {
		scene: { entities: e },
		metrics: {
			f1: signed(-LEFT_PULL),
			f2: signed(right),
			net: withResultant ? signed(net) : '?',
			motion: moves(net)
		}
	};
}

// ── Steps 2, 3 and the recap: two pushes on a box on ice ────────────────────
const BOX_X = 300; // centre
const ARROW_Y = 245; // above the people's heads, still on the box
const BOX_PER_N = 4;

function boxOnIce(stage: 'ask' | 'revealed' | 'added') {
	const e: Entities = {
		ice: segment(60, 330, 500, 330, { width: 4, tone: 'teal' }),
		iceL: text(62, 352, 'ice', { size: 15, anchor: 'start', tone: 'muted', bold: false }),
		box: rect(BOX_X - 50, 230, 100, 100, { tone: 'given', fill: 0.35, width: 2 }),
		boxT: text(BOX_X, 305, 'box', { size: 15, tone: 'muted', bold: false }),
		riya: counter(195, 296, { r: 34, style: 'person', tone: 'accent' }),
		arjun: counter(405, 296, { r: 34, style: 'person', tone: 'blue' }),
		riyaL: text(195, 352, 'Riya', { size: 15, tone: 'muted', bold: false }),
		arjunL: text(405, 352, 'Arjun', { size: 15, tone: 'muted', bold: false }),
		f1: force(BOX_X, ARROW_Y, BOX_X + 40 * BOX_PER_N, ARROW_Y),
		f1L: text(420, ARROW_Y - 23, '40 N', { size: 17, tone: 'accent' }),
		f2: force(BOX_X, ARROW_Y, BOX_X - 30 * BOX_PER_N, ARROW_Y, 'blue'),
		f2L: text(200, ARROW_Y - 23, '30 N', { size: 17, tone: 'blue' })
	};
	if (stage === 'ask') e.q = text(400, 70, 'What does the box do?', { size: 22, tone: 'unknown' });
	if (stage === 'revealed') {
		e.res = force(BOX_X, 395, BOX_X + 10 * BOX_PER_N, 395, 'result');
		e.resL = text(355, 395, 'resultant: 10 N to the right', {
			size: 17,
			anchor: 'start',
			tone: 'result'
		});
	}
	if (stage === 'added') {
		// Tip to tail: +40 N, then −30 N back, then the resultant.
		e.t1 = force(180, 375, 340, 375);
		e.t1L = text(170, 375, '+40 N', { size: 16, anchor: 'end', tone: 'accent' });
		e.t2 = force(340, 397, 220, 397, 'blue');
		e.t2L = text(350, 397, '−30 N', { size: 16, anchor: 'start', tone: 'blue' });
		e.res = force(180, 419, 220, 419, 'result');
		e.resL = text(230, 419, '= +10 N', { size: 16, anchor: 'start', tone: 'result' });
	}
	return e;
}

const BOX_ASKED = { f1: '40 N →', f2: '30 N ←', net: '?', motion: '?' };
const BOX_SOLVED = { f1: '40 N →', f2: '30 N ←', net: '10 N →', motion: 'starts moving →' };

// ── Step 5: balanced and unbalanced ─────────────────────────────────────────
const SMALL_PER_N = 3;

function smallBox(id: string, cx: number, left: number, right: number): Entities {
	const net = right - left;
	return {
		[`${id}Box`]: rect(cx - 30, 320, 60, 60, { tone: 'given', fill: 0.35, width: 2 }),
		[`${id}L`]: force(cx, 335, cx - left * SMALL_PER_N, 335, 'blue'),
		[`${id}LL`]: text(cx - left * SMALL_PER_N * 0.6 - 12, 310, `${left} N`, {
			size: 15,
			tone: 'blue'
		}),
		[`${id}R`]: force(cx, 335, cx + right * SMALL_PER_N, 335),
		[`${id}RL`]: text(cx + right * SMALL_PER_N * 0.6 + 12, 310, `${right} N`, {
			size: 15,
			tone: 'accent'
		}),
		[`${id}Net`]: text(cx, 405, `resultant ${signed(net)}`, { size: 17, tone: 'result' })
	};
}

// ── Step 6: a book on a table ───────────────────────────────────────────────
const BOOK_PER_N = 10;

function bookOnTable(revealed: boolean) {
	const len = Number(BOOK_W) * BOOK_PER_N; // 49 units
	const e: Entities = {
		top: rect(230, 300, 340, 12, { tone: 'muted', fill: 0.4, width: 2 }),
		legL: rect(250, 312, 12, 108, { tone: 'muted', fill: 0.4, width: 2 }),
		legR: rect(538, 312, 12, 108, { tone: 'muted', fill: 0.4, width: 2 }),
		book: rect(350, 270, 100, 30, { tone: 'blue', fill: 0.45, width: 2 }),
		bookL: text(340, 285, '500 g book', { size: 15, anchor: 'end', tone: 'muted', bold: false })
	};
	if (revealed) {
		e.w = force(400, 285, 400, 285 + len);
		e.wL = text(412, 340, `weight ${BOOK_W} N`, { size: 16, anchor: 'start', tone: 'accent' });
		e.up = force(400, 285, 400, 285 - len, 'result');
		e.upL = text(412, 240, `push of the table ${BOOK_W} N`, {
			size: 16,
			anchor: 'start',
			tone: 'result'
		});
	} else e.q = text(400, 70, 'Which forces act on the still book?', { size: 22, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: revealed
			? { f1: `${BOOK_W} N ↓`, f2: `${BOOK_W} N ↑`, net: '0 N', motion: 'stays still' }
			: { f1: '?', f2: '?', net: '?', motion: 'stays still' }
	};
}

const lesson: LessonInput = {
	id: 'balanced-forces',
	title: 'Balanced and unbalanced forces',
	summary:
		'Two teams pull a rope as hard as they can, and nothing moves. Find out how forces add up, and when they cancel out.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-is-a-force'],
	metrics: [
		{ key: 'f1', label: 'First force' },
		{ key: 'f2', label: 'Second force' },
		{ key: 'net', label: 'Resultant' },
		{ key: 'motion', label: 'What it does' }
	],
	goals: [
		{
			text: 'Add two forces along a line, using + for one direction and − for the other',
			step: 3
		},
		{ text: 'Find the resultant force and say which way it points', step: 4 },
		{
			text: 'Tell balanced forces from unbalanced forces, and what each does to an object',
			step: 5
		},
		{ text: 'Spot balanced forces on an object that is standing still', step: 6 }
	],
	steps: [
		{
			short: 'Tug of war',
			chapter: 'problem',
			title: 'Two teams pull hard. Why doesn’t the rope move?',
			body: [
				'Two teams play tug of war. The left team pulls the rope with a force of 300 N. The right team pulls with 300 N too.',
				'Both teams pull as hard as they can, yet the flag in the middle stays exactly where it is. <b>Two big forces, and nothing happens.</b> Where did the forces go?'
			],
			changes: ['+ two teams and a rope', '+ a 300 N arrow each way'],
			metrics: tugOfWar(300, false).metrics,
			scene: {
				entities: {
					...tugOfWar(300, false).scene.entities,
					q: text(400, 70, 'Both teams pull hard. Why doesn’t the flag move?', {
						size: 22,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Two pushes on a box',
			chapter: 'predict',
			title: 'One box, two pushes. What happens?',
			body: [
				'A box sits still on smooth ice, so the ice’s grip is too small to matter. Riya pushes it to the right with 40 N. At the same moment, Arjun pushes it to the left with 30 N.',
				'What does the box do?'
			],
			revealBody: [
				'The box starts to move to the right, exactly as if <b>one push of 10 N</b> to the right acted on it. Arjun’s 30 N cancels 30 N of Riya’s 40 N, and 10 N is left over.'
			],
			changes: [
				'− the tug of war',
				'+ box on ice, pushed from both sides',
				'~ (after you answer) + one 10 N arrow'
			],
			metrics: BOX_ASKED,
			predict: {
				question: 'Riya pushes 40 N to the right, Arjun pushes 30 N to the left. The box…',
				choices: [
					{
						text: 'stays still: the two pushes fight and cancel out',
						hint: 'They would cancel only if they were the same size. 40 N is more than 30 N.'
					},
					{
						text: 'moves right, as if pushed with 70 N',
						hint: 'The pushes point opposite ways, so they work against each other. You can only add sizes like that when they point the same way.'
					},
					{
						text: 'moves right, as if pushed with 40 N: the stronger push wins',
						hint: 'Arjun’s push doesn’t vanish because it is smaller. It still holds back part of Riya’s push.'
					},
					{ text: 'moves right, as if pushed with 10 N', correct: true }
				]
			},
			scene: { entities: boxOnIce('ask') },
			live: ({ revealed }) =>
				revealed === true
					? { scene: { entities: boxOnIce('revealed') }, metrics: BOX_SOLVED }
					: { scene: { entities: boxOnIce('ask') }, metrics: BOX_ASKED }
		},
		{
			short: 'Add with signs',
			chapter: 'derive',
			title: 'Add forces like numbers on a line',
			body: [
				'Forces along a line add up like numbers on a number line. Pick one direction to be <b>+</b> (here, right) and the other to be <b>−</b> (left). Then add, keeping the signs.',
				'$(+40\\ \\text{N}) + (-30\\ \\text{N}) = +10\\ \\text{N}$. The answer’s size is 10 N and its sign says the direction: + means to the right. This one total force is called the <b>resultant force</b>.',
				'Walk it on the arrows: 40 N to the right, then 30 N back. You end up 10 N to the right of where you started.'
			],
			callout: {
				kind: 'concept',
				text: 'The resultant force is also called the net force. It is the single force that would have the same effect as all the forces together.'
			},
			changes: ['− the question', '+ the arrows tip to tail', '+ the resultant worked out'],
			metrics: BOX_SOLVED,
			scene: {
				entities: {
					...boxOnIce('added'),
					work: panel(
						520,
						60,
						255,
						[
							'Right is +, left is −',
							'$F = (+40\\ \\text{N}) + (-30\\ \\text{N})$',
							'$F = +10\\ \\text{N}$',
							'+ means to the right',
							'If both pushed right:',
							'$(+40) + (+30) = +70$ N'
						],
						{ title: 'Resultant force', size: 16 }
					)
				}
			}
		},
		{
			short: 'Change one team’s pull',
			chapter: 'explore',
			title: 'When do the forces cancel?',
			body: [
				'The left team keeps pulling with 300 N. Drag the slider to change the right team’s pull.',
				'When the right team pulls harder, the resultant points right and the rope starts moving right. When it pulls less, the resultant points left. At exactly 300 N, $(-300\\ \\text{N}) + (+300\\ \\text{N}) = 0\\ \\text{N}$: the forces <b>cancel</b>, and the flag doesn’t move.'
			],
			changes: ['− box', '+ tug of war with a slider', '+ resultant arrow'],
			metrics: tugOfWar(300, true).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'pull', label: 'Right team’s pull (N)', min: 0, max: 500, step: 50, value: 300 }
				]
			},
			scene: tugOfWar(300, true).scene,
			live: (v) => tugOfWar(Number(v.pull), true)
		},
		{
			short: 'Balanced or not',
			chapter: 'insight',
			title: 'Balanced and unbalanced forces',
			body: [
				'When the resultant force is zero, the forces are <b>balanced</b>. They cancel, and the object’s motion does not change: a still box stays still.',
				'When the resultant is not zero, the forces are <b>unbalanced</b>. Then the object’s motion changes: it speeds up, slows down or turns, in the direction of the resultant.'
			],
			callout: {
				kind: 'tip',
				text: 'To find out what an object will do, don’t look at its biggest force. Add all its forces with their signs, and look at the resultant.'
			},
			changes: ['− tug of war', '+ balanced and unbalanced cards', '+ an example of each'],
			metrics: { f1: '20 N ←', f2: '50 N →', net: '30 N →', motion: 'starts moving →' },
			scene: {
				entities: {
					bal: panel(
						40,
						60,
						340,
						['Resultant = 0 N', 'Motion does not change', 'A still object stays still'],
						{ title: 'Balanced', size: 17 }
					),
					unbal: panel(
						420,
						60,
						340,
						['Resultant is not 0 N', 'Motion changes', 'towards the resultant'],
						{ title: 'Unbalanced', size: 17 }
					),
					...smallBox('b', 210, 20, 20),
					...smallBox('u', 590, 20, 50)
				}
			}
		},
		{
			short: 'A book on a table',
			chapter: 'predict',
			title: 'What forces act on a book that isn’t moving?',
			body: ['A 500 g book lies still on a table. Is there any force on it at all? If so, which?'],
			revealBody: [
				`Two forces act on the book. Earth pulls it <b>down</b> with $0.5 \\times 9.8 = ${BOOK_W}$ N, its weight. The table pushes it <b>up</b> with ${BOOK_W} N. The resultant is $(+${BOOK_W}\\ \\text{N}) + (-${BOOK_W}\\ \\text{N}) = 0$ N, so the forces are balanced and the book stays still.`
			],
			callout: {
				kind: 'warn',
				text: '“Not moving” does not mean “no forces”. A still object usually has several forces on it. They are balanced, so they cancel.'
			},
			changes: [
				'− the cards',
				'+ book on a table',
				'~ (after you answer) + its weight and the table’s push'
			],
			metrics: bookOnTable(false).metrics,
			predict: {
				question: 'The forces on the still book are…',
				choices: [
					{
						text: 'none: it isn’t moving',
						hint: 'Earth pulls on everything near it, moving or not. The book has weight.'
					},
					{
						text: 'only its weight, pulling down',
						hint: 'If only its weight acted, the book would fall. Something holds it up.'
					},
					{ text: 'its weight down, and an equal push up from the table', correct: true },
					{
						text: 'its weight down, and a bigger push up from the table',
						hint: 'A bigger push up would make the resultant point up, and the book would start to rise.'
					}
				]
			},
			scene: bookOnTable(false).scene,
			live: ({ revealed }) => bookOnTable(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Forces on the same object add up, <b>with their directions</b>.</li><li>Along a line, call one direction + and the other −, then add the numbers.</li><li>The total is the <b>resultant force</b>: its size, and its sign for the direction.</li><li><b>Balanced</b>: the resultant is 0 N, and the motion does not change.</li><li><b>Unbalanced</b>: the resultant is not 0 N, and the motion changes towards it.</li><li>A still object can have forces on it. They are balanced.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a box sliding on ice with no forces left on it. Does it stop?'
			},
			changes: ['− book and table', '+ box with its three arrows', '+ recap card'],
			metrics: BOX_SOLVED,
			scene: {
				entities: {
					...boxOnIce('revealed'),
					rules: panel(
						520,
						60,
						255,
						[
							'Add with signs: + and −',
							'Resultant = the total',
							'Balanced: 0 N',
							'Unbalanced: not 0 N'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In a tug of war, one team pulls 350 N to the left and the other 420 N to the right. What is the size of the resultant force, in newtons?',
			answer: 70,
			unit: 'N',
			explain: 'Opposite directions subtract: 420 − 350 = 70 N, towards the right.'
		},
		{
			kind: 'choice',
			question: 'A lamp hangs still from a cord. Which is true?',
			choices: [
				{ text: 'No forces act on it' },
				{ text: 'The cord’s pull is bigger than its weight' },
				{ text: 'The forces on it are balanced', correct: true },
				{ text: 'Its weight is bigger than the cord’s pull' }
			],
			explain: 'It stays still, so the cord’s pull up equals its weight down: the resultant is 0 N.'
		}
	]
};

export default lesson;
