import type { Entity, Tone } from '@dfs/engine';
import { card, circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 08, `reproductive-health`.
 * Facts: NCERT Class 12 ch. 3 (Reproductive Health; ch. 4 in older
 * editions): natural methods (periodic abstinence around days 10–17,
 * withdrawal, lactational amenorrhoea, effective up to about six months
 * after birth); barriers (condoms for men and women, diaphragms, cervical
 * caps, vaults); condoms also protect against STIs; IUDs: non-medicated,
 * copper-releasing (Cu ions suppress sperm motility and fertilising
 * capacity), hormone-releasing (make the uterus unsuitable for
 * implantation and the cervix hostile to sperm); oral pills (progestogens
 * or progestogen–oestrogen: inhibit ovulation and implantation, alter
 * cervical mucus); Saheli, a once-a-week non-steroidal pill developed at
 * CDRI, Lucknow; injections and implants; emergency contraception within
 * 72 hours; surgical methods: vasectomy, tubectomy (very effective, poor
 * reversibility). MTP legal in India since 1971. STIs: gonorrhoea,
 * syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis,
 * hepatitis B, HIV; many are curable if detected early; hepatitis B,
 * genital herpes and HIV are not completely curable; untreated STIs can
 * cause PID, infertility, ectopic pregnancy. ART: IVF–ET; ZIFT (zygote or
 * early embryo up to 8 blastomeres into the fallopian tube); IUT (embryo
 * with more than 8 blastomeres into the uterus); GIFT (an ovum collected
 * from a donor transferred into the fallopian tube of another female who
 * can provide a suitable environment); ICSI; artificial insemination /
 * IUI. Statutory ban on amniocentesis for sex determination.
 * Other sources: Louise Brown, first IVF baby, born 25 July 1978, Oldham,
 * England (Edwards and Steptoe). Durga (Kanupriya Agarwal), born
 * 3 October 1978, Kolkata, team of Dr Subhas Mukhopadhyay; his work was
 * officially recognised only after his death. WHO (2023): infertility
 * (no pregnancy after 12 months or more of regular unprotected sex)
 * affects about 1 in 6 people in their lifetime. MTP (Amendment) Act 2021:
 * up to 20 weeks on one provider's opinion; 20–24 weeks for specified
 * categories (e.g. survivors of rape, minors) on two providers' opinion;
 * beyond 24 weeks only for substantial foetal abnormalities, on a medical
 * board's decision; "any woman or her partner" replaced "married woman or
 * her husband". PCPNDT Act 1994 (PNDT; renamed 2003). Census 2011 child
 * sex ratio (0–6 years): 918 girls per 1000 boys. CDC typical-use failure
 * in the first year (pregnancies per 100 women): no method about 85,
 * withdrawal 20, male condom 13, pill 7, copper IUD 0.8, female
 * sterilisation 0.5, implant 0.1. HPV vaccines prevent the HPV types that
 * cause most cervical cancers.
 * All pictures are built from generic shapes.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { tone: 'muted', width: 1.2 });

function oval(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}
const mirror = (pts: number[]) => pts.map((v, i) => (i % 2 === 0 ? 800 - v : v));

// ── Step 1: 1978 ────────────────────────────────────────────────────────────
function y1978(): Entities {
	const X = (m: number) => 120 + ((m - 6) / 5) * 560; // months June (6) to November (11)
	const out: Entities = {
		line: segment(X(6), 230, X(11), 230, { width: 3, arrow: 'end' }),
		yr: T(400, 270, '1978', 18, { tone: 'muted' }),
		p1: circle(X(7 + 24 / 31), 230, 10, { tone: 'accent', filled: true }),
		p2: circle(X(10 + 2 / 31), 230, 10, { tone: 'accent', filled: true }),
		a1: T(X(7 + 24 / 31), 160, '25 July', 17, { tone: 'accent' }),
		b1: T(X(7 + 24 / 31), 185, 'Oldham, England', 15, { bold: false }),
		a2: T(X(10 + 2 / 31), 160, '3 October', 17, { tone: 'accent' }),
		b2: T(X(10 + 2 / 31), 185, 'Kolkata, India', 15, { bold: false }),
		q: T(400, 360, 'an egg fertilised outside the body?', 18, { tone: 'unknown' })
	};
	['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].forEach(
		(m, i) => (out[`m${i}`] = T(X(6 + i), 250, m, 14, { tone: 'muted', bold: false }))
	);
	return out;
}

// ── Step 2: one in six ──────────────────────────────────────────────────────
function oneInSix(): Entities {
	const out: Entities = {
		t: T(400, 290, 'about 1 in 6 people, at some point in life', 18, { tone: 'accent' }),
		p: panel(
			150,
			320,
			500,
			['the cause can lie with the man, the woman,', 'both, or remain unexplained'],
			{ size: 15, lineH: 34 }
		)
	};
	[150, 250, 350, 450, 550, 650].forEach((x, i) => {
		const tone: Tone = i === 3 ? 'accent' : 'muted';
		out[`h${i}`] = circle(x, 130, 20, { tone, filled: true });
		out[`b${i}`] = polygon([x - 30, 245, x + 30, 245, x + 22, 165, x - 22, 165], {
			tone,
			fill: i === 3 ? 0.45 : 0.15,
			width: 2
		});
	});
	out.def = T(400, 60, 'infertility: no pregnancy after a year of trying', 16, {
		tone: 'muted',
		bold: false
	});
	return out;
}

// ── Step 3: IVF in six steps ────────────────────────────────────────────────
function ivf(): Entities {
	const row1: [number, string, string][] = [
		[150, '1  hormones', 'several eggs mature'],
		[400, '2  egg collection', 'fine needle, ultrasound'],
		[650, '3  in a lab dish', 'eggs meet sperm']
	];
	const row2: [number, string, string][] = [
		[650, '4  fertilisation', 'in vitro: “in glass”'],
		[400, '5  embryo grows', 'for about 3–5 days'],
		[150, '6  transfer', 'embryo into the uterus']
	];
	const out: Entities = {};
	[row1, row2].forEach((row, r) => {
		row.forEach(([x, a, b], i) => {
			const y = r === 0 ? 110 : 290;
			out[`c${r}${i}`] = card(x, y, a, {
				w: 210,
				h: 52,
				tone: r === 0 ? 'accent' : 'unknown',
				size: 16
			});
			out[`s${r}${i}`] = T(x, y + 48, b, 15, { bold: false });
			if (i < 2)
				out[`a${r}${i}`] =
					r === 0
						? arrow(x + 110, y, x + 140, y, 'ink', 2.5)
						: arrow(x - 110, y, x - 140, y, 'ink', 2.5);
		});
	});
	out.down = arrow(650, 182, 650, 260, 'ink', 2.5);
	out.note = T(
		400,
		410,
		'“test-tube baby” is a nickname: the egg meets sperm in a shallow dish',
		15,
		{ tone: 'muted', bold: false }
	);
	return out;
}

// ── Step 4: other assisted methods ──────────────────────────────────────────
function art(): Entities {
	return {
		tab: table(
			30,
			40,
			[
				['method', 'what is placed', 'where'],
				['IVF–ET', 'embryo made in a dish', 'uterus'],
				['ZIFT', 'zygote or embryo, up to 8 cells', 'oviduct'],
				['IUT', 'embryo of more than 8 cells', 'uterus'],
				['GIFT', 'a collected egg', 'oviduct'],
				['ICSI', 'one sperm injected into an egg', 'then as IVF'],
				['IUI', 'semen (partner or donor)', 'uterus']
			],
			{ colW: [150, 350, 240], rowH: 42, size: 15 }
		),
		note: T(400, 365, 'in vivo: inside the body;  in vitro: in glass, in the lab', 16, {
			tone: 'muted',
			bold: false
		}),
		note2: T(400, 395, 'ART = assisted reproductive technologies', 16, { tone: 'accent' })
	};
}

// ── Step 5: where contraceptives act ────────────────────────────────────────
function where(): Entities {
	const tube = [333, 165, 290, 160, 250, 165, 225, 185];
	const out: Entities = {
		ut: polygon(
			[340, 150, 400, 140, 460, 150, 470, 175, 445, 240, 425, 270, 375, 270, 355, 240, 330, 175],
			{
				tone: 'accent',
				fill: 0.25,
				width: 2.5
			}
		),
		cav: polygon([365, 170, 435, 170, 405, 235, 395, 235], {
			tone: 'error',
			fill: 0.15,
			width: 1.5
		}),
		cx: rect(380, 270, 40, 30, { tone: 'accent', fill: 0.35, width: 2 }),
		vag: polygon([382, 300, 418, 300, 424, 392, 376, 392], { tone: 'teal', fill: 0.15, width: 2 }),
		tL: polygon(tube, { open: true, tone: 'accent', width: 6 }),
		tR: polygon(mirror(tube), { open: true, tone: 'accent', width: 6 }),
		oL: polygon(oval(235, 215, 28, 18), { tone: 'unknown', fill: 0.3, width: 2 }),
		oR: polygon(oval(565, 215, 28, 18), { tone: 'unknown', fill: 0.3, width: 2 }),
		cutL: segment(282, 150, 292, 172, { tone: 'error', width: 3 }),
		cutR: segment(508, 150, 518, 172, { tone: 'error', width: 3 }),
		iudV: segment(400, 182, 400, 228, { tone: 'given', width: 4 }),
		iudH: segment(384, 182, 416, 182, { tone: 'given', width: 4 }),
		t1: T(30, 70, 'tubectomy:', 16, { anchor: 'start', tone: 'error' }),
		t1b: T(30, 92, 'oviducts cut and tied', 15, { anchor: 'start', bold: false }),
		l1: lead(207, 92, 285, 158),
		t2: T(30, 310, 'pill, injection, implant:', 16, { anchor: 'start', tone: 'unknown' }),
		t2b: T(30, 332, 'stop ovulation', 15, { anchor: 'start', bold: false }),
		l2: lead(150, 296, 235, 234),
		t3: T(540, 70, 'IUD: in the uterus', 16, { anchor: 'start', tone: 'given' }),
		l3: lead(560, 80, 416, 186),
		t4: T(520, 272, 'cap, diaphragm:', 16, { anchor: 'start', tone: 'accent' }),
		t4b: T(520, 294, 'cover the cervix', 15, { anchor: 'start', bold: false }),
		l4: lead(515, 280, 421, 285),
		t5: T(520, 350, 'condom (for women or men):', 16, { anchor: 'start', tone: 'teal' }),
		t5b: T(520, 372, 'sperm cannot get through', 15, { anchor: 'start', bold: false }),
		l5: lead(515, 358, 423, 360),
		men: T(400, 425, 'for men: condom; vasectomy (each vas deferens cut and tied)', 15, {
			tone: 'blue'
		})
	};
	return out;
}

// ── Step 6: how they work ───────────────────────────────────────────────────
function how(): Entities {
	return {
		tab: table(
			30,
			40,
			[
				['method', 'how it works', 'note'],
				['natural', 'avoid sex around ovulation', 'least reliable'],
				['barrier', 'sperm cannot reach the egg', 'condoms also cut STI risk'],
				['copper IUD', 'copper weakens sperm', 'lasts for years'],
				['hormonal', 'stops ovulation; thick mucus', 'pill, injection, implant'],
				['emergency pill', 'taken within 72 hours', 'not for regular use'],
				['surgical', 'vas deferens or oviducts cut', 'meant to be permanent']
			],
			{ colW: [170, 300, 270], rowH: 44, size: 15, highlightRow: 2 }
		)
	};
}

// ── Step 7: how well they work ──────────────────────────────────────────────
function rates(): Entities {
	const rows: [string, number][] = [
		['withdrawal', 20],
		['male condom', 13],
		['pill', 7],
		['copper IUD', 0.8],
		['sterilisation (woman)', 0.5],
		['implant', 0.1]
	];
	const out: Entities = {
		h: T(400, 35, 'pregnancies per 100 women in the first year, typical use', 16, { tone: 'muted' })
	};
	rows.forEach(([name, v], i) => {
		const y = 80 + i * 52;
		out[`n${i}`] = T(230, y, name, 16, { anchor: 'end' });
		out[`b${i}`] = rect(240, y - 15, Math.max(3, v * 20), 30, {
			tone: v >= 5 ? 'error' : 'result',
			fill: 0.4,
			width: 1.5
		});
		out[`v${i}`] = T(250 + Math.max(3, v * 20), y, `${v}`, 16, { anchor: 'start' });
	});
	out.none = T(400, 395, 'no method at all: about 85', 16, { tone: 'error' });
	out.src = T(400, 422, 'US CDC figures; perfect use is better for most methods', 15, {
		tone: 'muted',
		bold: false
	});
	return out;
}

// ── Step 8: the MTP Act ─────────────────────────────────────────────────────
function mtp(): Entities {
	const Xw = (w: number) => 60 + (w / 30) * 680;
	const out: Entities = {
		b1: rect(Xw(0), 150, Xw(20) - Xw(0), 60, { tone: 'result', fill: 0.25, width: 1.5 }),
		b1T: T((Xw(0) + Xw(20)) / 2, 180, 'up to 20 weeks: one doctor’s opinion', 16),
		b2: rect(Xw(20), 150, Xw(24) - Xw(20), 60, { tone: 'given', fill: 0.3, width: 1.5 }),
		b2T: T((Xw(20) + Xw(24)) / 2, 245, '20–24 weeks: two doctors,', 15, { tone: 'given' }),
		b2T2: T((Xw(20) + Xw(24)) / 2, 267, 'specified groups only', 15, {
			tone: 'given',
			bold: false
		}),
		b2L: lead((Xw(20) + Xw(24)) / 2, 212, (Xw(20) + Xw(24)) / 2, 232),
		b3: rect(Xw(24), 150, Xw(30) - Xw(24), 60, { tone: 'error', fill: 0.2, width: 1.5 }),
		b3T: T(740, 110, 'after 24 weeks: substantial', 15, { anchor: 'end', tone: 'error' }),
		b3T2: T(740, 130, 'foetal abnormality, by a medical board', 15, {
			anchor: 'end',
			tone: 'error',
			bold: false
		}),
		ex: T(400, 300, 'specified groups include survivors of rape and minors', 15, { bold: false }),
		life: T(400, 325, 'at any stage: when needed to save the woman’s life', 15, { bold: false }),
		hist: T(400, 362, 'Medical Termination of Pregnancy Act 1971, amended 2021', 16, {
			tone: 'accent'
		}),
		hist2: T(400, 390, '2021: “any woman or her partner”, not only married women', 15, {
			bold: false
		})
	};
	[0, 10, 20, 24].forEach(
		(w) => (out[`w${w}`] = T(Xw(w), 228, `${w}`, 14, { tone: 'muted', bold: false }))
	);
	out.wk = T(60, 130, 'weeks of pregnancy', 14, { anchor: 'start', tone: 'muted', bold: false });
	return out;
}

// ── Step 9: STIs ────────────────────────────────────────────────────────────
function stis(): Entities {
	return {
		tab: table(
			30,
			30,
			[
				['infection', 'caused by', 'cured by medicine?'],
				['gonorrhoea', 'bacterium', 'yes, if treated'],
				['syphilis', 'bacterium', 'yes, if treated'],
				['chlamydia', 'bacterium', 'yes, if treated'],
				['trichomoniasis', 'protozoan', 'yes, if treated'],
				['genital herpes', 'virus', 'controlled, not cured'],
				['genital warts (HPV)', 'virus', 'vaccine prevents'],
				['hepatitis B', 'virus', 'vaccine prevents'],
				['HIV', 'virus', 'controlled, not cured']
			],
			{ colW: [230, 170, 340], rowH: 38, size: 15 }
		),
		note: T(400, 390, 'many cause no symptoms at first: testing finds them', 16, {
			tone: 'accent'
		}),
		note2: T(400, 418, 'untreated, some can lead to infertility', 15, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 10: sex ratio ──────────────────────────────────────────────────────
function ratio(): Entities {
	return {
		h: T(400, 50, 'children aged 0–6 in India, Census 2011', 16, { tone: 'muted' }),
		bB: rect(200, 100, 500, 50, { tone: 'blue', fill: 0.35, width: 1.5 }),
		bG: rect(200, 180, 459, 50, { tone: 'error', fill: 0.35, width: 1.5 }),
		nB: T(190, 125, 'boys', 16, { anchor: 'end' }),
		nG: T(190, 205, 'girls', 16, { anchor: 'end' }),
		vB: T(450, 125, '1000', 18),
		vG: T(430, 205, '918', 18),
		nat: segment(675, 170, 675, 240, { tone: 'muted', width: 2, dashed: true }),
		natT: T(675, 258, 'natural: about 950', 15, { tone: 'muted' }),
		law: T(
			400,
			300,
			'PCPNDT Act, 1994: finding out or telling the sex of a foetus is illegal',
			15,
			{ tone: 'accent' }
		),
		why: T(
			400,
			340,
			'the sperm’s X or Y decides the sex; daughters and sons are equally welcome',
			15,
			{ bold: false }
		)
	};
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		p1: panel(
			30,
			40,
			360,
			[
				'natural, barrier, IUD, pills, surgery',
				'condoms also protect against STIs',
				'emergency pill: within 72 hours'
			],
			{
				title: 'Contraception',
				size: 15,
				lineH: 32
			}
		),
		p2: panel(
			410,
			40,
			360,
			[
				'IVF–ET, ZIFT, IUT, GIFT, ICSI, IUI',
				'infertility: about 1 in 6 people',
				'causes in men and women alike'
			],
			{
				title: 'Assisted reproduction',
				size: 15,
				lineH: 32
			}
		),
		p3: panel(30, 240, 360, ['MTP Act 1971, amended 2021', 'PCPNDT Act: no sex determination'], {
			title: 'The law in India',
			size: 15,
			lineH: 32
		}),
		p4: panel(
			410,
			240,
			360,
			['bacterial ones: curable if treated', 'HIV, herpes: controlled, not cured'],
			{
				title: 'STIs',
				size: 15,
				lineH: 32
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'reproductive-health',
	title: 'Contraception, IVF and reproductive health',
	summary:
		'In 1978 the world’s first IVF baby was born in England, and India’s only about two months later. See how IVF and other assisted methods work, how each kind of contraception acts, and what India’s laws and sexual-health facts every adult should know.',
	level: 'intermediate',
	minutes: 12,
	version: 1,
	requires: ['fertilisation-to-birth'],
	metrics: [{ key: 'topic', label: 'Topic' }],
	goals: [
		{ text: 'Define infertility and say who it affects', step: 2 },
		{ text: 'Describe the steps of IVF', step: 3 },
		{ text: 'Tell ZIFT, IUT, GIFT, ICSI and IUI apart', step: 4 },
		{ text: 'Explain where and how each kind of contraceptive acts', step: 6 },
		{ text: 'Name common STIs and how they are prevented', step: 9 },
		{ text: 'State what the MTP and PCPNDT Acts allow and forbid', step: 10 }
	],
	steps: [
		{
			short: '1978',
			chapter: 'problem',
			title: 'Two babies, two months apart',
			body: [
				'On 25 July 1978, Louise Brown was born in Oldham, England: the world’s first baby conceived by <b>in vitro fertilisation</b> (IVF), after years of work by Robert Edwards and Patrick Steptoe. On 3 October 1978, a girl named Durga was born in Kolkata, from the IVF work of Dr Subhas Mukhopadhyay’s team; his achievement was officially recognised only years after his death.',
				'Both began as an egg fertilised outside the body. How is that done, and how does the embryo get back?'
			],
			changes: ['+ a 1978 timeline with the two births', '+ the question'],
			metrics: { topic: 'IVF' },
			scene: { entities: y1978() }
		},
		{
			short: 'Infertility',
			chapter: 'explore',
			title: 'More common than most people think',
			body: [
				'<b>Infertility</b> means no pregnancy after 12 months or more of regular sex without contraception. The WHO estimates that about <b>1 in 6</b> people worldwide are affected at some point in their lives.',
				'The cause can lie with the man (for example few or slow sperm), the woman (for example blocked oviducts or no ovulation), both, or remain unexplained. Blaming one partner, often the woman, is both unfair and medically wrong.'
			],
			changes: ['− timeline', '+ six people, one highlighted', '+ the WHO estimate'],
			metrics: { topic: 'infertility' },
			scene: { entities: oneInSix() }
		},
		{
			short: 'How IVF works',
			chapter: 'explore',
			title: 'Fertilisation in a dish',
			body: [
				'In IVF, hormone injections first make several eggs mature at once. A doctor collects them with a fine needle, guided by ultrasound, and mixes them with sperm in a dish in the laboratory: <i>in vitro</i>, “in glass”.',
				'The fertilised eggs grow for about 3–5 days, to a ball of cells or a blastocyst. One embryo (sometimes two) is then placed in the uterus: <b>embryo transfer</b> (ET). If it implants, the pregnancy goes on like any other.'
			],
			changes: ['− people', '+ IVF in six steps'],
			metrics: { topic: 'IVF–ET' },
			scene: { entities: ivf() }
		},
		{
			short: 'Other methods',
			chapter: 'explore',
			title: 'A family of assisted methods',
			body: [
				'IVF is one of several <b>assisted reproductive technologies</b> (ART). In <b>ZIFT</b> a zygote or early embryo of up to 8 cells goes into the oviduct; in <b>IUT</b> an embryo of more than 8 cells goes into the uterus. In <b>GIFT</b> a collected egg (NCERT describes one from a donor) is placed in the oviduct of a woman who can carry a pregnancy, and fertilisation happens inside her.',
				'<b>ICSI</b> injects one sperm straight into an egg, useful when sperm are few or weak. In <b>IUI</b> (intra-uterine insemination, a kind of artificial insemination), semen from the partner or a donor is placed in the uterus.'
			],
			changes: ['− IVF steps', '+ a table of the assisted methods'],
			metrics: { topic: 'ART' },
			scene: { entities: art() }
		},
		{
			short: 'Where they act',
			chapter: 'explore',
			title: 'Contraception: break one link in the chain',
			body: [
				'Pregnancy needs a chain: an egg released, sperm reaching it, fertilisation, and implantation. <b>Contraception</b> breaks one link.',
				'Hormonal pills, injections and implants mainly stop ovulation. Condoms, diaphragms and cervical caps are <b>barriers</b> that stop sperm reaching the egg. An <b>IUD</b> (intra-uterine device) sits in the uterus. <b>Tubectomy</b> cuts and ties the oviducts; <b>vasectomy</b> cuts and ties each vas deferens, so semen carries no sperm.'
			],
			changes: ['− table', '+ the female system with where each method acts', '+ the male methods'],
			metrics: { topic: 'contraception' },
			scene: { entities: where() }
		},
		{
			short: 'How they work',
			chapter: 'explore',
			title: 'Six kinds, six mechanisms',
			body: [
				'<b>Natural methods</b> avoid sex around ovulation, or rely on withdrawal; breastfeeding fully can delay ovulation for up to about six months after birth (lactational amenorrhoea). A <b>copper IUD</b> releases copper ions that weaken sperm; hormone-releasing IUDs make the cervix and uterus unwelcoming. Pills also thicken cervical mucus; <b>Saheli</b>, a once-a-week non-steroidal pill, was developed at CDRI, Lucknow.',
				'<b>Emergency contraception</b>, taken within 72 hours of unprotected sex, is a back-up, not a regular method. Surgical methods are meant to be permanent.'
			],
			callout: {
				kind: 'tip',
				text: 'Only condoms also protect against sexually transmitted infections, which is why they are often advised alongside another method.'
			},
			changes: ['− diagram', '+ a table: each method and how it works'],
			metrics: { topic: 'contraception' },
			scene: { entities: how() }
		},
		{
			short: 'How well',
			chapter: 'prove',
			title: 'Counting failures',
			body: [
				'How do we know which methods work best? By following thousands of couples for a year and counting pregnancies. With no method, about 85 in 100 women become pregnant within a year.',
				'In typical everyday use, which includes forgetting and mistakes, withdrawal fails for about 20 in 100, the male condom 13, the pill 7, while a copper IUD, sterilisation or an implant fail for fewer than 1. Methods that need no daily action work best in practice.'
			],
			changes: ['− table', '+ bars: pregnancies per 100 women per year for six methods'],
			metrics: { topic: 'effectiveness' },
			scene: { entities: rates() }
		},
		{
			short: 'The MTP Act',
			chapter: 'explore',
			title: 'What the law in India allows',
			body: [
				'In India, ending a pregnancy (<b>medical termination of pregnancy</b>, MTP) has been legal under set conditions since the MTP Act of 1971. The 2021 amendment allows it up to <b>20 weeks</b> on the opinion of one registered doctor, and up to <b>24 weeks</b> for specified groups, such as survivors of rape and minors, on the opinion of two.',
				'After 24 weeks it is allowed for substantial foetal abnormalities, decided by a medical board, and at any stage when it is immediately needed to save the woman’s life. MTP should be done only by trained providers in approved facilities; unsafe procedures can be dangerous.'
			],
			changes: ['− bars', '+ a weeks-of-pregnancy bar with the limits of the 2021 Act'],
			metrics: { topic: 'MTP' },
			scene: { entities: mtp() }
		},
		{
			short: 'STIs',
			chapter: 'explore',
			title: 'Infections passed on during sex',
			body: [
				'<b>Sexually transmitted infections</b> (STIs) are passed on through sexual contact; some, such as HIV and hepatitis B, also through shared needles, transfusion of infected blood, or from mother to baby. Those caused by bacteria and protozoa can be cured with medicines, especially when found early. Viral ones such as HIV and genital herpes can be controlled but not cured.',
				'Many cause no symptoms at first, yet untreated some lead to pelvic inflammatory disease, infertility or a pregnancy lodged outside the uterus. Condoms, testing, not sharing needles, and vaccines against hepatitis B and HPV all protect.'
			],
			changes: ['− MTP bar', '+ a table of common STIs, their cause and treatment'],
			metrics: { topic: 'STIs' },
			scene: { entities: stis() }
		},
		{
			short: 'Sex determination',
			chapter: 'insight',
			title: 'Why prenatal sex tests are illegal in India',
			body: [
				'Tests such as amniocentesis and ultrasound can reveal a foetus’s sex, and were misused to end pregnancies of girls. The <b>PCPNDT Act</b> of 1994 makes it illegal to determine or reveal the sex of a foetus.',
				'The 2011 Census counted only <b>918 girls for every 1000 boys</b> aged 0–6, well below the roughly 950 expected naturally. Remember too that the sex is decided by the sperm’s X or Y chromosome, not by the mother.'
			],
			callout: {
				kind: 'warn',
				text: 'No diet, timing or ritual can choose a baby’s sex; claims that they can are false.'
			},
			changes: ['− table', '+ bars: girls and boys aged 0–6 in India', '+ the law'],
			metrics: { topic: 'PCPNDT' },
			scene: { entities: ratio() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Infertility</b>: no pregnancy after a year of trying; about 1 in 6 people; causes in either partner.</li><li><b>IVF–ET</b>: eggs fertilised in a dish, embryo placed in the uterus. Also <b>ZIFT</b>, <b>IUT</b>, <b>GIFT</b>, <b>ICSI</b>, <b>IUI</b>.</li><li><b>Contraception</b>: natural, barrier, <b>IUD</b>, hormonal, emergency, surgical (<b>vasectomy</b>, <b>tubectomy</b>); only condoms also protect against STIs.</li><li><b>MTP Act</b> 1971, amended 2021: up to 20 weeks, 24 for specified groups.</li><li><b>STIs</b>: bacterial and protozoan ones curable; HIV and herpes controlled, not cured; condoms, tests and vaccines protect.</li><li><b>PCPNDT Act</b>: prenatal sex determination is illegal.</li></ul>',
				'Reproductive health is health: questions about it belong with a doctor, asked plainly and answered without shame.'
			],
			callout: {
				kind: 'next',
				text: 'Next module: immunity and disease.'
			},
			changes: ['− bars', '+ four summary cards'],
			metrics: { topic: 'all' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A couple’s tests show that the man has very few sperm. Which method injects a single sperm directly into an egg?',
			choices: [
				{ text: 'GIFT' },
				{ text: 'IUT' },
				{ text: 'ICSI', correct: true },
				{ text: 'ZIFT' }
			],
			explain:
				'ICSI (intra-cytoplasmic sperm injection) places one sperm inside the egg, so only a few healthy sperm are needed.'
		},
		{
			kind: 'choice',
			question: 'Which contraceptive also lowers the risk of sexually transmitted infections?',
			choices: [
				{ text: 'Condom', correct: true },
				{ text: 'Copper IUD' },
				{ text: 'Oral pill' },
				{ text: 'Vasectomy' }
			],
			explain:
				'Only a barrier that covers the penis or lines the vagina keeps body fluids apart; the others prevent pregnancy only.'
		},
		{
			kind: 'choice',
			question: 'After a vasectomy, what changes in a man’s semen?',
			choices: [
				{ text: 'No semen is made any more' },
				{ text: 'Testosterone stops being made' },
				{ text: 'It no longer contains sperm', correct: true }
			],
			explain:
				'Cutting each vas deferens blocks the sperm’s route; the glands still make seminal fluid and the testes still make testosterone.'
		},
		{
			kind: 'choice',
			question: 'In ZIFT, what is transferred and where?',
			choices: [
				{ text: 'A zygote or early embryo (up to 8 cells) into the oviduct', correct: true },
				{ text: 'An embryo of more than 8 cells into the uterus' },
				{ text: 'Semen into the uterus' }
			],
			explain:
				'ZIFT is zygote intra-fallopian transfer; an embryo of more than 8 cells into the uterus is IUT, and semen into the uterus is IUI.'
		}
	]
};

export default lesson;
