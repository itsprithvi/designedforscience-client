import type { Entity, Tone } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import { panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-thermodynamics/04-bond-enthalpy.md
 * The H2 + Cl2 → 2HCl picture is one four-atom molecule (H, H, Cl, Cl, id
 * "hcl") whose positions and bond orders change, so atoms slide apart and
 * rejoin. Enthalpy ladders are math-2d segments and text, to scale at
 * 0.33 units per kJ/mol.
 *
 * Numbers (checked with python3; A Level data booklet averages):
 * H2 + Cl2: in 436 + 242 = 678, out 2 × 431 = 862, ΔH = −184 (measured −184.6).
 * CH4 + 2O2: in 4 × 410 + 2 × 496 = 2632, out 2 × 805 + 4 × 460 = 3450,
 * ΔH = −818 (measured −802 with steam, −890 with liquid water).
 */

type Entities = Record<string, Entity>;

function arrow(
	id: string,
	x: number,
	y1: number,
	y2: number,
	label: string,
	side: 1 | -1,
	tone: Tone = 'unknown'
): Entities {
	return {
		[id]: segment(x, y1, x, y2, { arrow: 'end', width: 3, tone }),
		[`${id}L`]: text(x + side * 12, (y1 + y2) / 2, label, {
			size: 17,
			tone,
			anchor: side > 0 ? 'start' : 'end'
		})
	};
}

const SMALL = { mode: 'ball' as const, r: 14, spread: 0.7 };

// ── Step 1: methane burning ────────────────────────────────────────────────
function burning(): Entities {
	return {
		ch4: molecule(160, 130, 'methane', SMALL),
		plus1: text(260, 130, '+', { size: 28 }),
		o2a: molecule(340, 130, 'oxygen', SMALL),
		o2b: molecule(450, 130, 'oxygen', SMALL),
		down: segment(400, 185, 400, 245, { arrow: 'end', width: 3, tone: 'accent' }),
		co2: molecule(200, 300, 'carbon-dioxide', SMALL),
		plus2: text(330, 300, '+', { size: 28 }),
		h2oa: molecule(430, 300, 'water', SMALL),
		h2ob: molecule(560, 300, 'water', SMALL),
		heat: text(680, 200, '890 kJ of heat', { size: 20, tone: 'error' }),
		heat2: text(680, 228, 'per mole of $\\ce{CH4}$', { size: 16 }),
		ask: text(400, 405, 'Breaking bonds or making bonds?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: pull H–H apart ─────────────────────────────────────────────────
function pullApart(revealed: boolean): Entities {
	const out: Entities = {
		hh: molecule(
			220,
			230,
			{
				els: ['H', 'H'],
				xy: revealed ? [-90, 0, 90, 0] : [-22, 0, 22, 0],
				bonds: [0, 1, revealed ? 0 : 1]
			},
			{ mode: 'ball', r: 20, label: revealed ? '2 separate H atoms' : 'H–H molecule' }
		),
		axis: segment(440, 410, 440, 60, { arrow: 'end', width: 2.5 }),
		axisL: text(452, 44, 'Enthalpy, H', { size: 16, tone: 'muted', anchor: 'start' }),
		lo: segment(480, 330, 620, 330, { width: 4 }),
		loL: text(550, 354, '$\\ce{H2}$', { size: 17 }),
		hi: segment(560, 150, 720, 150, { width: 4 }),
		hiL: text(640, 126, '2 H atoms', { size: 17 })
	};
	if (revealed) Object.assign(out, arrow('up', 600, 330, 150, '+436 kJ/mol', 1, 'error'));
	else out.ask = text(600, 240, '?', { size: 40, tone: 'unknown' });
	return out;
}

// ── Step 3: H2 + Cl2 → 2HCl ────────────────────────────────────────────────
const S = 0.33;
const Y_R = 300;
const Y_A = Y_R - 678 * S; // 76
const Y_P = Y_R + 184 * S; // 361

const HCL_XY = [
	[-25, -70, 25, -70, -35, 60, 35, 60],
	[-120, -80, 120, -80, -120, 60, 120, 60],
	[-110, -35, 110, -35, -110, 35, 110, 35]
];
const HCL_BONDS = [
	[0, 1, 1, 2, 3, 1, 0, 2, 0, 1, 3, 0],
	[0, 1, 0, 2, 3, 0, 0, 2, 0, 1, 3, 0],
	[0, 1, 0, 2, 3, 0, 0, 2, 1, 1, 3, 1]
];
const STAGE_TEXT = [
	'Stage 0: H–H and Cl–Cl molecules',
	'Stage 1: every bond broken',
	'Stage 2: new H–Cl bonds made'
];

function hcl(stage: number, x = 220, y = 230): Entities {
	return {
		hcl: molecule(
			x,
			y,
			{ els: ['H', 'H', 'Cl', 'Cl'], xy: HCL_XY[stage]!, bonds: HCL_BONDS[stage]! },
			{ mode: 'ball', r: 20 }
		)
	};
}

function ladder(stage: number): Entities {
	const out: Entities = {
		axis: segment(440, 410, 440, 50, { arrow: 'end', width: 2.5 }),
		axisL: text(452, 34, 'Enthalpy, H', { size: 16, tone: 'muted', anchor: 'start' }),
		rLv: segment(470, Y_R, 560, Y_R, { width: 4 }),
		rL: text(515, Y_R + 22, '$\\ce{H2 + Cl2}$', { size: 17 })
	};
	if (stage >= 1) {
		out.aLv = segment(520, Y_A, 660, Y_A, { width: 4 });
		out.aL = text(600, Y_A - 22, '$\\ce{2H + 2Cl}$', { size: 17 });
		Object.assign(out, arrow('brk', 545, Y_R, Y_A, '+678', -1, 'error'));
	}
	if (stage >= 2) {
		out.pLv = segment(620, Y_P, 740, Y_P, { width: 4 });
		out.pL = text(680, Y_P + 22, '$\\ce{2HCl}$', { size: 17 });
		out.guide = segment(560, Y_R, 770, Y_R, { width: 1.5, dashed: true, tone: 'muted' });
		Object.assign(out, arrow('mk', 640, Y_A, Y_P, '−862', 1, 'result'));
		Object.assign(out, arrow('dh', 762, Y_R, Y_P, 'ΔH = −184', -1));
	}
	return out;
}

function stages(stage: number) {
	const s = Math.max(0, Math.min(2, Math.round(stage)));
	const metrics = [
		{ in: '?', out: '?', dh: '?' },
		{ in: '678 kJ/mol', out: '?', dh: '?' },
		{ in: '678 kJ/mol', out: '862 kJ/mol', dh: '−184 kJ/mol' }
	][s]!;
	return {
		scene: {
			entities: {
				...hcl(s),
				stage: text(220, 390, STAGE_TEXT[s]!, { size: 17 }),
				...ladder(s)
			}
		},
		metrics
	};
}

// ── Step 4: broken − made ──────────────────────────────────────────────────
function brokenMade(): Entities {
	return {
		bt: table(
			40,
			70,
			[
				['Bond', 'kJ/mol'],
				['H–H', '436'],
				['Cl–Cl', '242'],
				['H–Cl', '431']
			],
			{ colW: [140, 120] }
		),
		...hcl(2, 170, 330),
		work: panel(
			400,
			70,
			370,
			[
				'Broken: H–H + Cl–Cl',
				'$436 + 242 = 678$ kJ',
				'Made: 2 × H–Cl',
				'$2 \\times 431 = 862$ kJ',
				'$\\Delta H = 678 - 862 = -184$ kJ/mol',
				'Measured: −184.6 kJ/mol'
			],
			{ title: 'Bonds broken − bonds made', size: 18, highlight: 4 }
		)
	};
}

// ── Step 5: methane ────────────────────────────────────────────────────────
function methane(revealed: boolean): Entities {
	const out: Entities = {
		ch4: molecule(90, 110, 'methane', SMALL),
		o2a: molecule(200, 110, 'oxygen', SMALL),
		o2b: molecule(280, 110, 'oxygen', SMALL),
		go: segment(330, 110, 380, 110, { arrow: 'end', width: 3, tone: 'accent' }),
		co2: molecule(470, 110, 'carbon-dioxide', SMALL),
		h2oa: molecule(590, 110, 'water', SMALL),
		h2ob: molecule(690, 110, 'water', SMALL),
		brk: text(190, 200, 'break: 4 C–H and 2 O=O', { size: 17, tone: 'error' }),
		mk: text(590, 200, 'make: 2 C=O and 4 O–H', { size: 17, tone: 'result' }),
		bt: table(
			150,
			250,
			[
				['Bond', 'C–H', 'O=O', 'C=O', 'O–H'],
				['kJ/mol', '410', '496', '805', '460']
			],
			{ colW: [130, 110, 110, 110, 110] }
		)
	};
	if (revealed) {
		out.w1 = text(400, 365, 'Broken: 4 × 410 + 2 × 496 = 2632 kJ', { size: 18 });
		out.w2 = text(400, 400, 'Made: 2 × 805 + 4 × 460 = 3450 kJ, so ΔH = −818 kJ/mol', {
			size: 18,
			tone: 'result'
		});
	}
	return out;
}

// ── Step 6: comparison bars ────────────────────────────────────────────────
function bars(): Entities {
	const rows: [string, number, Tone][] = [
		['Bond enthalpies', 818, 'accent'],
		['Measured (steam)', 802, 'blue'],
		['Measured (liquid water)', 890, 'blue']
	];
	const out: Entities = {};
	rows.forEach(([label, v, tone], i) => {
		const y = 120 + 80 * i;
		out[`bar${i}`] = rect(330, y - 20, v * 0.4, 40, { tone, fill: 0.4, width: 2 });
		out[`barL${i}`] = text(315, y, label, { size: 16, anchor: 'end' });
		out[`barV${i}`] = text(338 + v * 0.4, y, `−${v}`, { size: 17, anchor: 'start', tone });
	});
	out.n1 = text(400, 370, 'Bond enthalpies are averages over many molecules', { size: 17 });
	out.n2 = text(400, 400, 'They give a good estimate, not an exact ΔH', { size: 17 });
	return out;
}

const HCL_DONE = { in: '678 kJ/mol', out: '862 kJ/mol', dh: '−184 kJ/mol' };
const CH4_DONE = { in: '2632 kJ/mol', out: '3450 kJ/mol', dh: '−818 kJ/mol' };

const lesson: LessonInput = {
	id: 'bond-enthalpy',
	title: 'Bond enthalpies: breaking costs, making pays',
	summary:
		'Bonds don’t store energy that bursts out when they break. Pull molecules apart atom by atom, build new ones, and estimate the heat of a flame from a table of bonds.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['hess-law', 'covalent-bonding'],
	metrics: [
		{ key: 'in', label: 'Energy in' },
		{ key: 'out', label: 'Energy out' },
		{ key: 'dh', label: 'ΔH' }
	],
	goals: [
		{ text: 'Explain why breaking a bond always takes energy in', step: 2 },
		{ text: 'Picture a reaction as breaking every bond, then making new ones', step: 3 },
		{ text: 'Calculate ΔH = bonds broken − bonds made', step: 4 },
		{ text: 'Explain why bond enthalpies give only an estimate', step: 6 }
	],
	steps: [
		{
			short: 'Where’s the heat from?',
			chapter: 'problem',
			title: 'Where does a flame’s energy come from?',
			body: [
				'When methane burns, every bond in the methane and oxygen molecules breaks, and the atoms join up again as carbon dioxide and water. For each mole of methane, 890 kJ of heat comes out.',
				'So where does that energy come from: from <b>breaking</b> the old bonds, or from <b>making</b> the new ones?'
			],
			callout: {
				kind: 'concept',
				text: 'A covalent bond is a shared pair of electrons holding two atoms together. Each stick in the pictures is one bond.'
			},
			changes: [
				'+ methane and oxygen molecules',
				'+ carbon dioxide and water molecules',
				'+ the question'
			],
			metrics: { in: '?', out: '?', dh: '?' },
			scene: { entities: burning() }
		},
		{
			short: 'Pull it apart',
			chapter: 'predict',
			title: 'To break a bond, do you put energy in or get it out?',
			body: [
				'The two atoms in a hydrogen molecule are held together: each nucleus is attracted to the shared pair of electrons between them. Now you pull the atoms apart.',
				'To break one mole of H–H bonds, do you put energy in, or does energy come out?'
			],
			revealBody: [
				'You must <b>put energy in</b>: 436 kJ for every mole of H–H bonds. It is like pulling two magnets apart. The atoms attract, so separating them takes work.',
				'Run it backwards and the same 436 kJ comes out: when two H atoms snap together into a bond, energy is released.'
			],
			callout: {
				kind: 'warn',
				text: 'Bonds do not store energy that is let out when they break. Breaking a bond always costs energy. Energy comes out only when new bonds form.'
			},
			changes: [
				'− methane, oxygen, carbon dioxide and water',
				'+ one H–H molecule',
				'+ enthalpy levels for H2 and 2 H atoms',
				'~ (after you answer) the atoms pull apart, 436 kJ/mol up'
			],
			metrics: { in: '?', out: '?', dh: '?' },
			predict: {
				question: 'Breaking 1 mole of H–H bonds…',
				choices: [
					{ text: 'takes energy in', correct: true },
					{
						text: 'gives energy out, because bonds store energy',
						hint: 'Think of two magnets stuck together. Do you get energy out by pulling them apart, or do you have to pull?'
					},
					{
						text: 'takes no energy: the bond falls apart by itself',
						hint: 'The atoms attract each other. Something has to do work to pull them apart.'
					}
				]
			},
			scene: { entities: pullApart(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pullApart(true) },
							metrics: { in: '436 kJ/mol', out: '?', dh: '?' }
						}
					: {}
		},
		{
			short: 'Break, then make',
			chapter: 'explore',
			title: 'Hydrogen and chlorine: take apart, then rebuild',
			body: [
				'Hydrogen and chlorine react to make hydrogen chloride: $\\ce{H2(g) + Cl2(g) -> 2HCl(g)}$. Drag the slider to imagine it in two stages.',
				'First break every bond: one H–H (436 kJ) and one Cl–Cl (242 kJ), <b>678 kJ in</b>. Then let the atoms join as two H–Cl bonds: $2 \\times 431 = $ <b>862 kJ out</b>. More comes out than went in.'
			],
			callout: {
				kind: 'concept',
				text: 'The bond enthalpy is the energy needed to break one mole of a bond, with everything as a gas. H–H is 436 kJ/mol.'
			},
			changes: [
				'− the single H–H molecule',
				'+ H2 and Cl2 that come apart and rejoin',
				'+ enthalpy ladder',
				'+ slider for the stage'
			],
			metrics: stages(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'stage', label: 'Stage', min: 0, max: 2, step: 1, value: 0 }]
			},
			scene: stages(0).scene,
			live: (v) => stages(Number(v.stage))
		},
		{
			short: 'Broken minus made',
			chapter: 'derive',
			title: 'ΔH = bonds broken − bonds made',
			body: [
				'Energy in for breaking, minus energy out for making: <b>ΔH = bonds broken − bonds made</b>. Here $678 - 862 = -184$ kJ/mol. Negative, so the reaction is exothermic, because the H–Cl bonds are stronger, together, than the bonds they replaced.',
				'Why can we pretend the reaction goes through loose atoms? Hess’s law: ΔH depends only on the start and the finish, so the route through atoms gives the same answer. The measured value is −184.6 kJ/mol.'
			],
			callout: {
				kind: 'insight',
				text: 'A reaction is exothermic when the new bonds are stronger, in total, than the old ones. The energy comes from making bonds, not from breaking them.'
			},
			changes: ['− slider and ladder', '+ bond table', '+ broken − made working'],
			metrics: HCL_DONE,
			scene: { entities: brokenMade() }
		},
		{
			short: 'Burning methane',
			chapter: 'technique',
			title: 'Your turn: estimate ΔH for burning methane',
			body: [
				'Count the bonds in $\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)}$. Methane has 4 C–H bonds and each oxygen molecule has one O=O. Carbon dioxide has 2 C=O bonds and each water molecule has 2 O–H.',
				'Use the table to find ΔH = bonds broken − bonds made.'
			],
			revealBody: [
				'Broken: $4 \\times 410 + 2 \\times 496 = 2632$ kJ. Made: $2 \\times 805 + 4 \\times 460 = 3450$ kJ. So $\\Delta H = 2632 - 3450 = $ <b>−818 kJ/mol</b>. The strong C=O and O–H bonds pay back much more than it cost to break methane and oxygen apart.'
			],
			changes: [
				'− hydrogen chloride picture and working',
				'+ methane burning, with its bonds counted',
				'+ bond table',
				'~ (after you answer) the working'
			],
			metrics: { in: '?', out: '?', dh: '?' },
			interact: {
				kind: 'input',
				prompt: 'ΔH in kJ/mol (include the sign)',
				answer: -818,
				tolerance: 1,
				hints: [
					{
						values: [818],
						text: 'Right size. More energy comes out making bonds than goes in breaking them, so ΔH is negative.'
					},
					{ values: [6082, -6082], text: 'Don’t add the two totals. ΔH = broken − made.' },
					{
						values: [2632, -2632, 3450, -3450],
						text: 'That is one of the totals. Now take made away from broken.'
					}
				],
				otherHint: 'Broken: 4 × 410 + 2 × 496. Made: 2 × 805 + 4 × 460. ΔH = broken − made.'
			},
			scene: { entities: methane(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: methane(true) }, metrics: CH4_DONE } : {}
		},
		{
			short: 'Only an estimate',
			chapter: 'insight',
			title: 'Why −818 and not −890?',
			body: [
				'Our estimate is −818 kJ/mol, but measurements give −802 with steam and −890 with liquid water. Why the difference?',
				'A bond enthalpy is an <b>average</b>. A C–H bond in methane is not quite the same as one in ethanol, and even the four C–H bonds of methane need different amounts of energy to break, one after another. Bond enthalpies are also for gases, so they say nothing about the 88 kJ released when the steam condenses.'
			],
			callout: {
				kind: 'tip',
				text: 'Use bond enthalpies to estimate. For exact values, chemists use measured enthalpies of formation, the next lesson.'
			},
			changes: ['− molecules and table', '+ bars comparing the estimate with measured values'],
			metrics: { in: '2632 kJ/mol', out: '3450 kJ/mol', dh: '−818 kJ/mol (estimate)' },
			scene: { entities: bars() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Breaking a bond always takes energy in</b>; making a bond gives the same energy out.</li><li>Bond enthalpy: energy to break 1 mol of a bond, everything as a gas.</li><li>Picture a reaction as breaking every bond, then making new ones. By Hess’s law this route gives the same ΔH.</li><li><b>ΔH = bonds broken − bonds made.</b> Exothermic when the new bonds are stronger overall.</li><li>Bond enthalpies are averages, so the answer is an estimate.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: enthalpies of formation and combustion, measured values that give exact ΔH for almost any reaction.'
			},
			changes: ['− bars', '+ hydrogen chloride ladder', '+ the rule'],
			metrics: HCL_DONE,
			scene: {
				entities: {
					...hcl(2),
					...ladder(2),
					rule: text(220, 390, 'ΔH = bonds broken − bonds made', { size: 18, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Estimate ΔH for $\\ce{2H2(g) + O2(g) -> 2H2O(g)}$ in kJ/mol (include the sign). Bond enthalpies: H–H 436, O=O 496, O–H 460 kJ/mol.',
			answer: -472,
			tolerance: 1,
			unit: 'kJ/mol',
			explain:
				'Broken: $2 \\times 436 + 496 = 1368$. Made: $4 \\times 460 = 1840$. ΔH $= 1368 - 1840 = -472$ kJ/mol.'
		},
		{
			kind: 'choice',
			question: 'A reaction is exothermic when…',
			choices: [
				{ text: 'the bonds made are stronger overall than the bonds broken', correct: true },
				{ text: 'more bonds are broken than made' },
				{ text: 'the bonds broken are stronger overall than the bonds made' }
			],
			explain:
				'Making the bonds gives out more energy than breaking the old ones takes in, so ΔH is negative.'
		},
		{
			kind: 'choice',
			question:
				'A bond-enthalpy estimate differs a little from the measured ΔH. The main reason is…',
			choices: [
				{ text: 'bond enthalpies change sign in a reaction' },
				{ text: 'bond enthalpies are averages over many molecules', correct: true },
				{ text: 'breaking bonds gives energy out' }
			],
			explain:
				'A C–H bond in methane is not exactly the same as one in ethanol; tables give an average.'
		}
	]
};

export default lesson;
