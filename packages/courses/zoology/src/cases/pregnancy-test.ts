import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case list: curriculum/zoology/cases/README.md, row 12, `pregnancy-test`.
 * Uses fertilisation-to-birth (implantation about a week after
 * fertilisation; the trophoblast makes hCG, which keeps the corpus luteum
 * making progesterone; some hCG passes into the urine) and
 * adaptive-immunity (Y-shaped antibodies, antigen-binding sites at the
 * tips, each antibody fits one antigen).
 *
 * Sources (checked):
 * - A home test is a lateral-flow immunoassay: urine wets a sample pad,
 *   picks up coloured (dye- or gold-labelled) anti-hCG antibodies, flows
 *   along a membrane past a test line of fixed antibodies to a second part
 *   of hCG (a "sandwich"), then a control line of fixed antibodies that
 *   catch the labelled antibody itself, into an absorbent wick.
 * - Many home tests are labelled as detecting about 20–25 mIU/mL hCG;
 *   studies (Cole et al. 2004) found that not every pregnancy has reached
 *   that level in urine on the first day of a missed period, so a negative
 *   result that early may be wrong; leaflets advise testing again later.
 * - In early pregnancy hCG roughly doubles about every two days (commonly
 *   quoted 48–72 h; it varies). The explore step is a model: 5 mIU/mL at
 *   day 0, doubling every 2 days: 5 × 2^(d/2). Passes 10 at day 2, 25 at
 *   2 × log2(5) = 4.6 days (day 5 in whole days: 28.3).
 * - No control line = invalid test. Results read after the stated time can
 *   show faint evaporation lines. hCG can also come from hCG injections
 *   used in fertility treatment or remain for a while after a pregnancy ends.
 * - One-sided pain or bleeding in early pregnancy needs prompt medical care
 *   (possible ectopic pregnancy).
 * Built from generic shapes: the test strip, the antibody Ys (as in the
 * adaptive-immunity lesson), the hCG molecule, the implanting blastocyst,
 * the hCG curve.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

const HCG: Tone = 'given';
const AB: Tone = 'blue';
const DYE: Tone = 'error';

/** A Y-shaped antibody: base at (x, y), pointing at `deg` (0 = up), size k. */
function yIcon(p: string, x: number, y: number, deg: number, k = 1, tone: Tone = AB): Entities {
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
/** An hCG molecule: a small blob. */
const hcg = (p: string, x: number, y: number, r = 9): Entities => ({
	[p]: circle(x, y, r, { tone: HCG, filled: true })
});
/** A dye particle stuck to an antibody's stem. */
const dye = (p: string, x: number, y: number): Entities => ({
	[p]: circle(x, y, 6, { tone: DYE, filled: true })
});

// ── The strip ──────────────────────────────────────────────────────────────
const SY = 300; // top of the strip
const SH = 56;
/** tLine: 0–1 strength of the test line; cLine: show the control line. */
function strip(tLine: number, cLine: boolean, zones: boolean): Entities {
	const e: Entities = {
		body: rect(60, SY, 680, SH, { tone: 'muted', fill: 0.08, width: 2 }),
		pad: rect(60, SY, 140, SH, { tone: 'given', fill: 0.18, width: 1.5 }),
		conj: rect(200, SY, 110, SH, { tone: DYE, fill: 0.08, width: 1.5 }),
		win: rect(380, SY + 6, 200, SH - 12, { tone: 'ink', fill: 0.03, width: 2 }),
		wick: rect(620, SY, 120, SH, { tone: 'muted', fill: 0.2, width: 1.5 }),
		tLn: rect(436, SY + 8, 12, SH - 16, {
			tone: DYE,
			fill: 0.85 * tLine,
			width: tLine > 0 ? 1 : 0
		}),
		cLn: rect(516, SY + 8, 12, SH - 16, {
			tone: DYE,
			fill: cLine ? 0.85 : 0,
			width: cLine ? 1 : 0
		}),
		tL: T(442, SY + SH + 20, 'T', 16),
		cL: T(522, SY + SH + 20, 'C', 16)
	};
	if (zones) {
		e.padL = T(130, SY + SH + 20, 'urine in', 15, { tone: 'given' });
		e.conjL = T(255, SY + SH + 20, 'coloured antibodies', 15, { tone: DYE });
		e.wickL = T(680, SY + SH + 20, 'wick', 15, { tone: 'muted' });
		e.flow = arrow(90, SY - 18, 300, SY - 18, 'given', 3);
	}
	return e;
}

// ── Step 2: implantation ───────────────────────────────────────────────────
function implant(): Entities {
	const e: Entities = {
		wall: rect(60, 250, 360, 130, { tone: 'error', fill: 0.15, width: 2 }),
		wallL: T(240, 400, 'uterus lining (endometrium)', 15, { tone: 'error' }),
		bl: circle(240, 210, 58, { tone: 'teal', filled: true }),
		icm: circle(240, 182, 22, { tone: 'unknown', filled: true }),
		blL: T(120, 120, 'blastocyst, about a week old', 15, { tone: 'teal', anchor: 'start' }),
		trL: T(330, 160, 'trophoblast', 15, { tone: 'teal', anchor: 'start' }),
		trP: segment(326, 165, 292, 190, { width: 1.5, tone: 'muted' }),
		vessel: rect(80, 318, 320, 22, { tone: 'error', fill: 0.35, width: 1.5 }),
		vL: T(240, 360, 'mother’s blood vessel', 14, { tone: 'error', bold: false }),
		route: panel(
			470,
			110,
			290,
			[
				'trophoblast makes hCG',
				'hCG → mother’s blood',
				'kidneys → some in urine',
				'keeps progesterone coming'
			],
			{ title: 'hCG', size: 16, highlight: 2 }
		)
	};
	[
		[200, 278],
		[245, 290],
		[288, 276],
		[220, 322],
		[300, 330]
	].forEach(([x, y], i) => Object.assign(e, hcg(`h${i}`, x!, y!, 6)));
	return e;
}

// ── Step 3: antibodies grab two different spots on hCG ────────────────────
function sandwich(): Entities {
	return {
		...hcg('m', 400, 190, 40),
		mL: T(400, 120, 'hCG (the antigen)', 16, { tone: HCG }),
		...yIcon('a', 300, 250, 55, 3),
		...dye('ad', 292, 258),
		aL: T(270, 310, 'antibody 1, carries dye', 15, { tone: AB }),
		...yIcon('b', 500, 250, -55, 3),
		baseB: rect(490, 252, 150, 10, { tone: 'muted', fill: 0.5, width: 1 }),
		bL: T(560, 310, 'antibody 2, fixed to the T line', 15, { tone: AB }),
		note: T(400, 380, 'two antibodies, two different spots on the same molecule', 17, { w: 620 })
	};
}

// ── Step 4: along the strip ────────────────────────────────────────────────
function along(): Entities {
	return {
		...strip(1, true, true),
		// in the urine: free hCG
		...hcg('u1', 110, 250),
		...hcg('u2', 160, 230),
		// conjugate pad: antibody + dye holding hCG
		...yIcon('k', 255, 262, 0, 1.2),
		...dye('kd', 255, 266),
		...hcg('kh', 255, 222, 8),
		// T line: fixed antibody, hCG, coloured antibody upside down
		...yIcon('t', 442, 262, 0, 1.2),
		...hcg('th', 442, 222, 8),
		...yIcon('t2', 442, 182, 180, 1.2),
		...dye('t2d', 442, 178),
		// C line: fixed anti-antibody catches the coloured antibody itself
		...yIcon('c', 522, 262, 0, 1.2, 'result'),
		...yIcon('c2', 522, 230, 0, 1.2),
		...dye('c2d', 533, 220),
		tN: T(400, 110, 'T line: catches hCG already carrying dye', 15, { tone: DYE, w: 400 }),
		tP: segment(430, 120, 442, 165, { width: 1.5, tone: 'muted' }),
		cN: T(640, 150, 'C line: catches the dye', 15, { tone: 'result', w: 220 }),
		cN2: T(640, 172, 'antibodies themselves', 15, { tone: 'result', w: 220 }),
		cP: segment(600, 184, 534, 210, { width: 1.5, tone: 'muted' })
	};
}

// ── Step 5: days and the hCG level (slider) ───────────────────────────────
const GX = 120;
const GY = 250; // baseline of the graph
const GW = 360;
const GH = 190;
const LMAX = 100;
const gx = (d: number) => r1(GX + (d / 8) * GW);
const gy = (v: number) => r1(GY - (Math.min(v, LMAX) / LMAX) * GH);
const level = (d: number) => 5 * 2 ** (d / 2);
function days(d: number) {
	const v = level(d);
	const pts: number[] = [];
	for (let i = 0; i <= 40; i++) {
		const t = (i / 40) * d;
		pts.push(gx(t), gy(level(t)));
	}
	if (d === 0) pts.push(gx(0) + 1, gy(5));
	const pos = v >= 25;
	const tStrength = pos ? Math.min(1, 0.3 + (v - 25) / 60) : 0;
	return {
		scene: {
			entities: {
				ax: segment(GX, GY, GX + GW, GY, { width: 1.5, tone: 'muted' }),
				ay: segment(GX, GY, GX, GY - GH - 10, { width: 1.5, tone: 'muted' }),
				yL: T(GX - 10, 40, 'hCG in urine, mIU/mL', 15, { anchor: 'start', tone: HCG }),
				x0: T(gx(0), GY + 20, '0', 14, { tone: 'muted' }),
				x4: T(gx(4), GY + 20, '4', 14, { tone: 'muted' }),
				x8: T(gx(8), GY + 20, '8 days', 14, { tone: 'muted' }),
				y50: T(GX - 8, gy(50), '50', 14, { anchor: 'end', tone: 'muted' }),
				y100: T(GX - 8, gy(100), '100', 14, { anchor: 'end', tone: 'muted' }),
				l25: segment(GX, gy(25), GX + GW, gy(25), { width: 2, tone: DYE, dashed: true }),
				l25L: T(GX + GW + 8, gy(25), '25: a typical test', 15, { anchor: 'start', tone: DYE }),
				l10: segment(GX, gy(10), GX + GW, gy(10), { width: 1.5, tone: 'muted', dashed: true }),
				l10L: T(GX + GW + 8, gy(10) + 6, '10: a more sensitive one', 14, {
					anchor: 'start',
					tone: 'muted',
					bold: false
				}),
				curve: polygon(pts, { open: true, tone: HCG, width: 3 }),
				now: circle(gx(d), gy(v), 7, { tone: HCG, filled: true }),
				val: T(Math.min(gx(d) + 12, 470), Math.max(gy(v) - 18, 30), `${Math.round(v)}`, 16, {
					anchor: 'start',
					tone: HCG
				}),
				...strip(tStrength, true, false),
				res: T(400, 410, pos ? 'two lines: positive' : 'one line: hCG still too low to show', 17, {
					tone: pos ? DYE : 'muted',
					w: 600
				})
			} as Entities
		},
		metrics: {
			hcg: `${Math.round(v)} mIU/mL`,
			lines: pos ? 'C and T' : 'C only'
		}
	};
}
const clampD = (v: unknown) => Math.max(0, Math.min(8, Math.round(Number(v) || 0)));

// ── Step 6: reading the window ────────────────────────────────────────────
function miniStrip(
	p: string,
	x: number,
	t: number,
	c: boolean,
	label: string,
	tone: Tone
): Entities {
	return {
		[`${p}w`]: rect(x - 70, 150, 140, 50, { tone: 'ink', fill: 0.03, width: 2 }),
		[`${p}t`]: rect(x - 26, 158, 10, 34, { tone: DYE, fill: 0.85 * t, width: t > 0 ? 1 : 0 }),
		[`${p}c`]: rect(x + 18, 158, 10, 34, { tone: DYE, fill: c ? 0.85 : 0, width: c ? 1 : 0 }),
		[`${p}tL`]: T(x - 21, 218, 'T', 14),
		[`${p}cL`]: T(x + 23, 218, 'C', 14),
		[`${p}L`]: T(x, 120, label, 16, { tone })
	};
}
function reading(): Entities {
	return {
		...miniStrip('a', 150, 0, true, 'C only', 'muted'),
		...miniStrip('b', 400, 0.3, true, 'C and a faint T', DYE),
		...miniStrip('c', 650, 1, false, 'no C line', 'accent'),
		t: table(
			70,
			270,
			[
				['negative (or too early)', 'positive', 'invalid: test again'],
				['retest in a few days', 'a faint line still counts', 'the strip did not run']
			],
			{ colW: [220, 220, 220], rowH: 46, size: 15, header: true }
		)
	};
}

const START = { hcg: '?', lines: '?' };

const study: CaseStudyInput = {
	category: 'body',
	uses: ['fertilisation-to-birth', 'adaptive-immunity'],
	lesson: {
		id: 'pregnancy-test',
		title: 'How a pregnancy test strip works',
		summary:
			'A strip of paper and a few drops of urine answer one of life’s biggest questions in minutes. Inside it, antibodies borrowed from the immune system catch a hormone the embryo makes.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'hcg', label: 'hCG in urine' },
			{ key: 'lines', label: 'Lines' }
		],
		steps: [
			{
				short: 'Two lines?',
				chapter: 'problem',
				title: 'How does a paper strip know?',
				body: [
					'A period is three days late. The box says the test detects <b>25 mIU/mL</b> of a hormone called hCG and shows a result in a few minutes: one line, or two.',
					'There is no battery and no chip, only a strip of paper in a plastic case. <b>What is it detecting, and how does a line appear?</b>'
				],
				changes: ['+ a test strip with its window', '+ the question'],
				metrics: START,
				scene: {
					entities: {
						...strip(0, false, false),
						q: T(442, 270, '?', 40, { tone: 'unknown' }),
						info: panel(
							160,
							50,
							480,
							['period: 3 days late', 'test detects: 25 mIU/mL of hCG', 'one line or two? ?'],
							{ title: 'The test', size: 17, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Where hCG comes from',
				chapter: 'insight',
				title: 'A hormone the embryo makes',
				body: [
					'About a week after fertilisation, the blastocyst burrows into the uterus lining: <b>implantation</b>. Its outer layer, the <b>trophoblast</b>, starts making <b>hCG</b> (human chorionic gonadotropin).',
					'hCG keeps the corpus luteum making progesterone, so the lining is not shed and no period comes. It travels in the mother’s blood, and the kidneys let some of it into the urine. Without a pregnancy there is normally almost none.'
				],
				changes: ['− the strip', '+ a blastocyst implanting', '+ hCG into the blood'],
				metrics: { hcg: 'present if pregnant', lines: '?' },
				scene: { entities: implant() }
			},
			{
				short: 'Antibodies as tools',
				chapter: 'derive',
				title: 'Antibodies that fit hCG',
				body: [
					'From the immunity lesson: an <b>antibody</b> is a Y-shaped protein whose two tips, the <b>antigen-binding sites</b>, fit one antigen as a key fits a lock. Any molecule an antibody can recognise counts as an antigen, and hCG is one.',
					'Test makers produce antibodies against hCG in the laboratory, often from mouse cells. They pick <b>two different ones</b> that grip two different spots on hCG, so both can hold the same molecule at once, like the two slices of a sandwich.'
				],
				changes: [
					'− the blastocyst',
					'+ one hCG molecule',
					'+ two antibodies on two different spots'
				],
				metrics: { hcg: 'present if pregnant', lines: '?' },
				scene: { entities: sandwich() }
			},
			{
				short: 'Along the strip',
				chapter: 'derive',
				title: 'Follow the urine along the strip',
				body: [
					'Urine soaks in and flows along the strip towards the wick. First it dissolves the <b>coloured antibodies</b> (antibody 1, tagged with dye), and any hCG is grabbed by them. At the <b>T line</b>, antibody 2 is fixed to the strip: it catches hCG that already carries dye, so colour piles up in a line.',
					'Further on, the <b>C line</b> holds antibodies that catch the coloured antibodies themselves, with or without hCG. So the C line appears whenever the urine has flowed far enough: it shows the test worked.'
				],
				changes: ['− the single molecule', '+ the strip in zones', '+ what each line catches'],
				metrics: { hcg: 'present', lines: 'C and T' },
				scene: { entities: along() }
			},
			{
				short: 'Too early?',
				chapter: 'explore',
				title: 'When is there enough hCG to show?',
				body: [
					'In early pregnancy hCG roughly <b>doubles about every two days</b> (it varies). Drag the slider: days since the urine level reached 5 mIU/mL, in a model that starts there and doubles every 2 days.',
					'A 25 mIU/mL test turns positive only on day 5, when $5 \\times 2^{2.5} \\approx 28$. A test that detects 10 mIU/mL shows from day 2. Testing a few days later can turn one line into two.'
				],
				changes: [
					'− the zone labels',
					'+ slider: days',
					'+ the hCG curve and two detection levels',
					'~ the T line darkens as hCG rises'
				],
				metrics: days(3).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'd', label: 'Days (model)', min: 0, max: 8, step: 1, value: 3 }]
				},
				scene: days(3).scene,
				live: (v) => days(clampD(v.d))
			},
			{
				short: 'Reading it',
				chapter: 'insight',
				title: 'One line, two lines, or none',
				body: [
					'C only: no hCG detected. If you tested early, that may simply mean <b>too early</b>. C and T, even a faint T within the stated reading time: hCG is present. No C line: the strip did not run properly, whatever the T line shows.',
					'Many tests say they are reliable from the first day of a missed period, but studies have found that some pregnancies have not yet reached 25 mIU/mL in urine on that day.'
				],
				callout: {
					kind: 'warn',
					text: 'A negative result is less certain than a positive one. A single test a day or two after a late period can miss an early pregnancy; read the result only within the time on the leaflet, because a faint line that appears much later may be an evaporation mark.'
				},
				changes: ['− the slider and curve', '+ three results side by side', '+ what each means'],
				metrics: { hcg: 'varies', lines: 'C only · C + T · no C' },
				scene: { entities: reading() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>After <b>implantation</b> the <b>trophoblast</b> makes <b>hCG</b>; some reaches the urine.</li><li>The strip uses two <b>antibodies</b> that bind two different spots on hCG: one carries dye, one is fixed at the T line.</li><li>The C line catches the dye antibodies themselves and shows the test ran.</li><li>hCG roughly doubles every two days, so testing too early can give a false negative.</li><li>Zoology used: from fertilisation to birth; antibodies and T cells.</li></ul>'
				],
				callout: {
					kind: 'next',
					text: 'See a doctor to confirm a positive test and start antenatal care, or if periods stay absent despite negative tests. Get care promptly for one-sided belly pain or bleeding in early pregnancy. Fertility treatment with hCG injections can also give a positive.'
				},
				changes: ['− the three results', '+ the full strip, two lines'],
				metrics: { hcg: 'above 25 mIU/mL', lines: 'C and T' },
				scene: {
					entities: {
						...strip(1, true, true),
						rules: panel(
							160,
							40,
							480,
							[
								'T line: dye antibody + hCG + fixed antibody',
								'C line: catches the dye antibody',
								'no C line: invalid'
							],
							{ title: 'Reading the strip', size: 16, highlight: 0 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'A test shows a T line but no C line. What does it mean?',
				choices: [
					{ text: 'Positive: the T line is what matters' },
					{ text: 'Negative: two lines are needed' },
					{
						text: 'Invalid: the urine did not run along the strip properly, so test again',
						correct: true
					},
					{ text: 'A very strong positive' }
				],
				explain:
					'The C line should appear in every test that ran properly; without it, no result can be trusted.'
			},
			{
				kind: 'number',
				question:
					'In early pregnancy hCG roughly doubles every two days. If the urine level is 25 mIU/mL today, about what will it be in 4 days?',
				answer: 100,
				tolerance: 0,
				unit: 'mIU/mL',
				explain: 'Four days is two doublings: 25 → 50 → 100.'
			},
			{
				kind: 'choice',
				question: 'Why does the strip need antibodies to two different spots on the hCG molecule?',
				choices: [
					{
						text: 'So that both can hold the same molecule at once: one brings the dye, the other holds it at the T line',
						correct: true
					},
					{ text: 'Because one antibody can bind only half an hCG molecule' },
					{ text: 'So the strip works for both blood and urine' }
				],
				explain:
					'A coloured line forms only where a fixed antibody holds hCG that is already gripped by a dye-carrying antibody at another spot.'
			}
		]
	}
};

export default study;
