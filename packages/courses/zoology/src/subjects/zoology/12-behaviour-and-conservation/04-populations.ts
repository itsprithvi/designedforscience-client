import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { axes, circle, plot, rect, segment, table, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 12, `populations`.
 * Facts (NCERT Class 12, Organisms and Populations): N(t+1) = N(t) +
 * [(B + I) − (D + E)]; exponential growth dN/dt = rN, N(t) = N0·e^(rt);
 * logistic growth dN/dt = rN(K − N)/K; carrying capacity K; NCERT r values:
 * Norway rat 0.015, flour beetle 0.12, India's human population in 1981
 * 0.0205; age pyramids expanding / stable / declining. Mark–recapture
 * (Lincoln–Petersen) N ≈ M × C / R. All India Tiger Estimation
 * (NTCA–WII, "Status of Tigers 2022", released 2023): mean estimates
 * 1,411 (2006), 1,706 (2010), 2,226 (2014), 2,967 (2018), 3,682 (2022);
 * 2022 minimum 3,167 individual tigers photographed by camera traps.
 * The 2006 round left out some areas (e.g. the Sundarbans) and methods
 * improved over rounds. The growth curves are model curves (N0 = 10).
 * The camera trap, forest and age pyramids are drawn from generic shapes.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function tree(p: string, x: number, y: number, k = 1): Entities {
	return {
		[`${p}t`]: segment(x, y, x, y - 60 * k, { tone: 'accent', width: 6 * k }),
		[`${p}c`]: circle(x, y - 80 * k, 34 * k, { tone: 'result', filled: true })
	};
}

function cameraTrap(p: string, x: number, y: number): Entities {
	return {
		[`${p}p`]: segment(x, y, x, y - 70, { tone: 'accent', width: 5 }),
		[`${p}b`]: rect(x - 18, y - 92, 36, 30, { tone: 'ink', fill: 0.6, width: 2 }),
		[`${p}l`]: circle(x + (p === 'cr' ? -10 : 10), y - 77, 6, { tone: 'given', filled: true })
	};
}

// Step 1
function forest(): Entities {
	return {
		ground: segment(30, 370, 770, 370, { tone: 'result', width: 3 }),
		...tree('a', 90, 370),
		...tree('b', 690, 370, 1.1),
		...tree('c', 560, 370, 0.8),
		...cameraTrap('cl', 180, 370),
		...cameraTrap('cr', 620, 370),
		tg: animal(400, 320, 'tiger', { s: 0.8, alpha: 0.5 }),
		q: T(400, 200, '?', 40, { tone: 'unknown' }),
		t1: T(400, 60, 'Shy, striped, alone, active at night', 18),
		t2: T(400, 90, 'How many live in India?', 17, { bold: false })
	};
}

// Step 2: density
function density(): Entities {
	const out: Entities = {
		t: T(400, 55, '400 km² of forest, in four 100 km² squares', 18),
		k: T(600, 200, '12 tigers ÷ 4 squares', 18),
		k2: T(600, 240, '= 3 tigers per 100 km²', 18, { tone: 'accent' }),
		k3: T(600, 300, 'population density', 17, { tone: 'muted' })
	};
	[0, 1, 2, 3].forEach((i) => {
		out[`sq${i}`] = rect(80 + (i % 2) * 150, 100 + Math.floor(i / 2) * 150, 150, 150, {
			tone: 'result',
			fill: 0.08,
			width: 2
		});
	});
	[
		[110, 130],
		[190, 200],
		[140, 220],
		[260, 140],
		[330, 230],
		[300, 180],
		[120, 300],
		[200, 360],
		[160, 330],
		[280, 300],
		[340, 350],
		[250, 370]
	].forEach(([x, y], i) => {
		out[`d${i}`] = circle(x!, y!, 8, { tone: 'given', filled: true });
	});
	return out;
}

// Step 3: four ways N changes
function fourWays(): Entities {
	return {
		box: rect(310, 160, 180, 120, { tone: 'given', fill: 0.15, width: 2.5 }),
		n: T(400, 205, 'population', 17),
		n2: T(400, 238, 'N = 100', 18, { tone: 'given' }),
		b: arrow(120, 180, 300, 190, 'result', 3),
		bl: T(130, 160, 'births B = 20', 16, { tone: 'result', anchor: 'start' }),
		i: arrow(120, 260, 300, 250, 'result', 3),
		il: T(130, 285, 'immigration I = 5', 16, { tone: 'result', anchor: 'start' }),
		d: arrow(500, 190, 680, 180, 'error', 3),
		dl: T(670, 160, 'deaths D = 10', 16, { tone: 'error', anchor: 'end' }),
		e: arrow(500, 250, 680, 260, 'error', 3),
		el: T(670, 285, 'emigration E = 3', 16, { tone: 'error', anchor: 'end' }),
		f: T(400, 350, '$N_{t+1} = N_t + [(B + I) - (D + E)]$', 20),
		f2: T(400, 400, '$100 + [(20 + 5) - (10 + 3)] = 112$', 18, { tone: 'accent' })
	};
}

// Steps 4–5: growth curves
const G: Frame = { x: 110, y: 90, w: 480, h: 270, xmin: 0, xmax: 30, ymin: 0, ymax: 600 };
const expN = (r: number, t: number) => 10 * Math.exp(r * t);
const logN = (r: number, K: number, t: number) => K / (1 + ((K - 10) / 10) * Math.exp(-r * t));
function expPts(r: number): number[] {
	const out: number[] = [];
	for (let i = 0; i <= 120; i++) {
		const t = (30 * i) / 120;
		const n = expN(r, t);
		if (n > 600) break;
		out.push(R(t * 100) / 100, R(n));
	}
	return out;
}
function jCurve(r: number) {
	return {
		scene: {
			entities: {
				ax: axes(G, { xstep: 5, ystep: 100, xlabel: 'time (years)', ylabel: 'population N' }),
				j: plot(G, expPts(r), { tone: 'error', width: 3.5 }),
				jl: T(690, 120, 'J-shaped curve', 17, { tone: 'error' }),
				f: T(690, 180, '$\\dfrac{dN}{dt} = rN$', 20),
				rv: T(690, 250, `r = ${r.toFixed(2)} per year`, 17, { tone: 'accent' }),
				n: T(690, 290, 'start: 10 animals', 15, { bold: false }),
				n2: T(690, 340, 'unlimited food', 15, { bold: false, tone: 'muted' }),
				n3: T(690, 364, 'and space', 15, { bold: false, tone: 'muted' })
			}
		}
	};
}
function sCurve(): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 60; i++) {
		const t = (30 * i) / 60;
		pts.push(t, R(logN(0.3, 500, t)));
	}
	return {
		ax: axes(G, { xstep: 5, ystep: 100, xlabel: 'time (years)', ylabel: 'population N' }),
		j: plot(G, expPts(0.3), { tone: 'error', width: 2.5, dashed: true }),
		jl: T(690, 120, 'J: no limits', 16, { tone: 'error' }),
		s: plot(G, pts, { tone: 'result', width: 3.5 }),
		k: plot(G, [0, 500, 30, 500], { tone: 'given', width: 2, dashed: true }),
		kl: T(560, 112, 'K = 500', 16, { tone: 'given' }),
		sl: T(690, 170, 'S: levels off at K', 16, { tone: 'result' }),
		f: T(690, 240, '$\\dfrac{dN}{dt} = rN\\dfrac{K - N}{K}$', 20),
		n: T(690, 310, 'r = 0.30 per year', 15, { bold: false }),
		n2: T(690, 334, 'start: 10 animals', 15, { bold: false })
	};
}

// Step 6: what sets K
function limits(): Entities {
	return {
		t: table(
			90,
			100,
			[
				['As N nears K…', 'Effect'],
				['food per animal falls', 'fewer births, more deaths'],
				['territories fill up', 'young must emigrate'],
				['crowding', 'disease and parasites spread'],
				['prey gets scarce', 'predators breed less']
			],
			{ colW: [300, 320], rowH: 50, header: true, size: 16 }
		),
		k: T(400, 60, 'Carrying capacity: what the place can support', 18),
		k2: T(400, 400, 'The brake, (K − N)/K, is near 1 when N is small and 0 at N = K', 15, {
			bold: false
		})
	};
}

// Step 7: age pyramids
function pyramid(p: string, cx: number, widths: number[], name: string, tone: Tone): Entities {
	const out: Entities = {};
	widths.forEach((w, i) => {
		const y = 330 - i * 40;
		out[`${p}m${i}`] = rect(cx - w, y, w, 34, { tone, fill: 0.45, width: 1.2 });
		out[`${p}f${i}`] = rect(cx, y, w, 34, { tone, fill: 0.25, width: 1.2 });
	});
	out[`${p}n`] = T(cx, 395, name, 17, { tone });
	return out;
}
function pyramids(): Entities {
	return {
		...pyramid('a', 140, [100, 80, 58, 38, 18], 'expanding', 'result'),
		...pyramid('b', 400, [70, 68, 64, 56, 34], 'stable', 'given'),
		...pyramid('c', 660, [45, 58, 66, 64, 42], 'declining', 'error'),
		t: T(400, 60, 'Age pyramids: young at the bottom, old at the top', 18),
		l: T(400, 100, 'left half male, right half female', 15, { bold: false, tone: 'muted' })
	};
}

// Step 8: mark–recapture
function stripes(p: string, x: number, y: number, tone: Tone): Entities {
	return {
		[`${p}r`]: rect(x - 30, y - 20, 60, 40, { tone, fill: 0.15, width: 1.5 }),
		[`${p}a`]: segment(x - 14, y - 16, x - 8, y + 16, { tone: 'ink', width: 3 }),
		[`${p}b`]: segment(x + 2, y - 16, x - 2, y + 16, { tone: 'ink', width: 3 }),
		[`${p}c`]: segment(x + 14, y - 16, x + 18, y + 4, { tone: 'ink', width: 3 })
	};
}
function recapture(): Entities {
	return {
		...stripes('s1', 120, 150, 'given'),
		r1: T(170, 150, 'Round 1: 30 different tigers photographed (M)', 16, { anchor: 'start' }),
		...stripes('s2', 120, 230, 'given'),
		r2: T(170, 230, 'Round 2: 24 different tigers photographed (C)', 16, { anchor: 'start' }),
		...stripes('s3', 120, 310, 'accent'),
		r3: T(170, 310, '12 of the 24 were already seen in round 1 (R)', 16, { anchor: 'start' }),
		f: T(400, 390, '$N \\approx \\dfrac{M \\times C}{R} = \\dfrac{30 \\times 24}{12} = 60$', 20, {
			tone: 'accent'
		}),
		t: T(400, 70, 'Each tiger’s stripes are unique: a photo is a “mark”', 18)
	};
}

// Step 9: tiger estimates
function tigerBars(): Entities {
	const data: [string, number][] = [
		['2006', 1411],
		['2010', 1706],
		['2014', 2226],
		['2018', 2967],
		['2022', 3682]
	];
	const base = 360;
	const k = 250 / 4000;
	const out: Entities = {
		ax: segment(100, base, 700, base, { width: 2 }),
		t: T(400, 50, 'All India Tiger Estimation (mean estimates)', 18)
	};
	data.forEach(([y, v], i) => {
		const x = 130 + i * 115;
		out[`b${i}`] = rect(x, R(base - v * k), 80, R(v * k), {
			tone: i === 4 ? 'accent' : 'given',
			fill: 0.5,
			width: 1.5
		});
		out[`v${i}`] = T(x + 40, R(base - v * k - 18), v.toLocaleString('en-IN'), 16);
		out[`y${i}`] = T(x + 40, base + 22, y, 16);
	});
	out.min = T(400, 412, '2022: at least 3,167 tigers seen on camera; about 3,682 estimated', 15, {
		bold: false
	});
	return out;
}

function recapScene(): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 40; i++) {
		const t = (30 * i) / 40;
		pts.push(t, R(logN(0.3, 500, t)));
	}
	const S: Frame = { x: 70, y: 110, w: 280, h: 220, xmin: 0, xmax: 30, ymin: 0, ymax: 600 };
	return {
		ax: axes(S, { xstep: 10, ystep: 200, xlabel: 'time', ylabel: 'N' }),
		j: plot(S, expPts(0.3), { tone: 'error', width: 2.5, dashed: true }),
		s: plot(S, pts, { tone: 'result', width: 3 }),
		r1: T(420, 120, 'N changes by births, deaths,', 16, { anchor: 'start' }),
		r2: T(420, 145, 'immigration, emigration', 16, { anchor: 'start', bold: false }),
		r3: T(420, 195, 'J: dN/dt = rN (no limits)', 16, { anchor: 'start', tone: 'error' }),
		r4: T(420, 230, 'S: levels off at carrying capacity K', 16, {
			anchor: 'start',
			tone: 'result'
		}),
		r5: T(420, 280, 'Count shy animals by', 16, { anchor: 'start' }),
		r6: T(420, 305, 'mark–recapture: N ≈ M × C / R', 16, { anchor: 'start', bold: false }),
		r7: T(420, 355, 'Tigers 2022: about 3,682', 16, { anchor: 'start', tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'populations',
	title: 'Populations: growth, limits and counting tigers',
	summary:
		'How do you count tigers you almost never see? Populations grow by births and arrivals, shrink by deaths and departures, and level off at what the land can support.',
	level: 'advanced',
	minutes: 11,
	version: 1,
	requires: ['animal-behaviour'],
	metrics: [],
	goals: [
		{ text: 'Use births, deaths, immigration and emigration to update a population', step: 3 },
		{
			text: 'Tell exponential (J) from logistic (S) growth and explain carrying capacity',
			step: 6
		},
		{ text: 'Estimate a population by mark–recapture, as India does for tigers', step: 8 }
	],
	steps: [
		{
			short: 'Counting tigers',
			chapter: 'problem',
			title: 'How do you count an animal you almost never see?',
			body: [
				'Tigers live alone, keep to thick forest and move mostly at night. Many people spend years in tiger country and never see one.',
				'Yet India publishes a tiger count every four years, and the world watches the number. <b>How can anyone count them?</b> First we need a few ideas about what a population is and how it changes.'
			],
			changes: ['+ a forest with two camera traps and a faint tiger', '+ a “?”'],
			scene: { entities: forest() }
		},
		{
			short: 'Density',
			chapter: 'explore',
			title: 'A population, and how crowded it is',
			body: [
				'A <b>population</b> is all the individuals of one species living in one area at one time: the tigers of the Sundarbans, the chital of Kanha.',
				'Total numbers alone can mislead, because areas differ in size. So biologists also give <b>population density</b>: the number per unit area. Twelve tigers in 400 km² is 3 per 100 km².'
			],
			changes: ['− the forest', '+ four 100 km² squares with 12 tigers marked'],
			scene: { entities: density() }
		},
		{
			short: 'In and out',
			chapter: 'derive',
			title: 'Four things change a population',
			body: [
				'Two add animals: <b>births</b> (natality) and <b>immigration</b> (animals arriving from elsewhere). Two remove them: <b>deaths</b> (mortality) and <b>emigration</b> (animals leaving).',
				'So next year’s number is this year’s, plus what came in, minus what went out. With 100 animals, 20 births, 5 arrivals, 10 deaths and 3 departures, the population becomes 112.'
			],
			changes: [
				'− the squares',
				'+ a population box with four arrows',
				'+ the equation and a worked example'
			],
			scene: { entities: fourWays() }
		},
		{
			short: 'J curve',
			chapter: 'derive',
			title: 'With no limits: exponential growth',
			body: [
				'Drag the slider. If food and space never run out, each animal adds young at a steady rate, so the more there are, the faster the total grows. The rate of growth is <b>r × N</b>, where <b>r</b> is the intrinsic rate of natural increase.',
				'The curve shoots upward in a <b>J shape</b>. NCERT gives r as 0.015 for the Norway rat and 0.12 for the flour beetle, and 0.0205 for India’s human population in 1981.'
			],
			changes: ['− the box', '+ graph: N against time from 10 animals', '+ slider: r'],
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'r',
						label: 'Growth rate r (per year)',
						min: 0.1,
						max: 0.4,
						step: 0.05,
						value: 0.2
					}
				]
			},
			scene: jCurve(0.2).scene,
			live: (v) => jCurve(Number(v.r) || 0.2)
		},
		{
			short: 'S curve',
			chapter: 'derive',
			title: 'With limits: logistic growth',
			body: [
				'Real places run short of food, space and shelter. As the population grows, each animal gets less, births fall and deaths rise, and growth slows until it stops.',
				'The number where it levels off is the <b>carrying capacity, K</b>. NCERT’s equation multiplies rN by a brake, (K − N)/K. The curve is S-shaped: <b>logistic growth</b>.'
			],
			changes: ['~ the J curve dims', '+ the S curve and a dashed line at K = 500'],
			scene: { entities: sCurve() }
		},
		{
			short: 'Carrying capacity',
			chapter: 'insight',
			title: 'What sets the limit',
			body: [
				'Carrying capacity is not a fixed wall. It depends on food, water, space, shelter, disease and predators, and it changes with seasons and years.',
				'For tigers, the limit is mostly <b>prey and space</b>: each tiger needs enough deer and wild pigs in its territory. When a reserve is full, young tigers must leave to find a territory, often into farmland.'
			],
			callout: {
				kind: 'warn',
				text: 'Wild populations rarely sit smoothly at K. Many overshoot and swing above and below it. The S curve is a model.'
			},
			changes: ['− the graph', '+ table: what happens as N nears K'],
			scene: { entities: limits() }
		},
		{
			short: 'Age pyramids',
			chapter: 'explore',
			title: 'Ages tell where a population is heading',
			body: [
				'Stack the population by age, young at the bottom. A wide base, many young, means it is <b>expanding</b>. Similar bars all the way up mean it is <b>stable</b>. A narrow base, fewer young than adults, means it is <b>declining</b>.',
				'The same shapes are used for human populations, to plan schools, jobs and care for the elderly.'
			],
			changes: ['− the table', '+ three age pyramids'],
			scene: { entities: pyramids() }
		},
		{
			short: 'Mark–recapture',
			chapter: 'technique',
			title: 'Counting by catching twice',
			body: [
				'You cannot see every tiger, but you can sample. Mark some animals, release them, and later take a second sample. The share of marked animals in the second sample estimates their share in the whole population. This is <b>mark–recapture</b>.',
				'Tigers need no tags: each has its own <b>stripe pattern</b>. Camera traps photograph both flanks as they pass, and a computer matches stripes, so every photo is a “mark” or a “recapture”.'
			],
			changes: ['− the pyramids', '+ two rounds of camera-trap photos and the estimate'],
			scene: { entities: recapture() }
		},
		{
			short: 'India’s tigers',
			chapter: 'prove',
			title: 'What the count says',
			body: [
				'The 2022 All India Tiger Estimation used camera traps at many thousands of sites. It photographed <b>3,167</b> different tigers, a firm minimum. Adding the areas between cameras gave a mean estimate of about <b>3,682</b>.',
				'The estimate has risen every round since 2006. Part of that is real recovery; part is better methods and more area surveyed (the 2006 round left out some forests, such as the Sundarbans).'
			],
			changes: ['− the photos', '+ bars: estimates from 2006 to 2022'],
			scene: { entities: tigerBars() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>population</b> is one species in one area; <b>density</b> is number per unit area.</li><li>It changes by births, immigration, deaths and emigration: $N_{t+1} = N_t + [(B + I) - (D + E)]$.</li><li>No limits: <b>exponential</b> growth, $dN/dt = rN$, a J curve. With limits: <b>logistic</b> growth, $dN/dt = rN(K - N)/K$, an S curve that levels at the <b>carrying capacity K</b>.</li><li><b>Age pyramids</b> show expanding, stable or declining populations.</li><li><b>Mark–recapture</b>: $N \\approx M \\times C / R$; tiger stripes make camera photos into marks. 2022: at least 3,167, about 3,682 tigers.</li></ul>',
				'When the next tiger count makes the news, ask: is that the minimum seen, or the estimate?'
			],
			callout: {
				kind: 'next',
				text: 'Next: why a crow raises a koel’s chick, and the other ways species help and harm each other.'
			},
			changes: ['− the bars', '+ the J and S curves with the key ideas'],
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A lake has 200 frogs. In a year 60 are born, 10 arrive from a nearby pond, 40 die and 30 leave. How many frogs are there now?',
			answer: 200,
			tolerance: 0,
			explain: '200 + (60 + 10) − (40 + 30) = 200: gains and losses balance.'
		},
		{
			kind: 'number',
			question:
				'Camera traps photograph 40 different leopards in round 1 and 30 in round 2; 10 of the round-2 leopards were seen in round 1. Estimate the population.',
			answer: 120,
			tolerance: 0,
			explain: 'N ≈ M × C / R = 40 × 30 / 10 = 120.'
		},
		{
			kind: 'choice',
			question: 'In logistic growth, what happens to the growth rate as N gets close to K?',
			choices: [
				{ text: 'It keeps rising, as in a J curve' },
				{ text: 'It slows towards zero', correct: true },
				{ text: 'It becomes negative at once' },
				{ text: 'It stays the same' }
			],
			explain: 'The brake (K − N)/K shrinks to zero as N approaches K, so growth stops.'
		},
		{
			kind: 'choice',
			question:
				'A country’s age pyramid has fewer children than young adults. What does it suggest?',
			choices: [
				{ text: 'The population is expanding fast' },
				{ text: 'The population is likely to shrink in future', correct: true },
				{ text: 'The population is at carrying capacity' },
				{ text: 'Nothing: age structure says nothing about the future' }
			],
			explain: 'A narrow base is the declining shape: fewer young will become parents later.'
		}
	]
};

export default lesson;
