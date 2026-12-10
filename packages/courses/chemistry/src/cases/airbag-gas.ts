import type { Entity } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import { circle, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/airbag-gas.md
 * Chemistry only: no handling or sourcing of sodium azide, which is toxic.
 * The steering wheel is a circle with a segment column; the bag is a filled
 * circle (same id) whose radius grows as the square root of the gas volume,
 * so its area on screen is in proportion to the volume. Units of NaN₃ and
 * Na are labelled counters; N₂ is the kit's nitrogen molecule.
 *
 * Numbers (checked with python3): M(NaN₃) = 23.0 + 3 × 14.0 = 65.0 g/mol.
 * 2NaN₃ → 2Na + 3N₂ (Na 2 = 2, N 6 = 6). 65 g = 1.00 mol → 1.50 mol N₂ →
 * × 24 = 36 dm³ at RTP. A driver's bag holds about 60 dm³ (a typical
 * figure): 60 / 24 = 2.5 mol N₂ × 2/3 = 1.67 mol NaN₃ × 65.0 = 108 g.
 * Wrong ratios: 1 : 1 gives 2.5 × 65 = 163 g; 3 : 2 upside down gives
 * 3.75 × 65 = 244 g. Slider 0–130 g: 130 g gives 72 dm³.
 */

type Entities = Record<string, Entity>;

const M = 65.0;
const vol = (m: number) => (m / M) * 1.5 * 24;
/** Bag radius: area in proportion to volume, 150 at 72 dm³. */
const bagR = (v: number) => Math.max(4, 150 * Math.sqrt(v / 72));
const r1 = (v: number) => (Math.round(v * 10) / 10).toString();

/** Steering wheel and bag; the bag holds v dm³. */
function wheel(cx: number, v: number, o: { full?: number; label?: string } = {}): Entities {
	const e: Entities = {
		col: segment(cx - 120, 330, cx - 40, 260, { width: 8, tone: 'muted' }),
		wheel: circle(cx, 225, 60, { tone: 'muted' }),
		hub: rect(cx - 16, 209, 32, 32, { tone: 'muted', fill: 0.5 }),
		bag: circle(cx, 225, bagR(v), { tone: 'blue', filled: true, alpha: v > 0 ? 1 : 0 })
	};
	if (o.full !== undefined)
		e.full = circle(cx, 225, bagR(o.full), { tone: 'result', dashed: true });
	if (o.label) e.bagL = text(cx, 410, o.label, { size: 17 });
	return e;
}

// ── Step 2: guess the gas ──────────────────────────────────────────────────
function guess(revealed: boolean): Entities {
	const e: Entities = {
		pellet: rect(70, 205, 50, 40, { tone: 'muted', fill: 0.6 }),
		pelL: text(95, 275, '65 g of $\\ce{NaN3}$', { size: 16 }),
		arr: segment(140, 225, 230, 225, { width: 3, arrow: 'end' }),
		bag: circle(420, 225, revealed ? bagR(36) : 100, {
			tone: revealed ? 'blue' : 'unknown',
			filled: revealed,
			dashed: !revealed
		})
	};
	e.bagT = revealed
		? text(420, 225, '36 dm³', { size: 22, tone: 'blue' })
		: text(420, 225, '? dm³', { size: 26, tone: 'unknown' });
	e.bagL = text(420, 380, revealed ? 'nitrogen gas at RTP' : 'how much nitrogen?', {
		size: 17,
		tone: revealed ? 'result' : 'unknown'
	});
	e.note = text(670, 225, 'a solid the size', { size: 15, tone: 'muted' });
	e.note2 = text(670, 250, 'of a few sugar cubes', { size: 15, tone: 'muted' });
	return e;
}

// ── Step 3: the equation in units ──────────────────────────────────────────
function units(): Entities {
	const y = 125;
	const e: Entities = {
		a0: counter(70, y, { r: 22, tone: 'muted' }),
		a1: counter(125, y, { r: 22, tone: 'muted' }),
		aL: text(98, y + 45, '2 $\\ce{NaN3}$', { size: 16 }),
		arr: segment(165, y, 225, y, { width: 3, arrow: 'end' }),
		na0: counter(260, y, { r: 15, tone: 'accent' }),
		na1: counter(300, y, { r: 15, tone: 'accent' }),
		naL: text(280, y + 45, '2 Na', { size: 16 }),
		plus: text(345, y, '+', { size: 22 }),
		nL: text(475, y + 45, '3 $\\ce{N2}$', { size: 16, tone: 'result' })
	};
	[400, 475, 550].forEach((x, i) => {
		e[`n${i}`] = molecule(x, y, 'nitrogen', { r: 11, spread: 0.6 });
	});
	e.note = text(690, y, '2 units → 3 $\\ce{N2}$', { size: 17, tone: 'result' });
	return e;
}

// ── Step 4: choose the mass ────────────────────────────────────────────────
function fill(m: number) {
	const n = m / M;
	const v = vol(m);
	return {
		scene: {
			entities: {
				...wheel(230, v, { full: 60 }),
				fullL: text(230, 412, 'dashed: a driver’s bag, about 60 dm³', { size: 15, tone: 'result' }),
				work: panel(
					460,
					100,
					310,
					[
						`mass: ${m} g`,
						`$${m} \\div 65.0 = ${n.toFixed(2)}$ mol $\\ce{NaN3}$`,
						`$\\times \\tfrac{3}{2} = ${(n * 1.5).toFixed(2)}$ mol $\\ce{N2}$`,
						`$\\times 24 = ${r1(v)}$ dm³ at RTP`
					],
					{ title: 'Sodium azide to nitrogen', size: 17, highlight: 3 }
				)
			}
		},
		metrics: { m: `${m} g`, n2: `${(n * 1.5).toFixed(2)} mol`, V: `${r1(v)} dm³` }
	};
}

// ── Step 5: mass for a full bag ────────────────────────────────────────────
function bagSum(revealed: boolean): Entities {
	return {
		...wheel(200, revealed ? 60 : 0, { full: 60, label: 'a driver’s bag: about 60 dm³' }),
		work: panel(
			430,
			90,
			340,
			revealed
				? [
						'$60 \\div 24 = 2.5$ mol $\\ce{N2}$',
						'$2.5 \\times \\tfrac{2}{3} = 1.67$ mol $\\ce{NaN3}$',
						'$1.67 \\times 65.0 = 108$ g'
					]
				: ['$60 \\div 24 = ?$ mol $\\ce{N2}$', 'mol $\\ce{NaN3}$ = ?', 'mass = ? g'],
			{ title: 'Work backwards', size: 18, highlight: revealed ? 2 : undefined }
		)
	};
}

const RULES = [
	'$\\ce{2NaN3 -> 2Na + 3N2}$',
	'2 units of azide give 3 $\\ce{N2}$',
	'65 g = 1.00 mol → 1.50 mol $\\ce{N2}$',
	'1.50 × 24 = 36 dm³ at RTP',
	'60 dm³ bag: about 108 g'
];

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['molar-gas-volume', 'reacting-masses'],
	lesson: {
		id: 'airbag-gas',
		title: 'How an airbag fills in 30 milliseconds',
		summary:
			'A few grams of solid become a bag full of gas faster than you can blink. Count the moles and see how much nitrogen one reaction makes.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'm', label: 'Sodium azide' },
			{ key: 'n2', label: 'Nitrogen' },
			{ key: 'V', label: 'Gas volume' }
		],
		steps: [
			{
				short: 'A crash',
				chapter: 'problem',
				title: 'Where does an airbag’s gas come from?',
				body: [
					'In a crash, a sensor in the car fires a small electric igniter in the steering wheel. About 30 milliseconds later (a typical figure) a nylon bag is full of gas, before your head reaches the wheel.',
					'There is no gas cylinder. The gas is made by a chemical reaction from a solid. In many airbags that solid was <b>sodium azide</b>, $\\ce{NaN3}$. <b>How much gas can 65 g of it make?</b>'
				],
				callout: {
					kind: 'concept',
					text: 'A millisecond is a thousandth of a second. A blink takes about 100 to 400 milliseconds, so the bag fills several times faster than you can blink.'
				},
				changes: ['+ a steering wheel', '+ what we know and what we want'],
				metrics: { m: '65 g', n2: '?', V: '?' },
				scene: {
					entities: {
						...wheel(200, 0, { label: 'steering wheel, bag folded inside' }),
						know: panel(
							420,
							90,
							350,
							[
								'sodium azide, $\\ce{NaN3}$: 65 g',
								'molar mass: 65.0 g/mol',
								'fills in about 30 ms',
								'nitrogen made: ? dm³'
							],
							{ title: 'What we know', size: 18, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How much gas from 65 g of solid?',
				body: [
					'Heated by the igniter, sodium azide breaks apart in a flash into sodium and <b>nitrogen gas</b>, $\\ce{N2}$, the same gas that makes up most of the air.',
					'65 g of sodium azide is a lump about the size of a few sugar cubes. Roughly how much nitrogen does it make, at room temperature and pressure?'
				],
				revealBody: [
					'<b>About 36 dm³</b>, a big bag full. A gas is mostly empty space: every mole of it fills 24 dm³ at room temperature and pressure, whatever the gas.'
				],
				changes: [
					'− the wheel',
					'+ the solid',
					'+ a bag of unknown size',
					'~ (after you answer) the bag fills'
				],
				metrics: { m: '65 g', n2: '?', V: '?' },
				predict: {
					question: '65 g of sodium azide makes about…',
					choices: [
						{
							text: 'a few cm³: about the size of the lump',
							hint: 'In a gas the molecules are far apart. One mole of any gas fills 24 dm³ at room temperature, thousands of times the space of a solid.'
						},
						{
							text: '24 dm³: one mole of solid, one mole of gas',
							hint: 'Close, but count the molecules in the equation. Two units of azide make three molecules of nitrogen.'
						},
						{ text: 'about 36 dm³', correct: true },
						{
							text: '65 dm³: a litre for every gram',
							hint: 'Grams don’t turn into litres directly. Go through moles: mass to moles, the ratio, then moles to volume.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { m: '65 g', n2: '1.50 mol', V: '36 dm³' }
							}
						: {}
			},
			{
				short: 'Two give three',
				chapter: 'derive',
				title: 'Two units of azide make three nitrogen molecules',
				body: [
					'The equation is $\\ce{2NaN3 -> 2Na + 3N2}$. Check it: 2 sodium atoms on each side, and $2 \\times 3 = 6$ nitrogen atoms on the left, $3 \\times 2 = 6$ on the right.',
					'Mass to moles: $65 \\div 65.0 = 1.00$ mol of $\\ce{NaN3}$. The ratio is 2 : 3, so $1.00 \\times \\tfrac{3}{2} = 1.50$ mol of $\\ce{N2}$. Moles to volume: $1.50 \\times 24 = 36$ dm³ at RTP.'
				],
				callout: {
					kind: 'warn',
					text: 'The trap is the mole ratio. One mole of azide does not give one mole of gas: each $\\ce{N3}$ group holds three nitrogen atoms, enough for one and a half $\\ce{N2}$ molecules. Using 1 : 1 gives 24 dm³, a third too little.'
				},
				changes: ['− the solid and the bag', '+ the equation in units', '+ the working'],
				metrics: { m: '65 g', n2: '1.50 mol', V: '36 dm³' },
				scene: {
					entities: {
						eq: text(400, 45, '$\\ce{2NaN3 -> 2Na + 3N2}$', { size: 24 }),
						...units(),
						work: panel(
							120,
							215,
							560,
							[
								'$M(\\ce{NaN3}) = 23.0 + 3 \\times 14.0 = 65.0$ g/mol',
								'$65 \\div 65.0 = 1.00$ mol of $\\ce{NaN3}$',
								'ratio 2 : 3, so $1.00 \\times \\tfrac{3}{2} = 1.50$ mol of $\\ce{N2}$',
								'$1.50 \\times 24 = 36$ dm³ at RTP'
							],
							{ title: 'Sodium azide to nitrogen', size: 18, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Fill the bag',
				chapter: 'explore',
				title: 'More azide, more gas',
				body: [
					'Drag the slider to change the mass of sodium azide, from 0 to 130 g. Watch the bag grow. The dashed circle is a typical driver’s bag, about 60 dm³.',
					'The gas grows in step with the mass: double the azide, double the nitrogen. Too little azide and the bag stays soft.'
				],
				changes: [
					'− the units and the working',
					'+ the bag, for a mass you choose',
					'+ a full-size bag (dashed)'
				],
				metrics: fill(65).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'm', label: 'Sodium azide (g)', min: 0, max: 130, step: 5, value: 65 }]
				},
				scene: fill(65).scene,
				live: (vars) => fill(Number(vars.m))
			},
			{
				short: 'A full-size bag',
				chapter: 'technique',
				title: 'How much azide fills a 60 dm³ bag?',
				body: [
					'Now run the steps backwards. A driver’s bag holds about 60 dm³ (a typical size). How much sodium azide is needed to fill it at room temperature and pressure?',
					'Volume to moles of $\\ce{N2}$, then the ratio, then moles to mass.'
				],
				revealBody: [
					'<b>About 108 g.</b> $60 \\div 24 = 2.5$ mol of $\\ce{N2}$. Two azide units give three $\\ce{N2}$, so $2.5 \\times \\tfrac{2}{3} = 1.67$ mol of $\\ce{NaN3}$, and $1.67 \\times 65.0 = 108$ g.'
				],
				changes: [
					'− the slider',
					'+ an empty bag to fill',
					'+ working backwards',
					'~ (after you answer) the bag fills'
				],
				metrics: { m: '?', n2: '2.5 mol', V: '60 dm³' },
				interact: {
					kind: 'input',
					prompt: 'Sodium azide needed: … g',
					answer: 108,
					tolerance: 2,
					hints: [
						{
							values: [163, 162.5, 162],
							text: 'That uses a 1 : 1 ratio. Three $\\ce{N2}$ come from only two units of azide, so multiply 2.5 mol by $\\tfrac{2}{3}$.'
						},
						{
							values: [244, 243.75, 243.8],
							text: 'The ratio is upside down. Fewer azide units than $\\ce{N2}$ molecules are needed: multiply by $\\tfrac{2}{3}$, not $\\tfrac{3}{2}$.'
						},
						{
							values: [2.5, 1.67],
							text: 'Those are moles. Multiply moles of $\\ce{NaN3}$ by 65.0 g/mol to get grams.'
						}
					],
					otherHint:
						'Start with $60 \\div 24$ mol of $\\ce{N2}$, multiply by $\\tfrac{2}{3}$, then by 65.0 g/mol.'
				},
				scene: { entities: bagSum(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: bagSum(true) },
								metrics: { m: '108 g', n2: '2.5 mol', V: '60 dm³' }
							}
						: {}
			},
			{
				short: 'What is left',
				chapter: 'insight',
				title: 'What happens to the sodium?',
				body: [
					'The reaction also makes sodium metal, which reacts with the moisture in your breath and skin. So the gas unit holds other chemicals that lock the sodium away in a <b>harmless glassy solid</b>, in the same instant.',
					'Sodium azide itself is <b>highly toxic</b>, so it is sealed inside the unit at the factory. Most newer airbags use other, less toxic solids that also turn into nitrogen-rich gas, but the mole counting is the same.'
				],
				callout: {
					kind: 'insight',
					text: 'The bag has small vent holes. As you press into it, gas escapes, so it catches you softly instead of bouncing you back.'
				},
				changes: ['− the working', '+ what happens to each product'],
				metrics: { m: '108 g', n2: '2.5 mol', V: '60 dm³' },
				scene: {
					entities: {
						...wheel(200, 60, { label: 'nitrogen fills the bag' }),
						fate: panel(
							420,
							90,
							350,
							[
								'nitrogen: fills the bag, harmless',
								'sodium: locked into glass',
								'sodium azide: toxic, sealed in',
								'newer bags: other gas makers'
							],
							{ title: 'Where everything goes', size: 17 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>An airbag’s gas is made in milliseconds by a reaction, not stored in a cylinder.</li><li>$\\ce{2NaN3 -> 2Na + 3N2}$: two units of sodium azide give three molecules of nitrogen.</li><li>65 g is 1.00 mol, which gives 1.50 mol of $\\ce{N2}$: 36 dm³ at RTP.</li><li>A 60 dm³ bag needs about 108 g. Watch the 2 : 3 ratio.</li><li>Chemistry used: molar gas volume; reacting masses.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'A solid turns into a gas that fills thousands of times its own volume. That huge change is what makes the bag so fast.'
				},
				changes: ['− what happens to each product', '+ the rules'],
				metrics: { m: '65 g', n2: '1.50 mol', V: '36 dm³' },
				scene: {
					entities: {
						...wheel(200, 36, { label: '65 g of azide: 36 dm³' }),
						rules: panel(420, 80, 355, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		]
	}
};

export default study;
