import type { Entity } from '@dfs/engine';
import { grid, panel, polygon, rect, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/nuclear-fuel.md
 * No physics kit yet: the uranium is a small filled square (rect), the coal
 * a dark polygon heap; amounts of coal are dot grids (each dot 100 tonnes).
 * Natural uranium is a 10 × 14 dot grid with one dot shaded (1 in 140).
 *
 * Numbers (checked with python3), as in fission-and-fusion: one fission
 * about 200 MeV × 1.6e-13 = 3.2e-11 J; 235 × 1.66e-27 = 3.90e-25 kg, so
 * 1 kg holds 2.56e24 nuclei → 8.2e13 J. Coal about 30 MJ/kg (typical good
 * coal): 8.2e13 ÷ 3.0e7 = 2.73e6 kg ≈ 2,700 tonnes ≈ 45 wagons of 60 t.
 * E = mc² for the whole kilogram: 9e16 ÷ 3e7 = 3e9 kg (3 million t, the
 * wrong choice). Mass turned: 8.2e13 ÷ 9e16 = 9.1e-4 kg (0.9 g); 1 kg coal
 * 3.3e-10 kg. 1000 W heater: 8.2e13 ÷ 1000 ÷ 3.156e7 = 2,600 years. U-235
 * about 18.8 g/cm³: 53 cm³, a cube about 4 cm on a side. A day at P MW of
 * heat: P × 1e6 × 86 400 J; 3000 MW → 2.6e14 J → 3.16 kg U-235 or 8,640 t
 * of coal (144 wagons); 500 MW → 0.53 kg, 1,440 t. Natural uranium 0.72%
 * U-235: 0.0072 × 2,730 = 19.7 ≈ 20 t of coal per kg.
 */

type Entities = Record<string, Entity>;

const E_KG = 8.2e13; // J from 1 kg of uranium-235
const COAL = 3.0e7; // J per kg of coal

/** 8640 → "8,640" */
const comma = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

const RX = 430;
const RW = 345;

// ── Steps 1–3: the uranium and the coal ─────────────────────────────────────
const cube = (x: number, y: number, s = 44): Entities => ({
	u: rect(x, y, s, s, { tone: 'accent', fill: 0.6, width: 2 })
});

function versus(coalLabel: string, tone: 'unknown' | 'result'): Entities {
	return {
		...cube(70, 170),
		uL1: text(92, 240, '1 kg of', { size: 15 }),
		uL2: text(92, 264, 'uranium-235', { size: 15 }),
		eq: text(160, 192, '=', { size: 30 }),
		coal: polygon([200, 240, 250, 160, 300, 135, 350, 160, 395, 240], {
			tone: 'ink',
			fill: 0.7,
			width: 1.5
		}),
		coalL: text(297, 266, coalLabel, { size: 16, tone })
	};
}

const known = (): Entities => ({
	known: panel(
		RX,
		90,
		RW,
		[
			'one fission: about 200 MeV',
			'1 MeV $= 1.6 \\times 10^{-13}$ J',
			'coal: about 30 MJ per kg',
			'coal to match 1 kg: ?'
		],
		{ title: 'What we know', size: 17, highlight: 3 }
	)
});

// ── Step 5: a day's fuel ────────────────────────────────────────────────────
function day(p: number) {
	const j = p * 1e6 * 86400;
	const kgU = j / E_KG;
	const t = j / COAL / 1000;
	const side = 20 * Math.cbrt(kgU);
	return {
		scene: {
			entities: {
				u: rect(120 - side / 2, 200 - side / 2, side, side, {
					tone: 'accent',
					fill: 0.6,
					width: 2
				}),
				uL1: text(120, 260, 'uranium-235:', { size: 16 }),
				uL2: text(120, 286, `${kgU.toFixed(1)} kg`, { size: 18, tone: 'accent', bold: true }),
				coalL: text(270, 70, `or coal: ${comma(t)} tonnes`, {
					size: 18,
					anchor: 'start',
					bold: true
				}),
				coal: grid(270, 100, 6, 20, {
					cell: 22,
					dots: true,
					shaded: Math.round(t / 100),
					tone: 'ink'
				}),
				coalN: text(270, 262, 'each dot: 100 tonnes of coal', {
					size: 15,
					anchor: 'start',
					tone: 'muted'
				}),
				heat: text(270, 320, `heat in one day: $${(j / 1e14).toFixed(1)} \\times 10^{14}$ J`, {
					size: 17,
					anchor: 'start'
				}),
				elec: text(270, 352, `about ${comma(p / 3)} MW of electricity`, {
					size: 15,
					anchor: 'start',
					tone: 'muted'
				})
			}
		},
		metrics: { E: '8.2 × 10¹³ J', coal: '2,700 t', dm: '0.9 g', day: `${kgU.toFixed(1)} kg` }
	};
}

const DONE = { E: '8.2 × 10¹³ J', coal: '2,700 t', dm: '0.9 g', day: '3.2 kg' };

const study: CaseStudyInput = {
	category: 'energy',
	uses: ['fission-and-fusion', 'mass-energy'],
	lesson: {
		id: 'nuclear-fuel',
		title: '1 kg of uranium vs 2,700 tonnes of coal',
		summary:
			'A lump of uranium smaller than a fist can give as much heat as a train of coal wagons. Count the nuclei and see why.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'E', label: 'Heat from 1 kg' },
			{ key: 'coal', label: 'Coal to match' },
			{ key: 'dm', label: 'Mass turned' },
			{ key: 'day', label: 'Uranium a day' }
		],
		steps: [
			{
				short: 'A kilogram of fuel',
				chapter: 'problem',
				title: 'How much coal matches 1 kg of uranium?',
				body: [
					'A coal power station burns coal to boil water. A nuclear one splits uranium-235 nuclei to do the same job. Good coal gives about <b>30 MJ</b> (30 million joules) of heat per kilogram (a typical value).',
					'How many tonnes of coal give as much heat as <b>1 kg of uranium-235</b>, with every nucleus split?'
				],
				changes: ['+ 1 kg of uranium-235', '+ a heap of coal', '+ what we know'],
				metrics: { E: '?', coal: '?', dm: '?', day: '?' },
				scene: { entities: { ...versus('? tonnes of coal', 'unknown'), ...known() } }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'A kilogram against a heap',
				body: [
					'One fission gives out about 200 MeV, about 50 million times more than burning one carbon atom. But one nucleus is tiny.'
				],
				revealBody: [
					'<b>About 2,700 tonnes</b>: a long line of coal wagons, matched by a lump of uranium about 4 cm on each side. The next steps work it out.'
				],
				changes: ['~ (after you answer) the coal heap’s label'],
				metrics: { E: '?', coal: '?', dm: '?', day: '?' },
				predict: {
					question: 'How much coal gives as much heat as 1 kg of uranium-235?',
					choices: [
						{
							text: 'About 1 kg: a kilogram of fuel is a kilogram of fuel',
							hint: 'Burning one carbon atom gives about 4 eV; one fission gives about 200 MeV, 50 million times as much. Atom for atom, uranium wins hugely.'
						},
						{
							text: 'About 30 tonnes',
							hint: 'Too few. Work it through: 1 kg holds $2.56 \\times 10^{24}$ nuclei, each giving $3.2 \\times 10^{-11}$ J.'
						},
						{ text: 'About 2,700 tonnes', correct: true },
						{
							text: 'About 3 million tonnes: all 1 kg becomes energy',
							hint: '$E = mc^2$ for the whole kilogram would be $9 \\times 10^{16}$ J. But fission turns less than 0.1% of the mass into energy: the pieces still weigh almost 1 kg.'
						}
					]
				},
				scene: { entities: { ...versus('? tonnes of coal', 'unknown'), ...known() } },
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: { ...versus('about 2,700 tonnes', 'result'), ...known() }
								},
								metrics: { E: '?', coal: '2,700 t', dm: '?', day: '?' }
							}
						: {}
			},
			{
				short: 'Count the nuclei',
				chapter: 'derive',
				title: 'The heat in 1 kg of uranium-235',
				body: [
					'One uranium-235 nucleus has a mass of about 235 u, so 1 kg holds $1 \\div (235 \\times 1.66 \\times 10^{-27}) = 2.56 \\times 10^{24}$ nuclei.',
					'Each fission gives out $200 \\times 1.6 \\times 10^{-13} = 3.2 \\times 10^{-11}$ J. Altogether: $2.56 \\times 10^{24} \\times 3.2 \\times 10^{-11} =$ <b>$8.2 \\times 10^{13}$ J</b>.'
				],
				callout: {
					kind: 'concept',
					text: '$8.2 \\times 10^{13}$ J is 82 million million joules: enough to run a 1000 W heater for about 2,600 years.'
				},
				changes: ['− the coal heap', '− what we know', '+ the heat worked out'],
				metrics: { E: '8.2 × 10¹³ J', coal: '2,700 t', dm: '?', day: '?' },
				scene: {
					entities: {
						...cube(70, 170),
						uL1: text(92, 240, '1 kg of', { size: 15 }),
						uL2: text(92, 264, 'uranium-235', { size: 15 }),
						calc: panel(
							190,
							80,
							585,
							[
								'one nucleus: $235 \\times 1.66 \\times 10^{-27} = 3.90 \\times 10^{-25}$ kg',
								'nuclei: $1 \\div 3.90 \\times 10^{-25} = 2.56 \\times 10^{24}$',
								'one fission: 200 MeV $= 3.2 \\times 10^{-11}$ J',
								'heat: $2.56 \\times 10^{24} \\times 3.2 \\times 10^{-11}$',
								'$= 8.2 \\times 10^{13}$ J'
							],
							{ title: '1 kg of uranium-235', size: 17, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Into coal',
				chapter: 'derive',
				title: '2,700 tonnes of coal',
				body: [
					'Each kilogram of coal gives $3.0 \\times 10^7$ J. Coal needed: $8.2 \\times 10^{13} \\div 3.0 \\times 10^7 = 2.7 \\times 10^6$ kg, <b>about 2,700 tonnes</b>.',
					'That is about 45 railway wagons of coal, at about 60 tonnes each (a typical load).'
				],
				callout: {
					kind: 'insight',
					text: 'Where does so much energy come from? $E = mc^2$: the pieces of 1 kg of uranium-235 weigh 0.9 g less than the uranium did. Burning 1 kg of coal loses only $3.3 \\times 10^{-10}$ kg.'
				},
				changes: ['~ the uranium, smaller', '+ coal as dots', '~ the working'],
				metrics: { E: '8.2 × 10¹³ J', coal: '2,700 t', dm: '0.9 g', day: '?' },
				scene: {
					entities: {
						...cube(60, 70),
						uL1: text(120, 92, '1 kg of uranium-235', { size: 16, anchor: 'start' }),
						eq: text(60, 145, 'gives as much heat as', { size: 16, anchor: 'start' }),
						coal: grid(60, 175, 3, 9, { cell: 30, dots: true, shaded: 27, tone: 'ink' }),
						coalN: text(60, 295, 'each dot: 100 tonnes of coal', {
							size: 15,
							anchor: 'start',
							tone: 'muted'
						}),
						calc: panel(
							RX,
							70,
							RW,
							[
								'heat from 1 kg: $8.2 \\times 10^{13}$ J',
								'coal: $3.0 \\times 10^7$ J per kg',
								'$8.2 \\times 10^{13} \\div 3.0 \\times 10^7$',
								'$= 2.7 \\times 10^6$ kg',
								'= about 2,700 tonnes'
							],
							{ title: 'Matching coal', size: 17, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'A day’s fuel',
				chapter: 'explore',
				title: 'Feeding a power station for a day',
				body: [
					'A big power station makes about 3000 MW of heat, and turns about a third of it into 1000 MW of electricity (typical figures). Drag the slider to change its heat output and see a day’s fuel.',
					'A day at 3000 MW is $3.0 \\times 10^9 \\times 86\\,400 = 2.6 \\times 10^{14}$ J: <b>3.2 kg of uranium-235</b>, or <b>8,640 tonnes of coal</b>.'
				],
				callout: {
					kind: 'insight',
					text: 'That much coal fills about 140 wagons every day, against a few kilograms of uranium-235.'
				},
				changes: ['− the working', '+ heat output you choose', '+ a day’s uranium and coal'],
				metrics: day(3000).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'p', label: 'Heat output (MW)', min: 500, max: 3000, step: 500, value: 3000 }
					]
				},
				scene: day(3000).scene,
				live: (vars) => {
					const p = Math.round((Number(vars.p) || 3000) / 500) * 500;
					return day(Math.min(3000, Math.max(500, p)));
				}
			},
			{
				short: 'Real fuel',
				chapter: 'insight',
				title: 'Real reactor fuel',
				body: [
					'Real fuel is not pure uranium-235. Natural uranium is only <b>0.7% uranium-235</b>; the rest is uranium-238, which hardly splits with slow neutrons.',
					'Most of India’s reactors burn natural uranium. If all of its uranium-235 split, 1 kg would match $0.0072 \\times 2730 \\approx 20$ tonnes of coal: still about 20,000 times more than 1 kg of coal.'
				],
				callout: {
					kind: 'warn',
					text: '“1 kg of uranium = 2,700 tonnes of coal” is for pure uranium-235, with every nucleus split. Real fuel has much less uranium-235, and not all of it splits before the fuel is changed.'
				},
				changes: ['− the power station’s fuel', '+ natural uranium as dots', '+ the real figure'],
				metrics: DONE,
				scene: {
					entities: {
						atoms: grid(50, 80, 10, 14, { cell: 22, dots: true, shaded: 1, tone: 'accent' }),
						atomsL1: text(204, 334, 'natural uranium: about 1 atom', { size: 16 }),
						atomsL2: text(204, 360, 'in 140 is uranium-235 (coloured)', {
							size: 15,
							tone: 'muted'
						}),
						calc: panel(
							RX,
							90,
							RW,
							[
								'natural uranium: 0.72% U-235',
								'in 1 kg: 7.2 g of U-235',
								'if it all split: $0.0072 \\times 2730$',
								'= about 20 tonnes of coal'
							],
							{ title: 'Natural uranium', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>One fission gives about 200 MeV $= 3.2 \\times 10^{-11}$ J.</li><li>1 kg of uranium-235 holds $2.56 \\times 10^{24}$ nuclei: split them all for $8.2 \\times 10^{13}$ J.</li><li>At about 30 MJ per kg, that matches about 2,700 tonnes of coal.</li><li>Only 0.9 g of the 1 kg turns into energy, by $E = mc^2$; burning coal turns far less.</li><li>A 3000 MW station uses about 3.2 kg of uranium-235 a day, or 8,640 tonnes of coal.</li><li>Physics used: fission and fusion; $E = mc^2$ and binding energy.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Fission’s waste is radioactive and must be stored safely for a very long time. Coal’s waste goes into the air as carbon dioxide.'
				},
				changes: ['− natural uranium', '+ the uranium', '+ the rules'],
				metrics: DONE,
				scene: {
					entities: {
						...cube(70, 170),
						uL1: text(92, 240, '1 kg of', { size: 15 }),
						uL2: text(92, 264, 'uranium-235', { size: 15 }),
						rules: panel(
							200,
							80,
							575,
							[
								'heat = nuclei × energy of one fission',
								'1 kg of uranium-235: $8.2 \\times 10^{13}$ J',
								'coal to match: heat ÷ 30 MJ per kg',
								'only 0.9 g of mass becomes energy',
								'real fuel: 0.7% uranium-235'
							],
							{ title: 'Nuclear fuel', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
