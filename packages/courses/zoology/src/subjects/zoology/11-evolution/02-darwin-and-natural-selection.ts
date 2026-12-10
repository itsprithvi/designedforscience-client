import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { axes, circle, plot, polygon, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 11, darwin-and-natural-selection.
 * The kit has no moth, giraffe or mouse: they are built here from polygons,
 * circles and segments. The bird is the kit's `animal('bird')`.
 * Facts: first dark (carbonaria) peppered moth (Biston betularia) recorded near
 * Manchester in 1848; about 98 % of moths there dark by 1895; UK Clean Air Act
 * 1956; the dark form became rare again (Cook et al. 2012, Majerus's Cambridge
 * study 2001–2007: birds ate more of the conspicuous moths). Van't Hof et al.
 * (Nature 2016): carbonaria is a transposable-element insertion in the cortex
 * gene, dated to about 1819. The line in step 3 is labelled schematic: only
 * its shape and the two dated facts are claimed. Darwin on HMS Beagle
 * 1831–1836; read Malthus 1838; Wallace's letter from Ternate; joint papers
 * read at the Linnean Society on 1 July 1858; On the Origin of Species 1859.
 * "Survival of the fittest": Herbert Spencer, Principles of Biology (1864);
 * Darwin used it from the 5th edition (1869). Lamarck, Philosophie zoologique
 * (1809). Weismann (1889): tails cut in five generations of mice, 901 young,
 * none born with a shortened tail.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

/** A peppered moth seen from above, wings spread; about 80 × 40 at k = 1. */
function moth(p: string, x: number, y: number, dark: boolean, k = 1): Entities {
	const K = (v: number) => R(v * k);
	const tone: Tone = dark ? 'ink' : 'muted';
	const fill = dark ? 0.85 : 0.12;
	const out: Entities = {
		[`${p}fl`]: polygon(
			[x, y - K(4), x - K(40), y - K(14), x - K(42), y + K(4), x - K(6), y + K(8)],
			{ tone, fill, width: 1.5 }
		),
		[`${p}fr`]: polygon(
			[x, y - K(4), x + K(40), y - K(14), x + K(42), y + K(4), x + K(6), y + K(8)],
			{ tone, fill, width: 1.5 }
		),
		[`${p}hl`]: polygon([x, y + K(4), x - K(26), y + K(12), x - K(10), y + K(22)], {
			tone,
			fill,
			width: 1.5
		}),
		[`${p}hr`]: polygon([x, y + K(4), x + K(26), y + K(12), x + K(10), y + K(22)], {
			tone,
			fill,
			width: 1.5
		}),
		[`${p}b`]: polygon(ell(x, y + K(4), K(4), K(15), 12), { tone: 'ink', fill: 0.9, width: 1 })
	};
	if (!dark)
		[
			[-28, -4],
			[-18, 2],
			[22, -6],
			[30, 1],
			[-14, 14],
			[14, 13]
		].forEach(([dx, dy], i) => {
			out[`${p}s${i}`] = circle(x + K(dx!), y + K(dy!), K(1.8), { tone: 'ink', filled: true });
		});
	return out;
}

/** A tree trunk from y 40 to 420. */
function trunk(p: string, x: number, w: number, soot: boolean): Entities {
	const out: Entities = {
		[`${p}t`]: rect(x - w / 2, 40, w, 380, {
			tone: soot ? 'ink' : 'muted',
			fill: soot ? 0.72 : 0.12,
			width: 2
		})
	};
	if (!soot)
		[
			[-0.3, 90],
			[0.25, 210],
			[-0.2, 330],
			[0.3, 380]
		].forEach(([f, y], i) => {
			out[`${p}l${i}`] = polygon(ell(x + f! * w, y!, w * 0.12, 16), {
				tone: 'result',
				fill: 0.18,
				width: 1
			});
		});
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...trunk('tr', 240, 220, true),
		...moth('pm', 200, 150, false),
		...moth('dm', 280, 290, true),
		q: text(240, 225, '?', { size: 34, tone: 'unknown' }),
		h: text(590, 90, 'Near Manchester, England', { size: 18 }),
		a: text(590, 150, '1848: first dark moth recorded', { size: 16, bold: false }),
		b: text(590, 190, '1895: about 98 % are dark', { size: 16, bold: false }),
		c: text(590, 250, 'after clean-air laws,', { size: 16, bold: false }),
		d: text(590, 276, 'pale moths came back', { size: 16, bold: false }),
		e: text(590, 350, 'Why?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: which moth does the bird see? (toggle) ──────────────────────────
function birdView(bark: string) {
	const soot = bark === 'soot';
	const seenX = soot ? 290 : 380;
	const seenY = soot ? 160 : 300;
	return {
		scene: {
			entities: {
				...trunk('tr', 330, 260, soot),
				...moth('pm', 290, 160, false),
				...moth('dm', 380, 300, true),
				ring: circle(seenX, seenY + 4, 52, { tone: 'error', dashed: true }),
				bird: animal(640, 200, 'bird', { s: 0.6, facing: 'left' }),
				look: segment(590, 205, seenX + 56, seenY + 4, {
					arrow: 'end',
					tone: 'error',
					width: 2,
					dashed: true
				}),
				t1: text(650, 290, soot ? 'pale moth stands out' : 'dark moth stands out', {
					size: 16,
					tone: 'error'
				}),
				t2: text(650, 316, 'and is eaten more often', { size: 16, bold: false }),
				t3: text(650, 370, soot ? 'dark moth is hidden' : 'pale moth is hidden', {
					size: 16,
					tone: 'result'
				})
			}
		},
		metrics: { bark: soot ? 'sooty' : 'lichen', dark: '?' }
	};
}

// ── Step 3: the record ──────────────────────────────────────────────────────
const F: Frame = { x: 110, y: 60, w: 600, h: 300, xmin: 1840, xmax: 2010, ymin: 0, ymax: 100 };
const SX = (v: number) => R(F.x + ((v - F.xmin) / (F.xmax - F.xmin)) * F.w);
const SY = (v: number) => R(F.y + F.h - ((v - F.ymin) / (F.ymax - F.ymin)) * F.h);

function record(): Entities {
	return {
		ax: axes(F, { xstep: 40, ystep: 25, xlabel: 'year', ylabel: '% dark' }),
		pl: plot(
			F,
			[1848, 1, 1865, 30, 1880, 80, 1895, 98, 1930, 97, 1960, 92, 1975, 75, 1990, 35, 2005, 5],
			{ tone: 'ink', width: 3 }
		),
		c1: segment(SX(1956), SY(100), SX(1956), SY(0), { tone: 'result', width: 2, dashed: true }),
		c1l: text(SX(1956) + 10, SY(100) - 16, 'clean-air law, 1956', {
			size: 15,
			tone: 'result',
			anchor: 'start'
		}),
		p1: circle(SX(1895), SY(98), 6, { tone: 'accent', filled: true }),
		p1l: text(SX(1895), SY(98) - 22, '≈ 98 % in 1895', { size: 15, tone: 'accent' }),
		sch: text(410, 420, 'shape of the change (schematic)', { size: 15, bold: false, tone: 'muted' })
	};
}

// ── Step 4: four ingredients ────────────────────────────────────────────────
function card(p: string, x: number, y: number, n: string, title: string, line: string): Entities {
	return {
		[`${p}r`]: rect(x, y, 350, 170, { tone: 'muted', fill: 0.06, width: 1.5 }),
		[`${p}n`]: text(x + 24, y + 28, n, { size: 20, tone: 'accent' }),
		[`${p}t`]: text(x + 44, y + 28, title, { size: 18, anchor: 'start' }),
		[`${p}l`]: text(x + 175, y + 152, line, { size: 15, bold: false })
	};
}

function ingredients(): Entities {
	const out: Entities = {
		...card('c1', 30, 40, '1', 'Variation', 'individuals differ'),
		...card('c2', 420, 40, '2', 'Inheritance', 'young resemble their parents'),
		...card('c3', 30, 240, '3', 'Too many young', 'more are born than can survive'),
		...card('c4', 420, 240, '4', 'Unequal success', 'some survive and breed more'),
		...moth('a1', 150, 110, false, 0.8),
		...moth('a2', 260, 110, true, 0.8),
		...moth('b1', 520, 110, true, 0.8),
		...moth('b2', 680, 110, true, 0.6),
		ba: segment(570, 112, 640, 112, { arrow: 'end', width: 2 })
	};
	for (let i = 0; i < 14; i++)
		out[`e${i}`] = circle(70 + i * 20, 320, 6, { tone: 'given', filled: i < 3 });
	out.e = text(205, 350, 'a few of many eggs become adults', {
		size: 14,
		bold: false,
		tone: 'muted'
	});
	out.bar1 = rect(470, 300, 40, 40, { tone: 'muted', fill: 0.2, width: 1.5 });
	out.bar2 = rect(520, 285, 40, 55, { tone: 'ink', fill: 0.7, width: 1.5 });
	out.bar3 = rect(620, 315, 40, 25, { tone: 'muted', fill: 0.2, width: 1.5 });
	out.bar4 = rect(670, 270, 40, 70, { tone: 'ink', fill: 0.7, width: 1.5 });
	out.gen1 = text(515, 358, 'now', { size: 14, bold: false });
	out.gen2 = text(665, 358, 'next generation', { size: 14, bold: false });
	return out;
}

// ── Step 5: Darwin and Wallace ──────────────────────────────────────────────
function history(): Entities {
	const ev: [number, string, string, string][] = [
		[1831, '1831–36', 'Darwin sails on', 'HMS Beagle'],
		[1838, '1838', 'reads Malthus on', 'population limits'],
		[1858, '1858', 'Wallace’s letter;', 'joint papers read'],
		[1859, '1859', 'On the Origin', 'of Species']
	];
	const out: Entities = { line: segment(60, 230, 740, 230, { width: 3, tone: 'muted' }) };
	ev.forEach(([, y, a, b], i) => {
		const x = 130 + i * 180;
		const up = i % 2 === 0;
		out[`d${i}`] = circle(x, 230, 8, { tone: 'accent', filled: true });
		out[`y${i}`] = text(x, up ? 190 : 270, y, { size: 18, tone: 'accent' });
		out[`a${i}`] = text(x, up ? 120 : 320, a, { size: 16, bold: false });
		out[`b${i}`] = text(x, up ? 144 : 344, b, { size: 16, bold: false });
	});
	out.w = text(
		400,
		410,
		'Wallace was collecting in the Malay Archipelago (today Indonesia and Malaysia)',
		{
			size: 15,
			bold: false,
			tone: 'muted'
		}
	);
	return out;
}

// ── Step 6: fitness depends on the place ────────────────────────────────────
function fitness(): Entities {
	return {
		...trunk('ta', 200, 180, false),
		...trunk('tb', 600, 180, true),
		...moth('pa', 200, 150, false),
		...moth('da', 200, 290, true),
		...moth('pb', 600, 150, false),
		...moth('db', 600, 290, true),
		fa: circle(200, 154, 50, { tone: 'result' }),
		fb: circle(600, 294, 50, { tone: 'result' }),
		la: text(400, 130, 'clean bark:', { size: 16 }),
		la2: text(400, 156, 'pale moth is fitter', { size: 16, tone: 'result' }),
		lb: text(400, 290, 'sooty bark:', { size: 16 }),
		lb2: text(400, 316, 'dark moth is fitter', { size: 16, tone: 'result' })
	};
}

// ── Step 7: giraffes ────────────────────────────────────────────────────────
/** A simple giraffe facing right; (x, y) is the ground under its body. */
function giraffe(p: string, x: number, y: number, neck: number, k = 1): Entities {
	const K = (v: number) => R(v * k);
	const top = y - K(80) - K(neck);
	return {
		[`${p}body`]: polygon(ell(x, y - K(80), K(40), K(20)), { tone: 'given', fill: 0.4, width: 2 }),
		[`${p}neck`]: polygon(
			[x + K(26), y - K(92), x + K(40), top, x + K(52), top, x + K(42), y - K(80)],
			{ tone: 'given', fill: 0.4, width: 2 }
		),
		[`${p}head`]: polygon(ell(x + K(54), top, K(14), K(7)), { tone: 'given', fill: 0.5, width: 2 }),
		[`${p}l1`]: segment(x - K(28), y - K(66), x - K(28), y, { tone: 'given', width: K(5) }),
		[`${p}l2`]: segment(x - K(14), y - K(64), x - K(14), y, { tone: 'given', width: K(5) }),
		[`${p}l3`]: segment(x + K(16), y - K(64), x + K(16), y, { tone: 'given', width: K(5) }),
		[`${p}l4`]: segment(x + K(28), y - K(66), x + K(28), y, { tone: 'given', width: K(5) })
	};
}

function giraffes(): Entities {
	return {
		div: segment(400, 40, 400, 420, { tone: 'muted', width: 1.5, dashed: true }),
		hl: text(210, 40, 'Lamarck’s idea (wrong)', { size: 17, tone: 'error' }),
		...giraffe('g1', 90, 380, 90, 0.9),
		st: segment(146, 210, 146, 150, { arrow: 'end', tone: 'error', width: 2 }),
		stl: text(150, 125, 'stretches', { size: 15, bold: false }),
		ar: segment(190, 300, 230, 300, { arrow: 'end', width: 2 }),
		...giraffe('g2', 290, 380, 130, 0.9),
		x1: text(300, 420, 'born with the stretch?', { size: 15, tone: 'error' }),
		hr: text(600, 40, 'Darwin’s idea', { size: 17, tone: 'result' }),
		...giraffe('g3', 470, 380, 70, 0.7),
		...giraffe('g4', 580, 380, 110, 0.7),
		...giraffe('g5', 690, 380, 90, 0.7),
		ok: text(600, 402, 'young already differ;', { size: 14 }),
		ok2: text(600, 424, 'taller ones eat more in droughts', { size: 14 })
	};
}

// ── Step 8: Weismann's mice ─────────────────────────────────────────────────
function mouse(p: string, x: number, y: number, tail: boolean): Entities {
	return {
		[`${p}b`]: polygon(ell(x, y, 30, 16), { tone: 'muted', fill: 0.35, width: 1.5 }),
		[`${p}h`]: circle(x + 32, y - 6, 12, { tone: 'muted', filled: true }),
		[`${p}e`]: circle(x + 26, y - 20, 7, { tone: 'muted' }),
		[`${p}t`]: polygon(
			tail
				? [x - 30, y + 2, x - 55, y - 8, x - 75, y + 6]
				: [x - 30, y + 2, x - 34, y + 1, x - 36, y + 2],
			{
				open: true,
				tone: 'muted',
				width: 2.5
			}
		)
	};
}

function weismann(): Entities {
	const out: Entities = {
		h1: text(80, 60, 'parents: tails cut', { size: 16, anchor: 'start', tone: 'error' }),
		h2: text(80, 350, 'their young: full tails', { size: 16, anchor: 'start', tone: 'result' })
	};
	for (let g = 0; g < 5; g++) {
		const x = 120 + g * 140;
		Object.assign(out, mouse(`m${g}`, x, 130, false), mouse(`n${g}`, x, 300, true));
		out[`a${g}`] = segment(x, 160, x, 260, { arrow: 'end', width: 1.5, tone: 'muted' });
		out[`g${g}`] = text(x + 30, 210, `gen ${g + 1}`, { size: 14, bold: false, anchor: 'start' });
	}
	out.k = text(400, 400, 'August Weismann, 1880s: 901 young, not one with a shorter tail', {
		size: 16
	});
	return out;
}

// ── Step 9: where new variants come from ────────────────────────────────────
function mutation(): Entities {
	const bases = 'ATGCGTACCTGA'.split('');
	const out: Entities = {};
	bases.forEach((b, i) => {
		const x = 90 + i * 34;
		const changed = i === 6;
		out[`bx${i}`] = rect(x - 15, 80, 30, 36, {
			tone: changed ? 'error' : 'unknown',
			fill: changed ? 0.35 : 0.1,
			width: 1.5
		});
		out[`bt${i}`] = text(x, 98, b, { size: 17 });
	});
	out.ml = text(294, 150, 'a chance change in one gene (schematic)', { size: 16, tone: 'error' });
	out.a1 = segment(294, 170, 294, 220, { arrow: 'end', width: 2 });
	Object.assign(out, moth('mm', 294, 260, true, 1.1));
	out.m2 = text(294, 320, 'a dark moth (about 1819)', { size: 16 });
	out.c1 = text(620, 110, 'Mutation:', { size: 18, tone: 'error' });
	out.c2 = text(620, 138, 'random, not aimed at a need', { size: 15, bold: false });
	out.c3 = text(620, 250, 'Selection:', { size: 18, tone: 'result' });
	out.c4 = text(620, 278, 'not random: the bark decides', { size: 15, bold: false });
	out.c5 = text(620, 304, 'who leaves more young', { size: 15, bold: false });
	out.ar = segment(620, 160, 620, 220, { arrow: 'end', width: 2 });
	return out;
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...trunk('tb', 140, 160, true),
		...moth('pb', 140, 150, false),
		...moth('db', 140, 300, true),
		r1: text(260, 90, 'variation  +  inheritance', { size: 18, anchor: 'start' }),
		r2: text(260, 140, '+  more young than can survive', { size: 18, anchor: 'start' }),
		r3: text(260, 190, '+  unequal survival and breeding', { size: 18, anchor: 'start' }),
		r4: text(260, 250, '=  natural selection', { size: 20, anchor: 'start', tone: 'result' }),
		r5: text(260, 330, '“fittest” = best at leaving young here', {
			size: 17,
			anchor: 'start',
			tone: 'accent'
		}),
		r6: text(260, 375, 'acquired features are not inherited', {
			size: 17,
			anchor: 'start',
			tone: 'error'
		})
	};
}

const lesson: LessonInput = {
	id: 'darwin-and-natural-selection',
	title: 'Darwin, Wallace and the peppered moth',
	summary:
		'In industrial England dark moths took over within decades, then pale ones came back. Natural selection explains both: inherited variation plus unequal survival and breeding.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['adaptations', 'inheritance-basics'],
	metrics: [
		{ key: 'bark', label: 'Tree bark' },
		{ key: 'dark', label: 'Dark moths (Manchester)' }
	],
	goals: [
		{ text: 'Explain the rise and fall of dark peppered moths', step: 3 },
		{ text: 'State the four conditions for natural selection', step: 4 },
		{ text: 'Say what “fittest” means in biology', step: 6 },
		{ text: 'Explain why Lamarck’s inheritance of acquired characters fails', step: 8 }
	],
	steps: [
		{
			short: 'Dark moths',
			chapter: 'problem',
			title: 'Why did England’s moths turn black, then pale again?',
			body: [
				'The peppered moth (<i>Biston betularia</i>) is usually pale with black specks. In 1848 a collector near Manchester recorded an all-black one. By 1895 about 98 % of the peppered moths there were dark.',
				'After Britain passed clean-air laws in the 1950s, the pale form came back and the dark one became rare. <b>No moth chose its colour. So what changed?</b>'
			],
			changes: ['+ a sooty tree trunk with a pale and a dark moth', '+ the record from Manchester'],
			metrics: { bark: '?', dark: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'The bird’s view',
			chapter: 'explore',
			title: 'Switch the bark and see which moth a bird finds',
			body: [
				'Peppered moths rest on branches and trunks by day, where birds hunt them. Before industry, trunks were pale and patched with lichen. Factory soot killed the lichen and blackened the bark.',
				'Switch the bark. On clean bark the dark moth stands out; on sooty bark the pale one does. <b>Birds eat more of the moths they can see.</b>'
			],
			changes: ['~ a wider trunk; a bird looks at it', '+ a toggle: clean or sooty bark'],
			metrics: birdView('lichen').metrics,
			interact: {
				kind: 'toggle',
				key: 'bark',
				label: 'Tree bark',
				value: 'lichen',
				options: [
					{ value: 'lichen', label: 'clean, with lichen' },
					{ value: 'soot', label: 'blackened by soot' }
				]
			},
			scene: birdView('lichen').scene,
			live: (v) => birdView(String(v.bark))
		},
		{
			short: 'The record',
			chapter: 'prove',
			title: 'Up with the soot, down with the clean air',
			body: [
				'As soot spread in the 1800s, dark moths survived better and laid more eggs, so each generation had a bigger share of them. When the air was cleaned, the advantage reversed and the share fell.',
				'How we know birds are the cause: in the 1950s Bernard Kettlewell released marked moths of both colours and recaptured more of the camouflaged ones. From 2001 to 2007 Michael Majerus watched birds take more of the conspicuous moths in Cambridge, confirming it.'
			],
			changes: ['− the tree', '+ a graph: share of dark moths over time (schematic)'],
			metrics: { bark: 'sooty → clean', dark: '≈ 98 % (1895)' },
			scene: { entities: record() }
		},
		{
			short: 'Four ingredients',
			chapter: 'derive',
			title: 'Four facts that make selection happen',
			body: [
				'<b>1. Variation:</b> individuals of a species differ. <b>2. Inheritance:</b> many of those differences are passed from parents to young. <b>3. More young are born than can survive:</b> a female moth can lay hundreds of eggs, and most of her young die.',
				'<b>4. Unequal success:</b> those whose inherited features suit the place survive and breed more. Their features become more common in the next generation. That process is <b>natural selection</b>.'
			],
			changes: [
				'− the graph',
				'+ four cards: variation, inheritance, too many young, unequal success'
			],
			metrics: { bark: 'sooty → clean', dark: '≈ 98 % (1895)' },
			scene: { entities: ingredients() }
		},
		{
			short: 'Darwin, Wallace',
			chapter: 'explore',
			title: 'Two men, one idea',
			body: [
				'Charles Darwin sailed round the world on HMS Beagle from 1831 to 1836. In 1838 he read Thomas Malthus, who argued that populations grow faster than their food. Darwin saw that this struggle would favour some variants, and worked on the idea for twenty years.',
				'In 1858 Alfred Russel Wallace, collecting in the Malay Archipelago, sent Darwin an essay with the same idea. Their papers were read together in London on 1 July 1858. Darwin’s book <i>On the Origin of Species</i> followed in 1859.'
			],
			changes: ['− the cards', '+ a timeline: 1831, 1838, 1858, 1859'],
			metrics: { bark: 'sooty → clean', dark: '≈ 98 % (1895)' },
			scene: { entities: history() }
		},
		{
			short: '“Fittest”',
			chapter: 'insight',
			title: 'What “fittest” really means',
			body: [
				'“Survival of the fittest” is not Darwin’s phrase. The philosopher Herbert Spencer coined it in 1864, and Darwin later adopted it.',
				'In biology, <b>fitness</b> means how many surviving young an individual leaves, compared with others. It depends on the place: on sooty bark the dark moth is fitter; on clean bark the pale one is. Neither is stronger.'
			],
			callout: {
				kind: 'warn',
				text: 'Myth: “survival of the strongest.” A big, strong animal that leaves no young has zero fitness. Camouflage, resisting disease or finding mates can all count for more than strength.'
			},
			changes: ['− the timeline', '+ two trunks: the fitter moth ringed on each'],
			metrics: { bark: 'sooty → clean', dark: '≈ 98 % (1895)' },
			scene: { entities: fitness() }
		},
		{
			short: 'Lamarck',
			chapter: 'explore',
			title: 'An older idea: use it and pass it on',
			body: [
				'In 1809 the French naturalist Jean-Baptiste Lamarck proposed that body parts grow with use and shrink with disuse, and that such changes are passed to the young: the <b>inheritance of acquired characters</b>. His example: giraffes stretching for leaves would have young with longer necks.',
				'Darwin’s explanation is different. Young giraffes already vary in neck length. If taller ones survive and breed more, longer necks spread. (Biologists still debate which pressures mattered most for giraffes, such as reaching leaves or males fighting with their necks.)'
			],
			changes: ['− the moths', '+ Lamarck’s stretching giraffe', '+ Darwin’s varied giraffes'],
			metrics: { bark: 'sooty → clean', dark: '≈ 98 % (1895)' },
			scene: { entities: giraffes() }
		},
		{
			short: 'Why Lamarck fails',
			chapter: 'prove',
			title: 'Cut tails, whole tails',
			body: [
				'In the late 1880s the German biologist August Weismann cut off the tails of mice for five generations. Of 901 young, not one was born with a shorter tail.',
				'The reason: young develop from an egg and a sperm, and only changes in their DNA are inherited. Muscles built at the gym, a scar or a stretched neck change body cells, not the DNA passed on. Lamarck’s idea fails because <b>acquired characters are not inherited</b>.'
			],
			changes: [
				'− the giraffes',
				'+ five generations of mice: parents’ tails cut, young born with full tails'
			],
			metrics: { bark: 'sooty → clean', dark: '≈ 98 % (1895)' },
			scene: { entities: weismann() }
		},
		{
			short: 'Chance and choice',
			chapter: 'insight',
			title: 'Mutation is chance; selection is not',
			body: [
				'New inherited variants come from <b>mutations</b>, chance changes in DNA, and from the shuffling of genes in sexual reproduction. In 2016 researchers traced the dark moth to one change in a single gene (a piece of “jumping” DNA inserted into it), which first arose around 1819, decades before the first dark moth was recorded.',
				'Mutations happen whether or not they are needed. Selection then sorts them: in sooty woods, the dark variant was kept. Evolution does not aim at a goal, and animals do not “try” to adapt.'
			],
			callout: {
				kind: 'concept',
				text: 'Mendel’s rules are taught in Botany; here is the one-line version: each parent passes on one copy of each gene, and the copies do not blend. That is why a variant can spread without being diluted.'
			},
			changes: [
				'− the mice',
				'+ a gene with one change (schematic), giving a dark moth',
				'+ mutation (random) → selection (not random)'
			],
			metrics: { bark: 'sooty → clean', dark: '≈ 98 % (1895)' },
			scene: { entities: mutation() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Natural selection</b> needs inherited variation, more young than can survive, and unequal survival and reproduction.</li><li>Peppered moths: dark ones rose to about 98 % near Manchester by 1895 on sooty bark, and became rare again after clean-air laws.</li><li><b>Fitness</b> = surviving young left in that place; “survival of the fittest” is Herbert Spencer’s phrase.</li><li>Darwin and <b>Wallace</b> reached the idea independently; joint papers 1858, <i>Origin of Species</i> 1859.</li><li><b>Lamarck’s</b> inheritance of acquired characters fails: changes to the body in a lifetime do not reach the DNA in eggs and sperm.</li><li>Mutations arise by chance; selection is not random.</li></ul>',
				'The same logic explains why antibiotics and insect sprays stop working, the subject of the next lesson but one.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how do we know evolution happened? Fossils, bones and DNA.'
			},
			changes: ['− the gene', '+ the recipe for natural selection'],
			metrics: { bark: 'sooty → clean', dark: '≈ 98 % (1895)' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A biologist calls one deer “fitter” than another. What does that mean?',
			choices: [
				{ text: 'It is stronger and wins more fights' },
				{ text: 'It runs faster than the others' },
				{ text: 'It leaves more surviving young in that environment', correct: true },
				{ text: 'It is healthier and lives longer' }
			],
			explain:
				'In biology, fitness is measured by surviving offspring left in a given environment, not by strength or speed alone.'
		},
		{
			kind: 'choice',
			question:
				'A weightlifter builds big muscles. Will her children be born with bigger muscles because of it?',
			choices: [
				{
					text: 'No: changes to body cells during life do not alter the DNA in eggs and sperm',
					correct: true
				},
				{ text: 'Yes: that is how natural selection works' },
				{ text: 'Yes, but only if she trained for many years' },
				{ text: 'Only her sons will inherit them' }
			],
			explain: 'Acquired characters are not inherited; this is why Lamarck’s idea fails.'
		},
		{
			kind: 'choice',
			question: 'Why did dark peppered moths become common in sooty woods?',
			choices: [
				{ text: 'Soot stained the pale moths’ wings dark' },
				{ text: 'The moths changed colour to match the bark' },
				{ text: 'Soot caused the mutation for dark wings' },
				{ text: 'Birds found and ate more pale moths, so dark ones left more young', correct: true }
			],
			explain:
				'The dark variant already existed by chance; birds removing the more visible pale moths made it spread.'
		},
		{
			kind: 'choice',
			question: 'Which of these is NOT needed for natural selection?',
			choices: [
				{ text: 'Differences between individuals' },
				{ text: 'Animals trying to change to suit their surroundings', correct: true },
				{ text: 'Differences that are passed to the young' },
				{ text: 'More young born than can survive' }
			],
			explain:
				'Selection works on inherited variation that already exists; no effort or intention is involved.'
		}
	]
};

export default lesson;
