import type { Entity } from '@dfs/engine';
import { molecule, orbitalBoxes } from '@dfs/kit-chem-2d';
import { counter, panel, plot, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-modern-chemistry/02-molecular-orbitals.md
 * MO energy diagrams are built from chem-2d `orbitalBoxes` (one per level)
 * plus math-2d segments and text; the magnets are rects.
 * Bond order = (bonding − antibonding) / 2. Valence electrons 2(Z − 2):
 * B2 6 (BO 1, 2 unpaired), C2 8 (2, 0), N2 10 (3, 0), O2 12 (2, 2),
 * F2 14 (1, 0), Ne2 16 (0). B2–N2 have π2p below σ2p (s–p mixing).
 * O2+ 11: (8 − 3)/2 = 2.5; O2− 13: (8 − 5)/2 = 1.5.
 * Bond data (textbook): N2 110 pm, 945 kJ/mol; O2 121 pm, 498 kJ/mol; F2 142 pm, 158 kJ/mol.
 */

type Entities = Record<string, Entity>;

const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

// ── step 1: liquid oxygen and liquid nitrogen at a magnet ───────────────────
function magnet(id: string, cx: number, y0 = 120, h = 130): Entities {
	return {
		[`${id}N`]: rect(cx - 60, y0, 50, h, { tone: 'error', fill: 0.75 }),
		[`${id}S`]: rect(cx + 10, y0, 50, h, { tone: 'blue', fill: 0.75 }),
		[`${id}Nl`]: text(cx - 35, y0 + h + 20, 'N', { size: 16, tone: 'error' }),
		[`${id}Sl`]: text(cx + 35, y0 + h + 20, 'S', { size: 16, tone: 'blue' })
	};
}

function puzzle(): Entities {
	return {
		...magnet('mA', 160),
		lox: rect(150, 160, 20, 50, { tone: 'blue', fill: 0.55 }),
		loxL: text(160, 320, 'liquid oxygen:', { size: 16 }),
		loxL2: text(160, 350, 'sticks in the gap', { size: 16, tone: 'blue' }),
		...magnet('mB', 420),
		lin: rect(414, 60, 12, 280, { tone: 'teal', fill: 0.35 }),
		linL: text(420, 375, 'liquid nitrogen:', { size: 16 }),
		linL2: text(420, 405, 'falls straight through', { size: 16, tone: 'teal' }),
		lewis: molecule(670, 170, 'oxygen', {
			mode: 'letters',
			lonePairs: [0, 135, 0, 225, 1, 45, 1, -45]
		}),
		lewisL: text(670, 250, 'Lewis: every electron', { size: 15 }),
		lewisL2: text(670, 275, 'in a pair', { size: 15 }),
		why: text(670, 340, 'So why magnetic?', { size: 19, tone: 'unknown' })
	};
}

// ── step 2: two 1s waves add or cancel ──────────────────────────────────────
function combine(mode: string) {
	const add = mode !== 'out';
	const wA: number[] = [];
	const wB: number[] = [];
	const sum: number[] = [];
	for (let i = 0; i <= 240; i++) {
		const x = 100 + (600 * i) / 240;
		const a = Math.exp(-Math.abs(x - 300) / 100);
		const b = Math.exp(-Math.abs(x - 500) / 100);
		wA.push(x, 230 - 90 * a);
		wB.push(x, 230 - 90 * (add ? b : -b));
		sum.push(x, 230 - 90 * (add ? a + b : a - b));
	}
	const e: Entities = {
		base: segment(100, 230, 700, 230, { width: 1, tone: 'muted', dashed: true }),
		wA: plot(S, wA, { tone: 'muted', width: 2, dashed: true }),
		wB: plot(S, wB, { tone: 'muted', width: 2, dashed: true }),
		sum: plot(S, sum, { tone: add ? 'result' : 'error', width: 3.5 }),
		hA: counter(300, 230, { r: 13, tone: 'given', text: 'H' }),
		hB: counter(500, 230, { r: 13, tone: 'given', text: 'H' }),
		t1: text(400, 50, add ? 'in step: the waves add' : 'out of step: the waves cancel', {
			size: 20,
			tone: add ? 'result' : 'error'
		}),
		node: counter(400, 230, { r: 6, tone: 'error', text: '', alpha: add ? 0 : 1 }),
		t2: text(400, 365, add ? 'more electron between the nuclei' : 'a node between the nuclei', {
			size: 17
		}),
		t3: text(
			400,
			400,
			add ? 'it pulls both in: a bonding orbital, σ' : 'it pushes them apart: antibonding, σ*',
			{ size: 17, tone: add ? 'result' : 'error' }
		)
	};
	return {
		scene: { entities: e },
		metrics: {
			mol: '$\\ce{H2}$',
			bo: '?',
			unp: '?',
			mag: '?'
		}
	};
}

// ── steps 3–4: the H2 and He2 diagrams ──────────────────────────────────────
function smallDiagram(
	atom: 'H' | 'He',
	each: number,
	sig: number,
	sigS: number,
	lines: string[],
	title: string,
	hi = -1
): Entities {
	const dash = { width: 1.5, tone: 'muted' as const, dashed: true };
	return {
		eAx: segment(45, 390, 45, 80, { width: 2, arrow: 'end', tone: 'muted' }),
		eAxL: text(45, 60, 'energy', { size: 15, tone: 'muted' }),
		aoL: orbitalBoxes(80, 225, [`${atom} 1s`], [1], [each], { size: 40 }),
		aoR: orbitalBoxes(400, 225, [`${atom} 1s`], [1], [each], { size: 40 }),
		sigS: orbitalBoxes(240, 125, ['σ*1s'], [1], [sigS], { size: 40, tone: 'error' }),
		sig: orbitalBoxes(240, 325, ['σ1s'], [1], [sig], { size: 40, tone: 'result' }),
		c1: segment(120, 225, 240, 125, dash),
		c2: segment(120, 225, 240, 325, dash),
		c3: segment(280, 125, 400, 225, dash),
		c4: segment(280, 325, 400, 225, dash),
		work: panel(490, 90, 290, lines, { title, size: 16, lineH: 44, highlight: hi })
	};
}

function h2() {
	return smallDiagram(
		'H',
		1,
		2,
		0,
		[
			'bonding electrons: 2',
			'antibonding electrons: 0',
			'bond order $= \\tfrac{2 - 0}{2} = 1$',
			'one bond: H–H'
		],
		'Hydrogen, $\\ce{H2}$',
		2
	);
}

function he2(revealed: boolean) {
	return {
		scene: {
			entities: smallDiagram(
				'He',
				2,
				revealed ? 2 : 0,
				revealed ? 2 : 0,
				revealed
					? [
							'bonding electrons: 2',
							'antibonding electrons: 2',
							'bond order $= \\tfrac{2 - 2}{2} = 0$',
							'no bond: no $\\ce{He2}$'
						]
					: ['4 electrons to place', 'bond order = ?'],
				'Helium, $\\ce{He2}$?',
				revealed ? 3 : -1
			)
		},
		metrics: {
			mol: '$\\ce{He2}$',
			bo: revealed ? '0' : '?',
			unp: revealed ? '0' : '?',
			mag: revealed ? 'no molecule' : '?'
		}
	};
}

// ── steps 5–7: second-row diatomics ─────────────────────────────────────────
interface Level {
	id: string;
	name: string;
	boxes: number;
	anti: boolean;
}
const SIG2S: Level = { id: 'l0', name: 'σ2s', boxes: 1, anti: false };
const SIG2SS: Level = { id: 'l1', name: 'σ*2s', boxes: 1, anti: true };
const SIG2P: Level = { id: 'l2', name: 'σ2p', boxes: 1, anti: false };
const PI2P: Level = { id: 'l3', name: 'π2p', boxes: 2, anti: false };
const PI2PS: Level = { id: 'l4', name: 'π*2p', boxes: 2, anti: true };
const SIG2PS: Level = { id: 'l5', name: 'σ*2p', boxes: 1, anti: true };

const NAMES: Record<number, string> = { 5: 'B2', 6: 'C2', 7: 'N2', 8: 'O2', 9: 'F2', 10: 'Ne2' };
const BOND: Record<number, string> = {
	7: '110 pm, 945 kJ/mol',
	8: '121 pm, 498 kJ/mol',
	9: '142 pm, 158 kJ/mol'
};

/** Fill the levels for Z (5–10) and total valence electrons n. */
function fill(z: number, n: number) {
	const order = [SIG2S, SIG2SS, ...(z <= 7 ? [PI2P, SIG2P] : [SIG2P, PI2P]), PI2PS, SIG2PS];
	let left = n;
	let bond = 0;
	let anti = 0;
	let unpaired = 0;
	const counts = new Map<string, number>();
	for (const lv of order) {
		const k = Math.min(left, 2 * lv.boxes);
		left -= k;
		counts.set(lv.id, k);
		if (lv.anti) anti += k;
		else bond += k;
		unpaired += k <= lv.boxes ? k : 2 * lv.boxes - k;
	}
	return { order, counts, bond, anti, unpaired, bo: (bond - anti) / 2 };
}

const fmtBo = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));

/** The MO column; levels 55 units apart from y 390 up. `hi` outlines a level. */
function moColumn(z: number, n: number, hi?: string): Entities {
	const f = fill(z, n);
	const e: Entities = {
		eAx: segment(45, 410, 45, 70, { width: 2, arrow: 'end', tone: 'muted' }),
		eAxL: text(45, 50, 'energy', { size: 15, tone: 'muted' })
	};
	f.order.forEach((lv, i) => {
		const y = 390 - 60 * i;
		const x = 250 - (lv.boxes * 36) / 2;
		e[lv.id] = orbitalBoxes(x, y, [''], [lv.boxes], [f.counts.get(lv.id) ?? 0], {
			size: 36,
			tone: lv.anti ? 'error' : 'result',
			highlight: hi === lv.id ? [0] : []
		});
		e[`${lv.id}L`] = text(x - 14, y, lv.name, {
			size: 16,
			anchor: 'end',
			tone: lv.anti ? 'error' : 'result'
		});
	});
	return e;
}

function diatomics(raw: number) {
	const z = Math.min(10, Math.max(5, Math.round(raw)));
	const n = 2 * (z - 2);
	const f = fill(z, n);
	const name = NAMES[z]!;
	const exists = f.bo > 0;
	const e: Entities = {
		...moColumn(z, n),
		m1: text(580, 70, `$\\ce{${name}}$`, { size: 28 }),
		m2: text(580, 125, `${n} outer electrons`, { size: 16, tone: 'muted' }),
		m3: text(580, 170, `bonding ${f.bond}, antibonding ${f.anti}`, { size: 16 }),
		m4: text(580, 215, `bond order $= \\tfrac{${f.bond} - ${f.anti}}{2} = ${fmtBo(f.bo)}$`, {
			size: 17,
			tone: 'result'
		}),
		m5: text(
			580,
			270,
			exists
				? f.unpaired
					? `${f.unpaired} unpaired → magnetic`
					: 'all paired → not magnetic'
				: 'no bond: does not exist',
			{ size: 17, tone: f.unpaired ? 'accent' : 'ink' }
		)
	};
	if (BOND[z]) e.m6 = text(580, 320, `bond: ${BOND[z]}`, { size: 15, tone: 'muted' });
	return {
		scene: { entities: e },
		metrics: {
			mol: `$\\ce{${name}}$`,
			bo: fmtBo(f.bo),
			unp: exists ? String(f.unpaired) : '—',
			mag: exists ? (f.unpaired ? 'yes' : 'no') : 'no molecule'
		}
	};
}

// ── step 6: oxygen ──────────────────────────────────────────────────────────
function oxygen(): Entities {
	return {
		...moColumn(8, 12, 'l4'),
		arrowPi: segment(430, 150, 345, 150, { width: 2.5, arrow: 'end', tone: 'accent' }),
		piL: text(560, 130, 'two unpaired electrons', { size: 17, tone: 'accent' }),
		piL2: text(560, 160, 'in π*: two tiny magnets', { size: 17, tone: 'accent' }),
		boL: text(560, 230, 'bond order 2: a double bond', { size: 17, tone: 'result' }),
		...magnet('mA', 560, 280, 100),
		lox: rect(550, 305, 20, 45, { tone: 'blue', fill: 0.55 })
	};
}

// ── step 7: the superoxide ion ──────────────────────────────────────────────
function superoxide(revealed: boolean) {
	return {
		scene: {
			entities: {
				...moColumn(8, 13, 'l4'),
				worked: panel(
					420,
					40,
					360,
					[
						'$\\ce{O2+}$: 11 outer electrons',
						'bonding 8, antibonding 3',
						'bond order $= \\tfrac{8 - 3}{2} = 2.5$'
					],
					{ title: 'Worked: remove one electron', size: 16, lineH: 42, highlight: 2 }
				),
				turn: panel(
					420,
					225,
					360,
					revealed
						? [
								'$\\ce{O2-}$: 13 outer electrons',
								'bonding 8, antibonding 5',
								'bond order $= \\tfrac{8 - 5}{2} = 1.5$'
							]
						: ['$\\ce{O2-}$: 13 outer electrons', 'bond order = ?'],
					{
						title: 'Your turn: add one electron',
						size: 16,
						lineH: 42,
						highlight: revealed ? 2 : -1
					}
				)
			}
		},
		metrics: {
			mol: '$\\ce{O2-}$',
			bo: revealed ? '1.5' : '?',
			unp: '1',
			mag: 'yes'
		}
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...moColumn(8, 12),
		rules: panel(
			400,
			50,
			380,
			[
				'Waves in step: bonding (lower)',
				'Out of step: antibonding (higher)',
				'Fill lowest first, Hund’s rule',
				'Bond order $= \\tfrac{\\text{bonding} - \\text{anti}}{2}$',
				'Unpaired electrons → magnetic',
				'$\\ce{O2}$: order 2, 2 unpaired'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'molecular-orbitals',
	title: 'Molecular orbitals: why O₂ is magnetic',
	summary:
		'Pour liquid oxygen past a magnet and it sticks; liquid nitrogen falls straight through. Let the atoms’ electron waves add and cancel, and the reason appears.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['schrodinger-atom', 'sigma-and-pi'],
	metrics: [
		{ key: 'mol', label: 'Molecule' },
		{ key: 'bo', label: 'Bond order' },
		{ key: 'unp', label: 'Unpaired electrons' },
		{ key: 'mag', label: 'Magnetic?' }
	],
	goals: [
		{
			text: 'Explain how two atomic orbitals make a lower bonding and a higher antibonding molecular orbital',
			step: 2
		},
		{
			text: 'Find a bond order: (bonding − antibonding electrons) ÷ 2',
			step: 3
		},
		{
			text: 'Fill the molecular orbitals of $\\ce{B2}$ to $\\ce{Ne2}$ and say which are magnetic',
			step: 5
		},
		{
			text: 'Explain why $\\ce{O2}$ has a double bond and is still magnetic',
			step: 6
		}
	],
	steps: [
		{
			short: 'A magnetic liquid',
			chapter: 'problem',
			title: 'Why does liquid oxygen stick to a magnet?',
			body: [
				'Cool oxygen to −183 °C and it becomes a pale blue liquid. Pour it between the poles of a strong magnet and it <b>sticks there</b>, hanging in the gap. Liquid nitrogen poured the same way falls straight through.',
				'Being pulled into a magnet needs <b>unpaired electrons</b>. But the Lewis structure of oxygen, $\\ce{O=O}$, has every electron in a pair. So why is oxygen magnetic?'
			],
			callout: {
				kind: 'concept',
				text: 'Liquid oxygen is very cold and makes fuels burn fiercely, so this is done only by trained people with face shields, far from anything that can burn.'
			},
			changes: [
				'+ liquid oxygen held by a magnet',
				'+ liquid nitrogen falling through',
				'+ Lewis structure of oxygen'
			],
			metrics: { mol: '$\\ce{O2}$', bo: '?', unp: '?', mag: 'yes' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Waves add or cancel',
			chapter: 'explore',
			title: 'Two electron waves meet',
			body: [
				'Bring two hydrogen atoms together. Each electron is a 1s wave. Where the waves overlap they combine, and they can do it in two ways.',
				'<b>In step</b>, they add: more electron wave sits between the nuclei, pulling both nuclei towards it. <b>Out of step</b>, they cancel: a node appears between the nuclei. Switch between the two.'
			],
			callout: {
				kind: 'concept',
				text: 'Two atomic orbitals always make two <b>molecular orbitals</b>, which belong to the whole molecule: a bonding one (σ) and an antibonding one (σ*, “sigma star”).'
			},
			changes: [
				'− magnets and Lewis structure',
				'+ two 1s waves on two nuclei',
				'+ toggle: in step / out of step'
			],
			metrics: combine('in').metrics,
			interact: {
				kind: 'toggle',
				key: 'mode',
				label: 'Waves',
				value: 'in',
				options: [
					{ value: 'in', label: 'In step' },
					{ value: 'out', label: 'Out of step' }
				]
			},
			scene: combine('in').scene,
			live: (v) => combine(String(v.mode))
		},
		{
			short: 'Bond order',
			chapter: 'derive',
			title: 'Fill the molecular orbitals of hydrogen',
			body: [
				'Draw it as an energy diagram. The bonding orbital σ1s is <b>lower</b> in energy than the 1s orbitals it came from; the antibonding σ*1s is <b>higher</b>, by about the same amount.',
				'Fill from the bottom, two electrons per orbital, as in atoms. Hydrogen’s 2 electrons both go into σ1s, so the molecule is lower in energy than two separate atoms. That is a bond.',
				'Antibonding electrons undo bonding ones, so count: <b>bond order = (bonding − antibonding) ÷ 2</b>. For $\\ce{H2}$, $(2 - 0) \\div 2 = 1$: one bond.'
			],
			callout: {
				kind: 'tip',
				text: 'Bond order 1 is a single bond, 2 a double bond, 3 a triple bond. It can also be a half, as you will see.'
			},
			changes: [
				'− waves and toggle',
				'+ energy diagram: two 1s → σ1s and σ*1s',
				'+ working: bond order'
			],
			metrics: { mol: '$\\ce{H2}$', bo: '1', unp: '0', mag: 'no' },
			scene: { entities: h2() }
		},
		{
			short: 'Helium pairs?',
			chapter: 'predict',
			title: 'Can two helium atoms make $\\ce{He2}$?',
			body: [
				'Each helium atom brings two electrons, so $\\ce{He2}$ would have four. More electrons than hydrogen: does that make a stronger bond?'
			],
			revealBody: [
				'Two electrons fill σ1s, and the other two must go into σ*1s. Bond order $= (2 - 2) \\div 2 = 0$. <b>No bond.</b>',
				'That is why helium is a gas of single atoms. The antibonding pair cancels everything the bonding pair gained.'
			],
			callout: {
				kind: 'warn',
				text: 'More electrons does not mean more bonding. Electrons in antibonding orbitals weaken a bond; enough of them cancel it.'
			},
			changes: [
				'~ helium atoms with 2 electrons each',
				'~ (after you answer) σ1s and σ*1s both filled'
			],
			metrics: he2(false).metrics,
			predict: {
				question: 'Two helium atoms (4 electrons in all)…',
				choices: [
					{
						text: 'make a stronger bond than hydrogen: more electrons',
						hint: 'Only two electrons fit in σ1s. The other two must go up into σ*1s, which works against the bond.'
					},
					{ text: 'make no bond: the antibonding pair cancels it', correct: true },
					{
						text: 'make a single bond, like hydrogen',
						hint: 'Count both pairs: 2 bonding and 2 antibonding give $(2 - 2) \\div 2 = 0$.'
					}
				]
			},
			scene: he2(false).scene,
			live: ({ revealed }) => he2(revealed === true)
		},
		{
			short: 'B₂ to Ne₂',
			chapter: 'explore',
			title: 'Fill the diagram for the second row',
			body: [
				'From lithium on, the 2s and 2p orbitals combine too. Two 2s give σ2s and σ*2s. Six 2p give a σ2p, two π2p, two π*2p and a σ*2p. The two π orbitals have the same energy.',
				'Fill them from the bottom, using Hund’s rule for each pair of π orbitals: one electron in each before any pair up. Slide from $\\ce{B2}$ to $\\ce{Ne2}$ and watch the bond order and the unpaired electrons.'
			],
			callout: {
				kind: 'tip',
				text: 'For $\\ce{B2}$, $\\ce{C2}$ and $\\ce{N2}$ the π2p level lies below σ2p; from $\\ce{O2}$ on it lies above. The fill order changes, but the counting doesn’t.'
			},
			changes: [
				'− hydrogen and helium diagrams',
				'+ molecular orbital diagram for the second row',
				'+ slider: molecule'
			],
			metrics: diatomics(7).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Molecule (B₂ to Ne₂)', min: 5, max: 10, step: 1, value: 7 }]
			},
			scene: diatomics(7).scene,
			live: (v) => diatomics(Number(v.z))
		},
		{
			short: 'Oxygen explained',
			chapter: 'insight',
			title: 'Oxygen: a double bond and two unpaired electrons',
			body: [
				'Oxygen has 12 outer electrons. The last two go into the two π* orbitals, which have the same energy, so by Hund’s rule they sit <b>one in each, unpaired</b>.',
				'Each unpaired electron acts as a tiny magnet, so liquid oxygen is pulled into the field. And the bond order is $(8 - 4) \\div 2 = 2$: the double bond the Lewis structure shows. One diagram explains both.'
			],
			callout: {
				kind: 'insight',
				text: 'Nitrogen has two fewer electrons, so its π* orbitals are empty: bond order 3, all paired, not magnetic. That is why it fell through the magnet.'
			},
			changes: ['~ the diagram set to O₂', '+ the two unpaired π* electrons marked', '+ magnet'],
			metrics: { mol: '$\\ce{O2}$', bo: '2', unp: '2', mag: 'yes' },
			scene: { entities: oxygen() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The bond order of the superoxide ion, $\\ce{O2-}$',
			body: [
				'Potassium superoxide, $\\ce{KO2}$, is used in breathing kits. It contains the ion $\\ce{O2-}$: oxygen with one extra electron. The worked example removes an electron instead. What is the bond order of $\\ce{O2-}$?'
			],
			revealBody: [
				'The extra electron goes into a π* orbital: bonding 8, antibonding 5, so the bond order is $(8 - 5) \\div 2 = 1.5$.',
				'So the bond gets weaker and longer from $\\ce{O2+}$ (2.5) to $\\ce{O2}$ (2) to $\\ce{O2-}$ (1.5). Lewis structures can’t give half bonds; molecular orbitals can.'
			],
			callout: {
				kind: 'concept',
				text: '$\\ce{O2-}$ still has one unpaired electron, so it is magnetic too.'
			},
			changes: ['~ the diagram with 13 electrons', '+ worked example: O₂⁺', '+ your turn: O₂⁻'],
			metrics: superoxide(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The bond order of $\\ce{O2-}$ is …',
				answer: 1.5,
				tolerance: 0.01,
				hints: [
					{
						values: [2.5],
						text: 'That is $\\ce{O2+}$, with one electron fewer. $\\ce{O2-}$ has one more: where does it go?'
					},
					{
						values: [2],
						text: 'That is neutral $\\ce{O2}$. The extra electron goes into an antibonding π* orbital.'
					},
					{
						values: [3],
						text: 'An extra electron in an antibonding orbital lowers the bond order; it can’t raise it.'
					}
				],
				otherHint:
					'Count: 13 outer electrons. Bonding: σ2s 2, σ2p 2, π2p 4 = 8. The rest are antibonding. Then (bonding − antibonding) ÷ 2.'
			},
			scene: superoxide(false).scene,
			live: ({ revealed }) => superoxide(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Two atomic orbitals combine into two <b>molecular orbitals</b>: a lower bonding one (waves in step) and a higher antibonding one (waves out of step, with a node).</li><li>Fill them from the bottom, two per orbital, with Hund’s rule for orbitals of equal energy.</li><li><b>Bond order = (bonding − antibonding electrons) ÷ 2.</b> Zero means no molecule, as for $\\ce{He2}$ and $\\ce{Ne2}$.</li><li>Unpaired electrons make a substance magnetic. $\\ce{O2}$ has bond order 2 and two unpaired electrons in π*.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put not two atoms together but billions. The molecular orbitals merge into bands, and they explain why metals conduct and diamond doesn’t.'
			},
			changes: ['− worked examples', '~ the O₂ diagram', '+ rules'],
			metrics: { mol: '$\\ce{O2}$', bo: '2', unp: '2', mag: 'yes' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'The ion $\\ce{He2+}$ has 3 electrons: two in σ1s and one in σ*1s. What is its bond order?',
			answer: 0.5,
			tolerance: 0.01,
			explain:
				'Bond order $= (2 - 1) \\div 2 = 0.5$: weaker than in $\\ce{H2}$, but more than zero, so the ion can exist.'
		},
		{
			kind: 'choice',
			question: 'Which of these molecules is paramagnetic (pulled into a magnetic field)?',
			choices: [
				{ text: '$\\ce{N2}$' },
				{ text: '$\\ce{F2}$' },
				{ text: '$\\ce{O2}$', correct: true },
				{ text: '$\\ce{H2}$' }
			],
			explain:
				'Oxygen’s last two electrons sit one in each π* orbital, unpaired. The others have all their electrons in pairs.'
		},
		{
			kind: 'choice',
			question:
				'How does an antibonding orbital differ from the bonding orbital made from the same atomic orbitals?',
			choices: [
				{ text: 'It is higher in energy and has a node between the nuclei', correct: true },
				{ text: 'It is lower in energy and holds more electrons' },
				{ text: 'It has the same energy but a different shape' },
				{ text: 'It can only hold one electron' }
			],
			explain:
				'Out-of-step waves cancel between the nuclei, leaving a node, and the orbital sits above the atomic orbitals it came from.'
		}
	]
};

export default lesson;
