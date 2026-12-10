import type { Entity, Tone } from '@dfs/engine';
import { arc, circle, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-energy/05-conservation-of-energy.md
 * No physics kit yet: the coaster hill is a polygon sampled along a cosine
 * drop with a fixed number of points (id `hill`), so its height tweens; the
 * car is a rect body + two circle wheels (ids car/carW1/carW2); the swing is
 * a chain segment and a `person` counter; the energy bars are outline +
 * filled rects as in what-is-energy (ids barG/barK/barT, fillG/fillK/fillT).
 *
 * Numbers (g = 9.8 m/s²): swing 20 kg, chains 2.5 m, pulled 1.5 m sideways →
 * 0.5 m up, 98 J, 3.13 m/s at the bottom. Coaster 20 m: empty 500 kg 98,000 J,
 * full 800 kg 156,800 J, both v = √(2gh) = 19.8 m/s (71 km/h). 5 m → 9.9,
 * 45 m → 29.7 m/s. Real track: 18 m/s → 81,000 J kinetic, 17,000 J thermal.
 * Ball up at 14 m/s: h = 196 ÷ 19.6 = 10 m.
 */

type Entities = Record<string, Entity>;

const G = 9.8;

/** "98,000 J": whole joules with thousands commas. */
const J = (v: number) => `${Math.round(v).toLocaleString('en-US')} J`;
/** Two decimals for speed and height, trailing zeros dropped: "19.8", "3.13", "0". */
const d2 = (v: number) => String(Math.round(v * 100) / 100);
const ms = (v: number) => `${d2(v)} m/s`;
const vDrop = (h: number) => Math.sqrt(2 * G * h);

const energy = (grav: string, kin: string, therm: string, speed: string) => ({
	grav,
	kin,
	therm,
	speed
});

// ── Energy bars ─────────────────────────────────────────────────────────────
type Key = 'G' | 'K' | 'T';
const BAR_X = 480;
const BAR_W = 290;
const ROWS: Record<Key, { name: string; tone: Tone }> = {
	G: { name: 'Gravitational', tone: 'blue' },
	K: { name: 'Kinetic', tone: 'accent' },
	T: { name: 'Thermal', tone: 'muted' }
};

/** Bars for the given stores on a scale of `max` joules, with the total under them. */
function bars(
	vals: Partial<Record<Key, number>>,
	max: number,
	names?: Partial<Record<Key, string>>
) {
	const out: Entities = {};
	const keys = (Object.keys(ROWS) as Key[]).filter((k) => vals[k] !== undefined);
	keys.forEach((k, i) => {
		const y = 130 + i * 65;
		const v = vals[k] ?? 0;
		const { name, tone } = ROWS[k];
		out[`name${k}`] = text(BAR_X, y, names?.[k] ?? name, { size: 16, anchor: 'start' });
		out[`val${k}`] = text(BAR_X + BAR_W, y, J(v), { size: 16, anchor: 'end', tone });
		out[`bar${k}`] = rect(BAR_X, y + 12, BAR_W, 24, { tone: 'muted', fill: 0, width: 1.5 });
		if (v > 0)
			out[`fill${k}`] = rect(BAR_X, y + 12, (BAR_W * v) / max, 24, {
				tone,
				fill: 0.6,
				width: 1.5
			});
	});
	out.total = text(BAR_X + BAR_W / 2, 130 + keys.length * 65 + 10, `Total: ${J(max)}`, {
		size: 20
	});
	return out;
}

// ── The coaster ─────────────────────────────────────────────────────────────
const GROUND = 390;
const PXM = 7; // scene units per metre of height
const N = 14; // points along the drop, the same at every height so it tweens

interface Track {
	x0: number;
	x1: number;
	h: number;
}
const MAIN: Track = { x0: 30, x1: 450, h: 20 };
const topY = (t: Track) => GROUND - t.h * PXM;
const flatEnd = (t: Track) => t.x0 + 0.15 * (t.x1 - t.x0);
const dropEnd = (t: Track) => t.x0 + 0.6 * (t.x1 - t.x0);

function hill(id: string, t: Track): Entities {
	const top = topY(t);
	const a = flatEnd(t);
	const b = dropEnd(t);
	const pts = [t.x0, top];
	for (let i = 0; i <= N; i++) {
		const s = i / N;
		pts.push(
			Number((a + (b - a) * s).toFixed(1)),
			Number((top + (GROUND - top) * ((1 - Math.cos(Math.PI * s)) / 2)).toFixed(1))
		);
	}
	pts.push(t.x1, GROUND, t.x1, 400, t.x0, 400);
	return { [id]: polygon(pts, { tone: 'teal', fill: 0.3, width: 2 }) };
}

/** Height label inside the hill, under its flat top. */
function hillDim(id: string, t: Track): Entities {
	const x = t.x0 + 20;
	const top = topY(t);
	return {
		[id]: segment(x, GROUND - 2, x, top + 4, { width: 1.5, arrow: 'both', tone: 'ink' }),
		[`${id}L`]: text(x + 8, (GROUND + top) / 2, `${t.h} m`, {
			size: 15,
			anchor: 'start',
			bold: false
		})
	};
}

/** A coaster car standing on track level y, centred at x; `k` scales it. */
function car(
	id: string,
	x: number,
	y: number,
	o: { k?: number; riders?: boolean; alpha?: number } = {}
) {
	const k = o.k ?? 1;
	const alpha = o.alpha ?? 1;
	const w = 56 * k;
	const bh = 22 * k;
	const wr = 6 * k;
	const e: Entities = {
		[id]: rect(x - w / 2, y - 2 * wr - bh, w, bh, { tone: 'accent', fill: 0.6, width: 2, alpha }),
		[`${id}W1`]: circle(x - w / 3, y - wr, wr, { filled: true, alpha }),
		[`${id}W2`]: circle(x + w / 3, y - wr, wr, { filled: true, alpha })
	};
	if (o.riders)
		[-1, 0, 1].forEach((j) => {
			e[`${id}P${j + 1}`] = counter(x + j * 15 * k, y - 2 * wr - bh - 9 * k, {
				r: 9 * k,
				style: 'person',
				tone: 'blue',
				alpha
			});
		});
	return e;
}

const carTop = (t: Track, o: { k?: number; riders?: boolean } = {}) =>
	car('car', (t.x0 + flatEnd(t)) / 2, topY(t), o);
const BOTTOM_X = 370;
const END_X = 418;

// ── Step 2: the swing ───────────────────────────────────────────────────────
const SW_M = 20;
const CHAIN = 2.5;
const PULL = 1.5;
const SW_H0 = CHAIN - Math.sqrt(CHAIN ** 2 - PULL ** 2); // 0.5 m
const SW_E = SW_M * G * SW_H0; // 98 J
const PIV_X = 230;
const PIV_Y = 60;
const SW_PX = 120; // units per metre
const LOW_Y = PIV_Y + CHAIN * SW_PX; // 360

function swing(xm: number) {
	const x = Math.max(-PULL, Math.min(PULL, xm));
	const h = CHAIN - Math.sqrt(CHAIN ** 2 - x ** 2);
	const grav = Math.round(SW_M * G * h);
	const kin = Math.round(SW_E) - grav;
	const v = Math.sqrt(Math.max(0, 2 * G * (SW_H0 - h)));
	const cx = PIV_X + x * SW_PX;
	const cy = LOW_Y - h * SW_PX;
	const th0 = (Math.asin(PULL / CHAIN) * 180) / Math.PI;
	const y05 = LOW_Y - SW_H0 * SW_PX;
	return {
		scene: {
			entities: {
				sGround: segment(30, 410, 440, 410, { width: 4, tone: 'teal' }),
				beam: segment(130, PIV_Y, 330, PIV_Y, { width: 6, tone: 'ink' }),
				path: arc(PIV_X, PIV_Y, CHAIN * SW_PX, -90 - th0, -90 + th0, {
					tone: 'muted',
					dashed: true
				}),
				lvl0: segment(40, LOW_Y, 430, LOW_Y, { width: 1.5, dashed: true, tone: 'muted' }),
				lvl0L: text(438, LOW_Y, '0 m', { size: 15, anchor: 'start', tone: 'muted', bold: false }),
				lvl5: segment(40, y05, 430, y05, { width: 1.5, dashed: true, tone: 'muted' }),
				lvl5L: text(438, y05, '0.5 m', { size: 15, anchor: 'start', tone: 'muted', bold: false }),
				chain: segment(PIV_X, PIV_Y, cx, cy, { width: 2.5, tone: 'ink' }),
				child: counter(cx, cy, { r: 22, style: 'person', tone: 'accent' }),
				read: text(BAR_X + BAR_W / 2, 70, `height ${d2(h)} m · speed ${ms(v)}`, {
					size: 18,
					tone: 'accent'
				}),
				...bars({ G: grav, K: kin }, SW_E, {
					G: 'Gravitational $mgh$',
					K: 'Kinetic $\\tfrac12 mv^2$'
				})
			}
		},
		metrics: energy(J(grav), J(kin), '0 J', ms(v))
	};
}

// ── Step 3: empty and full ──────────────────────────────────────────────────
const EMPTY = 500;
const FULL = 800;
const H = 20;
const E_EMPTY = EMPTY * G * H; // 98,000 J
const E_FULL = FULL * G * H; // 156,800 J
const V20 = vDrop(H); // 19.8 m/s
const LEFT: Track = { x0: 30, x1: 370, h: H };
const RIGHT: Track = { x0: 420, x1: 760, h: H };

function twoCars(revealed: boolean) {
	const e: Entities = { ...hill('hill', LEFT), ...hill('hill2', RIGHT) };
	(
		[
			[LEFT, 'car', `empty: ${EMPTY} kg`, false],
			[RIGHT, 'car2', `full: ${FULL} kg`, true]
		] as const
	).forEach(([t, id, name, riders], i) => {
		const x = revealed ? t.x0 + 280 : (t.x0 + flatEnd(t)) / 2;
		const y = revealed ? GROUND : topY(t);
		Object.assign(e, car(id, x, y, { k: 0.85, riders }));
		e[`name${i}`] = text((t.x0 + t.x1) / 2, 150, name, { size: 18 });
		e[`spd${i}`] = text(t.x0 + 280, 416, revealed ? ms(V20) : '? m/s', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		});
	});
	return {
		scene: { entities: e },
		metrics: revealed
			? energy('0 J', J(E_EMPTY), '0 J', ms(V20))
			: energy(J(E_EMPTY), '0 J', '0 J', '?')
	};
}

// ── Step 5: taller hills ────────────────────────────────────────────────────
const TABLE_H = [5, 20, 45];

function taller(h: number) {
	const t: Track = { ...MAIN, h };
	const v = vDrop(h);
	const row = TABLE_H.indexOf(h);
	return {
		scene: {
			entities: {
				...hill('hill', t),
				...hillDim('dim', t),
				...carTop(t),
				spd: text(240, 416, `speed at the bottom: ${ms(v)} (${Math.round(v * 3.6)} km/h)`, {
					size: 16,
					tone: 'accent'
				}),
				tbl: table(
					495,
					120,
					[['Drop', 'Speed at the bottom'], ...TABLE_H.map((x) => [`${x} m`, ms(vDrop(x))])],
					{
						colW: [80, 200],
						rowH: 46,
						header: true,
						size: 16,
						highlightRow: row >= 0 ? row + 1 : undefined
					}
				)
			}
		},
		metrics: energy(J(EMPTY * G * h), '0 J', '0 J', ms(v))
	};
}

// ── Step 6: a real track ────────────────────────────────────────────────────
type Case = 'smooth' | 'real' | 'brakes';
const V_REAL = 18;
const K_REAL = 0.5 * EMPTY * V_REAL ** 2; // 81,000 J
const T_REAL = E_EMPTY - K_REAL; // 17,000 J

function realTrack(c: Case) {
	const [x, v, kin, therm] =
		c === 'smooth'
			? [BOTTOM_X, V20, E_EMPTY, 0]
			: c === 'real'
				? [BOTTOM_X, V_REAL, K_REAL, T_REAL]
				: [END_X, 0, 0, E_EMPTY];
	return {
		scene: {
			entities: {
				...hill('hill', MAIN),
				...hillDim('dim', MAIN),
				...car('car', x, GROUND),
				carV: text(x, 330, ms(v), { size: 18, tone: 'accent' }),
				...bars({ G: 0, K: kin, T: therm }, E_EMPTY)
			}
		},
		metrics: energy('0 J', J(kin), J(therm), ms(v))
	};
}

// ── Step 7: throw it up ─────────────────────────────────────────────────────
const V_UP = 14;
const H_UP = V_UP ** 2 / (2 * G); // 10 m
const BALL_X = 190;
const HAND_Y = 345;
const UP_PX = 25;

function throwUp(revealed: boolean) {
	const topBall = HAND_Y - H_UP * UP_PX; // 95
	const lines = [
		'At the hand: all kinetic, $\\tfrac12 mv^2$',
		'At the top (speed 0): all $mgh$',
		'$\\tfrac12 mv^2 = mgh$, so $h = v^2 \\div 2g$'
	];
	if (revealed) lines.push('$h = 14^2 \\div (2 \\times 9.8) = 10$ m');
	return {
		scene: {
			entities: {
				tGround: segment(40, 400, 400, 400, { width: 4, tone: 'teal' }),
				player: counter(150, 372, { r: 28, style: 'person', tone: 'blue' }),
				ball: circle(BALL_X, HAND_Y, 8, { filled: true, tone: 'error' }),
				up: segment(BALL_X, HAND_Y - 14, BALL_X, HAND_Y - 70, {
					width: 4,
					arrow: 'end',
					tone: 'accent'
				}),
				upL: text(BALL_X - 12, HAND_Y - 46, `${V_UP} m/s`, {
					size: 16,
					anchor: 'end',
					tone: 'accent'
				}),
				route: segment(BALL_X, HAND_Y - 84, BALL_X, topBall + 14, {
					width: 2,
					dashed: true,
					tone: 'muted'
				}),
				ballTop: circle(BALL_X, topBall, 8, { filled: true, tone: 'error', alpha: 0.35 }),
				tDim: segment(250, HAND_Y, 250, topBall, { width: 1.5, arrow: 'both', tone: 'muted' }),
				tDimL: text(260, (HAND_Y + topBall) / 2, revealed ? `h = ${d2(H_UP)} m` : 'h = ? m', {
					size: 18,
					anchor: 'start',
					tone: revealed ? 'result' : 'unknown'
				}),
				method: panel(400, 90, 370, lines, {
					title: 'Energy method',
					size: 15,
					lineH: 44,
					highlight: revealed ? 3 : undefined
				})
			}
		},
		metrics: revealed ? energy('?', '?', '0 J', '0 m/s') : energy('?', '?', '0 J', ms(V_UP))
	};
}

const lesson: LessonInput = {
	id: 'conservation-of-energy',
	title: 'Energy is never made or destroyed',
	summary:
		'A roller coaster has no engine on the way down, yet it hits 71 km/h. Trade height for speed with energy bars, and find a speed that doesn’t care how heavy you are.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['kinetic-energy', 'potential-energy'],
	metrics: [
		{ key: 'grav', label: 'Gravitational' },
		{ key: 'kin', label: 'Kinetic' },
		{ key: 'therm', label: 'Thermal' },
		{ key: 'speed', label: 'Speed' }
	],
	goals: [
		{
			text: 'Follow energy trading between the gravitational and kinetic stores, with the total fixed',
			step: 2
		},
		{
			text: 'Use $mgh = \\tfrac12 mv^2$ to get $v = \\sqrt{2gh}$, and explain why the mass cancels',
			step: 4
		},
		{ text: 'See that 4 times the height gives only 2 times the speed', step: 5 },
		{ text: 'Explain where energy goes when friction acts', step: 6 },
		{ text: 'Use energy to find a height from a speed', step: 7 }
	],
	steps: [
		{
			short: 'No engine',
			chapter: 'problem',
			title: 'How fast at the bottom?',
			body: [
				'A roller-coaster car is towed to the top of a hill 20 m high and let go. From here on there is no engine: nothing pushes it along the track.',
				'At the bottom it is going very fast. How fast? And would a car full of people go faster than an empty one?'
			],
			changes: ['+ coaster hill, 20 m high', '+ car at the top', '+ the question'],
			metrics: energy('?', '?', '?', '?'),
			scene: {
				entities: {
					...hill('hill', MAIN),
					...hillDim('dim', MAIN),
					...carTop(MAIN),
					spd: text(BOTTOM_X, 416, 'speed here: ? m/s', { size: 16, tone: 'unknown' }),
					q1: text(625, 180, 'No engine.', { size: 24 }),
					q2: text(625, 220, 'How fast at the bottom?', { size: 24 })
				}
			}
		},
		{
			short: 'On a swing',
			chapter: 'explore',
			title: 'Height for speed, speed for height',
			body: [
				'A 20 kg child is pulled back on a swing, 0.5 m above her lowest point, and let go. Drag the slider to move her through the swing. Ignore the air and the squeak of the chains for now.',
				'At the ends she stops for a moment: all 98 J is gravitational, $mgh$. At the bottom she is fastest: all 98 J is kinetic, $\\tfrac12 mv^2$. In between, the two bars always add up to <b>98 J</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Kinetic energy is $\\tfrac12 mv^2$: half the mass times the speed squared. Gravitational energy is $mgh$. Here the two are traded back and forth, and their total never changes.'
			},
			changes: [
				'− coaster',
				'+ swing with a child',
				'+ gravitational and kinetic bars',
				'+ position slider'
			],
			metrics: swing(-PULL).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'x',
						label: 'Where she is (m from the middle)',
						min: -1.5,
						max: 1.5,
						step: 0.1,
						value: -1.5
					}
				]
			},
			scene: swing(-PULL).scene,
			live: (v) => swing(Number(v.x))
		},
		{
			short: 'Heavy or light?',
			chapter: 'predict',
			title: 'Does a full car go faster?',
			body: [
				'Two cars roll down the same 20 m drop: an empty one of 500 kg and a full one of 800 kg. Ignore friction and air. Which is faster at the bottom?'
			],
			revealBody: [
				`<b>Both reach ${ms(V20)}.</b> The full car has more gravitational energy at the top (${J(E_FULL)} against ${J(E_EMPTY)}), but it needs more kinetic energy to reach any speed. The two effects cancel exactly. The next step shows why.`
			],
			changes: [
				'− swing and bars',
				'+ two cars, empty and full',
				'~ (after you answer) both cars at the bottom, same speed'
			],
			metrics: twoCars(false).metrics,
			predict: {
				question: 'Which car is faster at the bottom?',
				choices: [
					{
						text: 'the full car: heavier things go faster downhill',
						hint: 'The full car has more energy at the top, but a heavier car needs more energy to go at the same speed.'
					},
					{
						text: 'the empty car: it’s lighter, so easier to speed up',
						hint: 'It is easier to speed up, but it also has less energy to spend. Which effect wins?'
					},
					{ text: 'both the same', correct: true }
				]
			},
			scene: twoCars(false).scene,
			live: ({ revealed }) => (revealed ? twoCars(true) : {})
		},
		{
			short: 'Why mass cancels',
			chapter: 'derive',
			title: '$mgh = \\tfrac12 mv^2$, so $v = \\sqrt{2gh}$',
			body: [
				'At the top, the car’s energy is all gravitational: $mgh$. At the bottom it is all kinetic: $\\tfrac12 mv^2$. No energy is made or lost, so the two are equal: $\\tfrac12 mv^2 = mgh$.',
				'The mass $m$ is on both sides, so divide it away: $\\tfrac12 v^2 = gh$, which gives <b>$v = \\sqrt{2gh}$</b>. There is no $m$ left, so <b>every mass gets the same speed</b>.',
				'For a 20 m drop: $v = \\sqrt{2 \\times 9.8\\ \\text{m/s}^2 \\times 20\\ \\text{m}} = \\sqrt{392\\ \\text{m}^2/\\text{s}^2} = 19.8\\ \\text{m/s}$, about 71 km/h.'
			],
			callout: {
				kind: 'insight',
				text: 'This is the free-fall result from motion, $v^2 = u^2 + 2as$ with $u = 0$ and $a = g$, found again without any forces or times. It also explains why heavy and light things fall together.'
			},
			changes: ['− second track', '+ car at the bottom with its speed', '+ the derivation'],
			metrics: energy('0 J', J(E_EMPTY), '0 J', ms(V20)),
			scene: {
				entities: {
					...hill('hill', MAIN),
					...hillDim('dim', MAIN),
					...car('car', BOTTOM_X, GROUND),
					carArrow: segment(BOTTOM_X + 32, GROUND - 23, BOTTOM_X + 72, GROUND - 23, {
						width: 4,
						arrow: 'end',
						tone: 'accent'
					}),
					carV: text(BOTTOM_X, 330, ms(V20), { size: 18, tone: 'accent' }),
					why: panel(
						480,
						50,
						290,
						[
							'Top: all gravitational, $mgh$',
							'Bottom: all kinetic, $\\tfrac12 mv^2$',
							'$\\tfrac12 mv^2 = mgh$',
							'Divide by $m$: $\\tfrac12 v^2 = gh$',
							'$v = \\sqrt{2gh}$',
							'$\\sqrt{2 \\times 9.8 \\times 20} = 19.8$ m/s'
						],
						{ title: 'Energy at the top = at the bottom', size: 16, lineH: 46, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Taller hills',
			chapter: 'explore',
			title: '4 times the height, 2 times the speed',
			body: [
				'Drag the slider to build a taller or shorter first hill, and read the speed at the bottom from $v = \\sqrt{2gh}$.',
				'Going from 5 m to 20 m makes the hill <b>4 times</b> as tall, but the speed only <b>doubles</b>, from 9.9 m/s to 19.8 m/s. For 3 times the speed, 29.7 m/s, you need 9 times the height, 45 m. That is the square root at work.'
			],
			callout: {
				kind: 'tip',
				text: 'Kinetic energy grows with speed squared, so each extra bit of speed costs more height than the last.'
			},
			changes: ['− derivation panel', '+ hill-height slider', '+ table of drops and speeds'],
			metrics: taller(H).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'h', label: 'Height of the drop (m)', min: 5, max: 45, step: 5, value: 20 }
				]
			},
			scene: taller(H).scene,
			live: (v) => taller(Number(v.h))
		},
		{
			short: 'A real track',
			chapter: 'explore',
			title: 'Friction doesn’t destroy energy',
			body: [
				'On a real track, the wheels rub and the air pushes back. The car reaches the bottom at 18 m/s, not 19.8 m/s, so its kinetic store has 81,000 J instead of 98,000 J.',
				'The missing 17,000 J is not destroyed. It is in the <b>thermal stores</b> of the wheels, the rails and the air, and a little was carried away as sound. At the end, the brakes move all the rest into thermal stores too. Switch through the cases: the total is always 98,000 J.'
			],
			callout: {
				kind: 'warn',
				text: 'Friction never destroys energy. It moves energy into thermal stores, where it is spread out and hard to use again. “Energy is lost” really means “energy went somewhere we didn’t want it”.'
			},
			changes: ['− table', '+ thermal bar', '+ three cases to switch between'],
			metrics: realTrack('smooth').metrics,
			interact: {
				kind: 'toggle',
				key: 'c',
				label: 'Track',
				value: 'smooth',
				options: [
					{ value: 'smooth', label: 'No friction' },
					{ value: 'real', label: 'Real track' },
					{ value: 'brakes', label: 'Brakes at the end' }
				]
			},
			scene: realTrack('smooth').scene,
			live: (v) => {
				const c = String(v.c);
				return realTrack(c === 'real' || c === 'brakes' ? c : 'smooth');
			}
		},
		{
			short: 'Throw it up',
			chapter: 'technique',
			title: 'Your turn: how high does it go?',
			body: [
				'You throw a cricket ball straight up at 14 m/s. Ignoring the air, how high above your hand does it rise?',
				'Run the coaster backwards: kinetic energy at the start turns into gravitational energy at the top, where the ball stops for a moment. Use the panel and type the height.'
			],
			revealBody: [
				'<b>10 m.</b> $h = \\dfrac{v^2}{2g} = \\dfrac{(14\\ \\text{m/s})^2}{2 \\times 9.8\\ \\text{m/s}^2} = \\dfrac{196}{19.6}\\ \\text{m} = 10\\ \\text{m}$. The mass of the ball never came into it.'
			],
			callout: {
				kind: 'tip',
				text: 'At the top the ball isn’t out of energy. All of it is in the gravitational store, and it comes back as speed on the way down: the ball returns to your hand at 14 m/s.'
			},
			changes: [
				'− coaster and bars',
				'+ ball thrown up at 14 m/s',
				'+ energy method in a panel',
				'~ (after you answer) the top fills in at 10 m'
			],
			metrics: throwUp(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Height above your hand: … m',
				answer: H_UP,
				tolerance: 0.1,
				hints: [
					{
						values: [0.71],
						text: 'You used the speed, not the speed squared. Square 14 first.'
					},
					{
						values: [20],
						text: 'You forgot the 2 in $2g$: divide by $2 \\times 9.8 = 19.6$.'
					},
					{
						values: [1.43],
						text: 'Square the speed first, and divide by $2 \\times 9.8$.'
					}
				],
				otherHint: 'Set $\\tfrac12 mv^2 = mgh$, so $h = v^2 \\div 2g = 14^2 \\div 19.6$.'
			},
			scene: throwUp(false).scene,
			live: ({ revealed }) => throwUp(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Energy is <b>never made or destroyed</b>; it only moves between stores. This is the <b>conservation of energy</b>.</li><li>Falling or swinging trades gravitational energy $mgh$ for kinetic energy $\\tfrac12 mv^2$, and back.</li><li>From a drop $h$ with no friction, <b>$v = \\sqrt{2gh}$</b>, whatever the mass.</li><li>4 times the height gives 2 times the speed.</li><li>Friction moves energy into <b>thermal stores</b>; the total stays the same.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: energy moves between stores, but how fast? That rate is power, measured in watts.'
			},
			changes: ['− ball', '+ coaster and car', '+ recap card'],
			metrics: energy(J(E_EMPTY), '0 J', '0 J', '0 m/s'),
			scene: {
				entities: {
					...hill('hill', MAIN),
					...hillDim('dim', MAIN),
					...carTop(MAIN),
					rules: panel(
						480,
						60,
						290,
						[
							'Energy is never made or destroyed',
							'$mgh$ at the top = $\\tfrac12 mv^2$ below',
							'$v = \\sqrt{2gh}$, whatever the mass',
							'4 × the height → 2 × the speed',
							'Friction → thermal stores'
						],
						{ title: 'Rules', size: 15, lineH: 42 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A ball is dropped from 5 m. Ignoring air, how fast is it going just before it lands, in m/s? (Use $g = 9.8$ m/s² and give one decimal place.)',
			answer: 9.9,
			tolerance: 0.05,
			unit: 'm/s',
			explain: '$v = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times 5} = \\sqrt{98} \\approx 9.9$ m/s.'
		},
		{
			kind: 'choice',
			question:
				'A sledge slides down a rough slope and is slower at the bottom than $\\sqrt{2gh}$ says. Where did the missing energy go?',
			choices: [
				{ text: 'It was destroyed by friction' },
				{ text: 'Into thermal stores: the snow and sledge warmed up', correct: true },
				{ text: 'Back into the gravitational store' },
				{ text: 'Into the sledge’s mass' }
			],
			explain: 'Energy is never destroyed. Friction moves some of it into thermal stores.'
		}
	]
};

export default lesson;
