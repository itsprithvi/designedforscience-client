import type { Entity, Tone } from '@dfs/engine';
import { circle, group, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/hooks/hook-intermediate.md
 * The rope is a 72-sided polygon (a circle entity has no stroke width), so it
 * can be drawn thick and still tween as it lifts and moves. The ball keeps
 * the id `ball` and the rope `rope` in every step, so they slide and resize.
 */

type Entities = Record<string, Entity>;

const GAP_M = 1 / (2 * Math.PI); // ≈ 0.159 m

/** A thick ring as a closed polygon (fill 0). */
const ring = (cx: number, cy: number, r: number, tone: Tone = 'given', width = 4) => {
	const pts: number[] = [];
	for (let i = 0; i < 72; i++) {
		const a = (i / 72) * 2 * Math.PI;
		pts.push(cx + r * Math.cos(a), cy - r * Math.sin(a));
	}
	return polygon(pts, { tone, fill: 0, width });
};

const earth = (cx: number, cy: number, r: number) =>
	circle(cx, cy, r, { tone: 'blue', filled: true });

const puzzle = (ropeR: number): Entities => ({
	ball: earth(400, 230, 150),
	ballL: text(400, 230, 'Earth: 40,000 km round', { size: 18, tone: 'blue' }),
	rope: ring(400, 230, ropeR),
	tag: text(585, 80, '+ 1 m', { size: 20, tone: 'result' })
});

const BALLS: Record<string, { r: number; name: string; tone: Tone; radius: string; rope: string }> =
	{
		football: {
			r: 0.11,
			name: 'Football',
			tone: 'accent',
			radius: '11 cm',
			rope: '1.69 m'
		},
		wheel: {
			r: 0.35,
			name: 'Bicycle wheel',
			tone: 'ink',
			radius: '35 cm',
			rope: '3.20 m'
		},
		giant: { r: 60, name: 'Giant wheel', tone: 'teal', radius: '60 m', rope: '378.0 m' },
		earth: {
			r: 6_371_000,
			name: 'Earth',
			tone: 'blue',
			radius: '6,371 km',
			rope: '40,030 km + 1 m'
		}
	};

// Explore layout: the lifted rope always has screen radius 180 at (330, 230).
const CX = 330;
const CY = 230;
const ROPE_R = 180;
const CM = 8; // inset scale: scene units per cm
const GROUND = 296;

/** Real-size inset near the ground: rope 15.9 cm up, and a cat that fits under it. */
function inset(tone: Tone): Entities {
	const ropeY = GROUND - 15.9 * CM;
	return {
		frameBox: group(660, 225, 200, 210, { style: 'box', tone: 'muted' }),
		frameT: text(660, 140, 'real size, zoomed in', { size: 15, tone: 'muted' }),
		ropeLine: segment(570, ropeY, 750, ropeY, { tone: 'given', width: 4 }),
		ground: segment(570, GROUND, 750, GROUND, { tone, width: 5 }),
		gapArrow: segment(598, GROUND - 4, 598, ropeY + 4, {
			tone: 'result',
			width: 2.5,
			arrow: 'both'
		}),
		gapL: text(610, (GROUND + ropeY) / 2, '15.9 cm', { size: 15, anchor: 'start', tone: 'result' }),
		cat: polygon(
			[690, GROUND, 690, 200, 696, 176, 706, 192, 724, 192, 734, 176, 740, 200, 740, GROUND],
			{ tone: 'accent', fill: 0.35, width: 2 }
		),
		catL: text(660, 316, 'cat, about 15 cm tall', { size: 14, bold: false })
	};
}

/** A module card for the recap: coloured band with the number, title, then a one-line hook. */
function moduleCard(
	id: string,
	cx: number,
	w: number,
	tone: Tone,
	num: string,
	title: string[],
	hook: string[]
): Entities {
	const top = 80;
	const h = 220;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 46, cx - w / 2, top + 46],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 23, num, { size: 24 })
	};
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, top + 76 + i * 22, t, { size: 15 });
	});
	const hy = top + 76 + title.length * 22 + 20;
	hook.forEach((t, i) => {
		out[`${id}h${i}`] = text(cx, hy + i * 22, t, { size: 14, bold: false });
	});
	return out;
}

const DERIVE_METRICS = { r: 'r', rope: '2πr + 1 m', gap: '15.9 cm' };

const lesson: LessonInput = {
	id: 'hook-intermediate',
	title: 'A rope around the Earth',
	summary: 'Add 1 metre to a rope wrapped around the whole Earth. Could a cat crawl under it?',
	level: 'intermediate',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'r', label: 'Radius' },
		{ key: 'rope', label: 'Rope' },
		{ key: 'gap', label: 'Gap' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'One extra metre',
			body: [
				"Wrap a rope tightly around the Earth's equator. It is about <b>40,000 km</b> long.",
				'Now add <b>just 1 metre</b> to the rope and lift it so it stands the same height off the ground all the way round. How big is the gap under it?'
			],
			changes: ['+ Earth', '+ rope', '+ gap question'],
			metrics: { r: '?', rope: '?', gap: '?' },
			scene: {
				entities: {
					...puzzle(150),
					gapQ: text(670, 230, 'gap = ?', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'What fits under the rope?',
			body: ['1 metre spread over 40,000 km. Make a guess.'],
			revealBody: [
				'A cat fits: the gap is about <b>16 cm</b>. And here is the strange part: it is 16 cm for a football too.'
			],
			changes: ['~ rope lifted (exaggerated)', '+ "?" in the gap'],
			metrics: { r: '?', rope: '?', gap: '?' },
			predict: {
				question: 'What could fit under the rope?',
				choices: [
					{
						text: 'Nothing: the gap is thinner than a hair',
						hint: 'That is what most people feel. Let the algebra decide in a moment.'
					},
					{
						text: 'An ant, at most (about 1 mm)',
						hint: "Bigger than that. The gap doesn't depend on how big the Earth is."
					},
					{ text: 'A cat could crawl under (about 16 cm)', correct: true },
					{
						text: 'A person could walk under (about 2 m)',
						hint: "Too big: 1 m of extra rope can't lift it that high."
					}
				]
			},
			scene: {
				entities: {
					...puzzle(175),
					gapMark: text(400, 67, '?', { size: 17, tone: 'unknown' }),
					gapQ: text(670, 230, 'gap = ?', { size: 28, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...puzzle(175),
									gapMark: text(400, 36, '16 cm', { size: 16, tone: 'result' }),
									gapQ: text(670, 230, 'gap ≈ 16 cm', { size: 26, tone: 'result' })
								}
							}
						}
					: {}
		},
		{
			short: 'Try other balls',
			chapter: 'explore',
			title: 'Football, wheel, Earth',
			body: [
				"Pick a ball. The rope is always 1 m longer than the ball's circumference.",
				'<b>The gap never changes.</b> For a football the 16 cm is easy to see. For the Earth it is still 16 cm, just too small to see next to the planet.'
			],
			changes: ['~ ball resized', '+ real-size inset', '+ toggle'],
			metrics: { r: '11 cm', rope: '1.69 m', gap: '15.9 cm' },
			interact: {
				kind: 'toggle',
				key: 'ball',
				label: 'Ball',
				value: 'football',
				options: [
					{ value: 'football', label: 'Football (r = 11 cm)' },
					{ value: 'wheel', label: 'Bicycle wheel (r = 35 cm)' },
					{ value: 'giant', label: 'Giant wheel (r = 60 m)' },
					{ value: 'earth', label: 'Earth (r = 6371 km)' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const b = BALLS[String(v.ball)] ?? BALLS.football!;
				const rb = (ROPE_R * b.r) / (b.r + GAP_M);
				const gapPx = ROPE_R - rb;
				const out: Entities = {
					ball: circle(CX, CY, rb, { tone: b.tone, filled: true }),
					ballL: text(CX, CY, b.name, { size: 20, tone: b.tone }),
					rope: ring(CX, CY, ROPE_R)
				};
				if (gapPx > 20) {
					out.mainGap = segment(CX, CY - rb - 3, CX, CY - ROPE_R + 5, {
						tone: 'result',
						width: 2.5,
						arrow: 'both'
					});
					out.mainGapL = text(CX - 12, CY - (rb + ROPE_R) / 2, '15.9 cm', {
						size: 15,
						anchor: 'end',
						tone: 'result'
					});
				}
				return {
					scene: { entities: { ...out, ...inset(b.tone) } },
					metrics: { r: b.radius, rope: b.rope, gap: '15.9 cm' }
				};
			}
		},
		{
			short: "Why size doesn't matter",
			chapter: 'derive',
			title: 'The radius cancels',
			body: [
				'Call the radius $r$ and the gap $g$. The new rope goes round a circle of radius $r + g$, so its length is $2\\pi(r + g)$.',
				'Take the old length away from both sides and <b>$r$ disappears</b>. The gap is $1 \\div 2\\pi$, about 16 cm, whatever the size of the ball.'
			],
			callout: {
				kind: 'warn',
				text: 'Our sense of size says "1 m is nothing next to 40,000 km". But the gap doesn\'t depend on the 40,000 km at all, only on the extra metre.'
			},
			changes: ['− inset', '+ algebra panel'],
			metrics: DERIVE_METRICS,
			scene: {
				entities: {
					ball: earth(170, 230, 110),
					rope: ring(170, 230, 136),
					rLine: segment(170, 230, 280, 230, { tone: 'ink', width: 2.5, label: '$r$' }),
					gLine: segment(280, 230, 306, 230, { tone: 'result', width: 3, label: '$g$' }),
					work: panel(
						340,
						50,
						430,
						[
							'old rope: $C = 2\\pi r$',
							'new rope: $C + 1 = 2\\pi (r + g)$',
							'expand: $C + 1 = 2\\pi r + 2\\pi g$',
							'take away $C = 2\\pi r$: $1 = 2\\pi g$',
							'$g = \\dfrac{1}{2\\pi} \\approx 0.159$ m'
						],
						{ size: 18, highlight: 4 }
					),
					rGone: text(420, 330, '$r$', { size: 34, tone: 'muted' }),
					rStrike: segment(404, 350, 436, 310, { tone: 'error', width: 3 }),
					rGoneL: text(460, 330, 'cancels: the gap has no $r$', {
						size: 17,
						bold: false,
						anchor: 'start',
						w: 330
					})
				}
			}
		},
		{
			short: 'Your Intermediate path',
			chapter: 'recap',
			title: "What you'll learn next",
			body: [
				'You just used a formula with letters, expanded a bracket and took the same thing from both sides. The Intermediate layer builds all of it: algebra, graphs, shapes, circles and triangles.',
				'<b>Letters let you solve a whole family of problems at once</b>, the football and the Earth in one line.'
			],
			callout: {
				kind: 'next',
				text: "Start with algebra lesson 1: letters for numbers you don't know yet."
			},
			changes: ['− panel', '+ module cards'],
			metrics: DERIVE_METRICS,
			scene: {
				entities: {
					...moduleCard('m04', 100, 140, 'blue', '04', ['Algebra'], ['letters that', 'cancel']),
					...moduleCard('m05', 250, 140, 'teal', '05', ['Functions', '& graphs'], []),
					...moduleCard(
						'm06',
						400,
						140,
						'result',
						'06',
						['Geometry &', 'measurement'],
						['circles and π']
					),
					...moduleCard('m07', 550, 140, 'error', '07', ['Coordinate', 'geometry'], []),
					...moduleCard(
						'm08',
						700,
						140,
						'accent',
						'08',
						['Trigonometry'],
						['heights you', "can't climb"]
					),
					oneLine: text(400, 370, '$g = \\dfrac{1}{2\\pi} \\approx 16$ cm, for every ball', {
						size: 22,
						tone: 'result',
						w: 460
					})
				}
			}
		}
	]
};

export default lesson;
