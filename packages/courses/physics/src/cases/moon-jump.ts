import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/moon-jump.md
 * No physics kit yet: the stage is split in two, Earth on the left (centre
 * x 200) and another world on the right (centre x 590), each a ground rect
 * at y 370 with its name below. Jumpers are person counters (e = Earth,
 * w = the right-hand world) with a faint copy on the ground; heights are
 * two-headed segments; 90 scene units per metre.
 *
 * Numbers (checked with python3): take-off speed u = √(2 × 9.8 × 0.5) =
 * √9.8 ≈ 3.13 m/s on every world. Height = 9.8 ÷ 2g: Earth 0.5 m, Mars
 * (3.7 m/s²) 1.32 m, Moon (1.62 m/s²) 3.02 m. Time in the air 2u ÷ g: 0.64,
 * 1.69, 3.86 s. Weight of 60 kg: 588, 222, 97.2 N. 9.8 ÷ 1.62 = 6.05.
 */

type Entities = Record<string, Entity>;

const G_EARTH = 9.8;
const U2 = 9.8; // take-off speed squared: 2 × 9.8 × 0.5
const U = Math.sqrt(U2);
const MASS = 60;
const PXM = 90; // scene units per metre
const GROUND = 370;
const R = 22;
const STAND = GROUND - R;

interface World {
	name: string;
	g: number;
	ground: Tone;
}
const WORLDS = {
	earth: { name: 'Earth', g: G_EARTH, ground: 'teal' },
	mars: { name: 'Mars', g: 3.7, ground: 'error' },
	moon: { name: 'Moon', g: 1.62, ground: 'muted' }
} satisfies Record<string, World>;
type WorldKey = keyof typeof WORLDS;

const height = (g: number) => U2 / (2 * g);
const airTime = (g: number) => (2 * U) / g;
const f1 = (v: number) => (Math.round(v * 10) / 10).toFixed(1);
const f2 = (v: number) => String(Math.round(v * 100) / 100);

/** Ground and name for the half centred at cx. */
function half(id: string, cx: number, w: World): Entities {
	return {
		[`${id}Gr`]: rect(cx - 170, GROUND, 340, 22, { tone: w.ground, fill: 0.4, width: 1.5 }),
		[`${id}N`]: text(cx, GROUND + 44, `${w.name}: $g$ = ${w.g} m/s²`, { size: 17 })
	};
}

/**
 * Jumper at the top of a jump of h metres (0 = standing). With `up`, the
 * solid jumper stands on the ground and the faint copy marks the top.
 */
function jumper(
	id: string,
	cx: number,
	h: number,
	label: string,
	tone: Tone,
	up = false
): Entities {
	const top = STAND - h * PXM;
	const e: Entities = {
		[id]: counter(cx, up ? STAND : top, { style: 'person', r: R, tone: 'teal' })
	};
	if (h > 0) {
		e[`${id}G`] = counter(cx, up ? top : STAND, {
			style: 'person',
			r: R,
			tone: 'teal',
			alpha: 0.35
		});
		e[`${id}H`] = segment(cx + 55, GROUND, cx + 55, GROUND - h * PXM, {
			width: 2,
			arrow: 'both',
			tone
		});
		e[`${id}HL`] = text(cx + 68, GROUND - (h * PXM) / 2, label, {
			size: 18,
			anchor: 'start',
			tone
		});
	}
	return e;
}

/** Take-off velocity arrow beside the jumper at cx. */
const takeOff = (id: string, cx: number): Entities => ({
	[`${id}V`]: segment(cx - 60, STAND + 10, cx - 60, STAND - 80, {
		width: 3,
		arrow: 'end',
		tone: 'blue'
	}),
	[`${id}VL`]: text(cx - 70, STAND - 40, '3.13 m/s', { size: 17, anchor: 'end', tone: 'blue' })
});

const earth = (): Entities => ({
	...half('e', 200, WORLDS.earth),
	...jumper('e', 200, 0.5, '0.5 m', 'given')
});

/** Steps 1–2: the Moon jump is unknown until `revealed`. */
function question(revealed: boolean): Entities {
	const moon = WORLDS.moon;
	return {
		...earth(),
		...half('w', 590, moon),
		...(revealed
			? jumper('w', 590, height(moon.g), `${f1(height(moon.g))} m`, 'result')
			: {
					w: counter(590, STAND, { style: 'person', r: R, tone: 'teal' }),
					wQ: segment(590, STAND - 40, 590, STAND - 160, {
						width: 2.5,
						arrow: 'end',
						dashed: true,
						tone: 'unknown'
					}),
					wQL: text(610, STAND - 110, '? m', { size: 22, anchor: 'start', tone: 'unknown' })
				})
	};
}

function metricsFor(w: World, revealed = true) {
	return {
		g: `${w.g} m/s²`,
		h: revealed ? `${f1(height(w.g))} m` : '?',
		t: revealed ? `${f2(airTime(w.g))} s` : '?',
		W: revealed ? `${Math.round(MASS * w.g)} N` : '?'
	};
}

function other(key: string) {
	const w: World = key in WORLDS ? WORLDS[key as WorldKey] : WORLDS.moon;
	return {
		scene: {
			entities: {
				...earth(),
				...half('w', 590, w),
				...jumper('w', 590, height(w.g), `${f2(height(w.g))} m`, 'result')
			}
		},
		metrics: metricsFor(w)
	};
}

const moonMetrics = { g: '1.62 m/s²', h: '3.0 m', t: '3.9 s', W: '97 N' };

const study: CaseStudyInput = {
	category: 'space',
	uses: ['free-fall', 'mass-and-weight'],
	lesson: {
		id: 'moon-jump',
		title: 'How high could you jump on the Moon?',
		summary:
			'Your legs are the same on the Moon, but gravity is six times weaker. Work out how high you would go, and what does not change.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'g', label: 'Gravity $g$' },
			{ key: 'h', label: 'Jump height' },
			{ key: 't', label: 'Time in air' },
			{ key: 'W', label: 'Weight' }
		],
		steps: [
			{
				short: 'Jump on the Moon',
				chapter: 'problem',
				title: 'How high could you jump on the Moon?',
				body: [
					'On Earth, a good jump lifts your body about <b>0.5 m</b> off the ground. Then gravity pulls you back down.',
					'On the Moon, gravity is much weaker. If you jumped there with the same legs, how high would you go?'
				],
				changes: ['+ Earth: a 0.5 m jump', '+ Moon: ? m'],
				metrics: metricsFor(WORLDS.moon, false),
				scene: { entities: question(false) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Same legs, weaker gravity',
				body: [
					'On the Moon, $g = 1.62$ m/s²: about 6 times smaller than Earth’s 9.8 m/s². You leave the ground at the same speed as on Earth.'
				],
				revealBody: [
					'<b>About 3 m</b>: about as high as a basketball hoop. The next two steps work it out.'
				],
				changes: ['~ (after you answer) the Moon jump'],
				metrics: metricsFor(WORLDS.moon, false),
				predict: {
					question: 'How high does your body rise on the Moon?',
					choices: [
						{
							text: 'About 0.5 m: your legs are just as strong',
							hint: 'Your legs give the same take-off speed, but the Moon pulls you back far more gently, so it takes longer to stop you rising.'
						},
						{
							text: 'About 1 m: a bit higher',
							hint: 'How high you go depends on how hard gravity pulls back. The Moon’s pull is about 6 times weaker, not 2 times.'
						},
						{ text: 'About 3 m: about six times higher', correct: true },
						{
							text: 'You would float off into space',
							hint: 'The Moon still pulls you down at 1.62 m/s². To get away from it you would need about 2.4 km/s, not 3 m/s.'
						}
					]
				},
				scene: { entities: question(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: question(true) },
								metrics: { g: '1.62 m/s²', h: '3.0 m', t: '?', W: '?' }
							}
						: {}
			},
			{
				short: 'Take-off speed',
				chapter: 'derive',
				title: 'How fast do you leave the ground?',
				body: [
					'After take-off you are in free fall: gravity slows you by 9.8 m/s every second until you stop at the top. Use $v^2 = u^2 + 2as$ with $v = 0$ at the top and $s = 0.5$ m.',
					'$0 = u^2 - 2 \\times 9.8 \\times 0.5$, so $u^2 = 9.8$ and your take-off speed is $u \\approx$ <b>3.13 m/s</b>.'
				],
				callout: {
					kind: 'concept',
					text: 'Going up, the acceleration is $-9.8$ m/s² (down) the whole time, the same as when you fall. That is free fall.'
				},
				changes: ['− Moon', '+ take-off arrow', '+ the take-off speed worked out'],
				metrics: metricsFor(WORLDS.earth),
				scene: {
					entities: {
						...half('e', 200, WORLDS.earth),
						...jumper('e', 200, 0.5, '0.5 m', 'given', true),
						...takeOff('e', 200),
						calc: panel(
							420,
							70,
							350,
							[
								'at the top: $v = 0$, $a = -9.8$ m/s²',
								'$v^2 = u^2 + 2as$',
								'$0 = u^2 - 2 \\times 9.8 \\times 0.5$',
								'$u^2 = 9.8$, so $u \\approx 3.13$ m/s'
							],
							{ title: 'On Earth', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'On the Moon',
				chapter: 'derive',
				title: 'Same speed, six times higher',
				body: [
					'Same take-off speed, but now $a = -1.62$ m/s². $0 = 9.8 - 2 \\times 1.62 \\times s$, so $s = 9.8 \\div 3.24 \\approx$ <b>3.0 m</b>.',
					'That is $0.5 \\times 6.05$: gravity is 6.05 times weaker, so it takes 6.05 times as far to stop you. You also hang in the air for about 3.9 s instead of 0.64 s, which is why Moon hops look slow.'
				],
				callout: {
					kind: 'insight',
					text: 'Time up = $u \\div g$, and coming down takes as long again: $2 \\times 3.13 \\div 1.62 \\approx 3.9$ s on the Moon.'
				},
				changes: ['− Earth', '+ Moon jump worked out', '+ time in the air'],
				metrics: moonMetrics,
				scene: {
					entities: {
						...half('w', 590, WORLDS.moon),
						...jumper('w', 590, height(WORLDS.moon.g), '3.0 m', 'result', true),
						...takeOff('w', 590),
						calc: panel(
							30,
							70,
							380,
							[
								'same take-off: $u = 3.13$ m/s, $u^2 = 9.8$',
								'$0 = 9.8 - 2 \\times 1.62 \\times s$',
								'$s = 9.8 \\div 3.24 \\approx 3.0$ m',
								'time in the air: $2u \\div g$',
								'Earth 0.64 s, Moon 3.9 s'
							],
							{ title: 'On the Moon', size: 17, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Other worlds',
				chapter: 'explore',
				title: 'Jump on another world',
				body: [
					'Switch between worlds. With the same take-off speed of 3.13 m/s, the height is $9.8 \\div 2g$: the weaker the gravity, the higher you go.',
					'On Mars ($g$ about 3.7 m/s²) you rise about 1.3 m. On the Moon, about 3.0 m.'
				],
				changes: ['− panel', '+ Earth and a world you choose'],
				metrics: other('moon').metrics,
				interact: {
					kind: 'toggle',
					key: 'world',
					label: 'World',
					value: 'moon',
					options: [
						{ value: 'earth', label: 'Earth' },
						{ value: 'mars', label: 'Mars' },
						{ value: 'moon', label: 'Moon' }
					]
				},
				scene: other('moon').scene,
				live: (vars) => other(String(vars.world))
			},
			{
				short: 'Mass stays',
				chapter: 'insight',
				title: 'Lighter, but not less of you',
				body: [
					'A 60 kg astronaut weighs $60 \\times 9.8 = 588$ N on Earth and $60 \\times 1.62 \\approx 97$ N on the Moon. Her <b>mass stays 60 kg</b>: there is just as much of her.',
					'Real Apollo astronauts jumped much less than 3 m. Their stiff suits and backpacks had a mass of about 80 kg (a typical figure), and bending in them was hard.'
				],
				callout: {
					kind: 'warn',
					text: '“Weaker gravity” does not make you easier to stop. Running into a wall on the Moon hurts as much as on Earth at the same speed: that depends on your mass, which does not change.'
				},
				changes: ['− the toggle', '+ mass and weight on both worlds'],
				metrics: moonMetrics,
				scene: {
					entities: {
						...half('e', 200, WORLDS.earth),
						...half('w', 590, WORLDS.moon),
						e: counter(200, STAND, { style: 'person', r: R, tone: 'teal' }),
						w: counter(590, STAND, { style: 'person', r: R, tone: 'teal' }),
						eM: text(200, STAND - 50, '60 kg', { size: 18 }),
						wM: text(590, STAND - 50, '60 kg', { size: 18 }),
						both: table(
							205,
							60,
							[
								['', 'Earth', 'Moon'],
								['mass', '60 kg', '60 kg'],
								['weight', '588 N', '97 N'],
								['jump', '0.5 m', '3.0 m']
							],
							{ colW: [130, 130, 130], rowH: 40, size: 17, highlightRow: 1, tone: 'result' }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>After take-off you are in free fall: gravity slows you at $g$.</li><li>Same take-off speed, 3.13 m/s: height $= u^2 \\div 2g$.</li><li>Moon $g$ is 6.05 times smaller, so 0.5 m becomes about 3.0 m.</li><li>Your weight drops from 588 N to 97 N; your mass stays 60 kg.</li><li>Physics used: free fall; mass and weight.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'A ball thrown up on the Moon at the same speed also goes about 6 times higher and stays up about 6 times longer.'
				},
				changes: ['− table', '+ both jumps', '+ the height rule'],
				metrics: moonMetrics,
				scene: {
					entities: {
						...question(true),
						rule: panel(40, 60, 300, ['height $= u^2 \\div 2g$'], { size: 18 })
					}
				}
			}
		]
	}
};

export default study;
