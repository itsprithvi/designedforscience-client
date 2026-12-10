import type { Entity, Tone } from '@dfs/engine';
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
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-thermodynamics/09-thermal-radiation.md
 * No physics kit yet: rods and sheets are rects, stars are counters with a
 * filled halo circle, radiation is drawn as wavy open polygons with an arrow
 * segment at the tip. Persistent ids: rod0–rod3 (rods), spec* (spectrum).
 *
 * Wien: λmax = 2.9e-3 / T (m). Stefan: σT⁴ with σ = 5.67e-8 W/(m² K⁴).
 * The spectrum curve is Planck's law (hc/k = 1.4388e-2 m K), scaled so its
 * peak has height 1. Person: ε = 0.97, A = 1.8 m², skin 306 K → 868 W out.
 */

type Entities = Record<string, Entity>;

const SIGMA = 5.67e-8;
const WIEN = 2.9e-3; // m K
const HCK = 1.4388e7; // nm K
const EPS = 0.97;
const AREA = 1.8; // m²
const SKIN = 306; // K

const RAINBOW: Tone[] = ['unknown', 'blue', 'result', 'given', 'accent', 'error'];

/** Three significant figures: 1933 → 1930, 966.7 → 967. */
const sig3 = (v: number) => Number(v.toPrecision(3));
const peakNm = (T: number) => (WIEN / T) * 1e9;
const fmtW = (w: number) => Math.round(w).toLocaleString('en-US').replace(/,/g, ' ');
// ── Wavy radiation arrow ────────────────────────────────────────────────────
function wavy(
	id: string,
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	o: { tone?: Tone; width?: number; amp?: number } = {}
): Entities {
	const dx = x2 - x1;
	const dy = y2 - y1;
	const len = Math.hypot(dx, dy);
	const ux = dx / len;
	const uy = dy / len;
	const amp = o.amp ?? 6;
	const body = len - 12;
	const pts: number[] = [];
	const n = 24;
	for (let i = 0; i <= n; i++) {
		const t = (body * i) / n;
		const w = amp * Math.sin((t / 22) * 2 * Math.PI);
		pts.push(x1 + ux * t - uy * w, y1 + uy * t + ux * w);
	}
	const tone = o.tone ?? 'error';
	const width = o.width ?? 2.5;
	return {
		[`${id}`]: polygon(pts, { open: true, tone, width }),
		[`${id}H`]: segment(x1 + ux * (body - 2), y1 + uy * (body - 2), x2, y2, {
			width,
			arrow: 'end',
			tone
		})
	};
}

// ── Steps 1 and 8: the blacksmith's rods ────────────────────────────────────
const RODS: { c: number; tone: Tone; fill: number; look: string }[] = [
	{ c: 30, tone: 'muted', fill: 0, look: 'no glow' },
	{ c: 600, tone: 'error', fill: 0.35, look: 'dull red' },
	{ c: 900, tone: 'accent', fill: 0.6, look: 'orange' },
	{ c: 1200, tone: 'given', fill: 0.8, look: 'yellow-white' }
];

function rods(kelvin: boolean): Entities {
	const out: Entities = {};
	RODS.forEach((r, i) => {
		const y = 90 + 80 * i;
		out[`rod${i}`] = rect(60, y, 260, 22, { tone: r.tone, fill: r.fill, width: 2 });
		out[`rodT${i}`] = text(60, y - 16, kelvin ? `${r.c + 273} K` : `${r.c} °C`, {
			size: 16,
			anchor: 'start'
		});
		if (!kelvin)
			out[`rodL${i}`] = text(340, y + 11, r.look, {
				size: 16,
				anchor: 'start',
				tone: r.tone === 'muted' ? 'muted' : r.tone
			});
	});
	return out;
}

// ── Step 2: two stars ───────────────────────────────────────────────────────
function stars(revealed: boolean): Entities {
	const out: Entities = {
		sky: rect(60, 80, 440, 290, { tone: 'muted', fill: 0.15, width: 0 }),
		skyT: text(280, 110, 'Two stars in Orion', { size: 17, tone: 'muted' }),
		haloR: circle(170, 210, 46, { tone: 'error', filled: true, width: 0 }),
		starR: counter(170, 210, { r: 28, tone: 'error' }),
		haloB: circle(390, 210, 46, { tone: 'blue', filled: true, width: 0 }),
		starB: counter(390, 210, { r: 28, tone: 'blue' }),
		nameR: text(170, 290, 'Betelgeuse', { size: 17, tone: 'error' }),
		nameB: text(390, 290, 'Rigel', { size: 17, tone: 'blue' }),
		ask: text(640, 160, 'Which is hotter?', { size: 24 })
	};
	if (revealed) {
		out.tR = text(170, 330, 'about 3500 K', { size: 17 });
		out.tB = text(390, 330, 'about 12 000 K', { size: 17, tone: 'result' });
		out.ans = text(640, 250, 'Rigel', { size: 36, tone: 'result' });
	} else out.ans = text(640, 250, '?', { size: 56, tone: 'unknown' });
	return out;
}

// ── Step 3: the glow's spectrum ─────────────────────────────────────────────
const F: Frame = { x: 80, y: 70, w: 430, h: 280, xmin: 0, xmax: 3000, ymin: 0, ymax: 1.25 };

const planck = (nm: number, T: number) => 1 / (nm ** 5 * (Math.exp(HCK / (nm * T)) - 1));

function glowOf(T: number): { tone: Tone; fill: number; name: string } {
	if (T <= 1000) return { tone: 'error', fill: 0.35, name: 'dull red' };
	if (T <= 1500) return { tone: 'error', fill: 0.75, name: 'bright red' };
	if (T <= 2500) return { tone: 'accent', fill: 0.7, name: 'orange' };
	if (T <= 3500) return { tone: 'given', fill: 0.7, name: 'yellow' };
	if (T <= 5000) return { tone: 'given', fill: 0.35, name: 'yellow-white' };
	return { tone: 'muted', fill: 0.06, name: 'white' };
}

function spectrum(T: number) {
	const top = planck(2.898e6 / T, T);
	const lp = peakNm(T);
	const g = glowOf(T);
	const out: Entities = {};
	RAINBOW.forEach((t, i) => {
		out[`vis${i}`] = rect(sx(F, 400 + 50 * i), F.y, sx(F, 450) - sx(F, 400), F.h, {
			tone: t,
			fill: 0.14,
			width: 0
		});
	});
	Object.assign(out, {
		specAx: axes(F, {
			xstep: 500,
			ystep: 0.25,
			xlabel: 'wavelength (nm)',
			ylabel: 'brightness (scaled)',
			grid: false
		}),
		visT: text(sx(F, 550), sy(F, 0) - 16, 'visible', { size: 14, tone: 'muted' }),
		irT: text(sx(F, 2250), 86, 'infrared →', { size: 14, tone: 'muted' }),
		specCurve: plot(
			F,
			sample(F, (x) => planck(Math.max(x, 1), T) / top, 150, 50, 3000),
			{
				tone: 'error'
			}
		),
		specLine: segment(sx(F, lp), sy(F, 1), sx(F, lp), sy(F, 0), {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		}),
		specPt: point(F, lp, 1, { tone: 'error' }),
		specLab: text(sx(F, lp), sy(F, 1) - 26, `${sig3(lp)} nm`, { size: 15, tone: 'error' }),
		glow: rect(575, 120, 180, 34, { tone: g.tone, fill: g.fill, width: 2 }),
		glowT: text(665, 180, `glows ${g.name}`, { size: 18, tone: g.tone }),
		note1: text(665, 290, 'Each curve is scaled to fit.', { size: 14, tone: 'muted' }),
		note2: text(665, 314, 'Hotter ones are really', { size: 14, tone: 'muted' }),
		note3: text(665, 338, 'much taller.', { size: 14, tone: 'muted' })
	});
	return {
		scene: { entities: out },
		metrics: { temp: `${T} K`, peak: `${sig3(lp)} nm`, power: '?' }
	};
}

// ── Step 5: two black sheets ────────────────────────────────────────────────
function sheets(revealed: boolean): Entities {
	const out: Entities = {
		shL: rect(110, 150, 140, 140, { tone: 'muted', fill: 1, width: 2 }),
		shR: rect(460, 150, 140, 140, { tone: 'muted', fill: 1, width: 2 }),
		stL: segment(180, 290, 180, 330, { width: 4, tone: 'muted' }),
		stR: segment(530, 290, 530, 330, { width: 4, tone: 'muted' }),
		labL: text(180, 360, '300 K (27 °C)', { size: 17 }),
		labR: text(530, 360, '600 K (327 °C)', { size: 17 }),
		...wavy('wL0', 260, 220, 350, 220, { width: 2 }),
		pL: text(305, 130, revealed ? '459 W' : '? W', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		}),
		pR: text(660, 110, revealed ? '7350 W' : '? W', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	const ys = revealed ? [160, 200, 240, 280] : [220];
	ys.forEach((y, i) =>
		Object.assign(out, wavy(`wR${i}`, 610, y, 720, y, { width: revealed ? 3.5 : 2 }))
	);
	return out;
}

// ── Step 6: P against T ─────────────────────────────────────────────────────
const S: Frame = { x: 90, y: 70, w: 350, h: 280, xmin: 0, xmax: 700, ymin: 0, ymax: 10000 };

// ── Step 7: a person in a room ──────────────────────────────────────────────
function person(c: number) {
	const Tr = c + 273;
	const outW = EPS * SIGMA * AREA * SKIN ** 4;
	const inW = EPS * SIGMA * AREA * Tr ** 4;
	const net = outW - inW;
	const wIn = 1 + inW / 220;
	const netLine = net >= 0 ? `Net loss: ${fmtW(net)} W` : `Net gain: ${fmtW(-net)} W`;
	return {
		scene: {
			entities: {
				room: rect(40, 60, 380, 340, { tone: 'blue', fill: 0, width: 4 }),
				wallT: text(230, 88, `walls: ${c} °C (${Tr} K)`, { size: 16, tone: 'blue' }),
				head: counter(230, 165, { r: 22, tone: 'accent' }),
				bodyP: rect(205, 192, 50, 120, { tone: 'accent', fill: 0.5, width: 2 }),
				...wavy('oL', 198, 215, 92, 215, { tone: 'error', width: 2.5 }),
				...wavy('oR', 262, 215, 368, 215, { tone: 'error', width: 2.5 }),
				...wavy('iL', 50, 280, 196, 280, { tone: 'blue', width: wIn }),
				...wavy('iR', 410, 280, 264, 280, { tone: 'blue', width: wIn }),
				outT: text(230, 120, `you give out ${fmtW(outW)} W`, { size: 15, tone: 'error' }),
				inT: text(230, 350, `walls give you ${fmtW(inW)} W`, { size: 15, tone: 'blue' }),
				rad: panel(
					460,
					80,
					310,
					[`Out (306 K): ${fmtW(outW)} W`, `In (${Tr} K): ${fmtW(inW)} W`, netLine],
					{ title: 'Your radiation', size: 17, highlight: 2 }
				),
				form1: text(615, 260, '$P = \\varepsilon \\sigma A T^4$', { size: 20 }),
				form2: text(615, 300, '$\\varepsilon = 0.97$, $A = 1.8$ m²', { size: 16, tone: 'muted' })
			}
		},
		metrics: {
			temp: 'skin 306 K',
			peak: '9.5 μm',
			power: net >= 0 ? `net loss ${fmtW(net)} W` : `net gain ${fmtW(-net)} W`
		}
	};
}

const lesson: LessonInput = {
	id: 'thermal-radiation',
	title: 'Thermal radiation: Stefan’s and Wien’s laws',
	summary:
		'A blacksmith’s rod glows dull red, then orange, then yellow-white as it heats up. The colour tells you its temperature, and the glow’s power climbs far faster than you’d guess.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['conduction-convection-radiation', 'electromagnetic-spectrum'],
	metrics: [
		{ key: 'temp', label: 'Temp' },
		{ key: 'peak', label: 'Peak' },
		{ key: 'power', label: 'Power' }
	],
	goals: [
		{ text: 'Predict that a blue-white star is hotter than a red one', step: 2 },
		{
			text: 'See the glow’s spectrum shift to shorter wavelengths as the temperature rises',
			step: 3
		},
		{
			text: 'Use Wien’s law $\\lambda_{\\max} T = 2.9 \\times 10^{-3}$ m K to find a temperature from a colour',
			step: 4
		},
		{
			text: 'Use Stefan’s law $P = \\sigma A T^4$ and explain why doubling $T$ gives 16 times the power',
			step: 6
		},
		{ text: 'Explain that everything radiates, and work out the net loss from your body', step: 7 }
	],
	steps: [
		{
			short: 'The blacksmith’s rod',
			chapter: 'problem',
			title: 'What does the colour of a glow tell you?',
			body: [
				'A blacksmith heats an iron rod in the forge. At about 600 °C it starts to glow dull red. At 900 °C it is orange, and at 1200 °C yellow-white. Even before it glows, you feel warmth on your face from it.',
				'<b>Why does the colour change as it gets hotter?</b> And does the cool rod give off anything at all?'
			],
			callout: {
				kind: 'concept',
				text: 'You met radiation in the heat lessons: light and infrared waves that carry energy, even across empty space.'
			},
			changes: ['+ four rods at different temperatures', '+ the question'],
			metrics: { temp: '?', peak: '?', power: '?' },
			scene: {
				entities: {
					...rods(false),
					q1: text(620, 130, 'Hotter rod, different colour.', { size: 20, tone: 'muted' }),
					q2: text(620, 180, 'Why? And does the', { size: 22 }),
					q3: text(620, 212, 'cool rod give off anything?', { size: 22 }),
					qM: text(620, 310, '?', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Two stars',
			chapter: 'predict',
			title: 'Which star is hotter?',
			body: [
				'Look at Orion on a winter night. Betelgeuse, at one shoulder, shines red. Rigel, at one foot, shines blue-white. Which star has the hotter surface?'
			],
			revealBody: [
				'<b>Rigel</b>, by far: about 12 000 K, against about 3500 K for Betelgeuse. Like the blacksmith’s rod, a glowing thing goes from red to orange to yellow to white as it heats up, and the hottest look blue-white.'
			],
			callout: {
				kind: 'warn',
				text: 'On taps, red means hot and blue means cold. In a glow it is the other way round: red is the coolest glow and blue-white the hottest.'
			},
			changes: [
				'− the rods',
				'+ two stars, red and blue-white',
				'~ (after you answer) their temperatures'
			],
			metrics: { temp: '?', peak: '?', power: '?' },
			predict: {
				question: 'Which star has the hotter surface?',
				choices: [
					{
						text: 'Betelgeuse: red is the hot colour',
						hint: 'Think of the rod in the forge: red came first, at the lowest temperature.'
					},
					{ text: 'Rigel: blue-white glows are hotter', correct: true },
					{
						text: 'the same: colour only shows what a star is made of',
						hint: 'A hot rod changes colour as it heats, without changing what it is made of.'
					},
					{
						text: 'you can’t tell from colour alone',
						hint: 'The rod showed that colour follows temperature. Astronomers read star temperatures this way.'
					}
				]
			},
			scene: { entities: stars(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: stars(true) },
							metrics: { temp: '3500 K and 12 000 K', peak: '?', power: '?' }
						}
					: {}
		},
		{
			short: 'Glow spectrum',
			chapter: 'explore',
			title: 'The peak slides to shorter waves',
			body: [
				'A hot object gives out a whole spread of wavelengths, not one colour. Drag the slider to heat it up. The brightest wavelength, the <b>peak</b>, slides to shorter waves.',
				'At 1000 K the peak is at 2900 nm, deep in the infrared, and only the red tail reaches the visible band: a dull red glow. By 6000 K the peak is at 483 nm, in the middle of the visible band, so all colours mix to white.'
			],
			callout: {
				kind: 'insight',
				text: 'A cool object at room temperature also glows, with its peak near 10 000 nm. That is all infrared, which your eyes can’t see.'
			},
			changes: [
				'− the stars',
				'+ graph of the glow’s spectrum',
				'+ glowing rod',
				'+ temperature slider'
			],
			metrics: spectrum(1000).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'T', label: 'Temperature (K)', min: 1000, max: 6000, step: 500, value: 1000 }
				]
			},
			scene: spectrum(1000).scene,
			live: (v) => spectrum(Math.min(6000, Math.max(1000, Number(v.T))))
		},
		{
			short: 'Wien’s law',
			chapter: 'derive',
			title: 'Peak × temperature stays the same',
			body: [
				'Multiply each peak wavelength by its temperature. You always get the same number. Double the temperature and the peak wavelength halves. This is <b>Wien’s law</b>: $\\lambda_{\\max} T = 2.9 \\times 10^{-3}$ m K, with $T$ in kelvin.',
				'Run it backwards to take a temperature from a colour. Sunlight peaks at 500 nm, so the Sun’s surface is 5800 K. Your skin, at 33 °C = 306 K, peaks at 9.5 μm (micrometres, millionths of a metre): infrared, which is what a thermal camera sees.'
			],
			callout: {
				kind: 'tip',
				text: 'Change nanometres to metres before you divide: 500 nm $= 500 \\times 10^{-9}$ m.'
			},
			changes: [
				'− the graph',
				'+ the products, all equal',
				'+ Sun and skin examples',
				'+ Wien’s law'
			],
			metrics: { temp: '5800 K (Sun)', peak: '500 nm', power: '?' },
			scene: {
				entities: {
					prod: panel(
						30,
						70,
						350,
						[
							'$1000\\ \\text{K} \\times 2900\\ \\text{nm} = 2\\,900\\,000$',
							'$2000\\ \\text{K} \\times 1450\\ \\text{nm} = 2\\,900\\,000$',
							'$4000\\ \\text{K} \\times 725\\ \\text{nm} = 2\\,900\\,000$',
							'Always $2.9 \\times 10^{-3}$ m K'
						],
						{ title: 'Peak × temperature', size: 16, highlight: 3 }
					),
					use: panel(
						400,
						70,
						370,
						[
							'Sun: peak 500 nm',
							'$T = 2.9 \\times 10^{-3} \\div (500 \\times 10^{-9}) = 5800$ K',
							'You: $T = 306$ K',
							'peak $= 2.9 \\times 10^{-3} \\div 306 = 9.5\\ \\mu\\text{m}$'
						],
						{ title: 'Use it', size: 16 }
					),
					law: text(400, 330, '$\\lambda_{\\max} T = 2.9 \\times 10^{-3}\\ \\text{m K}$', {
						size: 30,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Twice as hot',
			chapter: 'predict',
			title: 'Double the temperature: how much more power?',
			body: [
				'Two black metal sheets, each 1 m², radiate into space. One is at 300 K (room temperature), the other at 600 K. The second has twice the kelvin temperature. How much more power does it radiate?'
			],
			revealBody: [
				'<b>16 times as much</b>: 7350 W against 459 W. Doubling the kelvin temperature multiplies the power by $2 \\times 2 \\times 2 \\times 2 = 16$. Notice that the room-temperature sheet radiates 459 W too, all of it infrared.'
			],
			changes: [
				'− the panels',
				'+ two black sheets at 300 K and 600 K',
				'~ (after you answer) their powers'
			],
			metrics: { temp: '300 K and 600 K', peak: '9.7 μm and 4.8 μm', power: '?' },
			predict: {
				question: 'The 600 K sheet radiates…',
				choices: [
					{
						text: '2 times as much: twice the temperature',
						hint: 'Power grows much faster than temperature. Doubling $T$ multiplies the power many times over.'
					},
					{
						text: '4 times as much',
						hint: 'It grows faster than the square. Try $2 \\times 2 \\times 2 \\times 2$.'
					},
					{ text: '16 times as much', correct: true },
					{
						text: 'all of it: the 300 K sheet gives off nothing',
						hint: 'Everything warmer than absolute zero radiates. The 300 K sheet sends out infrared.'
					}
				]
			},
			scene: { entities: sheets(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sheets(true) },
							metrics: {
								temp: '300 K and 600 K',
								peak: '9.7 μm and 4.8 μm',
								power: '459 W and 7350 W'
							}
						}
					: {}
		},
		{
			short: 'Stefan’s law',
			chapter: 'derive',
			title: 'Power grows as $T^4$',
			body: [
				'The power a black surface radiates is $P = \\sigma A T^4$. This is <b>Stefan’s law</b> (Stefan–Boltzmann). $A$ is the area in m², $T$ the kelvin temperature and $\\sigma$ (sigma) Stefan’s constant, $5.67 \\times 10^{-8}$ W/(m² K⁴).',
				'$T^4$ means $T \\times T \\times T \\times T$, so the curve rises steeply. At the Sun’s 5800 K, each square metre sends out $6.4 \\times 10^7$ W.'
			],
			callout: {
				kind: 'insight',
				text: 'Real surfaces give out $P = \\varepsilon \\sigma A T^4$. The emissivity $\\varepsilon$ (epsilon) runs from 1 for matt black down to about 0.1 for shiny metal. Good absorbers are good emitters.'
			},
			changes: ['− the sheets', '+ graph of power against temperature', '+ Stefan’s law'],
			metrics: {
				temp: '300 K and 600 K',
				peak: '9.7 μm and 4.8 μm',
				power: `459 W and 7350 W (per m²)`
			},
			scene: {
				entities: {
					pAx: axes(S, {
						xstep: 100,
						ystep: 2000,
						xlabel: 'temperature (K)',
						ylabel: 'power per m² (W)'
					}),
					pCurve: plot(
						S,
						sample(S, (T) => SIGMA * T ** 4, 100, 0, 700),
						{ tone: 'error' }
					),
					p300: point(S, 300, SIGMA * 300 ** 4, { tone: 'error' }),
					p600: point(S, 600, SIGMA * 600 ** 4, { tone: 'error' }),
					l300: text(sx(S, 300) - 12, sy(S, SIGMA * 300 ** 4) - 16, '459 W', {
						size: 15,
						tone: 'error',
						anchor: 'end'
					}),
					l600: text(sx(S, 600) - 14, sy(S, SIGMA * 600 ** 4), '7350 W', {
						size: 15,
						tone: 'error',
						anchor: 'end'
					}),
					law: panel(
						470,
						70,
						300,
						[
							'$P = \\sigma A T^4$',
							'$\\sigma = 5.67 \\times 10^{-8}$ W/(m² K⁴)',
							'300 K: $\\sigma \\times 300^4 = 459$ W',
							'600 K: $\\sigma \\times 600^4 = 7350$ W',
							'$2^4 = 16$'
						],
						{ title: 'Stefan’s law', size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'You glow too',
			chapter: 'explore',
			title: 'You radiate, and the walls radiate back',
			body: [
				'Your skin is at 33 °C (306 K), has an area of about 1.8 m² and an emissivity of 0.97, so you radiate 868 W. You don’t cool down fast because the walls radiate back at you. Drag the slider to change the room’s temperature.',
				'In a 20 °C room you take in 730 W and lose only 138 W overall. In a 10 °C room you lose 233 W, which is why a cold room feels chilly even out of the wind. At 35 °C the walls send you more than you send them.'
			],
			callout: {
				kind: 'warn',
				text: 'Cold things radiate too. A wall at 10 °C still sends 635 W into you. Nothing sends out “cold”: you feel cold because you send out more than you get back.'
			},
			changes: [
				'− the graph',
				'+ a person in a room',
				'+ radiation out and in',
				'+ room temperature slider'
			],
			metrics: person(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'c', label: 'Room (°C)', min: 10, max: 35, step: 5, value: 20 }]
			},
			scene: person(20).scene,
			live: (v) => person(Math.min(35, Math.max(10, Number(v.c))))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Everything</b> above absolute zero gives out radiation. Cool things give out mostly infrared.</li><li>As the temperature rises, the glow goes red, orange, yellow, white, then blue-white.</li><li><b>Wien’s law:</b> $\\lambda_{\\max} T = 2.9 \\times 10^{-3}$ m K. A colour gives you a temperature.</li><li><b>Stefan’s law:</b> $P = \\varepsilon \\sigma A T^4$. Twice the kelvin temperature gives 16 times the power.</li><li>You also absorb radiation from your surroundings, so your net loss depends on both temperatures.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: things that swing back and forth, from pendulums to springs.'
			},
			changes: ['− the room', '+ the rods in kelvin', '+ recap card'],
			metrics: {
				temp: 'in kelvin',
				peak: '2.9 × 10⁻³ / T',
				power: 'εσAT⁴'
			},
			scene: {
				entities: {
					...rods(true),
					rules: panel(
						420,
						70,
						350,
						[
							'Everything above 0 K radiates',
							'Hotter: peak at shorter waves',
							'$\\lambda_{\\max} T = 2.9 \\times 10^{-3}$ m K',
							'$P = \\varepsilon \\sigma A T^4$',
							'Net: $\\varepsilon \\sigma A (T^4 - T_0^4)$'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A black surface is heated from 300 K to 900 K, three times the kelvin temperature. The power it radiates becomes…',
			choices: [
				{ text: '3 times as much' },
				{ text: '9 times as much' },
				{ text: '27 times as much' },
				{ text: '81 times as much', correct: true }
			],
			explain: 'Stefan’s law: $P = \\sigma A T^4$, so the power goes up by $3^4 = 81$ times.'
		},
		{
			kind: 'number',
			question:
				'A hot object’s radiation is brightest at a wavelength of 1000 nm ($10^{-6}$ m). Using Wien’s law, $\\lambda_{\\max} T = 2.9 \\times 10^{-3}$ m K, what is its temperature?',
			answer: 2900,
			tolerance: 1,
			unit: 'K',
			explain: '$T = 2.9 \\times 10^{-3} \\div 10^{-6} = 2900$ K.'
		}
	]
};

export default lesson;
