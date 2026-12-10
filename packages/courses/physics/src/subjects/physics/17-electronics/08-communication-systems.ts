import type { Entity, Tone } from '@dfs/engine';
import {
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-electronics/08-communication-systems.md
 * No physics kit yet: waves are `plot`s on frames (no axes drawn), blocks are
 * `rect`s, the antenna is a `segment`, the Earth is an open `polygon` arc.
 *
 * Numbers: c = 3.00e8 m/s. λ = c/f: 3 kHz → 100 km (antenna λ/4 = 25 km),
 * 1 MHz → 300 m (75 m), 100 MHz → 3 m (75 cm), 1.8 GHz → 16.7 cm (4.2 cm).
 * 500 km: sound at 343 m/s takes 1458 s ≈ 24 min; radio 1.7 ms.
 * Samples: 3.4 + 3.2 sin(2πt/8) at t = 0…7 → 3, 6, 7, 6, 3, 1, 0, 1.
 * Phone: 8000 samples/s × 8 bits = 64 000 bits/s. Range d = √(2Rh), R = 6.4e6 m.
 */

type Entities = Record<string, Entity>;

const C = 3.0e8;
const R_EARTH = 6.4e6;

// ── Carriers and antennas ───────────────────────────────────────────────────
type Band = 'voice' | 'am' | 'fm' | 'phone';
const BANDS: Record<
	Band,
	{ f: string; lam: string; ant: string; antM: number; title: string; lines: string[] }
> = {
	voice: {
		f: '3 kHz',
		lam: '100 km',
		ant: '25 km',
		antM: C / 3e3 / 4,
		title: 'Voice signal: 3 kHz',
		lines: [
			'$\\lambda = c/f = 100$ km',
			'antenna $\\approx \\lambda/4 = 25$ km',
			'almost 3 × Mount Everest: impossible'
		]
	},
	am: {
		f: '1 MHz',
		lam: '300 m',
		ant: '75 m',
		antM: C / 1e6 / 4,
		title: 'AM radio carrier: 1 MHz',
		lines: [
			'$\\lambda = c/f = 300$ m',
			'antenna $\\approx \\lambda/4 = 75$ m',
			'a mast as tall as a 25-storey building'
		]
	},
	fm: {
		f: '100 MHz',
		lam: '3 m',
		ant: '75 cm',
		antM: C / 1e8 / 4,
		title: 'FM radio carrier: 100 MHz',
		lines: [
			'$\\lambda = c/f = 3$ m',
			'antenna $\\approx \\lambda/4 = 75$ cm',
			'about the length of your arm'
		]
	},
	phone: {
		f: '1.8 GHz',
		lam: '16.7 cm',
		ant: '4.2 cm',
		antM: C / 1.8e9 / 4,
		title: 'Mobile phone: 1.8 GHz',
		lines: [
			'$\\lambda = c/f = 16.7$ cm',
			'antenna $\\approx \\lambda/4 = 4.2$ cm',
			'small enough to fit inside the phone'
		]
	}
};
const metricsOf = (b: Band) => ({ f: BANDS[b].f, lam: BANDS[b].lam, ant: BANDS[b].ant });
const UNKNOWN = { f: '?', lam: '?', ant: '?' };

/** Deterministic "random" numbers in −1…1 for the noise. */
const rnd = (k: number) => {
	const s = Math.sin(k * 12.9898 + 4.1414) * 43758.5453;
	return 2 * (s - Math.floor(s)) - 1;
};

// ── Step 1: a voice 500 km away ─────────────────────────────────────────────
function farAway(): Entities {
	const out: Entities = {
		q: text(400, 50, 'How does a voice ride on a radio wave?', { size: 22, tone: 'unknown' }),
		person: counter(90, 180, { style: 'person', r: 32, tone: 'accent' }),
		personL: text(90, 235, 'commentator, Kolkata', { size: 15 }),
		gap: segment(200, 180, 600, 180, { width: 2.5, dashed: true, tone: 'muted' }),
		gapL: text(400, 160, 'about 500 km', { size: 17 }),
		radio: rect(625, 150, 110, 60, { tone: 'blue', fill: 0.2, width: 2.5 }),
		radioS: counter(655, 180, { r: 15, tone: 'blue' }),
		radioA: segment(715, 150, 735, 100, { width: 2.5 }),
		radioL: text(680, 235, 'your radio, Patna', { size: 15 }),
		tbl: table(
			130,
			280,
			[
				['wave', 'time to travel 500 km'],
				['sound, 343 m/s', '24 minutes'],
				['radio, $3.00 \\times 10^8$ m/s', '1.7 ms']
			],
			{ colW: [300, 240], rowH: 40, header: true, size: 17 }
		)
	};
	[24, 40, 56].forEach((r, i) => {
		const pts: number[] = [];
		for (let a = -40; a <= 40; a += 10) {
			const t = (a * Math.PI) / 180;
			pts.push(110 + r * Math.cos(t), 170 + r * Math.sin(t));
		}
		out[`snd${i}`] = polygon(pts, { open: true, width: 2, tone: 'accent', alpha: 1 - i * 0.3 });
	});
	return out;
}

// ── Step 2: the chain ───────────────────────────────────────────────────────
const BLOCKS: [name: string, l1: string, l2: string][] = [
	['message', 'your voice', 'or music'],
	['transmitter', 'puts it on', 'a radio wave'],
	['channel', 'air, cable or', 'optical fibre'],
	['receiver', 'takes it back', 'off the wave'],
	['user', 'a speaker turns', 'it into sound']
];
function chain(): Entities {
	const out: Entities = {};
	BLOCKS.forEach(([name, l1, l2], i) => {
		const cx = 95 + 152.5 * i;
		out[`blk${i}`] = rect(cx - 62, 160, 124, 70, {
			tone: i === 2 ? 'teal' : 'blue',
			fill: 0.15,
			width: 2.5
		});
		out[`blk${i}N`] = text(cx, 195, name, { size: 16 });
		out[`blk${i}a`] = text(cx, 258, l1, { size: 14, tone: 'muted' });
		out[`blk${i}b`] = text(cx, 280, l2, { size: 14, tone: 'muted' });
		if (i < 4) out[`ar${i}`] = segment(cx + 64, 195, cx + 89, 195, { width: 2.5, arrow: 'end' });
	});
	out.noise = segment(400, 350, 400, 300, { width: 2.5, arrow: 'end', tone: 'error' });
	out.noiseL = text(400, 372, 'noise gets added here', { size: 15, tone: 'error' });
	out.mic = text(95, 130, 'microphone', { size: 14, tone: 'accent' });
	return out;
}

// ── Step 3: an antenna for a voice? ─────────────────────────────────────────
const FV: Frame = { x: 50, y: 110, w: 290, h: 110, xmin: 0, xmax: 1, ymin: -1.2, ymax: 1.2 };
function antennaQuestion(revealed: boolean) {
	return {
		scene: {
			entities: {
				vL: text(195, 80, 'voice signal: 3 kHz', { size: 16, tone: 'accent' }),
				vAxis: segment(FV.x, sy(FV, 0), FV.x + FV.w, sy(FV, 0), { width: 1.5, tone: 'muted' }),
				voice: plot(
					FV,
					sample(FV, (t) => Math.sin(2 * Math.PI * 3 * t), 120),
					{ tone: 'accent' }
				),
				vNote: text(195, 250, 'from the microphone', { size: 14, tone: 'muted' }),
				feed: segment(355, 165, 420, 165, { width: 2.5, arrow: 'end' }),
				ground: segment(400, 400, 560, 400, { width: 2.5, tone: 'muted' }),
				mast: segment(470, 400, 470, 70, {
					width: 4,
					dashed: !revealed,
					tone: revealed ? 'result' : 'unknown'
				}),
				who: counter(510, 384, { style: 'person', r: 14, tone: 'ink' }),
				mastL: text(482, 230, revealed ? '25 km' : '?', {
					size: revealed ? 20 : 30,
					anchor: 'start',
					tone: revealed ? 'result' : 'unknown'
				}),
				mastN: text(470, 50, 'antenna $\\approx \\tfrac14$ of a wavelength', { size: 15 }),
				work: panel(
					590,
					90,
					190,
					revealed
						? [
								'$\\lambda = c \\div f$',
								'$= 3.00 \\times 10^8 \\div 3000$',
								'$= 100\\,000$ m',
								'antenna = 25 km'
							]
						: ['$\\lambda = c \\div f$', 'antenna = ?'],
					{ title: 'Wavelength', size: 15 }
				),
				ev1: text(685, 300, revealed ? 'almost 3 × the height' : '', { size: 15 }),
				ev2: text(685, 324, revealed ? 'of Mount Everest' : '', { size: 15 })
			}
		},
		metrics: revealed ? metricsOf('voice') : { f: '3 kHz', lam: '?', ant: '?' }
	};
}

// ── Step 4: higher frequency, shorter antenna ───────────────────────────────
const LOGX = (e: number) => 80 + (e + 2) * 90;
const RULER: string[] = ['1 cm', '10 cm', '1 m', '10 m', '100 m', '1 km', '10 km', '100 km'];
function antennas(b: Band) {
	const d = BANDS[b];
	const x = LOGX(Math.log10(d.antM));
	const out: Entities = {
		work: panel(190, 40, 420, d.lines, { title: d.title, size: 17 }),
		ruler: segment(LOGX(-2), 330, LOGX(5), 330, { width: 2.5 }),
		rulerL: text(395, 400, 'antenna length (each step is 10 times longer)', {
			size: 15,
			tone: 'muted'
		}),
		mark: segment(x, 262, x, 322, { width: 3, arrow: 'end', tone: 'result' }),
		markL: text(x, 245, d.ant, { size: 18, tone: 'result' })
	};
	RULER.forEach((l, i) => {
		const tx = LOGX(i - 2);
		out[`tk${i}`] = segment(tx, 322, tx, 338, { width: 2 });
		out[`tk${i}L`] = text(tx, 358, l, { size: 14 });
	});
	return { scene: { entities: out }, metrics: metricsOf(b) };
}

// ── Step 5: modulation ──────────────────────────────────────────────────────
type Mode = 'msg' | 'carrier' | 'am' | 'fm';
const FM5: Frame = { x: 60, y: 70, w: 440, h: 270, xmin: 0, xmax: 1, ymin: -1.8, ymax: 1.8 };
const FC = 20; // carrier cycles shown
const FMSG = 2; // message cycles shown
const msg = (t: number) => Math.sin(2 * Math.PI * FMSG * t);
const WAVES: Record<Mode, (t: number) => number> = {
	msg,
	carrier: (t) => Math.sin(2 * Math.PI * FC * t),
	am: (t) => (1 + 0.6 * msg(t)) * Math.sin(2 * Math.PI * FC * t),
	// instantaneous frequency FC + 8·msg(t) cycles per unit time
	fm: (t) => Math.sin(2 * Math.PI * FC * t - (8 / FMSG) * (Math.cos(2 * Math.PI * FMSG * t) - 1))
};
const MODES: Record<Mode, { title: string; lines: string[]; band: Band; tone: Tone }> = {
	msg: {
		title: 'The message',
		lines: ['your voice as a signal:', 'slow, about 3 kHz,', 'too slow to send alone'],
		band: 'voice',
		tone: 'accent'
	},
	carrier: {
		title: 'The carrier',
		lines: ['a fast, steady wave', 'that suits a short', 'antenna: here 1 MHz'],
		band: 'am',
		tone: 'blue'
	},
	am: {
		title: 'AM: amplitude modulation',
		lines: ['the carrier’s height', 'follows the message', '(dashed outline)'],
		band: 'am',
		tone: 'result'
	},
	fm: {
		title: 'FM: frequency modulation',
		lines: ['the carrier’s spacing', 'follows the message:', 'tight where it is high'],
		band: 'fm',
		tone: 'result'
	}
};
function modulation(m: Mode) {
	const d = MODES[m];
	const env = (sgn: number) => (t: number) => sgn * (1 + 0.6 * msg(t));
	const isAm = m === 'am';
	return {
		scene: {
			entities: {
				base: segment(FM5.x, sy(FM5, 0), FM5.x + FM5.w, sy(FM5, 0), { width: 1.5, tone: 'muted' }),
				timeL: text(FM5.x + FM5.w, FM5.y + FM5.h + 18, 'time →', { size: 14, anchor: 'end' }),
				envT: plot(FM5, sample(FM5, env(1), 80), {
					tone: 'muted',
					dashed: true,
					alpha: isAm ? 1 : 0
				}),
				envB: plot(FM5, sample(FM5, env(-1), 80), {
					tone: 'muted',
					dashed: true,
					alpha: isAm ? 1 : 0
				}),
				wave: plot(FM5, sample(FM5, WAVES[m], 600), { tone: d.tone, width: 2 }),
				work: panel(530, 80, 245, d.lines, { title: d.title, size: 16 }),
				note: text(280, 395, 'Not to scale: a real carrier is hundreds of times faster.', {
					size: 14,
					tone: 'muted'
				})
			}
		},
		metrics: metricsOf(d.band)
	};
}

// ── Step 6: sampling and binary ─────────────────────────────────────────────
const FD: Frame = { x: 120, y: 60, w: 370, h: 280, xmin: 0, xmax: 8, ymin: 0, ymax: 7.5 };
const voiceLevel = (t: number) => 3.4 + 3.2 * Math.sin((2 * Math.PI * t) / 8);
const LEVELS = [0, 1, 2, 3, 4, 5, 6, 7].map((t) => Math.round(voiceLevel(t)));
const bin3 = (n: number) => n.toString(2).padStart(3, '0');
function sampling(n: number) {
	const out: Entities = {
		curve: plot(FD, sample(FD, voiceLevel, 120), { tone: 'accent' }),
		levelsL: text(70, 40, 'level in binary', { size: 14, tone: 'muted' }),
		work: panel(
			520,
			60,
			255,
			[
				`samples taken: ${n}`,
				'3 bits → $2^3 = 8$ levels',
				'phone: 8 bits → $2^8 = 256$',
				'8000 samples each second',
				'$8000 \\times 8 = 64\\,000$ bits/s'
			],
			{ title: 'Sampling a voice', size: 16 }
		)
	};
	for (let k = 0; k <= 7; k++) {
		out[`lv${k}`] = segment(FD.x, sy(FD, k), FD.x + FD.w, sy(FD, k), {
			width: 1,
			tone: 'muted',
			dashed: k > 0
		});
		out[`lv${k}L`] = text(FD.x - 10, sy(FD, k), bin3(k), {
			size: 14,
			anchor: 'end',
			tone: 'muted'
		});
	}
	LEVELS.forEach((lv, t) => {
		const on = t < n ? 1 : 0;
		const x = sx(FD, t);
		out[`st${t}`] = segment(x, sy(FD, 0), x, sy(FD, lv), { width: 2, tone: 'blue', alpha: on });
		out[`sm${t}`] = counter(x, sy(FD, lv), { r: 6, tone: 'blue', alpha: on });
		out[`cd${t}`] = text(x, 368, bin3(lv), { size: 15, tone: 'blue', alpha: on });
	});
	return { scene: { entities: out }, metrics: metricsOf('phone') };
}

// ── Step 7: noise ───────────────────────────────────────────────────────────
const FA: Frame = { x: 60, y: 50, w: 420, h: 140, xmin: 0, xmax: 9, ymin: -0.5, ymax: 5.5 };
const FB: Frame = { ...FA, y: 235 };
const BITS = '011110111';
function noisy(N: number) {
	const analog = (t: number) => 2.5 + 2 * Math.sin((2 * Math.PI * t) / 4.5);
	const ana: number[] = [];
	const dig: number[] = [];
	for (let k = 0; k <= 90; k++) {
		const t = k / 10;
		ana.push(t, analog(t) + N * rnd(k));
		const bit = BITS[Math.min(8, Math.floor(t))] === '1' ? 5 : 0;
		dig.push(t, bit + N * rnd(k + 100));
	}
	const out: Entities = {
		aL: text(270, 34, 'music: a smooth signal', { size: 15, tone: 'accent' }),
		aBase: segment(FA.x, sy(FA, 0), FA.x + FA.w, sy(FA, 0), { width: 1.5, tone: 'muted' }),
		clean: plot(FA, sample(FA, analog, 90), { tone: 'muted', dashed: true }),
		ana: plot(FA, ana, { tone: 'accent', width: 2 }),
		dL: text(270, 219, 'digital pulses: 0 V or 5 V', { size: 15, tone: 'blue' }),
		dBase: segment(FB.x, sy(FB, 0), FB.x + FB.w, sy(FB, 0), { width: 1.5, tone: 'muted' }),
		line: segment(FB.x, sy(FB, 2.5), FB.x + FB.w, sy(FB, 2.5), {
			width: 1.5,
			dashed: true,
			tone: 'error'
		}),
		lineL: text(FB.x + FB.w + 8, sy(FB, 2.5), '2.5 V', {
			size: 14,
			anchor: 'start',
			tone: 'error'
		}),
		dig: plot(FB, dig, { tone: 'blue', width: 2 }),
		readL: text(22, 405, 'read:', { size: 15, anchor: 'start' }),
		work: panel(
			530,
			70,
			245,
			[
				`music wobbles by ${Math.round((N / 2) * 100)}%`,
				'pulses read: 9 of 9 right',
				'clean pulses sent on'
			],
			{ title: N > 0 ? `Noise: up to ${N.toFixed(1)} V` : 'Noise: none', size: 16 }
		)
	};
	[...BITS].forEach((b, i) => {
		out[`rd${i}`] = text(sx(FB, i + 0.5), 405, b, { size: 16, tone: 'result' });
	});
	return { scene: { entities: out }, metrics: metricsOf('phone') };
}

// ── Step 8: how far a tower reaches ─────────────────────────────────────────
const EC = { x: 120, y: 1000 };
const ER = 700;
const HPX = 0.5; // scene units per metre of tower (exaggerated)
const rangeKm = (h: number) => Math.sqrt(2 * R_EARTH * h) / 1000;
const onEarth = (a: number) => [EC.x + ER * Math.sin(a), EC.y - ER * Math.cos(a)];
function tower(h: number) {
	const hp = HPX * h;
	const top = EC.y - ER - hp;
	const th = Math.acos(ER / (ER + hp));
	const [tX, tY] = onEarth(th);
	const ground: number[] = [];
	for (let x = 30; x <= 520; x += 10) ground.push(x, EC.y - Math.sqrt(ER * ER - (x - EC.x) ** 2));
	const cover: number[] = [];
	for (let i = 0; i <= 12; i++) cover.push(...onEarth((th * i) / 12));
	const [mX, mY] = onEarth(th / 2);
	const d = rangeKm(h).toFixed(1);
	return {
		scene: {
			entities: {
				earth: polygon(ground, { open: true, width: 3, tone: 'teal' }),
				earthL: text(110, 395, 'Earth’s surface', { size: 14, tone: 'teal' }),
				cover: polygon(cover, { open: true, width: 6, tone: 'result' }),
				tower: rect(EC.x - 6, top, 12, hp, { tone: 'accent', fill: 0.5 }),
				towerL: text(EC.x - 14, top + hp / 2 - 8, `h = ${h} m`, { size: 15, anchor: 'end' }),
				sight: segment(EC.x, top, tX!, tY!, { width: 2, dashed: true, tone: 'result' }),
				sightL: text((EC.x + tX!) / 2 + 12, (top + tY!) / 2 - 12, 'line of sight', {
					size: 14,
					anchor: 'start',
					tone: 'result'
				}),
				dL: text(mX!, mY! + 28, `d = ${d} km`, { size: 16, tone: 'result' }),
				scale: text(650, 405, 'picture not to scale', { size: 14, tone: 'muted' }),
				work: panel(
					440,
					40,
					335,
					[
						'$(R + h)^2 = R^2 + d^2$',
						'$d^2 = 2Rh + h^2 \\approx 2Rh$',
						`$d = \\sqrt{2 \\times 6.4 \\times 10^6 \\times ${h}}$ m`,
						`$d \\approx ${d}$ km`
					],
					{ title: `Tower ${h} m tall`, size: 16, highlight: 3 }
				)
			}
		},
		metrics: metricsOf('fm')
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const mini = (y: number): Frame => ({
		x: 40,
		y,
		w: 300,
		h: 70,
		xmin: 0,
		xmax: 1,
		ymin: -1.8,
		ymax: 1.8
	});
	const out: Entities = {};
	const rows: [Mode | 'dig', string, number][] = [
		['am', 'AM: height follows the message', 60],
		['fm', 'FM: spacing follows the message', 175],
		['dig', 'Digital: 1s and 0s beat noise', 290]
	];
	rows.forEach(([m, name, y], i) => {
		const F = mini(y);
		const fn =
			m === 'dig'
				? (t: number) => ('01101001'[Math.min(7, Math.floor(t * 8))] === '1' ? 1.4 : -1.4)
				: WAVES[m];
		out[`r${i}`] = plot(F, sample(F, fn, m === 'dig' ? 400 : 600), {
			tone: m === 'dig' ? 'blue' : 'result',
			width: 2
		});
		out[`r${i}L`] = text(190, y + 92, name, { size: 15 });
	});
	out.rules = panel(
		380,
		50,
		395,
		[
			'source → transmitter → channel → receiver',
			'antenna ≈ λ/4, with $\\lambda = c/f$',
			'so voices ride on fast carriers',
			'AM: height; FM: frequency',
			'digital: sample, write in binary',
			'tower range: $d = \\sqrt{2Rh}$'
		],
		{ title: 'Rules', size: 16 }
	);
	return out;
}

const lesson: LessonInput = {
	id: 'communication-systems',
	title: 'Signals, modulation and communication',
	summary:
		'A cricket commentary reaches a radio 500 km away in under 2 milliseconds. Find out how a voice rides a radio wave, and why digital signals beat noise.',
	level: 'advanced',
	minutes: 11,
	version: 1,
	requires: ['electromagnetic-waves', 'logic-gates'],
	metrics: [
		{ key: 'f', label: 'Frequency' },
		{ key: 'lam', label: 'Wavelength' },
		{ key: 'ant', label: 'Antenna (λ/4)' }
	],
	goals: [
		{ text: 'Name the parts of a communication system', step: 2 },
		{ text: 'Explain why signals need a high-frequency carrier, using λ = c/f', step: 4 },
		{ text: 'Tell AM from FM', step: 5 },
		{ text: 'Explain how a digital signal is made and why it resists noise', step: 7 },
		{ text: 'Work out how far a tower’s signal reaches', step: 8 }
	],
	steps: [
		{
			short: 'A voice far away',
			chapter: 'problem',
			title: 'Live from 500 km away',
			body: [
				'A commentator in Kolkata describes the last over of a cricket match. In Patna, about 500 km away, you hear every word on the radio, with no delay you can notice.',
				'Sound in air would take 24 minutes to travel that far, and would fade out long before. The voice must travel some other way. <b>How does a voice ride on a radio wave?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A radio wave is an electromagnetic wave, like light. It crosses 500 km in $500\\,000 \\div (3.00 \\times 10^8) = 0.0017$ s.'
			},
			changes: [
				'+ commentator and radio, 500 km apart',
				'+ table of travel times',
				'+ the question'
			],
			metrics: UNKNOWN,
			scene: { entities: farAway() }
		},
		{
			short: 'The chain',
			chapter: 'insight',
			title: 'Every link has the same parts',
			body: [
				'Every communication system, from radio to a phone call to Wi-Fi, has the same chain. A microphone turns your voice into an electrical signal: the <b>message</b>. The <b>transmitter</b> sends it out, the <b>channel</b> (air, a cable or an optical fibre) carries it, and the <b>receiver</b> picks it up and turns it back.',
				'On the way, the channel adds <b>noise</b>: random, unwanted signals, like the hiss between radio stations. A good system has to beat it.'
			],
			callout: {
				kind: 'concept',
				text: 'A transducer changes energy from one form to another: a microphone turns sound into an electrical signal, and a loudspeaker does the reverse.'
			},
			changes: [
				'− commentator, radio and table',
				'+ five blocks: message, transmitter, channel, receiver, user',
				'+ noise arrow'
			],
			metrics: UNKNOWN,
			scene: { entities: chain() }
		},
		{
			short: 'An antenna for a voice',
			chapter: 'predict',
			title: 'Why not send the voice itself?',
			body: [
				'Why not send the voice signal straight out as a radio wave? An antenna works well only if it is about a <b>quarter of a wavelength</b> long. The signal from a microphone vibrates about 3000 times a second: 3 kHz.',
				'How long would its antenna have to be?'
			],
			revealBody: [
				'<b>About 25 km.</b> The wavelength is $\\lambda = c/f = (3.00 \\times 10^8\\ \\text{m/s}) \\div (3000\\ \\text{Hz}) = 100\\,000$ m, or 100 km, and a quarter of that is 25 km: almost three times as tall as Mount Everest.'
			],
			callout: {
				kind: 'warn',
				text: 'Any old wire is not a good antenna. One much shorter than a quarter wavelength sends out almost nothing at that frequency.'
			},
			changes: [
				'− the chain',
				'+ the voice signal and an antenna of unknown height',
				'~ (after you answer) the working and the height appear'
			],
			metrics: antennaQuestion(false).metrics,
			predict: {
				question: 'A 3 kHz signal needs an antenna about…',
				choices: [
					{
						text: '4 cm long, like the one inside a phone',
						hint: 'A phone sends waves of about 1.8 GHz, 600 000 times higher in frequency, so its waves are far shorter.'
					},
					{
						text: '75 m tall, like a radio mast',
						hint: 'That suits AM radio waves of about 1 MHz. Work out the wavelength of a 3 kHz wave with $\\lambda = c/f$.'
					},
					{ text: '25 km tall', correct: true },
					{
						text: 'any length: an antenna only needs to be metal',
						hint: 'A wire much shorter than a quarter wavelength sends out almost nothing. Its length has to suit the wave.'
					}
				]
			},
			scene: antennaQuestion(false).scene,
			live: ({ revealed }) => (revealed ? antennaQuestion(true) : {})
		},
		{
			short: 'Faster carriers',
			chapter: 'explore',
			title: 'Higher frequency, shorter antenna',
			body: [
				'The wavelength is $\\lambda = c/f$, so <b>a higher frequency means a shorter wave</b>, and a shorter antenna. Switch between the four.',
				'Each step on the ruler is 10 times longer than the one before. Going from 3 kHz to 1.8 GHz makes the frequency 600 000 times higher, so the antenna shrinks from 25 km to 4.2 cm.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why your phone, your FM radio and Wi-Fi all use very high frequencies: their antennas fit in your hand.'
			},
			changes: [
				'− voice signal and mast',
				'+ a ruler of lengths, each step 10 times longer',
				'+ frequency switch'
			],
			metrics: antennas('am').metrics,
			interact: {
				kind: 'toggle',
				key: 'band',
				label: 'Signal',
				value: 'am',
				options: [
					{ value: 'voice', label: 'Voice 3 kHz' },
					{ value: 'am', label: 'AM 1 MHz' },
					{ value: 'fm', label: 'FM 100 MHz' },
					{ value: 'phone', label: 'Phone 1.8 GHz' }
				]
			},
			scene: antennas('am').scene,
			live: (v) => {
				const k = String(v.band);
				return antennas(k === 'voice' || k === 'fm' || k === 'phone' ? k : 'am');
			}
		},
		{
			short: 'AM and FM',
			chapter: 'explore',
			title: 'Riding on a carrier',
			body: [
				'The trick is to use a fast wave, the <b>carrier</b>, that suits a short antenna, and to let the slow voice signal change it. This is called <b>modulation</b>.',
				'Switch between the four. In <b>AM</b> (amplitude modulation) the voice changes the height of the carrier. In <b>FM</b> (frequency modulation) it changes how tightly the waves are packed. The receiver reads those changes back out: <b>demodulation</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'FM sounds cleaner than AM. Noise mostly changes a wave’s height, and an FM receiver ignores the height.'
			},
			changes: [
				'− ruler',
				'+ the message, the carrier, and the two ways to combine them',
				'+ switch'
			],
			metrics: modulation('msg').metrics,
			interact: {
				kind: 'toggle',
				key: 'mode',
				label: 'Wave',
				value: 'msg',
				options: [
					{ value: 'msg', label: 'Message' },
					{ value: 'carrier', label: 'Carrier' },
					{ value: 'am', label: 'AM' },
					{ value: 'fm', label: 'FM' }
				]
			},
			scene: modulation('msg').scene,
			live: (v) => {
				const k = String(v.mode);
				return modulation(k === 'carrier' || k === 'am' || k === 'fm' ? k : 'msg');
			}
		},
		{
			short: 'Voice to binary',
			chapter: 'derive',
			title: 'Turning a voice into numbers',
			body: [
				'Phones send numbers instead. Measure the signal at regular moments (<b>sampling</b>), and round each sample to the nearest of 8 levels. Write each level in binary with 3 bits, 0s and 1s: level 6 is 110, because $6 = 4 + 2$.',
				'Drag the slider to take the samples. A phone call takes 8000 samples each second and uses 8 bits for each, giving $2^8 = 256$ levels. That is $8000 \\times 8 = 64\\,000$ bits every second, all sent as pulses.'
			],
			callout: {
				kind: 'concept',
				text: 'In binary, each place is worth twice the one to its right: 4s, 2s and 1s. So 110 means $4 + 2 + 0 = 6$, and 111 is the top level, 7.'
			},
			changes: ['− waves', '+ the voice signal against 8 levels', '+ samples slider'],
			metrics: sampling(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Samples taken', min: 0, max: 8, step: 1, value: 0 }]
			},
			scene: sampling(0).scene,
			live: (v) => sampling(Math.max(0, Math.min(8, Math.round(Number(v.n)))))
		},
		{
			short: 'Noise',
			chapter: 'insight',
			title: 'Why digital beats noise',
			body: [
				'Every channel adds noise. Drag the slider to add more. The smooth music signal (top) gets fuzzy, and the receiver can’t tell which wiggles were in the music and which came from the noise.',
				'The digital pulses (bottom) get fuzzy too, but the receiver asks each one a single question: <b>above or below 2.5 V?</b> Every pulse still reads correctly, so the receiver can send on clean new pulses.'
			],
			callout: {
				kind: 'warn',
				text: 'Digital doesn’t win because its signal is stronger or faster. It wins because two widely spaced levels survive noise that would spoil a smooth signal.'
			},
			changes: ['− sampling picture', '+ a smooth signal and digital pulses', '+ noise slider'],
			metrics: noisy(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'noise', label: 'Noise (V)', min: 0, max: 0.8, step: 0.2, value: 0 }]
			},
			scene: noisy(0).scene,
			live: (v) => noisy(Math.max(0, Math.min(0.8, Math.round(Number(v.noise) * 5) / 5)))
		},
		{
			short: 'How far it reaches',
			chapter: 'derive',
			title: 'How far can a tower reach?',
			body: [
				'FM radio and TV waves (about 100 MHz) travel in straight lines, so a receiver must be able to “see” the top of the tower. The Earth’s curve hides everything beyond the line that just grazes the ground.',
				'The grazing line meets the Earth’s radius at a right angle, so Pythagoras gives $(R + h)^2 = R^2 + d^2$. The tiny $h^2$ can be dropped, leaving $d = \\sqrt{2Rh}$. Drag the height: <b>4 times as tall reaches only twice as far</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'AM waves (about 1 MHz) go much farther. They follow the Earth’s curve, and at night they also bounce off the ionosphere, a charged layer high in the air. That is how the commentary reaches Patna.'
			},
			changes: [
				'− signals',
				'+ the curved Earth, a tower and its line of sight',
				'+ height slider'
			],
			metrics: tower(100).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'h',
						label: 'Tower height (m)',
						min: 25,
						max: 300,
						value: 100,
						snaps: [25, 50, 100, 200, 300]
					}
				]
			},
			scene: tower(100).scene,
			live: (v) => {
				const h = Number(v.h);
				return tower([25, 50, 100, 200, 300].includes(h) ? h : 100);
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every system has a message, a <b>transmitter</b>, a <b>channel</b> that adds noise, and a <b>receiver</b>.</li><li>An antenna must be about $\\lambda/4$ long, with $\\lambda = c/f$, so voices ride on fast <b>carrier</b> waves.</li><li><b>AM</b> changes the carrier’s height; <b>FM</b> changes its frequency.</li><li><b>Digital</b>: sample the signal, write each sample in binary and send 1s and 0s; they survive noise.</li><li>A tower of height $h$ reaches about $d = \\sqrt{2Rh}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the last module. Radio waves and light travel at $c$, and that speed turns out to be the same for everyone, however fast they move.'
			},
			changes: ['− tower', '+ AM, FM and digital signals', '+ recap card'],
			metrics: metricsOf('fm'),
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A TV signal uses a 750 MHz carrier. How long should a $\\lambda/4$ antenna be, in cm?',
			answer: 10,
			tolerance: 0.1,
			unit: 'cm',
			explain:
				'$\\lambda = c/f = 3.00 \\times 10^8 / 7.5 \\times 10^8 = 0.40$ m, so $\\lambda/4 = 0.10$ m $= 10$ cm.'
		},
		{
			kind: 'choice',
			question: 'In FM radio, the message changes the carrier’s…',
			choices: [
				{ text: 'height (amplitude)' },
				{ text: 'frequency', correct: true },
				{ text: 'speed' },
				{ text: 'direction' }
			],
			explain: 'FM is frequency modulation; AM changes the carrier’s height.'
		},
		{
			kind: 'number',
			question:
				'A TV tower is 80 m tall. Using $d = \\sqrt{2Rh}$ with $R = 6.4 \\times 10^6$ m, how far does it reach, in km?',
			answer: 32,
			tolerance: 0.1,
			unit: 'km',
			explain:
				'$d = \\sqrt{2 \\times 6.4 \\times 10^6 \\times 80} = \\sqrt{1.024 \\times 10^9} = 32{,}000$ m $= 32$ km.'
		}
	]
};

export default lesson;
