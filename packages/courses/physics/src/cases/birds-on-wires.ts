import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/birds-on-wires.md
 * No physics kit yet: two overhead wires are thick segments (y 170 and
 * 260), the pole a rect, the ground a rect. A bird is built here from a
 * polygon body (an ellipse), a circle head, polygon beak and tail and two
 * leg segments, standing with its feet on a wire; a wing that touches
 * something is a red polygon.
 *
 * Numbers (checked with python3), typical figures for a thick, busy line:
 * 0.1 Ω per km carrying 500 A. V = IR: 500 × 0.1 = 50 V per km of wire.
 * 1 cm = 0.00001 km, so between feet 1 cm apart: 50 × 0.00001 = 0.0005 V =
 * 0.5 mV, across 0.000001 Ω of wire. An 11 kV line (common for local lines
 * in India): 11,000 V between two wires, 11,000 ÷ √3 ≈ 6350 V between one
 * wire and the earth (three wires take turns).
 */

type Entities = Record<string, Entity>;

const W1 = 170;
const W2 = 260;

/** A bird standing on the wire at height y, feet centred on x, s = size. */
function bird(id: string, x: number, y: number, s = 1.3, tone: Tone = 'muted'): Entities {
	const body: number[] = [];
	for (let i = 0; i < 16; i++) {
		const a = (i / 16) * 2 * Math.PI;
		body.push(x + 18 * s * Math.cos(a), y - 20 * s + 11 * s * Math.sin(a));
	}
	return {
		[`${id}Lg1`]: segment(x - 4 * s, y - 10 * s, x - 6 * s, y, { width: 2, tone: 'ink' }),
		[`${id}Lg2`]: segment(x + 4 * s, y - 10 * s, x + 6 * s, y, { width: 2, tone: 'ink' }),
		[`${id}Tl`]: polygon([x - 15 * s, y - 22 * s, x - 31 * s, y - 29 * s, x - 29 * s, y - 17 * s], {
			tone,
			fill: 0.7,
			width: 1.5
		}),
		[`${id}Bd`]: polygon(body, { tone, fill: 0.7, width: 1.5 }),
		[`${id}Hd`]: circle(x + 16 * s, y - 32 * s, 7 * s, { tone, filled: true }),
		[`${id}Bk`]: polygon([x + 22 * s, y - 34 * s, x + 30 * s, y - 31 * s, x + 22 * s, y - 29 * s], {
			tone: 'accent',
			fill: 0.9,
			width: 1
		})
	};
}

const lines = (): Entities => ({
	ground: rect(20, 400, 760, 30, { tone: 'teal', fill: 0.3, width: 1.5 }),
	pole: rect(650, 110, 20, 290, { tone: 'muted', fill: 0.5, width: 1.5 }),
	w1: segment(20, W1, 780, W1, { width: 4, tone: 'ink' }),
	w2: segment(20, W2, 780, W2, { width: 4, tone: 'ink' }),
	lineL: text(40, W1 - 20, '11,000 V line', { size: 16, anchor: 'start' })
});

// ── Step 3: zoom in on the feet ─────────────────────────────────────────────
function feet(): Entities {
	return {
		wire: segment(40, 200, 760, 200, { width: 10, tone: 'ink' }),
		wireL: text(40, 240, 'one wire, zoomed in', { size: 15, tone: 'muted', anchor: 'start' }),
		fA: counter(330, 188, { r: 12, tone: 'given' }),
		fB: counter(470, 188, { r: 12, tone: 'given' }),
		fAL: text(330, 152, 'left foot', { size: 16 }),
		fBL: text(470, 152, 'right foot', { size: 16 }),
		gap: segment(330, 232, 470, 232, { width: 2, arrow: 'both', tone: 'muted' }),
		gapL: text(400, 256, '1 cm (drawn much bigger)', { size: 15, tone: 'muted' }),
		calc: panel(
			190,
			290,
			420,
			['voltmeter across a plain wire: about 0 V', 'so between the feet: almost 0 V'],
			{ title: 'Voltage is between two points', size: 17, highlight: 1 }
		)
	};
}

// ── Step 4: 1 km of wire ────────────────────────────────────────────────────
function kilometre(): Entities {
	return {
		wire: segment(40, 200, 760, 200, { width: 6, tone: 'ink' }),
		km: segment(60, 150, 740, 150, { width: 2, arrow: 'both', tone: 'given' }),
		kmL: text(400, 128, '1 km of wire: 0.1 Ω, so 50 V from end to end', {
			size: 16,
			tone: 'given'
		}),
		I: segment(90, 222, 250, 222, { width: 3, arrow: 'end', tone: 'blue' }),
		IL: text(260, 222, '500 A', { size: 16, tone: 'blue', anchor: 'start' }),
		...bird('b', 520, 197, 0.9),
		bL: text(520, 232, '1 cm: 0.5 mV', { size: 15, tone: 'result' }),
		calc: panel(
			150,
			262,
			500,
			[
				'$V = I \\times R = 500 \\times 0.1 = 50$ V per km',
				'1 cm $= 0.00001$ km',
				'$50 \\times 0.00001 = 0.0005$ V $= 0.5$ mV'
			],
			{ size: 17, lineH: 34, highlight: 2 }
		)
	};
}

// ── Step 5: where the bird touches ──────────────────────────────────────────
const PLACES = {
	one: { V: '0.5 mV', safe: 'safe' },
	pole: { V: 'about 6350 V', safe: 'deadly' },
	two: { V: '11,000 V', safe: 'deadly' }
} as const;
type Place = keyof typeof PLACES;

function touch(key: Place) {
	const e: Entities = { ...lines() };
	if (key === 'one') {
		Object.assign(e, bird('b', 300, W1), {
			say: text(300, 95, 'both feet on one wire: 0.5 mV', { size: 17, tone: 'result' })
		});
	} else if (key === 'pole') {
		Object.assign(e, bird('b', 715, W1), {
			wing: polygon([712, W1 - 30, 670, W1 - 40, 670, W1 - 28, 706, W1 - 20], {
				tone: 'error',
				fill: 0.5,
				width: 1.5
			}),
			say: text(420, 90, 'wing on the earthed pole: about 6350 V', { size: 17, tone: 'error' })
		});
	} else {
		Object.assign(e, bird('b', 300, W2, 1.6), {
			wing: polygon([302, W2 - 38, 262, W1, 274, W1, 308, W2 - 30], {
				tone: 'error',
				fill: 0.5,
				width: 1.5
			}),
			say: text(420, 330, 'wing on the other wire: 11,000 V', { size: 17, tone: 'error' })
		});
	}
	return {
		scene: { entities: e },
		metrics: { I: '500 A', V: PLACES[key].V, safe: PLACES[key].safe }
	};
}

// ── Step 6: never copy the bird ─────────────────────────────────────────────
function ladder(): Entities {
	return {
		...lines(),
		...bird('b', 520, W1),
		bL: text(520, 100, 'bird: 0.5 mV', { size: 16, tone: 'result' }),
		you: counter(150, 372, { style: 'person', r: 26, tone: 'teal' }),
		lad1: segment(186, 400, 330, W2 - 6, { width: 3, tone: 'error' }),
		lad2: segment(206, 400, 350, W2 - 6, { width: 3, tone: 'error' }),
		ladL: text(300, 350, 'metal ladder on a wire:', { size: 16, tone: 'error', anchor: 'start' }),
		ladL2: text(300, 374, 'thousands of volts across you', {
			size: 16,
			tone: 'error',
			anchor: 'start'
		})
	};
}

const oneMetrics = { I: '500 A', V: '0.5 mV', safe: 'safe' };

const study: CaseStudyInput = {
	category: 'nature',
	uses: ['voltage', 'resistance-and-ohms-law'],
	lesson: {
		id: 'birds-on-wires',
		title: 'Why birds on power lines don’t get a shock',
		summary:
			'A sparrow sits happily on a wire at 11,000 V. Find out why it feels nothing, and why the same wire would kill a person who touched it from the ground.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'I', label: 'Line current' },
			{ key: 'V', label: 'Across the bird' },
			{ key: 'safe', label: 'For the bird' }
		],
		steps: [
			{
				short: 'A bird on a line',
				chapter: 'problem',
				title: 'Why doesn’t the bird get a shock?',
				body: [
					'Overhead power lines are usually bare metal, with no plastic coat. A local line in India is often at <b>11,000 V</b>: about 50 times the 230 V that can kill you at a socket.',
					'Yet birds sit on these wires all day. Why doesn’t the bird get a shock?'
				],
				changes: ['+ two 11,000 V wires on a pole', '+ a bird on one wire'],
				metrics: { I: '500 A', V: '?', safe: '?' },
				scene: {
					entities: {
						...lines(),
						...bird('b', 300, W1),
						say: text(300, 95, 'no shock: why?', { size: 18, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'What keeps the bird safe?',
				body: [
					'A bird’s feet are not made of rubber: they conduct electricity a little, like your skin. And the wire is bare.'
				],
				revealBody: [
					'<b>Both feet touch the same wire</b>, so there is almost no voltage between them. With almost no voltage across it, almost no current flows through the bird.'
				],
				changes: ['~ (after you answer) the answer appears by the bird'],
				metrics: { I: '500 A', V: '?', safe: '?' },
				predict: {
					question: 'Why does the bird feel nothing?',
					choices: [
						{
							text: 'Its feet are insulators, like rubber',
							hint: 'Birds’ feet conduct. A bird that touches two wires at once is killed, so the feet are not what protects it.'
						},
						{
							text: 'The wire is coated in plastic',
							hint: 'Most high-voltage overhead lines are bare metal. Air around them does the insulating.'
						},
						{ text: 'Both feet are on the same wire', correct: true },
						{
							text: 'Birds are too small to carry current',
							hint: 'Size isn’t the reason. Even a big bird is safe on one wire, and a small one dies if it bridges two.'
						}
					]
				},
				scene: {
					entities: {
						...lines(),
						...bird('b', 300, W1),
						say: text(300, 95, 'no shock: why?', { size: 18, tone: 'unknown' })
					}
				},
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: {
										...lines(),
										...bird('b', 300, W1),
										say: text(300, 95, 'both feet on one wire', { size: 18, tone: 'result' })
									}
								},
								metrics: { I: '500 A', V: 'almost 0', safe: 'safe' }
							}
						: {}
			},
			{
				short: 'Between two points',
				chapter: 'derive',
				title: 'Voltage is always between two points',
				body: [
					'Voltage is energy for each coulomb of charge, gained or lost <b>between two points</b>. In <i>Voltage</i> you saw a voltmeter across a plain connecting wire read about 0 V: charges lose almost no energy along a good wire.',
					'The bird’s feet are two points on one thick wire, about 1 cm apart. So the voltage between them is tiny, and that is all the bird’s body feels.'
				],
				callout: {
					kind: 'concept',
					text: 'The bird is “at 11,000 V” compared with the ground, but so is everything it touches. Only a difference in voltage pushes current through you.'
				},
				changes: ['− the pole', '+ the wire under the feet, zoomed in'],
				metrics: { I: '500 A', V: 'almost 0', safe: 'safe' },
				scene: { entities: feet() }
			},
			{
				short: 'How tiny?',
				chapter: 'derive',
				title: 'Half a thousandth of a volt',
				body: [
					'A thick line has a resistance of about <b>0.1 Ω for each km</b> and may carry about <b>500 A</b> (typical figures). By Ohm’s law, $V = I \\times R = 500 \\times 0.1 = 50$ V across each km.',
					'The feet are 1 cm apart: 0.00001 km. So the voltage between them is $50 \\times 0.00001 = 0.0005$ V, or <b>0.5 mV</b>. An AA cell gives 1.5 V, 3000 times as much.'
				],
				callout: {
					kind: 'insight',
					text: 'The resistance of 1 cm of this wire is 0.000001 Ω. The bird’s body has far more resistance than that, so nearly all the current stays in the wire.'
				},
				changes: ['~ the zoom: 1 km of wire', '+ Ohm’s law for 1 km and for 1 cm'],
				metrics: oneMetrics,
				scene: { entities: kilometre() }
			},
			{
				short: 'Where it touches',
				chapter: 'explore',
				title: 'One wire, the pole, or two wires',
				body: [
					'Switch where the bird touches. On one wire, its feet are 0.5 mV apart. If its wing also touches an earthed metal pole, or a second wire, the voltage across its body jumps to thousands of volts.',
					'On an 11 kV line there are 11,000 V between two wires, and about 6350 V between one wire and the earth. Large birds such as eagles and storks are killed when their wings bridge the gap, so power companies fit wider gaps and covers.'
				],
				changes: ['+ the pole and both wires again', '~ where the bird touches'],
				metrics: touch('one').metrics,
				interact: {
					kind: 'toggle',
					key: 'place',
					label: 'The bird touches',
					value: 'one',
					options: [
						{ value: 'one', label: 'One wire' },
						{ value: 'pole', label: 'Wire and pole' },
						{ value: 'two', label: 'Two wires' }
					]
				},
				scene: touch('one').scene,
				live: (vars) => {
					const k = String(vars.place);
					return touch(k in PLACES ? (k as Place) : 'one');
				}
			},
			{
				short: 'Never copy it',
				chapter: 'insight',
				title: 'Why the same wire kills a person',
				body: [
					'A person standing on the ground who touches a line with a ladder, a long pole or a wet kite string has one point at the line’s voltage and the other at the earth.',
					'That puts <b>thousands of volts across their body</b>. By Ohm’s law a big voltage drives a big current, and a current of a tenth of an amp through the chest can stop the heart.'
				],
				callout: {
					kind: 'warn',
					text: 'Do not think “the bird is fine, so the wire is safe”. The bird is safe only because it touches nothing else. Keep ladders, poles and kites far from power lines.'
				},
				changes: ['− the toggle', '+ a person with a metal ladder'],
				metrics: { I: '500 A', V: 'thousands of V', safe: 'deadly' },
				scene: { entities: ladder() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Voltage is always between two points; current flows only if there is a voltage across you.</li><li>Both feet on one wire: $V = I \\times R$ for 1 cm of wire is $500 \\times 0.000001 = 0.0005$ V.</li><li>Touch a second wire or the earth as well and the voltage across you is thousands of volts.</li><li>Physics used: voltage; resistance and Ohm’s law.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Line workers who touch live lines from helicopters use the bird’s trick: they connect themselves to the wire and touch nothing else.'
				},
				changes: ['− the ladder', '+ the bird on one wire'],
				metrics: oneMetrics,
				scene: {
					entities: {
						...lines(),
						...bird('b', 300, W1),
						say: text(300, 95, 'both feet on one wire: 0.5 mV', { size: 17, tone: 'result' })
					}
				}
			}
		]
	}
};

export default study;
