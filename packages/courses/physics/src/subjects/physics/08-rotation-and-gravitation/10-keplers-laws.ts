import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	polygon,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/10-keplers-laws.md
 * No physics kit yet: orbits are polygons of points on an ellipse with the
 * Sun at the origin (perihelion along +x), positions in time come from
 * Kepler's equation, and the swept wedges are filled polygons.
 * Halley (steps 1, 2, 7): 17 scene units per AU, Sun at (655, 200).
 * Model comet (steps 3–5, 8): a = 4 AU, 45 units per AU, ellipse centre (255, 215).
 * Persistent ids: orbit (always ORBIT_N points, so it morphs), sun, sunL, comet.
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const V1 = 29.78; // km/s, circular speed at 1 AU round the Sun
const speed = (r: number, a: number) => V1 * Math.sqrt(2 / r - 1 / a); // km/s, r and a in AU
const period = (a: number) => a ** 1.5; // years, a in AU

/** Position (AU, Sun at the origin) after t years on an orbit (a, e). */
function at(a: number, e: number, t: number): [number, number] {
	const M = (2 * Math.PI * t) / period(a);
	let E = M;
	for (let i = 0; i < 40; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
	return [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)];
}

const H_A = 17.8; // Halley's comet
const H_E = 0.967;
const H_T = period(H_A); // 75.1 years
const H_FAR = H_A * (1 + H_E); // 35.0 AU
const H_NEAR = H_A * (1 - H_E); // 0.59 AU

const M_A = 4; // the model comet
const M_E = 0.6;
const M_T = period(M_A); // 8 years
const M_NEAR = M_A * (1 - M_E); // 1.6 AU
const M_FAR = M_A * (1 + M_E); // 6.4 AU

const au = (r: number) => `${r.toFixed(r < 10 ? 2 : 1)} AU`;
const au1 = (r: number) => `${r.toFixed(1)} AU`;
const kms = (v: number) => `${v < 1 ? v.toFixed(2) : v.toFixed(1)} km/s`;

// ---- Layout ----
const ORBIT_N = 120;
interface View {
	ox: number; // scene position of the Sun
	oy: number;
	s: number; // scene units per AU
}
const HALLEY: View = { ox: 655, oy: 200, s: 17 };
const MODEL_C = { x: 255, y: 215 }; // centre of the model ellipse
const MS = 45;
const modelView = (e: number): View => ({ ox: MODEL_C.x + e * M_A * MS, oy: MODEL_C.y, s: MS });

const toScene = (v: View, [x, y]: [number, number]): [number, number] => [
	v.ox + x * v.s,
	v.oy - y * v.s
];

function ellipse(v: View, a: number, e: number): number[] {
	const b = a * Math.sqrt(1 - e * e);
	const pts: number[] = [];
	for (let i = 0; i < ORBIT_N; i++) {
		const E = (2 * Math.PI * i) / ORBIT_N;
		pts.push(...toScene(v, [a * (Math.cos(E) - e), b * Math.sin(E)]));
	}
	return pts;
}

function sun(v: View, below = 26): Entities {
	return {
		sun: counter(v.ox, v.oy, { r: 9, tone: 'given' }),
		sunL: text(v.ox, v.oy + below, 'Sun', { size: 15, tone: 'muted', bold: false })
	};
}

// ---- Steps 1, 2, 7: Halley's comet ----
const H_FAR_PT = toScene(HALLEY, [-H_FAR, 0]);

function halley(): Entities {
	return {
		jup: circle(HALLEY.ox, HALLEY.oy, 5.2 * HALLEY.s, { dashed: true, tone: 'muted' }),
		jupL: text(HALLEY.ox, HALLEY.oy - 5.2 * HALLEY.s - 14, 'Jupiter’s orbit', {
			size: 15,
			tone: 'muted',
			bold: false
		}),
		orbit: polygon(ellipse(HALLEY, H_A, H_E), { tone: 'accent', width: 2, fill: 0 }),
		...sun(HALLEY, 42),
		comet: counter(H_FAR_PT[0], H_FAR_PT[1], { r: 6, tone: 'accent' }),
		cometL: text(30, 278, 'Halley’s comet', {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		})
	};
}

function question(): Entities {
	return {
		q1: text(400, 345, 'Why only about 2 of its 75 years', { size: 22, tone: 'unknown' }),
		q2: text(400, 380, 'closer to the Sun than Jupiter?', { size: 22, tone: 'unknown' })
	};
}

/** Where the comet is every 5 years, counted either way from the far end. */
function fiveYearDots(): Entities {
	const out: Entities = {};
	const tFar = H_T / 2;
	for (let k = 1; k <= 7; k++)
		[-1, 1].forEach((side, j) => {
			const [x, y] = toScene(HALLEY, at(H_A, H_E, tFar + side * 5 * k));
			out[`d${k}${j}`] = counter(x, y, { r: 4, tone: 'muted' });
		});
	return out;
}

function guess(revealed: boolean): Entities {
	if (!revealed) return halley();
	return {
		...halley(),
		...fiveYearDots(),
		every: text(360, 95, 'one dot every 5 years', { size: 15, tone: 'muted', bold: false }),
		slow: text(30, 308, `slowest: ${kms(speed(H_FAR, H_A))}`, {
			size: 16,
			tone: 'result',
			anchor: 'start'
		}),
		fast: text(HALLEY.ox, 315, `fastest: ${kms(speed(H_NEAR, H_A))}`, { size: 16, tone: 'result' })
	};
}

// ---- Step 3: ellipses ----
const P_E = (110 * Math.PI) / 180; // where the point P sits on the ellipse

function law1(e: number) {
	const v = modelView(e);
	const b = M_A * Math.sqrt(1 - e * e);
	const [px, py] = toScene(v, [M_A * (Math.cos(P_E) - e), b * Math.sin(P_E)]);
	const fx = MODEL_C.x - e * M_A * MS;
	const out: Entities = {
		orbit: polygon(ellipse(v, M_A, e), { tone: 'accent', width: 2.5, fill: 0 }),
		r1: segment(v.ox, v.oy, px, py, { width: 2, tone: 'teal' }),

		...sun(v),
		P: counter(px, py, { r: 6, tone: 'accent' }),
		r1L: text((v.ox + px) / 2 + 12, (v.oy + py) / 2, '$r_1$', {
			size: 18,
			tone: 'teal',
			anchor: 'start'
		}),

		work: panel(
			480,
			110,
			290,
			[
				`Eccentricity: $e = ${e.toFixed(1)}$`,
				`Closest: ${au1(M_A * (1 - e))}`,
				`Farthest: ${au1(M_A * (1 + e))}`,
				`$r_1 + r_2 = 2a = ${2 * M_A}$ AU`
			],
			{ lineH: 32, size: 17, highlight: 3 }
		)
	};
	if (e > 0.01) {
		out.r2 = segment(fx, v.oy, px, py, { width: 2, tone: 'teal' });
		out.r2L = text((fx + px) / 2 - 12, (v.oy + py) / 2, '$r_2$', {
			size: 18,
			tone: 'teal',
			anchor: 'end'
		});
		out.f2 = counter(fx, v.oy, { r: 4, tone: 'muted' });
		out.f2L = text(fx, v.oy + 24, 'empty focus', { size: 14, tone: 'muted', bold: false });
	}
	return {
		scene: { entities: out },
		metrics: { dist: au1(M_A * (1 - e)), speed: '?', period: '?' }
	};
}

// ---- Step 4: equal areas ----
const MV = modelView(M_E);

function wedge(t0: number, n = 30): number[] {
	const pts = [MV.ox, MV.oy];
	for (let i = 0; i <= n; i++) pts.push(...toScene(MV, at(M_A, M_E, t0 + i / n)));
	return pts;
}

function pathLength(t0: number, n = 200): number {
	let L = 0;
	let prev = at(M_A, M_E, t0);
	for (let i = 1; i <= n; i++) {
		const p = at(M_A, M_E, t0 + i / n);
		L += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
		prev = p;
	}
	return L;
}

const distAt = (t: number) => Math.hypot(...at(M_A, M_E, t));

function law2(year: number) {
	const [cx, cy] = toScene(MV, at(M_A, M_E, year));
	const r = distAt(year);
	const out: Entities = {
		orbit: polygon(ellipse(MV, M_A, M_E), { tone: 'accent', width: 2.5, fill: 0 }),
		...(year > 0 ? { ghost: polygon(wedge(0), { tone: 'muted', fill: 0.15 }) } : {}),
		swept: polygon(wedge(year), { tone: 'teal', fill: 0.4 }),
		...sun(MV),
		comet: counter(cx, cy, { r: 6, tone: 'accent' }),
		work: panel(
			480,
			110,
			290,
			[
				`Year ${year} to year ${year + 1}`,
				`Path that year: ${pathLength(year).toFixed(2)} AU`,
				'Area: $\\tfrac18$ of the ellipse'
			],
			{ lineH: 32, size: 17, highlight: 2 }
		)
	};
	return {
		scene: { entities: out },
		metrics: { dist: au(r), speed: kms(speed(r, M_A)), period: `${M_T} years` }
	};
}

// ---- Step 5: angular momentum ----
const VS = 3; // scene units per km/s
const V_NEAR = speed(M_NEAR, M_A); // 29.8 km/s
const V_FAR = speed(M_FAR, M_A); // 7.45 km/s
const fix2 = (v: number) => (v + 1e-9).toFixed(2);
const V_NEAR_1 = Number(V_NEAR.toFixed(1)); // 29.8, as shown

function law2Why(): Entities {
	const [nx, ny] = toScene(MV, [M_NEAR, 0]);
	const [fx, fy] = toScene(MV, [-M_FAR, 0]);
	const nLen = V_NEAR * VS;
	const fLen = V_FAR * VS;
	return {
		orbit: polygon(ellipse(MV, M_A, M_E), { tone: 'accent', width: 2.5, fill: 0 }),
		triN: polygon([MV.ox, MV.oy, nx, ny, nx, ny - nLen], { tone: 'teal', fill: 0.4 }),
		triF: polygon([MV.ox, MV.oy, fx, fy, fx, fy + fLen], { tone: 'teal', fill: 0.4 }),
		rN: segment(MV.ox, MV.oy, nx, ny, { width: 2, tone: 'ink' }),
		rF: segment(MV.ox, MV.oy, fx, fy, { width: 2, tone: 'ink' }),
		rNL: text((MV.ox + nx) / 2 + 8, ny + 46, au1(M_NEAR), { size: 15 }),
		rFL: text((MV.ox + fx) / 2, fy - 14, au1(M_FAR), { size: 15 }),
		...sun(MV),
		comet: counter(nx, ny, { r: 6, tone: 'accent' }),
		comet2: counter(fx, fy, { r: 6, tone: 'accent' }),
		vN: segment(nx, ny - 7, nx, ny - nLen, { width: 3, arrow: 'end', tone: 'blue' }),
		vNL: text(nx + 30, ny - nLen - 16, kms(V_NEAR), { size: 15, tone: 'blue', anchor: 'end' }),
		vF: segment(fx, fy + 7, fx, fy + fLen + 4, { width: 3, arrow: 'end', tone: 'blue' }),
		vFL: text(fx, fy + fLen + 26, `${fix2(V_FAR)} km/s`, { size: 15, tone: 'blue' }),
		work: panel(
			490,
			70,
			282,
			[
				'Gravity points at the Sun:',
				'no torque about the Sun,',
				'so $L = mvr$ stays the same',
				'area per second $= \\tfrac12 rv$',
				`$${M_NEAR.toFixed(1)} \\times ${V_NEAR_1} = ${M_FAR.toFixed(1)} \\times ${fix2(V_FAR)} = ${(M_NEAR * V_NEAR_1).toFixed(1)}$`
			],
			{ title: 'Why equal areas', lineH: 30, size: 16, highlight: 4 }
		)
	};
}

// ---- Step 6: T² = a³ ----
const F: Frame = { x: 70, y: 70, w: 290, h: 300, xmin: 0, xmax: 10, ymin: 0, ymax: 30 };
const PLANETS: [name: string, a: string, T: string][] = [
	['Mercury', '0.387', '0.241'],
	['Venus', '0.723', '0.615'],
	['Earth', '1', '1'],
	['Mars', '1.524', '1.881'],
	['Jupiter', '5.20', '11.86'],
	['Saturn', '9.54', '29.46']
];
/** 3 significant figures, but at most 3 decimals and whole numbers above 100. */
function sig3(x: number): string {
	if (x >= 100) return x >= 500 ? Math.round(x).toString() : x.toFixed(1);
	if (x === 1) return '1';
	return x < 1 ? x.toFixed(3) : x.toFixed(2);
}
const shown = (s: string) => (s === '1.524' ? '1.52' : s === '1.881' ? '1.88' : s);

function law3(): Entities {
	const dots = PLANETS.flatMap(([, a, T]) => [Number(a), Number(T)]);
	return {
		ax: axes(F, {
			xstep: 2,
			ystep: 5,
			xlabel: 'average distance $a$ (AU)',
			ylabel: 'time per lap $T$ (years)'
		}),
		curve: plot(
			F,
			sample(F, (a) => a ** 1.5, 60),
			{
				dashed: true,
				tone: 'muted',
				dots
			}
		),
		jupL: text(sx(F, 5.2) + 10, sy(F, 11.86) + 4, 'Jupiter', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		}),
		satL: text(sx(F, 9.54) - 12, sy(F, 29.46) + 6, 'Saturn', {
			size: 15,
			anchor: 'end',
			tone: 'accent'
		}),
		tbl: table(
			400,
			60,
			[
				['Planet', '$a$ (AU)', '$T$ (years)', '$a^3$', '$T^2$'],
				...PLANETS.map(([name, a, T]) => [
					name,
					shown(a),
					shown(T),
					sig3(Number(a) ** 3),
					sig3(Number(T) ** 2)
				])
			],
			{ colW: [86, 74, 90, 56, 56], rowH: 30, size: 15 }
		),
		law: text(581, 320, '$T^2 = a^3$', { size: 30, tone: 'result' }),
		lawL: text(581, 362, '(years and AU)', { size: 15, tone: 'muted', bold: false })
	};
}

// ---- Step 7: Halley's period ----
const H_CENTRE_X = HALLEY.ox - H_A * H_E * HALLEY.s;

function halleyPeriod(revealed: boolean): Entities {
	const a3 = H_A ** 3;
	return {
		...halley(),
		dim: segment(H_FAR_PT[0], 300, H_CENTRE_X, 300, { width: 2, arrow: 'both', tone: 'muted' }),
		dimL: text((H_FAR_PT[0] + H_CENTRE_X) / 2, 322, `$a$ = ${H_A} AU`, { size: 16 }),
		work: panel(
			430,
			300,
			340,
			revealed
				? [
						'$T^2 = a^3$',
						`$T^2 = ${H_A}^3 = ${Math.round(a3 / 10) * 10}$`,
						`$T = \\sqrt{${Math.round(a3 / 10) * 10}} = ${H_T.toFixed(1)}$ years`,
						`1986 + ${Math.round(H_T)} = ${1986 + Math.round(H_T)}`
					]
				: ['$T^2 = a^3$', `$T^2 = ${H_A}^3 = ?$`, '$T = ?$'],
			{ lineH: 28, size: 16, highlight: revealed ? 2 : undefined }
		)
	};
}

const lesson: LessonInput = {
	id: 'keplers-laws',
	title: 'Kepler’s laws of planetary motion',
	summary:
		'Halley’s comet takes 75 years to go round the Sun, yet spends only about 2 of them closer than Jupiter. Three rules explain why.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['orbits-and-escape-velocity', 'angular-momentum'],
	metrics: [
		{ key: 'dist', label: 'From the Sun' },
		{ key: 'speed', label: 'Speed' },
		{ key: 'period', label: 'Time per lap' }
	],
	goals: [
		{ text: 'Describe an orbit as an ellipse with the Sun at one focus', step: 3 },
		{ text: 'See that a line from the Sun sweeps out equal areas in equal times', step: 4 },
		{ text: 'Explain equal areas with angular momentum: $r_p v_p = r_a v_a$', step: 5 },
		{ text: 'Use Kepler’s third law, $T^2 = a^3$ in years and AU', step: 7 }
	],
	steps: [
		{
			short: 'Halley’s comet',
			chapter: 'problem',
			title: 'Why does the comet rush past the Sun?',
			body: [
				'Halley’s comet goes round the Sun once every 75 years. It last swung past the Sun in 1986 and will be back in 2061. Its orbit is a long, thin loop.',
				'Yet it spends only <b>about 2 of those 75 years</b> closer to the Sun than Jupiter. <b>Why does it rush past the Sun and crawl round the far end?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Distances round the Sun are measured in AU (astronomical units). 1 AU is Earth’s distance from the Sun, about 150 million km.'
			},
			changes: [
				'+ the Sun and Jupiter’s orbit',
				'+ Halley’s comet and its orbit',
				'+ the question'
			],
			metrics: { dist: au1(H_FAR), speed: '?', period: '75 years' },
			scene: { entities: { ...halley(), ...question() } }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Where does it move fastest?',
			body: [
				'The comet falls in towards the Sun, swings round it and climbs back out. Where on its orbit does it move fastest?'
			],
			revealBody: [
				'<b>Closest to the Sun.</b> Mark where the comet is every 5 years: far out the dots crowd together, but near the Sun one 5-year gap stretches right past it.',
				'On the way in, gravity pulls it forwards and speeds it up. On the way out, gravity pulls back and slows it down: from 54.5 km/s at the closest point to 0.91 km/s at the far end.'
			],
			changes: [
				'− the question',
				'~ (after you answer) + where the comet is every 5 years',
				'+ its fastest and slowest speeds'
			],
			metrics: { dist: au1(H_FAR), speed: '?', period: '75 years' },
			predict: {
				question: 'Halley’s comet moves fastest…',
				choices: [
					{
						text: 'nowhere: it keeps the same speed all the way round',
						hint: 'On a circle the speed stays the same. On a long loop the comet falls in and climbs out, so its speed changes.'
					},
					{
						text: 'far from the Sun, where gravity holds it back least',
						hint: 'Far out, gravity is weak, but it has been slowing the comet down all the way out. It is moving slowest there.'
					},
					{ text: 'closest to the Sun', correct: true },
					{
						text: 'halfway out, between the two ends',
						hint: 'Gravity keeps speeding it up all the way in, until it swings round the Sun.'
					}
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: guess(true) },
							metrics: {
								dist: au1(H_FAR),
								speed: kms(speed(H_FAR, H_A)),
								period: '75 years'
							}
						}
					: {}
		},
		{
			short: 'Ellipses',
			chapter: 'explore',
			title: 'Law 1: every orbit is an ellipse',
			body: [
				'Kepler’s <b>first law</b>: every planet and comet moves on an <b>ellipse</b> (an oval) with the Sun at one <b>focus</b>. An ellipse has two foci; the sum of the distances from them, $r_1 + r_2$, is the same all the way round.',
				'Drag the slider. The <b>eccentricity</b> $e$ is how far each focus is from the centre, as a fraction of $a$, half the ellipse’s length. At $e = 0$ it is a circle.'
			],
			callout: {
				kind: 'warn',
				text: 'Earth’s orbit has $e = 0.017$, almost a circle, and Earth is closest to the Sun in early January. Seasons come from the tilt of Earth’s axis, not from its distance.'
			},
			changes: [
				'− Halley’s orbit',
				'+ a model comet: $a$ = 4 AU',
				'+ the two foci and $r_1 + r_2$',
				'+ eccentricity slider'
			],
			metrics: law1(M_E).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'e', label: 'Eccentricity $e$', min: 0, max: 0.8, step: 0.2, value: M_E }]
			},
			scene: law1(M_E).scene,
			live: (vars) => law1(Math.round(Number(vars.e) * 5) / 5)
		},
		{
			short: 'Equal areas',
			chapter: 'explore',
			title: 'Law 2: equal areas in equal times',
			body: [
				'This comet takes 8 years to go round. The wedge shows the line from the Sun to the comet sweeping across in one year. Drag the slider to choose which year.',
				'Near the Sun the wedge is short and wide; far out it is long and thin. The path in one year changes from 4.89 AU to 1.63 AU, but the <b>area is always $\\tfrac18$ of the ellipse</b>. That is Kepler’s <b>second law</b>.'
			],
			changes: ['− foci and string', '+ the area swept in one year', '+ year slider'],
			metrics: law2(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'year', label: 'Start of the year', min: 0, max: 7, step: 1, value: 0 }]
			},
			scene: law2(0).scene,
			live: (vars) => law2(Math.round(Number(vars.year)))
		},
		{
			short: 'Why equal areas',
			chapter: 'derive',
			title: 'Angular momentum doesn’t change',
			body: [
				'Gravity always pulls the comet straight towards the Sun, so it has no turning effect about the Sun. <b>No torque means the angular momentum stays the same.</b> At the two ends the velocity is at right angles to $r$, so $L = mvr$.',
				'In a short time $t$ the comet moves $vt$, sweeping a thin triangle of area $\\tfrac12 r\\,vt$. Constant $vr$ means equal areas each second: four times farther, a quarter of the speed.'
			],
			callout: {
				kind: 'insight',
				text: 'Halley’s comet obeys it too: $0.587 \\times 54.5 = 35.0 \\times 0.914 = 32.0$. That is why it rushes past the Sun.'
			},
			changes: [
				'− wedges',
				'+ the comet at its closest and farthest, with velocities',
				'+ the angular-momentum working'
			],
			metrics: { dist: au1(M_NEAR), speed: kms(V_NEAR), period: `${M_T} years` },
			scene: { entities: law2Why() }
		},
		{
			short: 'Bigger orbits',
			chapter: 'derive',
			title: 'Law 3: $T^2 = a^3$',
			body: [
				'Kepler’s <b>third law</b> links the size of an orbit to its time. Look at the table: for every planet, $T^2$ is the same as $a^3$, when $T$ is in years and $a$ (half the ellipse’s length) is in AU.',
				'Why? In the last lesson you found $T^2 = \\dfrac{4\\pi^2}{GM}r^3$ for a circular orbit. The farther out, the slower and the longer the path, so <b>$T^2$ grows as $a^3$</b>. With the Sun’s mass, years and AU, the constant is 1.'
			],
			callout: {
				kind: 'tip',
				text: 'The law holds for ellipses too, using $a$. The model comet ($a$ = 4 AU) takes $\\sqrt{4^3} = \\sqrt{64} = 8$ years.'
			},
			changes: [
				'− the ellipse',
				'+ planets: $T$ against $a$',
				'+ table of $a^3$ and $T^2$',
				'+ $T^2 = a^3$'
			],
			metrics: { dist: '1 AU', speed: kms(V1), period: '1 year' },
			scene: { entities: law3() }
		},
		{
			short: 'When is it back?',
			chapter: 'technique',
			title: 'Find Halley’s period',
			body: [
				'Halley’s orbit is 35.6 AU long, so $a = 17.8$ AU. <b>Use $T^2 = a^3$ to find how many years it takes to go round.</b>'
			],
			revealBody: [
				'$T^2 = 17.8^3 = 5640$, so $T = \\sqrt{5640} = 75.1$ years. Edmond Halley used this kind of reasoning in 1705 to predict the comet’s return, and it came back on time, after he had died.'
			],
			changes: [
				'− graph and table',
				'+ Halley’s orbit with $a$ = 17.8 AU',
				'+ the working, to finish'
			],
			metrics: { dist: au1(H_FAR), speed: kms(speed(H_FAR, H_A)), period: '?' },
			interact: {
				kind: 'input',
				prompt: 'Halley’s comet takes … years to go round.',
				answer: Number(H_T.toFixed(1)),
				tolerance: 0.6,
				hints: [
					{ values: [316.8], text: 'That is $17.8^2$. Cube it: $17.8 \\times 17.8 \\times 17.8$.' },
					{ values: [5640], text: 'That is $T^2$. Take its square root.' },
					{
						values: [4.22],
						text: 'That is $\\sqrt{17.8}$. Cube 17.8 first, then take the square root.'
					}
				],
				otherHint: 'Work out $17.8^3$, then take the square root.'
			},
			scene: { entities: halleyPeriod(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: halleyPeriod(true) },
							metrics: {
								dist: au1(H_FAR),
								speed: kms(speed(H_FAR, H_A)),
								period: `${H_T.toFixed(1)} years`
							}
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Law 1:</b> every orbit is an ellipse with the Sun at one focus. A circle is an ellipse with $e = 0$.</li><li><b>Law 2:</b> the line from the Sun sweeps out equal areas in equal times, so an orbit is fastest closest to the Sun.</li><li>Law 2 is angular momentum staying constant: gravity points at the Sun, so $r_p v_p = r_a v_a$.</li><li><b>Law 3:</b> $T^2 \\propto a^3$; in years and AU round the Sun, $T^2 = a^3$.</li><li>Halley’s comet: $a = 17.8$ AU, so $T = 75.1$ years.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Properties of Matter. Springs, stretching and why some materials snap while others bend.'
			},
			changes: ['− Halley’s orbit', '+ the model orbit', '+ recap card'],
			metrics: { dist: au1(M_NEAR), speed: kms(V_NEAR), period: `${M_T} years` },
			scene: {
				entities: {
					orbit: polygon(ellipse(MV, M_A, M_E), { tone: 'accent', width: 2.5, fill: 0 }),
					swept: polygon(wedge(0), { tone: 'teal', fill: 0.4 }),
					...sun(MV),
					comet: counter(...toScene(MV, [M_NEAR, 0]), { r: 6, tone: 'accent' }),
					rules: panel(
						480,
						110,
						290,
						[
							'1. Ellipse, Sun at a focus',
							'2. Equal areas in equal times',
							'3. $T^2 = a^3$ (years, AU)'
						],
						{ title: 'Kepler’s laws', lineH: 32, size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'The Earth is closest to the Sun in early January. In January, the Earth moves along its orbit…',
			choices: [
				{ text: 'at its slowest' },
				{ text: 'at its fastest', correct: true },
				{ text: 'at the same speed as in July' },
				{ text: 'not at all, for a moment' }
			],
			explain:
				'Kepler’s second law: equal areas in equal times, so a planet moves fastest where it is closest to the Sun.'
		},
		{
			kind: 'number',
			question:
				'A planet has $a = 4$ AU. Using $T^2 = a^3$, how many years does it take to go round the Sun?',
			answer: 8,
			unit: 'years',
			explain: '$T^2 = 4^3 = 64$, so $T = \\sqrt{64} = 8$ years.'
		}
	]
};

export default lesson;
