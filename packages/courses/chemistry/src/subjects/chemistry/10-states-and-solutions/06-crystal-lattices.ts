import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-states-and-solutions/06-crystal-lattices.md
 * No lattice entity in the kits: as in ionic-lattices, cubes are `counter`s
 * projected obliquely (depth moves a point right 0.5 and up 0.36 of the box
 * edge), drawn back to front, with the box edges as thin segments. Positions
 * are in box edges (0, 0.5, 1, …); ids use half-edges so they stay stable.
 *
 * Numbers (python3): copper a = 361 pm, 4 × 63.5 ÷ 6.02e23 = 4.219e-22 g,
 * a³ = 4.705e-23 cm³, ρ = 8.968 → 8.97 g/cm³ (measured 8.96). Growing simple
 * cubic crystal: (n + 1)³ ÷ n³ = 8, 3.4, 2.4, 2.0. Packing 52.4, 68.0, 74.0 %.
 * NaCl: Cl 8/8 + 6/2 = 4, Na 12/4 + 1 = 4.
 */

type Entities = Record<string, Entity>;
type P = [number, number];
type V3 = [number, number, number];

interface Cube {
	/** box edge in scene units */
	s: number;
	/** boxes along an edge */
	n: number;
	cx: number;
	cy: number;
}

function proj({ s, n, cx, cy }: Cube, [u, v, w]: V3): P {
	const dx = 0.5 * s;
	const dy = 0.36 * s;
	const ox = cx - (n * (s + dx)) / 2;
	const oy = cy - (n * (s - dy)) / 2;
	return [ox + u * s + w * dx, oy + v * s - w * dy];
}

const key = ([u, v, w]: V3) => `${Math.round(u * 2)}${Math.round(v * 2)}${Math.round(w * 2)}`;

/** Box edges: the outline of the n × n × n block, plus every inner grid line if `inner`. */
function edges(c: Cube, id: string, inner = false): Entities {
	const out: Entities = {};
	const n = c.n;
	const outer = (a: number, b: number) => (a === 0 || a === n) && (b === 0 || b === n);
	for (let a = 0; a <= n; a++)
		for (let b = 0; b <= n; b++) {
			if (!inner && !outer(a, b)) continue;
			const lines: [string, V3, V3][] = [
				['u', [0, a, b], [n, a, b]],
				['v', [a, 0, b], [a, n, b]],
				['w', [a, b, 0], [a, b, n]]
			];
			for (const [ax, p, q] of lines) {
				const [x1, y1] = proj(c, p);
				const [x2, y2] = proj(c, q);
				out[`${id}${ax}${a}${b}`] = segment(x1, y1, x2, y2, { width: 1.2, tone: 'muted' });
			}
		}
	return out;
}

interface Atom {
	p: V3;
	tone: Tone;
	r: number;
	faded?: boolean;
}

/** Atoms drawn back to front. */
function atoms(c: Cube, id: string, list: Atom[]): Entities {
	const out: Entities = {};
	const sorted = [...list].sort((a, b) => b.p[2] - a.p[2] || a.p[1] - b.p[1] || a.p[0] - b.p[0]);
	for (const a of sorted) {
		const [x, y] = proj(c, a.p);
		out[`${id}${key(a.p)}`] = counter(x, y, {
			r: a.r,
			tone: a.tone,
			...(a.faded ? { opacity: 0.22 } : {})
		});
	}
	return out;
}

// ── Lattice points (in box edges) ───────────────────────────────────────────
function grid(n: number): V3[] {
	const out: V3[] = [];
	for (let w = 0; w <= n; w++)
		for (let v = 0; v <= n; v++) for (let u = 0; u <= n; u++) out.push([u, v, w]);
	return out;
}
const CORNERS = grid(1);
const FACES: V3[] = [
	[0.5, 0.5, 0],
	[0.5, 0.5, 1],
	[0.5, 0, 0.5],
	[0.5, 1, 0.5],
	[0, 0.5, 0.5],
	[1, 0.5, 0.5]
];
const BODY: V3 = [0.5, 0.5, 0.5];

const corner = (r: number): Atom[] => CORNERS.map((p) => ({ p, tone: 'blue', r }));
const faceAtoms = (r: number): Atom[] => FACES.map((p) => ({ p, tone: 'teal', r }));

// ── Steps 1 and 7: the copper box ───────────────────────────────────────────
const CU: Cube = { s: 170, n: 1, cx: 230, cy: 235 };
function copper(): Entities {
	return {
		...edges(CU, 'g'),
		...atoms(CU, 'a', [...corner(15), ...faceAtoms(15)]),
		cuL: text(230, 75, 'copper: 361 pm along each edge', { size: 17 })
	};
}

function problemScene(): Entities {
	return {
		...copper(),
		box: panel(
			450,
			110,
			320,
			[
				'atoms drawn: 14',
				'atoms that belong to it: ?',
				'density from the box: ?',
				'density measured: 8.96 g/cm³'
			],
			{ title: 'One copper box', size: 18 }
		)
	};
}

// ── Step 2: shared corners ──────────────────────────────────────────────────
const C2: Cube = { s: 110, n: 2, cx: 230, cy: 240 };
function sharedScene(revealed: boolean): Entities {
	if (!revealed)
		return {
			...edges(CU, 'g'),
			...atoms(CU, 'a', corner(15)),
			q1: text(600, 160, 'simple cubic:', { size: 20 }),
			q2: text(600, 192, 'an atom at each corner', { size: 18 }),
			q3: text(600, 250, '? atoms per box', { size: 24, tone: 'unknown' })
		};
	const [x, y] = proj(C2, [1, 1, 1]);
	return {
		...edges(C2, 'g', true),
		...atoms(
			C2,
			'a',
			grid(2).map((p): Atom => ({ p, tone: 'blue', r: 13 }))
		),
		ring: circle(x, y, 20, { tone: 'error' }),
		q1: text(600, 160, '8 boxes share every corner', { size: 18 }),
		q2: text(600, 192, 'each box gets 1/8 of it', { size: 18 }),
		q3: text(600, 250, '$8 \\times \\frac18 = 1$ atom per box', { size: 22, tone: 'result' })
	};
}

// ── Step 3: grow the crystal ────────────────────────────────────────────────
function grow(v: number) {
	const n = Math.max(1, Math.min(4, Math.round(v)));
	const c: Cube = { s: 220 / n, n, cx: 230, cy: 240 };
	const r = Math.min(14, 0.25 * c.s);
	const ratio = n === 1 ? '8' : ((n + 1) ** 3 / n ** 3).toFixed(1);
	return {
		scene: {
			entities: {
				...edges(c, 'g', true),
				...atoms(
					c,
					'a',
					grid(n).map((p): Atom => ({ p, tone: 'blue', r }))
				),
				card: panel(
					450,
					110,
					320,
					[
						`$${n} \\times ${n} \\times ${n} = ${n ** 3}$ ${n === 1 ? 'box' : 'boxes'}`,
						`${(n + 1) ** 3} atoms drawn`,
						`atoms per box: ${ratio}`,
						'a real grain: about 1'
					],
					{ title: 'Grow the crystal', size: 18, highlight: 2 }
				)
			}
		},
		metrics: { Z: ratio, CN: '?', fill: '?', rho: '?' }
	};
}

// ── Steps 4 and 8: three cubic cells ────────────────────────────────────────
const cell = (cx: number): Cube => ({ s: 100, n: 1, cx, cy: 150 });
function threeCells(): Entities {
	const [a, b, c] = [cell(130), cell(400), cell(660)];
	return {
		...edges(a, 'sg'),
		...atoms(a, 'sa', corner(11)),
		...edges(b, 'bg'),
		...atoms(b, 'ba', [...corner(11), { p: BODY, tone: 'accent', r: 11 }]),
		...edges(c, 'fg'),
		...atoms(c, 'fa', [...corner(11), ...faceAtoms(11)])
	};
}

function ruleScene(): Entities {
	return {
		...threeCells(),
		n1: text(130, 252, 'simple cubic', { size: 17 }),
		n2: text(400, 252, 'body-centred', { size: 17 }),
		n3: text(660, 252, 'face-centred', { size: 17 }),
		m1: text(130, 276, 'polonium', { size: 15, tone: 'muted' }),
		m2: text(400, 276, 'iron, sodium', { size: 15, tone: 'muted' }),
		m3: text(660, 276, 'copper, aluminium', { size: 15, tone: 'muted' }),
		c1: text(130, 306, '$8 \\times \\frac18 = 1$', { size: 16, tone: 'result' }),
		c2: text(400, 306, '$8 \\times \\frac18 + 1 = 2$', { size: 16, tone: 'result' }),
		c3: text(660, 306, '$8 \\times \\frac18 + 6 \\times \\frac12 = 4$', {
			size: 16,
			tone: 'result'
		}),
		share: table(
			80,
			338,
			[
				['where the atom sits', 'corner', 'edge', 'face', 'inside'],
				['share in one box', '1/8', '1/4', '1/2', '1']
			],
			{ colW: [210, 105, 105, 105, 105], rowH: 34, size: 16 }
		)
	};
}

// ── Step 5: neighbours and packing ──────────────────────────────────────────
type Kind = 'sc' | 'bcc' | 'fcc';
const BIG: Cube = { s: 200, n: 1, cx: 230, cy: 240 };
const PACK = {
	sc: { name: 'Simple cubic', Z: 1, CN: 6, fill: 52, metals: 'polonium' },
	bcc: { name: 'Body-centred', Z: 2, CN: 8, fill: 68, metals: 'iron, sodium' },
	fcc: { name: 'Face-centred', Z: 4, CN: 12, fill: 74, metals: 'copper, aluminium, silver' }
};

function packing(k: Kind) {
	let c: Cube;
	let focus: V3;
	let near: V3[];
	let list: Atom[];
	const same = (a: V3, b: V3) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
	if (k === 'sc') {
		c = C2;
		focus = [1, 1, 1];
		near = [
			[0, 1, 1],
			[2, 1, 1],
			[1, 0, 1],
			[1, 2, 1],
			[1, 1, 0],
			[1, 1, 2]
		];
		list = grid(2).map((p): Atom => ({ p, tone: 'blue', r: 13 }));
	} else if (k === 'bcc') {
		c = BIG;
		focus = BODY;
		near = CORNERS;
		list = [...corner(15), { p: BODY, tone: 'accent', r: 15 }];
	} else {
		c = BIG;
		focus = [0.5, 0.5, 0];
		near = [
			[0, 0, 0],
			[1, 0, 0],
			[0, 1, 0],
			[1, 1, 0],
			[0.5, 0, 0.5],
			[0.5, 1, 0.5],
			[0, 0.5, 0.5],
			[1, 0.5, 0.5]
		];
		list = [...corner(15), ...faceAtoms(15)];
	}
	const isNear = (p: V3) => same(p, focus) || near.some((q) => same(p, q));
	const [fx, fy] = proj(c, focus);
	const links: Entities = {};
	near.forEach((q, i) => {
		const [x, y] = proj(c, q);
		links[`link${i}`] = segment(fx, fy, x, y, { tone: 'error', width: 2.5 });
	});
	const d = PACK[k];
	const out: Entities = {
		...edges(c, 'g', k === 'sc'),
		...links,
		...atoms(
			c,
			'a',
			list.map((a) => ({ ...a, faded: !isNear(a.p) }))
		),
		ring: circle(fx, fy, k === 'sc' ? 20 : 22, { tone: 'error' }),
		card: panel(
			460,
			110,
			310,
			[`neighbours touching: ${d.CN}`, `space filled: ${d.fill} %`, `metals: ${d.metals}`],
			{ title: d.name, size: 18, highlight: 1 }
		)
	};
	if (k === 'fcc') out.more = text(230, 410, '+ 4 more in the box in front', { size: 16 });
	return {
		scene: { entities: out },
		metrics: { Z: d.Z, CN: d.CN, fill: `${d.fill} %`, rho: '?' }
	};
}

// ── Step 6: the sodium chloride cell ────────────────────────────────────────
const NACL: Cube = { s: 180, n: 1, cx: 230, cy: 240 };
function saltScene(): Entities {
	const list: Atom[] = [];
	for (const w of [0, 0.5, 1])
		for (const v of [0, 0.5, 1])
			for (const u of [0, 0.5, 1]) {
				const na = Math.round(2 * (u + v + w)) % 2 === 1;
				list.push({ p: [u, v, w], tone: na ? 'accent' : 'teal', r: na ? 13 : 20 });
			}
	return {
		...edges(NACL, 'g'),
		...atoms(NACL, 'n', list),
		count: panel(
			450,
			90,
			320,
			[
				'$\\ce{Cl-}$ at corners: $8 \\times 1/8 = 1$',
				'$\\ce{Cl-}$ on faces: $6 \\times 1/2 = 3$',
				'$\\ce{Na+}$ on edges: $12 \\times 1/4 = 3$',
				'$\\ce{Na+}$ in the middle: 1',
				'4 $\\ce{Na+}$ and 4 $\\ce{Cl-}$: 1 : 1'
			],
			{ title: 'One NaCl unit cell', size: 17, highlight: 4 }
		),
		lgNa: counter(560, 405, { r: 10, tone: 'accent' }),
		lgNaL: text(578, 405, '$\\ce{Na+}$', { size: 16, anchor: 'start' }),
		lgCl: counter(660, 405, { r: 16, tone: 'teal' }),
		lgClL: text(684, 405, '$\\ce{Cl-}$', { size: 16, anchor: 'start' })
	};
}

// ── Step 7: density ─────────────────────────────────────────────────────────
function densityScene(): Entities {
	return {
		...copper(),
		dens: panel(
			420,
			70,
			350,
			[
				'mass: $4 \\times 63.5 \\div (6.02 \\times 10^{23})$',
				'$= 4.219 \\times 10^{-22}$ g',
				'$a = 361$ pm $= 3.61 \\times 10^{-8}$ cm',
				'volume: $a^3 = 4.705 \\times 10^{-23}$ cm³',
				'$\\rho$ = mass ÷ volume',
				'$\\rho = 8.97$ g/cm³'
			],
			{ title: 'Copper’s density', size: 17, highlight: 5 }
		)
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...threeCells(),
		rules: panel(60, 250, 680, [
			'corner 1/8 · edge 1/4 · face 1/2 · inside 1',
			'atoms per cell: 1, 2 and 4',
			'neighbours: 6, 8 and 12; space filled: 52, 68 and 74 %',
			'$\\rho = Z M \\div (N_A a^3)$'
		])
	};
}

const lesson: LessonInput = {
	id: 'crystal-lattices',
	title: 'Crystals and unit cells',
	summary:
		'X-rays show that copper’s atoms repeat in cubes 361 pm wide. Count the atoms that really belong to one cube, and you can work out how heavy a lump of copper is.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['ionic-lattices', 'metallic-bonding'],
	metrics: [
		{ key: 'Z', label: 'Atoms per cell' },
		{ key: 'CN', label: 'Neighbours' },
		{ key: 'fill', label: 'Space filled' },
		{ key: 'rho', label: 'Density' }
	],
	goals: [
		{
			text: 'Explain what a unit cell is and why a corner particle is shared by 8 cells',
			step: 2
		},
		{
			text: 'Count the particles in simple cubic, body-centred and face-centred cells',
			step: 4
		},
		{
			text: 'Compare how many neighbours each particle touches and how much space is filled',
			step: 5
		},
		{ text: 'Work out a metal’s density from its unit cell', step: 7 }
	],
	steps: [
		{
			short: 'A box of copper',
			chapter: 'problem',
			title: 'How many atoms does each copper box hold?',
			body: [
				'X-rays show that the atoms in a copper wire sit in a pattern that repeats: cubes 361 pm along each edge, with an atom at every corner and one in the middle of every face. That’s 14 atoms drawn in each cube.',
				'Copper’s density, measured by weighing, is 8.96 g/cm³. Does each cube really hold 14 atoms? And can this tiny box <b>predict that density</b>?'
			],
			callout: {
				kind: 'concept',
				text: '1 pm (a picometre) is $10^{-12}$ m. About 2.8 million copper boxes side by side would stretch 1 mm.'
			},
			changes: ['+ a cube of copper atoms', '+ the question'],
			metrics: { Z: '?', CN: '?', fill: '?', rho: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Shared corners',
			chapter: 'predict',
			title: 'An atom at every corner: how many belong to the box?',
			body: [
				'A crystal is a stack of identical boxes, side by side in every direction, like bricks in a wall. The smallest box that repeats to build the whole crystal is the <b>unit cell</b>.',
				'The simplest has an atom at each of its 8 corners: <b>simple cubic</b>. How many atoms belong to one box?'
			],
			revealBody: [
				'Look at any corner inside the stack: 8 boxes meet there, 4 around it and 4 more above. Each box owns <b>only 1/8</b> of that atom. With 8 corners, one box holds $8 \\times \\frac18 = 1$ atom.'
			],
			callout: {
				kind: 'insight',
				text: 'We draw atoms small so you can see inside the box. In a real crystal they are bigger and touch their neighbours.'
			},
			changes: [
				'− the face atoms',
				'+ the question',
				'~ (after you answer) 8 boxes meeting at one corner'
			],
			metrics: { Z: '?', CN: '?', fill: '?', rho: '?' },
			predict: {
				question:
					'In a simple cubic unit cell, an atom sits at each of the 8 corners. How many atoms belong to one cell?',
				choices: [
					{
						text: '8: one at each corner',
						hint: 'Each corner atom is also a corner of the boxes next door. Count how many boxes meet at one corner.'
					},
					{ text: '1', correct: true },
					{
						text: '4: each corner is shared by 2 boxes',
						hint: 'A corner touches more than 2 boxes: 4 around it, and 4 more above or below.'
					},
					{
						text: '0: none is fully inside',
						hint: 'Parts of atoms still count. Add up the pieces that lie inside the box.'
					}
				]
			},
			scene: { entities: sharedScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sharedScene(true) },
							metrics: { Z: 1, CN: '?', fill: '?', rho: '?' }
						}
					: {}
		},
		{
			short: 'Grow the crystal',
			chapter: 'explore',
			title: 'Stack more boxes',
			body: [
				'Add boxes. One box shows 8 atoms; 2 × 2 × 2 = 8 boxes show 27 atoms; 4 × 4 × 4 = 64 boxes show 125 atoms. The atoms per box fall: 8, then 3.4, 2.4 and 2.0.',
				'Only the atoms on the outside are shared by fewer than 8 boxes. A real grain of metal is <b>millions of boxes</b> along each edge, so almost every atom is inside, and the count is 1 atom per box.'
			],
			callout: {
				kind: 'tip',
				text: 'That is why chemists describe a crystal by one unit cell: repeat it in every direction and you get the whole crystal.'
			},
			changes: [
				'− the question text',
				'+ a crystal you can grow',
				'+ slider for the boxes along an edge'
			],
			metrics: grow(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Boxes along an edge', min: 1, max: 4, step: 1, value: 2 }]
			},
			scene: grow(2).scene,
			live: (v) => grow(Number(v.n))
		},
		{
			short: 'The sharing rule',
			chapter: 'derive',
			title: 'Corners, edges, faces and the middle',
			body: [
				'The rule comes from counting the boxes that meet at each place. A corner touches 8 boxes, so each box gets 1/8. An edge is shared by 4 boxes (1/4 each), a face by 2 (1/2 each), and an atom in the middle belongs to one box only.',
				'So simple cubic holds 1 atom per box, <b>body-centred</b> (iron, sodium) holds 2, and <b>face-centred</b> (copper, aluminium) holds 4.'
			],
			callout: {
				kind: 'warn',
				text: 'Never count the atoms you see. The face-centred cube shows 14 atoms, but only 4 atoms’ worth lie inside it.'
			},
			changes: ['− the growing crystal', '+ three kinds of cubic cell', '+ the sharing table'],
			metrics: { Z: '1, 2 and 4', CN: '?', fill: '?', rho: '?' },
			scene: { entities: ruleScene() }
		},
		{
			short: 'Neighbours and gaps',
			chapter: 'explore',
			title: 'How tightly do the atoms pack?',
			body: [
				'Switch between the cells. In simple cubic each atom touches 6 others and the atoms fill 52 % of the space. Body-centred: 8 neighbours, 68 %. Face-centred: <b>12 neighbours, 74 %</b>, the tightest any equal balls can pack.',
				'Metal atoms (positive ions in their sea of electrons) pull on all their neighbours, so most metals choose a packing with 8 or 12 neighbours. This is the same pyramid a fruit seller makes with oranges.'
			],
			callout: {
				kind: 'warn',
				text: 'Round balls can never fill all the space. Even the tightest packing leaves 26 % as gaps between the atoms.'
			},
			changes: [
				'− the three cubes and the table',
				'+ one cell with an atom’s neighbours linked',
				'+ switch: simple, body-centred, face-centred'
			],
			metrics: packing('fcc').metrics,
			interact: {
				kind: 'toggle',
				key: 'cell',
				label: 'Cell',
				value: 'fcc',
				options: [
					{ value: 'sc', label: 'Simple cubic' },
					{ value: 'bcc', label: 'Body-centred' },
					{ value: 'fcc', label: 'Face-centred' }
				]
			},
			scene: packing('fcc').scene,
			live: (v) => {
				const k = String(v.cell);
				return packing(k === 'sc' || k === 'bcc' ? k : 'fcc');
			}
		},
		{
			short: 'Salt’s unit cell',
			chapter: 'insight',
			title: 'The salt cube from before is a unit cell',
			body: [
				'Remember the cube of 27 ions from giant ionic lattices? It is the unit cell of sodium chloride. Chloride ions sit at the corners and face centres, like copper atoms; sodium ions sit on the edges and in the middle.',
				'Use the sharing rule: 4 chloride ions and 4 sodium ions belong to each cell. The ratio is 1 : 1, which is why the formula is <b>$\\ce{NaCl}$</b>, even though no ion belongs to one partner.'
			],
			callout: {
				kind: 'concept',
				text: 'Each ion here touches 6 ions of the other kind, as you counted in giant ionic lattices.'
			},
			changes: ['− the metal cell', '+ the sodium chloride cell', '+ the ion count'],
			metrics: { Z: '4 of each ion', CN: 6, fill: '?', rho: '?' },
			scene: { entities: saltScene() }
		},
		{
			short: 'Weigh one box',
			chapter: 'technique',
			title: 'From one box to copper’s density',
			body: [
				'Now answer the question. A copper box holds 4 atoms. One mole of copper (63.5 g) is $6.02 \\times 10^{23}$ atoms, so 4 atoms have a mass of $4.219 \\times 10^{-22}$ g.',
				'The box is 361 pm, or $3.61 \\times 10^{-8}$ cm, along each edge, so its volume is $a^3 = 4.705 \\times 10^{-23}$ cm³. Mass ÷ volume gives <b>8.97 g/cm³</b>, against 8.96 g/cm³ measured by weighing.'
			],
			callout: {
				kind: 'tip',
				text: 'In one line: $\\rho = \\dfrac{Z M}{N_A a^3}$, with $Z$ atoms per cell, $M$ the molar mass and $a$ the edge in cm.'
			},
			changes: ['− the salt cell', '+ the copper cell', '+ the density working'],
			metrics: { Z: 4, CN: 12, fill: '74 %', rho: '8.97 g/cm³' },
			scene: { entities: densityScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A crystal is a <b>unit cell</b> repeated in every direction.</li><li>Particles on corners, edges and faces are shared: count 1/8, 1/4 and 1/2.</li><li>Simple cubic, body-centred and face-centred cells hold <b>1, 2 and 4</b> atoms.</li><li>More neighbours means tighter packing: face-centred fills 74 %.</li><li>Atoms per cell, molar mass and the cell’s edge give the density.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next in this module: solubility curves, how much solid a liquid can dissolve, and why it changes with temperature.'
			},
			changes: ['− the copper working', '+ the three cells and the rules'],
			metrics: {
				Z: '1, 2, 4',
				CN: '6, 8, 12',
				fill: '52, 68, 74 %',
				rho: '$Z M \\div (N_A a^3)$'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A cubic unit cell has an atom at each of its 8 corners and one at the middle of each of its 12 edges. How many atoms belong to one cell?',
			answer: 4,
			unit: 'atoms',
			explain: 'Corners: $8 \\times \\tfrac18 = 1$. Edges: $12 \\times \\tfrac14 = 3$. Total 4.'
		},
		{
			kind: 'choice',
			question: 'An atom in the middle of a face of a unit cell is shared by how many cells?',
			choices: [{ text: '8' }, { text: '2', correct: true }, { text: '4' }],
			explain:
				'A face is the wall between two neighbouring cells, so each cell gets half of the atom.'
		},
		{
			kind: 'choice',
			question: 'Which cell packs atoms most tightly?',
			choices: [
				{ text: 'simple cubic' },
				{ text: 'body-centred cubic' },
				{ text: 'face-centred cubic', correct: true }
			],
			explain:
				'Face-centred atoms have the most neighbours and fill 74% of the space, against 68% and 52%.'
		}
	]
};

export default lesson;
