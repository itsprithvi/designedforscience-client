import type { Entity } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: why salt and oil keep mango pickle from rotting (curriculum/botany/cases/README.md, row 4).
 * Uses diffusion-and-osmosis (osmosis, plasmolysis, salted cucumber, salt
 * and sugar preserve food) and bacteria-everywhere (binary fission, about
 * every 20 minutes for E. coli in ideal conditions; 2^9 = 512 after 3 h).
 *
 * Facts checked: Indian mango pickle recipes commonly use roughly 150–250 g
 * of salt per kg of raw mango pieces (a typical range; recipes vary), plus
 * spices and oil. 200 g in 1 kg mango is 200 / 1200 = 17 % of the salted
 * mango by mass; the README's "10–20 %" (verify) holds as a rough range
 * for the salted fruit. Salt outside a cell lowers the water available to
 * it: water leaves by osmosis, and microbes cannot grow without it. The
 * saltier, the fewer kinds of microbe can grow; some salt-tolerant yeasts,
 * moulds and bacteria still can (Jay, Modern Food Microbiology). Most
 * moulds need oxygen; a layer of oil keeps air off the pieces. Salt does
 * not sterilise food; it stops most growth.
 *
 * Built from generic shapes: pickle jar and oil layer, mango pieces with
 * mould spots, doubling counters, a mango cell before and after salting, a
 * bacterium whose cytoplasm shrinks with salt.
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 18): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A mango piece: a rough wedge, flesh amber with a green skin edge. */
function piece(id: string, x: number, y: number, s = 1): Entities {
	return {
		[id]: polygon(
			[
				x - 30 * s,
				y + 18 * s,
				x - 18 * s,
				y - 20 * s,
				x + 26 * s,
				y - 16 * s,
				x + 32 * s,
				y + 18 * s
			],
			{
				tone: 'given',
				fill: 0.55,
				width: 2
			}
		),
		[`${id}Sk`]: segment(x - 30 * s, y + 18 * s, x + 32 * s, y + 18 * s, {
			tone: 'result',
			width: 4
		})
	};
}

/** The pickle jar: pieces packed in, an oil layer on top. */
function jar(cx: number, oil: boolean): Entities {
	const e: Entities = {
		jar: rect(cx - 110, 110, 220, 270, { tone: 'muted', fill: 0.05, width: 3 }),
		lid: rect(cx - 120, 92, 240, 22, { tone: 'accent', fill: 0.5, width: 2 })
	};
	const spots: [number, number][] = [
		[-60, 360],
		[0, 365],
		[60, 360],
		[-35, 315],
		[30, 318],
		[-65, 270],
		[0, 272],
		[62, 268],
		[-30, 226],
		[35, 228]
	];
	spots.forEach(([dx, y], i) => Object.assign(e, piece(`pc${i}`, cx + dx, y - 20, 0.8)));
	e.oil = rect(cx - 106, 130, 212, 50, {
		tone: 'given',
		fill: oil ? 0.25 : 0,
		width: 0,
		alpha: oil ? 1 : 0
	});
	e.oilL = text(cx + 175, 155, 'oil', { size: 16, tone: 'given', alpha: oil ? 1 : 0 });
	e.oilA = segment(cx + 160, 155, cx + 112, 155, {
		tone: 'given',
		width: 2,
		arrow: 'end',
		alpha: oil ? 1 : 0
	});
	return e;
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	const e: Entities = { ...jar(170, true) };
	e.jarL = text(170, 410, 'pickle: keeps for months', { size: 16 });
	e.plate = polygon(ell(560, 330, 150, 34), { tone: 'muted', fill: 0.12, width: 2 });
	Object.assign(e, piece('raw0', 500, 305), piece('raw1', 570, 300), piece('raw2', 630, 310));
	[
		[492, 298],
		[505, 312],
		[575, 292],
		[625, 302]
	].forEach(([x, y], i) => {
		e[`mould${i}`] = circle(x!, y!, 7, { tone: 'muted', filled: true });
	});
	e.plateL = text(560, 395, 'fresh pieces: mouldy in days', { size: 16 });
	e.q = text(560, 200, 'why does the salted mango last? ?', { size: 18, tone: 'unknown' });
	e.recipe = text(560, 90, 'typical recipe: 1 kg mango, about 200 g salt', {
		size: 15,
		tone: 'muted',
		bold: false
	});
	return e;
}

// ── Step 2: doubling ─────────────────────────────────────────────────────────
function doubling(): Entities {
	const e: Entities = {};
	const cols = [1, 2, 4, 8, 16];
	cols.forEach((n, c) => {
		const x = 70 + c * 85;
		for (let i = 0; i < n; i++) {
			e[`b${c}_${i}`] = counter(x + (i % 2) * 22, 360 - Math.floor(i / 2) * 26, {
				r: 10,
				tone: 'teal'
			});
		}
		e[`t${c}`] = text(x + 11, 395, `${c * 20} min`, { size: 14 });
	});
	e.title = text(250, 80, 'one bacterium, ideal conditions', { size: 16 });
	e.info = panel(
		500,
		110,
		275,
		[
			'splits about every 20 minutes',
			'after 3 hours: $2^9 = 512$',
			'cut mango: wet and sugary',
			'a good place to grow'
		],
		{
			title: 'Binary fission',
			size: 16,
			lineH: 34,
			highlight: 1
		}
	);
	return e;
}

// ── Step 3: a mango cell, fresh and salted ───────────────────────────────────
function mangoCell(cx: number, salted: boolean): Entities {
	const w = 220;
	const h = 170;
	const x0 = cx - w / 2;
	const y0 = 120;
	const k = salted ? 45 : 6;
	const e: Entities = {
		[`wall${cx}`]: rect(x0, y0, w, h, { tone: 'result', fill: 0, width: 5 }),
		[`mem${cx}`]: polygon(
			[
				x0 + k,
				y0 + k * 0.7,
				x0 + w - k,
				y0 + k * 0.5,
				x0 + w - k * 0.8,
				y0 + h - k * 0.7,
				x0 + k * 1.1,
				y0 + h - k * 0.6
			],
			{ tone: 'teal', fill: 0.18, width: 2 }
		),
		[`vac${cx}`]: polygon(ell(cx + 5, y0 + h / 2, salted ? 35 : 80, salted ? 25 : 58), {
			tone: 'blue',
			fill: 0.35,
			width: 2
		}),
		[`lab${cx}`]: text(
			cx,
			y0 + h + 35,
			salted ? 'salted: water drawn out' : 'fresh: firm (turgid)',
			{ size: 16, tone: salted ? 'accent' : 'ink' }
		)
	};
	if (salted) {
		e.wOutL = segment(x0 + 40, y0 + 85, x0 - 40, y0 + 85, { tone: 'blue', width: 3, arrow: 'end' });
		e.wOutR = segment(x0 + w - 40, y0 + 85, x0 + w + 40, y0 + 85, {
			tone: 'blue',
			width: 3,
			arrow: 'end'
		});
		e.wOutT = text(cx, y0 - 30, 'water out', { size: 15, tone: 'blue' });
		[
			[x0 - 50, y0 + 100],
			[x0 + w + 45, y0 + 120],
			[x0 + 20, y0 - 25],
			[x0 + w - 10, y0 - 22],
			[x0 - 40, y0 + 150]
		].forEach(([x, y], i) => {
			e[`salt${i}`] = circle(x!, y!, 5, { tone: 'muted', filled: true });
		});
	}
	return e;
}
function osmosisStep(): Entities {
	return {
		...mangoCell(200, false),
		arr: segment(345, 205, 430, 205, { tone: 'ink', width: 3, arrow: 'end' }),
		arrL: text(388, 180, '+ salt', { size: 16 }),
		...mangoCell(600, true),
		note: text(400, 400, 'one cell, simplified; grey dots: salt outside', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 4: a microbe in salt ────────────────────────────────────────────────
function microbe(salt: number) {
	const shrink = Math.min(1, salt / 20);
	const cx = 230;
	const cy = 240;
	const W = 300;
	const H = 110;
	const iw = W - 16 - shrink * 110;
	const ih = H - 16 - shrink * 45;
	const e: Entities = {
		wall: polygon(ell(cx, cy, W / 2, H / 2, 28), { tone: 'muted', fill: 0, width: 4 }),
		cyto: polygon(ell(cx, cy, iw / 2, ih / 2, 28), { tone: 'teal', fill: 0.3, width: 2 }),
		dna: polygon(ell(cx, cy, 30 * (1 - shrink * 0.3), 14, 12), {
			tone: 'unknown',
			fill: 0,
			width: 2
		}),
		lbl: text(cx, 345, 'a bacterium, much magnified', { size: 15, tone: 'muted', bold: false })
	};
	const nSalt = Math.round(salt * 0.8);
	const spots: [number, number][] = [
		[60, 140],
		[400, 150],
		[90, 330],
		[380, 330],
		[230, 130],
		[50, 240],
		[410, 245],
		[150, 125],
		[320, 125],
		[160, 360],
		[300, 360],
		[60, 190],
		[400, 200],
		[110, 300],
		[360, 290],
		[230, 375]
	];
	spots.forEach(([x, y], i) => {
		e[`s${i}`] = circle(x, y, 5, { tone: 'muted', filled: true, alpha: i < nSalt ? 1 : 0 });
	});
	const len = salt <= 1 ? -30 : Math.min(60, 10 + salt * 2.5);
	e.wL = segment(cx - W / 2 + 10, cy, cx - W / 2 + 10 - len, cy, {
		tone: 'blue',
		width: 3,
		arrow: 'end'
	});
	e.wR = segment(cx + W / 2 - 10, cy, cx + W / 2 - 10 + len, cy, {
		tone: 'blue',
		width: 3,
		arrow: 'end'
	});
	const water = salt <= 1 ? 'water moves in' : salt < 5 ? 'a little water leaves' : 'water leaves';
	const growth =
		salt <= 2
			? 'grows and splits freely'
			: salt < 10
				? 'growth slows'
				: salt < 15
					? 'many kinds stop growing'
					: 'only a few salt-tolerant kinds grow';
	e.info = panel(480, 110, 295, [`salt outside: ${salt} %`, water, growth], {
		title: 'Round the microbe',
		size: 16,
		lineH: 36,
		highlight: 2
	});
	e.note = text(628, 300, 'a sketch; real limits differ', { size: 14, tone: 'muted', bold: false });
	e.note2 = text(628, 322, 'from one microbe to another', { size: 14, tone: 'muted', bold: false });
	return {
		scene: { entities: e },
		metrics: { salt: `${salt} %`, water: water }
	};
}

// ── Step 5: oil and a dry spoon ──────────────────────────────────────────────
function oilStep(): Entities {
	return {
		...jar(200, true),
		air: text(200, 45, 'air: oxygen for moulds', { size: 16, tone: 'error' }),
		airA: segment(200, 58, 200, 88, { tone: 'error', width: 2, arrow: 'end', dashed: true }),
		info: panel(
			420,
			110,
			355,
			[
				'oil seals the top: little air',
				'most moulds need oxygen',
				'salt keeps water from microbes',
				'a wet spoon makes a dilute patch'
			],
			{
				title: 'Two locks on one jar',
				size: 16,
				lineH: 34,
				highlight: 3
			}
		)
	};
}

const RULES = [
	'Microbes double fast on wet, sugary food',
	'Salt outside: water leaves cells by osmosis',
	'Mango cells and microbes are plasmolysed',
	'Without water, most microbes cannot grow',
	'Oil keeps air off: moulds need oxygen'
];

const study: CaseStudyInput = {
	category: 'kitchen',
	uses: ['diffusion-and-osmosis', 'bacteria-everywhere'],
	lesson: {
		id: 'salted-pickle',
		title: 'Why salt and oil keep mango pickle from rotting',
		summary:
			'Cut mango on a plate goes mouldy in days, yet the same mango in a jar of pickle keeps for months. See how salt pulls water out of every cell, the mango’s and the microbes’, and what the oil on top is for.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'salt', label: 'Salt' },
			{ key: 'water', label: 'Water' }
		],
		steps: [
			{
				short: 'Pickle or plate',
				chapter: 'problem',
				title: 'Why does pickle keep for months?',
				body: [
					'In early summer, many Indian families cut raw mangoes into pieces and pack them with salt, spices and oil. A typical recipe uses about 200 g of salt for 1 kg of mango (recipes vary). The pickle keeps for months on a shelf.',
					'The same pieces left on a plate are mouldy within days. <b>What do the salt and the oil do?</b>'
				],
				changes: ['+ a jar of mango pickle', '+ fresh mango pieces on a plate'],
				metrics: { salt: '?', water: '?' },
				scene: { entities: opening() }
			},
			{
				short: 'What spoils it',
				chapter: 'derive',
				title: 'Microbes land, then multiply',
				body: [
					'Bacteria and mould spores are in the air and on every surface. A cut mango is wet and full of sugar, the food they need.',
					'A bacterium grows and splits in two, <b>binary fission</b>. In ideal conditions some kinds split about every 20 minutes, so one becomes 512 in three hours. That is how a few cells turn into a slimy, mouldy mess in days.'
				],
				changes: ['− the jar and plate', '+ one bacterium doubling every 20 minutes'],
				metrics: { salt: '0 %', water: 'plenty' },
				scene: { entities: doubling() }
			},
			{
				short: 'Salt pulls water',
				chapter: 'derive',
				title: 'Salt draws water out of the mango',
				body: [
					'Salt dissolves in the juice on each piece, making a very concentrated solution outside the mango cells. The cell sap inside is more dilute.',
					'So water leaves the cells by <b>osmosis</b>, across their membranes. The cells shrink from their walls (they are <b>plasmolysed</b>), the pieces go soft and a salty juice collects in the jar. It is the salted cucumber again.'
				],
				changes: ['− the bacteria', '+ a mango cell before and after salting'],
				metrics: { salt: 'high', water: 'leaves the mango' },
				scene: { entities: osmosisStep() }
			},
			{
				short: 'A microbe in salt',
				chapter: 'explore',
				title: 'Now put a microbe in the salt',
				body: [
					'Drag the slider to add salt round a bacterium. Its cell membrane lets water through easily but not salt, just like the mango’s.',
					'With little salt, water moves in and the cell grows and splits. With more, water leaves it by <b>osmosis</b> and its cytoplasm shrinks. Without water it cannot grow, so the more salt, the fewer kinds of microbe can multiply.'
				],
				changes: ['− the mango cells', '+ one bacterium in salt you choose'],
				metrics: microbe(0).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'salt', label: 'Salt outside (%)', min: 0, max: 20, step: 1, value: 0 }]
				},
				scene: microbe(0).scene,
				live: (v) => microbe(Number(v.salt))
			},
			{
				short: 'The oil on top',
				chapter: 'insight',
				title: 'The oil keeps out the air',
				body: [
					'Most moulds need oxygen to grow. A layer of oil over the pieces keeps air off them, a second lock on the jar.',
					'Families use a dry spoon for the same reason. Water from a wet spoon makes a dilute patch, where the salt is too weak to stop microbes.'
				],
				callout: {
					kind: 'warn',
					text: 'Salt does not sterilise the food, and it works mainly by taking microbes’ water, not by poisoning them. That is why sugar, which is not a poison, keeps jam the same way, and why a few salt-tolerant microbes can still grow.'
				},
				changes: ['− the microbe', '+ the jar, with air above and oil on top'],
				metrics: { salt: 'high', water: 'held back' },
				scene: { entities: oilStep() }
			},
			{
				short: 'Back to the jar',
				chapter: 'insight',
				title: 'The answer: no water, no air',
				body: [
					'The salt pulls water out of the mango and out of any microbe that lands on it, so they cannot multiply. The oil keeps air off the top, so moulds cannot start there.',
					'The plate of fresh mango has neither lock: plenty of water, plenty of air, and microbes that double in minutes.'
				],
				changes: ['− the panel', '+ the pickle and the plate again'],
				metrics: { salt: 'about 17 % of the salted mango', water: 'held back' },
				scene: {
					entities: {
						...opening(),
						q: text(560, 200, '200 ÷ 1200 = about 17 % salt', { size: 18, tone: 'result' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Bacteria multiply by <b>binary fission</b>, as often as every 20 minutes in ideal conditions, on wet, sugary food.</li><li>Salt makes the outside solution more concentrated than the cells, so water leaves by <b>osmosis</b>; plant cells are <b>plasmolysed</b>.</li><li>Microbes lose water the same way and cannot grow; the saltier, the fewer kinds can.</li><li>Oil keeps out the air most moulds need.</li><li>Botany used: diffusion and osmosis; bacteria.</li></ul>'
				],
				changes: ['− the plate', '+ the rules'],
				metrics: { salt: 'high', water: 'held back' },
				scene: {
					entities: {
						...jar(150, true),
						rules: panel(345, 100, 430, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'Why does thick sugar syrup keep fruit jam from spoiling?',
				choices: [
					{ text: 'Sugar is poisonous to bacteria' },
					{ text: 'Sugar makes the jam too sweet for bacteria to taste' },
					{
						text: 'Water leaves microbes by osmosis into the concentrated syrup, so they cannot grow',
						correct: true
					}
				],
				explain:
					'Sugar, like salt, makes the outside solution more concentrated than the microbe, so water leaves it.'
			},
			{
				kind: 'choice',
				question:
					'A few weeks after a wet spoon was used, a spot of mould appears on top of the pickle. What most likely let it grow?',
				choices: [
					{ text: 'The water made a dilute patch where the salt was too weak', correct: true },
					{ text: 'The spoon carried in extra oil' },
					{ text: 'Mould grows faster in salt' },
					{ text: 'The mango pieces had come back to life' }
				],
				explain:
					'Salt only works while it keeps the outside solution concentrated; added water dilutes it.'
			},
			{
				kind: 'number',
				question:
					'A recipe mixes 1000 g of mango pieces with 250 g of salt. What percentage of the salted mango’s mass is salt?',
				answer: 20,
				tolerance: 0.5,
				unit: '%',
				explain: '250 ÷ (1000 + 250) = 250 ÷ 1250 = 0.20, so 20 %.'
			}
		]
	}
};

export default study;
