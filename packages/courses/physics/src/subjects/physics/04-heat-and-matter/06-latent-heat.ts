import type { Entity } from '@dfs/engine';
import {
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-heat-and-matter/06-latent-heat.md
 * No physics kit yet. The heating curve sits on hand-made axes (segments and
 * text ticks), because the kit's `axes` always draws the x-axis through 0 and
 * it would run along the melting line. The pan, flames, thermometer, kettle,
 * cup, skin and matka are polygons, segments and counters. Particle ids stay
 * fixed (p0…p15 in the step 3 box) so they slide between states.
 *
 * Numbers (checked with python3), 100 g of ice from −20 °C:
 * warm ice 0.1 × 2100 × 20 = 4200 J; melt 0.1 × 334 000 = 33 400 J;
 * warm water 0.1 × 4200 × 100 = 42 000 J; boil 0.1 × 2 260 000 = 226 000 J.
 * Running totals 4.2, 37.6, 79.6, 305.6 kJ. Burns: water 100 → 37 °C gives
 * 0.01 × 4200 × 63 = 2646 J; steam adds 22 600 J of latent heat: 25 246 J.
 */

type Entities = Record<string, Entity>;

const M = 0.1; // kg
const C_ICE = 2100;
const C_WATER = 4200;
const L_MELT = 334_000;
const L_BOIL = 2_260_000;
// Running energy totals in kJ.
const E_ICE = (M * C_ICE * 20) / 1000; // 4.2
const E_MELT = E_ICE + (M * L_MELT) / 1000; // 37.6
const E_WARM = E_MELT + (M * C_WATER * 100) / 1000; // 79.6
const E_BOIL = E_WARM + (M * L_BOIL) / 1000; // 305.6

type Phase = 'ice' | 'melting' | 'water' | 'boiling' | 'steam';

/** Temperature (°C), phase and share changed (0–1) after E kJ. */
function stateAt(E: number): { T: number; phase: Phase; share: number } {
	if (E < E_ICE) return { T: -20 + (E * 1000) / (M * C_ICE), phase: 'ice', share: 0 };
	if (E < E_MELT) return { T: 0, phase: 'melting', share: (E - E_ICE) / (E_MELT - E_ICE) };
	if (E < E_WARM) return { T: ((E - E_MELT) * 1000) / (M * C_WATER), phase: 'water', share: 0 };
	if (E < E_BOIL) return { T: 100, phase: 'boiling', share: (E - E_WARM) / (E_BOIL - E_WARM) };
	return { T: 100, phase: 'steam', share: 1 };
}

const degC = (T: number) => `${Number(T.toFixed(1))} °C`.replace('-', '−');
const kJ = (E: number) => `${Number(E.toFixed(1))} kJ`;
const PHASE_NAME: Record<Phase, string> = {
	ice: 'ice',
	melting: 'melting',
	water: 'water',
	boiling: 'boiling',
	steam: 'all steam'
};
const FINAL = { temp: '100 °C', energy: kJ(E_BOIL), state: 'all steam' };

// ── The heating-curve graph ─────────────────────────────────────────────────
const F: Frame = { x: 90, y: 60, w: 400, h: 290, xmin: 0, xmax: 320, ymin: -40, ymax: 120 };
const CURVE = [0, -20, E_ICE, 0, E_MELT, 0, E_WARM, 100, E_BOIL, 100];

/** The curve from 0 up to E kJ. */
function curveTo(E: number): number[] {
	const out: number[] = [];
	for (let i = 0; i + 1 < CURVE.length; i += 2) {
		const x = CURVE[i]!;
		if (x >= E) break;
		out.push(x, CURVE[i + 1]!);
	}
	out.push(E, stateAt(Math.min(E, E_BOIL - 1e-9)).T);
	return out;
}

function graph(): Entities {
	const out: Entities = {};
	const x0 = F.x;
	const y0 = F.y + F.h;
	for (let v = 40; v <= 320; v += 40) {
		out[`gx${v}`] = segment(sx(F, v), F.y, sx(F, v), y0, { width: 0.8, tone: 'muted', alpha: 0.4 });
		out[`tx${v}`] = text(sx(F, v), y0 + 18, `${v}`, { size: 14, bold: false });
	}
	for (let v = -20; v <= 120; v += 20) {
		out[`gy${v}`] = segment(x0, sy(F, v), F.x + F.w, sy(F, v), {
			width: 0.8,
			tone: 'muted',
			alpha: 0.4
		});
		out[`ty${v}`] = text(x0 - 14, sy(F, v), `${v}`.replace('-', '−'), {
			size: 14,
			anchor: 'end',
			bold: false
		});
	}
	out.tx0 = text(x0, y0 + 18, '0', { size: 14, bold: false });
	out.tyM40 = text(x0 - 14, y0, '−40', { size: 14, anchor: 'end', bold: false });
	out.axX = segment(x0, y0, F.x + F.w + 14, y0, { width: 2, arrow: 'end' });
	out.axY = segment(x0, y0, x0, F.y - 14, { width: 2, arrow: 'end' });
	out.labY = text(x0 + 12, F.y - 22, 'temperature (°C)', { size: 15, anchor: 'start' });
	out.labX = text(F.x + F.w, y0 + 44, 'energy supplied (kJ)', { size: 15, anchor: 'end' });
	return out;
}

const meltLabel = () =>
	text(sx(F, E_ICE) + 6, sy(F, 0) + 26, 'melting', { size: 15, anchor: 'start', tone: 'blue' });
const boilLabel = () =>
	text(sx(F, (E_WARM + E_BOIL) / 2), sy(F, 100) - 18, 'boiling', { size: 15, tone: 'blue' });

// ── Pan of ice on a flame, with a thermometer ───────────────────────────────
/** A thermometer, bulb at (x, bulbY), scale −40 °C to 120 °C. */
function thermometer(id: string, x: number, bulbY: number, T: number, len = 200): Entities {
	const top = bulbY - 10 - len;
	const zero = bulbY - 20;
	const colTop = zero - ((len - 30) * (T + 40)) / 160;
	return {
		[`${id}Tube`]: rect(x - 7, top, 14, len, { tone: 'muted', fill: 0, width: 2 }),
		[`${id}Col`]: segment(x, bulbY, x, colTop, { width: 6, tone: 'error' }),
		[`${id}Bulb`]: counter(x, bulbY, { r: 11, tone: 'error' }),
		[`${id}Read`]: text(x, top - 18, degC(T), { size: 20, tone: 'error' })
	};
}

function pan(T: number, melted: boolean): Entities {
	const out: Entities = {
		pan: polygon([560, 300, 575, 390, 735, 390, 750, 300], { open: true, width: 4, tone: 'ink' }),
		panH: segment(752, 312, 778, 304, { width: 6 }),
		fl1: polygon([600, 428, 625, 396, 650, 428], { tone: 'accent', fill: 0.7, width: 1.5 }),
		fl2: polygon([660, 428, 685, 396, 710, 428], { tone: 'error', fill: 0.6, width: 1.5 }),
		panL: text(630, 284, melted ? '100 g of water' : '100 g of ice', { size: 17 })
	};
	if (melted)
		out.water = polygon([567, 345, 742, 345, 735, 387, 574, 387], {
			tone: 'blue',
			fill: 0.3,
			width: 0
		});
	else {
		out.ice0 = rect(585, 355, 30, 30, { tone: 'blue', fill: 0.25, width: 2 });
		out.ice1 = rect(622, 355, 30, 30, { tone: 'blue', fill: 0.25, width: 2 });
		out.ice2 = rect(659, 355, 30, 30, { tone: 'blue', fill: 0.25, width: 2 });
		out.ice3 = rect(603, 320, 30, 30, { tone: 'blue', fill: 0.25, width: 2 });
	}
	return { ...out, ...thermometer('th', 716, 372, T) };
}

// ── Step 3: the particle box ────────────────────────────────────────────────
const BOX = { x: 560, y: 190, w: 200, h: 160 };
const PR = 11;
const FLOOR = BOX.y + BOX.h - PR - 1; // 338

/** Seeded pseudo-random number in [0, 1). */
const rnd = (i: number, k: number) => {
	const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return s - Math.floor(s);
};
const jit = (i: number, k: number, a: number) => (rnd(i, k) * 2 - 1) * a;

/** Particle i in the 4 × 4 block of ice (row 0 at the bottom). */
const blockPos = (i: number): [number, number] => [
	BOX.x + 12 + 22 * (i % 4),
	FLOOR - 22 * Math.floor(i / 4)
];
/** Liquid slot for particle i: two touching rows across the floor. */
function liquidPos(i: number): [number, number] {
	const row = Math.floor(i / 4) % 2 === 1 ? 1 : 0;
	const col = i < 8 ? i % 4 : 4 + (i % 4);
	// Rows 0–1 of the block melt in place; rows 2–3 slide to the right half.
	const r = i < 8 ? row : i < 12 ? 1 : 0;
	return [BOX.x + 12 + (r ? 11 : 0) + 22 * col + jit(i, 1, 0.8), FLOOR - 20 * r + jit(i, 2, 0.8)];
}
/** Gas slot for particle i while boiling (upper part of the box) or as all steam. */
function gasPos(slot: number, i: number, full: boolean): [number, number] {
	const c = slot % 4;
	const r = Math.floor(slot / 4);
	const y = full ? BOX.y + 25 + 40 * r : BOX.y + 20 + 30 * r;
	return [BOX.x + 25 + 50 * c + jit(i, 3, 6), y + jit(i, 4, 3)];
}
/** Pool slot k for the k-th particle to melt: rows of 4 on the right of the floor. */
function poolPos(k: number): [number, number] {
	const row = Math.floor(k / 4);
	return [BOX.x + 104 + 22 * (k % 4) + (row % 2 ? 11 : 0), FLOOR - 20 * row];
}
/** The block melts one column at a time from the right, so what is left stays tall. */
const MELT_ORDER = [15, 11, 7, 3, 14, 10, 6, 2, 13, 9, 5, 1, 12, 8, 4, 0];
/** The top liquid row (particles 4–11) boils away first, then the bottom row. */
const BOIL_ORDER = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0, 1, 2, 3];

/** Short motion arrow from a particle, pointing at `a` radians. */
const motion = (x: number, y: number, a: number, len = 14) =>
	segment(
		x + (PR + 2) * Math.cos(a),
		y + (PR + 2) * Math.sin(a),
		x + (PR + 2 + len) * Math.cos(a),
		y + (PR + 2 + len) * Math.sin(a),
		{ arrow: 'end', width: 2, tone: 'muted' }
	);

function particles(E: number): Entities {
	const { phase, share } = stateAt(E);
	const pos: [number, number][] = [];
	const gas = new Set<number>();
	if (phase === 'ice') for (let i = 0; i < 16; i++) pos[i] = blockPos(i);
	else if (phase === 'melting') {
		const n = Math.round(16 * share);
		for (let i = 0; i < 16; i++) pos[i] = blockPos(i);
		// Melted particles pool on the right, three rows deep, until the last row melts.
		for (let k = 0; k < n; k++)
			pos[MELT_ORDER[k]!] = n > 12 ? liquidPos(MELT_ORDER[k]!) : poolPos(k);
		if (n > 12) for (let i = 0; i < 16; i++) pos[i] = liquidPos(i);
	} else if (phase === 'water') for (let i = 0; i < 16; i++) pos[i] = liquidPos(i);
	else {
		const full = phase === 'steam';
		const n = full ? 16 : Math.round(16 * share);
		for (let i = 0; i < 16; i++) pos[i] = liquidPos(i);
		for (let k = 0; k < n; k++) {
			const i = BOIL_ORDER[k]!;
			pos[i] = gasPos(k, i, full);
			gas.add(i);
		}
	}
	const out: Entities = {
		box: rect(BOX.x, BOX.y, BOX.w, BOX.h, { fill: 0, width: 2.5 })
	};
	pos.forEach(([x, y], i) => {
		out[`p${i}`] = counter(x, y, { r: PR, tone: 'blue' });
	});
	// Motion arrows for gas particles: pick a direction that stays clear.
	for (const i of gas) {
		const [x, y] = pos[i]!;
		const start = rnd(i, 5) * 2 * Math.PI;
		for (let t = 0; t < 8; t++) {
			const a = start + (t * Math.PI) / 4;
			const reach = PR + 16;
			const tx = x + reach * Math.cos(a);
			const ty = y + reach * Math.sin(a);
			const inside =
				tx > BOX.x + 4 && tx < BOX.x + BOX.w - 4 && ty > BOX.y + 4 && ty < BOX.y + BOX.h - 4;
			const clear = pos.every(([ox, oy], j) => j === i || Math.hypot(tx - ox, ty - oy) > PR + 4);
			if (inside && clear) {
				out[`m${i}`] = motion(x, y, a);
				break;
			}
		}
	}
	return out;
}

const BOX_TITLE: Record<Phase, string> = {
	ice: 'Ice',
	melting: 'Melting',
	water: 'Water',
	boiling: 'Boiling',
	steam: 'All steam'
};

function explore(E: number) {
	const s = stateAt(E);
	return {
		scene: {
			entities: {
				...graph(),
				curve: plot(F, CURVE, { tone: 'blue' }),
				melt: meltLabel(),
				boil: boilLabel(),
				dot: point(F, E, s.T, { tone: 'accent' }),
				boxT: text(BOX.x + BOX.w / 2, 165, BOX_TITLE[s.phase], { size: 20 }),
				...particles(E)
			}
		},
		metrics: { temp: degC(s.T), energy: kJ(E), state: PHASE_NAME[s.phase] }
	};
}

// ── Step 4: slope versus flat part ──────────────────────────────────────────
/** Arrow directions in degrees (bottom rows point up, so arrows stay in the box). */
const DIR_L = [45, 135, 45, 315, 225, 135, 45, 315, 135];
const DIR_R = [45, 135, 45, 135, 45, 45, 135, 225, 315];

function slopeVsFlat(): Entities {
	const out: Entities = {
		bxL: rect(60, 110, 300, 180, { fill: 0, width: 2.5 }),
		bxR: rect(440, 110, 300, 180, { fill: 0, width: 2.5 }),
		hL: text(210, 88, 'On a slope', { size: 20 }),
		hR: text(590, 88, 'On a flat part', { size: 20 }),
		cL1: text(210, 318, 'particles speed up', { size: 17 }),
		cL2: text(210, 343, 'temperature rises', { size: 16, bold: false }),
		cR1: text(590, 318, 'particles break free', { size: 17 }),
		cR2: text(590, 343, 'temperature stays the same', { size: 16, bold: false }),
		hidden: text(400, 398, 'Latent heat: hidden energy that breaks particles free', {
			size: 18,
			tone: 'accent'
		})
	};
	const left: [number, number][] = [];
	for (let i = 0; i < 9; i++) left.push([170 + 40 * (i % 3), 274 - 40 * Math.floor(i / 3)]);
	const right: [number, number][] = [
		[480, 274],
		[520, 274],
		[560, 274],
		[480, 234],
		[520, 234],
		[630, 268],
		[690, 256],
		[600, 190],
		[680, 170]
	];
	const arrow = (x: number, y: number, deg: number, len: number) => {
		const a = (deg * Math.PI) / 180;
		return segment(
			x + 14 * Math.cos(a),
			y - 14 * Math.sin(a),
			x + (14 + len) * Math.cos(a),
			y - (14 + len) * Math.sin(a),
			{ arrow: 'end', width: 2, tone: 'muted' }
		);
	};
	left.forEach(([x, y], i) => {
		out[`sL${i}`] = counter(x, y, { r: 12, tone: 'blue' });
		out[`aL${i}`] = arrow(x, y, DIR_L[i]!, 18);
	});
	right.forEach(([x, y], i) => {
		out[`sR${i}`] = counter(x, y, { r: 12, tone: 'blue' });
		out[`aR${i}`] = arrow(x, y, DIR_R[i]!, 8);
	});
	return out;
}

// ── Step 6: steam versus boiling water ──────────────────────────────────────
const BAR_X = 220;
const BAR_W = 540;
const PER_J = BAR_W / 26_000;
const J_COOL = 0.01 * C_WATER * 63; // 2646 J
const J_COND = 0.01 * L_BOIL; // 22 600 J
/** 2646, 22 600 (spaces only from five digits, as in the text). */
const fmt = (j: number) =>
	j < 10_000 ? `${Math.round(j)}` : Math.round(j).toLocaleString('en-US').replace(/,/g, ' ');

function burns(revealed: boolean): Entities {
	const out: Entities = {
		spout: polygon([40, 170, 150, 170, 175, 120, 160, 112, 130, 150, 40, 150], {
			tone: 'teal',
			fill: 0.35,
			width: 2
		}),
		st0: counter(180, 92, { r: 10, tone: 'muted', alpha: 0.5 }),
		st1: counter(196, 70, { r: 12, tone: 'muted', alpha: 0.4 }),
		st2: counter(176, 52, { r: 9, tone: 'muted', alpha: 0.35 }),
		cup: polygon([70, 280, 80, 370, 160, 370, 170, 280], { open: true, width: 3 }),
		cupW: polygon([73, 300, 167, 300, 160, 367, 80, 367], { tone: 'blue', fill: 0.3, width: 0 }),
		tS: text(BAR_X, 110, '10 g of steam at 100 °C', { size: 18, anchor: 'start' }),
		tW: text(BAR_X, 290, '10 g of water at 100 °C', { size: 18, anchor: 'start' }),
		oS: rect(BAR_X, 130, BAR_W, 40, { fill: 0, width: 2 }),
		oW: rect(BAR_X, 310, BAR_W, 40, { fill: 0, width: 2 }),
		vS: text(BAR_X + BAR_W, 110, revealed ? `${fmt(J_COND + J_COOL)} J` : '? J', {
			size: 18,
			anchor: 'end',
			tone: revealed ? 'result' : 'unknown'
		}),
		vW: text(BAR_X + BAR_W, 290, revealed ? `${fmt(J_COOL)} J` : '? J', {
			size: 18,
			anchor: 'end',
			tone: revealed ? 'result' : 'unknown'
		}),
		note: text(
			400,
			405,
			revealed ? 'Blue: cooling from 100 °C to 37 °C' : 'Each one cools to 37 °C on your skin',
			{ size: 16, tone: 'muted' }
		)
	};
	const wCond = revealed ? J_COND * PER_J : 0;
	const wCool = revealed ? J_COOL * PER_J : 0;
	out.fCond = rect(BAR_X, 130, wCond, 40, { tone: 'accent', fill: 0.55, width: 0 });
	out.fCoolS = rect(BAR_X + wCond, 130, wCool, 40, { tone: 'blue', fill: 0.6, width: 0 });
	out.fCoolW = rect(BAR_X, 310, wCool, 40, { tone: 'blue', fill: 0.6, width: 0 });
	if (revealed)
		out.lCond = text(BAR_X + wCond / 2, 150, `condensing: ${fmt(J_COND)} J`, { size: 16 });
	return out;
}

// ── Step 7: sweat and a matka ───────────────────────────────────────────────
function sweat(): Entities {
	const out: Entities = {
		skin: rect(40, 340, 470, 50, { tone: 'accent', fill: 0.25, width: 0 }),
		skinL: text(470, 365, 'skin', { size: 16, anchor: 'end' }),
		eL: text(275, 412, 'energy from your skin', { size: 16, tone: 'error' }),
		fastL: text(275, 100, 'the fastest particles escape', { size: 16 }),
		matka: polygon(
			[
				625, 205, 675, 205, 685, 225, 725, 255, 740, 300, 725, 345, 685, 372, 615, 372, 575, 345,
				560, 300, 575, 255, 615, 225
			],
			{ tone: 'accent', fill: 0.4, width: 2.5 }
		),
		rim: rect(612, 192, 76, 13, { tone: 'accent', fill: 0.6, width: 2 }),
		mk1: text(650, 150, 'A matka cools', { size: 17 }),
		mk2: text(650, 175, 'water the same way', { size: 17 })
	};
	// Two rows of sweat particles lying on the skin.
	for (let k = 0; k < 14; k++) out[`w${k}`] = counter(70 + 21 * k, 328, { r: 10, tone: 'blue' });
	const top = [1, 3, 4, 6, 8, 9, 11];
	top.forEach((k, j) => {
		const x = 80.5 + 21 * k;
		out[`u${j}`] = counter(x, 309, { r: 10, tone: 'blue' });
		if (j % 2 === 0)
			out[`ua${j}`] = segment(x, 297, x, 288, { arrow: 'end', width: 2, tone: 'muted' });
	});
	// Fast particles leaving, with long arrows.
	const fast: [number, number, number][] = [
		[150, 210, 100],
		[250, 160, 80],
		[360, 220, 60]
	];
	fast.forEach(([x, y, deg], i) => {
		const a = (deg * Math.PI) / 180;
		out[`f${i}`] = counter(x, y, { r: 10, tone: 'blue' });
		out[`fa${i}`] = segment(
			x + 12 * Math.cos(a),
			y - 12 * Math.sin(a),
			x + 44 * Math.cos(a),
			y - 44 * Math.sin(a),
			{ arrow: 'end', width: 2.5, tone: 'accent' }
		);
	});
	// Energy arrows inside the skin, pointing up into the sweat.
	[120, 230, 340].forEach((x, i) => {
		out[`e${i}`] = segment(x - 8, 386, x - 8, 352, { arrow: 'end', width: 3, tone: 'error' });
	});
	// Drops on the outside of the matka.
	(
		[
			[566, 282],
			[734, 318],
			[700, 362],
			[588, 352]
		] as [number, number][]
	).forEach(([x, y], i) => {
		out[`d${i}`] = counter(x, y, { r: 5, tone: 'blue' });
	});
	return out;
}

// ── Steps 5 and 8: graph with a panel ───────────────────────────────────────
function measured(): Entities {
	const yM = sy(F, 0) + 16;
	const yB = sy(F, 100) + 22;
	return {
		...graph(),
		curve: plot(F, CURVE, { tone: 'blue' }),
		wM: segment(sx(F, E_ICE), yM, sx(F, E_MELT), yM, { arrow: 'both', width: 2, tone: 'accent' }),
		wML: text(sx(F, E_ICE) + 4, yM + 22, 'melting: 33.4 kJ', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		}),
		wB: segment(sx(F, E_WARM), yB, sx(F, E_BOIL), yB, { arrow: 'both', width: 2, tone: 'accent' }),
		wBL: text(sx(F, (E_WARM + E_BOIL) / 2), yB + 22, 'boiling: 226 kJ', {
			size: 15,
			tone: 'accent'
		}),
		work: panel(
			510,
			70,
			250,
			['100 g: 33 400 J', '200 g: 66 800 J', '1 kg: 334 000 J', '$Q = mL$', '$L$ in J/kg'],
			{ title: 'Melting ice at 0 °C', size: 17, highlight: 3, w: 268 }
		)
	};
}

function recapScene(): Entities {
	return {
		...graph(),
		curve: plot(F, CURVE, { tone: 'blue' }),
		melt: meltLabel(),
		boil: boilLabel(),
		rules: panel(
			520,
			70,
			250,
			[
				'Flat: state changes',
				'Slope: temperature changes',
				'$Q = mL$',
				'Ice: 334 000 J/kg',
				'Water: 2 260 000 J/kg'
			],
			{ title: 'Latent heat', size: 17, highlight: 2 }
		)
	};
}

const lesson: LessonInput = {
	id: 'latent-heat',
	title: 'Melting and boiling: latent heat',
	summary:
		'Heat a pan of ice on a steady flame and the thermometer gets stuck at 0 °C for minutes. Where is all that energy going?',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['specific-heat'],
	metrics: [
		{ key: 'temp', label: 'Temperature' },
		{ key: 'energy', label: 'Energy supplied' },
		{ key: 'state', label: 'State' }
	],
	goals: [
		{
			text: 'Describe the heating curve of ice: it rises, stays flat while it melts, rises, and stays flat while it boils',
			step: 3
		},
		{
			text: 'Explain that on the flat parts the energy pulls particles apart instead of speeding them up',
			step: 4
		},
		{ text: 'Work out the energy to melt or boil with $Q = mL$', step: 5 },
		{ text: 'Explain why steam burns worse than boiling water and why sweating cools you', step: 7 }
	],
	steps: [
		{
			short: 'Ice on the stove',
			chapter: 'problem',
			title: 'Heat ice on a steady flame. What does the thermometer do?',
			body: [
				'Take 100 g of ice from the freezer, at −20 °C, and heat it in a pan on a <b>steady flame</b>. The flame gives it the same energy every second, so the energy supplied grows steadily.',
				'You watch the thermometer as the ice warms, melts, and the water heats and boils. What will the graph of temperature against energy look like?'
			],
			changes: [
				'+ empty temperature–energy graph',
				'+ pan of ice on a flame',
				'+ thermometer at −20 °C'
			],
			metrics: { temp: '−20 °C', energy: '0 kJ', state: 'ice' },
			scene: {
				entities: {
					...graph(),
					dot: point(F, 0, -20, { tone: 'accent' }),
					q: text(290, 190, '?', { size: 64, tone: 'unknown' }),
					...pan(-20, false)
				}
			}
		},
		{
			short: 'Stuck at zero',
			chapter: 'predict',
			title: 'What happens while the ice melts?',
			body: [
				'The ice warmed fast, from −20 °C to 0 °C, using only 4.2 kJ. Now it starts to melt. The flame keeps heating at the same rate. What does the thermometer do while the ice melts?'
			],
			revealBody: [
				'The thermometer <b>stays at 0 °C</b> until the very last piece of ice has melted. That takes another 33.4 kJ, about eight times as much as warming the ice did.',
				'The flame never stopped. All that energy went in, and the temperature didn’t move.'
			],
			callout: {
				kind: 'warn',
				text: 'Heating does not always make something hotter. While a substance melts or boils, the energy it takes in changes its state, and its temperature stays the same.'
			},
			changes: [
				'+ curve from −20 °C to 0 °C',
				'~ thermometer: 0 °C',
				'~ (after you answer) + flat line at 0 °C: melting',
				'~ (after you answer) ice → water'
			],
			metrics: { temp: '0 °C', energy: kJ(E_ICE), state: 'melting' },
			predict: {
				question: 'While the ice melts, the thermometer…',
				choices: [
					{
						text: 'keeps rising at the same rate',
						hint: 'The energy keeps coming in, but watch the ice: some of the energy must go into melting it. The thermometer stays put.'
					},
					{ text: 'stays at 0 °C until all the ice has melted', correct: true },
					{
						text: 'drops below 0 °C, because melting ice takes in cold',
						hint: 'There is no such thing as ‘cold’ flowing. Energy only flows into the ice from the flame, and the reading stays at 0 °C.'
					},
					{
						text: 'jumps quickly to 100 °C',
						hint: 'Water can’t boil while there is still ice in it. The mix stays at 0 °C until the ice is gone.'
					}
				]
			},
			scene: {
				entities: {
					...graph(),
					curve: plot(F, curveTo(E_ICE), { tone: 'blue' }),
					dot: point(F, E_ICE, 0, { tone: 'accent' }),
					startL: text(110, 240, 'ice starts to melt', { size: 15, anchor: 'start' }),
					q: text(330, 190, '?', { size: 64, tone: 'unknown' }),
					...pan(0, false)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...graph(),
									curve: plot(F, curveTo(E_MELT), { tone: 'blue' }),
									dot: point(F, E_MELT, 0, { tone: 'accent' }),
									melt: meltLabel(),
									...pan(0, true)
								}
							},
							metrics: { temp: '0 °C', energy: kJ(E_MELT), state: 'water' }
						}
					: {}
		},
		{
			short: 'The heating curve',
			chapter: 'explore',
			title: 'Two flat parts: melting and boiling',
			body: [
				'Drag the slider to feed the ice more energy. Watch the point and the particles.',
				'On the <b>slopes</b>, the temperature rises: first the ice warms, then the water. On the <b>flat parts</b>, the temperature stays put: at 0 °C while the ice melts, and at 100 °C while the water boils.',
				'Boiling is by far the longest part. Turning 100 g of water at 100 °C into steam takes 226 kJ.'
			],
			changes: [
				'− pan, flame and thermometer',
				'+ whole heating curve',
				'+ particle box',
				'+ energy slider'
			],
			metrics: explore(20).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'e', label: 'Energy supplied (kJ)', min: 0, max: 306, step: 2, value: 20 }
				]
			},
			scene: explore(20).scene,
			live: (v) => explore(Number(v.e))
		},
		{
			short: 'Where does it go?',
			chapter: 'insight',
			title: 'On the flat parts, energy pulls particles apart',
			body: [
				'Temperature measures how fast the particles move. On a slope, the energy makes them <b>move faster</b>, so the temperature rises.',
				'On a flat part, the energy does a different job. The particles are held to their neighbours, and pulling them apart takes energy. So the energy <b>breaks particles free</b> and their speed stays the same, and so does the temperature.',
				'This energy is called <b>latent heat</b>. Latent means hidden: it goes in, but no thermometer shows it.'
			],
			callout: {
				kind: 'insight',
				text: 'The energy isn’t lost. When the water freezes again, or the steam condenses back into water, the particles pull back together and give out exactly the same energy.'
			},
			changes: ['− graph and slider', '+ two particle pictures: slope and flat part'],
			metrics: FINAL,
			scene: { entities: slopeVsFlat() }
		},
		{
			short: 'Q = mL',
			chapter: 'derive',
			title: 'Latent heat: energy per kilogram',
			body: [
				'The width of each flat part is the energy needed to change the state. Melting 100 g of ice took 33 400 J. Twice the ice takes twice the energy, 66 800 J, and 1 kg takes 334 000 J.',
				'The energy to change the state of 1 kg is called the <b>specific latent heat</b>, $L$. For any mass, $Q = mL$: energy (J) = mass (kg) × latent heat (J/kg). For ice melting, $L = 334\\,000$ J/kg. For water boiling, $L = 2\\,260\\,000$ J/kg.',
				'Check the boiling flat: $Q = 0.1\\ \\text{kg} \\times 2\\,260\\,000\\ \\text{J/kg} = 226\\,000$ J. That is more than 5 times the 42 000 J it took to heat the water from 0 °C to 100 °C.'
			],
			callout: {
				kind: 'tip',
				text: 'Use $Q = mc\\Delta T$ on the slopes, where the temperature changes. Use $Q = mL$ on the flat parts, where the state changes and the temperature doesn’t.'
			},
			changes: [
				'− particle boxes',
				'+ heating curve with the flat parts measured',
				'+ Q = mL working'
			],
			metrics: FINAL,
			scene: { entities: measured() }
		},
		{
			short: 'Steam burns',
			chapter: 'predict',
			title: 'Steam or boiling water: which burns worse?',
			body: [
				'10 g of steam and 10 g of water, both at 100 °C, touch your skin. Each cools to your body temperature, 37 °C. Which gives your skin more energy?'
			],
			revealBody: [
				'The water cools from 100 °C to 37 °C and gives $0.01 \\times 4200 \\times 63 = 2646$ J.',
				'The steam first <b>condenses</b> into water on your skin, giving out its latent heat: $0.01 \\times 2\\,260\\,000 = 22\\,600$ J. Then that water cools like the other, giving another 2646 J. In total, 25 246 J: about <b>9.5 times as much</b>. That is why a pressure cooker’s whistle of steam is so dangerous.'
			],
			changes: [
				'− graph and panel',
				'+ steam and boiling water, 10 g each',
				'~ (after you answer) energy bars fill'
			],
			metrics: { temp: '100 °C', energy: '—', state: 'steam vs water' },
			predict: {
				question: 'Which gives your skin more energy?',
				choices: [
					{
						text: 'The same: both are at 100 °C',
						hint: 'Same temperature doesn’t mean same energy to give. Steam must turn back into water first, and that gives out its latent heat.'
					},
					{
						text: 'The boiling water: water holds heat better than a gas',
						hint: 'Water does hold a lot of heat, but the steam is water too, plus 2260 J of latent heat in every gram, given out as it condenses.'
					},
					{ text: 'The steam', correct: true }
				]
			},
			scene: { entities: burns(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: burns(true) } } : {})
		},
		{
			short: 'Sweat cools you',
			chapter: 'insight',
			title: 'Why sweating cools you down',
			body: [
				'Sweat is water on your skin. Its particles move at different speeds, and the fastest ones escape into the air: the water <b>evaporates</b>. To break free, each one takes energy, and it takes it from your skin.',
				'Every gram of sweat that evaporates carries away more than 2000 J. Your skin loses that energy, so <b>you cool down</b>.',
				'A clay matka works the same way. Water seeps through tiny holes and evaporates from the outside, taking energy from the water inside and keeping it cool.'
			],
			callout: {
				kind: 'concept',
				text: 'Boiling happens at 100 °C, with bubbles all through the water. Evaporation happens at any temperature, only from the surface.'
			},
			changes: ['− kettle, cup and bars', '+ sweat on skin, fast particles escaping', '+ matka'],
			metrics: { temp: '37 °C', energy: '—', state: 'sweat → vapour' },
			scene: { entities: sweat() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>While a substance <b>melts or boils</b>, its temperature stays the same, even though it takes in energy.</li><li>That energy, the <b>latent heat</b>, pulls particles apart instead of speeding them up.</li><li>$Q = mL$. Ice melting: $L = 334\\,000$ J/kg. Water boiling: $L = 2\\,260\\,000$ J/kg.</li><li>Freezing and condensing give the same energy back. That is why steam burns worse than boiling water.</li><li>Evaporation takes energy from what is left behind, so sweat cools you.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: pour hot water into cold. Where does the energy go, and what temperature do you end up with?'
			},
			changes: ['− skin and matka', '+ heating curve', '+ recap card'],
			metrics: FINAL,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'How much energy melts 0.5 kg of ice at 0 °C, in joules? (Ice: $L = 334\\,000$ J/kg.)',
			answer: 167000,
			unit: 'J',
			explain: '$Q = mL = 0.5 \\times 334\\,000 = 167\\,000$ J.'
		},
		{
			kind: 'choice',
			question:
				'Water is boiling on a stove at 100 °C. You turn the flame up higher. The water’s temperature…',
			choices: [
				{ text: 'rises above 100 °C' },
				{ text: 'stays at 100 °C, but it boils away faster', correct: true },
				{ text: 'drops' },
				{ text: 'rises a little, then falls' }
			],
			explain:
				'While it boils, the extra energy pulls particles apart into steam instead of making them faster.'
		}
	]
};

export default lesson;
