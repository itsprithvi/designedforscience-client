import type { Entity } from '@dfs/engine';
import { burner, glass } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-acids-bases-salts/06-making-salts.md
 * Model in step 2: the acid is 8 H⁺ + 4 SO₄²⁻. Each spatula of CuO uses
 * 2 H⁺ (CuO + 2H⁺ → Cu²⁺ + H₂O): the top H⁺ of a column turns into water in
 * place (same id), the one below it goes, and a Cu²⁺ appears. After 4
 * spatulas the acid is used up; spatulas 5 and 6 stay as black powder.
 * No kit entity for an evaporating dish, a filter funnel or a crystal: a
 * half-ellipse polygon, a cone polygon and small six-sided polygons.
 */

type Entities = Record<string, Entity>;

const ACID = '#d8e6ec';
const BLUE = '#3d7cc9';
const BLACK = '#4a4a4a';

/** Blend two #rrggbb colours: t = 0 gives a, t = 1 gives b. */
function blend(a: string, b: string, t: number): string {
	const p = (s: string, i: number) => parseInt(s.slice(1 + 2 * i, 3 + 2 * i), 16);
	const c = [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t));
	return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/** Half an ellipse below a rim at y (a bowl). */
function bowl(cx: number, top: number, rx: number, ry: number, k = 16): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= k; i++) {
		const a = (Math.PI * i) / k;
		pts.push(cx - rx * Math.cos(a), top + ry * Math.sin(a));
	}
	return pts;
}

/** A six-sided crystal centred on (cx, cy). */
const crystal = (cx: number, cy: number, s: number) =>
	polygon(
		[
			cx - s,
			cy,
			cx - s / 2,
			cy - s * 0.8,
			cx + s / 2,
			cy - s * 0.8,
			cx + s,
			cy,
			cx + s / 2,
			cy + s * 0.8,
			cx - s / 2,
			cy + s * 0.8
		],
		{ tone: 'blue', fill: 0.55, width: 2 }
	);

/** A heap of blue crystals around (cx, cy). */
function heap(cx: number, cy: number): Entities {
	const spots: [number, number, number][] = [
		[-50, 18, 20],
		[-8, 22, 24],
		[38, 20, 20],
		[-30, -16, 18],
		[16, -18, 20],
		[-4, -46, 16]
	];
	const out: Entities = {};
	spots.forEach(([dx, dy, s], i) => (out[`cr${i}`] = crystal(cx + dx, cy + dy, s)));
	return out;
}

// ── Step 2: copper oxide into the acid ─────────────────────────────────────
const COL = (c: number) => 105 + 70 * c;
const ROW = [180, 232, 290, 345];

/** A rounded pill with a label: room for a wide ion such as SO₄²⁻. */
function pill(cx: number, cy: number, value: string) {
	const w = 30;
	const h = 19;
	const c = 9;
	return polygon(
		[
			cx - w + c,
			cy - h,
			cx + w - c,
			cy - h,
			cx + w,
			cy - h + c,
			cx + w,
			cy + h - c,
			cx + w - c,
			cy + h,
			cx - w + c,
			cy + h,
			cx - w,
			cy + h - c,
			cx - w,
			cy - h + c
		],
		{ tone: 'muted', fill: 0.55, width: 2, label: value }
	);
}

function ion(x: number, y: number, kind: 'H' | 'SO4' | 'Cu' | 'W') {
	if (kind === 'SO4') return pill(x, y, '$\\ce{SO4^2-}$');
	return counter(x, y, {
		r: 20,
		tone: ({ H: 'error', SO4: 'muted', Cu: 'accent', W: 'teal' } as const)[kind],
		text: {
			H: '$\\ce{H+}$',
			SO4: '$\\ce{SO4^2-}$',
			Cu: '$\\ce{Cu^2+}$',
			W: '$\\ce{H2O}$'
		}[kind]
	});
}

function adding(n: number) {
	const used = Math.min(4, n);
	const spare = Math.max(0, n - 4);
	const ents: Entities = {
		big: glass('beaker', 210, 400, {
			w: 300,
			h: 280,
			fill: 0.9,
			liquid: blend(ACID, BLUE, used / 4),
			liquidAlpha: 0.35,
			solid: spare ? 0.035 * spare : 0,
			solidColor: BLACK,
			label: 'warm dilute sulfuric acid'
		})
	};
	for (let c = 0; c < 4; c++) {
		ents[`h${2 * c}`] = ion(COL(c), ROW[0]!, c < used ? 'W' : 'H');
		if (c >= used) ents[`h${2 * c + 1}`] = ion(COL(c), ROW[1]!, 'H');
		ents[`so${c}`] = ion(COL(c), ROW[2]!, 'SO4');
		if (c < used) ents[`cu${c}`] = ion(COL(c), ROW[3]!, 'Cu');
	}
	const hLeft = 8 - 2 * used;
	return {
		scene: {
			entities: {
				...ents,
				facts: panel(
					400,
					40,
					370,
					[
						`Copper oxide added: ${n} spatula${n === 1 ? '' : 's'}`,
						`H⁺ left: ${hLeft}`,
						`Black powder on the bottom: ${spare ? 'yes' : 'no'}`
					],
					{ title: 'In the beaker', size: 18, highlight: 2 }
				),
				eq: text(585, 245, '$\\ce{CuO + H2SO4 -> CuSO4 + H2O}$', { size: 22, w: 360 }),
				ionic: text(585, 305, '$\\ce{CuO + 2H+ -> Cu^2+ + H2O}$', { size: 22, w: 360 })
			}
		},
		metrics: {
			acid: `${100 - 25 * used}%`,
			stage: 'react',
			salt: n ? 'copper sulfate, dissolved' : '?'
		}
	};
}

// ── Step 3: filtering ───────────────────────────────────────────────────────
function filtering(revealed: boolean): Entities {
	const out: Entities = {
		mix: glass('beaker', 150, 400, {
			w: 150,
			h: 170,
			fill: 0.7,
			liquid: BLUE,
			liquidAlpha: 0.35,
			solid: 0.06,
			solidColor: BLACK,
			label: 'blue solution + black powder'
		}),
		pour: segment(240, 250, 435, 172, { arrow: 'end', width: 3, tone: 'muted' }),
		funnel: polygon([450, 150, 590, 150, 528, 232, 528, 290, 512, 290, 512, 232], {
			fill: 0,
			width: 2.5
		}),
		paper: polygon([462, 156, 578, 156, 520, 226], { dashed: true, fill: 0, width: 1.5 }),
		flask: glass('conical', 520, 420, {
			w: 120,
			h: 130,
			fill: revealed ? 0.35 : 0,
			liquid: BLUE,
			liquidAlpha: 0.35
		})
	};
	if (revealed) {
		out.residue = polygon([494, 192, 546, 192, 520, 224], { tone: 'muted', fill: 0.9, width: 1 });
		out.resL = text(685, 185, 'residue:', { size: 17 });
		out.resL2 = text(685, 210, 'copper oxide', { size: 17, bold: false });
		out.filL = text(685, 345, 'filtrate:', { size: 17 });
		out.filL2 = text(685, 370, 'copper sulfate', { size: 17, bold: false });
		out.filL3 = text(685, 395, 'solution', { size: 17, bold: false });
	} else {
		out.q = text(660, 210, '?', { size: 50, tone: 'unknown' });
	}
	return out;
}

// ── Step 4: crystallising ───────────────────────────────────────────────────
type Finish = 'cool' | 'dry';
function crystallising(f: Finish) {
	const cool = f === 'cool';
	const ents: Entities = {
		dish: polygon(bowl(220, 250, 90, 40), { fill: 0, width: 2.5 }),
		legL: segment(150, 268, 120, 390, { width: 3 }),
		legR: segment(290, 268, 320, 390, { width: 3 }),
		gauze: segment(130, 290, 310, 290, { width: 3, tone: 'muted' }),
		flame: burner('bunsen', 220, 420, { flame: cool ? 0 : 0.5, air: true }),
		steps: panel(
			420,
			120,
			350,
			[
				'1 Heat to drive off some water',
				'2 Stop: crystals on a cold rod',
				'3 Leave to cool: crystals grow',
				'4 Filter, dry on filter paper'
			],
			{ title: 'Crystallising', size: 17, highlight: cool ? 2 : 1 }
		)
	};
	if (cool) {
		ents.liquid = polygon(bowl(220, 262, 80, 26), { tone: 'blue', fill: 0.3, width: 1.5 });
		ents.x0 = crystal(180, 272, 10);
		ents.x1 = crystal(212, 276, 12);
		ents.x2 = crystal(246, 272, 10);
		ents.lab = text(220, 170, 'cooled slowly: big blue crystals', { size: 17 });
	} else {
		ents.liquid = polygon(bowl(220, 276, 60, 12), { tone: 'muted', fill: 0.6, width: 1.5 });
		ents.x0 = counter(165, 222, { r: 5, tone: 'blue' });
		ents.x1 = counter(232, 205, { r: 5, tone: 'blue' });
		ents.x2 = counter(285, 224, { r: 5, tone: 'blue' });
		ents.lab = text(220, 170, 'boiled dry: pale powder, spitting', { size: 17 });
	}
	return {
		scene: { entities: ents },
		metrics: {
			acid: '0%',
			stage: 'crystallise',
			salt: cool ? 'copper sulfate crystals' : 'spoiled pale powder'
		}
	};
}

// ── Step 6: choosing a method ───────────────────────────────────────────────
type Salt = 'cuso4' | 'nacl' | 'baso4';
const SALTS: Record<
	Salt,
	{ eq: string; name: string; dissolves: string; base: string; card: number; method: string }
> = {
	cuso4: {
		eq: '$\\ce{CuO + H2SO4 -> CuSO4 + H2O}$',
		name: 'copper sulfate',
		dissolves: 'yes',
		base: 'Does the base dissolve? no (copper oxide)',
		card: 0,
		method: 'excess solid + filter'
	},
	nacl: {
		eq: '$\\ce{NaOH + HCl -> NaCl + H2O}$',
		name: 'sodium chloride',
		dissolves: 'yes',
		base: 'Does the base dissolve? yes (sodium hydroxide)',
		card: 1,
		method: 'titration'
	},
	baso4: {
		eq: '$\\ce{BaCl2 + Na2SO4 -> BaSO4 + 2NaCl}$',
		name: 'barium sulfate',
		dissolves: 'no',
		base: 'No base: made from two solutions',
		card: 2,
		method: 'precipitation'
	}
};
const CARDS: { title: string; lines: string[] }[] = [
	{
		title: 'Excess solid + filter',
		lines: ['base: insoluble', 'add in excess, filter', 'salt: soluble']
	},
	{
		title: 'Titration',
		lines: ['base: soluble (alkali)', 'find the exact amounts', 'salt: soluble']
	},
	{
		title: 'Precipitation',
		lines: ['salt: insoluble', 'mix two solutions', 'filter off the solid']
	}
];

function picture(s: Salt): Entity {
	if (s === 'cuso4')
		return glass('beaker', 640, 230, {
			w: 110,
			h: 120,
			fill: 0.65,
			liquid: BLUE,
			liquidAlpha: 0.35,
			solid: 0.08,
			solidColor: BLACK
		});
	if (s === 'nacl')
		return glass('conical', 640, 230, {
			w: 110,
			h: 125,
			fill: 0.4,
			liquid: '#f4b6d2',
			liquidAlpha: 0.45
		});
	return glass('tube', 640, 230, {
		w: 44,
		h: 135,
		fill: 0.6,
		liquid: '#e6eef2',
		liquidAlpha: 0.5,
		solid: 0.16,
		solidColor: '#d4d4d4'
	});
}

function choosing(s: Salt) {
	const d = SALTS[s];
	const ents: Entities = {
		eq: text(400, 45, d.eq, { size: 22, w: 700 }),
		ask: panel(
			20,
			85,
			480,
			[`Salt: ${d.name}`, `Does the salt dissolve in water? ${d.dissolves}`, d.base],
			{ title: 'Ask two questions', size: 17 }
		),
		pic: picture(s)
	};
	CARDS.forEach((c, i) => {
		ents[`card${i}`] = panel(20 + 260 * i, 262, 240, c.lines, {
			title: c.title,
			size: 16,
			...(i === d.card ? { highlight: 1 } : {})
		});
	});
	return {
		scene: { entities: ents },
		metrics: { acid: '–', stage: d.method, salt: d.name }
	};
}

const asSalt = (v: unknown): Salt => (v === 'nacl' || v === 'baso4' ? v : 'cuso4');

const lesson: LessonInput = {
	id: 'making-salts',
	title: 'Making a salt you can hold',
	summary:
		'Turn a black powder and a colourless acid into sparkling blue crystals, and learn the three ways chemists make any salt.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['neutralisation', 'separating-mixtures'],
	metrics: [
		{ key: 'acid', label: 'Acid left' },
		{ key: 'stage', label: 'Stage' },
		{ key: 'salt', label: 'Salt' }
	],
	goals: [
		{ text: 'React an acid with an insoluble base added in excess', step: 2 },
		{ text: 'Remove the leftover solid by filtering', step: 3 },
		{ text: 'Grow crystals without boiling the solution dry', step: 4 },
		{ text: 'Explain why the extra solid guarantees no acid is left', step: 5 },
		{ text: 'Choose the right method for any salt', step: 6 }
	],
	steps: [
		{
			short: 'Blue from black',
			chapter: 'problem',
			title: 'How do you turn a black powder into blue crystals?',
			body: [
				'Copper sulfate forms beautiful blue crystals. Farmers spray it on vines to kill moulds, and you may know it as neela thotha. Chemists make it from a <b>black powder</b>, copper oxide, and a <b>colourless acid</b>, dilute sulfuric acid.',
				'Neither starting material is blue, and the crystals hold no acid at all. How do you get from one to the other, and end up with only pure, dry salt?'
			],
			callout: {
				kind: 'concept',
				text: 'Two lessons ago: acid + base → salt + water. Copper oxide is a base, so this is neutralisation.'
			},
			changes: ['+ black copper oxide', '+ colourless sulfuric acid', '+ blue crystals, with a ?'],
			metrics: { acid: '?', stage: '?', salt: '?' },
			scene: {
				entities: {
					powder: glass('beaker', 130, 270, {
						w: 120,
						h: 70,
						solid: 0.45,
						solidColor: BLACK
					}),
					dishL: text(130, 300, 'copper oxide', { size: 17 }),
					dishL2: text(130, 325, '(black powder)', { size: 17, bold: false }),
					acid: glass('beaker', 330, 300, {
						fill: 0.6,
						liquid: ACID,
						liquidAlpha: 0.5,
						label: 'dilute sulfuric acid'
					}),
					arrow: segment(420, 240, 520, 240, { arrow: 'end', width: 3, tone: 'accent' }),
					q: text(470, 205, '?', { size: 34, tone: 'unknown' }),
					...heap(640, 260),
					heapL: text(640, 322, 'copper sulfate crystals', { size: 17 }),
					ask: text(400, 395, 'Black + colourless → blue. How?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Add the powder',
			chapter: 'explore',
			title: 'Add copper oxide until some is left over',
			body: [
				'Drag the slider to add copper oxide to warm dilute sulfuric acid, one spatula at a time. Each spatula <b>disappears</b>: its oxide takes two $\\ce{H+}$ from the acid to make water, and copper ions, $\\ce{Cu^2+}$, turn the liquid blue.',
				'After the fourth spatula every $\\ce{H+}$ is gone. The fifth spatula has nothing to react with, so it lies on the bottom as black powder. That leftover solid is the sign: <b>the acid is used up</b>. Chemists call this adding the base <b>in excess</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Warm the acid gently over a small flame, wear goggles, and add the powder slowly with a spatula, stirring.'
			},
			changes: [
				'− dish, beaker and crystals',
				'+ big beaker of acid with its ions',
				'+ slider: copper oxide added',
				'+ the equations'
			],
			metrics: adding(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'n', label: 'Copper oxide (spatulas)', min: 0, max: 6, step: 1, value: 0 }
				]
			},
			scene: adding(0).scene,
			live: (v) => adding(Math.max(0, Math.min(6, Math.round(Number(v.n) || 0))))
		},
		{
			short: 'The leftover powder',
			chapter: 'predict',
			title: 'How do you get rid of the leftover black powder?',
			body: [
				'The beaker now holds blue copper sulfate solution with some black copper oxide on the bottom. You want only the salt. What is the best way to get rid of the black powder?'
			],
			revealBody: [
				'<b>Filter it.</b> Filter paper has tiny holes. Water and the dissolved salt pass through, but the grains of solid are too big and stay behind.',
				'The clear blue liquid that comes through is called the <b>filtrate</b>; the solid left on the paper is the <b>residue</b>. Now the solution holds copper sulfate and water, and nothing else.'
			],
			changes: [
				'− ions and panel',
				'~ smaller beaker of blue solution',
				'+ filter funnel over a flask',
				'~ (after you answer) the residue and the filtrate'
			],
			metrics: { acid: '0%', stage: 'filter', salt: 'copper sulfate, dissolved' },
			predict: {
				question: 'To remove the leftover black powder, you…',
				choices: [
					{
						text: 'boil the mixture until the powder dissolves',
						hint: 'Powder dissolves only by reacting with acid, and all the acid has gone. Heat won’t help.'
					},
					{ text: 'pour it through filter paper', correct: true },
					{
						text: 'leave it in: it will turn into salt when dried',
						hint: 'It is still copper oxide. Left in, it would spoil your salt with black specks.'
					}
				]
			},
			scene: { entities: filtering(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: filtering(true) } } : {})
		},
		{
			short: 'Grow the crystals',
			chapter: 'technique',
			title: 'Heat a little, then let it cool',
			body: [
				'Switch between the two ways of finishing. Heat the filtrate gently to drive off <b>some</b> of the water. When a drop on a cold glass rod forms tiny crystals, turn off the flame and leave the dish to cool. As it cools, less salt can stay dissolved, and <b>crystals grow</b>.',
				'Boil it all away instead and the hot liquid spits out of the dish. What is left is a pale crust, not blue crystals: the crystals need some water to hold their shape, as the next lesson shows.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t boil a salt solution dry. It spits hot liquid, and many salt crystals are spoiled by too much heat. Stop early and let cooling do the work.'
			},
			changes: [
				'− beaker and funnel',
				'+ evaporating dish over a burner',
				'+ the crystallising steps',
				'+ switch: heat then cool, or boil dry'
			],
			metrics: crystallising('cool').metrics,
			interact: {
				kind: 'toggle',
				key: 'finish',
				label: 'How you finish',
				value: 'cool',
				options: [
					{ value: 'cool', label: 'Heat, then cool' },
					{ value: 'dry', label: 'Boil it dry' }
				]
			},
			scene: crystallising('cool').scene,
			live: (v) => crystallising(String(v.finish) === 'dry' ? 'dry' : 'cool')
		},
		{
			short: 'Why excess?',
			chapter: 'derive',
			title: 'Leftover solid means no acid is left',
			body: [
				'The same trick works with a metal, an oxide or a carbonate, as long as it <b>doesn’t dissolve in water</b> on its own. Each one dissolves only by reacting with the acid’s $\\ce{H+}$. Once the acid is used up, extra solid just sits there.',
				'So you can’t add too much. The extra solid tells you the acid has gone, and the filter takes it out. That leaves a solution of <b>pure salt</b>, with no acid left to spoil it.'
			],
			callout: {
				kind: 'tip',
				text: 'Each equation balances. With zinc carbonate, count the oxygens: 3 + 4 on the left, 4 + 1 + 2 on the right.'
			},
			changes: ['− dish and burner', '+ three ways to zinc sulfate', '+ why it works'],
			metrics: { acid: '0%', stage: 'react', salt: 'zinc sulfate' },
			scene: {
				entities: {
					head: text(400, 40, 'Three ways to make zinc sulfate', { size: 20 }),
					ways: table(
						20,
						70,
						[
							['Add to the acid', 'Equation', 'Acid is used up when…'],
							['zinc metal', '$\\ce{Zn + H2SO4 -> ZnSO4 + H2}$', 'fizzing stops, zinc left'],
							['zinc oxide', '$\\ce{ZnO + H2SO4 -> ZnSO4 + H2O}$', 'powder stops dissolving'],
							[
								'zinc carbonate',
								'$\\ce{ZnCO3 + H2SO4 -> ZnSO4 + H2O + CO2}$',
								'fizzing stops, solid left'
							]
						],
						{ colW: [150, 370, 240], rowH: 46, size: 16 }
					),
					why: panel(
						20,
						272,
						760,
						[
							'The solid reacts only while there is acid to react with',
							'It doesn’t dissolve in water, so the extra stays solid',
							'Filtering removes the extra: only salt and water get through'
						],
						{ title: 'Why it works', size: 17, lineH: 32, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Choose a method',
			chapter: 'technique',
			title: 'The method depends on what dissolves',
			body: [
				'Switch between the salts. If the base is an <b>alkali</b>, like sodium hydroxide, extra would dissolve and hide in your salt. Instead you measure exactly how much alkali the acid needs, using an indicator, and then mix those amounts again without it. That is <b>titration</b>.',
				'If the salt itself doesn’t dissolve, like barium sulfate, mix two solutions that hold its ions. The salt forms at once as a solid, a <b>precipitate</b>, which you filter off, rinse with water and dry.'
			],
			callout: {
				kind: 'concept',
				text: 'Barium sulfate is the white “barium meal” a patient drinks before some X-rays. It is safe because it doesn’t dissolve.'
			},
			changes: [
				'− table and panel',
				'+ two questions',
				'+ three method cards',
				'+ switch: copper sulfate, sodium chloride, barium sulfate'
			],
			metrics: choosing('cuso4').metrics,
			interact: {
				kind: 'toggle',
				key: 'salt',
				label: 'Salt to make',
				value: 'cuso4',
				options: [
					{ value: 'cuso4', label: 'Copper sulfate' },
					{ value: 'nacl', label: 'Sodium chloride' },
					{ value: 'baso4', label: 'Barium sulfate' }
				]
			},
			scene: choosing('cuso4').scene,
			live: (v) => choosing(asSalt(v.salt))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Add an insoluble base, metal or carbonate to an acid <b>in excess</b>: leftover solid means no acid is left.</li><li><b>Filter</b> off the extra solid. The salt solution is the filtrate.</li><li><b>Crystallise:</b> heat to drive off some water, then let it cool. Never boil it dry.</li><li>If the base is an alkali, use <b>titration</b>. If the salt is insoluble, make it as a <b>precipitate</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: salts you use every day, from baking soda in dhokla to plaster of Paris on a broken arm.'
			},
			changes: ['− cards and toggle', '+ the four steps', '+ the finished crystals'],
			metrics: { acid: '0%', stage: 'dry crystals', salt: 'copper sulfate' },
			scene: {
				entities: {
					s1: panel(20, 60, 160, ['acid + solid', 'add in excess'], { title: '1 React', size: 16 }),
					s2: panel(220, 60, 160, ['remove the', 'extra solid'], { title: '2 Filter', size: 16 }),
					s3: panel(420, 60, 160, ['heat a little,', 'then cool'], {
						title: '3 Crystallise',
						size: 16
					}),
					s4: panel(620, 60, 160, ['pat dry on', 'filter paper'], { title: '4 Dry', size: 16 }),
					a1: segment(186, 116, 214, 116, { arrow: 'end', width: 2.5, tone: 'muted' }),
					a2: segment(386, 116, 414, 116, { arrow: 'end', width: 2.5, tone: 'muted' }),
					a3: segment(586, 116, 614, 116, { arrow: 'end', width: 2.5, tone: 'muted' }),
					...heap(400, 300),
					heapL: text(400, 385, 'pure copper sulfate', { size: 20, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why do you add copper oxide to the acid until some is left over?',
			choices: [
				{ text: 'To make the crystals bigger' },
				{ text: 'So you know all the acid has been used up', correct: true },
				{ text: 'Because copper oxide dissolves in water' },
				{ text: 'To turn the solution black' }
			],
			explain:
				'Copper oxide only dissolves by reacting with acid. Leftover solid shows no acid is left, and the filter removes the extra.'
		},
		{
			kind: 'choice',
			question: 'You want zinc sulfate from zinc carbonate. Which acid do you use?',
			choices: [
				{ text: 'Hydrochloric acid' },
				{ text: 'Nitric acid' },
				{ text: 'Sulfuric acid', correct: true },
				{ text: 'Citric acid' }
			],
			explain:
				'The salt’s ending comes from the acid: sulfuric acid makes sulfates. $\\ce{ZnCO3 + H2SO4 -> ZnSO4 + H2O + CO2}$.'
		}
	]
};

export default lesson;
