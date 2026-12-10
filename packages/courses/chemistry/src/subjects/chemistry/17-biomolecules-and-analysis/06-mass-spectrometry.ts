import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { axes, panel, polygon, rect, segment, sx, sy, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-biomolecules-and-analysis/06-mass-spectrometry.md
 * No mass-spectrum or spectrometer entity in the kits: a spectrum is `axes`
 * plus one thick `segment` per peak; the machine is `rect`s and `segment`s,
 * with the ion path as an open `polygon` arc (radius ∝ √m, as for ions
 * accelerated through the same voltage) of fixed point count so it tweens.
 *
 * Numbers (C 12.0, H 1.0, O 16.0): Cl (35 × 75 + 37 × 25)/100 = 35.5;
 * Cl2 0.75² : 2(0.75)(0.25) : 0.25² = 0.5625 : 0.375 : 0.0625 = 9 : 6 : 1;
 * ethanol C2H6O 46, propanone C3H6O 58, ethanoic acid C2H4O2 60;
 * CH2OH+ 31 = 46 − 15 (CH3), C2H5+ 29 = 46 − 17 (OH), CH3CO+ 43 = 58 − 15.
 * Peak heights are rounded from reference spectra.
 */

type Entities = Record<string, Entity>;
type Peak = [mz: number, h: number];

// ── Spectrum drawing ───────────────────────────────────────────────────────
function bars(p: string, f: Frame, peaks: Peak[], hi: number[] = []): Entities {
	const out: Entities = {};
	for (const [mz, h] of peaks)
		out[`${p}${mz}`] = segment(sx(f, mz), sy(f, 0), sx(f, mz), sy(f, h), {
			width: 6,
			tone: hi.includes(mz) ? 'result' : 'accent'
		});
	return out;
}
const msAxes = (f: Frame, xstep: number, ystep: number) =>
	axes(f, { xstep, ystep, xlabel: 'm/z', ylabel: 'abundance / %' });

/** Label above a peak (anchor middle) or to its right (anchor start). */
const peakLabel = (f: Frame, mz: number, h: number, s: string, side: 'top' | 'right' = 'top') =>
	side === 'top'
		? text(sx(f, mz), sy(f, h) - 16, s, { size: 15 })
		: text(sx(f, mz) + 9, sy(f, h) - 8, s, { size: 15, anchor: 'start' });

// The mystery drop (= ethanol)
const F1: Frame = { x: 300, y: 80, w: 450, h: 260, xmin: 0, xmax: 50, ymin: 0, ymax: 100 };
const ETHANOL: Peak[] = [
	[15, 6],
	[27, 22],
	[29, 23],
	[31, 100],
	[45, 50],
	[46, 22]
];

// ── Step 2: the spectrometer ───────────────────────────────────────────────
const BEAM_Y = 150;
const FLOOR = 380;
const K = 38.3; // radius = K √m, so m/z 46 bends with radius ≈ 260
function machine(m: number) {
	const r = K * Math.sqrt(m);
	const end = Math.acos(1 - (FLOOR - BEAM_Y) / r);
	const pts: number[] = [];
	for (let i = 0; i <= 30; i++) {
		const t = (end * i) / 30;
		pts.push(300 + r * Math.sin(t), BEAM_Y + r * (1 - Math.cos(t)));
	}
	const land = 300 + r * Math.sin(end);
	const out: Entities = {
		eq: text(400, 48, '$\\ce{M + e- -> M+ + 2e-}$', { size: 20 }),
		src: rect(30, 125, 110, 50, { tone: 'teal', fill: 0.2 }),
		srcL: text(85, 150, 'ionise', { size: 16 }),
		p1a: segment(175, 112, 175, 138, { width: 4 }),
		p1b: segment(175, 162, 175, 188, { width: 4 }),
		p2a: segment(205, 112, 205, 138, { width: 4 }),
		p2b: segment(205, 162, 205, 188, { width: 4 }),
		accL: text(190, 92, 'accelerate', { size: 15 }),
		mag: rect(300, 110, 450, 270, { tone: 'blue', fill: 0.08 }),
		magL: text(690, 130, 'magnet', { size: 16, tone: 'blue' }),
		det: rect(300, FLOOR, 450, 14, { tone: 'muted', fill: 0.5 }),
		detL: text(525, 414, 'detector', { size: 15 }),
		beam: segment(140, BEAM_Y, 300, BEAM_Y, { width: 3, tone: 'accent' }),
		path: polygon(pts, { open: true, width: 3, tone: 'accent' }),
		landL: text(land + 12, FLOOR - 18, `m/z ${m}`, { size: 15, anchor: 'start', tone: 'accent' }),
		card: panel(
			30,
			220,
			240,
			['lighter: turns more', 'heavier: turns less', `this ion: m/z ${m}`],
			{ size: 16, highlight: 2 }
		)
	};
	return out;
}

// ── Steps 3–4: chlorine ────────────────────────────────────────────────────
const F3: Frame = { x: 80, y: 90, w: 330, h: 250, xmin: 30, xmax: 40, ymin: 0, ymax: 100 };
function chlorineAtoms(): Entities {
	return {
		ax3: msAxes(F3, 1, 25),
		...bars('cl', F3, [
			[35, 75],
			[37, 25]
		]),
		l35: peakLabel(F3, 35, 75, '$\\ce{^{35}Cl+}$'),
		l37: peakLabel(F3, 37, 25, '$\\ce{^{37}Cl+}$'),
		avg: panel(
			450,
			100,
			320,
			[
				'$\\ce{^{35}Cl}$: 75 %',
				'$\\ce{^{37}Cl}$: 25 %',
				'$A_r = \\dfrac{35 \\times 75 + 37 \\times 25}{100}$',
				'$= \\dfrac{3550}{100} = 35.5$'
			],
			{ size: 17, highlight: 3 }
		)
	};
}

const F4: Frame = { x: 80, y: 90, w: 330, h: 250, xmin: 68, xmax: 76, ymin: 0, ymax: 60 };
function chlorineMolecules(revealed: boolean): Entities {
	const out: Entities = { ax4: msAxes(F4, 1, 20) };
	if (revealed) {
		Object.assign(
			out,
			bars('m', F4, [
				[70, 56.25],
				[72, 37.5],
				[74, 6.25]
			]),
			{
				m70L: peakLabel(F4, 70, 56.25, '35 + 35'),
				m72L: peakLabel(F4, 72, 37.5, '35 + 37'),
				m74L: peakLabel(F4, 74, 6.25, '37 + 37'),
				odds: panel(
					440,
					100,
					340,
					[
						'35 + 35: $0.75 \\times 0.75 = 0.5625$',
						'35 + 37: $2 \\times 0.75 \\times 0.25 = 0.375$',
						'37 + 37: $0.25 \\times 0.25 = 0.0625$',
						'ratio $9 : 6 : 1$'
					],
					{ size: 16, highlight: 3 }
				)
			}
		);
	} else {
		out.q = text(245, 220, '?', { size: 56, tone: 'unknown' });
		out.odds = panel(
			440,
			100,
			340,
			['$\\ce{^{35}Cl}$: 75 %', '$\\ce{^{37}Cl}$: 25 %', '$\\ce{Cl2}$: two atoms'],
			{ size: 16 }
		);
	}
	return out;
}

// ── Steps 5–6: molecular ions ──────────────────────────────────────────────
const F5: Frame = { x: 80, y: 90, w: 400, h: 250, xmin: 10, xmax: 65, ymin: 0, ymax: 100 };
type Liquid = 'ethanol' | 'propanone' | 'acid';
const LIQUIDS: Record<
	Liquid,
	{ name: string; lines: string[]; peaks: Peak[]; base: number; m: number }
> = {
	ethanol: {
		name: 'ethanol',
		lines: ['$\\ce{C2H5OH}$ = $\\ce{C2H6O}$', '$24 + 6 + 16 = 46$', '$\\ce{M+}$ peak: m/z 46'],
		peaks: ETHANOL,
		base: 31,
		m: 46
	},
	propanone: {
		name: 'propanone',
		lines: ['$\\ce{CH3COCH3}$ = $\\ce{C3H6O}$', '$36 + 6 + 16 = 58$', '$\\ce{M+}$ peak: m/z 58'],
		peaks: [
			[15, 25],
			[42, 8],
			[43, 100],
			[58, 60]
		],
		base: 43,
		m: 58
	},
	acid: {
		name: 'ethanoic acid',
		lines: ['$\\ce{CH3COOH}$ = $\\ce{C2H4O2}$', '$24 + 4 + 32 = 60$', '$\\ce{M+}$ peak: m/z 60'],
		peaks: [
			[15, 15],
			[43, 100],
			[45, 90],
			[60, 75]
		],
		base: 43,
		m: 60
	}
};

function molScene(which: Liquid, extra: Entities = {}): Entities {
	const d = LIQUIDS[which];
	const hM = d.peaks.find((p) => p[0] === d.m)![1];
	return {
		ax5: msAxes(F5, 10, 25),
		...bars(`${which}_`, F5, d.peaks, [d.m]),
		baseL: peakLabel(F5, d.base, 100, String(d.base)),
		mL: peakLabel(F5, d.m, hM, '$\\ce{M+}$', 'right'),
		info: panel(530, 100, 245, d.lines, { title: d.name, size: 16, highlight: 2 }),
		...extra
	};
}
function moleculeStep(which: Liquid) {
	return {
		scene: { entities: molScene(which) },
		metrics: { ar: 35.5, mr: LIQUIDS[which].m, lost: '?' }
	};
}

function fragScene(revealed: boolean): Entities {
	return molScene('ethanol', {
		info: panel(
			530,
			100,
			245,
			revealed
				? [
						'$\\ce{M+}$: m/z 46',
						'tallest peak: m/z 31',
						'lost: $46 - 31 = 15$',
						'$\\ce{CH3}$: $12 + 3 = 15$',
						'ion left: $\\ce{CH2OH+}$'
					]
				: ['$\\ce{M+}$: m/z 46', 'tallest peak: m/z 31', 'lost: $46 - 31 =$ ?'],
			{ title: 'ethanol', size: 16, highlight: 2 }
		),
		arrow: segment(sx(F5, 46) - 6, sy(F5, 62), sx(F5, 31) + 8, sy(F5, 62), {
			width: 2.5,
			arrow: 'end',
			tone: 'unknown',
			label: revealed ? '− 15' : '− ?'
		}),
		...(revealed
			? { frag: text(400, 412, '$\\ce{[CH3CH2OH]+ -> CH2OH+ + CH3}$', { size: 18 }) }
			: {})
	});
}

// ── Step 1 / 7: the drop ───────────────────────────────────────────────────
function dropScene(solved: boolean): Entities {
	const out: Entities = { ax1: msAxes(F1, 10, 25), ...bars('u', F1, ETHANOL, solved ? [46] : []) };
	if (solved) {
		Object.assign(out, {
			u46L: peakLabel(F1, 46, 22, '$\\ce{M+}$', 'right'),
			u31L: peakLabel(F1, 31, 100, '$\\ce{CH2OH+}$'),
			u29L: text(sx(F1, 29) - 8, sy(F1, 23) - 8, '$\\ce{C2H5+}$', { size: 15, anchor: 'end' }),
			clues: panel(
				20,
				90,
				250,
				[
					'$\\ce{M+}$ 46: $M_r = 46$',
					'$46 - 15 = 31$: lost $\\ce{CH3}$',
					'$46 - 17 = 29$: lost OH',
					'ethanol, $\\ce{C2H5OH}$'
				],
				{ size: 15, highlight: 3 }
			)
		});
	} else {
		Object.assign(out, {
			vial: glass('tube', 150, 330, {
				fill: 0.12,
				liquid: '#b9d3ea',
				stopper: true,
				label: 'less than 1 µg'
			}),
			q: text(150, 120, '?', { size: 52, tone: 'unknown' })
		});
	}
	return out;
}

const RECAP = [
	'Ionise: $\\ce{M + e- -> M+ + 2e-}$',
	'Magnet sorts ions by m/z',
	'Isotope peaks give $A_r$ (Cl: 35.5)',
	'Last big peak $\\ce{M+}$ gives $M_r$',
	'Gaps between peaks: lost pieces'
];
const FR: Frame = { x: 70, y: 90, w: 270, h: 250, xmin: 30, xmax: 40, ymin: 0, ymax: 100 };

const lesson: LessonInput = {
	id: 'mass-spectrometry',
	title: 'Mass spectrometry: weighing molecules',
	summary:
		'A drop too small to see is enough to name a chemical. Turn its molecules into ions, bend them with a magnet, and the heavier ones turn less: the pattern of peaks is a fingerprint.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['isotopes', 'molar-mass'],
	metrics: [
		{ key: 'ar', label: 'Ar of chlorine' },
		{ key: 'mr', label: 'Mr from M⁺' },
		{ key: 'lost', label: 'Mass lost' }
	],
	goals: [
		{ text: 'Describe how a mass spectrometer sorts ions by m/z', step: 2 },
		{ text: 'Calculate a relative atomic mass from isotope peaks', step: 3 },
		{ text: 'Predict the molecular-ion peaks of a molecule with isotopes', step: 4 },
		{ text: 'Read Mr from the molecular-ion peak', step: 5 },
		{ text: 'Identify lost pieces from the gaps between peaks', step: 6 }
	],
	steps: [
		{
			short: 'A tiny drop',
			chapter: 'problem',
			title: 'How do you name a drop you can hardly see?',
			body: [
				'A sports testing lab receives a drop of liquid with less than a millionth of a gram (1 µg) of a chemical in it. That is far too little to measure a boiling point or try test-tube reactions. Yet within minutes the lab can name the compound.',
				'Its machine draws a chart of spikes like this one. <b>How can a machine weigh molecules, and what do the spikes tell you?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The chart is a mass spectrum, and the machine is a mass spectrometer. Each spike stands for one kind of particle with one mass.'
			},
			changes: ['+ a tube with a tiny sample', '+ the spectrum of the drop', '+ question'],
			metrics: { ar: '?', mr: '?', lost: '?' },
			scene: { entities: dropScene(false) }
		},
		{
			short: 'Inside the machine',
			chapter: 'explore',
			title: 'Make ions, speed them up, bend them',
			body: [
				'First, fast electrons knock one electron out of each molecule, M: $\\ce{M + e- -> M+ + 2e-}$. The molecule becomes a positive ion, $\\ce{M+}$. An electric field speeds the ions up, and then a magnet bends their path.',
				'Drag the slider to change the mass of the ion. <b>Heavier ions turn less</b>, so each mass lands at its own place on the detector, which counts how many ions arrive there.'
			],
			callout: {
				kind: 'concept',
				text: 'The machine really sorts by m/z: mass divided by charge. Almost all the ions carry a charge of +1, so m/z is the mass of the ion.'
			},
			changes: [
				'− tube and spectrum',
				'+ ion source, accelerating plates, magnet and detector',
				'~ the ion path bends less as the mass rises (slider)'
			],
			metrics: { ar: '?', mr: '?', lost: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'm', label: 'Ion mass (m/z)', min: 15, max: 60, step: 1, value: 46 }]
			},
			scene: { entities: machine(46) },
			live: (v) => ({ scene: { entities: machine(Number(v.m)) } })
		},
		{
			short: 'Chlorine’s two peaks',
			chapter: 'derive',
			title: 'Why chlorine’s $A_r$ is 35.5',
			body: [
				'Chlorine atoms give two peaks, at m/z 35 and 37. They are its two <b>isotopes</b>: atoms with 17 protons but 18 or 20 neutrons. The heights show how common each one is, 75 % and 25 %, a ratio of 3 : 1.',
				'The relative atomic mass is the <b>average mass, weighted by abundance</b>. Out of 100 atoms, 75 have mass 35 and 25 have mass 37. Together they weigh 3550, so the average is 35.5.'
			],
			callout: {
				kind: 'warn',
				text: 'No chlorine atom has a mass of 35.5. It is an average, like an average family having 2.4 children: no family has 2.4. The spectrum only ever shows 35 and 37.'
			},
			changes: ['− the spectrometer', '+ spectrum of chlorine atoms', '+ average panel'],
			metrics: { ar: 35.5, mr: '?', lost: '?' },
			scene: { entities: chlorineAtoms() }
		},
		{
			short: 'Chlorine molecules',
			chapter: 'predict',
			title: 'How many peaks does $\\ce{Cl2}$ give?',
			body: [
				'A chlorine molecule, $\\ce{Cl2}$, holds two chlorine atoms, and each one has mass 35 or 37. Where do the $\\ce{Cl2+}$ ions land?'
			],
			revealBody: [
				'<b>Three peaks.</b> Each molecule picks its two atoms at random: 35 + 35 = 70, 35 + 37 = 72 and 37 + 37 = 74.',
				'Multiply the chances. The 72 peak counts twice, because either atom can be the heavy one. The heights come out <b>9 : 6 : 1</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The two atoms behave like two coin tosses: the chances multiply, and “one of each” can happen two ways. 0.5625 : 0.375 : 0.0625 = 9 : 6 : 1.'
			},
			changes: [
				'− chlorine-atom spectrum',
				'+ empty axes',
				'~ (after you answer) three peaks and their chances'
			],
			metrics: { ar: 35.5, mr: '?', lost: '?' },
			predict: {
				question: 'The $\\ce{Cl2+}$ ions give…',
				choices: [
					{
						text: 'one peak at 71, because $2 \\times 35.5 = 71$',
						hint: 'No chlorine atom weighs 35.5, so no molecule weighs 71. Each molecule holds two real atoms of mass 35 or 37.'
					},
					{
						text: 'two peaks, at 70 and 74',
						hint: 'A molecule can also have one atom of each kind: 35 + 37 = 72.'
					},
					{ text: 'three peaks, at 70, 72 and 74', correct: true },
					{
						text: 'one peak at 70, because most atoms are chlorine-35',
						hint: 'One atom in four is chlorine-37, so plenty of molecules contain one.'
					}
				]
			},
			scene: { entities: chlorineMolecules(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: chlorineMolecules(true) } } : {})
		},
		{
			short: 'The molecular ion',
			chapter: 'explore',
			title: 'The last big peak gives $M_r$',
			body: [
				'A molecule that is ionised whole gives the <b>molecular ion</b>, $\\ce{M+}$: the peak with the highest m/z, apart from a tiny one right after it from atoms of carbon-13. Its m/z equals the relative molecular mass, $M_r$.',
				'Switch between three liquids. Each $\\ce{M+}$ peak matches the $M_r$ worked out from the formula: 46, 58 and 60.'
			],
			callout: {
				kind: 'tip',
				text: 'The tallest peak, the base peak, is the most common ion, and it is often a broken piece. Look at the far right for $\\ce{M+}$.'
			},
			changes: [
				'− chlorine spectrum',
				'+ spectrum of a liquid with $\\ce{M+}$ marked',
				'~ switch the liquid (toggle)',
				'+ formula panel'
			],
			metrics: moleculeStep('ethanol').metrics,
			interact: {
				kind: 'toggle',
				key: 'liq',
				label: 'Liquid',
				value: 'ethanol',
				options: [
					{ value: 'ethanol', label: 'ethanol' },
					{ value: 'propanone', label: 'propanone' },
					{ value: 'acid', label: 'ethanoic acid' }
				]
			},
			scene: moleculeStep('ethanol').scene,
			live: (v) => moleculeStep(String(v.liq) as Liquid)
		},
		{
			short: 'Broken pieces',
			chapter: 'technique',
			title: 'What broke off ethanol?',
			body: [
				'Many molecular ions shake apart into a smaller ion and a neutral piece. Only the ion is detected. Ethanol’s $\\ce{M+}$ is at 46 and its tallest peak is at 31. What mass broke off?'
			],
			revealBody: [
				'<b>15: a $\\ce{CH3}$ group.</b> $46 - 31 = 15 = 12 + 3 \\times 1$. The ion left behind is $\\ce{CH2OH+}$.',
				'Atoms balance: 2 C, 6 H and 1 O on each side, and the +1 charge stays on one piece.'
			],
			callout: {
				kind: 'tip',
				text: 'Common losses are clues to the groups inside: 15 = $\\ce{CH3}$, 17 = OH, 29 = $\\ce{C2H5}$ or CHO.'
			},
			changes: [
				'~ ethanol’s spectrum stays',
				'+ an arrow from 46 to 31',
				'~ (after you answer) the lost piece and the equation'
			],
			metrics: { ar: 35.5, mr: 46, lost: '?' },
			interact: {
				kind: 'input',
				prompt: 'Mass that broke off:',
				answer: 15,
				tolerance: 0,
				hints: [
					{
						values: [31],
						text: '31 is the piece that stayed and was detected. Subtract it from 46.'
					},
					{
						values: [77],
						text: 'Subtract rather than add: the piece is smaller than the molecule.'
					},
					{
						values: [17],
						text: 'Losing 17 (OH) gives the small peak at 29. The tallest peak is at 31.'
					}
				],
				otherHint: 'Take the fragment’s m/z from the $\\ce{M+}$ value: 46 − 31.'
			},
			scene: { entities: fragScene(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: fragScene(true) }, metrics: { ar: 35.5, mr: 46, lost: 15 } }
					: {}
		},
		{
			short: 'Back to the drop',
			chapter: 'insight',
			title: 'The drop was ethanol',
			body: [
				'Put the clues together. $\\ce{M+}$ at 46 gives $M_r = 46$. Losing 15 ($\\ce{CH3}$) gives 31, and losing 17 (OH) gives 29: a molecule with a $\\ce{CH3}$ and an OH. <b>Ethanol, $\\ce{C2H5OH}$</b>, fits every peak.',
				'Real labs also compare the pattern with a library of hundreds of thousands of known spectra. Only a speck is needed, because the machine counts single ions.'
			],
			callout: {
				kind: 'insight',
				text: 'Machines that measure m/z to 3 decimal places can tell apart molecules with the same whole-number mass: CO is 27.995, $\\ce{N2}$ is 28.006 and $\\ce{C2H4}$ is 28.031.'
			},
			changes: ['− ethanol worksheet', '+ the drop’s spectrum again, labelled', '+ clue panel'],
			metrics: { ar: 35.5, mr: 46, lost: 15 },
			scene: { entities: dropScene(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A mass spectrometer <b>ionises</b> molecules ($\\ce{M + e- -> M+ + 2e-}$), speeds the ions up and sorts them by <b>m/z</b>: heavier ions bend less.</li><li>Isotopes give separate peaks; the abundance-weighted average is $A_r$: chlorine $(35 \\times 75 + 37 \\times 25) / 100 = 35.5$.</li><li>Molecules with two Cl atoms give peaks at 70, 72 and 74 in the ratio 9 : 6 : 1.</li><li>The <b>molecular ion</b> $\\ce{M+}$, the last big peak, gives $M_r$.</li><li>Gaps between peaks show the pieces lost: 15 = $\\ce{CH3}$, 17 = OH.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: infrared spectroscopy, which shows which bonds a molecule contains.'
			},
			changes: ['− labelled spectrum and clues', '+ chlorine spectrum', '+ recap card'],
			metrics: { ar: 35.5, mr: 46, lost: 15 },
			scene: {
				entities: {
					axR: msAxes(FR, 2, 25),
					...bars('r', FR, [
						[35, 75],
						[37, 25]
					]),
					r35L: peakLabel(FR, 35, 75, '$\\ce{^{35}Cl+}$'),
					r37L: peakLabel(FR, 37, 25, '$\\ce{^{37}Cl+}$'),
					rules: panel(390, 70, 385, RECAP, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'An element has two isotopes: mass 10 (20% of atoms) and mass 11 (80%). What is its relative atomic mass?',
			answer: 10.8,
			tolerance: 0.01,
			explain: '$(10 \\times 20 + 11 \\times 80) \\div 100 = (200 + 880) \\div 100 = 10.8$.'
		},
		{
			kind: 'choice',
			question:
				'Ethanoic acid, $\\ce{CH3COOH}$, has its $\\ce{M+}$ peak at 60 and a large peak at 43. Which piece broke off?',
			choices: [
				{ text: '$\\ce{CH3}$ (mass 15)' },
				{ text: 'OH (mass 17)', correct: true },
				{ text: '$\\ce{H2O}$ (mass 18)' },
				{ text: 'COOH (mass 45)' }
			],
			explain: '$60 - 43 = 17$, the mass of OH. The ion left is $\\ce{CH3CO+}$.'
		},
		{
			kind: 'choice',
			question: 'Which peak in a mass spectrum gives the relative molecular mass, $M_r$?',
			choices: [
				{ text: 'the tallest peak' },
				{ text: 'the peak with the lowest m/z' },
				{ text: 'the molecular ion: the last big peak, at the highest m/z', correct: true },
				{ text: 'the peak at m/z 15' }
			],
			explain:
				'A molecule ionised whole gives $\\ce{M+}$, whose m/z equals $M_r$. The tallest peak is often a fragment, as for ethanol at 31.'
		}
	]
};

export default lesson;
