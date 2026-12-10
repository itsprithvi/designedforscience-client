import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/04-ionic-lattices.md
 * No lattice entity in the kits: a 3D cube of ions is built from `counter`s
 * projected obliquely (depth k moves a point right 0.5 and up 0.36 of the
 * spacing), drawn back to front, with the 12 cube edges as thin segments.
 * Sodium ions (accent, small) sit where i + j + k is odd, chloride ions
 * (teal, larger) elsewhere, as in ionic-bonding.
 *
 * Numbers: n = 2, 3, 4, 5 → 8, 27, 64, 125 ions; Na : Cl 4 : 4, 13 : 14,
 * 32 : 32, 62 : 63. 1 mm ÷ 0.282 nm = 3.55 million; cube 4.5 × 10¹⁹ ions.
 */

type Entities = Record<string, Entity>;
type P = [number, number];

const isNa = (i: number, j: number, k: number) => (i + j + k) % 2 === 1;

interface Cube {
	n: number;
	s: number;
	cx: number;
	cy: number;
}

function project({ n, s, cx, cy }: Cube, i: number, j: number, k: number): P {
	const dx = 0.5 * s;
	const dy = 0.36 * s;
	const ox = cx - ((n - 1) * (s + dx)) / 2;
	const oy = cy - ((n - 1) * (s - dy)) / 2;
	return [ox + i * s + k * dx, oy + j * s - k * dy];
}

/** Cube edges (behind the ions). */
function outline(c: Cube): Entities {
	const m = c.n - 1;
	const corners: [number, number, number][] = [];
	for (const k of [0, m]) for (const j of [0, m]) for (const i of [0, m]) corners.push([i, j, k]);
	const out: Entities = {};
	let e = 0;
	for (let a = 0; a < 8; a++)
		for (let b = a + 1; b < 8; b++) {
			const [p, q] = [corners[a]!, corners[b]!];
			const diff = Number(p[0] !== q[0]) + Number(p[1] !== q[1]) + Number(p[2] !== q[2]);
			if (diff !== 1) continue;
			const [x1, y1] = project(c, ...p);
			const [x2, y2] = project(c, ...q);
			out[`edge${e++}`] = segment(x1, y1, x2, y2, { width: 1.2, tone: 'muted' });
		}
	return out;
}

/** The ions of an n × n × n cube, back to front. `faded` ions get opacity 0.15. */
function ions(
	c: Cube,
	rNa: number,
	rCl: number,
	faded?: (i: number, j: number, k: number) => boolean
): Entities {
	const out: Entities = {};
	for (let k = c.n - 1; k >= 0; k--)
		for (let j = 0; j < c.n; j++)
			for (let i = 0; i < c.n; i++) {
				const [x, y] = project(c, i, j, k);
				const na = isNa(i, j, k);
				out[`q${i}${j}${k}`] = counter(x, y, {
					r: na ? rNa : rCl,
					tone: na ? 'accent' : 'teal',
					...(faded?.(i, j, k) ? { opacity: 0.15 } : {})
				});
			}
	return out;
}

function counts(n: number) {
	let na = 0;
	for (let i = 0; i < n; i++)
		for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) if (isNa(i, j, k)) na++;
	return { na, cl: n ** 3 - na };
}

const legend = (): Entities => ({
	lgNa: counter(560, 405, { r: 10, tone: 'accent' }),
	lgNaL: text(578, 405, '$\\ce{Na+}$', { size: 16, anchor: 'start' }),
	lgCl: counter(660, 405, { r: 16, tone: 'teal' }),
	lgClL: text(684, 405, '$\\ce{Cl-}$', { size: 16, anchor: 'start' })
});

/** A flat checkerboard layer of ions 60 apart; the top `shifted` rows move right by `shift`. */
function layer(rows: number, cols: number, x0: number, y0: number, shifted = 0, shift = 0) {
	const out: Entities = {};
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < cols; c++) {
			const na = (r + c) % 2 === 0;
			out[`L${r}${c}`] = counter(x0 + c * 60 + (r < shifted ? shift : 0), y0 + r * 60, {
				r: na ? 16 : 26,
				tone: na ? 'accent' : 'teal',
				text: na ? '+' : '−'
			});
		}
	return out;
}

// ── Step 1: salt grains ─────────────────────────────────────────────────────
function grain(id: string, x: number, y: number, a: number): Entities {
	const d = a * 0.35;
	return {
		[`${id}f`]: rect(x, y, a, a, { tone: 'blue', fill: 0.15 }),
		[`${id}t`]: polygon([x, y, x + a, y, x + a + d, y - d, x + d, y - d], {
			tone: 'blue',
			fill: 0.32
		}),
		[`${id}s`]: polygon([x + a, y, x + a + d, y - d, x + a + d, y + a - d, x + a, y + a], {
			tone: 'blue',
			fill: 0.5
		})
	};
}

// ── Step 3 ──────────────────────────────────────────────────────────────────
const C3: Cube = { n: 3, s: 70, cx: 230, cy: 230 };
const NEIGHBOURS: [number, number, number][] = [
	[0, 1, 1],
	[2, 1, 1],
	[1, 0, 1],
	[1, 2, 1],
	[1, 1, 0],
	[1, 1, 2]
];

function predictScene(revealed: boolean): Entities {
	const [cx, cy] = project(C3, 1, 1, 1);
	const isNear = (i: number, j: number, k: number) =>
		(i === 1 && j === 1 && k === 1) ||
		NEIGHBOURS.some(([a, b, c]) => a === i && b === j && c === k);
	const out: Entities = {};
	if (revealed)
		NEIGHBOURS.forEach((p, i) => {
			const [x, y] = project(C3, ...p);
			out[`link${i}`] = segment(cx, cy, x, y, { tone: 'error', width: 2.5 });
		});
	Object.assign(
		out,
		ions(C3, 13, 20, revealed ? (i, j, k) => !isNear(i, j, k) : undefined),
		{
			ring: circle(cx, cy, 19, { tone: 'error' }),
			t1: text(590, 140, 'Layers stack on top', { size: 18 }),
			t2: text(590, 170, 'of each other', { size: 18 }),
			t3: text(590, 230, 'Count the centre ion’s', { size: 18, tone: 'muted' }),
			t4: text(590, 260, 'neighbours', { size: 18, tone: 'muted' })
		},
		legend()
	);
	if (revealed) out.six = text(590, 330, '6 neighbours', { size: 24, tone: 'result' });
	return out;
}

// ── Step 4 ──────────────────────────────────────────────────────────────────
function growScene(n: number) {
	const c: Cube = { n, s: 50, cx: 240, cy: 240 };
	const { na, cl } = counts(n);
	return {
		scene: {
			entities: {
				...outline(c),
				...ions(c, 10, 16),
				work: panel(
					470,
					90,
					300,
					[
						`$${n} \\times ${n} \\times ${n} = ${n ** 3}$ ions`,
						`${na} $\\ce{Na+}$ and ${cl} $\\ce{Cl-}$`,
						'ratio: about 1 : 1'
					],
					{ size: 18, highlight: 2 }
				),
				...legend()
			}
		},
		metrics: { nb: 6, ratio: `${na} : ${cl}`, ions: n ** 3 }
	};
}

// ── Step 6 ──────────────────────────────────────────────────────────────────
function shatterScene(pushed: boolean): Entities {
	const out: Entities = layer(4, 6, 80, 120, 2, pushed ? 60 : 0);
	if (pushed) {
		out.crack = segment(70, 210, 450, 210, { tone: 'error', width: 2.5, dashed: true });
		out.upA = segment(470, 200, 470, 150, { tone: 'error', width: 3, arrow: 'end' });
		out.downA = segment(470, 220, 470, 270, { tone: 'error', width: 3, arrow: 'end' });
	}
	out.say1 = text(630, 180, pushed ? 'Like charges touch:' : 'Opposite charges touch:', {
		size: 18,
		tone: pushed ? 'error' : 'result'
	});
	out.say2 = text(630, 210, pushed ? 'they repel, so the' : 'they attract', {
		size: 18,
		tone: pushed ? 'error' : 'result'
	});
	if (pushed) out.say3 = text(630, 240, 'crystal splits', { size: 18, tone: 'error' });
	return out;
}

const C60: Cube = { n: 3, s: 60, cx: 230, cy: 230 };

const lesson: LessonInput = {
	id: 'ionic-lattices',
	title: 'Giant ionic lattices: why salt is a cube',
	summary:
		'Look at salt through a magnifier and every grain is a tiny cube. Stack the ions and you’ll see why, and why salt shatters instead of bending.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['ionic-bonding'],
	metrics: [
		{ key: 'nb', label: 'Neighbours' },
		{ key: 'ratio', label: 'Na⁺ : Cl⁻' },
		{ key: 'ions', label: 'Ions in the cube' }
	],
	goals: [
		{
			text: 'See that in one layer, every ion is surrounded by ions of the opposite charge',
			step: 2
		},
		{ text: 'Find that each ion in salt touches 6 ions of the opposite charge', step: 3 },
		{ text: 'Build a giant ionic lattice and see the ratio of ions stay 1 : 1', step: 4 },
		{
			text: 'Explain why the crystal grows as a cube and what the formula NaCl really means',
			step: 5
		},
		{
			text: 'Explain why salt is brittle, melts at a high temperature and conducts only when melted or dissolved',
			step: 7
		}
	],
	steps: [
		{
			short: 'Tiny cubes',
			chapter: 'problem',
			title: 'Why is every grain of salt a cube?',
			body: [
				'Sprinkle table salt on a dark plate and look at it through a magnifying glass. Every grain is a <b>tiny cube</b>, with flat faces and square corners.',
				'Nobody cut them. Salt crystals grow that way by themselves, even when salt water dries out in a dish. What is it about sodium chloride that makes cubes?'
			],
			callout: {
				kind: 'tip',
				text: 'You can grow your own: dissolve salt in warm water, pour a little into a saucer and leave it for a few days. As the water evaporates, small square crystals appear.'
			},
			changes: ['+ magnifier', '+ salt grains, each a cube', '+ the question'],
			metrics: { nb: '?', ratio: '?', ions: '?' },
			scene: {
				entities: {
					lens: circle(250, 225, 165, { tone: 'ink' }),
					handle: segment(367, 342, 440, 415, { width: 8, tone: 'muted' }),
					...grain('g0', 150, 150, 50),
					...grain('g1', 260, 120, 40),
					...grain('g2', 300, 230, 60),
					...grain('g3', 170, 270, 45),
					...grain('g4', 230, 330, 35),
					t1: text(610, 120, 'Table salt,', { size: 18 }),
					t2: text(610, 150, 'magnified about 20 times', { size: 18 }),
					q: text(610, 240, '?', { size: 56, tone: 'unknown' }),
					t3: text(610, 340, 'Nobody cut them into cubes.', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'One layer',
			chapter: 'explore',
			title: 'In one layer, opposite charges sit side by side',
			body: [
				'From the last lessons: salt is made of $\\ce{Na+}$ and $\\ce{Cl-}$ ions, and opposite charges attract. So the ions settle with <b>opposite charges next to each other</b> and like charges kept apart.',
				'In one flat layer that makes a checkerboard. The ringed sodium ion has a chloride ion on its left, right, top and bottom: <b>4</b> neighbours, all pulling on it.'
			],
			callout: {
				kind: 'concept',
				text: 'The chloride ions are drawn bigger because they really are: their radius (centre to edge) is 0.181 nm, against 0.102 nm for sodium ions. Both are far too small to see.'
			},
			changes: [
				'− magnifier',
				'+ one layer of ions, like a checkerboard',
				'+ ring on one sodium ion'
			],
			metrics: { nb: '4 (in one layer)', ratio: '1 : 1', ions: '?' },
			scene: {
				entities: {
					...layer(5, 6, 80, 100),
					ring: circle(200, 220, 21, { tone: 'error' }),
					t1: text(600, 150, 'Each $\\ce{Na+}$ has 4 $\\ce{Cl-}$', { size: 18 }),
					t1b: text(600, 178, 'next to it', { size: 18 }),
					t2: text(600, 230, 'Each $\\ce{Cl-}$ has 4 $\\ce{Na+}$', { size: 18 }),
					t2b: text(600, 258, 'next to it', { size: 18 }),
					t3: text(600, 320, 'like charges never touch', { size: 18, tone: 'muted' }),
					...legend()
				}
			}
		},
		{
			short: 'In three dimensions',
			chapter: 'predict',
			title: 'How many chloride ions touch each sodium ion?',
			body: [
				'Real salt is not one flat layer. Layers stack on top of each other, each one shifted so that opposite charges still sit on top of each other. How many chloride ions touch the sodium ion in the middle?'
			],
			revealBody: [
				'<b>Six</b>: one on each side, one above, one below, one in front and one behind. Each of those 6 chloride ions pulls on it equally.',
				'It works the other way too: every chloride ion touches 6 sodium ions. No ion has a single partner.'
			],
			changes: [
				'− the flat layer',
				'+ a 3 × 3 × 3 cube of ions',
				'~ (after you answer) the 6 neighbours light up'
			],
			metrics: { nb: '?', ratio: '1 : 1', ions: 27 },
			predict: {
				question: 'In a salt crystal, each sodium ion touches…',
				choices: [
					{
						text: '1 chloride ion: the one that took its electron',
						hint: 'An ion pulls on every opposite charge near it, not only its old partner. Count the ones touching the centre ion.'
					},
					{
						text: '4 chloride ions',
						hint: 'That is one layer. Don’t forget the layer in front and the layer behind.'
					},
					{ text: '6 chloride ions', correct: true },
					{
						text: '8 chloride ions',
						hint: 'The ions on the corners of the small cube around the centre are farther away, along the diagonals. Only the 6 face-to-face ions touch it.'
					}
				]
			},
			scene: { entities: predictScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: predictScene(true) },
							metrics: { nb: 6, ratio: '1 : 1', ions: 27 }
						}
					: {}
		},
		{
			short: 'Grow a crystal',
			chapter: 'explore',
			title: 'A giant lattice: the pattern repeats',
			body: [
				'Use the slider to grow the cube. The same pattern repeats in every direction: a <b>giant ionic lattice</b>. A lattice is a regular, repeating arrangement.',
				'Count the ions. There are always about as many sodium ions as chloride ions, and the bigger the crystal, the closer the ratio gets to exactly <b>1 : 1</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A real grain 1 mm across has about 3.5 million ions along each edge, and about $4.5 \\times 10^{19}$ ions in all.'
			},
			changes: [
				'− the predict picture',
				'+ a cube of ions you can grow',
				'+ ion count panel',
				'+ slider for the edge length'
			],
			metrics: growScene(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Ions along each edge', min: 2, max: 5, step: 1, value: 3 }]
			},
			scene: growScene(3).scene,
			live: (v) => growScene(Number(v.n))
		},
		{
			short: 'Why a cube?',
			chapter: 'derive',
			title: 'Right angles in, cube out',
			body: [
				'Each ion sits face to face with its 6 neighbours: left and right, up and down, front and back. So the rows of ions meet at <b>right angles</b>, like the edges of a box.',
				'As salt water dries, new ions join on every face, in the same pattern. The crystal can only grow as a box with flat faces and square corners. That is why every grain is a <b>cube</b>, a picture of the lattice inside it.'
			],
			callout: {
				kind: 'warn',
				text: 'There is no such thing as an NaCl molecule. The formula $\\ce{NaCl}$ only tells you the ratio: one $\\ce{Na+}$ for every $\\ce{Cl-}$ in the whole lattice. Each ion is bonded equally to all 6 of its neighbours.'
			},
			changes: ['− slider and count panel', '+ “why a cube” panel'],
			metrics: { nb: 6, ratio: '1 : 1', ions: 27 },
			scene: {
				entities: {
					...outline(C60),
					...ions(C60, 12, 18),
					why: panel(
						450,
						80,
						320,
						[
							'Opposite charges side by side',
							'Rows meet at right angles',
							'Layers add on every face',
							'Flat faces, square corners'
						],
						{ size: 18, highlight: 3 }
					),
					...legend()
				}
			}
		},
		{
			short: 'Why it shatters',
			chapter: 'insight',
			title: 'Push one layer and the crystal splits',
			body: [
				'Hit a salt crystal with a hammer and it doesn’t bend or dent like a metal. It <b>shatters</b>. Switch to see why.',
				'A small push slides one layer along by one ion. Now <b>like charges face each other</b>, $\\ce{Na+}$ over $\\ce{Na+}$ and $\\ce{Cl-}$ over $\\ce{Cl-}$. They push apart, and the crystal splits cleanly along that layer. Ionic crystals are <b>brittle</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Salt crystals split along flat faces, so even the broken pieces are little boxes.'
			},
			changes: ['− the cube', '+ four rows of ions', '+ switch: as it grows, pushed sideways'],
			metrics: { nb: 6, ratio: '1 : 1', ions: '24 in the picture' },
			interact: {
				kind: 'toggle',
				key: 'push',
				value: 'grown',
				options: [
					{ value: 'grown', label: 'As it grows' },
					{ value: 'pushed', label: 'Pushed sideways' }
				]
			},
			scene: { entities: shatterScene(false) },
			live: (v) => ({ scene: { entities: shatterScene(String(v.push) === 'pushed') } })
		},
		{
			short: 'Hot and wet',
			chapter: 'insight',
			title: 'High melting point, and ions that move',
			body: [
				'To melt salt you must shake the ions loose from millions of strong attractions pulling in every direction. That takes a lot of energy, so salt melts only at <b>801 °C</b>. Sugar, made of separate molecules, melts at about 186 °C.',
				'In solid salt the ions are locked in place, so it can’t carry electricity. Melt it or dissolve it in water and the ions are <b>free to move</b>, carrying charge through the liquid. Sugar water has no ions, so it doesn’t conduct.'
			],
			callout: {
				kind: 'concept',
				text: 'Electricity in a wire is moving electrons. In salt water it is moving ions: $\\ce{Na+}$ one way, $\\ce{Cl-}$ the other.'
			},
			changes: [
				'− the rows of ions',
				'+ table: salt against sugar',
				'+ beaker of salt water with free ions'
			],
			metrics: { nb: '6 (solid)', ratio: '1 : 1', ions: 'free in water' },
			scene: {
				entities: {
					compare: table(
						30,
						90,
						[
							['', 'Salt (ionic)', 'Sugar (molecules)'],
							['Melting point', '801 °C', 'about 186 °C'],
							['Conducts as a solid?', 'no', 'no'],
							['Conducts in water?', 'yes', 'no']
						],
						{ colW: [180, 130, 170], rowH: 50, size: 16 }
					),
					beaker: glass('beaker', 670, 380, { w: 160, h: 180, fill: 0.7, liquid: 'blue' }),
					w0: counter(615, 290, { r: 10, tone: 'accent' }),
					w1: counter(650, 335, { r: 16, tone: 'teal' }),
					w2: counter(690, 285, { r: 16, tone: 'teal' }),
					w3: counter(725, 340, { r: 10, tone: 'accent' }),
					w4: counter(612, 350, { r: 16, tone: 'teal' }),
					w5: counter(690, 360, { r: 10, tone: 'accent' }),
					w6: counter(730, 295, { r: 16, tone: 'teal' }),
					w7: counter(652, 282, { r: 10, tone: 'accent' }),
					wL: text(670, 150, 'salt water: ions', { size: 16 }),
					wL2: text(670, 175, 'free to move', { size: 16 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Ionic compounds form a <b>giant ionic lattice</b>: a regular, repeating 3D pattern of ions.</li><li>In salt each ion touches <b>6</b> ions of the opposite charge, at right angles.</li><li>So salt crystals grow as cubes, and $\\ce{NaCl}$ means the ratio 1 : 1, not a molecule.</li><li>Many strong attractions in every direction: high melting point (801 °C).</li><li>Brittle: a push lines up like charges. Conducts only when melted or dissolved.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: two non-metals can’t give and take. They share electrons instead.'
			},
			changes: ['− table and beaker', '+ the lattice', '+ its properties'],
			metrics: { nb: 6, ratio: '1 : 1', ions: 27 },
			scene: {
				entities: {
					...outline(C60),
					...ions(C60, 12, 18),
					p1: text(590, 110, 'giant ionic lattice', { size: 18 }),
					p2: text(590, 155, '6 neighbours each', { size: 18 }),
					p3: text(590, 200, 'ratio 1 : 1', { size: 18 }),
					p4: text(590, 245, 'cube-shaped crystals', { size: 18 }),
					p5: text(590, 290, 'melts at 801 °C', { size: 18 }),
					p6: text(590, 335, 'brittle', { size: 18 }),
					...legend()
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why does a salt crystal shatter when you hit it with a hammer?',
			choices: [
				{ text: 'The ions are soft and squash' },
				{ text: 'A layer slides, so like charges face each other and push apart', correct: true },
				{ text: 'The hammer breaks the ions in half' },
				{ text: 'The electrons fall out of the crystal' }
			],
			explain:
				'One small shift lines up $\\ce{Na+}$ with $\\ce{Na+}$ and $\\ce{Cl-}$ with $\\ce{Cl-}$. Like charges repel, so the crystal splits along that layer.'
		},
		{
			kind: 'choice',
			question: 'Solid salt does not conduct electricity, but salt water does. Why?',
			choices: [
				{ text: 'Water makes the salt melt' },
				{ text: 'Dissolving sets free electrons from the salt' },
				{ text: 'In the solution, the ions are free to move', correct: true },
				{ text: 'Pure water conducts on its own' }
			],
			explain:
				'In the solid lattice the ions are locked in place. Dissolved, they can move and carry charge through the liquid.'
		}
	]
};

export default lesson;
