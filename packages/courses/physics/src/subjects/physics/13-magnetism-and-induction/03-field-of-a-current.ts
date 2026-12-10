import type { Entity, Tone } from '@dfs/engine';
import {
	angle,
	arc,
	axes,
	circle,
	counter,
	line,
	panel,
	plot,
	point,
	polygon,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/03-field-of-a-current.md
 * No physics kit yet: a wire seen end-on is a copper counter with a dot (out of
 * the screen) or a cross (into it), and field rings are closed polygons with
 * arrow heads, as in 06/08-electromagnets. A field into / out of the screen at
 * a point is ⊗ / ⊙ drawn from a circle and two segments or a dot.
 *
 * μ0 = 4π × 10⁻⁷ T m/A. Long wire B = 2 × 10⁻⁷ I/r: 10 A at 2 cm → 1.0 × 10⁻⁴ T.
 * Piece (1 cm, 10 A, 2 cm from the wire): ΔB = 10⁻⁷ × 10 × 0.01 × sinθ / r².
 * Wire counted from −L to L: B = (μ0 I / 2πd) × L/√(L² + d²).
 * Loop 10 A, R = 5 cm → 1.26 × 10⁻⁴ T; coil 50 turns, 2.0 A → 1.26 × 10⁻³ T.
 */

type Entities = Record<string, Entity>;

const r1 = (v: number) => Math.round(v * 10) / 10;
/** Long-wire field in tesla for a current in A and a distance in cm. */
const wireB = (I: number, rCm: number) => (2e-7 * I) / (rCm / 100);
const EARTH = 5e-5;

/** "$1.0 \times 10^{-4}$ T" (two significant figures); "0 T" for no field. */
function sci(x: number, unit = 'T'): string {
	if (Math.abs(x) < 1e-30) return `0 ${unit}`;
	let exp = Math.floor(Math.log10(x));
	let mant = (x / 10 ** exp).toFixed(1);
	if (mant === '10.0') {
		exp += 1;
		mant = '1.0';
	}
	return `$${mant} \\times 10^{${exp}}$ ${unit}`;
}

// ── pieces ──────────────────────────────────────────────────────────────────
type Sense = 'out' | 'in';
/** A wire seen end-on: copper disc with a dot (out of the screen) or a cross (into it). */
function wire(id: string, x: number, y: number, sense: Sense, r = 14): Entities {
	const out: Entities = { [id]: counter(x, y, { r, tone: 'accent' }) };
	if (sense === 'out') out[`${id}Dot`] = counter(x, y, { r: r * 0.28, tone: 'ink' });
	else {
		const d = r * 0.5;
		out[`${id}X1`] = segment(x - d, y - d, x + d, y + d, { width: 3 });
		out[`${id}X2`] = segment(x - d, y + d, x + d, y - d, { width: 3 });
	}
	return out;
}

/** A field ring round (cx, cy): anticlockwise for a current out of the screen. */
function fieldRing(cx: number, cy: number, r: number, sense: Sense) {
	const n = 48;
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(r1(cx + r * Math.cos(a)), r1(cy + (sense === 'out' ? -1 : 1) * r * Math.sin(a)));
	}
	const arrows = new Array<number>(n).fill(0);
	arrows[12] = 1;
	arrows[36] = 1;
	return polygon(pts, { tone: 'blue', fill: 0, width: 1.8, dashed: true, arrows });
}

/** ⊗: a field into the screen at (x, y), radius r. */
function intoScreen(id: string, x: number, y: number, r: number, tone: Tone = 'error'): Entities {
	const k = r * 0.62;
	return {
		[`${id}C`]: circle(x, y, r, { tone }),
		[`${id}A`]: segment(x - k, y - k, x + k, y + k, { tone, width: 3 }),
		[`${id}B`]: segment(x - k, y + k, x + k, y - k, { tone, width: 3 })
	};
}

/** ⊙: a field out of the screen at (x, y), radius r. */
const outOfScreen = (id: string, x: number, y: number, r: number): Entities => ({
	[`${id}C`]: circle(x, y, r, { tone: 'error' }),
	[`${id}D`]: counter(x, y, { r: r * 0.3, tone: 'error' })
});

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, lab?: string) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width: 3, ...(lab ? { label: lab } : {}) });

// ── step 1: the solar wire ──────────────────────────────────────────────────
function problemScene(): Entities {
	return {
		wire: segment(300, 50, 300, 410, { tone: 'accent', width: 6 }),
		wireL: text(300, 32, 'one wire from the solar panels', { size: 15 }),
		cur: arrow(272, 290, 272, 190, 'accent'),
		curL: text(225, 240, 'I = 10 A', { size: 16, tone: 'accent' }),
		P: counter(380, 230, { r: 6, tone: 'ink' }),
		PL: text(380, 208, 'P', { size: 16 }),
		bQ: text(400, 232, 'B = ?', { size: 18, tone: 'unknown', anchor: 'start' }),
		dim: segment(300, 275, 380, 275, { arrow: 'both', width: 2, tone: 'muted' }),
		dimL: text(340, 297, '2.0 cm', { size: 15, tone: 'muted' }),
		work: panel(
			500,
			130,
			272,
			['wire: 10 A, 2.0 cm away', 'Earth’s field: $5.0 \\times 10^{-5}$ T', 'wire’s field: ?'],
			{ title: 'Compare', highlight: 2, size: 16 }
		)
	};
}

// ── step 2: twice as far ────────────────────────────────────────────────────
const W2 = { x: 220, y: 230 };
const U2 = 0.6; // scene units per μT

function twiceScene(revealed: boolean): Entities {
	const b1 = wireB(10, 2) * 1e6 * U2; // 60 units
	return {
		...(revealed
			? {
					ring1: fieldRing(W2.x, W2.y, 80, 'out'),
					ring2: fieldRing(W2.x, W2.y, 160, 'out')
				}
			: {}),
		...wire('w', W2.x, W2.y, 'out'),
		wL: text(W2.x, 410, 'current out of the screen', { size: 15, tone: 'muted' }),
		P: counter(300, W2.y, { r: 6, tone: 'ink' }),
		PL: text(300, 254, 'P₁', { size: 15 }),
		PLd: text(300, 274, '2 cm', { size: 15, tone: 'muted' }),
		bArr: arrow(300, 222, 300, 222 - b1, 'blue', '$B$'),
		P2: counter(380, W2.y, { r: 6, tone: 'ink' }),
		P2L: text(380, 254, 'P₂', { size: 15 }),
		P2Ld: text(380, 274, '4 cm', { size: 15, tone: 'muted' }),
		...(revealed
			? { bArr2: arrow(380, 222, 380, 222 - b1 / 2, 'blue', '$\\tfrac12 B$') }
			: { p2Q: text(380, 196, '?', { size: 22, tone: 'unknown' }) }),
		work: panel(
			480,
			100,
			290,
			revealed
				? ['2 cm away: $B$', '4 cm away: $\\tfrac12 B$', 'twice as far, half the field']
				: ['2 cm away: $B$', '4 cm away: ?'],
			{ title: 'Field of the wire', highlight: revealed ? 2 : 1 }
		)
	};
}

// ── steps 3, 9: probe a long wire ───────────────────────────────────────────
const W3 = { x: 220, y: 230 };
const S3 = 18; // scene units per cm
const U3 = 0.5; // scene units per μT

function probePicture(I: number, rCm: number): Entities {
	const B = wireB(I, rCm);
	const px = W3.x + S3 * rCm;
	const len = B * 1e6 * U3;
	return {
		ring: fieldRing(W3.x, W3.y, S3 * rCm, 'out'),
		...wire('w', W3.x, W3.y, 'out'),
		P: counter(px, W3.y, { r: 5, tone: 'ink' }),
		...(I > 0
			? {
					bArr: arrow(px, W3.y - 6, px, W3.y - 6 - len, 'blue'),
					bL: text(px + 10, r1(W3.y - 6 - len / 2), '$B$', {
						size: 16,
						tone: 'blue',
						anchor: 'start'
					})
				}
			: {})
	};
}

function probeScene(I: number, rCm: number) {
	const B = wireB(I, rCm);
	return {
		scene: {
			entities: {
				...probePicture(I, rCm),
				work: panel(
					450,
					90,
					320,
					[
						`$I =$ ${I} A`,
						`$r =$ ${rCm.toFixed(1)} cm`,
						I > 0 ? `$B = \\dfrac{\\mu_0 I}{2\\pi r} =$ ${sci(B)}` : 'no field',
						`${(B / EARTH).toPrecision(2)} × Earth’s field`
					],
					{ title: 'Field of a long wire, current out', highlight: 2 }
				)
			}
		},
		metrics: { I: `${I} A`, r: `${rCm.toFixed(1)} cm`, B: sci(B) }
	};
}

// ── step 4: one small piece ─────────────────────────────────────────────────
const X4 = 160; // the wire
const P4 = { x: 240, y: 230 }; // 2 cm from the wire, 40 units per cm

function pieceScene(yCm: number) {
	const ys = P4.y - 40 * yCm;
	const rCm = Math.hypot(2, yCm);
	const s = 2 / rCm;
	const theta = Math.round(90 + (Math.atan2(yCm, 2) * 180) / Math.PI);
	const dB = (1e-7 * 10 * 0.01 * s) / (rCm / 100) ** 2;
	const angP = (Math.atan2(-40 * yCm, 80) * 180) / Math.PI;
	return {
		scene: {
			entities: {
				wire: segment(X4, 410, X4, 50, { tone: 'accent', width: 5, arrow: 'end' }),
				wireL: text(178, 415, 'I = 10 A', { size: 16, tone: 'accent', anchor: 'start' }),
				rLine: segment(X4, ys, P4.x, P4.y, { dashed: true, width: 2, label: '$r$' }),
				piece: segment(X4, ys - 20, X4, ys + 20, { tone: 'result', width: 9 }),
				pieceL: text(140, ys, '$\\Delta l$', { size: 16, tone: 'result', anchor: 'end' }),
				th: angle(X4, ys, angP, 90, { r: 26, label: 'θ' }),
				...intoScreen('dB', P4.x, P4.y, Math.max(5, (30 * dB) / 2.5e-5)),
				dBL: text(285, P4.y, '$\\Delta B$ at P', { size: 16, tone: 'error', anchor: 'start' }),
				work: panel(
					470,
					70,
					310,
					[
						'$\\Delta B = \\dfrac{\\mu_0}{4\\pi} \\cdot \\dfrac{I\\,\\Delta l \\sin\\theta}{r^2}$',
						`$r =$ ${rCm.toFixed(1)} cm`,
						`$\\theta = ${theta}^\\circ$, $\\sin\\theta = ${s.toFixed(2)}$`,
						`$\\Delta B =$ ${sci(dB)}`
					],
					{ title: 'One piece, Δl = 1 cm', highlight: 3 }
				)
			}
		},
		metrics: { I: '10 A', r: `${rCm.toFixed(1)} cm`, B: `ΔB = ${sci(dB)}` }
	};
}

// ── step 5: add up the pieces ───────────────────────────────────────────────
const F5: Frame = { x: 80, y: 60, w: 380, h: 300, xmin: 0, xmax: 50, ymin: 0, ymax: 12 };
/** Field (in 10⁻⁵ T) from a wire counted L cm each side of P, 2 cm away, 10 A. */
const partB = (L: number) => (10 * L) / Math.hypot(L, 2);

function sumScene(L: number) {
	const b = partB(L);
	return {
		scene: {
			entities: {
				ax: axes(F5, {
					xstep: 10,
					ystep: 2,
					xlabel: 'wire counted each side (cm)',
					ylabel: 'B (× 10⁻⁵ T)'
				}),
				full: line(F5, 0, 10, {
					dashed: true,
					tone: 'muted',
					label: 'long wire: $\\dfrac{\\mu_0 I}{2\\pi d}$',
					labelAt: 0.45
				}),
				curve: plot(F5, sample(F5, partB, 100), { tone: 'blue' }),
				pt: point(F5, L, b, { tone: 'accent' }),
				work: panel(
					490,
					90,
					290,
					[
						`counted: ${L} cm each side`,
						`$B =$ ${sci(b * 1e-5)}`,
						`${Math.round(b * 10) === 100 ? (b * 10).toFixed(1) : Math.round(b * 10)}% of the long-wire field`
					],
					{ title: 'Adding the pieces', highlight: 2 }
				)
			}
		},
		metrics: { I: '10 A', r: '2.0 cm', B: sci(b * 1e-5) }
	};
}

// ── steps 6, 7: a loop and a flat coil ──────────────────────────────────────
const C6 = { x: 220, y: 235, R: 120 };

function loopPicture(coil: boolean): Entities {
	const out: Entities = {
		loop: circle(C6.x, C6.y, C6.R, { tone: 'accent' }),
		curA: arc(C6.x, C6.y, C6.R, 200, 240, { tone: 'accent', arrow: true }),
		curB: arc(C6.x, C6.y, C6.R, 300, 340, { tone: 'accent', arrow: true }),
		IL: text(C6.x, 390, coil ? '50 turns, I = 2.0 A' : 'I = 10 A', { size: 16, tone: 'accent' })
	};
	if (coil) {
		out.loop2 = circle(C6.x, C6.y, C6.R - 5, { tone: 'accent' });
		out.loop3 = circle(C6.x, C6.y, C6.R + 5, { tone: 'accent' });
	}
	return out;
}

function loopScene(): Entities {
	const a = (80 * Math.PI) / 180;
	const top = C6.y - C6.R;
	return {
		...loopPicture(false),
		piece: segment(
			r1(C6.x + C6.R * Math.cos(a)),
			r1(C6.y - C6.R * Math.sin(a)),
			r1(C6.x - C6.R * Math.cos(a)),
			r1(C6.y - C6.R * Math.sin(a)),
			{ tone: 'result', width: 9 }
		),
		pieceL: text(C6.x, top - 26, '$\\Delta l$', { size: 16, tone: 'result' }),
		rLine: segment(C6.x, top + 4, C6.x, C6.y - 20, { dashed: true, width: 2, label: '$r = R$' }),
		right: angle(C6.x, top + 4, 180, 270, { r: 14 }),
		...outOfScreen('bC', C6.x, C6.y, 16),
		bCL: text(C6.x, C6.y + 40, 'B out of the screen', { size: 15, tone: 'error' }),
		work: panel(
			412,
			60,
			366,
			[
				'every piece: $r = R$, $\\theta = 90°$',
				'$\\Delta B = \\dfrac{\\mu_0}{4\\pi} \\cdot \\dfrac{I\\,\\Delta l}{R^2}$',
				'all out of the screen',
				'add them: $\\sum \\Delta l = 2\\pi R$',
				'$B = \\dfrac{\\mu_0}{4\\pi} \\cdot \\dfrac{I \\times 2\\pi R}{R^2} = \\dfrac{\\mu_0 I}{2R}$',
				'10 A, $R = 5.0$ cm: $B = 1.26 \\times 10^{-4}$ T'
			],
			{ title: 'Centre of a loop', highlight: 5, size: 16 }
		)
	};
}

function coilProblem(revealed: boolean) {
	return {
		scene: {
			entities: {
				...loopPicture(true),
				rLine: segment(C6.x + 20, C6.y, C6.x + C6.R - 5, C6.y, {
					dashed: true,
					width: 2
				}),
				rL: text(282, C6.y - 14, 'R = 5.0 cm', { size: 15 }),
				...outOfScreen('bC', C6.x, C6.y, 16),
				...(revealed
					? {
							bCL: text(C6.x, C6.y + 40, '$1.26 \\times 10^{-3}$ T', {
								size: 15,
								tone: 'error'
							})
						}
					: {}),
				work: panel(
					420,
					90,
					360,
					revealed
						? [
								'$B = \\dfrac{\\mu_0 N I}{2R}$',
								'$B = \\dfrac{(4\\pi \\times 10^{-7})(50)(2.0)}{2 \\times 0.050}$',
								'$B = 1.26 \\times 10^{-3}$ T'
							]
						: ['$B = \\dfrac{\\mu_0 N I}{2R}$', '$B = \\ ?$'],
					{ title: 'Find B at the centre', highlight: revealed ? 2 : 1 }
				)
			}
		},
		metrics: {
			I: '2.0 A',
			r: '5.0 cm (radius)',
			B: revealed ? '$1.26 \\times 10^{-3}$ T' : '?'
		}
	};
}

// ── step 8: a two-wire cable ────────────────────────────────────────────────
function cableScene(): Entities {
	const up = wireB(10, 2.1) * 1e6 * U2; // 57 units
	const down = wireB(10, 1.9) * 1e6 * U2; // 63 units
	return {
		sheath: circle(190, 230, 42, { tone: 'muted', filled: true }),
		...wire('wa', 170, 230, 'out'),
		...wire('wb', 210, 230, 'in'),
		cabL: text(190, 300, 'two-wire cable', { size: 15 }),
		cabL2: text(190, 322, '(gap drawn bigger)', { size: 14, tone: 'muted' }),
		P: counter(430, 230, { r: 5, tone: 'ink' }),
		PL: text(452, 222, 'P', { size: 16, anchor: 'start' }),
		upArr: arrow(418, 224, 418, 224 - up, 'blue'),
		upL: text(408, 196, 'from ⊙', { size: 15, tone: 'blue', anchor: 'end' }),
		dnArr: arrow(442, 236, 442, 236 + down, 'teal'),
		dnL: text(452, 270, 'from ⊗', { size: 15, tone: 'teal', anchor: 'start' }),
		dim: segment(190, 370, 430, 370, { arrow: 'both', width: 2, tone: 'muted' }),
		dimL: text(310, 392, '2.0 cm', { size: 15, tone: 'muted' }),
		work: panel(
			498,
			110,
			280,
			[
				'out-wire: $9.5 \\times 10^{-5}$ T up',
				'in-wire: $1.05 \\times 10^{-4}$ T down',
				'total: $1.0 \\times 10^{-5}$ T'
			],
			{ title: 'At P, 2 cm away', highlight: 2, size: 16 }
		)
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...probePicture(10, 2),
		rules: panel(
			440,
			50,
			340,
			[
				'$\\Delta B = \\dfrac{\\mu_0}{4\\pi} \\cdot \\dfrac{I\\,\\Delta l \\sin\\theta}{r^2}$',
				'Long wire: $B = \\dfrac{\\mu_0 I}{2\\pi r}$',
				'Flat coil: $B = \\dfrac{\\mu_0 N I}{2R}$',
				'Twice as far, half the field',
				'Opposite currents nearly cancel'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const M_DEFAULT = { I: '10 A', r: '2.0 cm', B: sci(wireB(10, 2)) };

const lesson: LessonInput = {
	id: 'field-of-a-current',
	title: 'The magnetic field of a current: Biot–Savart',
	summary:
		'One wire from a rooftop solar panel carries 10 A. Is its magnetic field stronger than Earth’s? Find how strong a current’s field is, piece by piece.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['electromagnets', 'magnetic-force-on-charges'],
	metrics: [
		{ key: 'I', label: 'Current' },
		{ key: 'r', label: 'Distance' },
		{ key: 'B', label: 'Field' }
	],
	goals: [
		{
			text: 'Calculate the field near a long straight wire with $B = \\dfrac{\\mu_0 I}{2\\pi r}$',
			step: 3
		},
		{
			text: 'Use the Biot–Savart law to find the field from one small piece of wire, and add the pieces up',
			step: 5
		},
		{
			text: 'Calculate the field at the centre of a loop or a flat coil, $B = \\dfrac{\\mu_0 N I}{2R}$',
			step: 7
		}
	],
	steps: [
		{
			short: 'A solar cable',
			chapter: 'problem',
			title: 'Can a wire beat Earth’s magnetism?',
			body: [
				'Rooftop solar panels send a direct current (DC) down a cable to the house. On a sunny day one wire carries about 10 A.',
				'You know from the electromagnets lesson that a current makes a magnetic field. Earth’s field is about $5.0 \\times 10^{-5}$ T. <b>Is the wire’s field, 2 cm away, stronger or weaker than Earth’s?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Direct current flows one way all the time, so its field stays steady. A compass can feel it.'
			},
			changes: ['+ a straight wire with 10 A', '+ point P, 2.0 cm away', '+ question B = ?'],
			metrics: { ...M_DEFAULT, B: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Twice as far',
			chapter: 'predict',
			title: 'What happens twice as far away?',
			body: [
				'Now look along the wire, with the current coming out of the screen towards you. The field runs in circles round it.',
				'At 2 cm the field is $B$. <b>What is it at 4 cm, twice as far away?</b>'
			],
			revealBody: [
				'It is <b>half</b>: $\\tfrac12 B$. A long wire’s field falls as $\\dfrac{1}{r}$, not as $\\dfrac{1}{r^2}$.',
				'A single charge’s field spreads out over a sphere. A long wire’s field spreads round circles, whose length only grows as $r$.'
			],
			changes: [
				'~ view along the wire',
				'+ two points, 2 cm and 4 cm away',
				'+ (after you answer) field rings'
			],
			metrics: { I: '10 A', r: '2.0 and 4.0 cm', B: '?' },
			predict: {
				question: 'Twice as far from the wire, the field is…',
				choices: [
					{ text: 'half as strong', correct: true },
					{
						text: 'a quarter as strong, like the force between charges',
						hint: 'A quarter is right for a point charge, whose field spreads over a sphere. A long wire’s field spreads round circles.'
					},
					{
						text: 'just as strong: the field fills the space evenly',
						hint: 'The rings get longer farther out, so the field there is spread thinner.'
					}
				]
			},
			scene: { entities: twiceScene(false) },
			live: ({ revealed }) => ({ scene: { entities: twiceScene(revealed === true) } })
		},
		{
			short: 'Current and distance',
			chapter: 'explore',
			title: 'How strong is a wire’s field?',
			body: [
				'Drag the sliders. Twice the current gives twice the field; twice the distance gives half. The field is $B = \\dfrac{\\mu_0 I}{2\\pi r}$, where <b>$\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A</b> is a fixed number of nature, the permeability of free space.',
				'For the solar wire: $B = \\dfrac{4\\pi \\times 10^{-7} \\times 10}{2\\pi \\times 0.02} = 1.0 \\times 10^{-4}$ T. That is <b>twice</b> Earth’s field: a compass 2 cm away swings round.'
			],
			callout: {
				kind: 'tip',
				text: '$\\dfrac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}$ T m/A, so for a long wire $B = 2 \\times 10^{-7} \\times \\dfrac{I}{r}$, with $r$ in metres.'
			},
			changes: ['− second point', '+ probe on a field ring', '+ current and distance sliders'],
			metrics: probeScene(10, 2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'I', label: 'Current (A)', min: 0, max: 20, step: 2, value: 10 },
					{ key: 'r', label: 'Distance (cm)', min: 1, max: 10, step: 1, value: 2 }
				]
			},
			scene: probeScene(10, 2).scene,
			live: (v) => probeScene(Number(v.I), Number(v.r))
		},
		{
			short: 'One small piece',
			chapter: 'explore',
			title: 'The field from one piece of wire',
			body: [
				'To find the field of any shape of wire, split the wire into tiny pieces. Jean-Baptiste Biot and Félix Savart found the field from one piece of length $\\Delta l$: <b>$\\Delta B = \\dfrac{\\mu_0}{4\\pi} \\cdot \\dfrac{I\\,\\Delta l \\sin\\theta}{r^2}$</b>.',
				'Here $r$ is the distance from the piece to P, and θ is the angle between the current and the line to P. Slide the piece: the one right beside P gives the most, and pieces far away give almost nothing.',
				'The field from every piece points into the screen at P: at right angles to the current and to the line joining them.'
			],
			callout: {
				kind: 'tip',
				text: 'Compare $F = qvB\\sin\\theta$: the same $\\sin\\theta$, the same “at right angles” direction. Pieces in line with P (θ = 0°) add nothing, and $\\sin 135° = \\sin 45°$.'
			},
			changes: ['~ side view again', '+ one small piece and the line to P', '+ piece slider'],
			metrics: pieceScene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'y', label: 'Piece position (cm)', min: -4, max: 4, step: 1, value: 0 }]
			},
			scene: pieceScene(0).scene,
			live: (v) => pieceScene(Number(v.y))
		},
		{
			short: 'Add up the pieces',
			chapter: 'derive',
			title: 'From one piece to a whole wire',
			body: [
				'Now add up the pieces, starting beside P and working outwards. With 2 cm of wire on each side you already have 71% of the field; with 10 cm, 98%.',
				'Adding every tiny piece of a very long wire (adding up tiny pieces like this is what calculus calls an <b>integral</b>) gives exactly <b>$B = \\dfrac{\\mu_0 I}{2\\pi d}$</b>, the rule from step 3. Here that is $1.0 \\times 10^{-4}$ T.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why “long” matters: the wire only needs to be long compared with your distance from it. A few centimetres away, a 1 m wire is as good as an endless one.'
			},
			changes: ['− wire picture', '+ graph of the total field', '+ length slider'],
			metrics: sumScene(2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'L',
						label: 'Wire counted each side (cm)',
						min: 1,
						max: 50,
						value: 2,
						snaps: [1, 2, 4, 10, 20, 50]
					}
				]
			},
			scene: sumScene(2).scene,
			live: (v) => sumScene(Number(v.L))
		},
		{
			short: 'A loop of wire',
			chapter: 'derive',
			title: 'The field at the centre of a loop',
			body: [
				'Bend the wire into a circle of radius $R$. Every piece is the same distance $R$ from the centre, at 90° to the line joining them, and every piece’s field points the same way: <b>out of the screen</b>.',
				'So the pieces just add up. Their lengths add up to $2\\pi R$, which gives <b>$B = \\dfrac{\\mu_0 I}{2R}$</b>. Wind $N$ turns on top of each other and the field is $N$ times bigger: $B = \\dfrac{\\mu_0 N I}{2R}$.'
			],
			callout: {
				kind: 'concept',
				text: 'The right-hand grip rule still works: curl your fingers round with the current, and your thumb points along the field through the middle.'
			},
			changes: ['− graph', '+ a circular loop', '+ field out of the screen at the centre'],
			metrics: { I: '10 A', r: '5.0 cm (radius)', B: '$1.26 \\times 10^{-4}$ T' },
			scene: { entities: loopScene() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'A flat coil of 50 turns',
			body: [
				'A flat coil has 50 turns of wire, each of radius 5.0 cm, carrying 2.0 A. What is the field at its centre?'
			],
			revealBody: [
				'$B = \\dfrac{\\mu_0 N I}{2R} = \\dfrac{4\\pi \\times 10^{-7} \\times 50 \\times 2.0}{2 \\times 0.050} = 1.26 \\times 10^{-3}$ T, about 25 times Earth’s field.'
			],
			changes: ['~ loop becomes a coil of 50 turns', '~ (after you answer) the working fills in'],
			metrics: coilProblem(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'B = … × 10⁻³ T',
				answer: 1.26,
				tolerance: 0.05,
				hints: [
					{ values: [0.025], text: 'That is one turn. Multiply by the 50 turns.' },
					{
						values: [0.4],
						text: 'That is the straight-wire rule. At the centre of a loop, use $B = \\dfrac{\\mu_0 N I}{2R}$.'
					},
					{ values: [2.5], text: 'Divide by $2R = 0.10$ m, not by $R$.' }
				],
				otherHint:
					'Work out $4\\pi \\times 10^{-7} \\times 50 \\times 2.0$, then divide by $2 \\times 0.050$ m.'
			},
			scene: coilProblem(false).scene,
			live: ({ revealed }) => coilProblem(revealed === true)
		},
		{
			short: 'Two wires in a cable',
			chapter: 'insight',
			title: 'Why a cable hardly moves a compass',
			body: [
				'A real solar cable has two wires side by side: the current goes out along one and comes back along the other. At P, their fields point in <b>opposite directions</b>.',
				'The nearer wire wins, but only just. The total is $1.0 \\times 10^{-5}$ T: a tenth of one wire’s field, and a fifth of Earth’s.'
			],
			callout: {
				kind: 'warn',
				text: 'A big current in a cable does not mean a big field around it. Its two wires carry opposite currents, so their fields nearly cancel. To feel a current’s field, hold the compass by one wire on its own.'
			},
			changes: ['− coil', '+ a two-wire cable, end-on', '+ two opposite field arrows at P'],
			metrics: { I: '10 A', r: '2.0 cm', B: '$1.0 \\times 10^{-5}$ T' },
			scene: { entities: cableScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Biot–Savart: each small piece gives $\\Delta B = \\dfrac{\\mu_0}{4\\pi} \\cdot \\dfrac{I\\,\\Delta l \\sin\\theta}{r^2}$, at right angles to the piece and to $r$.</li><li>Add up all the pieces to get the field of any wire.</li><li>Long straight wire: <b>$B = \\dfrac{\\mu_0 I}{2\\pi r}$</b>. Twice as far, half the field.</li><li>Centre of a flat coil: <b>$B = \\dfrac{\\mu_0 N I}{2R}$</b>.</li><li>$\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: adding up pieces is hard work. Ampère’s law finds these fields in one line, and gives the field inside a long coil.'
			},
			changes: ['− cable', '+ recap card'],
			metrics: M_DEFAULT,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A long straight wire carries 6.0 A. What is the magnetic field 4.0 cm from it?',
			answer: 30,
			tolerance: 0.5,
			unit: 'μT',
			explain:
				'$B = \\dfrac{\\mu_0 I}{2\\pi r} = 2 \\times 10^{-7} \\times \\dfrac{6.0}{0.040} = 3.0 \\times 10^{-5}$ T $= 30$ μT.'
		},
		{
			kind: 'choice',
			question:
				'A flat coil’s number of turns is doubled and so is its radius, with the same current. The field at its centre…',
			choices: [
				{ text: 'doubles' },
				{ text: 'halves' },
				{ text: 'stays the same', correct: true },
				{ text: 'becomes four times as big' }
			],
			explain:
				'$B = \\mu_0 N I/(2R)$: doubling $N$ doubles it, doubling $R$ halves it, so the two cancel.'
		},
		{
			kind: 'choice',
			question:
				'A point lies straight ahead of a short piece of wire, on the line along which the current flows. That piece’s contribution to the field there is…',
			choices: [
				{ text: 'zero', correct: true },
				{ text: 'the largest it can be' },
				{ text: 'half its largest value' },
				{ text: 'along the wire' }
			],
			explain:
				'Biot–Savart has $\\sin\\theta$, and here $\\theta = 0$, so that piece adds nothing at that point.'
		}
	]
};

export default lesson;
