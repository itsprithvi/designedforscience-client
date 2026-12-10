import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	card,
	counter,
	panel,
	plot,
	polygon,
	sample,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-measurement/08-dimensional-analysis.md
 * No physics kit yet: the scooter is a polygon on two counters, the pendulum
 * is built as in what-is-physics, and the waves are plot sine curves on
 * frames with no axes. Ids stay fixed across steps (c0–c2 formula cards,
 * k0–k2 base kinds, a* pendulum), so pieces slide instead of popping.
 *
 * Numbers: scooter 10 m/s × 6 s = 60 m (÷ → 1.67 m/s²). Pendulum, g = 9.8 m/s²,
 * 1 m: √(L/g) = 0.319 s, one swing 2π√(L/g) = 2.01 s, 4 m → 4.01 s.
 * Deep-water waves √(gλ/2π): 10 m → 3.95 m/s, 40 m → 7.90 m/s.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const SPEED = 10; // m/s
const TIME = 6; // s
const period = (L: number) => 2 * Math.PI * Math.sqrt(L / G);
const secs = (L: number) => `${period(L).toFixed(2)} s`;
const root1 = Math.sqrt(1 / G); // √(1 m ÷ g), in seconds
/** Deep-water wave speed (m/s) for a wavelength of `lam` metres. */
const waveSpeed = (lam: number) => Math.sqrt((G * lam) / (2 * Math.PI));
const v10 = waveSpeed(10).toFixed(2); // "3.95"
const v40 = waveSpeed(40).toFixed(2); // "7.90"

// ── Steps 1, 3, 4: the scooter and the three formulas ──────────────────────
/** A scooter: a body on two wheels, centred at x with its wheels on the road (y 160). */
function scooter(id: string, x: number, alpha = 1): Entities {
	return {
		[`${id}B`]: polygon(
			[x - 32, 138, x + 16, 138, x + 22, 106, x + 34, 106, x + 28, 138, x + 32, 144, x - 32, 144],
			{ tone: 'accent', fill: 0.85, alpha }
		),
		[`${id}W0`]: counter(x - 22, 151, { r: 8, tone: 'muted', alpha }),
		[`${id}W1`]: counter(x + 24, 151, { r: 8, tone: 'muted', alpha })
	};
}

function road(distance: string, known: boolean): Entities {
	return {
		road: segment(80, 160, 720, 160, { width: 5 }),
		...scooter('s', 110),
		...scooter('g', 690, 0.3),
		spd: segment(90, 84, 170, 84, { arrow: 'end', width: 3, tone: 'accent' }),
		spdL: text(185, 84, `${SPEED} m/s`, { size: 18, anchor: 'start', tone: 'accent' }),
		dist: segment(110, 190, 690, 190, { arrow: 'both', width: 2 }),
		distL: text(400, 216, distance, { size: 20, tone: known ? 'result' : 'unknown' })
	};
}

const FORMULAS = [
	{ who: 'Asha', front: 'speed × time', back: 'm/s × s = m ✓', ok: true },
	{ who: 'Ben', front: 'speed ÷ time', back: 'm/s ÷ s = m/s² ✗', ok: false },
	{ who: 'Mei', front: 'speed + time', back: 'm/s + s = ? ✗', ok: false }
];
const CX = [150, 400, 650];

/** Names above three formula cards, centred at height y; `flip` turns them to their units. */
function formulas(y: number, flip: boolean): Entities {
	const out: Entities = {};
	FORMULAS.forEach((f, i) => {
		out[`n${i}`] = text(CX[i]!, y - 50, f.who, { size: 17, tone: 'muted' });
		out[`c${i}`] = card(CX[i]!, y, f.front, {
			w: 220,
			h: 56,
			size: 19,
			tone: 'given',
			back: f.back,
			backTone: f.ok ? 'result' : 'error',
			flip: flip ? 1 : 0
		});
	});
	return out;
}

const question = text(
	400,
	45,
	`A scooter rides at ${SPEED} m/s for ${TIME} s. How far does it go?`,
	{ size: 22 }
);

function checkUnits(revealed: boolean) {
	return {
		scene: {
			entities: {
				q: question,
				...road(revealed ? `distance = ${SPEED * TIME} m` : 'distance = ? m', revealed),
				...formulas(335, revealed),
				must: text(400, 405, 'A distance must come out in metres', { size: 18, tone: 'muted' })
			}
		},
		metrics: revealed ? { need: 'm', gives: 'm', ok: '✓' } : { need: 'm', gives: '?', ok: '?' }
	};
}

// ── Step 2: the base kinds and four quantities ─────────────────────────────
const KINDS = [
	{ label: 'L · length', unit: 'metre (m)' },
	{ label: 'M · mass', unit: 'kilogram (kg)' },
	{ label: 'T · time', unit: 'second (s)' }
];

/** The three base-kind cards in a row (step 2) or a column (recap); `lit` lists the ones used. */
function kinds(layout: 'row' | 'column', lit: number[] | null): Entities {
	const out: Entities = {};
	KINDS.forEach((k, i) => {
		const x = layout === 'row' ? CX[i]! : 130;
		const y = layout === 'row' ? 90 : 110 + i * 100;
		const tone: Tone = lit === null ? 'accent' : lit.includes(i) ? 'result' : 'muted';
		out[`k${i}`] = card(x, y, k.label, { w: layout === 'row' ? 200 : 180, h: 60, size: 20, tone });
		out[`ku${i}`] = text(x, y + 50, k.unit, { size: 16, tone: 'muted', bold: false });
	});
	return out;
}

type QKey = 'area' | 'volume' | 'speed' | 'density';
const QUANTITIES: Record<QKey, { name: string; lines: string[]; lit: number[] }> = {
	area: {
		name: 'Area',
		lines: ['Unit: m² (square metres)', 'Made of: length × length', 'Dimensions: L²'],
		lit: [0]
	},
	volume: {
		name: 'Volume',
		lines: ['Unit: m³ (cubic metres)', 'Made of: length × length × length', 'Dimensions: L³'],
		lit: [0]
	},
	speed: {
		name: 'Speed',
		lines: ['Unit: m/s (metres per second)', 'Made of: length ÷ time', 'Dimensions: L/T'],
		lit: [0, 2]
	},
	density: {
		name: 'Density',
		lines: [
			'Unit: kg/m³ (kilograms per cubic metre)',
			'Made of: mass ÷ volume',
			'Dimensions: M/L³'
		],
		lit: [1, 0]
	}
};

function quantity(key: QKey) {
	const q = QUANTITIES[key];
	return {
		scene: {
			entities: {
				...kinds('row', q.lit),
				dims: panel(170, 200, 460, q.lines, { title: q.name, highlight: 2 })
			}
		},
		metrics: { need: 'm', gives: '?', ok: '?' }
	};
}

// ── Steps 5–6: the pendulum and its ingredients ────────────────────────────
const PX = 150; // pin
const PTOP = 60;
const PLEN = 220;
const PDEG = 10;

function pendulum(massStruck: boolean): Entities {
	const a = (PDEG * Math.PI) / 180;
	const dx = PLEN * Math.sin(a);
	const by = PTOP + PLEN * Math.cos(a);
	const out: Entities = {
		ceil: segment(60, PTOP, 240, PTOP, { width: 5 }),
		aPath: arc(PX, PTOP, PLEN, -90 - PDEG, -90 + PDEG, { tone: 'muted', dashed: true }),
		aGStr: segment(PX, PTOP, PX - dx, by, { width: 2, tone: 'muted', alpha: 0.3 }),
		aGBob: counter(PX - dx, by, { r: 14, tone: 'accent', alpha: 0.3 }),
		aStr: segment(PX, PTOP, PX + dx, by, { width: 2 }),
		aPin: counter(PX, PTOP, { r: 4, tone: 'ink' }),
		aBob: counter(PX + dx, by, { r: 14, tone: 'accent' }),
		strL: text(185, 150, 'string: 1 m', { size: 16, anchor: 'start' }),
		bobL: text(PX + dx + 24, by, 'bob: 0.05 kg', {
			size: 16,
			anchor: 'start',
			tone: massStruck ? 'muted' : 'ink'
		}),
		grav: segment(PX, 320, PX, 385, { arrow: 'end', width: 3, tone: 'blue' }),
		gravL: text(PX + 18, 352, 'gravity g: 9.8 m/s²', { size: 16, anchor: 'start', tone: 'blue' })
	};
	if (massStruck)
		out.bobX = segment(PX + dx + 22, by, PX + dx + 142, by, { width: 2, tone: 'error' });
	return out;
}

type RKey = 'times' | 'over' | 'under' | 'root';
const RECIPES: Record<RKey, { name: string; lines: string[]; gives: string; ok: boolean }> = {
	times: {
		name: 'length × g',
		lines: [
			'$\\text{m} \\times \\dfrac{\\text{m}}{\\text{s}^2} = \\dfrac{\\text{m}^2}{\\text{s}^2}$',
			'Not seconds ✗',
			`1 m × ${G} m/s² = ${G} m²/s²`
		],
		gives: 'm²/s²',
		ok: false
	},
	over: {
		name: 'length ÷ g',
		lines: [
			'$\\text{m} \\div \\dfrac{\\text{m}}{\\text{s}^2} = \\text{s}^2$',
			'Seconds squared: close, but ✗',
			`1 m ÷ ${G} m/s² = ${(1 / G).toFixed(3)} s²`
		],
		gives: 's²',
		ok: false
	},
	under: {
		name: 'g ÷ length',
		lines: [
			'$\\dfrac{\\text{m}}{\\text{s}^2} \\div \\text{m} = \\dfrac{1}{\\text{s}^2}$',
			'Not seconds ✗',
			`${G} m/s² ÷ 1 m = ${G} /s²`
		],
		gives: '1/s²',
		ok: false
	},
	root: {
		name: '√(length ÷ g)',
		lines: [
			'$\\sqrt{\\text{s}^2} = \\text{s}$',
			'Seconds ✓',
			`√(1 m ÷ ${G} m/s²) = ${root1.toFixed(3)} s`
		],
		gives: 's',
		ok: true
	}
};

function recipe(key: RKey) {
	const r = RECIPES[key];
	return {
		scene: {
			entities: {
				...pendulum(false),
				work: panel(380, 70, 390, r.lines, {
					title: `Try: ${r.name}`,
					highlight: r.ok ? 1 : undefined
				}),
				noKg: text(575, 280, 'Nothing else has kg to cancel the mass.', {
					size: 16,
					tone: 'muted',
					bold: false
				})
			}
		},
		metrics: { need: 's', gives: r.gives, ok: r.ok ? '✓' : '✗' }
	};
}

// ── Step 7: ocean waves, to the same scale ─────────────────────────────────
const waveFrame = (y: number): Frame => ({
	x: 40,
	y,
	w: 380,
	h: 60,
	xmin: 0,
	xmax: 40,
	ymin: -1.2,
	ymax: 1.2
});
const W1 = waveFrame(110);
const W2 = waveFrame(280);

function waves(revealed: boolean): Entities {
	const crest = (f: Frame, lam: number) =>
		plot(
			f,
			sample(f, (x) => Math.sin((2 * Math.PI * x) / lam), 160),
			{ tone: 'blue' }
		);
	const across = (lam: number) => 40 + (380 * lam) / 40;
	return {
		w1T: text(40, 82, '10 m waves:', { size: 18, anchor: 'start' }),
		w1V: text(172, 82, `${v10} m/s`, { size: 18, anchor: 'start', tone: 'result' }),
		w1: crest(W1, 10),
		w1A: segment(40, 190, across(10), 190, { arrow: 'both', width: 2 }),
		w1L: text((40 + across(10)) / 2, 212, '10 m', { size: 16 }),
		w2T: text(40, 252, '40 m waves:', { size: 18, anchor: 'start' }),
		w2V: text(172, 252, revealed ? `${v40} m/s` : '? m/s', {
			size: 18,
			anchor: 'start',
			tone: revealed ? 'result' : 'unknown'
		}),
		w2: crest(W2, 40),
		w2A: segment(40, 360, across(40), 360, { arrow: 'both', width: 2 }),
		w2L: text((40 + across(40)) / 2, 382, '40 m', { size: 16 }),
		work: panel(
			445,
			90,
			330,
			[
				'Speed needs m/s',
				'$\\dfrac{\\text{m}}{\\text{s}^2} \\times \\text{m} = \\dfrac{\\text{m}^2}{\\text{s}^2}$',
				'$\\sqrt{\\dfrac{\\text{m}^2}{\\text{s}^2}} = \\dfrac{\\text{m}}{\\text{s}}$ ✓',
				'speed = number × √(g × wavelength)'
			],
			{ title: 'Units', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'dimensional-analysis',
	title: 'Checking formulas with dimensions',
	summary:
		'Three friends write three formulas, and only one can be right. Find it without doing an experiment, then learn why a pendulum’s mass never matters.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['si-units', 'mass-volume-density'],
	metrics: [
		{ key: 'need', label: 'Must be' },
		{ key: 'gives', label: 'Formula gives' },
		{ key: 'ok', label: 'Match?' }
	],
	goals: [
		{ text: 'Write the dimensions of a quantity from its unit', step: 2 },
		{ text: 'Use units to check whether a formula can be right', step: 4 },
		{ text: 'Explain why a pendulum’s mass cannot change its swing time', step: 6 },
		{ text: 'Use dimensions to predict how a quantity grows', step: 7 }
	],
	steps: [
		{
			short: 'Three formulas',
			chapter: 'problem',
			title: 'Which formula can be right?',
			body: [
				`A scooter rides at ${SPEED} m/s (${SPEED} metres every second) for ${TIME} s. How far does it go?`,
				'Three friends each remember a different formula. Asha multiplies, Ben divides and Mei adds. Nobody has a scooter to test it. <b>Can you tell which formula could be right?</b>'
			],
			changes: ['+ scooter on a road', '+ three formulas'],
			metrics: { need: 'm', gives: '?', ok: '?' },
			scene: {
				entities: {
					q: question,
					...road('distance = ? m', false),
					...formulas(335, false)
				}
			}
		},
		{
			short: 'Units have kinds',
			chapter: 'explore',
			title: 'Every unit is built from a few kinds',
			body: [
				'Length, mass and time are three different <b>kinds</b> of quantity. Physicists call them <b>dimensions</b> and write them L, M and T.',
				'Every other unit is built from them. Switch between the quantities: speed is a length divided by a time, so its dimensions are L/T.'
			],
			callout: {
				kind: 'concept',
				text: 'Some books write L/T as $LT^{-1}$ and M/L³ as $ML^{-3}$. It means the same thing.'
			},
			changes: [
				'− road and cards',
				'+ the three base kinds',
				'+ four quantities to switch between'
			],
			metrics: quantity('speed').metrics,
			interact: {
				kind: 'toggle',
				key: 'q',
				label: 'Quantity',
				value: 'speed',
				options: [
					{ value: 'area', label: 'Area' },
					{ value: 'volume', label: 'Volume' },
					{ value: 'speed', label: 'Speed' },
					{ value: 'density', label: 'Density' }
				]
			},
			scene: quantity('speed').scene,
			live: (v) => {
				const k = String(v.q);
				return quantity(k === 'area' || k === 'volume' || k === 'density' ? k : 'speed');
			}
		},
		{
			short: 'Check the units',
			chapter: 'predict',
			title: 'Which formula gives metres?',
			body: [
				'A distance must come out in metres. Put the units into each formula and see what comes out. Which formula could be right?'
			],
			revealBody: [
				`Only <b>speed × time</b> gives metres: ${SPEED} m/s × ${TIME} s = ${SPEED * TIME} m. The seconds cancel, like the same number on the top and bottom of a fraction.`,
				`Speed ÷ time gives ${(SPEED / TIME).toFixed(2)} m/s², which is not a distance at all. Speed + time can’t even be worked out.`
			],
			changes: [
				'− base kinds and panel',
				'+ road and the three formulas',
				'~ (after you answer) the cards turn over to show the units'
			],
			metrics: checkUnits(false).metrics,
			predict: {
				question: 'Which formula could give the distance?',
				choices: [
					{ text: 'speed × time', correct: true },
					{
						text: 'speed ÷ time',
						hint: 'Work out the units: m/s ÷ s gives m/s², not metres.'
					},
					{
						text: 'speed + time',
						hint: 'You can’t add metres per second to seconds, any more than you can add 5 kg to 3 m.'
					},
					{
						text: 'you can’t tell without riding the scooter',
						hint: 'You can! Put the units into each formula: only one of them gives metres.'
					}
				]
			},
			scene: checkUnits(false).scene,
			live: ({ revealed }) => checkUnits(revealed === true)
		},
		{
			short: 'Two rules',
			chapter: 'derive',
			title: 'Units cancel like numbers',
			body: [
				'Units multiply, divide and cancel exactly like numbers. In m/s × s, the seconds cancel and metres are left. So speed × time is a length, just like a distance.',
				'That gives two rules. <b>Both sides of a formula must have the same dimensions.</b> And you can only add or subtract things of the same kind.'
			],
			callout: {
				kind: 'warn',
				text: `Passing the check doesn’t prove a formula right. Distance = 2 × speed × time also gives metres, but ${2 * SPEED * TIME} m is wrong. Plain numbers like 2, ½ and π have no units, so the check can’t see them. A failed check, though, always means the formula is wrong.`
			},
			changes: ['− road', '+ dimensions under each side', '+ unit working', '+ two rules'],
			metrics: { need: 'm', gives: 'm', ok: '✓' },
			scene: {
				entities: {
					eqL: text(220, 45, 'distance', { size: 24 }),
					eqE: text(310, 45, '=', { size: 24 }),
					eqR: text(430, 45, 'speed × time', { size: 24 }),
					dimL: text(220, 85, 'L', { size: 22, tone: 'accent' }),
					dimE: text(310, 85, '=', { size: 22, tone: 'accent' }),
					dimR: text(430, 85, '(L/T) × T = L', { size: 22, tone: 'accent' }),
					same: text(650, 65, 'same kind ✓', { size: 22, tone: 'result' }),
					...formulas(190, true),
					units: panel(
						40,
						250,
						340,
						[
							'$\\dfrac{\\text{m}}{\\text{s}} \\times \\text{s} = \\text{m}$',
							`${SPEED} m/s × ${TIME} s = ${SPEED * TIME} m`
						],
						{ title: 'Unit working' }
					),
					rules: panel(
						420,
						250,
						340,
						['1. Both sides: same dimensions', '2. Add only like with like'],
						{ title: 'Two rules' }
					)
				}
			}
		},
		{
			short: 'Build a swing time',
			chapter: 'explore',
			title: 'What can a swing time be made of?',
			body: [
				'Back to the pendulum. For small swings, one swing can only depend on three things: the string’s length (m), the bob’s mass (kg) and gravity, g = 9.8 m/s² (how strongly the Earth pulls).',
				'The answer must be in <b>seconds</b>. Try each recipe and see which one gives seconds.'
			],
			callout: {
				kind: 'concept',
				text: 'Gravity’s unit, m/s², means a falling thing speeds up by 9.8 m/s every second. You will meet it again in the Motion module.'
			},
			changes: [
				'− formulas, cards and rules',
				'+ pendulum with its three ingredients',
				'+ four recipes to try'
			],
			metrics: recipe('over').metrics,
			interact: {
				kind: 'toggle',
				key: 'r',
				label: 'Recipe',
				value: 'over',
				options: [
					{ value: 'times', label: 'length × g' },
					{ value: 'over', label: 'length ÷ g' },
					{ value: 'under', label: 'g ÷ length' },
					{ value: 'root', label: '√(length ÷ g)' }
				]
			},
			scene: recipe('over').scene,
			live: (v) => {
				const k = String(v.r);
				return recipe(k === 'times' || k === 'under' || k === 'root' ? k : 'over');
			}
		},
		{
			short: 'The pendulum explained',
			chapter: 'derive',
			title: 'Why the mass doesn’t matter',
			body: [
				'Only √(length ÷ g) gives seconds, so one swing must be <b>some number × √(length ÷ g)</b>. The bob’s kilograms can’t cancel with anything, so the mass can’t appear at all.',
				`It also explains the first lesson’s pattern. Four times the length gives √4 = 2 times the time: 1 m takes ${secs(1)} and 4 m takes ${secs(4)}.`,
				`Units can’t find the number in front. Measuring can: ${secs(1)} ÷ ${root1.toFixed(3)} s is about 6.3. Careful measurements give 6.28, which is 2π.`
			],
			callout: {
				kind: 'insight',
				text: 'The first lesson needed a fair test to find that the bob’s mass doesn’t matter. Units tell you the same thing with no experiment at all.'
			},
			changes: [
				'− recipe panel',
				'~ bob’s mass crossed out',
				'+ what the units tell you',
				'+ table: 1 m and 4 m'
			],
			metrics: { need: 's', gives: 's', ok: '✓' },
			scene: {
				entities: {
					...pendulum(true),
					work: panel(
						380,
						50,
						390,
						[
							'One swing = (a number) × √(length ÷ g)',
							'No kg anywhere: the mass can’t matter',
							'Length × 4 → √4 = 2 → time × 2',
							`Number: ${secs(1)} ÷ ${root1.toFixed(3)} s ≈ 6.3`
						],
						{ title: 'What the units tell you', size: 17 }
					),
					tbl: table(
						465,
						265,
						[
							['String', 'One swing'],
							['1 m', secs(1)],
							['4 m', secs(4)]
						],
						{ colW: [110, 110], rowH: 38, size: 17 }
					)
				}
			}
		},
		{
			short: 'Ocean waves',
			chapter: 'predict',
			title: 'How fast do longer waves travel?',
			body: [
				'In deep water, a wave’s speed depends only on gravity and its <b>wavelength</b>, the distance from one crest to the next. Only √(g × wavelength) gives m/s.',
				`Waves 10 m long travel at ${v10} m/s. How fast do waves 40 m long travel?`
			],
			revealBody: [
				`The wavelength is 4 times longer, so the speed is √4 = <b>2 times</b> faster: 2 × ${v10} m/s = ${v40} m/s. Nobody had to measure it.`
			],
			callout: {
				kind: 'insight',
				text: 'This is why the long waves from a faraway storm reach the beach first: longer waves travel faster.'
			},
			changes: [
				'− pendulum and table',
				'+ two waves, 10 m and 40 m',
				'+ unit working',
				`~ (after you answer) “?” → “${v40} m/s”`
			],
			metrics: { need: 'm/s', gives: 'm/s', ok: '✓' },
			interact: {
				kind: 'input',
				prompt: 'Waves 40 m long travel at about … m/s.',
				answer: Number(v40),
				tolerance: 0.1,
				hints: [
					{
						values: [15.8],
						text: 'That is 4 times faster. The speed goes with the square root of the wavelength.'
					},
					{
						values: [Number(v10)],
						text: 'That is the speed of the 10 m waves. Longer waves are faster.'
					}
				],
				otherHint: `4 times the wavelength gives √4 = 2 times the speed: 2 × ${v10} m/s.`
			},
			scene: { entities: waves(false) },
			live: ({ revealed }) => ({ scene: { entities: waves(revealed === true) } })
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Dimensions</b> are the kinds of quantity: length L, mass M and time T. Every unit is built from them.</li><li>Units multiply, divide and cancel like numbers: m/s × s = m.</li><li>Both sides of a formula must have the <b>same dimensions</b>, and you can only add like with like.</li><li>A failed check means the formula is wrong. A passed check means it could be right: plain numbers like 2π are invisible to it.</li><li>Units alone show a pendulum’s swing time is a number × √(length ÷ g), so the bob’s mass can’t matter.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: turn a table of readings into a graph, and draw the line that best fits them.'
			},
			changes: ['− waves', '+ recap card'],
			metrics: { need: 's', gives: 's', ok: '✓' },
			scene: {
				entities: {
					...kinds('column', null),
					rules: panel(
						290,
						100,
						480,
						[
							'Units cancel like numbers: m/s × s = m',
							'Both sides: same dimensions',
							'Add only like with like',
							'Fail = wrong; pass = could be right',
							'Swing time = number × √(length ÷ g)'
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
			question:
				'$v$ is a speed (m/s), $a$ an acceleration (m/s²), $s$ a distance (m) and $t$ a time (s). Which formula has the right units for a speed?',
			choices: [
				{ text: '$v = s \\times t$' },
				{ text: '$v = a \\div t$' },
				{ text: '$v = a \\times t$', correct: true },
				{ text: '$v = s \\times a$' }
			],
			explain: 'm/s² × s = m/s, which is a speed. The others give m·s, m/s³ and m²/s².'
		},
		{
			kind: 'choice',
			question: 'A formula passes the units check. What does that tell you?',
			choices: [
				{ text: 'It must be right' },
				{
					text: 'It could be right, but a plain number like 2 or π may still be missing',
					correct: true
				},
				{ text: 'It must be wrong' },
				{ text: 'Its numbers are all correct' }
			],
			explain:
				'Units can’t see plain numbers, so a passed check only means the formula could be right.'
		}
	]
};

export default lesson;
