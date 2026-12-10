import type { Entity, Tone } from '@dfs/engine';
import { counter, group, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-counting-and-operations/03-addition-as-combining.md
 * Red beads are r0…r2 and blue beads b0…b3 through steps 1–6, so they slide
 * from their rings into the jar and around inside it.
 */

type Entities = Record<string, Entity>;

const RED: Tone = 'accent';
const BLUE: Tone = 'blue';

const JAR = { x: 400, y: 320, w: 260, h: 140 };
const BEAD_Y = JAR.y + 30;
const slotX = (i: number, cx = JAR.x) => cx + (i - 3) * 36;

const bead = (x: number, y: number, tone: Tone, label?: string) =>
	counter(x, y, { style: 'bead', tone, label });

const jar = (cx = JAR.x, cy = JAR.y) =>
	group(cx, cy, JAR.w, JAR.h, { style: 'jar', tone: 'muted' });

/**
 * Beads in the jar, in the given left-to-right order of ids
 * (`r…` red, `b…` blue), with optional tags.
 */
function inJar(order: string[], tags?: (i: number) => string | undefined, cx = JAR.x, cy = JAR.y) {
	const out: Entities = {};
	order.forEach((id, i) => {
		out[id] = bead(slotX(i, cx), cy + BEAD_Y - JAR.y, id.startsWith('r') ? RED : BLUE, tags?.(i));
	});
	return out;
}

const REDS_FIRST = ['r0', 'r1', 'r2', 'b0', 'b1', 'b2', 'b3'];
const BLUES_FIRST = ['b0', 'b1', 'b2', 'b3', 'r0', 'r1', 'r2'];

/** The two starting rings of step 1. */
const rings = (): Entities => ({
	redGroup: group(180, 150, 150, 80, { tone: RED }),
	blueGroup: group(620, 150, 180, 80, { tone: BLUE }),
	r0: bead(144, 150, RED),
	r1: bead(180, 150, RED),
	r2: bead(216, 150, RED),
	b0: bead(566, 150, BLUE),
	b1: bead(602, 150, BLUE),
	b2: bead(638, 150, BLUE),
	b3: bead(674, 150, BLUE)
});

/** Lid over the 4 blue beads (slots 0–3), labelled "4". */
const lid = () =>
	group((slotX(0) + slotX(3)) / 2, BEAD_Y, 4 * 36, 40, {
		style: 'box',
		tone: BLUE,
		filled: true,
		label: '4',
		labelPos: 'top'
	});

/** Step 7: a tray of 7 beads with a divider after `left` beads. */
function splitRow(left: number): Entities {
	const x = (i: number) => 268 + i * 44;
	const out: Entities = {
		tray: group(400, 230, 340, 70, { style: 'tray', tone: 'muted' })
	};
	for (let i = 0; i < 7; i++) out[`x${i}`] = bead(x(i), 230, i < left ? RED : BLUE);
	const dx = x(left) - 22;
	out.divider = segment(dx, 182, dx, 278, { tone: 'ink', width: 3 });
	out.work = panel(290, 320, 220, [`$${left} + ${7 - left} = 7$`], { size: 22, lineH: 40 });
	return out;
}

const lesson: LessonInput = {
	id: 'addition-as-combining',
	title: 'Addition: putting together',
	summary:
		'See addition as putting collections together, find a faster way than counting everything, and discover why adding zero changes nothing.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['what-is-a-number'],
	metrics: [
		{ key: 'part1', label: 'Part 1' },
		{ key: 'part2', label: 'Part 2' },
		{ key: 'total', label: 'Total' }
	],
	goals: [
		{ text: 'Addition means putting collections together and counting the total', step: 2 },
		{ text: 'Read and write $3 + 4 = 7$', step: 3 },
		{ text: 'Count on from a number instead of counting everything', step: 4 },
		{ text: 'Split a number into parts in different ways', step: 7 }
	],
	steps: [
		{
			short: 'How many altogether?',
			chapter: 'problem',
			title: 'How many beads are in the jar now?',
			body: [
				'You have 3 red beads and 4 blue beads. You pour them all into one jar.',
				'How many beads are in the jar? Let’s find out, and see what is really going on when we add.'
			],
			changes: ['+ 3 red beads', '+ 4 blue beads', '+ empty jar with "?"'],
			metrics: { part1: 3, part2: 4, total: '?' },
			scene: {
				entities: {
					...rings(),
					jar: jar(),
					q: text(400, 215, '? beads', { size: 28, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Put together',
			chapter: 'explore',
			title: 'Pour them in and count them all',
			body: [
				'Pour both groups into the jar. Now count everything: one, two, three (the reds), four, five, six, seven (the blues).',
				'There are <b>7</b> beads. Putting groups together and finding how many there are in total is called <b>addition</b>. The total is called the <b>sum</b>.'
			],
			changes: ['~ both groups move into the jar', '+ counting tags 1–7', '~ "?" → "7"'],
			metrics: { part1: 3, part2: 4, total: 7 },
			scene: {
				entities: {
					jar: jar(),
					...inJar(REDS_FIRST, (i) => String(i + 1)),
					q: text(400, 215, '7 beads', { size: 28, tone: 'result' })
				}
			}
		},
		{
			short: 'The symbols',
			chapter: 'technique',
			title: 'Writing it as $3 + 4 = 7$',
			body: [
				'We write this as <b>3 + 4 = 7</b>. The sign + is read “plus”. It means “put together with”.',
				'The sign = is read “equals”. For now, read it as “is the same amount as”. (A later lesson looks at = much more closely.)'
			],
			changes: ['+ panel line "3 + 4 = 7"', '+ links from numbers to beads'],
			metrics: { part1: 3, part2: 4, total: 7 },
			scene: {
				entities: {
					jar: jar(),
					...inJar(REDS_FIRST),
					lab3: text(slotX(1), 312, '3', { size: 22, tone: RED }),
					lab4: text((slotX(4) + slotX(5)) / 2, 312, '4', { size: 22, tone: BLUE }),
					q: text(400, 215, '7 beads', { size: 28, tone: 'result' }),
					work: panel(560, 280, 200, ['$3 + 4 = 7$'], { size: 24, lineH: 40 })
				}
			}
		},
		{
			short: 'Count on',
			chapter: 'technique',
			title: 'A faster way: count on',
			body: [
				'You don’t have to count every bead from one. Start with the 4 blue beads already in the jar. You know there are 4, so put a lid on them.',
				'Now drop in the reds and keep counting <b>from where you are</b>: five, six, seven. This is called <b>counting on</b>. Starting from the bigger group saves time.'
			],
			callout: {
				kind: 'tip',
				text: 'Starting with the bigger number means fewer counts: 4 then three more, not 3 then four more.'
			},
			changes: [
				'~ blue beads under a lid labelled "4"',
				'~ red beads drop in one by one, tagged 5, 6, 7'
			],
			metrics: { part1: 3, part2: 4, total: 7 },
			scene: {
				entities: {
					jar: jar(),
					...inJar(BLUES_FIRST, (i) => (i >= 4 ? String(i + 1) : undefined)),
					lid: lid()
				}
			}
		},
		{
			short: 'Where to start',
			chapter: 'predict',
			title: 'What is the first word when you count on from 4?',
			body: [
				'You are counting on from 4. The first red bead drops in. Which word do you say for it?'
			],
			revealBody: [
				'<b>five</b>. The 4 blue beads are already counted under the lid. The new bead is the fifth bead, so its word is five.'
			],
			callout: {
				kind: 'warn',
				text: 'A very common slip is to say “four, five, six” for the three red beads, and get 6. “Four” belongs to the last blue bead, not the first red one.'
			},
			changes: ['+ "?" bubble on the first red bead', '~ (after you answer) "?" → "five"'],
			metrics: { part1: 3, part2: 4, total: 7 },
			predict: {
				question: 'Counting on from 4, the first new bead is…',
				choices: [
					{
						text: 'four',
						hint: 'Four is the last bead under the lid. The new bead comes after it.'
					},
					{ text: 'five', correct: true },
					{
						text: 'one',
						hint: 'Counting on means you don’t restart. You carry on from the lid.'
					}
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						jar: jar(),
						...inJar(BLUES_FIRST.slice(0, 5)),
						r1: bead(600, 200, RED),
						r2: bead(640, 200, RED),
						lid: lid(),
						bubble: text(slotX(4), 300, revealed ? 'five' : '?', {
							size: 24,
							tone: revealed ? 'result' : 'unknown'
						})
					}
				}
			})
		},
		{
			short: 'Adding zero',
			chapter: 'derive',
			title: 'What happens when you add zero?',
			body: [
				'What if you pour in a group with <b>no</b> beads? You add nothing to the jar, so it still holds 7.',
				'So 7 + 0 = 7. The same reasoning works for any number: <b>adding zero never changes a number</b>, because nothing has been put in.'
			],
			changes: ['+ empty group "0" pouring in', '+ panel line "7 + 0 = 7"'],
			metrics: { part1: 7, part2: 0, total: 7 },
			scene: {
				entities: {
					zero: group(400, 170, 120, 60, { tone: 'muted', dashed: true, label: '0' }),
					jar: jar(),
					...inJar(BLUES_FIRST),
					work: panel(560, 280, 200, ['$7 + 0 = 7$'], { size: 24, lineH: 40 })
				}
			}
		},
		{
			short: 'Ways to make 7',
			chapter: 'explore',
			title: 'Seven can be split in many ways',
			body: [
				'Slide the divider along the row. The total never changes: there are always 7 beads. Only the split changes.',
				'So 7 = 1 + 6 = 2 + 5 = 3 + 4, and so on. These pairs are called <b>number bonds</b> of 7. Knowing the bonds of 10 (like 3 + 7 and 4 + 6) will help you a lot later.'
			],
			callout: {
				kind: 'insight',
				text: 'Notice 3 + 4 and 4 + 3 both appear. Swapping the parts does not change the total, since it is the same row of beads.'
			},
			changes: ['+ row of 7 beads with a movable divider', '~ panel line follows the divider'],
			metrics: { part1: 3, part2: 4, total: 7 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'split', label: 'Divider', min: 0, max: 7, value: 3 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const left = Number(v.split);
				return {
					scene: { entities: splitRow(left) },
					metrics: { part1: left, part2: 7 - left, total: 7 }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Addition</b> puts collections together. The total is the <b>sum</b>.</li><li>3 + 4 = 7 is read “three plus four equals seven”.</li><li><b>Count on</b> from the bigger number. The first new object gets the next word.</li><li>Adding <b>zero</b> changes nothing.</li><li>A number can be split into parts in many ways (number bonds).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what if you take some beads <b>out</b> of the jar? That is subtraction.'
			},
			changes: ['− slider row', '~ panel becomes recap'],
			metrics: { part1: 3, part2: 4, total: 7 },
			scene: {
				entities: {
					jar: jar(220, 300),
					...inJar(REDS_FIRST, undefined, 220, 300),
					rules: panel(
						400,
						150,
						360,
						['$3 + 4 = 7$', '$7 + 0 = 7$', '$7 = 1 + 6 = 2 + 5 = 3 + 4$'],
						{ title: 'Addition', size: 20, lineH: 40 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Count on 5 from 8. Which number do you land on?',
			answer: 13,
			explain: 'Start at 8 and say five more words: 9, 10, 11, 12, 13. So $8 + 5 = 13$.'
		},
		{
			kind: 'choice',
			question: 'Which of these is another way to split 7 into two parts?',
			choices: [{ text: '5 + 3' }, { text: '2 + 4' }, { text: '3 + 4', correct: true }],
			explain: '$3 + 4 = 7$. The others make 8 and 6.'
		}
	]
};

export default lesson;
