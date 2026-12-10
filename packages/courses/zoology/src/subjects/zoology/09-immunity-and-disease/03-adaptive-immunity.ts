import type { Entity, Tone } from '@dfs/engine';
import { animal, microbe } from '@dfs/kit-bio-2d';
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
 * Course map: curriculum/zoology/README.md, module 09, `adaptive-immunity`.
 * Facts: NCERT Class 12 Biology "Human Health and Disease" (acquired
 * immunity, primary and secondary (anamnestic) response, B and T
 * lymphocytes, antibody H2L2 with two heavy and two light chains, IgA, IgM,
 * IgE, IgG, humoral and cell-mediated immunity, active and passive immunity,
 * colostrum IgA, antibodies through the placenta, preformed antibodies
 * against snake venom). Campbell Biology ch. 43 (clonal selection, plasma and
 * memory cells, helper and cytotoxic T cells, millions of different receptors
 * made by rearranging gene segments). Tonegawa: Nobel Prize 1987. COVID-19 first
 * appeared in late 2019; the virus was identified in January 2020 (WHO).
 * Built from generic shapes: the Y-shaped antibody, lymphocytes, receptor
 * shapes for clonal selection, the T-cell diagram. The response curve is a
 * schematic (no units on the antibody axis).
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

/** A small Y (antibody icon): base at (x, y), pointing at `deg` (0 = up), size k. */
function yIcon(p: string, x: number, y: number, deg: number, k = 1, tone: Tone = 'blue'): Entities {
	const a = (deg * Math.PI) / 180;
	const rot = (dx: number, dy: number): [number, number] => [
		r1(x + dx * Math.cos(a) - dy * Math.sin(a)),
		r1(y + dx * Math.sin(a) + dy * Math.cos(a))
	];
	const base = rot(0, 0);
	const fork = rot(0, -14 * k);
	const l = rot(-9 * k, -24 * k);
	const r = rot(9 * k, -24 * k);
	return {
		[`${p}s`]: segment(base[0], base[1], fork[0], fork[1], { width: 3, tone }),
		[`${p}l`]: segment(fork[0], fork[1], l[0], l[1], { width: 3, tone }),
		[`${p}r`]: segment(fork[0], fork[1], r[0], r[1], { width: 3, tone })
	};
}

/** A lymphocyte: a round cell almost filled by its nucleus. */
function lymph(p: string, x: number, y: number, r: number, tone: Tone, name?: string): Entities {
	const out: Entities = {
		[`${p}c`]: circle(x, y, r, { tone, filled: true }),
		[`${p}n`]: circle(x, y, r * 0.72, { tone: 'unknown', filled: true })
	};
	if (name) out[`${p}L`] = T(x, y + r + 22, name, 16, { tone });
	return out;
}

// ── Step 1: the puzzle ─────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		you: animal(150, 200, 'human', { s: 0.9 }),
		youL: T(150, 310, 'you, born years ago', 16),
		v: microbe(640, 195, 'virus', { s: 0.75 }),
		vL: T(655, 310, 'a virus that appeared in 2019', 15, { tone: 'error' }),
		...yIcon('ab', 400, 220, 0, 3),
		q: T(400, 255, '?', 28, { tone: 'unknown' }),
		abL: T(400, 300, 'an antibody that fits it', 16, { tone: 'blue' }),
		note: T(400, 390, 'How could your body make the right antibody?', 20, { tone: 'unknown' })
	};
}

// ── Step 2: where B and T cells come from ──────────────────────────────────
function origins(): Entities {
	return {
		bm: rect(60, 170, 170, 80, { tone: 'muted', fill: 0.15, width: 2 }),
		bmL: T(145, 200, 'bone marrow', 17),
		bmN: T(145, 226, 'makes both', 15, { bold: false }),
		aB: arrow(235, 190, 520, 120, 'given'),
		aBL: T(380, 128, 'mature in the bone marrow', 15, { tone: 'given', bold: false }),
		...lymph('b', 600, 115, 38, 'given', 'B cell'),
		thy: rect(330, 270, 130, 60, { tone: 'teal', fill: 0.15, width: 2 }),
		thyL: T(395, 300, 'thymus', 17, { tone: 'teal' }),
		aT1: arrow(235, 235, 325, 285, 'teal'),
		aT2: arrow(465, 300, 545, 300, 'teal'),
		...lymph('t', 600, 300, 38, 'teal', 'T cell'),
		note: T(400, 410, 'Both are lymphocytes: white cells with a big nucleus', 16, { bold: false })
	};
}

// ── Steps 3 and recap: the antibody ────────────────────────────────────────
function antibody(labels: boolean, antigen: boolean): Entities {
	const cx = 400;
	const hy = 235; // hinge
	const out: Entities = {
		h1s: segment(cx - 9, 385, cx - 9, hy, { width: 14, tone: 'blue' }),
		h2s: segment(cx + 9, 385, cx + 9, hy, { width: 14, tone: 'blue' }),
		h1a: segment(cx - 9, hy, cx - 100, hy - 105, { width: 14, tone: 'blue' }),
		h2a: segment(cx + 9, hy, cx + 100, hy - 105, { width: 14, tone: 'blue' }),
		l1: segment(cx - 63, hy - 27, cx - 117, hy - 91, { width: 14, tone: 'given' }),
		l2: segment(cx + 63, hy - 27, cx + 117, hy - 91, { width: 14, tone: 'given' }),
		ss1: segment(cx - 9, hy + 12, cx + 9, hy + 12, { width: 2, tone: 'ink' }),
		ss2: segment(cx - 9, hy + 24, cx + 9, hy + 24, { width: 2, tone: 'ink' }),
		ss3: segment(cx - 52, hy - 48, cx - 68, hy - 36, { width: 2, tone: 'ink' }),
		ss4: segment(cx + 52, hy - 48, cx + 68, hy - 36, { width: 2, tone: 'ink' }),
		site1: circle(cx - 112, hy - 112, 20, { tone: 'result', dashed: true }),
		site2: circle(cx + 112, hy - 112, 20, { tone: 'result', dashed: true })
	};
	if (antigen) {
		out.ag1 = polygon([cx - 140, hy - 150, cx - 112, hy - 124, cx - 150, hy - 118], {
			tone: 'error',
			fill: 0.6,
			width: 2
		});
		out.ag1L = T(cx - 230, hy - 150, 'antigen', 16, { tone: 'error' });
	}
	if (labels) {
		out.hL = T(cx + 140, 330, 'heavy chain (2)', 17, { tone: 'blue', anchor: 'start' });
		out.hP = segment(cx + 135, 330, cx + 20, 330, { width: 1.5, tone: 'blue' });
		out.lL = T(cx + 170, hy - 30, 'light chain (2)', 17, { tone: 'given', anchor: 'start' });
		out.lP = segment(cx + 165, hy - 30, cx + 95, hy - 55, { width: 1.5, tone: 'given' });
		out.sL = T(cx + 160, hy - 150, 'antigen-binding site', 17, { tone: 'result', anchor: 'start' });
		out.sP = segment(cx + 155, hy - 145, cx + 130, hy - 125, { width: 1.5, tone: 'result' });
		out.bL = T(cx - 140, hy + 18, 'bonds (S–S)', 15, { anchor: 'end', bold: false });
		out.bP = segment(cx - 135, hy + 18, cx - 14, hy + 18, { width: 1.5, tone: 'muted' });
		out.form = T(cx - 200, 380, 'H₂L₂', 26, { tone: 'unknown' });
	}
	return out;
}

// ── Steps 4–5: the library and clonal selection ────────────────────────────
const XS = [100, 220, 340, 460, 580, 700];
function receptor(i: number, x: number, y: number, tone: Tone): Entity {
	const shapes: number[][] = [
		[x - 12, y, x + 12, y, x, y - 18],
		[x - 11, y, x + 11, y, x + 11, y - 18, x - 11, y - 18],
		[x - 13, y, x - 6, y - 16, x + 6, y - 16, x + 13, y],
		[x - 12, y, x, y - 9, x + 12, y, x + 12, y - 18, x - 12, y - 18],
		[x - 10, y, x - 14, y - 10, x, y - 20, x + 14, y - 10, x + 10, y],
		[x, y, x - 14, y - 18, x + 14, y - 18]
	];
	return polygon(shapes[i]!, { tone, fill: 0.5, width: 2 });
}
function library(selected: boolean): Entities {
	const out: Entities = {};
	XS.forEach((x, i) => {
		const hit = i === 3;
		const tone: Tone = selected && !hit ? 'muted' : 'given';
		Object.assign(out, lymph(`b${i}`, x, 210, 34, tone));
		out[`rc${i}`] = receptor(i, x, 172, hit && selected ? 'result' : tone);
	});
	out.cap = T(400, 290, 'each B cell carries one shape of antibody on its surface', 16, {
		bold: false
	});
	if (selected) {
		out.ag = polygon([440, 96, 480, 96, 460, 128], { tone: 'error', fill: 0.6, width: 2 });
		out.agL = T(560, 100, 'the virus’s antigen', 16, { tone: 'error', anchor: 'start' });
		out.fit = T(460, 330, 'this one fits', 18, { tone: 'result' });
		out.fitA = arrow(460, 315, 460, 255, 'result', 2.5);
		out.note = T(400, 400, 'The virus picks the antibody; the body does not design it', 18, {
			tone: 'accent'
		});
	} else {
		out.note = T(400, 400, 'Millions of different shapes, made by shuffling gene pieces', 18, {
			tone: 'unknown'
		});
	}
	return out;
}

function clones(): Entities {
	const out: Entities = {
		...lymph('b3', 120, 220, 34, 'given'),
		rc3: receptor(3, 120, 182, 'result'),
		selL: T(120, 290, 'the chosen B cell', 16, { tone: 'result' }),
		split: arrow(165, 220, 250, 220, 'muted', 2.5),
		splitL: T(205, 195, 'divides', 15, { bold: false })
	};
	[0, 1, 2].forEach((i) => {
		const y = 80 + i * 70;
		Object.assign(out, lymph(`p${i}`, 330, y, 28, 'blue'));
		Object.assign(out, yIcon(`py${i}a`, 380, y + 6, 70, 1));
		Object.assign(out, yIcon(`py${i}b`, 410, y - 6, 80, 1));
	});
	out.pL = T(470, 120, 'plasma cells:', 17, { tone: 'blue', anchor: 'start' });
	out.pN = T(470, 145, 'pour out antibodies', 15, { anchor: 'start', bold: false });
	out.pN2 = T(470, 170, 'about 2,000 a second each', 15, { anchor: 'start', bold: false });
	[0, 1].forEach((i) => Object.assign(out, lymph(`m${i}`, 300 + i * 80, 320, 26, 'result')));
	out.mL = T(470, 310, 'memory cells:', 17, { tone: 'result', anchor: 'start' });
	out.mN = T(470, 335, 'wait for years', 15, { anchor: 'start', bold: false });
	out.note = T(400, 410, 'Picking the one that fits and copying it: clonal selection', 17, {
		tone: 'accent'
	});
	return out;
}

// ── Step 6: what antibodies do ─────────────────────────────────────────────
function attack(): Entities {
	const out: Entities = {
		v: microbe(220, 190, 'virus', { s: 0.75 }),
		vL: T(220, 330, 'neutralise: spikes blocked,', 16),
		vL2: T(220, 355, 'the virus cannot enter cells', 15, { bold: false })
	};
	[0, 60, 120, 180, 240, 300].forEach((d, i) => {
		const a = (d * Math.PI) / 180;
		Object.assign(
			out,
			yIcon(`ab${i}`, 220 + 108 * Math.sin(a), 190 - 108 * Math.cos(a), d + 180, 1.3)
		);
	});
	const bugs: [number, number][] = [
		[540, 140],
		[640, 140],
		[590, 225]
	];
	bugs.forEach(([x, y], i) => {
		out[`bug${i}`] = circle(x, y, 26, { tone: 'error', filled: true });
	});
	Object.assign(out, yIcon('k1', 590, 140, 90, 1.5));
	Object.assign(out, yIcon('k2', 565, 183, 150, 1.4));
	Object.assign(out, yIcon('k3', 615, 183, 210, 1.4));
	out.cL = T(590, 300, 'clump: germs stuck together', 16);
	out.cL2 = T(590, 325, 'and marked for phagocytes', 15, { bold: false });
	out.note = T(400, 400, 'Antibodies work in blood and body fluids: humoral immunity', 17, {
		tone: 'blue'
	});
	return out;
}

// ── Step 7: T cells ────────────────────────────────────────────────────────
function tCells(): Entities {
	const out: Entities = {
		...lymph('h', 400, 90, 32, 'teal'),
		hL: T(400, 145, 'helper T cell: gives the orders', 16, { tone: 'teal' }),
		...lymph('b', 150, 260, 30, 'given'),
		bL: T(150, 312, 'B cell → antibodies', 15, { tone: 'given' }),
		...lymph('k', 450, 260, 30, 'error'),
		kL: T(450, 312, 'killer (cytotoxic) T cell', 15, { tone: 'error' }),
		a1: arrow(370, 115, 185, 235, 'teal', 2.5),
		a2: arrow(410, 122, 440, 222, 'teal', 2.5),
		inf: circle(660, 260, 50, { tone: 'muted', dashed: true }),
		infN: circle(650, 260, 16, { tone: 'unknown', filled: true }),
		a3: arrow(485, 260, 605, 260, 'error', 3),
		infL: T(660, 335, 'infected body cell dies', 15, { tone: 'muted' }),
		note: T(400, 395, 'Killing infected cells directly: cell-mediated immunity', 17, {
			tone: 'error'
		})
	};
	for (let i = 0; i < 4; i++) {
		const a = (i / 4) * Math.PI * 2 + 0.6;
		out[`vi${i}`] = circle(660 + 30 * Math.cos(a), 260 + 30 * Math.sin(a), 6, {
			tone: 'error',
			filled: true
		});
	}
	return out;
}

// ── Step 8: primary and secondary response ─────────────────────────────────
const G: Frame = { x: 100, y: 80, w: 600, h: 250, xmin: 0, xmax: 70, ymin: 0, ymax: 10 };
const sxG = (v: number) => G.x + ((v - G.xmin) / (G.xmax - G.xmin)) * G.w;
const syG = (v: number) => G.y + G.h - ((v - G.ymin) / (G.ymax - G.ymin)) * G.h;
const bump = (t: number, start: number, rise: number, peak: number, fall: number) => {
	if (t < start) return 0;
	const u = t - start;
	return u < rise ? peak * (u / rise) ** 2 : peak * Math.exp(-(u - rise) / fall);
};
const response = (t: number) => Math.min(9.8, bump(t, 6, 9, 1.6, 8) + bump(t, 37, 6, 8.5, 14));
function curve(): Entities {
	const pts: number[] = [];
	for (let t = 0; t <= 70; t += 0.5) pts.push(t, Math.round(response(t) * 1000) / 1000);
	return {
		ax: axes(G, { xstep: 10, ystep: 100, xlabel: 'days', ylabel: 'antibody level in the blood' }),
		r: plot(G, pts, { tone: 'blue', width: 3.5 }),
		e1: segment(sxG(0), 395, sxG(0), 372, { arrow: 'end', width: 2.5, tone: 'error' }),
		e1L: T(sxG(0) + 8, 410, 'first meeting', 15, { tone: 'error', anchor: 'start' }),
		e2: segment(sxG(35), 395, sxG(35), 372, { arrow: 'end', width: 2.5, tone: 'error' }),
		e2L: T(sxG(35) + 8, 410, 'same germ again', 15, { tone: 'error', anchor: 'start' }),
		p1: T(sxG(16), syG(1.6) - 30, 'primary: slow, small', 15, { tone: 'blue' }),
		p2: T(sxG(52), syG(8.5) - 6, 'secondary: fast, big', 15, { tone: 'blue', anchor: 'start' })
	};
}

// ── Step 9: active and passive ─────────────────────────────────────────────
function activePassive(): Entities {
	return {
		t: table(
			40,
			60,
			[
				['', 'Active immunity', 'Passive immunity'],
				['Antibodies made by', 'your own B cells', 'someone else (ready-made)'],
				['Examples', 'an infection; a vaccine', 'colostrum, placenta, antivenom'],
				['Starts', 'slowly (days to weeks)', 'at once'],
				['Lasts', 'years, often (memory cells)', 'weeks to months']
			],
			{ colW: [180, 270, 270], rowH: 54, size: 16 }
		),
		note: T(400, 360, 'A baby borrows its mother’s antibodies until its own system is ready', 16, {
			bold: false
		})
	};
}

const lesson: LessonInput = {
	id: 'adaptive-immunity',
	title: 'Antibodies and T cells: an army that learns',
	summary:
		'Your body makes antibodies against viruses that did not exist when you were born. See how B and T cells, a library of millions of antibody shapes, and memory cells let your defences learn.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['innate-immunity'],
	metrics: [
		{ key: 'cells', label: 'Cells' },
		{ key: 'response', label: 'Response' }
	],
	goals: [
		{ text: 'Name B and T lymphocytes and where they mature', step: 2 },
		{ text: 'Describe the H₂L₂ structure of an antibody', step: 3 },
		{ text: 'Explain clonal selection from a ready-made library', step: 5 },
		{ text: 'Tell humoral from cell-mediated immunity', step: 7 },
		{ text: 'Compare primary and secondary responses, and active and passive immunity', step: 9 }
	],
	steps: [
		{
			short: 'A new virus',
			chapter: 'problem',
			title: 'An antibody for a virus you had never met',
			body: [
				'The virus that causes COVID-19 first appeared at the end of 2019. Yet within about two weeks of infection, most people’s blood held antibodies that fit it closely, including people born decades before it existed.',
				'Nobody’s body had seen it before. <b>How could it make exactly the right antibody?</b>'
			],
			changes: ['+ a person', '+ a new virus', '+ an antibody with a “?”'],
			metrics: { cells: '?', response: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'B and T cells',
			chapter: 'explore',
			title: 'Two kinds of lymphocyte',
			body: [
				'The innate defences treat every germ alike. A second system learns to recognise one germ at a time and remembers it: <b>acquired</b> or <b>adaptive immunity</b>. Its workers are two kinds of <b>lymphocyte</b>, white cells with a large nucleus.',
				'Both are made in the <b>bone marrow</b>. <b>B cells</b> mature there; <b>T cells</b> move to the <b>thymus</b>, a gland behind the breastbone, to mature (T for thymus).'
			],
			changes: ['− person and virus', '+ bone marrow', '+ a B cell and a T cell', '+ the thymus'],
			metrics: { cells: 'B and T', response: '?' },
			scene: { entities: origins() }
		},
		{
			short: 'The antibody',
			chapter: 'explore',
			title: 'An antibody is a Y',
			body: [
				'B cells make <b>antibodies</b>: Y-shaped proteins built from four chains, two long <b>heavy chains</b> and two short <b>light chains</b>, held by chemical bonds. NCERT writes this as <b>H₂L₂</b>.',
				'The tips of the two arms are the <b>antigen-binding sites</b>. Any molecule an antibody can recognise is an <b>antigen</b>, often a protein on a germ’s surface. Each antibody fits one antigen, as a key fits one lock. The main classes are IgG, IgA, IgM and IgE (Ig = immunoglobulin).'
			],
			changes: [
				'− cells',
				'+ an antibody: heavy chains blue, light chains amber',
				'+ antigen-binding sites at the tips'
			],
			metrics: { cells: 'B cells', response: '?' },
			scene: { entities: antibody(true, false) }
		},
		{
			short: 'The library',
			chapter: 'insight',
			title: 'The answer was made in advance',
			body: [
				'Here is the trick. As each B cell matures, it cuts and rejoins pieces of its antibody genes in a random combination. So every B cell makes its own shape of antibody, and wears it on its surface. You carry <b>millions</b> of different shapes, made before any germ arrives.',
				'When a new virus turns up, it is almost certain that a few B cells happen to fit one of its antigens. <b>The virus picks the antibody; the body does not design it.</b> Susumu Tonegawa won the 1987 Nobel Prize for finding this gene shuffling.'
			],
			changes: [
				'− antibody',
				'+ a row of B cells, each with a different shape',
				'+ an antigen; one cell fits'
			],
			metrics: { cells: 'B cells', response: '?' },
			scene: { entities: library(true) }
		},
		{
			short: 'Copy the winner',
			chapter: 'explore',
			title: 'Copying the winner',
			body: [
				'The B cell that fits, helped by T cells, divides again and again into a <b>clone</b> of identical cells. Most become <b>plasma cells</b>, factories that release about 2,000 antibodies a second. Some become <b>memory cells</b>, which stay in the body for years.',
				'Choosing the cell that fits and multiplying it is called <b>clonal selection</b>. It takes days, which is why the first infection makes you ill before you recover.'
			],
			changes: ['− the other B cells', '+ plasma cells releasing antibodies', '+ memory cells'],
			metrics: { cells: 'plasma and memory', response: 'days to start' },
			scene: { entities: clones() }
		},
		{
			short: 'What they do',
			chapter: 'explore',
			title: 'What antibodies actually do',
			body: [
				'An antibody does not kill a germ by itself. It sticks. Coating a virus’s spikes stops it entering cells (<b>neutralising</b>). Each Y has two arms, so antibodies can stick germs together in <b>clumps</b>, and they mark germs so phagocytes find and eat them faster.',
				'Antibodies float in blood and body fluids, so this is called <b>humoral immunity</b> (old medicine called body fluids “humours”).'
			],
			changes: ['− clone', '+ a virus coated in antibodies', '+ bacteria clumped together'],
			metrics: { cells: 'antibodies', response: 'humoral' },
			scene: { entities: attack() }
		},
		{
			short: 'T cells',
			chapter: 'explore',
			title: 'T cells: orders and executions',
			body: [
				'Antibodies cannot reach a virus once it is inside a cell. That job falls to T cells. <b>Helper T cells</b> recognise the germ and switch on both B cells and killer cells. <b>Killer (cytotoxic) T cells</b> find body cells that show signs of infection and make them die.',
				'This is <b>cell-mediated immunity</b>. It is also why a transplanted organ can be rejected: T cells treat it as foreign.'
			],
			changes: [
				'− virus and bacteria',
				'+ helper T cell',
				'+ a B cell and a killer T cell',
				'+ an infected cell being killed'
			],
			metrics: { cells: 'helper and killer T', response: 'cell-mediated' },
			scene: { entities: tCells() }
		},
		{
			short: 'Second time',
			chapter: 'derive',
			title: 'Why the second time is different',
			body: [
				'The first meeting with a germ gives a <b>primary response</b>: slow (about a week or more to build up) and fairly small. Meanwhile the germ has time to make you ill.',
				'Memory cells change the next meeting. They recognise the germ at once, so the <b>secondary response</b> comes within days and is much larger. Often the germ is gone before you notice anything. NCERT calls this the <b>anamnestic</b> response (“remembering”).'
			],
			changes: ['− T cells', '+ antibody level over 70 days', '+ two meetings with the same germ'],
			metrics: { cells: 'memory cells', response: 'faster, bigger' },
			scene: { entities: curve() }
		},
		{
			short: 'Active, passive',
			chapter: 'explore',
			title: 'Making antibodies, or borrowing them',
			body: [
				'When your own B cells make antibodies, after an infection or a vaccine, that is <b>active immunity</b>. It is slow to start but leaves memory.',
				'Antibodies can also be given ready-made: <b>passive immunity</b>. A foetus receives antibodies (IgG) through the placenta, and the first yellowish milk, <b>colostrum</b>, is rich in IgA. After a snakebite, <b>antivenom</b> gives ready-made antibodies against the venom. Passive protection works at once but fades within weeks to months.'
			],
			changes: ['− graph', '+ a table: active and passive immunity'],
			metrics: { cells: 'yours or borrowed', response: 'active or passive' },
			scene: { entities: activePassive() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Adaptive (acquired) immunity</b> recognises one germ at a time and remembers it.</li><li><b>B cells</b> mature in the bone marrow, <b>T cells</b> in the thymus.</li><li>An <b>antibody</b> is a Y of four chains, <b>H₂L₂</b>; its tips bind one <b>antigen</b>. Classes: IgG, IgA, IgM, IgE.</li><li>Millions of shapes are made in advance; the germ selects one (<b>clonal selection</b>) → <b>plasma cells</b> and <b>memory cells</b>.</li><li><b>Humoral</b> (antibodies) and <b>cell-mediated</b> (T cells) responses.</li><li><b>Primary</b> response slow and small; <b>secondary</b> fast and big. <b>Active</b> vs <b>passive</b> immunity.</li></ul>',
				'So what: memory cells are why you rarely catch chickenpox twice, and they are what every vaccine sets out to create.'
			],
			callout: { kind: 'next', text: 'Next: how vaccines are made, from weakened germs to mRNA.' },
			changes: ['− table', '+ the labelled antibody with an antigen'],
			metrics: { cells: 'B and T', response: 'learns and remembers' },
			scene: { entities: antibody(true, true) }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'How many protein chains make up one antibody molecule of the H₂L₂ type?',
			answer: 4,
			explain: 'H₂L₂ means two heavy chains and two light chains, four in all.'
		},
		{
			kind: 'choice',
			question:
				'A farmer bitten by a cobra is given antivenom in hospital. What kind of immunity is this?',
			choices: [
				{ text: 'Active immunity, because his body now fights the venom' },
				{ text: 'Passive immunity: ready-made antibodies that act at once', correct: true },
				{ text: 'Innate immunity, because it works on any venom' }
			],
			explain:
				'Antivenom contains antibodies made in another animal, so it works immediately but leaves no memory.'
		},
		{
			kind: 'choice',
			question:
				'Someone says: “When a new virus arrives, the body studies it and designs a new antibody to fit.” What is closer to the truth?',
			choices: [
				{ text: 'The body copies the virus’s genes to build the antibody' },
				{ text: 'Antibodies change their shape until they fit' },
				{
					text: 'B cells with millions of random shapes already exist; the ones that fit are selected and multiplied',
					correct: true
				}
			],
			explain:
				'This is clonal selection: the matching cells are chosen from a ready-made library, then copied.'
		},
		{
			kind: 'choice',
			question: 'Why does a second infection with the same germ often pass without any illness?',
			choices: [
				{ text: 'Memory cells start a faster, much larger antibody response', correct: true },
				{ text: 'The germ becomes weaker each time it infects someone' },
				{ text: 'Antibodies from the first infection stay at their peak level for life' },
				{ text: 'The skin learns to block that germ' }
			],
			explain:
				'Antibody levels fall after the first infection, but memory cells remain and respond within days.'
		}
	]
};

export default lesson;
