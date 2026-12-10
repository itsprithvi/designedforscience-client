import type { Entity, Tone } from '@dfs/engine';
import { card, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 08, `fertilisation-to-birth`.
 * Facts: NCERT Class 12 ch. 2: fertilisation usually in the ampulla; a
 * sperm contacts the zona pellucida, which then blocks entry of other
 * sperm; meiosis II of the secondary oocyte completes; the sex of the baby
 * is decided by the sperm (X or Y); cleavage → blastomeres; 8–16 cells:
 * morula; blastocyst with outer trophoblast and inner cell mass; trophoblast
 * attaches to the endometrium (implantation); placenta: chorionic villi
 * interdigitate with uterine tissue; supplies O₂ and nutrients, removes CO₂
 * and excretory waste; umbilical cord; placenta secretes hCG, hPL,
 * oestrogens, progestogens; inner cell mass → ectoderm, mesoderm, endoderm;
 * after one month the heart is formed; end of 2nd month limbs and digits;
 * end of 12 weeks most major organ systems formed; 5th month first
 * movements and head hair; end of 24 weeks fine hair, eyelids separate,
 * eyelashes; about 9 months gestation; parturition: signals from the fully
 * developed foetus and placenta cause mild contractions (foetal ejection
 * reflex) → oxytocin release → stronger contractions → more oxytocin;
 * lactation; colostrum with antibodies.
 * Campbell / Guyton: morula about day 3–4, blastocyst reaches the uterus
 * about day 4–5, implantation begins about a week after fertilisation;
 * maternal and fetal blood are separated by thin layers and do not mix;
 * the umbilical vein carries oxygen-rich blood to the foetus, the two
 * umbilical arteries carry blood back; monozygotic twins come from one
 * zygote that splits and are nearly always the same sex; dizygotic twins
 * come from two eggs; prolactin drives milk production, oxytocin milk
 * ejection; pregnancy about 40 weeks from the last period, about 38 from
 * fertilisation; alcohol, nicotine, many drugs and some viruses cross the
 * placenta.
 * All drawings are schematic, built from generic shapes: oviduct and
 * uterus, sperm and egg, cleavage stages, blastocyst, twin trees, placenta,
 * germ layers, timeline and feedback loops.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { tone: 'muted', width: 1.2 });
const r1 = (v: number) => Math.round(v * 10) / 10;

function oval(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return out;
}

const EMB: Tone = 'unknown';

/** A sperm pointing left, head at (x, y). */
function sperm(p: string, x: number, y: number): Entities {
	return {
		[`${p}h`]: polygon(oval(x, y, 8, 5, 14), { tone: 'blue', fill: 0.5, width: 1.5 }),
		[`${p}t`]: polygon([x + 8, y, x + 16, y - 4, x + 24, y + 4, x + 32, y - 4, x + 40, y], {
			open: true,
			tone: 'blue',
			width: 1.5
		})
	};
}

/** A ball of n cells (1, 2, 4, 8, 16) centred at (x, y). */
function ball(p: string, n: number, x: number, y: number, R = 16): Entities {
	const out: Entities = { [`${p}z`]: circle(x, y, R + 3, { tone: 'teal' }) };
	if (n === 1) out[`${p}0`] = circle(x, y, R, { tone: EMB, filled: true });
	else if (n === 2) {
		out[`${p}0`] = circle(x - R / 2, y, R / 2, { tone: EMB, filled: true });
		out[`${p}1`] = circle(x + R / 2, y, R / 2, { tone: EMB, filled: true });
	} else {
		const k = n === 4 ? 4 : n === 8 ? 7 : 10;
		const rr = n === 4 ? R / 2.2 : n === 8 ? R / 3 : R / 3.6;
		const ring = n === 4 ? R / 2.1 : R / 1.6;
		for (let i = 0; i < k; i++) {
			const a = (i / k) * Math.PI * 2;
			out[`${p}${i}`] = circle(r1(x + ring * Math.cos(a)), r1(y + ring * Math.sin(a)), r1(rr), {
				tone: EMB,
				filled: true
			});
		}
		if (n >= 8) out[`${p}c`] = circle(x, y, r1(rr), { tone: EMB, filled: true });
	}
	return out;
}

// ── Steps 2–3: oviduct and uterus, side view (schematic) ────────────────────
function tract(o: { labels?: boolean } = {}): Entities {
	const out: Entities = {
		ovary: polygon(oval(100, 300, 45, 28), { tone: 'unknown', fill: 0.25, width: 2 }),
		funnel: polygon([175, 172, 150, 160, 130, 185, 138, 225, 150, 240, 175, 228], {
			tone: 'accent',
			fill: 0.2,
			width: 2
		}),
		fimA: segment(138, 225, 120, 255, { tone: 'accent', width: 2 }),
		fimB: segment(146, 234, 138, 265, { tone: 'accent', width: 2 }),
		tubeTop: polygon([175, 172, 360, 170, 420, 182, 560, 182], {
			open: true,
			tone: 'accent',
			width: 2.5
		}),
		tubeBot: polygon([175, 228, 360, 230, 420, 218, 560, 218], {
			open: true,
			tone: 'accent',
			width: 2.5
		}),
		uterus: polygon([560, 110, 770, 110, 770, 420, 560, 420], {
			tone: 'accent',
			fill: 0.15,
			width: 2.5
		}),
		endo: polygon([560, 140, 745, 140, 745, 395, 560, 395], {
			tone: 'error',
			fill: 0.2,
			width: 1.5
		}),
		cavity: polygon([560, 182, 715, 182, 715, 365, 560, 365, 560, 218], {
			tone: 'muted',
			fill: 0.05,
			width: 1.5
		})
	};
	if (o.labels) {
		out.tOv = T(100, 350, 'ovary', 15, { tone: 'unknown' });
		out.tAm = T(265, 145, 'ampulla', 15, { tone: 'accent' });
		out.tIs = T(490, 160, 'isthmus', 15, { tone: 'accent' });
		out.tUt = T(665, 95, 'uterus (schematic)', 15, { tone: 'accent' });
		out.tEn = T(650, 380, 'endometrium', 14, { tone: 'error' });
	}
	return out;
}

function fertilisation(): Entities {
	const out: Entities = {
		...tract({ labels: true }),
		zona: circle(250, 200, 22, { tone: 'teal' }),
		egg: circle(250, 200, 18, { tone: 'error', filled: true }),
		tEgg: T(250, 270, 'egg (secondary oocyte)', 15, { tone: 'error' }),
		tSp: T(410, 270, 'sperm swim up', 15, { tone: 'blue' }),
		tOne: T(345, 300, 'one sperm enters; the coat then blocks the rest', 15, { bold: false }),
		tChr: T(345, 330, '23 + 23 = 46 chromosomes', 15, { tone: EMB })
	};
	Object.assign(
		out,
		sperm('s0', 273, 197),
		sperm('s1', 330, 188),
		sperm('s2', 360, 210),
		sperm('s3', 430, 200),
		sperm('s4', 470, 192)
	);
	return out;
}

function cleavage(): Entities {
	const out: Entities = {
		...tract({ labels: false }),
		...ball('b0', 1, 230, 200, 15),
		...ball('b1', 2, 300, 200, 15),
		...ball('b2', 4, 370, 200, 15),
		...ball('b3', 8, 440, 200, 15),
		...ball('b4', 16, 510, 200, 15)
	};
	// Blastocyst arriving in the uterus: a ring of cells with an inner mass.
	out.bl = circle(640, 270, 30, { tone: 'teal', filled: true });
	out.icm = polygon(oval(640, 252, 14, 8, 14), { tone: EMB, fill: 0.6, width: 1.5 });
	const names: [number, string, string][] = [
		[230, 'zygote', 'day 1'],
		[300, '2 cells', ''],
		[370, '4', 'day 2'],
		[440, '8', 'day 3'],
		[510, 'morula', 'day 3–4']
	];
	names.forEach(([x, a, b], i) => {
		out[`n${i}`] = T(x, 150, a, 15, { tone: EMB });
		if (b) out[`d${i}`] = T(x, 250, b, 14, { tone: 'muted', bold: false });
	});
	out.blT = T(640, 320, 'blastocyst', 15, { tone: 'teal' });
	out.blD = T(640, 342, 'about day 5', 14, { tone: 'muted', bold: false });
	out.move = arrow(200, 290, 520, 290, 'muted', 2);
	out.moveT = T(360, 310, 'carried along the tube', 14, { tone: 'muted', bold: false });
	return out;
}

// ── Step 4: blastocyst and implantation ─────────────────────────────────────
function implant(): Entities {
	const cx = 330;
	const cy = 210;
	const out: Entities = {
		endo: rect(40, 330, 720, 90, { tone: 'error', fill: 0.2, width: 2 }),
		endoT: T(760, 405, 'uterus lining (endometrium)', 15, { anchor: 'end', tone: 'error' }),
		v1: polygon(oval(560, 375, 30, 12), { tone: 'error', fill: 0.4, width: 1.5 }),
		v2: polygon(oval(150, 380, 30, 12), { tone: 'error', fill: 0.4, width: 1.5 }),
		cav: circle(cx, cy, 104, { tone: 'muted' }),
		icm: polygon(oval(cx, cy + 62, 52, 30), { tone: EMB, fill: 0.5, width: 2 }),
		inv: polygon(
			[cx - 60, 302, cx - 50, 345, cx - 25, 312, cx, 352, cx + 25, 312, cx + 50, 345, cx + 60, 302],
			{
				tone: 'teal',
				fill: 0.4,
				width: 1.5
			}
		),
		tTr: T(560, 120, 'trophoblast: outer cells,', 15, { anchor: 'start', tone: 'teal' }),
		tTr2: T(560, 142, 'help form the placenta', 15, { anchor: 'start', tone: 'teal', bold: false }),
		lTr: lead(555, 125, cx + 108, cy - 30),
		tIcm: T(560, 190, 'inner cell mass:', 15, { anchor: 'start', tone: EMB }),
		tIcm2: T(560, 212, 'becomes the baby', 15, { anchor: 'start', tone: EMB, bold: false }),
		lIcm: lead(555, 200, cx + 50, cy + 55),
		tCa: T(cx, cy - 20, 'fluid-filled cavity', 14, { bold: false, tone: 'muted' }),
		h: arrow(cx + 40, 355, 528, 372, 'given', 2.5),
		hT: T(560, 260, 'hCG into mother’s blood', 15, { anchor: 'start', tone: 'given' }),
		hT2: T(560, 282, '→ urine → pregnancy test', 15, {
			anchor: 'start',
			tone: 'given',
			bold: false
		}),
		when: T(160, 60, 'about a week after fertilisation', 15, { tone: 'muted', bold: false })
	};
	for (let i = 0; i < 22; i++) {
		const a = (i / 22) * Math.PI * 2;
		out[`tr${i}`] = circle(r1(cx + 112 * Math.cos(a)), r1(cy + 112 * Math.sin(a)), 9, {
			tone: 'teal',
			filled: true
		});
	}
	return out;
}

// ── Step 5: two kinds of twins ──────────────────────────────────────────────
function twins(): Entities {
	const out: Entities = {
		hI: T(200, 40, 'identical (monozygotic)', 17, { tone: EMB }),
		hF: T(600, 40, 'fraternal (dizygotic)', 17, { tone: 'accent' }),
		div: segment(400, 30, 400, 420, { tone: 'muted', width: 1.2, dashed: true }),
		e: circle(200, 100, 18, { tone: 'error', filled: true }),
		eT: T(130, 100, '1 egg', 15, { anchor: 'end' }),
		z: circle(200, 190, 20, { tone: EMB, filled: true }),
		zT: T(130, 190, '1 zygote', 15, { anchor: 'end' }),
		a1: arrow(200, 122, 200, 165, 'ink', 2),
		sp: arrow(250, 80, 222, 95, 'blue', 2),
		spl: T(260, 72, '1 sperm', 15, { anchor: 'start', tone: 'blue' }),
		s1: arrow(190, 212, 145, 270, 'ink', 2),
		s2: arrow(210, 212, 255, 270, 'ink', 2),
		splitT: T(200, 250, 'splits', 14, { tone: 'muted', bold: false }),
		b1: circle(140, 295, 20, { tone: EMB, filled: true }),
		b2: circle(260, 295, 20, { tone: EMB, filled: true }),
		rI: T(200, 360, 'same genes', 16, { tone: EMB }),
		rI2: T(200, 385, 'nearly always the same sex', 15, { bold: false }),
		e1: circle(540, 100, 18, { tone: 'error', filled: true }),
		e2: circle(660, 100, 18, { tone: 'error', filled: true }),
		eF: T(600, 130, '2 eggs, 2 sperm', 15),
		z1: circle(540, 200, 20, { tone: 'accent', filled: true }),
		z2: circle(660, 200, 20, { tone: 'result', filled: true }),
		a2: arrow(540, 140, 540, 176, 'ink', 2),
		a3: arrow(660, 140, 660, 176, 'ink', 2),
		f1: circle(540, 295, 20, { tone: 'accent', filled: true }),
		f2: circle(660, 295, 20, { tone: 'result', filled: true }),
		a4: arrow(540, 222, 540, 271, 'ink', 2),
		a5: arrow(660, 222, 660, 271, 'ink', 2),
		rF: T(600, 360, 'as alike as any siblings', 16, { tone: 'accent' }),
		rF2: T(600, 385, 'same or different sex', 15, { bold: false })
	};
	return out;
}

// ── Step 6: the placenta (schematic) ────────────────────────────────────────
function placenta(): Entities {
	const out: Entities = {
		wall: rect(40, 40, 720, 55, { tone: 'accent', fill: 0.25, width: 2 }),
		wallT: T(400, 67, 'uterus wall (mother)', 15, { tone: 'accent' }),
		pool: rect(40, 95, 720, 165, { tone: 'error', fill: 0.12, width: 1 }),
		poolT: T(80, 245, 'mother’s blood', 15, { anchor: 'start', tone: 'error' }),
		plate: rect(40, 260, 720, 22, { tone: 'teal', fill: 0.3, width: 2 }),
		inA: arrow(70, 45, 70, 125, 'error', 3),
		outV: arrow(750, 125, 750, 45, 'blue', 3)
	};
	[160, 300, 500, 640].forEach((x, i) => {
		out[`vil${i}`] = polygon(
			[x - 22, 260, x - 22, 150, x - 12, 132, x + 12, 132, x + 22, 150, x + 22, 260],
			{
				tone: 'teal',
				fill: 0.3,
				width: 2
			}
		);
		out[`cu${i}`] = polygon([x - 8, 258, x - 8, 150, x, 143], {
			open: true,
			tone: 'blue',
			width: 2
		});
		out[`cd${i}`] = polygon([x, 143, x + 8, 150, x + 8, 258], {
			open: true,
			tone: 'error',
			width: 2
		});
	});
	out.o2 = arrow(380, 170, 328, 170, 'error', 2.5);
	out.o2T = T(385, 170, 'O₂, food', 14, { anchor: 'start', tone: 'error' });
	out.co2 = arrow(328, 215, 380, 215, 'blue', 2.5);
	out.co2T = T(385, 215, 'CO₂, wastes', 14, { anchor: 'start', tone: 'blue' });
	out.vT = T(620, 112, 'villus: baby’s capillaries inside', 14, { tone: 'teal' });
	out.cv = segment(400, 282, 400, 395, { tone: 'error', width: 4 });
	out.ca1 = segment(390, 282, 390, 395, { tone: 'blue', width: 3 });
	out.ca2 = segment(410, 282, 410, 395, { tone: 'blue', width: 3 });
	out.cordT = T(425, 305, 'umbilical cord:', 14, { anchor: 'start' });
	out.cordT2 = T(425, 327, '1 vein: oxygen-rich blood in', 14, {
		anchor: 'start',
		tone: 'error',
		bold: false
	});
	out.cordT3 = T(425, 349, '2 arteries: blood back out', 14, {
		anchor: 'start',
		tone: 'blue',
		bold: false
	});
	out.feT = T(400, 420, 'to the foetus', 15);
	out.plateT = T(220, 330, 'blood of mother and baby', 15, { tone: 'teal' });
	out.plateT2 = T(220, 352, 'stay separate', 15, { tone: 'teal' });
	return out;
}

// ── Step 7: three germ layers ───────────────────────────────────────────────
function germ(): Entities {
	return {
		ec: rect(60, 120, 260, 50, { tone: 'teal', fill: 0.35, width: 2 }),
		me: rect(60, 170, 260, 60, { tone: 'accent', fill: 0.35, width: 2 }),
		en: rect(60, 230, 260, 50, { tone: 'given', fill: 0.35, width: 2 }),
		ecT: T(190, 145, 'ectoderm (outer)', 15),
		meT: T(190, 200, 'mesoderm (middle)', 15),
		enT: T(190, 255, 'endoderm (inner)', 15),
		src: T(190, 85, 'from the inner cell mass', 15, { tone: EMB }),
		p: panel(
			380,
			90,
			390,
			[
				'outer skin, brain, spinal cord, nerves',
				'muscle, bone, heart, blood, kidneys',
				'lining of the gut and lungs; liver'
			],
			{
				size: 15,
				lineH: 50
			}
		),
		a1: arrow(325, 145, 375, 122, 'teal', 2),
		a2: arrow(325, 200, 375, 172, 'accent', 2),
		a3: arrow(325, 255, 375, 222, 'given', 2),
		note: T(400, 360, 'every organ is built from these three layers', 16, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 8: month by month ──────────────────────────────────────────────────
function months(): Entities {
	const Xm = (m: number) => 70 + (m / 9) * 660;
	const out: Entities = {
		line: segment(Xm(0), 225, Xm(9), 225, { width: 3 }),
		t1: rect(Xm(0), 214, Xm(3) - Xm(0), 22, { tone: 'teal', fill: 0.2, width: 1 }),
		t2: rect(Xm(3), 214, Xm(6) - Xm(3), 22, { tone: 'accent', fill: 0.2, width: 1 }),
		t3: rect(Xm(6), 214, Xm(9) - Xm(6), 22, { tone: 'given', fill: 0.2, width: 1 }),
		tr: T(400, 425, 'months after fertilisation; three trimesters shaded', 15, {
			tone: 'muted',
			bold: false
		})
	};
	for (let m = 0; m <= 9; m++)
		out[`m${m}`] = T(Xm(m), 255, `${m}`, 14, { tone: 'muted', bold: false });
	const ev: [number, string, string, number, number][] = [
		[1, '1 month', 'heart formed, beating', -1, -25],
		[2, '2 months', 'limbs and fingers', 1, 0],
		[3, '3 months', 'most organ systems formed', -1, 35],
		[5, '5 months', 'first movements felt', 1, 0],
		[6, '6 months', 'eyelids open, lashes', -1, 35],
		[9, 'about 9 months', 'ready to be born', 1, 0]
	];
	ev.forEach(([m, a, b, side, dx], i) => {
		const x = Xm(m);
		const tx = Math.min(700, Math.max(100, x + dx));
		out[`e${i}`] = circle(x, 225, 7, { tone: 'error', filled: true });
		out[`l${i}`] =
			side > 0
				? segment(x, 265, tx, 283, { tone: 'muted', width: 1.2 })
				: segment(x, 212, tx, 162, { tone: 'muted', width: 1.2 });
		out[`a${i}`] = T(tx, 225 + side * (side < 0 ? 100 : 75), a, 15, { tone: 'error' });
		out[`b${i}`] = T(tx, 225 + side * (side < 0 ? 78 : 97), b, 14, { bold: false });
	});
	return out;
}

// ── Steps 9 and 10: two hormone loops ───────────────────────────────────────
function loop(items: [string, Tone][], centre: string, sub: string): Entities {
	const pos: [number, number][] = [
		[400, 60],
		[640, 225],
		[400, 390],
		[160, 225]
	];
	const out: Entities = {
		c: T(400, 215, centre, 18, { tone: 'error' }),
		c2: T(400, 242, sub, 15, { tone: 'muted', bold: false })
	};
	items.forEach(([s, tone], i) => {
		const [x, y] = pos[i]!;
		out[`k${i}`] = card(x, y, s, { w: 270, h: 50, tone, size: 15 });
	});
	out.a0 = arrow(540, 80, 620, 195, 'ink', 2.5);
	out.a1 = arrow(620, 255, 540, 370, 'ink', 2.5);
	out.a2 = arrow(260, 370, 180, 255, 'ink', 2.5);
	out.a3 = arrow(180, 195, 260, 80, 'ink', 2.5);
	return out;
}

function milk(): Entities {
	return {
		suck: card(150, 80, 'baby suckles', { w: 200, h: 46, size: 16 }),
		nerve: arrow(255, 80, 335, 80, 'given', 2.5),
		hyp: card(460, 80, 'hypothalamus', { w: 230, h: 46, tone: 'unknown', size: 16 }),
		a1: arrow(400, 105, 300, 170, 'accent', 2.5),
		a2: arrow(520, 105, 620, 170, 'given', 2.5),
		ant: card(250, 200, 'anterior pituitary', { w: 240, h: 46, tone: 'accent', size: 16 }),
		post: card(620, 200, 'posterior pituitary', { w: 250, h: 46, tone: 'given', size: 16 }),
		pr: arrow(250, 225, 250, 285, 'accent', 2.5),
		prT: T(262, 255, 'prolactin', 15, { anchor: 'start', tone: 'accent' }),
		ox: arrow(620, 225, 620, 285, 'given', 2.5),
		oxT: T(632, 255, 'oxytocin', 15, { anchor: 'start', tone: 'given' }),
		r1: T(250, 310, 'milk is made', 16),
		r1b: T(250, 333, 'in the breast’s glands', 15, { bold: false }),
		r2: T(620, 310, 'milk flows out', 16),
		r2b: T(620, 333, '(“let-down”)', 15, { bold: false }),
		col: T(400, 400, 'first few days: colostrum, rich in antibodies', 16, { tone: 'result' })
	};
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function recap(): Entities {
	const row1: [string, string][] = [
		['fertilisation', 'ampulla'],
		['cleavage', 'morula'],
		['blastocyst', 'day 5'],
		['implantation', 'hCG']
	];
	const row2: [string, string][] = [
		['placenta', 'exchange'],
		['organs', 'heart: 1 month'],
		['birth', 'oxytocin'],
		['milk', 'prolactin']
	];
	const out: Entities = {};
	[row1, row2].forEach((row, r) => {
		row.forEach(([a, b], i) => {
			const x = 115 + i * 190;
			const y = 120 + r * 170;
			out[`c${r}${i}`] = card(x, y, a, { w: 160, h: 48, tone: r === 0 ? EMB : 'error', size: 16 });
			out[`s${r}${i}`] = T(x, y + 45, b, 15, { bold: false });
			if (i < 3) out[`a${r}${i}`] = arrow(x + 82, y, x + 106, y, 'ink', 2);
		});
	});
	out.turn = polygon([685, 180, 685, 225, 115, 225, 115, 265], {
		open: true,
		tone: 'muted',
		width: 2
	});
	out.turnA = arrow(115, 255, 115, 268, 'muted', 2);
	out.len = T(400, 400, 'about 40 weeks from the last period; about 38 from fertilisation', 15, {
		tone: 'muted',
		bold: false
	});
	return out;
}

const lesson: LessonInput = {
	id: 'fertilisation-to-birth',
	title: 'From one cell to a baby: twins, placenta, birth',
	summary:
		'How do identical twins differ from fraternal twins? Follow a fertilised egg down the oviduct, into the uterus wall and through nine months, and see how hormones run implantation, birth and milk.',
	level: 'intermediate',
	minutes: 12,
	version: 1,
	requires: ['menstrual-cycle'],
	metrics: [
		{ key: 'time', label: 'Time since fertilisation' },
		{ key: 'cells', label: 'Stage' }
	],
	goals: [
		{ text: 'Describe fertilisation and how the baby’s sex is decided', step: 2 },
		{ text: 'Trace cleavage, morula, blastocyst and implantation', step: 4 },
		{ text: 'Explain how identical and fraternal twins arise', step: 5 },
		{ text: 'Explain what the placenta exchanges and what it makes', step: 6 },
		{ text: 'Explain birth as positive feedback with oxytocin', step: 9 },
		{ text: 'Name the hormones of milk production and release', step: 10 }
	],
	steps: [
		{
			short: 'Two kinds of twins',
			chapter: 'problem',
			title: 'Why are some twins identical and others not?',
			body: [
				'Some twins are so alike that their own teachers mix them up. Others look no more alike than ordinary brothers and sisters, and may be a boy and a girl.',
				'Both pairs shared one uterus for nine months. So how did they start out so differently?'
			],
			changes: ['+ two pairs of twins as embryos', '+ “?” for where each pair began'],
			metrics: { time: '?', cells: '?' },
			scene: {
				entities: {
					hI: T(200, 60, 'twins who look identical', 17, { tone: EMB }),
					hF: T(600, 60, 'twins who look like siblings', 17, { tone: 'accent' }),
					b1: circle(140, 230, 40, { tone: EMB, filled: true }),
					b2: circle(260, 230, 40, { tone: EMB, filled: true }),
					f1: circle(540, 230, 40, { tone: 'accent', filled: true }),
					f2: circle(660, 230, 40, { tone: 'result', filled: true }),
					q1: T(200, 330, 'started as… ?', 18, { tone: 'unknown' }),
					q2: T(600, 330, 'started as… ?', 18, { tone: 'unknown' }),
					div: segment(400, 40, 400, 410, { tone: 'muted', width: 1.2, dashed: true })
				}
			}
		},
		{
			short: 'Fertilisation',
			chapter: 'explore',
			title: 'The meeting in the ampulla',
			body: [
				'At ovulation the egg (still a secondary oocyte) is swept into the oviduct. Sperm swim up from the vagina through the uterus. They usually meet in the wide <b>ampulla</b>. Of the hundreds of millions released, only a few hundred get this far.',
				'When one sperm gets through the coats and its membrane fuses with the egg’s, the egg’s coat changes and blocks the rest. The egg finishes meiosis II and the two sets of 23 chromosomes combine: a <b>zygote</b> with 46. Whether the sperm carried an X or a Y chromosome decides the baby’s sex.'
			],
			callout: {
				kind: 'warn',
				text: 'The mother does not decide the baby’s sex: every egg carries an X; the sperm carries either X (girl) or Y (boy).'
			},
			changes: [
				'− twins',
				'+ ovary, oviduct and uterus (schematic)',
				'+ the egg in the ampulla with sperm arriving'
			],
			metrics: { time: '0', cells: '1 (zygote)' },
			scene: { entities: fertilisation() }
		},
		{
			short: 'Cleavage',
			chapter: 'explore',
			title: 'Dividing without growing',
			body: [
				'Within about a day the zygote divides into 2 cells, then 4, 8, 16, while it is slowly carried down the oviduct. These divisions are called <b>cleavage</b>: the cells get smaller each time, because the ball does not grow.',
				'A solid ball of about 8–16 cells is a <b>morula</b> (Latin for mulberry). By about day 5 it has become a hollow <b>blastocyst</b> and reached the uterus.'
			],
			changes: [
				'− egg and sperm',
				'+ zygote → 2 → 4 → 8 → morula along the tube',
				'+ a blastocyst in the uterus'
			],
			metrics: { time: 'days 1–5', cells: '1 → 16 → blastocyst' },
			scene: { entities: cleavage() }
		},
		{
			short: 'Implantation',
			chapter: 'explore',
			title: 'Settling into the wall',
			body: [
				'The blastocyst has two parts. An outer layer, the <b>trophoblast</b>, will help form the placenta. A small <b>inner cell mass</b> will become the baby.',
				'About a week after fertilisation the trophoblast, on the side nearest the inner cell mass, attaches to the endometrium and burrows in: <b>implantation</b>. Its cells start making <b>hCG</b>, which keeps the corpus luteum making progesterone, so the lining is not shed. Some hCG passes into the urine: a home pregnancy test detects it.'
			],
			changes: [
				'− tract',
				'+ a blastocyst close up: trophoblast, inner cell mass, cavity',
				'+ implanting into the endometrium; hCG into the blood'
			],
			metrics: { time: 'about 1 week', cells: 'blastocyst' },
			scene: { entities: implant() }
		},
		{
			short: 'The twins answer',
			chapter: 'insight',
			title: 'One zygote split, or two eggs',
			body: [
				'<b>Identical twins</b> (monozygotic: one zygote) start as one fertilised egg that splits into two embryos early on, usually within the first couple of weeks. They share the same genes, and so are nearly always the same sex.',
				'<b>Fraternal twins</b> (dizygotic) start when two eggs are released in one cycle and each is fertilised by a different sperm. They are as alike as any siblings, and can be the same or different sexes.'
			],
			callout: {
				kind: 'tip',
				text: 'A tendency to release two eggs can run in families, so fraternal twins can run in families too. Identical twinning seems to happen largely by chance.'
			},
			changes: [
				'− blastocyst',
				'+ identical: one egg → one zygote → splits',
				'+ fraternal: two eggs, two sperm, two zygotes'
			],
			metrics: { time: 'first 2 weeks', cells: 'one or two zygotes' },
			scene: { entities: twins() }
		},
		{
			short: 'The placenta',
			chapter: 'explore',
			title: 'Close, but never mixing',
			body: [
				'The <b>placenta</b> grows from the trophoblast and the uterus wall. Finger-like <b>chorionic villi</b> carrying the baby’s capillaries dip into pools of the mother’s blood. Oxygen and nutrients pass into the baby’s blood; carbon dioxide and wastes pass back. The <b>umbilical cord</b> links placenta and baby.',
				'The two bloods are separated by a few thin layers of cells and do not mix. The placenta is also a gland: it makes hCG, oestrogen, progesterone and human placental lactogen.'
			],
			callout: {
				kind: 'warn',
				text: 'The barrier is not a perfect filter. Alcohol, nicotine, many medicines and some viruses can cross it, which is why alcohol and smoking are best avoided in pregnancy.'
			},
			changes: [
				'− twins',
				'+ a section through the placenta: mother’s blood, villi, umbilical cord'
			],
			metrics: { time: 'weeks 2–40', cells: 'embryo, then foetus' },
			scene: { entities: placenta() }
		},
		{
			short: 'Germ layers',
			chapter: 'explore',
			title: 'Three layers that build everything',
			body: [
				'In the third week the inner cell mass forms three sheets of cells, the <b>germ layers</b>. The <b>ectoderm</b> (outer) makes the outer layer of the skin and the whole nervous system. The <b>mesoderm</b> (middle) makes muscle, bone, the heart, blood and kidneys. The <b>endoderm</b> (inner) lines the gut and lungs and forms the liver and pancreas.',
				'Every organ you have is built from these three layers.'
			],
			changes: ['− placenta', '+ the three germ layers and what each forms'],
			metrics: { time: 'about 3 weeks', cells: 'embryo' },
			scene: { entities: germ() }
		},
		{
			short: 'Month by month',
			chapter: 'explore',
			title: 'Nine months, three trimesters',
			body: [
				'By about one month the heart has formed and is beating. By the end of the second month the limbs and fingers are forming; by about 12 weeks most organ systems are in place. From about the ninth week the embryo is called a <b>foetus</b> (fetus).',
				'In the fifth month the first movements are usually felt. By 24 weeks the eyelids separate and lashes form. Pregnancy lasts about nine months: about 40 weeks counted from the last period, about 38 from fertilisation.'
			],
			changes: ['− germ layers', '+ a timeline of nine months with milestones'],
			metrics: { time: 'months 1–9', cells: 'foetus' },
			scene: { entities: months() }
		},
		{
			short: 'Birth',
			chapter: 'derive',
			title: 'A loop that runs faster and faster',
			body: [
				'Near term, signals from the fully developed foetus and the placenta start mild contractions of the uterus. The baby’s head presses on the cervix; nerves report this to the hypothalamus, and the posterior pituitary releases <b>oxytocin</b>. Oxytocin makes the uterus contract harder, pressing the head down further, releasing more oxytocin.',
				'This is <b>positive feedback</b>: each turn of the loop strengthens the next, until the baby is born and the pressure stops. The placenta follows soon after.'
			],
			changes: ['− timeline', '+ the oxytocin loop of birth'],
			metrics: { time: 'about 9 months', cells: 'birth' },
			scene: {
				entities: loop(
					[
						['head presses on the cervix', 'error'],
						['nerve signals to the brain', 'given'],
						['oxytocin released', 'unknown'],
						['uterus contracts harder', 'accent']
					],
					'positive feedback',
					'until the baby is born'
				)
			}
		},
		{
			short: 'Milk',
			chapter: 'explore',
			title: 'Two hormones for one feed',
			body: [
				'A baby suckling sends nerve signals to the hypothalamus. The anterior pituitary releases <b>prolactin</b>, which makes the breast glands produce milk. The posterior pituitary releases <b>oxytocin</b>, which squeezes the milk out to the nipple, the “let-down”.',
				'The first milk, <b>colostrum</b>, made in the first few days, is yellowish and rich in antibodies that help protect the newborn.'
			],
			changes: ['− birth loop', '+ suckling → hypothalamus → prolactin and oxytocin'],
			metrics: { time: 'after birth', cells: 'newborn' },
			scene: { entities: milk() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Fertilisation</b> usually happens in the <b>ampulla</b>; the sperm’s X or Y decides the sex.</li><li><b>Cleavage</b> → <b>morula</b> → <b>blastocyst</b> (trophoblast + inner cell mass) → <b>implantation</b> about a week after fertilisation; <b>hCG</b> keeps the corpus luteum going.</li><li><b>Identical</b> twins: one zygote that splits. <b>Fraternal</b>: two eggs, two sperm.</li><li>The <b>placenta</b> exchanges gases, food and wastes without mixing the bloods, and makes hormones.</li><li><b>Ectoderm</b>, <b>mesoderm</b>, <b>endoderm</b> build the organs; the heart forms in about the first month.</li><li>Birth: <b>oxytocin</b> positive feedback. Milk: <b>prolactin</b> makes it, <b>oxytocin</b> releases it; <b>colostrum</b> first.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: contraception, IVF and reproductive health.'
			},
			changes: ['− milk loop', '+ the whole journey from fertilisation to milk'],
			metrics: { time: 'about 38 weeks', cells: 'from one cell' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Twins are a boy and a girl. What kind of twins are they almost certainly?',
			choices: [
				{ text: 'Identical, from one zygote' },
				{ text: 'Fraternal, from two eggs', correct: true },
				{ text: 'You cannot tell without a genetic test' }
			],
			explain:
				'Identical twins share the same genes, so they are nearly always the same sex; boy–girl twins come from two eggs.'
		},
		{
			kind: 'choice',
			question: 'What does a home pregnancy test detect?',
			choices: [
				{ text: 'Progesterone' },
				{ text: 'Oxytocin' },
				{ text: 'hCG made by the embryo’s outer cells', correct: true },
				{ text: 'The embryo’s DNA' }
			],
			explain: 'After implantation the trophoblast makes hCG, some of which passes into the urine.'
		},
		{
			kind: 'choice',
			question: 'Why does a stronger contraction during labour lead to an even stronger one?',
			choices: [
				{ text: 'Positive feedback: more pressure releases more oxytocin', correct: true },
				{ text: 'Negative feedback: oxytocin switches itself off' },
				{ text: 'The baby makes adrenaline that contracts the uterus' }
			],
			explain:
				'Pressure on the cervix triggers oxytocin release, which strengthens contractions and so the pressure: a positive feedback loop.'
		},
		{
			kind: 'choice',
			question: 'Which is true of the placenta?',
			choices: [
				{ text: 'The mother’s blood flows through the baby’s heart' },
				{ text: 'It blocks everything except oxygen' },
				{ text: 'It only stores food' },
				{ text: 'The bloods stay separate, but gases and nutrients cross', correct: true }
			],
			explain:
				'Thin layers separate the two bloods; oxygen, nutrients and wastes cross, and so, unfortunately, can alcohol and some drugs.'
		}
	]
};

export default lesson;
