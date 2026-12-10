import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/02-particles-everywhere.md
 * Drawing style from what-is-chemistry: water is blue (glass liquid and
 * particles), close-ups use a filled circle. Here particles are counters so
 * that the sugar particles (s0…s8) and water particles (w0…w74) keep their ids
 * and slide between "just added" and "after a while".
 *
 * Numbers (python3): 1 000 000 nm ÷ 0.31 nm = 3.23 million across 1 mm;
 * cubed 3.36 × 10¹⁹ per mm³; a 50 mm³ drop 1.68 × 10²¹ (by weighing:
 * 0.05 g ÷ 18.0 g × 6.02 × 10²³ = 1.67 × 10²¹). 50 mL water + 50 mL ethanol
 * makes about 96 mL.
 */

type Entities = Record<string, Entity>;

/** Seeded pseudo-random number in [0, 1). */
const rnd = (i: number, k: number) => {
	const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return s - Math.floor(s);
};
const jit = (i: number, k: number, a: number) => (rnd(i, k) * 2 - 1) * a;

const PURPLE = '#9b3fb5';
const SHARES = ['all', '1/10', '1/100', '1/1000', '1/10 000', '1/100 000'];
const COUNT = '1.7 × 10²¹';
const SIZE = 'about 0.3 nm';
const known = { share: '1/100 000', size: SIZE, count: COUNT };

// ── Step 1 ──────────────────────────────────────────────────────────────────
function sugarPuzzle(): Entities {
	return {
		cupA: glass('beaker', 230, 330, { w: 140, h: 160, fill: 0.6, liquid: 'blue' }),
		heap: polygon([200, 125, 260, 125, 230, 100], { tone: 'ink', fill: 0.9, width: 1.5 }),
		drop: segment(230, 132, 230, 158, { arrow: 'end', width: 2.5, tone: 'muted' }),
		heapL: text(230, 75, '1 spoon of sugar', { size: 17 }),
		stir: segment(330, 260, 450, 260, { arrow: 'end', width: 3, tone: 'accent', label: 'stir' }),
		cupB: glass('beaker', 570, 330, { w: 140, h: 160, fill: 0.6, liquid: 'blue' }),
		what: text(570, 120, '?', { size: 60, tone: 'unknown' }),
		cupL: text(570, 370, 'Sugar gone. Every sip sweet.', { size: 17 }),
		q: text(400, 418, 'Where did the sugar go?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: dilutions ───────────────────────────────────────────────────────
const DIL_X = [90, 210, 330, 450, 570, 690];

function dilutions(n: number) {
	const out: Entities = {
		head: text(400, 70, 'Each time: take 10 mL, add 90 mL of water', { size: 19 })
	};
	for (let i = 0; i <= n; i++) {
		out[`b${i}`] = glass('beaker', DIL_X[i]!, 300, {
			w: 90,
			h: 110,
			fill: 0.7,
			liquid: PURPLE,
			liquidAlpha: 0.85 * 0.62 ** i
		});
		out[`bl${i}`] = text(DIL_X[i]!, 340, SHARES[i]!, { size: 16 });
	}
	if (n < 5) out.more = text(DIL_X[n + 1]!, 260, '?', { size: 40, tone: 'unknown' });
	return {
		scene: { entities: out },
		metrics: { share: SHARES[n]!, size: '?', count: '?', moving: '?' }
	};
}

// ── Step 3: how small ───────────────────────────────────────────────────────
function howSmall(): Entities {
	const out: Entities = {
		ruler: segment(60, 260, 380, 260, { width: 3 }),
		t0: segment(60, 248, 60, 272, { width: 3 }),
		t1: segment(380, 248, 380, 272, { width: 3 }),
		rulerL: text(220, 292, '1 mm (magnified)', { size: 16 }),
		dots: text(300, 232, '…', { size: 26 }),
		across: text(220, 175, 'about 3.2 million across', { size: 17 }),
		drop: circle(150, 360, 26, { tone: 'blue', filled: true }),
		dropL: text(190, 360, 'one drop = 50 mm³', { size: 16, anchor: 'start' }),
		work: panel(
			420,
			80,
			350,
			[
				'One particle: about 0.31 nm wide',
				'1 mm = 1 000 000 nm',
				'1 000 000 ÷ 0.31 ≈ 3.2 million',
				'1 mm³: (3.2 million)³ ≈ $3.3 \\times 10^{19}$',
				'Drop: $50 \\times 3.3 \\times 10^{19} \\approx 1.7 \\times 10^{21}$'
			],
			{ title: 'Counting particles', size: 16, highlight: 4 }
		)
	};
	for (let i = 0; i < 9; i++) out[`p${i}`] = counter(75 + 26 * i, 245, { r: 13, tone: 'blue' });
	return out;
}

// ── Step 4: 50 + 50 ─────────────────────────────────────────────────────────
function mixing(revealed: boolean): Entities {
	const cyl = { w: 56, h: 220, ticks: 10 };
	const out: Entities = {
		water: glass('cylinder', 140, 340, {
			...cyl,
			fill: revealed ? 0 : 0.5,
			liquid: 'blue'
		}),
		waterL: text(140, 372, '50 mL water', { size: 17 }),
		alc: glass('cylinder', 290, 340, {
			...cyl,
			fill: revealed ? 0 : 0.5,
			liquid: 'muted'
		}),
		alcL: text(290, 372, '50 mL alcohol', { size: 17 }),
		mix: segment(360, 230, 470, 230, { arrow: 'end', width: 3, tone: 'accent', label: 'mix' }),
		both: glass('cylinder', 560, 340, { ...cyl, fill: revealed ? 0.96 : 0, liquid: 'blue' }),
		bothL: text(560, 372, revealed ? 'about 96 mL' : '? mL', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed)
		out.gaps = text(400, 412, 'Small particles slip into the gaps between bigger ones', {
			size: 17
		});
	return out;
}

// ── Step 5: Brownian motion ─────────────────────────────────────────────────
const PATH: [number, number][] = [
	[250, 230],
	[300, 175],
	[265, 285],
	[335, 305],
	[320, 205],
	[385, 160],
	[360, 260]
];

function brownian(t: number) {
	const k = Math.max(0, Math.min(6, Math.round(t)));
	const out: Entities = {
		view: circle(290, 225, 160, { tone: 'blue', dashed: false }),
		viewL: text(290, 412, 'seen under a microscope', { size: 16 })
	};
	for (let i = 0; i < 6; i++) {
		const [x1, y1] = PATH[i]!;
		const [x2, y2] = PATH[Math.min(i + 1, k)]!;
		out[`tr${i}`] =
			i < k
				? segment(x1, y1, x2, y2, { width: 1.5, tone: 'muted' })
				: segment(x1, y1, x1, y1, { width: 1.5, tone: 'muted', alpha: 0 });
	}
	const [sx, sy] = PATH[k]!;
	out.speck = counter(sx, sy, { r: 12, tone: 'accent' });
	out.r1 = text(610, 190, 'Each hop: the speck is hit', { size: 17, bold: false });
	out.r2 = text(610, 216, 'harder on one side than', { size: 17, bold: false });
	out.r3 = text(610, 242, 'the other by water particles', { size: 17, bold: false });
	out.clock = text(610, 300, `Time: ${k} s`, { size: 20, tone: 'accent' });
	return { scene: { entities: out }, metrics: { ...known, moving: 'yes, always' } };
}

// ── Step 6: the sugar spreads ───────────────────────────────────────────────
const COLS = 12;
const ROWS = 7;
const CELL = 33;
const X0 = 400 - ((COLS - 1) * CELL) / 2;
const Y_BOTTOM = 385;
const slot = (c: number, r: number, i: number): [number, number] => [
	X0 + c * CELL + (r % 2 ? 8 : -8) + jit(i, 1, 3),
	Y_BOTTOM - r * 30 + jit(i, 2, 3)
];
/** Slots (col, row) used by the sugar particles in each picture. */
const SUGAR_BLOCK: [number, number][] = [
	[0, 0],
	[1, 0],
	[2, 0],
	[0, 1],
	[1, 1],
	[2, 1],
	[0, 2],
	[1, 2],
	[2, 2]
];
const SUGAR_SPREAD: [number, number][] = [
	[2, 5],
	[5, 1],
	[9, 4],
	[11, 0],
	[1, 2],
	[7, 6],
	[4, 4],
	[8, 1],
	[10, 6]
];

function sugarSpread(spread: boolean) {
	const sugar = spread ? SUGAR_SPREAD : SUGAR_BLOCK;
	const taken = new Set(sugar.map(([c, r]) => `${c},${r}`));
	const out: Entities = {
		cup: glass('beaker', 400, 410, {
			w: 460,
			h: 300,
			fill: 0.95,
			liquid: 'blue',
			liquidAlpha: 0.12
		}),
		capt: text(400, 82, spread ? 'After a while' : 'Just added', { size: 20 })
	};
	let w = 0;
	for (let r = 0; r < ROWS; r++)
		for (let c = 0; c < COLS; c++) {
			if (taken.has(`${c},${r}`)) continue;
			const [x, y] = slot(c, r, r * COLS + c);
			out[`w${w++}`] = counter(x, y, { r: 13, tone: 'blue' });
		}
	sugar.forEach(([c, r], i) => {
		const [x, y] = slot(c, r, r * COLS + c);
		out[`s${i}`] = counter(x, y, { r: 13, tone: 'accent' });
	});
	return { scene: { entities: out }, metrics: { ...known, moving: 'yes, always' } };
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const out: Entities = {
		cup: glass('beaker', 140, 260, { w: 120, h: 130, fill: 0.7, liquid: PURPLE, liquidAlpha: 0.2 }),
		c1: text(140, 300, 'Tiny and many:', { size: 17 }),
		c1b: text(140, 324, 'shared 100 000 ways', { size: 16, bold: false }),
		both: glass('cylinder', 400, 260, { w: 50, h: 180, fill: 0.96, liquid: 'blue', ticks: 10 }),
		c2: text(400, 300, 'Spaces between:', { size: 17 }),
		c2b: text(400, 324, '50 + 50 ≈ 96 mL', { size: 16, bold: false }),
		c3: text(660, 300, 'Always moving:', { size: 17 }),
		c3b: text(660, 324, 'specks jiggle', { size: 16, bold: false }),
		drop: text(400, 395, 'A drop of water: about $1.7 \\times 10^{21}$ particles', { size: 20 })
	};
	const pts = PATH.map(([x, y]) => [x + 370, (y - 230) * 0.6 + 180] as const);
	for (let i = 0; i < 6; i++)
		out[`tr${i}`] = segment(pts[i]![0], pts[i]![1], pts[i + 1]![0], pts[i + 1]![1], {
			width: 1.5,
			tone: 'muted'
		});
	out.speck = counter(pts[6]![0], pts[6]![1], { r: 10, tone: 'accent' });
	return out;
}

const lesson: LessonInput = {
	id: 'particles-everywhere',
	title: 'Everything is made of tiny moving particles',
	summary:
		'Where does sugar go when it vanishes into water? Three simple experiments prove that everything is made of tiny particles that never stop moving.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-is-chemistry'],
	metrics: [
		{ key: 'share', label: 'Crystal in glass' },
		{ key: 'size', label: 'Particle width' },
		{ key: 'count', label: 'Particles in a drop' },
		{ key: 'moving', label: 'Moving?' }
	],
	goals: [
		{ text: 'Show that a crystal must be made of a huge number of tiny particles', step: 2 },
		{ text: 'Work out how many water particles are in one drop', step: 3 },
		{ text: 'Explain why 50 mL + 50 mL can make less than 100 mL', step: 4 },
		{ text: 'Use jiggling specks as evidence that particles never stop moving', step: 5 }
	],
	steps: [
		{
			short: 'Sweet everywhere',
			chapter: 'problem',
			title: 'Where does the sugar go?',
			body: [
				'Stir a spoonful of sugar into a glass of water. In a minute the sugar has gone. You can’t see a single grain.',
				'Yet every sip, from the top or the bottom, tastes sweet. So the sugar is still there, everywhere in the glass. <b>How can something be everywhere and invisible at once?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'In the last lesson you zoomed in on water and found tiny particles. This lesson shows the evidence that they are real.'
			},
			changes: [
				'+ a glass of water and a spoon of sugar',
				'+ the same glass after stirring',
				'+ the question'
			],
			metrics: { share: '?', size: '?', count: '?', moving: '?' },
			scene: { entities: sugarPuzzle() }
		},
		{
			short: 'Divide and divide',
			chapter: 'explore',
			title: 'One crystal, five dilutions, still purple',
			body: [
				'Dissolve one small crystal of <b>potassium permanganate</b> in 100 mL of water: it turns deep purple. Take 10 mL of it and add 90 mL of water. Drag the slider to repeat.',
				'Each glass holds one tenth of the crystal before it. After 5 times, the last glass holds 1/100 000 of the crystal, and it is still purple. So one crystal must be made of <b>a huge number of tiny particles</b>, enough to share out again and again.'
			],
			callout: {
				kind: 'tip',
				text: 'Safe to try with a teacher: potassium permanganate stains skin and clothes, so it is handled with gloves and a spatula, and nobody tastes it.'
			},
			changes: ['− sugar glasses', '+ a row of beakers', '+ slider: number of dilutions'],
			metrics: dilutions(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Dilutions', min: 0, max: 5, step: 1, value: 0 }]
			},
			scene: dilutions(0).scene,
			live: (v) => dilutions(Math.max(0, Math.min(5, Math.round(Number(v.n) || 0))))
		},
		{
			short: 'How small?',
			chapter: 'derive',
			title: 'About 1.7 × 10²¹ particles in a drop',
			body: [
				'Careful experiments show that one water particle takes up a space about 0.31 <b>nanometres</b> (nm) wide. A nanometre is one millionth of a millimetre.',
				'So across 1 mm, about 1 000 000 ÷ 0.31 ≈ 3.2 million particles sit side by side. A cube 1 mm on each side holds 3.2 million rows of 3.2 million, stacked 3.2 million high: about $3.3 \\times 10^{19}$ particles.',
				'A drop of water is about 50 mm³, so it holds about $1.7 \\times 10^{21}$ particles: 1 700 000 000 000 000 000 000.'
			],
			callout: {
				kind: 'insight',
				text: '$10^{21}$ is scientific notation (standard form): 1 followed by 21 zeros. Big numbers like this are why chemists love it.'
			},
			changes: ['− beakers', '+ a magnified 1 mm ruler with particles on it', '+ counting panel'],
			metrics: { ...known, moving: '?' },
			scene: { entities: howSmall() }
		},
		{
			short: '50 + 50',
			chapter: 'predict',
			title: '50 mL plus 50 mL makes…?',
			body: [
				'Pour 50 mL of water and 50 mL of alcohol (ethanol) into one measuring cylinder and mix. How much liquid do you get?'
			],
			revealBody: [
				'You get <b>about 96 mL</b>. No liquid is lost: weigh it and the mass is all still there. The particles of water and alcohol are different sizes, and when they mix, some fit into the <b>spaces between</b> the others.',
				'It is like pouring a cup of rice into a cup of rajma: you get less than two cups, because the rice slips into the gaps.'
			],
			callout: {
				kind: 'tip',
				text: 'Safe to try with a teacher: alcohol catches fire easily, so keep it far from any flame, and never drink it.'
			},
			changes: [
				'+ 50 mL of water and 50 mL of alcohol',
				'+ an empty cylinder for the mix',
				'~ (after you answer) the mix fills to about 96 mL'
			],
			metrics: { ...known, moving: '?' },
			predict: {
				question: '50 mL of water mixed with 50 mL of alcohol makes…',
				choices: [
					{
						text: 'exactly 100 mL',
						hint: 'Measure carefully and the mix comes up short. Think about what is between the particles.'
					},
					{
						text: 'more than 100 mL',
						hint: 'Mixing doesn’t make particles bigger or add new ones, so where would extra space come from?'
					},
					{ text: 'a little less: about 96 mL', correct: true },
					{
						text: '50 mL, because one dissolves into the other',
						hint: 'The alcohol particles don’t vanish: the mix still has the mass of both liquids, and smells strongly of alcohol.'
					}
				]
			},
			scene: { entities: mixing(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: mixing(true) } } : {})
		},
		{
			short: 'Jiggling specks',
			chapter: 'explore',
			title: 'Specks that never stop dancing',
			body: [
				'In 1827 the scientist Robert Brown looked at tiny grains from pollen, floating in water, under a microscope. They <b>jiggled about non-stop</b>, in random zigzags. Drag the slider to watch one.',
				'The grains are far too small to swim. They are pushed by the water particles around them, which are always moving. At any moment more particles hit one side than the other, so the speck lurches. This jiggling is called <b>Brownian motion</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The specks are not alive. Brown saw dust from rocks jiggle in exactly the same way. Nothing living is needed: moving particles do the pushing.'
			},
			changes: ['− cylinders', '+ a drop under a microscope with one speck', '+ slider: time'],
			metrics: brownian(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 6, step: 1, value: 0 }]
			},
			scene: brownian(0).scene,
			live: (v) => brownian(Number(v.t) || 0)
		},
		{
			short: 'Back to the sugar',
			chapter: 'insight',
			title: 'Sugar particles spread out between water particles',
			body: [
				'Now you can answer the sugar puzzle. A sugar grain is a crowd of sugar particles. In water, moving water particles knock them loose one by one.',
				'Because every particle keeps moving, the loose sugar particles <b>wander all through the water</b>. Soon there are sugar particles near every sip. The sugar is still there; its particles are far too small and too spread out to see.'
			],
			callout: {
				kind: 'insight',
				text: 'Three ideas explain all of this: particles are tiny, there are spaces between them, and they never stop moving. Together they are called the particle model.'
			},
			changes: [
				'− microscope view',
				'+ a glass full of water particles with one sugar grain',
				'+ switch: just added or after a while'
			],
			metrics: sugarSpread(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'when',
				label: 'When',
				value: 'added',
				options: [
					{ value: 'added', label: 'Just added' },
					{ value: 'later', label: 'After a while' }
				]
			},
			scene: sugarSpread(false).scene,
			live: (v) => sugarSpread(String(v.when) === 'later')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Everything is made of <b>particles</b> far too small to see, about 0.3 nm across.</li><li>One drop of water holds about $1.7 \\times 10^{21}$ particles, which is why one crystal can colour glass after glass.</li><li>There are <b>spaces between particles</b>: 50 mL of water and 50 mL of alcohol make only about 96 mL.</li><li>Particles <b>never stop moving</b>: they push specks about (Brownian motion) and spread dissolved sugar everywhere.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if all stuff is particles, why is ice hard, water runny and air invisible?'
			},
			changes: ['− the glass', '+ the three pieces of evidence side by side'],
			metrics: { ...known, moving: 'yes, always' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Under a microscope, tiny pollen grains in water jiggle about non-stop. Why?',
			choices: [
				{ text: 'The grains are alive and swimming' },
				{ text: 'The light from the microscope warms them' },
				{
					text: 'Moving water particles keep hitting them, more on one side than the other',
					correct: true
				},
				{ text: 'The grains are slowly dissolving' }
			],
			explain:
				'This is Brownian motion. The grains are pushed about by the water particles around them, which never stop moving.'
		},
		{
			kind: 'number',
			question:
				'One crystal is dissolved in 100 mL of water. You take 10 mL and add 90 mL of water, and repeat this 3 times in all. The last glass holds 1 part in how many of the crystal?',
			answer: 1000,
			explain:
				'Each dilution leaves one tenth as much: $10 \\times 10 \\times 10 = 1000$, so the last glass holds 1/1000 of the crystal.'
		}
	]
};

export default lesson;
