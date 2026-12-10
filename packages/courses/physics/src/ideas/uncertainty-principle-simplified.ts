import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the uncertainty principle (the course already has a lesson
 * called uncertainty-principle, so this id ends in -simplified).
 * No physics kit: waves and pulses are `plot`s of e^(−x²/4σ²) cos kx, the
 * mix of wavelengths is `rect` bars, the microscope lens is a `polygon`,
 * the electron and photon are `counter`s, the atom faint `circle`s.
 *
 * Numbers (checked with python3): ħ = 1.055 × 10⁻³⁴ J s, m_e = 9.11 × 10⁻³¹ kg.
 * Gaussian packet: |ψ|² has spread σ, wavenumbers spread 1/(2σ), so
 * Δx·Δk = 1/2 and Δx·Δp = ħ/2 (the smallest possible).
 * Electron, Δx = 1.0 × 10⁻¹⁰ m: Δp ≥ 5.3 × 10⁻²⁵ kg m/s, Δv ≥ 5.8 × 10⁵ m/s.
 * Cricket ball 0.16 kg, Δx = 1 mm: Δv ≥ 3.3 × 10⁻³¹ m/s.
 * Atom size: KE ≈ ħ²/2mr² = 0.0381/r² eV (r in nm), PE = −1.44/r eV;
 * minimum at r = 0.0529 nm, E = −13.6 eV.
 */

type Entities = Record<string, Entity>;

const K0 = (2 * Math.PI) / 1.2;

function tag(id: string, x: number, y: number, w: number, label = 'common idea'): Entities {
	return {
		[id]: rect(x, y, w, 30, { tone: 'error', fill: 0.1, dashed: true, width: 2 }),
		[`${id}T`]: text(x + w / 2, y + 15, label, { size: 15, tone: 'error' })
	};
}

/** Real part of a bell-shaped wave packet with spread s (s = 0: endless wave). */
function packet(F: Frame, s: number, n = 500): number[] {
	return sample(F, (x) => (s > 0 ? Math.exp(-(x * x) / (4 * s * s)) : 1) * Math.cos(K0 * x), n);
}

// ── Step 1: the microscope story ────────────────────────────────────────────
function microscope(): Entities {
	return {
		...tag('myth', 40, 28, 150),
		claim: text(470, 43, '“Looking at it knocks it, so we can’t know both.”', { size: 18 }),
		lens: polygon([340, 120, 400, 108, 460, 120, 400, 132], { tone: 'blue', fill: 0.3, width: 2 }),
		tube: rect(385, 70, 30, 38, { tone: 'ink', fill: 0.2, width: 2 }),
		lensL: text(520, 115, 'microscope', { size: 15, tone: 'muted', anchor: 'start' }),
		photon: counter(250, 260, { r: 8, tone: 'accent' }),
		photonA: segment(110, 260, 236, 260, { width: 3, arrow: 'end', tone: 'accent' }),
		photonL: text(170, 230, 'light comes in', { size: 15, tone: 'accent' }),
		e: counter(400, 260, { r: 14, tone: 'blue', text: 'e' }),
		kick: segment(416, 268, 520, 318, { width: 3, arrow: 'end', tone: 'error' }),
		kickL: text(590, 330, 'and kicks it', { size: 15, tone: 'error' }),
		scat: segment(392, 246, 400, 145, { width: 2, dashed: true, tone: 'accent' }),
		q: text(400, 395, 'Is the limit just our clumsy tools?', { size: 20, tone: 'unknown' })
	};
}

// ── Step 2: a long wave and a short pulse ───────────────────────────────────
const A: Frame = { x: 40, y: 110, w: 340, h: 140, xmin: -10, xmax: 10, ymin: -1.2, ymax: 1.2 };
const B: Frame = { x: 420, y: 110, w: 340, h: 140, xmin: -10, xmax: 10, ymin: -1.2, ymax: 1.2 };

function twoWaves(): Entities {
	return {
		hA: text(210, 80, 'a long wave train', { size: 17 }),
		wA: plot(A, packet(A, 0), { tone: 'blue', width: 2 }),
		lA1: text(210, 280, 'wavelength: sharp', { size: 16, tone: 'result' }),
		lA2: text(210, 306, 'position: spread out', { size: 16, tone: 'error' }),
		hB: text(590, 80, 'a short pulse', { size: 17 }),
		wB: plot(B, packet(B, 0.8), { tone: 'blue', width: 2 }),
		lB1: text(590, 280, 'position: sharp', { size: 16, tone: 'result' }),
		lB2: text(590, 306, 'wavelength: spread out', { size: 16, tone: 'error' }),
		f1: text(400, 362, '$p = h/\\lambda$, so sharp wavelength = sharp momentum', { size: 18 }),
		f2: text(400, 405, '$\\Delta x \\, \\Delta p \\ge \\hbar/2$', { size: 24, tone: 'accent' })
	};
}

// ── Step 3: add waves to build a pulse (toggle) ─────────────────────────────
const S: Frame = { x: 40, y: 90, w: 480, h: 220, xmin: -10, xmax: 10, ymin: -1.2, ymax: 1.2 };
const SPREAD = 1.6; // wavenumbers used: K0 ± SPREAD
const WIDTH = 1; // spread of their weights

function mixWaves(nRaw: string) {
	const n = [1, 3, 7, 25].includes(Number(nRaw)) ? Number(nRaw) : 1;
	const ks: number[] = [];
	const ws: number[] = [];
	for (let j = 0; j < n; j++) {
		const k = n === 1 ? K0 : K0 - SPREAD + (2 * SPREAD * j) / (n - 1);
		ks.push(k);
		ws.push(Math.exp(-((k - K0) ** 2) / (2 * WIDTH * WIDTH)));
	}
	const total = ws.reduce((a, b) => a + b, 0);
	const sum = sample(
		S,
		(x) => ks.reduce((a, k, j) => a + ws[j]! * Math.cos(k * x), 0) / total,
		600
	);
	const out: Entities = {
		ax: segment(40, 200, 520, 200, { width: 1, tone: 'muted' }),
		wS: plot(S, sum, { tone: 'blue', width: 2 }),
		sumL: text(280, 340, n === 1 ? 'one wave: goes on for ever' : `${n} waves added together`, {
			size: 17
		}),
		mixT: text(660, 90, 'the mix of wavelengths', { size: 15, tone: 'muted' }),
		mixB: segment(560, 300, 760, 300, { width: 2 }),
		mixL1: text(570, 322, 'longer', { size: 14, tone: 'muted', anchor: 'start' }),
		mixL2: text(750, 322, 'shorter', { size: 14, tone: 'muted', anchor: 'end' }),
		note: text(
			400,
			395,
			n === 25 ? 'many wavelengths → one short pulse' : 'more wavelengths → the wave bunches up',
			{ size: 18, tone: n === 25 ? 'result' : 'ink' }
		)
	};
	for (let j = 0; j < 25; j++) {
		const shown = j < n;
		const k = shown ? ks[j]! : K0;
		const h = shown ? 170 * ws[j]! : 0;
		const x = 660 + ((k - K0) / SPREAD) * 85;
		out[`m${j}`] = rect(x - 3, 300 - h, 6, h, {
			tone: 'accent',
			fill: 0.7,
			width: 1,
			alpha: shown ? 1 : 0
		});
	}
	return {
		scene: { entities: out },
		metrics: {
			dx: n === 25 ? 'small' : n === 1 ? 'endless' : 'large',
			dp: n === 1 ? '0' : n === 25 ? 'large' : 'some'
		}
	};
}

// ── Step 4: squeeze the pulse (slider) ──────────────────────────────────────
const P: Frame = { x: 40, y: 90, w: 420, h: 200, xmin: -10, xmax: 10, ymin: -1.2, ymax: 1.2 };
const M: Frame = { x: 520, y: 90, w: 250, h: 200, xmin: K0 - 4, xmax: K0 + 4, ymin: 0, ymax: 1.15 };

function squeeze(raw: number) {
	const s = Math.min(3, Math.max(0.5, Math.round(raw * 4) / 4));
	const sk = 1 / (2 * s);
	const env = sample(P, (x) => Math.exp(-(x * x) / (4 * s * s)), 200);
	return {
		scene: {
			entities: {
				hP: text(250, 60, 'where it might be found', { size: 16 }),
				axP: segment(40, 190, 460, 190, { width: 1, tone: 'muted' }),
				env: plot(P, env, { tone: 'muted', width: 1.5, dashed: true }),
				wP: plot(P, packet(P, s), { tone: 'blue', width: 2 }),
				dxB: segment(250 - (s / 20) * 420, 310, 250 + (s / 20) * 420, 310, {
					width: 3,
					arrow: 'both',
					tone: 'blue'
				}),
				dxL: text(250, 340, `$\\Delta x = ${s.toFixed(2)}$`, { size: 18, tone: 'blue' }),
				hM: text(645, 60, 'its spread of momentum', { size: 16 }),
				axM: segment(520, 290, 770, 290, { width: 1.5 }),
				wM: plot(
					M,
					sample(M, (k) => Math.exp(-((k - K0) ** 2) / (2 * sk * sk)), 300),
					{ tone: 'accent', width: 2.5 }
				),
				dpB: segment(645 - (sk / 8) * 250, 310, 645 + (sk / 8) * 250, 310, {
					width: 3,
					arrow: 'both',
					tone: 'accent'
				}),
				dpL: text(645, 340, `$\\Delta p = ${sk.toFixed(2)}\\,\\hbar$`, {
					size: 18,
					tone: 'accent'
				}),
				prod: text(
					400,
					395,
					`$\\Delta x \\times \\Delta p = ${s.toFixed(2)} \\times ${sk.toFixed(2)}\\,\\hbar = 0.50\\,\\hbar$`,
					{
						size: 20,
						tone: 'result'
					}
				)
			}
		},
		metrics: { dx: s.toFixed(2), dp: `${sk.toFixed(2)} ħ` }
	};
}

// ── Step 5: electron and cricket ball ───────────────────────────────────────
function numbers(): Entities {
	return {
		orbit1: circle(130, 170, 70, { tone: 'muted', dashed: true }),
		orbit2: circle(130, 170, 40, { tone: 'muted', dashed: true }),
		nucleus: counter(130, 170, { r: 9, tone: 'error' }),
		e: counter(200, 170, { r: 10, tone: 'blue' }),
		atomL: text(130, 268, 'electron in an atom', { size: 15 }),
		ball: counter(130, 345, { r: 22, tone: 'error', style: 'marble' }),
		ballL: text(130, 395, 'cricket ball, 0.16 kg', { size: 15 }),
		work: panel(
			300,
			60,
			475,
			[
				'$\\Delta v \\ge \\dfrac{\\hbar}{2\\,m\\,\\Delta x}$, with $\\hbar = 1.05 \\times 10^{-34}$ J s',
				'electron, $\\Delta x = 1 \\times 10^{-10}$ m (atom-sized):',
				'$\\Delta v \\ge 5.8 \\times 10^{5}$ m/s: huge',
				'ball, $\\Delta x = 1$ mm:',
				'$\\Delta v \\ge 3.3 \\times 10^{-31}$ m/s: far too small to notice'
			],
			{ title: 'How big is the blur?', size: 16, lineH: 54, highlight: 2 }
		)
	};
}

// ── Step 6: why atoms have a size ───────────────────────────────────────────
const E: Frame = { x: 70, y: 60, w: 420, h: 320, xmin: 0, xmax: 0.2, ymin: -30, ymax: 30 };
const KE = (r: number) => 0.0381 / (r * r);
const PE = (r: number) => -1.44 / r;

function atomSize(): Entities {
	return {
		ax: axes(E, { xstep: 0.05, ystep: 10, xlabel: 'size r (nm)', ylabel: 'energy (eV)' }),
		ke: plot(E, sample(E, KE, 120, 0.036, 0.2), { tone: 'accent', width: 2 }),
		pe: plot(E, sample(E, PE, 120, 0.049, 0.2), { tone: 'blue', width: 2 }),
		tot: plot(
			E,
			sample(E, (r) => KE(r) + PE(r), 160, 0.02, 0.2),
			{ tone: 'result', width: 3 }
		),
		min: point(E, 0.0529, -13.6, { tone: 'result', guides: true }),
		keL: text(530, 90, 'squeezing costs energy', { size: 15, tone: 'accent', anchor: 'start' }),
		keL2: text(530, 114, '(uncertainty)', { size: 15, tone: 'accent', anchor: 'start' }),
		peL: text(530, 170, 'the pull of the nucleus', { size: 15, tone: 'blue', anchor: 'start' }),
		totL: text(530, 230, 'total: lowest at', { size: 15, tone: 'result', anchor: 'start' }),
		totL2: text(530, 256, 'about 0.05 nm, −13.6 eV', { size: 16, tone: 'result', anchor: 'start' }),
		real: text(530, 320, 'real hydrogen:', { size: 15, anchor: 'start', tone: 'muted' }),
		real2: text(530, 346, '0.053 nm, −13.6 eV', { size: 15, anchor: 'start', tone: 'muted' })
	};
}

// ── Step 7: myth vs physics ─────────────────────────────────────────────────
const L: Frame = { x: 430, y: 130, w: 330, h: 120, xmin: -10, xmax: 10, ymin: -1.2, ymax: 1.2 };

function mythVsWave(): Entities {
	return {
		...tag('myth', 40, 40, 150),
		mDot: counter(200, 190, { r: 12, tone: 'blue' }),
		mArrow: segment(214, 190, 300, 190, { width: 3, arrow: 'end', tone: 'blue' }),
		mL: text(200, 280, 'a tiny ball with a sharp', { size: 16 }),
		mL2: text(200, 306, 'place and speed we disturb', { size: 16 }),
		cross: segment(130, 130, 330, 250, { width: 3, tone: 'error', alpha: 0.6 }),
		...tag('real', 500, 40, 190, 'what physics says'),
		wL: plot(L, packet(L, 1.6), { tone: 'blue', width: 2 }),
		rL: text(595, 280, 'a wave that cannot be sharp', { size: 16 }),
		rL2: text(595, 306, 'in place and in wavelength', { size: 16 }),
		bottom: text(400, 390, 'a limit in nature, not in our tools', { size: 20, tone: 'result' })
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		wB: plot(B, packet(B, 0.8), { tone: 'blue', width: 2 }),
		rules: panel(
			40,
			90,
			360,
			[
				'particles behave like waves',
				'sharp place: many wavelengths',
				'$\\Delta x \\, \\Delta p \\ge \\hbar/2$',
				'nature, not clumsy tools'
			],
			{ title: 'Uncertainty', size: 16, lineH: 46, highlight: 2 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['superposition', 'matter-waves', 'uncertainty-principle'],
	lesson: {
		id: 'uncertainty-principle-simplified',
		title: 'The uncertainty principle: not clumsy measuring',
		summary:
			'Most people think we can’t pin down an electron because looking at it knocks it about. The real reason is stranger: it has no sharp position and sharp speed to find.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what the uncertainty principle actually claims', step: 2 },
			{ text: 'See why a short pulse needs many wavelengths', step: 3 },
			{ text: 'Work out the blur for an electron and a cricket ball', step: 5 },
			{ text: 'Spot the “clumsy instruments” myth', step: 7 }
		],
		metrics: [
			{ key: 'dx', label: 'Spread in position' },
			{ key: 'dp', label: 'Spread in momentum' }
		],
		steps: [
			{
				short: 'Clumsy tools?',
				chapter: 'problem',
				title: 'Why can’t we know where an electron is and how fast it goes?',
				body: [
					'The usual story behind <b>Heisenberg’s uncertainty principle</b>: to see an electron you must bounce light off it, and the light knocks it. Measure where it is, and you spoil its speed.',
					'Even Heisenberg first explained it this way, in 1927. So is the limit only about clumsy tools that better tools could beat?'
				],
				changes: ['+ the common idea', '+ light hitting an electron'],
				metrics: { dx: '?', dp: '?' },
				scene: { entities: microscope() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'No wave is sharp in two ways at once',
				body: [
					'An electron behaves like a wave, and its momentum (mass × velocity) is set by its wavelength: $p = h/\\lambda$. <b>No wave can have both a sharp position and a sharp wavelength.</b>',
					'A long wave train has one clear wavelength but is spread out. A short pulse sits in one place but has no single wavelength. In symbols: $\\Delta x \\, \\Delta p \\ge \\hbar/2$, where $\\hbar = h/2\\pi$.'
				],
				callout: {
					kind: 'insight',
					text: 'The limit belongs to the electron itself, not to how we look at it.'
				},
				changes: ['− the microscope', '+ a long wave and a short pulse', '+ the rule'],
				metrics: { dx: '?', dp: '?' },
				scene: { entities: twoWaves() }
			},
			{
				short: 'Build a pulse',
				chapter: 'derive',
				title: 'A pulse is many wavelengths added up',
				body: [
					'Switch between adding 1, 3, 7 or 25 waves of slightly different wavelengths. Where they line up they add; elsewhere they cancel.',
					'To squeeze a wave into one short pulse you <b>must</b> mix in a spread of wavelengths, which means a spread of momenta. That trade-off is the whole principle.'
				],
				changes: [
					'− the two pictures',
					'+ waves added together',
					'+ the mix of wavelengths',
					'+ toggle'
				],
				metrics: mixWaves('1').metrics,
				interact: {
					kind: 'toggle',
					key: 'n',
					label: 'Waves added',
					value: '1',
					options: [
						{ value: '1', label: '1' },
						{ value: '3', label: '3' },
						{ value: '7', label: '7' },
						{ value: '25', label: '25' }
					]
				},
				scene: mixWaves('1').scene,
				live: (vars) => mixWaves(String(vars.n))
			},
			{
				short: 'Squeeze it',
				chapter: 'explore',
				title: 'Squeeze the position, the momentum spreads',
				body: [
					'Drag the slider to make the pulse narrower or wider. The momentum hump on the right does the opposite.',
					'For this bell-shaped pulse the product stays at exactly $\\hbar/2$: the best any wave can do. <b>Every other shape gives more.</b> (Units in this picture are arbitrary; only the product matters.)'
				],
				changes: ['− the added waves', '+ a pulse and its momentum spread', '+ width slider'],
				metrics: squeeze(1).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 's', label: 'Pulse width', min: 0.5, max: 3, step: 0.25, value: 1 }]
				},
				scene: squeeze(1).scene,
				live: (vars) => squeeze(Number(vars.s) || 1)
			},
			{
				short: 'Real numbers',
				chapter: 'derive',
				title: 'Huge for an electron, nothing for a ball',
				body: [
					'Divide by mass to turn a momentum spread into a speed spread: $\\Delta v \\ge \\hbar / (2 m \\Delta x)$.',
					'An electron kept inside an atom, about $10^{-10}$ m across, has a speed spread of at least <b>580 km/s</b>. A cricket ball located to 1 mm: $3.3 \\times 10^{-31}$ m/s. That is why the world of balls looks sharp.'
				],
				changes: ['− the pulse', '+ an atom and a ball', '+ the working'],
				metrics: { dx: '$10^{-10}$ m', dp: '$\\ge 5.3 \\times 10^{-25}$ kg m/s' },
				scene: { entities: numbers() }
			},
			{
				short: 'Where you meet it',
				chapter: 'explore',
				title: 'Why atoms don’t collapse',
				body: [
					'A negative electron is pulled towards the positive nucleus. Why doesn’t it fall in? Squeezing it into a smaller space forces a bigger momentum spread, which costs kinetic energy.',
					'Take the momentum spread as roughly $\\hbar/r$ for an electron squeezed to size $r$. Balance the two and the total energy is lowest at about <b>0.05 nm</b>, at <b>−13.6 eV</b>.',
					'Real hydrogen: the electron’s most likely distance is 0.053 nm and its energy −13.6 eV. This rough estimate lands unusually close; the point is that uncertainty gives atoms their size.'
				],
				changes: ['− the atom and the ball', '+ energy against size'],
				metrics: { dx: '0.053 nm', dp: '—' },
				scene: { entities: atomSize() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Not clumsiness, and not everyday fuzz',
				body: [
					'Bumping something to measure it, the <b>observer effect</b>, is real, but it is a different idea. The uncertainty principle holds even for a perfect measurement, because the electron has no sharp position and sharp momentum to find.',
					'You can still measure position as precisely as you like; the price is a wider spread in momentum.'
				],
				callout: {
					kind: 'warn',
					text: 'It is not about clumsy instruments, and it does not make everyday objects fuzzy: for a cricket ball the blur is around $10^{-31}$ m/s. It also says nothing about “anything goes” or about the mind of the observer.'
				},
				changes: ['− the energy graph', '+ the myth', '+ what physics says'],
				metrics: { dx: '—', dp: '—' },
				scene: { entities: mythVsWave() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Particles such as electrons behave like waves, with momentum $p = h/\\lambda$.</li><li>A wave can’t have a sharp position and a sharp wavelength at once: $\\Delta x\\,\\Delta p \\ge \\hbar/2$.</li><li>It is a property of nature, not of clumsy measuring.</li><li>It matters for electrons (it sets the size of atoms) and is far too small to notice for a ball.</li></ul>'
				],
				changes: ['− the myth', '+ the rules'],
				metrics: { dx: '—', dp: '—' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A friend says: “With perfect instruments we could measure an electron’s exact position and exact momentum together.” Are they right?',
				choices: [
					{ text: 'Yes: the limit only comes from light knocking the electron.' },
					{ text: 'Yes, if the electron is cooled enough.' },
					{
						text: 'No: the electron does not have both a sharp position and a sharp momentum to measure.',
						correct: true
					}
				],
				explain:
					'The limit comes from the wave nature of the electron itself, so no instrument, however good, can beat it.'
			},
			{
				kind: 'choice',
				question:
					'You squeeze a bell-shaped pulse to half its width. What happens to its spread of momentum?',
				choices: [
					{ text: 'It halves too.' },
					{ text: 'It doubles.', correct: true },
					{ text: 'It stays the same.' },
					{ text: 'It drops to zero.' }
				],
				explain:
					'For this best-case pulse $\\Delta x\\,\\Delta p = \\hbar/2$ stays fixed, so halving $\\Delta x$ doubles $\\Delta p$.'
			},
			{
				kind: 'choice',
				question: 'Why do we never notice the uncertainty principle with a cricket ball?',
				choices: [
					{
						text: 'Its mass is so large that the speed blur is about $10^{-31}$ m/s, far too small to detect.',
						correct: true
					},
					{ text: 'The principle only applies to electrons.' },
					{ text: 'Balls are measured with light too weak to knock them.' },
					{ text: 'Big objects have no wavelength at all.' }
				],
				explain:
					'The rule applies to everything, but $\\Delta v \\ge \\hbar/(2m\\Delta x)$ becomes tiny for a large mass.'
			}
		]
	}
};

export default study;
