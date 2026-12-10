import type { Entity, Tone } from '@dfs/engine';
import { glass, phColor, phScale } from '@dfs/kit-chem-2d';
import { card, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/antacid-tablet.md
 * The stomach is a chem-2d beaker of acid (liquid phColor(1.5)); the tablet
 * is a big counter. The method is a row of cards joined by arrows, as in
 * the reacting-masses lesson. The antacid comparison is four rect bars.
 *
 * Numbers (python3, kit masses): stomach acid taken as 0.032 mol/dm³ HCl
 * (pH about 1.5: 10^−1.5 = 0.0316). CaCO₃ 100.1 g/mol: 0.500 ÷ 100.1 =
 * 0.00500 mol → × 2 = 0.0100 mol HCl → ÷ 0.032 = 0.3125 dm³ ≈ 310 cm³.
 * CO₂ 0.00500 × 44.0 = 0.22 g; CaCl₂ 0.00500 × 111.1 = 0.56 g.
 * 500 mg of each: Mg(OH)₂ 58.3 → 8.58 mmol → 17.2 mmol HCl → 540 cm³;
 * NaHCO₃ 84.0 → 5.95 mmol → 5.95 mmol → 190 cm³; Al(OH)₃ 78.0 →
 * 6.41 mmol → 19.2 mmol → 600 cm³. All four equations balance.
 */

type Entities = Record<string, Entity>;

const C_ACID = 0.032; // mol/dm³ of H⁺ in stomach acid (typical)
const MASS = 0.5; // g of base in one tablet

interface Antacid {
	key: string;
	name: string;
	tex: string;
	M: number;
	ratio: number;
	eq: string;
}

const ANTACIDS: Antacid[] = [
	{
		key: 'caco3',
		name: 'calcium carbonate',
		tex: '$\\ce{CaCO3}$',
		M: 100.1,
		ratio: 2,
		eq: '$\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$'
	},
	{
		key: 'mgoh2',
		name: 'magnesium hydroxide',
		tex: '$\\ce{Mg(OH)2}$',
		M: 58.3,
		ratio: 2,
		eq: '$\\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$'
	},
	{
		key: 'nahco3',
		name: 'sodium hydrogencarbonate',
		tex: '$\\ce{NaHCO3}$',
		M: 84.0,
		ratio: 1,
		eq: '$\\ce{NaHCO3 + HCl -> NaCl + H2O + CO2}$'
	},
	{
		key: 'aloh3',
		name: 'aluminium hydroxide',
		tex: '$\\ce{Al(OH)3}$',
		M: 78.0,
		ratio: 3,
		eq: '$\\ce{Al(OH)3 + 3HCl -> AlCl3 + 3H2O}$'
	}
];

/** 3 significant figures, as the working shows them. */
const p3 = (x: number) => Number(x.toPrecision(3));
const s3 = (x: number) => x.toPrecision(3);
const mmol = (a: Antacid) => p3((MASS / a.M) * 1000);
const hcl = (a: Antacid) => p3(mmol(a) * a.ratio);
const dm3 = (a: Antacid) => hcl(a) / 1000 / C_ACID;
/** Volume of stomach acid in cm³, to 2 significant figures. */
const vol = (a: Antacid) => Number((dm3(a) * 1000).toPrecision(2));
const f2 = (x: number) => x.toFixed(2);
const f1 = (x: number) => x.toFixed(1);

const CA = ANTACIDS[0]!;
const V_CA = vol(CA); // 310

// ── The stomach and the tablet ──────────────────────────────────────────────
function stomach(answer: string | null, tone: Tone = 'unknown'): Entities {
	return {
		tablet: counter(110, 100, { r: 36, tone: 'muted' }),
		tabletL: text(110, 162, 'tablet: 500 mg', { size: 16 }),
		drop: segment(150, 100, 205, 190, { arrow: 'end', width: 2.5, tone: 'muted' }),
		acid: glass('beaker', 250, 370, {
			w: 170,
			h: 170,
			fill: 0.75,
			liquid: phColor(1.5),
			liquidAlpha: 0.6,
			label: 'stomach acid'
		}),
		...(answer === null ? {} : { ans: text(250, 254, answer, { size: 22, tone, w: 160 }) })
	};
}

// ── Step 4: the method as cards ─────────────────────────────────────────────
function methodRow(): Entities {
	const xs = [110, 300, 490, 680];
	const labels = [
		'500 mg $\\ce{CaCO3}$',
		'5.00 mmol $\\ce{CaCO3}$',
		'10.0 mmol $\\ce{HCl}$',
		`${V_CA} cm³ of acid`
	];
	const arrows = ['÷ 100.1', '× 2', '÷ 0.032'];
	const tones: Tone[] = ['blue', 'blue', 'blue', 'result'];
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`card${i}`] = card(x, 100, labels[i]!, { w: 160, h: 70, tone: tones[i], size: 15 });
	});
	for (let i = 0; i < 3; i++) {
		const x = (xs[i]! + xs[i + 1]!) / 2;
		out[`arr${i}`] = segment(x - 12, 100, x + 12, 100, { width: 2.5, arrow: 'end' });
		out[`arrL${i}`] = text(x, 44, arrows[i]!, { size: 16, tone: 'muted' });
	}
	return out;
}

// ── Step 5: four antacids ───────────────────────────────────────────────────
const BAR_X = 480;
const BAR_W = 270; // scene units for 600 cm³
function compare(key: string) {
	const a = ANTACIDS.find((x) => x.key === key) ?? CA;
	const e: Entities = {
		eq: text(400, 44, a.eq, { size: 22, w: 720 }),
		work: panel(
			40,
			90,
			400,
			[
				`$M = ${f1(a.M)}$ g/mol`,
				`$n = 0.500 \\div ${f1(a.M)} = ${s3(mmol(a))}$ mmol`,
				`ratio 1 : ${a.ratio}, so ${s3(hcl(a))} mmol $\\ce{HCl}$`,
				`acid: ${f2(dm3(a))} dm³ ≈ ${vol(a)} cm³`
			],
			{ title: `500 mg of ${a.name}`, size: 17, highlight: 3 }
		)
	};
	ANTACIDS.forEach((b, i) => {
		const y = 110 + i * 78;
		const on = b.key === a.key;
		e[`barL${i}`] = text(BAR_X, y, `${b.tex}: ${vol(b)} cm³`, {
			size: 16,
			anchor: 'start',
			tone: on ? 'accent' : 'muted'
		});
		e[`bar${i}`] = rect(BAR_X, y + 18, (BAR_W * vol(b)) / 600, 24, {
			tone: on ? 'accent' : 'muted',
			fill: on ? 0.7 : 0.25,
			width: on ? 2 : 1
		});
	});
	return {
		scene: { entities: e },
		metrics: {
			n: `${s3(mmol(a))} mmol`,
			h: `${s3(hcl(a))} mmol`,
			v: `${vol(a)} cm³`
		}
	};
}

const START = { n: '?', h: '?', v: '?' };
const DONE = {
	n: '5.00 mmol',
	h: '10.0 mmol',
	v: `about ${V_CA} cm³`
};

const study: CaseStudyInput = {
	category: 'body',
	uses: ['neutralisation', 'reacting-masses'],
	lesson: {
		id: 'antacid-tablet',
		title: 'How an antacid settles your stomach',
		summary:
			'One 500 mg chalky tablet eases heartburn. A balanced equation and a few molar masses tell you how much stomach acid it can cancel: more than a cupful.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'n', label: 'Base in tablet' },
			{ key: 'h', label: 'Acid cancelled' },
			{ key: 'v', label: 'Stomach acid' }
		],
		steps: [
			{
				short: 'Heartburn',
				chapter: 'problem',
				title: 'How much stomach acid can one tablet cancel?',
				body: [
					'Your stomach makes hydrochloric acid, $\\ce{HCl}$, to digest food and kill germs. Sometimes it splashes up and burns: <b>heartburn</b>. A common antacid tablet holds 500 mg of calcium carbonate, $\\ce{CaCO3}$, a base.',
					'Take stomach acid as 0.032 mol/dm³ of $\\ce{HCl}$ (a typical value, about pH 1.5). How much of it can one tablet neutralise?'
				],
				changes: ['+ a tablet', '+ a beaker of stomach acid', '+ the question'],
				metrics: START,
				scene: {
					entities: {
						...stomach('? cm³'),
						info: panel(
							440,
							80,
							330,
							[
								'tablet: 500 mg $\\ce{CaCO3}$',
								'acid: $\\ce{HCl}$, 0.032 mol/dm³',
								'(about pH 1.5)',
								'acid neutralised: ? cm³'
							],
							{ title: 'The antacid', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'A tiny tablet against a stomach of acid',
				body: ['The tablet weighs half a gram. Make a guess before you work it out.'],
				revealBody: [
					`<b>About ${V_CA} cm³</b>, more than a cupful. Stomach acid is fairly dilute, so half a gram of base goes a long way. The rest of this case works it out.`
				],
				changes: ['− the panel', '~ (after you answer) the volume appears'],
				metrics: START,
				predict: {
					question: 'One 500 mg calcium carbonate tablet can neutralise about…',
					choices: [
						{
							text: 'About 5 cm³: the tablet is tiny',
							hint: 'Mass alone doesn’t decide it. Count moles: 500 mg of calcium carbonate is 5 mmol, and stomach acid holds only 0.032 mol in a whole litre.'
						},
						{ text: 'About 300 cm³, more than a cupful', correct: true },
						{
							text: 'All of it: after one tablet no acid is left',
							hint: 'The stomach keeps making acid, and one tablet can only cancel a fixed number of moles. It eases the burn; it doesn’t empty the stomach of acid.'
						},
						{
							text: 'None: it only coats the stomach',
							hint: 'Calcium carbonate is a base. It reacts with the acid, and you can hear the carbon dioxide fizz if you drop one in vinegar.'
						}
					]
				},
				scene: { entities: stomach('?') },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: stomach(`about ${V_CA} cm³`, 'result') },
								metrics: { n: '?', h: '?', v: `about ${V_CA} cm³` }
							}
						: {}
			},
			{
				short: 'The equation',
				chapter: 'derive',
				title: 'One CaCO₃ cancels two HCl',
				body: [
					'Calcium carbonate is a base, so it neutralises the acid: acid + base → salt + water, and with a carbonate, carbon dioxide too. Count the atoms: 1 Ca, 1 C, 3 O, 2 H and 2 Cl on each side. It <b>balances</b>.',
					'The real change is $\\ce{CO3^2- + 2H+ -> H2O + CO2}$. Each carbonate ion takes <b>two</b> hydrogen ions, so the mole ratio is 1 : 2.'
				],
				changes: ['− the beaker and tablet', '+ the balanced equation', '+ the atom count'],
				metrics: START,
				scene: {
					entities: {
						eq: text(400, 60, '$\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$', { size: 24, w: 720 }),
						fizz: glass('beaker', 160, 380, {
							w: 150,
							h: 160,
							fill: 0.7,
							liquid: phColor(1.5),
							liquidAlpha: 0.5,
							bubbles: 8,
							solid: 0.08,
							solidColor: '#e8e8e8',
							label: 'tablet in acid: fizz'
						}),
						count: panel(
							330,
							120,
							440,
							[
								'Ca: 1 → 1   C: 1 → 1',
								'O: 3 → 1 + 2 = 3',
								'H: 2 → 2   Cl: 2 → 2',
								'real change: $\\ce{CO3^2- + 2H+ -> H2O + CO2}$'
							],
							{ title: 'Atoms on each side', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Mass to moles',
				chapter: 'derive',
				title: 'From 500 mg to millilitres of acid',
				body: [
					'Use the three steps. <b>1.</b> Mass to moles: $0.500 \\div 100.1 = 0.00500$ mol of $\\ce{CaCO3}$ (5.00 mmol). <b>2.</b> Mole ratio 1 : 2: 0.0100 mol of $\\ce{HCl}$.',
					`<b>3.</b> Volume = moles ÷ concentration: $0.0100 \\div 0.032 = 0.31$ dm³, about <b>${V_CA} cm³</b>. The tablet also makes $0.00500 \\times 44.0 = 0.22$ g of carbon dioxide, which is why antacids can make you burp.`
				],
				callout: {
					kind: 'concept',
					text: 'Concentration in mol/dm³ (mol/L) is moles in each litre, so moles ÷ concentration gives litres. 1 dm³ = 1000 cm³.'
				},
				changes: [
					'− the atom count',
					'+ four cards: mass → moles → moles → volume',
					'+ the working'
				],
				metrics: DONE,
				scene: {
					entities: {
						...methodRow(),
						work: panel(
							40,
							190,
							720,
							[
								'$n(\\ce{CaCO3}) = 0.500 \\div 100.1 = 0.00500$ mol',
								'ratio 1 : 2, so $n(\\ce{HCl}) = 0.0100$ mol',
								`$V = n \\div c = 0.0100 \\div 0.032 = 0.31$ dm³ ≈ ${V_CA} cm³`,
								'$\\ce{CO2}$ made: $0.00500 \\times 44.0 = 0.22$ g'
							],
							{ title: 'Working', size: 17, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Other antacids',
				chapter: 'explore',
				title: 'Which antacid cancels the most acid?',
				body: [
					'Switch between four bases found in antacids, 500 mg of each. Each has its own molar mass and its own mole ratio from its balanced equation.',
					'A lighter formula gives <b>more moles</b> in 500 mg, and a base that takes three $\\ce{H+}$ instead of one cancels three times as much per mole. Magnesium hydroxide is the lightest, but aluminium hydroxide, taking three $\\ce{H+}$ each, cancels the most.'
				],
				changes: [
					'− the cards',
					'~ the equation is for the chosen base',
					'+ switch: four antacids'
				],
				metrics: compare('caco3').metrics,
				interact: {
					kind: 'toggle',
					key: 'base',
					label: 'Antacid',
					value: 'caco3',
					options: [
						{ value: 'caco3', label: 'CaCO₃' },
						{ value: 'mgoh2', label: 'Mg(OH)₂' },
						{ value: 'nahco3', label: 'NaHCO₃' },
						{ value: 'aloh3', label: 'Al(OH)₃' }
					]
				},
				scene: compare('caco3').scene,
				live: (v) => compare(String(v.base))
			},
			{
				short: 'Not to pH 7',
				chapter: 'insight',
				title: 'An antacid only takes the edge off',
				body: [
					'An empty stomach is about pH 1.5. One tablet cancels some of the acid and raises the pH for a while, typically to about 3 to 4, enough to stop the burn. Then the stomach makes more acid.',
					'That is what you want. Your stomach <b>needs</b> its acid to digest protein and to kill germs in food.'
				],
				callout: {
					kind: 'warn',
					text: 'Neutralising is not “the more, the better”. Antacids are not meant to make your stomach neutral, and swallowing many tablets is unsafe. Follow the dose on the packet, and see a doctor if heartburn keeps coming back.'
				},
				changes: ['− the bars', '+ pH scale: before and after a tablet'],
				metrics: DONE,
				scene: {
					entities: {
						scale: phScale(40, 200, 720, {
							items: [1.5, 3.5, 7],
							itemLabels: ['empty stomach', 'after a tablet (typical)', 'neutral']
						}),
						up: segment(136, 320, 232, 320, { arrow: 'end', width: 3, tone: 'accent' }),
						upL: text(184, 348, 'one tablet', { size: 16, tone: 'accent' }),
						note: text(400, 390, 'The stomach makes more acid, and it needs it.', {
							size: 18,
							w: 600
						})
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					`<ul class="takeaways"><li>An antacid is a base: it <b>neutralises</b> some stomach acid, making a salt and water.</li><li>$\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$: one $\\ce{CaCO3}$ cancels two $\\ce{HCl}$.</li><li>500 mg is 5.00 mmol, which cancels 10.0 mmol of $\\ce{HCl}$: about ${V_CA} cm³ of 0.032 mol/dm³ stomach acid.</li><li>More moles per gram, or a bigger mole ratio, means more acid cancelled.</li><li>Chemistry used: neutralisation; reacting masses.</li></ul>`
				],
				callout: {
					kind: 'insight',
					text: 'Farmers do the same on a bigger scale: they spread powdered limestone, also calcium carbonate, to neutralise acidic soil.'
				},
				changes: ['− the pH scale', '+ the tablet and the rules'],
				metrics: DONE,
				scene: {
					entities: {
						...stomach(`about ${V_CA} cm³`, 'result'),
						rules: panel(
							440,
							80,
							330,
							[
								'base + acid → salt + water',
								'$\\ce{CaCO3}$ : $\\ce{HCl}$ = 1 : 2',
								'mass → moles → ratio → volume',
								`500 mg cancels ${V_CA} cm³`
							],
							{ title: 'Rules', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
