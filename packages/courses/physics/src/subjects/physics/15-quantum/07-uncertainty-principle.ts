import type { Entity } from '@dfs/engine';
import {
	angle,
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-quantum/07-uncertainty-principle.md
 * No physics kit yet: the slit is two rects, the diffracted fan a polygon
 * wedge, momentum arrows are segments, wave packets are `plot`s of
 * e^(−x²/2σ²) cos kx, and the atom is a counter with faint circles.
 *
 * h = 6.63 × 10⁻³⁴ J s, m = 9.11 × 10⁻³¹ kg, h/4π = 5.28 × 10⁻³⁵ J s.
 * Red laser 650 nm, wall 2.0 m: band ≈ 2Lλ/a: 1 mm → 2.6 mm, 0.02 mm → 13 cm.
 * sin θ = λ/a: 2 µm 19.0°, 5 µm 7.5°, 10 µm 3.7°, 20 µm 1.9°; Δp = h/a.
 * Electron, Δx = 1.0 × 10⁻¹⁰ m: Δv ≥ 5.8 × 10⁵ m/s. Ball 0.16 kg, 1 mm:
 * Δv ≥ 3.3 × 10⁻³¹ m/s. Atom size: KE = ħ²/2mr², PE = −ke²/r → 0.053 nm, −13.6 eV.
 */

type Entities = Record<string, Entity>;

const PROD = '$6.63 \\times 10^{-34}$ J s';

// ── steps 1–2: laser, slit and wall ────────────────────────────────────────
const BY = 215;

function barrier(x: number, cy: number, gap: number, top = 60, bottom = 370): Entities {
	return {
		barT: rect(x, top, 10, cy - gap / 2 - top, { tone: 'ink', fill: 0.85 }),
		barB: rect(x, cy + gap / 2, 10, bottom - cy - gap / 2, { tone: 'ink', fill: 0.85 })
	};
}

function apparatus(gap: number): Entities {
	return {
		laser: rect(40, BY - 15, 90, 30, { tone: 'muted', fill: 0.8 }),
		laserL: text(85, BY + 40, 'red laser, 650 nm', { size: 15 }),
		beamIn: segment(130, BY, 300, BY, { width: 3, tone: 'error' }),
		...barrier(300, BY, gap),
		slitL: text(305, 42, 'slit', { size: 15, tone: 'muted' }),
		wall: rect(690, 60, 15, 320, { tone: 'muted', fill: 0.5 }),
		wallL: text(697, 405, 'wall, 2.0 m away', { size: 15, tone: 'muted' })
	};
}

function puzzle(): Entities {
	return {
		...apparatus(20),
		beamOut: segment(310, BY, 684, BY, { width: 8, tone: 'error', alpha: 0.7 }),
		spot: rect(684, BY - 5, 6, 10, { tone: 'error', fill: 1 }),
		t1: text(500, 150, 'slit 1 mm: spot about 3 mm', { size: 17 }),
		t2: text(500, 300, 'slit 0.02 mm: spot = ?', { size: 18, tone: 'unknown' })
	};
}

function narrowed(revealed: boolean) {
	const e: Entities = {
		...apparatus(6),
		t1: text(500, 150, 'slit 0.02 mm', { size: 17 })
	};
	if (revealed) {
		e.fan = polygon([310, BY - 3, 684, 150, 684, 280, 310, BY + 3], { tone: 'error', fill: 0.25 });
		e.band = rect(684, 150, 6, 130, { tone: 'error', fill: 0.9 });
		e.side1 = rect(684, 120, 6, 25, { tone: 'error', fill: 0.9, alpha: 0.35 });
		e.side2 = rect(684, 285, 6, 25, { tone: 'error', fill: 0.9, alpha: 0.35 });
		e.t2 = text(520, 330, 'about 13 cm wide', { size: 18, tone: 'error' });
	} else {
		e.q = text(655, BY, '?', { size: 30, tone: 'unknown' });
		e.t2 = text(500, 300, 'spot = ?', { size: 18, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: { dx: '0.02 mm', dp: revealed ? 'wide' : '?', prod: '?' }
	};
}

// ── step 3: squeeze and spread ─────────────────────────────────────────────
const SLITS: Record<number, { deg: string; dp: string }> = {
	2: { deg: '19.0°', dp: '$3.3 \\times 10^{-28}$ kg·m/s' },
	5: { deg: '7.5°', dp: '$1.3 \\times 10^{-28}$ kg·m/s' },
	10: { deg: '3.7°', dp: '$6.6 \\times 10^{-29}$ kg·m/s' },
	20: { deg: '1.9°', dp: '$3.3 \\times 10^{-29}$ kg·m/s' }
};
const CY = 225;

/** The slit at sx (gap 3 units per µm) and its fan to a screen at x1. */
function fan(a: number, sx: number, x1: number, top: number, bottom: number): Entities {
	const gap = 3 * a;
	const th = Math.asin(0.65 / a);
	const hw = (x1 - sx - 10) * Math.tan(th);
	return {
		...barrier(sx, CY, gap, top, bottom),
		fan: polygon(
			[sx + 10, CY - gap / 2, x1, CY - gap / 2 - hw, x1, CY + gap / 2 + hw, sx + 10, CY + gap / 2],
			{ tone: 'error', fill: 0.25 }
		),
		axis: segment(sx + 10, CY, x1, CY, { width: 1.5, tone: 'muted', dashed: true }),
		screen: segment(x1, top, x1, bottom, { width: 4, tone: 'muted' })
	};
}

function squeeze(raw: number) {
	const a = [2, 5, 10, 20].reduce((p, q) => (Math.abs(q - raw) < Math.abs(p - raw) ? q : p));
	const s = SLITS[a]!;
	const th = (Math.asin(0.65 / a) * 180) / Math.PI;
	const hw = 390 * Math.tan((th * Math.PI) / 180) + 1.5 * a;
	const e: Entities = {
		...fan(a, 300, 700, 40, 410),
		ang: angle(310, CY, 0, th, { r: 80, tone: 'accent' }),
		angL: text(400, CY - 12 - Math.min(40, 80 * Math.tan((th * Math.PI) / 180)), '$\\theta$', {
			size: 15,
			tone: 'accent'
		}),
		band: segment(725, CY - hw, 725, CY + hw, { width: 2, arrow: 'both', tone: 'error' }),
		t1: text(170, 330, `slit ${a} µm`, { size: 17 }),
		t2: text(170, 362, `spread angle ${s.deg}`, { size: 17, tone: 'error' })
	};
	for (let i = 0; i < 7; i++)
		e[`cr${i}`] = segment(90 + 30 * i, 175, 90 + 30 * i, 275, { width: 2, tone: 'error' });
	return {
		scene: { entities: e },
		metrics: { dx: `$${a} \\times 10^{-6}$ m`, dp: s.dp, prod: PROD }
	};
}

// ── step 4: the working ────────────────────────────────────────────────────
function arrows(): Entities {
	const th = Math.asin(0.65 / 2);
	const L = 150;
	const tx = 130 + L * Math.cos(th);
	const ty = CY - L * Math.sin(th);
	return {
		...fan(2, 120, 340, 90, 360),
		pS: segment(130, CY, 130 + L, CY, { width: 3, arrow: 'end', tone: 'blue' }),
		pSL: text(205, CY + 22, '$p$', { size: 16, tone: 'blue' }),
		pT: segment(130, CY, tx, ty, { width: 3, arrow: 'end', tone: 'blue' }),
		pTL: text(190, 182, '$p$', { size: 16, tone: 'blue' }),
		side: segment(tx, CY, tx, ty, { width: 2.5, dashed: true, tone: 'accent' }),
		sideL: text(260, 140, '$\\Delta p = p\\sin\\theta$', { size: 16, tone: 'accent' })
	};
}

function working(): Entities {
	return {
		...arrows(),
		work: panel(
			400,
			60,
			380,
			[
				'Position: $\\Delta x = a$',
				'Edge of the fan: $\\sin\\theta = \\tfrac{\\lambda}{a}$',
				'Sideways: $\\Delta p = p\\sin\\theta = \\tfrac{h}{\\lambda} \\cdot \\tfrac{\\lambda}{a} = \\tfrac{h}{a}$',
				'$\\Delta x \\, \\Delta p = a \\times \\tfrac{h}{a} = h$',
				'Careful version: $\\Delta x \\, \\Delta p \\ge \\tfrac{h}{4\\pi}$'
			],
			{ title: 'Squeeze and spread', size: 16, lineH: 50, highlight: 3 }
		)
	};
}

// ── step 5: wave packets ───────────────────────────────────────────────────
const W: Frame = { x: 40, y: 60, w: 500, h: 160, xmin: -10, xmax: 10, ymin: -1.2, ymax: 1.2 };
const M: Frame = { x: 590, y: 90, w: 180, h: 110, xmin: 0, xmax: 8, ymin: 0, ymax: 1.25 };
const K0 = (2 * Math.PI) / 1.6;

const MIXES: Record<string, { sigma: number; l1: string; l2: string; dx: string; dp: string }> = {
	one: { sigma: 0, l1: 'one exact momentum', l2: 'position: anywhere', dx: 'anywhere', dp: '0' },
	narrow: {
		sigma: 4,
		l1: 'momentum: fairly sure',
		l2: 'position: spread out',
		dx: 'large',
		dp: 'small'
	},
	wide: {
		sigma: 1,
		l1: 'momentum: very unsure',
		l2: 'position: pinned down',
		dx: 'small',
		dp: 'large'
	}
};

function packets(mode: string) {
	const m = MIXES[mode] ?? MIXES.one!;
	const wave: number[] = [];
	for (let i = 0; i <= 600; i++) {
		const x = -10 + (20 * i) / 600;
		const env = m.sigma ? Math.exp(-(x * x) / (2 * m.sigma * m.sigma)) : 1;
		wave.push(x, env * Math.cos(K0 * x));
	}
	let mix: number[];
	if (m.sigma) {
		const sk = 1 / m.sigma;
		mix = [];
		for (let i = 0; i <= 160; i++) {
			const k = (8 * i) / 160;
			mix.push(k, Math.exp(-((k - K0) ** 2) / (2 * sk * sk)));
		}
	} else mix = [K0, 0, K0, 1];
	return {
		scene: {
			entities: {
				wAx: segment(40, 140, 540, 140, { width: 1.5, tone: 'muted' }),
				wave: plot(W, wave, { tone: 'blue', width: 2.5 }),
				l1: text(290, 265, m.l1, { size: 17, tone: 'blue' }),
				l2: text(290, 300, m.l2, { size: 17 }),
				mT: text(680, 65, 'wavelengths in the mix', { size: 15 }),
				mAx: axes(M, { xstep: 100, ystep: 100, grid: false }),
				mix: plot(M, mix, { tone: 'accent', width: 2.5 }),
				mL: text(680, 228, 'momentum $p$', { size: 14, tone: 'muted' })
			}
		},
		metrics: { dx: m.dx, dp: m.dp, prod: '—' }
	};
}

// ── step 6: an electron in an atom ─────────────────────────────────────────
function atom(revealed: boolean) {
	const e: Entities = {
		c3: circle(210, 225, 80, { tone: 'blue', filled: true, alpha: 0.12 }),
		c2: circle(210, 225, 55, { tone: 'blue', filled: true, alpha: 0.15 }),
		c1: circle(210, 225, 30, { tone: 'blue', filled: true, alpha: 0.2 }),
		edge: circle(210, 225, 110, { tone: 'muted', dashed: true }),
		nuc: counter(210, 225, { r: 10, tone: 'error', text: '+' }),
		atomL: text(210, 370, 'atom, $1.0 \\times 10^{-10}$ m across', { size: 15 }),
		g1: text(590, 100, '$\\Delta x = 1.0 \\times 10^{-10}$ m', { size: 17 }),
		g2: text(590, 140, '$m = 9.11 \\times 10^{-31}$ kg', { size: 17 })
	};
	if (revealed) {
		e.w1 = text(
			590,
			205,
			'$\\Delta p \\ge \\tfrac{h}{4\\pi\\Delta x} = 5.3 \\times 10^{-25}$ kg·m/s',
			{
				size: 16
			}
		);
		e.w2 = text(590, 255, '$\\Delta v = \\tfrac{\\Delta p}{m} \\ge 5.8 \\times 10^5$ m/s', {
			size: 16
		});
		e.w3 = text(590, 305, 'about 580 km/s', { size: 19, tone: 'result' });
	} else e.w1 = text(590, 205, '$\\Delta v$ = ?', { size: 20, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: {
			dx: '$1.0 \\times 10^{-10}$ m',
			dp: revealed ? '$5.3 \\times 10^{-25}$ kg·m/s' : '?',
			prod: '$\\ge 5.3 \\times 10^{-35}$ J s'
		}
	};
}

// ── step 7: your turn ──────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					40,
					365,
					[
						'$\\Delta x = 1.0 \\times 10^{-10}$ m',
						'$m = 9.11 \\times 10^{-31}$ kg',
						'$\\Delta v \\ge \\tfrac{h}{4\\pi m \\Delta x}$',
						'$= \\dfrac{6.63 \\times 10^{-34}}{4\\pi \\times 9.11 \\times 10^{-31} \\times 1.0 \\times 10^{-10}}$',
						'$= 5.8 \\times 10^5$ m/s'
					],
					{ title: 'Worked: an electron in an atom', size: 15, lineH: 44, highlight: 4 }
				),
				turn: panel(
					410,
					40,
					365,
					revealed
						? [
								'$\\Delta x = 1.0 \\times 10^{-3}$ m',
								'$m = 0.16$ kg',
								'$= \\dfrac{6.63 \\times 10^{-34}}{4\\pi \\times 0.16 \\times 1.0 \\times 10^{-3}}$',
								'$= 3.3 \\times 10^{-31}$ m/s',
								'far too small to notice'
							]
						: [
								'$\\Delta x = 1$ mm $= 1.0 \\times 10^{-3}$ m',
								'$m = 0.16$ kg',
								'$\\Delta v \\ge ?$'
							],
					{ title: 'Your turn: a cricket ball', size: 15, lineH: 44, highlight: revealed ? 3 : -1 }
				),
				k1: text(400, 380, '$h = 6.63 \\times 10^{-34}$ J s', { size: 16 })
			}
		},
		metrics: {
			dx: '$1.0 \\times 10^{-3}$ m',
			dp: revealed ? '$5.3 \\times 10^{-32}$ kg·m/s' : '?',
			prod: '$\\ge 5.3 \\times 10^{-35}$ J s'
		}
	};
}

// ── step 8: why atoms have a size ──────────────────────────────────────────
const F: Frame = { x: 80, y: 50, w: 430, h: 340, xmin: 0, xmax: 0.2, ymin: -30, ymax: 30 };
const KE = (r: number) => 0.038194 / (r * r);
const PE = (r: number) => -1.44 / r;

function curve(fn: (r: number) => number, from: number) {
	const pts: number[] = [];
	for (let i = 0; i <= 120; i++) {
		const r = from + ((0.2 - from) * i) / 120;
		pts.push(r, fn(r));
	}
	return pts;
}

function atomSize(): Entities {
	return {
		ax: axes(F, { xstep: 0.05, ystep: 10, xlabel: 'size $r$ (nm)', ylabel: 'energy (eV)' }),
		ke: plot(F, curve(KE, 0.036), { tone: 'blue', width: 2.5 }),
		pe: plot(F, curve(PE, 0.049), { tone: 'accent', width: 2.5 }),
		tot: plot(
			F,
			curve((r) => KE(r) + PE(r), 0.019),
			{ tone: 'result', width: 3 }
		),
		low: point(F, 0.053, -13.57, { tone: 'result', r: 6 }),
		keL: text(250, 150, 'kinetic', { size: 14, anchor: 'start', tone: 'blue' }),
		totL: text(430, 287, 'total', { size: 14, tone: 'result' }),
		peL: text(430, 362, 'potential', { size: 14, tone: 'accent' }),
		r1: text(665, 70, 'squeeze in: $\\Delta p$ up, KE up', { size: 15 }),
		r2: text(665, 100, 'move out: pull weaker', { size: 15 }),
		r3: text(665, 145, 'lowest: 0.053 nm, −13.6 eV', { size: 15, tone: 'result' }),
		r4: text(665, 175, 'same as Bohr’s orbit 1', { size: 15 })
	};
}

// ── step 9: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...arrows(),
		rules: panel(
			400,
			50,
			375,
			[
				'Narrower slit, wider spread',
				'$\\Delta x \\, \\Delta p \\approx h$ (diffraction)',
				'$\\Delta x \\, \\Delta p \\ge \\tfrac{h}{4\\pi}$',
				'$\\Delta v \\ge \\tfrac{h}{4\\pi m \\Delta x}$',
				'It sets the size of atoms'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'uncertainty-principle',
	title: 'The uncertainty principle',
	summary:
		'Narrow a slit to pin down where light goes through, and the beam spreads out wider. Nature will not tell you exactly where something is and exactly how it moves, both at once.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['matter-waves', 'diffraction'],
	metrics: [
		{ key: 'dx', label: 'Position spread' },
		{ key: 'dp', label: 'Momentum spread' },
		{ key: 'prod', label: 'Δx × Δp' }
	],
	goals: [
		{ text: 'See that squeezing a beam through a narrower slit makes it spread more', step: 3 },
		{
			text: 'Show from diffraction that $\\Delta x \\, \\Delta p \\approx h$, and state $\\Delta x \\, \\Delta p \\ge \\tfrac{h}{4\\pi}$',
			step: 4
		},
		{ text: 'Explain why a wave with an exact momentum can’t have an exact position', step: 5 },
		{
			text: 'Use $\\Delta v \\ge \\tfrac{h}{4\\pi m \\Delta x}$ for an electron and for a cricket ball',
			step: 7
		}
	],
	steps: [
		{
			short: 'Narrow the slit',
			chapter: 'problem',
			title: 'Make the slit narrower. What happens to the spot?',
			body: [
				'Shine a red laser through a slit 1 mm wide onto a wall 2 m away. The spot on the wall is small, about 3 mm across.',
				'Now you want to pin down <b>exactly where</b> the light goes through, so you make the slit 50 times narrower, 0.02 mm. <b>What happens to the spot?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Δ (the Greek letter delta) means “spread” or “uncertainty” here: $\\Delta x$ is how wide the range of possible positions is.'
			},
			changes: ['+ laser, slit and wall', '+ the 1 mm spot', '+ the question'],
			metrics: { dx: '1 mm', dp: '?', prod: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Thinner or wider?',
			chapter: 'predict',
			title: 'Narrow the slit 50 times',
			body: ['The slit goes from 1 mm to 0.02 mm. What does the spot on the wall do?'],
			revealBody: [
				'The spot <b>spreads out</b>, to about 13 cm. Light passing through a very narrow gap diffracts: the narrower the gap, the wider it fans out. You pinned down where the light went through, and lost track of which way it is going.'
			],
			changes: [
				'~ slit narrowed to 0.02 mm',
				'~ (after you answer) the light fans out to a wide band'
			],
			metrics: narrowed(false).metrics,
			predict: {
				question: 'With a slit 50 times narrower, the spot…',
				choices: [
					{
						text: 'gets 50 times thinner, like a narrower torch beam',
						hint: 'That is how shadows work for wide gaps. For gaps close to the wavelength of light, waves fan out instead.'
					},
					{
						text: 'stays the same size',
						hint: 'A narrow gap changes the wave as it goes through. Think of water waves passing through a narrow harbour entrance.'
					},
					{ text: 'spreads out much wider', correct: true },
					{
						text: 'disappears: no light gets through',
						hint: 'Less light gets through, but some still does, and it spreads out.'
					}
				]
			},
			scene: narrowed(false).scene,
			live: ({ revealed }) => narrowed(revealed === true)
		},
		{
			short: 'Squeeze and spread',
			chapter: 'explore',
			title: 'Pin down the position, lose the direction',
			body: [
				'Here light passes through slits only a few micrometres wide (1 µm is $10^{-6}$ m). Drag the slider to change the slit width.',
				'The slit pins down where each photon went through: within the slit width, $\\Delta x$. The narrower it is, <b>the wider the light fans out</b>. Halve the slit and the spread angle about doubles.'
			],
			callout: {
				kind: 'concept',
				text: 'The edge of the fan is the first dark band of single-slit diffraction, at $\\sin\\theta = \\tfrac{\\lambda}{a}$, where $a$ is the slit width.'
			},
			changes: [
				'− laser and wall',
				'+ close-up of the slit and its fan of light',
				'+ slider: slit width'
			],
			metrics: squeeze(5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'a', label: 'Slit width (µm)', min: 2, max: 20, value: 5, snaps: [2, 5, 10, 20] }
				]
			},
			scene: squeeze(5).scene,
			live: (v) => squeeze(Number(v.a))
		},
		{
			short: 'Position times momentum',
			chapter: 'derive',
			title: 'Why $\\Delta x \\times \\Delta p$ stays the same',
			body: [
				'The slit width is the spread in position: $\\Delta x = a$. A photon heading for the edge of the fan has a sideways momentum $p\\sin\\theta$, so the spread in sideways momentum is $\\Delta p = p \\sin\\theta$.',
				'Put in $p = \\tfrac{h}{\\lambda}$ (from the photons lesson) and $\\sin\\theta = \\tfrac{\\lambda}{a}$. The $\\lambda$ and the $a$ cancel: <b>$\\Delta x \\, \\Delta p \\approx h$</b>. Squeeze one, and the other grows.'
			],
			callout: {
				kind: 'insight',
				text: 'This is Heisenberg’s <b>uncertainty principle</b>. Measured carefully, as the spread either side of the average, it says $\\Delta x \\, \\Delta p \\ge \\tfrac{h}{4\\pi}$. It holds for electrons and every other particle too, since they all have $\\lambda = h/p$.'
			},
			changes: ['~ fan set to 2 µm and moved left', '+ momentum arrows', '+ working'],
			metrics: { dx: '$a$', dp: '$h/a$', prod: '$h$' },
			scene: { entities: working() }
		},
		{
			short: 'It’s in the wave',
			chapter: 'insight',
			title: 'A wave can’t be in one place with one wavelength',
			body: [
				'Why can’t a better instrument beat this? Because it is part of what a wave is. A wave with <b>one exact wavelength</b>, so one exact momentum $p = h/\\lambda$, repeats for ever: the particle could be anywhere.',
				'To make a wave that is bunched up in one place, you must add many wavelengths together. The more tightly it is bunched, the <b>wider the mix</b> of wavelengths, and so of momenta. Switch between them.'
			],
			callout: {
				kind: 'warn',
				text: 'The uncertainty principle is not about clumsy measuring. An electron does not have an exact position and an exact momentum that we fail to see. Both can’t be sharp at once, because it is a wave.'
			},
			changes: [
				'− fan and working',
				'+ a wave or wave packet',
				'+ graph of the wavelengths in the mix',
				'+ toggle: one wavelength, a narrow mix, a wide mix'
			],
			metrics: packets('one').metrics,
			interact: {
				kind: 'toggle',
				key: 'mix',
				label: 'Wavelengths',
				value: 'one',
				options: [
					{ value: 'one', label: 'one wavelength' },
					{ value: 'narrow', label: 'a narrow mix' },
					{ value: 'wide', label: 'a wide mix' }
				]
			},
			scene: packets('one').scene,
			live: (v) => packets(String(v.mix))
		},
		{
			short: 'An electron in an atom',
			chapter: 'predict',
			title: 'How unsure is the speed of an electron in an atom?',
			body: [
				'An electron is trapped inside an atom, so its position is known to about the atom’s width, $1.0 \\times 10^{-10}$ m. How uncertain must its speed be?'
			],
			revealBody: [
				'$\\Delta p \\ge \\tfrac{h}{4\\pi \\Delta x} = 5.3 \\times 10^{-25}$ kg·m/s. Divide by the tiny mass: <b>$\\Delta v \\ge 5.8 \\times 10^5$ m/s</b>, about 580 km/s.',
				'An electron squeezed into an atom can’t sit still. It must be moving, in some direction, at hundreds of kilometres each second.'
			],
			changes: [
				'− wave and graph',
				'+ atom with its electron cloud',
				'~ (after you answer) the working'
			],
			metrics: atom(false).metrics,
			predict: {
				question: 'The electron’s speed is uncertain by at least…',
				choices: [
					{
						text: 'nothing: a good enough instrument measures it exactly',
						hint: 'No instrument can beat $\\Delta x\\,\\Delta p \\ge h/4\\pi$. It is a property of the electron’s wave, not of the instrument.'
					},
					{
						text: 'about 1 m/s, a walking pace',
						hint: 'Work it out: $\\Delta p = h/(4\\pi\\Delta x)$ is about $5 \\times 10^{-25}$ kg·m/s, and the electron’s mass is only $9.11 \\times 10^{-31}$ kg.'
					},
					{ text: 'hundreds of kilometres each second', correct: true },
					{
						text: 'more than the speed of light',
						hint: 'It comes out at about 580 km/s, fast but only about 0.2% of the speed of light.'
					}
				]
			},
			scene: atom(false).scene,
			live: ({ revealed }) => atom(revealed === true)
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The uncertainty of a cricket ball',
			body: [
				'On the left is the working for the electron. A cricket ball, 0.16 kg, is tracked by the umpire’s cameras to within 1 mm. Follow the same steps: at least how uncertain is its speed? Give your answer in units of $10^{-31}$ m/s.'
			],
			revealBody: [
				'$\\Delta v \\ge \\tfrac{6.63 \\times 10^{-34}}{4\\pi \\times 0.16 \\times 1.0 \\times 10^{-3}} = 3.3 \\times 10^{-31}$ m/s.',
				'That is far too small for anything to notice. For everyday objects the uncertainty principle never shows; for electrons, it rules everything.'
			],
			callout: {
				kind: 'tip',
				text: 'Write $\\Delta x\\,\\Delta p \\ge \\tfrac{h}{4\\pi}$ as $\\Delta v \\ge \\tfrac{h}{4\\pi m\\,\\Delta x}$, using $p = mv$. A big mass makes $\\Delta v$ tiny.'
			},
			changes: [
				'− atom',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The ball’s speed is uncertain by at least … × 10⁻³¹ m/s.',
				answer: 3.3,
				tolerance: 0.1,
				hints: [
					{
						values: [41, 41.4],
						text: 'You left out the $4\\pi$. Divide by $4\\pi \\approx 12.6$ as well.'
					},
					{
						values: [0.0033],
						text: 'Change 1 mm to metres: $1.0 \\times 10^{-3}$ m, not 1 m.'
					},
					{
						values: [0.53, 0.528],
						text: 'That is $\\Delta p$. Divide by the mass, 0.16 kg, to get $\\Delta v$.'
					}
				],
				otherHint:
					'Work out $4\\pi \\times 0.16 \\times 1.0 \\times 10^{-3}$ first, then divide $6.63 \\times 10^{-34}$ by it.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Why atoms have a size',
			chapter: 'insight',
			title: 'Squeeze an electron and it fights back',
			body: [
				'Why doesn’t the electron fall into the nucleus? Squeeze it into a smaller space $r$ and its momentum spread grows, roughly $\\Delta p \\approx \\tfrac{h}{2\\pi r}$, so its <b>kinetic energy rises</b>, as $\\tfrac{1}{r^2}$. The electric potential energy falls as $-\\tfrac{1}{r}$.',
				'Close in, the kinetic energy wins; far out, the pull does. The total is lowest at <b>0.053 nm, with −13.6 eV</b>: exactly the size and energy of Bohr’s smallest orbit.'
			],
			callout: {
				kind: 'insight',
				text: 'The uncertainty principle is why matter is mostly empty space, yet solid: atoms can’t be squeezed much smaller without a big cost in energy.'
			},
			changes: ['− panels', '+ graph of energy against size', '+ the lowest point'],
			metrics: {
				dx: '$5.3 \\times 10^{-11}$ m',
				dp: '$2.0 \\times 10^{-24}$ kg·m/s',
				prod: '$\\approx h/2\\pi$'
			},
			scene: { entities: atomSize() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A narrower slit pins down position, and makes the beam <b>spread more</b>.</li><li>From diffraction: $\\Delta x \\, \\Delta p \\approx h$. Carefully: <b>$\\Delta x \\, \\Delta p \\ge \\tfrac{h}{4\\pi}$</b>.</li><li>It is part of being a wave: an exact wavelength means a wave everywhere; a bunched-up wave needs a mix of wavelengths.</li><li>In speeds: $\\Delta v \\ge \\tfrac{h}{4\\pi m \\Delta x}$: huge for electrons, tiny for cricket balls.</li><li>Squeezing an electron raises its energy, which is why atoms have a size.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if an electron has no exact position, what does tell us where it is? Meet the wavefunction, a wave of probability.'
			},
			changes: ['− graph', '+ the slit and its fan', '+ rules'],
			metrics: { dx: '$\\Delta x$', dp: '$\\Delta p$', prod: '$\\ge h/4\\pi$' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A proton ($m = 1.67 \\times 10^{-27}$ kg) is pinned down to $\\Delta x = 1.0 \\times 10^{-10}$ m. Smallest uncertainty in its speed, to 3 significant figures? ($h/4\\pi = 5.28 \\times 10^{-35}$ J s)',
			answer: 316,
			tolerance: 2,
			unit: 'm/s',
			explain:
				'$\\Delta v \\ge \\frac{h}{4\\pi m \\Delta x} = \\frac{5.28 \\times 10^{-35}}{1.67 \\times 10^{-27} \\times 1.0 \\times 10^{-10}} = 316$ m/s.'
		},
		{
			kind: 'choice',
			question: 'A wave with one exact wavelength…',
			choices: [
				{ text: 'is bunched up at one point' },
				{ text: 'stretches on forever, so its position is completely unknown', correct: true },
				{ text: 'has an exact position and no momentum' },
				{ text: 'cannot exist for electrons' }
			],
			explain:
				'To bunch a wave up into one place you need a mix of wavelengths, so a sharp position means a spread of momentum.'
		},
		{
			kind: 'choice',
			question: 'Why do we never notice the uncertainty principle for a cricket ball?',
			choices: [
				{ text: 'It does not apply to big things' },
				{ text: 'Its mass is so large that the speed uncertainty is tiny', correct: true },
				{ text: 'Cricket balls have no wavelength' },
				{ text: 'We measure cricket balls too slowly' }
			],
			explain:
				'$\\Delta v \\ge h/(4\\pi m \\Delta x)$: a large mass makes $\\Delta v$ far too small to notice.'
		}
	]
};

export default lesson;
