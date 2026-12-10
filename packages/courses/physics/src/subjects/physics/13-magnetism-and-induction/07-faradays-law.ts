import type { Entity, Tone } from '@dfs/engine';
import {
	angle,
	arc,
	axes,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/07-faradays-law.md
 * No physics kit yet: the charging pad and phone are rects with flat coils as
 * side-on polygon ellipses, the field into the screen is a faint box of "×"
 * marks (as in magnetic-force-on-charges and lenzs-law), the meter is a box,
 * arc scale and needle (as in generators), the side-on coil is a thick segment
 * with a normal arrow, and flux–time graphs are axes + plot.
 *
 * Lab coil: 100 turns, 10 cm × 10 cm (A = 0.010 m²), B = 0.40 T, so 4.0 mWb a
 * turn face-on. Switch-on 0 → 0.40 T in 0.20 s → 2.0 V; in 0.05/0.10/0.40/0.80 s
 * → 8.0/4.0/1.0/0.50 V. Switch-off in 0.050 s → 8.0 V, reversed.
 */

type Entities = Record<string, Entity>;

const N = 100;
const AREA = 0.01;
const BMAX = 0.4;
const PHI = BMAX * AREA; // Wb per turn
const emfFor = (dt: number) => (N * PHI) / dt;

// ── pieces ──────────────────────────────────────────────────────────────────

/** Ellipse as a polygon. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 28) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width });

/** True if (x, y) is within `m` of the segment from (ax, ay) to (bx, by). */
function nearSeg(x: number, y: number, ax: number, ay: number, bx: number, by: number, m: number) {
	const dx = bx - ax;
	const dy = by - ay;
	const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
	return Math.hypot(x - ax - t * dx, y - ay - t * dy) < m;
}

/** True if (x, y) is within `m` of the edge of the rect (x0, y0)–(x1, y1). */
const nearRect = (
	x: number,
	y: number,
	x0: number,
	y0: number,
	x1: number,
	y1: number,
	m: number
) =>
	nearSeg(x, y, x0, y0, x1, y0, m) ||
	nearSeg(x, y, x1, y0, x1, y1, m) ||
	nearSeg(x, y, x1, y1, x0, y1, m) ||
	nearSeg(x, y, x0, y1, x0, y0, m);

/** The field into the screen: a faint box with "×" marks every 60 units, kept clear where `clear` says. */
function fieldIn(
	x0: number,
	y0: number,
	x1: number,
	y1: number,
	clear: (x: number, y: number) => boolean,
	label: string
): Entities {
	const out: Entities = {
		box: rect(x0, y0, x1 - x0, y1 - y0, { tone: 'blue', fill: 0.06 }),
		boxL: text((x0 + x1) / 2, y0 - 16, label, { size: 16, tone: 'blue' })
	};
	for (let i = 0; x0 + 30 + i * 60 < x1 - 10; i++)
		for (let j = 0; y0 + 30 + j * 60 < y1 - 10; j++) {
			const x = x0 + 30 + i * 60;
			const y = y0 + 30 + j * 60;
			if (!clear(x, y)) out[`x${i}_${j}`] = text(x, y, '×', { size: 20, tone: 'muted' });
		}
	return out;
}

// ── steps 1, 8, 9: the charging pad and the phone ───────────────────────────
function charger(): Entities {
	const out: Entities = {
		pad: rect(80, 330, 300, 40, { tone: 'muted', fill: 0.3, width: 2 }),
		padCoil: polygon(ellipse(230, 350, 100, 9), { tone: 'accent', width: 3, fill: 0 }),
		padL: text(230, 398, 'charging pad', { size: 16 }),
		phone: rect(110, 190, 240, 40, { tone: 'ink', fill: 0.12, width: 2 }),
		phoneCoil: polygon(ellipse(230, 210, 80, 8), { tone: 'accent', width: 3, fill: 0 }),
		phoneL: text(362, 210, 'phone', { size: 16, anchor: 'start' })
	};
	[170, 200, 230, 260, 290].forEach((x, i) => {
		out[`fl${i}`] = arrow(x, 336, x, 130, 'teal', 2.5);
	});
	return out;
}

function chargerQuestion(): Entities {
	return {
		...charger(),
		n0: text(470, 140, 'Nothing moves.', { size: 18, anchor: 'start' }),
		n1: text(470, 180, 'No wire joins them.', { size: 18, anchor: 'start' }),
		n2: text(470, 220, 'The battery still charges.', { size: 18, anchor: 'start' }),
		n3: text(470, 290, 'Where does the voltage', { size: 18, anchor: 'start', tone: 'unknown' }),
		n4: text(470, 318, 'come from?', { size: 18, anchor: 'start', tone: 'unknown' })
	};
}

// ── step 2: a coil in an electromagnet's field, with a meter ────────────────
const COIL = { x0: 120, y0: 140, x1: 320, y1: 340 };
const NEEDLE = { x: 590, y: 255, len: 85 };
const LEAD_A = [320, 310, 640, 310, 640, 270];
const LEAD_B = [320, 290, 560, 290, 560, 270];

function labScene(revealed: boolean): Entities {
	const clear = (x: number, y: number) =>
		nearRect(x, y, COIL.x0, COIL.y0, COIL.x1, COIL.y1, 22) ||
		nearSeg(x, y, 320, 310, 400, 310, 22) ||
		nearSeg(x, y, 320, 290, 400, 290, 22);
	const th = ((revealed ? 40 : 0) * Math.PI) / 180;
	const out: Entities = {
		...fieldIn(40, 60, 400, 400, clear, 'B into the screen, from an electromagnet'),
		coil: rect(COIL.x0, COIL.y0, COIL.x1 - COIL.x0, COIL.y1 - COIL.y0, {
			tone: 'accent',
			width: 5,
			fill: 0
		}),
		coilL: text(220, 374, 'coil: 100 turns, 10 cm × 10 cm', { size: 16 }),
		meterBox: rect(500, 120, 180, 150, { tone: 'muted', fill: 0.06, width: 2 }),
		scale: arc(NEEDLE.x, NEEDLE.y, 95, 150, 30, { tone: 'ink' }),
		zero: text(NEEDLE.x, 142, '0', { size: 16 }),
		minus: text(518, 196, '−', { size: 20 }),
		plus: text(662, 196, '+', { size: 20 }),
		needle: segment(
			NEEDLE.x,
			NEEDLE.y,
			NEEDLE.x + NEEDLE.len * Math.sin(th),
			NEEDLE.y - NEEDLE.len * Math.cos(th),
			{ width: 3, tone: 'error' }
		),
		leadA: polygon(LEAD_A, { open: true, width: 2 }),
		leadB: polygon(LEAD_B, { open: true, width: 2 }),
		how: text(590, 345, 'B: 0 → 0.40 T in 0.20 s', { size: 16 })
	};
	if (revealed) {
		out.read = text(590, 375, '2.0 V while B grows', { size: 17, tone: 'result' });
		out.read2 = text(590, 402, '0 V once steady', { size: 17 });
	} else out.read = text(590, 375, 'reading: ?', { size: 17, tone: 'unknown' });
	return out;
}

// ── step 3: flux, the coil seen side-on ─────────────────────────────────────
const SIDE = { cx: 235, cy: 220, half: 100 };
const LINE_YS = Array.from({ length: 12 }, (_, k) => 82.5 + 25 * k);
const ANGLES = [0, 30, 45, 60, 90];
const snapTo = (v: number, list: number[]) =>
	list.reduce((best, x) => (Math.abs(x - v) < Math.abs(best - v) ? x : best), list[0]!);
const fluxMwb = (deg: number) => BMAX * AREA * Math.cos((deg * Math.PI) / 180) * 1000;
const fmtFlux = (deg: number) => (deg >= 90 ? '0' : fluxMwb(deg).toFixed(1));

function sideScene(raw: number) {
	const deg = snapTo(raw, ANGLES);
	const r = (deg * Math.PI) / 180;
	// Normal n = (cos θ, −sin θ) on screen; the coil runs along d = (sin θ, cos θ).
	const nx = Math.cos(r);
	const ny = -Math.sin(r);
	const dx = Math.sin(r);
	const dy = Math.cos(r);
	const reach = SIDE.half * Math.cos(r);
	const out: Entities = {
		bL: text(235, 52, 'B = 0.40 T', { size: 17, tone: 'blue' })
	};
	LINE_YS.forEach((y, k) => {
		const through = Math.abs(y - SIDE.cy) < reach - 0.5;
		out[`fl${k}`] = segment(50, y, 420, y, {
			arrow: 'end',
			tone: through ? 'blue' : 'muted',
			width: through ? 2.5 : 1.5
		});
	});
	out.coil = segment(
		SIDE.cx - SIDE.half * dx,
		SIDE.cy - SIDE.half * dy,
		SIDE.cx + SIDE.half * dx,
		SIDE.cy + SIDE.half * dy,
		{ tone: 'accent', width: 8 }
	);
	out.normal = arrow(SIDE.cx, SIDE.cy, SIDE.cx + 85 * nx, SIDE.cy + 85 * ny, 'teal', 3.5);
	out.normalL = text(SIDE.cx + 112 * nx, SIDE.cy + 112 * ny - 8, 'normal', {
		size: 15,
		tone: 'teal'
	});
	if (deg > 0)
		out.theta = angle(SIDE.cx, SIDE.cy, 0, deg, { r: 40, tone: 'teal', label: '$\\theta$' });
	out.coilL = text(235, 395, 'coil, seen side-on', { size: 16 });
	out.work = panel(
		450,
		110,
		320,
		[
			'$\\Phi = BA\\cos\\theta$',
			`$= 0.40 \\times 0.010 \\times \\cos ${deg}^\\circ$`,
			`$= ${fmtFlux(deg)}$ mWb`,
			'1 Wb = 1 T m²'
		],
		{ title: 'Flux', highlight: 2 }
	);
	return {
		scene: { entities: out },
		metrics: { B: '0.40 T', flux: `${fmtFlux(deg)} mWb`, time: '—', emf: '?' }
	};
}

// ── steps 4, 5, 7: flux–time graphs ─────────────────────────────────────────
const G: Frame = { x: 70, y: 80, w: 330, h: 250, xmin: 0, xmax: 0.6, ymin: 0, ymax: 5 };
const G5: Frame = { ...G, xmax: 1 };
const PHI_MWB = PHI * 1000;

function rateScene(): Entities {
	return {
		ax: axes(G, { xstep: 0.1, ystep: 1, xlabel: 'time (s)', ylabel: 'flux (mWb)' }),
		flux: plot(G, [0, 0, 0.2, PHI_MWB, 0.6, PHI_MWB], { tone: 'result', width: 3.5 }),
		top: point(G, 0.2, PHI_MWB, { tone: 'result', guides: true }),
		rise1: text(sx(G, 0.2) + 12, 215, 'rising: 4.0 mWb in 0.20 s', {
			size: 15,
			anchor: 'start'
		}),
		rise2: text(sx(G, 0.2) + 12, 240, 'EMF = 2.0 V', {
			size: 16,
			anchor: 'start',
			tone: 'result'
		}),
		flat: text(300, sy(G, PHI_MWB) - 22, 'flat: EMF = 0', { size: 16 }),
		work: panel(
			450,
			110,
			320,
			[
				'One turn: $\\varepsilon = \\Delta\\Phi / \\Delta t$',
				'$= 0.0040 \\div 0.20 = 0.020$ V',
				'100 turns: $\\times\\,100$',
				'$\\varepsilon = N\\,\\Delta\\Phi / \\Delta t = 2.0$ V',
				'1 Wb/s = 1 V'
			],
			{ title: 'Faraday’s law', highlight: 3 }
		)
	};
}

const TIMES = [0.05, 0.1, 0.2, 0.4, 0.8];
const fmtV = (v: number) => (v >= 1 ? v.toFixed(1) : v.toFixed(2));

function speedScene(raw: number) {
	const dt = snapTo(raw, TIMES);
	const emf = emfFor(dt);
	return {
		scene: {
			entities: {
				ax: axes(G5, { xstep: 0.2, ystep: 1, xlabel: 'time (s)', ylabel: 'flux (mWb)' }),
				flux: plot(G5, [0, 0, dt, PHI_MWB, 1, PHI_MWB], { tone: 'result', width: 3.5 }),
				top: point(G5, dt, PHI_MWB, { tone: 'result', guides: true }),
				emfL: text(250, 106, `while rising: EMF = ${fmtV(emf)} V`, {
					size: 16,
					tone: 'result'
				}),
				work: panel(
					450,
					110,
					320,
					[
						'$\\Delta\\Phi = 4.0$ mWb, always',
						`$\\Delta t = ${dt.toFixed(2)}$ s`,
						`$\\varepsilon = 100 \\times 0.0040 \\div ${dt.toFixed(2)}$`,
						`$= ${fmtV(emf)}$ V`
					],
					{ title: 'Same change, new time', highlight: 3 }
				)
			}
		},
		metrics: {
			B: '0 → 0.40 T',
			flux: '0 → 4.0 mWb',
			time: `${dt.toFixed(2)} s`,
			emf: `${fmtV(emf)} V`
		}
	};
}

function offScene(revealed: boolean): Entities {
	const out: Entities = {
		ax: axes(G, { xstep: 0.1, ystep: 1, xlabel: 'time (s)', ylabel: 'flux (mWb)' }),
		flux: plot(G, [0, 0, 0.2, PHI_MWB, 0.45, PHI_MWB], { tone: 'result', width: 3.5 }),
		fall: plot(G, [0.45, PHI_MWB, 0.5, 0, 0.6, 0], { tone: 'error', width: 3.5 }),
		fallL: text(300, sy(G, PHI_MWB) - 22, 'switch off: 0.050 s', { size: 16, tone: 'error' }),
		work: panel(
			450,
			110,
			320,
			revealed
				? [
						'$B$: 0.40 T → 0 in 0.050 s',
						'$\\Delta\\Phi = 0.40 \\times 0.010 = 0.0040$ Wb',
						'$\\varepsilon = 100 \\times 0.0040 \\div 0.050$',
						'$= 8.0$ V, the other way'
					]
				: ['$B$: 0.40 T → 0 in 0.050 s', '$\\varepsilon = N\\,\\Delta\\Phi/\\Delta t = ?$'],
			{ title: 'Find the EMF', highlight: revealed ? 3 : 1 }
		)
	};
	if (revealed) {
		out.offL = text(255, 225, 'EMF = 8.0 V,', { size: 16, tone: 'error' });
		out.offL2 = text(255, 250, 'reversed', { size: 16, tone: 'error' });
	}
	return out;
}

// ── step 6: three ways to change the flux ───────────────────────────────────
type Way = 'B' | 'area' | 'turn';
const WAYS: Way[] = ['B', 'area', 'turn'];
const asWay = (v: unknown): Way => (WAYS.includes(String(v) as Way) ? (String(v) as Way) : 'B');

function waysScene(k: Way): Entities {
	const y0 = 160;
	const y1 = 320;
	const [x0, x1] = k === 'area' ? [260, 420] : k === 'turn' ? [150, 230] : [110, 270];
	const clear = (x: number, y: number) =>
		nearRect(x, y, x0, y0, x1, y1, 22) || (k === 'turn' && nearRect(x, y, 110, y0, 270, y1, 14));
	const what = k === 'B' ? '$B$' : k === 'area' ? 'the area $A$' : 'the angle $\\theta$';
	const how =
		k === 'B'
			? 'B: 0 → 0.40 T in 0.20 s'
			: k === 'area'
				? 'pulled in: 10 cm in 0.20 s'
				: 'a quarter turn in 0.20 s';
	const out: Entities = {
		...fieldIn(40, 80, 340, 400, clear, 'B into the screen'),
		coil: polygon([x0, y0, x1, y0, x1, y1, x0, y1], { tone: 'accent', width: 5, fill: 0 }),
		how: text(190, 420, how, { size: 16, tone: k === 'B' ? 'blue' : 'teal' }),
		work: panel(
			455,
			120,
			315,
			[
				'$\\Phi = BA\\cos\\theta$',
				`What changes: ${what}`,
				'$\\Delta\\Phi = 4.0$ mWb in 0.20 s',
				'$\\varepsilon = 2.0$ V'
			],
			{ title: 'Three ways', highlight: 3 }
		)
	};
	if (k === 'area') out.pull = arrow(440, 140, 360, 140, 'teal', 4);
	if (k === 'turn') {
		out.ghost = rect(110, y0, 160, y1 - y0, { tone: 'accent', width: 2, fill: 0, alpha: 0.35 });
		out.spin = arc(190, 240, 100, 62, 118, { arrow: true, tone: 'teal' });
	}
	return out;
}

// ── step 8: the phone's flux never stops changing ───────────────────────────
const G8: Frame = { x: 470, y: 120, w: 290, h: 170, xmin: 0, xmax: 2, ymin: -1.2, ymax: 1.2 };
const wave = (t: number) => Math.sin(2 * Math.PI * t);

function phoneGraph(): Entities {
	return {
		...charger(),
		ax: axes(G8, { xstep: 10, ystep: 10, xlabel: 'time', ylabel: 'flux in the phone’s coil' }),
		curve: plot(G8, sample(G8, wave, 160), { tone: 'result', width: 3 }),
		pA: point(G8, 0.25, 1, { tone: 'muted', r: 7, label: 'A', labelPos: 'ne' }),
		pB: point(G8, 0.5, 0, { tone: 'accent', r: 7, label: 'B', labelPos: 'ne' }),
		kA: text(450, 335, 'A: steady for an instant, EMF = 0', { size: 16, anchor: 'start' }),
		kB: text(450, 362, 'B: changing fastest, biggest EMF', { size: 16, anchor: 'start' }),
		fast: text(450, 400, 'more than 100 000 swings a second', {
			size: 16,
			anchor: 'start',
			tone: 'result'
		})
	};
}

// ── metrics ─────────────────────────────────────────────────────────────────
const M_NONE = { B: '?', flux: '?', time: '?', emf: '?' };
const M_ON = { B: '0 → 0.40 T', flux: '0 → 4.0 mWb', time: '0.20 s', emf: '2.0 V' };
const M_OFF = { B: '0.40 T → 0', flux: '4.0 mWb → 0', time: '0.050 s', emf: '8.0 V' };

const lesson: LessonInput = {
	id: 'faradays-law',
	title: 'Faraday’s law: changing flux makes voltage',
	summary:
		'A phone charges on a pad with no wire and nothing moving. Find out what really makes an induced voltage, and calculate exactly how big it is.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['generators', 'field-of-a-current'],
	metrics: [
		{ key: 'B', label: 'Field' },
		{ key: 'flux', label: 'Flux' },
		{ key: 'time', label: 'Time' },
		{ key: 'emf', label: 'EMF' }
	],
	goals: [
		{ text: 'Calculate magnetic flux with $\\Phi = BA\\cos\\theta$', step: 3 },
		{
			text: 'Use Faraday’s law, $\\varepsilon = N\\,\\Delta\\Phi / \\Delta t$, to find an induced EMF',
			step: 4
		},
		{
			text: 'Explain that changing $B$, the area or the angle all induce an EMF, but a steady flux does not',
			step: 6
		}
	],
	steps: [
		{
			short: 'No wire, no motion',
			chapter: 'problem',
			title: 'How does the phone get its voltage?',
			body: [
				'Lay a phone on a wireless charging pad and its battery starts to fill. There is a flat coil of wire in the pad and another in the back of the phone.',
				'No wire joins the two coils, and nothing moves. In the generator lesson, a magnet or a coil had to move to make a current. <b>So where does the phone’s voltage come from?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The pad’s coil carries a current, so it makes a magnetic field, as you saw in the field of a current. Some of that field passes through the phone’s coil.'
			},
			changes: ['+ charging pad and phone', '+ field from the pad’s coil', '+ the question'],
			metrics: M_NONE,
			scene: { entities: chargerQuestion() }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'A coil in an electromagnet’s field',
			body: [
				'Here is a model you can measure. A square coil of 100 turns sits still in the field of an electromagnet. Nothing in the picture can move.',
				'Turn up the electromagnet’s current: its field through the coil grows from 0 to 0.40 T in 0.20 s, then stays at 0.40 T. When does the meter show a voltage?'
			],
			revealBody: [
				'The needle kicks to <b>2.0 V while the field grows</b>, and falls back to zero the moment the field stops changing. A steady 0.40 T, however long it lasts, gives nothing.',
				'Nothing moved, yet a voltage appeared. What matters is not motion but <b>change</b>.'
			],
			changes: [
				'− charger',
				'+ coil in an electromagnet’s field',
				'+ meter',
				'~ (after you answer) 2.0 V while B grows, 0 V once steady'
			],
			metrics: { B: '0 → 0.40 T', flux: '?', time: '0.20 s', emf: '?' },
			predict: {
				question: 'The meter shows a voltage…',
				choices: [
					{
						text: 'once the field is strong and steady at 0.40 T',
						hint: 'Hold the field steady at 0.40 T and the needle sits at zero. Strength alone does nothing.'
					},
					{ text: 'only while the field is growing', correct: true },
					{
						text: 'never: nothing is moving',
						hint: 'In the generator something moved. Here the needle kicks when you only turn up the electromagnet.'
					},
					{
						text: 'never: a coil needs a battery to make a voltage',
						hint: 'A bicycle dynamo has no battery, and the coil inside it still makes a voltage.'
					}
				]
			},
			scene: { entities: labScene(false) },
			live: ({ revealed }) => ({
				scene: { entities: labScene(revealed === true) },
				metrics: {
					B: '0 → 0.40 T',
					flux: '?',
					time: '0.20 s',
					emf: revealed === true ? '2.0 V' : '?'
				}
			})
		},
		{
			short: 'Counting field lines',
			chapter: 'explore',
			title: 'Flux: how much field goes through',
			body: [
				'Count the field lines that pass through the coil. Turn it and fewer get through; edge-on, none do. The amount of field passing through a loop is its <b>magnetic flux</b>, $\\Phi$ (the Greek letter phi).',
				'Face-on, $\\Phi = B \\times A$, where $A$ is the loop’s area. Turned so its normal (a line straight out of its face) makes an angle $\\theta$ with the field, only $A\\cos\\theta$ faces the field, so <b>$\\Phi = BA\\cos\\theta$</b>. The unit is the weber (Wb): 1 Wb = 1 T m².'
			],
			callout: {
				kind: 'tip',
				text: 'Our coil is 10 cm × 10 cm, so $A = 0.10 \\times 0.10 = 0.010\\ \\text{m}^2$. Face-on in 0.40 T, each turn has a flux of 0.0040 Wb = 4.0 mWb.'
			},
			changes: ['− face-on view', '+ coil seen side-on', '+ angle slider'],
			metrics: sideScene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'th', label: 'angle θ (°)', min: 0, max: 90, step: 15, value: 0, snaps: ANGLES }
				]
			},
			scene: sideScene(0).scene,
			live: (v) => sideScene(Number(v.th))
		},
		{
			short: 'Faraday’s law',
			chapter: 'derive',
			title: 'EMF is the rate of change of flux',
			body: [
				'Faraday measured it carefully. The <b>EMF</b> (electromotive force: the voltage a source makes, the energy it gives each coulomb) in one loop equals how fast the flux through it changes, $\\Delta\\Phi / \\Delta t$. On a graph of flux against time, that is the <b>slope</b>.',
				'One turn: 0.0040 Wb in 0.20 s gives 0.020 V. A coil of $N$ turns is $N$ loops in series, like cells in a row, so their EMFs add: <b>$\\varepsilon = N\\,\\Delta\\Phi / \\Delta t$</b> = 100 × 0.020 V = 2.0 V. Units: 1 Wb/s = 1 T m²/s = 1 V.'
			],
			callout: {
				kind: 'concept',
				text: 'The full law has a minus sign, $\\varepsilon = -N\\,\\Delta\\Phi / \\Delta t$. It tells you which way the current flows. Lenz’s law, next, explains it.'
			},
			changes: ['− side-on coil', '+ flux–time graph', '+ Faraday’s law worked out'],
			metrics: M_ON,
			scene: { entities: rateScene() }
		},
		{
			short: 'Faster and slower',
			chapter: 'explore',
			title: 'Make the same change faster',
			body: [
				'The field always ends at 0.40 T, so the flux always changes by the same 4.0 mWb. Only the time changes. Halve the time, and the slope doubles, and so does the EMF.',
				'Switch on in 0.05 s and you get 8.0 V. Take 0.80 s and you get only 0.50 V. <b>It’s the speed of the change that counts</b>, not how much flux there is at the end.'
			],
			callout: {
				kind: 'warn',
				text: 'Big flux does not mean big EMF. On the flat part of the graph the flux is at its biggest, 4.0 mWb, and the EMF is zero.'
			},
			changes: ['+ slider: switch-on time', '~ the ramp’s slope and the EMF'],
			metrics: speedScene(0.2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'dt',
						label: 'switch-on time (s)',
						min: 0.05,
						max: 0.8,
						step: 0.05,
						value: 0.2,
						snaps: TIMES
					}
				]
			},
			scene: speedScene(0.2).scene,
			live: (v) => speedScene(Number(v.dt))
		},
		{
			short: 'Three ways to change Φ',
			chapter: 'insight',
			title: 'Change B, the area or the angle',
			body: [
				'$\\Phi = BA\\cos\\theta$ has three parts, and changing any one of them changes the flux. Grow the field. Pull the coil into the field, so more area is inside. Or turn the coil, so the angle changes.',
				'Each change here takes the flux through 4.0 mWb in 0.20 s, so each gives 2.0 V. The generators you met earlier moved a magnet or spun a coil: those are <b>ways of changing flux</b>. Faraday’s law covers them all.'
			],
			callout: {
				kind: 'insight',
				text: 'Turning the coil gives 2.0 V on average. The EMF grows as it turns and is biggest as the coil comes edge-on, where the flux changes fastest.'
			},
			changes: [
				'− graph',
				'+ coil in the field again',
				'+ toggle: change B, change area, turn the coil'
			],
			metrics: M_ON,
			interact: {
				kind: 'toggle',
				key: 'way',
				label: 'How the flux changes',
				value: 'B',
				options: [
					{ value: 'B', label: 'change B' },
					{ value: 'area', label: 'change area' },
					{ value: 'turn', label: 'turn the coil' }
				]
			},
			scene: { entities: waysScene('B') },
			live: (v) => ({ scene: { entities: waysScene(asWay(v.way)) } })
		},
		{
			short: 'Switch it off',
			chapter: 'technique',
			title: 'What happens when the field is switched off?',
			body: [
				'Now switch the electromagnet off. Its field falls from 0.40 T to zero in 0.050 s. The field ends at nothing, but the flux has changed by 4.0 mWb.',
				'<b>What EMF does the coil make while the field falls?</b>'
			],
			revealBody: [
				'<b>8.0 V</b>: four times the switch-on EMF, because the flux falls four times as fast. The needle kicks the <b>other way</b>: falling flux drives current the opposite way round.'
			],
			changes: ['− coil', '+ graph with a switch-off', '~ (after you answer) 8.0 V, reversed'],
			metrics: { ...M_OFF, emf: '?' },
			interact: {
				kind: 'input',
				prompt: 'EMF, in volts',
				answer: 8,
				tolerance: 0.1,
				hints: [
					{
						values: [0.08],
						text: 'That is one turn. The coil has 100 turns in series, so multiply by 100.'
					},
					{ values: [2], text: 'That was switching on in 0.20 s. This fall takes only 0.050 s.' },
					{
						values: [0],
						text: 'The field ends at zero, but the flux changed by 4.0 mWb. It’s the change that counts.'
					}
				],
				otherHint:
					'$\\Delta\\Phi = 0.40 \\times 0.010 = 0.0040$ Wb. Then $\\varepsilon = 100 \\times 0.0040 \\div 0.050$.'
			},
			scene: { entities: offScene(false) },
			live: ({ revealed }) => ({
				scene: { entities: offScene(revealed === true) },
				metrics: revealed === true ? M_OFF : { ...M_OFF, emf: '?' }
			})
		},
		{
			short: 'Back to the phone',
			chapter: 'insight',
			title: 'A field that never stops changing',
			body: [
				'The pad’s coil carries an alternating current that swings back and forth more than 100 000 times a second. So the flux through the phone’s coil <b>never stops changing</b>, and the phone’s coil always has an EMF.',
				'The field is weak, but it changes very fast, so $\\Delta\\Phi / \\Delta t$ is large. At each moment the EMF follows the slope of the flux graph: zero at the peaks, biggest where the flux passes through zero.'
			],
			callout: {
				kind: 'insight',
				text: 'A transformer works the same way: two coils on one iron core, with alternating current in one. That is how a charger brick turns 230 V mains into a few volts.'
			},
			changes: [
				'− switch-off graph',
				'+ the charger again',
				'+ graph of the flux in the phone’s coil'
			],
			metrics: M_OFF,
			scene: { entities: phoneGraph() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Magnetic flux is the field passing through a loop: $\\Phi = BA\\cos\\theta$, measured in webers (1 Wb = 1 T m²).</li><li>Faraday’s law: a changing flux induces an EMF, $\\varepsilon = N\\,\\Delta\\Phi / \\Delta t$.</li><li>Changing the field, the area inside the field or the angle all change the flux.</li><li>A steady flux, however big, induces nothing.</li><li>The faster the change, the bigger the EMF; a falling flux drives the current the other way.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: which way does the induced current flow? Lenz’s law answers it, and explains why a magnet falls slowly down a copper pipe.'
			},
			changes: ['− flux graph', '+ recap card'],
			metrics: M_OFF,
			scene: {
				entities: {
					...charger(),
					rules: panel(
						430,
						90,
						345,
						[
							'$\\Phi = BA\\cos\\theta$, in Wb',
							'$\\varepsilon = N\\,\\Delta\\Phi / \\Delta t$',
							'Change $B$, $A$ or $\\theta$',
							'Steady flux: no EMF',
							'Faster change: bigger EMF'
						],
						{ title: 'Rules' }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A coil of 200 turns, area 0.020 m², faces a field that rises from 0 to 0.30 T in 0.10 s. The EMF is…',
			answer: 12,
			tolerance: 0.1,
			unit: 'V',
			explain:
				'$\\Delta\\Phi = 0.30 \\times 0.020 = 0.0060$ Wb per turn, so $\\varepsilon = 200 \\times 0.0060/0.10 = 12$ V.'
		},
		{
			kind: 'choice',
			question: 'A strong magnet sits still inside a coil connected to a meter. The meter reads…',
			choices: [
				{ text: 'a large steady voltage' },
				{ text: 'zero', correct: true },
				{ text: 'a voltage that slowly dies away' },
				{ text: 'a voltage that flips back and forth' }
			],
			explain: 'Only a changing flux induces an EMF. A steady flux, however large, gives nothing.'
		},
		{
			kind: 'choice',
			question:
				'A loop is turned so that its face is edge-on to a uniform field (its normal at 90° to the field). The flux through it is…',
			choices: [
				{ text: '$BA$' },
				{ text: 'zero', correct: true },
				{ text: '$BA/2$' },
				{ text: '$-BA$' }
			],
			explain:
				'$\\Phi = BA\\cos\\theta$ with $\\theta = 90°$ gives $\\cos 90° = 0$: no field lines pass through the loop.'
		}
	]
};

export default lesson;
