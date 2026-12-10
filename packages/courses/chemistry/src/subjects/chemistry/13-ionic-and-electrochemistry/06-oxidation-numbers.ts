import type { Entity } from '@dfs/engine';
import { burner, glass, molecule, moleculeAtom } from '@dfs/kit-chem-2d';
import { counter, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/06-oxidation-numbers.md
 * Rules match 15-inorganic/03-nitrogen-and-sulfur (free element 0, O −2,
 * H +1 with non-metals, all add up to the overall charge).
 *
 * Checks: CH4 + 2O2 → CO2 + 2H2O (C1 H4 O4 each side). CO2: x − 4 = 0 → +4.
 * SO4²⁻: x − 8 = −2 → +6. Carbon ladder: CH4 −4, CH3OH x + 4 − 2 = 0 → −2,
 * HCHO 2 + x − 2 = 0 → 0, HCOOH 2 + x − 4 = 0 → +2, CO2 +4. Methane flame:
 * C up 8, 4 O down 2 each = 8. Cr2O7²⁻: 2x − 14 = −2 → +6, → Cr³⁺ (+3).
 * FeSO4: x − 2 = 0 → +2; FeCl3: x − 3 = 0 → +3. Practice: KMnO4 +7,
 * ClO⁻ +1, NaH −1, Na2S2O3 2 + 2x − 6 = 0 → +2.
 */

type Entities = Record<string, Entity>;

// ── step 2: water, shared or "given to O" ──────────────────────────────────
function water(given: boolean, withPanel = true): Entities {
	const w = molecule(200, 250, 'water', { r: 32, spread: 3 });
	const [ox, oy] = moleculeAtom(w, 0);
	const out: Entities = { w };
	[1, 2].forEach((h, k) => {
		const [hx, hy] = moleculeAtom(w, h);
		const t = given ? 0.3 : 0.5;
		const mx = ox + (hx - ox) * t;
		const my = oy + (hy - oy) * t;
		const len = Math.hypot(hx - ox, hy - oy);
		const nx = (-(hy - oy) / len) * 7;
		const ny = ((hx - ox) / len) * 7;
		out[`e${k}a`] = counter(mx + nx, my + ny, { r: 5, tone: 'blue' });
		out[`e${k}b`] = counter(mx - nx, my - ny, { r: 5, tone: 'blue' });
		out[`h${k}L`] = text(hx, hy + 52, given ? '+1' : '?', {
			size: 22,
			tone: given ? 'accent' : 'unknown'
		});
	});
	out.oL = text(ox, oy - 70, given ? '−2' : '?', { size: 22, tone: given ? 'accent' : 'unknown' });
	if (withPanel)
		out.info = panel(
			430,
			110,
			340,
			[
				'O pulls harder than H',
				'give each bond’s pair to O:',
				'O: 2 extra electrons, so −2',
				'each H: 1 electron short, so +1'
			],
			{ size: 17, shown: given ? 4 : 2, ...(given ? { highlight: 2 } : {}) }
		);
	return out;
}

// ── step 4: the sulfate ion ────────────────────────────────────────────────
function sulfate(revealed: boolean): Entities {
	const cx = 190;
	const cy = 220;
	const out: Entities = {
		s: counter(cx, cy, {
			r: 28,
			tone: 'given',
			text: 'S'
		})
	};
	if (revealed) out.sx = text(cx + 55, cy - 45, '+6', { size: 22, tone: 'accent' });
	(
		[
			[0, -80],
			[80, 0],
			[0, 80],
			[-80, 0]
		] as const
	).forEach(([dx, dy], k) => {
		out[`b${k}`] = segment(cx + dx * 0.36, cy + dy * 0.36, cx + dx * 0.76, cy + dy * 0.76, {
			width: 3
		});
		out[`o${k}`] = counter(cx + dx, cy + dy, { r: 20, tone: 'error', text: 'O' });
	});
	out.name = text(cx, 345, 'the sulfate ion, $\\ce{SO4^2-}$', { size: 20 });
	out.work = panel(
		400,
		110,
		370,
		[
			'4 O: $4 \\times (-2) = -8$',
			'overall charge: −2',
			'$x + (-8) = -2$',
			revealed ? '$x = +6$' : '$x = \\ ?$'
		],
		{ size: 18, ...(revealed ? { highlight: 3 } : {}) }
	);
	return out;
}

// ── step 5: carbon's ladder ────────────────────────────────────────────────
const LADDER = [
	{
		f: '$\\ce{CH4}$',
		n: -4,
		name: 'methane',
		use: 'natural gas, for cooking',
		work: '$x + 4(+1) = 0$'
	},
	{
		f: '$\\ce{CH3OH}$',
		n: -2,
		name: 'methanol',
		use: 'a fuel; poisonous to drink',
		work: '$x + 4(+1) + (-2) = 0$'
	},
	{
		f: '$\\ce{HCHO}$',
		n: 0,
		name: 'methanal (formaldehyde)',
		use: 'preserves specimens',
		work: '$2(+1) + x + (-2) = 0$'
	},
	{
		f: '$\\ce{HCOOH}$',
		n: 2,
		name: 'methanoic (formic) acid',
		use: 'the sting of an ant',
		work: '$2(+1) + x + 2(-2) = 0$'
	},
	{
		f: '$\\ce{CO2}$',
		n: 4,
		name: 'carbon dioxide',
		use: 'what you breathe out',
		work: '$x + 2(-2) = 0$'
	}
];
const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
const rungY = (n: number) => 230 - n * 42.5;

function ladder(pick: number) {
	const i = Math.max(1, Math.min(5, Math.round(pick))) - 1;
	const c = LADDER[i]!;
	const out: Entities = { rail: segment(140, 60, 140, 400, { width: 3 }) };
	for (let n = -4; n <= 4; n++) {
		out[`r${n + 4}`] = segment(130, rungY(n), 150, rungY(n), { width: 2 });
		if (n % 2 === 0) out[`rn${n + 4}`] = text(118, rungY(n), sign(n), { size: 16, anchor: 'end' });
	}
	LADDER.forEach((l, k) => {
		out[`c${k}`] = text(165, rungY(l.n), l.f, {
			size: 18,
			anchor: 'start',
			tone: k === i ? 'ink' : 'muted'
		});
	});
	out.mark = counter(140, rungY(c.n), { r: 9, tone: 'accent' });
	out.big = text(540, 120, c.f, { size: 44 });
	out.ox = text(540, 190, `oxidation number of C: ${sign(c.n)}`, { size: 20, tone: 'accent' });
	out.nm = text(540, 235, c.name, { size: 19 });
	out.use = text(540, 270, c.use, { size: 17, tone: 'muted' });
	out.wk = text(540, 330, `${c.work}, so $x = ${sign(c.n).replace('−', '-')}$`, { size: 19 });
	return {
		scene: { entities: out },
		metrics: { el: 'C', ox: sign(c.n), change: '?' }
	};
}

// ── step 7: dichromate ─────────────────────────────────────────────────────
function dichromate(revealed: boolean): Entities {
	return {
		t1: glass('tube', 100, 300, { fill: 0.6, liquid: '#f28c28', liquidAlpha: 0.75 }),
		t1a: text(100, 330, 'orange', { size: 16 }),
		t1b: text(100, 358, '$\\ce{Cr2O7^2-}$', { size: 18 }),
		ar: segment(140, 230, 240, 230, { arrow: 'end' }),
		arL: text(190, 200, '+ alcohol', { size: 16 }),
		t2: glass('tube', 280, 300, { fill: 0.6, liquid: '#4caf50', liquidAlpha: 0.75 }),
		t2a: text(280, 330, 'green', { size: 16 }),
		t2b: text(280, 358, '$\\ce{Cr^3+}$', { size: 18 }),
		work: panel(
			380,
			100,
			390,
			revealed
				? [
						'7 O: $7 \\times (-2) = -14$',
						'$2x - 14 = -2$',
						'$2x = 12$, so $x = +6$',
						'+6 → +3: chromium is reduced'
					]
				: ['7 O: $7 \\times (-2) = -14$', '$2x - 14 = -2$', '$x = \\ ?$'],
			{ size: 18, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
}

const RULES = [
	'free element: 0',
	'F: −1; O: −2 (almost always)',
	'H with non-metals: +1',
	'group 1: +1; group 2: +2',
	'all add up to the overall charge'
];

const lesson: LessonInput = {
	id: 'oxidation-numbers',
	title: 'Oxidation numbers',
	summary:
		'When methane burns on a gas stove, no ions form, yet carbon is oxidised. Oxidation numbers keep track of electrons even when atoms only share them.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['oxidation-and-reduction'],
	metrics: [
		{ key: 'el', label: 'Atom' },
		{ key: 'ox', label: 'Ox. number' },
		{ key: 'change', label: 'Change' }
	],
	goals: [
		{
			text: 'Explain an oxidation number as the charge an atom would have if every bond were ionic',
			step: 2
		},
		{ text: 'Use the rules to work out oxidation numbers in molecules and ions', step: 4 },
		{ text: 'Spot oxidation and reduction as a rise or fall in oxidation number', step: 6 },
		{ text: 'Read the Roman numeral in names like iron(III)', step: 8 }
	],
	steps: [
		{
			short: 'A gas flame',
			chapter: 'problem',
			title: 'Methane burns. Who lost electrons?',
			body: [
				'On a gas stove, methane burns in oxygen: $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$. Burning is oxidation, and oxidation means <b>losing electrons</b>.',
				'But no ions form here: every bond is shared. So which atoms lost electrons, and how many?'
			],
			callout: {
				kind: 'concept',
				text: 'You could see oxidation when metal atoms became ions. This lesson extends the idea to molecules, where electrons are only shared.'
			},
			changes: ['+ a burning gas flame', '+ the equation', '+ methane and carbon dioxide'],
			metrics: { el: '?', ox: '?', change: '?' },
			scene: {
				entities: {
					fl: burner('bunsen', 130, 330, { flame: 1, air: true }),
					flL: text(130, 360, 'methane burning', { size: 17 }),
					eq: text(520, 80, '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$', { size: 28 }),
					m1: molecule(380, 230, 'methane', { mode: 'letters', label: 'methane' }),
					ar: segment(460, 230, 560, 230, { arrow: 'end' }),
					m2: molecule(660, 230, 'carbon-dioxide', { mode: 'letters', label: 'carbon dioxide' }),
					q: text(520, 380, 'no ions at all: who lost electrons?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Electrons on paper',
			chapter: 'explore',
			title: 'Pretend every bond is ionic',
			body: [
				'Oxygen is more <b>electronegative</b> than hydrogen: it pulls shared electrons towards itself more strongly. Flip the switch to pretend each bond is ionic, giving both shared electrons to the atom that pulls harder.',
				'Oxygen ends up with 2 extra electrons, so −2. Each hydrogen is 1 electron short, so +1. These pretend charges are <b>oxidation numbers</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'An oxidation number is not a real charge. Water has no $\\ce{O^2-}$ or $\\ce{H+}$ ions inside it. The number is bookkeeping that tracks where electrons have moved.'
			},
			changes: [
				'− the flame and the molecules',
				'+ a water molecule with its shared electrons',
				'+ bonds switch'
			],
			metrics: { el: 'O and H', ox: '?', change: '?' },
			interact: {
				kind: 'toggle',
				key: 'bonds',
				label: 'Bonds',
				value: 'shared',
				options: [
					{ value: 'shared', label: 'shared' },
					{ value: 'given', label: 'given to O' }
				]
			},
			scene: { entities: water(false) },
			live: (v) => {
				const given = String(v.bonds) === 'given';
				return {
					scene: { entities: water(given) },
					metrics: { el: 'O and H', ox: given ? '−2 and +1' : '?', change: '?' }
				};
			}
		},
		{
			short: 'The rules',
			chapter: 'derive',
			title: 'A few rules, each with a reason',
			body: [
				'Every rule comes from the same picture: give shared electrons to the atom that pulls harder. In $\\ce{O2}$ or $\\ce{Cl2}$ both atoms pull equally, so a <b>free element is 0</b>. Fluorine and oxygen pull hardest, so they take electrons: −1 and −2.',
				'Electrons are only moved on paper, never made or destroyed. So the numbers <b>add up to the overall charge</b>: 0 for a molecule, the ion’s charge for an ion. In $\\ce{CO2}$, carbon is +4.'
			],
			callout: {
				kind: 'tip',
				text: 'Oxygen breaks its rule only next to fluorine or in peroxides like $\\ce{H2O2}$ (−1). Hydrogen is −1 in metal hydrides such as $\\ce{NaH}$.'
			},
			changes: [
				'− the water molecule',
				'+ rules card',
				'+ reasons card',
				'+ carbon dioxide worked'
			],
			metrics: { el: 'C in CO₂', ox: '+4', change: '?' },
			scene: {
				entities: {
					rules: panel(30, 70, 390, RULES, { title: 'Rules', size: 17 }),
					why: panel(
						440,
						70,
						330,
						[
							'equal atoms pull equally',
							'F and O pull hardest of all',
							'H gives up its 1 electron',
							'Na gives 1, Mg gives 2',
							'electrons only move'
						],
						{ title: 'Why', size: 17 }
					),
					co2: text(400, 340, '$\\ce{CO2}$: $x + 2(-2) = 0$, so carbon is +4', {
						size: 22,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Sulfate',
			chapter: 'predict',
			title: 'Sulfur in the sulfate ion',
			body: [
				'Copper sulfate, $\\ce{CuSO4}$, contains the sulfate ion, $\\ce{SO4^2-}$: one sulfur, four oxygens, and an overall charge of 2−.',
				'What is the oxidation number of sulfur?'
			],
			revealBody: [
				'<b>Sulfur is +6.</b> The four oxygens give $4 \\times (-2) = -8$. The total must be the ion’s charge, −2, so $x - 8 = -2$ and $x = +6$.',
				'The 2− belongs to the whole ion, not to sulfur: two extra electrons are spread over the whole group.'
			],
			callout: {
				kind: 'insight',
				text: 'In any ion, the oxidation numbers add up to the charge on the whole ion: $(+6) + 4 \\times (-2) = -2$.'
			},
			changes: [
				'− the rules',
				'+ a sulfate ion',
				'+ working',
				'~ (after you answer) sulfur’s number fills in'
			],
			metrics: { el: 'S in SO₄²⁻', ox: '?', change: '?' },
			predict: {
				question: 'What is the oxidation number of S in SO₄²⁻?',
				choices: [
					{ text: '+6', correct: true },
					{
						text: '−2',
						hint: '−2 is the charge on the whole ion. Share it out: the four oxygens alone give −8.'
					},
					{
						text: '+8',
						hint: 'The total isn’t 0 here: it must equal the ion’s charge, −2.'
					},
					{
						text: '+4',
						hint: '+4 is sulfur in SO₂. Here there are four oxygens: x − 8 = −2.'
					}
				]
			},
			scene: { entities: sulfate(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sulfate(true) },
							metrics: { el: 'S in SO₄²⁻', ox: '+6', change: '?' }
						}
					: {}
		},
		{
			short: 'Carbon’s ladder',
			chapter: 'explore',
			title: 'One element, many oxidation numbers',
			body: [
				'Carbon can sit at any of these oxidation numbers. Drag the slider from methane to carbon dioxide and watch carbon’s number climb as it gains oxygen and loses hydrogen.',
				'Each step up is an <b>oxidation</b>: carbon has, on paper, given away more electrons. In a gas flame, carbon climbs the whole ladder at once, from −4 to +4.'
			],
			callout: {
				kind: 'tip',
				text: 'Gaining oxygen or losing hydrogen usually raises an oxidation number. That is why the older definitions of oxidation still work.'
			},
			changes: ['− the sulfate ion', '+ carbon’s ladder of five compounds', '+ compound slider'],
			metrics: ladder(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'c', label: 'Compound', min: 1, max: 5, step: 1, value: 1 }]
			},
			scene: ladder(1).scene,
			live: (v) => ladder(Number(v.c))
		},
		{
			short: 'Redox by numbers',
			chapter: 'insight',
			title: 'Up is oxidation, down is reduction',
			body: [
				'Now answer the first question. Write each atom’s oxidation number before and after. Carbon goes from −4 to +4: it is <b>oxidised</b>. Each oxygen goes from 0 to −2: it is <b>reduced</b>.',
				'Oxidation is an <b>increase</b> in oxidation number; reduction is a <b>decrease</b>. Carbon gives up 8 electrons on paper, and the four oxygen atoms take $4 \\times 2 = 8$. Nothing is lost.'
			],
			callout: {
				kind: 'concept',
				text: 'Oxygen is the oxidising agent: it oxidises carbon and is itself reduced. Methane is the reducing agent.'
			},
			changes: ['− carbon’s ladder', '+ the equation', '+ before-and-after table'],
			metrics: { el: 'C and O', ox: '−4 → +4', change: '+8' },
			scene: {
				entities: {
					eq: text(400, 70, '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$', { size: 28 }),
					tbl: table(
						130,
						120,
						[
							['atom', 'before', 'after', 'change'],
							['C', '−4', '+4', 'up 8: oxidised'],
							['O', '0', '−2', 'down 2 each: reduced'],
							['H', '+1', '+1', 'no change']
						],
						{ colW: [100, 100, 100, 260], rowH: 46, size: 18, highlightRow: 1 }
					),
					sum: text(400, 365, 'C gives 8 electrons; 4 O atoms take 2 each = 8', {
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Breath test',
			chapter: 'technique',
			title: 'The orange-to-green breath test',
			body: [
				'Older breathalysers used orange potassium dichromate, which turns green when it meets alcohol. The orange ion is $\\ce{Cr2O7^2-}$; the green one is $\\ce{Cr^3+}$.',
				'Find the oxidation number of chromium in $\\ce{Cr2O7^2-}$.'
			],
			revealBody: [
				'<b>Chromium is +6.</b> Seven oxygens give −14, and the two chromiums share the rest: $2x - 14 = -2$, so $2x = 12$ and $x = +6$.',
				'In the green ion chromium is +3. Its number goes down, so chromium is <b>reduced</b>, and the alcohol is oxidised.'
			],
			callout: {
				kind: 'tip',
				text: 'Dichromate is toxic. Today’s roadside testers use a small fuel cell instead, which you’ll meet at the end of this module.'
			},
			changes: [
				'− the table',
				'+ orange and green tubes',
				'+ dichromate working',
				'~ (after you answer) chromium’s number fills in'
			],
			metrics: { el: 'Cr', ox: '?', change: '?' },
			interact: {
				kind: 'input',
				prompt: 'Oxidation number of Cr = ?',
				answer: 6,
				tolerance: 0.01,
				hints: [
					{
						values: [12],
						text: 'That’s both chromiums together. Share it between the two: 2x = 12.'
					},
					{
						values: [7],
						text: 'The total isn’t 0: it must be the ion’s charge, −2. So 2x − 14 = −2.'
					}
				],
				otherHint: 'Seven oxygens give −14. Solve 2x − 14 = −2.'
			},
			scene: { entities: dichromate(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: dichromate(true) },
							metrics: { el: 'Cr', ox: '+6', change: '−3 (reduced)' }
						}
					: {}
		},
		{
			short: 'Iron(II), iron(III)',
			chapter: 'insight',
			title: 'The Roman numeral is the oxidation number',
			body: [
				'Iron forms two sets of compounds: pale green iron(II) and yellow-brown iron(III). The <b>Roman numeral in the name is the oxidation number</b> of the metal.',
				'In $\\ce{FeSO4}$ the sulfate ion counts −2, so iron is +2. In $\\ce{FeCl3}$ each chloride is −1, so iron is +3. Leave pale green iron(II) solution in air and it slowly turns brown: iron is oxidised from +2 to +3.'
			],
			callout: {
				kind: 'tip',
				text: 'Copper(II) sulfate, manganese(IV) oxide, chromium(III): whenever a metal can have more than one number, the name says which.'
			},
			changes: [
				'− the chromium tubes',
				'+ iron(II) and iron(III) solutions',
				'+ their oxidation numbers'
			],
			metrics: { el: 'Fe', ox: '+2 and +3', change: '+1' },
			scene: {
				entities: {
					bL: glass('beaker', 200, 280, { fill: 0.6, liquid: '#9ccc65', liquidAlpha: 0.6 }),
					bLn: text(200, 310, 'iron(II) sulfate, $\\ce{FeSO4}$', { size: 18 }),
					bLw: text(200, 345, '$x + (-2) = 0$, so +2', { size: 18, tone: 'accent' }),
					bR: glass('beaker', 600, 280, { fill: 0.6, liquid: '#c8892b', liquidAlpha: 0.6 }),
					bRn: text(600, 310, 'iron(III) chloride, $\\ce{FeCl3}$', { size: 18 }),
					bRw: text(600, 345, '$x + 3(-1) = 0$, so +3', { size: 18, tone: 'accent' }),
					ar: segment(330, 210, 470, 210, { arrow: 'end' }),
					arL: text(400, 180, 'in air', { size: 16 }),
					sum: text(400, 400, 'iron(II) → iron(III): up 1, oxidised', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>oxidation number</b> is the charge an atom would have if every bond were ionic, with shared electrons given to the more electronegative atom.</li><li>Free elements are 0; oxygen is −2, hydrogen +1 with non-metals, fluorine −1.</li><li>The numbers <b>add up to the overall charge</b>: 0 for a molecule, the ion’s charge for an ion.</li><li><b>Oxidation</b> is a rise in oxidation number; <b>reduction</b> is a fall. The total rise equals the total fall.</li><li>The Roman numeral in iron(III) is the metal’s oxidation number.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use oxidation numbers and electrons to balance redox equations, half by half.'
			},
			changes: ['− the iron solutions', '+ water with its oxidation numbers', '+ recap card'],
			metrics: { el: 'C', ox: '−4 → +4', change: '+8' },
			scene: {
				entities: {
					...water(true, false),
					rules: panel(
						370,
						80,
						400,
						[
							'charge if every bond were ionic',
							'free element 0; O −2; H +1; F −1',
							'add up to the overall charge',
							'up: oxidation; down: reduction',
							'iron(III): the numeral is the number'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'What is the oxidation number of manganese in potassium permanganate, $\\ce{KMnO4}$? (Potassium is +1.)',
			answer: 7,
			explain: '$+1 + x + 4(-2) = 0$, so $x = +7$.'
		},
		{
			kind: 'number',
			question: 'What is the oxidation number of nitrogen in the ammonium ion, $\\ce{NH4+}$?',
			answer: -3,
			explain:
				'Each H is +1, and the numbers add up to the ion’s charge: $x + 4 = +1$, so $x = -3$.'
		},
		{
			kind: 'choice',
			question: 'In which change is the element oxidised?',
			choices: [
				{ text: '$\\ce{Cl2 -> Cl-}$' },
				{ text: '$\\ce{Cu^2+ -> Cu}$' },
				{ text: '$\\ce{Fe^2+ -> Fe^3+}$', correct: true },
				{ text: '$\\ce{MnO4- -> Mn^2+}$' }
			],
			explain:
				'Oxidation is a rise in oxidation number. Iron goes from +2 to +3; the others all fall, so they are reductions.'
		}
	]
};

export default lesson;
