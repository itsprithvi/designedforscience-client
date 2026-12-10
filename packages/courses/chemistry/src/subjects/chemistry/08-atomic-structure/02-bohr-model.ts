import type { Entity, Tone } from '@dfs/engine';
import { spectrum } from '@dfs/kit-chem-2d';
import { circle, counter, panel, plot, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/02-bohr-model.md
 * h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m/s, hc = 1.989 × 10⁻²⁵ J m, N_A = 6.02 × 10²³.
 * r_n = 52.9n² pm; E_n = −2.18 × 10⁻¹⁸/n² J = −21.8, −5.45, −2.42, −1.36, −0.872, −0.606 (× 10⁻¹⁹ J).
 * Drops to n = 2 (rounded levels): 3.03 → 656 nm, 4.09 → 486, 4.58 → 434, 4.84 → 411.
 * 2 → 1: 16.35 → 122 nm; 3 → 1: 19.38 → 103 nm. 2.18 × 10⁻¹⁸ × N_A = 1312 kJ/mol.
 * Rutherford's atom, Bohr's orbits and the energy ladder are built from
 * counters, circles, segments and a plot (no chem-kit entity draws them).
 */

type Entities = Record<string, Entity>;

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

const R = ['', '52.9', '212', '476', '846', '1322', '1904'];
const EN = ['', '−21.8', '−5.45', '−2.42', '−1.36', '−0.872', '−0.606'];

interface Drop {
	from: number;
	dE: string;
	nm: number;
	measured: number;
	name: string;
	tone: Tone;
}
const DROPS: Drop[] = [
	{ from: 3, dE: '3.03', nm: 656, measured: 656, name: 'red light', tone: 'error' },
	{ from: 4, dE: '4.09', nm: 486, measured: 486, name: 'blue-green light', tone: 'teal' },
	{ from: 5, dE: '4.58', nm: 434, measured: 434, name: 'blue light', tone: 'blue' },
	{ from: 6, dE: '4.84', nm: 411, measured: 410, name: 'violet light', tone: 'unknown' }
];

// ── step 1: crowding lines ───────────────────────────────────────────────────
const lineX = (nm: number) => 100 + (nm - 400) * 2;

function crowding(): Entities {
	const gaps: [number, number, string][] = [
		[486, 656, '170 nm'],
		[434, 486, '52 nm'],
		[410, 434, '24 nm']
	];
	const e: Entities = {
		top: text(400, 60, 'hydrogen’s line spectrum', { size: 18 }),
		h: spectrum(100, 140, 600, 70, {
			mode: 'emission',
			lines: [656, 486, 434, 410],
			lineLabels: ['656', '486', '434', '410'],
			tick: 50,
			label: 'hydrogen glowing'
		}),
		why: text(400, 395, 'Why only these, and why closer and closer?', { size: 19, tone: 'unknown' })
	};
	gaps.forEach(([a, b, t], i) => {
		e[`gap${i}`] = segment(lineX(a) + 2, 300, lineX(b) - 2, 300, { width: 2, arrow: 'both' });
		e[`gapL${i}`] = text((lineX(a) + lineX(b)) / 2, 324, t, { size: 14 });
	});
	return e;
}

// ── step 2: Rutherford's atom ────────────────────────────────────────────────
const AX = 220;
const AY = 225;

function spiral(): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 240; i++) {
		const t = i / 240;
		const r = 110 * (1 - t) ** 0.8;
		const th = 6 * Math.PI * t;
		pts.push(AX + r * Math.cos(th), AY - r * Math.sin(th));
	}
	return pts;
}

function planetAtom(revealed: boolean) {
	const e: Entities = {
		nuc: counter(AX, AY, { r: 14, tone: 'error', text: '+' }),
		path: circle(AX, AY, 110, { tone: 'muted', dashed: true }),
		el: counter(AX + 110, AY, { r: 10, tone: 'blue', text: '' }),
		t1: text(590, 110, 'Rutherford’s atom (1911)', { size: 18 })
	};
	if (revealed) {
		e.spiral = plot(S, spiral(), { tone: 'error', width: 2.5 });
		e.t2 = text(590, 180, 'spirals into the nucleus', { size: 16, tone: 'error' });
		e.t3 = text(590, 220, 'in about $10^{-11}$ s', { size: 16 });
		e.t4 = text(590, 290, 'atoms would not last', { size: 18, tone: 'error' });
	} else {
		e.v = segment(AX + 110, AY - 14, AX + 110, AY - 75, { width: 2.5, arrow: 'end', tone: 'blue' });
		e.vL = text(AX + 126, AY - 60, 'v', { size: 16, tone: 'blue' });
		e.f = segment(AX + 96, AY, AX + 36, AY, { width: 2.5, arrow: 'end', tone: 'accent' });
		e.fL = text(AX + 66, AY + 22, 'pull', { size: 15, tone: 'accent' });
		e.t2 = text(590, 180, 'a moving charge that changes direction', { size: 16 });
		e.t3 = text(590, 220, 'gives off light, losing energy', { size: 16 });
		e.t4 = text(590, 290, 'What happens?', { size: 20, tone: 'unknown' });
	}
	return { scene: { entities: e }, metrics: { n: '?', r: '?', E: '?', lam: '?' } };
}

// ── step 3: Bohr's orbits to scale (radius 12n²) ─────────────────────────────
const OX = 230;
const OY = 225;

function orbitsScene(nRaw: number) {
	const n = Math.min(4, Math.max(1, Math.round(nRaw)));
	const e: Entities = { nuc: counter(OX, OY, { r: 6, tone: 'error', text: '' }) };
	for (let k = 1; k <= 4; k++) {
		const r = 12 * k * k;
		const on = k === n;
		e[`o${k}`] = circle(OX, OY, r, {
			tone: on ? 'result' : 'muted',
			alpha: on ? 1 : 0.6
		});
		e[`oL${k}`] = text(OX + r * 0.707 + 10, OY + r * 0.707 + 10, String(k), {
			size: 14,
			tone: on ? 'result' : 'muted'
		});
	}
	const r = 12 * n * n;
	e.el = counter(OX + r * Math.cos(Math.PI / 6), OY - r * Math.sin(Math.PI / 6), {
		r: 7,
		tone: 'blue',
		text: ''
	});
	e.b1 = text(600, 60, 'Bohr’s rules (1913)', { size: 18 });
	e.b2 = text(600, 100, 'only certain orbits are allowed', { size: 16 });
	e.b3 = text(600, 135, 'no light while in an orbit', { size: 16 });
	e.b4 = text(600, 215, `orbit $n = ${n}$`, { size: 20, tone: 'result' });
	e.b5 = text(600, 255, `$r = ${n}^2 \\times 52.9 = ${R[n]}$ pm`, { size: 17 });
	e.scale = text(600, 400, 'drawn to scale', { size: 14, tone: 'muted' });
	return {
		scene: { entities: e },
		metrics: { n: String(n), r: `${R[n]} pm`, E: '?', lam: '?' }
	};
}

// ── energy ladders ───────────────────────────────────────────────────────────
/** Full ladder: 0 at y 50, n = 1 at y 400. */
const fullY = (n: number) => 50 + 350 / (n * n);
/** Zoomed ladder: 0 at y 70, n = 2 at y 395. */
const zoomY = (n: number) => 70 + 1300 / (n * n);

function fullLadder(): Entities {
	const e: Entities = {
		zero: segment(80, 50, 300, 50, { width: 1.5, tone: 'muted', dashed: true }),
		zeroL: text(310, 50, '0 (free)', { size: 14, tone: 'muted', anchor: 'start' }),
		unit: text(190, 425, 'energies in units of $10^{-19}$ J', { size: 14, tone: 'muted' })
	};
	for (let n = 1; n <= 6; n++)
		e[`lv${n}`] = segment(80, fullY(n), 300, fullY(n), { width: n <= 3 ? 2.5 : 1.5 });
	e.lvL1 = text(70, fullY(1), '$n = 1$', { size: 14, anchor: 'end' });
	e.lvL2 = text(70, fullY(2), '$n = 2$', { size: 14, anchor: 'end' });
	e.lvL3 = text(70, fullY(3) + 4, '$n = 3$', { size: 14, anchor: 'end' });
	e.lvL4 = text(70, 64, '4, 5, …', { size: 14, anchor: 'end' });
	e.lvE1 = text(310, fullY(1), '−21.8', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE2 = text(310, fullY(2), '−5.45', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE3 = text(310, fullY(3) + 4, '−2.42', { size: 14, anchor: 'start', tone: 'muted' });
	return e;
}

function zoomLadder(): Entities {
	const e: Entities = {
		zero: segment(100, 70, 320, 70, { width: 1.5, tone: 'muted', dashed: true }),
		zeroL: text(330, 70, '0', { size: 14, tone: 'muted', anchor: 'start' }),
		unit: text(210, 38, 'energies in units of $10^{-19}$ J', { size: 14, tone: 'muted' })
	};
	for (let n = 2; n <= 6; n++) e[`lv${n}`] = segment(100, zoomY(n), 320, zoomY(n), { width: 2.5 });
	e.lvL2 = text(90, zoomY(2), '$n = 2$', { size: 14, anchor: 'end' });
	e.lvL3 = text(90, zoomY(3), '$n = 3$', { size: 14, anchor: 'end' });
	e.lvL4 = text(90, zoomY(4), '$n = 4$', { size: 14, anchor: 'end' });
	e.lvL5 = text(90, (zoomY(5) + zoomY(6)) / 2, '5, 6', { size: 14, anchor: 'end' });
	e.lvE2 = text(330, zoomY(2), '−5.45', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE3 = text(330, zoomY(3), '−2.42', { size: 14, anchor: 'start', tone: 'muted' });
	e.lvE4 = text(330, zoomY(4), '−1.36', { size: 14, anchor: 'start', tone: 'muted' });
	return e;
}

function dropArrows(chosen: number | 'all'): Entities {
	const e: Entities = {};
	DROPS.forEach((d, i) => {
		const on = chosen === 'all' || chosen === d.from;
		const x = 150 + 45 * i;
		e[`dr${i}`] = segment(x, zoomY(d.from) + 3, x, zoomY(2) - 3, {
			width: on ? 3.5 : 2,
			arrow: 'end',
			tone: on ? d.tone : 'muted',
			alpha: on ? 1 : 0.35
		});
	});
	return e;
}

// ── step 4: the energy levels ────────────────────────────────────────────────
function levels(): Entities {
	return {
		...fullLadder(),
		work: panel(
			400,
			40,
			380,
			[
				'$E_n = -\\tfrac{2.18 \\times 10^{-18}}{n^2}$ J',
				'$E_1 = -2.18 \\times 10^{-18}$ J',
				'$E_2 = -5.45 \\times 10^{-19}$ J',
				'$E_3 = -2.42 \\times 10^{-19}$ J',
				'0 = the electron pulled free',
				'per mole: $2.18 \\times 10^{-18} \\times N_A = 1312$ kJ'
			],
			{ title: 'Bohr’s energy levels', size: 16, lineH: 46, highlight: 0 }
		)
	};
}

// ── step 5: jumps ────────────────────────────────────────────────────────────
function jumps(fromRaw: number) {
	const from = Math.min(6, Math.max(3, Math.round(fromRaw)));
	const d = DROPS.find((x) => x.from === from)!;
	return {
		scene: {
			entities: {
				...zoomLadder(),
				...dropArrows(from),
				j1: text(590, 60, `${from} → 2`, { size: 24, tone: d.tone }),
				j2: text(590, 105, `$\\Delta E = ${d.dE} \\times 10^{-19}$ J`, { size: 17 }),
				j3: text(590, 150, `$\\lambda = \\tfrac{hc}{\\Delta E} = ${d.nm}$ nm`, { size: 17 }),
				j4: text(590, 195, d.name, { size: 17, tone: d.tone }),
				j5: text(590, 230, `measured: ${d.measured} nm`, { size: 15, tone: 'muted' }),
				strip: spectrum(420, 280, 340, 50, {
					mode: 'emission',
					lines: [d.nm],
					lineLabels: [String(d.nm)],
					label: 'hydrogen, 400–700 nm'
				})
			}
		},
		metrics: {
			n: `${from} → 2`,
			r: `${R[from]} → 212 pm`,
			E: `${EN[from]} → −5.45 × 10⁻¹⁹ J`,
			lam: `${d.nm} nm`
		}
	};
}

// ── step 6: down to the bottom ───────────────────────────────────────────────
function bottom(revealed: boolean) {
	const e: Entities = {
		...fullLadder(),
		d32: segment(150, fullY(3) + 3, 150, fullY(2) - 3, { width: 3.5, arrow: 'end', tone: 'error' }),
		d21: segment(240, fullY(2) + 3, 240, fullY(1) - 3, {
			width: 3.5,
			arrow: 'end',
			tone: revealed ? 'unknown' : 'muted'
		}),
		r1: text(590, 120, '3 → 2: $3.03 \\times 10^{-19}$ J', { size: 18, tone: 'error' }),
		r2: text(590, 155, 'red light, 656 nm', { size: 16 })
	};
	if (revealed) {
		e.r3 = text(590, 245, '2 → 1: $16.4 \\times 10^{-19}$ J', { size: 18, tone: 'unknown' });
		e.r4 = text(590, 280, 'ultraviolet, 122 nm', { size: 16 });
		e.r5 = text(590, 330, 'over 5 times the energy', { size: 16, tone: 'unknown' });
	} else {
		e.q = text(262, 270, '?', { size: 22, tone: 'unknown' });
		e.r3 = text(590, 245, '2 → 1: ?', { size: 18, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: {
			n: '2 → 1',
			r: '212 → 52.9 pm',
			E: '−5.45 → −21.8 × 10⁻¹⁹ J',
			lam: revealed ? '122 nm' : '?'
		}
	};
}

// ── step 7: your turn ────────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					40,
					365,
					[
						'$\\Delta E = -0.872 - (-5.45)$',
						'$= 4.58 \\times 10^{-19}$ J',
						'$\\lambda = \\tfrac{hc}{\\Delta E} = \\tfrac{1.989 \\times 10^{-25}}{4.58 \\times 10^{-19}}$',
						'$= 4.34 \\times 10^{-7}$ m $= 434$ nm'
					],
					{ title: 'Worked: 5 → 2', size: 16, lineH: 44, highlight: 3 }
				),
				turn: panel(
					410,
					40,
					365,
					revealed
						? [
								'$\\Delta E = -2.42 - (-21.8)$',
								'$= 1.94 \\times 10^{-18}$ J',
								'$\\lambda = \\tfrac{1.989 \\times 10^{-25}}{1.94 \\times 10^{-18}}$',
								'$= 1.03 \\times 10^{-7}$ m $= 103$ nm'
							]
						: ['$\\Delta E = ?$', '$\\lambda = ?$'],
					{ title: 'Your turn: 3 → 1', size: 16, lineH: 44, highlight: revealed ? 3 : -1 }
				),
				k1: text(
					400,
					360,
					'levels (× $10^{-19}$ J):  $E_1 = -21.8$,  $E_2 = -5.45$,  $E_3 = -2.42$,  $E_5 = -0.872$',
					{ size: 15, w: 740 }
				),
				k2: text(400, 400, '$hc = 1.989 \\times 10^{-25}$ J m', { size: 15 })
			}
		},
		metrics: {
			n: '3 → 1',
			r: '476 → 52.9 pm',
			E: '−2.42 → −21.8 × 10⁻¹⁹ J',
			lam: revealed ? '103 nm' : '?'
		}
	};
}

// ── step 8: recap ────────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...zoomLadder(),
		...dropArrows('all'),
		rules: panel(
			440,
			50,
			335,
			[
				'Allowed orbits: $r_n = 52.9n^2$ pm',
				'$E_n = -\\tfrac{2.18 \\times 10^{-18}}{n^2}$ J',
				'0 = electron free',
				'Photon: $\\tfrac{hc}{\\lambda} = E_{upper} - E_{lower}$',
				'Drops to $n = 2$: visible',
				'Drops to $n = 1$: ultraviolet'
			],
			{ title: 'Rules', size: 16, lineH: 46 }
		)
	};
}

const lesson: LessonInput = {
	id: 'bohr-model',
	title: 'Bohr’s atom: energy levels',
	summary:
		'Hydrogen’s four lines crowd closer and closer together, and a planet-like atom should collapse. Bohr’s energy levels explain both, and predict every line.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['line-spectra'],
	metrics: [
		{ key: 'n', label: 'Level' },
		{ key: 'r', label: 'Orbit radius' },
		{ key: 'E', label: 'Energy' },
		{ key: 'lam', label: 'Photon' }
	],
	goals: [
		{
			text: 'Explain why a planet-like atom, with an electron circling like a planet, should collapse',
			step: 2
		},
		{ text: 'State Bohr’s rules and find the radius of each orbit, $r_n = 52.9n^2$ pm', step: 3 },
		{
			text: 'Find the energy of each level, $E_n = -\\tfrac{2.18 \\times 10^{-18}}{n^2}$ J, and say why it is negative',
			step: 4
		},
		{
			text: 'Find the wavelength of the photon given out when the electron drops between levels',
			step: 7
		}
	],
	steps: [
		{
			short: 'Crowding lines',
			chapter: 'problem',
			title: 'Why do hydrogen’s lines crowd together?',
			body: [
				'In “Fingerprints of light” you saw that hydrogen glows in four sharp lines: 656, 486, 434 and 410 nm. Look at the gaps between them: 170 nm, then 52 nm, then 24 nm. The lines <b>crowd closer and closer</b> towards the violet end.',
				'In 1885 a Swiss teacher, Johann Balmer, found a formula that fits all four lines. But nobody knew why it worked. <b>What inside the atom makes this pattern?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Each line is photons of one energy, given out when the electron drops from one energy level to a lower one.'
			},
			changes: ['+ hydrogen’s four lines', '+ the gaps between them'],
			metrics: { n: '?', r: '?', E: '?', lam: '656, 486, 434, 410 nm' },
			scene: { entities: crowding() }
		},
		{
			short: 'A planet atom?',
			chapter: 'predict',
			title: 'What should happen to a circling electron?',
			body: [
				'Rutherford found a tiny positive nucleus with electrons around it. The simplest picture: the electron circles the nucleus like a planet round the Sun, held by the pull between opposite charges.',
				'But a charged particle that keeps changing direction gives off light, and light carries energy away. What should happen to the circling electron?'
			],
			revealBody: [
				'The electron should lose energy all the time and <b>spiral into the nucleus</b>, in about $10^{-11}$ s, giving out a smear of every colour as it goes.',
				'Real atoms last for ever and give sharp lines. The planet picture must be wrong.'
			],
			changes: [
				'− hydrogen’s spectrum',
				'+ Rutherford’s atom with the electron’s speed and pull',
				'~ (after you answer) the electron spirals in'
			],
			metrics: planetAtom(false).metrics,
			predict: {
				question: 'The circling electron gives off light, so it…',
				choices: [
					{
						text: 'circles for ever, like the Moon round Earth',
						hint: 'The Moon has no charge and gives off no light. The electron does, so it keeps losing energy.'
					},
					{ text: 'spirals into the nucleus in a split second', correct: true },
					{
						text: 'flies away from the nucleus',
						hint: 'Losing energy makes it fall inwards, not fly away.'
					},
					{
						text: 'gives out four sharp lines and stays put',
						hint: 'Giving off light means losing energy, so it can’t stay put. Its colour would change smoothly as it fell: a smear, not lines.'
					}
				]
			},
			scene: planetAtom(false).scene,
			live: ({ revealed }) => planetAtom(revealed === true)
		},
		{
			short: 'Allowed orbits',
			chapter: 'explore',
			title: 'Bohr’s rule: only certain orbits',
			body: [
				'In 1913 Niels Bohr made two bold rules. The electron can move only in <b>certain orbits</b>, numbered $n = 1, 2, 3, \\ldots$ outwards. And while it stays in one, it gives off <b>no light</b>, so it doesn’t spiral in.',
				'Each orbit has its own size: $r_n = 52.9n^2$ pm. Orbit 2 is 4 times as wide as orbit 1; orbit 3 is 9 times. Drag the slider to move the electron between orbits.'
			],
			callout: {
				kind: 'concept',
				text: 'The whole number $n$ is the <b>principal quantum number</b>. It numbers the shells you met in “Electrons in shells”: $n = 1$ is the first shell. 1 pm (picometre) is $10^{-12}$ m.'
			},
			changes: [
				'− spiral, arrows and Rutherford labels',
				'+ orbits 1 to 4 to scale',
				'+ Bohr’s rules',
				'+ slider: orbit n'
			],
			metrics: orbitsScene(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Orbit n', min: 1, max: 4, step: 1, value: 2 }]
			},
			scene: orbitsScene(2).scene,
			live: (v) => orbitsScene(Number(v.n))
		},
		{
			short: 'Energy levels',
			chapter: 'derive',
			title: 'The energy of each level',
			body: [
				'Bohr worked out the energy of the electron in each orbit: <b>$E_n = -\\tfrac{2.18 \\times 10^{-18}}{n^2}$ J</b>. So $E_1 = -2.18 \\times 10^{-18}$ J, $E_2$ is a quarter of that, $E_3$ a ninth. The levels crowd together as $n$ grows.',
				'Why negative? Zero is chosen as the energy of an electron pulled right away from the nucleus. A trapped electron has less energy than a free one, so its energy is <b>below zero</b>. To free it from $n = 1$ you must give it $2.18 \\times 10^{-18}$ J.'
			],
			callout: {
				kind: 'insight',
				text: 'For a mole of hydrogen atoms that is $2.18 \\times 10^{-18} \\times 6.02 \\times 10^{23} = 1312$ kJ: exactly hydrogen’s measured ionisation energy, 1312 kJ/mol.'
			},
			changes: ['− orbits', '+ energy ladder to scale', '+ working: the energy levels'],
			metrics: { n: '1', r: '52.9 pm', E: '−2.18 × 10⁻¹⁸ J', lam: '?' },
			scene: { entities: levels() }
		},
		{
			short: 'Jumps make light',
			chapter: 'explore',
			title: 'Drop a level, give out a photon',
			body: [
				'Bohr’s second idea: the electron can <b>jump</b> from a higher level to a lower one. The energy it loses leaves as one photon, $\\Delta E = E_{upper} - E_{lower}$, with wavelength $\\lambda = \\tfrac{hc}{\\Delta E}$.',
				'Drag the slider to choose the starting level, and drop to $n = 2$. The four drops give exactly hydrogen’s four lines. The higher levels crowd together, so the lines crowd together too.'
			],
			callout: {
				kind: 'tip',
				text: 'Divide $\\Delta E$ by $hc$ and you get Rydberg’s formula: $\\tfrac{1}{\\lambda} = R_H \\left(\\tfrac{1}{n_1^2} - \\tfrac{1}{n_2^2}\\right)$, with $R_H = 1.097 \\times 10^7$ m⁻¹. It is Balmer’s pattern, now explained.'
			},
			changes: [
				'~ ladder zooms in on levels 2 to 6',
				'+ four drops to level 2',
				'+ the photon’s working',
				'+ spectrum line',
				'+ slider: starting level'
			],
			metrics: jumps(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'from', label: 'Starting level', min: 3, max: 6, step: 1, value: 3 }]
			},
			scene: jumps(3).scene,
			live: (v) => jumps(Number(v.from))
		},
		{
			short: 'Down to the bottom',
			chapter: 'predict',
			title: 'From $n = 2$ down to $n = 1$',
			body: [
				'A drop from $n = 3$ to $n = 2$ gives red light. Now the electron drops from $n = 2$ to $n = 1$: again one level down. What comes out?'
			],
			revealBody: [
				'$\\Delta E = -5.45 - (-21.8) = 16.35 \\times 10^{-19}$ J, over 5 times as much, so $\\lambda = \\tfrac{hc}{\\Delta E} = 122$ nm: <b>ultraviolet</b>, which you can’t see.',
				'Drops to $n = 1$ are all ultraviolet (the Lyman series). Drops to $n = 2$ are the visible lines (the Balmer series), and drops to $n = 3$ are infrared (the Paschen series).'
			],
			callout: {
				kind: 'warn',
				text: 'The levels are <b>not evenly spaced</b>. Don’t count levels: the size of the energy gap decides the colour, and the biggest gap is at the bottom.'
			},
			changes: ['− spectrum and slider', '~ ladder shows n = 1 again', '+ drops 3 → 2 and 2 → 1'],
			metrics: bottom(false).metrics,
			predict: {
				question: 'Dropping from n = 2 to n = 1 gives…',
				choices: [
					{
						text: 'red light again: it is also a one-level drop',
						hint: 'The levels are not evenly spaced. The gap from 2 to 1 is over 5 times the gap from 3 to 2.'
					},
					{ text: 'ultraviolet you can’t see', correct: true },
					{
						text: 'infrared: the bottom level is the weakest',
						hint: 'The bottom gap is the biggest, so its photon has the most energy and the shortest wavelength.'
					}
				]
			},
			scene: bottom(false).scene,
			live: ({ revealed }) => bottom(revealed === true)
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The photon from 3 → 1',
			body: [
				'On the left is the working for the drop from $n = 5$ to $n = 2$. Follow the same steps for a drop from $n = 3$ all the way to $n = 1$. What is the photon’s wavelength, in nm?'
			],
			revealBody: [
				'$\\Delta E = -2.42 - (-21.8) = 19.38 \\times 10^{-19}$ J $= 1.94 \\times 10^{-18}$ J, so $\\lambda = \\tfrac{1.989 \\times 10^{-25}}{1.94 \\times 10^{-18}} = 1.03 \\times 10^{-7}$ m $= 103$ nm, in the ultraviolet. The measured line is at 103 nm too.'
			],
			callout: {
				kind: 'concept',
				text: 'Bohr’s model works for hydrogen and other one-electron particles such as $\\ce{He+}$, but not for atoms with more electrons. Later lessons keep his energy levels and replace the orbits with clouds called orbitals.'
			},
			changes: [
				'− ladder',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The photon’s wavelength is … nm.',
				answer: 103,
				tolerance: 1,
				hints: [
					{
						values: [656],
						text: 'That is the drop to $n = 2$. This time the electron falls all the way to $n = 1$.'
					},
					{ values: [82], text: 'Subtract the energies: $-2.42 - (-21.8) = 19.38$, not 24.22.' },
					{
						values: [91],
						text: 'That is the photon that frees the electron completely. Use the $n = 3$ level, $-2.42 \\times 10^{-19}$ J.'
					}
				],
				otherHint:
					'Find $\\Delta E = E_3 - E_1$ in joules, then $\\lambda = hc/\\Delta E$, and change metres to nm.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A planet-like atom would collapse. Bohr: the electron stays only in <b>allowed orbits</b>, and gives off no light while in one.</li><li>The orbits have radii $r_n = 52.9n^2$ pm, for $n = 1, 2, 3, \\ldots$</li><li>Their energies are <b>$E_n = -\\tfrac{2.18 \\times 10^{-18}}{n^2}$ J</b>, negative because zero is a free electron.</li><li>A drop between levels gives one photon: $\\tfrac{hc}{\\lambda} = E_{upper} - E_{lower}$.</li><li>Drops to $n = 2$ give the four visible lines; drops to $n = 1$ give ultraviolet.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why only these orbits? Because the electron is also a wave.'
			},
			changes: ['− panels', '+ ladder with the four visible drops', '+ rules'],
			metrics: {
				n: '3, 4, 5, 6 → 2',
				r: '52.9n² pm',
				E: '−2.18 × 10⁻¹⁸/n² J',
				lam: '656, 486, 434, 411 nm'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'How much energy removes the electron completely from a hydrogen atom in $n = 1$? Give the answer as … $\\times 10^{-18}$ J.',
			answer: 2.18,
			tolerance: 0.01,
			unit: '× 10⁻¹⁸ J',
			explain:
				'The electron goes from $E_1 = -2.18 \\times 10^{-18}$ J up to 0 (free), so it needs $2.18 \\times 10^{-18}$ J.'
		},
		{
			kind: 'choice',
			question: 'Using $r_n = 52.9n^2$ pm, the radius of the $n = 2$ orbit is…',
			choices: [{ text: '105.8 pm' }, { text: '211.6 pm', correct: true }, { text: '52.9 pm' }],
			explain:
				'$n^2 = 4$, so $r_2 = 52.9 \\times 4 = 211.6$ pm. Doubling $n$ makes the orbit four times wider.'
		},
		{
			kind: 'choice',
			question: 'Which electron drop in hydrogen gives visible light?',
			choices: [
				{ text: '$n = 2$ to $n = 1$' },
				{ text: '$n = 4$ to $n = 1$' },
				{ text: '$n = 3$ to $n = 2$', correct: true }
			],
			explain:
				'Drops that end on $n = 2$ give the visible lines; drops to $n = 1$ are bigger and give ultraviolet.'
		}
	]
};

export default lesson;
