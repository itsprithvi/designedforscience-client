import type { Entity } from '@dfs/engine';
import { arc, circle, counter, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/09-orbits-and-escape-velocity.md
 * No physics kit yet: Earth is a filled circle, satellites and the cannon are
 * counters, and every path (crashing curve, circle, ellipse, escape parabola)
 * is an open polygon of points worked out here from the conic
 * r(θ) = r0 q² / (1 + (q² − 1) cos θ), q = launch speed ÷ circular speed.
 * Persistent ids: earth, earthL, orbit, sat, satL, vel, velL, grav, gravL, work.
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const G = 6.67e-11;
const M_EARTH = 6.0e24; // kg (as in universal-gravitation)
const R_KM = 6400; // Earth's radius, km
const GM = G * M_EARTH; // 4.00 × 10¹⁴ m³/s²
const G0 = 9.8; // m/s² on the ground
const LEO = 400; // km, the satellite in steps 1–4
const GEO = 35900; // km, geostationary height
const VC = 7.9; // km/s, circular speed at the cannon (Newton's mountain)

const rOf = (h: number) => (R_KM + h) * 1000; // m
const gAt = (h: number) => G0 * (R_KM / (R_KM + h)) ** 2;
const vAt = (h: number) => Math.sqrt(GM / rOf(h)) / 1000; // km/s
const tAt = (h: number) => (2 * Math.PI * rOf(h)) / (vAt(h) * 1000); // s
const V_SURF = Math.sqrt(GM / (R_KM * 1000)) / 1000; // 7.91 km/s
const V_ESC = Math.sqrt((2 * GM) / (R_KM * 1000)) / 1000; // 11.2 km/s

const gText = (h: number) => {
	const g = gAt(h);
	return `${g >= 1 ? g.toFixed(1) : g.toFixed(2)} m/s²`;
};
const vText = (h: number) => `${vAt(h).toFixed(2)} km/s`;
function tText(h: number): string {
	const min = tAt(h) / 60;
	return min < 180 ? `${Math.round(min)} min` : `${(min / 60).toFixed(1)} h`;
}
/** 35900 → "35 900" (a space between thousands, as in the storyboard). */
const spaced = (n: number) =>
	n >= 10000 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, '0')}` : String(n);
const kmText = (h: number) => `${spaced(h)} km`;

// ---- Layout ----
const rad = (d: number) => (d * Math.PI) / 180;
const EX = 200; // big Earth (steps 1–4, 8)
const EY = 235;
const ER = 85;
const ORBIT_R = 110; // drawn orbit at 400 km (heights not to scale)
const SAT_Y = EY - ORBIT_R; // 125

function earth(cx = EX, cy = EY, r = ER): Entities {
	return {
		earth: circle(cx, cy, r, { tone: 'blue', filled: true }),
		earthL: text(cx, cy + 5, 'Earth', { size: r < 40 ? 15 : 18, tone: 'blue' })
	};
}

/** Dashed orbit and the satellite at its top (steps 1, 2, 4, 8). */
function satellite(): Entities {
	return {
		orbit: circle(EX, EY, ORBIT_R, { dashed: true, tone: 'muted' }),
		sat: counter(EX, SAT_Y, { r: 9, tone: 'accent' }),
		satL: text(EX - 14, SAT_Y - 14, 'satellite', { size: 15, anchor: 'end', tone: 'accent' })
	};
}

const LEO_METRICS = { h: kmText(LEO), g: gText(LEO), v: '?', T: '?' };
const LEO_DONE = { h: kmText(LEO), g: gText(LEO), v: vText(LEO), T: tText(LEO) };

const satPanel = () => ({
	work: panel(
		450,
		100,
		320,
		[`Height: ${LEO} km`, `Gravity there: ${gText(LEO)}`, 'Speed needed: ? km/s'],
		{ lineH: 32, size: 17 }
	)
});

// ---- Steps 1–2 ----
function stepOne(): Entities {
	return {
		...earth(),
		...satellite(),
		scale: text(30, 420, 'heights not to scale', {
			size: 14,
			tone: 'muted',
			anchor: 'start',
			bold: false
		}),
		...satPanel(),
		q: text(610, 290, 'Why doesn’t it fall?', { size: 24, tone: 'unknown' })
	};
}

function arrows(velLabel = 'velocity'): Entities {
	return {
		vel: segment(EX + 10, SAT_Y, EX + 100, SAT_Y, { width: 3.5, arrow: 'end', tone: 'blue' }),
		velL: text(EX + 55, SAT_Y - 16, velLabel, {
			size: 16,
			tone: 'blue'
		}),
		grav: segment(EX, SAT_Y + 10, EX, SAT_Y + 62, { width: 3.5, arrow: 'end', tone: 'accent' }),
		gravL: text(EX + 10, SAT_Y + 48, 'gravity', { size: 16, tone: 'accent', anchor: 'start' })
	};
}

function guess(revealed: boolean): Entities {
	const base: Entities = { ...earth(), ...satellite(), ...satPanel() };
	if (!revealed) return base;
	return {
		...base,
		...arrows(),
		straight: segment(EX + 100, SAT_Y, 420, SAT_Y, { width: 2, dashed: true, tone: 'muted' }),
		straightL: text(368, SAT_Y + 22, 'without gravity:', { size: 15, tone: 'muted', bold: false }),
		straightL2: text(368, SAT_Y + 41, 'straight on', { size: 15, tone: 'muted', bold: false })
	};
}

// ---- Step 3: Newton's cannon ----
const R0 = 100; // scene radius of the cannon (on the mountain)
const CANNON_SPEEDS = [3, 5, 7, VC, 9];
const N_PATH = 180;

/** Points of a path launched sideways at r0 with q² = (v / vc)², stopping at radius `stop`. */
function conic(
	cx: number,
	cy: number,
	r0: number,
	q2: number,
	place: (r: number, th: number) => [number, number],
	stop: (r: number, x: number, y: number) => boolean,
	maxDeg = 360
) {
	const k = q2 - 1;
	const pts: number[] = [];
	let end: [number, number] | null = null;
	for (let i = 0; i <= N_PATH; i++) {
		const th = rad((maxDeg * i) / N_PATH);
		const denom = 1 + k * Math.cos(th);
		const r = denom > 0.02 ? (r0 * q2) / denom : Infinity;
		const [x, y] = Number.isFinite(r) ? place(r, th) : [cx, cy];
		if (end || !Number.isFinite(r) || stop(r, x, y)) {
			if (!end) end = pts.length ? [pts[pts.length - 2]!, pts[pts.length - 1]!] : [x, y];
			pts.push(end[0], end[1]); // keep the point count fixed so paths tween
		} else pts.push(x, y);
	}
	return { pts, end };
}

function cannon(v: number) {
	const q2 = (v / VC) ** 2;
	const { pts, end } = conic(
		EX,
		EY,
		R0,
		q2,
		(r, th) => [EX + r * Math.sin(th), EY - r * Math.cos(th)],
		(r) => r < ER
	);
	const fate =
		v < VC - 1e-9
			? 'It falls back to Earth'
			: v < VC + 1e-9
				? 'It goes round in a circle'
				: 'It goes round an oval (an ellipse)';
	const bx = ER * Math.sin(rad(12));
	const by = EY - ER * Math.cos(rad(12));
	const out: Entities = {
		...earth(),
		mountain: polygon([EX - bx, by, EX + bx, by, EX, EY - R0 + 3], { tone: 'muted', fill: 0.5 }),
		path: polygon(pts, { open: true, tone: 'result', width: 3 }),
		gun: counter(EX, EY - R0, { r: 5, tone: 'ink' }),
		gunL: text(EX, EY - R0 - 26, 'a cannon on a mountain above the air', {
			size: 15,
			tone: 'muted',
			bold: false
		}),
		work: panel(450, 120, 320, [`Launch speed: ${v} km/s`, fate], {
			lineH: 32,
			size: 17,
			highlight: 1
		})
	};
	if (end && v < VC - 1e-9) out.land = counter(end[0], end[1], { r: 5, tone: 'error' });
	return { scene: { entities: out }, metrics: { h: '—', g: '—', v: `${v} km/s`, T: '?' } };
}

const nearest = (v: number, list: number[]) =>
	list.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));

// ---- Step 4: the working ----
function derive(): Entities {
	const [rx, ry] = [EX + ER * Math.cos(rad(210)) * 1.29, EY - ORBIT_R * Math.sin(rad(210))];
	return {
		...earth(),
		...satellite(),
		...arrows('$v$'),
		radius: segment(EX, EY, rx, ry, { width: 2, dashed: true, tone: 'ink' }),
		radiusL: text((EX + rx) / 2 - 4, (EY + ry) / 2 - 12, '$r$', { size: 18 }),
		work: panel(
			450,
			60,
			320,
			[
				'Gravity pulls it to the centre:',
				'$\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$',
				'$v = \\sqrt{\\dfrac{GM}{r}}$',
				`$GM = ${(GM / 1e14).toFixed(2)} \\times 10^{14}\\ \\text{m}^3/\\text{s}^2$`,
				`$r = ${R_KM} + ${LEO} = ${R_KM + LEO}$ km`,
				`$v = ${vAt(LEO).toFixed(2)}$ km/s`,
				`$T = \\dfrac{2\\pi r}{v} = ${Math.round(tAt(LEO) / 60)}$ min`
			],
			{ lineH: 30, size: 16, highlight: 5 }
		)
	};
}

// ---- Steps 5–6: orbits to scale ----
const SX = 210;
const SY = 225;
const SR = 26; // Earth's radius (6400 km) in scene units
const HEIGHTS = [400, 2000, 5000, 10000, 20200, GEO];
const scaled = (h: number) => (SR * (R_KM + h)) / R_KM;

function smallOrbit(h: number, deg: number): Entities {
	const r = scaled(h);
	return {
		...earth(SX, SY, SR),
		orbit: circle(SX, SY, r, { dashed: true, tone: 'muted' }),
		sat: counter(SX + r * Math.cos(rad(deg)), SY - r * Math.sin(rad(deg)), {
			r: 6,
			tone: 'accent'
		})
	};
}

function higher(h: number) {
	return {
		scene: {
			entities: {
				...smallOrbit(h, 45),
				work: panel(
					450,
					110,
					320,
					[
						`Height: ${kmText(h)}`,
						`Gravity there: ${gText(h)}`,
						`Speed: ${vText(h)}`,
						`Time per lap: ${tText(h)}`
					],
					{ lineH: 32, size: 17, highlight: 2 }
				)
			}
		},
		metrics: { h: kmText(h), g: gText(h), v: vText(h), T: tText(h) }
	};
}

function geostationary(): Entities {
	const deg = 50;
	const r = scaled(GEO);
	const ix = SX + SR * Math.cos(rad(deg));
	const iy = SY - SR * Math.sin(rad(deg));
	const sx2 = SX + r * Math.cos(rad(deg));
	const sy2 = SY - r * Math.sin(rad(deg));
	const T = 86400;
	const rGeo = Math.cbrt((GM * T * T) / (4 * Math.PI * Math.PI)) / 1000; // km
	const rRound = Math.round(rGeo / 100) * 100; // 42 200
	return {
		...smallOrbit(GEO, deg),
		link: segment(ix, iy, sx2, sy2, { width: 2, dashed: true, tone: 'result' }),
		india: counter(ix, iy, { r: 4, tone: 'result' }),
		linkL: text((ix + sx2) / 2 + 12, (iy + sy2) / 2 + 4, 'always overhead', {
			size: 15,
			tone: 'result',
			anchor: 'start'
		}),
		spin: arc(SX, SY, 42, 200, 320, { arrow: true, tone: 'blue' }),
		spinL: text(SX, SY + 66, 'Earth turns once a day', { size: 15, tone: 'blue', bold: false }),
		lap: arc(SX, SY, r + 16, 100, 140, { arrow: true, tone: 'accent' }),
		lapL: text(SX - 20, SY - r - 20, 'one lap a day', {
			size: 15,
			tone: 'accent',
			anchor: 'start',
			bold: false
		}),
		work: panel(
			450,
			100,
			320,
			[
				'One lap = one day = 86 400 s',
				'$T = \\dfrac{2\\pi r}{v}$ and $v = \\sqrt{\\dfrac{GM}{r}}$',
				'so $r^3 = \\dfrac{GMT^2}{4\\pi^2}$',
				`$r = ${spaced(rRound).replace(' ', '\\,')}$ km`,
				`height $= ${spaced(rRound).replace(' ', '\\,')} - ${R_KM} = ${spaced(rRound - R_KM).replace(' ', '\\,')}$ km`
			],
			{ title: 'Geostationary orbit', lineH: 30, size: 16, highlight: 4 }
		)
	};
}

// ---- Step 7: escape ----
const XX = 150;
const XY = 225;
const XR = 60;
const X0 = 66; // launch radius, just above the ground

function escapePaths(): Entities {
	const place = (r: number, th: number): [number, number] => [
		XX - r * Math.cos(th),
		XY - r * Math.sin(th)
	];
	const ellipse = conic(XX, XY, X0, (10 / V_SURF) ** 2, place, () => false);
	const parab = conic(XX, XY, X0, 2, place, (_r, x, y) => y < 32 || x > 420, 180);
	return {
		...earth(XX, XY, XR),
		orbit: circle(XX, XY, X0, { dashed: true, tone: 'muted' }),
		ell: polygon(ellipse.pts, { open: true, tone: 'accent', width: 2.5 }),
		esc: polygon(parab.pts, { open: true, tone: 'result', width: 3 }),
		pad: counter(XX - X0, XY, { r: 5, tone: 'ink' }),
		circL: text(XX + 4, XY + X0 + 16, `${VC} km/s: circle`, {
			size: 15,
			tone: 'muted',
			anchor: 'start'
		}),
		ellL: text(420, XY - 12, '10 km/s: comes back', { size: 15, tone: 'accent', anchor: 'start' }),
		escL: text(234, 46, `${V_ESC.toFixed(1)} km/s: escapes`, {
			size: 15,
			tone: 'result',
			anchor: 'start'
		}),
		work: panel(
			440,
			245,
			330,
			[
				'Escape: total energy $\\geq 0$',
				'$\\tfrac12 mv^2 - \\dfrac{GMm}{R} = 0$',
				`$v = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2} \\times ${V_SURF.toFixed(2)}$`,
				`$v = ${V_ESC.toFixed(1)}$ km/s`
			],
			{ lineH: 30, size: 16, highlight: 3 }
		)
	};
}

const lesson: LessonInput = {
	id: 'orbits-and-escape-velocity',
	title: 'Orbits, satellites and escape velocity',
	summary:
		'A satellite 400 km up still feels nearly all of Earth’s gravity. So why doesn’t it fall down, and how fast would it have to go to leave for good?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['gravitational-field-and-potential', 'centripetal-force'],
	metrics: [
		{ key: 'h', label: 'Height' },
		{ key: 'g', label: 'Gravity there' },
		{ key: 'v', label: 'Speed' },
		{ key: 'T', label: 'Time per lap' }
	],
	goals: [
		{
			text: 'Explain an orbit as falling while moving sideways fast enough to keep missing the ground',
			step: 3
		},
		{
			text: 'Derive the orbital speed $v = \\sqrt{GM/r}$ from gravity doing the centripetal job',
			step: 4
		},
		{ text: 'See that higher orbits are slower and take longer', step: 5 },
		{ text: 'Find the height of a geostationary orbit from its 24-hour period', step: 6 },
		{ text: 'Derive the escape velocity $v = \\sqrt{2GM/R}$ from energy', step: 7 }
	],
	steps: [
		{
			short: 'A satellite',
			chapter: 'problem',
			title: 'Why doesn’t the satellite fall down?',
			body: [
				'A satellite circles Earth 400 km up. Its engines are off. Up there, gravity is still <b>8.7 m/s²</b>, nearly 90% of the 9.8 m/s² you feel on the ground.',
				'So gravity is pulling it hard, all the time. <b>Why doesn’t it fall down, and how fast must it go?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A satellite is anything that goes round a planet. The Moon is a natural one; the ones people launch are artificial satellites.'
			},
			changes: ['+ Earth and a satellite 400 km up', '+ gravity there: 8.7 m/s²', '+ the question'],
			metrics: LEO_METRICS,
			scene: { entities: stepOne() }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'What keeps it up?',
			body: [
				'The satellite has no engine running and gravity pulls it towards Earth. What keeps it up there?'
			],
			revealBody: [
				'<b>Nothing keeps it up. It is falling all the time.</b> Without gravity it would fly off in a straight line. Gravity bends its path towards Earth.',
				'But it also moves sideways very fast. As it falls, Earth’s round surface curves away beneath it, so it keeps falling <b>round</b> Earth instead of into it.'
			],
			changes: [
				'− the question',
				'~ (after you answer) + its velocity, the pull of gravity and the straight path it would take without gravity'
			],
			metrics: LEO_METRICS,
			predict: {
				question: 'The satellite stays up because…',
				choices: [
					{
						text: 'there is no gravity up there',
						hint: 'Gravity 400 km up is 8.7 m/s², nearly as strong as on the ground. Gravity reaches the Moon, far higher.'
					},
					{
						text: 'it is above the air, so gravity can’t reach it',
						hint: 'Gravity doesn’t need air. It pulls across empty space: that is how the Sun holds Earth.'
					},
					{
						text: 'its engines push it up all the time',
						hint: 'Its engines are off. Nothing needs to push it forwards: in space there is no air to slow it down.'
					},
					{
						text: 'it is falling, but moving sideways so fast that it keeps missing Earth',
						correct: true
					}
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: guess(true) } } : {})
		},
		{
			short: 'Newton’s cannon',
			chapter: 'explore',
			title: 'Fire it faster and faster',
			body: [
				'Newton imagined a cannon on a mountain so tall it pokes out of the air. Fire a ball sideways: the faster it goes, the farther round Earth it lands. Drag the slider (we ignore air).',
				'At about <b>7.9 km/s</b> the ground curves away exactly as fast as the ball falls. It never lands: it goes round in a circle. That is an orbit.'
			],
			callout: {
				kind: 'insight',
				text: 'Faster still, and the ball swings out on an oval (an ellipse) and comes back round to the mountain. Planets and comets move on ellipses too.'
			},
			changes: [
				'− orbit and satellite',
				'+ a mountain and a cannon',
				'+ the ball’s path',
				'+ launch-speed slider'
			],
			metrics: cannon(7).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'v',
						label: 'Launch speed (km/s)',
						min: 3,
						max: 9,
						step: 0.1,
						value: 7,
						snaps: CANNON_SPEEDS
					}
				]
			},
			scene: cannon(7).scene,
			live: (vars) => cannon(nearest(Number(vars.v), CANNON_SPEEDS))
		},
		{
			short: 'How fast?',
			chapter: 'derive',
			title: 'Gravity supplies the centripetal force',
			body: [
				'To go round a circle at speed $v$, anything needs a centripetal force $mv^2/r$ towards the centre. For a satellite, Earth’s gravity $GMm/r^2$ does that job. Set them equal: the satellite’s mass $m$ cancels, and <b>$v = \\sqrt{GM/r}$</b>.',
				'Earth’s mass is $M = 6.0 \\times 10^{24}$ kg and its radius 6400 km. At 400 km up, $r = 6800$ km and $v = 7.67$ km/s. One lap is $2\\pi r$, so it takes $2\\pi r \\div v = 93$ minutes.'
			],
			callout: {
				kind: 'insight',
				text: 'In one second the satellite moves 7.67 km sideways and falls $\\tfrac12 \\times 8.7 \\times 1^2 = 4.3$ m. Over 7.67 km, Earth’s curved surface drops away by 4.3 m too. It falls, and never gets closer.'
			},
			changes: [
				'− the cannon',
				'+ the satellite with gravity and velocity',
				'+ the working: $v = \\sqrt{GM/r}$'
			],
			metrics: LEO_DONE,
			scene: { entities: derive() }
		},
		{
			short: 'Higher up',
			chapter: 'explore',
			title: 'Higher orbits are slower',
			body: [
				'Drag the slider to lift the satellite higher. Gravity gets weaker with distance, so a higher satellite needs <b>less</b> centripetal force, and $v = \\sqrt{GM/r}$ gets smaller.',
				'It also has farther to go round. Slower, on a longer path: a lap at 20 200 km, where the GPS navigation satellites fly, takes 12 hours.'
			],
			callout: {
				kind: 'warn',
				text: 'Higher satellites do not go faster. At 400 km a satellite needs 7.67 km/s; at 35 900 km only 3.08 km/s.'
			},
			changes: ['~ Earth shrinks so high orbits fit', '+ orbit to scale', '+ height slider'],
			metrics: higher(LEO).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'h',
						label: 'Height (km)',
						min: 400,
						max: GEO,
						step: 100,
						value: 400,
						snaps: HEIGHTS
					}
				]
			},
			scene: higher(LEO).scene,
			live: (vars) => higher(nearest(Number(vars.h), HEIGHTS))
		},
		{
			short: 'One lap a day',
			chapter: 'insight',
			title: 'The satellite that hangs over India',
			body: [
				'At 35 900 km a satellite takes exactly <b>one day</b> to go round, the same time Earth takes to turn. If it goes the same way as Earth spins, above the equator, it stays over the same spot all the time.',
				'That is a <b>geostationary</b> orbit. India’s GSAT and INSAT satellites sit there, so a TV dish on a roof can point at one place and never move.'
			],
			callout: {
				kind: 'tip',
				text: 'Put $v = \\sqrt{GM/r}$ into $T = 2\\pi r/v$ and square it: $T^2 = 4\\pi^2 r^3 / GM$. The next lesson finds this same rule in the planets.'
			},
			changes: ['− height slider', '+ India and its satellite overhead', '+ the 24-hour working'],
			metrics: { h: kmText(GEO), g: gText(GEO), v: vText(GEO), T: '24 h' },
			scene: { entities: geostationary() }
		},
		{
			short: 'Leaving Earth',
			chapter: 'derive',
			title: 'How fast to escape for good?',
			body: [
				'Faster than 7.9 km/s, the path stretches into a longer and longer ellipse, but it still comes back. To leave for good, it needs enough kinetic energy to coast out to where Earth’s pull has faded away.',
				'At the surface its potential energy is $-GMm/R$ (zero far away). So set $\\tfrac12 mv^2 = GMm/R$: $m$ cancels and <b>$v = \\sqrt{2GM/R} = 11.2$ km/s</b>, the <b>escape velocity</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The mass cancels, so the escape velocity is 11.2 km/s for a pebble or a rocket. It is the speed for something that coasts; a rocket with its engines firing can climb away more slowly.'
			},
			changes: ['~ Earth grows', '+ three paths: circle, ellipse, escape', '+ the energy working'],
			metrics: { h: '0 km', g: `${G0} m/s²`, v: `${V_ESC.toFixed(1)} km/s`, T: 'never returns' },
			scene: { entities: escapePaths() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A satellite is <b>falling all the time</b>; its sideways speed makes it keep missing Earth.</li><li>Gravity supplies the centripetal force: $GMm/r^2 = mv^2/r$, so $v = \\sqrt{GM/r}$. The satellite’s mass cancels.</li><li>Higher orbits are <b>slower</b> and take longer: 93 min at 400 km, 24 h at 35 900 km.</li><li>A geostationary satellite goes round once a day and stays over one spot.</li><li>Escape velocity from Earth’s surface: $\\sqrt{2GM/R} = 11.2$ km/s, $\\sqrt2$ times the orbit speed.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Kepler’s laws. Why planets move on ellipses, speed up near the Sun, and take longer the farther out they are.'
			},
			changes: ['− escape paths', '+ the satellite', '+ recap card'],
			metrics: LEO_DONE,
			scene: {
				entities: {
					...earth(),
					...satellite(),
					rules: panel(
						430,
						110,
						340,
						[
							'An orbit is falling while moving sideways',
							'$v = \\sqrt{GM/r}$: higher is slower',
							'Geostationary: 24 h, 35 900 km up',
							'Escape: $v = \\sqrt{2GM/R} = 11.2$ km/s'
						],
						{ title: 'Rules', lineH: 30, size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A 100 kg satellite and a 2000 kg satellite orbit in circles at the same height. Which must move faster?',
			choices: [
				{ text: 'the 100 kg satellite' },
				{ text: 'the 2000 kg satellite' },
				{ text: 'neither: they move at the same speed', correct: true },
				{ text: 'it depends on their engines' }
			],
			explain:
				'In $v = \\sqrt{GM/r}$ the satellite’s own mass has cancelled. Only the Earth’s mass and the orbit radius matter.'
		},
		{
			kind: 'number',
			question:
				'A satellite in a low orbit, just above the ground, moves at 7.9 km/s. How fast must a satellite go in a circular orbit 4 times as far from the Earth’s centre?',
			answer: 3.95,
			tolerance: 0.05,
			unit: 'km/s',
			explain:
				'$v = \\sqrt{GM/r}$: 4 times the radius gives $1/\\sqrt4 = \\tfrac12$ the speed, so $7.9 \\div 2 = 3.95$ km/s.'
		}
	]
};

export default lesson;
