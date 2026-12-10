import type { Entity } from '@dfs/engine';
import {
	angle,
	arc,
	axes,
	circle,
	grid,
	panel,
	point,
	polygon,
	segment,
	sx,
	sy,
	table,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-sequences-vectors-matrices/10-complex-multiplication.md
 * Argand plane: real −3…4, imaginary −2…5 at 50 px per unit, origin moved
 * to (300, 320) so the right-hand column holds panels. The vertical axis is
 * labelled i, 2i, … by hand. The unit circle of step 3 uses its own larger
 * frame (125 px per unit) so the four labelled dots are readable; its arrow
 * turns with the placement prop `turn` about 0. The "rotation animation"
 * of step 2 is shown as faint before-arrows plus the turned arrows.
 */

type Entities = Record<string, Entity>;

const A: Frame = { x: 150, y: 70, w: 350, h: 350, xmin: -3, xmax: 4, ymin: -2, ymax: 5 };
const OX = sx(A, 0);
const OY = sy(A, 0);
const U: Frame = { x: 60, y: 45, w: 375, h: 375, xmin: -1.5, xmax: 1.5, ymin: -1.5, ymax: 1.5 };

const minus = (s: string) => s.replace(/-/g, '−');
const deg = (r: number) => (r * 180) / Math.PI;
const round = (v: number, d = 2) => {
	const r = Math.round(v * 10 ** d) / 10 ** d;
	return r === 0 ? 0 : r;
};

/** "a + bi" with true minus signs. */
function fmt(a: number, b: number): string {
	const im = (n: number) => (n === 1 ? 'i' : n === -1 ? '−i' : `${minus(String(n))}i`);
	if (b === 0) return minus(String(a));
	if (a === 0) return im(b);
	const ab = Math.abs(b);
	return `${minus(String(a))} ${b > 0 ? '+' : '−'} ${ab === 1 ? 'i' : `${ab}i`}`;
}

/** Argand axes; `skip` leaves out imaginary tick labels hidden under a drawn arrow. */
function argand(F: Frame = A, xstep = 1, skip: number[] = []): Entities {
	const out: Entities = {
		ax: axes(F, { xstep, ystep: 100, xlabel: 'real', ylabel: 'imaginary' })
	};
	for (let v = Math.ceil(F.ymin); v <= F.ymax; v++) {
		if (v === 0 || skip.includes(v)) continue;
		out[`gy${v}`] = {
			...segment(F.x, sy(F, v), F.x + F.w, sy(F, v), { tone: 'muted', width: 0.8 }),
			alpha: 0.45
		};
		out[`iy${v}`] = text(sx(F, 0) - 14, sy(F, v), fmt(0, v), {
			size: 14,
			anchor: 'end',
			bold: false
		});
	}
	return out;
}

const R1 = Math.hypot(3, 1) * 50;
const A1 = deg(Math.atan2(1, 3));

/** Step 4/5: 2 × 2 area model for (2 + i)(1 + i). */
function areaGrid(i2: string, crossTone: 'blue' | 'unknown'): Entities {
	return {
		ag: grid(110, 130, 2, 2, {
			cell: 100,
			regions: [
				{ r0: 0, c0: 0, r1: 1, c1: 1, tone: 'given', label: '$2$' },
				{ r0: 0, c0: 1, r1: 1, c1: 2, tone: crossTone, label: '$i$' },
				{ r0: 1, c0: 0, r1: 2, c1: 1, tone: crossTone, label: '$2i$' },
				{ r0: 1, c0: 1, r1: 2, c1: 2, tone: 'result', label: i2 }
			]
		}),
		h2: text(160, 108, '$2$', { size: 22 }),
		hi: text(260, 108, '$i$', { size: 22 }),
		r1: text(88, 180, '$1$', { size: 22 }),
		ri: text(88, 280, '$i$', { size: 22 })
	};
}

const THREE = (): Entities => ({
	v21: vector(A, [0, 0], [2, 1], {
		tone: 'given',
		components: true,
		label: '$\\sqrt5$',
		labelSide: 'right',
		labelAt: 0.8
	}),
	v11: vector(A, [0, 0], [1, 1], {
		tone: 'blue',
		components: true,
		label: '$\\sqrt2$',
		labelAt: 0.4
	}),
	v13: vector(A, [0, 0], [1, 3], { tone: 'result', components: true, label: '$\\sqrt{10}$' })
});

/** Step 9: (1 + i) turned by t degrees with length kept. */
function turnLive(t: number) {
	const c = Math.cos((t * Math.PI) / 180);
	const s = Math.sin((t * Math.PI) / 180);
	const x = c - s;
	const y = c + s;
	return {
		scene: {
			entities: {
				...argand(),
				sq: vector(A, [0, 0], [0, 2], {
					tone: 'accent',
					dashed: true,
					label: '$2i$',
					labelSide: 'right',
					labelAt: 0.95
				}),
				z1: vector(A, [0, 0], [1, 1], { tone: 'given', ghost: true }),
				turn: angle(OX, OY, 45, 45 + t, {
					r: 46,
					tone: 'result',
					label: t > 0 ? `${t}°` : undefined
				}),
				zt: vector(A, [0, 0], [x, y], { tone: 'result', width: 4 }),
				work: panel(
					520,
					60,
					260,
					[
						'length: $\\sqrt2 \\times \\sqrt2 = 2$',
						'angle: $45° + 45° = 90°$',
						'so $(1 + i)^2 = 2i$',
						'check: $1 + 2i + i^2 = 2i$ ✓'
					],
					{ size: 16, highlight: 2 }
				),
				read1: text(650, 290, `turn $1 + i$ by ${t}°:`, { size: 17, bold: false }),
				read2: text(650, 325, `lands at ${fmt(round(x), round(y))}`, { size: 17, tone: 'result' }),
				read3: text(650, 360, 'length still $\\sqrt2$', { size: 17, bold: false })
			}
		}
	};
}

const powersScene = (turn: number, revealed: boolean): Entities => ({
	...argand(U, 1, [1, -1]),
	uc: circle(sx(U, 0), sy(U, 0), sx(U, 1) - sx(U, 0), { tone: 'ink' }),
	d0: point(U, 1, 0, {
		tone: 'given',
		r: 9,
		label: revealed ? '$i^0 = i^4$' : '$i^0$',
		labelPos: 'ne'
	}),
	d1: point(U, 0, 1, { tone: 'given', r: 9, label: '$i^1$', labelPos: 'ne' }),
	d2: point(U, -1, 0, { tone: 'given', r: 9, label: '$i^2$', labelPos: 'nw' }),
	d3: point(U, 0, -1, { tone: 'given', r: 9, label: '$i^3$', labelPos: 'se' }),
	arr: {
		...vector(U, [0, 0], [1, 0], { tone: 'result', width: 4 }),
		turn,
		origin: [sx(U, 0), sy(U, 0)]
	},
	cycle: text(640, 170, revealed ? '$1, i, -1, -i, 1, i, \\dots$' : '$1, i, -1, -i, ?$', {
		size: 24,
		tone: revealed ? 'result' : 'unknown'
	}),
	each: text(640, 230, 'each step: × i = a quarter turn', { size: 16, bold: false })
});

const lesson: LessonInput = {
	id: 'complex-multiplication',
	title: 'Multiplying by $i$ is a 90° turn',
	summary: 'Multiplying complex numbers turns and stretches the plane; see why the angles add.',
	minutes: 10,
	level: 'advanced',
	version: 1,
	requires: ['complex-numbers', 'the-unit-circle', 'expanding-brackets'],
	metrics: [
		{ key: 'z', label: 'Result' },
		{ key: 'length', label: 'Modulus' },
		{ key: 'angle', label: 'Argument' }
	],
	goals: [
		{ text: 'Show that multiplying by $i$ turns any point 90° anticlockwise', step: 2 },
		{ text: 'Multiply two complex numbers by expanding brackets', step: 4 },
		{ text: 'Find the modulus and argument of a complex number', step: 6 },
		{ text: 'Prove that multiplying multiplies lengths and adds angles', step: 8 }
	],
	steps: [
		{
			short: 'A quarter turn',
			chapter: 'problem',
			title: 'Turn a point a quarter turn',
			body: [
				'Here is the point $3 + i$. Turn it a <b>quarter turn anticlockwise</b> about 0, like the hand of a clock going backwards.',
				'Where does it land? And can one multiplication do the turning for you?'
			],
			changes: ['+ Argand axes', '+ point 3 + i', '+ dashed quarter-turn arc to "?"'],
			metrics: { z: '?', length: '?', angle: '?' },
			scene: {
				entities: {
					...argand(),
					op: segment(OX, OY, sx(A, 3), sy(A, 1), { tone: 'given', width: 3 }),
					P: point(A, 3, 1, { tone: 'given', r: 9, label: '3 + i', labelPos: 'ne' }),
					sweep: arc(OX, OY, R1, A1, A1 + 90, { tone: 'unknown', dashed: true, arrow: true }),
					Q: point(A, -1, 3, { tone: 'unknown', r: 9, hollow: true, label: '?', labelPos: 'nw' })
				}
			}
		},
		{
			short: 'Multiply by i',
			chapter: 'derive',
			title: 'Each piece turns, so the whole arrow turns',
			body: [
				'Multiply by $i$: $i \\times 3 = 3i$, and $i \\times i = i^2 = -1$. So $i(3 + i) = -1 + 3i$.',
				'Look at the picture. The 3-along part turned into 3-up. The 1-up part turned into 1-left. Every piece turned 90°, so <b>the whole arrow turned 90°</b>. In general, $x + yi$ lands at $-y + xi$.'
			],
			changes: [
				'+ red and blue component arrows',
				'+ rotation animation',
				'+ result dot',
				'+ panel'
			],
			metrics: { z: '−1 + 3i', length: '?', angle: '?' },
			scene: {
				entities: {
					...argand(A, 1, [3]),
					sweep: {
						...arc(OX, OY, R1, A1, A1 + 90, { tone: 'muted', dashed: true, arrow: true }),
						alpha: 0.6
					},
					ra: vector(A, [0, 0], [3, 0], { tone: 'error', ghost: true }),
					rb: vector(A, [3, 0], [3, 1], { tone: 'blue', ghost: true }),
					P: point(A, 3, 1, { tone: 'given', r: 8, label: '3 + i', labelPos: 'ne' }),
					ta: vector(A, [0, 0], [0, 3], {
						tone: 'error',
						width: 4,
						label: '$3i$',
						labelSide: 'right'
					}),
					tb: vector(A, [0, 3], [-1, 3], {
						tone: 'blue',
						width: 4,
						label: '$-1$',
						labelSide: 'right',
						labelAt: 0.3
					}),
					Q: point(A, -1, 3, { tone: 'result', r: 9, label: '−1 + 3i', labelPos: 'nw' }),
					work: panel(520, 80, 260, ['$i(3 + i) = 3i + i^2$', '$= 3i - 1 = -1 + 3i$'], {
						highlight: 1
					})
				}
			}
		},
		{
			short: 'Powers of i',
			chapter: 'predict',
			title: 'Keep turning',
			body: [
				'Start at 1 and keep multiplying by $i$: $i$, $i^2 = -1$, $i^3 = -i$. Each time, a quarter turn.',
				'What is $i^4$?'
			],
			changes: ['− point 3 + i and panel', '+ unit circle with 4 dots'],
			metrics: { z: '−i', length: 1, angle: '270°' },
			predict: {
				question: 'What is $i^4$?',
				choices: [
					{ text: '1', correct: true },
					{
						text: '−1',
						hint: 'That is two quarter turns. Four quarter turns go all the way round.'
					},
					{
						text: '$4i$',
						hint: '$i^4$ means $i \\times i \\times i \\times i$, not $4 \\times i$.'
					},
					{ text: '$-i$', hint: 'That is $i^3$. Turn once more.' }
				]
			},
			scene: { entities: powersScene(270, false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: powersScene(360, true) },
							metrics: { z: '1', length: 1, angle: '0° (360°)' }
						}
					: {}
		},
		{
			short: 'Two numbers',
			chapter: 'technique',
			title: 'Expand like brackets',
			body: [
				'To multiply $(2 + i)(1 + i)$, multiply every part of one by every part of the other, the same as expanding brackets. There are <b>four products</b>: $2$, $2i$, $i$, $i^2$.',
				'Replace $i^2$ with −1 and collect: $2 - 1 = 1$ and $2i + i = 3i$. So $(2 + i)(1 + i) = 1 + 3i$.'
			],
			changes: ['− unit circle', '+ 2 × 2 area grid', '+ panel'],
			metrics: { z: '1 + 3i', length: '?', angle: '?' },
			scene: {
				entities: {
					...areaGrid('$i^2 = -1$', 'blue'),
					work: panel(
						380,
						140,
						380,
						['$(2 + i)(1 + i)$', '$= 2 + 2i + i + i^2$', '$= 2 + 3i - 1 = 1 + 3i$'],
						{ size: 20, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'A common trap',
			chapter: 'insight',
			title: 'Do not skip the cross terms',
			body: [
				'A common mistake is to multiply only "real with real" and "$i$ with $i$". That misses the two cross terms, $2i$ and $i$, which here make up the whole imaginary part. Another is to treat $i^2$ as +1, which gives $3 + 3i$.'
			],
			callout: {
				kind: 'warn',
				text: '$(a + bi)(c + di)$ has four products: $ac$, $adi$, $bci$ and $bdi^2$. Then use $i^2 = -1$: the answer is $(ac - bd) + (ad + bc)i$.'
			},
			changes: ['+ wrong/right panel', '~ cross cells pulse'],
			metrics: { z: '1 + 3i', length: '?', angle: '?' },
			scene: {
				entities: {
					...areaGrid('$i^2 = -1$', 'unknown'),
					cross: text(210, 375, 'cross terms: $i$ and $2i$', { size: 18, tone: 'unknown' }),
					work: panel(
						340,
						130,
						440,
						[
							'✗ $(2 + i)(1 + i) = 2 + i^2 = 1$',
							'✗ $2 + 2i + i + i^2 = 3 + 3i$, using $i^2 = +1$',
							'✓ four products: $2 + 2i + i - 1 = 1 + 3i$'
						],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Length and angle',
			chapter: 'explore',
			title: 'Modulus and argument',
			body: [
				'Every complex number is an arrow with a length and a direction. The length is the <b>modulus</b>, $|a + bi| = \\sqrt{a^2 + b^2}$ (Pythagoras). The angle from the positive real axis, anticlockwise, is the <b>argument</b>.',
				'$2 + i$: length $\\sqrt5$, angle about 26.6°. $1 + i$: length $\\sqrt2$, angle 45°. Their product $1 + 3i$: length $\\sqrt{10}$, angle about 71.6°.'
			],
			changes: ['− grid', '+ three arrows with right triangles, lengths and angles'],
			metrics: { z: '1 + 3i', length: '√10', angle: '≈ 71.6°' },
			scene: {
				entities: {
					...argand(),
					g21: angle(OX, OY, 0, 26.57, { r: 70, tone: 'given' }),
					g11: angle(OX, OY, 0, 45, { r: 50, tone: 'blue' }),
					g13: angle(OX, OY, 0, 71.57, { r: 32, tone: 'result' }),
					...THREE(),
					info: panel(
						520,
						90,
						260,
						[
							'$2 + i$: $\\sqrt5$, ≈ 26.6°',
							'$1 + i$: $\\sqrt2$, 45°',
							'$1 + 3i$: $\\sqrt{10}$, ≈ 71.6°'
						],
						{ title: 'length, angle', size: 17 }
					)
				}
			}
		},
		{
			short: 'The pattern',
			chapter: 'insight',
			title: 'Lengths multiply, angles add',
			body: [
				'Compare the numbers. $\\sqrt5 \\times \\sqrt2 = \\sqrt{10}$: the lengths <b>multiplied</b>. $26.6° + 45° = 71.6°$: the angles <b>added</b>.',
				'The same thing happened with $i$: its length is 1 (no stretch) and its angle is 90°, so it turns by 90°.'
			],
			changes: ['+ comparison table', '+ stacked angle arcs'],
			metrics: { z: '1 + 3i', length: '√10', angle: '≈ 71.6°' },
			scene: {
				entities: {
					...argand(),
					g13: angle(OX, OY, 0, 71.57, { r: 95, tone: 'result' }),
					g21: angle(OX, OY, 0, 26.57, { r: 62, tone: 'given' }),
					g11: angle(OX, OY, 26.57, 71.57, { r: 62, tone: 'blue' }),
					...THREE(),
					tab: table(
						515,
						70,
						[
							['', 'length', 'angle'],
							['$2 + i$', '$\\sqrt5$', '26.6°'],
							['$1 + i$', '$\\sqrt2$', '45°'],
							['$1 + 3i$', '$\\sqrt{10}$', '71.6°']
						],
						{ colW: [95, 80, 80], rowH: 42, header: true, highlightRow: 3, size: 17 }
					),
					m: text(648, 290, '$\\sqrt5 \\times \\sqrt2 = \\sqrt{10}$', { size: 20, tone: 'result' }),
					s: text(648, 340, '$26.6° + 45° = 71.6°$', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Why it works',
			chapter: 'prove',
			title: 'A copy of the triangle, scaled and turned',
			body: [
				'Write $z = 1 + 1i$. Then $w \\times z = 1 \\times w + 1 \\times (iw)$: go 1 copy of $w$, then 1 copy of $w$ <b>turned 90°</b>.',
				"That makes a right triangle with the same shape as $z$'s triangle (legs 1 and 1), but every side is $|w|$ times longer, and it starts in $w$'s direction. Similar triangles! So the result is $|w| \\times |z|$ long, at $w$'s angle plus $z$'s angle. The same argument works for any $z = a + bi$."
			],
			callout: {
				kind: 'insight',
				text: "Multiplying by $z$ = stretch by $|z|$ and turn by $z$'s angle."
			},
			changes: ['− table', '+ inset triangle for z', '+ red w and blue iw arrows', '+ panel'],
			metrics: { z: '1 + 3i', length: '√10', angle: '≈ 71.6°' },
			scene: {
				entities: {
					...argand(),
					tri: polygon([0, 0, 2, 1, 1, 3], { frame: A, tone: 'accent', fill: 0.18, width: 0 }),
					rt: polygon(
						(() => {
							const s = 0.28 / Math.sqrt(5);
							const p1 = [2 - 2 * s, 1 - s];
							const p3 = [2 - s, 1 + 2 * s];
							return [p1[0]!, p1[1]!, p1[0]! - s, p1[1]! + 2 * s, p3[0]!, p3[1]!];
						})(),
						{ frame: A, open: true, tone: 'ink', width: 2 }
					),
					w: vector(A, [0, 0], [2, 1], {
						tone: 'error',
						width: 4,
						label: '$w$',
						labelSide: 'right'
					}),
					iw: vector(A, [2, 1], [1, 3], {
						tone: 'blue',
						width: 4,
						label: '$iw$',
						labelSide: 'right'
					}),
					wz: vector(A, [0, 0], [1, 3], { tone: 'result', width: 4, label: '$wz$' }),
					inset: polygon([560, 160, 640, 160, 640, 80], {
						tone: 'accent',
						fill: 0.18,
						sideLabels: ['1', '1', '']
					}),
					insetRt: polygon([626, 160, 626, 146, 640, 146], { open: true, tone: 'ink', width: 2 }),
					insetT: text(600, 55, '$z = 1 + i$', { size: 18 }),
					work: panel(
						515,
						200,
						265,
						['$wz = w(1 + 1i) = 1 \\cdot w + 1 \\cdot (iw)$', '$= (2 + i) + (-1 + 2i) = 1 + 3i$'],
						{ size: 14, highlight: 1 }
					),
					note1: text(648, 320, "same shape as $z$'s triangle,", { size: 15, bold: false }),
					note2: text(648, 348, '$\\sqrt5$ times bigger,', { size: 15, bold: false }),
					note3: text(648, 376, "turned by $w$'s angle", { size: 15, bold: false })
				}
			}
		},
		{
			short: '(1 + i)² = 2i',
			chapter: 'technique',
			title: '$(1 + i)^2 = 2i$',
			body: [
				'Using the rule: $(1 + i)^2$ has length $\\sqrt2 \\times \\sqrt2 = 2$ and angle $45° + 45° = 90°$. A length of 2 pointing straight up is <b>$2i$</b>.',
				'Expanding agrees: $1 + 2i + i^2 = 1 + 2i - 1 = 2i$.'
			],
			changes: ['− inset and triangle', '+ two-step turn-and-stretch animation', '~ panel'],
			metrics: { z: '2i', length: 2, angle: '90°' },
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Turn (length 1)', min: 0, max: 180, step: 5, value: 45 }]
			},
			scene: { entities: {} },
			live: (v) => turnLive(Number(v.t))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Multiplying by $i$ turns every point 90° anticlockwise: $x + yi \\to -y + xi$.</li><li>Powers of $i$ cycle: $i, -1, -i, 1, \\dots$</li><li>$(a + bi)(c + di)$: four products, then $i^2 = -1$.</li><li>Modulus $|a + bi| = \\sqrt{a^2 + b^2}$; argument = angle from the positive real axis.</li><li>When you multiply, <b>lengths multiply and angles add</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: arrows that are not numbers but movements, like "3 km east then 4 km north". These are vectors.'
			},
			changes: ['− slider', '+ summary'],
			metrics: { z: '1 + 3i', length: '√10', angle: '≈ 71.6°' },
			scene: {
				entities: {
					...argand(),
					q: angle(OX, OY, A1, A1 + 90, { r: 45, tone: 'accent', label: '90°' }),
					p: vector(A, [0, 0], [3, 1], { tone: 'given', width: 4 }),
					P: point(A, 3, 1, { tone: 'given', r: 8, label: '3 + i', labelPos: 'ne' }),
					iq: vector(A, [0, 0], [-1, 3], { tone: 'result', width: 4 }),
					Q: point(A, -1, 3, { tone: 'result', r: 8, label: '−1 + 3i', labelPos: 'nw' }),
					sum: panel(
						520,
						100,
						260,
						[
							'$\\times\\, i$: a quarter turn',
							'$\\sqrt5 \\times \\sqrt2 = \\sqrt{10}$',
							'$26.6° + 45° = 71.6°$',
							'lengths multiply, angles add'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Work out $(2 + i)(3 - i)$. What is its real part?',
			answer: 7,
			explain: 'Four products: $6 - 2i + 3i - i^2 = 6 + i + 1 = 7 + i$, since $i^2 = -1$.'
		},
		{
			kind: 'choice',
			question:
				'$z$ has modulus 2 and argument 30°; $w$ has modulus 3 and argument 60°. Then $zw$ has…',
			choices: [
				{ text: 'modulus 5, argument 90°' },
				{ text: 'modulus 6, argument 90°', correct: true },
				{ text: 'modulus 6, argument 30°' }
			],
			explain:
				'When you multiply, lengths multiply ($2 \\times 3 = 6$) and angles add ($30° + 60° = 90°$).'
		}
	]
};

export default lesson;
