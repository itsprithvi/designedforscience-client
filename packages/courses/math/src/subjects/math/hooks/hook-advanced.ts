import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	card,
	counter,
	group,
	line,
	panel,
	plot,
	point,
	polygon,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/hooks/hook-advanced.md
 * People keep the ids p0…p69 throughout, so the class of 23 slides into the
 * small grid beside the graph, and five of them into the pairs picture.
 */

type Entities = Record<string, Entity>;

/** Chance (0–1) that at least two of n people share a birthday. */
function chance(n: number): number {
	let distinct = 1;
	for (let k = 0; k < n; k++) distinct *= (365 - k) / 365;
	return 1 - distinct;
}
const pct = (n: number) => `${(chance(n) * 100).toFixed(1)}%`;
const pairs = (n: number) => (n * (n - 1)) / 2;
const sep = (v: number) => v.toLocaleString('en-US');

/** The class of 23 in a 6-column grid, each with a "?" birthday tag. */
function classroom(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 23; i++) {
		const c = i % 6;
		const r = Math.floor(i / 6);
		out[`p${i}`] = counter(80 + c * 68, 95 + r * 88, { style: 'person', r: 22, label: '?' });
	}
	return out;
}

const question = (answer?: string): Entities => ({
	q1: text(615, 100, 'two share a birthday:', {
		size: 22,
		tone: answer ? 'result' : 'unknown'
	}),
	q2: text(615, 140, answer ? `chance ≈ ${answer}` : 'chance = ?', {
		size: 26,
		tone: answer ? 'result' : 'unknown'
	})
});

const CHOICES = ['About 6% (23 out of 365)', 'About 25%', 'About 50%: a coin flip', 'Nearly 100%'];

function answerCards(revealed: boolean): Entities {
	const out: Entities = {};
	CHOICES.forEach((c, i) => {
		const right = i === 2;
		out[`ans${i}`] = card(615, 215 + i * 58, c, {
			w: 290,
			h: 46,
			size: 16,
			tone: revealed ? (right ? 'result' : 'muted') : 'unknown'
		});
	});
	return out;
}

// Explore: chance graph on the left, people grid (10 per row) on the right.
const F: Frame = { x: 80, y: 60, w: 440, h: 330, xmin: 0, xmax: 70, ymin: 0, ymax: 100 };
const sy50 = F.y + F.h / 2;

function peopleGrid(n: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const c = i % 10;
		const r = Math.floor(i / 10);
		out[`p${i}`] = counter(565 + c * 21.5, 80 + r * 27, {
			style: 'person',
			r: 9,
			tone: i < 23 ? 'blue' : 'teal'
		});
	}
	return out;
}

/** Five people round a circle with all 10 pairs joined. */
function pairsPicture(): Entities {
	const out: Entities = {};
	const pts: [number, number][] = [];
	for (let k = 0; k < 5; k++) {
		const a = ((-90 + 72 * k) * Math.PI) / 180;
		pts.push([190 + 120 * Math.cos(a), 220 + 120 * Math.sin(a)]);
	}
	let e = 0;
	for (let i = 0; i < 5; i++)
		for (let j = i + 1; j < 5; j++)
			out[`edge${e++}`] = segment(pts[i]![0], pts[i]![1], pts[j]![0], pts[j]![1], {
				tone: 'accent',
				width: 2.5
			});
	pts.forEach(([x, y], i) => {
		out[`p${i}`] = counter(x, y, { style: 'person', r: 22 });
	});
	out.pairsL = text(190, 390, '5 people → 10 pairs', { size: 20 });
	return out;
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
		out[`${id}t${i}`] = text(cx, top + 76 + i * 22, t, { size: 16 });
	});
	const hy = top + 76 + title.length * 22 + 20;
	hook.forEach((t, i) => {
		out[`${id}h${i}`] = text(cx, hy + i * 22, t, { size: 15, bold: false });
	});
	return out;
}

const SOLVED = { people: 23, pairs: 253, chance: '50.7%' };

const lesson: LessonInput = {
	id: 'hook-advanced',
	title: 'The birthday puzzle',
	summary:
		'In a class of 23, what are the chances two people share a birthday? Much higher than it feels.',
	level: 'advanced',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'people', label: 'People' },
		{ key: 'pairs', label: 'Pairs' },
		{ key: 'chance', label: 'Chance' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: '23 people in a room',
			body: [
				'A class has <b>23</b> students. What is the chance that at least two of them have the <b>same birthday</b> (the same day and month)?',
				'To keep it fair, ignore 29 February and treat all 365 days as equally likely.'
			],
			changes: ['+ 23 people', '+ question'],
			metrics: { people: 23, pairs: '?', chance: '?' },
			scene: { entities: { ...classroom(), ...question() } }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: "What's the chance?",
			body: ['There are 365 days and only 23 people. Make a guess.'],
			revealBody: [
				"About <b>50.7%</b>: better than a coin flip. Let's add people and watch the chance climb."
			],
			changes: ['+ answer cards'],
			metrics: { people: 23, pairs: '?', chance: '?' },
			predict: {
				question: 'Chance that at least two of the 23 share a birthday?',
				choices: [
					{
						text: 'About 6% (23 out of 365)',
						hint: 'That is roughly the chance someone shares <b>your</b> birthday. But any two people can match, not only you.'
					},
					{ text: 'About 25%', hint: 'Higher. Count how many pairs of people there are.' },
					{ text: 'About 50%: a coin flip', correct: true },
					{ text: 'Nearly 100%', hint: 'Not yet with 23. You need about 57 people for 99%.' }
				]
			},
			scene: { entities: { ...classroom(), ...question(), ...answerCards(false) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: { ...classroom(), ...question('50.7%'), ...answerCards(true) }
							}
						}
					: {}
		},
		{
			short: 'Add people',
			chapter: 'explore',
			title: 'Fill the room',
			body: [
				'Drag the slider to add people. The chance climbs fast: it passes <b>50% at 23 people</b> and 99% at 57.',
				'With 366 people a match is certain, because there are only 365 days. But you get close to certain long before that.'
			],
			changes: ['+ chance graph', '+ people grid', '+ slider'],
			metrics: { people: 10, pairs: 45, chance: '11.7%' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'people', label: 'People', min: 2, max: 70, step: 1, value: 10 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Math.round(Number(v.people));
				const curve: number[] = [];
				for (let k = 1; k <= n; k++) curve.push(k, chance(k) * 100);
				return {
					scene: {
						entities: {
							ax: axes(F, { xstep: 10, ystep: 10, xlabel: 'people', ylabel: 'chance %' }),
							half: line(F, 0, 50, { dashed: true, tone: 'muted', width: 2 }),
							halfL: text(F.x + F.w - 4, sy50 - 14, '50%', {
								size: 15,
								anchor: 'end',
								tone: 'muted'
							}),
							curve: plot(F, curve, { tone: 'result', width: 3.5 }),
							dot: point(F, n, chance(n) * 100, {
								tone: 'result',
								r: 8,
								label: pct(n),
								labelPos: n >= 15 ? 'nw' : 'ne'
							}),
							...peopleGrid(n),
							nPeople: text(670, 300, `${n} people`, { size: 24, tone: 'blue' }),
							nPairs: text(670, 340, `${sep(pairs(n))} pairs`, { size: 20, tone: 'accent' })
						}
					},
					metrics: { people: n, pairs: pairs(n), chance: pct(n) }
				};
			}
		},
		{
			short: 'Count pairs',
			chapter: 'derive',
			title: '253 chances to match',
			body: [
				'The trap is to compare everyone with <b>one</b> person. A match can be <b>any pair</b>, and 23 people make 253 pairs. That is a lot of chances.',
				'To get the exact answer, find the chance that everyone is different: the second person avoids 1 day, the third avoids 2, and so on. Then take it away from 1.'
			],
			callout: {
				kind: 'warn',
				text: '"23 out of 365" is the wrong picture. It counts people, but matches come from pairs, and pairs grow much faster than people.'
			},
			changes: ['− graph', '+ pairs picture', '+ panel'],
			metrics: SOLVED,
			scene: {
				entities: {
					...pairsPicture(),
					work: panel(
						370,
						80,
						405,
						[
							'23 people make $\\dfrac{23 \\times 22}{2} = 253$ pairs',
							'all different:',
							'$\\dfrac{365}{365} \\times \\dfrac{364}{365} \\times \\dots \\times \\dfrac{343}{365} \\approx 0.493$',
							'at least one match: $1 - 0.493 = 0.507$'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Your Advanced path',
			chapter: 'recap',
			title: "What you'll learn next",
			body: [
				'You just counted pairs and multiplied chances. The Advanced layer builds these ideas properly: counting and combinations, vectors and matrices, calculus, and probability and statistics.',
				'<b>When your gut and the maths disagree, the maths wins.</b> This layer shows you how to check it.'
			],
			callout: {
				kind: 'next',
				text: 'Start with sequences: spotting the rule in a pattern.'
			},
			changes: ['− panel', '+ module cards'],
			metrics: SOLVED,
			scene: {
				entities: {
					...moduleCard(
						'm09',
						150,
						230,
						'unknown',
						'09',
						['Sequences, counting,', 'vectors & matrices'],
						['counting pairs', 'and orders']
					),
					...moduleCard('m10', 400, 230, 'teal', '10', ['Calculus'], ['how things change']),
					...moduleCard(
						'm11',
						650,
						230,
						'error',
						'11',
						['Statistics &', 'probability'],
						['chances you can trust']
					),
					oneLine: text(400, 365, '23 people → 253 pairs → 50.7%', { size: 22, tone: 'result' })
				}
			}
		}
	]
};

export default lesson;
