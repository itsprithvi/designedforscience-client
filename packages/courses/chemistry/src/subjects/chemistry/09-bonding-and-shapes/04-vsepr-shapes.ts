import type { Entity, Tone } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import { angle, counter, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-bonding-and-shapes/04-vsepr-shapes.md
 * No 3D molecule entity: a "3D model" is built here from `segment` sticks
 * and `counter` balls placed by projecting 3D directions (turned 22° about
 * the vertical and tipped 28° towards you). Balls nearer the viewer are drawn
 * bigger and later. Unused regions are left out; ids (mb0…mb5) stay stable so the
 * balls that remain slide when the number of regions changes.
 *
 * Numbers: ideal angles 180°, 120°, 109.5° (cos⁻¹(−1/3) = 109.47°), 90° and
 * 120°, 90°. Measured: CH₄ 109.5°, NH₃ 107°, H₂O 104.5°; CO₂ 180°; BF₃ 120°.
 * Each lone pair closes the angle by about 2.5°.
 */

type Entities = Record<string, Entity>;
type V3 = [number, number, number];

const T = Math.sqrt(8 / 9);
const az = (deg: number, y: number, rr: number): V3 => {
	const a = (deg * Math.PI) / 180;
	return [rr * Math.cos(a), y, rr * Math.sin(a)];
};
/** Directions of 2–6 electron regions (x right, y up, z towards you). */
const DIRS: Record<number, V3[]> = {
	2: [
		[-1, 0, 0],
		[1, 0, 0]
	],
	3: [
		[0, 1, 0],
		[-0.866, -0.5, 0],
		[0.866, -0.5, 0]
	],
	4: [[0, 1, 0], az(90, -1 / 3, T), az(210, -1 / 3, T), az(330, -1 / 3, T)],
	5: [[0, 1, 0], [0, -1, 0], az(90, 0, 1), az(210, 0, 1), az(330, 0, 1)],
	6: [
		[0, 1, 0],
		[0, -1, 0],
		[1, 0, 0],
		[-1, 0, 0],
		[0, 0, 1],
		[0, 0, -1]
	]
};

const YAW = (22 * Math.PI) / 180;
const PITCH = (28 * Math.PI) / 180;
/** Turn a direction to the viewing angle: returns screen dx, dy (down) and depth. */
function view([x, y, z]: V3, flat = false): [number, number, number] {
	if (flat) return [x, -y, z];
	const x1 = x * Math.cos(YAW) + z * Math.sin(YAW);
	const z1 = -x * Math.sin(YAW) + z * Math.cos(YAW);
	const y2 = y * Math.cos(PITCH) - z1 * Math.sin(PITCH);
	const z2 = y * Math.sin(PITCH) + z1 * Math.cos(PITCH);
	return [x1, -y2, z2];
}

interface Region {
	/** Text on the ball ('' for a lone pair). */
	label: string;
	lone?: boolean;
}

/**
 * A ball-and-stick model at (cx, cy): a central ball and one ball per region.
 * Lone pairs are blue balls with no letter and a dashed stick.
 */
function model(
	id: string,
	cx: number,
	cy: number,
	centre: string,
	dirs: V3[],
	regions: Region[],
	o: { len?: number; r?: number; flat?: boolean; centreTone?: Tone } = {}
): Entities {
	const len = o.len ?? 100;
	const r0 = o.r ?? 22;
	const parts = Array.from({ length: 6 }, (_, i) => {
		const d = dirs[i];
		if (!d) return { i, x: cx, y: cy, z: -9, used: false, reg: undefined as Region | undefined };
		const [dx, dy, dz] = view(d, o.flat);
		return { i, x: cx + len * dx, y: cy + len * dy, z: dz, used: true, reg: regions[i] };
	});
	const back = parts.filter((p) => p.used && p.z < 0).sort((a, b) => a.z - b.z);
	const front = parts.filter((p) => p.used && p.z >= 0).sort((a, b) => a.z - b.z);
	const out: Entities = {};
	// Sticks first (all behind the balls), then back balls, centre, front balls.
	for (const p of [...back, ...front]) {
		const lone = p.reg?.lone ?? false;
		out[`${id}s${p.i}`] = segment(cx, cy, p.x, p.y, {
			width: 5,
			tone: lone ? 'blue' : 'muted',
			dashed: lone
		});
	}
	const ball = (p: (typeof parts)[number]) => {
		const lone = p.reg?.lone ?? false;
		out[`${id}b${p.i}`] = counter(p.x, p.y, {
			r: p.used ? Math.max(14, r0 * (1 + 0.18 * p.z) * (lone ? 1.15 : 1)) : 14,
			tone: lone ? 'blue' : 'teal',
			text: p.reg?.label ?? '',
			opacity: p.used ? (lone ? 0.55 : 1) : 0
		});
	};
	back.forEach(ball);
	out[`${id}c`] = counter(cx, cy, { r: r0 + 4, tone: o.centreTone ?? 'accent', text: centre });
	front.forEach(ball);
	return out;
}

const SHAPES: Record<number, { name: string; angle: string }> = {
	2: { name: 'linear', angle: '180°' },
	3: { name: 'trigonal planar', angle: '120°' },
	4: { name: 'tetrahedral', angle: '109.5°' },
	5: { name: 'trigonal bipyramidal', angle: '90° and 120°' },
	6: { name: 'octahedral', angle: '90°' }
};

function balloonScene(n: number) {
	const s = SHAPES[n] ?? SHAPES[4]!;
	const regs = Array.from({ length: n }, () => ({ label: '' }));
	return {
		scene: {
			entities: {
				...model('m', 230, 215, 'A', DIRS[n] ?? DIRS[4]!, regs),
				mName: text(230, 385, s.name, { size: 20, tone: 'result' }),
				arr: panel(
					460,
					120,
					310,
					[`regions: ${n}`, `arrangement: ${s.name}`, `angle: ${s.angle}`],
					{ title: 'Pairs as far apart as possible', size: 17, highlight: 2 }
				)
			}
		},
		metrics: { rg: n, lp: 0, ang: s.angle, sh: s.name }
	};
}

// ── Steps 3–4: methane ─────────────────────────────────────────────────────
const H4 = [{ label: 'H' }, { label: 'H' }, { label: 'H' }, { label: 'H' }];
const FLAT_CROSS: V3[] = [
	[0, 1, 0],
	[1, 0, 0],
	[0, -1, 0],
	[-1, 0, 0]
];

function methaneScene(revealed: boolean): Entities {
	return {
		...model('m', 230, 215, 'C', revealed ? DIRS[4]! : FLAT_CROSS, H4, { flat: !revealed }),
		mName: text(230, 385, revealed ? 'real methane: tetrahedral' : 'methane as drawn on paper', {
			size: 18,
			tone: revealed ? 'result' : 'ink'
		}),
		mQ: panel(
			460,
			120,
			310,
			[
				'4 bond pairs round carbon',
				'flat drawing: 90°',
				revealed ? 'real angle: 109.5°' : 'real angle: ?'
			],
			{ title: 'Methane, $\\ce{CH4}$', size: 17, ...(revealed ? { highlight: 2 } : {}) }
		)
	};
}

// ── Steps 5–6: methane, ammonia, water ─────────────────────────────────────
const FAMILY: Record<
	string,
	{ centre: string; regs: Region[]; lp: number; ang: string; shape: string; formula: string }
> = {
	ch4: {
		centre: 'C',
		regs: H4,
		lp: 0,
		ang: '109.5°',
		shape: 'tetrahedral',
		formula: '$\\ce{CH4}$'
	},
	nh3: {
		centre: 'N',
		regs: [{ label: '', lone: true }, { label: 'H' }, { label: 'H' }, { label: 'H' }],
		lp: 1,
		ang: '107°',
		shape: 'trigonal pyramidal',
		formula: '$\\ce{NH3}$'
	},
	h2o: {
		centre: 'O',
		regs: [{ label: '', lone: true }, { label: 'H' }, { label: '', lone: true }, { label: 'H' }],
		lp: 2,
		ang: '104.5°',
		shape: 'bent',
		formula: '$\\ce{H2O}$'
	}
};

function familyScene(k: string, lines?: string[]) {
	const f = FAMILY[k] ?? FAMILY.ch4!;
	return {
		scene: {
			entities: {
				...model('m', 230, 215, f.centre, DIRS[4]!, f.regs),
				mName: text(230, 385, `${f.formula}: ${f.shape}`, { size: 18, tone: 'result' }),
				fam: panel(
					460,
					120,
					310,
					lines ?? [
						`bond pairs: ${4 - f.lp}`,
						`lone pairs: ${f.lp}`,
						'regions: 4, tetrahedral',
						`H–${f.centre}–H angle: ${f.ang}`
					],
					{ title: 'Count the regions', size: 17, highlight: 3 }
				),
				key: text(615, 330, 'blue balloon = lone pair', { size: 16, tone: 'blue' })
			}
		},
		metrics: { rg: 4, lp: f.lp, ang: f.ang, sh: f.shape }
	};
}

const lesson: LessonInput = {
	id: 'vsepr-shapes',
	title: 'VSEPR: why water is bent',
	summary:
		'Carbon dioxide is a straight line but water is bent. Count the electron pairs round the middle atom and you can predict any molecule’s shape.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['lewis-structures'],
	metrics: [
		{ key: 'rg', label: 'Regions' },
		{ key: 'lp', label: 'Lone pairs' },
		{ key: 'ang', label: 'Bond angle' },
		{ key: 'sh', label: 'Shape' }
	],
	goals: [
		{ text: 'Predict the arrangement of 2 to 6 electron regions round an atom', step: 2 },
		{ text: 'Explain why methane’s angle is 109.5°, not 90°', step: 4 },
		{ text: 'Use lone pairs to explain why ammonia is pyramidal and water is bent', step: 6 },
		{ text: 'Count a double bond as one region to find the shapes of CO₂ and BF₃', step: 7 }
	],
	steps: [
		{
			short: 'Straight or bent?',
			chapter: 'problem',
			title: 'Why is water bent when carbon dioxide is straight?',
			body: [
				'Carbon dioxide and water both have three atoms, a middle atom holding two others. Yet carbon dioxide is a <b>straight line</b>, 180°, while water is <b>bent</b>, 104.5°.',
				'Their Lewis structures are both drawn flat on paper, so the drawing doesn’t tell you. What decides the angle?'
			],
			callout: {
				kind: 'concept',
				text: 'The bent shape matters a lot: it is why water molecules stick together so well, why water dissolves salt, and why ice floats.'
			},
			changes: ['+ carbon dioxide, straight', '+ water, bent', '+ their angles'],
			metrics: { rg: '?', lp: '?', ang: '?', sh: '?' },
			scene: {
				entities: {
					co2: molecule(210, 200, 'carbon-dioxide', { mode: 'ball', spread: 1.3 }),
					co2A: text(210, 140, '180°', { size: 20, tone: 'accent' }),
					co2N: text(210, 290, 'carbon dioxide, $\\ce{CO2}$', { size: 17 }),
					h2o: molecule(570, 205, 'water', { mode: 'ball', spread: 1.5, lonePairs: [] }),
					h2oA: angle(570, 182.5, 217.75, 322.25, { r: 50, tone: 'accent' }),
					h2oL: text(570, 268, '104.5°', { size: 20, tone: 'accent' }),
					h2oN: text(570, 320, 'water, $\\ce{H2O}$', { size: 17 }),
					q: text(400, 390, 'Why the difference?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Balloons push apart',
			chapter: 'explore',
			title: 'Electron pairs get as far apart as they can',
			body: [
				'Every bond and every lone pair round an atom is a cloud of negative charge. Negative pushes negative away, so the clouds spread out <b>as far apart as possible</b>. This idea is called <b>VSEPR</b>: valence shell electron pair repulsion.',
				'Tie balloons together at their knots and they do the same thing. Drag the slider from 2 to 6 regions and watch the arrangement each number makes.'
			],
			callout: {
				kind: 'tip',
				text: 'A <b>region</b> is any place round the middle atom where electrons gather: a single bond, a double or triple bond, or a lone pair.'
			},
			changes: [
				'− the two molecules',
				'+ a model with movable regions',
				'+ the arrangement and angle'
			],
			metrics: balloonScene(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Regions round the atom', min: 2, max: 6, step: 1, value: 4 }]
			},
			scene: balloonScene(4).scene,
			live: (v) => balloonScene(Number(v.n))
		},
		{
			short: 'Methane’s angle',
			chapter: 'predict',
			title: 'What is the real angle in methane?',
			body: [
				'Methane, $\\ce{CH4}$, has four bond pairs round carbon. On paper we draw it as a flat cross, with 90° between neighbouring bonds.',
				'Real molecules are 3D. What is the angle between two C–H bonds in a real methane molecule?'
			],
			revealBody: [
				'<b>109.5°.</b> In 3D the four pairs point to the corners of a <b>tetrahedron</b>, a pyramid with four triangle faces. Every bond is 109.5° from every other one.'
			],
			callout: {
				kind: 'insight',
				text: 'The flat cross is a handy way to write methane, but it is a 2D picture of a 3D molecule.'
			},
			changes: [
				'− the slider',
				'+ methane as a flat cross',
				'~ (after you answer) it springs into 3D'
			],
			metrics: { rg: 4, lp: 0, ang: '?', sh: '?' },
			predict: {
				question: 'The H–C–H angle in real methane is…',
				choices: [
					{
						text: '90°, as in the cross',
						hint: 'That is the flat drawing. In 3D the pairs can get further apart than 90°.'
					},
					{ text: '109.5°', correct: true },
					{
						text: '120°',
						hint: '120° is for 3 regions in a flat triangle. Four regions can’t all be 120° apart.'
					},
					{
						text: '180°',
						hint: 'Only two regions can be opposite each other. With four, some must be closer.'
					}
				]
			},
			scene: { entities: methaneScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: methaneScene(true) },
							metrics: { rg: 4, lp: 0, ang: '109.5°', sh: 'tetrahedral' }
						}
					: {}
		},
		{
			short: 'Why 109.5°?',
			chapter: 'derive',
			title: 'Why a tetrahedron beats a flat cross',
			body: [
				'In the flat cross, each bond has two neighbours only 90° away. Lift two opposite bonds up and push the other two down, and all four spread out until <b>every pair is the same distance from every other</b>.',
				'That even spread is the tetrahedron, and its angle works out at 109.5°. It is bigger than 90°, so the pairs are further apart and push each other less: the molecule has lower energy.'
			],
			callout: {
				kind: 'tip',
				text: 'For the curious: the tetrahedral angle $\\theta$ has $\\cos\\theta = -\\tfrac{1}{3}$, which gives $\\theta = 109.47°$.'
			},
			changes: [
				'~ the flat cross shrinks to the side',
				'+ the tetrahedron next to it',
				'+ the comparison'
			],
			metrics: { rg: 4, lp: 0, ang: '109.5°', sh: 'tetrahedral' },
			scene: {
				entities: {
					...model('f', 140, 200, 'C', FLAT_CROSS, H4, { flat: true, len: 75, r: 18 }),
					fA: angle(140, 200, 0, 90, { r: 46, tone: 'error' }),
					fL: text(140, 320, 'flat: 90°', { size: 18, tone: 'error' }),
					...model('m', 400, 200, 'C', DIRS[4]!, H4, { len: 95 }),
					mName: text(400, 345, 'tetrahedron: 109.5°', { size: 18, tone: 'result' }),
					why: panel(
						560,
						110,
						215,
						['pairs push apart', 'flat: some 90°', '3D: all 109.5°', 'further apart'],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Lone pairs count',
			chapter: 'explore',
			title: 'Lone pairs take up room too',
			body: [
				'Ammonia and water also have <b>4 regions</b> round the middle atom. Ammonia has 3 bond pairs and 1 lone pair; water has 2 bond pairs and 2 lone pairs. So their pairs point to the corners of a tetrahedron too.',
				'Switch between methane, ammonia and water. The shape you <b>name</b> comes from where the atoms are, because lone pairs are invisible in most experiments. Ammonia is a pyramid; water is bent.'
			],
			callout: {
				kind: 'warn',
				text: 'Water is not straight. H–O–H on paper looks straight, but oxygen has 4 regions, so its two H atoms sit at two corners of a tetrahedron: a bent molecule.'
			},
			changes: ['− the flat cross', '~ regions can be lone pairs (blue)', '+ shape names'],
			metrics: familyScene('ch4').metrics,
			interact: {
				kind: 'toggle',
				key: 'mol',
				label: 'Molecule',
				value: 'ch4',
				options: [
					{ value: 'ch4', label: 'CH₄' },
					{ value: 'nh3', label: 'NH₃' },
					{ value: 'h2o', label: 'H₂O' }
				]
			},
			scene: familyScene('ch4').scene,
			live: (v) => familyScene(String(v.mol))
		},
		{
			short: 'Lone pairs push more',
			chapter: 'derive',
			title: 'Why the angle shrinks: 109.5°, 107°, 104.5°',
			body: [
				'A bond pair is held between two nuclei, stretched out along the bond. A lone pair is held by only one nucleus, so it sits closer to it and spreads wider. A lone pair <b>pushes harder</b> than a bond pair.',
				'So the bond pairs get squeezed together. Each lone pair closes the angle by about 2.5°: methane 109.5°, ammonia (1 lone pair) 107°, water (2 lone pairs) 104.5°.'
			],
			callout: {
				kind: 'concept',
				text: 'Strength of push: lone pair–lone pair > lone pair–bond pair > bond pair–bond pair.'
			},
			changes: ['− the switch', '~ water stays', '+ the order of pushes'],
			metrics: { rg: 4, lp: 2, ang: '104.5°', sh: 'bent' },
			scene: familyScene('h2o', [
				'$\\ce{CH4}$: 0 lone pairs, 109.5°',
				'$\\ce{NH3}$: 1 lone pair, 107°',
				'$\\ce{H2O}$: 2 lone pairs, 104.5°',
				'each lone pair: about −2.5°'
			]).scene
		},
		{
			short: 'Double bonds count 1',
			chapter: 'technique',
			title: 'A double bond is one region',
			body: [
				'Back to carbon dioxide, O=C=O. Carbon has no lone pairs, and each double bond points in one direction, so it counts as <b>one region</b>. Two regions get as far apart as possible: a straight line, 180°.',
				'Boron trifluoride, $\\ce{BF3}$, has 3 bond pairs and no lone pairs on boron: 3 regions, a flat triangle with 120° angles. Water has 4 regions, 2 of them lone pairs, so it is bent.'
			],
			callout: {
				kind: 'tip',
				text: 'Recipe: draw the Lewis structure, count the regions round the middle atom (bonded atoms + lone pairs), pick the arrangement, then name the shape from the atoms.'
			},
			changes: ['− water', '+ carbon dioxide: 2 regions', '+ boron trifluoride: 3 regions'],
			metrics: { rg: '2 or 3', lp: 0, ang: '180° or 120°', sh: 'linear, trigonal planar' },
			scene: {
				entities: {
					...model('a', 180, 200, 'C', DIRS[2]!, [{ label: 'O' }, { label: 'O' }], {
						flat: true,
						len: 95
					}),
					aN: text(180, 270, '$\\ce{CO2}$: 2 regions', { size: 18 }),
					aL: text(180, 300, 'linear, 180°', { size: 18, tone: 'result' }),
					...model('b', 560, 200, 'B', DIRS[3]!, [{ label: 'F' }, { label: 'F' }, { label: 'F' }], {
						flat: true,
						len: 90
					}),
					bN: text(560, 330, '$\\ce{BF3}$: 3 regions', { size: 18 }),
					bL: text(560, 360, 'trigonal planar, 120°', { size: 18, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Electron regions (bonds and lone pairs) round an atom push apart as far as possible: <b>VSEPR</b>.</li><li>2 regions: linear 180°. 3: trigonal planar 120°. 4: tetrahedral 109.5°. 5: 90° and 120°. 6: octahedral 90°.</li><li>A double or triple bond counts as <b>one</b> region.</li><li>Lone pairs push harder than bond pairs, closing the angle by about 2.5° each: 109.5°, 107°, 104.5°.</li><li>Name the shape from the atoms: $\\ce{NH3}$ is trigonal pyramidal, $\\ce{H2O}$ is bent.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a bent molecule with lopsided bonds has a positive end and a negative end. Polar molecules.'
			},
			changes: ['− carbon dioxide and boron trifluoride', '+ water, bent', '+ recap card'],
			metrics: { rg: 4, lp: 2, ang: '104.5°', sh: 'bent' },
			scene: {
				entities: {
					...model('m', 200, 210, 'O', DIRS[4]!, FAMILY.h2o!.regs),
					mName: text(200, 380, '$\\ce{H2O}$: bent, 104.5°', { size: 18, tone: 'result' }),
					rules: panel(
						410,
						70,
						365,
						[
							'regions push as far apart as possible',
							'2: 180°  3: 120°  4: 109.5°',
							'double bond = one region',
							'lone pairs push harder',
							'name the shape from the atoms'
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
			question:
				'Boron trifluoride, $\\ce{BF3}$, has 3 bond pairs and no lone pairs on boron. Its shape is…',
			choices: [
				{ text: 'trigonal planar, 120°', correct: true },
				{ text: 'trigonal pyramidal, 107°' },
				{ text: 'tetrahedral, 109.5°' }
			],
			explain:
				'Three regions spread out flat at 120°; with no lone pair there is nothing to push the fluorines down.'
		},
		{
			kind: 'number',
			question:
				'The ammonium ion, $\\ce{NH4+}$, has four bond pairs and no lone pairs on nitrogen. What is its H–N–H angle in degrees?',
			answer: 109.5,
			tolerance: 0.5,
			unit: '°',
			explain:
				'Four bond pairs and no lone pair make a perfect tetrahedron: 109.5°, unlike 107° in $\\ce{NH3}$.'
		},
		{
			kind: 'choice',
			question: 'Carbon dioxide, O=C=O, is…',
			choices: [
				{ text: 'bent, like water' },
				{ text: 'linear, because each double bond counts as one region', correct: true },
				{ text: 'trigonal planar, with 4 bond pairs' }
			],
			explain: 'Carbon has 2 regions and no lone pairs, so the molecule is linear at 180°.'
		}
	]
};

export default lesson;
