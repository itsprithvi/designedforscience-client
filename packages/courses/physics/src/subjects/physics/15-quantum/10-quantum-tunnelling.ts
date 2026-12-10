import type { Entity } from '@dfs/engine';
import {
	axes,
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
 * Storyboard: curriculum/15-quantum/10-quantum-tunnelling.md
 * No physics kit yet: the energy diagram is `axes` (position nm, energy eV),
 * the wall a `rect`, the electron's energy a dashed `segment`; the
 * wavefunction ψ is one `plot` drawn around the energy line in three pieces
 * (wave, exponential fade, smaller wave) matched in value and slope at both
 * faces of the wall. Stable ids: ax, wall, wallL, eLine, psi, el/elA, el2/el2A.
 *
 * ħ = 1.055 × 10⁻³⁴ J s, mₑ = 9.11 × 10⁻³¹ kg, 1 eV = 1.60 × 10⁻¹⁹ J.
 * U − E = 1 eV: κ = 5.12 per nm; T ≈ e^(−2κL): 0.5 nm → 0.60 %, 1.0 nm → 0.0036 %, 0.3 nm → 4.6 %.
 */

type Entities = Record<string, Entity>;

const E = 1; // electron energy, eV
const KAPPA1 = 5.117; // per nm, for U − E = 1 eV (electron)
const K_WAVE = 5.117; // wavenumber per nm of a 1 eV electron (λ = 1.23 nm)
const X0 = 2; // wall's left face, nm
const AMP = 0.8; // ψ's drawn size, eV

const kappa = (dU: number) => KAPPA1 * Math.sqrt(dU);
const chance = (dU: number, L: number) => Math.exp(-2 * kappa(dU) * L);

/** Chance as a percentage string (KaTeX power of ten when tiny). */
function pct(T: number): string {
	const p = T * 100;
	if (p >= 10) return `${p.toFixed(0)}%`;
	if (p >= 1) return `${p.toFixed(1)}%`;
	if (p >= 0.001) return `${Number(p.toPrecision(2))}%`;
	const ex = Math.floor(Math.log10(p));
	return `$${(p / 10 ** ex).toFixed(1)} \\times 10^{${ex}}$ %`;
}

/** "about 1 in N" for a chance T. */
function oneIn(T: number): string {
	const n = 1 / T;
	const two = (v: number) => Number(v.toPrecision(2));
	if (n < 20) return `about 1 in ${Math.round(n)}`;
	if (n < 1e3) return `about 1 in ${two(n)}`;
	if (n < 1e6) return `about 1 in ${two(n).toLocaleString('en-US')}`;
	if (n < 1e9) return `about 1 in ${two(n / 1e6)} million`;
	return `about 1 in ${two(n / 1e9)} billion`;
}

const ev = (x: number) => `${x.toFixed(1)} eV`;
const nmS = (x: number) => `${x.toFixed(1)} nm`;

// ── the energy picture ──────────────────────────────────────────────────────
const W: Frame = { x: 80, y: 80, w: 480, h: 300, xmin: 0, xmax: 4.5, ymin: 0, ymax: 4.5 };
const px = (v: number) => W.x + ((v - W.xmin) / (W.xmax - W.xmin)) * W.w;
const py = (v: number) => W.y + W.h - ((v - W.ymin) / (W.ymax - W.ymin)) * W.h;

/** Axes, wall, dashed energy line and legend. */
function picture(U: number, L: number): Entities {
	return {
		ax: axes(W, { xstep: 0.5, ystep: 1, ylabel: 'energy (eV)' }),
		axX: text(W.x + W.w / 2, 420, 'position (nm)', { size: 15 }),
		legend: text(560, 30, 'dashed line: electron energy E = 1.0 eV', {
			size: 15,
			anchor: 'end',
			tone: 'blue'
		}),
		wall: rect(px(X0), py(U), px(X0 + L) - px(X0), py(0) - py(U), { tone: 'muted', fill: 0.35 }),
		wallL: text(px(X0 + L / 2), py(U) - 16, `wall: U = ${U.toFixed(1)} eV`, { size: 15 }),
		eLine: segment(W.x, py(E), W.x + W.w, py(E), { dashed: true, tone: 'blue', width: 2 })
	};
}

/** ψ(x) in eV around the energy line: wave, fade, smaller wave. */
function psiAt(x: number, dU: number, L: number): number {
	const kap = kappa(dU);
	const d = Math.atan(kap / K_WAVE);
	const x1 = X0 + L;
	if (x < X0) return E + AMP * Math.cos(K_WAVE * (x - X0) + d);
	if (x <= x1) return E + AMP * Math.cos(d) * Math.exp(-kap * (x - X0));
	return E + AMP * Math.exp(-kap * L) * Math.cos(K_WAVE * (x - x1) + d);
}

function psiPoints(dU: number, L: number): number[] {
	const pts: number[] = [];
	const add = (a: number, b: number, n: number) => {
		for (let i = 0; i <= n; i++) {
			const x = a + ((b - a) * i) / n;
			pts.push(x, psiAt(x, dU, L));
		}
	};
	add(0, X0, 120);
	add(X0, X0 + L, 60);
	add(X0 + L, 4.5, 120);
	return pts;
}

function psi(U: number, L: number, dots = false): Entities {
	const dU = U - E;
	const out: Entities = {
		psi: plot(W, psiPoints(dU, L), {
			tone: 'blue',
			width: 2.5,
			...(dots
				? {
						dots: [0, 1, 2, 3, 4, 5].flatMap((i) => [X0 + 0.1 * i, psiAt(X0 + 0.1 * i, dU, L)])
					}
				: {})
		}),
		psiL: text(px(0.15), py(E + AMP) - 14, '$\\psi$', { size: 18, tone: 'blue' })
	};
	return out;
}

// ── step 1: the puzzle ──────────────────────────────────────────────────────
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };
const hump = (x: number) => 175 - 60 * (0.5 - 0.5 * Math.cos((2 * Math.PI * (x - 610)) / 160));

function electronIn(): Entities {
	return {
		el: counter(px(0.7), py(E), { r: 8, tone: 'blue' }),
		elA: segment(px(0.7) + 14, py(E), px(1.6), py(E), { arrow: 'end', tone: 'blue', width: 2.5 })
	};
}

function puzzle(): Entities {
	const pts: number[] = [];
	for (let x = 610; x <= 770; x += 4) pts.push(x, hump(x));
	return {
		...picture(2, 0.5),
		...electronIn(),
		hump: plot(S, pts, { tone: 'muted', width: 3 }),
		ball: counter(640, hump(640) - 10, { r: 9, tone: 'accent' }),
		ballA: segment(626, hump(626) - 4, 600, 172, { arrow: 'end', tone: 'accent', width: 2.5 }),
		r1: text(685, 210, 'ball, too slow:', { size: 15, tone: 'accent' }),
		r2: text(685, 233, 'always rolls back', { size: 15 }),
		r3: text(685, 275, 'electron with', { size: 15, tone: 'blue' }),
		r5: text(685, 298, 'too little energy:', { size: 15, tone: 'blue' }),
		r4: text(685, 328, 'through the wall?', { size: 17, tone: 'unknown' })
	};
}

// ── step 2: predict ─────────────────────────────────────────────────────────
function guess(revealed: boolean) {
	return {
		scene: {
			entities: {
				...picture(2, 0.5),
				...(revealed
					? {
							el: counter(px(0.7), py(E), { r: 8, tone: 'blue' }),
							elA: segment(px(1.6), py(E), px(0.7) + 14, py(E), {
								arrow: 'end',
								tone: 'blue',
								width: 2.5
							}),
							elT: text(px(1.0), py(E) - 30, 'usually: bounces back', { size: 15 }),
							el2: counter(px(3.0), py(E), { r: 8, tone: 'blue', opacity: 0.5 }),
							el2A: segment(px(3.0) + 14, py(E), px(3.9), py(E), {
								arrow: 'end',
								tone: 'blue',
								width: 2.5
							}),
							el2T: text(px(3.6), py(E) - 30, 'sometimes: comes through', { size: 15 }),
							r1: text(685, 170, 'same energy,', { size: 17, tone: 'result' }),
							r2: text(685, 195, '1.0 eV', { size: 17, tone: 'result' }),
							r3: text(685, 235, 'nothing used up', { size: 16 })
						}
					: {
							...electronIn(),
							r1: text(685, 195, 'Through the wall?', { size: 18, tone: 'unknown' })
						})
			}
		},
		metrics: { E: ev(1), U: ev(2), L: nmS(0.5), T: revealed ? 'not zero' : '?' }
	};
}

// ── step 3: the wave leaks in ───────────────────────────────────────────────
function leaks(): Entities {
	return {
		...picture(2, 0.5),
		...psi(2, 0.5),
		r1: text(685, 160, '$\\psi$ fades', { size: 17, tone: 'blue' }),
		r2: text(685, 185, 'inside the wall', { size: 17, tone: 'blue' }),
		r3: text(685, 235, 'a small wave', { size: 17 }),
		r4: text(685, 260, 'comes out', { size: 17 })
	};
}

// ── step 4: how fast it fades ───────────────────────────────────────────────
function fades(): Entities {
	return {
		...picture(2, 0.5),
		...psi(2, 0.5, true),
		fadeL: text(px(X0 + 0.25), 200, '× 0.60 each 0.1 nm', { size: 15, tone: 'blue' }),
		work: panel(
			585,
			70,
			195,
			[
				'$\\kappa = \\sqrt{2m(U-E)}\\,/\\,\\hbar$',
				'$= 5.40 \\times 10^{-25} / \\hbar$',
				'$= 5.12$ per nm',
				'Chance $\\propto \\psi^2$:',
				'$T \\approx e^{-2\\kappa L} = e^{-5.12}$',
				'$= 0.0060$, or 0.60%'
			],
			{ title: 'How fast it fades', size: 15, highlight: 4 }
		)
	};
}

// ── step 5: explore ─────────────────────────────────────────────────────────
function explore(L: number, U: number) {
	const T = chance(U - E, L);
	return {
		scene: {
			entities: {
				...picture(U, L),
				...psi(U, L),
				r1: text(685, 150, 'chance through', { size: 17 }),
				r2: text(685, 195, pct(T), { size: 26, tone: 'result' }),
				r3: text(685, 240, oneIn(T), { size: 15 })
			}
		},
		metrics: { E: ev(1), U: ev(U), L: nmS(L), T: pct(T) }
	};
}

// ── step 6: twice as thick ──────────────────────────────────────────────────
function doubled(revealed: boolean) {
	const L = revealed ? 1 : 0.5;
	return {
		scene: {
			entities: {
				...picture(2, L),
				...psi(2, L),
				ghost: rect(px(X0), py(2), px(X0 + 1) - px(X0), py(0) - py(2), {
					tone: 'ink',
					dashed: true,
					fill: 0
				}),
				r1: text(685, 170, '0.5 nm: 0.60%', { size: 17 }),
				r2: text(685, 205, revealed ? '1.0 nm: 0.0036%' : '1.0 nm: ?', {
					size: 17,
					tone: revealed ? 'result' : 'unknown'
				}),
				...(revealed ? { r3: text(685, 245, 'about 170 times less', { size: 16 }) } : {})
			}
		},
		metrics: { E: ev(1), U: ev(2), L: nmS(1), T: revealed ? pct(chance(1, 1)) : '?' }
	};
}

// ── step 7: heavy things ────────────────────────────────────────────────────
function heavy(): Entities {
	return {
		masses: table(
			70,
			60,
			[
				['particle', 'mass', 'chance through'],
				['electron', '$9.11 \\times 10^{-31}$ kg', '0.6%'],
				['proton', '$1.67 \\times 10^{-27}$ kg', '$10^{-95}$'],
				['cricket ball', '0.16 kg', '$10^{-4.7 \\times 10^{32}}$']
			],
			{ colW: [190, 230, 240], rowH: 48, header: true, size: 17 }
		),
		m1: text(400, 290, 'electron and proton: 1 eV short, wall 0.5 nm', { size: 16 }),
		m2: text(400, 318, 'ball: 1 J short, wall 10 cm', { size: 16 }),
		m3: text(400, 375, '$\\kappa \\propto \\sqrt{m}$: heavier fades faster', {
			size: 24,
			tone: 'accent'
		})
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
						'$\\kappa = 5.12$ per nm',
						'$2\\kappa L = 2 \\times 5.12 \\times 0.5 = 5.12$',
						'$T \\approx e^{-5.12} = 0.0060$',
						'$T = 0.60\\%$'
					],
					{ title: 'Worked: wall 0.5 nm', size: 17, highlight: 3 }
				),
				turn: panel(
					410,
					60,
					365,
					revealed
						? [
								'$2\\kappa L = 2 \\times 5.12 \\times 0.3 = 3.07$',
								'$T \\approx e^{-3.07} = 0.046$',
								'$T = 4.6\\%$'
							]
						: ['$2\\kappa L = ?$', '$T \\approx e^{-?}$', '$T = ?\\%$'],
					{ title: 'Your turn: wall 0.3 nm', size: 17, highlight: 2 }
				),
				k1: text(400, 330, 'electron: E = 1.0 eV,  wall: U = 2.0 eV,  so $\\kappa = 5.12$ per nm', {
					size: 16,
					w: 700
				})
			}
		},
		metrics: { E: ev(1), U: ev(2), L: nmS(0.3), T: revealed ? '4.6%' : '?' }
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...picture(2, 0.5),
		...psi(2, 0.5),
		rules: panel(
			590,
			70,
			190,
			[
				'$\\psi$ leaks in,',
				'fading inside',
				'$T \\approx e^{-2\\kappa L}$',
				'$\\kappa = \\sqrt{2m(U-E)}/\\hbar$',
				'Thicker, higher,',
				'heavier: far rarer'
			],
			{ title: 'Rules', size: 15 }
		)
	};
}

const base = { E: ev(1), U: ev(2), L: nmS(0.5) };

const lesson: LessonInput = {
	id: 'quantum-tunnelling',
	title: 'Tunnelling through a wall',
	summary:
		'A ball rolled too slowly at a hump always rolls back. An electron with too little energy sometimes turns up on the far side of the wall. Find out how, and how often.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['particle-in-a-box'],
	metrics: [
		{ key: 'E', label: 'Energy' },
		{ key: 'U', label: 'Wall height' },
		{ key: 'L', label: 'Wall width' },
		{ key: 'T', label: 'Chance through' }
	],
	goals: [
		{
			text: 'Describe tunnelling: a particle sometimes crosses a wall higher than its energy, and comes out with the same energy',
			step: 2
		},
		{
			text: 'Explain tunnelling with the wavefunction: $\\psi$ fades inside a wall instead of stopping dead',
			step: 3
		},
		{
			text: 'Estimate the chance of getting through with $T \\approx e^{-2\\kappa L}$, $\\kappa = \\sqrt{2m(U-E)}/\\hbar$',
			step: 4
		},
		{
			text: 'Explain why the chance falls so fast with thickness, height and mass, and why balls never tunnel',
			step: 7
		}
	],
	steps: [
		{
			short: 'A ball and a wall',
			chapter: 'problem',
			title: 'Can an electron get through a wall it can’t climb?',
			body: [
				'Roll a ball too slowly at a hump and it rolls back, every time. It hasn’t the energy to get over the top.',
				'Now an electron with 1.0 eV of energy meets a thin wall: a region 0.5 nm thick where it would need 2.0 eV. Here the “wall” is an <b>energy hill</b>, like a thin layer of insulator between two wires. Can the electron ever turn up on the far side?'
			],
			callout: {
				kind: 'concept',
				text: 'The picture is an energy diagram: across is position, up is energy. A wall higher than the dashed line is one the electron can’t climb over.'
			},
			changes: ['+ energy picture with a wall', '+ electron with 1.0 eV', '+ ball and hump'],
			metrics: { ...base, T: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'What does the electron do?',
			body: [
				'The electron has 1.0 eV. Climbing the wall needs 2.0 eV. What happens when it arrives?'
			],
			revealBody: [
				'It <b>usually bounces back, but now and then it turns up on the far side</b>, with the same 1.0 eV it started with. This is <b>quantum tunnelling</b>.',
				'It never climbs over the top, and it doesn’t borrow energy. To see how it happens, look at its wave.'
			],
			changes: ['− ball and hump', '~ (after you answer) bounces back, or sometimes comes through'],
			metrics: guess(false).metrics,
			predict: {
				question: 'An electron with 1.0 eV meets a 2.0 eV wall, 0.5 nm thick…',
				choices: [
					{
						text: 'it always bounces back, like the ball',
						hint: 'That is what everyday physics says. But an electron is also a wave, and its wave doesn’t stop dead at the wall.'
					},
					{
						text: 'it always gets through, because it is a wave',
						hint: 'Most of the wave is reflected; only a little gets through.'
					},
					{
						text: 'it usually bounces back, but sometimes turns up on the far side',
						correct: true
					},
					{
						text: 'it gets through, but comes out with less energy',
						hint: 'When it gets through, it has the same 1.0 eV it started with. Nothing is used up in the wall.'
					}
				]
			},
			scene: guess(false).scene,
			live: ({ revealed }) => guess(revealed === true)
		},
		{
			short: 'The wave leaks in',
			chapter: 'insight',
			title: 'The wave fades inside the wall',
			body: [
				'In a box with infinitely high walls, $\\psi$ had to be zero at the walls. A real wall has a <b>finite</b> height, and then $\\psi$ doesn’t stop at the wall: it <b>fades away inside it</b>, smoothly, without wiggling.',
				'If the wall is thin, some of $\\psi$ is still left at the far side, and it carries on as a wave. The chance of finding the electron there is $\\psi^2$: small, but <b>not zero</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The wave that comes out has the same wavelength as the one that went in, so the electron has the same energy, 1.0 eV. Only the size of the wave is smaller.'
			},
			changes: ['− electron', '+ wavefunction ψ: waving, fading, waving'],
			metrics: { ...base, T: 'not zero' },
			scene: { entities: leaks() }
		},
		{
			short: 'How fast it fades',
			chapter: 'derive',
			title: 'Work out the chance of getting through',
			body: [
				'Inside the wall, $\\psi$ shrinks by the same fraction for every step you go in: here <b>× 0.60 for every 0.1 nm</b>. A quantity that shrinks like this is an exponential, $e^{-\\kappa x}$. The fading rate is $\\kappa = \\sqrt{2m(U-E)}/\\hbar$, with $\\hbar = h/2\\pi = 1.055 \\times 10^{-34}$ J s.',
				'For our electron, $U - E = 1.0$ eV $= 1.60 \\times 10^{-19}$ J, so $\\kappa = 5.12$ per nm. The chance is $\\psi^2$, so it fades twice as fast: <b>$T \\approx e^{-2\\kappa L}$</b>. For $L = 0.5$ nm, $T \\approx e^{-5.12} = 0.0060$: about 1 electron in 170.'
			],
			callout: {
				kind: 'tip',
				text: '$T \\approx e^{-2\\kappa L}$ is an estimate. The full formula has a factor of a few in front (here it gives 2.4%), but the exponential is what changes the answer by huge amounts.'
			},
			changes: ['+ dots every 0.1 nm inside the wall', '+ the working for κ and T'],
			metrics: { ...base, T: '0.60%' },
			scene: { entities: fades() }
		},
		{
			short: 'Width and height',
			chapter: 'explore',
			title: 'Change the wall',
			body: [
				'Make the wall thinner or thicker, lower or higher, and watch the wave that comes out.',
				'A 0.1 nm wall lets through 36% of electrons. At 1.0 nm it is 0.0036%. Raise the wall and $\\kappa$ grows, so $\\psi$ fades faster: at 4.0 eV, a 0.5 nm wall lets through only 0.014%. <b>The chance is very sensitive to the wall.</b>'
			],
			changes: ['− working', '+ width and height sliders', '+ chance readout'],
			metrics: explore(0.5, 2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'L', label: 'Wall width (nm)', min: 0.1, max: 1, step: 0.1, value: 0.5 },
					{ key: 'U', label: 'Wall height (eV)', min: 1.5, max: 4, step: 0.5, value: 2 }
				]
			},
			scene: explore(0.5, 2).scene,
			live: (v) => explore(Number(v.L), Number(v.U))
		},
		{
			short: 'Twice as thick',
			chapter: 'predict',
			title: 'Double the wall’s thickness',
			body: [
				'A 0.5 nm wall lets through 0.60% of the electrons. What if the wall is 1.0 nm thick?'
			],
			revealBody: [
				'The extra 0.5 nm multiplies the chance by $e^{-5.12} = 0.0060$ <b>again</b>: $0.0060 \\times 0.0060 = 0.000036$, or 0.0036%. Twice as thick makes tunnelling about <b>170 times</b> less likely.'
			],
			callout: {
				kind: 'warn',
				text: 'The chance doesn’t fall in proportion to thickness. Each extra 0.1 nm multiplies it by the same 0.36, so a few tenths of a nanometre change it enormously.'
			},
			changes: [
				'− sliders',
				'+ dashed outline of a 1.0 nm wall',
				'~ (after you answer) wall 1.0 nm thick'
			],
			metrics: doubled(false).metrics,
			predict: {
				question: 'With a 1.0 nm wall, the chance of getting through is…',
				choices: [
					{
						text: 'half as much: about 0.3%',
						hint: 'That would be true if the chance fell in a straight line. Each extra 0.1 nm multiplies it by 0.36, so another 0.5 nm multiplies it by 0.006.'
					},
					{ text: 'about 0.0036%: some 170 times less', correct: true },
					{
						text: 'the same: a wave goes through anything',
						hint: '$\\psi$ keeps fading the whole way through, so a thicker wall leaves less of it at the far side.'
					},
					{
						text: 'zero: 1.0 nm is too thick to cross',
						hint: '$\\psi$ gets very small inside the wall, but never exactly zero.'
					}
				]
			},
			scene: doubled(false).scene,
			live: ({ revealed }) => doubled(revealed === true)
		},
		{
			short: 'Heavy things',
			chapter: 'insight',
			title: 'Why a cricket ball never tunnels',
			body: [
				'The mass $m$ sits inside $\\kappa$. A proton is 1836 times heavier than an electron, so its $\\psi$ fades $\\sqrt{1836} = 43$ times faster. Through the same wall, its chance drops from 0.6% to about <b>$10^{-95}$</b>.',
				'For a cricket ball at a hump, $2\\kappa L$ is about $10^{33}$. The chance isn’t zero, but you would never see it happen in the whole life of the universe. That’s why <b>tunnelling only shows up for tiny, light particles</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Tunnelling is everywhere. In the Sun, protons tunnel through their electric push on each other to fuse. Alpha particles tunnel out of nuclei. Flash memory stores data by tunnelling electrons, and the scanning tunnelling microscope sees single atoms.'
			},
			changes: ['− energy picture', '+ table: electron, proton, cricket ball'],
			metrics: { ...base, T: '0.60%' },
			scene: { entities: heavy() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'A thinner wall',
			body: [
				'The same electron meets the same 2.0 eV wall, but only 0.3 nm thick. What percentage of electrons get through?'
			],
			revealBody: [
				'$2\\kappa L = 2 \\times 5.12 \\times 0.3 = 3.07$, so $T \\approx e^{-3.07} = 0.046$: about <b>4.6%</b>, or 1 electron in 22.',
				'Taking 0.2 nm off the wall made tunnelling almost 8 times more likely.'
			],
			changes: [
				'− table',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The chance of getting through is … %.',
				answer: 4.6,
				tolerance: 0.2,
				hints: [
					{
						values: [21.5, 22],
						text: 'That is how much $\\psi$ shrinks, $e^{-\\kappa L}$. The chance is $\\psi^2$, so use $e^{-2\\kappa L}$.'
					},
					{
						values: [0.046, 0.05],
						text: 'That’s the chance as a decimal. Multiply by 100 to get a percentage.'
					},
					{ values: [0.6], text: 'That’s for the 0.5 nm wall. Use $L = 0.3$ nm.' }
				],
				otherHint:
					'Work out $2\\kappa L = 2 \\times 5.12 \\times 0.3$, then $e^{-2\\kappa L}$, and multiply by 100.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A particle can <b>tunnel</b> through a wall higher than its energy, and comes out with the same energy.</li><li>Inside the wall $\\psi$ doesn’t stop: it <b>fades</b>, by the same fraction for each step in.</li><li>Chance through: <b>$T \\approx e^{-2\\kappa L}$</b>, with $\\kappa = \\sqrt{2m(U-E)}/\\hbar$.</li><li>Thicker walls, higher walls and heavier particles make the chance far smaller.</li><li>Electrons and protons tunnel all the time; cricket balls never do.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: electrons also behave like tiny magnets. That one fact, and a rule that no two electrons share a state, build the periodic table.'
			},
			changes: ['− panels', '+ recap card'],
			metrics: { ...base, T: '0.60%' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'An electron tunnels through a wall. On the far side it has…',
			choices: [
				{ text: 'less energy, as it used some to get through' },
				{ text: 'the same energy, but a smaller wave', correct: true },
				{ text: 'more energy, gained inside the wall' },
				{ text: 'no wave at all' }
			],
			explain: 'Tunnelling costs no energy; only the chance (the size of the wave) falls.'
		},
		{
			kind: 'choice',
			question:
				'An electron and a proton with the same energy meet the same thin wall. Which is more likely to get through?',
			choices: [
				{ text: 'the proton, as it is heavier' },
				{ text: 'the electron, as it is lighter', correct: true },
				{ text: 'both equally likely' },
				{ text: 'neither can ever get through' }
			],
			explain:
				'$\\kappa = \\sqrt{2m(U - E)}/\\hbar$ is bigger for the heavier proton, so its wave fades much faster in the wall.'
		}
	]
};

export default lesson;
