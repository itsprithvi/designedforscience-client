import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 10, auxin-and-tropisms.
 * Facts (NCERT Class 11 "Plant Growth and Development", Class 10 "Control
 * and Coordination"; Campbell ch. 39; Raven): phototropism is caused by
 * cells on the shaded side elongating faster. Charles and Francis Darwin
 * (The Power of Movement in Plants, 1880): canary grass coleoptiles bend
 * to one-sided light; no bending if the tip is removed or covered by an
 * opaque cap; bending if the base is covered and the tip exposed.
 * Boysen-Jensen (1910s): a gelatin block between tip and stump still lets
 * the coleoptile bend, a mica sheet stops it, so the signal is a chemical
 * that can diffuse. F. W. Went (1926, published 1928) collected the
 * substance from oat (Avena) coleoptile tips in agar blocks; a block put
 * on one side of a decapitated coleoptile in darkness made it bend away
 * from that side. Named auxin (Greek auxein, to grow); the main natural
 * auxin is indole-3-acetic acid (IAA). In one-sided light auxin moves
 * towards the shaded side. Gravitropism: statoliths (amyloplasts, starch-
 * filled plastids) settle in root cap cells (columella) and shoot
 * endodermis; auxin collects on the lower side; there it speeds shoot
 * cell elongation but slows root cell elongation (roots are far more
 * sensitive), so shoots curve up and roots down. Tendrils coil on touch
 * (thigmotropism). Apical dominance: auxin from the shoot tip holds back
 * lateral buds; decapitation releases them (pinching, hedges, tea
 * plucking). Uses: IBA and NAA (synthetic auxins) start roots on stem
 * cuttings; 2,4-D kills broad-leaved (dicot) weeds and does not affect
 * mature monocots such as cereals and lawn grass (NCERT).
 *
 * Built from generic shapes: every picture (window plant, cell strip,
 * coleoptiles, horizontal seedling, statolith cell, tendril, tulsi plants,
 * cutting and weed field).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const smooth = (a: number, b: number, s: number) => {
	const t = Math.max(0, Math.min(1, (s - a) / (b - a)));
	return t * t * (3 - 2 * t);
};

/**
 * A curved stem. Heading is in degrees from straight up (positive = towards
 * the right). The heading turns by `bend` between 25% and 75% of the length.
 */
function curve(x: number, y: number, len: number, start: number, bend: number, n = 16) {
	const pts: number[] = [x, y];
	let px = x;
	let py = y;
	let h = start;
	for (let i = 1; i <= n; i++) {
		const s = i / n;
		h = start + bend * smooth(0.25, 0.75, s);
		px += Math.sin(rad(h)) * (len / n);
		py -= Math.cos(rad(h)) * (len / n);
		pts.push(Math.round(px), Math.round(py));
	}
	return { pts, tip: [px, py] as Pt, heading: h };
}

/** The point at fraction s along a curve's points. */
function along(pts: number[], s: number): Pt {
	const n = pts.length / 2 - 1;
	const i = Math.min(n, Math.round(s * n));
	return [pts[2 * i]!, pts[2 * i + 1]!];
}

/** Ellipse points, rotated by `rot` degrees (clockwise on screen). */
function ellR(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 20): number[] {
	const out: number[] = [];
	const c = Math.cos(rad(rot));
	const s = Math.sin(rad(rot));
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const ex = Math.cos(a) * rx;
		const ey = Math.sin(a) * ry;
		out.push(Math.round(cx + ex * c - ey * s), Math.round(cy + ex * s + ey * c));
	}
	return out;
}

/** A rectangle centred at (cx, cy), w along the heading direction's normal, h along it. */
function boxAt(cx: number, cy: number, w: number, h: number, heading: number): number[] {
	const ux = Math.sin(rad(heading));
	const uy = -Math.cos(rad(heading));
	const nx = -uy;
	const ny = ux;
	const c = (a: number, b: number) => [
		Math.round(cx + nx * a + ux * b),
		Math.round(cy + ny * a + uy * b)
	];
	return [...c(-w / 2, -h / 2), ...c(w / 2, -h / 2), ...c(w / 2, h / 2), ...c(-w / 2, h / 2)];
}

function lightRays(x0: number, x1: number, ys: number[], id = 'ray'): Entities {
	const out: Entities = {};
	ys.forEach((y, i) => {
		out[`${id}${i}`] = segment(x0, y, x1, y, { tone: 'given', width: 2.5, arrow: 'end' });
	});
	return out;
}

// ── Steps 1, 5, 10: the plant on the windowsill ─────────────────────────────
function windowPlant(bend: number, opts: { ghost?: boolean; auxin?: boolean } = {}): Entities {
	const c = curve(330, 330, 210, 0, bend);
	const out: Entities = {
		win: rect(30, 50, 60, 260, { tone: 'blue', fill: 0.1, width: 2.5 }),
		winBar: segment(60, 50, 60, 310, { tone: 'blue', width: 2 }),
		winT: text(60, 335, 'window', { size: 15, bold: false }),
		...lightRays(105, 215, [90, 150, 210, 270]),
		pot: polygon([270, 330, 390, 330, 376, 410, 284, 410], { tone: 'accent', fill: 0.3, width: 2 }),
		stem: polygon(c.pts, { tone: 'result', width: 6, open: true }),
		leafA: polygon(ellR(c.tip[0] - 16, c.tip[1] + 4, 20, 8, c.heading - 40), {
			tone: 'result',
			fill: 0.45,
			width: 1.5
		}),
		leafB: polygon(ellR(c.tip[0] + 14, c.tip[1] + 6, 20, 8, c.heading + 40), {
			tone: 'result',
			fill: 0.45,
			width: 1.5
		})
	};
	if (opts.ghost) {
		const g = curve(330, 330, 210, 0, 0);
		out.ghost = polygon(g.pts, { tone: 'muted', width: 3, open: true, dashed: true });
		out.ghostT = text(400, 115, 'yesterday', {
			size: 15,
			bold: false,
			tone: 'muted',
			anchor: 'start'
		});
	}
	if (opts.auxin) {
		// Auxin dots on the shaded (right-hand) side, just below the tip.
		[0.62, 0.7, 0.78, 0.86].forEach((s, i) => {
			const [px, py] = along(c.pts, s);
			out[`ax${i}`] = circle(px + 8, py + 2, 4, { tone: 'accent', filled: true });
		});
	}
	return out;
}

function opening(): Entities {
	return {
		...windowPlant(-50, { ghost: true }),
		q: text(445, 215, '?', { size: 40, tone: 'unknown' }),
		info: panel(
			500,
			90,
			270,
			[
				'Yesterday: straight',
				'Today: bent to the window',
				'No eyes, no muscles',
				'So what moved it?'
			],
			{
				title: 'On a windowsill',
				size: 15,
				lineH: 32,
				highlight: 3
			}
		)
	};
}

// ── Step 2: the shaded side grows longer ────────────────────────────────────
function cellStrip(): Entities {
	const c = curve(170, 380, 230, 0, -50);
	const [bx, by] = along(c.pts, 0.5);
	const out: Entities = {
		...lightRays(25, 85, [120, 180, 240]),
		stem: polygon(c.pts, { tone: 'result', width: 6, open: true }),
		ring: circle(bx, by, 34, { tone: 'ink', dashed: true }),
		zl: segment(bx + 34, by, 450, 250, { tone: 'muted', width: 1.2, dashed: true })
	};
	// A curved strip of cells: inner edge (lit side) short, outer edge (shaded side) long.
	const cx = 470;
	const cy = 360;
	const r1 = 110;
	const r2 = 190;
	const n = 6;
	for (let i = 0; i < n; i++) {
		const a0 = rad(8 + 11 * i);
		const a1 = rad(8 + 11 * (i + 1));
		const p = (r: number, a: number) => [
			Math.round(cx + r * Math.cos(a)),
			Math.round(cy - r * Math.sin(a))
		];
		const pts = [
			...p(r1, a0),
			...p((r1 + r2) / 2, a0),
			...p(r2, a0),
			...p(r2, (a0 + a1) / 2),
			...p(r2, a1),
			...p((r1 + r2) / 2, a1),
			...p(r1, a1),
			...p(r1, (a0 + a1) / 2)
		];
		out[`cl${i}`] = polygon(pts, { tone: 'result', fill: 0.15, width: 1.8 });
	}
	out.lit = text(560, 400, 'lit side: cells stay short', {
		size: 15,
		anchor: 'start',
		tone: 'given'
	});
	out.litL = segment(590, 386, 574, 324, { tone: 'muted', width: 1.2 });
	out.sh = text(636, 120, 'shaded side:', { size: 15, anchor: 'start' });
	out.sh2 = text(636, 142, 'cells grow longer', { size: 15, anchor: 'start', bold: false });
	out.shL = segment(660, 158, 622, 241, { tone: 'muted', width: 1.2 });
	out.cap = text(470, 50, 'the bending zone, magnified (simplified)', { size: 15, bold: false });
	return out;
}

// ── Coleoptiles for the experiments ─────────────────────────────────────────
interface ColeoOpts {
	bend: number;
	len?: number;
	cut?: boolean;
	cap?: boolean;
	sleeve?: boolean;
	insert?: 'gel' | 'mica';
	sideBlock?: boolean;
	name: string;
	result?: string;
	resultTone?: Tone;
}

function coleo(id: string, x: number, base: number, o: ColeoOpts): Entities {
	const len = o.len ?? 170;
	const c = curve(x, base, len, 0, o.bend);
	const out: Entities = {
		[`${id}b`]: polygon(c.pts, { tone: 'result', width: 13, open: true }),
		[`${id}t`]: text(x, base + 26, o.name, { size: 15, bold: false })
	};
	if (!o.cut)
		out[`${id}tip`] = polygon(ellR(c.tip[0], c.tip[1], 6.5, 9, c.heading), {
			tone: 'result',
			fill: 0.9,
			width: 1
		});
	if (o.cap)
		out[`${id}cap`] = polygon(boxAt(c.tip[0], c.tip[1] + 4, 20, 30, c.heading), {
			tone: 'ink',
			fill: 0.85,
			width: 1.5
		});
	if (o.sleeve) {
		const s = c.pts.slice(0, 14);
		out[`${id}sl`] = polygon(s, { tone: 'ink', width: 20, open: true });
	}
	if (o.insert) {
		const [ix, iy] = along(c.pts, 0.85);
		out[`${id}in`] =
			o.insert === 'gel'
				? polygon(boxAt(ix, iy, 26, 9, c.heading), { tone: 'given', fill: 0.6, width: 1.5 })
				: polygon(boxAt(ix, iy, 30, 3, c.heading), { tone: 'ink', fill: 1, width: 2 });
	}
	if (o.sideBlock)
		out[`${id}blk`] = rect(c.tip[0] - 22, c.tip[1] - 12, 18, 14, {
			tone: 'teal',
			fill: 0.5,
			width: 1.5
		});
	if (o.result)
		out[`${id}r`] = text(x, base + 50, o.result, { size: 15, tone: o.resultTone ?? 'ink' });
	return out;
}

function darwin(): Entities {
	const base = 330;
	return {
		...lightRays(25, 70, [150, 200, 250]),
		lt: text(48, 120, 'light', { size: 15, tone: 'given' }),
		...coleo('a', 170, base, {
			bend: -40,
			name: 'untouched',
			result: 'bends',
			resultTone: 'result'
		}),
		...coleo('b', 330, base, {
			bend: 0,
			len: 145,
			cut: true,
			name: 'tip cut off',
			result: 'straight',
			resultTone: 'error'
		}),
		...coleo('c', 490, base, {
			bend: 0,
			cap: true,
			name: 'tip covered',
			result: 'straight',
			resultTone: 'error'
		}),
		...coleo('d', 650, base, {
			bend: -40,
			sleeve: true,
			name: 'base covered',
			result: 'bends',
			resultTone: 'result'
		}),
		cap: text(400, 50, 'Canary grass seedlings, lit from one side (after the Darwins, 1880)', {
			size: 15,
			bold: false
		}),
		note: text(400, 425, 'black = a light-proof cover', { size: 14, bold: false, tone: 'muted' })
	};
}

function jensenWent(): Entities {
	const base = 320;
	return {
		...lightRays(25, 65, [170, 220]),
		lt: text(45, 140, 'light', { size: 15, tone: 'given' }),
		...coleo('g', 140, base, {
			bend: -40,
			insert: 'gel',
			name: 'gelatin gap',
			result: 'bends',
			resultTone: 'result'
		}),
		...coleo('m', 280, base, {
			bend: 0,
			insert: 'mica',
			name: 'mica gap',
			result: 'straight',
			resultTone: 'error'
		}),
		bjT: text(210, 60, 'Boysen-Jensen, 1910s', { size: 15 }),
		div: segment(370, 70, 370, 400, { tone: 'muted', width: 1.2, dashed: true }),
		wT: text(580, 60, 'Went, 1926: in darkness', { size: 15 }),
		agar: rect(420, 240, 90, 22, { tone: 'teal', fill: 0.4, width: 2 }),
		t1: polygon(ellR(440, 228, 7, 12), { tone: 'result', fill: 0.8, width: 1 }),
		t2: polygon(ellR(465, 228, 7, 12), { tone: 'result', fill: 0.8, width: 1 }),
		t3: polygon(ellR(490, 228, 7, 12), { tone: 'result', fill: 0.8, width: 1 }),
		agT: text(465, 290, 'tips on agar', { size: 15, bold: false }),
		ar: segment(525, 250, 575, 250, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...coleo('w', 670, base, {
			bend: 35,
			len: 150,
			cut: true,
			sideBlock: true,
			name: 'block on one side',
			result: 'bends away',
			resultTone: 'result'
		})
	};
}

// ── Step 5: the answer, auxin on the shaded side ────────────────────────────
function answer(): Entities {
	const [px, py] = along(curve(330, 330, 210, 0, -50).pts, 0.74);
	return {
		...windowPlant(-50, { auxin: true }),
		axL: segment(404, 150, px + 12, py, { tone: 'muted', width: 1.2 }),
		axT: text(408, 150, 'auxin gathers on the shaded side', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		}),
		info: panel(
			470,
			220,
			300,
			[
				'1. The tip senses the light',
				'2. Auxin moves to the shaded side',
				'3. Shaded cells grow longer',
				'4. The stem curves to the light'
			],
			{
				title: 'What happened overnight',
				size: 15,
				lineH: 32
			}
		)
	};
}

// ── Step 6: gravity ─────────────────────────────────────────────────────────
function gravity(): Entities {
	const sh = curve(345, 190, 200, 90, -80);
	const rt = curve(255, 190, 170, -90, -80);
	const shG = curve(345, 190, 200, 90, 0);
	const rtG = curve(255, 190, 170, -90, 0);
	const out: Entities = {
		seed: polygon(ellR(300, 190, 45, 28), { tone: 'accent', fill: 0.3, width: 2 }),
		shG: polygon(shG.pts, { tone: 'muted', width: 3, open: true, dashed: true }),
		rtG: polygon(rtG.pts, { tone: 'muted', width: 3, open: true, dashed: true }),
		shoot: polygon(sh.pts, { tone: 'result', width: 7, open: true }),
		root: polygon(rt.pts, { tone: 'muted', width: 6, open: true }),
		shT: text(622, 110, 'shoot curves up', { size: 15, tone: 'result', anchor: 'start' }),
		rtT: text(150, 325, 'root curves down', { size: 15 }),
		laid: text(300, 255, 'seedling laid on its side', { size: 15, bold: false }),
		down: segment(40, 70, 40, 160, { tone: 'ink', width: 2.5, arrow: 'end' }),
		downT: text(54, 115, 'gravity', { size: 15, anchor: 'start', bold: false })
	};
	// Close-up of a root cap cell with starch grains settled at the bottom.
	out.zoom = circle(660, 300, 95, { tone: 'ink' });
	out.cell = rect(605, 240, 110, 120, { tone: 'teal', fill: 0.12, width: 2 });
	[
		[625, 345],
		[645, 348],
		[665, 346],
		[685, 349],
		[700, 343],
		[635, 333],
		[675, 334]
	].forEach(([x, y], i) => {
		out[`sg${i}`] = circle(x!, y!, 7, { tone: 'given', filled: true });
	});
	out.zT = text(660, 180, 'a root cap cell', { size: 15 });
	out.sgT = text(660, 418, 'starch grains settle: “down”', { size: 15, tone: 'given' });
	return out;
}

// ── Step 7: a tendril coils ─────────────────────────────────────────────────
function tendril(): Entities {
	const out: Entities = {
		stick: segment(330, 60, 330, 410, { tone: 'accent', width: 9 }),
		stickT: text(345, 405, 'a support', { size: 15, anchor: 'start', bold: false }),
		vine: polygon([120, 420, 128, 340, 124, 260, 132, 180, 128, 100], {
			tone: 'result',
			width: 6,
			open: true
		}),
		leaf1: polygon(ellR(92, 200, 30, 13, -20), { tone: 'result', fill: 0.45, width: 1.5 }),
		leaf2: polygon(ellR(160, 120, 30, 13, 20), { tone: 'result', fill: 0.45, width: 1.5 })
	};
	// Tendril: straight out to the stick, then a coil round it.
	const pts: number[] = [128, 290, 200, 284, 270, 280, 312, 278];
	for (let i = 0; i <= 40; i++) {
		const t = i / 40;
		const a = Math.PI + t * Math.PI * 2 * 3.2;
		pts.push(Math.round(330 + 20 * Math.cos(a)), Math.round(278 - 120 * t + 6 * Math.sin(a)));
	}
	out.tend = polygon(pts, { tone: 'result', width: 3, open: true });
	out.info = panel(
		450,
		110,
		320,
		[
			'The touched side grows less',
			'The outer side grows more',
			'So the tendril curls round',
			'Pea, cucumber, grapevine'
		],
		{
			title: 'Growing round a touch',
			size: 15,
			lineH: 32
		}
	);
	return out;
}

// ── Step 8: apical dominance ────────────────────────────────────────────────
function tulsi(x: number, pinched: boolean, idp: string): Entities {
	const top = pinched ? 160 : 70;
	const out: Entities = {
		[`${idp}s`]: segment(x, 400, x, top, { tone: 'result', width: 6 })
	};
	[340, 280, 220].forEach((y, i) => {
		out[`${idp}lL${i}`] = polygon(ellR(x - 28, y - 4, 24, 9, -15), {
			tone: 'result',
			fill: 0.45,
			width: 1.5
		});
		out[`${idp}lR${i}`] = polygon(ellR(x + 28, y - 4, 24, 9, 15), {
			tone: 'result',
			fill: 0.45,
			width: 1.5
		});
		if (!pinched || i === 0) {
			out[`${idp}bL${i}`] = circle(x - 7, y - 12, 4, { tone: 'given', filled: true });
			out[`${idp}bR${i}`] = circle(x + 7, y - 12, 4, { tone: 'given', filled: true });
		}
	});
	if (!pinched) {
		out[`${idp}lL3`] = polygon(ellR(x - 22, 128, 18, 7, -25), {
			tone: 'result',
			fill: 0.45,
			width: 1.5
		});
		out[`${idp}lR3`] = polygon(ellR(x + 22, 128, 18, 7, 25), {
			tone: 'result',
			fill: 0.45,
			width: 1.5
		});
		out[`${idp}tip`] = polygon(ellR(x, 66, 6, 10), { tone: 'result', fill: 0.9, width: 1 });
		out[`${idp}ax`] = segment(x + 16, 90, x + 16, 200, {
			tone: 'accent',
			width: 2,
			dashed: true,
			arrow: 'end'
		});
	} else {
		out[`${idp}cut`] = segment(x - 12, top, x + 12, top, { tone: 'error', width: 3 });
		// Side shoots grow from the upper buds.
		[
			[220, -1],
			[220, 1],
			[280, -1],
			[280, 1]
		].forEach(([y, d], i) => {
			const c = curve(x + d! * 6, y! - 12, i < 2 ? 120 : 85, d! * 35, -d! * 25, 8);
			out[`${idp}sh${i}`] = polygon(c.pts, { tone: 'result', width: 4, open: true });
			out[`${idp}sl${i}`] = polygon(ellR(c.tip[0], c.tip[1], 15, 7, c.heading + 60), {
				tone: 'result',
				fill: 0.45,
				width: 1.5
			});
		});
	}
	return out;
}

function apical(): Entities {
	return {
		...tulsi(190, false, 'p'),
		...tulsi(560, true, 'q'),
		pT: text(190, 425, 'tip intact: side buds wait', { size: 15 }),
		qT: text(560, 425, 'tip pinched: side buds grow', { size: 15 }),
		axT: text(222, 150, 'auxin from the tip', { size: 15, anchor: 'start', tone: 'accent' }),
		budL: segment(260, 205, 200, 208, { tone: 'muted', width: 1.2 }),
		budT: text(266, 205, 'a resting side bud', { size: 15, anchor: 'start', tone: 'given' })
	};
}

// ── Step 9: auxins people use ───────────────────────────────────────────────
function uses(): Entities {
	const out: Entities = {
		jar: polygon([90, 220, 90, 380, 230, 380, 230, 220], {
			tone: 'blue',
			fill: 0.08,
			width: 2.5,
			open: true
		}),
		soil: rect(92, 300, 136, 78, { tone: 'accent', fill: 0.25, width: 0 }),
		cut: segment(160, 330, 160, 110, { tone: 'result', width: 7 }),
		cl1: polygon(ellR(135, 130, 22, 9, -20), { tone: 'result', fill: 0.45, width: 1.5 }),
		cl2: polygon(ellR(186, 150, 22, 9, 20), { tone: 'result', fill: 0.45, width: 1.5 }),
		cutT: text(160, 410, 'a stem cutting puts out roots', { size: 15 }),
		powT: text(174, 70, 'its base was dipped in rooting powder', { size: 15, tone: 'accent' }),
		div: segment(400, 70, 400, 400, { tone: 'muted', width: 1.2, dashed: true }),
		ground: segment(430, 330, 770, 330, { tone: 'accent', width: 3 }),
		fT: text(600, 70, 'a wheat field sprayed with 2,4-D', { size: 15, tone: 'accent' })
	};
	[440, 470, 560, 590, 680, 710, 740].forEach((x, i) => {
		out[`w${i}`] = polygon([x, 330, x - 4, 190, x + 2, 140], {
			tone: 'result',
			width: 3,
			open: true
		});
		out[`wh${i}`] = polygon(ellR(x + 2, 128, 5, 14), { tone: 'given', fill: 0.6, width: 1.5 });
	});
	// Roots on the cutting.
	[
		[160, 330, 120, 370],
		[160, 330, 200, 368],
		[160, 330, 150, 376],
		[160, 330, 178, 375]
	].forEach(([a, b, c, d], i) => {
		out[`r${i}`] = segment(a!, b!, c!, d!, { tone: 'muted', width: 2 });
	});
	// Two drooping broad-leaved weeds.
	[515, 635].forEach((x, i) => {
		out[`ws${i}`] = polygon([x, 330, x + 6, 280, x + 26, 262, x + 40, 270], {
			tone: 'given',
			width: 3.5,
			open: true
		});
		out[`wl${i}`] = polygon(ellR(x + 36, 285, 16, 9, 70), {
			tone: 'given',
			fill: 0.35,
			width: 1.5
		});
	});
	out.wT = text(600, 370, 'wheat (a grass): unharmed', { size: 15, tone: 'result' });
	out.weT = text(600, 400, 'broad-leaved weeds: twist and die', { size: 15, tone: 'given' });
	return out;
}

const lesson: LessonInput = {
	id: 'auxin-and-tropisms',
	title: 'How a shoot finds the light',
	summary:
		'A plant on a windowsill bends to the light in a day, with no eyes and no muscles. Follow the experiments that tracked the cause to a chemical, auxin, and see how it also steers roots, tendrils and side buds.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['plant-tissues', 'seeds-and-germination'],
	metrics: [{ key: 'signal', label: 'The signal' }],
	goals: [
		{ text: 'Explain phototropism as faster growth on the shaded side', step: 2 },
		{ text: 'Describe the experiments that found auxin', step: 4 },
		{ text: 'Explain why shoots grow up and roots grow down', step: 6 },
		{ text: 'Describe apical dominance and two uses of auxins', step: 9 }
	],
	steps: [
		{
			short: 'On the windowsill',
			chapter: 'problem',
			title: 'A plant that turns to the window',
			body: [
				'Put a pot plant on a windowsill. By the next day its young shoot has curved towards the glass. Turn the pot round, and in a day or two it curves back.',
				'A plant has no eyes to see the window and no muscles to bend. <b>So what moved it?</b>'
			],
			changes: [
				'+ a pot plant curved towards a window',
				'+ a ghost of the straight shoot',
				'+ panel: the puzzle'
			],
			metrics: { signal: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Uneven growth',
			chapter: 'explore',
			title: 'One side grows faster',
			body: [
				'Look closely at the curve. The cells on the <b>shaded side</b> have grown longer than the cells on the lit side. A stem that grows faster on one side must curve away from that side, towards the light.',
				'So the shoot is not bending like an arm. It is growing unevenly. Growth towards or away from something is a <b>tropism</b> (Greek <i>tropos</i>, a turn); towards light it is <b>phototropism</b>.'
			],
			changes: [
				'− window plant',
				'+ the bending zone, magnified: short cells on the lit side, long cells on the shaded side'
			],
			metrics: { signal: '?' },
			scene: { entities: cellStrip() }
		},
		{
			short: 'The Darwins',
			chapter: 'prove',
			title: 'How do we know? Charles Darwin and his son',
			body: [
				'In 1880 Charles Darwin and his son Francis lit grass seedlings from one side. They used the sheath that covers a young grass shoot, the <b>coleoptile</b>, because it grows straight and bends clearly.',
				'With the tip cut off, or covered with a light-proof cap, the seedling did not bend. With the base covered and the tip in the light, it bent as usual. So <b>the tip senses the light</b>, but the bend happens lower down. Something must travel from the tip.'
			],
			changes: [
				'− cell strip',
				'+ four seedlings: untouched, tip cut off, tip covered, base covered'
			],
			metrics: { signal: 'from the tip' },
			scene: { entities: darwin() }
		},
		{
			short: 'A chemical',
			chapter: 'prove',
			title: 'The messenger is a chemical',
			body: [
				'In the 1910s Peter Boysen-Jensen cut off tips and put them back on a thin layer of gelatin. The seedlings still bent. With a sheet of mica, which nothing can soak through, they did not. The messenger had to be a chemical that can pass through wet gelatin.',
				'In 1926 Frits Went stood oat tips on small blocks of agar jelly. A block alone, placed on one side of a cut stump in the dark, made it bend away from that side. The chemical was named <b>auxin</b> (Greek <i>auxein</i>, to grow). The main natural auxin is <b>indole-3-acetic acid (IAA)</b>.'
			],
			changes: [
				'− Darwin seedlings',
				'+ gelatin and mica gaps',
				'+ Went’s agar block on a cut stump'
			],
			metrics: { signal: 'auxin (IAA)' },
			scene: { entities: jensenWent() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Back to the windowsill',
			body: [
				'Now the windowsill plant makes sense. The shoot tip senses that light comes from one side. Auxin made in the tip is moved towards the <b>shaded side</b> as it travels down.',
				'Shoot cells with more auxin stretch more, so the shaded side grows longer and the shoot curves towards the window. Turn the pot, and the other side becomes the shaded side.'
			],
			callout: {
				kind: 'warn',
				text: 'The plant does not bend because it “wants” light. Auxin and uneven growth are the whole mechanism. Shoots that grew towards light left more seeds, so the response was kept by natural selection.'
			},
			changes: [
				'− experiments',
				'+ the window plant again, auxin on the shaded side',
				'+ panel: the four steps'
			],
			metrics: { signal: 'auxin (IAA)' },
			scene: { entities: answer() }
		},
		{
			short: 'Up and down',
			chapter: 'explore',
			title: 'How a seedling knows which way is up',
			body: [
				'Lay a seedling on its side in the dark. Within hours the shoot curves up and the root curves down. Growth in response to gravity is <b>gravitropism</b>.',
				'Cells in the root cap hold heavy grains packed with starch. They settle to the bottom of each cell, the way sand settles in water, and mark which way is down. Auxin then collects on the <b>lower side</b> of both root and shoot.',
				'In the shoot, that extra auxin speeds growth, so the lower side grows longer and the shoot turns up. Root cells are far more sensitive: the same auxin <b>slows</b> them, so the upper side outgrows the lower and the root turns down.'
			],
			changes: [
				'− window plant',
				'+ a seedling on its side: shoot curving up, root curving down',
				'+ a root cap cell with settled starch grains'
			],
			scene: { entities: gravity() }
		},
		{
			short: 'Tendrils',
			chapter: 'explore',
			title: 'Climbing by touch',
			body: [
				'A pea or cucumber tendril waves slowly until it touches a stick. Within hours it has wound round it. Growth in response to touch is <b>thigmotropism</b> (Greek <i>thigma</i>, touch).',
				'The side touching the support grows less and the outer side grows more, so the tendril curls round. The coils then tighten and pull the stem up towards the light.'
			],
			changes: [
				'− seedling',
				'+ a vine whose tendril has coiled round a stick',
				'+ panel: how it curls'
			],
			scene: { entities: tendril() }
		},
		{
			short: 'Pinch the tip',
			chapter: 'insight',
			title: 'Why pinching makes a plant bushy',
			body: [
				'Gardeners pinch the tips off tulsi and chrysanthemum plants. Within a week or two the plant has grown several side shoots and becomes bushy.',
				'Auxin flowing down from the shoot tip holds back the buds at the sides of the stem; it works partly through other hormones. Remove the tip and the side buds start to grow. The tip’s control over the side buds is called <b>apical dominance</b>. Hedge trimming and plucking in tea gardens work the same way.'
			],
			changes: [
				'− tendril',
				'+ a tulsi plant with its tip, side buds resting',
				'+ a pinched tulsi plant with side shoots'
			],
			scene: { entities: apical() }
		},
		{
			short: 'Auxins at work',
			chapter: 'technique',
			title: 'Rooting powder and weedkiller',
			body: [
				'Auxins also make stem cuttings form roots. Gardeners dip the cut end of a rose or hibiscus cutting in <b>rooting powder</b>, which holds a man-made auxin such as <b>IBA</b> or <b>NAA</b>.',
				'Too much auxin is deadly. The synthetic auxin <b>2,4-D</b> makes broad-leaved weeds grow wildly, twist and die, but mature grasses such as wheat, rice and lawn grass are hardly affected. Farmers use it to clear weeds from cereal fields.'
			],
			callout: {
				kind: 'tip',
				text: 'NCERT puts it as: 2,4-D kills dicot weeds but does not affect mature monocot plants.'
			},
			changes: [
				'− tulsi plants',
				'+ a cutting rooting in a jar',
				'+ a sprayed wheat field: weeds dying, wheat unharmed'
			],
			scene: { entities: uses() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A shoot bends to light by growing faster on its shaded side: <b>phototropism</b>.</li><li>The Darwins (1880), Boysen-Jensen and Went (1926) showed the tip sends down a chemical: <b>auxin</b>, mainly <b>IAA</b>.</li><li>Auxin moves to the shaded side; it speeds shoot cell growth but slows root cells.</li><li>Starch grains in root cap cells sense gravity: shoots curve up, roots down (<b>gravitropism</b>). Tendrils coil on touch (<b>thigmotropism</b>).</li><li>The tip holds back side buds (<b>apical dominance</b>); pinching makes plants bushy.</li><li>Uses: <b>IBA</b>, <b>NAA</b> root cuttings; <b>2,4-D</b> kills broad-leaved weeds.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a rice disease that made seedlings grow too tall, and the two hormones it led to.'
			},
			changes: ['~ the window plant, auxin on the shaded side'],
			metrics: { signal: 'auxin (IAA)' },
			scene: { entities: windowPlant(-50, { auxin: true }) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A grass seedling has a foil cap over its tip and is lit from the left. What does it do?',
			choices: [
				{ text: 'It bends to the left, towards the light' },
				{ text: 'It grows straight up', correct: true },
				{ text: 'It bends to the right, away from the light' }
			],
			explain:
				'The tip senses the light; with the tip in the dark, auxin is not moved to one side, so the seedling does not bend.'
		},
		{
			kind: 'choice',
			question: 'A bean root is laid flat. Why does its tip turn downwards?',
			choices: [
				{ text: 'Root cells on the lower side grow faster' },
				{ text: 'The root tip is heavier than the rest of the root' },
				{ text: 'Auxin collects on the lower side and slows the root cells there', correct: true },
				{ text: 'The root moves towards water in the soil below' }
			],
			explain:
				'Root cells are very sensitive to auxin, so extra auxin on the lower side slows them and the upper side outgrows it.'
		},
		{
			kind: 'choice',
			question:
				'You pinch the growing tip off a tulsi plant. What will it most likely do over the next weeks?',
			choices: [
				{ text: 'Grow several side shoots and become bushier', correct: true },
				{ text: 'Stop growing completely' },
				{ text: 'Grow a single taller stem from the cut' }
			],
			explain: 'Removing the tip removes its auxin, ending apical dominance, so the side buds grow.'
		},
		{
			kind: 'choice',
			question: 'Why can a farmer spray 2,4-D on a wheat field?',
			choices: [
				{ text: 'It is a fertiliser that wheat needs' },
				{ text: 'It kills every plant except those with roots deep enough' },
				{ text: 'It acts only on insects, not on plants' },
				{ text: 'It kills broad-leaved weeds but hardly affects grasses like wheat', correct: true }
			],
			explain:
				'2,4-D is a synthetic auxin that kills broad-leaved (dicot) weeds while mature cereals, which are grasses, are largely unharmed.'
		}
	]
};

export default lesson;
