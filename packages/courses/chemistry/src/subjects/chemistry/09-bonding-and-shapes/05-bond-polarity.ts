import type { Entity, Tone } from '@dfs/engine';
import { molecule, type MoleculeEntity } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-bonding-and-shapes/05-bond-polarity.md
 * Streams of liquid are open `polygon`s; the balloon is a `circle` with "−"
 * texts. A bond's shared pair is two small `counter`s that slide towards the
 * more electronegative atom. Dipole arrows are `segment`s with an arrow head
 * and a short cross-bar at the positive end. Molecules are 'letters' mode.
 *
 * Electronegativity (Pauling scale, as used elsewhere in this course):
 * H 2.1, B 2.0, C 2.5, N 3.0, O 3.5, F 4.0, Na 0.9, Cl 3.0.
 * Differences: H–H 0, C–H 0.4, H–Cl 0.9, O–H 1.4, H–F 1.9, Na–Cl 2.1;
 * C=O 1.0, B–F 2.0, C–Cl 0.5, N–H 0.9.
 * Two equal bond dipoles μ at angle θ add to 2μ cos(θ/2):
 * 180° → 0, 150° → 0.52, 120° → 1.00, 104.5° → 1.22, 90° → 1.41.
 */

type Entities = Record<string, Entity>;

/** A dipole arrow from (x1, y1) (positive end, with a cross-bar) to (x2, y2) (negative end). */
function dipole(
	id: string,
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	tone: Tone = 'accent'
): Entities {
	const len = Math.hypot(x2 - x1, y2 - y1) || 1;
	const ux = (x2 - x1) / len;
	const uy = (y2 - y1) / len;
	const bx = x1 + ux * 10;
	const by = y1 + uy * 10;
	return {
		[`${id}`]: segment(x1, y1, x2, y2, { tone, width: 3, arrow: 'end' }),
		[`${id}x`]: segment(bx - uy * 8, by + ux * 8, bx + uy * 8, by - ux * 8, { tone, width: 3 })
	};
}

// ── Step 1: two streams ────────────────────────────────────────────────────
function stream(x0: number, bend: number): number[] {
	const pts: number[] = [];
	for (let k = 0; k <= 16; k++) {
		const t = k / 16;
		pts.push(x0 + bend * t * t, 95 + 290 * t);
	}
	return pts;
}

function streamScene(): Entities {
	const minus: Entities = {};
	[
		[-12, -10],
		[12, -12],
		[0, 12]
	].forEach(([dx, dy], i) => {
		minus[`bm${i}`] = text(330 + dx!, 270 + dy!, '−', { size: 20 });
		minus[`bn${i}`] = text(660 + dx!, 270 + dy!, '−', { size: 20 });
	});
	return {
		tap1: rect(175, 60, 50, 30, { tone: 'muted', fill: 0.4 }),
		water: polygon(stream(200, 75), { open: true, tone: 'teal', width: 5 }),
		balloon: circle(330, 270, 42, { tone: 'blue', filled: true }),
		...minus,
		wL: text(200, 410, 'water', { size: 18 }),
		bL: text(330, 335, 'charged balloon', { size: 16, tone: 'blue' }),
		tap2: rect(535, 60, 50, 30, { tone: 'muted', fill: 0.4 }),
		hexane: polygon(stream(560, 6), { open: true, tone: 'accent', width: 5 }),
		balloon2: circle(660, 270, 42, { tone: 'blue', filled: true }),
		hL: text(560, 410, 'hexane (lab only)', { size: 18 })
	};
}

// ── Step 2: the bond slider ────────────────────────────────────────────────
interface Bond {
	a: string;
	b: string;
	xa: number;
	xb: number;
	ionic?: boolean;
}
const BONDS: Bond[] = [
	{ a: 'H', b: 'H', xa: 2.1, xb: 2.1 },
	{ a: 'C', b: 'H', xa: 2.5, xb: 2.1 },
	{ a: 'H', b: 'Cl', xa: 2.1, xb: 3.0 },
	{ a: 'O', b: 'H', xa: 3.5, xb: 2.1 },
	{ a: 'H', b: 'F', xa: 2.1, xb: 4.0 },
	{ a: 'Na', b: 'Cl', xa: 0.9, xb: 3.0, ionic: true }
];

const fmt = (v: number) => v.toFixed(1);

function bondScene(i: number) {
	const b = BONDS[Math.max(0, Math.min(5, Math.round(i)))]!;
	const d = Math.abs(b.xb - b.xa);
	// The more electronegative atom is always drawn on the right (C–H is drawn H…C).
	const [left, right, xl, xr] = b.xa > b.xb ? [b.b, b.a, b.xb, b.xa] : [b.a, b.b, b.xa, b.xb];
	const shift = b.ionic ? 72 : (d / 2.1) * 55;
	const px = 320 + shift;
	const kind = d < 0.05 ? 'non-polar' : b.ionic ? 'ionic' : 'polar covalent';
	const scaleX = 120 + (d / 2.4) * 400;
	return {
		scene: {
			entities: {
				atL: counter(220, 180, { r: 42, tone: 'teal', text: b.ionic ? `${left}⁺` : left }),
				atR: counter(420, 180, { r: 42, tone: 'teal', text: b.ionic ? `${right}⁻` : right }),
				e1: counter(px, 172, { r: 6, tone: 'blue' }),
				e2: counter(px, 188, { r: 6, tone: 'blue' }),
				qL: text(220, 112, d < 0.05 ? '' : b.ionic ? '+' : 'δ+', { size: 20, tone: 'error' }),
				qR: text(420, 112, d < 0.05 ? '' : b.ionic ? '−' : 'δ−', { size: 20, tone: 'blue' }),
				pairL: text(px, 240, b.ionic ? `both electrons on ${right}` : 'shared pair', {
					size: 15,
					tone: 'blue'
				}),
				bar: segment(120, 320, 520, 320, { width: 3, tone: 'muted' }),
				t0: text(120, 345, '0', { size: 15, tone: 'muted' }),
				t1: text(287, 345, '1', { size: 15, tone: 'muted' }),
				t2: text(453, 345, '2', { size: 15, tone: 'muted' }),
				ptr: polygon([scaleX - 9, 300, scaleX + 9, 300, scaleX, 316], { tone: 'accent', fill: 1 }),
				s0: text(140, 380, 'non-polar', { size: 15, tone: 'muted' }),
				s1: text(320, 380, 'polar', { size: 15, tone: 'muted' }),
				s2: text(500, 380, 'ionic', { size: 15, tone: 'muted' }),
				sT: text(320, 410, 'difference in electronegativity', { size: 15, tone: 'muted' }),
				info: panel(
					570,
					110,
					205,
					[`${left}: ${fmt(xl)}`, `${right}: ${fmt(xr)}`, `difference: ${fmt(d)}`, kind],
					{ title: 'Electronegativity', size: 17, highlight: 3 }
				)
			}
		},
		metrics: { dx: fmt(d), bt: `${b.a}–${b.b}: ${kind}`, mol: '–' }
	};
}

// ── Step 3: hydrogen chloride ──────────────────────────────────────────────
const hcl = (o: Partial<MoleculeEntity> = {}) =>
	molecule(260, 200, 'hydrogen-chloride', {
		mode: 'ball',
		spread: 1.8,
		r: 26,
		charges: ['δ+', 'δ−'],
		chargeAngles: [90, 90],
		...o
	});

// ── Steps 4 and 6: molecules with charges and a net dipole ────────────────
function co2Scene(revealed: boolean): Entities {
	return {
		co2: molecule(260, 210, 'carbon-dioxide', {
			mode: 'letters',
			spread: 1.4,
			charges: ['δ+', 'δ−', 'δ−'],
			chargeAngles: [90, 180, 0],
			lonePairs: []
		}),
		...dipole('dL', 230, 250, 135, 250),
		...dipole('dR', 290, 250, 385, 250),
		net: text(260, 320, revealed ? 'the two pulls cancel: no overall dipole' : 'overall: ?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		}),
		cName: text(260, 130, 'carbon dioxide: linear, 180°', { size: 17, tone: 'muted' }),
		cInfo: panel(
			500,
			120,
			275,
			[
				'C: 2.5, O: 3.5',
				'each C=O: difference 1.0',
				'polar bonds ✓',
				revealed ? 'polar molecule ✗' : 'polar molecule?'
			],
			{ title: 'Carbon dioxide', size: 17, highlight: 3 }
		)
	};
}

// ── Step 5: adding two bond dipoles ────────────────────────────────────────
function addScene(theta: number) {
	const cx = 250;
	const cy = 250;
	const L = 110;
	const half = (theta / 2) * (Math.PI / 180);
	// H atoms below O; each bond dipole points from H towards O, drawn from O.
	const hx = (s: number) => cx + s * L * Math.sin(half);
	const hy = cy + L * Math.cos(half);
	const vx = (s: number) => cx - s * 90 * Math.sin(half);
	const vy = cy - 90 * Math.cos(half);
	const total = 2 * Math.cos(half);
	const ry = cy - 90 * total;
	const out: Entities = {
		mol: molecule(
			0,
			0,
			{ els: ['O', 'H', 'H'], xy: [cx, cy, hx(-1), hy, hx(1), hy], bonds: [0, 1, 1, 0, 2, 1] },
			{ mode: 'letters', charges: ['δ−', 'δ+', 'δ+'], chargeAngles: [270, 225, 315] }
		),
		v1: segment(cx, cy, vx(-1), vy, { tone: 'accent', width: 3, arrow: 'end' }),
		v2: segment(cx, cy, vx(1), vy, { tone: 'accent', width: 3, arrow: 'end' }),
		ghost1: segment(vx(-1), vy, cx, ry, { tone: 'accent', width: 2, dashed: true }),
		ghost2: segment(vx(1), vy, cx, ry, { tone: 'accent', width: 2, dashed: true }),
		res: segment(cx, cy, cx, total > 0.02 ? ry : cy - 1, {
			tone: 'result',
			width: 5,
			alpha: total > 0.02 ? 1 : 0,
			arrow: 'end'
		}),
		info: panel(
			480,
			120,
			295,
			[
				`angle: ${theta}°`,
				'each bond pull: 1 unit',
				`overall: $2\\cos(${theta / 2}°) = ${total.toFixed(2)}$`,
				theta === 180
					? 'straight: cancels (like CO₂)'
					: theta === 104.5
						? 'water’s angle: polar'
						: total < 0.6
							? 'small overall pull'
							: 'polar'
			],
			{ title: 'Two equal polar bonds', size: 17, highlight: 2 }
		)
	};
	return {
		scene: { entities: out },
		metrics: { dx: '1.4', bt: 'O–H: polar', mol: total.toFixed(2) }
	};
}

// ── Step 6: four molecules ─────────────────────────────────────────────────
interface Shape {
	spec: { els: string[]; xy: number[]; bonds: number[] };
	lp: number[];
	charges: string[];
	angles: number[];
	net?: [number, number, number, number];
	lines: string[];
	polar: boolean;
	name: string;
}
const S = 90;
const SHAPES: Record<string, Shape> = {
	bf3: {
		spec: {
			els: ['B', 'F', 'F', 'F'],
			xy: [0, 0, 0, -S, -0.866 * S, 0.5 * S, 0.866 * S, 0.5 * S],
			bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1]
		},
		lp: [],
		charges: ['δ+', 'δ−', 'δ−', 'δ−'],
		angles: [270, 30, 150, 30],
		lines: ['B–F bonds: polar (2.0)', 'flat triangle, 120°', 'three pulls cancel'],
		polar: false,
		name: '$\\ce{BF3}$: trigonal planar'
	},
	nh3: {
		spec: {
			els: ['N', 'H', 'H', 'H'],
			xy: [0, -30, -80, 40, 0, 60, 80, 40],
			bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1]
		},
		lp: [0, 90],
		charges: ['δ−', 'δ+', 'δ+', 'δ+'],
		angles: [30, 180, 270, 0],
		net: [150, 90, 150, -40],
		lines: ['N–H bonds: polar (0.9)', 'pyramid, 107°', 'pulls add up: towards N'],
		polar: true,
		name: '$\\ce{NH3}$: trigonal pyramidal'
	},
	ccl4: {
		spec: {
			els: ['C', 'Cl', 'Cl', 'Cl', 'Cl'],
			xy: [0, 0, 0, -S, S, 0, 0, S, -S, 0],
			bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1]
		},
		lp: [],
		charges: ['δ+', 'δ−', 'δ−', 'δ−', 'δ−'],
		angles: [45, 60, 60, 300, 120],
		lines: ['C–Cl bonds: polar (0.5)', 'tetrahedral, all four the same', 'four pulls cancel'],
		polar: false,
		name: '$\\ce{CCl4}$: tetrahedral'
	},
	chcl3: {
		spec: {
			els: ['C', 'H', 'Cl', 'Cl', 'Cl'],
			xy: [0, 0, 0, -S, S, 0, 0, S, -S, 0],
			bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1, 0, 4, 1]
		},
		lp: [],
		charges: ['', 'δ+', 'δ−', 'δ−', 'δ−'],
		angles: [45, 30, 60, 300, 120],
		net: [-150, -60, -150, 70],
		lines: [
			'one C–H instead of C–Cl',
			'tetrahedral, but lopsided',
			'pulls add up: towards the Cl side'
		],
		polar: true,
		name: '$\\ce{CHCl3}$: tetrahedral'
	}
};

function shapeScene(k: string) {
	const s = SHAPES[k] ?? SHAPES.bf3!;
	const out: Entities = {
		mol: molecule(240, 215, s.spec, {
			mode: 'letters',
			lonePairs: s.lp,
			charges: s.charges,
			chargeAngles: s.angles
		}),
		mName: text(240, 385, s.name, { size: 18 }),
		verdict: panel(
			470,
			110,
			305,
			[...s.lines, s.polar ? 'polar molecule ✓' : 'non-polar molecule'],
			{
				title: 'Does it add up?',
				size: 16,
				highlight: 3
			}
		)
	};
	// No overall dipole: keep the arrow (same ids) but fade it out.
	const [x1, y1, x2, y2] = s.net ?? [150, 60, 150, -60];
	const arrow = dipole('net', 240 + x1, 215 + y1, 240 + x2, 215 + y2, 'result');
	for (const e of Object.values(arrow)) e.alpha = s.net ? 1 : 0;
	Object.assign(out, arrow);
	return {
		scene: { entities: out },
		metrics: { dx: '–', bt: 'polar', mol: s.polar ? 'polar' : 'non-polar' }
	};
}

const lesson: LessonInput = {
	id: 'bond-polarity',
	title: 'Polar bonds and polar molecules',
	summary:
		'A charged balloon bends a stream of water but hardly touches a stream of hexane. Lopsided bonds and molecular shape explain why.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['electronegativity', 'vsepr-shapes'],
	metrics: [
		{ key: 'dx', label: 'Electronegativity difference' },
		{ key: 'bt', label: 'Bond' },
		{ key: 'mol', label: 'Molecule' }
	],
	goals: [
		{
			text: 'Use electronegativity difference to decide if a bond is non-polar, polar or ionic',
			step: 2
		},
		{ text: 'Mark a polar bond with δ+, δ− and a dipole arrow', step: 3 },
		{ text: 'Add bond dipoles using the shape to decide if a molecule is polar', step: 5 },
		{
			text: 'Explain why water is polar but carbon dioxide and tetrachloromethane are not',
			step: 6
		}
	],
	steps: [
		{
			short: 'A bending stream',
			chapter: 'problem',
			title: 'Why does a balloon bend water but not hexane?',
			body: [
				'Rub a balloon on dry hair and hold it near a thin stream of water from a tap. The stream <b>bends towards the balloon</b>.',
				'In a lab, a thin stream of hexane, a liquid like petrol, bends <b>far less</b>. Both are liquids made of neutral molecules. What makes water different?'
			],
			callout: {
				kind: 'tip',
				text: 'The water half is safe to try at home. Hexane catches fire easily, so that half is only done in a lab, by a teacher, far from flames.'
			},
			changes: [
				'+ a stream of water bending towards a balloon',
				'+ a stream of hexane, nearly straight'
			],
			metrics: { dx: '?', bt: '?', mol: '?' },
			scene: { entities: streamScene() }
		},
		{
			short: 'Who pulls harder',
			chapter: 'explore',
			title: 'Unequal sharing: polar bonds',
			body: [
				'In a bond between two different atoms, the more <b>electronegative</b> atom pulls the shared pair closer to itself. That end gets a small negative charge, $\\delta-$, and the other end a small positive charge, $\\delta+$ (δ is the Greek letter delta, meaning “a little”).',
				'Drag the slider through six bonds. The bigger the difference in electronegativity, the further the pair moves. When the difference gets very large, the pair moves over completely: ions.'
			],
			callout: {
				kind: 'concept',
				text: 'There is no sharp line: bonds slide from non-polar (equal sharing) through polar covalent to ionic as the difference grows.'
			},
			changes: [
				'− the streams',
				'+ two atoms and their shared pair',
				'+ an electronegativity scale'
			],
			metrics: bondScene(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'b', label: 'Bond (H–H to Na–Cl)', min: 0, max: 5, step: 1, value: 2 }]
			},
			scene: bondScene(2).scene,
			live: (v) => bondScene(Number(v.b))
		},
		{
			short: 'δ+ and δ−',
			chapter: 'derive',
			title: 'Why chlorine wins, and how to mark it',
			body: [
				'Chlorine’s nucleus has 17 protons; its outer electrons are shielded by 10 inner ones, so the shared pair feels a pull of about +7. Hydrogen’s single proton gives only +1. So the pair sits <b>nearer chlorine</b>: chlorine is $\\delta-$, hydrogen $\\delta+$.',
				'A polar bond is a <b>dipole</b>: two equal and opposite charges a small distance apart. Chemists draw it as an arrow pointing to the negative end, with a cross-bar at the positive end.'
			],
			callout: {
				kind: 'tip',
				text: 'The bigger the electronegativity difference, the bigger the δ charges and the stronger the dipole.'
			},
			changes: [
				'− the slider and scale',
				'+ hydrogen chloride with δ+ and δ−',
				'+ its dipole arrow'
			],
			metrics: { dx: '0.9', bt: 'H–Cl: polar', mol: 'polar' },
			scene: {
				entities: {
					hcl: hcl(),
					...dipole('dHCl', 215, 270, 330, 270),
					dL: text(270, 310, 'dipole: points to the δ− end', { size: 16, tone: 'accent' }),
					hInfo: panel(
						470,
						110,
						305,
						[
							'Cl: 17 protons − 10 inner = +7',
							'H: +1, nothing shielding',
							'H 2.1, Cl 3.0: difference 0.9',
							'H is δ+, Cl is δ−'
						],
						{ title: 'Hydrogen chloride', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Carbon dioxide',
			chapter: 'predict',
			title: 'Two polar bonds: is carbon dioxide polar?',
			body: [
				'Each C=O bond in carbon dioxide is polar: oxygen (3.5) pulls harder than carbon (2.5), so each oxygen is $\\delta-$ and carbon is $\\delta+$. Carbon dioxide is linear.',
				'Is the carbon dioxide molecule polar overall, with a positive end and a negative end?'
			],
			revealBody: [
				'<b>No.</b> The two bond dipoles are equal and point in exactly opposite directions, so they cancel, like two equal teams in a tug of war. The molecule has no positive end and no negative end.'
			],
			callout: {
				kind: 'warn',
				text: 'Polar bonds do not always make a polar molecule. The shape decides: if the bond dipoles point evenly in opposite directions, they cancel.'
			},
			changes: [
				'− hydrogen chloride',
				'+ carbon dioxide with δ charges',
				'+ two bond dipoles',
				'~ (after you answer) the verdict'
			],
			metrics: { dx: '1.0', bt: 'C=O: polar', mol: '?' },
			predict: {
				question: 'The carbon dioxide molecule is…',
				choices: [
					{
						text: 'very polar: it has two polar bonds',
						hint: 'Look at the arrows. They are equal and point in opposite directions. What happens when two equal pulls are opposite?'
					},
					{ text: 'not polar: the two pulls cancel', correct: true },
					{
						text: 'polar, with the δ+ carbon as the positive end',
						hint: 'The carbon is in the middle, between two δ− oxygens. For a positive end, the positive charge would have to be at one end.'
					}
				]
			},
			scene: { entities: co2Scene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: co2Scene(true) },
							metrics: { dx: '1.0', bt: 'C=O: polar', mol: 'non-polar' }
						}
					: {}
		},
		{
			short: 'Add the arrows',
			chapter: 'derive',
			title: 'Adding bond dipoles like forces',
			body: [
				'Bond dipoles are <b>vectors</b>: they have a size and a direction, like forces. To find the molecule’s overall dipole, add them nose to tail.',
				'Drag the slider to bend two equal polar bonds. At 180° they cancel. As the angle closes, the overall arrow grows: two pulls of 1 unit at angle $\\theta$ add to $2\\cos(\\theta/2)$. At water’s 104.5°, that is 1.22 units.'
			],
			callout: {
				kind: 'insight',
				text: 'Water’s bent shape is what makes it polar. If water were straight, like carbon dioxide, its two O–H dipoles would cancel too.'
			},
			changes: ['− carbon dioxide', '+ two equal bond dipoles from one atom', '+ their sum'],
			metrics: addScene(104.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'th',
						label: 'Angle between the bonds',
						min: 90,
						max: 180,
						value: 104.5,
						snaps: [90, 104.5, 120, 150, 180]
					}
				]
			},
			scene: addScene(104.5).scene,
			live: (v) => addScene(Number(v.th))
		},
		{
			short: 'Polar or not?',
			chapter: 'technique',
			title: 'Shape decides: polar or non-polar?',
			body: [
				'Switch between four molecules. Each has polar bonds. Look at the shape and ask: do the bond dipoles <b>cancel</b>, or add up to a positive end and a negative end?',
				'In $\\ce{BF3}$ and $\\ce{CCl4}$ the same bonds point evenly all round, so they cancel. In $\\ce{NH3}$ the lone pair makes a pyramid, and in $\\ce{CHCl3}$ one bond is different, so the pulls add up.'
			],
			callout: {
				kind: 'tip',
				text: 'Quick test: if all the outer atoms are the same and the middle atom has no lone pairs, the molecule is non-polar.'
			},
			changes: [
				'− the two arrows',
				'+ one molecule at a time with δ charges',
				'+ the overall dipole, if any'
			],
			metrics: shapeScene('bf3').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Molecule',
				value: 'bf3',
				options: [
					{ value: 'bf3', label: 'BF₃' },
					{ value: 'nh3', label: 'NH₃' },
					{ value: 'ccl4', label: 'CCl₄' },
					{ value: 'chcl3', label: 'CHCl₃' }
				]
			},
			scene: shapeScene('bf3').scene,
			live: (v) => shapeScene(String(v.m))
		},
		{
			short: 'The stream explained',
			chapter: 'insight',
			title: 'Why the water stream bends',
			body: [
				'Each water molecule has a $\\delta-$ oxygen end and a $\\delta+$ hydrogen end. Near the charged balloon, the molecules turn their opposite-charged end towards it and get <b>pulled in</b>. That is a big part of why the stream bends.',
				'Hexane is made of carbon and hydrogen only. C–H bonds are almost non-polar (difference 0.4) and point evenly round each carbon, so hexane molecules have almost no dipole to grab.'
			],
			callout: {
				kind: 'concept',
				text: 'A polar molecule is still neutral overall: its charges are only partial, and they add up to zero. It is lopsided, not charged.'
			},
			changes: [
				'− the four molecules',
				'+ the two streams again',
				'+ water molecules turned towards the balloon'
			],
			metrics: { dx: '1.4', bt: 'O–H: polar', mol: 'water: polar' },
			scene: {
				entities: {
					...streamScene(),
					w1: molecule(262, 205, 'water', {
						mode: 'letters',
						spread: 1,
						angle: 90,
						lonePairs: [],
						charges: ['δ−', '', ''],
						chargeAngles: [180, 0, 0]
					}),
					wHint: text(380, 32, 'δ+ (H) ends turn towards the − balloon', { size: 15, tone: 'blue' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a bond between different atoms, the more electronegative atom pulls the shared pair closer: it is $\\delta-$, the other $\\delta+$. That is a <b>polar bond</b>.</li><li>The bigger the electronegativity difference, the more polar the bond; very large differences give ions.</li><li>A dipole arrow points to the $\\delta-$ end.</li><li>Bond dipoles add like vectors. If the shape makes them cancel ($\\ce{CO2}$, $\\ce{BF3}$, $\\ce{CCl4}$), the molecule is <b>non-polar</b>.</li><li>Bent or lopsided molecules ($\\ce{H2O}$, $\\ce{NH3}$, $\\ce{CHCl3}$) are <b>polar</b>: that is why a charged balloon bends water.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: polar molecules attract each other too. Forces between molecules decide boiling points.'
			},
			changes: ['− the streams', '+ water with its overall dipole', '+ recap card'],
			metrics: { dx: '1.4', bt: 'O–H: polar', mol: 'water: polar' },
			scene: {
				entities: {
					...addScene(104.5).scene.entities,
					info: panel(
						480,
						90,
						295,
						[
							'polar bond: unequal sharing',
							'dipole arrow → δ− end',
							'add bond dipoles as vectors',
							'cancel: non-polar',
							'add up: polar'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In an H–Cl bond, which way does the dipole arrow point?',
			choices: [
				{ text: 'towards H' },
				{ text: 'towards Cl', correct: true },
				{ text: 'it has no arrow' }
			],
			explain: 'Chlorine is more electronegative, so it is δ−; the arrow points to the δ− end.'
		},
		{
			kind: 'choice',
			question: 'Using H 2.1, C 2.5, N 3.0, O 3.5 and F 4.0, which bond is the most polar?',
			choices: [{ text: 'C–O' }, { text: 'N–H' }, { text: 'C–H' }, { text: 'H–F', correct: true }],
			explain: 'The difference is biggest for H–F: $4.0 - 2.1 = 1.9$.'
		},
		{
			kind: 'choice',
			question: 'Which of these molecules is polar?',
			choices: [
				{ text: '$\\ce{CCl4}$' },
				{ text: '$\\ce{CH2Cl2}$', correct: true },
				{ text: '$\\ce{CO2}$' }
			],
			explain:
				'In $\\ce{CH2Cl2}$ the C–Cl dipoles sit on one side and don’t cancel; in $\\ce{CCl4}$ and $\\ce{CO2}$ they cancel.'
		}
	]
};

export default lesson;
