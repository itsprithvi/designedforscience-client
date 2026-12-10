import type { Entity } from '@dfs/engine';
import { counter, panel, plot, polygon, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-quantum/03-matter-waves.md
 * No physics kit yet: the ball is a `counter` with a `segment` arrow, the
 * electron gun is an open zigzag `polygon` and two `rect`s, waves are `plot`s
 * on a scene-unit frame (as in photons), and the ruler of lengths is drawn
 * from segments, dots and labels.
 *
 * h = 6.63 × 10⁻³⁴ J s, e = 1.60 × 10⁻¹⁹ C, mₑ = 9.11 × 10⁻³¹ kg.
 * Ball 0.16 kg at 40 m/s: p = 6.4 kg·m/s, λ = 1.04 × 10⁻³⁴ m.
 * Electron through V volts: λ = h/√(2meV) = 1.228/√V nm; 100 V → 0.123 nm,
 * 150 V → 0.100 nm.
 */

type Entities = Record<string, Entity>;

const H = 6.63e-34;
const QE = 1.6e-19;
const ME = 9.11e-31;

/** 5.40 × 10⁻²⁴ in KaTeX (with an optional unit after it). */
function sci(v: number, unit = '', dp = 2) {
	const k = Math.floor(Math.log10(v) + 1e-9);
	const m = v / 10 ** k;
	return `$${m.toFixed(dp)} \\times 10^{${k}}$${unit ? ` ${unit}` : ''}`;
}

/** Electron sped up through V volts: speed, momentum, wavelength (m). */
function electron(V: number) {
	const p = Math.sqrt(2 * ME * QE * V);
	return { v: p / ME, p, lam: H / p };
}

const nm = (lam: number) => {
	const x = lam * 1e9;
	return `${x < 0.1 ? x.toFixed(4) : x.toFixed(3)} nm`;
};

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

/** A horizontal sine wave along y from x0 to x1; with `packet` it swells and fades. */
function waveLine(x0: number, x1: number, y: number, wl: number, amp: number, packet = false) {
	const n = Math.max(40, Math.round((x1 - x0) / 2));
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const x = x0 + ((x1 - x0) * i) / n;
		const env = packet ? Math.sin((Math.PI * i) / n) : 1;
		pts.push(x, y - amp * env * Math.sin((2 * Math.PI * (x - x0)) / wl));
	}
	return pts;
}

// ── steps 1–3: the cricket ball ─────────────────────────────────────────────
function pitch(withP: boolean): Entities {
	const e: Entities = {
		ground: segment(40, 260, 380, 260, { width: 3, tone: 'muted' }),
		st0: rect(340, 180, 6, 80, { tone: 'accent', fill: 0.8 }),
		st1: rect(352, 180, 6, 80, { tone: 'accent', fill: 0.8 }),
		st2: rect(364, 180, 6, 80, { tone: 'accent', fill: 0.8 }),
		ball: counter(90, 220, { r: 14, tone: 'error' }),
		ballV: segment(112, 220, 200, 220, { arrow: 'end', width: 3 }),
		ballVL: text(156, 194, '40 m/s', { size: 16 }),
		ballL: text(210, 290, 'cricket ball, 0.16 kg', { size: 16 })
	};
	if (withP)
		e.ballP = text(210, 345, '$p = mv = 0.16 \\times 40 = 6.4$ kg·m/s', { size: 17, w: 380 });
	return e;
}

function puzzle(): Entities {
	return {
		...pitch(false),
		q0: text(590, 150, 'light: $p = h/\\lambda$', { size: 20 }),
		q1: text(590, 215, 'a cricket ball:', { size: 17 }),
		q2: text(590, 255, '$\\lambda$ = ?', { size: 28, tone: 'unknown' })
	};
}

function rule(): Entities {
	return {
		...pitch(true),
		work: panel(
			420,
			60,
			355,
			[
				'photon: $p = \\dfrac{h}{\\lambda}$',
				'any particle: $\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}$',
				'units: $\\dfrac{\\text{kg m}^2/\\text{s}}{\\text{kg m/s}} = \\text{m}$'
			],
			{ title: 'De Broglie’s rule', size: 17, lineH: 50, highlight: 1 }
		)
	};
}

function ballWave(revealed: boolean) {
	return {
		scene: {
			entities: {
				...pitch(true),
				work: panel(
					420,
					60,
					355,
					revealed
						? [
								'$\\lambda = \\dfrac{6.63 \\times 10^{-34}}{0.16 \\times 40}$',
								'$= 1.04 \\times 10^{-34}$ m',
								'an atom: about $10^{-10}$ m',
								'$10^{24}$ times smaller than an atom'
							]
						: ['$\\lambda = \\dfrac{h}{mv} = ?$', 'an atom: about $10^{-10}$ m'],
					{
						title: 'The ball’s wavelength',
						size: 17,
						lineH: 46,
						highlight: revealed ? 1 : undefined
					}
				)
			}
		},
		metrics: {
			m: '0.16 kg',
			v: '40 m/s',
			p: '6.4 kg·m/s',
			lam: revealed ? sci(1.036e-34, 'm') : '?'
		}
	};
}

// ── step 4: the ruler of lengths ────────────────────────────────────────────
const RY = 300;
const RX0 = 60;
const PER_DEC = 680 / 35;
const rx = (metres: number) => RX0 + (Math.log10(metres) + 35) * PER_DEC;

interface Thing {
	name: string;
	m: string;
	v: string;
	p: string;
	lam: number;
	lamText: string;
}

const BALL: Thing = {
	name: 'a cricket ball',
	m: '0.16 kg',
	v: '40 m/s',
	p: '6.4 kg·m/s',
	lam: 1.036e-34,
	lamText: sci(1.036e-34, 'm')
};

const THINGS: Record<string, Thing> = {
	ball: BALL,
	dust: {
		name: 'a speck of dust',
		m: sci(1e-15, 'kg', 1),
		v: '1.0 mm/s',
		p: sci(1e-18, 'kg·m/s', 1),
		lam: 6.63e-16,
		lamText: sci(6.63e-16, 'm', 1)
	},
	n2: {
		name: 'a nitrogen molecule in the air',
		m: sci(4.648e-26, 'kg'),
		v: '500 m/s',
		p: sci(2.324e-23, 'kg·m/s'),
		lam: 2.853e-11,
		lamText: sci(2.853e-11, 'm', 1)
	},
	electron: {
		name: 'an electron',
		m: sci(9.11e-31, 'kg'),
		v: sci(1e6, 'm/s', 1),
		p: sci(9.11e-25, 'kg·m/s'),
		lam: 7.278e-10,
		lamText: sci(7.278e-10, 'm', 1)
	}
};

function ruler(which: string) {
	const t = THINGS[which] ?? BALL;
	const e: Entities = {
		rule: segment(RX0, RY, RX0 + 680, RY, { width: 2.5 })
	};
	for (let k = 0; k <= 35; k++) {
		const x = RX0 + k * PER_DEC;
		const big = k % 5 === 0;
		e[`tk${k}`] = segment(x, RY - (big ? 8 : 4), x, RY + (big ? 8 : 4), {
			width: big ? 2 : 1.2,
			tone: 'muted'
		});
		if (big)
			e[`tl${k}`] = text(x, RY + 30, k === 35 ? '1 m' : `$10^{${k - 35}}$`, {
				size: 14,
				tone: 'muted'
			});
	}
	const refs: [string, number][] = [
		['nucleus', 1e-15],
		['atom', 1e-10],
		['light', 650e-9],
		['ball', 0.07]
	];
	refs.forEach(([name, size], i) => {
		e[`rd${i}`] = counter(rx(size), RY, { r: 5, tone: 'muted' });
		e[`rn${i}`] = text(rx(size), RY + 70, name, { size: 14, tone: 'muted' });
	});
	const x = rx(t.lam);
	e.objName = text(400, 60, t.name, { size: 20 });
	e.objInfo = text(400, 100, `$m$ = ${t.m},  $v$ = ${t.v},  $p$ = ${t.p}`, {
		size: 16,
		w: 720
	});
	e.lamArrow = segment(x, 200, x, RY - 12, { arrow: 'end', tone: 'result', width: 3 });
	e.lamL = text(Math.min(670, Math.max(130, x)), 180, `$\\lambda$ = ${t.lamText}`, {
		size: 18,
		tone: 'result',
		w: 240
	});
	return {
		scene: { entities: e },
		metrics: { m: t.m, v: t.v, p: t.p, lam: t.lamText }
	};
}

// ── step 5: the electron gun ────────────────────────────────────────────────
const E100 = electron(100);
const M_E = sci(ME, 'kg');
const E100_METRICS = {
	m: M_E,
	v: sci(E100.v, 'm/s'),
	p: sci(E100.p, 'kg·m/s'),
	lam: nm(E100.lam)
};

function gun(): Entities {
	return {
		wire: polygon([75, 195, 65, 205, 85, 215, 65, 225, 85, 235, 75, 245], {
			open: true,
			tone: 'accent',
			width: 3
		}),
		wireL: text(75, 275, 'hot wire', { size: 15 }),
		plate1: rect(220, 150, 8, 60, { tone: 'muted', fill: 0.8 }),
		plate2: rect(220, 230, 8, 60, { tone: 'muted', fill: 0.8 }),
		plateL: text(224, 128, 'plate', { size: 15 }),
		volt: segment(80, 325, 220, 325, { arrow: 'both', width: 2 }),
		voltL: text(150, 352, '100 V', { size: 16 }),
		el: counter(250, 220, { r: 7, tone: 'blue' }),
		elW: plot(S, waveLine(264, 392, 220, 22, 14, true), { tone: 'blue', width: 2.5 }),
		work: panel(
			420,
			50,
			355,
			[
				'KE $= eV = (1.60 \\times 10^{-19})(100)$',
				'$= 1.60 \\times 10^{-17}$ J',
				'KE $= \\dfrac{p^2}{2m}$, so $p = \\sqrt{2meV}$',
				'$= 5.40 \\times 10^{-24}$ kg·m/s',
				'$\\lambda = \\dfrac{h}{p} = 1.23 \\times 10^{-10}$ m'
			],
			{ title: 'Electron through 100 V', size: 16, lineH: 42, highlight: 4 }
		)
	};
}

// ── step 6: turn up the voltage ─────────────────────────────────────────────
const PER_NM = 400;

function atoms(n: number, x0: number): Entities {
	const e: Entities = {};
	for (let i = 0; i < n; i++) e[`at${i}`] = counter(x0 + i * 80, 300, { r: 13, tone: 'muted' });
	return e;
}

function voltage(V: number) {
	const el = electron(V);
	return {
		scene: {
			entities: {
				vL: text(250, 60, `${V} V`, { size: 20 }),
				lamL: text(520, 60, `$\\lambda$ = ${nm(el.lam)}`, { size: 20, tone: 'blue' }),
				wave: plot(S, waveLine(60, 740, 160, el.lam * 1e9 * PER_NM, 30), {
					tone: 'blue',
					width: 2.5
				}),
				...atoms(9, 80),
				atL: text(400, 345, 'atoms in a crystal, about 0.2 nm apart', { size: 15, tone: 'muted' }),
				sc: segment(80, 395, 120, 395, { width: 3 }),
				scL: text(155, 395, '0.1 nm', { size: 15, anchor: 'start' })
			}
		},
		metrics: {
			m: M_E,
			v: sci(el.v, 'm/s'),
			p: sci(el.p, 'kg·m/s'),
			lam: nm(el.lam)
		}
	};
}

// ── step 7: a wave of chance ────────────────────────────────────────────────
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

const CHANCE_DOTS: number[] = (() => {
	const r = rng(1924);
	const pts: number[] = [];
	let n = 0;
	while (n < 200) {
		const u = r();
		if (r() < Math.sin(Math.PI * u) ** 2) {
			const x = 120 + 560 * u;
			const y = 235 + r() * 20;
			pts.push(x - 1.5, y, x + 1.5, y, x, NaN);
			n++;
		}
	}
	return pts;
})();

function chance(): Entities {
	return {
		packet: plot(S, waveLine(120, 680, 130, 40, 40, true), { tone: 'blue', width: 2.5 }),
		packetL: text(400, 60, 'matter wave', { size: 16, tone: 'blue' }),
		dots: plot(S, CHANCE_DOTS, { tone: 'ink', width: 3 }),
		dotsL: text(400, 285, 'where the electron turned up, 200 tries', { size: 15 }),
		zig: polygon([120, 360, 160, 340, 200, 380, 240, 340, 280, 380, 320, 360], {
			open: true,
			tone: 'muted',
			width: 2.5
		}),
		zigB: counter(335, 360, { r: 8, tone: 'muted' }),
		x1: segment(140, 330, 320, 390, { tone: 'error', width: 3 }),
		x2: segment(140, 390, 320, 330, { tone: 'error', width: 3 }),
		zigL: text(230, 415, 'not a zigzag path', { size: 15, tone: 'error' })
	};
}

// ── step 8: your turn ───────────────────────────────────────────────────────
const E150 = electron(150);

function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					60,
					365,
					[
						'KE $= 1.60 \\times 10^{-17}$ J',
						'$p = \\sqrt{2m \\times \\text{KE}} = 5.40 \\times 10^{-24}$',
						'$\\lambda = h/p = 0.123$ nm'
					],
					{ title: 'Worked: 100 V', size: 16, lineH: 50, highlight: 2 }
				),
				turn: panel(
					410,
					60,
					365,
					revealed
						? [
								'KE $= 2.40 \\times 10^{-17}$ J',
								'$p = 6.61 \\times 10^{-24}$ kg·m/s',
								'$\\lambda = 1.00 \\times 10^{-10}$ m $= 0.100$ nm'
							]
						: ['KE $= ?$', '$p = ?$', '$\\lambda = ?$'],
					{
						title: 'Your turn: 150 V',
						size: 16,
						lineH: 50,
						highlight: revealed ? 2 : undefined
					}
				),
				k1: text(
					400,
					340,
					'$h = 6.63 \\times 10^{-34}$ J s,  $m = 9.11 \\times 10^{-31}$ kg,  $e = 1.60 \\times 10^{-19}$ C',
					{ size: 16, w: 740 }
				)
			}
		},
		metrics: {
			m: M_E,
			v: revealed ? sci(E150.v, 'm/s') : '?',
			p: revealed ? sci(E150.p, 'kg·m/s') : '?',
			lam: revealed ? nm(E150.lam) : '?'
		}
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		wave: plot(S, waveLine(40, 390, 170, E100.lam * 1e9 * PER_NM, 30), {
			tone: 'blue',
			width: 2.5
		}),
		lamL: text(215, 90, 'electron, 100 V: $\\lambda$ = 0.123 nm', {
			size: 16,
			tone: 'blue',
			w: 340
		}),
		...atoms(5, 60),
		atL: text(215, 345, 'atoms, about 0.2 nm apart', { size: 15, tone: 'muted' }),
		rules: panel(
			420,
			60,
			355,
			[
				'$\\lambda = h/p = h/mv$',
				'more momentum, shorter wave',
				'ball: $\\lambda \\approx 10^{-34}$ m',
				'electron: $\\lambda \\approx 1.23/\\sqrt{V}$ nm',
				'a wave of chance'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'matter-waves',
	title: 'Matter waves: de Broglie',
	summary:
		'Light behaves like particles. In 1924 a young French student asked the reverse question, and found that a cricket ball, a dust speck and an electron all have a wavelength.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['photons', 'momentum'],
	metrics: [
		{ key: 'm', label: 'Mass' },
		{ key: 'v', label: 'Speed' },
		{ key: 'p', label: 'Momentum' },
		{ key: 'lam', label: 'Wavelength' }
	],
	goals: [
		{ text: 'Use de Broglie’s rule $\\lambda = h/p = h/mv$ for any moving object', step: 2 },
		{ text: 'Explain why a cricket ball’s wave is far too small ever to notice', step: 3 },
		{ text: 'Compare the wavelengths of everyday objects, molecules and electrons', step: 4 },
		{
			text: 'Find the wavelength of an electron sped up through a voltage: $\\lambda = h/\\sqrt{2meV}$',
			step: 5
		},
		{ text: 'Describe a matter wave as a wave of chance, not a wiggling path', step: 7 }
	],
	steps: [
		{
			short: 'A cricket ball',
			chapter: 'problem',
			title: 'Does a cricket ball have a wavelength?',
			body: [
				'In the last lesson you met photons. Light travels as a wave, yet each photon carries momentum $p = h/\\lambda$, like a particle.',
				'In 1924 a French student, Louis de Broglie, asked the opposite question. Electrons, atoms and cricket balls are particles. <b>Could they travel as waves too?</b> If a fast bowler’s ball has a wavelength, how long is it?'
			],
			callout: {
				kind: 'concept',
				text: 'Momentum is mass × velocity, $p = mv$, in kg·m/s. A heavier or faster object has more.'
			},
			changes: ['+ cricket ball at 40 m/s', '+ the photon rule', '+ the question'],
			metrics: { m: '0.16 kg', v: '40 m/s', p: '?', lam: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'De Broglie’s rule',
			chapter: 'derive',
			title: 'Turn the photon rule round',
			body: [
				'For a photon, $p = h/\\lambda$. Swap $p$ and $\\lambda$ and you get <b>$\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}$</b>. De Broglie guessed that this works for <b>every</b> moving thing: its <b>de Broglie wavelength</b>.',
				'Check the units. A joule is kg m²/s², so $h$ is in kg m²/s. Divide by kg m/s and metres are left: a length, as a wavelength must be.'
			],
			callout: {
				kind: 'tip',
				text: '$\\lambda = h/p$ has momentum on the bottom. More momentum means a <b>shorter</b> wave.'
			},
			changes: ['− the question', '+ de Broglie’s rule', '+ the ball’s momentum'],
			metrics: { m: '0.16 kg', v: '40 m/s', p: '6.4 kg·m/s', lam: '?' },
			scene: { entities: rule() }
		},
		{
			short: 'The ball’s wave',
			chapter: 'predict',
			title: 'How long is the ball’s wave?',
			body: [
				'The ball has a momentum of 6.4 kg·m/s. Planck’s constant is $h = 6.63 \\times 10^{-34}$ J s. How does the ball’s wavelength compare with the width of an atom, about $10^{-10}$ m?'
			],
			revealBody: [
				'<b>Far, far smaller.</b> $\\lambda = 6.63 \\times 10^{-34} \\div 6.4 = 1.04 \\times 10^{-34}$ m, about $10^{24}$ times smaller than an atom. A wave shows itself only when it meets gaps or edges about as wide as its wavelength. Nothing is that small, so the ball’s wave never shows.'
			],
			callout: {
				kind: 'warn',
				text: 'A wavelength is not the size of the object. It depends only on momentum: the heavier and faster something is, the <b>shorter</b> its wave.'
			},
			changes: ['~ panel: the ball’s wavelength', '~ (after you answer) the working'],
			metrics: ballWave(false).metrics,
			predict: {
				question: 'Compared with an atom (about $10^{-10}$ m), the ball’s wavelength is…',
				choices: [
					{
						text: 'much bigger: a big, heavy ball has a big wave',
						hint: '$\\lambda = h/mv$: mass is on the bottom, so a heavier ball has a shorter wave, not a longer one.'
					},
					{
						text: 'about the same as an atom',
						hint: 'Work it out: $6.63 \\times 10^{-34}$ divided by 6.4 is still tiny.'
					},
					{ text: 'far, far smaller', correct: true },
					{
						text: 'zero: only light has a wavelength',
						hint: 'De Broglie’s rule gives every moving thing a wavelength. Experiments in the next lesson show that electrons really have one.'
					}
				]
			},
			scene: ballWave(false).scene,
			live: ({ revealed }) => ballWave(revealed === true)
		},
		{
			short: 'Balls to electrons',
			chapter: 'explore',
			title: 'From cricket balls to electrons',
			body: [
				'Switch between four moving things and see where each one’s wavelength lands on the ruler. Each step along the ruler is ten times longer than the one before.',
				'The ball’s wave is far below anything that exists. A dust speck’s is smaller than a nucleus. But tiny, light particles have bigger waves: <b>an electron’s wave is about as wide as an atom</b>, and that is where wave behaviour starts to show.'
			],
			callout: {
				kind: 'insight',
				text: 'An electron is about $10^{29}$ times lighter than a cricket ball. That is why electrons, not balls, behave like waves.'
			},
			changes: [
				'− pitch and panel',
				'+ ruler of lengths',
				'+ wavelength arrow',
				'+ switch: ball, dust, molecule, electron'
			],
			metrics: ruler('ball').metrics,
			interact: {
				kind: 'toggle',
				key: 'obj',
				label: 'Moving thing',
				value: 'ball',
				options: [
					{ value: 'ball', label: 'cricket ball' },
					{ value: 'dust', label: 'dust speck' },
					{ value: 'n2', label: 'N₂ molecule' },
					{ value: 'electron', label: 'electron' }
				]
			},
			scene: ruler('ball').scene,
			live: (v) => ruler(String(v.obj))
		},
		{
			short: 'An electron gun',
			chapter: 'derive',
			title: 'Speed up an electron with a voltage',
			body: [
				'A hot wire boils off electrons, and a plate 100 V more positive pulls them across. Each electron gains energy $eV$, where $e = 1.60 \\times 10^{-19}$ C is its charge.',
				'Kinetic energy is $\\tfrac12 mv^2 = \\dfrac{p^2}{2m}$, so $p = \\sqrt{2meV}$ and <b>$\\lambda = \\dfrac{h}{\\sqrt{2meV}}$</b>. At 100 V: $\\lambda = 1.23 \\times 10^{-10}$ m $= 0.123$ nm, about the width of an atom.'
			],
			callout: {
				kind: 'tip',
				text: 'For electrons, $\\lambda \\approx \\dfrac{1.23}{\\sqrt{V}}$ nm, with $V$ in volts. At 100 V: $1.23 / 10 = 0.123$ nm.'
			},
			changes: ['− ruler', '+ electron gun at 100 V', '+ working for the electron’s wavelength'],
			metrics: E100_METRICS,
			scene: { entities: gun() }
		},
		{
			short: 'Turn up the voltage',
			chapter: 'explore',
			title: 'More voltage, shorter wave',
			body: [
				'Drag the slider to change the voltage. More voltage gives the electron more momentum, so <b>its wave gets shorter</b>: 0.25 nm at 25 V, 0.061 nm at 400 V.',
				'Compare the wave with the atoms. Across this whole range, the wave is about as long as the gaps between atoms in a solid.'
			],
			callout: {
				kind: 'insight',
				text: 'The rows of atoms in a crystal are a ready-made grating for electron waves. If electrons are waves, a crystal should spread them into a diffraction pattern.'
			},
			changes: [
				'− electron gun and panel',
				'+ electron wave beside a row of atoms',
				'+ voltage slider'
			],
			metrics: voltage(100).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'V', label: 'Voltage (V)', min: 25, max: 400, step: 25, value: 100 }]
			},
			scene: voltage(100).scene,
			live: (v) => voltage(Number(v.V))
		},
		{
			short: 'What is waving?',
			chapter: 'insight',
			title: 'A wave of chance',
			body: [
				'What is waving? Not the electron itself, swinging from side to side. Each time you look for the electron, you find it <b>in one place</b>, as a dot.',
				'Repeat many times and the dots crowd together where the wave is big. A matter wave is a <b>wave of chance</b>: it tells you where the electron is likely to be found.'
			],
			callout: {
				kind: 'warn',
				text: 'An electron does not travel along a wavy path. The wave is spread out; the electron is found at one point when you detect it, more often where the wave is big.'
			},
			changes: [
				'− atoms',
				'+ one electron’s wave',
				'+ where it turned up',
				'+ the wrong picture, crossed out'
			],
			metrics: E100_METRICS,
			scene: { entities: chance() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'An electron through 150 V',
			body: [
				'An electron is sped up through 150 V. Follow the worked example: what is its de Broglie wavelength, in nm?'
			],
			revealBody: [
				'KE $= (1.60 \\times 10^{-19})(150) = 2.40 \\times 10^{-17}$ J, so $p = \\sqrt{2 \\times 9.11 \\times 10^{-31} \\times 2.40 \\times 10^{-17}} = 6.61 \\times 10^{-24}$ kg·m/s.',
				'$\\lambda = \\dfrac{6.63 \\times 10^{-34}}{6.61 \\times 10^{-24}} = 1.00 \\times 10^{-10}$ m $= 0.100$ nm. Check with the shortcut: $1.23/\\sqrt{150} = 0.100$ nm.'
			],
			changes: [
				'− the wave and dots',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The wavelength is … nm.',
				answer: 0.1,
				tolerance: 0.002,
				hints: [
					{ values: [0.123], text: 'That is for 100 V. Use 150 V: KE $= e \\times 150$.' },
					{
						values: [0.142, 0.14],
						text: 'Did you leave out the 2? $p = \\sqrt{2m \\times \\text{KE}}$.'
					}
				],
				otherHint:
					'Find KE $= eV$ in joules, then $p = \\sqrt{2m \\times \\text{KE}}$, then $\\lambda = h/p$. Give it in nm ($10^{-9}$ m).'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every moving thing has a <b>de Broglie wavelength</b> $\\lambda = h/p = h/mv$.</li><li>More momentum means a shorter wave. A cricket ball’s wave is about $10^{-34}$ m: far too small ever to show.</li><li>Very light particles such as electrons have waves about as wide as atoms.</li><li>An electron sped up through $V$ volts has $\\lambda = h/\\sqrt{2meV} \\approx 1.23/\\sqrt{V}$ nm.</li><li>A matter wave is a wave of chance: it says where the particle is likely to be found.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if electrons are waves about as wide as atoms, a crystal should diffract them. In 1927 two experiments showed exactly that.'
			},
			changes: ['− panels', '+ recap card'],
			metrics: E100_METRICS,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'An electron is sped up through 400 V. Using $\\lambda \\approx 1.23/\\sqrt{V}$ nm, its wavelength to 3 decimal places is…',
			answer: 0.061,
			tolerance: 0.001,
			unit: 'nm',
			explain: '$\\lambda = 1.23/\\sqrt{400} = 1.23/20 = 0.0615 \\approx 0.061$ nm.'
		},
		{
			kind: 'choice',
			question:
				'An electron and a proton move at the same speed. Compared with the electron’s, the proton’s de Broglie wavelength is…',
			choices: [
				{ text: 'much shorter', correct: true },
				{ text: 'much longer' },
				{ text: 'the same' },
				{ text: 'zero' }
			],
			explain:
				'$\\lambda = h/mv$. The proton is much heavier, so it has more momentum and a shorter wave.'
		},
		{
			kind: 'choice',
			question: 'A slow electron’s speed is doubled. Its de Broglie wavelength…',
			choices: [
				{ text: 'doubles' },
				{ text: 'halves', correct: true },
				{ text: 'stays the same' },
				{ text: 'becomes four times smaller' }
			],
			explain: 'Momentum doubles, and $\\lambda = h/p$, so the wavelength halves.'
		}
	]
};

export default lesson;
