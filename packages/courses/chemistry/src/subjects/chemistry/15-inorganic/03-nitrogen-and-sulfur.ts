import type { Entity } from '@dfs/engine';
import { glass, molecule } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-inorganic/03-nitrogen-and-sulfur.md
 * Bond enthalpies (kJ/mol): N≡N 945, O=O 496, H–H 436.
 * Oxidation numbers: NH3 −3, N2 0, N2O +1, NO +2, NO2 +4, HNO3 +5; H2S −2, SO2 +4, SO3 +6, H2SO4 +6.
 * Ostwald: 4NH3 + 5O2 → 4NO + 6H2O; 2NO + O2 → 2NO2; 4NO2 + O2 + 2H2O → 4HNO3.
 * Contact: S + O2 → SO2; 2SO2 + O2 ⇌ 2SO3 (ΔH = −196 kJ/mol); SO3 + H2SO4 → H2S2O7; H2S2O7 + H2O → 2H2SO4.
 */

type Entities = Record<string, Entity>;

// ── Step 3: the ladder ─────────────────────────────────────────────────────
interface Rung {
	f: string;
	sub: string;
	ox: number;
	name: string;
	use: string;
}
const LADDER: Rung[] = [
	{ f: 'NH3', sub: 'NH₃', ox: -3, name: 'ammonia', use: 'fertilisers, smelling salts' },
	{ f: 'N2', sub: 'N₂', ox: 0, name: 'nitrogen gas', use: '78% of the air' },
	{ f: 'N2O', sub: 'N₂O', ox: 1, name: 'nitrous oxide', use: 'laughing gas, used by dentists' },
	{ f: 'NO', sub: 'NO', ox: 2, name: 'nitrogen monoxide', use: 'made by lightning and engines' },
	{ f: 'NO2', sub: 'NO₂', ox: 4, name: 'nitrogen dioxide', use: 'the brown gas in city smog' },
	{ f: 'HNO3', sub: 'HNO₃', ox: 5, name: 'nitric acid', use: 'makes fertilisers and dyes' }
];

const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
const rungY = (ox: number) => 400 - (ox + 3) * 42.5;

function ladder(x: number, chosen: number, numbers: boolean): Entities {
	const out: Entities = { rail: segment(x, 50, x, 410, { tone: 'muted', width: 3 }) };
	if (numbers)
		for (let ox = -3; ox <= 5; ox++) {
			out[`tick${ox + 3}`] = segment(x - 8, rungY(ox), x + 8, rungY(ox), { width: 2 });
			out[`num${ox + 3}`] = text(x - 18, rungY(ox), sign(ox), {
				size: 15,
				anchor: 'end',
				tone: 'muted'
			});
		}
	LADDER.forEach((r, i) => {
		out[`lc${i}`] = text(x + 25, rungY(r.ox), `$\\ce{${r.f}}$`, {
			size: 18,
			anchor: 'start',
			tone: i === chosen ? 'ink' : 'muted',
			bold: i === chosen
		});
	});
	return out;
}

function ladderScene(pick: number) {
	const i = Math.max(0, Math.min(5, Math.round(pick) - 1));
	const r = LADDER[i]!;
	return {
		scene: {
			entities: {
				...ladder(140, i, true),
				mark: counter(140, rungY(r.ox), { r: 9, tone: 'accent' }),
				big: text(540, 150, `$\\ce{${r.f}}$`, { size: 48 }),
				bigOx: text(540, 205, `oxidation number ${sign(r.ox)}`, { size: 18, tone: 'accent' }),
				name: text(540, 250, r.name, { size: 20 }),
				use: text(540, 285, r.use, { size: 16, tone: 'muted' })
			}
		},
		metrics: { sub: r.sub, ox: sign(r.ox), bond: 945 }
	};
}

// ── Steps 5–6: the two processes ───────────────────────────────────────────
const BOX_X = [40, 233, 426, 620];

function route(
	fs: string[],
	oxs: string[],
	conds: string[],
	title: string,
	eqs: string[]
): Entities {
	const out: Entities = {};
	fs.forEach((f, i) => {
		const x = BOX_X[i]!;
		out[`bx${i}`] = rect(x, 80, 120, 60, { tone: 'blue', fill: 0.12 });
		out[`bf${i}`] = text(x + 60, 110, `$\\ce{${f}}$`, { size: 22 });
		out[`bo${i}`] = text(x + 60, 165, oxs[i]!, { size: 18, tone: 'accent' });
		if (i < 3) {
			out[`ar${i}`] = segment(x + 126, 110, BOX_X[i + 1]! - 6, 110, { width: 2.5, arrow: 'end' });
			out[`cd${i}`] = text((x + 120 + BOX_X[i + 1]!) / 2, 62, conds[i]!, {
				size: 14,
				tone: 'muted'
			});
		}
	});
	out.eqs = panel(60, 210, 680, eqs, { title, size: 18 });
	return out;
}

const OSTWALD = route(
	['NH3', 'NO', 'NO2', 'HNO3'],
	['−3', '+2', '+4', '+5'],
	['Pt–Rh, 850 °C', '+ O₂, cool', '+ water, air'],
	'Ostwald process',
	[
		'1. $\\ce{4NH3 + 5O2 -> 4NO + 6H2O}$',
		'2. $\\ce{2NO + O2 -> 2NO2}$',
		'3. $\\ce{4NO2 + O2 + 2H2O -> 4HNO3}$'
	]
);

const CONTACT = route(
	['S', 'SO2', 'SO3', 'H2SO4'],
	['0', '+4', '+6', '+6'],
	['burn in air', 'V₂O₅, 450 °C', 'via oleum'],
	'Contact process',
	[
		'1. $\\ce{S + O2 -> SO2}$',
		'2. $\\ce{2SO2 + O2 <=> 2SO3}$   ΔH = −196 kJ/mol',
		'3. $\\ce{SO3 + H2SO4 -> H2S2O7}$',
		'4. $\\ce{H2S2O7 + H2O -> 2H2SO4}$'
	]
);

function n2(x: number, y: number, spread: number) {
	return molecule(x, y, 'nitrogen', {
		mode: 'letters',
		spread,
		lonePairs: [0, 180, 1, 0]
	});
}

function bondScene(revealed: boolean): Entities {
	return {
		n2: n2(200, 200, 2.2),
		n2L: text(200, 270, '$\\ce{N#N}$: a triple bond', { size: 18 }),
		be: panel(
			400,
			120,
			370,
			[
				`$\\ce{N#N}$: ${revealed ? '945' : '?'} kJ/mol`,
				'$\\ce{O=O}$: 496 kJ/mol',
				'$\\ce{H-H}$: 436 kJ/mol'
			],
			{
				title: 'Energy to break one mole of bonds',
				size: 18,
				...(revealed ? { highlight: 0 } : {})
			}
		)
	};
}

const RULES = [
	'$\\ce{N#N}$: 945 kJ/mol, unreactive',
	'O −2, H +1, total = charge',
	'N: −3 to +5; S: −2 to +6',
	'Ostwald: Pt–Rh; Contact: V₂O₅',
	'Always add acid to water'
];

const lesson: LessonInput = {
	id: 'nitrogen-and-sulfur',
	title: 'Nitrogen, sulfur and their acids',
	summary:
		'The air is 78% nitrogen, yet farmers buy nitrogen in sacks. Follow nitrogen and sulfur up a ladder of oxidation numbers to the two acids industry makes most.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['p-block', 'haber-process'],
	metrics: [
		{ key: 'sub', label: 'Substance' },
		{ key: 'ox', label: 'Ox. number' },
		{ key: 'bond', label: 'N≡N bond' }
	],
	goals: [
		{
			text: 'Explain why nitrogen gas is so unreactive, using the $\\ce{N#N}$ bond enthalpy',
			step: 2
		},
		{ text: 'Work out oxidation numbers of nitrogen and sulfur in their compounds', step: 4 },
		{
			text: 'Follow the Ostwald process from ammonia to nitric acid with balanced equations',
			step: 5
		},
		{
			text: 'Follow the Contact process from sulfur to sulfuric acid and explain its conditions',
			step: 6
		},
		{
			text: 'Describe concentrated sulfuric acid as a dehydrating agent and how to dilute it safely',
			step: 7
		}
	],
	steps: [
		{
			short: 'Air full of nitrogen',
			chapter: 'problem',
			title: 'Why do farmers buy nitrogen?',
			body: [
				'Every breath you take is <b>78% nitrogen</b>. Plants need nitrogen too: it is in every protein and in the green chlorophyll of their leaves.',
				'Yet farmers across India spread millions of tonnes of urea and ammonium nitrate on their fields each year. <b>Why can’t crops use the nitrogen that surrounds them?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Nitrogen and sulfur are p-block non-metals, in groups 15 and 16. Both end up in acids that industry makes by the million tonnes: nitric acid and sulfuric acid.'
			},
			changes: ['+ what air is made of', '+ a field and a sack of urea'],
			metrics: { sub: '?', ox: '?', bond: '?' },
			scene: {
				entities: {
					airT: text(360, 55, 'What air is made of', { size: 17 }),
					airN: rect(60, 80, 468, 50, { tone: 'blue', fill: 0.35 }),
					airO: rect(528, 80, 126, 50, { tone: 'teal', fill: 0.35 }),
					airX: rect(654, 80, 6, 50, { tone: 'muted', fill: 0.5 }),
					airNL: text(294, 155, 'nitrogen $\\ce{N2}$: 78%', { size: 17 }),
					airOL: text(591, 155, 'oxygen: 21%', { size: 16 }),
					field: rect(40, 330, 720, 70, { tone: 'result', fill: 0.3 }),
					sack: polygon([180, 330, 260, 330, 250, 250, 232, 236, 208, 236, 190, 250], {
						tone: 'given',
						fill: 0.5
					}),
					sackL: text(220, 292, 'urea', { size: 16 }),
					need: text(500, 230, 'plants need nitrogen', { size: 17 }),
					buy: text(500, 260, 'farmers buy it in sacks', { size: 17 }),
					q: text(680, 250, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A locked molecule',
			chapter: 'predict',
			title: 'What stops plants using the nitrogen in air?',
			body: [
				'The two atoms in a nitrogen molecule share <b>three pairs</b> of electrons, a triple bond. Each atom also keeps a lone pair.',
				'Why can’t a plant pull this molecule apart and use the nitrogen?'
			],
			revealBody: [
				'<b>The triple bond is too strong to break.</b> It takes 945 kJ/mol, nearly twice as much as the double bond in oxygen. So nitrogen gas hardly reacts with anything at everyday temperatures.',
				'Only three things break it on a large scale: lightning, bacteria in the root nodules of peas, beans and dal plants, and the Haber process, which makes ammonia with an iron catalyst at about 450 °C and 200 atm.'
			],
			callout: {
				kind: 'insight',
				text: 'Ammonia from the Haber process is the starting point. Turn it into nitric acid, and the two together make ammonium nitrate: $\\ce{NH3 + HNO3 -> NH4NO3}$.'
			},
			changes: [
				'− air bar and field',
				'+ a nitrogen molecule',
				'+ bond-energy panel',
				'~ (after you answer) the N≡N energy fills in'
			],
			metrics: { sub: 'N₂', ox: 0, bond: '?' },
			predict: {
				question: 'Plants can’t use the nitrogen in air because…',
				choices: [
					{
						text: 'nitrogen gas is poisonous to plants',
						hint: 'You breathe 78% nitrogen all day and it does you no harm. It isn’t poisonous, it is unreactive.'
					},
					{
						text: 'the N₂ molecule is too big to get into a leaf',
						hint: 'An N₂ molecule is tiny, about the size of a water molecule, and gets into leaves easily. The problem is what happens next.'
					},
					{
						text: 'the triple bond holding the two atoms together is very hard to break',
						correct: true
					},
					{
						text: 'there isn’t much nitrogen in air',
						hint: 'Look back at the bar: air is 78% nitrogen. There is plenty; it is locked away.'
					}
				]
			},
			scene: { entities: bondScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: bondScene(true) },
							metrics: { sub: 'N₂', ox: 0, bond: 945 }
						}
					: {}
		},
		{
			short: 'Nitrogen’s ladder',
			chapter: 'explore',
			title: 'Nitrogen’s ladder of oxidation numbers',
			body: [
				'Nitrogen forms compounds with oxidation numbers from <b>−3 to +5</b>. An oxidation number counts how many electrons an atom has, on paper, lost (+) or gained (−) compared with the free element.',
				'Drag the slider up the ladder. Going up means losing electrons to oxygen: <b>oxidation</b>. Going down means gaining them: <b>reduction</b>. Nitric acid is at the very top: nitrogen has used all five of its outer electrons.'
			],
			callout: {
				kind: 'tip',
				text: 'The top of the ladder is the group’s highest oxidation state, group − 10 = +5, as the p-block lesson showed. The bottom, −3, is where nitrogen has gained three electrons to fill its outer shell.'
			},
			changes: [
				'− molecule and panel',
				'+ oxidation-number ladder',
				'+ chosen compound',
				'+ ladder slider'
			],
			metrics: ladderScene(5).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'c', label: 'Compound', min: 1, max: 6, step: 1, value: 5 }]
			},
			scene: ladderScene(5).scene,
			live: (v) => ladderScene(Number(v.c))
		},
		{
			short: 'Counting to +5',
			chapter: 'derive',
			title: 'Working out an oxidation number',
			body: [
				'Oxidation numbers follow a few rules. A free element is 0. Oxygen in a compound is almost always −2, and hydrogen bonded to a non-metal is +1. The numbers in a molecule <b>add up to zero</b>; in an ion, to its charge.',
				'In nitric acid, $\\ce{HNO3}$: $(+1) + x + 3 \\times (-2) = 0$, so $x = +5$. In sulfuric acid, $\\ce{H2SO4}$: $2 \\times (+1) + x + 4 \\times (-2) = 0$, so sulfur is <b>+6</b>, its highest state.'
			],
			callout: {
				kind: 'warn',
				text: 'An oxidation number is not a real charge. There is no $\\ce{N^5+}$ ion inside nitric acid: its bonds are covalent. The number is bookkeeping that tracks where electrons have moved, which is what makes it so useful in redox.'
			},
			changes: [
				'~ the ladder shrinks to the side',
				'+ rules panel',
				'+ worked panel',
				'+ sulfur’s oxidation numbers'
			],
			metrics: { sub: 'HNO₃ and H₂SO₄', ox: '+5 and +6', bond: 945 },
			scene: {
				entities: {
					...ladder(60, 5, false),
					rules: panel(
						230,
						70,
						260,
						[
							'free element: 0',
							'O in compounds: −2',
							'H with non-metals: +1',
							'all add up to the charge'
						],
						{ title: 'Rules', size: 16 }
					),
					work: panel(
						510,
						70,
						265,
						[
							'$\\ce{HNO3}$: $1 + x - 6 = 0$',
							'so N = +5',
							'$\\ce{H2SO4}$: $2 + x - 8 = 0$',
							'so S = +6'
						],
						{ title: 'Worked', size: 17, highlight: 3 }
					),
					sT: text(500, 290, 'sulfur’s ladder', { size: 16, tone: 'muted' }),
					s0: text(275, 335, '$\\ce{H2S}$ −2', { size: 18 }),
					s1: text(380, 335, '$\\ce{S}$ 0', { size: 18 }),
					s2: text(475, 335, '$\\ce{SO2}$ +4', { size: 18 }),
					s3: text(585, 335, '$\\ce{SO3}$ +6', { size: 18 }),
					s4: text(705, 335, '$\\ce{H2SO4}$ +6', { size: 18 })
				}
			}
		},
		{
			short: 'Ostwald process',
			chapter: 'technique',
			title: 'From ammonia to nitric acid: the Ostwald process',
			body: [
				'Industry climbs nitrogen’s ladder in three steps. Ammonia and air pass over a hot <b>platinum–rhodium gauze</b>, which catalyses the first step to nitrogen monoxide. On cooling, it reacts with more oxygen to give brown nitrogen dioxide.',
				'Finally, nitrogen dioxide and air are bubbled through water to give <b>nitric acid</b>. Each step raises nitrogen’s oxidation number: −3, +2, +4, +5.'
			],
			callout: {
				kind: 'tip',
				text: 'Check each equation by counting atoms. In step 1: 4 N, 12 H and 10 O on each side.'
			},
			changes: [
				'− ladder and panels',
				'+ four boxes with oxidation numbers',
				'+ Ostwald equations'
			],
			metrics: { sub: 'NH₃ → HNO₃', ox: '−3 → +5', bond: 945 },
			scene: { entities: OSTWALD }
		},
		{
			short: 'Contact process',
			chapter: 'technique',
			title: 'From sulfur to sulfuric acid: the Contact process',
			body: [
				'Sulfuric acid is made from sulfur in a very similar climb. Sulfur burns to sulfur dioxide. Then sulfur dioxide and oxygen meet a <b>vanadium(V) oxide</b> catalyst at about 450 °C and about 2 atm, giving sulfur trioxide.',
				'Step 2 is a reversible, exothermic reaction, like the Haber process. A lower temperature would give more $\\ce{SO3}$ at equilibrium, but too slowly. Around 450 °C with a catalyst is the <b>compromise</b>, and already converts about 99% of the $\\ce{SO2}$.'
			],
			callout: {
				kind: 'insight',
				text: 'Sulfur trioxide is not put straight into water: the reaction gives out so much heat that it makes a fog of acid droplets. It is absorbed in concentrated sulfuric acid to make oleum, $\\ce{H2S2O7}$, which is then diluted.'
			},
			changes: [
				'~ the boxes change to sulfur compounds',
				'~ the panel becomes the Contact process'
			],
			metrics: { sub: 'S → H₂SO₄', ox: '0 → +6', bond: 945 },
			scene: { entities: CONTACT }
		},
		{
			short: 'Handle with care',
			chapter: 'insight',
			title: 'Concentrated sulfuric acid grabs water',
			body: [
				'Concentrated sulfuric acid pulls water out of almost anything. Pour it onto sugar and the sugar turns black, swells into a hot column of <b>carbon</b>, and gives off steam: the acid has removed the hydrogen and oxygen as water. It is a <b>dehydrating agent</b>.',
				'Mixing it with water gives out a great deal of heat. So it is always diluted by adding the acid slowly to a lot of water, stirring all the time.'
			],
			callout: {
				kind: 'warn',
				text: 'Never add water to concentrated acid. The first drops of water boil on contact and spit hot acid out of the container. Teachers do the sugar demonstration in a fume cupboard, with goggles and gloves.'
			},
			changes: [
				'− boxes and panel',
				'+ sugar and acid beaker',
				'+ dehydration equation',
				'+ diluting safely'
			],
			metrics: { sub: 'H₂SO₄', ox: '+6', bond: 945 },
			scene: {
				entities: {
					carbon: rect(140, 150, 60, 220, { tone: 'ink', fill: 0.85 }),
					sugar: glass('beaker', 170, 390, {
						w: 140,
						h: 130,
						fill: 0.15,
						liquid: 'muted',
						solid: 0.1,
						solidColor: '#f2f2f2'
					}),
					sugarL: text(170, 415, 'sugar + conc. $\\ce{H2SO4}$', { size: 15 }),
					dehyd: panel(
						330,
						90,
						440,
						['$\\ce{C12H22O11 -> 12C + 11H2O}$', 'the acid takes the water out of sugar'],
						{ title: 'Dehydration', size: 18, highlight: 0 }
					),
					water: glass('beaker', 520, 390, {
						w: 110,
						h: 110,
						fill: 0.6,
						liquid: 'blue',
						liquidAlpha: 0.2
					}),
					pour: segment(610, 240, 550, 300, { tone: 'accent', width: 3, arrow: 'end' }),
					pourL1: text(640, 330, 'acid into water,', { size: 15, anchor: 'start' }),
					pourL2: text(640, 354, 'slowly, stirring', { size: 15, anchor: 'start' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Nitrogen gas is unreactive because the $\\ce{N#N}$ triple bond needs <b>945 kJ/mol</b> to break.</li><li>Oxidation numbers: free element 0, O −2, H +1, and the total equals the overall charge. They are bookkeeping, not real charges.</li><li>Nitrogen runs from −3 ($\\ce{NH3}$) to +5 ($\\ce{HNO3}$); sulfur from −2 ($\\ce{H2S}$) to +6 ($\\ce{H2SO4}$).</li><li><b>Ostwald</b>: $\\ce{NH3 -> NO -> NO2 -> HNO3}$ over a Pt–Rh catalyst. <b>Contact</b>: $\\ce{S -> SO2 -> SO3 -> H2SO4}$ over $\\ce{V2O5}$ at about 450 °C.</li><li>Concentrated sulfuric acid is a dehydrating agent; always add acid to water.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the d-block, where metals like iron and copper switch between several oxidation states.'
			},
			changes: ['− the beakers', '+ nitrogen molecule and both routes', '+ rules card'],
			metrics: { sub: 'HNO₃ and H₂SO₄', ox: '+5 and +6', bond: 945 },
			scene: {
				entities: {
					n2: n2(200, 120, 1.3),
					n2L: text(200, 180, '945 kJ/mol', { size: 17, tone: 'muted' }),
					rN: text(200, 260, '$\\ce{NH3 -> NO -> NO2 -> HNO3}$', { size: 18 }),
					rS: text(200, 320, '$\\ce{S -> SO2 -> SO3 -> H2SO4}$', { size: 18 }),
					rules: panel(420, 70, 355, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the oxidation number of sulfur in the sulfite ion, $\\ce{SO3^2-}$?',
			answer: 4,
			explain: '$x + 3(-2) = -2$, so $x = +4$.'
		},
		{
			kind: 'choice',
			question: 'Which catalyst speeds up the Contact process step that makes sulfur trioxide?',
			choices: [
				{ text: 'a platinum–rhodium gauze' },
				{ text: 'iron' },
				{ text: 'vanadium(V) oxide', correct: true },
				{ text: 'nickel' }
			],
			explain:
				'$\\ce{2SO2 + O2 <=> 2SO3}$ runs over vanadium(V) oxide at about 450 °C. Platinum–rhodium is for the Ostwald process.'
		},
		{
			kind: 'choice',
			question:
				'$\\ce{2SO2 + O2 <=> 2SO3}$ is exothermic. Why isn’t it run at a much lower temperature than 450 °C?',
			choices: [
				{ text: 'A lower temperature would give less $\\ce{SO3}$ at equilibrium' },
				{ text: 'The catalyst only exists above 450 °C' },
				{ text: 'Sulfur dioxide would condense' },
				{ text: 'It would give more $\\ce{SO3}$, but far too slowly', correct: true }
			],
			explain:
				'Cooler conditions favour the exothermic forward reaction, but the rate drops. About 450 °C with a catalyst is the compromise.'
		}
	]
};

export default lesson;
