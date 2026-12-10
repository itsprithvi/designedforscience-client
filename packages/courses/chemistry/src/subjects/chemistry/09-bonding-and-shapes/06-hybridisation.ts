import type { Entity, Tone } from '@dfs/engine';
import { molecule, orbital, orbitalBoxes } from '@dfs/kit-chem-2d';
import { angle, counter, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-bonding-and-shapes/06-hybridisation.md
 * The kit's `orbital` draws s, p and d shapes only, so hybrid orbitals (one
 * big lobe, one small lobe) are built here as `polygon` teardrops. They point
 * along 3D directions projected the same way as the VSEPR lesson (turned 22°
 * about the vertical, tipped 28° towards you); lobes further back are drawn
 * first. Every orbital slot keeps its ids (h0f…h3b, p0f…p1b) so lobes slide
 * and turn between sp³, sp² and sp; unused slots fade out.
 *
 * Numbers: tetrahedral angle cos⁻¹(−1/3) = 109.47° ("109.5°"); s character
 * sp³ 25 %, sp² 33 %, sp 50 %. Promotion 2s → 2p in carbon costs about
 * 400 kJ/mol (4.2 eV); C–H bond enthalpy 410 kJ/mol (as in "Bond enthalpy"):
 * 2 × 410 = 820, 4 × 410 = 1640, 1640 − 400 = 1240 kJ/mol.
 */

type Entities = Record<string, Entity>;
type V3 = [number, number, number];

const T = Math.sqrt(8 / 9);
const az = (deg: number, y: number, rr: number): V3 => {
	const a = (deg * Math.PI) / 180;
	return [rr * Math.cos(a), y, rr * Math.sin(a)];
};
/** Directions of 2–4 electron regions (x right, y up, z towards you). */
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
	4: [[0, 1, 0], az(90, -1 / 3, T), az(210, -1 / 3, T), az(330, -1 / 3, T)]
};

const YAW = (22 * Math.PI) / 180;
const PITCH = (28 * Math.PI) / 180;
/** Turn a direction to the viewing angle: returns screen dx, dy (down) and depth. */
function view([x, y, z]: V3): [number, number, number] {
	const x1 = x * Math.cos(YAW) + z * Math.sin(YAW);
	const z1 = -x * Math.sin(YAW) + z * Math.cos(YAW);
	const y2 = y * Math.cos(PITCH) - z1 * Math.sin(PITCH);
	const z2 = y * Math.sin(PITCH) + z1 * Math.cos(PITCH);
	return [x1, -y2, z2];
}

// ── Lobes ──────────────────────────────────────────────────────────────────
/** A teardrop from (cx, cy) along screen direction (ux, uy), as a flat point list. */
function lobePts(cx: number, cy: number, ux: number, uy: number, len: number, wide: number) {
	const P = (u: number, v: number): [number, number] => [
		cx + u * ux - v * uy,
		cy + u * uy + v * ux
	];
	const bez = (a: number[], b: number[], c: number[], d: number[], t: number) => {
		const s = 1 - t;
		return [0, 1].map(
			(k) => s * s * s * a[k]! + 3 * s * s * t * b[k]! + 3 * s * t * t * c[k]! + t * t * t * d[k]!
		);
	};
	const pts: number[] = [];
	const A = P(0, 0);
	const B = P(len * 0.35, wide);
	const C = P(len, wide * 1.15);
	const D = P(len, 0);
	const E = P(len, -wide * 1.15);
	const F = P(len * 0.35, -wide);
	for (let i = 0; i < 10; i++) pts.push(...bez(A, B, C, D, i / 10));
	for (let i = 0; i < 10; i++) pts.push(...bez(D, E, F, A, i / 10));
	return pts;
}

interface Lobe {
	key: string;
	depth: number;
	e: Entity;
}

/** One orbital along 3D direction d: a front lobe of length `len` and a back lobe `back` × as long. */
function orbitalLobes(
	key: string,
	cx: number,
	cy: number,
	d: V3 | undefined,
	len: number,
	back: number,
	tone: Tone
): Lobe[] {
	const [sx, sy, sz] = d ? view(d) : [1, 0, -2];
	const p = Math.hypot(sx, sy) || 1;
	const ux = sx / p;
	const uy = sy / p;
	const f = Math.max(p, 0.35);
	const show = d ? 1 : 0;
	const wide = len * 0.34;
	return [
		{
			key: `${key}b`,
			depth: -sz,
			e: polygon(lobePts(cx, cy, -ux, -uy, len * back * f, wide * (back < 1 ? 0.55 : 1)), {
				tone,
				fill: 0.14,
				width: 2,
				alpha: show
			})
		},
		{
			key: `${key}f`,
			depth: sz,
			e: polygon(lobePts(cx, cy, ux, uy, len * f, wide), {
				tone,
				fill: 0.36,
				width: 2,
				alpha: show
			})
		}
	];
}

interface Set3D {
	hybrids: V3[];
	spares?: V3[];
	/** Hybrid indices that hold a lone pair (blue). */
	lone?: number[];
	/** Atoms at the tips of these hybrids (e.g. 'H'). */
	tips?: string[];
}

/** Up to 4 hybrid orbitals (accent, lone pairs blue) and 2 spare p orbitals (teal) round an atom. */
function lobeSet(cx: number, cy: number, centre: string, s: Set3D, len = 100): Entities {
	const lobes: Lobe[] = [];
	for (let i = 0; i < 4; i++)
		lobes.push(
			...orbitalLobes(
				`h${i}`,
				cx,
				cy,
				s.hybrids[i],
				len,
				0.3,
				s.lone?.includes(i) ? 'blue' : 'accent'
			)
		);
	for (let i = 0; i < 2; i++)
		lobes.push(...orbitalLobes(`p${i}`, cx, cy, s.spares?.[i], len * 0.85, 1, 'teal'));
	lobes.sort((a, b) => a.depth - b.depth);
	const out: Entities = {};
	for (const l of lobes) out[l.key] = l.e;
	out.nuc = counter(cx, cy, { r: 16, tone: 'muted', text: centre });
	for (let i = 0; i < 4; i++) {
		const d = s.hybrids[i];
		const tip = s.tips?.[i] ?? '';
		const [sx, sy] = d ? view(d) : [0, 0];
		out[`tip${i}`] = counter(cx + sx * len * 1.05, cy + sy * len * 1.05, {
			r: 15,
			tone: 'teal',
			text: tip,
			opacity: tip ? 1 : 0
		});
	}
	return out;
}

// ── Step 1: the methane ball-and-stick model (as in the VSEPR lesson) ──────
function methaneModel(cx: number, cy: number, len = 95): Entities {
	const parts = DIRS[4]!
		.map((d, i) => {
			const [dx, dy, dz] = view(d);
			return { i, x: cx + len * dx, y: cy + len * dy, z: dz };
		})
		.sort((a, b) => a.z - b.z);
	const out: Entities = {};
	for (const p of parts) out[`ms${p.i}`] = segment(cx, cy, p.x, p.y, { width: 5, tone: 'muted' });
	for (const p of parts.filter((q) => q.z < 0))
		out[`mb${p.i}`] = counter(p.x, p.y, { r: 22 * (1 + 0.18 * p.z), tone: 'teal', text: 'H' });
	out.mc = counter(cx, cy, { r: 26, tone: 'accent', text: 'C' });
	for (const p of parts.filter((q) => q.z >= 0))
		out[`mb${p.i}`] = counter(p.x, p.y, { r: 22 * (1 + 0.18 * p.z), tone: 'teal', text: 'H' });
	return out;
}

// ── Steps 1–4: carbon's boxes ──────────────────────────────────────────────
const groundBoxes = (e: number[], highlight: number[] = [2]) =>
	orbitalBoxes(50, 120, ['1s', '2s', '2p'], [1, 1, 3], e, { size: 44, highlight });

function promoteScene(promoted: boolean) {
	return {
		scene: {
			entities: {
				cb: groundBoxes(promoted ? [2, 1, 3] : [2, 2, 2], [1, 2]),
				cfg: text(
					182,
					60,
					promoted ? 'promoted: $1s^2\\,2s^1\\,2p^3$' : 'carbon: $1s^2\\,2s^2\\,2p^2$',
					{ size: 18 }
				),
				promo: segment(116, 90, 248, 90, {
					tone: 'accent',
					width: 3,
					arrow: 'end',
					alpha: promoted ? 1 : 0
				}),
				unp: text(182, 200, promoted ? '4 unpaired electrons' : 'only 2 unpaired electrons', {
					size: 17,
					tone: promoted ? 'result' : 'error'
				}),
				...pPair(),
				cost: panel(
					420,
					110,
					355,
					promoted
						? [
								'unpaired electrons: 4',
								'C–H bonds: 4 × 410 = 1640 kJ/mol',
								'promotion: costs about 400',
								'total: about 1240 kJ/mol'
							]
						: [
								'unpaired electrons: 2',
								'C–H bonds: 2 × 410 = 820 kJ/mol',
								'promotion: none',
								'total: 820 kJ/mol'
							],
					{ title: 'Energy given out by bonding', size: 17, highlight: 3 }
				)
			}
		},
		metrics: { un: promoted ? 4 : 2, hyb: '?', ang: '?', sh: '?' }
	};
}

/** Carbon's 2p orbitals at 90° (steps 1–2). */
function pPair(): Entities {
	return {
		px: orbital(150, 320, 'px', { r: 55, tone: 'teal' }),
		pz: orbital(150, 320, 'pz', { r: 55, tone: 'teal' }),
		pA: angle(150, 320, 0, 90, { r: 20, tone: 'accent' }),
		pL: text(150, 410, '2p orbitals: 90° apart', { size: 16 })
	};
}

function unmixedScene(revealed: boolean) {
	return {
		scene: {
			entities: {
				cb: groundBoxes([2, 1, 3], [1, 2]),
				cfg: text(182, 60, 'promoted: $1s^2\\,2s^1\\,2p^3$', { size: 18 }),
				unp: text(182, 200, '4 unpaired electrons', { size: 17, tone: 'result' }),
				s: orbital(180, 315, 's', { r: 40, tone: 'blue' }),
				px: orbital(180, 315, 'px', { r: 62, tone: 'teal' }),
				pz: orbital(180, 315, 'pz', { r: 62, tone: 'teal' }),
				py: orbital(180, 315, 'py', { r: 62, tone: 'teal' }),
				pL: text(180, 412, '2s and three 2p, unmixed', { size: 16 }),
				cost: panel(
					420,
					110,
					355,
					revealed
						? [
								'2s: a sphere',
								'2p: dumbbells at 90°',
								'unmixed: 3 at 90° + 1 other',
								'measured: 4 alike, 109.5°',
								'so the orbitals must mix'
							]
						: ['2s: a sphere', '2p: dumbbells at 90°', 'four C–H bonds: ?'],
					{ title: 'Use them as they are?', size: 17, highlight: revealed ? 4 : 2 }
				)
			}
		},
		metrics: { un: 4, hyb: '?', ang: '?', sh: '?' }
	};
}

// ── Step 5: sp³, sp², sp ──────────────────────────────────────────────────
const KINDS: Record<
	string,
	{
		set: Set3D;
		names: string[];
		boxes: number[];
		el: number[];
		lines: string[];
		shape: string;
		ang: string;
		n: number;
	}
> = {
	sp3: {
		set: { hybrids: DIRS[4]! },
		names: ['1s', 'sp³'],
		boxes: [1, 4],
		el: [2, 4],
		lines: [
			'mixed: 2s + three 2p',
			'hybrids: 4 sp³',
			'angle: 109.5°',
			'spare p orbitals: 0',
			'e.g. C in methane, $\\ce{CH4}$'
		],
		shape: 'tetrahedral',
		ang: '109.5°',
		n: 4
	},
	sp2: {
		set: { hybrids: DIRS[3]!, spares: [[0, 0, 1]] },
		names: ['1s', 'sp²', '2p'],
		boxes: [1, 3, 1],
		el: [2, 3, 1],
		lines: [
			'mixed: 2s + two 2p',
			'hybrids: 3 sp²',
			'angle: 120°',
			'spare p orbitals: 1',
			'e.g. C in ethene, $\\ce{C2H4}$'
		],
		shape: 'trigonal planar',
		ang: '120°',
		n: 3
	},
	sp: {
		set: {
			hybrids: DIRS[2]!,
			spares: [
				[0, 1, 0],
				[0, 0, 1]
			]
		},
		names: ['1s', 'sp', '2p'],
		boxes: [1, 2, 2],
		el: [2, 2, 2],
		lines: [
			'mixed: 2s + one 2p',
			'hybrids: 2 sp',
			'angle: 180°',
			'spare p orbitals: 2',
			'e.g. C in ethyne, $\\ce{C2H2}$'
		],
		shape: 'linear',
		ang: '180°',
		n: 2
	}
};

function kindScene(k: string) {
	const s = KINDS[k] ?? KINDS.sp3!;
	return {
		scene: {
			entities: {
				cb: orbitalBoxes(50, 120, s.names, s.boxes, s.el, { size: 44, highlight: [1] }),
				...lobeSet(200, 305, 'C', s.set),
				pL: text(200, 412, `${s.shape}, ${s.ang}`, { size: 17, tone: 'result' }),
				cost: panel(420, 110, 355, s.lines, {
					title: 'Carbon’s hybrid orbitals',
					size: 17,
					highlight: 2
				})
			}
		},
		metrics: { un: 4, hyb: `${s.n} ${s.names[1]}`, ang: s.ang, sh: s.shape }
	};
}

// ── Step 6: oxygen in water ───────────────────────────────────────────────
const WATER: Set3D = { hybrids: DIRS[4]!, lone: [0, 1], tips: ['', '', 'H', 'H'] };

function waterScene(revealed: boolean) {
	const out: Entities = {
		cb: revealed
			? orbitalBoxes(50, 120, ['1s', 'sp³'], [1, 4], [2, 6], { size: 44, highlight: [1] })
			: orbitalBoxes(50, 120, ['1s', '2s', '2p'], [1, 1, 3], [2, 2, 4], {
					size: 44,
					highlight: [2]
				}),
		cfg: text(182, 60, 'oxygen: $1s^2\\,2s^2\\,2p^4$', { size: 18 }),
		cost: panel(
			420,
			110,
			355,
			[
				'bonded atoms: 2',
				'lone pairs: 2',
				'bond angle: 104.5°',
				revealed ? 'regions: 4, so oxygen is sp³' : 'oxygen is: ?'
			],
			{ title: 'Oxygen in water, $\\ce{H2O}$', size: 17, highlight: 3 }
		)
	};
	if (revealed) {
		Object.assign(out, lobeSet(200, 305, 'O', WATER));
		out.pL = text(200, 412, 'lone pairs (blue) in sp³ orbitals', { size: 16, tone: 'result' });
	} else {
		out.wat = molecule(200, 290, 'water', { mode: 'letters', spread: 1.5 });
		out.pL = text(200, 412, 'water: bent, 104.5°', { size: 16 });
	}
	return {
		scene: { entities: out },
		metrics: { un: 2, hyb: revealed ? '4 sp³' : '?', ang: '104.5°', sh: 'bent' }
	};
}

const lesson: LessonInput = {
	id: 'hybridisation',
	title: 'Hybrid orbitals: sp, sp², sp³',
	summary:
		'Carbon has only two unpaired electrons and its p orbitals are at 90°, yet methane has four identical bonds at 109.5°. Mixing orbitals explains it.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['vsepr-shapes', 'orbitals'],
	metrics: [
		{ key: 'un', label: 'Unpaired electrons' },
		{ key: 'hyb', label: 'Hybrid orbitals' },
		{ key: 'ang', label: 'Bond angle' },
		{ key: 'sh', label: 'Shape' }
	],
	goals: [
		{ text: 'Explain why carbon promotes a 2s electron to make four bonds', step: 2 },
		{ text: 'Describe how one s and three p orbitals mix into four sp³ orbitals', step: 4 },
		{ text: 'Compare sp³, sp² and sp: angles and spare p orbitals', step: 5 },
		{ text: 'Find any atom’s hybridisation by counting its electron regions', step: 7 }
	],
	steps: [
		{
			short: 'Four bonds from two?',
			chapter: 'problem',
			title: 'How does carbon make four identical bonds?',
			body: [
				'Carbon’s electron configuration is $1s^2\\,2s^2\\,2p^2$. Only <b>two</b> of its electrons are unpaired, and its 2p orbitals point at 90° to each other.',
				'Yet methane, $\\ce{CH4}$, has <b>four</b> C–H bonds. Experiments find all four exactly alike, the same length and the same strength, 109.5° apart. How does carbon do it?'
			],
			callout: {
				kind: 'concept',
				text: 'An unpaired electron is one alone in its box. Each covalent bond needs one unpaired electron from each atom.'
			},
			changes: [
				'+ carbon’s orbital boxes',
				'+ its 2p orbitals at 90°',
				'+ methane: 4 bonds, 109.5°'
			],
			metrics: { un: 2, hyb: '?', ang: '?', sh: '?' },
			scene: {
				entities: {
					cb: groundBoxes([2, 2, 2]),
					cfg: text(182, 60, 'carbon: $1s^2\\,2s^2\\,2p^2$', { size: 18 }),
					unp: text(182, 200, 'only 2 unpaired electrons', { size: 17, tone: 'error' }),
					...pPair(),
					...methaneModel(600, 195),
					mName: text(600, 340, 'methane: 4 identical bonds', { size: 17 }),
					mAng: text(600, 368, 'all 109.5° apart', { size: 17 }),
					q: text(600, 410, 'How does carbon make 4?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Promote an electron',
			chapter: 'explore',
			title: 'Promotion: four unpaired electrons',
			body: [
				'The 2s and 2p levels are close in energy. If one 2s electron moves up into the empty 2p box, carbon has <b>four unpaired electrons</b>, so it can make four bonds. This move is called <b>promotion</b>.',
				'Promotion costs energy, about 400 kJ/mol. Switch between the two and compare the energy given out when the C–H bonds form.'
			],
			callout: {
				kind: 'insight',
				text: 'Two extra C–H bonds give out 2 × 410 = 820 kJ/mol, about twice what promotion costs. So making four bonds wins.'
			},
			changes: ['− methane', '+ switch: ground or promoted', '+ energy from bonding'],
			metrics: promoteScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'st',
				label: 'Carbon',
				value: 'ground',
				options: [
					{ value: 'ground', label: '2s² 2p²' },
					{ value: 'promoted', label: '2s¹ 2p³' }
				]
			},
			scene: promoteScene(false).scene,
			live: (v) => promoteScene(String(v.st) === 'promoted')
		},
		{
			short: 'All four alike?',
			chapter: 'predict',
			title: 'Use the orbitals as they are?',
			body: [
				'Now carbon has one electron in its 2s orbital and one in each of three 2p orbitals. The 2s is a sphere. The three 2p are dumbbells at 90° to each other.',
				'Suppose each of these four orbitals made one C–H bond, unchanged. What would methane look like?'
			],
			revealBody: [
				'<b>Three bonds at 90°, plus one different.</b> The three p bonds would be at right angles, and the bond from the round 2s would be different from them.',
				'But measurements show four identical bonds, 109.5° apart. So the orbitals can’t stay as they are: they must <b>mix</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A good model must match measurements. Plain s and p orbitals give the wrong angle, so chemists needed a better picture.'
			},
			changes: [
				'− the switch',
				'+ the 2s and three 2p orbitals together',
				'~ (after you answer) the clash with methane'
			],
			metrics: unmixedScene(false).metrics,
			predict: {
				question: 'Using 2s and three 2p unchanged, methane’s four C–H bonds would be…',
				choices: [
					{
						text: 'four identical bonds, 109.5° apart',
						hint: 'A 2s orbital is a sphere and a 2p orbital is a dumbbell. Bonds made from different shapes can’t all be alike.'
					},
					{ text: 'three alike at 90° to each other, plus one different', correct: true },
					{
						text: 'only two bonds, one for each unpaired electron',
						hint: 'After promotion carbon has four unpaired electrons, so it can make four bonds.'
					}
				]
			},
			scene: unmixedScene(false).scene,
			live: ({ revealed }) => unmixedScene(revealed === true)
		},
		{
			short: 'Mix them: sp³',
			chapter: 'derive',
			title: 'Mixing one s and three p gives four sp³',
			body: [
				'Carbon’s 2s and three 2p orbitals <b>mix</b> into four new orbitals that are all the same. Each is one part s and three parts p, so it is called <b>sp³</b>. Mixing orbitals like this is called <b>hybridisation</b>.',
				'Think of paint: 1 cup of white and 3 cups of blue give 4 cups of the same pale blue. Four identical sp³ orbitals push apart as far as possible, to the corners of a tetrahedron: <b>109.5°</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Each sp³ orbital has one big lobe and one small lobe. The big lobe reaches further towards the hydrogen, so it overlaps better and makes a stronger bond.'
			},
			changes: ['~ four boxes become one sp³ set', '− the unmixed orbitals', '+ four sp³ orbitals'],
			metrics: { un: 4, hyb: '4 sp³', ang: '109.5°', sh: 'tetrahedral' },
			scene: {
				entities: {
					cb: orbitalBoxes(50, 120, ['1s', 'sp³'], [1, 4], [2, 4], { size: 44, highlight: [1] }),
					cfg: text(182, 60, '2s + three 2p → four sp³', { size: 18 }),
					...lobeSet(200, 305, 'C', KINDS.sp3!.set),
					pL: text(200, 412, 'four sp³ orbitals, 109.5° apart', { size: 16, tone: 'result' }),
					cost: panel(
						420,
						110,
						355,
						[
							'mix: 1 s + 3 p → 4 sp³',
							'each: ¼ s and ¾ p',
							'same shape, same energy',
							'they point to a tetrahedron',
							'angle: 109.5°'
						],
						{ title: 'Hybridisation', size: 17, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'sp³, sp² or sp',
			chapter: 'explore',
			title: 'Mix fewer p orbitals: sp² and sp',
			body: [
				'Carbon doesn’t have to mix all three p orbitals. Mix the 2s with <b>two</b> p and you get three <b>sp²</b> orbitals; mix it with <b>one</b> p and you get two <b>sp</b> orbitals.',
				'Switch between them. Fewer hybrids spread out further: 109.5°, 120°, 180°. The p orbitals left over stay as they were, at 90° to the hybrids (teal).'
			],
			callout: {
				kind: 'concept',
				text: 'Mixing always keeps the count: mix 4 orbitals, get 4; mix 3, get 3; mix 2, get 2.'
			},
			changes: ['~ the sp³ set can change', '+ spare p orbitals (teal)', '+ switch: sp³, sp², sp'],
			metrics: kindScene('sp3').metrics,
			interact: {
				kind: 'toggle',
				key: 'k',
				label: 'Hybrid',
				value: 'sp3',
				options: [
					{ value: 'sp3', label: 'sp³' },
					{ value: 'sp2', label: 'sp²' },
					{ value: 'sp', label: 'sp' }
				]
			},
			scene: kindScene('sp3').scene,
			live: (v) => kindScene(String(v.k))
		},
		{
			short: 'Oxygen in water',
			chapter: 'predict',
			title: 'Does a lone pair need a hybrid too?',
			body: [
				'Water’s oxygen bonds to only two atoms, but it also has two lone pairs. Its bond angle is 104.5°, close to the tetrahedral 109.5°.',
				'What is the hybridisation of oxygen in water?'
			],
			revealBody: [
				'<b>sp³.</b> Oxygen has 2 bond pairs and 2 lone pairs: 4 regions. Each region needs an orbital pointing at it, so oxygen mixes its 2s and three 2p into four sp³. Two hold lone pairs; two overlap with hydrogen.'
			],
			callout: {
				kind: 'warn',
				text: 'Count regions, not bonded atoms. Lone pairs sit in hybrid orbitals too, so oxygen in water and nitrogen in ammonia are sp³, like carbon in methane.'
			},
			changes: [
				'− the sp switch',
				'+ water and oxygen’s boxes',
				'~ (after you answer) four sp³ orbitals, two with lone pairs'
			],
			metrics: waterScene(false).metrics,
			predict: {
				question: 'The oxygen atom in water is…',
				choices: [
					{
						text: 'sp, because it bonds to only two atoms',
						hint: 'Two sp orbitals point opposite ways, so water would be straight, 180°. It is bent, 104.5°. Count the lone pairs too.'
					},
					{ text: 'sp³: 2 bond pairs + 2 lone pairs = 4 regions', correct: true },
					{
						text: 'not hybridised: only carbon mixes its orbitals',
						hint: 'Plain p orbitals would give 90°. Water’s 104.5° is close to 109.5°, so oxygen mixes its orbitals too.'
					}
				]
			},
			scene: waterScene(false).scene,
			live: ({ revealed }) => waterScene(revealed === true)
		},
		{
			short: 'Regions = hybrids',
			chapter: 'technique',
			title: 'Count the regions, read the hybrid',
			body: [
				'Each region round an atom, a bond or a lone pair, needs one hybrid orbital pointing at it. Mixing keeps the count, so <b>regions = hybrid orbitals</b>. The s orbital is always one of the mix.',
				'A double or triple bond still counts as one region. In ethene, $\\ce{H2C=CH2}$, each carbon has 3 regions, so it is sp². In carbon dioxide, O=C=O, carbon has 2 regions: sp.'
			],
			callout: {
				kind: 'tip',
				text: 'This is VSEPR again: the regions decide the shape, and the shape tells you the hybrid. 4 → sp³, 3 → sp², 2 → sp.'
			},
			changes: ['− water and the boxes', '+ table: regions, hybrid, angle', '+ the recipe'],
			metrics: { un: '–', hyb: '= regions', ang: '109.5°, 120°, 180°', sh: '–' },
			scene: {
				entities: {
					tab: table(
						40,
						70,
						[
							['Regions', 'Hybrid', 'Angle', 'Examples'],
							['4', 'sp³', '109.5°', '$\\ce{CH4}$, $\\ce{NH3}$, $\\ce{H2O}$'],
							['3', 'sp²', '120°', '$\\ce{BF3}$, C in $\\ce{C2H4}$'],
							['2', 'sp', '180°', 'C in $\\ce{CO2}$, C in $\\ce{HCN}$']
						],
						{ colW: [110, 100, 110, 400], rowH: 48, header: true, size: 17 }
					),
					rec: panel(
						40,
						285,
						720,
						[
							'1. Draw the Lewis structure.',
							'2. Count regions round the atom (a double or triple bond is 1).',
							'3. Regions = hybrids: 4 → sp³, 3 → sp², 2 → sp.'
						],
						{ title: 'Recipe', size: 17, lineH: 30 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Carbon <b>promotes</b> a 2s electron to 2p, giving four unpaired electrons; the extra bonds repay the cost.</li><li>Orbitals on one atom can <b>mix</b> (hybridise): 1 s + 3 p → 4 sp³ at 109.5°.</li><li>1 s + 2 p → 3 sp² at 120°, with 1 spare p. 1 s + 1 p → 2 sp at 180°, with 2 spare p.</li><li>Regions round the atom (bonds and lone pairs) = hybrid orbitals. A double bond counts once.</li><li>Lone pairs sit in hybrids too: O in $\\ce{H2O}$ and N in $\\ce{NH3}$ are sp³.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what the spare p orbitals do. Head-on and sideways overlap: sigma and pi bonds.'
			},
			changes: ['− the table and recipe', '+ four sp³ orbitals', '+ recap card'],
			metrics: { un: 4, hyb: '4 sp³', ang: '109.5°', sh: 'tetrahedral' },
			scene: {
				entities: {
					...lobeSet(200, 230, 'C', KINDS.sp3!.set),
					pL: text(200, 345, 'carbon in methane: sp³', { size: 17, tone: 'result' }),
					rules: panel(
						410,
						70,
						365,
						[
							'promote: 4 unpaired electrons',
							'mix: s + p → hybrids',
							'4 regions: sp³, 109.5°',
							'3 regions: sp², 120°',
							'2 regions: sp, 180°',
							'lone pairs count as regions'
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
			question: 'Each carbon in ethene, $\\ce{H2C=CH2}$, is…',
			choices: [
				{ text: 'sp², with one spare p orbital', correct: true },
				{ text: 'sp³' },
				{ text: 'sp, with two spare p orbitals' }
			],
			explain:
				'Each carbon has 3 regions (two C–H and one C=C, counted once), so it uses 3 sp² hybrids at 120°.'
		},
		{
			kind: 'choice',
			question: 'The carbon atom in O=C=O is…',
			choices: [{ text: 'sp³' }, { text: 'sp²' }, { text: 'sp', correct: true }],
			explain:
				'Two regions round carbon means two sp hybrids at 180°, with two spare p orbitals for the π bonds.'
		},
		{
			kind: 'number',
			question: 'How many hybrid orbitals does the nitrogen atom in $\\ce{NH3}$ use?',
			answer: 4,
			unit: 'orbitals',
			explain: '3 bond pairs + 1 lone pair = 4 regions, so nitrogen is sp³ with 4 hybrids.'
		}
	]
};

export default lesson;
