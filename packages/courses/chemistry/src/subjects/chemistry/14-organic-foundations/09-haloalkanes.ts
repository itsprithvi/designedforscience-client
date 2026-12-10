import type { Entity } from '@dfs/engine';
import { glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { arc, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/09-haloalkanes.md
 * Pauling C 2.5, Cl 3.0, Br 2.8, I 2.5. Bond enthalpies (A Level data booklet,
 * the source of 11-thermodynamics/04-bond-enthalpy): C–Cl 340, C–Br 280,
 * C–I 240, C–F 485 kJ/mol. SN2 and SN1 are each one molecule whose atoms
 * slide between stages. `curly()` is built from an `arc` (as in nucleophilic-addition).
 */

type Entities = Record<string, Entity>;
type XY = [number, number];

const rad = (a: number) => (a * Math.PI) / 180;
const at = (o: XY, a: number, d: number): XY => [
	o[0] + d * Math.cos(rad(a)),
	o[1] - d * Math.sin(rad(a))
];

/** A full curly arrow from (ax, ay) to (bx, by), bulging h to the right of travel. */
function curly(ax: number, ay: number, bx: number, by: number, h: number): Entity {
	const mx = (ax + bx) / 2;
	const my = (ay + by) / 2;
	const dx = bx - ax;
	const dy = by - ay;
	const d = Math.hypot(dx, dy);
	const nx = -dy / d;
	const ny = dx / d;
	const a = Math.abs(h);
	const s = Math.sign(h) || 1;
	const r = (d * d) / 4 / (2 * a) + a / 2;
	const cx = mx + nx * s * (a - r);
	const cy = my + ny * s * (a - r);
	const ang = (x: number, y: number) => (Math.atan2(-(y - cy), x - cx) * 180) / Math.PI;
	const norm = (t: number) => ((t % 360) + 360) % 360;
	const a0 = ang(ax, ay);
	const a1 = ang(bx, by);
	const ap = ang(mx + nx * h, my + ny * h);
	const ccw = norm(ap - a0) < norm(a1 - a0);
	const sweep = ccw ? norm(a1 - a0) : -norm(a0 - a1);
	return arc(cx, cy, r, a0, a0 + sweep, { arrow: true, tone: 'accent' });
}

// ── Steps 1 and 3: the silver nitrate tubes ────────────────────────────────
const TUBES: { x: number; name: string; ppt: string; colour: string; amount: number }[] = [
	{ x: 200, name: '1-chlorobutane', ppt: 'AgCl, white', colour: '#d9d9d9', amount: 0.08 },
	{ x: 400, name: '1-bromobutane', ppt: 'AgBr, cream', colour: '#ecd9a0', amount: 0.4 },
	{ x: 600, name: '1-iodobutane', ppt: 'AgI, yellow', colour: '#f0cc2e', amount: 0.8 }
];
const ORDER: [string, 'muted' | 'ink' | 'result'][] = [
	['last, very slowly', 'muted'],
	['second', 'ink'],
	['first', 'result']
];

function tubes(stage: 'q' | 'names' | 'done'): Entities {
	const out: Entities = {
		bath: rect(120, 230, 560, 80, { tone: 'blue', fill: 0.12 }),
		bathL: text(300, 290, 'water bath, 50 °C', { size: 14, tone: 'blue' })
	};
	TUBES.forEach((t, i) => {
		out[`tube${i}`] = glass('tube', t.x, 300, {
			fill: 0.5,
			liquid: '#9fb7d6',
			liquidAlpha: 0.5,
			solid: stage === 'done' ? t.amount : 0,
			solidColor: t.colour
		});
		out[`name${i}`] = text(t.x, 340, t.name, { size: 17 });
		out[`sub${i}`] =
			stage === 'q'
				? text(t.x, 370, '?', { size: 22, tone: 'unknown' })
				: text(t.x, 370, t.ppt, { size: 16, tone: 'muted' });
		if (stage === 'done')
			out[`ord${i}`] = text(t.x, 400, ORDER[i]![0], { size: 16, tone: ORDER[i]![1] });
	});
	return out;
}

// ── Step 2: the C–X bond ───────────────────────────────────────────────────
const HAL: Record<string, { lines: string[]; polar: boolean; bond: number }> = {
	Cl: { lines: ['C 2.5, Cl 3.0: difference 0.5', 'C is δ+'], polar: true, bond: 340 },
	Br: { lines: ['C 2.5, Br 2.8: difference 0.3', 'C is δ+'], polar: true, bond: 280 },
	I: { lines: ['C 2.5, I 2.5: difference 0.0', 'hardly polar at all'], polar: false, bond: 240 }
};
function halScene(x: string) {
	const h = HAL[x] ? x : 'Cl';
	const d = HAL[h]!;
	const C: XY = [220, 230];
	const spec: MoleculeSpec = {
		els: ['C', 'H', 'H', 'H', h],
		xy: [C, at(C, 90, 65), at(C, 180, 65), at(C, 270, 65), [310, 230] as XY].flat(),
		bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1]
	};
	return {
		scene: {
			entities: {
				cx: molecule(0, 0, spec, {
					mode: 'letters',
					...(d.polar ? { charges: ['δ+', '', '', '', 'δ−'], chargeAngles: [45, 0, 0, 0, 45] } : {})
				}),
				nu: molecule(
					0,
					0,
					{ els: ['O', 'H'], xy: [90, 150, 30, 150], bonds: [0, 1, 1] },
					{
						mode: 'letters',
						charges: ['−', ''],
						chargeAngles: [135, 0],
						lonePairs: [0, 90, 0, 270, 0, 330]
					}
				),
				a1: curly(110, 164, 206, 220, -22),
				card: panel(450, 110, 320, [...d.lines, `bond enthalpy ${d.bond} kJ/mol`], {
					title: 'The C–X bond',
					size: 18,
					highlight: 2
				})
			}
		},
		metrics: { bond: `${d.bond} kJ/mol`, rate: '?', mech: '?' }
	};
}

// ── Step 4: bond strength ──────────────────────────────────────────────────
function strengthScene(): Entities {
	const out: Entities = {
		tab: table(
			90,
			100,
			[
				['Bond', 'EN difference', 'kJ/mol', 'Order'],
				['C–Cl', '0.5', '340', 'slowest'],
				['C–Br', '0.3', '280', 'middle'],
				['C–I', '0.0', '240', 'fastest']
			],
			{ colW: [110, 170, 120, 130], size: 17, highlightRow: 3 }
		)
	};
	(
		[
			['C–Cl', 340],
			['C–Br', 280],
			['C–I', 240]
		] as [string, number][]
	).forEach(([n, v], i) => {
		const y = 300 + 40 * i;
		out[`bl${i}`] = text(245, y, `${n} ${v}`, { size: 17, anchor: 'end' });
		out[`bar${i}`] = rect(260, y - 12, v, 24, { tone: i === 2 ? 'result' : 'muted', fill: 0.3 });
	});
	return out;
}

// ── Step 5: SN2 ────────────────────────────────────────────────────────────
type SN2 = 'start' | 'half' | 'end';
function sn2Mol(stage: SN2, dx = 0) {
	const C: XY = [330 + dx, 230];
	const hA =
		stage === 'start' ? [110, 215, 265] : stage === 'half' ? [90, 250, 290] : [70, 325, 275];
	const br: XY = [(stage === 'start' ? 420 : stage === 'half' ? 440 : 470) + dx, 230];
	const o: XY = [(stage === 'start' ? 150 : stage === 'half' ? 230 : 260) + dx, 230];
	const ho: XY = [o[0] - 60, 230];
	const half = stage === 'half';
	const spec: MoleculeSpec = {
		els: ['C', 'H', 'H', 'H', 'Br', 'O', 'H'],
		xy: [C, ...hA.map((a) => at(C, a, 62)), br, o, ho].flat(),
		bonds: [
			0,
			1,
			1,
			0,
			2,
			1,
			0,
			3,
			1,
			0,
			4,
			stage === 'end' ? 0 : 1,
			5,
			6,
			1,
			0,
			5,
			stage === 'start' ? 0 : 1
		]
	};
	return molecule(0, 0, spec, {
		mode: 'letters',
		bondStyles: ['', 'wedge', 'hash', half ? 'dashed' : '', '', half ? 'dashed' : ''],
		charges:
			stage === 'start'
				? ['', '', '', '', '', '−', '']
				: half
					? ['', '', '', '', 'δ−', 'δ−', '']
					: ['', '', '', '', '−', '', ''],
		chargeAngles: [0, 0, 0, 0, 45, 135, 0],
		lonePairs: stage === 'end' ? [5, 90, 5, 270] : [5, 90, 5, 0, 5, 270]
	});
}
const sn2Arrows = (dx = 0): Entities => ({
	a1: curly(172 + dx, 222, 316 + dx, 220, -26),
	a2: curly(372 + dx, 222, 410 + dx, 216, -10)
});

function sn2Scene(stage: string) {
	const st = stage === 'half' || stage === 'end' ? stage : 'start';
	const ents: Entities = { sn2: sn2Mol(st) };
	if (st === 'start') Object.assign(ents, sn2Arrows());
	if (st === 'half') {
		ents.ts = text(330, 130, '‡', { size: 30 });
		ents.tsL = text(330, 340, 'transition state', { size: 18 });
	}
	ents.card = panel(
		530,
		90,
		240,
		['one step', 'rate = k[RBr][$\\ce{OH-}$]', '2 particles in the step', 'turns inside out'],
		{ title: 'SN2', size: 17, highlight: 1 }
	);
	return {
		scene: { entities: ents },
		metrics: { bond: 'C–Br 280 kJ/mol', rate: 'k[RBr][OH⁻]', mech: 'SN2' }
	};
}

// ── Step 6: SN1 ────────────────────────────────────────────────────────────
type SN1 = 'start' | 'cat' | 'prod';
function sn1Mol(stage: SN1) {
	const C: XY = [220, 230];
	const flat = stage === 'cat';
	const me = (flat ? [90, 210, 330] : [90, 180, 270]).map((a) => at(C, a, 80));
	const br: XY = stage === 'start' ? [305, 230] : [420, 150];
	const o: XY = stage === 'prod' ? [305, 230] : [560, 230];
	const h: XY = [o[0] + 42, 230];
	const spec: MoleculeSpec = {
		els: ['C', 'C', 'C', 'C', 'Br', 'O', 'H'],
		xy: [C, ...me, br, o, h].flat(),
		bonds: [
			0,
			1,
			1,
			0,
			2,
			1,
			0,
			3,
			1,
			0,
			4,
			stage === 'start' ? 1 : 0,
			5,
			6,
			1,
			0,
			5,
			stage === 'prod' ? 1 : 0
		]
	};
	return molecule(0, 0, spec, {
		mode: 'letters',
		atomLabels: ['C', '$\\ce{CH3}$', '$\\ce{H3C}$', '$\\ce{CH3}$', 'Br', 'O', 'H'],
		charges:
			stage === 'start'
				? ['', '', '', '', '', '−', '']
				: stage === 'cat'
					? ['+', '', '', '', '−', '−', '']
					: ['', '', '', '', '−', '', ''],
		chargeAngles: [45, 0, 0, 0, 45, 135, 0],
		lonePairs:
			stage === 'start'
				? [5, 90, 5, 180, 5, 270]
				: stage === 'cat'
					? [4, 0, 4, 90, 4, 180, 4, 270, 5, 90, 5, 180, 5, 270]
					: [4, 0, 4, 90, 4, 180, 4, 270, 5, 90, 5, 270]
	});
}

function sn1Scene(stage: string) {
	const st = stage === 'cat' || stage === 'prod' ? stage : 'start';
	const ents: Entities = { sn1: sn1Mol(st) };
	if (st === 'start') ents.b1 = curly(262, 222, 297, 214, -10);
	if (st === 'cat') ents.b2 = curly(538, 236, 240, 226, 44);
	ents.card = panel(
		470,
		262,
		300,
		[
			'step 1 (slow): C–Br breaks',
			'step 2 (fast): $\\ce{OH-}$ adds',
			'rate = k[RBr]',
			'1 particle in the slow step'
		],
		{ title: 'SN1', size: 16, lineH: 30, highlight: 2 }
	);
	return {
		scene: { entities: ents },
		metrics: { bond: 'C–Br 280 kJ/mol', rate: 'k[RBr]', mech: 'SN1' }
	};
}

// ── Step 7: primary or tertiary ────────────────────────────────────────────
function routeScene(which: string) {
	const tert = which === 'tert';
	const h2 = tert ? 80 : 160;
	return {
		scene: {
			entities: {
				r1: rect(150, 330 - 80, 60, 80, { tone: 'blue', fill: 0.35 }),
				r2: rect(260, 330 - h2, 60, h2, { tone: 'blue', fill: 0.35 }),
				base: segment(120, 330, 360, 330),
				x1: text(180, 355, '0.10', { size: 16 }),
				x2: text(290, 355, '0.20', { size: 16 }),
				xl: text(235, 385, 'mol/dm³ $\\ce{OH-}$', { size: 16, tone: 'muted' }),
				rl: text(235, 140, tert ? 'rate × 1' : 'rate × 2', {
					size: 20,
					tone: tert ? 'muted' : 'result'
				}),
				name: text(235, 100, tert ? '2-bromo-2-methylpropane' : '1-bromobutane', { size: 17 }),
				card: panel(
					420,
					90,
					350,
					tert
						? [
								'tertiary: three alkyl groups on C',
								'$\\ce{CH3}$ groups block the back',
								'tertiary carbocation: stable',
								'→ SN1'
							]
						: [
								'primary: one alkyl group on C',
								'back of the C is open',
								'primary carbocation: unstable',
								'→ SN2'
							],
					{ title: tert ? 'Tertiary' : 'Primary', size: 17, highlight: 3 }
				)
			}
		},
		metrics: tert
			? { bond: 'C–Br 280 kJ/mol', rate: 'k[RBr]', mech: 'SN1' }
			: { bond: 'C–Br 280 kJ/mol', rate: 'k[RBr][OH⁻]', mech: 'SN2' }
	};
}

const RULES = [
	'C–X: δ+ carbon, nucleophile attacks',
	'Rate: C–I > C–Br > C–Cl',
	'Weaker bond, faster reaction',
	'SN2: one step, rate = k[RBr][$\\ce{OH-}$]',
	'SN1: carbocation, rate = k[RBr]',
	'Primary → SN2; tertiary → SN1'
];

const lesson: LessonInput = {
	id: 'haloalkanes',
	title: 'Haloalkanes: SN1 and SN2',
	summary:
		'Three almost identical liquids drop their silver precipitates at very different speeds. The answer is the weakest bond, and the way the molecule lets it go.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['curly-arrows', 'reaction-mechanisms'],
	metrics: [
		{ key: 'bond', label: 'C–X bond' },
		{ key: 'rate', label: 'Rate' },
		{ key: 'mech', label: 'Mechanism' }
	],
	goals: [
		{
			text: 'Explain why the carbon of a C–X bond attracts nucleophiles: nucleophilic substitution',
			step: 2
		},
		{ text: 'Use bond enthalpies to explain the rate order C–I > C–Br > C–Cl', step: 4 },
		{ text: 'Describe the one-step SN2 mechanism and its rate equation', step: 5 },
		{
			text: 'Describe the two-step SN1 mechanism through a carbocation and its rate equation',
			step: 6
		},
		{
			text: 'Decide which mechanism a primary or tertiary haloalkane follows, and why',
			step: 7
		}
	],
	steps: [
		{
			short: 'Three precipitates',
			chapter: 'problem',
			title: 'Which tube clouds over first?',
			body: [
				'Add a few drops of three haloalkanes to warm silver nitrate solution mixed with ethanol: 1-chlorobutane, 1-bromobutane and 1-iodobutane. Water slowly swaps the halogen off as a halide ion, which meets the silver ions and makes a cloudy precipitate.',
				'The three molecules differ only in their halogen atom. <b>Which tube clouds over first?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Ethanol is flammable, so the tubes are warmed in a water bath, never over a flame. Wear goggles; silver nitrate stains skin.'
			},
			changes: ['+ three tubes of silver nitrate', '+ a warm water bath', '+ three haloalkanes'],
			metrics: { bond: '?', rate: '?', mech: '?' },
			scene: { entities: tubes('q') }
		},
		{
			short: 'A polar C–X bond',
			chapter: 'explore',
			title: 'A δ+ carbon for a nucleophile',
			body: [
				'Halogens are usually more electronegative than carbon, so in a C–X bond the carbon is <b>δ+</b>. A nucleophile, such as $\\ce{OH-}$ or a water molecule, sends a lone pair to that carbon, and the halogen leaves as a halide ion: $\\ce{CH3Br + OH- -> CH3OH + Br-}$.',
				'One group swaps for another, started by a nucleophile: <b>nucleophilic substitution</b>. Use the switch to compare chlorine, bromine and iodine.'
			],
			callout: {
				kind: 'tip',
				text: 'The halide that leaves takes the C–X pair with it. A group that leaves this way is called the leaving group.'
			},
			changes: [
				'− the tubes',
				'+ a halomethane and a hydroxide ion',
				'+ a switch: Cl, Br, I',
				'+ bond card'
			],
			metrics: halScene('Cl').metrics,
			interact: {
				kind: 'toggle',
				key: 'x',
				label: 'Halogen',
				value: 'Cl',
				options: [
					{ value: 'Cl', label: 'Cl' },
					{ value: 'Br', label: 'Br' },
					{ value: 'I', label: 'I' }
				]
			},
			scene: halScene('Cl').scene,
			live: (v) => halScene(String(v.x))
		},
		{
			short: 'Which is fastest?',
			chapter: 'predict',
			title: 'Which haloalkane reacts fastest?',
			body: [
				'You have two clues: chlorine makes the most polar bond, with the biggest δ+ on carbon, while iodine makes the weakest bond. Which haloalkane gives its precipitate first?'
			],
			revealBody: [
				'<b>1-iodobutane, by far.</b> Its yellow silver iodide appears first, cream silver bromide follows, and white silver chloride forms only very slowly. The order matches bond strength, not polarity.'
			],
			callout: {
				kind: 'insight',
				text: 'The same test tells you which halogen a haloalkane contains, from the colour of the precipitate.'
			},
			changes: [
				'− the molecules and card',
				'+ the three tubes again, with precipitate names',
				'~ (after you answer) precipitates appear'
			],
			metrics: { bond: '?', rate: '?', mech: '?' },
			predict: {
				question: 'Which gives its precipitate first?',
				choices: [
					{
						text: '1-chlorobutane: the most polar bond attracts the nucleophile best',
						hint: 'Polarity helps the nucleophile find the carbon, but the C–X bond still has to break. Which bond is easiest to break?'
					},
					{
						text: '1-bromobutane: in the middle on both counts',
						hint: 'Look at the extremes: which bond needs the least energy to break?'
					},
					{ text: '1-iodobutane: the C–I bond is the weakest', correct: true }
				]
			},
			scene: { entities: tubes('names') },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: tubes('done') },
							metrics: { bond: 'C–I fastest', rate: '?', mech: '?' }
						}
					: {}
		},
		{
			short: 'Bond strength wins',
			chapter: 'derive',
			title: 'Breaking the bond is the hard part',
			body: [
				'Every nucleophilic substitution must break the C–X bond. C–I needs only 240 kJ/mol, C–Br 280, C–Cl 340. The less energy the bond needs, the more collisions can break it, and <b>the faster the reaction</b>.',
				'Polarity points the other way, yet C–I still wins. So bond enthalpy, not polarity, controls the rate here.'
			],
			callout: {
				kind: 'insight',
				text: 'The C–F bond (485 kJ/mol) is so strong that fluoroalkanes hardly react at all. That is why fluorine compounds are used in non-stick pans.'
			},
			changes: ['− the tubes', '+ table of polarity and bond enthalpy', '+ bond-enthalpy bars'],
			metrics: { bond: 'C–I 240 kJ/mol', rate: '?', mech: '?' },
			scene: { entities: strengthScene() }
		},
		{
			short: 'SN2: one step',
			chapter: 'explore',
			title: 'In from the back, out the front',
			body: [
				'The hydroxide ion attacks the δ+ carbon <b>from the back</b>, opposite the bromine, where it is not pushed away by the bromine’s electrons. As the O–C bond forms, the C–Br bond breaks, all in <b>one step</b>.',
				'Both the haloalkane and the hydroxide take part in that one step, so the rate depends on both: rate = k[RBr][$\\ce{OH-}$]. This is <b>SN2</b>: substitution, nucleophilic, 2 particles in the slow step.'
			],
			callout: {
				kind: 'concept',
				text: 'Halfway, the carbon is partly bonded to both O and Br, with its three H atoms flat. Then the umbrella flips, like one blown inside out by the wind.'
			},
			changes: [
				'− the table and bars',
				'+ bromomethane and a hydroxide ion',
				'+ a switch: start, halfway, end',
				'+ SN2 card'
			],
			metrics: sn2Scene('start').metrics,
			interact: {
				kind: 'toggle',
				key: 'stage',
				label: 'Stage',
				value: 'start',
				options: [
					{ value: 'start', label: 'Start' },
					{ value: 'half', label: 'Halfway' },
					{ value: 'end', label: 'End' }
				]
			},
			scene: sn2Scene('start').scene,
			live: (v) => sn2Scene(String(v.stage))
		},
		{
			short: 'SN1: two steps',
			chapter: 'explore',
			title: 'Let go first, then catch',
			body: [
				'Here the carbon carries three bulky $\\ce{CH3}$ groups. First, the C–Br bond breaks <b>on its own</b>, slowly, giving a carbocation and $\\ce{Br-}$. Then the hydroxide joins the C⁺ in a fast second step.',
				'The slow step contains only the haloalkane, so the rate does not depend on the hydroxide at all: rate = k[RBr]. This is <b>SN1</b>: 1 particle in the slow step.'
			],
			callout: {
				kind: 'insight',
				text: 'The flat carbocation can be attacked from either side. If the carbon had four different groups, SN1 would give a 50 : 50 mix of mirror forms.'
			},
			changes: [
				'− the SN2 picture and card',
				'+ 2-bromo-2-methylpropane and a hydroxide ion',
				'+ a switch: start, carbocation, product',
				'+ SN1 card'
			],
			metrics: sn1Scene('start').metrics,
			interact: {
				kind: 'toggle',
				key: 'stage',
				label: 'Stage',
				value: 'start',
				options: [
					{ value: 'start', label: 'Start' },
					{ value: 'cat', label: 'Carbocation' },
					{ value: 'prod', label: 'Product' }
				]
			},
			scene: sn1Scene('start').scene,
			live: (v) => sn1Scene(String(v.stage))
		},
		{
			short: 'Which route?',
			chapter: 'insight',
			title: 'Crowding decides the route',
			body: [
				'A primary haloalkane (one alkyl group on the C–X carbon) has an open back for the nucleophile, and would make an unstable carbocation: it reacts by SN2. A tertiary one (three alkyl groups) has its back blocked by $\\ce{CH3}$ groups but makes a stable carbocation: SN1.',
				'The rate equation tells them apart. Double [$\\ce{OH-}$]: the SN2 rate doubles; the SN1 rate does not change.'
			],
			callout: {
				kind: 'warn',
				text: 'The 1 and 2 in SN1 and SN2 count the particles in the slow step, not the number of steps. SN1 has two steps; SN2 has only one.'
			},
			changes: [
				'− the SN1 picture and card',
				'+ rate bars',
				'+ a switch: primary or tertiary',
				'+ reasons card'
			],
			metrics: routeScene('prim').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Haloalkane',
				value: 'prim',
				options: [
					{ value: 'prim', label: 'Primary' },
					{ value: 'tert', label: 'Tertiary' }
				]
			},
			scene: routeScene('prim').scene,
			live: (v) => routeScene(String(v.kind))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a C–X bond the carbon is δ+; nucleophiles attack it and the halide leaves: <b>nucleophilic substitution</b>.</li><li>Rate C–I > C–Br > C–Cl, following bond enthalpy (240, 280, 340 kJ/mol), not polarity.</li><li><b>SN2</b>: one step, attack from the back, the molecule turns inside out; rate = k[RBr][$\\ce{OH-}$].</li><li><b>SN1</b>: the C–X bond breaks first (slow), then the nucleophile joins the carbocation; rate = k[RBr].</li><li>Primary haloalkanes react by SN2; tertiary by SN1.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: alcohols, the products of these reactions, and how oxidation turns them into aldehydes, ketones and acids.'
			},
			changes: ['− the bars and card', '+ the SN2 picture', '+ recap card'],
			metrics: { bond: 'C–I 240 kJ/mol weakest', rate: 'depends on route', mech: 'SN1 or SN2' },
			scene: {
				entities: {
					sn2: sn2Mol('start', -60),
					...sn2Arrows(-60),
					rules: panel(410, 60, 360, RULES, { title: 'Haloalkanes', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A tertiary haloalkane, 2-bromo-2-methylpropane, reacts with hydroxide ions. What is the rate equation?',
			choices: [
				{ text: 'rate = k[RBr][$\\ce{OH-}$]' },
				{ text: 'rate = k[$\\ce{OH-}$]' },
				{ text: 'rate = k[RBr]', correct: true },
				{ text: 'rate = k[RBr]²' }
			],
			explain:
				'A tertiary haloalkane reacts by SN1: the C–Br bond breaks on its own in the slow step, so only [RBr] appears.'
		},
		{
			kind: 'number',
			question:
				'A primary haloalkane reacts with hydroxide by SN2. You double [RBr] and triple [$\\ce{OH-}$]. By what factor does the rate change?',
			answer: 6,
			unit: 'times',
			explain: 'rate = k[RBr][$\\ce{OH-}$], so the rate goes up $2 \\times 3 = 6$ times.'
		},
		{
			kind: 'choice',
			question: '1-Chlorobutane gives its precipitate more slowly than 1-iodobutane. Why?',
			choices: [
				{ text: 'the C–Cl bond is less polar than C–I' },
				{ text: 'the C–Cl bond is stronger, so it is harder to break', correct: true },
				{ text: 'chlorine atoms are bigger than iodine atoms' },
				{ text: 'chloride ions make no precipitate with silver' }
			],
			explain:
				'C–Cl needs 340 kJ/mol and C–I only 240. Bond enthalpy, not polarity, controls the rate; C–Cl is actually the more polar bond.'
		}
	]
};

export default lesson;
