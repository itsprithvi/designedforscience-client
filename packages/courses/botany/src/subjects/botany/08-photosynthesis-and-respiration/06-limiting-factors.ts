import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import {
	axes,
	circle,
	panel,
	plot,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 08, limiting-factors.
 *
 * Facts (NCERT Class 11 "Photosynthesis in Higher Plants", 13.11;
 * Campbell; Raven): Blackman's law of limiting factors (1905): when a
 * process depends on several factors, its rate is set by the factor
 * nearest its minimum value; changing that factor changes the rate.
 * Rate against light intensity rises roughly in proportion at low light,
 * then levels off (light saturation) when another factor (often CO2)
 * limits. Raising CO2 raises the plateau. Temperature: the Calvin cycle is
 * enzyme-controlled, so rate rises to an optimum and then falls; NCERT:
 * C4 plants have a higher temperature optimum than C3 plants. Light
 * compensation point: light intensity at which photosynthesis equals
 * respiration (net gas exchange zero). Atmospheric CO2: NCERT gives
 * 0.03–0.04 %; about 420 ppm today (NOAA global mean, 2023–2024). NCERT:
 * tomatoes and bell pepper grown in CO2-enriched greenhouses give higher
 * yields. Greenhouse growers commonly enrich to about 800–1000 ppm
 * (horticultural extension guides). Pondweed (Hydrilla, Elodea) bubble
 * counting is the standard school method.
 *
 * All curves are illustrative shapes, not measured data, and say so on
 * the stage. The temperature optima drawn (about 25 °C for C3, about
 * 35 °C for C4) are typical rough values, labelled "roughly". The
 * greenhouse, lamp and pondweed are drawn from generic shapes.
 */

type Entities = Record<string, Entity>;

// ── Step 1: the greenhouse ──────────────────────────────────────────────────
function tomato(id: string, x: number): Entities {
	const out: Entities = {
		[`${id}s`]: segment(x, 380, x, 250, { tone: 'result', width: 4 }),
		[`${id}l1`]: segment(x, 320, x - 30, 296, { tone: 'result', width: 4 }),
		[`${id}l2`]: segment(x, 290, x + 30, 266, { tone: 'result', width: 4 })
	};
	for (const [k, dx, y] of [
		[0, -18, 340],
		[1, 16, 300],
		[2, -10, 262]
	] as const)
		out[`${id}f${k}`] = circle(x + dx, y, 10, { tone: 'error', filled: true });
	return out;
}

function greenhouse(enriched: boolean): Entities {
	return {
		house: polygon([180, 380, 180, 200, 400, 110, 620, 200, 620, 380], {
			tone: 'blue',
			fill: 0.06,
			width: 2.5
		}),
		ground: segment(30, 380, 770, 380, { tone: 'accent', width: 2 }),
		...tomato('t1', 270),
		...tomato('t2', 400),
		...tomato('t3', 530),
		cyl: rect(680, 250, 50, 130, { tone: 'muted', fill: 0.35, width: 2 }),
		cylT: text(705, 236, 'CO₂', { size: 17 }),
		pipe: segment(680, 300, 600, 300, { tone: 'muted', width: 4, arrow: 'end' }),
		out: text(90, 160, 'outside air', { size: 16, bold: false }),
		out2: text(90, 186, 'about 420 ppm', { size: 17, tone: 'muted' }),
		ins: text(400, 170, enriched ? 'inside: often about 1000 ppm' : 'inside: ?', {
			size: 17,
			tone: 'accent'
		}),
		q: text(
			400,
			60,
			enriched ? 'Bright days: carbon dioxide is the bottleneck' : 'Why pay for carbon dioxide?',
			{
				size: 20,
				tone: enriched ? 'result' : 'unknown'
			}
		),
		note: text(400, 414, 'ppm: parts per million; 420 ppm is about 0.04 %', {
			size: 14,
			bold: false
		})
	};
}

// ── Step 2: measuring the rate ──────────────────────────────────────────────
function pondweed(): Entities {
	const out: Entities = {
		beaker: glass('beaker', 520, 400, {
			w: 160,
			h: 220,
			fill: 0.85,
			liquid: 'blue',
			liquidAlpha: 0.12,
			bubbles: 8,
			phase: 0.4
		}),
		stem: segment(520, 395, 520, 230, { tone: 'result', width: 4 }),
		lamp: polygon([90, 260, 150, 230, 150, 300], { tone: 'given', fill: 0.6, width: 2 }),
		lampT: text(110, 330, 'lamp', { size: 16, tone: 'given' }),
		dist: segment(160, 380, 430, 380, { tone: 'muted', width: 2, arrow: 'both' }),
		distT: text(295, 404, 'move the lamp to change the light', { size: 15, bold: false }),
		rays: segment(160, 265, 430, 265, { tone: 'given', width: 2, dashed: true }),
		bub: text(660, 150, 'count the bubbles', { size: 17, tone: 'blue' }),
		bub2: text(660, 176, 'per minute', { size: 17, tone: 'blue' }),
		alt: text(300, 80, 'pondweed such as Hydrilla', { size: 17, tone: 'result' }),
		alt2: text(300, 108, 'bubbles are mostly oxygen', { size: 15, bold: false })
	};
	for (let i = 0; i < 6; i++) {
		out[`lf${i}a`] = segment(520, 380 - i * 26, 496, 368 - i * 26, { tone: 'result', width: 3 });
		out[`lf${i}b`] = segment(520, 372 - i * 26, 544, 360 - i * 26, { tone: 'result', width: 3 });
	}
	return out;
}

// ── Steps 3–5, 8: rate against light ───────────────────────────────────────
const F: Frame = { x: 90, y: 80, w: 440, h: 270, xmin: 0, xmax: 10, ymin: 0, ymax: 10 };
const rate = (L: number, top: number) => top * (1 - Math.exp(-L / (top / 2.2)));

function curve(top: number): number[] {
	const out: number[] = [];
	for (let i = 0; i <= 50; i++) {
		const L = i / 5;
		out.push(L, Math.round(rate(L, top) * 100) / 100);
	}
	return out;
}

function lightGraph(L: number, mode: 'one' | 'two' | 'zones'): Entities {
	const out: Entities = {
		ax: axes(F, {
			xstep: 20,
			ystep: 20,
			xlabel: 'light intensity',
			ylabel: 'rate of photosynthesis'
		}),
		low: plot(F, curve(6), { tone: 'result', width: 3 }),
		ill: text(310, 420, 'Shapes illustrative, not measured data', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
	if (mode === 'one') {
		const r = rate(L, 6);
		out.dot = plot(F, [], { tone: 'accent', dots: [L, r] });
		const limited = L < 3.5;
		out.info = panel(
			560,
			110,
			215,
			limited ? ['More light,', 'faster rate'] : ['More light,', 'hardly any faster'],
			{
				title: limited ? 'Light is limiting' : 'Something else limits',
				size: 16,
				lineH: 30
			}
		);
	}
	if (mode !== 'one') {
		out.high = plot(F, curve(9), { tone: 'accent', width: 3 });
		out.lowT = text(560, 186, 'air (about 420 ppm CO₂)', {
			size: 15,
			tone: 'result',
			anchor: 'start'
		});
		out.highT = text(560, 108, 'extra CO₂', { size: 15, tone: 'accent', anchor: 'start' });
	}
	if (mode === 'zones') {
		out.z1 = text(150, 120, 'light limits', { size: 16, tone: 'given' });
		out.z1a = segment(150, 134, 160, 240, { tone: 'given', width: 2, arrow: 'end' });
		out.z2 = text(420, 230, 'CO₂ limits', { size: 16, tone: 'given' });
		out.z2a = segment(420, 214, 420, 170, { tone: 'given', width: 2, arrow: 'end' });
		out.law = panel(560, 240, 215, ['the factor in shortest', 'supply sets the rate'], {
			title: 'Blackman, 1905',
			size: 16,
			lineH: 30
		});
	}
	return out;
}

// ── Step 6: temperature ─────────────────────────────────────────────────────
const T: Frame = { x: 90, y: 80, w: 460, h: 270, xmin: 0, xmax: 50, ymin: 0, ymax: 10 };
function tCurve(opt: number, top: number): number[] {
	const out: number[] = [];
	for (let t = 0; t <= 50; t += 1) {
		const v =
			t <= opt
				? top * Math.exp(-((t - opt) ** 2) / (2 * 11 ** 2))
				: top * Math.exp(-((t - opt) ** 2) / (2 * 5 ** 2));
		out.push(t, Math.round(v * 100) / 100);
	}
	return out;
}

function temperature(): Entities {
	return {
		ax: axes(T, {
			xstep: 10,
			ystep: 20,
			xlabel: 'temperature (°C)',
			ylabel: 'rate of photosynthesis'
		}),
		c3: plot(T, tCurve(25, 7), { tone: 'result', width: 3 }),
		c4: plot(T, tCurve(35, 9), { tone: 'accent', width: 3 }),
		c3T: text(580, 150, 'C3 plant (wheat)', { size: 15, tone: 'result', anchor: 'start' }),
		c3T2: text(580, 172, 'best roughly 25 °C', { size: 14, anchor: 'start', bold: false }),
		c4T: text(580, 100, 'C4 plant (maize)', { size: 15, tone: 'accent', anchor: 'start' }),
		c4T2: text(580, 122, 'best roughly 35 °C', { size: 14, anchor: 'start', bold: false }),
		up: text(110, 150, 'enzymes speed up', { size: 15, tone: 'muted', anchor: 'start' }),
		down: text(600, 300, 'enzymes damaged,', { size: 15, tone: 'muted', anchor: 'start' }),
		down2: text(600, 322, 'stomata close', { size: 15, tone: 'muted', anchor: 'start' }),
		ill: text(320, 420, 'Shapes and optima illustrative', { size: 14, bold: false, tone: 'muted' })
	};
}

// ── Step 7: compensation and saturation ─────────────────────────────────────
const N: Frame = { x: 90, y: 70, w: 440, h: 290, xmin: 0, xmax: 10, ymin: -2, ymax: 8 };
function netCurve(): number[] {
	const out: number[] = [];
	for (let i = 0; i <= 50; i++) {
		const L = i / 5;
		out.push(L, Math.round((rate(L, 8) - 1.5) * 100) / 100);
	}
	return out;
}

function compensation(): Entities {
	// Net rate = 0 where 8(1 − e^(−L/3.64)) = 1.5 → L ≈ 0.76.
	const Lc = 0.76;
	return {
		ax: axes(N, {
			xstep: 20,
			ystep: 20,
			xlabel: 'light intensity',
			ylabel: 'oxygen given out (net)'
		}),
		c: plot(N, netCurve(), { tone: 'result', width: 3 }),
		comp: plot(N, [], { tone: 'error', dots: [Lc, 0] }),
		compT: text(150, 340, 'compensation point:', { size: 15, tone: 'error', anchor: 'start' }),
		compT2: text(150, 362, 'photosynthesis = respiration', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		resp: text(104, 396, 'in the dark: oxygen is used, not given out', {
			size: 14,
			anchor: 'start',
			bold: false
		}),
		sat: segment(430, 188, 430, 152, { tone: 'accent', width: 2, arrow: 'end' }),
		satT: text(400, 206, 'saturation: more light adds little', { size: 15, tone: 'accent' }),
		ill: text(650, 420, 'Shape illustrative', { size: 14, bold: false, tone: 'muted' })
	};
}

const lesson: LessonInput = {
	id: 'limiting-factors',
	title: 'What slows photosynthesis down?',
	summary:
		'Dutch greenhouse growers pump carbon dioxide into their glasshouses and pay for it. Find out why, and what decides how fast a leaf can photosynthesise.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['calvin-cycle', 'testing-for-starch'],
	metrics: [],
	goals: [
		{ text: 'Measure the rate of photosynthesis with pondweed', step: 2 },
		{ text: 'Read a rate–light graph and say which factor is limiting', step: 4 },
		{ text: 'State Blackman’s law of limiting factors', step: 5 },
		{ text: 'Define the compensation and saturation points', step: 7 }
	],
	steps: [
		{
			short: 'Buying CO₂',
			chapter: 'problem',
			title: 'Why pay for carbon dioxide?',
			body: [
				'In the Netherlands and elsewhere, growers of tomatoes, peppers and cucumbers pipe extra carbon dioxide into their glasshouses. It costs money, and the air outside is free.',
				'Their plants already get light, water, warmth and fertiliser. <b>What could carbon dioxide add, and how would a grower know it was worth it?</b>'
			],
			changes: ['+ a glasshouse of tomato plants', '+ a cylinder of CO₂ piped in'],
			scene: { entities: greenhouse(false) }
		},
		{
			short: 'Count bubbles',
			chapter: 'explore',
			title: 'Measuring how fast a plant photosynthesises',
			body: [
				'Put a sprig of pondweed, such as <i>Hydrilla</i>, in water under a lamp. Bubbles stream from the cut stem: mostly oxygen from photosynthesis. Count them per minute, or measure the oxygen with a sensor, and you have the <b>rate</b>.',
				'Now change one thing at a time, such as the distance to the lamp, the carbon dioxide dissolved in the water or the temperature, and keep the rest the same.'
			],
			callout: {
				kind: 'tip',
				text: 'Bubble counts are rough: bubbles differ in size and contain some other gases. Collecting the gas and measuring its volume is more accurate.'
			},
			changes: ['− glasshouse', '+ pondweed in water, a lamp, rising bubbles'],
			scene: { entities: pondweed() }
		},
		{
			short: 'More light',
			chapter: 'derive',
			title: 'More light helps, up to a point',
			body: [
				'Turn the light up from darkness. At first the rate rises almost in step with the light: light is holding it back. Drag the slider.',
				'Then the curve bends and levels off. Extra light now makes little difference. Something else must be in short supply.'
			],
			changes: [
				'− pondweed',
				'+ a graph of rate against light intensity',
				'+ a slider for the light'
			],
			interact: {
				kind: 'slider',
				controls: [{ key: 'L', label: 'Light intensity', min: 0, max: 10, step: 0.5, value: 2 }]
			},
			scene: { entities: lightGraph(2, 'one') },
			live: (v) => {
				const L = Math.max(0, Math.min(10, Number(v.L) || 0));
				return { scene: { entities: lightGraph(L, 'one') } };
			}
		},
		{
			short: 'Add CO₂',
			chapter: 'derive',
			title: 'Add carbon dioxide and the ceiling rises',
			body: [
				'Repeat the experiment with extra carbon dioxide in the water. At low light the two curves are the same: light is still the limit. But the second curve climbs higher before it levels off.',
				'So on the plateau of the first curve, <b>carbon dioxide</b> was the factor holding the rate back. The Calvin cycle could not fix carbon any faster with so little of it.'
			],
			changes: ['~ the slider removed', '+ a second curve with extra CO₂'],
			scene: { entities: lightGraph(2, 'two') }
		},
		{
			short: 'Blackman’s law',
			chapter: 'derive',
			title: 'The law of limiting factors',
			body: [
				'In 1905 the British plant physiologist F. F. Blackman put it as a rule: when a process depends on several factors, its rate is set by the one <b>nearest its minimum</b>, the <b>limiting factor</b>. Raise that factor and the rate rises; raise any other and nothing much happens.',
				'On the rising part of each curve, light is limiting. On the plateau, carbon dioxide (or sometimes temperature) is limiting. The main factors are light, carbon dioxide, temperature and, through the stomata, water.'
			],
			changes: ['+ labels: where light limits, where CO₂ limits', '+ Blackman’s law'],
			scene: { entities: lightGraph(2, 'zones') }
		},
		{
			short: 'Temperature',
			chapter: 'explore',
			title: 'Temperature: rises, peaks, then falls',
			body: [
				'The light-capturing steps respond little to temperature, but the Calvin cycle is run by enzymes. Warming speeds them up, so the rate rises, to an <b>optimum</b>. Beyond it, enzymes start to lose their shape, stomata close and the rate falls fast.',
				'C3 plants also photorespire more as they warm. So C4 plants such as maize have a <b>higher optimum temperature</b> than C3 plants such as wheat.'
			],
			changes: ['− light graph', '+ rate against temperature for a C3 and a C4 plant'],
			scene: { entities: temperature() }
		},
		{
			short: 'Compensation point',
			chapter: 'explore',
			title: 'Compensation and saturation',
			body: [
				'Respiration never stops, so a graph of the oxygen a leaf <i>gives out</i> starts below zero in the dark. At the <b>light compensation point</b>, photosynthesis exactly balances respiration and the net exchange is zero.',
				'At the other end is the <b>light saturation point</b>, where extra light adds little. Shade plants reach both at lower light than sun plants, which is why a fern thrives under trees where a sunflower would starve.'
			],
			changes: [
				'− temperature graph',
				'+ net oxygen against light',
				'+ the compensation and saturation points'
			],
			scene: { entities: compensation() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Why the growers buy carbon dioxide',
			body: [
				'In a glasshouse with good light, warmth and water, the factor nearest its minimum is often <b>carbon dioxide</b>: outdoor air holds only about 420 ppm (0.04 %), and a closed glasshouse full of busy plants can fall below that. Growers commonly raise it to around 1000 ppm on bright days.',
				'More carbon dioxide also makes RuBisCO grab oxygen less, cutting photorespiration in C3 crops. NCERT notes that tomatoes and bell peppers grown this way give higher yields.'
			],
			callout: {
				kind: 'warn',
				text: 'Extra CO₂ helps only when it is the limiting factor. In dim winter light, light limits, and adding CO₂ wastes money.'
			},
			changes: ['− graph', '+ the glasshouse again, now enriched with CO₂'],
			scene: { entities: greenhouse(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Rate of photosynthesis can be measured by bubbles or oxygen given off by pondweed.</li><li>Rate rises with light, then levels off when another factor runs short.</li><li><b>Blackman’s law</b> (1905): the factor nearest its minimum is the <b>limiting factor</b> and sets the rate.</li><li>Light, CO₂, temperature and water can each be limiting.</li><li>Temperature has an <b>optimum</b>; C4 plants have a higher one than C3 plants.</li><li>Compensation point: photosynthesis = respiration. Saturation point: more light adds little.</li><li>Glasshouse CO₂ enrichment raises yields when CO₂ is limiting.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the other half of the story. How cells release the energy in sugar, starting without oxygen.'
			},
			changes: ['~ the limiting-factor graph again'],
			scene: { entities: lightGraph(2, 'zones') }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'On a dull, cloudy winter day, a grower adds extra CO₂ to a glasshouse. What is the most likely result?',
			choices: [
				{ text: 'A large rise in photosynthesis' },
				{ text: 'Little change, because light is the limiting factor', correct: true },
				{ text: 'Photosynthesis stops because of too much CO₂' }
			],
			explain:
				'Raising a factor that is not limiting barely changes the rate; in dim light, light limits.'
		},
		{
			kind: 'choice',
			question: 'At the light compensation point, which is true?',
			choices: [
				{ text: 'The plant is not photosynthesising' },
				{ text: 'The plant is not respiring' },
				{ text: 'Photosynthesis is at its fastest' },
				{ text: 'Oxygen made in photosynthesis equals oxygen used in respiration', correct: true }
			],
			explain: 'Both processes run, at equal rates, so the net gas exchange is zero.'
		},
		{
			kind: 'choice',
			question:
				'Why does the rate of photosynthesis fall when the temperature rises well above the optimum?',
			choices: [
				{ text: 'Enzymes such as those of the Calvin cycle lose their shape', correct: true },
				{ text: 'Chlorophyll melts' },
				{ text: 'Light energy is weaker in hot weather' }
			],
			explain:
				'The Calvin cycle depends on enzymes, which denature at high temperatures; stomata also close.'
		},
		{
			kind: 'choice',
			question:
				'Pondweed gives 30 bubbles a minute. Moving the lamp closer gives 30 again; adding sodium hydrogencarbonate (a CO₂ source) to the water gives 45. What was limiting?',
			choices: [
				{ text: 'Light' },
				{ text: 'Temperature' },
				{ text: 'Carbon dioxide', correct: true },
				{ text: 'Nothing was limiting' }
			],
			explain: 'Only raising the CO₂ increased the rate, so CO₂ was the factor in shortest supply.'
		}
	]
};

export default lesson;
