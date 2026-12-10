import type { Entity } from '@dfs/engine';
import { angle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/07-refraction.md
 * No physics kit yet: water is a blue rect (or polygon for the glass and the
 * pool), rays are segments, the torch is a small polygon turned along the beam,
 * the eye an almond polygon. Wave crests (step 4) are one segment each,
 * clipped to the beam's width and to its side of the surface.
 *
 * Water n = 1.33: r = asin(sin i / 1.33): 40° → 28.9°, 80° → 47.8°.
 * v = 3.00e8 / 1.33 = 2.26e8 m/s. Pool 2.0 m deep looks 2.0 / 1.33 = 1.5 m.
 */

type Entities = Record<string, Entity>;
type Tone = 'accent' | 'given' | 'muted';

const N = 1.33;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
/** Angle in water for angle i (degrees) in air. */
const refract = (i: number) => deg(Math.asin(Math.sin(rad(i)) / N));
const fmt = (x: number) => String(Number(x.toFixed(1)));

const B = 240; // the water's surface (steps 2–5, 8)
const IN = 190; // length of the beam in air
const OUT = 165; // length of the beam in water

const ray = (x1: number, y1: number, x2: number, y2: number, tone: Tone, arrow = true) =>
	segment(x1, y1, x2, y2, { tone, width: 3, ...(arrow ? { arrow: 'end' as const } : {}) });

/** A torch: a small dark box whose front is at (x, y), pointing along (ux, uy). */
function torch(x: number, y: number, ux: number, uy: number): Entity {
	const len = 44;
	const w = 9;
	const bx = x - ux * len;
	const by = y - uy * len;
	const nx = -uy * w;
	const ny = ux * w;
	return polygon([x + nx, y + ny, x - nx, y - ny, bx - nx, by - ny, bx + nx, by + ny], {
		tone: 'ink',
		fill: 0.8,
		width: 2
	});
}

/** An eye looking along (dx, dy), centred at (x, y). */
function eye(x: number, y: number, dx: number, dy: number): Entities {
	const len = Math.hypot(dx, dy) || 1;
	const ux = dx / len;
	const uy = dy / len;
	const pts: number[] = [];
	const at = (a: number, b: number) => pts.push(x + a * ux - b * uy, y + a * uy + b * ux);
	for (let k = 0; k <= 8; k++) {
		const t = -1 + k / 4;
		at(24 * t, -12 * (1 - t * t));
	}
	for (let k = 7; k >= 1; k--) {
		const t = -1 + k / 4;
		at(24 * t, 12 * (1 - t * t));
	}
	return {
		eye: polygon(pts, { tone: 'muted', fill: 0.15, width: 2 }),
		eyeP: counter(x + 9 * ux, y + 9 * uy, { r: 6, tone: 'ink' })
	};
}

// ── Steps 2–5, 8: a beam crossing from air into water ───────────────────────
interface BeamOpts {
	cx?: number;
	water?: boolean; // show the beam in the water
	ghost?: boolean; // faint "no bend" line
	arcs?: 'labels' | 'values' | 'none';
	waterW?: number;
	torch?: boolean;
	thin?: boolean;
}

function beam(i: number, o: BeamOpts = {}): Entities {
	const cx = o.cx ?? 400;
	const r = refract(i);
	const si = Math.sin(rad(i));
	const ci = Math.cos(rad(i));
	const sr = Math.sin(rad(r));
	const cr = Math.cos(rad(r));
	const sx = cx - IN * si;
	const sy = B - IN * ci;
	const out: Entities = {
		water: rect(30, B, o.waterW ?? 740, 180, { tone: 'blue', fill: 0.2, width: 0 }),
		airL: text(40, B - 22, 'air', { size: 17, tone: 'muted', anchor: 'start' }),
		waterL: text(40, B + 24, 'water', { size: 17, tone: 'blue', anchor: 'start' }),
		normal: segment(cx, 60, cx, 420, { dashed: true, tone: 'muted', width: 2 })
	};
	const w = o.thin ? 2 : 3;
	if (o.torch !== false) out.torch = torch(sx, sy, si, ci);
	out.inRay = segment(sx, sy, cx, B, {
		tone: 'accent',
		width: w,
		arrow: 'end',
		alpha: o.thin ? 0.6 : 1
	});
	if (o.water !== false)
		out.outRay = segment(cx, B, cx + OUT * sr, B + OUT * cr, {
			tone: 'given',
			width: w,
			arrow: 'end',
			alpha: o.thin ? 0.6 : 1
		});
	if (o.ghost)
		out.ghost = segment(cx, B, cx + OUT * si, B + OUT * ci, {
			dashed: true,
			tone: 'muted',
			width: 1.5,
			alpha: 0.6
		});
	const arcs = o.arcs ?? 'labels';
	if (arcs !== 'none') {
		out.angI = angle(cx, B, 90, 90 + i, { r: 56, tone: 'accent', alpha: i === 0 ? 0 : 1 });
		const values = arcs === 'values';
		const lx = values ? cx - 72 : Math.min(cx - 14, cx - 84 * Math.sin(rad(i / 2)));
		const ly = values ? B - 22 : B - 84 * Math.cos(rad(i / 2));
		out.iL = text(lx, ly, arcs === 'values' ? `$i = ${i}^\\circ$` : '$i$', {
			size: 19,
			tone: 'accent',
			anchor: 'end'
		});
		if (o.water !== false) {
			out.angR = angle(cx, B, 270, 270 + r, { r: 56, tone: 'given', alpha: i === 0 ? 0 : 1 });
			const rx = values ? cx + 72 : Math.max(cx + 14, cx + 84 * Math.sin(rad(r / 2)));
			const ry = values ? B + 30 : B + 84 * Math.cos(rad(r / 2));
			out.rL = text(rx, ry, arcs === 'values' ? `$r = ${fmt(r)}^\\circ$` : '$r$', {
				size: 19,
				tone: 'given',
				anchor: 'start'
			});
		}
	}
	return out;
}

function intoWater(revealed: boolean) {
	return {
		scene: { entities: beam(40, { water: revealed, ghost: revealed, arcs: 'values' }) },
		metrics: { i: '40°', r: revealed ? '28.9°' : '?', v: '?', n: '?' }
	};
}

function tilt(i: number) {
	const r = refract(i);
	return {
		scene: {
			entities: {
				...beam(i),
				read: text(760, 400, `$i = ${i}^\\circ \\;\\to\\; r = ${fmt(r)}^\\circ$`, {
					size: 20,
					anchor: 'end'
				})
			}
		},
		metrics: { i: `${i}°`, r: `${fmt(r)}°`, v: '?', n: '?' }
	};
}

// ── Step 4: the beam as wave crests ─────────────────────────────────────────
const LAMBDA = 48; // crest spacing in air, scene units
const WIDTH = 110; // beam width in air

function crests(): Entities {
	const i = 40;
	const r = refract(i);
	const si = Math.sin(rad(i));
	const ci = Math.cos(rad(i));
	const sr = Math.sin(rad(r));
	const cr = Math.cos(rad(r));
	const l2 = LAMBDA / N;
	const w2 = (WIDTH * cr) / ci;
	const out: Entities = {
		...beam(40, { arcs: 'none', torch: false, thin: true })
	};
	const inStage = (x: number, y: number) => x >= 30 && x <= 770 && y >= 50 && y <= 415;
	const put = (id: string, x1: number, y1: number, x2: number, y2: number, tone: Tone) => {
		if (inStage(x1, y1) && inStage(x2, y2) && Math.hypot(x2 - x1, y2 - y1) > 4)
			out[id] = segment(x1, y1, x2, y2, { tone, width: 3 });
	};
	for (let k = -6; k <= 6; k++) {
		// Air: points k·λ·d + s·n, with d = (sin i, cos i) and n = (cos i, −sin i), above the surface.
		const sAir = Math.max(-WIDTH / 2, (k * LAMBDA * ci) / si);
		if (sAir < WIDTH / 2) {
			const p = (s: number) => [400 + k * LAMBDA * si + s * ci, B + k * LAMBDA * ci - s * si];
			const [x1, y1] = p(sAir);
			const [x2, y2] = p(WIDTH / 2);
			put(`a${k + 6}`, x1!, y1!, x2!, y2!, 'accent');
		}
		// Water: the same with r and the shorter spacing, below the surface.
		const sWater = Math.min(w2 / 2, (k * l2 * cr) / sr);
		if (sWater > -w2 / 2) {
			const p = (s: number) => [400 + k * l2 * sr + s * cr, B + k * l2 * cr - s * sr];
			const [x1, y1] = p(-w2 / 2);
			const [x2, y2] = p(sWater);
			put(`w${k + 6}`, x1!, y1!, x2!, y2!, 'given');
		}
	}
	out.fastL = text(610, 120, 'air: light fast, crests far apart', { size: 17, tone: 'accent' });
	out.slowL = text(200, 395, 'water: slower, crests closer together', { size: 17, tone: 'given' });
	return out;
}

// ── Steps 1 and 6: the straw in a glass ─────────────────────────────────────
const SURF = 220; // water level in the glass
const ENTRY = [350, SURF] as const; // where the straw enters the water
const TIP = [350 + 160 / 3, SURF + 160] as const; // real tip of the straw
const STRAW_TOP = [300, 70] as const;
const EYE = [110, 60] as const;

/** Where the ray from the tip to the eye crosses the surface (Snell's law, by halving). */
function surfacePoint() {
	let lo: number = EYE[0];
	let hi: number = TIP[0];
	for (let k = 0; k < 60; k++) {
		const x = (lo + hi) / 2;
		const sinW = (TIP[0] - x) / Math.hypot(TIP[0] - x, TIP[1] - SURF);
		const sinA = (x - EYE[0]) / Math.hypot(x - EYE[0], SURF - EYE[1]);
		if (sinA > N * sinW) hi = x;
		else lo = x;
	}
	return (lo + hi) / 2;
}
const SX = surfacePoint();
/** Where the tip seems to be: the traced-back ray meets the vertical through the tip. */
const SEEN_TIP = [TIP[0], SURF + ((TIP[0] - SX) * (SURF - EYE[1])) / (SX - EYE[0])] as const;

function glass(): Entities {
	return {
		glass: polygon([250, 170, 470, 170, 450, 400, 270, 400], { tone: 'muted', width: 3, fill: 0 }),
		water: polygon(
			[
				250 + (20 * (SURF - 170)) / 230,
				SURF,
				470 - (20 * (SURF - 170)) / 230,
				SURF,
				450,
				400,
				270,
				400
			],
			{ tone: 'blue', fill: 0.25, width: 0 }
		),
		...eye(EYE[0], EYE[1], SX - EYE[0], SURF - EYE[1]),
		strawUp: segment(STRAW_TOP[0], STRAW_TOP[1], ENTRY[0], ENTRY[1], {
			tone: 'accent',
			width: 9
		}),
		strawSeen: segment(ENTRY[0], ENTRY[1], SEEN_TIP[0], SEEN_TIP[1], { tone: 'accent', width: 9 })
	};
}

function strawProblem(): Entities {
	return {
		...glass(),
		strawL: text(STRAW_TOP[0] + 40, STRAW_TOP[1] + 4, 'straw', { size: 16, anchor: 'start' }),
		q: text(520, 40, 'Why does the straw look broken at the surface?', {
			size: 20,
			tone: 'unknown'
		})
	};
}

function strawExplained(): Entities {
	return {
		...glass(),
		strawReal: segment(ENTRY[0], ENTRY[1], TIP[0], TIP[1], {
			tone: 'accent',
			width: 3,
			dashed: true,
			alpha: 0.6
		}),
		tip: counter(TIP[0], TIP[1], { r: 6, tone: 'accent' }),
		tipL: text(TIP[0] + 14, TIP[1], 'real tip', { size: 15, tone: 'accent', anchor: 'start' }),
		seenTip: counter(SEEN_TIP[0], SEEN_TIP[1], { r: 8, tone: 'accent', alpha: 0.4 }),
		seenL: text(490, SEEN_TIP[1] - 4, 'where you see the tip', {
			size: 15,
			tone: 'muted',
			anchor: 'start'
		}),
		pointer: segment(486, SEEN_TIP[1] - 4, SEEN_TIP[0] + 12, SEEN_TIP[1], {
			tone: 'muted',
			width: 1.5
		}),
		r1: ray(TIP[0], TIP[1], SX, SURF, 'given'),
		r2: ray(SX, SURF, EYE[0] + 26, EYE[1] + ((SURF - EYE[1]) * 26) / (SX - EYE[0]), 'given'),
		back: segment(SX, SURF, SEEN_TIP[0], SEEN_TIP[1], {
			dashed: true,
			tone: 'muted',
			width: 2
		}),
		sNormal: segment(SX, SURF - 50, SX, SURF + 50, { dashed: true, tone: 'muted', width: 1.5 }),
		awayL: text(560, 120, 'bends away from the normal', { size: 16, tone: 'given' })
	};
}

// ── Step 7: the pool ────────────────────────────────────────────────────────
const TOP = 160; // pool surface
const BOT = 360; // 2.0 m down, 100 units per metre
const CX = 330;

function pool(): Entities {
	const aw = rad(5); // in water, from the vertical
	const aa = Math.asin(N * Math.sin(aw)); // in air
	const dxs = (BOT - TOP) * Math.tan(aw);
	const dxe = (TOP - 76) * Math.tan(aa);
	const seen = TOP + dxs / Math.tan(aa); // where the traced-back rays meet
	const out: Entities = {
		pool: polygon([100, TOP, 560, TOP, 560, BOT, 100, BOT], { tone: 'blue', fill: 0.25, width: 2 }),
		...eye(CX, 52, 0, 1),
		coin: counter(CX, BOT - 8, { r: 9, style: 'coin', tone: 'given' }),
		seenCoin: counter(CX, seen, { r: 9, style: 'coin', tone: 'given', alpha: 0.4 }),
		dSeen: segment(620, TOP, 620, seen, { arrow: 'both', width: 2, tone: 'muted' }),
		dSeenL: text(620, seen + 20, 'looks 1.5 m', { size: 16, tone: 'muted' }),
		dReal: segment(710, TOP, 710, BOT, { arrow: 'both', width: 2, tone: 'ink' }),
		dRealL: text(710, BOT + 20, 'really 2.0 m', { size: 16 })
	};
	[-1, 1].forEach((sgn, k) => {
		out[`w${k}`] = ray(CX, BOT, CX + sgn * dxs, TOP, 'given', false);
		out[`a${k}`] = ray(CX + sgn * dxs, TOP, CX + sgn * (dxs + dxe), 76, 'given');
		out[`b${k}`] = segment(CX + sgn * dxs, TOP, CX, seen, {
			dashed: true,
			tone: 'muted',
			width: 2
		});
	});
	return out;
}

const lesson: LessonInput = {
	id: 'refraction',
	title: 'Refraction: why a straw looks bent',
	summary:
		'Put a straw in a glass of water and it looks broken at the surface. Light changes speed as it enters the water, and that bends it. Find out by how much.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['reflection', 'wave-speed'],
	metrics: [
		{ key: 'i', label: 'Angle in air' },
		{ key: 'r', label: 'Angle in water' },
		{ key: 'v', label: 'Speed in water' },
		{ key: 'n', label: 'Refractive index' }
	],
	goals: [
		{
			text: 'See that light bends towards the normal as it goes from air into water, and away from it coming out',
			step: 3
		},
		{
			text: 'Explain the bending with a change of speed, using wave crests and $v = f\\lambda$',
			step: 4
		},
		{
			text: 'Use the refractive index: $n = \\frac{c}{v}$ and $\\frac{\\sin i}{\\sin r} = n$',
			step: 5
		},
		{ text: 'Explain why a straw looks bent and water looks shallower than it is', step: 7 }
	],
	steps: [
		{
			short: 'A bent straw',
			chapter: 'problem',
			title: 'Why does the straw look broken?',
			body: [
				'Put a straw in a glass of water and look from the side. The straw seems to <b>snap</b> at the water’s surface, and the bottom part looks raised.',
				'Pull it out and it is perfectly straight. Nothing happened to the straw. <b>So what is the water doing to the light?</b>'
			],
			changes: ['+ glass of water', '+ straw that looks broken', '+ eye'],
			metrics: { i: '?', r: '?', v: '?', n: '?' },
			scene: { entities: strawProblem() }
		},
		{
			short: 'Into the water',
			chapter: 'predict',
			title: 'Which way does the beam go?',
			body: [
				'Shine a torch into a tank of water at 40° to the normal. Does the beam carry straight on when it enters the water?'
			],
			revealBody: [
				'The beam <b>bends towards the normal</b>: in the water it makes only about 29° with the normal. Bending as light passes from one material into another is called <b>refraction</b>. The angle in the water is the <b>angle of refraction</b> $r$.'
			],
			changes: [
				'− glass and straw',
				'+ air and water with a normal',
				'+ torch beam at 40°',
				'~ (after you answer) the beam in the water'
			],
			metrics: intoWater(false).metrics,
			predict: {
				question: 'In the water, the beam…',
				choices: [
					{
						text: 'carries straight on',
						hint: 'Look at the straw again: something happens to light at the surface. Here it changes direction.'
					},
					{ text: 'bends towards the normal', correct: true },
					{
						text: 'bends away from the normal',
						hint: 'Away from the normal happens when light comes out of water into air. Going in, it bends the other way.'
					},
					{
						text: 'bounces off the water instead',
						hint: 'A little light does reflect, but most goes into the water. Watch where that part goes.'
					}
				]
			},
			scene: intoWater(false).scene,
			live: ({ revealed }) => (revealed ? intoWater(true) : {})
		},
		{
			short: 'Tilt the torch',
			chapter: 'explore',
			title: 'Bigger angle, bigger bend',
			body: [
				'Tilt the torch. Going into water, the beam always bends <b>towards the normal</b>, so $r$ is smaller than $i$. The bigger $i$, the bigger the bend: at 80° the beam leaves at only 47.8°.',
				'At $i = 0^\\circ$, straight down the normal, the beam doesn’t bend at all.'
			],
			callout: {
				kind: 'warn',
				text: 'Straight down the normal there is no bend, but the light still slows down. Bending is what happens when light hits the boundary at a slant.'
			},
			changes: ['− the “no bend” line', '+ angle arcs and readout', '+ angle slider'],
			metrics: tilt(40).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'i', label: 'Angle in air (°)', min: 0, max: 80, step: 10, value: 40 }]
			},
			scene: tilt(40).scene,
			live: (v) => tilt(Number(v.i))
		},
		{
			short: 'Slower in water',
			chapter: 'derive',
			title: 'Why slowing down bends light',
			body: [
				'Light is a wave, and it travels <b>more slowly in water</b> than in air. Look at one crest as it reaches the surface at a slant. Its left end hits the water first and slows down, while the right end is still racing through the air.',
				'So the crest swings round, like a cart whose left wheels roll off the road onto sand. The beam now points more steeply down: <b>towards the normal</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The frequency $f$ can’t change at the surface: every crest that arrives must leave. So in $v = f\\lambda$, a smaller speed means a shorter wavelength. That is why the crests bunch up.'
			},
			changes: [
				'− slider and torch',
				'+ the beam drawn as wave crests',
				'+ crests closer together in the water'
			],
			metrics: { i: '40°', r: '28.9°', v: 'slower than in air', n: '?' },
			scene: { entities: crests() }
		},
		{
			short: 'The refractive index',
			chapter: 'derive',
			title: 'How much slower, how much bend',
			body: [
				'Light in water travels at $2.26 \\times 10^8$ m/s, against $c = 3.00 \\times 10^8$ m/s in a vacuum (air is almost the same). The <b>refractive index</b> says how many times slower: <b>$n = \\frac{c}{v}$</b> $= 1.33$ for water. It has no unit.',
				'The same number fixes the bend. The <b>sine</b> of an angle (in a right-angled triangle, the opposite side divided by the longest side) grows as the angle grows. <b>Snell’s law</b> says <b>$\\frac{\\sin i}{\\sin r} = n$</b>. Check at 40°: $\\frac{0.643}{0.483} = 1.33$.'
			],
			callout: {
				kind: 'tip',
				text: 'Glass has $n = 1.50$, so light crosses it at $2.00 \\times 10^8$ m/s. In diamond ($n = 2.42$) it slows to less than half its speed in air, and bends a lot.'
			},
			changes: [
				'− the crests',
				'+ the ray picture moved left',
				'+ the working: n = c/v and Snell’s law'
			],
			metrics: { i: '40°', r: '28.9°', v: '2.26 × 10⁸ m/s', n: '1.33' },
			scene: {
				entities: {
					...beam(40, { cx: 240, arcs: 'values', waterW: 420 }),
					work: panel(
						490,
						40,
						285,
						[
							'$n = \\dfrac{c}{v}$',
							'$= \\dfrac{3.00 \\times 10^8}{2.26 \\times 10^8} = 1.33$',
							'$\\dfrac{\\sin i}{\\sin r} = n$',
							'$\\dfrac{\\sin 40^\\circ}{\\sin 28.9^\\circ} = \\dfrac{0.643}{0.483} = 1.33$'
						],
						{ title: 'Water', size: 17, lineH: 34, highlight: 3 }
					),
					others: text(632, 330, 'glass 1.50 · diamond 2.42', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'The straw explained',
			chapter: 'insight',
			title: 'Your brain traces light back in straight lines',
			body: [
				'Now the light runs the other way: out of the water into the air. It speeds up, so it bends <b>away from the normal</b>.',
				'Light from the tip of the straw bends at the surface on its way to your eye. Your brain assumes light travels in straight lines, so it traces the ray straight back and sees the tip <b>higher</b> than it really is. Every point of the underwater straw is lifted the same way, so the straw looks broken at the surface.'
			],
			changes: [
				'− the panel and the ray picture',
				'+ the glass, with the real straw dashed',
				'+ a ray from the tip to your eye, traced back'
			],
			metrics: { i: '?', r: '?', v: '2.26 × 10⁸ m/s', n: '1.33' },
			scene: { entities: strawExplained() }
		},
		{
			short: 'Deeper than it looks',
			chapter: 'insight',
			title: 'Water is deeper than it looks',
			body: [
				'Look straight down into a pool. Light from a coin on the bottom bends away from the normal as it leaves the water, and the lines your brain traces back meet higher up.',
				'From straight above, water looks about <b>three-quarters</b> as deep as it really is: the real depth divided by $n = 1.33$. A pool 2.0 m deep looks only 1.5 m deep.'
			],
			callout: {
				kind: 'warn',
				text: 'Never judge the depth of a river, well or pool by looking. It is deeper than it looks, about a third deeper again.'
			},
			changes: ['− glass and straw', '+ pool 2.0 m deep with a coin', '+ two rays traced back'],
			metrics: { i: '?', r: '?', v: '2.26 × 10⁸ m/s', n: '1.33' },
			scene: { entities: pool() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Refraction</b> is light bending as it passes from one material into another.</li><li>Into a slower material (air → water) it bends <b>towards</b> the normal; out of it, away.</li><li>It bends because one side of each crest slows down first. Along the normal, no bend.</li><li><b>Refractive index:</b> $n = \\frac{c}{v}$. Water 1.33, glass 1.50, diamond 2.42.</li><li><b>Snell’s law:</b> $\\frac{\\sin i}{\\sin r} = n$. Straws look bent and water looks shallow.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: coming out of water, light bends away from the normal. Tilt it far enough and it can’t get out at all.'
			},
			changes: ['− pool', '+ the ray picture and the rules'],
			metrics: { i: '40°', r: '28.9°', v: '2.26 × 10⁸ m/s', n: '1.33' },
			scene: {
				entities: {
					...beam(40, { arcs: 'values' }),
					fast: text(640, 200, 'faster', { size: 18, tone: 'accent' }),
					slow: text(640, 290, 'slower', { size: 18, tone: 'given' }),
					rule: text(615, 340, 'Slower → bends towards the normal.', { size: 16 }),
					rule2: text(630, 395, '$\\dfrac{\\sin i}{\\sin r} = n = \\dfrac{c}{v}$', { size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Light travels at $3.0 \\times 10^8$ m/s in air and $2.0 \\times 10^8$ m/s in a glass. What is the glass’s refractive index?',
			answer: 1.5,
			explain: '$n = \\frac{c}{v} = \\frac{3.0}{2.0} = 1.5$.'
		},
		{
			kind: 'choice',
			question: 'A beam of light goes at an angle from water out into air. It bends…',
			choices: [
				{ text: 'towards the normal' },
				{ text: 'away from the normal', correct: true },
				{ text: 'not at all' },
				{ text: 'back into the water every time' }
			],
			explain: 'Going into a faster material, light bends away from the normal.'
		},
		{
			kind: 'choice',
			question: 'A beam of light hits a glass block straight on, along the normal. It…',
			choices: [
				{ text: 'bends towards the normal' },
				{ text: 'bends away from the normal' },
				{ text: 'goes straight through without bending', correct: true },
				{ text: 'reflects back' }
			],
			explain: 'Along the normal, both sides of each crest slow down together, so there is no bend.'
		}
	]
};

export default lesson;
