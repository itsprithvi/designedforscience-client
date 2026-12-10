import type { Entity } from '@dfs/engine';
import { molecule, orbital, type MoleculeSpec } from '@dfs/kit-chem-2d';
import { circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-organic-foundations/05-stereoisomers.md
 * Carvone: ring a0–a5 (a0 = C=O carbon at the top, clockwise), O, methyl on a1,
 * isopropenyl on a4 by a wedge. With H behind, priorities isopropenyl > C6 > C4
 * run clockwise: the wedge drawing is (R)-carvone (spearmint); its x-mirror is
 * (S)-carvone (caraway). C10H14O.
 *
 * π overlap = cos(twist); π bond ≈ 610 − 350 = 260 kJ/mol against RT ≈ 2.5 kJ/mol.
 * cis-but-2-ene 3.7 °C, trans 0.9 °C. Turning the redrawn mirror CHFClBr by
 * 0/120/240° always matches 2 of 4 places.
 */

type Entities = Record<string, Entity>;
type XY = [number, number];

const rad = (a: number) => (a * Math.PI) / 180;
const at = (o: XY, a: number, d: number): XY => [
	o[0] + d * Math.cos(rad(a)),
	o[1] - d * Math.sin(rad(a))
];

// ── carvone ────────────────────────────────────────────────────────────────
function carvone(mirror: boolean): MoleculeSpec {
	const ring = [0, 1, 2, 3, 4, 5].map((k) => at([0, 0], 90 - 60 * k, 50));
	const c8 = at(ring[4]!, 210, 50);
	const pts: XY[] = [
		...ring,
		at(ring[0]!, 90, 50),
		at(ring[1]!, 30, 50),
		c8,
		at(c8, 270, 50),
		at(c8, 150, 50)
	];
	return {
		els: ['C', 'C', 'C', 'C', 'C', 'C', 'O', 'C', 'C', 'C', 'C'],
		xy: pts.flatMap(([x, y]) => [mirror ? -x : x, y]),
		bonds: [
			0, 1, 1, 1, 2, 2, 2, 3, 1, 3, 4, 1, 4, 5, 1, 5, 0, 1, 0, 6, 2, 1, 7, 1, 4, 8, 1, 8, 9, 2, 8,
			10, 1
		]
	};
}
const CARVONE_STYLES = ['', '', '', '', '', '', '', '', 'wedge', '', ''];
const carv = (x: number, y: number, mirror: boolean, spread: number) =>
	molecule(x, y, carvone(mirror), { mode: 'skeletal', spread, bondStyles: CARVONE_STYLES });

// ── C=C molecules with four groups ─────────────────────────────────────────
/** C0, C1 and four groups g0 (C0, upper), g1 (C0, lower), g2, g3 (C1); angles of g2 and g3 given. */
function alkene(groups: [string, string, string, string], a2: number, a3: number) {
	const c0: XY = [-35, 0];
	const c1: XY = [35, 0];
	const pts: XY[] = [c0, c1, at(c0, 120, 62), at(c0, 240, 62), at(c1, a2, 62), at(c1, a3, 62)];
	const spec: MoleculeSpec = {
		els: ['C', 'C', ...groups.map((g) => (g === 'H' ? 'H' : 'C'))],
		xy: pts.flat(),
		bonds: [0, 1, 2, 0, 2, 1, 0, 3, 1, 1, 4, 1, 1, 5, 1]
	};
	const labels = [
		'C',
		'C',
		...groups.map((g, i) => (g === 'H' ? 'H' : i < 2 ? '$\\ce{H3C}$' : '$\\ce{CH3}$'))
	];
	return { spec, labels };
}
const alk = (x: number, y: number, g: [string, string, string, string], a2: number, a3: number) => {
	const { spec, labels } = alkene(g, a2, a3);
	return molecule(x, y, spec, { mode: 'letters', atomLabels: labels });
};
const CIS: [string, string, string, string] = ['CH3', 'H', 'CH3', 'H'];
const PROPENE: [string, string, string, string] = ['CH3', 'H', 'H', 'H'];

// ── step 2: twisting the π bond ────────────────────────────────────────────
function twistScene(t: number) {
	const pct = Math.round(Math.cos(rad(t)) * 100);
	return {
		scene: {
			entities: {
				back: orbital(260, 225, 'pz', {
					r: 80,
					tone: 'accent',
					alpha: 0.55,
					turn: -t,
					origin: [260, 225]
				}),
				front: orbital(260, 225, 'pz', { r: 80, tone: 'blue' }),
				fL: text(260, 345, 'front carbon’s p orbital', { size: 17 }),
				bL: text(260, 375, 'back carbon’s p orbital', { size: 17, tone: 'accent' }),
				card: panel(480, 120, 290, [`twist: ${t}°`, `π overlap: ${pct}%`, 'σ bond: unchanged'], {
					title: 'Looking along C=C',
					size: 18,
					highlight: 1
				})
			}
		},
		metrics: { mol: 'C=C bond', kind: '—', check: `${pct}% overlap` }
	};
}

// ── step 3: cis or trans? ──────────────────────────────────────────────────
function cisTransScene(revealed: boolean): Entities {
	const out: Entities = { cis: alk(210, 210, CIS, 60, 300) };
	if (revealed) {
		out.trans = alk(610, 210, CIS, 300, 60);
		out.cisL = text(210, 320, 'cis-but-2-ene', { size: 20 });
		out.cisB = text(210, 350, 'boils at 4 °C', { size: 17, tone: 'muted' });
		out.trL = text(610, 320, 'trans-but-2-ene', { size: 20 });
		out.trB = text(610, 350, 'boils at 1 °C', { size: 17, tone: 'muted' });
	} else {
		out.cisL = text(210, 320, 'both $\\ce{CH3}$ on the same side', { size: 18 });
		out.box = rect(470, 120, 280, 180, { dashed: true, tone: 'muted' });
		out.boxQ = text(610, 210, '?', { size: 46, tone: 'unknown' });
	}
	return out;
}

// ── step 4: swapping groups ────────────────────────────────────────────────
function swapScene(swapped: boolean) {
	const [a2, a3] = swapped ? [300, 60] : [60, 300];
	return {
		scene: {
			entities: {
				b2: alk(220, 140, CIS, a2, a3),
				b2L: text(400, 140, swapped ? 'trans-but-2-ene: new molecule' : 'cis-but-2-ene', {
					size: 19,
					anchor: 'start',
					tone: swapped ? 'result' : 'ink'
				}),
				pr: alk(220, 320, PROPENE, a2, a3),
				prL: text(400, 320, swapped ? 'propene: the same molecule' : 'propene', {
					size: 19,
					anchor: 'start',
					tone: swapped ? 'muted' : 'ink'
				})
			}
		},
		metrics: { mol: 'but-2-ene', kind: 'cis–trans', check: '2 different groups' }
	};
}

// ── steps 5–6: CHFClBr ─────────────────────────────────────────────────────
type Slot = 'P' | 'W' | 'B';
const SLOT_ANGLE: Record<Slot, number> = { P: 210, W: 330, B: 270 };
/** Atoms: C, H, F, Cl, Br. `where` gives the slot of F, Cl, Br. */
function chiral(where: [Slot, Slot, Slot], mirror = false) {
	const pts: XY[] = [
		[0, 0],
		at([0, 0], 90, 72),
		...where.map((s) => at([0, 0], SLOT_ANGLE[s], 80))
	];
	const spec: MoleculeSpec = {
		els: ['C', 'H', 'F', 'Cl', 'Br'],
		xy: pts.flatMap(([x, y]) => [mirror ? -x : x, y]),
		bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1]
	};
	const style = (s: Slot) => (s === 'W' ? 'wedge' : s === 'B' ? 'hash' : '');
	return { spec, styles: ['', ...where.map(style)] };
}
const chir = (x: number, y: number, where: [Slot, Slot, Slot], mirror = false) => {
	const { spec, styles } = chiral(where, mirror);
	return molecule(x, y, spec, { mode: 'ball', r: 18, bondStyles: styles });
};
const ORIGINAL: [Slot, Slot, Slot] = ['P', 'W', 'B'];
/** Slots of F, Cl, Br in the redrawn mirror image after 0, 1 or 2 thirds of a turn. */
const TURNS: [Slot, Slot, Slot][] = [
	['P', 'B', 'W'],
	['W', 'P', 'B'],
	['B', 'W', 'P']
];
const MATCHED = ['F', 'Br', 'Cl'];

function turnScene(k: number) {
	return {
		scene: {
			entities: {
				mL: chir(220, 215, ORIGINAL),
				mLL: text(220, 350, 'the molecule', { size: 18 }),
				mR: chir(470, 215, TURNS[k]!),
				mRL: text(470, 350, 'mirror image, turned', { size: 18 }),
				card: panel(
					590,
					110,
					180,
					['H: matches', `${MATCHED[k]}: matches`, 'other 2: swapped', 'match: 2 of 4'],
					{ title: 'Compare', size: 17, highlight: 3 }
				)
			}
		},
		metrics: { mol: 'CHFClBr', kind: 'enantiomers', check: '2 of 4' }
	};
}

// ── step 7: butan-2-ol ─────────────────────────────────────────────────────
function butan2ol(): MoleculeSpec {
	const C: XY[] = [0, 1, 2, 3].map((i) => [(i - 1.5) * 70, 0]);
	const els = ['C', 'C', 'C', 'C', 'O', 'H'];
	const pts: XY[] = [...C, [-35, 62], [-35, 112]];
	const bonds = [0, 1, 1, 1, 2, 1, 2, 3, 1, 1, 4, 1, 4, 5, 1];
	const addH = (c: number, a: number) => {
		els.push('H');
		pts.push(at(C[c]!, a, 56));
		bonds.push(c, pts.length - 1, 1);
	};
	for (const a of [90, 270, 180]) addH(0, a);
	addH(1, 90);
	for (const a of [90, 270]) addH(2, a);
	for (const a of [90, 270, 0]) addH(3, a);
	return { els, xy: pts.flat(), bonds };
}
const TAPS = ['c1', 'c2', 'c3', 'c4'];

function bolScene(found: boolean) {
	const entities: Entities = {
		bol: molecule(290, 200, butan2ol(), { mode: 'letters' })
	};
	TAPS.forEach((id, i) => {
		const ok = found && id === 'c2';
		entities[id] = circle(290 + (i - 1.5) * 70, 200, 20, {
			tone: ok ? 'result' : 'muted',
			dashed: !ok
		});
	});
	entities.card = panel(
		520,
		120,
		250,
		found
			? ['carbon 2 carries:', 'H and OH', '$\\ce{CH3}$ and $\\ce{CH2CH3}$', '4 different: chiral']
			: ['tap the chiral carbon'],
		{ title: 'Butan-2-ol', size: 17, ...(found ? { highlight: 3 } : {}) }
	);
	return {
		scene: { entities },
		metrics: found
			? { mol: 'butan-2-ol', kind: 'chiral carbon', check: '4 different groups' }
			: { mol: 'butan-2-ol', kind: '?', check: '?' }
	};
}

const RULES = [
	'Same bonds, different 3D arrangement',
	'C=C can’t turn: cis and trans',
	'Needs 2 different groups on each C',
	'4 different groups: chiral carbon',
	'Mirror images: enantiomers'
];

const lesson: LessonInput = {
	id: 'stereoisomers',
	title: 'Cis–trans and mirror-image molecules',
	summary:
		'Pudina and shahi jeera owe their smells to the same molecule, carvone, with the same bonds in the same order. The difference is which way it faces in space.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['structural-isomers', 'sigma-and-pi'],
	metrics: [
		{ key: 'mol', label: 'Molecule' },
		{ key: 'kind', label: 'Type' },
		{ key: 'check', label: 'Check' }
	],
	goals: [
		{ text: 'Explain why a C=C double bond can’t turn, using the π bond', step: 2 },
		{ text: 'Recognise cis and trans isomers, such as cis- and trans-but-2-ene', step: 3 },
		{
			text: 'State and justify the condition for cis–trans isomers: two different groups on each carbon of the C=C',
			step: 4
		},
		{
			text: 'Explain chirality: four different groups give two mirror images that can’t be laid on top of each other',
			step: 6
		},
		{ text: 'Find the chiral carbon in a molecule', step: 7 }
	],
	steps: [
		{
			short: 'Two smells',
			chapter: 'problem',
			title: 'One molecule, two smells?',
			body: [
				'Pudina leaves (spearmint) and shahi jeera seeds (caraway) smell completely different. Yet the molecule behind both smells is <b>carvone</b>, $\\ce{C10H14O}$, with exactly the same atoms bonded in exactly the same order.',
				'Look closely: one drawing is the <b>mirror image</b> of the other. How can a mirror image be a different substance, with a different smell?'
			],
			callout: {
				kind: 'concept',
				text: 'The wedge-shaped bond points towards you, out of the page. A molecule is 3D; the wedge shows which way the side group points.'
			},
			changes: ['+ carvone and its mirror image', '+ a mirror line', '+ what each smells of'],
			metrics: { mol: 'carvone', kind: '?', check: '?' },
			scene: {
				entities: {
					cvL: carv(210, 200, false, 1.2),
					mirror: segment(400, 85, 400, 325, { dashed: true, tone: 'muted' }),
					cvR: carv(590, 200, true, 1.2),
					q: text(400, 55, '?', { size: 40, tone: 'unknown' }),
					lL: text(210, 355, 'carvone in pudina (spearmint)', { size: 17 }),
					lR: text(590, 355, 'carvone in shahi jeera (caraway)', { size: 17 }),
					fL: text(210, 388, '$\\ce{C10H14O}$', { size: 18, tone: 'muted' }),
					fR: text(590, 388, '$\\ce{C10H14O}$', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'A bond that won’t turn',
			chapter: 'explore',
			title: 'Why a double bond can’t twist',
			body: [
				'A C=C double bond is a σ bond plus a π bond. The π bond is the sideways overlap of a p orbital on each carbon. Here you look straight along the bond, so the two p orbitals sit one behind the other.',
				'Drag the slider to twist the back carbon. The overlap shrinks, and at 90° it is gone: <b>the π bond is broken</b>. The σ bond lies along the axis, so twisting doesn’t change it.'
			],
			callout: {
				kind: 'insight',
				text: 'Breaking the π bond costs about 260 kJ/mol. Molecules bumping into each other at room temperature carry only about 2.5 kJ/mol, about 100 times too little. So at room temperature a C=C stays put.'
			},
			changes: [
				'− the carvones and mirror',
				'+ two p orbitals seen end on',
				'+ a twist slider',
				'+ overlap card'
			],
			metrics: twistScene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Twist the back carbon', min: 0, max: 90, step: 15, value: 0 }
				]
			},
			scene: twistScene(0).scene,
			live: (v) => twistScene(Math.max(0, Math.min(90, Math.round((Number(v.t) || 0) / 15) * 15)))
		},
		{
			short: 'Same side or opposite',
			chapter: 'predict',
			title: 'Can the CH₃ groups swap sides?',
			body: [
				'In this but-2-ene, both $\\ce{CH3}$ groups are on the same side of the C=C. Could the molecule turn its right-hand carbon over, so the $\\ce{CH3}$ groups end up on opposite sides, at room temperature?'
			],
			revealBody: [
				'<b>No: it would have to break the π bond.</b> So the two arrangements can’t turn into each other. They are two different molecules: <b>cis</b> (same side, from Latin “on this side”) and <b>trans</b> (“across”).',
				'Both are $\\ce{C4H8}$ with the same bonds in the same order, yet they boil at different temperatures. Molecules like this, differing only in how their atoms point in space, are <b>stereoisomers</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Single bonds can turn freely, so a C–C single bond never gives cis and trans forms. It takes something rigid: a double bond, or a ring.'
			},
			changes: [
				'− the orbitals and card',
				'+ cis-but-2-ene',
				'+ an empty box',
				'~ (after you answer) trans-but-2-ene appears'
			],
			metrics: { mol: 'but-2-ene', kind: '?', check: '—' },
			predict: {
				question: 'At room temperature, can the $\\ce{CH3}$ groups end up on opposite sides?',
				choices: [
					{
						text: 'Yes: the molecule twists freely about the C=C',
						hint: 'Twisting about a C=C breaks the π bond: about 260 kJ/mol, far more than room temperature supplies.'
					},
					{
						text: 'No: it would have to break the π bond, so the two forms are different molecules',
						correct: true
					},
					{
						text: 'No: the $\\ce{CH3}$ groups can never be on opposite sides',
						hint: 'They can be: that molecule exists. It just can’t be made from this one by turning.'
					}
				]
			},
			scene: { entities: cisTransScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: cisTransScene(true) },
							metrics: { mol: 'but-2-ene', kind: 'cis–trans', check: '—' }
						}
					: {}
		},
		{
			short: 'When is it possible?',
			chapter: 'derive',
			title: 'Two different groups on each carbon',
			body: [
				'Swap the two groups on the right-hand carbon. In but-2-ene, the $\\ce{CH3}$ and H change places, and you get trans-but-2-ene: a different molecule. In propene, that carbon holds two H atoms, so swapping them gives exactly the same molecule.',
				'So cis–trans isomers need <b>two different groups on each carbon of the C=C</b>. If either carbon carries two identical groups, there is only one form.'
			],
			callout: {
				kind: 'tip',
				text: 'When the four groups are all different, chemists use E (opposite, from German “entgegen”) and Z (same side, “zusammen”) with priority rules. For but-2-ene, Z is cis and E is trans.'
			},
			changes: [
				'− cis and trans side by side',
				'+ but-2-ene and propene, one above the other',
				'+ a switch: swap the groups'
			],
			metrics: swapScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'swap',
				label: 'Right-hand carbon',
				value: 'before',
				options: [
					{ value: 'before', label: 'Before' },
					{ value: 'swapped', label: 'Swapped' }
				]
			},
			scene: swapScene(false).scene,
			live: (v) => swapScene(String(v.swap) === 'swapped')
		},
		{
			short: 'Mirror images',
			chapter: 'insight',
			title: 'Four different groups and a mirror',
			body: [
				'Now a carbon with four single bonds to <b>four different atoms</b>: H, F, Cl and Br. Single bonds can turn, so cis and trans don’t apply. But look in the mirror.',
				'The mirror image has the same atoms joined in the same way, like your left and right hands. A molecule that can’t be laid exactly on top of its mirror image is <b>chiral</b> (from the Greek for hand), and the carbon with four different groups is a <b>chiral carbon</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The hashed bond points away from you, behind the page; the wedge comes towards you. A carbon’s four bonds point to the corners of a tetrahedron.'
			},
			changes: [
				'− but-2-ene and propene',
				'+ a carbon with four different atoms',
				'+ its mirror image'
			],
			metrics: { mol: 'CHFClBr', kind: 'mirror images', check: '?' },
			scene: {
				entities: {
					mL: chir(230, 215, ORIGINAL),
					mirror: segment(400, 90, 400, 330, { dashed: true, tone: 'muted' }),
					mR: chir(570, 215, ORIGINAL, true),
					mLL: text(230, 350, 'a molecule', { size: 18 }),
					mRL: text(570, 350, 'its mirror image', { size: 18 })
				}
			}
		},
		{
			short: 'Try to match',
			chapter: 'prove',
			title: 'Turn it all you like: it never fits',
			body: [
				'Here is the mirror image again, redrawn the same way round: swapping any two groups on a chiral carbon gives its mirror image. Turn it about its C–H bond, a third of a turn at a time.',
				'Whatever you do, only <b>2 of the 4</b> groups ever line up with the original. The two molecules can’t be laid on top of each other. They are different molecules, a pair called <b>enantiomers</b> (or optical isomers).'
			],
			callout: {
				kind: 'warn',
				text: 'A mirror image is not automatically the same molecule. Enantiomers have the same bonds in the same order, so you can only tell them apart in 3D: turn one and try to lay it exactly on the other.'
			},
			changes: [
				'− the mirror line',
				'~ the mirror image is redrawn the same way round',
				'+ a switch to turn it',
				'+ compare card'
			],
			metrics: turnScene(0).metrics,
			interact: {
				kind: 'toggle',
				key: 'turn',
				label: 'Turn the right one',
				value: '0',
				options: [
					{ value: '0', label: '0°' },
					{ value: '1', label: '120°' },
					{ value: '2', label: '240°' }
				]
			},
			scene: turnScene(0).scene,
			live: (v) => {
				const k = String(v.turn);
				return turnScene(k === '1' ? 1 : k === '2' ? 2 : 0);
			}
		},
		{
			short: 'Find the chiral carbon',
			chapter: 'technique',
			title: 'Which carbon is chiral?',
			body: [
				'A chiral carbon carries four different groups. Check each carbon of butan-2-ol: look at all four things bonded to it, counting whole groups, not only the first atom. Tap the chiral carbon.'
			],
			revealBody: [
				'Carvone has one chiral carbon too: the ring carbon holding the side group. Your nose’s smell receptors are themselves chiral molecules, so they fit one carvone better than the other, like a right hand in a right glove. That is why pudina and shahi jeera smell different.'
			],
			callout: {
				kind: 'insight',
				text: 'Enantiomers boil and melt at the same temperatures. One way to tell them apart: they turn polarised light by equal amounts in opposite directions. That is why they are also called optical isomers.'
			},
			changes: [
				'− the two molecules and card',
				'+ butan-2-ol with a circle on each carbon',
				'~ (after you find it) the chiral carbon lights up'
			],
			metrics: bolScene(false).metrics,
			interact: {
				kind: 'tap',
				key: 'c',
				label: 'Tap the chiral carbon',
				mode: 'one',
				targets: TAPS,
				answer: ['c2'],
				hints: [
					{
						targets: ['c1', 'c4'],
						text: 'This carbon has three H atoms: three of its groups are the same.'
					},
					{ targets: ['c3'], text: 'This carbon has two H atoms: two of its groups are the same.' }
				]
			},
			scene: bolScene(false).scene,
			live: (v) => bolScene(v.revealed === true || String(v.c) === 'c2')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Stereoisomers</b> have the same atoms bonded in the same order, but point differently in space.</li><li>A C=C can’t turn without breaking its π bond, so groups can be fixed on the same side (<b>cis</b>) or opposite sides (<b>trans</b>).</li><li>Cis–trans isomers need <b>two different groups on each carbon</b> of the C=C.</li><li>A carbon with <b>four different groups</b> is chiral: the molecule and its mirror image can’t be laid on top of each other.</li><li>Mirror-image pairs are <b>enantiomers</b>: same boiling point, but they turn polarised light opposite ways and fit chiral receptors differently, like the two carvones.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: curly arrows, the chemist’s way of drawing which electrons move when bonds break and form.'
			},
			changes: ['− butan-2-ol and its card', '+ the two carvones, small', '+ recap card'],
			metrics: { mol: 'carvone', kind: 'enantiomers', check: '4 different groups' },
			scene: {
				entities: {
					cvL: carv(110, 195, false, 0.6),
					mirror: segment(200, 115, 200, 275, { dashed: true, tone: 'muted' }),
					cvR: carv(290, 195, true, 0.6),
					lL: text(110, 305, 'pudina', { size: 17 }),
					lR: text(290, 305, 'shahi jeera', { size: 17 }),
					rules: panel(390, 70, 380, RULES, { title: 'Stereoisomers', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which alkene has cis and trans isomers?',
			choices: [
				{ text: 'propene' },
				{ text: 'but-1-ene' },
				{ text: '2-methylpropene' },
				{ text: 'pent-2-ene, $\\ce{CH3CH=CHCH2CH3}$', correct: true }
			],
			explain:
				'Each carbon of its C=C carries two different groups (an H and an alkyl group). The others each have a C=C carbon with two identical groups.'
		},
		{
			kind: 'choice',
			question: 'Which molecule has <b>no</b> chiral carbon?',
			choices: [
				{ text: 'butan-2-ol' },
				{ text: 'propan-2-ol, $\\ce{CH3CH(OH)CH3}$', correct: true },
				{ text: '2-chlorobutane' },
				{ text: '$\\ce{CHFClBr}$' }
			],
			explain:
				'In propan-2-ol the middle carbon carries two identical $\\ce{CH3}$ groups, so it does not have four different groups.'
		},
		{
			kind: 'choice',
			question: 'What are enantiomers?',
			choices: [
				{ text: 'molecules with the same formula but atoms joined in a different order' },
				{ text: 'mirror-image molecules that cannot be laid on top of each other', correct: true },
				{ text: 'the cis and trans forms of an alkene' },
				{ text: 'one molecule drawn bent and drawn straight' }
			],
			explain:
				'Enantiomers are a chiral molecule and its mirror image, like left and right hands. Atoms joined in a different order would be structural isomers.'
		}
	]
};

export default lesson;
