import type { Entity } from '@dfs/engine';
import {
	axes,
	card,
	counter,
	group,
	line,
	panel,
	plot,
	point,
	rect,
	segment,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the birthday paradox.
 * People keep the ids p0…p79 throughout, so the 23 players slide from the
 * pitch into the circle of pairs, five of them into the small pairs picture,
 * and the crowd into the grid beside the graph. Model: 365 equally likely
 * birthdays, 29 February ignored.
 */

type Entities = Record<string, Entity>;

/** Chance (0–1) that at least two of n people share a birthday. */
function chance(n: number): number {
	let distinct = 1;
	for (let k = 0; k < n; k++) distinct *= (365 - k) / 365;
	return 1 - distinct;
}
const pct = (n: number) => {
	const v = chance(n) * 100;
	return `${v.toFixed(v >= 99.9 ? 2 : 1)}%`;
};
const pairs = (n: number) => (n * (n - 1)) / 2;

/** 22 players and a referee on a pitch, in rough 4-4-2 shapes. */
function pitch(): Entities {
	const out: Entities = {
		field: rect(40, 60, 440, 300, { tone: 'teal', fill: 0.12, width: 2 }),
		half: segment(260, 60, 260, 360, { tone: 'teal', width: 2 })
	};
	const team = [
		[60, 210],
		[110, 110],
		[110, 175],
		[110, 245],
		[110, 310],
		[170, 110],
		[170, 175],
		[170, 245],
		[170, 310],
		[225, 170],
		[225, 250]
	];
	team.forEach(([x, y], i) => {
		out[`p${i}`] = counter(x!, y!, { style: 'person', r: 15, tone: 'blue' });
		out[`p${i + 11}`] = counter(520 - x!, y!, { style: 'person', r: 15, tone: 'accent' });
	});
	out.p22 = counter(260, 210, { style: 'person', r: 15, tone: 'ink' });
	out.pitchL = text(260, 390, '22 players + 1 referee = 23 people', { size: 17 });
	return out;
}

/** n people evenly round a circle; with `links`, every pair joined (or only pairs with p0). */
function circle(
	n: number,
	o: { cx?: number; cy?: number; r?: number; links?: 'all' | 'you'; prefix?: string } = {}
): Entities {
	const { cx = 230, cy = 225, r = 160, prefix = 'p' } = o;
	const pts: [number, number][] = [];
	for (let k = 0; k < n; k++) {
		const a = ((-90 + (360 * k) / n) * Math.PI) / 180;
		pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
	}
	const out: Entities = {};
	if (o.links) {
		let e = 0;
		for (let i = 0; i < n; i++)
			for (let j = i + 1; j < n; j++) {
				if (o.links === 'you' && i !== 0) continue;
				out[`${prefix}e${e++}`] = segment(pts[i]![0], pts[i]![1], pts[j]![0], pts[j]![1], {
					tone: 'accent',
					width: 1,
					alpha: 0.45
				});
			}
	}
	pts.forEach(([x, y], i) => {
		out[`${prefix}${i}`] = counter(x, y, {
			style: 'person',
			r: n > 10 ? 13 : 22,
			tone: prefix === 'p' && i === 0 && o.links === 'you' ? 'blue' : 'ink'
		});
	});
	return out;
}

const myth = (x: number, y: number): Entities => ({
	mythTag: text(x, y - 60, 'common idea: for a 50% chance', {
		size: 14,
		tone: 'unknown'
	}),
	myth: card(x, y, 'you need about 183 people', { w: 270, h: 56, size: 17, tone: 'unknown' }),
	mythWhy: text(x, y + 55, '(half of 365)', { size: 15, tone: 'unknown', bold: false })
});

// Explore: chance graph on the left, people grid on the right.
const F: Frame = { x: 70, y: 50, w: 420, h: 320, xmin: 0, xmax: 80, ymin: 0, ymax: 100 };

function peopleGrid(n: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++)
		out[`p${i}`] = counter(565 + (i % 10) * 21, 70 + Math.floor(i / 10) * 25, {
			style: 'person',
			r: 9,
			tone: i < 23 ? 'blue' : 'teal'
		});
	return out;
}

function curveTo(n: number): number[] {
	const pts: number[] = [];
	for (let k = 1; k <= n; k++) pts.push(k, chance(k) * 100);
	return pts;
}

function graph(n: number): Entities {
	return {
		ax: axes(F, { xstep: 10, ystep: 10, xlabel: 'people', ylabel: 'chance %' }),
		halfLine: line(F, 0, 50, { dashed: true, tone: 'muted', width: 2 }),
		halfL: text(F.x + F.w - 4, sy(F, 50) - 14, '50%', { size: 15, anchor: 'end', tone: 'muted' }),
		curve: plot(F, curveTo(n), { tone: 'result', width: 3.5 }),
		dot: point(F, n, chance(n) * 100, {
			tone: 'result',
			r: 8,
			label: pct(n),
			labelPos: n >= 15 ? 'nw' : 'ne'
		})
	};
}

function slider(n: number): Entities {
	return {
		...graph(n),
		...peopleGrid(n),
		nPeople: text(670, 300, `${n} people`, { size: 22, tone: 'blue' }),
		nPairs: text(
			670,
			335,
			`${pairs(n).toLocaleString('en-US')} ${pairs(n) === 1 ? 'pair' : 'pairs'}`,
			{
				size: 20,
				tone: 'accent'
			}
		),
		guess: text(655, 395, 'the 183 guess: off the chart', { size: 14, tone: 'unknown' })
	};
}

/** Chance that all of the first k people differ, k = 1…23, as falling dots. */
const F2: Frame = { x: 70, y: 60, w: 300, h: 300, xmin: 0, xmax: 24, ymin: 0, ymax: 1 };
function allDifferent(): Entities {
	const pts: number[] = [];
	for (let k = 1; k <= 23; k++) pts.push(k, 1 - chance(k));
	return {
		ax2: axes(F2, { xstep: 4, ystep: 0.25, xlabel: 'people', ylabel: 'all different' }),
		fall: plot(F2, pts, { tone: 'blue', width: 2.5, dots: pts }),
		at23: point(F2, 23, 1 - chance(23), {
			tone: 'error',
			r: 8,
			label: '0.493',
			labelPos: 'sw'
		})
	};
}

const SOLVED = { people: 23, pairs: 253, chance: '50.7%' };

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['probability-basics', 'probability-trees', 'combinations'],
	lesson: {
		id: 'birthday-paradox',
		title: 'The birthday paradox: 23 people is enough',
		summary:
			'How many people do you need for a 50% chance that two share a birthday? Not 183. Just 23.',
		level: 'advanced',
		minutes: 6,
		requires: [],
		version: 1,
		goals: [
			{ text: 'State the birthday result: 23 people give about a 50.7% chance.', step: 2 },
			{ text: 'Count pairs: n people make n(n − 1) ÷ 2 of them.', step: 3 },
			{ text: 'Tell "anyone shares a birthday" apart from "someone shares mine".', step: 7 }
		],
		metrics: [
			{ key: 'people', label: 'People' },
			{ key: 'pairs', label: 'Pairs' },
			{ key: 'chance', label: 'Chance' }
		],
		steps: [
			{
				short: 'A football match',
				chapter: 'problem',
				title: '23 people on a pitch',
				body: [
					'A football match has 22 players and a referee: 23 people. What is the chance that at least two of them share a birthday (the same day and month)?',
					'Most people reason: a year has 365 days, so <b>you need about half of 365, around 183 people, for an even chance</b>. With only 23, a match feels unlikely.'
				],
				changes: ['+ 23 people on a pitch', '+ the common idea'],
				metrics: { people: 23, pairs: '?', chance: '?' },
				scene: {
					entities: {
						...pitch(),
						...myth(640, 210)
					}
				}
			},
			{
				short: '23 is enough',
				chapter: 'insight',
				title: 'About 50.7% with just 23',
				body: [
					'<b>With 23 people, the chance that some two share a birthday is about 50.7%</b>: slightly better than a coin flip.',
					'The trick is that a match can come from <b>any pair</b> of people, not from one particular person. 23 people make 253 pairs, and each pair is a chance to match.'
				],
				callout: {
					kind: 'tip',
					text: 'This uses a simple model: 29 February is ignored and all 365 days are treated as equally likely.'
				},
				changes: ['~ people form a circle', '+ all 253 pairs joined'],
				metrics: SOLVED,
				scene: {
					entities: {
						...circle(23, { links: 'all' }),
						big1: text(600, 170, '23 people', { size: 26, tone: 'blue' }),
						big2: text(600, 220, '253 pairs', { size: 26, tone: 'accent' }),
						big3: text(600, 280, 'chance of a match ≈ 50.7%', { size: 20, tone: 'result' })
					}
				}
			},
			{
				short: 'Count the pairs',
				chapter: 'derive',
				title: 'People grow slowly, pairs grow fast',
				body: [
					'5 people make 10 pairs. In general, each of $n$ people can pair with $n - 1$ others, and that counts every pair twice: <b>$n(n-1) \\div 2$ pairs</b>.',
					'For 23 people: $23 \\times 22 \\div 2 = 253$. Double the people and you get about four times the pairs. That is why the chance climbs so quickly.'
				],
				changes: ['~ only 5 people', '+ their 10 pairs', '+ panel'],
				metrics: SOLVED,
				scene: {
					entities: {
						...circle(5, { links: 'all', cx: 200, cy: 215, r: 130 }),
						pairsL: text(200, 395, '5 people → 10 pairs', { size: 20 }),
						work: panel(
							400,
							90,
							370,
							[
								'each person: $n - 1$ partners',
								'every pair counted twice',
								'pairs $= n(n - 1) \\div 2$',
								'$23 \\times 22 \\div 2 = 253$'
							],
							{ size: 18, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Fill the room',
				chapter: 'explore',
				title: 'Add people and watch the chance',
				body: [
					'Drag the slider to add people. The chance passes <b>50% at 23 people</b>, 90% at 41 and 99% at 57.',
					'In this model a match is certain only with 366 people, since there are 365 days. But it is very nearly certain long before that: 99.9% at 70.'
				],
				changes: ['− pairs picture', '+ chance graph', '+ people grid', '+ slider'],
				metrics: { people: 10, pairs: 45, chance: pct(10) },
				interact: {
					kind: 'slider',
					controls: [{ key: 'people', label: 'People', min: 2, max: 80, step: 1, value: 10 }]
				},
				scene: { entities: slider(10) },
				live: (v) => {
					const n = Math.max(2, Math.min(80, Math.round(Number(v.people))));
					return {
						scene: { entities: slider(n) },
						metrics: { people: n, pairs: pairs(n), chance: pct(n) }
					};
				}
			},
			{
				short: 'The exact sum',
				chapter: 'derive',
				title: 'Work out the 50.7%',
				body: [
					'It is easier to find the chance that <b>everyone is different</b>. The 2nd person must miss 1 taken day ($\\frac{364}{365}$), the 3rd must miss 2 ($\\frac{363}{365}$), and so on to the 23rd ($\\frac{343}{365}$).',
					'Multiply them: about 0.493. So the chance of <b>at least one match</b> is $1 - 0.493 = 0.507$, about 50.7%.'
				],
				changes: ['− graph', '+ "all different" falling with each person', '+ panel'],
				metrics: SOLVED,
				scene: {
					entities: {
						...allDifferent(),
						calc: panel(
							410,
							80,
							365,
							[
								'all 23 different:',
								'$\\frac{365}{365} \\times \\frac{364}{365} \\times \\dots \\times \\frac{343}{365}$',
								'$\\approx 0.493$',
								'at least one match:',
								'$1 - 0.493 = 0.507$'
							],
							{ size: 17, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Clashing IDs',
				chapter: 'explore',
				title: 'Where you meet it: computer IDs',
				body: [
					'Computers often label things with random ID numbers. A 32-bit ID has about 4.3 billion possible values, so clashes sound impossible.',
					'But the birthday maths says a clash becomes more likely than not after only about <b>77,000</b> random IDs. A handy rule: for $N$ equally likely values, a 50% chance of a match needs about $1.18\\sqrt{N}$ items. For birthdays, $1.18\\sqrt{365} \\approx 22.5$: 23 people again.'
				],
				callout: {
					kind: 'insight',
					text: 'Security engineers call deliberately hunting for such clashes a "birthday attack", and choose ID and code lengths with this rule in mind.'
				},
				changes: ['− panel', '+ a box of possible IDs', '+ the rule of thumb'],
				metrics: SOLVED,
				scene: {
					entities: {
						ids: group(230, 210, 380, 260, {
							style: 'box',
							tone: 'muted',
							label: '4,294,967,296 possible IDs',
							labelPos: 'top'
						}),
						...idDots(),
						rule1: text(600, 150, 'about 77,000 random IDs', { size: 18, tone: 'accent' }),
						rule2: text(600, 185, '→ 50% chance of a clash', { size: 18, tone: 'error' }),
						rule3: text(600, 270, '50% needs about $1.18\\sqrt{N}$', { size: 18, tone: 'result' }),
						rule4: text(600, 310, '$N = 365$: about 23 people', { size: 18, tone: 'result' })
					}
				}
			},
			{
				short: 'Not your birthday',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'It does not say that someone in the room probably shares <b>your</b> birthday. With 22 others, that is only 22 pairs, and the chance is about 5.9%. You would need 253 other people to reach 50%.',
					'And it is not a true paradox, only a surprise. Real birthdays are not spread perfectly evenly, which makes a match slightly <b>more</b> likely than this model says, not less.'
				],
				callout: {
					kind: 'warn',
					text: '"Half of 365" answers the wrong question. It counts people, but matches come from pairs, and the number of pairs grows much faster than the number of people.'
				},
				changes: ['− IDs', '+ you vs 22 others', '+ anyone vs anyone'],
				metrics: { people: 23, pairs: '22 vs 253', chance: '5.9% vs 50.7%' },
				scene: {
					entities: {
						...circle(23, { links: 'you', cx: 200, cy: 210, r: 130 }),
						...circle(23, { links: 'all', cx: 590, cy: 210, r: 130, prefix: 'q' }),
						youL: text(200, 380, 'shares YOUR birthday: 5.9%', { size: 17, tone: 'blue' }),
						anyL: text(590, 380, 'any two share: 50.7%', { size: 17, tone: 'result' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>23 people: about a 50.7% chance that some two share a birthday (simple model, 365 equal days).</li><li>Matches come from pairs: $n$ people make $n(n-1) \\div 2$, and 23 make 253.</li><li>Find it as 1 minus the chance that everyone is different.</li><li>Someone sharing <i>your</i> birthday is far less likely: about 5.9% with 22 others.</li></ul>'
				],
				changes: ['− circles', '+ the chance curve up to 23 people'],
				metrics: SOLVED,
				scene: {
					entities: {
						...graph(23),
						...peopleGrid(23),
						nPeople: text(670, 300, '23 people', { size: 22, tone: 'blue' }),
						nPairs: text(670, 335, '253 pairs', { size: 20, tone: 'accent' })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A class has 30 students. Roughly what is the chance that at least two share a birthday?',
				choices: [
					{ text: 'About 8%' },
					{ text: 'About 30%' },
					{ text: 'About 70%', correct: true },
					{ text: 'About 99%' }
				],
				explain:
					'30 people make 435 pairs; the chance all birthdays differ is about 0.29, so a match has about a 71% chance.'
			},
			{
				kind: 'choice',
				question: 'Why is "you need about 183 people for an even chance" wrong?',
				choices: [
					{ text: 'It counts people, but a match can come from any pair', correct: true },
					{ text: 'Because birthdays are mostly in summer' },
					{ text: 'Because 365 is an odd number' }
				],
				explain:
					'The 183 guess counts people, as if each were compared with one fixed date; but any two people can match, and 23 people already make 253 pairs.'
			},
			{
				kind: 'choice',
				question:
					'You are in a room with 22 other people. Roughly what is the chance that one of them has your birthday?',
				choices: [
					{ text: 'About 50%' },
					{ text: 'About 6%', correct: true },
					{ text: 'About 23%' }
				],
				explain:
					'Only the 22 pairs that include you count: $1 - (364/365)^{22} \\approx 0.059$, about 6%.'
			}
		]
	}
};

/** Step 6: random IDs scattered in the box, one clashing pair ringed in red. */
function idDots(): Entities {
	const out: Entities = {};
	let a = 77000;
	const rnd = () => {
		a = (a * 1103515245 + 12345) % 2147483648;
		return a / 2147483648;
	};
	for (let i = 0; i < 34; i++)
		out[`id${i}`] = counter(60 + rnd() * 340, 105 + rnd() * 130, { r: 6, tone: 'accent' });
	out.clashA = counter(300, 285, { r: 8, tone: 'error' });
	out.clashB = counter(318, 287, { r: 8, tone: 'error' });
	out.clashRing = group(309, 286, 60, 44, { style: 'ring', tone: 'error' });
	out.clashL = text(309, 324, 'same ID!', { size: 15, tone: 'error' });
	return out;
}

export default idea;
