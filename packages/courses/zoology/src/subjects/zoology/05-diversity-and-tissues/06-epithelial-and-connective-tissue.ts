import type { Entity } from '@dfs/engine';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 05, `epithelial-and-connective-tissue`.
 * Facts: NCERT Class 11 ch. 7 (Structural Organisation in Animals) §7.1:
 * a tissue is a group of similar cells with intercellular substances doing a
 * specific job; four basic tissues (epithelial, connective, muscular,
 * neural). Epithelium: a free surface, cells compactly packed, little
 * intercellular matrix; simple (one layer) and compound (many layers).
 * Squamous: flat cells, walls of blood vessels and air sacs of lungs,
 * diffusion. Cuboidal: ducts of glands, tubular parts of nephrons; secretion
 * and absorption (PCT with microvilli). Columnar: tall, nuclei at the base,
 * lining of stomach and intestine. Ciliated: bronchioles and fallopian
 * tubes, move mucus or particles. Glandular: unicellular (goblet cells) and
 * multicellular (salivary gland); exocrine (through ducts: mucus, saliva,
 * earwax, oil, milk, digestive enzymes) and endocrine (no ducts; hormones
 * into the fluid round the gland). Compound: protection; skin, buccal
 * cavity, pharynx, ducts of salivary glands and pancreatic ducts. Junctions:
 * tight (stop leaks), adhering (cement cells together), gap (connect
 * cytoplasm for rapid transfer of ions and small molecules). Connective:
 * most abundant and widely distributed; except blood, cells secrete fibres
 * of collagen or elastin and a polysaccharide ground substance; loose
 * (areolar under the skin: fibroblasts, macrophages, mast cells; adipose),
 * dense regular (tendons: muscle to bone; ligaments: bone to bone), dense
 * irregular (skin), specialised (cartilage: chondrocytes in cavities,
 * resists compression, nose tip, outer ear, between vertebrae; bone:
 * calcium salts and collagen, osteocytes in lacunae, marrow makes blood
 * cells; blood: plasma, RBC, WBC, platelets). Collagen is the most abundant
 * protein in the body (Campbell; Tortora).
 * Pictures built from generic shapes: every epithelium, gland, junction and
 * connective tissue drawing.
 */

type Entities = Record<string, Entity>;
type Tone = 'ink' | 'muted' | 'given' | 'unknown' | 'result' | 'error' | 'accent' | 'blue' | 'teal';

const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const lead = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'muted') =>
	segment(x1, y1, x2, y2, { width: 1.5, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry = rx, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return out;
}
function wave(x1: number, y1: number, x2: number, y2: number, amp = 5, waves = 3): number[] {
	const out: number[] = [];
	const dx = x2 - x1;
	const dy = y2 - y1;
	const len = Math.hypot(dx, dy) || 1;
	const n = waves * 8;
	for (let i = 0; i <= n; i++) {
		const t = i / n;
		const o = amp * Math.sin(t * waves * Math.PI * 2);
		out.push(r1(x1 + dx * t + (-dy / len) * o), r1(y1 + dy * t + (dx / len) * o));
	}
	return out;
}
const cellBox = (x: number, y: number, w: number, h: number, tone: Tone = 'teal', fill = 0.18) =>
	rect(r1(x), r1(y), r1(w), r1(h), { tone, fill, width: 1.5 });
const nucleus = (x: number, y: number, rx: number, ry = rx) =>
	polygon(ell(r1(x), r1(y), rx, ry, 16), { tone: 'unknown', fill: 0.55, width: 1 });

// ── Step 1: three "tissues" ─────────────────────────────────────────────────
function opening(): Entities {
	const out: Entities = {
		t0: T(140, 90, 'skin', 18),
		t1: T(400, 90, 'gut lining', 18),
		t2: T(660, 90, 'blood', 18),
		q: T(400, 360, 'All three are called tissues. What do they have in common?', 17, {
			tone: 'unknown'
		})
	};
	for (let r = 0; r < 4; r++) {
		const n = 6 - r;
		const h = 30 - r * 5;
		const y = 270 - (r + 1) * 30;
		for (let i = 0; i < n; i++)
			out[`s${r}${i}`] = cellBox(60 + (i * 160) / n, y + (30 - h), 160 / n, h);
	}
	for (let i = 0; i < 6; i++) {
		out[`g${i}`] = cellBox(330 + i * 23, 150, 23, 120);
		out[`gn${i}`] = nucleus(341.5 + i * 23, 245, 6, 10);
	}
	out.plasma = polygon(ell(660, 210, 95, 70), { tone: 'error', fill: 0.06, width: 1.5 });
	[
		[620, 180],
		[680, 175],
		[640, 230],
		[700, 225],
		[600, 230],
		[665, 260]
	].forEach(([x, y], i) => {
		out[`rbc${i}`] = circle(x!, y!, 14, { tone: 'error', filled: true });
	});
	out.wbc = circle(715, 185, 18, { tone: 'unknown', filled: true });
	return out;
}

// ── Step 2: four basic tissues ──────────────────────────────────────────────
function fourTissues(): Entities {
	const items: [string, string, Tone, string][] = [
		['epithelial', 'covers and lines', 'teal', 'this lesson'],
		['connective', 'links and supports', 'given', 'this lesson'],
		['muscular', 'moves', 'error', 'next lesson'],
		['neural', 'carries signals', 'unknown', 'next lesson']
	];
	const out: Entities = {
		def: T(400, 70, 'A tissue: similar cells, and what lies between them, doing one job', 17)
	};
	items.forEach(([n, j, tone, when], i) => {
		const x = 110 + i * 193;
		const dim = i >= 2 ? 0.45 : 1;
		out[`b${i}`] = rect(x - 85, 130, 170, 170, { tone, fill: 0.12, width: 2, alpha: dim });
		out[`n${i}`] = T(x, 180, n, 19, { tone, alpha: dim });
		out[`j${i}`] = T(x, 225, j, 15, { bold: false, alpha: dim });
		out[`w${i}`] = T(x, 330, when, 15, { tone: 'muted' });
	});
	out.rule = T(400, 400, 'Tissues build organs; organs build systems', 16, { tone: 'accent' });
	return out;
}

// ── Steps 3–4: simple epithelia ─────────────────────────────────────────────
const EPI: Record<string, { name: string; where: string; job: string }> = {
	squamous: {
		name: 'simple squamous: flat tiles',
		where: 'air sacs of the lungs, walls of blood vessels',
		job: 'thin, so gases pass through fast'
	},
	cuboidal: {
		name: 'cuboidal: little cubes',
		where: 'ducts of glands, kidney tubules',
		job: 'secretes and absorbs'
	},
	columnar: {
		name: 'columnar: tall columns, nuclei at the base',
		where: 'lining of the stomach and intestine',
		job: 'secretes and absorbs'
	},
	ciliated: {
		name: 'ciliated: columns with beating hairs (cilia)',
		where: 'airways (bronchioles), oviducts',
		job: 'sweeps mucus or eggs along'
	}
};

function epi(kind: string) {
	const out: Entities = {
		bm: segment(110, 302, 690, 302, { width: 4, tone: 'muted' }),
		bmL: T(400, 320, 'basement membrane', 14, { tone: 'muted', bold: false }),
		top: T(400, 120, 'free surface: faces a space or the outside', 15, { tone: 'muted' })
	};
	const set = {
		squamous: { n: 6, h: 18 },
		cuboidal: { n: 11, h: 52 },
		columnar: { n: 14, h: 110 },
		ciliated: { n: 14, h: 110 }
	}[kind as 'squamous'] ?? { n: 6, h: 18 };
	const w = 580 / set.n;
	for (let i = 0; i < set.n; i++) {
		const x = 110 + i * w;
		const cx = x + w / 2;
		out[`c${i}`] = cellBox(x, 300 - set.h, w, set.h);
		if (kind === 'squamous') out[`k${i}`] = nucleus(cx, 291, 14, 5);
		else if (kind === 'cuboidal') out[`k${i}`] = nucleus(cx, 274, 9);
		else out[`k${i}`] = nucleus(cx, 275, 7, 12);
		if (kind === 'ciliated')
			for (let j = 0; j < 3; j++) {
				const hx = x + w * (0.25 + j * 0.25);
				out[`h${i}${j}`] = segment(r1(hx), 189, r1(hx + 3), 166, { width: 1.5, tone: 'teal' });
			}
	}
	if (kind === 'squamous') {
		out.o1 = arrow(300, 230, 300, 330, 'error', 2.5);
		out.o2 = arrow(500, 230, 500, 330, 'error', 2.5);
		out.oL = T(400, 225, 'oxygen crosses one thin cell', 15, { tone: 'error' });
	}
	const info = EPI[kind] ?? EPI.squamous!;
	out.name = T(400, 350, info.name, 17, { tone: 'teal' });
	out.where = T(400, 378, info.where, 15, { bold: false });
	out.job = T(400, 404, info.job, 15, { bold: false, tone: 'muted' });
	return { scene: { entities: out }, metrics: { tissue: 'epithelium', where: info.where } };
}

// ── Step 5: compound epithelium ─────────────────────────────────────────────
function compound(): Entities {
	const out: Entities = {
		bm: segment(110, 302, 690, 302, { width: 4, tone: 'muted' }),
		rub: arrow(160, 160, 380, 160, 'accent', 3),
		rubL: T(270, 140, 'rubbing, chewing, scraping', 15, { tone: 'accent' }),
		off: T(580, 140, 'top cells flake off', 15, { tone: 'muted' }),
		new: T(400, 330, 'new cells made at the bottom push upward', 15, { tone: 'teal' }),
		name: T(400, 365, 'compound (stratified): many layers', 17, { tone: 'teal' }),
		where: T(400, 393, 'skin surface, mouth, throat, ducts of salivary glands and pancreas', 15, {
			bold: false
		})
	};
	const layers = [
		{ n: 12, h: 40 },
		{ n: 10, h: 32 },
		{ n: 8, h: 22 },
		{ n: 6, h: 12 }
	];
	let y = 300;
	layers.forEach((L, r) => {
		y -= L.h;
		const w = 580 / L.n;
		for (let i = 0; i < L.n; i++) {
			out[`c${r}_${i}`] = cellBox(110 + i * w, y, w, L.h);
			out[`k${r}_${i}`] = nucleus(
				110 + i * w + w / 2,
				y + L.h / 2,
				Math.min(9, w / 5),
				Math.max(3, L.h / 4)
			);
		}
	});
	out.flake = polygon([600, 180, 650, 172, 648, 178, 602, 186], {
		tone: 'teal',
		fill: 0.2,
		width: 1.5
	});
	return out;
}

// ── Step 6: glands ──────────────────────────────────────────────────────────
function glands(): Entities {
	const out: Entities = {
		gT: T(160, 70, 'one cell', 17),
		gName: T(160, 330, 'goblet cell', 16, { tone: 'accent' }),
		gJob: T(160, 354, 'makes mucus', 15, { bold: false }),
		eT: T(430, 70, 'exocrine gland', 17),
		surf1: segment(330, 160, 418, 160, { width: 3, tone: 'teal' }),
		surf2: segment(442, 160, 530, 160, { width: 3, tone: 'teal' }),
		duct1: segment(418, 160, 418, 255, { width: 3, tone: 'teal' }),
		duct2: segment(442, 160, 442, 255, { width: 3, tone: 'teal' }),
		up: arrow(430, 250, 430, 110, 'given', 2.5),
		eName: T(430, 354, 'secretes through a duct', 15, { bold: false }),
		eEx: T(430, 378, 'saliva, sweat, milk, enzymes', 15, { bold: false, tone: 'muted' }),
		nT: T(660, 70, 'endocrine gland', 17),
		cap: rect(708, 130, 18, 220, { tone: 'error', fill: 0.3, width: 1.5 }),
		capL: T(717, 115, 'blood', 15, { tone: 'error' }),
		h1: arrow(675, 220, 704, 220, 'unknown', 2),
		h2: arrow(675, 260, 704, 260, 'unknown', 2),
		nName: T(658, 354, 'no duct: hormones', 15, { bold: false }),
		nName2: T(658, 378, 'go straight into blood', 15, { bold: false })
	};
	for (let i = 0; i < 5; i++) {
		const x = 70 + i * 36;
		const goblet = i === 2;
		out[`col${i}`] = cellBox(x, 180, 36, 120, goblet ? 'accent' : 'teal', goblet ? 0.25 : 0.18);
		out[`cn${i}`] = nucleus(x + 18, 280, 6, 10);
	}
	[
		[160, 200],
		[150, 220],
		[168, 232],
		[158, 250]
	].forEach(([x, y], i) => {
		out[`mu${i}`] = circle(x!, y!, 6, { tone: 'accent', filled: true });
	});
	out.drop = circle(160, 160, 7, { tone: 'accent', filled: true });
	for (let i = 0; i < 8; i++) {
		const a = (i / 8) * Math.PI * 2;
		out[`ex${i}`] = circle(r1(430 + 34 * Math.cos(a)), r1(290 + 30 * Math.sin(a)), 12, {
			tone: 'teal',
			filled: true
		});
		out[`en${i}`] = circle(r1(640 + 30 * Math.cos(a)), r1(240 + 30 * Math.sin(a)), 11, {
			tone: 'unknown',
			filled: true
		});
	}
	return out;
}

// ── Step 7: junctions ───────────────────────────────────────────────────────
function junctions(): Entities {
	const out: Entities = {
		top: T(360, 80, 'free surface', 15, { tone: 'muted' }),
		tL: T(575, 120, 'tight junction', 16, { anchor: 'start', tone: 'teal' }),
		tL2: T(575, 142, 'seals the gap: no leaks', 15, { anchor: 'start', bold: false }),
		aL: T(575, 195, 'adhering junction', 16, { anchor: 'start', tone: 'accent' }),
		aL2: T(575, 217, 'rivets cells together', 15, { anchor: 'start', bold: false }),
		gL: T(575, 268, 'gap junction', 16, { anchor: 'start', tone: 'blue' }),
		gL2: T(575, 290, 'lets ions pass across', 15, { anchor: 'start', bold: false }),
		tA: lead(570, 128, 428, 128, 'teal'),
		aA: lead(570, 200, 432, 190, 'accent'),
		gA: lead(570, 275, 428, 268, 'blue'),
		cap: T(360, 390, 'Where neighbouring epithelial cells meet (simplified)', 15, { bold: false })
	};
	[180, 300, 420].forEach((x, i) => {
		out[`c${i}`] = cellBox(x, 100, 120, 250);
		out[`k${i}`] = nucleus(x + 60, 290, 16, 20);
	});
	[300, 420].forEach((x, j) => {
		for (let k = 0; k < 4; k++)
			out[`t${j}${k}`] = segment(x - 8, 112 + k * 6, x + 8, 112 + k * 6, {
				width: 2,
				tone: 'teal'
			});
		out[`a${j}`] = rect(x - 10, 185, 20, 10, { tone: 'accent', fill: 0.7, width: 1 });
		out[`af${j}a`] = segment(x - 10, 190, x - 40, 196, { width: 1.5, tone: 'accent' });
		out[`af${j}b`] = segment(x + 10, 190, x + 40, 196, { width: 1.5, tone: 'accent' });
		for (let k = 0; k < 3; k++)
			out[`g${j}${k}`] = rect(x - 8, 256 + k * 10, 16, 4, { tone: 'blue', fill: 0.7, width: 1 });
	});
	return out;
}

// ── Step 8: loose connective tissue ─────────────────────────────────────────
function loose(): Entities {
	const out: Entities = {
		mat: rect(50, 90, 360, 250, { tone: 'given', fill: 0.06, width: 1.5 }),
		t1: T(230, 65, 'areolar tissue, under the skin', 16),
		fb: polygon([110, 270, 150, 258, 190, 270, 150, 282], { tone: 'teal', fill: 0.3, width: 1.5 }),
		fbn: nucleus(150, 270, 9, 5),
		mp: polygon([300, 150, 330, 140, 350, 160, 340, 190, 310, 195, 290, 175], {
			tone: 'unknown',
			fill: 0.2,
			width: 1.5
		}),
		mpn: nucleus(320, 170, 8),
		mc: circle(290, 285, 20, { tone: 'error', filled: true }),
		col: T(230, 360, 'thick wavy fibres: collagen; thin ones: elastin', 14, { tone: 'accent' }),
		fbL: T(150, 304, 'fibroblast: makes fibres', 14, { tone: 'teal' }),
		mpL: T(330, 120, 'macrophage: eats debris', 14, { tone: 'unknown' }),
		mcL: T(330, 322, 'mast cell', 14, { tone: 'error', anchor: 'start' }),
		t2: T(600, 65, 'adipose tissue: fat stores', 16),
		adL: T(600, 375, 'each cell one big fat droplet,', 14, { bold: false }),
		adL2: T(600, 395, 'nucleus pushed to the edge', 14, { bold: false })
	};
	[
		[70, 120, 380, 160],
		[80, 230, 390, 210],
		[60, 310, 270, 320],
		[120, 100, 200, 330],
		[240, 110, 380, 300]
	].forEach(([a, b, c, d], i) => {
		out[`cf${i}`] = polygon(wave(a!, b!, c!, d!, 5, 3), { open: true, width: 4, tone: 'accent' });
	});
	[
		[70, 190, 390, 260],
		[180, 95, 260, 335],
		[60, 150, 220, 100]
	].forEach(([a, b, c, d], i) => {
		out[`ef${i}`] = segment(a!, b!, c!, d!, { width: 1.5, tone: 'ink' });
	});
	for (let i = 0; i < 4; i++)
		out[`mg${i}`] = circle(282 + (i % 2) * 14, 278 + Math.floor(i / 2) * 14, 3, {
			tone: 'error',
			filled: true
		});
	[
		[530, 150],
		[610, 140],
		[690, 160],
		[510, 235],
		[590, 225],
		[670, 245],
		[550, 310],
		[640, 315]
	].forEach(([x, y], i) => {
		out[`ad${i}`] = circle(x!, y!, 38, { tone: 'given', filled: true });
		out[`an${i}`] = nucleus(x! + 30, y! + 18, 6, 4);
	});
	return out;
}

// ── Step 9: dense connective tissue ─────────────────────────────────────────
function dense(): Entities {
	const out: Entities = {
		t1: T(215, 70, 'dense regular', 17),
		t1b: T(215, 330, 'fibres all one way: pulls in one direction', 14, { bold: false }),
		t1c: T(215, 355, 'tendons (muscle to bone),', 15, { tone: 'accent' }),
		t1d: T(215, 378, 'ligaments (bone to bone)', 15, { tone: 'accent' }),
		t2: T(590, 70, 'dense irregular', 17),
		t2b: T(590, 330, 'fibres every way: resists pulls from all sides', 14, { bold: false }),
		t2c: T(590, 355, 'the deep layer of the skin', 15, { tone: 'accent' })
	};
	for (let i = 0; i < 8; i++) {
		const y = 110 + i * 25;
		out[`r${i}`] = polygon(wave(60, y, 370, y, 3, 8), { open: true, width: 4, tone: 'accent' });
		if (i < 7)
			for (let j = 0; j < 3; j++)
				out[`rn${i}${j}`] = nucleus(110 + j * 100 + (i % 2) * 40, y + 12.5, 9, 3);
	}
	[
		[440, 120, 740, 200],
		[450, 280, 730, 110],
		[460, 180, 720, 300],
		[520, 100, 600, 300],
		[650, 100, 700, 300],
		[440, 240, 640, 120],
		[480, 300, 740, 250]
	].forEach(([a, b, c, d], i) => {
		out[`d${i}`] = polygon(wave(a!, b!, c!, d!, 3, 6), { open: true, width: 4, tone: 'accent' });
	});
	[
		[500, 160],
		[620, 200],
		[700, 160],
		[560, 260]
	].forEach(([x, y], i) => {
		out[`dn${i}`] = nucleus(x!, y!, 9, 4);
	});
	return out;
}

// ── Step 10: cartilage, bone, blood ─────────────────────────────────────────
function special(): Entities {
	const out: Entities = {
		cm: polygon(ell(140, 200, 115, 100), { tone: 'teal', fill: 0.1, width: 2 }),
		bm: polygon(ell(400, 200, 110, 100), { tone: 'muted', fill: 0.15, width: 2 }),
		canal: circle(400, 200, 14, { tone: 'error', filled: true }),
		pl: polygon(ell(660, 200, 110, 100), { tone: 'error', fill: 0.05, width: 2 }),
		cT: T(140, 330, 'cartilage', 17, { tone: 'teal' }),
		cW: T(140, 356, 'tip of nose, outer ear,', 15, { bold: false }),
		cW2: T(140, 378, 'between vertebrae', 15, { bold: false }),
		bT: T(400, 330, 'bone', 17),
		bW: T(400, 356, 'hard: calcium salts', 15, { bold: false }),
		bW2: T(400, 378, 'plus collagen', 15, { bold: false }),
		lT: T(660, 330, 'blood', 17, { tone: 'error' }),
		lW: T(660, 356, 'cells in liquid plasma;', 15, { bold: false }),
		lW2: T(660, 378, 'no fibres in the matrix', 15, { bold: false })
	};
	[
		[100, 160],
		[118, 160],
		[170, 150],
		[90, 230],
		[150, 240],
		[168, 240],
		[200, 205]
	].forEach(([x, y], i) => {
		out[`lac${i}`] = polygon(ell(x!, y!, 11, 9, 14), { tone: 'teal', fill: 0, width: 1.5 });
		out[`cho${i}`] = circle(x!, y!, 5, { tone: 'teal', filled: true });
	});
	[40, 62, 84].forEach((r, i) => {
		out[`ring${i}`] = circle(400, 200, r, { tone: 'muted' });
	});
	[51, 73].forEach((r, k) => {
		for (let i = 0; i < 8; i++) {
			const a = (i / 8) * Math.PI * 2 + k * 0.4;
			out[`ost${k}${i}`] = polygon(
				ell(r1(400 + r * Math.cos(a)), r1(200 + r * Math.sin(a)), 6, 3, 10),
				{
					tone: 'ink',
					fill: 0.6,
					width: 1
				}
			);
		}
	});
	[
		[610, 160],
		[660, 140],
		[715, 175],
		[620, 230],
		[690, 240],
		[650, 270]
	].forEach(([x, y], i) => {
		out[`rbc${i}`] = circle(x!, y!, 15, { tone: 'error', filled: true });
		out[`rbi${i}`] = circle(x!, y!, 6, { tone: 'error' });
	});
	out.wbc = circle(665, 200, 20, { tone: 'unknown', filled: true });
	out.wbn = polygon([655, 195, 662, 188, 670, 194, 676, 205, 668, 210, 660, 206], {
		tone: 'unknown',
		fill: 0.6,
		width: 1
	});
	[
		[595, 270],
		[730, 215],
		[700, 285]
	].forEach(([x, y], i) => {
		out[`plt${i}`] = circle(x!, y!, 4, { tone: 'given', filled: true });
	});
	return out;
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function recapTable(): Entities {
	return {
		t: table(
			30,
			40,
			[
				['Tissue', 'What it looks like', 'Found in'],
				['simple squamous', 'one layer of flat cells', 'air sacs, vessel walls'],
				['cuboidal', 'one layer of cubes', 'gland ducts, kidney tubules'],
				['columnar, ciliated', 'tall cells; some ciliated', 'gut lining; airways, oviducts'],
				['compound', 'many layers', 'skin, mouth lining'],
				['loose, adipose', 'loose fibres; fat cells', 'under the skin'],
				['dense', 'packed collagen fibres', 'tendons, ligaments, skin'],
				['cartilage, bone, blood', 'firm, hard, fluid matrix', 'nose tip; skeleton; vessels']
			],
			{ colW: [210, 240, 290], rowH: 42, header: true, size: 15 }
		),
		line: T(
			400,
			405,
			'Epithelia: packed cells, little between. Connective: few cells, much matrix.',
			15,
			{
				tone: 'accent'
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'epithelial-and-connective-tissue',
	title: 'Tissues I: linings and connectors',
	summary:
		'Your skin, the lining of your gut and your blood are all tissues. Epithelia are tightly packed sheets that cover and line; connective tissues are cells spread through a matrix of fibres, from fat and tendon to cartilage, bone and blood.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['basis-of-classification'],
	metrics: [
		{ key: 'tissue', label: 'Tissue' },
		{ key: 'where', label: 'Found in' }
	],
	goals: [
		{ text: 'Define a tissue and name the four basic types', step: 2 },
		{ text: 'Match squamous, cuboidal, columnar and ciliated epithelium to their jobs', step: 4 },
		{ text: 'Tell exocrine from endocrine glands', step: 6 },
		{ text: 'Name the three cell junctions and what each does', step: 7 },
		{ text: 'Describe loose, dense and specialised connective tissues', step: 10 }
	],
	steps: [
		{
			short: 'Three tissues',
			chapter: 'problem',
			title: 'Skin, gut lining and blood: all “tissues”?',
			body: [
				'A doctor takes a skin sample, a gut biopsy or a blood test, and sends each to the same department: <b>histology</b>, the study of tissues.',
				'Skin is tough and dry, the gut lining soft and wet, and blood flows. What could make all three the same kind of thing?'
			],
			changes: ['+ skin, gut lining and blood under the microscope'],
			metrics: { tissue: '?', where: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Four tissues',
			chapter: 'explore',
			title: 'A tissue is a team of similar cells',
			body: [
				'A <b>tissue</b> is a group of similar cells, together with the material between them, doing one job. Each organ is built from several tissues.',
				'Animals have only four basic kinds: <b>epithelial</b> (covers and lines), <b>connective</b> (links and supports), <b>muscular</b> (moves) and <b>neural</b> (signals). Skin surface and gut lining are epithelia; blood is a connective tissue.'
			],
			changes: ['− the three samples', '+ the four basic tissues'],
			metrics: { tissue: '4 kinds', where: 'every organ' },
			scene: { entities: fourTissues() }
		},
		{
			short: 'Flat tiles',
			chapter: 'explore',
			title: 'Epithelium: cells packed edge to edge',
			body: [
				'An <b>epithelium</b> is a sheet of cells packed edge to edge with almost nothing between them. One side, the <b>free surface</b>, faces the outside or a space inside the body; the other rests on a thin <b>basement membrane</b>.',
				'The thinnest kind, <b>simple squamous</b>, is one layer of flat cells like floor tiles. It lines the air sacs of the lungs and the blood vessels, where gases and fluids must cross quickly.'
			],
			changes: [
				'− four tissues',
				'+ simple squamous epithelium in side view',
				'+ oxygen crossing it'
			],
			metrics: epi('squamous').metrics,
			scene: epi('squamous').scene
		},
		{
			short: 'Shape fits job',
			chapter: 'derive',
			title: 'The shape of the cells matches the job',
			body: [
				'One-layered (<b>simple</b>) epithelia come in more shapes. Switch between them. <b>Cuboidal</b> cells line gland ducts and kidney tubules, where they secrete and absorb; in the first part of the kidney tubule (the <b>PCT</b>) their free surface bears tiny finger-like <b>microvilli</b>.',
				'<b>Columnar</b> cells are tall, with nuclei near the base; they line the stomach and intestine. Columnar or cuboidal cells with beating <b>cilia</b> form <b>ciliated epithelium</b>, which sweeps mucus up the airways and moves eggs along the oviducts (fallopian tubes).'
			],
			changes: ['~ switch: squamous, cuboidal, columnar or ciliated'],
			metrics: epi('cuboidal').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Epithelium',
				value: 'cuboidal',
				options: [
					{ value: 'squamous', label: 'Squamous' },
					{ value: 'cuboidal', label: 'Cuboidal' },
					{ value: 'columnar', label: 'Columnar' },
					{ value: 'ciliated', label: 'Ciliated' }
				]
			},
			scene: epi('cuboidal').scene,
			live: (v) => epi(String(v.kind))
		},
		{
			short: 'Many layers',
			chapter: 'explore',
			title: 'Where there is wear, there are layers',
			body: [
				'<b>Compound</b> (stratified) epithelium has many layers. New cells are made at the bottom and pushed upward; the flattened top cells wear off and are replaced.',
				'Its job is <b>protection</b> against rubbing and chemicals; it does little secreting or absorbing. It forms the surface of your skin and lines your mouth and throat, and the ducts of the salivary glands and pancreas.'
			],
			callout: {
				kind: 'tip',
				text: 'Much household dust includes flakes of the top layer of human skin, shed every day.'
			},
			changes: ['− simple epithelium', '+ a many-layered epithelium'],
			metrics: { tissue: 'compound epithelium', where: 'skin, mouth, throat' },
			scene: { entities: compound() }
		},
		{
			short: 'Glands',
			chapter: 'explore',
			title: 'Glands are epithelium that makes things',
			body: [
				'Some epithelial cells specialise in making and releasing substances: <b>glandular epithelium</b>. A single <b>goblet cell</b> in the gut lining makes mucus. A salivary gland is a cluster of many such cells.',
				'<b>Exocrine</b> glands release their product through a <b>duct</b>: saliva, sweat, oil, earwax, milk, digestive enzymes. <b>Endocrine</b> glands have no duct; they release <b>hormones</b> into the fluid around them, which carries them into the blood.'
			],
			changes: [
				'− layers',
				'+ a goblet cell',
				'+ an exocrine gland with a duct',
				'+ an endocrine gland by a blood vessel'
			],
			metrics: { tissue: 'glandular epithelium', where: 'gut, mouth, skin, hormone glands' },
			scene: { entities: glands() }
		},
		{
			short: 'Junctions',
			chapter: 'explore',
			title: 'Three ways neighbouring cells hold on',
			body: [
				'Cells in a sheet are joined by <b>cell junctions</b>. <b>Tight junctions</b> seal the gaps between cells near the free surface, so substances cannot leak between them. <b>Adhering junctions</b> act like rivets, cementing cells together.',
				'<b>Gap junctions</b> are tiny tunnels that connect the cytoplasm of neighbouring cells, so ions, small molecules and signals pass straight from one cell to the next.'
			],
			changes: ['− glands', '+ three neighbouring cells', '+ tight, adhering and gap junctions'],
			metrics: { tissue: 'cell junctions', where: 'between epithelial cells' },
			scene: { entities: junctions() }
		},
		{
			short: 'Connective tissue',
			chapter: 'insight',
			title: 'Connective tissue: few cells, lots between them',
			body: [
				'<b>Connective tissue</b> is the opposite of epithelium: scattered cells in a large amount of material they make, the <b>matrix</b>. Except in blood, the cells secrete protein fibres, tough <b>collagen</b> and stretchy <b>elastin</b>, in a jelly-like ground substance.',
				'Loose <b>areolar</b> tissue under the skin holds fibre-making <b>fibroblasts</b>, debris-eating <b>macrophages</b> and <b>mast cells</b>. <b>Adipose tissue</b>, also loose, is packed with fat-storing cells.'
			],
			callout: {
				kind: 'insight',
				text: 'Collagen is the most abundant protein in your body. It holds skin, tendons, bones and blood vessels together.'
			},
			changes: ['− junctions', '+ areolar tissue with fibres and cells', '+ adipose tissue'],
			metrics: { tissue: 'loose connective', where: 'under the skin' },
			scene: { entities: loose() }
		},
		{
			short: 'Dense',
			chapter: 'explore',
			title: 'Dense tissue: packed fibres for strength',
			body: [
				'In <b>dense connective tissue</b>, fibres are packed tightly. In <b>dense regular</b> tissue they run side by side in one direction: <b>tendons</b> join muscle to bone and <b>ligaments</b> join bone to bone.',
				'In <b>dense irregular</b> tissue the fibres run every way, resisting pulls from any direction. It forms the deep layer of your skin.'
			],
			callout: {
				kind: 'tip',
				text: 'A sprained ankle is torn or stretched ligament. Tendons and ligaments have a poor blood supply, which is one reason they heal slowly.'
			},
			changes: ['− loose tissue', '+ dense regular and dense irregular, side by side'],
			metrics: { tissue: 'dense connective', where: 'tendons, ligaments, skin' },
			scene: { entities: dense() }
		},
		{
			short: 'Cartilage to blood',
			chapter: 'explore',
			title: 'Cartilage, bone and blood: special connectors',
			body: [
				'<b>Cartilage</b> has a firm, bendy matrix that resists squashing; its cells (<b>chondrocytes</b>) sit in small cavities. Feel it in the tip of your nose and your outer ear. <b>Bone</b> is hard with calcium salts and collagen; its cells (<b>osteocytes</b>) sit in spaces called <b>lacunae</b>. Marrow inside some bones makes blood cells.',
				'<b>Blood</b> is a <b>fluid connective tissue</b>: red cells, white cells and platelets in liquid <b>plasma</b>, carrying substances round the body. That answers the opening: blood is cells plus matrix, like any connective tissue.'
			],
			changes: ['− dense tissue', '+ cartilage, bone and blood side by side'],
			metrics: { tissue: 'specialised connective', where: 'skeleton and vessels' },
			scene: { entities: special() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>tissue</b> is similar cells plus what lies between them, doing one job; there are four basic kinds.</li><li><b>Epithelia</b> cover and line: squamous, cuboidal, columnar and ciliated (one layer), compound (many layers), glands (exocrine with ducts, endocrine without).</li><li>Junctions: <b>tight</b> (seal), <b>adhering</b> (rivet), <b>gap</b> (tunnel).</li><li><b>Connective</b> tissues: cells in a matrix of collagen and elastin: loose, adipose, dense, cartilage, bone and blood.</li></ul>',
				'Exam words: squamous, cuboidal, columnar, ciliated, compound epithelium, goblet cell, exocrine, endocrine, areolar, adipose, fibroblast, tendon, ligament, chondrocyte, osteocyte, lacunae. A biopsy report is written in exactly these words.'
			],
			callout: {
				kind: 'next',
				text: 'Next: you can move your finger at will but cannot will your heart to stop. Why?'
			},
			changes: ['− cartilage, bone, blood', '+ a revision table of all the tissues'],
			metrics: { tissue: 'epithelial, connective', where: 'everywhere' },
			scene: { entities: recapTable() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which epithelium lines the air sacs of your lungs?',
			choices: [
				{ text: 'Compound epithelium' },
				{ text: 'Ciliated columnar epithelium' },
				{ text: 'Simple squamous epithelium', correct: true },
				{ text: 'Cuboidal epithelium' }
			],
			explain: 'Gases must cross quickly, and a single layer of flat cells gives the shortest path.'
		},
		{
			kind: 'choice',
			question: 'Why is blood classed as a connective tissue?',
			choices: [
				{ text: 'It is made only of fibres' },
				{ text: 'Its cells are spread through a liquid matrix, plasma', correct: true },
				{ text: 'It lines the blood vessels' }
			],
			explain:
				'Like other connective tissues, blood is cells set in a matrix; its matrix is fluid and it links every part of the body.'
		},
		{
			kind: 'choice',
			question:
				'A footballer twists an ankle and stretches the tissue joining two bones. What is it?',
			choices: [
				{ text: 'A tendon, dense regular connective tissue' },
				{ text: 'A ligament, dense regular connective tissue', correct: true },
				{ text: 'Cartilage' },
				{ text: 'Adipose tissue' }
			],
			explain: 'Ligaments join bone to bone; tendons join muscle to bone.'
		},
		{
			kind: 'choice',
			question:
				'Which junction lets ions pass directly from the cytoplasm of one cell into the next?',
			choices: [
				{ text: 'Tight junction' },
				{ text: 'Adhering junction' },
				{ text: 'Gap junction', correct: true }
			],
			explain:
				'Gap junctions are channels linking neighbouring cytoplasms; tight junctions seal and adhering junctions anchor.'
		}
	]
};

export default lesson;
