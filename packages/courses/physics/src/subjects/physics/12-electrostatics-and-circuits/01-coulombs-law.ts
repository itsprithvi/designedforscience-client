import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-electrostatics-and-circuits/01-coulombs-law.md
 * No physics kit yet: a charged ball is a counter with "+" or "−" inside
 * (red / blue), forces are arrow segments 35 scene units per newton. Scene
 * scale 14 units per cm, pairs centred on x = 220. Persistent ids: a, b (the
 * main pair) with aQ/bQ (charge labels), aF/bF (arrows), aL/bL (force labels),
 * dist/distL (distance marker); c, d for the 20 cm pair in step 2.
 *
 * k = 9.0 × 10⁹ N m²/C². Two 1 μC charges: 5 cm → 3.6 N, 10 cm → 0.9 N,
 * 15 cm → 0.4 N, 20 cm → 0.225 N, 25 cm → 0.144 N. 3 μC and 1 μC at 10 cm → 2.7 N.
 */

type Entities = Record<string, Entity>;

const K = 9.0e9; // N m²/C²
const G_NEWTON = 6.674e-11;
const MICRO = 1e-6;
const CENTRE = 220;
const PX = 14; // scene units per cm
const N_PX = 35; // arrow scene units per newton

/** Force in newtons between charges of q1, q2 μC, r cm apart (positive = repel). */
const coulomb = (q1: number, q2: number, r: number) =>
	(K * q1 * MICRO * q2 * MICRO) / (r / 100) ** 2;
/** "0.9 N", "0.225 N", "3.6 N" */
const newtons = (f: number) => `${Number(Math.abs(f).toFixed(3))} N`;
/** "+1 μC", "−1 μC" */
const micro = (q: number) => `${q > 0 ? '+' : '−'}${Math.abs(q)} μC`;

interface Ball {
	q: number;
	r?: number;
}

interface PairOpts {
	/** Draw force arrows (otherwise "?" marks where they will go). */
	arrows?: boolean;
	/** Prefix for ids: '' → a, b; 'low' → c, d. */
	lower?: boolean;
	/** Extra text after each charge label (e.g. ", 1 g"). */
	under?: string;
	/** Force label override. */
	label?: string;
}

/** A pair of charged balls r cm apart at height y, with arrows, labels and a distance marker. */
function pair(A: Ball, B: Ball, r: number, y: number, o: PairOpts = {}): Entities {
	const [ia, ib] = o.lower ? ['c', 'd'] : ['a', 'b'];
	const xa = CENTRE - (r * PX) / 2;
	const xb = CENTRE + (r * PX) / 2;
	const ra = A.r ?? 16;
	const rb = B.r ?? 16;
	const f = coulomb(A.q, B.q, r);
	const len = Math.abs(f) * N_PX;
	const dir = f > 0 ? 1 : -1; // +1: arrows point outward (repel)
	const out: Entities = {
		[ia]: counter(xa, y, { r: ra, tone: A.q > 0 ? 'error' : 'blue', text: A.q > 0 ? '+' : '−' }),
		[ib]: counter(xb, y, { r: rb, tone: B.q > 0 ? 'error' : 'blue', text: B.q > 0 ? '+' : '−' }),
		[`${ia}Q`]: text(xa, y - ra - 18, micro(A.q) + (o.under ?? ''), { size: 15, tone: 'muted' }),
		[`${ib}Q`]: text(xb, y - rb - 18, micro(B.q) + (o.under ?? ''), { size: 15, tone: 'muted' }),
		[`${ia}D`]: segment(xa, y + 60, xb, y + 60, { width: 1.5, arrow: 'both', tone: 'muted' }),
		[`${ia}DL`]: text(CENTRE, y + 80, `${r} cm`, { size: 15, tone: 'muted' })
	};
	if (o.arrows) {
		// Outward arrows start at the ball's outer edge; inward ones at its inner edge.
		const aStart = dir > 0 ? xa - ra : xa + ra;
		const bStart = dir > 0 ? xb + rb : xb - rb;
		out[`${ia}F`] = segment(aStart, y, aStart - dir * len, y, {
			width: 3,
			arrow: 'end',
			tone: 'error'
		});
		out[`${ib}F`] = segment(bStart, y, bStart + dir * len, y, {
			width: 3,
			arrow: 'end',
			tone: 'error'
		});
		const lbl = o.label ?? newtons(f);
		const clamp = (x: number) => Math.min(410, Math.max(50, x));
		out[`${ia}L`] = text(clamp(aStart - (dir * len) / 2), y + 30, lbl, { size: 15, tone: 'error' });
		out[`${ib}L`] = text(clamp(bStart + (dir * len) / 2), y + 30, lbl, { size: 15, tone: 'error' });
	} else {
		out[`${ia}L`] = text(xa - ra - 24, y, '?', { size: 30, tone: 'unknown' });
		out[`${ib}L`] = text(xb + rb + 24, y, '?', { size: 30, tone: 'unknown' });
	}
	return out;
}

const ONE: Ball = { q: 1 };
const metricsOf = (q1: number, q2: number, r: number, force: string | number) => ({
	q1: micro(q1),
	q2: micro(q2),
	r: `${r} cm`,
	force
});

// ── Step 2: twice as far ────────────────────────────────────────────────────
function twiceAsFar(revealed: boolean) {
	return {
		scene: {
			entities: {
				...pair(ONE, ONE, 10, 120, { arrows: true }),
				...pair(ONE, ONE, 20, 300, { lower: true, arrows: revealed }),
				t10: text(610, 120, `10 cm: ${newtons(coulomb(1, 1, 10))} each`, { size: 20 }),
				t20: text(
					610,
					300,
					revealed ? `20 cm: 0.9 ÷ 4 = ${newtons(coulomb(1, 1, 20))}` : '20 cm: ? N each',
					{ size: 20, tone: revealed ? 'result' : 'unknown' }
				)
			}
		},
		metrics: metricsOf(1, 1, 20, revealed ? newtons(coulomb(1, 1, 20)) : '?')
	};
}

// ── Step 3: slide them apart ────────────────────────────────────────────────
const GF: Frame = { x: 460, y: 60, w: 300, h: 300, xmin: 0, xmax: 25, ymin: 0, ymax: 4 };

function slide(r: number) {
	const f = coulomb(1, 1, r);
	return {
		scene: {
			entities: {
				...pair(ONE, ONE, r, 200, { arrows: true }),
				graph: axes(GF, { xstep: 5, ystep: 1, xlabel: 'distance (cm)', ylabel: 'force (N)' }),
				curve: plot(
					GF,
					sample(GF, (x) => coulomb(1, 1, x), 120, 4.75, 25),
					{ tone: 'error' }
				),
				now: point(GF, r, f, { tone: 'result', guides: true }),
				read: text(660, 36, `${r} cm → ${newtons(f)}`, { size: 20, tone: 'result' })
			}
		},
		metrics: metricsOf(1, 1, r, newtons(f))
	};
}

// ── Step 5: big and small ───────────────────────────────────────────────────
const BIG: Ball = { q: 3, r: 22 };

function bigSmall(revealed: boolean) {
	const f = coulomb(3, 1, 10);
	const out: Entities = {
		...pair(BIG, ONE, 10, 200, { arrows: revealed }),
		ask: text(620, 110, 'Which ball is pushed harder?', { size: 20 })
	};
	if (revealed)
		out.work = panel(
			470,
			160,
			300,
			[
				'$F = \\dfrac{9.0 \\times 10^9 \\times 3 \\times 10^{-6} \\times 1 \\times 10^{-6}}{0.10^2}$',
				`$= ${Number(f.toFixed(2))}\\ \\text{N}$ on each ball`
			],
			{ size: 16, highlight: 1 }
		);
	return {
		scene: { entities: out },
		metrics: metricsOf(3, 1, 10, revealed ? newtons(f) : '?')
	};
}

// ── Step 6: push or pull ────────────────────────────────────────────────────
type Signs = 'pp' | 'pm' | 'mm';
const SIGNS: Record<Signs, [number, number]> = { pp: [1, 1], pm: [1, -1], mm: [-1, -1] };

function signs(key: Signs) {
	const [q1, q2] = SIGNS[key];
	const repel = q1 * q2 > 0;
	return {
		scene: {
			entities: {
				...pair({ q: q1 }, { q: q2 }, 10, 200, { arrows: true }),
				kind: text(CENTRE, 110, repel ? 'push apart' : 'pull together', {
					size: 22,
					tone: 'result'
				}),
				sg: panel(470, 140, 300, ['$q_1 q_2 > 0$: push apart', '$q_1 q_2 < 0$: pull together'], {
					title: 'Signs',
					size: 17,
					highlight: repel ? 0 : 1
				})
			}
		},
		metrics: metricsOf(q1, q2, 10, newtons(coulomb(q1, q2, 10)))
	};
}

// ── Step 7: against gravity ─────────────────────────────────────────────────
const F_ELEC = coulomb(1, 1, 10); // 0.9 N
const F_GRAV = (G_NEWTON * 1e-3 * 1e-3) / 0.1 ** 2; // 6.7e-15 N
const RATIO = F_ELEC / F_GRAV; // 1.3e14

/** "6.7 \\times 10^{-15}" */
function sci(v: number, d = 1) {
	const e = Math.floor(Math.log10(Math.abs(v)));
	return `${(v / 10 ** e).toFixed(d)} \\times 10^{${e}}`;
}

const lesson: LessonInput = {
	id: 'coulombs-law',
	title: 'Coulomb’s law',
	summary:
		'Two charged balls push each other apart. Move them twice as far apart and the push drops to a quarter. Find the law behind it, and how it compares with gravity.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['electric-charge', 'universal-gravitation'],
	metrics: [
		{ key: 'q1', label: 'Charge A' },
		{ key: 'q2', label: 'Charge B' },
		{ key: 'r', label: 'Distance' },
		{ key: 'force', label: 'Force' }
	],
	goals: [
		{ text: 'Predict that twice the distance gives a quarter of the force', step: 2 },
		{ text: 'Explore how the force falls with distance: the inverse-square law', step: 3 },
		{ text: 'Use $F = k\\dfrac{q_1 q_2}{r^2}$, with units, to find a force', step: 4 },
		{
			text: 'Know that both charges feel the same size of force, and like charges repel while unlike charges attract',
			step: 6
		},
		{ text: 'Compare the electric force with gravity', step: 7 }
	],
	steps: [
		{
			short: 'Two charged balls',
			chapter: 'problem',
			title: 'How hard do two charges push?',
			body: [
				'Two tiny metal balls each carry a charge of +1 μC (a microcoulomb, a millionth of a coulomb). Their centres are 10 cm apart, in air.',
				'Like charges repel, so each ball is pushed away from the other. <b>How hard do they push, and how does the push change with distance?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Charge is measured in coulombs (C). Rubbing a balloon on your hair moves about 0.1 μC, so 1 μC is a lot of charge for a small ball.'
			},
			changes: ['+ two +1 μC balls, 10 cm apart', '+ distance marker', '+ the question'],
			metrics: metricsOf(1, 1, 10, '?'),
			scene: {
				entities: {
					...pair(ONE, ONE, 10, 200),
					q1: text(600, 170, 'How hard do they push?', { size: 22 }),
					q2: text(600, 210, 'And if they are farther apart?', { size: 20, tone: 'muted' })
				}
			}
		},
		{
			short: 'Twice as far',
			chapter: 'predict',
			title: 'Move them twice as far apart',
			body: [
				'Coulomb measured forces like these with a very fine twisting balance. At 10 cm, each ball is pushed with 0.9 N, about the weight of a 90 g apple.',
				'Now move the balls to 20 cm apart, twice as far. What is the push now?'
			],
			revealBody: [
				`<b>A quarter</b>: 0.9 N ÷ 4 = ${newtons(coulomb(1, 1, 20))}. Twice the distance gives one quarter of the force.`
			],
			callout: {
				kind: 'warn',
				text: 'Twice as far does not halve the force. It divides it by $2 \\times 2 = 4$. Three times as far divides it by 9.'
			},
			changes: [
				'~ the first pair moves up and gets force arrows',
				'+ a second pair, 20 cm apart',
				'~ (after you answer) + its arrows, ¼ as long'
			],
			metrics: twiceAsFar(false).metrics,
			predict: {
				question: 'At 20 cm, each ball is pushed with…',
				choices: [
					{
						text: '0.45 N: half as much',
						hint: 'Close, but the force falls faster than that. Think of how gravity fades with distance.'
					},
					{ text: '0.225 N: a quarter as much', correct: true },
					{
						text: '0.9 N: the charges haven’t changed',
						hint: 'The charges are the same, but the distance matters too: closer charges push harder.'
					},
					{
						text: '0 N: too far apart to feel anything',
						hint: 'The force gets weaker with distance, but it never switches off completely.'
					}
				]
			},
			scene: twiceAsFar(false).scene,
			live: ({ revealed }) => twiceAsFar(revealed === true)
		},
		{
			short: 'Slide them apart',
			chapter: 'explore',
			title: 'The inverse-square law',
			body: [
				'Drag the slider from 5 cm to 25 cm. The force drops very fast as the balls move apart, and grows very fast as they come close.',
				'Try 5 cm: 3.6 N, four times the force at 10 cm. Try 15 cm: 0.4 N, one ninth of it. The force goes as <b>one over the distance squared</b>, $F \\propto \\dfrac{1}{r^2}$. This is called an <b>inverse-square law</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Every arrow is drawn to scale. At 25 cm the arrows are tiny: 0.144 N.'
			},
			changes: ['− second pair', '+ graph of force against distance', '+ distance slider'],
			metrics: slide(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'r', label: 'Distance (cm)', min: 5, max: 25, step: 1, value: 10 }]
			},
			scene: slide(10).scene,
			live: (v) => slide(Number(v.r))
		},
		{
			short: 'The law',
			chapter: 'derive',
			title: 'Coulomb’s law',
			body: [
				'Why one over $r^2$? Think of the charge’s push spreading out evenly in every direction, over a sphere around it. A sphere twice as big has <b>four times the area</b>, so the push is spread four times as thin. Gravity spreads in the same way, and has the same $1/r^2$.',
				'The force also grows with each charge. Together: $F = k\\,\\dfrac{q_1 q_2}{r^2}$, with $k = 9.0 \\times 10^9\\ \\text{N m}^2/\\text{C}^2$. Put in $q$ in coulombs and $r$ in metres: two 1 μC charges 0.10 m apart give 0.9 N.'
			],
			callout: {
				kind: 'concept',
				text: 'Units: $\\dfrac{\\text{N m}^2}{\\text{C}^2} \\times \\dfrac{\\text{C} \\times \\text{C}}{\\text{m}^2} = \\text{N}$. You will also see $k$ written as $\\dfrac{1}{4\\pi\\varepsilon_0}$, with $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\text{C}^2/(\\text{N m}^2)$, the permittivity of free space.'
			},
			changes: ['− graph and ball B', '+ two spheres, r and 2r', '+ Coulomb’s law working'],
			metrics: metricsOf(1, 1, 10, newtons(F_ELEC)),
			scene: {
				entities: {
					a: counter(200, 230, { r: 16, tone: 'error', text: '+' }),
					aQ: text(200, 196, micro(1), { size: 15, tone: 'muted' }),
					s1: circle(200, 230, 60, { dashed: true, tone: 'muted' }),
					s2: circle(200, 230, 120, { dashed: true, tone: 'muted' }),
					rad: segment(216, 230, 320, 230, { width: 2, tone: 'muted' }),
					radR: text(245, 248, '$r$', { size: 18, tone: 'accent' }),
					rad2: text(295, 248, '$2r$', { size: 18, tone: 'accent' }),
					rTick: segment(260, 222, 260, 238, { width: 2, tone: 'muted' }),
					area: text(200, 390, 'twice as far: 4 × the area', { size: 18 }),
					law: panel(
						420,
						70,
						350,
						[
							'$F = k\\,\\dfrac{q_1 q_2}{r^2}$',
							'$k = 9.0 \\times 10^9\\ \\text{N m}^2/\\text{C}^2$',
							'$F = \\dfrac{9.0 \\times 10^9 \\times (1 \\times 10^{-6})^2}{0.10^2}$',
							`$F = ${Number(F_ELEC.toFixed(3))}\\ \\text{N}$ ✓`
						],
						{ title: 'Coulomb’s law', size: 18, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Big and small',
			chapter: 'predict',
			title: 'Which ball feels the bigger force?',
			body: [
				'Now give ball A three times the charge: +3 μC. Ball B still has +1 μC. They are 10 cm apart. Which ball feels the bigger force?'
			],
			revealBody: [
				'<b>Both feel 2.7 N</b>, in opposite directions. The formula uses $q_1 \\times q_2$, and $3 \\times 1$ is the same whichever ball you are looking at.',
				'This is Newton’s third law: when A pushes B, B pushes A back just as hard.'
			],
			changes: [
				'− spheres and working',
				'~ ball A grows to +3 μC',
				'~ (after you answer) + equal arrows, 2.7 N each'
			],
			metrics: bigSmall(false).metrics,
			predict: {
				question: 'Which ball feels the bigger force?',
				choices: [
					{
						text: 'the +1 μC ball: the bigger charge pushes harder',
						hint: 'Every push comes in a pair. If A pushes B, B pushes A back.'
					},
					{
						text: 'the +3 μC ball: it has more charge for the force to act on',
						hint: 'Look at the formula: it has $q_1 \\times q_2$, the same number for both balls.'
					},
					{ text: 'both feel the same force', correct: true }
				]
			},
			scene: bigSmall(false).scene,
			live: ({ revealed }) => bigSmall(revealed === true)
		},
		{
			short: 'Push or pull',
			chapter: 'explore',
			title: 'Like charges repel, unlike charges attract',
			body: [
				'Switch between the three pairs. Two positive charges push apart. Two negative charges push apart too. A positive and a negative charge pull together.',
				'The size is 0.9 N every time. Only the <b>direction</b> changes. In the formula, a positive $q_1 q_2$ means a push apart, and a negative one means a pull together.'
			],
			changes: [
				'− the panel from step 5',
				'~ both balls back to 1 μC',
				'+ three sign pairs to switch between'
			],
			metrics: signs('pp').metrics,
			interact: {
				kind: 'toggle',
				key: 'signs',
				label: 'Charges',
				value: 'pp',
				options: [
					{ value: 'pp', label: '+ and +' },
					{ value: 'pm', label: '+ and −' },
					{ value: 'mm', label: '− and −' }
				]
			},
			scene: signs('pp').scene,
			live: (v) => {
				const k = String(v.signs);
				return signs(k === 'pm' || k === 'mm' ? k : 'pp');
			}
		},
		{
			short: 'Against gravity',
			chapter: 'insight',
			title: 'Far stronger than gravity',
			body: [
				`Each ball has a mass of 1 g. Gravity pulls them together too, with Newton’s law of gravitation, $F = G\\dfrac{m_1 m_2}{r^2}$. Same shape of law, but the gravity is only $${sci(F_GRAV)}$ N.`,
				'The electric push is about <b>$10^{14}$ times stronger</b>. So why don’t we feel electric forces all the time? Because almost everything carries equal amounts of + and − charge, and their pushes and pulls cancel.'
			],
			callout: {
				kind: 'insight',
				text: 'Between the electron and proton in a hydrogen atom, the electric force is about $2 \\times 10^{39}$ times the gravity. Gravity only wins for huge, neutral things like planets.'
			},
			changes: ['− signs panel', '+ mass labels', '+ comparison with gravity'],
			metrics: metricsOf(1, 1, 10, newtons(F_ELEC)),
			scene: {
				entities: {
					...pair(ONE, ONE, 10, 200, { arrows: true, under: ', 1 g' }),
					cmp: panel(
						450,
						110,
						320,
						[
							`Electric: $F = ${Number(F_ELEC.toFixed(3))}\\ \\text{N}$`,
							`Gravity: $G\\dfrac{m_1 m_2}{r^2} = ${sci(F_GRAV)}\\ \\text{N}$`,
							`Electric ≈ $${sci(RATIO)}$ × gravity`
						],
						{ title: 'Compare', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Coulomb’s law:</b> $F = k\\,\\dfrac{q_1 q_2}{r^2}$, with $k = 9.0 \\times 10^9\\ \\text{N m}^2/\\text{C}^2$ (charges in C, distance in m).</li><li><b>Inverse square:</b> twice as far, a quarter of the force; three times as far, a ninth.</li><li>Both charges feel the <b>same size of force</b>, in opposite directions.</li><li>Like charges repel; unlike charges attract.</li><li>The electric force has the same shape as gravity, but is enormously stronger.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: every charge fills the space around it with an electric field. What does that field look like?'
			},
			changes: ['− comparison', '+ recap card'],
			metrics: metricsOf(1, 1, 10, newtons(F_ELEC)),
			scene: {
				entities: {
					...pair(ONE, ONE, 10, 200, { arrows: true }),
					rules: panel(
						440,
						70,
						330,
						[
							'$F = k\\,\\dfrac{q_1 q_2}{r^2}$',
							'2 × the distance → ¼ of the force',
							'Equal and opposite forces',
							'Like repel, unlike attract',
							'Far stronger than gravity'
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
				'Two charged balls are moved to <b>half</b> their distance apart. The electric force between them becomes…',
			choices: [
				{ text: 'twice as big' },
				{ text: 'four times as big', correct: true },
				{ text: 'half as big' },
				{ text: 'a quarter as big' }
			],
			explain:
				'$F \\propto 1/r^2$: half the distance gives $1 \\div (\\tfrac12)^2 = 4$ times the force.'
		},
		{
			kind: 'number',
			question:
				'A +2 μC charge and a +3 μC charge are 0.3 m apart in air. How big is the force between them? ($k = 9.0 \\times 10^9$ N m²/C²)',
			answer: 0.6,
			tolerance: 0.01,
			unit: 'N',
			explain:
				'$F = k\\dfrac{q_1 q_2}{r^2} = \\dfrac{9.0 \\times 10^9 \\times 2 \\times 10^{-6} \\times 3 \\times 10^{-6}}{0.09} = 0.6$ N, a push apart.'
		}
	]
};

export default lesson;
