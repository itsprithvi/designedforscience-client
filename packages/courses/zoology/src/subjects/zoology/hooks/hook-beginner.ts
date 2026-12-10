import type { Entity, Tone } from '@dfs/engine';
import { axes, circle, group, panel, plot, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/zoology/hooks/README.md, `hook-beginner`.
 * The bio kit has no camel, so the camel is built from polygons: one
 * silhouette (body, hump, neck and head) plus four legs, drawn in local
 * units and scaled. The hump's fat is a second polygon inside the hump.
 *
 * Facts (Schmidt-Nielsen's camel studies, summarised in standard physiology
 * texts): the hump is fat, not water; fat concentrated in one place leaves
 * the rest of the skin thinly insulated, so heat leaves more easily. A camel
 * can survive losing water equal to about a quarter of its body weight;
 * people are in serious danger after losing roughly a tenth to an eighth.
 * A thirsty camel lets its body temperature swing from about 34 °C at dawn to
 * about 40–41 °C by evening (a watered camel: about 2 °C), so it sweats less.
 * Burning 1 g of fat makes about 1.1 g of water, but the extra breathing in
 * dry air loses water too, so the hump is not a useful water tank.
 * The day curves in step 5 are a smooth sketch of those ranges, not data.
 */

type Entities = Record<string, Entity>;

// ---- Camel -------------------------------------------------------------------

/** Silhouette in local units (facing right): rump, hump, neck, head, chest, belly. */
const SILHOUETTE = [
	-128, 8, -120, -5, -105, -22, -85, -30, -65, -60, -40, -88, -10, -100, 20, -95, 45, -72, 62, -40,
	80, -25, 100, -22, 118, -18, 140, -5, 162, -12, 180, -42, 190, -80, 198, -100, 214, -110, 238,
	-106, 255, -96, 258, -85, 248, -78, 225, -80, 212, -76, 206, -58, 196, -24, 178, 10, 150, 30, 120,
	40, 90, 48, 40, 52, -20, 52, -70, 48, -105, 38, -122, 22
];

/** Fat filling the hump, inside the silhouette. */
const HUMP_FAT = [
	-80, -32, -61, -58, -38, -83, -10, -94, 17, -89, 40, -69, 56, -40, 30, -31, 0, -29, -40, -29
];

/** Legs: [x of top, x of foot] in local units; tops sit inside the body. */
const LEGS: [number, number][] = [
	[-104, -108],
	[-78, -76],
	[86, 90],
	[112, 118]
];

const S = 0.82;

function place(pts: number[], cx: number, cy: number): number[] {
	return pts.map((v, i) => Number(((i % 2 === 0 ? cx : cy) + v * S).toFixed(1)));
}

interface CamelOpts {
	/** 0–1: how strongly the fat in the hump shows. */
	fat?: number;
	/** Fat drawn as a blanket under the whole skin instead of a hump. */
	blanket?: boolean;
	tone?: Tone;
}

function camel(cx: number, cy: number, o: CamelOpts = {}): Entities {
	const out: Entities = {};
	LEGS.forEach(([top, foot], i) => {
		out[`leg${i}`] = polygon(
			place([top - 13, 30, top + 13, 30, foot + 6, 192, foot - 6, 192], cx, cy),
			{ tone: 'muted', fill: 0.35, width: 2 }
		);
		out[`foot${i}`] = polygon(
			place([foot - 12, 192, foot + 12, 192, foot + 14, 199, foot - 14, 199], cx, cy),
			{ tone: 'muted', fill: 0.6, width: 1.6 }
		);
	});
	out.body = polygon(place(SILHOUETTE, cx, cy), {
		tone: o.tone ?? 'muted',
		fill: 0.22,
		width: 2.2
	});
	out.blanket = polygon(place(SILHOUETTE, cx, cy), {
		tone: 'given',
		fill: 0,
		width: 10,
		alpha: o.blanket ? 0.85 : 0
	});
	out.eye = circle(cx + 230 * S, cy - 97 * S, 3, { tone: 'ink', filled: true });
	out.fat = polygon(place(HUMP_FAT, cx, cy), {
		tone: 'given',
		fill: 0.7,
		width: 1.6,
		alpha: o.fat ?? 0
	});
	return out;
}

/** Stage-coordinate point of a local camel point. */
const at = (cx: number, cy: number, lx: number, ly: number): [number, number] => [
	cx + lx * S,
	cy + ly * S
];

const desert = (): Entities => ({
	sun: circle(70, 70, 30, { tone: 'given', filled: true }),
	dune: polygon([20, 400, 160, 385, 320, 395, 480, 380, 640, 392, 780, 384], {
		open: true,
		tone: 'given',
		width: 2.5
	})
});

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width });

// ---- Step scenes ---------------------------------------------------------------

const CX = 270;
const CY = 228;

function puzzleScene(): Entities {
	const [hx, hy] = at(CX, CY, -10, -60);
	return {
		...desert(),
		...camel(CX, CY),
		humpQ: text(hx, hy, '?', { size: 44, tone: 'unknown' }),
		q1: text(610, 150, 'What is inside', { size: 26, tone: 'unknown' }),
		q2: text(610, 185, 'the hump?', { size: 26, tone: 'unknown' }),
		days: text(610, 250, 'days of walking, no drinking', { size: 17, bold: false }),
		heat: text(610, 280, 'Thar Desert in summer', { size: 17, bold: false })
	};
}

function insideScene(inside: boolean): Entities {
	const [fx, fy] = at(CX, CY, -8, -58);
	const out: Entities = {
		...desert(),
		...camel(CX, CY, { fat: inside ? 1 : 0 }),
		look: text(610, 120, inside ? 'Inside the hump:' : 'Outside: a big lump', {
			size: 22,
			tone: inside ? 'given' : 'unknown'
		}),
		l1: text(610, 165, inside ? 'mostly fat' : 'water? fat?', { size: 26 }),
		l2: text(610, 205, inside ? 'a store of energy' : 'muscle? a stomach?', {
			size: 18,
			bold: false
		})
	};
	if (inside) {
		out.fatL = text(fx, fy, 'fat', { size: 20 });
		out.l3 = text(610, 270, 'no water tank anywhere', { size: 18, tone: 'muted', bold: false });
	}
	return out;
}

function heatScene(blanket: boolean): Entities {
	const out: Entities = {
		...desert(),
		...camel(CX, CY, { fat: blanket ? 0 : 1, blanket }),
		title: text(610, 110, blanket ? 'Fat as a blanket' : 'Fat in one hump', {
			size: 22,
			tone: 'given'
		}),
		t1: text(610, 160, blanket ? 'traps body heat' : 'the rest of the skin', {
			size: 18,
			bold: false
		}),
		t2: text(610, 190, blanket ? 'everywhere' : 'is thinly covered', { size: 18, bold: false }),
		t3: text(610, 245, blanket ? 'heat stays in' : 'heat escapes easily', {
			size: 20,
			tone: blanket ? 'error' : 'result'
		})
	};
	// Heat arrows from the belly, flank and neck; short when the blanket holds them in.
	const k = blanket ? 0.35 : 1;
	const from: [number, number, number, number][] = [
		[-40, 52, 0, 1],
		[40, 52, 0, 1],
		[-128, 8, -1, 0],
		[196, -24, 1, 0.4]
	];
	from.forEach(([lx, ly, dx, dy], i) => {
		const [x, y] = at(CX, CY, lx, ly);
		const len = 55 * k;
		out[`heat${i}`] = arrow(x, y, x + dx * len, y + dy * len, 'error', blanket ? 2 : 3.5);
	});
	return out;
}

// Step 4: water loss, % of body weight.
const GAUGE_TOP = 90;
const GAUGE_H = 260;
const GAUGE_MAX = 25;
const gy = (pct: number) => GAUGE_TOP + GAUGE_H - (pct / GAUGE_MAX) * GAUGE_H;

function humanStatus(pct: number): [string, Tone] {
	if (pct === 0) return ['fine', 'result'];
	if (pct < 5) return ['thirsty', 'given'];
	if (pct < 10) return ['weak, headache, dizzy', 'accent'];
	return ['in serious danger', 'error'];
}

function camelStatus(pct: number): [string, Tone] {
	if (pct < 10) return ['fine', 'result'];
	if (pct < 22) return ['thinner, still walking', 'given'];
	return ['near its limit', 'accent'];
}

function gauge(id: string, x: number, pct: number, name: string, status: [string, Tone]): Entities {
	return {
		[`${id}Box`]: rect(x - 35, GAUGE_TOP, 70, GAUGE_H, { tone: 'muted', fill: 0.05, width: 2 }),
		[`${id}Fill`]: rect(x - 35, gy(pct), 70, Math.max(0.5, GAUGE_H - (gy(pct) - GAUGE_TOP)), {
			tone: 'blue',
			fill: 0.45,
			width: 0
		}),
		[`${id}Name`]: text(x, 60, name, { size: 20 }),
		[`${id}Val`]: text(x, 380, `${pct} % lost`, { size: 18, tone: 'blue' }),
		[`${id}Stat`]: text(x, 412, status[0], { size: 17, tone: status[1] })
	};
}

function lossScene(pct: number): Entities {
	return {
		...gauge('hu', 230, pct, 'Person', humanStatus(pct)),
		...gauge('ca', 560, pct, 'Camel', camelStatus(pct)),
		huLim: segment(180, gy(11), 280, gy(11), { tone: 'error', width: 2.5, dashed: true }),
		huLimL: text(120, gy(11), 'danger', { size: 15, tone: 'error' }),
		huLimL2: text(120, gy(11) + 20, 'about 10–12 %', { size: 14, tone: 'error', bold: false }),
		caLim: segment(510, gy(25), 610, gy(25), { tone: 'accent', width: 2.5, dashed: true }),
		caLimL: text(690, gy(25) + 2, 'survives about 25 %', { size: 15, tone: 'accent' }),
		scale: text(400, 230, 'water lost, as % of body weight', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

// Step 5: body temperature through one day (a sketch of the measured ranges).
const DAY = { x: 90, y: 70, w: 430, h: 280, xmin: 0, xmax: 24, ymin: 33, ymax: 42 };

function dayCurve(min: number, max: number): number[] {
	const pts: number[] = [];
	for (let h = 0; h <= 24; h += 1) {
		// Coolest near 6 am, warmest near 6 pm.
		const t = (min + max) / 2 - ((max - min) / 2) * Math.cos(((h - 6) / 24) * 2 * Math.PI);
		pts.push(h, Number(t.toFixed(2)));
	}
	return pts;
}

function tempScene(thirsty: boolean): Entities {
	const [min, max] = thirsty ? [34, 40.5] : [36, 38];
	return {
		ax: axes(DAY, { xstep: 6, ystep: 1, xlabel: 'hour of the day', ylabel: '°C' }),
		human: plot(DAY, [0, 37, 24, 37], { tone: 'muted', dashed: true, width: 2.5 }),
		camelT: plot(DAY, dayCurve(min, max), { tone: thirsty ? 'error' : 'blue', width: 3.5 }),
		humanL: text(660, 120, 'person: about 37 °C', { size: 17, tone: 'muted' }),
		camelL: text(660, 170, thirsty ? 'thirsty camel:' : 'camel with water:', {
			size: 18,
			tone: thirsty ? 'error' : 'blue'
		}),
		camelL2: text(660, 200, thirsty ? 'about 34 → 40.5 °C' : 'about 36 → 38 °C', {
			size: 18,
			tone: thirsty ? 'error' : 'blue'
		}),
		why1: text(660, 260, thirsty ? 'stores heat by day,' : 'sweats to stay cool', {
			size: 16,
			bold: false
		}),
		why2: text(660, 286, thirsty ? 'loses it at night:' : 'by day', { size: 16, bold: false }),
		why3: text(660, 312, thirsty ? 'less sweat, less water' : '', {
			size: 16,
			tone: 'result'
		}),
		sketch: text(305, 410, 'a sketch of measured ranges', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

function fatWaterScene(): Entities {
	const [nx, ny] = at(CX - 80, CY, 258, -88);
	return {
		...camel(CX - 80, CY, { fat: 1 }),
		breath: arrow(nx + 6, ny, nx + 60, ny - 30, 'blue', 3),
		breathL: text(nx + 40, ny - 60, 'water vapour out', { size: 15, tone: 'blue' }),
		sums: panel(
			450,
			170,
			320,
			[
				'fat + oxygen → $\\ce{CO2}$ + water',
				'1 g of fat → about 1.1 g water',
				'but more oxygen = more breaths',
				'each breath out loses water'
			],
			{ size: 16, lineH: 40 }
		)
	};
}

// ---- Recap: module cards ---------------------------------------------------------

function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[],
	hook: string[]
): Entities {
	const w = 220;
	const h = 160;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 38, cx - w / 2, top + 38],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 19, num, { size: 20 })
	};
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, top + 60 + i * 22, t, { size: 16 });
	});
	const hy = top + 60 + title.length * 22 + 12;
	hook.forEach((t, i) => {
		out[`${id}h${i}`] = text(cx, hy + i * 21, t, { size: 15, bold: false });
	});
	return out;
}

const recapScene = (): Entities => ({
	...moduleCard(
		'm00',
		150,
		40,
		'teal',
		'00',
		['The animal', 'kingdom'],
		['how animals', 'are sorted']
	),
	...moduleCard(
		'm01',
		400,
		40,
		'given',
		'01',
		['Food and', 'digestion'],
		['how food', 'becomes you']
	),
	...moduleCard(
		'm02',
		650,
		40,
		'error',
		'02',
		['Breath, blood', 'and kidneys'],
		['what keeps you', 'running']
	),
	...moduleCard(
		'm03',
		275,
		240,
		'unknown',
		'03',
		['Movement, nerves', 'and senses'],
		['how you are', 'controlled']
	),
	...moduleCard(
		'm04',
		525,
		240,
		'result',
		'04',
		['Growing up and', 'staying well'],
		['growth and', 'defence']
	)
});

// ---- Lesson ----------------------------------------------------------------------

const UNKNOWN = { hump: '?', loss: '?', temp: '?' };
const FAT = { hump: 'fat', loss: '?', temp: '?' };
const LOSS = { hump: 'fat', loss: 'about 25 %', temp: '?' };
const ALL = { hump: 'fat', loss: 'about 25 %', temp: '34–40.5 °C' };

const hook: LessonInput = {
	id: 'hook-beginner',
	title: "What is inside a camel's hump?",
	summary:
		'A camel crosses the Thar for days without a drink. Is its hump a water tank, or something else?',
	level: 'beginner',
	minutes: 3,
	requires: [],
	version: 1,
	goals: [],
	metrics: [
		{ key: 'hump', label: 'Hump holds' },
		{ key: 'loss', label: 'Water loss it survives' },
		{ key: 'temp', label: 'Thirsty body temp.' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'Days without a drink',
			body: [
				'A camel carries a load across the Thar Desert in summer. It walks for days without drinking, in heat that would leave you desperate for water within hours.',
				'Everyone points to the hump. <b>What is inside it?</b>'
			],
			changes: ['+ desert', '+ camel', '+ question'],
			metrics: UNKNOWN,
			scene: { entities: puzzleScene() }
		},
		{
			short: 'Look inside',
			chapter: 'explore',
			title: 'Not a water tank',
			body: [
				'Most people guess water. Switch to <b>Inside</b>. The hump is mostly <b>fat</b>: a store of energy the camel can live on when food is scarce.',
				'A well-fed camel has a firm, upright hump. After weeks of hard travel on little food, the fat is used up and the hump shrinks and can flop to one side.'
			],
			changes: ['+ toggle', '~ hump: cut open', '+ fat'],
			metrics: UNKNOWN,
			interact: {
				kind: 'toggle',
				key: 'view',
				label: 'Hump',
				value: 'outside',
				options: [
					{ value: 'outside', label: 'Outside' },
					{ value: 'inside', label: 'Inside' }
				]
			},
			scene: { entities: insideScene(false) },
			live: (v) => {
				const inside = String(v.view) === 'inside';
				return { scene: { entities: insideScene(inside) }, metrics: inside ? FAT : UNKNOWN };
			}
		},
		{
			short: 'Why one lump?',
			chapter: 'insight',
			title: 'Fat in one place keeps the camel cool',
			body: [
				'Fat is a good insulator: it slows heat flowing out through the skin. Many animals keep their fat as a layer under the whole skin. Switch between the two and watch the heat.',
				'Packing the fat into <b>one hump on the back</b> leaves the rest of the body thinly covered, so heat escapes more easily from the belly, sides and legs.'
			],
			changes: ['+ toggle', '+ heat arrows', '~ fat: blanket or hump'],
			metrics: FAT,
			interact: {
				kind: 'toggle',
				key: 'fat',
				label: 'Fat',
				value: 'blanket',
				options: [
					{ value: 'blanket', label: 'Under all the skin' },
					{ value: 'hump', label: 'In one hump' }
				]
			},
			scene: { entities: heatScene(true) },
			live: (v) => ({ scene: { entities: heatScene(String(v.fat) !== 'hump') } })
		},
		{
			short: 'Losing water',
			chapter: 'explore',
			title: 'Who copes with drying out?',
			body: [
				'So where does the camel keep its water? Nowhere special. Its trick is <b>tolerating</b> water loss. Drag the slider to dry out a person and a camel by the same share of body weight.',
				'A person is in serious danger after losing roughly a tenth of their weight as water. A camel can lose about <b>a quarter</b> and recover, drinking around 100 litres within minutes. It takes the water mostly from its tissues and keeps its blood fluid enough to carry heat to the skin.'
			],
			changes: ['− camel', '+ two gauges', '+ slider'],
			metrics: FAT,
			interact: {
				kind: 'slider',
				controls: [{ key: 'pct', label: 'Water lost (%)', min: 0, max: 25, step: 1, value: 0 }]
			},
			scene: { entities: lossScene(0) },
			live: (v) => {
				const pct = Math.min(25, Math.max(0, Math.round(Number(v.pct))));
				return { scene: { entities: lossScene(pct) }, metrics: pct >= 20 ? LOSS : FAT };
			}
		},
		{
			short: 'Hot by day',
			chapter: 'explore',
			title: 'A body that is allowed to warm up',
			body: [
				'You hold your body near 37 °C and sweat to stay there. A camel with plenty of water does much the same. Switch to the <b>thirsty</b> camel.',
				'Short of water, it lets its body cool to about 34 °C overnight and warm to about 40–41 °C by evening before it sweats much. It stores the day’s heat and loses it in the cold night air, <b>saving the water</b> that sweating would cost.'
			],
			changes: ['− gauges', '+ temperature graph', '+ toggle'],
			metrics: LOSS,
			interact: {
				kind: 'toggle',
				key: 'camel',
				label: 'Camel',
				value: 'watered',
				options: [
					{ value: 'watered', label: 'With water' },
					{ value: 'thirsty', label: 'Thirsty' }
				]
			},
			scene: { entities: tempScene(false) },
			live: (v) => {
				const thirsty = String(v.camel) === 'thirsty';
				return { scene: { entities: tempScene(thirsty) }, metrics: thirsty ? ALL : LOSS };
			}
		},
		{
			short: 'Fat into water?',
			chapter: 'derive',
			title: 'Does burning fat make water?',
			body: [
				'It does. When cells burn fat with oxygen, they make carbon dioxide and water: about 1.1 g of water for every gram of fat.',
				'But burning it needs oxygen, so the camel breathes more, and <b>every breath out carries water vapour</b> from the moist lungs into the dry desert air. The water lost this way roughly cancels, or even outweighs, the water gained, so the hump is a fuel store, not a useful water supply.'
			],
			callout: {
				kind: 'warn',
				text: '"A camel’s hump stores water" is a myth. The hump is fat. Camels survive the desert by losing little water and tolerating heavy water loss, not by carrying a tank.'
			},
			changes: ['− graph', '+ camel with fat', '+ breath arrow', '+ panel'],
			metrics: ALL,
			scene: { entities: fatWaterScene() }
		},
		{
			short: 'Your Beginner path',
			chapter: 'recap',
			title: 'What this layer will teach you',
			body: [
				'To answer the camel puzzle you used food as fuel, water balance, sweating and body temperature. The Beginner layer builds each of these properly: how animals are built and sorted (00), how food becomes you (01), how blood, lungs and kidneys keep you running (02), how nerves and hormones control you (03), and how bodies grow and defend themselves (04).',
				'<b>Every animal body is a set of solutions to the same problems: fuel, water, heat and control.</b>'
			],
			callout: {
				kind: 'next',
				text: 'Start with the question under all of it: what makes an animal an animal?'
			},
			changes: ['− camel', '+ module cards'],
			metrics: ALL,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'After a long trek with little food, a camel’s hump has shrunk and flopped to one side. What has it used up?',
			choices: [
				{ text: 'The water stored in the hump' },
				{ text: 'The fat stored in the hump', correct: true },
				{ text: 'Its spare stomach' },
				{ text: 'The muscle that holds the hump up' }
			],
			explain:
				'The hump is a fat store; when the camel burns that fat for energy, the hump gets smaller and softer.'
		},
		{
			kind: 'choice',
			question: 'How does keeping its fat in one hump help a camel in hot weather?',
			choices: [
				{ text: 'The hump soaks up water from the air' },
				{ text: 'The hump shades the camel’s back from the sun, and that is all' },
				{
					text: 'The rest of the skin has little insulating fat, so heat escapes more easily',
					correct: true
				}
			],
			explain:
				'Fat insulates; gathering it in one place leaves most of the body surface free to lose heat.'
		},
		{
			kind: 'number',
			question:
				'A 400 kg camel can survive losing water equal to about 25 % of its body weight. About how many kilograms of water is that?',
			answer: 100,
			tolerance: 5,
			unit: 'kg',
			explain: '25 % of 400 kg is 400 × 0.25 = 100 kg of water, far more than a person could lose.'
		}
	]
};

export default hook;
