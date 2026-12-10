import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-relativity-and-cosmos/09-big-bang.md
 * No physics kit yet: galaxies are `counter`s (grid as in expanding-universe)
 * or sampled ellipse `polygon`s; the shrinking patch is a `rect`; electrons,
 * protons and atoms are `counter`s; light is an open `polygon` (zigzag or
 * wavy) with an arrow `segment`. Persistent ids: g0–g14 (galaxies), patch,
 * spec* (the glow's spectrum).
 *
 * H0 = 70 km/s per Mpc, 1 Mpc = 3.086e19 km, 1 year = 3.156e7 s:
 * 1/H0 = 4.41e17 s = 14.0 billion years (13.8 measured). Wien b = 2.9e-3 m K:
 * 2.7 K → 1.07 mm; 3000 K → 967 nm; 3000 / 2.7 ≈ 1100. Temperature ∝ 1/size.
 * The spectrum is Planck's law (hc/k = 14.388 mm K) scaled to peak height 1.
 */

type Entities = Record<string, Entity>;

const T0 = 2.7; // K, the glow today
const HCK = 14.388; // mm K

// ── The grid of galaxies ────────────────────────────────────────────────────
const GAP = 60;
const GRID: [number, number][] = [];
for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) GRID.push([i, j]);

/** Galaxies around (cx, cy), every gap scaled by a, with outward arrows if asked. */
function galaxies(cx: number, cy: number, a: number, arrows: boolean): Entities {
	const e: Entities = {};
	GRID.forEach(([i, j], k) => {
		const x = cx + GAP * a * i;
		const y = cy + GAP * a * j;
		e[`g${k}`] = counter(x, y, { r: 7, tone: 'accent' });
		const len = Math.hypot(i, j) * GAP * 0.5;
		if (arrows && len > 0) {
			const ux = (GAP * i) / (2 * len);
			const uy = (GAP * j) / (2 * len);
			e[`a${k}`] = segment(x + 10 * ux, y + 10 * uy, x + (len + 6) * ux, y + (len + 6) * uy, {
				arrow: 'end',
				width: 2,
				tone: 'blue'
			});
		}
	});
	return e;
}

function backwards(stage: 'ask' | 'given' | 'reveal'): Entities {
	const e: Entities = {
		top: text(240, 60, 'every gap is growing', { size: 18 }),
		...galaxies(240, 240, 1, true),
		q1: text(610, 120, 'Run the film backwards:', { size: 20 }),
		q2: text(610, 150, 'when were they together?', { size: 20 }),
		q4: text(610, 290, 'and what was it like?', { size: 20, tone: 'unknown' })
	};
	if (stage !== 'ask')
		e.us = text(240, 400, 'the galaxy: 143 Mpc away, moving at 10,000 km/s', { size: 16 });
	e.q3 =
		stage === 'reveal'
			? text(610, 220, '14 billion years ago', { size: 26, tone: 'result' })
			: text(610, 220, '? years ago', { size: 34, tone: 'unknown' });
	return e;
}

// ── Galaxy shape (as in expanding-universe) ─────────────────────────────────
function galaxy(id: string, cx: number, cy: number, tone: Tone): Entities {
	const pts: number[] = [];
	for (let i = 0; i < 36; i++) {
		const t = (i / 36) * 2 * Math.PI;
		pts.push(cx + 40 * Math.cos(t), cy + 14 * Math.sin(t));
	}
	return {
		[id]: polygon(pts, { tone, fill: 0.35, width: 2 }),
		[`${id}C`]: counter(cx, cy, { r: 7, tone: 'given' })
	};
}

function ageWorking(): Entities {
	return {
		...galaxy('mw', 90, 200, 'blue'),
		mwL: text(90, 165, 'Milky Way', { size: 15, tone: 'blue' }),
		...galaxy('gal', 430, 200, 'accent'),
		galL: text(430, 232, 'the galaxy', { size: 15 }),
		go: segment(430, 160, 480, 160, { arrow: 'end', width: 3, tone: 'blue' }),
		goL: text(425, 132, '$v = 10\\,000$ km/s', { size: 15, tone: 'blue' }),
		dA: segment(135, 265, 385, 265, { arrow: 'both', width: 2 }),
		dL: text(260, 288, '$d = 143$ Mpc', { size: 16 }),
		note: text(260, 360, '$v = H_0 d$, so $\\frac{d}{v}$ is the same for every galaxy', {
			size: 16,
			tone: 'muted'
		}),
		work: panel(
			500,
			60,
			275,
			[
				'$t = \\frac{d}{v} = \\frac{d}{H_0 d} = \\frac{1}{H_0}$',
				'1 Mpc $= 3.09 \\times 10^{19}$ km',
				'$t = \\frac{3.09 \\times 10^{19}\\ \\text{km}}{70\\ \\text{km/s}}$',
				'$= 4.4 \\times 10^{17}$ s',
				'$\\approx 14$ billion years'
			],
			{ title: 'How long ago?', size: 16 }
		)
	};
}

// ── Step 4: going back in time ──────────────────────────────────────────────
interface Back {
	a: number;
	n: string; // "100" in "1/100"
	title: string;
	lines: string[];
	res: string[];
	size: string;
	temp: string;
	age: string;
}
const BACK: Record<string, Back> = {
	today: {
		a: 1,
		n: '1',
		title: 'Today',
		lines: ['every gap: as it is now', 'the glow peaks at 1.07 mm', 'glow: 2.7 K'],
		res: ['2.7 K: very cold'],
		size: 'today',
		temp: '2.7 K',
		age: '14 billion years'
	},
	half: {
		a: 0.5,
		n: '2',
		title: 'Half today’s size',
		lines: [
			'every gap: 1/2 as long',
			'light’s wavelengths: 1/2 as long',
			'glow: $2 \\times 2.7 = 5.4$ K'
		],
		res: ['5.4 K: still very cold'],
		size: '1/2',
		temp: '5.4 K',
		age: 'about 6 billion years'
	},
	h100: {
		a: 0.01,
		n: '100',
		title: '1/100 of today’s size',
		lines: [
			'every gap: 1/100 as long',
			'light’s wavelengths: 1/100 as long',
			'glow: $100 \\times 2.7 = 270$ K'
		],
		res: ['270 K: about −3 °C,', 'freezing'],
		size: '1/100',
		temp: '270 K',
		age: 'about 17 million years'
	},
	h1100: {
		a: 1 / 1100,
		n: '1100',
		title: '1/1100 of today’s size',
		lines: [
			'every gap: 1/1100 as long',
			'light’s wavelengths: 1/1100 as long',
			'glow: $1100 \\times 2.7 \\approx 3000$ K'
		],
		res: ['about 3000 K: glowing', 'like a bulb filament'],
		size: '1/1100',
		temp: 'about 3000 K',
		age: '380,000 years'
	}
};

function goingBack(key: string) {
	const b = BACK[key] ?? BACK.today!;
	const CX = 220;
	const CY = 240;
	const side = 320 * b.a;
	const e: Entities = {
		top: text(CX, 50, 'a patch of the universe', { size: 16, tone: 'muted' }),
		out: rect(CX - 160, CY - 160, 320, 320, { tone: 'muted', dashed: true, width: 1.5 }),
		outL: text(CX, 418, 'dashed: today’s size', { size: 14, tone: 'muted' })
	};
	if (b.a >= 0.5) {
		e.patch = rect(CX - side / 2, CY - side / 2, side, side, {
			tone: 'accent',
			fill: 0.08,
			width: 2
		});
		Object.assign(e, galaxies(CX, CY, b.a, false));
	} else {
		const hot = b.a < 0.005;
		if (hot) e.glow = circle(CX, CY, 16, { tone: 'accent', filled: true });
		e.dot = counter(CX, CY, { r: 5, tone: hot ? 'accent' : 'muted' });
		e.dotL = text(CX, CY - 40, 'this whole patch', { size: 15 });
		e.gas = text(CX, CY + 50, 'no stars or galaxies yet:', { size: 15, tone: 'muted' });
		e.gas2 = text(CX, CY + 75, 'hot gas', { size: 15, tone: 'muted' });
	}
	e.info = panel(440, 70, 335, b.lines, { title: b.title, size: 16 });
	e.res1 = text(607, 255, b.res[0]!, { size: 17, tone: 'result' });
	if (b.res[1]) e.res2 = text(607, 285, b.res[1], { size: 17, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: { age: b.age, size: b.size, temp: b.temp }
	};
}

// ── Step 5: the fog clears ──────────────────────────────────────────────────
const ELECTRONS: [number, number][] = [
	[140, 170],
	[100, 265],
	[230, 195],
	[205, 125],
	[300, 250]
];
const PROTONS: [number, number][] = [
	[80, 105],
	[175, 300],
	[285, 105],
	[345, 295],
	[262, 158]
];
const ATOMS: [number, number][] = [
	[480, 120],
	[590, 130],
	[700, 115],
	[520, 280],
	[640, 290],
	[730, 262],
	[580, 245]
];

function fog(): Entities {
	const e: Entities = {
		boxL: rect(40, 80, 330, 240, { tone: 'muted', fill: 0.12, width: 2 }),
		boxR: rect(430, 80, 330, 240, { tone: 'muted', width: 2 }),
		tL: text(205, 58, 'hotter than 3000 K: a fog', { size: 16 }),
		tR: text(595, 58, 'cooler than 3000 K: clear', { size: 16 })
	};
	const path = [55, 130];
	ELECTRONS.forEach(([x, y], i) => {
		e[`e${i}`] = counter(x, y, { r: 4, tone: 'blue' });
		path.push(x, y);
	});
	PROTONS.forEach(([x, y], i) => {
		e[`p${i}`] = counter(x, y, { r: 6, tone: 'error' });
	});
	e.zig = polygon(path, { open: true, tone: 'given', width: 2.5 });
	e.zigH = segment(300, 250, 352, 165, { arrow: 'end', width: 2.5, tone: 'given' });
	ATOMS.forEach(([x, y], i) => {
		e[`ap${i}`] = counter(x, y, { r: 6, tone: 'error' });
		e[`ae${i}`] = counter(x + 13, y - 9, { r: 4, tone: 'blue' });
	});
	e.ray = segment(450, 200, 742, 200, { arrow: 'end', width: 2.5, tone: 'given' });
	e.cL = text(205, 345, 'electrons bounce light around', { size: 15 });
	e.cR = text(595, 345, 'atoms let light through', { size: 15 });
	e.when = text(400, 395, 'about 380,000 years after the start', { size: 18, tone: 'result' });
	return e;
}

// ── Steps 6 and 8: the glow's spectrum ──────────────────────────────────────
const planck = (mm: number, T: number) => 1 / (mm ** 5 * (Math.exp(HCK / (mm * T)) - 1));
const PEAK = 2.898 / T0; // mm, 1.073
const TOP = planck(PEAK, T0);
const glowAt = (mm: number) => planck(Math.max(mm, 0.05), T0) / TOP;
const MEASURED = [0.5, 0.75, 1.5, 2, 3, 4];

function spectrum(F: Frame, big: boolean): Entities {
	const e: Entities = {
		specAx: axes(F, {
			xstep: 1,
			ystep: big ? 0.25 : 0.5,
			xlabel: 'wavelength (mm)',
			ylabel: big ? 'brightness (scaled)' : '',
			grid: false
		}),
		specCurve: plot(F, sample(F, glowAt, 160, 0.15, 5), { tone: 'error', width: 3 }),
		specLine: segment(sx(F, PEAK), sy(F, 1), sx(F, PEAK), sy(F, 0), {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		}),
		specPt: point(F, PEAK, 1, { tone: 'error' }),
		specLab: text(sx(F, PEAK) + 12, sy(F, 1) - 20, '1.07 mm', {
			size: 15,
			tone: 'error',
			anchor: 'start'
		})
	};
	if (big) {
		MEASURED.forEach((mm, i) => {
			e[`m${i}`] = point(F, mm, glowAt(mm), { tone: 'ink', r: 4 });
		});
		e.mL = text(sx(F, 3.3), 165, 'dots: satellite measurements', { size: 14, tone: 'muted' });
		e.mw = text(sx(F, 3.3), 190, 'all of it microwaves', { size: 14, tone: 'muted' });
	}
	return e;
}
const SF: Frame = { x: 90, y: 70, w: 390, h: 280, xmin: 0, xmax: 5, ymin: 0, ymax: 1.25 };
const SS: Frame = { x: 70, y: 100, w: 250, h: 220, xmin: 0, xmax: 5, ymin: 0, ymax: 1.25 };

// ── Step 7: from every direction ────────────────────────────────────────────
const EX = 300;
const EY = 230;

function wavyIn(id: string, ang: number): Entities {
	const ux = -Math.cos(ang);
	const uy = -Math.sin(ang);
	const x1 = EX - 150 * ux;
	const y1 = EY - 150 * uy;
	const body = 82;
	const pts: number[] = [];
	for (let i = 0; i <= 20; i++) {
		const t = (body * i) / 20;
		const w = 5 * Math.sin((t / 19) * 2 * Math.PI);
		pts.push(x1 + ux * t - uy * w, y1 + uy * t + ux * w);
	}
	return {
		[id]: polygon(pts, { open: true, tone: 'error', width: 2 }),
		[`${id}H`]: segment(x1 + ux * body, y1 + uy * body, x1 + ux * 98, y1 + uy * 98, {
			arrow: 'end',
			width: 2,
			tone: 'error'
		})
	};
}

function sky(revealed: boolean): Entities {
	const e: Entities = {
		skyL: text(EX, 45, 'the sky in every direction', { size: 16, tone: 'muted' }),
		ring: circle(EX, EY, 160, { tone: 'muted', dashed: true }),
		earth: circle(EX, EY, 20, { tone: 'blue', filled: true }),
		youL: text(EX, EY + 34, 'you', { size: 15 })
	};
	if (revealed) {
		for (let k = 0; k < 12; k++) Object.assign(e, wavyIn(`w${k}`, (k * Math.PI) / 6 + 0.26));
		e.a1 = text(625, 200, 'every direction: 2.7 K', { size: 20, tone: 'result' });
		e.a2 = text(625, 235, 'the same to 1 part in 100,000', { size: 17, tone: 'result' });
	} else {
		e.a1 = text(625, 200, 'Where does the', { size: 20, tone: 'unknown' });
		e.a2 = text(625, 235, 'glow come from?', { size: 20, tone: 'unknown' });
	}
	return e;
}

const M_NOW = { age: '14 billion years', size: 'today', temp: '2.7 K' };

const lesson: LessonInput = {
	id: 'big-bang',
	title: 'The Big Bang and the cosmic background',
	summary:
		'Run the expanding universe backwards and everything was once squeezed together, unimaginably hot. That fire still glows faintly in every direction, and you can work out its temperature.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['expanding-universe', 'thermal-radiation'],
	metrics: [
		{ key: 'age', label: 'Age' },
		{ key: 'size', label: 'Size' },
		{ key: 'temp', label: 'Glow at' }
	],
	goals: [
		{ text: 'Predict how long ago the galaxies were all together', step: 2 },
		{
			text: 'Show that the age of the universe is about $\\frac{1}{H_0}$, about 14 billion years',
			step: 3
		},
		{ text: 'See that a smaller universe was a hotter one', step: 4 },
		{ text: 'Explain why the universe became see-through at about 3000 K', step: 5 },
		{ text: 'Use Wien’s law to explain why that glow is now microwaves at 2.7 K', step: 6 },
		{ text: 'Explain why the background glow comes from every direction, with no centre', step: 7 }
	],
	steps: [
		{
			short: 'Run it backwards',
			chapter: 'problem',
			title: 'When were the galaxies together?',
			body: [
				'Far galaxies are all moving apart, and the gaps between them grow. Now run the film <b>backwards</b>. The gaps shrink, and the galaxies crowd closer and closer together.',
				'There must have been a time when everything was squeezed together. <b>How long ago was that, and what was it like?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'From the last lesson: Hubble’s law says far galaxies move away at $v = H_0 d$, with $H_0 \\approx 70$ km/s per megaparsec (Mpc). One Mpc is about 3.26 million light-years.'
			},
			changes: ['+ a grid of galaxies moving apart', '+ the question'],
			metrics: { age: '?', size: 'today', temp: '?' },
			scene: { entities: backwards('ask') }
		},
		{
			short: 'How long ago?',
			chapter: 'predict',
			title: 'How long ago were they together?',
			body: [
				'Take the galaxy from the last lesson: <b>143 Mpc</b> away (about 470 million light-years), moving away at <b>10,000 km/s</b>. If it has always moved at that speed, how long ago was it right next to us?'
			],
			revealBody: [
				'About <b>14 billion years</b> ago. The time is distance ÷ speed. A galaxy twice as far away moves twice as fast, so it took exactly the same time to get there. <b>Every</b> galaxy points back to the same moment.'
			],
			callout: {
				kind: 'warn',
				text: '470 million light-years is a distance: how far the galaxy’s light has travelled. It is not the age of the universe. You need the speed as well, and the speed is only 3% of light’s.'
			},
			changes: ['+ the galaxy’s distance and speed', '~ (after you answer) the time'],
			metrics: { age: '?', size: 'today', temp: '?' },
			predict: {
				question: 'The galaxy was next to us…',
				choices: [
					{
						text: 'about 470 million years ago',
						hint: '470 million light-years is how far away it is. To find a time, divide the distance by the speed, 10,000 km/s.'
					},
					{ text: 'about 14 billion years ago', correct: true },
					{
						text: 'it depends on the galaxy: farther ones were together longer ago',
						hint: 'A galaxy twice as far away moves twice as fast. How long does it take to get there?'
					},
					{
						text: 'never: galaxies have always been moving apart',
						hint: 'If the gaps are growing now, they were smaller in the past. Keep shrinking them.'
					}
				]
			},
			scene: { entities: backwards('given') },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: backwards('reveal') },
							metrics: { age: 'about 14 billion years', size: 'today', temp: '?' }
						}
					: {}
		},
		{
			short: 'The age of the universe',
			chapter: 'derive',
			title: 'Working out the age',
			body: [
				'Time is distance ÷ speed: $t = \\frac{d}{v}$. Hubble’s law says $v = H_0 d$, so $t = \\frac{d}{H_0 d} = \\frac{1}{H_0}$. The distance cancels: <b>the answer is the same for every galaxy</b>.',
				'Put the units in: one megaparsec is $3.09 \\times 10^{19}$ km, so $t = 3.09 \\times 10^{19} \\div 70 = 4.4 \\times 10^{17}$ s. A year is $3.16 \\times 10^7$ s, so that is about <b>14 billion years</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The expansion has not always had the same speed. Careful measurements that allow for this give 13.8 billion years: very close to our simple estimate.'
			},
			changes: ['− the grid', '+ the galaxy, its distance and speed', '+ the working'],
			metrics: { age: '14 billion years', size: 'today', temp: '?' },
			scene: { entities: ageWorking() }
		},
		{
			short: 'Smaller and hotter',
			chapter: 'explore',
			title: 'Going back: squeezed and hot',
			body: [
				'Today the universe is filled with a faint glow at <b>2.7 K</b>. Switch back in time. As space squeezes, the waves of that glow squeeze too: their wavelengths shrink in step with every gap.',
				'From Wien’s law, a shorter peak wavelength means a higher temperature. So <b>half the size means twice the temperature</b>. When the universe was 1/1100 of today’s size, the glow was about <b>3000 K</b>, as hot as a light bulb’s filament. Further back, hotter still.'
			],
			callout: {
				kind: 'tip',
				text: 'Temperature × size stays the same: $2.7\\ \\text{K} \\times 1 = 5.4\\ \\text{K} \\times \\tfrac{1}{2} = 2970\\ \\text{K} \\times \\tfrac{1}{1100}$.'
			},
			changes: [
				'− the working',
				'+ a patch of the universe, shrinking back in time',
				'+ the glow’s temperature'
			],
			metrics: goingBack('today').metrics,
			interact: {
				kind: 'toggle',
				key: 'when',
				label: 'Size of the universe',
				value: 'today',
				options: [
					{ value: 'today', label: 'Today' },
					{ value: 'half', label: 'Half size' },
					{ value: 'h100', label: '1/100 size' },
					{ value: 'h1100', label: '1/1100 size' }
				]
			},
			scene: goingBack('today').scene,
			live: (vars) => goingBack(String(vars.when))
		},
		{
			short: 'The fog clears',
			chapter: 'insight',
			title: 'When the universe became see-through',
			body: [
				'Above about 3000 K, atoms can’t hold on to their electrons: collisions knock them off at once. Free electrons bounce light around, so the early universe was a glowing <b>fog</b>, like the inside of the Sun.',
				'About <b>380,000 years</b> after the start, the universe cooled below 3000 K. Electrons settled into hydrogen atoms, and suddenly light could travel straight. That light has been flying through space ever since, and some of it is reaching you now.'
			],
			callout: {
				kind: 'concept',
				text: 'This is why you can’t see further back than this moment with light: before it, the universe was opaque, like a cloud you can’t see into.'
			},
			changes: ['− the shrinking patch', '+ the fog of free electrons, and the clear gas of atoms'],
			metrics: { age: '380,000 years', size: '1/1100', temp: '3000 K' },
			scene: { entities: fog() }
		},
		{
			short: 'The glow today',
			chapter: 'derive',
			title: 'Stretched into microwaves',
			body: [
				'Since the fog cleared, space has stretched about 1100 times, and the light with it. At 3000 K the glow peaked near 967 nm, in the near infrared. Stretched 1100 times, it now peaks at about <b>1 mm</b>: <b>microwaves</b>.',
				'Its spectrum is a perfect thermal-glow curve. Wien’s law gives its temperature: $T = \\frac{2.9 \\times 10^{-3}\\ \\text{m K}}{1.07 \\times 10^{-3}\\ \\text{m}} = 2.7$ K. This is the <b>cosmic microwave background</b>, first picked up by accident in 1965 by Arno Penzias and Robert Wilson as a hiss in their radio antenna.'
			],
			callout: {
				kind: 'tip',
				text: 'Part of the “snow” on an old untuned TV was this glow: light that left the fog 13.8 billion years ago, landing on your aerial.'
			},
			changes: ['− the fog boxes', '+ the glow’s spectrum today', '+ the working'],
			metrics: M_NOW,
			scene: {
				entities: {
					...spectrum(SF, true),
					work: panel(
						505,
						70,
						270,
						[
							'now: peak at 1.07 mm',
							'$T = \\frac{2.9 \\times 10^{-3}}{1.07 \\times 10^{-3}} = 2.7$ K',
							'then: about 3000 K',
							'$\\frac{3000}{2.7} \\approx 1100$',
							'stretched 1100 times'
						],
						{ title: 'The glow, then and now', size: 16 }
					)
				}
			}
		},
		{
			short: 'Where does it come from?',
			chapter: 'predict',
			title: 'Which way do you look to see it?',
			body: [
				'Radio telescopes and satellites have mapped the microwave glow across the whole sky. In which direction is it?'
			],
			revealBody: [
				'From <b>every direction</b>, almost exactly the same: 2.7 K all round, the same to about 1 part in 100,000. The fog filled all of space, so wherever you look, you see the glow from some part of it.'
			],
			callout: {
				kind: 'warn',
				text: 'The Big Bang was not an explosion at one point in space, flinging matter outwards. It happened <b>everywhere at once</b>: all of space was hot and dense, and all of space has been stretching since. That is why there is no direction to look “back towards the explosion”.'
			},
			changes: [
				'− the graph',
				'+ you, under the whole sky',
				'~ (after you answer) the glow arriving from all around'
			],
			metrics: M_NOW,
			predict: {
				question: 'The microwave glow comes…',
				choices: [
					{
						text: 'from one spot in the sky, where the Big Bang happened',
						hint: 'Did the Big Bang happen at one place, or did all of space start hot?'
					},
					{ text: 'from every direction, almost exactly the same', correct: true },
					{
						text: 'mostly from the Sun and the Milky Way',
						hint: 'The Sun and the Milky Way are far warmer than 2.7 K, and they sit in a few directions only.'
					},
					{
						text: 'only from the furthest galaxies',
						hint: 'The glow comes from the fog itself, which filled all of space, not from galaxies.'
					}
				]
			},
			scene: { entities: sky(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: sky(true) } } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Run the expansion backwards and everything was together: the <b>age of the universe</b> is about $\\frac{1}{H_0}$, about 14 billion years (13.8 measured).</li><li>A smaller universe was a hotter one: <b>temperature × size stays the same</b>.</li><li>Above about 3000 K the universe was a fog. It cleared 380,000 years after the start.</li><li>That light, stretched about 1100 times, is the <b>cosmic microwave background</b>: 2.7 K, peak about 1 mm.</li><li>It comes from every direction alike: the Big Bang happened everywhere, not at one point.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'You have finished the course: from measuring a table to the birth of the universe. Next, the case studies put all of it to work on everyday life, from seatbelts to the Sun losing mass.'
			},
			changes: ['− the sky', '+ the glow’s spectrum', '+ recap card'],
			metrics: M_NOW,
			scene: {
				entities: {
					...spectrum(SS, false),
					rules: panel(
						360,
						50,
						415,
						[
							'Age $\\approx \\frac{1}{H_0} \\approx$ 14 billion years (13.8 measured)',
							'Temperature × size stays the same',
							'Fog cleared at 3000 K, 380,000 years in',
							'The glow today: 2.7 K, peak about 1 mm',
							'It comes from every direction alike'
						],
						{ title: 'Rules', size: 15 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'The cosmic background is 2.7 K today. What was its temperature when the universe was one tenth of its present size?',
			answer: 27,
			unit: 'K',
			explain:
				'Temperature × size stays the same: a tenth of the size means 10 times the temperature, $2.7 \\times 10 = 27$ K.'
		},
		{
			kind: 'choice',
			question:
				'If the Hubble constant were measured to be bigger, the estimated age of the universe would be…',
			choices: [
				{ text: 'bigger' },
				{ text: 'smaller', correct: true },
				{ text: 'the same' },
				{ text: 'zero' }
			],
			explain:
				'The age is about $1/H_0$: faster expansion means less time since everything was together.'
		}
	]
};

export default lesson;
