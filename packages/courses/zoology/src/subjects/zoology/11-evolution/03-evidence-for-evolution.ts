import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	plot,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 11, evidence-for-evolution.
 * Built from generic shapes here (the kit has none of them): the whale with
 * its pelvic bones, rock layers, the fossil-whale series, the four forelimbs
 * (bones colour-coded, simplified), early embryos (schematic) and the DNA rows.
 * The bird and butterfly are the kit's `animal`.
 * Facts: whale pelvic bones are not joined to the spine and anchor muscles of
 * the genitals (Dines et al. 2014). Half-lives: carbon-14 about 5,730 years
 * (useful to about 50,000 years); potassium-40 about 1.25 billion years.
 * Fossil whales: Pakicetus about 50 million years (Pakistan), Ambulocetus
 * about 49, Rodhocetus about 47, Basilosaurus about 40 with tiny hind legs;
 * Indohyus (about 48, Kashmir) a close relative; hippos are whales' closest
 * living relatives. Homologous forelimbs (human, cheetah, whale, bat) and
 * analogous wings (bird, butterfly) as in NCERT; octopus and mammal eyes
 * analogous (NCERT). Haeckel's 1870s drawings exaggerated similarity; von
 * Baer (NCERT). Chimpanzee Sequencing Consortium 2005: about 1.2 % of aligned
 * single bases differ (about 98.8 % identical); counting insertions and
 * deletions, about 96 % identical. Gorilla about 1.7 % (Scally et al. 2012),
 * orangutan about 3 % (orangutan genome 2011). Cytochrome c is identical in
 * humans and chimpanzees.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 22): number[] {
	const r = (rot * Math.PI) / 180;
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const px = rx * Math.cos(a);
		const py = ry * Math.sin(a);
		out.push(
			R(cx + px * Math.cos(r) - py * Math.sin(r)),
			R(cy + px * Math.sin(r) + py * Math.cos(r))
		);
	}
	return out;
}

// ── The whale ───────────────────────────────────────────────────────────────
/** A whale facing right, about 630 × 130, scaled by k about (x0, y0). */
function whale(
	p: string,
	x0: number,
	y0: number,
	k: number,
	pelvis: 'q' | 'label' | 'plain'
): Entities {
	const T = (pts: number[]) =>
		pts.map((v, i) => R(i % 2 === 0 ? x0 + (v - 385) * k : y0 + (v - 205) * k));
	const out: Entities = {
		[`${p}body`]: polygon(
			T([
				40, 199, 90, 196, 130, 200, 250, 170, 420, 140, 590, 145, 680, 180, 700, 205, 680, 225, 560,
				262, 380, 270, 250, 252, 130, 212, 90, 214, 40, 211
			]),
			{
				tone: 'blue',
				fill: 0.15,
				width: 2
			}
		),
		[`${p}eye`]: circle(R(x0 + (640 - 385) * k), R(y0 + (198 - 205) * k), R(4 * k), {
			tone: 'ink',
			filled: true
		}),
		[`${p}spine`]: polygon(T([130, 206, 250, 182, 420, 168, 600, 176]), {
			open: true,
			tone: 'muted',
			width: 3,
			dashed: true
		}),
		[`${p}fin`]: polygon(T([560, 245, 590, 250, 545, 290, 535, 288]), {
			tone: 'blue',
			fill: 0.3,
			width: 1.5
		}),
		[`${p}hip`]: polygon(T(ell(300, 238, 24, 5, -15)), { tone: 'accent', fill: 0.8, width: 2 })
	};
	if (pelvis === 'q')
		out[`${p}q`] = text(R(x0 + (300 - 385) * k), R(y0 + (300 - 205) * k), '?', {
			size: 30,
			tone: 'unknown'
		});
	if (pelvis === 'label') {
		out[`${p}pl`] = segment(
			R(x0 + (300 - 385) * k),
			R(y0 + (244 - 205) * k),
			R(x0 + (330 - 385) * k),
			R(y0 + (330 - 205) * k),
			{ tone: 'accent', width: 1.5 }
		);
		out[`${p}pt`] = text(
			R(x0 + (330 - 385) * k),
			R(y0 + (348 - 205) * k),
			'hip bones, not joined to the spine',
			{ size: 15, tone: 'accent' }
		);
	}
	return out;
}

function opening(): Entities {
	return {
		...whale('w', 385, 205, 1, 'q'),
		sl: text(500, 120, 'backbone', { size: 15, bold: false, tone: 'muted' }),
		t: text(400, 380, 'Inside many whales: two small hip bones', { size: 18 }),
		t2: text(400, 410, 'but no back legs. Why?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: rock layers ─────────────────────────────────────────────────────
function strata(): Entities {
	const tones: Tone[] = ['given', 'muted', 'accent', 'teal', 'muted'];
	const out: Entities = {};
	tones.forEach((t, i) => {
		out[`L${i}`] = rect(60, 60 + i * 70, 380, 70, { tone: t, fill: 0.1 + i * 0.04, width: 1.5 });
	});
	// fossils: mammal-like bone, fish, shell, trilobite
	out.f0 = polygon([150, 92, 200, 88, 205, 96, 155, 100], { tone: 'ink', fill: 0.4, width: 1.5 });
	out.f1 = polygon([260, 165, 300, 150, 330, 165, 300, 180, 260, 165, 245, 152, 245, 178], {
		tone: 'ink',
		fill: 0.3,
		width: 1.5
	});
	out.f2 = circle(160, 235, 16, { tone: 'ink' });
	out.f2b = circle(160, 235, 8, { tone: 'ink' });
	out.f3 = polygon(ell(310, 310, 30, 18), { tone: 'ink', fill: 0.3, width: 1.5 });
	out.f3b = segment(310, 292, 310, 328, { tone: 'ink', width: 1.5 });
	out.f3c = segment(282, 304, 338, 304, { tone: 'ink', width: 1 });
	out.f3d = segment(282, 316, 338, 316, { tone: 'ink', width: 1 });
	out.old = segment(470, 70, 470, 400, { arrow: 'end', width: 2.5, tone: 'accent' });
	out.oldT = text(490, 70, 'younger', { size: 16, anchor: 'start' });
	out.oldB = text(490, 400, 'older', { size: 16, anchor: 'start' });
	out.k1 = text(640, 160, 'Lower layers formed', { size: 16 });
	out.k2 = text(640, 186, 'first, so are older', { size: 16 });
	out.k3 = text(640, 212, '(unless the rock was folded)', { size: 15, bold: false, tone: 'muted' });
	out.k4 = text(640, 290, 'Most bodies rot away;', { size: 16, bold: false });
	out.k5 = text(640, 316, 'hard parts buried quickly', { size: 16, bold: false });
	out.k6 = text(640, 342, 'can become fossils', { size: 16, bold: false });
	return out;
}

// ── Step 3: radiometric dating (slider) ─────────────────────────────────────
const DF: Frame = { x: 90, y: 60, w: 330, h: 280, xmin: 0, xmax: 4, ymin: 0, ymax: 100 };

function dating(n: number) {
	const left = 100 * Math.pow(0.5, n);
	const out: Entities = {
		ax: axes(DF, { xstep: 1, ystep: 25, xlabel: 'half-lives', ylabel: '% left' }),
		cv: plot(
			DF,
			Array.from({ length: 41 }, (_, i) => [i / 10, 100 * Math.pow(0.5, i / 10)]).flat(),
			{ tone: 'unknown', width: 2.5 }
		),
		pt: plot(DF, [], { dots: [n, R(left)], tone: 'accent' })
	};
	const shown = Math.round((32 * left) / 100);
	for (let i = 0; i < 32; i++) {
		const c = i % 8;
		const r = Math.floor(i / 8);
		out[`a${i}`] = rect(490 + c * 34, 80 + r * 34, 26, 26, {
			tone: i < shown ? 'unknown' : 'given',
			fill: i < shown ? 0.6 : 0.25,
			width: 1
		});
	}
	out.l1 = text(626, 245, `parent atoms left: ${shown} of 32`, { size: 16, tone: 'unknown' });
	out.l2 = text(626, 300, 'carbon-14: half-life ≈ 5,730 years', { size: 15, bold: false });
	out.l3 = text(626, 326, '(only to ≈ 50,000 years)', { size: 15, bold: false });
	out.l4 = text(626, 362, 'potassium-40: ≈ 1.25 billion years', { size: 15, bold: false });
	out.l5 = text(626, 388, '(volcanic ash above and below)', { size: 15, bold: false });
	return { scene: { entities: out }, metrics: { left: `${R(left)} %`, chimp: '?' } };
}

// ── Step 4: walking whales ──────────────────────────────────────────────────
/** A simplified mammal facing right: body length L, leg length g (0 = none), flukes. */
function beast(
	p: string,
	x: number,
	y: number,
	L: number,
	g: number,
	fluke: boolean,
	front: number
): Entities {
	const out: Entities = {
		[`${p}b`]: polygon(ell(x, y, L / 2, 14), { tone: 'blue', fill: 0.2, width: 2 }),
		[`${p}h`]: polygon(ell(x + L / 2 + 10, y - 2, 16, 8), { tone: 'blue', fill: 0.2, width: 2 }),
		[`${p}t`]: polygon(
			fluke
				? [x - L / 2, y, x - L / 2 - 24, y - 4, x - L / 2 - 24, y + 4]
				: [x - L / 2, y, x - L / 2 - 22, y + 10],
			{
				open: !fluke,
				tone: 'blue',
				fill: fluke ? 0.3 : 0,
				width: 2
			}
		),
		[`${p}fl`]: segment(x + L / 3, y + 10, x + L / 3 + (front < 20 ? 8 : 0), y + 10 + front, {
			tone: 'blue',
			width: 4
		})
	};
	if (g > 0)
		out[`${p}hl`] = segment(x - L / 3, y + 10, x - L / 3, y + 10 + g, {
			tone: 'accent',
			width: g < 10 ? 3 : 4
		});
	return out;
}

function walkingWhales(): Entities {
	const sp: [string, string, number, number, boolean, number][] = [
		['Pakicetus', '≈ 50', 60, 30, false, 30],
		['Ambulocetus', '≈ 49', 80, 26, false, 24],
		['Rodhocetus', '≈ 47', 90, 18, false, 16],
		['Basilosaurus', '≈ 40', 120, 6, true, 12],
		['whale today', 'now', 110, 0, true, 12]
	];
	const out: Entities = {
		ax: segment(40, 330, 770, 330, { arrow: 'end', width: 2, tone: 'muted' }),
		axl: text(400, 410, 'million years ago (approximate)', { size: 15, bold: false })
	};
	sp.forEach(([name, age, L, g, fl, fr], i) => {
		const x = 95 + i * 150;
		Object.assign(out, beast(`s${i}`, x, 200, L, g, fl, fr));
		out[`n${i}`] = text(x, 120, name, { size: 15, tone: 'ink' });
		out[`a${i}`] = text(x, 360, age, { size: 16, tone: 'accent' });
	});
	out.k = text(400, 80, 'hind legs (orange) shrink as the body becomes a swimmer', {
		size: 16,
		tone: 'accent'
	});
	return out;
}

// ── Step 5: homologous forelimbs ────────────────────────────────────────────
interface LimbSpec {
	hum: number;
	humW: number;
	ra: number;
	raW: number;
	sep: number;
	digits: [number, number][];
}

const LIMBS: Record<string, LimbSpec> = {
	human: {
		hum: 100,
		humW: 9,
		ra: 85,
		raW: 5,
		sep: 6,
		digits: [
			[-40, 40],
			[-12, 60],
			[0, 66],
			[12, 60],
			[24, 50]
		]
	},
	cheetah: {
		hum: 85,
		humW: 9,
		ra: 100,
		raW: 5,
		sep: 4,
		digits: [
			[-20, 16],
			[-8, 38],
			[-2, 40],
			[4, 40],
			[10, 36]
		]
	},
	whale: {
		hum: 40,
		humW: 16,
		ra: 45,
		raW: 10,
		sep: 9,
		digits: [
			[-14, 60],
			[-5, 110],
			[3, 120],
			[11, 95],
			[18, 60]
		]
	},
	bat: {
		hum: 65,
		humW: 7,
		ra: 115,
		raW: 4,
		sep: 3,
		digits: [
			[-50, 16],
			[-22, 80],
			[0, 105],
			[25, 100],
			[50, 85]
		]
	}
};

function limb(
	p: string,
	x: number,
	top: number,
	kind: keyof typeof LIMBS,
	legend: boolean
): Entities {
	const s = LIMBS[kind]!;
	const y1 = top + s.hum;
	const y2 = y1 + s.ra;
	const cy = y2 + 9;
	const out: Entities = {};
	const tips: number[] = [];
	s.digits.forEach(([a, L], i) => {
		const r = (a * Math.PI) / 180;
		const sx = x + (i - 2) * 5;
		const ex = R(sx + Math.sin(r) * L);
		const ey = R(cy + 8 + Math.cos(r) * L);
		tips.push(ex, ey);
		out[`${p}d${i}`] = segment(sx, cy + 8, ex, ey, {
			tone: 'unknown',
			width: kind === 'whale' ? 5 : 3.5
		});
	});
	if (kind === 'whale')
		out[`${p}skin`] = polygon(ell(x, cy + 45, 44, 85), { tone: 'blue', fill: 0.08, width: 1.5 });
	if (kind === 'bat')
		out[`${p}skin`] = polygon([x + 6, top + 10, ...tips.slice(2), x + 6, y1], {
			tone: 'muted',
			fill: 0.12,
			width: 1
		});
	out[`${p}h`] = segment(x, top, x, y1, { tone: 'given', width: s.humW });
	out[`${p}r`] = segment(x - s.sep, y1 + 4, x - s.sep, y2, { tone: 'blue', width: s.raW });
	out[`${p}u`] = segment(x + s.sep, y1 + 4, x + s.sep, kind === 'bat' ? y1 + 30 : y2, {
		tone: 'blue',
		width: s.raW
	});
	[-8, 0, 8].forEach((dx, i) => {
		out[`${p}c${i}`] = circle(x + dx, cy, 4.5, { tone: 'result', filled: true });
	});
	if (!legend) return out;
	return out;
}

function forelimbs(): Entities {
	const out: Entities = {
		...limb('hu', 110, 50, 'human', true),
		...limb('ch', 300, 50, 'cheetah', true),
		...limb('wh', 490, 50, 'whale', true),
		...limb('bt', 650, 50, 'bat', true),
		nh: text(110, 362, 'human: grasp', { size: 16 }),
		nc: text(300, 362, 'cheetah: run', { size: 16 }),
		nw: text(490, 362, 'whale: swim', { size: 16 }),
		nb: text(650, 362, 'bat: fly', { size: 16 })
	};
	const leg: [string, Tone, string][] = [
		['k1', 'given', 'upper-arm bone'],
		['k2', 'blue', 'radius and ulna'],
		['k3', 'result', 'wrist bones'],
		['k4', 'unknown', 'hand and finger bones']
	];
	leg.forEach(([id, t, name], i) => {
		const x = [30, 210, 395, 560][i]!;
		out[`${id}s`] = rect(x, 394, 16, 16, { tone: t, fill: 0.8, width: 1 });
		out[`${id}t`] = text(x + 24, 402, name, { size: 15, anchor: 'start', bold: false });
	});
	return out;
}

// ── Step 6: analogous wings ─────────────────────────────────────────────────
function analogous(): Entities {
	return {
		b: animal(210, 170, 'bird', { s: 1.2 }),
		f: animal(590, 170, 'butterfly', { s: 1.2 }),
		bt: text(210, 280, 'bird wing', { size: 18, tone: 'blue' }),
		bt2: text(210, 310, 'arm bones + feathers', { size: 16, bold: false }),
		ft: text(590, 280, 'butterfly wing', { size: 18, tone: 'accent' }),
		ft2: text(590, 310, 'thin sheets of cuticle, no bones', { size: 16, bold: false }),
		k: text(400, 380, 'same job, different build: analogous', { size: 18, tone: 'result' }),
		k2: text(400, 410, 'separate origins (convergent evolution)', { size: 16, bold: false })
	};
}

// ── Step 7: vestigial structures ────────────────────────────────────────────
function vestigial(): Entities {
	return {
		...whale('w', 400, 110, 0.6, 'plain'),
		t: table(
			40,
			205,
			[
				['Animal', 'Reduced part', 'In its relatives'],
				['Whale', 'small hip bones', 'hips that carry hind legs'],
				['Python', 'tiny hip bones and claw-like spurs', 'hind legs'],
				['Human', 'tailbone (coccyx)', 'a tail'],
				['Human', 'ear-moving muscles, weak in most people', 'ears that turn to sounds']
			],
			{ colW: [110, 330, 280], rowH: 42, header: true, size: 15 }
		)
	};
}

// ── Step 8: embryos ─────────────────────────────────────────────────────────
function embryo(p: string, x: number, y: number, tone: Tone): Entities {
	const out: Entities = {
		[`${p}body`]: polygon(
			[
				x + 6,
				y - 30,
				x + 30,
				y + 2,
				x + 30,
				y + 40,
				x + 8,
				y + 66,
				x - 20,
				y + 70,
				x - 38,
				y + 56,
				x - 42,
				y + 40
			],
			{
				open: true,
				tone,
				width: 22
			}
		),
		[`${p}head`]: circle(x - 8, y - 44, 26, { tone, filled: true }),
		[`${p}eye`]: circle(x - 18, y - 48, 5, { tone: 'ink', filled: true })
	};
	[0, 1, 2].forEach((i) => {
		out[`${p}a${i}`] = segment(x - 6 + i * 6, y - 18 + i * 10, x + 12 + i * 6, y - 22 + i * 10, {
			tone: 'ink',
			width: 2
		});
	});
	return out;
}

function embryos(): Entities {
	return {
		...embryo('e1', 150, 180, 'blue'),
		...embryo('e2', 400, 180, 'given'),
		...embryo('e3', 650, 180, 'error'),
		n1: text(150, 290, 'fish', { size: 17 }),
		n2: text(400, 290, 'chicken', { size: 17 }),
		n3: text(650, 290, 'human', { size: 17 }),
		pa: segment(445, 150, 420, 170, { tone: 'muted', width: 1.5 }),
		pat: text(530, 120, 'pharyngeal arches', { size: 15, tone: 'ink' }),
		ta: segment(340, 245, 360, 238, { tone: 'muted', width: 1.5 }),
		tat: text(280, 250, 'tail', { size: 15 }),
		k: text(400, 350, 'early embryos, drawn schematically and not to scale', {
			size: 15,
			bold: false,
			tone: 'muted'
		}),
		k2: text(400, 390, 'shared early features point to a shared ancestor', {
			size: 17,
			tone: 'result'
		})
	};
}

// ── Step 9: DNA ─────────────────────────────────────────────────────────────
function dnaRows(): Entities {
	const hu = 'ATGGCTACCGTAGCAT'.split('');
	const ch = 'ATGGCTACTGTAGCAT'.split('');
	const out: Entities = {
		hl: text(40, 70, 'human', { size: 15, anchor: 'start' }),
		cl: text(40, 110, 'chimp', { size: 15, anchor: 'start' })
	};
	hu.forEach((b, i) => {
		const x = 140 + i * 32;
		const diff = b !== ch[i];
		out[`h${i}`] = text(x, 70, b, { size: 17, tone: diff ? 'error' : 'ink' });
		out[`c${i}`] = text(x, 110, ch[i]!, { size: 17, tone: diff ? 'error' : 'ink' });
		if (diff) out.ring = rect(x - 13, 50, 26, 80, { tone: 'error', fill: 0.1, width: 1.5 });
	});
	const bars: [string, number, string][] = [
		['chimpanzee', 1.2, '≈ 1.2 %'],
		['gorilla', 1.7, '≈ 1.7 %'],
		['orangutan', 3.1, '≈ 3 %']
	];
	out.bt = text(400, 190, 'share of DNA letters that differ from ours (lined-up DNA)', {
		size: 16
	});
	bars.forEach(([n, v, l], i) => {
		const y = 230 + i * 50;
		out[`bn${i}`] = text(200, y + 14, n, { size: 16, anchor: 'end' });
		out[`bb${i}`] = rect(215, y, R(v * 120), 28, { tone: 'unknown', fill: 0.5, width: 1.5 });
		out[`bl${i}`] = text(R(225 + v * 120), y + 14, l, {
			size: 16,
			anchor: 'start',
			tone: 'unknown'
		});
	});
	out.k = text(400, 410, 'closer relatives, fewer differences: the same tree the bones give', {
		size: 16,
		tone: 'result'
	});
	return out;
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...whale('w', 400, 95, 0.55, 'plain'),
		t: table(
			60,
			175,
			[
				['Evidence', 'What it shows'],
				['Fossils, dated by radioactive decay', 'a sequence of forms over time'],
				['Homologous organs', 'one ancestor, different uses'],
				['Analogous organs', 'different origins, same use'],
				['Vestigial structures', 'leftovers from ancestors'],
				['DNA and proteins', 'how closely species are related']
			],
			{ colW: [330, 350], rowH: 40, header: true, size: 15 }
		)
	};
}

const lesson: LessonInput = {
	id: 'evidence-for-evolution',
	title: 'How we know: fossils, bones and DNA',
	summary:
		'Why would a whale carry hip bones it cannot use? Fossils, matching bones, embryos and DNA all point the same way: living things share ancestors.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['darwin-and-natural-selection', 'chordates'],
	metrics: [
		{ key: 'left', label: 'Parent atoms left' },
		{ key: 'chimp', label: 'Human–chimp DNA difference' }
	],
	goals: [
		{ text: 'Explain how fossils are found in order and dated', step: 3 },
		{ text: 'Tell homologous organs from analogous organs', step: 6 },
		{ text: 'Give examples of vestigial structures and what they show', step: 7 },
		{ text: 'Explain what DNA comparisons show about relatedness', step: 9 }
	],
	steps: [
		{
			short: 'Whale hips',
			chapter: 'problem',
			title: 'Why does a whale have hip bones?',
			body: [
				'Whales have no back legs. Yet inside many whales, near the tail end of the belly, sit two small rod-shaped hip bones, floating in muscle and not joined to the backbone.',
				'In you, the hip bones carry your legs. <b>Why would a legless swimmer have them?</b>'
			],
			changes: ['+ a whale with its backbone', '+ two small hip bones, with a “?”'],
			metrics: { left: '?', chimp: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Rock layers',
			chapter: 'explore',
			title: 'Fossils lie in order, oldest at the bottom',
			body: [
				'A <b>fossil</b> is the remains or trace of a living thing preserved in rock. Most bodies rot away; hard parts such as bones, shells and teeth buried quickly in mud or sand sometimes turn to stone.',
				'Layers of sediment pile up over time, so in undisturbed rock the deeper layers are older. Different layers hold different fossils, and simpler forms of a group usually appear in older layers than more specialised ones.'
			],
			changes: ['− the whale', '+ five rock layers with fossils', '+ an arrow: younger to older'],
			metrics: { left: '?', chimp: '?' },
			scene: { entities: strata() }
		},
		{
			short: 'Dating rocks',
			chapter: 'technique',
			title: 'Radioactive clocks give the ages in years',
			body: [
				'Some atoms are radioactive: they change into other atoms at a steady rate. In one <b>half-life</b>, half of them change. Drag through the half-lives and watch the parent atoms run down.',
				'Measure how much parent is left, and you know how long the clock has run. Carbon-14 dates remains up to about 50,000 years old. For older fossils, geologists date volcanic ash layers above and below them, using slower clocks such as potassium-40.'
			],
			changes: [
				'− the rock layers',
				'+ a decay curve',
				'+ 32 atoms that change one half at a time',
				'+ a slider: half-lives passed'
			],
			metrics: dating(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Half-lives passed', min: 0, max: 4, step: 1, value: 0 }]
			},
			scene: dating(0).scene,
			live: (v) => dating(Number(v.n) || 0)
		},
		{
			short: 'Walking whales',
			chapter: 'prove',
			title: 'Fossils of whales with legs',
			body: [
				'Rocks about 50 million years old in Pakistan hold <i>Pakicetus</i>, a four-legged mammal that lived on land and in shallow water, whose ear bones have the thickened shape typical of whales. Later fossils show legs shrinking as the body became a swimmer, down to <i>Basilosaurus</i>, about 40 million years old, a fully aquatic whale with tiny back legs.',
				'<i>Indohyus</i>, a small deer-like animal from Kashmir about 48 million years old, is one of the closest known relatives of the whales. DNA agrees: the closest living relatives of whales are hippos. The whale’s hip bones are what is left of its ancestors’ hips.'
			],
			changes: ['− the clock', '+ five animals in time order: hind legs shrink to nothing'],
			metrics: { left: '50 % per half-life', chimp: '?' },
			scene: { entities: walkingWhales() }
		},
		{
			short: 'Same bones',
			chapter: 'explore',
			title: 'Homologous organs: one plan, many jobs',
			body: [
				'A human arm grasps, a cheetah’s leg runs, a whale’s flipper steers and a bat’s wing flies. Inside, the same bones appear in the same order: one upper-arm bone, then the <b>radius and ulna</b>, then wrist bones, then hand and finger bones.',
				'Organs built on the same plan but used for different jobs are <b>homologous organs</b>. They are what you expect if all four inherited the limb from one ancestor and it was modified in different directions (<b>divergent evolution</b>).'
			],
			callout: {
				kind: 'concept',
				text: 'Bones are simplified here: the colours show matching bones, not their exact shapes.'
			},
			changes: ['− the fossil whales', '+ four forelimbs with matching bones in matching colours'],
			metrics: { left: '50 % per half-life', chimp: '?' },
			scene: { entities: forelimbs() }
		},
		{
			short: 'Same job',
			chapter: 'explore',
			title: 'Analogous organs: same job, different build',
			body: [
				'A bird’s wing and a butterfly’s wing both fly, but they are built in completely different ways: the bird’s from arm bones, muscle and feathers, the butterfly’s from thin sheets of cuticle with no bones at all.',
				'Organs that do the same job but have different structures and origins are <b>analogous organs</b>. Similar ways of life favoured similar solutions separately: <b>convergent evolution</b>. The eyes of an octopus and of a mammal are another example.'
			],
			callout: {
				kind: 'warn',
				text: 'Likeness alone does not prove close kinship. Homologous organs point to a shared ancestor; analogous ones do not.'
			},
			changes: ['− the four limbs', '+ a bird and a butterfly, wings compared'],
			metrics: { left: '50 % per half-life', chimp: '?' },
			scene: { entities: analogous() }
		},
		{
			short: 'Leftovers',
			chapter: 'explore',
			title: 'Vestigial structures: leftovers from ancestors',
			body: [
				'The whale’s hip bones are a <b>vestigial structure</b>: a part much reduced from what it is in related animals. Pythons have tiny hip bones and claw-like spurs where their ancestors had back legs. You have a tailbone (the coccyx), the remains of a tail.',
				'Vestigial does not always mean useless. A whale’s hip bones anchor muscles of its genitals; your tailbone anchors muscles too. What marks them is that they are small and simple compared with the same part in relatives.'
			],
			changes: ['− the wings', '~ the whale, smaller', '+ a table of reduced parts'],
			metrics: { left: '50 % per half-life', chimp: '?' },
			scene: { entities: vestigial() }
		},
		{
			short: 'Embryos',
			chapter: 'explore',
			title: 'Embryos share early features',
			body: [
				'Early embryos of a fish, a chicken and a human all have a row of grooves and ridges in the neck region, the <b>pharyngeal arches</b>, and a tail. In fish these become gill supports; in humans they become parts of the jaw, ear and throat.',
				'Shared early stages fit the idea that vertebrates inherited one way of building a body and then changed it.'
			],
			callout: {
				kind: 'warn',
				text: 'Ernst Haeckel’s famous drawings of the 1870s made embryos look more alike than they are, and his claim that embryos replay adult ancestors is rejected. Karl Ernst von Baer had already shown that embryos resemble the embryos of other animals, not their adults.'
			},
			changes: ['− the table', '+ three early embryos with pharyngeal arches and tails'],
			metrics: { left: '50 % per half-life', chimp: '?' },
			scene: { entities: embryos() }
		},
		{
			short: 'DNA',
			chapter: 'prove',
			title: 'DNA: the strongest evidence of all',
			body: [
				'DNA is copied from parent to young with small changes, so the longer two species have been separate, the more differences build up. Lined up letter by letter, human and chimpanzee DNA differ at about <b>1.2 %</b> of positions (about 98.8 % alike). Counting stretches that one species has and the other lacks, they are about 96 % alike.',
				'The protein cytochrome c is identical in humans and chimpanzees. Gorillas and orangutans differ from us more, in the same order that the bones suggest. DNA, fossils and anatomy give the same family tree.'
			],
			changes: [
				'− the embryos',
				'+ a stretch of human and chimp DNA with one difference',
				'+ bars: differences from three great apes'
			],
			metrics: { left: '50 % per half-life', chimp: '≈ 1.2 %' },
			scene: { entities: dnaRows() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Fossils</b> lie in order in rock layers and are dated by <b>radioactive decay</b> (half-lives).</li><li>Fossil whales show legs shrinking over about 10 million years.</li><li><b>Homologous organs</b>: same plan, different jobs (human arm, cheetah leg, whale flipper, bat wing): <b>divergent evolution</b>.</li><li><b>Analogous organs</b>: same job, different origin (bird and butterfly wings): <b>convergent evolution</b>.</li><li><b>Vestigial structures</b> are reduced remains (whale hip bones, human tailbone).</li><li>Embryos share early features; Haeckel exaggerated them.</li><li>Human and chimpanzee DNA differ at about 1.2 % of lined-up positions.</li></ul>',
				'Many independent lines of evidence point to the same conclusion; that is why biologists treat common ancestry as firmly established.'
			],
			callout: {
				kind: 'next',
				text: 'Next: evolution you can watch in a lifetime: superbugs and resistant mosquitoes.'
			},
			changes: ['− the DNA', '+ a table of the five kinds of evidence'],
			metrics: { left: '50 % per half-life', chimp: '≈ 1.2 %' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A seal’s flipper and your arm contain the same set of bones. These organs are:',
			choices: [
				{ text: 'analogous, because both are used for movement' },
				{
					text: 'homologous, because they share a plan inherited from a common ancestor',
					correct: true
				},
				{ text: 'vestigial, because the seal no longer walks' },
				{ text: 'unrelated, because they do different jobs' }
			],
			explain: 'Same bones in the same order, used differently, is the mark of homologous organs.'
		},
		{
			kind: 'choice',
			question: 'Which pair are analogous organs?',
			choices: [
				{ text: 'A bat’s wing and a human arm' },
				{ text: 'A whale’s flipper and a cheetah’s front leg' },
				{ text: 'A housefly’s wing and a sparrow’s wing', correct: true },
				{ text: 'A human tailbone and a monkey’s tail' }
			],
			explain:
				'Insect and bird wings do the same job but are built differently and evolved separately.'
		},
		{
			kind: 'number',
			question:
				'A rock sample started with 1,000 radioactive parent atoms. How many are left after 3 half-lives?',
			answer: 125,
			unit: 'atoms',
			explain: 'Each half-life halves the number: 1,000 → 500 → 250 → 125.'
		},
		{
			kind: 'choice',
			question:
				'A friend says, “The whale’s hip bones prove it is useless leftover junk.” What is the better statement?',
			choices: [
				{
					text: 'The bones are much reduced compared with hips in relatives, which points to legged ancestors',
					correct: true
				},
				{ text: 'Whales are growing legs back, so the bones are new' },
				{ text: 'The bones prove whales came from fish' },
				{ text: 'Vestigial structures always have no use at all' }
			],
			explain:
				'Vestigial means reduced compared with relatives; whale hip bones still anchor some muscles, and their small size reflects legged ancestors.'
		}
	]
};

export default lesson;
