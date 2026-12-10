import type { Entity, Tone } from '@dfs/engine';
import { atom, glass, periodicTable } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-periodic-table/03-metals-and-non-metals.md
 * The objects and the circuit tester are built from math-2d pieces
 * (segments, rects, polygons, circles); there is no circuit entity.
 *
 * Counts from the kit's `kind`: 94 metals, 6 metalloids, 11 non-metals,
 * 7 noble gases (118). Mg 2,8,2; S 2,8,6.
 * Equations: 2Mg + O2 -> 2MgO; S + O2 -> SO2 (both balance).
 */

type Entities = Record<string, Entity>;

// ── Step 1: five objects ───────────────────────────────────────────────────
const OBJECTS: Entities = {
	oCu: segment(50, 190, 130, 190, { tone: 'accent', width: 6 }),
	oFe: polygon(
		[196, 176, 204, 176, 204, 184, 268, 184, 286, 190, 268, 196, 204, 196, 204, 204, 196, 204],
		{
			tone: 'muted',
			fill: 0.5
		}
	),
	oAl: rect(365, 160, 70, 60, { tone: 'muted', fill: 0.2 }),
	oS: polygon([530, 200, 540, 172, 565, 165, 588, 178, 592, 200, 575, 214, 545, 214], {
		tone: 'given',
		fill: 0.8
	}),
	oC: rect(670, 186, 80, 8, { tone: 'ink', fill: 0.85 })
};

const NAMES: [number, string][] = [
	[90, 'copper wire'],
	[240, 'iron nail'],
	[400, 'aluminium foil'],
	[560, 'sulfur'],
	[710, 'pencil lead']
];

function objectsScene(): Entities {
	const out: Entities = { ...OBJECTS };
	NAMES.forEach(([x, n], i) => {
		out[`oN${i}`] = text(x, 260, n, { size: 16 });
		out[`oQ${i}`] = text(x, 300, '?', { size: 24, tone: 'unknown' });
	});
	out.ask = text(400, 380, 'metal or non-metal?', { size: 20 });
	return out;
}

// ── Steps 2 and 3: the circuit tester ──────────────────────────────────────
interface Sample {
	name: string;
	label: string;
	tone: Tone;
	fill: number;
	conducts: boolean;
	kind: string;
}

const SAMPLES: Record<string, Sample> = {
	copper: {
		name: 'copper',
		label: 'copper wire',
		tone: 'accent',
		fill: 0.7,
		conducts: true,
		kind: 'metal'
	},
	iron: {
		name: 'iron',
		label: 'iron nail',
		tone: 'muted',
		fill: 0.5,
		conducts: true,
		kind: 'metal'
	},
	sulfur: {
		name: 'sulfur',
		label: 'sulfur',
		tone: 'given',
		fill: 0.8,
		conducts: false,
		kind: 'non-metal'
	},
	graphite: {
		name: 'graphite',
		label: 'pencil lead',
		tone: 'ink',
		fill: 0.85,
		conducts: true,
		kind: '?'
	}
};

function circuit(s: Sample): Entities {
	const out: Entities = {
		w1: segment(120, 100, 372, 100, { width: 3 }),
		w2: segment(428, 100, 560, 100, { width: 3 }),
		w3: segment(560, 100, 560, 320, { width: 3 }),
		w4: segment(560, 320, 460, 320, { width: 3 }),
		w5: segment(300, 320, 120, 320, { width: 3 }),
		w6: segment(120, 320, 120, 206, { width: 3 }),
		w7: segment(120, 190, 120, 100, { width: 3 }),
		batL: segment(96, 190, 144, 190, { width: 3 }),
		batS: segment(108, 206, 132, 206, { width: 6 }),
		batP: text(160, 184, '+', { size: 18 }),
		batN: text(50, 200, 'battery', { size: 15, tone: 'muted', bold: false }),
		bulb: counter(400, 100, { r: 28, tone: s.conducts ? 'given' : 'muted' }),
		bulbN: text(400, 150, 'bulb', { size: 15, tone: 'muted', bold: false }),
		samp: rect(300, 310, 160, 20, { tone: s.tone, fill: s.fill }),
		clipA: counter(300, 320, { r: 6, tone: 'ink' }),
		clipB: counter(460, 320, { r: 6, tone: 'ink' }),
		sampN: text(380, 360, s.label, { size: 16 })
	};
	if (s.conducts)
		[20, 60, 120, 160].forEach((deg, i) => {
			const a = (deg * Math.PI) / 180;
			out[`ray${i}`] = segment(
				400 + 34 * Math.cos(a),
				100 - 34 * Math.sin(a),
				400 + 48 * Math.cos(a),
				100 - 48 * Math.sin(a),
				{ tone: 'given', width: 3 }
			);
		});
	return out;
}

function testScene(key: string) {
	const s = SAMPLES[key] ?? SAMPLES.copper!;
	return {
		scene: {
			entities: {
				...circuit(s),
				v1: text(680, 160, s.conducts ? 'Bulb lights!' : 'Bulb stays dark', {
					size: 18,
					tone: s.conducts ? 'result' : 'muted'
				}),
				v2: text(680, 195, s.conducts ? 'conductor' : 'insulator', { size: 16, bold: false })
			}
		},
		metrics: { mat: s.name, conducts: s.conducts ? 'yes' : 'no', kind: s.kind, outer: '?' }
	};
}

function carbonScene(revealed: boolean): Entities {
	const out: Entities = {
		...circuit(SAMPLES.graphite!),
		v1: text(680, 160, 'graphite conducts…', { size: 16 }),
		v2: text(680, 195, revealed ? 'non-metal' : 'so carbon is a…?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		out.dia = polygon([680, 268, 706, 294, 680, 330, 654, 294], { tone: 'blue', fill: 0.3 });
		out.diaN1 = text(680, 360, 'diamond: also carbon,', { size: 15, bold: false });
		out.diaN2 = text(680, 384, 'no current', { size: 15, bold: false });
	}
	return out;
}

// ── Step 5: the table by kind ──────────────────────────────────────────────
const LEGEND: [Tone, string][] = [
	['blue', 'metals 94'],
	['teal', 'metalloids 6'],
	['given', 'non-metals 11'],
	['unknown', 'noble gases 7']
];

function legend(): Entities {
	const out: Entities = {};
	LEGEND.forEach(([tone, t], i) => {
		const x = 80 + i * 180;
		out[`lg${i}`] = counter(x, 410, { r: 9, tone });
		out[`lg${i}t`] = text(x + 16, 410, t, { size: 15, anchor: 'start', bold: false });
	});
	return out;
}

// ── Step 6: magnesium and sulfur ───────────────────────────────────────────
const twoAtoms: Entities = {
	mg: atom(200, 190, [2, 8, 2], {
		nucleus: 'Mg',
		r0: 30,
		gap: 22,
		outerTone: 'blue',
		label: 'magnesium: 2, 8, 2'
	}),
	s: atom(560, 190, [2, 8, 6], {
		nucleus: 'S',
		r0: 30,
		gap: 22,
		outerTone: 'given',
		label: 'sulfur: 2, 8, 6'
	}),
	mgT: text(200, 340, 'few outer electrons: loses them', { size: 16, tone: 'blue' }),
	sT: text(560, 340, 'nearly full: gains electrons', { size: 16, tone: 'given' }),
	ions: text(400, 395, 'metal → positive ion · non-metal → negative ion', { size: 16 })
};

// ── Step 7: the oxide test ─────────────────────────────────────────────────
const oxides: Entities = {
	eqMg: text(200, 110, '$\\ce{2Mg + O2 -> 2MgO}$', { size: 20 }),
	eqS: text(560, 110, '$\\ce{S + O2 -> SO2}$', { size: 20 }),
	bMg: glass('beaker', 200, 320, { fill: 0.55, liquid: '#3a63d8', liquidAlpha: 0.55 }),
	bS: glass('beaker', 560, 320, { fill: 0.55, liquid: '#e0402f', liquidAlpha: 0.55 }),
	bMgN: text(200, 355, 'magnesium oxide + water', { size: 16 }),
	bSN: text(560, 355, 'sulfur dioxide + water', { size: 16 }),
	bMgV: text(200, 395, 'litmus turns blue: alkaline', { size: 16, tone: 'blue' }),
	bSV: text(560, 395, 'litmus turns red: acidic', { size: 16, tone: 'error' })
};

const RULES = [
	'Metals: shiny, conduct, bend',
	'Non-metals: dull, insulate, brittle',
	'Use several properties, not one',
	'Metals: 1–3 outer electrons, lose them',
	'Metal oxides alkaline, non-metal acidic'
];

const lesson: LessonInput = {
	id: 'metals-and-non-metals',
	title: 'Metals and non-metals',
	summary:
		'A pencil lead lights a bulb, but it is not a metal. Find out how chemists really tell metals from non-metals, and why most of the table is metal.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['groups-and-periods'],
	metrics: [
		{ key: 'mat', label: 'Material' },
		{ key: 'conducts', label: 'Conducts?' },
		{ key: 'kind', label: 'Kind' },
		{ key: 'outer', label: 'Outer shell' }
	],
	goals: [
		{
			text: 'Test materials for conducting electricity, and see that one test is not enough',
			step: 3
		},
		{ text: 'List the physical properties that tell metals from non-metals', step: 4 },
		{ text: 'Find metals, non-metals and metalloids on the periodic table', step: 5 },
		{ text: 'Explain the split using outer electrons', step: 6 },
		{
			text: 'Use the oxide test: metal oxides are alkaline, non-metal oxides are acidic',
			step: 7
		}
	],
	steps: [
		{
			short: 'Five things',
			chapter: 'problem',
			title: 'Which of these are metals?',
			body: [
				'Here are five things you might find at home or school: a copper wire, an iron nail, aluminium foil, a lump of yellow sulfur and the lead from a pencil.',
				'Some are made of <b>metals</b> and some of <b>non-metals</b>. How could you tell which is which, without being told?'
			],
			callout: {
				kind: 'concept',
				text: 'Pencil “lead” contains no lead at all. It is graphite, a form of carbon, mixed with clay.'
			},
			changes: ['+ five objects', '+ a “?” under each'],
			metrics: { mat: '?', conducts: '?', kind: '?', outer: '?' },
			scene: { entities: objectsScene() }
		},
		{
			short: 'Light the bulb',
			chapter: 'explore',
			title: 'Test: does it conduct electricity?',
			body: [
				'A battery, a bulb and some wire make a <b>circuit tester</b>. Put a material across the gap. If electricity can flow through it, the bulb lights.',
				'Try each one. Copper and iron light the bulb, like the metal in every electric wire. Sulfur does not. Now try the pencil lead.'
			],
			callout: {
				kind: 'tip',
				text: 'A material that lets electricity flow is a <b>conductor</b>. One that doesn’t is an <b>insulator</b>, like the plastic coat on a wire.'
			},
			changes: ['− the five objects', '+ circuit tester', '+ material toggle'],
			metrics: testScene('copper').metrics,
			interact: {
				kind: 'toggle',
				key: 'mat',
				label: 'Material',
				value: 'copper',
				options: [
					{ value: 'copper', label: 'copper' },
					{ value: 'iron', label: 'iron' },
					{ value: 'sulfur', label: 'sulfur' },
					{ value: 'graphite', label: 'pencil lead' }
				]
			},
			scene: testScene('copper').scene,
			live: (v) => testScene(String(v.mat))
		},
		{
			short: 'Is carbon a metal?',
			chapter: 'predict',
			title: 'The pencil lead lights the bulb. So is carbon a metal?',
			body: [
				'Graphite is a form of the element carbon, and it conducts electricity. Does that make carbon a metal?'
			],
			revealBody: [
				'<b>No, carbon is a non-metal.</b> Graphite is dull black, and a pencil lead snaps instead of bending. Diamond is carbon too, and it does not conduct at all.',
				'Conducting is one clue, not the whole answer. Chemists look at several properties together.'
			],
			callout: {
				kind: 'insight',
				text: 'Graphite conducts because of the way its carbon atoms are joined in flat layers. A later lesson on diamond and graphite shows how.'
			},
			changes: ['~ pencil lead in the gap', '+ question', '+ (after you answer) diamond'],
			metrics: { mat: 'graphite', conducts: 'yes', kind: '?', outer: '?' },
			predict: {
				question: 'Graphite conducts electricity. Carbon is…',
				choices: [
					{
						text: 'a metal, because it conducts',
						hint: 'Conducting is only one test. Graphite is dull and snaps when you bend it; metals shine and bend.'
					},
					{ text: 'a non-metal that happens to conduct', correct: true },
					{
						text: 'half metal, half non-metal',
						hint: 'Such elements exist (metalloids, like silicon), but carbon’s other properties are all non-metal ones: dull and brittle.'
					},
					{
						text: 'a metal in pencils, a non-metal in diamonds',
						hint: 'An element is the same element whatever shape its atoms take. Carbon is one kind of element.'
					}
				]
			},
			scene: { entities: carbonScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: carbonScene(true) },
							metrics: { mat: 'graphite', conducts: 'yes', kind: 'non-metal', outer: '?' }
						}
					: {}
		},
		{
			short: 'Many clues',
			chapter: 'insight',
			title: 'The properties that tell them apart',
			body: [
				'Metals are <b>shiny</b>, conduct electricity and heat, and can be hammered flat or pulled into wire. Silver can be beaten into varak so thin you can eat it on a sweet. A steel tiffin box or a temple bell rings when you tap it.',
				'Non-metals are mostly <b>dull</b>, do not conduct, and shatter if they are solid. Many are gases, like oxygen and nitrogen.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every metal is a hard solid. Mercury is a liquid at room temperature, and sodium is soft enough to cut with a knife. Decide using several properties together, never on one alone.'
			},
			changes: ['− circuit tester', '+ table of properties'],
			metrics: { mat: '?', conducts: '?', kind: '?', outer: '?' },
			scene: {
				entities: {
					props: table(
						40,
						70,
						[
							['Property', 'Metals', 'Non-metals'],
							['Look', 'shiny', 'dull'],
							['Electricity and heat', 'conduct', 'do not (mostly)'],
							['Hit with a hammer', 'flatten, bend', 'shatter'],
							['Tapped', 'ring', 'thud'],
							['At room temperature', 'solid (not mercury)', 'solid, liquid or gas'],
							['Melting point', 'mostly high', 'mostly low']
						],
						{ colW: [220, 250, 250], rowH: 40, size: 16, highlightCol: 1, tone: 'blue' }
					)
				}
			}
		},
		{
			short: 'On the table',
			chapter: 'explore',
			title: 'Where the metals are',
			body: [
				'Colour the periodic table by kind and a clear pattern appears. <b>Metals fill the left and the middle</b>: 94 of the 118 elements, about 4 in every 5. The non-metals sit in the top right corner, with the noble gases in the last column.',
				'Between them runs a staircase of <b>metalloids</b>, like silicon, with some properties of each. Silicon is a poor conductor that can be made to conduct, which is why computer chips are made of it.'
			],
			callout: {
				kind: 'concept',
				text: 'Hydrogen sits at the top left, but it is a non-metal gas.'
			},
			changes: ['− property table', '+ periodic table coloured by kind', '+ legend with counts'],
			metrics: { mat: 'all elements', conducts: '?', kind: '94 metals', outer: '?' },
			scene: {
				entities: {
					pt: periodicTable(58, 40, {
						cell: 38,
						cellH: 36,
						fBlock: true,
						colorBy: 'kind'
					}),
					...legend()
				}
			}
		},
		{
			short: 'Outer electrons',
			chapter: 'derive',
			title: 'Why metals are on the left',
			body: [
				'Atoms on the left of the table have <b>few outer electrons</b>, 1, 2 or 3. They lose them easily, becoming positive ions. That is what makes an element a metal. The loose electrons also carry electric current.',
				'Atoms on the right have outer shells that are <b>nearly full</b>. They gain or share electrons instead of losing them. Magnesium, with 2 outer electrons, is a metal; sulfur, with 6, is a non-metal.'
			],
			callout: {
				kind: 'concept',
				text: 'An ion is an atom that has lost or gained electrons, so it has a charge. Magnesium forms $\\ce{Mg^2+}$; sulfur forms $\\ce{S^2-}$.'
			},
			changes: ['− periodic table', '+ magnesium and sulfur atoms', '+ labels'],
			metrics: { mat: 'Mg and S', conducts: '?', kind: 'metal / non-metal', outer: '2 / 6' },
			scene: { entities: twoAtoms }
		},
		{
			short: 'The oxide test',
			chapter: 'technique',
			title: 'Burn it, dissolve it, test it',
			body: [
				'A chemical test is the surest. Burn the element in oxygen to make its <b>oxide</b>, add water and dip in litmus, a dye that turns red in acids and blue in alkalis.',
				'Metal oxides are <b>alkaline</b> (basic): magnesium oxide turns litmus blue. Non-metal oxides are <b>acidic</b>: sulfur dioxide turns it red. A teacher does this: burning magnesium is too bright to stare at, and sulfur dioxide is poisonous, so it is made in a fume cupboard.'
			],
			callout: {
				kind: 'insight',
				text: 'Chuna, the lime used with paan, is made from calcium oxide, a metal oxide. That is why it turns yellow haldi red: haldi changes colour in an alkali.'
			},
			changes: ['− the atoms', '+ two beakers with litmus', '+ the two burning equations'],
			metrics: { mat: 'Mg and S', conducts: '?', kind: 'metal / non-metal', outer: '2 / 6' },
			scene: { entities: oxides }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Metals</b> are shiny, conduct electricity and heat, can be hammered and drawn into wire, and ring when struck.</li><li><b>Non-metals</b> are mostly dull, do not conduct, and are brittle if solid; many are gases.</li><li>One property is not enough: graphite conducts but carbon is a non-metal; mercury is a liquid metal.</li><li>About 4 in 5 elements are metals, on the left and in the middle; non-metals are top right, with metalloids on the staircase between.</li><li>Metal atoms have few outer electrons and lose them; non-metal atoms gain or share electrons.</li><li>Metal oxides are alkaline; non-metal oxides are acidic.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: group 1, the metals so soft you can cut them and so reactive they are kept under oil.'
			},
			changes: ['− beakers', '+ small table by kind', '+ recap card'],
			metrics: { mat: 'all elements', conducts: '?', kind: '94 metals', outer: '?' },
			scene: {
				entities: {
					pt: periodicTable(30, 90, { cell: 20, show: 'blank', colorBy: 'kind' }),
					cap: text(210, 270, 'metals left, non-metals right', { size: 16 }),
					rules: panel(410, 70, 365, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A solid element is dull, shatters when hit, and does not conduct electricity. It is most likely…',
			choices: [
				{ text: 'a metal' },
				{ text: 'a non-metal', correct: true },
				{ text: 'a transition metal' },
				{ text: 'an alloy' }
			],
			explain:
				'Dull, brittle and not conducting: all three clues point the same way, to a non-metal such as sulfur.'
		},
		{
			kind: 'choice',
			question:
				'An element burns to make an oxide. In water, the oxide turns litmus blue. The element is probably…',
			choices: [
				{ text: 'a metal', correct: true },
				{ text: 'a non-metal' },
				{ text: 'a noble gas' },
				{ text: 'carbon' }
			],
			explain:
				'Metal oxides are alkaline (basic) and turn litmus blue; non-metal oxides are acidic and turn it red.'
		}
	]
};

export default lesson;
