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
 * Storyboard: curriculum/15-quantum/05-bohr-model.md
 * No physics kit yet: the tube and prism are polygons, spectra are polygon
 * strips (400–700 nm across), the atom is counters and circles, the spiral and
 * the electron wave round a loop are `plot`s on a scene-unit frame, and the
 * energy ladder is segments and text.
 *
 * h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m/s, e = 1.60 × 10⁻¹⁹ C → hc = 1243 eV nm.
 * Levels −13.6/n² eV; radii n² × 0.053 nm.
 * Drops to n = 2: 3 → 2 1.89 eV 658 nm; 4 → 2 2.55 eV 488 nm; 5 → 2 2.86 eV 435 nm;
 * 6 → 2 3.02 eV 411 nm. 2 → 1 10.2 eV 122 nm; 3 → 1 12.09 eV 103 nm.
 */

type Entities = Record<string, Entity>;

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

/** Radius (nm) and energy (eV) of level n, as shown to learners. */
const R = ['', '0.053', '0.212', '0.477', '0.848', '1.33', '1.91'];
const EN = ['', '−13.6', '−3.40', '−1.51', '−0.85', '−0.54', '−0.38'];

/** The four visible drops to n = 2. */
interface Drop {
	from: number;
	dE: string;
	nm: number;
	measured: number;
	name: string;
	tone: Tone;
}
const DROPS: Drop[] = [
	{ from: 3, dE: '1.89', nm: 658, measured: 656, name: 'red light', tone: 'error' },
	{ from: 4, dE: '2.55', nm: 488, measured: 486, name: 'blue-green light', tone: 'teal' },
	{ from: 5, dE: '2.86', nm: 435, measured: 434, name: 'blue light', tone: 'blue' },
	{ from: 6, dE: '3.02', nm: 411, measured: 410, name: 'violet light', tone: 'unknown' }
];

/** Measured hydrogen lines and their colours. */
const LINES: { nm: number; tone: Tone }[] = [
	{ nm: 656, tone: 'error' },
	{ nm: 486, tone: 'teal' },
	{ nm: 434, tone: 'blue' },
	{ nm: 410, tone: 'unknown' }
];

// ── step 1: the tube and two spectra ────────────────────────────────────────
const SX0 = 300;
const SX1 = 740;
const nmX = (nm: number) => SX0 + ((nm - 400) * (SX1 - SX0)) / 300;

const BANDS: [number, number, Tone][] = [
	[400, 450, 'unknown'],
	[450, 495, 'blue'],
	[495, 570, 'result'],
	[570, 590, 'given'],
	[590, 620, 'accent'],
	[620, 700, 'error']
];

function puzzle(): Entities {
	const e: Entities = {
		tube: rect(55, 120, 36, 180, { tone: 'unknown', fill: 0.45 }),
		capT: rect(51, 106, 44, 14, { tone: 'muted', fill: 0.9 }),
		capB: rect(51, 300, 44, 14, { tone: 'muted', fill: 0.9 }),
		tubeL: text(73, 345, 'hydrogen tube', { size: 15 }),
		beam: segment(91, 210, 180, 210, { width: 3, tone: 'unknown' }),
		prism: polygon([170, 250, 210, 170, 250, 250], { tone: 'blue', fill: 0.2 }),
		prismL: text(210, 275, 'prism', { size: 15, tone: 'muted' }),
		out: segment(245, 210, 285, 210, { width: 2.5, arrow: 'end' }),
		bulbL: text(520, 70, 'filament bulb: every colour', { size: 16 }),
		hL: text(520, 205, 'hydrogen: four lines', { size: 16 }),
		strip: rect(SX0, 225, SX1 - SX0, 60, { tone: 'ink', fill: 0.9 }),
		axisL: text(520, 350, 'wavelength (nm)', { size: 15, tone: 'muted' }),
		why: text(520, 405, 'Why only these four?', { size: 20, tone: 'unknown' })
	};
	BANDS.forEach(([a, b, tone], i) => {
		e[`band${i}`] = rect(nmX(a), 90, nmX(b) - nmX(a), 60, { tone, fill: 0.85 });
	});
	LINES.forEach(({ nm, tone }, i) => {
		e[`ln${i}`] = rect(nmX(nm) - 2.5, 225, 5, 60, { tone, fill: 1 });
		e[`lnL${i}`] = text(nmX(nm), 305, String(nm), { size: 14, tone });
	});
	return e;
}

// ── step 2: Rutherford's atom ───────────────────────────────────────────────
const AX = 220;
const AY = 225;

function spiral() {
	const pts: number[] = [];
	const n = 240;
	for (let i = 0; i <= n; i++) {
		const t = i / n;
		const r = 110 * (1 - t) ** 0.8;
		const th = 6 * Math.PI * t;
		pts.push(AX + r * Math.cos(th), AY - r * Math.sin(th));
	}
	return pts;
}

function planetAtom(revealed: boolean) {
	const e: Entities = {
		nuc: counter(AX, AY, { r: 14, tone: 'error', text: '+' }),
		path: circle(AX, AY, 110, { tone: 'muted', dashed: true }),
		el: counter(AX + 110, AY, { r: 11, tone: 'blue', text: '−' }),
		t1: text(580, 110, 'Rutherford’s atom (1911)', { size: 18 })
	};
	if (revealed) {
		e.spiral = plot(S, spiral(), { tone: 'error', width: 2.5 });
		e.t2 = text(580, 180, 'spirals in within about $10^{-11}$ s', { size: 16, tone: 'error' });
		e.t3 = text(580, 220, 'giving a smear of colours', { size: 16 });
		e.t4 = text(580, 290, 'atoms would not last', { size: 18, tone: 'error' });
	} else {
		e.v = segment(AX + 110, AY - 14, AX + 110, AY - 75, { width: 2.5, arrow: 'end', tone: 'blue' });
		e.vL = text(AX + 126, AY - 60, 'v', { size: 16, tone: 'blue' });
		e.f = segment(AX + 96, AY, AX + 40, AY, { width: 2.5, arrow: 'end', tone: 'accent' });
		e.fL = text(AX + 68, AY + 22, 'F', { size: 16, tone: 'accent' });
		e.t2 = text(580, 180, 'moving in a circle = accelerating', { size: 16 });
		e.t3 = text(580, 220, 'accelerating charges give off waves', { size: 16 });
		e.t4 = text(580, 290, 'What happens?', { size: 20, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: { n: '?', r: '?', E: '?', lam: '?' }
	};
}

// ── step 3: the electron wave round a loop ──────────────────────────────────
const WX = 230;
const WY = 225;

function loopWave(N: number) {
	const rad = 20 * N * N;
	const amp = 4 + 4 * N;
	const pts: number[] = [];
	const steps = 360;
	for (let i = 0; i <= steps; i++) {
		const th = (2 * Math.PI * i) / steps;
		const r = rad + amp * Math.cos(N * th);
		pts.push(WX + r * Math.cos(th), WY - r * Math.sin(th));
	}
	return { rad, pts, amp };
}

function waves(Nraw: number) {
	const N = Math.min(3, Math.max(1, Math.round(Nraw * 4) / 4));
	const whole = Math.abs(N - Math.round(N)) < 1e-9;
	const { rad, pts, amp } = loopWave(N);
	const tone: Tone = whole ? 'result' : 'error';
	const e: Entities = {
		nuc: counter(WX, WY, { r: 7, tone: 'error', text: '' }),
		path: circle(WX, WY, rad, { tone: 'muted', dashed: true }),
		wave: plot(S, pts, { tone, width: 2.5 }),
		scale: text(600, 400, 'drawn to scale', { size: 14, tone: 'muted' })
	};
	if (whole) {
		e.w1 = text(600, 120, `${N} whole ${N === 1 ? 'wave' : 'waves'}`, { size: 20, tone });
		e.w2 = text(600, 165, 'the wave joins up', { size: 17 });
		e.w3 = text(600, 215, `allowed orbit: $n = ${N}$`, { size: 17, tone });
		e.w4 = text(600, 255, `radius ${R[N]} nm`, { size: 17 });
	} else {
		const endR = rad + amp * Math.cos(2 * Math.PI * N);
		e.gap = segment(WX + endR, WY, WX + rad + amp, WY, { width: 2.5, tone: 'error', dashed: true });
		e.w1 = text(600, 120, `${N} waves`, { size: 20, tone });
		e.w2 = text(600, 165, 'the ends don’t meet', { size: 17 });
		e.w3 = text(600, 215, 'not allowed: it cancels itself', { size: 17, tone });
	}
	return {
		scene: { entities: e },
		metrics: {
			n: whole ? String(N) : 'not allowed',
			r: whole ? `${R[N]} nm` : '—',
			E: '?',
			lam: '?'
		}
	};
}

// ── step 4: the orbits and the working ──────────────────────────────────────
function orbits(): Entities {
	const cx = 210;
	const cy = 225;
	return {
		nuc: counter(cx, cy, { r: 7, tone: 'error', text: '' }),
		o1: circle(cx, cy, 20, { tone: 'result' }),
		o2: circle(cx, cy, 80, { tone: 'result' }),
		o3: circle(cx, cy, 180, { tone: 'result' }),
		o1L: text(250, 196, '$n = 1$', { size: 14 }),
		o2L: text(292, 152, '$n = 2$', { size: 14 }),
		o3L: text(362, 80, '$n = 3$', { size: 14 }),
		work: panel(
			410,
			40,
			370,
			[
				'Pull = centripetal: $\\tfrac{ke^2}{r^2} = \\tfrac{mv^2}{r}$',
				'Waves fit: $2\\pi r = n\\lambda = \\tfrac{nh}{mv}$',
				'$r_n = \\tfrac{n^2h^2}{4\\pi^2kme^2} = n^2 \\times 0.053$ nm',
				'$KE = \\tfrac{ke^2}{2r}$, $PE = -\\tfrac{ke^2}{r}$',
				'$E_n = KE + PE = -\\tfrac{ke^2}{2r_n}$',
				'$E_n = -\\tfrac{13.6}{n^2}$ eV'
			],
			{ title: 'Two facts fix each orbit', size: 16, lineH: 52, highlight: 5 }
		)
	};
}

// ── step 5: the energy ladder (105 scene units per eV, 0 eV at y 40) ────────
const ladY = (n: number) => 40 + (105 * 13.6) / (n * n);
const ARROW_X = [150, 195, 240, 285];

function ladderBase(): Entities {
	const e: Entities = {
		zero: segment(90, 40, 330, 40, { width: 1.5, tone: 'muted', dashed: true }),
		zeroL: text(340, 40, '0 eV (free)', { size: 14, tone: 'muted', anchor: 'start' })
	};
	for (let n = 2; n <= 6; n++) {
		const y = ladY(n);
		e[`lv${n}`] = segment(90, y, 330, y, { width: 2.5 });
	}
	e.lvL2 = text(80, ladY(2), '$n = 2$', { size: 14, anchor: 'end' });
	e.lvL3 = text(80, ladY(3), '$n = 3$', { size: 14, anchor: 'end' });
	e.lvL4 = text(80, ladY(4), '$n = 4$', { size: 14, anchor: 'end' });
	e.lvL5 = text(80, ladY(5) + 4, '5, 6', { size: 14, anchor: 'end' });
	e.lvE2 = text(340, ladY(2), '−3.40 eV', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE3 = text(340, ladY(3), '−1.51 eV', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE4 = text(340, ladY(4), '−0.85 eV', { size: 14, anchor: 'start', tone: 'muted' });
	return e;
}

function dropArrows(chosen: number | 'all'): Entities {
	const e: Entities = {};
	DROPS.forEach((d, i) => {
		const on = chosen === 'all' || chosen === d.from;
		e[`dr${i}`] = segment(ARROW_X[i]!, ladY(d.from) + 3, ARROW_X[i]!, ladY(2) - 3, {
			width: on ? 3.5 : 2,
			arrow: 'end',
			tone: on ? d.tone : 'muted',
			alpha: on ? 1 : 0.35
		});
	});
	return e;
}

const HX0 = 420;
const HX1 = 760;
const hX = (nm: number) => HX0 + ((nm - 400) * (HX1 - HX0)) / 300;

function jumps(fromRaw: number) {
	const from = Math.min(6, Math.max(3, Math.round(fromRaw)));
	const d = DROPS.find((x) => x.from === from)!;
	const e: Entities = {
		...ladderBase(),
		...dropArrows(from),
		j1: text(590, 60, `${from} → 2`, { size: 24, tone: d.tone }),
		j2: text(590, 105, `$\\Delta E = ${d.dE}$ eV`, { size: 17 }),
		j3: text(590, 150, `$\\lambda = \\tfrac{hc}{\\Delta E} = ${d.nm}$ nm`, { size: 17 }),
		j4: text(590, 190, d.name, { size: 17, tone: d.tone }),
		j5: text(590, 225, `measured: ${d.measured} nm`, { size: 15, tone: 'muted' }),
		strip: rect(HX0, 270, HX1 - HX0, 50, { tone: 'ink', fill: 0.9 }),
		stripL: text(590, 380, 'hydrogen’s spectrum, 400–700 nm', { size: 14, tone: 'muted' })
	};
	LINES.forEach(({ nm, tone }, i) => {
		const on = nm === d.measured;
		e[`hl${i}`] = rect(hX(nm) - 2.5, 270, 5, 50, { tone, fill: 1, alpha: on ? 1 : 0.3 });
	});
	e.hlL = text(hX(d.measured), 340, `${d.nm} nm`, { size: 14, tone: d.tone });
	return {
		scene: { entities: e },
		metrics: {
			n: `${from} → 2`,
			r: `${R[from]} → 0.212 nm`,
			E: `${EN[from]} → −3.40 eV`,
			lam: `${d.nm} nm`
		}
	};
}

// ── step 6: the full ladder (24 scene units per eV, n = 1 at y 386) ─────────
const fullY = (n: number) => 386 - 24 * 13.6 + (24 * 13.6) / (n * n);

function bottom(revealed: boolean) {
	const e: Entities = {
		zero: segment(90, fullY(1e9), 330, fullY(1e9), { width: 1.5, tone: 'muted', dashed: true }),
		zeroL: text(340, fullY(1e9), '0 eV', { size: 14, tone: 'muted', anchor: 'start' })
	};
	for (let n = 1; n <= 6; n++) {
		const y = fullY(n);
		e[`lv${n}`] = segment(90, y, 330, y, { width: n <= 3 ? 2.5 : 1.5 });
	}
	e.lvL1 = text(80, fullY(1), '$n = 1$', { size: 14, anchor: 'end' });
	e.lvL2 = text(80, fullY(2), '$n = 2$', { size: 14, anchor: 'end' });
	e.lvL3 = text(80, fullY(3), '$n = 3$', { size: 14, anchor: 'end' });
	e.lvE1 = text(340, fullY(1), '−13.6 eV', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE2 = text(340, fullY(2), '−3.40 eV', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE3 = text(340, fullY(3) + 4, '−1.51 eV', { size: 14, anchor: 'start', tone: 'muted' });
	e.d32 = segment(160, fullY(3) + 3, 160, fullY(2) - 3, {
		width: 3.5,
		arrow: 'end',
		tone: 'error'
	});
	e.d21 = segment(250, fullY(2) + 3, 250, fullY(1) - 3, {
		width: 3.5,
		arrow: 'end',
		tone: revealed ? 'unknown' : 'muted'
	});
	e.r1 = text(590, 120, '3 → 2: 1.89 eV', { size: 18, tone: 'error' });
	e.r2 = text(590, 155, 'red light, 658 nm', { size: 16 });
	if (revealed) {
		e.r3 = text(590, 245, '2 → 1: 10.2 eV', { size: 18, tone: 'unknown' });
		e.r4 = text(590, 280, 'ultraviolet, 122 nm', { size: 16 });
		e.r5 = text(590, 330, 'over 5 times the energy', { size: 16, tone: 'unknown' });
	} else {
		e.q = text(272, 265, '?', { size: 22, tone: 'unknown' });
		e.r3 = text(590, 245, '2 → 1: ? eV', { size: 18, tone: 'unknown' });
		e.r4 = text(590, 280, '?', { size: 22, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: {
			n: '2 → 1',
			r: '0.212 → 0.053 nm',
			E: '−3.40 → −13.6 eV',
			lam: revealed ? '122 nm' : '?'
		}
	};
}

// ── step 7: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					50,
					365,
					[
						'$\\Delta E = -0.54 - (-3.40) = 2.86$ eV',
						'$= 2.86 \\times 1.60 \\times 10^{-19}$ J',
						'$= 4.58 \\times 10^{-19}$ J',
						'$\\lambda = \\tfrac{hc}{\\Delta E} = 4.35 \\times 10^{-7}$ m',
						'$= 435$ nm, blue (measured 434)'
					],
					{ title: 'Worked: 5 → 2', size: 16, lineH: 44, highlight: 4 }
				),
				turn: panel(
					410,
					50,
					365,
					revealed
						? [
								'$\\Delta E = -1.51 - (-13.6) = 12.09$ eV',
								'$= 1.93 \\times 10^{-18}$ J',
								'$\\lambda = 1.03 \\times 10^{-7}$ m $= 103$ nm',
								'ultraviolet (measured 103)'
							]
						: ['$\\Delta E = ?$', '$\\lambda = ?$'],
					{ title: 'Your turn: 3 → 1', size: 16, lineH: 44, highlight: revealed ? 2 : -1 }
				),
				k1: text(
					400,
					340,
					'$h = 6.63 \\times 10^{-34}$ J s,  $c = 3.00 \\times 10^{8}$ m/s,  $e = 1.60 \\times 10^{-19}$ C',
					{ size: 15, w: 740 }
				),
				k2: text(400, 385, '$E_1 = -13.6$,  $E_2 = -3.40$,  $E_3 = -1.51$,  $E_5 = -0.54$ (eV)', {
					size: 15,
					w: 700
				})
			}
		},
		metrics: {
			n: '3 → 1',
			r: '0.477 → 0.053 nm',
			E: '−1.51 → −13.6 eV',
			lam: revealed ? '103 nm' : '?'
		}
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...ladderBase(),
		...dropArrows('all'),
		rules: panel(
			440,
			50,
			335,
			[
				'Allowed orbits: $2\\pi r = n\\lambda$',
				'$r_n = n^2 \\times 0.053$ nm',
				'$E_n = -\\tfrac{13.6}{n^2}$ eV',
				'Photon: $\\tfrac{hc}{\\lambda} = E_{upper} - E_{lower}$',
				'Drops to $n = 2$: visible',
				'Drops to $n = 1$: ultraviolet'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'bohr-model',
	title: 'Bohr’s atom and line spectra',
	summary:
		'Hydrogen glows in just four sharp colours, and a planet-like atom should collapse in a split second. Bohr’s rule fixes both, and predicts the colours.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['photons', 'centripetal-force', 'coulombs-law'],
	metrics: [
		{ key: 'n', label: 'Level' },
		{ key: 'r', label: 'Orbit radius' },
		{ key: 'E', label: 'Energy' },
		{ key: 'lam', label: 'Photon' }
	],
	goals: [
		{
			text: 'Explain why a planet-like atom with an orbiting electron should collapse',
			step: 2
		},
		{
			text: 'Use Bohr’s rule (a whole number of electron waves round each orbit) to find which orbits are allowed',
			step: 3
		},
		{
			text: 'Find the radius and energy of each level: $r_n = n^2 \\times 0.053$ nm, $E_n = -13.6\\ \\text{eV}/n^2$',
			step: 4
		},
		{
			text: 'Find the wavelength of the photon given out when the electron drops between levels',
			step: 7
		}
	],
	steps: [
		{
			short: 'Hydrogen’s colours',
			chapter: 'problem',
			title: 'Why does hydrogen glow in only four colours?',
			body: [
				'Pass an electric current through hydrogen gas in a thin glass tube and it glows pinkish-purple. Spread that light out with a prism and you don’t get a rainbow. You get <b>four sharp lines</b>: red, blue-green, blue and violet.',
				'A hot filament bulb gives every colour. Every hydrogen tube in the world gives exactly the same four wavelengths: 656, 486, 434 and 410 nm. <b>Why these, and nothing in between?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A pattern of separate bright lines like this is a <b>line spectrum</b>. 1 nm (nanometre) is $10^{-9}$ m.'
			},
			changes: [
				'+ glowing hydrogen tube and prism',
				'+ rainbow from a bulb',
				'+ hydrogen’s four lines'
			],
			metrics: { n: '?', r: '?', E: '?', lam: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'A planet atom?',
			chapter: 'predict',
			title: 'What should happen to a circling electron?',
			body: [
				'In Rutherford’s picture of the atom, a tiny positive nucleus sits at the centre and the electron circles it like a planet round the Sun. The electric pull (Coulomb’s law) provides the centripetal force.',
				'But an electron moving in a circle is accelerating, and an accelerating charge gives off electromagnetic waves. That is how a radio aerial sends signals. What should happen to the electron?'
			],
			revealBody: [
				'The physics of 1911 says the electron loses energy all the time, so it <b>spirals into the nucleus</b> within about $10^{-11}$ s, giving out a smear of every colour as it goes.',
				'So atoms should not last, and their light should be a rainbow. Yet atoms are stable, and hydrogen gives four sharp lines. Something new was needed.'
			],
			changes: [
				'− hydrogen tube and spectra',
				'+ Rutherford’s atom: nucleus, electron, velocity and force',
				'~ (after you answer) the electron spirals in'
			],
			metrics: planetAtom(false).metrics,
			predict: {
				question: 'The circling electron gives off waves, so…',
				choices: [
					{
						text: 'it circles for ever, like the Moon round Earth',
						hint: 'The Moon carries no charge and gives off no waves. The electron does, so it keeps losing energy.'
					},
					{ text: 'it spirals into the nucleus in a split second', correct: true },
					{
						text: 'it flies away from the nucleus',
						hint: 'Losing energy makes it fall inwards, the way a satellite dragged by air drops lower.'
					},
					{
						text: 'it gives out four sharp colours and stays put',
						hint: 'Giving off waves means losing energy, so it can’t stay put. And as it moves in, its light would change smoothly: a smear, not lines.'
					}
				]
			},
			scene: planetAtom(false).scene,
			live: ({ revealed }) => planetAtom(revealed === true)
		},
		{
			short: 'Waves round a loop',
			chapter: 'explore',
			title: 'Bohr’s rule: the electron wave must join up',
			body: [
				'In 1913 Niels Bohr made a bold rule: the electron can circle only in <b>certain orbits</b>, and while it does, it gives off no light. About ten years later de Broglie’s matter waves showed why.',
				'The electron is also a wave. A wave going round a loop must join up with itself, so the circumference must hold a <b>whole number</b> of wavelengths: $2\\pi r = n\\lambda$. In between, the wave would cancel itself out. Drag the slider and watch.'
			],
			callout: {
				kind: 'concept',
				text: 'The whole number $n = 1, 2, 3, \\ldots$ labels the orbit. It is called the principal quantum number.'
			},
			changes: [
				'− spiral, arrows and Rutherford labels',
				'+ electron wave round an orbit',
				'+ slider: waves round the orbit'
			],
			metrics: waves(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'N', label: 'Waves round the orbit', min: 1, max: 3, step: 0.25, value: 1 }
				]
			},
			scene: waves(1).scene,
			live: (v) => waves(Number(v.N))
		},
		{
			short: 'Sizes and energies',
			chapter: 'derive',
			title: 'Work out the orbits',
			body: [
				'Two facts fix each orbit. The electric pull is the centripetal force. And the wave must fit, with $\\lambda = \\tfrac{h}{mv}$. Take $v$ from the second and put it in the first, and you get the radius: <b>$r_n = n^2 \\times 0.053$ nm</b>. Orbit 2 is 4 times as wide as orbit 1; orbit 3 is 9 times.',
				'The energy is kinetic plus electric potential energy. The kinetic energy cancels half of the (negative) potential energy, leaving <b>$E_n = -\\tfrac{13.6\\ \\text{eV}}{n^2}$</b>: −13.6 eV, −3.40 eV, −1.51 eV, and so on.',
				'The minus sign means the electron is trapped. You must give it 13.6 eV to pull it free from orbit 1, exactly hydrogen’s measured ionisation energy.'
			],
			callout: {
				kind: 'insight',
				text: 'Put in $k$, $h$, $e$ and $m = 9.11 \\times 10^{-31}$ kg (units cancel to metres): $r_1 = 5.3 \\times 10^{-11}$ m and $E_1 = -13.57$ eV. Bohr built the atom from known constants, and it matched experiment.'
			},
			changes: [
				'− electron wave and slider',
				'+ orbits 1, 2 and 3 to scale',
				'+ working: radius and energy'
			],
			metrics: { n: '1', r: '0.053 nm', E: '−13.6 eV', lam: '?' },
			scene: { entities: orbits() }
		},
		{
			short: 'Jumps make light',
			chapter: 'explore',
			title: 'Fall down a level, give out a photon',
			body: [
				'Bohr’s second rule: the electron can <b>jump</b> from a higher level to a lower one. The energy it loses leaves as one photon: $hf = E_{upper} - E_{lower}$.',
				'Drag the slider to choose the starting level, and drop to $n = 2$. Each drop has one exact energy, so one exact wavelength, $\\lambda = \\tfrac{hc}{\\Delta E}$. These are hydrogen’s four lines.'
			],
			callout: {
				kind: 'tip',
				text: 'Our rounded constants give 658 nm; the measured line is at 656 nm, a 0.3% difference. That is how well Bohr’s simple model works for hydrogen.'
			},
			changes: [
				'− orbits and working',
				'+ energy ladder with four drops',
				'+ hydrogen spectrum',
				'+ slider: starting level'
			],
			metrics: jumps(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'from', label: 'Starting level', min: 3, max: 6, step: 1, value: 3 }]
			},
			scene: jumps(3).scene,
			live: (v) => jumps(Number(v.from))
		},
		{
			short: 'Down to the bottom',
			chapter: 'predict',
			title: 'From $n = 2$ down to $n = 1$',
			body: [
				'A drop from $n = 3$ to $n = 2$ gives red light. Now the electron drops from $n = 2$ to $n = 1$: again one level down. What comes out?'
			],
			revealBody: [
				'$\\Delta E = -3.40 - (-13.6) = 10.2$ eV, over 5 times as much, so $\\lambda = \\tfrac{hc}{\\Delta E} = 122$ nm: <b>ultraviolet</b>, which you can’t see.',
				'Every drop to $n = 1$ is ultraviolet, and drops to $n = 3$ are infrared. Only drops to $n = 2$ give visible light, which is why the tube showed four lines.'
			],
			callout: {
				kind: 'warn',
				text: 'The levels get <b>closer together</b> as you go up. Don’t count levels: the size of the energy gap decides the photon’s colour, and the biggest gaps are at the bottom.'
			},
			changes: [
				'− hydrogen spectrum and slider',
				'~ ladder stretched to show n = 1',
				'+ drops 3 → 2 and 2 → 1'
			],
			metrics: bottom(false).metrics,
			predict: {
				question: 'Dropping from n = 2 to n = 1 gives…',
				choices: [
					{
						text: 'red light again: it is also a one-level drop',
						hint: 'The levels are not evenly spaced. The gap from 2 to 1 is 10.2 eV, over 5 times the 1.89 eV of 3 → 2.'
					},
					{ text: 'ultraviolet you can’t see: 10.2 eV', correct: true },
					{
						text: 'infrared: the bottom levels are the weakest',
						hint: 'The bottom gap is the biggest, so its photon has the most energy and the shortest wavelength.'
					}
				]
			},
			scene: bottom(false).scene,
			live: ({ revealed }) => bottom(revealed === true)
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The photon from 3 → 1',
			body: [
				'On the left is the working for the drop from $n = 5$ to $n = 2$. Follow the same steps for a drop from $n = 3$ all the way to $n = 1$. What is the photon’s wavelength, in nm?'
			],
			revealBody: [
				'$\\Delta E = -1.51 - (-13.6) = 12.09$ eV $= 1.93 \\times 10^{-18}$ J.',
				'$\\lambda = \\tfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{1.93 \\times 10^{-18}} = 1.03 \\times 10^{-7}$ m $= 103$ nm, in the ultraviolet. The measured line is at 103 nm too.'
			],
			callout: {
				kind: 'concept',
				text: 'Bohr’s model works for hydrogen and other atoms with one electron, but not for atoms with more. Later lessons replace orbits with clouds of probability; the energy levels stay.'
			},
			changes: [
				'− ladder',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The photon’s wavelength is … nm.',
				answer: 103,
				tolerance: 1,
				hints: [
					{
						values: [658],
						text: 'That is the drop to $n = 2$. This time the electron falls all the way to $n = 1$, at −13.6 eV.'
					},
					{
						values: [82],
						text: 'Subtract the energies: $-1.51 - (-13.6) = 12.09$ eV, not 15.11 eV.'
					},
					{
						values: [91],
						text: 'That is the photon that frees the electron completely (13.6 eV). Use the $n = 3$ level, −1.51 eV.'
					}
				],
				otherHint:
					'Find $\\Delta E = E_3 - E_1$ in eV, change it to joules (× $1.60 \\times 10^{-19}$), then $\\lambda = hc/\\Delta E$. Give it in nm.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A planet-like atom would collapse. Bohr: the electron stays only in <b>allowed orbits</b>, and gives off no light while it is in one.</li><li>Allowed orbits hold a whole number of electron waves, $2\\pi r = n\\lambda$, so $r_n = n^2 \\times 0.053$ nm.</li><li>Hydrogen’s energy levels are <b>$E_n = -\\tfrac{13.6\\ \\text{eV}}{n^2}$</b>; 13.6 eV frees the electron from $n = 1$.</li><li>A drop between levels gives one photon: $\\tfrac{hc}{\\lambda} = E_{upper} - E_{lower}$.</li><li>Drops to $n = 2$ give the four visible lines; drops to $n = 1$ give ultraviolet.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: atoms absorb light as well as give it out. Why does sunlight have dark lines, and how does a laser make light where every photon is a twin?'
			},
			changes: ['− panels', '+ ladder with the four visible drops', '+ rules'],
			metrics: {
				n: '3, 4, 5, 6 → 2',
				r: '—',
				E: '−3.40 eV',
				lam: '658, 488, 435, 411 nm'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'What is the energy of hydrogen’s $n = 3$ level, in eV, to 2 decimal places? (It is negative.)',
			answer: -1.51,
			tolerance: 0.01,
			unit: 'eV',
			explain: '$E_3 = -13.6/3^2 = -13.6/9 = -1.51$ eV.'
		},
		{
			kind: 'choice',
			question: 'Compared with the $n = 1$ orbit, the radius of the $n = 3$ Bohr orbit is…',
			choices: [
				{ text: '3 times as big' },
				{ text: '9 times as big', correct: true },
				{ text: 'the same' },
				{ text: 'one third as big' }
			],
			explain: '$r_n = n^2 \\times 0.053$ nm, so $n = 3$ is $3^2 = 9$ times as big.'
		}
	]
};

export default lesson;
