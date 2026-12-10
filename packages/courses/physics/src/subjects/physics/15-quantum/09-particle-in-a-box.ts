import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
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
 * Storyboard: curriculum/15-quantum/09-particle-in-a-box.md
 * No physics kit: the box (infinite square well) is two `rect` walls and a
 * floor `segment`; ψ is a `plot` on a frame spanning the inside of the box
 * (0 to 1 across, −1.2 to 1.2 up), |ψ|² a `polygon` in the same frame units;
 * the energy ladder is `axes` with level `segment`s. Stable ids: wL, wR,
 * floor, psi, sq, ax, lv1–lv5, ll1–ll5.
 *
 * h = 6.63 × 10⁻³⁴ J s, mₑ = 9.11 × 10⁻³¹ kg, 1 eV = 1.60 × 10⁻¹⁹ J,
 * c = 3.00 × 10⁸ m/s. E₁ (1.0 nm) = 6.03 × 10⁻²⁰ J = 0.377 eV; Eₙ = 0.377 n²/L².
 * Level 2 → 1: ΔE = 3E₁; 1.0 nm → 1.13 eV, 1099 nm; 0.7 nm → 2.31 eV, 539 nm.
 */

type Entities = Record<string, Entity>;

const E1 = 0.37696; // eV, electron in a 1.0 nm box
const HC = 1243.1; // eV nm, with h = 6.63e-34, c = 3.00e8, e = 1.60e-19
const energy = (n: number, L = 1) => (E1 * n * n) / (L * L);
const ev = (x: number) => (x >= 1 ? `${x.toFixed(2)} eV` : `${x.toFixed(3)} eV`);

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

// ── the box ─────────────────────────────────────────────────────────────────
interface BoxAt {
	x0: number; // inner left
	x1: number; // inner right
	top: number;
	bottom: number;
	wall: number;
}

function box(b: BoxAt, suffix = ''): Entities {
	return {
		[`wL${suffix}`]: rect(b.x0 - b.wall, b.top, b.wall, b.bottom - b.top, {
			tone: 'muted',
			fill: 0.7
		}),
		[`wR${suffix}`]: rect(b.x1, b.top, b.wall, b.bottom - b.top, { tone: 'muted', fill: 0.7 }),
		[`floor${suffix}`]: segment(b.x0, b.bottom, b.x1, b.bottom, { width: 3, tone: 'muted' })
	};
}

/** Frame for the wave inside a box, leaving a margin top and bottom. */
const waveFrame = (b: BoxAt): Frame => {
	const pad = (b.bottom - b.top) * 0.12;
	return {
		x: b.x0,
		y: b.top + pad,
		w: b.x1 - b.x0,
		h: b.bottom - b.top - 2 * pad,
		xmin: 0,
		xmax: 1,
		ymin: -1.2,
		ymax: 1.2
	};
};

/** ψ = sin(πkx) across the box, x from 0 to 1. */
function wavePts(k: number, n = 160): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const x = i / n;
		pts.push(x, Math.sin(Math.PI * k * x));
	}
	return pts;
}

/** |ψ|² shaded above the centre line. */
function sqPts(k: number, n = 160): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const x = i / n;
		pts.push(x, Math.sin(Math.PI * k * x) ** 2);
	}
	return pts;
}

function wave(b: BoxAt, k: number, suffix = ''): Entities {
	return { [`psi${suffix}`]: plot(waveFrame(b), wavePts(k), { tone: 'accent', width: 3 }) };
}

// ── the energy ladder ───────────────────────────────────────────────────────
const FL: Frame = { x: 70, y: 60, w: 140, h: 320, xmin: 0, xmax: 1, ymin: 0, ymax: 10 };
const lvY = (F: Frame, E: number) => F.y + F.h - ((E - F.ymin) / (F.ymax - F.ymin)) * F.h;

function ladder(
	F: Frame,
	levels: number[],
	o: { chosen?: number; labels?: Record<number, string>; ystep?: number } = {}
): Entities {
	const out: Entities = {
		ax: axes(F, { xstep: 5, ystep: o.ystep ?? 2, ylabel: 'energy (eV)' })
	};
	for (const n of levels) {
		const y = lvY(F, energy(n));
		const on = o.chosen === n;
		out[`lv${n}`] = segment(F.x + 12, y, F.x + F.w - 12, y, {
			width: on ? 5 : 2.5,
			tone: on ? 'accent' : 'ink'
		});
		out[`ll${n}`] = text(F.x + F.w - 2, y, o.labels?.[n] ?? `$n = ${n}$`, {
			size: 15,
			anchor: 'start',
			tone: on ? 'accent' : 'ink'
		});
	}
	return out;
}

// ── step 1: the puzzle ──────────────────────────────────────────────────────
const B1: BoxAt = { x0: 165, x1: 470, top: 110, bottom: 330, wall: 15 };

function puzzle(): Entities {
	return {
		...box(B1),
		el: counter(317, 300, { r: 10, tone: 'blue' }),
		len: segment(165, 360, 470, 360, { arrow: 'both', width: 2 }),
		lenL: text(317, 388, '1.0 nm', { size: 16 }),
		q: text(317, 80, 'E = ?', { size: 20, tone: 'unknown' }),
		dot1: counter(580, 120, { r: 12, tone: 'blue' }),
		dot2: counter(580, 195, { r: 18, tone: 'result' }),
		dot3: counter(580, 285, { r: 24, tone: 'error' }),
		dl1: text(620, 120, 'small: blue', { size: 16, anchor: 'start', tone: 'blue' }),
		dl2: text(620, 195, 'medium: green', { size: 16, anchor: 'start', tone: 'result' }),
		dl3: text(620, 285, 'large: red', { size: 16, anchor: 'start', tone: 'error' }),
		same: text(640, 360, 'same material', { size: 16 })
	};
}

// ── step 2: which waves fit ─────────────────────────────────────────────────
const B2: BoxAt = { x0: 150, x1: 650, top: 80, bottom: 340, wall: 15 };

function fits(k: number) {
	const whole = Math.abs(k - Math.round(k)) < 1e-9;
	const end = Math.sin(Math.PI * k);
	const F = waveFrame(B2);
	const yEnd = F.y + F.h - ((end - F.ymin) / (F.ymax - F.ymin)) * F.h;
	const lam = 2 / k;
	return {
		scene: {
			entities: {
				...box(B2),
				...wave(B2, k),
				z0: text(142, 362, '0', { size: 15 }),
				z1: text(657, 362, '1.0 nm', { size: 15 }),
				mark: counter(650, yEnd, { r: 7, tone: whole ? 'result' : 'error' }),
				markL: text(650, 58, whole ? 'fits' : '$\\psi \\ne 0$ at the wall', {
					size: 16,
					anchor: 'end',
					tone: whole ? 'result' : 'error'
				}),
				lamL: text(400, 400, `$\\lambda$ = ${lam.toFixed(2)} nm`, { size: 18 })
			}
		},
		metrics: {
			n: whole ? String(Math.round(k)) : 'doesn’t fit',
			L: '1.0 nm',
			lam: `${lam.toFixed(2)} nm`,
			E: '?'
		}
	};
}

// ── step 3: wavelength to energy ────────────────────────────────────────────
const B3: BoxAt = { x0: 50, x1: 290, top: 150, bottom: 330, wall: 10 };

function derive(): Entities {
	return {
		...box(B3),
		...wave(B3, 2),
		nL: text(170, 125, '$n = 2$', { size: 18, tone: 'accent' }),
		work: panel(
			330,
			60,
			450,
			[
				'$\\lambda_n = \\frac{2L}{n}$',
				'$p = \\frac{h}{\\lambda} = \\frac{nh}{2L}$',
				'$E = \\frac{p^2}{2m} = \\frac{n^2h^2}{8mL^2}$',
				'$E_1 = \\frac{(6.63 \\times 10^{-34})^2}{8 \\times 9.11 \\times 10^{-31} \\times (1.0 \\times 10^{-9})^2}$',
				'$= 6.03 \\times 10^{-20}$ J $= 0.377$ eV'
			],
			{ title: 'From wavelength to energy', size: 17, highlight: 2 }
		)
	};
}

// ── step 4: the lowest level ────────────────────────────────────────────────
const B4: BoxAt = { x0: 345, x1: 735, top: 80, bottom: 340, wall: 15 };

function lowest(revealed: boolean) {
	return {
		scene: {
			entities: {
				...ladder(FL, revealed ? [1, 2, 3, 4, 5] : [2, 3, 4, 5], {
					labels: revealed ? { 1: '$n = 1$: 0.377 eV' } : {},
					chosen: revealed ? 1 : undefined
				}),
				...(revealed
					? {
							...wave(B4, 1),
							zp: text(540, 58, 'zero-point energy', { size: 18, tone: 'result' })
						}
					: {
							low: text(FL.x + FL.w - 2, lvY(FL, energy(1)), 'lowest: ?', {
								size: 15,
								anchor: 'start',
								tone: 'unknown'
							}),
							ball: counter(540, 324, { r: 14, tone: 'muted' }),
							ballL: text(540, 280, 'a ball can rest: E = 0', { size: 16 })
						}),
				...box(B4)
			}
		},
		metrics: revealed
			? { n: '1', L: '1.0 nm', lam: '2.00 nm', E: '0.377 eV' }
			: { n: '?', L: '1.0 nm', lam: '?', E: '?' }
	};
}

// ── step 5: levels and shapes ───────────────────────────────────────────────
function shapes(n: number) {
	const F = waveFrame(B4);
	const nodes: Entities = {};
	for (let k = 1; k < n; k++) {
		const x = F.x + (F.w * k) / n;
		nodes[`nd${k}`] = counter(x, F.y + F.h / 2, { r: 5, tone: 'ink' });
	}
	return {
		scene: {
			entities: {
				...ladder(FL, [1, 2, 3, 4, 5], { chosen: n }),
				...box(B4),
				sq: polygon(sqPts(n), { frame: F, tone: 'result', fill: 0.35, width: 1 }),
				...wave(B4, n),
				...nodes,
				psiL: text(470, 58, '$\\psi$', { size: 18, tone: 'accent' }),
				sqL: text(610, 58, '$|\\psi|^2$ shaded', { size: 18, tone: 'result' }),
				nodeL: text(
					540,
					375,
					`${n} half-wave${n === 1 ? '' : 's'}, ${n - 1} node${n === 2 ? '' : 's'} inside`,
					{
						size: 16
					}
				)
			}
		},
		metrics: {
			n: String(n),
			L: '1.0 nm',
			lam: `${(2 / n).toFixed(2)} nm`,
			E: ev(energy(n))
		}
	};
}

// ── step 6: halve the box ───────────────────────────────────────────────────
const B6a: BoxAt = { x0: 100, x1: 500, top: 70, bottom: 190, wall: 15 };
const B6b: BoxAt = { x0: 100, x1: 300, top: 250, bottom: 370, wall: 15 };

function halve(revealed: boolean) {
	return {
		scene: {
			entities: {
				...box(B6a),
				...wave(B6a, 1),
				...box(B6b, '2'),
				...wave(B6b, 1, '2'),
				t1: text(560, 110, '1.0 nm', { size: 17, anchor: 'start' }),
				t2: text(560, 145, '$E_1$ = 0.377 eV', { size: 17, anchor: 'start' }),
				b1: text(560, 290, '0.5 nm', { size: 17, anchor: 'start' }),
				b2: text(560, 325, revealed ? '$E_1$ = 1.51 eV' : '$E_1$ = ?', {
					size: 17,
					anchor: 'start',
					tone: revealed ? 'result' : 'unknown'
				}),
				...(revealed ? { x4: text(600, 220, '× 4', { size: 22, tone: 'result' }) } : {})
			}
		},
		metrics: { n: '1', L: '0.5 nm', lam: '1.00 nm', E: revealed ? '1.51 eV' : '?' }
	};
}

// ── step 7: size sets colour ────────────────────────────────────────────────
function colourOf(nm: number): { name: string; tone: Tone } {
	if (nm > 700) return { name: 'infrared (invisible)', tone: 'muted' };
	if (nm > 620) return { name: 'red light', tone: 'error' };
	if (nm > 590) return { name: 'orange light', tone: 'accent' };
	if (nm > 570) return { name: 'yellow light', tone: 'given' };
	if (nm > 495) return { name: 'green light', tone: 'result' };
	if (nm >= 450) return { name: 'blue light', tone: 'blue' };
	if (nm >= 400) return { name: 'violet light', tone: 'unknown' };
	return { name: 'ultraviolet (invisible)', tone: 'unknown' };
}

/** A photon: a wiggle that swells and fades, from x0 to x1 at height y. */
function photonPts(x0: number, x1: number, y: number, wl: number, amp: number): number[] {
	const pts: number[] = [];
	const n = 80;
	for (let i = 0; i <= n; i++) {
		const x = x0 + ((x1 - x0) * i) / n;
		const env = Math.sin((Math.PI * i) / n);
		pts.push(x, y + amp * env * Math.sin((2 * Math.PI * (x - x0)) / wl));
	}
	return pts;
}

const F7: Frame = { x: 610, y: 60, w: 110, h: 320, xmin: 0, xmax: 1, ymin: 0, ymax: 7 };

function colour(L: number) {
	const b: BoxAt = { x0: 60, x1: 60 + 300 * L, top: 120, bottom: 320, wall: 15 };
	const e1 = energy(1, L);
	const e2 = energy(2, L);
	const dE = e2 - e1;
	const nm = HC / dE;
	const { name, tone } = colourOf(nm);
	const y1 = lvY(F7, e1);
	const y2 = lvY(F7, e2);
	const mid = (y1 + y2) / 2;
	return {
		scene: {
			entities: {
				...box(b),
				...wave(b, 2),
				lenL: text(60 + 150 * L, 350, `$L$ = ${L.toFixed(2)} nm`, { size: 17 }),
				dE: text(290, 45, `$\\Delta E$ = ${dE.toFixed(2)} eV,  ${Math.round(nm)} nm`, {
					size: 18
				}),
				cName: text(290, 82, name, { size: 18, tone }),
				ax: axes(F7, { xstep: 5, ystep: 1, ylabel: 'energy (eV)' }),
				lv1: segment(F7.x + 10, y1, F7.x + F7.w - 10, y1, { width: 3 }),
				lv2: segment(F7.x + 10, y2, F7.x + F7.w - 10, y2, { width: 3 }),
				ll1: text(F7.x + F7.w + 4, y1 + 4, '$n = 1$', { size: 15, anchor: 'start' }),
				ll2: text(F7.x + F7.w + 4, y2 - 4, '$n = 2$', { size: 15, anchor: 'start' }),
				drop: segment(F7.x + 70, y2 + 3, F7.x + 70, y1 - 3, {
					arrow: 'end',
					width: 2.5,
					tone
				}),
				photon: plot(S, photonPts(530, 585, mid, Math.max(8, nm / 40), 8), {
					tone,
					width: 2.5
				})
			}
		},
		metrics: { n: '2 → 1', L: `${L.toFixed(2)} nm`, lam: '—', E: `${dE.toFixed(2)} eV` }
	};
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
						'Half of 1.0 nm: energies × $2^2 = 4$',
						'$E_1 = 4 \\times 0.377 = 1.51$ eV',
						'$E_2 = 2^2 \\times 4 \\times 0.377 = 6.03$ eV'
					],
					{ title: 'Worked: 0.5 nm box, $n = 2$', size: 17, highlight: 2 }
				),
				turn: panel(
					410,
					60,
					365,
					revealed
						? [
								'Twice 1.0 nm: energies ÷ 4',
								'$E_1 = 0.377 \\div 4 = 0.094$ eV',
								'$E_3 = 3^2 \\times 0.377 \\div 4 = 0.848$ eV'
							]
						: ['$E_1 = ?$', '$E_3 = ?$'],
					{ title: 'Your turn: 2.0 nm box, $n = 3$', size: 17, highlight: revealed ? 2 : undefined }
				),
				f1: text(220, 330, '$E_n = \\frac{n^2h^2}{8mL^2}$', { size: 24, tone: 'accent' }),
				f2: text(580, 330, '1.0 nm box: $E_1 = 0.377$ eV', { size: 18 })
			}
		},
		metrics: { n: '3', L: '2.0 nm', lam: '1.33 nm', E: revealed ? '0.848 eV' : '?' }
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
const F9: Frame = { x: 50, y: 60, w: 110, h: 320, xmin: 0, xmax: 1, ymin: 0, ymax: 10 };
const B9: BoxAt = { x0: 240, x1: 465, top: 80, bottom: 340, wall: 12 };

function recapScene(): Entities {
	return {
		...ladder(F9, [1, 2, 3, 4, 5], { chosen: 2 }),
		...box(B9),
		sq: polygon(sqPts(2), { frame: waveFrame(B9), tone: 'result', fill: 0.35, width: 1 }),
		...wave(B9, 2),
		rules: panel(
			500,
			60,
			280,
			[
				'$\\psi = 0$ at the walls',
				'$\\lambda = 2L/n$',
				'$E_n = \\frac{n^2h^2}{8mL^2}$',
				'Lowest: $E_1$, not zero',
				'$n - 1$ nodes inside',
				'Smaller box: bigger steps'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'particle-in-a-box',
	title: 'A particle in a box: why energy is quantised',
	summary:
		'Tiny quantum dots glow blue and bigger ones glow red, though they are made of the same stuff. Trap an electron in a box and only a few waves fit, so only a few energies are allowed.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['wavefunction'],
	metrics: [
		{ key: 'n', label: 'Level' },
		{ key: 'L', label: 'Box length' },
		{ key: 'lam', label: 'Wavelength' },
		{ key: 'E', label: 'Energy' }
	],
	goals: [
		{
			text: 'Explain why the wavefunction must be zero at the walls, so only $\\lambda = 2L/n$ fits',
			step: 2
		},
		{
			text: 'Derive the allowed energies $E_n = \\frac{n^2h^2}{8mL^2}$ and calculate $E_1$ for an electron in a 1.0 nm box',
			step: 3
		},
		{ text: 'Explain the zero-point energy and read $|\\psi|^2$ for each level', step: 5 },
		{
			text: 'Predict how the energies and the light given out change with the size of the box',
			step: 7
		}
	],
	steps: [
		{
			short: 'An electron trapped',
			chapter: 'problem',
			title: 'Why do small dots glow blue?',
			body: [
				'The colours in a QLED TV come from <b>quantum dots</b>: crystals only a few nanometres across. Tiny dots glow blue, bigger ones green, the biggest red. Same material, different size. <b>Why should size set the colour?</b>',
				'Start simpler: one electron trapped in a box 1.0 nm long that it can never leave. What energies can it have?'
			],
			callout: {
				kind: 'concept',
				text: '1 nm (one nanometre) is $10^{-9}$ m, about ten hydrogen atoms side by side.'
			},
			changes: ['+ box with an electron', '+ three quantum dots', '+ the question'],
			metrics: { n: '?', L: '1.0 nm', lam: '?', E: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Waves that fit',
			chapter: 'explore',
			title: 'Which waves fit in the box?',
			body: [
				'The electron is a wave, its wavefunction $\\psi$. It can’t be outside the box, so $\\psi = 0$ outside. A wave can’t jump from one value to another, so <b>$\\psi$ must be zero at both walls</b>, like a guitar string tied at both ends.',
				'Drag the slider to change the wavelength. Only waves with a <b>whole number of half-waves</b> fit: $L = n\\frac{\\lambda}{2}$, so $\\lambda = \\frac{2L}{n}$, with $n = 1, 2, 3, \\dots$'
			],
			callout: {
				kind: 'concept',
				text: 'We take the walls as perfectly hard: the electron can never be found in them. This model is called a particle in a box, or an infinite square well.'
			},
			changes: [
				'− quantum dots',
				'~ box widens',
				'+ the electron’s wave',
				'+ slider: half-waves in the box'
			],
			metrics: fits(1.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'k', label: 'Half-waves in the box', min: 0.5, max: 5, step: 0.25, value: 1.5 }
				]
			},
			scene: fits(1.5).scene,
			live: (v) => fits(Number(v.k))
		},
		{
			short: 'Wavelength to energy',
			chapter: 'derive',
			title: 'Each wave has its own energy',
			body: [
				'Use de Broglie’s rule from matter waves: momentum $p = h/\\lambda$. A shorter wave means more momentum. Inside the box nothing pushes the electron, so all its energy is kinetic: $E = \\frac{p^2}{2m}$.',
				'Put in $\\lambda = 2L/n$ to get <b>$E_n = \\frac{n^2h^2}{8mL^2}$</b>. Units: J² s² ÷ (kg × m²) = J. For an electron ($m = 9.11 \\times 10^{-31}$ kg) in a 1.0 nm box, $E_1 = 0.377$ eV.',
				'Only these energies are allowed. The energy is <b>quantised</b>: it comes in steps.'
			],
			callout: {
				kind: 'insight',
				text: '$E_n$ grows as $n^2$: 0.377, 1.51, 3.39, 6.03 eV… The steps get wider as you go up.'
			},
			changes: ['~ box shrinks to the left', '− slider', '+ the working'],
			metrics: { n: '2', L: '1.0 nm', lam: '1.00 nm', E: '1.51 eV' },
			scene: { entities: derive() }
		},
		{
			short: 'The lowest level',
			chapter: 'predict',
			title: 'Can the electron sit still?',
			body: [
				'A ball in a box can come to rest on the floor, with zero kinetic energy. What is the lowest energy the trapped electron can have?'
			],
			revealBody: [
				'<b>0.377 eV, never zero.</b> Zero energy would need $n = 0$, and then $\\psi = \\sin 0 = 0$ everywhere: no wave, so no electron.',
				'This leftover <b>zero-point energy</b> fits the uncertainty principle. The electron is pinned inside 1 nm, so its momentum can’t be exactly zero.'
			],
			changes: [
				'− the working',
				'+ energy ladder',
				'+ a resting ball for comparison',
				'~ (after you answer) + level 1 and its wave'
			],
			metrics: lowest(false).metrics,
			predict: {
				question: 'The lowest energy of the trapped electron is…',
				choices: [
					{
						text: '0 eV: it can come to rest',
						hint: 'With $n = 0$ there would be no wave at all, and so no electron. The smallest allowed $n$ is 1.'
					},
					{ text: '0.377 eV: the $n = 1$ level', correct: true },
					{
						text: 'any energy, as small as you like',
						hint: 'Only whole numbers of half-waves fit, so only the energies $E_n$ are allowed.'
					},
					{
						text: '0.094 eV, with half of a half-wave in the box',
						hint: 'Half of a half-wave is zero at one wall but not at the other. Try it on the slider in step 2.'
					}
				]
			},
			scene: lowest(false).scene,
			live: ({ revealed }) => lowest(revealed === true)
		},
		{
			short: 'Levels and shapes',
			chapter: 'explore',
			title: 'Each level has its own wave',
			body: [
				'Drag $n$. Level $n$ has $n$ half-waves and $n - 1$ <b>nodes</b> inside: places where $\\psi = 0$. The shaded humps are $|\\psi|^2$: where you are likely to find the electron if you look.',
				'In level 1 the electron is most likely near the middle. In level 2 it is <b>never found at the middle</b>, yet it is found on both sides.'
			],
			callout: {
				kind: 'warn',
				text: 'The electron is not a tiny ball bouncing between the walls. A ball would be equally likely anywhere. In level 1 the electron is rarely found near a wall, and never at one.'
			},
			changes: [
				'− the ball',
				'+ all five levels',
				'+ |ψ|² shading and node dots',
				'+ slider: level n'
			],
			metrics: shapes(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Level n', min: 1, max: 5, step: 1, value: 1 }]
			},
			scene: shapes(1).scene,
			live: (v) => shapes(Number(v.n))
		},
		{
			short: 'Shrink the box',
			chapter: 'predict',
			title: 'Halve the box',
			body: ['Squeeze the box from 1.0 nm to 0.5 nm. What happens to the lowest energy, $E_1$?'],
			revealBody: [
				'<b>It goes up four times, to 1.51 eV.</b> $E_n = \\frac{n^2h^2}{8mL^2}$ has $L^2$ on the bottom. Half the length gives $\\frac{1}{4}$ of $L^2$, so four times the energy.',
				'Every level rises four times, so the gaps between them grow four times too. A smaller box means <b>bigger steps</b>.'
			],
			changes: [
				'− ladder',
				'+ a 1.0 nm box and a 0.5 nm box',
				'~ (after you answer) the small box’s energy'
			],
			metrics: halve(false).metrics,
			predict: {
				question: 'In the 0.5 nm box, $E_1$ is…',
				choices: [
					{
						text: 'halved, 0.19 eV: less room, less energy',
						hint: 'A smaller box forces a shorter wave, and a shorter wave means more momentum.'
					},
					{
						text: 'doubled, 0.75 eV',
						hint: '$L$ is squared in $E_n = \\frac{n^2h^2}{8mL^2}$. Halving $L$ divides $L^2$ by 4.'
					},
					{ text: 'four times bigger, 1.51 eV', correct: true },
					{
						text: 'the same, 0.377 eV: it is the same electron',
						hint: 'The electron is the same, but the waves that fit are not: each is half as long.'
					}
				]
			},
			scene: halve(false).scene,
			live: ({ revealed }) => halve(revealed === true)
		},
		{
			short: 'Size sets colour',
			chapter: 'explore',
			title: 'Box size and the colour of light',
			body: [
				'When the electron drops from level 2 to level 1, it gives out a photon carrying the difference: $hf = E_2 - E_1 = 3E_1$. Drag the box size and watch the colour.',
				'For 1.0 nm the photon is 1.13 eV, about 1100 nm: infrared, invisible. Shrink the box to 0.7 nm and it is 2.31 eV, 539 nm: green. <b>Smaller box, bigger gap, bluer light.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'Real quantum dots are a few nm across, not 0.7 nm: inside a crystal the electron acts as if it were lighter, and the walls are not perfectly hard. The rule is the same: smaller dots glow bluer.'
			},
			changes: ['− the two boxes', '+ box with a size slider', '+ levels 1 and 2 with the photon'],
			metrics: colour(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'L', label: 'Box length L (nm)', min: 0.5, max: 1.5, step: 0.05, value: 1 }
				]
			},
			scene: colour(1).scene,
			live: (v) => colour(Number(v.L))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'A bigger box',
			body: [
				'An electron is trapped in a box 2.0 nm long. Using $E_1 = 0.377$ eV for a 1.0 nm box, find the energy of its $n = 3$ level, in eV.'
			],
			revealBody: [
				'Doubling $L$ divides every energy by $2^2 = 4$: $E_1 = 0.377 \\div 4 = 0.094$ eV.',
				'Level 3 is $3^2 = 9$ times that: $E_3 = 9 \\times 0.377 \\div 4 = 0.848$ eV.'
			],
			changes: [
				'− box and ladder',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The $n = 3$ level has … eV.',
				answer: 0.848,
				tolerance: 0.01,
				hints: [
					{
						values: [3.39],
						text: 'That is $E_3$ for the 1.0 nm box. This box is twice as long.'
					},
					{
						values: [0.28, 0.283],
						text: 'Energy grows as $n^2$, not $n$: multiply by 9, not 3.'
					},
					{
						values: [1.7],
						text: '$L$ is squared: doubling the box divides the energy by 4, not 2.'
					}
				],
				otherHint: 'Find $E_1$ for 2.0 nm (divide 0.377 eV by $2^2$), then multiply by $3^2$.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A trapped particle’s wavefunction must be <b>zero at the walls</b>, so only standing waves fit: $\\lambda = 2L/n$.</li><li>The allowed energies are <b>$E_n = \\frac{n^2h^2}{8mL^2}$</b>, with $n = 1, 2, 3, \\dots$: the energy is quantised.</li><li>The lowest energy is not zero: the <b>zero-point energy</b>.</li><li>Level $n$ has $n - 1$ nodes; $|\\psi|^2$ shows where the particle is likely to be found.</li><li>A smaller box means bigger steps, which is why small quantum dots glow blue.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: make the walls less than perfectly hard. The wavefunction leaks into them, and even through them: tunnelling.'
			},
			changes: ['− panels', '+ ladder and box', '+ recap card'],
			metrics: { n: '2', L: '1.0 nm', lam: '1.00 nm', E: '1.51 eV' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'An electron in a box has lowest energy $E_1 = 0.20$ eV. What is the energy of its $n = 3$ level?',
			answer: 1.8,
			tolerance: 0.01,
			unit: 'eV',
			explain: '$E_n = n^2 E_1$, so $E_3 = 9 \\times 0.20 = 1.8$ eV.'
		},
		{
			kind: 'choice',
			question:
				'How many nodes does the $n = 3$ wavefunction have inside the box (not counting the walls)?',
			choices: [{ text: '1' }, { text: '2', correct: true }, { text: '3' }, { text: '0' }],
			explain: 'Level $n$ has $n - 1$ nodes, so $n = 3$ has 2.'
		}
	]
};

export default lesson;
