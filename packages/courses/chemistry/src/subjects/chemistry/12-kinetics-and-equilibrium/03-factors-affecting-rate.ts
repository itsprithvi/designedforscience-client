import type { Entity } from '@dfs/engine';
import { glass, particleBox } from '@dfs/kit-chem-2d';
import {
	axes,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/03-factors-affecting-rate.md
 * Surface area: a 2 cm cube has 6 × 4 = 24 cm²; cut into 8 cubes of 1 cm → 48 cm²;
 * into 64 cubes of 0.5 cm → 64 × 6 × 0.25 = 96 cm².
 * Temperature (Ea = 50 kJ/mol, R = 8.31): fraction ≥ Ea ∝ e^(−Ea/RT);
 * vs 20 °C: 30 °C × 1.97, 40 °C × 3.71, 50 °C × 6.73.
 * Mean speed ∝ √T: 30 °C +1.7 %, 40 °C +3.4 %, 50 °C +5.0 %.
 * Energy-distribution graph is drawn for a much smaller Ea (3 kT at 20 °C) so the tail shows.
 * Gas curves: 20 °C V = 60(1 − 0.5^(t/20)); hotter, twice as fast: V = 60(1 − 0.5^(t/10)).
 */

type Entities = Record<string, Entity>;

// ── step 1: four flasks ─────────────────────────────────────────────────────
const FLASKS: { x: number; l1: string; l2: string; tone: string; bubbles: number }[] = [
	{ x: 115, l1: 'chips, 20 °C', l2: '1 mol/dm³ acid', tone: 'blue', bubbles: 3 },
	{ x: 305, l1: 'powder, 20 °C', l2: '1 mol/dm³ acid', tone: 'blue', bubbles: 9 },
	{ x: 495, l1: 'chips, 20 °C', l2: '2 mol/dm³ acid', tone: 'blue', bubbles: 7 },
	{ x: 685, l1: 'chips, 40 °C', l2: '1 mol/dm³ acid', tone: 'blue', bubbles: 9 }
];

function fourFlasks(): Entities {
	const e: Entities = {};
	FLASKS.forEach((f, i) => {
		e[`fl${i}`] = glass('conical', f.x, 270, {
			w: 100,
			h: 120,
			fill: 0.4,
			liquid: f.tone,
			solid: i === 1 ? 0.04 : 0.08,
			solidColor: 'muted',
			bubbles: f.bubbles
		});
		e[`fa${i}`] = text(f.x, 300, f.l1, { size: 15 });
		e[`fb${i}`] = text(f.x, 325, f.l2, { size: 15, tone: 'muted' });
		e[`ft${i}`] = text(f.x, 120, i === 0 ? 'normal' : 'faster', {
			size: 16,
			tone: i === 0 ? 'ink' : 'result'
		});
	});
	e.q = text(400, 395, 'Three different changes, all faster. Why?', { size: 19, tone: 'unknown' });
	return e;
}

// ── step 2: concentration slider ────────────────────────────────────────────
function concentration(cRaw: number) {
	const c = cRaw <= 0.75 ? 0.5 : cRaw <= 1.5 ? 1 : 2;
	const n = c * 12;
	const rel = c === 0.5 ? '× 0.5' : c === 1 ? '× 1' : '× 2';
	return {
		scene: {
			entities: {
				box: particleBox(60, 70, 330, 260, {
					n,
					r: 9,
					tone: 'error',
					heat: 2,
					arrows: true,
					seed: 5,
					label: ''
				}),
				chip: rect(60, 330, 330, 30, { tone: 'muted', fill: 0.6 }),
				chipL: text(225, 345, 'marble surface', { size: 15 }),
				key: text(225, 395, 'red: acid particles', { size: 15, tone: 'muted' }),
				work: panel(
					430,
					80,
					345,
					[
						`acid: ${c} mol/dm³`,
						`${n} acid particles in the box`,
						`hits on the marble: ${rel}`,
						`rate: ${rel}`
					],
					{ title: 'Concentration', size: 17, lineH: 46, highlight: 3 }
				)
			}
		},
		metrics: { c: `${c} mol/dm³`, area: '—', T: '20 °C', rate: rel }
	};
}

// ── step 3: surface area ────────────────────────────────────────────────────
const CUTS: Record<string, { k: number; area: number; rel: string; side: string; count: number }> =
	{
		one: { k: 1, area: 24, rel: '× 1', side: '2', count: 1 },
		eight: { k: 2, area: 48, rel: '× 2', side: '1', count: 8 },
		many: { k: 4, area: 96, rel: '× 4', side: '0.5', count: 64 }
	};

function surface(which: string) {
	const key = CUTS[which] ? which : 'one';
	const cut = CUTS[key]!;
	const e: Entities = {};
	const size = 200;
	const gap = 10;
	const cell = (size - gap * (cut.k - 1)) / cut.k;
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 4; c++) {
			if (r >= cut.k || c >= cut.k) continue;
			const x = 90 + c * (cell + gap);
			const y = 90 + r * (cell + gap);
			e[`sq${r}${c}`] = rect(x, y, cell, cell, { tone: 'muted', fill: 0.45, width: 2 });
		}
	e.lbl = text(
		190,
		330,
		`front view: ${cut.count === 1 ? '1 cube' : `${cut.count} cubes (one layer shown)`}`,
		{
			size: 15,
			tone: 'muted'
		}
	);
	e.work = panel(
		420,
		70,
		355,
		[
			`${cut.count} ${cut.count === 1 ? 'cube' : 'cubes'}, side ${cut.side} cm`,
			`each face: ${cut.side} × ${cut.side} cm²`,
			`faces: ${cut.count} × 6 = ${cut.count * 6}`,
			`surface area: ${cut.area} cm²`,
			`same mass, rate ${cut.rel}`
		],
		{ title: 'Same 2 cm cube of marble, cut up', size: 17, lineH: 44, highlight: 3 }
	);
	return {
		scene: { entities: e },
		metrics: { c: '1 mol/dm³', area: `${cut.area} cm²`, T: '20 °C', rate: cut.rel }
	};
}

// ── steps 4–5: energy distribution ──────────────────────────────────────────
const D: Frame = { x: 80, y: 80, w: 380, h: 270, xmin: 0, xmax: 5, ymin: 0, ymax: 0.55 };
const EA = 3;
const dist = (tau: number) => (e: number) =>
	(2 / Math.sqrt(Math.PI)) * tau ** -1.5 * Math.sqrt(Math.max(0, e)) * Math.exp(-e / tau);
const TEMPS: Record<number, { ratio: string; speed: string }> = {
	20: { ratio: '× 1', speed: '+0 %' },
	30: { ratio: '× 1.97', speed: '+1.7 %' },
	40: { ratio: '× 3.71', speed: '+3.4 %' },
	50: { ratio: '× 6.73', speed: '+5.0 %' }
};

function distribution(TRaw: number, showWork: boolean, hideAnswer: boolean) {
	const T = Math.min(50, Math.max(20, Math.round(TRaw / 10) * 10));
	const tau = (T + 273) / 293;
	const f = dist(tau);
	const tail = sample(D, f, 30, EA, 5);
	const e: Entities = {
		ax: axes(D, {
			xstep: 20,
			ystep: 1,
			xlabel: 'collision energy',
			ylabel: 'number of collisions'
		}),
		tail: polygon([EA, 0, ...tail, 5, 0], { frame: D, tone: 'accent', fill: 0.45, width: 0 }),
		base: plot(D, sample(D, dist(1), 80), { tone: 'muted', width: 2, dashed: true }),
		cur: plot(D, sample(D, f, 80), { tone: 'blue', width: 3 }),
		ea: segment(80 + (EA / 5) * 380, 350, 80 + (EA / 5) * 380, 120, {
			width: 2.5,
			tone: 'accent',
			dashed: true
		}),
		eaL: text(80 + (EA / 5) * 380, 105, '$E_a$', { size: 16, tone: 'accent' }),
		k1: text(270, 420, 'dashed: 20 °C    blue: now    shaded: hard enough', {
			size: 15,
			tone: 'muted'
		})
	};
	const t = TEMPS[T]!;
	if (showWork)
		e.work = panel(
			490,
			70,
			285,
			[
				`temperature: ${T} °C`,
				`particle speed: ${t.speed}`,
				`hard-enough hits: ${hideAnswer ? '?' : t.ratio}`,
				'(for $E_a$ = 50 kJ/mol)'
			],
			{ title: 'Compared with 20 °C', size: 16, lineH: 44, highlight: hideAnswer ? -1 : 2 }
		);
	return {
		scene: { entities: e },
		metrics: {
			c: '1 mol/dm³',
			area: '—',
			T: `${T} °C`,
			rate: hideAnswer ? '?' : t.ratio
		}
	};
}

function predictTemp(revealed: boolean) {
	const r = distribution(30, true, !revealed);
	return r;
}

// ── step 6: faster, not more ────────────────────────────────────────────────
const G: Frame = { x: 90, y: 80, w: 330, h: 270, xmin: 0, xmax: 120, ymin: 0, ymax: 70 };

function notMore(): Entities {
	return {
		ax: axes(G, {
			xstep: 20,
			ystep: 10,
			xlabel: 'time (s)',
			ylabel: 'volume of $\\ce{CO2}$ (cm³)'
		}),
		cold: plot(
			G,
			sample(G, (t) => 60 * (1 - 0.5 ** (t / 20)), 60),
			{ tone: 'blue', width: 2.5 }
		),
		hot: plot(
			G,
			sample(G, (t) => 60 * (1 - 0.5 ** (t / 10)), 60),
			{ tone: 'error', width: 2.5 }
		),
		coldL: text(330, 270, '20 °C', { size: 16, tone: 'blue' }),
		hotL: text(165, 135, '30 °C', { size: 16, tone: 'error' }),
		n1: text(610, 130, 'Hotter: steeper at the start', { size: 17 }),
		n2: text(610, 175, 'Both end at 60 cm³', { size: 17 }),
		n3: text(610, 220, 'same marble, same gas', { size: 17, tone: 'result' })
	};
}

// ── step 7: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				work: panel(
					60,
					70,
					420,
					revealed
						? [
								'20 °C: 80 s',
								'30 °C: rate × 2, so $80 \\div 2 = 40$ s',
								'40 °C: rate × 2 again, so $40 \\div 2 = 20$ s',
								'answer: 20 s (rate × 4)'
							]
						: ['20 °C: 80 s', 'rate doubles every 10 °C', '40 °C: ? s'],
					{ title: 'Your turn', size: 17, lineH: 46, highlight: revealed ? 3 : -1 }
				),
				fl: glass('conical', 640, 330, {
					fill: 0.4,
					liquid: 'blue',
					solid: 0.08,
					solidColor: 'muted',
					bubbles: 6
				}),
				flL: text(640, 120, revealed ? '40 °C: 20 s' : '40 °C: ? s', {
					size: 18,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: { c: '1 mol/dm³', area: '—', T: '20 → 40 °C', rate: revealed ? '× 4' : '?' }
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		rules: panel(
			60,
			60,
			680,
			[
				'Concentration up (or gas pressure up): more collisions each second',
				'Smaller pieces: more surface, more collisions each second',
				'Temperature up: a bit more collisions, many more hard enough',
				'Rule of thumb: rate about doubles for every 10 °C',
				'Faster, not more: the amount of product stays the same'
			],
			{ title: 'Rules', size: 17, lineH: 52 }
		)
	};
}

const lesson: LessonInput = {
	id: 'factors-affecting-rate',
	title: 'Heat, crush, concentrate: speeding reactions up',
	summary:
		'Powder the marble, strengthen the acid or warm it up, and the fizzing speeds up. Use collision theory to see exactly why each one works, and why heat works best.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['collision-theory'],
	metrics: [
		{ key: 'c', label: 'Concentration' },
		{ key: 'area', label: 'Surface area' },
		{ key: 'T', label: 'Temperature' },
		{ key: 'rate', label: 'Rate' }
	],
	goals: [
		{ text: 'Explain why a higher concentration (or pressure) speeds a reaction up', step: 2 },
		{ text: 'Work out how cutting a solid up increases its surface area', step: 3 },
		{ text: 'Explain why a small rise in temperature has a big effect on rate', step: 5 },
		{ text: 'Use the rule of thumb that the rate about doubles for every 10 °C', step: 7 }
	],
	steps: [
		{
			short: 'Three changes',
			chapter: 'problem',
			title: 'Why do these all fizz faster?',
			body: [
				'Four flasks of marble and hydrochloric acid. The first is the normal mix. In the others you change <b>one thing</b>: powder instead of chips, acid twice as strong, or acid at 40 °C.',
				'All three fizz faster than the first. Three very different changes. Collision theory explains every one of them.'
			],
			callout: {
				kind: 'concept',
				text: 'Recall: a reaction needs collisions, with energy at least $E_a$, the right way round.'
			},
			changes: ['+ four flasks, one change in each', '+ the question'],
			metrics: { c: '?', area: '?', T: '?', rate: '?' },
			scene: { entities: fourFlasks() }
		},
		{
			short: 'Concentration',
			chapter: 'explore',
			title: 'More particles, more collisions',
			body: [
				'Concentration is how many particles are packed into each dm³. Drag the slider to change the acid’s concentration and watch the box.',
				'Twice the concentration puts <b>twice as many</b> acid particles next to the marble, so twice as many hit it each second. Each hit has the same chance of working, so the rate doubles.'
			],
			callout: {
				kind: 'tip',
				text: 'For gases, raising the pressure squeezes the same particles into less space. That raises the concentration, with the same effect.'
			},
			changes: ['− flasks', '+ box of acid particles above the marble', '+ slider: concentration'],
			metrics: concentration(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'c',
						label: 'Acid concentration (mol/dm³)',
						min: 0.5,
						max: 2,
						step: 0.5,
						value: 1,
						snaps: [0.5, 1, 2]
					}
				]
			},
			scene: concentration(1).scene,
			live: (v) => concentration(Number(v.c))
		},
		{
			short: 'Surface area',
			chapter: 'derive',
			title: 'Cut it up: more surface to hit',
			body: [
				'Acid can only hit the particles on the <b>outside</b> of a solid. Those inside are hidden. Cut the same marble into smaller pieces and switch between them.',
				'A 2 cm cube has 6 faces of 4 cm²: 24 cm². Cut it into 8 cubes of 1 cm: $8 \\times 6 = 48$ faces of 1 cm², so 48 cm². Cut again: 96 cm². Each cut <b>doubles</b> the surface, so it doubles the collisions.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why powders react so fast, and why a sugar cube dissolves slower than loose sugar.'
			},
			changes: ['− particle box', '+ the marble cut into cubes', '+ switch: how many pieces'],
			metrics: surface('one').metrics,
			interact: {
				kind: 'toggle',
				key: 'k',
				label: 'Pieces',
				value: 'one',
				options: [
					{ value: 'one', label: '1 cube' },
					{ value: 'eight', label: '8 cubes' },
					{ value: 'many', label: '64 cubes' }
				]
			},
			scene: surface('one').scene,
			live: (v) => surface(String(v.k))
		},
		{
			short: 'A little warmer',
			chapter: 'predict',
			title: 'Warm the acid by 10 °C',
			body: [
				'Warm the acid from 20 °C to 30 °C. On the absolute (kelvin) scale that is only 293 K to 303 K, so the particles move about <b>2 % faster</b>. How much faster is the reaction?'
			],
			revealBody: [
				'<b>About twice as fast.</b> The particles barely speed up, but the number of collisions with energy over $E_a$ almost doubles.',
				'The graph shows why. Its shaded tail is the hard-enough collisions. Warming the acid stretches the curve to the right, and the tail grows much more than the rest.'
			],
			changes: [
				'− cubes',
				'+ graph of collision energies at 20 °C and 30 °C',
				'~ (after you answer) the rate fills in'
			],
			metrics: predictTemp(false).metrics,
			predict: {
				question: 'From 20 °C to 30 °C, the rate goes up by about…',
				choices: [
					{
						text: '2 %, the same as the particle speed',
						hint: 'Faster particles do collide a little more often. But look at the shaded tail: the hard-enough collisions grow far more.'
					},
					{
						text: '10 %, the same as the 10 °C rise',
						hint: 'Rates don’t follow the °C numbers. What matters is how many collisions get over $E_a$.'
					},
					{ text: 'about double', correct: true }
				]
			},
			scene: predictTemp(false).scene,
			live: ({ revealed }) => predictTemp(revealed === true)
		},
		{
			short: 'Hotter collisions',
			chapter: 'explore',
			title: 'Heat makes more hits hard enough',
			body: [
				'This graph shows how many collisions have each energy. Most are gentle; a few are very hard. Only the shaded tail, beyond $E_a$, can react. Drag the temperature up.',
				'The curve flattens and stretches to the right. The particles speed up only a little, but the tail grows fast: from 20 °C to 50 °C the hard-enough hits go up almost <b>7 times</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The graph is drawn for a smaller $E_a$ so you can see the tail. For $E_a$ = 50 kJ/mol the real tail is far thinner, but it grows by the numbers in the card.'
			},
			changes: ['~ the card shows the rate', '+ slider: temperature'],
			metrics: distribution(20, true, false).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'T', label: 'Temperature (°C)', min: 20, max: 50, step: 10, value: 20 }]
			},
			scene: distribution(20, true, false).scene,
			live: (v) => distribution(Number(v.T), true, false)
		},
		{
			short: 'Faster, not more',
			chapter: 'insight',
			title: 'Heat makes it faster, not bigger',
			body: [
				'Here is the gas from 0.25 g of marble at 20 °C and at 30 °C. The hot curve is about twice as steep at the start.',
				'But both curves level off at the <b>same 60 cm³</b>. The amount of gas depends on how much marble there is. Temperature, concentration and surface area change only how <b>fast</b> you get there.'
			],
			callout: {
				kind: 'warn',
				text: 'Speeding a reaction up does not make more product. A faster reaction finishes sooner with the same amount.'
			},
			changes: ['− energy graph', '+ gas curves at 20 °C and 30 °C'],
			metrics: { c: '1 mol/dm³', area: '—', T: '20 °C vs 30 °C', rate: '× 2, same 60 cm³' },
			scene: { entities: notMore() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Twice as fast every 10 °C',
			body: [
				'Many reactions near room temperature roughly double their rate for every 10 °C rise. A reaction takes 80 s at 20 °C. About how long does it take at 40 °C?'
			],
			revealBody: [
				'From 20 °C to 40 °C is two 10 °C rises, so the rate doubles twice: × 4. The time is $80 \\div 4 = $ <b>20 s</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The rule of thumb is only rough. It depends on $E_a$: reactions with a higher $E_a$ speed up even more.'
			},
			changes: ['− gas curves', '+ working', '~ (after you answer) the working fills in'],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Time at 40 °C = … s',
				answer: 20,
				tolerance: 0.5,
				hints: [
					{ values: [40], text: 'That is 30 °C. From 30 °C to 40 °C the rate doubles again.' },
					{ values: [160, 320], text: 'Faster means a shorter time: divide, don’t multiply.' },
					{ values: [60], text: 'Doubling the rate halves the time each time: 80 → 40 → ?' }
				],
				otherHint: 'Count the 10 °C rises from 20 °C to 40 °C. Each one halves the time.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Concentration</b> (or pressure, for gases): more particles in the same space, more collisions each second.</li><li><b>Surface area</b>: smaller pieces expose more particles, so more collisions each second.</li><li><b>Temperature</b>: a few more collisions, and many more of them hard enough to beat $E_a$.</li><li>Rule of thumb: the rate roughly doubles for every 10 °C rise.</li><li>These change how fast, not how much product you get.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a catalyst speeds a reaction up without being used up. It lowers the hill itself.'
			},
			changes: ['− working', '+ rules'],
			metrics: {
				c: 'higher → faster',
				area: 'larger → faster',
				T: 'hotter → much faster',
				rate: '× 2 per 10 °C'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Using the rule of thumb, a reaction’s rate is 0.5 cm³/s at 20 °C. About what is its rate at 50 °C?',
			answer: 4,
			tolerance: 0.01,
			unit: 'cm³/s',
			explain:
				'30 °C hotter is three 10 °C rises, so the rate doubles three times: $0.5 \\times 2 \\times 2 \\times 2 = 4$ cm³/s.'
		},
		{
			kind: 'choice',
			question:
				'5 g of marble as one lump and 5 g as powder each react with plenty of the same acid. Compared with the lump, the powder…',
			choices: [
				{ text: 'reacts faster and makes more gas' },
				{ text: 'reacts faster and makes the same amount of gas', correct: true },
				{ text: 'reacts at the same rate but makes more gas' }
			],
			explain:
				'Powder has more surface for collisions, so it is faster; the same mass still makes the same amount of product.'
		},
		{
			kind: 'choice',
			question: 'Why does a more concentrated acid react faster?',
			choices: [
				{ text: 'Its particles move faster' },
				{ text: 'It lowers the activation energy' },
				{ text: 'More particles in the same space collide more often', correct: true }
			],
			explain:
				'Concentration raises the number of collisions each second; temperature is what makes particles faster.'
		}
	]
};

export default lesson;
