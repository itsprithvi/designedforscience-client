import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { card, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/09-chromatography.md
 * No kit entity draws paper chromatography: the strip is a rect, the spots
 * are counters (ids yel, red, blu keep sliding up as the water climbs).
 *
 * Numbers (python3): 24 scene units per cm; start line at y 350, water front
 * after 20 min at 10.0 cm (y 110). Rf: yellow 7.5 ÷ 10.0 = 0.75, red
 * 4.0 ÷ 10.0 = 0.40, blue 2.0 ÷ 10.0 = 0.20. Front climbs 2.5 cm per 5 min.
 */

type Entities = Record<string, Entity>;
type Dye = [id: string, tone: Tone, rf: number];

const CM = 24;
const START = 350;
const FRONT = 10;
const S = { x: 205, w: 50, top: 80, bottom: 392 };
const WATER_Y = 376;
const INK_DYES: Dye[] = [
	['yel', 'given', 0.75],
	['red', 'error', 0.4],
	['blu', 'blue', 0.2]
];

// ── Step 1 ──────────────────────────────────────────────────────────────────
function cardAndPens(): Entities {
	const out: Entities = {
		bday: rect(60, 90, 300, 210, { tone: 'given', fill: 0.12, width: 2 }),
		bdayT: text(210, 150, 'Happy birthday!', { size: 24 }),
		sig: polygon(
			[120, 240, 140, 215, 155, 250, 175, 212, 190, 248, 215, 220, 240, 245, 270, 225, 300, 238],
			{ open: true, tone: 'ink', width: 3, fill: 0 }
		),
		q: text(580, 90, '?', { size: 56, tone: 'unknown' }),
		bottom: text(400, 405, 'All three write the same black', { size: 20 })
	};
	['A', 'B', 'C'].forEach((n, i) => {
		const x = 480 + i * 100;
		out[`pen${n}`] = rect(x - 15, 150, 30, 170, { tone: 'ink', fill: 0.85, width: 2 });
		out[`pen${n}L`] = text(x, 345, `pen ${n}`, { size: 18 });
	});
	return out;
}

// ── The strip ───────────────────────────────────────────────────────────────
type Mode = 'good' | 'low' | 'pen';

function strip(t: number, mode: Mode = 'good', beaker = true): Entities {
	const d = (Math.max(0, Math.min(20, t)) / 20) * FRONT;
	const frontY = d > 0 ? START - d * CM : WATER_Y;
	const lineY = mode === 'low' ? 388 : START;
	const out: Entities = {};
	if (beaker) {
		out.rod = segment(150, S.top, 310, S.top, { width: 4 });
		out.beaker = glass('beaker', 230, 410, {
			w: 200,
			h: 260,
			fill: 0.13,
			liquid: mode === 'low' && d > 0 ? '#5a5a66' : 'blue',
			liquidAlpha: mode === 'low' && d > 0 ? 0.55 : 0.35
		});
	}
	out.paper = rect(S.x, S.top, S.w, S.bottom - S.top, { tone: 'muted', fill: 0.05, width: 2 });
	out.wet = rect(S.x, frontY, S.w, S.bottom - frontY, { tone: 'blue', fill: 0.14, width: 0 });
	out.front = segment(S.x, frontY, S.x + S.w, frontY, {
		width: 2,
		dashed: true,
		tone: 'blue',
		alpha: d > 0 ? 1 : 0
	});
	out.line = segment(S.x, lineY, S.x + S.w, lineY, {
		width: mode === 'pen' ? 3 : 2,
		dashed: mode !== 'pen',
		tone: mode === 'pen' ? 'blue' : 'muted'
	});
	if (mode === 'pen')
		out.smear = rect(S.x + 2, frontY + 30, S.w - 4, START - frontY - 30, {
			tone: 'blue',
			fill: 0.3,
			width: 0
		});
	const cx = S.x + S.w / 2;
	const spots = mode !== 'low' && d > 0;
	out.ink = counter(cx, lineY, { r: 10, tone: 'ink', opacity: d > 0 ? 0 : 1 });
	for (const [id, tone, rf] of INK_DYES)
		out[id] = counter(cx, spots ? START - rf * d * CM : lineY, {
			r: 9,
			tone,
			opacity: spots ? 1 : 0
		});
	return out;
}

function climbing(t: number) {
	const m = Math.max(0, Math.min(20, Math.round(t / 5) * 5));
	const d = (m / 20) * FRONT;
	const out: Entities = {
		...strip(m),
		r1: text(560, 170, `Time: ${m} min`, { size: 20 }),
		r2: text(560, 210, `water has climbed: ${d} cm`, { size: 18, bold: false })
	};
	if (m === 20) out.r3 = text(560, 270, '3 dyes: yellow, red, blue', { size: 20, tone: 'result' });
	return {
		scene: { entities: out },
		metrics: { dyes: m > 0 ? '3' : '?', rf: '?', match: '?' }
	};
}

// ── Step 3: tug-of-war ──────────────────────────────────────────────────────
const spotY = (rf: number) => START - rf * FRONT * CM;

function tugOfWar(revealed: boolean): Entities {
	const out: Entities = { ...strip(20, 'good', false) };
	if (!revealed) {
		out.ask = text(530, 230, 'Why are they at different heights?', { size: 18 });
		return out;
	}
	out.top = text(520, 60, 'a tug-of-war between water and paper', { size: 18, tone: 'result' });
	const labels: [string, string, number][] = [
		['tY', 'yellow: carried along easily', 0.75],
		['tR', 'red: in between', 0.4],
		['tB', 'blue: clings to the paper', 0.2]
	];
	for (const [id, label, rf] of labels) {
		out[`${id}A`] = segment(300, spotY(rf), 264, spotY(rf), { arrow: 'end', width: 2 });
		out[id] = text(310, spotY(rf), label, { size: 17, anchor: 'start' });
	}
	return out;
}

// ── Step 4: Rf ──────────────────────────────────────────────────────────────
function measuring(revealed: boolean): Entities {
	const out: Entities = { ...strip(20, 'good', false) };
	const arrows: [string, number, string, number][] = [
		['aW', 290, '10.0', 1],
		['aY', 325, '7.5', 0.75],
		['aR', 360, '4.0', 0.4],
		['aB', 395, '2.0', 0.2]
	];
	for (const [id, x, label, share] of arrows) {
		const y = spotY(share);
		out[`${id}G`] = segment(S.x + S.w + 2, y, x, y, { width: 1.5, dashed: true, tone: 'muted' });
		out[id] = segment(x, START, x, y, { arrow: 'end', width: 2.5, tone: 'accent' });
		out[`${id}L`] = text(x, y - 15, label, { size: 15, tone: 'accent' });
	}
	out.unit = text(340, 380, 'distances in cm', { size: 15 });
	out.work = panel(
		430,
		90,
		340,
		[
			'$R_f = \\dfrac{\\text{distance moved by dye}}{\\text{distance moved by water}}$',
			'yellow: 7.5 ÷ 10.0 = 0.75',
			'red: 4.0 ÷ 10.0 = 0.40',
			revealed ? 'blue: 2.0 ÷ 10.0 = 0.20' : 'blue: 2.0 ÷ 10.0 = ?'
		],
		{ title: '$R_f$ value', size: 16, highlight: 3 }
	);
	return out;
}

// ── Step 5: set-ups ─────────────────────────────────────────────────────────
const MODE_TEXT: Record<Mode, string> = {
	good: 'Three clean spots',
	low: 'The ink washed into the beaker',
	pen: 'The pen line ran too'
};

function setUp(mode: Mode): Entities {
	return {
		...strip(20, mode),
		say: text(560, 220, MODE_TEXT[mode], {
			size: 20,
			tone: mode === 'good' ? 'result' : 'error'
		})
	};
}

// ── Step 6: match the pen ───────────────────────────────────────────────────
const LANES: [string, string, Dye[]][] = [
	[
		'lane0',
		'card',
		[
			['c0', 'blue', 0.2],
			['c1', 'error', 0.4],
			['c2', 'given', 0.75]
		]
	],
	[
		'pA',
		'pen A',
		[
			['a0', 'blue', 0.2],
			['a1', 'error', 0.4],
			['a2', 'teal', 0.6]
		]
	],
	[
		'pB',
		'pen B',
		[
			['b0', 'blue', 0.2],
			['b1', 'error', 0.4],
			['b2', 'given', 0.75]
		]
	],
	[
		'pC',
		'pen C',
		[
			['k0', 'unknown', 0.3],
			['k1', 'given', 0.75]
		]
	]
];

function sheet(x0: number, w: number, bottom: number): Entities {
	return {
		sheet: rect(x0, 70, w, bottom - 70, { tone: 'muted', fill: 0.05, width: 2 }),
		sLine: segment(x0 + 10, START, x0 + w - 10, START, { width: 2, dashed: true, tone: 'muted' }),
		sFront: segment(x0 + 10, spotY(1), x0 + w - 10, spotY(1), {
			width: 2,
			dashed: true,
			tone: 'blue'
		})
	};
}

function matchPen(picked: string, revealed: boolean) {
	const out: Entities = { ...sheet(150, 500, 380) };
	LANES.forEach(([id, label, dyes], i) => {
		const x = 213 + i * 125;
		for (const [sid, tone, rf] of dyes) out[sid] = counter(x, spotY(rf), { r: 9, tone });
		const on = revealed ? id === 'pB' : picked === id;
		out[id] = card(x, 405, label, {
			w: 100,
			h: 40,
			size: 17,
			...(i === 0 ? { tone: 'unknown' as const } : on ? { tone: 'result' as const } : {})
		});
	});
	if (revealed)
		out.found = text(400, 40, 'Same spots, same heights: pen B', { size: 20, tone: 'result' });
	return {
		scene: { entities: out },
		metrics: { dyes: '3', rf: '0.20', match: revealed ? 'pen B' : '?' }
	};
}

// ── Step 7: one spot ────────────────────────────────────────────────────────
function oneSpot(): Entities {
	const out: Entities = { ...sheet(120, 560, 375) };
	const lanes: [number, string, string, Dye[]][] = [
		[200, 'black ink', '3 spots: mixture', INK_DYES],
		[
			400,
			'orange colour',
			'2 spots: mixture',
			[
				['o0', 'error', 0.35],
				['o1', 'given', 0.65]
			]
		],
		[600, 'pure dye', '1 spot: pure', [['p0', 'given', 0.65]]]
	];
	lanes.forEach(([x, a, b, dyes], i) => {
		for (const [sid, tone, rf] of dyes) out[`${sid}${i}`] = counter(x, spotY(rf), { r: 9, tone });
		out[`l${i}a`] = text(x, 397, a, { size: 17 });
		out[`l${i}b`] = text(x, 422, b, { size: 16, bold: false, tone: i === 2 ? 'result' : 'ink' });
	});
	return out;
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...strip(20),
		k1: text(560, 160, '$R_f$ = dye distance ÷ water distance', { size: 18 }),
		k2: text(560, 220, 'pencil line, above the water', { size: 18 }),
		k3: text(560, 280, '1 spot: pure · 2 or more: mixture', { size: 18 })
	};
}

const lesson: LessonInput = {
	id: 'chromatography',
	title: 'Chromatography: splitting the colours in ink',
	summary:
		'Black ink looks like one colour. Dip a strip of paper in water and watch it split into yellow, red and blue, then use the pattern to find which pen signed a card.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['separating-mixtures'],
	metrics: [
		{ key: 'dyes', label: 'Dyes in the ink' },
		{ key: 'rf', label: '$R_f$ of blue' },
		{ key: 'match', label: 'Signed with' }
	],
	goals: [
		{ text: 'Watch paper chromatography separate the dyes in an ink', step: 2 },
		{ text: 'Explain why different dyes travel different distances', step: 3 },
		{ text: 'Work out an $R_f$ value from a chromatogram', step: 4 },
		{ text: 'Set up a fair chromatogram: a pencil start line above the water', step: 5 },
		{ text: 'Match an unknown ink to its pen, and tell a pure dye from a mixture', step: 6 }
	],
	steps: [
		{
			short: 'Which pen?',
			chapter: 'problem',
			title: 'Three black pens. Which one signed the card?',
			body: [
				'Someone signed a class birthday card in black ink, and three classmates each have a black pen. Side by side, the three inks <b>look exactly the same</b>.',
				'The ink on the card is already dry, and every dye in it was dissolved in the same liquid. How could you find out <b>which pen signed the card</b>?'
			],
			callout: {
				kind: 'concept',
				text: 'Filtering and distilling can’t separate substances that are all dissolved together. You need a new method.'
			},
			changes: ['+ a signed birthday card', '+ three black pens', '+ the question'],
			metrics: { dyes: '?', rf: '?', match: '?' },
			scene: { entities: cardAndPens() }
		},
		{
			short: 'Watch it split',
			chapter: 'explore',
			title: 'Black ink splits into three dyes',
			body: [
				'Put a dot of black ink on a pencil line near the bottom of a strip of filter paper. Dip the bottom of the strip in water, keeping the dot above the water. Drag the slider.',
				'The water soaks up the paper and carries the ink with it. The black dot <b>splits into yellow, red and blue spots</b>. Black ink was a mixture of three dyes all along. This is <b>chromatography</b>, and the finished strip is a <b>chromatogram</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Try it at home with a felt-tip pen, a strip of kitchen roll or a coffee filter, and a glass of water.'
			},
			changes: ['− card and pens', '+ a paper strip in a beaker of water', '+ slider: time'],
			metrics: climbing(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (min)', min: 0, max: 20, step: 5, value: 0 }]
			},
			scene: climbing(0).scene,
			live: (v) => climbing(Number(v.t) || 0)
		},
		{
			short: 'Why apart?',
			chapter: 'predict',
			title: 'Why do the dyes stop at different heights?',
			body: [
				'All three dyes started on the same dot and had the same water flowing past them. Why did they end up at different heights?'
			],
			revealBody: [
				'Every dye is pulled two ways. The flowing water <b>carries it up</b>, and the paper <b>holds it back</b>. A dye that dissolves well in water and clings only a little to the paper (yellow) travels far. A dye that clings strongly to the paper (blue) stays near the start.',
				'Because each dye feels a different tug-of-war, they spread apart.'
			],
			callout: {
				kind: 'warn',
				text: 'It is not about weight. The dyes move upwards, against gravity, and a heavy dye can travel farther than a light one if it clings less to the paper.'
			},
			changes: [
				'− the beaker and slider',
				'+ the question',
				'~ (after you answer) the tug-of-war labels'
			],
			metrics: { dyes: '3', rf: '?', match: '?' },
			predict: {
				question: 'The dyes stop at different heights because…',
				choices: [
					{
						text: 'heavier dyes sink, so they stay lower',
						hint: 'Everything here moves up, against gravity. Weight isn’t what decides how far.'
					},
					{
						text: 'each dye clings to the paper and dissolves in the water by a different amount',
						correct: true
					},
					{
						text: 'the colours were already in layers inside the pen',
						hint: 'The ink was one well-mixed black dot at the start. The paper did the separating.'
					},
					{
						text: 'the water changes the colour of the ink as it climbs',
						hint: 'The same three spots appear every time, and each looks the same as its own pure dye. The water only moves them.'
					}
				]
			},
			scene: { entities: tugOfWar(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: tugOfWar(true) } } : {})
		},
		{
			short: 'The Rf value',
			chapter: 'derive',
			title: '$R_f$: how far a dye moves, as a share',
			body: [
				'If you let the water run longer, every spot goes farther, so a distance alone doesn’t describe a dye. Instead, compare each dye’s distance with the water’s distance: this share is the <b>$R_f$ value</b>.',
				'$R_f$ = distance moved by the dye ÷ distance moved by the water. The yellow dye moved 7.5 cm while the water moved 10.0 cm, so its $R_f$ is 0.75. What is the $R_f$ of the blue dye?'
			],
			revealBody: [
				'2.0 ÷ 10.0 = <b>0.20</b>. An $R_f$ is always between 0 and 1, because no dye can outrun the water. With the same paper and the same solvent, a dye always has the same $R_f$, like a fingerprint.'
			],
			changes: [
				'− tug-of-war labels',
				'+ measuring arrows',
				'+ $R_f$ panel',
				'~ (after you answer) the blue line'
			],
			metrics: { dyes: '3', rf: '?', match: '?' },
			interact: {
				kind: 'input',
				prompt: '$R_f$ of the blue dye',
				answer: 0.2,
				tolerance: 0.005,
				hints: [
					{
						values: [2],
						text: 'That is the distance the blue dye moved. Divide it by the distance the water moved, 10.0 cm.'
					},
					{ values: [5], text: 'That is upside down: the dye’s distance goes on top.' }
				],
				otherHint: 'Divide 2.0 cm by 10.0 cm.'
			},
			scene: { entities: measuring(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: measuring(true) },
							metrics: { dyes: '3', rf: '0.20', match: '?' }
						}
					: {}
		},
		{
			short: 'Pencil line',
			chapter: 'explore',
			title: 'A pencil line, above the water',
			body: [
				'Switch between the three set-ups. The start line must be drawn in <b>pencil</b>: pencil marks don’t dissolve in water, but a pen line is made of dyes, and they would run up the paper and spoil the result.',
				'The line and the dots must also sit <b>above the water</b> in the beaker. If they start under the water, the ink dissolves straight into the beaker instead of climbing the paper.'
			],
			callout: {
				kind: 'warn',
				text: 'Two common mistakes: a start line drawn in pen, and a water level above the start line. Either one ruins the chromatogram.'
			},
			changes: ['− arrows and panel', '+ the beaker and strip again', '+ switch: three set-ups'],
			metrics: { dyes: '3', rf: '0.20', match: '?' },
			interact: {
				kind: 'toggle',
				key: 'setup',
				label: 'Set-up',
				value: 'good',
				options: [
					{ value: 'good', label: 'Pencil line above the water' },
					{ value: 'low', label: 'Ink dot below the water' },
					{ value: 'pen', label: 'Start line drawn in pen' }
				]
			},
			scene: { entities: setUp('good') },
			live: (v) => {
				const k = String(v.setup);
				return { scene: { entities: setUp(k === 'low' || k === 'pen' ? k : 'good') } };
			}
		},
		{
			short: 'Catch the pen',
			chapter: 'explore',
			title: 'Which pen matches the card?',
			body: [
				'Ink scraped from the card and ink from each pen were run side by side on one sheet of paper, with the same water. Tap the pen whose spots <b>match the card’s</b>, colour for colour and height for height.'
			],
			revealBody: [
				'Pen B has the same three dyes at the same heights, so the same $R_f$ values. Pens A and C each share some dyes with the card, but not all of them.'
			],
			changes: [
				'− beaker and strip',
				'+ a chromatogram of the card and three pens',
				'~ (after you answer) pen B lights up'
			],
			metrics: matchPen('', false).metrics,
			interact: {
				kind: 'tap',
				key: 'pen',
				label: 'pens',
				targets: ['pA', 'pB', 'pC'],
				mode: 'one',
				answer: ['pB'],
				hints: [
					{
						targets: ['pA'],
						text: 'Look at the top of pen A’s lane: a green spot, and no yellow one. The card has yellow.'
					},
					{
						targets: ['pC'],
						text: 'Pen C has a purple spot and no red or blue. Compare it spot by spot with the card.'
					}
				]
			},
			scene: matchPen('', false).scene,
			live: (v) => matchPen(String(v.pen ?? ''), v.revealed === true)
		},
		{
			short: 'One spot',
			chapter: 'insight',
			title: 'One spot means one substance',
			body: [
				'A pure substance has only one kind of particle, so it gives <b>only one spot</b>. A mixture of dyes gives one spot for each dye in it.',
				'The orange colouring in a sweet turns out to be a yellow dye and a red dye mixed. Food inspectors use chromatography in this way to check that sweets and drinks contain only permitted colours.'
			],
			callout: {
				kind: 'insight',
				text: 'Chemists use the same idea, with other solvents and with plates instead of paper, to find what is in a medicine, a perfume or a river.'
			},
			changes: ['− the four lanes', '+ black ink, a food colour and a pure dye'],
			metrics: { dyes: '3', rf: '0.20', match: 'pen B' },
			scene: { entities: oneSpot() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Chromatography</b> separates dissolved substances, such as the dyes in ink, as a solvent carries them along paper.</li><li>Each dye travels a different distance: the water carries it, the paper holds it back.</li><li><b>$R_f$</b> = distance moved by the dye ÷ distance moved by the solvent. It is between 0 and 1 and identifies the dye.</li><li>Draw the start line in pencil and keep it above the solvent.</li><li>One spot means a pure substance; two or more spots, a mixture.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: melting, dissolving, burning, rusting. Which changes make new substances?'
			},
			changes: ['− the paper', '+ the strip and the three rules'],
			metrics: { dyes: '3', rf: '0.20', match: 'pen B' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'On a chromatogram, a red dye moved 4.5 cm while the water moved 9.0 cm. What is the $R_f$ of the red dye?',
			answer: 0.5,
			tolerance: 0.01,
			explain: '$R_f = 4.5 \\div 9.0 = 0.5$.'
		},
		{
			kind: 'choice',
			question: 'A food colouring gives just one spot on a chromatogram. It is most likely…',
			choices: [
				{ text: 'a mixture of two dyes' },
				{ text: 'a single dye', correct: true },
				{ text: 'insoluble in water' },
				{ text: 'a dye that did not move' }
			],
			explain: 'Each dye in a mixture gives its own spot, so one spot means one substance.'
		}
	]
};

export default lesson;
