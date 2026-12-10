import type { Entity } from '@dfs/engine';
import {
	angle,
	circle,
	counter,
	panel,
	plot,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-quantum/04-electron-diffraction.md
 * No physics kit yet: the electron diffraction tube is rects, segments and
 * circles (side view and the screen from the front, both at 3.5 units per mm,
 * so the side view's angles are not to scale); the Bragg and Davisson–Germer
 * pictures are counters, segments and angle marks; the electron double slit
 * reuses the photons lesson's seeded dots drawn by one `plot`.
 *
 * h = 6.63 × 10⁻³⁴ J s, e = 1.60 × 10⁻¹⁹ C, mₑ = 9.11 × 10⁻³¹ kg.
 * L = 0.135 m, d₁ = 0.213 nm, d₂ = 0.123 nm, r ≈ Lλ/d.
 * 4.0 kV: λ = 19.4 pm, r = 12.3 and 21.3 mm; 3.0 kV: 22.4 pm, 14.2 and 24.6 mm.
 */

type Entities = Record<string, Entity>;

const H = 6.63e-34;
const QE = 1.6e-19;
const ME = 9.11e-31;
const L = 0.135;
const D1 = 0.213e-9;
const D2 = 0.123e-9;

/** Electron wavelength (m) after V volts. */
const lamOf = (V: number) => H / Math.sqrt(2 * ME * QE * V);

function tubeNumbers(kV: number) {
	const lam = lamOf(kV * 1000);
	return { lam, r1: (L * lam) / D1, r2: (L * lam) / D2 };
}

function tubeMetrics(kV: number) {
	const t = tubeNumbers(kV);
	return {
		V: `${kV.toFixed(1)} kV`,
		lam: `${(t.lam * 1e12).toFixed(1)} pm`,
		r1: `${(t.r1 * 1e3).toFixed(1)} mm`,
		r2: `${(t.r2 * 1e3).toFixed(1)} mm`
	};
}

const UNKNOWN = { V: '4.0 kV', lam: '?', r1: '?', r2: '?' };
const NONE = { V: '—', lam: '—', r1: '—', r2: '—' };

// ── the tube ────────────────────────────────────────────────────────────────
const BY = 215; // beam height
const FILM = 306; // right face of the film
const SCREEN = 500; // side-view screen
const FX = 665; // front view centre
const PER_MM = 3.5;

/** The tube at `kV`; without `rings`, the screen shows a question mark. */
function tube(kV: number, rings: boolean): Entities {
	const e: Entities = {
		gun: rect(40, 200, 80, 30, { tone: 'ink', fill: 0.8 }),
		gunV: text(80, 180, `${kV.toFixed(1)} kV`, { size: 16 }),
		gunL: text(80, 255, 'electron gun', { size: 15 }),
		beam: segment(120, BY, 300, BY, { tone: 'blue', width: 3 }),
		film: rect(300, 170, 6, 90, { tone: 'ink', fill: 0.8 }),
		filmL: text(303, 150, 'graphite film', { size: 15 }),
		side: segment(SCREEN, 90, SCREEN, 340, { width: 4, tone: 'muted' }),
		sideL: text(SCREEN, 365, 'screen', { size: 15 }),
		scr: circle(FX, BY, 112, { tone: 'muted' }),
		scrL: text(FX, 80, 'screen, from the front', { size: 15, tone: 'muted' })
	};
	if (!rings) {
		e.q = text(FX, BY, '?', { size: 34, tone: 'unknown' });
		return e;
	}
	const { r1, r2 } = tubeNumbers(kV);
	const a = r1 * 1e3 * PER_MM;
	const b = r2 * 1e3 * PER_MM;
	Object.assign(e, {
		thru: segment(FILM, BY, SCREEN - 3, BY, { tone: 'blue', width: 3 }),
		c1u: segment(FILM, BY, SCREEN - 3, BY - a, { tone: 'blue', width: 1.5 }),
		c1d: segment(FILM, BY, SCREEN - 3, BY + a, { tone: 'blue', width: 1.5 }),
		c2u: segment(FILM, BY, SCREEN - 3, BY - b, { tone: 'blue', width: 1.5 }),
		c2d: segment(FILM, BY, SCREEN - 3, BY + b, { tone: 'blue', width: 1.5 }),
		spot: counter(FX, BY, { r: 6, tone: 'blue' }),
		ring1: circle(FX, BY, a, { tone: 'blue' }),
		ring2: circle(FX, BY, b, { tone: 'blue' }),
		nts: text(400, 405, 'not to scale', { size: 14, tone: 'muted' })
	});
	return e;
}

function guess(revealed: boolean) {
	return { scene: { entities: tube(4, revealed) }, metrics: UNKNOWN };
}

function slider(kV: number) {
	return { scene: { entities: tube(kV, true) }, metrics: tubeMetrics(kV) };
}

// ── step 3: why rings? ──────────────────────────────────────────────────────
function bragg(): Entities {
	const e: Entities = {};
	for (let row = 0; row < 4; row++)
		for (let i = 0; i < 5; i++)
			e[`a${row}_${i}`] = counter(70 + i * 40, 210 + row * 45, { r: 8, tone: 'muted' });
	// The wave meets the end of the top row at (240, 205), at a glancing 18°.
	const hx = 240;
	const hy = 205;
	const c = Math.cos((18 * Math.PI) / 180);
	const s = Math.sin((18 * Math.PI) / 180);
	Object.assign(e, {
		inB: segment(hx - 150 * c, hy - 150 * s, hx - 4 * c, hy - 4 * s, {
			tone: 'blue',
			width: 3,
			arrow: 'end'
		}),
		inL: text(110, 125, 'electron wave', { size: 15, tone: 'blue' }),
		outB: segment(hx, hy, hx + 145 * c, hy - 145 * s, { tone: 'blue', width: 3, arrow: 'end' }),
		thruB: segment(hx, hy, hx + 145 * c, hy + 145 * s, {
			tone: 'muted',
			width: 2,
			dashed: true
		}),
		phi: angle(hx, hy, -18, 18, { r: 70, label: 'φ' }),
		dA: segment(48, 210, 48, 255, { arrow: 'both', width: 2 }),
		dL: text(32, 232, '$d$', { size: 18 }),
		rowsL: text(150, 385, 'rows of atoms, $d$ apart', { size: 16 }),
		work: panel(
			400,
			50,
			375,
			[
				'$\\lambda = \\dfrac{h}{\\sqrt{2meV}} = 1.94 \\times 10^{-11}$ m',
				'turn: $\\varphi \\approx \\lambda/d$ (small angles)',
				'ring: $r \\approx L\\varphi = \\dfrac{L\\lambda}{d}$',
				'$d = 0.213$ nm: $r = 12.3$ mm',
				'$d = 0.123$ nm: $r = 21.3$ mm'
			],
			{ title: 'Rings at 4.0 kV', size: 16, lineH: 42 }
		),
		LL: text(588, 400, 'film to screen: $L$ = 13.5 cm', { size: 15, tone: 'muted' })
	});
	return e;
}

// ── step 5: Davisson and Germer ─────────────────────────────────────────────
function davisson(): Entities {
	const e: Entities = {
		ni: rect(160, 300, 300, 40, { tone: 'muted', fill: 0.3 }),
		niL: text(310, 365, 'nickel crystal', { size: 15 })
	};
	for (let i = 0; i < 10; i++) e[`n${i}`] = counter(175 + i * 30, 300, { r: 8, tone: 'muted' });
	const hit: [number, number] = [310, 290];
	e.inB = segment(310, 60, 310, 280, { tone: 'blue', width: 3, arrow: 'end' });
	e.inL = text(220, 80, '54 V electrons', { size: 15, tone: 'blue' });
	const fan: [number, number][] = [
		[-60, 60],
		[-30, 70],
		[22, 75],
		[78, 75]
	];
	fan.forEach(([deg, len], i) => {
		const r = (deg * Math.PI) / 180;
		e[`f${i}`] = segment(hit[0], hit[1], hit[0] + len * Math.sin(r), hit[1] - len * Math.cos(r), {
			tone: 'blue',
			width: 1.5
		});
	});
	const r50 = (50 * Math.PI) / 180;
	const ex = hit[0] + 140 * Math.sin(r50);
	const ey = hit[1] - 140 * Math.cos(r50);
	e.peak = segment(hit[0], hit[1], ex, ey, { tone: 'result', width: 3, arrow: 'end' });
	e.det = counter(ex + 10 * Math.sin(r50), ey - 10 * Math.cos(r50), { r: 9, tone: 'accent' });
	e.detL = text(ex + 8, ey - 45, 'detector', { size: 15 });
	e.ang = angle(hit[0], hit[1], 40, 90, { r: 48, label: '50°' });
	e.work = panel(
		480,
		60,
		295,
		[
			'de Broglie, 54 V:',
			'$\\lambda = \\dfrac{h}{\\sqrt{2meV}} = 0.167$ nm',
			'nickel rows: $d = 0.215$ nm',
			'strong beam: $d\\sin 50° = 0.165$ nm',
			'agree within 2%'
		],
		{ title: 'Check', size: 15, lineH: 42, highlight: 4 }
	);
	return e;
}

// ── step 6: one electron at a time ──────────────────────────────────────────
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };
const SCR = { x: 380, y: 70, w: 390, h: 260 };
const MID = SCR.x + SCR.w / 2;

/** Seeded random numbers (mulberry32), so the dots are the same every time. */
function rng(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** Two-slit brightness at u scene units from the centre: fringes 40 apart. */
function brightness(u: number) {
	const t = (Math.PI * u) / 170;
	const env = Math.abs(t) < 1e-9 ? 1 : (Math.sin(t) / t) ** 2;
	return Math.cos((Math.PI * u) / 40) ** 2 * env;
}

const ALL_DOTS: [number, number][] = (() => {
	const r = rng(1989);
	const out: [number, number][] = [];
	while (out.length < 3000) {
		const u = (r() - 0.5) * (SCR.w - 12);
		if (r() < brightness(u)) out.push([MID + u, SCR.y + 8 + r() * (SCR.h - 16)]);
	}
	return out;
})();

function dotPoints(n: number) {
	const pts: number[] = [];
	for (const [x, y] of ALL_DOTS.slice(0, n)) pts.push(x - 1.5, y, x + 1.5, y, x, NaN);
	return pts;
}

const CAPTIONS: Record<number, string> = {
	10: '10 electrons: dots land at random',
	200: '200 electrons: bands start to show',
	3000: '3000 electrons: bright and dark bands'
};

function slits(n: number) {
	return {
		scene: {
			entities: {
				src: rect(30, 205, 60, 30, { tone: 'ink', fill: 0.8 }),
				srcL: text(60, 260, 'electrons', { size: 14, tone: 'muted' }),
				bar1: rect(170, 80, 10, 125, { tone: 'ink', fill: 0.8 }),
				bar2: rect(170, 213, 10, 14, { tone: 'ink', fill: 0.8 }),
				bar3: rect(170, 235, 10, 125, { tone: 'ink', fill: 0.8 }),
				barL: text(175, 385, 'two slits', { size: 15 }),
				side: segment(300, 80, 300, 360, { width: 4, tone: 'muted' }),
				sideL: text(300, 385, 'screen', { size: 15 }),
				front: rect(SCR.x, SCR.y, SCR.w, SCR.h, { tone: 'muted', fill: 0.08 }),
				frontL: text(MID, 50, 'the screen, seen from the front', { size: 15, tone: 'muted' }),
				dots: plot(S, dotPoints(n), { tone: 'blue', width: 3 }),
				cap: text(MID, 365, CAPTIONS[n] ?? '', { size: 17, tone: n >= 3000 ? 'result' : 'ink' })
			}
		},
		metrics: NONE
	};
}

// ── step 7: electron microscopes ────────────────────────────────────────────
function microscopes(): Entities {
	const e: Entities = {
		tab: table(
			110,
			50,
			[
				['', 'wavelength', 'finest detail'],
				['light microscope', '500 nm', 'about 200 nm'],
				['electron microscope', '0.004 nm', 'about 0.1 nm']
			],
			{ colW: [230, 160, 190], rowH: 44, size: 16, highlightRow: 2 }
		),
		ratio: text(400, 225, 'electron waves at 100 kV: over 100 000 times shorter than light', {
			size: 16,
			w: 700
		}),
		blob: counter(230, 315, { r: 42, tone: 'muted', opacity: 0.35 }),
		blobL: text(230, 395, 'light: a virus is a fuzzy blob', { size: 15 })
	};
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 5; c++)
			e[`g${r}_${c}`] = counter(490 + c * 40, 280 + r * 36, { r: 10, tone: 'blue' });
	e.gridL = text(570, 395, 'electrons: rows of atoms show', { size: 15 });
	return e;
}

// ── step 8: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					60,
					365,
					[
						'$\\lambda = 1.94 \\times 10^{-11}$ m',
						'$r = \\dfrac{L\\lambda}{d} = \\dfrac{0.135 \\times 1.94 \\times 10^{-11}}{0.213 \\times 10^{-9}}$',
						'$= 12.3$ mm'
					],
					{ title: 'Worked: 4.0 kV', size: 16, lineH: 46, highlight: 2 }
				),
				turn: panel(
					410,
					60,
					365,
					revealed
						? [
								'$\\lambda = 2.24 \\times 10^{-11}$ m',
								'$r = \\dfrac{0.135 \\times 2.24 \\times 10^{-11}}{0.213 \\times 10^{-9}}$',
								'$= 14.2$ mm'
							]
						: ['$\\lambda = ?$', '$r = ?$'],
					{
						title: 'Your turn: 3.0 kV',
						size: 16,
						lineH: 46,
						highlight: revealed ? 2 : undefined
					}
				),
				k1: text(400, 320, '$L = 0.135$ m,  $d = 0.213$ nm', { size: 16 }),
				k2: text(
					400,
					360,
					'$h = 6.63 \\times 10^{-34}$ J s,  $m = 9.11 \\times 10^{-31}$ kg,  $e = 1.60 \\times 10^{-19}$ C',
					{ size: 16, w: 740 }
				)
			}
		},
		metrics: revealed ? tubeMetrics(3) : { V: '3.0 kV', lam: '?', r1: '?', r2: '?' }
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const { r1, r2 } = tubeNumbers(4);
	return {
		scr: circle(190, 225, 112, { tone: 'muted' }),
		spot: counter(190, 225, { r: 6, tone: 'blue' }),
		ring1: circle(190, 225, r1 * 1e3 * PER_MM, { tone: 'blue' }),
		ring2: circle(190, 225, r2 * 1e3 * PER_MM, { tone: 'blue' }),
		scrL: text(190, 370, '4.0 kV', { size: 16 }),
		rules: panel(
			340,
			50,
			435,
			[
				'Crystal film: spot and sharp rings',
				'Turn $\\varphi \\approx \\lambda/d$, ring $r \\approx L\\lambda/d$',
				'More voltage: smaller rings',
				'Measured 0.165 nm, predicted 0.167 nm',
				'One dot at a time builds fringes',
				'Electron microscopes see atoms'
			],
			{ title: 'Rules', size: 16, lineH: 40 }
		)
	};
}

const lesson: LessonInput = {
	id: 'electron-diffraction',
	title: 'Electrons diffract too',
	summary:
		'Fire a beam of electrons through a film of pencil graphite and the screen glows with rings, not a dot. Use the rings to test de Broglie’s wild idea, and see why electron microscopes can show single atoms.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['matter-waves', 'diffraction'],
	metrics: [
		{ key: 'V', label: 'Voltage' },
		{ key: 'lam', label: 'Wavelength' },
		{ key: 'r1', label: 'Inner ring' },
		{ key: 'r2', label: 'Outer ring' }
	],
	goals: [
		{
			text: 'Describe the pattern electrons make after a thin crystal film: a bright spot and rings',
			step: 2
		},
		{
			text: 'Explain the rings with electron waves turned by rows of atoms: $\\varphi \\approx \\lambda/d$, $r \\approx L\\lambda/d$',
			step: 3
		},
		{ text: 'Explain why the rings shrink as the voltage rises', step: 4 },
		{ text: 'Check de Broglie’s rule against the Davisson–Germer measurement', step: 5 },
		{
			text: 'Explain why electron microscopes see far finer detail than light microscopes',
			step: 7
		}
	],
	steps: [
		{
			short: 'An electron beam',
			chapter: 'problem',
			title: 'What will electrons do?',
			body: [
				'In the last lesson, de Broglie gave every electron a wavelength. At 4.0 kV (4000 V), an electron’s wave is only about 0.02 nm long, smaller than an atom.',
				'In a school <b>electron diffraction tube</b>, electrons sped up through 4.0 kV hit a film of graphite (the stuff in pencil lead) only a few atoms thick. Its atoms sit in neat rows, a fraction of a nanometre apart. <b>What pattern will the electrons make on the glowing screen?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The screen glows wherever an electron hits it, like an old TV screen. The tube is a glass bulb with the air pumped out, so nothing else gets in the way.'
			},
			changes: [
				'+ electron gun at 4.0 kV',
				'+ graphite film',
				'+ screen, side on and from the front',
				'+ the question'
			],
			metrics: UNKNOWN,
			scene: { entities: tube(4, false) }
		},
		{
			short: 'Spot, blur or rings?',
			chapter: 'predict',
			title: 'What lands on the screen?',
			body: [
				'The film is solid matter: atoms packed in rows. The electrons go through it. What do you see on the screen?'
			],
			revealBody: [
				'<b>A bright spot with sharp rings around it</b>. Electrons that go straight through make the spot. The rest are turned through a few fixed angles, never in between. That is exactly what light waves do at a grating.'
			],
			callout: {
				kind: 'warn',
				text: 'If electrons were tiny balls bouncing off atoms at random, you would see a blur that fades out from the middle. Sharp rings at fixed angles need a wavelength.'
			},
			changes: [
				'~ (after you answer) − the question',
				'+ central spot and two rings',
				'+ beams turned towards the rings'
			],
			metrics: UNKNOWN,
			predict: {
				question: 'On the screen you see…',
				choices: [
					{
						text: 'one small spot: the electrons fly straight through',
						hint: 'Some do go straight through, but the film’s rows of atoms are about as far apart as the electron’s wavelength. What does a grating do to a wave?'
					},
					{
						text: 'a fuzzy blur, brightest in the middle',
						hint: 'That is what balls bouncing at random would give. A wave turned by evenly spaced rows only goes off at certain angles.'
					},
					{ text: 'a bright spot with sharp rings around it', correct: true },
					{
						text: 'nothing: electrons can’t get through solid matter',
						hint: 'The film is only a few atoms thick, and the electrons are fast: most get through.'
					}
				]
			},
			scene: guess(false).scene,
			live: ({ revealed }) => guess(revealed === true)
		},
		{
			short: 'Why rings?',
			chapter: 'derive',
			title: 'Rows of atoms act like a grating',
			body: [
				'Graphite is made of tiny crystals. In each one, rows of atoms a distance $d$ apart reflect a little of the electron wave. Only at one angle do all the reflections arrive in step and add up: as with Young’s slits, the wave is turned by <b>$\\varphi \\approx \\lambda/d$</b>.',
				'The tiny crystals point every way, so the turned beams leave in a cone around the straight beam, and a cone meets the screen in a <b>ring</b>. Graphite has two main row spacings, 0.213 nm and 0.123 nm, so there are two rings: <b>$r \\approx L\\lambda/d$</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The exact rule for rows of atoms is Bragg’s law, $2d\\sin(\\varphi/2) = \\lambda$. For small angles $\\sin x \\approx x$, which gives $\\varphi \\approx \\lambda/d$. Here $\\varphi$ is only 5°.'
			},
			changes: ['− the tube', '+ rows of atoms turning the wave', '+ working for the rings'],
			metrics: tubeMetrics(4),
			scene: { entities: bragg() }
		},
		{
			short: 'Turn up the voltage',
			chapter: 'explore',
			title: 'Change the voltage, watch the rings',
			body: [
				'Drag the slider to change the voltage. Faster electrons have more momentum, so a shorter wave, and are turned through smaller angles: <b>the rings shrink</b>.',
				'This is the test. De Broglie’s rule predicts each ring’s size at every voltage, and the measured rings match it.'
			],
			callout: {
				kind: 'insight',
				text: 'Double the voltage from 2.0 to 4.0 kV and $\\lambda = h/\\sqrt{2meV}$ shrinks by $\\sqrt2$. The inner ring goes from 17.4 mm to 12.3 mm: also $\\sqrt2$ smaller.'
			},
			changes: ['− rows of atoms and panel', '+ the tube with its rings', '+ voltage slider'],
			metrics: slider(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'kV', label: 'Voltage (kV)', min: 2, max: 5, step: 0.5, value: 4 }]
			},
			scene: slider(4).scene,
			live: (v) => slider(Number(v.kV))
		},
		{
			short: 'The first test',
			chapter: 'prove',
			title: 'Davisson and Germer, 1927',
			body: [
				'In 1927 Clinton Davisson and Lester Germer, in New York, fired 54 V electrons straight at a nickel crystal and moved a detector around it. Electrons bounced off weakly at most angles, but <b>strongly at 50°</b>.',
				'The rows of nickel atoms on the surface, 0.215 nm apart, act like a grating: a strong beam where $d\\sin\\varphi = \\lambda$. That gives $\\lambda = 0.215 \\times \\sin 50° = 0.165$ nm. De Broglie’s rule predicts <b>0.167 nm</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The same year, George Thomson fired electrons through thin metal foil and saw rings. His father, J. J. Thomson, had won a Nobel Prize for showing the electron is a particle; the son won one for showing it is a wave.'
			},
			changes: ['− the tube', '+ electrons bouncing off nickel', '+ the check'],
			metrics: { V: '0.054 kV', lam: '167 pm', r1: '—', r2: '—' },
			scene: { entities: davisson() }
		},
		{
			short: 'One at a time',
			chapter: 'explore',
			title: 'One electron at a time',
			body: [
				'In 1989 Akira Tonomura’s team at Hitachi in Japan sent electrons one at a time through an electron version of two slits. Each electron lands as <b>one dot</b>. It never splits.',
				'Let thousands land, and the dots build up <b>interference fringes</b>, exactly like photons in the photons lesson. Each electron travels as a wave through both slits, and lands as a particle in one place.'
			],
			callout: {
				kind: 'insight',
				text: 'No one can say where the next electron will land. The wave sets the chance: many land where the wave is strong, none where the waves from the two slits cancel.'
			},
			changes: [
				'− nickel crystal and panel',
				'+ two slits and a screen',
				'+ electrons landing one at a time',
				'+ switch: 10, 200 or 3000 electrons'
			],
			metrics: NONE,
			interact: {
				kind: 'toggle',
				key: 'n',
				label: 'Electrons landed',
				value: '10',
				options: [
					{ value: '10', label: '10 electrons' },
					{ value: '200', label: '200 electrons' },
					{ value: '3000', label: '3000 electrons' }
				]
			},
			scene: slits(10).scene,
			live: (v) => {
				const n = Number(v.n);
				return slits(n === 200 || n === 3000 ? n : 10);
			}
		},
		{
			short: 'Electron microscopes',
			chapter: 'insight',
			title: 'Seeing atoms with electron waves',
			body: [
				'In the diffraction lesson you saw that no lens can show detail much smaller than the wavelength it uses. Visible light, about 500 nm, cannot show anything smaller than about 200 nm. A virus is a blur.',
				'Electrons sped up through 100 kV have waves of about 0.004 nm. An <b>electron microscope</b> uses magnets as lenses to focus them, and the best ones show <b>single rows of atoms</b>. Matter waves are not a curiosity: they are a tool.'
			],
			callout: {
				kind: 'tip',
				text: 'Its magnetic lenses are far from perfect, so an electron microscope’s finest detail, about 0.1 nm, is much bigger than its wavelength. It still beats light by over a thousand times.'
			},
			changes: ['− slits and screen', '+ light microscope and electron microscope compared'],
			metrics: { V: '100 kV', lam: 'about 4 pm', r1: '—', r2: '—' },
			scene: { entities: microscopes() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The rings at 3.0 kV',
			body: [
				'The voltage is turned down to 3.0 kV. Follow the worked example: what is the radius of the inner ring ($d = 0.213$ nm), in mm?'
			],
			revealBody: [
				'$\\lambda = \\dfrac{h}{\\sqrt{2meV}} = \\dfrac{6.63 \\times 10^{-34}}{\\sqrt{2 \\times 9.11 \\times 10^{-31} \\times 1.60 \\times 10^{-19} \\times 3000}} = 2.24 \\times 10^{-11}$ m.',
				'$r = \\dfrac{0.135 \\times 2.24 \\times 10^{-11}}{0.213 \\times 10^{-9}} = 0.0142$ m $= 14.2$ mm: bigger than at 4.0 kV, because slower electrons have longer waves.'
			],
			changes: [
				'− microscope comparison',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The inner ring’s radius is … mm.',
				answer: 14.2,
				tolerance: 0.3,
				hints: [
					{ values: [12.3], text: 'That is for 4.0 kV. Find the wavelength at 3000 V first.' },
					{ values: [24.6], text: 'That is the outer ring. Use $d = 0.213$ nm for the inner one.' },
					{ values: [0.0142], text: 'That is in metres. Give the answer in mm.' }
				],
				otherHint:
					'Find $\\lambda = h/\\sqrt{2meV}$ with $V = 3000$, then $r = L\\lambda/d$ with everything in metres, then change to mm.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Electrons through a thin crystal make a spot and <b>sharp rings</b>: they diffract, so they are waves.</li><li>Rows of atoms $d$ apart turn the wave by $\\varphi \\approx \\lambda/d$; on a screen $L$ away, $r \\approx L\\lambda/d$.</li><li>More voltage, shorter wave, smaller rings, exactly as $\\lambda = h/\\sqrt{2meV}$ predicts.</li><li>Davisson and Germer measured 0.165 nm where de Broglie predicted 0.167 nm.</li><li>Electrons arrive one dot at a time and build up interference: wave and particle, like light.</li><li>Short electron waves let electron microscopes see rows of atoms.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Bohr’s atom. De Broglie’s waves explain why an electron in an atom can only have certain orbits.'
			},
			changes: ['− panels', '+ recap card'],
			metrics: tubeMetrics(4),
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In an electron diffraction tube, the voltage is turned up. The rings…',
			choices: [
				{ text: 'get bigger' },
				{ text: 'get smaller', correct: true },
				{ text: 'stay the same' },
				{ text: 'disappear' }
			],
			explain:
				'Faster electrons have shorter waves, and $r \\approx L\\lambda/d$, so the rings shrink.'
		},
		{
			kind: 'number',
			question:
				'Electrons of wavelength 20 pm pass through a crystal with rows 0.20 nm apart onto a screen 0.15 m away. Ring radius, in mm?',
			answer: 15,
			tolerance: 0.1,
			unit: 'mm',
			explain:
				'$r \\approx \\frac{L\\lambda}{d} = \\frac{0.15 \\times 20 \\times 10^{-12}}{0.20 \\times 10^{-9}} = 0.015$ m $= 15$ mm.'
		},
		{
			kind: 'choice',
			question: 'What do sharp diffraction rings from electrons show?',
			choices: [
				{ text: 'Electrons are tiny charged balls only' },
				{ text: 'Electrons behave as waves', correct: true },
				{ text: 'The crystal is giving off light' },
				{ text: 'Electrons repel each other in the beam' }
			],
			explain: 'Diffraction is a wave effect; the ring sizes match the de Broglie wavelength.'
		}
	]
};

export default lesson;
