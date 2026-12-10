import type { Entity, Tone } from '@dfs/engine';
import { counter, group, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-counting-and-operations/04-subtraction-as-taking-away.md
 * The nine rotis keep the ids o0…o8 through steps 1–4 (grid on the plate,
 * three taken off, then a numbered row).
 */

type Entities = Record<string, Entity>;

const PLATE = { x: 400, y: 230 };
const roti = (x: number, y: number, o: { text?: string; tone?: Tone; crossed?: boolean } = {}) =>
	counter(x, y, {
		style: 'coin',
		r: 18,
		tone: o.tone ?? 'given',
		text: o.text,
		crossed: o.crossed
	});

/** Roti k (0–8) in the 3 × 3 arrangement on the plate. */
const gridPos = (k: number) => ({
	x: PLATE.x + ((k % 3) - 1) * 50,
	y: PLATE.y + (Math.floor(k / 3) - 1) * 50
});

const plate = () => group(PLATE.x, PLATE.y, 300, 200, { style: 'plate', tone: 'muted' });

/** The question line: "9 rotis. 3 are eaten." and "? left" (or the answer). */
const question = (left: string, tone: Tone): Entities => ({
	qa: text(470, 70, '9 rotis. 3 are eaten.', { size: 24, anchor: 'end' }),
	qb: text(485, 70, `${left} left`, { size: 24, anchor: 'start', tone })
});

/** Rotis 0–5 on the plate (tagged 1–6) and 6–8 taken off to the side, crossed. */
function takenAway(tags: boolean): Entities {
	const out: Entities = { plate: plate() };
	for (let k = 0; k < 6; k++) {
		const p = gridPos(k);
		out[`o${k}`] = roti(p.x, p.y, { text: tags ? String(k + 1) : undefined });
	}
	for (let k = 6; k < 9; k++)
		out[`o${k}`] = roti(640, 180 + (k - 6) * 50, { tone: 'muted', crossed: true });
	return out;
}

const ROW_Y = 260;
const rowX = (k: number) => 160 + k * 60;

/** Step 4: the rotis in a numbered row; after the reveal 9, 8, 7 lift away. */
function countBack(revealed: boolean): Entities {
	const out: Entities = {
		plate: group(400, ROW_Y, 620, 80, { style: 'plate', tone: 'muted' }),
		q: text(400, 90, '9 − 3: count back 3', { size: 28 })
	};
	for (let k = 0; k < 9; k++) {
		const gone = revealed && k >= 6;
		out[`o${k}`] = roti(rowX(k), gone ? 360 : ROW_Y, {
			text: String(k + 1),
			tone: gone ? 'muted' : k === 8 ? 'accent' : 'given',
			crossed: gone
		});
	}
	['8', '7', '6'].forEach((v, i) => {
		out[`bubble${i}`] = text(rowX(8 - i), 180, revealed ? v : '?', {
			size: 28,
			tone: revealed ? 'result' : 'unknown'
		});
	});
	return out;
}

/** Step 5: Asha's 9 stickers over Ben's 6, paired. */
function stickers(): Entities {
	const x = (i: number) => 200 + i * 45;
	const out: Entities = {
		ashaName: text(120, 170, 'Asha', { size: 20 }),
		benName: text(120, 270, 'Ben', { size: 20, tone: 'teal' })
	};
	for (let i = 0; i < 6; i++)
		out[`pair${i}`] = segment(x(i), 185, x(i), 255, { tone: 'muted', width: 1.8 });
	for (let i = 0; i < 9; i++)
		out[`asha${i}`] = counter(x(i), 170, { tone: i < 6 ? 'given' : 'accent' });
	for (let i = 0; i < 6; i++) out[`ben${i}`] = counter(x(i), 270, { tone: 'teal' });
	return out;
}

/** Step 6: a jar holding 6 green beads and the 3 orange beads poured in. */
function jarOfNine(cx: number, cy: number): Entities {
	const out: Entities = {
		jar: group(cx, cy, 300, 160, { style: 'jar', tone: 'muted' })
	};
	for (let i = 0; i < 6; i++)
		out[`g${i}`] = counter(cx + (i - 2.5) * 36, cy + 45, { style: 'bead', tone: 'teal' });
	for (let i = 0; i < 3; i++)
		out[`y${i}`] = counter(cx + (i - 1) * 36, cy + 5, { style: 'bead', tone: 'given' });
	return out;
}

const FAMILY = ['$6 + 3 = 9$', '$3 + 6 = 9$', '$9 - 3 = 6$', '$9 - 6 = 3$'];

/** Step 7: a card showing `start − take` with counters, crosses and ghosts. */
function card(id: string, cx: number, start: number, take: number): Entities {
	const out: Entities = {
		[`${id}Card`]: group(cx, 190, 320, 200, { style: 'box', tone: 'muted' }),
		[`${id}Title`]: text(cx, 120, `$${start} - ${take}$`, { size: 26 })
	};
	const n = Math.max(start, take);
	for (let i = 0; i < n; i++) {
		const x = cx - 128 + i * 32;
		const real = i < start;
		const crossed = start >= take ? i >= start - take : true;
		out[`${id}${i}`] = counter(x, 190, {
			r: 13,
			tone: real ? (crossed ? 'muted' : 'given') : 'muted',
			crossed,
			opacity: real ? 1 : 0.15
		});
	}
	const left = start - take;
	out[`${id}Left`] =
		left >= 0
			? text(cx, 245, `${left} left`, { size: 22, tone: 'result' })
			: text(cx, 245, '?', { size: 30, tone: 'unknown' });
	return out;
}

const lesson: LessonInput = {
	id: 'subtraction-as-taking-away',
	title: 'Subtraction: taking away and difference',
	summary:
		'Subtraction answers two questions, “how many are left?” and “how many more?”, and it always undoes addition.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['addition-as-combining'],
	metrics: [
		{ key: 'start', label: 'First' },
		{ key: 'taken', label: 'Second' },
		{ key: 'left', label: 'Answer' }
	],
	goals: [
		{ text: 'Subtraction as taking away: how many are left', step: 2 },
		{ text: 'Count back correctly', step: 4 },
		{ text: 'Subtraction as difference: how many more', step: 5 },
		{ text: 'Subtraction undoes addition', step: 6 }
	],
	steps: [
		{
			short: 'Rotis',
			chapter: 'problem',
			title: 'How many rotis are left?',
			body: [
				'There are 9 rotis on the plate. Your family eats 3 of them.',
				'How many are left? You might know the answer already. Let’s look at what is actually happening, because it will help with harder questions later.'
			],
			changes: ['+ plate with 9 rotis', '+ question text'],
			metrics: { start: 9, taken: '?', left: '?' },
			scene: {
				entities: {
					plate: plate(),
					...Object.fromEntries(
						Array.from({ length: 9 }, (_, k) => {
							const p = gridPos(k);
							return [`o${k}`, roti(p.x, p.y)];
						})
					),
					...question('?', 'unknown')
				}
			}
		},
		{
			short: 'Take away',
			chapter: 'explore',
			title: 'Take some away, count what is left',
			body: [
				'Take 3 rotis off the plate. Then count the ones still there: one, two, three, four, five, six.',
				'There are <b>6</b> left. Finding how many remain after some are removed is called <b>subtraction</b>.'
			],
			changes: [
				'~ 3 rotis moved off and crossed out',
				'+ tags 1–6 on remaining rotis',
				'~ "?" → "6"'
			],
			metrics: { start: 9, taken: 3, left: 6 },
			scene: { entities: { ...takenAway(true), ...question('6', 'result') } }
		},
		{
			short: 'The symbol',
			chapter: 'technique',
			title: 'Writing it as $9 - 3 = 6$',
			body: [
				'We write this as <b>9 − 3 = 6</b>. The sign − is read “minus”. Here it means “take away”.',
				'The first number is what you start with. The second is what you remove. The answer, 6, is called the <b>difference</b>. You’ll see why it has that name in a moment.'
			],
			changes: ['+ panel line "9 − 3 = 6"'],
			metrics: { start: 9, taken: 3, left: 6 },
			scene: {
				entities: {
					...takenAway(false),
					...question('6', 'result'),
					work: panel(310, 355, 180, ['$9 - 3 = 6$'], { size: 24, lineH: 40 })
				}
			}
		},
		{
			short: 'Count back',
			chapter: 'predict',
			title: 'Counting back: which words do you say?',
			body: [
				'Instead of counting what is left, you can <b>count back</b>. Remove rotis from the end of the row, one at a time, saying the number that is left each time.',
				'You start with 9. When you take the first roti away, which word do you say?'
			],
			revealBody: [
				'<b>eight</b>, because 8 rotis are now left. Then seven, then six. Three words for three rotis, and you land on 6.'
			],
			callout: {
				kind: 'warn',
				text: 'Many people count “nine, eight, seven” and get 7. But 9 is where you start, not one of the steps. Each word you say should be how many are left after a roti goes.'
			},
			changes: [
				'~ rotis rearranged into a numbered row',
				'+ three "?" bubbles',
				'~ (after you answer) bubbles fill "8", "7", "6" as rotis 9, 8, 7 lift away'
			],
			metrics: { start: 9, taken: 3, left: 6 },
			predict: {
				question: 'After taking the first roti from 9, you say…',
				choices: [
					{ text: 'nine', hint: 'Nine is what you had before anything was taken.' },
					{ text: 'eight', correct: true },
					{ text: 'seven', hint: 'Only one roti has gone so far. How many remain?' }
				]
			},
			scene: { entities: countBack(false) },
			live: ({ revealed }) => ({ scene: { entities: countBack(revealed) } })
		},
		{
			short: 'How many more?',
			chapter: 'explore',
			title: 'Subtraction also finds a difference',
			body: [
				'Asha has 9 stickers and Ben has 6. How many <b>more</b> does Asha have? Nothing is taken away here. Instead, pair the stickers up.',
				'Six pairs form, and Asha has 3 left over. So she has 3 more. This is also subtraction: <b>9 − 6 = 3</b>. The answer measures how far apart the two numbers are, which is why it is called the difference.'
			],
			callout: {
				kind: 'concept',
				text: 'Subtraction answers two kinds of question: “how many are left?” and “how many more (or fewer)?”'
			},
			changes: ['− plate', '+ two rows of stickers, paired', '+ panel line "9 − 6 = 3"'],
			metrics: { start: 9, taken: 6, left: 3 },
			scene: {
				entities: {
					...stickers(),
					work: panel(300, 340, 200, ['$9 - 6 = 3$'], { size: 24, lineH: 40 })
				}
			}
		},
		{
			short: 'Undoing addition',
			chapter: 'derive',
			title: 'Why subtraction undoes addition',
			body: [
				'Put 3 beads into a jar of 6, and you have 9. Take those same 3 back out, and you are back to 6. Taking away <b>undoes</b> putting in.',
				'So every addition fact gives you subtraction facts for free. Because 6 + 3 = 9, you know 9 − 3 = 6 and 9 − 6 = 3. These four facts are called a <b>fact family</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Stuck on 9 − 3? Ask “3 plus what makes 9?” Counting on from 3 to 9 takes 6 steps.'
			},
			changes: ['− sticker rows', '+ jar with beads pouring in and out', '+ fact-family table'],
			metrics: { start: 9, taken: 3, left: 6 },
			scene: {
				entities: {
					...jarOfNine(240, 270),
					family: panel(450, 140, 280, FAMILY, { title: 'Fact family', size: 22, lineH: 40 })
				}
			}
		},
		{
			short: 'Order matters',
			chapter: 'insight',
			title: '$9 - 3$ is not the same as $3 - 9$',
			body: [
				'With addition, order did not matter. With subtraction it does. 9 − 3 means “start with 9, take 3”. That leaves 6.',
				'3 − 9 means “start with 3, take 9”. With only the counting numbers you know so far, there is no answer: you run out after 3. Later in the course you will meet numbers below zero that do answer it.',
				'Two more facts: taking away 0 leaves a number unchanged (7 − 0 = 7), and taking away everything leaves zero (7 − 7 = 0).'
			],
			changes: ['− jar', '+ two comparison cards', '+ lines "7 − 0 = 7", "7 − 7 = 0"'],
			metrics: { start: 9, taken: 3, left: 6 },
			scene: {
				entities: {
					...card('a', 200, 9, 3),
					...card('b', 600, 3, 9),
					more: panel(300, 320, 200, ['$7 - 0 = 7$', '$7 - 7 = 0$'], { size: 20, lineH: 36 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Subtraction</b> finds how many are left (take away) or how many more (difference).</li><li>9 − 3 = 6 is read “nine minus three equals six”.</li><li>When you count back, your first word is one less than where you start.</li><li>Subtraction <b>undoes</b> addition: 6 + 3 = 9 means 9 − 3 = 6.</li><li>Order matters: 9 − 3 is not 3 − 9.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what does “=” really mean? It is not “the answer comes next”.'
			},
			changes: ['− cards', '~ panel becomes recap'],
			metrics: { start: 9, taken: 3, left: 6 },
			scene: {
				entities: {
					rules: panel(130, 60, 260, ['$9 - 3 = 6$', '$9 - 6 = 3$', '$7 - 0 = 7$', '$7 - 7 = 0$'], {
						title: 'Subtraction',
						size: 22,
						lineH: 40
					}),
					family: panel(430, 60, 260, FAMILY, { title: 'Fact family', size: 22, lineH: 40 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Meera has 12 stickers and Kabir has 7. How many more stickers does Meera have?',
			answer: 5,
			unit: 'stickers',
			explain:
				'The difference is $12 - 7 = 5$: match 7 of Meera’s stickers with Kabir’s, and 5 are left over.'
		},
		{
			kind: 'choice',
			question: 'You know $6 + 5 = 11$. Which subtraction must also be true?',
			choices: [
				{ text: '11 − 6 = 4' },
				{ text: '11 − 5 = 6', correct: true },
				{ text: '6 − 5 = 11' }
			],
			explain: 'Subtraction undoes addition: take the 5 back off 11 and you are back at 6.'
		}
	]
};

export default lesson;
