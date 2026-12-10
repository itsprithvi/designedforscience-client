import type { Entity } from '@dfs/engine';
import { glass, orbital, orbitalBoxes, spectrum } from '@dfs/kit-chem-2d';
import { circle, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-inorganic/07-crystal-field-theory.md
 * Constants as in colour-and-light: h = 6.63e-34 J s, c = 3.00e8 m/s, N_A = 6.02e23.
 * 498 nm → 3.99e-19 J → 240 kJ/mol ([Ti(H2O)6]3+). Cu: water ~800 nm 150 kJ/mol, NH3 ~600 nm 200.
 * Barycentre 2 × 0.6 = 3 × 0.4. Fe2+ d6: high spin t2g4 eg2 (4 unpaired, √24 = 4.90 BM),
 * low spin t2g6 (0). Co2+ d7: octahedral t2g5 eg2, tetrahedral e4 t2 3 (3 unpaired).
 * Split levels are two chem-2d orbitalBoxes rows with segment arrows (no kit entity).
 */

type Entities = Record<string, Entity>;

/** Octahedral split levels: e_g pair above t_2g trio, Δ arrow to the left. */
function levels(
	p: string,
	x: number,
	yEg: number,
	yT: number,
	eg: number,
	t2g: number,
	o: { size?: number; delta?: string; labels?: [string, string] } = {}
): Entities {
	const size = o.size ?? 36;
	const [lu, ll] = o.labels ?? ['$e_g$', '$t_{2g}$'];
	const upper = lu === '$t_2$' ? 3 : 2;
	const lower = 5 - upper;
	const xu = x + ((3 - upper) * size) / 2;
	const xl = x + ((3 - lower) * size) / 2;
	return {
		[`${p}U`]: orbitalBoxes(xu, yEg, [''], [upper], [eg], { size }),
		[`${p}D`]: orbitalBoxes(xl, yT, [''], [lower], [t2g], { size }),
		[`${p}UL`]: text(x + 3 * size + 14, yEg, lu, { size: 17, anchor: 'start' }),
		[`${p}DL`]: text(x + 3 * size + 14, yT, ll, { size: 17, anchor: 'start' }),
		[`${p}A`]: segment(x - 22, yT - size / 2 + 4, x - 22, yEg + size / 2 - 4, {
			width: 2,
			arrow: 'both',
			tone: 'accent'
		}),
		[`${p}AL`]: text(x - 34, (yEg + yT) / 2, o.delta ?? 'Δ', {
			size: 18,
			tone: 'accent',
			anchor: 'end'
		})
	};
}

// ── Step 1 ─────────────────────────────────────────────────────────────────
const PALE = '#8ec5ea';
const DEEP = '#1d3fa8';
const YG = '#a5c13a';
const PURPLE = '#9b3fb5';

function tubes(): Entities {
	const t = (id: string, x: number, liquid: string, lab: string, f: string): Entities => ({
		[id]: glass('tube', x, 330, { w: 50, h: 200, fill: 0.6, liquid, liquidAlpha: 0.7 }),
		[`${id}L`]: text(x, 358, lab, { size: 16 }),
		[`${id}F`]: text(x, 392, f, { size: 16, tone: 'muted' })
	});
	return {
		...t('t1', 110, PALE, 'with water', '$\\ce{[Cu(H2O)6]^2+}$'),
		...t('t2', 330, DEEP, 'with ammonia', '$\\ce{[Cu(NH3)4(H2O)2]^2+}$'),
		...t('t3', 550, YG, 'with chloride', '$\\ce{[CuCl4]^2-}$'),
		q: text(700, 230, '?', { size: 56, tone: 'unknown' })
	};
}

// ── Step 2 ─────────────────────────────────────────────────────────────────
type Orb = 'dx2y2' | 'dz2' | 'dxy';
function orbitalScene(key: string) {
	const shape: Orb = key === 'dz2' || key === 'dxy' ? key : 'dx2y2';
	const up = shape !== 'dxy';
	const cx = 200;
	const cy = 230;
	const D = 130;
	const lig = (id: string, x: number, y: number): Entities => ({
		[id]: circle(x, y, 16, { tone: 'accent', filled: true }),
		[`${id}T`]: text(x, y, 'L', { size: 15 })
	});
	return {
		scene: {
			entities: {
				orb: orbital(cx, cy, shape, { r: 85 }),
				...lig('l1', cx + D, cy),
				...lig('l2', cx - D, cy),
				...lig('l3', cx, cy - D),
				...lig('l4', cx, cy + D),
				axH: text(cx + D + 32, cy, 'x', { size: 16, tone: 'muted' }),
				axV: text(cx + 30, cy - D, shape === 'dz2' ? 'z' : 'y', { size: 16, tone: 'muted' }),
				en: segment(440, 360, 440, 95, { width: 2, arrow: 'end', tone: 'muted' }),
				enL: text(440, 72, 'energy', { size: 15, tone: 'muted' }),
				eg2: orbitalBoxes(510, 150, ['$d_{x^2-y^2}$', '$d_{z^2}$'], [1, 1], [0, 0], {
					size: 46,
					gap: 60,
					highlight: shape === 'dx2y2' ? [0] : shape === 'dz2' ? [1] : []
				}),
				t2g2: orbitalBoxes(480, 300, ['$d_{xy}$', '$d_{xz}$', '$d_{yz}$'], [1, 1, 1], [0, 0, 0], {
					size: 46,
					gap: 40,
					highlight: shape === 'dxy' ? [0] : []
				}),
				eg2L: text(700, 150, '$e_g$', { size: 18, anchor: 'start' }),
				t2g2L: text(715, 300, '$t_{2g}$', { size: 18, anchor: 'start' }),
				verdict: text(
					600,
					395,
					up ? 'points at the ligands: pushed up' : 'points between the ligands: lower',
					{ size: 16, tone: up ? 'accent' : 'result' }
				)
			}
		},
		metrics: { lam: '?', delta: '?', d: '?', unp: '?' }
	};
}

// ── Step 3 ─────────────────────────────────────────────────────────────────
function balance(): Entities {
	return {
		free: orbitalBoxes(40, 228, [''], [5], [0], { size: 34 }),
		freeL: text(125, 280, 'free ion', { size: 16 }),
		freeL2: text(125, 306, '5 equal d orbitals', { size: 15, tone: 'muted' }),
		...levels('o', 320, 120, 300, 0, 0, { size: 34 }),
		avg: segment(330, 228, 470, 228, { width: 1.5, dashed: true, tone: 'muted' }),
		avgL: text(400, 248, 'average', { size: 14, tone: 'muted' }),
		upA: segment(500, 228, 500, 126, { width: 2, arrow: 'end', tone: 'error' }),
		upL: text(512, 176, '$+0.6\\Delta$', { size: 16, anchor: 'start' }),
		dnA: segment(500, 228, 500, 294, { width: 2, arrow: 'end', tone: 'blue' }),
		dnL: text(512, 262, '$-0.4\\Delta$', { size: 16, anchor: 'start' }),
		bal: panel(
			590,
			100,
			190,
			[
				'$2 \\times (+0.6\\Delta)$',
				'$= +1.2\\Delta$',
				'$3 \\times (-0.4\\Delta)$',
				'$= -1.2\\Delta$',
				'total: 0'
			],
			{ title: 'Balance', size: 16, highlight: 4 }
		)
	};
}

// ── Step 4 ─────────────────────────────────────────────────────────────────
function titanium(withWork: boolean): Entities {
	const e: Entities = {
		ion: text(160, 60, '$\\ce{[Ti(H2O)6]^3+}$', { size: 20 }),
		...levels('o', 102, 150, 290, 0, 1),
		jump: segment(120, 272, 134, 170, { width: 2.5, arrow: 'end', tone: 'result', dashed: true }),
		abs: text(160, 370, 'absorbs 498 nm', { size: 16, tone: 'result' })
	};
	if (withWork) {
		e.cup = glass('beaker', 320, 400, {
			w: 70,
			h: 90,
			fill: 0.75,
			liquid: PURPLE,
			liquidAlpha: 0.75
		});
		e.spec = spectrum(420, 50, 355, 40, {
			mode: 'absorption',
			lines: [498],
			lineLabels: ['498 nm']
		});
		e.work = panel(
			420,
			150,
			355,
			[
				'$E = \\tfrac{hc}{\\lambda} = \\tfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^{8}}{498 \\times 10^{-9}}$',
				'$= 3.99 \\times 10^{-19}$ J per ion',
				'$\\times 6.02 \\times 10^{23} = 2.40 \\times 10^{5}$ J/mol',
				'$\\Delta = 240$ kJ/mol'
			],
			{ size: 16, highlight: 3 }
		);
	}
	return e;
}

// ── Step 5 ─────────────────────────────────────────────────────────────────
const SERIES = [
	'$\\ce{I-}$',
	'$\\ce{Br-}$',
	'$\\ce{Cl-}$',
	'$\\ce{F-}$',
	'$\\ce{H2O}$',
	'$\\ce{NH3}$',
	'en',
	'$\\ce{CN-}$'
];
const GAP = [70, 82, 94, 106, 130, 155, 170, 205];
const SIZE_WORD = ['smallest', 'small', 'small', 'small', 'medium', 'larger', 'larger', 'largest'];

function seriesScene(raw: number) {
	const i = Math.max(0, Math.min(7, Math.round(raw)));
	const g = GAP[i]!;
	const field =
		i <= 3
			? 'weak-field ligand'
			: i === 4
				? 'middle of the series'
				: i === 7
					? 'strong-field ligand'
					: 'stronger field';
	const lam = i <= 3 ? 'longer λ' : i === 4 ? 'middle' : 'shorter λ';
	const e: Entities = {
		...levels('o', 120, 230 - 0.6 * g, 230 + 0.4 * g, 0, 0),
		lig: text(560, 110, SERIES[i]!, { size: 30, tone: 'accent' }),
		field: text(560, 160, field, { size: 18 }),
		wl: text(
			560,
			200,
			i <= 3
				? 'absorbs longer wavelengths'
				: i === 4
					? 'in between'
					: 'absorbs shorter wavelengths',
			{ size: 16, tone: 'muted' }
		),
		grow: segment(60, 365, 760, 365, { width: 2, arrow: 'end', tone: 'muted' }),
		growL: text(560, 335, 'Δ grows', { size: 16, tone: 'muted' })
	};
	SERIES.forEach((s, k) => {
		e[`s${k}`] = text(85 + k * 90, 400, s, { size: 18, tone: k === i ? 'accent' : 'muted' });
	});
	return {
		scene: { entities: e },
		metrics: { lam, delta: SIZE_WORD[i]!, d: '—', unp: '—' }
	};
}

// ── Step 6 ─────────────────────────────────────────────────────────────────
function spinScene(revealed: boolean): Entities {
	const e: Entities = {
		hsT: text(150, 60, '$\\ce{[Fe(H2O)6]^2+}$', { size: 20 }),
		...levels('o', 90, 180, 270, 2, 4),
		hs1: text(150, 345, 'small Δ: high spin', { size: 17 }),
		hs2: text(150, 380, '4 unpaired', { size: 17, tone: 'accent' }),
		lsT: text(530, 60, '$\\ce{[Fe(CN)6]^4-}$', { size: 20 }),
		...levels('ls', 470, 110, 320, 0, revealed ? 6 : 0),
		ls1: text(530, 380, revealed ? 'large Δ: low spin' : 'large Δ: ?', { size: 17 }),
		ls2: text(700, 380, revealed ? '0 unpaired' : '? unpaired', {
			size: 17,
			tone: revealed ? 'accent' : 'unknown'
		})
	};
	if (!revealed) e.lsQ = text(528, 215, '?', { size: 40, tone: 'unknown' });
	return e;
}

// ── Step 7 ─────────────────────────────────────────────────────────────────
function tetraScene(): Entities {
	return {
		ocT: text(165, 60, 'octahedral', { size: 19 }),
		...levels('o', 112, 140, 300, 2, 5, { delta: '$\\Delta_o$' }),
		ocC: text(165, 370, 'pink $\\ce{[Co(H2O)6]^2+}$', { size: 17 }),
		teT: text(555, 60, 'tetrahedral', { size: 19 }),
		...levels('te', 500, 194, 262, 3, 4, {
			delta: '$\\Delta_t \\approx \\tfrac{4}{9}\\Delta_o$',
			labels: ['$t_2$', '$e$']
		}),
		teC: text(555, 370, 'blue $\\ce{[CoCl4]^2-}$', { size: 17 })
	};
}

const RULES = [
	'ligands split d: $e_g$ up, $t_{2g}$ down',
	'light absorbed: $\\Delta = N_A hc/\\lambda$',
	'series: $\\ce{I-}$ < … < $\\ce{NH3}$ < $\\ce{CN-}$',
	'large Δ: low spin; small Δ: high spin',
	'tetrahedral: upside down, about 4/9'
];

const lesson: LessonInput = {
	id: 'crystal-field-theory',
	title: 'Crystal field theory: why complexes are coloured',
	summary:
		'The same copper ion is pale blue in water, deep blue in ammonia and yellow-green in chloride. See how ligands split the d orbitals, and how that gap picks the colour and the magnetism.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['coordination-compounds', 'orbitals'],
	metrics: [
		{ key: 'lam', label: 'Absorbed' },
		{ key: 'delta', label: 'Splitting Δ' },
		{ key: 'd', label: 'd electrons' },
		{ key: 'unp', label: 'Unpaired e⁻' }
	],
	goals: [
		{ text: 'Explain why the d orbitals pointing at the ligands are pushed up in energy', step: 2 },
		{
			text: 'Draw the octahedral splitting into $e_g$ and $t_{2g}$, with $+0.6\\Delta$ and $-0.4\\Delta$',
			step: 3
		},
		{ text: 'Link a d–d jump to the colour absorbed and find Δ from a wavelength', step: 4 },
		{ text: 'Use the spectrochemical series to compare ligands', step: 5 },
		{ text: 'Decide between high spin and low spin and count unpaired electrons', step: 6 },
		{ text: 'Explain why tetrahedral splitting is upside down and smaller', step: 7 }
	],
	steps: [
		{
			short: 'One ion, three colours',
			chapter: 'problem',
			title: 'Same copper, three colours',
			body: [
				'Every one of these tubes holds copper(II), $\\ce{Cu^2+}$. With water around it the solution is pale blue. Swap in ammonia and it turns deep blue; swap in chloride ions and it turns yellow-green.',
				'The metal is the same, so the colour must come from the <b>ligands</b>. <b>How can the molecules around an ion change which light it absorbs?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The chloride complex forms in concentrated hydrochloric acid, which is corrosive: a teacher makes it in a fume cupboard, with goggles and gloves.'
			},
			changes: ['+ three copper solutions', '+ their formulas'],
			metrics: { lam: '?', delta: '?', d: 'd⁹', unp: '?' },
			scene: { entities: tubes() }
		},
		{
			short: 'Orbitals meet ligands',
			chapter: 'explore',
			title: 'Which d orbitals feel the ligands?',
			body: [
				'A d subshell has five orbitals. In a free ion they all have the same energy. Now bring six ligands in along the x, y and z axes. Their lone pairs are negative, and they repel the d electrons.',
				'Two orbitals, $d_{x^2-y^2}$ and $d_{z^2}$, point <b>straight at</b> the ligands, so an electron in them is pushed up in energy. The other three point <b>between</b> the ligands and are pushed less. Choose an orbital.'
			],
			callout: {
				kind: 'tip',
				text: '$d_{xz}$ and $d_{yz}$ have the same clover shape as $d_{xy}$, turned onto other planes, so all three behave alike.'
			},
			changes: [
				'− the tubes',
				'+ a d orbital with ligands on the axes',
				'+ two sets of orbital boxes',
				'+ orbital toggle'
			],
			metrics: orbitalScene('dx2y2').metrics,
			interact: {
				kind: 'toggle',
				key: 'o',
				label: 'Orbital',
				value: 'dx2y2',
				options: [
					{ value: 'dx2y2', label: 'd x²−y²' },
					{ value: 'dz2', label: 'd z²' },
					{ value: 'dxy', label: 'd xy' }
				]
			},
			scene: orbitalScene('dx2y2').scene,
			live: (v) => orbitalScene(String(v.o))
		},
		{
			short: 'Splitting the five',
			chapter: 'derive',
			title: 'Two levels, a gap Δ apart',
			body: [
				'So the five d orbitals split into two sets: the higher pair, called $e_g$, and the lower three, $t_{2g}$. The energy gap between them is the <b>crystal field splitting</b>, Δ (delta).',
				'The ligands don’t change the average energy of the d orbitals. Two orbitals go up by $0.6\\Delta$ and three go down by $0.4\\Delta$: $2 \\times 0.6\\Delta = 3 \\times 0.4\\Delta$, so the ups and downs balance.'
			],
			callout: {
				kind: 'concept',
				text: 'This is a <b>model</b>: it treats the ligands as points of negative charge. It explains colour and magnetism well; molecular orbital theory, later in the course, gives a fuller picture.'
			},
			changes: ['− the orbital picture', '+ free ion and split levels', '+ balance card'],
			metrics: { lam: '?', delta: 'Δ', d: '?', unp: '?' },
			scene: { entities: balance() }
		},
		{
			short: 'Light lifts an electron',
			chapter: 'insight',
			title: 'Light lifts an electron across Δ',
			body: [
				'$\\ce{[Ti(H2O)6]^3+}$ has one d electron, sitting in $t_{2g}$. A photon whose energy equals Δ can lift it to $e_g$. For this ion that is blue-green light, 498 nm, so the solution looks <b>purple</b>: the colours left over.',
				'The energy of one photon is $E = hc/\\lambda$; multiply by $N_A$ for a mole of ions: <b>Δ = 240 kJ/mol</b>. So measuring the colour absorbed measures Δ.'
			],
			callout: {
				kind: 'warn',
				text: 'A complex does not show the colour it absorbs. Titanium(III) absorbs blue-green and looks purple; copper(II) in water absorbs red and looks blue.'
			},
			changes: [
				'− free ion and balance card',
				'+ one electron jumping across Δ',
				'+ absorption at 498 nm and working'
			],
			metrics: { lam: '498 nm', delta: '240 kJ/mol', d: 'd¹', unp: 1 },
			scene: { entities: titanium(true) }
		},
		{
			short: 'Strong and weak ligands',
			chapter: 'explore',
			title: 'Some ligands split more than others',
			body: [
				'Different ligands split the d orbitals by different amounts. Lined up from smallest Δ to largest, they form the <b>spectrochemical series</b>: $\\ce{I-} < \\ce{Br-} < \\ce{Cl-} < \\ce{F-} < \\ce{H2O} < \\ce{NH3} < \\text{en} < \\ce{CN-}$.',
				'Slide along the series. As Δ grows, the photon needed gets more energetic, so the light absorbed moves to <b>shorter wavelengths</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'That explains copper. $\\ce{[Cu(H2O)6]^2+}$ absorbs at about 800 nm (150 kJ/mol). Ammonia splits more, so the deep-blue ammonia complex absorbs at about 600 nm (200 kJ/mol).'
			},
			changes: [
				'− spectrum, working and beaker',
				'~ the gap grows along the series',
				'+ the spectrochemical series',
				'+ ligand slider'
			],
			metrics: seriesScene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'l', label: 'Ligand', min: 0, max: 7, step: 1, value: 0 }]
			},
			scene: seriesScene(0).scene,
			live: (v) => seriesScene(Number(v.l))
		},
		{
			short: 'High spin or low spin',
			chapter: 'predict',
			title: 'Spread out, or pair up?',
			body: [
				'$\\ce{Fe^2+}$ has six d electrons. In $\\ce{[Fe(H2O)6]^2+}$ Δ is small, so putting an electron up in $e_g$ costs less than pairing it with another. The electrons spread out: four unpaired, called <b>high spin</b>.',
				'Cyanide splits far more. Now climbing to $e_g$ costs more than pairing up. How many unpaired electrons does $\\ce{[Fe(CN)6]^4-}$ have?'
			],
			revealBody: [
				'<b>None.</b> All six electrons pair up in the three $t_{2g}$ orbitals: <b>low spin</b>. A magnet doesn’t attract it, while it does attract $\\ce{[Fe(H2O)6]^2+}$.',
				'Spin-only moments: $\\sqrt{4 \\times 6} = 4.90$ BM for the water complex, 0 for the cyanide complex.'
			],
			callout: {
				kind: 'warn',
				text: 'Hund’s rule (spread out before pairing) is not absolute. It holds only while Δ is smaller than the <b>pairing energy</b>, the cost of squeezing two electrons into one orbital.'
			},
			changes: [
				'− the series and slider',
				'+ high-spin iron(II) with water',
				'+ iron(II) with cyanide',
				'~ (after you answer) six paired electrons'
			],
			metrics: { lam: '—', delta: 'small vs large', d: 'd⁶', unp: '4 and ?' },
			predict: {
				question: 'Unpaired electrons in $\\ce{[Fe(CN)6]^4-}$…',
				choices: [
					{
						text: '4: Hund’s rule always spreads electrons out',
						hint: 'That is true while Δ is small. With cyanide, climbing to $e_g$ costs more than pairing in $t_{2g}$.'
					},
					{ text: '0', correct: true },
					{
						text: '2',
						hint: 'Count again: three $t_{2g}$ orbitals hold up to six electrons, all paired.'
					}
				]
			},
			scene: { entities: spinScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: spinScene(true) },
							metrics: { lam: '—', delta: 'small vs large', d: 'd⁶', unp: '4 and 0' }
						}
					: {}
		},
		{
			short: 'Tetrahedral splitting',
			chapter: 'insight',
			title: 'Four ligands: upside down and smaller',
			body: [
				'In a tetrahedral complex the four ligands sit between the axes. Now the three orbitals between the axes ($t_2$) are pushed up most, and the pair on the axes ($e$) less: the pattern is <b>upside down</b>.',
				'With only four ligands, none pointing straight at an orbital, the split is small: about $\\tfrac{4}{9}$ of the octahedral Δ. So tetrahedral complexes are almost always high spin, and absorb longer wavelengths.'
			],
			callout: {
				kind: 'concept',
				text: 'Cobalt chloride paper shows the switch: blue tetrahedral $\\ce{[CoCl4]^2-}$ turns pink octahedral $\\ce{[Co(H2O)6]^2+}$ when water reaches it. Cobalt chloride is toxic, so handle the paper with tweezers.'
			},
			changes: ['− the iron complexes', '+ octahedral cobalt(II)', '+ tetrahedral cobalt(II)'],
			metrics: { lam: 'longer', delta: 'Δt ≈ 4/9 Δo', d: 'd⁷', unp: 3 },
			scene: { entities: tetraScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Ligands split the five d orbitals: in an octahedron, $e_g$ goes up by $0.6\\Delta$ and $t_{2g}$ down by $0.4\\Delta$.</li><li>Light whose photons match Δ lifts an electron from $t_{2g}$ to $e_g$; you see the colours <b>not</b> absorbed. $\\ce{[Ti(H2O)6]^3+}$: 498 nm, Δ = 240 kJ/mol.</li><li>The <b>spectrochemical series</b> ranks ligands by Δ; a bigger Δ absorbs shorter wavelengths.</li><li>Small Δ: electrons spread out (<b>high spin</b>). Large Δ: they pair up (<b>low spin</b>).</li><li>Tetrahedral splitting is upside down and only about $\\tfrac{4}{9}$ as big.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: below the d-block sit two long rows where 4f and 5f orbitals fill: the lanthanides and actinides.'
			},
			changes: ['− the cobalt diagrams', '+ the titanium(III) jump', '+ rules card'],
			metrics: { lam: '498 nm', delta: '240 kJ/mol', d: 'd¹', unp: 1 },
			scene: {
				entities: {
					...titanium(false),
					rules: panel(400, 70, 375, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which ligand splits the d orbitals of a metal ion the most (largest Δ)?',
			choices: [
				{ text: '$\\ce{H2O}$' },
				{ text: '$\\ce{Cl-}$' },
				{ text: '$\\ce{CN-}$', correct: true },
				{ text: '$\\ce{NH3}$' }
			],
			explain:
				'In the spectrochemical series cyanide comes last: $\\ce{Cl-} < \\ce{H2O} < \\ce{NH3} < \\ce{CN-}$.'
		},
		{
			kind: 'number',
			question:
				'$\\ce{Co^2+}$ is $d^7$. In $\\ce{[Co(H2O)6]^2+}$, water gives a small Δ. How many unpaired electrons does the ion have?',
			answer: 3,
			explain:
				'Small Δ means high spin: fill all five orbitals singly first ($t_{2g}^3\\,e_g^2$), then pair two in $t_{2g}$: $t_{2g}^5\\,e_g^2$ leaves 3 unpaired.'
		},
		{
			kind: 'choice',
			question:
				'Ammonia replaces water around $\\ce{Cu^2+}$. How does the light the ion absorbs change?',
			choices: [
				{ text: 'it moves to longer wavelengths' },
				{ text: 'it moves to shorter wavelengths', correct: true },
				{ text: 'it doesn’t change: the metal is the same' },
				{ text: 'the ion stops absorbing light' }
			],
			explain:
				'Ammonia gives a bigger Δ than water, so the photon needed has more energy: a shorter wavelength.'
		}
	]
};

export default lesson;
