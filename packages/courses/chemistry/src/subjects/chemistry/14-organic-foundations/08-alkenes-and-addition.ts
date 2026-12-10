import type { Entity } from '@dfs/engine';
import { glass, molecule, orbital, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { arc, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/08-alkenes-and-addition.md
 * The bromine mechanism is one molecule `rx` (C, C, 4 H, Br, Br) whose
 * positions and bonds change, so atoms slide to their new partners.
 * `curly()` is built from an `arc` with an arrowhead (as in nucleophilic-addition).
 *
 * Numbers: π ≈ 610 − 350 = 260 kJ/mol; C₂H₄ + H₂: 1046 − 1170 = −124 kJ/mol
 * (bond enthalpies as in 11-thermodynamics/04-bond-enthalpy).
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

const BROMINE = '#e08a1e';

// ── Step 2: ethene and its π bond ──────────────────────────────────────────
function ethene(c0: XY, c1: XY, order: number): MoleculeSpec {
	const pts: XY[] = [c0, c1, at(c0, 150, 65), at(c0, 210, 65), at(c1, 30, 65), at(c1, 330, 65)];
	return {
		els: ['C', 'C', 'H', 'H', 'H', 'H'],
		xy: pts.flat(),
		bonds: [0, 1, order, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1]
	};
}

function piScene(on: boolean) {
	const lines = [
		'σ bond: along the axis, 350 kJ/mol',
		'π bond: above and below',
		'π ≈ 610 − 350 = 260 kJ/mol',
		'π electrons: exposed, easy to reach'
	];
	const ents: Entities = {
		eth: molecule(0, 0, ethene([195, 220], [265, 220], on ? 2 : 1), { mode: 'letters' }),
		card: panel(450, 110, 320, on ? lines : lines.slice(0, 1), {
			title: 'The C=C bond',
			size: 17,
			...(on ? { highlight: 3 } : {})
		})
	};
	if (on) {
		ents.pA = orbital(195, 220, 'pz', { r: 46, tone: 'blue', alpha: 0.35 });
		ents.pB = orbital(265, 220, 'pz', { r: 46, tone: 'blue', alpha: 0.35 });
	}
	return { scene: { entities: ents }, metrics: { el: '?', inter: '?', prod: on ? '?' : '—' } };
}

// ── Steps 3–4: the bromine mechanism ───────────────────────────────────────
const C0: XY = [195, 300];
const C1: XY = [265, 300];
type Stage = 'approach' | 'step1' | 'step2' | 'product';
function mech(stage: Stage, revealed = true) {
	const H = [at(C0, 150, 65), at(C0, 210, 65), at(C1, 30, 65), at(C1, 330, 65)];
	let br6: XY = [230, 210];
	let br7: XY = [230, 140];
	let bonds = [0, 1, 2, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1, 6, 7, 1, 0, 6, 0, 1, 7, 0];
	let charges: string[] | undefined;
	let lone: number[] = [];
	let chargeAngles = [0, 60, 0, 0, 0, 0, 0, 0];
	if (stage === 'approach' || stage === 'step1') {
		if (revealed) charges = ['', '', '', '', '', '', 'δ+', 'δ−'];
	} else {
		br6 = [C0[0], C0[1] - 72];
		H[0] = at(C0, 160, 65);
		H[1] = at(C0, 220, 65);
		if (stage === 'step2') {
			br7 = [385, 240];
			H[2] = at(C1, 60, 65);
			H[3] = at(C1, 300, 65);
			bonds = [0, 1, 1, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1, 6, 7, 0, 0, 6, 1, 1, 7, 0];
			charges = ['', '+', '', '', '', '', '', '−'];
			lone = [7, 0, 7, 90, 7, 180, 7, 270];
			chargeAngles = [0, 90, 0, 0, 0, 0, 0, 45];
		} else {
			br7 = [C1[0], C1[1] + 72];
			H[2] = at(C1, 20, 65);
			H[3] = at(C1, 320, 65);
			bonds = [0, 1, 1, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1, 6, 7, 0, 0, 6, 1, 1, 7, 1];
		}
	}
	const spec: MoleculeSpec = {
		els: ['C', 'C', 'H', 'H', 'H', 'H', 'Br', 'Br'],
		xy: [C0, C1, ...H, br6, br7].flat(),
		bonds
	};
	return molecule(0, 0, spec, {
		mode: 'letters',
		...(charges ? { charges, chargeAngles } : {}),
		...(lone.length ? { lonePairs: lone } : {})
	});
}

function approachScene(revealed: boolean): Entities {
	return {
		rx: mech('approach', revealed),
		card: panel(
			450,
			110,
			320,
			revealed
				? ['near the π cloud', 'Br–Br pair pushed away', 'near Br: δ+ (an electrophile)']
				: ['two identical atoms', 'no δ+ or δ−'],
			{
				title: revealed ? '$\\ce{Br2}$ near C=C' : '$\\ce{Br2}$ alone',
				size: 18,
				...(revealed ? { highlight: 2 } : {})
			}
		)
	};
}

const MECH: Record<string, string[]> = {
	step1: ['π pair → δ+ Br', 'Br–Br pair → far Br', 'makes C⁺ and $\\ce{Br-}$'],
	step2: ['$\\ce{Br-}$ lone pair → C⁺', 'carbocation: only 3 bonds on C'],
	product: ['1,2-dibromoethane', '$\\ce{C2H4 + Br2 -> C2H4Br2}$']
};

function mechArrows(): Entities {
	return {
		a1: curly(236, 292, 236, 226, 16),
		a2: curly(238, 178, 244, 152, 10)
	};
}

function mechScene(stage: string) {
	const st = (stage === 'step2' || stage === 'product' ? stage : 'step1') as Stage;
	const ents: Entities = { rx: mech(st) };
	if (st === 'step1') Object.assign(ents, mechArrows());
	if (st === 'step2') ents.a3 = curly(362, 236, 284, 298, -14);
	ents.card = panel(450, 90, 320, MECH[st]!, {
		title: 'Electrophilic addition',
		size: 18,
		highlight: MECH[st]!.length - 1
	});
	return {
		scene: { entities: ents },
		metrics: {
			el: 'δ+ Br',
			inter: st === 'step1' ? '—' : 'carbocation',
			prod: st === 'product' ? '$\\ce{CH2BrCH2Br}$' : '?'
		}
	};
}

// ── Step 5: other partners ─────────────────────────────────────────────────
const PARTNERS: Record<string, { eq: string; lines: string[]; m: Record<string, string> }> = {
	br2: {
		eq: '$\\ce{CH2=CH2 + Br2 -> CH2BrCH2Br}$',
		lines: [
			'product: 1,2-dibromoethane',
			'conditions: room temperature',
			'use: the test for a C=C'
		],
		m: { el: 'δ+ Br', inter: 'carbocation', prod: '$\\ce{CH2BrCH2Br}$' }
	},
	h2: {
		eq: '$\\ce{CH2=CH2 + H2 -> CH3CH3}$',
		lines: [
			'product: ethane',
			'conditions: nickel catalyst, about 150 °C',
			'use: hardening vegetable oil into vanaspati',
			'ΔH ≈ −124 kJ/mol from bond enthalpies'
		],
		m: { el: '—', inter: 'none', prod: 'ethane' }
	},
	hbr: {
		eq: '$\\ce{CH2=CH2 + HBr -> CH3CH2Br}$',
		lines: [
			'product: bromoethane',
			'conditions: room temperature',
			'the electrophile: δ+ H of H–Br'
		],
		m: { el: 'δ+ H', inter: 'carbocation', prod: 'bromoethane' }
	},
	steam: {
		eq: '$\\ce{CH2=CH2 + H2O -> CH3CH2OH}$',
		lines: [
			'product: ethanol',
			'conditions: $\\ce{H3PO4}$ catalyst, 300 °C, 60 atm',
			'use: making industrial ethanol'
		],
		m: { el: '$\\ce{H+}$', inter: 'carbocation', prod: 'ethanol' }
	}
};
function partnerScene(k: string) {
	const p = PARTNERS[k] ?? PARTNERS.br2!;
	return {
		scene: {
			entities: {
				eq: text(400, 130, p.eq, { size: 26 }),
				card: panel(140, 180, 520, p.lines, { title: 'Product and conditions', size: 18 })
			}
		},
		metrics: p.m
	};
}

// ── Step 6: propene + HBr ──────────────────────────────────────────────────
function propeneScene(revealed: boolean): Entities {
	const out: Entities = {
		prop: text(240, 150, '$\\ce{CH3-CH=CH2}$', { size: 30 }),
		c2: text(232, 192, 'carbon 2', { size: 15, tone: 'muted' }),
		c1: text(318, 192, 'carbon 1', { size: 15, tone: 'muted' }),
		hbr: text(470, 150, '+ HBr', { size: 26 }),
		down: segment(330, 215, 330, 260, { arrow: 'end' })
	};
	if (revealed) {
		out.pA = text(230, 300, '$\\ce{CH3CHBrCH3}$', { size: 24 });
		out.pAl = text(230, 340, '2-bromopropane: major', { size: 18, tone: 'result' });
		out.pB = text(560, 300, '$\\ce{CH3CH2CH2Br}$', { size: 24 });
		out.pBl = text(560, 340, '1-bromopropane: minor', { size: 18, tone: 'muted' });
	} else out.q = text(330, 300, '?', { size: 40, tone: 'unknown' });
	return out;
}

// ── Step 7: the two carbocations ───────────────────────────────────────────
function cationScene(onC1: boolean) {
	const ents: Entities = {
		cA: text(90, 220, '$\\ce{H3C}$', { size: 22 }),
		cB: text(200, 220, onC1 ? '$\\ce{CH}$' : '$\\ce{CH2}$', { size: 22 }),
		cC: text(310, 220, onC1 ? '$\\ce{CH3}$' : '$\\ce{CH2}$', { size: 22 }),
		bAB: segment(118, 220, 172, 220),
		bBC: segment(230, 220, 282, 220),
		plus: text(onC1 ? 200 : 350, onC1 ? 192 : 196, '+', { size: 22, tone: 'error' }),
		push1: segment(onC1 ? 120 : 235, 240, onC1 ? 165 : 280, 240, {
			arrow: 'end',
			tone: 'blue'
		}),
		kind: text(200, 300, onC1 ? 'secondary carbocation' : 'primary carbocation', {
			size: 19,
			tone: onC1 ? 'result' : 'muted'
		}),
		card: panel(
			420,
			100,
			350,
			onC1
				? [
						'C⁺ has 2 alkyl groups',
						'each pushes electrons towards C⁺',
						'charge spread out: more stable',
						'forms faster → major product'
					]
				: [
						'C⁺ has 1 alkyl group',
						'less help spreading the charge',
						'less stable: forms slowly',
						'→ minor product'
					],
			{ title: onC1 ? 'H⁺ on carbon 1' : 'H⁺ on carbon 2', size: 17, highlight: 3 }
		)
	};
	if (onC1) ents.push2 = segment(280, 240, 235, 240, { arrow: 'end', tone: 'blue' });
	return {
		scene: { entities: ents },
		metrics: onC1
			? { el: 'δ+ H', inter: 'secondary C⁺', prod: '2-bromopropane' }
			: { el: 'δ+ H', inter: 'primary C⁺', prod: '1-bromopropane, minor' }
	};
}

const RULES = [
	'π bond: exposed electrons',
	'Electrophile adds first: carbocation',
	'Then the negative ion adds',
	'Bromine water: orange → colourless',
	'$\\ce{H2}$ (Ni), HBr, steam ($\\ce{H3PO4}$) add too',
	'More stable carbocation → major product'
];

const lesson: LessonInput = {
	id: 'alkenes-and-addition',
	title: 'Alkenes and addition reactions',
	summary:
		'Orange bromine water turns colourless the moment it meets an alkene. Follow two curly arrows to see the double bond open up and grab both bromine atoms.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['curly-arrows', 'sigma-and-pi'],
	metrics: [
		{ key: 'el', label: 'Electrophile' },
		{ key: 'inter', label: 'Middle step' },
		{ key: 'prod', label: 'Product' }
	],
	goals: [
		{ text: 'Explain why the π bond makes alkenes attract electrophiles', step: 2 },
		{
			text: 'Explain how a non-polar $\\ce{Br2}$ molecule becomes an electrophile near a C=C',
			step: 3
		},
		{
			text: 'Draw the mechanism of electrophilic addition of bromine with curly arrows',
			step: 4
		},
		{ text: 'Give the products and conditions for adding $\\ce{H2}$, HBr and steam', step: 5 },
		{
			text: 'Predict the major product of HBr adding to propene from carbocation stability',
			step: 7
		}
	],
	steps: [
		{
			short: 'Orange to colourless',
			chapter: 'problem',
			title: 'Why does one liquid lose its colour?',
			body: [
				'Shake a little orange bromine water with hexane, an alkane: the orange stays. Shake it with cyclohexene, an alkene with a C=C double bond: the colour vanishes in seconds.',
				'Both are hydrocarbons with six carbons. <b>What does the double bond do to the bromine?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Bromine water is dilute, but bromine irritates skin and lungs. Use goggles and gloves, small amounts, and a fume cupboard.'
			},
			changes: ['+ two tubes of bromine water', '+ one shaken with hexane, one with cyclohexene'],
			metrics: { el: '?', inter: '?', prod: '?' },
			scene: {
				entities: {
					tL: glass('tube', 240, 330, { fill: 0.5, liquid: BROMINE, liquidAlpha: 0.6 }),
					tR: glass('tube', 560, 330, { fill: 0.5, liquid: BROMINE, liquidAlpha: 0.06 }),
					lL: text(240, 360, '+ hexane, shaken', { size: 18 }),
					lL2: text(240, 390, 'stays orange', { size: 17, tone: 'muted' }),
					lR: text(560, 360, '+ cyclohexene, shaken', { size: 18 }),
					lR2: text(560, 390, 'colourless in seconds', { size: 17, tone: 'result' }),
					q: text(400, 230, '?', { size: 44, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The exposed π bond',
			chapter: 'explore',
			title: 'A pair of electrons out in the open',
			body: [
				'A C=C double bond is a σ bond along the line between the carbons, plus a π bond made by the sideways overlap of two p orbitals. Switch the π bond on.',
				'The π electrons sit <b>above and below</b> the bond, away from the nuclei, and the π bond is weaker than the σ bond. So the C=C is a rich, exposed pair of electrons: a target for <b>electrophiles</b>, the electron-pair takers.'
			],
			callout: {
				kind: 'insight',
				text: 'Alkanes have only σ bonds, buried between the nuclei. That is why hexane ignored the bromine.'
			},
			changes: ['− the tubes', '+ ethene', '+ a switch: the π bond', '+ bond card'],
			metrics: piScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'pi',
				label: 'Show',
				value: 'sigma',
				options: [
					{ value: 'sigma', label: 'σ only' },
					{ value: 'pi', label: 'σ + π' }
				]
			},
			scene: piScene(false).scene,
			live: (v) => piScene(String(v.pi) === 'pi')
		},
		{
			short: 'Bromine comes close',
			chapter: 'predict',
			title: 'Which bromine atom turns δ+?',
			body: [
				'On its own, $\\ce{Br2}$ is non-polar: two identical atoms share their pair equally. Now it drifts end-on towards the electron-rich C=C. Which bromine atom becomes slightly positive?'
			],
			revealBody: [
				'<b>The near one.</b> The π electrons repel the Br–Br electrons, pushing them towards the far atom. The near Br is left short of electrons, δ+. Now it is an electrophile, ready to take the π pair.'
			],
			callout: {
				kind: 'tip',
				text: 'This is called an induced dipole: the polarity is caused by the neighbour, and it only lasts while the molecules are close.'
			},
			changes: [
				'− the π lobes and card',
				'+ a bromine molecule above the C=C',
				'+ a card',
				'~ (after you answer) δ+ and δ− appear'
			],
			metrics: { el: '?', inter: '?', prod: '?' },
			predict: {
				question: 'Which Br becomes δ+?',
				choices: [
					{
						text: 'The near one: the π electrons push the Br–Br pair away from it',
						correct: true
					},
					{
						text: 'The far one: it is further from the electrons, so it loses some',
						hint: 'Electrons repel electrons. The π cloud pushes the Br–Br pair away, towards the far atom, so the far one gains electrons.'
					},
					{
						text: 'Neither: $\\ce{Br2}$ is non-polar, so it can’t react with ethene',
						hint: 'It is non-polar only on its own. Near the π cloud its electrons get pushed to one end.'
					}
				]
			},
			scene: { entities: approachScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: approachScene(true) },
							metrics: { el: 'δ+ Br', inter: '?', prod: '?' }
						}
					: {}
		},
		{
			short: 'Two curly arrows',
			chapter: 'derive',
			title: 'Electrophilic addition, one arrow at a time',
			body: [
				'Step 1: the π pair moves to the δ+ bromine, making a C–Br bond, and the Br–Br pair moves to the far Br, which leaves as $\\ce{Br-}$. The other carbon has lost its share of the π pair: it has only three bonds and a + charge. It is a <b>carbocation</b>.',
				'Step 2: a lone pair on $\\ce{Br-}$ moves to the C⁺ and makes the second C–Br bond. Two atoms have added across the double bond: an <b>electrophilic addition</b>. Total charge: 0, then +1 and −1, then 0.'
			],
			callout: {
				kind: 'insight',
				text: 'Bromine water’s orange colour comes from $\\ce{Br2}$. Once it has added across the C=C, the product is colourless. That is the test for a C=C bond.'
			},
			changes: [
				'~ (switch) curly arrows, then the carbocation and bromide ion, then the product',
				'+ mechanism card'
			],
			metrics: mechScene('step1').metrics,
			interact: {
				kind: 'toggle',
				key: 'stage',
				label: 'Stage',
				value: 'step1',
				options: [
					{ value: 'step1', label: 'Step 1' },
					{ value: 'step2', label: 'Step 2' },
					{ value: 'product', label: 'Product' }
				]
			},
			scene: mechScene('step1').scene,
			live: (v) => mechScene(String(v.stage))
		},
		{
			short: 'Other partners',
			chapter: 'explore',
			title: 'The same trick with other molecules',
			body: [
				'Many small molecules add across a C=C the same way: one part goes on each carbon and the double bond becomes a single bond. Use the switch to see four of them.',
				'Hydrogen needs a nickel catalyst and heat. Hydrogen bromide adds at room temperature, its δ+ hydrogen acting as the electrophile. Steam needs an acid catalyst, high temperature and pressure.'
			],
			callout: {
				kind: 'concept',
				text: 'Turning liquid oils into solid vanaspati is this reaction: hydrogen adds across some of the C=C bonds in the oil’s long chains.'
			},
			changes: [
				'− the mechanism and card',
				'+ an equation',
				'+ a switch: four partners',
				'+ conditions card'
			],
			metrics: partnerScene('br2').metrics,
			interact: {
				kind: 'toggle',
				key: 'add',
				label: 'Add',
				value: 'br2',
				options: [
					{ value: 'br2', label: 'Br₂' },
					{ value: 'h2', label: 'H₂' },
					{ value: 'hbr', label: 'HBr' },
					{ value: 'steam', label: 'Steam' }
				]
			},
			scene: partnerScene('br2').scene,
			live: (v) => partnerScene(String(v.add))
		},
		{
			short: 'Propene and HBr',
			chapter: 'predict',
			title: 'Which carbon gets the bromine?',
			body: [
				'Propene’s double bond is not the same at both ends: carbon 1 carries two H atoms, carbon 2 carries one H and a $\\ce{CH3}$ group. When HBr adds, the H goes on one carbon and the Br on the other. Where does the Br end up?'
			],
			revealBody: [
				'<b>Mostly on carbon 2</b>, the middle carbon. The main product is 2-bromopropane; only a little 1-bromopropane forms. The next step shows why the two are not made equally.'
			],
			callout: {
				kind: 'tip',
				text: '“Major product” means the one that forms most; “minor” means less. Both form, because both routes are possible.'
			},
			changes: [
				'− the equation and card',
				'+ propene and HBr',
				'~ (after you answer) the two products, major and minor'
			],
			metrics: { el: 'δ+ H', inter: '?', prod: '?' },
			predict: {
				question: 'Where does most of the Br end up?',
				choices: [
					{ text: 'Carbon 2, the middle carbon: 2-bromopropane', correct: true },
					{
						text: 'Carbon 1, the end carbon: 1-bromopropane',
						hint: 'Think about what forms first: the H⁺ adds and leaves a carbocation. Which carbocation is more stable?'
					},
					{
						text: 'Half and half: the two ends are equally likely',
						hint: 'The two routes go through different carbocations, and one is much more stable, so it forms faster.'
					}
				]
			},
			scene: { entities: propeneScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: propeneScene(true) },
							metrics: { el: 'δ+ H', inter: '?', prod: '2-bromopropane' }
						}
					: {}
		},
		{
			short: 'Why that carbon?',
			chapter: 'derive',
			title: 'The more stable carbocation wins',
			body: [
				'The H⁺ adds first and leaves a carbocation. If it goes on carbon 1, the + sits on the middle carbon, which has <b>two</b> alkyl groups ($\\ce{CH3}$ groups) beside it. If it goes on carbon 2, the + sits on an end carbon with only <b>one</b>.',
				'Alkyl groups push electrons a little towards a positive carbon, spreading the charge out. More alkyl groups make a more stable carbocation, which forms faster. So the Br⁻ mostly finds the middle carbon.'
			],
			callout: {
				kind: 'warn',
				text: 'Markovnikov’s rule (“the H goes to the carbon that already has more H atoms”) is a shortcut, not a reason. The reason is the carbocation: H⁺ adds so as to leave the more stable one, with more alkyl groups on the C⁺.'
			},
			changes: [
				'− propene and the products',
				'+ a carbocation',
				'+ a switch: where the H⁺ adds',
				'+ stability card'
			],
			metrics: cationScene(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'where',
				label: 'H⁺ adds to',
				value: 'c1',
				options: [
					{ value: 'c1', label: 'Carbon 1' },
					{ value: 'c2', label: 'Carbon 2' }
				]
			},
			scene: cationScene(true).scene,
			live: (v) => cationScene(String(v.where) !== 'c2')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The C=C π bond is an exposed, electron-rich pair: it attracts <b>electrophiles</b>.</li><li>Near the π cloud, $\\ce{Br2}$ becomes polarised; its δ+ end takes the π pair.</li><li><b>Electrophilic addition</b>: π pair → electrophile, giving a <b>carbocation</b>; then a negative ion adds to the C⁺.</li><li>Bromine water turns from orange to colourless: the test for C=C.</li><li>$\\ce{H2}$ (nickel, 150 °C), HBr and steam ($\\ce{H3PO4}$, 300 °C, 60 atm) add the same way.</li><li>With unsymmetrical alkenes, the route through the <b>more stable carbocation</b> gives the major product.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: haloalkanes, where a δ+ carbon is attacked by nucleophiles in two different ways, SN1 and SN2.'
			},
			changes: ['− the carbocation and card', '+ the bromine mechanism, small', '+ recap card'],
			metrics: { el: 'electrophile', inter: 'carbocation', prod: 'addition product' },
			scene: {
				entities: {
					rx: mech('step1'),
					...mechArrows(),
					rules: panel(360, 60, 410, RULES, { title: 'Addition to alkenes', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which liquid turns orange bromine water colourless?',
			choices: [
				{ text: 'hexane' },
				{ text: 'cyclohexane' },
				{ text: 'ethanol' },
				{ text: 'hex-1-ene', correct: true }
			],
			explain:
				'Hex-1-ene has a C=C double bond, and bromine adds across it. The others have no C=C.'
		},
		{
			kind: 'choice',
			question:
				'Ethene reacts with steam, with an acid catalyst, high temperature and pressure. What forms?',
			choices: [
				{ text: 'ethanol', correct: true },
				{ text: 'ethane' },
				{ text: 'ethanoic acid' },
				{ text: 'ethanal' }
			],
			explain: 'H goes on one carbon and OH on the other: $\\ce{CH2=CH2 + H2O -> CH3CH2OH}$.'
		},
		{
			kind: 'choice',
			question:
				'Hydrogen bromide adds to but-1-ene, $\\ce{CH2=CHCH2CH3}$. What is the main product?',
			choices: [
				{ text: '1-bromobutane' },
				{ text: '2-bromobutane', correct: true },
				{ text: '1,2-dibromobutane' },
				{ text: 'butane' }
			],
			explain:
				'H⁺ adds to carbon 1, leaving the + on carbon 2, which has two alkyl groups beside it: the more stable carbocation. Br⁻ then joins carbon 2.'
		}
	]
};

export default lesson;
