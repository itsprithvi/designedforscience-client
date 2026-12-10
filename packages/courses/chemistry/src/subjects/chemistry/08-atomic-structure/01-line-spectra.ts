import type { Entity, Tone } from '@dfs/engine';
import { burner, spectrum } from '@dfs/kit-chem-2d';
import { panel, plot, polygon, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/01-line-spectra.md
 * c = 3.00 × 10⁸ m/s, h = 6.63 × 10⁻³⁴ J s, hc = 1.989 × 10⁻²⁵ J m, N_A = 6.02 × 10²³.
 * 589 nm: f = 5.09 × 10¹⁴ Hz, E = 3.38 × 10⁻¹⁹ J (203 kJ/mol).
 * 656 nm: 3.03 × 10⁻¹⁹ J; 486: 4.09; 434: 4.58; 410: 4.85 (× 10⁻¹⁹ J).
 * 671 nm: f = 4.47 × 10¹⁴ Hz, E = 2.96 × 10⁻¹⁹ J (178 kJ/mol).
 * Coloured flames are polygons (the kit's burner flame is only blue or yellow);
 * a colour swatch is a spectrum strip 1 nm wide.
 */

type Entities = Record<string, Entity>;

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

const C = 3.0e8;

const SUP: Record<string, string> = {
	'0': '⁰',
	'1': '¹',
	'2': '²',
	'3': '³',
	'4': '⁴',
	'5': '⁵',
	'6': '⁶',
	'7': '⁷',
	'8': '⁸',
	'9': '⁹',
	'-': '⁻'
};

/** Mantissa (2 dp) and power of ten of x. */
function split(x: number): [string, number] {
	let p = Math.floor(Math.log10(x));
	let m = x / 10 ** p;
	if (Number(m.toFixed(2)) >= 10) {
		p += 1;
		m /= 10;
	}
	return [m.toFixed(2), p];
}
/** "5.09 × 10¹⁴" for the metrics. */
function sci(x: number): string {
	const [m, p] = split(x);
	return `${m} × 10${[...String(p)].map((ch) => SUP[ch] ?? ch).join('')}`;
}
/** "5.09 \times 10^{14}" for KaTeX. */
function sciTex(x: number): string {
	const [m, p] = split(x);
	return `${m} \\times 10^{${p}}`;
}

/** Colour name and tone of light of this wavelength (nm). */
function colourOf(nm: number): { name: string; tone: Tone } {
	if (nm < 450) return { name: 'violet', tone: 'unknown' };
	if (nm < 495) return { name: 'blue', tone: 'blue' };
	if (nm < 570) return { name: 'green', tone: 'result' };
	if (nm < 590) return { name: 'yellow', tone: 'given' };
	if (nm < 620) return { name: 'orange', tone: 'accent' };
	return { name: 'red', tone: 'error' };
}

// ── step 1: flames and a street lamp ─────────────────────────────────────────
function flame(x: number): number[] {
	return [x - 16, 240, x - 19, 200, x - 9, 165, x, 140, x + 9, 165, x + 19, 200, x + 16, 240];
}

function puzzle(): Entities {
	const e: Entities = {};
	const F: [number, string, Tone][] = [
		[80, 'lithium', 'error'],
		[190, 'sodium', 'given'],
		[300, 'copper', 'result']
	];
	F.forEach(([x, name, tone], i) => {
		e[`bn${i}`] = burner('bunsen', x, 330, { flame: 0, label: name });
		e[`fl${i}`] = polygon(flame(x), { tone, fill: 0.75 });
	});
	e.bulb = spectrum(420, 90, 340, 50, { mode: 'continuous', label: 'a filament bulb' });
	e.lamp = spectrum(420, 210, 340, 50, {
		mode: 'emission',
		lines: [589],
		lineLabels: ['589'],
		tick: 100,
		label: 'a sodium street lamp'
	});
	e.why = text(590, 385, 'Why one colour for each element?', { size: 19, tone: 'unknown' });
	return e;
}

// ── step 2: fingerprints ─────────────────────────────────────────────────────
interface Element {
	name: string;
	lines: number[];
	labels: string[];
}
const ELS: Record<string, Element> = {
	hydrogen: { name: 'hydrogen', lines: [656, 486, 434, 410], labels: ['656', '486', '434', '410'] },
	helium: {
		name: 'helium',
		lines: [668, 588, 502, 492, 471, 447],
		labels: ['668', '588', '502', '', '471', '447']
	},
	lithium: { name: 'lithium', lines: [671, 610, 460], labels: ['671', '610', '460'] },
	sodium: { name: 'sodium', lines: [589], labels: ['589'] }
};

function fingerprints(key: string) {
	const el = ELS[key] ?? ELS.hydrogen!;
	return {
		scene: {
			entities: {
				bulb: spectrum(120, 60, 560, 40, {
					mode: 'continuous',
					label: 'a filament bulb: every colour'
				}),
				lamp: spectrum(120, 200, 560, 70, {
					mode: 'emission',
					lines: el.lines,
					lineLabels: el.labels,
					tick: 50,
					label: `${el.name} glowing`
				}),
				same: text(400, 375, 'the same lines, from any sample, anywhere in the universe', {
					size: 16,
					tone: 'muted'
				})
			}
		},
		metrics: { el: el.name, lam: `${el.lines.join(', ')} nm`, f: '?', E: '?' }
	};
}

// ── step 3: the wave ─────────────────────────────────────────────────────────
const WY = 110;

function waveScene(nmRaw: number) {
	const nm = Math.min(700, Math.max(400, Math.round(nmRaw)));
	const lp = nm * 0.25;
	const pts: number[] = [];
	for (let x = 60; x <= 740; x += 2) pts.push(x, WY - 40 * Math.sin((2 * Math.PI * (x - 60)) / lp));
	const col = colourOf(nm);
	const f = C / (nm * 1e-9);
	const a = 60 + lp / 4;
	return {
		scene: {
			entities: {
				wave: plot(S, pts, { tone: col.tone, width: 3 }),
				lamArrow: segment(a, 170, a + lp, 170, { width: 2, arrow: 'both' }),
				lamL: text(a + lp / 2, 192, `$\\lambda = ${nm}$ nm`, { size: 16 }),
				work: panel(
					40,
					222,
					460,
					[
						'$c = f\\lambda$',
						`$f = \\tfrac{c}{\\lambda} = \\tfrac{3.00 \\times 10^{8}}{${nm} \\times 10^{-9}}$`,
						`$f = ${sciTex(f)}$ Hz`
					],
					{ title: 'Speed = frequency × wavelength', size: 17, lineH: 42, highlight: 2 }
				),
				swatch: spectrum(570, 250, 170, 80, {
					mode: 'continuous',
					min: nm,
					max: nm + 1,
					label: col.name
				})
			}
		},
		metrics: { el: nm === 589 ? 'sodium' : '—', lam: `${nm} nm`, f: `${sci(f)} Hz`, E: '?' }
	};
}

// ── step 4: red or violet? ───────────────────────────────────────────────────
function packet(cx: number, nm: number): number[] {
	const lp = nm * 0.2;
	const pts: number[] = [];
	for (let x = cx - 150; x <= cx + 150; x += 2) {
		const u = x - cx;
		pts.push(x, 120 - 45 * Math.sin((2 * Math.PI * u) / lp) * Math.exp(-((u / 80) ** 2)));
	}
	return pts;
}

function photons(revealed: boolean) {
	const e: Entities = {
		red: plot(S, packet(200, 656), { tone: 'error', width: 3 }),
		vio: plot(S, packet(600, 410), { tone: 'unknown', width: 3 }),
		redL: text(200, 205, 'hydrogen red, 656 nm', { size: 16, tone: 'error' }),
		vioL: text(600, 205, 'hydrogen violet, 410 nm', { size: 16, tone: 'unknown' }),
		redE: text(200, 240, revealed ? '$E = 3.03 \\times 10^{-19}$ J' : '$E = ?$', { size: 16 }),
		vioE: text(600, 240, revealed ? '$E = 4.85 \\times 10^{-19}$ J' : '$E = ?$', {
			size: 16,
			tone: revealed ? 'unknown' : 'ink'
		}),
		rule: text(400, 300, '$E = hf = \\tfrac{hc}{\\lambda}$', { size: 22 }),
		hval: text(400, 350, '$h = 6.63 \\times 10^{-34}$ J s', { size: 16, tone: 'muted' })
	};
	if (revealed)
		e.ans = text(400, 395, 'violet: 1.6 times the energy', { size: 18, tone: 'unknown' });
	return {
		scene: { entities: e },
		metrics: {
			el: 'hydrogen',
			lam: '656 and 410 nm',
			f: '?',
			E: revealed ? '3.03 and 4.85 × 10⁻¹⁹ J' : '?'
		}
	};
}

// ── step 5: hydrogen's levels (drawn to scale: y = 70 + 1300/n²) ─────────────
const levY = (n: number) => 70 + 1300 / (n * n);
const DROPS: [number, Tone][] = [
	[3, 'error'],
	[4, 'teal'],
	[5, 'blue'],
	[6, 'unknown']
];

function ladder(): Entities {
	const e: Entities = {
		ladT: text(210, 45, 'hydrogen’s energy levels', { size: 16 }),
		scaleL: text(210, 422, 'drawn to scale', { size: 14, tone: 'muted' })
	};
	for (let n = 2; n <= 6; n++) e[`lv${n}`] = segment(100, levY(n), 320, levY(n), { width: 2.5 });
	e.lvL2 = text(90, levY(2), 'level 2', { size: 14, anchor: 'end' });
	e.lvL3 = text(90, levY(3), 'level 3', { size: 14, anchor: 'end' });
	e.lvL4 = text(90, levY(4), 'level 4', { size: 14, anchor: 'end' });
	e.lvL5 = text(90, (levY(5) + levY(6)) / 2, '5, 6', { size: 14, anchor: 'end' });
	DROPS.forEach(([n, tone], i) => {
		const x = 150 + 45 * i;
		e[`dr${i}`] = segment(x, levY(n) + 3, x, levY(2) - 3, { width: 3, arrow: 'end', tone });
	});
	return e;
}

// ── step 6: dark lines ───────────────────────────────────────────────────────
const SUN = [656, 589, 518, 486, 434, 410];
const sunX = (nm: number) => 120 + ((nm - 400) / 300) * 560;

function darkLines(): Entities {
	return {
		na: spectrum(120, 70, 560, 50, {
			mode: 'emission',
			lines: [589],
			lineLabels: ['589'],
			label: 'sodium glowing'
		}),
		sun: spectrum(120, 210, 560, 60, {
			mode: 'absorption',
			lines: SUN,
			lineLabels: SUN.map(String),
			tick: 50,
			label: 'sunlight'
		}),
		link: segment(sunX(589), 124, sunX(589), 182, { width: 2, dashed: true, tone: 'given' }),
		who: text(400, 385, 'the dark lines: hydrogen, sodium, magnesium', { size: 16, tone: 'muted' })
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
						'$f = \\tfrac{c}{\\lambda} = \\tfrac{3.00 \\times 10^{8}}{589 \\times 10^{-9}}$',
						'$= 5.09 \\times 10^{14}$ Hz',
						'$E = hf$',
						'$= 6.63 \\times 10^{-34} \\times 5.09 \\times 10^{14}$',
						'$= 3.38 \\times 10^{-19}$ J'
					],
					{ title: 'Worked: sodium, 589 nm', size: 16, lineH: 44, highlight: 4 }
				),
				turn: panel(
					410,
					40,
					365,
					revealed
						? [
								'$f = \\tfrac{3.00 \\times 10^{8}}{671 \\times 10^{-9}}$',
								'$= 4.47 \\times 10^{14}$ Hz',
								'$E = hf$',
								'$= 6.63 \\times 10^{-34} \\times 4.47 \\times 10^{14}$',
								'$= 2.96 \\times 10^{-19}$ J'
							]
						: ['$f = ?$', '$E = ?$'],
					{
						title: 'Your turn: lithium, 671 nm',
						size: 16,
						lineH: 44,
						highlight: revealed ? 4 : -1
					}
				),
				k: text(400, 395, '$c = 3.00 \\times 10^{8}$ m/s,   $h = 6.63 \\times 10^{-34}$ J s', {
					size: 16,
					w: 600
				})
			}
		},
		metrics: {
			el: 'lithium',
			lam: '671 nm',
			f: revealed ? '4.47 × 10¹⁴ Hz' : '?',
			E: revealed ? '2.96 × 10⁻¹⁹ J' : '?'
		}
	};
}

// ── step 8: recap ────────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		lamp: spectrum(120, 55, 560, 50, {
			mode: 'emission',
			lines: ELS.hydrogen!.lines,
			lineLabels: ELS.hydrogen!.labels,
			label: 'hydrogen glowing'
		}),
		rules: panel(
			120,
			160,
			560,
			[
				'Each element: its own sharp lines',
				'$c = f\\lambda$',
				'$E = hf = \\tfrac{hc}{\\lambda}$',
				'One line = one energy gap',
				'Absorption: dark lines at the same places'
			],
			{ title: 'Rules', size: 17, lineH: 38 }
		)
	};
}

const lesson: LessonInput = {
	id: 'line-spectra',
	title: 'Fingerprints of light: line spectra',
	summary:
		'Every firework colour comes from one element, and every element glows in its own set of sharp lines. Those lines are the first clue to how electrons sit inside atoms.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['electron-shells'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'lam', label: 'Wavelength' },
		{ key: 'f', label: 'Frequency' },
		{ key: 'E', label: 'Photon energy' }
	],
	goals: [
		{ text: 'See that each element gives out its own line spectrum, like a fingerprint', step: 2 },
		{ text: 'Link the wavelength and frequency of light with $c = f\\lambda$', step: 3 },
		{ text: 'Find the energy of a photon with $E = hf = \\tfrac{hc}{\\lambda}$', step: 7 },
		{
			text: 'Explain why sharp lines mean that electrons in an atom have only certain energies',
			step: 5
		}
	],
	steps: [
		{
			short: 'Firework colours',
			chapter: 'problem',
			title: 'Why does each firework glow its own colour?',
			body: [
				'Diwali fireworks burst red, yellow and green. Each colour comes from a different metal compound packed inside. Hold a little of each compound in a flame and it glows the same colour: lithium red, sodium yellow, copper green.',
				'Pass a street lamp’s light through a prism and you don’t get a rainbow. A sodium lamp gives <b>one sharp yellow line</b> at 589 nm. Why does each element glow in its own colours, and nothing in between?'
			],
			callout: {
				kind: 'tip',
				text: 'A flame test is safe in a school lab: goggles on, a tiny amount of solid on a clean wire, held in a Bunsen flame by a teacher. 1 nm (nanometre) is $10^{-9}$ m.'
			},
			changes: [
				'+ three coloured flames',
				'+ rainbow from a bulb',
				'+ the sodium lamp’s single line'
			],
			metrics: { el: '?', lam: '?', f: '?', E: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Fingerprints',
			chapter: 'explore',
			title: 'Every element has its own set of lines',
			body: [
				'Put a thin gas in a glass tube and pass electricity through it, or heat a metal compound in a flame. The light, spread out by a prism, is a <b>line spectrum</b>: a few sharp bright lines on black. Switch between the elements.',
				'Each element always gives the same lines, and no two elements share the whole set. The pattern is a <b>fingerprint</b>: astronomers use it to tell which elements are in a star.'
			],
			callout: {
				kind: 'concept',
				text: 'A spectrum is light spread out by wavelength. A bright-line pattern from a glowing gas is an <b>emission spectrum</b>.'
			},
			changes: [
				'− flames and lamp',
				'+ rainbow for comparison',
				'+ emission spectrum of one element',
				'+ toggle: hydrogen, helium, lithium, sodium'
			],
			metrics: fingerprints('hydrogen').metrics,
			interact: {
				kind: 'toggle',
				key: 'el',
				label: 'Element',
				value: 'hydrogen',
				options: [
					{ value: 'hydrogen', label: 'hydrogen' },
					{ value: 'helium', label: 'helium' },
					{ value: 'lithium', label: 'lithium' },
					{ value: 'sodium', label: 'sodium' }
				]
			},
			scene: fingerprints('hydrogen').scene,
			live: (v) => fingerprints(String(v.el))
		},
		{
			short: 'Light is a wave',
			chapter: 'explore',
			title: 'Wavelength and frequency',
			body: [
				'Light is a wave. Its <b>wavelength</b> $\\lambda$ is the distance from one crest to the next. Its <b>frequency</b> $f$ is how many waves pass a point each second, in hertz (Hz).',
				'All light travels at the same speed, $c = 3.00 \\times 10^8$ m/s. Each second, $f$ waves of length $\\lambda$ go by, so <b>$c = f\\lambda$</b>. Drag the slider: a shorter wave means a higher frequency. Red light is about 700 nm; violet is about 400 nm.'
			],
			callout: {
				kind: 'tip',
				text: 'Change nm to metres before you divide: 589 nm $= 589 \\times 10^{-9}$ m.'
			},
			changes: [
				'− spectra',
				'+ light wave with its wavelength',
				'+ working: $f = c/\\lambda$',
				'+ slider: wavelength'
			],
			metrics: waveScene(589).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'nm', label: 'Wavelength (nm)', min: 400, max: 700, step: 1, value: 589 }]
			},
			scene: waveScene(589).scene,
			live: (v) => waveScene(Number(v.nm))
		},
		{
			short: 'Red or violet?',
			chapter: 'predict',
			title: 'Which photon carries more energy?',
			body: [
				'Light is also a stream of tiny packets of energy called <b>photons</b>. One photon’s energy depends only on its frequency: $E = hf$, where $h = 6.63 \\times 10^{-34}$ J s is Planck’s constant. Since $f = \\tfrac{c}{\\lambda}$, $E = \\tfrac{hc}{\\lambda}$.',
				'Hydrogen gives a red line at 656 nm and a violet line at 410 nm. Which photon carries more energy?'
			],
			revealBody: [
				'<b>The violet one.</b> A shorter wavelength means a higher frequency, so more energy: $E = \\tfrac{1.989 \\times 10^{-25}}{410 \\times 10^{-9}} = 4.85 \\times 10^{-19}$ J, against $3.03 \\times 10^{-19}$ J for red, 1.6 times as much.'
			],
			callout: {
				kind: 'warn',
				text: '“Red-hot” is the coolest glow, not the hottest. Red photons carry the <b>least</b> energy of all visible light; violet photons carry the most.'
			},
			changes: [
				'− wave, panel and swatch',
				'+ red and violet photons',
				'+ $E = hf = hc/\\lambda$',
				'~ (after you answer) each photon’s energy'
			],
			metrics: photons(false).metrics,
			predict: {
				question: 'Which photon carries more energy?',
				choices: [
					{
						text: 'the red one: red means hot and strong',
						hint: 'Red-hot metal is cooler than white-hot metal. Use $E = hc/\\lambda$: a bigger $\\lambda$ gives a smaller $E$.'
					},
					{ text: 'the violet one', correct: true },
					{
						text: 'both the same: all light travels at the same speed',
						hint: 'They share a speed, but not a frequency. Energy depends on frequency, $E = hf$.'
					},
					{
						text: 'the red one: its wave is longer, so it is bigger',
						hint: '$\\lambda$ is on the bottom of $E = hc/\\lambda$, so a longer wave carries less energy.'
					}
				]
			},
			scene: photons(false).scene,
			live: ({ revealed }) => photons(revealed === true)
		},
		{
			short: 'Lines mean levels',
			chapter: 'derive',
			title: 'Sharp lines mean fixed energies',
			body: [
				'Each line is photons of one exact energy. An electron that drops from a higher energy to a lower one gives out the difference as one photon. If an atom’s electron could have <b>any</b> energy, the drops could be any size, and hydrogen would glow in a rainbow.',
				'It doesn’t. Only a few photon energies come out, so only a few energy gaps exist. The electron can have <b>only certain energies</b>, called <b>energy levels</b>, like the rungs of a ladder.'
			],
			callout: {
				kind: 'insight',
				text: 'These levels are the shells you met in “Electrons in shells”, seen through light. The next lesson finds their energies.'
			},
			changes: [
				'− photons',
				'+ hydrogen’s energy levels with four drops',
				'+ working: the four photon energies'
			],
			metrics: {
				el: 'hydrogen',
				lam: '656, 486, 434, 410 nm',
				f: '—',
				E: '3.03, 4.09, 4.58, 4.85 × 10⁻¹⁹ J'
			},
			scene: {
				entities: {
					...ladder(),
					work: panel(
						360,
						40,
						420,
						[
							'656 nm: $E = 3.03 \\times 10^{-19}$ J',
							'486 nm: $E = 4.09 \\times 10^{-19}$ J',
							'434 nm: $E = 4.58 \\times 10^{-19}$ J',
							'410 nm: $E = 4.85 \\times 10^{-19}$ J',
							'only 4 photon energies → only certain gaps',
							'so the electron has only certain energies'
						],
						{ title: 'One line = one jump', size: 16, lineH: 44, highlight: 5 }
					)
				}
			}
		},
		{
			short: 'Dark lines',
			chapter: 'insight',
			title: 'Atoms take in the colours they give out',
			body: [
				'Shine white light through a cool gas and the gas takes in, or <b>absorbs</b>, exactly the colours it would give out when hot. Those colours go missing, leaving dark lines in the rainbow: an <b>absorption spectrum</b>.',
				'Sunlight has dark lines. The one at 589 nm sits exactly where sodium’s bright line is, so there is sodium in the Sun’s outer gas. Others match hydrogen and magnesium.'
			],
			callout: {
				kind: 'concept',
				text: 'Helium was found in the Sun before it was found on Earth. Its yellow line (587.6 nm) was seen during an eclipse on 18 August 1868, watched from Guntur in India. Helium was found on Earth in 1895.'
			},
			changes: [
				'− levels and panel',
				'+ sodium’s bright line',
				'+ sunlight with dark lines',
				'+ link between sodium’s two lines'
			],
			metrics: { el: 'sodium', lam: '589 nm', f: '5.09 × 10¹⁴ Hz', E: '3.38 × 10⁻¹⁹ J' },
			scene: { entities: darkLines() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The energy of a lithium photon',
			body: [
				'On the left is the working for sodium’s yellow line. Lithium’s red line is at 671 nm. Follow the same steps: what is the energy of one lithium photon, in units of $10^{-19}$ J?'
			],
			revealBody: [
				'$f = \\tfrac{3.00 \\times 10^{8}}{671 \\times 10^{-9}} = 4.47 \\times 10^{14}$ Hz, and $E = hf = 2.96 \\times 10^{-19}$ J. Less than sodium’s, because red has a longer wavelength.',
				'A mole of these photons ($6.02 \\times 10^{23}$ of them) carries about 178 kJ, the same size as the energy of many chemical reactions.'
			],
			callout: {
				kind: 'tip',
				text: 'Two steps or one: $E = hf$ after finding $f$, or $E = \\tfrac{hc}{\\lambda}$ straight away. Both give the same answer.'
			},
			changes: [
				'− spectra',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'One lithium photon carries … × 10⁻¹⁹ J.',
				answer: 2.96,
				tolerance: 0.03,
				hints: [
					{
						values: [4.47],
						text: 'That is the frequency, in units of $10^{14}$ Hz. Now multiply it by $h$.'
					},
					{ values: [3.38], text: 'That is sodium’s photon. Use lithium’s wavelength, 671 nm.' },
					{
						values: [178],
						text: 'That is a whole mole of photons, in kJ. Give the energy of one photon.'
					}
				],
				otherHint: 'Find $f = c/\\lambda$ with $\\lambda = 671 \\times 10^{-9}$ m, then $E = hf$.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A glowing gas gives a <b>line spectrum</b>: sharp lines that are a fingerprint of the element.</li><li>Light is a wave: <b>$c = f\\lambda$</b>, with $c = 3.00 \\times 10^8$ m/s.</li><li>Light comes in photons with energy <b>$E = hf = \\tfrac{hc}{\\lambda}$</b>; violet photons carry more energy than red ones.</li><li>Each line is one exact photon energy, so electrons in an atom have only certain <b>energy levels</b>.</li><li>A cool gas absorbs the same lines it gives out when hot: dark lines in sunlight.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Niels Bohr’s model works out hydrogen’s energy levels, and predicts its four lines from a single formula.'
			},
			changes: ['− panels', '+ hydrogen’s lines', '+ rules'],
			metrics: { el: 'hydrogen', lam: '656, 486, 434, 410 nm', f: 'c/λ', E: 'hc/λ' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Orange light has a wavelength of 600 nm ($6.00 \\times 10^{-7}$ m). Its frequency is … $\\times 10^{14}$ Hz. ($c = 3.00 \\times 10^8$ m/s)',
			answer: 5,
			tolerance: 0.01,
			unit: '× 10¹⁴ Hz',
			explain:
				'$f = c \\div \\lambda = 3.00 \\times 10^8 \\div 6.00 \\times 10^{-7} = 5.00 \\times 10^{14}$ Hz.'
		},
		{
			kind: 'choice',
			question: 'Compared with blue light, red light has…',
			choices: [
				{ text: 'a longer wavelength and less energy per photon', correct: true },
				{ text: 'a longer wavelength and more energy per photon' },
				{ text: 'a shorter wavelength and less energy per photon' }
			],
			explain:
				'$E = \\tfrac{hc}{\\lambda}$: the longer the wavelength, the smaller the energy of each photon.'
		},
		{
			kind: 'choice',
			question:
				'Why does sunlight show dark lines at exactly the wavelengths where hydrogen glows?',
			choices: [
				{ text: 'Hot hydrogen in the Sun gives out extra light at those wavelengths' },
				{
					text: 'Cooler hydrogen absorbs photons with the same energies it gives out when hot',
					correct: true
				},
				{ text: 'Those colours are too faint for the Sun to make' }
			],
			explain:
				'The energy levels are the same whether the atom absorbs or emits, so the lines match.'
		}
	]
};

export default lesson;
