import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-acids-bases-salts/05-acids-and-metals.md
 * The reaction tube keeps the id `tube` in steps 2–4 so the metal and its
 * bubbles change in place. No kit entity for a kadai, a lit splint or a
 * delivery tube: a half-ellipse polygon, a thick segment with a flame
 * counter, and an open polygon. Equations checked atom by atom (see the
 * storyboard): Mg + 2HCl, Zn + H2SO4, Fe + 2HCl, CaCO3 + 2HCl, NaHCO3 + HCl.
 */

type Entities = Record<string, Entity>;
type Metal = 'mg' | 'zn' | 'fe' | 'cu';

const ACID = '#d8e6ec';
const METALS: Record<
	Metal,
	{
		name: string;
		color: string;
		bubbles: number;
		rate: string;
		gas: string;
		salt: string;
		row: number;
	}
> = {
	mg: {
		name: 'Magnesium',
		color: '#b8bcc2',
		bubbles: 12,
		rate: 'lots, fast',
		gas: 'hydrogen',
		salt: 'magnesium chloride',
		row: 4
	},
	zn: {
		name: 'Zinc',
		color: '#8e98a3',
		bubbles: 7,
		rate: 'steady',
		gas: 'hydrogen',
		salt: 'zinc chloride',
		row: 6
	},
	fe: {
		name: 'Iron',
		color: '#5c5c5c',
		bubbles: 3,
		rate: 'slow',
		gas: 'hydrogen',
		salt: 'iron chloride',
		row: 7
	},
	cu: {
		name: 'Copper',
		color: '#b87333',
		bubbles: 0,
		rate: 'none',
		gas: 'none',
		salt: 'none',
		row: 10
	}
};

const asMetal = (v: unknown): Metal => (v === 'zn' || v === 'fe' || v === 'cu' ? v : 'mg');

const tube = (m: Metal, label: string) =>
	glass('tube', 200, 390, {
		w: 60,
		h: 230,
		fill: 0.6,
		liquid: ACID,
		liquidAlpha: 0.5,
		solid: 0.08,
		solidColor: METALS[m].color,
		bubbles: METALS[m].bubbles,
		phase: 0.35,
		label
	});

const metricsFor = (m: Metal) =>
	m === 'cu'
		? { gas: 'none', test: '–', salt: 'none' }
		: { gas: 'hydrogen', test: 'squeaky pop', salt: METALS[m].salt };

/** Half an ellipse below a rim at y (a bowl). */
function bowl(cx: number, top: number, rx: number, ry: number, k = 16): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= k; i++) {
		const a = (Math.PI * i) / k;
		pts.push(cx - rx * Math.cos(a), top + ry * Math.sin(a));
	}
	return pts;
}

// ── Step 4: the reactivity series ───────────────────────────────────────────
const SERIES = [
	'potassium K',
	'sodium Na',
	'calcium Ca',
	'magnesium Mg',
	'aluminium Al',
	'zinc Zn',
	'iron Fe',
	'lead Pb',
	'(hydrogen H)',
	'copper Cu',
	'silver Ag',
	'gold Au'
];

function metalByMetal(m: Metal) {
	const d = METALS[m];
	return {
		scene: {
			entities: {
				tube: tube(m, `dilute acid + ${d.name.toLowerCase()}`),
				facts: panel(270, 90, 270, [d.name, `Bubbles: ${d.rate}`, `Gas: ${d.gas}`], {
					title: 'In dilute acid',
					size: 18,
					highlight: 2
				}),
				series: table(560, 40, [['Reactivity series'], ...SERIES.map((s) => [s])], {
					colW: 210,
					rowH: 29,
					size: 15,
					highlightRow: d.row
				}),
				top: text(405, 260, 'more reactive: higher up', { size: 15, bold: false }),
				below: text(405, 290, 'below hydrogen: no fizz', { size: 15, bold: false })
			}
		},
		metrics: metricsFor(m)
	};
}

// ── Step 6: test the gas ────────────────────────────────────────────────────
type Solid = 'mg' | 'marble';
function gasTest(s: Solid) {
	const mg = s === 'mg';
	return {
		scene: {
			entities: {
				eq: text(
					400,
					45,
					mg ? '$\\ce{Mg + 2HCl -> MgCl2 + H2}$' : '$\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$',
					{ size: 22, w: 700 }
				),
				react: glass('tube', 150, 390, {
					w: 60,
					h: 220,
					fill: 0.55,
					liquid: ACID,
					liquidAlpha: 0.5,
					solid: 0.1,
					solidColor: mg ? '#b8bcc2' : '#e6e1d6',
					bubbles: 10,
					phase: 0.6,
					stopper: true,
					label: mg ? 'acid + magnesium' : 'acid + marble'
				}),
				pipe: polygon([150, 168, 150, 120, 400, 120, 400, 320], {
					open: true,
					width: 4,
					tone: 'muted'
				}),
				lime: glass('tube', 400, 390, {
					w: 60,
					h: 220,
					fill: 0.6,
					liquid: mg ? '#e3eef2' : '#cfcfcf',
					liquidAlpha: mg ? 0.4 : 0.9,
					label: 'limewater'
				}),
				facts: panel(
					490,
					150,
					280,
					mg
						? ['Gas: hydrogen', 'Limewater: stays clear', 'Lit splint: squeaky pop']
						: ['Gas: carbon dioxide', 'Limewater: turns milky', 'Lit splint: goes out'],
					{ title: 'Test the gas', size: 18, highlight: mg ? 2 : 1 }
				)
			}
		},
		metrics: mg
			? { gas: 'hydrogen', test: 'squeaky pop', salt: 'magnesium chloride' }
			: { gas: 'carbon dioxide', test: 'limewater milky', salt: 'calcium chloride' }
	};
}

function copper(revealed: boolean): Entities {
	return {
		tube: tube('cu', 'dilute acid + copper'),
		res: revealed
			? text(470, 250, 'no bubbles: copper does not react', { size: 18, w: 400 })
			: text(330, 250, '?', { size: 60, tone: 'unknown' })
	};
}

const lesson: LessonInput = {
	id: 'acids-and-metals',
	title: 'Acids with metals and carbonates',
	summary:
		'Why does lemon pickle spoil in an iron kadai but keep for a year in a glass jar? Find the gas that fizzes when acids attack metals and marble.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['neutralisation', 'displacement-reactions'],
	metrics: [
		{ key: 'gas', label: 'Gas' },
		{ key: 'test', label: 'Gas test' },
		{ key: 'salt', label: 'Salt made' }
	],
	goals: [
		{
			text: 'Say that acid + metal → salt + hydrogen, and test hydrogen with a lit splint',
			step: 2
		},
		{ text: 'Predict which metals react with dilute acid, using the reactivity series', step: 4 },
		{ text: 'Write balanced equations for acids with metals', step: 5 },
		{
			text: 'Say that acid + carbonate → salt + water + carbon dioxide, and test carbon dioxide with limewater',
			step: 6
		},
		{ text: 'Explain everyday fizzing and corrosion by acids', step: 7 }
	],
	steps: [
		{
			short: 'Pickle in iron',
			chapter: 'problem',
			title: 'Why does pickle spoil in an iron pot but not in glass?',
			body: [
				'Lemon pickle is full of citric acid. Kept in a glass jar, it lasts for a year. Left in an iron kadai, it turns dark within days and tastes of metal, and the kadai gets pitted.',
				'Glass doesn’t react with the acid, but iron does. What does an acid do to a metal, and what comes out?'
			],
			callout: {
				kind: 'concept',
				text: 'Pickles, curd and tamarind are best stored in glass or ceramic jars for this reason.'
			},
			changes: ['+ pickle in a glass jar', '+ pickle in an iron kadai', '+ the question'],
			metrics: { gas: '?', test: '?', salt: '?' },
			scene: {
				entities: {
					jar: glass('jar', 200, 300, {
						w: 110,
						h: 160,
						fill: 0.7,
						liquid: '#e8a33d',
						liquidAlpha: 0.6
					}),
					jarL: text(200, 330, 'glass jar: keeps for a year', { size: 17, w: 280 }),
					kadai: polygon(bowl(590, 220, 120, 70), { tone: 'muted', fill: 0.5, width: 3 }),
					pickle: polygon(bowl(590, 232, 104, 52), { tone: 'accent', fill: 0.6, width: 1 }),
					kadaiL: text(590, 330, 'iron kadai: dark, tastes of metal', { size: 17, w: 320 }),
					q: text(400, 400, 'What is the acid doing to the iron?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The fizz',
			chapter: 'insight',
			title: 'Acid + metal gives off hydrogen',
			body: [
				'Drop a small strip of magnesium into dilute hydrochloric acid. It <b>fizzes</b> hard, the tube gets warm and the magnesium slowly disappears.',
				'Collect the gas and hold a lit splint at the mouth of the tube. It burns with a <b>squeaky pop</b>. That pop is the test for <b>hydrogen</b>, $\\ce{H2}$. The magnesium hasn’t vanished: it is now dissolved as a salt, magnesium chloride.'
			],
			callout: {
				kind: 'concept',
				text: 'This is done with dilute acid, a small piece of magnesium, goggles and a teacher. The pop is a tiny, safe amount of hydrogen burning.'
			},
			changes: ['− jar and kadai', '+ magnesium fizzing in acid', '+ the lit-splint test'],
			metrics: metricsFor('mg'),
			scene: {
				entities: {
					tube: tube('mg', 'dilute acid + magnesium'),
					gasTube: glass('tube', 420, 390, { w: 60, h: 230, label: 'collected gas' }),
					splint: segment(505, 100, 436, 136, { width: 6, tone: 'accent' }),
					fire: counter(430, 140, { r: 9, tone: 'given' }),
					pop: text(400, 85, 'squeaky pop!', { size: 18, tone: 'accent' }),
					facts: panel(
						540,
						180,
						230,
						['Gas: hydrogen', 'Test: lit splint', 'Result: squeaky pop'],
						{
							title: 'The test',
							size: 17,
							highlight: 2
						}
					)
				}
			}
		},
		{
			short: 'And copper?',
			chapter: 'predict',
			title: 'Drop copper into the same acid',
			body: ['Now drop a piece of copper into the same dilute hydrochloric acid. What happens?'],
			revealBody: [
				'<b>Nothing visible.</b> No bubbles, no warmth. Copper is less reactive than hydrogen, so it can’t push the hydrogen out of the acid.',
				'That is why gold and silver jewellery doesn’t dissolve in lemon juice: they are even less reactive than copper.'
			],
			changes: [
				'− collected gas and splint',
				'~ the metal is copper',
				'~ (after you answer) the result'
			],
			metrics: { gas: '?', test: '?', salt: '?' },
			predict: {
				question: 'Copper in dilute hydrochloric acid…',
				choices: [
					{
						text: 'fizzes even faster than magnesium',
						hint: 'Copper is less reactive than magnesium, not more. Think about where it sits in the reactivity series.'
					},
					{
						text: 'dissolves quietly, without bubbles',
						hint: 'If copper reacted, hydrogen would bubble off, as with magnesium.'
					},
					{ text: 'does nothing you can see', correct: true }
				]
			},
			scene: { entities: copper(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: copper(true) }, metrics: { gas: 'none', test: '–', salt: 'none' } }
					: {}
		},
		{
			short: 'Metal by metal',
			chapter: 'explore',
			title: 'Only metals above hydrogen push it out',
			body: [
				'Switch between the metals. The higher a metal sits in the <b>reactivity series</b>, the faster it fizzes in acid. Magnesium is fast, zinc steady and iron slow.',
				'Hydrogen sits in the list too, between lead and copper. A metal above hydrogen can take hydrogen’s place in the acid and push it out as gas. Copper, silver and gold sit <b>below hydrogen</b>, so they don’t react.'
			],
			callout: {
				kind: 'tip',
				text: 'This is the same idea as displacement: a more reactive metal pushes a less reactive one out of its compound. Here the one pushed out is hydrogen.'
			},
			changes: [
				'~ the metal can be switched',
				'+ the reactivity series',
				'+ switch: magnesium, zinc, iron, copper'
			],
			metrics: metalByMetal('mg').metrics,
			interact: {
				kind: 'toggle',
				key: 'metal',
				label: 'Metal',
				value: 'mg',
				options: [
					{ value: 'mg', label: 'Magnesium' },
					{ value: 'zn', label: 'Zinc' },
					{ value: 'fe', label: 'Iron' },
					{ value: 'cu', label: 'Copper' }
				]
			},
			scene: metalByMetal('mg').scene,
			live: (v) => metalByMetal(asMetal(v.metal))
		},
		{
			short: 'The equations',
			chapter: 'derive',
			title: 'The metal takes hydrogen’s place',
			body: [
				'Every acid contains hydrogen. When a reactive metal goes in, the metal takes the hydrogen’s place, making a <b>salt</b>, and the freed hydrogen atoms pair up as <b>hydrogen gas</b>, $\\ce{H2}$.',
				'So the fizz is not the metal turning into gas: the gas comes from the acid. Check the first equation: one Mg, two H and two Cl on each side. Each one balances.'
			],
			callout: {
				kind: 'concept',
				text: 'The salt is named as in the last lesson: magnesium chloride from hydrochloric acid, zinc sulfate from sulfuric acid.'
			},
			changes: ['− tube, panel and table', '+ the general rule', '+ three balanced equations'],
			metrics: { gas: 'hydrogen', test: 'squeaky pop', salt: 'chloride or sulfate' },
			scene: {
				entities: {
					rule: text(400, 45, 'acid + metal → salt + hydrogen', { size: 24, tone: 'accent' }),
					e1: text(400, 100, '$\\ce{Mg + 2HCl -> MgCl2 + H2}$', { size: 24, w: 500 }),
					e2: text(400, 150, '$\\ce{Zn + H2SO4 -> ZnSO4 + H2}$', { size: 24, w: 500 }),
					e3: text(400, 200, '$\\ce{Fe + 2HCl -> FeCl2 + H2}$', { size: 24, w: 500 }),
					why: panel(
						40,
						245,
						720,
						[
							'Every acid holds hydrogen it can give away',
							'The metal takes the hydrogen’s place: a salt',
							'The freed H atoms pair up as $\\ce{H2}$ gas'
						],
						{ title: 'Why hydrogen?', size: 18 }
					)
				}
			}
		},
		{
			short: 'Marble fizzes too',
			chapter: 'explore',
			title: 'Acid + carbonate gives off carbon dioxide',
			body: [
				'Marble and limestone are calcium carbonate, $\\ce{CaCO3}$. Drop marble chips in dilute acid and they fizz too. Switch between magnesium and marble and compare the gas tests.',
				'Carbon dioxide turns <b>limewater milky</b> and puts out a lit splint. So acid + carbonate → <b>salt + water + carbon dioxide</b>. Baking soda, sodium hydrogencarbonate, does the same.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every fizz is hydrogen. Metals give hydrogen (squeaky pop); carbonates give carbon dioxide (limewater turns milky). Always test the gas.'
			},
			changes: [
				'− equations and panel',
				'+ reaction tube joined to limewater',
				'+ switch: magnesium or marble chips'
			],
			metrics: gasTest('mg').metrics,
			interact: {
				kind: 'toggle',
				key: 'solid',
				label: 'Into the acid',
				value: 'mg',
				options: [
					{ value: 'mg', label: 'Magnesium' },
					{ value: 'marble', label: 'Marble chips' }
				]
			},
			scene: gasTest('mg').scene,
			live: (v) => gasTest(v.solid === 'marble' ? 'marble' : 'mg')
		},
		{
			short: 'All around you',
			chapter: 'insight',
			title: 'Fizzing and corrosion in everyday life',
			body: [
				'A fruit-salt tablet holds baking soda and a dry acid. In water they meet and <b>carbon dioxide</b> fizzes out. The same gas makes dhokla and cakes rise. Acid rain eats marble statues, and acid pickle eats an iron kadai.',
				'Rubbing a dull copper pot with lemon or tamarind makes it shine. The acid doesn’t attack the copper: it dissolves the dull coating, which is a base, leaving salt and water.'
			],
			callout: {
				kind: 'insight',
				text: 'Metal oxides and carbonates are bases too: acid + metal oxide → salt + water. That is neutralisation again.'
			},
			changes: ['− tubes and toggle', '+ table of everyday examples'],
			metrics: { gas: 'hydrogen or carbon dioxide', test: 'pop or milky', salt: 'always a salt' },
			scene: {
				entities: {
					uses: table(
						40,
						40,
						[
							['What you see', 'Acid reacting with…'],
							['fruit salt fizzes in water', 'baking soda (a carbonate): carbon dioxide'],
							['dhokla and cakes rise', 'baking soda with an acid: carbon dioxide'],
							['acid rain eats marble', 'calcium carbonate: carbon dioxide'],
							['pickle spoils in iron', 'iron: hydrogen and an iron salt'],
							['lemon cleans a dull copper pot', 'the coating (a base), not the copper']
						],
						{ colW: [300, 420], rowH: 46, size: 16 }
					),
					eq: text(400, 375, '$\\ce{NaHCO3 + HCl -> NaCl + H2O + CO2}$', { size: 22, w: 600 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Acid + metal → <b>salt + hydrogen</b>. Hydrogen burns with a squeaky pop.</li><li>Only metals above hydrogen in the reactivity series react; copper, silver and gold don’t.</li><li>The hydrogen gas comes from the acid; the metal takes its place to make the salt.</li><li>Acid + carbonate → <b>salt + water + carbon dioxide</b>. Carbon dioxide turns limewater milky.</li><li>Fruit salt, rising dhokla, acid rain on marble and spoiled pickle are all these reactions.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use these reactions to make a salt you can hold: dry crystals from an acid and a metal, oxide or carbonate.'
			},
			changes: ['− table', '+ the two reactions side by side'],
			metrics: { gas: 'hydrogen or CO₂', test: 'pop or limewater', salt: 'always a salt' },
			scene: {
				entities: {
					metal: panel(
						40,
						90,
						350,
						[
							'→ salt + hydrogen',
							'test: squeaky pop',
							'only metals above H',
							'$\\ce{Mg + 2HCl -> MgCl2 + H2}$'
						],
						{ title: 'Acid + metal', size: 18 }
					),
					carb: panel(
						410,
						90,
						350,
						[
							'→ salt + water + $\\ce{CO2}$',
							'test: limewater milky',
							'marble, baking soda',
							'$\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$'
						],
						{ title: 'Acid + carbonate', size: 15 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Zinc is dropped into dilute hydrochloric acid. What is made?',
			choices: [
				{ text: 'Zinc chloride and water' },
				{ text: 'Zinc chloride and hydrogen', correct: true },
				{ text: 'Zinc oxide and hydrogen' },
				{ text: 'Nothing: zinc doesn’t react' }
			],
			explain:
				'Zinc is above hydrogen, so it takes hydrogen’s place: acid + metal → salt + hydrogen.'
		},
		{
			kind: 'choice',
			question: 'Which of these metals does NOT fizz in dilute acid?',
			choices: [
				{ text: 'Magnesium' },
				{ text: 'Zinc' },
				{ text: 'Iron' },
				{ text: 'Silver', correct: true }
			],
			explain:
				'Silver is below hydrogen in the reactivity series, so it can’t push hydrogen out of the acid.'
		}
	]
};

export default lesson;
