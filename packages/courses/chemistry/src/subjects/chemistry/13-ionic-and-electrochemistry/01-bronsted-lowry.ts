import type { Entity } from '@dfs/engine';
import { atom, glass, molecule, phColor } from '@dfs/kit-chem-2d';
import { panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/01-bronsted-lowry.md
 * The glass tube is built from segments and rects. Each proton transfer is
 * ONE molecule entity (same id) whose transferring H slides from one partner
 * to the other: the old bond tweens 1 → 0, the new one 0 → 1.
 *
 * Checks: NH3 + HCl → NH4Cl (N1 H4 Cl1); HCl + H2O → H3O+ + Cl− (H3 Cl1 O1,
 * charge 0); NH3 + H2O ⇌ NH4+ + OH− (N1 H5 O1, charge 0). Ring at
 * √(36.5/17)/(1 + √(36.5/17)) = 59% from the ammonia end: x = 60 + 0.59·680 ≈ 464.
 * 0.1 mol/dm³ NH3 (Kb 1.8e-5): pH 11.1, "about 11".
 */

type Entities = Record<string, Entity>;

// ── the glass tube (steps 1 and 6) ─────────────────────────────────────────
function tube(top: number, labels: boolean): Entities {
	const bot = top + 50;
	const mid = top + 25;
	const out: Entities = {
		tT: segment(60, top, 740, top, { width: 3 }),
		tB: segment(60, bot, 740, bot, { width: 3 }),
		tL: segment(60, top, 60, bot, { width: 3 }),
		tR: segment(740, top, 740, bot, { width: 3 }),
		plugL: rect(64, top + 3, 40, 44, { tone: 'blue', fill: 0.35 }),
		plugR: rect(696, top + 3, 40, 44, { tone: 'error', fill: 0.35 }),
		ring: rect(452, top + 2, 24, 46, { tone: 'muted', fill: 0.7 })
	};
	if (labels) {
		out.gasL = segment(115, mid, 430, mid, { tone: 'blue', dashed: true, arrow: 'end' });
		out.gasR = segment(685, mid, 500, mid, { tone: 'error', dashed: true, arrow: 'end' });
		out.labL = text(140, bot + 35, 'ammonia, $\\ce{NH3}$', { size: 18, tone: 'blue' });
		out.labR = text(640, bot + 35, 'hydrogen chloride, $\\ce{HCl}$', { size: 18, tone: 'error' });
		out.ringL = text(464, top - 28, 'white ring', { size: 18 });
	}
	return out;
}

// ── step 3: HCl + H2O → H3O+ + Cl− ─────────────────────────────────────────
function hclWater(after: boolean): Entities {
	const out: Entities = {
		rx: molecule(
			260,
			200,
			{
				els: ['Cl', 'H', 'O', 'H', 'H'],
				xy: after
					? [-140, 0, 10, 0, 60, 0, 90, -40, 90, 40]
					: [-140, 0, -90, 0, 60, 0, 90, -40, 90, 40],
				bonds: after ? [0, 1, 0, 2, 3, 1, 2, 4, 1, 1, 2, 1] : [0, 1, 1, 2, 3, 1, 2, 4, 1, 1, 2, 0]
			},
			{
				r: 22,
				lonePairs: after
					? [0, 0, 0, 90, 0, 180, 0, 270, 2, 0]
					: [0, 90, 0, 180, 0, 270, 2, 160, 2, 200]
			}
		),
		lab1: text(after ? 120 : 145, 290, after ? '$\\ce{Cl-}$' : '$\\ce{HCl}$', { size: 22 }),
		lab2: text(after ? 315 : 330, 290, after ? '$\\ce{H3O+}$' : '$\\ce{H2O}$', { size: 22 }),
		info: panel(
			450,
			90,
			320,
			[
				`acid = proton donor: ${after ? '$\\ce{HCl}$' : '?'}`,
				`base = proton acceptor: ${after ? '$\\ce{H2O}$' : '?'}`
			],
			{ title: 'Brønsted–Lowry', size: 17 }
		),
		eq: text(400, 385, '$\\ce{HCl + H2O -> H3O+ + Cl-}$', { size: 24 })
	};
	if (after) {
		out.mv = segment(180, 140, 260, 140, { tone: 'accent', width: 2.5, arrow: 'end' });
		out.mvL = text(220, 112, '$\\ce{H+}$ moves', { size: 16, tone: 'accent' });
	}
	return out;
}

// ── step 4: NH3 + H2O ⇌ NH4+ + OH− ─────────────────────────────────────────
function ammoniaWater(after: boolean): Entities {
	return {
		rx2: molecule(
			250,
			200,
			{
				els: ['N', 'H', 'H', 'H', 'H', 'O', 'H'],
				xy: [-110, 0, -135, -43, -160, 0, -135, 43, after ? -60 : 10, 0, 60, 0, 90, -40],
				bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, after ? 1 : 0, 4, 5, after ? 0 : 1, 5, 6, 1]
			},
			{
				r: 22,
				lonePairs: after ? [5, 290, 5, 0, 5, 180] : [0, 0, 5, 290, 5, 0]
			}
		),
		lab1: text(after ? 125 : 120, 290, after ? '$\\ce{NH4+}$' : '$\\ce{NH3}$', { size: 22 }),
		lab2: text(330, 290, after ? '$\\ce{OH-}$' : '$\\ce{H2O}$', { size: 22 }),
		bk: glass('beaker', 640, 290, { fill: 0.6, liquid: phColor(11), liquidAlpha: 0.6 }),
		bkL: text(640, 320, 'pH about 11', { size: 18 }),
		eq: text(360, 385, '$\\ce{NH3 + H2O <=> NH4+ + OH-}$', { size: 24 })
	};
}

// ── steps 5, 6, 8: the equation spread out ─────────────────────────────────
const XS = [130, 215, 300, 400, 500, 585, 670];

function row(y: number, species: string[]): Entities {
	const ids = ['sA', 'sP1', 'sB', 'sArrow', 'sC', 'sP2', 'sD'];
	const out: Entities = {};
	ids.forEach((id, i) => {
		out[id] = text(XS[i]!, y, species[i]!, { size: 30 });
	});
	return out;
}

const AMMONIA_ROW = [
	'$\\ce{NH3}$',
	'+',
	'$\\ce{H2O}$',
	'$\\ce{<=>}$',
	'$\\ce{NH4+}$',
	'+',
	'$\\ce{OH-}$'
];

function pairs(): Entities {
	return {
		...row(120, AMMONIA_ROW),
		br1: polygon([130, 150, 130, 172, 500, 172, 500, 150], { open: true, tone: 'blue', fill: 0 }),
		br1L: text(315, 196, 'base and its conjugate acid', { size: 16, tone: 'blue' }),
		br2: polygon([300, 90, 300, 66, 670, 66, 670, 90], { open: true, tone: 'accent', fill: 0 }),
		br2L: text(485, 44, 'acid and its conjugate base', { size: 16, tone: 'accent' })
	};
}

// ── step 6: tap the acid ───────────────────────────────────────────────────
const TUBE_ROW = [
	'$\\ce{NH3}$',
	'+',
	'$\\ce{HCl}$',
	'$\\ce{->}$',
	'$\\ce{NH4+}$',
	'+',
	'$\\ce{Cl-}$'
];

function tubeTap(revealed: boolean): Entities {
	const out: Entities = { ...tube(60, false), ...row(200, TUBE_ROW) };
	if (revealed) {
		out.rA = text(130, 250, 'base', { size: 17, tone: 'blue' });
		out.rB = text(300, 250, 'acid', { size: 17, tone: 'result' });
		out.rC = text(500, 250, 'conjugate acid', { size: 17, tone: 'blue' });
		out.rD = text(670, 250, 'conjugate base', { size: 17, tone: 'result' });
		out.ring2 = panel(
			150,
			300,
			500,
			['$\\ce{NH4+}$ and $\\ce{Cl-}$ attract and pack together', 'into a solid: the white ring'],
			{ size: 17 }
		);
	}
	return out;
}

const ALL_Q = { acid: '?', base: '?', cbase: '?', cacid: '?' };
const AMMONIA_M = {
	acid: '$\\ce{H2O}$',
	base: '$\\ce{NH3}$',
	cbase: '$\\ce{OH-}$',
	cacid: '$\\ce{NH4+}$'
};
const TUBE_M = {
	acid: '$\\ce{HCl}$',
	base: '$\\ce{NH3}$',
	cbase: '$\\ce{Cl-}$',
	cacid: '$\\ce{NH4+}$'
};

const lesson: LessonInput = {
	id: 'bronsted-lowry',
	title: 'Acids give protons: Brønsted–Lowry',
	summary:
		'Two gases meet in a dry glass tube and make a white ring of smoke. There is no water, yet it is an acid–base reaction, once you follow the proton.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['ph-scale', 'dynamic-equilibrium'],
	metrics: [
		{ key: 'acid', label: 'Acid' },
		{ key: 'base', label: 'Base' },
		{ key: 'cbase', label: 'Conjugate base' },
		{ key: 'cacid', label: 'Conjugate acid' }
	],
	goals: [
		{
			text: 'Explain that an H⁺ ion is a bare proton, which joins water as $\\ce{H3O+}$',
			step: 2
		},
		{ text: 'Define an acid as a proton donor and a base as a proton acceptor', step: 3 },
		{ text: 'See that water can act as an acid or as a base', step: 4 },
		{ text: 'Find the two conjugate acid–base pairs in a reaction', step: 5 },
		{ text: 'Use the definition on a reaction with no water at all', step: 6 }
	],
	steps: [
		{
			short: 'White smoke, no water',
			chapter: 'problem',
			title: 'Two gases, no water, one white ring',
			body: [
				'Push cotton wool soaked in ammonia solution into one end of a long glass tube, and cotton wool soaked in concentrated hydrochloric acid into the other. Within a few minutes a <b>white ring</b> appears inside the tube.',
				'The two gases meet and make solid ammonium chloride. You were told that acids make H⁺ in water and alkalis make OH⁻. There is no water in this tube. <b>So which gas is the acid?</b>'
			],
			callout: {
				kind: 'tip',
				text: 'A teacher does this in a fume cupboard, wearing goggles, with a few drops on each plug: both gases sting the eyes and nose. The ring forms nearer the acid end because ammonia molecules are lighter and travel faster.'
			},
			changes: ['+ a long tube with two plugs', '+ the two gases spreading', '+ a white ring'],
			metrics: ALL_Q,
			scene: {
				entities: {
					...tube(150, true),
					eq: text(400, 320, '$\\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$', { size: 26 }),
					q: text(400, 385, 'Which one is the acid?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A proton is bare H⁺',
			chapter: 'explore',
			title: 'What an H⁺ ion really is',
			body: [
				'A hydrogen atom is one proton with one electron around it. Take the electron away and only the nucleus is left: <b>an $\\ce{H+}$ ion is a single proton</b>, tens of thousands of times smaller than an atom.',
				'A bare proton never drifts about alone in water. It sticks at once to a lone pair on a water molecule, making the <b>hydronium ion</b>, $\\ce{H3O+}$. Chemists often still write $\\ce{H+(aq)}$ for short.'
			],
			callout: {
				kind: 'concept',
				text: 'So an acid–base reaction is a <b>proton transfer</b>: one $\\ce{H+}$ moves from one particle to another.'
			},
			changes: ['− the tube', '+ a hydrogen atom losing its electron', '+ a hydronium ion'],
			metrics: ALL_Q,
			scene: {
				entities: {
					hAtom: atom(130, 200, [1], { nucleus: 'H', label: 'hydrogen atom' }),
					ar1: segment(190, 200, 270, 200, { arrow: 'end' }),
					ar1L: text(230, 175, '− electron', { size: 16 }),
					proton: atom(340, 200, [], { nucleus: 'H', charge: '+', label: 'a bare proton' }),
					ar2: segment(405, 200, 500, 200, { arrow: 'end' }),
					ar2L: text(452, 175, '+ water', { size: 16 }),
					h3o: molecule(
						620,
						195,
						{
							els: ['O', 'H', 'H', 'H'],
							xy: [0, 0, 0, -52, -45, 26, 45, 26],
							bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1]
						},
						{ r: 22, label: '$\\ce{H3O+}$, hydronium ion' }
					)
				}
			}
		},
		{
			short: 'HCl meets water',
			chapter: 'explore',
			title: 'Hydrogen chloride gives a proton to water',
			body: [
				'Hydrogen chloride gas dissolves in water to make hydrochloric acid. Flip the switch to watch what happens to the two molecules.',
				'The H leaves its electrons behind on the chlorine and moves onto a lone pair of the oxygen. HCl has <b>given</b> a proton; water has <b>taken</b> it.',
				'This is the <b>Brønsted–Lowry</b> idea (1923): an <b>acid is a proton donor</b>, and a <b>base is a proton acceptor</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The pair of electrons that held H to Cl stays on the chlorine, so it becomes $\\ce{Cl-}$. Check the charges: 0 + 0 on the left, (+1) + (−1) on the right.'
			},
			changes: [
				'− the hydrogen atom and hydronium ion',
				'+ an HCl and a water molecule',
				'+ before/after switch'
			],
			metrics: ALL_Q,
			interact: {
				kind: 'toggle',
				key: 'side',
				label: 'Reaction',
				value: 'before',
				options: [
					{ value: 'before', label: 'before' },
					{ value: 'after', label: 'after' }
				]
			},
			scene: { entities: hclWater(false) },
			live: (v) => {
				const after = String(v.side) === 'after';
				return {
					scene: { entities: hclWater(after) },
					metrics: after ? { ...ALL_Q, acid: '$\\ce{HCl}$', base: '$\\ce{H2O}$' } : ALL_Q
				};
			}
		},
		{
			short: 'Water and ammonia',
			chapter: 'predict',
			title: 'Is water an acid or a base here?',
			body: [
				'Ammonia gas dissolves in water too, and the solution turns universal indicator violet. The nitrogen in ammonia has a lone pair, like the oxygen in water.',
				'In this reaction, which job does water do?'
			],
			revealBody: [
				'<b>Water is the acid.</b> It gives a proton to ammonia, making the ammonium ion $\\ce{NH4+}$ and leaving $\\ce{OH-}$ behind. That $\\ce{OH-}$ is why the solution is alkaline.',
				'So water can be a base (with HCl) or an acid (with ammonia). A particle that can do either job is called <b>amphiprotic</b> (or amphoteric).'
			],
			callout: {
				kind: 'concept',
				text: 'A base doesn’t need to contain OH⁻. Ammonia has no oxygen at all; it is a base because its lone pair takes a proton.'
			},
			changes: [
				'− HCl and water',
				'+ ammonia and water',
				'+ a beaker of ammonia solution',
				'~ (after you answer) the proton moves to nitrogen'
			],
			metrics: ALL_Q,
			predict: {
				question: 'When ammonia dissolves, water is…',
				choices: [
					{
						text: 'a base, as it was with HCl',
						hint: 'With HCl, water took a proton. Here the proton moves the other way: from water to ammonia.'
					},
					{ text: 'an acid: it gives a proton to ammonia', correct: true },
					{
						text: 'neither: water is neutral, so it can’t be an acid or a base',
						hint: 'Neutral means water has equal amounts of H₃O⁺ and OH⁻. It can still give or take a proton when a partner wants one.'
					},
					{
						text: 'both at once in this reaction',
						hint: 'In one reaction, one particle gives and its partner takes. Here ammonia has the lone pair, so ammonia takes.'
					}
				]
			},
			scene: { entities: ammoniaWater(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: ammoniaWater(true) },
							metrics: { ...ALL_Q, acid: '$\\ce{H2O}$', base: '$\\ce{NH3}$' }
						}
					: {}
		},
		{
			short: 'Conjugate pairs',
			chapter: 'derive',
			title: 'Run it backwards: conjugate pairs',
			body: [
				'From the dynamic equilibrium lesson you know this reaction runs both ways at once. Look at the backward reaction: $\\ce{NH4+}$ gives a proton to $\\ce{OH-}$. So $\\ce{NH4+}$ is an acid, and $\\ce{OH-}$ is a base.',
				'Every acid–base reaction has <b>two pairs</b> that differ by one proton. Take $\\ce{H+}$ from an acid and you get its <b>conjugate base</b>. Add $\\ce{H+}$ to a base and you get its <b>conjugate acid</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Check a pair by its charge. The conjugate base always has one less + (or one more −) than its acid: $\\ce{H2O}$ and $\\ce{OH-}$, $\\ce{NH4+}$ and $\\ce{NH3}$.'
			},
			changes: [
				'− ammonia, water and beaker',
				'+ the equation, spread out',
				'+ two brackets for the pairs',
				'+ backwards working'
			],
			metrics: AMMONIA_M,
			scene: {
				entities: {
					...pairs(),
					work: panel(
						100,
						230,
						600,
						[
							'Forward: $\\ce{H2O}$ gives $\\ce{H+}$ to $\\ce{NH3}$',
							'Backward: $\\ce{NH4+}$ gives $\\ce{H+}$ to $\\ce{OH-}$',
							'So $\\ce{NH4+}$ is an acid and $\\ce{OH-}$ is a base',
							'acid − $\\ce{H+}$ = conjugate base; base + $\\ce{H+}$ = conjugate acid'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Back to the tube',
			chapter: 'technique',
			title: 'Find the proton donor in the tube',
			body: [
				'Now go back to the tube. An HCl molecule meets an NH₃ molecule and a proton jumps across. The two ions that form attract each other and pack into a solid.',
				'<b>Tap the acid</b> in the equation: the particle that gives away a proton.'
			],
			revealBody: [
				'<b>HCl is the acid</b> and NH₃ is the base, with no water anywhere. The Brønsted–Lowry idea works in gases, in water and in any other solvent.'
			],
			callout: {
				kind: 'insight',
				text: 'The older idea (acids make $\\ce{H+}$ in water, alkalis make $\\ce{OH-}$) is still true. It is the special case where water is the partner.'
			},
			changes: [
				'− brackets and panel',
				'+ the tube, smaller',
				'~ the equation becomes the tube reaction',
				'~ (after you tap) each particle gets its role'
			],
			metrics: ALL_Q,
			interact: {
				kind: 'tap',
				key: 'pick',
				label: 'Tap the acid',
				targets: ['sA', 'sB', 'sC', 'sD'],
				mode: 'one',
				answer: ['sB'],
				hints: [
					{
						targets: ['sA'],
						text: 'Ammonia takes the proton with its lone pair: it is the base.'
					},
					{
						targets: ['sC'],
						text: '$\\ce{NH4+}$ is made in the reaction. It is ammonia after it gained a proton: the conjugate acid.'
					},
					{
						targets: ['sD'],
						text: '$\\ce{Cl-}$ is what is left after the acid gave its proton away: the conjugate base.'
					}
				]
			},
			scene: { entities: tubeTap(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: tubeTap(true) }, metrics: TUBE_M }
					: { scene: { entities: tubeTap(false) } }
		},
		{
			short: 'Not every H is a proton',
			chapter: 'insight',
			title: 'Having hydrogen doesn’t make an acid',
			body: [
				'Methane, $\\ce{CH4}$, has four hydrogen atoms but is not an acid. Carbon and hydrogen share their bonding electrons almost equally, and the C–H bonds are strong, so no proton leaves.',
				'An acid needs a hydrogen bonded to an atom that pulls the shared electrons strongly towards itself, such as Cl or O. Then the proton can leave. A base needs a <b>lone pair</b> to catch it.'
			],
			callout: {
				kind: 'warn',
				text: 'Two common mistakes: “every compound with H is an acid” (methane and petrol are not) and “every base contains OH⁻” (ammonia has none). Look for a proton that can leave and a lone pair that can catch it.'
			},
			changes: [
				'− the tube and equation',
				'+ methane, hydrogen chloride and water',
				'+ what an acid and a base need'
			],
			metrics: TUBE_M,
			scene: {
				entities: {
					m1: molecule(150, 170, 'methane', { r: 20, label: 'methane, $\\ce{CH4}$' }),
					m2: molecule(400, 170, 'hydrogen-chloride', {
						r: 20,
						label: 'hydrogen chloride, $\\ce{HCl}$'
					}),
					m3: molecule(650, 170, 'water', { r: 20, label: 'water, $\\ce{H2O}$' }),
					v1: text(150, 290, 'not an acid', { size: 18, tone: 'error' }),
					v2: text(400, 290, 'an acid', { size: 18, tone: 'result' }),
					v3: text(650, 290, 'acid or base', { size: 18, tone: 'blue' }),
					need: panel(
						110,
						330,
						580,
						[
							'acid: an H that can leave as $\\ce{H+}$',
							'base: a lone pair that can catch $\\ce{H+}$'
						],
						{ size: 17 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An $\\ce{H+}$ ion is a bare <b>proton</b>; in water it sits on a water molecule as $\\ce{H3O+}$.</li><li>An <b>acid</b> is a proton donor. A <b>base</b> is a proton acceptor, and it needs a lone pair.</li><li>Every acid–base reaction has two <b>conjugate pairs</b> that differ by one $\\ce{H+}$.</li><li>Water is <b>amphiprotic</b>: a base with HCl, an acid with ammonia.</li><li>The definition needs no water: $\\ce{HCl}$ and $\\ce{NH3}$ react as gases.</li><li>Having H doesn’t make an acid, and a base doesn’t need OH⁻.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: hydrochloric acid gives up every proton, but vinegar’s acid keeps most of its own. That is the difference between strong and weak acids.'
			},
			changes: ['− the three molecules', '+ the equation and its pairs', '+ recap card'],
			metrics: AMMONIA_M,
			scene: {
				entities: {
					...pairs(),
					rules: panel(
						110,
						218,
						580,
						[
							'acid = proton donor',
							'base = proton acceptor (needs a lone pair)',
							'$\\ce{H+}$ is a bare proton: $\\ce{H3O+}$ in water',
							'acid − $\\ce{H+}$ = conjugate base',
							'water can be an acid or a base'
						],
						{ title: 'Rules', size: 17, lineH: 32 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Nitric acid dissolves in water: $\\ce{HNO3 + H2O -> H3O+ + NO3-}$. What is the conjugate base of $\\ce{HNO3}$?',
			choices: [
				{ text: '$\\ce{H3O+}$' },
				{ text: '$\\ce{NO3-}$', correct: true },
				{ text: '$\\ce{H2O}$' },
				{ text: '$\\ce{OH-}$' }
			],
			explain:
				'Take one $\\ce{H+}$ away from an acid and what is left is its conjugate base: $\\ce{HNO3}$ minus a proton is $\\ce{NO3-}$.'
		},
		{
			kind: 'choice',
			question: 'Which of these particles can act as a Brønsted–Lowry base?',
			choices: [
				{ text: '$\\ce{CH4}$' },
				{ text: '$\\ce{NH4+}$' },
				{ text: '$\\ce{H3O+}$' },
				{ text: '$\\ce{NH3}$', correct: true }
			],
			explain:
				'A base must catch a proton with a lone pair. $\\ce{NH3}$ has one on nitrogen; $\\ce{NH4+}$ and $\\ce{H3O+}$ have already used theirs, and $\\ce{CH4}$ has none.'
		},
		{
			kind: 'choice',
			question: 'What is the conjugate acid of water, $\\ce{H2O}$?',
			choices: [
				{ text: '$\\ce{H3O+}$', correct: true },
				{ text: '$\\ce{OH-}$' },
				{ text: '$\\ce{H2}$' },
				{ text: '$\\ce{H2O2}$' }
			],
			explain:
				'Add one proton to a base to get its conjugate acid: $\\ce{H2O + H+ -> H3O+}$. $\\ce{OH-}$ is water’s conjugate base.'
		}
	]
};

export default lesson;
