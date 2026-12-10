import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: phototropism (the shaded side grows more; the plant doesn't "want" light).
 * Uses auxin-and-tropisms, seeds-and-germination.
 *
 * Facts checked: Charles and Francis Darwin, The Power of Movement in
 * Plants (1880): canary grass (Phalaris canariensis) coleoptiles lit
 * from one side bend towards it; tips cut off or covered with opaque
 * caps do not bend; transparent caps allow bending; shading the lower
 * part does not stop it, so the tip senses and an "influence" travels
 * down. Went (Utrecht, experiments 1926, thesis 1928): oat (Avena)
 * coleoptile tips on agar; an agar block placed off-centre on a
 * decapitated coleoptile in darkness makes it bend away from the block
 * side; plain agar has no effect; the substance was later named auxin
 * (Kögl and Haagen-Smit, 1931). Cholodny–Went model: lateral auxin
 * transport to the shaded side; well supported in grass coleoptiles,
 * debated for some dicots (Bruinsma and Hasegawa). Phototropism is
 * driven by blue-light receptors (phototropins), action spectrum in the
 * UV-A/blue (about 400–500 nm), little response to red light. Roots of
 * Arabidopsis are negatively phototropic. Mimosa leaf folding is a
 * turgor movement at the pulvinus, not growth.
 *
 * Built from generic shapes: shoots and coleoptiles (polylines), pots,
 * window, light arrows, cell strip, caps and sleeves, agar blocks, the
 * colour spectrum bar and a rough response curve.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const flat = (pts: Pt[]) => pts.flatMap(([x, y]) => [Math.round(x), Math.round(y)]);

function ell(cx: number, cy: number, rx: number, ry: number, n = 14): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A curve from p, heading dir0 (deg, 0 = right, −90 = up), turning to dir1 over length len. */
function arcPath(p: Pt, dir0: number, dir1: number, len: number, n = 12): Pt[] {
	const out: Pt[] = [p];
	let [x, y] = p;
	for (let i = 1; i <= n; i++) {
		const d = rad(dir0 + ((dir1 - dir0) * (i - 0.5)) / n);
		x += (Math.cos(d) * len) / n;
		y += (Math.sin(d) * len) / n;
		out.push([x, y]);
	}
	return out;
}

const pot = (x: number, top: number): Entity =>
	polygon([x - 45, top, x + 45, top, x + 35, top + 45, x - 35, top + 45], {
		tone: 'accent',
		fill: 0.3,
		width: 2
	});

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		q: text(400, 40, 'Why does a seedling on a windowsill lean towards the glass?', { size: 18 }),
		win: rect(30, 80, 100, 300, { tone: 'blue', fill: 0.12, width: 2 }),
		winH: segment(30, 230, 130, 230, { tone: 'blue', width: 2 }),
		winV: segment(80, 80, 80, 380, { tone: 'blue', width: 2 }),
		l0: segment(150, 170, 270, 170, { tone: 'given', width: 3, arrow: 'end' }),
		l1: segment(150, 230, 270, 230, { tone: 'given', width: 3, arrow: 'end' }),
		l2: segment(150, 290, 270, 290, { tone: 'given', width: 3, arrow: 'end' }),
		lL: text(210, 145, 'light', { size: 15, tone: 'given' }),
		shelf: segment(30, 410, 520, 410, { tone: 'muted', width: 3 }),
		pot: pot(420, 365),
		shoot: polygon(flat(arcPath([420, 365], -90, -140, 200)), {
			tone: 'result',
			width: 12,
			open: true
		}),
		qm: text(420, 120, '?', { size: 26, tone: 'unknown' }),
		tagBox: rect(560, 110, 215, 190, { tone: 'error', fill: 0.06, width: 2, dashed: true }),
		tagHead: text(667, 134, 'COMMON IDEA', { size: 14, tone: 'error' }),
		tag0: text(667, 168, 'The lit side pulls', { size: 15, bold: false }),
		tag1: text(667, 192, 'the shoot over', { size: 15, bold: false }),
		tag2: text(667, 216, 'to the light.', { size: 15, bold: false }),
		tag3: text(667, 252, 'The plant wants', { size: 15, bold: false }),
		tag4: text(667, 276, 'the light.', { size: 15, bold: false })
	};
}

// ── Steps 2 and 7: a bent strip of cells ─────────────────────────────────────
/** A shoot bent to the left as two rows of cells; inner (lit) cells shorter than outer (shaded). */
function strip(base: Pt, R: number, half: number, p = 'c'): Entities {
	const C: Pt = [base[0] - R, base[1]];
	const at = (r: number, deg: number): Pt => [
		C[0] + r * Math.cos(rad(deg)),
		C[1] + r * Math.sin(rad(deg))
	];
	const edge = (r: number) => flat(Array.from({ length: 13 }, (_, i) => at(r, (-60 * i) / 12)));
	const e: Entities = {
		[`${p}in`]: polygon(edge(R - half), { tone: 'result', width: 3, open: true }),
		[`${p}mid`]: polygon(edge(R), { tone: 'result', width: 1.5, open: true }),
		[`${p}out`]: polygon(edge(R + half), { tone: 'result', width: 3, open: true })
	};
	for (let k = 0; k <= 6; k++) {
		const [x1, y1] = at(R - half, -10 * k);
		const [x2, y2] = at(R + half, -10 * k);
		e[`${p}w${k}`] = segment(Math.round(x1), Math.round(y1), Math.round(x2), Math.round(y2), {
			tone: 'result',
			width: 2
		});
	}
	for (let k = 0; k < 6; k++) {
		e[`${p}fi${k}`] = polygon(
			flat([
				at(R - half, -10 * k),
				at(R - half, -10 * (k + 1)),
				at(R, -10 * (k + 1)),
				at(R, -10 * k)
			]),
			{ tone: 'result', fill: 0.12, width: 0 }
		);
		e[`${p}fo${k}`] = polygon(
			flat([
				at(R, -10 * k),
				at(R, -10 * (k + 1)),
				at(R + half, -10 * (k + 1)),
				at(R + half, -10 * k)
			]),
			{ tone: 'result', fill: 0.3, width: 0 }
		);
	}
	return e;
}

function insight(): Entities {
	return {
		l0: segment(40, 160, 140, 160, { tone: 'given', width: 3, arrow: 'end' }),
		l1: segment(40, 220, 140, 220, { tone: 'given', width: 3, arrow: 'end' }),
		l2: segment(40, 280, 140, 280, { tone: 'given', width: 3, arrow: 'end' }),
		lL: text(90, 135, 'light', { size: 15, tone: 'given' }),
		...strip([420, 400], 200, 30),
		litL: text(235, 350, 'lit side:', { size: 16 }),
		litL2: text(235, 373, 'cells lengthen less', { size: 15, bold: false }),
		shL: text(620, 250, 'shaded side:', { size: 16, tone: 'result' }),
		shL2: text(620, 273, 'cells lengthen more', { size: 15, bold: false }),
		note: text(620, 400, 'a sketch: one row of cells each side', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 3: move the light ───────────────────────────────────────────────────
function lightFrom(a: number) {
	const BASE: Pt = [400, 375];
	const bend = a * 0.8;
	const pts = arcPath(BASE, -90, -90 + bend, 190);
	const e: Entities = {
		pot: pot(400, 375),
		shoot: polygon(flat(pts), { tone: 'result', width: 16, open: true })
	};
	const u: Pt = [Math.sin(rad(a)), -Math.cos(rad(a))];
	const v: Pt = [Math.cos(rad(a)), Math.sin(rad(a))];
	const P: Pt = [400, 300];
	[-1, 0, 1].forEach((k, i) => {
		const s: Pt = [P[0] + 250 * u[0] + 45 * k * v[0], P[1] + 250 * u[1] + 45 * k * v[1]];
		const t: Pt = [P[0] + 150 * u[0] + 45 * k * v[0], P[1] + 150 * u[1] + 45 * k * v[1]];
		e[`l${i}`] = segment(Math.round(s[0]), Math.round(s[1]), Math.round(t[0]), Math.round(t[1]), {
			tone: 'given',
			width: 3,
			arrow: 'end'
		});
	});
	e.lL = text(Math.round(P[0] + 268 * u[0]), Math.round(P[1] + 268 * u[1]), 'light', {
		size: 15,
		tone: 'given'
	});
	const side = a < 0 ? 1 : a > 0 ? -1 : 0; // +1: right side is shaded
	[3, 5, 7, 9].forEach((i, n) => {
		const [x0, y0] = pts[i - 1]!;
		const [x1, y1] = pts[i + 1]!;
		const L = Math.hypot(x1 - x0, y1 - y0) || 1;
		const nr: Pt = [-(y1 - y0) / L, (x1 - x0) / L]; // right-hand normal
		[1, -1].forEach((sg, j) => {
			const [x, y] = pts[i]!;
			e[`ax${n}_${j}`] = circle(
				Math.round(x + sg * 15 * nr[0]),
				Math.round(y + sg * 15 * nr[1]),
				5,
				{
					tone: 'unknown',
					filled: true,
					alpha: side === 0 || side === sg ? 1 : 0
				}
			);
		});
	});
	e.key = circle(590, 405, 5, { tone: 'unknown', filled: true });
	e.keyL = text(602, 405, 'auxin, shown as dots', { size: 14, anchor: 'start', bold: false });
	const where = a < 0 ? 'from the left' : a > 0 ? 'from the right' : 'straight above';
	return {
		scene: { entities: e },
		metrics: {
			light: `${where}${a === 0 ? '' : ` (${Math.abs(a)}°)`}`,
			auxin: side === 0 ? 'even' : side === 1 ? 'right (shaded) side' : 'left (shaded) side'
		}
	};
}

// ── Step 4: the Darwins' caps ────────────────────────────────────────────────
const DARWIN: {
	bend: boolean;
	extra: 'none' | 'cut' | 'cap' | 'clear' | 'sleeve';
	l: [string, string];
}[] = [
	{ bend: true, extra: 'none', l: ['nothing done', '(control)'] },
	{ bend: false, extra: 'cut', l: ['tip cut off', ''] },
	{ bend: false, extra: 'cap', l: ['opaque cap', 'on the tip'] },
	{ bend: true, extra: 'clear', l: ['clear cap', 'on the tip'] },
	{ bend: true, extra: 'sleeve', l: ['opaque sleeve', 'below the tip'] }
];

function darwin(): Entities {
	const e: Entities = {
		light: segment(40, 80, 200, 80, { tone: 'given', width: 4, arrow: 'end' }),
		lightL: text(215, 80, 'light from the left', { size: 16, tone: 'given', anchor: 'start' }),
		ground: segment(60, 350, 790 - 20, 350, { tone: 'accent', width: 3 })
	};
	DARWIN.forEach((d, i) => {
		const x = 140 + i * 145;
		const len = d.extra === 'cut' ? 125 : 150;
		const pts = d.bend ? arcPath([x, 350], -90, -125, len) : arcPath([x, 350], -90, -90, len, 4);
		const tip = pts[pts.length - 1]!;
		e[`c${i}`] = polygon(flat(pts), { tone: 'result', width: 14, open: true });
		if (d.extra === 'cut')
			e[`k${i}`] = segment(x - 16, Math.round(tip[1]) - 4, x + 16, Math.round(tip[1]) - 4, {
				tone: 'error',
				width: 3,
				dashed: true
			});
		if (d.extra === 'cap')
			e[`k${i}`] = polygon(ell(Math.round(tip[0]), Math.round(tip[1]), 12, 17), {
				tone: 'ink',
				fill: 0.85,
				width: 2
			});
		if (d.extra === 'clear')
			e[`k${i}`] = polygon(ell(Math.round(tip[0]), Math.round(tip[1]), 12, 17), {
				tone: 'blue',
				fill: 0.05,
				width: 2,
				dashed: true
			});
		if (d.extra === 'sleeve')
			e[`k${i}`] = rect(x - 14, 270, 28, 80, { tone: 'ink', fill: 0.85, width: 2 });
		e[`r${i}`] = text(x, 160, d.bend ? 'bends' : 'no bend', {
			size: 16,
			tone: d.bend ? 'result' : 'error'
		});
		e[`la${i}`] = text(x, 380, d.l[0], { size: 14 });
		if (d.l[1]) e[`lb${i}`] = text(x, 402, d.l[1], { size: 14, bold: false });
	});
	return e;
}

// ── Step 5: Went's agar blocks ───────────────────────────────────────────────
function went(): Entities {
	const e: Entities = {
		dark: text(400, 45, 'steps 2–4 in total darkness', { size: 16, tone: 'muted' }),
		ground: segment(30, 350, 770, 350, { tone: 'accent', width: 3 }),
		// 1. tips on agar
		agar1: rect(60, 300, 130, 40, { tone: 'unknown', fill: 0.2, width: 2 }),
		l1a: text(125, 380, '1. tips on agar:', { size: 14 }),
		l1b: text(125, 402, 'auxin seeps in', { size: 14, bold: false }),
		// 2. block on one side of a cut stump
		s2: segment(310, 350, 310, 215, { tone: 'result', width: 14 }),
		b2: rect(288, 193, 22, 16, { tone: 'unknown', fill: 0.4, width: 2 }),
		l2a: text(310, 380, '2. block on one side', { size: 14 }),
		l2b: text(310, 402, 'of a cut stump', { size: 14, bold: false }),
		// 4. plain agar
		s4: segment(690, 350, 690, 215, { tone: 'result', width: 14 }),
		b4: rect(668, 193, 22, 16, { tone: 'muted', fill: 0.1, width: 2 }),
		r4: text(690, 160, 'no bend', { size: 16, tone: 'error' }),
		l4a: text(690, 380, '4. plain agar:', { size: 14 }),
		l4b: text(690, 402, 'no bend', { size: 14, bold: false })
	};
	[85, 125, 165].forEach((x, i) => {
		e[`tip${i}`] = polygon(
			[x - 8, 300, x - 8, 280, x - 4, 270, x + 4, 270, x + 8, 280, x + 8, 300],
			{
				tone: 'result',
				fill: 0.5,
				width: 2
			}
		);
	});
	[
		[80, 320],
		[110, 315],
		[140, 325],
		[170, 318]
	].forEach(([x, y], i) => {
		e[`d1_${i}`] = circle(x!, y!, 4, { tone: 'unknown', filled: true });
	});
	// 3. it bends away from the block
	const pts = arcPath([500, 350], -90, -55, 140);
	const tip = pts[pts.length - 1]!;
	e.s3 = polygon(flat(pts), { tone: 'result', width: 14, open: true });
	e.b3 = polygon(ell(Math.round(tip[0] - 6), Math.round(tip[1] - 8), 11, 8), {
		tone: 'unknown',
		fill: 0.4,
		width: 2
	});
	[3, 6, 9].forEach((i, n) => {
		const [x, y] = pts[i]!;
		e[`d3_${n}`] = circle(Math.round(x - 12), Math.round(y - 2), 4, {
			tone: 'unknown',
			filled: true
		});
	});
	e.r3 = text(540, 160, 'bends away', { size: 16, tone: 'result' });
	e.l3a = text(500, 380, '3. the block side', { size: 14 });
	e.l3b = text(500, 402, 'grows more', { size: 14, bold: false });
	return e;
}

// ── Step 6: windowsill and blue light ────────────────────────────────────────
const BANDS: [number, number, Tone][] = [
	[400, 450, 'unknown'],
	[450, 495, 'blue'],
	[495, 520, 'teal'],
	[520, 570, 'result'],
	[570, 590, 'given'],
	[590, 620, 'accent'],
	[620, 700, 'error']
];

function spectrum(): Entities {
	const X = (nm: number) => Math.round(380 + (nm - 400) * (380 / 300));
	const e: Entities = {
		win: rect(30, 120, 60, 220, { tone: 'blue', fill: 0.12, width: 2 }),
		shelf: segment(30, 380, 320, 380, { tone: 'muted', width: 3 }),
		pot: pot(200, 335),
		shoot: polygon(flat(arcPath([200, 335], -90, -135, 170)), {
			tone: 'result',
			width: 12,
			open: true
		}),
		turn: text(175, 410, 'turn the pot every few days', { size: 14, bold: false }),
		title: text(570, 70, 'Which light steers it? Mostly blue.', { size: 17 }),
		axisL: text(570, 330, 'wavelength of light (nm)', { size: 14, bold: false }),
		curveL: text(570, 115, 'bending response (rough sketch)', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
	BANDS.forEach(([a, b, tone], i) => {
		e[`band${i}`] = rect(X(a), 260, X(b) - X(a), 30, { tone, fill: 0.7, width: 0 });
	});
	[400, 500, 600, 700].forEach((nm, i) => {
		e[`tk${i}`] = text(X(nm), 305, String(nm), { size: 14, bold: false });
	});
	const curve: [number, number][] = [
		[400, 0.45],
		[420, 0.8],
		[435, 0.85],
		[450, 1],
		[465, 0.85],
		[475, 0.9],
		[490, 0.4],
		[505, 0.08],
		[530, 0],
		[700, 0]
	];
	e.curve = polygon(
		curve.flatMap(([nm, r]) => [X(nm), Math.round(250 - r * 110)]),
		{ tone: 'blue', width: 3, open: true }
	);
	return e;
}

// ── Step 7: myth vs reality ──────────────────────────────────────────────────
function versus(): Entities {
	return {
		div: segment(400, 70, 400, 400, { tone: 'muted', width: 1.5, dashed: true }),
		mH: text(200, 60, 'COMMON IDEA', { size: 15, tone: 'error' }),
		mS: polygon(flat(arcPath([250, 360], -90, -135, 180)), {
			tone: 'result',
			width: 12,
			open: true
		}),
		pull: segment(170, 200, 60, 200, { tone: 'error', width: 3, arrow: 'end', dashed: true }),
		pullL: text(115, 175, 'pulled?', { size: 15, tone: 'error' }),
		mX: text(130, 250, '✗', { size: 40, tone: 'error' }),
		mL: text(200, 395, 'the lit side pulls the shoot', { size: 15, bold: false }),
		rH: text(600, 60, 'WHAT HAPPENS', { size: 15, tone: 'result' }),
		...strip([650, 360], 150, 26, 'r'),
		rL: text(600, 395, 'the shaded side grows more', { size: 15, bold: false })
	};
}

const RULES = [
	'Light from one side: auxin to the shaded side',
	'Shaded cells lengthen more: the shoot curves',
	'The tip senses light; the bend is lower down',
	'Darwin, 1880: no tip, no bend',
	'Went, 1926: a chemical from the tip, auxin',
	'Mostly blue light; no wanting, no pulling'
];

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['auxin-and-tropisms', 'seeds-and-germination'],
	lesson: {
		id: 'phototropism',
		title: 'Phototropism: the shady side does the bending',
		summary:
			'A seedling leans towards the window, but no side pulls it over and it isn’t reaching for anything. Move the light and watch the shaded side do the work.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say which side of a bending shoot grows more', step: 2 },
			{ text: 'Predict where auxin goes for light from any side', step: 3 },
			{ text: 'Describe what the Darwins’ and Went’s experiments showed', step: 5 },
			{ text: 'Explain why a plant doesn’t “want” light', step: 7 }
		],
		metrics: [
			{ key: 'light', label: 'Light' },
			{ key: 'auxin', label: 'More auxin on' }
		],
		steps: [
			{
				short: 'Common idea',
				chapter: 'problem',
				title: 'Phototropism: what most people think',
				body: [
					'Leave a pot of seedlings on a windowsill and within a day or so they lean towards the glass. Bending towards light is called <b>phototropism</b> (Greek <i>photo</i>, light; <i>tropos</i>, turning).',
					'The usual explanation: the plant wants light, so the side facing the light pulls the shoot over. What is really going on?'
				],
				changes: ['+ a window and light', '+ a leaning seedling', '+ the common idea'],
				metrics: { light: 'from the left', auxin: '?' },
				scene: { entities: opening() }
			},
			{
				short: 'What happens',
				chapter: 'insight',
				title: 'What actually happens',
				body: [
					'<b>The shaded side of the shoot grows faster than the lit side, so the shoot curves towards the light.</b>',
					'Nothing pulls. A young shoot grows longer mainly by its cells lengthening, just below the tip. If cells on the shaded side lengthen more than those on the lit side, the shoot must bend, with the longer side on the outside of the curve.'
				],
				changes: ['− the pot and the window', '+ the bending part of a shoot, as cells'],
				metrics: { light: 'from the left', auxin: '?' },
				scene: { entities: insight() }
			},
			{
				short: 'Move the light',
				chapter: 'explore',
				title: 'Move the light',
				body: [
					'The tip senses the light, and a growth hormone called <b>auxin</b> is moved towards the shaded side. There it makes cells lengthen more. Drag the slider to move the light and watch where the auxin gathers.',
					'With light straight from above, auxin stays even, both sides grow alike, and the shoot grows straight up. The bend here is exaggerated.'
				],
				changes: ['− the cells', '+ a seedling and a light you can move', '+ auxin'],
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'a',
							label: 'Light direction (° from overhead, − = left)',
							min: -60,
							max: 60,
							step: 30,
							value: -60
						}
					]
				},
				metrics: lightFrom(-60).metrics,
				scene: lightFrom(-60).scene,
				live: (v) =>
					lightFrom(Math.max(-60, Math.min(60, Math.round((Number(v.a) || 0) / 30) * 30)))
			},
			{
				short: 'Darwin’s caps',
				chapter: 'derive',
				title: 'How do we know? The Darwins’ caps',
				body: [
					'In 1880 Charles Darwin and his son Francis lit canary-grass seedlings from one side. Each young shoot is wrapped in a sheath called a <b>coleoptile</b>, and it bent towards the light.',
					'With the tip cut off, or covered by an opaque cap, it did not bend. A clear cap, or an opaque sleeve below the tip, did not stop it. So the tip senses the light, the bend happens lower down, and some signal must travel between them.'
				],
				changes: [
					'− the moving light',
					'+ five canary-grass seedlings',
					'+ caps, a cut and a sleeve'
				],
				metrics: { light: 'from the left', auxin: '?' },
				scene: { entities: darwin() }
			},
			{
				short: 'Went’s blocks',
				chapter: 'prove',
				title: 'How do we know? Went’s agar blocks',
				body: [
					'In 1926 Frits Went, in the Netherlands, cut the tips off oat seedlings and stood them on small blocks of agar jelly. He put one block on one side of a cut stump, in total darkness. The stump bent away from the block side, because the cells under the block grew more. A plain block did nothing.',
					'So a chemical from the tip makes cells grow. It was later named <b>auxin</b>.'
				],
				callout: {
					kind: 'tip',
					text: 'This explanation, the <b>Cholodny–Went model</b>, is well supported in grass seedlings. In some other plants, researchers still debate how much is auxin moving sideways and how much is the lit side slowing down.'
				},
				changes: [
					'− the Darwins’ seedlings',
					'+ tips on agar',
					'+ a block on a cut stump',
					'+ a plain block'
				],
				metrics: { light: 'none (dark)', auxin: 'block side' },
				scene: { entities: went() }
			},
			{
				short: 'Windows, blue light',
				chapter: 'explore',
				title: 'Where you meet it: windowsills and blue light',
				body: [
					'Houseplants on a windowsill lean towards the glass. Turning the pot every few days evens it out, because no side stays in the shade for long.',
					'The light sensors are proteins called <b>phototropins</b>. They absorb mostly blue light, from about 400 to 500 nm. Light seedlings from one side with red light only, and they hardly bend.'
				],
				changes: ['− the agar blocks', '+ a plant on a windowsill', '+ the colours of light'],
				metrics: { light: 'blue works best', auxin: 'shaded side' },
				scene: { entities: spectrum() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What phototropism does not mean',
				body: [
					'The plant does not want or choose anything, and the lit side does not pull. The bend is uneven growth, so it happens only in the young part that is still growing. Once those cells stop growing, the bend stays.',
					'Not every part bends towards light, either: the roots of some plants, such as thale cress, grow away from it. Shoots that grew towards light simply left more seeds.'
				],
				callout: {
					kind: 'warn',
					text: 'Myth: “the lit side pulls the shoot over because the plant wants light”. Truth: auxin gathers on the shaded side, cells there lengthen more, and the shoot curves towards the light. Also, this is growth, not a hinge-like movement such as the folding leaves of the touch-me-not (<i>Mimosa</i>), which work by water pressure.'
				},
				changes: ['− the spectrum', '+ the common idea, crossed out', '+ what really happens'],
				metrics: { light: 'from the left', auxin: 'shaded side' },
				scene: { entities: versus() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li><b>Phototropism</b>: a shoot lit from one side curves towards the light.</li><li><b>Auxin</b> moves to the shaded side, cells there lengthen more, and the shoot bends.</li><li>The Darwins showed the tip senses the light; Went showed a chemical from the tip makes cells grow.</li><li>The sensors respond mostly to blue light; nothing pulls, and the plant wants nothing.</li></ul>'
				],
				changes: ['− myth and reality', '+ a seedling', '+ the rules'],
				metrics: { light: 'from the left', auxin: 'shaded side' },
				scene: {
					entities: {
						l0: segment(30, 230, 120, 230, { tone: 'given', width: 3, arrow: 'end' }),
						l1: segment(30, 290, 120, 290, { tone: 'given', width: 3, arrow: 'end' }),
						l2: segment(30, 350, 120, 350, { tone: 'given', width: 3, arrow: 'end' }),
						lL: text(75, 205, 'light', { size: 15, tone: 'given' }),
						...strip([260, 400], 150, 26, 'r'),
						rules: panel(320, 90, 455, RULES, { title: 'Phototropism', size: 15 })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'A shoot lit from the left curves to the left. Which side of it grew more?',
				choices: [
					{ text: 'The left, lit side, pulling the shoot over' },
					{ text: 'The right, shaded side', correct: true },
					{ text: 'Neither: the tip swivelled like a joint' }
				],
				explain:
					'Auxin gathers on the shaded side and its cells lengthen more, so the longer side ends up on the outside of the curve.'
			},
			{
				kind: 'choice',
				question:
					'The Darwins covered the tips of grass seedlings with opaque caps and lit them from one side. What happened?',
				choices: [
					{ text: 'They did not bend', correct: true },
					{ text: 'They bent faster than uncovered ones' },
					{ text: 'They bent away from the light' }
				],
				explain:
					'The tip is where the light is sensed; covered, it cannot tell which side is lit, so no uneven signal is sent down.'
			},
			{
				kind: 'choice',
				question:
					'Went placed an agar block that had held shoot tips on the left side of a cut stump, in darkness. What happened?',
				choices: [
					{ text: 'Nothing, because there was no light' },
					{ text: 'It bent to the left, towards the block' },
					{ text: 'It bent to the right, away from the block', correct: true },
					{ text: 'It stopped growing altogether' }
				],
				explain:
					'Auxin from the block made the left side grow more, so the stump curved to the right; no light is needed once auxin is uneven.'
			}
		]
	}
};

export default idea;
