import type { Entity } from '@dfs/engine';
import { burner } from '@dfs/kit-chem-2d';
import { circle, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/02-atoms.md
 * The size ruler has no kit entity: a segment with tick segments and labels,
 * one tick per factor of 10 from 1 cm to 0.1 nm, and an arrow that follows
 * the slider (x = 70 + 82 × (−2 − log₁₀ size in m)).
 *
 * Checks (python3): 1 cm ÷ 2ⁿ: 7 cuts 0.0781 mm, 13 cuts 1.22 µm,
 * 25 cuts 0.298 nm (one gold atom, about 0.3 nm). Hair 10⁻⁴ ÷ 3 × 10⁻¹⁰ =
 * 333,333 ("about 330,000"). 0.072 m ÷ 3 × 10⁻¹⁰ m = 2.4 × 10⁸; ball × that
 * = 1.73 × 10⁷ m ≈ 17,000 km (Earth 12,742 km). 1 cm ÷ 0.3 nm ≈ 33 million.
 */

type Entities = Record<string, Entity>;

const SIZE_FINAL = '$3 \\times 10^{-10}$ m';
const ACROSS = 'about 330,000';

// ── Step 1: the cut pieces ─────────────────────────────────────────────────
function pieces(): Entities {
	const e: Entities = {};
	let x = 40;
	[240, 120, 60, 30].forEach((w, i) => {
		e[`piece${i}`] = rect(x, 150, w, 60, { tone: 'accent', fill: 0.45 });
		if (i < 3) {
			e[`cut${i}`] = segment(x + w + 12, 180, x + w + 58, 180, { arrow: 'end', tone: 'muted' });
			e[`cutT${i}`] = text(x + w + 35, 150, 'cut', { size: 14, tone: 'muted', bold: false });
		}
		x += w + 70;
	});
	return e;
}

// ── Step 2: the size ruler ─────────────────────────────────────────────────
const RX = (m: number) => 70 + 82 * (-2 - Math.log10(m));
const TICKS = ['1 cm', '1 mm', '0.1 mm', '0.01 mm', '1 µm', '0.1 µm', '10 nm', '1 nm', '0.1 nm'];
const MARKS: [string, number][] = [
	['sand grain', 1e-3],
	['hair', 1e-4],
	['bacterium', 1e-6],
	['virus', 1e-7],
	['gold atom', 3e-10]
];

/** Width after n cuts of a 1 cm piece, in friendly units. */
function width(n: number): string {
	const m = 1e-2 / 2 ** n;
	const p = (v: number) => String(Number(v.toPrecision(3)));
	if (n === 0) return '1 cm';
	if (m >= 1e-5) return `${p(m * 1e3)} mm`;
	if (m >= 1e-8) return `${p(m * 1e6)} µm`;
	return `${p(m * 1e9)} nm`;
}

function ruler(n: number) {
	const e: Entities = {
		head: text(400, 70, `After ${n} cut${n === 1 ? '' : 's'}`, { size: 26 }),
		wide: text(400, 115, `the piece is ${width(n)} wide`, { size: 20, tone: 'accent' }),
		bar: segment(RX(1e-2), 260, RX(1e-10), 260, { width: 3 })
	};
	TICKS.forEach((t, i) => {
		const x = RX(10 ** (-2 - i));
		e[`tk${i}`] = segment(x, 252, x, 268, { width: 2 });
		e[`tl${i}`] = text(x, 287, t, { size: 14, bold: false });
	});
	MARKS.forEach(([t, m], i) => {
		const x = RX(m);
		e[`mk${i}`] = segment(x, 300, x, 316, { width: 1.5, tone: 'muted' });
		e[`ml${i}`] = text(x, 332, t, { size: 14, tone: 'muted' });
	});
	const x = RX(1e-2 / 2 ** n);
	e.arrow = segment(x, 150, x, 248, { arrow: 'end', tone: 'accent', width: 3 });
	if (n >= 25) e.done = text(400, 395, 'one gold atom!', { size: 22, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: { cuts: n, size: width(n), across: '?' }
	};
}

// ── Atoms in squares ───────────────────────────────────────────────────────
function square(id: string, x0: number, y0: number, sym: string, tone: 'accent' | 'teal', r = 22) {
	const e: Entities = {};
	const gap = 2 * r + 4;
	for (let i = 0; i < 16; i++)
		e[`${id}${i}`] = counter(x0 + (i % 4) * gap, y0 + Math.floor(i / 4) * gap, {
			r,
			tone,
			text: sym
		});
	return e;
}

// ── Step 4: across a hair ──────────────────────────────────────────────────
function hair(revealed: boolean) {
	const e: Entities = {
		hair: circle(190, 210, 90, { tone: 'accent', filled: true }),
		hairL: text(190, 340, 'a hair, 0.1 mm across', { size: 18 })
	};
	for (let i = 0; i < 10; i++) e[`row${i}`] = counter(400 + i * 30, 210, { r: 14, tone: 'accent' });
	e.count = revealed
		? text(550, 270, 'about 330,000 atoms', { size: 22, tone: 'result' })
		: text(550, 270, '… ? atoms', { size: 22, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: { cuts: 25, size: '0.3 nm', across: revealed ? ACROSS : '?' }
	};
}

// ── Step 7: heat the rod ───────────────────────────────────────────────────
function rod(revealed: boolean) {
	const gap = revealed ? 44 : 40;
	const e: Entities = {};
	for (let i = 0; i < 27; i++) {
		const c = i % 9;
		const r = Math.floor(i / 9);
		e[`rod${i}`] = counter(400 + (c - 4) * gap, 160 + (r - 1) * gap, { r: 18, tone: 'muted' });
	}
	e.lamp = burner('lamp', 400, 410, { flame: 1 });
	if (revealed)
		e.note = text(400, 50, 'same atoms, a little further apart', { size: 20, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: { cuts: 25, size: SIZE_FINAL, across: ACROSS }
	};
}

const lesson: LessonInput = {
	id: 'atoms',
	title: 'Atoms: how small is small?',
	summary:
		'Cut a piece of gold in half, and again, and again. After about 25 cuts you reach a piece that can’t be cut and still be gold. Find out how unbelievably small it is.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['elements-and-symbols', 'particles-everywhere'],
	metrics: [
		{ key: 'cuts', label: 'Cuts' },
		{ key: 'size', label: 'Piece width' },
		{ key: 'across', label: 'Atoms across a hair' }
	],
	goals: [
		{
			text: 'Describe an atom as the smallest piece of an element that is still that element',
			step: 3
		},
		{ text: 'Estimate how many atoms fit across a hair', step: 4 },
		{ text: 'Write the size of an atom in standard form, $3 \\times 10^{-10}$ m', step: 5 },
		{
			text: 'Explain that heating a solid moves its atoms apart a little but doesn’t change the atoms',
			step: 7
		}
	],
	steps: [
		{
			short: 'Cut it again',
			chapter: 'problem',
			title: 'Can you cut gold in half for ever?',
			body: [
				'Take a 1 cm piece of gold. Cut it in half. Cut one half in half again, and keep going. Every piece is still gold, only smaller.',
				'Could you go on for ever? Or do you reach a piece so small that it <b>can’t be cut and still be gold</b>?'
			],
			callout: {
				kind: 'concept',
				text: 'Over 2,400 years ago, the Greek thinker Democritus argued that there must be a smallest piece. He called it <i>atomos</i>, which means “uncuttable”.'
			},
			changes: ['+ a piece of gold, cut again and again', '+ a question mark'],
			metrics: { cuts: 3, size: '1.25 mm', across: '?' },
			scene: {
				entities: {
					...pieces(),
					q: text(748, 180, '?', { size: 64, tone: 'unknown' }),
					still: text(400, 290, 'every piece is still gold', { size: 20 }),
					ever: text(400, 340, 'can you go on for ever?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Keep cutting',
			chapter: 'explore',
			title: 'Keep cutting',
			body: [
				'Drag the slider to keep cutting. Every cut <b>halves</b> the piece, so each step on the ruler (ten times smaller) takes about 3 cuts.',
				'After 7 cuts the piece is thinner than a hair. After 13 it is the size of a bacterium. After about <b>25 cuts</b> it is 0.3 nm wide: a single gold atom.'
			],
			callout: {
				kind: 'concept',
				text: '1 µm (a micrometre) is a thousandth of a millimetre. 1 nm (a nanometre) is a millionth of a millimetre.'
			},
			changes: ['− the gold pieces', '+ a size ruler with landmarks', '+ slider: number of cuts'],
			metrics: ruler(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'cuts', label: 'Cuts', min: 0, max: 25, step: 1, value: 0 }]
			},
			scene: ruler(0).scene,
			live: (v) => ruler(Math.round(Number(v.cuts)))
		},
		{
			short: 'The atom',
			chapter: 'insight',
			title: 'The smallest piece: an atom',
			body: [
				'The last piece is an <b>atom</b>: the smallest piece of an element that is still that element. Split a gold atom and the bits are no longer gold.',
				'Every element has its own kind of atom. All gold atoms are alike, and they are different from copper atoms. So 118 elements means <b>118 kinds of atom</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'We draw atoms as balls. Real atoms have no hard edge and no colour: the colours in these pictures are labels.'
			},
			changes: ['− ruler and slider', '+ gold atoms', '+ copper atoms'],
			metrics: { cuts: 25, size: '0.3 nm', across: '?' },
			scene: {
				entities: {
					...square('au', 108, 148, 'Au', 'accent'),
					auL: text(180, 360, 'gold atoms: all alike', { size: 18 }),
					...square('cu', 548, 148, 'Cu', 'teal'),
					cuL: text(620, 360, 'copper atoms: a different kind', { size: 18 })
				}
			}
		},
		{
			short: 'Across a hair',
			chapter: 'predict',
			title: 'How many atoms fit across a hair?',
			body: [
				'A human hair is about 0.1 mm thick, about as thin as anything you can see. An atom is about 0.3 nm across. How many atoms would fit side by side across a hair?'
			],
			revealBody: [
				'<b>About 330,000.</b> 0.1 mm is 100,000 nm, and $100{,}000 \\div 0.3 \\approx 330{,}000$.',
				'Lined up, a third of a million atoms reach across one hair.'
			],
			callout: {
				kind: 'insight',
				text: 'Line up about 33 million atoms and they would stretch across your fingernail, about 1 cm.'
			},
			changes: [
				'− gold and copper atoms',
				'+ a hair, end-on',
				'+ a row of atoms',
				'~ (after you answer) the count appears'
			],
			metrics: hair(false).metrics,
			predict: {
				question: 'Across one hair fit about…',
				choices: [
					{
						text: '100 atoms',
						hint: '100 atoms of 0.3 nm reach only 30 nm, thousands of times thinner than a hair.'
					},
					{
						text: '3,000 atoms',
						hint: '3,000 atoms reach 0.0009 mm, about a hundredth of a hair.'
					},
					{ text: '330,000 atoms', correct: true },
					{
						text: 'infinitely many: you could never count them',
						hint: 'Atoms have a size, so a hair holds a definite number of them: a huge number, but not endless.'
					}
				]
			},
			scene: hair(false).scene,
			live: ({ revealed }) => hair(revealed === true)
		},
		{
			short: 'Tiny numbers',
			chapter: 'derive',
			title: 'Writing tiny numbers: standard form',
			body: [
				'Numbers this small are hard to read with all their zeros. So scientists write them in <b>standard form</b> (also called scientific notation): a number from 1 to 10, times a power of 10.',
				'The width of an atom, 0.0000000003 m, becomes <b>$3 \\times 10^{-10}$ m</b>. The minus sign means “divide by 10 that many times”. Dividing 3 by 10 ten times moves it 10 places after the point.'
			],
			callout: {
				kind: 'tip',
				text: 'Count the places: in 0.0000000003 the 3 is in the 10th place after the point, so the power is $-10$. Each step down in the power is ten times smaller.'
			},
			changes: ['− hair and atoms', '+ the atom’s width in standard form', '+ working panel'],
			metrics: { cuts: 25, size: SIZE_FINAL, across: ACROSS },
			scene: {
				entities: {
					dec: text(210, 130, '0.0000000003 m', { size: 30 }),
					down: segment(210, 165, 210, 240, { arrow: 'end', tone: 'muted' }),
					places: text(225, 192, 'the 3 is 10 places', {
						size: 15,
						tone: 'muted',
						anchor: 'start',
						bold: false
					}),
					places2: text(225, 214, 'after the point', {
						size: 15,
						tone: 'muted',
						anchor: 'start',
						bold: false
					}),
					sf: text(210, 280, SIZE_FINAL, { size: 36, tone: 'result' }),
					work: panel(
						430,
						70,
						340,
						[
							'1 mm = $10^{-3}$ m',
							'1 nm = $10^{-9}$ m',
							'atom: $3 \\times 10^{-10}$ m',
							'hair: $1 \\times 10^{-4}$ m',
							'$10^{-4} \\div (3 \\times 10^{-10}) \\approx 330{,}000$'
						],
						{ highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Blow it up',
			chapter: 'insight',
			title: 'If an atom were a cricket ball',
			body: [
				'Blow an atom up 240 million times and it would be the size of a cricket ball. Blow a cricket ball up by the same amount and it would be about <b>17,000 km across</b>: wider than the whole Earth.',
				'So an atom is to a cricket ball roughly as a cricket ball is to the Earth.'
			],
			callout: {
				kind: 'insight',
				text: 'A 1 cm cube of gold holds about $6 \\times 10^{22}$ atoms: 60 thousand million million million.'
			},
			changes: ['− standard-form working', '+ atom, cricket ball and a ball wider than Earth'],
			metrics: { cuts: 25, size: SIZE_FINAL, across: ACROSS },
			scene: {
				entities: {
					atom: counter(80, 220, { r: 6, tone: 'accent' }),
					atomL: text(80, 260, 'atom', { size: 16 }),
					a1: segment(100, 220, 210, 220, { arrow: 'end', tone: 'muted' }),
					a1L: text(155, 190, '× 240 million', { size: 14, tone: 'muted' }),
					ball: circle(265, 220, 36, { tone: 'error', filled: true }),
					ballL: text(265, 290, 'cricket ball', { size: 16 }),
					a2: segment(315, 220, 450, 220, { arrow: 'end', tone: 'muted' }),
					a2L: text(382, 190, '× 240 million', { size: 14, tone: 'muted' }),
					big: circle(615, 220, 150, { tone: 'blue', filled: true }),
					bigL: text(615, 205, '17,000 km across', { size: 20 }),
					bigE: text(615, 240, 'wider than Earth (12,700 km)', { size: 15, bold: false })
				}
			}
		},
		{
			short: 'Heat the metal',
			chapter: 'predict',
			title: 'What happens to the atoms when metal is heated?',
			body: [
				'Heat a metal rod and it gets a tiny bit longer. Railway tracks have small gaps for this reason. What happens to the atoms inside it?'
			],
			revealBody: [
				'The atoms <b>jiggle more and push a little further apart</b>. They stay the same size, and no new atoms appear. The rod grows because the gaps between atoms grow.'
			],
			callout: {
				kind: 'warn',
				text: 'Atoms don’t swell, melt or come alive. A single gold atom isn’t gold-coloured or soft. The colour, softness and melting of a lump come from huge numbers of atoms together.'
			},
			changes: [
				'− the balls',
				'+ a metal rod made of atoms',
				'+ a flame',
				'~ (after you answer) the atoms spread a little'
			],
			metrics: rod(false).metrics,
			predict: {
				question: 'When the rod is heated, its atoms…',
				choices: [
					{
						text: 'get bigger',
						hint: 'The atoms stay the same size. What changes is how hard they jiggle, and so the space between them.'
					},
					{ text: 'jiggle more and move a little further apart', correct: true },
					{
						text: 'melt into smaller atoms',
						hint: 'The rod is still solid, and atoms don’t melt. Melting is something a lump does, when its atoms break out of their places.'
					},
					{
						text: 'multiply: new atoms are made',
						hint: 'Heating can’t create atoms. The rod has the same atoms; its mass doesn’t change.'
					}
				]
			},
			scene: rod(false).scene,
			live: ({ revealed }) => rod(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>atom</b> is the smallest piece of an element that is still that element.</li><li>Each element has its own kind of atom: 118 elements, 118 kinds.</li><li>Atoms are about <b>0.3 nm</b> across, $3 \\times 10^{-10}$ m in standard form; about 330,000 fit across a hair.</li><li>A minus power of 10 means “divide by 10 that many times”.</li><li>Heating makes atoms jiggle further apart; the atoms themselves don’t change.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: atoms join up. Two hydrogen atoms and an oxygen atom make something new: water.'
			},
			changes: ['− rod and flame', '+ gold atoms', '+ rules'],
			metrics: { cuts: 25, size: SIZE_FINAL, across: ACROSS },
			scene: {
				entities: {
					...square('au', 92, 162, 'Au', 'accent', 16),
					rules: panel(
						380,
						70,
						390,
						[
							'Atom: smallest piece of an element',
							'Each element: its own kind of atom',
							'Atom ≈ 0.3 nm = $3 \\times 10^{-10}$ m',
							'A hair is ≈ 330,000 atoms wide',
							'Heating moves atoms apart'
						],
						{ title: 'Rules', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A scientist splits a single gold atom into smaller pieces. The pieces are…',
			choices: [
				{ text: 'tiny pieces of gold' },
				{ text: 'no longer gold', correct: true },
				{ text: 'gold atoms of a smaller size' },
				{ text: 'copper atoms' }
			],
			explain:
				'An atom is the smallest piece of an element that is still that element, so the bits of a split gold atom are not gold any more.'
		},
		{
			kind: 'number',
			question:
				'A bacterium is about 0.000001 m long. In standard form this is $1 \\times 10^{n}$ m. What is $n$?',
			answer: -6,
			explain: '0.000001 is 1 divided by 10 six times, so it is $1 \\times 10^{-6}$ m.'
		}
	]
};

export default lesson;
