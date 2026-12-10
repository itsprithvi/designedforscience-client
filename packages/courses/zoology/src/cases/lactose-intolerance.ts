import type { Entity, Tone } from '@dfs/engine';
import { digestiveSystem, villus } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: lactose-intolerance (curriculum/zoology/cases/README.md, row 5).
 * Uses digestive-enzymes (lactase is one of the enzymes held on the surface
 * of the small intestine's lining cells; only small units are absorbed) and
 * large-intestine-and-gut-microbes (gut bacteria ferment what reaches the
 * colon, making gases and short-chain fatty acids; the colon takes back
 * water).
 *
 * Facts and numbers:
 * - Lactose = glucose + galactose; lactase splits it (Campbell; NCERT lists
 *   lactase among the brush-border enzymes).
 * - Lactase activity falls after weaning in most mammals and most people.
 *   Adult lactose malabsorption worldwide: 68 % (95 % CI 64–72) in
 *   Storhaug, Fosse & Fadnes 2017, Lancet Gastroenterol. Hepatol.; 55–74 %
 *   depending on the test; the paper carries a 2024 expression of concern,
 *   so the text says "roughly two-thirds" and "estimates vary".
 * - Lactase persistence: variants near the lactase gene spread in dairying
 *   peoples within roughly the last 10,000 years (Europe, East Africa, the
 *   Middle East, South Asia); in India it is more common in the north and
 *   west than in the south (studies differ on exact figures).
 * - Milk: about 4.8 g lactose per 100 mL (typical for cow and buffalo milk),
 *   so 250 mL ≈ 12 g. NIH Consensus Conference 2010: most people with
 *   lactose malabsorption can take about 12 g at once (one cup of milk) with
 *   few or no symptoms. Slider 50–500 mL: 0.048 × mL g (500 mL: 24 g).
 * - Curd: bacteria turn some lactose into lactic acid, and its live
 *   bacteria carry their own lactase that keeps working in the gut (EFSA
 *   2010 opinion on live yoghurt cultures and lactose digestion). Aged hard
 *   cheese and ghee: almost none.
 * - Hydrogen breath test: hydrogen made by bacteria is absorbed and breathed
 *   out.
 * Built from generic shapes: the molecules, the lactase graph, the bars.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

const PER_ML = 0.048; // g lactose per mL of milk (typical)

/** A hexagon ring (a sugar unit). */
function hexagon(cx: number, cy: number, r: number): number[] {
	const out: number[] = [];
	for (let i = 0; i < 6; i++) {
		const a = (Math.PI / 3) * i + Math.PI / 6;
		out.push(
			Math.round((cx + r * Math.cos(a)) * 10) / 10,
			Math.round((cy + r * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}

/** A glass of milk and a bowl of curd. */
function foods(): Entities {
	return {
		glass: polygon([90, 120, 110, 330, 200, 330, 220, 120], {
			open: true,
			width: 3,
			tone: 'muted'
		}),
		milk: polygon([95, 160, 112, 326, 198, 326, 215, 160], { tone: 'given', fill: 0.12, width: 0 }),
		milkL: T(155, 365, 'a glass of milk', 17),
		milkN: T(155, 392, 'bloating, wind, loose stools', 16, { tone: 'error' }),
		bowl: polygon([560, 230, 580, 310, 700, 310, 720, 230], {
			tone: 'muted',
			fill: 0.06,
			width: 3
		}),
		curd: polygon([566, 236, 714, 236, 706, 260, 574, 260], {
			tone: 'given',
			fill: 0.18,
			width: 0
		}),
		curdL: T(640, 365, 'curd rice', 17),
		curdN: T(640, 392, 'no trouble', 16, { tone: 'result' })
	};
}

// ── Step 2: lactase splits lactose ──────────────────────────────────────────
function split(): Entities {
	return {
		g1: polygon(hexagon(110, 150, 34), { tone: 'result', fill: 0.2, width: 2.5 }),
		g2: polygon(hexagon(180, 150, 34), { tone: 'given', fill: 0.2, width: 2.5 }),
		lacL: T(145, 210, 'lactose (milk sugar)', 17),
		cut: arrow(240, 150, 320, 150, 'unknown', 3),
		cutL: T(280, 120, 'lactase', 17, { tone: 'unknown' }),
		h1: polygon(hexagon(370, 150, 34), { tone: 'result', fill: 0.2, width: 2.5 }),
		h2: polygon(hexagon(450, 150, 34), { tone: 'given', fill: 0.2, width: 2.5 }),
		h1L: T(370, 210, 'glucose', 16, { tone: 'result' }),
		h2L: T(450, 210, 'galactose', 16, { tone: 'given' }),
		abs: T(410, 250, 'small enough to absorb', 16, { bold: false }),
		v: villus(640, 230, { s: 0.85, highlight: ['microvilli'], labels: ['microvilli'] }),
		vL: T(300, 340, 'lactase sits on the microvilli', 17, { tone: 'unknown' }),
		vL2: T(300, 366, 'of the small intestine’s lining', 17, { tone: 'unknown' })
	};
}

// ── Step 3: lactase falls after weaning ─────────────────────────────────────
const AX = { x: 100, y: 330, w: 420, h: 220 };
const age = (yr: number) => AX.x + (yr / 40) * AX.w;
const lvl = (v: number) => AX.y - v * AX.h;
function lactaseGraph(): Entities {
	const non: number[] = [];
	const per: number[] = [];
	for (let yr = 0; yr <= 40; yr += 1) {
		const fall = yr <= 2 ? 1 : 0.15 + 0.85 * Math.exp(-(yr - 2) / 2.5);
		non.push(age(yr), Math.round(lvl(fall) * 10) / 10);
		per.push(age(yr), Math.round(lvl(yr <= 2 ? 1 : 0.9) * 10) / 10);
	}
	return {
		ax: segment(AX.x, AX.y, AX.x + AX.w, AX.y, { width: 2, tone: 'muted', arrow: 'end' }),
		ay: segment(AX.x, AX.y, AX.x, AX.y - AX.h - 20, { width: 2, tone: 'muted', arrow: 'end' }),
		axL: T(AX.x + AX.w / 2, AX.y + 30, 'age (years)', 15, { bold: false }),
		ayL: T(AX.x, 60, 'lactase on the gut wall (a sketch)', 15, { anchor: 'start', bold: false }),
		wean: segment(age(2), AX.y, age(2), AX.y - AX.h, { width: 1.5, tone: 'muted', dashed: true }),
		weanL: T(age(2) + 6, AX.y + 30, 'weaning', 14, { anchor: 'start', tone: 'muted' }),
		per: polygon(per, { open: true, tone: 'blue', width: 3 }),
		perL: T(age(40) + 8, lvl(0.9), 'persists', 16, { anchor: 'start', tone: 'blue' }),
		non: polygon(non, { open: true, tone: 'accent', width: 4 }),
		nonL: T(age(40) + 8, lvl(0.15), 'falls', 16, { anchor: 'start', tone: 'accent' }),
		share: panel(560, 150, 220, ['lactase falls:', 'roughly 2 in 3', 'adults worldwide'], {
			size: 16,
			lineH: 30,
			highlight: 1
		})
	};
}

// ── Step 4: what happens to undigested lactose ──────────────────────────────
function colon(): Entities {
	return {
		d: digestiveSystem(190, 215, { highlight: ['smallIntestine', 'largeIntestine'] }),
		dL: T(190, 420, 'small and large intestine highlighted', 15, { bold: false }),
		a1: T(440, 100, '1. little lactase: lactose passes', 16, { anchor: 'start', tone: 'accent' }),
		a1b: T(440, 124, 'the small intestine unsplit', 16, { anchor: 'start', tone: 'accent' }),
		a2: T(440, 180, '2. it holds water in the gut', 16, { anchor: 'start', tone: 'blue' }),
		a3: T(440, 240, '3. colon bacteria ferment it:', 16, { anchor: 'start', tone: 'result' }),
		a3b: T(440, 264, 'gases and fatty acids', 16, { anchor: 'start', tone: 'result' }),
		a4: T(440, 330, 'result: bloating, wind, cramps,', 16, { anchor: 'start', tone: 'error' }),
		a4b: T(440, 354, 'loose stools', 16, { anchor: 'start', tone: 'error' }),
		b1: circle(278, 300, 6, { tone: 'result', filled: true }),
		b2: circle(270, 325, 5, { tone: 'result', filled: true }),
		b3: circle(282, 350, 7, { tone: 'result', filled: true })
	};
}

// ── Step 5: how much milk ───────────────────────────────────────────────────
const BAR_Y = 360;
const GS = 9; // scene units per gram
function glassSlider(ml: number) {
	const g = ml * PER_ML;
	const ok = g <= 12 + 1e-9;
	const tone: Tone = ok ? 'result' : 'accent';
	return {
		scene: {
			entities: {
				bar: rect(200, BAR_Y - g * GS, 120, g * GS, { tone, fill: 0.5, width: 1.5 }),
				barV: T(260, BAR_Y - g * GS - 18, `${g.toFixed(1)} g`, 18, { tone }),
				barL: T(260, BAR_Y + 24, `lactose in ${ml} mL of milk`, 16),
				base: segment(140, BAR_Y, 380, BAR_Y, { width: 2, tone: 'muted' }),
				lim: segment(140, BAR_Y - 12 * GS, 380, BAR_Y - 12 * GS, {
					width: 2,
					dashed: true,
					tone: 'muted'
				}),
				limL: T(135, BAR_Y - 12 * GS, '12 g', 15, { anchor: 'end', tone: 'muted' }),
				work: panel(
					440,
					90,
					330,
					[
						`milk: ${ml} mL`,
						`$${ml} \\times 0.048 = ${g.toFixed(1)}$ g lactose`,
						ok ? 'many with low lactase cope' : 'more likely to cause symptoms',
						'about 12 g: one cup, 250 mL'
					],
					{ title: 'Lactose in a serving', size: 16, lineH: 32, highlight: 2 }
				)
			} as Entities
		},
		metrics: { lactose: `${g.toFixed(1)} g`, lactase: 'low', reach: ok ? 'a little' : 'more' }
	};
}

// ── Step 6: curd, cheese, ghee ──────────────────────────────────────────────
function dairy(): Entities {
	return {
		t: table(
			70,
			60,
			[
				['Food', 'Lactose', 'Why'],
				['milk', 'about 5 g per 100 mL', 'the starting amount'],
				['curd (dahi)', 'somewhat less', 'bacteria used some; their lactase helps'],
				['aged hard cheese', 'almost none', 'drained off with the whey, rest used up'],
				['ghee', 'almost none', 'nearly pure milk fat']
			],
			{ colW: [170, 200, 290], rowH: 52, header: true, size: 15, highlightRow: 2 }
		),
		note: T(
			400,
			360,
			'Curd’s bacteria turn lactose into lactic acid: that is why it tastes sour',
			16,
			{
				bold: false
			}
		)
	};
}

// ── Step 7: testing and a doctor ────────────────────────────────────────────
function breathTest(): Entities {
	return {
		d: digestiveSystem(180, 225, { s: 0.85, highlight: ['largeIntestine'] }),
		up: arrow(300, 300, 380, 160, 'unknown', 3),
		upL: T(400, 140, 'bacteria make hydrogen;', 16, { anchor: 'start', tone: 'unknown' }),
		upL2: T(400, 164, 'it enters the blood and is breathed out', 16, {
			anchor: 'start',
			tone: 'unknown'
		}),
		test: T(400, 220, 'breath test: drink lactose,', 16, { anchor: 'start', bold: false }),
		test2: T(400, 244, 'measure hydrogen', 16, { anchor: 'start', bold: false }),
		doc: T(400, 300, 'See a doctor for weight loss, blood in', 16, {
			anchor: 'start',
			tone: 'error'
		}),
		doc2: T(400, 324, 'the stool, night-time symptoms or', 16, { anchor: 'start', tone: 'error' }),
		doc3: T(400, 348, 'diarrhoea that will not settle', 16, { anchor: 'start', tone: 'error' })
	};
}

function recap(): Entities {
	return {
		...foods(),
		rules: panel(
			260,
			60,
			280,
			[
				'lactase splits lactose',
				'falls after weaning in most',
				'unsplit → colon bacteria',
				'→ gas, water, loose stools',
				'curd: less lactose + helpers'
			],
			{ title: 'Rules', size: 15, lineH: 32 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'kitchen',
	uses: ['digestive-enzymes', 'large-intestine-and-gut-microbes'],
	lesson: {
		id: 'lactose-intolerance',
		title: 'Why milk upsets some adults but curd does not',
		summary:
			'A glass of milk leaves some adults bloated, yet curd rice sits fine. Follow milk sugar past a missing enzyme to the bacteria in the colon.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'lactose', label: 'Lactose eaten' },
			{ key: 'lactase', label: 'Lactase' },
			{ key: 'reach', label: 'Reaches the colon' }
		],
		steps: [
			{
				short: 'Milk or curd',
				chapter: 'problem',
				title: 'Why does milk upset her, but not curd?',
				body: [
					'A woman in her thirties drinks a large glass of milk. An hour or two later she is bloated, passing wind, and has cramps and loose stools. Yet a bowl of curd rice never troubles her.',
					'Both come from the same milk. <b>What is in milk that her body cannot handle, and why does curd escape it?</b>'
				],
				changes: ['+ a glass of milk', '+ a bowl of curd rice', '+ the question'],
				metrics: { lactose: '?', lactase: '?', reach: '?' },
				scene: { entities: { ...foods(), q: T(400, 220, '?', 56, { tone: 'unknown' }) } }
			},
			{
				short: 'Milk sugar',
				chapter: 'derive',
				title: 'Lactose must be split before it is absorbed',
				body: [
					'Milk’s sugar is <b>lactose</b>, made of two smaller sugars joined: glucose and galactose. Only the single sugars are small enough to be absorbed.',
					'The cutting is done by <b>lactase</b>, one of the enzymes held on the microvilli of the small intestine’s lining cells. No lactase, no split.'
				],
				changes: [
					'− milk and curd',
					'+ lactose split into glucose and galactose',
					'+ a villus with its microvilli'
				],
				metrics: { lactose: '?', lactase: 'needed', reach: '?' },
				scene: { entities: split() }
			},
			{
				short: 'After weaning',
				chapter: 'insight',
				title: 'Most adults make little lactase',
				body: [
					'Babies make plenty of lactase. In most mammals, and in most people, it falls after <b>weaning</b>, once milk is no longer the main food. Roughly <b>two-thirds</b> of adults worldwide digest lactose poorly (estimates vary with the test used).',
					'In peoples who herded and milked animals, gene variants that keep lactase working, <b>lactase persistence</b>, spread over the last several thousand years. In India it is more common in the north and west than in the south.'
				],
				callout: {
					kind: 'warn',
					text: 'Lactose intolerance is not a milk allergy. An allergy is the immune system reacting to milk proteins and can be dangerous; intolerance is a missing enzyme, uncomfortable but not harmful to the gut.'
				},
				changes: ['− the molecules', '+ a sketch of lactase with age', '+ the share of adults'],
				metrics: { lactose: '?', lactase: 'low in most adults', reach: '?' },
				scene: { entities: lactaseGraph() }
			},
			{
				short: 'Into the colon',
				chapter: 'derive',
				title: 'Undigested lactose feeds the bacteria',
				body: [
					'Without enough lactase, lactose passes the small intestine unsplit. The unabsorbed sugar holds water in the gut with it.',
					'In the large intestine, gut bacteria <b>ferment</b> it, as they ferment fibre, making gases (hydrogen, carbon dioxide) and short-chain fatty acids. Gas means bloating and wind; extra water means loose stools.'
				],
				changes: ['− the graph', '+ the digestive system', '+ what happens, in order'],
				metrics: { lactose: 'a glass: about 12 g', lactase: 'low', reach: 'most of it' },
				scene: { entities: colon() }
			},
			{
				short: 'How much milk',
				chapter: 'explore',
				title: 'The dose matters',
				body: [
					'Milk holds about 4.8 g of lactose per 100 mL (a typical value), so a 250 mL cup holds about 12 g. Drag the slider to change the amount.',
					'Low lactase is rarely zero lactase. Studies find that most people who digest lactose poorly can take about <b>12 g at once</b>, one cup, with few or no symptoms. A large glass, or milk on an empty stomach, is more likely to cause trouble.'
				],
				changes: ['− the digestive system', '+ slider: millilitres of milk', '+ the lactose bar'],
				metrics: glassSlider(250).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'ml', label: 'Milk (mL)', min: 50, max: 500, step: 25, value: 250 }]
				},
				scene: glassSlider(250).scene,
				live: (v) => glassSlider(Math.max(50, Math.min(500, Math.round(Number(v.ml) / 25) * 25)))
			},
			{
				short: 'Why curd is kinder',
				chapter: 'derive',
				title: 'Bacteria have already been at work',
				body: [
					'To set curd, bacteria are added to milk. They use some of the lactose for energy and turn it into lactic acid, which makes curd sour and thick. So curd holds <b>somewhat less</b> lactose than the milk it came from.',
					'More important, curd’s live bacteria carry their own lactase. It keeps splitting lactose inside your gut. Aged hard cheese and ghee hold almost no lactose at all.'
				],
				changes: ['− the slider', '+ a table: milk, curd, cheese, ghee'],
				metrics: { lactose: 'curd: less', lactase: 'helped by curd bacteria', reach: 'less' },
				scene: { entities: dairy() }
			},
			{
				short: 'Test and doctor',
				chapter: 'technique',
				title: 'How it is tested, and when to see a doctor',
				body: [
					'Bacteria fermenting lactose make hydrogen, which enters the blood and is breathed out. In a <b>hydrogen breath test</b>, a person drinks a measured dose of lactose and their breath is sampled over a few hours.',
					'Bloating after milk is common and usually harmless. See a doctor for weight loss, blood in the stool, symptoms that wake you at night, or diarrhoea that will not settle: these point to other causes.'
				],
				changes: [
					'− the table',
					'+ hydrogen from the colon to the breath',
					'+ when to see a doctor'
				],
				metrics: { lactose: 'test dose', lactase: 'low', reach: 'measured by breath' },
				scene: { entities: breathTest() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li><b>Lactase</b> on the small intestine’s lining splits lactose into glucose and galactose.</li><li>In most adults, roughly two-thirds worldwide, lactase falls after weaning; <b>lactase persistence</b> spread in dairying peoples.</li><li>Unsplit lactose holds water and is <b>fermented</b> by colon bacteria into gas: bloating, wind, loose stools.</li><li>Dose matters: many cope with about 12 g, one cup of milk.</li><li>Curd has less lactose and live bacteria with their own lactase; aged cheese and ghee have almost none.</li><li>Zoology used: digestive enzymes; the large intestine and gut microbes.</li></ul>'
				],
				changes: ['− the breath test', '+ milk, curd and the rules'],
				metrics: {
					lactose: 'about 12 g a cup',
					lactase: 'low in most adults',
					reach: 'depends on dose'
				},
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'Where in the gut does lactase normally split lactose?',
				choices: [
					{ text: 'In the mouth, in saliva' },
					{ text: 'In the stomach, helped by acid' },
					{ text: 'On the lining of the small intestine', correct: true },
					{ text: 'In the large intestine' }
				],
				explain:
					'Lactase is held on the microvilli of the small intestine’s lining cells, where the final cuts of digestion happen.'
			},
			{
				kind: 'number',
				question:
					'Milk holds about 4.8 g of lactose per 100 mL. How many grams of lactose are in a 400 mL glass?',
				answer: 19.2,
				tolerance: 0.5,
				unit: 'g',
				explain:
					'400 × 0.048 = 19.2 g, well above the roughly 12 g many people with low lactase handle.'
			},
			{
				kind: 'choice',
				question:
					'Someone says lactose intolerance is a rare disease of the gut. What is closer to the truth?',
				choices: [
					{
						text: 'Falling lactase after weaning is the usual pattern in most adults worldwide',
						correct: true
					},
					{ text: 'It is an allergy to milk sugar' },
					{ text: 'It means the gut bacteria are missing' }
				],
				explain:
					'Most mammals and most people make less lactase after weaning; keeping it is the variant that spread in dairying peoples.'
			}
		]
	}
};

export default study;
