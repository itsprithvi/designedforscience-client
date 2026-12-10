import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/best-kicking-angle.md
 * Rugby field from above, 9 scene units per metre. Goal line at y 60; the
 * kick line runs straight back from the try at x 300. The near post is
 * 12.2 m from the kick line, the far post 17.8 m (posts 5.6 m apart).
 * θ(d) = atan(17.8/d) − atan(12.2/d), largest at d = √(12.2 × 17.8) ≈ 14.74 m.
 * Football scene: 20 units per metre, goal 7.32 m wide, spot 11 m out.
 */

type Entities = Record<string, Entity>;

const M = 12;
const GL = 50;
const KX = 380;
const NEAR = 12.2;
const FAR = 17.8;
const NX = KX - NEAR * M;
const FX = KX - FAR * M;
const BEST = Math.sqrt(NEAR * FAR);

const deg = (r: number) => (r * 180) / Math.PI;
const theta = (d: number) => deg(Math.atan(FAR / d) - Math.atan(NEAR / d));
const yAt = (d: number) => GL + d * M;
/** Direction (degrees, anticlockwise, y up) from the ball at d to a post `side` metres left. */
const dirTo = (d: number, side: number) => deg(Math.atan2(d, -side));
const fmt = (v: number, dp: number) => v.toFixed(dp);

const F: Frame = { x: 480, y: 70, w: 290, h: 240, xmin: 0, xmax: 30, ymin: 0, ymax: 12 };

function field(): Entities {
	return {
		grass: rect(20, GL, 420, 375, { tone: 'teal', fill: 0.12, width: 0 }),
		inGoal: rect(20, 22, 420, GL - 22, { tone: 'teal', fill: 0.25, width: 0 }),
		goalLine: segment(20, GL, 440, GL, { tone: 'ink', width: 3 }),
		line22: segment(20, yAt(22), 440, yAt(22), { tone: 'muted', width: 1.5, dashed: true }),
		l22: text(26, yAt(22) - 14, '22 m line', {
			size: 14,
			tone: 'muted',
			anchor: 'start',
			bold: false
		}),
		kickLine: segment(KX, GL, KX, 425, { tone: 'muted', width: 2, dashed: true }),
		bar: segment(FX, GL, NX, GL, { tone: 'given', width: 4 }),
		postF: circle(FX, GL, 6, { tone: 'given', filled: true }),
		postN: circle(NX, GL, 6, { tone: 'given', filled: true }),
		tryA: segment(KX - 8, GL - 8, KX + 8, GL + 8, { tone: 'error', width: 3 }),
		tryB: segment(KX - 8, GL + 8, KX + 8, GL - 8, { tone: 'error', width: 3 }),
		tryL: text(KX + 14, GL - 18, 'try', { size: 16, tone: 'error', anchor: 'start' })
	};
}

/** Ball and kicker on the kick line at d metres, with sight lines and the angle. */
function kick(d: number, label: string, r = 44): Entities {
	const y = yAt(d);
	return {
		ball: counter(KX, y, { r: 7, tone: 'accent' }),
		kicker: counter(KX + 26, y + 4, { style: 'person', r: 18, tone: 'blue' }),
		sightF: segment(KX, y, FX, GL, { tone: 'blue', width: 2 }),
		sightN: segment(KX, y, NX, GL, { tone: 'blue', width: 2 }),
		view: angle(KX, y, dirTo(d, NEAR), dirTo(d, FAR), { r, tone: 'given' }),
		viewL: text(KX - 14, d < 8 ? y + 22 : y + 4, label, {
			size: 18,
			tone: label === '?' ? 'unknown' : 'given',
			anchor: 'end'
		})
	};
}

function graph(d: number | undefined, best = false): Entities {
	const out: Entities = {
		ax: axes(F, { xstep: 10, ystep: 2, xlabel: 'metres back', ylabel: 'angle (°)' }),
		curve: plot(
			F,
			sample(F, (x) => theta(Math.max(x, 0.05)), 120, 0.5, 30),
			{ tone: 'result' }
		)
	};
	if (d !== undefined)
		out.dot = point(F, d, theta(d), {
			tone: 'accent',
			label: best ? 'best: 14.74 m' : undefined,
			labelPos: 'ne'
		});
	return out;
}

/** Thin shaded wedge from the ball at d to both posts. */
const wedge = (d: number) =>
	polygon([KX, yAt(d), FX, GL, NX, GL], { tone: 'blue', fill: 0.18, width: 1 });

function threeSpots(revealed: boolean): Entities {
	const out: Entities = field();
	[5, 15, 30].forEach((d, i) => {
		out[`w${i}`] = wedge(d);
		out[`b${i}`] = counter(KX, yAt(d), { r: 7, tone: 'accent', alpha: 0.6 });
		out[`bL${i}`] = text(KX + 16, yAt(d), revealed ? `${fmt(theta(d), 1)}°` : '?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown',
			anchor: 'start'
		});
		out[`dL${i}`] = text(KX + 84, yAt(d), `${d} m back`, {
			size: 14,
			tone: 'muted',
			anchor: 'start',
			bold: false
		});
	});
	return out;
}

function sliderScene(d: number): Entities {
	return { ...field(), ...kick(d, `${fmt(theta(d), 1)}°`), ...graph(d) };
}

const caseStudy: CaseStudyInput = {
	category: 'sport',
	uses: ['trig-ratios', 'inverse-trig-functions', 'maxima-and-minima'],
	lesson: {
		id: 'best-kicking-angle',
		title: 'Where should the kicker stand?',
		summary:
			'A rugby kicker may stand anywhere on one line. Use tan, inverse tan and the top of a curve to find the spot where the posts look widest.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'dist', label: 'Distance back' },
			{ key: 'angle', label: 'Angle' },
			{ key: 'best', label: 'Best spot' }
		],
		steps: [
			{
				short: 'The kick',
				chapter: 'problem',
				title: 'Where should the kicker stand?',
				body: [
					'In rugby, a <b>try</b> is scored by touching the ball down over the goal line. Then the team gets a kick at the posts. The kicker may place the ball anywhere on a line straight back from where the try was scored.',
					'This try was scored 12.2 m to the side of the nearer post. The posts are 5.6 m apart. Where on the line should the kicker put the ball?'
				],
				changes: ['+ goal line and posts', '+ try mark', '+ kick line', '+ kicker "?"'],
				metrics: { dist: '?', angle: '?', best: '?' },
				scene: {
					entities: {
						...field(),
						ball: counter(KX, yAt(12), { r: 7, tone: 'accent' }),
						kicker: counter(KX + 26, yAt(12) + 4, { style: 'person', r: 18, tone: 'blue' }),
						q: text(KX + 70, yAt(12), '?', { size: 40, tone: 'unknown' }),
						nearL: text((NX + KX) / 2, GL + 22, '12.2 m', { size: 16, tone: 'given' }),
						gapL: text((NX + FX) / 2, GL + 22, '5.6 m', { size: 16, tone: 'given' })
					}
				}
			},
			{
				short: 'A penalty',
				chapter: 'derive',
				title: 'How much of the goal can you see?',
				body: [
					'Start with a football penalty. The goal is 7.32 m wide, and the penalty spot is 11 m straight out from its middle.',
					'From the ball, the two posts make an angle. The bigger the angle, the more room the ball has to go in. Cut it in half to get a right triangle: $\\tan(\\text{half}) = \\frac{3.66}{11} \\approx 0.333$, so half is $\\tan^{-1}(0.333) \\approx 18.4^\\circ$ and the whole angle is about <b>36.8°</b>.'
				],
				callout: {
					kind: 'concept',
					text: '$\\tan^{-1}$ (inverse tan) works backwards: you give it a ratio, and it gives you the angle with that tangent.'
				},
				changes: ['− rugby field', '+ football goal and penalty spot', '+ angle 36.8°', '+ panel'],
				metrics: { dist: '11 m', angle: '36.8°', best: '?' },
				scene: { entities: penalty() }
			},
			{
				short: 'Walk back',
				chapter: 'predict',
				title: 'Does walking back always help?',
				body: [
					'Back to rugby. The kicker starts near the goal line and walks back along the kick line. Picture the gap between the posts as they walk.'
				],
				revealBody: [
					'Close to the goal line the posts are nearly in a line, so the gap looks tiny. Far away, everything looks small. In between, the angle is biggest: <b>6.6° at 5 m, 10.8° at 15 m, 8.6° at 30 m</b>.'
				],
				changes: [
					'− football scene',
					'+ rugby field',
					'+ three spots with "?" angles',
					'~ after the reveal: 6.6°, 10.8°, 8.6°'
				],
				metrics: { dist: '?', angle: '?', best: '?' },
				predict: {
					question: 'As the kicker walks back, the angle between the posts…',
					choices: [
						{
							text: 'keeps growing',
							hint: 'Imagine standing 1 km back. How big would the posts look?'
						},
						{
							text: 'keeps shrinking',
							hint: 'Stand right on the goal line: both posts are straight to your side, in a line. What angle is that?'
						},
						{ text: 'grows, then shrinks', correct: true }
					]
				},
				scene: { entities: threeSpots(false) },
				live: ({ revealed }) => ({ scene: { entities: threeSpots(Boolean(revealed)) } })
			},
			{
				short: 'Try it',
				chapter: 'explore',
				title: 'Find the widest angle',
				body: [
					'Drag the slider to move the ball back along the kick line. Watch the angle, and watch the dot climb and fall on the graph.',
					'The graph is a hill. The best spot is at its <b>top</b>: somewhere near 15 m back, where the angle is close to 11°.'
				],
				changes: [
					'− three spots',
					'+ ball and kicker on a slider',
					'+ graph of angle against distance'
				],
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'd',
							label: 'Metres back from the goal line',
							min: 2,
							max: 30,
							step: 0.5,
							value: 5
						}
					]
				},
				scene: { entities: sliderScene(5) },
				metrics: { dist: '5 m', angle: '6.6°', best: '?' },
				live: (vars) => {
					const d = Number(vars.d);
					return {
						scene: { entities: sliderScene(d) },
						metrics: { dist: `${d} m`, angle: `${fmt(theta(d), 2)}°`, best: '?' }
					};
				}
			},
			{
				short: 'The formula',
				chapter: 'derive',
				title: 'Two right triangles',
				body: [
					'The kick line meets the goal line at a right angle. So from the ball, the far post makes a right triangle with opposite side 17.8 m and adjacent side d. Its angle is $\\tan^{-1}(17.8 \\div d)$. The near post gives $\\tan^{-1}(12.2 \\div d)$.',
					'The angle between the posts, θ (theta), is the difference: $\\theta = \\tan^{-1}\\frac{17.8}{d} - \\tan^{-1}\\frac{12.2}{d}$. At 10 m back: $60.7^\\circ - 50.7^\\circ = 10.0^\\circ$.'
				],
				callout: {
					kind: 'warn',
					text: 'Many people think closer is always better. At 2 m back, the angle is only 2.9°: the near post almost hides the far one.'
				},
				changes: ['~ ball to 10 m', '+ two right triangles', '+ panel'],
				metrics: { dist: '10 m', angle: '10.0°', best: '?' },
				scene: {
					entities: {
						...field(),
						triF: polygon([KX, yAt(10), KX, GL, FX, GL], { tone: 'blue', fill: 0.15, width: 0 }),
						triN: polygon([KX, yAt(10), KX, GL, NX, GL], { tone: 'accent', fill: 0.25, width: 0 }),
						rA: angle(KX, GL, 180, 270, { r: 14, tone: 'ink' }),
						...kick(10, 'θ', 40),
						farL: text((FX + KX) / 2, GL - 20, '17.8 m', { size: 16, tone: 'blue' }),
						nearL: text((NX + KX) / 2 + 8, GL + 24, '12.2 m', { size: 16, tone: 'accent' }),
						dL: text(KX + 12, (GL + yAt(10)) / 2, 'd', { size: 20, tone: 'ink', anchor: 'start' }),
						calc: panel(450, 120, 330, [
							'big $= \\tan^{-1}(17.8 \\div d)$',
							'small $= \\tan^{-1}(12.2 \\div d)$',
							'$\\theta$ = big − small',
							'd = 10: 60.7° − 50.7° = 10.0°'
						])
					}
				}
			},
			{
				short: 'The top',
				chapter: 'derive',
				title: 'Where the slope is zero',
				body: [
					'At the top of a hill, the ground is flat for a moment: the <b>slope is zero</b>. Calculus gives the slope of each $\\tan^{-1}$ part. Set the total slope to zero and tidy up; the 5.6 between the posts cancels, leaving $d^2 = 12.2 \\times 17.8 = 217.16$.',
					'So $d = \\sqrt{217.16} \\approx$ <b>14.74 m</b>, and the angle there is about <b>10.76°</b>. No other spot on the line sees a wider gap.'
				],
				callout: {
					kind: 'insight',
					text: 'The best spot is where a circle through both posts just touches the kick line. Every point on that circle sees the posts at the same angle.'
				},
				changes: ['~ ball to 14.74 m', '+ circle through both posts', '+ panel with the slope'],
				metrics: { dist: '14.74 m', angle: '10.76°', best: '14.74 m' },
				scene: {
					entities: {
						...field(),
						ring: circle((FX + NX) / 2, yAt(BEST), KX - (FX + NX) / 2, {
							tone: 'teal',
							dashed: true
						}),
						...kick(BEST, '10.76°'),
						calc: panel(
							450,
							60,
							330,
							[
								'$\\theta = \\tan^{-1}\\frac{17.8}{d} - \\tan^{-1}\\frac{12.2}{d}$',
								'slope $= \\frac{12.2}{d^2 + 12.2^2} - \\frac{17.8}{d^2 + 17.8^2}$',
								'slope $= 0$ → $d^2 = 12.2 \\times 17.8$',
								'$d = \\sqrt{217.16} \\approx 14.74$ m',
								'$\\theta \\approx 10.76^\\circ$'
							],
							{ highlight: 3, size: 16 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The angle between the posts, seen from the ball, is the room the ball has to go in.</li><li>Each post makes a right triangle with the kick line, so $\\theta = \\tan^{-1}\\frac{17.8}{d} - \\tan^{-1}\\frac{12.2}{d}$.</li><li>The widest angle is at the top of the graph, where the slope is zero: $d = \\sqrt{12.2 \\times 17.8} \\approx 14.74$ m.</li></ul>',
					'<b>Maths used:</b> trig ratios (tan in a right triangle), inverse trig functions (from a ratio back to an angle) and maxima (the top of a curve has zero slope).'
				],
				changes: ['− circle and panel', '+ graph with the best spot'],
				metrics: { dist: '14.74 m', angle: '10.76°', best: '14.74 m' },
				scene: { entities: { ...field(), ...kick(BEST, '10.76°'), ...graph(BEST, true) } }
			}
		]
	}
};

/** Football penalty from above: 20 units per metre, goal line at y 70, centre x 230. */
function penalty(): Entities {
	const S = 20;
	const g = 70;
	const cx = 230;
	const half = 3.66 * S;
	const spot = g + 11 * S;
	const a0 = deg(Math.atan2(11, 3.66));
	return {
		pitchF: rect(30, g, 400, 355, { tone: 'teal', fill: 0.12, width: 0 }),
		goalLine: segment(30, g, 430, g, { tone: 'ink', width: 3 }),
		net: rect(cx - half, g - 36, 2 * half, 36, { tone: 'muted', fill: 0.2, width: 1.5 }),
		area: rect(cx - 9.16 * S, g, 18.32 * S, 5.5 * S, { tone: 'muted', fill: 0, width: 1.5 }),
		postF: circle(cx - half, g, 6, { tone: 'given', filled: true }),
		postN: circle(cx + half, g, 6, { tone: 'given', filled: true }),
		half: polygon([cx, spot, cx, g, cx + half, g], { tone: 'accent', fill: 0.25, width: 0 }),
		mid: segment(cx, g, cx, spot, { tone: 'accent', width: 2, dashed: true }),
		sightF: segment(cx, spot, cx - half, g, { tone: 'blue', width: 2 }),
		sightN: segment(cx, spot, cx + half, g, { tone: 'blue', width: 2 }),
		view: angle(cx, spot, a0, 180 - a0, { r: 50, tone: 'given' }),
		viewL: text(cx, spot - 115, '36.8°', { size: 18, tone: 'given' }),
		ball: counter(cx, spot, { r: 8, tone: 'accent' }),
		kicker: counter(cx + 28, spot + 18, { style: 'person', r: 20, tone: 'blue' }),
		halfL: text(cx + half / 2, g - 50, '3.66 m', { size: 16, tone: 'accent' }),
		spotL: text(cx + 34, spot - 60, '11 m', { size: 16, tone: 'accent', anchor: 'start' }),
		calc: panel(
			450,
			90,
			330,
			[
				'$\\tan(\\text{half}) = 3.66 \\div 11$',
				'$\\approx 0.333$',
				'half $= \\tan^{-1}(0.333) \\approx 18.4^\\circ$',
				'whole $\\approx 36.8^\\circ$'
			],
			{ highlight: 3 }
		)
	};
}

export default caseStudy;
