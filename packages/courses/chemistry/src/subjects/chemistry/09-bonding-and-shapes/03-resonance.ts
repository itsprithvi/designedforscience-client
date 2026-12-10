import type { Entity } from '@dfs/engine';
import { molecule, type MoleculeEntity } from '@dfs/kit-chem-2d';
import { panel, polygon, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-bonding-and-shapes/03-resonance.md
 * Lewis structures are `molecule`s in 'letters' mode. A resonance hybrid is
 * drawn with fractional bond orders and the 'aromatic' bond style (one solid
 * line plus a faint dashed one); `charges` carry −, + and −⅔.
 *
 * Numbers: O₃ 3 × 6 = 18 outer electrons; 3 shared pairs over 2 bonds = 1.5.
 * Lengths: O=O in O₂ 121 pm, O–O in H₂O₂ 148 pm, both bonds in O₃ 128 pm.
 * CO₃²⁻ 4 + 3 × 6 + 2 = 24; 4 shared pairs over 3 bonds = 4/3 ≈ 1.33;
 * C–O 143 pm, C=O 120 pm, carbonate 129 pm. Benzene C–C 154, C=C 134,
 * ring bonds 140 pm, 9 pairs over 6 bonds = 1.5. NO₃⁻ 5 + 18 + 1 = 24, 4/3.
 * Formal charges: atom's outer electrons − (lone-pair electrons + half the
 * bond electrons): O with 1 bond and 3 lone pairs 6 − 7 = −1; middle O of
 * ozone 6 − 5 = +1; N in nitrate 5 − 4 = +1.
 */

type Entities = Record<string, Entity>;
type Form = 'a' | 'b' | 'c' | 'real';

const letters = (
	x: number,
	y: number,
	spec: { els: string[]; xy: number[]; bonds: number[] },
	o: Partial<MoleculeEntity>
) => molecule(x, y, spec, { mode: 'letters', ...o });

// ── Ozone ──────────────────────────────────────────────────────────────────
// Middle O at (0, −35); ends at (±85, 25). Lone-pair angles point away from the bonds.
const OZONE_XY = [0, -35, -85, 25, 85, 25];
function ozone(form: 'a' | 'b' | 'real', x = 230, y = 220, o: Partial<MoleculeEntity> = {}) {
	const real = form === 'real';
	const leftDouble = form === 'a';
	const two = (i: number, side: 1 | 2) => (side === 1 ? [i, 155, i, 275] : [i, 265, i, 25]);
	const three = (i: number, side: 1 | 2) =>
		side === 1 ? [i, 215, i, 125, i, 305] : [i, 325, i, 55, i, 235];
	const lp = real
		? [0, 90]
		: [0, 90, ...(leftDouble ? two(1, 1) : three(1, 1)), ...(leftDouble ? three(2, 2) : two(2, 2))];
	return letters(
		x,
		y,
		{
			els: ['O', 'O', 'O'],
			xy: OZONE_XY,
			bonds: [0, 1, real ? 1.5 : leftDouble ? 2 : 1, 0, 2, real ? 1.5 : leftDouble ? 1 : 2]
		},
		{
			lonePairs: lp,
			bondStyles: real ? ['aromatic', 'aromatic'] : ['', ''],
			charges: ['+', real ? '−½' : leftDouble ? '' : '−', real ? '−½' : leftDouble ? '−' : ''],
			chargeAngles: [30, real ? 200 : 80, real ? 340 : 100],
			...o
		}
	);
}

function ozoneScene(form: 'a' | 'b' | 'real') {
	const real = form === 'real';
	const left = real ? '128 pm' : form === 'a' ? '121 pm' : '148 pm';
	const right = real ? '128 pm' : form === 'a' ? '148 pm' : '121 pm';
	return {
		scene: {
			entities: {
				o3: ozone(form),
				lenL: text(150, 160, left, { size: 17, tone: real ? 'result' : 'muted' }),
				lenR: text(310, 160, right, { size: 17, tone: real ? 'result' : 'muted' }),
				oName: text(
					230,
					330,
					real ? 'the real molecule: a blend' : form === 'a' ? 'drawing A' : 'drawing B',
					{ size: 18, tone: real ? 'result' : 'ink' }
				),
				oData: panel(
					440,
					110,
					330,
					[
						'O=O in $\\ce{O2}$: 121 pm',
						'O–O in $\\ce{H2O2}$: 148 pm',
						'measured in ozone: both 128 pm'
					],
					{ title: 'Oxygen–oxygen bonds', size: 17, highlight: 2 }
				)
			}
		},
		metrics: {
			dr: 2,
			bo: real ? '1.5 and 1.5' : form === 'a' ? '2 and 1' : '1 and 2',
			len: real ? '128 pm' : '?'
		}
	};
}

// ── Carbonate and nitrate ──────────────────────────────────────────────────
// Middle atom at (0, 0); O0 up, O1 lower left, O2 lower right.
const TRI_XY = [0, 0, 0, -85, -74, 43, 74, 43];
/** Away-from-centre angle of each outer O. */
const AWAY = [90, 210, 330];
function tri(centre: 'C' | 'N', form: Form, x: number, y: number, o: Partial<MoleculeEntity> = {}) {
	const dbl = form === 'a' ? 0 : form === 'b' ? 1 : form === 'c' ? 2 : -1;
	const real = dbl < 0;
	const lp: number[] = [];
	const charges = [centre === 'N' ? '+' : ''];
	const chargeAngles = [centre === 'N' ? 30 : 45];
	for (let i = 0; i < 3; i++) {
		const a = AWAY[i]!;
		if (!real) {
			if (i === dbl) lp.push(i + 1, a - 45, i + 1, a + 45);
			else lp.push(i + 1, a, i + 1, a - 90, i + 1, a + 90);
		}
		charges.push(real ? '−⅔' : i === dbl ? '' : '−');
		chargeAngles.push(real ? a : a + 45);
	}
	const order = (i: number) => (real ? 4 / 3 : i === dbl ? 2 : 1);
	return letters(
		x,
		y,
		{
			els: [centre, 'O', 'O', 'O'],
			xy: TRI_XY,
			bonds: [0, 1, order(0), 0, 2, order(1), 0, 3, order(2)]
		},
		{
			lonePairs: lp,
			bondStyles: real ? ['aromatic', 'aromatic', 'aromatic'] : ['', '', ''],
			charges,
			chargeAngles,
			...o
		}
	);
}

/** Square brackets round an ion centred at (x, y), with its charge top right. */
function brackets(
	id: string,
	x: number,
	y: number,
	half: number,
	top: number,
	bottom: number,
	q: string
): Entities {
	return {
		[`${id}L`]: polygon(
			[x - half + 12, y - top, x - half, y - top, x - half, y + bottom, x - half + 12, y + bottom],
			{
				open: true,
				width: 2.5
			}
		),
		[`${id}R`]: polygon(
			[x + half - 12, y - top, x + half, y - top, x + half, y + bottom, x + half - 12, y + bottom],
			{
				open: true,
				width: 2.5
			}
		),
		[`${id}Q`]: text(x + half + 22, y - top, q, { size: 20, tone: 'blue' })
	};
}

function carbonateScene(revealed: boolean): Entities {
	return {
		co3: tri('C', revealed ? 'real' : 'a', 230, 225),
		...brackets('cb', 230, 225, 135, 135, 105, '2−'),
		cName: text(230, 375, revealed ? 'the real ion: all three alike' : 'one drawing of carbonate', {
			size: 18,
			tone: revealed ? 'result' : 'ink'
		}),
		cData: panel(
			450,
			100,
			320,
			[
				'C–O single bond: 143 pm',
				'C=O double bond: 120 pm',
				revealed ? 'carbonate: all three 129 pm' : 'carbonate: ? ? ?'
			],
			{ title: 'Carbon–oxygen bonds', size: 17, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

// ── Benzene ────────────────────────────────────────────────────────────────
const RING = Array.from({ length: 6 }, (_, i) => {
	const a = ((90 - 60 * i) * Math.PI) / 180;
	return [Math.cos(a), -Math.sin(a)] as const;
});
const BENZENE_XY = [
	...RING.flatMap(([c, s]) => [70 * c, 70 * s]),
	...RING.flatMap(([c, s]) => [118 * c, 118 * s])
];
const six = (v: string): string[] => Array.from({ length: 6 }, () => v);
function benzene(form: 'k1' | 'k2' | 'real', x = 220, y = 215, o: Partial<MoleculeEntity> = {}) {
	const bonds: number[] = [];
	for (let i = 0; i < 6; i++) {
		const order = form === 'real' ? 1.5 : (i + (form === 'k1' ? 0 : 1)) % 2 === 0 ? 2 : 1;
		bonds.push(i, (i + 1) % 6, order);
	}
	for (let i = 0; i < 6; i++) bonds.push(i, i + 6, 1);
	return letters(
		x,
		y,
		{ els: [...six('C'), ...six('H')], xy: BENZENE_XY, bonds },
		{
			bondStyles: [...six(form === 'real' ? 'aromatic' : ''), ...six('')],
			...o
		}
	);
}

function benzeneScene(form: 'k1' | 'k2' | 'real') {
	const real = form === 'real';
	return {
		scene: {
			entities: {
				bz: benzene(form),
				bName: text(
					220,
					375,
					real ? 'the real molecule: six alike' : form === 'k1' ? 'drawing 1' : 'drawing 2',
					{ size: 18, tone: real ? 'result' : 'ink' }
				),
				bData: panel(
					440,
					110,
					330,
					[
						'C–C single bond: 154 pm',
						'C=C double bond: 134 pm',
						real ? 'benzene: all six 140 pm' : 'drawing: 3 long, 3 short'
					],
					{ title: 'Carbon–carbon bonds', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { dr: 2, bo: real ? 1.5 : '2 or 1', len: real ? '140 pm' : '154 or 134 pm' }
	};
}

function nitrateScene(revealed: boolean): Entities {
	return {
		no3: tri('N', 'a', 220, 225),
		...brackets('nb', 220, 225, 135, 135, 105, '−'),
		nName: text(220, 375, 'nitrate, $\\ce{NO3-}$: one of 3 drawings', { size: 17, tone: 'muted' }),
		nWork: panel(
			440,
			100,
			330,
			[
				'$5 + 3 \\times 6 + 1 = 24$ electrons',
				'shared pairs: $2 + 1 + 1 = 4$',
				'N–O bonds: 3',
				revealed ? 'bond order $= 4 \\div 3 = 1.33$' : 'bond order = ?'
			],
			{ title: 'Nitrate', size: 17, highlight: 3 }
		)
	};
}

const RECAP = [
	'atoms stay put; only pairs move',
	'real molecule = blend of drawings',
	'bond order = shared pairs ÷ bonds',
	'blended bonds: equal, in between',
	'it never flips between drawings'
];

const lesson: LessonInput = {
	id: 'resonance',
	title: 'Resonance: when one drawing isn’t enough',
	summary:
		'Ozone’s two bonds are exactly the same length, yet no single Lewis structure can show that. The real molecule is a blend of drawings.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['dative-and-multiple-bonds'],
	metrics: [
		{ key: 'dr', label: 'Drawings' },
		{ key: 'bo', label: 'Bond order' },
		{ key: 'len', label: 'Bond length' }
	],
	goals: [
		{ text: 'See why one Lewis structure can’t describe ozone', step: 2 },
		{ text: 'Find a bond order by sharing the pairs out over the bonds', step: 3 },
		{ text: 'Explain that the real molecule is a blend that never flips', step: 5 },
		{ text: 'Spot resonance in benzene and nitrate', step: 7 }
	],
	steps: [
		{
			short: 'Ozone’s two bonds',
			chapter: 'problem',
			title: 'Which bond in ozone is the double one?',
			body: [
				'High in the sky, <b>ozone</b>, $\\ce{O3}$, soaks up harmful ultraviolet light from the Sun. Its Lewis structure has 18 outer electrons: one O=O double bond, one O–O single bond.',
				'A double bond between oxygens is 121 pm long; a single one is 148 pm. So ozone should have one short bond and one long one. But when chemists measure it, <b>both bonds are 128 pm</b>. Why?'
			],
			callout: {
				kind: 'concept',
				text: 'The + and − mark charges inside the drawing. The end oxygen with one bond and three lone pairs has 7 electrons of its own, one more than an O atom, so it is −. The middle one has 5, so it is +.'
			},
			changes: [
				'+ ozone’s Lewis structure',
				'+ the bond lengths it predicts',
				'+ the measured lengths'
			],
			metrics: { dr: 1, bo: '2 and 1', len: '?' },
			scene: {
				entities: {
					...ozoneScene('a').scene.entities,
					oName: text(230, 330, 'ozone, $\\ce{O3}$', { size: 18 }),
					q: text(230, 385, 'one long, one short?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Two good drawings',
			chapter: 'explore',
			title: 'Two drawings, equally good',
			body: [
				'There is no reason the double bond should be on the left. Put it on the right and you get drawing B: the same atoms in the same places, with the electron pairs moved. Both drawings follow every rule.',
				'Switch between A, B and the real molecule. Neither drawing alone matches the measurement. The real molecule is a <b>blend</b> of the two, with two identical bonds.'
			],
			callout: {
				kind: 'tip',
				text: 'Drawings like A and B are called <b>resonance structures</b>. Chemists join them with a double-headed arrow, A ↔ B, and call the blend the resonance hybrid.'
			},
			changes: [
				'− the question',
				'~ the double bond moves between sides',
				'+ the real, blended molecule'
			],
			metrics: ozoneScene('a').metrics,
			interact: {
				kind: 'toggle',
				key: 'form',
				label: 'Ozone',
				value: 'a',
				options: [
					{ value: 'a', label: 'Drawing A' },
					{ value: 'b', label: 'Drawing B' },
					{ value: 'real', label: 'Real' }
				]
			},
			scene: ozoneScene('a').scene,
			live: (v) => {
				const f = String(v.form);
				return ozoneScene(f === 'b' || f === 'real' ? f : 'a');
			}
		},
		{
			short: 'Share the pairs out',
			chapter: 'derive',
			title: 'Bond order: share the pairs over the bonds',
			body: [
				'Count the shared pairs in either drawing: 2 in the double bond plus 1 in the single bond, 3 pairs. In the real molecule those 3 pairs are spread over <b>2 bonds</b>, so each bond has $3 \\div 2 = 1.5$ pairs.',
				'The number of shared pairs per bond is the <b>bond order</b>. A bond of order 1.5 sits between a single and a double bond, so its length, 128 pm, sits between 148 pm and 121 pm. The extra pair is not stuck between two atoms: it is <b>delocalised</b>, spread over all three.'
			],
			callout: {
				kind: 'insight',
				text: 'The charge is spread too. Each end oxygen carries half a negative charge, which is why the hybrid shows −½ on both ends.'
			},
			changes: ['− the switch', '~ the real molecule, both bonds 1.5', '+ bond-order working'],
			metrics: { dr: 2, bo: 1.5, len: '128 pm' },
			scene: {
				entities: {
					o3: ozone('real'),
					lenL: text(150, 160, '128 pm', { size: 17, tone: 'result' }),
					lenR: text(310, 160, '128 pm', { size: 17, tone: 'result' }),
					oName: text(230, 330, 'the real molecule: a blend', { size: 18, tone: 'result' }),
					oData: panel(
						440,
						110,
						330,
						[
							'shared pairs: $2 + 1 = 3$',
							'bonds: 2',
							'bond order $= 3 \\div 2 = 1.5$',
							'between single (1) and double (2)'
						],
						{ title: 'Bond order', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Chalk and eggshells',
			chapter: 'predict',
			title: 'How long are carbonate’s three bonds?',
			body: [
				'The carbonate ion, $\\ce{CO3^2-}$, is in chalk, limestone, marble and eggshells. It has $4 + 3 \\times 6 + 2 = 24$ outer electrons. One drawing has one C=O double bond and two C–O single bonds, each on an O with a − charge.',
				'What do you expect the three carbon–oxygen bonds to measure?'
			],
			revealBody: [
				'<b>All three are the same: 129 pm.</b> The double bond can go to any of the three oxygens, so there are three equally good drawings, and the real ion is a blend of all three.',
				'There are 4 shared pairs over 3 bonds: bond order $4 \\div 3 \\approx 1.33$. So each bond is nearer a single bond than a double, and the 2− charge is spread over three oxygens, −⅔ each.'
			],
			callout: {
				kind: 'tip',
				text: 'The extra 2 electrons in the count come from the ion’s 2− charge. For a positive ion, take electrons away instead.'
			},
			changes: [
				'− ozone',
				'+ one drawing of the carbonate ion',
				'~ (after you answer) the real ion: three equal bonds'
			],
			metrics: { dr: '?', bo: '?', len: '?' },
			predict: {
				question: 'In a carbonate ion, the three C–O bonds are…',
				choices: [
					{
						text: 'one short (120 pm) and two long (143 pm), as drawn',
						hint: 'The drawing could put the double bond on any of the three oxygens. Nothing makes one oxygen special.'
					},
					{
						text: 'changing: the double bond hops from one oxygen to the next',
						hint: 'Measure as fast as you like, and you never catch one short bond. The ion doesn’t flip between drawings.'
					},
					{ text: 'all the same length, between 120 and 143 pm', correct: true },
					{
						text: 'all double bonds, 120 pm',
						hint: 'That would need 6 shared pairs. There are only 4 shared pairs for the 3 bonds.'
					}
				]
			},
			scene: { entities: carbonateScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: carbonateScene(true) },
							metrics: { dr: 3, bo: '1.33', len: '129 pm' }
						}
					: {}
		},
		{
			short: 'A blend, not a flip',
			chapter: 'insight',
			title: 'The real ion is always the blend',
			body: [
				'The three drawings are not three kinds of carbonate taking turns. They are three incomplete pictures of <b>one</b> real ion, which is the same all the time.',
				'Think of green paint made from blue and yellow. It is not blue one second and yellow the next: it is green all the time. Resonance structures are the blue and the yellow; the real ion is the green.'
			],
			callout: {
				kind: 'warn',
				text: 'Resonance does not mean the molecule flips back and forth. The double-headed arrow ↔ joins drawings; it is not a reaction arrow, and nothing moves.'
			},
			changes: [
				'− the bond-length card',
				'+ all three drawings, side by side',
				'~ the real ion below them'
			],
			metrics: { dr: 3, bo: '1.33', len: '129 pm' },
			scene: {
				entities: {
					ra: tri('C', 'a', 140, 130, { spread: 0.7, lonePairs: [] }),
					rb: tri('C', 'b', 400, 130, { spread: 0.7, lonePairs: [] }),
					rc: tri('C', 'c', 660, 130, { spread: 0.7, lonePairs: [] }),
					ar1: text(270, 135, '↔', { size: 28 }),
					note: text(400, 208, '(lone pairs left out)', { size: 15, tone: 'muted' }),
					ar2: text(530, 135, '↔', { size: 28 }),
					co3: tri('C', 'real', 400, 320, { spread: 0.75 }),
					cName: text(600, 330, 'the real ion', { size: 18, tone: 'result' }),
					cName2: text(600, 358, '(always this)', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'Benzene’s ring',
			chapter: 'explore',
			title: 'Benzene: six carbons, six equal bonds',
			body: [
				'Benzene, $\\ce{C6H6}$, is a ring of six carbon atoms. A Lewis structure needs alternating single and double bonds round the ring, and there are two ways to place them.',
				'Switch between the two drawings and the real molecule. Every ring bond in real benzene is <b>140 pm</b>, between a single and a double bond: 9 shared pairs over 6 bonds, bond order 1.5.'
			],
			callout: {
				kind: 'insight',
				text: 'The three “extra” pairs in benzene are delocalised round the whole ring. This makes benzene much more stable than a ring with three fixed double bonds would be.'
			},
			changes: ['− the carbonate drawings', '+ the benzene ring', '+ carbon–carbon bond lengths'],
			metrics: benzeneScene('k1').metrics,
			interact: {
				kind: 'toggle',
				key: 'bz',
				label: 'Benzene',
				value: 'k1',
				options: [
					{ value: 'k1', label: 'Drawing 1' },
					{ value: 'k2', label: 'Drawing 2' },
					{ value: 'real', label: 'Real' }
				]
			},
			scene: benzeneScene('k1').scene,
			live: (v) => {
				const f = String(v.bz);
				return benzeneScene(f === 'k2' || f === 'real' ? f : 'k1');
			}
		},
		{
			short: 'Spot it yourself',
			chapter: 'technique',
			title: 'Bond order in the nitrate ion',
			body: [
				'Look for resonance whenever you can move a double bond to an equally good place <b>without moving any atom</b>. The nitrate ion, $\\ce{NO3-}$, found in fertilisers, has the same shape of drawing as carbonate.',
				'Count the shared pairs in this drawing, then share them over the three N–O bonds. What is the bond order of each bond in the real ion?'
			],
			revealBody: [
				'<b>1.33.</b> The drawing has $2 + 1 + 1 = 4$ shared pairs over 3 bonds: $4 \\div 3 \\approx 1.33$, the same as carbonate. The double bond could be on any of the three oxygens, so all three bonds are equal.'
			],
			callout: {
				kind: 'tip',
				text: 'Same atoms in the same places, pairs moved, every drawing equally good: that is resonance. If an atom has to move, it is a different molecule, not a resonance structure.'
			},
			changes: ['− benzene', '+ one drawing of nitrate', '+ the count'],
			metrics: { dr: 3, bo: '?', len: '–' },
			interact: {
				kind: 'input',
				prompt: 'Bond order of each N–O bond: …',
				answer: 1.33,
				tolerance: 0.01,
				hints: [
					{
						values: [1.5],
						text: 'That is right for ozone and benzene. Here there are 4 pairs over 3 bonds.'
					},
					{
						values: [2, 1],
						text: 'That is one bond in the drawing. The real ion shares 4 pairs equally over all 3 bonds.'
					},
					{ values: [0.75], text: 'Divide the pairs by the bonds: 4 ÷ 3, not 3 ÷ 4.' }
				],
				otherHint:
					'Shared pairs: 2 in the double bond and 1 in each single bond. Divide by the 3 bonds.'
			},
			scene: { entities: nitrateScene(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: nitrateScene(true) }, metrics: { dr: 3, bo: '1.33', len: '–' } }
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>When a double bond can sit in two or more equally good places, one Lewis structure isn’t enough. These drawings are <b>resonance structures</b>, joined by ↔.</li><li>Only electron pairs move between them; atoms stay put.</li><li>The real molecule is a <b>blend</b> (the resonance hybrid), the same all the time. It never flips.</li><li><b>Bond order</b> = shared pairs ÷ bonds: ozone and benzene 1.5, carbonate and nitrate 1.33.</li><li>Blended bonds are all equal, between single and double in length; the pairs and charge are <b>delocalised</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Lewis structures are flat, but molecules are not. Why is water bent?'
			},
			changes: ['− nitrate', '+ ozone and benzene as blends', '+ recap card'],
			metrics: { dr: '2 or more', bo: '1.5, 1.33', len: 'in between' },
			scene: {
				entities: {
					o3: ozone('real', 200, 120, { spread: 0.8 }),
					bz: benzene('real', 200, 300, { spread: 0.7 }),
					rules: panel(410, 80, 365, RECAP, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In the ethanoate ion, $\\ce{CH3COO-}$, the two C–O bonds share 3 pairs between them, blended by resonance. What is the bond order of each C–O bond?',
			answer: 1.5,
			tolerance: 0.01,
			explain: 'Bond order = shared pairs ÷ bonds $= 3 \\div 2 = 1.5$.'
		},
		{
			kind: 'choice',
			question: 'Which statement about resonance is true?',
			choices: [
				{ text: 'The molecule flips quickly between the drawings' },
				{ text: 'The atoms move to new places in each drawing' },
				{
					text: 'The real molecule is one blend of the drawings, the same all the time',
					correct: true
				}
			],
			explain:
				'Resonance structures are only drawings; the real hybrid never flips, and only electron pairs differ between drawings.'
		},
		{
			kind: 'choice',
			question:
				'An O–O single bond is 148 pm and an O=O double bond is 121 pm. In ozone, both O–O bonds are…',
			choices: [
				{ text: '148 pm' },
				{ text: 'the same length, between 121 and 148 pm', correct: true },
				{ text: 'one 121 pm and one 148 pm' }
			],
			explain: 'Each bond has order 1.5, so both are equal and in between (about 128 pm).'
		}
	]
};

export default lesson;
