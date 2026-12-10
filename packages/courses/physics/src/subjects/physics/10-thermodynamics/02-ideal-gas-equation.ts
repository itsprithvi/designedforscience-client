import type { Entity } from '@dfs/engine';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-thermodynamics/02-ideal-gas-equation.md
 * No physics kit yet: the weather balloon is a filled circle on a string
 * segment with a rect instrument box; the syringe is rects and segments (as in
 * gas-pressure-and-volume) lying in a rect water bath beside a thermometer
 * (rect tube, segment column, counter bulb); the mole cube is two squares and
 * four edges. Persistent ids: lo* / hi* (balloons), sy* (syringe), a* (air
 * particles), th* (thermometer), fH* / fC* (flasks).
 *
 * Numbers (checked with python3): Charles's law at 100 kPa, V = 0.2 mL/K × T:
 * 270, 300, 330, 360, 390 K → 54, 60, 66, 72, 78 mL. Balloon
 * V₂ = 4.0 × (100 ÷ 25) × (225 ÷ 300) = 12 m³ (radius × ∛3 = 1.44: 50 → 72).
 * R = 101 300 × 0.0224 ÷ 273 = 8.31. n = 100 000 × 4.0 ÷ (8.31 × 300) = 160.4
 * mol; 160 × 6.02 × 10²³ = 9.6 × 10²⁵. With 27 for T: 1783 mol; with 100 for
 * p: 0.160 mol.
 */

type Entities = Record<string, Entity>;

/** Seeded pseudo-random number in [0, 1) for particle i, channel k. */
const rnd = (i: number, k: number) => {
	const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return s - Math.floor(s);
};
/** Seeded jitter in [−a, a]. */
const jit = (i: number, k: number, a: number) => (rnd(i, k) * 2 - 1) * a;

// ── Weather balloon ─────────────────────────────────────────────────────────
interface BalloonOpts {
	dashed?: boolean;
	/** Draw the string and instrument box. */
	payload?: boolean;
}

function balloon(id: string, cx: number, cy: number, r: number, o: BalloonOpts = {}): Entities {
	const out: Entities = {
		[`${id}Bal`]: circle(cx, cy, r, {
			tone: o.dashed ? 'unknown' : 'blue',
			filled: !o.dashed,
			dashed: o.dashed
		})
	};
	if (o.payload !== false) {
		out[`${id}Str`] = segment(cx, cy + r, cx, cy + r + 22, { width: 1.5, tone: 'muted' });
		out[`${id}Box`] = rect(cx - 13, cy + r + 22, 26, 20, { tone: 'muted', fill: 0.5, width: 2 });
	}
	return out;
}

const LO = { x: 130, y: 300, r: 50 };
const HI = { x: 330, y: 140, r: 72 };

/** Both balloons: the high one is a dashed "?" (step 1) or the 12 m³ answer. */
function balloons(solved: boolean): Entities {
	const out: Entities = {
		ground: segment(40, 410, 430, 410, { width: 4, tone: 'muted' }),
		...balloon('lo', LO.x, LO.y, LO.r),
		loL1: text(195, 280, 'Ground', { size: 17, anchor: 'start' }),
		loL2: text(195, 305, '100 kPa, 300 K', { size: 16, anchor: 'start', tone: 'muted' }),
		loL3: text(195, 330, '4.0 m³', { size: 17, anchor: 'start', tone: 'given' }),
		rise: segment(172, 262, 262, 205, { width: 2.5, dashed: true, arrow: 'end', tone: 'muted' }),
		hiL1: text(140, 100, '10 km up', { size: 17 }),
		hiL2: text(140, 125, '25 kPa, 225 K', { size: 16, tone: 'muted' }),
		hiL3: text(140, 152, solved ? '12 m³' : '? m³', {
			size: 18,
			tone: solved ? 'result' : 'unknown'
		})
	};
	if (solved) Object.assign(out, balloon('hi', HI.x, HI.y, HI.r));
	else {
		Object.assign(out, balloon('hi', HI.x, HI.y, 60, { dashed: true, payload: false }));
		out.hiQ = text(HI.x, HI.y, '?', { size: 40, tone: 'unknown' });
	}
	return out;
}

// ── Step 2: syringe with a free plunger in a water bath ─────────────────────
const BX = 150; // left end of the barrel
const PER_ML = 5; // 80 mL = 400 units
const SY = 200;
const BH = 60;
const TEMPS = [270, 300, 330, 360, 390];
const volAt = (T: number) => (60 * T) / 300;

function thermometer(T: number): Entities {
	// Column from the bulb (y 255) up to y 120 at 400 K; 250 K sits at y 235.
	const top = 235 - ((T - 250) / 150) * 115;
	return {
		thTube: rect(68, 108, 14, 150, { tone: 'muted', fill: 0, width: 2 }),
		thCol: segment(75, 255, 75, top, { width: 6, tone: 'error' }),
		thBulb: counter(75, 258, { r: 11, tone: 'error' }),
		thRead: text(75, 88, `${T} K`, { size: 18, tone: 'error' })
	};
}

function charles(t: number) {
	const T = TEMPS.includes(t) ? t : 300;
	const vol = volAt(T);
	const head = BX + PER_ML * vol;
	const out: Entities = {
		bath: rect(40, 130, 540, 140, { tone: 'blue', fill: 0.15, width: 2 }),
		syFill: rect(BX, SY - BH / 2, head - BX, BH, { tone: 'muted', fill: 0.1, width: 0 }),
		syBarrel: rect(BX, SY - BH / 2, 80 * PER_ML, BH, { fill: 0, width: 2.5 }),
		syTip: rect(BX - 30, SY - 8, 30, 16, { fill: 0, width: 2 }),
		syHead: rect(head, SY - BH / 2 + 3, 12, BH - 6, { tone: 'ink', fill: 0.6, width: 2 }),
		syRod: segment(head + 12, SY, head + 92, SY, { width: 6 }),
		syThumb: segment(head + 92, SY - 24, head + 92, SY + 24, { width: 8 }),
		airL: text(BX, 150, `Air: ${vol} mL at 100 kPa`, { size: 17, anchor: 'start' }),
		...thermometer(T),
		vt: panel(150, 300, 400, [`${vol} mL ÷ ${T} K = 0.2 mL per K`], {
			title: 'V ÷ T',
			size: 18,
			highlight: 0
		})
	};
	for (let k = 1; k <= 8; k++) {
		const x = BX + 50 * k;
		out[`syT${k}`] = segment(x, SY + BH / 2 - 10, x, SY + BH / 2, { width: 2 });
		out[`syTL${k}`] = text(x, SY + BH / 2 + 15, String(10 * k), {
			size: 14,
			tone: 'muted',
			bold: false
		});
	}
	const len = head - BX;
	const rows = [4, 3, 3];
	let n = 0;
	rows.forEach((count, r) => {
		for (let c = 0; c < count; c++) {
			const x =
				BX + ((c + (r === 0 ? 0.5 : 0.65 - 0.15 * r)) / count) * len + jit(n, 1, 0.04 * len);
			out[`a${n}`] = counter(x, SY + (r - 1) * 18 + jit(n, 2, 1.5), { r: 6, tone: 'muted' });
			n++;
		}
	});
	return {
		scene: { entities: out },
		metrics: { p: '100 kPa', V: `${vol} mL`, T: `${T} K`, n: 'fixed' }
	};
}

// ── Step 3: three laws, one rule ────────────────────────────────────────────
function threeLaws(): Entities {
	return {
		laws: table(
			40,
			80,
			[
				['Keep fixed', 'What stays the same', 'Name'],
				['temperature', '$pV$', 'Boyle'],
				['volume', '$p \\div T$', 'pressure law'],
				['pressure', '$V \\div T$', 'Charles']
			],
			{ colW: [130, 170, 130], rowH: 44, size: 16 }
		),
		all: text(255, 300, 'All three: $\\frac{pV}{T}$ stays the same', {
			size: 22,
			tone: 'result'
		}),
		moves: panel(
			480,
			70,
			290,
			[
				'1 → A: warm it, $V$ fixed',
				'$p_A = p_1 \\times T_2 \\div T_1$',
				'A → 2: squeeze it, $T$ fixed',
				'$p_2 V_2 = p_A V_1$',
				'$\\frac{p_2 V_2}{T_2} = \\frac{p_1 V_1}{T_1}$'
			],
			{ title: 'Two moves', size: 16, highlight: 4 }
		)
	};
}

// ── Step 4 and recap: balloon working ───────────────────────────────────────
const balloonWork = () =>
	panel(
		470,
		80,
		300,
		[
			'$\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$',
			'$V_2 = V_1 \\times \\frac{p_1}{p_2} \\times \\frac{T_2}{T_1}$',
			'$= 4.0 \\times \\frac{100}{25} \\times \\frac{225}{300}$',
			'$= 4.0 \\times 4 \\times 0.75$',
			'$= 12$ m³'
		],
		{ title: 'Combined gas law', size: 17, highlight: 4 }
	);

// ── Step 5: two flasks ──────────────────────────────────────────────────────
const FH = { x: 110, y: 130, w: 220, h: 210 };
const FC = { x: 470, y: 130, w: 220, h: 210 };

function flasks(revealed: boolean): Entities {
	const out: Entities = {
		fHBox: rect(FH.x, FH.y, FH.w, FH.h, { fill: 0, width: 3 }),
		fCBox: rect(FC.x, FC.y, FC.w, FC.h, { fill: 0, width: 3 }),
		fHTop: text(FH.x + FH.w / 2, 105, '1 L · 100 kPa · 300 K', { size: 16, tone: 'muted' }),
		fCTop: text(FC.x + FC.w / 2, 105, '1 L · 100 kPa · 300 K', { size: 16, tone: 'muted' }),
		fHName: text(FH.x + FH.w / 2, 365, 'hydrogen', { size: 18, tone: 'blue' }),
		fCName: text(FC.x + FC.w / 2, 365, 'carbon dioxide (22 × heavier)', {
			size: 18,
			tone: 'accent'
		})
	};
	if (!revealed) {
		out.fHQ = text(FH.x + FH.w / 2, FH.y + FH.h / 2, '?', { size: 60, tone: 'unknown' });
		out.fCQ = text(FC.x + FC.w / 2, FC.y + FC.h / 2, '?', { size: 60, tone: 'unknown' });
		return out;
	}
	for (let i = 0; i < 12; i++) {
		const c = i % 4;
		const r = Math.floor(i / 4);
		out[`fH${i}`] = counter(
			FH.x + 30 + 53 * c + jit(i, 3, 10),
			FH.y + 40 + 65 * r + jit(i, 4, 12),
			{
				r: 6,
				tone: 'blue'
			}
		);
		out[`fC${i}`] = counter(FC.x + 30 + 53 * c + jit(i, 5, 9), FC.y + 40 + 65 * r + jit(i, 6, 10), {
			r: 10,
			tone: 'accent'
		});
	}
	out.same = text(400, 405, 'Same number of molecules', { size: 20, tone: 'result' });
	return out;
}

// ── Step 6: one mole as a cube ──────────────────────────────────────────────
function moleCube(): Entities {
	const f = { x: 80, y: 150, s: 200 };
	const d = 50;
	return {
		cubeBack: rect(f.x + d, f.y - d, f.s, f.s, { tone: 'muted', fill: 0, width: 2, dashed: true }),
		cubeFront: rect(f.x, f.y, f.s, f.s, { tone: 'muted', fill: 0.12, width: 2.5 }),
		cubeE1: segment(f.x, f.y, f.x + d, f.y - d, { width: 2, tone: 'muted' }),
		cubeE2: segment(f.x + f.s, f.y, f.x + f.s + d, f.y - d, { width: 2, tone: 'muted' }),
		cubeE3: segment(f.x + f.s, f.y + f.s, f.x + f.s + d, f.y + f.s - d, {
			width: 2,
			tone: 'muted'
		}),
		cubeName: text(f.x + f.s / 2, f.y + f.s - 24, '1 mol of any gas', { size: 18 }),
		cubeSide: text(f.x + f.s / 2, f.y + f.s + 20, '28 cm', { size: 16, tone: 'muted' }),
		cubeAt: text(205, 405, '22.4 L at 273 K and 101.3 kPa', { size: 17 }),
		gasR: panel(
			400,
			80,
			370,
			[
				'1 mol at $T = 273$ K:',
				'$p = 101\\,300$ Pa, $V = 0.0224$ m³',
				'$\\frac{pV}{T} = \\frac{101\\,300 \\times 0.0224}{273}$',
				'$= 8.31$ J/K for each mole',
				'$pV = nRT$'
			],
			{ title: 'The gas constant', size: 17, highlight: 4 }
		)
	};
}

// ── Step 7: moles in the balloon ────────────────────────────────────────────
type Units = 'si' | 'celsius' | 'kpa';

function howMuch(k: Units) {
	const ground: Entities = {
		ground: segment(40, 410, 330, 410, { width: 4, tone: 'muted' }),
		...balloon('lo', 150, 300, LO.r),
		loL1: text(40, 170, 'Balloon on the ground', { size: 17, anchor: 'start' }),
		loL2: text(40, 196, '4.0 m³, 100 kPa, 300 K', { size: 16, anchor: 'start', tone: 'muted' })
	};
	const work =
		k === 'si'
			? panel(
					370,
					80,
					400,
					[
						'$n = \\frac{pV}{RT}$',
						'$= \\frac{100\\,000 \\times 4.0}{8.31 \\times 300}$',
						'$= 160$ mol',
						'$160 \\times 6.02 \\times 10^{23} = 9.6 \\times 10^{25}$ molecules'
					],
					{ title: 'SI units', size: 17, highlight: 2 }
				)
			: k === 'celsius'
				? panel(
						370,
						80,
						400,
						[
							'$n = \\frac{100\\,000 \\times 4.0}{8.31 \\times 27}$',
							'$= 1783$ mol ✗',
							'11 times too many'
						],
						{ title: '°C by mistake', size: 17, highlight: 2 }
					)
				: panel(
						370,
						80,
						400,
						[
							'$n = \\frac{100 \\times 4.0}{8.31 \\times 300}$',
							'$= 0.160$ mol ✗',
							'1000 times too few'
						],
						{ title: 'kPa by mistake', size: 17, highlight: 2 }
					);
	const n = k === 'si' ? '160 mol' : k === 'celsius' ? '1783 mol ✗' : '0.160 mol ✗';
	return {
		scene: { entities: { ...ground, work } },
		metrics: { p: '100 kPa', V: '4.0 m³', T: '300 K', n }
	};
}

const lesson: LessonInput = {
	id: 'ideal-gas-equation',
	title: 'The ideal gas equation: PV = nRT',
	summary:
		'A weather balloon rises 10 km, where the air is thin and freezing. Does it grow or shrink? One equation links a gas’s pressure, volume, temperature and amount.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['gas-pressure-and-volume'],
	metrics: [
		{ key: 'p', label: 'Pressure' },
		{ key: 'V', label: 'Volume' },
		{ key: 'T', label: 'Temperature' },
		{ key: 'n', label: 'Amount' }
	],
	goals: [
		{
			text: 'Find Charles’s law: at a fixed pressure, volume is proportional to temperature in kelvin',
			step: 2
		},
		{ text: 'Combine the three gas laws into $\\frac{pV}{T}$ = constant and use it', step: 4 },
		{
			text: 'Explain why $\\frac{pV}{T}$ depends only on the number of particles, and write $pV = nRT$',
			step: 6
		},
		{ text: 'Find the amount of gas in moles, using SI units', step: 7 }
	],
	steps: [
		{
			short: 'Up, up and away',
			chapter: 'problem',
			title: 'A weather balloon rises 10 km. What is its volume now?',
			body: [
				'A weather balloon leaves the ground holding 4.0 m³ of helium at 100 kPa and 27 °C (300 K). It rises 10 km. Up there the pressure is only 25 kPa, and the air is −48 °C (225 K).',
				'Lower pressure lets the balloon swell, but cold makes a gas shrink. <b>Which wins, and what is its volume now?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'You met two gas laws: at a fixed temperature $pV$ stays the same (Boyle’s law); at a fixed volume $p \\div T$ stays the same, with $T$ in kelvin.'
			},
			changes: ['+ balloon on the ground', '+ outline of the balloon 10 km up', '+ the question'],
			metrics: { p: '100 kPa → 25 kPa', V: '4.0 m³ → ?', T: '300 K → 225 K', n: '?' },
			scene: {
				entities: {
					...balloons(false),
					facts: panel(
						460,
						90,
						310,
						[
							'Ground: 100 kPa, 27 °C = 300 K',
							'10 km up: 25 kPa, −48 °C = 225 K',
							'Volume at ground: 4.0 m³',
							'Volume up there: ? m³'
						],
						{ title: 'The balloon', size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Free plunger',
			chapter: 'explore',
			title: 'Warm a gas at fixed pressure',
			body: [
				'This syringe’s plunger slides freely, so the air inside always stays at the outside pressure, 100 kPa. Warm the water bath and watch the plunger.',
				'At 300 K the air takes 60 mL. At 330 K, a tenth hotter, it takes 66 mL, a tenth more. At a fixed pressure, <b>volume is proportional to temperature in kelvin</b>. This is <b>Charles’s law</b>: $V \\div T$ stays the same.'
			],
			callout: {
				kind: 'insight',
				text: 'Warmer particles hit the plunger harder. It slides out until the hits on each square centimetre are back down to 100 kPa.'
			},
			changes: [
				'− balloon and panel',
				'+ syringe in a water bath',
				'+ slider for the temperature',
				'+ V ÷ T card'
			],
			metrics: charles(300).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'T', label: 'Temperature (K)', min: 270, max: 390, step: 30, value: 300 }]
			},
			scene: charles(300).scene,
			live: (v) => charles(Number(v.T))
		},
		{
			short: 'Three laws, one rule',
			chapter: 'derive',
			title: 'Pressure × volume ÷ temperature stays the same',
			body: [
				'Each law holds one thing fixed. But you can reach any new state in two moves. First warm the gas to its new temperature in a rigid box: the pressure law gives its new pressure. Then squeeze it to its new volume at that temperature: Boyle’s law takes over.',
				'Put the two moves together and the result is one rule: for a fixed amount of gas, <b>$\\frac{pV}{T}$ stays the same</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Each of the three laws is this one rule with one quantity held still. If $T$ doesn’t change, it cancels and you get Boyle’s law back.'
			},
			changes: ['− syringe', '+ table of the three laws', '+ the two-move working'],
			metrics: { p: 'changes', V: 'changes', T: 'changes', n: 'fixed' },
			scene: { entities: threeLaws() }
		},
		{
			short: 'The balloon',
			chapter: 'technique',
			title: 'The balloon grows three times bigger',
			body: [
				'Rearrange the rule to find $V_2$. The pressure falls to a quarter, which on its own would make the balloon 4 times bigger. The temperature falls to 0.75 of its kelvin value, which shrinks it by that factor.',
				'Together: $4.0 \\times 4 \\times 0.75 = 12$ m³. <b>The balloon grows to three times its volume.</b> The low pressure wins.'
			],
			callout: {
				kind: 'insight',
				text: 'Real weather balloons keep stretching as they climb, until the rubber bursts at about 30 km. The instruments then float down on a parachute.'
			},
			changes: [
				'− table and working',
				'+ balloon picture',
				'~ high balloon: 12 m³',
				'+ balloon working'
			],
			metrics: { p: '25 kPa', V: '12 m³', T: '225 K', n: 'fixed' },
			scene: { entities: { ...balloons(true), work: balloonWork() } }
		},
		{
			short: 'Same space, same count',
			chapter: 'predict',
			title: 'Which flask holds more molecules?',
			body: [
				'Two flasks are the same size, at the same temperature and the same pressure. One holds hydrogen, the lightest gas. The other holds carbon dioxide, whose molecules are 22 times heavier. Which flask holds more molecules?'
			],
			revealBody: [
				'<b>They hold the same number.</b> A heavy carbon dioxide molecule moves more slowly, so it hits the wall less often. But each hit is harder. At the same temperature the two effects cancel exactly; the next lesson shows why.',
				'This is <b>Avogadro’s law</b>: equal volumes of any gases, at the same temperature and pressure, hold equal numbers of particles. So $\\frac{pV}{T}$ depends only on how many particles there are.'
			],
			changes: [
				'− balloons',
				'+ two identical flasks',
				'~ (after you answer) the same number of particles in each'
			],
			metrics: { p: '100 kPa', V: '1 L', T: '300 K', n: '?' },
			predict: {
				question: 'Same size, same temperature, same pressure. Which flask holds more molecules?',
				choices: [
					{
						text: 'the hydrogen flask: its molecules are smaller, so more fit in',
						hint: 'In a gas the particles are tiny compared with the gaps between them, so their size hardly matters.'
					},
					{
						text: 'the carbon dioxide flask: it is heavier, so it holds more',
						hint: 'The carbon dioxide flask is heavier because each molecule is heavier, not because there are more of them.'
					},
					{ text: 'they hold the same number', correct: true }
				]
			},
			scene: { entities: flasks(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: flasks(true) },
							metrics: { p: '100 kPa', V: '1 L', T: '300 K', n: 'the same in both' }
						}
					: {}
		},
		{
			short: 'Count in moles',
			chapter: 'derive',
			title: '$pV = nRT$',
			body: [
				'Particles are counted in <b>moles</b>. One mole is $6.02 \\times 10^{23}$ particles, the way one dozen is 12. Measure one mole of any gas at 273 K and 101.3 kPa (normal air pressure at sea level): it takes 22.4 L, a box 28 cm on each side.',
				'So for one mole, $\\frac{pV}{T} = 8.31$ J/K. This is the <b>gas constant</b> $R$. For $n$ moles there are $n$ times as many particles, so <b>$pV = nRT$</b>: the ideal gas equation.'
			],
			callout: {
				kind: 'concept',
				text: 'Units: Pa × m³ = $\\frac{\\text{N}}{\\text{m}^2} \\times \\text{m}^3$ = N m = J. So $pV$ is measured in joules, and $R$ in J/(mol·K). An ideal gas is a model: its particles have no size and don’t pull on each other. Real gases follow it closely unless they are very cold or squeezed hard.'
			},
			changes: ['− flasks', '+ one mole of gas as a cube', '+ working for R'],
			metrics: { p: '101.3 kPa', V: '22.4 L', T: '273 K', n: '1 mol' },
			scene: { entities: moleCube() }
		},
		{
			short: 'How much helium?',
			chapter: 'technique',
			title: 'How many moles are in the balloon?',
			body: [
				'Rearrange $pV = nRT$ to $n = \\frac{pV}{RT}$. Put every quantity in SI units: pressure in pascals, volume in cubic metres, temperature in kelvin.',
				'The balloon holds <b>about 160 mol</b> of helium: nearly $10^{26}$ atoms. Switch to the wrong cases to see what happens if one unit slips.'
			],
			callout: {
				kind: 'warn',
				text: '$R = 8.31$ only works with Pa, m³ and K. Change kPa to Pa (× 1000), litres to m³ (÷ 1000) and °C to K (+ 273) before you start.'
			},
			changes: [
				'− cube',
				'+ balloon on the ground',
				'+ working for n',
				'+ switch: right units or a slip'
			],
			metrics: howMuch('si').metrics,
			interact: {
				kind: 'toggle',
				key: 'units',
				label: 'Working',
				value: 'si',
				options: [
					{ value: 'si', label: 'SI units' },
					{ value: 'celsius', label: '°C by mistake' },
					{ value: 'kpa', label: 'kPa by mistake' }
				]
			},
			scene: howMuch('si').scene,
			live: (v) => {
				const k = String(v.units);
				return howMuch(k === 'celsius' || k === 'kpa' ? k : 'si');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Charles’s law:</b> at a fixed pressure, volume is proportional to temperature in kelvin.</li><li>For a fixed amount of gas, <b>$\\frac{pV}{T}$ stays the same</b>. The three gas laws are all part of it.</li><li>Equal volumes of gases at the same temperature and pressure hold equal numbers of particles.</li><li><b>$pV = nRT$</b>, with $n$ in moles and $R = 8.31$ J/(mol·K). One mole is $6.02 \\times 10^{23}$ particles.</li><li>Use pascals, cubic metres and kelvin.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why do gases obey this rule at all? Follow one molecule as it bounces around a box.'
			},
			changes: ['− panel', '+ both balloons', '+ recap card'],
			metrics: { p: '25 kPa', V: '12 m³', T: '225 K', n: '160 mol' },
			scene: {
				entities: {
					...balloons(true),
					rules: panel(
						450,
						70,
						320,
						[
							'Fixed $p$: $V \\div T$ stays the same',
							'$\\frac{pV}{T}$ stays the same',
							'Same $p$, $V$, $T$: same count',
							'$pV = nRT$, $R = 8.31$ J/(mol·K)',
							'SI units: Pa, m³, K'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A sealed, rigid can of gas is warmed from 27 °C to 54 °C. Its pressure…',
			choices: [
				{ text: 'doubles, because the temperature doubled' },
				{ text: 'rises by about 9%', correct: true },
				{ text: 'stays the same, since the can is rigid' },
				{ text: 'halves' }
			],
			explain:
				'Use kelvin: 300 K to 327 K. At a fixed volume $p \\propto T$, so the pressure rises by $327 \\div 300 = 1.09$, about 9%.'
		},
		{
			kind: 'number',
			question:
				'A syringe holds 2.0 L of air at 300 K. At the same pressure, it is warmed to 450 K. What is the new volume?',
			answer: 3,
			tolerance: 0.01,
			unit: 'L',
			explain:
				'At fixed pressure $V \\div T$ stays the same: $V = 2.0 \\times \\dfrac{450}{300} = 3.0$ L.'
		}
	]
};

export default lesson;
