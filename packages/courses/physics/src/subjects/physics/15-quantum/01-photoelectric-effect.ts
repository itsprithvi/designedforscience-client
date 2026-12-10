import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-quantum/01-photoelectric-effect.md
 * No physics kit yet: the photocell is polygon rects (tube, plate, collector),
 * segment wires and a circle ammeter; light beams are sine waves drawn with
 * `plot` on a scene-unit frame (wavelength in proportion to the real one);
 * electrons are blue counters with speed arrows. Stable ids: lamp, w<i>
 * (beams), e<i>/ea<i> (electrons and arrows), amp, ampR.
 *
 * h = 6.63 × 10⁻³⁴ J s, e = 1.60 × 10⁻¹⁹ C, c = 3.00 × 10⁸ m/s, potassium φ = 2.30 eV.
 * f₀ = 5.55 × 10¹⁴ Hz (540 nm). hf: 4.5 → 1.86 eV; 7.5 → 3.11 eV (KE 0.81); 10 → 4.14 eV (KE 1.84).
 */

type Entities = Record<string, Entity>;

const H = 6.63e-34;
const E = 1.6e-19;
const C = 3e8;
const PHI = 2.3; // eV, potassium
const F0 = (PHI * E) / H / 1e14; // 5.55 (× 10¹⁴ Hz)

/** Photon energy in eV for a frequency in units of 10¹⁴ Hz. */
const photon = (f14: number) => (H * f14 * 1e14) / E;
/** Kinetic energy of the fastest electrons, eV (negative = none come out). */
const keMax = (f14: number) => photon(f14) - PHI;
const nm = (f14: number) => Math.round((C / (f14 * 1e14)) * 1e9);
const hz = (f14: number) =>
	f14 >= 10
		? `$${(f14 / 10).toFixed(1)} \\times 10^{15}$ Hz`
		: `$${f14.toFixed(1)} \\times 10^{14}$ Hz`;
const ev = (x: number) => `${x.toFixed(2)} eV`;

/** Colour name and tone for light of a given frequency. */
function colourOf(f14: number): { name: string; tone: Tone } {
	const l = nm(f14);
	if (l > 620) return { name: 'red', tone: 'error' };
	if (l > 590) return { name: 'orange', tone: 'accent' };
	if (l > 570) return { name: 'yellow', tone: 'given' };
	if (l > 495) return { name: 'green', tone: 'result' };
	if (l > 450) return { name: 'blue', tone: 'blue' };
	if (l >= 380) return { name: 'violet', tone: 'unknown' };
	return { name: 'ultraviolet', tone: 'unknown' };
}

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

/**
 * A sine wave from (x0, y0) to (x1, y1): `wl` scene units per wave, amplitude
 * `amp`. With `packet`, the wiggle swells and fades (one photon).
 */
function waveLine(
	x0: number,
	y0: number,
	x1: number,
	y1: number,
	wl: number,
	amp: number,
	packet = false
) {
	const len = Math.hypot(x1 - x0, y1 - y0);
	const ux = (x1 - x0) / len;
	const uy = (y1 - y0) / len;
	const n = Math.max(24, Math.round(len / 2));
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const s = (i / n) * len;
		const env = packet ? Math.sin((Math.PI * i) / n) : 1;
		const off = amp * env * Math.sin((2 * Math.PI * s) / wl);
		pts.push(x0 + ux * s - uy * off, y0 + uy * s + ux * off);
	}
	return pts;
}

// ── the photocell ───────────────────────────────────────────────────────────
const PLATE_X = 221; // plate's lit face
const LAMP = { x: 70, y: 120 };

function tube(current: string): Entities {
	return {
		tube: rect(180, 80, 360, 240, { tone: 'muted', fill: 0.05 }),
		tubeL: text(360, 300, 'vacuum', { size: 15, tone: 'muted' }),
		plate: rect(205, 120, 16, 160, { tone: 'muted', fill: 0.8 }),
		plateL: text(213, 100, 'potassium', { size: 15 }),
		coll: rect(505, 120, 16, 160, { tone: 'muted', fill: 0.8 }),
		collL: text(505, 100, 'collector', { size: 15 }),
		wA: segment(213, 280, 213, 380, { width: 2 }),
		wB: segment(213, 380, 338, 380, { width: 2 }),
		wC: segment(382, 380, 513, 380, { width: 2 }),
		wD: segment(513, 380, 513, 280, { width: 2 }),
		amp: circle(360, 380, 22, { tone: 'ink' }),
		ampA: text(360, 380, 'A', { size: 18 }),
		ampR: text(430, 380, current, {
			size: 17,
			anchor: 'start',
			tone: current === '0 μA' ? 'error' : 'ink'
		})
	};
}

/** Lamp and `n` beams of light of frequency f14 falling on the plate. */
function lampBeams(f14: number, n: number, big = false): Entities {
	const { tone } = colourOf(f14);
	const out: Entities = {
		lamp: counter(LAMP.x, LAMP.y, { r: big ? 32 : 24, tone }),
		lampL: text(LAMP.x, LAMP.y + 50, 'lamp', { size: 15, tone: 'muted' })
	};
	const wl = nm(f14) / 30;
	for (let i = 0; i < n; i++) {
		const t = n === 1 ? 0.5 : i / (n - 1);
		out[`w${i}`] = plot(
			S,
			waveLine(LAMP.x + 26, LAMP.y - 10 + 20 * t, PLATE_X - 18, 135 + 130 * t, wl, 4),
			{
				tone,
				width: 2
			}
		);
	}
	return out;
}

/** `n` electrons leaving the plate, each with an arrow for its speed (KE in eV). */
function electrons(n: number, ke: number): Entities {
	const out: Entities = {};
	if (ke <= 0) return out;
	const len = 30 + 120 * Math.sqrt(ke / 1.84);
	for (let i = 0; i < n; i++) {
		const y = n === 1 ? 200 : 140 + (120 * i) / (n - 1);
		out[`e${i}`] = counter(240, y, { r: 7, tone: 'blue' });
		out[`ea${i}`] = segment(252, y, 252 + len, y, { arrow: 'end', tone: 'blue', width: 2.5 });
	}
	return out;
}

const current = (f14: number, b: number) => (keMax(f14) > 0 ? `${b} μA` : '0 μA');

// ── steps 1–2 ───────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...tube('0 μA'),
		...lampBeams(4.5, 3),
		p1: text(670, 130, 'bright red →', { size: 17, tone: 'error' }),
		p2: text(670, 155, 'no electrons', { size: 17 }),
		p3: text(670, 205, 'dim violet →', { size: 17, tone: 'unknown' }),
		p4: text(670, 230, 'electrons, at once', { size: 17 }),
		p5: text(670, 290, 'Why?', { size: 28, tone: 'unknown' })
	};
}

function brighterRed(revealed: boolean) {
	return {
		scene: {
			entities: {
				...tube(revealed ? '0 μA' : '? μA'),
				...lampBeams(4.5, 8, true),
				lampX: text(LAMP.x, 50, '10 × brighter', { size: 16, tone: 'error' }),
				...(revealed
					? {
							p1: text(670, 180, 'still no', { size: 20, tone: 'error' }),
							p2: text(670, 210, 'electrons', { size: 20, tone: 'error' })
						}
					: { p1: text(670, 195, 'Electrons?', { size: 22, tone: 'unknown' }) })
			}
		},
		metrics: { f: hz(4.5), bright: '10 × brighter', I: revealed ? '0 μA' : '?', KE: '?' }
	};
}

// ── step 3: colour and brightness ───────────────────────────────────────────
function explore(f14: number, b: number) {
	const { name, tone } = colourOf(f14);
	const ke = keMax(f14);
	const out = ke > 0;
	return {
		scene: {
			entities: {
				...tube(current(f14, b)),
				...lampBeams(f14, b),
				...electrons(b, ke),
				c1: text(670, 110, `${name} light`, { size: 18, tone }),
				c2: text(670, 136, nm(f14) < 380 ? `${nm(f14)} nm (invisible)` : `${nm(f14)} nm`, {
					size: 17
				}),
				v1: text(670, 200, out ? 'electrons out' : 'no electrons,', {
					size: 18,
					tone: out ? 'result' : 'error'
				}),
				v2: text(670, 226, out ? 'at once' : 'at any brightness', {
					size: 18,
					tone: out ? 'result' : 'error'
				})
			}
		},
		metrics: { f: hz(f14), bright: `${b}`, I: current(f14, b), KE: out ? ev(ke) : 'none' }
	};
}

// ── step 4: the graph ───────────────────────────────────────────────────────
const G: Frame = { x: 80, y: 60, w: 420, h: 320, xmin: 0, xmax: 10, ymin: -2.5, ymax: 2 };
const MEASURED = [6, 7, 7.5, 9, 10];

function graph(): Entities {
	const line = (f: number) => keMax(f);
	return {
		gAx: axes(G, { xstep: 1, ystep: 1, ylabel: 'fastest electron (eV)' }),
		gXL: text(G.x + G.w / 2, G.y + G.h + 25, 'frequency (× 10¹⁴ Hz)', { size: 15 }),
		gBack: plot(G, sample(G, line, 20, 0, F0), { tone: 'muted', dashed: true }),
		gLine: plot(G, sample(G, line, 20, F0, 10), {
			tone: 'accent',
			dots: MEASURED.flatMap((f) => [f, keMax(f)])
		}),
		gF0: point(G, F0, 0, { tone: 'result', label: '$f_0$', labelPos: 'nw' }),
		gPhi: point(G, 0, -PHI, { tone: 'error', label: '−2.30 eV', labelPos: 'ne' }),
		work: panel(
			525,
			70,
			255,
			[
				'Crosses zero at',
				'$f_0 = 5.55 \\times 10^{14}$ Hz',
				'Slope:',
				'$4.14 \\times 10^{-15}$ eV per Hz',
				'$= 6.63 \\times 10^{-34}$ J s',
				'Meets the energy axis',
				'at $-2.30$ eV'
			],
			{ title: 'What the line tells you', size: 16 }
		)
	};
}

// ── step 5: one photon, one electron ────────────────────────────────────────
type Light = 'red' | 'violet' | 'uv';
const LIGHTS: Record<Light, number> = { red: 4.5, violet: 7.5, uv: 10 };
const BASE = 390;
const PER_EV = 80;
const PHI_Y = BASE - PHI * PER_EV; // 206

function packets(light: Light) {
	const f14 = LIGHTS[light];
	const { tone } = colourOf(f14);
	const hf = photon(f14);
	const ke = hf - PHI;
	const out = ke > 0;
	const top = BASE - hf * PER_EV;
	const len = out ? 30 + 120 * Math.sqrt(ke / 1.84) : 0;
	return {
		scene: {
			entities: {
				plate: rect(60, 100, 30, 260, { tone: 'muted', fill: 0.8 }),
				plateL: text(75, 80, 'potassium', { size: 15 }),
				ph: plot(S, waveLine(330, 130, 200, 196, nm(f14) / 20, 12, true), { tone, width: 2.5 }),
				phA: segment(190, 201, 140, 226, { arrow: 'end', tone, width: 2.5 }),
				phL: text(300, 100, 'one photon, $E = hf$', { size: 17, tone }),
				el: counter(out ? 120 : 80, out ? 290 : 240, { r: 8, tone: 'blue' }),
				...(out
					? { elA: segment(134, 290, 134 + len, 290, { arrow: 'end', tone: 'blue', width: 2.5 }) }
					: {
							elL: text(140, 300, 'electron stays', { size: 15, anchor: 'start', tone: 'error' })
						}),
				base: segment(440, BASE, 770, BASE, { width: 2 }),
				barLow: rect(470, out ? PHI_Y : top, 80, out ? BASE - PHI_Y : BASE - top, {
					tone: out ? 'muted' : 'error',
					fill: 0.5
				}),
				barHigh: rect(470, top, 80, out ? PHI_Y - top : 0, {
					tone: 'result',
					fill: 0.6,
					alpha: out ? 1 : 0
				}),
				phiLine: segment(440, PHI_Y, 770, PHI_Y, { dashed: true, tone: 'ink', width: 2 }),
				phiL: text(770, PHI_Y + 18, 'escape cost', { size: 15, anchor: 'end' }),
				phiL2: text(770, PHI_Y + 38, '$\\phi$ = 2.30 eV', { size: 15, anchor: 'end' }),
				hfL: text(510, top - 16, `$hf$ = ${ev(hf)}`, { size: 16, tone }),
				keL: out
					? text(565, (PHI_Y + top) / 2, `KE = ${ev(ke)}`, {
							size: 16,
							anchor: 'start',
							tone: 'result'
						})
					: text(665, 310, 'not enough to escape', { size: 16, tone: 'error' }),
				eq: text(230, 400, '$hf = \\phi + KE_{max}$', { size: 24 })
			}
		},
		metrics: { f: hz(f14), bright: '3', I: out ? '3 μA' : '0 μA', KE: out ? ev(ke) : 'none' }
	};
}

// ── step 6: twice as bright ─────────────────────────────────────────────────
function doubled(revealed: boolean) {
	const b = revealed ? 4 : 2;
	return {
		scene: {
			entities: {
				...tube(`${b} μA`),
				...lampBeams(7.5, b),
				...electrons(b, keMax(7.5)),
				...(revealed
					? {
							q1: text(670, 180, 'each still', { size: 18, tone: 'result' }),
							q2: text(670, 206, ev(keMax(7.5)), { size: 18, tone: 'result' })
						}
					: {
							q1: text(670, 180, 'brightness × 2', { size: 18 }),
							q2: text(670, 206, '→ ?', { size: 22, tone: 'unknown' })
						})
			}
		},
		metrics: { f: hz(7.5), bright: `${b}`, I: `${b} μA`, KE: ev(keMax(7.5)) }
	};
}

// ── step 7: worked example and your turn ────────────────────────────────────
function yourTurn(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					60,
					365,
					[
						'$f = c/\\lambda = 1.00 \\times 10^{15}$ Hz',
						'$E = hf = 6.63 \\times 10^{-19}$ J',
						'$E = 4.14$ eV',
						'$KE_{max} = 4.14 - 2.30 = 1.84$ eV',
						'$V_s = 1.84$ V'
					],
					{ title: 'Worked: ultraviolet, 300 nm', size: 17, highlight: 3 }
				),
				turn: panel(
					410,
					60,
					365,
					revealed
						? [
								'$f = 6.67 \\times 10^{14}$ Hz',
								'$E = 4.42 \\times 10^{-19}$ J $= 2.76$ eV',
								'$KE_{max} = 2.76 - 2.30 = 0.46$ eV',
								'$V_s = 0.46$ V'
							]
						: ['$f = c/\\lambda = ?$', '$E = hf = ?$', '$KE_{max} = ?$'],
					{ title: 'Your turn: blue, 450 nm', size: 17, highlight: 2 }
				),
				k1: text(
					400,
					330,
					'$h = 6.63 \\times 10^{-34}$ J s,  $c = 3.00 \\times 10^{8}$ m/s,  $e = 1.60 \\times 10^{-19}$ C',
					{
						size: 16,
						w: 700
					}
				),
				k2: text(400, 365, 'potassium: $\\phi = 2.30$ eV', { size: 16 })
			}
		},
		metrics: {
			f: '$6.67 \\times 10^{14}$ Hz',
			bright: 'any',
			I: '—',
			KE: revealed ? '0.46 eV' : '?'
		}
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...tube('3 μA'),
		...lampBeams(7.5, 3),
		...electrons(3, keMax(7.5)),
		rules: panel(
			550,
			70,
			230,
			[
				'$E = hf$ per photon',
				'$KE_{max} = hf - \\phi$',
				'Below $f_0$: nothing',
				'Brighter: more electrons',
				'Higher $f$: faster ones',
				'$KE_{max} = eV_s$'
			],
			{ title: 'Rules', size: 15 }
		)
	};
}

const lesson: LessonInput = {
	id: 'photoelectric-effect',
	title: 'The photoelectric effect',
	summary:
		'Bright red light can’t knock a single electron out of potassium, but dim violet light can, instantly. Explaining why changed physics — light comes in packets.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['electromagnetic-spectrum', 'electric-potential'],
	metrics: [
		{ key: 'f', label: 'Frequency' },
		{ key: 'bright', label: 'Brightness' },
		{ key: 'I', label: 'Current' },
		{ key: 'KE', label: 'Fastest electron' }
	],
	goals: [
		{
			text: 'Describe the three surprises: a threshold frequency, brightness changes only the number of electrons, and no delay',
			step: 3
		},
		{
			text: 'Read the threshold frequency and Planck’s constant from a graph of electron energy against frequency',
			step: 4
		},
		{ text: 'Explain the results with photons: $hf = \\phi + KE_{max}$', step: 5 },
		{
			text: 'Calculate the fastest electron’s energy and the stopping potential for a given light',
			step: 7
		}
	],
	steps: [
		{
			short: 'Light on a metal',
			chapter: 'problem',
			title: 'Why can’t bright red light free an electron?',
			body: [
				'Shine light on a clean piece of the metal potassium inside a vacuum tube, and electrons can be knocked out of it. They fly to the collector, and the ammeter shows a current. This is the <b>photoelectric effect</b>.',
				'Here is the strange part. Bright red light knocks out <b>no</b> electrons at all. A dim violet lamp knocks them out straight away. <b>Why?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'The tube has no air in it, so the electrons can fly across without bumping into air molecules.'
			},
			changes: ['+ vacuum tube with a potassium plate', '+ bright red lamp', '+ ammeter: 0 μA'],
			metrics: { f: hz(4.5), bright: '3', I: '0 μA', KE: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'What if the red light is far brighter?',
			body: [
				'Light is a wave, and a brighter wave carries more energy. So what happens if you make the red light 10 times brighter?'
			],
			revealBody: [
				'<b>Still nothing.</b> However bright you make it, red light frees no electrons from potassium, even if you wait for hours.',
				'This puzzled physicists. In the wave picture, more energy should free electrons, or at least free them after a while. Something about light was missing.'
			],
			changes: ['~ lamp 10 times brighter', '~ (after you answer) current stays 0 μA'],
			metrics: brighterRed(false).metrics,
			predict: {
				question: 'With 10 times brighter red light…',
				choices: [
					{
						text: 'electrons come out: brighter light carries more energy',
						hint: 'That is what the wave picture predicts, but the ammeter still reads 0. Brightness is not what frees an electron.'
					},
					{
						text: 'electrons come out after a while, once they soak up enough energy',
						hint: 'Physicists expected a delay too. None comes, even after hours of red light.'
					},
					{ text: 'still no electrons come out', correct: true },
					{
						text: 'electrons come out, but slowly',
						hint: 'No electrons come out at all, slow or fast. Something other than brightness must decide.'
					}
				]
			},
			scene: brighterRed(false).scene,
			live: ({ revealed }) => brighterRed(revealed === true)
		},
		{
			short: 'Colour and brightness',
			chapter: 'explore',
			title: 'Change the colour, change the brightness',
			body: [
				'Now change the colour, which means changing the light’s <b>frequency</b> $f$: how many waves arrive each second. Red light is about $4.5 \\times 10^{14}$ Hz, violet about $7.5 \\times 10^{14}$ Hz.',
				'Below a sharp cut-off, between 5.5 and $6.0 \\times 10^{14}$ Hz, no electrons come out at any brightness. Above it, they come out at once. <b>Brightness sets how many; frequency sets how fast.</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Electron energies are tiny, so we measure them in electronvolts. 1 eV is the energy an electron gains crossing 1 V: $1.60 \\times 10^{-19}$ J.'
			},
			changes: [
				'+ frequency and brightness sliders',
				'+ electrons, with speed arrows',
				'+ colour readout'
			],
			metrics: explore(4.5, 3).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'f', label: 'Frequency (× 10¹⁴ Hz)', min: 4, max: 10, step: 0.5, value: 4.5 },
					{ key: 'b', label: 'Brightness', min: 1, max: 5, step: 1, value: 3 }
				]
			},
			scene: explore(4.5, 3).scene,
			live: (v) => explore(Number(v.f), Number(v.b))
		},
		{
			short: 'A straight line',
			chapter: 'derive',
			title: 'Plot the fastest electrons',
			body: [
				'To measure the fastest electrons, make the collector negative and turn up its voltage until the current just stops. This <b>stopping potential</b> $V_s$ in volts equals the fastest electron’s energy in eV: $KE_{max} = eV_s$.',
				'Plot $KE_{max}$ against frequency and the points lie on a <b>straight line</b>. It crosses zero at the threshold, $f_0 = 5.55 \\times 10^{14}$ Hz. Extended back, it meets the energy axis at −2.30 eV.',
				'Its slope is $4.14 \\times 10^{-15}$ eV per Hz. Multiply by $1.60 \\times 10^{-19}$ J per eV: $6.63 \\times 10^{-34}$ J s. Every metal gives the same slope.'
			],
			callout: {
				kind: 'insight',
				text: 'Robert Millikan spent years on this experiment, expecting to prove the photon idea wrong. His straight lines proved it right, and measured $h$.'
			},
			changes: [
				'− tube',
				'+ graph of fastest-electron energy against frequency',
				'+ what the line tells you'
			],
			metrics: { f: hz(10), bright: '3', I: '3 μA', KE: ev(keMax(10)) },
			scene: { entities: graph() }
		},
		{
			short: 'Packets of light',
			chapter: 'insight',
			title: 'Einstein’s idea: photons',
			body: [
				'In 1905 Einstein suggested that light arrives in tiny packets of energy, later called <b>photons</b>. Each carries $E = hf$, where $h = 6.63 \\times 10^{-34}$ J s is Planck’s constant.',
				'One photon gives all its energy to one electron. To escape, the electron must spend at least the <b>work function</b> $\\phi$: 2.30 eV for potassium. What is left is its kinetic energy: <b>$hf = \\phi + KE_{max}$</b>.',
				'That is exactly the straight line: slope $h$, zero at $f_0 = \\phi / h$. And there is no waiting: one photon frees one electron at once.'
			],
			callout: {
				kind: 'tip',
				text: '“Max” because some electrons lose extra energy on their way out from deeper in the metal. The fastest ones lose only $\\phi$.'
			},
			changes: [
				'− graph',
				'+ one photon and one electron',
				'+ energy bar with the escape cost',
				'+ red / violet / ultraviolet switch'
			],
			metrics: packets('violet').metrics,
			interact: {
				kind: 'toggle',
				key: 'light',
				label: 'Light',
				value: 'violet',
				options: [
					{ value: 'red', label: 'Red' },
					{ value: 'violet', label: 'Violet' },
					{ value: 'uv', label: 'Ultraviolet' }
				]
			},
			scene: packets('violet').scene,
			live: (v) => {
				const k = String(v.light);
				return packets(k === 'red' || k === 'uv' ? k : 'violet');
			}
		},
		{
			short: 'Twice as bright',
			chapter: 'predict',
			title: 'Double the violet light',
			body: [
				'The violet lamp frees electrons with up to 0.81 eV. You double its brightness. What happens?'
			],
			revealBody: [
				'Twice as bright means <b>twice as many photons</b> each second, each still carrying 3.11 eV. So twice as many electrons come out, and the current doubles, but the fastest still have 0.81 eV.'
			],
			callout: {
				kind: 'warn',
				text: 'Brightness is the number of photons, not the energy of each one. To get faster electrons, raise the frequency; brighter light only gives more of them.'
			},
			changes: [
				'− photon and energy bar',
				'+ violet lamp on the tube',
				'~ (after you answer) four beams, four electrons, 4 μA'
			],
			metrics: doubled(false).metrics,
			predict: {
				question: 'With the violet lamp twice as bright…',
				choices: [
					{
						text: 'the fastest electrons get twice the energy: 1.62 eV',
						hint: 'Each photon still carries 3.11 eV. Brighter light means more photons, not bigger ones.'
					},
					{ text: 'twice as many electrons, still at most 0.81 eV', correct: true },
					{
						text: 'nothing changes',
						hint: 'More photons can free more electrons. Watch the ammeter.'
					},
					{
						text: 'the electrons come out sooner',
						hint: 'They already come out at once: each one needs just one photon.'
					}
				]
			},
			scene: doubled(false).scene,
			live: ({ revealed }) => doubled(revealed === true)
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Blue light on potassium',
			body: [
				'On the left is the working for ultraviolet light, 300 nm. Follow the same steps for blue light, 450 nm. What is the energy of the fastest electrons, in eV?'
			],
			revealBody: [
				'$f = \\frac{3.00 \\times 10^8}{450 \\times 10^{-9}} = 6.67 \\times 10^{14}$ Hz, so $E = hf = 4.42 \\times 10^{-19}$ J. Divide by $1.60 \\times 10^{-19}$: 2.76 eV.',
				'$KE_{max} = 2.76 - 2.30 = 0.46$ eV, and the stopping potential is 0.46 V.'
			],
			changes: [
				'− tube',
				'+ worked example',
				'+ your turn',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The fastest electrons have … eV.',
				answer: 0.46,
				tolerance: 0.02,
				hints: [
					{
						values: [2.76, 2.8],
						text: 'That is the photon’s energy. The electron spends 2.30 eV of it escaping.'
					},
					{
						values: [5.06],
						text: 'Subtract the work function, don’t add it: the escape costs energy.'
					}
				],
				otherHint:
					'Find $f = c/\\lambda$, then $E = hf$ in joules, divide by $1.60 \\times 10^{-19}$ to get eV, and subtract 2.30 eV.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Light frees electrons from a metal only above a <b>threshold frequency</b> $f_0$, however bright it is.</li><li>Light comes in <b>photons</b>, each with energy $E = hf$; one photon frees at most one electron, at once.</li><li><b>$KE_{max} = hf - \\phi$</b>, where $\\phi$ is the metal’s work function; $f_0 = \\phi / h$.</li><li>Brighter light: more photons, more electrons, more current. Higher frequency: faster electrons.</li><li>Measure $KE_{max}$ with the stopping potential: $KE_{max} = eV_s$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if light comes in packets, how big is each packet, and how many does a lamp send out each second?'
			},
			changes: ['− panels', '+ recap card'],
			metrics: { f: hz(7.5), bright: '3', I: '3 μA', KE: ev(keMax(7.5)) },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Photons of 3.1 eV fall on a metal with work function 2.2 eV. What stopping potential halts the fastest electrons?',
			answer: 0.9,
			tolerance: 0.01,
			unit: 'V',
			explain:
				'$KE_{max} = hf - \\phi = 3.1 - 2.2 = 0.9$ eV, and $KE_{max} = eV_s$ gives $V_s = 0.9$ V.'
		},
		{
			kind: 'choice',
			question:
				'Light above the threshold frequency shines on a metal. You double the light’s frequency. The fastest electrons’ kinetic energy…',
			choices: [
				{ text: 'doubles exactly' },
				{ text: 'more than doubles', correct: true },
				{ text: 'stays the same' },
				{ text: 'halves' }
			],
			explain:
				'$KE_{max} = hf - \\phi$. Doubling $hf$ while $\\phi$ stays fixed adds a whole $hf$, so $KE_{max}$ more than doubles.'
		}
	]
};

export default lesson;
