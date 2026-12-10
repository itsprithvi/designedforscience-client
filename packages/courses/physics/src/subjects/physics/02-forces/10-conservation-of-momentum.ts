import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-forces/10-conservation-of-momentum.md
 * No physics kit yet: carts are rects (width 50 + 20 units per kg) with circle
 * wheels; cart A keeps ids aB/aW1/aW2/aT and cart B bB/bW1/bW2/bT from step 2
 * to the recap so they slide between steps. Faint "before" carts (alpha 0.35)
 * use the prefixes ga/gb. Skaters are person counters (ids skA, skB), the
 * rifle a polygon and the bullet a counter. Forces are thick accent segments
 * with the tail on the cart they act on.
 *
 * Numbers: A 2 kg at 3 m/s + still B 1 kg → 6 kg·m/s → 2 m/s (pA 4, pB 2).
 * Crash: 20 N for 0.1 s = 2 kg·m/s each way. Slider: v = (6 + mB·uB)/(2 + mB).
 * Rifle 4 kg, bullet 0.01 kg at 400 m/s → 4 kg·m/s → recoil −1 m/s.
 * Skaters 40 kg at 3 m/s → 120 kg·m/s → 60 kg at 2 m/s.
 */

type Entities = Record<string, Entity>;

/** True-minus number, up to 2 decimals. */
const num = (v: number) => {
	const r = Math.round(v * 100) / 100;
	return r < 0 ? `−${-r}` : r === 0 ? '0' : String(r);
};
const isWhole = (v: number) => Math.abs(v - Math.round(v)) < 1e-9;
const kgms = (p: number) => (p === 0 ? '0' : `${num(p)} kg·m/s`);
/** A velocity label with its arrow: "3 m/s →", "← 1 m/s". */
const speedLabel = (v: number, still = 'still') => {
	if (Math.abs(v) < 1e-9) return still;
	const s = `${isWhole(v * 100) ? '' : '≈ '}${num(Math.abs(v))} m/s`;
	return v > 0 ? `${s} →` : `← ${s}`;
};

const force = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone: 'accent' });

// ── Carts ───────────────────────────────────────────────────────────────────
const cartW = (m: number) => 50 + 20 * m;

/** A cart centred at x with its wheels on the track at y. */
function cart(
	id: string,
	x: number,
	y: number,
	m: number,
	name: string,
	tone: Tone,
	alpha = 1
): Entities {
	const w = cartW(m);
	const o = alpha < 1 ? { alpha } : {};
	return {
		[`${id}B`]: rect(x - w / 2, y - 52, w, 36, { tone, fill: 0.75, width: 2, ...o }),
		[`${id}W1`]: circle(x - w / 2 + 14, y - 8, 8, { filled: true, ...o }),
		[`${id}W2`]: circle(x + w / 2 - 14, y - 8, 8, { filled: true, ...o }),
		[`${id}T`]: text(x, y - 34, `${name} · ${m} kg`, { size: 14, w: w - 8, ...o })
	};
}
const cartA = (x: number, y: number, id = 'a', alpha = 1) =>
	cart(id, x, y, 2, 'A', 'accent', alpha);
const cartB = (x: number, y: number, m = 1, id = 'b', alpha = 1) =>
	cart(id, x, y, m, 'B', 'teal', alpha);

/** A and B stuck together, the pair centred at x. */
function pair(x: number, y: number, mB = 1): Entities {
	const wA = cartW(2);
	const wB = cartW(mB);
	const left = x - (wA + wB) / 2;
	return { ...cartA(left + wA / 2, y), ...cartB(left + wA + wB / 2, y, mB) };
}

const track = (y: number, id = 'track') => ({
	[id]: segment(40, y, 760, y, { width: 4, tone: 'muted' })
});

// ── Steps 1 and 7: the skaters ──────────────────────────────────────────────
function skaters(apart: boolean, revealed: boolean): Entities {
	const ax = apart ? 230 : 350;
	const bx = apart ? 570 : 450;
	const shift = apart ? 0 : 50; // spread the speed labels while the skaters touch
	const e: Entities = {
		ice: segment(60, 340, 740, 340, { width: 4, tone: 'blue' }),
		skA: counter(ax, 290, { r: 50, style: 'person', tone: 'accent' }),
		skB: counter(bx, 302, { r: 38, style: 'person', tone: 'teal' }),
		skAm: text(ax, 222, 'A · 60 kg', { size: 17 }),
		skBm: text(bx, 246, 'B · 40 kg', { size: 17 }),
		skBv: text(bx + shift, 378, '3 m/s →', { size: 18, tone: 'given' }),
		skAv: revealed
			? text(ax - shift, 378, '← 2 m/s', { size: 18, tone: 'result' })
			: text(ax - shift, 378, '← ? m/s', { size: 18, tone: 'unknown' })
	};
	if (!apart)
		e.q = text(400, 70, 'They push apart. How fast does A go?', { size: 24, tone: 'unknown' });
	if (revealed)
		e.sums = text(400, 70, '$40 \\times 3 = 120$ and $60 \\times 2 = 120$', {
			size: 22,
			tone: 'result',
			w: 440
		});
	return e;
}

// ── Step 2: crash and stick ─────────────────────────────────────────────────
const T2 = 305;
function crash(revealed: boolean) {
	const e: Entities = { ...track(T2) };
	if (revealed) {
		Object.assign(e, pair(620, T2), {
			pairV: text(620, T2 - 70, '2 m/s →', { size: 18, tone: 'result' }),
			sums: panel(
				160,
				40,
				480,
				['before: $2 \\times 3 + 1 \\times 0 = 6$ kg·m/s', 'after: $(2 + 1) \\times 2 = 6$ kg·m/s'],
				{ title: 'Total momentum', size: 18 }
			)
		});
	} else {
		Object.assign(e, cartA(200, T2), cartB(480, T2), {
			aV: text(200, T2 - 70, '3 m/s →', { size: 18, tone: 'blue' }),
			bV: text(480, T2 - 70, 'still', { size: 18, tone: 'muted' }),
			q: text(400, 70, 'They hit and stick. How fast do they move then?', {
				size: 24,
				tone: 'unknown'
			})
		});
	}
	return {
		scene: { entities: e },
		metrics: revealed
			? { pA: kgms(4), pB: kgms(2), total: kgms(6) }
			: { pA: kgms(6), pB: '0', total: kgms(6) }
	};
}

// ── Step 3: the crash itself ────────────────────────────────────────────────
const duringCrash = (): Entities => ({
	...track(T2),
	...cartA(355, T2),
	...cartB(435, T2),
	fB: force(435, T2 - 52, 515, T2 - 52),
	fA: force(355, T2 - 52, 275, T2 - 52),
	fBL: text(520, T2 + 36, 'A pushes B: 20 N', { size: 17, tone: 'accent' }),
	fAL: text(270, T2 + 36, 'B pushes A: 20 N', { size: 17, tone: 'accent' }),
	sums: panel(
		140,
		40,
		520,
		[
			'on B: $Ft = 20 \\times 0.1 = +2$ kg·m/s',
			'on A: $Ft = -20 \\times 0.1 = -2$ kg·m/s',
			'total change: $+2 - 2 = 0$'
		],
		{ title: 'During the 0.1 s crash', size: 18, highlight: 2 }
	)
});

// ── Steps 4 and 5: before and after ─────────────────────────────────────────
const BEFORE = 200;
const AFTER = 400;
const fmtU = (u: number) => (u < 0 ? `(${num(u)})` : num(u));

function beforeAfter(mB: number, uB: number) {
	const total = 6 + mB * uB;
	const M = 2 + mB;
	const v = total / M;
	const exact = isWhole(v * 100);
	const bX = 540;
	const e: Entities = {
		...track(BEFORE, 'trackB'),
		...track(AFTER),
		...cartA(200, BEFORE, 'ga', 0.35),
		...cartB(bX, BEFORE, mB, 'gb', 0.35),
		gaV: text(200, BEFORE - 70, '3 m/s →', { size: 17, tone: 'blue' }),
		gbV: text(bX, BEFORE - 70, speedLabel(uB), { size: 17, tone: uB === 0 ? 'muted' : 'blue' }),
		totB: text(
			400,
			60,
			`Before: total = $2 \\times 3 + ${mB} \\times ${fmtU(uB)} = ${num(total)}$ kg·m/s`,
			{ size: 19, w: 600 }
		),
		...pair(400, AFTER, mB),
		pairV: text(400, AFTER - 70, speedLabel(v, 'stopped'), {
			size: 17,
			tone: v === 0 ? 'muted' : 'result'
		}),
		totA: text(
			400,
			265,
			`After: total = $${M} \\times ${fmtU(Math.round(v * 100) / 100)} ${exact ? '=' : '\\approx'} ${num(total)}$ kg·m/s`,
			{ size: 19, w: 600 }
		)
	};
	return {
		scene: { entities: e },
		metrics: { pA: kgms(2 * v), pB: kgms(mB * v), total: kgms(total) }
	};
}

// ── Step 6: recoil ──────────────────────────────────────────────────────────
const recoil = (): Entities => ({
	rifle: polygon([200, 162, 262, 148, 470, 148, 470, 162, 300, 162, 286, 204, 226, 210, 200, 194], {
		tone: 'given',
		fill: 0.6,
		width: 2
	}),
	rifleM: text(300, 236, 'A · 4 kg', { size: 17 }),
	rifleV: text(300, 264, '← 1 m/s', { size: 18, tone: 'result' }),
	shot: segment(476, 155, 626, 155, { width: 2, dashed: true, tone: 'muted' }),
	bullet: counter(640, 155, { r: 9, tone: 'accent' }),
	bulletM: text(640, 122, 'B · 10 g', { size: 17 }),
	bulletV: text(660, 155, '400 m/s →', { size: 18, anchor: 'start', tone: 'blue' }),
	sums: panel(
		150,
		285,
		500,
		[
			'bullet: $0.01 \\times 400 = +4$ kg·m/s',
			'rifle: $4 \\times v = -4$ kg·m/s',
			'so $v = -4 \\div 4 = -1$ m/s'
		],
		{ title: 'Before: nothing moves, total = 0', size: 18, lineH: 32, highlight: 2 }
	)
});

const lesson: LessonInput = {
	id: 'conservation-of-momentum',
	title: 'Collisions: momentum is never lost',
	summary:
		'Carts crash, guns kick back and skaters push apart. One rule predicts how fast everything moves afterwards.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['momentum', 'newtons-third-law'],
	metrics: [
		{ key: 'pA', label: 'Momentum of A' },
		{ key: 'pB', label: 'Momentum of B' },
		{ key: 'total', label: 'Total momentum' }
	],
	goals: [
		{ text: 'Find the speed after two carts collide and stick', step: 2 },
		{ text: 'Explain with Newton’s third law why the total momentum cannot change', step: 3 },
		{
			text: 'State the rule: total momentum before = total momentum after, when no outside force acts',
			step: 4
		},
		{ text: 'Use it when things start at rest and fly apart: recoil and push-offs', step: 7 }
	],
	steps: [
		{
			short: 'Push apart on ice',
			chapter: 'problem',
			title: 'How fast does the big skater slide away?',
			body: [
				'Two skaters stand still on smooth ice, palms together. A has a mass of 60 kg, B has 40 kg. They push each other apart.',
				'B slides away to the right at 3 m/s. A slides away to the left. <b>How fast does A go?</b> By the end of this lesson you can work it out.'
			],
			changes: ['+ two skaters on ice', '+ the question'],
			metrics: { pA: '?', pB: '?', total: '?' },
			scene: { entities: skaters(false, false) }
		},
		{
			short: 'Crash and stick',
			chapter: 'predict',
			title: 'Two carts crash and stick together',
			body: [
				'Cart A has a mass of 2 kg and rolls at 3 m/s. Cart B, 1 kg, stands still. There is sticky tape on their bumpers, so when they hit, they stay stuck and roll on together. (Ignore friction from the track.)'
			],
			revealBody: [
				'They roll on at <b>2 m/s</b>. Before the crash, the momentum was $2 \\times 3 = 6$ kg·m/s (B had none). After, 3 kg moves at 2 m/s: $3 \\times 2 = 6$ kg·m/s. <b>The total momentum is the same.</b>'
			],
			changes: [
				'− skaters',
				'+ cart A rolling at 3 m/s',
				'+ cart B standing still',
				'~ (after you answer) the carts stuck together at 2 m/s'
			],
			metrics: crash(false).metrics,
			predict: {
				question: 'Stuck together, the two carts roll on at…',
				choices: [
					{
						text: '3 m/s: A keeps its speed',
						hint: 'To get B moving, A has to push it, and B pushes back on A. That slows A down.'
					},
					{ text: '2 m/s', correct: true },
					{
						text: '1.5 m/s: the speed is shared out',
						hint: 'Halving would be right if the carts had the same mass. A has twice B’s mass, so the pair keeps more of A’s speed. Compare $m \\times v$ before and after.'
					},
					{
						text: '0 m/s: they stop',
						hint: 'Nothing outside the carts pushes them backwards. Where would A’s motion go?'
					}
				]
			},
			scene: crash(false).scene,
			live: ({ revealed }) => crash(revealed === true)
		},
		{
			short: 'Equal and opposite',
			chapter: 'derive',
			title: 'Why the total can’t change',
			body: [
				'During the crash, A pushes B forwards. By Newton’s third law, B pushes A backwards with a force just as big, here 20 N, and for <b>exactly the same time</b>, 0.1 s.',
				'Force × time is the change in momentum. B gains $20 \\times 0.1 = 2$ kg·m/s; A loses 2 kg·m/s. A goes from 6 to 4, B from 0 to 2. Whatever one gains, the other loses, so <b>the total stays 6</b>.'
			],
			changes: [
				'− question and panel',
				'+ the two pushes during the crash',
				'+ impulse on each cart'
			],
			metrics: { pA: kgms(4), pB: kgms(2), total: kgms(6) },
			scene: { entities: duringCrash() }
		},
		{
			short: 'The rule',
			chapter: 'insight',
			title: 'Total momentum before = total momentum after',
			body: [
				'This works for every collision, not only these carts. Each object’s momentum changes, but the pushes come in equal and opposite pairs, so the changes always cancel.',
				'<b>The total momentum before = the total momentum after</b>, as long as nothing outside the objects pushes on them. This rule is called the <b>conservation of momentum</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A group of objects with no outside force on them is called an isolated (or closed) system. On a real track, friction is an outside force, so the carts slowly lose momentum. During the short crash itself, friction hardly matters.'
			},
			changes: ['− the pushes', '+ before and after side by side'],
			metrics: beforeAfter(1, 0).metrics,
			scene: beforeAfter(1, 0).scene
		},
		{
			short: 'Change cart B',
			chapter: 'explore',
			title: 'Try it: any mass, any direction',
			body: [
				'Change B’s mass and its velocity before the crash. A negative velocity means B rolls towards A. A is still 2 kg at 3 m/s. They still stick.',
				'Whatever you pick, the total after equals the total before. Can you make the stuck pair stop dead?'
			],
			callout: {
				kind: 'tip',
				text: 'The pair stops when the total before is zero: for example B = 2 kg at −3 m/s, or 3 kg at −2 m/s. Then $6 + (-6) = 0$.'
			},
			changes: ['+ sliders for B’s mass and velocity', '~ B and the stuck pair follow the sliders'],
			metrics: beforeAfter(1, 0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'mB', label: 'B’s mass (kg)', min: 1, max: 6, step: 1, value: 1 },
					{
						key: 'uB',
						label: 'B’s velocity (m/s), + is right',
						min: -3,
						max: 3,
						step: 1,
						value: 0
					}
				]
			},
			scene: beforeAfter(1, 0).scene,
			live: (v) => beforeAfter(Math.round(Number(v.mB)), Math.round(Number(v.uB)))
		},
		{
			short: 'Recoil',
			chapter: 'insight',
			title: 'A rifle kicks back',
			body: [
				'A 4 kg rifle fires a 10 g (0.01 kg) bullet at 400 m/s. Before the shot nothing moves, so the total momentum is <b>zero</b>.',
				'The bullet gets $0.01 \\times 400 = 4$ kg·m/s forwards. For the total to stay zero, the rifle must get 4 kg·m/s backwards: $4 \\times v = -4$, so $v = -1$ m/s. That backward kick is called <b>recoil</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A total of zero does not mean nothing moves. It means the momentum to the right and the momentum to the left cancel out.'
			},
			changes: ['− carts', '+ a rifle and its bullet', '+ the recoil worked out'],
			metrics: { pA: kgms(-4), pB: kgms(4), total: '0' },
			scene: { entities: recoil() }
		},
		{
			short: 'Back to the skaters',
			chapter: 'predict',
			title: 'Now you can answer the skaters',
			body: [
				'Before they push, neither skater moves, so the total momentum is zero. B, 40 kg, slides right at 3 m/s. A has a mass of 60 kg. Type A’s speed.'
			],
			revealBody: [
				'B has $40 \\times 3 = 120$ kg·m/s to the right, so A needs 120 kg·m/s to the left: $60 \\times v = 120$, and <b>$v = 2$ m/s</b>.',
				'Both skaters feel the same push for the same time, so they get the same momentum. The heavier one moves off more slowly.'
			],
			changes: ['− rifle', '+ the skaters, pushed apart', '~ (after you answer) A’s speed'],
			metrics: { pA: '?', pB: kgms(120), total: '0' },
			interact: {
				kind: 'input',
				prompt: 'How fast does A slide away, in m/s?',
				answer: 2,
				tolerance: 0.01,
				hints: [
					{
						values: [4.5],
						text: 'That is 60 × 3 ÷ 40: the masses are the wrong way round. A has 120 kg·m/s and a mass of 60 kg.'
					},
					{
						values: [3],
						text: 'Same speed would mean A had more momentum than B. A is heavier, so it must be slower.'
					},
					{ values: [-2], text: 'Right size and direction! Speed has no sign: type 2.' }
				],
				otherHint:
					'Start with B: $40 \\times 3 = 120$ kg·m/s to the right. A must have the same amount to the left. Divide by A’s mass.'
			},
			scene: { entities: skaters(true, false) },
			live: ({ revealed }) => ({
				scene: { entities: skaters(true, revealed === true) },
				metrics: { pA: revealed === true ? kgms(-120) : '?', pB: kgms(120), total: '0' }
			})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a collision, the two objects push on each other with equal and opposite forces for the same time.</li><li>So the momentum one gains, the other loses.</li><li><b>Total momentum before = total momentum after</b>, when no outside force acts.</li><li>Carts that stick together share one velocity: total momentum ÷ total mass.</li><li>Things that start at rest and push apart (a rifle and bullet, two skaters) move off with equal and opposite momentum.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: you push a drawing pin into a board. Why does the point go in, but the flat end doesn’t hurt your thumb?'
			},
			changes: ['− skaters', '+ stuck carts', '+ recap card'],
			metrics: { pA: kgms(4), pB: kgms(2), total: kgms(6) },
			scene: {
				entities: {
					...track(AFTER),
					...pair(400, AFTER),
					pairV: text(400, AFTER - 70, '2 m/s →', { size: 17, tone: 'result' }),
					rules: panel(
						40,
						30,
						720,
						[
							'total momentum before = total momentum after',
							'why: equal and opposite pushes for the same time',
							'stuck together: $v$ = total momentum ÷ total mass',
							'from rest: equal and opposite momentum, total 0'
						],
						{ title: 'Rules', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 2 kg cart moving at 6 m/s hits a still 1 kg cart, and they stick together. How fast do they move off, in m/s?',
			answer: 4,
			unit: 'm/s',
			explain: 'Total momentum = 2 × 6 = 12 kg·m/s, shared by 3 kg: 12 ÷ 3 = 4 m/s.'
		},
		{
			kind: 'choice',
			question: 'A 4 kg rifle fires a 0.01 kg bullet at 400 m/s. The rifle recoils at…',
			choices: [
				{ text: '400 m/s backwards' },
				{ text: '1 m/s backwards', correct: true },
				{ text: '4 m/s backwards' },
				{ text: '0 m/s' }
			],
			explain:
				'Bullet momentum = 0.01 × 400 = 4 kg·m/s, so the rifle gets 4 kg·m/s backwards: 4 ÷ 4 = 1 m/s.'
		}
	]
};

export default lesson;
