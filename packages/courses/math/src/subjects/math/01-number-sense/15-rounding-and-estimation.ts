import type { Entity } from '@dfs/engine';
import {
	at,
	counter,
	dot,
	group,
	interval,
	jump,
	numberLine,
	panel,
	placeChart,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/15-rounding-and-estimation.md
 * The rounding dot keeps the id `pt` so it slides as the line rescales.
 * Taller landmark and halfway ticks are short `segment`s over the line;
 * the tinted halves are `interval` bands. In step 3 the learner drags `pt`.
 */

type Entities = Record<string, Entity>;
type Line = { x: number; y: number; width: number; min: number; max: number };

/** Taller ticks at the two landmarks and a coloured halfway tick. */
function marks(line: Line, half: number): Entities {
	const tick = (v: number, tone: 'ink' | 'accent', h: number) =>
		segment(at(line, v), line.y - h, at(line, v), line.y + h, { tone, width: 4 });
	return {
		lmL: tick(line.min, 'ink', 18),
		lmR: tick(line.max, 'ink', 18),
		half: tick(half, 'accent', 16)
	};
}

const L10: Line = { x: 100, y: 240, width: 600, min: 340, max: 350 };
const L100: Line = { x: 100, y: 240, width: 600, min: 300, max: 400 };

/** The 340–350 line with ones digits under the ticks and the halves tinted. */
function tensLine(o: { halfUp?: boolean } = {}): Entities {
	const out: Entities = {
		line: numberLine({ ...L10 }),
		down: interval(at(L10, 340), at(L10, 344), L10.y, { tone: 'blue' }),
		up: interval(at(L10, o.halfUp ? 345 : 346), at(L10, 350), L10.y, { tone: 'given' }),
		downLbl: text(at(L10, 342), 90, 'rounds down to 340', { size: 17, tone: 'blue' }),
		upLbl: text(at(L10, 348), 90, 'rounds up to 350', { size: 17, tone: 'accent' }),
		...marks(L10, 345)
	};
	for (let v = 340; v <= 350; v++)
		out[`od${v}`] = text(at(L10, v), 300, String(v % 10), { size: 16, tone: 'muted' });
	return out;
}

/** Arrow from the dot to the landmark it rounds to (none if it is on a landmark). */
function roundArrow(line: Line, n: number, to: number, label: string): Entities {
	if (n === to) return {};
	return {
		arrow: jump(at(line, n), at(line, to), line.y, {
			tone: 'result',
			label,
			height: Math.min(70, Math.abs(at(line, to) - at(line, n)) * 0.6 + 30)
		})
	};
}

const chart34768 = (x: number, y: number, h = 100) => ({
	chart: placeChart(
		x,
		y,
		['Ten thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones'],
		['3', '4', '7', '6', '8'],
		{ colW: 100, h, highlight: [2] }
	),
	box: group(x + 150, y + h / 2, 104, h + 10, { style: 'box', tone: 'accent' })
});

const lesson: LessonInput = {
	id: 'rounding-and-estimation',
	title: 'Rounding whole numbers and estimating',
	summary:
		'Round by asking which landmark on the number line is closer, then use rounded numbers to catch mistakes in seconds.',
	minutes: 8,
	level: 'beginner',
	version: 1,
	requires: ['place-value', 'the-number-line'],
	metrics: [
		{ key: 'n', label: 'Number' },
		{ key: 'to', label: 'Nearest' },
		{ key: 'half', label: 'Halfway' },
		{ key: 'rounded', label: 'Rounded' }
	],
	goals: [
		{ text: 'Round to the nearest ten by finding the closer landmark on the number line', step: 3 },
		{ text: 'Round to the nearest hundred or thousand by looking at one digit', step: 6 },
		{ text: 'Avoid the "rounding in a chain" mistake', step: 7 },
		{ text: 'Estimate a calculation and use it to check an answer', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Is "about 35,000" fair for 34,768?',
			body: [
				'The exact count at a match was 34,768 fans. A reporter wrote "about 35,000".',
				'When is "about" fair, and when is it wrong? Let’s start with a smaller number, 347, and a number line.'
			],
			changes: ['+ exact count', '+ newspaper headline', '+ question'],
			metrics: { n: '34,768', to: '?', half: '?', rounded: '?' },
			scene: {
				entities: {
					count: text(400, 100, '34,768 fans', { size: 40 }),
					paper: group(400, 250, 400, 110, { style: 'box', tone: 'ink', filled: true }),
					head: text(400, 250, 'About 35,000 fans!', { size: 32 }),
					fair: text(400, 360, 'fair? ?', { size: 26, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Two landmarks',
			chapter: 'explore',
			title: 'Which ten is 347 nearest to?',
			body: [
				'347 sits between two tens: 340 and 350. These are its <b>landmarks</b>.',
				'From 347 back to 340 is 7 steps. Forward to 350 is only 3 steps. So 347 is closer to 350. <b>Rounding to the nearest ten</b> means replacing a number with the closer ten: $347 \\approx 350$.'
			],
			callout: {
				kind: 'concept',
				text: 'The sign $\\approx$ means "is approximately equal to". Rounding keeps the size of the number: 347 becomes 350, not 35.'
			},
			changes: ['− headline', '+ number line 340–350 with 347 and distances'],
			metrics: { n: 347, to: 'ten', half: '?', rounded: 350 },
			scene: {
				entities: {
					line: numberLine({ ...L10 }),
					lmL: segment(at(L10, 340), 222, at(L10, 340), 258, { width: 4 }),
					lmR: segment(at(L10, 350), 222, at(L10, 350), 258, { width: 4 }),
					dL: interval(at(L10, 340) + 4, at(L10, 347) - 4, 215, {
						style: 'brace',
						tone: 'blue',
						label: '7'
					}),
					dR: interval(at(L10, 347) + 4, at(L10, 350) - 4, 215, {
						style: 'brace',
						tone: 'accent',
						label: '3'
					}),
					pt: dot(at(L10, 347), L10.y, { r: 10, tone: 'given' }),
					res: text(400, 360, '$347 \\approx 350$', { size: 32, tone: 'result' })
				}
			}
		},
		{
			short: 'The halfway point',
			chapter: 'derive',
			title: 'Why the ones digit decides',
			body: [
				'Halfway between 340 and 350 is 345. Anything left of 345 is closer to 340; anything right of it is closer to 350.',
				'The ones digit tells you which side you are on. Ones digit 0, 1, 2, 3 or 4: <b>round down</b>. Ones digit 6, 7, 8 or 9: <b>round up</b>.'
			],
			changes: [
				'+ halfway tick 345',
				'~ two halves of the line tinted',
				'+ ones digits under the ticks'
			],
			metrics: { n: 347, to: 'ten', half: 345, rounded: 350 },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'pt',
						label: 'the number on the line',
						x: { key: 'n', min: 340, max: 350, step: 1, value: 347 },
						// Pointer x (scene units) → value on the 340–350 line.
						project: (p) => ({ n: L10.min + ((p.x - L10.x) / L10.width) * (L10.max - L10.min) })
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Math.round(Number(v.n));
				const to = n % 10 >= 5 || n === 350 ? 350 : 340;
				return {
					scene: {
						entities: {
							...tensLine(),
							...roundArrow(L10, n, to, `≈ ${to}`),
							pt: dot(at(L10, n), L10.y, { r: 10, tone: 'given' }),
							res: text(400, 370, `$${n} \\approx ${to}$`, { size: 30, tone: 'result' })
						}
					},
					metrics: { n, to: 'ten', half: 345, rounded: to }
				};
			}
		},
		{
			short: 'Exactly halfway',
			chapter: 'insight',
			title: 'What about 345?',
			body: [
				'345 is exactly 5 away from both 340 and 350. Neither is closer, so people <b>agreed on a rule</b>: when a number is exactly halfway, round up.',
				'So ones digit 5 rounds up too: $345 \\approx 350$.'
			],
			callout: {
				kind: 'tip',
				text: 'This "round half up" rule is a choice, not a fact. It is the rule used in school everywhere. Some computers and scientists use other rules for exact halves.'
			},
			changes: ['~ dot moves to 345', '~ 345 joins the round-up region'],
			metrics: { n: 345, to: 'ten', half: 345, rounded: 350 },
			scene: {
				entities: {
					...tensLine({ halfUp: true }),
					...roundArrow(L10, 345, 350, 'agreed: round up'),
					pt: dot(at(L10, 345), L10.y, { r: 10, tone: 'given' }),
					res: text(400, 370, '$345 \\approx 350$', { size: 30, tone: 'result' })
				}
			}
		},
		{
			short: 'Nearest hundred',
			chapter: 'explore',
			title: 'Zoom out to hundreds',
			body: [
				'Now round 347 to the <b>nearest hundred</b>. The landmarks are 300 and 400, and halfway is 350.',
				'347 is a little left of 350, so it is closer to 300: $347 \\approx 300$. This time the digit to look at is the <b>tens</b> digit, 4, the one right after the hundreds.'
			],
			changes: ['~ number line zooms out to 300–400', '~ halfway is now 350'],
			metrics: { n: 347, to: 'hundred', half: 350, rounded: 300 },
			scene: {
				entities: {
					d3: text(370, 90, '3', { size: 44 }),
					d4: text(400, 90, '4', { size: 44, tone: 'accent' }),
					d7: text(430, 90, '7', { size: 44 }),
					line: numberLine({ ...L100, step: 10 }),
					...marks(L100, 350),
					pt: dot(at(L100, 347), L100.y, { r: 10, tone: 'given', label: '347' }),
					res: text(400, 360, '$347 \\approx 300$', { size: 30, tone: 'result' })
				}
			}
		},
		{
			short: 'Big numbers',
			chapter: 'technique',
			title: '34,768 to the nearest thousand',
			body: [
				'Rounding to the nearest thousand, the landmarks are 34,000 and 35,000. Look at the digit right after the thousands place: the hundreds digit is 7, which is 5 or more, so <b>round up</b>.',
				'$34{,}768 \\approx 35{,}000$. The reporter was fair. Every digit after the thousands becomes 0.'
			],
			callout: {
				kind: 'tip',
				text: 'Sometimes rounding up changes several digits: $9{,}962$ to the nearest hundred is $10{,}000$.'
			},
			changes: [
				'~ number line 34,000–35,000',
				'+ place chart with the deciding digit',
				'~ headline gets ✓'
			],
			metrics: { n: '34,768', to: 'thousand', half: '34,500', rounded: '35,000' },
			scene: {
				entities: {
					...chart34768(150, 30),
					line: numberLine({
						x: 100,
						y: 280,
						width: 600,
						min: 34000,
						max: 35000,
						step: 100,
						labelEvery: 5
					}),
					...marks({ x: 100, y: 280, width: 600, min: 34000, max: 35000 }, 34500),
					pt: dot(100 + 0.768 * 600, 280, { r: 10, tone: 'given', label: '34,768' }),
					res: text(400, 365, '$34{,}768 \\approx 35{,}000$', { size: 30, tone: 'result' }),
					head: text(400, 410, 'About 35,000 fans! ✓', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'The chain trap',
			chapter: 'predict',
			title: 'Round 349 to the nearest hundred',
			body: ['Round 349 to the nearest hundred.'],
			revealBody: [
				'349 is 1 step left of the halfway point 350, so it is closer to 300. The answer is 300.',
				'A common mistake is to round in a chain: first to the nearest ten (350), then to the nearest hundred (400). But each rounding moves the number a little, and the moves add up. <b>Always round the original number, in one go.</b>'
			],
			callout: {
				kind: 'warn',
				text: 'Look only at the digit right after the place you are rounding to. For 349 to the nearest hundred, that is the 4. The 9 doesn’t matter.'
			},
			changes: ['~ dot at 349', '+ red chain path crossed out'],
			metrics: { n: 349, to: 'hundred', half: 350, rounded: '?' },
			predict: {
				question: 'Round 349 to the nearest hundred.',
				choices: [
					{ text: '300', correct: true },
					{
						text: '400',
						hint: 'Did you round to 350 first? Put 349 on the line: which hundred is closer?'
					},
					{ text: '350', hint: '350 is a ten, not a hundred. The landmarks are 300 and 400.' }
				]
			},
			scene: {
				entities: {
					line: numberLine({ ...L100, step: 10 }),
					...marks(L100, 350),
					res: text(400, 370, '$349 \\approx ?$', { size: 30, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									line: numberLine({ ...L100, step: 10 }),
									...marks(L100, 350),
									good: jump(at(L100, 349), at(L100, 300), L100.y, {
										height: 140,
										tone: 'result',
										label: '≈ 300'
									}),
									chain1: jump(at(L100, 349), at(L100, 350), L100.y, {
										height: 120,
										tone: 'error',
										dashed: true,
										label: 'nearest ten first'
									}),
									chain2: jump(at(L100, 350), at(L100, 400), L100.y, {
										height: 140,
										tone: 'error',
										dashed: true
									}),
									pt: dot(at(L100, 349), L100.y, { r: 10, tone: 'given' }),
									res: text(250, 340, '$349 \\approx 300$', { size: 30, tone: 'result' }),
									chain: text(590, 340, '$349 \\to 350 \\to 400$ ✗', {
										size: 26,
										tone: 'error'
									})
								}
							},
							metrics: { n: 349, to: 'hundred', half: 350, rounded: 300 }
						}
					: {}
		},
		{
			short: 'Estimating',
			chapter: 'explore',
			title: 'About how much is 298 + 413?',
			body: [
				'An <b>estimate</b> is a quick answer worked out with rounded numbers. Round each number to the nearest hundred: 298 is about 300, and 413 is about 400.',
				'$300 + 400 = 700$, which you can do in your head: 3 hundreds and 4 hundreds make 7 hundreds. The exact answer is 711. The estimate is close, because each rounded jump is nearly the same length as the real one.'
			],
			changes: ['~ number line 0–800', '+ real jumps and rounded ghost jumps', '+ panel'],
			metrics: { n: '298 + 413', to: 'hundred', half: '?', rounded: 700 },
			scene: {
				entities: {
					work: panel(
						500,
						20,
						270,
						[
							'$298 \\approx 300$',
							'$413 \\approx 400$',
							'$300 + 400 = 700$',
							'exact: $298 + 413 = 711$'
						],
						{ lineH: 30, size: 17 }
					),
					line: numberLine({ x: 60, y: 300, width: 680, min: 0, max: 800, step: 100 }),
					g1: jump(60, 60 + 300 * 0.85, 300, {
						height: 180,
						dashed: true,
						tone: 'muted',
						label: '≈ 300'
					}),
					g2: jump(60 + 300 * 0.85, 60 + 700 * 0.85, 300, {
						height: 180,
						dashed: true,
						tone: 'muted',
						label: '≈ 400'
					}),
					r1: jump(60, 60 + 298 * 0.85, 300, { height: 120, below: true, label: '298' }),
					r2: jump(60 + 298 * 0.85, 60 + 711 * 0.85, 300, {
						height: 120,
						below: true,
						label: '413'
					}),
					est: dot(60 + 700 * 0.85, 300, { r: 8, hollow: true, tone: 'muted' }),
					pt: dot(60 + 711 * 0.85, 300, { r: 9, tone: 'given' })
				}
			}
		},
		{
			short: 'Catching mistakes',
			chapter: 'technique',
			title: 'Use an estimate to check an answer',
			body: [
				'Someone worked out $612 - 289$ on a calculator and got 901. Is that right? Estimate: 612 is about 600, 289 is about 300, and $600 - 300 = 300$.',
				'901 is nowhere near 300. In fact $612 + 289 = 901$: the wrong key was pressed. The real answer is 323. An estimate won’t give the exact answer, but it <b>catches big mistakes</b> in seconds.'
			],
			changes: ['− jumps', '+ calculator card', '~ panel shows the check'],
			metrics: { n: '612 − 289', to: 'hundred', half: '?', rounded: 300 },
			scene: {
				entities: {
					calc: group(200, 210, 300, 150, { style: 'tray', tone: 'ink', filled: true }),
					calcTxt: text(200, 210, '$612 - 289 = 901$', { size: 28 }),
					badge: counter(340, 140, { r: 18, text: '?', tone: 'unknown' }),
					work: panel(400, 90, 370, [
						'$612 \\approx 600$',
						'$289 \\approx 300$',
						'$600 - 300 = 300$',
						'901 is nowhere near 300 ✗',
						'exact: $612 - 289 = 323$ ✓'
					])
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Rounding replaces a number with the closer landmark (ten, hundred, thousand…).</li><li>Look at the digit right after the place you round to: 0–4 round down, 5–9 round up.</li><li>Exactly halfway rounds up, by agreement.</li><li>Round the original number in one go, never in a chain.</li><li>Estimate with rounded numbers to check that an answer is sensible.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Later, once you know decimals, you’ll round to decimal places and significant figures, and find the smallest and largest values a rounded number could have been.'
			},
			changes: ['~ summary view'],
			metrics: { n: '34,768', to: 'thousand', half: '34,500', rounded: '35,000' },
			scene: {
				entities: {
					line: numberLine({ x: 100, y: 110, width: 600, min: 340, max: 350 }),
					...marks({ x: 100, y: 110, width: 600, min: 340, max: 350 }, 345),
					down: interval(100, 340, 110, { tone: 'blue' }),
					up: interval(400, 700, 110, { tone: 'given' }),
					...chart34768(150, 220, 110),
					res: text(400, 405, '$34{,}768 \\approx 35{,}000$', {
						size: 24,
						tone: 'result'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Round 4,650 to the nearest thousand.',
			answer: 5000,
			explain: 'Look at the hundreds digit: 6 is 5 or more, so round up to 5,000.'
		},
		{
			kind: 'choice',
			question: 'Round 2,449 to the nearest thousand.',
			choices: [{ text: '3,000' }, { text: '2,000', correct: true }, { text: '2,500' }],
			explain:
				'Look only at the hundreds digit, 4, so round down. Rounding in a chain (2,450 → 2,500 → 3,000) is the mistake.'
		},
		{
			kind: 'choice',
			question: 'Estimate $49 \\times 21$ by rounding each number to the nearest ten.',
			choices: [{ text: '800' }, { text: '1,200' }, { text: '1,000', correct: true }],
			explain: '$50 \\times 20 = 1{,}000$.'
		}
	]
};

export default lesson;
