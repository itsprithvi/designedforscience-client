import type { Entity } from '@dfs/engine';
import { atom, burner, molecule } from '@dfs/kit-chem-2d';
import { card, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/09-oxidation-and-reduction.md
 * The china dish is a half-ellipse polygon on a tripod (segments). Step 3
 * uses one molecule entity `cu` holding Cu, O, H, H whose atoms slide
 * between copper, copper oxide and copper + water (atomAlpha hides H).
 * Step 5 uses Bohr atoms for magnesium and oxygen (Z ≤ 20, so shellsOf works).
 *
 * Checked (python3, kit masses Cu 63.5, O 16.0): CuO = 79.5; 6.35 g Cu is
 * 0.1 of 63.5, so it makes 7.95 g CuO, gaining 1.60 g of oxygen. Practice:
 * 12.7 g → 15.9 g. Equations balance (atoms and charge): 2Cu + O2 → 2CuO;
 * CuO + H2 → Cu + H2O; 2Mg + O2 → 2MgO; Fe + Cu²⁺ → Fe²⁺ + Cu (+2 = +2);
 * Fe → Fe²⁺ + 2e⁻; Cu²⁺ + 2e⁻ → Cu; ZnO + C → Zn + CO; Na → Na⁺ + e⁻;
 * Cl2 + 2e⁻ → 2Cl⁻.
 */

type Entities = Record<string, Entity>;

// ── Steps 1–2: heating copper in a dish ─────────────────────────────────────
function bowl(cx: number, top: number, rx: number, ry: number, k = 16): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= k; i++) {
		const a = (Math.PI * i) / k;
		pts.push(cx - rx * Math.cos(a), top + ry * Math.sin(a));
	}
	return pts;
}

function dish(black: boolean): Entities {
	return {
		dish: polygon(bowl(220, 240, 90, 40), { fill: 0, width: 2.5 }),
		powder: polygon(bowl(220, 252, 72, 22), {
			fill: 0.85,
			width: 1,
			tone: black ? 'ink' : 'accent'
		}),
		gauze: segment(120, 285, 320, 285, { width: 3, tone: 'muted' }),
		legL: segment(140, 285, 115, 420, { width: 3 }),
		legR: segment(300, 285, 325, 420, { width: 3 }),
		flame: burner('bunsen', 220, 425, { flame: 0.4, air: true }),
		dishL: text(220, 175, black ? 'black powder' : 'pink-brown copper powder', { size: 17 })
	};
}

function heatingCopper(revealed: boolean | null): Entities {
	const out: Entities = {
		...dish(true),
		facts: panel(
			420,
			90,
			350,
			['Before heating: 6.35 g', 'After heating: 7.95 g', 'Gain: 1.60 g'],
			{ title: 'On the balance', size: 18, lineH: 40, highlight: 2 }
		)
	};
	if (revealed === null)
		out.q = text(595, 290, 'Why is it heavier?', { size: 22, tone: 'unknown' });
	else if (revealed) {
		out.eq = text(595, 290, '$\\ce{2Cu + O2 -> 2CuO}$', { size: 28, tone: 'result' });
		out.eq2 = text(595, 345, 'copper gains oxygen: oxidised', { size: 18, tone: 'result' });
	} else out.q = text(595, 290, 'Where did 1.60 g come from?', { size: 20, tone: 'unknown' });
	return out;
}

// ── Step 3: forwards and back ───────────────────────────────────────────────
type Stage = 'copper' | 'air' | 'hydrogen';
const STAGES: Record<
	Stage,
	{ xy: number[]; alpha: number[]; bonds: number[]; eq: string; note: string; tag: string }
> = {
	copper: {
		xy: [-60, 0, 60, -90, 120, -90, 168, -90],
		alpha: [1, 0.25, 0, 0],
		bonds: [1, 2, 0, 1, 3, 0, 2, 3, 0],
		eq: 'pink-brown copper metal',
		note: 'oxygen in the air',
		tag: ''
	},
	air: {
		xy: [-60, 0, -12, 0, 120, -90, 168, -90],
		alpha: [1, 1, 0, 0],
		bonds: [1, 2, 0, 1, 3, 0, 2, 3, 0],
		eq: '$\\ce{2Cu + O2 -> 2CuO}$',
		note: 'black copper oxide',
		tag: 'oxidation: copper gains oxygen'
	},
	hydrogen: {
		xy: [-60, 0, 120, 0, 82, 28, 158, 28],
		alpha: [1, 1, 1, 1],
		bonds: [1, 2, 1, 1, 3, 1, 2, 3, 0],
		eq: '$\\ce{CuO + H2 -> Cu + H2O}$',
		note: 'copper again, and water',
		tag: 'reduction: copper oxide loses oxygen'
	}
};

function backAndForth(stage: Stage) {
	const s = STAGES[stage];
	return {
		scene: {
			entities: {
				cu: molecule(
					360,
					190,
					{ els: ['Cu', 'O', 'H', 'H'], xy: s.xy, bonds: s.bonds },
					{ r: 22, atomAlpha: s.alpha }
				),
				note: text(400, 270, s.note, { size: 18 }),
				eq: text(400, 330, s.eq, { size: 28, tone: stage === 'copper' ? 'ink' : 'result' }),
				tag: text(400, 385, s.tag, { size: 20, tone: 'accent' })
			}
		},
		metrics:
			stage === 'air'
				? { ox: 'copper', red: '?', mass: '6.35 g → 7.95 g' }
				: stage === 'hydrogen'
					? { ox: 'hydrogen', red: 'copper oxide', mass: '7.95 g → 6.35 g' }
					: { ox: '?', red: '?', mass: '6.35 g' }
	};
}

// ── Step 5: electrons ───────────────────────────────────────────────────────
const SMALL = { r0: 22, gap: 15, nucleusR: 15 };

function electrons(): Entities {
	return {
		mgA: atom(140, 140, [2, 8, 2], { ...SMALL, nucleus: 'Mg', label: 'Mg atom' }),
		oA: atom(370, 140, [2, 6], { ...SMALL, nucleus: 'O', label: 'O atom' }),
		give: segment(210, 120, 300, 120, { arrow: 'end', width: 3, tone: 'accent', label: '2 e⁻' }),
		down: segment(255, 225, 255, 255, { arrow: 'end', width: 3, tone: 'muted' }),
		mgI: atom(140, 330, [2, 8], { ...SMALL, nucleus: 'Mg', charge: '2+', label: '' }),
		oI: atom(370, 330, [2, 8], { ...SMALL, nucleus: 'O', charge: '2−', crosses: 2 }),
		rule: panel(
			480,
			90,
			300,
			[
				'Mg loses 2 electrons',
				'→ Mg is oxidised',
				'O gains 2 electrons',
				'→ O is reduced',
				'OIL RIG'
			],
			{ title: 'Follow the electrons', size: 18, lineH: 40, highlight: 4 }
		)
	};
}

// ── Step 6: the nail again ──────────────────────────────────────────────────
const NAIL = [
	{ id: 'pFe', label: 'Fe atom', x: 120 },
	{ id: 'pCu', label: 'Cu²⁺ ion', x: 300 },
	{ id: 'qFe', label: 'Fe²⁺ ion', x: 520 },
	{ id: 'qCu', label: 'Cu atom', x: 700 }
];

function nailAgain(picked: string, revealed: boolean) {
	const out: Entities = {
		top: text(400, 60, '$\\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$', { size: 26 }),
		plus1: text(210, 150, '+', { size: 28 }),
		go: segment(380, 150, 440, 150, { arrow: 'end', width: 3, tone: 'accent' }),
		plus2: text(610, 150, '+', { size: 28 })
	};
	NAIL.forEach((p) => {
		const tone = revealed
			? p.id === 'pFe'
				? 'result'
				: p.id === 'pCu'
					? 'blue'
					: undefined
			: picked === p.id
				? 'given'
				: undefined;
		out[p.id] = card(p.x, 150, p.label, { w: 140, h: 56, size: 17, ...(tone ? { tone } : {}) });
	});
	if (revealed)
		out.half = panel(
			120,
			220,
			560,
			[
				'$\\ce{Fe -> Fe^2+ + 2e-}$   loses electrons: oxidised',
				'$\\ce{Cu^2+ + 2e- -> Cu}$   gains electrons: reduced'
			],
			{ title: 'Half-equations', size: 18, lineH: 46 }
		);
	return {
		scene: { entities: out },
		metrics: revealed
			? { ox: 'iron', red: 'copper ions', mass: '—' }
			: { ox: '?', red: '?', mass: '—' }
	};
}

// ── Step 7: everyday oxidation ──────────────────────────────────────────────
function everyday(): Entities {
	const items = [
		{ id: 'rust', x: 140, title: 'Rusting', a: 'iron + oxygen', b: '+ water → rust' },
		{ id: 'chips', x: 400, title: 'Stale chips', a: 'oils + oxygen', b: '→ bad smell, taste' },
		{ id: 'fuel', x: 660, title: 'Burning', a: 'fuel + oxygen', b: '→ heat and light' }
	];
	const out: Entities = {};
	items.forEach((it) => {
		out[`c_${it.id}`] = card(it.x, 140, it.title, { w: 200, h: 60, size: 18, tone: 'given' });
		out[`a_${it.id}`] = text(it.x, 210, it.a, { size: 16 });
		out[`b_${it.id}`] = text(it.x, 240, it.b, { size: 16 });
	});
	out.tip = text(400, 330, 'Chip packets are filled with nitrogen to keep oxygen out.', {
		size: 18,
		tone: 'accent'
	});
	out.tip2 = text(400, 375, 'Paint and oil keep oxygen and water away from iron.', {
		size: 18,
		tone: 'accent'
	});
	return out;
}

const lesson: LessonInput = {
	id: 'oxidation-and-reduction',
	title: 'Oxidation and reduction: gaining and losing',
	summary:
		'Heat shiny copper and it turns black and gets heavier. Discover oxidation and reduction, first as gaining and losing oxygen, then as losing and gaining electrons.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['displacement-reactions', 'ions'],
	metrics: [
		{ key: 'ox', label: 'Oxidised' },
		{ key: 'red', label: 'Reduced' },
		{ key: 'mass', label: 'Mass' }
	],
	goals: [
		{ text: 'Say that oxidation is gaining oxygen', step: 2 },
		{ text: 'Say that reduction is losing oxygen', step: 3 },
		{ text: 'Explain why oxidation and reduction always happen together', step: 4 },
		{ text: 'Describe oxidation as losing electrons and reduction as gaining them', step: 5 },
		{ text: 'Find what is oxidised and reduced in a displacement', step: 6 }
	],
	steps: [
		{
			short: 'Copper turns black',
			chapter: 'problem',
			title: 'Why does hot copper get heavier?',
			body: [
				'Put 6.35 g of pink-brown copper powder in a china dish and heat it strongly. Slowly, the powder turns <b>black</b>.',
				'Weigh it again when it is cool: 7.95 g. Nothing was added to the dish. So where did the extra 1.60 g come from?'
			],
			callout: {
				kind: 'tip',
				text: 'This is a safe school experiment with goggles, tongs and a heat-proof mat. Let the dish cool before you touch it.'
			},
			changes: ['+ copper powder heated in a dish', '+ the masses', '+ the question'],
			metrics: { ox: '?', red: '?', mass: '6.35 g → 7.95 g' },
			scene: { entities: heatingCopper(null) }
		},
		{
			short: 'Where is the mass from?',
			chapter: 'predict',
			title: 'What made the copper heavier?',
			body: [
				'The black powder weighs 1.60 g more than the copper did. What is the best explanation?'
			],
			revealBody: [
				'The copper joined with <b>oxygen from the air</b> to make black copper oxide: $\\ce{2Cu + O2 -> 2CuO}$. The extra 1.60 g is the oxygen.',
				'Gaining oxygen is called <b>oxidation</b>. The copper has been oxidised.'
			],
			callout: {
				kind: 'concept',
				text: 'The air is about one fifth oxygen. It was always there around the dish; heating only made the copper react faster.'
			},
			changes: ['~ the question', '~ (after you answer) the equation: copper is oxidised'],
			metrics: { ox: '?', red: '?', mass: '6.35 g → 7.95 g' },
			predict: {
				question: 'Heated copper ends up 1.60 g heavier. Why?',
				choices: [
					{
						text: 'Soot from the flame stuck to it',
						hint: 'A clean blue flame makes no soot, and soot would rub off. The black stuff is a new substance.'
					},
					{ text: 'It joined with oxygen from the air', correct: true },
					{
						text: 'Heat has weight, and some of it stayed in the copper',
						hint: 'Heat is energy, not matter. A hot object weighs the same as when it is cold.'
					},
					{
						text: 'The copper atoms swelled up when heated',
						hint: 'Atoms don’t grow when heated, and bigger atoms wouldn’t weigh more anyway.'
					}
				]
			},
			scene: { entities: heatingCopper(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: heatingCopper(true) },
							metrics: { ox: 'copper', red: '?', mass: '6.35 g → 7.95 g' }
						}
					: {}
		},
		{
			short: 'Take the oxygen back',
			chapter: 'explore',
			title: 'Gain oxygen, lose oxygen',
			body: [
				'Switch through the three stages. Heated in air, copper <b>gains oxygen</b>. Heated in a stream of hydrogen, the black copper oxide turns pink-brown again.',
				'Hydrogen pulls the oxygen away to make water. Losing oxygen is called <b>reduction</b>: the copper oxide has been reduced back to copper.'
			],
			callout: {
				kind: 'tip',
				text: 'Hydrogen burns easily, so heating copper oxide in hydrogen is shown only by a teacher, with the gas and flames carefully controlled.'
			},
			changes: [
				'− dish and burner',
				'+ copper, oxygen and hydrogen atoms',
				'+ toggle: copper | heated in air | heated in hydrogen'
			],
			metrics: backAndForth('copper').metrics,
			interact: {
				kind: 'toggle',
				key: 'stage',
				label: 'Stage',
				value: 'copper',
				options: [
					{ value: 'copper', label: 'Copper' },
					{ value: 'air', label: 'Heated in air' },
					{ value: 'hydrogen', label: 'Heated in hydrogen' }
				]
			},
			scene: backAndForth('copper').scene,
			live: (v) => {
				const s = String(v.stage ?? 'copper');
				return backAndForth((s in STAGES ? s : 'copper') as Stage);
			}
		},
		{
			short: 'Both at once',
			chapter: 'insight',
			title: 'Oxidation and reduction come in pairs',
			body: [
				'Look again at $\\ce{CuO + H2 -> Cu + H2O}$. Copper oxide loses its oxygen: it is reduced. But that oxygen goes to the hydrogen, which <b>gains oxygen</b>: it is oxidised.',
				'The oxygen has to go somewhere, so one substance can only lose it if another gains it. A reaction with both is called a <b>redox</b> reaction: reduction plus oxidation.'
			],
			callout: {
				kind: 'warn',
				text: 'Oxidation never happens on its own. Whenever something is oxidised, something else in the same reaction is reduced.'
			},
			changes: ['− toggle and atoms', '+ the equation with two panels', '+ the word redox'],
			metrics: { ox: 'hydrogen', red: 'copper oxide', mass: '—' },
			scene: {
				entities: {
					eq: text(400, 80, '$\\ce{CuO + H2 -> Cu + H2O}$', { size: 30 }),
					left: panel(60, 130, 320, ['loses oxygen', 'is reduced', 'it is the oxidising agent'], {
						title: 'copper oxide → copper',
						size: 18,
						lineH: 40,
						highlight: 1
					}),
					right: panel(420, 130, 320, ['gains oxygen', 'is oxidised', 'it is the reducing agent'], {
						title: 'hydrogen → water',
						size: 18,
						lineH: 40,
						highlight: 1
					}),
					redox: text(400, 360, 'reduction + oxidation together = redox', {
						size: 22,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Follow the electrons',
			chapter: 'derive',
			title: 'Gaining oxygen means losing electrons',
			body: [
				'Magnesium burns in oxygen: $\\ce{2Mg + O2 -> 2MgO}$. Magnesium oxide is made of ions. Each magnesium atom <b>gives 2 electrons</b> to an oxygen atom, and both end up with full outer shells.',
				'So the magnesium, which gains oxygen, is really <b>losing electrons</b>. The oxygen gains them. This works even when no oxygen is involved: oxidation is loss of electrons, reduction is gain.'
			],
			callout: {
				kind: 'tip',
				text: 'Remember it as OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons).'
			},
			changes: [
				'− the panels',
				'+ magnesium and oxygen atoms',
				'+ the two ions they become',
				'+ OIL RIG'
			],
			metrics: { ox: 'magnesium (loses 2 e⁻)', red: 'oxygen (gains 2 e⁻)', mass: '—' },
			scene: { entities: electrons() }
		},
		{
			short: 'The nail again',
			chapter: 'technique',
			title: 'Which one is oxidised?',
			body: [
				'Back to the iron nail in copper sulfate. Without the spectator sulfate ions it is $\\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$. No oxygen anywhere.',
				'Follow the electrons. Tap the particle that is <b>oxidised</b>.'
			],
			revealBody: [
				'The iron atom loses 2 electrons and becomes $\\ce{Fe^2+}$: it is oxidised. The copper ion gains those 2 electrons and becomes a copper atom: it is reduced. Every displacement is a redox reaction.'
			],
			callout: {
				kind: 'insight',
				text: 'A half-equation shows one half of a redox reaction, with the electrons written in. The electrons lost must equal the electrons gained.'
			},
			changes: [
				'− atoms and panel',
				'+ the nail reaction as four particles',
				'~ (after you answer) the two half-equations'
			],
			metrics: nailAgain('', false).metrics,
			interact: {
				kind: 'tap',
				key: 'pick',
				label: 'Tap the particle that is oxidised',
				targets: NAIL.map((p) => p.id),
				mode: 'one',
				answer: ['pFe'],
				hints: [
					{
						targets: ['pCu'],
						text: 'The copper ion turns into an atom by gaining 2 electrons. Gaining electrons is reduction.'
					},
					{
						targets: ['qFe', 'qCu'],
						text: 'These are the products. Which reactant lost electrons to make them?'
					}
				]
			},
			scene: nailAgain('', false).scene,
			live: (v) => nailAgain(String(v.pick ?? ''), Boolean(v.revealed))
		},
		{
			short: 'All around you',
			chapter: 'insight',
			title: 'Oxidation in everyday life',
			body: [
				'Iron left in damp air is slowly oxidised to rust. Oil in fried chips is oxidised by air and goes stale, which is called <b>rancidity</b>. Burning any fuel is fast oxidation.',
				'To slow oxidation down, <b>keep oxygen away</b>: paint the iron, or fill the chip packet with nitrogen, an unreactive gas.'
			],
			callout: {
				kind: 'insight',
				text: 'Antioxidants added to food are substances that react with oxygen first, so the food itself stays fresh for longer.'
			},
			changes: [
				'− the nail particles',
				'+ rusting, stale chips and burning',
				'+ ways to keep oxygen out'
			],
			metrics: { ox: 'iron, oils, fuels', red: 'oxygen', mass: '—' },
			scene: { entities: everyday() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Oxidation</b>: gaining oxygen, or losing electrons.</li><li><b>Reduction</b>: losing oxygen, or gaining electrons.</li><li>They always happen together: a <b>redox</b> reaction.</li><li>OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons).</li><li>In displacement, the more reactive metal is oxidised and the other metal’s ions are reduced.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: reactions that warm their surroundings, and reactions that cool them down.'
			},
			changes: ['− everyday examples', '+ both definitions side by side'],
			metrics: { ox: 'loses e⁻ / gains O', red: 'gains e⁻ / loses O', mass: '—' },
			scene: {
				entities: {
					left: panel(
						60,
						90,
						320,
						['gains oxygen', 'loses electrons', '$\\ce{Fe -> Fe^2+ + 2e-}$'],
						{
							title: 'Oxidation',
							size: 18,
							lineH: 42
						}
					),
					right: panel(
						420,
						90,
						320,
						['loses oxygen', 'gains electrons', '$\\ce{Cu^2+ + 2e- -> Cu}$'],
						{
							title: 'Reduction',
							size: 18,
							lineH: 42
						}
					),
					oil: text(400, 320, 'OIL RIG', { size: 40, tone: 'accent' }),
					both: text(400, 385, 'Always together: redox', { size: 22, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Zinc is made from zinc oxide: $\\ce{ZnO + C -> Zn + CO}$. Which substance is reduced?',
			choices: [
				{ text: 'Carbon' },
				{ text: 'Zinc oxide', correct: true },
				{ text: 'Zinc' },
				{ text: 'Carbon monoxide' }
			],
			explain:
				'Zinc oxide loses its oxygen, so it is reduced. Carbon gains that oxygen, so it is oxidised.'
		},
		{
			kind: 'choice',
			question:
				'A sodium atom loses one electron and becomes $\\ce{Na+}$. What has happened to the sodium?',
			choices: [
				{ text: 'It is oxidised, because it lost an electron', correct: true },
				{ text: 'It is reduced, because it lost an electron' },
				{ text: 'It is reduced, because it became positive' },
				{ text: 'Neither: no oxygen is involved' }
			],
			explain: 'OIL RIG: Oxidation Is Loss of electrons. Oxygen does not need to be there.'
		}
	]
};

export default lesson;
