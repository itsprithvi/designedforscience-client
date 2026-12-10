import type { Entity } from '@dfs/engine';
import {
	arc,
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
 * Course map: curriculum/zoology/README.md, module 07, `ear-in-detail`.
 * Facts: NCERT Class 11 ch. 21 (malleus on the tympanic membrane, stapes on
 * the oval window; Reissner's and basilar membranes divide the cochlea into
 * scala vestibuli and scala tympani (perilymph) and scala media
 * (endolymph); scala vestibuli ends at the oval window, scala tympani at the
 * round window; organ of Corti on the basilar membrane with rows of hair
 * cells, stereocilia and the tectorial membrane; the basilar membrane bends
 * the hair cells against the tectorial membrane and impulses pass along the
 * auditory nerve; vestibular apparatus: three semicircular canals at right
 * angles, each with an ampulla and crista ampullaris; saccule and utricle
 * with a macula). Place coding and the basilar membrane's narrow, stiff
 * base and wide, floppy apex: Campbell Biology and Guyton & Hall. Peak
 * positions use Greenwood's (1990) human frequency–place function. Human
 * range about 20 Hz to 20 kHz in young people; about 15,000 hair cells per
 * cochlea; mammalian hair cells do not regenerate, while birds' can. Noise
 * levels are rounded, typical values (WHO safe-listening guidance).
 *
 * The age bars, the ear path, the unrolled cochlea, the organ of Corti, the
 * travelling-wave envelope and the vestibular loops are built from generic
 * shapes here (no ear entity in the bio kit).
 */

type Entities = Record<string, Entity>;

// ── Step 1: hearing range by age ───────────────────────────────────────────
const lx = (f: number) => 100 + (620 * Math.log10(f / 20)) / 3; // 20 Hz → 100, 20 kHz → 720
function range(): Entities {
	const out: Entities = {
		young: rect(lx(20), 140, lx(20000) - lx(20), 46, { tone: 'blue', fill: 0.4, width: 2 }),
		yT: text(100, 120, 'a typical young adult', { size: 16, anchor: 'start' }),
		old: rect(lx(20), 260, lx(6000) - lx(20), 46, { tone: 'blue', fill: 0.4, width: 2 }),
		lost: rect(lx(6000), 260, lx(20000) - lx(6000), 46, {
			tone: 'muted',
			fill: 0.08,
			width: 1.5,
			dashed: true
		}),
		oT: text(100, 240, 'many people in their seventies (varies a lot)', {
			size: 16,
			anchor: 'start'
		}),
		q: text((lx(6000) + lx(20000)) / 2, 285, '?', { size: 32, tone: 'unknown' }),
		ax: segment(lx(20), 340, lx(20000), 340, { width: 2, tone: 'ink' }),
		lo: text(160, 400, 'low notes: a drum, a man’s voice', { size: 15, bold: false }),
		hi: text(620, 400, 'high notes: birdsong, “s” sounds', { size: 15, bold: false })
	};
	(
		[
			[20, '20 Hz'],
			[200, '200'],
			[2000, '2 000'],
			[20000, '20 000 Hz']
		] as [number, string][]
	).forEach(([f, l], i) => {
		out[`tk${i}`] = segment(lx(f), 340, lx(f), 348, { width: 2, tone: 'ink' });
		out[`tl${i}`] = text(lx(f), 366, l, { size: 14 });
	});
	return out;
}

// ── Step 2: the path in ────────────────────────────────────────────────────
function path(): Entities {
	const spiral: number[] = [];
	for (let i = 0; i <= 80; i++) {
		const a = (i / 80) * Math.PI * 5;
		const r = 70 - (i / 80) * 55;
		spiral.push(600 + r * Math.cos(a + Math.PI), 230 + r * Math.sin(a + Math.PI));
	}
	return {
		canal: polygon([40, 205, 240, 205, 240, 255, 40, 255], { tone: 'muted', fill: 0.08, width: 2 }),
		cT: text(140, 185, 'ear canal', { size: 15 }),
		drum: segment(245, 175, 245, 285, { width: 5, tone: 'accent' }),
		dT: text(245, 310, 'eardrum', { size: 15, tone: 'accent' }),
		mal: polygon([250, 215, 300, 200, 305, 215, 255, 232], {
			tone: 'given',
			fill: 0.5,
			width: 1.5
		}),
		inc: polygon([305, 205, 350, 210, 352, 228, 308, 222], {
			tone: 'given',
			fill: 0.5,
			width: 1.5
		}),
		sta: polygon([352, 214, 400, 205, 400, 245, 352, 226], {
			tone: 'given',
			fill: 0.5,
			width: 1.5
		}),
		bT1: text(270, 150, 'malleus', { size: 14, tone: 'given' }),
		bT2: text(330, 125, 'incus', { size: 14, tone: 'given' }),
		bT3: text(395, 150, 'stapes', { size: 14, tone: 'given' }),
		b1: segment(272, 160, 276, 204, { width: 1.2, tone: 'given' }),
		b2: segment(330, 135, 328, 206, { width: 1.2, tone: 'given' }),
		b3: segment(392, 160, 378, 210, { width: 1.2, tone: 'given' }),
		ow: segment(405, 200, 405, 250, { width: 4, tone: 'blue' }),
		owT: text(420, 290, 'oval window', { size: 15, tone: 'blue' }),
		coch: polygon(spiral, { tone: 'blue', open: true, width: 6, fill: 0 }),
		coT: text(600, 330, 'cochlea (coiled, fluid-filled)', { size: 15, tone: 'blue' }),
		link: segment(408, 225, 528, 228, { width: 3, tone: 'blue', dashed: true }),
		mid: text(325, 390, 'middle ear (air)', { size: 15, tone: 'muted' }),
		inn: text(600, 390, 'inner ear (fluid)', { size: 15, tone: 'muted' })
	};
}

// ── Step 3: the cochlea unrolled ───────────────────────────────────────────
function unrolled(labels = true): Entities {
	const out: Entities = {
		top: rect(120, 140, 600, 70, { tone: 'blue', fill: 0.12, width: 2 }),
		media: rect(120, 210, 560, 50, { tone: 'teal', fill: 0.25, width: 2 }),
		bot: rect(120, 260, 600, 70, { tone: 'blue', fill: 0.12, width: 2 }),
		gap: rect(680, 210, 40, 50, { tone: 'blue', fill: 0.12, width: 0 }),
		reis: segment(120, 210, 680, 210, { width: 2, tone: 'ink' }),
		bas: segment(120, 260, 680, 260, { width: 5, tone: 'accent' }),
		ow: segment(112, 152, 112, 198, { width: 5, tone: 'blue' }),
		rw: segment(112, 272, 112, 318, { width: 5, tone: 'blue', dashed: true }),
		base: text(120, 375, 'base', { size: 15 }),
		apex: text(720, 375, 'apex (tip)', { size: 15 })
	};
	if (labels) {
		Object.assign(out, {
			sv: text(400, 175, 'scala vestibuli: perilymph', { size: 15 }),
			sm: text(400, 235, 'scala media: endolymph', { size: 15 }),
			st: text(400, 295, 'scala tympani: perilymph', { size: 15 }),
			owT: text(105, 120, 'oval window (stapes)', { size: 14, tone: 'blue', anchor: 'start' }),
			rT: segment(700, 120, 700, 230, { width: 1.5, tone: 'muted' }),
			rTT: text(700, 105, 'top and bottom join at the tip', {
				size: 14,
				tone: 'muted',
				anchor: 'end'
			}),
			reT: text(
				450,
				405,
				'Reissner’s membrane above the middle chamber, basilar membrane (rust) below',
				{
					size: 14,
					bold: false
				}
			)
		});
		out.rw2 = text(105, 348, 'round window', { size: 14, tone: 'blue', anchor: 'start' });
	}
	return out;
}

// ── Steps 4–5: the organ of Corti ──────────────────────────────────────────
function corti(bend: boolean): Entities {
	const lift = bend ? -14 : 0;
	const out: Entities = {
		bm: rect(100, 300 + lift, 600, 14, { tone: 'accent', fill: 0.5, width: 1.5 }),
		bmT: text(100, 340 + lift, 'basilar membrane', { size: 15, tone: 'accent', anchor: 'start' }),
		tm: polygon([170, 150, 720, 150, 720, 172, 170, 172], { tone: 'teal', fill: 0.35, width: 1.5 }),
		tmT: text(170, 130, 'tectorial membrane (fixed at one edge)', {
			size: 15,
			tone: 'teal',
			anchor: 'start'
		}),
		pivot: circle(720, 161, 6, { tone: 'ink', filled: true })
	};
	[240, 330, 420, 510, 600].forEach((x, i) => {
		const top = 228 + lift;
		out[`hc${i}`] = rect(x - 16, top, 32, 72, { tone: 'given', fill: 0.45, width: 1.5 });
		out[`hn${i}`] = circle(x, top + 46, 7, { tone: 'unknown', filled: true });
		for (let k = 0; k < 3; k++) {
			const bx = x - 10 + k * 10;
			const h = 34 + k * 8;
			const tip = bend ? 14 : 0;
			out[`sc${i}${k}`] = segment(bx, top, bx + tip, top - h, { width: 2.5, tone: 'given' });
		}
		out[`nf${i}`] = segment(x, 314 + lift, x, 395, { width: 2, tone: 'given', dashed: !bend });
	});
	out.hT = text(770, 260, 'hair cells', { size: 15, tone: 'given', anchor: 'end' });
	out.nT = text(770, 400, 'nerve fibres', { size: 15, tone: 'given', anchor: 'end' });
	if (bend) {
		out.up = segment(60, 330, 60, 280, { arrow: 'end', width: 3, tone: 'accent' });
		out.fire = text(400, 425 - 5, 'stereocilia bend → impulses in the auditory nerve', {
			size: 16,
			tone: 'accent'
		});
	} else {
		out.sT = text(400, 425 - 5, 'each hair cell carries a bundle of stereocilia', { size: 16 });
	}
	return out;
}

// ── Step 6: place coding ───────────────────────────────────────────────────
const FREQS = [20, 100, 500, 1000, 2000, 4000, 8000, 16000];
/** Position from the base (0) to the apex (1), Greenwood's human map. */
const fromBase = (f: number) => 1 - Math.log10(f / 165.4 + 0.88) / 2.1;
const W: Frame = { x: 120, y: 130, w: 600, h: 120, xmin: 0, xmax: 1, ymin: 0, ymax: 1 };
function envelope(p: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 120; i++) {
		const x = i / 120;
		const v =
			x <= p
				? 0.08 + 0.92 * Math.exp(-(((p - x) / (0.12 + 0.3 * p)) ** 2))
				: Math.exp(-(((x - p) / 0.04) ** 2));
		pts.push(x, Math.min(1, v));
	}
	return pts;
}
const fmt = (f: number) => (f >= 1000 ? `${f / 1000} kHz` : `${f} Hz`);
function place(idx: number) {
	const i = Math.max(0, Math.min(FREQS.length - 1, Math.round(idx)));
	const f = FREQS[i]!;
	const p = Math.max(0, Math.min(1, fromBase(f)));
	const px = W.x + p * W.w;
	const out: Entities = {
		mem: polygon([120, 300, 720, 285, 720, 335, 120, 320], {
			tone: 'accent',
			fill: 0.35,
			width: 2
		}),
		memT: text(
			420,
			360,
			'basilar membrane: narrow and stiff at the base, wide and floppy at the tip',
			{ size: 14, bold: false }
		),
		env: plot(W, envelope(p), { tone: 'blue', width: 3 }),
		envT: text(120, 110, 'how far the membrane moves', { size: 15, tone: 'blue', anchor: 'start' }),
		mark: segment(px, 260, px, 300, { width: 2.5, tone: 'accent', arrow: 'end' }),
		fT: text(
			Math.max(210, Math.min(590, px)),
			395,
			`${fmt(f)} peaks ${Math.round(p * 100)} % of the way to the tip`,
			{
				size: 16,
				tone: 'accent'
			}
		),
		b: text(120, 425 - 5, 'base (near the oval window)', {
			size: 14,
			anchor: 'start',
			tone: 'muted'
		}),
		a: text(720, 425 - 5, 'tip', { size: 14, anchor: 'end', tone: 'muted' })
	};
	return {
		scene: { entities: out },
		metrics: {
			freq: fmt(f),
			where: p < 0.35 ? 'near the base' : p > 0.7 ? 'near the tip' : 'middle'
		}
	};
}

// ── Step 7: wear at the base ───────────────────────────────────────────────
function wear(): Entities {
	const out: Entities = {
		mem: polygon([120, 300, 720, 285, 720, 335, 120, 320], {
			tone: 'accent',
			fill: 0.35,
			width: 2
		}),
		zone: rect(120, 140, 170, 140, { tone: 'error', fill: 0.08, width: 1.5, dashed: true }),
		zT: text(205, 125, 'high notes peak here', { size: 15, tone: 'error' }),
		arr: segment(140, 230, 700, 230, { arrow: 'end', width: 3, tone: 'blue' }),
		arT: text(470, 210, 'every sound’s wave enters at the base and travels along', {
			size: 15,
			tone: 'blue'
		}),
		b: text(120, 360, 'base', { size: 15 }),
		a: text(720, 360, 'tip', { size: 15 }),
		key: text(400, 405, 'grey stumps: hair cells lost; in humans they do not grow back', {
			size: 16
		})
	};
	for (let i = 0; i < 20; i++) {
		const x = 135 + i * 30;
		const lost = i < 5 || i === 6;
		out[`h${i}`] = rect(x - 6, lost ? 284 : 262, 12, lost ? 14 : 36, {
			tone: lost ? 'muted' : 'given',
			fill: lost ? 0.2 : 0.55,
			width: 1.2
		});
	}
	return out;
}

// ── Step 8: noise ──────────────────────────────────────────────────────────
function noise(): Entities {
	return {
		t: table(
			60,
			70,
			[
				['Sound (typical, rough)', 'Level', 'Intensity vs 60 dB'],
				['quiet conversation', '60 dB', '× 1'],
				['heavy city traffic', '85 dB', 'about × 300'],
				['motorbike close by', '95 dB', 'about × 3 000'],
				['loud concert, earphones at max', '100–110 dB', '× 10 000 or more']
			],
			{ colW: [300, 140, 240], rowH: 46, size: 16, highlightRow: 2 }
		),
		r: text(400, 340, 'Every +10 dB means 10 times the sound intensity.', { size: 17 }),
		r2: text(400, 372, 'Damage depends on both loudness and how long you listen.', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 9: balance ────────────────────────────────────────────────────────
function oval(cx: number, cy: number, rx: number, ry: number, n = 40): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}
function balance(): Entities {
	return {
		c1: arc(250, 170, 80, -20, 200, { tone: 'result' }),
		c2: polygon(oval(370, 200, 30, 85), { tone: 'blue', fill: 0, width: 3 }),
		c3: polygon(oval(250, 250, 120, 30), { tone: 'accent', fill: 0, width: 3 }),
		a1: circle(175, 200, 12, { tone: 'result', filled: true }),
		a2: circle(370, 280, 12, { tone: 'blue', filled: true }),
		a3: circle(132, 260, 12, { tone: 'accent', filled: true }),
		ut: polygon(oval(300, 330, 40, 22), { tone: 'given', fill: 0.4, width: 2 }),
		sa: polygon(oval(230, 372, 30, 20), { tone: 'given', fill: 0.4, width: 2 }),
		cT: text(470, 110, 'three canals at right angles', { size: 15, anchor: 'start' }),
		cT2: text(470, 134, 'swellings (ampullae) hold hair cells', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		cT3: text(470, 158, 'detect turning of the head', {
			size: 15,
			anchor: 'start',
			tone: 'result'
		}),
		uT: text(470, 320, 'utricle and saccule (macula)', { size: 15, anchor: 'start' }),
		uT2: text(470, 344, 'hair cells under tiny crystals', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		uT3: text(470, 368, 'detect tilt and linear speed-up', {
			size: 15,
			anchor: 'start',
			tone: 'given'
		}),
		uL: segment(465, 330, 342, 330, { width: 1.5, tone: 'given' }),
		cL: segment(465, 120, 330, 120, { width: 1.5, tone: 'muted' }),
		note: text(250, 420, 'sketch: real canals lie in three planes', { size: 14, tone: 'muted' })
	};
}

// ── Step 10: recap ─────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...unrolled(false),
		hi: text(170, 175, 'high', { size: 16, tone: 'accent' }),
		md: text(420, 175, 'middle', { size: 16, tone: 'accent' }),
		lo: text(640, 175, 'low', { size: 16, tone: 'accent' }),
		oc: text(400, 235, 'organ of Corti on the basilar membrane', { size: 15 }),
		r: text(400, 405, 'Pitch is sorted by place: high at the base, low at the tip', { size: 17 })
	};
}

const lesson: LessonInput = {
	id: 'ear-in-detail',
	title: 'The cochlea: why high notes go first with age',
	summary:
		'Why do older people lose the high notes first? Unroll the cochlea and watch each pitch peak in its own place, then see why the cells that hear the highest notes wear out first.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['ear-and-balance', 'the-nerve-impulse'],
	metrics: [
		{ key: 'freq', label: 'Pitch' },
		{ key: 'where', label: 'Peak on the membrane' }
	],
	goals: [
		{ text: 'Name the three chambers of the cochlea and its two membranes', step: 3 },
		{ text: 'Explain how hair cells in the organ of Corti turn movement into impulses', step: 5 },
		{ text: 'Explain how the basilar membrane sorts pitch by place', step: 6 },
		{ text: 'Describe the vestibular apparatus and what each part senses', step: 9 }
	],
	steps: [
		{
			short: 'Lost high notes',
			chapter: 'problem',
			title: 'Why do the high notes go first?',
			body: [
				'Many grandparents follow a deep voice easily but struggle with a child’s, and miss birdsong or the “s” and “f” in words. A young adult hears roughly from 20 Hz to 20 000 Hz (20 kHz). With age, it is the <b>top of that range</b> that shrinks first.',
				'Why the high notes, and not the low ones? The answer is in how the inner ear sorts pitch.'
			],
			callout: {
				kind: 'concept',
				text: 'Hz (hertz) counts vibrations per second. Higher frequency means higher pitch.'
			},
			changes: [
				'+ hearing range of a young adult',
				'+ hearing range of an older person, with the lost top marked “?”'
			],
			metrics: { freq: '?', where: '?' },
			scene: { entities: range() }
		},
		{
			short: 'Air to fluid',
			chapter: 'explore',
			title: 'From the eardrum to the fluid',
			body: [
				'Sound makes the <b>eardrum</b> vibrate. Three tiny bones in the middle ear, the <b>malleus</b>, <b>incus</b> and <b>stapes</b>, pass the vibration along in a chain. The stapes pushes on the <b>oval window</b>, a membrane in the wall of the cochlea.',
				'The bones make the transfer efficient: without them, most of the sound energy would bounce off the fluid, the way your voice barely carries into a swimming pool.'
			],
			changes: ['− age bars', '+ ear canal, eardrum, three ossicles, oval window and cochlea'],
			metrics: { freq: '?', where: '?' },
			scene: { entities: path() }
		},
		{
			short: 'Unroll it',
			chapter: 'explore',
			title: 'The cochlea is three tubes side by side',
			body: [
				'Uncoil the cochlea (about two and a half turns) and it is a tube about 3.5 cm long, split lengthways by two membranes. <b>Reissner’s membrane</b> and the <b>basilar membrane</b> separate the upper <b>scala vestibuli</b> and lower <b>scala tympani</b>, filled with perilymph, from the middle <b>scala media</b>, filled with endolymph.',
				'The scala vestibuli starts at the oval window; the scala tympani ends at the <b>round window</b>, which bulges to let the fluid move. The two join at the tip.'
			],
			changes: [
				'− ear path',
				'+ the cochlea drawn uncoiled: three chambers, two membranes, two windows'
			],
			metrics: { freq: '?', where: '?' },
			scene: { entities: unrolled() }
		},
		{
			short: 'Organ of Corti',
			chapter: 'explore',
			title: 'Hair cells sitting on the basilar membrane',
			body: [
				'On the basilar membrane sits the <b>organ of Corti</b>, the actual hearing organ. It holds rows of <b>hair cells</b>, about 15 000 in each cochlea. Each has a bundle of stiff projections on top, the <b>stereocilia</b>.',
				'Above them lies a flap, the <b>tectorial membrane</b>. At its base, each hair cell touches nerve fibres of the auditory nerve.'
			],
			changes: [
				'− uncoiled cochlea',
				'+ close-up: basilar membrane, hair cells, stereocilia, tectorial membrane'
			],
			metrics: { freq: '?', where: '?' },
			scene: { entities: corti(false) }
		},
		{
			short: 'Bending fires',
			chapter: 'derive',
			title: 'A ripple bends the hairs',
			body: [
				'The stapes sets up waves in the fluid, and the waves ripple the basilar membrane. As it moves up, the hair cells are pressed against the tectorial membrane and their <b>stereocilia bend</b>.',
				'Bending opens ion channels in the hair cell. It releases transmitter onto the nerve fibres, which fire <b>action potentials</b> to the hearing area of the cortex in the temporal lobe.'
			],
			changes: [
				'~ basilar membrane lifts',
				'~ stereocilia bend against the tectorial membrane',
				'~ nerve fibres fire'
			],
			metrics: { freq: '?', where: '?' },
			scene: { entities: corti(true) }
		},
		{
			short: 'Pitch by place',
			chapter: 'insight',
			title: 'Each pitch peaks in its own place',
			body: [
				'The basilar membrane is <b>narrow and stiff at the base</b> and several times <b>wider and floppier at the tip</b>. A wave enters at the base and travels along it, growing until it reaches the stretch that matches its frequency, then dies away. Slide the pitch.',
				'<b>High notes peak near the base; low notes near the tip.</b> The brain knows the pitch from which hair cells fire. This is <b>place coding</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The positions on this slider follow Greenwood’s map of the human cochlea. Equal steps along the membrane match roughly equal steps in octaves, a logarithmic scale.'
			},
			interact: {
				kind: 'slider',
				controls: [{ key: 'f', label: 'Pitch (20 Hz → 16 kHz)', min: 0, max: 7, step: 1, value: 6 }]
			},
			changes: [
				'− organ of Corti',
				'+ the basilar membrane uncoiled, tapering',
				'+ the wave’s size along it, set by the slider'
			],
			metrics: place(6).metrics,
			scene: place(6).scene,
			live: (v) => place(Number(v.f) || 0)
		},
		{
			short: 'Wear at the base',
			chapter: 'insight',
			title: 'Why the base wears out first',
			body: [
				'Every sound, high or low, enters at the base, so the base is shaken by everything you hear across a lifetime. Hair cells there are also more easily damaged by noise and by some medicines.',
				'Hair cells lost over the years are not replaced, so the base thins out first and the high notes fade. Age-related hearing loss is called <b>presbycusis</b> (<i>presby-</i>, old; <i>-acusis</i>, hearing).'
			],
			callout: {
				kind: 'insight',
				text: 'Birds can regrow lost hair cells. Mammals, including humans, cannot, which is why researchers study birds to look for treatments.'
			},
			changes: [
				'− slider picture',
				'+ a row of hair cells; those at the base are lost',
				'+ arrow: every wave passes the base'
			],
			metrics: { freq: 'high notes', where: 'base' },
			scene: { entities: wear() }
		},
		{
			short: 'Noise',
			chapter: 'technique',
			title: 'Noise speeds it up',
			body: [
				'Loud sound can break stereocilia and kill hair cells. Long or repeated exposure above about 85 dB, roughly heavy city traffic, can do lasting harm; very loud sound can do it quickly.',
				'Decibels are a <b>logarithmic</b> scale: each 10 dB is ten times the sound intensity. So a 95 dB motorbike delivers about 1 000 times the intensity of 65 dB, not “a bit more”.'
			],
			callout: {
				kind: 'warn',
				text: 'Ringing in the ears after a concert is a sign of strain on the hair cells. Earplugs and lower earphone volume protect hearing you cannot get back.'
			},
			changes: ['− hair cell row', '+ table of everyday sound levels'],
			metrics: { freq: 'high notes', where: 'base' },
			scene: { entities: noise() }
		},
		{
			short: 'Balance',
			chapter: 'explore',
			title: 'The other half of the inner ear',
			body: [
				'Above the cochlea sits the <b>vestibular apparatus</b>. Its three <b>semicircular canals</b> lie at right angles to each other. Each has a swelling, the <b>ampulla</b>, with a ridge of hair cells (the <b>crista ampullaris</b>). Fluid lags when your head turns, bending them: this senses rotation.',
				'The <b>utricle</b> and <b>saccule</b> each hold a patch of hair cells, the <b>macula</b>, under tiny crystals of calcium carbonate. Gravity and speeding up shift the crystals, sensing tilt and straight-line movement.'
			],
			changes: ['− table', '+ three canals with ampullae', '+ utricle and saccule'],
			metrics: { freq: '?', where: '?' },
			scene: { entities: balance() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Eardrum → <b>malleus, incus, stapes</b> → oval window → fluid of the cochlea.</li><li>Cochlea: <b>scala vestibuli</b> and <b>scala tympani</b> (perilymph), <b>scala media</b> (endolymph), split by <b>Reissner’s</b> and the <b>basilar</b> membrane.</li><li><b>Organ of Corti:</b> hair cells whose stereocilia bend against the tectorial membrane and fire the auditory nerve.</li><li><b>Place coding:</b> high pitches peak at the base, low at the tip. Range about 20 Hz–20 kHz when young.</li><li>Base hair cells wear first and do not regrow: presbycusis. <b>Vestibular apparatus:</b> canals (rotation), utricle and saccule (tilt, linear movement).</li></ul>',
				'In real life: turning the volume down today protects the high notes you will want at seventy.'
			],
			callout: {
				kind: 'next',
				text: 'Next module: hormones, the body’s slower chemical messages.'
			},
			changes: ['− canals', '+ the uncoiled cochlea with high, middle and low marked'],
			metrics: { freq: '20 Hz – 20 kHz', where: 'high at base, low at tip' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A test shows a person’s hair cells near the base of the cochlea are damaged. Which sounds will they find hardest to hear?',
			choices: [
				{ text: 'Low rumbles, like distant thunder' },
				{ text: 'High-pitched sounds, like birdsong', correct: true },
				{ text: 'All pitches equally' },
				{ text: 'Only very loud sounds' }
			],
			explain:
				'High frequencies peak near the narrow, stiff base of the basilar membrane, so base damage removes the high notes.'
		},
		{
			kind: 'choice',
			question: 'Which chamber of the cochlea contains endolymph?',
			choices: [
				{ text: 'Scala vestibuli' },
				{ text: 'Scala tympani' },
				{ text: 'Scala media', correct: true }
			],
			explain:
				'The scala media is filled with endolymph; the scala vestibuli and scala tympani hold perilymph.'
		},
		{
			kind: 'choice',
			question:
				'A lift starts moving upwards and you feel it in your body before you see anything. Which receptor detects this?',
			choices: [
				{ text: 'The crista ampullaris in the semicircular canals' },
				{ text: 'The organ of Corti' },
				{ text: 'The macula of the utricle and saccule', correct: true },
				{ text: 'The tectorial membrane' }
			],
			explain:
				'The maculae sense straight-line acceleration and tilt; the canals sense turning of the head.'
		},
		{
			kind: 'number',
			question: 'Sound A is 70 dB and sound B is 90 dB. How many times more intense is sound B?',
			answer: 100,
			unit: '×',
			explain: '20 dB is two steps of 10 dB, so $10 \\times 10 = 100$ times the intensity.'
		}
	]
};

export default lesson;
