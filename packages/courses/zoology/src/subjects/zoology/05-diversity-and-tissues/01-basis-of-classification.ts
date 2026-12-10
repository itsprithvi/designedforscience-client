import type { Entity } from '@dfs/engine';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 05, `basis-of-classification`.
 * Facts: NCERT Class 11 ch. 4 (Animal Kingdom) §4.1: levels of organisation
 * (cellular: sponges; tissue: coelenterates, ctenophores; organ: flatworms
 * "and other higher phyla"; organ system: annelids, arthropods, molluscs,
 * echinoderms, chordates); diploblastic (ectoderm + endoderm with
 * undifferentiated mesoglea: coelenterates) and triploblastic (flatworms to
 * chordates); acoelomate (flatworms), pseudocoelomate (aschelminthes:
 * mesoderm as scattered pouches, cavity not lined all round), coelomate
 * (annelids, molluscs, arthropods, echinoderms, hemichordates, chordates);
 * metameric segmentation in the earthworm; the notochord, a mesoderm-derived
 * rod on the dorsal side in the embryo. Campbell ch. 32.
 * Pictures built from generic shapes: worm outlines, level-of-organisation
 * icons, germ-layer and body-cavity cross-sections, a segmented worm in
 * long section, a chordate outline, and the classification flowchart.
 */

type Entities = Record<string, Entity>;
type Tone = 'ink' | 'muted' | 'given' | 'unknown' | 'result' | 'error' | 'accent' | 'blue' | 'teal';

const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

const r1 = (v: number) => Math.round(v * 10) / 10;

/** Ellipse as a closed polygon. */
function ell(cx: number, cy: number, rx: number, ry = rx, n = 32): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return out;
}

/** A long worm body with rounded ends (capsule), head on the right. */
function capsule(cx: number, cy: number, len: number, h: number): number[] {
	const r = h / 2;
	const out: number[] = [];
	const x0 = cx - len / 2 + r;
	const x1 = cx + len / 2 - r;
	for (let i = 0; i <= 10; i++) {
		const a = -Math.PI / 2 + (i / 10) * Math.PI;
		out.push(r1(x1 + r * Math.cos(a)), r1(cy + r * Math.sin(a)));
	}
	for (let i = 0; i <= 10; i++) {
		const a = Math.PI / 2 + (i / 10) * Math.PI;
		out.push(r1(x0 + r * Math.cos(a)), r1(cy + r * Math.sin(a)));
	}
	return out;
}

/** A smooth body tapering to a point at both ends (a roundworm). */
function spindle(cx: number, cy: number, len: number, h: number): number[] {
	const top: number[] = [];
	const bot: number[] = [];
	const n = 20;
	for (let i = 0; i <= n; i++) {
		const t = i / n;
		const x = cx - len / 2 + t * len;
		const half = (h / 2) * Math.pow(Math.sin(Math.PI * t), 0.5);
		top.push(r1(x), r1(cy - half));
		bot.unshift(r1(cy + half));
		bot.unshift(r1(x));
	}
	return [...top, ...bot];
}

/** Earthworm: a ringed capsule with the saddle-like band (clitellum). */
function earthworm(p: string, cx: number, cy: number, len = 300, h = 34): Entities {
	const out: Entities = {
		[`${p}body`]: polygon(capsule(cx, cy, len, h), { tone: 'accent', fill: 0.3, width: 2 }),
		[`${p}band`]: rect(cx + len / 2 - 95, cy - h / 2, 30, h, {
			tone: 'accent',
			fill: 0.45,
			width: 0
		})
	};
	const n = Math.floor((len - h) / 14);
	for (let i = 1; i < n; i++) {
		const x = cx - len / 2 + h / 2 + i * 14;
		out[`${p}r${i}`] = segment(r1(x), cy - h / 2 + 3, r1(x), cy + h / 2 - 3, {
			width: 1,
			tone: 'accent'
		});
	}
	return out;
}

function roundworm(p: string, cx: number, cy: number, len = 300, h = 30): Entities {
	return {
		[`${p}body`]: polygon(spindle(cx, cy, len, h), { tone: 'given', fill: 0.35, width: 2 })
	};
}

// ── Step 1: two worms ───────────────────────────────────────────────────────
function twoWorms(): Entities {
	return {
		...earthworm('e', 210, 170),
		...roundworm('r', 590, 170),
		eL: T(210, 230, 'earthworm', 18),
		eP: T(210, 256, 'phylum Annelida', 16, { bold: false, tone: 'accent' }),
		rL: T(590, 230, 'roundworm (Ascaris)', 18),
		rP: T(590, 256, 'phylum Nematoda', 16, { bold: false, tone: 'given' }),
		q: T(400, 330, '?', 48, { tone: 'unknown' }),
		cap: T(400, 395, 'Long, soft, legless, about the same size. Why two different phyla?', 16, {
			bold: false
		})
	};
}

// ── Step 2: levels of organisation ──────────────────────────────────────────
function levels(): Entities {
	const out: Entities = {};
	const xs = [115, 305, 495, 685];
	const titles = ['cellular', 'tissue', 'organ', 'organ system'];
	const ex = ['sponges', 'jellyfish, comb jellies', 'flatworms', 'earthworms to you'];
	xs.forEach((x, i) => {
		out[`t${i}`] = T(x, 70, titles[i]!, 18);
		out[`x${i}`] = T(x, 320, ex[i]!, 15, { bold: false });
		if (i < 3) out[`a${i}`] = arrow(x + 70, 190, x + 120, 190, 'muted', 2);
	});
	// cellular: loose cells, each working alone
	[
		[-40, -40],
		[10, -55],
		[45, -20],
		[-30, 10],
		[25, 30],
		[-5, 55],
		[-50, 50]
	].forEach(([dx, dy], i) => {
		out[`c${i}`] = circle(xs[0]! + dx!, 190 + dy!, 13, { tone: 'teal', filled: true });
	});
	// tissue: a sheet of similar cells
	for (let i = 0; i < 5; i++)
		for (let j = 0; j < 2; j++)
			out[`s${i}${j}`] = rect(xs[1]! - 60 + i * 24, 160 + j * 30, 24, 30, {
				tone: 'teal',
				fill: 0.25,
				width: 1.5
			});
	// organ: layers of tissue round a space
	out.o1 = polygon(ell(xs[2]!, 190, 62, 50), { tone: 'accent', fill: 0.25, width: 2 });
	out.o2 = polygon(ell(xs[2]!, 190, 40, 30), { tone: 'teal', fill: 0.3, width: 2 });
	out.o3 = polygon(ell(xs[2]!, 190, 18, 13), { tone: 'given', fill: 0.4, width: 2 });
	// organ system: a gut tube, mouth to anus, with organs along it
	out.g1 = polygon([620, 150, 660, 160, 700, 150, 740, 160], {
		open: true,
		width: 6,
		tone: 'given'
	});
	out.g2 = polygon(ell(690, 205, 26, 22), { tone: 'given', fill: 0.35, width: 2 });
	out.g3 = segment(740, 160, 712, 192, { width: 6, tone: 'given' });
	out.g4 = polygon([668, 218, 650, 250, 690, 262, 730, 250], {
		open: true,
		width: 6,
		tone: 'given'
	});
	out.n1 = T(115, 360, 'cells share the work', 15, { bold: false, tone: 'muted' });
	out.n2 = T(305, 360, 'cells form tissues', 15, { bold: false, tone: 'muted' });
	out.n3 = T(495, 360, 'tissues form organs', 15, { bold: false, tone: 'muted' });
	out.n4 = T(685, 360, 'organs work as systems', 15, { bold: false, tone: 'muted' });
	return out;
}

// ── Step 3: symmetry, a reminder ────────────────────────────────────────────
function symmetry(): Entities {
	const blob = [
		-55, 60, -65, 10, -45, -35, -55, -70, -15, -55, 15, -75, 35, -40, 60, -55, 52, -5, 64, 30, 35,
		62
	];
	const out: Entities = {
		sp: polygon(
			blob.map((v, i) => (i % 2 ? 190 + v : 130 + v)),
			{ tone: 'given', fill: 0.3, width: 2 }
		),
		jf: circle(400, 190, 70, { tone: 'unknown', filled: true }),
		jfm: circle(400, 190, 12, { tone: 'unknown', filled: true }),
		wm: polygon(ell(670, 190, 55, 80), { tone: 'accent', fill: 0.25, width: 2 }),
		wmEye1: circle(650, 140, 7, { tone: 'ink', filled: true }),
		wmEye2: circle(690, 140, 7, { tone: 'ink', filled: true }),
		wmCut: segment(670, 100, 670, 280, { dashed: true, width: 2, tone: 'error' }),
		l0: T(130, 300, 'asymmetrical', 17),
		l1: T(400, 300, 'radial', 17),
		l2: T(670, 300, 'bilateral', 17),
		e0: T(130, 326, 'most sponges', 15, { bold: false }),
		e1: T(400, 326, 'jellyfish, comb jellies, adult starfish', 15, { bold: false }),
		e2: T(670, 326, 'worms, insects, you', 15, { bold: false }),
		head: T(400, 395, 'A clue you know: can the body be cut into matching halves?', 17, {
			tone: 'accent'
		})
	};
	for (let i = 0; i < 4; i++) {
		const a = (i * Math.PI) / 4;
		out[`jc${i}`] = segment(
			r1(400 - 85 * Math.cos(a)),
			r1(190 - 85 * Math.sin(a)),
			r1(400 + 85 * Math.cos(a)),
			r1(190 + 85 * Math.sin(a)),
			{ dashed: true, width: 2, tone: 'error' }
		);
	}
	return out;
}

// ── Step 4: germ layers ─────────────────────────────────────────────────────
function germLayers(): Entities {
	return {
		d1: polygon(ell(220, 200, 105), { tone: 'teal', width: 12, fill: 0 }),
		d2: polygon(ell(220, 200, 80), { tone: 'muted', width: 2, fill: 0, dashed: true }),
		d3: polygon(ell(220, 200, 60), { tone: 'given', width: 12, fill: 0 }),
		dGut: T(220, 200, 'gut', 15, { bold: false }),
		dM: T(20, 255, 'jelly layer', 15, { bold: false, tone: 'muted', anchor: 'start' }),
		dMa: segment(112, 252, 156, 246, { width: 1.5, tone: 'muted' }),
		dT: T(220, 335, 'two layers: diploblastic', 17),
		dE: T(220, 362, 'jellyfish, comb jellies', 15, { bold: false }),
		t1: polygon(ell(580, 200, 105), { tone: 'teal', width: 12, fill: 0 }),
		t2: polygon(ell(580, 200, 83), { tone: 'error', width: 22, fill: 0 }),
		t3: polygon(ell(580, 200, 60), { tone: 'given', width: 12, fill: 0 }),
		tGut: T(580, 200, 'gut', 15, { bold: false }),
		tT: T(580, 335, 'three layers: triploblastic', 17),
		tE: T(580, 362, 'flatworms to you', 15, { bold: false }),
		k1: T(220, 50, 'ectoderm: outer skin', 16, { tone: 'teal' }),
		k2: T(400, 75, 'mesoderm: muscle, blood, bone', 16, { tone: 'error' }),
		k3: T(580, 50, 'endoderm: gut lining', 16, { tone: 'given' })
	};
}

// ── Step 5: three kinds of body cavity ──────────────────────────────────────
/** A body in cross-section: ectoderm ring, mesoderm, cavity, gut. */
function section(p: string, cx: number, cy: number, kind: 'none' | 'false' | 'true', r = 85) {
	const out: Entities = {};
	const inner = r - 12;
	if (kind === 'none') {
		out[`${p}m`] = polygon(ell(cx, cy, inner), { tone: 'error', fill: 0.3, width: 0 });
	} else {
		out[`${p}c`] = polygon(ell(cx, cy, inner), { tone: 'blue', fill: 0.15, width: 0 });
		out[`${p}m`] = polygon(ell(cx, cy, inner - 4), { tone: 'error', fill: 0, width: 9 });
	}
	if (kind === 'true')
		out[`${p}mg`] = polygon(ell(cx, cy, r * 0.39), { tone: 'error', fill: 0, width: 9 });
	out[`${p}e`] = polygon(ell(cx, cy, r - 4), { tone: 'teal', fill: 0, width: 9 });
	out[`${p}g`] = polygon(ell(cx, cy, r * 0.28), { tone: 'given', fill: 0.45, width: 3 });
	return out;
}

function cavities(): Entities {
	return {
		...section('a', 150, 195, 'none'),
		...section('p', 400, 195, 'false'),
		...section('c', 650, 195, 'true'),
		k1: T(160, 50, 'ectoderm', 16, { tone: 'teal' }),
		k2: T(310, 50, 'mesoderm', 16, { tone: 'error' }),
		k3: T(470, 50, 'gut', 16, { tone: 'given' }),
		k4: T(620, 50, 'fluid-filled cavity', 16, { tone: 'blue' }),
		l0: T(150, 320, 'no cavity', 17),
		l1: T(400, 320, 'false cavity', 17),
		l2: T(650, 320, 'true cavity', 17),
		n0: T(150, 346, 'acoelomate', 15, { bold: false }),
		n1: T(400, 346, 'pseudocoelom', 15, { bold: false }),
		n2: T(650, 346, 'coelom', 15, { bold: false }),
		x0: T(150, 380, 'flatworms', 15, { bold: false, tone: 'muted' }),
		x1: T(400, 380, 'roundworms', 15, { bold: false, tone: 'muted' }),
		x2: T(650, 380, 'earthworms to you', 15, { bold: false, tone: 'muted' })
	};
}

// ── Step 6: the answer ──────────────────────────────────────────────────────
function answer(): Entities {
	return {
		...earthworm('e', 220, 70, 240, 28),
		...roundworm('r', 580, 70, 240, 26),
		...section('c', 220, 215, 'true', 80),
		...section('p', 580, 215, 'false', 80),
		eL: T(220, 325, 'earthworm: true coelom', 17, { tone: 'accent' }),
		eS: T(220, 352, 'and a body of repeated segments', 15, { bold: false }),
		rL: T(580, 325, 'roundworm: false cavity', 17, { tone: 'given' }),
		rS: T(580, 352, 'and no segments', 15, { bold: false }),
		line: T(400, 405, 'Look inside, not at the outline', 18, { tone: 'accent' })
	};
}

// ── Step 7: segments ────────────────────────────────────────────────────────
function segments(): Entities {
	const out: Entities = {
		wall: rect(80, 130, 640, 140, { tone: 'accent', fill: 0.12, width: 2.5 }),
		gut: rect(80, 182, 640, 26, { tone: 'given', fill: 0.35, width: 1.5 }),
		cord: segment(80, 255, 720, 255, { width: 3, tone: 'given' }),
		head: T(720, 110, 'head →', 15, { anchor: 'end', bold: false }),
		title: T(400, 70, 'An earthworm cut open lengthways (simplified)', 17),
		lS: T(160, 310, 'wall between segments', 15, { tone: 'accent' }),
		aS: segment(160, 296, 160, 272, { width: 1.5, tone: 'accent' }),
		lN: T(400, 340, 'excretory tubes in most segments', 15, { tone: 'teal' }),
		aN: segment(410, 326, 422, 242, { width: 1.5, tone: 'teal' }),
		lG: T(640, 310, 'a nerve knot in each segment', 15, { tone: 'given' }),
		aG: segment(640, 296, 600, 262, { width: 1.5, tone: 'given' }),
		rule: T(400, 395, 'The same set of parts, repeated segment after segment', 17, {
			tone: 'accent'
		})
	};
	for (let i = 0; i < 8; i++) {
		const x0 = 80 + i * 80;
		if (i > 0) out[`sep${i}`] = segment(x0, 132, x0, 268, { width: 3, tone: 'accent' });
		out[`neph${i}`] = circle(x0 + 22, 232, 9, { tone: 'teal' });
		out[`gang${i}`] = circle(x0 + 40, 255, 7, { tone: 'given', filled: true });
	}
	return out;
}

// ── Step 8: notochord ───────────────────────────────────────────────────────
function notochord(): Entities {
	return {
		body: polygon(spindle(400, 200, 600, 150), { tone: 'teal', fill: 0.12, width: 2 }),
		noto: rect(150, 180, 460, 18, { tone: 'muted', fill: 0.5, width: 2 }),
		nerve: rect(160, 160, 470, 12, { tone: 'given', fill: 0.4, width: 1.5 }),
		gut: rect(230, 212, 300, 16, { tone: 'given', fill: 0.15, width: 1.5, dashed: true }),
		lNo: T(380, 300, 'notochord: a stiff rod along the back', 17),
		aNo: segment(380, 284, 380, 202, { width: 1.5, tone: 'muted' }),
		lNe: T(250, 100, 'nerve cord, above it', 16, { tone: 'given' }),
		aNe: segment(250, 114, 250, 158, { width: 1.5, tone: 'given' }),
		back: T(680, 100, '↑ back', 15, { bold: false }),
		belly: T(680, 310, '↓ belly', 15, { bold: false }),
		rule: T(400, 380, 'Present at some stage: Chordata. Never present: all the other phyla', 16, {
			tone: 'accent'
		})
	};
}

// ── Step 9: the flowchart ───────────────────────────────────────────────────
function node(id: string, x: number, y: number, w: number, label: string, tone: Tone, on = true) {
	return {
		[`${id}B`]: rect(x - w / 2, y - 17, w, 34, {
			tone,
			fill: on ? 0.15 : 0.04,
			width: on ? 2 : 1
		}),
		[`${id}T`]: T(x, y, label, 15, { tone: on ? tone : 'muted' })
	} as Entities;
}
const link = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { width: 1.5, tone: 'muted' });

function chart(q: number, mark = false): Entities {
	const out: Entities = { ...node('root', 400, 40, 120, 'animals', 'ink') };
	// Q1 levels
	if (q >= 1) {
		Object.assign(
			out,
			node('cell', 120, 105, 150, 'cellular level', 'teal'),
			node('tiss', 470, 105, 200, 'tissue level or higher', 'teal'),
			{
				l1: link(370, 57, 140, 88),
				l2: link(420, 57, 460, 88),
				por: T(120, 150, 'Porifera', 15, { tone: 'ink' })
			}
		);
	}
	// Q2 germ layers
	if (q >= 2) {
		Object.assign(
			out,
			node('dip', 250, 175, 150, 'two layers', 'teal'),
			node('tri', 560, 175, 150, 'three layers', 'teal'),
			{
				l3: link(440, 122, 270, 158),
				l4: link(500, 122, 550, 158),
				cn: T(220, 222, 'Cnidaria, Ctenophora', 15)
			}
		);
	}
	// Q3 body cavity
	if (q >= 3) {
		Object.assign(
			out,
			node('acoel', 390, 250, 130, 'no cavity', 'error'),
			node('pseudo', 540, 250, 140, 'false cavity', 'error'),
			node('coel', 690, 250, 130, 'true coelom', 'error'),
			{
				l5: link(530, 192, 400, 233),
				l6: link(555, 192, 540, 233),
				l7: link(590, 192, 680, 233),
				pl: T(390, 292, 'Platyhelminthes', 15),
				as: T(540, 292, 'Aschelminthes', 15)
			}
		);
	}
	// Q4 notochord
	if (q >= 4) {
		Object.assign(
			out,
			node('nono', 560, 340, 150, 'no notochord', 'unknown'),
			node('noto', 720, 340, 110, 'notochord', 'unknown'),
			{
				l8: link(680, 267, 570, 323),
				l9: link(700, 267, 715, 323),
				inv1: T(530, 385, 'Annelida, Arthropoda, Mollusca,', 14),
				inv2: T(530, 407, 'Echinodermata, Hemichordata', 14),
				ch: T(720, 385, 'Chordata', 15)
			}
		);
	}
	if (mark) {
		out.mE = T(30, 300, 'earthworm: true coelom', 15, { tone: 'accent', anchor: 'start' });
		out.mR = T(30, 330, 'roundworm: false cavity', 15, { tone: 'given', anchor: 'start' });
	}
	return out;
}

const QUESTIONS = [
	'',
	'Q1: how are the cells organised?',
	'Q2: two germ layers or three?',
	'Q3: what kind of body cavity?',
	'Q4: is there a notochord?'
];

function chartLive(q: number) {
	const n = Math.max(1, Math.min(4, Math.round(q)));
	return {
		scene: {
			entities: {
				...chart(n),
				ask: T(20, 420, QUESTIONS[n]!, 16, { anchor: 'start', tone: 'accent' })
			}
		},
		metrics: { questions: `${n} of 4` }
	};
}

const lesson: LessonInput = {
	id: 'basis-of-classification',
	title: 'How zoologists sort phyla: layers, cavities, segments',
	summary:
		'An earthworm and a roundworm look alike, yet they sit in different phyla. Four questions about the inside of an animal (how its cells are organised, how many germ layers, what body cavity, is there a notochord) sort the whole animal kingdom.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['body-plans-and-symmetry'],
	metrics: [
		{ key: 'questions', label: 'Questions asked' },
		{ key: 'feature', label: 'Feature' }
	],
	goals: [
		{ text: 'Name the four levels of organisation with an example of each', step: 2 },
		{ text: 'Tell diploblastic from triploblastic animals', step: 4 },
		{ text: 'Tell acoelomate, pseudocoelomate and coelomate bodies apart', step: 5 },
		{ text: 'Explain metameric segmentation and the notochord', step: 8 },
		{ text: 'Use the four questions to place a phylum on the flowchart', step: 9 }
	],
	steps: [
		{
			short: 'Two worms',
			chapter: 'problem',
			title: 'They look alike. Why are they in different phyla?',
			body: [
				'Dig in a garden and you find an <b>earthworm</b>. A doctor treating a child for worms may find a <b>roundworm</b>, <i>Ascaris</i>. Both are long, soft, pinkish and legless.',
				'Yet zoologists put them in different <b>phyla</b>, the big groups of the animal kingdom: the earthworm in Annelida, the roundworm in Nematoda. What do they see that the eye misses?'
			],
			changes: ['+ an earthworm', '+ a roundworm', '+ their phyla'],
			metrics: { questions: '0 of 4', feature: '?' },
			scene: { entities: twoWorms() }
		},
		{
			short: 'Levels',
			chapter: 'explore',
			title: 'Question 1: how far are the cells organised?',
			body: [
				'In a sponge, cells work side by side but do not form true tissues: the <b>cellular level</b>. In a jellyfish, similar cells form sheets that do one job: the <b>tissue level</b>.',
				'NCERT places flatworms at the <b>organ level</b>, where tissues build organs. In earthworms, insects, snails, starfish and you, organs work together as <b>organ systems</b>, such as a gut running from mouth to anus.'
			],
			changes: ['− the worms', '+ four levels, from loose cells to organ systems'],
			metrics: { questions: '1 of 4', feature: 'level of organisation' },
			scene: { entities: levels() }
		},
		{
			short: 'Symmetry',
			chapter: 'explore',
			title: 'A clue you already know: symmetry',
			body: [
				'You met body plans earlier. Most sponges have <b>no symmetry</b>. Jellyfish, comb jellies and adult starfish are <b>radial</b>: any cut through the centre gives matching halves.',
				'Worms, insects and vertebrates are <b>bilateral</b>: only one cut, head to tail, gives mirror halves. Symmetry is a useful first clue, but on its own it cannot separate the two worms. Both are bilateral.'
			],
			changes: ['− levels', '+ three body plans with their cutting lines'],
			metrics: { questions: '1 of 4', feature: 'symmetry' },
			scene: { entities: symmetry() }
		},
		{
			short: 'Germ layers',
			chapter: 'explore',
			title: 'Question 2: two germ layers or three?',
			body: [
				'Very early, an animal embryo folds into layers of cells called <b>germ layers</b>. The outer one, <b>ectoderm</b>, becomes skin and nerves. The inner one, <b>endoderm</b>, becomes the gut lining.',
				'Jellyfish and comb jellies stop there, with only a jelly-like layer between the two: they are <b>diploblastic</b> (two-layered). Flatworms and every animal after them add a middle layer, <b>mesoderm</b>, which makes muscle, blood and bone: they are <b>triploblastic</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Word parts: diplo = double, triplo = triple, blast = a growing bud. Ecto = outside, meso = middle, endo = inside, derm = skin.'
			},
			changes: ['− body plans', '+ an embryo with two layers', '+ an embryo with three'],
			metrics: { questions: '2 of 4', feature: 'germ layers' },
			scene: { entities: germLayers() }
		},
		{
			short: 'Body cavity',
			chapter: 'derive',
			title: 'Question 3: cut across and look for a space',
			body: [
				'In a flatworm the mesoderm fills everything between skin and gut: <b>no cavity</b> (<b>acoelomate</b>). In a roundworm there is a fluid-filled space, but mesoderm lines only its outer side, not the gut: a <b>false cavity</b>, the <b>pseudocoelom</b>.',
				'In an earthworm, a fish or you, mesoderm lines the space on both sides, the body wall and the gut. That is a <b>true coelom</b> (say “see-lom”), and animals with one are <b>coelomates</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A lined cavity lets the gut move and churn on its own, and gives room for organs to grow and fold. Your heart, lungs and intestines each sit in a part of your coelom.'
			},
			changes: ['− embryos', '+ three cross-sections: no cavity, false cavity, true coelom'],
			metrics: { questions: '3 of 4', feature: 'body cavity' },
			scene: { entities: cavities() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The two worms differ inside',
			body: [
				'Cut both worms across. The earthworm has a <b>true coelom</b>, lined by mesoderm on both sides. The roundworm has a <b>pseudocoelom</b>, with no lining round its gut.',
				'The earthworm’s body is also built of repeated rings, each a true segment. The roundworm is one smooth, unsegmented tube. Two different body plans, so two different phyla.'
			],
			callout: {
				kind: 'warn',
				text: 'Shape is a poor guide. Eels look like snakes and are fish; slow-worms look like snakes and are legless lizards. Zoologists classify by internal plan and ancestry, not outline.'
			},
			changes: ['− three sections', '+ the two worms with their own cross-sections'],
			metrics: { questions: '3 of 4', feature: 'coelom and segments' },
			scene: { entities: answer() }
		},
		{
			short: 'Segments',
			chapter: 'explore',
			title: 'True segments repeat the inside, not only the outside',
			body: [
				'The earthworm’s rings are more than skin-deep. Walls divide the body into compartments, and most carry their own set of parts: excretory tubes, a knot of nerve cells, blocks of muscle.',
				'A body divided outside and inside, with organs repeated in a series, shows <b>metameric segmentation</b> (<b>metamerism</b>). Annelids and arthropods are segmented; molluscs are not.'
			],
			changes: [
				'− cross-sections',
				'+ an earthworm opened lengthways',
				'+ repeated parts labelled'
			],
			metrics: { questions: '3 of 4', feature: 'segmentation' },
			scene: { entities: segments() }
		},
		{
			short: 'Notochord',
			chapter: 'explore',
			title: 'Question 4: is there a rod along the back?',
			body: [
				'In some embryos, mesoderm forms a stiff, flexible rod along the back side, under the nerve cord. This is the <b>notochord</b> (<i>noto</i> = back, <i>chord</i> = string).',
				'Animals that have one at some stage of life are <b>chordates</b>: sea squirts, fish, frogs, birds and you. In vertebrates the backbone forms around it and largely replaces it. Every other phylum is a <b>non-chordate</b>.'
			],
			changes: ['− segmented worm', '+ a chordate body with notochord and nerve cord'],
			metrics: { questions: '4 of 4', feature: 'notochord' },
			scene: { entities: notochord() }
		},
		{
			short: 'The flowchart',
			chapter: 'technique',
			title: 'Four questions sort the animal kingdom',
			body: [
				'Put the questions in order and you get the flowchart in every Class 11 textbook. Move the slider to ask them one at a time.',
				'Each question splits the groups again: cellular or higher, two layers or three, which cavity, notochord or not. Symmetry and segmentation then help within the branches.'
			],
			callout: {
				kind: 'concept',
				text: 'This sorts phyla by body plan. Modern classification also uses DNA, and it mostly agrees with these big splits, with some changes in detail.'
			},
			changes: ['− chordate body', '+ the flowchart, one question at a time'],
			metrics: chartLive(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'q', label: 'Questions asked', min: 1, max: 4, step: 1, value: 4 }]
			},
			scene: chartLive(4).scene,
			live: (v) => chartLive(Number(v.q))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Levels:</b> cellular (sponges), tissue (jellyfish), organ (flatworms), organ system (earthworms to you).</li><li><b>Germ layers:</b> two in jellyfish and comb jellies (diploblastic), three from flatworms on (triploblastic).</li><li><b>Body cavity:</b> none (flatworms), false (roundworms), true coelom (earthworms to you).</li><li><b>Metameric segmentation:</b> parts repeated segment after segment (annelids, arthropods).</li><li><b>Notochord</b> at some stage: chordates. Without: non-chordates.</li></ul>',
				'Exam words: acoelomate, pseudocoelomate, coelomate, diploblastic, triploblastic, metamerism, notochord. Next up: the phyla themselves, from sponges to flatworms.'
			],
			callout: {
				kind: 'next',
				text: 'Next: a jellyfish has no brain, yet it stings with precision. How?'
			},
			changes: ['~ the full flowchart kept as a revision card', '+ the two worms marked'],
			metrics: { questions: '4 of 4', feature: 'body plan' },
			scene: { entities: chart(4, true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A newly found animal has three germ layers and a fluid-filled space between gut and body wall, lined by mesoderm only on the body-wall side. What is it?',
			choices: [
				{ text: 'An acoelomate' },
				{ text: 'A pseudocoelomate', correct: true },
				{ text: 'A coelomate' },
				{ text: 'A diploblastic animal' }
			],
			explain:
				'A cavity that mesoderm lines on one side only, leaving the gut unlined, is a false cavity, a pseudocoelom.'
		},
		{
			kind: 'choice',
			question: 'Which pair are both diploblastic?',
			choices: [
				{ text: 'Flatworm and roundworm' },
				{ text: 'Sponge and earthworm' },
				{ text: 'Jellyfish and comb jelly', correct: true }
			],
			explain:
				'Cnidarians and ctenophores have only ectoderm and endoderm with a jelly layer between; flatworms onwards are triploblastic.'
		},
		{
			kind: 'choice',
			question:
				'A friend says, “Earthworms and roundworms are both worms, so they must be close cousins.” What is the best reply?',
			choices: [
				{ text: 'Right: animals with the same shape are always in the same phylum' },
				{
					text: 'Not so: the earthworm has true segments and a coelom; the roundworm has neither',
					correct: true
				},
				{ text: 'Not so: the roundworm has a notochord' },
				{ text: 'Right: both are acoelomates' }
			],
			explain:
				'Classification follows internal body plan: the earthworm is a segmented coelomate (Annelida), the roundworm an unsegmented pseudocoelomate (Nematoda).'
		},
		{
			kind: 'choice',
			question: 'What makes an animal a chordate?',
			choices: [
				{ text: 'A backbone made of bones, all its life' },
				{ text: 'A notochord at some stage of its life', correct: true },
				{ text: 'Bilateral symmetry' },
				{ text: 'A true coelom' }
			],
			explain:
				'All chordates have a notochord at least in the embryo or larva; many chordates, such as sea squirts, never have a backbone.'
		}
	]
};

export default lesson;
