import type { Entity, Tone } from '@dfs/engine';
import {
	circle,
	counter,
	panel,
	plot,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-quantum/06-energy-levels-and-lasers.md
 * No physics kit yet: spectra are polygon strips (400–700 nm across), the
 * energy ladders are segments and text, photons are wave packets drawn with
 * `plot` on a scene-unit frame (as in photons), and the laser tube is rects.
 *
 * hc = 1243 eV nm (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m/s, e = 1.60 × 10⁻¹⁹ C).
 * Hydrogen gaps from n = 2: 1.89 eV 658 nm, 2.55 eV 488 nm, 2.86 eV 435 nm,
 * 3.02 eV 411 nm. Sodium 589 nm = 2.11 eV. He–Ne 1.96 eV → 634 nm. Ruby
 * 1.79 eV → 694 nm. Population model: out = 10 + up − down = 2 × up.
 */

type Entities = Record<string, Entity>;

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

const HC = 1243;

/** Tone for light of a given wavelength (nm). */
function toneOf(nm: number): Tone {
	if (nm > 620) return 'error';
	if (nm > 590) return 'accent';
	if (nm > 570) return 'given';
	if (nm > 495) return 'result';
	if (nm > 470) return 'teal';
	if (nm >= 430) return 'blue';
	return 'unknown';
}

/** A wave packet from (x0, y0) to (x1, y1): one photon. */
function packet(x0: number, y0: number, x1: number, y1: number, wl: number, amp: number) {
	const len = Math.hypot(x1 - x0, y1 - y0);
	const ux = (x1 - x0) / len;
	const uy = (y1 - y0) / len;
	const n = Math.max(24, Math.round(len / 2));
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const s = (i / n) * len;
		const off = amp * Math.sin((Math.PI * i) / n) * Math.sin((2 * Math.PI * s) / wl);
		pts.push(x0 + ux * s - uy * off, y0 + uy * s + ux * off);
	}
	return pts;
}

const photon = (x0: number, y0: number, x1: number, y1: number, nm: number, amp = 9) =>
	plot(S, packet(x0, y0, x1, y1, nm / 30, amp), { tone: toneOf(nm), width: 2.5 });

// ── spectra ────────────────────────────────────────────────────────────────
const BANDS: [number, number, Tone][] = [
	[400, 450, 'unknown'],
	[450, 495, 'blue'],
	[495, 570, 'result'],
	[570, 590, 'given'],
	[590, 620, 'accent'],
	[620, 700, 'error']
];
const H_LINES = [656, 486, 434, 410];

/**
 * A 400–700 nm strip from x0 to x1: a rainbow with dark lines, or a dark
 * strip with bright lines. Returns its entities and the x of a wavelength.
 */
function strip(
	prefix: string,
	x0: number,
	x1: number,
	y: number,
	h: number,
	kind: 'rainbow' | 'dark',
	lines: number[]
) {
	const X = (nm: number) => x0 + ((nm - 400) * (x1 - x0)) / 300;
	const e: Entities = {};
	if (kind === 'rainbow')
		BANDS.forEach(([a, b, tone], i) => {
			e[`${prefix}b${i}`] = rect(X(a), y, X(b) - X(a), h, { tone, fill: 0.85 });
		});
	else e[`${prefix}bg`] = rect(x0, y, x1 - x0, h, { tone: 'ink', fill: 0.9 });
	lines.forEach((nm, i) => {
		e[`${prefix}l${i}`] =
			kind === 'rainbow'
				? rect(X(nm) - 1.5, y, 3, h, { tone: 'ink', fill: 1 })
				: rect(X(nm) - 2.5, y, 5, h, { tone: toneOf(nm), fill: 1 });
	});
	return { e, X };
}

// ── step 1: sunlight's dark lines ──────────────────────────────────────────
function puzzle(): Entities {
	const sun = strip('s', 260, 760, 100, 70, 'rainbow', [410, 434, 486, 518, 589, 656]);
	const hyd = strip('h', 260, 760, 270, 40, 'dark', [656]);
	return {
		sun: counter(70, 140, { r: 26, tone: 'given', text: '' }),
		beam: segment(96, 140, 152, 140, { width: 3, tone: 'given' }),
		prism: polygon([140, 180, 175, 100, 210, 180], { tone: 'blue', fill: 0.2 }),
		out: segment(214, 140, 250, 140, { width: 2.5, arrow: 'end' }),
		sunL: text(510, 75, 'sunlight, spread out finely', { size: 16 }),
		...sun.e,
		t589: text(sun.X(589), 190, '589', { size: 14, tone: 'given' }),
		t656: text(sun.X(656), 190, '656', { size: 14, tone: 'error' }),
		link: segment(sun.X(656), 204, sun.X(656), 268, { width: 1.5, tone: 'muted', dashed: true }),
		hL: text(470, 250, 'hydrogen glowing: 656 nm', { size: 16 }),
		...hyd.e,
		why: text(510, 380, 'Why are these colours missing?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: hydrogen's ladder (105 scene units per eV, 0 eV at y 40) ──────
const LEVEL = (n: number) => -13.6 / (n * n);
const ladY = (n: number) => 40 + 105 * -LEVEL(n);
/** Gaps up from n = 2, by the wavelength that fits them. */
const FITS: Record<number, { to: number; gap: string }> = {
	658: { to: 3, gap: '1.89' },
	488: { to: 4, gap: '2.55' },
	435: { to: 5, gap: '2.86' },
	411: { to: 6, gap: '3.02' }
};
const SNAPS = [411, 435, 460, 488, 520, 589, 620, 658, 690];

function ladder(): Entities {
	const e: Entities = {
		zero: segment(90, 40, 330, 40, { width: 1.5, tone: 'muted', dashed: true }),
		zeroL: text(340, 40, '0 eV (free)', { size: 14, tone: 'muted', anchor: 'start' })
	};
	for (let n = 2; n <= 6; n++) e[`lv${n}`] = segment(90, ladY(n), 330, ladY(n), { width: 2.5 });
	e.lvL2 = text(80, ladY(2), '$n = 2$', { size: 14, anchor: 'end' });
	e.lvL3 = text(80, ladY(3), '$n = 3$', { size: 14, anchor: 'end' });
	e.lvL4 = text(80, ladY(4), '$n = 4$', { size: 14, anchor: 'end' });
	e.lvL5 = text(80, ladY(5) + 4, '5, 6', { size: 14, anchor: 'end' });
	e.lvE2 = text(340, ladY(2), '−3.40 eV', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE3 = text(340, ladY(3), '−1.51 eV', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE4 = text(340, ladY(4), '−0.85 eV', { size: 14, anchor: 'start', tone: 'muted' });
	return e;
}

function absorb(raw: number) {
	const nm = SNAPS.reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));
	const ev = (HC / nm).toFixed(2);
	const fit = FITS[nm];
	const tone = toneOf(nm);
	const e: Entities = {
		...ladder(),
		ph1: text(600, 150, `photon: ${nm} nm`, { size: 18, tone }),
		ph2: text(600, 180, `${ev} eV`, { size: 16 })
	};
	if (fit) {
		e.ghost = counter(210, ladY(2), { r: 9, tone: 'blue', text: '', alpha: 0.3 });
		e.el = counter(210, ladY(fit.to), { r: 9, tone: 'blue', text: '' });
		e.jump = segment(255, ladY(2) - 4, 255, ladY(fit.to) + 4, { width: 3.5, arrow: 'end', tone });
		e.v1 = text(600, 290, `absorbed: 2 → ${fit.to}`, { size: 18, tone: 'result' });
		e.v2 = text(600, 325, `${fit.gap} eV = the gap from 2 to ${fit.to}`, { size: 16 });
	} else {
		e.el = counter(210, ladY(2), { r: 9, tone: 'blue', text: '' });
		e.ph = photon(470, 230, 650, 230, nm);
		e.phA = segment(462, 230, 428, 230, { width: 2.5, arrow: 'end', tone });
		e.v1 = text(600, 290, 'passes straight through', { size: 18, tone: 'muted' });
		e.v2 = text(600, 325, `no gap is ${ev} eV`, { size: 16 });
	}
	return {
		scene: { entities: e },
		metrics: { gap: fit ? `${fit.gap} eV` : 'none fits', lam: `${nm} nm`, out: '—' }
	};
}

// ── step 3: emission and absorption lined up ───────────────────────────────
function bothWays(): Entities {
	const hot = strip('a', 230, 750, 90, 50, 'dark', H_LINES);
	const cool = strip('c', 230, 750, 230, 50, 'rainbow', H_LINES);
	const e: Entities = {
		aL: text(490, 68, 'hot hydrogen glowing', { size: 16 }),
		...hot.e,
		...cool.e,
		cL: text(490, 302, 'white light through cool hydrogen', { size: 16 }),
		beam: segment(30, 300, 205, 300, { width: 3, tone: 'ink', arrow: 'end' }),
		gas: circle(115, 300, 38, { tone: 'muted', filled: true }),
		gasL: text(115, 365, 'cool gas', { size: 15, tone: 'muted' }),
		s1: segment(115, 258, 115, 222, { width: 2, arrow: 'end', tone: 'error' }),
		s2: segment(88, 272, 62, 244, { width: 2, arrow: 'end', tone: 'error' }),
		s3: segment(142, 272, 168, 244, { width: 2, arrow: 'end', tone: 'error' }),
		g1: text(115, 178, 'given out again', { size: 14 }),
		g2: text(115, 200, 'in every direction', { size: 14 })
	};
	H_LINES.forEach((nm, i) => {
		e[`j${i}`] = segment(hot.X(nm), 143, hot.X(nm), 227, {
			width: 1.5,
			tone: 'muted',
			dashed: true
		});
	});
	return e;
}

// ── step 4: sodium vapour ──────────────────────────────────────────────────
function sodium(revealed: boolean) {
	const e: Entities = {
		lamp: counter(90, 120, { r: 22, tone: 'given', text: '' }),
		lampL: text(90, 165, 'sodium lamp', { size: 15 }),
		lampL2: text(90, 190, '589 nm, 2.11 eV', { size: 14, tone: 'given' }),
		torch: rect(30, 285, 50, 30, { tone: 'muted', fill: 0.8 }),
		torchL: text(55, 340, 'white torch', { size: 14, tone: 'muted' }),
		b1: segment(80, 300, 190, 300, { width: 3, tone: 'ink' }),
		gas: circle(230, 300, 40, { tone: 'given', filled: true }),
		gasL: text(230, 365, 'cool sodium vapour', { size: 14, tone: 'muted' }),
		b2: segment(270, 300, 345, 300, { width: 3, tone: 'ink' }),
		prism: polygon([330, 340, 365, 260, 400, 340], { tone: 'blue', fill: 0.2 }),
		b3: segment(402, 300, 434, 300, { width: 2.5, arrow: 'end' })
	};
	if (revealed) {
		const sp = strip('n', 440, 770, 275, 50, 'rainbow', [589]);
		Object.assign(e, sp.e);
		e.miss = text(sp.X(589), 350, '589 nm missing', { size: 15, tone: 'given' });
	} else {
		e.box = rect(440, 275, 330, 50, { tone: 'muted', fill: 0, dashed: true });
		e.q = text(605, 300, '?', { size: 26, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: { gap: revealed ? '2.11 eV' : '?', lam: '589 nm', out: '—' }
	};
}

// ── step 5: absorption, spontaneous and stimulated emission ────────────────
const UP = 160;
const DOWN = 300;

function threeWays(mode: string) {
	const e: Entities = {
		lo: segment(300, DOWN, 500, DOWN, { width: 3 }),
		hi: segment(300, UP, 500, UP, { width: 3 }),
		loL: text(290, DOWN, 'lower', { size: 15, anchor: 'end', tone: 'muted' }),
		hiL: text(290, UP, 'upper', { size: 15, anchor: 'end', tone: 'muted' }),
		gapL: text(345, 230, 'gap 1.96 eV', { size: 15 }),
		red: text(400, 415, 'red light, 634 nm', { size: 15, tone: 'error' })
	};
	let out = '0 (for 1 in)';
	if (mode === 'spontaneous') {
		e.ghost = counter(400, UP, { r: 11, tone: 'blue', text: '', alpha: 0.3 });
		e.el = counter(400, DOWN, { r: 11, tone: 'blue', text: '' });
		e.move = segment(440, UP + 6, 440, DOWN - 6, { width: 2, arrow: 'end', dashed: true });
		e.o1 = photon(520, 210, 640, 120, 634);
		e.o1A = segment(644, 117, 666, 100, { width: 2.5, arrow: 'end', tone: 'error' });
		e.cap = text(400, 375, '0 in, 1 out, any direction, any moment', { size: 17 });
		out = '1 (for 0 in)';
	} else if (mode === 'stimulated') {
		e.ghost = counter(400, UP, { r: 11, tone: 'blue', text: '', alpha: 0.3 });
		e.el = counter(400, DOWN, { r: 11, tone: 'blue', text: '' });
		e.move = segment(440, UP + 6, 440, DOWN - 6, { width: 2, arrow: 'end', dashed: true });
		e.in = photon(60, 230, 200, 230, 634);
		e.inA = segment(205, 230, 245, 230, { width: 2.5, arrow: 'end', tone: 'error' });
		e.o1 = photon(560, 212, 700, 212, 634);
		e.o2 = photon(560, 248, 700, 248, 634);
		e.oA = segment(708, 230, 750, 230, { width: 2.5, arrow: 'end', tone: 'error' });
		e.cap = text(400, 375, '1 in, 2 identical out', { size: 17, tone: 'result' });
		out = '2 (for 1 in)';
	} else {
		e.ghost = counter(400, DOWN, { r: 11, tone: 'blue', text: '', alpha: 0.3 });
		e.el = counter(400, UP, { r: 11, tone: 'blue', text: '' });
		e.move = segment(440, DOWN - 6, 440, UP + 6, { width: 2, arrow: 'end', dashed: true });
		e.in = photon(60, 230, 200, 230, 634);
		e.inA = segment(205, 230, 245, 230, { width: 2.5, arrow: 'end', tone: 'error' });
		e.cap = text(400, 375, '1 photon in, 0 out', { size: 17 });
	}
	return { scene: { entities: e }, metrics: { gap: '1.96 eV', lam: '634 nm', out } };
}

// ── step 6: population inversion ───────────────────────────────────────────
function inversion(raw: number) {
	const up = Math.min(10, Math.max(0, Math.round(raw)));
	const out = 10 + up - (10 - up);
	const e: Entities = {
		box: rect(135, 180, 500, 100, { tone: 'muted', fill: 0, dashed: true }),
		boxL: text(385, 160, '10 atoms', { size: 15, tone: 'muted' }),
		inL: text(68, 305, '10 in', { size: 15, tone: 'error' }),
		outL: text(710, 320, `out: ${out}`, { size: 17, tone: out > 10 ? 'result' : 'ink' }),
		rule: text(385, 385, 'out = 10 + up − down', { size: 17 })
	};
	for (let i = 0; i < 10; i++) {
		const x = 160 + 50 * i;
		const on = i < up;
		e[`ru${i}`] = segment(x - 16, 205, x + 16, 205, { width: 2, tone: 'muted' });
		e[`rd${i}`] = segment(x - 16, 255, x + 16, 255, { width: 2, tone: 'muted' });
		e[`a${i}`] = counter(x, on ? 205 : 255, { r: 11, tone: on ? 'blue' : 'muted', text: '' });
	}
	for (let i = 0; i < 10; i++) {
		const x = 30 + 45 * (i % 2);
		const y = 195 + 18 * Math.floor(i / 2);
		e[`pi${i}`] = plot(S, packet(x, y, x + 30, y, 634 / 60, 5), { tone: 'error', width: 2 });
	}
	for (let i = 0; i < out; i++) {
		const x = 650 + 45 * (i % 3);
		const y = 180 + 18 * Math.floor(i / 3);
		e[`po${i}`] = plot(S, packet(x, y, x + 28, y, 634 / 60, 5), { tone: 'error', width: 2 });
	}
	e.verdict =
		up < 5
			? text(385, 335, 'more down than up: the light fades', { size: 17, tone: 'error' })
			: up === 5
				? text(385, 335, 'half and half: nothing gained', { size: 17, tone: 'muted' })
				: text(385, 335, 'more up than down: the light grows', { size: 17, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: { gap: '1.96 eV', lam: '634 nm', out: String(out) }
	};
}

// ── step 7: ruby's three levels and the laser tube ─────────────────────────
function laser(): Entities {
	return {
		g: segment(40, 380, 230, 380, { width: 3 }),
		m: segment(40, 230, 230, 230, { width: 3 }),
		p: segment(40, 110, 230, 110, { width: 3 }),
		gL: text(240, 380, 'ground', { size: 15, anchor: 'start', tone: 'muted' }),
		mL: text(240, 230, 'metastable, 1.79 eV', { size: 15, anchor: 'start', tone: 'muted' }),
		pL: text(240, 110, 'pump level', { size: 15, anchor: 'start', tone: 'muted' }),
		pump: segment(70, 376, 70, 114, { width: 3.5, arrow: 'end', tone: 'result' }),
		pumpL: text(70, 405, 'pump', { size: 14, tone: 'result' }),
		fast: segment(140, 114, 140, 226, { width: 2.5, arrow: 'end', tone: 'muted' }),
		fastL: text(152, 170, 'fast, $10^{-8}$ s', { size: 14, anchor: 'start', tone: 'muted' }),
		wait: text(140, 255, 'waits about 3 ms', { size: 14, tone: 'accent' }),
		las: segment(210, 234, 210, 376, { width: 3.5, arrow: 'end', tone: 'error' }),
		lasL: text(200, 405, 'laser light, 694 nm', { size: 14, tone: 'error' }),
		tube: rect(460, 200, 280, 60, { tone: 'error', fill: 0.12 }),
		m1: rect(448, 190, 12, 80, { tone: 'blue', fill: 0.8 }),
		m2: rect(740, 190, 7, 80, { tone: 'blue', fill: 0.35 }),
		m1L: text(454, 172, 'mirror', { size: 14, tone: 'muted' }),
		m2L: text(722, 172, 'lets 1% out', { size: 14, tone: 'muted' }),
		k1: photon(478, 215, 532, 215, 694, 6),
		k1A: segment(536, 215, 552, 215, { width: 2, arrow: 'end', tone: 'error' }),
		k2: photon(620, 245, 560, 245, 694, 6),
		k2A: segment(556, 245, 538, 245, { width: 2, arrow: 'end', tone: 'error' }),
		k3: photon(640, 215, 700, 215, 694, 6),
		k3A: segment(704, 215, 722, 215, { width: 2, arrow: 'end', tone: 'error' }),
		ruby: text(590, 285, 'ruby', { size: 14, tone: 'error' }),
		beam: segment(749, 230, 778, 230, { width: 4, arrow: 'end', tone: 'error' }),
		beamL: text(712, 320, 'laser beam', { size: 15, tone: 'error' })
	};
}

// ── step 8: your turn ──────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					50,
					365,
					[
						'$\\Delta E = 1.79$ eV',
						'$= 1.79 \\times 1.60 \\times 10^{-19}$ J',
						'$= 2.86 \\times 10^{-19}$ J',
						'$\\lambda = \\tfrac{hc}{\\Delta E} = 6.94 \\times 10^{-7}$ m',
						'$= 694$ nm, deep red'
					],
					{ title: 'Worked: ruby', size: 16, lineH: 44, highlight: 4 }
				),
				turn: panel(
					410,
					50,
					365,
					revealed
						? [
								'$\\Delta E = 20.66 - 18.70 = 1.96$ eV',
								'$= 3.14 \\times 10^{-19}$ J',
								'$\\lambda = 6.34 \\times 10^{-7}$ m $= 634$ nm',
								'red (measured 633 nm)'
							]
						: ['upper level 20.66 eV', 'lower level 18.70 eV', '$\\Delta E = ?$', '$\\lambda = ?$'],
					{ title: 'Your turn: helium–neon', size: 16, lineH: 44, highlight: revealed ? 2 : -1 }
				),
				k1: text(
					400,
					360,
					'$h = 6.63 \\times 10^{-34}$ J s,  $c = 3.00 \\times 10^{8}$ m/s,  $e = 1.60 \\times 10^{-19}$ C',
					{ size: 15, w: 740 }
				)
			}
		},
		metrics: {
			gap: revealed ? '1.96 eV' : '?',
			lam: revealed ? '634 nm' : '?',
			out: '—'
		}
	};
}

// ── step 9: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	const hot = strip('a', 30, 400, 110, 40, 'dark', H_LINES);
	const cool = strip('c', 30, 400, 210, 40, 'rainbow', H_LINES);
	return {
		aL: text(215, 88, 'hot hydrogen glowing', { size: 15 }),
		...hot.e,
		...cool.e,
		cL: text(215, 272, 'white light through cool hydrogen', { size: 15 }),
		rules: panel(
			430,
			50,
			345,
			[
				'Absorbed only if $hf$ = a gap',
				'Dark lines where bright ones were',
				'Stimulated emission: a twin',
				'Laser: more up than down',
				'$\\lambda = hc/\\Delta E \\approx 1243/\\Delta E$'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'energy-levels-and-lasers',
	title: 'Energy levels, spectra and lasers',
	summary:
		'Sunlight is missing a few exact colours, and a laser pointer’s photons are all identical twins. Both come from the same ladder of energy levels inside atoms.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['bohr-model'],
	metrics: [
		{ key: 'gap', label: 'Energy gap' },
		{ key: 'lam', label: 'Wavelength' },
		{ key: 'out', label: 'Photons out' }
	],
	goals: [
		{
			text: 'Explain why an atom absorbs only photons whose energy matches a gap between its levels',
			step: 2
		},
		{
			text: 'Explain why a cool gas makes dark lines at exactly the wavelengths it gives out when hot',
			step: 3
		},
		{ text: 'Describe absorption, spontaneous emission and stimulated emission', step: 5 },
		{
			text: 'Explain why a laser needs more atoms in the upper level than the lower one, and how a metastable level makes that possible',
			step: 7
		}
	],
	steps: [
		{
			short: 'Sunlight’s dark lines',
			chapter: 'problem',
			title: 'Why is sunlight missing some colours?',
			body: [
				'Spread sunlight out with a very good prism and the rainbow is crossed by hundreds of thin <b>dark lines</b>. Some colours are missing.',
				'One dark line sits at 656 nm, exactly where glowing hydrogen gave its bright red line in the last lesson. Another sits at 589 nm, the yellow of a sodium street lamp. <b>Why are these exact colours missing?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'These are called Fraunhofer lines, after the German lens maker who mapped hundreds of them in 1814.'
			},
			changes: [
				'+ sun, prism and its spectrum',
				'+ dark lines at 589 and 656 nm',
				'+ hydrogen’s bright red line'
			],
			metrics: { gap: '?', lam: '?', out: '—' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Fit the gap',
			chapter: 'explore',
			title: 'Which photons can an atom swallow?',
			body: [
				'The hydrogen atom here has its electron on level $n = 2$. A photon comes in. Drag the slider to change its colour.',
				'The atom can swallow the photon only if its energy <b>exactly matches</b> a gap between two levels. Then the photon vanishes and the electron jumps up. Any other photon passes straight through, as if the atom were not there.'
			],
			callout: {
				kind: 'concept',
				text: 'Lifting an electron to a higher level is called <b>exciting</b> the atom. In the glowing tube of the last lesson, fast electrons in the current did it by crashing into atoms.'
			},
			changes: [
				'− sun and spectra',
				'+ hydrogen’s energy ladder, electron on n = 2',
				'+ incoming photon',
				'+ slider: photon wavelength'
			],
			metrics: absorb(589).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'lam',
						label: 'Photon wavelength (nm)',
						min: 411,
						max: 690,
						value: 589,
						snaps: SNAPS
					}
				]
			},
			scene: absorb(589).scene,
			live: (v) => absorb(Number(v.lam))
		},
		{
			short: 'Same lines both ways',
			chapter: 'insight',
			title: 'Bright lines out, dark lines in',
			body: [
				'Hot hydrogen gives out four visible colours. Shine white light through cool hydrogen, and <b>exactly those four colours go missing</b>: the gaps that make a photon are the same gaps that swallow one.',
				'The excited atoms soon drop back and give out the photon again, but in a random direction. So very little of that colour carries on in the beam, and a dark line appears.'
			],
			callout: {
				kind: 'insight',
				text: 'The Sun’s outer gas absorbs light from the hotter layers below. Its dark lines match hydrogen, sodium, iron and more. In 1868, a yellow line seen during an eclipse watched from Guntur, India, matched no known element. It was a new one: helium, named after the Greek word for the Sun.'
			},
			changes: [
				'− ladder and photon',
				'+ emission and absorption spectra of hydrogen, lined up',
				'+ beam through a cool gas'
			],
			metrics: { gap: '1.89, 2.55, 2.86, 3.02 eV', lam: '656, 486, 434, 410 nm', out: '—' },
			scene: { entities: bothWays() }
		},
		{
			short: 'Sodium vapour',
			chapter: 'predict',
			title: 'White light through cool sodium vapour',
			body: [
				'A sodium street lamp glows yellow, at 589 nm. Now shine white light through cool sodium vapour and spread out what comes through. What do you see?'
			],
			revealBody: [
				'A full rainbow with <b>one dark line at 589 nm</b>. Cool sodium swallows exactly the photons hot sodium gives out, 2.11 eV, and lets every other colour through.'
			],
			callout: {
				kind: 'warn',
				text: 'A gas is not a coloured filter. It doesn’t let its own colour through: it takes its own colour out.'
			},
			changes: [
				'− hydrogen spectra',
				'+ sodium lamp',
				'+ white light through sodium vapour',
				'~ (after you answer) the spectrum appears'
			],
			metrics: sodium(false).metrics,
			predict: {
				question: 'Through cool sodium vapour, the spectrum is…',
				choices: [
					{
						text: 'only yellow: sodium lets its own colour through',
						hint: 'That is how a coloured filter works. Sodium atoms can only swallow photons that fit their gap, 2.11 eV, which is the yellow.'
					},
					{ text: 'a rainbow with a dark line at 589 nm', correct: true },
					{
						text: 'an ordinary rainbow: cool gas does nothing',
						hint: 'Cool atoms sit on their lowest level, ready to be lifted. That is exactly when they absorb.'
					},
					{
						text: 'a rainbow with the blue missing, the opposite of yellow',
						hint: 'Blue photons carry about 2.7 eV. No gap in sodium fits them here, so they pass straight through.'
					}
				]
			},
			scene: sodium(false).scene,
			live: ({ revealed }) => sodium(revealed === true)
		},
		{
			short: 'Three ways',
			chapter: 'explore',
			title: 'Absorb, emit, or copy',
			body: [
				'There are three ways an atom and light can meet. Switch between them.',
				'An atom can <b>absorb</b> a photon that fits its gap. An excited atom can drop down by itself, giving out a photon in a random direction at a random moment: <b>spontaneous emission</b>. Or a passing photon can trigger the drop: <b>stimulated emission</b>. Then out come two photons, identical twins, travelling together and in step.'
			],
			callout: {
				kind: 'concept',
				text: 'Einstein predicted stimulated emission in 1917. The twin has the same energy, the same direction and the same phase as the photon that triggered it.'
			},
			changes: [
				'− lamp and vapour',
				'+ two-level atom',
				'+ toggle: absorption, spontaneous or stimulated emission'
			],
			metrics: threeWays('absorption').metrics,
			interact: {
				kind: 'toggle',
				key: 'mode',
				label: 'Process',
				value: 'absorption',
				options: [
					{ value: 'absorption', label: 'absorption' },
					{ value: 'spontaneous', label: 'spontaneous emission' },
					{ value: 'stimulated', label: 'stimulated emission' }
				]
			},
			scene: threeWays('absorption').scene,
			live: (v) => threeWays(String(v.mode))
		},
		{
			short: 'More up than down',
			chapter: 'derive',
			title: 'When does light grow instead of fading?',
			body: [
				'Send 10 photons through 10 atoms, one photon meeting each atom. An excited atom adds a twin, one photon more. An atom on the lower level swallows its photon, one fewer. So <b>photons out = 10 + up − down</b>.',
				'Normally almost every atom sits on the lower level, so light fades. The light grows only when <b>more atoms are up than down</b>. Drag the slider to see it.'
			],
			callout: {
				kind: 'concept',
				text: 'More atoms in the upper level than in the lower one is called a <b>population inversion</b>. It is the key to every laser.'
			},
			changes: [
				'− the single atom',
				'+ a row of 10 atoms',
				'+ 10 photons in, photons out',
				'+ slider: atoms excited'
			],
			metrics: inversion(7).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'up', label: 'Atoms excited', min: 0, max: 10, step: 1, value: 7 }]
			},
			scene: inversion(7).scene,
			live: (v) => inversion(Number(v.up))
		},
		{
			short: 'Building a laser',
			chapter: 'insight',
			title: 'The trick: a level that waits',
			body: [
				'If you shine light on two-level atoms, the light pushes excited atoms back down as fast as it lifts others up. At best, half end up excited, never more. A laser uses a third level.',
				'A flash of green light <b>pumps</b> electrons up to a high level. They drop at once to a level just below, which is <b>metastable</b>: electrons wait there about 3 ms, about 300 000 times longer than usual. Soon more are up than down. One spontaneous photon starts a chain of twins, and mirrors bounce them back and forth through the ruby so the chain keeps growing.'
			],
			callout: {
				kind: 'warn',
				text: 'Laser light is not made of more powerful photons. Each ruby photon is an ordinary 1.79 eV photon. What is special is that they are <b>identical twins</b>: one colour, one direction, all in step.'
			},
			changes: [
				'− row of atoms',
				'+ ruby’s three levels: pump, metastable, ground',
				'+ laser tube with mirrors and beam'
			],
			metrics: { gap: '1.79 eV', lam: '694 nm', out: 'growing' },
			scene: { entities: laser() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The red helium–neon laser',
			body: [
				'The red lasers in school labs use neon atoms. The laser light comes from a drop between two neon levels, 20.66 eV and 18.70 eV above the lowest level. Follow the worked example: what is the laser’s wavelength, in nm?'
			],
			revealBody: [
				'$\\Delta E = 20.66 - 18.70 = 1.96$ eV $= 3.14 \\times 10^{-19}$ J.',
				'$\\lambda = \\tfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{3.14 \\times 10^{-19}} = 6.34 \\times 10^{-7}$ m $= 634$ nm, red. Careful measurement gives 632.8 nm; our rounded constants are a little off.'
			],
			callout: {
				kind: 'tip',
				text: 'Only the gap matters, not how high the levels are. Shortcut: $\\lambda \\approx \\tfrac{1243}{\\Delta E}$ with $\\lambda$ in nm and $\\Delta E$ in eV.'
			},
			changes: [
				'− ladder and tube',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The laser’s wavelength is … nm.',
				answer: 634,
				tolerance: 2,
				hints: [
					{
						values: [60, 60.2],
						text: 'That uses the whole 20.66 eV. The photon carries only the gap between the two levels.'
					},
					{
						values: [66, 66.5],
						text: 'That uses 18.70 eV. Subtract the two levels first: the photon carries the gap.'
					},
					{
						values: [694],
						text: 'That is ruby’s wavelength. Work out this gap, $20.66 - 18.70$, first.'
					}
				],
				otherHint:
					'Find $\\Delta E = 20.66 - 18.70$ eV, change it to joules (× $1.60 \\times 10^{-19}$), then $\\lambda = hc/\\Delta E$. Give it in nm.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An atom absorbs a photon only if its energy <b>exactly matches</b> a gap between two levels.</li><li>A cool gas takes out exactly the colours it gives out when hot: dark lines in place of bright ones.</li><li>Three processes: absorption, spontaneous emission (random direction), stimulated emission (an identical twin).</li><li>Light grows only when more atoms are up than down: a <b>population inversion</b>.</li><li>A laser pumps atoms into a metastable level, and mirrors keep the chain of twins growing.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if an electron is a wave, can you know exactly where it is and how fast it is moving at the same time?'
			},
			changes: ['− panels', '+ hydrogen’s spectra', '+ rules'],
			metrics: { gap: '$\\Delta E$', lam: '$hc/\\Delta E$', out: '—' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'An atom drops across a gap of 2.48 eV. Using $hc \\approx 1240$ eV nm, the photon’s wavelength is…',
			answer: 500,
			tolerance: 2,
			unit: 'nm',
			explain: '$\\lambda = hc/E = 1240/2.48 = 500$ nm (green).'
		},
		{
			kind: 'choice',
			question: 'A laser needs a population inversion. This means…',
			choices: [
				{ text: 'all the atoms are in the ground state' },
				{ text: 'more atoms are in the upper level than the lower one', correct: true },
				{ text: 'the atoms are lined up in a row' },
				{ text: 'the mirrors reflect all the light' }
			],
			explain: 'Only then does stimulated emission win over absorption, so the light grows.'
		},
		{
			kind: 'choice',
			question: 'A photon causes stimulated emission. The new photon has…',
			choices: [
				{ text: 'the same energy, direction and phase as the first', correct: true },
				{ text: 'twice the energy of the first' },
				{ text: 'a random direction' },
				{ text: 'a lower energy than the first' }
			],
			explain:
				'Stimulated emission makes an identical twin, which is why laser light is one colour and one direction.'
		}
	]
};

export default lesson;
