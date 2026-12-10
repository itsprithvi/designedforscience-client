import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	formatNumber,
	line,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-coordinate-geometry/10-parabola-focus-directrix.md
 * Equal scale on both axes. Rays are arrow segments. Step 5's "trail of
 * dots" cannot remember where P has been (live() only sees the current
 * values), so the matching points are pre-placed and P itself turns green
 * when its two distances match.
 */

type Entities = Record<string, Entity>;
type P2 = [number, number];

/** The plane: x −6…6, y −4…9, 28 scene units per unit. */
const F: Frame = { x: 40, y: 50, w: 336, h: 364, xmin: -6, xmax: 6, ymin: -4, ymax: 9 };
const X = (v: number) => sx(F, v);
const Y = (v: number) => sy(F, v);
const fmt = formatNumber;
const pt = (p: P2) => `(${fmt(p[0])}, ${fmt(p[1])})`;
const d2 = (v: number) => (Math.round(v * 100) / 100).toFixed(2);

const plane = () => ({ ax: axes(F, { xlabel: '$x$', ylabel: '$y$' }) });

/** Focus (0, a), labelled up and to the left, clear of the axis numbers. */
const focus = (a = 1, label = 'focus F'): Entities => ({
	Ff: point(F, 0, a, { tone: 'given' }),
	Ft: text(X(0) - 30, Y(a) - 22, label, { size: 16, tone: 'given', anchor: 'end' })
});
/** Directrix y = −a, labelled just under the line. */
const directrix = (a = 1, label = 'directrix'): Entities => ({
	D: line(F, 0, -a, { tone: 'given' }),
	Dt: text(X(2.5), Y(-a) + 20, label, { size: 16, tone: 'given', anchor: 'start' })
});
const curve = (a = 1, tone: 'result' | 'muted' = 'result') =>
	plot(
		F,
		sample(F, (x) => (x * x) / (4 * a), 120),
		{ tone }
	);

/** P with its segment to F (a = 1) and straight down to the directrix. */
function distances(p: P2, labels = true): Entities {
	const pf = Math.hypot(p[0], p[1] - 1);
	const pd = p[1] + 1;
	return {
		toF: segment(X(p[0]), Y(p[1]), X(0), Y(1), {
			width: 3,
			tone: 'blue',
			label: labels ? d2(pf).replace(/\.00$/, '') : undefined
		}),
		toD: segment(X(p[0]) + 6, Y(p[1]), X(p[0]) + 6, Y(-1), {
			width: 3,
			tone: 'accent',
			label: labels ? d2(pd).replace(/\.00$/, '') : undefined
		}),
		...(p[1] > -1 ? { foot: angle(X(p[0]) + 6, Y(-1), 0, 90, { r: 22, tone: 'accent' }) } : {})
	};
}

/** Vertical rays coming down onto x² = 4y and bouncing to the focus (0, 1). */
function rays(xs: number[], top = 8.5): Entities {
	const out: Entities = {};
	xs.forEach((x, i) => {
		const y = (x * x) / 4;
		out[`in${i}`] = segment(X(x), Y(top), X(x), Y(y), { width: 2, tone: 'blue', arrow: 'end' });
		if (x !== 0)
			out[`out${i}`] = segment(X(x), Y(y), X(0), Y(1), { width: 2, tone: 'accent', arrow: 'end' });
	});
	return out;
}

const DOTS = [0, 0, 2, 1, -2, 1, 4, 4, -4, 4, 6, 9, -6, 9];

/**
 * Label corner for the dragged point: outward (west of the axis on the left), but
 * flipped when it would run off the stage or into the panel.
 */
function dragLabelPos(p: P2): 'ne' | 'nw' | 'se' {
	const w = pt(p).length * 9;
	// Flipped at the left edge: above or below, whichever clears the "focus F" label.
	if (p[0] < 0) return X(p[0]) - 12 - w >= 20 ? 'nw' : p[1] > 0.4 && p[1] < 1.9 ? 'se' : 'ne';
	return X(p[0]) + 12 + w > 420 ? 'nw' : 'ne';
}

const lesson: LessonInput = {
	id: 'parabola-focus-directrix',
	title: 'The parabola: focus and directrix',
	summary:
		'One point, one line, and the rule “equally far from both” draw a perfect parabola, the shape of every satellite dish.',
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['conic-sections', 'distance-formula', 'algebraic-identities'],
	metrics: [
		{ key: 'PF', label: 'To focus' },
		{ key: 'PD', label: 'To directrix' },
		{ key: 'eq', label: 'Equation' }
	],
	goals: [
		{ text: 'Define a parabola as all points equally far from a focus and a directrix', step: 5 },
		{ text: 'Derive $x^2 = 4ay$ from the distance formula', step: 7 },
		{
			text: 'Find the focus and directrix from an equation, and use the reflection property',
			step: 9
		}
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'What shape sends every signal to one spot?',
			body: [
				'A satellite dish catches signals coming straight down from far away. Every signal bounces off the dish and arrives at <b>one small receiver</b>.',
				'What curve does the dish need, and where exactly does the receiver go?'
			],
			changes: ['+ dish', '+ incoming and bounced rays', '+ receiver ?'],
			metrics: { PF: '?', PD: '?', eq: '?' },
			scene: {
				entities: {
					dish: plot(
						F,
						sample(F, (x) => (x * x) / 4, 120, -5, 5),
						{ tone: 'muted', width: 6 }
					),
					...rays([-4, -2, 0, 2, 4]),
					rx: point(F, 0, 1, { tone: 'unknown', label: 'receiver ?', labelPos: 'ne' }),
					q: text(600, 200, 'One curve, one receiver: where?', {
						size: 20,
						tone: 'unknown',
						w: 330
					})
				}
			}
		},
		{
			short: 'A point and a line',
			chapter: 'explore',
			title: 'Meet the focus and the directrix',
			body: [
				'Start with a point, called the <b>focus</b>, at F (0, 1). And a line, called the <b>directrix</b>, at y = −1.',
				'We are looking for points that are <b>exactly as far from F as from the line</b>. The easiest one is right between them: the origin (0, 0), which is 1 from F and 1 from the line.'
			],
			changes: ['− dish', '+ axes', '+ focus F', '+ directrix', '+ point (0, 0)'],
			metrics: { PF: 1, PD: 1, eq: '?' },
			scene: {
				entities: {
					...plane(),
					...directrix(1, 'directrix y = −1'),
					...focus(1, 'focus F (0, 1)'),
					P: point(F, 0, 0, { tone: 'result', r: 7, label: '(0, 0)', labelPos: 'se' }),
					note: panel(420, 140, 340, ['to F: 1', 'to the line: 1'], { title: 'From (0, 0)' })
				}
			}
		},
		{
			short: 'Measuring to a line',
			chapter: 'explore',
			title: 'Distance to a line is straight down',
			body: [
				'Try P (2, 1). Its distance to F is 2, straight across.',
				'Its distance to the directrix is measured <b>straight down to the line</b>, at a right angle: from y = 1 to y = −1, that is 2. Both are 2, so P qualifies. By symmetry, (−2, 1) does too.'
			],
			callout: {
				kind: 'warn',
				text: 'The distance from a point to a line is always the shortest one, at a right angle to the line. A slanted path is longer and does not count.'
			},
			changes: [
				'+ P (2, 1)',
				'+ two distance segments',
				'+ crossed-out slanted segment',
				'+ mirror point (−2, 1)'
			],
			metrics: { PF: 2, PD: 2, eq: '?' },
			scene: {
				entities: {
					...plane(),
					...directrix(),
					slant: segment(X(2), Y(1), X(0), Y(-1), { width: 2, tone: 'error', dashed: true }),
					// Beside the slanted path, clear of P, O and the "2" labels.
					slantX: text(X(1) + 19, Y(0) + 14, '✕', { size: 24, tone: 'error' }),
					...distances([2, 1]),
					...focus(),
					O: point(F, 0, 0, { tone: 'result', r: 6 }),
					P: point(F, 2, 1, { tone: 'result', label: 'P (2, 1)', labelPos: 'ne' }),
					M: point(F, -2, 1, { tone: 'result', r: 7, label: '(−2, 1)', labelPos: 'sw' })
				}
			}
		},
		{
			short: 'Check a far point',
			chapter: 'predict',
			title: 'Is (4, 4) one of them?',
			body: ['Try P (4, 4). Work out both distances, then predict.'],
			revealBody: [
				'To F: across 4, up 3, so $\\sqrt{16 + 9} = 5$. To the line: from 4 down to −1 is 5. They match, so <b>(4, 4) qualifies</b>.'
			],
			changes: ['~ P to (4, 4)', '+ distance triangle', '+ panel'],
			metrics: { PF: '?', PD: '?', eq: '?' },
			predict: {
				question: 'Is (4, 4) equally far from F and the directrix?',
				choices: [
					{ text: 'Yes, both are 5', correct: true },
					{ text: 'No, 4 to the line and 5 to F', hint: 'The line is at y = −1, not y = 0.' },
					{ text: 'No, F is closer', hint: 'Use the distance formula: across 4, up 3.' }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						...plane(),
						...directrix(),
						tri: polygon([0, 1, 4, 1, 4, 4], {
							frame: F,
							tone: 'blue',
							fill: 0.12,
							sideLabels: ['4', '3', '']
						}),
						toF: segment(X(4), Y(4), X(0), Y(1), {
							width: 3,
							tone: 'blue',
							label: revealed ? '5' : '?'
						}),
						toD: segment(X(4) + 6, Y(4), X(4) + 6, Y(-1), { width: 3, tone: 'accent' }),
						toDt: text(X(4) + 16, Y(0.5), revealed ? '5' : '?', {
							size: 17,
							tone: revealed ? 'accent' : 'unknown',
							anchor: 'start'
						}),
						foot: angle(X(4) + 6, Y(-1), 0, 90, { r: 22, tone: 'accent' }),
						...focus(),
						P: point(F, 4, 4, {
							tone: revealed ? 'result' : 'unknown',
							label: 'P (4, 4)',
							labelPos: 'nw'
						}),
						...(revealed
							? {
									calc: panel(
										430,
										120,
										330,
										['PF $= \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5$', 'PD $= 4 - (-1) = 5$'],
										{
											highlight: 1
										}
									)
								}
							: {})
					}
				},
				metrics: revealed ? { PF: 5, PD: 5, eq: '?' } : { PF: '?', PD: '?', eq: '?' }
			})
		},
		{
			short: 'Many points',
			chapter: 'explore',
			title: 'All such points make a parabola',
			body: [
				'Drag P around. Whenever its two distances match, it leaves a dot. The dots line up into a smooth U-shaped curve.',
				'The <b>parabola</b> is the set of all points that are exactly as far from the focus as from the directrix. Its lowest point, halfway between them, is the <b>vertex</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The ratio PF ÷ PD is called the <b>eccentricity</b>, e. For every point of a parabola, e = 1.'
			},
			changes: ['~ P draggable', '+ trail dots', '+ curve'],
			metrics: { PF: 5, PD: 5, eq: '?' },
			interact: {
				kind: 'drag',
				handles: [
					{
						target: 'P',
						label: 'point P',
						frame: F,
						x: { key: 'px', min: -6, max: 6, step: 0.25, value: 4 },
						y: { key: 'py', min: -0.75, max: 9, step: 0.25, value: 4 }
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const p: P2 = [Number(v.px), Number(v.py)];
				const pf = Math.hypot(p[0], p[1] - 1);
				const pd = p[1] + 1;
				const match = Math.abs(pf - pd) < 0.05;
				return {
					scene: {
						entities: {
							...plane(),
							curve: curve(1, 'result'),
							trail: plot(F, [], { dots: DOTS, tone: 'result' }),
							...directrix(),
							...distances(p, false),
							...focus(),
							P: point(F, p[0], p[1], {
								tone: match ? 'result' : 'unknown',
								r: 10,
								label: pt(p),
								labelPos: dragLabelPos(p)
							}),
							calc: panel(
								430,
								120,
								330,
								[
									`PF = ${d2(pf)}`,
									`PD = ${d2(pd)}`,
									match ? 'equal: on the parabola' : 'not equal'
								],
								{
									title: 'Drag P',
									highlight: match ? 2 : undefined
								}
							)
						}
					},
					metrics: { PF: d2(pf), PD: d2(pd), eq: '?' }
				};
			}
		},
		{
			short: 'Two squares',
			chapter: 'technique',
			title: 'A quick reminder: squaring y − 1 and y + 1',
			body: [
				'We are about to need $(y + 1)^2$ and $(y − 1)^2$. You met the two identities that expand them when you drew squares with areas.',
				'Put y in place of the first letter and 1 in place of the second. That gives $(y + 1)^2 = y^2 + 2y + 1$ and $(y − 1)^2 = y^2 − 2y + 1$.'
			],
			changes: ['+ identity panel', '+ small area picture'],
			metrics: { PF: 5, PD: 5, eq: '?' },
			scene: {
				entities: {
					...plane(),
					curve: curve(1, 'muted'),
					...directrix(),
					...focus(),
					ids: panel(
						410,
						50,
						370,
						[
							'$(p + q)^2 = p^2 + 2pq + q^2$',
							'$(p - q)^2 = p^2 - 2pq + q^2$',
							'$p = y, q = 1$: $(y + 1)^2 = y^2 + 2y + 1$',
							'$p = y, q = 1$: $(y - 1)^2 = y^2 - 2y + 1$'
						],
						{ size: 16, highlight: 2 }
					),
					aYY: rect(520, 240, 110, 110, { tone: 'blue', fill: 0.25, label: '$y^2$' }),
					aY1: rect(630, 240, 30, 110, { tone: 'teal', fill: 0.3, label: '$y$' }),
					aY2: rect(520, 350, 110, 30, { tone: 'teal', fill: 0.3, label: '$y$' }),
					a11: rect(630, 350, 30, 30, { tone: 'accent', fill: 0.35 }),
					a1t: text(645, 398, '1', { size: 16, tone: 'accent' }),
					aW: text(575, 225, '$y + 1$', { size: 16 }),
					aH: text(510, 305, '$y + 1$', { size: 16, anchor: 'end' })
				}
			}
		},
		{
			short: 'The equation',
			chapter: 'derive',
			title: 'From “equally far” to x² = 4y',
			body: [
				'PF comes from the distance formula; PD is y + 1. Setting them equal and squaring both sides gives $x^2 + (y − 1)^2 = (y + 1)^2$.',
				'Expand both squares. The $y^2$ and the 1 appear on both sides, so they cancel. What is left: <b>$x^2 = 4y$</b>. Check (4, 4): $4^2 = 16$ and $4 × 4 = 16$.'
			],
			changes: ['+ derivation panel'],
			metrics: { PF: 'y + 1', PD: 'y + 1', eq: 'x² = 4y' },
			scene: {
				entities: {
					...plane(),
					curve: curve(),
					...directrix(),
					...distances([3, 2.25], false),
					...focus(),
					P: point(F, 3, 2.25, { tone: 'result', label: 'P (x, y)', labelPos: 'se' }),
					calc: panel(
						382,
						45,
						398,
						[
							'PF $= \\sqrt{x^2 + (y - 1)^2}$',
							'PD $= y - (-1) = y + 1$',
							'PF = PD → $x^2 + (y - 1)^2 = (y + 1)^2$',
							'$x^2 + y^2 - 2y + 1 = y^2 + 2y + 1$',
							'take $y^2$ and 1 from both sides: $x^2 - 2y = 2y$',
							'$x^2 = 4y$',
							'check (4, 4): 16 = 16 ✓'
						],
						{ size: 15, lineH: 32, highlight: 5 }
					)
				}
			}
		},
		{
			short: 'Any focus distance',
			chapter: 'technique',
			title: 'Focus (0, a), directrix y = −a',
			body: [
				'Repeat the same steps with the focus at (0, a) and the directrix at y = −a, and you get <b>$x^2 = 4ay$</b>. Here a is the distance from the vertex to the focus.',
				'Bigger a, wider parabola. At a = ¼, the equation is $x^2 = y$: the familiar U-shaped graph $y = x^2$ has its focus at (0, ¼). The focus is always <b>inside</b> the curve, never on it.'
			],
			changes: ['+ slider a', '~ focus, directrix and curve move together'],
			metrics: { PF: '—', PD: '—', eq: 'x² = 4ay' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'a', min: 0.25, max: 3, step: 0.25, value: 1 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const eq = a === 0.25 ? 'x² = y, that is y = x²' : `x² = ${fmt(4 * a)}y`;
				return {
					scene: {
						entities: {
							...plane(),
							curve: curve(a),
							...directrix(a, `y = ${fmt(-a)}`),
							...focus(a, `F (0, ${fmt(a)})`),
							O: point(F, 0, 0, { tone: 'ink', r: 5, label: 'vertex', labelPos: 'se' }),
							eq: text(590, 140, eq, { size: 26, w: 360 }),
							rule: text(590, 200, '$x^2 = 4ay$', { size: 20, tone: 'muted' })
						}
					},
					metrics: { PF: '—', PD: '—', eq: eq.split(',')[0]! }
				};
			}
		},
		{
			short: 'Back to the dish',
			chapter: 'insight',
			title: 'Why every signal hits the focus',
			body: [
				'A parabola has a special property: any ray travelling straight in, parallel to its axis, bounces off and passes through the <b>focus</b>. That is why a dish’s receiver sits exactly at the focus.',
				'It works the other way too. A bulb placed at the focus of a parabola-shaped mirror sends light out in a straight beam, as in a car headlight.'
			],
			changes: ['− slider', '+ incoming rays and reflections', '+ angle marks at one hit point'],
			metrics: { PF: '—', PD: '—', eq: 'x² = 4y' },
			scene: {
				entities: {
					...plane(),
					curve: curve(),
					...directrix(),
					...rays([-5, -3, 2, 4]),
					tan: line(F, 1, -1, { tone: 'muted', dashed: true, width: 2 }),
					a1: angle(X(2), Y(1), 45, 90, { r: 34, tone: 'blue' }),
					a2: angle(X(2), Y(1), 180, 225, { r: 34, tone: 'accent' }),
					...focus(1, 'focus'),
					note: text(590, 160, 'equal angles at the dish', { size: 18, w: 330 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>parabola</b> is every point equally far from a <b>focus</b> and a <b>directrix</b>.</li><li>Distance to the directrix is measured at a right angle to the line.</li><li>Focus (0, a), directrix y = −a: <b>$x^2 = 4ay$</b>, derived with the distance formula.</li><li>The vertex is halfway between focus and directrix; the focus is inside the curve.</li><li>Rays parallel to the axis reflect through the focus. Eccentricity e = 1.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: use two focus points instead of one, with a loop of string, to draw the ellipse and the hyperbola.'
			},
			changes: ['− rays', '+ P (4, 4) with segments'],
			metrics: { PF: 5, PD: 5, eq: 'x² = 4y' },
			scene: {
				entities: {
					...plane(),
					curve: curve(),
					...directrix(),
					...distances([4, 4]),
					...focus(),
					P: point(F, 4, 4, { tone: 'result', label: 'P (4, 4)', labelPos: 'nw' }),
					eq: text(590, 160, '$x^2 = 4y$', { size: 30 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'The parabola $x^2 = 12y$ has its focus at…',
			choices: [{ text: '(0, 12)' }, { text: '(0, 3)', correct: true }, { text: '(0, −3)' }],
			explain:
				'Match $x^2 = 4ay$: $4a = 12$, so $a = 3$ and the focus is (0, 3). The directrix is $y = -3$.'
		},
		{
			kind: 'number',
			question:
				'A parabola has focus (0, 2) and directrix y = −2. The point on it with x = 4 has what y-coordinate?',
			answer: 2,
			explain:
				'Here $a = 2$, so $x^2 = 8y$: $16 = 8y$ gives $y = 2$. Check: (4, 2) is 4 from the focus and 4 above the directrix.'
		}
	]
};

export default lesson;
