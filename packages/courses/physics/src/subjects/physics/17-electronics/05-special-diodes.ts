import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	card,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-electronics/05-special-diodes.md
 * No physics kit yet: diodes are a `polygon` triangle and a bar `segment`
 * (an LED adds two arrows out, a solar cell two arrows in, a Zener bent
 * ends); bands, electrons and holes are drawn as in 01-semiconductors;
 * photons are wave packets drawn with `plot` on a scene-unit frame, as in
 * 15-quantum/02-photons.
 *
 * Numbers: λ ≈ 1240 / Eg (nm, eV); turn-on V ≈ Eg / e. Red 650 nm 1.91 eV,
 * green 530 nm 2.34 eV, blue 460 nm 2.70 eV. Silicon 1.12 eV → 1107 nm;
 * 1500 nm → 0.83 eV. Cell 0.156 m square: 0.0243 m², 9.0 A in full sun,
 * 0.5 V, 4.5 W, 18%. Zener 5.1 V with 100 Ω: I = (Vs − 5.1) / 100.
 */

type Entities = Record<string, Entity>;

const HC = 1240;
const VZ = 5.1;
const RZ = 100;

/** Round to at most 2 decimals and drop trailing zeros. */
const fmt = (n: number) => String(Number(n.toFixed(2)));

/** Colour name and tone for light of a given wavelength (nm), as in photons. */
function colourOf(nm: number): { name: string; tone: Tone } {
	if (nm > 750) return { name: 'infrared', tone: 'muted' };
	if (nm > 620) return { name: 'red', tone: 'error' };
	if (nm > 590) return { name: 'orange', tone: 'accent' };
	if (nm > 570) return { name: 'yellow', tone: 'given' };
	if (nm > 495) return { name: 'green', tone: 'result' };
	if (nm >= 450) return { name: 'blue', tone: 'blue' };
	if (nm >= 380) return { name: 'violet', tone: 'unknown' };
	return { name: 'ultraviolet', tone: 'unknown' };
}

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

/** A photon: a wave packet from (x0, y0) to (x1, y1), `wl` scene units per wave. */
function packet(x0: number, y0: number, x1: number, y1: number, wl: number, amp = 8) {
	const len = Math.hypot(x1 - x0, y1 - y0);
	const ux = (x1 - x0) / len;
	const uy = (y1 - y0) / len;
	const n = Math.max(24, Math.round(len / 2));
	const pts: number[] = [];
	for (let i = 0; i <= n; i++) {
		const s = (i / n) * len;
		const off = amp * Math.sin((Math.PI * i) / n) * Math.sin((2 * Math.PI * s) / wl);
		pts.push(x0 + ux * s - uy * off, y0 + uy * s + ux * off);
	}
	return pts;
}

// ── Circuit symbols ─────────────────────────────────────────────────────────

interface DiodeOpts {
	/** LED: arrows out. Solar cell: arrows in. */
	arrows?: 'out' | 'in';
	zener?: boolean;
}

/** A diode pointing right, centred on (x, y), with wires to x ± 60. */
function diode(id: string, x: number, y: number, o: DiodeOpts = {}): Entities {
	const out: Entities = {
		[`${id}W1`]: segment(x - 60, y, x - 18, y, { width: 3 }),
		[`${id}T`]: polygon([x - 18, y - 18, x - 18, y + 18, x + 14, y], { tone: 'ink', fill: 0.85 }),
		[`${id}B`]: segment(x + 14, y - 18, x + 14, y + 18, { width: 3 }),
		[`${id}W2`]: segment(x + 14, y, x + 60, y, { width: 3 })
	};
	if (o.zener) {
		out[`${id}Z1`] = segment(x + 14, y - 18, x + 8, y - 24, { width: 3 });
		out[`${id}Z2`] = segment(x + 14, y + 18, x + 20, y + 24, { width: 3 });
	}
	if (o.arrows === 'out') {
		out[`${id}A1`] = segment(x - 6, y - 22, x + 6, y - 40, { width: 2, arrow: 'end' });
		out[`${id}A2`] = segment(x + 8, y - 22, x + 20, y - 40, { width: 2, arrow: 'end' });
	} else if (o.arrows === 'in') {
		out[`${id}A1`] = segment(x - 18, y - 44, x - 6, y - 26, { width: 2, arrow: 'end' });
		out[`${id}A2`] = segment(x - 4, y - 44, x + 8, y - 26, { width: 2, arrow: 'end' });
	}
	return out;
}

/** An LED with a soft glow behind it. */
function led(id: string, x: number, y: number, tone: Tone, glow: number, r = 40): Entities {
	return {
		[`${id}Glow`]: circle(x, y, r, { tone, filled: true, alpha: glow }),
		...diode(id, x, y, { arrows: 'out' })
	};
}

const LAMP_R = 16;
function lamp(id: string, x: number, y: number, glow: number): Entities {
	const d = LAMP_R * 0.7;
	return {
		[`${id}Glow`]: circle(x, y, 27, { tone: 'given', filled: true, alpha: glow }),
		[`${id}C`]: circle(x, y, LAMP_R, { tone: 'ink' }),
		[`${id}X1`]: segment(x - d, y - d, x + d, y + d, { width: 2 }),
		[`${id}X2`]: segment(x - d, y + d, x + d, y - d, { width: 2 })
	};
}

// ── Step 1: three LEDs ──────────────────────────────────────────────────────
const LEDS: [id: string, x: number, name: string, tone: Tone, volts: string][] = [
	['r', 160, 'red LED', 'error', '1.9 V'],
	['g', 400, 'green LED', 'result', '2.3 V'],
	['b', 640, 'blue LED', 'blue', '2.7 V']
];

function threeLeds(): Entities {
	const out: Entities = {};
	for (const [id, x, name, tone, volts] of LEDS) {
		Object.assign(out, led(`led${id}`, x, 160, tone, 0.35));
		out[`led${id}N`] = text(x, 228, name, { size: 17, tone });
		out[`led${id}V`] = text(x, 256, `lights at ${volts}`, { size: 16 });
	}
	out.q1 = text(400, 335, 'Why a different voltage for each colour?', {
		size: 22,
		tone: 'unknown'
	});
	out.q2 = text(400, 375, 'What sets the colour?', { size: 18, tone: 'unknown' });
	return out;
}

// ── Step 2: an electron falls across the gap ────────────────────────────────
const PX_PER_EV = 60;
const VB_TOP = 360;

function fall(g: number) {
	const nm = Math.round(HC / g);
	const c = colourOf(nm);
	const cbBot = VB_TOP - g * PX_PER_EV;
	const entities: Entities = {
		axis: segment(50, 410, 50, 110, { width: 2.5, arrow: 'end' }),
		axisL: text(50, 94, 'energy', { size: 15 }),
		vb: rect(90, VB_TOP, 260, 50, { tone: 'accent', fill: 0.45 }),
		vbL: text(270, 385, 'full band', { size: 15, tone: 'ink' }),
		cb: rect(90, cbBot - 50, 260, 50, { tone: 'muted', fill: 0.06 }),
		cbL: text(270, cbBot - 25, 'empty band', { size: 15, tone: 'muted' }),
		el: counter(140, cbBot - 25, { r: 8, tone: 'accent' }),
		hole: circle(140, 385, 9, { tone: 'result', dashed: true }),
		drop: segment(140, cbBot - 13, 140, 372, { width: 2.5, tone: 'accent', arrow: 'end' }),
		gapA: segment(375, cbBot, 375, VB_TOP, { width: 2.5, tone: 'result', arrow: 'both' }),
		gapL: text(388, (cbBot + VB_TOP) / 2, `${g.toFixed(1)} eV`, {
			size: 16,
			anchor: 'start',
			tone: 'result'
		}),
		photon: plot(S, packet(450, 200, 570, 200, nm / 20, 9), { tone: c.tone, width: 2.5 }),
		photonL: text(510, 236, 'photon', { size: 15, tone: c.tone }),
		work: panel(
			590,
			110,
			185,
			[`$E_g$ = ${g.toFixed(1)} eV`, '$\\lambda \\approx 1240 / E_g$', `$=$ ${nm} nm`],
			{ title: `${c.name.charAt(0).toUpperCase()}${c.name.slice(1)} light`, size: 16 }
		)
	};
	return {
		scene: { entities },
		metrics: { gap: `${g.toFixed(1)} eV`, lam: `${nm} nm`, volt: '?' }
	};
}

// ── Step 3: twice the current ───────────────────────────────────────────────
function doubled(revealed: boolean): Entities {
	return {
		head: text(210, 100, '10 mA → 20 mA', { size: 22 }),
		...led('ledr', 210, 200, 'error', revealed ? 0.7 : 0.35, revealed ? 52 : 40),
		ledrN: text(210, 275, 'red LED', { size: 17, tone: 'error' }),
		c0: card(620, 150, 'Colour: ?', {
			w: 300,
			h: 60,
			size: 17,
			tone: 'unknown',
			back: 'Colour: still red, 653 nm',
			backTone: 'error',
			flip: revealed ? 1 : 0
		}),
		c1: card(620, 270, 'Brightness: ?', {
			w: 300,
			h: 60,
			size: 17,
			tone: 'unknown',
			back: 'Brightness: about double',
			backTone: 'result',
			flip: revealed ? 1 : 0
		})
	};
}

// ── Step 5: a solar cell lit by one photon ─────────────────────────────────
type Light = 'red' | 'ir';
const LIGHT: Record<Light, { nm: number; title: string; lines: string[] }> = {
	red: {
		nm: 650,
		title: 'Red light, 650 nm',
		lines: ['photon: 1.91 eV', 'gap: 1.12 eV', 'more than the gap:', 'frees an electron']
	},
	ir: {
		nm: 1500,
		title: 'Infrared, 1500 nm',
		lines: ['photon: 0.83 eV', 'gap: 1.12 eV', 'less than the gap:', 'it passes through']
	}
};

function solarJunction(l: Light) {
	const d = LIGHT[l];
	const on = l === 'red';
	const entities: Entities = {
		pBlk: rect(80, 150, 230, 110, { tone: 'accent', fill: 0.12 }),
		pL: text(105, 172, 'p', { size: 22, tone: 'accent' }),
		nBlk: rect(310, 150, 230, 110, { tone: 'blue', fill: 0.12 }),
		nL: text(515, 172, 'n', { size: 22, tone: 'blue' }),
		jn: rect(280, 150, 60, 110, { tone: 'muted', dashed: true, fill: 0 }),
		field: segment(334, 242, 286, 242, { width: 2.5, tone: 'ink', arrow: 'end' }),
		fieldL: text(310, 282, 'junction field', { size: 15 }),
		wl: segment(100, 260, 100, 360, { width: 3 }),
		wb0: segment(100, 360, 200 - LAMP_R, 360, { width: 3 }),
		wb1: segment(200 + LAMP_R, 360, 520, 360, { width: 3 }),
		wr: segment(520, 260, 520, 360, { width: 3 }),
		...lamp('lamp', 200, 360, on ? 0.7 : 0),
		photon: plot(
			S,
			on ? packet(280, 32, 308, 196, d.nm / 20) : packet(280, 32, 330, 330, d.nm / 20),
			{ tone: colourOf(d.nm).tone, width: 2.5 }
		),
		el: counter(on ? 440 : 310, 205, { r: 8, tone: 'accent', alpha: on ? 1 : 0 }),
		elA: segment(345, 205, 426, 205, { width: 2, tone: 'accent', arrow: 'end', alpha: on ? 1 : 0 }),
		hole: circle(on ? 180 : 310, 205, 9, { tone: 'result', dashed: true, alpha: on ? 1 : 0 }),
		holeA: segment(275, 205, 194, 205, {
			width: 2,
			tone: 'result',
			arrow: 'end',
			alpha: on ? 1 : 0
		}),
		status: text(310, 405, on ? 'current flows' : 'no current', {
			size: 17,
			tone: on ? 'result' : 'muted'
		}),
		work: panel(560, 120, 215, d.lines, { title: d.title, size: 16 })
	};
	return {
		scene: { entities },
		metrics: { gap: '1.12 eV', lam: `${d.nm} nm`, volt: '?' }
	};
}

// ── Step 6: one cell in more or less sunlight ───────────────────────────────
const FS: Frame = { x: 340, y: 80, w: 210, h: 240, xmin: 0, xmax: 1000, ymin: 0, ymax: 10 };
const amps = (sun: number) => (9.0 * sun) / 1000;

function sunlit(sun: number) {
	const I = amps(sun);
	const a = sun / 1000;
	const entities: Entities = {
		sunL: text(150, 32, 'sunlight', { size: 15, tone: 'muted' }),
		ray0: segment(95, 52, 115, 120, { width: 3, tone: 'given', arrow: 'end', alpha: a }),
		ray1: segment(150, 52, 150, 120, { width: 3, tone: 'given', arrow: 'end', alpha: a }),
		ray2: segment(205, 52, 185, 120, { width: 3, tone: 'given', arrow: 'end', alpha: a }),
		cell: rect(60, 140, 180, 180, { tone: 'blue', fill: 0.35 }),
		bus0: segment(120, 140, 120, 320, { width: 2.5, tone: 'muted' }),
		bus1: segment(180, 140, 180, 320, { width: 2.5, tone: 'muted' }),
		cellL: text(150, 345, 'one cell, 15.6 cm square', { size: 15 }),
		graph: axes(FS, {
			xstep: 250,
			ystep: 2,
			xlabel: 'sunlight (W/m²)',
			ylabel: 'current (A)'
		}),
		line: plot(FS, [0, 0, 1000, 9], { tone: 'blue' }),
		now: point(FS, sun, I, { tone: 'result', guides: true }),
		work: panel(
			585,
			100,
			190,
			[`current: ${fmt(I)} A`, 'voltage: ≈ 0.5 V', `power: ${fmt(0.5 * I)} W`],
			{ title: `Sunlight: ${sun} W/m²`, size: 16 }
		),
		note: text(400, 410, 'A panel joins 60 cells in a row: 30 V, 270 W in full sun.', {
			size: 16
		})
	};
	for (let i = 0; i < 5; i++)
		entities[`fin${i}`] = segment(60, 170 + 30 * i, 240, 170 + 30 * i, {
			width: 1.2,
			tone: 'muted'
		});
	return {
		scene: { entities },
		metrics: { gap: '1.12 eV', lam: 'under 1107 nm', volt: '0.5 V' }
	};
}

// ── Step 7: the Zener circuit ───────────────────────────────────────────────
const FZ: Frame = { x: 610, y: 110, w: 150, h: 190, xmin: 0, xmax: 12, ymin: 0, ymax: 8 };
const TOP = 120;
const BOT = 330;
const MID = 225;
const ZX = 400;
const MX = 510;

function zener(vs: number) {
	const vout = Math.min(vs, VZ);
	const mA = Math.max(0, ((vs - VZ) / RZ) * 1000);
	const entities: Entities = {
		// supply on the left, + at the top
		wl0: segment(100, TOP, 100, MID - 6, { width: 3 }),
		cellP: segment(78, MID - 6, 122, MID - 6, { width: 3 }),
		cellN: segment(89, MID + 6, 111, MID + 6, { width: 7 }),
		wl1: segment(100, MID + 6, 100, BOT, { width: 3 }),
		supL: text(70, MID, `${vs} V`, { size: 17, anchor: 'end', tone: 'accent' }),
		// top wire with the resistor
		wt0: segment(100, TOP, 218, TOP, { width: 3 }),
		res: rect(218, TOP - 13, 64, 26, { fill: 0, width: 2.5 }),
		wt1: segment(282, TOP, MX, TOP, { width: 3 }),
		resL: text(250, TOP - 32, '100 Ω', { size: 16 }),
		curL: text(250, TOP - 62, `current ${fmt(mA)} mA`, { size: 16, tone: 'result' }),
		// Zener, pointing up: connected backwards
		wz0: segment(ZX, TOP, ZX, MID - 14, { width: 3 }),
		zBar: segment(ZX - 18, MID - 14, ZX + 18, MID - 14, { width: 3 }),
		zT1: segment(ZX - 18, MID - 14, ZX - 24, MID - 8, { width: 3 }),
		zT2: segment(ZX + 18, MID - 14, ZX + 24, MID - 20, { width: 3 }),
		zTri: polygon([ZX - 18, MID + 18, ZX + 18, MID + 18, ZX, MID - 14], {
			tone: 'ink',
			fill: 0.85
		}),
		wz1: segment(ZX, MID + 18, ZX, BOT, { width: 3 }),
		zL: text(385, 285, 'Zener, 5.1 V', { size: 15, anchor: 'end' }),
		// voltmeter across the Zener
		wm0: segment(MX, TOP, MX, MID - 15, { width: 3 }),
		vm: circle(MX, MID, 15, { tone: 'ink' }),
		vmV: text(MX, MID, 'V', { size: 15 }),
		wm1: segment(MX, MID + 15, MX, BOT, { width: 3 }),
		read: text(532, MID - 2, `${fmt(vout)} V`, { size: 17, anchor: 'start', tone: 'accent' }),
		readL: text(532, MID + 22, 'output', { size: 14, anchor: 'start', tone: 'muted' }),
		wb: segment(100, BOT, MX, BOT, { width: 3 }),
		// output against supply
		graph: axes(FZ, { xstep: 4, ystep: 2, xlabel: 'supply (V)', ylabel: 'output (V)' }),
		curve: plot(FZ, [0, 0, VZ, VZ, 12, VZ], { tone: 'blue' }),
		now: point(FZ, vs, vout, { tone: 'result' })
	};
	return {
		scene: { entities },
		metrics: { gap: '1.12 eV', lam: 'none', volt: `${fmt(vout)} V` }
	};
}

// ── Step 8: the three symbols ───────────────────────────────────────────────
function symbols(): Entities {
	return {
		...diode('sLed', 90, 120, { arrows: 'out' }),
		sLedL: text(170, 120, 'LED: light out', { size: 16, anchor: 'start' }),
		...diode('sSol', 90, 230, { arrows: 'in' }),
		sSolL: text(170, 230, 'solar cell: light in', { size: 16, anchor: 'start' }),
		...diode('sZen', 90, 340, { zener: true }),
		sZenL: text(170, 340, 'Zener: holds 5.1 V', { size: 16, anchor: 'start' })
	};
}

const LED_RED = { gap: '1.9 eV', lam: '653 nm', volt: '1.9 V' };

const lesson: LessonInput = {
	id: 'special-diodes',
	title: 'LEDs, solar cells and Zener diodes',
	summary:
		'A red LED lights at 1.9 V and a blue one needs 2.7 V. The energy gap explains why, and run backwards, the same junction becomes a solar cell.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['pn-junction', 'photons'],
	metrics: [
		{ key: 'gap', label: 'Energy gap' },
		{ key: 'lam', label: 'Wavelength' },
		{ key: 'volt', label: 'Voltage' }
	],
	goals: [
		{
			text: 'Explain how an LED makes light and find its colour from the energy gap, $\\lambda \\approx 1240/E_g$',
			step: 2
		},
		{ text: 'Explain why an LED’s turn-on voltage is about $E_g/e$', step: 4 },
		{
			text: 'Explain how a solar cell turns photons into a current, and why only photons above the gap count',
			step: 5
		},
		{ text: 'Describe how a Zener diode holds a voltage steady', step: 7 }
	],
	steps: [
		{
			short: 'Three LEDs',
			chapter: 'problem',
			title: 'Why does each colour need its own voltage?',
			body: [
				'A string of festival lights has red, green and blue <b>LEDs</b> (light-emitting diodes). Each one is a p–n junction that glows when current flows forwards through it.',
				'Turn the voltage up slowly and they don’t all light together: red starts at about 1.9 V, green at 2.3 V and blue at 2.7 V. <b>Why does each colour need its own voltage?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'An LED is a diode: it lets current through one way only, from p to n, like the diodes in a rectifier.'
			},
			changes: ['+ three LEDs', '+ their turn-on voltages', '+ the question'],
			metrics: { gap: '?', lam: '?', volt: '?' },
			scene: { entities: threeLeds() }
		},
		{
			short: 'Light from the gap',
			chapter: 'explore',
			title: 'An electron falls, a photon flies out',
			body: [
				'At the junction of a forward-biased LED, electrons from the n side meet holes from the p side. An electron in the empty band <b>falls into a hole</b> in the full band and loses energy equal to the gap. That energy leaves as one <b>photon</b>.',
				'Drag the slider to try materials with different gaps. A photon’s energy is $E = hf$, so with $\\lambda$ in nm, $\\lambda \\approx 1240/E_g$. A bigger gap gives a bluer photon.'
			],
			callout: {
				kind: 'concept',
				text: 'Makers choose the gap by choosing the material: gallium arsenide (1.4 eV) gives the infrared in a TV remote; indium gallium nitride (2.7 eV) gives blue.'
			},
			changes: [
				'− LEDs',
				'+ bands with an electron falling into a hole',
				'+ the photon it gives out',
				'+ gap slider'
			],
			metrics: fall(1.9).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'gap', label: 'Energy gap (eV)', min: 1.4, max: 3.1, step: 0.1, value: 1.9 }
				]
			},
			scene: fall(1.9).scene,
			live: (v) => fall(Math.min(3.1, Math.max(1.4, Math.round(Number(v.gap) * 10) / 10)))
		},
		{
			short: 'More current',
			chapter: 'predict',
			title: 'Double the current: what changes?',
			body: [
				'You double the current through the red LED, from 10 mA to 20 mA. What happens to its light?'
			],
			revealBody: [
				'<b>It gets brighter, but stays the same red.</b> Twice the current means twice as many electrons fall across the gap each second, so twice as many photons.',
				'Each photon still carries the gap’s energy, 1.9 eV, so the colour can’t change. You met this with photons: a stronger source sends more photons, not bigger ones.'
			],
			changes: [
				'− bands',
				'+ red LED, current doubled',
				'~ (after you answer) the cards turn over'
			],
			metrics: { gap: '1.9 eV', lam: '?', volt: '?' },
			predict: {
				question: 'Twice the current through a red LED…',
				choices: [
					{
						text: 'it turns orange or blue: more current gives more energetic light',
						hint: 'Each photon’s energy is the fall across the gap, and the gap hasn’t changed.'
					},
					{ text: 'it gets brighter and stays the same red', correct: true },
					{
						text: 'it stays as bright but turns a deeper red',
						hint: 'More electrons crossing each second means more falls, so more photons each second.'
					}
				]
			},
			scene: { entities: doubled(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: doubled(true) },
							metrics: { gap: '1.9 eV', lam: '653 nm', volt: '?' }
						}
					: {}
		},
		{
			short: 'Why 1.9 V?',
			chapter: 'derive',
			title: 'Each electron must pay for a photon',
			body: [
				'A battery of voltage $V$ gives each electron that passes through it an energy $eV$: 1 eV for every volt. To make a photon of energy $E_g$, an electron must bring at least $E_g$.',
				'So an LED lights only once $V$ reaches about $E_g/e$: <b>1.9 V for red, 2.3 V for green, 2.7 V for blue</b>. A bigger gap means bluer light and a higher turn-on voltage. That answers the question from the start.'
			],
			callout: {
				kind: 'tip',
				text: 'Real LEDs need a little more than $E_g/e$ (a blue one about 3 V), because some energy is lost as heat on the way.'
			},
			changes: ['− LED and cards', '+ table of gaps and turn-on voltages', '+ the rule'],
			metrics: LED_RED,
			scene: {
				entities: {
					tbl: table(
						90,
						70,
						[
							['LED', 'wavelength', '$E_g = 1240/\\lambda$', 'turns on at'],
							['red', '650 nm', '1.91 eV', 'about 1.9 V'],
							['green', '530 nm', '2.34 eV', 'about 2.3 V'],
							['blue', '460 nm', '2.70 eV', 'about 2.7 V']
						],
						{ colW: [120, 160, 180, 160], rowH: 52, header: true, size: 17 }
					),
					rule: text(400, 335, '$eV \\geq E_g$, so $V \\approx E_g / e$', { size: 26 }),
					ruleL: text(400, 390, '1 V gives each electron 1 eV', { size: 17, tone: 'muted' })
				}
			}
		},
		{
			short: 'Run it backwards',
			chapter: 'insight',
			title: 'A solar cell: light in, current out',
			body: [
				'An LED turns current into light. A <b>solar cell</b> does the reverse. It is a wide silicon p–n junction with light falling on it.',
				'A photon with more energy than the gap lifts an electron across it, making an electron and a hole. The junction’s electric field pushes the electron to the n side and the hole to the p side, so <b>current flows round the circuit</b>. Switch to infrared and see what happens.'
			],
			callout: {
				kind: 'concept',
				text: 'Silicon can only use photons above 1.12 eV: wavelengths shorter than $1240/1.12 = 1107$ nm. Most of sunlight is like that.'
			},
			changes: [
				'− table',
				'+ silicon junction in a circuit, lit by one photon',
				'+ red / infrared switch'
			],
			metrics: solarJunction('red').metrics,
			interact: {
				kind: 'toggle',
				key: 'light',
				label: 'Light',
				value: 'red',
				options: [
					{ value: 'red', label: 'Red light, 650 nm' },
					{ value: 'ir', label: 'Infrared, 1500 nm' }
				]
			},
			scene: solarJunction('red').scene,
			live: (v) => solarJunction(String(v.light) === 'ir' ? 'ir' : 'red')
		},
		{
			short: 'More sunlight',
			chapter: 'explore',
			title: 'More light, more current',
			body: [
				'Drag the sunlight. Each photon absorbed sends about one electron round the circuit, so <b>the current grows in step with the light</b>: 9 A from one cell in full sun (1000 W/m²).',
				'The voltage hardly changes. It is set by the gap: a working silicon cell gives about 0.5 V. To get a useful voltage, a panel joins many cells in a row: 60 cells give 30 V. (We treat the voltage as fixed; in dim light it drops a little.)'
			],
			callout: {
				kind: 'insight',
				text: 'Full sun brings $1000 \\times 0.0243 = 24$ W onto the cell, and it delivers 4.5 W: about 18%. The rest warms the cell.'
			},
			changes: [
				'− junction',
				'+ one solar cell, graph of current against sunlight',
				'+ sunlight slider'
			],
			metrics: sunlit(500).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'sun', label: 'Sunlight (W/m²)', min: 0, max: 1000, step: 100, value: 500 }
				]
			},
			scene: sunlit(500).scene,
			live: (v) => sunlit(Math.min(1000, Math.max(0, Math.round(Number(v.sun) / 100) * 100)))
		},
		{
			short: 'Zener diode',
			chapter: 'explore',
			title: 'A diode that holds the voltage steady',
			body: [
				'A diode connected backwards blocks. But push harder and at a certain reverse voltage, the <b>breakdown voltage</b>, it suddenly lets current through. A <b>Zener diode</b> is made to break down at an exact voltage, here 5.1 V.',
				'Drag the supply. Below 5.1 V nothing flows and the output follows the supply. Above it, the Zener lets through just enough current to keep its own voltage at 5.1 V, and the resistor takes the rest. This keeps a charger’s output steady.'
			],
			callout: {
				kind: 'warn',
				text: 'Breakdown doesn’t wreck a Zener diode: it is built to work there. The resistor keeps the current small; without it the current would grow until the diode overheated.'
			},
			changes: ['− solar cell and graph', '+ Zener circuit and output graph', '+ supply slider'],
			metrics: zener(9).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'vs', label: 'Supply (V)', min: 0, max: 12, step: 1, value: 9 }]
			},
			scene: zener(9).scene,
			live: (v) => zener(Math.min(12, Math.max(0, Math.round(Number(v.vs)))))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In an <b>LED</b>, electrons fall across the gap and each gives out a photon of energy $E_g$: $\\lambda \\approx 1240/E_g$ nm.</li><li>A bigger gap gives bluer light and a higher turn-on voltage, $V \\approx E_g/e$. More current gives more photons: brighter, same colour.</li><li>A <b>solar cell</b> runs backwards: photons above the gap make electron–hole pairs, and the junction’s field drives them round the circuit.</li><li>A <b>Zener diode</b> breaks down at an exact reverse voltage and holds it steady.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put two junctions back to back, and a tiny current can control a big one. That is the transistor.'
			},
			changes: ['− Zener circuit and graph', '+ the three symbols', '+ recap card'],
			metrics: LED_RED,
			scene: {
				entities: {
					...symbols(),
					rules: panel(
						410,
						60,
						365,
						[
							'LED: electron falls, photon out',
							'$\\lambda \\approx 1240 / E_g$ (nm, eV)',
							'Turn-on voltage $\\approx E_g / e$',
							'More current: brighter, same colour',
							'Solar cell: light in, current out',
							'Zener: holds its breakdown voltage'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'An LED’s band gap is 2.0 eV. Using $\\lambda \\approx 1240/E_g$, what wavelength does it give out?',
			answer: 620,
			tolerance: 1,
			unit: 'nm',
			explain: '$\\lambda \\approx 1240/2.0 = 620$ nm, orange-red light.'
		},
		{
			kind: 'choice',
			question: 'Compared with a red LED, a blue LED needs…',
			choices: [
				{ text: 'a lower turn-on voltage' },
				{ text: 'a higher turn-on voltage', correct: true },
				{ text: 'the same turn-on voltage' },
				{ text: 'no voltage, as it makes its own' }
			],
			explain:
				'Blue photons carry more energy, so the gap is bigger and $V \\approx E_g/e$ is higher.'
		},
		{
			kind: 'choice',
			question: 'A Zener diode is used in a circuit to…',
			choices: [
				{ text: 'give out light' },
				{ text: 'turn light into current' },
				{ text: 'hold a steady voltage, connected in reverse', correct: true },
				{ text: 'let current through both ways equally' }
			],
			explain: 'It breaks down at an exact reverse voltage and keeps that voltage across it.'
		}
	]
};

export default lesson;
