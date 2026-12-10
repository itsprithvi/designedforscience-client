import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/08-free-body-diagrams.md
 * No physics kit yet: a force is a thick `segment` with an arrow head whose
 * tail sits on the object's edge (or on the dot that stands for you in the
 * lift), and the book, box, table and lift are rects. The book keeps the id
 * `book` from the table (step 1) to its own diagram, and every diagram keeps
 * its arrows as `fU`, `fD`, `fR`, `fL` (up, down, right, left).
 *
 * Numbers (g = 9.8 m/s²): book 0.5 kg → 4.9 N; lamp 2 kg → 19.6 N;
 * box 5 kg → 49 N, push 30 N, friction 20 N, resultant 10 N, a = 2 m/s²;
 * ball 0.5 kg → 4.9 N, drag 1.5 N; you 50 kg → 490 N, R = 50 × (9.8 + a).
 * Arrow scales: 16 units/N (book, ball), 4 (lamp), 2 (box), 0.25 (lift).
 */

type Entities = Record<string, Entity>;

const G = 9.8;
/** Tidy a computed number: 0.5 × 9.8 → 4.9, not 4.9000000000000004. */
const num = (x: number) => Number(x.toFixed(2));

const BOOK_KG = 0.5;
const LAMP_KG = 2;
const BOX_KG = 5;
const BALL_KG = 0.5;
const YOU_KG = 50;
const BOOK_W = num(BOOK_KG * G); // 4.9
const LAMP_W = num(LAMP_KG * G); // 19.6
const BOX_W = num(BOX_KG * G); // 49
const BALL_W = num(BALL_KG * G); // 4.9
const YOU_W = num(YOU_KG * G); // 490
const PUSH = 30;
const FRICTION = 20;
const DRAG = 1.5;
const BOX_NET = PUSH - FRICTION; // 10
const BOX_A = BOX_NET / BOX_KG; // 2

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

const lbl = (x: number, y: number, s: string, anchor: 'start' | 'middle' | 'end' = 'start') =>
	text(x, y, s, { size: 17, tone: 'accent', anchor });

// ── Step 1: the book on the table ───────────────────────────────────────────
const tableScene = (): Entities => ({
	floor: segment(40, 380, 760, 380, { width: 4, tone: 'muted' }),
	top: rect(200, 250, 400, 20, { tone: 'muted', fill: 0.4, width: 2 }),
	legL: rect(210, 270, 16, 110, { tone: 'muted', fill: 0.4, width: 2 }),
	legR: rect(574, 270, 16, 110, { tone: 'muted', fill: 0.4, width: 2 }),
	book: rect(350, 215, 100, 35, { tone: 'given', fill: 0.4, width: 2 }),
	tb: force(420, 215, 420, 155),
	tbL: text(432, 165, 'table on book', { size: 15, tone: 'accent', anchor: 'start' }),
	eb: force(380, 232, 380, 310),
	ebL: text(368, 300, 'Earth on book', { size: 15, tone: 'accent', anchor: 'end' }),
	bt: force(450, 262, 450, 322, 'teal'),
	btL: text(462, 312, 'book on table', { size: 15, tone: 'teal', anchor: 'start' }),
	ft: force(218, 378, 218, 318, 'teal'),
	ftL: text(204, 330, 'floor on table', { size: 15, tone: 'teal', anchor: 'end' }),
	q: text(400, 60, 'Which arrows decide what the book does?', { size: 22, tone: 'unknown' }),
	q2: text(400, 100, 'Some of the forces in this picture', { size: 17, tone: 'muted', bold: false })
});

// ── Steps 2, 3 and 8: the book on its own ───────────────────────────────────
const CX = 585; // centre of every diagram
const CY = 230;
const PER_N_SMALL = 16; // units per newton for the book and the ball

const RULES = [
	'1. Pick one object',
	'2. Draw it alone, as a box or a dot',
	'3. Draw every force acting ON it',
	'4. Leave out forces it puts on others'
];

function bookAlone(withForces: boolean, revealed = false): Entities {
	const len = BOOK_W * PER_N_SMALL; // 78.4
	const e: Entities = {
		book: rect(CX - 60, CY - 20, 120, 40, { tone: 'given', fill: 0.4, width: 2 }),
		bookKg: text(CX, CY, `${BOOK_KG} kg`, { size: 16, tone: 'ink', bold: false })
	};
	if (withForces) {
		e.fU = force(CX, CY - 20, CX, CY - 20 - len);
		e.fUL = lbl(CX + 15, CY - 20 - len + 18, `$R$ = ${BOOK_W} N`);
		e.fD = force(CX, CY + 20, CX, CY + 20 + len);
		e.fDL = lbl(CX + 15, CY + 20 + len - 18, `$W$ = ${BOOK_W} N`);
	} else if (!revealed) {
		e.ask = text(CX, CY - 60, 'forces on it: ?', { size: 18, tone: 'unknown' });
	}
	return e;
}

function bookPredict(revealed: boolean) {
	return {
		scene: {
			entities: {
				...bookAlone(revealed),
				alone: text(CX, 400, 'the book, on its own', { size: 16, tone: 'muted', bold: false }),
				rules: panel(40, 40, 380, RULES, { title: 'Free-body diagram', size: 17 })
			}
		},
		metrics: revealed ? { n: '2', net: '0 N', a: '0 m/s²' } : { n: '?', net: '?', a: '?' }
	};
}

// ── Step 4: four diagrams ───────────────────────────────────────────────────
type Obj = 'book' | 'lamp' | 'box' | 'ball';

const NAMES = [
	'$W$ weight: Earth’s pull',
	'$R$ normal reaction: surface push',
	'$T$ tension: rope or cable pull',
	'$F$ friction: grip against sliding',
	'$D$ drag: air or water resistance'
];

const CAPTIONS: Record<Obj, string> = {
	book: 'Book resting on a table',
	lamp: 'Lamp hanging from a cable',
	box: 'Box pushed across a floor',
	ball: 'Ball falling through the air'
};

const METRICS: Record<Obj, { n: string; net: string; a: string }> = {
	book: { n: '2', net: '0 N', a: '0 m/s²' },
	lamp: { n: '2', net: '0 N', a: '0 m/s²' },
	box: { n: '4', net: '?', a: '?' },
	ball: { n: '2', net: '?', a: '?' }
};

const LAMP_TOP = CY - 30; // top of the shade
const LAMP_BOT = CY + 39; // bottom of the bulb

/** The lamp with its two forces; `known` shows their sizes. */
function lampDiagram(known: boolean): Entities {
	const len = LAMP_W * 4; // 78.4
	return {
		lamp: polygon([CX - 15, CY - 30, CX + 15, CY - 30, CX + 45, CY + 15, CX - 45, CY + 15], {
			tone: 'given',
			fill: 0.6,
			width: 2
		}),
		bulb: counter(CX, CY + 27, { r: 12, tone: 'unknown' }),
		fU: force(CX, LAMP_TOP, CX, LAMP_TOP - len),
		fUL: lbl(CX + 15, LAMP_TOP - len + 18, known ? `$T$ = ${LAMP_W} N` : '$T$ = ?'),
		fD: force(CX, LAMP_BOT, CX, LAMP_BOT + len),
		fDL: lbl(CX + 15, LAMP_BOT + len - 18, known ? `$W$ = ${LAMP_W} N` : '$W$ = ?')
	};
}

const BOX_HALF = 35;
const PER_N_BOX = 2;

function boxDiagram(): Entities {
	const v = BOX_W * PER_N_BOX; // 98
	return {
		box: rect(CX - BOX_HALF, CY - BOX_HALF, 2 * BOX_HALF, 2 * BOX_HALF, {
			tone: 'given',
			fill: 0.4,
			width: 2
		}),
		boxKg: text(CX, CY, `${BOX_KG} kg`, { size: 16, tone: 'ink', bold: false }),
		fU: force(CX, CY - BOX_HALF, CX, CY - BOX_HALF - v),
		fUL: lbl(CX + 15, CY - BOX_HALF - v + 18, `$R$ = ${BOX_W} N`),
		fD: force(CX, CY + BOX_HALF, CX, CY + BOX_HALF + v),
		fDL: lbl(CX + 15, CY + BOX_HALF + v - 18, `$W$ = ${BOX_W} N`),
		fR: force(CX + BOX_HALF, CY, CX + BOX_HALF + PUSH * PER_N_BOX, CY),
		fRL: lbl(CX + BOX_HALF + PUSH * PER_N_BOX + 8, CY, `$P$ = ${PUSH} N`),
		fL: force(CX - BOX_HALF, CY, CX - BOX_HALF - FRICTION * PER_N_BOX, CY),
		fLL: lbl(CX - BOX_HALF - FRICTION * PER_N_BOX - 8, CY, `$F$ = ${FRICTION} N`, 'end')
	};
}

function diagram(o: Obj): Entities {
	if (o === 'book') return bookAlone(true);
	if (o === 'lamp') return lampDiagram(true);
	if (o === 'box') return boxDiagram();
	const r = 30;
	const w = BALL_W * PER_N_SMALL; // 78.4
	const d = DRAG * PER_N_SMALL; // 24
	return {
		ball: counter(CX, CY, { r, tone: 'given' }),
		fU: force(CX, CY - r, CX, CY - r - d),
		fUL: lbl(CX + 15, CY - r - d - 4, `$D$ = ${DRAG} N`),
		fD: force(CX, CY + r, CX, CY + r + w),
		fDL: lbl(CX + 15, CY + r + w - 18, `$W$ = ${BALL_W} N`)
	};
}

function fourDiagrams(o: Obj) {
	return {
		scene: {
			entities: {
				...diagram(o),
				names: panel(24, 40, 380, NAMES, { title: 'Forces and their letters', size: 16 }),
				caption: text(CX, 410, CAPTIONS[o], { size: 17, tone: 'muted' })
			}
		},
		metrics: METRICS[o]
	};
}

// ── Step 6: the lamp's tension ──────────────────────────────────────────────
function lamp(revealed: boolean) {
	const lines = [
		'It hangs still, so the resultant is 0',
		'So the forces balance: $T = W$',
		`$W = m \\times g = ${LAMP_KG} \\times ${G}$`,
		`$T$ = ${LAMP_W} N`
	];
	return {
		scene: {
			entities: {
				ceiling: segment(440, 40, 680, 40, { width: 5, tone: 'muted' }),
				cable: segment(CX, 40, CX, LAMP_TOP, { width: 2, tone: 'muted' }),
				...lampDiagram(revealed),
				work: panel(30, 60, 380, lines, {
					title: `Lamp, ${LAMP_KG} kg`,
					size: 17,
					shown: revealed ? 4 : 3
				})
			}
		},
		metrics: { n: '2', net: '0 N', a: '0 m/s²' }
	};
}

// ── Step 7: you on scales in a lift ─────────────────────────────────────────
const DOT_X = 335;
const DOT_Y = 250;
const PER_N_LIFT = 0.25;

/** KaTeX for a signed number, with brackets when negative: (−2). */
const signed = (x: number) => (x < 0 ? `(${x})` : `${x}`);
const updown = (x: number, unit: string) =>
	x === 0 ? `0 ${unit}` : `${Math.abs(x)} ${unit} ${x > 0 ? '↑' : '↓'}`;

function lift(a: number) {
	const net = num(YOU_KG * a);
	const R = num(YOU_W + net);
	const rLen = R * PER_N_LIFT;
	const wLen = YOU_W * PER_N_LIFT;
	const e: Entities = {
		liftBox: rect(60, 80, 200, 310, { tone: 'muted', fill: 0.08, width: 3 }),
		scales: rect(120, 368, 80, 20, { tone: 'given', fill: 0.5, width: 2 }),
		you: counter(160, 310, { r: 58, style: 'person', tone: 'accent' }),
		liftA: text(
			160,
			52,
			a === 0 ? 'lift: $a$ = 0' : `lift: $a$ = ${Math.abs(a)} m/s² ${a > 0 ? 'up' : 'down'}`,
			{ size: 17 }
		),
		reads: text(160, 416, `scales read ${R} N`, { size: 17, tone: 'result' }),
		dot: counter(DOT_X, DOT_Y, { r: 9, style: 'dot', tone: 'ink' }),
		dotL: text(DOT_X - 18, DOT_Y, 'you', { size: 16, tone: 'muted', anchor: 'end', bold: false }),
		fU: force(DOT_X, DOT_Y - 9, DOT_X, DOT_Y - 9 - rLen),
		fUL: lbl(DOT_X + 15, DOT_Y - 9 - rLen + 16, `$R$ = ${R} N`),
		fD: force(DOT_X, DOT_Y + 9, DOT_X, DOT_Y + 9 + wLen),
		fDL: lbl(DOT_X + 15, DOT_Y + 9 + wLen - 16, `$W$ = ${YOU_W} N`),
		work: panel(
			465,
			100,
			310,
			[
				`Resultant $= ${YOU_KG} \\times ${signed(a)} = ${net}$ N`,
				`Resultant $= R - W$`,
				`So $R = W + ${signed(net)}$`,
				`$R = ${YOU_W} + ${signed(net)} = ${R}$ N`
			],
			{ title: `You: ${YOU_KG} kg, weight ${YOU_W} N`, size: 16 }
		)
	};
	return {
		scene: { entities: e },
		metrics: { n: '2', net: updown(net, 'N'), a: updown(a, 'm/s²') }
	};
}

const lesson: LessonInput = {
	id: 'free-body-diagrams',
	title: 'Free-body diagrams: one object, every force',
	summary:
		'A book on a table has more forces around it than you might think. Pick one object, draw every force on it, and F = ma does the rest.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['newtons-second-law', 'newtons-third-law'],
	metrics: [
		{ key: 'n', label: 'Forces' },
		{ key: 'net', label: 'Resultant' },
		{ key: 'a', label: 'Acceleration' }
	],
	goals: [
		{ text: 'Draw a free-body diagram: one object, alone, with every force on it', step: 3 },
		{
			text: 'Name the common forces: weight, normal reaction, tension, friction and drag',
			step: 4
		},
		{ text: 'Add the forces to find the resultant, then use $F = ma$', step: 5 },
		{ text: 'Use a free-body diagram to find an unknown force', step: 6 },
		{ text: 'Explain why scales in a lift read more or less than your weight', step: 7 }
	],
	steps: [
		{
			short: 'Too many arrows',
			chapter: 'problem',
			title: 'Which arrows decide what the book does?',
			body: [
				'A book lies on a table. Here are some of the forces in the picture: on the book, on the table, between the table and the floor. There are even more we haven’t drawn.',
				'Will the book move? With arrows everywhere, it is hard to tell <b>which ones matter for the book</b>.'
			],
			changes: ['+ a book on a table', '+ four forces, on two objects'],
			metrics: { n: '?', net: '?', a: '?' },
			scene: { entities: tableScene() }
		},
		{
			short: 'One object alone',
			chapter: 'insight',
			title: 'Draw one object on its own',
			body: [
				'A <b>free-body diagram</b> is a drawing of <b>one object, on its own</b>, with every force that acts on it. Nothing else goes in: no table, no floor, no forces on other things.',
				'Each arrow starts on the object and points the way its force acts, with its length showing the size, as in the first lesson of this module.'
			],
			changes: ['− table, floor and their arrows', '~ the book, drawn alone', '+ the four rules'],
			metrics: { n: '?', net: '?', a: '?' },
			scene: bookPredict(false).scene
		},
		{
			short: 'The book’s forces',
			chapter: 'predict',
			title: 'Which forces act on the book?',
			body: ['The book (0.5 kg) lies still on the table. Which forces act <b>on the book</b>?'],
			revealBody: [
				`Two forces. Earth pulls it down with its <b>weight</b>, $W = ${BOOK_KG} \\times ${G} = ${BOOK_W}$ N. The table pushes it up with the <b>normal reaction</b> $R$. “Normal” means at right angles to the surface. Some books call it $N$.`,
				`The book stays still, so these two balance: $R = ${BOOK_W}$ N, and the <b>resultant</b> (all the forces added up) is 0 N.`
			],
			callout: {
				kind: 'warn',
				text: '$W$ and $R$ are equal and opposite, but they are <b>not</b> a third-law pair: both act on the book. $W$’s partner is the book pulling Earth up; $R$’s partner is the book pushing the table down.'
			},
			changes: ['~ (after you answer) + weight and normal reaction on the book'],
			metrics: bookPredict(false).metrics,
			predict: {
				question: 'The forces on the book are…',
				choices: [
					{
						text: 'only its weight, pulling it down',
						hint: 'With only a pull down, the book would speed up downwards, through the table. Something holds it up.'
					},
					{ text: 'its weight down and the table’s push up', correct: true },
					{
						text: 'its weight, the table’s push, and the book’s push on the table',
						hint: 'The book’s push acts on the table, not on the book. A free-body diagram shows only forces on the object.'
					},
					{
						text: 'none: it isn’t moving',
						hint: 'Not moving means the forces balance, not that there are none. Earth still pulls the book.'
					}
				]
			},
			scene: bookPredict(false).scene,
			live: ({ revealed }) => bookPredict(revealed === true)
		},
		{
			short: 'Name the forces',
			chapter: 'explore',
			title: 'Five forces you will meet again and again',
			body: [
				'Switch between four objects. Every force on them is one of a few kinds: <b>weight</b>, the push of a surface (<b>normal reaction</b>), the pull of a rope (<b>tension</b>), <b>friction</b>, or <b>drag</b> from air or water. A push from a hand is drawn the same way, here as $P$.',
				'Weight acts on everything, all the time. The others need something touching the object.'
			],
			callout: {
				kind: 'tip',
				text: 'To find every force, first draw the weight. Then go round the object and ask: what is touching it here, and how does that thing push or pull?'
			},
			changes: ['+ the five kinds of force', '+ switch between four objects'],
			metrics: fourDiagrams('book').metrics,
			interact: {
				kind: 'toggle',
				key: 'obj',
				label: 'Object',
				value: 'book',
				options: [
					{ value: 'book', label: 'Book' },
					{ value: 'lamp', label: 'Lamp' },
					{ value: 'box', label: 'Box' },
					{ value: 'ball', label: 'Ball' }
				]
			},
			scene: fourDiagrams('book').scene,
			live: (v) => {
				const k = String(v.obj);
				return fourDiagrams(k === 'lamp' || k === 'box' || k === 'ball' ? k : 'book');
			}
		},
		{
			short: 'Add them up',
			chapter: 'derive',
			title: 'From the diagram to the acceleration',
			body: [
				`You push a ${BOX_KG} kg box with ${PUSH} N, and friction pulls back with ${FRICTION} N. Its weight is $W = ${BOX_KG} \\times ${G} = ${BOX_W}$ N. Add the forces in each direction, counting one way as + and the other as −.`,
				`Up and down, $R$ and $W$ cancel. Across, $${PUSH} - ${FRICTION} = ${BOX_NET}$ N to the right. That ${BOX_NET} N is the <b>resultant</b>, the $F$ in $F = ma$: $a = ${BOX_NET} \\div ${BOX_KG} = ${BOX_A}$ m/s², to the right.`
			],
			callout: {
				kind: 'insight',
				text: 'Units check: $\\text{N} \\div \\text{kg} = (\\text{kg m/s}^2) \\div \\text{kg} = \\text{m/s}^2$.'
			},
			changes: [
				'− the names and the caption',
				'+ the working for the box',
				'+ the resultant arrow'
			],
			metrics: { n: '4', net: `${BOX_NET} N →`, a: `${BOX_A} m/s² →` },
			scene: {
				entities: {
					...boxDiagram(),
					names: panel(
						24,
						40,
						380,
						[
							`Up and down: $R$ = ${BOX_W} N, $W$ = ${BOX_W} N`,
							'They cancel: no up or down motion',
							`Across: $${PUSH} - ${FRICTION} = ${BOX_NET}$ N to the right`,
							`$a = F \\div m = ${BOX_NET} \\div ${BOX_KG} = ${BOX_A}$ m/s²`
						],
						{ title: `Box, ${BOX_KG} kg`, size: 16 }
					),
					net: segment(CX - 10, 405, CX - 10 + BOX_NET * PER_N_BOX, 405, {
						width: 4,
						arrow: 'end',
						tone: 'result',
						dashed: true
					}),
					netL: text(CX + 26, 405, `resultant: ${BOX_NET} N →`, {
						size: 17,
						tone: 'result',
						anchor: 'start'
					})
				}
			}
		},
		{
			short: 'Find the tension',
			chapter: 'technique',
			title: 'How hard does the cable pull?',
			body: [
				`A ${LAMP_KG} kg lamp hangs still from a cable. Its free-body diagram has two forces: its weight $W$ down and the cable’s <b>tension</b> $T$ up.`,
				'It isn’t moving, so the resultant is 0 and the two must balance. How big is the tension?'
			],
			changes: ['− the box', '+ a lamp hanging from a cable', '+ its two forces'],
			metrics: lamp(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The tension in the cable is … N.',
				answer: LAMP_W,
				tolerance: 0.05,
				hints: [
					{ values: [2], text: 'That is the mass in kg. The weight is m × g.' },
					{ values: [20], text: 'Close. With g = 9.8 m/s², the weight is 2 × 9.8.' },
					{ values: [9.8], text: 'That is the weight of 1 kg. This lamp is 2 kg.' }
				],
				otherHint: 'The lamp is still, so T = W = 2 × 9.8.'
			},
			scene: lamp(false).scene,
			live: ({ revealed }) => lamp(revealed === true)
		},
		{
			short: 'Scales in a lift',
			chapter: 'explore',
			title: 'Why do you feel heavier when a lift sets off upwards?',
			body: [
				'You (50 kg) stand on bathroom scales in a lift. Two forces act on you: your weight, 490 N down, and the scales pushing you up, $R$. The scales show $R$, because by the third law you push down on them with the same force.',
				'Drag the slider. When the lift <b>speeds up going up</b>, $R$ must be bigger than $W$ to give you an upward resultant. Make $a$ negative and $R$ drops below 490 N.'
			],
			callout: {
				kind: 'insight',
				text: 'If the cable snapped, you would fall with $a = -9.8$ m/s². Then $R = 50 \\times (9.8 - 9.8) = 0$ N: the scales read zero, and you feel weightless.'
			},
			changes: [
				'− the lamp',
				'+ you on scales in a lift',
				'+ your free-body diagram',
				'+ slider for the lift’s acceleration'
			],
			metrics: lift(2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'a',
						label: 'Lift’s acceleration (m/s², + is up)',
						min: -2,
						max: 2,
						step: 0.5,
						value: 2
					}
				]
			},
			scene: lift(2).scene,
			live: (v) => lift(Number(v.a))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>free-body diagram</b> shows one object on its own, with every force that acts on it.</li><li>Leave out forces the object puts on other things.</li><li>Common forces: <b>weight</b> $W$, <b>normal reaction</b> $R$, <b>tension</b> $T$, <b>friction</b> $F$ and <b>drag</b> $D$.</li><li>Add the forces, with their directions, to find the <b>resultant</b>. Then $a = F \\div m$.</li><li>Resultant 0 means still or steady speed: the forces balance.</li><li>Scales show the normal reaction, not your weight.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a moving lorry is much harder to stop than a moving football. Momentum puts a number on that.'
			},
			changes: ['− the lift', '+ the book’s diagram', '+ recap card'],
			metrics: { n: '2', net: '0 N', a: '0 m/s²' },
			scene: {
				entities: {
					...bookAlone(true),
					rules: panel(
						30,
						40,
						430,
						[
							'1. One object, drawn alone',
							'2. Every force on it, tail on the object',
							'3. Add them up: the resultant',
							'4. Resultant $= m \\times a$'
						],
						{ title: 'Free-body diagrams', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You draw a free-body diagram for a box being pushed along a floor. Which force does NOT belong on it?',
			choices: [
				{ text: 'the box’s weight' },
				{ text: 'the floor’s push up on the box' },
				{ text: 'the box’s push down on the floor', correct: true },
				{ text: 'friction on the box' }
			],
			explain:
				'A free-body diagram shows only forces acting on the box, not forces the box puts on other things.'
		},
		{
			kind: 'number',
			question:
				'A 60 kg girl stands on scales in a lift that accelerates upwards at 1 m/s². What do the scales read, in newtons? (Use $g = 9.8$ m/s².)',
			answer: 648,
			unit: 'N',
			explain: '$R - mg = ma$, so $R = 60 \\times (9.8 + 1) = 648$ N, more than her 588 N weight.'
		}
	]
};

export default lesson;
