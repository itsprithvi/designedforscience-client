import type { Entity } from '@dfs/engine';
import { circle, counter, panel, plot, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/03-wave-particle-electron.md
 * h = 6.63 × 10⁻³⁴ J s, m_e = 9.11 × 10⁻³¹ kg.
 * Ball 0.16 kg at 40 m/s: λ = 1.04 × 10⁻³⁴ m. Electron: λ = 0.728/v nm (v in 10⁶ m/s).
 * Orbit 1: 2π × 52.9 = 332 pm; λ at 2.18 × 10⁶ m/s = 334 pm.
 * Δx = 1.0 × 10⁻¹⁰ m → Δv ≥ h/(4π m Δx) = 5.8 × 10⁵ m/s.
 * The microscope views, electron gun, foil, screen and electron cloud are built
 * from rects, circles, segments and plots (no chem-kit entity draws them).
 */

type Entities = Record<string, Entity>;

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

// ── step 1: two microscopes ──────────────────────────────────────────────────
function virus(cx: number, cy: number): Entities {
	const e: Entities = { vBody: circle(cx, cy, 50, { tone: 'result', filled: true }) };
	for (let k = 0; k < 12; k++) {
		const a = (k * Math.PI) / 6;
		const c = Math.cos(a);
		const s = Math.sin(a);
		e[`sp${k}`] = segment(cx + 50 * c, cy - 50 * s, cx + 66 * c, cy - 66 * s, {
			width: 2.5,
			tone: 'result'
		});
		e[`kn${k}`] = circle(cx + 69 * c, cy - 69 * s, 4, { tone: 'result', filled: true });
	}
	return e;
}

function microscopes(): Entities {
	return {
		fL: rect(40, 60, 330, 240, { tone: 'muted', fill: 0.06 }),
		fR: rect(430, 60, 330, 240, { tone: 'muted', fill: 0.06 }),
		b1: circle(205, 180, 75, { tone: 'result', filled: true, alpha: 0.12 }),
		b2: circle(205, 180, 58, { tone: 'result', filled: true, alpha: 0.18 }),
		b3: circle(205, 180, 40, { tone: 'result', filled: true, alpha: 0.25 }),
		...virus(595, 180),
		lL: text(205, 325, 'light microscope', { size: 17 }),
		lL2: text(205, 352, 'smallest detail: about 200 nm', { size: 15, tone: 'muted' }),
		lR: text(595, 325, 'electron microscope', { size: 17 }),
		lR2: text(595, 352, 'shows details far smaller', { size: 15, tone: 'muted' }),
		q: text(400, 405, 'A virus about 100 nm across. How can electrons act like light?', {
			size: 17,
			tone: 'unknown'
		})
	};
}

// ── step 2: de Broglie's rule ────────────────────────────────────────────────
function packet(cx: number, cy: number, lp: number): number[] {
	const pts: number[] = [];
	for (let x = cx - 110; x <= cx + 110; x += 2) {
		const u = x - cx;
		pts.push(x, cy - 35 * Math.sin((2 * Math.PI * u) / lp) * Math.exp(-((u / 60) ** 2)));
	}
	return pts;
}

function deBroglie(): Entities {
	return {
		ph: plot(S, packet(190, 120, 60), { tone: 'given', width: 3 }),
		phL: text(190, 185, 'photon', { size: 16 }),
		el: counter(150, 290, { r: 12, tone: 'blue', text: '' }),
		elV: segment(170, 290, 260, 290, { width: 2.5, arrow: 'end', tone: 'blue' }),
		elL: text(190, 330, 'electron', { size: 16, tone: 'blue' }),
		rule: panel(
			380,
			60,
			400,
			[
				'photon: momentum $p = \\tfrac{h}{\\lambda}$',
				'any particle: $\\lambda = \\tfrac{h}{p} = \\tfrac{h}{mv}$',
				'units: $\\tfrac{\\text{J s}}{\\text{kg m/s}} = \\text{m}$'
			],
			{ title: 'De Broglie’s rule (1924)', size: 18, lineH: 48, highlight: 1 }
		)
	};
}

// ── step 3: a cricket ball ───────────────────────────────────────────────────
function ball(revealed: boolean) {
	return {
		scene: {
			entities: {
				ball: counter(130, 200, { r: 24, tone: 'error', text: '' }),
				ballV: segment(160, 200, 300, 200, { width: 2.5, arrow: 'end' }),
				ballVL: text(230, 175, '40 m/s', { size: 16 }),
				ballM: text(130, 250, '0.16 kg', { size: 16 }),
				rule: panel(
					380,
					60,
					400,
					revealed
						? [
								'$\\lambda = \\tfrac{6.63 \\times 10^{-34}}{0.16 \\times 40}$',
								'$= 1.04 \\times 10^{-34}$ m',
								'an atom: about $10^{-10}$ m',
								'$10^{24}$ times smaller than an atom'
							]
						: ['$\\lambda = \\tfrac{h}{mv} = ?$', 'an atom: about $10^{-10}$ m'],
					{
						title: 'The ball’s wavelength',
						size: 18,
						lineH: 48,
						highlight: revealed ? 1 : 0
					}
				)
			}
		},
		metrics: { m: '0.16 kg', v: '40 m/s', lam: revealed ? '1.04 × 10⁻³⁴ m' : '?' }
	};
}

// ── step 4: the electron's wave (400 units per nm) ───────────────────────────
const LAM = ['', '0.728', '0.364', '0.243', '0.182', '0.146', '0.121', '0.104', '0.091'];

function electronWave(vRaw: number) {
	const v = Math.min(8, Math.max(1, Math.round(vRaw)));
	const lp = (0.728 / v) * 400;
	const pts: number[] = [];
	for (let x = 60; x <= 740; x += 1.5)
		pts.push(x, 140 - 35 * Math.sin((2 * Math.PI * (x - 60)) / lp));
	const e: Entities = {
		f: text(400, 50, `$\\lambda = \\tfrac{h}{m_e v} = ${LAM[v]}$ nm`, { size: 20 }),
		wave: plot(S, pts, { tone: 'blue', width: 2.5 }),
		rowL: text(400, 322, 'atoms in a crystal, 0.2 nm apart', { size: 15, tone: 'muted' }),
		bar: segment(380, 365, 420, 365, { width: 3 }),
		barL: text(400, 390, '0.1 nm', { size: 14 })
	};
	for (let k = 0; k < 9; k++)
		e[`at${k}`] = counter(80 + 80 * k, 280, { r: 14, tone: 'muted', text: '' });
	return {
		scene: { entities: e },
		metrics: { m: '9.11 × 10⁻³¹ kg', v: `${v} × 10⁶ m/s`, lam: `${LAM[v]} nm` }
	};
}

// ── step 5: electron diffraction ─────────────────────────────────────────────
function diffraction(): Entities {
	return {
		gun: rect(40, 175, 90, 50, { tone: 'muted', fill: 0.3 }),
		gunL: text(85, 250, 'electron gun', { size: 15 }),
		beam: segment(130, 200, 330, 200, { width: 3, tone: 'blue' }),
		foil: rect(330, 120, 10, 160, { tone: 'given', fill: 0.8 }),
		foilL: text(335, 305, 'thin gold foil', { size: 15 }),
		sp1: segment(340, 200, 520, 120, { width: 1.5, tone: 'blue', dashed: true }),
		sp2: segment(340, 200, 520, 280, { width: 1.5, tone: 'blue', dashed: true }),
		screen: rect(520, 80, 240, 240, { tone: 'ink', fill: 0.85 }),
		spot: circle(640, 200, 6, { tone: 'blue', filled: true }),
		r1: circle(640, 200, 30, { tone: 'blue' }),
		r2: circle(640, 200, 60, { tone: 'blue' }),
		r3: circle(640, 200, 95, { tone: 'blue' }),
		scrL: text(600, 350, 'rings, like light through a fine grating', { size: 15 }),
		who: text(400, 402, '1927: Davisson and Germer, G. P. Thomson', { size: 15, tone: 'muted' })
	};
}

// ── step 6 and 8: waves round loops ──────────────────────────────────────────
function loop(cx: number, cy: number, R: number, n: number): number[] {
	const pts: number[] = [];
	const amp = R * 0.13;
	for (let i = 0; i <= 360; i++) {
		const th = (2 * Math.PI * i) / 360;
		const r = R + amp * Math.cos(n * th);
		pts.push(cx + r * Math.cos(th), cy - r * Math.sin(th));
	}
	return pts;
}

function loops(cy: number, R: number, labelY: number, full: boolean): Entities {
	const e: Entities = {};
	[140, 400, 660].forEach((cx, i) => {
		const n = i + 1;
		e[`ring${n}`] = circle(cx, cy, R, { tone: 'muted', dashed: true });
		e[`wave${n}`] = plot(S, loop(cx, cy, R, n), { tone: 'result', width: 2.5 });
		e[`nuc${n}`] = circle(cx, cy, 5, { tone: 'error', filled: true });
		e[`wL${n}`] = text(
			cx,
			labelY,
			full ? `$n = ${n}$: ${n} ${n === 1 ? 'wave' : 'waves'}` : `$n = ${n}$`,
			{ size: 16 }
		);
	});
	return e;
}

// ── step 7: no exact path ────────────────────────────────────────────────────
function cloud(): Entities {
	const e: Entities = {};
	let seed = 7;
	const rnd = () => {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	};
	for (let k = 0; k < 60; k++) {
		const r = 22 + 100 * rnd() ** 1.6;
		const a = 2 * Math.PI * rnd();
		e[`cd${k}`] = circle(200 + r * Math.cos(a), 220 + r * Math.sin(a), 3, {
			tone: 'blue',
			filled: true,
			alpha: 0.7
		});
	}
	return e;
}

function noPath(revealed: boolean) {
	const e: Entities = {
		...cloud(),
		nuc: counter(200, 220, { r: 13, tone: 'error', text: '+' }),
		ph: segment(40, 70, 130, 150, { width: 3, arrow: 'end', tone: 'given' }),
		phL: text(110, 50, 'photon to see it', { size: 15, tone: 'given' }),
		t1: text(590, 100, 'To see the electron, hit it with light', { size: 16 }),
		t2: text(590, 140, 'the photon gives it a kick', { size: 16 })
	};
	if (revealed)
		e.heis = panel(
			400,
			190,
			380,
			[
				'$\\Delta x \\times \\Delta(mv) \\ge \\tfrac{h}{4\\pi}$',
				'$\\Delta x = 1.0 \\times 10^{-10}$ m (an atom)',
				'$\\Delta v \\ge 5.8 \\times 10^{5}$ m/s'
			],
			{ title: 'Heisenberg (1927)', size: 17, lineH: 46, highlight: 2 }
		);
	else e.t3 = text(590, 220, 'Can we track its path?', { size: 20, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: {
			m: '9.11 × 10⁻³¹ kg',
			v: revealed ? 'uncertain by 5.8 × 10⁵ m/s' : '?',
			lam: '—'
		}
	};
}

const lesson: LessonInput = {
	id: 'wave-particle-electron',
	title: 'Electrons as waves',
	summary:
		'An electron microscope sees viruses that light can’t, because electrons travel as waves. Those waves explain Bohr’s orbits, and why nobody can follow an electron’s path.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['bohr-model'],
	metrics: [
		{ key: 'm', label: 'Mass' },
		{ key: 'v', label: 'Speed' },
		{ key: 'lam', label: 'Wavelength' }
	],
	goals: [
		{ text: 'Use de Broglie’s rule $\\lambda = \\tfrac{h}{mv}$ for any moving object', step: 2 },
		{ text: 'Explain why a cricket ball’s wave is far too small ever to notice', step: 3 },
		{ text: 'Describe the evidence that electrons are waves: electron diffraction', step: 5 },
		{
			text: 'Explain Bohr’s allowed orbits as a whole number of electron waves, $2\\pi r = n\\lambda$',
			step: 6
		},
		{ text: 'Use the uncertainty principle to explain why an electron has no exact path', step: 7 }
	],
	steps: [
		{
			short: 'Seeing a virus',
			chapter: 'problem',
			title: 'How can electrons show what light can’t?',
			body: [
				'Many viruses are about 100 nm across. Under the best light microscope they are only a blur: light can’t show details much smaller than about 200 nm, half the wavelength of violet light.',
				'An electron microscope fires a beam of electrons instead of light, and shows viruses sharply, even rows of atoms. But electrons are particles. <b>How can a beam of particles do a job that needs waves?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A wave can only show details about as small as its own wavelength. To see smaller things, you need a shorter wave.'
			},
			changes: ['+ blurred virus in a light microscope', '+ sharp virus in an electron microscope'],
			metrics: { m: '?', v: '?', lam: '?' },
			scene: { entities: microscopes() }
		},
		{
			short: 'De Broglie’s idea',
			chapter: 'derive',
			title: 'If light can act like particles, can particles act like waves?',
			body: [
				'In “Fingerprints of light” you met photons: light behaves as packets as well as a wave. Each photon also carries <b>momentum</b> (mass × speed for a particle), $p = \\tfrac{h}{\\lambda}$.',
				'In 1924 a French student, Louis de Broglie, turned this round. Maybe every moving particle has a wavelength: <b>$\\lambda = \\tfrac{h}{mv}$</b>, where $m$ is its mass and $v$ its speed. This is its <b>de Broglie wavelength</b>.'
			],
			callout: {
				kind: 'tip',
				text: '$mv$ is on the bottom: a heavier or faster particle has a <b>shorter</b> wave.'
			},
			changes: ['− microscope views', '+ a photon and an electron', '+ de Broglie’s rule'],
			metrics: { m: '?', v: '?', lam: 'h/mv' },
			scene: { entities: deBroglie() }
		},
		{
			short: 'A cricket ball',
			chapter: 'predict',
			title: 'How long is a cricket ball’s wave?',
			body: [
				'A fast bowler sends a 0.16 kg cricket ball down the pitch at 40 m/s. Compared with the width of an atom, about $10^{-10}$ m, how long is the ball’s wave?'
			],
			revealBody: [
				'<b>Far, far smaller.</b> $\\lambda = \\tfrac{6.63 \\times 10^{-34}}{0.16 \\times 40} = 1.04 \\times 10^{-34}$ m, about $10^{24}$ times smaller than an atom. A wave only shows itself at gaps about as small as its wavelength. Nothing is that small, so the ball’s wave never shows.'
			],
			callout: {
				kind: 'warn',
				text: 'A wavelength is not the size of the object. The heavier and faster something is, the <b>shorter</b> its wave. Only very light particles, like electrons, have waves big enough to notice.'
			},
			changes: [
				'− photon and electron',
				'+ cricket ball at 40 m/s',
				'~ panel: the ball’s wavelength',
				'~ (after you answer) the working'
			],
			metrics: ball(false).metrics,
			predict: {
				question: 'Compared with an atom (about $10^{-10}$ m), the ball’s wavelength is…',
				choices: [
					{
						text: 'much bigger: a big, heavy ball has a big wave',
						hint: '$\\lambda = h/mv$: mass is on the bottom, so a heavier ball has a shorter wave.'
					},
					{
						text: 'about the same as an atom',
						hint: 'Work it out: $6.63 \\times 10^{-34}$ divided by 6.4 is still tiny.'
					},
					{ text: 'far, far smaller', correct: true },
					{
						text: 'zero: only light has a wavelength',
						hint: 'De Broglie’s rule gives every moving thing a wavelength, however tiny.'
					}
				]
			},
			scene: ball(false).scene,
			live: ({ revealed }) => ball(revealed === true)
		},
		{
			short: 'An electron’s wave',
			chapter: 'explore',
			title: 'An electron’s wave is atom-sized',
			body: [
				'An electron is about $10^{29}$ times lighter than a cricket ball, so its wave is far longer. Drag the slider to change its speed, in millions of metres per second.',
				'At these speeds an electron’s wave is <b>about as long as the gap between atoms</b>, 0.1 to 0.7 nm. Faster electrons have shorter waves. An electron microscope speeds electrons up until their waves are far shorter than light’s 400–700 nm, so it can show far finer detail.'
			],
			callout: {
				kind: 'concept',
				text: 'Electron mass $m_e = 9.11 \\times 10^{-31}$ kg. At $2 \\times 10^6$ m/s: $\\lambda = \\tfrac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times 2 \\times 10^6} = 3.64 \\times 10^{-10}$ m $= 0.364$ nm.'
			},
			changes: [
				'− cricket ball and panel',
				'+ the electron’s wave to scale',
				'+ a row of atoms',
				'+ slider: speed'
			],
			metrics: electronWave(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'v', label: 'Speed (× 10⁶ m/s)', min: 1, max: 8, step: 1, value: 2 }]
			},
			scene: electronWave(2).scene,
			live: (vars) => electronWave(Number(vars.v))
		},
		{
			short: 'Electron rings',
			chapter: 'insight',
			title: 'The proof: electrons spread like waves',
			body: [
				'If electrons are waves, they should spread out after passing through tiny regular gaps, the way light does. In 1927 G. P. Thomson fired electrons through a very thin gold foil. The rows of gold atoms acted as gaps, and the electrons landed in <b>rings</b> on the screen.',
				'Particles would make a single spot. Rings are made only by waves that overlap and add up in some places and cancel in others. In America, Davisson and Germer saw the same with a nickel crystal. <b>Electrons really are waves.</b>'
			],
			callout: {
				kind: 'insight',
				text: 'J. J. Thomson won a Nobel Prize for showing the electron is a particle. His son G. P. Thomson won one for showing it is a wave. Both were right.'
			},
			changes: [
				'− wave and atoms',
				'+ electron gun, gold foil and screen',
				'+ rings on the screen'
			],
			metrics: { m: '9.11 × 10⁻³¹ kg', v: '—', lam: 'about 0.1 nm' },
			scene: { entities: diffraction() }
		},
		{
			short: 'Waves round a loop',
			chapter: 'derive',
			title: 'Why only Bohr’s orbits are allowed',
			body: [
				'An electron going round the nucleus is a wave wrapped round a loop. When it comes back to where it started, it must <b>join up with itself</b>. If it doesn’t, it overlaps itself out of step and cancels out.',
				'So the distance round the orbit must hold a whole number of waves: <b>$2\\pi r = n\\lambda$</b>, with $n = 1, 2, 3, \\ldots$ These are exactly Bohr’s orbits. In orbit 1 the electron moves at $2.18 \\times 10^6$ m/s, so its wave is 334 pm, the same as $2\\pi \\times 52.9$ pm $= 332$ pm, within rounding.'
			],
			callout: {
				kind: 'concept',
				text: 'Bohr’s whole number $n$ is no longer a guess. It counts the electron waves that fit round the orbit.'
			},
			changes: [
				'− experiment',
				'+ three loops with 1, 2 and 3 waves',
				'+ working: $2\\pi r = n\\lambda$'
			],
			metrics: { m: '9.11 × 10⁻³¹ kg', v: '2.18 × 10⁶ m/s', lam: '334 pm' },
			scene: {
				entities: {
					...loops(150, 70, 245, true),
					nts: text(400, 272, 'not to scale', { size: 14, tone: 'muted' }),
					work: panel(
						120,
						300,
						560,
						[
							'$2\\pi r = n\\lambda$',
							'orbit 1: $2\\pi \\times 52.9 = 332$ pm;  $\\lambda = h/m_e v = 334$ pm'
						],
						{ title: 'The wave must join up', size: 16, lineH: 34 }
					)
				}
			}
		},
		{
			short: 'No exact path',
			chapter: 'predict',
			title: 'Can we watch the electron go round?',
			body: [
				'To see where the electron is, you must bounce something off it, such as a photon. A photon short enough to pin the electron down carries a lot of energy, and gives the electron a big kick. Could a better microscope still track its exact path round the nucleus?'
			],
			revealBody: [
				'<b>No.</b> Heisenberg’s <b>uncertainty principle</b>: the more exactly you know where a particle is ($\\Delta x$ small), the less exactly you can know its speed. Pin an electron down to the size of an atom and its speed is uncertain by at least $5.8 \\times 10^5$ m/s, a quarter of its speed in the atom.',
				'So an electron in an atom has <b>no exact path</b>. We can only say where it is <b>likely</b> to be. For a cricket ball the uncertainty is far too small to notice.'
			],
			callout: {
				kind: 'warn',
				text: 'The electron’s wave is not a wiggly path. The wave tells you how likely you are to find the electron in each place.'
			},
			changes: [
				'− loops and panel',
				'+ electron cloud round a nucleus',
				'+ a photon to see it',
				'~ (after you answer) the uncertainty principle'
			],
			metrics: noPath(false).metrics,
			predict: {
				question: 'With a good enough microscope, could we track the electron’s exact path?',
				choices: [
					{
						text: 'yes: we only need a stronger microscope',
						hint: 'Seeing finer detail needs a shorter wave, which gives the electron a harder kick. A better microscope makes the problem worse.'
					},
					{ text: 'no: pinning down its position makes its speed uncertain', correct: true },
					{
						text: 'yes: it moves along a wavy line we could trace',
						hint: 'The wave isn’t a path. It tells you where the electron is likely to be.'
					},
					{
						text: 'no: the electron is too fast for any camera',
						hint: 'Speed isn’t the problem. Even a perfect, instant camera can’t know both the exact position and the exact speed.'
					}
				]
			},
			scene: noPath(false).scene,
			live: ({ revealed }) => noPath(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every moving thing has a <b>de Broglie wavelength</b>, $\\lambda = \\tfrac{h}{mv}$.</li><li>A cricket ball’s wave is far too small to notice; an electron’s is about the size of an atom.</li><li>Electrons make rings when they pass through a crystal, so <b>they really are waves</b>.</li><li>Bohr’s orbits are those that fit a whole number of waves: $2\\pi r = n\\lambda$.</li><li>The <b>uncertainty principle</b> means an electron has no exact path, only places where it is likely to be.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: where an electron is likely to be makes a cloud with a shape. These clouds are orbitals: s, p and d.'
			},
			changes: ['~ loops move to the top', '+ rules'],
			metrics: { m: '—', v: '—', lam: 'h/mv' },
			scene: {
				entities: {
					...loops(100, 50, 180, false),
					rules: panel(
						120,
						215,
						560,
						[
							'Every moving thing: $\\lambda = h/mv$',
							'Heavy and fast: tiny wave',
							'Electrons: about 0.1 nm, atom-sized',
							'Bohr’s orbits: $2\\pi r = n\\lambda$',
							'No exact path: $\\Delta x \\times \\Delta(mv) \\ge h/4\\pi$'
						],
						{ title: 'Rules', size: 16, lineH: 34 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'An electron is made to move faster. Its de Broglie wavelength…',
			choices: [
				{ text: 'gets shorter', correct: true },
				{ text: 'gets longer' },
				{ text: 'stays the same' }
			],
			explain:
				'$\\lambda = \\tfrac{h}{mv}$: a bigger speed means a bigger $mv$, so a smaller $\\lambda$.'
		},
		{
			kind: 'number',
			question:
				'A 60 g tennis ball (0.060 kg) is served at 50 m/s. Its de Broglie wavelength is … $\\times 10^{-34}$ m. ($h = 6.63 \\times 10^{-34}$ J s; give 3 significant figures.)',
			answer: 2.21,
			tolerance: 0.01,
			unit: '× 10⁻³⁴ m',
			explain:
				'$\\lambda = 6.63 \\times 10^{-34} \\div (0.060 \\times 50) = 6.63 \\times 10^{-34} \\div 3.0 = 2.21 \\times 10^{-34}$ m: far too small to notice.'
		},
		{
			kind: 'choice',
			question:
				'Using $2\\pi r = n\\lambda$, how many whole electron waves fit around Bohr’s $n = 4$ orbit?',
			choices: [{ text: '16' }, { text: '4', correct: true }, { text: '8' }],
			explain: '$n$ counts the whole waves around the orbit, so $n = 4$ fits 4 waves.'
		}
	]
};

export default lesson;
