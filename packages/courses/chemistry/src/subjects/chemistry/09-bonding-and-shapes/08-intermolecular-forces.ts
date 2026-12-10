import type { Entity } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import {
	chart,
	circle,
	counter,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-bonding-and-shapes/08-intermolecular-forces.md
 * An atom's electron cloud is a filled `circle` with a small nucleus
 * `counter`; a lopsided (instantaneous dipole) cloud is the same circle
 * moved off the nucleus. Molecules use `molecule` (space, ball, skeletal).
 *
 * Boiling points (data book, whole degrees; halogens as in "Halogens"):
 * F₂ −188, Cl₂ −34, Br₂ 59, I₂ 184, HCl −85, pentane 36, 2,2-dimethylpropane 10 °C.
 * Electrons per molecule: F₂ 18, Cl₂ 34, Br₂ 70, I₂ 106, HCl 18, C₅H₁₂ 42.
 * Mr: F₂ 38.0, HCl 36.5. HCl − F₂: −85 − (−188) = 103 °C.
 * Electronegativity H 2.1, Cl 3.0: difference 0.9. Cl–Cl bond enthalpy 242
 * kJ/mol (as in "Bond enthalpy"); enthalpy of vaporisation of Cl₂ 20.4 kJ/mol
 * ("about 20"): 242 / 20.4 = 11.9, "about 12 times".
 */

type Entities = Record<string, Entity>;

const HALO = [
	{ el: 'F', f: '$\\ce{F2}$', e: 18, bp: -188 },
	{ el: 'Cl', f: '$\\ce{Cl2}$', e: 34, bp: -34 },
	{ el: 'Br', f: '$\\ce{Br2}$', e: 70, bp: 59 },
	{ el: 'I', f: '$\\ce{I2}$', e: 106, bp: 184 }
];
const deg = (t: number) => `${t < 0 ? '−' : ''}${Math.abs(t)} °C`;

const haloChart = (hi?: number) =>
	chart(
		70,
		90,
		360,
		250,
		HALO.map((h) => h.f),
		[HALO.map((h) => h.bp)],
		{
			min: -200,
			max: 200,
			ticks: 100,
			marks: HALO.map((h) => (h.bp < 0 ? `−${-h.bp}` : `${h.bp}`)),
			yLabel: 'boiling point, °C',
			catTones: ['accent', 'accent', 'accent', 'accent'],
			...(hi === undefined ? {} : { highlight: [hi] })
		}
	);

// ── Step 2: a flicker of charge ────────────────────────────────────────────
function cloud(id: string, nx: number, y: number, shift: number): Entities {
	return {
		[`${id}c`]: circle(nx + shift, y, 45, { tone: 'blue', filled: true }),
		[`${id}n`]: counter(nx, y, { r: 7, tone: 'error' })
	};
}

function flickerScene(): Entities {
	return {
		...cloud('a1', 150, 120, 0),
		...cloud('a2', 280, 120, 0),
		r1: text(215, 195, 'on average: even, no charge', { size: 16 }),
		...cloud('b1', 150, 300, -20),
		...cloud('b2', 280, 300, -20),
		d1: text(105, 238, 'δ−', { size: 18, tone: 'blue' }),
		d2: text(185, 238, 'δ+', { size: 18, tone: 'error' }),
		d3: text(245, 238, 'δ−', { size: 18, tone: 'blue' }),
		d4: text(315, 238, 'δ+', { size: 18, tone: 'error' }),
		r2: text(215, 375, 'an instant: lopsided,', { size: 16, tone: 'result' }),
		r3: text(215, 400, 'and the neighbour follows', { size: 16, tone: 'result' }),
		info: panel(
			440,
			100,
			335,
			[
				'electrons move all the time',
				'an instant: δ− here, δ+ there',
				'that pushes the next cloud',
				'δ+ next to δ−: they attract',
				'London (dispersion) forces'
			],
			{ title: 'A flicker of charge', size: 17, highlight: 4 }
		)
	};
}

// ── Step 3: halogens ───────────────────────────────────────────────────────
function haloScene(i: number) {
	const h = HALO[Math.max(0, Math.min(3, Math.round(i)))]!;
	const R = 22 * ({ F: 0.88, Cl: 1.2, Br: 1.32, I: 1.48 } as Record<string, number>)[h.el]! * 1.75;
	const d = 1.1 * R;
	const pair = (x: number) =>
		molecule(
			x,
			220,
			{ els: [h.el, h.el], xy: [-d / 2, 0, d / 2, 0], bonds: [0, 1, 1] },
			{
				mode: 'space',
				r: 22
			}
		);
	return {
		scene: {
			entities: {
				m1: pair(170),
				m2: pair(390),
				mL: text(280, 330, `two ${h.f} molecules`, { size: 17 }),
				mL2: text(280, 365, 'more electrons: a bigger, softer cloud', { size: 16, tone: 'muted' }),
				info: panel(
					520,
					110,
					255,
					[
						`${h.f}: ${h.e} electrons`,
						'bigger wobble',
						'stronger London forces',
						`boils at ${deg(h.bp)}`
					],
					{ title: 'Halogens', size: 17, highlight: 3 }
				)
			}
		},
		metrics: { e: h.e, pol: 'non-polar', f: 'London', bp: deg(h.bp) }
	};
}

// ── Step 4: F₂ or HCl ──────────────────────────────────────────────────────
function pairScene(revealed: boolean) {
	return {
		scene: {
			entities: {
				f2: molecule(
					225,
					160,
					{ els: ['F', 'F'], xy: [-24, 0, 24, 0], bonds: [0, 1, 1] },
					{ mode: 'ball' }
				),
				hcl: molecule(
					345,
					160,
					{ els: ['H', 'Cl'], xy: [-26, 0, 26, 0], bonds: [0, 1, 1] },
					{
						mode: 'ball',
						charges: ['δ+', 'δ−'],
						chargeAngles: [90, 90]
					}
				),
				tab: table(
					40,
					215,
					[
						['', '$\\ce{F2}$', '$\\ce{HCl}$'],
						['electrons', '18', '18'],
						['$M_r$', '38.0', '36.5'],
						['polar?', 'no', 'yes (0.9)'],
						['boils at', revealed ? '−188 °C' : '?', revealed ? '−85 °C' : '?']
					],
					{ colW: [130, 110, 130], rowH: 40, header: true, size: 17, highlightRow: 4 }
				),
				info: panel(
					450,
					110,
					325,
					revealed
						? [
								'same electrons: same London',
								'HCl also has a dipole',
								'London + dipole–dipole',
								'HCl boils 103 °C higher'
							]
						: ['same electrons: same London', 'HCl also has a dipole', 'which boils higher: ?'],
					{ title: 'Same size, one polar', size: 17, highlight: revealed ? 3 : 2 }
				)
			}
		},
		metrics: {
			e: 18,
			pol: 'HCl polar',
			f: revealed ? 'London + dipole–dipole' : '?',
			bp: revealed ? '−85 °C' : '?'
		}
	};
}

// ── Step 5: dipoles line up ────────────────────────────────────────────────
function dipoleScene(): Entities {
	const out: Entities = {};
	const xs = [100, 240, 380];
	[165, 285].forEach((y, row) => {
		xs.forEach((x0, k) => {
			const x = x0 + (row ? 40 : 0);
			out[`h${row}${k}`] = molecule(
				x,
				y,
				{ els: ['H', 'Cl'], xy: [-26, 0, 26, 0], bonds: [0, 1, 1] },
				{
					mode: 'ball',
					charges: ['δ+', 'δ−'],
					chargeAngles: [90, 90]
				}
			);
			if (k < 2)
				out[`l${row}${k}`] = segment(x + 52, y, x + 140 - 40, y, {
					tone: 'accent',
					width: 3,
					dashed: true
				});
		});
	});
	out.dL = text(260, 370, 'δ− Cl next to δ+ H: they attract', { size: 16, tone: 'result' });
	out.dL2 = text(260, 400, 'dashed: forces between molecules', { size: 15, tone: 'accent' });
	out.info = panel(
		490,
		100,
		285,
		[
			'HCl: a permanent dipole',
			'H 2.1, Cl 3.0: diff. 0.9',
			'δ+ end attracts δ− end',
			'London + dipole–dipole',
			'boils at −85 °C'
		],
		{ title: 'Dipole–dipole forces', size: 17, highlight: 3 }
	);
	return out;
}

// ── Step 6: shape ──────────────────────────────────────────────────────────
function shapeScene(): Entities {
	const ell = (cx: number, cy: number, rx: number, ry: number) => {
		const pts: number[] = [];
		for (let i = 0; i < 24; i++) {
			const a = (i / 24) * 2 * Math.PI;
			pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
		}
		return polygon(pts, { tone: 'blue', fill: 0.12, dashed: true, width: 2 });
	};
	return {
		penS: ell(210, 135, 140, 42),
		pen: molecule(
			210,
			135,
			{
				els: ['C', 'C', 'C', 'C', 'C'],
				xy: [-100, 14, -50, -14, 0, 14, 50, -14, 100, 14],
				bonds: [0, 1, 1, 1, 2, 1, 2, 3, 1, 3, 4, 1]
			},
			{ mode: 'skeletal' }
		),
		penL: text(210, 205, 'pentane: long chain', { size: 16 }),
		neoS: ell(210, 300, 72, 72),
		neo: molecule(
			210,
			300,
			{
				els: ['C', 'C', 'C', 'C', 'C'],
				xy: [0, 0, 0, -48, 48, 0, 0, 48, -48, 0],
				bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1]
			},
			{ mode: 'skeletal' }
		),
		neoL: text(210, 405, '2,2-dimethylpropane: a ball', { size: 16 }),
		info: panel(
			450,
			100,
			325,
			[
				'both $\\ce{C5H12}$: 42 electrons',
				'chain: boils at 36 °C',
				'ball: boils at 10 °C',
				'chains touch along more length',
				'more contact: stronger London'
			],
			{ title: 'Same formula, two shapes', size: 17, highlight: 4 }
		)
	};
}

// ── Step 7: forces versus bonds ────────────────────────────────────────────
function versusScene(): Entities {
	const base = 380;
	return {
		vT: text(190, 70, 'energy, kJ/mol', { size: 16, tone: 'muted' }),
		vb: segment(60, base, 360, base, { width: 2 }),
		b1: rect(90, base - 242, 80, 242, { tone: 'accent', fill: 0.4 }),
		b1v: text(130, base - 242 - 16, '242', { size: 16, tone: 'accent' }),
		b1L: text(120, base + 22, 'Cl–Cl bond', { size: 15 }),
		b2: rect(250, base - 20, 80, 20, { tone: 'blue', fill: 0.4 }),
		b2v: text(290, base - 36, '20', { size: 16, tone: 'blue' }),
		b2L: text(290, base + 22, 'between molecules', { size: 15 }),
		info: panel(
			400,
			100,
			375,
			[
				'break one Cl–Cl bond: 242 kJ/mol',
				'pull $\\ce{Cl2}$ molecules apart: 20',
				'about 12 times weaker',
				'boiling: molecules move apart',
				'every Cl–Cl bond stays whole'
			],
			{ title: 'Bonds and forces', size: 17, highlight: 2 }
		)
	};
}

const lesson: LessonInput = {
	id: 'intermolecular-forces',
	title: 'Forces between molecules',
	summary:
		'Fluorine is a gas and iodine is a solid, yet neither molecule is polar. Weak, flickering pulls between molecules decide what boils, and when.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['bond-polarity'],
	metrics: [
		{ key: 'e', label: 'Electrons per molecule' },
		{ key: 'pol', label: 'Polar?' },
		{ key: 'f', label: 'Forces' },
		{ key: 'bp', label: 'Boils at' }
	],
	goals: [
		{ text: 'Explain London forces as flickering, lopsided electron clouds', step: 2 },
		{ text: 'Explain why London forces grow with the number of electrons', step: 3 },
		{ text: 'Explain why polar molecules also have dipole–dipole forces', step: 5 },
		{ text: 'Tell forces between molecules apart from bonds inside them', step: 7 }
	],
	steps: [
		{
			short: 'Gas or solid?',
			chapter: 'problem',
			title: 'What holds molecules together?',
			body: [
				'Fluorine, $\\ce{F2}$, boils at −188 °C. Iodine, $\\ce{I2}$, is a solid that boils only at 184 °C. Both are made of two-atom molecules, and both are non-polar.',
				'When a liquid boils, its molecules move apart, but every molecule stays whole. So <b>something pulls whole molecules towards each other</b>, and it is stronger in iodine. What is it?'
			],
			callout: {
				kind: 'concept',
				text: 'Forces between molecules are called <b>intermolecular forces</b> (“inter” means between). Bonds inside a molecule are intramolecular.'
			},
			changes: ['+ boiling points of the halogens', '+ the question'],
			metrics: { e: '?', pol: 'non-polar', f: '?', bp: '?' },
			scene: {
				entities: {
					bars: haloChart(),
					info: panel(
						480,
						110,
						295,
						['the molecules move apart', 'the X–X bonds stay whole', 'what pulls them together?'],
						{ title: 'When a halogen boils', size: 17, highlight: 2 }
					),
					q: text(625, 300, 'Non-polar, yet they stick', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A flicker of charge',
			chapter: 'derive',
			title: 'Lopsided for an instant: London forces',
			body: [
				'The electrons in an atom or molecule are always moving. On average the cloud is even, but at any instant it may be <b>lopsided</b>: a little more negative on one side ($\\delta-$), a little positive on the other ($\\delta+$).',
				'That flicker pushes the electrons of the next molecule away, so it turns lopsided too, lined up the same way. Now a $\\delta+$ sits next to a $\\delta-$, and they <b>attract</b>. These pulls are <b>London forces</b>, also called dispersion forces.'
			],
			callout: {
				kind: 'insight',
				text: 'Every flicker lasts a tiny fraction of a second, but new ones form all the time, so on average there is always a pull. Every molecule has London forces, polar or not.'
			},
			changes: ['− the chart', '+ two atoms, even', '+ the same atoms, lopsided'],
			metrics: { e: '?', pol: 'non-polar', f: 'London', bp: '?' },
			scene: { entities: flickerScene() }
		},
		{
			short: 'More electrons',
			chapter: 'explore',
			title: 'More electrons, stronger London forces',
			body: [
				'A molecule with more electrons has a bigger cloud, held further from the nuclei. It is <b>easier to push lopsided</b>, so its flickers are bigger and the pull between molecules is stronger.',
				'Drag the slider from fluorine to iodine. The electron count grows from 18 to 106, and the boiling point climbs from −188 °C to 184 °C.'
			],
			callout: {
				kind: 'tip',
				text: 'For similar molecules, more electrons usually means a higher boiling point. That is the halogen trend you met earlier.'
			},
			changes: ['− the two atoms', '+ two halogen molecules', '+ slider: F₂ to I₂'],
			metrics: haloScene(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'Halogen (F₂ to I₂)', min: 0, max: 3, step: 1, value: 1 }]
			},
			scene: haloScene(1).scene,
			live: (v) => haloScene(Number(v.h))
		},
		{
			short: 'F₂ or HCl?',
			chapter: 'predict',
			title: 'Same electrons, but one is polar',
			body: [
				'Fluorine, $\\ce{F2}$, and hydrogen chloride, $\\ce{HCl}$, both have 18 electrons and almost the same mass. Their London forces are about the same.',
				'But H–Cl is a polar bond (difference 0.9), so every HCl molecule is a permanent dipole. Which one boils at the higher temperature?'
			],
			revealBody: [
				'<b>HCl, at −85 °C</b>, 103 °C higher than fluorine at −188 °C. Its molecules have London forces <b>and</b> an extra pull between their permanent dipoles.'
			],
			callout: {
				kind: 'insight',
				text: 'Compare like with like: when the electron counts match, the polar molecule has the stronger forces between molecules.'
			},
			changes: [
				'− the slider',
				'+ F₂ and HCl side by side',
				'~ (after you answer) their boiling points'
			],
			metrics: pairScene(false).metrics,
			predict: {
				question: 'Which boils at the higher temperature?',
				choices: [
					{
						text: '$\\ce{F2}$: it is slightly heavier',
						hint: 'Mass hardly matters here: 38.0 and 36.5 are close, and the electron counts are equal. Look at what HCl has that F₂ doesn’t.'
					},
					{ text: '$\\ce{HCl}$: its dipoles pull on each other too', correct: true },
					{
						text: 'the same: both have 18 electrons',
						hint: 'Same electrons gives about the same London forces. But HCl has a permanent δ+ and δ− end as well.'
					}
				]
			},
			scene: pairScene(false).scene,
			live: ({ revealed }) => pairScene(revealed === true)
		},
		{
			short: 'Dipoles line up',
			chapter: 'derive',
			title: 'Permanent dipoles attract: dipole–dipole forces',
			body: [
				'In liquid hydrogen chloride, each molecule has a $\\delta+$ hydrogen end and a $\\delta-$ chlorine end, all the time. Molecules turn so that the $\\delta+$ end of one sits near the $\\delta-$ end of the next.',
				'Opposite charges attract, so this adds a <b>dipole–dipole force</b> on top of the London forces. More pull between molecules means more energy is needed to pull them apart: a higher boiling point.'
			],
			callout: {
				kind: 'concept',
				text: 'London forces come from flickering dipoles; dipole–dipole forces come from permanent ones. Polar molecules have both.'
			},
			changes: ['− the table', '+ rows of HCl molecules, lined up', '+ the pulls between them'],
			metrics: { e: 18, pol: 'polar', f: 'London + dipole–dipole', bp: '−85 °C' },
			scene: { entities: dipoleScene() }
		},
		{
			short: 'Shape matters',
			chapter: 'insight',
			title: 'Long molecules touch more',
			body: [
				'Pentane and 2,2-dimethylpropane have the same formula, $\\ce{C5H12}$, and the same 42 electrons. Both are non-polar. Yet pentane boils at 36 °C and its ball-shaped isomer at only 10 °C.',
				'Long, chain-shaped molecules lie alongside each other and <b>touch along their whole length</b>. Balls touch only at a point. More contact means stronger London forces.'
			],
			callout: {
				kind: 'tip',
				text: 'Isomers are molecules with the same formula but a different arrangement of atoms. In skeletal drawings each corner and end is a carbon.'
			},
			changes: ['− the HCl rows', '+ pentane, a chain', '+ 2,2-dimethylpropane, a ball'],
			metrics: { e: 42, pol: 'non-polar', f: 'London', bp: '36 °C vs 10 °C' },
			scene: { entities: shapeScene() }
		},
		{
			short: 'Forces, not bonds',
			chapter: 'insight',
			title: 'Weak next to bonds, but they decide boiling',
			body: [
				'Breaking one mole of Cl–Cl bonds takes 242 kJ/mol. Pulling one mole of chlorine molecules apart from each other, as when liquid chlorine boils, takes only about <b>20 kJ/mol</b>: about 12 times less.',
				'So substances made of small molecules melt and boil at low temperatures, even though the bonds inside their molecules are strong.'
			],
			callout: {
				kind: 'warn',
				text: 'Boiling doesn’t break covalent bonds. When chlorine boils, the $\\ce{Cl2}$ molecules move apart but each one stays whole. Only the forces between molecules are overcome.'
			},
			changes: [
				'− the two isomers',
				'+ bars: bond against intermolecular forces',
				'+ the comparison'
			],
			metrics: { e: 34, pol: 'non-polar', f: 'London', bp: '−34 °C' },
			scene: { entities: versusScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Intermolecular forces</b> pull whole molecules together; boiling overcomes them, and the bonds inside stay whole.</li><li><b>London forces</b>: flickering lopsided clouds attract neighbours. Every molecule has them.</li><li>More electrons and more contact (long shapes) give stronger London forces and higher boiling points.</li><li>Polar molecules add <b>dipole–dipole forces</b>: HCl boils at −85 °C, $\\ce{F2}$ at −188 °C.</li><li>Intermolecular forces are much weaker than covalent bonds: about 20 against 242 kJ/mol for chlorine.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: one force between molecules is far stronger than the rest. Hydrogen bonds, and why ice floats.'
			},
			changes: ['− the bars', '+ the halogen chart again', '+ recap card'],
			metrics: { e: '18 → 106', pol: 'either', f: 'London (+ dipole–dipole)', bp: '−188 → 184 °C' },
			scene: {
				entities: {
					bars: haloChart(),
					rules: panel(
						470,
						80,
						305,
						[
							'forces pull whole molecules',
							'boiling: bonds stay whole',
							'London: every molecule',
							'more electrons: stronger',
							'longer shape: stronger',
							'polar: + dipole–dipole'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Which boils at the higher temperature, chlorine ($\\ce{Cl2}$) or bromine ($\\ce{Br2}$)?',
			choices: [
				{ text: 'chlorine: its molecules are smaller and pack tighter' },
				{ text: 'bromine: more electrons give stronger London forces', correct: true },
				{ text: 'the same: both are non-polar' }
			],
			explain:
				'Both have only London forces, and $\\ce{Br2}$ has more electrons, so its forces are stronger.'
		},
		{
			kind: 'choice',
			question: 'When liquid chlorine boils, what is overcome?',
			choices: [
				{ text: 'the Cl–Cl covalent bonds' },
				{ text: 'ionic bonds' },
				{ text: 'the forces between $\\ce{Cl2}$ molecules', correct: true }
			],
			explain: 'Boiling separates whole molecules; the Cl–Cl bond inside (242 kJ/mol) stays whole.'
		},
		{
			kind: 'choice',
			question:
				'Pentane (a long chain) and 2,2-dimethylpropane (a ball shape) both have the formula $\\ce{C5H12}$. Which boils higher?',
			choices: [
				{ text: 'pentane, because long molecules have more contact', correct: true },
				{ text: '2,2-dimethylpropane, because it is more compact' },
				{ text: 'the same, because they have the same electrons' }
			],
			explain:
				'Same number of electrons, but long chains touch along more of their length, so London forces are stronger.'
		}
	]
};

export default lesson;
