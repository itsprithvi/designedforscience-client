import type { Entity } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/10-structure-and-properties.md
 * Pictures reuse the module's drawings in small form: a flat layer of ions
 * (Na⁺ accent and small, Cl⁻ teal and large, as in ionic-lattices); small
 * water molecules with dashed weak pulls (simple-molecules); a flat silica
 * network (giant-covalent); metal ions in a blue sea with accent crosses
 * (metallic-bonding). The decision tree is built from `rect` boxes with
 * centre labels, joined by `segment`s.
 *
 * Melting points (°C): ice 0, sugar 186, salt 801, iron 1538, sand (quartz)
 * about 1700, diamond about 3550, magnesium oxide 2852, copper 1085.
 * Chart: 420 units for 3550 °C.
 */

type Entities = Record<string, Entity>;

// ── Four small pictures ─────────────────────────────────────────────────────
type Kind = 'ionic' | 'simple' | 'giant' | 'metal';

function ionicPic(cx: number, cy: number): Entities {
	const out: Entities = {};
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 4; c++) {
			const na = (r + c) % 2 === 0;
			out[`i${r}${c}`] = counter(cx + (c - 1.5) * 56, cy + (r - 1.5) * 56, {
				r: na ? 13 : 21,
				tone: na ? 'accent' : 'teal',
				text: na ? '+' : '−'
			});
		}
	return out;
}

const small = (x: number, y: number, angle: number) =>
	molecule(x, y, 'water', { mode: 'ball', r: 12, spread: 0.55, angle, lonePairs: [] });

function simplePic(cx: number, cy: number): Entities {
	const at: [number, number, number][] = [
		[-80, -70, 10],
		[20, -85, -60],
		[90, -20, 120],
		[-40, 10, 70],
		[50, 70, -130],
		[-90, 85, 160]
	];
	const out: Entities = {};
	at.forEach(([x, y, a], i) => (out[`m${i}`] = small(cx + x, cy + y, a)));
	(
		[
			[0, 1],
			[1, 2],
			[0, 3],
			[3, 2],
			[3, 4],
			[3, 5]
		] as [number, number][]
	).forEach(([a, b], k) => {
		const [x1, y1] = [cx + at[a]![0], cy + at[a]![1]];
		const [x2, y2] = [cx + at[b]![0], cy + at[b]![1]];
		const d = Math.hypot(x2 - x1, y2 - y1);
		const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d];
		out[`mp${k}`] = segment(x1 + ux * 26, y1 + uy * 26, x2 - ux * 26, y2 - uy * 26, {
			tone: 'accent',
			dashed: true,
			width: 2
		});
	});
	return out;
}

function giantPic(cx: number, cy: number) {
	const els: string[] = [];
	const xy: number[] = [];
	const bonds: number[] = [];
	const S = 84;
	const si = (i: number, j: number) => j * 3 + i;
	for (let j = 0; j < 3; j++)
		for (let i = 0; i < 3; i++) {
			els.push('Si');
			xy.push((i - 1) * S, (j - 1) * S);
		}
	const addO = (a: number, b: number, x: number, y: number) => {
		els.push('O');
		xy.push(x, y);
		const o = els.length - 1;
		bonds.push(a, o, 1, o, b, 1);
	};
	for (let j = 0; j < 3; j++)
		for (let i = 0; i < 2; i++) addO(si(i, j), si(i + 1, j), (i - 0.5) * S, (j - 1) * S);
	for (let j = 0; j < 2; j++)
		for (let i = 0; i < 3; i++) addO(si(i, j), si(i, j + 1), (i - 1) * S, (j - 0.5) * S);
	return { net: molecule(cx, cy, { els, xy, bonds }, { mode: 'ball', r: 13 }) };
}

function metalPic(cx: number, cy: number): Entities {
	const out: Entities = {
		sea: rect(cx - 130, cy - 130, 260, 260, { tone: 'blue', fill: 0.1, width: 0 })
	};
	const jit: [number, number][] = [
		[5, -6],
		[-6, 4],
		[3, 7],
		[-4, -5]
	];
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 4; c++) {
			const x = cx + (c - 1.5) * 62;
			const y = cy + (r - 1.5) * 62;
			const k = r * 4 + c;
			out[`n${k}`] = counter(x, y, { r: 15, tone: 'accent', text: '+' });
			if (c === 3 || r === 3) continue;
			const [jx, jy] = jit[k % 4]!;
			const [ex, ey] = [x + 31 + jx, y + 31 + jy];
			out[`x${k}a`] = segment(ex - 5, ey - 5, ex + 5, ey + 5, { tone: 'accent', width: 2.4 });
			out[`x${k}b`] = segment(ex - 5, ey + 5, ex + 5, ey - 5, { tone: 'accent', width: 2.4 });
		}
	return out;
}

const KINDS: Record<Kind, { lines: string[]; metrics: Record<string, string> }> = {
	ionic: {
		lines: [
			'giant ionic',
			'particles: + and − ions',
			'held by: pull between ions',
			'to melt: free the ions',
			'e.g. salt, $\\ce{NaCl}$'
		],
		metrics: { type: 'giant ionic', mp: 'high', solid: 'no', melt: 'yes' }
	},
	simple: {
		lines: [
			'simple molecular',
			'particles: small molecules',
			'held by: weak pulls between',
			'to melt: beat weak pulls',
			'e.g. water, sugar'
		],
		metrics: { type: 'simple molecular', mp: 'low', solid: 'no', melt: 'no' }
	},
	giant: {
		lines: [
			'giant covalent',
			'particles: atoms',
			'held by: covalent bonds',
			'to melt: break bonds',
			'e.g. sand, diamond'
		],
		metrics: { type: 'giant covalent', mp: 'very high', solid: 'no (graphite yes)', melt: 'no' }
	},
	metal: {
		lines: [
			'giant metallic',
			'particles: + ions, free e⁻',
			'held by: ions and the sea',
			'to melt: loosen the grid',
			'e.g. iron, copper'
		],
		metrics: { type: 'metallic', mp: 'mostly high', solid: 'yes', melt: 'yes' }
	}
};

function kindScene(k: Kind): Entities {
	const pic =
		k === 'ionic'
			? ionicPic(210, 225)
			: k === 'simple'
				? simplePic(210, 225)
				: k === 'giant'
					? giantPic(210, 225)
					: metalPic(210, 225);
	return {
		...pic,
		card: panel(420, 110, 350, KINDS[k].lines, { size: 18, lineH: 40, highlight: 0 })
	};
}

// ── Steps 1 and 4: four samples ─────────────────────────────────────────────
const CARD_X = [40, 230, 420, 610];
const card = (i: number, name: string, tone: 'muted' | 'result' = 'muted') =>
	rect(CARD_X[i]!, 150, 150, 70, { tone, fill: 0.12, label: name });

// ── Step 3: melting points ──────────────────────────────────────────────────
const MP: [string, number, Kind][] = [
	['ice', 0, 'simple'],
	['sugar', 186, 'simple'],
	['salt', 801, 'ionic'],
	['iron', 1538, 'metal'],
	['sand', 1700, 'giant'],
	['diamond', 3550, 'giant']
];
const TONE: Record<Kind, 'teal' | 'blue' | 'accent' | 'muted'> = {
	simple: 'teal',
	ionic: 'blue',
	metal: 'accent',
	giant: 'muted'
};

function mpScene(): Entities {
	const k = 420 / 3550;
	const out: Entities = { axis: segment(200, 65, 200, 340, { width: 1.5 }) };
	MP.forEach(([name, t, kind], i) => {
		const y = 75 + i * 44;
		const w = Math.max(3, t * k);
		out[`l${i}`] = text(188, y + 14, name, { size: 17, anchor: 'end' });
		out[`b${i}`] = rect(200, y, w, 28, { tone: TONE[kind], fill: 0.6 });
		out[`v${i}`] = text(200 + w + 10, y + 14, `${i >= 4 ? 'about ' : ''}${t} °C`, {
			size: 16,
			anchor: 'start'
		});
	});
	(
		[
			['simple', 'simple molecular', 60],
			['ionic', 'ionic', 270],
			['metal', 'metallic', 390],
			['giant', 'giant covalent', 535]
		] as [Kind, string, number][]
	).forEach(([kind, label, x], i) => {
		out[`k${i}`] = rect(x, 385, 22, 18, { tone: TONE[kind], fill: 0.6 });
		out[`kL${i}`] = text(x + 30, 394, label, { size: 16, anchor: 'start' });
	});
	return out;
}

// ── Steps 6 and 7: the decision tree ────────────────────────────────────────
const LEAVES = ['leafMetal', 'leafIonic', 'leafGiant', 'leafSimple'] as const;

function box(
	cx: number,
	cy: number,
	w: number,
	label: string,
	tone: 'ink' | 'result' | 'muted' = 'ink'
) {
	return rect(cx - w / 2, cy - 22, w, 44, {
		tone,
		fill: tone === 'result' ? 0.25 : 0.06,
		label
	});
}

function tree(hot: string[] = []): Entities {
	const tone = (id: string) => (hot.includes(id) ? 'result' : 'ink');
	const line = (x1: number, y1: number, x2: number, y2: number, id: string) =>
		segment(x1, y1, x2, y2, {
			width: hot.includes(id) ? 3 : 1.6,
			tone: hot.includes(id) ? 'result' : 'ink'
		});
	return {
		q1: box(400, 62, 290, 'Conducts as a solid?', tone('q1')),
		e1: line(320, 84, 175, 138, 'e1'),
		e2: line(480, 84, 555, 138, 'e2'),
		y1: text(228, 100, 'yes', { size: 15, tone: 'muted' }),
		n1: text(540, 100, 'no', { size: 15, tone: 'muted' }),
		leafMetal: box(155, 160, 250, 'metallic (or graphite)', tone('leafMetal')),
		q2: box(555, 160, 330, 'Conducts melted or dissolved?', tone('q2')),
		e3: line(480, 182, 360, 238, 'e3'),
		e4: line(620, 182, 640, 238, 'e4'),
		y2: text(400, 200, 'yes', { size: 15, tone: 'muted' }),
		n2: text(652, 205, 'no', { size: 15, tone: 'muted' }),
		leafIonic: box(330, 260, 160, 'giant ionic', tone('leafIonic')),
		q3: box(620, 260, 300, 'Melts above 1000 °C?', tone('q3')),
		e5: line(560, 282, 500, 338, 'e5'),
		e6: line(680, 282, 700, 338, 'e6'),
		y3: text(512, 302, 'yes', { size: 15, tone: 'muted' }),
		n3: text(708, 302, 'no', { size: 15, tone: 'muted' }),
		leafGiant: box(480, 360, 190, 'giant covalent', tone('leafGiant')),
		leafSimple: box(685, 360, 180, 'simple molecular', tone('leafSimple'))
	};
}

function mysteryScene(pick: string, revealed: boolean) {
	const done = revealed || pick === 'leafIonic';
	return {
		scene: {
			entities: {
				...tree(done ? ['q1', 'e2', 'q2', 'e3', 'leafIonic'] : pick ? [pick] : []),
				x: text(130, 240, 'X: melts at 2852 °C', { size: 17, tone: 'unknown' }),
				x2: text(130, 280, 'as a solid: no current', { size: 16, tone: 'unknown' }),
				x3: text(130, 315, 'melted: conducts', { size: 16, tone: 'unknown' }),
				...(done ? { ans: text(130, 400, 'X is $\\ce{MgO}$', { size: 18, tone: 'result' }) } : {})
			}
		},
		metrics: done
			? { type: 'giant ionic', mp: '2852 °C', solid: 'no', melt: 'yes' }
			: { type: '?', mp: '2852 °C', solid: 'no', melt: 'yes' }
	};
}

const lesson: LessonInput = {
	id: 'structure-and-properties',
	title: 'Structure decides properties',
	summary:
		'Salt, sugar, sand and a steel spoon are each held together a different way. Learn to read a substance’s structure from how it melts and conducts.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['ionic-lattices', 'simple-molecules', 'giant-covalent', 'metallic-bonding'],
	metrics: [
		{ key: 'type', label: 'Structure' },
		{ key: 'mp', label: 'Melting point' },
		{ key: 'solid', label: 'Conducts as solid' },
		{ key: 'melt', label: 'Conducts melted' }
	],
	goals: [
		{ text: 'Name the four structures and what holds each together', step: 2 },
		{ text: 'Explain melting points from what has to break', step: 3 },
		{ text: 'Explain conducting from charged particles that can move', step: 5 },
		{ text: 'Use a decision tree to identify a structure from its properties', step: 7 }
	],
	steps: [
		{
			short: 'Four solids',
			chapter: 'problem',
			title: 'Four white-ish solids: how are they held together?',
			body: [
				'On a kitchen shelf: salt, sugar, sand and a steel spoon. They are all solids, but each one is held together in a <b>different way</b>.',
				'Without a microscope, can you tell which way? Their melting points and whether they conduct electricity give it away.'
			],
			callout: {
				kind: 'concept',
				text: 'The four ways are the ones from this module: giant ionic, simple molecular, giant covalent and metallic.'
			},
			changes: ['+ four samples', '+ the question'],
			metrics: { type: '?', mp: '?', solid: '?', melt: '?' },
			scene: {
				entities: {
					c0: card(0, 'salt'),
					c1: card(1, 'sugar'),
					c2: card(2, 'sand'),
					c3: card(3, 'steel spoon'),
					f0: text(115, 250, '$\\ce{NaCl}$', { size: 18 }),
					f1: text(305, 250, '$\\ce{C12H22O11}$', { size: 18 }),
					f2: text(495, 250, '$\\ce{SiO2}$', { size: 18 }),
					f3: text(685, 250, 'mostly Fe', { size: 18 }),
					s0: text(115, 290, '?', { size: 22, tone: 'unknown' }),
					s1: text(305, 290, '?', { size: 22, tone: 'unknown' }),
					s2: text(495, 290, '?', { size: 22, tone: 'unknown' }),
					s3: text(685, 290, '?', { size: 22, tone: 'unknown' }),
					q: text(400, 380, 'Which structure is each one?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Four structures',
			chapter: 'explore',
			title: 'Four ways to hold a solid together',
			body: [
				'Switch between the four structures. Three are <b>giant</b>: one network with no end, of ions, atoms or metal ions. One is made of separate <b>small molecules</b>.',
				'For each, ask: what particles are there, what holds them, and what must break to melt it? Those answers decide almost every property.'
			],
			callout: {
				kind: 'tip',
				text: '“Giant” means the network goes on through the whole piece. A single grain of sand is one giant structure.'
			},
			changes: [
				'− the four samples',
				'+ a picture of one structure',
				'+ card: particles and forces',
				'+ switch: four structures'
			],
			metrics: KINDS.ionic.metrics,
			interact: {
				kind: 'toggle',
				key: 'k',
				value: 'ionic',
				options: [
					{ value: 'ionic', label: 'Ionic' },
					{ value: 'simple', label: 'Molecular' },
					{ value: 'giant', label: 'Covalent' },
					{ value: 'metal', label: 'Metallic' }
				]
			},
			scene: { entities: kindScene('ionic') },
			live: (v) => {
				const k = String(v.k) as Kind;
				return { scene: { entities: kindScene(k) }, metrics: KINDS[k].metrics };
			}
		},
		{
			short: 'Melting points',
			chapter: 'derive',
			title: 'What breaks decides the melting point',
			body: [
				'To melt a simple molecular substance you only beat <b>weak pulls</b> between molecules, so ice and sugar melt low. To melt the giant structures you must loosen <b>strong</b> attractions all through the network.',
				'Salt’s ions and iron’s metallic bonds need hundreds to thousands of degrees. Sand and diamond need covalent bonds broken: the highest of all.'
			],
			callout: {
				kind: 'insight',
				text: 'Melting points split the four in two: simple molecular low, the three giant structures high.'
			},
			changes: ['− the picture and card', '+ melting points of six substances', '+ colour key'],
			metrics: { type: 'all four', mp: '0 to about 3550 °C', solid: '?', melt: '?' },
			scene: { entities: mpScene() }
		},
		{
			short: 'Which conduct?',
			chapter: 'predict',
			title: 'Which solids conduct electricity?',
			body: [
				'Each solid sample is placed in a circuit with a bulb. Salt is made of charged ions. Copper is a metal. Graphite is pencil lead. Sugar is molecules. Which light the bulb?'
			],
			revealBody: [
				'<b>Copper</b> and <b>graphite</b> conduct: both have electrons free to move. Salt has ions, but in the solid they are locked in place, so it conducts only when melted or dissolved. Sugar has no charged particles at all.'
			],
			changes: [
				'− the chart',
				'+ four solid samples in a circuit',
				'~ (after you answer) which ones conduct'
			],
			metrics: { type: '?', mp: '?', solid: '?', melt: '?' },
			predict: {
				question: 'As solids, which conduct electricity?',
				choices: [
					{
						text: 'salt and copper',
						hint: 'Salt’s ions are charged, but in a solid they cannot move. Charges must be free to move to carry a current.'
					},
					{ text: 'copper and graphite', correct: true },
					{
						text: 'only copper, because only metals conduct',
						hint: 'Graphite is not a metal, but each carbon has one electron that is free to move along its layer.'
					},
					{
						text: 'sugar and copper',
						hint: 'Sugar is made of molecules with no charge, and no electrons are free.'
					}
				]
			},
			scene: {
				entities: {
					top: text(400, 90, 'solid samples in a circuit: which light the bulb?', { size: 18 }),
					c0: card(0, 'salt'),
					c1: card(1, 'sugar'),
					c2: card(2, 'copper'),
					c3: card(3, 'graphite'),
					s0: text(115, 260, '?', { size: 22, tone: 'unknown' }),
					s1: text(305, 260, '?', { size: 22, tone: 'unknown' }),
					s2: text(495, 260, '?', { size: 22, tone: 'unknown' }),
					s3: text(685, 260, '?', { size: 22, tone: 'unknown' })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									top: text(400, 90, 'solid samples in a circuit: which light the bulb?', {
										size: 18
									}),
									c0: card(0, 'salt'),
									c1: card(1, 'sugar'),
									c2: card(2, 'copper', 'result'),
									c3: card(3, 'graphite', 'result'),
									s0: text(115, 260, 'no', { size: 20, tone: 'muted' }),
									s1: text(305, 260, 'no', { size: 20, tone: 'muted' }),
									s2: text(495, 260, 'yes', { size: 20, tone: 'result' }),
									s3: text(685, 260, 'yes', { size: 20, tone: 'result' }),
									r0: text(115, 295, 'ions locked', { size: 15, tone: 'muted' }),
									r1: text(305, 295, 'no charges', { size: 15, tone: 'muted' }),
									r2: text(495, 295, 'free electrons', { size: 15, tone: 'result' }),
									r3: text(685, 295, 'free electrons', { size: 15, tone: 'result' })
								}
							},
							metrics: { type: 'mixed', mp: '?', solid: 'Cu, graphite', melt: '?' }
						}
					: {}
		},
		{
			short: 'Moving charges',
			chapter: 'derive',
			title: 'Conducting needs charges that can move',
			body: [
				'A current is moving charge. So a substance conducts only if it has <b>charged particles that are free to move</b>: electrons in metals and graphite, or ions once salt is melted or dissolved.',
				'This gives the second test. Conducts as a solid: metallic (or graphite). Conducts only when melted or dissolved: ionic. Never conducts: simple molecular or giant covalent.'
			],
			callout: {
				kind: 'warn',
				text: 'Having charged particles is not enough. Solid salt is full of ions, but they are locked in the lattice, so it does not conduct until it melts or dissolves.'
			},
			changes: ['− the four samples', '+ table: moving charges in each structure'],
			metrics: { type: 'all four', mp: '—', solid: 'metal, graphite', melt: 'metal, ionic' },
			scene: {
				entities: {
					tab: table(
						60,
						80,
						[
							['Structure', 'Moving charges?', 'Solid', 'Melted'],
							['metallic', 'free electrons', 'yes', 'yes'],
							['giant ionic', 'ions, once free', 'no', 'yes'],
							['simple molecular', 'none', 'no', 'no'],
							['giant covalent', 'none (graphite: e⁻)', 'no', 'no']
						],
						{ colW: [190, 230, 130, 130], rowH: 50, size: 17 }
					),
					rule: text(400, 380, 'conducts = charged particles free to move', {
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'The question tree',
			chapter: 'technique',
			title: 'Three questions find the structure',
			body: [
				'Put the two tests together. First ask: does the solid conduct? If yes, it is <b>metallic</b> (or graphite). If not, ask whether it conducts when melted or dissolved: if yes, it is <b>ionic</b>.',
				'If it never conducts, look at the melting point. Very high means <b>giant covalent</b>; low means <b>simple molecular</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Solubility helps too: many ionic solids dissolve in water, while giant covalent solids and metals do not dissolve at all.'
			},
			changes: ['− the table', '+ the decision tree'],
			metrics: { type: '3 questions', mp: 'test 3', solid: 'test 1', melt: 'test 2' },
			scene: { entities: tree() }
		},
		{
			short: 'Mystery X',
			chapter: 'explore',
			title: 'Identify substance X',
			body: [
				'Substance X melts at 2852 °C. As a solid it does not conduct, but when melted it does. Follow the tree and <b>tap the structure</b> X must have.'
			],
			revealBody: [
				'It does not conduct as a solid, but does when melted: the charges are ions that can only move once the lattice breaks up. X is <b>giant ionic</b>. It is magnesium oxide, $\\ce{MgO}$, used to line furnaces.'
			],
			changes: [
				'~ the tree stays',
				'+ data for substance X',
				'~ (when you answer) the path through the tree'
			],
			metrics: mysteryScene('', false).metrics,
			interact: {
				kind: 'tap',
				key: 'pick',
				label: 'Tap the structure of X',
				mode: 'one',
				targets: [...LEAVES],
				answer: ['leafIonic'],
				hints: [
					{
						targets: ['leafMetal'],
						text: 'A metal conducts as a solid. X does not.'
					},
					{
						targets: ['leafGiant'],
						text: 'Its melting point is high, but a giant covalent substance would not conduct when melted either.'
					},
					{
						targets: ['leafSimple'],
						text: 'Simple molecular substances melt low and never conduct. X melts at 2852 °C.'
					}
				]
			},
			scene: mysteryScene('', false).scene,
			live: (v) => mysteryScene(tapped(v.pick)[0] ?? '', v.revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Four structures: <b>giant ionic</b>, <b>simple molecular</b>, <b>giant covalent</b> and <b>metallic</b>.</li><li>Melting point depends on what must break: weak pulls (low) or strong bonds through a network (high).</li><li>Conducting needs charged particles free to move: electrons in metals and graphite, ions in melted or dissolved ionic compounds.</li><li>Three questions find the structure: conducts as a solid? when melted? high melting point?</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: chemical reactions, and the equations that describe them.'
			},
			changes: ['− substance X', '~ the tree stays', '+ the rules'],
			metrics: { type: '4 kinds', mp: 'what breaks', solid: 'moving charges', melt: 'ions free' },
			scene: { entities: tree(['q1', 'q2', 'q3']) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A white solid melts at 80 °C and does not conduct electricity, even when melted. What is its structure?',
			choices: [
				{ text: 'Giant ionic' },
				{ text: 'Metallic' },
				{ text: 'Giant covalent' },
				{ text: 'Simple molecular', correct: true }
			],
			explain:
				'A low melting point means only weak pulls between molecules have to break, and with no free charges it never conducts.'
		},
		{
			kind: 'choice',
			question:
				'A solid conducts electricity as a solid and when melted, and melts at 1085 °C. What is its structure?',
			choices: [
				{ text: 'Metallic', correct: true },
				{ text: 'Giant ionic' },
				{ text: 'Simple molecular' },
				{ text: 'Giant covalent' }
			],
			explain:
				'Conducting as a solid means free electrons: a metal. (It is copper.) An ionic solid conducts only once melted or dissolved.'
		}
	]
};

export default lesson;
