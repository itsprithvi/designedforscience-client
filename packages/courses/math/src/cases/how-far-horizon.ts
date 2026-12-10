import type { Entity } from '@dfs/engine';
import { angle, circle, counter, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/how-far-horizon.md
 * Diagram (not to scale): Earth centre C = (205, 385), radius 180, cut off at
 * the bottom of the stage. You stand
 * at P, straight above the top of the Earth, `hs` scene units up. The
 * horizon T is where the tangent from P touches the circle:
 * angle TCP = acos(r / (r + hs)). Ids (earth, tower, you, sight, …) stay the
 * same from step 2 to step 8 so the tower grows and the tangent swings.
 */

type Entities = Record<string, Entity>;

const R_M = 6371000;
const CX = 205;
const CY = 385;
const RAD = 180;
/** The Earth is cut off at the bottom of the stage (y ≤ 430). */
const CUT = (Math.asin((430 - CY) / RAD) * 180) / Math.PI;

/** Real distance to the horizon in km for eye height h metres. */
const horizonKm = (h: number) => Math.sqrt(2 * R_M * h + h * h) / 1000;

/** Points round a circle, from angle a0 to a1 (degrees, anticlockwise, y up). */
function arcPts(cx: number, cy: number, r: number, a0: number, a1: number, n = 60): number[] {
	const out: number[] = [];
	for (let i = 0; i <= n; i++) {
		const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
		out.push(cx + r * Math.cos(a), cy - r * Math.sin(a));
	}
	return out;
}

/** Scene direction from (x0, y0) to (x1, y1), in degrees anticlockwise (y up). */
const dirDeg = (x0: number, y0: number, x1: number, y1: number) =>
	(Math.atan2(-(y1 - y0), x1 - x0) * 180) / Math.PI;

interface DiagramOpts {
	/** Triangle (radii, labels, right angle). */
	triangle?: boolean;
	/** Text for the d label. */
	dLabel?: string;
	dTone?: 'unknown' | 'result' | 'accent';
	/** Text for the h label. */
	hLabel?: string;
}

/** The Earth, a tower of scene height hs with you on top, and the tangent. */
function diagram(hs: number, o: DiagramOpts = {}): Entities {
	const top = CY - RAD;
	const py = top - hs;
	const D = RAD + hs;
	const th = Math.acos(RAD / D);
	const tx = CX + RAD * Math.sin(th);
	const ty = CY - RAD * Math.cos(th);
	// The line of sight from P through T, carried on a little past T.
	const len = Math.hypot(tx - CX, ty - py);
	const ex = tx + ((tx - CX) / len) * 60;
	const ey = ty + ((ty - py) / len) * 60;
	const out: Entities = {
		earth: polygon(arcPts(CX, CY, RAD, -CUT, 180 + CUT, 90), {
			tone: 'blue',
			fill: 0.25,
			width: 2
		}),
		land: polygon(
			[...arcPts(CX, CY, RAD, 125, 165, 16), ...arcPts(CX, CY, RAD - 22, 165, 125, 16)],
			{ tone: 'result', fill: 0.35, width: 0 }
		),
		scale: text(450, 415, 'not to scale', { size: 14, tone: 'muted', anchor: 'start' }),
		tower: segment(CX, top, CX, py, { tone: 'ink', width: 5 }),
		you: circle(CX, py, 6, { tone: 'accent', filled: true }),
		youL: text(CX - 12, py - 4, 'you', { size: 16, tone: 'accent', anchor: 'end' }),
		sight: segment(CX, py, tx, ty, { tone: 'accent', width: 3 }),
		past: segment(tx, ty, ex, ey, { tone: 'accent', width: 2, dashed: true }),
		hor: circle(tx, ty, 6, { tone: 'result', filled: true }),
		horL: text(tx + 12, ty + 4, 'horizon', { size: 16, tone: 'result', anchor: 'start' })
	};
	if (o.hLabel)
		out.hL = text(CX - 12, (top + py) / 2 + 2, o.hLabel, { size: 16, anchor: 'end', tone: 'ink' });
	if (o.dLabel)
		out.dL = text((CX + tx) / 2 + 12, (py + ty) / 2 - 12, o.dLabel, {
			size: 18,
			tone: o.dTone ?? 'accent',
			anchor: 'start'
		});
	if (o.triangle) {
		out.cDot = circle(CX, CY, 5, { tone: 'ink', filled: true });
		out.cL = text(CX - 10, CY + 18, 'C', { size: 16, anchor: 'end' });
		out.rad = segment(CX, CY, tx, ty, { tone: 'blue', width: 3 });
		out.radL = text((CX + tx) / 2 + 14, (CY + ty) / 2 + 12, 'R', {
			size: 18,
			tone: 'blue',
			anchor: 'start'
		});
		out.axis = segment(CX, CY, CX, top, { tone: 'teal', width: 3, dashed: true });
		out.axisL = text(CX - 12, (CY + top) / 2, 'R + h', { size: 16, tone: 'teal', anchor: 'end' });
		const toC = dirDeg(tx, ty, CX, CY);
		const toP = dirDeg(tx, ty, CX, py);
		const sweep = (((toC - toP) % 360) + 360) % 360;
		out.right =
			Math.abs(sweep - 90) < 1
				? angle(tx, ty, toP, toC, { r: 22, tone: 'ink' })
				: angle(tx, ty, toC, toP, { r: 22, tone: 'ink' });
	}
	return out;
}

/** Scene tower height for a real eye height (heavily exaggerated, grows slowly). */
const towerFor = (h: number) => 22 + 24 * Math.log10(h / 1.7);

const PLACES: [number, string][] = [
	[1.7, 'on a beach'],
	[10, 'on a 10 m tower'],
	[100, 'on a 100 m cliff'],
	[828, 'on top of the Burj Khalifa'],
	[8849, 'on top of Mount Everest'],
	[10000, 'in a plane']
];

const fmtKm = (km: number) => (km < 100 ? km.toFixed(km < 10 ? 2 : 1) : km.toFixed(1));
const fmtM = (h: number) => (h >= 1000 ? h.toLocaleString('en-US') : String(h));

function heightScene(h: number) {
	const place = PLACES.find(([v]) => Math.abs(v - h) < 1e-6)?.[1] ?? '';
	const d = horizonKm(h);
	return {
		entities: {
			...diagram(towerFor(h), { dLabel: `d ≈ ${fmtKm(d)} km`, dTone: 'result' }),
			info: panel(
				440,
				110,
				330,
				[
					`you are ${place}`,
					`eye height h = ${fmtM(h)} m`,
					`$d = \\sqrt{2Rh + h^2}$`,
					`d ≈ ${fmtKm(d)} km`
				],
				{ highlight: 3 }
			)
		} as Entities,
		metrics: { h: `${fmtM(h)} m`, R: '6,371 km', d: `${fmtKm(d)} km` }
	};
}

/** Step 1: the beach. */
function beach(): Entities {
	// Sea top: a very gentle arc, highest (y 200) in the middle.
	const seaTop = arcPts(400, 2600, 2400, 80.9, 99.1, 40);
	const sea = [...seaTop, 20, 430, 780, 430];
	const hy = 200 + (2400 - Math.sqrt(2400 ** 2 - 250 ** 2));
	return {
		sky: polygon([20, 20, 780, 20, 780, 210, 20, 210], { tone: 'blue', fill: 0.08, width: 0 }),
		sea: polygon(sea, { tone: 'blue', fill: 0.35, width: 2 }),
		sand: polygon([20, 330, 120, 320, 260, 350, 340, 430, 20, 430], {
			tone: 'given',
			fill: 0.45,
			width: 0
		}),
		me: counter(110, 300, { style: 'person', r: 30, tone: 'teal' }),
		look: segment(116, 276, 650, hy, { tone: 'accent', width: 2.5, dashed: true }),
		lookL: text(380, 215, '? km', { size: 26, tone: 'unknown' }),
		mast: segment(650, hy, 650, hy - 70, { tone: 'ink', width: 3 }),
		sail1: polygon([654, hy - 66, 654, hy - 8, 694, hy - 8], { tone: 'muted', fill: 0.6 }),
		sail2: polygon([646, hy - 60, 646, hy - 12, 616, hy - 12], { tone: 'muted', fill: 0.6 }),
		horL: text(700, hy + 24, 'horizon', { size: 16, tone: 'muted' }),
		eyeL: text(150, 250, '1.7 m', { size: 16, tone: 'ink', anchor: 'start' })
	};
}

const TRIANGLE_LINES = ['$d^2 + R^2 = (R + h)^2$'];
const EXPAND_LINES = [
	'$d^2 + R^2 = (R + h)^2$',
	'$(R + h)^2 = R^2 + 2Rh + h^2$',
	'$d^2 = 2Rh + h^2$',
	'$R = 6371000$ m, $h = 1.7$ m',
	'$d^2 = 21661400 + 2.89$',
	'$d \\approx 4654$ m $\\approx 4.65$ km'
];

const caseStudy: CaseStudyInput = {
	category: 'space',
	uses: ['pythagoras-theorem', 'squares-cubes-and-roots', 'expanding-brackets'],
	lesson: {
		id: 'how-far-horizon',
		title: 'How far away is the horizon?',
		summary:
			'Stand on a beach and the sea seems to end about 4.65 km away. Find out why, with one right triangle and the size of the Earth.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		metrics: [
			{ key: 'h', label: 'Eye height' },
			{ key: 'R', label: 'Earth' },
			{ key: 'd', label: 'Horizon' }
		],
		steps: [
			{
				short: 'The beach',
				chapter: 'problem',
				title: 'Where does the sea end?',
				body: [
					'You stand on a beach and look out to sea. Your eyes are about 1.7 m above the water. Far away, the sea seems to end at a line called the <b>horizon</b>.',
					'Out there, a ship shows only its mast and sails. Its hull is hidden. How far away is the horizon?'
				],
				changes: [
					'+ beach and sea',
					'+ you',
					'+ line of sight "? km"',
					"+ ship's mast on the horizon"
				],
				metrics: { h: '1.7 m', R: '?', d: '?' },
				scene: { entities: beach() }
			},
			{
				short: 'The curve',
				chapter: 'explore',
				title: 'The sea curves away',
				body: [
					"The Earth is a ball, so the sea is curved. Your line of sight skims the sea and touches it at one point: the horizon. Beyond it, the sea curves away below your line of sight. That is why the ship's hull is hidden.",
					'A straight line that touches a circle at exactly one point is called a <b>tangent</b>.'
				],
				callout: {
					kind: 'concept',
					text: 'A tangent always makes a right angle (90°) with the radius at that point. The radius is the line from the centre to the edge.'
				},
				changes: [
					'− beach scene',
					'+ the Earth (not to scale)',
					'+ you on a tower',
					'+ line of sight touching at the horizon'
				],
				metrics: { h: '1.7 m', R: '?', d: '?' },
				scene: {
					entities: {
						...diagram(22),
						note: text(600, 200, 'A tangent touches a circle at one point.', {
							size: 18,
							w: 300
						})
					}
				}
			},
			{
				short: 'The triangle',
				chapter: 'derive',
				title: 'A right triangle hides in the picture',
				body: [
					'Join the centre of the Earth, C, to the horizon point T and to you. You get a triangle with a <b>right angle at T</b>, because the line of sight is a tangent.',
					"Its sides are the radius $R$, the distance $d$ to the horizon, and $R + h$, where $h$ is your height above the sea. The longest side, $R + h$, is opposite the right angle. Pythagoras' theorem says $d^2 + R^2 = (R + h)^2$."
				],
				callout: {
					kind: 'insight',
					text: "The Earth's radius is about 6,371 km. It was first measured with shadows more than 2,000 years ago."
				},
				changes: [
					'+ radius CT',
					'+ line from C to you',
					'+ right-angle mark',
					'+ side labels',
					'+ panel'
				],
				metrics: { h: '1.7 m', R: '6,371 km', d: '?' },
				scene: {
					entities: {
						...diagram(40, { triangle: true, dLabel: 'd', hLabel: 'h' }),
						calc: panel(440, 120, 330, TRIANGLE_LINES, { size: 22, lineH: 48 })
					}
				}
			},
			{
				short: 'Expand',
				chapter: 'derive',
				title: 'Open the brackets',
				body: [
					'Expand the brackets: $(R + h)^2 = R^2 + 2Rh + h^2$. Take $R^2$ from both sides and you are left with $d^2 = 2Rh + h^2$.',
					'Use metres for both: $R$ = 6,371,000 m and $h$ = 1.7 m. Then $d^2 = 21{,}661{,}400 + 2.89$, so $d = \\sqrt{21{,}661{,}402.89} \\approx 4{,}654$ m. The horizon is only about <b>4.65 km</b> away.'
				],
				callout: {
					kind: 'warn',
					text: 'Put $R$ and $h$ in the same unit. If you write $R$ = 6,371 (km) next to $h$ = 1.7 (m), the answer is nonsense.'
				},
				changes: ['~ panel: expand, simplify and work out d', '~ d label → "4.65 km"'],
				metrics: { h: '1.7 m', R: '6,371 km', d: '4.65 km' },
				scene: {
					entities: {
						...diagram(40, { triangle: true, dLabel: '4.65 km', dTone: 'result', hLabel: 'h' }),
						calc: panel(430, 40, 350, EXPAND_LINES, { size: 20, lineH: 46, highlight: 5 })
					}
				}
			},
			{
				short: 'Climb higher',
				chapter: 'predict',
				title: 'From the top of a 100 m cliff',
				body: [
					'From 1.7 m up, the horizon is 4.65 km away. Now you stand on a cliff, with your eyes 100 m above the sea. That is about 59 times higher. How far away is the horizon now?'
				],
				revealBody: [
					'$d = \\sqrt{2 \\times 6{,}371{,}000 \\times 100 + 100^2} \\approx 35{,}696$ m, about <b>35.7 km</b>.',
					'That is about 7.7 times further, not 59 times. 7.7 is about $\\sqrt{59}$: the distance grows like the <b>square root</b> of the height.'
				],
				changes: ['~ tower 1.7 m → cliff 100 m', '~ (after the reveal) d = ? → 35.7 km'],
				metrics: { h: '100 m', R: '6,371 km', d: '?' },
				predict: {
					question: 'From 100 m up, the horizon is about…',
					choices: [
						{ text: '35.7 km', correct: true },
						{
							text: '274 km',
							hint: 'That is 59 × 4.65 km. But d is a square root: 59 times the height does not give 59 times the distance.'
						},
						{
							text: '4.75 km',
							hint: 'Put h = 100 into $d^2 = 2Rh + h^2$. Climbing 100 m adds far more than 100 m of view.'
						}
					]
				},
				scene: { entities: {} },
				live: ({ revealed }) => ({
					scene: {
						entities: {
							...diagram(towerFor(100), {
								dLabel: revealed ? 'd ≈ 35.7 km' : 'd = ?',
								dTone: revealed ? 'result' : 'unknown',
								hLabel: '100 m'
							}),
							calc: panel(
								440,
								120,
								330,
								revealed
									? ['$d^2 = 2Rh + h^2$', '$h = 100$ m', '$d \\approx 35696$ m ≈ 35.7 km']
									: ['$d^2 = 2Rh + h^2$', '$h = 100$ m', '$d = ?$'],
								{ size: 22, lineH: 48 }
							)
						}
					},
					metrics: { h: '100 m', R: '6,371 km', d: revealed ? '35.7 km' : '?' }
				})
			},
			{
				short: 'Go higher',
				chapter: 'explore',
				title: 'From a tower, a mountain, a plane',
				body: [
					'Move the slider to stand in different places: on a beach, a 10 m tower, a 100 m cliff, the top of the Burj Khalifa (828 m), the top of Mount Everest (8,849 m) and a plane at 10 km.',
					'From the Burj Khalifa you can see about 103 km. From a plane at 10 km, about 357 km. Each time the height grows 100 times, the distance grows only 10 times.'
				],
				changes: ['~ tower height follows the slider', '~ panel'],
				metrics: heightScene(100).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'h',
							label: 'eye height (m)',
							min: 1.7,
							max: 10000,
							value: 100,
							snaps: PLACES.map(([v]) => v)
						}
					]
				},
				scene: { entities: heightScene(100).entities },
				live: (vars) => {
					const want = Number(vars.h ?? 100);
					const h = PLACES.reduce(
						(best, [v]) => (Math.abs(v - want) < Math.abs(best - want) ? v : best),
						PLACES[0]![0]
					);
					const s = heightScene(h);
					return { scene: { entities: s.entities }, metrics: s.metrics };
				}
			},
			{
				short: 'A shortcut',
				chapter: 'insight',
				title: '$d \\approx 3.57\\sqrt{h}$',
				body: [
					'$h^2$ is tiny next to $2Rh$ (2.89 against 21,661,400), so you can drop it: $d \\approx \\sqrt{2Rh}$. With $R$ = 6,371 km and $h$ in metres, this becomes $d \\approx 3.57\\sqrt{h}$ km.',
					'Try it: from 100 m, $3.57 \\times \\sqrt{100} = 3.57 \\times 10 = 35.7$ km.'
				],
				callout: {
					kind: 'tip',
					text: 'Air bends light very slightly downwards, so in real life you can usually see a little further than this.'
				},
				changes: ['− diagram', '+ rule', '+ table of heights'],
				metrics: { h: '100 m', R: '6,371 km', d: '35.7 km' },
				scene: {
					entities: {
						rule: text(400, 70, '$d \\approx 3.57\\sqrt{h}$   (h in m, d in km)', {
							size: 28,
							tone: 'result'
						}),
						tbl: table(
							130,
							130,
							[
								['you are…', 'h', 'd'],
								['on a beach', '1.7 m', '4.65 km'],
								['on a 10 m tower', '10 m', '11.3 km'],
								['on a 100 m cliff', '100 m', '35.7 km'],
								['on the Burj Khalifa', '828 m', '102.7 km'],
								['in a plane', '10,000 m', '357 km']
							],
							{ colW: [250, 140, 150], rowH: 44, size: 18, highlightRow: 3 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Your line of sight to the horizon is a tangent, so it meets the radius at a right angle.</li><li>Pythagoras: $d^2 + R^2 = (R + h)^2$. Expand and simplify: $d^2 = 2Rh + h^2$.</li><li>From 1.7 m up the horizon is about 4.65 km away; from 100 m, about 35.7 km.</li><li>Shortcut: $d \\approx 3.57\\sqrt{h}$ km, with h in metres. 100 times higher, only 10 times further.</li></ul>',
					"<b>Maths used:</b> Pythagoras' theorem, squares and square roots, and expanding brackets."
				],
				changes: ['− table', '+ diagram and formula'],
				metrics: { h: '1.7 m', R: '6,371 km', d: '4.65 km' },
				scene: {
					entities: {
						...diagram(40, { triangle: true, dLabel: 'd', hLabel: 'h' }),
						calc: panel(
							440,
							140,
							330,
							['$d^2 + R^2 = (R + h)^2$', '$d^2 = 2Rh + h^2$', '$d \\approx 3.57\\sqrt{h}$ km'],
							{
								size: 22,
								lineH: 48,
								highlight: 1
							}
						)
					}
				}
			}
		]
	}
};

export default caseStudy;
