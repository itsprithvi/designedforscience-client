import type { Entity } from '@dfs/engine';
import { burner, glass, molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/10-alcohols.md
 * Oxidation number of a carbon = bonds to O (double counts 2) − bonds to H:
 * ethanol −1, ethanal +1, ethanoic acid +3. Half-equations
 * Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O and C₂H₅OH + H₂O → CH₃COOH + 4H⁺ + 4e⁻,
 * ×2 and ×3: 2Cr₂O₇²⁻ + 3C₂H₅OH + 16H⁺ → 4Cr³⁺ + 3CH₃COOH + 11H₂O.
 * The condenser is built from a `polygon` jacket and a `segment` tube.
 */

type Entities = Record<string, Entity>;
type XY = [number, number];

const rad = (a: number) => (a * Math.PI) / 180;
const at = (o: XY, a: number, d: number): XY => [
	o[0] + d * Math.cos(rad(a)),
	o[1] - d * Math.sin(rad(a))
];

const ORANGE = '#e8861a';
const GREEN = '#3f9a55';

/** Builds a displayed formula: heavy atoms with bonds, then H atoms at given angles. */
class Mol {
	els: string[] = [];
	pts: XY[] = [];
	bonds: number[] = [];
	add(el: string, p: XY, to = -1, order = 1) {
		this.els.push(el);
		this.pts.push(p);
		const i = this.els.length - 1;
		if (to >= 0) this.bonds.push(to, i, order);
		return i;
	}
	h(to: number, ...angles: number[]) {
		return angles.map((a) => this.add('H', at(this.pts[to]!, a, 50), to));
	}
	spec(): MoleculeSpec {
		return { els: this.els, xy: this.pts.flat(), bonds: this.bonds };
	}
}

/** A displayed alcohol, its C–OH carbon ringed (accent) and the H on it ringed (blue). */
function alcohol(kind: string) {
	const m = new Mol();
	const c0 = m.add('C', [-70, 0]);
	const c1 = m.add('C', [0, 0], c0);
	const c2 = m.add('C', [70, 0], c1);
	let star: number;
	let hs: number[];
	if (kind === 'p1') {
		const o = m.add('O', [130, 0], c2);
		m.add('H', [180, 0], o);
		m.h(c0, 90, 180, 270);
		m.h(c1, 90, 270);
		hs = m.h(c2, 90, 270);
		star = c2;
	} else if (kind === 'p2') {
		const o = m.add('O', [0, 60], c1);
		m.add('H', [35, 95], o);
		m.h(c0, 90, 180, 270);
		hs = m.h(c1, 90);
		m.h(c2, 90, 0, 270);
		star = c1;
	} else {
		const c3 = m.add('C', [0, -70], c1);
		const o = m.add('O', [0, 60], c1);
		m.add('H', [35, 95], o);
		m.h(c0, 120, 180, 240);
		m.h(c2, 60, 0, 300);
		m.h(c3, 150, 90, 30);
		hs = [];
		star = c1;
	}
	const tones = m.els.map((_, i) => (i === star ? 'accent' : hs.includes(i) ? 'blue' : ''));
	return { spec: m.spec(), tones };
}

const KINDS: Record<string, { lines: string[]; kind: string }> = {
	p1: {
		lines: ['bonded to 1 carbon', 'H atoms on it: 2', 'primary alcohol'],
		kind: 'primary'
	},
	p2: {
		lines: ['bonded to 2 carbons', 'H atoms on it: 1', 'secondary alcohol'],
		kind: 'secondary'
	},
	t: {
		lines: ['bonded to 3 carbons', 'H atoms on it: 0', 'tertiary alcohol'],
		kind: 'tertiary'
	}
};
function kindScene(k: string) {
	const key = KINDS[k] ? k : 'p1';
	const { spec, tones } = alcohol(key);
	return {
		scene: {
			entities: {
				[`alc-${key}`]: molecule(230, 220, spec, { mode: 'letters', atomTones: tones }),
				card: panel(470, 110, 300, KINDS[key]!.lines, {
					title: 'The C–OH carbon',
					size: 18,
					highlight: 2
				})
			}
		},
		metrics: { kind: KINDS[key]!.kind, ox: '?', prod: '?' }
	};
}

// ── Step 3: ethanol → ethanal → ethanoic acid ──────────────────────────────
function ethSeries(stage: string) {
	const m = new Mol();
	const c1 = m.add('C', [0, 0]);
	const c0 = m.add('C', [-70, 0], c1);
	m.h(c0, 90, 180, 270);
	if (stage === 'ethanol') {
		m.h(c1, 90, 270);
		const o = m.add('O', [60, 0], c1);
		m.add('H', [110, 0], o);
	} else if (stage === 'ethanal') {
		m.add('O', at([0, 0], 60, 60), c1, 2);
		m.h(c1, 300);
	} else {
		m.add('O', at([0, 0], 60, 60), c1, 2);
		const o = m.add('O', at([0, 0], 300, 60), c1);
		m.add('H', [80, 52], o);
	}
	const tones = m.els.map((_, i) => (i === c1 ? 'accent' : ''));
	return { spec: m.spec(), tones };
}
const SERIES: Record<
	string,
	{ name: string; lines: string[]; ox: string; prod: string; eq?: string }
> = {
	ethanol: {
		name: 'ethanol',
		lines: ['bonds to O: 1 → +1', 'bonds to H: 2 → −2', 'oxidation number: −1'],
		ox: '−1',
		prod: '—'
	},
	ethanal: {
		name: 'ethanal',
		lines: ['bonds to O: 2 (C=O) → +2', 'bonds to H: 1 → −1', 'oxidation number: +1'],
		ox: '+1',
		prod: 'ethanal',
		eq: '$\\ce{CH3CH2OH + [O] -> CH3CHO + H2O}$'
	},
	acid: {
		name: 'ethanoic acid',
		lines: ['bonds to O: 3 → +3', 'bonds to H: 0', 'oxidation number: +3'],
		ox: '+3',
		prod: 'ethanoic acid',
		eq: '$\\ce{CH3CHO + [O] -> CH3COOH}$'
	}
};
function seriesScene(k: string) {
	const key = SERIES[k] ? k : 'ethanol';
	const s = SERIES[key]!;
	const { spec, tones } = ethSeries(key);
	const ents: Entities = {
		[`ser-${key}`]: molecule(200, 210, spec, { mode: 'letters', atomTones: tones }),
		name: text(200, 330, s.name, { size: 20 }),
		card: panel(450, 90, 320, s.lines, {
			title: 'Oxidation number of carbon 1',
			size: 18,
			highlight: 2
		})
	};
	if (s.eq) ents.eq = text(400, 395, s.eq, { size: 20 });
	return {
		scene: { entities: ents },
		metrics: { kind: 'primary', ox: s.ox, prod: s.prod }
	};
}

// ── Step 4: three tubes ────────────────────────────────────────────────────
const TRIO: [string, string, string, 'result' | 'error'][] = [
	['propan-1-ol', 'primary', 'green: oxidised', 'result'],
	['propan-2-ol', 'secondary', 'green: oxidised', 'result'],
	['2-methylpropan-2-ol', 'tertiary', 'orange: no reaction', 'error']
];
function trioScene(revealed: boolean): Entities {
	const out: Entities = {};
	TRIO.forEach(([n, k, r, tone], i) => {
		const x = 200 + 200 * i;
		out[`tube${i}`] = glass('tube', x, 320, {
			fill: 0.55,
			liquid: revealed && i < 2 ? GREEN : ORANGE,
			liquidAlpha: 0.6
		});
		out[`n${i}`] = text(x, 350, n, { size: 17 });
		out[`k${i}`] = text(x, 380, k, { size: 16, tone: 'muted' });
		if (revealed) out[`r${i}`] = text(x, 410, r, { size: 16, tone });
	});
	return out;
}

// ── Step 5: the missing hydrogen ───────────────────────────────────────────
function missingScene(): Entities {
	const { spec } = alcohol('p2');
	// propan-2-ol: atoms 0–2 C, 3 O, 4 H on O, 5–7 H on C0, 8 H on C1.
	const tones = spec.els.map((_, i) => (i === 4 || i === 8 ? 'error' : ''));
	return {
		p2: molecule(190, 150, spec, { mode: 'letters', atomTones: tones }),
		arr: segment(330, 150, 420, 150, { arrow: 'end' }),
		arrL: text(375, 128, '[O]', { size: 17 }),
		prod: text(590, 150, '$\\ce{CH3COCH3 + H2O}$', { size: 22 }),
		tab: table(
			80,
			262,
			[
				['Alcohol', 'H on C–OH carbon', 'Oxidised to'],
				['primary', '2', 'aldehyde, then acid'],
				['secondary', '1', 'ketone'],
				['tertiary', '0', 'nothing']
			],
			{ colW: [150, 200, 230], size: 17 }
		)
	};
}

// ── Step 6: distil or reflux ───────────────────────────────────────────────
/** Condenser from (x1, y1) to (x2, y2): a water jacket around a central tube. */
function condenser(x1: number, y1: number, x2: number, y2: number): Entities {
	const d = Math.hypot(x2 - x1, y2 - y1);
	const nx = (-(y2 - y1) / d) * 14;
	const ny = ((x2 - x1) / d) * 14;
	const s = 0.18;
	const ax = x1 + (x2 - x1) * s;
	const ay = y1 + (y2 - y1) * s;
	const bx = x1 + (x2 - x1) * (1 - s * 0.6);
	const by = y1 + (y2 - y1) * (1 - s * 0.6);
	return {
		tubeC: segment(x1, y1, x2, y2, { width: 3 }),
		jacket: polygon([ax + nx, ay + ny, bx + nx, by + ny, bx - nx, by - ny, ax - nx, ay - ny], {
			tone: 'blue',
			fill: 0.2
		})
	};
}
function rigScene(reflux: boolean) {
	const ents: Entities = {
		flask: glass('round', 180, 330, { fill: 0.4, liquid: ORANGE, liquidAlpha: 0.55 }),
		fire: burner('bunsen', 180, 430, { flame: 0.3, air: true }),
		...(reflux ? condenser(180, 180, 180, 40) : condenser(180, 180, 425, 270)),
		lab: text(215, 110, reflux ? 'vapour drips back' : 'ethanal boils off at 20 °C', {
			size: 18,
			anchor: 'start'
		}),
		card: panel(
			520,
			150,
			250,
			reflux
				? [
						'excess dichromate',
						'heat for a long time',
						'vapour condenses back',
						'product: ethanoic acid'
					]
				: ['ethanal: 20 °C', 'ethanol: 78 °C', 'remove it at once', 'product: ethanal'],
			{ title: reflux ? 'Reflux' : 'Distil', size: 17, highlight: 3 }
		)
	};
	if (!reflux) ents.recv = glass('tube', 430, 400, { fill: 0.15, liquid: '#cfd8e3' });
	return {
		scene: { entities: ents },
		metrics: reflux
			? { kind: 'primary', ox: '+3', prod: 'ethanoic acid' }
			: { kind: 'primary', ox: '+1', prod: 'ethanal' }
	};
}

const HALF = [
	'$\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$',
	'$\\ce{C2H5OH + H2O -> CH3COOH + 4H+ + 4e-}$',
	'× 2 and × 3: 12 electrons each',
	'$\\ce{2Cr2O7^2- + 3C2H5OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O}$'
];

const RULES = [
	'Primary, secondary, tertiary: count C on C–OH',
	'Oxidation number of C: −1 → +1 → +3',
	'Primary → aldehyde (distil) → acid (reflux)',
	'Secondary → ketone',
	'Tertiary: no H on C–OH carbon, no reaction',
	'Dichromate: orange Cr(VI) → green Cr(III)'
];

const lesson: LessonInput = {
	id: 'alcohols',
	title: 'Alcohols: from ethanol to oxidation',
	summary:
		'An orange crystal turns green when a driver who has been drinking breathes on it. Count oxidation numbers to see what happens to the ethanol, and why some alcohols refuse to change.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['functional-groups', 'oxidation-numbers'],
	metrics: [
		{ key: 'kind', label: 'Type' },
		{ key: 'ox', label: 'Ox. no.' },
		{ key: 'prod', label: 'Product' }
	],
	goals: [
		{ text: 'Classify alcohols as primary, secondary or tertiary', step: 2 },
		{
			text: 'Show with oxidation numbers that ethanol → ethanal → ethanoic acid is oxidation',
			step: 3
		},
		{ text: 'Explain why tertiary alcohols are not oxidised by dichromate', step: 5 },
		{ text: 'Choose distillation or reflux to get an aldehyde or a carboxylic acid', step: 6 },
		{ text: 'Explain the orange-to-green colour change with half-equations', step: 7 }
	],
	steps: [
		{
			short: 'The breathalyser',
			chapter: 'problem',
			title: 'Why does the orange turn green?',
			body: [
				'Old breathalysers held orange crystals of potassium dichromate with acid. Breath carrying ethanol, the alcohol in drinks, turned them green. The more ethanol, the further the green spread along the tube.',
				'The ethanol has been changed into something else, and so has the orange substance. <b>What happens to the ethanol, and why does the colour change?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Potassium dichromate is toxic and can cause cancer. In school it is used only in small amounts, with gloves and goggles. Modern breathalysers use a fuel cell instead.'
			},
			changes: ['+ an orange tube', '+ breath with ethanol', '+ the same tube, green'],
			metrics: { kind: '?', ox: '?', prod: '?' },
			scene: {
				entities: {
					tA: glass('tube', 220, 320, { fill: 0.55, liquid: ORANGE, liquidAlpha: 0.6 }),
					tAl: text(220, 350, 'acidified dichromate', { size: 17 }),
					arr: segment(290, 240, 490, 240, { arrow: 'end' }),
					arrL: text(390, 215, 'breath with ethanol', { size: 17 }),
					q: text(390, 290, '$\\ce{CH3CH2OH}$ → ?', { size: 20, tone: 'unknown' }),
					tB: glass('tube', 560, 320, { fill: 0.55, liquid: GREEN, liquidAlpha: 0.6 }),
					tBl: text(560, 350, 'after', { size: 17 })
				}
			}
		},
		{
			short: 'Three kinds of alcohol',
			chapter: 'explore',
			title: 'Count the carbons on the C–OH carbon',
			body: [
				'Find the carbon that holds the –OH group, and count how many other carbons are bonded to it. One carbon: a <b>primary</b> alcohol. Two: <b>secondary</b>. Three: <b>tertiary</b>.',
				'Watch the blue rings too: a primary alcohol has two H atoms on its C–OH carbon, a secondary one has one, a tertiary one has none. That count decides what happens next.'
			],
			callout: {
				kind: 'tip',
				text: 'Ethanol is a primary alcohol: its C–OH carbon is bonded to one other carbon and carries two H atoms.'
			},
			changes: [
				'− the tubes',
				'+ an alcohol with every atom drawn',
				'+ a switch: three alcohols',
				'+ a card'
			],
			metrics: kindScene('p1').metrics,
			interact: {
				kind: 'toggle',
				key: 'alc',
				label: 'Alcohol',
				value: 'p1',
				options: [
					{ value: 'p1', label: 'Propan-1-ol' },
					{ value: 'p2', label: 'Propan-2-ol' },
					{ value: 't', label: '2-methylpropan-2-ol' }
				]
			},
			scene: kindScene('p1').scene,
			live: (v) => kindScene(String(v.alc))
		},
		{
			short: 'Oxidation step by step',
			chapter: 'derive',
			title: 'The carbon’s oxidation number climbs',
			body: [
				'Give carbon 1 its oxidation number: +1 for each bond to oxygen (O pulls the electrons), −1 for each bond to hydrogen, 0 for bonds to carbon. Use the switch to follow ethanol to ethanal to ethanoic acid.',
				'The number goes <b>−1, +1, +3</b>. A rise in oxidation number is oxidation. Chemists write the oxidising agent as [O], meaning “oxygen from the oxidising agent”.'
			],
			callout: {
				kind: 'warn',
				text: 'Oxidation doesn’t always mean adding oxygen. Ethanol to ethanal adds no oxygen: it loses two H atoms. The oxidation number shows it is still oxidation.'
			},
			changes: [
				'− the alcohol and card',
				'+ ethanol with carbon 1 ringed',
				'+ a switch: three stages',
				'+ oxidation-number card'
			],
			metrics: seriesScene('ethanol').metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				label: 'Molecule',
				value: 'ethanol',
				options: [
					{ value: 'ethanol', label: 'Ethanol' },
					{ value: 'ethanal', label: 'Ethanal' },
					{ value: 'acid', label: 'Ethanoic acid' }
				]
			},
			scene: seriesScene('ethanol').scene,
			live: (v) => seriesScene(String(v.mol))
		},
		{
			short: 'Three alcohols, one test',
			chapter: 'predict',
			title: 'What does dichromate do to a tertiary alcohol?',
			body: [
				'Warm each alcohol with orange acidified dichromate. The primary and secondary alcohols turn it green. What happens with the tertiary alcohol, 2-methylpropan-2-ol?'
			],
			revealBody: [
				'<b>It stays orange.</b> The tertiary alcohol is not oxidised at all. The next step shows why: it is that missing hydrogen on the C–OH carbon.'
			],
			callout: {
				kind: 'insight',
				text: 'This makes a quick test: orange to green means a primary or secondary alcohol (or an aldehyde); staying orange points to a tertiary alcohol.'
			},
			changes: [
				'− the molecule and card',
				'+ three tubes of dichromate with three alcohols',
				'~ (after you answer) two turn green'
			],
			metrics: { kind: 'tertiary', ox: '?', prod: '?' },
			predict: {
				question: 'Warmed with acidified dichromate, 2-methylpropan-2-ol…',
				choices: [
					{ text: 'stays orange: it is not oxidised', correct: true },
					{
						text: 'turns green and gives a ketone, like propan-2-ol',
						hint: 'To make C=O, the C–OH carbon must lose an H atom. How many does a tertiary alcohol have there?'
					},
					{
						text: 'turns green fastest: it has the most carbon atoms',
						hint: 'More carbons don’t help. Look at the C–OH carbon: what does oxidation need to take from it?'
					}
				]
			},
			scene: { entities: trioScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: trioScene(true) },
							metrics: { kind: 'tertiary', ox: '?', prod: 'none' }
						}
					: {}
		},
		{
			short: 'The missing hydrogen',
			chapter: 'derive',
			title: 'No H on the carbon, no C=O',
			body: [
				'To make a C=O double bond, the oxidising agent removes <b>two H atoms</b>: the one on the oxygen and one from the C–OH carbon. Propan-2-ol loses those two and becomes propanone, a ketone.',
				'A primary alcohol has two H atoms on that carbon, so it can be oxidised twice: to an aldehyde, then to a carboxylic acid. A secondary one has one: it stops at a ketone. A tertiary one has <b>none</b>, so there is nothing to remove.'
			],
			callout: {
				kind: 'warn',
				text: '“Not oxidised” here means not by dichromate. Tertiary alcohols burn perfectly well in air. Burning breaks C–C bonds, which mild oxidising agents can’t do.'
			},
			changes: ['− the tubes', '+ propan-2-ol losing two H atoms', '+ table of the three kinds'],
			metrics: { kind: 'all three', ox: 'secondary C: 0 → +2', prod: 'ketone' },
			scene: { entities: missingScene() }
		},
		{
			short: 'Distil or reflux',
			chapter: 'technique',
			title: 'Stop at the aldehyde, or go on to the acid?',
			body: [
				'Ethanal boils at only 20 °C, far below ethanol (78 °C). If you <b>distil</b> it off as soon as it forms, it escapes before it can be oxidised again: you collect the aldehyde.',
				'To get the acid, heat with excess dichromate under <b>reflux</b>: an upright condenser turns every vapour back into liquid and returns it to the flask, so the ethanal stays and is oxidised to ethanoic acid.'
			],
			callout: {
				kind: 'tip',
				text: 'Ethanoic acid boils at 118 °C, so after refluxing you can distil it out at the end.'
			},
			changes: [
				'− the reaction and table',
				'+ a flask on a burner',
				'+ a switch: distil or reflux',
				'+ conditions card'
			],
			metrics: rigScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'rig',
				label: 'Set-up',
				value: 'distil',
				options: [
					{ value: 'distil', label: 'Distil' },
					{ value: 'reflux', label: 'Reflux' }
				]
			},
			scene: rigScene(false).scene,
			live: (v) => rigScene(String(v.rig) === 'reflux')
		},
		{
			short: 'Inside the breathalyser',
			chapter: 'insight',
			title: 'Orange chromium(VI) becomes green chromium(III)',
			body: [
				'In dichromate, chromium has oxidation number +6, and the ion is orange. It takes electrons from the ethanol and becomes $\\ce{Cr^3+}$, chromium +3, which is green. Each chromium gains 3 electrons.',
				'Ethanol’s carbon 1 goes from −1 to +3, losing 4 electrons. Multiply so both half-equations move 12 electrons, add them, and you get the balanced equation for the breathalyser.'
			],
			callout: {
				kind: 'insight',
				text: 'Wine left open turns to vinegar for the same reason: bacteria use oxygen from the air to oxidise ethanol to ethanoic acid.'
			},
			changes: ['− the apparatus', '+ orange and green chromium', '+ half-equations card'],
			metrics: { kind: 'primary', ox: '−1 → +3', prod: 'ethanoic acid' },
			scene: {
				entities: {
					tA: glass('tube', 120, 180, { fill: 0.55, liquid: ORANGE, liquidAlpha: 0.6 }),
					tAl: text(120, 205, '$\\ce{Cr2O7^2-}$: Cr +6', { size: 16 }),
					tB: glass('tube', 680, 180, { fill: 0.55, liquid: GREEN, liquidAlpha: 0.6 }),
					tBl: text(680, 205, '$\\ce{Cr^3+}$: Cr +3', { size: 16 }),
					arr: segment(180, 120, 620, 120, { arrow: 'end' }),
					arrL: text(400, 98, 'gains electrons from ethanol', { size: 17 }),
					half: panel(40, 232, 720, HALF, {
						title: 'Electrons in, electrons out',
						size: 17,
						highlight: 3
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Classify an alcohol by the carbons on its C–OH carbon: one <b>primary</b>, two <b>secondary</b>, three <b>tertiary</b>.</li><li>Losing H atoms is oxidation: carbon 1 goes −1 (ethanol) → +1 (ethanal) → +3 (ethanoic acid).</li><li>Primary alcohols give aldehydes (distil off at once) or carboxylic acids (reflux with excess oxidant).</li><li>Secondary alcohols give ketones. Tertiary alcohols have no H on the C–OH carbon and are not oxidised.</li><li>Acidified dichromate turns from orange ($\\ce{Cr2O7^2-}$, +6) to green ($\\ce{Cr^3+}$, +3).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next, in organic reactions: aldehydes and ketones, the C=O compounds you have just made.'
			},
			changes: ['− the half-equations', '+ the two tubes, small', '+ recap card'],
			metrics: { kind: '1°, 2°, 3°', ox: 'rises on oxidation', prod: 'aldehyde, ketone or acid' },
			scene: {
				entities: {
					tA: glass('tube', 110, 300, { fill: 0.55, liquid: ORANGE, liquidAlpha: 0.6 }),
					tAl: text(110, 330, 'before', { size: 16 }),
					tB: glass('tube', 230, 300, { fill: 0.55, liquid: GREEN, liquidAlpha: 0.6 }),
					tBl: text(230, 330, 'after', { size: 16 }),
					rules: panel(330, 60, 440, RULES, { title: 'Alcohols', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Butan-2-ol is $\\ce{CH3CH(OH)CH2CH3}$. What kind of alcohol is it?',
			choices: [
				{ text: 'primary' },
				{ text: 'secondary', correct: true },
				{ text: 'tertiary' },
				{ text: 'it can’t be classified' }
			],
			explain: 'The C–OH carbon is bonded to two other carbons, so it is a secondary alcohol.'
		},
		{
			kind: 'choice',
			question: 'Butan-2-ol is warmed with acidified potassium dichromate. What forms?',
			choices: [
				{ text: 'butanal, an aldehyde' },
				{ text: 'butanoic acid' },
				{ text: 'nothing: it stays orange' },
				{ text: 'butanone, a ketone', correct: true }
			],
			explain:
				'A secondary alcohol has one H on its C–OH carbon, so it can lose two H atoms once and stops at a ketone.'
		},
		{
			kind: 'choice',
			question:
				'You want propanal, not propanoic acid, from propan-1-ol. How should you set up the oxidation?',
			choices: [
				{ text: 'distil the propanal off as soon as it forms', correct: true },
				{ text: 'heat under reflux with excess dichromate' },
				{ text: 'use no acid' },
				{ text: 'use a tertiary alcohol instead' }
			],
			explain:
				'The aldehyde boils lower than the alcohol, so distilling it off at once lets it escape before it is oxidised again. Reflux would carry on to the acid.'
		}
	]
};

export default lesson;
