import type { Entity, Tone } from '@dfs/engine';
import { angle, card, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: Pythagoras' theorem is about the areas of squares, and only for
 * right triangles. The id gets "-simplified" because the course already has
 * a lesson called pythagoras-theorem.
 *
 * The picture proof (steps 3–4) puts four copies of the 3-4-5 triangle
 * (ids t1–t4) in a 7 × 7 frame. Each triangle keeps its corners in the
 * order right angle, end of the 3-leg, end of the 4-leg, so the toggle
 * slides each one rigidly from the "tilted square" layout to the
 * "two squares" layout. The rope's 12 knots and the TV are built from
 * generic shapes (dot counters, rects, segments).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

/** A red "common idea" tag: what many people believe, not a fact. */
const tag = (x: number, y: number, w = 160) =>
	card(x, y, 'common idea', { tone: 'error', w, h: 34, size: 16 });

const flat = (pts: Pt[]) => pts.flat();

/**
 * Side labels for a triangle [p0, p1, p2] (side i joins point i to i + 1),
 * set just off each side, on the side away from the third corner, and
 * anchored so the text grows away from the line instead of across it.
 */
function sideTexts(
	key: string,
	pts: Pt[],
	labels: string[],
	o: { size?: number; tone?: Tone; gap?: number; gaps?: number[] } = {}
): Entities {
	const out: Entities = {};
	labels.forEach((s, i) => {
		if (!s) return;
		const gap = o.gaps?.[i] ?? o.gap ?? 10;
		const p = pts[i]!;
		const q = pts[(i + 1) % 3]!;
		const r = pts[(i + 2) % 3]!;
		const mx = (p[0] + q[0]) / 2;
		const my = (p[1] + q[1]) / 2;
		const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
		let nx = -(q[1] - p[1]) / len;
		let ny = (q[0] - p[0]) / len;
		if ((r[0] - mx) * nx + (r[1] - my) * ny > 0) {
			nx = -nx;
			ny = -ny;
		}
		const anchor = nx > 0.4 ? 'start' : nx < -0.4 ? 'end' : 'middle';
		out[`${key}${i}`] = text(mx + nx * gap, my + ny * (gap + 6), s, {
			size: o.size ?? 16,
			anchor,
			...(o.tone ? { tone: o.tone } : {})
		});
	});
	return out;
}

// ── Step 2 (and recap): squares on the sides of the 3-4-5 triangle ──
const U2 = 30;
const C2: Pt = [200, 262];
const A2: Pt = [C2[0], C2[1] - 3 * U2];
const B2: Pt = [C2[0] + 4 * U2, C2[1]];
const OUT: Pt = [3 * U2, -4 * U2]; // outward side of the hypotenuse

function squaresScene(): Entities {
	return {
		sqA: rect(C2[0] - 3 * U2, A2[1], 3 * U2, 3 * U2, { tone: 'blue', fill: 0.3, width: 2 }),
		sqB: rect(C2[0], C2[1], 4 * U2, 4 * U2, { tone: 'teal', fill: 0.3, width: 2 }),
		sqC: polygon(
			flat([A2, B2, [B2[0] + OUT[0], B2[1] + OUT[1]], [A2[0] + OUT[0], A2[1] + OUT[1]]]),
			{ tone: 'result', fill: 0.3, width: 2 }
		),
		tri: polygon(flat([A2, B2, C2]), { tone: 'accent', fill: 0.35, width: 3 }),
		right: angle(C2[0], C2[1], 0, 90, { r: 14, tone: 'ink' }),
		laA: text(C2[0] - 1.5 * U2, A2[1] + 1.5 * U2, '9', { size: 22 }),
		laB: text(C2[0] + 2 * U2, C2[1] + 2 * U2, '16', { size: 22 }),
		laC: text(305, 157, '25', { size: 22 }),
		sA: text(C2[0] - 1.5 * U2, A2[1] - 20, 'side 3', { size: 16, tone: 'muted' }),
		sB: text(C2[0] + 2 * U2, C2[1] + 4 * U2 + 22, 'side 4', { size: 16, tone: 'muted' })
	};
}

// ── Steps 3–4: four triangles in a 7 × 7 frame (a = 3, b = 4) ──
const U = 40;
const X = 60;
const Y = 90;
const S = 7 * U;
const P = (i: number, j: number): Pt => [X + i * U, Y + j * U];

/** Triangles as [right angle, end of 3-leg, end of 4-leg]. */
const TILTED: Pt[][] = [
	[P(0, 0), P(3, 0), P(0, 4)],
	[P(7, 0), P(7, 3), P(3, 0)],
	[P(7, 7), P(4, 7), P(7, 3)],
	[P(0, 7), P(0, 4), P(4, 7)]
];
const SPLIT: Pt[][] = [
	[P(3, 3), P(3, 0), P(7, 3)],
	[P(7, 0), P(7, 3), P(3, 0)],
	[P(3, 3), P(0, 3), P(3, 7)],
	[P(0, 7), P(3, 7), P(0, 3)]
];

function proofScene(split: boolean): Entities {
	const tris = split ? SPLIT : TILTED;
	const out: Entities = {};
	if (split) {
		out.holeA = rect(X, Y, 3 * U, 3 * U, { tone: 'blue', fill: 0.3, width: 0, label: 'a²' });
		out.holeB = rect(X + 3 * U, Y + 3 * U, 4 * U, 4 * U, {
			tone: 'teal',
			fill: 0.3,
			width: 0,
			label: 'b²'
		});
	} else {
		out.holeC = polygon(flat([P(3, 0), P(7, 3), P(4, 7), P(0, 4)]), {
			tone: 'result',
			fill: 0.3,
			width: 0,
			label: 'c²'
		});
	}
	tris.forEach((t, i) => {
		out[`t${i + 1}`] = polygon(flat(t), { tone: 'accent', fill: 0.45, width: 2 });
	});
	out.frame = rect(X, Y, S, S, { fill: 0, width: 3 });
	out.topA = text(X + 1.5 * U, Y - 22, 'a', { size: 20, tone: 'muted' });
	out.topB = text(X + 5 * U, Y - 22, 'b', { size: 20, tone: 'muted' });
	out.sideL = text(X + S / 2, Y + S + 26, 'big square: side a + b', { size: 16, tone: 'muted' });
	return out;
}

const proofPanel = (split: boolean) =>
	panel(
		410,
		120,
		360,
		split
			? [
					'same big square',
					'same four triangles',
					'space left: $a^2 + b^2$',
					'so $c^2 = a^2 + b^2$'
				]
			: [
					'big square, side $a + b$',
					'minus four equal triangles',
					'space left: tilted square $c^2$'
				],
		{ title: split ? 'Layout 2' : 'Layout 1', highlight: split ? 3 : 2, size: 18 }
	);

// ── Step 5: open or close the angle between sides 3 and 4 ──
const C5: Pt = [190, 360];
const U5 = 50;

function angleScene(deg: number): Entities {
	const r = (deg * Math.PI) / 180;
	const A: Pt = [C5[0] + 3 * U5 * Math.cos(r), C5[1] - 3 * U5 * Math.sin(r)];
	const B: Pt = [C5[0] + 4 * U5, C5[1]];
	const c2 = 25 - 24 * Math.cos(r);
	const c2r = Math.abs(c2 - 25) < 1e-9 ? 25 : c2;
	const k = 7; // scene units per square unit of area
	const verdict =
		deg === 90
			? 'c² = a² + b²: a right angle'
			: deg < 90
				? 'c² is less than a² + b²'
				: 'c² is more than a² + b²';
	return {
		tri: polygon(flat([A, B, C5]), { tone: 'accent', fill: 0.35, width: 3 }),
		...sideTexts('side', [A, B, C5], [`c ≈ ${Math.sqrt(c2r).toFixed(2)}`, 'b = 4', 'a = 3'], {
			gaps: [30, 16, 16]
		}),
		// a smaller arc for wide angles keeps the label off the long side
		right: angle(C5[0], C5[1], 0, deg, { r: deg > 120 ? 12 : 28, tone: 'ink', label: `${deg}°` }),
		sumL: text(450, 110, 'a² + b² = 9 + 16 = 25', { size: 18, anchor: 'start' }),
		barA: rect(450, 130, 9 * k, 34, { tone: 'blue', fill: 0.35, width: 2 }),
		barB: rect(450 + 9 * k, 130, 16 * k, 34, { tone: 'teal', fill: 0.35, width: 2 }),
		cL: text(450, 210, `c² ≈ ${c2r.toFixed(1)}`, { size: 18, anchor: 'start' }),
		barC: rect(450, 230, c2r * k, 34, { tone: 'result', fill: 0.35, width: 2 }),
		verdict: text(600, 320, verdict, {
			size: 20,
			tone: deg === 90 ? 'result' : 'error'
		})
	};
}

// ── Step 6: the 12-knot rope and a TV ──
const RU = 48;
const RC: Pt = [120, 370];
const RB: Pt = [RC[0] + 4 * RU, RC[1]];
const RA: Pt = [RC[0], RC[1] - 3 * RU];

function knots(): Entities {
	const pts: Pt[] = [];
	for (let k = 0; k < 4; k++) pts.push([RC[0] + k * RU, RC[1]]);
	for (let k = 0; k < 5; k++)
		pts.push([RB[0] + ((RA[0] - RB[0]) * k) / 5, RB[1] + ((RA[1] - RB[1]) * k) / 5]);
	for (let k = 0; k < 3; k++) pts.push([RA[0], RA[1] + k * RU]);
	const out: Entities = {};
	pts.forEach((p, i) => {
		out[`k${i}`] = counter(p[0], p[1], { r: 7, tone: 'ink' });
	});
	return out;
}

// ── Step 1: sides 3 and 4 with a 120° angle between them ──
const T1: Pt[] = [
	[150 - 1.5 * 45, 330 - 3 * 45 * Math.sin(Math.PI / 1.5)],
	[150 + 4 * 45, 330],
	[150, 330]
];
// ── Step 7: the same 120° triangle, and a right triangle ──
const BAD: Pt[] = [
	[110 - 60, 330 - 120 * Math.sin(Math.PI / 1.5)],
	[110 + 160, 330],
	[110, 330]
];
const GOOD: Pt[] = [
	[480, 210],
	[640, 330],
	[480, 330]
];

const lesson: CaseStudyInput['lesson'] = {
	id: 'pythagoras-theorem-simplified',
	title: "Pythagoras' theorem: it's about squares",
	summary:
		'Everyone remembers a² + b² = c². Fewer know it is a fact about the areas of three squares, and that it fails for every triangle without a right angle.',
	level: 'intermediate',
	minutes: 7,
	requires: [],
	version: 1,
	goals: [
		{ text: 'See a², b² and c² as the areas of squares on the sides', step: 2 },
		{ text: 'Follow a picture proof that needs no algebra', step: 4 },
		{ text: 'See that it holds only when the angle is exactly 90°', step: 5 },
		{ text: 'Use the 3-4-5 rule to make a right angle', step: 6 }
	],
	metrics: [],
	steps: [
		{
			short: 'The famous formula',
			chapter: 'problem',
			title: 'The rule everyone half-remembers',
			body: [
				'Ask anyone about maths at school and you may hear "$a^2 + b^2 = c^2$". Many people remember it as a formula to learn by heart and use on any triangle.',
				'Here is a triangle with sides 3 and 4. Plug them in and you get $9 + 16 = 25$, so the third side should be 5. <b>Is it?</b>'
			],
			changes: ['+ a triangle with sides 3 and 4', '+ the formula, tagged "common idea"'],
			scene: {
				entities: {
					tri: polygon(flat(T1), { tone: 'accent', fill: 0.35, width: 3 }),
					...sideTexts('side', T1, ['c = ?', 'b = 4', 'a = 3']),
					formula: text(560, 110, '$a^2 + b^2 = c^2$', { size: 40 }),
					myth: tag(560, 180),
					m1: text(560, 235, '"It works for every triangle."', { size: 18, bold: false }),
					m2: text(560, 270, '"Just learn it by heart."', { size: 18, bold: false }),
					guess: text(560, 340, '3² + 4² = 25, so c = 5?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Squares on the sides',
			chapter: 'insight',
			title: 'It is a fact about three squares',
			body: [
				'Draw a square on each side of a <b>right triangle</b>: one whose corner is exactly 90°. Then <b>the big square on the longest side has exactly the same area as the two smaller squares together.</b>',
				'With sides 3, 4 and 5 the squares hold 9, 16 and 25 unit squares, and $9 + 16 = 25$. That is all $a^2 + b^2 = c^2$ says: $a^2$ is a real square, not only a number.'
			],
			callout: {
				kind: 'insight',
				text: 'The longest side of a right triangle, opposite the right angle, is called the hypotenuse. It is always the c in the rule.'
			},
			changes: ['~ the triangle gets a right angle', '+ a square on each side', '+ panel'],
			scene: {
				entities: {
					...squaresScene(),
					head: text(615, 80, 'A right triangle: 3, 4, 5', { size: 18 }),
					work: panel(
						460,
						120,
						310,
						['$a^2 = 3^2 = 9$', '$b^2 = 4^2 = 16$', '$9 + 16 = 25 = 5^2$'],
						{ highlight: 2, size: 20 }
					)
				}
			}
		},
		{
			short: 'Four triangles',
			chapter: 'derive',
			title: 'Why it is true: a picture proof',
			body: [
				'Take four copies of the right triangle, with short sides $a$ and $b$ and long side $c$. Put them in the corners of a big square whose side is $a + b$.',
				'They leave a tilted square in the middle. Each of its sides is a long side $c$ of a triangle, so its area is $c^2$.'
			],
			changes: ['− squares on the sides', '+ big square with four triangles', '+ tilted square c²'],
			scene: { entities: { ...proofScene(false), work: proofPanel(false) } }
		},
		{
			short: 'Slide them around',
			chapter: 'derive',
			title: 'Move the triangles, keep the space',
			body: [
				'Switch the layout. The same four triangles slide into two rectangles, and the empty space becomes two squares: $a^2$ and $b^2$.',
				'The big square did not change and the triangles did not change, so <b>the empty space has the same area both times</b>. That is why $c^2 = a^2 + b^2$, for every right triangle, not only 3-4-5.'
			],
			callout: {
				kind: 'tip',
				text: 'Nothing here was measured. The argument works for any short sides a and b, so it is a proof, not a check.'
			},
			changes: [
				'+ layout switch',
				'~ triangles slide into two rectangles',
				'~ c² becomes a² and b²'
			],
			interact: {
				kind: 'toggle',
				key: 'layout',
				label: 'Layout',
				value: 'tilted',
				options: [
					{ value: 'tilted', label: 'Layout 1' },
					{ value: 'split', label: 'Layout 2' }
				]
			},
			scene: { entities: { ...proofScene(true), work: proofPanel(true) } },
			live: (vars) => {
				const split = String(vars.layout) === 'split';
				return { scene: { entities: { ...proofScene(split), work: proofPanel(split) } } };
			}
		},
		{
			short: 'Only at 90°',
			chapter: 'explore',
			title: 'Open and close the angle',
			body: [
				'Keep the sides 3 and 4, and change the angle between them. Only at exactly <b>90°</b> does $c^2$ equal $9 + 16 = 25$. A smaller angle gives less than 25, a bigger one more.',
				'It also works backwards (the converse): if $a^2 + b^2 = c^2$, the angle opposite $c$ must be 90°. So the rule is a <b>test for a right angle</b>.'
			],
			changes: ['− the proof', '+ angle slider', '+ bars comparing c² with a² + b²'],
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'deg',
						label: 'Angle between sides 3 and 4 (°)',
						min: 30,
						max: 150,
						step: 5,
						value: 120
					}
				]
			},
			scene: { entities: angleScene(120) },
			live: (vars) => ({ scene: { entities: angleScene(Number(vars.deg)) } })
		},
		{
			short: 'Rope and screens',
			chapter: 'explore',
			title: 'Where you meet it',
			body: [
				'Builders and gardeners mark a square corner with a loop of rope, string or tape split into <b>12 equal spaces</b>. Stretch it into a triangle with 3, 4 and 5 spaces: since $9 + 16 = 25$, the corner between the 3 and the 4 is a right angle.',
				'Screens are sold by their diagonal. A 55-inch 16 : 9 TV is about 47.9 inches wide and 27.0 tall: $47.9^2 + 27.0^2 \\approx 3023$, close to $55^2 = 3025$ (the gap is rounding).'
			],
			changes: ['− slider and bars', '+ rope with 12 knots', '+ a 55-inch TV'],
			scene: {
				entities: {
					rope: polygon(flat([RC, RB, RA]), { tone: 'accent', fill: 0, width: 3 }),
					...sideTexts('ropeS', [RC, RB, RA], ['4 spaces', '5 spaces', '3 spaces'], { gap: 16 }),
					...knots(),
					right: angle(RC[0], RC[1], 0, 90, { r: 20, tone: 'result' }),
					ropeL: text(215, 175, 'rope with 12 equal spaces', { size: 18 }),
					tv: rect(450, 170, 288, 162, { tone: 'blue', fill: 0.2, width: 6 }),
					diag: segment(456, 326, 732, 176, {
						tone: 'accent',
						width: 3,
						arrow: 'both',
						label: '55 in'
					}),
					tvW: text(594, 362, 'width ≈ 47.9 in', { size: 18 }),
					tvH: text(438, 251, '27.0 in', { size: 18, anchor: 'end' }),
					tvL: text(594, 135, '55-inch TV, 16 : 9', { size: 18 })
				}
			}
		},
		{
			short: 'What it is not',
			chapter: 'insight',
			title: 'What Pythagoras does NOT say',
			body: [
				'It does <b>not</b> work for every triangle. The triangle from the start has a 120° angle, and its third side is about 6.08, not 5. For triangles without a right angle you need a different rule (the cosine rule).',
				'And $c$ is not "whichever side is last". It is always the longest side, opposite the right angle. If the long side is 5 and one short side is 3, the other is $\\sqrt{25 - 9} = 4$, not $\\sqrt{25 + 9}$.'
			],
			callout: {
				kind: 'warn',
				text: 'Myth: "a² + b² = c² works for any triangle." It works only for right triangles, and c must be the side opposite the right angle.'
			},
			changes: [
				'− rope and TV',
				'+ the 120° triangle, crossed out',
				'+ a right triangle with c marked'
			],
			scene: {
				entities: {
					bad: polygon(flat(BAD), { tone: 'error', fill: 0.2, width: 3 }),
					...sideTexts('badS', BAD, ['c ≈ 6.08', '4', '3']),
					badA: angle(110, 330, 0, 120, { r: 24, tone: 'error', label: '120°' }),
					badC: card(180, 110, 'c = 5', { w: 120, h: 44, crossed: true, tone: 'error' }),
					badT: text(170, 390, 'no right angle: c² = 37, not 25', { size: 16, tone: 'error' }),
					good: polygon(flat(GOOD), { tone: 'result', fill: 0.2, width: 3 }),
					...sideTexts('goodS', GOOD, ['c = 5', 'b = 4', 'a = 3'], { gap: 14 }),
					goodA: angle(480, 330, 0, 90, { r: 18, tone: 'ink' }),
					hyp: segment(480, 210, 640, 330, { tone: 'result', width: 6 }),
					goodT: text(590, 390, 'c: the longest side, opposite 90°', { size: 16, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a right triangle, the square on the longest side has the same area as the other two squares together.</li><li>A picture proof: four triangles in a big square leave $c^2$ one way and $a^2 + b^2$ the other.</li><li>It holds only at exactly 90°, and it works backwards as a test for a right angle (3-4-5 rope).</li><li>c is always the side opposite the right angle.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: "Maths used: areas of squares and Pythagoras' theorem."
			},
			changes: ['− the two triangles', '+ the three squares again'],
			scene: {
				entities: {
					...squaresScene(),
					head: text(600, 180, '9 + 16 = 25', { size: 32, tone: 'result' }),
					sub: text(600, 230, 'areas, at a right angle', { size: 18, tone: 'muted' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A triangle has sides 5, 12 and 13 cm. Does it have a right angle?',
			choices: [
				{ text: 'No: the rule only tells you lengths, not angles' },
				{ text: 'Yes: 25 + 144 = 169, which is 13²', correct: true },
				{ text: "You can't tell without a protractor" }
			],
			explain:
				'The rule works backwards: if the two smaller squares add up to the biggest one, the angle opposite the longest side is 90°.'
		},
		{
			kind: 'choice',
			question:
				'Two sides of a triangle are 3 m and 4 m, with a 120° angle between them. How long is the third side?',
			choices: [
				{ text: 'Exactly 5 m, by Pythagoras' },
				{ text: 'Less than 5 m' },
				{ text: 'More than 5 m', correct: true }
			],
			explain:
				'Opening the angle past 90° pushes the ends apart, so c² is more than 25 (about 37, so c ≈ 6.1 m); Pythagoras only applies at exactly 90°.'
		},
		{
			kind: 'choice',
			question: 'In the picture behind Pythagoras, what does b² stand for?',
			choices: [
				{ text: 'The area of a square drawn on side b', correct: true },
				{ text: 'Side b counted twice' },
				{ text: 'The length of side b, doubled' },
				{ text: 'Nothing: it is only a symbol to memorise' }
			],
			explain:
				'b² is b × b, the area of a square with side b; the theorem compares three such areas.'
		}
	]
};

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['pythagoras-theorem', 'squares-cubes-and-roots', 'perimeter-and-area'],
	lesson
};

export default idea;
