import type { Entity } from '@dfs/engine';
import { animal, lifeCycle } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 05, `porifera-to-flatworms`.
 * Facts: NCERT Class 11 ch. 4 §4.2.1–4.2.4. Porifera: mostly marine,
 * mostly asymmetrical, cellular level; water enters through ostia into the
 * spongocoel and leaves through the osculum; choanocytes (collar cells) line
 * the spongocoel and canals; intracellular digestion; spicules or spongin.
 * Cnidaria: cnidoblasts with stinging capsules for anchorage, defence and
 * prey capture; tissue level, diploblastic; gastrovascular cavity with one
 * opening; polyp (Hydra, Adamsia) and medusa (Aurelia); Obelia: polyps make
 * medusae asexually, medusae form polyps sexually. Ctenophora: marine,
 * radial, diploblastic, eight external rows of ciliated comb plates,
 * bioluminescence (Pleurobrachia, Ctenoplana). Platyhelminthes: flattened,
 * bilateral, triploblastic, acoelomate, organ level; hooks and suckers in
 * parasites; some absorb food through the body surface; flame cells;
 * Planaria regenerates (Taenia, Fasciola). Campbell ch. 33: cnidocyte
 * trigger responds to touch and chemicals; nerve net, no brain; tapeworms
 * have no digestive tract; most ctenophores catch prey with sticky cells
 * (colloblasts); their daytime rainbow is light diffracted by the beating
 * comb plates.
 * Pictures built from generic shapes: sponge section, collar cell, polyp
 * and medusa, cnidocyte, comb jelly, planarian, flame cell, tapeworm,
 * liver fluke, regenerating pieces.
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

function ell(cx: number, cy: number, rx: number, ry = rx, n = 32): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return out;
}

/** A wavy line from (x1, y1) to (x2, y2). */
function wave(x1: number, y1: number, x2: number, y2: number, amp = 6, waves = 4): number[] {
	const out: number[] = [];
	const dx = x2 - x1;
	const dy = y2 - y1;
	const len = Math.hypot(dx, dy) || 1;
	const nx = -dy / len;
	const ny = dx / len;
	const n = waves * 8;
	for (let i = 0; i <= n; i++) {
		const t = i / n;
		const o = amp * Math.sin(t * waves * Math.PI * 2);
		out.push(r1(x1 + dx * t + nx * o), r1(y1 + dy * t + ny * o));
	}
	return out;
}

// ── Step 1: the jellyfish ───────────────────────────────────────────────────
function jelly(): Entities {
	return {
		jf: animal(270, 215, 'jellyfish', { s: 1.4, phase: 0 }),
		b: T(590, 120, 'no brain', 20, { tone: 'unknown' }),
		b2: T(590, 150, 'a loose net of nerves instead', 16, { bold: false }),
		s: T(590, 240, 'yet its tentacles sting', 20, { tone: 'error' }),
		s2: T(590, 270, 'exactly where they are touched', 16, { bold: false }),
		q: T(590, 350, '?', 48, { tone: 'unknown' })
	};
}

// ── Step 2: sponge ──────────────────────────────────────────────────────────
function sponge(): Entities {
	const out: Entities = {
		lw: polygon([300, 390, 345, 390, 352, 110, 312, 110], { tone: 'given', fill: 0.35, width: 2 }),
		rw: polygon([455, 390, 500, 390, 488, 110, 448, 110], { tone: 'given', fill: 0.35, width: 2 }),
		base: rect(300, 390, 200, 18, { tone: 'given', fill: 0.35, width: 2 }),
		out: arrow(400, 160, 400, 40, 'blue', 4),
		outL: T(420, 60, 'out through the osculum', 16, { anchor: 'start', tone: 'blue' }),
		cav: T(400, 300, 'central', 15, { bold: false }),
		cav2: T(400, 320, 'cavity', 15, { bold: false }),
		inL: T(150, 120, 'water in through', 16, { tone: 'blue' }),
		inL2: T(150, 142, 'thousands of pores', 16, { tone: 'blue' }),
		sp: T(150, 360, 'needles of chalk or glass', 15, { bold: false, tone: 'muted' }),
		sp2: T(150, 382, 'stiffen the wall (spicules)', 15, { bold: false, tone: 'muted' })
	};
	[180, 250, 320].forEach((y, i) => {
		out[`pl${i}`] = circle(328, y, 6, { tone: 'blue', filled: true });
		out[`pr${i}`] = circle(472, y, 6, { tone: 'blue', filled: true });
		out[`al${i}`] = arrow(210, y, 310, y, 'blue', 2.5);
		out[`ar${i}`] = arrow(590, y, 490, y, 'blue', 2.5);
	});
	for (let i = 0; i < 5; i++) {
		const y = 140 + i * 55;
		out[`k${i}`] = segment(306 + i * 2, y + 10, 318 + i * 2, y + 22, { width: 1.5, tone: 'muted' });
		out[`k${i}b`] = segment(482 - i * 2, y + 30, 492 - i * 2, y + 18, {
			width: 1.5,
			tone: 'muted'
		});
	}
	out.spA = lead(258, 370, 313, 376);
	return out;
}

// ── Step 3: collar cell ─────────────────────────────────────────────────────
function collarCell(): Entities {
	const out: Entities = {
		cell: polygon(ell(400, 300, 55, 65), { tone: 'teal', fill: 0.2, width: 2 }),
		nuc: circle(400, 315, 18, { tone: 'unknown', filled: true }),
		cl: polygon([368, 245, 352, 140], { open: true, width: 3, tone: 'teal', dashed: true }),
		cr: polygon([432, 245, 448, 140], { open: true, width: 3, tone: 'teal', dashed: true }),
		fl: polygon(wave(400, 238, 400, 70, 7, 4), { open: true, width: 2.5, tone: 'ink' }),
		flL: T(470, 80, 'a beating whip (flagellum)', 16, { anchor: 'start' }),
		flA: lead(466, 82, 410, 95),
		clL: T(470, 160, 'a collar of tiny fingers', 16, { anchor: 'start', tone: 'teal' }),
		clA: lead(466, 162, 448, 168, 'teal'),
		fdL: T(470, 290, 'traps food and digests it', 16, { anchor: 'start', tone: 'given' }),
		fdL2: T(470, 312, 'inside the cell', 16, { anchor: 'start', tone: 'given' }),
		w1: arrow(240, 120, 340, 150, 'blue', 2),
		wL: T(230, 100, 'water pulled past', 16, { tone: 'blue' }),
		name: T(200, 300, 'collar cell', 20, { tone: 'teal' }),
		name2: T(200, 326, '(choanocyte)', 16, { bold: false })
	};
	[
		[375, 190],
		[425, 175],
		[392, 150],
		[410, 210]
	].forEach(([x, y], i) => {
		out[`f${i}`] = circle(x!, y!, 5, { tone: 'given', filled: true });
	});
	out.fv = circle(385, 275, 9, { tone: 'given', filled: true });
	return out;
}

// ── Step 4: polyp and medusa ────────────────────────────────────────────────
function polypMedusa(): Entities {
	const out: Entities = {
		pb: polygon([190, 370, 250, 370, 245, 200, 195, 200], {
			tone: 'unknown',
			fill: 0.25,
			width: 2
		}),
		pm: circle(220, 198, 6, { tone: 'ink', filled: true }),
		pg: T(220, 395, 'stuck to a rock', 15, { bold: false, tone: 'muted' }),
		pT: T(220, 60, 'polyp: sits, mouth up', 18),
		pE: T(220, 420, 'Hydra, sea anemone', 15, { bold: false }),
		mb: polygon(
			[
				...Array.from({ length: 13 }, (_, i) => {
					const a = Math.PI + (i / 12) * Math.PI;
					return [r1(580 + 110 * Math.cos(a)), r1(230 + 85 * Math.sin(a))];
				}).flat(),
				660,
				230,
				500,
				230
			],
			{ tone: 'unknown', fill: 0.25, width: 2 }
		),
		mm: polygon([570, 230, 572, 280, 588, 280, 590, 230], { tone: 'unknown', fill: 0.4, width: 2 }),
		mmL: T(580, 300, 'mouth', 14, { bold: false }),
		mT: T(580, 60, 'medusa: swims, mouth down', 18),
		mE: T(580, 420, 'jellyfish', 15, { bold: false })
	};
	[-40, -20, 0, 20, 40].forEach((dx, i) => {
		const a = (dx * Math.PI) / 120;
		out[`pt${i}`] = polygon(
			wave(220 + dx * 0.6, 200, r1(220 + 140 * Math.sin(a)), r1(200 - 120 * Math.cos(a)), 4, 2),
			{ open: true, width: 2.5, tone: 'unknown' }
		);
	});
	[480, 505, 530, 630, 655, 680].forEach((x, i) => {
		out[`mt${i}`] = polygon(wave(x, 232, x + (i < 3 ? -10 : 10), 370, 4, 3), {
			open: true,
			width: 2,
			tone: 'unknown'
		});
	});
	out.same = T(400, 220, '= flipped', 16, { tone: 'accent' });
	return out;
}

// ── Step 5: stinging cell ───────────────────────────────────────────────────
function cnidocyte(state: string) {
	const fired = state === 'fired';
	const out: Entities = {
		cell: polygon(ell(400, 320, 80, 65), { tone: 'teal', fill: 0.15, width: 2 }),
		nuc: circle(440, 355, 13, { tone: 'unknown', filled: true }),
		cap: polygon(ell(390, 305, 32, 42), { tone: 'unknown', fill: fired ? 0.05 : 0.3, width: 2.5 }),
		trig: segment(450, 268, 485, 222, { width: 3, tone: 'ink' }),
		trigL: T(500, 210, 'trigger hair', 16, { anchor: 'start' }),
		capL: T(230, 300, 'capsule', 16, { anchor: 'end', tone: 'unknown' }),
		capA: lead(236, 302, 356, 305, 'unknown'),
		cellL: T(230, 370, 'stinging cell', 16, { anchor: 'end', tone: 'teal' }),
		cellA: lead(236, 370, 322, 345, 'teal')
	};
	if (fired) {
		out.thread = polygon(wave(390, 262, 390, 70, 3, 6), { open: true, width: 2.5, tone: 'error' });
		[110, 150, 190].forEach((y, i) => {
			out[`barb${i}`] = polygon([380, y + 10, 390, y, 400, y + 10], {
				open: true,
				width: 2,
				tone: 'error'
			});
		});
		out.prey = polygon(ell(390, 55, 45, 18), { tone: 'accent', fill: 0.3, width: 2 });
		out.preyL = T(470, 55, 'prey', 16, { anchor: 'start', tone: 'accent' });
		out.thL = T(270, 150, 'thread shoots out,', 16, { tone: 'error' });
		out.thL2 = T(270, 172, 'barbed, often venomous', 16, { tone: 'error' });
	} else {
		for (let i = 0; i < 5; i++)
			out[`coil${i}`] = polygon(ell(390, 280 + i * 11, 18, 5), {
				tone: 'error',
				fill: 0,
				width: 1.5
			});
		out.thL = T(270, 150, 'thread coiled inside,', 16, { tone: 'error' });
		out.thL2 = T(270, 172, 'under pressure', 16, { tone: 'error' });
	}
	return {
		scene: { entities: out },
		metrics: { phylum: 'Cnidaria', level: fired ? 'fired' : 'ready to fire' }
	};
}

// ── Step 6: Obelia ──────────────────────────────────────────────────────────
function obelia(): Entities {
	return {
		c: lifeCycle(400, 225, ['polyp colony', 'medusa', 'egg and sperm', 'larva'], {
			title: 'Obelia',
			active: 1
		}),
		a1: T(610, 110, 'buds off', 15, { anchor: 'start', tone: 'accent' }),
		a1b: T(610, 130, '(asexual)', 15, { anchor: 'start', bold: false }),
		a2: T(610, 330, 'makes gametes', 15, { anchor: 'start', tone: 'accent' }),
		a2b: T(610, 350, '(sexual)', 15, { anchor: 'start', bold: false }),
		a3: T(190, 340, 'fertilised', 15, { anchor: 'end', tone: 'accent' }),
		a3b: T(190, 360, 'egg grows', 15, { anchor: 'end', bold: false }),
		a4: T(190, 110, 'settles,', 15, { anchor: 'end', tone: 'accent' }),
		a4b: T(190, 130, 'buds a colony', 15, { anchor: 'end', bold: false })
	};
}

// ── Step 7: comb jelly ──────────────────────────────────────────────────────
function combJelly(): Entities {
	const cx = 330;
	const cy = 215;
	const out: Entities = {
		body: polygon(ell(cx, cy, 90, 130), { tone: 'teal', fill: 0.15, width: 2 }),
		combL: T(500, 90, '8 rows of comb plates', 17, { anchor: 'start', tone: 'teal' }),
		combL2: T(500, 112, '(4 seen from this side)', 15, { anchor: 'start', bold: false }),
		combA: lead(496, 96, 392, 120, 'teal'),
		tenL: T(500, 250, 'two long sticky tentacles', 16, { anchor: 'start', tone: 'given' }),
		glow: T(500, 330, 'glows in the dark', 17, { anchor: 'start', tone: 'unknown' }),
		glow2: T(500, 352, '(bioluminescence)', 15, { anchor: 'start', bold: false }),
		ex: T(330, 410, 'Pleurobrachia, a sea gooseberry', 15, { bold: false })
	};
	[-0.7, -0.25, 0.25, 0.7].forEach((k, i) => {
		const pts: number[] = [];
		for (let j = 0; j <= 12; j++) {
			const y = cy - 115 + (j / 12) * 230;
			const w = Math.sqrt(Math.max(0, 1 - ((y - cy) / 130) ** 2));
			pts.push(r1(cx + 90 * k * w), r1(y));
		}
		out[`row${i}`] = polygon(pts, { open: true, width: 2, tone: 'teal' });
		for (let j = 1; j < 12; j += 2) {
			const x = pts[j * 2]!;
			const y = pts[j * 2 + 1]!;
			out[`t${i}_${j}`] = segment(r1(x - 6), y, r1(x + 6), y, { width: 3, tone: 'teal' });
		}
	});
	out.ten1 = polygon(wave(cx + 60, cy + 40, 480, 250, 5, 4), {
		open: true,
		width: 2,
		tone: 'given'
	});
	out.ten2 = polygon(wave(cx - 60, cy + 40, 120, 330, 5, 4), {
		open: true,
		width: 2,
		tone: 'given'
	});
	return out;
}

// ── Step 8: flatworm and flame cell ─────────────────────────────────────────
const PLANARIAN = [
	0, -155, 30, -135, 60, -140, 45, -110, 35, -85, 40, 75, 20, 145, 0, 160, -20, 145, -40, 75, -35,
	-85, -45, -110, -60, -140, -30, -135
];
const planarian = (cx: number, cy: number, k = 1, y0 = -999, y1 = 999) =>
	PLANARIAN.map((v, i) => (i % 2 ? r1(cy + Math.max(y0, Math.min(y1, v)) * k) : r1(cx + v * k)));

function flatworm(): Entities {
	const out: Entities = {
		pw: polygon(planarian(200, 225), { tone: 'given', fill: 0.25, width: 2 }),
		e1: circle(188, 100, 6, { tone: 'ink', filled: true }),
		e2: circle(212, 100, 6, { tone: 'ink', filled: true }),
		tL: segment(185, 130, 185, 350, { width: 2, tone: 'teal' }),
		tR: segment(215, 130, 215, 350, { width: 2, tone: 'teal' }),
		pwL: T(200, 410, 'planarian: flat, two-sided, no cavity', 15, { bold: false }),
		zc: circle(600, 140, 34, { tone: 'teal', filled: true }),
		zn: circle(600, 135, 12, { tone: 'unknown', filled: true }),
		zt1: segment(582, 170, 582, 360, { width: 2.5, tone: 'teal' }),
		zt2: segment(618, 170, 618, 360, { width: 2.5, tone: 'teal' }),
		flow: arrow(600, 270, 600, 350, 'blue', 2.5),
		zL: T(690, 140, 'flame cell', 18, { tone: 'teal' }),
		ciL: T(700, 215, 'flickering cilia', 15, { tone: 'accent' }),
		flL: T(680, 300, 'waste water', 15, { tone: 'blue' }),
		flL2: T(680, 320, 'driven out', 15, { tone: 'blue' }),
		dash: segment(222, 200, 560, 150, { width: 1.5, tone: 'muted', dashed: true })
	};
	[150, 200, 250, 300].forEach((y, i) => {
		out[`fl${i}`] = circle(i % 2 ? 222 : 178, y, 5, { tone: 'teal', filled: true });
	});
	[-12, -4, 4, 12].forEach((dx, i) => {
		out[`ci${i}`] = polygon(wave(600 + dx, 176, 600 + dx * 0.6, 250, 3, 2), {
			open: true,
			width: 2,
			tone: 'accent'
		});
	});
	out.ciA = lead(632, 215, 614, 215, 'accent');
	return out;
}

// ── Step 9: parasites ───────────────────────────────────────────────────────
function parasites(): Entities {
	const out: Entities = {
		head: circle(80, 120, 26, { tone: 'given', filled: true }),
		neck: rect(104, 112, 40, 16, { tone: 'given', fill: 0.25, width: 1.5 }),
		hL: T(100, 60, 'hooks + suckers', 15, { tone: 'error' }),
		tw: T(420, 180, 'tapeworm (Taenia): no mouth, no gut', 16),
		tw2: T(420, 204, 'it soaks up your digested food through its skin', 15, { bold: false }),
		fb: polygon([200, 300, 240, 270, 270, 300, 275, 350, 255, 400, 220, 415, 200, 380, 185, 340], {
			tone: 'given',
			fill: 0.3,
			width: 2
		}),
		fs1: circle(235, 288, 7, { tone: 'error' }),
		fs2: circle(232, 320, 9, { tone: 'error' }),
		fL: T(320, 300, 'liver fluke (Fasciola)', 16, { anchor: 'start' }),
		fL2: T(320, 324, 'lives in the bile ducts of sheep and cattle,', 15, {
			anchor: 'start',
			bold: false
		}),
		fL3: T(320, 346, 'holding on with two suckers', 15, { anchor: 'start', bold: false })
	};
	[0, 1, 2, 3].forEach((i) => {
		const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
		out[`s${i}`] = circle(r1(80 + 13 * Math.cos(a)), r1(120 + 13 * Math.sin(a)), 6, {
			tone: 'error'
		});
	});
	for (let i = 0; i < 8; i++) {
		const a = -Math.PI / 2 + ((i - 3.5) / 8) * Math.PI;
		out[`hk${i}`] = segment(
			r1(80 + 26 * Math.cos(a)),
			r1(120 + 26 * Math.sin(a)),
			r1(80 + 33 * Math.cos(a)),
			r1(120 + 33 * Math.sin(a)),
			{ width: 2, tone: 'error' }
		);
	}
	let x = 146;
	for (let i = 0; i < 12; i++) {
		const w = 18 + i * 3.5;
		const h = 14 + i * 1.6;
		out[`seg${i}`] = rect(r1(x), r1(120 - h / 2), r1(w), r1(h), {
			tone: 'given',
			fill: 0.25,
			width: 1.5
		});
		x += w + 2;
	}
	out.more = T(Math.min(770, x + 10), 120, '…', 20, { anchor: 'start' });
	return out;
}

// ── Step 10: regeneration ───────────────────────────────────────────────────
function regrow(state: string) {
	const later = state === 'later';
	const bands: [number, number][] = [
		[-999, -60],
		[-60, 50],
		[50, 999]
	];
	const out: Entities = {};
	[170, 400, 630].forEach((x, i) => {
		const [y0, y1] = bands[i]!;
		out[`p${i}`] = polygon(later ? planarian(x, 220, 0.85) : planarian(x, 220, 0.85, y0, y1), {
			tone: 'given',
			fill: 0.3,
			width: 2
		});
		if (later || i === 0) {
			out[`e${i}a`] = circle(x - 10, 110, 5, {
				tone: 'ink',
				filled: true
			});
			out[`e${i}b`] = circle(x + 10, 110, 5, {
				tone: 'ink',
				filled: true
			});
		}
	});
	out.cap = T(
		400,
		410,
		later ? 'About two weeks later: three complete worms' : 'One planarian, cut into three pieces',
		17,
		{ tone: later ? 'result' : 'error' }
	);
	return {
		scene: { entities: out },
		metrics: { phylum: 'Platyhelminthes', level: later ? '3 worms' : '3 pieces' }
	};
}

// ── Step 11: recap table ────────────────────────────────────────────────────
function recapTable(): Entities {
	return {
		t: table(
			35,
			60,
			[
				['Phylum', 'Level', 'Layers', 'Symmetry', 'Hallmark'],
				['Porifera', 'cellular', '—', 'mostly none', 'pores, collar cells'],
				['Cnidaria', 'tissue', '2', 'radial', 'stinging cells; 2 body forms'],
				['Ctenophora', 'tissue', '2', 'radial', '8 comb rows; glows'],
				['Platyhelminthes', 'organ', '3', 'bilateral', 'flat; flame cells; no cavity']
			],
			{ colW: [165, 95, 80, 120, 270], rowH: 50, header: true, size: 15 }
		),
		line: T(400, 380, 'From loose cells to organs: four steps up in body plan', 17, {
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'porifera-to-flatworms',
	title: 'Sponges, jellyfish, comb jellies and flatworms',
	summary:
		'A jellyfish has no brain, yet it stings with precision. Meet the four simplest animal phyla: sponges that filter the sea, stinging cnidarians, glowing comb jellies and flatworms, some of which live inside us.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['basis-of-classification'],
	metrics: [
		{ key: 'phylum', label: 'Phylum' },
		{ key: 'level', label: 'Feature' }
	],
	goals: [
		{ text: 'Trace water through a sponge’s pores, cavity and osculum', step: 2 },
		{ text: 'Explain how a stinging cell fires without a brain', step: 5 },
		{ text: 'Describe polyp, medusa and alternation of generations in Obelia', step: 6 },
		{ text: 'Name the features of ctenophores and flatworms', step: 8 },
		{ text: 'Explain how tapeworms and liver flukes live as parasites', step: 9 }
	],
	steps: [
		{
			short: 'No brain, sharp aim',
			chapter: 'problem',
			title: 'A jellyfish has no brain. How does it sting so precisely?',
			body: [
				'Brush a jellyfish’s tentacle on a beach in Goa or Australia and it stings you within a moment. Yet it has <b>no brain</b>, only a loose net of nerve cells spread through its body.',
				'A small fish brushes one tentacle and is stung right there, at the point of touch. How can an animal with no brain aim so well? The answer lies in one remarkable cell.'
			],
			changes: ['+ a jellyfish', '+ what it lacks and what it does'],
			metrics: { phylum: '?', level: 'no brain' },
			scene: { entities: jelly() }
		},
		{
			short: 'Sponges: pores',
			chapter: 'explore',
			title: 'A sponge is a living water filter',
			body: [
				'Start with the simplest animals, the <b>sponges</b> (phylum <b>Porifera</b>, “pore-bearers”). Most live in the sea, fixed to rocks; <i>Spongilla</i> lives in fresh water. Most have no symmetry at all.',
				'Water enters through thousands of tiny <b>pores (ostia)</b> in the wall, fills a <b>central cavity (spongocoel)</b>, and leaves through a large opening at the top, the <b>osculum</b>. This flow, the <b>canal system</b>, brings in food and oxygen and carries away wastes.'
			],
			callout: {
				kind: 'tip',
				text: 'A natural bath sponge (Euspongia) is the soft skeleton of protein fibres (spongin) left after the animal has died and been cleaned.'
			},
			changes: ['− jellyfish', '+ a sponge cut in half', '+ arrows: water in and out'],
			metrics: { phylum: 'Porifera', level: 'cellular' },
			scene: { entities: sponge() }
		},
		{
			short: 'Collar cells',
			chapter: 'explore',
			title: 'Collar cells drive the flow and catch the food',
			body: [
				'The cavity and canals are lined with <b>collar cells (choanocytes)</b>. Each has a whip-like <b>flagellum</b> that beats, pulling water past, and a collar of tiny fingers that traps bits of food.',
				'The food is digested inside the cell (<b>intracellular digestion</b>). Sponge cells work side by side but do not form true tissues: this is the <b>cellular level</b> of organisation.'
			],
			changes: ['− whole sponge', '+ one collar cell, zoomed in'],
			metrics: { phylum: 'Porifera', level: 'cellular' },
			scene: { entities: collarCell() }
		},
		{
			short: 'Polyp and medusa',
			chapter: 'explore',
			title: 'Cnidarians come in two shapes',
			body: [
				'Jellyfish, corals, sea anemones and <i>Hydra</i> form the phylum <b>Cnidaria</b> (or Coelenterata). They are radial, have two germ layers and a tissue-level body, and their gut is a bag with a single opening, the mouth.',
				'They have two body forms. A <b>polyp</b> is a tube fixed at its base, mouth and tentacles facing up. A <b>medusa</b> is an umbrella that swims, mouth and tentacles hanging down. Turn a polyp upside down and flatten it, and you have a medusa.'
			],
			changes: ['− collar cell', '+ a polyp', '+ a medusa'],
			metrics: { phylum: 'Cnidaria', level: 'tissue' },
			scene: { entities: polypMedusa() }
		},
		{
			short: 'The stinging cell',
			chapter: 'derive',
			title: 'Each stinging cell fires on its own',
			body: [
				'Cnidarians are named after their <b>stinging cells</b> (<b>cnidocytes</b> or <b>cnidoblasts</b>), packed along the tentacles. Each holds a capsule with a coiled thread inside, under pressure, and a trigger hair on the outside. Switch it from ready to fired.',
				'It fires most readily when a touch comes together with the chemical taste of prey. The thread shoots out in less than a thousandth of a second. That solves the puzzle: <b>each cell is its own trigger</b>, so no brain is needed to aim. The nerve net mainly coordinates the tentacles pulling prey to the mouth.'
			],
			callout: {
				kind: 'warn',
				text: 'A box jellyfish or the Portuguese man-of-war (Physalia) can be dangerous to people. On a beach, do not touch even a stranded jellyfish: its stinging cells can still fire.'
			},
			changes: ['− polyp and medusa', '+ one stinging cell', '+ switch: ready or fired'],
			metrics: cnidocyte('ready').metrics,
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'Stinging cell',
				value: 'ready',
				options: [
					{ value: 'ready', label: 'Ready' },
					{ value: 'fired', label: 'Fired' }
				]
			},
			scene: cnidocyte('ready').scene,
			live: (v) => cnidocyte(String(v.state))
		},
		{
			short: 'Obelia',
			chapter: 'explore',
			title: 'Obelia takes turns: polyp, then medusa',
			body: [
				'Some cnidarians live as both forms, one after the other. In <i>Obelia</i>, a branching colony of polyps buds off tiny medusae, without sex. The medusae swim away and make eggs and sperm.',
				'A fertilised egg grows into a larva that settles and grows into a new polyp colony. Polyps make medusae asexually; medusae make polyps sexually. This is called <b>alternation of generations</b> (<b>metagenesis</b>).'
			],
			changes: ['− stinging cell', '+ the Obelia life cycle', '~ the medusa stage highlighted'],
			metrics: { phylum: 'Cnidaria', level: 'two body forms' },
			scene: { entities: obelia() }
		},
		{
			short: 'Comb jellies',
			chapter: 'explore',
			title: 'Comb jellies row with eight bands of cilia',
			body: [
				'<b>Ctenophora</b> (“comb-bearers”), the comb jellies or sea walnuts, look like jellyfish but are a separate phylum. All are marine, radial and two-layered, at the tissue level.',
				'Down the body run <b>eight rows of comb plates</b>, each made of fused cilia that beat to row the animal along. They have no stinging cells of their own; most catch prey with sticky cells. Many give off their own light: <b>bioluminescence</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The rainbow ripple you see on a comb jelly in daylight is not its own light. It is daylight split into colours (diffracted) by the beating comb plates. Its bioluminescence shows only in the dark.'
			},
			changes: ['− Obelia cycle', '+ a comb jelly with comb rows and tentacles'],
			metrics: { phylum: 'Ctenophora', level: 'tissue' },
			scene: { entities: combJelly() }
		},
		{
			short: 'Flatworms',
			chapter: 'explore',
			title: 'Flatworms: three layers, no cavity',
			body: [
				'<b>Platyhelminthes</b> (“flat worms”) are flattened from back to belly. They are the first phylum here with <b>bilateral symmetry</b>, <b>three germ layers</b> and a head end, and NCERT places them at the organ level. They have <b>no body cavity</b> (acoelomate).',
				'Water and wastes are removed by <b>flame cells</b>: each has a tuft of beating cilia that flickers like a candle flame under the microscope, driving fluid along tubes and out of the body. This helps control water balance (<b>osmoregulation</b>) and excretion.'
			],
			changes: [
				'− comb jelly',
				'+ a planarian with its excretory tubes',
				'+ one flame cell, zoomed in'
			],
			metrics: { phylum: 'Platyhelminthes', level: 'organ' },
			scene: { entities: flatworm() }
		},
		{
			short: 'Living inside us',
			chapter: 'explore',
			title: 'Tapeworms and flukes live inside other animals',
			body: [
				'Many flatworms are <b>parasites</b>. A <b>tapeworm</b> (<i>Taenia</i>) clings to the inside of the gut with <b>hooks and suckers</b>. Behind its tiny head grows a chain of segments that can reach several metres.',
				'It has no mouth and no gut: it <b>absorbs digested food through its body surface</b>. The <b>liver fluke</b> (<i>Fasciola</i>) lives in the bile ducts of sheep and cattle. People can pick up tapeworms from undercooked pork or beef.'
			],
			changes: ['− planarian', '+ a tapeworm head and chain', '+ a liver fluke'],
			metrics: { phylum: 'Platyhelminthes', level: 'parasites' },
			scene: { entities: parasites() }
		},
		{
			short: 'Regrowing',
			chapter: 'insight',
			title: 'Cut a planarian into pieces and each one regrows',
			body: [
				'The free-living planarian has a famous talent: <b>regeneration</b>. Cut it into pieces and, within about two weeks, each piece rebuilds a whole worm, head, eyes and all. Switch between the cut and later.',
				'It can do this because its body keeps a supply of unspecialised stem cells that can become any cell type. Researchers study planarians to understand how tissues know what to rebuild.'
			],
			changes: ['− parasites', '+ a planarian cut in three', '+ switch: cut or two weeks later'],
			metrics: regrow('cut').metrics,
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'Time',
				value: 'cut',
				options: [
					{ value: 'cut', label: 'Just cut' },
					{ value: 'later', label: 'Two weeks later' }
				]
			},
			scene: regrow('cut').scene,
			live: (v) => regrow(String(v.state))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Porifera:</b> sponges filter water in through pores (ostia), into the spongocoel and out through the osculum; collar cells drive it; cellular level.</li><li><b>Cnidaria:</b> stinging cells fire on their own trigger; polyp and medusa forms; Obelia alternates between them.</li><li><b>Ctenophora:</b> eight comb rows of cilia; many glow (bioluminescence).</li><li><b>Platyhelminthes:</b> flat, bilateral, three layers, no cavity; flame cells; tapeworms and flukes are parasites; planarians regenerate.</li></ul>',
				'Exam words: ostia, spongocoel, osculum, choanocytes, cnidoblasts, polyp, medusa, metagenesis, comb plates, flame cells, acoelomate. Cooking pork and beef thoroughly helps keep tapeworms out of your gut.'
			],
			callout: {
				kind: 'next',
				text: 'Next: an earthworm has no legs. How does it crawl?'
			},
			changes: ['− planarians', '+ the four phyla side by side'],
			metrics: { phylum: '4 phyla', level: 'cellular → organ' },
			scene: { entities: recapTable() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which way does water flow through a living sponge?',
			choices: [
				{ text: 'In through the osculum, out through the pores' },
				{
					text: 'In through the pores, through the central cavity, out through the osculum',
					correct: true
				},
				{ text: 'In and out through a mouth, like a jellyfish' }
			],
			explain:
				'Collar cells pull water in through the many small ostia; it leaves through the single large osculum at the top.'
		},
		{
			kind: 'choice',
			question: 'How can a jellyfish sting prey accurately without a brain?',
			choices: [
				{ text: 'Its eyes guide each tentacle' },
				{ text: 'It stings everything around it all the time' },
				{
					text: 'Each stinging cell has its own trigger that fires when touched by prey',
					correct: true
				},
				{ text: 'A brain hidden in its bell controls each sting' }
			],
			explain:
				'A cnidocyte fires in response to touch and chemical cues at its own trigger, so the aiming is done cell by cell.'
		},
		{
			kind: 'choice',
			question: 'A tapeworm has no mouth and no gut. How does it feed?',
			choices: [
				{ text: 'It sucks blood through its hooks' },
				{ text: 'It absorbs the host’s digested food through its body surface', correct: true },
				{ text: 'It does not feed; it lives on stored fat' },
				{ text: 'It makes its own food from sunlight' }
			],
			explain:
				'Living in food that the host has already digested, the tapeworm takes nutrients straight in across its body wall.'
		},
		{
			kind: 'choice',
			question:
				'On a sunny day you see rainbow colours rippling along a comb jelly. What causes them?',
			choices: [
				{ text: 'Daylight split into colours by its beating comb plates', correct: true },
				{ text: 'Its bioluminescence' },
				{ text: 'Venom glowing in its stinging cells' }
			],
			explain:
				'The daytime rainbow is sunlight diffracted (split into colours) by the comb plates; the comb jelly’s own light (bioluminescence) is seen in darkness.'
		}
	]
};

export default lesson;
