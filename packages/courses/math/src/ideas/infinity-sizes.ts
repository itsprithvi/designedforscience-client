import type { Entity, Tone } from '@dfs/engine';
import {
	at,
	card,
	counter,
	dot,
	numberLine,
	panel,
	segment,
	slots,
	text,
	tileRow
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: infinity is a size, not a number, and some infinities are
 * bigger than others (Cantor).
 *
 * Hilbert's hotel (step 4) is a row of room tiles with guest cards g1–g8 and
 * new guests n1–n4 that slide between rooms under a toggle. The diagonal
 * argument (steps 5–6) lists six decimals as rows of digit slots; the
 * diagonal digit of each row is highlighted, and a slider builds the new
 * number one digit at a time. The rule "5 → 4, anything else → 5" uses no
 * 0s or 9s, so the new number has only one decimal name.
 */

type Entities = Record<string, Entity>;

/** A red "common idea" tag: what many people believe, not a fact. */
const tag = (x: number, y: number, w = 160) =>
	card(x, y, 'common idea', { tone: 'error', w, h: 34, size: 16 });

// ── Step 3: counting numbers paired with even numbers ──
const TW = 70;
const TG = 14;
const TX = 60;
const tx = (k: number) => TX + TW / 2 + k * (TW + TG);

function evensScene(): Entities {
	const out: Entities = {
		topL: text(400, 110, 'counting numbers', { size: 18, tone: 'blue' }),
		top: tileRow(TX, 140, ['1', '2', '3', '4', '5', '6', '7', '8'], {
			w: TW,
			h: 50,
			gap: TG,
			tone: 'blue'
		}),
		dotsT: text(752, 165, '…', { size: 28 }),
		bottom: tileRow(TX, 260, ['2', '4', '6', '8', '10', '12', '14', '16'], {
			w: TW,
			h: 50,
			gap: TG,
			tone: 'teal'
		}),
		dotsB: text(752, 285, '…', { size: 28 }),
		botL: text(400, 345, 'even numbers', { size: 18, tone: 'teal' }),
		rule: text(400, 395, 'n ↔ 2n: everyone has exactly one partner', { size: 20, tone: 'result' })
	};
	for (let k = 0; k < 8; k++)
		out[`p${k}`] = segment(tx(k), 196, tx(k), 254, { tone: 'accent', width: 2.5, arrow: 'both' });
	return out;
}

// ── Step 4: Hilbert's hotel ──
const RX = 40;
const RW = 70;
const RG = 12;
const roomX = (room: number) => RX + RW / 2 + (room - 1) * (RW + RG);
const GY = 205;
const AWAY = 735;

type HotelState = 'full' | 'one' | 'coach';

function hotelScene(state: HotelState): Entities {
	const out: Entities = {
		title: text(400, 50, "Hilbert's hotel: rooms 1, 2, 3, … forever", { size: 18 }),
		rooms: tileRow(RX, 240, ['1', '2', '3', '4', '5', '6', '7', '8'], {
			w: RW,
			h: 60,
			gap: RG
		}),
		more: text(AWAY, 270, '…', { size: 28 })
	};
	let away = 0; // guests moved past room 8 stack up in the right-hand column
	for (let k = 1; k <= 8; k++) {
		const room = state === 'full' ? k : state === 'one' ? k + 1 : 2 * k;
		const gone = room > 8;
		const y = gone ? 180 - 42 * away++ : GY;
		out[`g${k}`] = card(gone ? AWAY : roomX(room), y, gone ? `G${k}→${room}` : `G${k}`, {
			w: gone ? 70 : 60,
			h: gone ? 36 : 40,
			size: gone ? 14 : 16,
			tone: 'blue',
			alpha: gone ? 0.5 : 1
		});
	}
	if (state === 'coach') {
		[1, 3, 5, 7].forEach((room, i) => {
			out[`n${i + 1}`] = card(roomX(room), GY, `N${i + 1}`, {
				w: 60,
				h: 40,
				size: 16,
				tone: 'accent'
			});
		});
	} else {
		out.n1 = card(state === 'full' ? 75 : roomX(1), state === 'full' ? 110 : GY, 'new', {
			w: 60,
			h: 40,
			size: 16,
			tone: 'accent'
		});
	}
	const caption: Record<HotelState, string> = {
		full: 'Every room has a guest. One more guest arrives.',
		one: 'Guest in room n moves to room n + 1. Room 1 is free.',
		coach: 'Guest in room n moves to room 2n. New guests take the odd rooms.'
	};
	out.caption = text(400, 360, caption[state], {
		size: 18,
		tone: state === 'full' ? 'unknown' : 'result'
	});
	out.nobody = text(400, 400, state === 'full' ? '' : 'Nobody leaves, nobody shares a room.', {
		size: 16,
		tone: 'muted'
	});
	return out;
}

// ── Steps 5–6: Cantor's diagonal ──
const ROWS = [
	['5', '1', '8', '3', '4', '2'],
	['4', '7', '2', '0', '1', '9'],
	['3', '3', '3', '3', '3', '3'],
	['1', '4', '1', '5', '9', '2'],
	['9', '0', '0', '0', '0', '0'],
	['2', '8', '6', '1', '7', '5']
];
const NEW = ROWS.map((r, i) => (r[i] === '5' ? '4' : '5'));
const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
const SX = 120;
const SW = 40;
const SG = 6;
const rowY = (i: number) => 50 + i * 50;

function diagonalScene(k: number): Entities {
	const out: Entities = {};
	ROWS.forEach((r, i) => {
		const tones: (Tone | '')[] = [
			'',
			'',
			...r.map((_, j) => (j === i ? (i < k ? 'error' : 'accent') : '') as Tone | ''),
			''
		];
		out[`lab${i}`] = text(SX - 12, rowY(i) + 20, ORD[i] ?? '', {
			size: 16,
			anchor: 'end',
			tone: 'muted'
		});
		out[`row${i}`] = slots(SX, rowY(i), ['0', '.', ...r, '…'], {
			w: SW,
			h: 40,
			gap: SG,
			size: 20,
			tones
		});
	});
	const built = NEW.map((d, i) => (i < k ? d : '?'));
	out.newLab = text(SX - 12, 380, 'new', { size: 16, anchor: 'end', tone: 'result' });
	out.newRow = slots(SX, 360, ['0', '.', ...built, '…'], {
		w: SW,
		h: 40,
		gap: SG,
		size: 20,
		tones: ['', '', ...built.map((d) => (d === '?' ? '' : 'result') as Tone | ''), '']
	});
	out.rule = panel(570, 50, 200, ['diagonal 5 → write 4', 'anything else → 5'], {
		title: 'Make a new number',
		size: 16,
		lineH: 30
	});
	// Short lines, so the 200-wide column never shrinks the text.
	const lines =
		k === 0
			? ['change every', 'diagonal digit', '']
			: k < 6
				? [`${ORD[k - 1]} row: differs`, `at digit ${k}`, '']
				: ['differs from', 'every row, so', "it's not on the list"];
	lines.forEach((line, i) => {
		out[i ? `msg${i + 1}` : 'msg'] = text(670, 230 + 32 * i, line, {
			size: 16,
			tone: k === 0 ? 'muted' : k === 6 && i === 2 ? 'error' : 'result',
			w: 200
		});
	});
	return out;
}

// ── Step 7: programs ──
const NL = { x: 380, y: 250, width: 380, min: 0, max: 1 };

const lesson: CaseStudyInput['lesson'] = {
	id: 'infinity-sizes',
	title: 'Infinity comes in different sizes',
	summary:
		'Infinity is not just a very big number, and not all infinities are equal. Pair things up, visit a hotel with endless rooms, and meet a bigger infinity.',
	level: 'beginner',
	minutes: 8,
	requires: [],
	version: 1,
	goals: [
		{ text: 'Compare sizes by pairing things up, without counting', step: 2 },
		{ text: 'See why there are as many even numbers as counting numbers', step: 3 },
		{ text: "Follow Cantor's diagonal argument", step: 6 },
		{ text: 'Say why infinity is a size, not a number', step: 8 }
	],
	metrics: [],
	steps: [
		{
			short: 'A huge number?',
			chapter: 'problem',
			title: 'What is infinity?',
			body: [
				'Ask people what infinity is and many say: <b>the biggest number there is</b>, sitting at the far end of the number line. Then ∞ + 1 is still ∞, so surely every infinity is the same.',
				'But there is no biggest number: add 1 to any number and you get a bigger one. So what is ∞, and can one infinity be bigger than another?'
			],
			changes: ['+ number line', '+ ∞ at the end, tagged "common idea"'],
			scene: {
				entities: {
					myth: tag(400, 80),
					m1: text(400, 130, '"∞ is the biggest number"', { size: 20, bold: false }),
					m2: text(400, 170, '"all infinities are the same"', { size: 20, bold: false }),
					line: numberLine({ x: 60, y: 300, width: 540, min: 0, max: 10, step: 1 }),
					more: text(640, 300, '…', { size: 28 }),
					inf: dot(720, 300, { r: 9, tone: 'unknown', label: '∞ ?', labelPos: 'above' })
				}
			}
		},
		{
			short: 'Pair them up',
			chapter: 'insight',
			title: 'Size without counting',
			body: [
				'<b>Infinity is not a number on the line. It is a size, and some infinite sizes are bigger than others.</b>',
				'To compare sizes you do not need to count. Pair the cups with the saucers: if every cup gets one saucer and none are left over, there are the same number of each. This pairing test still works when the collections never end.'
			],
			callout: {
				kind: 'insight',
				text: 'Same size means: you can pair the two collections off, one to one, with nothing left over on either side.'
			},
			changes: ['− number line', '+ five cups paired with five saucers'],
			scene: {
				entities: {
					...Object.fromEntries(
						[0, 1, 2, 3, 4].flatMap((k): [string, Entity][] => [
							[`c${k}`, counter(200 + k * 100, 150, { r: 22, tone: 'blue' })],
							[`s${k}`, counter(200 + k * 100, 270, { r: 22, tone: 'teal' })],
							[
								`l${k}`,
								segment(200 + k * 100, 178, 200 + k * 100, 242, { tone: 'accent', width: 2.5 })
							]
						])
					),
					cL: text(80, 150, 'cups', { size: 18, tone: 'blue' }),
					sL: text(80, 270, 'saucers', { size: 18, tone: 'teal' }),
					same: text(400, 360, 'paired, none left over: same size', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Evens vs all',
			chapter: 'explore',
			title: 'As many even numbers as counting numbers',
			body: [
				'Pair each counting number with its double: 1 with 2, 2 with 4, 3 with 6, and so on forever. Every counting number gets one even partner, and every even number is used exactly once.',
				'So by the pairing test there are <b>as many even numbers as counting numbers</b>, even though the evens are only part of them. For endless collections, "part of" does not have to mean "smaller".'
			],
			changes: ['− cups and saucers', '+ counting numbers paired with even numbers'],
			scene: { entities: evensScene() }
		},
		{
			short: "Hilbert's hotel",
			chapter: 'explore',
			title: 'A full hotel with room to spare',
			body: [
				'The mathematician David Hilbert pictured a hotel with rooms 1, 2, 3, … forever, every one taken. Switch between the cases.',
				'One new guest? Everyone moves up one room. Endless new guests? Everyone moves to double their room number, and all the odd rooms empty out. In ordinary hotels "full" means "no room"; with endlessly many rooms it does not.'
			],
			changes: ['− number rows', '+ the hotel', '+ switch: full, 1 new guest, endless new guests'],
			interact: {
				kind: 'toggle',
				key: 'hotel',
				label: 'Arrivals',
				value: 'full',
				options: [
					{ value: 'full', label: 'Hotel full' },
					{ value: 'one', label: '1 new guest' },
					{ value: 'coach', label: 'Endless new guests' }
				]
			},
			scene: { entities: hotelScene('full') },
			live: (vars) => {
				const v = String(vars.hotel);
				const state: HotelState = v === 'one' || v === 'coach' ? v : 'full';
				return { scene: { entities: hotelScene(state) } };
			}
		},
		{
			short: 'List the decimals',
			chapter: 'derive',
			title: 'Can you list every decimal?',
			body: [
				'Now take the decimals between 0 and 1. If there were as many of them as counting numbers, you could pair them with 1, 2, 3, …: a list, 1st, 2nd, 3rd, … with every decimal somewhere on it.',
				'Here is the start of one such list (any list will do). Look at the <b>diagonal</b>: the 1st digit of the 1st number, the 2nd digit of the 2nd, and so on.'
			],
			changes: [
				'− hotel',
				'+ a list of decimals',
				'+ the diagonal digits marked',
				'+ a rule for a new number'
			],
			scene: { entities: diagonalScene(0) }
		},
		{
			short: 'The diagonal trick',
			chapter: 'derive',
			title: "Cantor's diagonal: a number nobody listed",
			body: [
				'Build a new number digit by digit with the slider. Its 1st digit differs from the 1st number, its 2nd digit from the 2nd, and so on down the list forever.',
				'So it differs from <b>every</b> number on the list, and the list was not complete. This works for any list at all. Georg Cantor published this argument in 1891: the decimals are a <b>bigger infinity</b> than the counting numbers.'
			],
			callout: {
				kind: 'tip',
				text: 'The rule only writes 4s and 5s, never 0 or 9. That avoids numbers with two names, like 0.5 = 0.4999….'
			},
			changes: ['+ slider: digits built', '~ the new number fills in, one digit at a time'],
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Digits built', min: 0, max: 6, step: 1, value: 3 }]
			},
			scene: { entities: diagonalScene(3) },
			live: (vars) => ({
				scene: { entities: diagonalScene(Math.min(6, Math.max(0, Math.round(Number(vars.k))))) }
			})
		},
		{
			short: 'Computers',
			chapter: 'explore',
			title: 'Where you meet it',
			body: [
				'Every computer program is a finite string of characters, so all possible programs can be put in one list: shortest first, then in alphabetical order. There are only as many programs as counting numbers.',
				'The numbers between 0 and 1 are a bigger infinity, so <b>most of them cannot be printed by any program</b>, however long it runs. Alan Turing made this precise in a famous 1936 paper on "computable numbers".'
			],
			changes: ['− the list of decimals', '+ a list of programs', '+ the numbers 0 to 1'],
			scene: {
				entities: {
					pL: text(140, 60, 'all programs, listed', { size: 16, tone: 'muted' }),
					p1: card(140, 110, 'program 1 → 0.5', { w: 230, h: 48, size: 16, tone: 'blue' }),
					p2: card(140, 180, 'program 2 → 0.333…', { w: 230, h: 48, size: 16, tone: 'blue' }),
					p3: card(140, 250, 'program 3 → π − 3', { w: 230, h: 48, size: 16, tone: 'blue' }),
					p4: text(140, 315, '…', { size: 28 }),
					line: numberLine({ ...NL, step: 0.1, labelEvery: 10 }),
					d1: dot(at(NL, 0.14159), 250, { r: 7, tone: 'blue', label: 'π − 3', labelPos: 'above' }),
					d2: dot(at(NL, 1 / 3), 250, { r: 7, tone: 'blue', label: '⅓', labelPos: 'above' }),
					d3: dot(at(NL, 0.5), 250, { r: 7, tone: 'blue', label: '½', labelPos: 'above' }),
					most: text(570, 340, 'almost every point: no program prints it', {
						size: 16,
						tone: 'error'
					})
				}
			}
		},
		{
			short: 'Myths',
			chapter: 'insight',
			title: 'What infinity is NOT',
			body: [
				'∞ is <b>not</b> the biggest number: there is no biggest number. And infinities are not all equal: the decimals are a bigger infinity than the counting numbers.',
				'A second mix-up: "part of" does not mean "fewer" for endless collections; the even numbers match the counting numbers one to one. And there is no biggest infinity either: Cantor also showed that for every infinity there is a bigger one.'
			],
			callout: {
				kind: 'warn',
				text: 'Myth: "infinity is just a very big number, and all infinities are the same." Infinity is a size, and some infinite sizes are bigger than others.'
			},
			changes: ['− programs and number line', '+ myth cards, crossed out', '+ true statements'],
			scene: {
				entities: {
					hBad: text(210, 60, 'myth', { size: 18, tone: 'error' }),
					bad1: card(210, 130, '∞ is the biggest number', {
						w: 320,
						h: 58,
						size: 20,
						crossed: true,
						tone: 'error'
					}),
					bad2: card(210, 230, 'all infinities are equal', {
						w: 320,
						h: 58,
						size: 20,
						crossed: true,
						tone: 'error'
					}),
					bad3: card(210, 330, 'fewer evens than numbers', {
						w: 320,
						h: 58,
						size: 20,
						crossed: true,
						tone: 'error'
					}),
					hGood: text(590, 60, 'fact', { size: 18, tone: 'result' }),
					good1: card(590, 130, '∞ is a size, not a number', {
						w: 340,
						h: 58,
						size: 20,
						tone: 'result'
					}),
					good2: card(590, 230, 'decimals: a bigger infinity', {
						w: 340,
						h: 58,
						size: 20,
						tone: 'result'
					}),
					good3: card(590, 330, 'no biggest infinity', { w: 340, h: 58, size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Infinity is a size, not a number at the end of the line.</li><li>Same size means you can pair things off one to one, with none left over.</li><li>There are as many even numbers as counting numbers (and a full Hilbert hotel can still take guests).</li><li>Cantor\'s diagonal shows the decimals are a bigger infinity: any list of them misses one.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Maths used: even numbers, number systems and decimals.'
			},
			changes: ['− cards', '+ the finished diagonal'],
			scene: { entities: diagonalScene(6) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				"Hilbert's hotel has rooms 1, 2, 3, … forever, all full. One new guest arrives. What can the manager do?",
			choices: [
				{ text: 'Nothing: the hotel is full' },
				{ text: 'Ask every guest to move from room n to room n + 1', correct: true },
				{ text: 'Put the guest in the last room' }
			],
			explain:
				'There is no last room, but everyone can move up one, which frees room 1 without anyone leaving.'
		},
		{
			kind: 'choice',
			question:
				'Which is bigger: the collection of counting numbers or the collection of even numbers?',
			choices: [
				{ text: 'The counting numbers: twice as many' },
				{ text: 'The even numbers' },
				{ text: 'Neither: they are the same size', correct: true },
				{ text: 'You cannot compare infinite collections' }
			],
			explain:
				'Pairing n with 2n matches them one to one with none left over, so they are the same size.'
		},
		{
			kind: 'choice',
			question: "In Cantor's argument, why is the new number missing from the list?",
			choices: [
				{ text: 'It differs from the nth number in the list at its nth digit', correct: true },
				{ text: 'It is bigger than every number on the list' },
				{ text: 'The list was too short to start with' }
			],
			explain:
				'Each digit is changed from the diagonal, so it cannot equal any row, however long the list is.'
		}
	]
};

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['even-and-odd', 'number-systems', 'decimals-and-place-value'],
	lesson
};

export default idea;
