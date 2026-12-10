import type { Entity, Tone } from '@dfs/engine';
import { element, glass, molecule } from '@dfs/kit-chem-2d';
import { card, circle, group, panel, polygon, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/hooks/hook-intermediate.md
 * Big numbers are shown in scientific notation with Unicode superscripts so
 * the scene text stays plain. The beaker keeps its id and only its fill
 * changes, so the water level slides with the slider.
 */

type Entities = Record<string, Entity>;

// ---- Chemistry -------------------------------------------------------------

const NA = 6.02e23;
const M_H2O = 2 * Number(element('H')!.mass) + Number(element('O')!.mass); // 18.0
const SEC_PER_YEAR = 365.25 * 86400; // 3.156 × 10⁷ s
const UNIVERSE_YEARS = 13.8e9;
const UNIT_G = 1.66e-24;
const MOLECULE_G = M_H2O * UNIT_G; // 2.99 × 10⁻²³ g

const moleculesOf = (g: number) => (g / M_H2O) * NA;
const yearsOf = (g: number) => moleculesOf(g) / SEC_PER_YEAR;

const SUP: Record<string, string> = {
	'-': '⁻',
	'0': '⁰',
	'1': '¹',
	'2': '²',
	'3': '³',
	'4': '⁴',
	'5': '⁵',
	'6': '⁶',
	'7': '⁷',
	'8': '⁸',
	'9': '⁹'
};
const sup = (n: number) => [...String(n)].map((c) => SUP[c] ?? c).join('');

/** x in scientific notation with `sf` significant figures: "6.02 × 10²³". */
function sci(x: number, sf: number): string {
	const [m, e] = x.toExponential(sf - 1).split('e');
	return `${m} × 10${sup(Number(e))}`;
}

/** How many times the age of the universe: "1.4 million" or "77,000". */
function timesUniverse(years: number): string {
	const k = years / UNIVERSE_YEARS;
	if (k >= 1e6) return `${(k / 1e6).toFixed(1)} million`;
	return (Math.round(k / 1000) * 1000).toLocaleString('en-US');
}

const metricsAt = (g: number) => ({
	mass: `${g} g`,
	molecules: sci(moleculesOf(g), 3),
	time: `${sci(yearsOf(g), 2)} years`
});

const UNKNOWN = { mass: '18 g', molecules: '?', time: '?' };
const SIP = metricsAt(18);

// ---- Pictures --------------------------------------------------------------

const beaker = (g: number): Entities => ({
	beaker: glass('beaker', 150, 360, {
		fill: (g / 36) * 0.85,
		liquid: 'blue',
		label: `${g} g of water`
	})
});

const ZX = 320;
const ZY = 170;

const zoomMolecules = (): Entities => ({
	zoom: circle(ZX, ZY, 90, { tone: 'muted' }),
	w0: molecule(285, 140, 'water', { mode: 'ball', r: 9, spread: 0.5 }),
	w1: molecule(352, 140, 'water', { mode: 'ball', r: 9, spread: 0.5, angle: 30 }),
	w2: molecule(290, 205, 'water', { mode: 'ball', r: 9, spread: 0.5, angle: -40 }),
	w3: molecule(355, 205, 'water', { mode: 'ball', r: 9, spread: 0.5, angle: 180 }),
	zoomL: text(ZX, 285, 'molecules (a model)', { size: 15, tone: 'muted' })
});

const questions = (): Entities => ({
	q1: text(610, 140, 'How many molecules?', { size: 22, tone: 'unknown' }),
	q1m: text(610, 190, '?', { size: 44, tone: 'unknown' }),
	q2: text(610, 265, 'Counting 1 per second:', { size: 22, tone: 'unknown' }),
	q2b: text(610, 295, 'how long?', { size: 22, tone: 'unknown' }),
	q2m: text(610, 345, '?', { size: 44, tone: 'unknown' })
});

const CHOICES = [
	'A few thousand',
	'About a billion',
	'As many as all beach sand',
	'About 6 × 10²³'
];

function answerCards(revealed: boolean): Entities {
	const out: Entities = {};
	CHOICES.forEach((c, i) => {
		out[`ans${i}`] = card(605, 135 + i * 66, c, {
			w: 300,
			h: 50,
			size: 17,
			tone: revealed ? (i === 3 ? 'result' : 'muted') : 'unknown'
		});
	});
	return out;
}

function countScene(g: number): Entities {
	return {
		...beaker(g),
		...zoomMolecules(),
		nL: text(610, 95, 'molecules:', { size: 18, bold: false }),
		nV: text(610, 130, sci(moleculesOf(g), 3), { size: 26, tone: 'result' }),
		tL: text(610, 185, 'counting at 1 per second:', { size: 18, bold: false }),
		tV: text(610, 220, `${sci(yearsOf(g), 2)} years`, { size: 26, tone: 'result' }),
		kV: text(610, 280, `= ${timesUniverse(yearsOf(g))} ×`, { size: 22, tone: 'accent' }),
		kL: text(610, 310, 'the age of the universe', { size: 18 }),
		ref: text(590, 370, 'the universe is about 13.8 billion years old', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

function whyScene(): Entities {
	return {
		zoom: circle(ZX, ZY, 90, { tone: 'muted' }),
		w0: molecule(ZX, ZY - 15, 'water', { mode: 'ball', r: 24, spread: 1.3 }),
		zoomL: text(ZX, 285, 'H 1.0 · O 16.0 · H 1.0', { size: 16 }),
		work: panel(
			440,
			40,
			340,
			[
				'$\\ce{H2O}$: 1.0 + 16.0 + 1.0 = 18',
				`1 unit = ${sci(UNIT_G, 3)} g`,
				`1 molecule = 18 × ${sci(UNIT_G, 3)} g`,
				`= ${sci(MOLECULE_G, 3)} g`,
				`18 g ÷ ${sci(MOLECULE_G, 3)} g`,
				`= ${sci(18 / MOLECULE_G, 3)} molecules`
			],
			{ size: 17, lineH: 42 }
		),
		mole: text(610, 375, `${sci(NA, 3)} = 1 mole`, { size: 24, tone: 'result' }),
		dozen: text(ZX, 360, 'like a dozen = 12,', { size: 18, bold: false }),
		dozen2: text(ZX, 390, 'a mole is a count', { size: 18, bold: false })
	};
}

// ---- Recap -----------------------------------------------------------------

function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[]
): Entities {
	const w = 175;
	const h = 150;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 40, cx - w / 2, top + 40],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 20, num, { size: 22 })
	};
	const y0 = top + 95 - (title.length - 1) * 11;
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, y0 + i * 22, t, { size: 16 });
	});
	return out;
}

const MODULES: [string, Tone, string[]][] = [
	['07', 'blue', ['The mole and', 'stoichiometry']],
	['08', 'teal', ['Atomic', 'structure']],
	['09', 'given', ['Bonding and', 'shape']],
	['10', 'error', ['States and', 'solutions']],
	['11', 'unknown', ['Energetics']],
	['12', 'accent', ['Kinetics and', 'equilibrium']],
	['13', 'result', ['Ionic equilibria,', 'electrochemistry']],
	['14', 'blue', ['Organic', 'foundations']]
];

function recapScene(): Entities {
	let out: Entities = {};
	MODULES.forEach(([num, tone, title], i) => {
		const cx = 115 + (i % 4) * 190;
		const top = i < 4 ? 30 : 200;
		out = { ...out, ...moduleCard(`m${num}`, cx, top, tone, num, title) };
	});
	out.oneLine = text(400, 395, `18 g of water = 1 mole = ${sci(NA, 3)} molecules`, {
		size: 20,
		tone: 'result'
	});
	return out;
}

// ---- Lesson ----------------------------------------------------------------

const lesson: LessonInput = {
	id: 'hook-intermediate',
	title: 'A sip of water',
	summary: 'How many molecules are in one sip of water, and how long would it take to count them?',
	level: 'intermediate',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'mass', label: 'Water' },
		{ key: 'molecules', label: 'Molecules' },
		{ key: 'time', label: 'Counting time' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'Count the molecules in a sip',
			body: [
				'Take one big sip of water: <b>18 g</b>, which is 18 cm³ (a tablespoon and a bit). It is made of water molecules, $\\ce{H2O}$, far too small to see.',
				'How many molecules are in that sip? And if you counted them, <b>one every second</b>, without ever stopping, how long would it take?'
			],
			changes: ['+ beaker of water', '+ zoom with molecules', '+ questions'],
			metrics: UNKNOWN,
			scene: { entities: { ...beaker(18), ...zoomMolecules(), ...questions() } }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'How many molecules?',
			body: ['A drop of water is about 0.05 g. A sip is a few hundred drops. Make a guess.'],
			revealBody: [
				'About <b>6.02 × 10²³</b> molecules: 602,000,000,000,000,000,000,000. Now see how long counting them would take.'
			],
			changes: ['+ answer cards'],
			metrics: UNKNOWN,
			predict: {
				question: 'About how many molecules are in 18 g of water?',
				choices: [
					{
						text: 'A few thousand',
						hint: 'Molecules are far too small to see even with a good microscope. A few thousand of them would be far smaller than a drop.'
					},
					{
						text: 'About a billion (10⁹)',
						hint: 'A billion is big, but one water molecule is very light: a billion of them weigh only about 3 × 10⁻¹⁴ g.'
					},
					{
						text: "As many as the grains of sand on all Earth's beaches",
						hint: 'Closer! Estimates for all beach sand are around 10¹⁸ to 10¹⁹ grains. The sip holds tens of thousands of times more than that.'
					},
					{ text: 'About 6 × 10²³ (6 with 23 zeros)', correct: true }
				]
			},
			scene: {
				entities: {
					...beaker(18),
					...zoomMolecules(),
					q: text(605, 62, 'How many molecules?', { size: 22, tone: 'unknown' }),
					...answerCards(false)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...beaker(18),
									...zoomMolecules(),
									q: text(605, 62, `About ${sci(NA, 3)}`, { size: 22, tone: 'result' }),
									...answerCards(true)
								}
							}
						}
					: {}
		},
		{
			short: 'Start counting',
			chapter: 'explore',
			title: 'Longer than the universe',
			body: [
				'Drag the slider to change the amount of water. The number of molecules grows in step with the mass: twice the water, twice the molecules.',
				`Counting the 18 g sip at one molecule a second would take about <b>${sci(yearsOf(18), 2)} years</b>. The universe is only about 13.8 billion years old, so that is <b>${timesUniverse(yearsOf(18))} times</b> its age.`
			],
			changes: ['+ slider', '+ readouts', '− answer cards', '− questions'],
			metrics: SIP,
			interact: {
				kind: 'slider',
				controls: [{ key: 'g', label: 'Water (g)', min: 1, max: 36, step: 1, value: 18 }]
			},
			scene: { entities: countScene(18) },
			live: (v) => {
				const g = Math.min(36, Math.max(1, Math.round(Number(v.g))));
				return { scene: { entities: countScene(g) }, metrics: metricsAt(g) };
			}
		},
		{
			short: 'Why so many?',
			chapter: 'derive',
			title: 'Molecules are very, very light',
			body: [
				`One unit on the relative-mass scale (about the mass of one hydrogen atom) is <b>${sci(UNIT_G, 3)} g</b>. A water molecule is 18 units, so it weighs ${sci(MOLECULE_G, 3)} g.`,
				`Divide 18 g by that tiny mass and you get <b>${sci(NA, 3)}</b>. Chemists call this many particles <b>one mole</b>. Weigh out the relative mass in grams (18 g of water, 12 g of carbon) and you always get one mole.`
			],
			callout: {
				kind: 'warn',
				text: '"A mole is a weight" is the trap. A mole is a <b>count</b>, like a dozen: 6.02 × 10²³ things. A mole of water weighs 18 g and a mole of iron weighs 55.8 g, but both hold the same number of particles.'
			},
			changes: ['− beaker and readouts', '+ one big molecule', '+ panel'],
			metrics: SIP,
			scene: { entities: whyScene() }
		},
		{
			short: 'Your Intermediate path',
			chapter: 'recap',
			title: "What you'll learn next",
			body: [
				'You just counted particles by weighing them. That one idea, the mole, runs through the whole Intermediate layer: reacting masses, atomic structure, bonding and shape, energy, rates and equilibrium, acids and cells, and organic molecules.',
				"<b>You can't see a molecule, but you can count them by weighing.</b>"
			],
			callout: { kind: 'next', text: 'Start by counting atoms by weighing them.' },
			changes: ['− panel', '− molecule', '+ module cards'],
			metrics: SIP,
			scene: { entities: recapScene() }
		}
	]
};

export default lesson;
