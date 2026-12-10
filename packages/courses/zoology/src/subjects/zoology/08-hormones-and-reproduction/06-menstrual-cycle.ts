import type { Entity, Tone } from '@dfs/engine';
import { circle, plot, polygon, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 08, `menstrual-cycle`.
 * Facts: NCERT Class 12 ch. 2: cycle repeated at an average interval of
 * about 28/29 days; menstrual phase 3–5 days (endometrium breaks down when
 * the ovum is not fertilised); follicular (proliferative) phase: primary
 * follicles grow into a mature Graafian follicle, the endometrium
 * regenerates; LH and FSH rise gradually, the LH surge at mid-cycle
 * (about day 14) induces ovulation; luteal phase: the corpus luteum secretes
 * large amounts of progesterone, essential to maintain the endometrium;
 * without fertilisation it degenerates, causing a new menstruation;
 * menarche, menopause around 50 years. Oestrogen comes from the growing
 * follicles; high oestrogen just before ovulation triggers the LH surge
 * (positive feedback; Guyton & Hall, Campbell). If an embryo implants,
 * hCG keeps the corpus luteum making progesterone. Typical adult cycle
 * length about 21–35 days (ACOG); most of the variation is in the
 * follicular phase; the luteal phase is about two weeks and varies less.
 * Menarche most often between about 10 and 15 years, average about 12–13.
 * The hormone and lining curves are schematic (shapes after the NCERT
 * figure), not measurements. All pictures are built from generic shapes.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

const FSH: Tone = 'blue';
const LH: Tone = 'unknown';
const OE: Tone = 'result';
const PR: Tone = 'given';
const LINING: Tone = 'error';

const X = (d: number) => Math.round((100 + ((d - 1) / 27) * 600) * 10) / 10;
const H: Frame = { x: 100, y: 110, w: 600, h: 170, xmin: 1, xmax: 28, ymin: 0, ymax: 1.1 };
const LY = (v: number) => Math.round((380 - v * 70) * 10) / 10;

const CURVES = {
	fsh: [
		1, 0.45, 3, 0.55, 6, 0.45, 10, 0.35, 13, 0.5, 14, 0.6, 15, 0.4, 18, 0.25, 23, 0.2, 26, 0.3, 28,
		0.45
	],
	lh: [1, 0.2, 6, 0.2, 11, 0.25, 12.5, 0.5, 13.5, 1.0, 14.5, 0.6, 16, 0.25, 22, 0.18, 28, 0.2],
	oe: [1, 0.15, 5, 0.2, 9, 0.4, 12, 0.85, 13, 0.9, 14, 0.5, 16, 0.35, 21, 0.55, 25, 0.4, 28, 0.15],
	pr: [1, 0.05, 13, 0.05, 15, 0.15, 18, 0.6, 21, 0.9, 24, 0.6, 27, 0.15, 28, 0.05],
	lining: [1, 0.6, 3, 0.3, 5, 0.2, 10, 0.45, 14, 0.6, 21, 0.9, 26, 0.95, 28, 0.7]
};
/** If an embryo implants: the corpus luteum keeps going. */
const PREGNANT = {
	fsh: [
		1, 0.45, 3, 0.55, 6, 0.45, 10, 0.35, 13, 0.5, 14, 0.6, 15, 0.4, 18, 0.25, 23, 0.2, 26, 0.18, 28,
		0.15
	],
	lh: CURVES.lh,
	oe: [1, 0.15, 5, 0.2, 9, 0.4, 12, 0.85, 13, 0.9, 14, 0.5, 16, 0.35, 21, 0.55, 25, 0.6, 28, 0.65],
	pr: [1, 0.05, 13, 0.05, 15, 0.15, 18, 0.6, 21, 0.9, 24, 0.95, 27, 1.0, 28, 1.0],
	lining: [1, 0.6, 3, 0.3, 5, 0.2, 10, 0.45, 14, 0.6, 21, 0.9, 26, 0.97, 28, 1.0]
};

type Hormone = 'fsh' | 'lh' | 'oe' | 'pr';
interface ChartOpts {
	lining?: boolean;
	hormones?: Hormone[];
	cursor?: number;
	event?: string;
	pregnant?: boolean;
}

function chart(o: ChartOpts = {}): Entities {
	const c = o.pregnant ? PREGNANT : CURVES;
	const out: Entities = {
		ovT: T(92, 70, 'ovary', 15, { anchor: 'end', tone: 'muted' }),
		ovLine: segment(100, 70, 700, 70, { tone: 'muted', width: 1, dashed: true }),
		ovuLine: segment(X(14), 42, X(14), 400, { tone: 'muted', width: 1.5, dashed: true }),
		ovuT: T(X(14) - 6, 30, 'ovulation (about day 14)', 15, { anchor: 'end', tone: LH }),
		folT: T(230, 102, 'a follicle grows', 15, { tone: 'muted', bold: false }),
		clT: T(560, 102, o.pregnant ? 'corpus luteum stays' : 'corpus luteum', 15, {
			tone: PR,
			bold: false
		})
	};
	// Ovary row: follicle growing, ovulation, corpus luteum.
	(
		[
			[2, 5],
			[6, 9],
			[10, 13],
			[13, 17]
		] as const
	).forEach(([d, r], i) => {
		out[`f${i}`] = circle(X(d), 70, r, { tone: OE, filled: true });
	});
	out.burst = circle(X(14) + 12, 70, 16, { tone: OE, dashed: true });
	out.egg = circle(X(14) + 36, 52, 6, { tone: LINING, filled: true });
	out.cl0 = circle(X(18), 70, 15, { tone: PR, filled: true });
	out.cl1 = circle(X(23), 70, 17, { tone: PR, filled: true });
	out.cl2 = circle(X(27), 70, o.pregnant ? 18 : 8, {
		tone: o.pregnant ? PR : 'muted',
		filled: true
	});
	// Phase strip and day ticks.
	const band = (id: string, d0: number, d1: number, s: string, tone: Tone) => {
		out[id] = rect(X(d0), 403, X(d1) - X(d0), 26, { tone, fill: 0.2, width: 1.5 });
		out[`${id}T`] = T((X(d0) + X(d1)) / 2, 416, s, 14);
	};
	band('pm', 1, 5, 'menstrual', LINING);
	band('pf', 5, 14, 'follicular', OE);
	band('pl', 14, 28, o.pregnant ? 'luteal: continues' : 'luteal', PR);
	[1, 7, 14, 21, 28].forEach(
		(d) => (out[`d${d}`] = T(X(d), 392, `day ${d}`, 14, { tone: 'muted', bold: false }))
	);
	if (o.lining) {
		const pts = c.lining;
		const poly: number[] = [];
		for (let i = 0; i < pts.length; i += 2) poly.push(X(pts[i]!), LY(pts[i + 1]!));
		out.lin = polygon([...poly, 700, 380, 100, 380], { tone: LINING, fill: 0.3, width: 2 });
		out.linT = T(92, 350, 'uterus', 15, { anchor: 'end', tone: LINING });
		out.linT2 = T(92, 368, 'lining', 15, { anchor: 'end', tone: LINING });
	}
	const hs = o.hormones ?? [];
	if (hs.length) out.hT = T(92, 195, 'blood', 15, { anchor: 'end', tone: 'muted' });
	if (hs.length) out.hT2 = T(92, 213, 'levels', 15, { anchor: 'end', tone: 'muted' });
	if (hs.includes('fsh')) {
		out.fsh = plot(H, c.fsh, { tone: FSH, width: 2.5 });
		out.fshT = T(170, 172, 'FSH', 15, { anchor: 'start', tone: FSH });
	}
	if (hs.includes('lh')) {
		out.lh = plot(H, c.lh, { tone: LH, width: 2.5, dashed: true });
		out.lhT = T(408, 124, 'LH surge', 15, { anchor: 'start', tone: LH });
	}
	if (hs.includes('oe')) {
		out.oe = plot(H, c.oe, { tone: OE, width: 3 });
		out.oeT = T(300, 140, 'oestrogen', 15, { anchor: 'end', tone: OE });
	}
	if (hs.includes('pr')) {
		out.pr = plot(H, c.pr, { tone: PR, width: 3 });
		out.prT = T(o.pregnant ? 600 : 590, o.pregnant ? 152 : 136, 'progesterone', 15, {
			anchor: 'start',
			tone: PR
		});
	}
	if (o.cursor !== undefined) {
		out.cur = segment(X(o.cursor), 45, X(o.cursor), 400, { tone: 'accent', width: 3 });
	}
	if (o.event) out.ev = T(780, 30, o.event, 15, { anchor: 'end', tone: 'accent' });
	return out;
}

const ALLH: Hormone[] = ['fsh', 'lh', 'oe', 'pr'];

function phaseOf(d: number) {
	if (d <= 5) return { phase: 'menstrual', event: 'lining shed: the period' };
	if (d <= 12) return { phase: 'follicular', event: 'follicle grows; lining rebuilds' };
	if (d === 13) return { phase: 'follicular', event: 'high oestrogen sets off the LH surge' };
	if (d === 14) return { phase: 'ovulation', event: 'LH surge: the egg is released' };
	if (d <= 24) return { phase: 'luteal', event: 'progesterone keeps the lining ready' };
	return { phase: 'luteal', event: 'corpus luteum fades; hormones fall' };
}

function dayLive(d: number) {
	const p = phaseOf(d);
	return {
		scene: { entities: chart({ lining: true, hormones: ALLH, cursor: d, event: p.event }) },
		metrics: { day: d, phase: p.phase }
	};
}

// ── Step 1: a ring of days ──────────────────────────────────────────────────
function ring(): Entities {
	const out: Entities = {
		q: T(400, 225, '28?', 34, { tone: 'unknown' }),
		q2: T(400, 262, 'or 25, or 33…', 16, { tone: 'muted', bold: false }),
		k: T(680, 400, 'red: days of bleeding', 15, { tone: LINING, bold: false })
	};
	for (let d = 1; d <= 28; d++) {
		const a = ((d - 1) / 28) * Math.PI * 2 - Math.PI / 2;
		const x = Math.round((400 + 160 * Math.cos(a)) * 10) / 10;
		const y = Math.round((225 + 160 * Math.sin(a)) * 10) / 10;
		out[`r${d}`] = circle(x, y, 12, { tone: d <= 5 ? LINING : 'muted', filled: true });
		if (d === 1 || d === 14)
			out[`rl${d}`] = T(x + (d === 1 ? 0 : 0), y + (d === 1 ? -26 : 28), `day ${d}`, 14);
	}
	return out;
}

// ── Step 8: cycles of different lengths ─────────────────────────────────────
function lengths(): Entities {
	const Xd = (d: number) => 170 + d * 16;
	const out: Entities = {
		title: T(400, 45, 'aligned on the first day of a period', 16, { tone: 'muted' })
	};
	(
		[
			[24, 120],
			[28, 210],
			[35, 300]
		] as const
	).forEach(([len, y], i) => {
		const ov = len - 14;
		out[`n${i}`] = T(160, y, `${len}-day cycle`, 16, { anchor: 'end' });
		out[`fo${i}`] = rect(Xd(0), y - 18, Xd(ov) - Xd(0), 36, { tone: OE, fill: 0.25, width: 1.5 });
		out[`lu${i}`] = rect(Xd(ov), y - 18, Xd(len) - Xd(ov), 36, {
			tone: PR,
			fill: 0.35,
			width: 1.5
		});
		out[`ov${i}`] = circle(Xd(ov), y, 7, { tone: LH, filled: true });
		out[`luT${i}`] = T((Xd(ov) + Xd(len)) / 2, y, 'about 14 days', 14);
		out[`foT${i}`] = T((Xd(0) + Xd(ov)) / 2, y, `${ov} days`, 14);
	});
	out.k1 = T(260, 370, 'follicular phase: varies', 16, { tone: OE });
	out.k2 = T(560, 370, 'luteal phase: steadier', 16, { tone: PR });
	out.k3 = T(400, 410, 'typical for adults: about 21–35 days', 16, { tone: 'muted' });
	return out;
}

// ── Step 9: a lifetime ──────────────────────────────────────────────────────
function lifetime(): Entities {
	const Xa = (a: number) => 80 + (a / 60) * 640;
	const out: Entities = {
		line: segment(Xa(0), 230, Xa(60), 230, { width: 3, arrow: 'end' }),
		men: rect(Xa(10), 200, Xa(15) - Xa(10), 60, { tone: LINING, fill: 0.25, width: 1.5 }),
		menT: T((Xa(10) + Xa(15)) / 2, 180, 'menarche', 16, { tone: LINING }),
		menT2: T((Xa(10) + Xa(15)) / 2, 290, 'about 10–15', 15, { bold: false }),
		cyc: rect(Xa(15), 218, Xa(45) - Xa(15), 24, { tone: PR, fill: 0.25, width: 1 }),
		cycT: T(
			(Xa(15) + Xa(45)) / 2,
			150,
			'cycles, paused by pregnancy and often by breastfeeding',
			15,
			{ bold: false }
		),
		mp: rect(Xa(45), 200, Xa(55) - Xa(45), 60, { tone: 'muted', fill: 0.25, width: 1.5 }),
		mpT: T((Xa(45) + Xa(55)) / 2, 290, 'menopause', 16),
		mpT2: T((Xa(45) + Xa(55)) / 2, 312, 'around 45–55', 15, { bold: false })
	};
	[0, 10, 20, 30, 40, 50, 60].forEach(
		(a) => (out[`a${a}`] = T(Xa(a), 350, `${a}`, 14, { tone: 'muted', bold: false }))
	);
	out.yr = T(400, 380, 'age (years)', 15, { tone: 'muted', bold: false });
	return out;
}

const lesson: LessonInput = {
	id: 'menstrual-cycle',
	title: 'The menstrual cycle, hormone by hormone',
	summary:
		'Why is a cycle “about 28 days”, and why is it normal for it to vary? Build the cycle in layers, the ovary, the uterus lining and four hormones, then scrub through it day by day.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['reproductive-systems-and-gametes', 'hormone-action-and-feedback'],
	metrics: [
		{ key: 'day', label: 'Day of cycle' },
		{ key: 'phase', label: 'Phase' }
	],
	goals: [
		{ text: 'Describe what happens in the ovary during a cycle', step: 2 },
		{ text: 'Explain why the uterus lining thickens and is shed', step: 3 },
		{ text: 'Link FSH, LH, oestrogen and progesterone to each phase', step: 6 },
		{ text: 'Explain what keeps the lining if an embryo implants', step: 7 },
		{ text: 'Explain why cycle length varies and where the variation lies', step: 8 }
	],
	steps: [
		{
			short: 'About 28 days',
			chapter: 'problem',
			title: 'Why “about” 28 days?',
			body: [
				'Textbooks say a menstrual cycle lasts 28 days. Ask a group of women and you hear 25, 30, 33, and “it changes”. Some months a period comes early, some late.',
				'What sets the length of a cycle at all, and why is it normal for it to vary?'
			],
			changes: ['+ a ring of 28 days, with the days of bleeding marked'],
			metrics: { day: '?', phase: '?' },
			scene: { entities: ring() }
		},
		{
			short: 'In the ovary',
			chapter: 'explore',
			title: 'A follicle grows, bursts and becomes a gland',
			body: [
				'Each cycle, in one ovary, a <b>follicle</b>, a small fluid-filled sac of cells around one oocyte, grows over about two weeks into a mature (Graafian) follicle. Around the middle of the cycle it bursts and releases the oocyte: <b>ovulation</b>.',
				'The empty follicle then turns yellow and becomes a temporary hormone gland, the <b>corpus luteum</b> (“yellow body”). If no pregnancy starts, it fades after about two weeks.'
			],
			changes: [
				'− ring',
				'+ a day axis from 1 to 28 with the phase names',
				'+ the ovary row: follicle, ovulation, corpus luteum'
			],
			metrics: { day: '1–28', phase: 'all' },
			scene: { entities: chart() }
		},
		{
			short: 'In the uterus',
			chapter: 'explore',
			title: 'The lining is built, then shed',
			body: [
				'Meanwhile the uterus prepares a bed for a possible embryo. After a period, its lining, the <b>endometrium</b>, grows back thicker; after ovulation it becomes rich in glands and blood vessels.',
				'If no embryo arrives, the lining breaks down and leaves through the vagina with some blood: <b>menstruation</b>, the period, lasting about 3–5 days. Day 1 of the cycle is counted as the first day of bleeding.'
			],
			callout: {
				kind: 'warn',
				text: 'Menstrual blood is not “impure” or “dirty”: it is ordinary blood and lining tissue. Bathing, exercise, cooking and school are all safe during a period.'
			},
			changes: ['+ the thickness of the uterus lining across the cycle'],
			metrics: { day: '1–28', phase: 'all' },
			scene: { entities: chart({ lining: true }) }
		},
		{
			short: 'FSH and LH',
			chapter: 'explore',
			title: 'The pituitary sets the pace',
			body: [
				'The anterior pituitary drives the ovary with two hormones. <b>FSH</b> (follicle-stimulating hormone) makes follicles grow, mostly in the first half.',
				'<b>LH</b> (luteinising hormone) stays low until just before mid-cycle, then shoots up for a day or two: the <b>LH surge</b>. This surge makes the mature follicle burst. Ovulation follows about a day after the surge begins, which is why ovulation tests look for LH in urine.'
			],
			changes: ['+ FSH and LH levels across the cycle'],
			metrics: { day: '1–28', phase: 'all' },
			scene: { entities: chart({ lining: true, hormones: ['fsh', 'lh'] }) }
		},
		{
			short: 'From the ovary',
			chapter: 'explore',
			title: 'Oestrogen, then progesterone',
			body: [
				'The ovary answers with its own hormones. The growing follicle makes <b>oestrogen</b> (estrogen), which rises to a peak just before ovulation and rebuilds the uterus lining.',
				'After ovulation the corpus luteum makes <b>progesterone</b> (and some oestrogen). Progesterone keeps the lining thick and ready to receive an embryo. Its name says so: <i>pro-gest</i>, for pregnancy.'
			],
			changes: ['+ oestrogen and progesterone levels'],
			metrics: { day: '1–28', phase: 'all' },
			scene: { entities: chart({ lining: true, hormones: ALLH }) }
		},
		{
			short: 'Day by day',
			chapter: 'derive',
			title: 'Scrub through the cycle',
			body: [
				'Now read the layers together. Rising oestrogen normally holds FSH and LH down (negative feedback). But when oestrogen stays high for a day or two, it flips to <b>positive feedback</b>: it makes the pituitary release the LH surge, and ovulation follows.',
				'Progesterone from the corpus luteum then holds FSH and LH low. When the corpus luteum fades, progesterone and oestrogen fall, the lining is shed, FSH rises again, and a new cycle begins. Move the day slider.'
			],
			callout: {
				kind: 'insight',
				text: 'Positive feedback, where a rise causes more rise, is rare in the body. It suits events that must happen all at once, like ovulation or birth.'
			},
			changes: ['+ slider: day of the cycle', '+ a cursor and what is happening that day'],
			interact: {
				kind: 'slider',
				controls: [{ key: 'd', label: 'Day of the cycle', min: 1, max: 28, step: 1, value: 13 }]
			},
			metrics: dayLive(13).metrics,
			scene: dayLive(13).scene,
			live: (v) => dayLive(Math.max(1, Math.min(28, Math.round(Number(v.d)) || 13)))
		},
		{
			short: 'If an embryo implants',
			chapter: 'insight',
			title: 'Why a pregnancy stops periods',
			body: [
				'If an egg is fertilised and the embryo settles in the lining, the embryo’s outer cells make a hormone, <b>hCG</b> (human chorionic gonadotropin). hCG keeps the corpus luteum alive and making progesterone.',
				'So progesterone stays high, the lining is not shed, and no period comes. This is the first sign of pregnancy many people notice, and hCG is what a pregnancy test detects.'
			],
			changes: [
				'− slider',
				'~ progesterone and oestrogen stay high',
				'~ the lining stays thick; the corpus luteum stays'
			],
			metrics: { day: '28 and beyond', phase: 'luteal continues' },
			scene: { entities: chart({ lining: true, hormones: ALLH, pregnant: true }) }
		},
		{
			short: 'Why it varies',
			chapter: 'insight',
			title: 'The first half stretches, the second half holds',
			body: [
				'Cycles vary mainly because the follicle takes a different time to mature: the first, <b>follicular phase</b> stretches or shrinks. The second, <b>luteal phase</b> is set by the corpus luteum’s lifespan, about two weeks, and varies less.',
				'So in a 35-day cycle ovulation comes around day 21, not day 14. For adults, cycles of about <b>21–35 days</b> are typical, and a difference of a few days from month to month is common. Stress, illness, travel and big changes in weight or exercise can shift it.'
			],
			callout: {
				kind: 'tip',
				text: 'Periods that stop for several months without pregnancy, become very heavy or painful, or come much more often than every 21 days are worth checking with a doctor.'
			},
			changes: ['− cycle chart', '+ three cycles of different length, lined up on day 1'],
			metrics: { day: '21–35 typical', phase: 'follicular varies' },
			scene: { entities: lengths() }
		},
		{
			short: 'A lifetime',
			chapter: 'explore',
			title: 'From menarche to menopause',
			body: [
				'The first period, <b>menarche</b>, most often comes between about 10 and 15 years of age; the timing varies widely and early or late within that range is normal. The first cycles are often irregular.',
				'Cycles pause during pregnancy and often while breastfeeding, and they end at <b>menopause</b>, around 45–55 years, when the ovaries run out of follicles that respond. Over a lifetime that is roughly 400–500 cycles.'
			],
			changes: ['− cycle lengths', '+ a lifetime line: menarche, years of cycles, menopause'],
			metrics: { day: '?', phase: 'a lifetime' },
			scene: { entities: lifetime() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Phases: <b>menstrual</b> (lining shed, about 3–5 days), <b>follicular</b> (follicle grows, lining rebuilds), <b>ovulation</b> (around mid-cycle), <b>luteal</b> (corpus luteum, about two weeks).</li><li><b>FSH</b> grows the follicle; the follicle’s <b>oestrogen</b> rebuilds the lining and, by <b>positive feedback</b>, triggers the <b>LH surge</b> and ovulation.</li><li>The <b>corpus luteum</b> makes <b>progesterone</b>, which keeps the lining ready; when it fades, the lining is shed.</li><li>hCG from an implanted embryo keeps the corpus luteum going, so periods stop.</li><li>Typical adult cycles: about 21–35 days; variation lies mostly in the follicular phase.</li></ul>',
				'Period-tracking apps estimate ovulation from past cycles; because the follicular phase varies, they give a likely window, not a certain day.'
			],
			callout: {
				kind: 'next',
				text: 'Next: fertilisation, twins, the placenta and birth.'
			},
			changes: ['− lifetime line', '+ the full cycle chart, as a revision card'],
			metrics: { day: '1–28', phase: 'all' },
			scene: { entities: chart({ lining: true, hormones: ALLH }) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A friend’s cycles are 34 days long. Around which day does she most likely ovulate?',
			choices: [
				{ text: 'Day 14, as in every cycle' },
				{ text: 'Around day 20', correct: true },
				{ text: 'Day 1' },
				{ text: 'Around day 30' }
			],
			explain:
				'The luteal phase lasts about 14 days, so ovulation comes about 14 days before the next period: 34 − 14 = 20.'
		},
		{
			kind: 'choice',
			question: 'What directly triggers ovulation?',
			choices: [
				{ text: 'A fall in progesterone' },
				{ text: 'The start of the period' },
				{ text: 'A surge of LH from the pituitary', correct: true }
			],
			explain:
				'High oestrogen sets off the LH surge, and the surge makes the mature follicle release its oocyte.'
		},
		{
			kind: 'choice',
			question: 'Why does the uterus lining break down at the end of a cycle without pregnancy?',
			choices: [
				{ text: 'The corpus luteum fades, so progesterone falls', correct: true },
				{ text: 'FSH attacks the lining' },
				{ text: 'The egg dissolves the lining' },
				{ text: 'Oestrogen rises sharply' }
			],
			explain:
				'Progesterone keeps the lining in place; when the corpus luteum fades, progesterone drops and the lining is shed.'
		}
	]
};

export default lesson;
