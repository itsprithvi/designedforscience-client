import type { Entity } from '@dfs/engine';
import { energyProfile } from '@dfs/kit-chem-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 06, enzymes.
 * Enzymes are biological catalysts; almost all are proteins (a few are RNA,
 * ribozymes). Lock and key: Emil Fischer, 1894; induced fit: Daniel
 * Koshland, 1958. Browning: polyphenol oxidase (PPO, a copper-containing
 * enzyme) sits in the plastids, its phenolic substrates in the vacuole;
 * cutting mixes them with oxygen, PPO oxidises the phenols to quinones,
 * which join into brown pigments (melanins). Lemon juice: low pH slows PPO,
 * and ascorbic acid turns quinones back into phenols. Cofactors (NCERT):
 * prosthetic groups (haem in peroxidase and catalase), coenzymes (NAD and
 * NADP contain the vitamin niacin), metal ions (zinc for carboxypeptidase).
 * Catalase: 2 H2O2 → 2 H2O + O2. Enzyme, substrate, cells and test tubes
 * are generic polygons and circles.
 */

type Entities = Record<string, Entity>;

const shift = (pts: number[], dx: number, dy: number) => pts.map((v, i) => v + (i % 2 ? dy : dx));

/** An enzyme with its active site (a notch) on top; `open` widens the notch. */
function enzyme(cx: number, cy: number, open: number): number[] {
	const o = 12 * open;
	return shift(
		[
			-100,
			-40,
			-34 - o,
			-40,
			-26 - o * 0.4,
			-4,
			26 + o * 0.4,
			-4,
			34 + o,
			-40,
			100,
			-40,
			112,
			10,
			90,
			62,
			-90,
			62,
			-112,
			10
		],
		cx,
		cy
	);
}

/** The substrate as two halves joined down the middle. */
const HALF_L = [-24, -6, 0, -6, 0, -62, -32, -62, -32, -40];
const HALF_R = [24, -6, 0, -6, 0, -62, 32, -62, 32, -40];

function reaction(stage: number) {
	const s = Math.max(0, Math.min(2, Math.round(stage)));
	const cx = 400;
	const cy = 260;
	const lift = s === 0 ? -110 : 0;
	const apart = s === 2 ? 1 : 0;
	const out: Entities = {
		enz: polygon(enzyme(cx, cy, s === 1 ? 0 : 1), { tone: 'teal', fill: 0.3 }),
		enzL: text(cx, cy + 30, 'enzyme', { size: 17, tone: 'teal' }),
		subL: polygon(shift(HALF_L, cx - apart * 170, cy + lift - apart * 90), {
			tone: 'given',
			fill: 0.5
		}),
		subR: polygon(shift(HALF_R, cx + apart * 170, cy + lift - apart * 90), {
			tone: apart ? 'result' : 'given',
			fill: 0.5
		})
	};
	if (s < 2)
		out.bond = segment(cx, cy + lift - 8, cx, cy + lift - 60, {
			tone: 'error',
			width: 3,
			dashed: true
		});
	const words = [
		['substrate', 'active site: a pocket with a matching shape'],
		['enzyme–substrate complex', 'the site grips the substrate; the bond is strained'],
		['products', 'products leave; the enzyme is unchanged and free again']
	][s]!;
	out.what = text(cx, 60, words[0]!, { size: 19, tone: s === 2 ? 'result' : 'given' });
	out.how = text(cx, 400, words[1]!, { size: 16 });
	return {
		scene: { entities: out },
		metrics: {
			ea: 'lowered by enzyme',
			site: s === 0 ? 'empty' : s === 1 ? 'substrate bound' : 'empty again'
		}
	};
}

// ── Step 1: apples ──────────────────────────────────────────────────────────
function apples(): Entities {
	const half = (id: string, x: number, brown: boolean): Entities => ({
		[`${id}flesh`]: circle(x, 220, 110, { tone: 'given', filled: true }),
		[`${id}skin`]: circle(x, 220, 114, { tone: 'error' }),
		[`${id}core`]: polygon([x - 22, 190, x, 172, x + 22, 190, x + 22, 250, x, 268, x - 22, 250], {
			tone: 'muted',
			fill: 0.1,
			width: 1.5
		}),
		...(brown ? { [`${id}brown`]: circle(x, 220, 104, { tone: 'accent', filled: true }) } : {})
	});
	return {
		...half('a', 210, true),
		aL: text(210, 375, 'cut, left 20 minutes: brown', { size: 17, tone: 'accent' }),
		...half('b', 590, false),
		bL: text(590, 375, 'lemon juice on it: stays pale', { size: 17 }),
		q: text(400, 410, 'what turns it brown, and why does lemon stop it?', {
			size: 17,
			tone: 'unknown'
		})
	};
}

// ── Steps 2–3: activation energy ────────────────────────────────────────────
function hill(catalysed: boolean): Entities {
	return {
		ep: energyProfile(150, 80, 520, 270, {
			reactants: 55,
			products: 20,
			peak: 90,
			showEa: true,
			eaLabel: catalysed ? 'without enzyme' : 'activation energy',
			reactantsLabel: 'reactants',
			productsLabel: 'products',
			...(catalysed ? { catalysed: 68 } : {})
		}),
		...(catalysed
			? {
					catL: text(560, 130, 'with an enzyme: a lower hill', { size: 16, tone: 'result' }),
					catA: segment(520, 145, 455, 190, { arrow: 'end', tone: 'result', width: 2 })
				}
			: {})
	};
}

// ── Step 5: two models ──────────────────────────────────────────────────────
function models(): Entities {
	return {
		eA: polygon(enzyme(210, 270, 0), { tone: 'teal', fill: 0.3 }),
		sA1: polygon(shift(HALF_L, 210, 270), { tone: 'given', fill: 0.5 }),
		sA2: polygon(shift(HALF_R, 210, 270), { tone: 'given', fill: 0.5 }),
		aT: text(210, 110, 'lock and key (1894)', { size: 18 }),
		aB: text(210, 375, 'site already the exact shape', { size: 16, bold: false }),
		eB0: polygon(enzyme(590, 270, 1.4), { tone: 'teal', fill: 0.08, dashed: true }),
		eB: polygon(enzyme(590, 270, 0), { tone: 'teal', fill: 0.3 }),
		sB1: polygon(shift(HALF_L, 590, 270), { tone: 'given', fill: 0.5 }),
		sB2: polygon(shift(HALF_R, 590, 270), { tone: 'given', fill: 0.5 }),
		bT: text(590, 110, 'induced fit (1958)', { size: 18 }),
		bB: text(590, 375, 'site moulds round the substrate', { size: 16, bold: false }),
		bB2: text(590, 400, 'dashed: its shape before binding', { size: 15, bold: false, tone: 'teal' })
	};
}

// ── Step 6: a table of enzymes ──────────────────────────────────────────────
function enzymeTable(): Entities {
	return {
		t: table(
			85,
			95,
			[
				['enzyme', 'acts on', 'gives'],
				['amylase', 'starch', 'maltose'],
				['protease (e.g. papain)', 'proteins', 'shorter chains, amino acids'],
				['lipase', 'fats', 'fatty acids + glycerol'],
				['sucrase (invertase)', 'sucrose', 'glucose + fructose'],
				['catalase', 'hydrogen peroxide', 'water + oxygen']
			],
			{ colW: [220, 180, 230], rowH: 44, size: 16 }
		),
		top: text(400, 60, 'most enzyme names end in -ase', { size: 18 })
	};
}

// ── Step 7: inside an apple cell ────────────────────────────────────────────
function appleCells(): Entities {
	const out: Entities = {
		wallA: rect(60, 110, 290, 220, { tone: 'result', fill: 0.03, width: 3 }),
		memA: rect(68, 118, 274, 204, { tone: 'teal', fill: 0.06 }),
		vacA: rect(110, 155, 190, 130, { tone: 'blue', fill: 0.18 }),
		plA1: circle(89, 220, 14, { tone: 'teal', filled: true }),
		plA2: circle(205, 137, 13, { tone: 'teal', filled: true }),
		plA3: circle(321, 220, 14, { tone: 'teal', filled: true }),
		aT: text(205, 365, 'uncut cell: kept apart', { size: 18 }),
		phL: text(205, 220, 'phenols in the vacuole', { size: 15, tone: 'given' }),
		ppoL: text(205, 75, 'PPO enzyme in the plastids', { size: 15, tone: 'teal' }),
		ppoA: segment(205, 92, 205, 120, { arrow: 'end', tone: 'teal', width: 2 })
	};
	[
		[140, 180],
		[180, 250],
		[240, 175],
		[270, 255],
		[150, 260],
		[265, 200]
	].forEach(([x, y], i) => {
		out[`ph${i}`] = circle(x!, y!, 6, { tone: 'given', filled: true });
	});
	// The cut cell: wall and membranes broken, contents mixed.
	out.wallB = polygon(
		[450, 110, 560, 110, 575, 140, 600, 112, 740, 110, 740, 330, 450, 330, 450, 110],
		{
			tone: 'result',
			open: true,
			width: 3
		}
	);
	out.bT = text(595, 365, 'cut cell: mixed, with oxygen', { size: 18 });
	[
		[490, 170],
		[530, 230],
		[600, 190],
		[650, 260],
		[700, 180],
		[560, 290],
		[680, 300],
		[620, 240]
	].forEach(([x, y], i) => {
		out[`m${i}`] = circle(x!, y!, i % 2 ? 7 : 9, {
			tone: i % 3 === 0 ? 'teal' : i % 3 === 1 ? 'given' : 'accent',
			filled: true
		});
	});
	[0, 1, 2].forEach((i) => {
		out[`o2${i}`] = segment(520 + i * 80, 40, 520 + i * 80 + 10, 95, {
			arrow: 'end',
			tone: 'error',
			width: 2.5
		});
	});
	out.o2L = text(740, 60, '$\\ce{O2}$', { size: 17, tone: 'error' });
	out.brownL = text(595, 400, 'rust-coloured dots: new brown pigments', {
		size: 15,
		tone: 'accent'
	});
	return out;
}

// ── Step 8: cofactors ───────────────────────────────────────────────────────
function cofactor(): Entities {
	return {
		apo: polygon(enzyme(250, 250, 0), { tone: 'teal', fill: 0.3 }),
		apoL: text(250, 345, 'protein part (apoenzyme)', { size: 16, tone: 'teal' }),
		plus: text(415, 230, '+', { size: 30 }),
		cu: circle(500, 230, 26, { tone: 'accent', filled: true }),
		cuT: text(500, 230, 'Cu', { size: 18 }),
		cuL: text(500, 290, 'copper ion (cofactor)', { size: 16, tone: 'accent' }),
		eq: text(640, 230, '= working PPO', { size: 18, tone: 'result' }),
		kinds: text(
			400,
			400,
			'cofactors: metal ions, coenzymes (often from vitamins), prosthetic groups',
			{
				size: 15,
				bold: false
			}
		)
	};
}

// ── Step 9: catalase in potato ──────────────────────────────────────────────
function potato(): Entities {
	const tube = (id: string, x: number, fizz: boolean, top: string, bottom: string): Entities => {
		const out: Entities = {
			[`${id}g`]: polygon([x - 32, 110, x + 32, 110, x + 32, 330, x, 350, x - 32, 330], {
				tone: 'muted',
				fill: 0.03
			}),
			[`${id}l`]: polygon([x - 30, 230, x + 30, 230, x + 30, 330, x, 348, x - 30, 330], {
				tone: 'blue',
				fill: 0.2,
				width: 1
			}),
			[`${id}p`]: rect(x - 16, 296, 32, 26, { tone: 'given', fill: 0.6 }),
			[`${id}t`]: text(x, 80, top, { size: 16 }),
			[`${id}b`]: text(x, 385, bottom, { size: 16, tone: fizz ? 'error' : 'muted' })
		};
		if (fizz)
			[
				[-14, 280],
				[8, 262],
				[-6, 245],
				[14, 238],
				[-18, 220],
				[2, 205],
				[16, 190],
				[-10, 180],
				[6, 160],
				[-16, 150],
				[12, 135]
			].forEach(([dx, y], i) => {
				out[`${id}o${i}`] = circle(x + dx!, y!, i % 2 ? 5 : 7, { tone: 'error' });
			});
		return out;
	};
	return {
		...tube('a', 220, true, 'raw potato + hydrogen peroxide', 'fizzes: oxygen'),
		...tube('b', 580, false, 'boiled potato + hydrogen peroxide', 'no fizz'),
		eq: text(400, 420, '$\\ce{2H2O2 -> 2H2O + O2}$', { size: 18 })
	};
}

const DONE = { ea: 'lowered by enzyme', site: 'fits few substrates' };

const lesson: LessonInput = {
	id: 'enzymes',
	title: 'Enzymes: why a cut apple turns brown',
	summary:
		'Cut an apple and its face browns within minutes, unless you squeeze lemon on it. Meet the proteins that make cell chemistry fast: how they lower the energy hill, grip one substance in their active site, and why cutting a cell sets one loose.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['proteins'],
	metrics: [
		{ key: 'ea', label: 'Activation energy' },
		{ key: 'site', label: 'Active site' }
	],
	goals: [
		{ text: 'Explain activation energy and how a catalyst lowers it', step: 3 },
		{ text: 'Describe the active site and the enzyme–substrate complex', step: 4 },
		{ text: 'Compare the lock-and-key and induced-fit models', step: 5 },
		{ text: 'Explain enzyme specificity and how enzymes are named', step: 6 },
		{ text: 'Explain why a cut apple turns brown', step: 7 },
		{ text: 'Describe cofactors, coenzymes and prosthetic groups', step: 8 }
	],
	steps: [
		{
			short: 'Brown apple',
			chapter: 'problem',
			title: 'Why does a cut apple turn brown?',
			body: [
				'Cut an apple in half and leave it on the counter. Within minutes the white face starts turning brown. Squeeze lemon juice over the other half and it stays pale for much longer.',
				'The browning is a chemical reaction. <b>What makes it start only when the apple is cut, and how does lemon slow it?</b>'
			],
			changes: ['+ a cut apple, browned', '+ a cut apple with lemon juice'],
			metrics: { ea: '?', site: '?' },
			scene: { entities: apples() }
		},
		{
			short: 'An energy hill',
			chapter: 'explore',
			title: 'Reactions need a push to start',
			body: [
				'Sugar and oxygen can react and release a lot of energy, yet a bowl of sugar sits in the air for years without changing. To react, molecules first need extra energy to strain and break their old bonds.',
				'That starting push is the <b>activation energy</b>: the height of the hill between reactants and products. At body or room temperature, few molecules have enough energy to get over a tall hill.'
			],
			changes: ['− the apples', '+ an energy hill: reactants, products and the activation energy'],
			metrics: { ea: 'a tall hill', site: '?' },
			scene: { entities: hill(false) }
		},
		{
			short: 'A lower hill',
			chapter: 'derive',
			title: 'Enzymes lower the hill',
			body: [
				'A <b>catalyst</b> speeds up a reaction by giving it a route with a lower activation energy, and is left unchanged at the end. <b>Enzymes</b> are catalysts made by living cells. Almost all are proteins; a few are made of RNA.',
				'Enzymes can make reactions thousands or millions of times faster, at the mild temperatures cells live at. One enzyme molecule can be used again and again.'
			],
			callout: {
				kind: 'warn',
				text: 'An enzyme does not give the reaction energy or change where it ends up. It only lowers the hill, so the same reaction happens faster.'
			},
			changes: ['+ a lower, dashed hill: the route with an enzyme'],
			metrics: { ea: 'lowered by enzyme', site: '?' },
			scene: { entities: hill(true) }
		},
		{
			short: 'Active site',
			chapter: 'explore',
			title: 'A pocket that fits one shape',
			body: [
				'Drag the slider. Each enzyme has a pocket, the <b>active site</b>, whose shape and charges match its <b>substrate</b>, the molecule it acts on. The substrate binds to make an <b>enzyme–substrate complex</b>.',
				'Held in the site, the substrate’s bonds are strained, so they break or form more easily. The <b>products</b> are released, and the active site is free for the next substrate molecule.'
			],
			changes: [
				'− the energy hill',
				'+ an enzyme and its substrate',
				'+ slider: before, bound, after'
			],
			metrics: reaction(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'stage', label: 'Stage', min: 0, max: 2, step: 1, value: 0 }]
			},
			scene: reaction(0).scene,
			live: (v) => reaction(Number(v.stage) || 0)
		},
		{
			short: 'Two models',
			chapter: 'insight',
			title: 'Lock and key, or induced fit?',
			body: [
				'In 1894 Emil Fischer pictured the active site as a rigid <b>lock</b> and the substrate as the only <b>key</b> that fits it.',
				'In 1958 Daniel Koshland proposed <b>induced fit</b>: the active site is flexible and changes shape slightly as the substrate binds, closing round it. Measurements of enzyme shapes since then support induced fit for many enzymes.'
			],
			changes: [
				'− the slider',
				'+ lock and key: a rigid site',
				'+ induced fit: a site that closes round the substrate'
			],
			metrics: { ea: 'lowered by enzyme', site: 'moulds to the substrate' },
			scene: { entities: models() }
		},
		{
			short: 'Picky enzymes',
			chapter: 'explore',
			title: 'One enzyme, one job',
			body: [
				'Because the site must fit, each enzyme acts on one substrate or a small group of similar ones. This is <b>specificity</b>. Amylase breaks starch but leaves proteins alone; a protease does the reverse.',
				'Most enzymes are named after their substrate with the ending <b>-ase</b>. Papain, the protein-digesting enzyme of papaya, is one of the older names that break the rule.'
			],
			changes: ['− the two models', '+ a table of enzymes, what they act on and what they make'],
			metrics: DONE,
			scene: { entities: enzymeTable() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Cutting lets enzyme meet substrate',
			body: [
				'In an apple cell, the enzyme <b>polyphenol oxidase</b> (PPO) sits in the plastids, while the phenols it acts on are stored in the vacuole. Membranes keep them apart.',
				'A knife breaks open the cells. PPO meets the phenols and oxygen from the air, and turns the phenols into quinones, which join up into <b>brown pigments</b>. Lemon juice is acidic, which slows PPO, and its vitamin C turns quinones back into phenols before they can go brown.'
			],
			callout: {
				kind: 'tip',
				text: 'Bananas, potatoes and aubergines brown for the same reason. Keeping cut potato under water slows it by keeping oxygen away.'
			},
			changes: [
				'− the table',
				'+ an uncut apple cell: enzyme and phenols apart',
				'+ a cut cell: mixed with oxygen'
			],
			metrics: DONE,
			scene: { entities: appleCells() }
		},
		{
			short: 'Helpers',
			chapter: 'explore',
			title: 'Some enzymes need a partner',
			body: [
				'Many enzymes work only with a small non-protein helper, a <b>cofactor</b>. PPO needs <b>copper</b> ions in its active site. The protein part on its own is the <b>apoenzyme</b>.',
				'Cofactors come in three kinds: <b>metal ions</b> (copper, zinc, magnesium), <b>coenzymes</b> (small organic molecules, many made from vitamins: NAD contains niacin) and <b>prosthetic groups</b>, bound tightly, such as the haem in catalase.'
			],
			changes: ['− the apple cells', '+ the apoenzyme', '+ a copper ion'],
			metrics: DONE,
			scene: { entities: cofactor() }
		},
		{
			short: 'Potato fizz',
			chapter: 'prove',
			title: 'How we know: enzymes in a potato',
			body: [
				'Many plant and animal cells make <b>catalase</b>, which breaks down hydrogen peroxide, a harmful by-product of metabolism, into water and oxygen. Drop raw potato into dilute hydrogen peroxide and it fizzes with oxygen.',
				'Boil the potato first and nothing happens. Same potato, same chemicals: the difference is the heat, which denatures proteins. That points to an enzyme doing the work.'
			],
			callout: {
				kind: 'tip',
				text: 'In a school lab, use dilute (about 3 %) hydrogen peroxide and wear eye protection; stronger solutions burn skin.'
			},
			changes: [
				'− the cofactor',
				'+ raw potato in hydrogen peroxide, fizzing',
				'+ boiled potato, no fizz'
			],
			metrics: DONE,
			scene: { entities: potato() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Enzymes</b> are biological catalysts, almost all proteins; they lower the <b>activation energy</b> and are not used up.</li><li>The substrate binds the <b>active site</b> to form an <b>enzyme–substrate complex</b>.</li><li><b>Lock and key</b>: rigid site. <b>Induced fit</b>: the site moulds round the substrate.</li><li><b>Specificity</b>: each enzyme acts on one or a few substrates; names end in <b>-ase</b>.</li><li>Cutting an apple mixes <b>polyphenol oxidase</b> with phenols and oxygen: brown pigments.</li><li><b>Cofactors</b>: metal ions, coenzymes, prosthetic groups.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why fresh pineapple ruins jelly, and how heat, acid and blockers change an enzyme’s speed.'
			},
			changes: ['− the potatoes', '+ the enzyme with its substrate bound'],
			metrics: DONE,
			scene: reaction(1).scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What does an enzyme change about a reaction?',
			choices: [
				{ text: 'It supplies the energy the reaction needs' },
				{ text: 'It changes which products are made' },
				{ text: 'It lowers the activation energy, so the reaction goes faster', correct: true },
				{ text: 'It is used up as the products form' }
			],
			explain: 'A catalyst offers a lower-energy route and is unchanged at the end.'
		},
		{
			kind: 'choice',
			question: 'Why does a whole, uncut apple not turn brown inside?',
			choices: [
				{ text: 'The enzyme and the phenols are kept apart by membranes', correct: true },
				{ text: 'An uncut apple has no phenols' },
				{ text: 'The enzyme is only made when the apple is cut' }
			],
			explain:
				'PPO is in the plastids and its substrates in the vacuole; cutting breaks the membranes and mixes them.'
		},
		{
			kind: 'choice',
			question:
				'Amylase breaks down starch but has no effect on cooking oil. This shows that enzymes are…',
			choices: [
				{ text: 'used up quickly' },
				{ text: 'only active in the mouth' },
				{ text: 'made of fat' },
				{ text: 'specific to their substrate', correct: true }
			],
			explain: 'An active site fits one substrate or a small group of similar ones.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a cofactor rather than an enzyme?',
			choices: [
				{ text: 'Catalase' },
				{ text: 'A copper ion in polyphenol oxidase', correct: true },
				{ text: 'Amylase' }
			],
			explain:
				'A cofactor is a non-protein helper an enzyme needs; catalase and amylase are enzymes themselves.'
		}
	]
};

export default lesson;
