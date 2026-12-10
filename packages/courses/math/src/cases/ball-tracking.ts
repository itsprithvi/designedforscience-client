import type { Entity } from '@dfs/engine';
import {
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
 * Storyboard: curriculum/cases/ball-tracking.md
 * x = metres past the bounce; the stumps are at x = 4.
 * Top view: y = 5x − 12 (cm sideways) → 8 cm at the stumps (stumps ±11.4 cm).
 * Side view: h = −5x² + bx (cm high), b = 30 → 40 cm at the stumps (71 cm tall).
 * The five tracked points keep ids p0…p4 and slide from one view to the other.
 */

type Entities = Record<string, Entity>;

const XS = [0.5, 1, 1.5, 2, 2.5];
const STUMPS = 4;
const HALF_W = 11.4;
const TALL = 71;

const TOP: Frame = { x: 70, y: 50, w: 420, h: 300, xmin: 0, xmax: 4.5, ymin: -20, ymax: 20 };
const SIDE: Frame = { x: 70, y: 50, w: 420, h: 300, xmin: 0, xmax: 4.5, ymin: 0, ymax: 120 };

const sideways = (x: number) => 5 * x - 12;
const height = (x: number, b = 30) => -5 * x * x + b * x;

function topView(f: Frame = TOP): Entities {
	const out: Entities = {
		ax: axes(f, {
			xstep: 1,
			ystep: 10,
			ylabel: 'sideways (cm)',
			grid: true
		}),
		xl: text(f.x + f.w / 2, f.y + f.h + 40, 'metres past the bounce', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		strip: polygon([0, -20, 4.5, -20, 4.5, 20, 0, 20], {
			frame: f,
			tone: 'given',
			fill: 0.1,
			width: 0
		}),
		stumps: polygon(
			[
				STUMPS - 0.04,
				-HALF_W,
				STUMPS + 0.04,
				-HALF_W,
				STUMPS + 0.04,
				HALF_W,
				STUMPS - 0.04,
				HALF_W
			],
			{
				frame: f,
				tone: 'given',
				fill: 0.8,
				width: 1
			}
		)
	};
	XS.forEach((x, i) => {
		out[`p${i}`] = point(f, x, sideways(x), {
			tone: 'error',
			r: 7,
			label: i === 4 ? 'pad' : undefined,
			labelPos: 'nw'
		});
	});
	return out;
}

function sideView(b = 30, f: Frame = SIDE): Entities {
	const out: Entities = {
		ax: axes(f, {
			xstep: 1,
			ystep: 20,
			ylabel: 'height (cm)',
			grid: true
		}),
		xl: text(f.x + f.w / 2, f.y + f.h + 40, 'metres past the bounce', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		stumps: polygon(
			[STUMPS - 0.04, 0, STUMPS + 0.04, 0, STUMPS + 0.04, TALL, STUMPS - 0.04, TALL],
			{
				frame: f,
				tone: 'given',
				fill: 0.8,
				width: 1
			}
		),
		curve: plot(
			f,
			sample(f, (x) => height(x, b), 50, 0, 2.5),
			{ tone: 'blue', width: 3 }
		),
		curve2: plot(
			f,
			sample(f, (x) => height(x, b), 30, 2.5, STUMPS),
			{ tone: 'blue', dashed: true, width: 3 }
		)
	};
	XS.forEach((x, i) => {
		out[`p${i}`] = point(f, x, height(x, b), { tone: 'error', r: 7 });
	});
	return out;
}

/** Story scene: side view of the batter, pad and stumps. */
function story(): Entities {
	const g = 360;
	const out: Entities = {
		grass: rect(30, g, 740, 60, { tone: 'teal', fill: 0.22, width: 0 }),
		strip: rect(100, g - 4, 640, 8, { tone: 'given', fill: 0.45, width: 0 }),
		batter: counter(600, g - 50, { style: 'person', r: 48, tone: 'blue' }),
		pad: rect(578, g - 44, 18, 40, { tone: 'ink', fill: 0.15, width: 2 }),
		path: polygon([60, 200, 330, g - 6, 572, g - 30], {
			open: true,
			dashed: true,
			tone: 'muted',
			width: 2
		}),
		ball: counter(570, g - 30, { r: 8, tone: 'error' }),
		future: segment(586, g - 32, 682, g - 38, { tone: 'error', width: 2, dashed: true }),
		q: text(640, g - 74, '?', { size: 36, tone: 'unknown' }),
		bounceL: text(330, g + 26, 'bounce', { size: 16, tone: 'muted' }),
		padL: text(587, g + 34, 'pad', { size: 16, tone: 'ink' })
	};
	[-7, 0, 7].forEach((dx, i) => {
		out[`st${i}`] = segment(690 + dx, g - 4, 690 + dx, g - 64, { tone: 'given', width: 3 });
	});
	out.bail = segment(680, g - 66, 700, g - 66, { tone: 'given', width: 3 });
	[160, 400, 640].forEach((x, i) => {
		out[`cam${i}`] = rect(x - 20, 40, 40, 26, { tone: 'ink', fill: 0.55 });
		out[`lens${i}`] = circle(x, 66 + 6, 7, { tone: 'ink', filled: true });
	});
	return out;
}

const LINE_CALC = [
	'each 0.5 m: +2.5 cm',
	'slope $m = 2.5 \\div 0.5 = 5$',
	'at $x = 1$: $-7 = 5 + c$',
	'$c = -12$',
	'$y = 5x - 12$'
];

function lineScene(revealed: boolean): Entities {
	const out: Entities = {
		...topView(),
		fit: plot(TOP, [0, sideways(0), 2.5, sideways(2.5)], { tone: 'blue', width: 3 }),
		run: segment(sxT(0.5), syT(-9.5) + 22, sxT(1), syT(-9.5) + 22, { tone: 'muted', width: 2 }),
		runL: text(sxT(0.75), syT(-9.5) + 40, '+0.5 m', { size: 14, tone: 'muted' }),
		rise: segment(sxT(1) + 22, syT(-9.5), sxT(1) + 22, syT(-7), { tone: 'muted', width: 2 }),
		riseL: text(sxT(1) + 30, (syT(-9.5) + syT(-7)) / 2, '+2.5 cm', {
			size: 14,
			tone: 'muted',
			anchor: 'start'
		}),
		calc: panel(510, 50, 270, LINE_CALC, { highlight: 4 })
	};
	if (revealed) {
		out.ext = plot(TOP, [2.5, sideways(2.5), STUMPS, sideways(STUMPS)], {
			tone: 'blue',
			dashed: true,
			width: 3
		});
		out.at = point(TOP, STUMPS, 8, { tone: 'result', r: 8, label: '8 cm', labelPos: 'ne' });
	}
	return out;
}

const sxT = (x: number) => TOP.x + ((x - TOP.xmin) / (TOP.xmax - TOP.xmin)) * TOP.w;
const syT = (y: number) => TOP.y + TOP.h - ((y - TOP.ymin) / (TOP.ymax - TOP.ymin)) * TOP.h;

function bounceScene(b: number): Entities {
	const h = height(STUMPS, b);
	const hits = h <= TALL;
	return {
		...sideView(b),
		at: point(SIDE, STUMPS, h, {
			tone: hits ? 'result' : 'error',
			r: 8,
			label: hits ? 'hits' : 'goes over',
			labelPos: 'nw'
		}),
		calc: panel(
			510,
			50,
			270,
			[
				`$h = -5x^2 + ${b}x$`,
				`$x = 4$: $-80 + ${4 * b} = ${h}$ cm`,
				hits ? `${h} < 71: hits` : `${h} > 71: goes over`
			],
			{ highlight: 2, size: 16 }
		)
	};
}

const caseStudy: CaseStudyInput = {
	category: 'sport',
	uses: ['equation-of-a-line', 'linear-and-quadratic-graphs'],
	lesson: {
		id: 'ball-tracking',
		title: 'How ball tracking predicts an LBW',
		summary:
			'The ball hit the pad, not the stumps. A straight line from above and a parabola from the side tell you where it was going.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'side', label: 'Sideways' },
			{ key: 'height', label: 'Height' },
			{ key: 'hit', label: 'Hits stumps?' }
		],
		steps: [
			{
				short: 'Hit the pad',
				chapter: 'problem',
				title: 'Would it have hit the stumps?',
				body: [
					'The ball bounces and hits the batter\'s pad, just in front of the stumps. The bowler appeals: "<b>LBW</b>!" That is out if the ball would have gone on to hit the stumps.',
					'But the pad stopped it. How can anyone know where the ball was going?'
				],
				changes: ['+ pitch, batter and stumps', '+ ball path to the pad', '+ "?" to the stumps'],
				metrics: { side: '?', height: '?', hit: '?' },
				scene: { entities: story() }
			},
			{
				short: 'From above',
				chapter: 'explore',
				title: 'The tracked points, seen from above',
				body: [
					'Several cameras around the ground film the ball. A computer matches their pictures and works out where the ball was, many times each second.',
					'Seen from above, here are five of those spots after the bounce. The last one is where the ball hit the pad, 2.5 m past the bounce. The stumps are 4 m past the bounce.'
				],
				callout: {
					kind: 'concept',
					text: 'Sideways is measured from the middle stump: below the centre line is to one side, above it is to the other side.'
				},
				changes: ['− story scene', '+ top-view graph', '+ 5 tracked points', '+ stumps'],
				metrics: { side: '?', height: '?', hit: '?' },
				scene: {
					entities: {
						...topView(),
						stL: text(sxT(STUMPS), syT(HALF_W) - 18, 'stumps', { size: 16, tone: 'given' })
					}
				}
			},
			{
				short: 'A straight line',
				chapter: 'derive',
				title: 'The points lie on a line',
				body: [
					'From above, the ball travels in a straight line. Each 0.5 m along, it moves 2.5 cm sideways. So the <b>slope</b> (sideways cm per metre) is $m = 2.5 \\div 0.5 = 5$.',
					'Put one point into $y = mx + c$: at $x = 1$, $y = -7$, so $-7 = 5 + c$ and $c = -12$. The line is <b>$y = 5x - 12$</b>.'
				],
				callout: {
					kind: 'tip',
					text: 'Real points wobble a little. The computer picks the line that passes closest to all of them.'
				},
				changes: ['+ line through the points', '+ panel'],
				metrics: { side: '?', height: '?', hit: '?' },
				scene: { entities: lineScene(false) }
			},
			{
				short: 'At the stumps',
				chapter: 'predict',
				title: 'Where would it be at the stumps?',
				body: [
					'The rule is $y = 5x - 12$, and the stumps are at $x = 4$. Where is the ball, sideways, when it reaches them?'
				],
				revealBody: [
					'$y = 5 \\times 4 - 12 = 8$ cm. The stumps reach about 11.4 cm each side of the middle, so <b>8 cm is in line with the stumps</b>.'
				],
				changes: ['+ dashed line to the stumps', '+ point at 8 cm'],
				metrics: { side: '?', height: '?', hit: '?' },
				predict: {
					question: 'At the stumps (x = 4), how far sideways is the ball?',
					choices: [
						{
							text: '0.5 cm, where it hit the pad',
							hint: 'The ball was still moving sideways when it hit the pad. Would it suddenly go straight?'
						},
						{ text: '8 cm', correct: true },
						{
							text: '20 cm',
							hint: 'From the pad to the stumps is 1.5 m more. At 5 cm per metre, how far is that?'
						}
					]
				},
				scene: { entities: lineScene(false) },
				live: ({ revealed }) => ({
					scene: { entities: lineScene(Boolean(revealed)) },
					metrics: { side: revealed ? '8 cm' : '?', height: '?', hit: '?' }
				})
			},
			{
				short: 'From the side',
				chapter: 'derive',
				title: 'Seen from the side: a parabola',
				body: [
					'From the side, the points are not in a line. The ball rises after the bounce, then gravity pulls it down, so the path bends. The points fit a <b>parabola</b>: $h = -5x^2 + 30x$, with h in cm.',
					'Check two points: at $x = 1$, $h = -5 + 30 = 25$; at $x = 2$, $h = -20 + 60 = 40$. At the stumps, $x = 4$: $h = -80 + 120 = 40$ cm. The stumps are about 71 cm tall, so <b>the ball hits them</b>: out!'
				],
				callout: {
					kind: 'warn',
					text: 'A straight line through the last two points would give 55 cm at the stumps. Gravity bends the path, so the side view needs a curve, not a line.'
				},
				changes: [
					'~ top view → side view',
					'~ points slide to their heights',
					'+ parabola',
					'+ wrong straight line (faint)',
					'+ panel'
				],
				metrics: { side: '8 cm', height: '40 cm', hit: 'yes' },
				scene: {
					entities: {
						...sideView(30),
						wrong: plot(SIDE, [2, 40, STUMPS, 55], {
							tone: 'error',
							dashed: true,
							width: 2,
							alpha: 0.6
						}),
						wrongL: text(sxT(STUMPS) - 14, 200, '55 cm?', {
							size: 14,
							tone: 'error',
							anchor: 'end',
							bold: false
						}),
						at: point(SIDE, STUMPS, 40, { tone: 'result', r: 8, label: '40 cm', labelPos: 'se' }),
						calc: panel(
							510,
							50,
							270,
							[
								'$h = -5x^2 + 30x$',
								'$x = 1$: $-5 + 30 = 25$ ✓',
								'$x = 2$: $-20 + 60 = 40$ ✓',
								'$x = 4$: $-80 + 120 = 40$ cm',
								'stumps ≈ 71 cm → hits'
							],
							{ highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Bouncier balls',
				chapter: 'explore',
				title: 'What if it bounced higher?',
				body: [
					'A ball that bounces more steeply has a bigger number b in $h = -5x^2 + bx$. Drag the slider and watch where the curve meets the stumps.',
					'Up to $b = 37$ the ball still hits. At $b = 38$ the height at the stumps is $-80 + 152 = 72$ cm: it would <b>just clear the stumps</b>, so the batter is not out.'
				],
				changes: ['− wrong straight line', '+ slider for b', '~ curve, points and verdict update'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'b', label: 'b (how steeply it rises)', min: 25, max: 45, step: 1, value: 30 }
					]
				},
				scene: { entities: bounceScene(30) },
				metrics: { side: '8 cm', height: '40 cm', hit: 'yes' },
				live: (vars) => {
					const b = Number(vars.b);
					const h = height(STUMPS, b);
					return {
						scene: { entities: bounceScene(b) },
						metrics: { side: '8 cm', height: `${h} cm`, hit: h <= TALL ? 'yes' : 'no' }
					};
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Tracking turns the ball\'s flight into points on two graphs.</li><li>From above, the path is a straight line: $y = 5x - 12$ gives 8 cm sideways at the stumps.</li><li>From the side, gravity bends it into a parabola: $h = -5x^2 + 30x$ gives 40 cm high, below the 71 cm stumps.</li></ul>',
					'<b>Maths used:</b> the equation of a line ($y = mx + c$ from slope and one point) and straight-line and parabola graphs.'
				],
				changes: ['− panel', '+ both views side by side'],
				metrics: { side: '8 cm', height: '40 cm', hit: 'yes' },
				scene: { entities: recap() }
			}
		]
	}
};

function recap(): Entities {
	const T: Frame = { ...TOP, x: 60, y: 100, w: 300, h: 240 };
	const S: Frame = { ...SIDE, x: 460, y: 100, w: 300, h: 240 };
	const top = topView(T);
	const tops: Entities = {};
	for (const [k, v] of Object.entries(top)) tops[`t_${k}`] = v;
	return {
		...tops,
		t_fit: plot(T, [0, -12, STUMPS, 8], { tone: 'blue', width: 3 }),
		t_at: point(T, STUMPS, 8, { tone: 'result', r: 7 }),
		t_title: text(210, 36, 'from above: $y = 5x - 12$', { size: 16, tone: 'ink' }),
		...sideView(30, S),
		at: point(S, STUMPS, 40, { tone: 'result', r: 7 }),
		s_title: text(610, 36, 'from the side: $h = -5x^2 + 30x$', { size: 16, tone: 'ink' })
	};
}

export default caseStudy;
