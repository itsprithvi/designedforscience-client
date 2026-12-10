import type { Entity, Tone } from '@dfs/engine';
import { card, circle, group, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/hooks/hook-beginner.md
 * The height ladder is built from segments and text: 0.1 mm at y 410 and
 * 1,000,000 km at y 40, equal spacing per ×10. The Moon keeps the id `moon`
 * so it slides from the corner onto the ladder and back.
 */

type Entities = Record<string, Entity>;

/** Thickness in mm after n folds. */
const thickMm = (n: number) => 0.1 * 2 ** n;

/** Whole numbers with thousands separators. */
const sep = (v: number) => Math.round(v).toLocaleString('en-US');

/** 3 significant figures (whole numbers of 1000 or more get separators). */
const sig3 = (v: number) => (v >= 1000 ? sep(v) : String(Number(v.toPrecision(3))));

/** A thickness in mm, written in mm, cm, m or km. */
function fmtLength(mm: number): string {
	if (mm < 10) return `${Number(mm.toFixed(1))} mm`;
	if (mm < 1000) return `${Number((mm / 10).toFixed(2))} cm`;
	if (mm < 1e6) return `${sig3(mm / 1000)} m`;
	return `${sig3(mm / 1e6)} km`;
}

// Ladder: power-of-ten scale for heights in metres.
const LX = 260;
const Y_BOTTOM = 410;
const Y_TOP = 40;
const DECADES = 13; // 1e-4 m … 1e9 m
const yOf = (metres: number) =>
	Y_BOTTOM - ((Math.log10(metres) + 4) / DECADES) * (Y_BOTTOM - Y_TOP);

const LANDMARKS: { id: string; m: number; text: string }[] = [
	{ id: 'paper', m: 1e-4, text: '0.1 mm · paper' },
	{ id: 'cm', m: 0.01, text: '1 cm' },
	{ id: 'you', m: 1.6, text: '1.6 m · you' },
	{ id: 'tower', m: 830, text: '830 m · tallest building' },
	{ id: 'everest', m: 8800, text: '8.8 km · Everest' },
	{ id: 'space', m: 100_000, text: '100 km · edge of space' },
	{ id: 'moonl', m: 384_400_000, text: '384,400 km · Moon' }
];

/** The ladder with its decade ticks and landmarks; the last landmark passed is highlighted. */
function ladder(stackM: number): Entities {
	const out: Entities = {
		rail: segment(LX, Y_BOTTOM, LX, Y_TOP, { tone: 'ink', width: 2.5 })
	};
	for (let d = 0; d <= DECADES; d++) {
		const y = Y_BOTTOM - (d / DECADES) * (Y_BOTTOM - Y_TOP);
		out[`dec${d}`] = segment(LX - 5, y, LX + 5, y, { tone: 'muted', width: 1.5 });
	}
	let last = -1;
	LANDMARKS.forEach((l, i) => {
		if (stackM >= l.m * (1 - 1e-9)) last = i;
	});
	LANDMARKS.forEach((l, i) => {
		const y = yOf(l.m);
		const tone: Tone = i === last ? 'result' : i < last ? 'ink' : 'muted';
		out[`lt_${l.id}`] = segment(LX, y, LX + 14, y, { tone, width: i === last ? 3.5 : 2 });
		out[`ll_${l.id}`] = text(LX + 22, y, l.text, {
			size: 15,
			anchor: 'start',
			tone,
			bold: i === last
		});
	});
	return out;
}

/** The stack bar from the bottom of the ladder up to the stack's height, with its size. */
function stack(n: number): Entities {
	const top = Math.min(yOf(thickMm(n) / 1000), Y_BOTTOM - 3);
	return {
		stack: polygon([LX - 26, Y_BOTTOM, LX - 6, Y_BOTTOM, LX - 6, top, LX - 26, top], {
			tone: 'result',
			fill: 0.85,
			width: 2
		}),
		stackL: text(LX - 34, top, fmtLength(thickMm(n)), { size: 16, anchor: 'end', tone: 'result' })
	};
}

const moonCorner = () => circle(700, 70, 30, { tone: 'muted', filled: true });

const puzzle = (): Entities => ({
	paper: polygon([120, 297, 420, 297, 420, 303, 120, 303], { tone: 'given', fill: 1, width: 1.5 }),
	paperL: text(270, 330, '0.1 mm thick', { size: 18 }),
	question: text(600, 200, 'fold 42 times → ?', { size: 30, tone: 'unknown' }),
	moon: moonCorner()
});

const CHOICE_X = [115, 305, 495, 685];
const CHOICES = ['As tall as you', 'A tall building', 'Just past Everest', 'Past the Moon'];

function answerCards(revealed: boolean): Entities {
	const out: Entities = {};
	CHOICES.forEach((c, i) => {
		const right = i === 3;
		out[`ans${i}`] = card(CHOICE_X[i]!, 395, c, {
			w: 176,
			h: 50,
			size: 16,
			tone: revealed ? (right ? 'result' : 'muted') : 'unknown'
		});
	});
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

const RECAP_METRICS = { folds: 42, thick: fmtLength(thickMm(42)), times: sep(2 ** 42) };

const lesson: LessonInput = {
	id: 'hook-beginner',
	title: 'Can folding paper reach the Moon?',
	summary: 'Fold one sheet of paper 42 times. Guess how thick it gets, then find out.',
	level: 'beginner',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'folds', label: 'Folds' },
		{ key: 'thick', label: 'Thickness' },
		{ key: 'times', label: '× paper' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'Fold it 42 times',
			body: [
				'A sheet of paper is about <b>0.1 mm</b> thick. Fold it in half and it is 2 sheets thick. Fold it again and it is 4 sheets thick.',
				'Imagine you could keep folding the same sheet, <b>42 times</b>. How thick would it be?'
			],
			changes: ['+ paper', '+ question', '+ Moon'],
			metrics: { folds: '?', thick: '?', times: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'How tall is the stack?',
			body: ['Make a guess before you see it. There is no penalty for being wrong.'],
			revealBody: [
				"Past the Moon: about <b>440,000 km</b>. The Moon is 384,400 km away. Let's fold it and watch."
			],
			changes: ['+ answer cards'],
			metrics: { folds: '?', thick: '?', times: '?' },
			predict: {
				question: 'After 42 folds, how tall is the stack?',
				choices: [
					{
						text: 'About as tall as you',
						hint: "Adding 0.1 mm 42 times would give only 4.2 mm. But folding doesn't add, it doubles."
					},
					{
						text: 'About as tall as a tall building',
						hint: 'A good guess, but the doubling keeps going long after that.'
					},
					{
						text: 'Higher than Mount Everest, but not much further',
						hint: 'Everest comes at about 27 folds. There are 15 more doublings after that.'
					},
					{ text: 'Past the Moon', correct: true }
				]
			},
			scene: { entities: { ...puzzle(), ...answerCards(false) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...puzzle(),
									question: text(600, 200, 'fold 42 times → past the Moon', {
										size: 22,
										tone: 'result'
									}),
									...answerCards(true)
								}
							}
						}
					: {}
		},
		{
			short: 'Fold it yourself',
			chapter: 'explore',
			title: 'Fold, fold, fold',
			body: [
				'Drag the slider to fold. Each fold <b>doubles</b> the stack, so on this ladder every fold moves it up by the same amount.',
				'Watch for the fold that passes you (14), Everest (27) and the edge of space (30).'
			],
			changes: ['+ height ladder', '+ stack bar', '+ slider'],
			metrics: { folds: 0, thick: '0.1 mm', times: 1 },
			interact: {
				kind: 'slider',
				controls: [{ key: 'folds', label: 'Folds', min: 0, max: 42, step: 1, value: 0 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Math.round(Number(v.folds));
				const mm = thickMm(n);
				return {
					scene: {
						entities: {
							...ladder(mm / 1000),
							...stack(n),
							moon: circle(470, yOf(384_400_000), 14, {
								tone: n >= 42 ? 'given' : 'muted',
								filled: true
							}),
							work: panel(
								545,
								100,
								230,
								[
									'$0.1\\text{ mm} \\times 2 \\times 2 \\times \\dots$',
									`(${n} times)`,
									`$= 0.1\\text{ mm} \\times 2^{${n}}$`
								],
								{ size: 17, highlight: 2 }
							),
							big: text(660, 285, fmtLength(mm), { size: 30, tone: 'result' }),
							sheets: text(660, 330, sep(2 ** n), { size: 17 }),
							sheetsL: text(660, 356, n === 0 ? 'sheet thick' : 'sheets thick', {
								size: 15,
								bold: false
							})
						}
					},
					metrics: { folds: n, thick: fmtLength(mm), times: sep(2 ** n) }
				};
			}
		},
		{
			short: 'Why it explodes',
			chapter: 'derive',
			title: 'Ten folds make a thousand',
			body: [
				'Ten doublings multiply by $2^{10} = 1024$, which is about a thousand. So every 10 folds makes the stack about <b>1000 times</b> thicker.',
				'40 folds is four lots of ×1000. Two more folds double it twice, ×4, and you pass the Moon.'
			],
			callout: {
				kind: 'warn',
				text: 'Folding is not adding. 42 folds is not $42 \\times 0.1$ mm $= 4.2$ mm. Each fold doubles the <b>whole</b> stack, so the growth snowballs.'
			},
			changes: ['− ladder', '+ doubling panel'],
			metrics: RECAP_METRICS,
			scene: {
				entities: {
					moon: moonCorner(),
					work: panel(
						90,
						90,
						520,
						[
							'$2^{10} = 1024$, about $1000$',
							'10 folds: $0.1\\text{ mm} \\times 1024 \\approx 10$ cm',
							'20 folds: $\\times 1000$ again $\\approx 100$ m',
							'40 folds: $\\times 1000$ twice more $\\approx 110{,}000$ km'
						],
						{ size: 19, lineH: 40 }
					),
					big: text(400, 320, '2 more folds: × 4 → about 440,000 km', {
						size: 22,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Your Beginner path',
			chapter: 'recap',
			title: "What you'll learn next",
			body: [
				'You just used doubling, place value and powers. The Beginner layer builds each one from scratch, from counting to logs, with no gaps.',
				'By the end, a puzzle like this takes you one line: $0.1 \\times 2^{42}$ mm.',
				'Real paper gets too thick to fold after about 7 folds (the record is 12, with a very long sheet). The doubling is real, though: it is how savings, bacteria and viral videos grow.'
			],
			callout: {
				kind: 'next',
				text: 'Start with lesson 1: what counting really is.'
			},
			changes: ['− panel', '+ module cards'],
			metrics: RECAP_METRICS,
			scene: {
				entities: {
					...moduleCard(
						'm00',
						118,
						176,
						'given',
						'00',
						['Counting &', 'operations'],
						['what × really', 'means']
					),
					...moduleCard(
						'm01',
						306,
						176,
						'result',
						'01',
						['Number sense'],
						['place value, big', 'and small numbers']
					),
					...moduleCard(
						'm02',
						494,
						176,
						'unknown',
						'02',
						['Fractions, ratios', '& percentages'],
						[]
					),
					...moduleCard(
						'm03',
						682,
						176,
						'accent',
						'03',
						['Powers, roots', '& logs'],
						['$2^{42}$ in one line']
					),
					oneLine: text(400, 365, '$0.1 \\times 2^{42}$ mm $\\approx 439{,}805$ km', {
						size: 22,
						tone: 'result'
					})
				}
			}
		}
	]
};

export default lesson;
