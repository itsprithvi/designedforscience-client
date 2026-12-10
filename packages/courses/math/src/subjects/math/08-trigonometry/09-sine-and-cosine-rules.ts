import type { Entity } from '@dfs/engine';
import { angle, circle, dot, panel, polygon, ray, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-trigonometry/09-sine-and-cosine-rules.md
 * The storyboard assumes an 800 × 500 stage; on the 800 × 450 stage the
 * lake triangle keeps 0.5 px per metre with C at (60, 400), and the panels
 * use the right-hand column. Side labels sit outside each side, pushed away
 * from the opposite corner. Step 8's slider moves in whole degrees (the
 * engine's sliders do not snap to chosen values like 60°, 90°, 120°).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;

/** A label beside side PQ, pushed away from the opposite corner. */
function sideLabel(
	p: Pt,
	q: Pt,
	opp: Pt,
	value: string,
	tone: 'ink' | 'result' | 'accent' | 'blue' | 'unknown' = 'ink',
	gap = 24
) {
	const mx = (p[0] + q[0]) / 2;
	const my = (p[1] + q[1]) / 2;
	const dx = mx - opp[0];
	const dy = my - opp[1];
	const len = Math.hypot(dx, dy) || 1;
	return text(mx + (dx / len) * gap, my + (dy / len) * gap, value, { size: 17, tone });
}

/* The lake triangle: C at the origin, 0.5 px per metre. */
const LC: Pt = [60, 400];
const LB: Pt = [310, 400];
const LA: Pt = [60 + 0.5 * 400, 400 - 0.5 * 692.8];

function lakeShape(): Entities {
	const pts: number[] = [];
	for (let i = 0; i < 24; i++) {
		const t = (i / 24) * 2 * Math.PI;
		const wob = 1 + 0.08 * Math.sin(3 * t);
		pts.push(300 + 55 * wob * Math.cos(t), 245 + 85 * wob * Math.sin(t));
	}
	return { lake: polygon(pts, { tone: 'blue', fill: 0.35, width: 1.5 }) };
}

/** The lake triangle with CA = 800 m, CB = 500 m, the 60° angle and AB labelled `ab`. */
function lakeTri(ab: string, abTone: 'unknown' | 'result' = 'unknown'): Entities {
	return {
		ca: segment(LC[0], LC[1], LA[0], LA[1], { width: 3 }),
		cb: segment(LC[0], LC[1], LB[0], LB[1], { width: 3 }),
		abl: segment(LA[0], LA[1], LB[0], LB[1], { width: 3, dashed: true, tone: abTone }),
		lca: sideLabel(LC, LA, LB, '800 m'),
		lcb: sideLabel(LC, LB, LA, '500 m', 'ink', 20),
		lab: sideLabel(LA, LB, LC, ab, abTone, 30),
		angC: angle(LC[0], LC[1], 0, 60, { r: 40, tone: 'accent', label: '60°' }),
		pC: dot(LC[0], LC[1], { r: 7, tone: 'ink', label: 'C', labelPos: 'below' }),
		pB: dot(LB[0], LB[1], { r: 7, tone: 'ink', label: 'B', labelPos: 'below' }),
		pA: dot(LA[0], LA[1], { r: 7, tone: 'ink', label: 'A', labelPos: 'above' })
	};
}

/* Step 2–3's general triangle: A(0, 0), B(6, 0), C(2, 3.5), 60 px per unit. */
const GA: Pt = [60, 360];
const GB: Pt = [420, 360];
const GC: Pt = [180, 150];
const GD: Pt = [180, 360];

function generalTri(): Entities {
	return {
		sc: segment(GA[0], GA[1], GB[0], GB[1], { width: 3, tone: 'blue' }),
		sa: segment(GB[0], GB[1], GC[0], GC[1], { width: 3, tone: 'accent' }),
		sb: segment(GC[0], GC[1], GA[0], GA[1], { width: 3, tone: 'result' }),
		lc: sideLabel(GA, GB, GC, 'c', 'blue', 20),
		la: sideLabel(GB, GC, GA, 'a', 'accent'),
		lb: sideLabel(GC, GA, GB, 'b', 'result'),
		angA: angle(GA[0], GA[1], 0, 60.26, { r: 30, tone: 'result' }),
		angB: angle(GB[0], GB[1], 138.81, 180, { r: 30, tone: 'accent' }),
		angC: angle(GC[0], GC[1], 240.26, 318.81, { r: 30, tone: 'blue' }),
		tA: text(GA[0] - 16, GA[1] + 4, 'A', { size: 20, anchor: 'end' }),
		tB: text(GB[0] + 16, GB[1] + 4, 'B', { size: 20, anchor: 'start' }),
		tC: text(GC[0], GC[1] - 22, 'C', { size: 20 }),
		h: segment(GC[0], GC[1], GD[0], GD[1], { dashed: true, width: 2.5, tone: 'unknown' }),
		hl: text(GD[0] + 10, 290, 'h', { size: 20, tone: 'unknown', anchor: 'start' }),
		rtD: angle(GD[0], GD[1], 0, 90, { r: 18, tone: 'ink' }),
		tD: text(GD[0], GD[1] + 22, 'D', { size: 17, bold: false })
	};
}

/* Step 8: C at (260, 330), B 500 m along the ground, A 800 m away at angle C; 0.3 px per metre. */
function openAngle(C: number) {
	const k = 0.3;
	const pc: Pt = [260, 330];
	const pb: Pt = [260 + 500 * k, 330];
	const pa: Pt = [260 + 800 * k * Math.cos(rad(C)), 330 - 800 * k * Math.sin(rad(C))];
	const cosC = Math.cos(rad(C));
	const c = Math.sqrt(500 ** 2 + 800 ** 2 - 2 * 500 * 800 * cosC);
	const term = Math.round(800000 * cosC);
	const near0 = Math.abs(cosC) < 1e-9;
	const fmtInt = (v: number) =>
		(v < 0 ? '−' : '') + String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
	const rule = near0
		? 'c² = a² + b²'
		: cosC > 0
			? 'c² = a² + b² − 2ab cos C'
			: 'c² = a² + b² + 2ab |cos C|';
	return {
		scene: {
			entities: {
				ca: segment(pc[0], pc[1], pa[0], pa[1], { width: 3 }),
				cb: segment(pc[0], pc[1], pb[0], pb[1], { width: 3 }),
				abl: segment(pa[0], pa[1], pb[0], pb[1], { width: 3, tone: 'result' }),
				lca: sideLabel(pc, pa, pb, 'b = 800'),
				lcb: sideLabel(pc, pb, pa, 'a = 500', 'ink', 20),
				lab: sideLabel(pa, pb, pc, `c ≈ ${Math.round(c)}`, 'result', 26),
				angC: angle(pc[0], pc[1], 0, C, { r: 36, tone: 'accent', label: `${C}°` }),
				pC: dot(pc[0], pc[1], { r: 7, tone: 'ink', label: 'C', labelPos: 'below' }),
				pB: dot(pb[0], pb[1], { r: 7, tone: 'ink', label: 'B', labelPos: 'below' }),
				pA: dot(pa[0], pa[1], { r: 7, tone: 'ink', label: 'A', labelPos: 'above' }),
				rule: panel(
					490,
					40,
					290,
					[
						`cos C = ${(near0 ? 0 : cosC).toFixed(3).replace('-', '−')}`,
						`2ab cos C = ${fmtInt(near0 ? 0 : term)}`,
						rule,
						`c ≈ ${Math.round(c)} m`
					],
					{ size: 16, highlight: 2 }
				)
			}
		},
		metrics: { sideC: `${Math.round(c)} m`, angC: `${C}°`, area: '?' }
	};
}

/* Step 4: A = 40°, B = 75°, a = 10, at 22 px per unit. */
const T4A: Pt = [60, 380];
const T4C: Pt = [60 + 22 * 15.027 * Math.cos(rad(40)), 380 - 22 * 15.027 * Math.sin(rad(40))];
const T4B: Pt = [60 + 22 * 14.0996, 380];

/* Step 5: A at (50, 360), 30 px per unit. */
const AA: Pt = [50, 360];
const AC: Pt = [50 + 30 * 8.66, 360 - 30 * 5];
const AB1: Pt = [50 + 30 * 5.343, 360];
const AB2: Pt = [50 + 30 * 11.977, 360];

function ambiguous(revealed: boolean): Entities {
	const out: Entities = {
		swing: circle(AC[0], AC[1], 180, { dashed: true, tone: 'muted' }),
		ground: ray(AA[0], AA[1], 0, 450, { tone: 'ink' }),
		sb: segment(AA[0], AA[1], AC[0], AC[1], { width: 3, tone: 'result' }),
		lb: sideLabel(AA, AC, AB2, 'b = 10', 'result'),
		angA: angle(AA[0], AA[1], 0, 30, { r: 50, tone: 'result', label: '30°' }),
		s2: segment(AC[0], AC[1], AB2[0], AB2[1], { width: 3, tone: 'accent' }),
		l2: sideLabel(AC, AB2, AA, 'a = 6', 'accent', 20),
		pA: dot(AA[0], AA[1], { r: 7, tone: 'ink', label: 'A', labelPos: 'below' }),
		pC: dot(AC[0], AC[1], { r: 7, tone: 'ink', label: 'C', labelPos: 'above' }),
		pB2: dot(AB2[0], AB2[1], {
			r: 7,
			tone: 'accent',
			label: revealed ? 'B₂' : 'B',
			labelPos: 'below'
		})
	};
	const lines = [
		'$\\sin B = \\dfrac{10 \\times \\sin 30^\\circ}{6}$',
		'$\\approx 0.833$',
		'$B \\approx 56.4^\\circ$'
	];
	if (!revealed)
		return { ...out, calc: panel(500, 40, 280, lines, { size: 18, title: 'Calculator' }) };
	return {
		t2: polygon([...AA, ...AB2, ...AC], { tone: 'accent', fill: 0.18, width: 0 }),
		t1: polygon([...AA, ...AB1, ...AC], { tone: 'blue', fill: 0.25, width: 0 }),
		...out,
		s1: segment(AC[0], AC[1], AB1[0], AB1[1], { width: 3, tone: 'blue' }),
		l1: text(232, 262, '6', { size: 17, tone: 'blue' }),
		ang2: angle(AB2[0], AB2[1], 123.56, 180, { r: 36, tone: 'accent', label: '56.4°' }),
		ang1: angle(AB1[0], AB1[1], 56.44, 180, { r: 30, tone: 'blue', label: '123.6°' }),
		pB1: dot(AB1[0], AB1[1], { r: 7, tone: 'blue', label: 'B₁', labelPos: 'below' }),
		calc: panel(500, 40, 280, [...lines, 'or $B \\approx 123.6^\\circ$'], {
			size: 18,
			title: 'Two answers',
			highlight: 3
		})
	};
}

/* Step 6: C(0, 0), B(6, 0), A(2.5, 3.5) at 50 px per unit. */
const CC: Pt = [40, 370];
const CB: Pt = [340, 370];
const CA: Pt = [165, 195];
const CD: Pt = [165, 370];

const lesson: LessonInput = {
	id: 'sine-and-cosine-rules',
	title: 'Sine rule, cosine rule, area ½ab sin C',
	summary:
		'Measure across a lake you cannot cross, with a triangle that has no right angle at all.',
	minutes: 10,
	level: 'intermediate',
	version: 1,
	requires: ['trig-ratios', 'the-unit-circle'],
	metrics: [
		{ key: 'sideC', label: 'Side c' },
		{ key: 'angC', label: 'Angle C' },
		{ key: 'area', label: 'Area' }
	],
	goals: [
		{ text: 'Derive and use the sine rule a⁄sin A = b⁄sin B = c⁄sin C', step: 4 },
		{ text: 'Derive and use the cosine rule c² = a² + b² − 2ab cos C', step: 7 },
		{
			text: "Find a triangle's area with ½ab sin C, and know when two triangles fit the same facts",
			step: 9
		}
	],
	steps: [
		{
			short: 'The lake',
			chapter: 'problem',
			title: 'How far is it across the lake?',
			body: [
				'A surveyor stands at C. She can walk to A (800 m away) and to B (500 m away), and she measures the angle between those directions: 60°.',
				'But a lake lies between A and B. How far is it straight across? This triangle has <b>no right angle</b>, so SOH-CAH-TOA cannot be used directly.'
			],
			changes: ['+ lake', '+ triangle with 800 m, 500 m, 60°', '+ AB = ?'],
			metrics: { sideC: '?', angC: '60°', area: '?' },
			scene: { entities: { ...lakeShape(), ...lakeTri('?') } }
		},
		{
			short: 'Hidden right angles',
			chapter: 'explore',
			title: 'Cut the triangle with a height',
			body: [
				'Name each side with the small letter of the angle <b>opposite</b> it: side a faces angle A, side b faces B, side c faces C.',
				'Now drop a line from one corner straight down to the opposite side. This height cuts any triangle into <b>two right triangles</b>, and in those, SOH-CAH-TOA works again.'
			],
			changes: ['+ side and angle labels', '~ lake triangle → general triangle', '+ height h'],
			metrics: { sideC: '?', angC: '60°', area: '?' },
			scene: {
				entities: {
					...generalTri()
				}
			}
		},
		{
			short: 'Height two ways',
			chapter: 'derive',
			title: 'The sine rule',
			body: [
				'In the left triangle, $h = b\\sin A$. In the right triangle, $h = a\\sin B$. It is the same height, so $a\\sin B = b\\sin A$.',
				'Divide both sides by sin A × sin B: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$. Dropping a height from another corner adds c, giving the <b>sine rule</b>: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$.'
			],
			callout: {
				kind: 'insight',
				text: 'Each side, divided by the sine of the angle facing it, gives the same number in the whole triangle.'
			},
			changes: ['+ two highlighted right triangles', '+ derivation panel'],
			metrics: { sideC: '?', angC: '60°', area: '?' },
			scene: {
				entities: {
					left: polygon([...GA, ...GD, ...GC], { tone: 'result', fill: 0.22, width: 0 }),
					right: polygon([...GD, ...GB, ...GC], { tone: 'accent', fill: 0.18, width: 0 }),
					...generalTri(),
					sine: panel(
						428,
						40,
						352,
						[
							'left: sin A = h ÷ b → h = b sin A',
							'right: sin B = h ÷ a → h = a sin B',
							'so a sin B = b sin A',
							'divide by sin A sin B: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$',
							'$= \\dfrac{c}{\\sin C}$'
						],
						{ size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Using the sine rule',
			chapter: 'technique',
			title: 'Two angles and a side',
			body: [
				'A triangle has A = 40°, B = 75°, and side a = 10. Find side b.',
				'Use the pair of fractions that holds the unknown and one complete pair: $\\dfrac{b}{\\sin 75^\\circ} = \\dfrac{10}{\\sin 40^\\circ}$. So $b = \\dfrac{10\\sin 75^\\circ}{\\sin 40^\\circ} \\approx$ <b>15.0</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Use the sine rule when you know a side and the angle facing it (a full pair), plus one more side or angle.'
			},
			changes: ['~ new triangle with A = 40°, B = 75°, a = 10', '+ worked panel'],
			metrics: { sideC: '–', angC: '–', area: '–' },
			scene: {
				entities: {
					sc: segment(T4A[0], T4A[1], T4B[0], T4B[1], { width: 3, tone: 'blue' }),
					sa: segment(T4B[0], T4B[1], T4C[0], T4C[1], { width: 3, tone: 'accent' }),
					sb: segment(T4C[0], T4C[1], T4A[0], T4A[1], { width: 3, tone: 'result' }),
					la: sideLabel(T4B, T4C, T4A, 'a = 10', 'accent', 34),
					lb: sideLabel(T4C, T4A, T4B, 'b = ?', 'unknown', 30),
					angA: angle(T4A[0], T4A[1], 0, 40, { r: 40, tone: 'result', label: '40°' }),
					angB: angle(T4B[0], T4B[1], 105, 180, { r: 34, tone: 'accent', label: '75°' }),
					tA: text(T4A[0] - 14, T4A[1] + 4, 'A', { size: 20, anchor: 'end' }),
					tB: text(T4B[0] + 14, T4B[1] + 4, 'B', { size: 20, anchor: 'start' }),
					tC: text(T4C[0], T4C[1] - 22, 'C', { size: 20 }),
					work: panel(
						430,
						60,
						350,
						[
							'$\\dfrac{b}{\\sin 75^\\circ} = \\dfrac{10}{\\sin 40^\\circ}$',
							'b = 10 × sin 75° ÷ sin 40°',
							'b ≈ 10 × 0.9659 ÷ 0.6428 ≈ 15.0'
						],
						{ size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Two triangles',
			chapter: 'predict',
			title: 'The ambiguous case',
			body: [
				"A triangle has A = 30°, b = 10 and a = 6. The sine rule gives sin B = 10 × sin 30° ÷ 6 ≈ 0.833. The calculator's <b>sin⁻¹</b> key (often SHIFT, then sin) turns a sine back into an angle: B ≈ 56.4°. Is that the only triangle?"
			],
			revealBody: [
				'Swing the side of length 6 from C. It touches the ground <b>twice</b>. On the unit circle, sin θ = sin(180° − θ), so B can also be 180° − 56.4° = 123.6°. Both triangles fit the facts.'
			],
			callout: {
				kind: 'warn',
				text: 'When you know two sides and an angle that is not between them, check 180° minus your answer too. If it still leaves room in the 180° total, there are two triangles.'
			},
			changes: ['+ swinging side and dashed circle', '+ two triangles AB₁C and AB₂C'],
			metrics: { sideC: '?', angC: '–', area: '–' },
			predict: {
				question: 'Is B ≈ 56.4° the only possible triangle?',
				choices: [
					{ text: 'No, there is a second one', correct: true },
					{
						text: 'Yes, the calculator gives one answer',
						hint: 'A calculator gives only the angle under 90°. Which other angle has the same sine?'
					},
					{
						text: 'No, there are infinitely many',
						hint: 'Watch the swinging side. How many times does it touch the ground?'
					}
				]
			},
			scene: { entities: ambiguous(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: ambiguous(true) },
							metrics: { sideC: '5.34 or 11.98', angC: '–', area: '–' }
						}
					: {}
		},
		{
			short: 'The cosine rule',
			chapter: 'derive',
			title: 'Pythagoras, twice',
			body: [
				'In the left right triangle, $CD = b\\cos C$, and by Pythagoras $h^2 = b^2 - (b\\cos C)^2$. In the right one, $DB = a - b\\cos C$, and $c^2 = h^2 + (a - b\\cos C)^2$.',
				'Put the first into the second and expand. The $b^2\\cos^2 C$ terms cancel, leaving the <b>cosine rule</b>: $c^2 = a^2 + b^2 - 2ab\\cos C$.'
			],
			callout: {
				kind: 'tip',
				text: 'To expand, write $x$ for $b\\cos C$. Then $(a - x)^2 = (a - x)(a - x)$. Multiply each part by each part: $a^2 - ax - ax + x^2 = a^2 - 2ax + x^2$.'
			},
			changes: ['− ambiguous scene', '+ triangle with height from A', '+ derivation panel'],
			metrics: { sideC: '?', angC: '60°', area: '?' },
			scene: {
				entities: {
					sa: segment(CC[0], CC[1], CB[0], CB[1], { width: 3, tone: 'accent' }),
					sb: segment(CC[0], CC[1], CA[0], CA[1], { width: 3, tone: 'result' }),
					sc: segment(CA[0], CA[1], CB[0], CB[1], { width: 3, tone: 'blue' }),
					lb: sideLabel(CC, CA, CB, 'b', 'result'),
					lc: sideLabel(CA, CB, CC, 'c', 'blue'),
					h: segment(CA[0], CA[1], CD[0], CD[1], { dashed: true, width: 2.5, tone: 'unknown' }),
					hl: text(CD[0] + 10, 285, 'h', { size: 20, tone: 'unknown', anchor: 'start' }),
					rtD: angle(CD[0], CD[1], 0, 90, { r: 16, tone: 'ink' }),
					angC: angle(CC[0], CC[1], 0, 54.46, { r: 34, tone: 'accent' }),
					tC: text(CC[0], CC[1] + 24, 'C', { size: 18 }),
					tB: text(CB[0], CB[1] + 24, 'B', { size: 18 }),
					tA: text(CA[0], CA[1] - 22, 'A', { size: 18 }),
					tD: text(CD[0], CD[1] + 24, 'D', { size: 18 }),
					cd: text((CC[0] + CD[0]) / 2, 416, 'b cos C', { size: 16, tone: 'accent' }),
					db: text((CD[0] + CB[0]) / 2, 416, 'a − b cos C', { size: 16, tone: 'accent' }),
					derive: panel(
						380,
						50,
						400,
						[
							'left triangle: $h^2 = b^2 - (b\\cos C)^2$',
							'right triangle: $c^2 = h^2 + (a - b\\cos C)^2$',
							'$c^2 = b^2 - b^2\\cos^2 C + a^2 - 2ab\\cos C + b^2\\cos^2 C$',
							'$c^2 = a^2 + b^2 - 2ab\\cos C$'
						],
						{ size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Across the lake',
			chapter: 'technique',
			title: 'Solve the lake',
			body: [
				'The surveyor knows two sides and the angle <b>between</b> them. That is exactly what the cosine rule needs.',
				'$c^2 = 500^2 + 800^2 - 2 \\times 500 \\times 800 \\times \\cos 60^\\circ = 490\\,000$, so <b>c = 700 m</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Use the cosine rule for two sides and the angle between them, or for three sides (to find an angle).'
			},
			changes: ['+ lake', '~ AB ? → 700 m'],
			metrics: { sideC: '700 m', angC: '60°', area: '?' },
			scene: {
				entities: {
					...lakeShape(),
					...lakeTri('700 m', 'result'),
					solve: panel(
						360,
						60,
						420,
						[
							'a = 500, b = 800, C = 60°',
							'c² = 500² + 800² − 2 × 500 × 800 × cos 60°',
							'c² = 250 000 + 640 000 − 400 000 = 490 000',
							'c = 700 m'
						],
						{ size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Where Pythagoras hides',
			chapter: 'insight',
			title: 'Open the angle to 90°',
			body: [
				'Open the angle to 90°. Since cos 90° = 0, the last term disappears and you get $c^2 = a^2 + b^2$: <b>Pythagoras</b>.',
				'The cosine rule is Pythagoras with a correction. Below 90°, c is shorter than Pythagoras says. Above 90°, cos C is negative, so c is longer.'
			],
			changes: ['+ slider on C', '~ correction term fades at 90°'],
			metrics: { sideC: '700 m', angC: '60°', area: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'C', label: 'angle C (degrees)', min: 30, max: 150, step: 1, value: 60 }]
			},
			scene: { entities: {} },
			live: (v) => openAngle(Number(v.C))
		},
		{
			short: 'The area',
			chapter: 'derive',
			title: 'Area = ½ab sin C',
			body: [
				'Area of a triangle is ½ × base × height. With base a, the height is $b\\sin C$ (from the right triangle on the left).',
				'So the area is $\\frac{1}{2}ab\\sin C$. For the lake triangle: $\\frac{1}{2} \\times 500 \\times 800 \\times \\sin 60^\\circ \\approx$ <b>173 205 m²</b>, about 17.3 hectares (1 hectare = 10 000 m²).'
			],
			changes: ['~ slider removed, C = 60°', '+ base and height highlighted', '+ area panel'],
			metrics: { sideC: '700 m', angC: '60°', area: '173 205 m²' },
			scene: {
				entities: {
					fill: polygon([...LC, ...LB, ...LA], { tone: 'given', fill: 0.22, width: 0 }),
					...lakeTri('700 m', 'result'),
					cb: segment(LC[0], LC[1], LB[0], LB[1], { width: 6, tone: 'accent' }),
					lcb: sideLabel(LC, LB, LA, 'base a = 500', 'accent', 20),
					h: segment(LA[0], LA[1], LA[0], 400, { dashed: true, width: 2.5, tone: 'unknown' }),
					rtD: angle(LA[0], 400, 90, 180, { r: 16, tone: 'ink' }),
					hl: text(LA[0] - 12, 250, 'h', { size: 20, tone: 'unknown', anchor: 'end' }),
					areaP: panel(
						410,
						60,
						370,
						[
							'area = ½ × base × height',
							'height = b sin C',
							'area = ½ab sin C',
							'= ½ × 500 × 800 × sin 60° ≈ 173 205 m²'
						],
						{ size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Name sides by the angle they face: a opposite A, and so on.</li><li>Sine rule: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$. Use it with a side and its facing angle.</li><li>Ambiguous case: when finding an angle with the sine rule, also check 180° minus it.</li><li>Cosine rule: $c^2 = a^2 + b^2 - 2ab\\cos C$. Use it with two sides and the angle between, or three sides.</li><li>Area = ½ab sin C, with C the angle between sides a and b.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: inverse trig functions, which turn a ratio back into an angle.'
			},
			changes: ['+ formula list'],
			metrics: { sideC: '700 m', angC: '60°', area: '173 205 m²' },
			scene: {
				entities: {
					...lakeTri('700 m', 'result'),
					rules: panel(
						410,
						60,
						370,
						[
							'Sine rule: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$',
							'Cosine rule: $c^2 = a^2 + b^2 - 2ab\\cos C$',
							'Area $= \\frac{1}{2}ab\\sin C$'
						],
						{ size: 17, title: 'Any triangle' }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In a triangle, a = 5, b = 8 and the angle between them is C = 60°. How long is side c?',
			answer: 7,
			explain:
				'$c^2 = 25 + 64 - 2 \\times 5 \\times 8 \\times \\cos 60° = 89 - 40 = 49$, so $c = 7$.'
		},
		{
			kind: 'number',
			question:
				'Two sides of a triangle are 6 cm and 10 cm, with an angle of 30° between them. What is the area?',
			answer: 15,
			unit: 'cm²',
			explain:
				'Area $= \\frac{1}{2} \\times 6 \\times 10 \\times \\sin 30° = 30 \\times \\frac{1}{2} = 15$ cm².'
		},
		{
			kind: 'choice',
			question: 'You know angles A = 40° and B = 75°, and side a. To find side b, use…',
			choices: [
				{ text: 'the cosine rule' },
				{ text: 'the sine rule', correct: true },
				{ text: 'Pythagoras' }
			],
			explain:
				'You have a side with its facing angle (a and A) and the angle facing b, so $\\frac{b}{\\sin B} = \\frac{a}{\\sin A}$ gives b.'
		}
	]
};

export default lesson;
