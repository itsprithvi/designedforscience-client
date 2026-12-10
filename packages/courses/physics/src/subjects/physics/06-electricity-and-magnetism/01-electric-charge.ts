import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/01-electric-charge.md
 * No physics kit yet: charges are counters with "+", "−" or "0" inside,
 * balloons are polygon ellipses with a knot, forces are arrowed segments
 * drawn on the object they act on. In the zoomed-in boxes every charge keeps
 * its id, so the two electrons that move (hm0, hm4) slide from hair to balloon.
 *
 * Distance rule (step 6): push at d cm ÷ push at 40 cm = (40/d)²:
 * 30 cm → 1.8, 20 cm → 4, 15 cm → 7.1, 10 cm → 16. Arrow length = 12 units × that.
 */

type Entities = Record<string, Entity>;

const PLUS: Tone = 'error';
const MINUS: Tone = 'blue';

/** A charge sign: "+" red, "−" blue, "0" grey. */
const charge = (x: number, y: number, sign: '+' | '−' | '0', r = 14) =>
	counter(x, y, { r, text: sign, tone: sign === '+' ? PLUS : sign === '−' ? MINUS : 'muted' });

/** Ellipse as a polygon. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 32) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

/** A red balloon; the knot hangs below (`knot: 'down'`) or sits on top when hung from a thread. */
function balloon(id: string, cx: number, cy: number, rx: number, ry: number, knot: 'down' | 'up') {
	const ky = knot === 'down' ? cy + ry : cy - ry;
	const d = knot === 'down' ? 1 : -1;
	return {
		[`${id}Body`]: polygon(ellipse(cx, cy, rx, ry), { tone: 'error', fill: 0.45, width: 2.5 }),
		[`${id}Knot`]: polygon([cx, ky, cx - 7, ky + 10 * d, cx + 7, ky + 10 * d], {
			tone: 'error',
			fill: 0.8,
			width: 2
		})
	};
}

// ── Step 1: the balloon trick ───────────────────────────────────────────────
const HEAD = { x: 210, y: 290, r: 70 };
const B1 = { x: 430, y: 170 };

function trick(): Entities {
	const out: Entities = {
		shoulders: polygon([160, 362, 260, 362, 300, 430, 120, 430], {
			tone: 'teal',
			fill: 0.35,
			width: 2
		}),
		head: circle(HEAD.x, HEAD.y, HEAD.r, { tone: 'ink', filled: true }),
		eyeL: counter(HEAD.x - 22, HEAD.y - 5, { r: 5, tone: 'ink' }),
		eyeR: counter(HEAD.x + 22, HEAD.y - 5, { r: 5, tone: 'ink' })
	};
	for (let i = 0; i < 9; i++) {
		const a = ((-150 + 15 * i) * Math.PI) / 180;
		const bx = HEAD.x + HEAD.r * Math.cos(a);
		const by = HEAD.y + HEAD.r * Math.sin(a);
		// Lean each strand partly outward, partly towards the balloon.
		let dx = Math.cos(a) * 0.4 + (B1.x - bx) / Math.hypot(B1.x - bx, B1.y - by);
		let dy = Math.sin(a) * 0.4 + (B1.y - by) / Math.hypot(B1.x - bx, B1.y - by);
		const len = Math.hypot(dx, dy);
		dx /= len;
		dy /= len;
		out[`hair${i}`] = segment(bx, by, bx + 55 * dx, by + 55 * dy, { width: 2.5 });
	}
	Object.assign(out, balloon('b1', B1.x, B1.y, 50, 62, 'down'));
	out.b1String = segment(B1.x, B1.y + 72, B1.x + 15, 330, { width: 1.5, tone: 'muted' });
	out.b1L = text(B1.x, 88, 'rubbed on hair', { size: 17 });
	out.wall = rect(690, 70, 90, 360, { tone: 'muted', fill: 0.3, width: 2 });
	Object.assign(out, balloon('b2', 640, 215, 45, 56, 'down'));
	out.b2String = segment(640, 281, 655, 360, { width: 1.5, tone: 'muted' });
	out.b2L = text(640, 140, 'stuck!', { size: 17 });
	out.q = text(400, 40, 'Why does the balloon pull hair and stick to walls?', {
		size: 20,
		tone: 'unknown'
	});
	return out;
}

// ── Steps 2–3: zoomed-in hair and balloon ───────────────────────────────────
const HB = 50; // hair box left
const BB = 450; // balloon box left
const ROW_Y = [170, 280];

function zoom(rubbed: boolean): Entities {
	const out: Entities = {
		hairBox: rect(HB, 110, 300, 230, { fill: 0, width: 2.5 }),
		ballBox: rect(BB, 110, 300, 230, { tone: 'error', fill: 0.06, width: 2.5 }),
		hairT: text(HB + 150, 88, 'Hair (zoomed in)', { size: 18 }),
		ballT: text(BB + 150, 88, 'Balloon (zoomed in)', { size: 18 })
	};
	for (let i = 0; i < 6; i++) {
		const c = i % 3;
		const cy = ROW_Y[Math.floor(i / 3)]!;
		out[`hp${i}`] = charge(HB + 50 + 100 * c - 17, cy, '+');
		out[`hm${i}`] = charge(HB + 50 + 100 * c + 17, cy, '−');
		out[`bp${i}`] = charge(BB + 50 + 100 * c - 17, cy, '+');
		out[`bm${i}`] = charge(BB + 50 + 100 * c + 17, cy, '−');
	}
	if (rubbed) {
		out.hm0 = charge(BB + 100, 225, '−');
		out.hm4 = charge(BB + 200, 225, '−');
		out.move = segment(355, 225, 445, 225, {
			arrow: 'end',
			width: 3,
			tone: 'accent',
			label: '2 electrons'
		});
	}
	out.hairC = text(
		HB + 150,
		365,
		rubbed ? '6 plus, 4 minus: charge +2' : '6 plus, 6 minus: charge 0',
		{
			size: 17,
			tone: rubbed ? PLUS : 'ink'
		}
	);
	out.ballC = text(
		BB + 150,
		365,
		rubbed ? '6 plus, 8 minus: charge −2' : '6 plus, 6 minus: charge 0',
		{
			size: 17,
			tone: rubbed ? MINUS : 'ink'
		}
	);
	out.total = text(
		400,
		405,
		rubbed ? 'Total charge: +2 and −2 make 0' : 'Equal + and −: no overall charge',
		{ size: 20 }
	);
	return out;
}

// ── Step 4: two hanging balloons ────────────────────────────────────────────
const PIVOTS = [330, 470];
const THREAD = 200;
const SWING = 18; // degrees after the reveal

function hanging(revealed: boolean): Entities {
	const out: Entities = { rod: segment(240, 60, 560, 60, { width: 5 }) };
	const th = ((revealed ? SWING : 0) * Math.PI) / 180;
	PIVOTS.forEach((px, i) => {
		const side = i === 0 ? -1 : 1;
		const cx = px + side * THREAD * Math.sin(th);
		const cy = 60 + THREAD * Math.cos(th);
		const id = i === 0 ? 'hl' : 'hr';
		out[`${id}Thread`] = segment(px, 60, cx, cy - 62, { width: 1.5, tone: 'muted' });
		Object.assign(out, balloon(id, cx, cy, 42, 52, 'up'));
		const signs: [number, number][] = [
			[-15, -12],
			[15, -12],
			[0, 14]
		];
		signs.forEach(([dx, dy], k) => {
			out[`${id}S${k}`] = charge(cx + dx, cy + dy, '−', 9);
		});
		if (revealed)
			out[`${id}Push`] = segment(cx + side * 46, cy, cx + side * 106, cy, {
				arrow: 'end',
				width: 3,
				tone: 'accent',
				label: 'push'
			});
	});
	out.note = text(400, 365, 'both rubbed on hair', { size: 18 });
	return out;
}

// ── Step 5: the rule ────────────────────────────────────────────────────────
type Pair = 'mm' | 'pp' | 'pm' | 'mn';
const PAIRS: Record<
	Pair,
	{
		a: '+' | '−';
		b: '+' | '−' | '0';
		apart: boolean;
		len: number;
		rule: string;
		why: string;
		force: string;
	}
> = {
	mm: {
		a: '−',
		b: '−',
		apart: true,
		len: 80,
		rule: 'Like charges repel',
		why: 'both negative: they push each other apart',
		force: 'push apart'
	},
	pp: {
		a: '+',
		b: '+',
		apart: true,
		len: 80,
		rule: 'Like charges repel',
		why: 'both positive: they push each other apart',
		force: 'push apart'
	},
	pm: {
		a: '+',
		b: '−',
		apart: false,
		len: 80,
		rule: 'Unlike charges attract',
		why: 'one of each: they pull each other together',
		force: 'pull together'
	},
	mn: {
		a: '−',
		b: '0',
		apart: false,
		len: 40,
		rule: 'Charges pull on neutral things too',
		why: 'a weaker pull: you will see why in step 7',
		force: 'weak pull'
	}
};

/** Two balls at xa and xb (radius r) with equal and opposite force arrows of length len. */
function pairArrows(
	id: string,
	xa: number,
	xb: number,
	y: number,
	r: number,
	len: number,
	apart: boolean
) {
	const s = apart ? -1 : 1;
	return {
		[`${id}FA`]: segment(xa + s * (r + 4), y, xa + s * (r + 4 + len), y, {
			arrow: 'end',
			width: 3,
			tone: 'accent'
		}),
		[`${id}FB`]: segment(xb - s * (r + 4), y, xb - s * (r + 4 + len), y, {
			arrow: 'end',
			width: 3,
			tone: 'accent'
		})
	};
}

function rule(pair: Pair) {
	const p = PAIRS[pair];
	return {
		scene: {
			entities: {
				ballA: charge(250, 200, p.a, 32),
				ballB: charge(550, 200, p.b, 32),
				...pairArrows('r', 250, 550, 200, 32, p.len, p.apart),
				rule: text(400, 310, p.rule, { size: 24 }),
				why: text(400, 345, p.why, { size: 17, bold: false })
			}
		},
		metrics: { left: p.a, right: p.b, force: p.force }
	};
}

// ── Step 6: closer is stronger ──────────────────────────────────────────────
const PER_CM = 8;
/** How many times stronger than at 40 cm: (40/d)². */
const times = (d: number) => (40 / d) ** 2;
const timesText = (d: number) => String(Number(times(d).toPrecision(2)));

function closer(d: number) {
	const xa = 400 - (PER_CM * d) / 2;
	const xb = 400 + (PER_CM * d) / 2;
	return {
		scene: {
			entities: {
				ballA: charge(xa, 200, '−', 24),
				ballB: charge(xb, 200, '−', 24),
				...pairArrows('r', xa, xb, 200, 24, 12 * times(d), true),
				dist: segment(xa, 285, xb, 285, { arrow: 'both', width: 2, label: `${d} cm` }),
				read: text(400, 345, `push: ${timesText(d)} × as strong as at 40 cm`, { size: 20 })
			}
		},
		metrics: { left: '−', right: '−', force: `${timesText(d)} ×` }
	};
}

// ── Step 7: the neutral wall ────────────────────────────────────────────────
function wall(): Entities {
	const out: Entities = {
		...balloon('b1', 300, 230, 50, 62, 'down'),
		b1L: text(300, 145, 'balloon', { size: 17 }),
		wall: rect(420, 60, 340, 340, { tone: 'muted', fill: 0.15, width: 2 }),
		wallL: text(590, 40, 'wall (neutral)', { size: 17 })
	};
	const signs: [number, number][] = [
		[-18, -20],
		[18, -20],
		[-18, 15],
		[18, 15]
	];
	signs.forEach(([dx, dy], k) => {
		out[`bs${k}`] = charge(300 + dx, 230 + dy, '−', 10);
	});
	for (let i = 0; i < 12; i++) {
		const cx = 480 + 100 * (i % 3);
		const cy = 105 + 85 * Math.floor(i / 3);
		out[`wp${i}`] = charge(cx - 10, cy, '+', 12);
		out[`wm${i}`] = charge(cx + 16, cy, '−', 12);
	}
	out.pull = segment(356, 205, 412, 205, { arrow: 'end', width: 4, tone: 'result' });
	out.push = segment(244, 255, 222, 255, { arrow: 'end', width: 3, tone: 'muted' });
	out.k1 = text(40, 340, 'big pull: the + charges are closer', {
		size: 15,
		anchor: 'start',
		tone: 'result'
	});
	out.k2 = text(40, 366, 'small push: the − charges are farther', {
		size: 15,
		anchor: 'start',
		tone: 'muted'
	});
	return out;
}

// ── Step 8: the three rules ─────────────────────────────────────────────────
function rules(): Entities {
	const rows: ['+' | '−', '+' | '−' | '0', boolean, number, string][] = [
		['−', '−', true, 40, 'Like charges repel'],
		['+', '−', false, 40, 'Unlike charges attract'],
		['−', '0', false, 20, 'Charges pull neutral things too']
	];
	let out: Entities = {};
	rows.forEach(([a, b, apart, len, words], i) => {
		const y = 120 + 100 * i;
		out = {
			...out,
			[`a${i}`]: charge(110, y, a, 22),
			[`b${i}`]: charge(250, y, b, 22),
			...pairArrows(`k${i}`, 110, 250, y, 22, len, apart),
			[`w${i}`]: text(350, y, words, { size: 20, anchor: 'start' })
		};
	});
	return out;
}

const lesson: LessonInput = {
	id: 'electric-charge',
	title: 'Charge: why a rubbed balloon sticks',
	summary:
		'Rub a balloon on your hair and it pulls your hair up and sticks to the wall. Find the tiny charges behind the trick, and the rule they follow.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-is-a-force'],
	metrics: [
		{ key: 'left', label: 'Left: charge' },
		{ key: 'right', label: 'Right: charge' },
		{ key: 'force', label: 'Force' }
	],
	goals: [
		{
			text: 'Say that everything contains positive and negative charges, usually in equal numbers',
			step: 2
		},
		{
			text: 'Explain charging by rubbing as electrons moving, with the total charge unchanged',
			step: 3
		},
		{ text: 'Use the rule: like charges repel, unlike charges attract', step: 5 },
		{
			text: 'See that the force gets stronger as charges get closer, and use that to explain why a balloon sticks to a neutral wall',
			step: 7
		}
	],
	steps: [
		{
			short: 'The balloon trick',
			chapter: 'problem',
			title: 'Why does a rubbed balloon pull your hair?',
			body: [
				'Rub a balloon on your hair for a few seconds, then lift it a little away. Your hair <b>rises towards the balloon</b>, even though nothing touches it.',
				'Press the balloon against a wall and let go. It stays there. What is pulling on the hair and on the wall?'
			],
			callout: {
				kind: 'concept',
				text: 'A force is a push or a pull. Most forces need things to touch. This one works across a gap.'
			},
			changes: [
				'+ head with hair rising to a rubbed balloon',
				'+ a balloon stuck to the wall',
				'+ the question'
			],
			metrics: { left: '?', right: '?', force: '?' },
			scene: { entities: trick() }
		},
		{
			short: 'Plus and minus',
			chapter: 'explore',
			title: 'Everything holds plus and minus charges',
			body: [
				'All matter holds two kinds of <b>electric charge</b>: positive (+) and negative (−). The negative charges are carried by <b>electrons</b>, tiny light particles in the outer parts of every atom. The positive charges sit deep inside the atoms and stay put.',
				'Normally there are equal numbers of each. The + and − cancel out, so the hair and the balloon are <b>neutral</b>: no overall charge.'
			],
			callout: {
				kind: 'concept',
				text: 'Charge is measured in coulombs (C). One electron has a charge of $-1.6 \\times 10^{-19}$ C, so each sign in these pictures stands for billions of real charges.'
			},
			changes: [
				'− the balloon trick',
				'+ zoomed-in hair and balloon',
				'+ 6 plus and 6 minus in each'
			],
			metrics: { left: '0', right: '0', force: 'none' },
			scene: { entities: zoom(false) }
		},
		{
			short: 'Rubbing moves electrons',
			chapter: 'derive',
			title: 'Rubbing moves charge; it doesn’t make it',
			body: [
				'When you rub, the balloon’s rubber grabs some electrons from your hair. Here 2 electrons move across.',
				'Now count. The hair has 6 + and 4 −: overall <b>+2</b>, positive. The balloon has 6 + and 8 −: overall <b>−2</b>, negative. Add them: $(+2) + (-2) = 0$. The total is still 0, exactly as before you rubbed.'
			],
			callout: {
				kind: 'warn',
				text: 'Rubbing doesn’t create charge. It only moves electrons from one thing to the other, so the total stays the same. And it is the negative electrons that move; the positive charges never leave their atoms.'
			},
			changes: [
				'~ 2 electrons move from hair to balloon',
				'~ captions: +2 and −2',
				'~ total: still 0'
			],
			metrics: { left: '+2 (hair)', right: '−2 (balloon)', force: '?' },
			scene: { entities: zoom(true) }
		},
		{
			short: 'Two balloons',
			chapter: 'predict',
			title: 'What do two rubbed balloons do?',
			body: [
				'Rub two balloons on your hair and hang them side by side on threads. Both have picked up electrons. What happens?'
			],
			revealBody: [
				'They <b>push each other apart</b>. Both balloons gained electrons, so both are negative. Two charges of the same kind push away from each other.'
			],
			changes: [
				'+ two balloons on threads, both rubbed',
				'~ (after you answer) the threads swing apart'
			],
			metrics: { left: '−2', right: '−2', force: '?' },
			predict: {
				question: 'The two rubbed balloons…',
				choices: [
					{
						text: 'swing together and touch',
						hint: 'Both were rubbed on hair, so both picked up extra electrons. They have the same kind of charge.'
					},
					{ text: 'swing apart', correct: true },
					{
						text: 'hang straight down: charges only pull on hair and walls',
						hint: 'Charged things push or pull on each other too, even across a gap.'
					}
				]
			},
			scene: { entities: hanging(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: hanging(true) },
							metrics: { left: '−2', right: '−2', force: 'push apart' }
						}
					: {}
		},
		{
			short: 'The rule',
			chapter: 'explore',
			title: 'Like charges repel, unlike charges attract',
			body: [
				'Try each pair. Two charges of the same kind, both − or both +, <b>repel</b>: they push each other apart. A + and a − <b>attract</b>: they pull each other together.',
				'The last pair is a surprise. A charged ball also pulls on a neutral one, though more weakly. That is your hair and the wall.'
			],
			callout: {
				kind: 'tip',
				text: 'Each object feels its own force: the arrows are drawn on the ball they act on, equal in size and opposite in direction.'
			},
			changes: [
				'− balloons',
				'+ two charged balls with force arrows',
				'+ switch between four pairs'
			],
			metrics: rule('mm').metrics,
			interact: {
				kind: 'toggle',
				key: 'pair',
				label: 'Pair',
				value: 'mm',
				options: [
					{ value: 'mm', label: '− and −' },
					{ value: 'pp', label: '+ and +' },
					{ value: 'pm', label: '+ and −' },
					{ value: 'mn', label: '− and neutral' }
				]
			},
			scene: rule('mm').scene,
			live: (v) => {
				const k = String(v.pair);
				return rule(k === 'pp' || k === 'pm' || k === 'mn' ? k : 'mm');
			}
		},
		{
			short: 'Closer is stronger',
			chapter: 'explore',
			title: 'Halve the gap, four times the push',
			body: [
				'Drag the balls closer. The closer they are, the <b>harder they push</b>. Halve the distance from 40 cm to 20 cm and the push becomes 4 times as strong. Halve it again to 10 cm: 16 times.',
				'That is why the balloon lifts your hair from a few centimetres away, but not from across the room.'
			],
			callout: {
				kind: 'concept',
				text: 'Our model: each ball’s charge sits at its centre, and distance is measured centre to centre. A later lesson shows why halving the distance gives exactly 4 times the force.'
			},
			changes: ['− the pairs switch', '+ two negative balls with push arrows', '+ distance slider'],
			metrics: closer(40).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'd', label: 'Distance (cm)', min: 10, max: 40, step: 5, value: 40 }]
			},
			scene: closer(40).scene,
			live: (v) => closer(Number(v.d))
		},
		{
			short: 'The neutral wall',
			chapter: 'insight',
			title: 'Why the balloon sticks to a wall',
			body: [
				'The balloon’s extra electrons push the wall’s electrons <b>a tiny bit away</b>. They can’t leave their atoms, but each one shifts slightly. Now the wall’s + charges are a little closer to the balloon than its − charges.',
				'The near + charges pull on the balloon. The far − charges push it. Closer is stronger, so <b>the pull wins</b> and the balloon sticks. The hair is pulled up the same way.'
			],
			callout: {
				kind: 'tip',
				text: 'This is how a rubbed comb picks up bits of paper. So a pull doesn’t prove the other thing is charged. Only a push does.'
			},
			changes: [
				'− the two balls',
				'+ balloon beside a neutral wall',
				'+ shifted charges in the wall',
				'+ big pull and small push'
			],
			metrics: { left: '− (balloon)', right: '0 (wall)', force: 'pull: it sticks' },
			scene: { entities: wall() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Everything holds <b>positive and negative charges</b>, usually equal, so it is neutral.</li><li>Rubbing moves <b>electrons</b> (−) from one thing to another. The one that gains them turns negative, the other positive, and the total stays the same.</li><li><b>Like charges repel; unlike charges attract.</b></li><li>The force works across a gap, and gets stronger as the charges get closer: half the distance, 4 times the force.</li><li>A charged object pulls on neutral things by shifting their charges a little.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens when charges don’t stay put, but flow? That flow is an electric current.'
			},
			changes: ['− balloon and wall', '+ the three rules'],
			metrics: { left: '− or +', right: '−, + or 0', force: 'like repel, unlike attract' },
			scene: { entities: rules() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You rub a balloon on your hair, and the balloon gains electrons. Now…',
			choices: [
				{ text: 'the balloon is positive and your hair negative' },
				{ text: 'the balloon is negative and your hair positive', correct: true },
				{ text: 'both are negative' },
				{ text: 'both stay neutral' }
			],
			explain:
				'Electrons are negative, so the balloon becomes negative. Your hair lost them, so it is positive.'
		},
		{
			kind: 'choice',
			question: 'A negatively charged rod is held near a positively charged balloon. The balloon…',
			choices: [
				{ text: 'is pushed away' },
				{ text: 'is pulled towards the rod', correct: true },
				{ text: 'doesn’t move' },
				{ text: 'becomes neutral at once' }
			],
			explain: 'Unlike charges attract.'
		},
		{
			kind: 'choice',
			question: 'Two charges are moved to half the distance apart. The force between them becomes…',
			choices: [
				{ text: 'half as big' },
				{ text: 'twice as big' },
				{ text: '4 times as big', correct: true },
				{ text: 'the same' }
			],
			explain:
				'The force gets stronger as charges get closer: half the distance, 4 times the force.'
		}
	]
};

export default lesson;
