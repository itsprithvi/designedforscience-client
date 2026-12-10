import type { Entity, Tone } from '@dfs/engine';
import { dna } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 11, dna-replication.
 * Facts (NCERT Class 12 "Molecular Basis of Inheritance" 6.4; Campbell
 * ch. 16): semi-conservative replication, Meselson and Stahl 1958 (E. coli,
 * 15NH4Cl, CsCl density gradient: generation 0 heavy, generation 1 one
 * hybrid band, generation 2 hybrid and light in equal amounts). Taylor and
 * colleagues (1958) showed the same in Vicia faba (faba bean) root tips with
 * radioactive thymidine. Helicase unwinds; primase lays a short RNA primer;
 * DNA polymerase (DNA-dependent) adds nucleotides only to a 3′ end, so new
 * strands grow 5′ → 3′; leading strand continuous, lagging strand in Okazaki
 * fragments joined by DNA ligase; polymerase proofreads; final error rate
 * about one in 10^9–10^10 after proofreading and mismatch repair (Campbell:
 * about 1 in 10^10). Eukaryotic chromosomes have many origins. Onion
 * (Allium cepa) genome: about 16 billion base pairs per set (1C ≈ 16 Gb).
 * Built from generic shapes: the three models, the density tubes and bands,
 * the replication fork with leading and lagging strands.
 */

type Entities = Record<string, Entity>;

const OLD: Tone = 'unknown';
const NEW: Tone = 'teal';

/** Two strands as a short double bar (top tone a, bottom tone b), centred at (x, y). */
function duplex(
	id: string,
	x: number,
	y: number,
	a: Tone | Tone[],
	b: Tone | Tone[],
	w = 110
): Entities {
	const out: Entities = {};
	const draw = (k: string, yy: number, t: Tone | Tone[]) => {
		const parts = Array.isArray(t) ? t : [t];
		const pw = w / parts.length;
		parts.forEach((tone, i) => {
			out[`${id}${k}${i}`] = segment(
				x - w / 2 + i * pw + (i ? 1 : 0),
				yy,
				x - w / 2 + (i + 1) * pw,
				yy,
				{ tone, width: 7 }
			);
		});
	};
	draw('a', y - 8, a);
	draw('b', y + 8, b);
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function onion(): Entities {
	return {
		d: dna(400, 120, 'ATGCCGTAATGC'),
		n: text(400, 230, 'about 16 000 000 000 base pairs', { size: 26, tone: 'unknown' }),
		n2: text(400, 270, 'in one set of onion chromosomes; a root cell has two sets', {
			size: 16,
			bold: false
		}),
		q: text(400, 335, 'All copied before every division, with almost no mistakes. How?', {
			size: 18
		}),
		qq: text(400, 385, '?', { size: 32, tone: 'unknown' })
	};
}

// ── Step 2: three possible ways to copy ─────────────────────────────────────
function models(): Entities {
	const out: Entities = {};
	const cols: {
		x: number;
		name: string;
		kids: [[Tone | Tone[], Tone | Tone[]], [Tone | Tone[], Tone | Tone[]]];
	}[] = [
		{
			x: 140,
			name: 'conservative',
			kids: [
				[OLD, OLD],
				[NEW, NEW]
			]
		},
		{
			x: 400,
			name: 'semi-conservative',
			kids: [
				[OLD, NEW],
				[NEW, OLD]
			]
		},
		{
			x: 660,
			name: 'dispersive',
			kids: [
				[
					[OLD, NEW, OLD],
					[NEW, OLD, NEW]
				],
				[
					[NEW, OLD, NEW],
					[OLD, NEW, OLD]
				]
			]
		}
	];
	cols.forEach((c, i) => {
		out[`n${i}`] = text(c.x, 60, c.name, { size: 18, tone: i === 1 ? 'accent' : 'ink' });
		Object.assign(out, duplex(`p${i}`, c.x, 130, OLD, OLD));
		out[`l${i}`] = segment(c.x - 10, 150, c.x - 60, 205, { tone: 'muted', width: 2, arrow: 'end' });
		out[`r${i}`] = segment(c.x + 10, 150, c.x + 60, 205, { tone: 'muted', width: 2, arrow: 'end' });
		Object.assign(out, duplex(`a${i}`, c.x - 65, 235, c.kids[0][0], c.kids[0][1], 100));
		Object.assign(out, duplex(`b${i}`, c.x + 65, 235, c.kids[1][0], c.kids[1][1], 100));
	});
	out.k1 = segment(230, 330, 280, 330, { tone: OLD, width: 7 });
	out.k1T = text(290, 330, 'old strand', { size: 16, bold: false, anchor: 'start' });
	out.k2 = segment(450, 330, 500, 330, { tone: NEW, width: 7 });
	out.k2T = text(510, 330, 'new strand', { size: 16, bold: false, anchor: 'start' });
	out.q = text(400, 395, 'Three ideas in the 1950s. Which one does the cell use?', { size: 17 });
	return out;
}

/** A centrifuge tube (top-left x, y) with DNA bands at the given heights. */
function tube(
	id: string,
	x: number,
	y: number,
	bands: { at: 'heavy' | 'hybrid' | 'light'; w?: number }[]
): Entities {
	const w = 50;
	const h = 190;
	const pts = [x, y];
	for (let i = 0; i <= 8; i++) {
		const a = Math.PI - (i / 8) * Math.PI;
		pts.push(
			Math.round(x + w / 2 + (w / 2) * Math.cos(a)),
			Math.round(y + h + (w / 2) * Math.sin(a))
		);
	}
	pts.push(x + w, y);
	const out: Entities = {
		[id]: polygon(pts, { tone: 'muted', open: true, fill: 0, width: 2.5 }),
		[`${id}q`]: polygon([x + 3, y + 20, x + w - 3, y + 20, x + w - 3, y + h, x + 3, y + h], {
			tone: 'muted',
			fill: 0.1,
			width: 0
		})
	};
	const Y = { light: y + 80, hybrid: y + 115, heavy: y + 150 };
	const T: Record<string, Tone> = { light: NEW, hybrid: 'accent', heavy: OLD };
	bands.forEach((b) => {
		out[`${id}${b.at}`] = segment(x + 6, Y[b.at], x + w - 6, Y[b.at], {
			tone: T[b.at]!,
			width: b.w ?? 7
		});
	});
	return out;
}

// ── Steps 3–4: Meselson and Stahl ───────────────────────────────────────────
function meselson(gen: number): Entities {
	const out: Entities = {
		...tube('t0', 120, 90, [{ at: 'heavy' }])
	};
	out.g0 = text(145, 60, 'start', { size: 16 });
	out.g0b = text(145, 330, 'all heavy', { size: 15, bold: false });
	if (gen >= 1) {
		Object.assign(out, tube('t1', 330, 90, [{ at: 'hybrid' }]));
		out.g1 = text(355, 60, '1 generation', { size: 16 });
		out.g1b = text(355, 330, 'one hybrid band', { size: 15, bold: false });
	}
	if (gen >= 2) {
		Object.assign(out, tube('t2', 540, 90, [{ at: 'light' }, { at: 'hybrid' }]));
		out.g2 = text(565, 60, '2 generations', { size: 16 });
		out.g2b = text(565, 330, 'hybrid + light, half each', { size: 15, bold: false });
	}
	out.kL = text(720, 170, 'light', { size: 15, tone: NEW });
	out.kM = text(720, 205, 'hybrid', { size: 15, tone: 'accent' });
	out.kH = text(720, 240, 'heavy', { size: 15, tone: OLD });
	out.note = text(
		400,
		380,
		gen === 0
			? 'heavy DNA ($^{15}$N) sinks lower than light DNA ($^{14}$N) when spun'
			: 'bacteria moved from $^{15}$N to $^{14}$N food',
		{
			size: 16,
			bold: false
		}
	);
	out.who = text(400, 412, 'Meselson and Stahl, 1958', { size: 16, tone: 'unknown' });
	return out;
}

// ── Steps 5–6: unzipping and building ───────────────────────────────────────
function copying(unzip: number, build: number): Entities {
	const out: Entities = {
		d: dna(400, 220, 'ATGCCGTAATGC', { unzip, mode: build > 0 ? 'replication' : 'none', build })
	};
	if (build === 0) {
		out.h = circle(425, 220, 24, { tone: 'accent', filled: true });
		out.hT = text(560, 360, 'helicase unzips here', { size: 17, tone: 'accent' });
		out.hP = segment(520, 345, 440, 240, { tone: 'accent', width: 2 });
		out.note = text(220, 360, 'hydrogen bonds break', { size: 16, bold: false });
	} else {
		out.note = text(
			400,
			395,
			'each old strand (violet) now has a new partner: two identical molecules',
			{ size: 16, bold: false }
		);
		out.note2 = text(400, 425, 'simplified: the real directions come next', {
			size: 14,
			bold: false,
			tone: 'muted'
		});
	}
	return out;
}

// ── Steps 7–8: the replication fork ─────────────────────────────────────────
function fork(detail: boolean): Entities {
	const out: Entities = {
		tt: polygon([100, 120, 520, 120, 560, 212, 740, 212], {
			tone: OLD,
			open: true,
			fill: 0,
			width: 6
		}),
		bt: polygon([100, 330, 520, 330, 560, 238, 740, 238], {
			tone: OLD,
			open: true,
			fill: 0,
			width: 6
		}),
		t3: text(75, 120, '3′', { size: 17, tone: OLD }),
		t5: text(762, 205, '5′', { size: 17, tone: OLD }),
		b5: text(75, 330, '5′', { size: 17, tone: OLD }),
		b3: text(762, 245, '3′', { size: 17, tone: OLD }),
		lead: segment(110, 150, 495, 150, { tone: NEW, width: 6, arrow: 'end' }),
		leadT: text(300, 180, 'leading strand: one piece, toward the fork', { size: 15, tone: NEW }),
		move: segment(600, 140, 700, 140, { tone: 'muted', width: 2.5, arrow: 'end' }),
		moveT: text(650, 110, 'fork moves', { size: 15, bold: false })
	};
	const frags: [number, number][] = [
		[490, 380],
		[360, 250],
		[230, 120]
	];
	frags.forEach(([a, b], i) => {
		out[`f${i}`] = segment(a, 300, b, 300, { tone: NEW, width: 6, arrow: 'end' });
		if (detail) out[`pr${i}`] = segment(a, 300, a - 18, 300, { tone: 'error', width: 9 });
	});
	out.lagT = text(300, 270, 'lagging strand: short pieces, away from the fork', {
		size: 15,
		tone: NEW
	});
	if (detail) {
		out.lig1 = circle(370, 300, 11, { tone: 'given', filled: true });
		out.lig2 = circle(240, 300, 11, { tone: 'given', filled: true });
		out.pol = circle(510, 150, 13, { tone: 'accent', filled: true });
		out.k = panel(
			560,
			300,
			220,
			['red: RNA primer', 'amber: ligase joins', 'rust: DNA polymerase'],
			{ size: 15, lineH: 30 }
		);
	} else {
		out.rule = text(400, 400, 'new DNA can only grow at its 3′ end: it is built 5′ → 3′', {
			size: 17,
			tone: 'accent'
		});
	}
	return out;
}

// ── Step 9: accuracy ────────────────────────────────────────────────────────
function accuracy(): Entities {
	return {
		tab: table(
			80,
			80,
			[
				['Stage', 'Mistakes left (roughly)'],
				['polymerase picks a base', '1 in 100 000'],
				['+ proofreading', 'far fewer'],
				['+ repair enzymes', 'under 1 in 1 000 000 000']
			],
			{ colW: [270, 300], rowH: 48, size: 16 }
		),
		on: text(400, 320, 'onion root cell: 2 × 16 billion base pairs copied', { size: 17 }),
		on2: text(400, 355, 'only a few dozen changes at most, per division', {
			size: 17,
			tone: 'result'
		}),
		or: text(400, 400, 'many starting points (origins) along each chromosome share the work', {
			size: 15,
			bold: false
		})
	};
}

function recap(): Entities {
	return {
		...duplex('p', 400, 90, OLD, OLD, 160),
		l: segment(380, 110, 280, 170, { tone: 'muted', width: 2, arrow: 'end' }),
		r: segment(420, 110, 520, 170, { tone: 'muted', width: 2, arrow: 'end' }),
		...duplex('a', 250, 200, OLD, NEW, 160),
		...duplex('b', 550, 200, NEW, OLD, 160),
		tab: table(
			130,
			260,
			[
				['Enzyme', 'Job'],
				['helicase', 'unzips the helix'],
				['primase', 'lays RNA primers'],
				['DNA polymerase', 'builds 5′ → 3′, proofreads'],
				['DNA ligase', 'joins Okazaki fragments']
			],
			{ colW: [200, 340], rowH: 33, size: 15 }
		)
	};
}

const lesson: LessonInput = {
	id: 'dna-replication',
	title: 'Copying DNA',
	summary:
		'Before an onion root cell divides it copies billions of base pairs with almost no mistakes. See the experiment that showed how, and the enzymes that do it.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['double-helix'],
	metrics: [
		{ key: 'model', label: 'Copying' },
		{ key: 'dir', label: 'New strand grows' }
	],
	goals: [
		{ text: 'Explain semi-conservative replication', step: 2 },
		{ text: 'Read the Meselson–Stahl results', step: 4 },
		{ text: 'Explain leading and lagging strands', step: 7 },
		{ text: 'Name the enzymes of replication and their jobs', step: 8 }
	],
	steps: [
		{
			short: 'Onion copying',
			chapter: 'problem',
			title: 'Billions of letters, copied',
			body: [
				'One set of onion chromosomes holds about 16 billion base pairs, around five times a human set. A cell at the tip of a growing onion root has two sets.',
				'Before it divides, it copies all of them, and the copies come out almost perfect. How does a cell copy so much, so well?'
			],
			changes: ['+ DNA', '+ the size of the onion genome', '+ the question'],
			metrics: { model: '?', dir: '?' },
			scene: { entities: onion() }
		},
		{
			short: 'Three ideas',
			chapter: 'explore',
			title: 'Three ways it could work',
			body: [
				'Watson and Crick guessed that the strands separate and each one builds a new partner. Then each new molecule keeps one old strand: <b>semi-conservative</b> copying.',
				'Other ideas were possible. The whole old molecule might stay together and a wholly new one be made (<b>conservative</b>), or old and new pieces might end up mixed along every strand (<b>dispersive</b>).'
			],
			changes: ['− onion numbers', '+ three models: old strands violet, new strands teal'],
			metrics: { model: '?', dir: '?' },
			scene: { entities: models() }
		},
		{
			short: 'Heavy nitrogen',
			chapter: 'prove',
			title: 'Making DNA heavy',
			body: [
				'In 1958 Matthew Meselson and Franklin Stahl grew <i>E. coli</i> for many generations on food whose only nitrogen was <b>$^{15}$N</b>, a heavier form of nitrogen. All their DNA became heavy.',
				'When DNA is spun very fast in a dense salt solution (caesium chloride), each molecule settles at its own density. Heavy DNA settles lower than normal light DNA ($^{14}$N).'
			],
			changes: ['− models', '+ a tube with one heavy band'],
			metrics: { model: '?', dir: '?' },
			scene: { entities: meselson(0) }
		},
		{
			short: 'The bands',
			chapter: 'prove',
			title: 'One band, then two',
			body: [
				'Then they moved the bacteria to light $^{14}$N food. After <b>one generation</b> the DNA formed a single band halfway: every molecule was <b>half heavy, half light</b>. That ruled out conservative copying, which would give one heavy and one light band.',
				'After <b>two generations</b> there were two bands, hybrid and light, in equal amounts. Dispersive copying cannot give a fully light band. Only <b>semi-conservative</b> copying fits.'
			],
			callout: {
				kind: 'concept',
				text: 'Around the same time (1957–58), J. H. Taylor and colleagues showed semi-conservative copying in the chromosomes of faba bean ($\\textit{Vicia faba}$) root tips, using radioactive thymidine.'
			},
			changes: ['+ tube after one generation', '+ tube after two generations'],
			metrics: { model: 'semi-conservative', dir: '?' },
			scene: { entities: meselson(2) }
		},
		{
			short: 'Unzipping',
			chapter: 'explore',
			title: 'Opening the helix',
			body: [
				'Copying starts at places called <b>origins of replication</b>. An enzyme, <b>helicase</b>, travels along the DNA, breaking the hydrogen bonds between the bases and opening the helix like a zip.',
				'The Y-shaped place where the strands part is the <b>replication fork</b>.'
			],
			changes: ['− tubes', '+ DNA opening from the left', '+ helicase at the fork'],
			metrics: { model: 'semi-conservative', dir: '?' },
			scene: { entities: copying(0.5, 0) }
		},
		{
			short: 'New partners',
			chapter: 'explore',
			title: 'Each strand gets a partner',
			body: [
				'Loose nucleotides pair with the exposed bases, A with T and G with C. An enzyme, <b>DNA polymerase</b>, links them into a new strand.',
				'Each old strand serves as the <b>template</b> for its new partner, so the two molecules that result are identical, each with one old strand.'
			],
			changes: ['~ the helix fully open', '+ new strands built along both old ones'],
			metrics: { model: 'semi-conservative', dir: '?' },
			scene: { entities: copying(1, 1) }
		},
		{
			short: 'One-way builder',
			chapter: 'insight',
			title: 'A builder that works one way',
			body: [
				'DNA polymerase can add nucleotides only to the <b>3′ end</b> of a strand, so every new strand grows <b>5′ → 3′</b>. But the two templates run in opposite directions.',
				'On one template the new strand grows toward the fork, smoothly: the <b>leading strand</b>. On the other it must grow away from the fork, in short pieces started again and again as the fork opens: the <b>lagging strand</b>. The pieces are <b>Okazaki fragments</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A common slip: “the lagging strand is built 3′ → 5′”. No new strand is. Both grow 5′ → 3′; the lagging strand is made in pieces because of that rule.'
			},
			changes: ['− ladder', '+ the replication fork', '+ leading strand and Okazaki fragments'],
			metrics: { model: 'semi-conservative', dir: '5′ → 3′' },
			scene: { entities: fork(false) }
		},
		{
			short: 'Primers, ligase',
			chapter: 'explore',
			title: 'Starters and glue',
			body: [
				'DNA polymerase cannot start a strand from nothing; it can only extend one. An enzyme called <b>primase</b> first lays a short <b>RNA primer</b>, and polymerase builds on from it.',
				'Later the primers are removed and replaced with DNA, and <b>DNA ligase</b> seals the gaps, joining the Okazaki fragments into one unbroken strand.'
			],
			changes: [
				'+ red primers at the start of each piece',
				'+ ligase at the gaps',
				'+ polymerase at the leading strand'
			],
			metrics: { model: 'semi-conservative', dir: '5′ → 3′' },
			scene: { entities: fork(true) }
		},
		{
			short: 'Few mistakes',
			chapter: 'insight',
			title: 'How the copy stays so accurate',
			body: [
				'DNA polymerase pairs bases well but not perfectly. It also <b>proofreads</b>: it checks each base it has just added and cuts out a wrong one. Repair enzymes then catch most of what is left.',
				'The final error rate is roughly <b>one in a billion</b> bases or better. So copying an onion cell’s 32 billion base pairs leaves only a few dozen changes at most, and many origins along each chromosome let the job finish in hours.'
			],
			changes: ['− fork', '+ table: mistakes left at each stage', '+ back to the onion'],
			metrics: { model: 'semi-conservative', dir: '5′ → 3′' },
			scene: { entities: accuracy() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Replication is <b>semi-conservative</b>: each new molecule keeps one old strand.</li><li><b>Meselson and Stahl</b> (1958): heavy → one hybrid band → hybrid + light.</li><li><b>Helicase</b> unzips; <b>primase</b> lays RNA primers; <b>DNA polymerase</b> builds 5′ → 3′ and proofreads; <b>ligase</b> joins pieces.</li><li><b>Leading strand</b> continuous; <b>lagging strand</b> in <b>Okazaki fragments</b>.</li><li>Error rate about one in a billion bases or better.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: copying only the page you need. How a cell makes an RNA copy of one gene.'
			},
			changes: ['+ semi-conservative picture', '+ table of enzymes'],
			metrics: { model: 'semi-conservative', dir: '5′ → 3′' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'If copying were conservative, what would Meselson and Stahl have seen after one generation in $^{14}$N?',
			choices: [
				{ text: 'One hybrid band' },
				{ text: 'One heavy band and one light band', correct: true },
				{ text: 'One light band only' },
				{ text: 'No bands at all' }
			],
			explain:
				'The old heavy molecule would stay whole and a wholly light one would be made beside it.'
		},
		{
			kind: 'number',
			question:
				'Bacteria with all-heavy DNA are grown in $^{14}$N for three generations. What percentage of the DNA molecules are hybrid?',
			answer: 25,
			unit: '%',
			explain:
				'There are 8 molecules; only the 2 holding the original heavy strands are hybrid: 2 of 8 is 25%.'
		},
		{
			kind: 'choice',
			question: 'Why is the lagging strand made in short pieces?',
			choices: [
				{ text: 'Its template is damaged' },
				{
					text: 'DNA polymerase can only add to a 3′ end, and this strand must grow away from the fork',
					correct: true
				},
				{ text: 'Helicase opens that side more slowly' }
			],
			explain:
				'Every new strand grows 5′ → 3′, so on one template it has to restart repeatedly as the fork opens.'
		},
		{
			kind: 'choice',
			question: 'Which enzyme joins Okazaki fragments into one strand?',
			choices: [
				{ text: 'Helicase' },
				{ text: 'Primase' },
				{ text: 'DNA ligase', correct: true },
				{ text: 'RNA polymerase' }
			],
			explain: 'Ligase seals the gaps in the backbone between neighbouring pieces.'
		}
	]
};

export default lesson;
