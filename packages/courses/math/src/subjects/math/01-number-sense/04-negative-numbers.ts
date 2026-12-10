import type { Entity, Tone } from '@dfs/engine';
import {
	at,
	circle,
	dot,
	group,
	interval,
	jump,
	numberLine,
	panel,
	segment,
	text,
	tile
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/04-negative-numbers.md
 * The line is drawn as two halves: `line` (0 and up, in ink) and `neg`
 * (below 0, in accent), so the new negative labels stand out.
 */

type Entities = Record<string, Entity>;

const Y = 280;
/** −10…10 across the stage. */
const FULL = { x: 60, y: Y, width: 680, min: -10, max: 10 };
const X = (v: number) => at(FULL, v);

/** The −10…10 line as a positive half and an accent negative half. */
const halves = (y = Y): Entities => ({
	line: numberLine({ x: 400, y, width: 340, min: 0, max: 10, step: 1 }),
	neg: numberLine({
		x: 60,
		y,
		width: 340,
		min: -10,
		max: 0,
		step: 1,
		tone: 'accent',
		labels: { '0': '' }
	})
});

/** −6…6 integer line (x 100…700), arrows both ends. */
const INT = { x: 100, y: Y, width: 600, min: -6, max: 6 };
const XI = (v: number, y = Y) => at({ ...INT, y }, v);

/** A draggable temperature card `c{id}` (a labelled tile) centred at (x, y). */
const card = (id: string, x: number, y: number, label: string, tone: Tone = 'muted'): Entities => ({
	[`c${id}`]: tile(x - 36, y - 22, '1', { w: 72, h: 44, label, tone })
});

const CONTEXTS: Record<string, { n: number; scene: Entities }> = {
	lift: {
		n: -1,
		scene: {
			line: numberLine({
				x: 400,
				y: 400,
				width: 340,
				min: -2,
				max: 3,
				step: 1,
				vertical: true,
				labels: { '0': 'Ground', '-1': '−1 (parking)', '-2': '−2 (parking)' }
			}),
			pick: dot(400, 400 - 68, { tone: 'accent' }),
			note: text(430, 332, 'lift button −1', { size: 20, anchor: 'start', tone: 'accent' })
		}
	},
	sea: {
		n: -4,
		scene: {
			line: numberLine({
				x: 400,
				y: 400,
				width: 340,
				min: -5,
				max: 5,
				step: 1,
				vertical: true,
				labels: { '0': 'sea level' }
			}),
			water: segment(412, 230, 720, 230, { tone: 'blue', dashed: true }),
			bird: dot(400, 230 - 3 * 34, { tone: 'given' }),
			birdT: text(430, 128, 'bird at +3 m', { size: 20, anchor: 'start' }),
			pick: dot(400, 230 + 4 * 34, { tone: 'accent' }),
			note: text(430, 366, 'fish at −4 m', { size: 20, anchor: 'start', tone: 'accent' })
		}
	},
	money: {
		n: -5,
		scene: {
			line: numberLine({ ...FULL, step: 1, labels: { '0': 'nothing' } }),
			wallet: dot(X(5), Y, { tone: 'result', label: '₹5' }),
			walletT: text(X(5), 345, 'wallet', { size: 18 }),
			pick: dot(X(-5), Y, { tone: 'accent', label: '−₹5' }),
			note: text(X(-5), 345, 'owing ₹5', { size: 18, tone: 'accent' })
		}
	}
};

/** The five temperature cards. */
const TEMPS = [2, -4, -1, 0, -6];
const fmt = (v: number) => `${v < 0 ? '−' : ''}${Math.abs(v)} °C`;
/** Where each card starts, in line units, jumbled (no card starts over its own value). */
const HOME = [-8, 8, -4, 4, 0];
const HOME_Y = 70;
/** The line the cards are dropped on, and how close (vertically) counts as "on it". */
const DROP_Y = 260;
const ON_LINE = 50;
const WRONG_HINT = 'Count steps from 0. Negative numbers go left.';

/** Where card `i` is: free (x, y), or dropped on the line at tick `v`. */
function cardState(vars: Record<string, unknown>, i: number) {
	const v = Number(vars[`card${i}X`]);
	const y = Number(vars[`card${i}Y`]);
	const onLine = Math.abs(y - DROP_Y) < ON_LINE;
	return { v, y, onLine, right: onLine && v === TEMPS[i] };
}

const lesson: LessonInput = {
	id: 'negative-numbers',
	title: 'Below zero: negative numbers',
	summary:
		'Extend the number line past zero to the left, and meet the numbers that measure cold days, basements and money owed.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['the-number-line'],
	metrics: [
		{ key: 'n', label: 'Number' },
		{ key: 'opposite', label: 'Opposite' },
		{ key: 'dist', label: 'Distance from 0' }
	],
	goals: [
		{ text: 'Extend the number line to the left of 0 with negative numbers', step: 2 },
		{ text: 'Opposites, and distance from zero', step: 4 },
		{ text: 'Compare negative numbers: further right is still bigger', step: 6 },
		{ text: 'Know the word “integer” and order a list of integers', step: 8 }
	],
	steps: [
		{
			short: 'A cold night',
			chapter: 'problem',
			title: 'What does the thermometer say?',
			body: [
				'It’s a winter night in the mountains. In the afternoon it was 2 °C. Now the red line has dropped below the 0 mark: 3 marks below it.',
				'What temperature is that? And how can a number be less than zero?'
			],
			changes: ['+ thermometer with liquid 3 ticks below 0', '+ "? °C"', '+ afternoon card 2 °C'],
			metrics: { n: '?', opposite: '?', dist: '?' },
			scene: {
				entities: {
					line: numberLine({
						x: 220,
						y: 380,
						width: 320,
						min: -6,
						max: 10,
						step: 1,
						vertical: true,
						labelEvery: 0,
						labels: Object.fromEntries(Array.from({ length: 11 }, (_, i) => [String(i), String(i)]))
					}),
					bulb: circle(220, 402, 16, { tone: 'error', filled: true }),
					liquid: segment(220, 390, 220, 380 - 3 * 20, { tone: 'error', width: 10 }),
					q: text(250, 320, '? °C', { size: 30, tone: 'unknown', anchor: 'start' }),
					card: group(600, 220, 280, 200, { style: 'box', tone: 'muted' }),
					mini: numberLine({
						x: 510,
						y: 290,
						width: 140,
						min: -2,
						max: 10,
						step: 1,
						vertical: true,
						labelEvery: 0
					}),
					miniLiquid: segment(510, 290, 510, 290 - (4 / 12) * 140, { tone: 'error', width: 8 }),
					after: text(640, 220, 'Afternoon: 2 °C', { size: 20 })
				}
			}
		},
		{
			short: 'Past zero',
			chapter: 'explore',
			title: 'Keep stepping left past 0',
			body: [
				'Lay the thermometer on its side. Now it looks like a number line. Each step left is “one less”. So step left past 0, with the same equal steps.',
				'One step below zero is <b>−1</b> (said “minus one” or “negative one”), then −2, −3 and so on. These are <b>negative numbers</b>: numbers less than zero. The thermometer reads <b>−3 °C</b>, three degrees below zero.'
			],
			callout: {
				kind: 'concept',
				text: 'Numbers greater than zero are <b>positive</b>. Numbers less than zero are <b>negative</b>, and are written with a minus sign in front: −3.'
			},
			changes: [
				'~ thermometer rotates to a horizontal line',
				'+ ticks and labels −1 to −10',
				'~ "?" → "−3 °C"'
			],
			metrics: { n: -3, opposite: '?', dist: '?' },
			scene: {
				entities: {
					...halves(),
					reading: dot(X(-3), Y, { tone: 'error' }),
					q: text(X(-3), 230, '−3 °C', { size: 30, tone: 'result' })
				}
			}
		},
		{
			short: 'Everyday negatives',
			chapter: 'explore',
			title: 'Where you meet negative numbers',
			body: [
				'Negative numbers show up whenever there’s a zero point with something on <b>both sides</b> of it.',
				'A lift button “−1” is one floor below the ground floor. A fish 4 m under the sea is at −4 m. If you have no money and owe a friend ₹5, your money is −₹5: you’d need ₹5 to get back to zero.'
			],
			changes: ['+ toggle with three context skins on the same line'],
			metrics: { n: -4, opposite: '?', dist: '?' },
			interact: {
				kind: 'toggle',
				key: 'context',
				label: 'Context',
				value: 'sea',
				options: [
					{ value: 'lift', label: 'Lift' },
					{ value: 'sea', label: 'Sea level' },
					{ value: 'money', label: 'Money' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = CONTEXTS[String(v.context)] ?? CONTEXTS.sea!;
				return {
					scene: { entities: c.scene },
					metrics: { n: c.n, opposite: '?', dist: '?' }
				};
			}
		},
		{
			short: 'Opposites',
			chapter: 'insight',
			title: 'Mirror numbers: opposites',
			body: [
				'3 and −3 are the same distance from zero, but on <b>opposite sides</b>. We call them <b>opposites</b>. Fold the line at 0 and they land on each other.',
				'The distance of a number from 0 is called its <b>absolute value</b>, written with straight bars: |−3| = 3 and |3| = 3. Zero sits in the middle. It is <b>neither</b> positive nor negative, and it is its own opposite.'
			],
			changes: [
				'+ dots at 3 and −3',
				'+ distance braces',
				'+ mirror line at 0',
				'+ "neither" label at 0'
			],
			metrics: { n: -3, opposite: 3, dist: 3 },
			scene: {
				entities: {
					...halves(),
					mirror: segment(400, 120, 400, 262, { tone: 'muted', dashed: true }),
					bp: interval(X(0) + 4, X(3), 260, { style: 'brace', tone: 'blue', label: '3 steps' }),
					bn: interval(X(-3), X(0) - 4, 260, {
						style: 'brace',
						tone: 'given',
						label: '3 steps'
					}),
					a: dot(X(3), Y, { tone: 'blue' }),
					b: dot(X(-3), Y, { tone: 'given' }),
					zero: text(400, 340, 'neither', { size: 18, tone: 'accent' }),
					abs: text(400, 400, '$|-3| = 3$ and $|3| = 3$', { size: 24 })
				}
			}
		},
		{
			short: 'Right is still bigger',
			chapter: 'derive',
			title: 'Further right is still bigger',
			body: [
				'On the whole line, each step right is still “one more”. Walk from −5 to −2: that’s three steps right, so −2 is <b>3 more</b> than −5.',
				'So −2 > −5. It fits real life: −2 °C is warmer than −5 °C, and the car park on level −2 is higher than level −5. The rule from before still holds: <b>further right means bigger</b>.'
			],
			changes: ['− opposites picture', '+ dots at −5 and −2', '+ 3-hop jump', '+ thermometer card'],
			metrics: { n: -2, opposite: 2, dist: 2 },
			scene: {
				entities: {
					...halves(),
					...Object.fromEntries(
						[0, 1, 2].map((i) => [`j${i}`, jump(X(-5 + i), X(-4 + i), Y, { height: 30 })])
					),
					a: dot(X(-5), Y, { tone: 'given' }),
					b: dot(X(-2), Y, { tone: 'result' }),
					hopT: text(X(-3.5), 220, '+3: three steps right, each one more', {
						size: 16,
						tone: 'result'
					}),
					card: group(600, 120, 280, 70, { style: 'box', tone: 'muted' }),
					cardT: text(600, 120, '−5 °C → −2 °C: warmer', { size: 20 })
				}
			}
		},
		{
			short: 'Which is colder?',
			chapter: 'predict',
			title: 'Which is bigger, −7 or −3?',
			body: ['Which is bigger: −7 or −3? Pick the symbol that goes in the box.'],
			revealBody: [
				'−3 is to the right of −7, so <b>−7 < −3</b>. −7 °C is colder than −3 °C. The number with the bigger digit is the <b>smaller</b> number here, because it’s further below zero.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t compare negative numbers by their digits. −7 is <b>further from</b> zero than −3, but on the left side, so it is smaller. Picture the thermometer: −7 is colder.'
			},
			changes: [
				'− walk picture',
				'+ "−7 ☐ −3"',
				'~ (after you answer) dots at −7 and −3, box shows "<"'
			],
			metrics: { n: -7, opposite: 7, dist: 7 },
			predict: {
				question: '−7 ☐ −3',
				choices: [
					{ text: '<', correct: true },
					{ text: '>', hint: 'Which is colder: −7 °C or −3 °C? Colder means smaller.' },
					{ text: '=', hint: 'They are different places on the line, so they can’t be equal.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...halves(),
						cmp: text(400, 130, revealed ? '−7 < −3' : '−7 ☐ −3', {
							size: 40,
							tone: revealed ? 'result' : 'unknown'
						}),
						...(revealed
							? {
									a: dot(X(-7), Y, { tone: 'given', label: '−7' }),
									b: dot(X(-3), Y, { tone: 'blue', label: '−3' })
								}
							: {})
					}
				}
			})
		},
		{
			short: 'Integers',
			chapter: 'technique',
			title: 'A name for the whole family: integers',
			body: [
				'The whole numbers 0, 1, 2, 3… together with their opposites −1, −2, −3… are called the <b>integers</b>: …, −3, −2, −1, 0, 1, 2, 3, …',
				'The line goes on forever in <b>both</b> directions. There is no smallest integer, and no biggest one either. A positive number can be written with a plus sign, +4, or without: 4. Both mean the same.'
			],
			changes: [
				'− "−7 ☐ −3"',
				'+ integer beads −6 to 6',
				'+ brackets "negative" / "zero" / "positive"',
				'+ arrowheads both ends'
			],
			metrics: { n: '?', opposite: '?', dist: '?' },
			scene: {
				entities: {
					line: numberLine({ ...INT, step: 1, arrows: true }),
					...Object.fromEntries(
						Array.from({ length: 13 }, (_, i) => [
							`d${i}`,
							dot(XI(i - 6), Y, {
								r: 8,
								tone: i < 6 ? 'accent' : i === 6 ? 'muted' : 'blue'
							})
						])
					),
					bNeg: interval(XI(-6), XI(-1), 250, {
						style: 'brace',
						tone: 'accent',
						label: 'negative'
					}),
					bZero: interval(XI(0) - 18, XI(0) + 18, 250, {
						style: 'brace',
						tone: 'muted',
						label: 'zero'
					}),
					bPos: interval(XI(1), XI(6), 250, { style: 'brace', tone: 'blue', label: 'positive' }),
					bAll: interval(XI(-6), XI(6), 170, { style: 'brace', tone: 'ink', label: 'integers' }),
					dotsL: text(50, Y, '…', { size: 28 }),
					dotsR: text(750, Y, '…', { size: 28 })
				}
			}
		},
		{
			short: 'Put them in order',
			chapter: 'explore',
			title: 'Order these temperatures',
			body: [
				'Five cities, five temperatures. Drag each card to its place on the line.',
				'Read them from left to right to get them in order from smallest (coldest) to biggest (warmest): <b>−6, −4, −1, 0, 2</b>.'
			],
			changes: ['+ five temperature cards', '~ cards dragged onto the line', '+ ordered row'],
			metrics: { n: '?', opposite: '?', dist: '?' },
			interact: {
				kind: 'drag',
				handles: TEMPS.map((t, i) => ({
					target: `c${i}`,
					label: `the ${fmt(t)} card`,
					x: { key: `card${i}X`, min: -10, max: 10, step: 1, value: HOME[i]! },
					y: { key: `card${i}Y`, min: 60, max: 400, step: 0, value: HOME_Y },
					// Pointer → nearest tick on the −10…10 line, and the height above it.
					project: (p: { x: number; y: number }) => ({
						[`card${i}X`]: FULL.min + ((p.x - FULL.x) / FULL.width) * (FULL.max - FULL.min),
						[`card${i}Y`]: p.y
					})
				}))
			},
			scene: { entities: {} },
			live: (v) => {
				const out: Entities = { ...halves(DROP_Y) };
				const states = TEMPS.map((_, i) => cardState(v, i));
				let hinted = false;
				TEMPS.forEach((t, i) => {
					const c = states[i]!;
					if (c.right) {
						// Snapped to its tick; 0 sits higher so it doesn't cover −1.
						Object.assign(out, card(String(i), X(t), t === 0 ? 145 : 200, fmt(t), 'result'));
						out[`p${i}`] = dot(X(t), DROP_Y, { r: 7, tone: 'result' });
					} else if (c.onLine) {
						Object.assign(out, card(String(i), X(c.v), 200, fmt(t), 'error'));
						out[`p${i}`] = dot(X(c.v), DROP_Y, { r: 7, tone: 'error' });
						if (!hinted) {
							hinted = true;
							out.hint = text(Math.min(560, Math.max(240, X(c.v))), 330, WRONG_HINT, {
								size: 17,
								tone: 'error'
							});
						}
					} else Object.assign(out, card(String(i), X(c.v), c.y, fmt(t)));
				});
				const placed = TEMPS.filter((_, i) => states[i]!.right);
				if (placed.length === 5) {
					out.order = text(400, 370, '−6, −4, −1, 0, 2', { size: 28, tone: 'result' });
					out.orderT = text(400, 410, 'coldest → warmest', { size: 16, tone: 'muted' });
				}
				const last = placed.length ? Math.min(...placed) : undefined;
				return {
					scene: { entities: out },
					metrics:
						last === undefined
							? { n: '?', opposite: '?', dist: '?' }
							: { n: last, opposite: last === 0 ? 0 : -last, dist: Math.abs(last) }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Negative numbers</b> are less than zero and sit to the <b>left</b> of 0.</li><li>3 and −3 are <b>opposites</b>: the same distance from 0, on opposite sides.</li><li>Distance from 0 is the <b>absolute value</b>: |−3| = 3.</li><li>Further <b>right</b> is always <b>bigger</b>: −2 > −5, and −7 < −3.</li><li>Zero is neither positive nor negative. The <b>integers</b> are …, −2, −1, 0, 1, 2, …</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: walk left and right with integers to add and subtract them.'
			},
			changes: ['− cards', '+ recap panel'],
			metrics: { n: -3, opposite: 3, dist: 3 },
			scene: {
				entities: {
					line: numberLine({ ...INT, y: 370, step: 1, arrows: true }),
					a: dot(XI(3, 370), 370, { tone: 'blue', label: '3' }),
					b: dot(XI(-3, 370), 370, { tone: 'given', label: '−3' }),
					mirror: segment(400, 320, 400, 352, { tone: 'muted', dashed: true }),
					rules: panel(
						150,
						30,
						500,
						[
							'Negative numbers sit left of 0',
							'3 and −3 are opposites',
							'Absolute value: $|-3| = 3$',
							'Further right is bigger: $-7 < -3$',
							'Zero is neither positive nor negative'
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
			question: 'Which temperature is the coldest?',
			choices: [{ text: '−2 °C' }, { text: '3 °C' }, { text: '−8 °C', correct: true }],
			explain: '−8 is furthest left on the number line, so it is the smallest (coldest).'
		},
		{
			kind: 'choice',
			question: 'Which list is in order from smallest to biggest?',
			choices: [
				{ text: '−1, −5, 0, 2' },
				{ text: '−5, −1, 0, 2', correct: true },
				{ text: '0, −1, −5, 2' }
			],
			explain: 'Read the number line from left to right: −5 is left of −1, then 0, then 2.'
		},
		{
			kind: 'number',
			question: 'How many steps is −9 from 0 on the number line?',
			answer: 9,
			unit: 'steps',
			explain: '−9 is 9 steps to the left of 0, the same distance as 9 is to the right.'
		}
	]
};

export default lesson;
