import type { Entity } from '@dfs/engine';
import { energyProfile, glass } from '@dfs/kit-chem-2d';
import {
	axes,
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/04-catalysts.md
 * 2H2O2 → 2H2O + O2 (H 4, O 4 each side). ΔH = −98 kJ per mol of H2O2.
 * Activation energies (textbook values): uncatalysed about 75 kJ/mol,
 * iodide ions about 56 kJ/mol, the enzyme catalase about 23 kJ/mol.
 * Ratio of hard-enough collisions at 25 °C: e^((75 − 56) × 1000 / (8.31 × 298)) = 2148 ("about 2000").
 * 0.34 g H2O2 (M = 34.0) = 0.010 mol → 0.0050 mol O2 → × 24 dm³/mol (RTP) = 120 cm³.
 * Catalytic converter step: 2CO + O2 → 2CO2 on platinum (C 2, O 4 each side).
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{2H2O2 -> 2H2O + O2}$';

// ── step 1: two test tubes ──────────────────────────────────────────────────
function tubes(): Entities {
	return {
		t1: glass('tube', 200, 320, {
			w: 50,
			h: 190,
			fill: 0.55,
			liquid: 'blue',
			liquidAlpha: 0.2,
			bubbles: 1
		}),
		t2: glass('tube', 440, 320, {
			w: 50,
			h: 190,
			fill: 0.85,
			liquid: 'muted',
			liquidAlpha: 0.3,
			bubbles: 12,
			solid: 0.06,
			solidColor: 'ink'
		}),
		l1: text(200, 350, 'peroxide alone', { size: 15 }),
		l2: text(440, 350, '+ 0.50 g black powder', { size: 15 }),
		s1: text(200, 100, 'a bubble now and then', { size: 15, tone: 'muted' }),
		s2: text(440, 100, 'froths with oxygen', { size: 15, tone: 'result' }),
		eq: text(400, 400, EQ, { size: 18 }),
		q: text(660, 220, 'What does the powder do?', { size: 18, tone: 'unknown', w: 220 })
	};
}

// ── step 2: is the powder used up? ──────────────────────────────────────────
function weighBack(revealed: boolean) {
	return {
		scene: {
			entities: {
				funnel: polygon([140, 120, 260, 120, 212, 200, 212, 240, 188, 240, 188, 200], {
					tone: 'muted',
					fill: 0.15
				}),
				paper: polygon([155, 128, 245, 128, 200, 190], { tone: 'ink', fill: 0.6 }),
				fL: text(200, 95, 'filter and dry', { size: 15 }),
				arrow: segment(290, 200, 380, 200, { width: 2.5, arrow: 'end' }),
				pan: rect(420, 230, 220, 14, { tone: 'muted', fill: 0.6 }),
				body: rect(440, 244, 180, 60, { tone: 'muted', fill: 0.3 }),
				pile: polygon([495, 230, 530, 205, 565, 230], { tone: 'ink', fill: 0.85 }),
				read: rect(480, 260, 100, 34, { tone: 'ink', fill: 0.9 }),
				readL: text(530, 277, revealed ? '0.50 g' : '? g', {
					size: 17,
					tone: revealed ? 'result' : 'unknown'
				}),
				start: text(530, 340, 'put in: 0.50 g', { size: 16 }),
				note: text(
					400,
					400,
					revealed ? 'all of it is still there, unchanged' : 'weigh the powder after the reaction',
					{
						size: 17,
						tone: revealed ? 'result' : 'ink'
					}
				)
			}
		},
		metrics: { Ea: '?', dH: '?', cat: revealed ? '0.50 g of 0.50 g' : '?', rate: 'much faster' }
	};
}

// ── step 3: catalysed routes ────────────────────────────────────────────────
const ROUTES: Record<string, { ea: number; name: string }> = {
	none: { ea: 75, name: 'no catalyst' },
	iodide: { ea: 56, name: 'iodide ions' },
	catalase: { ea: 23, name: 'catalase (an enzyme)' }
};
const PX = 90;
const PY = 60;
const PW = 380;
const PH = 320;
const PMIN = -130;
const PMAX = 100;
const pY = (v: number) => PY + PH - ((v - PMIN) / (PMAX - PMIN)) * PH;

function routes(which: string) {
	const key = ROUTES[which] ? which : 'none';
	const r = ROUTES[key]!;
	const e: Entities = {
		prof: energyProfile(PX, PY, PW, PH, {
			min: PMIN,
			max: PMAX,
			reactants: 0,
			products: -98,
			peak: 75,
			...(key === 'none' ? {} : { catalysed: r.ea }),
			showEa: true,
			eaLabel: '75'
		}),
		rL: text(145, pY(0) + 20, '$\\ce{H2O2}$', { size: 15 }),
		pL: text(PX + 0.91 * PW, pY(-98) + 20, '$\\ce{H2O + 1/2 O2}$', { size: 15 }),
		k1: text(640, 110, 'solid: no catalyst, $E_a$ = 75 kJ/mol', { size: 15 }),
		k2: text(640, 160, key === 'none' ? 'pick a catalyst' : `dashed: ${r.name}`, {
			size: 15,
			tone: key === 'none' ? 'muted' : 'result'
		}),
		k4: text(640, 260, '$\\Delta H$ = −98 kJ/mol either way', { size: 15 })
	};
	if (key !== 'none') e.k3 = text(640, 190, `$E_a$ = ${r.ea} kJ/mol`, { size: 15, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: {
			Ea: `${r.ea} kJ/mol`,
			dH: '−98 kJ/mol',
			cat: 'not used up',
			rate: key === 'none' ? 'slow' : 'faster'
		}
	};
}

// ── step 4: why a lower hill is faster ──────────────────────────────────────
const D: Frame = { x: 70, y: 80, w: 380, h: 270, xmin: 0, xmax: 5, ymin: 0, ymax: 0.55 };
const f = (e: number) => (2 / Math.sqrt(Math.PI)) * Math.sqrt(Math.max(0, e)) * Math.exp(-e);
const HI = 3.4;
const LO = 2.2;
const xs = (v: number) => D.x + (v / D.xmax) * D.w;

function lowerHill(): Entities {
	return {
		ax: axes(D, {
			xstep: 20,
			ystep: 1,
			xlabel: 'collision energy',
			ylabel: 'number of collisions'
		}),
		tailLo: polygon([LO, 0, ...sample(D, f, 30, LO, 5), 5, 0], {
			frame: D,
			tone: 'result',
			fill: 0.35,
			width: 0
		}),
		tailHi: polygon([HI, 0, ...sample(D, f, 30, HI, 5), 5, 0], {
			frame: D,
			tone: 'accent',
			fill: 0.6,
			width: 0
		}),
		cur: plot(D, sample(D, f, 80), { tone: 'blue', width: 3 }),
		eHi: segment(xs(HI), 350, xs(HI), 140, { width: 2.5, tone: 'accent', dashed: true }),
		eHiL: text(xs(HI) + 10, 125, 'no catalyst', { size: 15, tone: 'accent' }),
		eLo: segment(xs(LO), 350, xs(LO), 180, { width: 2.5, tone: 'result', dashed: true }),
		eLoL: text(xs(LO) - 10, 165, 'catalyst', { size: 15, tone: 'result' }),
		work: panel(
			480,
			70,
			295,
			[
				'same temperature, same curve',
				'$E_a$: 75 → 56 kJ/mol',
				'hard-enough hits: × 2000',
				'(at 25 °C)'
			],
			{ title: 'Lower hill', size: 16, lineH: 44, highlight: 2 }
		),
		k: text(260, 420, 'green + orange: hard enough with the catalyst', { size: 15, tone: 'muted' })
	};
}

// ── step 5: on a platinum surface ───────────────────────────────────────────
type P = [number, number];
const ATOMS: Record<string, { pos: Record<string, P>; el: 'C' | 'O' }> = {
	c1: { el: 'C', pos: { s1: [150, 120], s2: [200, 286], s3: [300, 276], s4: [250, 110] } },
	o1: { el: 'O', pos: { s1: [178, 120], s2: [200, 258], s3: [272, 276], s4: [222, 110] } },
	oa: { el: 'O', pos: { s1: [360, 105], s2: [330, 288], s3: [328, 276], s4: [278, 110] } },
	ob: { el: 'O', pos: { s1: [386, 105], s2: [440, 288], s3: [432, 276], s4: [502, 110] } },
	c2: { el: 'C', pos: { s1: [580, 130], s2: [580, 286], s3: [460, 276], s4: [530, 110] } },
	o2: { el: 'O', pos: { s1: [608, 130], s2: [580, 258], s3: [488, 276], s4: [558, 110] } }
};
const STAGES: Record<string, string> = {
	s1: '1. CO and $\\ce{O2}$ arrive at the metal',
	s2: '2. they stick; the O=O bond breaks',
	s3: '3. each CO joins an O atom on the surface',
	s4: '4. $\\ce{CO2}$ leaves; the surface is free again'
};

function surface(nRaw: number) {
	const n = Math.min(4, Math.max(1, Math.round(nRaw)));
	const s = `s${n}`;
	const e: Entities = {
		metal: rect(60, 300, 680, 50, { tone: 'muted', fill: 0.45 }),
		metalL: text(400, 325, 'platinum surface', { size: 16 }),
		cap: text(400, 50, STAGES[s]!, { size: 18 }),
		eq: text(400, 395, '$\\ce{2CO + O2 -> 2CO2}$', { size: 18 }),
		key: text(680, 200, 'grey C, red O', { size: 15, tone: 'muted' })
	};
	for (const [id, a] of Object.entries(ATOMS)) {
		const [x, y] = a.pos[s]!;
		e[id] = counter(x, y, {
			r: a.el === 'C' ? 14 : 12,
			tone: a.el === 'C' ? 'muted' : 'error',
			text: a.el
		});
	}
	return {
		scene: { entities: e },
		metrics: {
			Ea: 'lower route',
			dH: 'same',
			cat: n === 4 ? 'free again' : 'in use',
			rate: 'faster'
		}
	};
}

// ── step 6: what a catalyst does not change ─────────────────────────────────
function unchanged(): Entities {
	return {
		prof: energyProfile(PX, PY, PW, PH, {
			min: PMIN,
			max: PMAX,
			reactants: 0,
			products: -98,
			peak: 75,
			catalysed: 56,
			showDH: true,
			dhLabel: '−98'
		}),
		rL: text(145, pY(0) + 20, '$\\ce{H2O2}$', { size: 15 }),
		pL: text(PX + 0.91 * PW, pY(-98) + 20, '$\\ce{H2O + 1/2 O2}$', { size: 15 }),
		rules: panel(
			500,
			70,
			275,
			[
				'changes: $E_a$ (lower)',
				'same: start and end',
				'same: $\\Delta H$',
				'same: amount of product',
				'not used up'
			],
			{ title: 'A catalyst', size: 16, lineH: 44, highlight: 0 }
		)
	};
}

// ── step 7: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				work: panel(
					50,
					60,
					430,
					revealed
						? [
								EQ,
								'$\\ce{H2O2}$: $0.34 \\div 34.0 = 0.010$ mol',
								'$\\ce{O2}$: half as much $= 0.0050$ mol',
								'volume: $0.0050 \\times 24\\,000 = 120$ cm³'
							]
						: [EQ, '0.34 g of $\\ce{H2O2}$ ($M$ = 34.0 g/mol)', 'volume of $\\ce{O2}$ at RTP = ?'],
					{ title: 'Your turn', size: 17, lineH: 48, highlight: revealed ? 3 : -1 }
				),
				tube: glass('tube', 640, 340, {
					w: 50,
					h: 190,
					fill: 0.6,
					liquid: 'muted',
					liquidAlpha: 0.3,
					bubbles: 10,
					solid: 0.06,
					solidColor: 'ink'
				}),
				tubeL: text(640, 110, revealed ? '120 cm³ of $\\ce{O2}$' : '? cm³ of $\\ce{O2}$', {
					size: 17,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: {
			Ea: '56 kJ/mol',
			dH: '−98 kJ/mol',
			cat: 'not used up',
			rate: revealed ? 'same 120 cm³, sooner' : '?'
		}
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		prof: energyProfile(PX, PY, 340, PH, {
			min: PMIN,
			max: PMAX,
			reactants: 0,
			products: -98,
			peak: 75,
			catalysed: 40
		}),
		rules: panel(
			470,
			60,
			305,
			[
				'Speeds a reaction up',
				'Not used up',
				'A new route, lower $E_a$',
				'Same $\\Delta H$, same product',
				'Enzymes: living catalysts'
			],
			{ title: 'Rules', size: 16, lineH: 44 }
		)
	};
}

const lesson: LessonInput = {
	id: 'catalysts',
	title: 'Catalysts: a shortcut over the hill',
	summary:
		'A pinch of black powder makes hydrogen peroxide froth with oxygen, and is all still there afterwards. See how a catalyst opens a lower road over the energy hill.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['collision-theory'],
	metrics: [
		{ key: 'Ea', label: 'Activation energy' },
		{ key: 'dH', label: 'ΔH' },
		{ key: 'cat', label: 'Catalyst left' },
		{ key: 'rate', label: 'Rate' }
	],
	goals: [
		{ text: 'Say what a catalyst is: it speeds a reaction up and is not used up', step: 2 },
		{ text: 'Show on an energy profile that a catalyst gives a route with a lower $E_a$', step: 3 },
		{ text: 'Explain why a lower $E_a$ means many more successful collisions', step: 4 },
		{ text: 'Describe how a solid catalyst works at its surface', step: 5 }
	],
	steps: [
		{
			short: 'Black powder',
			chapter: 'problem',
			title: 'What does the black powder do?',
			body: [
				'Hydrogen peroxide is sold as a mild antiseptic. It breaks down into water and oxygen, but so slowly you only see a bubble now and then.',
				'Add a pinch (0.50 g) of black manganese(IV) oxide, $\\ce{MnO2}$, and the tube <b>froths</b> with oxygen. A glowing splint held in it bursts into flame. What is the powder doing?'
			],
			callout: {
				kind: 'concept',
				text: 'Safe in class: dilute (3 %) peroxide, a small pinch of powder, goggles on, and the tube pointed away from faces.'
			},
			changes: ['+ peroxide alone', '+ peroxide with black powder', '+ the equation'],
			metrics: { Ea: '?', dH: '?', cat: '?', rate: '?' },
			scene: { entities: tubes() }
		},
		{
			short: 'Used up?',
			chapter: 'predict',
			title: 'How much powder is left at the end?',
			body: [
				'When the fizzing stops, filter the powder out, dry it and weigh it. You put in 0.50 g. How much do you get back?'
			],
			revealBody: [
				'<b>All 0.50 g</b>, and it is still the same black $\\ce{MnO2}$. Add it to fresh peroxide and it works again.',
				'A substance that speeds up a reaction without being used up is a <b>catalyst</b>. Notice that it is not in the equation: it is neither a reactant nor a product.'
			],
			changes: ['− test tubes', '+ filter and balance', '~ (after you answer) the reading appears'],
			metrics: weighBack(false).metrics,
			predict: {
				question: 'After the reaction, the powder weighs…',
				choices: [
					{
						text: '0 g: it was used up making the oxygen',
						hint: 'The oxygen comes from the peroxide: $\\ce{2H2O2 -> 2H2O + O2}$. Manganese isn’t in the products.'
					},
					{
						text: 'about 0.30 g: some of it reacted',
						hint: 'Weigh it and the balance reads 0.50 g every time, however much peroxide you use.'
					},
					{ text: '0.50 g: none of it is used up', correct: true },
					{
						text: 'more than 0.50 g: it soaked up oxygen',
						hint: 'The oxygen bubbles away, and the powder is still pure $\\ce{MnO2}$ afterwards.'
					}
				]
			},
			scene: weighBack(false).scene,
			live: ({ revealed }) => weighBack(revealed === true)
		},
		{
			short: 'A lower hill',
			chapter: 'explore',
			title: 'A different route with a lower $E_a$',
			body: [
				'A catalyst does not push particles harder. It gives the reaction a <b>different route</b>, with a lower hill to climb. Switch between catalysts for breaking down hydrogen peroxide.',
				'Iodide ions lower $E_a$ from about 75 to 56 kJ/mol. Catalase, an enzyme in your blood and in a slice of potato, lowers it to about 23 kJ/mol.'
			],
			callout: {
				kind: 'concept',
				text: 'The start and end levels do not move: the reactants and products are the same, so $\\Delta H$ stays −98 kJ/mol.'
			},
			changes: ['− filter and balance', '+ energy profile', '+ switch: which catalyst'],
			metrics: routes('none').metrics,
			interact: {
				kind: 'toggle',
				key: 'r',
				label: 'Catalyst',
				value: 'none',
				options: [
					{ value: 'none', label: 'None' },
					{ value: 'iodide', label: 'Iodide' },
					{ value: 'catalase', label: 'Catalase' }
				]
			},
			scene: routes('none').scene,
			live: (v) => routes(String(v.r))
		},
		{
			short: 'Why lower is faster',
			chapter: 'derive',
			title: 'A lower hill lets far more through',
			body: [
				'Here are the collision energies at one temperature. The catalyst doesn’t change this curve. It moves the $E_a$ line to the left.',
				'Every collision beyond the line can react, so the shaded area grows. Lowering $E_a$ from 75 to 56 kJ/mol at 25 °C gives about <b>2000 times</b> as many hard-enough collisions.'
			],
			callout: {
				kind: 'insight',
				text: 'Heating also enlarges the tail, by moving the curve. A catalyst does it by moving the line instead, with no extra heat needed.'
			},
			changes: ['− energy profile', '+ energy distribution with two $E_a$ lines', '+ working'],
			metrics: { Ea: '75 → 56 kJ/mol', dH: '−98 kJ/mol', cat: 'not used up', rate: '× about 2000' },
			scene: { entities: lowerHill() }
		},
		{
			short: 'On the surface',
			chapter: 'explore',
			title: 'How a solid catalyst works',
			body: [
				'A car’s catalytic converter turns poisonous carbon monoxide into carbon dioxide on a thin layer of platinum. Drag the slider through the four stages.',
				'The gases <b>stick</b> to the metal surface. That weakens their bonds, so they react with a lower $E_a$. The product then <b>leaves</b>, and the same spot is ready for the next molecules.'
			],
			callout: {
				kind: 'tip',
				text: 'Only the surface works, which is why converters spread the metal thinly over a honeycomb with a huge surface area.'
			},
			changes: ['− distribution', '+ platinum surface with CO and O₂', '+ slider: stage'],
			metrics: surface(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Stage', min: 1, max: 4, step: 1, value: 1 }]
			},
			scene: surface(1).scene,
			live: (v) => surface(Number(v.n))
		},
		{
			short: 'What stays the same',
			chapter: 'insight',
			title: 'What a catalyst does not change',
			body: [
				'Put both routes on one profile. The catalysed hill is lower, but the reactants start at the same level and the products end at the same level.',
				'So $\\Delta H$ is unchanged, and so is the amount of product. A catalyst gets you to the same place <b>sooner</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A catalyst does not give the particles energy, and it is not a reactant. It changes the route, not the start or the end: same $\\Delta H$, same amount of product.'
			},
			changes: [
				'− platinum surface',
				'+ both routes with $\\Delta H$',
				'+ what changes and what doesn’t'
			],
			metrics: {
				Ea: '75 → 56 kJ/mol',
				dH: '−98 kJ/mol (same)',
				cat: 'not used up',
				rate: 'faster'
			},
			scene: { entities: unchanged() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How much oxygen?',
			body: [
				'A tube holds 0.34 g of hydrogen peroxide. With a catalyst it all breaks down quickly. What volume of oxygen does it make at room temperature and pressure (RTP, 24 dm³/mol), in cm³?'
			],
			revealBody: [
				'$0.34 \\div 34.0 = 0.010$ mol of $\\ce{H2O2}$. The equation gives 1 $\\ce{O2}$ for every 2 $\\ce{H2O2}$: 0.0050 mol. Volume $= 0.0050 \\times 24\\,000 = $ <b>120 cm³</b>.',
				'Without the catalyst you would get the same 120 cm³, but only after a very long wait.'
			],
			changes: ['− profile', '+ working', '~ (after you answer) the working fills in'],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Volume of oxygen = … cm³',
				answer: 120,
				tolerance: 1,
				hints: [
					{
						values: [240],
						text: 'Look at the equation: 2 $\\ce{H2O2}$ make only 1 $\\ce{O2}$. Halve the moles.'
					},
					{
						values: [0.12, 0.24],
						text: 'That is in dm³. Give the answer in cm³ (1 dm³ = 1000 cm³).'
					},
					{ values: [8.16, 8.2], text: 'Turn grams into moles first: divide 0.34 g by 34.0 g/mol.' }
				],
				otherHint:
					'Moles of $\\ce{H2O2}$ = mass ÷ 34.0; moles of $\\ce{O2}$ = half that; then × 24 000 cm³.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>catalyst</b> speeds up a reaction and is not used up; it is not written in the equation.</li><li>It gives a different route with a <b>lower activation energy</b>.</li><li>A lower $E_a$ means far more collisions are hard enough, at the same temperature.</li><li>It does not change $\\Delta H$ or the amount of product.</li><li>Solid catalysts work at their surface; <b>enzymes</b> are the catalysts in living things.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: rate equations. How does the rate depend on each reactant’s concentration, and how do you find out?'
			},
			changes: ['− working', '+ both routes', '+ rules'],
			metrics: { Ea: 'lower', dH: 'same', cat: 'all of it', rate: 'faster' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Adding a catalyst to a reaction changes its ΔH by…',
			choices: [
				{ text: 'nothing: ΔH stays the same', correct: true },
				{ text: 'making it more negative' },
				{ text: 'making it less negative' }
			],
			explain:
				'A catalyst only offers a lower hill; the start and finish energies, and so ΔH, are unchanged.'
		},
		{
			kind: 'choice',
			question: 'How does a catalyst speed up a reaction?',
			choices: [
				{ text: 'It gives the particles more energy' },
				{ text: 'It gives a route with a lower activation energy', correct: true },
				{ text: 'It is used up as it reacts' }
			],
			explain: 'With a lower $E_a$, many more collisions are hard enough, at the same temperature.'
		},
		{
			kind: 'number',
			question:
				'$\\ce{2H2O2 -> 2H2O + O2}$. With a catalyst, 0.020 mol of $\\ce{H2O2}$ breaks down completely. What volume of oxygen forms at RTP? (1 mol of gas = 24 000 cm³)',
			answer: 240,
			tolerance: 1,
			unit: 'cm³',
			explain:
				'0.020 mol $\\ce{H2O2}$ gives 0.010 mol $\\ce{O2}$: $0.010 \\times 24\\,000 = 240$ cm³. The catalyst doesn’t change the amount.'
		}
	]
};

export default lesson;
