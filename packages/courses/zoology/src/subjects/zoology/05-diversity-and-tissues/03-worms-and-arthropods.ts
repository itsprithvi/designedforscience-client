import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 05, `worms-and-arthropods`.
 * Facts: NCERT Class 11 ch. 4 §4.2.5–4.2.7. Aschelminthes: circular in
 * cross-section, pseudocoelomate, complete gut with a muscular pharynx,
 * excretory tube and pore, sexes separate, females longer than males
 * (Ascaris, Wuchereria, Ancylostoma). Annelida: metameric segments (annulus =
 * little ring), coelomate, longitudinal and circular muscles for locomotion,
 * parapodia in Nereis, closed circulation, nephridia, ventral nerve cord;
 * earthworms and leeches monoecious, Nereis dioecious (Pheretima,
 * Hirudinaria). Arthropoda: largest phylum, over two-thirds of named species;
 * chitinous exoskeleton; head, thorax, abdomen; jointed appendages; gills,
 * book gills, book lungs or tracheae; open circulation; Malpighian tubules
 * (Apis, Bombyx, Laccifer, Anopheles, Culex, Aedes, Locusta, Limulus).
 * Campbell ch. 33: nematodes have only longitudinal muscle and thrash;
 * nematodes have no circulatory system; earthworm peristalsis with setae;
 * the coelomic fluid acts as a hydrostatic skeleton; arthropods moult.
 * Pictures built from generic shapes: worms, cross-sections, a crawling
 * earthworm of 8 segments, a jointed leg, an arthropod body plan.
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
const ring = (cx: number, cy: number, r: number, tone: Tone, width: number) =>
	polygon(ell(cx, cy, r), { tone, fill: 0, width });

// ── Step 1: earthworm on soil ───────────────────────────────────────────────
function opening(): Entities {
	const out: Entities = {
		soil: rect(40, 260, 720, 120, { tone: 'accent', fill: 0.12, width: 0 }),
		ground: segment(40, 260, 760, 260, { width: 3, tone: 'accent' }),
		w: animal(400, 214, 'earthworm', { s: 1.5, phase: 0 }),
		l1: T(400, 100, 'no legs, no fins, no bones', 20),
		q: T(400, 330, 'So how does it crawl?', 22, { tone: 'unknown' })
	};
	return out;
}

// ── Step 2: roundworms ──────────────────────────────────────────────────────
function roundworms(): Entities {
	const fem: number[] = [];
	for (let i = 0; i <= 20; i++) {
		const x = 60 + i * 16;
		fem.push(x, r1(110 + 10 * Math.sin(i / 3)));
	}
	const male = [100, 200, 160, 195, 220, 202, 280, 196, 320, 200, 340, 215, 342, 235, 330, 245];
	const cx = 590;
	const cy = 200;
	return {
		fem: polygon(fem, { open: true, width: 14, tone: 'given' }),
		femL: T(200, 70, 'female, longer', 16, { tone: 'given' }),
		male: polygon(male, { open: true, width: 11, tone: 'given' }),
		maleL: T(200, 250, 'male, curved tail end', 16, { tone: 'given' }),
		cut: ring(cx, cy, 98, 'muted', 3),
		mus: ring(cx, cy, 88, 'accent', 14),
		cav: polygon(ell(cx, cy, 80), { tone: 'blue', fill: 0.15, width: 0 }),
		gut: polygon(ell(cx, cy, 26), { tone: 'given', fill: 0.4, width: 3 }),
		cutL: T(590, 70, 'tough outer cuticle', 15),
		musL: T(590, 320, 'only lengthwise muscle', 15, { tone: 'accent' }),
		cavL: T(590, 345, 'false cavity, gut unlined', 15, { tone: 'blue' }),
		ex1: T(200, 330, 'Ascaris: gut roundworm', 15, { bold: false }),
		ex2: T(200, 355, 'Wuchereria: filarial worm', 15, { bold: false }),
		ex3: T(200, 380, 'Ancylostoma: hookworm', 15, { bold: false })
	};
}

// ── Step 3: annelids ────────────────────────────────────────────────────────
function annelids(): Entities {
	const out: Entities = {
		body: rect(80, 110, 640, 110, { tone: 'accent', fill: 0.12, width: 2.5 }),
		gut: rect(80, 152, 640, 22, { tone: 'given', fill: 0.35, width: 1.5 }),
		dv: segment(80, 138, 720, 138, { width: 3, tone: 'error' }),
		cord: segment(80, 205, 720, 205, { width: 3, tone: 'given' }),
		dvL: T(400, 90, 'blood in closed vessels', 15, { tone: 'error' }),
		head: T(720, 240, 'head →', 15, { anchor: 'end', bold: false }),
		nL: T(160, 270, 'excretory tubes', 15, { tone: 'teal' }),
		nL2: T(160, 290, '(nephridia)', 15, { tone: 'teal', bold: false }),
		nA: lead(170, 256, 186, 199, 'teal'),
		gL: T(620, 270, 'nerve cord on the belly side,', 15, { tone: 'given' }),
		gL2: T(620, 290, 'a nerve knot per segment', 15, { tone: 'given', bold: false }),
		gA: lead(620, 256, 604, 212, 'given'),
		ex1: T(140, 350, 'earthworm (Pheretima)', 15),
		ex2: T(400, 350, 'leech (Hirudinaria)', 15),
		ex3: T(650, 350, 'Nereis, a sea worm', 15),
		ex3b: T(650, 372, 'with paddle-like flaps', 15, { bold: false })
	};
	for (let i = 0; i < 8; i++) {
		const x0 = 80 + i * 80;
		if (i > 0) out[`sep${i}`] = segment(x0, 112, x0, 218, { width: 3, tone: 'accent' });
		out[`n${i}`] = circle(x0 + 26, 190, 7, { tone: 'teal' });
		out[`g${i}`] = circle(x0 + 44, 205, 6, { tone: 'given', filled: true });
	}
	return out;
}

// ── Step 4: earthworm cross-section ─────────────────────────────────────────
function wormSection(): Entities {
	const cx = 270;
	const cy = 225;
	const out: Entities = {
		skin: ring(cx, cy, 150, 'teal', 5),
		circ: ring(cx, cy, 139, 'teal', 14),
		long: ring(cx, cy, 117, 'accent', 26),
		coel: polygon(ell(cx, cy, 103), { tone: 'blue', fill: 0.15, width: 0 }),
		gut: polygon(ell(cx, cy, 34), { tone: 'given', fill: 0.4, width: 3 }),
		dv: circle(cx, cy - 52, 9, { tone: 'error', filled: true }),
		vv: circle(cx, cy + 50, 8, { tone: 'error', filled: true }),
		nc: circle(cx, cy + 80, 9, { tone: 'given', filled: true }),
		sL: T(470, 70, 'skin', 16, { anchor: 'start', tone: 'teal' }),
		sA: lead(466, 72, 372, 115, 'teal'),
		cL: T(470, 130, 'circular muscle: makes it thin', 16, { anchor: 'start', tone: 'teal' }),
		cA: lead(466, 132, 389, 160, 'teal'),
		lL: T(470, 195, 'lengthwise muscle: makes it short', 16, {
			anchor: 'start',
			tone: 'accent'
		}),
		lA: lead(466, 197, 385, 210, 'accent'),
		fL: T(470, 260, 'fluid-filled coelom', 16, { anchor: 'start', tone: 'blue' }),
		fL2: T(470, 282, 'squeezed like a water balloon', 15, { anchor: 'start', bold: false }),
		fA: lead(466, 262, 340, 250, 'blue'),
		gL: T(470, 340, 'gut, blood vessels, nerve cord', 16, { anchor: 'start', tone: 'given' }),
		gA: lead(466, 340, 290, 305, 'given')
	};
	[200, 340].forEach((deg, i) => {
		const a = (deg * Math.PI) / 180;
		out[`set${i}`] = segment(
			r1(cx + 150 * Math.cos(a)),
			r1(cy + 150 * Math.sin(a)),
			r1(cx + 168 * Math.cos(a)),
			r1(cy + 168 * Math.sin(a)),
			{ width: 3, tone: 'ink' }
		);
	});
	return out;
}

// ── Step 5: crawling ────────────────────────────────────────────────────────
const N = 8;
const FAT = { w: 26, h: 52 };
const THIN = { w: 50, h: 30 };
/** Centres of the 8 segments (0 = head, on the right) for wave frame t. */
function crawlFrames(): number[][] {
	const frames: number[][] = [];
	for (let t = 0; t <= 6; t++) {
		const fat = (i: number) => i === t || i === t + 1;
		const w = (i: number) => (fat(i) ? FAT.w : THIN.w);
		const c: number[] = Array<number>(N).fill(0);
		if (t === 0) {
			let x = 150;
			for (let i = N - 1; i >= 0; i--) {
				c[i] = x + w(i) / 2;
				x += w(i);
			}
		} else {
			c[t] = frames[t - 1]![t]!;
			for (let i = t - 1; i >= 0; i--) c[i] = c[i + 1]! + (w(i) + w(i + 1)) / 2;
			for (let i = t + 1; i < N; i++) c[i] = c[i - 1]! - (w(i - 1) + w(i)) / 2;
		}
		frames.push(c);
	}
	return frames;
}
const FRAMES = crawlFrames();

function crawl(tRaw: number) {
	const t = Math.max(0, Math.min(6, Math.round(tRaw)));
	const c = FRAMES[t]!;
	const out: Entities = {
		ground: segment(40, 252, 760, 252, { width: 3, tone: 'accent' }),
		start: segment(FRAMES[0]![0]! + FAT.w / 2, 120, FRAMES[0]![0]! + FAT.w / 2, 245, {
			width: 1.5,
			tone: 'muted',
			dashed: true
		}),
		startL: T(FRAMES[0]![0]! + FAT.w / 2, 105, 'head started here', 15, { tone: 'muted' }),
		k1: T(60, 320, 'short and fat: lengthwise muscle contracted, bristles grip the soil', 15, {
			anchor: 'start',
			tone: 'accent'
		}),
		k2: T(60, 348, 'long and thin: circular muscle contracted, pushing forward', 15, {
			anchor: 'start',
			tone: 'teal'
		}),
		k3: T(60, 395, 'The wave runs from head to tail; the worm moves head first.', 16, {
			anchor: 'start'
		})
	};
	for (let i = 0; i < N; i++) {
		const fat = i === t || i === t + 1;
		const s = fat ? FAT : THIN;
		out[`s${i}`] = rect(r1(c[i]! - s.w / 2), r1(225 - s.h), s.w, s.h, {
			tone: fat ? 'accent' : 'teal',
			fill: fat ? 0.45 : 0.2,
			width: 2
		});
		out[`b${i}`] = segment(r1(c[i]! - 6), 226, r1(c[i]! - 10), fat ? 251 : 233, {
			width: 2,
			tone: fat ? 'ink' : 'muted'
		});
	}
	out.headL = T(r1(c[0]! + 40), 180, '→', 22);
	return {
		scene: { entities: out },
		metrics: { phylum: 'Annelida', feature: `wave at segments ${t + 1}–${t + 2}` }
	};
}

// ── Step 6: arthropods ──────────────────────────────────────────────────────
function arthropods(): Entities {
	return {
		a1: animal(120, 140, 'insect', { s: 0.6 }),
		a2: animal(310, 140, 'spider', { s: 0.6 }),
		a3: animal(500, 140, 'crab', { s: 0.6 }),
		a4: animal(690, 140, 'butterfly', { s: 0.55 }),
		l1: T(120, 215, 'insect: 6 legs', 15),
		l2: T(310, 215, 'spider: 8 legs', 15),
		l3: T(500, 215, 'crab, prawn: 10 legs', 15),
		l4: T(690, 215, 'butterfly: 6 legs', 15),
		bar: rect(60, 290, 680, 40, { tone: 'muted', fill: 0.08, width: 1.5 }),
		barA: rect(60, 290, 460, 40, { tone: 'accent', fill: 0.35, width: 1.5 }),
		barL: T(290, 310, 'arthropods: over two-thirds', 15),
		barR: T(630, 310, 'everything else', 15, { bold: false }),
		cap: T(400, 365, 'Share of all named species on Earth (NCERT)', 15, { bold: false }),
		rule: T(400, 405, 'All have jointed legs and a hard outer skeleton', 17, { tone: 'accent' })
	};
}

// ── Step 7: jointed legs and moulting ───────────────────────────────────────
function legAndMoult(): Entities {
	return {
		t1: polygon([80, 120, 200, 160, 192, 184, 72, 144], { tone: 'given', fill: 0.2, width: 2.5 }),
		t2: polygon([200, 160, 260, 290, 238, 300, 192, 184], { tone: 'given', fill: 0.2, width: 2.5 }),
		t3: polygon([260, 290, 320, 330, 312, 345, 238, 300], { tone: 'given', fill: 0.2, width: 2.5 }),
		j1: circle(196, 172, 8, { tone: 'ink', filled: true }),
		j2: circle(249, 295, 8, { tone: 'ink', filled: true }),
		m1: segment(110, 145, 205, 200, { width: 4, tone: 'error' }),
		m2: segment(120, 132, 212, 165, { width: 4, tone: 'error' }),
		mL: T(70, 230, 'muscles pull', 15, { anchor: 'start', tone: 'error' }),
		mL2: T(70, 250, 'from inside the tube', 15, { anchor: 'start', tone: 'error' }),
		jL: T(300, 160, 'bendy joints', 15, { anchor: 'start' }),
		jA: lead(296, 162, 206, 172),
		legT: T(200, 400, 'a leg: stiff tubes, flexible joints', 16),
		old: animal(510, 200, 'insect', { s: 0.75, alpha: 0.35 }),
		neu: animal(650, 300, 'insect', { s: 0.85 }),
		oldL: T(510, 110, 'old skeleton, split and left behind', 15, { bold: false }),
		neuL: T(600, 390, 'new one: soft and roomy, then hardens', 15, { bold: false }),
		mv: arrow(560, 230, 600, 260, 'accent', 2.5),
		mT: T(580, 70, 'to grow, it must moult', 18, { tone: 'accent' })
	};
}

// ── Step 8: inside an arthropod ─────────────────────────────────────────────
function inside(show: string) {
	const on = (k: string) => show === k;
	const out: Entities = {
		body: polygon(ell(400, 230, 320, 120), { tone: 'muted', fill: 0.06, width: 2 }),
		gutF: rect(110, 222, 220, 18, { tone: 'given', fill: 0.3, width: 1.5 }),
		gutM: rect(330, 220, 180, 22, { tone: 'given', fill: 0.3, width: 1.5 }),
		gutH: rect(510, 224, 190, 14, { tone: 'given', fill: 0.3, width: 1.5 }),
		heart: rect(300, 150, 300, 14, {
			tone: 'error',
			fill: on('blood') ? 0.5 : 0.15,
			width: on('blood') ? 2.5 : 1
		}),
		front: T(70, 230, '←', 20, { tone: 'muted' }),
		frontL: T(80, 120, 'head end', 15, { tone: 'muted', bold: false })
	};
	for (let i = 0; i < 4; i++) {
		const x = 330 + i * 80;
		out[`ost${i}`] = segment(x, 150, x, 164, { width: 3, tone: on('blood') ? 'ink' : 'muted' });
	}
	if (on('blood')) {
		Object.assign(out, {
			b1: arrow(300, 157, 210, 165, 'error', 3),
			b2: arrow(220, 180, 300, 300, 'error', 2.5),
			b3: arrow(360, 310, 560, 300, 'error', 2.5),
			b4: arrow(620, 280, 640, 175, 'error', 2.5),
			l1: T(450, 88, 'tube heart along the back', 16, { tone: 'error' }),
			l2: T(400, 385, 'blood leaves the heart into one big body space', 16, { tone: 'error' }),
			l3: T(400, 408, 'and bathes the organs directly: open circulation', 16, { tone: 'error' })
		});
	}
	if (on('air')) {
		[220, 330, 440, 550].forEach((x, i) => {
			out[`sp${i}`] = circle(x, 330, 6, { tone: 'ink', filled: true });
			out[`tr${i}`] = segment(x, 324, x + 10, 270, { width: 3, tone: 'teal' });
			out[`tb${i}`] = segment(x + 10, 270, x - 20, 250, { width: 2, tone: 'teal' });
			out[`tc${i}`] = segment(x + 10, 270, x + 40, 252, { width: 2, tone: 'teal' });
		});
		Object.assign(out, {
			l1: T(400, 385, 'Insects: holes (spiracles) lead to air tubes (tracheae)', 16, {
				tone: 'teal'
			}),
			l2: T(400, 408, 'Crabs and prawns: gills. Spiders and scorpions: book lungs.', 16, {
				tone: 'teal'
			})
		});
	}
	if (on('waste')) {
		[-1, 1].forEach((d, k) => {
			for (let i = 0; i < 3; i++) {
				const y0 = 232 + d * 6;
				out[`mt${k}${i}`] = polygon(
					[510, y0, 540 + i * 30, y0 + d * (35 + i * 10), 580 + i * 40, y0 + d * (30 + i * 15)],
					{ open: true, width: 2, tone: 'unknown' }
				);
			}
		});
		Object.assign(out, {
			l1: T(600, 90, 'Malpighian tubules', 17, { tone: 'unknown' }),
			l2: T(400, 385, 'Thin tubes at the join of mid and hind gut pull wastes from the blood', 16, {
				tone: 'unknown'
			}),
			l3: T(400, 408, 'and empty them into the gut, to leave with the faeces', 16, {
				tone: 'unknown'
			})
		});
	}
	return {
		scene: { entities: out },
		metrics: {
			phylum: 'Arthropoda',
			feature: on('blood')
				? 'open circulation'
				: on('air')
					? 'tracheae, gills, book lungs'
					: 'Malpighian tubules'
		}
	};
}

// ── Step 9: who's who ───────────────────────────────────────────────────────
function whoswho(): Entities {
	return {
		t: table(
			35,
			40,
			[
				['Animal', 'Genus', 'Why it matters'],
				['honeybee', 'Apis', 'honey, wax, pollination'],
				['silkworm', 'Bombyx', 'silk'],
				['lac insect', 'Laccifer', 'lac for varnish and bangles'],
				['mosquitoes', 'Anopheles, Culex, Aedes', 'spread malaria, filaria, dengue'],
				['locust', 'Locusta', 'swarms strip crops'],
				['prawn', '—', 'a crustacean: breathes with gills'],
				['scorpion', '—', 'an arachnid: 8 legs, book lungs'],
				['king crab', 'Limulus', 'a “living fossil”']
			],
			{ colW: [150, 230, 350], rowH: 40, header: true, size: 15 }
		)
	};
}

// ── Step 10: recap table ────────────────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			35,
			40,
			[
				['', 'Roundworms', 'Annelids', 'Arthropods'],
				['body cavity', 'false', 'true coelom', 'coelom; blood space'],
				['segments', 'none', 'true rings', 'head, thorax, abdomen'],
				['moves with', 'thrashing', 'muscle + bristles', 'jointed legs'],
				['circulation', 'none', 'closed', 'open'],
				['excretion', 'excretory tube', 'nephridia', 'Malpighian tubules'],
				['example', 'Ascaris', 'earthworm', 'cockroach']
			],
			{ colW: [150, 170, 190, 220], rowH: 46, header: true, size: 16 }
		),
		line: T(
			400,
			400,
			'Each step adds a feature: a true cavity, then segments, then jointed legs',
			16,
			{
				tone: 'accent'
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'worms-and-arthropods',
	title: 'Roundworms, earthworms and arthropods',
	summary:
		'An earthworm has no legs, yet it crawls through soil. Roundworms, segmented worms and the huge phylum of jointed-legged animals show how a body cavity, segments and a hard outer skeleton change how an animal moves and lives.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['porifera-to-flatworms'],
	metrics: [
		{ key: 'phylum', label: 'Phylum' },
		{ key: 'feature', label: 'Feature' }
	],
	goals: [
		{ text: 'Describe the roundworm body plan (Aschelminthes)', step: 2 },
		{ text: 'Name the features of annelids', step: 3 },
		{ text: 'Explain how two muscle layers and fluid let an earthworm crawl', step: 5 },
		{ text: 'Explain why arthropods must moult to grow', step: 7 },
		{ text: 'Describe open circulation, tracheae and Malpighian tubules', step: 8 }
	],
	steps: [
		{
			short: 'No legs',
			chapter: 'problem',
			title: 'An earthworm has no legs. How does it crawl?',
			body: [
				'After rain, earthworms come up and glide across a wet path. They have no legs, no fins and not a single bone.',
				'Yet they move steadily forward, and they can push through packed soil. What do they push with, and what do they push against?'
			],
			changes: ['+ an earthworm on the ground', '+ the question'],
			metrics: { phylum: '?', feature: 'no legs' },
			scene: { entities: opening() }
		},
		{
			short: 'Roundworms',
			chapter: 'explore',
			title: 'First, the roundworms: a tube in a tube',
			body: [
				'<b>Aschelminthes</b> (roundworms, or <b>nematodes</b>) are round in cross-section, with a tough outer cuticle. Many live free in soil and water; others are parasites of plants and animals, including people.',
				'Inside is a <b>false cavity (pseudocoelom)</b> and a complete gut from mouth to anus, with a muscular throat (<b>pharynx</b>). Sexes are separate, and the female is longer than the male. Their muscles run only lengthwise, so they thrash from side to side rather than crawl.'
			],
			callout: {
				kind: 'tip',
				text: 'Hookworms (Ancylostoma) enter through the skin of bare feet in contaminated soil. Wearing footwear and using toilets breaks their life cycle.'
			},
			changes: ['− earthworm', '+ a female and a male Ascaris', '+ a roundworm cross-section'],
			metrics: { phylum: 'Aschelminthes', feature: 'false cavity' },
			scene: { entities: roundworms() }
		},
		{
			short: 'Annelids',
			chapter: 'explore',
			title: 'Annelids: a row of true segments',
			body: [
				'The earthworm belongs to <b>Annelida</b>, from the Latin <i>annulus</i>, a little ring. Its body is divided into true segments, inside and out, around a <b>true coelom</b>.',
				'Blood flows in closed vessels: a <b>closed circulation</b>. Excretory tubes called <b>nephridia</b> clear wastes and control water. A nerve cord runs along the belly side, with a knot of nerve cells in each segment. Earthworms and leeches carry both sexes in one body; the sea worm <i>Nereis</i> has separate sexes and paddle-like flaps (<b>parapodia</b>) for swimming.'
			],
			changes: ['− roundworms', '+ an annelid opened lengthways', '+ examples'],
			metrics: { phylum: 'Annelida', feature: 'true segments' },
			scene: { entities: annelids() }
		},
		{
			short: 'Two muscle layers',
			chapter: 'derive',
			title: 'Two muscle layers squeeze a bag of fluid',
			body: [
				'Cut an earthworm across. Under the skin is a layer of <b>circular muscle</b>, and inside that a layer of <b>lengthwise (longitudinal) muscle</b>. Inside both is the fluid-filled coelom.',
				'Fluid cannot be squashed. When circular muscle tightens, a segment gets <b>long and thin</b>, like squeezing a water balloon round its middle. When lengthwise muscle tightens, it gets <b>short and fat</b>. The fluid works as a skeleton: a <b>hydrostatic skeleton</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Walls between segments keep the fluid in each one largely separate. So one segment can be thin while its neighbour is fat. Without segments, squeezing one part would bulge the whole worm.'
			},
			changes: ['− lengthways view', '+ a cross-section: two muscle layers round the coelom'],
			metrics: { phylum: 'Annelida', feature: 'hydrostatic skeleton' },
			scene: { entities: wormSection() }
		},
		{
			short: 'The crawl',
			chapter: 'insight',
			title: 'Waves of squeezing move it forward',
			body: [
				'Now the answer. Fat segments press out against the soil and dig in tiny bristles (<b>setae</b>), anchoring that part. Thin segments in front stretch forward. Move the slider to send the wave along.',
				'The wave of fat segments runs from head to tail while the worm moves head first, a pattern called <b>peristalsis</b>. Your own gut moves food the same way.'
			],
			changes: ['− cross-section', '+ an 8-segment earthworm', '+ slider: the wave moves back'],
			metrics: crawl(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Wave position', min: 0, max: 6, step: 1, value: 0 }]
			},
			scene: crawl(0).scene,
			live: (v) => crawl(Number(v.t))
		},
		{
			short: 'Arthropods',
			chapter: 'explore',
			title: 'Arthropods: the biggest phylum of all',
			body: [
				'Insects, spiders, scorpions, crabs, prawns and centipedes form <b>Arthropoda</b> (<i>arthros</i> = joint, <i>poda</i> = feet). It is the largest phylum: over two-thirds of all named species on Earth.',
				'Like annelids they are segmented, coelomate and bilateral. But their segments are grouped into body regions (in insects, <b>head, thorax and abdomen</b>), and they have <b>jointed legs</b> and a hard outer skeleton (<b>exoskeleton</b>) of <b>chitin</b>.'
			],
			changes: ['− the earthworm', '+ four arthropods', '+ a bar: their share of named species'],
			metrics: { phylum: 'Arthropoda', feature: 'jointed legs' },
			scene: { entities: arthropods() }
		},
		{
			short: 'Armour and moulting',
			chapter: 'derive',
			title: 'An outer skeleton must be shed to grow',
			body: [
				'An exoskeleton is light armour that also stops water loss, which helped arthropods conquer dry land. Muscles attach inside the tubes and pull across <b>flexible joints</b>, so a stiff leg can still bend.',
				'But armour cannot grow. To get bigger, an arthropod splits its old exoskeleton and wriggles out: <b>moulting</b>. The new one is soft at first, so the animal swells up, then the skeleton hardens. Freshly moulted crabs and insects are at their most vulnerable.'
			],
			changes: [
				'− four arthropods',
				'+ a jointed leg with muscles inside',
				'+ an old shed skeleton and a new insect'
			],
			metrics: { phylum: 'Arthropoda', feature: 'chitin exoskeleton' },
			scene: { entities: legAndMoult() }
		},
		{
			short: 'Inside',
			chapter: 'explore',
			title: 'Inside an arthropod: open blood, air tubes, waste tubes',
			body: [
				'Switch between the three systems. Blood is pumped by a tube-like heart along the back into one large body space (the <b>haemocoel</b>), where it bathes the organs: an <b>open circulation</b>.',
				'Insects breathe through <b>tracheae</b>, air tubes opening at holes on the sides; crabs and prawns use gills; spiders and scorpions use <b>book lungs</b>. Thin <b>Malpighian tubules</b> clear nitrogen wastes from the blood into the gut.'
			],
			changes: ['− leg and moult', '+ an arthropod body plan', '+ switch: blood, air or waste'],
			metrics: inside('blood').metrics,
			interact: {
				kind: 'toggle',
				key: 'show',
				label: 'System',
				value: 'blood',
				options: [
					{ value: 'blood', label: 'Blood' },
					{ value: 'air', label: 'Air' },
					{ value: 'waste', label: 'Waste' }
				]
			},
			scene: inside('blood').scene,
			live: (v) => inside(String(v.show))
		},
		{
			short: 'Who matters',
			chapter: 'explore',
			title: 'Arthropods that shape human lives',
			body: [
				'Some arthropods feed and clothe us: the honeybee (<i>Apis</i>), the silkworm (<i>Bombyx</i>) and the lac insect (<i>Laccifer</i>). Others carry disease: mosquitoes such as <i>Anopheles</i> (malaria), <i>Culex</i> (filaria) and <i>Aedes</i> (dengue).',
				'Locusts (<i>Locusta</i>) form swarms that strip crops. The king crab <i>Limulus</i> has changed little for hundreds of millions of years, so it is called a <b>living fossil</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A prawn is not a fish and a spider is not an insect. Both are arthropods: the prawn a crustacean, the spider an arachnid.'
			},
			changes: ['− body plan', '+ a table of important arthropods'],
			metrics: { phylum: 'Arthropoda', feature: 'useful and harmful' },
			scene: { entities: whoswho() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Aschelminthes:</b> round, pseudocoelomate, complete gut, separate sexes; Ascaris, Wuchereria, Ancylostoma.</li><li><b>Annelida:</b> true segments and coelom, closed circulation, nephridia; earthworm, leech, Nereis.</li><li>An earthworm crawls by <b>peristalsis</b>: circular and lengthwise muscles squeeze a fluid skeleton; bristles grip.</li><li><b>Arthropoda:</b> the largest phylum; chitin exoskeleton, jointed legs, open circulation, Malpighian tubules; they moult to grow.</li></ul>',
				'Exam words: pseudocoelom, metameric segmentation, setae, parapodia, nephridia, hydrostatic skeleton, exoskeleton, chitin, haemocoel, tracheae, book lungs, Malpighian tubules. A garden full of earthworms means aerated, healthy soil.'
			],
			callout: {
				kind: 'next',
				text: 'Next: an octopus and a garden snail are in the same phylum. What do they share?'
			},
			changes: ['− table of arthropods', '+ the three phyla compared'],
			metrics: { phylum: '3 phyla', feature: 'cavity, segments, legs' },
			scene: { entities: compare() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'In one earthworm segment the circular muscle contracts. What happens to that segment?',
			choices: [
				{ text: 'It becomes shorter and fatter' },
				{ text: 'It becomes longer and thinner', correct: true },
				{ text: 'Nothing; only the bristles move' },
				{ text: 'It bends sideways' }
			],
			explain:
				'Squeezing a fluid-filled segment round its middle pushes the fluid lengthwise, so the segment stretches out and narrows.'
		},
		{
			kind: 'choice',
			question: 'Why does a growing crab have to moult?',
			choices: [
				{ text: 'Its hard exoskeleton cannot grow with it', correct: true },
				{ text: 'To get rid of parasites only' },
				{ text: 'Because its old shell dissolves in sea water' }
			],
			explain:
				'A chitin exoskeleton does not stretch, so the animal must shed it and expand inside a new, soft one before it hardens.'
		},
		{
			kind: 'choice',
			question: 'Which organs remove nitrogen wastes in an insect?',
			choices: [
				{ text: 'Nephridia' },
				{ text: 'Flame cells' },
				{ text: 'Kidneys' },
				{ text: 'Malpighian tubules', correct: true }
			],
			explain:
				'Insects excrete through Malpighian tubules; nephridia belong to annelids and flame cells to flatworms.'
		},
		{
			kind: 'choice',
			question: 'Roundworms thrash from side to side instead of crawling like earthworms. Why?',
			choices: [
				{ text: 'They have only lengthwise muscle and no segments', correct: true },
				{ text: 'They have no muscles at all' },
				{ text: 'They have legs that are too short' },
				{ text: 'Their coelom is divided into segments' }
			],
			explain:
				'Without circular muscle or separate fluid-filled segments, a roundworm can only bend its whole body, not send peristaltic waves along it.'
		}
	]
};

export default lesson;
