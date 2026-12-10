import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: why paddy is grown in flooded fields (curriculum/botany/cases/README.md, row 5).
 * Uses plant-respiration (roots respire and need oxygen; waterlogged roots
 * run short), inside-roots-stems-leaves (inside a root: cortex, the central
 * xylem and phloem) and food-chains-and-webs (decomposers break down
 * dead matter).
 *
 * Facts checked: oxygen diffuses about 10,000 times more slowly in water
 * than in air (Colmer 2003, Plant Cell Environ. 26: 17; Armstrong 1979).
 * Rice roots, stems and leaf sheaths have aerenchyma, large air spaces
 * formed in the cortex, which carry oxygen from the shoot down to the
 * roots; some of it leaks from the root into the mud round it. Wheat forms
 * far less aerenchyma and is badly damaged by days of waterlogging (Colmer
 * & Voesenek 2009; Setter & Waters 2003). Standing water stops many weeds
 * from germinating and establishing. In flooded, airless mud, microbes
 * (archaea called methanogens) break down dead matter and release methane;
 * flooded rice fields are a major human-made methane source (IPCC AR6).
 * Rice can be grown without standing water (aerobic or upland rice).
 * Alternate wetting and drying (AWD): let the water drop to about 15 cm
 * below the soil surface, then re-flood; it saves about 15–30 % of
 * irrigation water without lowering yield when done well, and cuts methane
 * (IRRI; Bouman & Tuong 2001; Lampayan et al. 2015). Water use: on average
 * about 2,500 L of water (rain plus irrigation) per kg of rough rice, with
 * a wide range (Bouman 2009, IRRI Rice Today "How much water does rice
 * use?"). README anchors (verify) confirmed: AWD 15–30 %; 2,500–5,000 L is
 * kept as "about 2,500 L on average, ranging widely".
 *
 * Built from generic shapes: rice and wheat plants, flooded and drained
 * soil, soil pores magnified, root cross-sections with and without
 * aerenchyma, oxygen path, weeds, methane bubbles, AWD water-level graph.
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A tuft of grass leaves (rice or wheat) on a soil line at y = g. */
function tuft(
	id: string,
	cx: number,
	g: number,
	o: { tone?: Tone; fade?: boolean; ear?: boolean } = {}
): Entities {
	const tone = o.tone ?? 'result';
	const e: Entities = {};
	const leaves = [-38, -20, -6, 8, 22, 40];
	leaves.forEach((dx, i) => {
		const h = 150 - Math.abs(dx) * 1.2;
		const droop = o.fade ? dx * 1.8 : dx * 0.9;
		e[`${id}L${i}`] = polygon([cx - 3, g, cx + droop, g - h, cx + 3, g], {
			tone,
			fill: o.fade ? 0.2 : 0.45,
			width: 1.5
		});
	});
	if (o.ear) {
		e[`${id}Stalk`] = segment(cx, g, cx + 3, g - 140, { tone, width: 2 });
		e[`${id}Ear`] = polygon(ell(cx + 4, g - 160, 7, 22, 10), {
			tone: 'given',
			fill: o.fade ? 0.2 : 0.6,
			width: 1.5
		});
	}
	[-26, -14, -4, 6, 16, 28].forEach((dx, i) => {
		e[`${id}R${i}`] = segment(cx, g + 2, cx + dx, g + 70 - Math.abs(dx), {
			tone: o.fade ? 'error' : 'muted',
			width: 2,
			dashed: o.fade
		});
	});
	return e;
}

/** A field in section: soil below y = g, optional standing water above it. */
function field(id: string, x0: number, w: number, g: number, water: boolean): Entities {
	return {
		[`${id}Soil`]: rect(x0, g, w, 90, { tone: 'accent', fill: 0.2, width: 0 }),
		[`${id}Water`]: rect(x0, g - 30, w, 30, {
			tone: 'blue',
			fill: 0.25,
			width: 0,
			alpha: water ? 1 : 0
		}),
		[`${id}Line`]: segment(x0, g, x0 + w, g, { tone: 'accent', width: 2 })
	};
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...field('a', 40, 330, 300, true),
		...tuft('rice', 205, 300),
		riceL: text(205, 420, 'rice: flooded for weeks, thriving', { size: 16 }),
		...field('b', 430, 330, 300, true),
		...tuft('wheat', 595, 300, { fade: true, ear: true }),
		wheatL: text(595, 420, 'wheat: roots waterlogged, dying', { size: 16, tone: 'error' }),
		q: text(400, 70, 'why can rice stand in water? ?', { size: 20, tone: 'unknown' })
	};
}

// ── Step 2: soil pores ───────────────────────────────────────────────────────
const GRAINS: [number, number, number][] = [
	[-55, -50, 26],
	[5, -60, 22],
	[58, -35, 24],
	[-62, 10, 22],
	[-5, 0, 26],
	[52, 30, 22],
	[-35, 58, 22],
	[25, 62, 20]
];
function pores(cx: number, cy: number, flooded: boolean): Entities {
	const e: Entities = {
		[`zone${cx}`]: polygon(ell(cx, cy, 110, 110, 28), {
			tone: flooded ? 'blue' : 'muted',
			fill: flooded ? 0.25 : 0.03,
			width: 2
		})
	};
	GRAINS.forEach(([dx, dy, r], i) => {
		e[`gr${cx}_${i}`] = polygon(ell(cx + dx, cy + dy, r, r * 0.85, 10), {
			tone: 'accent',
			fill: 0.45,
			width: 1.5
		});
	});
	const ox: [number, number][] = [
		[-25, -28],
		[32, -5],
		[-30, 32],
		[25, 30],
		[-82, -15],
		[80, -5]
	];
	ox.forEach(([dx, dy], i) => {
		e[`ox${cx}_${i}`] = circle(cx + dx, cy + dy, 5, {
			tone: 'error',
			filled: true,
			alpha: !flooded || i < 1 ? 1 : 0
		});
	});
	return e;
}
function poreStep(): Entities {
	return {
		...pores(190, 200, false),
		dL: text(190, 345, 'drained: air between grains', { size: 16 }),
		...pores(560, 200, true),
		fL: text(560, 345, 'flooded: water fills the gaps', { size: 16, tone: 'blue' }),
		fact: text(400, 395, 'oxygen moves about 10,000 times more slowly through water than air', {
			size: 15,
			tone: 'error'
		}),
		zoom: text(400, 60, 'soil, much magnified; red dots: oxygen', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 3: aerenchyma ───────────────────────────────────────────────────────
function rootSection(cx: number, cy: number, airy: boolean): Entities {
	const e: Entities = {
		[`rs${cx}`]: polygon(ell(cx, cy, 120, 120, 32), { tone: 'teal', fill: 0.15, width: 3 }),
		[`st${cx}`]: polygon(ell(cx, cy, 34, 34, 18), { tone: 'blue', fill: 0.3, width: 2 })
	};
	if (airy) {
		for (let i = 0; i < 10; i++) {
			const a0 = (i / 10) * Math.PI * 2 + 0.08;
			const a1 = ((i + 1) / 10) * Math.PI * 2 - 0.08;
			const r0 = 48;
			const r1 = 100;
			const pts: number[] = [];
			for (const [r, a] of [
				[r0, a0],
				[r1, a0],
				[r1, (a0 + a1) / 2],
				[r1, a1],
				[r0, a1]
			] as [number, number][])
				pts.push(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r));
			e[`air${cx}_${i}`] = polygon(pts, { tone: 'muted', fill: 0, width: 1.5 });
		}
	} else {
		for (let i = 0; i < 14; i++) {
			const a = (i / 14) * Math.PI * 2;
			for (const r of [55, 80, 104]) {
				const k = `c${cx}_${i}_${r}`;
				e[k] = circle(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 10, {
					tone: 'teal'
				});
			}
		}
	}
	return e;
}
function aerenchyma(): Entities {
	return {
		...rootSection(200, 200, true),
		rL: text(200, 350, 'rice root: big air spaces', { size: 16, tone: 'result' }),
		airL: text(200, 40, 'aerenchyma: air channels in the cortex', { size: 15 }),
		airA: segment(200, 52, 225, 120, { tone: 'ink', width: 1.5 }),
		stL: text(200, 380, 'xylem and phloem in the centre', { size: 14, tone: 'blue', bold: false }),
		...rootSection(580, 200, false),
		wL: text(580, 350, 'wheat root: cortex packed with cells', { size: 16 }),
		note: text(400, 418, 'cross-sections, simplified and not to scale', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 4: rice or wheat ────────────────────────────────────────────────────
function compare(kind: 'rice' | 'wheat') {
	const rice = kind === 'rice';
	const e: Entities = {
		...field('a', 40, 420, 290, true),
		...tuft('p', 250, 290, { fade: !rice, ear: !rice })
	};
	const path: [number, number][] = [
		[330, 95],
		[262, 170],
		[254, 260],
		[254, 320],
		[262, 355]
	];
	path.slice(0, -1).forEach(([x, y], i) => {
		const [nx, ny] = path[i + 1]!;
		const on = rice || i < 2;
		e[`o${i}`] = segment(x, y, nx, ny, {
			tone: 'error',
			width: 3,
			arrow: i === path.length - 2 || (!rice && i === 1) ? 'end' : undefined,
			dashed: !on,
			alpha: on ? 1 : 0.25
		});
	});
	e.oL = text(350, 75, 'oxygen from the air and leaves', { size: 15, tone: 'error' });
	e.info = panel(
		500,
		110,
		275,
		rice
			? [
					'air channels run from leaf',
					'through stem to root tips',
					'roots respire normally',
					'some oxygen leaks to the mud'
				]
			: [
					'few air channels',
					'oxygen cannot reach the roots',
					'roots cannot respire properly',
					'roots die, plant wilts'
				],
		{
			title: rice ? 'Rice in flooded soil' : 'Wheat in flooded soil',
			size: 16,
			lineH: 34,
			highlight: 2
		}
	);
	return {
		scene: { entities: e },
		metrics: { o2: rice ? 'piped down' : 'too little', roots: rice ? 'respiring' : 'dying' }
	};
}

// ── Step 5: why flood at all ─────────────────────────────────────────────────
function whyFlood(): Entities {
	const e: Entities = {
		...field('a', 40, 440, 260, true),
		...tuft('p', 150, 260),
		...tuft('q', 330, 260),
		weedL: text(240, 395, 'weed seeds in the mud: no oxygen, few sprout', { size: 15 })
	};
	[
		[230, 300],
		[260, 320],
		[420, 305]
	].forEach(([x, y], i) => {
		e[`seed${i}`] = polygon(ell(x!, y!, 7, 4, 8), { tone: 'muted', fill: 0.6, width: 1 });
	});
	[
		[100, 215],
		[220, 200],
		[280, 225],
		[410, 210],
		[450, 190]
	].forEach(([x, y], i) => {
		e[`ch4_${i}`] = circle(x!, y!, 6, { tone: 'muted', dashed: true });
	});
	e.ch4L = text(260, 75, 'methane bubbles from the mud', { size: 15, tone: 'muted' });
	e.info = panel(
		510,
		90,
		265,
		['water stops many weeds', 'decomposers in airless mud', 'make methane, a', 'greenhouse gas'],
		{
			title: 'What flooding does',
			size: 16,
			lineH: 34,
			highlight: 0
		}
	);
	return e;
}

// ── Step 6: wetting and drying ───────────────────────────────────────────────
function awd(): Entities {
	const X0 = 130;
	const W = 370;
	const Y0 = 200; // soil surface
	const k = 6; // px per cm
	const lvl: number[] = [];
	const cm = [5, 5, -2, -9, -15, 5, 5, -3, -10, -15, 5, 5, -4, -12];
	cm.forEach((c, i) =>
		lvl.push(Math.round(X0 + (i / (cm.length - 1)) * W), Math.round(Y0 - c * k))
	);
	return {
		soil: rect(X0, Y0, W, 130, { tone: 'accent', fill: 0.15, width: 0 }),
		surf: segment(X0, Y0, X0 + W, Y0, { tone: 'accent', width: 2 }),
		surfL: text(X0 - 8, Y0, 'soil surface', {
			size: 14,
			anchor: 'end',
			tone: 'accent',
			bold: false
		}),
		level: polygon(lvl, { tone: 'blue', width: 3, open: true }),
		limit: segment(X0, Y0 + 15 * k, X0 + W, Y0 + 15 * k, {
			tone: 'error',
			width: 1.5,
			dashed: true
		}),
		limitL: text(X0 + W / 2, Y0 + 15 * k + 22, '15 cm below the surface: re-flood', {
			size: 14,
			tone: 'error'
		}),
		lvlL: text(X0 + W / 2, 120, 'water level over a few weeks (a sketch)', {
			size: 15,
			tone: 'blue'
		}),
		info: panel(
			530,
			90,
			245,
			['saves about 15–30 %', 'of irrigation water', 'yield held when done well', 'less methane'],
			{
				title: 'Wet, dry, wet again',
				size: 16,
				lineH: 34,
				highlight: 0
			}
		),
		water: text(400, 410, 'rice uses about 2,500 L of water per kg of grain on average', {
			size: 15
		})
	};
}

const RULES = [
	'Roots respire: they need oxygen',
	'Flooded soil: oxygen barely gets in',
	'Rice: aerenchyma pipes air to roots',
	'Flooding stops many weeds; mud makes methane',
	'Wetting and drying saves water'
];

const study: CaseStudyInput = {
	category: 'farm',
	uses: ['plant-respiration', 'inside-roots-stems-leaves', 'food-chains-and-webs'],
	lesson: {
		id: 'monsoon-paddy',
		title: 'Why paddy is grown in flooded fields',
		summary:
			'In the monsoon, rice seedlings stand for weeks in flooded fields that would kill a wheat crop. Find the air pipes inside a rice plant, why farmers flood at all, and how they now save water.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'o2', label: 'Oxygen to roots' },
			{ key: 'roots', label: 'Roots' }
		],
		steps: [
			{
				short: 'A field of water',
				chapter: 'problem',
				title: 'How does rice survive standing in water?',
				body: [
					'After the monsoon rains, farmers transplant rice seedlings into fields covered with a few centimetres of standing water. The rice grows there happily for weeks.',
					'Flood a wheat field like that for several days and the crop is badly damaged, often killed. <b>What can rice do that wheat cannot?</b>'
				],
				changes: ['+ a flooded rice field', '+ a flooded wheat field'],
				metrics: { o2: '?', roots: '?' },
				scene: { entities: opening() }
			},
			{
				short: 'Air in the soil',
				chapter: 'derive',
				title: 'Water squeezes the air out of soil',
				body: [
					'Roots are living cells. They <b>respire</b> all the time, and for that they need oxygen. In drained soil they take it from the air in the gaps between soil grains.',
					'Flood the field and water fills those gaps. Oxygen moves about 10,000 times more slowly through water than through air, so the roots of most crops soon run short.'
				],
				changes: ['− the fields', '+ soil grains, drained and flooded, much magnified'],
				metrics: { o2: 'barely gets in', roots: 'need oxygen' },
				scene: { entities: poreStep() }
			},
			{
				short: 'Pipes of air',
				chapter: 'derive',
				title: 'Rice roots are full of air channels',
				body: [
					'Cut across a rice root and the cortex, the wide layer around the central xylem and phloem, is full of large air spaces. These large air channels are called <b>aerenchyma</b>.',
					'They run from the leaves, down the stem, to the root tips. A wheat root’s cortex is packed with cells and forms far less of it.'
				],
				changes: ['− the soil grains', '+ a rice root and a wheat root, cut across'],
				metrics: { o2: '?', roots: 'rice: hollow cortex' },
				scene: { entities: aerenchyma() }
			},
			{
				short: 'Rice or wheat',
				chapter: 'explore',
				title: 'Follow the oxygen down',
				body: [
					'Switch between rice and wheat in the same flooded field.',
					'In rice, oxygen taken in by the leaves travels down the aerenchyma to the roots, so they keep respiring; some even leaks out into the mud. In wheat, oxygen cannot get down, the roots cannot respire properly, and they start to die.'
				],
				changes: ['− the sections', '+ a plant in flooded soil you choose', '+ the oxygen path'],
				metrics: compare('rice').metrics,
				interact: {
					kind: 'toggle',
					key: 'crop',
					label: 'Crop',
					value: 'rice',
					options: [
						{ value: 'rice', label: 'Rice' },
						{ value: 'wheat', label: 'Wheat' }
					]
				},
				scene: compare('rice').scene,
				live: (v) => compare(String(v.crop) === 'wheat' ? 'wheat' : 'rice')
			},
			{
				short: 'Why flood at all',
				chapter: 'insight',
				title: 'The water is for the weeds',
				body: [
					'Rice survives flooding; its weeds mostly do not. Many weed seeds in the mud cannot germinate without oxygen, and the young weeds that do are drowned. Standing water is a weedkiller that costs nothing.',
					'The airless mud has a cost. <b>Decomposers</b> there break down dead roots and straw without oxygen, and microbes called methanogens turn the products into <b>methane</b>, a greenhouse gas.'
				],
				changes: ['− the oxygen path', '+ weed seeds in the mud', '+ methane bubbles rising'],
				metrics: { o2: 'piped down', roots: 'respiring' },
				scene: { entities: whyFlood() }
			},
			{
				short: 'Saving water',
				chapter: 'insight',
				title: 'Wet, dry, wet again',
				body: [
					'Rice is thirsty: on average about 2,500 L of water (rain plus irrigation) for each kilogram of grain, with a wide range between farms.',
					'In <b>alternate wetting and drying</b>, farmers let the water sink to about 15 cm below the soil surface, then flood again. Done well, it saves about 15–30 % of irrigation water without lowering the yield, and makes less methane.'
				],
				callout: {
					kind: 'warn',
					text: 'Rice does not need to stand in water to grow. It tolerates flooding because of its aerenchyma. Upland and aerobic rice are grown in fields that are never flooded.'
				},
				changes: ['− the field', '+ the water level rising and falling', '+ what it saves'],
				metrics: { o2: 'piped down', roots: 'respiring' },
				scene: { entities: awd() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Roots <b>respire</b> and need oxygen; flooded soil lets almost none reach them.</li><li>Rice has <b>aerenchyma</b>: air channels in the cortex that carry oxygen from leaves to roots. Wheat has far less.</li><li>Flooding is mainly for weeds; <b>decomposers</b> in the airless mud make methane.</li><li>Alternate wetting and drying saves about 15–30 % of irrigation water.</li><li>Botany used: plant respiration; inside roots, stems and leaves; food chains and webs.</li></ul>'
				],
				changes: ['− the graph', '+ the rules'],
				metrics: { o2: 'piped down', roots: 'respiring' },
				scene: {
					entities: {
						...field('a', 40, 250, 300, true),
						...tuft('rice', 165, 300),
						rules: panel(320, 90, 455, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A pot plant’s saucer is kept full of water for two weeks and the plant wilts. Rice in a flooded field does not. Why the difference?',
				choices: [
					{ text: 'Rice roots do not need oxygen' },
					{ text: 'Rice has air channels that carry oxygen down to its roots', correct: true },
					{ text: 'Rice gets its oxygen from the water by photosynthesis in the roots' }
				],
				explain:
					'All roots respire; rice’s aerenchyma supplies the oxygen that waterlogged soil cannot.'
			},
			{
				kind: 'choice',
				question: 'What is the main reason farmers keep standing water on a paddy field?',
				choices: [
					{ text: 'Rice cannot grow at all without standing water' },
					{ text: 'The water feeds the rice through its leaves' },
					{ text: 'Standing water keeps many weeds from sprouting and growing', correct: true },
					{ text: 'It stops the rice from respiring' }
				],
				explain:
					'Rice tolerates the flood while many weeds cannot; rice can be grown unflooded, with more weeding.'
			},
			{
				kind: 'choice',
				question: 'Why do flooded paddy fields give off methane?',
				choices: [
					{ text: 'Rice leaves make methane by photosynthesis' },
					{
						text: 'Microbes in the airless mud break down dead plant matter without oxygen',
						correct: true
					},
					{ text: 'The irrigation water contains dissolved methane' }
				],
				explain:
					'Without oxygen, decomposers break down remains, and microbes called methanogens turn the products into methane.'
			}
		]
	}
};

export default study;
