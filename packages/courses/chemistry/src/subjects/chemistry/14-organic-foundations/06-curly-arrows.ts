import type { Entity } from '@dfs/engine';
import { molecule, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { arc, circle, dot, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/06-curly-arrows.md
 * Bonding electrons are blue `dot`s that slide. There is no curly-arrow
 * entity: `curly()` (as in nucleophilic-addition) builds one from an `arc`
 * with an arrowhead; `fishHook()` is the same arc with one short barb.
 *
 * Numbers: Pauling H 2.1, Cl 3.0, O 3.5. Charge = outer electrons of the free
 * atom − electrons owned (lone-pair electrons + 1 per bond): Cl in HCl 7 − 7 = 0,
 * Cl⁻ 7 − 8 = −1, H⁺ 1 − 0 = +1; O in OH⁻ 6 − 7 = −1, in H₂O 6 − 6 = 0.
 */

type Entities = Record<string, Entity>;
type Atom = [string, number, number];

const spec = (atoms: Atom[], bonds: number[]): MoleculeSpec => ({
	els: atoms.map((a) => a[0]),
	xy: atoms.flatMap(([, x, y]) => [x, y]),
	bonds
});

/** Centre, radius and sweep of an arc from A to B bulging h to the right of travel. */
function arcThrough(ax: number, ay: number, bx: number, by: number, h: number) {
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
	return { cx, cy, r, a0, sweep };
}

/** A full curly arrow (an electron pair) from (ax, ay) to (bx, by). */
function curly(ax: number, ay: number, bx: number, by: number, h: number): Entity {
	const { cx, cy, r, a0, sweep } = arcThrough(ax, ay, bx, by, h);
	return arc(cx, cy, r, a0, a0 + sweep, { arrow: true, tone: 'accent' });
}

/** A fish-hook arrow (one electron): the arc plus a single barb at the head. */
function fishHook(
	id: string,
	ax: number,
	ay: number,
	bx: number,
	by: number,
	h: number,
	side = 1
): Entities {
	const { cx, cy, r, a0, sweep } = arcThrough(ax, ay, bx, by, h);
	const t = ((a0 + sweep) * Math.PI) / 180;
	const dir = sweep > 0 ? 1 : -1;
	// Direction of travel at the head, in screen coordinates.
	const tx = -Math.sin(t) * dir;
	const ty = -Math.cos(t) * dir;
	const k = (side * 30 * Math.PI) / 180;
	const bxv = -(tx * Math.cos(k) - ty * Math.sin(k));
	const byv = -(tx * Math.sin(k) + ty * Math.cos(k));
	return {
		[id]: arc(cx, cy, r, a0, a0 + sweep, { tone: 'accent' }),
		[`${id}b`]: segment(bx, by, bx + 12 * bxv, by + 12 * byv, { tone: 'accent' })
	};
}

const e = (x: number, y: number) => dot(x, y, { r: 5, tone: 'blue' });

/** Two atoms side by side (letters), the bond line fading in with `order`. */
const pair = (
	a: string,
	b: string,
	xa: number,
	xb: number,
	y: number,
	order: number,
	charges?: [string, string]
) =>
	molecule(
		0,
		y,
		spec(
			[
				[a, xa, 0],
				[b, xb, 0]
			],
			[0, 1, order]
		),
		{ mode: 'letters', ...(charges ? { charges, chargeAngles: [45, 45] } : {}) }
	);

// ── Step 2: three ways the Cl–Cl pair can go ───────────────────────────────
function splitScene(mode: string) {
	const ents: Entities = {};
	if (mode === 'one') {
		ents.cl2 = pair('Cl', 'Cl', 170, 390, 200, 0);
		ents.e0 = e(194, 200);
		ents.e1 = e(366, 200);
		ents.lA = text(170, 255, '$\\ce{Cl^.}$ radical', { size: 18 });
		ents.lB = text(390, 255, '$\\ce{Cl^.}$ radical', { size: 18 });
		ents.card = panel(
			470,
			110,
			300,
			['Homolytic fission', '1 electron to each atom', 'makes radicals'],
			{ title: 'What happens', size: 18, highlight: 0 }
		);
	} else if (mode === 'both') {
		ents.cl2 = pair('Cl', 'Cl', 170, 390, 200, 0, ['+', '−']);
		ents.e0 = e(366, 193);
		ents.e1 = e(366, 207);
		ents.lA = text(170, 255, 'positive ion', { size: 18 });
		ents.lB = text(390, 255, 'negative ion', { size: 18 });
		ents.card = panel(
			470,
			110,
			300,
			['Heterolytic fission', 'both electrons to one atom', 'makes ions'],
			{ title: 'What happens', size: 18, highlight: 0 }
		);
	} else {
		ents.cl2 = pair('Cl', 'Cl', 250, 350, 200, 0);
		ents.e0 = e(294, 200);
		ents.e1 = e(306, 200);
		ents.card = panel(470, 110, 300, ['2 shared electrons', 'each Cl owns 1 of them'], {
			title: 'What happens',
			size: 18
		});
	}
	const split = mode === 'one' ? 'homolytic' : mode === 'both' ? 'heterolytic' : '—';
	return { scene: { entities: ents }, metrics: { split, arrow: '?', charge: '0 → 0' } };
}

// ── Step 3: H–Cl in water ──────────────────────────────────────────────────
function hclScene(revealed: boolean): Entities {
	const card = panel(500, 110, 270, ['H 2.1', 'Cl 3.0', 'difference 0.9'], {
		title: 'Pauling electronegativity',
		size: 18,
		highlight: 1
	});
	if (!revealed)
		return { hcl: pair('H', 'Cl', 230, 330, 200, 0), e2: e(276, 200), e3: e(288, 200), card };
	return {
		hcl: pair('H', 'Cl', 180, 400, 200, 0, ['+', '−']),
		e2: e(376, 193),
		e3: e(376, 207),
		lH: text(180, 250, '$\\ce{H+}$', { size: 20 }),
		lH2: text(180, 280, 'a bare proton', { size: 17, tone: 'muted' }),
		lC: text(400, 250, '$\\ce{Cl-}$', { size: 20 }),
		lC2: text(400, 280, 'a chloride ion', { size: 17, tone: 'muted' }),
		card
	};
}

// ── Arrow drawings reused in steps 4, 6 and 8 ──────────────────────────────
/** H–Cl with H at x0 and Cl at x0 + 80, and its curly arrow. */
const hclArrow = (x0: number, y: number): Entities => ({
	hcl: pair('H', 'Cl', x0, x0 + 80, y, 1),
	a1: curly(x0 + 38, y - 7, x0 + 78, y - 17, -16)
});
/** Cl–Cl with atoms at x0 and x0 + 100, and two fish-hooks. */
const cl2Hooks = (x0: number, y: number): Entities => ({
	cl2: pair('Cl', 'Cl', x0, x0 + 100, y, 1),
	...fishHook('h1', x0 + 44, y - 7, x0 + 4, y - 17, 14, 1),
	...fishHook('h2', x0 + 56, y - 7, x0 + 96, y - 17, -14, -1)
});

// ── Step 5: hydroxide meets H⁺ ─────────────────────────────────────────────
const hydroxide = (ox: number, y: number) =>
	molecule(
		0,
		y,
		spec(
			[
				['O', ox, 0],
				['H', ox - 80, 0]
			],
			[0, 1, 1]
		),
		{
			mode: 'letters',
			lonePairs: [0, 90, 0, 0, 0, 270],
			charges: ['−', ''],
			chargeAngles: [135, 0]
		}
	);
const proton = (x: number, y: number) =>
	molecule(x, y, spec([['H', 0, 0]], []), { mode: 'letters', charges: ['+'], chargeAngles: [45] });

const TAPS = ['tLp', 'tH', 'tBond'];
function tapScene(found: boolean) {
	const ents: Entities = {
		oh: hydroxide(200, 220),
		hp: proton(380, 220),
		tLp: circle(220, 220, 13, { tone: found ? 'result' : 'muted', dashed: !found }),
		tH: circle(380, 220, 22, { tone: 'muted', dashed: true }),
		tBond: circle(160, 220, 18, { tone: 'muted', dashed: true }),
		card: panel(
			470,
			110,
			300,
			found
				? ['$\\ce{OH- + H+ -> H2O}$', 'arrow: lone pair → $\\ce{H+}$', 'lone pair → new O–H bond']
				: ['$\\ce{OH- + H+ -> H2O}$', 'tap where the arrow starts'],
			{ title: 'Making water', size: 18, ...(found ? { highlight: 2 } : {}) }
		)
	};
	if (found) ents.a2 = curly(232, 210, 366, 206, -34);
	return {
		scene: { entities: ents },
		metrics: found
			? { split: '—', arrow: 'full', charge: '0 → 0' }
			: { split: '—', arrow: '?', charge: '−1 + 1' }
	};
}

// ── Step 6: counting electrons ─────────────────────────────────────────────
const water = (x: number, y: number) =>
	molecule(
		x,
		y,
		spec(
			[
				['O', 0, 0],
				['H', -60, 34],
				['H', 60, 34]
			],
			[0, 1, 1, 0, 2, 1]
		),
		{ mode: 'letters', lonePairs: [0, 55, 0, 125] }
	);

function countScene(which: string) {
	const isWater = which === 'water';
	const ents: Entities = isWater
		? {
				oh: hydroxide(190, 160),
				hp: proton(310, 160),
				a2: curly(202, 150, 296, 146, -26),
				down: segment(200, 205, 200, 255, { arrow: 'end' }),
				wat: water(200, 300)
			}
		: {
				...hclArrow(140, 160),
				down: segment(180, 205, 180, 255, { arrow: 'end' }),
				prod: text(180, 300, '$\\ce{H+ + Cl-}$', { size: 24 })
			};
	ents.card = panel(
		410,
		70,
		360,
		isWater
			? [
					'O before: 6 + 1 = 7, has 6: charge −1',
					'O after: 4 + 2 = 6, has 6: charge 0',
					'H before: 0, has 1: charge +1',
					'H after: 1, has 1: charge 0',
					'total: 0 → 0'
				]
			: [
					'Cl before: 6 + 1 = 7, has 7: charge 0',
					'Cl after: 8, has 7: charge −1',
					'H before: 1, has 1: charge 0',
					'H after: 0, has 1: charge +1',
					'total: 0 → 0'
				],
		{ title: 'Electrons each atom owns', size: 17, highlight: 4 }
	);
	return {
		scene: { entities: ents },
		metrics: { split: 'heterolytic', arrow: 'full', charge: isWater ? '−1 + 1 → 0' : '0 → 0' }
	};
}

const RULES = [
	'Homolytic: one electron each, radicals',
	'Heterolytic: both to one atom, ions',
	'Full head: a pair; half head: one',
	'Start at a lone pair or a bond',
	'Charge is the same before and after',
	'Nucleophile → electrophile'
];

const lesson: LessonInput = {
	id: 'curly-arrows',
	title: 'Curly arrows: drawing how bonds break',
	summary:
		'Sunlight splits chlorine one way and water splits hydrogen chloride another. One small arrow shows exactly where the electrons go.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['functional-groups', 'bond-polarity'],
	metrics: [
		{ key: 'split', label: 'Split' },
		{ key: 'arrow', label: 'Arrow' },
		{ key: 'charge', label: 'Charge' }
	],
	goals: [
		{
			text: 'Tell homolytic fission (one electron each, radicals) from heterolytic fission (both to one atom, ions)',
			step: 2
		},
		{ text: 'Predict which atom takes the pair in a polar bond', step: 3 },
		{ text: 'Read full and half-headed curly arrows', step: 4 },
		{
			text: 'Start a curly arrow at a lone pair or a bond, never at an atom with no electrons to give',
			step: 5
		},
		{ text: 'Work out the charges after an arrow by counting electrons', step: 6 }
	],
	steps: [
		{
			short: 'Two broken bonds',
			chapter: 'problem',
			title: 'Where do the bond’s electrons go?',
			body: [
				'A covalent bond is <b>a pair of shared electrons</b>, drawn here as two blue dots. Chlorine, $\\ce{Cl2}$, splits apart in sunlight. Hydrogen chloride, HCl, splits apart when it dissolves in water.',
				'Both bonds break, but they give very different things. When a bond breaks, where do its two electrons go?'
			],
			callout: {
				kind: 'concept',
				text: 'We draw only the two electrons in the bond. Each chlorine atom also has six more outer electrons, in three lone pairs, that stay where they are.'
			},
			changes: ['+ a Cl–Cl and an H–Cl bond, electrons drawn', '+ two question marks'],
			metrics: { split: '?', arrow: '?', charge: '?' },
			scene: {
				entities: {
					cl2: pair('Cl', 'Cl', 150, 250, 150, 0),
					e0: e(194, 150),
					e1: e(206, 150),
					hcl: pair('H', 'Cl', 550, 650, 150, 0),
					e2: e(596, 150),
					e3: e(608, 150),
					dL: segment(200, 195, 200, 255, { arrow: 'end' }),
					dR: segment(600, 195, 600, 255, { arrow: 'end' }),
					qL: text(200, 300, '?', { size: 40, tone: 'unknown' }),
					qR: text(600, 300, '?', { size: 40, tone: 'unknown' }),
					lL: text(200, 370, 'chlorine in sunlight', { size: 18 }),
					lR: text(600, 370, 'hydrogen chloride in water', { size: 18 })
				}
			}
		},
		{
			short: 'Two ways to split',
			chapter: 'explore',
			title: 'Share them out, or give both to one atom',
			body: [
				'Use the switch. If the pair is shared out, each atom leaves with <b>one</b> electron. That is <b>homolytic fission</b> (“same-splitting”). An atom or group with an unpaired electron is a <b>radical</b>, written with a dot: $\\ce{Cl^.}$.',
				'If one atom takes <b>both</b> electrons, it becomes a negative ion and the other a positive ion. That is <b>heterolytic fission</b> (“different-splitting”).'
			],
			callout: {
				kind: 'insight',
				text: 'Two identical atoms pull equally, so sunlight splits $\\ce{Cl2}$ the even way: two chlorine radicals. Radicals are very reactive, because the lone electron is hungry for a partner.'
			},
			changes: [
				'− the H–Cl and arrows',
				'~ the Cl–Cl moves to the left',
				'+ a switch: how the pair splits',
				'+ a card'
			],
			metrics: splitScene('intact').metrics,
			interact: {
				kind: 'toggle',
				key: 'split',
				label: 'Split the pair',
				value: 'intact',
				options: [
					{ value: 'intact', label: 'Intact' },
					{ value: 'one', label: 'One each' },
					{ value: 'both', label: 'Both to one' }
				]
			},
			scene: splitScene('intact').scene,
			live: (v) => splitScene(String(v.split))
		},
		{
			short: 'Who takes the pair?',
			chapter: 'predict',
			title: 'When HCl splits in water, which atom takes both electrons?',
			body: [
				'In hydrogen chloride the bond is polar: chlorine pulls the shared electrons harder than hydrogen does. Water molecules help pull the atoms apart. Which atom leaves with both electrons?'
			],
			revealBody: [
				'<b>Chlorine takes the pair.</b> It is more electronegative (3.0 against 2.1), so the electrons were already closer to it. It leaves as a chloride ion, $\\ce{Cl-}$, and the hydrogen leaves as $\\ce{H+}$, a bare proton with no electrons at all.'
			],
			callout: {
				kind: 'tip',
				text: 'The rule of thumb: in heterolytic fission, the more electronegative atom takes the pair and becomes negative.'
			},
			changes: [
				'− the Cl–Cl and card',
				'+ an H–Cl with its pair',
				'+ electronegativity card',
				'~ (after you answer) the pair goes to Cl'
			],
			metrics: { split: '?', arrow: '?', charge: '?' },
			predict: {
				question: 'Which atom takes both electrons?',
				choices: [
					{ text: 'Chlorine: it is more electronegative', correct: true },
					{
						text: 'Hydrogen: it is the smaller atom, so it holds on tighter',
						hint: 'Size isn’t the test. Electronegativity is: Cl 3.0 pulls harder than H 2.1.'
					},
					{
						text: 'Neither: they share them out, one each, as in chlorine',
						hint: 'An even split suits two identical atoms. H and Cl pull unequally, and water pulls the ions apart.'
					}
				]
			},
			scene: { entities: hclScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: hclScene(true) },
							metrics: { split: 'heterolytic', arrow: '?', charge: '0 → 0' }
						}
					: {}
		},
		{
			short: 'The curly arrow',
			chapter: 'insight',
			title: 'One arrow per pair of electrons',
			body: [
				'Chemists draw these moves with a <b>curly arrow</b>. Its tail sits on the electrons that move (here, the bond line, which stands for the shared pair). Its head points to where they go. A full arrowhead means <b>a pair</b> of electrons.',
				'For homolytic fission, each electron goes its own way, so you draw two arrows with half heads, called <b>fish-hook arrows</b>. Each one carries <b>a single electron</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A line between two letters is a shared pair. Two dots beside a letter are a lone pair: two outer electrons not used in a bond.'
			},
			changes: [
				'~ dots become bond lines',
				'+ a full curly arrow on H–Cl',
				'+ two fish-hook arrows on Cl–Cl',
				'+ the products'
			],
			metrics: { split: 'both kinds', arrow: 'full and half', charge: '0 → 0' },
			scene: {
				entities: {
					...hclArrow(120, 140),
					rT: segment(270, 140, 340, 140, { arrow: 'end' }),
					pT: text(440, 140, '$\\ce{H+ + Cl-}$', { size: 24 }),
					kT: text(650, 140, 'full head: a pair', { size: 18, tone: 'accent' }),
					...cl2Hooks(110, 300),
					rB: segment(270, 300, 340, 300, { arrow: 'end' }),
					pB: text(440, 300, '$\\ce{Cl^. + Cl^.}$', { size: 24 }),
					kB: text(650, 300, 'half head: one electron', { size: 18, tone: 'accent' })
				}
			}
		},
		{
			short: 'Where arrows start',
			chapter: 'technique',
			title: 'Make a bond: where does the arrow start?',
			body: [
				'Now a bond forms. A hydroxide ion meets a hydrogen ion and they make water. The new O–H bond needs a pair of electrons. Tap the place where the curly arrow should start.'
			],
			revealBody: [
				'The arrow starts at a <b>lone pair on the oxygen</b> and points at the $\\ce{H+}$. That pair becomes the new O–H bond, so the arrow shows the bond being made.'
			],
			callout: {
				kind: 'warn',
				text: 'A curly arrow shows electrons moving, never atoms. It always starts at electrons: a lone pair or a bond. Never start one at $\\ce{H+}$ or any atom with nothing to give.'
			},
			changes: [
				'− the two rows',
				'+ a hydroxide ion and a hydrogen ion',
				'+ three places to tap',
				'~ (after you find it) the arrow appears'
			],
			metrics: tapScene(false).metrics,
			interact: {
				kind: 'tap',
				key: 'start',
				label: 'Tap where the arrow starts',
				mode: 'one',
				targets: TAPS,
				answer: ['tLp'],
				hints: [
					{
						targets: ['tH'],
						text: '$\\ce{H+}$ has no electrons at all, so nothing can flow from it. The arrow points to it.'
					},
					{
						targets: ['tBond'],
						text: 'Moving this pair would take electrons out of the O–H bond and break it. You want a new bond.'
					}
				]
			},
			scene: tapScene(false).scene,
			live: (v) => tapScene(v.revealed === true || String(v.start) === 'tLp')
		},
		{
			short: 'Counting charges',
			chapter: 'derive',
			title: 'Why the charges come out as they do',
			body: [
				'Count the electrons each atom <b>owns</b>: all of its lone-pair electrons, plus one from each bond it shares. Compare that with the outer electrons the free atom has (Cl 7, O 6, H 1). One more than that gives a charge of −1; one fewer gives +1.',
				'An arrow only moves electrons from one place to another, so <b>the total charge never changes</b>. Use the switch to check both reactions.'
			],
			callout: {
				kind: 'tip',
				text: 'The quick version: the atom the arrow points at gains a share of electrons and goes one step more negative; the atom the electrons leave goes one step more positive.'
			},
			changes: [
				'− the tap circles',
				'+ a switch between two reactions',
				'+ electron-counting card'
			],
			metrics: countScene('hcl').metrics,
			interact: {
				kind: 'toggle',
				key: 'rxn',
				label: 'Reaction',
				value: 'hcl',
				options: [
					{ value: 'hcl', label: 'H–Cl splits' },
					{ value: 'water', label: 'Water forms' }
				]
			},
			scene: countScene('hcl').scene,
			live: (v) => countScene(String(v.rxn))
		},
		{
			short: 'Givers and takers',
			chapter: 'insight',
			title: 'Arrows run from electron-rich to electron-poor',
			body: [
				'Almost every heterolytic arrow runs the same way: <b>from something rich in electrons to something short of them</b>. The giver has a lone pair, a negative charge or a π bond. The taker has a positive charge or a δ+ atom.',
				'A pair-giver is a <b>nucleophile</b> (“nucleus-lover”: it seeks positive charge). A pair-taker is an <b>electrophile</b> (“electron-lover”).'
			],
			callout: {
				kind: 'insight',
				text: 'Water and ammonia are neutral, yet they are nucleophiles: what counts is a lone pair to give, not a charge.'
			},
			changes: [
				'− the reactions and card',
				'+ nucleophiles card',
				'+ electrophiles card',
				'+ an arrow between them'
			],
			metrics: { split: 'heterolytic', arrow: 'rich → poor', charge: 'conserved' },
			scene: {
				entities: {
					nu: panel(
						40,
						90,
						280,
						['$\\ce{OH-}$', '$\\ce{H2O}$', '$\\ce{NH3}$', '$\\ce{Cl-}$', 'a C=C π bond'],
						{ title: 'Nucleophiles: give a pair', size: 18 }
					),
					el: panel(
						480,
						90,
						280,
						['$\\ce{H+}$', 'δ+ carbon in C–Br', 'δ+ end of $\\ce{Br2}$', '$\\ce{CH3+}$'],
						{ title: 'Electrophiles: take a pair', size: 18 }
					),
					flow: segment(335, 200, 465, 200, { arrow: 'end', tone: 'accent', width: 4 }),
					flowL: text(400, 230, 'electrons', { size: 16, tone: 'accent' }),
					foot: text(400, 400, 'every curly arrow: from a nucleophile to an electrophile', {
						size: 18
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A covalent bond is a shared pair of electrons.</li><li><b>Homolytic fission</b>: one electron to each atom, making <b>radicals</b> such as $\\ce{Cl^.}$. <b>Heterolytic fission</b>: both to one atom, making ions.</li><li>In a polar bond, the more electronegative atom takes the pair.</li><li>A full curly arrow moves a <b>pair</b>; a fish-hook moves <b>one</b> electron. Arrows start at a lone pair or a bond.</li><li>Arrows never change the total charge. They run from a <b>nucleophile</b> (pair-giver) to an <b>electrophile</b> (pair-taker).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: alkanes and free-radical substitution, where fish-hook arrows explain why chlorine and methane need light to react.'
			},
			changes: ['− the two cards and arrow', '+ both arrow types, small', '+ recap card'],
			metrics: { split: 'both kinds', arrow: 'full and half', charge: 'conserved' },
			scene: {
				entities: {
					...hclArrow(120, 150),
					...cl2Hooks(110, 300),
					rules: panel(330, 60, 440, RULES, { title: 'Curly arrows', size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Ultraviolet light splits a bromine molecule, $\\ce{Br2}$, by homolytic fission. What forms?',
			choices: [
				{ text: '$\\ce{Br+}$ and $\\ce{Br-}$' },
				{ text: 'two bromine radicals', correct: true },
				{ text: 'two $\\ce{Br-}$ ions' },
				{ text: 'one bromine atom with both electrons and one with none' }
			],
			explain:
				'Homolytic fission shares the bonding pair out, one electron to each atom, giving two radicals.'
		},
		{
			kind: 'choice',
			question: 'Where does the tail of a curly arrow start?',
			choices: [
				{ text: 'on the atom that will receive the electrons' },
				{ text: 'on any hydrogen atom' },
				{ text: 'on a positive charge' },
				{ text: 'on the electrons that move: a lone pair or a bond', correct: true }
			],
			explain: 'The tail sits on the electrons that move, and the head points to where they go.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a nucleophile?',
			choices: [
				{ text: '$\\ce{H+}$' },
				{ text: '$\\ce{OH-}$', correct: true },
				{ text: '$\\ce{CH3+}$' },
				{ text: '$\\ce{Na+}$' }
			],
			explain:
				'A nucleophile gives a pair of electrons. $\\ce{OH-}$ has lone pairs and a negative charge; the others are positive and short of electrons.'
		}
	]
};

export default lesson;
