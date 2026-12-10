import type { Entity } from '@dfs/engine';
import { glass, orbitalBoxes, spectrum } from '@dfs/kit-chem-2d';
import { panel, plot, rect, segment, table, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-modern-chemistry/04-colour-and-light.md
 * h = 6.63e-34 J s, c = 3.00e8 m/s, N_A = 6.02e23 (as in line-spectra).
 * 498 nm: 3.99e-19 J → 240 kJ/mol ([Ti(H2O)6]3+). 600 nm: 3.32e-19 J → 200 kJ/mol.
 * 800 nm: 150 kJ/mol. CdS gap 2.4 eV → 1243/2.4 = 518 nm, "about 520 nm".
 * Silicon 1.12 eV → 1110 nm: absorbs all visible light.
 * The d-orbital splitting is two `orbitalBoxes` rows; liquids are CSS colours.
 */

type Entities = Record<string, Entity>;
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

const COLOURLESS = '#cfdbe3';
const TURQUOISE = '#1ca7b5';
const DEEP_BLUE = '#2b3fbf';
const PURPLE = '#9b3fb5';

// ── step 1 ──────────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		inL: text(170, 60, 'white light in', { size: 16 }),
		inS: spectrum(60, 85, 220, 40, { mode: 'continuous' }),
		inA: segment(285, 105, 345, 105, { width: 3, arrow: 'end' }),
		cu: glass('beaker', 410, 330, {
			w: 120,
			h: 150,
			fill: 0.75,
			liquid: TURQUOISE,
			liquidAlpha: 0.7,
			label: 'copper sulfate solution'
		}),
		outA: segment(480, 105, 540, 105, { width: 3, arrow: 'end', tone: 'blue' }),
		outL: text(650, 60, 'blue-green light out', { size: 16, tone: 'blue' }),
		outS: rect(560, 85, 180, 40, { tone: 'teal', fill: 0.8 }),
		why: text(650, 220, 'Where did the', { size: 19, tone: 'unknown' }),
		why2: text(650, 252, 'other colours go?', { size: 19, tone: 'unknown' })
	};
}

// ── step 2: absorbed → seen ─────────────────────────────────────────────────
interface Pair {
	nm: number;
	absorbed: string;
	seen: string;
	css: string;
}
const PAIRS: Pair[] = [
	{ nm: 420, absorbed: 'violet', seen: 'yellow', css: '#e3c000' },
	{ nm: 470, absorbed: 'blue', seen: 'orange', css: '#ef8a1f' },
	{ nm: 530, absorbed: 'green', seen: 'purple', css: PURPLE },
	{ nm: 580, absorbed: 'yellow', seen: 'blue', css: '#3060d0' },
	{ nm: 610, absorbed: 'orange', seen: 'greenish blue', css: '#2a8fd0' },
	{ nm: 680, absorbed: 'red', seen: 'blue-green', css: TURQUOISE }
];
const SX0 = 100;
const SW = 600;
const nmX = (nm: number) => SX0 + ((nm - 400) / 300) * SW;

function absorb(raw: number) {
	let i = 0;
	PAIRS.forEach((p, k) => {
		if (Math.abs(p.nm - raw) < Math.abs(PAIRS[i]!.nm - raw)) i = k;
	});
	const p = PAIRS[i]!;
	return {
		scene: {
			entities: {
				spec: spectrum(SX0, 80, SW, 46, { mode: 'continuous' }),
				dark: rect(nmX(p.nm - 25), 80, nmX(p.nm + 25) - nmX(p.nm - 25), 46, {
					tone: 'ink',
					fill: 0.85
				}),
				darkL: text(nmX(p.nm), 55, 'absorbed', { size: 15 }),
				specL: text(400, 150, 'white light: 400 nm (violet) to 700 nm (red)', {
					size: 15,
					tone: 'muted'
				}),
				cup: glass('beaker', 200, 390, {
					w: 120,
					h: 150,
					fill: 0.75,
					liquid: p.css,
					liquidAlpha: 0.75,
					label: `absorbs ${p.absorbed} → looks ${p.seen}`
				}),
				pairs: table(
					420,
					175,
					[['absorbed', 'you see'], ...PAIRS.map((q) => [q.absorbed, q.seen])],
					{ colW: [150, 170], rowH: 33, size: 15, highlightRow: i + 1 }
				)
			}
		},
		metrics: { abs: `${p.nm} nm (${p.absorbed})`, seen: p.seen, gap: '?', d: '—' }
	};
}

// ── d-orbital splitting picture ─────────────────────────────────────────────
function split(x: number, t2g: number, eg: number, size = 36, delta = true): Entities {
	const e: Entities = {
		eg: orbitalBoxes(x + size / 2, 160, [''], [2], [eg], { size }),
		t2g: orbitalBoxes(x, 300, [''], [3], [t2g], { size }),
		egL: text(x + 3 * size + 20, 160, '$e_g$', { size: 17, anchor: 'start' }),
		t2gL: text(x + 3 * size + 20, 300, '$t_{2g}$', { size: 17, anchor: 'start' })
	};
	if (delta) {
		e.dA = segment(x - 25, 296, x - 25, 164, { width: 2, arrow: 'both', tone: 'accent' });
		e.dL = text(x - 40, 230, 'Δ', { size: 20, tone: 'accent', anchor: 'end' });
	}
	return e;
}

// ── step 3: titanium(III) ───────────────────────────────────────────────────
function titanium(): Entities {
	return {
		ion: text(170, 60, '$\\ce{[Ti(H2O)6]^3+}$', { size: 20 }),
		...split(110, 1, 0),
		jump: segment(128, 280, 140, 178, { width: 2.5, arrow: 'end', tone: 'result', dashed: true }),
		light: text(170, 385, 'absorbs 498 nm light', { size: 15, tone: 'result' }),
		cup: glass('beaker', 330, 400, {
			w: 70,
			h: 90,
			fill: 0.75,
			liquid: PURPLE,
			liquidAlpha: 0.75
		}),
		work: panel(
			420,
			40,
			360,
			[
				'$E = \\tfrac{hc}{\\lambda}$',
				'$= \\tfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^{8}}{498 \\times 10^{-9}}$',
				'$= 3.99 \\times 10^{-19}$ J per ion',
				'$\\times N_A$: $3.99 \\times 10^{-19} \\times 6.02 \\times 10^{23}$',
				'$\\Delta = 240$ kJ/mol'
			],
			{ title: 'The size of the gap', size: 16, lineH: 44, highlight: 4 }
		)
	};
}

// ── step 4: copper with ammonia ─────────────────────────────────────────────
function ammonia(revealed: boolean) {
	const e: Entities = {
		eq: text(400, 50, '$\\ce{[Cu(H2O)6]^2+ + 4NH3 <=> [Cu(NH3)4(H2O)2]^2+ + 4H2O}$', {
			size: 17,
			w: 760
		}),
		a: glass('beaker', 220, 330, {
			w: 120,
			h: 150,
			fill: 0.75,
			liquid: TURQUOISE,
			liquidAlpha: 0.45,
			label: 'with water: pale blue'
		}),
		aT: text(220, 395, 'absorbs red (~800 nm)', { size: 15, tone: 'muted' }),
		arr: segment(330, 255, 470, 255, { width: 3, arrow: 'end' }),
		arrL: text(400, 230, '+ ammonia', { size: 15 }),
		b: glass('beaker', 580, 330, {
			w: 120,
			h: 150,
			fill: 0.75,
			liquid: revealed ? DEEP_BLUE : COLOURLESS,
			liquidAlpha: revealed ? 0.8 : 0.35,
			label: revealed ? 'with ammonia: deep blue' : 'with ammonia: ?'
		})
	};
	e.bT = text(580, 395, revealed ? 'absorbs orange (~600 nm)' : 'absorbs ?', {
		size: 15,
		tone: revealed ? 'result' : 'unknown'
	});
	return {
		scene: { entities: e },
		metrics: {
			abs: revealed ? '~800 → ~600 nm' : '~800 → ?',
			seen: revealed ? 'pale blue → deep blue' : '?',
			gap: revealed ? '150 → 200 kJ/mol' : '150 → ?',
			d: '$d^9$'
		}
	};
}

// ── step 5: which ions are coloured ─────────────────────────────────────────
interface Ion {
	key: string;
	formula: string;
	d: string;
	t2g: number;
	eg: number;
	verdict: string;
	why: string;
	css: string;
	coloured: boolean;
}
const IONS: Ion[] = [
	{
		key: 'sc',
		formula: '$\\ce{Sc^3+}$',
		d: '$d^0$',
		t2g: 0,
		eg: 0,
		verdict: 'colourless',
		why: 'no d electron to jump',
		css: COLOURLESS,
		coloured: false
	},
	{
		key: 'ti',
		formula: '$\\ce{Ti^3+}$',
		d: '$d^1$',
		t2g: 1,
		eg: 0,
		verdict: 'purple',
		why: 'one electron can jump up',
		css: PURPLE,
		coloured: true
	},
	{
		key: 'cu',
		formula: '$\\ce{Cu^2+}$',
		d: '$d^9$',
		t2g: 6,
		eg: 3,
		verdict: 'blue',
		why: 'one gap left in $e_g$ to jump into',
		css: TURQUOISE,
		coloured: true
	},
	{
		key: 'zn',
		formula: '$\\ce{Zn^2+}$',
		d: '$d^{10}$',
		t2g: 6,
		eg: 4,
		verdict: 'colourless',
		why: 'no empty place to jump into',
		css: COLOURLESS,
		coloured: false
	}
];

function ions(raw: string) {
	const ion = IONS.find((x) => x.key === raw) ?? IONS[1]!;
	return {
		scene: {
			entities: {
				...split(140, ion.t2g, ion.eg),
				ionL: text(200, 60, `${ion.formula} in water: ${ion.d}`, { size: 19 }),
				cup: glass('beaker', 600, 300, {
					w: 120,
					h: 150,
					fill: 0.75,
					liquid: ion.css,
					liquidAlpha: ion.coloured ? 0.75 : 0.35
				}),
				v1: text(600, 345, ion.verdict, { size: 19, tone: ion.coloured ? 'result' : 'muted' }),
				v2: text(600, 385, ion.why, { size: 16 })
			}
		},
		metrics: {
			abs: ion.coloured ? 'some visible light' : 'none',
			seen: ion.verdict,
			gap: '—',
			d: ion.d
		}
	};
}

// ── step 6: three sources of colour ─────────────────────────────────────────
function chain(): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 10; i++) pts.push(330 + 14 * i, i % 2 ? 130 : 160);
	return pts;
}

function sources(): Entities {
	return {
		h1: text(140, 50, 'd-electron jumps', { size: 17 }),
		dEg: orbitalBoxes(105, 120, [''], [2], [0], { size: 34 }),
		dT: orbitalBoxes(88, 190, [''], [3], [3], { size: 34 }),
		dJ: segment(140, 175, 140, 136, { width: 2.5, arrow: 'end', tone: 'result' }),
		c1: text(140, 260, 'ruby: chromium ions', { size: 15 }),
		c1b: text(140, 290, 'copper sulfate: blue', { size: 15 }),
		h2: text(400, 50, 'long chains of C=C', { size: 17 }),
		chain: plot(S, chain(), { tone: 'accent', width: 3 }),
		c2: text(400, 230, 'carrot: absorbs blue', { size: 15 }),
		c2b: text(400, 260, '→ looks orange', { size: 15, tone: 'accent' }),
		c2c: text(400, 300, 'haldi: absorbs violet', { size: 15 }),
		c2d: text(400, 330, '→ looks yellow', { size: 15, tone: 'accent' }),
		h3: text(660, 50, 'band gaps', { size: 17 }),
		bC: rect(600, 95, 120, 30, { tone: 'blue', fill: 0.12 }),
		bV: rect(600, 175, 120, 30, { tone: 'blue', fill: 0.65 }),
		bG: text(735, 150, '2.4 eV', { size: 15, tone: 'error', anchor: 'start' }),
		c3: text(660, 230, 'cadmium sulfide:', { size: 15 }),
		c3b: text(660, 260, 'absorbs below 520 nm', { size: 15 }),
		c3c: text(660, 290, '→ looks yellow', { size: 15, tone: 'accent' }),
		c3d: text(660, 330, 'silicon: absorbs all → dark', { size: 15, tone: 'muted' }),
		rule: text(400, 400, 'Every time: colour seen = white light − the colours absorbed', {
			size: 17,
			tone: 'result'
		})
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
						'$\\ce{[Ti(H2O)6]^3+}$ absorbs 498 nm',
						'$E = \\tfrac{hc}{\\lambda} = 3.99 \\times 10^{-19}$ J',
						'$\\times 6.02 \\times 10^{23} = 2.40 \\times 10^{5}$ J/mol',
						'$\\Delta = 240$ kJ/mol'
					],
					{ title: 'Worked: titanium(III)', size: 16, lineH: 46, highlight: 3 }
				),
				turn: panel(
					410,
					50,
					365,
					revealed
						? [
								'copper–ammonia ion absorbs 600 nm',
								'$E = \\tfrac{hc}{\\lambda} = 3.32 \\times 10^{-19}$ J',
								'$\\times 6.02 \\times 10^{23} = 2.00 \\times 10^{5}$ J/mol',
								'$\\Delta = 200$ kJ/mol'
							]
						: ['copper–ammonia ion absorbs 600 nm', '$\\Delta = ?$ kJ/mol'],
					{ title: 'Your turn: copper–ammonia', size: 16, lineH: 46, highlight: revealed ? 3 : -1 }
				),
				k: text(
					400,
					360,
					'$h = 6.63 \\times 10^{-34}$ J s,  $c = 3.00 \\times 10^{8}$ m/s,  $N_A = 6.02 \\times 10^{23}$',
					{
						size: 15,
						w: 740
					}
				)
			}
		},
		metrics: {
			abs: '600 nm (orange)',
			seen: 'deep blue',
			gap: revealed ? '200 kJ/mol' : '?',
			d: '$d^9$'
		}
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		spec: spectrum(40, 70, 320, 40, { mode: 'continuous' }),
		dark: rect(40 + ((680 - 25 - 400) / 300) * 320, 70, (50 / 300) * 320, 40, {
			tone: 'ink',
			fill: 0.85
		}),
		cup: glass('beaker', 200, 360, {
			w: 120,
			h: 150,
			fill: 0.75,
			liquid: TURQUOISE,
			liquidAlpha: 0.7,
			label: 'absorbs red → blue-green'
		}),
		rules: panel(
			400,
			40,
			380,
			[
				'Seen = white − absorbed',
				'Absorbed photon = a gap: $\\Delta = \\tfrac{hc}{\\lambda}$',
				'Ligands split d orbitals by Δ',
				'Bigger Δ → bluer light absorbed',
				'$d^0$ and $d^{10}$: colourless',
				'Also: C=C chains, band gaps'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'colour-and-light',
	title: 'Why things have colour',
	summary:
		'White light goes into copper sulfate solution and blue-green light comes out. Find out where the other colours went, and why some ions are coloured and others not.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['crystal-field-theory', 'line-spectra'],
	metrics: [
		{ key: 'abs', label: 'Absorbed' },
		{ key: 'seen', label: 'Colour seen' },
		{ key: 'gap', label: 'Energy gap' },
		{ key: 'd', label: 'd electrons' }
	],
	goals: [
		{ text: 'Explain that the colour you see is white light minus the colours absorbed', step: 2 },
		{ text: 'Turn an absorbed wavelength into the size of the gap, in kJ/mol', step: 3 },
		{ text: 'Explain why a ligand with a bigger splitting shifts the colour', step: 4 },
		{ text: 'Explain why $d^0$ and $d^{10}$ ions are colourless', step: 5 }
	],
	steps: [
		{
			short: 'Blue from white',
			chapter: 'problem',
			title: 'White light in, blue-green light out',
			body: [
				'Shine white light through a solution of copper sulfate, the blue crystals sold as neela thotha, and blue-green light comes out the other side. Turmeric looks yellow; a ripe tomato looks red.',
				'White light contains every colour of the rainbow, and the solution makes no light of its own. <b>So where did the other colours go?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Copper sulfate is harmful if swallowed and irritates eyes: handle it with gloves and goggles, and wash your hands afterwards.'
			},
			changes: [
				'+ white light into a beaker',
				'+ copper sulfate solution',
				'+ blue-green light out'
			],
			metrics: { abs: '?', seen: 'blue-green', gap: '?', d: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'What’s left over',
			chapter: 'explore',
			title: 'You see the colours that are not absorbed',
			body: [
				'A substance takes some colours out of white light, <b>absorbing</b> them. The rest pass through or bounce back to your eye. You see what is left.',
				'Remove one colour and the mixture left looks like its “opposite”. Copper sulfate absorbs red, so it looks blue-green. Drag the slider to choose the colour absorbed.'
			],
			callout: {
				kind: 'warn',
				text: 'The colour you see is <b>not</b> the colour absorbed: it is the colour left over. A blue solution is busy absorbing orange and red.'
			},
			changes: [
				'− light beams',
				'+ rainbow with an absorbed band',
				'+ beaker and table of opposite colours',
				'+ slider: colour absorbed'
			],
			metrics: absorb(680).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'lam',
						label: 'Light absorbed (nm)',
						min: 420,
						max: 680,
						value: 680,
						snaps: [420, 470, 530, 580, 610, 680]
					}
				]
			},
			scene: absorb(680).scene,
			live: (v) => absorb(Number(v.lam))
		},
		{
			short: 'Light lifts electrons',
			chapter: 'derive',
			title: 'The light absorbed matches a gap',
			body: [
				'Light is absorbed only when one photon’s energy exactly matches a jump an electron can make. In a transition-metal ion, the ligands split the five d orbitals into a lower set ($t_{2g}$) and a higher set ($e_g$), a gap Δ apart.',
				'$\\ce{[Ti(H2O)6]^3+}$ has one d electron. It absorbs blue-green light at 498 nm, lifting that electron across Δ, so the solution looks purple. Use $E = \\tfrac{hc}{\\lambda}$, then multiply by $N_A$ to get the gap for a mole of ions: <b>240 kJ/mol</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Measuring which colour is absorbed is how chemists measure Δ: the spectrum of a solution is a picture of its energy gaps.'
			},
			changes: [
				'− rainbow, table and slider',
				'+ split d orbitals with an electron jumping',
				'+ working: the gap from 498 nm'
			],
			metrics: { abs: '498 nm (blue-green)', seen: 'purple', gap: '240 kJ/mol', d: '$d^1$' },
			scene: { entities: titanium() }
		},
		{
			short: 'Add ammonia',
			chapter: 'predict',
			title: 'A bigger split: which way does the colour move?',
			body: [
				'Pale blue copper sulfate solution contains $\\ce{[Cu(H2O)6]^2+}$, which absorbs red light (around 800 nm). Add ammonia solution and ammonia replaces four of the water ligands. Ammonia splits the d orbitals <b>more</b> than water, so Δ gets bigger.',
				'Which way does the absorbed light move? (In a school lab this is done with dilute ammonia, goggles and good ventilation.)'
			],
			revealBody: [
				'A bigger gap needs more energetic photons, which have a <b>shorter</b> wavelength. The absorption moves from about 800 nm to about 600 nm, into the orange.',
				'Take orange out of white light and you see a <b>deep blue</b>. The gap grew from about 150 to 200 kJ/mol.'
			],
			callout: {
				kind: 'concept',
				text: 'Bigger Δ → shorter wavelength absorbed. Changing the ligands is how chemists tune the colour of an ion.'
			},
			changes: [
				'− the titanium ion',
				'+ copper ion with water, then with ammonia',
				'~ (after you answer) the deep-blue solution'
			],
			metrics: ammonia(false).metrics,
			predict: {
				question: 'With a bigger gap, the absorbed light…',
				choices: [
					{
						text: 'moves to a longer wavelength, deeper into the red',
						hint: 'Longer wavelengths carry less energy. A bigger gap needs more energy per photon.'
					},
					{ text: 'moves to a shorter wavelength, towards orange', correct: true },
					{
						text: 'stays the same: the copper ion is unchanged',
						hint: 'The copper is the same, but the ligands around it decide Δ, and Δ decides which photon fits.'
					}
				]
			},
			scene: ammonia(false).scene,
			live: ({ revealed }) => ammonia(revealed === true)
		},
		{
			short: 'Colourless ions',
			chapter: 'prove',
			title: 'Why zinc and scandium ions have no colour',
			body: [
				'For a d electron to absorb light, two things are needed: an electron in the lower set, and an <b>empty place</b> in the upper set for it to jump into.',
				'$\\ce{Sc^3+}$ ($d^0$) has no d electron to lift. $\\ce{Zn^2+}$ ($d^{10}$) has every place full. Either way no d jump is possible, no visible light is absorbed, and the solution is colourless. Pick an ion.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why zinc sulfate is white while copper sulfate is blue, though both are salts of neighbouring metals.'
			},
			changes: [
				'− copper beakers',
				'+ split d orbitals for the chosen ion',
				'+ its solution',
				'+ toggle: Sc³⁺, Ti³⁺, Cu²⁺, Zn²⁺'
			],
			metrics: ions('ti').metrics,
			interact: {
				kind: 'toggle',
				key: 'ion',
				label: 'Ion',
				value: 'ti',
				options: [
					{ value: 'sc', label: 'Sc³⁺' },
					{ value: 'ti', label: 'Ti³⁺' },
					{ value: 'cu', label: 'Cu²⁺' },
					{ value: 'zn', label: 'Zn²⁺' }
				]
			},
			scene: ions('ti').scene,
			live: (v) => ions(String(v.ion))
		},
		{
			short: 'Other colours',
			chapter: 'insight',
			title: 'Three ways to absorb light',
			body: [
				'd-electron jumps colour gems and metal salts: a ruby is red because of chromium ions. In carrots and turmeric (haldi), electrons jump along <b>long chains of alternating double bonds</b>; the longer the chain, the smaller the gap.',
				'In solids, light can lift electrons across a <b>band gap</b>. Cadmium sulfide (gap 2.4 eV) absorbs everything bluer than about 520 nm and looks yellow; silicon (1.12 eV) absorbs every visible colour and looks dark.'
			],
			callout: {
				kind: 'tip',
				text: 'Haldi turns red-brown with chuna (an alkali) because the alkali changes the molecule, so it absorbs a different colour. That is why haldi works as an indicator.'
			},
			changes: ['− ion toggle and beaker', '+ d jumps, C=C chains and band gaps side by side'],
			metrics: {
				abs: 'depends on the gap',
				seen: 'white − absorbed',
				gap: 'd split, chain, band',
				d: '—'
			},
			scene: { entities: sources() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The gap in the deep-blue copper–ammonia ion',
			body: [
				'The deep-blue copper–ammonia ion absorbs most strongly at about 600 nm. Follow the worked example to find Δ, in kJ/mol.'
			],
			revealBody: [
				'$E = \\tfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^{8}}{600 \\times 10^{-9}} = 3.32 \\times 10^{-19}$ J per ion.',
				'$3.32 \\times 10^{-19} \\times 6.02 \\times 10^{23} = 2.00 \\times 10^{5}$ J/mol, so <b>Δ ≈ 200 kJ/mol</b>: bigger than about 150 kJ/mol with water, as step 4 said.'
			],
			callout: {
				kind: 'concept',
				text: 'A rough guide: visible light from 700 nm to 400 nm carries about 170 to 300 kJ/mol. Gaps in that range give colour.'
			},
			changes: [
				'− three sources of colour',
				'+ worked example: 498 nm',
				'+ your turn: 600 nm',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Δ is about … kJ/mol.',
				answer: 200,
				tolerance: 2,
				hints: [
					{ values: [240], text: 'That is the titanium example at 498 nm. Use 600 nm.' },
					{
						values: [199563, 199560, 200000],
						text: 'That is in J/mol. Divide by 1000 to get kJ/mol.'
					},
					{
						values: [0.2],
						text: 'Check the units: the answer is in kJ/mol, not MJ/mol.'
					}
				],
				otherHint:
					'Work out $E = hc/\\lambda$ with $\\lambda = 600 \\times 10^{-9}$ m, multiply by $6.02 \\times 10^{23}$, then divide by 1000.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The colour you see is <b>white light minus the colours absorbed</b>: absorb red, see blue-green.</li><li>Light is absorbed only when a photon matches a gap: $\\Delta = \\tfrac{hc}{\\lambda}$, times $N_A$ for kJ/mol.</li><li>Ligands split the d orbitals by Δ. A bigger Δ absorbs shorter wavelengths, so water → ammonia turns copper from pale blue to deep blue.</li><li>$d^0$ and $d^{10}$ ions can’t make a d jump, so they are colourless.</li><li>Long chains of C=C bonds and band gaps in solids make colour the same way.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: from the electrons to the nucleus. Some nuclei are unstable and fling out particles, turning one element into another.'
			},
			changes: ['− worked example', '+ copper sulfate, absorbing red', '+ rules'],
			metrics: {
				abs: 'a gap’s worth',
				seen: 'white − absorbed',
				gap: '$hc/\\lambda$',
				d: '$d^0$, $d^{10}$ colourless'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these ions gives a colourless solution?',
			choices: [
				{ text: '$\\ce{Cu^2+}$ ($d^9$)' },
				{ text: '$\\ce{Ti^3+}$ ($d^1$)' },
				{ text: '$\\ce{Sc^3+}$ ($d^0$)', correct: true },
				{ text: '$\\ce{Cr^3+}$ ($d^3$)' }
			],
			explain: '$\\ce{Sc^3+}$ has no d electron to lift across Δ, so it absorbs no visible light.'
		},
		{
			kind: 'number',
			question:
				'An ion absorbs most strongly at 400 nm. Find Δ in kJ/mol, to the nearest whole number. ($h = 6.63 \\times 10^{-34}$ J s, $c = 3.00 \\times 10^8$ m/s, $N_A = 6.02 \\times 10^{23}$)',
			answer: 299,
			tolerance: 1,
			unit: 'kJ/mol',
			explain:
				'$E = hc/\\lambda = 4.97 \\times 10^{-19}$ J per photon; $\\times N_A = 2.99 \\times 10^5$ J/mol, about 299 kJ/mol.'
		},
		{
			kind: 'choice',
			question:
				'Ligand A splits a metal’s d orbitals more than ligand B. Compared with the B complex, the A complex absorbs light of…',
			choices: [
				{ text: 'a shorter wavelength', correct: true },
				{ text: 'a longer wavelength' },
				{ text: 'the same wavelength, but more strongly' },
				{ text: 'no visible wavelength at all' }
			],
			explain:
				'A bigger Δ needs photons with more energy, and more energetic light has a shorter wavelength.'
		}
	]
};

export default lesson;
