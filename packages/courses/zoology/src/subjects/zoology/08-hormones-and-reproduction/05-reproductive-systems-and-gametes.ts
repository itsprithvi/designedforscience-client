import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 08, `reproductive-systems-and-gametes`.
 * Facts: NCERT Class 12 ch. 2 (Human Reproduction; ch. 3 in older editions):
 * testes in the scrotum, which keeps them about 2–2.5 °C below internal
 * body temperature, necessary for spermatogenesis; each testis about
 * 4–5 cm long; about 250 lobules, each with 1–3 coiled seminiferous tubules
 * lined by spermatogonia and Sertoli cells (nutrition); Leydig
 * (interstitial) cells between tubules make androgens. Ducts: rete testis,
 * vasa efferentia, epididymis, vas deferens (loops over the bladder, joins
 * the seminal vesicle duct → ejaculatory duct → urethra). Accessory glands:
 * paired seminal vesicles, a prostate, paired bulbourethral glands. Female:
 * ovaries 2–4 cm; oviduct 10–12 cm: infundibulum with fimbriae, ampulla,
 * isthmus; uterus (inverted pear) with perimetrium, myometrium, endometrium;
 * cervix; vagina; vulva (external genitalia); the hymen is not a reliable
 * indicator of virginity or sexual experience. Spermatogenesis starts at
 * puberty: spermatogonium (2n) → primary spermatocyte → two secondary
 * spermatocytes (n) → four spermatids → spermiogenesis → sperm; about
 * 200–300 million sperm per ejaculation. Oogenesis begins before birth;
 * no new oogonia after birth; primary oocytes arrest in prophase I; at
 * puberty 60,000–80,000 primary follicles in each ovary; meiosis I
 * completes before ovulation (secondary oocyte + first polar body);
 * meiosis II completes only when a sperm enters (ovum + second polar body).
 * Sperm: head (nucleus, acrosome), neck, middle piece (mitochondria), tail.
 * FSH acts on Sertoli cells, LH on Leydig cells (NCERT ch. 19).
 * Campbell / Guyton: about 1–2 million primary oocytes at birth (estimates
 * vary); about 400–500 ovulated in a lifetime; human egg about 0.1 mm
 * across; sperm about 50–60 µm long, head about 5 µm. Undescended testes
 * (cryptorchidism) lower fertility.
 * All drawings are schematic, built from generic shapes: the male and
 * female systems (front views), a seminiferous tubule, the meiosis trees,
 * sperm and egg.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { tone: 'muted', width: 1.2 });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function oval(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}
/** Mirror a flat point list about x = 400. */
const mirror = (pts: number[]) => pts.map((v, i) => (i % 2 === 0 ? 800 - v : v));

const DUCT: Tone = 'given';
const GLAND: Tone = 'accent';

// ── The male system, front view (schematic) ─────────────────────────────────
type MalePart = 'testes' | 'ducts' | 'glands';

function male(show: MalePart[], labels: boolean): Entities {
	const has = (p: MalePart) => show.includes(p);
	const out: Entities = {
		bladder: polygon(oval(400, 105, 58, 42), { tone: 'blue', fill: 0.12, width: 2 }),
		scrotum: polygon([300, 288, 500, 288, 515, 335, 498, 392, 400, 404, 302, 392, 285, 335], {
			tone: 'muted',
			fill: 0.06,
			width: 2
		}),
		testisL: polygon(oval(335, 340, 26, 36), { tone: GLAND, fill: 0.4, width: 2 }),
		testisR: polygon(oval(465, 340, 26, 36), { tone: GLAND, fill: 0.4, width: 2 }),
		penis: polygon([386, 205, 386, 360, 392, 372, 408, 372, 414, 360, 414, 205], {
			tone: 'muted',
			fill: 0.15,
			width: 2
		}),
		urethra: segment(400, 147, 400, 371, { tone: DUCT, width: 2.5 })
	};
	if (has('ducts')) {
		const epi = [318, 305, 304, 318, 300, 345, 308, 370, 322, 378];
		const vas = [
			322, 378, 290, 360, 278, 300, 272, 220, 285, 120, 320, 75, 352, 72, 368, 100, 372, 150, 392,
			180
		];
		out.epiL = polygon(epi, { open: true, tone: DUCT, width: 5 });
		out.epiR = polygon(mirror(epi), { open: true, tone: DUCT, width: 5 });
		out.vasL = polygon(vas, { open: true, tone: DUCT, width: 3 });
		out.vasR = polygon(mirror(vas), { open: true, tone: DUCT, width: 3 });
	}
	if (has('glands')) {
		const sv = [345, 120, 330, 135, 335, 160, 355, 170, 372, 160];
		out.svL = polygon(sv, { tone: GLAND, fill: 0.35, width: 2 });
		out.svR = polygon(mirror(sv), { tone: GLAND, fill: 0.35, width: 2 });
		out.prostate = polygon(oval(400, 182, 32, 20), { tone: GLAND, fill: 0.35, width: 2 });
		out.cowL = circle(372, 214, 6, { tone: GLAND, filled: true });
		out.cowR = circle(428, 214, 6, { tone: GLAND, filled: true });
	}
	if (labels) {
		const L = (id: string, y: number, s: string, to: [number, number]) => {
			out[`t${id}`] = T(255, y, s, 16, { anchor: 'end' });
			out[`l${id}`] = lead(260, y, to[0], to[1]);
		};
		const R = (id: string, y: number, s: string, to: [number, number]) => {
			out[`t${id}`] = T(545, y, s, 16, { anchor: 'start' });
			out[`l${id}`] = lead(540, y, to[0], to[1]);
		};
		R('bl', 70, 'urinary bladder', [445, 90]);
		R('sc', 400, 'scrotum', [500, 380]);
		L('te', 395, 'testis', [325, 360]);
		if (has('ducts')) {
			L('vas', 230, 'vas deferens', [273, 230]);
			L('epi', 330, 'epididymis', [301, 335]);
		}
		if (has('glands')) {
			L('sv', 140, 'seminal vesicle', [338, 145]);
			R('pr', 165, 'prostate gland', [428, 178]);
			R('cw', 215, 'bulbourethral glands', [434, 214]);
		}
		R('pe', 262, 'penis, urethra inside', [414, 262]);
	}
	return out;
}

// ── Step 1: the puzzle ──────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...male(['testes'], false),
		in1: T(150, 100, 'inside the abdomen', 16),
		in2: T(150, 125, 'about 37 °C', 18, { tone: 'error' }),
		out1: T(650, 330, 'in the scrotum', 16),
		out2: T(650, 355, 'about 2–2.5 °C cooler', 18, { tone: 'blue' }),
		q: T(650, 120, 'Why hang outside?', 20, { tone: 'unknown' })
	};
}

// ── Step 3: inside a testis ─────────────────────────────────────────────────
function tubule(): Entities {
	const cx = 330;
	const cy = 230;
	const out: Entities = {
		wall: circle(cx, cy, 160, { tone: 'muted' }),
		lumen: circle(cx, cy, 45, { tone: 'muted', dashed: true }),
		title: T(330, 30, 'one seminiferous tubule, cut across', 16)
	};
	// Germ cells from the wall (spermatogonia) inwards to sperm heads at the lumen.
	for (let i = 0; i < 16; i++) {
		const a = (i / 16) * Math.PI * 2;
		const c = Math.cos(a);
		const s = Math.sin(a);
		out[`sg${i}`] = circle(cx + 145 * c, cy + 145 * s, 10, { tone: 'unknown', filled: true });
		out[`sc${i}`] = circle(cx + 115 * c, cy + 115 * s, 12, { tone: 'unknown', filled: true });
		out[`st${i}`] = circle(cx + 82 * c, cy + 82 * s, 7, { tone: 'unknown', filled: true });
		out[`tail${i}`] = segment(cx + 70 * c, cy + 70 * s, cx + 30 * c, cy + 30 * s, {
			tone: 'blue',
			width: 1.5
		});
	}
	// Sertoli cells: tall cells from the wall to the lumen.
	[0.2, 1.8, 3.4, 5].forEach((a, i) => {
		const c = Math.cos(a);
		const s = Math.sin(a);
		out[`ser${i}`] = polygon(
			[
				cx + 155 * c - 12 * s,
				cy + 155 * s + 12 * c,
				cx + 155 * c + 12 * s,
				cy + 155 * s - 12 * c,
				cx + 50 * c + 5 * s,
				cy + 50 * s - 5 * c,
				cx + 50 * c - 5 * s,
				cy + 50 * s + 5 * c
			].map((v) => Math.round(v * 10) / 10),
			{ tone: 'teal', fill: 0.35, width: 1.5 }
		);
	});
	// Leydig cells outside the tubule.
	[
		[520, 90],
		[535, 110],
		[515, 125],
		[520, 360],
		[540, 340]
	].forEach(([x, y], i) => {
		out[`ley${i}`] = circle(x!, y!, 10, { tone: GLAND, filled: true });
	});
	out.cap = circle(530, 230, 8, { tone: 'error', filled: true });
	out.tSg = T(560, 60, 'spermatogonia: at the wall', 15, { anchor: 'start', tone: 'unknown' });
	out.lSg = lead(555, 60, cx + 145 * Math.cos(-0.9), cy + 145 * Math.sin(-0.9));
	out.tLey = T(560, 110, 'Leydig cells: testosterone', 15, { anchor: 'start', tone: GLAND });
	out.tSer = T(560, 175, 'Sertoli cells: feed them', 15, { anchor: 'start', tone: 'teal' });
	out.lSer = lead(555, 175, cx + 110 * Math.cos(0.2), cy + 110 * Math.sin(0.2) - 6);
	out.tLu = T(560, 260, 'sperm tails in the hollow', 15, { anchor: 'start', tone: 'blue' });
	out.lLu = lead(555, 262, cx + 40, cy + 12);
	out.tCap = T(560, 230, 'blood vessel', 15, { anchor: 'start', tone: 'error' });
	out.tH = T(600, 400, 'FSH → Sertoli cells', 15, { tone: 'muted' });
	out.tH2 = T(600, 422, 'LH → Leydig cells', 15, { tone: 'muted' });
	return out;
}

// ── Step 4: the female system, front view (schematic) ───────────────────────
function female(): Entities {
	const uterus = [
		335, 125, 365, 108, 400, 102, 435, 108, 465, 125, 470, 150, 455, 210, 430, 255, 428, 290, 372,
		290, 370, 255, 345, 210, 330, 150
	];
	const myo = [355, 135, 400, 122, 445, 135, 440, 185, 415, 240, 385, 240, 360, 185];
	const isth = [333, 140, 300, 138, 280, 135];
	const amp = [280, 135, 250, 128, 225, 126, 207, 133];
	const funnel = [210, 128, 186, 142, 176, 170, 192, 166, 204, 152, 212, 142];
	const out: Entities = {
		uterus: polygon(uterus, { tone: GLAND, fill: 0.3, width: 2.5 }),
		endo: polygon(myo, { tone: 'error', fill: 0.25, width: 1.5 }),
		cavity: polygon([378, 145, 422, 145, 405, 212, 395, 212], {
			tone: 'muted',
			fill: 0.05,
			width: 1.5
		}),
		canal: segment(400, 240, 400, 290, { tone: 'muted', width: 2 }),
		vagina: polygon([378, 290, 422, 290, 428, 400, 372, 400], {
			tone: 'teal',
			fill: 0.15,
			width: 2
		}),
		vcanal: segment(400, 292, 400, 398, { tone: 'muted', width: 2 })
	};
	const side = (k: 'L' | 'R', f: (p: number[]) => number[]) => {
		out[`isth${k}`] = polygon(f(isth), { open: true, tone: GLAND, width: 5 });
		out[`amp${k}`] = polygon(f(amp), { open: true, tone: GLAND, width: 10 });
		out[`fun${k}`] = polygon(f(funnel), { tone: GLAND, fill: 0.3, width: 2 });
		out[`fim${k}a`] = polygon(f([178, 168, 168, 188]), { open: true, tone: GLAND, width: 2 });
		out[`fim${k}b`] = polygon(f([184, 168, 182, 192]), { open: true, tone: GLAND, width: 2 });
		out[`fim${k}c`] = polygon(f([190, 166, 198, 188]), { open: true, tone: GLAND, width: 2 });
		out[`ov${k}`] = polygon(f(oval(235, 218, 34, 22)), { tone: 'unknown', fill: 0.3, width: 2 });
		out[`lig${k}`] = segment(f([269, 218])[0]!, 218, f([344, 200])[0]!, 200, {
			tone: 'muted',
			width: 2
		});
	};
	side('L', (p) => p);
	side('R', mirror);
	const L = (id: string, y: number, s: string, to: [number, number]) => {
		out[`t${id}`] = T(165, y, s, 16, { anchor: 'end' });
		out[`l${id}`] = lead(170, y, to[0], to[1]);
	};
	const R = (id: string, y: number, s: string, to: [number, number]) => {
		out[`t${id}`] = T(640, y, s, 16, { anchor: 'start' });
		out[`l${id}`] = lead(635, y, to[0], to[1]);
	};
	L('inf', 110, 'infundibulum', [198, 136]);
	L('fim', 200, 'fimbriae', [172, 182]);
	L('ov', 260, 'ovary', [222, 232]);
	L('ut', 300, 'uterus', [350, 190]);
	R('amp', 110, 'ampulla', [575, 128]);
	out.tis = T(470, 70, 'isthmus', 16, { anchor: 'start' });
	out.lis = lead(490, 80, 498, 136);
	R('per', 170, 'perimetrium', [463, 172]);
	R('myo', 205, 'myometrium', [446, 205]);
	R('end', 245, 'endometrium', [405, 228]);
	R('cer', 285, 'cervix', [428, 272]);
	R('vag', 360, 'vagina', [425, 360]);
	out.tit = T(400, 40, 'oviducts (fallopian tubes)', 16, { tone: GLAND });
	return out;
}

// ── Step 5: why gametes need half ───────────────────────────────────────────
function halves(): Entities {
	return {
		m: circle(150, 120, 50, { tone: 'error', filled: true }),
		mT: T(150, 120, '46', 22),
		mL: T(150, 195, 'a body cell', 15, { bold: false }),
		f: circle(150, 330, 50, { tone: 'blue', filled: true }),
		fT: T(150, 330, '46', 22),
		fL: T(150, 405, 'a body cell', 15, { bold: false }),
		a1: arrow(205, 120, 320, 160, 'ink', 2.5),
		a2: arrow(205, 330, 320, 290, 'ink', 2.5),
		mi: T(262, 225, 'meiosis', 16, { tone: 'muted' }),
		e: circle(370, 170, 34, { tone: 'error', filled: true }),
		eT: T(370, 170, '23', 20),
		eL: T(370, 118, 'egg', 15),
		s: circle(370, 280, 22, { tone: 'blue', filled: true }),
		sT: T(370, 280, '23', 18),
		sL: T(370, 322, 'sperm', 15),
		a3: arrow(410, 175, 520, 215, 'ink', 2.5),
		a4: arrow(398, 275, 520, 240, 'ink', 2.5),
		z: circle(580, 228, 52, { tone: 'unknown', filled: true }),
		zT: T(580, 228, '46', 22),
		zL: T(580, 305, 'fertilised egg', 16),
		note: T(400, 425, 'chromosome counts; meiosis is taught in full in Botany', 15, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Steps 6 and 7: the two meiosis trees ────────────────────────────────────
function rowLabel(id: string, y: number, a: string): Entities {
	return { [id]: T(30, y, a, 15, { anchor: 'start' }) };
}

function spermTree(): Entities {
	const out: Entities = {
		...rowLabel('r0', 60, 'spermatogonium'),
		...rowLabel('r1', 140, 'primary spermatocyte'),
		...rowLabel('r2', 220, 'secondary spermatocytes'),
		...rowLabel('r3', 300, 'spermatids'),
		...rowLabel('r4', 380, 'sperm'),
		g: circle(450, 60, 22, { tone: 'unknown', filled: true }),
		gT: T(450, 60, '46', 15),
		p: circle(450, 140, 27, { tone: 'unknown', filled: true }),
		pT: T(450, 140, '46', 15),
		a0: arrow(450, 84, 450, 110, 'ink', 2),
		m1: T(690, 180, 'meiosis I', 16, { tone: 'accent' }),
		m2: T(690, 260, 'meiosis II', 16, { tone: 'accent' }),
		m3: T(690, 340, 'change shape', 16, { tone: 'accent' }),
		when: T(690, 60, 'from puberty on', 16, { tone: 'muted' })
	};
	[370, 530].forEach((x, i) => {
		out[`s${i}`] = circle(x, 220, 20, { tone: 'unknown', filled: true });
		out[`sT${i}`] = T(x, 220, '23', 15);
		out[`as${i}`] = arrow(450 + (x - 450) * 0.2, 168, x - (x - 450) * 0.15, 196, 'ink', 2);
	});
	[330, 410, 490, 570].forEach((x, i) => {
		const from = i < 2 ? 370 : 530;
		out[`t${i}`] = circle(x, 300, 15, { tone: 'unknown', filled: true });
		out[`at${i}`] = arrow(from + (x - from) * 0.3, 242, x - (x - from) * 0.1, 283, 'ink', 2);
		out[`h${i}`] = polygon(oval(x, 372, 7, 11, 14), { tone: 'blue', fill: 0.5, width: 1.5 });
		out[`tl${i}`] = polygon([x, 383, x - 4, 392, x + 4, 401, x - 4, 410, x, 418], {
			open: true,
			tone: 'blue',
			width: 1.5
		});
		out[`ah${i}`] = arrow(x, 318, x, 355, 'ink', 1.5);
	});
	out.four = T(690, 400, '4 sperm', 18, { tone: 'blue' });
	return out;
}

function eggTree(): Entities {
	return {
		...rowLabel('r0', 60, 'oogonium'),
		...rowLabel('r1', 145, 'primary oocyte'),
		...rowLabel('r2', 240, 'secondary oocyte'),
		...rowLabel('r3', 350, 'ovum (egg)'),
		g: circle(420, 60, 22, { tone: 'unknown', filled: true }),
		gT: T(420, 60, '46', 15),
		p: circle(420, 145, 36, { tone: 'error', filled: true }),
		pT: T(420, 145, '46', 15),
		a0: arrow(420, 84, 420, 107, 'ink', 2),
		s0: circle(400, 240, 44, { tone: 'error', filled: true }),
		sT0: T(400, 240, '23', 15),
		pb1: circle(490, 215, 10, { tone: 'muted', filled: true }),
		pb1T: T(510, 200, 'first polar body', 14, { anchor: 'start', tone: 'muted', bold: false }),
		as0: arrow(410, 183, 402, 194, 'ink', 2),
		ap1: arrow(450, 170, 480, 203, 'muted', 1.5),
		o: circle(400, 350, 44, { tone: 'error', filled: true }),
		oT: T(400, 350, '23', 15),
		pb2: circle(490, 325, 10, { tone: 'muted', filled: true }),
		pb2T: T(510, 310, 'second polar body', 14, { anchor: 'start', tone: 'muted', bold: false }),
		ao: arrow(400, 286, 400, 304, 'ink', 2),
		ap2: arrow(440, 275, 480, 313, 'muted', 1.5),
		w0: T(780, 60, 'before birth', 15, { anchor: 'end', tone: 'accent' }),
		w1: T(780, 135, 'starts meiosis I, then', 15, { anchor: 'end', tone: 'accent' }),
		w1b: T(780, 157, 'pauses for years', 15, { anchor: 'end', tone: 'accent' }),
		w2: T(780, 240, 'finishes meiosis I', 15, { anchor: 'end', tone: 'accent' }),
		w2b: T(780, 262, 'just before ovulation', 15, { anchor: 'end', tone: 'accent' }),
		w3: T(780, 350, 'meiosis II finishes', 15, { anchor: 'end', tone: 'accent' }),
		w3b: T(780, 372, 'only if a sperm enters', 15, { anchor: 'end', tone: 'accent' }),
		one: T(400, 420, '1 egg (and small polar bodies)', 17, { tone: 'error' })
	};
}

// ── Step 8: compared ────────────────────────────────────────────────────────
function compare(): Entities {
	return {
		tab: table(
			30,
			40,
			[
				['', 'sperm', 'eggs'],
				['made from', 'puberty onwards', 'before birth'],
				['each meiosis gives', '4 sperm', '1 egg'],
				['how many', 'millions every day', 'all formed by birth'],
				['released', '200–300 million at once', 'usually 1 a cycle'],
				['in a lifetime', 'billions', 'about 400–500'],
				['size', 'about 0.05 mm long', 'about 0.1 mm across'],
				['moves?', 'swims (tail)', 'carried along']
			],
			{ colW: [200, 270, 270], rowH: 40, size: 15 }
		),
		note: T(400, 380, 'about 1–2 million primary oocytes at birth (estimates vary);', 15, {
			tone: 'muted',
			bold: false
		}),
		note2: T(400, 405, 'NCERT: 60,000–80,000 follicles left in each ovary at puberty', 15, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 9: sperm and egg (not to scale) ────────────────────────────────────
function cells(): Entities {
	const out: Entities = {
		head: polygon(oval(250, 230, 26, 15), { tone: 'blue', fill: 0.35, width: 2 }),
		nuc: polygon(oval(246, 230, 17, 10), { tone: 'unknown', fill: 0.5, width: 1.5 }),
		acro: polygon([262, 216, 272, 222, 277, 230, 272, 238, 262, 244, 268, 230], {
			tone: 'result',
			fill: 0.5,
			width: 1.5
		}),
		mid: polygon([224, 225, 224, 235, 170, 234, 170, 226], {
			tone: 'accent',
			fill: 0.5,
			width: 1.5
		}),
		tail: polygon([170, 230, 150, 222, 130, 238, 110, 222, 90, 238, 70, 224, 50, 234], {
			open: true,
			tone: 'blue',
			width: 2
		}),
		tAc: T(290, 175, 'acrosome: enzymes', 15, { anchor: 'start', tone: 'result' }),
		lAc: lead(288, 180, 272, 222),
		tNu: T(250, 300, 'nucleus: 23 chromosomes', 15, { tone: 'unknown' }),
		lNu: lead(250, 288, 246, 236),
		tMi: T(170, 160, 'middle piece:', 15, { tone: 'accent' }),
		tMi2: T(170, 180, 'mitochondria', 15, { tone: 'accent', bold: false }),
		lMi: lead(185, 190, 197, 225),
		tTa: T(90, 280, 'tail', 15, { tone: 'blue' }),
		sp: T(170, 400, 'sperm', 18, { tone: 'blue' }),
		egg: circle(590, 230, 110, { tone: 'error', filled: true }),
		zona: circle(590, 230, 118, { tone: 'teal' }),
		enuc: circle(570, 215, 28, { tone: 'unknown', filled: true }),
		tZo: T(780, 75, 'zona pellucida', 15, { anchor: 'end', tone: 'teal' }),
		lZo: lead(700, 85, 668, 141),
		tCo: T(430, 60, 'corona radiata cells', 15, { tone: 'given' }),
		tEn: T(570, 215, 'nucleus', 14),
		tCy: T(600, 290, 'cytoplasm with food store', 15, { bold: false }),
		eg: T(590, 400, 'egg (secondary oocyte)', 18, { tone: 'error' }),
		scale: T(400, 428, 'not to scale: the egg is about 20 times wider than a sperm’s head', 15, {
			tone: 'muted',
			bold: false
		})
	};
	for (let i = 0; i < 14; i++) {
		const a = (i / 14) * Math.PI * 2;
		out[`cr${i}`] = circle(590 + 133 * Math.cos(a), 230 + 133 * Math.sin(a), 11, {
			tone: 'given',
			filled: true
		});
	}
	out.lCo = lead(
		470,
		70,
		590 + 133 * Math.cos(Math.PI * 1.25) + 6,
		230 + 133 * Math.sin(Math.PI * 1.25) + 6
	);
	return out;
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		p1: panel(
			40,
			60,
			340,
			[
				'testes in the scrotum: 2–2.5 °C cooler',
				'tubules: sperm; Leydig: testosterone',
				'epididymis → vas deferens → urethra',
				'plus three kinds of accessory gland'
			],
			{
				title: 'Male system',
				size: 15,
				lineH: 34
			}
		),
		p2: panel(
			420,
			60,
			340,
			[
				'ovaries hold the oocytes',
				'oviduct: fimbriae, ampulla, isthmus',
				'uterus: three layers; cervix',
				'vagina to the outside'
			],
			{
				title: 'Female system',
				size: 15,
				lineH: 34
			}
		),
		p3: panel(
			40,
			280,
			720,
			[
				'spermatogenesis: from puberty, 4 sperm per meiosis',
				'oogenesis: begins before birth, 1 egg + polar bodies'
			],
			{
				title: 'Gametes: 46 → 23 chromosomes',
				size: 15,
				lineH: 34
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'reproductive-systems-and-gametes',
	title: 'The reproductive systems, and making sperm and eggs',
	summary:
		'Why are the testes outside the body? Build the male and female reproductive systems part by part, then follow how sperm and eggs are made: millions a day from puberty, or a stock laid down before birth.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['human-reproduction-basics', 'endocrine-glands'],
	metrics: [
		{ key: 'system', label: 'System' },
		{ key: 'chromosomes', label: 'Chromosomes per cell' }
	],
	goals: [
		{ text: 'Explain why the testes lie in the scrotum', step: 2 },
		{ text: 'Trace the path of sperm through the male ducts and glands', step: 2 },
		{ text: 'Name the cells of a seminiferous tubule and what they do', step: 3 },
		{ text: 'Label the female reproductive system', step: 4 },
		{ text: 'Compare spermatogenesis with oogenesis', step: 8 },
		{ text: 'Describe the structure of a sperm and an egg', step: 9 }
	],
	steps: [
		{
			short: 'Outside the body',
			chapter: 'problem',
			title: 'Why are the testes outside the body?',
			body: [
				'Almost every vital organ is tucked deep inside the body, behind bone and muscle. Yet in men, and in many other mammals, the testes hang outside the abdomen in a pouch of skin, the <b>scrotum</b>, where they are easily hurt.',
				'Measure the temperature and there is a clue: inside the scrotum it is a little cooler than inside the abdomen. Why would that matter?'
			],
			changes: [
				'+ the bladder for orientation',
				'+ the testes in the scrotum',
				'+ the two temperatures'
			],
			metrics: { system: 'male', chromosomes: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'The male system',
			chapter: 'explore',
			title: 'A factory, a store and a pipeline',
			body: [
				'Sperm develop best about <b>2–2.5 °C below</b> body temperature, so the scrotum keeps the testes cool. Testes that stay inside the abdomen make few or no sperm.',
				'Sperm made in each testis pass into the coiled <b>epididymis</b>, where they mature and are stored, then up the <b>vas deferens</b>, which loops over the bladder to the <b>urethra</b>. On the way, the <b>seminal vesicles</b>, <b>prostate gland</b> and <b>bulbourethral glands</b> add fluids rich in fructose sugar and other substances: together they make <b>semen</b>. The urethra, inside the <b>penis</b>, carries urine and semen out, though never at the same time.'
			],
			changes: [
				'+ epididymis and vas deferens',
				'+ seminal vesicles, prostate and bulbourethral glands',
				'+ labels'
			],
			metrics: { system: 'male', chromosomes: '?' },
			scene: { entities: male(['testes', 'ducts', 'glands'], true) }
		},
		{
			short: 'Inside a testis',
			chapter: 'explore',
			title: 'Tubules packed with dividing cells',
			body: [
				'Each testis, about 4–5 cm long, is packed with very long, tightly coiled <b>seminiferous tubules</b>. Cut one across and you see layers: cells at the wall (<b>spermatogonia</b>) divide, and their daughters move inwards as they become sperm, which leave through the hollow centre.',
				'Tall <b>Sertoli cells</b> feed and support them. Between the tubules, <b>Leydig cells</b> make the hormone <b>testosterone</b>. The pituitary’s FSH acts on Sertoli cells, and LH on Leydig cells.'
			],
			changes: [
				'− the whole system',
				'+ one seminiferous tubule in cross-section',
				'+ Sertoli and Leydig cells'
			],
			metrics: { system: 'male', chromosomes: '46 → 23' },
			scene: { entities: tubule() }
		},
		{
			short: 'The female system',
			chapter: 'explore',
			title: 'Ovaries, tubes and a muscular uterus',
			body: [
				'Two <b>ovaries</b>, each about 2–4 cm long, hold the immature eggs. Next to each lies an <b>oviduct</b> (fallopian tube), about 10–12 cm long: a funnel, the <b>infundibulum</b>, fringed with finger-like <b>fimbriae</b> that sweep up a released egg; a wider <b>ampulla</b>, where fertilisation usually happens; and a narrow <b>isthmus</b> joining the <b>uterus</b>.',
				'The uterus wall has three layers: a thin outer <b>perimetrium</b>, a thick muscle layer, the <b>myometrium</b>, and a lining, the <b>endometrium</b>. The narrow <b>cervix</b> opens into the <b>vagina</b>. The external parts are together called the <b>vulva</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'NCERT notes that the hymen, a thin membrane at the vaginal opening, is not a reliable sign of whether a person has had sex: its shape varies widely from person to person, and it can stretch or tear in sport or other everyday activity.'
			},
			changes: ['− tubule', '+ the female system in front view, every part labelled'],
			metrics: { system: 'female', chromosomes: '?' },
			scene: { entities: female() }
		},
		{
			short: 'Half the set',
			chapter: 'derive',
			title: 'Why gametes carry half the chromosomes',
			body: [
				'Your body cells carry <b>46 chromosomes</b> in 23 pairs. If sperm and egg each carried 46, the fertilised egg would have 92, and the number would double every generation.',
				'So the cells that make <b>gametes</b> (sperm and eggs) go through a special division, <b>meiosis</b>, that halves the number to 23, one from each pair. Sperm (23) + egg (23) = fertilised egg (46). Meiosis is taught in full in Botany; here we follow where it happens.'
			],
			changes: ['− female system', '+ body cells (46) → gametes (23) → fertilised egg (46)'],
			metrics: { system: 'both', chromosomes: '46 → 23' },
			scene: { entities: halves() }
		},
		{
			short: 'Making sperm',
			chapter: 'explore',
			title: 'Spermatogenesis: four from one',
			body: [
				'From puberty onwards, spermatogonia at the tubule wall keep dividing. Some grow into <b>primary spermatocytes</b> (46). Meiosis I splits each into two <b>secondary spermatocytes</b> (23); meiosis II splits each again, giving four <b>spermatids</b>.',
				'Each spermatid then reshapes itself, growing a tail and shedding most of its cytoplasm, into a <b>sperm</b>. The whole process, <b>spermatogenesis</b>, takes about two months and runs continuously, making millions of sperm a day.'
			],
			changes: ['− chromosome diagram', '+ a tree: one spermatogonium → four sperm'],
			metrics: { system: 'male', chromosomes: '46 → 23' },
			scene: { entities: spermTree() }
		},
		{
			short: 'Making eggs',
			chapter: 'explore',
			title: 'Oogenesis: one egg, made in pauses',
			body: [
				'Egg-making, <b>oogenesis</b>, starts before a girl is born. Her developing ovaries make <b>oogonia</b>, which grow into <b>primary oocytes</b> and start meiosis I, then pause. No new ones are made after birth.',
				'From puberty, about once a cycle, one primary oocyte finishes meiosis I just before ovulation. The split is very unequal: a large <b>secondary oocyte</b> keeps almost all the cytoplasm, and a tiny <b>polar body</b> gets the other half of the chromosomes. Meiosis II finishes only if a sperm enters, giving the <b>ovum</b> and a second polar body.'
			],
			changes: [
				'− sperm tree',
				'+ a tree: one oogonium → one egg and polar bodies',
				'+ when each stage happens'
			],
			metrics: { system: 'female', chromosomes: '46 → 23' },
			scene: { entities: eggTree() }
		},
		{
			short: 'Side by side',
			chapter: 'insight',
			title: 'Millions a day, or a stock from before birth',
			body: [
				'The two processes could hardly be more different. A man makes new sperm throughout adult life, and releases about 200–300 million in one ejaculation. A woman is born with all her primary oocytes, about 1–2 million, most of which break down naturally over the years; only about 400–500 are ever released.',
				'An egg gets almost all the cytoplasm because it must feed the embryo for its first days. A sperm only needs to deliver its chromosomes.'
			],
			changes: ['− egg tree', '+ a table comparing sperm and egg production'],
			metrics: { system: 'both', chromosomes: '23 in each gamete' },
			scene: { entities: compare() }
		},
		{
			short: 'Sperm and egg',
			chapter: 'explore',
			title: 'Built for two different jobs',
			body: [
				'A sperm is a delivery vehicle. Its <b>head</b> holds the nucleus, capped by the <b>acrosome</b>, a bag of enzymes that will help it through the coats around the egg. The <b>middle piece</b> is packed with mitochondria that power the <b>tail</b>.',
				'The egg released at ovulation (still a secondary oocyte) is one of the largest cells in the body, about 0.1 mm across, just visible to the eye. It has a food store in its cytoplasm, a clear coat, the <b>zona pellucida</b>, and an outer layer of follicle cells, the <b>corona radiata</b>.'
			],
			changes: ['− table', '+ a sperm and an egg with their parts labelled (not to scale)'],
			metrics: { system: 'both', chromosomes: '23 in each gamete' },
			scene: { entities: cells() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>scrotum</b> keeps the testes about 2–2.5 °C cooler, which sperm production needs.</li><li>Sperm: <b>seminiferous tubules</b> → <b>epididymis</b> → <b>vas deferens</b> → <b>urethra</b>; <b>seminal vesicles</b>, <b>prostate</b> and <b>bulbourethral glands</b> add fluid. <b>Sertoli cells</b> feed sperm; <b>Leydig cells</b> make testosterone.</li><li>Female: <b>ovaries</b>, <b>oviducts</b> (infundibulum, fimbriae, ampulla, isthmus), <b>uterus</b> (perimetrium, myometrium, endometrium), <b>cervix</b>, <b>vagina</b>.</li><li><b>Meiosis</b> halves 46 to 23. <b>Spermatogenesis</b>: from puberty, four sperm each. <b>Oogenesis</b>: begins before birth, one egg plus polar bodies.</li></ul>',
				'Knowing these parts by their real names makes a doctor’s explanation, or a child’s question, far easier to handle.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the menstrual cycle, hormone by hormone.'
			},
			changes: ['− sperm and egg', '+ three summary cards'],
			metrics: { system: 'both', chromosomes: '46 → 23' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A baby boy is born with one testis still inside the abdomen. Why do doctors usually correct this in early childhood?',
			choices: [
				{ text: 'The testis would make too much testosterone' },
				{ text: 'At body temperature it would make few or no sperm later', correct: true },
				{ text: 'It would block the bladder' },
				{ text: 'The scrotum would not grow' }
			],
			explain:
				'Sperm production needs a temperature about 2–2.5 °C below body temperature, which the scrotum provides.'
		},
		{
			kind: 'choice',
			question: 'In which part of the oviduct does fertilisation usually take place?',
			choices: [
				{ text: 'The isthmus, next to the uterus' },
				{ text: 'The uterus itself' },
				{ text: 'The ampulla', correct: true }
			],
			explain:
				'The egg is swept into the oviduct by the fimbriae and usually meets sperm in the wider ampulla.'
		},
		{
			kind: 'number',
			question: 'Ten primary spermatocytes complete meiosis. How many sperm can they give?',
			answer: 40,
			unit: 'sperm',
			explain:
				'Each primary spermatocyte gives four spermatids, which become four sperm: $10 \\times 4 = 40$.'
		},
		{
			kind: 'choice',
			question: 'Which statement about eggs is correct?',
			choices: [
				{ text: 'A woman makes new eggs every month from puberty' },
				{ text: 'Each primary oocyte gives four eggs' },
				{ text: 'Meiosis II finishes only if a sperm enters', correct: true },
				{ text: 'Polar bodies grow into eggs later' }
			],
			explain:
				'The secondary oocyte released at ovulation completes meiosis II only when a sperm enters; no new oocytes are made after birth.'
		}
	]
};

export default lesson;
