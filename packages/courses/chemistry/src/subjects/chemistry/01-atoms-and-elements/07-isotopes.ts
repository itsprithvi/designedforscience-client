import type { Entity } from '@dfs/engine';
import { atom } from '@dfs/kit-chem-2d';
import { chart, counter, panel, polygon, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-atoms-and-elements/07-isotopes.md
 * Nuclei are counters packed on a hexagonal pattern, as in lesson 05
 * (protons-neutrons-electrons); whole atoms use the chem kit's `atom` with
 * "Np\nNn" in the nucleus, sized as in lesson 06.
 *
 * Checks (python3): C-12/13/14 → 6/7/8 n; 98.9% + 1.1% = 100; C-14 ≈ 1.2e-12.
 * H-1/2/3 → 0/1/2 n. Cl-35 → 18 n, Cl-37 → 20 n. Half-life 5,730 y: 100, 50,
 * 25, 12.5% at 0, 5,730, 11,460, 17,190 y. D2O 20/18 = 1.11. U-235 → 143 n
 * (wrong: 235, 92, 327); U-238 → 146 n.
 */

type Entities = Record<string, Entity>;

const A = { r0: 40, gap: 22, nucleusR: 24 };

// ── Packed nucleus (as in lesson 05) ───────────────────────────────────────
const HEX: [number, number][] = (() => {
	const pts: [number, number][] = [];
	for (let q = -3; q <= 3; q++)
		for (let r = -3; r <= 3; r++) pts.push([q + r / 2, (r * Math.sqrt(3)) / 2]);
	return pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b) || a[1] - b[1] || a[0] - b[0]);
})();
function nucleusOf(
	id: string,
	x: number,
	y: number,
	p: number,
	n: number,
	unknown = false,
	d = 24
): Entities {
	const e: Entities = {};
	const kinds: ('p' | 'n')[] = [];
	let pp = p;
	let nn = n;
	while (pp + nn > 0) {
		if (pp > 0 && (pp >= nn || kinds.length % 2 === 0)) {
			kinds.push('p');
			pp--;
		} else {
			kinds.push('n');
			nn--;
		}
	}
	kinds.forEach((k, i) => {
		const [hx, hy] = HEX[i]!;
		e[`${id}${i}`] = counter(x + hx * d, y + hy * d, {
			r: 12,
			tone: unknown ? 'unknown' : k === 'p' ? 'error' : 'muted'
		});
	});
	return e;
}

// ── Step 2: carbon-14 ──────────────────────────────────────────────────────
function carbon14(revealed: boolean) {
	return {
		scene: {
			entities: {
				...nucleusOf('c12_', 220, 190, 6, 6),
				c12L: text(220, 290, 'carbon-12', { size: 20 }),
				c12d: text(220, 320, '6 protons, 6 neutrons', { size: 16, bold: false }),
				...nucleusOf('c14_', 580, 190, 6, 8, !revealed),
				c14L: text(580, 290, 'carbon-14', { size: 20 }),
				c14d: revealed
					? text(580, 320, '6 protons, 8 neutrons', { size: 16, tone: 'result' })
					: text(580, 320, '? protons, ? neutrons', { size: 16, tone: 'unknown' })
			}
		},
		metrics: { Z: 6, n: revealed ? 8 : '?', A: 14, el: 'carbon' }
	};
}

// ── Step 4: isotope families ───────────────────────────────────────────────
const FAMILIES: Record<
	string,
	{ name: string; sym: string; z: number; shells: number[]; as: number[] }
> = {
	h: { name: 'hydrogen', sym: 'H', z: 1, shells: [1], as: [1, 2, 3] },
	c: { name: 'carbon', sym: 'C', z: 6, shells: [2, 4], as: [12, 13, 14] },
	cl: { name: 'chlorine', sym: 'Cl', z: 17, shells: [2, 8, 7], as: [35, 37] }
};

function family(k: string) {
	const f = FAMILIES[k] ?? FAMILIES.c!;
	const xs = f.as.length === 3 ? [150, 400, 650] : [230, 570];
	const e: Entities = {};
	f.as.forEach((a, i) => {
		e[`a${i}`] = atom(xs[i]!, 180, f.shells, {
			...A,
			nucleus: `${f.z}p\n${a - f.z}n`,
			label: `${f.name}-${a}`
		});
		e[`s${i}`] = text(xs[i]!, 350, `$\\ce{^{${a}}_{${f.z}}${f.sym}}$`, { size: 30 });
	});
	e.cap = text(400, 410, 'same protons and electrons, different neutrons', { size: 18 });
	return {
		scene: { entities: e },
		metrics: {
			Z: f.z,
			n: f.as.map((a) => a - f.z).join(', '),
			A: f.as.join(', '),
			el: f.name
		}
	};
}

// ── Step 7: uranium-235 ────────────────────────────────────────────────────
function uranium(revealed: boolean) {
	return {
		scene: {
			entities: {
				big: text(200, 170, '$\\ce{^{235}_{92}U}$', { size: 64 }),
				nn: revealed
					? text(200, 290, '143 neutrons', { size: 22, tone: 'result' })
					: text(200, 290, '? neutrons', { size: 22, tone: 'unknown' }),
				work: panel(
					410,
					120,
					360,
					[
						'uranium-238: $238 - 92 = 146$ n',
						revealed ? 'uranium-235: $235 - 92 = 143$ n' : 'uranium-235: $235 - 92$ = ?'
					],
					{ size: 17, highlight: 1 }
				)
			}
		},
		metrics: { Z: 92, n: revealed ? 143 : '?', A: 235, el: 'uranium' }
	};
}

const CHARCOAL = [120, 170, 160, 140, 230, 150, 275, 185, 265, 245, 210, 270, 140, 255, 105, 215];

const lesson: LessonInput = {
	id: 'isotopes',
	title: 'Isotopes: same element, different mass',
	summary:
		'A scrap of charcoal from an ancient fire can tell its age, because not every carbon atom is the same. Meet isotopes, atoms of one element with different numbers of neutrons.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['atomic-and-mass-number'],
	metrics: [
		{ key: 'Z', label: 'Protons' },
		{ key: 'n', label: 'Neutrons' },
		{ key: 'A', label: 'Mass number' },
		{ key: 'el', label: 'Element' }
	],
	goals: [
		{
			text: 'Say what isotopes are: atoms with the same number of protons and different numbers of neutrons',
			step: 3
		},
		{
			text: 'Write isotopes as $\\ce{^{12}_{6}C}$ or carbon-12 and work out their neutrons',
			step: 4
		},
		{ text: 'Explain why isotopes of an element react in the same way', step: 5 },
		{ text: 'Describe how carbon-14 is used to date old things', step: 6 }
	],
	steps: [
		{
			short: 'Old charcoal',
			chapter: 'problem',
			title: 'How can charcoal tell its age?',
			body: [
				'Archaeologists digging up an ancient village find charcoal from an old cooking fire. A laboratory can tell how many thousands of years ago the wood was burnt.',
				'The secret is that charcoal’s carbon atoms are not all the same. Some are carbon-12, a few are carbon-13, and a tiny number are carbon-14. <b>How can carbon atoms be different, and still be carbon?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Charcoal is nearly pure carbon. Wood turns to charcoal when it is heated with too little air to burn away.'
			},
			changes: ['+ a lump of charcoal', '+ three kinds of carbon'],
			metrics: { Z: '?', n: '?', A: '?', el: 'carbon' },
			scene: {
				entities: {
					coal: polygon(CHARCOAL, { tone: 'ink', fill: 0.85 }),
					coalL: text(190, 330, 'charcoal from an ancient fire', { size: 18 }),
					r12: text(540, 120, 'carbon-12', { size: 22 }),
					r13: text(540, 190, 'carbon-13', { size: 22 }),
					r14: text(540, 260, 'carbon-14', { size: 22 }),
					diff: text(540, 340, 'all carbon, but different', { size: 20, tone: 'unknown' }),
					q: text(720, 190, '?', { size: 64, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Carbon-14',
			chapter: 'predict',
			title: 'What is inside carbon-14?',
			body: [
				'Carbon-12 has mass number 12: 6 protons and 6 neutrons. Carbon-14 has mass number 14. What is in its nucleus?'
			],
			revealBody: [
				'<b>6 protons and 8 neutrons.</b> It must have 6 protons, or it would not be carbon. So the 2 extra particles are neutrons: $14 - 6 = 8$.'
			],
			callout: {
				kind: 'concept',
				text: 'A carbon-14 atom is neutral, like carbon-12: 6 protons, so 6 electrons.'
			},
			changes: [
				'− charcoal and rows',
				'+ carbon-12 and carbon-14 nuclei',
				'~ (after you answer) carbon-14 colours in'
			],
			metrics: carbon14(false).metrics,
			predict: {
				question: 'A carbon-14 nucleus has…',
				choices: [
					{
						text: '8 protons and 6 neutrons',
						hint: '8 protons would make it oxygen. Every carbon atom has 6 protons.'
					},
					{ text: '6 protons and 8 neutrons', correct: true },
					{ text: '7 protons and 7 neutrons', hint: '7 protons is nitrogen, not carbon.' },
					{
						text: '6 protons, 6 neutrons and 2 electrons',
						hint: 'Electrons aren’t in the nucleus and hardly add any mass. The mass number counts protons and neutrons.'
					}
				]
			},
			scene: carbon14(false).scene,
			live: ({ revealed }) => carbon14(revealed === true)
		},
		{
			short: 'Isotopes',
			chapter: 'insight',
			title: 'Same element, different neutrons',
			body: [
				'Atoms of the same element with different numbers of neutrons are called <b>isotopes</b>. They have the same atomic number but different mass numbers.',
				'The word means “same place”: all three carbons share carbon’s one box in the periodic table. Almost all carbon is carbon-12, about 1 atom in 90 is carbon-13, and carbon-14 is very rare.'
			],
			callout: {
				kind: 'warn',
				text: 'A heavier isotope does not have more protons. Change the protons and you change the element: 7 protons is nitrogen, not carbon.'
			},
			changes: ['~ the nuclei move into a row', '+ carbon-13', '+ symbols and how common each is'],
			metrics: { Z: 6, n: '6, 7, 8', A: '12, 13, 14', el: 'carbon' },
			scene: {
				entities: {
					...nucleusOf('c12_', 150, 170, 6, 6),
					...nucleusOf('c13_', 400, 170, 6, 7),
					...nucleusOf('c14_', 650, 170, 6, 8),
					s0: text(150, 270, '$\\ce{^{12}_{6}C}$', { size: 36 }),
					s1: text(400, 270, '$\\ce{^{13}_{6}C}$', { size: 36 }),
					s2: text(650, 270, '$\\ce{^{14}_{6}C}$', { size: 36 }),
					p0: text(150, 335, '98.9%', { size: 20 }),
					p1: text(400, 335, '1.1%', { size: 20 }),
					p2: text(650, 335, '1 in a trillion', { size: 20 })
				}
			}
		},
		{
			short: 'Isotope families',
			chapter: 'explore',
			title: 'Three families of isotopes',
			body: [
				'Switch between three elements and compare their isotopes. In each family the protons and the electrons stay the same. Only the neutrons, and so the mass, change.',
				'Hydrogen-2 is also called deuterium. Water made with it, $\\ce{D2O}$, is called <b>heavy water</b>: about 11% heavier than ordinary water, yet still water.'
			],
			callout: {
				kind: 'tip',
				text: 'Neutrons $= A - Z$ works for every isotope: chlorine-37 has $37 - 17 = 20$.'
			},
			changes: ['~ the nuclei become whole atoms', '+ toggle: hydrogen, carbon, chlorine'],
			metrics: family('c').metrics,
			interact: {
				kind: 'toggle',
				key: 'fam',
				label: 'Element',
				value: 'c',
				options: [
					{ value: 'h', label: 'hydrogen' },
					{ value: 'c', label: 'carbon' },
					{ value: 'cl', label: 'chlorine' }
				]
			},
			scene: family('c').scene,
			live: (v) => family(String(v.fam))
		},
		{
			short: 'Same chemistry',
			chapter: 'derive',
			title: 'Why isotopes react in the same way',
			body: [
				'When atoms react, it is their <b>electrons</b> that do the work: they are on the outside, where atoms meet. The nucleus stays hidden in the middle.',
				'Isotopes have the same protons, so they have the same electrons. That means <b>isotopes react in the same way</b>. Chlorine-35 and chlorine-37 both make the same salt, sodium chloride. They differ only in mass.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why heavy water still looks like water and takes part in the same reactions. Its extra mass only nudges a few things: it freezes at 3.8 °C instead of 0 °C.'
			},
			changes: [
				'− carbon atoms',
				'+ two chlorine isotopes',
				'+ what is the same, what is different'
			],
			metrics: { Z: 17, n: '18, 20', A: '35, 37', el: 'chlorine' },
			scene: {
				entities: {
					a0: atom(150, 150, [2, 8, 7], { ...A, nucleus: '17p\n18n', label: 'chlorine-35' }),
					a1: atom(650, 150, [2, 8, 7], { ...A, nucleus: '17p\n20n', label: 'chlorine-37' }),
					same: text(400, 150, 'the same 2, 8, 7 electrons', { size: 18 }),
					cmp: panel(
						170,
						290,
						460,
						[
							'protons: 17 and 17 → same element',
							'electrons: 17 and 17 → same reactions',
							'neutrons: 18 and 20 → different mass'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Carbon dating',
			chapter: 'insight',
			title: 'How carbon-14 dates the charcoal',
			body: [
				'Carbon-14 is <b>unstable</b>: one by one, its atoms change. A neutron turns into a proton, so the atom becomes nitrogen-14. Carbon-12 and carbon-13 never change.',
				'A living tree keeps taking in carbon, so its share of carbon-14 stays the same. When it dies, no new carbon comes in, and <b>every 5,730 years half of its carbon-14 is gone</b>. Measuring how much is left tells the charcoal’s age.'
			],
			callout: {
				kind: 'tip',
				text: 'The carbon-14 in living things, you included, is natural and far too little to harm you.'
			},
			changes: ['− chlorine atoms', '+ carbon-14 left over time', '+ how dating works'],
			metrics: { Z: 6, n: 8, A: 14, el: 'carbon' },
			scene: {
				entities: {
					ch: chart(90, 100, 380, 240, ['0', '5,730', '11,460', '17,190'], [[100, 50, 25, 12.5]], {
						max: 125,
						ticks: 25,
						values: true,
						tones: ['teal'],
						yLabel: 'carbon-14 left (%)'
					}),
					chX: text(280, 395, 'years since the tree died', { size: 16 }),
					how: panel(
						505,
						110,
						270,
						[
							'alive: takes in carbon-14',
							'dies: no new carbon',
							'every 5,730 years:',
							'half the carbon-14 is gone'
						],
						{ size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Uranium’s two isotopes',
			body: [
				'Uranium has two common isotopes, uranium-238 and uranium-235. Only uranium-235 is useful as fuel in nuclear power stations. Uranium’s atomic number is 92. How many neutrons does a uranium-235 atom have?'
			],
			revealBody: [
				'<b>143 neutrons</b>: $235 - 92 = 143$. Uranium-238 has 3 more, 146. Both have 92 protons and 92 electrons.'
			],
			callout: {
				kind: 'tip',
				text: 'Isotopes of one element always have the same bottom number and different top numbers.'
			},
			changes: ['− the chart', '+ uranium-235', '~ (after you answer) its neutrons appear'],
			metrics: uranium(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Uranium-235 has … neutrons.',
				answer: 143,
				tolerance: 0,
				hints: [
					{
						values: [235],
						text: '235 is the mass number, protons and neutrons together. Subtract the protons.'
					},
					{ values: [92], text: '92 is the atomic number, the protons.' },
					{ values: [327], text: 'That adds the numbers. Subtract instead: 235 − 92.' }
				],
				otherHint: 'Neutrons = mass number − atomic number.'
			},
			scene: uranium(false).scene,
			live: ({ revealed }) => uranium(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Isotopes</b> are atoms of the same element with different numbers of neutrons.</li><li>They have the same atomic number but different mass numbers: $\\ce{^{12}_{6}C}$, $\\ce{^{13}_{6}C}$, $\\ce{^{14}_{6}C}$.</li><li>Neutrons $= A - Z$ for every isotope.</li><li>Isotopes have the same electrons, so they <b>react in the same way</b>; only their mass differs.</li><li>Unstable carbon-14 halves every 5,730 years, which lets scientists date old charcoal, wood and bone.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: chlorine is a mix of chlorine-35 and chlorine-37. Average them, and you get the 35.5 in the periodic table.'
			},
			changes: ['− uranium', '+ chlorine’s two isotopes', '+ rules'],
			metrics: { Z: 17, n: '18, 20', A: '35, 37', el: 'chlorine' },
			scene: {
				entities: {
					cl35: text(200, 150, '$\\ce{^{35}_{17}Cl}$', { size: 56 }),
					cl37: text(200, 280, '$\\ce{^{37}_{17}Cl}$', { size: 56 }),
					cap: text(200, 380, 'isotopes of chlorine', { size: 18 }),
					rules: panel(
						380,
						80,
						395,
						[
							'Isotopes: same protons,',
							'… different neutrons',
							'Same electrons → same reactions',
							'Different mass numbers',
							'Carbon-14 dates old things'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Chlorine-35 and chlorine-37 are isotopes. They have different numbers of…',
			choices: [
				{ text: 'protons' },
				{ text: 'electrons' },
				{ text: 'neutrons', correct: true },
				{ text: 'reactions they can take part in' }
			],
			explain:
				'Isotopes have the same protons and electrons, so they react the same way. Only the neutrons, and so the mass, differ.'
		},
		{
			kind: 'number',
			question:
				'Tritium is hydrogen-3, $\\ce{^{3}_{1}H}$. How many neutrons does a tritium atom have?',
			answer: 2,
			unit: 'neutrons',
			explain: 'Neutrons $= A - Z = 3 - 1 = 2$.'
		}
	]
};

export default lesson;
