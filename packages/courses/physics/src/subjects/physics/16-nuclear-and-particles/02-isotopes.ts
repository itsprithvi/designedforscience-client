import type { Entity } from '@dfs/engine';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-nuclear-and-particles/02-isotopes.md
 * No physics kit yet: a nucleus is a cluster of `counter`s (protons red with
 * "+", neutrons blue) packed on a hexagonal pattern and centred; an atom adds
 * a dashed `circle` with one electron per proton.
 *
 * Numbers: proton 1.673e-27 kg, neutron 1.675e-27 kg, electron 9.11e-31 kg
 * (1836 times lighter); two protons 2 fm apart push with 9.0e9·(1.6e-19)²/(2e-15)²
 * = 57.6 N; D₂O 20 nucleons against H₂O 18: 1.11; chlorine (3·35 + 37)/4 = 35.5.
 */

type Entities = Record<string, Entity>;

const ELEMENTS: [string, string][] = [
	['H', 'hydrogen'],
	['He', 'helium'],
	['Li', 'lithium'],
	['Be', 'beryllium'],
	['B', 'boron'],
	['C', 'carbon'],
	['N', 'nitrogen'],
	['O', 'oxygen']
];

/** Hexagonal lattice points (unit spacing), nearest the centre first. */
const SLOTS: [number, number][] = (() => {
	const pts: [number, number, number, number][] = [];
	for (let i = -4; i <= 4; i++)
		for (let j = -4; j <= 4; j++) {
			const x = i + j / 2;
			const y = (j * Math.sqrt(3)) / 2;
			const d = Math.round(Math.hypot(x, y) * 1000);
			const a = (Math.atan2(y, x) + 2 * Math.PI) % (2 * Math.PI);
			pts.push([x, y, d, a]);
		}
	pts.sort((p, q) => p[2] - q[2] || p[3] - q[3]);
	return pts.slice(0, 24).map(([x, y]) => [x, y]);
})();

type Tone = 'error' | 'blue' | 'unknown';

/**
 * A nucleus of z protons and n neutrons centred on (cx, cy): counters of radius r,
 * ids `${id}0…`. Protons are spread evenly through the cluster.
 */
function nucleus(
	id: string,
	cx: number,
	cy: number,
	z: number,
	n: number,
	r = 11.5,
	unknown = false
): Entities {
	const total = z + n;
	const pts = SLOTS.slice(0, total);
	const mx = pts.reduce((s, p) => s + p[0], 0) / total;
	const my = pts.reduce((s, p) => s + p[1], 0) / total;
	const gap = 2 * r + 1;
	const out: Entities = {};
	pts.forEach(([x, y], i) => {
		const proton = Math.floor(((i + 1) * z) / total) > Math.floor((i * z) / total);
		const tone: Tone = unknown ? 'unknown' : proton ? 'error' : 'blue';
		out[`${id}${i}`] = counter(cx + (x - mx) * gap, cy + (y - my) * gap, {
			r,
			tone,
			...(proton && !unknown ? { text: '+' } : {})
		});
	});
	return out;
}

/** z electrons evenly spaced on a dashed circle round (cx, cy), the first at angle a0 (degrees). */
function shell(id: string, cx: number, cy: number, R: number, z: number, a0 = -90): Entities {
	const out: Entities = { [`${id}Ring`]: circle(cx, cy, R, { tone: 'muted', dashed: true }) };
	for (let i = 0; i < z; i++) {
		const a = ((a0 + (i * 360) / z) * Math.PI) / 180;
		out[`${id}E${i}`] = counter(cx + R * Math.cos(a), cy + R * Math.sin(a), { r: 7, tone: 'ink' });
	}
	return out;
}

// ── Step 1: two glasses ────────────────────────────────────────────────────
function glass(id: string, x0: number, iceY: number, name: string): Entities {
	const x1 = x0 + 160;
	return {
		[`${id}L`]: segment(x0, 160, x0, 380, { width: 3 }),
		[`${id}B`]: segment(x0, 380, x1, 380, { width: 3 }),
		[`${id}R`]: segment(x1, 380, x1, 160, { width: 3 }),
		[`${id}W`]: rect(x0 + 2, 190, 156, 188, { tone: 'teal', fill: 0.25 }),
		[`${id}Ice`]: rect(x0 + 55, iceY, 50, 50, { tone: 'blue', fill: 0.45 }),
		[`${id}N`]: text(x0 + 80, 408, name, { size: 16 })
	};
}

// ── Step 3: build an atom ──────────────────────────────────────────────────
function buildScene(z: number, n: number) {
	const [sym, name] = ELEMENTS[z - 1]!;
	return {
		scene: {
			entities: {
				...shell('sh', 220, 225, 170, z),
				...nucleus('nu', 220, 225, z, n),
				sym: text(610, 105, sym, { size: 64, tone: 'error' }),
				name: text(610, 175, name, { size: 22 }),
				info: panel(
					450,
					235,
					320,
					[
						`protons: ${z} (decides the element)`,
						`neutrons: ${n}`,
						`electrons: ${z}`,
						`nucleons: ${z + n}`
					],
					{ size: 17, highlight: 0 }
				)
			}
		},
		metrics: { Z: z, N: n, A: '?', el: name }
	};
}

// ── Step 4: carbon-12 and carbon-14 ────────────────────────────────────────
function carbonScene(revealed: boolean): Entities {
	return {
		...nucleus('c12', 200, 185, 6, 6),
		c12L: text(200, 280, 'carbon-12', { size: 20 }),
		c12M: text(200, 308, '6 protons, 6 neutrons', { size: 16, tone: 'muted' }),
		...nucleus('c14', 560, 185, 6, 8, 11.5, !revealed),
		c14L: text(560, 280, 'carbon-14', { size: 20 }),
		c14M: text(560, 308, revealed ? '6 protons, 8 neutrons' : '? protons, ? neutrons', {
			size: 16,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 6: hydrogen's isotopes ────────────────────────────────────────────
const HYDROGENS: [number, number, string, string][] = [
	[130, 0, 'hydrogen-1', '$^{1}_{1}\\text{H}$'],
	[330, 1, 'deuterium', '$^{2}_{1}\\text{H}$'],
	[530, 2, 'tritium', '$^{3}_{1}\\text{H}$']
];

function hydrogenScene(): Entities {
	const out: Entities = {};
	HYDROGENS.forEach(([x, n, name, sym], i) => {
		Object.assign(out, shell(`h${i}`, x, 135, 70, 1, -45), nucleus(`h${i}n`, x, 135, 1, n));
		out[`h${i}L`] = text(x, 238, name, { size: 18 });
		out[`h${i}S`] = text(x, 268, sym, { size: 20, tone: 'muted' });
	});
	out.same1 = text(700, 120, 'same', { size: 16, tone: 'muted' });
	out.same2 = text(700, 145, '1 electron', { size: 16, tone: 'muted' });
	out.work = panel(
		120,
		298,
		560,
		[
			'H₂O: 1 + 1 + 16 = 18 nucleons',
			'D₂O: 2 + 2 + 16 = 20 nucleons',
			'$20 \\div 18 = 1.11$: about 11% heavier'
		],
		{ size: 17, highlight: 2 }
	);
	return out;
}

// ── Step 7: chlorine's average ─────────────────────────────────────────────
function chlorineScene(revealed: boolean): Entities {
	const out: Entities = {};
	[35, 35, 35, 37].forEach((a, i) => {
		out[`cl${i}`] = counter(90 + i * 100, 140, {
			r: 34,
			tone: a === 35 ? 'blue' : 'accent',
			text: String(a)
		});
	});
	out.clL1 = text(190, 205, '3 of chlorine-35', { size: 16 });
	out.clL2 = text(390, 205, '1 of chlorine-37', { size: 16 });
	out.box = rect(60, 260, 120, 120, { tone: 'muted', fill: 0.1 });
	out.boxZ = text(72, 278, '17', { size: 15, anchor: 'start' });
	out.boxS = text(120, 322, 'Cl', { size: 40, bold: true });
	out.boxM = text(120, 362, '35.5', { size: 17 });
	out.boxL1 = text(200, 305, 'chlorine in the', { size: 16, anchor: 'start', tone: 'muted' });
	out.boxL2 = text(200, 330, 'periodic table', { size: 16, anchor: 'start', tone: 'muted' });
	out.work = panel(
		470,
		90,
		300,
		['$(35 + 35 + 35 + 37) \\div 4$', revealed ? '$= 142 \\div 4 = 35.5$' : '$= \\ ?$'],
		{ title: 'Average', size: 18, ...(revealed ? { highlight: 1 } : {}) }
	);
	return out;
}

const RECAP_RULES = [
	'Nucleus = protons + neutrons',
	'$Z$ = protons: decides the element',
	'$A = Z + N$, written $^{A}_{Z}\\text{X}$',
	'Isotopes: same $Z$, different $N$',
	'Same electrons, so same chemistry'
];

const lesson: LessonInput = {
	id: 'isotopes',
	title: 'Protons, neutrons and isotopes',
	summary:
		'An ice cube made of water sinks in water. The reason is hidden in the nucleus, where two atoms of the same element can carry different numbers of neutrons.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['the-nucleus'],
	metrics: [
		{ key: 'Z', label: 'Protons' },
		{ key: 'N', label: 'Neutrons' },
		{ key: 'A', label: 'Mass number' },
		{ key: 'el', label: 'Element' }
	],
	goals: [
		{
			text: 'Describe the nucleus as protons and neutrons, with their charges and masses',
			step: 2
		},
		{
			text: 'See that the number of protons decides the element, and neutrons only change the mass',
			step: 3
		},
		{
			text: 'Explain what isotopes are, and write a nucleus as $^{A}_{Z}\\text{X}$ with $A = Z + N$',
			step: 5
		},
		{
			text: 'Explain why isotopes behave alike in chemistry but differ in mass, as in heavy water',
			step: 6
		},
		{ text: 'Find the average mass number of a mix of isotopes', step: 7 }
	],
	steps: [
		{
			short: 'Ice that sinks',
			chapter: 'problem',
			title: 'Why does this ice cube sink?',
			body: [
				'Drop two ice cubes into two glasses of water. They look the same, and both are frozen water, H₂O. One floats, as ice always does. The other <b>sinks</b> to the bottom.',
				'The sinking cube is made of <b>heavy water</b>, which India makes for its nuclear power stations. A litre of it has a mass of about 1.11 kg instead of 1.00 kg. <b>How can water be heavier?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Ice floats because it is less dense than water: 0.92 g/cm³ against 1.00 g/cm³. Heavy-water ice is about 1.02 g/cm³.'
			},
			changes: ['+ two glasses of water', '+ two ice cubes'],
			metrics: { Z: '?', N: '?', A: '?', el: '?' },
			scene: {
				entities: {
					...glass('g1', 80, 184, 'ordinary ice'),
					...glass('g2', 300, 328, 'heavy-water ice'),
					q1: text(630, 140, 'Both are frozen H₂O.', { size: 20 }),
					q2: text(630, 180, 'One floats. One sinks.', { size: 20 }),
					q: text(630, 270, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Inside the nucleus',
			chapter: 'explore',
			title: 'Protons and neutrons',
			body: [
				'Rutherford’s nucleus turned out to be built from two kinds of particle. <b>Protons</b> carry a positive charge, $+e$. <b>Neutrons</b> have almost the same mass but no charge at all. Together they are called <b>nucleons</b>.',
				'The alpha from the gold-foil experiment is a tiny nucleus too: <b>2 protons and 2 neutrons</b>, so its charge is $+2e$. An electron is 1836 times lighter than a proton, so the nucleus holds almost all the mass.'
			],
			callout: {
				kind: 'insight',
				text: 'Two protons $2 \\times 10^{-15}$ m apart in a nucleus push each other away with about 58 N, the weight of a 6 kg bag. A stronger pull, the <b>strong nuclear force</b>, holds nucleons together, but only when they almost touch.'
			},
			changes: ['− glasses', '+ a helium nucleus, magnified', '+ table of particles'],
			metrics: { Z: 2, N: 2, A: '?', el: 'helium' },
			scene: {
				entities: {
					...nucleus('he', 180, 190, 2, 2, 22),
					heL1: text(180, 290, 'a helium nucleus', { size: 18 }),
					heL2: text(180, 318, '= an alpha particle', { size: 16, tone: 'muted' }),
					parts: table(
						360,
						130,
						[
							['Particle', 'Charge', 'Mass (kg)'],
							['proton', '$+e$', '$1.673 \\times 10^{-27}$'],
							['neutron', '0', '$1.675 \\times 10^{-27}$'],
							['electron', '$-e$', '$9.11 \\times 10^{-31}$']
						],
						{ colW: [120, 90, 190], rowH: 44, header: true, size: 16 }
					)
				}
			}
		},
		{
			short: 'Build a nucleus',
			chapter: 'explore',
			title: 'Build a nucleus',
			body: [
				'Drag the sliders to build a nucleus. Every proton you add <b>changes the element</b>: 1 proton is hydrogen, 2 is helium, 6 is carbon, 8 is oxygen. A neutral atom has one electron for each proton, so the electrons change too.',
				'Now change only the neutrons. The atom gets heavier, but it stays the same element. (Not every mix holds together for long. The next lesson shows what happens to the others.)'
			],
			callout: {
				kind: 'tip',
				text: 'The periodic table is in order of proton number: hydrogen 1, helium 2, lithium 3, and so on up to oxygen 8 and beyond.'
			},
			changes: ['− table', '+ an atom you build', '+ proton and neutron sliders'],
			metrics: buildScene(6, 6).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'z', label: 'Protons', min: 1, max: 8, step: 1, value: 6 },
					{ key: 'n', label: 'Neutrons', min: 0, max: 10, step: 1, value: 6 }
				]
			},
			scene: buildScene(6, 6).scene,
			live: (v) => buildScene(Number(v.z), Number(v.n))
		},
		{
			short: 'Two kinds of carbon',
			chapter: 'predict',
			title: 'What is different about carbon-14?',
			body: [
				'Most carbon atoms are <b>carbon-12</b>: 6 protons and 6 neutrons, 12 nucleons in all. Living things also contain a tiny amount of <b>carbon-14</b>, about 1 atom in a trillion. Its nucleus has 14 nucleons. What is it made of?'
			],
			revealBody: [
				'<b>6 protons and 8 neutrons.</b> It must have 6 protons, or it would not be carbon. So the two extra nucleons are neutrons.',
				'Atoms of the same element with different numbers of neutrons are called <b>isotopes</b>. The word means “same place”: they share one box of the periodic table.'
			],
			callout: {
				kind: 'concept',
				text: 'Carbon has a third isotope, carbon-13, with 6 protons and 7 neutrons: about 1 carbon atom in 90.'
			},
			changes: [
				'− the atom and sliders',
				'+ carbon-12 and carbon-14 nuclei',
				'~ (after you answer) carbon-14’s nucleons colour in'
			],
			metrics: { Z: 6, N: '?', A: 14, el: 'carbon' },
			predict: {
				question: 'A carbon-14 nucleus has…',
				choices: [
					{
						text: '8 protons and 6 neutrons',
						hint: '8 protons would make it oxygen, whatever the neutrons. The proton count is what makes it carbon.'
					},
					{
						text: '7 protons and 7 neutrons',
						hint: '7 protons is nitrogen. Every carbon atom has 6.'
					},
					{ text: '6 protons and 8 neutrons', correct: true },
					{
						text: '6 protons, 6 neutrons and 2 extra electrons',
						hint: 'Electrons aren’t in the nucleus, and each is 1836 times lighter than a nucleon. The 14 counts nucleons only.'
					}
				]
			},
			scene: { entities: carbonScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: carbonScene(true) },
							metrics: { Z: 6, N: 8, A: 14, el: 'carbon' }
						}
					: {}
		},
		{
			short: 'Z and A',
			chapter: 'derive',
			title: 'Atomic number, mass number and the notation',
			body: [
				'The number of protons is the <b>atomic number</b>, $Z$. It decides the element. The number of protons and neutrons together is the <b>mass number</b>, $A$. So the number of neutrons is $N = A - Z$.',
				'Physicists write a nucleus as $^{A}_{Z}\\text{X}$, where X is the element’s symbol: carbon-14 is $^{14}_{6}\\text{C}$. <b>Isotopes have the same $Z$ but a different $A$</b>. Uranium-235 and uranium-238 both have 92 protons; one has 143 neutrons, the other 146.'
			],
			callout: {
				kind: 'warn',
				text: 'Adding a neutron never makes a new element. Only the number of protons decides the element: every atom with 6 protons is carbon, whatever its neutrons.'
			},
			changes: ['− the two nuclei', '+ the notation, labelled', '+ isotopes panel'],
			metrics: { Z: 6, N: 8, A: 14, el: 'carbon' },
			scene: {
				entities: {
					big: text(220, 225, '$^{14}_{6}\\text{C}$', { size: 80 }),
					aL1: text(200, 70, 'mass number $A$', { size: 18, tone: 'accent' }),
					aL2: text(200, 96, '= protons + neutrons', { size: 16, tone: 'muted' }),
					aArrow: segment(185, 110, 185, 160, { tone: 'accent', width: 2.5, arrow: 'end' }),
					zArrow: segment(185, 335, 185, 285, { tone: 'error', width: 2.5, arrow: 'end' }),
					zL1: text(200, 360, 'atomic number $Z$', { size: 18, tone: 'error' }),
					zL2: text(200, 386, '= protons', { size: 16, tone: 'muted' }),
					work: panel(
						420,
						70,
						350,
						[
							'$N = A - Z$',
							'$^{12}_{6}\\text{C}$: 6 protons, 6 neutrons',
							'$^{14}_{6}\\text{C}$: 6 protons, 8 neutrons',
							'$^{235}_{92}\\text{U}$: 92 protons, 143 neutrons',
							'$^{238}_{92}\\text{U}$: 92 protons, 146 neutrons'
						],
						{ title: 'Isotopes: same $Z$, different $A$', size: 17, highlight: 0 }
					)
				}
			}
		},
		{
			short: 'Heavy water',
			chapter: 'insight',
			title: 'Heavy water explained',
			body: [
				'Hydrogen has three isotopes. Almost all hydrogen is a single proton. About 1 hydrogen atom in 6,400 is <b>deuterium</b>, with a proton and a neutron. <b>Tritium</b>, with two neutrons, is very rare.',
				'Heavy water is water made with deuterium, written D₂O. Each molecule has 20 nucleons instead of 18, so it is about <b>11% heavier</b>, and so is its ice. Ice 11% denser than 0.92 g/cm³ is about 1.02 g/cm³, denser than water: it sinks.'
			],
			callout: {
				kind: 'insight',
				text: 'Chemistry, like burning or rusting, is done by the electrons. Isotopes have the same number of protons, so the same electrons, and react in the same way. Heavy water is still water.'
			},
			changes: ['− notation and panel', '+ hydrogen’s three isotopes', '+ heavy-water working'],
			metrics: { Z: 1, N: 1, A: 2, el: 'hydrogen' },
			scene: { entities: hydrogenScene() }
		},
		{
			short: 'Why 35.5?',
			chapter: 'technique',
			title: 'Why chlorine’s mass is 35.5',
			body: [
				'The periodic table gives chlorine’s relative atomic mass as 35.5, not a whole number. Natural chlorine is a mix of two isotopes: about 3 atoms in 4 are chlorine-35, and 1 in 4 is chlorine-37.',
				'What is the average mass number of the mix?'
			],
			revealBody: [
				'<b>35.5.</b> Take 4 atoms: $(35 + 35 + 35 + 37) \\div 4 = 142 \\div 4 = 35.5$. The average sits nearer 35 because chlorine-35 is three times as common. That is why so many atomic masses are not whole numbers.'
			],
			callout: {
				kind: 'tip',
				text: 'With the measured shares (75.76% and 24.24%) and the exact masses of the two isotopes, the average is 35.45, the value in detailed tables.'
			},
			changes: [
				'− hydrogen atoms and panel',
				'+ four chlorine atoms',
				'+ average working',
				'~ (after you answer) the average fills in'
			],
			metrics: { Z: 17, N: '18 or 20', A: '35 or 37', el: 'chlorine' },
			interact: {
				kind: 'input',
				prompt: 'Average mass number: …',
				answer: 35.5,
				tolerance: 0.05,
				hints: [
					{
						values: [36],
						text: 'That’s halfway between 35 and 37. But chlorine-35 is three times as common, so the average is nearer 35.'
					},
					{
						values: [72],
						text: 'You added 35 and 37. Add all four atoms, then divide by 4.'
					}
				],
				otherHint: 'Add the mass numbers of the 4 atoms, then divide by 4.'
			},
			scene: { entities: chlorineScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: chlorineScene(true) } } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A nucleus is built from <b>protons</b> (charge $+e$) and <b>neutrons</b> (no charge), with almost the same mass. Electrons are 1836 times lighter.</li><li>The number of protons, the <b>atomic number $Z$</b>, decides the element.</li><li>The <b>mass number</b> is $A = Z + N$; a nucleus is written $^{A}_{Z}\\text{X}$.</li><li><b>Isotopes</b> have the same $Z$ but different numbers of neutrons: carbon-12 and carbon-14, hydrogen and deuterium.</li><li>Isotopes have the same electrons, so the same chemistry; only mass-dependent things differ, like heavy-water ice sinking.</li><li>An element’s atomic mass is the average over its isotopes: chlorine is 35.5.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: some nuclei don’t hold together. They shoot out alpha, beta or gamma radiation.'
			},
			changes: ['− chlorine', '+ carbon-12 and carbon-14', '+ recap card'],
			metrics: { Z: 6, N: 8, A: 14, el: 'carbon' },
			scene: {
				entities: {
					...nucleus('c12', 110, 190, 6, 6),
					c12L: text(110, 285, '$^{12}_{6}\\text{C}$', { size: 26 }),
					...nucleus('c14', 290, 190, 6, 8),
					c14L: text(290, 285, '$^{14}_{6}\\text{C}$', { size: 26 }),
					iso: text(200, 340, 'isotopes of carbon', { size: 16, tone: 'muted' }),
					rules: panel(410, 60, 365, RECAP_RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Uranium-235 has atomic number $Z = 92$. How many neutrons are in its nucleus?',
			answer: 143,
			unit: 'neutrons',
			explain: '$N = A - Z = 235 - 92 = 143$.'
		},
		{
			kind: 'choice',
			question: 'Carbon-12 and carbon-14 are isotopes. They have…',
			choices: [
				{ text: 'the same number of neutrons but different numbers of protons' },
				{ text: 'the same number of protons but different numbers of neutrons', correct: true },
				{ text: 'the same mass number but different chemistry' },
				{ text: 'different numbers of electrons' }
			],
			explain:
				'The proton number decides the element, so isotopes share it; only the neutron number, and so the mass, differs.'
		},
		{
			kind: 'number',
			question:
				'Copper is a mix of copper-63 and copper-65, with an average mass number of 63.5. What percentage is copper-63?',
			answer: 75,
			unit: '%',
			explain:
				'If a fraction $x$ is copper-63: $63x + 65(1 - x) = 63.5$, so $2x = 1.5$ and $x = 0.75$.'
		}
	]
};

export default lesson;
