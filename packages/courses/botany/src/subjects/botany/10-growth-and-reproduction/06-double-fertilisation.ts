import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 10, double-fertilisation.
 * Facts (NCERT Class 12 "Sexual Reproduction in Flowering Plants"; Campbell
 * ch. 38; Raven): in the anther, microspore mother cells (2n) divide by
 * meiosis into tetrads of microspores (n), which become pollen grains; a
 * mitosis gives a large vegetative cell and a small generative cell; in
 * over 60 per cent of angiosperms pollen is shed at this 2-celled stage,
 * in the rest the generative cell divides into the two male gametes first
 * (3-celled). In the ovule a megaspore mother cell (2n) in the nucellus
 * divides by meiosis into four megaspores; in most flowering plants one
 * is functional and the other three degenerate (monosporic development).
 * Its nucleus divides by mitosis three times, giving 2, 4 and 8 free
 * nuclei, four at each end; cell walls then form: at the micropylar end
 * the egg apparatus (two synergids and an egg cell), at the chalazal end
 * three antipodals, and a large central cell with two polar nuclei: the
 * 7-celled, 8-nucleate embryo sac, the most common type. The pollen tube
 * enters through the micropyle into one synergid (guided by the filiform
 * apparatus) and releases two male gametes. One fuses with the egg
 * (syngamy): the diploid zygote. The other fuses with the two polar
 * nuclei (triple fusion): the triploid primary endosperm nucleus in the
 * primary endosperm cell. Together: double fertilisation, unique to
 * flowering plants. Discovered by S. G. Nawaschin (1898, lilies Lilium
 * martagon and Fritillaria) and independently L. Guignard (1899).
 * Endosperm development precedes embryo development; commonly free-
 * nuclear first, later cellular. NCERT: tender coconut water is free-
 * nuclear endosperm (thousands of nuclei) and the white kernel is cellular
 * endosperm. Embryo: zygote → proembryo → globular → heart-shaped (dicot)
 * → mature embryo. Albuminous seeds keep endosperm (wheat, maize, barley,
 * castor, coconut); non-albuminous (exalbuminous) seeds use it up as the
 * embryo grows, storing food in the cotyledons (pea, groundnut, bean).
 * In gymnosperms the food store is the female gametophyte tissue (n),
 * made before fertilisation.
 *
 * Built from generic shapes: every picture (pollen development, ovule and
 * embryo sac, pollen tube, coconut section, embryo stages).
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;

function ellR(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 24): number[] {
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

// ── Step 1: a coconut cut open ──────────────────────────────────────────────
function coconut(free: boolean, labels = true): Entities {
	const cx = 230;
	const cy = 225;
	const out: Entities = {
		huskF: polygon(ellR(cx, cy, 144, 135), { tone: 'accent', fill: 0, width: 50, alpha: 0.25 }),
		husk: polygon(ellR(cx, cy, 170, 160), { tone: 'accent', fill: 0, width: 2.5 }),
		shell: polygon(ellR(cx, cy, 114, 106), { tone: 'accent', fill: 0, width: 12 }),
		kernel: polygon(ellR(cx, cy, 107, 99), { tone: 'muted', fill: 0, width: 1.5 }),
		water: polygon(ellR(cx, cy, 84, 78), { tone: 'blue', fill: 0.18, width: 1.5 }),
		emb: polygon(ellR(cx, cy - 92, 8, 6), { tone: 'result', fill: 0.7, width: 1.5 })
	};
	if (free) {
		[
			[-40, -30],
			[10, -45],
			[45, -10],
			[-20, 15],
			[30, 35],
			[-50, 30],
			[0, 55],
			[55, 25],
			[-10, -10]
		].forEach(([dx, dy], i) => {
			out[`fn${i}`] = circle(cx + dx!, cy + dy!, 4, { tone: 'unknown', filled: true });
		});
	}
	if (labels) {
		out.lW = segment(cx + 40, cy + 10, 450, 260, { tone: 'muted', width: 1.2 });
		out.tW = text(458, 260, 'coconut water', { size: 15, anchor: 'start', tone: 'blue' });
		out.lK = segment(cx + 95, cy - 40, 450, 180, { tone: 'muted', width: 1.2 });
		out.tK = text(458, 180, 'white kernel', { size: 15, anchor: 'start' });
		out.lS = segment(cx + 96, cy - 62, 450, 110, { tone: 'muted', width: 1.2 });
		out.tS = text(458, 110, 'hard shell (fruit wall)', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		});
		out.lH = segment(cx + 140, cy + 80, 450, 340, { tone: 'muted', width: 1.2 });
		out.tH = text(458, 340, 'fibrous husk (fruit wall)', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		});
		out.lE = segment(cx + 6, cy - 96, 450, 50, { tone: 'muted', width: 1.2 });
		out.tE = text(458, 50, 'tiny embryo', { size: 15, anchor: 'start', tone: 'result' });
	}
	return out;
}

// ── Step 2: pollen in the anther ────────────────────────────────────────────
function cellDot(id: string, x: number, y: number, r: number, tone: Tone, nr = 7): Entities {
	return {
		[`${id}c`]: circle(x, y, r, { tone: 'teal', filled: true }),
		[`${id}n`]: circle(x, y, nr, { tone, filled: true })
	};
}

function pollen(): Entities {
	const out: Entities = {
		...cellDot('m', 100, 210, 40, 'unknown', 14),
		mT: text(100, 290, 'pollen mother', { size: 15 }),
		mT2: text(100, 312, 'cell, 2n', { size: 15, bold: false }),
		a1: segment(150, 210, 200, 210, { tone: 'muted', width: 2.5, arrow: 'end' }),
		a1T: text(175, 185, 'meiosis', { size: 15, tone: 'accent' }),
		a2: segment(340, 210, 390, 210, { tone: 'muted', width: 2.5, arrow: 'end' }),
		a2T: text(365, 185, 'mitosis', { size: 15, tone: 'muted' }),
		...cellDot('t0', 245, 185, 22, 'unknown'),
		...cellDot('t1', 290, 185, 22, 'unknown'),
		...cellDot('t2', 245, 235, 22, 'unknown'),
		...cellDot('t3', 290, 235, 22, 'unknown'),
		tT: text(268, 290, 'four microspores,', { size: 15 }),
		tT2: text(268, 312, 'each n', { size: 15, bold: false }),
		g: circle(470, 210, 50, { tone: 'given', filled: true }),
		gv: circle(452, 200, 14, { tone: 'unknown', filled: true }),
		gg: polygon(ellR(492, 228, 18, 8, -30), { tone: 'unknown', fill: 0.7, width: 1.5 }),
		gT: text(470, 290, 'pollen grain', { size: 15 }),
		gT2: text(470, 312, 'shed at 2 cells', { size: 15, bold: false }),
		lv: segment(440, 140, 450, 186, { tone: 'muted', width: 1.2 }),
		lvT: text(420, 128, 'vegetative (tube) cell nucleus', { size: 15, tone: 'unknown' }),
		lg: segment(530, 270, 498, 234, { tone: 'muted', width: 1.2 }),
		lgT: text(560, 282, 'generative cell', { size: 15, tone: 'unknown', anchor: 'start' }),
		a3: segment(530, 210, 600, 210, { tone: 'muted', width: 2.5, arrow: 'end', dashed: true }),
		h: circle(670, 210, 50, { tone: 'given', filled: true }),
		hv: circle(652, 200, 14, { tone: 'unknown', filled: true }),
		hs1: polygon(ellR(688, 222, 12, 5, -30), { tone: 'blue', fill: 0.8, width: 1.5 }),
		hs2: polygon(ellR(694, 238, 12, 5, -30), { tone: 'blue', fill: 0.8, width: 1.5 }),
		hT: text(670, 330, 'or at 3 cells:', { size: 15 }),
		hT2: text(670, 352, 'two male gametes', { size: 15, bold: false, tone: 'blue' }),
		note: text(400, 400, 'Over 60% of flowering plants shed 2-celled pollen;', {
			size: 14,
			bold: false,
			tone: 'muted'
		}),
		note2: text(400, 420, 'the generative cell divides later, in the tube', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
	return out;
}

// ── Steps 3–5: the ovule and embryo sac ─────────────────────────────────────
const SX = 300;
type P = [number, number];
// Nucleus positions n0…n7 at each stage of the embryo sac.
const NUC: Record<number, P[]> = {
	2: Array<P>(8).fill([SX, 230]),
	3: [...Array<P>(4).fill([SX, 140]), ...Array<P>(4).fill([SX, 320])],
	4: [
		[SX - 16, 138],
		[SX - 16, 138],
		[SX + 16, 138],
		[SX + 16, 138],
		[SX - 16, 322],
		[SX - 16, 322],
		[SX + 16, 322],
		[SX + 16, 322]
	],
	5: [
		[SX - 24, 132],
		[SX, 120],
		[SX + 24, 132],
		[SX, 152],
		[SX, 308],
		[SX - 24, 328],
		[SX + 24, 328],
		[SX, 342]
	],
	6: [
		[SX - 26, 128],
		[SX, 112],
		[SX + 26, 128],
		[SX - 9, 228],
		[SX + 9, 236],
		[SX - 26, 330],
		[SX + 26, 330],
		[SX, 300]
	]
};

function ovuleBase(): Entities {
	return {
		integ: polygon(
			[
				SX - 14,
				420,
				SX - 110,
				340,
				SX - 125,
				220,
				SX - 100,
				80,
				SX,
				40,
				SX + 100,
				80,
				SX + 125,
				220,
				SX + 110,
				340,
				SX + 14,
				420
			],
			{ tone: 'unknown', width: 3, open: true }
		),
		nuc: polygon(ellR(SX, 230, 98, 170, 0, 30), { tone: 'result', fill: 0.06, width: 1.5 }),
		micT: text(SX, 434, 'micropyle', { size: 14, bold: false, tone: 'muted' }),
		chT: text(SX + 150, 50, 'chalazal end', { size: 14, bold: false, tone: 'muted' })
	};
}

/** Embryo sac development: 0 mother cell, 1 four megaspores, 2–5 free nuclei (1, 2, 4, 8), 6 seven cells. */
function sac(stage: number): Entities {
	const out: Entities = { ...ovuleBase() };
	if (stage === 0) {
		Object.assign(out, cellDot('mmc', SX, 230, 46, 'unknown', 18));
		return out;
	}
	if (stage === 1) {
		[150, 200, 250, 300].forEach((y, i) => {
			Object.assign(out, cellDot(`mg${i}`, SX, y, 24, 'unknown', 8));
			if (i > 0)
				out[`x${i}`] = segment(SX - 16, y - 16, SX + 16, y + 16, { tone: 'error', width: 2.5 });
		});
		return out;
	}
	out.sac = polygon(ellR(SX, 230, stage === 2 ? 40 : 66, stage === 2 ? 60 : 135, 0, 30), {
		tone: 'unknown',
		fill: 0.06,
		width: 2
	});
	const pos = NUC[stage]!;
	if (stage === 6) {
		pos.slice(0, 3).forEach(([x, y], i) => {
			out[`ac${i}`] = circle(x, y, 15, { tone: 'muted' });
		});
		out.syn1 = polygon(ellR(SX - 26, 335, 17, 26), { tone: 'muted', fill: 0.1, width: 1.8 });
		out.syn2 = polygon(ellR(SX + 26, 335, 17, 26), { tone: 'muted', fill: 0.1, width: 1.8 });
		out.egg = polygon(ellR(SX, 296, 20, 24), { tone: 'error', fill: 0.15, width: 2 });
	}
	pos.forEach(([x, y], i) => {
		const tone: Tone =
			stage === 6 && i === 7 ? 'error' : stage === 6 && (i === 3 || i === 4) ? 'given' : 'unknown';
		out[`n${i}`] = circle(x, y, 7, { tone, filled: true });
	});
	return out;
}

function sacLabels(stage: number): Entities {
	const t = (
		id: string,
		y: number,
		s: string,
		tone: Tone = 'ink',
		ly?: number,
		lx?: number
	): Entities => {
		const o: Entities = { [id]: text(470, y, s, { size: 15, anchor: 'start', tone }) };
		if (ly !== undefined)
			o[`${id}L`] = segment(465, y, lx ?? SX + 30, ly, { tone: 'muted', width: 1.2 });
		return o;
	};
	switch (stage) {
		case 0:
			return t('l', 230, 'megaspore mother cell, 2n', 'unknown', 230, SX + 46);
		case 1:
			return {
				...t('l', 150, 'one megaspore survives (n)', 'unknown', 150, SX + 24),
				...t('l2', 260, 'three degenerate', 'error', 255, SX + 24)
			};
		case 2:
			return t('l', 230, '1 nucleus', 'unknown', 230, SX + 8);
		case 3:
			return t('l', 230, '2 nuclei, one at each end', 'unknown', 150, SX + 8);
		case 4:
			return t('l', 230, '4 nuclei: still one cell', 'unknown', 140, SX + 24);
		case 5:
			return t('l', 230, '8 nuclei: four at each end', 'unknown', 150, SX + 8);
		default:
			return {
				...t('a', 110, '3 antipodal cells', 'muted', 112, SX + 14),
				...t('p', 200, 'central cell, 2 polar nuclei', 'given', 232, SX + 16),
				...t('e', 290, 'egg cell', 'error', 296, SX + 20),
				...t('s', 350, '2 synergids', 'muted', 338, SX + 42)
			};
	}
}

const STAGE_NAMES = [
	'mother cell',
	'4 megaspores',
	'1 nucleus',
	'2 nuclei',
	'4 nuclei',
	'8 nuclei',
	'7 cells, 8 nuclei'
];

function building(stage: number) {
	const s = Math.max(0, Math.min(6, Math.round(stage)));
	return {
		scene: { entities: { ...sac(s), ...sacLabels(s) } },
		metrics: { sac: STAGE_NAMES[s]!, zygote: '?', endo: '?' }
	};
}

// ── Steps 4–5: the pollen tube arrives; two fusions ─────────────────────────
function fusion(done: boolean): Entities {
	const out: Entities = { ...sac(6) };
	out.tube = polygon([SX + 40, 450, SX + 20, 425, SX + 6, 400, SX + 18, 370, SX + 26, 345], {
		tone: 'given',
		width: 6,
		open: true
	});
	if (done) {
		delete out.n7;
		delete out.n3;
		delete out.n4;
		delete out.egg;
		out.zyg = polygon(ellR(SX, 296, 22, 26), { tone: 'unknown', fill: 0.35, width: 2.5 });
		out.pen = circle(SX, 232, 13, { tone: 'given', filled: true });
		out.s1 = circle(SX, 296, 6, { tone: 'blue', filled: true, alpha: 0 });
		out.s2 = circle(SX, 232, 6, { tone: 'blue', filled: true, alpha: 0 });
		out.zT = text(470, 296, 'zygote: n + n = 2n', { size: 16, anchor: 'start', tone: 'unknown' });
		out.zL = segment(465, 296, SX + 24, 296, { tone: 'muted', width: 1.2 });
		out.pT = text(470, 200, 'primary endosperm', { size: 16, anchor: 'start', tone: 'given' });
		out.pT2 = text(470, 224, 'nucleus: n + n + n = 3n', {
			size: 16,
			anchor: 'start',
			tone: 'given'
		});
		out.pL = segment(465, 220, SX + 14, 232, { tone: 'muted', width: 1.2 });
		out.sy = text(470, 330, 'syngamy', { size: 15, anchor: 'start', tone: 'accent', bold: false });
		out.tf = text(470, 250, 'triple fusion', {
			size: 15,
			anchor: 'start',
			tone: 'accent',
			bold: false
		});
	} else {
		out.s1 = circle(SX + 22, 352, 6, { tone: 'blue', filled: true });
		out.s2 = circle(SX + 30, 340, 6, { tone: 'blue', filled: true });
		out.tT = text(470, 400, 'pollen tube enters a synergid', {
			size: 15,
			anchor: 'start',
			tone: 'given'
		});
		out.tL = segment(465, 400, SX + 22, 405, { tone: 'muted', width: 1.2 });
		out.sT = text(470, 340, 'two male gametes, each n', {
			size: 15,
			anchor: 'start',
			tone: 'blue'
		});
		out.sL = segment(465, 340, SX + 38, 342, { tone: 'muted', width: 1.2 });
		out.eT = text(470, 290, 'egg, n', { size: 15, anchor: 'start', tone: 'error' });
		out.eL = segment(465, 290, SX + 20, 294, { tone: 'muted', width: 1.2 });
		out.pT = text(470, 230, 'two polar nuclei, n each', {
			size: 15,
			anchor: 'start',
			tone: 'given'
		});
		out.pL = segment(465, 230, SX + 16, 234, { tone: 'muted', width: 1.2 });
	}
	return out;
}

// ── Step 6: Nawaschin's lily ────────────────────────────────────────────────
function lily(): Entities {
	const f = fusion(false);
	const keep: Entities = {};
	for (const [k, v] of Object.entries(f)) if (!/T$|L$|^micT|^chT/.test(k)) keep[k] = v;
	return {
		...keep,
		field: circle(SX, 230, 205, { tone: 'ink' }),
		info: panel(
			530,
			90,
			245,
			[
				'Sergei Nawaschin, 1898:',
				'lilies, two male nuclei',
				'seen in the embryo sac,',
				'one at the egg, one at',
				'the polar nuclei.',
				'Léon Guignard, 1899: same'
			],
			{
				title: 'Seen under a microscope',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 7: endosperm grows ─────────────────────────────────────────────────
function endosperm(): Entities {
	const out: Entities = {
		sacA: polygon(ellR(150, 230, 70, 130, 0, 30), { tone: 'unknown', fill: 0.06, width: 2 }),
		zA: polygon(ellR(150, 330, 14, 17), { tone: 'unknown', fill: 0.35, width: 2 }),
		aT: text(150, 395, 'free nuclei', { size: 15 }),
		aT2: text(150, 417, '(like coconut water)', { size: 15, bold: false }),
		ar: segment(240, 230, 300, 230, { tone: 'muted', width: 2.5, arrow: 'end' }),
		sacB: polygon(ellR(390, 230, 70, 130, 0, 30), { tone: 'unknown', fill: 0.06, width: 2 }),
		zB: polygon(ellR(390, 330, 14, 17), { tone: 'unknown', fill: 0.35, width: 2 }),
		bT: text(390, 395, 'walls form: cellular', { size: 15 }),
		bT2: text(390, 417, '(like the white kernel)', { size: 15, bold: false }),
		info: panel(
			500,
			110,
			275,
			[
				'The 3n nucleus divides first,',
				'many times, with no walls',
				'The zygote waits, then',
				'grows on the endosperm’s food'
			],
			{
				title: 'Endosperm comes first',
				size: 15,
				lineH: 30
			}
		)
	};
	for (let i = 0; i < 14; i++) {
		const a = (i / 14) * Math.PI * 2;
		out[`fa${i}`] = circle(
			Math.round(150 + Math.cos(a) * 56),
			Math.round(215 + Math.sin(a) * 108),
			4,
			{ tone: 'given', filled: true }
		);
		out[`fb${i}`] = circle(
			Math.round(390 + Math.cos(a) * 52),
			Math.round(215 + Math.sin(a) * 100),
			4,
			{ tone: 'given', filled: true }
		);
	}
	// Cell walls in the cellular endosperm.
	[150, 190, 230, 270].forEach((y, i) => {
		out[`wb${i}`] = segment(330, y, 450, y, { tone: 'given', width: 1.2 });
	});
	[350, 390, 430].forEach((x, i) => {
		out[`wv${i}`] = segment(x, 120, x, 300, { tone: 'given', width: 1.2 });
	});
	return out;
}

// ── Step 8: embryo and seed ─────────────────────────────────────────────────
function embryo(): Entities {
	return {
		z: polygon(ellR(90, 200, 14, 18), { tone: 'unknown', fill: 0.35, width: 2 }),
		zT: text(90, 250, 'zygote', { size: 15 }),
		a1: segment(120, 200, 160, 200, { tone: 'muted', width: 2, arrow: 'end' }),
		gl: circle(210, 190, 28, { tone: 'result', filled: true }),
		gs: segment(210, 218, 210, 250, { tone: 'result', width: 5 }),
		gT: text(210, 275, 'globular', { size: 15 }),
		a2: segment(250, 200, 290, 200, { tone: 'muted', width: 2, arrow: 'end' }),
		ht: polygon([345, 230, 315, 190, 318, 160, 335, 155, 345, 172, 355, 155, 372, 160, 375, 190], {
			tone: 'result',
			fill: 0.4,
			width: 2
		}),
		hs: segment(345, 230, 345, 255, { tone: 'result', width: 5 }),
		hT: text(345, 280, 'heart-shaped', { size: 15 }),
		a3: segment(395, 200, 435, 200, { tone: 'muted', width: 2, arrow: 'end' }),
		c1: polygon(ellR(482, 175, 14, 42, -18), { tone: 'result', fill: 0.4, width: 2 }),
		c2: polygon(ellR(518, 175, 14, 42, 18), { tone: 'result', fill: 0.4, width: 2 }),
		ax: segment(500, 205, 500, 265, { tone: 'result', width: 8 }),
		eT: text(500, 290, 'mature embryo', { size: 15 }),
		eT2: text(500, 312, '(dicot)', { size: 15, bold: false }),
		info: panel(580, 80, 195, ['Ovule → seed', 'Integuments →', 'seed coat', 'Ovary → fruit'], {
			title: 'Meanwhile',
			size: 15,
			lineH: 30
		}),
		al: text(210, 370, 'Endosperm kept in the seed:', { size: 15, tone: 'given' }),
		al2: text(210, 394, 'wheat, maize, castor, coconut', { size: 15, bold: false }),
		ex: text(590, 370, 'Endosperm eaten up first:', { size: 15, tone: 'result' }),
		ex2: text(590, 394, 'pea, bean, groundnut', { size: 15, bold: false })
	};
}

// ── Step 9: why bother? ─────────────────────────────────────────────────────
function why(): Entities {
	return {
		gy: panel(
			40,
			90,
			340,
			[
				'Food store: the female gametophyte (n)',
				'Made before fertilisation',
				'Unfertilised ovules waste it'
			],
			{
				title: 'Pine and other gymnosperms',
				size: 15,
				lineH: 32
			}
		),
		an: panel(
			420,
			90,
			340,
			[
				'Food store: endosperm (3n)',
				'Made only after fertilisation',
				'No egg fertilised, no food made'
			],
			{
				title: 'Flowering plants',
				size: 15,
				lineH: 32,
				highlight: 2
			}
		),
		note: text(400, 300, 'One suggested advantage: food is spent only on seeds that will form.', {
			size: 15,
			bold: false
		}),
		note2: text(400, 330, 'Endosperm also grows fast, so seeds can form quickly.', {
			size: 15,
			bold: false
		})
	};
}

const lesson: LessonInput = {
	id: 'double-fertilisation',
	title: 'Double fertilisation: one for the embryo, one for its food',
	summary:
		'Coconut water and the white flesh around it are endosperm, a tissue with three sets of chromosomes. Build a pollen grain and an embryo sac, then watch two male gametes make two fusions: one makes the embryo, the other its food.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['alternation-of-generations', 'fertilisation-in-flowers'],
	metrics: [
		{ key: 'sac', label: 'Embryo sac' },
		{ key: 'zygote', label: 'Zygote' },
		{ key: 'endo', label: 'Endosperm' }
	],
	goals: [
		{ text: 'Describe how a pollen grain forms', step: 2 },
		{ text: 'Describe the 7-celled, 8-nucleate embryo sac and how it forms', step: 3 },
		{ text: 'Explain syngamy and triple fusion', step: 5 },
		{ text: 'Explain coconut water and kernel as endosperm', step: 7 }
	],
	steps: [
		{
			short: 'Three sets',
			chapter: 'problem',
			title: 'A coconut with three sets',
			body: [
				'Crack open a tender coconut. The sweet water and the soft white flesh around it are not the fruit and not the baby plant. They are a food tissue called <b>endosperm</b>, and every nucleus in it has <b>three</b> sets of chromosomes.',
				'An egg has one set and a sperm has one set; together they make two. <b>How does a cell end up with three?</b>'
			],
			changes: ['+ a coconut cut in half: husk, shell, kernel, water, embryo'],
			metrics: { sac: '?', zygote: '?', endo: '3n ?' },
			scene: { entities: coconut(false) }
		},
		{
			short: 'Making pollen',
			chapter: 'explore',
			title: 'Making a pollen grain',
			body: [
				'Inside the anther, each pollen mother cell (2n) divides by <b>meiosis</b> into four microspores, each n. Each becomes a pollen grain, and a <b>mitosis</b> inside it gives two cells: a large <b>vegetative cell</b> (or tube cell) and a small <b>generative cell</b>.',
				'In over 60% of flowering plants, pollen is shed at this 2-celled stage and the generative cell divides later, in the pollen tube. In the rest, it divides first, so the grain is shed with 3 cells. Either way, <b>two male gametes</b> reach the ovule.'
			],
			changes: [
				'− coconut',
				'+ pollen mother cell → four microspores → 2-celled pollen grain → 3-celled grain'
			],
			metrics: { sac: '?', zygote: '?', endo: '?' },
			scene: { entities: pollen() }
		},
		{
			short: 'The embryo sac',
			chapter: 'explore',
			title: 'Building the embryo sac',
			body: [
				'Inside the ovule, a <b>megaspore mother cell</b> (2n) divides by meiosis into four megaspores. In most flowering plants three die. The survivor’s nucleus divides by mitosis three times: 2, 4, then 8 nuclei, four at each end. Drag the slider to watch.',
				'Walls then form round six of them. At the micropyle end: the <b>egg</b> and two <b>synergids</b>. At the far end: three <b>antipodal</b> cells. In the middle, one big <b>central cell</b> keeps two <b>polar nuclei</b>. This <b>7-celled, 8-nucleate embryo sac</b> is the female gametophyte of most flowering plants.'
			],
			changes: [
				'− pollen',
				'+ an ovule: mother cell → four megaspores → 1, 2, 4, 8 nuclei → 7 cells',
				'+ slider: stage'
			],
			interact: {
				kind: 'slider',
				controls: [{ key: 'stage', label: 'Stage', min: 0, max: 6, step: 1, value: 6 }]
			},
			metrics: building(6).metrics,
			scene: building(6).scene,
			live: (v) => building(Number(v.stage) || 0)
		},
		{
			short: 'The tube arrives',
			chapter: 'explore',
			title: 'Two male gametes arrive',
			body: [
				'The pollen tube grows in through the <b>micropyle</b> and into one of the synergids, which guide it in. There its tip bursts and releases the <b>two male gametes</b>.',
				'Waiting nearby are two targets: the <b>egg</b>, with one set of chromosomes, and the central cell with its two <b>polar nuclei</b>, each with one set too.'
			],
			changes: ['− slider', '+ the pollen tube entering a synergid', '+ two male gametes'],
			metrics: { sac: '7 cells, 8 nuclei', zygote: '?', endo: '?' },
			scene: { entities: fusion(false) }
		},
		{
			short: 'Two fusions',
			chapter: 'insight',
			title: 'One gamete for each target',
			body: [
				'One male gamete fuses with the egg: n + n = <b>2n</b>. This is <b>syngamy</b>, and it makes the <b>zygote</b>, which will grow into the embryo.',
				'The other fuses with the two polar nuclei: n + n + n = <b>3n</b>. Three nuclei fuse, so this is called <b>triple fusion</b>. It makes the <b>primary endosperm nucleus</b>. Two fusions in one embryo sac: <b>double fertilisation</b>. Making an endosperm this way is unique to flowering plants.'
			],
			callout: {
				kind: 'warn',
				text: 'The endosperm is not part of the embryo. It is a separate tissue that feeds the embryo, made by the second male gamete.'
			},
			changes: [
				'~ one gamete fuses with the egg: the zygote (2n)',
				'~ the other fuses with the polar nuclei: the primary endosperm nucleus (3n)'
			],
			metrics: { sac: 'fertilised', zygote: '2n', endo: '3n' },
			scene: { entities: fusion(true) }
		},
		{
			short: 'First seen',
			chapter: 'prove',
			title: 'How do we know? Seen in lilies',
			body: [
				'Lilies have large embryo sacs that are easy to slice and stain. In 1898 the Russian botanist <b>Sergei Nawaschin</b> saw two male nuclei inside them: one beside the egg, the other beside the polar nuclei.',
				'In 1899 <b>Léon Guignard</b> in France saw the same, working independently. Two observers, two countries, the same picture: double fertilisation was real.'
			],
			changes: ['~ the embryo sac seen in a microscope field', '+ panel: Nawaschin and Guignard'],
			metrics: { sac: 'fertilised', zygote: '2n', endo: '3n' },
			scene: { entities: lily() }
		},
		{
			short: 'Coconut answer',
			chapter: 'insight',
			title: 'The answer: coconut water is endosperm',
			body: [
				'The primary endosperm nucleus divides first, before the zygote does. In many plants it divides again and again without making walls, giving a liquid with thousands of free nuclei: <b>free-nuclear endosperm</b>. Walls form later: <b>cellular endosperm</b>.',
				'A coconut shows both at once. The water of a tender coconut is free-nuclear endosperm; the white kernel round it is cellular endosperm. All of it is <b>3n</b>, thanks to triple fusion.'
			],
			changes: [
				'− lily',
				'+ endosperm: free nuclei, then cell walls',
				'+ panel: endosperm comes first'
			],
			metrics: { sac: 'fertilised', zygote: '2n', endo: '3n: water and kernel' },
			scene: { entities: { ...endosperm() } }
		},
		{
			short: 'Embryo and seed',
			chapter: 'explore',
			title: 'From zygote to seed',
			body: [
				'The zygote divides to form a ball of cells (globular), then, in dicots, a heart-shaped embryo with two growing cotyledons, and finally the mature embryo. Meanwhile the ovule becomes the <b>seed</b>, and its coats, the integuments, become the <b>seed coat</b>.',
				'Some seeds keep their endosperm as a food store: <b>albuminous</b> seeds, such as wheat, maize, castor and coconut. Others use it up as the embryo grows and store food in the cotyledons: <b>non-albuminous</b> seeds, such as pea, bean and groundnut.'
			],
			changes: [
				'− endosperm',
				'+ zygote → globular → heart-shaped → mature embryo',
				'+ albuminous and non-albuminous seeds'
			],
			metrics: { sac: 'now a seed', zygote: '2n embryo', endo: '3n' },
			scene: { entities: embryo() }
		},
		{
			short: 'Why two?',
			chapter: 'insight',
			title: 'Why use two male gametes?',
			body: [
				'In pine and other gymnosperms, the seed’s food store is the female gametophyte tissue (n), built before fertilisation. If an ovule is never fertilised, that food is wasted.',
				'In flowering plants the endosperm is made only when a male gamete arrives. Biologists suggest this saves food, since none is laid down for ovules that will never become seeds.'
			],
			changes: ['− embryo stages', '+ gymnosperm and flowering-plant food stores compared'],
			metrics: { sac: '-', zygote: '2n', endo: '3n' },
			scene: { entities: why() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Pollen: mother cell (2n) → meiosis → microspores (n) → <b>vegetative (tube) cell</b> + <b>generative cell</b>; two <b>male gametes</b>.</li><li>Embryo sac: one functional megaspore → 3 mitoses → <b>7 cells, 8 nuclei</b>: egg, 2 synergids, 3 antipodals, central cell with 2 polar nuclei.</li><li><b>Syngamy</b>: gamete + egg → <b>zygote (2n)</b>. <b>Triple fusion</b>: gamete + 2 polar nuclei → <b>primary endosperm nucleus (3n)</b>. Together: <b>double fertilisation</b> (Nawaschin, 1898).</li><li>Endosperm is often <b>free-nuclear</b>, then <b>cellular</b>: coconut water and kernel.</li><li><b>Albuminous</b> seeds keep endosperm (maize, castor); <b>non-albuminous</b> seeds use it up (pea, groundnut).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why so many flowers avoid their own pollen, and how some plants make seeds with no sex at all.'
			},
			changes: ['~ the coconut again'],
			metrics: { sac: '-', zygote: '2n', endo: '3n' },
			scene: { entities: coconut(true) }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A plant’s leaf cells have 24 chromosomes (2n = 24). How many chromosomes are in each cell of its endosperm?',
			answer: 36,
			explain:
				'Endosperm is 3n: one set (12) from the male gamete and one from each of the two polar nuclei, 36 in all.'
		},
		{
			kind: 'choice',
			question: 'How many nuclei and cells does the common type of embryo sac have?',
			choices: [
				{ text: '8 nuclei in 8 cells' },
				{ text: '7 nuclei in 7 cells' },
				{ text: '8 nuclei in 7 cells', correct: true },
				{ text: '4 nuclei in 4 cells' }
			],
			explain: 'The central cell holds two polar nuclei, so 8 nuclei sit in 7 cells.'
		},
		{
			kind: 'choice',
			question: 'What does the second male gamete fuse with?',
			choices: [
				{ text: 'The two polar nuclei of the central cell', correct: true },
				{ text: 'A synergid' },
				{ text: 'The egg, after the first gamete' }
			],
			explain:
				'Triple fusion joins the second male gamete with the two polar nuclei to make the 3n primary endosperm nucleus.'
		},
		{
			kind: 'choice',
			question: 'Which part of a tender coconut is free-nuclear endosperm?',
			choices: [
				{ text: 'The fibrous husk' },
				{ text: 'The hard shell' },
				{ text: 'The white kernel' },
				{ text: 'The coconut water', correct: true }
			],
			explain:
				'Coconut water is endosperm with thousands of free nuclei; the kernel round it is the cellular endosperm.'
		}
	]
};

export default lesson;
