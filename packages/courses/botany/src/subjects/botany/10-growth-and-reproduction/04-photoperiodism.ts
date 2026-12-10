import type { Entity } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 10, photoperiodism.
 * Facts (NCERT Class 11 "Plant Growth and Development"; Campbell ch. 39;
 * Raven): W. W. Garner and H. A. Allard (USDA, 1920) found that Maryland
 * Mammoth tobacco grew very tall in summer without flowering but flowered
 * in a winter greenhouse; shortening the summer day artificially (moving
 * plants into a dark shed) made it flower; they named the response
 * photoperiodism. Short-day plants flower when the day is shorter than a
 * critical length (chrysanthemum, poinsettia, soybean, many rice
 * varieties); long-day plants when it is longer (spinach, radish, wheat,
 * barley, lettuce); day-neutral plants flower regardless (tomato,
 * cucumber). The critical length is set by each species, so a short-day
 * and a long-day plant can both flower at the same day length. K. C.
 * Hamner and J. Bonner (1938, cocklebur): a brief flash of light in the
 * middle of the night stops a short-day plant flowering, while a dark
 * break in the day has no effect: the length of uninterrupted darkness is
 * what counts (a night break makes a long-day plant flower under long
 * nights). Phytochrome: Pr absorbs red light (about 660 nm) and becomes
 * Pfr; Pfr absorbs far-red (about 730 nm) and becomes Pr; Pfr slowly
 * reverts to Pr in darkness; in red / far-red flash series the last flash
 * decides (Borthwick and Hendricks, USDA, 1950s, lettuce seeds and
 * flowering). The leaves sense the photoperiod (NCERT); M. Chailakhyan
 * (1936) proposed florigen; grafting experiments show a signal moving from
 * induced leaves to the shoot tip; in 2007 the FT protein (Hd3a in rice)
 * was shown to move from leaves to the shoot apex through the phloem.
 * Vernalisation (NCERT): winter wheat, barley and rye sown in autumn need
 * a period of cold to flower; spring-sown they do not flower that season;
 * biennials such as cabbage, sugar beet and carrot need cold too. Growers
 * shade chrysanthemums (black-cloth "blackout") to flower them out of
 * season and light them at night to delay flowering.
 *
 * Built from generic shapes: chrysanthemum and tobacco plants, the
 * 24-hour light bars, the phytochrome switch, the grafted leaf and the
 * vernalisation timelines.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;

function ellR(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 20): number[] {
	const out: number[] = [];
	const c = Math.cos(rad(rot));
	const s = Math.sin(rad(rot));
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const ex = Math.cos(a) * rx;
		const ey = Math.sin(a) * ry;
		out.push(Math.round(cx + ex * c - ey * s), Math.round(cy + ex * s + ey * c));
	}
	return out;
}

/** A simple leafy plant; flowers (petalled heads) at the top if `flowers`. */
function plant(
	id: string,
	x: number,
	base: number,
	h: number,
	flowers: boolean,
	petal: 'given' | 'error' = 'given'
): Entities {
	const out: Entities = { [`${id}s`]: segment(x, base, x, base - h, { tone: 'result', width: 5 }) };
	const n = Math.max(2, Math.round(h / 45));
	for (let i = 1; i <= n; i++) {
		const y = base - (h * i) / (n + 1);
		const d = i % 2 ? -1 : 1;
		out[`${id}l${i}`] = polygon(ellR(x + d * 20, y, 18, 8, d * 20), {
			tone: 'result',
			fill: 0.45,
			width: 1.5
		});
	}
	if (flowers) {
		[-22, 0, 22].forEach((dx, i) => {
			const fx = x + dx;
			const fy = base - h - (i === 1 ? 14 : 2);
			if (dx !== 0)
				out[`${id}fs${i}`] = segment(x, base - h + 14, fx, fy, { tone: 'result', width: 2.5 });
			out[`${id}f${i}`] = circle(fx, fy, 11, { tone: petal, filled: true });
			out[`${id}fc${i}`] = circle(fx, fy, 4, { tone: 'accent', filled: true });
		});
	} else {
		out[`${id}bud`] = circle(x, base - h - 4, 5, { tone: 'result', filled: true });
	}
	return out;
}

// ── 24-hour bar ─────────────────────────────────────────────────────────────
const BX = 160;
const BW = 480;
const hx = (h: number) => BX + (BW * h) / 24;

/** Light from `from` to `to` (hours, 0–24); optional flash and dark break. */
function dayBar(
	id: string,
	y: number,
	from: number,
	to: number,
	o: { flash?: number; dark?: number; label?: string } = {}
): Entities {
	const out: Entities = {
		[`${id}n`]: rect(BX, y, BW, 30, { tone: 'ink', fill: 0.75, width: 1.5 }),
		[`${id}d`]: rect(hx(from), y, hx(to) - hx(from), 30, { tone: 'given', fill: 0.8, width: 1.5 })
	};
	if (o.flash !== undefined)
		out[`${id}f`] = rect(hx(o.flash) - 4, y - 6, 8, 42, { tone: 'error', fill: 1, width: 1 });
	if (o.dark !== undefined)
		out[`${id}k`] = rect(hx(o.dark) - 10, y, 20, 30, { tone: 'ink', fill: 0.9, width: 1 });
	if (o.label)
		out[`${id}t`] = text(BX - 12, y + 15, o.label, { size: 15, anchor: 'end', bold: false });
	return out;
}

function hourTicks(y: number): Entities {
	const out: Entities = {};
	[0, 6, 12, 18, 24].forEach((h) => {
		out[`tk${h}`] = text(
			hx(h),
			y,
			h === 0 ? 'midnight' : h === 12 ? 'noon' : h === 24 ? 'midnight' : `${h}:00`,
			{ size: 14, bold: false, tone: 'muted' }
		);
	});
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		ground: segment(40, 360, 520, 360, { tone: 'accent', width: 3 }),
		...plant('a', 140, 360, 170, true),
		aT: text(140, 395, 'October: flowers', { size: 15 }),
		tent: polygon([300, 360, 300, 160, 340, 130, 420, 130, 460, 160, 460, 360], {
			tone: 'ink',
			fill: 0.85,
			width: 2
		}),
		tentT: text(380, 395, 'May: black cloth each evening', { size: 15 }),
		q: text(380, 250, '?', { size: 40, tone: 'unknown' }),
		info: panel(
			545,
			110,
			230,
			[
				'Chrysanthemums flower',
				'in autumn',
				'Cover them every evening',
				'and they flower in May',
				'How does cloth do that?'
			],
			{
				title: 'Flowers on demand',
				size: 15,
				lineH: 30,
				highlight: 4
			}
		)
	};
}

// ── Step 2: Garner and Allard's tobacco ────────────────────────────────────
function tobacco(): Entities {
	return {
		ground: segment(40, 370, 760, 370, { tone: 'accent', width: 3 }),
		...plant('t', 150, 370, 300, false),
		tT: text(150, 400, 'summer field: huge,', { size: 15 }),
		tT2: text(150, 422, 'no flowers', { size: 15, bold: false }),
		gh: polygon([290, 370, 290, 200, 380, 150, 470, 200, 470, 370], {
			tone: 'blue',
			fill: 0.06,
			width: 2
		}),
		...plant('g', 380, 370, 130, true, 'error'),
		gT: text(380, 400, 'winter greenhouse:', { size: 15 }),
		gT2: text(380, 422, 'flowers', { size: 15, bold: false }),
		shed: polygon([560, 370, 560, 220, 650, 170, 740, 220, 740, 370], {
			tone: 'accent',
			fill: 0.15,
			width: 2
		}),
		...plant('s', 650, 370, 130, true, 'error'),
		sT: text(650, 400, 'summer, but put in a', { size: 15 }),
		sT2: text(650, 422, 'dark shed each afternoon', { size: 15, bold: false }),
		cap: text(400, 50, 'Maryland Mammoth tobacco (Garner and Allard, 1920)', { size: 15 })
	};
}

// ── Step 3: slider of day length ────────────────────────────────────────────
function groups(day: number) {
	const from = 12 - day / 2;
	const sdp = day < 14;
	const ldp = day > 12;
	const out: Entities = {
		...dayBar('b', 70, from, 12 + day / 2, { label: 'one day' }),
		...hourTicks(122),
		ground: segment(80, 360, 720, 360, { tone: 'accent', width: 3 }),
		...plant('p', 170, 360, 150, sdp),
		...plant('q', 400, 360, 150, ldp, 'error'),
		...plant('r', 630, 360, 150, true, 'error'),
		pT: text(170, 390, 'short-day plant', { size: 15 }),
		pT2: text(170, 412, 'flowers if day < 14 h', { size: 15, bold: false }),
		qT: text(400, 390, 'long-day plant', { size: 15 }),
		qT2: text(400, 412, 'flowers if day > 12 h', { size: 15, bold: false }),
		rT: text(630, 390, 'day-neutral plant', { size: 15 }),
		rT2: text(630, 412, 'flowers anyway', { size: 15, bold: false }),
		ex: text(400, 165, 'Critical lengths here are made-up examples', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
	return {
		scene: { entities: out },
		metrics: { day: `${day} h light`, night: `${24 - day} h dark` }
	};
}

// ── Step 4: the night break ─────────────────────────────────────────────────
type Night = 'long' | 'flash' | 'short';

function nightBreak(t: Night) {
	const bar =
		t === 'long'
			? dayBar('b', 90, 8, 16, { label: '8 h light' })
			: t === 'flash'
				? dayBar('b', 90, 8, 16, { label: '8 h + flash', flash: 0 })
				: dayBar('b', 90, 4, 20, { label: '16 h light' });
	const sdp = t === 'long';
	const out: Entities = {
		...bar,
		...hourTicks(142),
		ground: segment(150, 360, 650, 360, { tone: 'accent', width: 3 }),
		...plant('p', 270, 360, 150, sdp),
		...plant('q', 530, 360, 150, !sdp, 'error'),
		pT: text(270, 390, 'short-day plant', { size: 15 }),
		pT2: text(270, 412, sdp ? 'flowers' : 'no flowers', {
			size: 15,
			bold: false,
			tone: sdp ? 'result' : 'error'
		}),
		qT: text(530, 390, 'long-day plant', { size: 15 }),
		qT2: text(530, 412, !sdp ? 'flowers' : 'no flowers', {
			size: 15,
			bold: false,
			tone: !sdp ? 'result' : 'error'
		}),
		nT: text(
			400,
			180,
			t === 'flash'
				? 'a few minutes of light at midnight splits the long night in two'
				: t === 'long'
					? 'one long, unbroken night (16 h)'
					: 'a short night (8 h)',
			{ size: 15, tone: t === 'flash' ? 'error' : 'ink' }
		)
	};
	return {
		scene: { entities: out },
		metrics: {
			day: t === 'short' ? '16 h light' : '8 h light',
			night: t === 'long' ? '16 h unbroken' : t === 'flash' ? 'broken in two' : '8 h dark'
		}
	};
}

// ── Step 5: phytochrome ─────────────────────────────────────────────────────
function phyto(): Entities {
	return {
		pr: rect(110, 170, 170, 80, { tone: 'muted', fill: 0.15, width: 2.5 }),
		prT: text(195, 200, 'Pr', { size: 22 }),
		prT2: text(195, 228, 'inactive form', { size: 15, bold: false }),
		pfr: rect(520, 170, 170, 80, { tone: 'accent', fill: 0.2, width: 2.5 }),
		pfrT: text(605, 200, 'Pfr', { size: 22, tone: 'accent' }),
		pfrT2: text(605, 228, 'active form', { size: 15, bold: false }),
		red: polygon([280, 175, 400, 120, 520, 175], {
			tone: 'error',
			width: 3,
			open: true,
			arrows: [0, 1]
		}),
		redA: segment(500, 165, 520, 175, { tone: 'error', width: 3, arrow: 'end' }),
		redT: text(400, 98, 'red light (about 660 nm)', { size: 15, tone: 'error' }),
		far: polygon([520, 245, 400, 300, 280, 245], { tone: 'unknown', width: 3, open: true }),
		farA: segment(300, 255, 280, 245, { tone: 'unknown', width: 3, arrow: 'end' }),
		farT: text(400, 325, 'far-red light (about 730 nm)', { size: 15, tone: 'unknown' }),
		dark: text(400, 352, 'and slowly, in the dark', { size: 15, bold: false, tone: 'muted' }),
		...dayBar('x', 372, 8, 16, { flash: 0 }),
		xT: text(400, 422, 'red flash at midnight: Pfr jumps up, the night counts as broken', {
			size: 14,
			bold: false
		})
	};
}

// ── Step 6: the leaf senses, the tip flowers ────────────────────────────────
function florigen(): Entities {
	return {
		ground: segment(80, 400, 520, 400, { tone: 'accent', width: 3 }),
		stem: segment(300, 400, 300, 110, { tone: 'result', width: 6 }),
		l1: polygon(ellR(250, 330, 45, 18, -15), { tone: 'result', fill: 0.45, width: 1.5 }),
		l2: polygon(ellR(350, 270, 45, 18, 15), { tone: 'result', fill: 0.45, width: 1.5 }),
		l3: polygon(ellR(250, 210, 45, 18, -15), { tone: 'result', fill: 0.45, width: 1.5 }),
		hood: polygon(ellR(350, 270, 62, 32, 15), { tone: 'ink', fill: 0.25, width: 2, dashed: true }),
		hoodT: text(430, 320, 'only this leaf gets', { size: 15, anchor: 'start' }),
		hoodT2: text(430, 342, 'long nights', { size: 15, anchor: 'start', bold: false }),
		hoodL: segment(426, 318, 395, 292, { tone: 'muted', width: 1.2 }),
		sig: polygon([320, 250, 312, 200, 310, 140], {
			tone: 'given',
			width: 3,
			open: true,
			dashed: true
		}),
		sigA: segment(310, 150, 310, 128, { tone: 'given', width: 3, arrow: 'end' }),
		...[
			[-20, 98],
			[0, 86],
			[20, 98]
		].reduce<Entities>((o, [dx, y], i) => {
			o[`f${i}`] = circle(300 + dx!, y!, 11, { tone: 'given', filled: true });
			o[`fc${i}`] = circle(300 + dx!, y!, 4, { tone: 'accent', filled: true });
			return o;
		}, {}),
		tipT: text(330, 60, 'the shoot tip flowers', { size: 15, anchor: 'start', tone: 'given' }),
		sigT: text(220, 160, 'signal in the phloem', { size: 15, anchor: 'end', tone: 'given' }),
		sigL: segment(224, 160, 308, 175, { tone: 'muted', width: 1.2 }),
		info: panel(
			560,
			140,
			215,
			[
				'Called florigen (1936)',
				'Now known: largely',
				'a small protein, FT,',
				'made in the leaf (2007)'
			],
			{
				title: 'The messenger',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 7: vernalisation ───────────────────────────────────────────────────
function vern(): Entities {
	const seasons = ['autumn', 'winter', 'spring', 'summer'];
	const out: Entities = {};
	seasons.forEach((s, i) => {
		out[`s${i}`] = text(220 + i * 150, 45, s, { size: 15, tone: i === 1 ? 'blue' : 'ink' });
	});
	out.cold = rect(300, 80, 140, 160, { tone: 'blue', fill: 0.1, width: 0 });
	out.snow = text(370, 225, 'weeks of cold', { size: 15, tone: 'blue', bold: false });
	out.l1 = text(130, 150, 'sown in autumn', { size: 15, anchor: 'end' });
	out.l2 = text(130, 330, 'sown in spring', { size: 15, anchor: 'end' });
	out.g1 = segment(150, 205, 760, 205, { tone: 'accent', width: 2 });
	out.g2 = segment(150, 385, 760, 385, { tone: 'accent', width: 2 });
	// Autumn-sown: seedling, small over winter, grows, ears in summer.
	const blade = (id: string, x: number, base: number, h: number, ear: boolean) => {
		out[`${id}a`] = polygon([x, base, x - 8, base - h * 0.7], {
			tone: 'result',
			width: 3,
			open: true
		});
		out[`${id}b`] = polygon([x, base, x + 8, base - h * 0.75], {
			tone: 'result',
			width: 3,
			open: true
		});
		out[`${id}c`] = segment(x, base, x, base - h, { tone: 'result', width: 3 });
		if (ear)
			out[`${id}e`] = polygon(ellR(x, base - h - 14, 7, 18), {
				tone: 'given',
				fill: 0.6,
				width: 1.5
			});
	};
	blade('a0', 220, 205, 25, false);
	blade('a1', 370, 205, 30, false);
	blade('a2', 520, 205, 70, false);
	blade('a3', 670, 205, 95, true);
	blade('b2', 520, 385, 25, false);
	blade('b3', 670, 385, 70, false);
	out.r1 = text(760, 120, 'ears', { size: 15, anchor: 'end', tone: 'given' });
	out.r2 = text(760, 300, 'leaves only', { size: 15, anchor: 'end', tone: 'error' });
	out.cap = text(400, 425, 'Winter wheat (simplified)', { size: 14, bold: false, tone: 'muted' });
	return out;
}

// ── Step 8: the answer ──────────────────────────────────────────────────────
function answer(): Entities {
	return {
		...dayBar('b', 60, 6, 19, { label: 'May sky' }),
		...dayBar('c', 110, 8, 18, { label: 'under cloth' }),
		...hourTicks(162),
		ground: segment(80, 380, 720, 380, { tone: 'accent', width: 3 }),
		...plant('a', 240, 380, 150, false),
		aT: text(240, 410, 'uncovered: no flowers', { size: 15, tone: 'error' }),
		...plant('m', 560, 380, 150, true),
		mT: text(560, 410, 'cloth 6 p.m. to 8 a.m.: flowers', { size: 15, tone: 'result' }),
		nT: text(400, 200, 'under cloth: 14 h of unbroken night', {
			size: 15,
			tone: 'ink',
			bold: false
		})
	};
}

const lesson: LessonInput = {
	id: 'photoperiodism',
	title: 'How a plant knows the season',
	summary:
		'Chrysanthemums flower in autumn, yet growers make them flower in May with a sheet of black cloth. Find out how plants time their flowering by measuring the night, with a light-switch pigment in their leaves and a signal that travels to the shoot tip.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['ethylene-and-aba'],
	metrics: [
		{ key: 'day', label: 'Light' },
		{ key: 'night', label: 'Dark' }
	],
	goals: [
		{ text: 'Sort plants into short-day, long-day and day-neutral', step: 3 },
		{ text: 'Explain why the length of the night is what counts', step: 4 },
		{ text: 'Describe how phytochrome and the leaf signal work', step: 6 },
		{ text: 'Explain vernalisation', step: 7 }
	],
	steps: [
		{
			short: 'Flowers in May',
			chapter: 'problem',
			title: 'Autumn flowers in May',
			body: [
				'Chrysanthemums flower in autumn. Yet flower growers sell them in bloom all year. In May they pull a sheet of black cloth over the plants every evening and take it off next morning.',
				'Within weeks the covered plants flower, months early. <b>How can a sheet of cloth tell a plant it is autumn?</b>'
			],
			changes: [
				'+ a chrysanthemum in flower in October',
				'+ plants under black cloth in May',
				'+ panel: the puzzle'
			],
			metrics: { day: '?', night: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Giant tobacco',
			chapter: 'prove',
			title: 'How do we know? The tobacco that never flowered',
			body: [
				'In 1920 Wightman Garner and Harry Allard, two American plant scientists, studied a tobacco called Maryland Mammoth. In summer fields it grew huge but did not flower. In a winter greenhouse it flowered while still small.',
				'Temperature and food made no difference. Then they moved summer plants into a dark shed every afternoon, giving them short days. They flowered. The plants were responding to <b>day length</b>. They called this <b>photoperiodism</b>.'
			],
			changes: [
				'− chrysanthemums',
				'+ giant tobacco in a summer field, small flowering ones in a greenhouse and a dark shed'
			],
			metrics: { day: 'it matters', night: '?' },
			scene: { entities: tobacco() }
		},
		{
			short: 'Three groups',
			chapter: 'explore',
			title: 'Short-day, long-day, day-neutral',
			body: [
				'<b>Short-day plants</b> flower when the day is shorter than a critical length: chrysanthemum, poinsettia, soybean and many rice varieties. <b>Long-day plants</b> flower when it is longer: spinach, radish, wheat and lettuce. <b>Day-neutral plants</b> such as tomato and cucumber flower whatever the day length.',
				'Drag the slider to change the day length and watch which plants flower.'
			],
			callout: {
				kind: 'warn',
				text: '“Short-day” does not mean “less than 12 hours”. Each species has its own critical length. At 13 hours of light both example plants here flower.'
			},
			changes: [
				'− tobacco',
				'+ a 24-hour bar of light and dark',
				'+ a short-day, a long-day and a day-neutral plant',
				'+ slider: hours of light'
			],
			interact: {
				kind: 'slider',
				controls: [{ key: 'day', label: 'Hours of light', min: 8, max: 18, step: 1, value: 10 }]
			},
			metrics: groups(10).metrics,
			scene: groups(10).scene,
			live: (v) => groups(Math.max(8, Math.min(18, Math.round(Number(v.day) || 10))))
		},
		{
			short: 'Night counts',
			chapter: 'prove',
			title: 'It is really the night that counts',
			body: [
				'In 1938 Karl Hamner and James Bonner gave short-day plants long nights, so they should flower, then switched on a light for a few minutes at midnight. The plants did not flower. A dark break in the middle of the day changed nothing.',
				'So plants measure the length of <b>unbroken darkness</b>. A short-day plant is really a <b>long-night plant</b>. Switch between the treatments to compare.'
			],
			changes: [
				'~ the bar: a long night, a night broken by a flash, a short night',
				'+ switch: three treatments'
			],
			interact: {
				kind: 'toggle',
				key: 'night',
				label: 'Treatment',
				value: 'long',
				options: [
					{ value: 'long', label: 'Long night' },
					{ value: 'flash', label: 'Flash at midnight' },
					{ value: 'short', label: 'Short night' }
				]
			},
			metrics: nightBreak('long').metrics,
			scene: nightBreak('long').scene,
			live: (v) => {
				const t = String(v.night);
				return nightBreak(t === 'flash' || t === 'short' ? t : 'long');
			}
		},
		{
			short: 'Phytochrome',
			chapter: 'explore',
			title: 'A pigment that works like a switch',
			body: [
				'The flash is sensed by a pigment in the leaves, <b>phytochrome</b>. It has two forms. <b>Red light</b> turns Pr into Pfr; <b>far-red light</b> turns Pfr back into Pr. In the dark, Pfr slowly turns back into Pr too.',
				'In the 1950s Harry Borthwick and Sterling Hendricks gave plants red and far-red flashes in turn. Whichever flash came last decided the result. A red flash at midnight breaks the night; a far-red flash straight after cancels it. The plant combines this with an inner daily clock (a simplified picture).'
			],
			changes: [
				'− plants',
				'+ the phytochrome switch: Pr and Pfr, red and far-red light',
				'+ a night broken by a red flash'
			],
			metrics: { day: '8 h light', night: 'broken by red' },
			scene: { entities: phyto() }
		},
		{
			short: 'Leaf to tip',
			chapter: 'insight',
			title: 'The leaf measures, the tip flowers',
			body: [
				'Flowers form at the shoot tip, but the night is measured by the <b>leaves</b>. Give one leaf long nights and keep the rest of a short-day plant on short nights, and it can still flower. In grafting experiments a leaf from a flowering plant made its new host flower.',
				'In 1936 Mikhail Chailakhyan named the unknown messenger <b>florigen</b>. In 2007 it was shown to be largely a small protein, <b>FT</b>, made in the leaf and carried in the phloem to the shoot tip.'
			],
			changes: [
				'− switch',
				'+ a plant with one leaf under long nights',
				'+ a signal travelling to the shoot tip, which flowers'
			],
			metrics: { day: '?', night: 'long, on one leaf' },
			scene: { entities: florigen() }
		},
		{
			short: 'Cold first',
			chapter: 'explore',
			title: 'Some plants need a winter first',
			body: [
				'Winter wheat is sown in autumn. Its seedlings sit through the cold and flower the next summer. Sow it in spring instead, and it grows leaves but makes no ears that year.',
				'A period of cold that makes a plant able to flower is <b>vernalisation</b> (Latin <i>vernalis</i>, of spring). Cabbage, sugar beet and carrot, which flower in their second year, need it too. The need for cold stops them flowering too early, before winter, when frost would kill the young flowers.'
			],
			changes: [
				'− florigen plant',
				'+ winter wheat sown in autumn: ears by summer',
				'+ the same sown in spring: leaves only'
			],
			metrics: { day: '-', night: '-' },
			scene: { entities: vern() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'How black cloth makes autumn',
			body: [
				'A chrysanthemum is a <b>short-day plant</b>: it flowers when nights grow long in autumn. In May the nights are short. Black cloth pulled on each evening lengthens the night the plant feels, so its leaves read “autumn” and send the signal to flower.',
				'Growers can also do the opposite: a few hours of lamp light at night keep the nights short and hold flowering back until the market wants it.'
			],
			changes: [
				'− wheat',
				'+ May light compared with light under the cloth',
				'+ an uncovered plant without flowers and a covered one in flower'
			],
			metrics: { day: '10 h light', night: '14 h dark' },
			scene: { entities: answer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Flowering timed by day length is <b>photoperiodism</b> (Garner and Allard, 1920).</li><li><b>Short-day</b> (chrysanthemum, soybean), <b>long-day</b> (wheat, spinach) and <b>day-neutral</b> (tomato) plants; each species has its own <b>critical length</b>.</li><li>What counts is the length of <b>unbroken night</b>: a flash at midnight resets it.</li><li><b>Phytochrome</b>: red light turns Pr into Pfr, far-red turns it back.</li><li>Leaves sense; a signal, <b>florigen</b> (largely the FT protein), travels in the phloem to the shoot tip.</li><li><b>Vernalisation</b>: some plants must feel cold before they can flower.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why every plant lives two lives, one with one set of chromosomes and one with two.'
			},
			changes: ['~ the covered chrysanthemum in flower'],
			metrics: { day: '10 h light', night: '14 h dark' },
			scene: { entities: answer() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A short-day plant gets long nights, but a security light comes on for a minute every midnight. What happens?',
			choices: [
				{ text: 'It flowers sooner, because it gets extra light' },
				{ text: 'It flowers as normal, because a minute is too short to matter' },
				{ text: 'It does not flower, because the long night is broken in two', correct: true }
			],
			explain: 'Plants measure unbroken darkness, so a brief flash makes two short nights.'
		},
		{
			kind: 'choice',
			question: 'Which part of a plant senses the length of the night?',
			choices: [
				{ text: 'The leaves', correct: true },
				{ text: 'The flower buds' },
				{ text: 'The roots' },
				{ text: 'The seeds' }
			],
			explain:
				'Leaves sense the photoperiod and send a signal (florigen, largely the FT protein) to the shoot tip.'
		},
		{
			kind: 'choice',
			question: 'A farmer sows winter wheat in spring by mistake. What is most likely?',
			choices: [
				{ text: 'It flowers early because spring days are long' },
				{ text: 'It dies at once from the warmth' },
				{ text: 'It flowers as normal by summer' },
				{ text: 'It grows leaves but makes no ears that year', correct: true }
			],
			explain: 'Winter wheat needs a period of cold (vernalisation) before it can flower.'
		},
		{
			kind: 'choice',
			question:
				'A red flash in the middle of the night is followed at once by a far-red flash. A short-day plant on long nights will most likely…',
			choices: [
				{ text: 'not flower, because any light breaks the night' },
				{ text: 'flower, because the far-red flash undoes the red one', correct: true },
				{ text: 'die, because phytochrome is destroyed' }
			],
			explain:
				'Far-red light turns Pfr back into Pr, so the last flash decides, and the night counts as unbroken.'
		}
	]
};

export default lesson;
