import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-heat-and-matter/03-thermal-expansion.md
 * No physics kit yet: rails, sleepers and the bridge are rects and polygons,
 * the rod is counters in a rect, and the bimetallic strip is two polygons
 * whose points follow an arc (same number of points in every case, so the
 * strip bends smoothly when the toggle changes).
 *
 * Numbers (checked with python3), steel α = 1.2 × 10⁻⁵ per °C: 1 m → 0.012 mm
 * per °C; 13 m rail → 0.156 mm per °C, 7.8 mm for 50 °C; joint 10 mm at 10 °C
 * closes by one rail's growth: 2.2 mm at 60 °C, 0.64 mm at 70 °C. Bridge
 * 1.2e-5 × 100 × 40 = 0.048 m. Lid 1.2e-5 × 70 mm × 50 = 0.042 mm. Strip
 * 100 mm: brass 1.9e-5 × 100 × 100 = 0.19 mm, steel 0.12 mm; −40 °C: −0.076,
 * −0.048 mm. Water: 1 kg fills 1000.160 mL at 0 °C, 1000.028 at 4 °C,
 * 1000.300 at 10 °C (from density tables).
 */

type Entities = Record<string, Entity>;

const ALPHA = 1.2e-5;
/** A number with at most two decimals and no trailing zeros. */
const num = (v: number) => String(Math.round(v * 100) / 100);
const mm = (v: number) => `${num(v)} mm`;

// ── Step 1: the track ───────────────────────────────────────────────────────
function ballast(): Entities {
	return { ballast: polygon([20, 300, 780, 300, 760, 350, 40, 350], { tone: 'muted', fill: 0.3 }) };
}

function sleepers(xs: number[], y: number, w: number, h: number): Entities {
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`sl${i}`] = rect(x, y, w, h, { tone: 'accent', fill: 0.35, width: 1.5 });
	});
	return out;
}

function track(): Entities {
	return {
		...ballast(),
		...sleepers([45, 115, 185, 255, 325, 445, 515, 585, 655, 725], 285, 36, 15),
		railL: rect(30, 250, 363, 34, { tone: 'muted', fill: 0.6, width: 2 }),
		railR: rect(407, 250, 363, 34, { tone: 'muted', fill: 0.6, width: 2 }),
		dimL: segment(30, 228, 393, 228, { arrow: 'both', width: 2, label: '13 m' }),
		dimR: segment(407, 228, 770, 228, { arrow: 'both', width: 2, label: '13 m' }),
		gapT: text(400, 145, 'gap: 10 mm at 10 °C', { size: 18, tone: 'accent' }),
		gapA: segment(400, 160, 400, 240, { arrow: 'end', width: 2.5, tone: 'accent' }),
		when: text(400, 70, 'Morning: 10 °C → afternoon in the sun: 60 °C', { size: 20 }),
		ns: text(770, 372, 'not to scale', { size: 14, tone: 'muted', anchor: 'end' }),
		q: text(400, 410, 'How much longer does each rail get?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: a rod of particles ──────────────────────────────────────────────
function rod(dT: number) {
	const s = 26 + 0.14 * dT; // particle spacing, hugely exaggerated
	const x0 = 70;
	const start = x0 + 9 * 26 + 18;
	const end = x0 + 9 * s + 18;
	const dL = 0.012 * dT;
	const out: Entities = {
		rodBox: rect(52, 182, end - 52, 62, { fill: 0, width: 2.5 }),
		startL: segment(start, 166, start, 258, { dashed: true, width: 1.5, tone: 'muted' }),
		startT: text(start, 150, 'start', { size: 14, tone: 'muted' }),
		grow: segment(start, 272, Math.max(start + 1, end), 272, {
			arrow: 'end',
			width: 3,
			tone: 'accent',
			alpha: dT > 0 ? 1 : 0
		}),
		ns: text(240, 410, 'Gaps hugely exaggerated', { size: 15, tone: 'muted' })
	};
	for (let i = 0; i < 20; i++) {
		const k = i % 10;
		const r = Math.floor(i / 10);
		out[`p${i}`] = counter(x0 + s * k, 200 + 26 * r, { r: 12, tone: 'muted' });
	}
	[130, 200, 270].forEach((x, i) => {
		out[`fl${i}`] = polygon([x - 18, 335, x, 290, x + 18, 335], {
			tone: 'error',
			fill: 0.5,
			width: 1.5,
			alpha: dT / 100
		});
	});
	out.facts = panel(
		480,
		120,
		290,
		[`Warmer by ${dT} °C`, `Grows ${mm(dL)}`, '0.012 mm for each °C'],
		{ title: '1 m steel rod', size: 17, highlight: 1 }
	);
	return {
		scene: { entities: out },
		metrics: { dT: `${dT} °C`, dL: mm(dL), gap: '?' }
	};
}

// ── Step 3: metre by metre ──────────────────────────────────────────────────
function metres(revealed: boolean): Entities {
	const out: Entities = {
		one: rect(75, 110, 50, 24, { tone: 'muted', fill: 0.55, width: 2 }),
		oneT: text(145, 122, '1 m, 50 °C warmer: grows 0.6 mm', { size: 18, anchor: 'start' }),
		railT: text(400, 190, `13 m rail, 50 °C warmer: grows ${revealed ? '7.8' : '?'} mm`, {
			size: 18,
			tone: revealed ? 'result' : 'ink'
		})
	};
	for (let k = 0; k < 13; k++) {
		out[`m${k}`] = rect(75 + 50 * k, 220, 50, 24, {
			tone: 'muted',
			fill: k % 2 ? 0.3 : 0.55,
			width: 2
		});
		if (revealed) out[`mt${k}`] = text(100 + 50 * k, 266, '+0.6', { size: 14, tone: 'accent' });
	}
	out.total = revealed
		? text(400, 330, '$13 \\times 0.6$ mm $= 7.8$ mm', { size: 26, tone: 'result' })
		: text(400, 330, '?', { size: 60, tone: 'unknown' });
	return out;
}

// ── Step 4: the rule ────────────────────────────────────────────────────────
function rule(): Entities {
	return {
		work: panel(
			60,
			70,
			440,
			[
				'1 m, 1 °C: 0.000012 m',
				'13 m, 1 °C: $13 \\times 0.000012$ m',
				'13 m, 50 °C: $50 \\times 13 \\times 0.000012$ m',
				'$= 0.0078$ m $= 7.8$ mm',
				'$\\Delta L = \\alpha \\times L \\times \\Delta T$'
			],
			{ title: 'Extra length of steel, warmed', size: 17, highlight: 4 }
		),
		alphas: panel(
			530,
			70,
			240,
			[
				'Steel: $1.2 \\times 10^{-5}$',
				'Concrete: $1.2 \\times 10^{-5}$',
				'Brass: $1.9 \\times 10^{-5}$',
				'Aluminium: $2.3 \\times 10^{-5}$',
				'Glass: $0.9 \\times 10^{-5}$'
			],
			{ title: 'α (per °C)', size: 17 }
		),
		key: text(
			400,
			350,
			'$\\Delta L$: extra length · $L$: starting length · $\\Delta T$: temperature rise',
			{ size: 18, w: 700 }
		)
	};
}

// ── Step 5: the joint closes ────────────────────────────────────────────────
const PX = 14; // scene units per mm in the zoomed joint

function joint(T: number) {
	const dL = ALPHA * 13 * (T - 10) * 1000;
	const gap = 10 - dL;
	const half = (gap * PX) / 2;
	const tight = gap < 1;
	return {
		scene: {
			entities: {
				...ballast(),
				...sleepers([110, 290, 470, 650], 248, 50, 14),
				railL: rect(30, 200, 370 - half, 44, { tone: 'muted', fill: 0.6, width: 2 }),
				railR: rect(400 + half, 200, 370 - half, 44, { tone: 'muted', fill: 0.6, width: 2 }),
				gapA: segment(400 - half, 178, 400 + half, 178, {
					arrow: 'both',
					width: 2,
					tone: tight ? 'error' : 'accent',
					alpha: gap * PX >= 30 ? 1 : 0
				}),
				gapT: text(400, 150, mm(gap), { size: 18, tone: tight ? 'error' : 'accent' }),
				when: text(400, 55, `Rail temperature: ${T} °C`, { size: 22 }),
				zoom: text(400, 92, 'Joint between two rails, zoomed in', { size: 15, tone: 'muted' }),
				grew: text(400, 378, `Each rail: ${mm(dL)} longer`, { size: 18 }),
				left: text(
					400,
					410,
					tight ? `Gap left: ${mm(gap)}: nearly closed!` : `Gap left: ${mm(gap)}`,
					{
						size: 18,
						tone: tight ? 'error' : 'ink'
					}
				)
			}
		},
		metrics: { dT: `${T - 10} °C`, dL: mm(dL), gap: mm(gap) }
	};
}

// ── Step 6: the bridge ──────────────────────────────────────────────────────
function bridge(summer: boolean) {
	const end = summer ? 700 : 652;
	const face = 712;
	const out: Entities = {
		river: polygon([70, 300, 600, 300, 600, 360, 70, 360], { tone: 'blue', fill: 0.3, width: 0 }),
		abL: polygon([20, 218, 106, 218, 106, 240, 70, 240, 70, 380, 20, 380], {
			tone: 'muted',
			fill: 0.4
		}),
		abR: polygon([600, 218, face, 218, face, 180, 780, 180, 780, 380, 600, 380], {
			tone: 'muted',
			fill: 0.4
		}),
		deck: rect(70, 180, end - 70, 24, { tone: 'muted', fill: 0.65, width: 2 }),
		pin: polygon([80, 218, 92, 204, 104, 218], { tone: 'ink', fill: 0.8, width: 1.5 }),
		ro1: counter(end - 34, 211, { r: 7, tone: 'ink' }),
		ro2: counter(end - 14, 211, { r: 7, tone: 'ink' }),
		fixT: text(115, 248, 'fixed end', { size: 15, anchor: 'start', bold: false }),
		roT: text(560, 245, 'rollers', { size: 15, anchor: 'end', bold: false }),
		roA: segment(565, 240, end - 40, 216, { arrow: 'end', width: 1.5, tone: 'muted' }),
		span: segment(70, 150, end, 150, { arrow: 'both', width: 2, label: '100 m steel bridge' }),
		gapT: text(720, 100, `joint gap: ${summer ? 12 : 60} mm`, {
			size: 16,
			tone: 'accent',
			anchor: 'end'
		}),
		gapA: segment(706, 112, 706, 174, { arrow: 'end', width: 2, tone: 'accent' }),
		season: text(400, 55, summer ? 'Summer afternoon: 45 °C' : 'Winter night: 5 °C', {
			size: 22,
			tone: summer ? 'error' : 'blue'
		}),
		ns: text(400, 421, 'Gap not to scale with the bridge', { size: 14, tone: 'muted' })
	};
	if (summer)
		out.calc = text(
			400,
			393,
			'$1.2 \\times 10^{-5} \\times 100 \\times 40 = 0.048$ m = 48 mm longer',
			{
				size: 17,
				tone: 'result',
				w: 520
			}
		);
	return {
		scene: { entities: out },
		metrics: summer
			? { dT: '40 °C', dL: '48 mm', gap: '12 mm' }
			: { dT: '0 °C', dL: '0 mm', gap: '60 mm' }
	};
}

// ── Step 7: the jar lid ─────────────────────────────────────────────────────
function jar(revealed: boolean): Entities {
	const out: Entities = {
		pickle: polygon([152, 210, 308, 210, 308, 378, 152, 378], {
			tone: 'accent',
			fill: 0.3,
			width: 0
		}),
		jarB: polygon(
			[175, 142, 175, 168, 145, 190, 145, 385, 315, 385, 315, 190, 285, 168, 285, 142],
			{ tone: 'blue', fill: 0.08, width: 2.5 }
		),
		lid: rect(165, 112, 130, 30, { tone: 'muted', fill: 0.7, width: 2 }),
		hotT: text(330, 60, 'hot water', { size: 17, tone: 'blue', anchor: 'start' })
	};
	[205, 230, 255].forEach((x, i) => {
		out[`hw${i}`] = segment(x, 30, x, 104, { width: 4, tone: 'blue' });
	});
	out.topT = text(580, 110, 'Seen from above', { size: 18 });
	out.neck = circle(580, 250, 80, { tone: 'ink' });
	out.rim = circle(580, 250, revealed ? 100 : 84, { tone: 'muted', dashed: revealed });
	out.neckT = text(580, 250, 'glass neck', { size: 15, bold: false });
	out.fit = revealed
		? text(580, 380, 'lid grows more than the glass', { size: 17, tone: 'result' })
		: text(580, 380, 'tight fit', { size: 17 });
	if (revealed) out.ns = text(580, 410, 'gap exaggerated', { size: 14, tone: 'muted' });
	return out;
}

// ── Step 8: bimetallic strip ────────────────────────────────────────────────
type Strip = 'room' | 'hot' | 'cold';
const SX = 70; // strip starts here (right edge of the clamp)
const SY = 215; // centre line height at the clamp
const SLEN = 400;
const TH = 12; // each layer's thickness

/** Points of a layer between offsets a and b (+ = up) along an arc of curvature k (+ bends down). */
function layer(k: number, a: number, b: number): number[] {
	const n = 24;
	const at = (s: number, off: number): [number, number] => {
		const th = k * s;
		const [cx, cy] =
			Math.abs(k) < 1e-9 ? [SX + s, SY] : [SX + Math.sin(th) / k, SY + (1 - Math.cos(th)) / k];
		return [cx + off * Math.sin(th), cy - off * Math.cos(th)];
	};
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) pts.push(...at((SLEN * i) / n, a));
	for (let i = n; i >= 0; i--) pts.push(...at((SLEN * i) / n, b));
	return pts;
}

const STRIPS: Record<
	Strip,
	{ k: number; title: string; lines: string[]; metrics: Record<string, string> }
> = {
	room: {
		k: 0,
		title: 'Room temperature, 20 °C',
		lines: [
			'Brass and steel strips',
			'fixed together',
			'Same length at 20 °C',
			'Strip stays straight'
		],
		metrics: { dT: '0 °C', dL: 'brass = steel', gap: '—' }
	},
	hot: {
		k: 1 / 600,
		title: 'Heated to 120 °C',
		lines: [
			'10 cm strip, 100 °C warmer',
			'Brass grows 0.19 mm',
			'Steel grows 0.12 mm',
			'Brass side longer: bends'
		],
		metrics: { dT: '+100 °C', dL: 'brass 0.19, steel 0.12 mm', gap: '—' }
	},
	cold: {
		k: -1 / 1500,
		title: 'Cooled to −20 °C',
		lines: [
			'10 cm strip, 40 °C cooler',
			'Brass shrinks 0.076 mm',
			'Steel shrinks 0.048 mm',
			'Brass side shorter: bends'
		],
		metrics: { dT: '−40 °C', dL: 'brass −0.076, steel −0.048 mm', gap: '—' }
	}
};

function bimetal(mode: Strip) {
	const s = STRIPS[mode];
	const out: Entities = {
		clamp: rect(40, 170, 30, 90, { tone: 'ink', fill: 0.6, width: 2 }),
		brass: polygon(layer(s.k, TH, 0), { tone: 'accent', fill: 0.6, width: 1.5 }),
		steel: polygon(layer(s.k, 0, -TH), { tone: 'muted', fill: 0.6, width: 1.5 }),
		brassT: text(110, 186, 'brass', { size: 15, tone: 'accent', anchor: 'start' }),
		steelT: text(110, 246, 'steel', { size: 15, anchor: 'start' }),
		facts: panel(520, 70, 250, s.lines, { title: s.title, size: 16 }),
		ns: text(645, 410, 'Bending exaggerated', { size: 14, tone: 'muted' })
	};
	if (mode === 'hot')
		[170, 230, 290].forEach((x, i) => {
			out[`fl${i}`] = polygon([x - 16, 425, x, 390, x + 16, 425], {
				tone: 'error',
				fill: 0.5,
				width: 1.5
			});
		});
	if (mode === 'cold') out.frz = text(300, 300, 'in the freezer', { size: 17, tone: 'blue' });
	return { scene: { entities: out }, metrics: s.metrics };
}

// ── Step 9: water below 4 °C ────────────────────────────────────────────────
const W: Frame = { x: 120, y: 70, w: 340, h: 260, xmin: 0, xmax: 10, ymin: 1000, ymax: 1000.35 };
const VOL = [
	1000.16, 1000.101, 1000.06, 1000.036, 1000.028, 1000.036, 1000.06, 1000.099, 1000.152, 1000.219,
	1000.3
];

/** x of the pond wall at height y (left or right). */
const wall = (y: number, right: boolean) =>
	right ? 770 - (30 * (y - 150)) / 240 : 510 + (30 * (y - 150)) / 240;
const band = (y0: number, y1: number) => [
	wall(y0, false),
	y0,
	wall(y0, true),
	y0,
	wall(y1, true),
	y1,
	wall(y1, false),
	y1
];

function water(): Entities {
	return {
		ax: axes(W, {
			xstep: 2,
			ystep: 0.1,
			xlabel: 'Temperature (°C)',
			ylabel: 'Volume of 1 kg of water (mL)'
		}),
		curve: plot(
			W,
			VOL.flatMap((v, t) => [t, v]),
			{ tone: 'blue' }
		),
		min: point(W, 4, 1000.028, { tone: 'result' }),
		minT: text(120 + 34 * 4, 262, 'smallest at 4 °C', { size: 16, tone: 'result' }),
		air: text(640, 95, 'air: −5 °C', { size: 15, tone: 'muted' }),
		pondT: text(640, 125, 'A pond in winter', { size: 18 }),
		ice: polygon(band(150, 178), { tone: 'blue', fill: 0.12, width: 2 }),
		mid: polygon(band(178, 270), { tone: 'teal', fill: 0.2, width: 0 }),
		deep: polygon(band(270, 390), { tone: 'blue', fill: 0.45, width: 0 }),
		pond: polygon([510, 150, 540, 390, 740, 390, 770, 150], { open: true, width: 2.5 }),
		iceT: text(640, 164, 'ice, 0 °C', { size: 15 }),
		midT: text(640, 224, '1–3 °C', { size: 15, bold: false }),
		deepT: text(640, 330, '4 °C: densest, sinks', { size: 15 })
	};
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		big: text(400, 75, '$\\Delta L = \\alpha \\, L \\, \\Delta T$', { size: 34, tone: 'result' }),
		card: panel(
			120,
			140,
			560,
			[
				'Steel: $\\alpha = 1.2 \\times 10^{-5}$ per °C',
				'13 m rail, 50 °C warmer: 7.8 mm',
				'100 m bridge, 40 °C warmer: 48 mm',
				'Brass grows more than steel: strips bend',
				'Water: smallest volume at 4 °C'
			],
			{ title: 'Key numbers', size: 18 }
		)
	};
}

const lesson: LessonInput = {
	id: 'thermal-expansion',
	title: 'Thermal expansion: why bridges have gaps',
	summary:
		'Steel rails grow on a hot afternoon, and a track with no gaps can bend. Work out by how much, with one short rule.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['temperature'],
	metrics: [
		{ key: 'dT', label: 'Temperature rise' },
		{ key: 'dL', label: 'Extra length' },
		{ key: 'gap', label: 'Gap at the joint' }
	],
	goals: [
		{ text: 'Explain with particles why things expand when they warm up', step: 2 },
		{
			text: 'Use $\\Delta L = \\alpha L \\Delta T$ to work out how much a steel rail grows',
			step: 4
		},
		{ text: 'Explain why railway tracks and bridges need gaps', step: 6 },
		{
			text: 'Use different expansions to explain a loosening jar lid and a bending bimetallic strip',
			step: 8
		},
		{ text: 'Describe how water behaves oddly below 4 °C', step: 9 }
	],
	steps: [
		{
			short: 'Gaps in the track',
			chapter: 'problem',
			title: 'Why do railway tracks have gaps?',
			body: [
				'Look closely at an older railway line and you will see small gaps between the steel rails. The builders left them on purpose: here about 10 mm, on a cool 10 °C morning.',
				'By a sunny afternoon the rails can reach 60 °C. Each rail is 13 m long. How much longer does it get, and what would happen with no gap?'
			],
			callout: {
				kind: 'concept',
				text: 'Thermal expansion means things getting bigger when they warm up. They shrink again, or contract, when they cool.'
			},
			changes: ['+ two rails with a gap', '+ morning and afternoon temperatures', '+ the question'],
			metrics: { dT: '?', dL: '?', gap: '10 mm' },
			scene: { entities: track() }
		},
		{
			short: 'Warm particles',
			chapter: 'explore',
			title: 'Warmer particles need more room',
			body: [
				'Heat a steel rod and its particles jiggle harder. Each one shoves its neighbours a little farther away, so the whole rod gets <b>longer</b>. Drag the slider to heat it.',
				'The particles don’t grow; only the gaps between them do. The change is small: a 1 m steel rod grows 0.012 mm for each degree warmer, so 100 °C warmer makes it 1.2 mm longer.'
			],
			callout: {
				kind: 'concept',
				text: 'The gaps in this picture are stretched hugely so you can see them. Liquids and gases expand the same way, as you saw in a thermometer.'
			},
			changes: ['− track', '+ steel rod of particles', '+ slider for the temperature rise'],
			metrics: rod(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'dT', label: 'Temperature rise (°C)', min: 0, max: 100, step: 10, value: 0 }
				]
			},
			scene: rod(0).scene,
			live: (v) => rod(Number(v.dT))
		},
		{
			short: 'A whole rail',
			chapter: 'predict',
			title: 'How much does a 13 m rail grow?',
			body: [
				'A 1 m steel rod grows 0.6 mm when it warms by 50 °C. The rail is 13 m of the same steel and warms by the same 50 °C. How much does it grow?'
			],
			revealBody: [
				'Every metre of the rail grows 0.6 mm, and the rail has 13 of them: $13 \\times 0.6 = 7.8$ mm.',
				'A longer rail grows more because it has more particles in a row, each pushing its neighbour a little farther away.'
			],
			changes: [
				'+ 1 m bar and a 13 m rail',
				'~ (after you answer) each metre shows +0.6 mm',
				'~ (after you answer) the total, 7.8 mm'
			],
			metrics: { dT: '50 °C', dL: '?', gap: '?' },
			predict: {
				question: 'How much longer does the 13 m rail get?',
				choices: [
					{
						text: '0.6 mm, the same as the 1 m rod: it’s the same steel',
						hint: 'Each metre of the rail grows 0.6 mm, and there are 13 metres in a row.'
					},
					{ text: '7.8 mm', correct: true },
					{
						text: 'Nothing you could measure: steel is too strong to expand',
						hint: 'Strength doesn’t stop particles jiggling harder. Every metre of steel grows 0.6 mm when it warms by 50 °C.'
					}
				]
			},
			scene: { entities: metres(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: metres(true) }, metrics: { dT: '50 °C', dL: '7.8 mm', gap: '?' } }
					: {}
		},
		{
			short: 'The rule',
			chapter: 'derive',
			title: 'Extra length = α × length × temperature rise',
			body: [
				'The extra length grows with the <b>starting length</b> and with the <b>temperature rise</b>. Double either one and the rail grows twice as much.',
				'Steel grows 0.000012 m for each metre and each degree. This number is steel’s <b>linear expansivity</b> (also called the coefficient of linear expansion), written $\\alpha$, the Greek letter alpha: $1.2 \\times 10^{-5}$ per °C.',
				'So the extra length is $\\Delta L = \\alpha L \\Delta T$. ($\\Delta$, delta, means “change in”.) Units: per °C × m × °C leaves metres.'
			],
			callout: {
				kind: 'insight',
				text: 'Concrete and steel expand by almost the same amount. That is why steel rods can sit inside concrete in buildings and bridges without cracking it as the seasons change.'
			},
			changes: ['− the bars', '+ the working, step by step', '+ α for five materials'],
			metrics: { dT: '50 °C', dL: '7.8 mm', gap: '?' },
			scene: { entities: rule() }
		},
		{
			short: 'Closing the gap',
			chapter: 'explore',
			title: 'As the rails warm, the gap closes',
			body: [
				'Drag the slider to heat the rails. Each 13 m rail grows 0.156 mm for every degree. Half of that goes into the gap at each end, and its neighbour adds the other half, so each gap closes by one rail’s growth.',
				'At 60 °C the gap is down to 2.2 mm. With no gap at all, the rails would push on each other and the track would <b>buckle</b>: bend sideways out of line.'
			],
			callout: {
				kind: 'warn',
				text: 'The stretch is small, but the push is huge. A rail warmed by 50 °C with nowhere to go pushes with over 900 000 N, the weight of about 90 tonnes.'
			},
			changes: ['− panels', '+ zoomed-in rail joint', '+ slider for the rail temperature'],
			metrics: joint(10).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'T', label: 'Rail temperature (°C)', min: 10, max: 70, step: 10, value: 10 }
				]
			},
			scene: joint(10).scene,
			live: (v) => joint(Number(v.T))
		},
		{
			short: 'Bridges',
			chapter: 'insight',
			title: 'Bridges grow too, so one end rolls',
			body: [
				'A 100 m steel bridge warms from 5 °C on a winter night to 45 °C on a summer afternoon. Use the rule: $1.2 \\times 10^{-5} \\times 100 \\times 40 = 0.048$ m, almost <b>5 cm</b>.',
				'So engineers fix one end and rest the other on <b>rollers</b>. The gap at that end is an <b>expansion joint</b>, often covered by steel “fingers” that slide past each other, so cars and trains roll smoothly across.'
			],
			callout: {
				kind: 'tip',
				text: 'Next time you cross a flyover, feel for the bump as the wheels pass over a joint. That is the gap that lets the bridge grow.'
			},
			changes: [
				'− rail joint',
				'+ bridge with a fixed end and rollers',
				'+ switch: winter, summer'
			],
			metrics: bridge(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'season',
				label: 'Season',
				value: 'winter',
				options: [
					{ value: 'winter', label: 'Winter, 5 °C' },
					{ value: 'summer', label: 'Summer, 45 °C' }
				]
			},
			scene: bridge(false).scene,
			live: (v) => bridge(String(v.season) === 'summer')
		},
		{
			short: 'The stuck lid',
			chapter: 'predict',
			title: 'Why does hot water loosen a jar lid?',
			body: [
				'The metal lid of a pickle jar is stuck tight. Hold the lid under hot water for a minute and it often turns easily. Why?'
			],
			revealBody: [
				'Metal expands more than glass for each degree, and the thin lid warms up long before the thick glass. So the lid grows a little <b>bigger than the neck</b> it grips.',
				'A 7 cm steel lid warmed by 50 °C grows only about 0.04 mm across, but that is enough to loosen a tight fit.'
			],
			callout: {
				kind: 'insight',
				text: 'Blacksmiths use the same trick to fit an iron rim onto a wooden cart wheel: heat the rim, slip it on, and it grips tight as it cools and shrinks.'
			},
			changes: [
				'+ jar with a stuck lid under hot water',
				'+ view from above',
				'~ (after you answer) the lid rim grows'
			],
			metrics: { dT: '50 °C', dL: '?', gap: '?' },
			predict: {
				question: 'Why does the lid loosen?',
				choices: [
					{
						text: 'The hot water makes the lid slippery',
						hint: 'Warm a dry lid with a hair dryer and it loosens too. It is the size that changes.'
					},
					{ text: 'The metal lid expands more than the glass', correct: true },
					{
						text: 'The glass jar shrinks when it is heated',
						hint: 'Heating makes glass expand as well, just less than metal.'
					},
					{
						text: 'The heat melts glue that holds the lid',
						hint: 'Most jar lids have no glue. The lid loosens even when nothing melts.'
					}
				]
			},
			scene: { entities: jar(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: jar(true) },
							metrics: { dT: '50 °C', dL: '0.04 mm', gap: 'loose' }
						}
					: {}
		},
		{
			short: 'Bimetallic strip',
			chapter: 'explore',
			title: 'Two metals, one strip: it bends',
			body: [
				'Fix a strip of brass to a strip of steel along their whole length. This is a <b>bimetallic strip</b> (“bi” means two). Switch between room temperature, hot and cold.',
				'Brass expands more than steel. When hot, the brass side becomes longer, so the strip <b>curls with the brass on the outside</b>. When cold, the brass shrinks more and the strip curls the other way.',
				'An electric iron uses one as a switch: when the iron is hot enough, the strip bends away from a contact and cuts the current.'
			],
			changes: ['− jar', '+ bimetallic strip in a clamp', '+ switch: room, heated, cooled'],
			metrics: bimetal('room').metrics,
			interact: {
				kind: 'toggle',
				key: 'strip',
				label: 'Temperature',
				value: 'room',
				options: [
					{ value: 'room', label: 'Room, 20 °C' },
					{ value: 'hot', label: 'Heated, 120 °C' },
					{ value: 'cold', label: 'Cooled, −20 °C' }
				]
			},
			scene: bimetal('room').scene,
			live: (v) => {
				const k = String(v.strip);
				return bimetal(k === 'hot' || k === 'cold' ? k : 'room');
			}
		},
		{
			short: 'Odd water',
			chapter: 'insight',
			title: 'Water breaks the rule below 4 °C',
			body: [
				'Most things shrink as they cool. So does water, but only down to 4 °C. Cool it from 4 °C to 0 °C and it <b>expands</b> again. When it freezes, ice takes up about 9% more room than the water did, so ice floats.',
				'In winter a pond cools from the top. Water at 4 °C is densest, so it sinks to the bottom. The pond freezes from the top down, and fish survive in the 4 °C water underneath.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t assume everything shrinks as it cools. Water between 4 °C and 0 °C grows, and freezing makes it grow even more, which is why a full glass bottle of water can crack in the freezer.'
			},
			changes: [
				'− bimetallic strip',
				'+ graph of water’s volume from 0 to 10 °C',
				'+ a pond in winter'
			],
			metrics: { dT: '4 → 0 °C', dL: 'grows 0.13 mL per kg', gap: '—' },
			scene: { entities: water() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Warming makes particles jiggle harder and push farther apart, so things <b>expand</b>. Cooling makes them contract.</li><li>Extra length: $\\Delta L = \\alpha L \\Delta T$. For steel, $\\alpha = 1.2 \\times 10^{-5}$ per °C.</li><li>A 13 m rail warmed by 50 °C grows 7.8 mm, so tracks need gaps and bridges need rollers and expansion joints.</li><li>Different materials expand by different amounts: that loosens jar lids and bends bimetallic strips.</li><li>Water is odd: from 4 °C down to 0 °C it expands, so ice floats and ponds freeze from the top.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what flows from a hot thing to a cold one? Heat is energy on the move.'
			},
			changes: ['− graph and pond', '+ the rule and key numbers'],
			metrics: { dT: '50 °C', dL: '7.8 mm', gap: '10 mm → 2.2 mm' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 10 m steel beam warms by 40 °C. How much longer does it get, in millimetres? (Steel: $\\alpha = 1.2 \\times 10^{-5}$ per °C.)',
			answer: 4.8,
			unit: 'mm',
			explain: '$\\Delta L = 1.2 \\times 10^{-5} \\times 10 \\times 40 = 0.0048$ m $= 4.8$ mm.'
		},
		{
			kind: 'choice',
			question: 'In a cold winter, a pond freezes from the top down. Why?',
			choices: [
				{ text: 'Cold water is always densest' },
				{
					text: 'Water expands as it cools below 4 °C, so the coldest water and ice float on top',
					correct: true
				},
				{ text: 'The Sun warms the bottom' },
				{ text: 'Ice is heavier than water' }
			],
			explain:
				'Below 4 °C water expands, so it is less dense and stays at the top, where it freezes.'
		}
	]
};

export default lesson;
