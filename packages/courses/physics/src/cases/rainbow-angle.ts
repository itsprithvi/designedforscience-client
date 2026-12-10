import type { Entity, Tone } from '@dfs/engine';
import { arc, circle, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/rainbow-angle.md
 * No physics kit yet. Front views (steps 1, 2, 5, 7): the ground is a rect
 * below the horizon at y 300; the bow is six concentric arcs (red outside)
 * centred on the point opposite the Sun, which sits e degrees below the
 * horizon; 5 scene units per degree. Only the part above the horizon is
 * drawn. Red and violet use their real angles; the four colours between are
 * spaced evenly for the picture. Step 3 traces one raindrop with the real
 * water indices (vector Snell's law, as in the dispersion lesson). Step 4 is
 * a side view; step 6 a full circle at 4 scene units per degree.
 *
 * Numbers (checked with python3): rainbow angle = 4r − 2i at the angle of
 * least turning, cos² i = (n² − 1) ÷ 3. Red n = 1.331: i = 59.5°, r = 40.4°,
 * angle 42.4°. Violet n = 1.343: angle 40.6°. The top of the red bow is
 * 42.4° − e above the horizon, so with the Sun higher than 42.4° there is no
 * bow. Sun 20° up: top 22.4° up, centre 20° below the horizon.
 */

type Entities = Record<string, Entity>;
type V = [number, number];

const RED = 42.4;
const VIOLET = 40.6;
const H = 300; // horizon, front views
const K = 5; // scene units per degree, front views
const CX = 400;

/** The six colours, red outside; red and violet are real, the rest evenly between. */
const BANDS: { tone: Tone; deg: number }[] = (
	['error', 'accent', 'given', 'result', 'blue', 'unknown'] as Tone[]
).map((tone, i) => ({ tone, deg: RED - ((RED - VIOLET) * i) / 5 }));

const ground = (): Entities => ({
	ground: rect(20, H, 760, 130, { tone: 'teal', fill: 0.2, width: 1.5 })
});

/** Front view with the Sun e degrees up behind you. */
function bow(e: number, centre = false): Entities {
	const cy = H + K * e;
	const out: Entities = {
		...ground(),
		sunL: text(30, 40, `Sun behind you, ${e}° up`, { size: 16, anchor: 'start', tone: 'muted' })
	};
	BANDS.forEach((b, i) => {
		const s = Math.min(1, e / b.deg);
		const from = (Math.asin(s) * 180) / Math.PI;
		out[`bow${i}`] = arc(CX, cy, K * b.deg, from, 180 - from, {
			tone: b.tone,
			alpha: s >= 1 ? 0 : 1
		});
	});
	const top = RED - e;
	if (cy - K * RED * 0.69 < H - 12) {
		out.redL = text(CX + K * RED * 0.72 + 14, cy - K * RED * 0.69, 'red outside', {
			size: 15,
			tone: 'error',
			anchor: 'start'
		});
	}
	if (centre) {
		const visible = cy <= 410;
		if (visible) {
			out.c = counter(CX, cy, { r: 7, tone: 'ink' });
			out.cL = text(CX + 14, cy + (cy > 395 ? -16 : 0), 'your head’s shadow', {
				size: 15,
				anchor: 'start'
			});
			if (top > 0) {
				const a = (40 * Math.PI) / 180;
				out.rad = segment(CX, cy, CX - K * RED * Math.cos(a), cy - K * RED * Math.sin(a), {
					dashed: true,
					width: 1.5,
					tone: 'error'
				});
				out.radL = text(
					CX - K * RED * 0.5 * Math.cos(a) - 14,
					cy - K * RED * 0.5 * Math.sin(a),
					'42°',
					{
						size: 16,
						tone: 'error',
						anchor: 'end'
					}
				);
			}
		} else {
			out.cL = text(560, 400, `centre: ${e}° below the horizon`, { size: 15, tone: 'muted' });
		}
	}
	return out;
}

// ── Step 3: one raindrop (real indices) ─────────────────────────────────────
const add = (p: V, d: V, t: number): V => [p[0] + t * d[0], p[1] + t * d[1]];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1];
/** Refract direction d at a surface whose unit normal `nrm` points back towards the incoming side; eta = n1 / n2. */
function refract(d: V, nrm: V, eta: number): V {
	const ci = -dot(d, nrm);
	const k = Math.max(0, 1 - eta * eta * (1 - ci * ci));
	const a = eta * ci - Math.sqrt(k);
	return [eta * d[0] + a * nrm[0], eta * d[1] + a * nrm[1]];
}
const DROP: V = [570, 175];
const DR = 105;
const IN_ANGLE = (59.5 * Math.PI) / 180;
const DROP_IN: V = [DROP[0] - DR * Math.cos(IN_ANGLE), DROP[1] - DR * Math.sin(IN_ANGLE)];
const across = (p: V, d: V): V => add(p, d, -2 * dot([p[0] - DROP[0], p[1] - DROP[1]], d));
const normal = (p: V): V => [(p[0] - DROP[0]) / DR, (p[1] - DROP[1]) / DR];

function dropRay(n: number) {
	const d1 = refract([1, 0], normal(DROP_IN), 1 / n);
	const back = across(DROP_IN, d1);
	const nb = normal(back);
	const k = 2 * dot(d1, nb);
	const d2: V = [d1[0] - k * nb[0], d1[1] - k * nb[1]];
	const out = across(back, d2);
	const no = normal(out);
	const d3 = refract(d2, [-no[0], -no[1]], n);
	const end = add(out, d3, (400 - out[1]) / d3[1]);
	/** Angle below the "back towards the Sun" direction, degrees. */
	const below = (Math.atan2(d3[1], -d3[0]) * 180) / Math.PI;
	return { back, out, end, below };
}

function raindrop(): Entities {
	const r = dropRay(1.331);
	const X = r.out;
	return {
		drop: circle(DROP[0], DROP[1], DR, { tone: 'blue', filled: true }),
		sun: segment(40, DROP_IN[1], DROP_IN[0], DROP_IN[1], { tone: 'ink', width: 4 }),
		sunL: text(190, DROP_IN[1] - 22, 'sunlight, from behind you', { size: 16 }),
		r1: segment(DROP_IN[0], DROP_IN[1], r.back[0], r.back[1], { tone: 'error', width: 2.5 }),
		r2: segment(r.back[0], r.back[1], X[0], X[1], { tone: 'error', width: 2.5 }),
		r3: segment(X[0], X[1], r.end[0], r.end[1], { tone: 'error', width: 3, arrow: 'end' }),
		inL: text(DROP_IN[0] + 6, DROP_IN[1] - 22, '1 bends in', {
			size: 15,
			tone: 'muted',
			anchor: 'start'
		}),
		backL: text(r.back[0] + 14, r.back[1], '2 bounces', {
			size: 15,
			tone: 'muted',
			anchor: 'start'
		}),
		outL: text(X[0] + 16, X[1] + 22, '3 bends out', { size: 15, tone: 'muted', anchor: 'start' }),
		ref: segment(X[0], X[1], X[0] - 170, X[1], { dashed: true, width: 1.5, tone: 'muted' }),
		refL: text(X[0] - 180, X[1], 'back towards the Sun', {
			size: 14,
			tone: 'muted',
			anchor: 'end'
		}),
		ang: arc(X[0], X[1], 95, 180, 180 + r.below, { tone: 'error', label: '42°' }),
		eyeL: text(r.end[0] - 10, r.end[1] - 4, 'to your eye', {
			size: 15,
			tone: 'error',
			anchor: 'end'
		}),
		calc: panel(30, 120, 260, ['red: about $42^\\circ$', 'violet: about $40.6^\\circ$'], {
			title: 'Turned back by',
			size: 17,
			lineH: 32
		})
	};
}

// ── Step 4: side view, Sun 20° up ───────────────────────────────────────────
const EYE: V = [120, 314];
const GROUND = 356;
const rad = (d: number) => (d * Math.PI) / 180;
/** Point at distance t from the eye, at `elev` degrees above level. */
const fromEye = (elev: number, t: number): V => [
	EYE[0] + t * Math.cos(rad(elev)),
	EYE[1] - t * Math.sin(rad(elev))
];

function cone(): Entities {
	const anti = fromEye(-20, (420 - EYE[1]) / Math.sin(rad(20)));
	const up = fromEye(RED - 20, 560);
	const low = fromEye(-20 - RED, (GROUND - EYE[1]) / Math.sin(rad(20 + RED)));
	const other = fromEye(35, 420);
	const miss: V = [EYE[0], other[1] + (other[0] - EYE[0]) * Math.tan(rad(RED - 20))];
	const out: Entities = {
		ground: rect(20, GROUND, 760, 74, { tone: 'teal', fill: 0.2, width: 1.5 }),
		you: counter(EYE[0], 330, { style: 'person', r: 26, tone: 'teal' }),
		anti: segment(EYE[0], EYE[1], anti[0], anti[1], { dashed: true, width: 2, tone: 'ink' }),
		antiL: text(anti[0] + 12, anti[1] - 6, 'away from the Sun', { size: 15, anchor: 'start' }),
		up: segment(EYE[0], EYE[1], up[0], up[1], { dashed: true, width: 1.5, tone: 'error' }),
		low: segment(EYE[0], EYE[1], low[0], low[1], { dashed: true, width: 1.5, tone: 'error' }),
		lowL: text(140, 412, 'lower half: in the ground', { size: 15, tone: 'error', anchor: 'start' }),
		ang: arc(EYE[0], EYE[1], 80, -20, RED - 20, { tone: 'error', label: '42°' }),
		dropA: circle(up[0], up[1], 10, { tone: 'blue', filled: true }),
		dropAL: text(up[0], up[1] - 26, 'its red reaches you', { size: 15, tone: 'error' }),
		redA: segment(up[0] - 14, up[1] + 6, EYE[0] + 26, EYE[1] - 11, {
			tone: 'error',
			width: 2.5,
			arrow: 'end'
		}),
		dropB: circle(other[0], other[1], 10, { tone: 'blue', filled: true }),
		redB: segment(other[0] - 13, other[1] + 5, miss[0], miss[1], {
			tone: 'error',
			width: 2.5,
			arrow: 'end'
		}),
		dropBL: text(other[0] - 18, other[1] - 6, 'its red passes over you', {
			size: 15,
			tone: 'error',
			anchor: 'end'
		}),
		sunA: segment(30, 150, 200, 212, { tone: 'given', width: 3, arrow: 'end' }),
		sunB: segment(30, 196, 150, 240, { tone: 'given', width: 3, arrow: 'end' }),
		sunL: text(30, 126, 'sunlight, 20° up', { size: 15, tone: 'muted', anchor: 'start' }),
		calc: panel(
			460,
			210,
			310,
			['spin the red line round', 'the dashed one: a cone', 'drops on it: a circle'],
			{ title: 'Every drop at 42°', size: 17, lineH: 32, highlight: 2 }
		)
	};
	return out;
}

// ── Step 6: a full circle from a plane ──────────────────────────────────────
function fullCircle(): Entities {
	const out: Entities = {
		planeL: text(30, 40, 'from a plane, rain below you', {
			size: 16,
			anchor: 'start',
			tone: 'muted'
		}),
		c: counter(400, 228, { r: 7, tone: 'ink' }),
		cL: text(414, 228, 'the plane’s shadow', { size: 15, anchor: 'start' })
	};
	BANDS.forEach((b, i) => {
		out[`ring${i}`] = circle(400, 228, 4 * b.deg, { tone: b.tone });
	});
	return out;
}

// ── Explore ─────────────────────────────────────────────────────────────────
function sunAt(e: number) {
	const top = RED - e;
	return {
		scene: {
			entities: {
				...bow(e, true),
				...(top > 0
					? {
							topS: segment(CX, H, CX, H - K * top, { width: 2, arrow: 'both', tone: 'result' }),
							topL: text(CX - 12, H - (K * top) / 2, `${top.toFixed(1)}°`, {
								size: 16,
								tone: 'result',
								anchor: 'end'
							})
						}
					: {
							none: text(CX, 170, 'No rainbow: the whole circle is below the horizon', {
								size: 18,
								tone: 'unknown'
							})
						})
			}
		},
		metrics: {
			sun: `${e}°`,
			red: '42.4°',
			centre: `${e}° below`,
			top: top > 0 ? `${top.toFixed(1)}° up` : 'none'
		}
	};
}

const q = (s: string): Entities => ({ q: text(400, 80, s, { size: 20, tone: 'unknown' }) });
const m20 = { sun: '20°', red: '42.4°', centre: '20° below', top: '22.4° up' };

const study: CaseStudyInput = {
	category: 'nature',
	uses: ['refraction', 'dispersion-and-colour'],
	lesson: {
		id: 'rainbow-angle',
		title: 'Why a rainbow is always a circle',
		summary:
			'Every rainbow is part of a circle, and its centre is always in the same place. Find out where, and why you can never reach its end.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'sun', label: 'Sun height' },
			{ key: 'red', label: 'Red angle' },
			{ key: 'centre', label: 'Centre' },
			{ key: 'top', label: 'Top of bow' }
		],
		steps: [
			{
				short: 'A circle in the sky',
				chapter: 'problem',
				title: 'Why is a rainbow always round?',
				body: [
					'Late afternoon, the Sun is low behind you and rain is falling in front of you. A rainbow appears. It is always <b>part of a circle</b>, never a straight band or a wiggle.',
					'Where is the centre of that circle, and why is it round at all?'
				],
				changes: ['+ a rainbow, Sun 20° up behind you', '+ ? the centre'],
				metrics: { sun: '20°', red: '?', centre: '?', top: '?' },
				scene: {
					entities: { ...bow(20), ...q('Why a circle? Where is its centre?') }
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Where is the centre of the circle?',
				body: [
					'The rainbow is made by sunlight bouncing back out of millions of raindrops. Think about where the light comes from and where it goes.'
				],
				revealBody: [
					'At the point <b>exactly opposite the Sun</b>: the shadow of your own head. Every part of the bow is about 42° from that point, so it is a circle.'
				],
				changes: ['+ (after you answer) the centre and a 42° radius'],
				metrics: { sun: '20°', red: '?', centre: '?', top: '?' },
				predict: {
					question: 'Where is the centre of the rainbow’s circle?',
					choices: [
						{
							text: 'At the Sun',
							hint: 'The Sun is behind you, but the rainbow is in front of you. The centre is on the other side of the sky.'
						},
						{
							text: 'Where the rain is heaviest',
							hint: 'Heavier rain makes the bow brighter, but it doesn’t move it. Walk along and the bow moves with you, so it is not fixed to the rain.'
						},
						{ text: 'At the point exactly opposite the Sun', correct: true },
						{
							text: 'On the horizon, every time',
							hint: 'Only when the Sun is right on the horizon. When the Sun is higher, the centre sinks below the horizon by the same angle.'
						}
					]
				},
				scene: { entities: { ...bow(20), ...q('Why a circle? Where is its centre?') } },
				live: ({ revealed }) =>
					revealed ? { scene: { entities: bow(20, true) }, metrics: m20 } : {}
			},
			{
				short: 'One raindrop',
				chapter: 'derive',
				title: 'Each drop turns red light back by 42°',
				body: [
					'In <i>Prisms, rainbows and colour</i> you saw what one raindrop does. Sunlight bends in, bounces off the back of the drop and bends out again. Bending at a surface is <b>refraction</b>.',
					'Most red light comes out about <b>42°</b> from the line back towards the Sun, violet about 40.6°. Every drop does the same, because every drop is a ball of water.'
				],
				callout: {
					kind: 'concept',
					text: 'Light leaves at many angles, but it piles up near 42° for red. That bright edge is what you see as the bow.'
				},
				changes: ['− the sky', '+ one raindrop', '+ red turned back by 42°'],
				metrics: { sun: '20°', red: '42.4°', centre: '?', top: '?' },
				scene: { entities: raindrop() }
			},
			{
				short: 'A cone of drops',
				chapter: 'derive',
				title: 'Only drops 42° from your shadow line glow red',
				body: [
					'Draw a line from the Sun through your head: it points to your head’s shadow. A drop sends red into your eye only if it sits <b>42° from that line</b>. Drops elsewhere send their red above or below you.',
					'All the points 42° from a line make a cone around it, with your eye at the tip. Where the cone meets the rain you see red: <b>a circle</b> around your head’s shadow. Violet comes from a slightly smaller circle, so red is outside.'
				],
				callout: {
					kind: 'insight',
					text: 'The lower half of the cone points into the ground. No drops there, so from the ground you see only an arc.'
				},
				changes: ['− raindrop', '+ side view: you, the line, the 42° cone'],
				metrics: { sun: '20°', red: '42.4°', centre: '20° below', top: '?' },
				scene: { entities: cone() }
			},
			{
				short: 'Sun height',
				chapter: 'explore',
				title: 'Raise and lower the Sun',
				body: [
					'Drag the Sun’s height. The centre of the bow is always as far below the horizon as the Sun is above it, so the top of the bow is $42.4^\\circ - $ the Sun’s height.',
					'At sunset the centre is on the horizon and you see a half circle. Once the Sun is higher than about 42°, the whole circle is below the horizon: no rainbow at midday in summer.'
				],
				changes: ['− side view', '+ the bow for any Sun height'],
				metrics: sunAt(20).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'e', label: 'Sun height (°)', min: 0, max: 50, step: 1, value: 20 }]
				},
				scene: sunAt(20).scene,
				live: (vars) => sunAt(Number(vars.e))
			},
			{
				short: 'Your own rainbow',
				chapter: 'insight',
				title: 'A full circle, and a rainbow of your own',
				body: [
					'From a plane, with rain below you, the cone does not hit the ground. Then you can see the <b>whole circle</b>, centred on the plane’s shadow.',
					'The person beside you has a different shadow line, so the light reaching them comes from different drops. Everyone sees their own rainbow.'
				],
				callout: {
					kind: 'warn',
					text: 'A rainbow is not an object standing in one place. It is a direction: 42° from your shadow. Walk towards it and it moves with you, so nobody can reach its end.'
				},
				changes: ['− slider', '+ a full circle seen from a plane'],
				metrics: { sun: '20°', red: '42.4°', centre: 'plane’s shadow', top: 'full circle' },
				scene: { entities: fullCircle() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Each raindrop refracts, reflects and refracts sunlight, turning red back by about 42° and violet by about 40.6°.</li><li>Only drops 42° from the line through your head’s shadow send red to your eye: a cone, so a circle.</li><li>The centre is opposite the Sun, as far below the horizon as the Sun is above it.</li><li>Sun higher than about 42°: no bow. From a plane: a full circle.</li><li>Physics used: refraction; prisms, rainbows and colour.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Sometimes a fainter second bow appears outside, at about 51°, with its colours the other way round. It comes from light that bounces twice inside each drop.'
				},
				changes: ['− circle', '+ the bow and its centre'],
				metrics: m20,
				scene: {
					entities: {
						...bow(20, true),
						rule: panel(470, 40, 300, ['red: $42^\\circ$ from your shadow'], { size: 17 })
					}
				}
			}
		]
	}
};

export default study;
