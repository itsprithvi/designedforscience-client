import type { Entity, Tone } from '@dfs/engine';
import { angle, arc, circle, dot, panel, sector, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-trigonometry/05-radians.md
 * Wheel centre O at (300, 225), radius 150 (the bigger wheel in step 3 has
 * radius 200 so it fits the 450-high stage). Angles are counter-clockwise
 * from the rightward radius OA. The orange radius-string is the arc `arc`
 * from A through exactly 1 radian (180 ÷ π ≈ 57.3°).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const O: Pt = [300, 225];
const R = 150;
const ONE = 180 / Math.PI;
const rad = (d: number) => (d * Math.PI) / 180;
const pt = (r: number, d: number): Pt => [O[0] + r * Math.cos(rad(d)), O[1] - r * Math.sin(rad(d))];

const A = pt(R, 0);
const B = pt(R, ONE);

/** The wheel, its radii OA and OB (B at `deg`), and the paint dot at A. */
function wheel(deg = ONE, label?: string): Entities {
	const b = pt(R, deg);
	return {
		wheel: circle(O[0], O[1], R, { tone: 'ink', label }),
		oa: segment(O[0], O[1], A[0], A[1], { tone: 'ink', width: 2.5 }),
		ob: segment(O[0], O[1], b[0], b[1], { tone: 'ink', width: 2.5 }),
		o: dot(O[0], O[1], { r: 4, tone: 'ink' }),
		paint: dot(A[0], A[1], { r: 7, tone: 'error' })
	};
}

const aob = (label: string, tone: Tone = 'given') =>
	angle(O[0], O[1], 0, ONE, { r: 40, tone, label });

const CONV = [
	['degrees', 'radians'],
	['360°', '$2\\pi$'],
	['180°', '$\\pi$'],
	['90°', '$\\pi/2$'],
	['60°', '$\\pi/3$'],
	['45°', '$\\pi/4$'],
	['30°', '$\\pi/6$']
];

const STRING_TONES: Tone[] = ['accent', 'blue', 'teal', 'given', 'result', 'unknown'];

const ALL = { radii: '2π ≈ 6.283', oneRad: '57.3°' };

const lesson: LessonInput = {
	id: 'radians',
	title: 'Radian measure',
	summary:
		"Wrap a circle's own radius around its edge, and you get a natural way to measure any angle.",
	minutes: 9,
	level: 'intermediate',
	version: 1,
	requires: ['circles-and-pi'],
	metrics: [
		{ key: 'radii', label: 'Radii around' },
		{ key: 'oneRad', label: '1 radian' },
		{ key: 'arc', label: 'Arc length' }
	],
	goals: [
		{ text: 'Say what one radian is, using the radius wrapped around the circle', step: 2 },
		{
			text: 'Show that a full turn is 2π radians, and convert between degrees and radians',
			step: 6
		},
		{ text: 'Find an arc length with s = rθ', step: 8 }
	],
	steps: [
		{
			short: 'The wheel',
			chapter: 'problem',
			title: 'How big is this turn?',
			body: [
				'A bicycle wheel has a radius of 30 cm. You turn it until the paint dot on the rim has travelled exactly <b>30 cm</b> along the edge, the same as the radius.',
				'How big is the angle the wheel turned through?'
			],
			changes: ['+ wheel', '+ paint dot', '+ arc of 30 cm', '+ angle ?'],
			metrics: { radii: '?', oneRad: '?', arc: '30 cm' },
			scene: {
				entities: {
					...wheel(ONE, 'radius 30 cm'),
					arc: arc(O[0], O[1], R, 0, ONE, { tone: 'given', label: '30 cm' }),
					lA: text(A[0] + 16, A[1] + 4, 'A', { size: 18, anchor: 'start' }),
					lB: text(B[0] + 6, B[1] - 22, 'B', { size: 18 }),
					aob: aob('?', 'unknown')
				}
			}
		},
		{
			short: 'Wrap the radius',
			chapter: 'explore',
			title: 'Bend the radius around the edge',
			body: [
				'Take a piece of string as long as the radius. Lay it along the edge of the circle, starting at A, so it bends to follow the curve.',
				'The angle at the centre that this string spans is called <b>1 radian</b>. That is exactly the turn our wheel made.'
			],
			callout: {
				kind: 'concept',
				text: 'One radian is the angle you get when the arc is as long as the radius.'
			},
			changes: ['+ orange radius-string', '~ string bends onto the rim', '~ angle ? → 1 radian'],
			metrics: { radii: 1, oneRad: '?', arc: '30 cm' },
			scene: {
				entities: {
					...wheel(),
					oa: segment(O[0], O[1], A[0], A[1], { tone: 'accent', width: 4 }),
					straight: segment(A[0] + 40, A[1], A[0] + 40, A[1] - R, {
						tone: 'accent',
						width: 3,
						dashed: true,
						alpha: 0.6
					}),
					straightL: text(A[0] + 52, A[1] - R / 2, 'a radius of string', {
						size: 16,
						tone: 'accent',
						anchor: 'start'
					}),
					arc: arc(O[0], O[1], R, 0, ONE, { tone: 'accent', label: '30 cm' }),
					lA: text(A[0] + 16, A[1] + 4, 'A', { size: 18, anchor: 'start' }),
					lB: text(B[0] + 6, B[1] - 22, 'B', { size: 18 }),
					aob: aob('1 radian')
				}
			}
		},
		{
			short: 'Bigger wheel',
			chapter: 'predict',
			title: 'Is a radian bigger on a bigger wheel?',
			body: [
				'Now use a wheel with a bigger radius, and wrap its own radius around it. Is the angle bigger, smaller, or the same?'
			],
			revealBody: [
				'The string is longer, but the circle is bigger in the same proportion. The two angles line up exactly. <b>One radian is the same angle on every circle.</b>'
			],
			callout: {
				kind: 'insight',
				text: 'A radian depends on a ratio (arc ÷ radius), so the size of the circle does not matter.'
			},
			changes: ['+ bigger circle with its own wrapped radius'],
			metrics: { radii: 1, oneRad: '?', arc: '30 cm' },
			predict: {
				question: 'Wrapped on the bigger wheel, its radius spans…',
				choices: [
					{ text: 'The same angle', correct: true },
					{
						text: 'A bigger angle',
						hint: 'The string is longer, but the edge is longer too. Compare the two rays at the centre.'
					},
					{
						text: 'A smaller angle',
						hint: 'Scale the small picture up. Every length grows by the same factor, and angles never change when you scale.'
					}
				]
			},
			scene: { entities: bigger(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: bigger(true) } } : {})
		},
		{
			short: 'Keep wrapping',
			chapter: 'explore',
			title: 'How many radii fit around the circle?',
			body: [
				'Keep laying radius-strings around the edge, end to end. One, two, three, four, five, six…',
				'Six fit, with a small gap left over. The gap is about 0.28 of a radius. So about <b>6.28</b> radii go all the way around.'
			],
			changes: ['+ six radius-strings around the rim', '+ leftover piece 0.28'],
			metrics: { radii: 6.28, oneRad: '?', arc: '30 cm' },
			scene: {
				entities: {
					wheel: circle(O[0], O[1], R, { tone: 'ink' }),
					oa: segment(O[0], O[1], A[0], A[1], { tone: 'ink', width: 2.5 }),
					o: dot(O[0], O[1], { r: 4, tone: 'ink' }),
					paint: dot(A[0], A[1], { r: 7, tone: 'error' }),
					...Object.fromEntries(
						STRING_TONES.map((tone, k) => [
							k ? `s${k}` : 'arc',
							arc(O[0], O[1], R, k * ONE, (k + 1) * ONE, { tone, label: String(k + 1) })
						])
					),
					gap: arc(O[0], O[1], R, 6 * ONE, 360, { tone: 'muted', label: '0.28' }),
					count: text(600, 225, '6 and a bit', { size: 24, tone: 'accent' })
				}
			}
		},
		{
			short: 'Where 2π comes from',
			chapter: 'derive',
			title: 'A full turn is 2π radians',
			body: [
				'You already know the circumference (the distance around) is $2\\pi r$. Divide by the length of one radius: $\\dfrac{2\\pi r}{r} = 2\\pi$. That is the 6.28 we counted.',
				'So a full turn is <b>2π radians</b>, and a half turn is π radians. Then 1 radian = $\\dfrac{180^\\circ}{\\pi} \\approx 57.3^\\circ$.'
			],
			changes: ['− radius-strings', '+ panel', '~ 1 radian ≈ 57.3°'],
			metrics: { ...ALL, arc: '30 cm' },
			scene: {
				entities: {
					...wheel(),
					arc: arc(O[0], O[1], R, 0, ONE, { tone: 'accent' }),
					aob: aob('≈ 57.3°'),
					calc: panel(
						480,
						50,
						300,
						[
							'circumference = $2\\pi r$',
							'radii around = $2\\pi r \\div r$',
							'$= 2\\pi \\approx 6.283$',
							'full turn: 360° = $2\\pi$ radians',
							'half turn: 180° = $\\pi$ radians',
							'1 radian = $180^\\circ \\div \\pi \\approx 57.3^\\circ$'
						],
						{ size: 16 }
					)
				}
			}
		},
		{
			short: 'Converting',
			chapter: 'technique',
			title: 'From degrees to radians and back',
			body: [
				'Since 180° = π radians, each degree is $\\dfrac{\\pi}{180}$ radians. To change degrees into radians, <b>multiply by π⁄180</b>. To go back, multiply by 180⁄π.',
				'So a right angle, 90°, is $\\dfrac{\\pi}{2} \\approx 1.571$ radians. Most angles are written as fractions of π, because that keeps them exact.'
			],
			callout: {
				kind: 'tip',
				text: '"rad" is short for radians. Often it is left out: an angle with no ° sign is in radians.'
			},
			changes: ['+ conversion table', '+ sectors light up per row'],
			metrics: { ...ALL, arc: '30 cm' },
			scene: {
				entities: {
					wheel: circle(O[0], O[1], R, { tone: 'ink' }),
					quarter: sector(O[0], O[1], R, 0, 90, { tone: 'accent', label: '$\\pi/2$' }),
					oa: segment(O[0], O[1], A[0], A[1], { tone: 'ink', width: 2.5 }),
					ob: segment(O[0], O[1], O[0], O[1] - R, { tone: 'ink', width: 2.5 }),
					o: dot(O[0], O[1], { r: 4, tone: 'ink' }),
					conv: table(510, 24, CONV, { colW: 120, rowH: 32, highlightRow: 3 }),
					calc: panel(480, 268, 300, [
						'degrees → radians: × π⁄180',
						'radians → degrees: × 180⁄π',
						'example: 90 × π⁄180 = π⁄2 ≈ 1.571'
					])
				}
			}
		},
		{
			short: 'π is not 180',
			chapter: 'insight',
			title: 'π radians is 180°, but π is still 3.14…',
			body: [
				'"100 cm = 1 m" does not mean 100 = 1. It means two units measure the <b>same length</b>.',
				'In the same way, "π radians = 180°" means two units measure the same turn. The number π is still 3.14159…'
			],
			callout: {
				kind: 'warn',
				text: 'Never write π = 180. Write π rad = 180°, keeping the units.'
			},
			changes: ['− table', '+ unit comparison', '+ crossed-out π = 180'],
			metrics: { ...ALL, arc: '30 cm' },
			scene: {
				entities: {
					units: text(200, 90, '100 cm = 1 m', { size: 28 }),
					ruler: segment(100, 220, 300, 220, { tone: 'blue', width: 4 }),
					tick0: segment(100, 210, 100, 230, { tone: 'blue', width: 3 }),
					tick1: segment(300, 210, 300, 230, { tone: 'blue', width: 3 }),
					rulerM: text(200, 196, '1 m', { size: 20, tone: 'blue' }),
					rulerCm: text(200, 248, '100 cm', { size: 20, tone: 'blue' }),
					turn: text(600, 90, 'π rad = 180°', { size: 28 }),
					half: arc(600, 270, 100, 0, 180, { tone: 'accent', label: 'π rad' }),
					base: segment(500, 270, 700, 270, { tone: 'muted', width: 2 }),
					halfA: angle(600, 270, 0, 180, { r: 30, tone: 'accent', label: '180°' }),
					wrong: text(400, 370, 'π = 180', { size: 34, tone: 'error' }),
					strike: segment(330, 370, 470, 370, { tone: 'error', width: 4 })
				}
			}
		},
		{
			short: 'Arc length',
			chapter: 'derive',
			title: 'Radians make arc length simple to find',
			body: [
				'Each radian of turning moves you <b>one radius</b> along the edge. That was the definition. So θ radians move you θ radii.',
				'That gives the arc length $s = r\\theta$. A circle of radius 5 cm, turned through 2 radians: $s = 5 \\times 2 = 10$ cm. No 360 and no π needed.'
			],
			callout: {
				kind: 'insight',
				text: 'In degrees the same rule is $s = \\frac{\\theta}{360} \\times 2\\pi r$. Radians remove the clutter.'
			},
			changes: ['− comparison', '+ 2-radian sector with two radius-strings'],
			metrics: { ...ALL, arc: '10 cm' },
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'th',
						label: 'θ (radians)',
						min: 0,
						max: 2 * Math.PI,
						step: Math.PI / 12,
						value: 2
					}
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const th = Number(v.th);
				const d = th * ONE;
				const s = 5 * th;
				const b = pt(R, d);
				const whole = Math.floor(th + 1e-9);
				const e: Entities = {
					wheel: circle(O[0], O[1], R, { tone: 'ink' }),
					sec: sector(O[0], O[1], R, 0, d, { tone: 'given' }),
					oa: segment(O[0], O[1], A[0], A[1], { tone: 'ink', width: 2.5 }),
					ob: segment(O[0], O[1], b[0], b[1], { tone: 'ink', width: 2.5 }),
					o: dot(O[0], O[1], { r: 4, tone: 'ink' }),
					rL: text((O[0] + A[0]) / 2, O[1] + 18, 'r', { size: 20 }),
					calc: panel(480, 40, 300, [
						'each radian → one radius of arc',
						'θ radians → θ radii of arc',
						'$s = r\\theta$',
						`θ = ${th.toFixed(2)} rad = ${d.toFixed(1)}°`,
						`r = 5 cm: s = 5 × ${th.toFixed(2)} = ${s.toFixed(2)} cm`
					])
				};
				for (let k = 0; k < whole; k++)
					e[k ? `s${k}` : 'arc'] = arc(O[0], O[1], R, k * ONE, (k + 1) * ONE, {
						tone: k % 2 ? 'teal' : 'accent'
					});
				if (th - whole > 1e-6)
					e.rest = arc(O[0], O[1], R, whole * ONE, d, { tone: whole % 2 ? 'teal' : 'accent' });
				return {
					scene: { entities: e },
					metrics: { ...ALL, arc: `${Math.round(s * 100) / 100} cm` }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>1 radian: the angle where the arc equals the radius. About 57.3°, on any circle.</li><li>2π radii fit around a circle, so 360° = 2π rad and 180° = π rad.</li><li>Degrees → radians: × π⁄180. Radians → degrees: × 180⁄π.</li><li>π rad = 180°, but π itself is still 3.14159…</li><li>Arc length: s = rθ, with θ in radians.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the unit circle, where radians and trigonometry meet and sin and cos work for any angle.'
			},
			changes: ['+ summary picture and table'],
			metrics: { ...ALL, arc: '10 cm' },
			scene: {
				entities: {
					...wheel(),
					arc: arc(O[0], O[1], R, 0, ONE, { tone: 'accent', label: '= r' }),
					aob: aob('1 rad ≈ 57.3°'),
					conv: table(510, 24, CONV, { colW: 120, rowH: 32 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is 90° in radians?',
			choices: [
				{ text: '$\\frac{\\pi}{4}$' },
				{ text: '$\\frac{\\pi}{2}$', correct: true },
				{ text: '$2\\pi$' }
			],
			explain: '180° = π rad, and 90° is half of that, so $\\frac{\\pi}{2}$ rad.'
		},
		{
			kind: 'number',
			question: 'A circle has radius 6 cm. How long is the arc cut off by an angle of 2 radians?',
			answer: 12,
			unit: 'cm',
			explain: '$s = r\\theta = 6 \\times 2 = 12$ cm, with θ in radians.'
		}
	]
};

/** Step 3: a second wheel (radius 200) with its own wrapped radius; the reveal draws its end-ray. */
function bigger(revealed: boolean): Entities {
	const R2 = 200;
	const b2 = pt(R2, ONE);
	const out: Entities = {
		big: circle(O[0], O[1], R2, { tone: 'blue' }),
		oa2: segment(A[0], A[1], O[0] + R2, O[1], { tone: 'blue', width: 2.5 }),
		bigArc: arc(O[0], O[1], R2, 0, ONE, { tone: 'accent' }),
		...wheel(),
		arc: arc(O[0], O[1], R, 0, ONE, { tone: 'accent' }),
		aob: aob('1 radian'),
		bigQ: text(b2[0] + 12, b2[1] + 20, revealed ? 'same angle' : '?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown',
			anchor: 'start'
		})
	};
	if (revealed)
		out.ob2 = segment(O[0], O[1], b2[0], b2[1], { tone: 'result', width: 3, dashed: true });
	return out;
}

export default lesson;
