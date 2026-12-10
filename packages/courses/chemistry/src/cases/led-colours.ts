import type { Entity, Tone } from '@dfs/engine';
import { spectrum } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/led-colours.md
 * Band diagrams as in band-theory: rects for bands (filled = full, pale =
 * empty), 40 scene units per eV of gap; electrons are counters, empty
 * places dashed circles, the photon an open polygon wave. Colours are
 * emission lines on the kit's spectrum strip; the traffic light is a rect
 * with three counters.
 *
 * Numbers (checked with python3): h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m/s,
 * hc = 1.989 × 10⁻²⁵ J m; 1 eV = 1.60 × 10⁻¹⁹ J, so hc = 1243 eV nm (as in
 * colour-and-light). Red 650 nm: 1243 / 650 = 1.91 eV (3.06 × 10⁻¹⁹ J);
 * blue 460 nm: 2.70 eV; green 525 nm: 2.37 eV; amber 590 nm: 2.11 eV.
 * Slider 1.40–3.20 eV: 888 nm (infrared) to 388 nm (just past violet).
 * Gallium arsenide 1.42 eV: 875 nm, infrared (TV remotes).
 */

type Entities = Record<string, Entity>;

const HC = 1243;
const nmOf = (eV: number) => HC / eV;

/** Colour name and tone of light of this wavelength (nm). */
function colourOf(nm: number): { name: string; tone: Tone } {
	if (nm < 400) return { name: 'ultraviolet: not visible', tone: 'muted' };
	if (nm < 450) return { name: 'violet', tone: 'unknown' };
	if (nm < 495) return { name: 'blue', tone: 'blue' };
	if (nm < 570) return { name: 'green', tone: 'result' };
	if (nm < 590) return { name: 'yellow', tone: 'given' };
	if (nm < 620) return { name: 'amber', tone: 'accent' };
	if (nm <= 700) return { name: 'red', tone: 'error' };
	return { name: 'infrared: not visible', tone: 'muted' };
}

/** A wavy photon from x0 to x1 about y. */
function photon(x0: number, x1: number, y: number, tone: Tone) {
	const pts: number[] = [];
	for (let x = x0; x <= x1 + 0.01; x += 3)
		pts.push(x, y - 9 * Math.sin(((x - x0) * 2 * Math.PI) / 22));
	return polygon(pts, { open: true, tone, width: 3 });
}

/** Full and empty bands with a gap of g eV (40 units per eV), an electron falling. */
function bands(g: number, tone: Tone, x = 60, w = 260): Entities {
	const top = 330 - 40 * g;
	const fx = x + w * 0.55;
	return {
		lowB: rect(x, 330, w, 60, { tone: 'blue', fill: 0.55, width: 1.5 }),
		lowL: text(x + w / 2, 412, 'full band', { size: 15, tone: 'muted' }),
		upB: rect(x, top - 60, w, 60, { tone: 'blue', fill: 0.1, width: 1.5 }),
		upL: text(x + w / 2, top - 82, 'empty band', { size: 15, tone: 'muted' }),
		e0: counter(fx, top - 22, { r: 8, tone: 'blue' }),
		e1: counter(x + 40, top - 30, { r: 8, tone: 'blue' }),
		h0: circle(fx, 352, 8, { tone: 'blue', dashed: true }),
		fall: segment(fx, top - 8, fx, 340, { tone, width: 3, arrow: 'end' }),
		gapL: text(fx - 12, (top + 330) / 2, `${g.toFixed(2)} eV`, {
			size: 16,
			tone,
			anchor: 'end'
		}),
		ph: photon(x + w + 10, x + w + 100, (top + 330) / 2, tone)
	};
}

// ── Step 1: a traffic light and two spectra ────────────────────────────────
function traffic(): Entities {
	return {
		box: rect(90, 70, 110, 300, { tone: 'muted', fill: 0.15, width: 2 }),
		red: counter(145, 125, { r: 34, tone: 'error' }),
		amb: counter(145, 220, { r: 34, tone: 'accent' }),
		grn: counter(145, 315, { r: 34, tone: 'result' }),
		boxL: text(145, 405, 'LED traffic light', { size: 17 }),
		bulb: spectrum(300, 90, 460, 45, {
			mode: 'continuous',
			label: 'a filament bulb: every colour'
		}),
		led: spectrum(300, 210, 460, 45, {
			mode: 'emission',
			lines: [645, 650, 655],
			lineLabels: ['', '650', ''],
			tick: 100,
			label: 'a red LED: one narrow band'
		}),
		q: text(530, 360, 'What sets the colour? ?', { size: 19, tone: 'unknown' })
	};
}

// ── Step 2: how an LED makes light ─────────────────────────────────────────
function redLed(): Entities {
	return {
		...bands(1.91, 'error'),
		phL: text(380, 324, '650 nm', { size: 16, tone: 'error' }),
		work: panel(
			470,
			70,
			305,
			[
				'$E = \\tfrac{hc}{\\lambda}$',
				'$hc = 1.989 \\times 10^{-25}$ J m',
				'$\\div 1.60 \\times 10^{-19}$ → 1243 eV nm',
				'red: $1243 \\div 650 = 1.91$ eV'
			],
			{ title: 'Gap from colour', size: 17, highlight: 3 }
		)
	};
}

// ── Step 3: the blue LED ───────────────────────────────────────────────────
function blueLed(revealed: boolean): Entities {
	const e: Entities = revealed
		? { ...bands(2.7, 'blue'), phL: text(380, 308, '460 nm', { size: 16, tone: 'blue' }) }
		: {
				...bands(1.91, 'error'),
				phL: text(380, 324, 'red: 650 nm', { size: 16, tone: 'error' })
			};
	e.line = spectrum(470, 120, 300, 45, {
		mode: 'emission',
		lines: revealed ? [650, 460] : [650],
		lineLabels: revealed ? ['650', '460'] : ['650'],
		tick: 100,
		label: revealed ? 'red and blue LEDs' : 'a red LED'
	});
	e.ans = revealed
		? text(620, 300, 'blue gap: $1243 \\div 460 = 2.70$ eV', { size: 17, tone: 'blue' })
		: text(620, 300, 'blue gap: ? eV', { size: 19, tone: 'unknown' });
	return e;
}

// ── Step 4: choose a band gap ──────────────────────────────────────────────
function gap(g: number) {
	const nm = nmOf(g);
	const c = colourOf(nm);
	const shown = Math.round(nm);
	return {
		scene: {
			entities: {
				...bands(g, c.tone),
				line: spectrum(440, 110, 330, 45, {
					min: 380,
					max: 900,
					mode: 'emission',
					lines: [shown],
					lineLabels: [`${shown}`],
					tick: 100,
					label: 'wavelength (nm), 380 to 900'
				}),
				eye: segment(440, 225, 440 + (330 * (700 - 380)) / 520, 225, { tone: 'muted', width: 2 }),
				eyeL: text(440 + (330 * 160) / 520, 247, 'what eyes can see', { size: 14, tone: 'muted' }),
				work: panel(
					440,
					280,
					330,
					[`$\\lambda = 1243 \\div ${g.toFixed(2)} = ${shown}$ nm`, c.name],
					{
						size: 18,
						highlight: 1
					}
				)
			}
		},
		metrics: { gap: `${g.toFixed(2)} eV`, lam: `${shown} nm`, col: c.name }
	};
}

// ── Step 5: green, worked ──────────────────────────────────────────────────
function green(revealed: boolean): Entities {
	return {
		red: panel(
			25,
			70,
			365,
			['red LED: $\\lambda = 650$ nm', '$E = 1243 \\div 650$', '$= 1.91$ eV'],
			{
				title: 'Worked: red',
				size: 18,
				highlight: 2
			}
		),
		grn: panel(
			410,
			70,
			365,
			revealed
				? ['green LED: $\\lambda = 525$ nm', '$E = 1243 \\div 525$', '$= 2.37$ eV']
				: ['green LED: $\\lambda = 525$ nm', '$E = ?$'],
			{ title: 'Your turn: green', size: 18, highlight: revealed ? 2 : 1 }
		),
		strip: spectrum(150, 300, 500, 45, {
			mode: 'emission',
			lines: revealed ? [650, 525] : [650],
			lineLabels: revealed ? ['650', '525'] : ['650'],
			tick: 100
		})
	};
}

// ── Step 6: white light from a blue LED ────────────────────────────────────
function white(): Entities {
	return {
		chip: rect(70, 200, 90, 50, { tone: 'blue', fill: 0.5 }),
		chipL: text(115, 280, 'blue LED chip', { size: 16, tone: 'blue' }),
		coat: rect(220, 170, 30, 110, { tone: 'given', fill: 0.5 }),
		coatL: text(235, 310, 'yellow coating', { size: 16, tone: 'given' }),
		p0: photon(165, 215, 225, 'blue'),
		p1: photon(260, 370, 195, 'blue'),
		p2: photon(260, 370, 255, 'given'),
		mixL: text(450, 225, '= looks white', { size: 20, tone: 'result' }),
		line: spectrum(70, 360, 660, 40, {
			mode: 'emission',
			lines: [455, 460, 465, 540, 555, 570, 585, 600],
			lineLabels: ['', '460', '', '', '', '570', '', ''],
			tick: 0,
			label: 'blue from the chip + yellow from the coating'
		}),
		nobel: text(620, 120, 'blue LEDs: Nobel Prize 2014', { size: 16, tone: 'muted' })
	};
}

const RULES = [
	'Electrons fall across the band gap',
	'One photon per fall: $E \\approx$ gap',
	'$\\lambda$ (nm) $= 1243 \\div E$ (eV)',
	'Red 650 nm: 1.91 eV; blue 460 nm: 2.70 eV',
	'Blue + yellow coating = white LED'
];

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['band-theory', 'colour-and-light'],
	lesson: {
		id: 'led-colours',
		title: 'Why LEDs come in exact colours',
		summary:
			'A red LED glows one pure red, never a rainbow. The colour is written into the material itself: its band gap.',
		level: 'advanced',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'gap', label: 'Band gap' },
			{ key: 'lam', label: 'Wavelength' },
			{ key: 'col', label: 'Colour' }
		],
		steps: [
			{
				short: 'Traffic lights',
				chapter: 'problem',
				title: 'Why does a red LED glow only red?',
				body: [
					'Traffic lights, phone screens and bicycle lamps use <b>LEDs</b>, light-emitting diodes: tiny chips of semiconductor. A red LED gives a narrow band of red light around 650 nm and almost nothing else.',
					'An old filament bulb glows in every colour at once. <b>What fixes an LED to one exact colour?</b>'
				],
				changes: ['+ an LED traffic light', '+ the light of a bulb and a red LED'],
				metrics: { gap: '?', lam: '650 nm', col: 'red' },
				scene: { entities: traffic() }
			},
			{
				short: 'Across the gap',
				chapter: 'derive',
				title: 'One electron falls, one photon comes out',
				body: [
					'An LED is a semiconductor: a full band, then a <b>band gap</b>, then an empty band. The battery pushes electrons into the empty band. Each one falls across the gap into an empty place in the full band and gives out one photon.',
					'So the photon’s energy is about the band gap. From $E = \\tfrac{hc}{\\lambda}$ with energies in eV, $\\lambda$ in nm $= 1243 \\div E$. Red at 650 nm means a gap of $1243 \\div 650 = $ <b>1.91 eV</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'The plastic case does not make the colour. A red LED in a clear case still glows red. The colour comes from the chip’s band gap; a tinted case only makes it easier to see which colour it is when off.'
				},
				changes: [
					'− traffic light and spectra',
					'+ the bands of a red LED',
					'+ a falling electron and its photon',
					'+ the working'
				],
				metrics: { gap: '1.91 eV', lam: '650 nm', col: 'red' },
				scene: { entities: redLed() }
			},
			{
				short: 'A blue LED',
				chapter: 'predict',
				title: 'A blue LED glows at 460 nm. What is its gap?',
				body: [
					'The red LED’s gap is 1.91 eV. A blue LED gives light at about 460 nm, a shorter wavelength.',
					'How does the band gap of the blue LED compare?'
				],
				revealBody: [
					'<b>Bigger: 2.70 eV.</b> $1243 \\div 460 = 2.70$ eV. A shorter wavelength means a more energetic photon, so the electrons must fall across a wider gap.'
				],
				changes: [
					'− the working',
					'+ the red LED’s line',
					'~ (after you answer) the gap widens to blue'
				],
				metrics: { gap: '?', lam: '460 nm', col: 'blue' },
				predict: {
					question: 'The blue LED’s band gap is…',
					choices: [
						{
							text: 'smaller: blue is a calmer colour than red',
							hint: 'How a colour feels has nothing to do with it. A shorter wavelength means each photon carries more energy.'
						},
						{
							text: 'the same: only the plastic case is different',
							hint: 'A clear-cased blue LED still glows blue. The colour comes from the chip itself.'
						},
						{ text: 'bigger: about 2.70 eV', correct: true }
					]
				},
				scene: { entities: blueLed(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: blueLed(true) },
								metrics: { gap: '2.70 eV', lam: '460 nm', col: 'blue' }
							}
						: {}
			},
			{
				short: 'Tune the gap',
				chapter: 'explore',
				title: 'Choose the gap, choose the colour',
				body: [
					'Drag the slider to change the band gap from 1.40 eV to 3.20 eV. Watch the gap, the line on the spectrum and the colour.',
					'Below about 1.77 eV, beyond 700 nm, the light is <b>infrared</b>, which eyes can’t see: a gallium arsenide LED (1.42 eV, 875 nm) is the light in a TV remote. Chemists set the gap by choosing and mixing the elements in the chip.'
				],
				changes: ['− the red and blue lines', '+ a gap you choose and its colour'],
				metrics: gap(1.9).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'g', label: 'Band gap (eV)', min: 1.4, max: 3.2, step: 0.05, value: 1.9 }
					]
				},
				scene: gap(1.9).scene,
				live: (vars) => gap(Number(vars.g))
			},
			{
				short: 'Your turn',
				chapter: 'technique',
				title: 'The gap of a green LED',
				body: [
					'On the left is the working for the red LED. A green LED gives light at about 525 nm. Follow the same steps: what is its band gap, in eV?'
				],
				revealBody: [
					'$1243 \\div 525 = 2.37$ eV, between red’s 1.91 eV and blue’s 2.70 eV, just as green sits between red and blue in the rainbow.'
				],
				changes: ['− the slider', '+ worked example for red', '+ a blank for green'],
				metrics: { gap: '?', lam: '525 nm', col: 'green' },
				interact: {
					kind: 'input',
					prompt: 'Band gap of the green LED: … eV',
					answer: 2.37,
					tolerance: 0.02,
					hints: [
						{ values: [1.91], text: 'That is the red LED. Use the green wavelength, 525 nm.' },
						{
							values: [0.42, 0.423],
							text: 'That is $525 \\div 1243$, upside down. Divide 1243 by the wavelength.'
						}
					],
					otherHint: 'Divide 1243 by the wavelength in nm.'
				},
				scene: { entities: green(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: green(true) },
								metrics: { gap: '2.37 eV', lam: '525 nm', col: 'green' }
							}
						: {}
			},
			{
				short: 'White light',
				chapter: 'insight',
				title: 'Blue was the hard one, and it makes white',
				body: [
					'Red and green LEDs were made in the 1960s and 1970s. A bright blue needed a wide gap, and that took decades: it came from <b>gallium nitride</b>, mixed with a little indium. Its inventors won the 2014 Nobel Prize in Physics.',
					'A blue chip also makes <b>white</b> light. A yellow coating absorbs some of the blue and gives out yellow. Blue and yellow together look white: the bulbs in most homes now.'
				],
				callout: {
					kind: 'insight',
					text: 'The coating takes in a high-energy blue photon and gives out a lower-energy yellow one. Light can lose energy this way, but never gain it.'
				},
				changes: [
					'− the worked examples',
					'+ a blue chip with a yellow coating',
					'+ the mixed light'
				],
				metrics: { gap: 'about 2.7 eV', lam: '460 nm + yellow', col: 'white' },
				scene: { entities: white() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>In an LED, electrons fall across the band gap; each fall gives out one photon.</li><li>The photon energy is about the gap, so the gap sets the colour: $\\lambda$ (nm) $= 1243 \\div E$ (eV).</li><li>Red 650 nm: 1.91 eV. Green 525 nm: 2.37 eV. Blue 460 nm: 2.70 eV.</li><li>A blue chip with a yellow coating gives white light.</li><li>Chemistry used: band theory; colour and light.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Solar cells run the same idea backwards: a photon lifts an electron across the gap, and the electron flows as a current.'
				},
				changes: ['− the white LED', '+ the three gaps', '+ the rules'],
				metrics: { gap: '1.91, 2.37, 2.70 eV', lam: '650, 525, 460 nm', col: 'red, green, blue' },
				scene: {
					entities: {
						line: spectrum(40, 100, 340, 50, {
							mode: 'emission',
							lines: [650, 525, 460],
							lineLabels: ['650', '525', '460'],
							tick: 100,
							label: 'red, green and blue LEDs'
						}),
						g0: text(90, 290, '1.91 eV', { size: 18, tone: 'error' }),
						g1: text(210, 290, '2.37 eV', { size: 18, tone: 'result' }),
						g2: text(330, 290, '2.70 eV', { size: 18, tone: 'blue' }),
						gL: text(210, 340, 'band gaps', { size: 16, tone: 'muted' }),
						rules: panel(420, 80, 355, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		]
	}
};

export default study;
