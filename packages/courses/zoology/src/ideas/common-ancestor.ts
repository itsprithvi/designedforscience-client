import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { chart, circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: humans and chimpanzees share a common ancestor.
 * Uses evidence-for-evolution (DNA comparisons) and human-evolution (the
 * hominin record, the human–chimpanzee split).
 *
 * Facts (as in the course lessons and their sources):
 * - Human–chimpanzee last common ancestor roughly 6–7 million years ago
 *   (published estimates span about 5–10). Drawn at 6.5 in the slider.
 * - Chimpanzees (Pan troglodytes) and bonobos (Pan paniscus) split roughly
 *   1–2 million years ago (estimates mostly about 1–2).
 * - Ardipithecus ramidus "Ardi" 4.4 million years, Ethiopia;
 *   Australopithecus afarensis "Lucy" about 3.2 million years; Homo erectus
 *   from about 1.9 million years; Homo sapiens about 300,000 years (Jebel
 *   Irhoud, Morocco).
 * - Chimpanzee fossils are rare (few teeth only).
 * - Branching order of the great apes: orangutans first, then gorillas, then
 *   the human and chimpanzee–bonobo lines.
 * - DNA (aligned single bases): chimpanzee about 1.2 % different
 *   (Chimpanzee Sequencing Consortium 2005; about 96 % identical counting
 *   insertions and deletions); gorilla about 1.7 % (Scally et al. 2012);
 *   orangutan about 3 % (orangutan genome 2011).
 * Built from generic shapes: every tree (segments and circles), the
 * "common idea" tag, the ladder and the name cards; the human figure is the
 * kit's `animal('human')`. The kit has no ape figure, so apes are name cards.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

function tag(p: string, x: number, y: number, label = 'common idea'): Entities {
	const w = label.length * 9 + 28;
	return {
		[`${p}b`]: rect(x - w / 2, y - 15, w, 30, { tone: 'error', fill: 0.12, width: 1.5 }),
		[`${p}t`]: T(x, y, label, 15, { tone: 'error' })
	};
}

/** A name card for a living species. */
function card(
	p: string,
	x: number,
	y: number,
	label: string,
	tone: Tone = 'ink',
	w = 150
): Entities {
	return {
		[`${p}b`]: rect(x - w / 2, y - 18, w, 36, { tone, fill: 0.1, width: 2 }),
		[`${p}t`]: T(x, y, label, 16, { tone })
	};
}

const br = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'muted', width = 5) =>
	segment(R(x1), R(y1), R(x2), R(y2), { tone, width });

// ── Step 1: the ladder ─────────────────────────────────────────────────────
function ladder(): Entities {
	return {
		...tag('tg', 400, 60),
		...card('ch', 190, 200, 'chimpanzee'),
		up: segment(285, 200, 500, 200, { arrow: 'end', width: 3 }),
		upL: T(392, 175, 'evolved into', 16, { tone: 'muted' }),
		hu: animal(600, 200, 'human', { s: 0.8 }),
		huL: T(600, 290, 'human', 16),
		q: T(400, 370, 'So why are there still chimpanzees?', 20, { tone: 'unknown' })
	};
}

// ── Steps 2–3, 8: the Y-shaped tree ────────────────────────────────────────
const ANC = { x: 400, y: 360 };
const TIP_H = { x: 230, y: 130 };
const TIP_C = { x: 570, y: 130 };

type View = 'apes' | 'family';
function yTree(view: View = 'apes', mids = false): Entities {
	const fam = view === 'family';
	const out: Entities = {
		lh: br(ANC.x, ANC.y, TIP_H.x, TIP_H.y, 'accent'),
		lc: br(ANC.x, ANC.y, TIP_C.x, TIP_C.y, 'teal'),
		anc: circle(ANC.x, ANC.y, 14, { tone: 'unknown', filled: true }),
		ancL: T(400, 398, fam ? 'your grandparents' : 'common ancestor', 17, { tone: 'unknown' }),
		ancL2: T(
			400,
			422,
			fam ? 'two generations back' : 'a population, roughly 6–7 million years ago',
			15,
			{ tone: 'muted', bold: false }
		),
		...card('th', TIP_H.x, 95, fam ? 'you' : 'humans', 'accent'),
		...card('tc', TIP_C.x, 95, fam ? 'your cousin' : 'chimpanzees', 'teal')
	};
	if (mids) {
		const mh = { x: (ANC.x + TIP_H.x) / 2, y: (ANC.y + TIP_H.y) / 2 };
		const mc = { x: (ANC.x + TIP_C.x) / 2, y: (ANC.y + TIP_C.y) / 2 };
		out.mh = circle(mh.x, mh.y, 9, { tone: 'accent', filled: true });
		out.mhL = T(mh.x - 18, mh.y, fam ? 'your parent' : 'e.g. Lucy, 3.2 million years ago', 15, {
			anchor: 'end'
		});
		out.mc = circle(mc.x, mc.y, 9, { tone: 'teal', filled: true });
		out.mcL = T(mc.x + 18, mc.y, fam ? 'your aunt or uncle' : 'early chimpanzee line', 15, {
			anchor: 'start'
		});
		out.cap = T(
			400,
			40,
			fam
				? 'Your cousin is not your ancestor. You share grandparents.'
				: 'Chimpanzees are not our ancestors. We share an ancestor.',
			17,
			{ tone: 'ink' }
		);
	}
	return out;
}

// ── Step 4: grow the tree through time (slider) ────────────────────────────
const SPLIT = 6.5;
const BON = 1.5;
const Y = (ago: number) => R(110 + (ago / 7) * 270);
const hx = (ago: number) => R(400 - 170 * ((SPLIT - ago) / SPLIT));
const cx = (ago: number) => R(400 + 170 * ((SPLIT - ago) / SPLIT));
const FOSSILS: [number, string][] = [
	[4.4, 'Ardipithecus, 4.4'],
	[3.2, '“Lucy”, 3.2'],
	[1.9, 'Homo erectus, 1.9'],
	[0.3, 'Homo sapiens, 0.3']
];

function grow(agoRaw: unknown) {
	const n = Number(agoRaw);
	const ago = Number.isFinite(n) ? Math.max(0, Math.min(7, Math.round(n * 2) / 2)) : 0;
	const a = Math.min(ago, SPLIT);
	const out: Entities = {
		axis: segment(750, Y(7), 750, Y(0), { width: 2, tone: 'muted' }),
		axT: T(690, 412, 'million years ago', 15, { tone: 'muted' }),
		anc: circle(ANC.x, Y(SPLIT), 14, { tone: 'unknown', filled: true }),
		ancL: T(400, Y(SPLIT) + 32, 'common ancestor, about 6.5 here', 15, { tone: 'unknown' }),
		now: segment(110, Y(ago), 730, Y(ago), { width: 1.5, tone: 'given', dashed: true })
	};
	for (let t = 0; t <= 7; t++) {
		out[`tk${t}`] = segment(744, Y(t), 756, Y(t), { width: 2, tone: 'muted' });
		out[`tn${t}`] = T(770, Y(t), `${t}`, 14, { tone: 'muted' });
	}
	if (ago < SPLIT) {
		out.lh = br(ANC.x, Y(SPLIT), hx(a), Y(a), 'accent');
		out.lc = br(ANC.x, Y(SPLIT), cx(a), Y(a), 'teal');
	}
	FOSSILS.forEach(([age, name], i) => {
		if (ago > age) return;
		out[`f${i}`] = circle(hx(age), Y(age), 7, { tone: 'accent', filled: true });
		out[`f${i}L`] = T(hx(age) - 16, Y(age), name, 15, { anchor: 'end' });
	});
	if (ago < BON) {
		const f = (BON - ago) / BON;
		out.lb = br(cx(BON), Y(BON), cx(BON) + 124 * f, Y(ago), 'teal', 4);
	}
	if (ago === 0) {
		Object.assign(out, card('th', hx(0), 85, 'humans', 'accent', 120));
		Object.assign(out, card('tc', cx(0) - 30, 85, 'chimpanzees', 'teal', 120));
		Object.assign(out, card('tb', cx(BON) + 124, 85, 'bonobos', 'teal', 100));
	}
	if (ago >= SPLIT)
		out.only = T(400, 200, 'one ape population, in Africa', 17, { tone: 'unknown' });
	return {
		scene: { entities: out },
		metrics: { ago: ago === 0 ? 'today' : `${ago} million years ago` }
	};
}

// ── Step 5: the great-ape bush ─────────────────────────────────────────────
function bush(): Entities {
	// root at the bottom; each split further up is more recent
	const r = { x: 400, y: 390 };
	const s1 = { x: 470, y: 320 }; // orangutans split off
	const s2 = { x: 520, y: 250 }; // gorillas split off
	const s3 = { x: 560, y: 180 }; // humans | chimpanzees + bonobos
	const s4 = { x: 640, y: 125 }; // chimpanzees | bonobos
	const tipY = 85;
	return {
		b0: br(r.x, r.y, s1.x, s1.y),
		bO: br(s1.x, s1.y, 150, tipY),
		b1: br(s1.x, s1.y, s2.x, s2.y),
		bG: br(s2.x, s2.y, 290, tipY),
		b2: br(s2.x, s2.y, s3.x, s3.y),
		lh: br(s3.x, s3.y, 440, tipY, 'accent'),
		lc: br(s3.x, s3.y, s4.x, s4.y, 'teal'),
		bC: br(s4.x, s4.y, 590, tipY, 'teal', 4),
		bB: br(s4.x, s4.y, 720, tipY, 'teal', 4),
		...card('to', 150, 60, 'orangutans', 'ink', 130),
		...card('tg', 290, 60, 'gorillas', 'ink', 110),
		...card('th', 440, 60, 'humans', 'accent', 110),
		...card('tc', 590, 60, 'chimpanzees', 'teal', 130),
		...card('tb', 720, 60, 'bonobos', 'teal', 100),
		anc: circle(s3.x, s3.y, 12, { tone: 'unknown', filled: true }),
		ancL: T(s3.x + 22, s3.y + 22, 'our shared ancestor', 15, { tone: 'unknown', anchor: 'start' }),
		a2: circle(s2.x, s2.y, 8, { tone: 'muted', filled: true }),
		a1: circle(s1.x, s1.y, 8, { tone: 'muted', filled: true }),
		rL: T(300, 400, 'older splits lower down', 15, { tone: 'muted' }),
		up: segment(60, 380, 60, 110, { arrow: 'end', width: 2, tone: 'muted' }),
		upL: T(80, 400, 'time', 15, { tone: 'muted' })
	};
}

// ── Step 6: DNA differences ────────────────────────────────────────────────
function dnaBars(): Entities {
	return {
		c: chart(110, 90, 380, 270, ['chimpanzee', 'gorilla', 'orangutan'], [[1.2, 1.7, 3]], {
			max: 3.5,
			ticks: 1,
			yLabel: '% of DNA letters that differ from ours',
			values: true,
			catTones: ['teal', 'ink', 'ink'],
			gap: 0.35
		}),
		pn: panel(
			530,
			90,
			240,
			['closest cousin:', 'fewest differences', 'more distant cousin:', 'more differences'],
			{ title: 'The pattern', size: 16, highlight: 0 }
		),
		note: T(640, 320, 'single letters, lined up', 15, { tone: 'muted', bold: false })
	};
}

// ── Step 7: ladder vs bush ─────────────────────────────────────────────────
function notLadder(): Entities {
	return {
		...card('l1', 190, 120, 'chimpanzee', 'muted'),
		l2: segment(190, 145, 190, 235, { arrow: 'end', width: 3, tone: 'muted' }),
		...card('l3', 190, 260, 'human', 'muted'),
		x1: segment(90, 90, 290, 290, { width: 5, tone: 'error' }),
		x2: segment(290, 90, 90, 290, { width: 5, tone: 'error' }),
		lL: T(190, 330, 'not a ladder', 17, { tone: 'error' }),
		lh: br(560, 290, 470, 140, 'accent'),
		lc: br(560, 290, 650, 140, 'teal'),
		anc: circle(560, 290, 12, { tone: 'unknown', filled: true }),
		...card('th', 470, 115, 'humans', 'accent', 120),
		...card('tc', 650, 115, 'chimpanzees', 'teal', 130),
		ancL: T(560, 322, 'neither: an extinct ape', 15, { tone: 'unknown' }),
		tL: T(560, 360, 'two branches, same age', 17, { tone: 'result' })
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['evidence-for-evolution', 'human-evolution'],
	lesson: {
		id: 'common-ancestor',
		title: 'We didn’t evolve from chimps: cousins, not grandparents',
		summary:
			'“If we came from chimpanzees, why are there still chimpanzees?” The question rests on a mix-up. We are their cousins, not their grandchildren, and both branches have been evolving for the same 6 or 7 million years.',
		level: 'advanced',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'State what “common ancestor” means', step: 2 },
			{ text: 'Map a family tree onto the tree of apes', step: 3 },
			{ text: 'See both branches change over the same time', step: 4 },
			{ text: 'Read the DNA evidence for the tree', step: 6 }
		],
		metrics: [{ key: 'ago', label: 'Time' }],
		steps: [
			{
				short: 'From chimps?',
				chapter: 'problem',
				title: '“Humans evolved from chimpanzees”',
				body: [
					'A popular picture of evolution is a ladder: a chimpanzee at the bottom, a human at the top, with an arrow in between. From it comes a famous challenge.',
					'<b>“If humans evolved from chimpanzees, why are there still chimpanzees?”</b> It sounds like a fair question. It rests on a mistake about what evolution says.'
				],
				changes: ['+ the ladder: chimpanzee → human', '+ the famous question'],
				scene: { entities: ladder() }
			},
			{
				short: 'Shared ancestor',
				chapter: 'insight',
				title: 'Two branches from one root',
				body: [
					'<b>Humans did not evolve from chimpanzees: humans and chimpanzees both evolved from a shared ancestral population that lived very roughly 6–7 million years ago.</b>',
					'That ancestor was neither a human nor a chimpanzee. Its population split into groups that, over time, stopped interbreeding; one line led to us, the other to today’s chimpanzees. Estimates of the date vary, from about 5 to 10 million years ago.'
				],
				changes: ['− the ladder', '+ a Y-shaped tree: one ancestor, two branches'],
				scene: { entities: yTree('apes') }
			},
			{
				short: 'Cousins',
				chapter: 'explore',
				title: 'Cousins, not grandparents',
				body: [
					'Switch between the two trees. You and your cousin share grandparents. Your cousin is not your ancestor, and nobody asks why cousins still exist.',
					'Chimpanzees are our <b>cousins</b> in the same sense, on a far longer time scale: we share an ancestor; neither came from the other.'
				],
				changes: ['+ toggle: family tree or ape tree', '+ a middle point on each branch'],
				interact: {
					kind: 'toggle',
					key: 'view',
					label: 'Tree',
					value: 'family',
					options: [
						{ value: 'family', label: 'Your family' },
						{ value: 'apes', label: 'Humans and chimps' }
					]
				},
				scene: { entities: yTree('family', true) },
				live: (v) => ({
					scene: { entities: yTree(String(v.view) === 'apes' ? 'apes' : 'family', true) }
				})
			},
			{
				short: 'Both kept going',
				chapter: 'explore',
				title: 'Both branches kept evolving',
				body: [
					'Drag the time back from today. Before the split there is one ancestral population; after it, two lines change side by side, each for the <b>same 6–7 million years</b>. Fossils from the human side of the tree include Ardipithecus (4.4 million years ago), “Lucy” (3.2) and <i>Homo erectus</i> (from about 1.9).',
					'The chimpanzee line changed too, and about 1–2 million years ago it split again into chimpanzees and bonobos. We know less of its story because chimpanzee fossils are rare.'
				],
				changes: ['− the toggle', '+ slider: million years ago', '+ fossils along the human line'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'ago', label: 'Million years ago', min: 0, max: 7, step: 0.5, value: 0 }
					]
				},
				metrics: grow(0).metrics,
				scene: grow(0).scene,
				live: (v) => grow(v.ago)
			},
			{
				short: 'The ape family',
				chapter: 'explore',
				title: 'A bush, not a ladder',
				body: [
					'Add the other great apes and the same pattern repeats. Orangutans branched off first, then gorillas, then our line split from the line of chimpanzees and bonobos.',
					'Every living ape sits at the tip of a branch, <b>as modern as we are</b>. None of them is a stage on the way to us.'
				],
				changes: [
					'− the slider and the time axis',
					'+ gorillas, orangutans and bonobos on one bush'
				],
				metrics: { ago: 'today' },
				scene: { entities: bush() }
			},
			{
				short: 'DNA agrees',
				chapter: 'insight',
				title: 'Where you meet it: in our DNA',
				body: [
					'Line up human and chimpanzee DNA and about <b>1.2 %</b> of the single letters differ. For gorillas it is about 1.7 %, for orangutans about 3 %. (Counting extra and missing stretches too, human and chimpanzee DNA is about 96 % the same.)',
					'That is the order the bush predicts: the more recent the shared ancestor, the less time there has been for differences to build up.'
				],
				changes: ['− the bush', '+ bars: DNA differences from humans'],
				scene: { entities: dnaBars() }
			},
			{
				short: 'Not a ladder',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'“Why are there still chimpanzees?” has the same answer as “why do I still have cousins?”: nobody turned into anybody. Two branches grew from one root.',
					'The common ancestor was an extinct ape. It may have been more chimpanzee-like than human-like in some features, but what it looked like is still debated.'
				],
				callout: {
					kind: 'warn',
					text: 'Not “humans came from chimpanzees”, and not “chimpanzees are less evolved”: both lines have evolved for the same length of time. The common ancestor was also not one individual “missing link” but a population.'
				},
				changes: ['− the DNA bars', '+ the ladder, crossed out', '+ the two-branch tree'],
				scene: { entities: notLadder() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Humans and chimpanzees share a <b>common ancestor</b>, a population that lived very roughly 6–7 million years ago.</li><li>Chimpanzees are our <b>cousins</b>, not our ancestors; both branches kept evolving.</li><li>Evolution is a branching bush, not a ladder: every living species is as modern as we are.</li><li>DNA agrees: chimpanzees differ from us at about 1.2 % of letters, gorillas 1.7 %, orangutans 3 %.</li></ul>'
				],
				changes: ['− the ladder', '+ the Y-shaped tree again'],
				scene: { entities: yTree('apes', true) }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'Someone asks: “If we evolved from chimpanzees, why are there still chimpanzees?” What is the best reply?',
				choices: [
					{ text: 'Some chimpanzees have not finished evolving yet' },
					{
						text: 'We did not evolve from chimpanzees; both evolved from a shared ancestral population',
						correct: true
					},
					{ text: 'Chimpanzees actually evolved from humans' }
				],
				explain:
					'Humans and chimpanzees are cousins: two branches from one ancestor, so neither had to disappear for the other to exist.'
			},
			{
				kind: 'choice',
				question:
					'Since the human and chimpanzee lines split, how long has the chimpanzee line been evolving?',
				choices: [
					{ text: 'Hardly at all: chimpanzees stayed as they were' },
					{ text: 'Much less time than the human line' },
					{ text: 'Much more time than the human line' },
					{ text: 'The same time as ours, very roughly 6–7 million years', correct: true }
				],
				explain:
					'Both branches start at the same split and end today, so both have had the same time to change.'
			},
			{
				kind: 'choice',
				question:
					'Chimpanzee DNA differs from ours at about 1.2 % of letters, gorilla DNA at about 1.7 %. What does this suggest?',
				choices: [
					{
						text: 'We share a more recent common ancestor with chimpanzees than with gorillas',
						correct: true
					},
					{ text: 'Humans evolved from chimpanzees, which evolved from gorillas' },
					{ text: 'Chimpanzees are more evolved than gorillas' },
					{ text: 'Gorillas are the oldest living species' }
				],
				explain:
					'Fewer differences mean less time since the shared ancestor: chimpanzees are our closest cousins, gorillas the next closest.'
			}
		]
	}
};

export default study;
