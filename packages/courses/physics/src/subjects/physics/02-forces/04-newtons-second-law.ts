import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/04-newtons-second-law.md
 * No physics kit yet: the trolley is a rect basket (trB) with a handle (trH),
 * a base (trBase) and two circle wheels (trW1, trW2); shopping is rects
 * sh0…sh2. A force is a thick `segment` with an arrow head whose tail sits on
 * the object (f0 your push, f1 friction, fNet the net force). The trolley,
 * you (you) and your push keep their ids from step 1 to step 3 and again in
 * steps 6 and 8.
 *
 * Numbers: a = F ÷ m. 20 kg: 0…80 N → 0…4 m/s²; 40 kg with 40 N → 1 m/s².
 * Velocity after t s = a × t (graph 0–4 s, 0–16 m/s). 1 N on 1 kg → 1 m/s².
 * Net force 60 − 20 = 40 N → 2 m/s². Car: (20 − 0) ÷ 10 = 2 m/s², 1200 × 2 = 2400 N.
 * Arrow scale: 2 scene units per newton.
 */

type Entities = Record<string, Entity>;

const PER_N = 2; // scene units per newton
const FLOOR = 170;
const TX = 200; // trolley centre
const TY = FLOOR - 40; // height of the push arrow (basket centre)
const EMPTY = 20; // kg
const FULL = 40; // kg

/** "2 m/s²", "0.5 m/s²". */
const acc = (a: number) => `${a} m/s²`;

/** A force arrow from (x1, y1), its tail on the object, to (x2, y2). */
const force = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

/** The trolley centred at x on the floor, with its mass written on it. */
function trolley(x: number, kg: number, full = false): Entities {
	const e: Entities = {
		trH: segment(x - 40, FLOOR - 60, x - 62, FLOOR - 82, { width: 4, tone: 'given' }),
		trB: rect(x - 40, FLOOR - 60, 80, 40, { tone: 'given', fill: 0.25, width: 2 }),
		trBase: segment(x - 34, FLOOR - 14, x + 34, FLOOR - 14, { width: 3, tone: 'given' }),
		trW1: circle(x - 26, FLOOR - 7, 7, { filled: true }),
		trW2: circle(x + 26, FLOOR - 7, 7, { filled: true }),
		trM: text(x, FLOOR - 33, `${kg} kg`, { size: 15 })
	};
	if (full) {
		e.sh0 = rect(x - 34, FLOOR - 82, 20, 22, { tone: 'teal', fill: 0.6, width: 1.5 });
		e.sh1 = rect(x - 10, FLOOR - 90, 18, 30, { tone: 'blue', fill: 0.6, width: 1.5 });
		e.sh2 = rect(x + 12, FLOOR - 78, 24, 18, { tone: 'error', fill: 0.5, width: 1.5 });
	}
	return e;
}

const you = (x = TX - 105) => counter(x, FLOOR - 36, { r: 36, style: 'person', tone: 'accent' });
const floor = () => segment(30, FLOOR, 770, FLOOR, { width: 4, tone: 'muted' });

/** Your push of F newtons, with its label. */
function push(F: number, label = `${F} N push`): Entities {
	if (F === 0)
		return { f0L: text(TX + 60, TY, 'no push', { size: 17, anchor: 'start', tone: 'muted' }) };
	const end = TX + F * PER_N;
	return {
		f0: force(TX, TY, end, TY),
		f0L: text(end + 12, TY, label, { size: 17, anchor: 'start', tone: 'accent' })
	};
}

// ── Step 1: the question ────────────────────────────────────────────────────
const question = (): Entities => ({
	floor: floor(),
	...trolley(TX, EMPTY),
	you: you(),
	...push(40),
	q: text(400, 250, 'How fast does it speed up? $a$ = ?', { size: 22, tone: 'unknown' }),
	q1: text(400, 300, 'Push harder?', { size: 18, tone: 'muted', bold: false }),
	q2: text(400, 332, 'Fill it with shopping?', { size: 18, tone: 'muted', bold: false })
});

// ── Steps 2 and 3: velocity-time graph and table ────────────────────────────
const F2: Frame = { x: 90, y: 225, w: 330, h: 150, xmin: 0, xmax: 4, ymin: 0, ymax: 16 };
const TIMES = [0, 1, 2, 3, 4];

function speedTable(a: number | null) {
	return table(
		520,
		208,
		[
			['time (s)', 'velocity (m/s)'],
			...TIMES.map((t) => [String(t), a === null ? '?' : String(a * t)])
		],
		{ colW: [100, 150], rowH: 32, size: 16, highlightCol: 1 }
	);
}

const graph = () => axes(F2, { xstep: 1, ystep: 4, xlabel: 'time (s)', ylabel: 'velocity (m/s)' });

function harder(F: number) {
	const a = F / EMPTY;
	return {
		scene: {
			entities: {
				floor: floor(),
				...trolley(TX, EMPTY),
				you: you(),
				...push(F),
				graph: graph(),
				line: plot(F2, [0, 0, 4, 4 * a], { tone: 'accent', width: 3 }),
				speeds: speedTable(a)
			}
		},
		metrics: { F: `${F} N`, m: `${EMPTY} kg`, a: acc(a) }
	};
}

function fillUp(revealed: boolean) {
	const e: Entities = {
		floor: floor(),
		...trolley(TX, FULL, true),
		you: you(),
		...push(40),
		graph: graph(),
		line: plot(F2, [0, 0, 4, 8], { tone: 'muted', width: 2, dashed: true, label: '20 kg' }),
		speeds: speedTable(revealed ? 1 : null)
	};
	if (revealed) e.line2 = plot(F2, [0, 0, 4, 4], { tone: 'result', width: 3, label: '40 kg' });
	return {
		scene: { entities: e },
		metrics: { F: '40 N', m: `${FULL} kg`, a: revealed ? acc(1) : '?' }
	};
}

// ── Step 4: the pattern ─────────────────────────────────────────────────────
const RESULTS: [F: number, m: number, a: number][] = [
	[20, 20, 1],
	[40, 20, 2],
	[80, 20, 4],
	[40, 40, 1]
];

const pattern = (): Entities => ({
	results: table(
		30,
		90,
		[
			['push $F$', 'mass $m$', 'acceleration $a$', '$m \\times a$'],
			...RESULTS.map(([F, m, a]) => [`${F} N`, `${m} kg`, acc(a), `$${m} \\times ${a} = ${m * a}$`])
		],
		{ colW: [100, 100, 150, 150], rowH: 44, size: 17, highlightCol: 3 }
	),
	rule: panel(
		540,
		90,
		240,
		['Double $F$ → double $a$', 'Double $m$ → half $a$', '$a = F \\div m$', '$F = m \\times a$'],
		{ title: 'The pattern', size: 17, highlight: 3 }
	)
});

// ── Step 5: one newton ──────────────────────────────────────────────────────
const oneNewton = (): Entities => ({
	floor: segment(40, 200, 340, 200, { width: 4, tone: 'muted' }),
	block: rect(90, 150, 50, 50, { tone: 'given', fill: 0.35, width: 2 }),
	blockM: text(115, 175, '1 kg', { size: 15 }),
	f0: force(115, 175, 175, 175),
	f0L: text(187, 175, '1 N', { size: 17, anchor: 'start', tone: 'accent' }),
	speeds: table(
		380,
		110,
		[
			['time (s)', '0', '1', '2', '3'],
			['velocity (m/s)', '0', '1', '2', '3']
		],
		{ colW: [150, 55, 55, 55, 55], rowH: 38, size: 16, highlightRow: 1 }
	),
	units: panel(
		200,
		255,
		400,
		[
			'$F = m \\times a$',
			'$1\\ \\text{N} = 1\\ \\text{kg} \\times 1\\ \\text{m/s}^2$',
			'$\\text{N} = \\text{kg} \\times \\text{m/s}^2$'
		],
		{ title: 'One newton', size: 18 }
	)
});

// ── Step 6: more than one force ─────────────────────────────────────────────
function hatching(): Entities {
	const e: Entities = {};
	for (let i = 0; i < 18; i++) {
		const x = 50 + i * 40;
		e[`h${i}`] = segment(x, FLOOR + 4, x - 12, FLOOR + 16, { width: 1.5, tone: 'muted' });
	}
	return e;
}

const netForce = (): Entities => ({
	floor: floor(),
	...hatching(),
	...trolley(TX, EMPTY),
	you: you(),
	...push(60, 'your push 60 N'),
	f1: force(TX, FLOOR - 14, TX - 40, FLOOR - 14),
	f1L: text(TX - 30, FLOOR + 30, 'friction 20 N', { size: 16, anchor: 'end', tone: 'accent' }),
	fNet: force(TX, 215, TX + 40 * PER_N, 215, 'result'),
	fNetL: text(TX + 40 * PER_N + 12, 215, 'net force 40 N', {
		size: 17,
		anchor: 'start',
		tone: 'result'
	}),
	work: panel(420, 250, 350, ['Net force $= 60 - 20 = 40$ N', '$a = 40 \\div 20 = 2$ m/s²'], {
		title: 'Net force',
		size: 18
	})
});

// ── Step 7: the car ─────────────────────────────────────────────────────────
const ROAD = 160;
const CAR_X = 150;
const CAR_MASS = 1200;
const CAR_A = (20 - 0) / 10;
const CAR_F = CAR_MASS * CAR_A; // 2400 N

function car(revealed: boolean) {
	const e: Entities = {
		road: segment(30, ROAD, 770, ROAD, { width: 8, tone: 'muted' }),
		carB: rect(CAR_X - 40, ROAD - 34, 80, 20, { tone: 'accent', fill: 0.85, width: 2 }),
		carC: rect(CAR_X - 20, ROAD - 48, 40, 14, { tone: 'accent', fill: 0.5, width: 2 }),
		carW1: circle(CAR_X - 26, ROAD - 10, 8, { filled: true }),
		carW2: circle(CAR_X + 26, ROAD - 10, 8, { filled: true }),
		info1: text(520, 60, '0 → 20 m/s in 10 s', { size: 18 }),
		info2: text(520, 92, `mass ${CAR_MASS} kg`, { size: 18 }),
		work: panel(
			170,
			220,
			460,
			revealed
				? [
						`1. $a = (20 - 0) \\div 10 = ${CAR_A}$ m/s²`,
						`2. $F = ${CAR_MASS} \\times ${CAR_A} = ${CAR_F}$ N`
					]
				: ['1. $a = (20 - 0) \\div 10 = ?$', `2. $F = ${CAR_MASS} \\times a = ?$`],
			{ title: 'Two steps', size: 18 }
		)
	};
	if (revealed) {
		e.f0 = force(CAR_X, ROAD - 24, CAR_X + 120, ROAD - 24);
		e.f0L = text(CAR_X + 132, ROAD - 24, `net force ${CAR_F} N`, {
			size: 17,
			anchor: 'start',
			tone: 'accent'
		});
	}
	return {
		scene: { entities: e },
		metrics: revealed
			? { F: `${CAR_F} N`, m: `${CAR_MASS} kg`, a: acc(CAR_A) }
			: { F: '?', m: `${CAR_MASS} kg`, a: '?' }
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
const recap = (): Entities => ({
	floor: floor(),
	...trolley(TX, EMPTY),
	you: you(),
	...push(40),
	rules: panel(
		450,
		200,
		320,
		['$F = m \\times a$', '$a = F \\div m$', '1 N = 1 kg × 1 m/s²', '$F$ is the net force'],
		{ title: 'Rules', size: 18 }
	)
});

const lesson: LessonInput = {
	id: 'newtons-second-law',
	title: 'F = ma: push harder, speed up faster',
	summary:
		'Push a shopping trolley harder and it speeds up faster. Fill it with shopping and it speeds up slower. One short rule, F = ma, says exactly how much.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['newtons-first-law', 'acceleration'],
	metrics: [
		{ key: 'F', label: 'Net force' },
		{ key: 'm', label: 'Mass' },
		{ key: 'a', label: 'Acceleration' }
	],
	goals: [
		{ text: 'See that a bigger push gives a bigger acceleration', step: 2 },
		{ text: 'See that a bigger mass gives a smaller acceleration', step: 3 },
		{ text: 'Use $F = m \\times a$ and $a = F \\div m$', step: 4 },
		{ text: 'Say what one newton is', step: 5 },
		{ text: 'Use the net force when more than one force acts', step: 6 }
	],
	steps: [
		{
			short: 'Push a trolley',
			chapter: 'problem',
			title: 'How quickly does the trolley speed up?',
			body: [
				'You push an empty shopping trolley of mass 20 kg with a steady force of 40 N. How quickly does it speed up?',
				'And what if you push harder? Or fill it with shopping? To answer, you need a rule that links <b>force</b>, <b>mass</b> and <b>acceleration</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'For now, pretend the floor is perfectly smooth and the wheels roll freely: nothing else pushes on the trolley. Step 6 adds the floor’s grip back in.'
			},
			changes: ['+ trolley, floor and you', '+ 40 N push arrow', '+ the question'],
			metrics: { F: '40 N', m: '20 kg', a: '?' },
			scene: { entities: question() }
		},
		{
			short: 'Push harder',
			chapter: 'explore',
			title: 'Twice the push, twice the acceleration',
			body: [
				'Drag the slider to change your push, and watch how fast the trolley’s velocity grows. The table shows its velocity every second.',
				'With 40 N, it gains 2 m/s every second: an acceleration of 2 m/s². Double the push to 80 N and it gains 4 m/s every second. <b>Twice the force gives twice the acceleration.</b> With no push at all, it stays still.'
			],
			callout: {
				kind: 'warn',
				text: 'A steady push does not give a steady speed. It gives a steady acceleration: the trolley gains the same speed every second, and goes on getting faster for as long as you push.'
			},
			changes: ['− the question', '+ velocity-time graph and table', '+ slider for your push'],
			metrics: harder(40).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'push', label: 'Your push (N)', min: 0, max: 80, step: 10, value: 40 }]
			},
			scene: harder(40).scene,
			live: (v) => harder(Number(v.push))
		},
		{
			short: 'Fill it up',
			chapter: 'predict',
			title: 'Same push, twice the mass',
			body: [
				'Now the trolley is full of shopping. With the shopping, its mass is 40 kg, twice as much. You push with the same 40 N. What is its acceleration?'
			],
			revealBody: [
				'<b>1 m/s²</b>, half as much. It gains only 1 m/s every second. Twice the mass, pushed by the same force, gets <b>half the acceleration</b>.',
				'That is why a full trolley is hard to get going: the push is the same, but there is more mass to speed up.'
			],
			callout: {
				kind: 'insight',
				text: 'Mass measures how hard something is to speed up or slow down. The more mass, the smaller the acceleration a force can give it.'
			},
			changes: [
				'− slider',
				'~ trolley full, 40 kg',
				'~ (after you answer) + the 40 kg line, half as steep'
			],
			metrics: fillUp(false).metrics,
			predict: {
				question: 'With 40 kg and the same 40 N push, the acceleration is…',
				choices: [
					{
						text: '2 m/s², the same: it’s the same push',
						hint: 'The push is the same, but now there is twice as much mass to speed up. Does that make it easier or harder?'
					},
					{ text: '1 m/s², half as much', correct: true },
					{
						text: '4 m/s², twice as much',
						hint: 'A heavier trolley is harder to speed up, not easier. Think of how a full trolley feels to push.'
					},
					{
						text: '0: 40 N is too small to move 40 kg',
						hint: 'On a smooth floor nothing holds it back. Any push gets it speeding up; a small push on a big mass only gives a small acceleration.'
					}
				]
			},
			scene: fillUp(false).scene,
			live: ({ revealed }) => fillUp(revealed === true)
		},
		{
			short: 'The pattern',
			chapter: 'derive',
			title: 'Force = mass × acceleration',
			body: [
				'Here are the results. In every row, mass × acceleration gives exactly the push. So the force, the mass and the acceleration are linked by one rule:',
				'$F = m \\times a$, or, to find the acceleration, $a = F \\div m$.',
				'This is <b>Newton’s second law</b>. A bigger force means a bigger $a$; a bigger mass means a smaller $a$. For the empty trolley, $a = 40 \\div 20 = 2$ m/s², as you saw.'
			],
			changes: ['− trolley and graph', '+ table of results', '+ the rule'],
			metrics: { F: '40 N', m: '20 kg', a: acc(2) },
			scene: { entities: pattern() }
		},
		{
			short: 'One newton',
			chapter: 'derive',
			title: 'What one newton really is',
			body: [
				'Why does $F = m \\times a$ come out exactly, with no extra number? Because the newton is chosen to make it work.',
				'<b>One newton is the force that gives 1 kg an acceleration of 1 m/s².</b> Push a 1 kg block with 1 N on a smooth floor, and it gains 1 m/s every second.',
				'So the units match too: a kilogram times metres per second squared is a newton. Units multiply like numbers.'
			],
			callout: {
				kind: 'tip',
				text: 'A 100 g apple is pulled down by Earth with about 1 N. So one newton is roughly the weight of an apple in your hand.'
			},
			changes: ['− table of results', '+ 1 kg block with a 1 N push', '+ the units'],
			metrics: { F: '1 N', m: '1 kg', a: acc(1) },
			scene: { entities: oneNewton() }
		},
		{
			short: 'More than one force',
			chapter: 'insight',
			title: 'Use the net force',
			body: [
				'A real floor grips the wheels a little. This grip is called <b>friction</b>: a force from the floor that pushes against the motion. Say you push with 60 N and friction pushes back with 20 N.',
				'Only what is left over speeds the trolley up: $60 - 20 = 40$ N. This total is the <b>net force</b>, and it is the $F$ in $F = m \\times a$. So $a = 40 \\div 20 = 2$ m/s², the same as a 40 N push on a smooth floor.'
			],
			callout: {
				kind: 'insight',
				text: 'If the forces balance, the net force is 0, so $a = 0$: the trolley keeps a steady velocity or stays still. That is Newton’s first law, hiding inside the second.'
			},
			changes: ['− 1 kg block', '+ friction arrow', '+ net force arrow'],
			metrics: { F: '40 N', m: '20 kg', a: acc(2) },
			scene: { entities: netForce() }
		},
		{
			short: 'The car from Module 01',
			chapter: 'technique',
			title: 'What force speeds up the car?',
			body: [
				'Remember the car at the green light? It went from 0 to 20 m/s in 10 s. Its mass is 1200 kg. What net force speeds it up?',
				'Two steps: first find the acceleration, as in Module 01, then use $F = m \\times a$.'
			],
			revealBody: [
				'$a = (20 - 0) \\div 10 = 2$ m/s², so $F = 1200 \\times 2 = $ <b>2400 N</b>. That is the net force: the forward push through the tyres minus the air and the road holding the car back.'
			],
			callout: {
				kind: 'tip',
				text: 'Always check the units: kg × m/s² gives N. If your answer for a force comes out in m/s or kg, a step is missing.'
			},
			changes: [
				'− trolley',
				'+ car from the acceleration lesson',
				'~ (after you answer) + net force arrow and working'
			],
			metrics: car(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The net force on the car is … N.',
				answer: CAR_F,
				tolerance: 0,
				hints: [
					{
						values: [24000],
						text: 'That uses 20 m/s as if it were the acceleration. First divide by the 10 s to get m/s².'
					},
					{ values: [2], text: '2 m/s² is the acceleration. Now multiply by the mass, 1200 kg.' },
					{
						values: [600],
						text: 'Force is mass times acceleration: multiply 1200 by 2, don’t divide.'
					}
				],
				otherHint: 'First find a = (v − u) ÷ t. Then F = m × a.'
			},
			scene: car(false).scene,
			live: ({ revealed }) => car(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>net force</b> makes an object accelerate. No net force, no acceleration.</li><li>Twice the force gives twice the acceleration; twice the mass gives half.</li><li><b>Newton’s second law:</b> $F = m \\times a$, so $a = F \\div m$.</li><li><b>1 N</b> is the force that gives 1 kg an acceleration of 1 m/s².</li><li>$F$ is the <b>net force</b>: add forces that point the same way and subtract those that point against them.</li><li>A steady force gives a steady acceleration, not a steady speed.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: when you push the trolley, does the trolley push you back? Newton’s third law.'
			},
			changes: ['− car', '+ trolley with its 40 N push', '+ recap card'],
			metrics: { F: '40 N', m: '20 kg', a: acc(2) },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A net force of 3600 N acts on a 1200 kg car. What is its acceleration, in m/s²?',
			answer: 3,
			unit: 'm/s²',
			explain: '$a = F \\div m = 3600 \\div 1200 = 3$ m/s².'
		},
		{
			kind: 'choice',
			question:
				'A 2 kg cart is pushed forward with 10 N, while friction pulls back with 4 N. Its acceleration is…',
			choices: [
				{ text: '5 m/s²' },
				{ text: '7 m/s²' },
				{ text: '3 m/s²', correct: true },
				{ text: '2 m/s²' }
			],
			explain: 'Net force = 10 − 4 = 6 N, so $a = 6 \\div 2 = 3$ m/s².'
		}
	]
};

export default lesson;
