import type { Entity, Tone } from '@dfs/engine';
import { group, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/botany/hooks/README.md (hook-advanced).
 *
 * How basmati is checked (Campbell on PCR and gels; published basmati
 * microsatellite assays): microsatellites (SSRs) are short DNA units repeated
 * side by side; varieties differ in how many repeats they carry at a site.
 * PCR copies the stretch between two primers; gel electrophoresis pulls the
 * negatively charged DNA towards the + electrode, shorter pieces moving
 * further. A mixed sample shows the bands of both varieties. The UK code of
 * practice for basmati sets a limit of 7 % non-basmati rice.
 *
 * The repeat counts (8 and 14) and the band positions are an example, not a
 * real basmati marker. Band brightness on the slider is a picture: brighter
 * means more of that variety's DNA; real labs measure the share with
 * fluorescent primers and machines that read band strength.
 * Bags, grains, the DNA strip and the gel are drawn from generic shapes.
 */

type Entities = Record<string, Entity>;

/** Points of an ellipse. */
function ell(cx: number, cy: number, rx: number, ry: number, n = 16): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

// ── Step 1: two bags ────────────────────────────────────────────────────────

/** A rice bag with a few long grains in front of it. */
function bag(id: string, cx: number, name: string): Entities {
	const out: Entities = {
		[`${id}Bag`]: polygon([cx - 90, 120, cx + 90, 120, cx + 100, 330, cx - 100, 330], {
			tone: 'given',
			fill: 0.2,
			width: 2.5
		}),
		[`${id}Tie`]: segment(cx - 70, 140, cx + 70, 140, { tone: 'accent', width: 3 }),
		[`${id}Name`]: text(cx, 200, name, { size: 22 }),
		[`${id}Label`]: text(cx, 236, '“long-grain basmati”', { size: 16, bold: false })
	};
	for (let i = 0; i < 5; i++) {
		const x = cx - 64 + i * 32;
		out[`${id}G${i}`] = polygon(ell(x, 370 + (i % 2) * 14, 14, 4), {
			tone: 'muted',
			fill: 0.15,
			width: 1.5
		});
	}
	return out;
}

function puzzle(): Entities {
	return {
		...bag('a', 200, 'Bag A'),
		...bag('b', 600, 'Bag B'),
		same: text(400, 70, 'same look, same smell, same price tag', { size: 18, bold: false }),
		q: text(400, 225, '?', { size: 56, tone: 'unknown' }),
		qT: text(400, 420, 'One of them has cheaper rice mixed in. Which?', {
			size: 18,
			tone: 'unknown'
		})
	};
}

// ── Step 2: clues that overlap ──────────────────────────────────────────────

/** A range bar for one clue: two overlapping bands. */
function clue(id: string, y: number, name: string, a: [number, number], b: [number, number]) {
	return {
		[`${id}T`]: text(40, y, name, { size: 18, anchor: 'start' }),
		[`${id}A`]: rect(a[0], y + 22, a[1] - a[0], 18, { tone: 'result', fill: 0.45, width: 1.5 }),
		[`${id}B`]: rect(b[0], y + 46, b[1] - b[0], 18, { tone: 'accent', fill: 0.45, width: 1.5 })
	};
}

function clues(): Entities {
	return {
		keyA: rect(470, 40, 24, 16, { tone: 'result', fill: 0.45, width: 1.5 }),
		keyAT: text(504, 48, 'basmati varieties', { size: 16, anchor: 'start' }),
		keyB: rect(470, 70, 24, 16, { tone: 'accent', fill: 0.45, width: 1.5 }),
		keyBT: text(504, 78, 'other long-grain rice', { size: 16, anchor: 'start' }),
		...clue('len', 110, 'Grain length', [300, 640], [200, 520]),
		...clue('aro', 200, 'Aroma', [360, 700], [260, 560]),
		...clue('cook', 290, 'Cooked: long and fluffy?', [330, 680], [250, 560]),
		note: text(400, 400, 'Each clue overlaps: a sketch of the idea, not measurements', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 3: microsatellites (toggle) ────────────────────────────────────────

const REPEATS = { basmati: 8, other: 14 };

function strip(variety: 'basmati' | 'other'): Entities {
	const n = REPEATS[variety];
	const unit = 30;
	const flank = 70;
	const total = 2 * flank + 14 * unit;
	const x0 = 400 - total / 2;
	const y = 190;
	const out: Entities = {
		flankL: rect(x0, y, flank, 36, { tone: 'unknown', fill: 0.25, width: 1.5 }),
		flankR: rect(x0 + flank + n * unit, y, flank, 36, { tone: 'unknown', fill: 0.25, width: 1.5 }),
		primerL: segment(x0 + 6, y - 18, x0 + flank - 6, y - 18, {
			tone: 'given',
			width: 4,
			arrow: 'end'
		}),
		primerR: segment(x0 + 2 * flank + n * unit - 6, y + 54, x0 + flank + n * unit + 6, y + 54, {
			tone: 'given',
			width: 4,
			arrow: 'end'
		}),
		primerT: text(x0, y - 44, 'primers: where copying starts', {
			size: 15,
			tone: 'given',
			anchor: 'start'
		})
	};
	for (let i = 0; i < 14; i++) {
		const on = i < n;
		out[`r${i}`] = rect(x0 + flank + i * unit, y, on ? unit : 0, 36, {
			tone: 'blue',
			fill: on ? 0.35 : 0,
			width: on ? 1.5 : 0
		});
		out[`rt${i}`] = text(x0 + flank + i * unit + unit / 2, y + 18, on ? 'GA' : '', {
			size: 14,
			tone: 'blue'
		});
	}
	out.count = text(400, 300, `${n} repeats of “GA”`, { size: 24, tone: 'blue' });
	out.who = text(
		400,
		340,
		variety === 'basmati'
			? 'in this example: the basmati version'
			: 'in this example: the cheaper rice',
		{ size: 17, bold: false }
	);
	out.len = text(
		400,
		380,
		variety === 'basmati' ? 'a shorter piece of DNA' : 'a longer piece of DNA',
		{
			size: 18,
			tone: variety === 'basmati' ? 'result' : 'accent'
		}
	);
	out.note = text(400, 60, 'one stretch of rice DNA (a microsatellite)', { size: 18 });
	return out;
}

// ── Steps 4–5: the gel ──────────────────────────────────────────────────────

const GX = 440; // gel left
const GW = 320;
const GY = 70; // gel top
const GH = 320;
const LANES = ['basmati', 'other', 'sample'];
const laneX = (i: number) => GX + 60 + i * 100;
const Y_OTHER = 210; // longer piece: moves less
const Y_BASMATI = 300; // shorter piece: moves further

function band(id: string, i: number, y: number, fill: number): Entities {
	return {
		[id]: rect(laneX(i) - 32, y - 7, 64, 14, {
			tone: 'unknown',
			fill: Math.max(0, Math.min(0.9, fill)),
			width: fill > 0.02 ? 1 : 0
		})
	};
}

/** The gel with its reference lanes, and the sample lane holding `share` (0–1) of other rice. */
function gel(share: number | null): Entities {
	const out: Entities = {
		gel: rect(GX, GY, GW, GH, { tone: 'teal', fill: 0.12, width: 2 }),
		minus: text(GX - 18, GY + 20, '−', { size: 26, tone: 'ink' }),
		plus: text(GX - 18, GY + GH - 14, '+', { size: 26, tone: 'ink' }),
		flow: segment(GX - 18, GY + 60, GX - 18, GY + GH - 50, {
			tone: 'muted',
			width: 2,
			arrow: 'end'
		})
	};
	LANES.forEach((name, i) => {
		out[`well${i}`] = rect(laneX(i) - 32, GY + 14, 64, 10, { tone: 'ink', fill: 0.6, width: 1 });
		out[`lane${i}`] = text(laneX(i), GY + GH + 22, name, { size: 15 });
	});
	Object.assign(out, band('bB', 0, Y_BASMATI, 0.85), band('bO', 1, Y_OTHER, 0.85));
	if (share !== null) {
		// Brighter = more DNA; equal at a 50 : 50 mix (a picture, not a measurement).
		const other = share === 0 ? 0 : 0.15 + 1.4 * share;
		Object.assign(
			out,
			band('sB', 2, Y_BASMATI, Math.max(0.85 - 0.2 * share, other)),
			band('sO', 2, Y_OTHER, other)
		);
	}
	return out;
}

function gelExplained(): Entities {
	return {
		...gel(null),
		s1: panel(
			30,
			70,
			370,
			[
				'1. DNA from a handful of grains',
				'2. PCR copies the repeat stretch',
				'3. Copies go into wells in a gel',
				'4. A current pulls DNA towards +',
				'5. Shorter pieces move further'
			],
			{ title: 'Reading the repeats', size: 16, lineH: 34, highlight: 4 }
		),
		longT: text(GX + GW - 6, Y_OTHER - 22, 'longer', { size: 14, tone: 'accent', anchor: 'end' }),
		shortT: text(GX + GW - 6, Y_BASMATI + 28, 'shorter', {
			size: 14,
			tone: 'result',
			anchor: 'end'
		})
	};
}

function mixScene(pct: number): Entities {
	const share = pct / 100;
	return {
		...gel(share),
		bags: text(220, 110, `sample: ${100 - pct} % basmati`, { size: 22, tone: 'result' }),
		bags2: text(220, 146, `${pct} % cheaper rice`, {
			size: 22,
			tone: pct > 0 ? 'accent' : 'muted'
		}),
		...grains(pct),
		verdict: text(220, 400, pct === 0 ? 'one band: pure basmati' : 'an extra band: mixed', {
			size: 20,
			tone: pct === 0 ? 'result' : 'error'
		})
	};
}

/** 20 grains, the first `pct`% of them drawn as the cheaper rice. */
function grains(pct: number): Entities {
	const out: Entities = {};
	const other = Math.round((20 * pct) / 100);
	for (let i = 0; i < 20; i++) {
		const x = 80 + (i % 5) * 70;
		const y = 200 + Math.floor(i / 5) * 40;
		out[`g${i}`] = polygon(ell(x, y, 24, 7), {
			tone: i < other ? 'accent' : 'result',
			fill: 0.4,
			width: 1.5
		});
	}
	return out;
}

const mixMetrics = (pct: number) => ({
	share: `${pct} %`,
	bands: pct === 0 ? '1 (basmati)' : '2 (mixed)'
});

// ── Step 6: what a lab does ─────────────────────────────────────────────────

function pipeline(): Entities {
	const stages: [string, string][] = [
		['grains', 'a handful'],
		['DNA', 'from the cells'],
		['PCR', 'copy the repeats'],
		['gel', 'sort by size'],
		['bands', 'match the pattern']
	];
	const out: Entities = {};
	stages.forEach(([a, b], i) => {
		const x = 90 + i * 155;
		out[`st${i}`] = group(x, 150, 130, 80, { style: 'box', tone: 'unknown', filled: true });
		out[`st${i}T`] = text(x, 140, a, { size: 20 });
		out[`st${i}S`] = text(x, 168, b, { size: 14, bold: false, w: 120 });
		if (i < stages.length - 1)
			out[`ar${i}`] = segment(x + 66, 150, x + 89, 150, { tone: 'muted', width: 2, arrow: 'end' });
	});
	out.any = text(400, 260, 'Rice, wheat, saffron, tea, timber or a fish fillet:', {
		size: 18,
		bold: false
	});
	out.any2 = text(400, 292, 'any living thing carries DNA that can be read', {
		size: 20,
		tone: 'result'
	});
	out.limit = text(400, 370, 'UK code of practice: at most 7 % non-basmati rice', {
		size: 17,
		tone: 'accent'
	});
	return out;
}

// ── Step 7: the Advanced layer ──────────────────────────────────────────────

function bigCard(
	id: string,
	cx: number,
	tone: Tone,
	num: string,
	title: string,
	lines: string[]
): Entities {
	const w = 340;
	const h = 330;
	const top = 30;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 44, cx - w / 2, top + 44],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 22, `${num} · ${title}`, { size: 18 })
	};
	lines.forEach((t, i) => {
		out[`${id}l${i}`] = text(cx, top + 86 + i * 54, t, { size: 16, bold: false });
	});
	return out;
}

function recap(): Entities {
	return {
		...bigCard('m12', 210, 'unknown', '12', 'Plant biotechnology', [
			'a whole plant from a speck of leaf',
			'cutting and copying DNA',
			'GM and gene-edited crops',
			'who owns plant knowledge?'
		]),
		...bigCard('m13', 590, 'result', '13', 'Plants, people, planet', [
			'crops and the Green Revolution',
			'medicines from plants',
			'succession and climate',
			'how to test a claim'
		]),
		oneLine: text(400, 405, 'Read the DNA, and the label can be checked', {
			size: 20,
			tone: 'result'
		})
	};
}

// ── Lesson ──────────────────────────────────────────────────────────────────

const UNKNOWN = { share: '?', bands: '?' };
const LAB = { share: 'from band strength', bands: '2 if mixed' };

const lesson: LessonInput = {
	id: 'hook-advanced',
	title: 'Is this basmati real?',
	summary:
		'Two bags of long-grain rice look, smell and cook almost the same, but one has cheaper rice mixed in. How can a lab tell from a handful of grains?',
	level: 'advanced',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'share', label: 'Cheaper rice' },
		{ key: 'bands', label: 'Bands in the sample' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'Two bags of basmati',
			body: [
				'Basmati rice sells for more than most other rice, so mixing in cheaper long grains pays. Two bags look, smell and cook <b>almost the same</b>.',
				'One is pure basmati. The other has cheaper rice mixed in. From a handful of grains, how could a lab tell which is which?'
			],
			changes: ['+ two bags', '+ grains', '+ question'],
			metrics: UNKNOWN,
			scene: { entities: puzzle() }
		},
		{
			short: 'Clues that fail',
			chapter: 'insight',
			title: 'Looks and smell overlap',
			body: [
				'Measure the grains? Some other long-grain rices are as long as basmati. Sniff them? Other rices are fragrant too. Cook them? Judging fluffiness and aroma depends on who is tasting.',
				'Every clue you can see or smell <b>overlaps</b> between varieties. A cheaper rice chosen to look like basmati passes them all.'
			],
			changes: ['− bags', '+ three clues, each overlapping'],
			metrics: UNKNOWN,
			scene: { entities: clues() }
		},
		{
			short: 'Count the repeats',
			chapter: 'technique',
			title: 'A stutter in the DNA',
			body: [
				'Rice DNA has short stretches where a tiny unit repeats side by side, like GA GA GA GA. These are <b>microsatellites</b>.',
				'Different varieties often carry a different number of repeats at the same place. Switch varieties: more repeats make a <b>longer</b> piece of DNA. The DNA does not change when the grain is polished or packed.'
			],
			changes: ['− clues', '+ a stretch of DNA', '+ toggle'],
			metrics: UNKNOWN,
			interact: {
				kind: 'toggle',
				key: 'variety',
				label: 'Variety',
				value: 'basmati',
				options: [
					{ value: 'basmati', label: 'Basmati' },
					{ value: 'other', label: 'Cheaper rice' }
				]
			},
			scene: { entities: strip('basmati') },
			live: (v) => ({
				scene: { entities: strip(String(v.variety) === 'other' ? 'other' : 'basmati') }
			})
		},
		{
			short: 'Copy and sort',
			chapter: 'technique',
			title: 'PCR and a gel',
			body: [
				'One grain holds far too little DNA to see. <b>PCR</b> (the polymerase chain reaction) copies the repeat stretch millions of times.',
				'The copies go into a slab of jelly, a <b>gel</b>. An electric current pulls DNA towards the + end; shorter pieces slip through faster and travel further. Each variety leaves its band at its own height.'
			],
			changes: ['− DNA strip', '+ gel with two known varieties', '+ steps panel'],
			metrics: UNKNOWN,
			scene: { entities: gelExplained() }
		},
		{
			short: 'Mix the rice',
			chapter: 'explore',
			title: 'An extra band appears',
			body: [
				'Now test a sample. Drag the slider to mix in more cheaper rice. Pure basmati gives one band. Mix in other rice and its band appears at its own height, <b>stronger as the share rises</b>.',
				'Real labs use more sensitive versions of this test that also measure how strong each band is, so they can estimate the share.'
			],
			changes: ['− steps panel', '+ sample lane', '+ grains', '+ slider'],
			metrics: mixMetrics(0),
			interact: {
				kind: 'slider',
				controls: [{ key: 'pct', label: 'Cheaper rice (%)', min: 0, max: 50, step: 5, value: 0 }]
			},
			scene: { entities: mixScene(0) },
			live: (v) => {
				const pct = Math.min(50, Math.max(0, Math.round(Number(v.pct) / 5) * 5));
				return { scene: { entities: mixScene(pct) }, metrics: mixMetrics(pct) };
			}
		},
		{
			short: 'Any DNA',
			chapter: 'insight',
			title: 'Reading a label in the DNA',
			body: [
				'This is how basmati is checked in practice: DNA from the grains, PCR, then the band pattern compared with known varieties. In the UK, for example, a code of practice allows no more than <b>7 %</b> non-basmati rice in a bag sold as basmati.',
				'Tests built the same way check seeds, spices and timber too.'
			],
			callout: {
				kind: 'warn',
				text: '“You can’t test something as ordinary as rice for DNA” is the trap. Every living thing carries DNA, and so do many foods made from living things. Read the right stretch and it tells varieties apart.'
			},
			changes: ['− gel', '+ the lab’s steps', '+ the legal limit'],
			metrics: LAB,
			scene: { entities: pipeline() }
		},
		{
			short: 'Your Advanced path',
			chapter: 'recap',
			title: 'What you’ll learn next',
			body: [
				'You just used biotechnology to answer an everyday question. The Advanced layer goes further: tissue culture, cutting and copying DNA, GM and edited crops, who owns plant knowledge, crops and the Green Revolution, medicines from plants, succession and climate, and how to test a claim.',
				'<b>Every living thing carries a readable record of what it is.</b>'
			],
			callout: {
				kind: 'next',
				text: 'Start with tissue culture: how a lab grows a whole plant from a speck of leaf.'
			},
			changes: ['− lab steps', '+ module cards'],
			metrics: LAB,
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'On a gel, piece X has 20 repeats and piece Y has 9. Which travels further from the well?',
			choices: [
				{ text: 'X, because longer pieces are pushed harder' },
				{ text: 'Y, because shorter pieces slip through the gel faster', correct: true },
				{ text: 'Both stop at the same place, since both are DNA' }
			],
			explain:
				'The gel holds back long pieces more than short ones, so the shorter piece Y moves further towards the + end.'
		},
		{
			kind: 'choice',
			question: 'Why can a lab not tell basmati from look-alike rice by measuring grain length?',
			choices: [
				{ text: 'Grain length is impossible to measure accurately' },
				{ text: 'Basmati grains shrink when they are packed' },
				{ text: 'Grain lengths of basmati and some other rices overlap', correct: true },
				{ text: 'Basmati grains are always shorter than other rice' }
			],
			explain:
				'A trait that overlaps between varieties cannot separate them, while the number of DNA repeats at a marker can.'
		},
		{
			kind: 'choice',
			question: 'What does PCR do in a DNA test of rice?',
			choices: [
				{ text: 'Makes millions of copies of one chosen stretch of DNA', correct: true },
				{ text: 'Sorts DNA pieces by their size' },
				{ text: 'Changes the rice’s DNA to mark it' },
				{ text: 'Smells the grains for aroma compounds' }
			],
			explain:
				'PCR copies the stretch between two primers again and again, giving enough DNA for the gel to show.'
		}
	]
};

export default lesson;
