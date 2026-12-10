import type { Entity } from '@dfs/engine';
import {
	arc,
	circle,
	counter,
	panel,
	plot,
	rect,
	sample,
	segment,
	sx,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/microwave-oven.md
 * No physics kit yet: the oven is seen from the side as a thick-walled rect
 * (inside 30.6 cm wide, so exactly five half-waves fit); waves are `plot`s on
 * one Frame across it (0–30.6 cm, about 11.8 scene units per cm), nodes are
 * counters, the chocolate bar is a rect on a plate and melted spots are
 * counters on its top edge. The turntable seen from above is a circle with a
 * grid of faint hot-spot counters and an arc arrow. Persistent ids: oven, bar,
 * plate, s0–s5 (spots), gap/gapL (the measured gap), str/str2 (the standing
 * wave), nd0–nd5 (nodes), calc/rules panels.
 *
 * Numbers (checked with python3): λ = 3.00 × 10⁸ ÷ 2.45 × 10⁹ = 0.1224 m =
 * 12.2 cm; antinodes λ/2 = 6.12 cm apart. Measured gap d gives c = 2d × f:
 * 6.0 cm → 2.94, 6.1 cm → 2.99, 6.2 cm → 3.04 (× 10⁸ m/s); 5.0 → 2.45,
 * 7.0 → 3.43.
 */

type Entities = Record<string, Entity>;

const C = 3.0e8;
const FREQ = 2.45e9;
const LAM_CM = (C / FREQ) * 100; // 12.24 cm
const HALF = LAM_CM / 2; // 6.12 cm
const WIDTH = 5 * HALF; // inside of the oven, cm

// ── The oven, seen from the side ────────────────────────────────────────────
const OX = 40;
const OW = 360;
const F: Frame = { x: OX, y: 120, w: OW, h: 100, xmin: 0, xmax: WIDTH, ymin: -1.25, ymax: 1.25 };
const BAR_TOP = 292;
const BAR_X0 = 1.2; // cm
const BAR_X1 = WIDTH - 1.2;

function oven(): Entities {
	return {
		oven: rect(OX - 4, 106, OW + 8, 228, { tone: 'ink', fill: 0.05, width: 4 }),
		ovenL: text(OX + OW / 2, 40, 'inside the oven, from the side', { size: 16, tone: 'muted' }),
		plate: rect(sx(F, 0.4), BAR_TOP + 20, sx(F, WIDTH - 0.4) - sx(F, 0.4), 8, {
			tone: 'muted',
			fill: 0.5,
			width: 1.5
		}),
		bar: rect(sx(F, BAR_X0), BAR_TOP, sx(F, BAR_X1) - sx(F, BAR_X0), 18, {
			tone: 'accent',
			fill: 0.55,
			width: 2
		})
	};
}

/** Melted spots, the first at the first antinode, then every `gap` cm. */
function spots(gap = HALF): Entities {
	const e: Entities = {};
	for (let i = 0; i < 6; i++) {
		const x = HALF / 2 + i * gap;
		if (x > BAR_X1 - 0.5) break;
		e[`s${i}`] = counter(sx(F, x), BAR_TOP, { r: 8, tone: 'error' });
	}
	return e;
}

/** The two-headed gap between the first two spots, with its label. */
function gap(label: string, tone: 'unknown' | 'result' | 'given', d = HALF): Entities {
	const x0 = sx(F, HALF / 2);
	const x1 = sx(F, HALF / 2 + d);
	return {
		gap: segment(x0, 268, x1, 268, { width: 2, arrow: 'both', tone }),
		gapL: text((x0 + x1) / 2, 250, label, { size: 17, tone })
	};
}

/** Standing wave with five loops: both outer curves and the six nodes. */
function standing(): Entities {
	const fn = (x: number) => Math.sin((Math.PI * x) / HALF);
	const e: Entities = {
		str: plot(F, sample(F, fn, 200), { tone: 'accent', width: 3 }),
		str2: plot(
			F,
			sample(F, (x) => -fn(x), 200),
			{ tone: 'accent', width: 3 }
		)
	};
	for (let k = 0; k <= 5; k++) e[`nd${k}`] = counter(sx(F, k * HALF), 170, { r: 6, tone: 'blue' });
	return e;
}

const M0 = { f: '2.45 GHz', lam: '?', d: '?', c: '?' };
const M_LAM = { ...M0, lam: '12.2 cm' };
const M_GAP = { ...M_LAM, d: '6.1 cm' };

// ── Step 2: one wave going in ───────────────────────────────────────────────
function oneWave(): Entities {
	const k = (2 * Math.PI) / LAM_CM;
	const crest = LAM_CM / 4;
	return {
		...oven(),
		...spots(),
		wave: plot(
			F,
			sample(F, (x) => Math.sin(k * x), 200),
			{ tone: 'blue', width: 3 }
		),
		lam: segment(sx(F, crest), 92, sx(F, crest + LAM_CM), 92, {
			width: 2,
			arrow: 'both',
			tone: 'result'
		}),
		lamL: text(sx(F, crest + LAM_CM / 2), 72, '$\\lambda$ = 12.2 cm', { size: 17, tone: 'result' }),
		calc: panel(
			430,
			100,
			340,
			[
				'$f = 2.45$ GHz $= 2.45 \\times 10^9$ Hz',
				'$c = 3.00 \\times 10^8$ m/s',
				'$\\lambda = c \\div f$',
				'$= 3.00 \\times 10^8 \\div (2.45 \\times 10^9)$',
				'$\\lambda = 0.122$ m $= 12.2$ cm'
			],
			{ title: 'Use $c = f\\lambda$', size: 17, highlight: 4 }
		)
	};
}

// ── Step 4: the predict ─────────────────────────────────────────────────────
function guess(revealed: boolean): Entities {
	return {
		...oven(),
		...standing(),
		...spots(),
		...(revealed ? gap('6.1 cm', 'result') : gap('? cm', 'unknown')),
		...(revealed
			? {
					calc: panel(
						430,
						120,
						340,
						[
							'antinodes are $\\lambda/2$ apart',
							'$12.2 \\div 2 = 6.1$ cm',
							'between them, nodes: hard chocolate'
						],
						{ title: 'Hot spots', size: 17, highlight: 1 }
					)
				}
			: {})
	};
}

// ── Step 5: the turntable from above ────────────────────────────────────────
function turntable(): Entities {
	const e: Entities = {
		tt: circle(610, 225, 100, { tone: 'muted' }),
		ttArc: arc(610, 225, 120, 20, 75, { arrow: true, tone: 'ink' }),
		ttL: text(610, 370, 'turntable, from above', { size: 16, tone: 'muted' })
	};
	// 26 cm plate drawn 200 units across: hot spots about 47 units (6.1 cm) apart.
	let i = 0;
	for (const dy of [-47, 0, 47])
		for (const dx of [-47, 0, 47])
			e[`h${i++}`] = counter(610 + dx, 225 + dy, { r: 9, tone: 'error', opacity: 0.6 });
	return e;
}

// ── Step 6: measure the gap ─────────────────────────────────────────────────
const sci = (v: number) => `$${(v / 1e8).toFixed(2)} \\times 10^8$ m/s`;

function measure(d: number) {
	const c = 2 * (d / 100) * FREQ;
	const ds = d.toFixed(1);
	return {
		scene: {
			entities: {
				...oven(),
				...spots(d),
				...gap(`d = ${ds} cm`, 'given', d),
				calc: panel(
					430,
					90,
					340,
					[
						`gap: $d = ${ds}$ cm`,
						`$\\lambda = 2d = ${(2 * d).toFixed(1)}$ cm`,
						`$c = f\\lambda = 2.45 \\times 10^9 \\times ${((2 * d) / 100).toFixed(3)}$`,
						`$c = ${(c / 1e8).toFixed(2)} \\times 10^8$ m/s`
					],
					{ title: 'Measure $c$', size: 17, highlight: 3 }
				),
				real: text(600, 330, 'real value: $3.00 \\times 10^8$ m/s', { size: 17, tone: 'muted' })
			}
		},
		metrics: { f: '2.45 GHz', lam: `${(2 * d).toFixed(1)} cm`, d: `${ds} cm`, c: sci(c) }
	};
}

const study: CaseStudyInput = {
	category: 'home',
	uses: ['standing-waves', 'wave-speed'],
	lesson: {
		id: 'microwave-oven',
		title: 'The microwave’s hot spots',
		summary:
			'Take the turntable out and chocolate melts in spots, not all over. The spots are a standing wave of microwaves, and their spacing lets you measure the speed of light.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'f', label: 'Frequency' },
			{ key: 'lam', label: 'Wavelength' },
			{ key: 'd', label: 'Spot gap' },
			{ key: 'c', label: 'Measured $c$' }
		],
		steps: [
			{
				short: 'Melted spots',
				chapter: 'problem',
				title: 'How far apart are the hot spots?',
				body: [
					'Take the turntable out of a microwave oven, lay a bar of chocolate on a plate, and heat it for about 20 seconds. It doesn’t soften evenly: it melts in <b>spots</b>, with hard chocolate between them.',
					'The oven makes microwaves at 2.45 GHz. How far apart are the melted spots, and why are they there at all?'
				],
				callout: {
					kind: 'concept',
					text: 'One gigahertz (GHz) is a thousand million hertz, $10^9$ Hz. The microwaves swing back and forth 2 450 000 000 times a second.'
				},
				changes: ['+ the oven, seen from the side', '+ chocolate with melted spots', '+ gap: ? cm'],
				metrics: M0,
				scene: {
					entities: {
						...oven(),
						...spots(),
						...gap('? cm', 'unknown'),
						facts: panel(
							430,
							120,
							340,
							['turntable taken out', 'about 20 s at full power', 'microwaves: 2.45 GHz'],
							{ title: 'The test', size: 17 }
						)
					}
				}
			},
			{
				short: '12.2 cm waves',
				chapter: 'derive',
				title: 'How long are the waves?',
				body: [
					'Microwaves are electromagnetic waves, in the same family as light, so they travel at $c = 3.00 \\times 10^8$ m/s. The wave rule $v = f\\lambda$ works for them too.',
					'$\\lambda = c \\div f = 3.00 \\times 10^8 \\div (2.45 \\times 10^9) = 0.122$ m. Each wave is <b>12.2 cm</b> long, about the width of your hand.'
				],
				callout: {
					kind: 'concept',
					text: 'You did this sum in the electromagnetic spectrum lesson. Check the units: m/s ÷ Hz is (m/s) × s = m.'
				},
				changes: ['− the gap', '+ a wave inside the oven', '+ the wavelength worked out'],
				metrics: M_LAM,
				scene: { entities: oneWave() }
			},
			{
				short: 'Bouncing waves',
				chapter: 'insight',
				title: 'The walls make a standing wave',
				body: [
					'The oven’s metal walls reflect microwaves, as a mirror reflects light. The waves bounce back and forth, so there are always <b>two waves running opposite ways</b>.',
					'As on a guitar string, they add up to a <b>standing wave</b>. At the nodes the two waves always cancel. At the antinodes, halfway between, the wave swings hardest.'
				],
				callout: {
					kind: 'concept',
					text: 'The metal walls act like the fixed ends of a string: the wave there is always zero, so each wall is a node. In this simple picture five loops fit across the oven.'
				},
				changes: ['− the single wave', '+ the standing wave and its nodes', '+ panel'],
				metrics: M_LAM,
				scene: {
					entities: {
						...oven(),
						...standing(),
						calc: panel(
							430,
							100,
							340,
							[
								'the walls reflect the waves',
								'two waves run opposite ways',
								'they add: a standing wave',
								'nodes (blue dots): always zero',
								'antinodes: the biggest swing'
							],
							{ title: 'Inside the box', size: 17, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Where does the chocolate melt?',
				body: [
					'The microwaves heat the water and fat in the food. The chocolate melts fastest where the wave swings hardest: at the antinodes.'
				],
				revealBody: [
					'<b>About 6.1 cm</b>. Antinodes, like nodes, are half a wavelength apart: $12.2 \\div 2 = 6.1$ cm. In between, at the nodes, the chocolate stays hard.'
				],
				changes: ['+ chocolate under the wave', '~ (after you answer) the gap'],
				metrics: M_LAM,
				predict: {
					question: 'How far apart are the melted spots?',
					choices: [
						{
							text: '12.2 cm: one wavelength apart',
							hint: 'Look at the standing wave: there is an antinode in every loop, and each loop is only half a wave long.'
						},
						{ text: '6.1 cm: half a wavelength apart', correct: true },
						{
							text: '3.05 cm: a quarter of a wavelength apart',
							hint: 'A quarter wavelength is from a node to the next antinode. From one antinode to the next is twice that.'
						},
						{
							text: 'There is no pattern: microwaves heat food evenly',
							hint: 'Then the bar would soften all over at once. The melted spots and the hard bits between them are a pattern that stays put.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed ? { scene: { entities: guess(true) }, metrics: M_GAP } : {}
			},
			{
				short: 'Why it turns',
				chapter: 'insight',
				title: 'Why the oven has a turntable',
				body: [
					'In a real oven the waves bounce off all six walls, so the hot and cold spots make a pattern in three dimensions, roughly half a wavelength apart.',
					'Food left in one place cooks unevenly. The <b>turntable</b> carries every part of the food through hot spots and cold spots, so it heats more evenly.'
				],
				callout: {
					kind: 'warn',
					text: 'A cold spot is not a place the waves can’t reach. Waves pass through it all the time, but there the two waves always cancel: it is a node. That is why food can come out with icy patches unless it turns or you stir it.'
				},
				changes: ['− panel and gap', '+ hot and cold labels', '+ the turntable from above'],
				metrics: M_GAP,
				scene: {
					entities: {
						...oven(),
						...standing(),
						...spots(),
						hotL: text(sx(F, HALF * 1.5), 356, 'hot', { size: 17, tone: 'error' }),
						coldL: text(sx(F, HALF * 2), 380, 'cold', { size: 17, tone: 'blue' }),
						...turntable()
					}
				}
			},
			{
				short: 'Measure light',
				chapter: 'explore',
				title: 'Measure the speed of light with chocolate',
				body: [
					'Turn it round: measure the gap between melted spots with a ruler, and you can work out $c$. Drag to the gap you measure.',
					'The gap is half a wavelength, so $\\lambda = 2d$. The frequency is printed on the oven’s label, usually at the back. Then $c = f\\lambda$.'
				],
				callout: {
					kind: 'tip',
					text: 'A gap of 6.1 cm gives $2.99 \\times 10^8$ m/s, within 1% of the real value. Each spot is a few millimetres wide, so measure from the middle of one to the middle of the next.'
				},
				changes: ['− the wave and the turntable', '+ gap slider', '+ $c$ worked out'],
				metrics: measure(6.1).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'd', label: 'Gap you measure (cm)', min: 5, max: 7, step: 0.1, value: 6.1 }
					]
				},
				scene: measure(6.1).scene,
				live: (vars) => measure(Math.min(7, Math.max(5, Math.round(Number(vars.d) * 10) / 10)))
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A microwave oven fills its metal box with 2.45 GHz waves: $\\lambda = c \\div f = 12.2$ cm.</li><li>The walls reflect them, so waves run both ways and make a standing wave.</li><li>Food heats most at the antinodes, half a wavelength apart: about 6.1 cm.</li><li>The turntable carries food through the hot and cold spots.</li><li>Physics used: standing waves; wave speed.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Microwaves soak only a centimetre or two into most food (a typical figure), not to the middle. The centre of a big dish warms by conduction, which is why packets say “let it stand”.'
				},
				changes: ['− slider and panel', '+ the standing wave and spots', '+ rules'],
				metrics: { ...M_GAP, c: sci(2 * 0.061 * FREQ) },
				scene: {
					entities: {
						...oven(),
						...standing(),
						...spots(),
						rules: panel(
							430,
							110,
							340,
							[
								'$\\lambda = c \\div f = 12.2$ cm',
								'hot spots $\\lambda/2 = 6.1$ cm apart',
								'measure the gap $d$: $c = f \\times 2d$'
							],
							{ title: 'Rules', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
