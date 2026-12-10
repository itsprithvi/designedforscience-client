import type { Entity, Tone } from '@dfs/engine';
import { nephron } from '@dfs/kit-bio-2d';
import {
	axes,
	card,
	circle,
	plot,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 08, `blood-sugar-and-diabetes`.
 * Facts: NCERT Class 11 ch. 19: about 1–2 million islets of Langerhans, about
 * 1–2 % of pancreatic tissue; α cells secrete glucagon, β cells insulin.
 * Glucagon: liver glycogenolysis and gluconeogenesis → raises blood glucose
 * (hyperglycaemic hormone); insulin: uptake by liver cells and adipocytes,
 * glycogenesis → lowers it. Prolonged hyperglycaemia → diabetes mellitus,
 * with loss of glucose through urine.
 * Renal threshold for glucose: about 180–200 mg/dL (Guyton & Hall gives
 * about 200 mg/dL; many clinical texts 180), so the lesson says "about
 * 180–200". Glucose in the filtrate holds water → more urine → thirst.
 * Typical fasting glucose about 70–100 mg/dL; diabetes diagnosed from a
 * fasting value of 126 mg/dL (7.0 mmol/L) or more on repeat testing, or by
 * HbA1c (ADA, WHO). 100 mg/dL ≈ 5.6 mmol/L (÷ 18).
 * Type 2 is about 90 % or more of cases (CDC, IDF). Type 1: autoimmune
 * destruction of β cells. History: von Mering and Minkowski 1889 (dog
 * without a pancreas develops diabetes); Banting and Best 1921; first
 * patient Leonard Thompson, aged 14, January 1922; first insulin made by
 * genetically modified bacteria approved 1982. ICMR-INDIAB (Lancet Diabetes
 * Endocrinol 2023): about 101 million people in India with diabetes and
 * about 136 million with prediabetes in 2021.
 * Built from generic shapes: the urine dish, pancreas and islet, the
 * see-saw diagrams, the glucose gauge, the timeline and the bar chart. The
 * day curve is schematic. Kidney: kit nephron.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	tone: Tone = 'ink',
	width = 2.5,
	o: Record<string, unknown> = {}
) => segment(x1, y1, x2, y2, { arrow: 'end', width, tone, ...o });

function oval(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}

const SUGAR: Tone = 'given';
const INSULIN: Tone = 'blue';
const GLUCAGON: Tone = 'error';

/** A small hexagon: one glucose molecule. */
function hex(x: number, y: number, r = 9): number[] {
	const out: number[] = [];
	for (let i = 0; i < 6; i++) {
		const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
		out.push(
			Math.round((x + r * Math.cos(a)) * 10) / 10,
			Math.round((y + r * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}

// ── Step 1: "honey urine" ───────────────────────────────────────────────────
function puzzle(): Entities {
	const out: Entities = {
		dish: polygon([150, 260, 170, 360, 330, 360, 350, 260], {
			tone: 'muted',
			fill: 0.05,
			width: 2.5
		}),
		liquid: polygon([158, 295, 170, 355, 330, 355, 342, 295], {
			tone: SUGAR,
			fill: 0.25,
			width: 0
		}),
		lab: T(250, 395, 'urine from a person with diabetes', 15, { bold: false }),
		name: T(250, 80, 'madhumeha', 24, { tone: SUGAR }),
		name2: T(250, 112, '“honey urine”, ancient Indian medicine', 15, { bold: false }),
		q: T(590, 200, 'Why would urine', 20, { tone: 'unknown' }),
		q2: T(590, 232, 'contain sugar?', 20, { tone: 'unknown' })
	};
	[200, 240, 285].forEach(
		(x, i) =>
			(out[`g${i}`] = polygon(hex(x, 325 - (i % 2) * 12), { tone: SUGAR, fill: 0.5, width: 1.5 }))
	);
	// A line of ants walking to the dish.
	[420, 450, 480, 510].forEach((x, i) => {
		out[`ant${i}`] = circle(x, 330 + i * 8, 5, { tone: 'ink', filled: true });
		out[`antb${i}`] = circle(x + 9, 330 + i * 8, 4, { tone: 'ink', filled: true });
	});
	out.antT = T(490, 400, 'ants gathered at it', 15, { bold: false, tone: 'muted' });
	return out;
}

// ── Step 2: blood glucose over a day (schematic) ────────────────────────────
const D: Frame = { x: 90, y: 60, w: 560, h: 290, xmin: 0, xmax: 24, ymin: 0, ymax: 200 };
const dayCurve = [
	0, 88, 6, 85, 7.5, 86, 8, 92, 8.75, 135, 9.5, 118, 10.5, 96, 12, 90, 13, 94, 13.75, 140, 14.5,
	120, 16, 95, 19, 90, 20, 95, 20.75, 138, 21.5, 118, 23, 94, 24, 90
];

function day(): Entities {
	return {
		ax: axes(D, { xstep: 6, ystep: 50, xlabel: 'time of day (hours)', ylabel: 'glucose (mg/dL)' }),
		bandBox: rect(90, 60 + 290 - (100 / 200) * 290, 560, ((100 - 70) / 200) * 290, {
			tone: 'result',
			fill: 0.15,
			width: 0
		}),
		c: plot(D, dayCurve, { tone: SUGAR, width: 3 }),
		m1: T(294, 130, 'breakfast', 15, { tone: 'muted' }),
		m2: T(411, 125, 'lunch', 15, { tone: 'muted' }),
		m3: T(574, 128, 'dinner', 15, { tone: 'muted' }),
		bandT: T(660, 215, 'typical fasting', 15, { anchor: 'start', tone: 'result' }),
		bandT2: T(660, 237, '70–100 mg/dL', 15, { anchor: 'start', tone: 'result' }),
		unit: T(400, 420, '100 mg/dL ≈ 5.6 mmol/L    (schematic curve)', 15, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 3: the pancreas and an islet ───────────────────────────────────────
function islet(): Entities {
	const out: Entities = {
		panc: polygon(
			[
				60, 250, 90, 215, 150, 205, 230, 195, 290, 180, 320, 190, 300, 215, 230, 232, 160, 250, 110,
				275, 70, 280
			],
			{
				tone: 'accent',
				fill: 0.3,
				width: 2
			}
		),
		pancT: T(190, 150, 'pancreas', 18, { tone: 'accent' }),
		duct: polygon([300, 200, 220, 215, 140, 232, 80, 258], { open: true, tone: SUGAR, width: 2 }),
		ductT: T(150, 310, 'duct: digestive juice', 15, { tone: SUGAR, bold: false }),
		ductT2: T(150, 332, 'to the intestine', 15, { tone: SUGAR, bold: false }),
		spot: circle(240, 210, 9, { tone: 'unknown', filled: true }),
		zoom1: segment(248, 203, 480, 112, { tone: 'muted', width: 1.2, dashed: true }),
		zoom2: segment(248, 217, 480, 338, { tone: 'muted', width: 1.2, dashed: true }),
		ring: circle(570, 225, 145, { tone: 'muted', filled: true }),
		isl: polygon(oval(570, 225, 95, 85), { tone: 'unknown', fill: 0.08, width: 2, dashed: true }),
		islT: T(570, 32, 'one islet of Langerhans', 16, { tone: 'unknown' }),
		cap: polygon([475, 260, 520, 240, 570, 250, 620, 230, 665, 245], {
			open: true,
			tone: 'error',
			width: 4
		}),
		capT: T(570, 352, 'capillary', 15, { tone: 'error' }),
		aT: T(570, 395, 'α cells → glucagon', 16, { tone: GLUCAGON }),
		bT: T(570, 420, 'β cells → insulin', 16, { tone: INSULIN })
	};
	const cells: [number, number, boolean][] = [
		[520, 180, false],
		[555, 165, true],
		[595, 170, true],
		[630, 190, false],
		[540, 210, true],
		[580, 205, true],
		[615, 215, true],
		[520, 285, true],
		[560, 285, false],
		[600, 280, true],
		[640, 270, true],
		[500, 230, true],
		[650, 225, false],
		[585, 310, true],
		[545, 315, true]
	];
	cells.forEach(([x, y, beta], i) => {
		out[`ic${i}`] = circle(x, y, 15, { tone: beta ? INSULIN : GLUCAGON, filled: true });
	});
	out.acT = T(570, 56, 'around it: cells making digestive enzymes', 15, {
		bold: false,
		tone: 'muted'
	});
	return out;
}

// ── Steps 4 and 5: insulin lowers, glucagon raises ──────────────────────────
function seesaw(mode: 'insulin' | 'glucagon'): Entities {
	const ins = mode === 'insulin';
	const tone = ins ? INSULIN : GLUCAGON;
	const level = ins ? 150 : 65;
	const gy = 380 - (level / 200) * 300;
	return {
		gauge: rect(60, 80, 60, 300, { tone: 'muted', fill: 0.05, width: 2 }),
		fill: rect(60, gy, 60, 380 - gy, { tone: SUGAR, fill: 0.45, width: 0 }),
		gT: T(90, 55, 'blood glucose', 16),
		gV: T(135, gy, ins ? 'high: just ate' : 'low: between meals', 15, {
			anchor: 'start',
			tone: SUGAR
		}),
		trig: arrow(285, 225, 330, 225, 'ink', 2.5),
		src: card(225, 225, ins ? 'β cells' : 'α cells', { w: 110, h: 46, tone, size: 16 }),
		hor: card(420, 225, ins ? 'insulin' : 'glucagon', { w: 170, h: 50, tone, size: 18 }),
		a1: arrow(420, 195, 540, 110, tone, 2.5),
		a2: arrow(510, 225, 540, 225, tone, 2.5),
		a3: arrow(420, 255, 540, 340, tone, 2.5),
		e1: T(550, 100, ins ? 'liver: glucose → glycogen' : 'liver: glycogen → glucose', 15, {
			anchor: 'start'
		}),
		e2: T(550, 225, ins ? 'muscle: takes up glucose' : 'liver: makes new glucose', 15, {
			anchor: 'start'
		}),
		e2b: T(550, 247, ins ? 'and stores glycogen' : 'from other molecules', 15, {
			anchor: 'start',
			bold: false
		}),
		e3: T(550, 350, ins ? 'fat cells: take up glucose' : 'liver: releases glucose', 15, {
			anchor: 'start'
		}),
		res: T(
			400,
			420,
			ins ? 'result: blood glucose falls back' : 'result: blood glucose rises back',
			18,
			{ tone }
		)
	};
}

// ── Step 6: the glucose slider and the kidney ───────────────────────────────
function gauge(g: number) {
	const y = (v: number) => 400 - (v / 320) * 330;
	const spill = g > 180;
	const hormone =
		g < 90 ? 'α cells: glucagon up' : g >= 100 ? 'β cells: insulin up' : 'both low: balanced';
	const ht: Tone = g < 90 ? GLUCAGON : g >= 100 ? INSULIN : 'muted';
	return {
		scene: {
			entities: {
				gauge: rect(60, 70, 60, 330, { tone: 'muted', fill: 0.05, width: 2 }),
				fill: rect(60, y(g), 60, 400 - y(g), { tone: SUGAR, fill: 0.45, width: 0 }),
				gT: T(90, 45, 'blood glucose', 16),
				t70: segment(120, y(70), 135, y(70), { width: 2 }),
				t70T: T(140, y(70), '70', 14, { anchor: 'start', tone: 'muted' }),
				t100: segment(120, y(100), 135, y(100), { width: 2 }),
				t100T: T(140, y(100), '100', 14, { anchor: 'start', tone: 'muted' }),
				t180: segment(120, y(180), 135, y(180), { width: 2, tone: 'error' }),
				t180T: T(140, y(180), '180', 14, { anchor: 'start', tone: 'error' }),
				thr: T(185, y(180) - 24, 'kidney threshold', 15, { anchor: 'start', tone: 'error' }),
				thr2: T(185, y(180) - 4, 'about 180–200', 15, { anchor: 'start', tone: 'error' }),
				val: T(185, g >= 150 && g <= 240 ? 265 : y(g), `${g} mg/dL`, 18, {
					anchor: 'start',
					tone: SUGAR
				}),
				hor: T(200, 425, hormone, 16, { tone: ht }),
				n: nephron(610, 205, { s: 0.7 }),
				back: T(610, 375, 'the tubule takes glucose back', 15, { bold: false }),
				urine: T(
					610,
					405,
					spill ? 'glucose spills into the urine' : 'no glucose in the urine',
					16,
					{
						tone: spill ? 'error' : 'result'
					}
				)
			}
		},
		metrics: { glucose: `${g} mg/dL`, urine: spill ? 'glucose present' : 'none' }
	};
}

// ── Step 7: two types ───────────────────────────────────────────────────────
function types(): Entities {
	return {
		tab: table(
			30,
			50,
			[
				['', 'type 1', 'type 2'],
				['what goes wrong', 'β cells destroyed', 'cells respond poorly'],
				['', 'by the immune system', 'and β cells tire'],
				['insulin made', 'little or none', 'some, not enough'],
				['share of cases', 'small minority', 'about 90 % or more'],
				['often starts', 'childhood, youth', 'adulthood'],
				['main treatment', 'insulin, for life', 'lifestyle, medicines']
			],
			{ colW: [200, 270, 270], rowH: 40, size: 15 }
		),
		note: T(400, 360, 'Both: blood glucose stays high. Either can start at any age.', 16, {
			tone: 'muted',
			bold: false
		}),
		note2: T(400, 395, 'Diabetes in pregnancy (gestational) is a third kind.', 16, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 8: how we know (timeline) ──────────────────────────────────────────
function timeline(): Entities {
	const X = (yr: number) => 80 + ((yr - 1880) / (1990 - 1880)) * 640;
	const out: Entities = {
		line: segment(X(1880), 230, X(1990), 230, { width: 3, arrow: 'end' })
	};
	const events: [number, string, string, number, number][] = [
		[1889, '1889: a dog without', 'a pancreas gets diabetes', -1, 0],
		[1921, '1921: Banting and Best', 'extract insulin', 1, 0],
		[1922, '1922: Leonard Thompson,', '14, first patient treated', -1, 45],
		[1982, '1982: human insulin', 'made by bacteria', 1, 0]
	];
	events.forEach(([yr, a, b, side, dx], i) => {
		const x = X(yr);
		out[`d${i}`] = circle(x, 230, 8, { tone: 'accent', filled: true });
		out[`l${i}`] = segment(x, 230 + side * 12, x, 230 + side * 60, { tone: 'muted', width: 1.2 });
		out[`a${i}`] = T(x + dx, 230 + side * (side < 0 ? 102 : 80), a, 15, { tone: 'accent' });
		out[`b${i}`] = T(x + dx, 230 + side * (side < 0 ? 80 : 102), b, 15, { bold: false });
	});
	return out;
}

// ── Step 9: India's numbers ─────────────────────────────────────────────────
function india(): Entities {
	const base = 360;
	const k = 2;
	return {
		b1: rect(170, base - 101 * k, 140, 101 * k, { tone: 'error', fill: 0.35, width: 2 }),
		b2: rect(420, base - 136 * k, 140, 136 * k, { tone: SUGAR, fill: 0.35, width: 2 }),
		v1: T(240, base - 101 * k - 22, 'about 101 million', 17, { tone: 'error' }),
		v2: T(490, base - 136 * k - 22, 'about 136 million', 17, { tone: SUGAR }),
		base: segment(120, base, 620, base, { width: 2 }),
		l1: T(240, base + 24, 'diabetes', 16),
		l2: T(490, base + 24, 'prediabetes', 16),
		src: T(400, 425, 'India, 2021 estimates: ICMR-INDIAB study, 2023', 15, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		gauge: rect(360, 90, 80, 260, { tone: 'muted', fill: 0.05, width: 2 }),
		fill: rect(360, 220, 80, 130, { tone: SUGAR, fill: 0.45, width: 0 }),
		gT: T(400, 65, 'blood glucose', 16),
		up: card(180, 160, 'glucagon (α)', { w: 190, h: 48, tone: GLUCAGON, size: 16 }),
		upT: T(180, 205, 'raises it', 16, { tone: GLUCAGON }),
		upA: arrow(280, 230, 345, 180, GLUCAGON, 3),
		dn: card(620, 160, 'insulin (β)', { w: 190, h: 48, tone: INSULIN, size: 16 }),
		dnT: T(620, 205, 'lowers it', 16, { tone: INSULIN }),
		dnA: arrow(520, 180, 455, 230, INSULIN, 3),
		thr: T(400, 395, 'above about 180–200 mg/dL: glucose in urine', 16, { tone: 'error' })
	};
}

const lesson: LessonInput = {
	id: 'blood-sugar-and-diabetes',
	title: 'Insulin, glucagon and the two diabetes types',
	summary:
		'Physicians once diagnosed diabetes by the sweetness of urine. See how two hormones from the pancreas hold blood glucose steady, why the kidneys let sugar through when it runs too high, and how type 1 and type 2 diabetes differ.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['hormone-action-and-feedback', 'absorption-and-the-liver'],
	metrics: [
		{ key: 'glucose', label: 'Blood glucose' },
		{ key: 'urine', label: 'Glucose in urine' }
	],
	goals: [
		{ text: 'Give the typical range of fasting blood glucose', step: 2 },
		{ text: 'Name the islet cells that make insulin and glucagon', step: 3 },
		{ text: 'Explain how insulin and glucagon pull blood glucose in opposite directions', step: 5 },
		{ text: 'Explain why glucose appears in urine above the kidney threshold', step: 6 },
		{ text: 'Contrast type 1 and type 2 diabetes', step: 7 }
	],
	steps: [
		{
			short: 'Honey urine',
			chapter: 'problem',
			title: 'Why would urine taste of sugar?',
			body: [
				'Physicians in ancient India described a disease they called <b>madhumeha</b>, “honey urine”: the patient passed large amounts of urine, was always thirsty, and ants gathered where the urine fell. Centuries later, European doctors added the word <i>mellitus</i>, “honeyed”, to diabetes.',
				'Urine is usually free of sugar. Where does the sugar come from, and why does the body let it go?'
			],
			changes: ['+ a dish of urine with glucose', '+ ants drawn to it', '+ the question'],
			metrics: { glucose: '?', urine: 'glucose present' },
			scene: { entities: puzzle() }
		},
		{
			short: 'A steady level',
			chapter: 'explore',
			title: 'Blood glucose through a day',
			body: [
				'Glucose is the fuel your blood carries to every cell. After an overnight fast, it is typically about <b>70–100 mg/dL</b> (milligrams per decilitre), that is 3.9–5.6 mmol/L, the unit used in the UK and most of Europe.',
				'After a meal it rises as digested sugar is absorbed, often to around 130–140 mg/dL, then falls back within two to three hours. Something keeps pulling it back to the same band.'
			],
			changes: [
				'− dish',
				'+ a schematic curve of blood glucose over one day',
				'+ the typical fasting band'
			],
			metrics: { glucose: '70–100 mg/dL fasting', urine: 'none' },
			scene: { entities: day() }
		},
		{
			short: 'The islets',
			chapter: 'explore',
			title: 'Hormone islands in the pancreas',
			body: [
				'The pancreas does two jobs. Most of it makes digestive juice that flows down a duct to the intestine. Scattered through it are about 1–2 million tiny clusters of hormone cells, the <b>islets of Langerhans</b>: together only about 1–2 % of the pancreas.',
				'Each islet holds two main kinds of cell: <b>α (alpha) cells</b> that release <b>glucagon</b>, and the more numerous <b>β (beta) cells</b> that release <b>insulin</b>. Both hormones go straight into the capillaries running through the islet.'
			],
			changes: [
				'− glucose curve',
				'+ the pancreas with its duct',
				'+ a zoom into one islet: α and β cells'
			],
			metrics: { glucose: '?', urine: '?' },
			scene: { entities: islet() }
		},
		{
			short: 'Insulin',
			chapter: 'explore',
			title: 'After a meal: insulin brings it down',
			body: [
				'When glucose rises after a meal, β cells sense it and release <b>insulin</b>. Insulin lets muscle and fat cells take glucose in, and tells liver and muscle cells to link glucose into long chains of <b>glycogen</b>, a store of fuel.',
				'Glucose leaves the blood, and the level falls back. Insulin is the body’s only major hormone that lowers blood glucose.'
			],
			changes: [
				'− islet',
				'+ a gauge of blood glucose (high)',
				'+ β cells → insulin → liver, muscle and fat cells'
			],
			metrics: { glucose: 'high', urine: 'none' },
			scene: { entities: seesaw('insulin') }
		},
		{
			short: 'Glucagon',
			chapter: 'explore',
			title: 'Between meals: glucagon brings it up',
			body: [
				'Hours after eating, glucose drifts down. Now α cells release <b>glucagon</b>. It tells the liver to break its glycogen back into glucose and to make new glucose from other molecules such as amino acids. The liver releases this glucose into the blood.',
				'Insulin and glucagon pull in opposite directions, each released when the level moves its way: a pair of negative feedback loops that hold glucose in a narrow band.'
			],
			callout: {
				kind: 'tip',
				text: 'Adrenaline and cortisol also raise blood glucose, in stress. Several hormones can raise it; in practice only insulin lowers it, which is why losing insulin is so serious.'
			},
			changes: [
				'~ the gauge drops (between meals)',
				'~ α cells and glucagon replace β cells and insulin'
			],
			metrics: { glucose: 'low', urine: 'none' },
			scene: { entities: seesaw('glucagon') }
		},
		{
			short: 'Sugar in urine',
			chapter: 'derive',
			title: 'When the kidneys can’t keep up',
			body: [
				'Your kidneys filter glucose out of the blood with everything else small, then the first part of each tubule takes it all back using carrier proteins. But there are only so many carriers.',
				'Above about <b>180–200 mg/dL</b> in the blood, the <b>kidney threshold</b>, the carriers are full and glucose spills into the urine. That glucose holds water with it, so more urine is made and the person becomes thirsty: the very signs of madhumeha. Raise the glucose to see.'
			],
			changes: ['− see-saw', '+ slider: blood glucose', '+ a nephron and the kidney threshold'],
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'g', label: 'Blood glucose (mg/dL)', min: 60, max: 300, step: 10, value: 90 }
				]
			},
			metrics: gauge(90).metrics,
			scene: gauge(90).scene,
			live: (v) => {
				const g = Math.max(60, Math.min(300, Math.round(Number(v.g) / 10) * 10 || 90));
				return gauge(g);
			}
		},
		{
			short: 'Type 1 and type 2',
			chapter: 'insight',
			title: 'Two ways to lose control',
			body: [
				'In <b>diabetes mellitus</b> blood glucose stays too high. In <b>type 1</b>, the body’s own immune system destroys the β cells, so little or no insulin is made; it often begins in childhood or youth, and the person needs insulin.',
				'In <b>type 2</b>, by far the commonest, cells respond poorly to insulin (<b>insulin resistance</b>) and the β cells cannot make enough extra to overcome it. Family history, excess weight around the waist and inactivity raise the risk. It is treated with diet, exercise, medicines and sometimes insulin.'
			],
			callout: {
				kind: 'warn',
				text: 'Eating sweets does not cause type 1 diabetes, and type 2 is not simply “too much sugar”. Both have many causes, and nobody should be blamed for either.'
			},
			changes: ['− slider and nephron', '+ a table comparing type 1 and type 2'],
			metrics: { glucose: 'stays high', urine: 'often present' },
			scene: { entities: types() }
		},
		{
			short: 'How we know',
			chapter: 'prove',
			title: 'From a dog in 1889 to a boy in 1922',
			body: [
				'In 1889, Joseph von Mering and Oskar Minkowski removed a dog’s pancreas and found that it developed diabetes: the pancreas made something that controlled glucose. In 1921 in Toronto, Frederick Banting and Charles Best extracted that something, <b>insulin</b>.',
				'In January 1922, 14-year-old Leonard Thompson, close to death from type 1 diabetes, became the first person treated with it. Before insulin, type 1 diabetes was usually fatal; today insulin is made by genetically modified microbes.'
			],
			changes: ['− table', '+ a timeline: 1889, 1921, 1922, 1982'],
			metrics: { glucose: '?', urine: '?' },
			scene: { entities: timeline() }
		},
		{
			short: 'India’s numbers',
			chapter: 'insight',
			title: 'A very large number of people',
			body: [
				'The ICMR-INDIAB study, published in 2023, estimated that about <b>101 million</b> people in India were living with diabetes in 2021, and about 136 million more had <b>prediabetes</b>: glucose higher than typical but not yet in the diabetes range.',
				'Doctors usually diagnose diabetes from a fasting glucose of 126 mg/dL (7.0 mmol/L) or more on repeat tests, or from an HbA1c test, which shows the average level over about three months.'
			],
			callout: {
				kind: 'tip',
				text: 'Type 2 often has no symptoms for years. A simple blood test finds it early, when changes in food and activity help most.'
			},
			changes: ['− timeline', '+ bars: people in India with diabetes and with prediabetes'],
			metrics: { glucose: '≥ 126 mg/dL fasting', urine: '?' },
			scene: { entities: india() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Fasting blood glucose is typically about <b>70–100 mg/dL</b> (3.9–5.6 mmol/L).</li><li>In the <b>islets of Langerhans</b>, <b>β cells</b> make <b>insulin</b> (lowers glucose: uptake, glycogen storage) and <b>α cells</b> make <b>glucagon</b> (raises it: glycogen breakdown, new glucose).</li><li>Above the <b>kidney threshold</b>, about 180–200 mg/dL, glucose spills into urine and takes water with it.</li><li><b>Type 1</b>: β cells destroyed, insulin needed. <b>Type 2</b>: <b>insulin resistance</b>, the large majority of cases.</li></ul>',
				'A person with diabetes who checks glucose with a finger-prick meter is doing by hand what the islets once did automatically.'
			],
			callout: {
				kind: 'next',
				text: 'Next: adrenaline, cortisol, and why fear gives you goosebumps.'
			},
			changes: ['− bars', '+ the glucose gauge with its two hormones, as a revision card'],
			metrics: { glucose: '70–100 mg/dL fasting', urine: 'none' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A person skips lunch and goes for a long walk. Which hormone keeps their blood glucose from falling too low?',
			choices: [
				{ text: 'Insulin, from β cells' },
				{ text: 'Glucagon, from α cells', correct: true },
				{ text: 'Thyroxine, from the thyroid' },
				{ text: 'ADH, from the pituitary' }
			],
			explain:
				'Falling glucose triggers glucagon, which makes the liver release glucose from glycogen and make new glucose.'
		},
		{
			kind: 'number',
			question:
				'A UK lab reports a fasting glucose of 7 mmol/L. About how many mg/dL is that? (1 mmol/L of glucose ≈ 18 mg/dL)',
			answer: 126,
			tolerance: 2,
			unit: 'mg/dL',
			explain: '$7 \\times 18 = 126$ mg/dL, the usual fasting cut-off for diagnosing diabetes.'
		},
		{
			kind: 'choice',
			question: 'Why does a person with very high blood glucose pass more urine and feel thirsty?',
			choices: [
				{ text: 'Insulin makes the kidneys leak water' },
				{ text: 'They drink more because sugar tastes salty' },
				{ text: 'Glucose spills into the urine and holds water with it', correct: true }
			],
			explain:
				'Above the kidney threshold the carriers are full; the extra glucose in the tubule keeps water in the urine, so the body loses water and thirst follows.'
		},
		{
			kind: 'choice',
			question: 'In type 2 diabetes, what is usually the main problem at first?',
			choices: [
				{ text: 'Cells respond poorly to the insulin that is there', correct: true },
				{ text: 'The immune system has destroyed all the β cells' },
				{ text: 'The pancreas makes too much glucagon and no insulin at all' }
			],
			explain:
				'Type 2 begins with insulin resistance; β-cell destruction by the immune system is type 1.'
		}
	]
};

export default lesson;
