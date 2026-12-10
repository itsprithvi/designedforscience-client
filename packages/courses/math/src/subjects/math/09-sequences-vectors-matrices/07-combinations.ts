import type { Entity, Tone } from '@dfs/engine';
import { card, circle, counter, group, panel, slots, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/07-combinations.md
 * Friends keep the ids f0…f4. The 60 ordered lists are cards `c<t>_<p>`
 * (team t = 0…9 in alphabetical order, ordering p = 0…5), so the six ABC
 * cards of step 3 slide into row 0 of the 10 × 6 grid, and each row
 * collapses onto its first card (which then shows the team) on the reveal.
 */

type Entities = Record<string, Entity>;

const NAMES = ['Asha', 'Ben', 'Chen', 'Dev', 'Ela'];
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

/** The 10 teams of 3, in alphabetical order: ABC, ABD, … CDE. */
const TEAMS: string[] = [];
for (let a = 0; a < 5; a++)
	for (let b = a + 1; b < 5; b++)
		for (let c = b + 1; c < 5; c++) TEAMS.push(LETTERS[a]! + LETTERS[b]! + LETTERS[c]!);

/** The 6 orders of a team "xyz": xyz, xzy, yxz, yzx, zxy, zyx. */
const orders = (t: string) => {
	const [x, y, z] = t.split('') as [string, string, string];
	return [x + y + z, x + z + y, y + x + z, y + z + x, z + x + y, z + y + x];
};

const ROW_TONES: Tone[] = ['given', 'blue', 'teal', 'accent', 'result'];

/** Friend i as a lettered counter with the name above. */
const friend = (i: number, x: number, y: number, tone: Tone = 'given'): Entity =>
	counter(x, y, { r: 22, tone, text: LETTERS[i], label: NAMES[i] });

const friendsRow = (y = 120): Entities =>
	Object.fromEntries(NAMES.map((_, i) => [`f${i}`, friend(i, 160 + i * 120, y)]));

/** All 60 ordered lists as a 10 × 6 grid; `merged` collapses each row onto one team card. */
function listGrid(merged: boolean, cx0 = 130, labels = true): Entities {
	const out: Entities = {};
	TEAMS.forEach((t, r) => {
		const y = 45 + r * 40;
		const tone = ROW_TONES[r % ROW_TONES.length];
		orders(t).forEach((o, p) => {
			// Merged: the first card slides to the middle and shows the team; the rest fade out.
			if (merged && p > 0) return;
			const x = merged ? cx0 + 2.5 * 64 : cx0 + p * 64;
			out[`c${r}_${p}`] = card(x, y, merged ? t : o, {
				w: merged ? 120 : 58,
				h: 32,
				size: 15,
				tone
			});
		});
		if (labels && !merged) out[`rl${r}`] = text(cx0 - 60, y, '?', { size: 18, tone: 'unknown' });
	});
	return out;
}

/** Step 7: example cards that flip over when tapped. */
const EXAMPLES = [
	{
		front: 'Handshakes among 6 people',
		back: 'order doesn’t matter: combination, ${}^6C_2 = 15$',
		tone: 'result' as Tone
	},
	{
		front: 'Lock code of 3 different digits',
		back: 'order matters: permutation, ${}^{10}P_3 = 720$',
		tone: 'accent' as Tone
	},
	{
		front: '3 pizza toppings from 8',
		back: 'order doesn’t matter: combination, ${}^8C_3 = 56$',
		tone: 'result' as Tone
	}
];

const exampleCards = (flipped: string[]): Entities =>
	Object.fromEntries(
		EXAMPLES.map((ex, i) => [
			`k${i}`,
			card(400, 115 + i * 115, ex.front, {
				w: 560,
				h: 84,
				size: 20,
				flip: flipped.includes(`k${i}`) ? 1 : 0,
				back: ex.back,
				backTone: ex.tone
			})
		])
	);

/** Step 6: A, B, C in the "go" ring and D, E in the "stays home" ring. */
function goStay(focus: 'go' | 'stay'): Entities {
	const go = focus === 'go';
	return {
		goRing: group(270, 225, 380, 130, {
			tone: go ? 'result' : 'muted',
			filled: go,
			label: 'go',
			labelPos: 'bottom'
		}),
		stayRing: group(625, 225, 260, 130, {
			tone: go ? 'muted' : 'accent',
			filled: !go,
			label: 'stays home',
			labelPos: 'bottom'
		}),
		f0: friend(0, 160, 235, go ? 'result' : 'given'),
		f1: friend(1, 270, 235, go ? 'result' : 'given'),
		f2: friend(2, 380, 235, go ? 'result' : 'given'),
		f3: friend(3, 565, 235, go ? 'given' : 'accent'),
		f4: friend(4, 685, 235, go ? 'given' : 'accent'),
		eq: text(400, 345, '${}^5C_3 = {}^5C_2 = 10$', { size: 28 }),
		how: text(400, 395, go ? 'choose the 3 who go: 10 ways' : 'choose the 2 who stay: 10 ways', {
			size: 18,
			tone: go ? 'result' : 'accent',
			bold: false
		})
	};
}

/** Step 8: 5 boys and 4 girls; one team of 3 boys and 2 girls is ringed. */
const boysGirls = (): Entities => ({
	boyPool: text(170, 60, '5 boys: 3 chosen', { size: 17, tone: 'blue' }),
	girlPool: text(430, 60, '4 girls: 2 chosen', { size: 17, tone: 'accent' }),
	b0: counter(110, 250, { style: 'person', tone: 'blue', r: 20 }),
	b1: counter(170, 250, { style: 'person', tone: 'blue', r: 20 }),
	b2: counter(230, 250, { style: 'person', tone: 'blue', r: 20 }),
	b3: counter(140, 110, { style: 'person', tone: 'blue', r: 20 }),
	b4: counter(200, 110, { style: 'person', tone: 'blue', r: 20 }),
	g0: counter(400, 250, { style: 'person', tone: 'accent', r: 20 }),
	g1: counter(460, 250, { style: 'person', tone: 'accent', r: 20 }),
	g2: counter(400, 110, { style: 'person', tone: 'accent', r: 20 }),
	g3: counter(460, 110, { style: 'person', tone: 'accent', r: 20 }),
	boyRing: group(170, 250, 220, 100, { tone: 'blue', label: '3 boys', labelPos: 'bottom' }),
	girlRing: group(430, 250, 160, 100, { tone: 'accent', label: '2 girls', labelPos: 'bottom' })
});

const lesson: LessonInput = {
	id: 'combinations',
	title: "Combinations: order doesn't matter",
	summary: 'Pick a team of 3 from 5 friends, and find the count by removing the orderings.',
	minutes: 9,
	level: 'advanced',
	version: 1,
	requires: ['permutations'],
	metrics: [
		{ key: 'ordered', label: 'Ordered lists' },
		{ key: 'repeats', label: 'Orders per team' },
		{ key: 'groups', label: 'Groups' }
	],
	goals: [
		{ text: 'See that each group of $r$ appears $r!$ times in the ordered list', step: 3 },
		{
			text: 'Derive ${}^nC_r = \\dfrac{{}^nP_r}{r!} = \\dfrac{n!}{r!\\,(n-r)!}$',
			step: 5
		},
		{ text: 'Use the symmetry ${}^nC_r = {}^nC_{n-r}$', step: 6 },
		{ text: 'Decide between permutation and combination', step: 7 }
	],
	steps: [
		{
			short: 'Teams?',
			chapter: 'problem',
			title: 'How many different teams?',
			body: [
				'Five friends want to enter a quiz, but a team has only 3 members. Nobody in the team has a special role.',
				'How many <b>different teams</b> could they make?'
			],
			changes: ['+ 5 friends', '+ empty team ring', '+ question'],
			metrics: { ordered: '?', repeats: '?', groups: '?' },
			scene: {
				entities: {
					...friendsRow(),
					ring: group(400, 270, 340, 110, {
						tone: 'muted',
						label: 'team of 3',
						labelPos: 'bottom'
					}),
					seat0: circle(300, 270, 24, { dashed: true, tone: 'muted' }),
					seat1: circle(400, 270, 24, { dashed: true, tone: 'muted' }),
					seat2: circle(500, 270, 24, { dashed: true, tone: 'muted' }),
					q: text(400, 395, 'teams = ?', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'In order first',
			chapter: 'explore',
			title: 'Pretend order matters',
			body: [
				'You already know how to count picks <b>in order</b>: 5 choices for the first pick, 4 for the second, 3 for the third.',
				'That gives ${}^5P_3 = 60$ ordered lists. But many of them are the same team.'
			],
			changes: ['+ three slots', '+ panel'],
			metrics: { ordered: 60, repeats: '?', groups: '?' },
			scene: {
				entities: {
					...friendsRow(),
					slots: slots(60, 240, [5, 4, 3], {
						captions: ['1st pick', '2nd pick', '3rd pick']
					}),
					work: panel(420, 245, 360, ['${}^5P_3 = 5 \\times 4 \\times 3 = 60$ ordered lists'], {
						size: 17
					})
				}
			}
		},
		{
			short: 'One team, 6 lists',
			chapter: 'derive',
			title: 'The same team appears 6 times',
			body: [
				'Take the team Asha, Ben and Chen. In the ordered lists it shows up as ABC, ACB, BAC, BCA, CAB and CBA.',
				'That is every way to order 3 people: <b>$3! = 6$</b>. Every team of 3 appears exactly 6 times among the 60 lists.'
			],
			changes: ['− slots', '+ 6 list cards for team ABC', '+ ring'],
			metrics: { ordered: 60, repeats: 6, groups: '?' },
			scene: {
				entities: {
					...friendsRow(),
					ring: group(400, 265, 660, 100, {
						tone: 'given',
						label: 'team {A, B, C}',
						labelPos: 'top'
					}),
					...Object.fromEntries(
						orders('ABC').map((o, p) => [
							`c0_${p}`,
							card(140 + p * 104, 265, o, { w: 90, h: 50, tone: 'given', size: 20 })
						])
					),
					fact: text(400, 375, '$3 \\times 2 \\times 1 = 3! = 6$', { size: 26 })
				}
			}
		},
		{
			short: 'How many teams?',
			chapter: 'predict',
			title: 'How many teams?',
			body: [
				'The 60 ordered lists sort into rows. Each row holds the 6 orders of one team.',
				'How many rows, so how many teams, are there?'
			],
			changes: ['+ 10 × 6 grid of all 60 lists'],
			metrics: { ordered: 60, repeats: 6, groups: '?' },
			predict: {
				question: 'How many different teams of 3?',
				choices: [
					{ text: '10', correct: true },
					{
						text: '60',
						hint: 'That counts ABC and CBA as different teams. They are the same 3 people.'
					},
					{ text: '20', hint: 'Each team appears 6 times, not 3. Divide 60 by 6.' },
					{ text: '15', hint: 'Check: how many times does each team appear in the 60 lists?' }
				]
			},
			scene: {
				entities: {
					...listGrid(false),
					n60: text(640, 170, '60 ordered lists', { size: 20 }),
					n6: text(640, 215, '6 in each row', { size: 20 }),
					rows: text(640, 275, 'rows = ?', { size: 26, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...listGrid(true),
									n60: text(640, 170, '60 ordered lists', { size: 20 }),
									n6: text(640, 215, '6 in each row', { size: 20 }),
									rows: text(640, 275, '$60 \\div 6 = 10$ teams', { size: 26, tone: 'result' })
								}
							},
							metrics: { ordered: 60, repeats: 6, groups: 10 }
						}
					: {}
		},
		{
			short: 'The formula',
			chapter: 'derive',
			title: 'Divide out the orderings',
			body: [
				'A choice of $r$ things from $n$ where order does not matter is a <b>combination</b>. We write the count as ${}^nC_r$, or as $\\binom{n}{r}$: $n$ on top of $r$ inside tall round brackets, with no fraction line. Both are read "n choose r" and mean the same number.',
				'Count in order, then divide by the $r!$ ways each group can be ordered: <b>${}^nC_r = \\dfrac{{}^nP_r}{r!} = \\dfrac{n!}{r!\\,(n-r)!}$</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Two ways to write the same number: ${}^5C_3 = \\binom{5}{3} = 10$. You will meet both in books and on calculators (some calculators show $C(n, r)$ or nCr).'
			},
			changes: ['− grid', '+ 10 team cards', '+ panel'],
			metrics: { ordered: 60, repeats: 6, groups: 10 },
			scene: {
				entities: {
					...Object.fromEntries(
						TEAMS.map((t, r) => [
							`c${r}_0`,
							card(90 + (r % 2) * 120, 75 + Math.floor(r / 2) * 72, t, {
								w: 100,
								h: 48,
								size: 18,
								tone: ROW_TONES[r % ROW_TONES.length]
							})
						])
					),
					work: panel(
						320,
						90,
						450,
						[
							'${}^5C_3 = \\binom{5}{3} = \\dfrac{{}^5P_3}{3!} = \\dfrac{60}{6} = 10$',
							'${}^nC_r = \\dfrac{{}^nP_r}{r!}$',
							'${}^nC_r = \\dfrac{n!}{r!\\,(n-r)!}$'
						],
						{ size: 19, lineH: 40, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Picking is leaving',
			chapter: 'insight',
			title: 'Choosing 3 to go = choosing 2 to stay',
			body: [
				'Every time you choose 3 people to go, you have also chosen the 2 who stay. Each team matches exactly one pair left behind.',
				'So ${}^5C_3 = {}^5C_2 = 10$. In general, <b>${}^nC_r = {}^nC_{n-r}$</b>. The formula agrees: swapping $r$ and $n - r$ leaves $\\dfrac{n!}{r!\\,(n-r)!}$ unchanged.'
			],
			changes: ['− team cards', '+ "go" and "stay" rings'],
			metrics: { ordered: '—', repeats: '—', groups: 10 },
			interact: {
				kind: 'toggle',
				key: 'ring',
				label: 'Highlight',
				value: 'go',
				options: [
					{ value: 'go', label: 'go (3 people)' },
					{ value: 'stay', label: 'stay (2 people)' }
				]
			},
			scene: { entities: goStay('go') },
			live: (v) => ({
				scene: { entities: goStay(String(v.ring) === 'stay' ? 'stay' : 'go') },
				metrics: { ordered: '—', repeats: '—', groups: 10 }
			})
		},
		{
			short: 'Which one?',
			chapter: 'technique',
			title: 'Does swapping change the answer?',
			body: [
				'Ask one question: <b>if I swap two chosen items, is it a different result?</b>',
				'A handshake between Asha and Ben is the same as one between Ben and Asha: combination. A lock code 3-7-1 is not the same as 1-7-3: permutation, even though people call it a "combination lock".'
			],
			callout: {
				kind: 'warn',
				text: 'Same items, different order, different result → permutation. Same items, any order, same result → combination. Mixing these up is the most common counting mistake.'
			},
			changes: ['− rings', '+ three example cards'],
			metrics: { ordered: '—', repeats: '—', groups: '—' },
			interact: {
				kind: 'tap',
				key: 'flipped',
				label: 'Tap each card to turn it over',
				mode: 'many',
				targets: ['k0', 'k1', 'k2']
			},
			scene: { entities: exampleCards([]) },
			live: (v) => ({ scene: { entities: exampleCards(tapped(v.flipped)) } })
		},
		{
			short: 'Two choices',
			chapter: 'technique',
			title: '3 boys and 2 girls',
			body: [
				'A team needs 3 boys from 5 and 2 girls from 4. Choose the boys: ${}^5C_3 = 10$ ways. Choose the girls: ${}^4C_2 = 6$ ways.',
				"Any boys' group can go with any girls' group, so the counting principle multiplies: <b>10 × 6 = 60</b> teams."
			],
			changes: ['− example cards', '+ two pools and rings', '+ panel'],
			metrics: { ordered: '—', repeats: '—', groups: 60 },
			interact: {
				kind: 'input',
				prompt: 'How many handshakes if 10 people each shake hands once with everyone else?',
				answer: 45,
				hints: [
					{
						values: [90],
						text: 'That counts Asha shaking Ben’s hand and Ben shaking Asha’s as two. A handshake is a pair.'
					},
					{ values: [100], text: 'Nobody shakes their own hand, and each pair shakes once.' }
				],
				otherHint: 'A handshake is a choice of 2 people from 10, and order does not matter.'
			},
			scene: {
				entities: {
					...boysGirls(),
					work: panel(
						560,
						120,
						210,
						['${}^5C_3 = 10$', '${}^4C_2 = 6$', '$10 \\times 6 = 60$ teams'],
						{
							highlight: 2
						}
					)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...boysGirls(),
									work: panel(
										560,
										120,
										210,
										['${}^5C_3 = 10$', '${}^4C_2 = 6$', '$10 \\times 6 = 60$ teams'],
										{ highlight: 2 }
									),
									hands: text(
										400,
										380,
										'handshakes: ${}^{10}C_2 = \\dfrac{10 \\times 9}{2} = 45$',
										{
											size: 20,
											tone: 'result'
										}
									)
								}
							}
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>combination</b> is a choice where order does not matter.</li><li>Each group of $r$ appears $r!$ times in the ordered list, so ${}^nC_r = \\dfrac{{}^nP_r}{r!} = \\dfrac{n!}{r!\\,(n-r)!}$.</li><li>Choosing $r$ to take is choosing $n - r$ to leave: ${}^nC_r = {}^nC_{n-r}$.</li><li>Swap test: different result → permutation; same result → combination.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: these "choose" numbers make a famous triangle, and they are the numbers in front of every term when you expand $(a + b)^n$.'
			},
			changes: ['− pools', '+ summary grid'],
			metrics: { ordered: 60, repeats: 6, groups: 10 },
			scene: {
				entities: {
					...listGrid(true, 30, false),
					rule: text(560, 200, '${}^nC_r = \\dfrac{{}^nP_r}{r!}$', { size: 34 }),
					sub: text(560, 280, '$\\dfrac{60}{6} = 10$ teams', { size: 22, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'In how many ways can 2 students be chosen from 8 to carry a banner together?',
			answer: 28,
			explain: 'Order does not matter: ${}^8C_2 = \\frac{8 \\times 7}{2!} = 28$.'
		},
		{
			kind: 'choice',
			question: 'Which of these is equal to ${}^{10}C_3$?',
			choices: [
				{ text: '${}^{10}C_7$', correct: true },
				{ text: '${}^{10}P_3$' },
				{ text: '${}^{7}C_3$' }
			],
			explain:
				'Choosing 3 to take is the same as choosing 7 to leave behind, so ${}^{10}C_3 = {}^{10}C_7 = 120$. ${}^{10}P_3 = 720$ counts orders too.'
		}
	]
};

export default lesson;
