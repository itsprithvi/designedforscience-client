import type { Entity } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import { panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/08-giant-covalent.md
 * No lattice entity in the kits: every structure is one `molecule` built
 * from a spec.
 * - Diamond: the 18 atoms of the cubic unit cell (8 corners, 6 faces, 4 inside),
 *   turned 28° and tipped 18°, drawn far to near; bonds join atoms √3/4 of a
 *   cell apart (16 bonds, every inside atom has 4).
 * - Graphite: three honeycomb layers seen from above at a slant (y × 0.4),
 *   each layer its own molecule so the top one can slide; dashed segments
 *   are the weak pulls between layers.
 * - Silica: the flat textbook cartoon, Si on a grid with an O between each
 *   pair of neighbours.
 *
 * Numbers: 1 carat = 0.2 g; 0.2 ÷ 12.0 × 6.02 × 10²³ = 1.0 × 10²² atoms.
 * Silica: 4 O per Si, each O shared by 2 Si, 4 ÷ 2 = 2 → SiO₂.
 */

type Entities = Record<string, Entity>;
type V3 = [number, number, number];

// ── Diamond ─────────────────────────────────────────────────────────────────
const CELL: V3[] = (() => {
	const p: V3[] = [];
	for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) p.push([x, y, z]);
	p.push([0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]);
	p.push([0.25, 0.25, 0.25], [0.75, 0.75, 0.25], [0.75, 0.25, 0.75], [0.25, 0.75, 0.75]);
	return p;
})();

const YAW = (-28 * Math.PI) / 180;
const PITCH = (18 * Math.PI) / 180;

function view([x, y, z]: V3): V3 {
	const [a, b, c] = [x - 0.5, y - 0.5, z - 0.5];
	const x1 = a * Math.cos(YAW) + c * Math.sin(YAW);
	const z1 = -a * Math.sin(YAW) + c * Math.cos(YAW);
	const y2 = b * Math.cos(PITCH) - z1 * Math.sin(PITCH);
	const z2 = b * Math.sin(PITCH) + z1 * Math.cos(PITCH);
	return [x1, y2, z2];
}

/** Atom order far to near (so near atoms are drawn on top). */
const ORDER = CELL.map((p, i) => [view(p)[2], i] as const)
	.sort((a, b) => a[0] - b[0])
	.map(([, i]) => i);
const CENTRE = 14; // the inside atom at (¼, ¼, ¼)
const NEAR = [0, 8, 10, 12]; // its four neighbours (0,0,0), (½,½,0), (½,0,½), (0,½,½)

/** Diamond's unit cell; `shown` 1, 5 or 18 atoms (the rest fade out). */
function diamond(cx: number, cy: number, s: number, shown = 18, tone = false) {
	const xy: number[] = [];
	const alpha: number[] = [];
	const tones: string[] = [];
	ORDER.forEach((i) => {
		const [x, y] = view(CELL[i]!);
		xy.push(x * s, -y * s);
		const on = i === CENTRE || (shown >= 5 && NEAR.includes(i)) || shown >= 18;
		alpha.push(on ? 1 : 0);
		tones.push(tone && i === CENTRE ? 'accent' : '');
	});
	const bonds: number[] = [];
	for (let a = 0; a < ORDER.length; a++)
		for (let b = a + 1; b < ORDER.length; b++) {
			const [p, q] = [CELL[ORDER[a]!]!, CELL[ORDER[b]!]!];
			const d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
			if (Math.abs(d - Math.sqrt(3) / 4) < 0.01) bonds.push(a, b, 1);
		}
	return molecule(
		cx,
		cy,
		{ els: ORDER.map(() => 'C'), xy, bonds },
		{ mode: 'ball', r: s / 16, atomAlpha: alpha, atomTones: tones, atomLabels: ORDER.map(() => '') }
	);
}

/** The 12 edges of the unit cell, faint, behind the atoms (`on` false hides them). */
function cube(cx: number, cy: number, s: number, on = true): Entities {
	const out: Entities = {};
	let k = 0;
	for (let a = 0; a < 8; a++)
		for (let b = a + 1; b < 8; b++) {
			const [p, q] = [CELL[a]!, CELL[b]!];
			if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) !== 1) continue;
			const [x1, y1] = view(p);
			const [x2, y2] = view(q);
			out[`edge${k++}`] = segment(cx + x1 * s, cy - y1 * s, cx + x2 * s, cy - y2 * s, {
				tone: 'muted',
				dashed: true,
				width: 1,
				alpha: on ? 0.6 : 0
			});
		}
	return out;
}

// ── Graphite ────────────────────────────────────────────────────────────────
const HONEY: [number, number][] = (() => {
	const out: [number, number][] = [];
	for (let i = -4; i <= 4; i++)
		for (let j = -3; j <= 3; j++) {
			const ax = i + 0.5 * j;
			const ay = (j * Math.sqrt(3)) / 2;
			for (const [x, y] of [
				[ax, ay],
				[ax + 0.5, ay + Math.sqrt(3) / 6]
			] as [number, number][])
				if (Math.abs(x) <= 2.1 && Math.abs(y - 0.15) <= 1.0) out.push([x, y]);
		}
	return out;
})();
const HONEY_BONDS: number[] = (() => {
	const b: number[] = [];
	for (let a = 0; a < HONEY.length; a++)
		for (let c = a + 1; c < HONEY.length; c++) {
			const d = Math.hypot(HONEY[a]![0] - HONEY[c]![0], HONEY[a]![1] - HONEY[c]![1]);
			if (Math.abs(d - 1 / Math.sqrt(3)) < 0.01) b.push(a, c, 1);
		}
	return b;
})();

const GL = 70; // scene units per honeycomb unit
const FLAT = 0.45;

function layer(cx: number, cy: number) {
	return molecule(
		cx,
		cy,
		{
			els: HONEY.map(() => 'C'),
			xy: HONEY.flatMap(([x, y]) => [x * GL, -y * GL * FLAT]),
			bonds: HONEY_BONDS
		},
		{ mode: 'ball', r: 6, atomLabels: HONEY.map(() => '') }
	);
}

/** Three layers centred on (cx, cy), 80 apart; the top layer slides right by `push` × 70. */
function graphite(cx: number, cy: number, push = 0): Entities {
	const out: Entities = {
		g0: layer(cx, cy + 80),
		g1: layer(cx, cy),
		g2: layer(cx + push * 60, cy - 80)
	};
	[-1.6, -0.4, 0.8, 1.9].forEach((x, k) => {
		const y = (k % 2 ? 0.6 : -0.2) * GL * FLAT;
		out[`v${k}`] = segment(cx + x * GL, cy + 80 + y - 10, cx + x * GL, cy + y + 10, {
			tone: 'accent',
			dashed: true,
			width: 1.6
		});
		out[`u${k}`] = segment(cx + x * GL, cy + y - 10, cx + x * GL + push * 60, cy - 80 + y + 10, {
			tone: 'accent',
			dashed: true,
			width: 1.6
		});
	});
	return out;
}

// ── Silica ──────────────────────────────────────────────────────────────────
function silica(cx: number, cy: number, highlight = false) {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	const tones: string[] = [];
	const S = 104;
	const si = (i: number, j: number) => j * 4 + i;
	for (let j = 0; j < 3; j++)
		for (let i = 0; i < 4; i++) {
			els.push('Si');
			xy.push((i - 1.5) * S, (j - 1) * S);
			tones.push(highlight && i === 1 && j === 1 ? 'accent' : '');
		}
	const addO = (a: number, b: number, x: number, y: number, hot: boolean) => {
		els.push('O');
		xy.push(x, y);
		tones.push(hot ? 'accent' : '');
		const o = els.length - 1;
		bonds.push(a, o, 1, o, b, 1);
	};
	for (let j = 0; j < 3; j++)
		for (let i = 0; i < 3; i++)
			addO(
				si(i, j),
				si(i + 1, j),
				(i - 1) * S,
				(j - 1) * S,
				highlight && j === 1 && (i === 0 || i === 1)
			);
	for (let j = 0; j < 2; j++)
		for (let i = 0; i < 4; i++)
			addO(si(i, j), si(i, j + 1), (i - 1.5) * S, (j - 0.5) * S, highlight && i === 1);
	return molecule(cx, cy, { els, xy, bonds }, { mode: 'ball', r: 14, atomTones: tones });
}

// ── Step 7: three structures ────────────────────────────────────────────────
type Mat = 'diamond' | 'graphite' | 'silica';
const MATS: Record<Mat, { lines: string[]; metrics: Record<string, string | number> }> = {
	diamond: {
		lines: [
			'diamond, C',
			'bonds per atom: 4',
			'melts: about 3550 °C',
			'conducts: no',
			'very hard: cutting tools'
		],
		metrics: { bonds: 4, mp: 'about 3550 °C', cond: 'no', hard: 'very hard' }
	},
	graphite: {
		lines: [
			'graphite, C',
			'bonds per atom: 3',
			'about 3650 °C (to gas)',
			'conducts: yes',
			'soft, slippery: pencils'
		],
		metrics: { bonds: 3, mp: 'about 3650 °C', cond: 'yes', hard: 'soft' }
	},
	silica: {
		lines: [
			'silica, $\\ce{SiO2}$',
			'bonds: Si 4, O 2',
			'melts: about 1700 °C',
			'conducts: no',
			'hard: sand, quartz'
		],
		metrics: { bonds: 'Si 4, O 2', mp: 'about 1700 °C', cond: 'no', hard: 'hard' }
	}
};

function compareScene(m: Mat): Entities {
	const pic: Entities =
		m === 'diamond'
			? { ...cube(230, 225, 230, true), dia: diamond(230, 225, 230) }
			: m === 'graphite'
				? graphite(230, 225)
				: { sil: silica(230, 225) };
	return {
		...pic,
		card: panel(450, 110, 320, MATS[m].lines, { size: 18, lineH: 40, highlight: 0 })
	};
}

// ── Step 1 objects ──────────────────────────────────────────────────────────
function objects(): Entities {
	return {
		wood: rect(70, 180, 220, 44, { tone: 'accent', fill: 0.3 }),
		tip: polygon([290, 180, 345, 202, 290, 224], { tone: 'accent', fill: 0.15 }),
		lead: polygon([330, 196, 345, 202, 330, 208], { tone: 'ink', fill: 0.9 }),
		pL: text(205, 275, 'pencil lead: graphite', { size: 18 }),
		pN: text(205, 305, 'soft, conducts electricity', { size: 16, tone: 'muted' }),
		gem: polygon([540, 180, 570, 150, 630, 150, 660, 180, 600, 250], { tone: 'blue', fill: 0.2 }),
		gemA: segment(540, 180, 660, 180, { tone: 'blue', width: 1.4 }),
		gemB: segment(585, 180, 600, 250, { tone: 'blue', width: 1.4 }),
		gemC: segment(615, 180, 600, 250, { tone: 'blue', width: 1.4 }),
		dL: text(600, 275, 'diamond', { size: 18 }),
		dN: text(600, 305, 'hardest natural substance', { size: 16, tone: 'muted' })
	};
}

const lesson: LessonInput = {
	id: 'giant-covalent',
	title: 'Diamond, graphite and sand',
	summary:
		'Pencil lead and a diamond are both pure carbon. One is soft enough to write with, the other cuts glass. The difference is how the atoms are joined.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['covalent-bonding'],
	metrics: [
		{ key: 'bonds', label: 'Bonds per atom' },
		{ key: 'mp', label: 'Melting point' },
		{ key: 'cond', label: 'Conducts?' },
		{ key: 'hard', label: 'Hardness' }
	],
	goals: [
		{ text: 'Build diamond as a network where every carbon makes 4 bonds', step: 2 },
		{
			text: 'Explain why giant covalent substances have very high melting points',
			step: 4
		},
		{ text: 'Explain why graphite is soft and conducts electricity', step: 5 },
		{ text: 'Work out the formula $\\ce{SiO2}$ by counting bonds in silica', step: 6 },
		{ text: 'Compare the properties of diamond, graphite and silica', step: 7 }
	],
	steps: [
		{
			short: 'Same atoms',
			chapter: 'problem',
			title: 'Pencil lead and diamond: both pure carbon?',
			body: [
				'The “lead” in your pencil is graphite. It is so soft that it rubs off onto paper, and it conducts electricity. A diamond is the hardest natural substance: it can cut glass, and it does not conduct.',
				'Both are made of nothing but <b>carbon atoms</b>. How can the same atoms make two such different things?'
			],
			callout: {
				kind: 'concept',
				text: 'Different forms of the same element are called allotropes. Diamond and graphite are allotropes of carbon.'
			},
			changes: ['+ a pencil', '+ a diamond', '+ the question'],
			metrics: { bonds: '?', mp: '?', cond: 'graphite yes, diamond no', hard: '?' },
			scene: {
				entities: {
					...objects(),
					both: text(400, 360, 'both: only carbon atoms, C', { size: 20 }),
					q: text(400, 400, 'So why so different?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Build a diamond',
			chapter: 'explore',
			title: 'Every carbon makes 4 bonds',
			body: [
				'Drag the slider to build a diamond. Carbon has 4 outer electrons and needs 4 more, so each carbon atom makes <b>4 covalent bonds</b>, pointing to the corners of a pyramid shape.',
				'Each neighbour makes 4 bonds too, and so on, in every direction. There are no separate molecules: the whole crystal is <b>one giant network</b> of bonded atoms.'
			],
			callout: {
				kind: 'insight',
				text: 'A 1-carat diamond weighs 0.2 g and holds about $10^{22}$ carbon atoms, all joined into one network.'
			},
			changes: [
				'− the pencil and diamond',
				'+ one carbon atom',
				'+ slider: add its neighbours, then the whole cell'
			],
			metrics: { bonds: 4, mp: '?', cond: '?', hard: '?' },
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'n',
						label: 'Atoms shown',
						min: 1,
						max: 18,
						step: 1,
						value: 1,
						snaps: [1, 5, 18]
					}
				]
			},
			scene: {
				entities: {
					...cube(300, 225, 260, false),
					dia: diamond(300, 225, 260, 1, true),
					cap: text(620, 225, '1 carbon atom', { size: 20 })
				}
			},
			live: (v) => {
				const n = Number(v.n);
				const shown = n >= 18 ? 18 : n >= 5 ? 5 : 1;
				return {
					scene: {
						entities: {
							...cube(300, 225, 260, shown === 18),
							dia: diamond(300, 225, 260, shown, true),
							cap: text(
								620,
								225,
								shown === 1
									? '1 carbon atom'
									: shown === 5
										? '4 bonds to 4 neighbours'
										: 'the network goes on',
								{ size: 20, tone: shown === 1 ? 'ink' : 'result' }
							),
							...(shown === 18
								? { cap2: text(620, 260, 'in every direction', { size: 20, tone: 'result' }) }
								: {})
						}
					}
				};
			}
		},
		{
			short: 'Melt a diamond?',
			chapter: 'predict',
			title: 'Covalent like water, so does it melt easily?',
			body: [
				'Water is covalent and boils at 100 °C. Diamond is covalent too. Heated with no air (so it cannot burn), at what temperature does diamond melt?'
			],
			revealBody: [
				'Diamond does not melt until about <b>3550 °C</b>, hotter than almost any furnace. To melt it, you must break <b>covalent bonds</b>: there are no weak pulls between molecules, because there are no separate molecules.'
			],
			changes: [
				'~ the whole cell stays',
				'+ the question',
				'~ (after you answer) its melting point'
			],
			metrics: { bonds: 4, mp: '?', cond: '?', hard: '?' },
			predict: {
				question: 'Heated with no air, diamond melts at…',
				choices: [
					{
						text: 'about 100 °C, like water',
						hint: 'Water boils low because only weak pulls hold its molecules together. Diamond has no separate molecules.'
					},
					{
						text: 'about 800 °C, like salt',
						hint: 'Salt is held by attractions between ions. Diamond’s atoms are held by covalent bonds, which are stronger still.'
					},
					{ text: 'about 3550 °C', correct: true },
					{
						text: 'never: diamond cannot melt',
						hint: 'With enough energy any bond can be broken. Diamond needs a lot, but not an endless amount.'
					}
				]
			},
			scene: {
				entities: {
					...cube(300, 225, 260, true),
					dia: diamond(300, 225, 260),
					cap: text(620, 210, 'heated with no air:', { size: 20 }),
					cap2: text(620, 250, 'melts at ? °C', { size: 20, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...cube(300, 225, 260, true),
									dia: diamond(300, 225, 260),
									cap: text(620, 210, 'heated with no air:', { size: 20 }),
									cap2: text(620, 250, 'melts at about 3550 °C', { size: 20, tone: 'result' })
								}
							},
							metrics: { bonds: 4, mp: 'about 3550 °C', cond: '?', hard: '?' }
						}
					: {}
		},
		{
			short: 'No weak links',
			chapter: 'prove',
			title: 'To melt it, bonds must break',
			body: [
				'Compare the two pictures. To boil water you only beat the <b>weak pulls</b> between molecules. In diamond every atom is joined to its neighbours by strong covalent bonds, so there is <b>no weak link</b> anywhere.',
				'Melting diamond means breaking millions upon millions of covalent bonds. That is why <b>giant covalent</b> substances have very high melting points and are very hard.'
			],
			callout: {
				kind: 'warn',
				text: '“Covalent” does not decide the melting point on its own. Small covalent molecules melt low; a giant covalent network melts very high. What matters is what has to break.'
			},
			changes: ['− the question', '~ diamond moves right', '+ water molecules with weak pulls'],
			metrics: { bonds: 4, mp: 'about 3550 °C', cond: '?', hard: 'very hard' },
			scene: {
				entities: {
					w0: molecule(130, 200, 'water', { mode: 'ball', r: 12, spread: 0.55, lonePairs: [] }),
					w1: molecule(230, 200, 'water', {
						mode: 'ball',
						r: 12,
						spread: 0.55,
						angle: 60,
						lonePairs: []
					}),
					w2: molecule(180, 280, 'water', {
						mode: 'ball',
						r: 12,
						spread: 0.55,
						angle: -40,
						lonePairs: []
					}),
					p0: segment(158, 205, 202, 205, { tone: 'accent', dashed: true, width: 2 }),
					p1: segment(143, 222, 167, 258, { tone: 'accent', dashed: true, width: 2 }),
					p2: segment(217, 222, 193, 258, { tone: 'accent', dashed: true, width: 2 }),
					wL: text(180, 350, 'water: break weak pulls', { size: 18 }),
					wN: text(180, 380, 'boils at 100 °C', { size: 16, tone: 'muted' }),
					...cube(560, 190, 175, true),
					dia: diamond(560, 190, 175),
					dL: text(560, 350, 'diamond: break covalent bonds', { size: 18 }),
					dN: text(560, 380, 'melts at about 3550 °C', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'Graphite layers',
			chapter: 'explore',
			title: 'Graphite: layers that slide',
			body: [
				'In graphite each carbon makes only <b>3 bonds</b>, in flat sheets of hexagons. The sheets are stacked in layers, held to each other only by <b>weak pulls</b>. Drag the slider to push the top layer.',
				'The layers slide easily, so graphite is soft and slippery: pencil marks are layers rubbed off onto paper. Each carbon’s fourth outer electron is not in a bond; it is <b>free to move</b> along its layer, so graphite conducts electricity.'
			],
			callout: {
				kind: 'tip',
				text: 'A single layer of graphite is called graphene. It is one atom thick and stronger than steel for its weight.'
			},
			changes: [
				'− water and diamond',
				'+ three layers of graphite',
				'+ weak pulls between the layers',
				'+ slider to push the top layer'
			],
			metrics: { bonds: 3, mp: 'about 3650 °C', cond: 'yes', hard: 'soft' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'push', label: 'Push the top layer', min: 0, max: 1, step: 0.25, value: 0 }
				]
			},
			scene: {
				entities: {
					...graphite(270, 225),
					c1: text(620, 150, '3 bonds per carbon', { size: 18 }),
					c2: text(620, 190, '1 free electron each', { size: 18, tone: 'blue' }),
					c3: text(620, 230, 'weak pulls between layers', { size: 18, tone: 'accent' })
				}
			},
			live: (v) => ({
				scene: {
					entities: {
						...graphite(270, 225, Number(v.push)),
						c1: text(620, 150, '3 bonds per carbon', { size: 18 }),
						c2: text(620, 190, '1 free electron each', { size: 18, tone: 'blue' }),
						c3: text(620, 230, 'weak pulls between layers', { size: 18, tone: 'accent' }),
						...(Number(v.push) > 0
							? { c4: text(620, 290, 'the top layer slides', { size: 18, tone: 'result' }) }
							: {})
					}
				}
			})
		},
		{
			short: 'Why SiO₂?',
			chapter: 'derive',
			title: 'Sand: counting gives the formula',
			body: [
				'Sand and quartz are silica, a giant network of silicon and oxygen atoms. Silicon is below carbon in the table, so it makes <b>4 bonds</b>; oxygen makes <b>2</b>.',
				'Look at the orange silicon: it has 4 oxygens. But each oxygen sits between <b>2</b> silicons, so only half of each belongs to it. $4 \\div 2 = 2$ oxygens per silicon, so the formula is $\\ce{SiO2}$.'
			],
			callout: {
				kind: 'concept',
				text: 'This flat picture is a model. Real silica is 3D: each silicon sits in the middle of 4 oxygens arranged like diamond’s bonds.'
			},
			changes: ['− graphite', '+ a silica network', '+ card: counting the oxygens'],
			metrics: { bonds: 'Si 4, O 2', mp: 'about 1700 °C', cond: 'no', hard: 'hard' },
			scene: {
				entities: {
					sil: silica(230, 225, true),
					card: panel(
						455,
						110,
						310,
						[
							'each Si: 4 bonds to O',
							'each O: shared by 2 Si',
							'O per Si: $4 \\div 2 = 2$',
							'formula: $\\ce{SiO2}$'
						],
						{ size: 18, lineH: 44, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Three networks',
			chapter: 'explore',
			title: 'Diamond, graphite and silica side by side',
			body: [
				'Switch between the three giant covalent structures. All of them have very high melting points, because melting means breaking covalent bonds.',
				'Only graphite conducts, because only graphite has electrons that are not in bonds. Diamond and silica are hard because their bonds point in every direction; graphite is soft because its layers slide.'
			],
			callout: {
				kind: 'insight',
				text: 'Diamond-tipped blades cut stone and tiles. Sand is melted at about 1700 °C to make glass.'
			},
			changes: [
				'− the counting card',
				'+ the chosen structure',
				'+ its properties',
				'+ switch: three structures'
			],
			metrics: MATS.diamond.metrics,
			interact: {
				kind: 'toggle',
				key: 'mat',
				value: 'diamond',
				options: [
					{ value: 'diamond', label: 'Diamond' },
					{ value: 'graphite', label: 'Graphite' },
					{ value: 'silica', label: 'Silica' }
				]
			},
			scene: { entities: compareScene('diamond') },
			live: (v) => {
				const m = String(v.mat) as Mat;
				return { scene: { entities: compareScene(m) }, metrics: MATS[m].metrics };
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>giant covalent</b> structure is one huge network of atoms joined by covalent bonds, with no separate molecules.</li><li>Melting it means breaking covalent bonds, so the melting point is very high.</li><li>Diamond: each carbon makes 4 bonds; very hard, does not conduct.</li><li>Graphite: 3 bonds per carbon in sliding layers; soft, and its free electrons conduct.</li><li>Silica, $\\ce{SiO2}$: each Si bonds to 4 O and each O to 2 Si; hard, melts at about 1700 °C.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: metals are giant structures too, held together by a sea of electrons.'
			},
			changes: ['− the toggle picture', '+ diamond’s network', '+ the rules'],
			metrics: { bonds: '4 or 3', mp: 'very high', cond: 'graphite only', hard: 'mostly hard' },
			scene: {
				entities: {
					...cube(230, 225, 230, true),
					dia: diamond(230, 225, 230),
					r1: text(580, 130, 'one giant network', { size: 18 }),
					r2: text(580, 175, 'no separate molecules', { size: 18 }),
					r3: text(580, 220, 'melting breaks covalent bonds', { size: 18 }),
					r4: text(580, 265, 'very high melting point', { size: 18, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why does graphite conduct electricity, while diamond does not?',
			choices: [
				{ text: 'Graphite contains metal atoms' },
				{ text: 'Graphite’s layers slide' },
				{
					text: 'In graphite each carbon has one outer electron not in a bond, free to move',
					correct: true
				},
				{ text: 'Diamond’s carbon atoms have no outer electrons' }
			],
			explain:
				'Each carbon in graphite makes only 3 bonds, so its fourth outer electron can move along the layer. In diamond all 4 are in bonds.'
		},
		{
			kind: 'choice',
			question: 'Why does sand (silica) melt only at about 1700 °C?',
			choices: [
				{ text: 'It is made of heavy molecules' },
				{
					text: 'Melting it means breaking strong covalent bonds all through the network',
					correct: true
				},
				{ text: 'It contains ions locked in a lattice' },
				{ text: 'Its weak pulls between molecules are unusually strong' }
			],
			explain:
				'Silica is a giant covalent structure with no separate molecules. To melt it, covalent bonds themselves must break.'
		}
	]
};

export default lesson;
