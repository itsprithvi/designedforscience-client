import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	line,
	panel,
	point,
	polygon,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-relativity-and-cosmos/08-expanding-universe.md
 * No physics kit yet: spectra are rainbow `rect` bands (400–750 nm, the last
 * 50 nm grey for infrared) with dark `segment` lines; galaxies are sampled
 * ellipse `polygon`s with a bright core `counter`; light is a wavy open
 * `polygon` with an arrow `segment` at its tip. Persistent ids: gal, earth,
 * lab*, gx* (the two strips), g0–g14 / h0–h14 (the grid of galaxies).
 *
 * c = 3.00e5 km/s. Hydrogen lines 410, 434, 486, 656 nm. The galaxy:
 * 656 → 678 nm, 22/656 = 0.0335, v ≈ 10,000 km/s. H0 = 70 km/s per Mpc:
 * d = 10,000 / 70 = 143 Mpc ≈ 466 million light-years.
 */

type Entities = Record<string, Entity>;

const C = 3.0e5; // km/s
const H0 = 70; // km/s per Mpc
const LINES = [410, 434, 486, 656]; // nm, hydrogen
const V0 = 10000; // km/s, the galaxy
const RAINBOW: Tone[] = ['unknown', 'blue', 'result', 'given', 'accent', 'error'];

/** 4-digit numbers plain, 5-digit with a comma: 6000, 10,000. */
const fmt = (n: number) =>
	Math.abs(n) >= 10000 ? Math.abs(n).toLocaleString('en-US') : String(Math.abs(n));
const signed = (x: number, dp = 1) =>
	x > 0 ? `+${x.toFixed(dp)}` : x < 0 ? `−${(-x).toFixed(dp)}` : (0).toFixed(dp);
const shifted = (nm: number, v: number) => nm * (1 + v / C);

// ── Shapes ──────────────────────────────────────────────────────────────────
function galaxy(
	id: string,
	cx: number,
	cy: number,
	o: { rx?: number; ry?: number; tone?: Tone; alpha?: number } = {}
): Entities {
	const rx = o.rx ?? 50;
	const ry = o.ry ?? 18;
	const pts: number[] = [];
	for (let i = 0; i < 36; i++) {
		const a = (i / 36) * 2 * Math.PI;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	const tone = o.tone ?? 'accent';
	return {
		[id]: polygon(pts, { tone, fill: 0.35, width: 2, alpha: o.alpha ?? 1 }),
		[`${id}C`]: counter(cx, cy, { r: Math.min(7, ry * 0.5), tone: 'given', opacity: o.alpha ?? 1 })
	};
}

/** A light wave from x1 to x2 along y, with wavelength lam and an arrow at the end. */
function wave(id: string, x1: number, x2: number, y: number, lam: number, amp = 7): Entities {
	const pts: number[] = [];
	const end = x2 - 10;
	const n = Math.ceil((end - x1) / 3);
	for (let i = 0; i <= n; i++) {
		const x = x1 + ((end - x1) * i) / n;
		pts.push(x, y - amp * Math.sin(((x - x1) / lam) * 2 * Math.PI));
	}
	const yEnd = pts[pts.length - 1]!;
	return {
		[id]: polygon(pts, { open: true, tone: 'error', width: 2.5 }),
		[`${id}H`]: segment(end - 2, yEnd, x2, y, { arrow: 'end', width: 2.5, tone: 'error' })
	};
}

// ── Spectrum strips ─────────────────────────────────────────────────────────
const SX0 = 150;
const SX1 = 730;
const px = (nm: number) => SX0 + ((nm - 400) * (SX1 - SX0)) / 350;

function strip(p: string, y: number, lines: number[]): Entities {
	const out: Entities = {};
	RAINBOW.forEach((t, i) => {
		out[`${p}B${i}`] = rect(px(400 + 50 * i), y, px(450) - px(400), 40, {
			tone: t,
			fill: 0.3,
			width: 0
		});
	});
	out[`${p}B6`] = rect(px(700), y, px(750) - px(700), 40, { tone: 'muted', fill: 0.15, width: 0 });
	out[`${p}F`] = rect(SX0, y, SX1 - SX0, 40, { tone: 'muted', fill: 0, width: 1.5 });
	lines.forEach((nm, i) => {
		out[`${p}L${i}`] = segment(px(nm), y + 2, px(nm), y + 38, { width: 3.5 });
	});
	return out;
}

/** Steps 1–3: the galaxy, its light and the two strips. */
function spectra(v: number, mode: 'ask' | 'reveal' | 'slider'): Entities {
	const gl = LINES.map((nm) => shifted(nm, v));
	const red = gl[3]!;
	const e: Entities = {
		...galaxy('gal', 110, 85),
		galL: text(110, 122, 'a far galaxy', { size: 15 }),
		...wave('light', 175, 610, 85, 26),
		earth: circle(650, 85, 20, { tone: 'blue', filled: true }),
		earthL: text(650, 122, 'Earth', { size: 15 }),
		labT: text(SX0, 160, 'hydrogen in a lab', { size: 16, anchor: 'start' }),
		...strip('lab', 175, LINES),
		labN: text(px(656), 160, '656 nm', { size: 15 }),
		gxT: text(SX0, 255, 'the galaxy’s light', { size: 16, anchor: 'start' }),
		...strip('gx', 270, gl),
		gxN: text(px(red), 255, mode === 'slider' ? `${red.toFixed(1)} nm` : '678 nm', { size: 15 }),
		t400: text(px(400), 332, '400 nm', { size: 14, tone: 'muted' }),
		t500: text(px(500), 332, '500', { size: 14, tone: 'muted' }),
		t600: text(px(600), 332, '600', { size: 14, tone: 'muted' }),
		t700: text(px(700), 332, '700', { size: 14, tone: 'muted' }),
		tIR: text(px(725), 160, 'infrared', { size: 14, tone: 'muted' })
	};
	if (mode === 'ask')
		e.q = text(400, 395, 'The red line moved from 656 nm to 678 nm. Why?', {
			size: 20,
			tone: 'unknown'
		});
	if (mode === 'reveal') {
		e.go = segment(120, 45, 60, 45, { arrow: 'end', width: 3, tone: 'blue' });
		e.goL = text(135, 45, 'moving away', { size: 15, tone: 'blue', anchor: 'start' });
		e.q = text(400, 395, 'redshift: its light waves are stretched', { size: 20, tone: 'result' });
	}
	if (mode === 'slider') {
		if (v > 0) e.go = segment(120, 45, 60, 45, { arrow: 'end', width: 3, tone: 'blue' });
		if (v < 0) e.go = segment(60, 45, 120, 45, { arrow: 'end', width: 3, tone: 'blue' });
		e.goL = text(
			135,
			45,
			v > 0
				? `moving away at ${fmt(v)} km/s`
				: v < 0
					? `coming towards us at ${fmt(v)} km/s`
					: 'standing still',
			{ size: 15, tone: 'blue', anchor: 'start' }
		);
		const d656 = red - 656;
		const d486 = gl[2]! - 486;
		e.r1 = text(230, 372, `656 nm → ${red.toFixed(1)} nm (${signed(d656)} nm)`, { size: 16 });
		e.r2 = text(570, 372, `486 nm → ${gl[2]!.toFixed(1)} nm (${signed(d486)} nm)`, { size: 16 });
		e.q = text(
			400,
			408,
			v === 0
				? 'no motion, no shift'
				: `every line ${v > 0 ? 'grows' : 'shrinks'} by the same fraction: ${(Math.abs(v) / C).toFixed(3)}`,
			{ size: 17, tone: 'result' }
		);
	}
	return e;
}

function sliderStep(v: number) {
	return {
		scene: { entities: spectra(v, 'slider') },
		metrics: {
			shift: `${signed(shifted(656, v) - 656)} nm`,
			v: v < 0 ? `−${fmt(v)} km/s (towards)` : `${fmt(v)} km/s`,
			d: '?'
		}
	};
}

// ── Step 4: one period, not to scale ────────────────────────────────────────
function onePeriod(): Entities {
	return {
		top: text(250, 50, 'Earth is far off to the right →', { size: 16, tone: 'muted' }),
		...galaxy('ghost', 140, 150, { rx: 22, ry: 9, alpha: 0.35 }),
		...galaxy('gal', 80, 150, { rx: 22, ry: 9 }),
		c1: segment(440, 115, 440, 185, { width: 3, tone: 'blue' }),
		c1L: text(440, 98, 'first crest', { size: 15, tone: 'blue' }),
		c2: segment(80, 115, 80, 185, { width: 3, tone: 'blue' }),
		c2L: text(80, 98, 'next crest', { size: 15, tone: 'blue' }),
		aC: segment(140, 225, 440, 225, { arrow: 'both', width: 2 }),
		aCL: text(290, 248, '$cT = \\lambda$', { size: 16 }),
		aV: segment(80, 285, 140, 285, { arrow: 'both', width: 2 }),
		aVL: text(155, 285, '$vT$', { size: 16, anchor: 'start' }),
		aL: segment(80, 335, 440, 335, { arrow: 'both', width: 2, tone: 'result' }),
		aLL: text(260, 358, "$\\lambda' = (c + v)T$", { size: 16, tone: 'result' }),
		note: text(260, 405, 'the galaxy’s move is drawn far too big', { size: 15, tone: 'muted' }),
		work: panel(
			505,
			60,
			270,
			[
				"$\\lambda' = \\lambda + vT = \\lambda\\left(1 + \\frac{v}{c}\\right)$",
				'$\\frac{\\Delta\\lambda}{\\lambda} = \\frac{v}{c}$',
				'$\\frac{22}{656} = 0.0335$',
				'$v = 0.0335 \\times 3.00 \\times 10^5$ km/s',
				'$v \\approx 10\\,000$ km/s'
			],
			{ title: 'The galaxy’s speed', size: 16 }
		)
	};
}

// ── Steps 5 and 8: Hubble's graph ───────────────────────────────────────────
const CLUSTERS: [string, number, number][] = [
	['Virgo', 17, 1100],
	['Hydra', 50, 3800],
	['Perseus', 75, 5400],
	['Coma', 100, 6900]
];
const D0 = V0 / H0; // 142.9 Mpc

function hubble(F: Frame, big: boolean): Entities {
	const e: Entities = {
		hAx: axes(F, {
			xstep: big ? 25 : 50,
			ystep: big ? 2000 : 5000,
			xlabel: 'distance (Mpc)',
			ylabel: 'speed away (km/s)',
			grid: big
		}),
		hLine: line(F, H0, 0, { tone: 'blue' })
	};
	CLUSTERS.forEach(([name, d, v], i) => {
		e[`hP${i}`] = point(F, d, v, { tone: 'accent' });
		if (big)
			e[`hN${i}`] = text(sx(F, d) + 10, sy(F, v) + 16, name, {
				size: 14,
				anchor: 'start'
			});
	});
	e.hUs = point(F, D0, V0, { tone: 'result', guides: true });
	e.hUsL = text(sx(F, D0) - 10, sy(F, V0) - 20, 'the galaxy', {
		size: 14,
		tone: 'result',
		anchor: 'end'
	});
	return e;
}
const HF: Frame = { x: 110, y: 60, w: 410, h: 300, xmin: 0, xmax: 150, ymin: 0, ymax: 11000 };
const HS: Frame = { x: 80, y: 90, w: 250, h: 240, xmin: 0, xmax: 150, ymin: 0, ymax: 11000 };

// ── Step 6: the grid of galaxies ────────────────────────────────────────────
const GAP = 60;
const GRID: [number, number][] = [];
for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) GRID.push([i, j]);
const before = ([i, j]: [number, number]): [number, number] => [240 + GAP * i, 240 + GAP * j];

/** The grid after every gap has grown by half, seen from galaxy `ref`. */
function lattice(ref: [number, number]): Entities {
	const [rx, ry] = before(ref);
	const e: Entities = {};
	GRID.forEach((g, k) => {
		const [bx, by] = before(g);
		const ax = rx + 1.5 * (bx - rx);
		const ay = ry + 1.5 * (by - ry);
		e[`h${k}`] = counter(bx, by, { r: 7, tone: 'accent', opacity: 0.3 });
		e[`g${k}`] = counter(ax, ay, { r: 7, tone: 'accent' });
		const len = Math.hypot(ax - bx, ay - by);
		if (len > 1) {
			const ux = (ax - bx) / len;
			const uy = (ay - by) / len;
			e[`a${k}`] = segment(bx + 6 * ux, by + 6 * uy, ax - 9 * ux, ay - 9 * uy, {
				arrow: 'end',
				width: 2,
				tone: 'blue'
			});
		}
	});
	e.ring = circle(rx, ry, 14, { tone: 'result' });
	return e;
}

function views(corner: boolean) {
	return {
		scene: {
			entities: {
				top: text(270, 45, 'every gap grows by half', { size: 18 }),
				...lattice(corner ? [-2, -1] : [0, 0]),
				view: panel(
					500,
					90,
					275,
					[
						'1 gap away: 10 → 15 Mpc',
						'it moved 5 Mpc',
						'2 gaps away: 20 → 30 Mpc',
						'it moved 10 Mpc'
					],
					{ title: corner ? 'Seen from a corner galaxy' : 'Seen from the middle galaxy', size: 16 }
				),
				tw: text(637, 305, 'twice as far, twice as fast', { size: 17, tone: 'result' }),
				all: text(637, 340, 'every galaxy sees Hubble’s law', { size: 17, tone: 'result' })
			}
		}
	};
}

// ── Step 7: stretching space ────────────────────────────────────────────────
function stretching(): Entities {
	return {
		r1T: text(40, 75, 'when the light left', { size: 17, anchor: 'start' }),
		...galaxy('gal', 80, 130, { rx: 30, ry: 11 }),
		...galaxy('mw', 380, 130, { rx: 30, ry: 11, tone: 'blue' }),
		...wave('w1', 115, 345, 130, 40, 10),
		l1: segment(115, 160, 155, 160, { arrow: 'both', width: 1.8 }),
		l1L: text(135, 182, '$\\lambda$', { size: 16 }),
		mwL: text(380, 100, 'Milky Way', { size: 14, tone: 'blue' }),
		n1: text(590, 118, 'drawn for a galaxy so far away', { size: 15, tone: 'muted' }),
		n2: text(590, 143, 'that space doubled on the way', { size: 15, tone: 'muted' }),
		r2T: text(40, 265, 'when the light arrives: every gap twice as big', {
			size: 17,
			anchor: 'start'
		}),
		...galaxy('gal2', 80, 320, { rx: 30, ry: 11 }),
		...galaxy('mw2', 680, 320, { rx: 30, ry: 11, tone: 'blue' }),
		...wave('w2', 115, 645, 320, 80, 10),
		l2: segment(115, 350, 195, 350, { arrow: 'both', width: 1.8 }),
		l2L: text(155, 372, '$2\\lambda$', { size: 16 }),
		mw2L: text(680, 290, 'Milky Way', { size: 14, tone: 'blue' })
	};
}

const M_ALL = { shift: '22 nm', v: '10,000 km/s', d: '143 Mpc' };

const lesson: LessonInput = {
	id: 'expanding-universe',
	title: 'Redshift and the expanding universe',
	summary:
		'Hydrogen’s red line sits at 656 nm in every lab, but in a far galaxy’s light it turns up at 678 nm. That small shift tells you the galaxy is racing away, and that the whole universe is growing.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['doppler-effect', 'stars'],
	metrics: [
		{ key: 'shift', label: 'Line shift' },
		{ key: 'v', label: 'Speed away' },
		{ key: 'd', label: 'Distance' }
	],
	goals: [
		{ text: 'Predict what a shift towards longer wavelengths means', step: 2 },
		{ text: 'See that every line in a spectrum shifts by the same fraction', step: 3 },
		{
			text: 'Show that, for speeds much less than light’s, $\\frac{\\Delta\\lambda}{\\lambda} = \\frac{v}{c}$',
			step: 4
		},
		{ text: 'Use Hubble’s law $v = H_0 d$ to find a galaxy’s distance from its speed', step: 5 },
		{ text: 'Explain why every galaxy sees the others moving away, with no centre', step: 6 },
		{ text: 'Describe redshift as light stretched by stretching space', step: 7 }
	],
	steps: [
		{
			short: 'A galaxy’s light',
			chapter: 'problem',
			title: 'Why has hydrogen’s red line moved?',
			body: [
				'Hydrogen always marks the same four visible wavelengths. In the light of a star they show up as dark lines, and the red one sits at <b>656 nm</b>, in every lab on Earth and in the Sun.',
				'A telescope splits the light of a far galaxy into its colours. The same pattern of four lines is there, but the red line is at <b>678 nm</b>, and every other line has moved too. What has happened to this light?'
			],
			callout: {
				kind: 'concept',
				text: 'A galaxy is a huge family of stars, like our Milky Way. Its spectrum shows the dark lines of the hydrogen in its stars, at the wavelengths you met in the atom lessons.'
			},
			changes: [
				'+ a far galaxy and Earth',
				'+ hydrogen’s lines in a lab',
				'+ the same lines in the galaxy’s light'
			],
			metrics: { shift: '?', v: '?', d: '?' },
			scene: { entities: spectra(V0, 'ask') }
		},
		{
			short: 'Away or towards?',
			chapter: 'predict',
			title: 'What does a longer wavelength mean?',
			body: [
				'Every line in the galaxy’s light has moved to a <b>longer wavelength</b>, towards the red end. What does that tell you about the galaxy?'
			],
			revealBody: [
				'The galaxy is <b>moving away</b> from us. Just as a siren driving away sounds lower, a light source moving away sends you stretched waves: every wavelength gets longer.',
				'Astronomers call this a <b>redshift</b>: a shift towards the red end. A source coming towards you gives a <b>blueshift</b>.'
			],
			callout: {
				kind: 'warn',
				text: '“Redshifted” does not mean “looks red”. Every line moves along by about 3%, so the galaxy looks the same colour to your eye. A cooler star changes how bright each colour is, but it cannot move hydrogen’s lines: only motion does that.'
			},
			changes: ['~ (after you answer) the galaxy’s arrow and the answer'],
			metrics: { shift: '22 nm', v: '?', d: '?' },
			predict: {
				question: 'The lines have moved to longer wavelengths, so the galaxy is…',
				choices: [
					{ text: 'moving away from us', correct: true },
					{
						text: 'coming towards us',
						hint: 'Think of the siren: coming towards you, its waves were squashed and its note was higher. Here the waves are longer.'
					},
					{
						text: 'cooler than the Sun, so its light is redder',
						hint: 'A cooler star glows with more red light, but hydrogen’s lines stay at 656 nm. Something has moved the lines themselves.'
					},
					{
						text: 'red in colour',
						hint: 'Every line moved by only about 3%. Your eye would not notice the colour change at all.'
					}
				]
			},
			scene: { entities: spectra(V0, 'ask') },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: spectra(V0, 'reveal') },
							metrics: { shift: '22 nm', v: 'moving away', d: '?' }
						}
					: {}
		},
		{
			short: 'Faster, further shift',
			chapter: 'explore',
			title: 'Every line shifts by the same fraction',
			body: [
				'Drag the galaxy’s speed. The faster it moves away, the further every line slides towards the red. At 30,000 km/s the 656 nm line has slid right out of the visible band, into the infrared.',
				'The red line moves more nanometres than the blue ones, but each line grows by the <b>same fraction</b> of its own wavelength. Drag below zero: a galaxy coming towards us gives a <b>blueshift</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Because all four lines move by the same fraction, astronomers can be sure the shift comes from motion, and not from some other change in the gas.'
			},
			changes: [
				'+ speed slider',
				'~ the galaxy’s lines move with its speed',
				'+ the shift of two lines'
			],
			metrics: sliderStep(V0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'v',
						label: 'Speed away (km/s)',
						min: -6000,
						max: 30000,
						step: 2000,
						value: V0
					}
				]
			},
			scene: sliderStep(V0).scene,
			live: (vars) => sliderStep(Number(vars.v))
		},
		{
			short: 'How fast is it going?',
			chapter: 'derive',
			title: 'Working out the speed',
			body: [
				"Follow one period $T$, the time between two crests. The first crest travels a distance $cT$, which is one wavelength $\\lambda$. Meanwhile the galaxy moves away a distance $vT$ before it sends the next crest. So the crests arrive spread out: $\\lambda' = \\lambda + vT$.",
				'Since $T = \\frac{\\lambda}{c}$, the stretch is $\\Delta\\lambda = \\lambda\\frac{v}{c}$, so <b>$\\frac{\\Delta\\lambda}{\\lambda} = \\frac{v}{c}$</b>. The galaxy’s lines grew by 3.35%, so it moves at 3.35% of light’s speed: about <b>10,000 km/s</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Light needs no air to travel in, so only the speed of the galaxy compared with you counts. This simple rule works while $v$ is much less than $c$; nearer light’s speed you need relativity’s version.'
			},
			changes: ['− the strips', '+ one period of the light, not to scale', '+ the working'],
			metrics: { shift: '22 nm', v: '10,000 km/s', d: '?' },
			scene: { entities: onePeriod() }
		},
		{
			short: 'Hubble’s law',
			chapter: 'insight',
			title: 'The further away, the faster',
			body: [
				'In 1929 Edwin Hubble, building on work by Georges Lemaître, plotted galaxies’ speeds against their distances. Far-off galaxies are all moving away, and the points fall on a straight line: <b>twice as far away, twice as fast</b>.',
				'This is <b>Hubble’s law</b>, $v = H_0 d$. Today’s value of the Hubble constant is $H_0 \\approx 70$ km/s for every megaparsec (Mpc) of distance. So the galaxy, at 10,000 km/s, is $10\\,000 \\div 70 = 143$ Mpc away.'
			],
			callout: {
				kind: 'tip',
				text: 'A megaparsec is about 3.26 million light-years ($3.09 \\times 10^{22}$ m). So 143 Mpc is about 470 million light-years: the light you see left the galaxy before there were dinosaurs.'
			},
			changes: [
				'− the period drawing and working',
				'+ speed against distance for four galaxy clusters',
				'+ the galaxy on the line'
			],
			metrics: M_ALL,
			scene: {
				entities: {
					...hubble(HF, true),
					law: panel(
						540,
						70,
						238,
						[
							'$v = H_0 d$',
							'$H_0 \\approx 70$ km/s per Mpc',
							'$d = \\frac{10\\,000}{70} = 143$ Mpc',
							'about 470 million light-years'
						],
						{ title: 'Hubble’s law', size: 15 }
					)
				}
			}
		},
		{
			short: 'Where is the centre?',
			chapter: 'explore',
			title: 'Every galaxy sees the same thing',
			body: [
				'Picture a loaf of raisin bread rising in the oven. Every gap between raisins grows by the same fraction, so a raisin twice as far away moves away twice as fast. Switch which galaxy you watch from.',
				'From the middle or from a corner, you see the <b>same</b> thing: all the others moving away, faster in proportion to their distance. Every galaxy sees Hubble’s law. So the universe has <b>no centre</b>, and it isn’t expanding into an empty room around it.'
			],
			callout: {
				kind: 'warn',
				text: 'All galaxies moving away from us does not put us at the centre. Watchers in every galaxy see exactly the same, because it is the gaps between galaxies that grow.'
			},
			changes: [
				'− the graph',
				'+ a grid of galaxies, before and after',
				'+ choose which galaxy you watch from'
			],
			metrics: M_ALL,
			interact: {
				kind: 'toggle',
				key: 'from',
				label: 'Watch from',
				value: 'middle',
				options: [
					{ value: 'middle', label: 'From the middle galaxy' },
					{ value: 'corner', label: 'From a corner galaxy' }
				]
			},
			scene: views(false).scene,
			live: (vars) => views(String(vars.from) === 'corner')
		},
		{
			short: 'Stretching space',
			chapter: 'insight',
			title: 'The light stretches with space',
			body: [
				'A better picture than galaxies flying through space: <b>space itself is stretching</b>. The galaxies sit still in their own patch of space, but the space between them grows.',
				'Light crossing that space gets stretched with it. If every gap grows 3.35% while the light travels, its waves grow 3.35% too. That is the redshift you measured. For the furthest galaxies the waves arrive several times longer than they left.'
			],
			callout: {
				kind: 'warn',
				text: 'You, Earth and the Milky Way are not growing. Gravity and the forces in atoms hold them together, so only the gaps between far-apart galaxy groups grow. Our neighbour Andromeda is even coming towards us at about 300 km/s: its light is blueshifted.'
			},
			changes: ['− the grid of galaxies', '+ light leaving a galaxy, and arriving stretched'],
			metrics: M_ALL,
			scene: { entities: stretching() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Light from a source moving away is <b>redshifted</b>: every wavelength gets longer. Coming towards you, it is blueshifted.</li><li>For speeds much less than light’s: $\\frac{\\Delta\\lambda}{\\lambda} = \\frac{v}{c}$.</li><li><b>Hubble’s law:</b> far galaxies move away at $v = H_0 d$, with $H_0 \\approx 70$ km/s per Mpc.</li><li>Every galaxy sees the same thing: the universe has <b>no centre</b>.</li><li>Space itself stretches, and stretches the light crossing it. Bound things like you, Earth and the Milky Way don’t stretch.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: run the expansion backwards. When was everything together, and where did that hot beginning leave its glow?'
			},
			changes: ['− the stretched light', '+ Hubble’s graph', '+ recap card'],
			metrics: M_ALL,
			scene: {
				entities: {
					...hubble(HS, false),
					rules: panel(
						360,
						50,
						415,
						[
							'Moving away: redshift; coming closer: blueshift',
							'$\\frac{\\Delta\\lambda}{\\lambda} = \\frac{v}{c}$ when $v \\ll c$',
							'Hubble’s law: $v = H_0 d$, $H_0 \\approx 70$ km/s per Mpc',
							'No centre: every galaxy sees the same',
							'Space stretches, and stretches light'
						],
						{ title: 'Rules', size: 15 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A hydrogen line made at 500 nm in the lab is seen at 510 nm in a galaxy’s light. How fast is the galaxy moving away?',
			answer: 6000,
			tolerance: 10,
			unit: 'km/s',
			explain:
				'$\\frac{\\Delta\\lambda}{\\lambda} = \\frac{10}{500} = 0.02$, so $v = 0.02 \\times 3.00 \\times 10^5 = 6000$ km/s.'
		},
		{
			kind: 'number',
			question:
				'A galaxy moves away at 3500 km/s. With $H_0 = 70$ km/s per Mpc, how far away is it?',
			answer: 50,
			unit: 'Mpc',
			explain: '$d = v/H_0 = 3500/70 = 50$ Mpc.'
		},
		{
			kind: 'choice',
			question: 'Astronomers in a distant galaxy look out at the universe. They see…',
			choices: [
				{ text: 'all galaxies rushing towards them' },
				{ text: 'galaxies moving away from the Milky Way, the true centre' },
				{ text: 'galaxies moving away from them, faster the further they are', correct: true },
				{ text: 'no motion at all' }
			],
			explain: 'Every galaxy sees the same Hubble law: the universe has no centre.'
		}
	]
};

export default lesson;
