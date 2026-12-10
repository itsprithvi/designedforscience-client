import type { Entity } from '@dfs/engine';
import {
	at,
	bar,
	card,
	dot,
	grid,
	numberLine,
	panel,
	rect,
	segment,
	slots,
	text
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: 0.999… (nines forever) is exactly 1.
 *
 * The ruler from 0.9 to 1 keeps the id "ruler"; the slider step adds a
 * second, zoomed ruler ("zoom") whose window always ends at 1, so the gap
 * is always the last tenth of it. The calculator in step 6 is built from
 * generic rects, a grid of keys and text.
 */

type Entities = Record<string, Entity>;

/** A red "common idea" tag: what many people believe, not a fact. */
const tag = (x: number, y: number, w = 160) =>
	card(x, y, 'common idea', { tone: 'error', w, h: 34, size: 16 });

const RULER = {
	x: 80,
	y: 300,
	width: 640,
	min: 0.9,
	max: 1,
	step: 0.01,
	labelEvery: 0,
	labels: { '0.9': '0.9', '1': '1' }
};
const ruler = (y = 300) => numberLine({ ...RULER, y });
const rx = (v: number) => at(RULER, v);

const nines = (n: number) => '0.' + '9'.repeat(n);
const gapStr = (n: number) => '0.' + '0'.repeat(n - 1) + '1';

function zoomScene(n: number): Entities {
	const v = 1 - 10 ** -n;
	const left = n === 1 ? '0' : nines(n - 1);
	const ZX = 80;
	const ZW = 640;
	return {
		ruler: ruler(110),
		dTop: dot(rx(v), 110, { r: 8, tone: 'accent' }),
		zTitle: text(400, 180, `zoomed window: ${left} to 1`, { size: 16, tone: 'muted' }),
		zoom: numberLine({
			x: ZX,
			y: 300,
			width: ZW,
			min: 0,
			max: 10,
			step: 1,
			labelEvery: 0,
			labels: { '0': left, '10': '1' }
		}),
		dZoom: dot(ZX + 0.9 * ZW, 300, { r: 9, tone: 'accent', label: nines(n), labelPos: 'above' }),
		gap: segment(ZX + 0.9 * ZW, 250, ZX + ZW, 250, {
			tone: 'error',
			width: 3,
			arrow: 'both',
			label: `gap ${gapStr(n)}`
		}),
		read: text(400, 395, `${nines(n)} is ${gapStr(n)} short of 1`, { size: 20, tone: 'error' })
	};
}

const eqCards = (): Entities => ({
	cLeft: card(270, 130, '0.999…', { w: 160, h: 70, size: 30, tone: 'blue' }),
	cEq: text(400, 130, '=', { size: 40 }),
	cRight: card(530, 130, '1', { w: 160, h: 70, size: 30, tone: 'result' })
});

const lesson: CaseStudyInput['lesson'] = {
	id: 'point-nine-recurring',
	title: '0.999… is exactly 1',
	summary:
		'Most people feel 0.999… must be a tiny bit less than 1. It is not: it is 1, written another way. Three short arguments show why.',
	level: 'beginner',
	minutes: 6,
	requires: [],
	version: 1,
	goals: [
		{ text: 'Read 0.999… as one fixed number with nines that never stop', step: 2 },
		{ text: 'Show 0.999… = 1 using thirds', step: 3 },
		{ text: 'See why no gap can be left between 0.999… and 1', step: 5 },
		{ text: 'Tell 0.999… apart from 0.99999, which stops', step: 7 }
	],
	metrics: [],
	steps: [
		{
			short: 'Just below 1?',
			chapter: 'problem',
			title: 'Is 0.999… less than 1?',
			body: [
				'Write 0.9, then 0.99, then 0.999, and keep going. The three dots in <b>0.999…</b> mean the nines never stop.',
				'Most people feel this number creeps up to 1 but never quite gets there, so it must be <b>a tiny bit less than 1</b>. Is that right?'
			],
			changes: ['+ ruler from 0.9 to 1', '+ dots at 0.9 and 0.99', '+ the common idea'],
			scene: {
				entities: {
					myth: tag(400, 80),
					claim: text(400, 135, '"0.999… is a tiny bit less than 1"', { size: 22, bold: false }),
					ruler: ruler(),
					d1: dot(rx(0.9), 300, { r: 8, tone: 'accent', label: '0.9', labelPos: 'above' }),
					d2: dot(rx(0.99), 300, { r: 8, tone: 'accent', label: '0.99', labelPos: 'above' }),
					q: text(690, 220, '0.999… ?', { size: 20, tone: 'unknown' }),
					qArrow: segment(705, 238, 716, 285, { tone: 'unknown', width: 2, arrow: 'end' })
				}
			}
		},
		{
			short: 'Same number',
			chapter: 'insight',
			title: 'Two names for one number',
			body: [
				'<b>0.999… with nines that never stop is exactly equal to 1.</b> It is not a number creeping towards 1; it is one fixed point on the line, the same point as 1.',
				'Numbers often have more than one name: ½, 2/4 and 0.5 are all one number. In the same way, 0.999… and 1 are two decimal names for one number.'
			],
			callout: {
				kind: 'insight',
				text: '0.999… is not a process that "gets closer". All its nines are already there, and together they make exactly 1.'
			},
			changes: ['− the dots and the question', '+ 0.999… = 1', '+ one dot at 1 with both names'],
			scene: {
				entities: {
					...eqCards(),
					note: text(400, 215, 'the dots mean: the nines never stop', { size: 16, tone: 'muted' }),
					ruler: ruler(),
					d2: dot(rx(1), 300, { r: 10, tone: 'result', label: '1 = 0.999…', labelPos: 'above' })
				}
			}
		},
		{
			short: 'Three thirds',
			chapter: 'derive',
			title: 'Proof 1: three thirds',
			body: [
				'Divide 1 by 3 and the threes never stop: $\\tfrac13 = 0.333\\ldots$ Most people accept that one happily.',
				'Now add three thirds. In fractions, three thirds make <b>1 whole</b>. In decimals, three lots of 0.333… make 0.999… It is the same sum, so the answers are the same number.'
			],
			changes: ['− ruler', '+ a bar cut into three thirds', '+ panel'],
			scene: {
				entities: {
					thirds: bar(100, 90, 600, 3, {
						h: 70,
						shaded: [0, 1, 2],
						partLabels: ['0.333…', '0.333…', '0.333…']
					}),
					under: text(400, 195, 'three thirds make 1 whole', { size: 18, tone: 'muted' }),
					work: panel(
						220,
						230,
						360,
						[
							'$\\tfrac13 = 0.333\\ldots$',
							'$3 \\times 0.333\\ldots = 0.999\\ldots$',
							'$3 \\times \\tfrac13 = 1$',
							'so $0.999\\ldots = 1$'
						],
						{ highlight: 3, size: 20 }
					)
				}
			}
		},
		{
			short: 'Add more nines',
			chapter: 'explore',
			title: 'Zoom in on the gap',
			body: [
				'Stop after a few nines and you do get a number less than 1. Add nines with the slider and zoom in: the gap is always the last tenth of the window, and it shrinks <b>10 times</b> with every nine.',
				'Every stopping point leaves a gap. But 0.999… never stops, so it is not any of these numbers: it is past all of them.'
			],
			changes: ['− bar and panel', '+ ruler and zoomed ruler', '+ nines slider', '+ gap arrow'],
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Number of nines', min: 1, max: 8, step: 1, value: 3 }]
			},
			scene: { entities: zoomScene(3) },
			live: (vars) => ({
				scene: { entities: zoomScene(Math.min(8, Math.max(1, Math.round(Number(vars.n))))) }
			})
		},
		{
			short: 'No room left',
			chapter: 'derive',
			title: 'Proof 2: the gap that cannot exist',
			body: [
				'Suppose 0.999… were less than 1. The gap $1 - 0.999\\ldots$ would be smaller than 0.1 (one nine), smaller than 0.01 (two nines), and smaller than <b>every</b> 0.000…01. The only distance smaller than all of them is 0.',
				'Another way: two different numbers always have other numbers between them, such as their average. Try to write one between 0.999… and 1. A number below 1 starts with 0., and no digit can beat 9, so it cannot be bigger than 0.999…. There is nothing to write.'
			],
			changes: ['− rulers and slider', '+ list of gap limits', '+ the two numbers digit by digit'],
			scene: {
				entities: {
					limits: panel(
						50,
						70,
						320,
						[
							'gap < 0.1',
							'gap < 0.01',
							'gap < 0.001',
							'gap < 0.0001',
							'… smaller than all of them',
							'only 0 fits: gap = 0'
						],
						{ title: 'If there were a gap…', highlight: 5, size: 18 }
					),
					top: slots(450, 130, ['0', '.', '9', '9', '9', '9', '…'], {
						w: 40,
						h: 50,
						gap: 6,
						size: 24,
						tones: ['', '', 'blue', 'blue', 'blue', 'blue', '']
					}),
					bottom: slots(450, 210, ['1', '.', '0', '0', '0', '0', '…'], {
						w: 40,
						h: 50,
						gap: 6,
						size: 24,
						tones: ['result', '', '', '', '', '', '']
					}),
					between: text(610, 310, 'no number fits between them', { size: 18, tone: 'result' }),
					same: text(610, 350, 'so they are the same number', { size: 18, tone: 'result' })
				}
			}
		},
		{
			short: 'Calculators',
			chapter: 'explore',
			title: 'Where you meet it',
			body: [
				'A calculator cannot store threes forever. One that keeps 10 digits stores 1 ÷ 3 as 0.3333333333. Times 3, that is 0.9999999999, which really is 0.0000000001 short of 1. Some calculators show that; others round it back to 1.',
				'The calculator is wrong because it <b>stopped</b> the threes. And every decimal that stops (other than 0) has a twin with nines: 0.5 = 0.4999…, and 2.37 = 2.36999…'
			],
			changes: ['− digits and list', '+ a calculator', '+ panel', '+ twin decimals'],
			scene: {
				entities: {
					body: rect(80, 70, 260, 340, { fill: 0, width: 3 }),
					screen: rect(100, 90, 220, 64, { tone: 'teal', fill: 0.2, width: 2 }),
					shown: text(310, 122, '0.9999999999', { size: 24, anchor: 'end' }),
					keys: grid(110, 180, 4, 4, { cell: 50 }),
					work: panel(
						380,
						80,
						390,
						[
							'$1 \\div 3 \\to 0.3333333333$ (stops)',
							'$\\times 3 = 0.9999999999$',
							'really less than 1',
							'true $\\tfrac13 = 0.333\\ldots$ never stops'
						],
						{ title: 'A 10-digit calculator', highlight: 2, size: 17 }
					),
					twins: text(575, 330, '0.5 = 0.4999…', { size: 22, tone: 'result' }),
					twins2: text(575, 380, '2.37 = 2.36999…', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Myths',
			chapter: 'insight',
			title: 'What 0.999… = 1 does NOT say',
			body: [
				'It does <b>not</b> say 0.99999 equals 1. Any decimal that stops after some nines is less than 1. Only the endless one is equal.',
				'And there is no "0.000…1" with endless zeros and a 1 at the end: endless zeros have no end to put the 1 after. In ordinary numbers, no tiny "last bit" is missing.'
			],
			callout: {
				kind: 'warn',
				text: 'Myth: "0.999… is just less than 1" or "gets closer and closer to 1." It is one fixed number, and it equals 1 exactly.'
			},
			changes: ['− calculator', '+ myth cards, crossed out', '+ true statements'],
			scene: {
				entities: {
					hBad: text(210, 60, 'myth', { size: 18, tone: 'error' }),
					bad1: card(210, 130, '0.999… < 1', {
						w: 320,
						h: 60,
						size: 22,
						crossed: true,
						tone: 'error'
					}),
					bad2: card(210, 230, '0.999… gets closer to 1', {
						w: 320,
						h: 60,
						size: 20,
						crossed: true,
						tone: 'error'
					}),
					bad3: card(210, 330, '1 − 0.999… = 0.000…1', {
						w: 320,
						h: 60,
						size: 20,
						crossed: true,
						tone: 'error'
					}),
					hGood: text(590, 60, 'fact', { size: 18, tone: 'result' }),
					good1: card(590, 160, '0.999… = 1', { w: 300, h: 60, size: 24, tone: 'result' }),
					good2: card(590, 290, '0.99999 < 1 (it stops)', {
						w: 300,
						h: 60,
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>0.999… with nines forever is exactly 1: two names for one number.</li><li>Three thirds: 0.333… × 3 = 0.999…, and ⅓ × 3 = 1.</li><li>Any gap would have to be smaller than 0.1, 0.01, 0.001 and so on, so the gap is 0.</li><li>Decimals that stop (0.99999) are less than 1; only the endless one is equal.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Maths used: decimals, place value and fractions as decimals.'
			},
			changes: ['− cards', '+ 0.999… = 1 on the ruler'],
			scene: {
				entities: {
					...eqCards(),
					ruler: ruler(),
					d2: dot(rx(1), 300, { r: 10, tone: 'result', label: '1 = 0.999…', labelPos: 'above' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which number is equal to 0.4999… (nines forever)?',
			choices: [
				{ text: '0.49' },
				{ text: 'A number just below 0.5' },
				{ text: '0.5', correct: true }
			],
			explain: 'Like 0.999… = 1, the endless nines close the gap completely: 0.4999… = 0.5.'
		},
		{
			kind: 'choice',
			question: 'What is 1 − 0.999… (nines forever)?',
			choices: [
				{ text: '0', correct: true },
				{ text: '0.000…1, a tiny amount' },
				{ text: 'It cannot be worked out' }
			],
			explain:
				'The gap would have to be smaller than every 0.000…01, and the only such distance is 0; "0.000…1" with endless zeros has no place for the 1.'
		},
		{
			kind: 'choice',
			question: 'How does 0.99999 (exactly five nines) compare with 1?',
			choices: [
				{ text: 'It equals 1' },
				{ text: 'It is 0.00001 less than 1', correct: true },
				{ text: 'It is 0.0001 less than 1' },
				{ text: 'It is more than 1' }
			],
			explain:
				'It stops after five nines, so a gap of 0.00001 is left; only the endless 0.999… equals 1.'
		}
	]
};

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['decimals-and-place-value', 'fractions-decimals-percentages'],
	lesson
};

export default idea;
