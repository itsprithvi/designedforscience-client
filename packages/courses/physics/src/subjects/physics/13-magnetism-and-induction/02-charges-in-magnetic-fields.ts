import type { Entity, Tone } from '@dfs/engine';
import { arc, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/02-charges-in-magnetic-fields.md
 * Drawn like 01-magnetic-force-on-charges: the field into the screen is a faint
 * box of "×" marks kept clear of the path; the proton is a counter with "+".
 * The cyclotron's dees are half-disc polygons; the path is arc semicircles
 * joined by short gap segments. The helix is an open polygon seen from the side.
 * Stable ids: p (the proton), vArr, fArr, path, rad, box, boxL, crosses x<i>_<j>.
 *
 * r = mv/qB (q = 1.60 × 10⁻¹⁹ C, m = 1.67 × 10⁻²⁷ kg): 2.0 × 10⁶ m/s, 0.50 T → 4.175 cm.
 * T = 2πm/qB = 1.31 × 10⁻⁷ s, f = 7.6 MHz. Cyclotron: 20 kV per crossing,
 * v = √(2nqV/m), r = 4.09√n cm. Exit at R = 0.50 m: v = qBR/m = 2.4 × 10⁷ m/s.
 */

type Entities = Record<string, Entity>;

const Q = 1.6e-19;
const M = 1.67e-27;
/** Radius in cm for a speed in units of 10⁶ m/s and a field in tesla. */
const radiusCm = (v6: number, B: number) => ((M * v6 * 1e6) / (Q * B)) * 100;
const SC = 20; // scene units per cm (steps 1–5, 9)
const V_UNIT = 25; // scene units per 10⁶ m/s

const speed = (v6: number) => `$${v6.toFixed(1)} \\times 10^{6}$ m/s`;
const tesla = (B: number) => `${B.toFixed(2)} T`;
const cm = (x: number) => `${x.toFixed(1)} cm`;
const T_STR = '$1.31 \\times 10^{-7}$ s';

// ── pieces ──────────────────────────────────────────────────────────────────

/** The field into the screen: a faint box with "×" marks every 60 units, clear of `clear`. */
function fieldIn(
	x0: number,
	y0: number,
	x1: number,
	y1: number,
	clear: (x: number, y: number) => boolean,
	label?: string
): Entities {
	const out: Entities = {
		box: rect(x0, y0, x1 - x0, y1 - y0, { tone: 'blue', fill: 0.06 })
	};
	if (label) out.boxL = text((x0 + x1) / 2, y0 - 16, label, { size: 16, tone: 'blue' });
	for (let i = 0; x0 + 30 + i * 60 < x1 - 10; i++)
		for (let j = 0; y0 + 30 + j * 60 < y1 - 10; j++) {
			const x = x0 + 30 + i * 60;
			const y = y0 + 30 + j * 60;
			if (!clear(x, y)) out[`x${i}_${j}`] = text(x, y, '×', { size: 20, tone: 'muted' });
		}
	return out;
}

/** True if (x, y) is within `m` of the segment from (ax, ay) to (bx, by). */
function nearSeg(x: number, y: number, ax: number, ay: number, bx: number, by: number, m: number) {
	const dx = bx - ax;
	const dy = by - ay;
	const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
	return Math.hypot(x - ax - t * dx, y - ay - t * dy) < m;
}
const near = (x: number, y: number, cx: number, cy: number, r: number) =>
	Math.hypot(x - cx, y - cy) < r;
/** True if (x, y) is within `m` of the circle round (cx, cy) of radius r. */
const onRing = (x: number, y: number, cx: number, cy: number, r: number, m: number) =>
	Math.abs(Math.hypot(x - cx, y - cy) - r) < m;

const particle = (x: number, y: number, r = 14, alpha = 1) =>
	counter(x, y, { r, tone: 'accent', text: '+', alpha });

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, lab?: string) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width: 3, ...(lab ? { label: lab } : {}) });

const BOX_LABEL = (B: number) => `B = ${tesla(B)}, into the screen`;

// ── step 1: the question ────────────────────────────────────────────────────
function problemScene(): Entities {
	const c = { x: 300, y: 311.5, r: 83.5 };
	const clear = (x: number, y: number) =>
		near(x, y, 300, 395, 40) ||
		nearSeg(x, y, 300, 395, 400, 395, 24) ||
		onRing(x, y, c.x, c.y, c.r, 22) ||
		nearSeg(x, y, c.x, c.y, c.x + c.r, c.y, 24) ||
		near(x, y, c.x + c.r / 2, c.y - 18, 22);
	return {
		...fieldIn(160, 50, 560, 420, clear, BOX_LABEL(0.5)),
		src: rect(30, 375, 80, 40, { tone: 'accent', fill: 0.3 }),
		srcL: text(70, 357, 'proton source', { size: 15 }),
		beam: segment(110, 395, 282, 395, { dashed: true, tone: 'muted', width: 2 }),
		path: circle(c.x, c.y, c.r, { tone: 'accent', dashed: true }),
		rad: segment(c.x, c.y, c.x + c.r, c.y, { tone: 'unknown', width: 2, label: '$r$' }),
		p: particle(300, 395),
		vArr: arrow(318, 395, 390, 395, 'blue', '$v$'),
		q1: text(670, 180, 'radius r = ?', { size: 18, tone: 'unknown' }),
		q2: text(670, 220, 'one lap takes T = ?', { size: 18, tone: 'unknown' })
	};
}

// ── steps 2, 3, 9: one circle in the field box on the left ──────────────────
const P = { x: 240, y: 395 };

function leftScene(v6: number, B: number, force: boolean): Entities {
	const rU = radiusCm(v6, B) * SC;
	const c = { x: P.x, y: P.y - rU };
	const vl = v6 * V_UNIT;
	const clear = (x: number, y: number) =>
		near(x, y, P.x, P.y, 40) ||
		nearSeg(x, y, P.x, P.y, P.x + 18 + vl + 10, P.y, 24) ||
		onRing(x, y, c.x, c.y, rU, 22) ||
		nearSeg(x, y, c.x, c.y, c.x + rU, c.y, 24) ||
		near(x, y, c.x + rU / 2, c.y - 18, 22) ||
		(force && nearSeg(x, y, P.x, P.y, P.x, 330, 26));
	return {
		...fieldIn(40, 50, 440, 420, clear, BOX_LABEL(B)),
		path: circle(c.x, c.y, rU, { tone: 'accent', dashed: true }),
		rad: segment(c.x, c.y, c.x + rU, c.y, { tone: 'ink', width: 2, label: '$r$' }),
		p: particle(P.x, P.y),
		vArr: arrow(P.x + 18, P.y, P.x + 18 + vl, P.y, 'blue', '$v$'),
		...(force ? { fArr: arrow(P.x, P.y - 18, P.x, 340, 'error', '$F$') } : {})
	};
}

function sizeScene(v6: number, B: number) {
	const r = radiusCm(v6, B);
	return {
		scene: {
			entities: {
				...leftScene(v6, B, false),
				work: panel(
					460,
					100,
					320,
					[`$v =$ ${speed(v6)}`, `$B =$ ${tesla(B)}`, `$r = \\dfrac{mv}{qB} =$ ${cm(r)}`],
					{ title: 'Radius of the circle', highlight: 2 }
				)
			}
		},
		metrics: { v: speed(v6), B: tesla(B), r: cm(r), T: '?' }
	};
}

// ── steps 4, 5: two protons, two circles ────────────────────────────────────
const SLOW = { x: 240, y: 311.5, r: 83.5 };
const FAST = { x: 240, y: 228, r: 167 };

function raceScene(): Entities {
	const clear = (x: number, y: number) =>
		near(x, y, P.x, P.y, 30) ||
		onRing(x, y, SLOW.x, SLOW.y, SLOW.r, 22) ||
		onRing(x, y, FAST.x, FAST.y, FAST.r, 22) ||
		nearSeg(x, y, 323.5, 311.5, 323.5, 243.5, 26) ||
		nearSeg(x, y, 407, 228, 407, 110, 26) ||
		near(x, y, 240, 311.5, 30) ||
		near(x, y, 240, 170, 30);
	return {
		...fieldIn(40, 50, 440, 420, clear, BOX_LABEL(0.5)),
		path: circle(SLOW.x, SLOW.y, SLOW.r, { tone: 'accent', dashed: true }),
		path2: circle(FAST.x, FAST.y, FAST.r, { tone: 'teal', dashed: true }),
		slowL: text(240, 311.5, 'slow', { size: 16, tone: 'accent' }),
		fastL: text(240, 170, 'fast', { size: 16, tone: 'teal' }),
		p: particle(323.5, 311.5),
		vArr: arrow(323.5, 293.5, 323.5, 243.5, 'blue', '$v$'),
		p2: particle(407, 228),
		vArr2: arrow(407, 210, 407, 110, 'blue', '$2v$')
	};
}

function raceProblem(revealed: boolean) {
	return {
		scene: {
			entities: {
				...raceScene(),
				work: panel(
					460,
					80,
					320,
					revealed
						? [
								'slow: $2.0 \\times 10^6$ m/s, $r = 4.2$ cm',
								'fast: $4.0 \\times 10^6$ m/s, $r = 8.4$ cm',
								`slow lap: 26 cm in ${T_STR}`,
								`fast lap: 52 cm in ${T_STR}`
							]
						: [
								'slow: $2.0 \\times 10^6$ m/s, $r = 4.2$ cm',
								'fast: $4.0 \\times 10^6$ m/s, $r = 8.4$ cm',
								'time for one lap: ?'
							],
					{ title: 'One lap each', highlight: revealed ? 3 : 2, size: 16 }
				)
			}
		},
		metrics: {
			v: '$2.0$ and $4.0 \\times 10^{6}$ m/s',
			B: tesla(0.5),
			r: '4.2 and 8.4 cm',
			T: revealed ? T_STR : '?'
		}
	};
}

// ── steps 6, 7: the cyclotron ───────────────────────────────────────────────
const CY = { x: 250, y: 230, R: 175, g: 8, s: 14 };
const V_GAP = 2e4;
/** Speed (m/s) after n kicks of 20 kV. */
const kickSpeed = (n: number) => Math.sqrt((2 * n * Q * V_GAP) / M);

interface Half {
	right: boolean;
	start: number;
	end: number;
	r: number;
}
/** The six half-circles (scene units), centred on the stage vertically. */
const HALVES: Half[] = (() => {
	const out: Half[] = [];
	let y = 0;
	for (let k = 1; k <= 6; k++) {
		const r = radiusCm(kickSpeed(k) / 1e6, 0.5) * CY.s;
		const right = k % 2 === 1;
		const end = right ? y - 2 * r : y + 2 * r;
		out.push({ right, start: y, end, r });
		y = end;
	}
	const ys = out.flatMap((h) => [h.start, h.end]);
	const mid = (Math.min(...ys) + Math.max(...ys)) / 2;
	return out.map((h) => ({ ...h, start: h.start - mid + CY.y, end: h.end - mid + CY.y }));
})();

function dees(): Entities {
	const half = (sign: 1 | -1) => {
		const pts: number[] = [];
		for (let i = 0; i <= 36; i++) {
			const a = -Math.PI / 2 + (Math.PI * i) / 36;
			pts.push(
				Math.round((CY.x + sign * (CY.g + CY.R * Math.cos(a))) * 10) / 10,
				Math.round((CY.y - CY.R * Math.sin(a)) * 10) / 10
			);
		}
		return pts;
	};
	return {
		deeR: polygon(half(1), { tone: 'muted', fill: 0.1, width: 2 }),
		deeL: polygon(half(-1), { tone: 'muted', fill: 0.1, width: 2 }),
		deeRL: text(CY.x + 100, 36, 'dee', { size: 16, tone: 'muted' }),
		deeLL: text(CY.x - 100, 36, 'dee', { size: 16, tone: 'muted' })
	};
}

/** The first n half-circles and gap crossings; the proton at the end unless faint. */
function spiral(n: number, faint: boolean): Entities {
	const out: Entities = {};
	const alpha = faint ? 0.35 : 1;
	HALVES.slice(0, n).forEach((h, i) => {
		out[`cross${i}`] = segment(CY.x - CY.g, h.start, CY.x + CY.g, h.start, {
			tone: 'result',
			width: 3,
			alpha
		});
		out[`half${i}`] = h.right
			? arc(CY.x + CY.g, h.start - h.r, h.r, -90, 90, {
					tone: 'accent',
					arrow: !faint && i === n - 1,
					alpha
				})
			: arc(CY.x - CY.g, h.start + h.r, h.r, 90, 270, {
					tone: 'accent',
					arrow: !faint && i === n - 1,
					alpha
				});
	});
	if (!faint) {
		const last = HALVES[n - 1]!;
		out.p = particle(last.right ? CY.x + CY.g : CY.x - CY.g, last.end, 10);
	}
	return out;
}

function cyclotron(n: number) {
	const v = kickSpeed(n);
	const r = radiusCm(v / 1e6, 0.5);
	// After n half-turns the next crossing goes left (n odd) or right (n even).
	const rightPlus = n % 2 === 1;
	return {
		scene: {
			entities: {
				...dees(),
				...spiral(n, false),
				sgnL: text(42, CY.y, rightPlus ? '−' : '+', {
					size: 26,
					tone: rightPlus ? 'blue' : 'error'
				}),
				sgnR: text(458, CY.y, rightPlus ? '+' : '−', {
					size: 26,
					tone: rightPlus ? 'error' : 'blue'
				}),
				work: panel(
					476,
					70,
					300,
					[
						`gap crossings: ${n}`,
						`energy: $${n} \\times 3.2 \\times 10^{-15}$ J`,
						`speed: ${speed(v / 1e6)}`,
						`radius: ${cm(r)}`,
						'half-lap: $6.6 \\times 10^{-8}$ s'
					],
					{ title: 'B = 0.50 T, 20 kV across the gap', highlight: 4, size: 16 }
				)
			}
		},
		metrics: { v: speed(v / 1e6), B: tesla(0.5), r: cm(r), T: T_STR }
	};
}

function exitProblem(revealed: boolean) {
	return {
		scene: {
			entities: {
				...dees(),
				...spiral(6, true),
				edge: segment(CY.x - CY.g, CY.y, 118, 106, { dashed: true, tone: 'ink', width: 2 }),
				edgeL: text(85, 82, 'R = 0.50 m', { size: 16 }),
				work: panel(
					480,
					90,
					290,
					revealed
						? [
								'$R = \\dfrac{mv}{qB}$, so $v = \\dfrac{qBR}{m}$',
								'$v = \\dfrac{(1.60 \\times 10^{-19})(0.50)(0.50)}{1.67 \\times 10^{-27}}$',
								'$v = 2.4 \\times 10^{7}$ m/s'
							]
						: ['$R = \\dfrac{mv}{qB}$, so $v = \\dfrac{qBR}{m}$', '$v = \\ ?$'],
					{ title: 'Find the exit speed', highlight: revealed ? 2 : 1, size: 16 }
				)
			}
		},
		metrics: {
			v: revealed ? '$2.4 \\times 10^{7}$ m/s' : '?',
			B: tesla(0.5),
			r: '0.50 m',
			T: T_STR
		}
	};
}

// ── step 8: the corkscrew ───────────────────────────────────────────────────
function helixScene(): Entities {
	const pts: number[] = [];
	const x = (t: number) => 50 + 25 * t + 34 * Math.cos(t);
	const y = (t: number) => 230 - 43 * Math.sin(t);
	for (let i = 0; i <= 120; i++) {
		const t = (5 * Math.PI * i) / 120;
		pts.push(Math.round(x(t) * 10) / 10, Math.round(y(t) * 10) / 10);
	}
	const end = { x: x(5 * Math.PI), y: y(5 * Math.PI) };
	const out: Entities = {};
	[70, 130, 330, 390].forEach((ly, i) => {
		out[`fl${i}`] = segment(40, ly, 480, ly, { arrow: 'end', tone: 'blue', width: 2, alpha: 0.45 });
	});
	out.flL = text(492, 70, '$B$', { size: 18, tone: 'blue', anchor: 'start' });
	out.path = polygon(pts, { tone: 'accent', open: true, width: 2.5 });
	out.p = particle(end.x, end.y);
	out.vArr = arrow(end.x + 7, end.y + 12, end.x + 27, end.y + 47, 'blue', '$v$');
	out.pitch = segment(x(0), 290, x(2 * Math.PI), 290, { arrow: 'both', tone: 'ink', width: 2 });
	out.pitchL = text((x(0) + x(2 * Math.PI)) / 2, 312, '13 cm each lap', { size: 15 });
	out.work = panel(
		510,
		110,
		270,
		[
			'along B: $1.0 \\times 10^6$ m/s',
			'across B: $1.7 \\times 10^6$ m/s',
			'circle: $r = 3.6$ cm',
			`lap: ${T_STR}`
		],
		{ title: 'Proton at 60° to B', size: 16 }
	);
	return out;
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...leftScene(2, 0.5, true),
		rules: panel(
			460,
			60,
			320,
			[
				'$r = \\dfrac{mv}{qB}$',
				'$T = \\dfrac{2\\pi m}{qB}$ at any speed',
				'Field turns; gap speeds up',
				'Exit speed $v = \\dfrac{qBR}{m}$',
				'At an angle: a corkscrew'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const M_DEFAULT = { v: speed(2), B: tesla(0.5), r: cm(radiusCm(2, 0.5)), T: T_STR };

const lesson: LessonInput = {
	id: 'charges-in-magnetic-fields',
	title: 'Circling charges: the cyclotron',
	summary:
		'A magnetic field bends a proton into a circle. Find how big the circle is, why every lap takes the same time, and how a cyclotron uses that to make protons fly.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['magnetic-force-on-charges', 'centripetal-force'],
	metrics: [
		{ key: 'v', label: 'Speed' },
		{ key: 'B', label: 'Field' },
		{ key: 'r', label: 'Radius' },
		{ key: 'T', label: 'Lap' }
	],
	goals: [
		{ text: 'Find the radius of a charge’s circle with $r = \\dfrac{mv}{qB}$', step: 2 },
		{ text: 'Show that the time for one lap does not depend on the speed', step: 5 },
		{
			text: 'Explain how a cyclotron speeds protons up, and what sets their final speed',
			step: 7
		}
	],
	steps: [
		{
			short: 'Round and round',
			chapter: 'problem',
			title: 'How big is the circle?',
			body: [
				'In the last lesson a magnetic field bent a proton’s path into a circle. Here the proton again moves at $2.0 \\times 10^6$ m/s, at right angles to a 0.50 T field.',
				'Machines called <b>cyclotrons</b> keep protons racing round circles like this. To build one, you need two numbers: <b>how big is the circle, and how long does one lap take?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Hospitals use cyclotrons to make the tracers for PET scans, which show where a cancer is growing.'
			},
			changes: ['+ proton in a field', '+ circular path', '+ questions r = ?, T = ?'],
			metrics: { ...M_DEFAULT, r: '?', T: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Size of the circle',
			chapter: 'derive',
			title: 'The magnetic push keeps it turning',
			body: [
				'Anything moving in a circle needs a force towards the centre of size $\\dfrac{mv^2}{r}$, the centripetal force. Here the magnetic push $qvB$ does that job.',
				'Set them equal and rearrange: $qvB = \\dfrac{mv^2}{r}$, so <b>$r = \\dfrac{mv}{qB}$</b>. For our proton, $r = 0.042$ m, about 4.2 cm.',
				'Units: $\\text{kg} \\times \\text{m/s} \\div (\\text{C} \\times \\text{T})$. A tesla is a newton per (C × m/s), so this leaves metres.'
			],
			changes: [
				'− source',
				'~ field box moves left',
				'+ force towards the centre',
				'+ the radius worked out'
			],
			metrics: { ...M_DEFAULT, T: '?' },
			scene: {
				entities: {
					...leftScene(2, 0.5, true),
					work: panel(
						460,
						60,
						320,
						[
							'magnetic push = centripetal force',
							'$qvB = \\dfrac{mv^2}{r}$',
							'$r = \\dfrac{mv}{qB}$',
							'$r = \\dfrac{(1.67 \\times 10^{-27})(2.0 \\times 10^{6})}{(1.60 \\times 10^{-19})(0.50)}$',
							'$r = 0.042$ m $= 4.2$ cm'
						],
						{ title: 'Radius of the circle', highlight: 4, size: 16 }
					)
				}
			}
		},
		{
			short: 'Faster, stronger',
			chapter: 'explore',
			title: 'What sets the size of the circle?',
			body: [
				'Drag the sliders. Double the speed and the circle doubles: a faster proton is harder to turn.',
				'Double the field and the circle <b>halves</b>. A stronger field pushes harder, so it bends the path more tightly.'
			],
			callout: {
				kind: 'warn',
				text: 'A stronger field does not make a bigger circle. In $r = \\dfrac{mv}{qB}$, the field is on the bottom: more field, smaller circle.'
			},
			changes: ['− force arrow', '+ speed and field sliders', '~ circle changes size'],
			metrics: sizeScene(2, 0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'v', label: 'Speed (× 10⁶ m/s)', min: 1, max: 4, step: 0.5, value: 2 },
					{ key: 'B', label: 'Field (T)', min: 0.5, max: 1, step: 0.1, value: 0.5 }
				]
			},
			scene: sizeScene(2, 0.5).scene,
			live: (v) => sizeScene(Number(v.v), Number(v.B))
		},
		{
			short: 'Race round',
			chapter: 'predict',
			title: 'Does the faster proton take longer?',
			body: [
				'Two protons go round in the same 0.50 T field. One moves twice as fast as the other, so its circle is twice as big. Which one finishes a lap first?'
			],
			revealBody: [
				'<b>Neither: they take exactly the same time.</b> The fast proton has twice as far to go, but it goes twice as fast.',
				'So every lap in a given field takes $1.31 \\times 10^{-7}$ s, whatever the speed.'
			],
			changes: ['~ (after you answer) the lap times appear'],
			metrics: raceProblem(false).metrics,
			predict: {
				question: 'The fast proton takes…',
				choices: [
					{
						text: 'twice as long: it has twice as far to go',
						hint: 'It does go twice as far. But it also moves twice as fast.'
					},
					{ text: 'the same time as the slow one', correct: true },
					{
						text: 'half as long: it moves twice as fast',
						hint: 'It moves twice as fast, yes. But its circle is twice as big.'
					}
				]
			},
			scene: raceProblem(false).scene,
			live: ({ revealed }) => raceProblem(revealed === true)
		},
		{
			short: 'The lap time',
			chapter: 'derive',
			title: 'Why the speed cancels out',
			body: [
				'One lap is a distance $2\\pi r$, so it takes $T = \\dfrac{2\\pi r}{v}$. Put in $r = \\dfrac{mv}{qB}$, and the $v$ on top cancels the $v$ underneath: <b>$T = \\dfrac{2\\pi m}{qB}$</b>.',
				'The proton makes $f = \\dfrac{1}{T} = 7.6 \\times 10^{6}$ laps every second, 7.6 MHz (megahertz). This lap rate is called the <b>cyclotron frequency</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The lap time depends only on the particle ($m$ and $q$) and the field $B$. Speed it up, and it still keeps the same beat.'
			},
			changes: ['~ panel shows the lap time worked out'],
			metrics: M_DEFAULT,
			scene: {
				entities: {
					...raceScene(),
					work: panel(
						460,
						60,
						320,
						[
							'$T = \\dfrac{2\\pi r}{v}$',
							'$T = \\dfrac{2\\pi}{v} \\times \\dfrac{mv}{qB} = \\dfrac{2\\pi m}{qB}$',
							'$T = \\dfrac{2\\pi (1.67 \\times 10^{-27})}{(1.60 \\times 10^{-19})(0.50)}$',
							`$T =$ ${T_STR}`,
							'$f = \\dfrac{1}{T} = 7.6 \\times 10^{6}$ Hz'
						],
						{ title: 'Time for one lap', highlight: 4, size: 16 }
					)
				}
			}
		},
		{
			short: 'The cyclotron',
			chapter: 'explore',
			title: 'A kick every half-lap',
			body: [
				'A cyclotron has two hollow metal D-shaped boxes, the <b>dees</b>, in a magnetic field. Each time the proton crosses the gap between them, a 20 000 V (20 kV) voltage gives it a kick, and it speeds up.',
				'Inside a dee, the field turns it round. It moves faster, so it swings out on a bigger half-circle, but each half-lap still takes the same time. So a voltage that swings back and forth 7.6 million times a second, once per lap, is always ready to kick it again.'
			],
			callout: {
				kind: 'warn',
				text: 'The magnetic field never speeds the proton up: its push is at right angles to the motion. Only the voltage across the gap does that. The field just brings the proton back to the gap.'
			},
			changes: ['− field box', '+ two dees and a gap', '+ spiral path', '+ crossings slider'],
			metrics: cyclotron(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Gap crossings', min: 1, max: 6, step: 1, value: 1 }]
			},
			scene: cyclotron(1).scene,
			live: (v) => cyclotron(Math.round(Number(v.n)))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How fast do the protons leave?',
			body: [
				'This cyclotron’s dees have a radius of 0.50 m, in a 0.50 T field. The protons leave when their circle reaches the edge. How fast are they going then?'
			],
			revealBody: [
				'$v = \\dfrac{qBR}{m} = \\dfrac{1.60 \\times 10^{-19} \\times 0.50 \\times 0.50}{1.67 \\times 10^{-27}} = 2.4 \\times 10^{7}$ m/s, 8% of the speed of light.',
				'With 20 kV across the gap, that takes about 75 laps, in about 10 microseconds.'
			],
			callout: {
				kind: 'warn',
				text: 'A bigger gap voltage does not make the protons leave faster. They still leave at $\\dfrac{qBR}{m}$, only after fewer laps. To go faster you need a stronger field or bigger dees.'
			},
			changes: ['+ the edge of the dee, R = 0.50 m', '~ (after you answer) the working fills in'],
			metrics: exitProblem(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'v = … × 10⁷ m/s',
				answer: 2.4,
				tolerance: 0.05,
				hints: [
					{
						values: [9.6],
						text: '$R$ goes on the top: $v = \\dfrac{qBR}{m}$, not $\\dfrac{qB}{mR}$.'
					},
					{ values: [4.8], text: 'Check the field: it is 0.50 T, not 1 T.' }
				],
				otherHint:
					'Work out $1.60 \\times 10^{-19} \\times 0.50 \\times 0.50$, then divide by $1.67 \\times 10^{-27}$.'
			},
			scene: exitProblem(false).scene,
			live: ({ revealed }) => exitProblem(revealed === true)
		},
		{
			short: 'At an angle',
			chapter: 'insight',
			title: 'A corkscrew path',
			body: [
				'What if the proton crosses the field at an angle, say 60°? Split its velocity in two. The part along the field feels no push, so it carries on steadily.',
				'The part across the field is bent into a circle, as before. Put the two together and you get a <b>corkscrew</b>, called a helix, wrapped round the field lines.'
			],
			callout: {
				kind: 'insight',
				text: 'Charged particles from the Sun corkscrew along Earth’s field lines down towards the poles. Where they hit the air, it glows: the northern and southern lights.'
			},
			changes: ['− dees', '+ field lines across the screen', '+ corkscrew path'],
			metrics: { ...M_DEFAULT, r: '3.6 cm' },
			scene: { entities: helixScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The magnetic push supplies the centripetal force: $qvB = \\dfrac{mv^2}{r}$.</li><li>Radius: <b>$r = \\dfrac{mv}{qB}$</b>. Faster or heavier, bigger circle; stronger field, smaller circle.</li><li>Time for one lap: <b>$T = \\dfrac{2\\pi m}{qB}$</b>, the same at every speed.</li><li>A cyclotron kicks the proton at the gap every half-lap; the field only turns it. It leaves at $v = \\dfrac{qBR}{m}$.</li><li>Crossing the field at an angle gives a corkscrew.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: where do magnetic fields come from? You find the field made by a current in a wire.'
			},
			changes: ['− corkscrew', '+ recap card'],
			metrics: M_DEFAULT,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A proton ($m = 1.67 \\times 10^{-27}$ kg, $q = 1.6 \\times 10^{-19}$ C) moves at $1.0 \\times 10^6$ m/s across a 0.25 T field. Radius of its circle, in cm to 1 decimal place?',
			answer: 4.2,
			tolerance: 0.06,
			unit: 'cm',
			explain:
				'$r = \\dfrac{mv}{qB} = \\dfrac{1.67 \\times 10^{-27} \\times 1.0 \\times 10^6}{1.6 \\times 10^{-19} \\times 0.25} = 0.042$ m $= 4.2$ cm.'
		},
		{
			kind: 'choice',
			question: 'In a cyclotron the magnetic field is doubled. The time for one lap…',
			choices: [
				{ text: 'doubles' },
				{ text: 'halves', correct: true },
				{ text: 'stays the same, as it never depends on anything' },
				{ text: 'becomes four times as long' }
			],
			explain:
				'$T = 2\\pi m/(qB)$: it does not depend on speed, but it does depend on $B$. Double $B$, half the time.'
		},
		{
			kind: 'choice',
			question:
				'An electron and a proton enter the same field at the same speed. Compared with the proton’s, the electron’s circle is…',
			choices: [
				{ text: 'much smaller, and it curves the opposite way', correct: true },
				{ text: 'much bigger, and it curves the same way' },
				{ text: 'the same size, but it curves the opposite way' },
				{ text: 'much smaller, and it curves the same way' }
			],
			explain:
				'$r = mv/(qB)$ and the electron is about 1800 times lighter, so its circle is far smaller; its negative charge is pushed the other way.'
		}
	]
};

export default lesson;
