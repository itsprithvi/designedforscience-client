import type { Entity } from '@dfs/engine';
import { angle, arc, circle, panel, polygon, rect, sector, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/earth-size-eratosthenes.md
 * Angles in degrees, anticlockwise, y up (as the kit's angle/arc/sector).
 * Step 1 is to scale: Earth centre (400, 1300), radius 1000, Syene at the
 * top, Alexandria 7.2° round (125.7 units of arc). Step 3 draws the angle
 * three times bigger (21.6°) so the Z is visible, and says so. Steps 4–7
 * use a small Earth with true angles.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;
/** Point at angle a (degrees, y up) and distance r from (cx, cy). */
const at = (cx: number, cy: number, r: number, a: number): [number, number] => [
	cx + r * Math.cos(rad(a)),
	cy - r * Math.sin(rad(a))
];

function arcPts(cx: number, cy: number, r: number, a0: number, a1: number, n = 60): number[] {
	const out: number[] = [];
	for (let i = 0; i <= n; i++) out.push(...at(cx, cy, r, a0 + ((a1 - a0) * i) / n));
	return out;
}

const fmt = (v: number, dp = 2) => String(Math.round(v * 10 ** dp) / 10 ** dp);
const km = (v: number) => `${Math.round(v).toLocaleString('en-US')} km`;

/** Step 1: the real-scale view of the two towns. */
function towns(): Entities {
	const E: [number, number] = [400, 1300];
	const R = 1000;
	const ground = [...arcPts(E[0], E[1], R, 67.7, 112.3, 60), 20, 430, 780, 430];
	const [ax, ay] = at(E[0], E[1], R, 97.2);
	const [tx, ty] = at(E[0], E[1], R + 100, 97.2);
	const out: Entities = {
		earth: polygon(ground, { tone: 'given', fill: 0.35, width: 2 }),
		sun: circle(560, 60, 26, { tone: 'given', filled: true }),
		sunL: text(600, 60, 'Sun, very far away', { size: 16, tone: 'muted', anchor: 'start' }),
		well: rect(392, 300, 16, 42, { tone: 'muted', fill: 0.6, width: 1.5 }),
		water: rect(394, 332, 12, 9, { tone: 'blue', fill: 0.9, width: 0 }),
		stick: segment(ax, ay, tx, ty, { tone: 'ink', width: 5 }),
		shadow: segment(ax, ay, tx, ay + 1, { tone: 'ink', width: 4 }),
		sL: text(424, 322, 'Syene: a deep well', { size: 16, anchor: 'start' }),
		aL: text(ax - 14, ay + 26, 'Alexandria: a stick', { size: 16, anchor: 'end' }),
		dist: text(337, 368, '800 km', { size: 20, tone: 'given', bold: true }),
		distArc: arc(E[0], E[1], R - 40, 90, 97.2, { tone: 'ink' }),
		q: text(600, 190, "Earth's circumference = ?", { size: 24, tone: 'unknown' }),
		qL: text(600, 225, '(the distance all the way round)', { size: 16, tone: 'muted' })
	};
	for (let i = 0; i < 8; i++) {
		const [x1, y1] = at(560, 60, 34, i * 45);
		const [x2, y2] = at(560, 60, 44, i * 45);
		out[`glow${i}`] = segment(x1, y1, x2, y2, { tone: 'given', width: 3 });
	}
	[150, 210, tx, 330, 400, 470, 540].forEach((x, i) => {
		const end = x === 400 ? 336 : x === tx ? ty : E[1] - Math.sqrt(R * R - (x - E[0]) ** 2);
		out[`ray${i}`] = segment(x, 115, x, end, { tone: 'given', width: 2, dashed: true });
	});
	return out;
}

/** Step 2: close-ups at noon. Rays in Alexandria come down 7.2° from upright. */
function closeUps(): Entities {
	const G = 330;
	const T: [number, number] = [220, 170];
	const tan = Math.tan(rad(7.2));
	const shadowEnd = T[0] - (G - T[1]) * tan;
	const out: Entities = {
		boxA: rect(30, 40, 360, 380, { tone: 'muted', fill: 0, width: 1.5 }),
		boxS: rect(410, 40, 360, 380, { tone: 'muted', fill: 0, width: 1.5 }),
		titleA: text(210, 66, 'Alexandria, noon', { size: 18, bold: true }),
		titleS: text(590, 66, 'Syene, noon', { size: 18, bold: true }),
		groundA: rect(40, G, 340, 80, { tone: 'given', fill: 0.35, width: 0 }),
		groundS: rect(420, G, 340, 80, { tone: 'given', fill: 0.35, width: 0 }),
		stick: segment(T[0], G, T[0], T[1], { tone: 'ink', width: 5 }),
		shadow: segment(shadowEnd, G, T[0], G, { tone: 'ink', width: 7 }),
		shadowL: text(170, G + 24, 'shadow', { size: 16, anchor: 'end' }),
		ang: angle(T[0], T[1], 262.8, 270, { r: 110, tone: 'accent' }),
		angL: text(T[0] - 38, T[1] + 96, '7.2°', {
			size: 20,
			tone: 'accent',
			anchor: 'end',
			bold: true
		}),
		wellL: segment(570, G, 570, 392, { tone: 'ink', width: 4 }),
		wellR: segment(610, G, 610, 392, { tone: 'ink', width: 4 }),
		water: rect(572, 376, 36, 14, { tone: 'blue', fill: 0.9, width: 0 }),
		pole: segment(700, G, 700, 220, { tone: 'ink', width: 5 }),
		poleL: text(700, G + 24, 'no shadow', { size: 16 })
	};
	// Alexandria rays: parallel, 7.2° from upright, the middle one through the stick's tip.
	[-110, 0, 55, 110].forEach((dx, i) => {
		const x1 = T[0] + dx + (T[1] - 90) * tan;
		const x2 = T[0] + dx - (G - T[1]) * tan;
		out[`rA${i}`] = segment(x1, 90, x2, dx === 0 ? G : G, {
			tone: 'given',
			width: 2,
			dashed: dx !== 0
		});
	});
	[450, 520, 590, 650, 700, 740].forEach((x, i) => {
		out[`rS${i}`] = segment(x, 90, x, x === 590 ? 376 : x === 700 ? 220 : G, {
			tone: 'given',
			width: 2,
			dashed: x !== 590
		});
	});
	return out;
}

/** Step 3 and 8: whole Earth, angle drawn 3× (21.6°), the Z of alternate angles. */
function zDiagram(showCentre: boolean): Entities {
	const C: [number, number] = [240, 296];
	const r = 128;
	const a = 30;
	const S = at(C[0], C[1], r, 90);
	const A = at(C[0], C[1], r, 90 + a);
	const Tp = at(C[0], C[1], r + 70, 90 + a);
	const out: Entities = {
		earth: polygon(arcPts(C[0], C[1], r, 0, 360, 90), { tone: 'blue', fill: 0.22, width: 2 }),
		centre: circle(C[0], C[1], 5, { tone: 'ink', filled: true }),
		centreL: text(C[0] + 12, C[1] + 16, 'centre', { size: 16, anchor: 'start' }),
		wellLine: segment(C[0], C[1], S[0], 36, { tone: 'teal', width: 2.5, dashed: true }),
		wellL: text(S[0] + 10, 46, 'down the well', { size: 16, tone: 'teal', anchor: 'start' }),
		stickLine: segment(C[0], C[1], A[0], A[1], { tone: 'ink', width: 2, dashed: true }),
		stick: segment(A[0], A[1], Tp[0], Tp[1], { tone: 'ink', width: 5 }),
		stickL: text(Tp[0] - 14, Tp[1] + 2, 'stick', { size: 16, anchor: 'end' }),
		ray: segment(Tp[0], 36, Tp[0], A[1] + 4, { tone: 'given', width: 3 }),
		rayL: text(Tp[0] - 12, 46, "Sun's ray", { size: 16, tone: 'given', anchor: 'end' }),
		ray2: segment(330, 36, 330, 196, { tone: 'given', width: 2, dashed: true }),
		angTop: angle(Tp[0], Tp[1], 270, 270 + a, { r: 46, tone: 'accent' }),
		angTopL: text(Tp[0] - 12, Tp[1] + 56, '7.2°', {
			size: 18,
			tone: 'accent',
			anchor: 'end',
			bold: true
		}),
		note: text(600, 410, 'angles drawn bigger than real', { size: 14, tone: 'muted' }),
		z: polygon([Tp[0], A[1] + 4, Tp[0], Tp[1], C[0], C[1], C[0], C[1] - 80], {
			open: true,
			tone: 'accent',
			width: 7,
			alpha: 0.35
		})
	};
	if (showCentre)
		out.angC = angle(C[0], C[1], 90, 90 + a, { r: 56, tone: 'result', label: '7.2°' });
	return out;
}

/** Small true-angle Earth with 50 slices of 7.2°; `filled` slices shaded. */
const SC: [number, number] = [230, 235];
const SR = 160;
function slices(filled: number): Entities {
	const out: Entities = {
		earth: polygon(arcPts(SC[0], SC[1], SR, 0, 360, 100), { tone: 'blue', fill: 0.15, width: 2 })
	};
	for (let i = 0; i < 50; i++) {
		const a = 90 + i * 7.2;
		if (i < filled)
			out[`sl${i}`] = sector(SC[0], SC[1], SR, a, a + 7.2, {
				tone: i === 0 ? 'accent' : i % 2 ? 'given' : 'teal'
			});
		const [x1, y1] = at(SC[0], SC[1], SR, a);
		const [x2, y2] = at(SC[0], SC[1], SR + 10, a);
		out[`tk${i}`] = segment(x1, y1, x2, y2, { tone: 'ink', width: 1.5 });
	}
	out.first = sector(SC[0], SC[1], SR, 90, 97.2, { tone: 'accent' });
	out.firstL = text(SC[0] - 30, SC[1] - SR - 22, '800 km', {
		size: 18,
		tone: 'given',
		anchor: 'end'
	});
	return out;
}

/** Step 6: stick d km from Syene on a true-angle Earth. */
function walk(d: number) {
	const C: [number, number] = [210, 270];
	const r = 150;
	const a = (d / 40000) * 360;
	const A = at(C[0], C[1], r, 90 + a);
	const Tp = at(C[0], C[1], r + 50, 90 + a);
	const n = 360 / a;
	const entities: Entities = {
		earth: polygon(arcPts(C[0], C[1], r, 0, 360, 90), { tone: 'blue', fill: 0.22, width: 2 }),
		centre: circle(C[0], C[1], 5, { tone: 'ink', filled: true }),
		wellLine: segment(C[0], C[1], C[0], C[1] - r - 50, { tone: 'teal', width: 2, dashed: true }),
		sL: text(C[0] + 10, C[1] - r - 40, 'Syene', { size: 16, tone: 'teal', anchor: 'start' }),
		path: arc(C[0], C[1], r, 90, 90 + a, { tone: 'accent' }),
		stickLine: segment(C[0], C[1], A[0], A[1], { tone: 'ink', width: 2, dashed: true }),
		stick: segment(A[0], A[1], Tp[0], Tp[1], { tone: 'ink', width: 5 }),
		ray: segment(Tp[0], 30, Tp[0], A[1], { tone: 'given', width: 3 }),
		angTop: angle(Tp[0], Tp[1], 270, 270 + a, { r: 36, tone: 'accent' }),
		angC: angle(C[0], C[1], 90, 90 + a, { r: 70, tone: 'result', label: `${fmt(a, 1)}°` }),
		info: panel(
			430,
			90,
			340,
			[
				`distance from Syene: ${km(d)}`,
				`shadow angle: ${fmt(a, 1)}°`,
				`$360 \\div ${fmt(a, 1)} = ${fmt(n)}$`,
				`${fmt(n)} × ${km(d)} = 40,000 km`
			],
			{ highlight: 3 }
		)
	};
	return {
		entities,
		metrics: {
			dist: km(d),
			angle: `${fmt(a, 1)}°`,
			part: `1/${fmt(n)}`,
			circ: '40,000 km'
		}
	};
}

const caseStudy: CaseStudyInput = {
	category: 'space',
	uses: [
		'angle-relationships',
		'parallel-lines',
		'proportion-and-unitary-method',
		'circles-and-pi'
	],
	lesson: {
		id: 'earth-size-eratosthenes',
		title: 'Measuring the Earth with a stick',
		summary:
			'More than 2,000 years ago, a stick, a well and one shadow showed that the Earth is about 40,000 km round. Follow the reasoning yourself.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		metrics: [
			{ key: 'dist', label: 'Distance' },
			{ key: 'angle', label: 'Shadow angle' },
			{ key: 'part', label: 'Part of circle' },
			{ key: 'circ', label: 'Circumference' }
		],
		steps: [
			{
				short: 'A stick and a well',
				chapter: 'problem',
				title: 'How big is the Earth?',
				body: [
					'About 2,200 years ago, a scholar called Eratosthenes lived in Alexandria, in Egypt. He wanted to know how far it is all the way round the Earth. He could not travel round it.',
					'He knew that the town of Syene (today Aswan) lies about 800 km south of Alexandria. On one day each year, at noon, sunlight shone straight down a deep well in Syene. How could a well and a stick measure the whole Earth?'
				],
				changes: [
					'+ curved ground',
					'+ Sun and its rays',
					'+ well at Syene',
					'+ stick at Alexandria',
					'+ "circumference = ?"'
				],
				metrics: { dist: '800 km', angle: '?', part: '?', circ: '?' },
				scene: { entities: towns() }
			},
			{
				short: 'Two shadows',
				chapter: 'explore',
				title: 'Noon in two towns',
				body: [
					'At noon on that day, the Sun was straight overhead in Syene. Its light reached the water at the bottom of the well, and upright poles had no shadow.',
					"At the same moment in Alexandria, an upright stick did cast a short shadow. Eratosthenes measured the angle between the stick and the Sun's rays: <b>7.2°</b>."
				],
				callout: {
					kind: 'warn',
					text: 'Measure the shadow angle from the upright stick, not from the ground. Measured from the ground, the same rays make 82.8°.'
				},
				changes: [
					'− view of both towns',
					'+ close-up of Alexandria with stick, shadow and 7.2°',
					'+ close-up of Syene with the well and a pole with no shadow'
				],
				metrics: { dist: '800 km', angle: '7.2°', part: '?', circ: '?' },
				scene: { entities: closeUps() }
			},
			{
				short: 'Parallel rays',
				chapter: 'derive',
				title: 'The same angle at the centre',
				body: [
					'The Sun is so far away that its rays reach the Earth <b>parallel</b>: they all point the same way. The line down the well points at the centre of the Earth. So does the stick, if you carry it on underground.',
					"The Sun's ray at the stick is parallel to the line down the well. The line along the stick crosses both of them, making a Z shape. Angles in the corners of a Z between parallel lines are <b>alternate angles</b>, and they are equal. So the angle at the centre is also <b>7.2°</b>."
				],
				changes: [
					'+ whole Earth (angles drawn bigger)',
					'+ lines to the centre',
					'+ Z shape',
					'+ 7.2° at the centre'
				],
				metrics: { dist: '800 km', angle: '7.2°', part: '?', circ: '?' },
				scene: {
					entities: {
						...zDiagram(true),
						why: panel(
							440,
							110,
							330,
							[
								"Sun's ray ∥ line down the well",
								'the stick line crosses both',
								'Z: alternate angles are equal',
								'angle at the centre = 7.2°'
							],
							{ highlight: 3 }
						)
					}
				}
			},
			{
				short: 'One fiftieth',
				chapter: 'derive',
				title: '7.2° out of 360°',
				body: [
					'A full turn round the centre is 360°. The two towns are 7.2° apart, and $360 \\div 7.2 = 50$. So 50 slices like this one fit round the Earth.',
					'The distance round the edge grows in step with the angle. So the 800 km between the towns is <b>$\\frac{1}{50}$</b> of the way round.'
				],
				callout: {
					kind: 'concept',
					text: 'Arc length and angle are in proportion: twice the angle at the centre means twice the distance round the edge.'
				},
				changes: ['− Z diagram', '+ Earth cut into 50 slices of 7.2°', '+ panel'],
				metrics: { dist: '800 km', angle: '7.2°', part: '1/50', circ: '?' },
				scene: {
					entities: {
						...slices(0),
						calc: panel(428, 120, 350, [
							'$360 \\div 7.2 = 50$',
							'7.2° is $\\frac{1}{50}$ of a turn',
							'800 km is $\\frac{1}{50}$ of the way round'
						])
					}
				}
			},
			{
				short: 'All the way round',
				chapter: 'predict',
				title: 'How far round the Earth?',
				body: [
					'800 km is $\\frac{1}{50}$ of the way round the Earth. How far is it all the way round?'
				],
				revealBody: [
					"50 slices of 800 km each: $50 \\times 800 = $ <b>40,000 km</b>. That is the Earth's <b>circumference</b>, the distance all the way round.",
					'Today, satellites measure about 40,075 km round the equator. A stick, a well and careful thinking came remarkably close.'
				],
				changes: ['~ (after the reveal) all 50 slices fill in', '~ circumference ? → 40,000 km'],
				metrics: { dist: '800 km', angle: '7.2°', part: '1/50', circ: '?' },
				predict: {
					question: 'The Earth is about … all the way round.',
					choices: [
						{ text: '40,000 km', correct: true },
						{
							text: '5,760 km',
							hint: '800 × 7.2 multiplies a distance by an angle. Ask instead: how many 800 km slices fit round the Earth?'
						},
						{
							text: '288,000 km',
							hint: '800 × 360 would be right if each degree were 800 km. But 800 km covers 7.2°.'
						}
					]
				},
				scene: { entities: {} },
				live: ({ revealed }) => ({
					scene: {
						entities: {
							...slices(revealed ? 50 : 0),
							calc: panel(
								440,
								120,
								320,
								revealed
									? ['50 slices of 800 km', '$50 \\times 800 = 40000$', 'about 40,000 km round']
									: ['50 slices of 800 km', 'all the way round = ?'],
								{ highlight: revealed ? 2 : undefined }
							)
						}
					},
					metrics: {
						dist: '800 km',
						angle: '7.2°',
						part: '1/50',
						circ: revealed ? '40,000 km' : '?'
					}
				})
			},
			{
				short: 'Move the stick',
				chapter: 'explore',
				title: 'Any town will do',
				body: [
					'Move the stick further north of Syene. The further away it stands, the bigger its shadow angle. Every 800 km adds 7.2°.',
					'At 4,000 km the angle is 36°, which is $\\frac{1}{10}$ of a turn, and $10 \\times 4000 = 40000$ km again. Every town gives the same Earth.'
				],
				changes: ['− slices', '+ Earth with a stick that moves', '+ panel'],
				metrics: walk(800).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'd',
							label: 'distance north of Syene (km)',
							min: 400,
							max: 4000,
							step: 400,
							value: 800
						}
					]
				},
				scene: { entities: walk(800).entities },
				live: (vars) => {
					const w = walk(Number(vars.d ?? 800));
					return { scene: { entities: w.entities }, metrics: w.metrics };
				}
			},
			{
				short: 'The radius',
				chapter: 'insight',
				title: 'From circumference to radius',
				body: [
					"The circumference of a circle is $2\\pi r$, where $r$ is the radius and $\\pi \\approx 3.14$. So the Earth's radius is about $40000 \\div (2 \\times 3.14) \\approx$ <b>6,366 km</b>.",
					"Today's value is about 6,371 km. From one shadow, Eratosthenes found the size of the whole planet."
				],
				callout: {
					kind: 'tip',
					text: 'You can try this. Two schools far apart north to south measure noon shadows on the same day. The difference between their two angles plays the part of 7.2°.'
				},
				changes: ['− stick', '+ radius', '+ panel'],
				metrics: { dist: '800 km', angle: '7.2°', part: '1/50', circ: '40,000 km' },
				scene: {
					entities: {
						earth: polygon(arcPts(SC[0], SC[1], SR, 0, 360, 100), {
							tone: 'blue',
							fill: 0.22,
							width: 2
						}),
						centre: circle(SC[0], SC[1], 5, { tone: 'ink', filled: true }),
						radius: segment(SC[0], SC[1], SC[0] + SR, SC[1], { tone: 'accent', width: 3 }),
						radiusL: text(SC[0] + SR / 2, SC[1] - 16, 'r = ?', { size: 18, tone: 'accent' }),
						round: text(SC[0], SC[1] + SR + 20, '40,000 km round', { size: 18, tone: 'result' }),
						calc: panel(
							440,
							110,
							320,
							[
								'$C = 2\\pi r$',
								'$r = 40000 \\div (2\\pi)$',
								'$r \\approx 6366$ km',
								'today: about 6,371 km'
							],
							{ highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The Sun\'s rays reach the Earth parallel.</li><li>Alternate angles: the shadow angle at Alexandria equals the angle at the Earth\'s centre, 7.2°.</li><li>7.2° is $\\frac{1}{50}$ of 360°, so 800 km is $\\frac{1}{50}$ of the way round: $50 \\times 800 = 40000$ km.</li><li>Radius: $40000 \\div 2\\pi \\approx 6366$ km.</li></ul>',
					'<b>Maths used:</b> angle relationships and parallel lines (alternate angles), proportion (arc length grows with the angle) and circles and π.'
				],
				changes: ['− radius', '+ Z diagram with the answer'],
				metrics: { dist: '800 km', angle: '7.2°', part: '1/50', circ: '40,000 km' },
				scene: {
					entities: {
						...zDiagram(true),
						calc: panel(
							470,
							120,
							300,
							['$360 \\div 7.2 = 50$', '$50 \\times 800 = 40000$ km', '$r \\approx 6366$ km'],
							{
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
