import type { Entity, Tone } from '@dfs/engine';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 04, `human-reproduction-basics`.
 * The kit has no reproductive anatomy, so the female and male systems (front
 * view, clinical outline), the egg, sperm, placenta and timeline are built
 * here from polygons, circles, rects and segments. The female system is drawn
 * facing you, so the body's right is on the viewer's left (symmetric anyway).
 * Facts: NCERT Class 12 ch. 2 (Human Reproduction; rationalised ch. 2/3):
 * ovum released about once a month (ovulation), fertilisation in the
 * ampullary region of the oviduct, implantation in the endometrium about a
 * week after fertilisation (blastocyst), placenta passes O₂ and nutrients
 * and removes CO₂ and wastes, maternal and foetal blood separated; heart
 * formed about one month after fertilisation; foetal movements felt in the
 * fifth month; scrotum keeps the testes 2–2.5 °C below body temperature.
 * Ovum about 0.1 mm (100–120 µm); sperm about 50–60 µm long (Campbell,
 * Guyton). Gestational age is counted from the first day of the last period:
 * about 40 weeks, about 38 weeks from fertilisation; the embryo is called a
 * foetus from about 8 weeks after fertilisation (10 weeks gestational age).
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { width: 1.2, tone: 'muted' });

function oval(cx: number, cy: number, rx: number, ry: number, n = 32): number[] {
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

/** A sperm cell pointing right, head centred at (x, y); k = 1 is about 100 long. */
function sperm(p: string, x: number, y: number, k = 1, tone: Tone = 'blue'): Entities {
	const tail: number[] = [];
	for (let i = 0; i <= 15; i++) tail.push(x - 6 * k - i * 6 * k, y + Math.sin(i * 0.8) * 4 * k);
	return {
		[`${p}h`]: polygon(oval(x, y, 6 * k, 4 * k, 16), { tone, fill: 0.6, width: 1.8 }),
		[`${p}tl`]: polygon(tail, { open: true, tone, width: 1.8 })
	};
}

// ── The female reproductive system, front view ──────────────────────────────
type FPart = 'uterus' | 'lining' | 'cervix' | 'vagina' | 'tubes' | 'ovaries';
const F_ALL: FPart[] = ['ovaries', 'tubes', 'uterus', 'lining', 'cervix', 'vagina'];

function female(show: FPart[], labels: FPart[], cx = 400, cy = 200): Entities {
	const on = (p: FPart) => show.includes(p);
	const lab = (p: FPart) => labels.includes(p) && on(p);
	const out: Entities = {};
	if (on('uterus'))
		out.uterus = polygon(
			[
				cx - 62,
				cy - 60,
				cx - 50,
				cy - 82,
				cx - 25,
				cy - 92,
				cx,
				cy - 94,
				cx + 25,
				cy - 92,
				cx + 50,
				cy - 82,
				cx + 62,
				cy - 60,
				cx + 48,
				cy - 5,
				cx + 22,
				cy + 35,
				cx - 22,
				cy + 35,
				cx - 48,
				cy - 5
			],
			{ tone: 'accent', fill: 0.18, width: 2.5 }
		);
	if (on('lining'))
		out.lining = polygon([cx - 40, cy - 70, cx + 40, cy - 70, cx + 7, cy + 22, cx - 7, cy + 22], {
			tone: 'error',
			fill: 0.25,
			width: 1.5
		});
	if (on('cervix'))
		out.cervix = polygon([cx - 22, cy + 35, cx + 22, cy + 35, cx + 19, cy + 65, cx - 19, cy + 65], {
			tone: 'accent',
			fill: 0.35,
			width: 2
		});
	if (on('vagina'))
		out.vagina = polygon(
			[cx - 19, cy + 65, cx + 19, cy + 65, cx + 24, cy + 150, cx - 24, cy + 150],
			{
				tone: 'teal',
				fill: 0.2,
				width: 2
			}
		);
	if (on('tubes'))
		for (const [s, n] of [
			[-1, 'L'],
			[1, 'R']
		] as const) {
			out[`tube${n}`] = polygon(
				[cx + s * 58, cy - 72, cx + s * 110, cy - 84, cx + s * 160, cy - 74, cx + s * 188, cy - 46],
				{ open: true, tone: 'accent', width: 7 }
			);
			[-12, 0, 12].forEach((d, i) => {
				out[`fim${n}${i}`] = segment(cx + s * 188, cy - 46, cx + s * (190 + d), cy - 24, {
					tone: 'accent',
					width: 3
				});
			});
		}
	if (on('ovaries'))
		for (const [s, n] of [
			[-1, 'L'],
			[1, 'R']
		] as const) {
			out[`ov${n}`] = polygon(oval(cx + s * 160, cy + 5, 30, 19), {
				tone: 'error',
				fill: 0.15,
				width: 2
			});
			out[`ov${n}a`] = circle(cx + s * 152, cy + 2, 5, { tone: 'error', filled: true });
			out[`ov${n}b`] = circle(cx + s * 170, cy + 10, 4, { tone: 'error', filled: true });
		}
	if (lab('ovaries')) {
		out.ovL = T(cx - 160, cy + 50, 'ovary', 16, { tone: 'error' });
		out.ovL2 = T(cx - 160, cy + 72, 'makes eggs', 15, { bold: false });
	}
	if (lab('tubes')) {
		out.tuL = T(cx - 150, cy - 125, 'oviduct (fallopian tube)', 16, { tone: 'accent' });
		out.tuK = lead(cx - 140, cy - 112, cx - 130, cy - 84);
	}
	if (lab('uterus')) {
		out.utL = T(cx + 120, cy - 125, 'uterus (womb)', 16, { tone: 'accent' });
		out.utK = lead(cx + 80, cy - 115, cx + 40, cy - 88);
	}
	if (lab('lining')) {
		out.liL = T(cx - 70, cy + 100, 'lining of the uterus', 15, { tone: 'error', anchor: 'end' });
		out.liK = lead(cx - 68, cy + 92, cx - 12, cy - 10);
	}
	if (lab('cervix')) {
		out.ceL = T(cx + 60, cy + 50, 'cervix (neck of the uterus)', 15, { anchor: 'start' });
		out.ceK = lead(cx + 58, cy + 50, cx + 21, cy + 50);
	}
	if (lab('vagina')) {
		out.vaL = T(cx + 60, cy + 120, 'vagina (birth canal)', 15, { anchor: 'start', tone: 'teal' });
		out.vaK = lead(cx + 58, cy + 120, cx + 23, cy + 120);
	}
	return out;
}

// ── The male reproductive system, front view (simplified) ───────────────────
function male(labels: boolean, cx = 400, cy = 215): Entities {
	const out: Entities = {
		bladder: polygon(oval(cx, cy - 95, 55, 40), { tone: 'given', fill: 0.15, width: 2 }),
		prostate: polygon(oval(cx, cy - 35, 28, 17), { tone: 'accent', fill: 0.3, width: 2 }),
		urethra: segment(cx, cy - 55, cx, cy + 140, { tone: 'given', width: 3 }),
		penis: polygon(
			[
				cx - 17,
				cy + 20,
				cx + 17,
				cy + 20,
				cx + 17,
				cy + 135,
				cx + 10,
				cy + 148,
				cx - 10,
				cy + 148,
				cx - 17,
				cy + 135
			],
			{ tone: 'teal', fill: 0.15, width: 2 }
		)
	};
	for (const [s, n] of [
		[-1, 'L'],
		[1, 'R']
	] as const) {
		out[`scr${n}`] = polygon(oval(cx + s * 58, cy + 100, 33, 42), {
			tone: 'teal',
			fill: 0.1,
			width: 2
		});
		out[`tes${n}`] = polygon(oval(cx + s * 58, cy + 102, 20, 28), {
			tone: 'unknown',
			fill: 0.3,
			width: 2
		});
		out[`sv${n}`] = polygon(oval(cx + s * 50, cy - 45, 12, 18), {
			tone: 'accent',
			fill: 0.3,
			width: 1.8
		});
		out[`vas${n}`] = polygon(
			[
				cx + s * 64,
				cy + 74,
				cx + s * 100,
				cy + 30,
				cx + s * 110,
				cy - 70,
				cx + s * 92,
				cy - 140,
				cx + s * 68,
				cy - 140,
				cx + s * 52,
				cy - 70,
				cx + s * 12,
				cy - 38
			],
			{ open: true, tone: 'blue', width: 3 }
		);
	}
	if (labels) {
		out.l1 = T(cx - 150, cy - 150, 'bladder', 15, { anchor: 'end', tone: 'given' });
		out.k1 = lead(cx - 148, cy - 150, cx - 40, cy - 115);
		out.l2 = T(cx - 150, cy - 85, 'seminal vesicle', 15, { anchor: 'end' });
		out.k2 = lead(cx - 148, cy - 85, cx - 56, cy - 56);
		out.l3 = T(cx - 150, cy - 20, 'prostate gland', 15, { anchor: 'end', tone: 'accent' });
		out.k3 = lead(cx - 148, cy - 20, cx - 26, cy - 32);
		out.l4 = T(cx - 150, cy + 45, 'sperm duct', 15, { anchor: 'end', tone: 'blue' });
		out.k4 = lead(cx - 148, cy + 45, cx - 104, cy + 30);
		out.l5 = T(cx - 150, cy + 110, 'testis (in the scrotum)', 15, {
			anchor: 'end',
			tone: 'unknown'
		});
		out.k5 = lead(cx - 148, cy + 110, cx - 78, cy + 105);
		out.l6 = T(cx + 150, cy + 20, 'urethra', 15, { anchor: 'start', tone: 'given' });
		out.k6 = lead(cx + 148, cy + 20, cx + 2, cy);
		out.l7 = T(cx + 150, cy + 150, 'penis', 15, { anchor: 'start', tone: 'teal' });
		out.k7 = lead(cx + 148, cy + 150, cx + 16, cy + 120);
		out.cap = T(cx + 230, cy - 120, 'simplified front view', 15, { tone: 'muted', bold: false });
	}
	return out;
}

// ── Step 1: one cell to a baby ──────────────────────────────────────────────
function oneToBaby(): Entities {
	return {
		egg: circle(150, 220, 22, { tone: 'error', filled: true }),
		eggN: circle(145, 215, 6, { tone: 'unknown', filled: true }),
		eggL: T(150, 290, 'one cell', 17),
		eggS: T(150, 315, 'about 0.1 mm across', 15, { bold: false }),
		a: arrow(230, 220, 470, 220, 'muted', 4),
		aL: T(350, 190, 'about 9 months', 17),
		q: T(350, 260, '?', 44, { tone: 'unknown' }),
		head: circle(560, 175, 38, { tone: 'given', filled: true }),
		wrap: polygon(oval(625, 245, 95, 50), { tone: 'teal', fill: 0.25, width: 2.5 }),
		babyL: T(600, 330, 'a newborn baby', 17),
		babyS: T(600, 355, 'about 3 kg and 50 cm long', 15, { bold: false }),
		note: T(400, 410, 'In this lesson: the first cell, and the first nine months', 15, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 2: the two gametes, to scale ───────────────────────────────────────
function gametes(): Entities {
	return {
		egg: circle(250, 220, 100, { tone: 'error', filled: true }),
		eggN: circle(225, 200, 22, { tone: 'unknown', filled: true }),
		eggL: T(250, 350, 'egg (ovum)', 17, { tone: 'error' }),
		eggS: T(250, 375, 'about 0.1 mm across', 15, { bold: false }),
		...sperm('s', 640, 220, 1),
		spL: T(590, 280, 'sperm', 17, { tone: 'blue' }),
		spS: T(590, 305, 'about 0.05 mm long, head and tail', 15, { bold: false }),
		scale: T(400, 60, 'drawn to the same scale', 16, { tone: 'muted' }),
		note: T(400, 415, 'Both cells carry 23 chromosomes: half a set each', 16, { tone: 'unknown' })
	};
}

// ── Steps 5 and 6: the journey in the female system ─────────────────────────
function journey(stage: 'meet' | 'implant'): Entities {
	const out: Entities = female(F_ALL, ['ovaries', 'tubes', 'uterus', 'lining'], 400, 210);
	// The right-hand tube runs from the uterus corner (458, 138) out to the fimbriae (588, 164).
	if (stage === 'meet') {
		out.egg = circle(552, 133, 9, { tone: 'accent', filled: true });
		Object.assign(
			out,
			sperm('s1', 400, 300, 0.45),
			sperm('s2', 412, 250, 0.45),
			sperm('s3', 470, 140, 0.45)
		);
		out.sp = circle(540, 133, 3, { tone: 'blue', filled: true });
		out.n1 = T(660, 290, 'sperm swim up;', 15, { tone: 'blue' });
		out.n2 = T(660, 312, 'one fertilises the egg', 15, { bold: false });
	} else {
		out.egg = circle(418, 165, 11, { tone: 'accent', filled: true });
		out.n1 = T(660, 290, 'a ball of cells sinks into', 15, { tone: 'accent' });
		out.n2 = T(660, 312, 'the lining: implantation', 15, { bold: false });
	}
	return out;
}

// ── Step 7: the placenta ────────────────────────────────────────────────────
function placenta(): Entities {
	const out: Entities = {
		wall: rect(60, 60, 680, 130, { tone: 'error', fill: 0.18, width: 2 }),
		wallL: T(400, 85, 'mother’s blood, in pools in the uterus wall', 16, { tone: 'error' }),
		plate: rect(60, 190, 680, 30, { tone: 'accent', fill: 0.25, width: 2 }),
		plateL: T(400, 205, 'placenta', 15, { tone: 'accent' }),
		cord: polygon([380, 220, 420, 220, 420, 330, 380, 330], { tone: 'teal', fill: 0.2, width: 2 }),
		cordL: T(440, 290, 'umbilical cord', 15, { anchor: 'start', tone: 'teal' }),
		baby: T(400, 365, 'to and from the baby', 17),
		inA: arrow(200, 115, 200, 240, 'error', 3.5),
		inL: T(200, 265, 'oxygen and food in', 15, { tone: 'error' }),
		outA: arrow(600, 240, 600, 115, 'blue', 3.5),
		outL: T(600, 265, 'carbon dioxide and wastes out', 15, { tone: 'blue' }),
		note: T(400, 410, 'Thin layers of cells keep the two bloods apart', 17, { tone: 'ink' })
	};
	// Finger-like villi of the baby's side reaching up into the mother's blood.
	[120, 270, 470, 680].forEach((x, i) => {
		out[`v${i}`] = polygon([x - 14, 190, x - 10, 120, x, 108, x + 10, 120, x + 14, 190], {
			tone: 'accent',
			fill: 0.3,
			width: 1.8
		});
	});
	return out;
}

// ── Steps 8 and 9: the timeline ─────────────────────────────────────────────
function timeline(upTo: number, birth = false): Entities {
	const x0 = 70;
	const W = 660;
	const X = (w: number) => x0 + (w / 40) * W;
	const out: Entities = {
		bar: rect(x0, 200, W, 22, { tone: 'muted', fill: 0.12, width: 1.5 }),
		fill: rect(x0, 200, Math.max(1, X(upTo) - x0), 22, { tone: 'accent', fill: 0.45, width: 0 }),
		h: T(400, 50, 'weeks of pregnancy, counted from the first day of the last period', 15, {
			tone: 'muted',
			bold: false
		})
	};
	// [week, label, label row y]: rows above the bar at 125 and 160, below it at 290 and 315.
	const marks: [number, string, number][] = [
		[0, 'last period', 290],
		[2, 'fertilisation', 160],
		[6, 'heart beating', 315],
		[10, 'now called a foetus', 125],
		[20, 'movements felt', 290],
		[40, 'birth', 160]
	];
	marks.forEach(([w, l, ly], i) => {
		const up = ly < 200;
		out[`m${i}`] = segment(X(w), 190, X(w), 232, { width: 2, tone: w <= upTo ? 'ink' : 'muted' });
		out[`n${i}`] = T(X(w), 250, String(w), 15, { tone: 'muted' });
		if (w <= upTo) {
			out[`l${i}`] = T(X(w), ly, l, 15, {
				tone: w === 40 && birth ? 'accent' : 'ink',
				anchor: w === 40 ? 'end' : w === 0 ? 'start' : 'middle',
				bold: false
			});
			out[`k${i}`] = segment(X(w), up ? ly + 10 : 262, X(w), up ? 190 : ly - 12, {
				width: 1,
				tone: 'muted'
			});
		}
	});
	out.span = segment(X(2), 340, X(40), 340, { arrow: 'both', width: 2, tone: 'unknown' });
	out.spanL = T(X(21), 365, 'about 38 weeks from fertilisation', 16, { tone: 'unknown' });
	return out;
}

const lesson: LessonInput = {
	id: 'human-reproduction-basics',
	title: 'How a human life begins',
	summary:
		'A single cell, smaller than the dot of a full stop, becomes a baby in about nine months. Meet the egg and the sperm, the organs that make and carry them, and the placenta that feeds the growing baby.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['how-animals-reproduce'],
	metrics: [
		{ key: 'stage', label: 'Stage' },
		{ key: 'where', label: 'Where' }
	],
	goals: [
		{ text: 'Name the egg and sperm and where each is made', step: 4 },
		{ text: 'Name the parts of the female and male reproductive systems', step: 4 },
		{ text: 'Describe fertilisation in the oviduct and implantation in the uterus', step: 6 },
		{ text: 'Explain what the placenta does and why the two bloods do not mix', step: 7 },
		{ text: 'Read how pregnancy is counted in weeks', step: 8 }
	],
	steps: [
		{
			short: 'One cell',
			chapter: 'problem',
			title: 'From one cell to a baby',
			body: [
				'Every person began as a single cell, about 0.1 mm across: just visible to the naked eye, like a speck of dust. About nine months later that cell has become a baby of about 3 kg.',
				'<b>Where does that first cell come from, and how does it grow into a baby inside another person?</b>'
			],
			changes: ['+ one cell', '+ a newborn', '+ the question in between'],
			metrics: { stage: '?', where: '?' },
			scene: { entities: oneToBaby() }
		},
		{
			short: 'Egg and sperm',
			chapter: 'explore',
			title: 'Two very different cells',
			body: [
				'Humans reproduce sexually, with two gametes. The <b>egg</b>, or <b>ovum</b>, is one of the largest cells in the body. It carries a store of food and does not move by itself. The <b>sperm</b> is tiny, with a head holding its nucleus and a tail that lashes to swim.',
				'Each carries half a set of instructions: <b>23 chromosomes</b> instead of the usual 46. Together they make one full set.'
			],
			changes: ['− newborn', '+ egg and sperm, drawn to the same scale'],
			metrics: { stage: 'gametes', where: '?' },
			scene: { entities: gametes() }
		},
		{
			short: 'Female system',
			chapter: 'explore',
			title: 'Where eggs are made, and where a baby grows',
			body: [
				'Two <b>ovaries</b>, each about 2–4 cm long, hold the eggs. From puberty, usually one egg is released about once a month. It is swept into an <b>oviduct</b> (also called a fallopian tube), which leads to the <b>uterus</b>, or womb.',
				'The uterus is a hollow, muscular organ shaped like an upside-down pear, with a soft, blood-rich <b>lining</b>. Its narrow neck, the <b>cervix</b>, opens into the <b>vagina</b>, the passage to the outside of the body.'
			],
			changes: ['− egg and sperm', '+ female reproductive system, front view', '+ labels'],
			metrics: { stage: 'gametes', where: 'ovary' },
			scene: { entities: female(F_ALL, F_ALL) }
		},
		{
			short: 'Male system',
			chapter: 'explore',
			title: 'Where sperm are made',
			body: [
				'Two <b>testes</b> make millions of sperm every day from puberty onwards. They hang outside the body in a pouch of skin, the <b>scrotum</b>, which keeps them about 2 °C cooler than inside the body. Sperm develop best at that slightly lower temperature.',
				'Each <b>sperm duct</b> carries sperm up and round the bladder. Glands such as the <b>seminal vesicles</b> and the <b>prostate</b> add fluid, making <b>semen</b>. Semen leaves through the <b>urethra</b>, the tube running through the <b>penis</b>. Urine uses the same tube, but never at the same moment.'
			],
			changes: ['− female system', '+ male reproductive system, front view', '+ labels'],
			metrics: { stage: 'gametes', where: 'testes' },
			scene: { entities: male(true) }
		},
		{
			short: 'Fertilisation',
			chapter: 'explore',
			title: 'The meeting place: the oviduct',
			body: [
				'During sex, semen is released into the vagina. The sperm swim through the cervix and the uterus and up the oviducts. Of millions released, only a few hundred get near the egg.',
				'If an egg is in the oviduct, one sperm gets in and the two nuclei join. This is <b>fertilisation</b>, and it usually happens in the outer part of the oviduct, not in the uterus. The new cell is the <b>zygote</b>.'
			],
			changes: [
				'− male system',
				'+ female system again',
				'+ an egg released',
				'~ sperm swim up; one fertilises the egg'
			],
			metrics: { stage: 'zygote', where: 'oviduct' },
			scene: { entities: journey('meet') }
		},
		{
			short: 'Implantation',
			chapter: 'explore',
			title: 'A ball of cells settles in',
			body: [
				'The zygote divides into 2 cells, then 4, then 8, while the tube gently moves it towards the uterus. After about a week it is a hollow ball of a hundred or more cells.',
				'The ball sinks into the thick lining of the uterus. This is <b>implantation</b>, and from here it is called an <b>embryo</b>. Hormones now keep the lining in place, so the monthly period stops.'
			],
			changes: ['~ the zygote divides as it moves down the tube', '~ it settles into the lining'],
			metrics: { stage: 'embryo', where: 'uterus' },
			scene: { entities: journey('implant') }
		},
		{
			short: 'Placenta',
			chapter: 'insight',
			title: 'The placenta: a swap shop, not a pipe',
			body: [
				'The embryo cannot eat or breathe, so it grows an organ together with the uterus wall: the <b>placenta</b>. The baby’s blood vessels run through finger-like branches that sit in pools of the mother’s blood, joined to the baby by the <b>umbilical cord</b>.',
				'Oxygen and food pass from the mother’s blood into the baby’s; carbon dioxide and wastes pass back. They cross thin layers of cells, mostly by diffusion. <b>The two bloods normally do not mix.</b>'
			],
			callout: {
				kind: 'warn',
				text: 'The mother’s blood does not flow into the baby. That is why a baby can usually have a different blood group from its mother without harm.'
			},
			changes: [
				'− female system',
				'+ the placenta, close up',
				'+ arrows: oxygen and food in, wastes out'
			],
			metrics: { stage: 'embryo', where: 'uterus' },
			scene: { entities: placenta() }
		},
		{
			short: 'The weeks',
			chapter: 'explore',
			title: 'Counting the weeks',
			body: [
				'Doctors count pregnancy from the first day of the last period, because that date is known and the day of fertilisation usually is not. Fertilisation comes about two weeks later. So a full pregnancy is <b>about 40 weeks</b> on the doctor’s calendar, but <b>about 38 weeks</b> from fertilisation.',
				'The heart is beating by about week 6. By week 10 the main organs are in place (they keep growing and maturing) and the embryo is called a <b>foetus</b> (fetus). Around week 20 the mother usually feels it move.'
			],
			changes: ['− placenta', '+ timeline of 40 weeks, filling up'],
			metrics: { stage: 'foetus', where: 'uterus' },
			scene: { entities: timeline(20) }
		},
		{
			short: 'Birth',
			chapter: 'explore',
			title: 'Birth and the first breath',
			body: [
				'At around 40 weeks the muscle of the uterus starts strong, rhythmic squeezes. These push the baby out through the widening cervix and the vagina.',
				'Within moments the baby takes its first breath of air. The cord is clamped and cut; the stump becomes the navel. The placenta follows the baby out a little later.'
			],
			callout: {
				kind: 'warn',
				text: 'A baby does not breathe air in the womb. Its lungs are filled with fluid, and all its oxygen comes through the placenta and cord.'
			},
			changes: ['~ timeline fills to 40 weeks', '+ birth'],
			metrics: { stage: 'baby', where: 'born' },
			scene: { entities: timeline(40, true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>egg (ovum)</b> is made in an <b>ovary</b>; <b>sperm</b> are made in the <b>testes</b>. Each gamete carries 23 chromosomes.</li><li><b>Fertilisation</b> usually happens in the <b>oviduct</b> (fallopian tube) and makes a <b>zygote</b>.</li><li>The dividing ball of cells <b>implants</b> in the lining of the <b>uterus</b> about a week later: now an <b>embryo</b>, from about week 10 a <b>foetus</b>.</li><li>The <b>placenta</b> passes oxygen and food in and wastes out; the two bloods do not mix.</li><li>Pregnancy is about 40 weeks from the last period, about 38 weeks from fertilisation.</li></ul>',
				'So what: “week 12” on a scan report counts from the last period, so the baby itself is about 10 weeks old.'
			],
			callout: { kind: 'next', text: 'Next: puberty, when the body becomes able to reproduce.' },
			changes: ['− timeline', '+ the full labelled female system'],
			metrics: { stage: 'baby', where: 'born' },
			scene: { entities: female(F_ALL, F_ALL) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Where in the body does fertilisation usually take place?',
			choices: [
				{ text: 'In the uterus' },
				{ text: 'In the oviduct (fallopian tube)', correct: true },
				{ text: 'In the ovary' },
				{ text: 'In the vagina' }
			],
			explain:
				'Sperm swim up to meet the egg in the outer part of the oviduct; the embryo then moves down to the uterus.'
		},
		{
			kind: 'number',
			question:
				'A scan report says a pregnancy is 10 weeks along. About how many weeks ago was the egg fertilised?',
			answer: 8,
			tolerance: 0.5,
			unit: 'weeks',
			explain:
				'Pregnancy weeks count from the last period, about two weeks before fertilisation, so 10 − 2 = 8 weeks.'
		},
		{
			kind: 'choice',
			question: 'Which statement about the placenta is true?',
			choices: [
				{ text: 'The mother’s blood flows through the cord into the baby' },
				{ text: 'The placenta is made by the mother alone' },
				{
					text: 'Oxygen and food cross thin layers of cells while the two bloods stay apart',
					correct: true
				}
			],
			explain:
				'The baby’s vessels sit in the mother’s blood but are separated from it; substances diffuse across.'
		},
		{
			kind: 'choice',
			question: 'Why do the testes hang outside the body in the scrotum?',
			choices: [
				{ text: 'Sperm develop best a little below normal body temperature', correct: true },
				{ text: 'There is no room for them inside the abdomen' },
				{ text: 'So that sperm can be stored there for many years' }
			],
			explain:
				'The scrotum keeps the testes about 2 °C cooler than the inside of the body, which sperm production needs.'
		}
	]
};

export default lesson;
