import type { Entity } from '@dfs/engine';
import { particleBox } from '@dfs/kit-chem-2d';
import {
	axes,
	counter,
	panel,
	plot,
	rect,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-states-and-solutions/04-real-gases.md
 * Gas cylinders are rects with chem-2d particleBoxes inside. The Z curves
 * are worked out here from the van der Waals equation (a in kPa dm⁶ mol⁻²,
 * b in dm³ mol⁻¹), by stepping the molar volume and plotting Z = pV ÷ RT.
 *
 * Numbers (python3): cylinder ideal n = 20 000 × 50 ÷ (8.31 × 300) = 401 mol
 * = 6.4 kg; vdW Z = 0.82 → 487 mol = 7.8 kg (measured ≈ 7.7 kg). Own volume
 * 0.0428 ÷ (8.31 × 300 ÷ p): 0.2, 1.7, 8.6, 17, 34 % at 100…20 000 kPa.
 * Z(300 K): H2 1.00, 1.04, 1.07, 1.16, 1.25, 1.35; CH4 1.00, 0.90, 0.82,
 * 0.82, 0.98, 1.17 at 100, 5000, 10 000, 20 000, 30 000, 40 000 kPa.
 * CH4 at 20 000 kPa: 200 K 0.79, 300 K 0.82, 500 K 1.00.
 */

type Entities = Record<string, Entity>;
const R = 8.31;
const VDW = {
	H2: { a: 24.8, b: 0.0266 },
	CH4: { a: 228, b: 0.0428 }
};
type Gas = keyof typeof VDW;
const pOf = (V: number, T: number, g: Gas) => (R * T) / (V - VDW[g].b) - VDW[g].a / (V * V);

/** Z at pressure p (kPa), by bisection on the molar volume (p falls as V grows). */
function zAt(p: number, T: number, g: Gas): number {
	let lo = VDW[g].b * 1.0001;
	let hi = (R * T) / p + 1;
	for (let i = 0; i < 80; i++) {
		const m = (lo + hi) / 2;
		if (pOf(m, T, g) > p) lo = m;
		else hi = m;
	}
	const V = (lo + hi) / 2;
	return (p * V) / (R * T);
}

const ZF: Frame = { x: 90, y: 60, w: 380, h: 300, xmin: 0, xmax: 40000, ymin: 0.2, ymax: 1.5 };

/** Points [p, Z, …] of the van der Waals curve from 0 to 40 000 kPa. */
function zCurve(T: number, g: Gas): number[] {
	const pts: number[] = [0, 1];
	for (let i = 1; i <= 80; i++) {
		const p = (40000 * i) / 80;
		const z = zAt(p, T, g);
		if (z > ZF.ymax || z < ZF.ymin) break;
		pts.push(p, z);
	}
	return pts;
}

const f2 = (x: number) => x.toFixed(2);
const fmtP = (p: number) => (p >= 10000 ? p.toLocaleString('en-US').replace(',', ' ') : `${p}`);
const ownOf = (p: number) => (100 * 0.0428 * p) / (R * 300);
const fmtOwn = (o: number) => (o < 10 ? o.toFixed(1) : `${Math.round(o)}`);

// ── Cylinders ───────────────────────────────────────────────────────────────
function lyingCylinder(): Entities {
	return {
		cyl: rect(60, 150, 340, 140, { fill: 0, width: 5 }),
		valve: rect(400, 205, 24, 30, { tone: 'ink', fill: 0.6, width: 2 }),
		cylGas: particleBox(66, 156, 328, 128, {
			n: 40,
			r: 8,
			heat: 2,
			outline: false,
			seed: 51
		}),
		cylL: text(230, 316, 'CNG: methane, $\\ce{CH4}$', { size: 17 })
	};
}

function problemScene(): Entities {
	return {
		...lyingCylinder(),
		facts: panel(
			450,
			100,
			320,
			[
				'Volume: 50 dm³',
				'Pressure: 20 000 kPa (200 bar)',
				'Temperature: 27 °C = 300 K',
				'$pV = nRT$: 401 mol = 6.4 kg',
				'Weighed: about 7.7 kg. Why?'
			],
			{ title: 'The cylinder', size: 17, highlight: 4 }
		)
	};
}

// ── Step 2: squeeze harder ──────────────────────────────────────────────────
const PS = [100, 1000, 5000, 10000, 20000];
const NS = [4, 8, 16, 26, 40];
function squeeze(v: number) {
	const i = Math.max(0, PS.indexOf(v));
	const p = PS[i]!;
	const own = ownOf(p);
	const Vid = (R * 300) / p;
	return {
		scene: {
			entities: {
				window: particleBox(60, 90, 300, 300, {
					n: NS[i]!,
					r: 9,
					heat: 2,
					lid: true,
					seed: 53
				}),
				card: panel(
					410,
					90,
					360,
					[
						`ideal volume: ${Vid.toPrecision(3)} dm³`,
						'molecules themselves: 0.043 dm³',
						`= ${fmtOwn(own)} % of the space`
					],
					{ title: '1 mol of methane at 300 K', size: 18, highlight: 2 }
				),
				barL: text(590, 300, 'molecules’ own volume', { size: 16 }),
				barBox: rect(410, 320, 360, 30, { fill: 0, width: 2 }),
				barFill: rect(410, 320, Math.max(1, (360 * own) / 100), 30, {
					tone: 'error',
					fill: 0.7,
					width: 0
				})
			}
		},
		metrics: { p: `${fmtP(p)} kPa`, own: `${fmtOwn(own)} %`, Z: '?', n: '1 mol' }
	};
}

// ── Step 3: pulled back ─────────────────────────────────────────────────────
function pulledBack(revealed: boolean): Entities {
	const out: Entities = {
		wall: segment(560, 80, 560, 380, { width: 6 }),
		mol: counter(470, 230, { r: 14, tone: 'blue' }),
		toWall: segment(488, 230, 545, 230, { arrow: 'end', width: 3, tone: 'accent' }),
		pullL: text(330, 100, 'neighbours pull it back', { size: 17, tone: 'error' }),
		pres: text(
			400,
			412,
			revealed ? 'softer hits: pressure lower than $pV = nRT$ says' : 'pressure: ?',
			{ size: 19, tone: revealed ? 'result' : 'unknown' }
		)
	};
	for (let k = 0; k < 10; k++) {
		const y = 95 + 30 * k;
		out[`hatch${k}`] = segment(563, y, 578, y - 12, { width: 2, tone: 'muted' });
	}
	const nb: [number, number][] = [
		[330, 160],
		[290, 250],
		[350, 330],
		[380, 230]
	];
	nb.forEach(([x, y], i) => {
		out[`nb${i}`] = counter(x, y, { r: 14, tone: 'muted' });
		const dx = x - 470;
		const dy = y - 230;
		const d = Math.hypot(dx, dy);
		out[`pull${i}`] = segment(
			470 + (dx / d) * 20,
			230 + (dy / d) * 20,
			x - (dx / d) * 22,
			y - (dy / d) * 22,
			{ arrow: 'end', width: 2.5, dashed: true, tone: 'error' }
		);
	});
	return out;
}

// ── Step 4: van der Waals ───────────────────────────────────────────────────
function vdwScene(): Entities {
	return {
		fix: panel(
			40,
			70,
			380,
			[
				'pulls lower the pressure: add it back',
				'$p \\to p + an^2 \\div V^2$',
				'molecules take room: subtract it',
				'$V \\to V - nb$',
				'$(p + an^2 \\div V^2)(V - nb) = nRT$'
			],
			{ title: 'Fixing $pV = nRT$', size: 18, highlight: 4 }
		),
		ab: table(
			450,
			70,
			[
				['Gas', 'a', 'b'],
				['He', '3.5', '0.024'],
				['$\\ce{H2}$', '25', '0.027'],
				['$\\ce{N2}$', '137', '0.039'],
				['$\\ce{CH4}$', '228', '0.043'],
				['$\\ce{CO2}$', '364', '0.043'],
				['$\\ce{NH3}$', '422', '0.037']
			],
			{ colW: [100, 100, 110], size: 18 }
		),
		abUnits: text(605, 360, 'a in kPa dm⁶/mol², b in dm³/mol', { size: 14, bold: false })
	};
}

// ── Steps 5–6: Z graphs ─────────────────────────────────────────────────────
function zAxes(): Entities {
	return {
		zAxes: axes(ZF, { xstep: 10000, ystep: 0.2, xlabel: 'p (kPa)', ylabel: 'Z' }),
		ideal: plot(ZF, [0, 1, 40000, 1], { tone: 'muted', width: 2, dashed: true }),
		idealL: text(sx(ZF, 40000) + 6, sy(ZF, 1), 'ideal', {
			size: 15,
			anchor: 'start',
			tone: 'muted'
		})
	};
}

function endLabel(id: string, pts: number[], label: string, tone: 'blue' | 'error'): Entities {
	const p = pts[pts.length - 2]!;
	const z = pts[pts.length - 1]!;
	return { [id]: text(sx(ZF, p) + 6, sy(ZF, z), label, { size: 15, anchor: 'start', tone }) };
}

const ZPS = [100, 5000, 10000, 20000, 30000, 40000];
function zExplore(v: number) {
	const p = ZPS.includes(v) ? v : 20000;
	const zH = zAt(p, 300, 'H2');
	const zC = zAt(p, 300, 'CH4');
	const cH = zCurve(300, 'H2');
	const cC = zCurve(300, 'CH4');
	return {
		scene: {
			entities: {
				...zAxes(),
				zH2: plot(ZF, cH, { tone: 'blue', width: 3 }),
				zCH4: plot(ZF, cC, { tone: 'error', width: 3 }),
				...endLabel('lH2', cH, '$\\ce{H2}$', 'blue'),
				...endLabel('lCH4', cC, '$\\ce{CH4}$', 'error'),
				pLine: segment(sx(ZF, p), sy(ZF, 0.2), sx(ZF, p), sy(ZF, 1.45), {
					width: 1.5,
					dashed: true,
					tone: 'muted'
				}),
				dH2: plot(ZF, [p, zH], { tone: 'blue', width: 0, dots: [p, zH] }),
				dCH4: plot(ZF, [p, zC], { tone: 'error', width: 0, dots: [p, zC] }),
				zCard: panel(
					530,
					90,
					240,
					[
						`p = ${fmtP(p)} kPa`,
						`$\\ce{H2}$: Z = ${f2(zH)}`,
						`$\\ce{CH4}$: Z = ${f2(zC)}`,
						'ideal: Z = 1'
					],
					{ title: 'At 300 K', size: 17 }
				)
			}
		},
		metrics: { p: `${fmtP(p)} kPa`, own: `${fmtOwn(ownOf(p))} %`, Z: f2(zC), n: '1 mol' }
	};
}

function zTemp(v: string) {
	const T = v === '200' ? 200 : v === '500' ? 500 : 300;
	const c = zCurve(T, 'CH4');
	const z = zAt(20000, T, 'CH4');
	return {
		scene: {
			entities: {
				...zAxes(),
				zCH4: plot(ZF, c, { tone: 'error', width: 3 }),
				...endLabel('lCH4', c, '$\\ce{CH4}$', 'error'),
				dCH4: plot(ZF, [20000, z], { tone: 'error', width: 0, dots: [20000, z] }),
				zCard: panel(530, 90, 240, [`T = ${T} K`, `Z = ${f2(z)}`], {
					title: '$\\ce{CH4}$ at 20 000 kPa',
					size: 17,
					highlight: 1
				})
			}
		},
		metrics: { p: '20 000 kPa', own: '34 %', Z: f2(z), n: '1 mol' }
	};
}

// ── Step 7: corrected cylinder ──────────────────────────────────────────────
function cylinderFixed(): Entities {
	return {
		...lyingCylinder(),
		real: panel(
			450,
			90,
			320,
			[
				'at 20 000 kPa, 300 K: Z = 0.82',
				'$n = pV \\div ZRT$',
				'$n = 401 \\div 0.82 = 487$ mol',
				'$487 \\times 16 = 7.8$ kg',
				'measured: about 7.7 kg'
			],
			{ title: 'Real methane', size: 17, highlight: 3 }
		)
	};
}

// ── Step 8: LPG and CNG ─────────────────────────────────────────────────────
function liquidScene(): Entities {
	return {
		cyl: rect(60, 120, 100, 260, { fill: 0, width: 5 }),
		valve: rect(98, 102, 24, 18, { tone: 'ink', fill: 0.6, width: 2 }),
		cylGas: particleBox(64, 124, 92, 252, { n: 14, r: 8, heat: 2, outline: false, seed: 51 }),
		cylL: text(110, 402, 'CNG (methane)', { size: 16 }),
		lpg: rect(210, 120, 100, 260, { fill: 0, width: 5 }),
		lpgValve: rect(248, 102, 24, 18, { tone: 'ink', fill: 0.6, width: 2 }),
		lpgLiq: rect(213, 230, 94, 148, { tone: 'blue', fill: 0.5, width: 0 }),
		lpgGas: particleBox(214, 124, 92, 100, { n: 5, r: 8, heat: 2, outline: false, seed: 55 }),
		lpgL: text(260, 402, 'LPG (butane)', { size: 16 }),
		crit: table(
			360,
			90,
			[
				['Gas', 'Critical temperature'],
				['$\\ce{N2}$', '−147 °C'],
				['$\\ce{CH4}$', '−82 °C'],
				['$\\ce{CO2}$', '31 °C'],
				['butane', '152 °C'],
				['water', '374 °C']
			],
			{ colW: [180, 220], size: 18 }
		),
		room: text(560, 350, 'Room temperature: about 25 °C', { size: 18, tone: 'result' })
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		rules: panel(
			120,
			80,
			560,
			[
				'molecules take room → p above ideal',
				'molecules attract → p below ideal',
				'$(p + an^2 \\div V^2)(V - nb) = nRT$',
				'$Z = pV \\div nRT$: 1 when ideal',
				'most ideal: hot, low pressure'
			],
			{ title: 'Real gases', size: 19 }
		)
	};
}

const lesson: LessonInput = {
	id: 'real-gases',
	title: 'Real gases: when the ideal breaks',
	summary:
		'A CNG cylinder squeezed to 200 bar holds about 20 % more gas than pV = nRT allows. Find out why real molecules break the ideal gas rules, and when.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['kinetic-theory', 'intermolecular-forces'],
	metrics: [
		{ key: 'p', label: 'Pressure' },
		{ key: 'own', label: 'Own volume' },
		{ key: 'Z', label: 'Z' },
		{ key: 'n', label: 'Amount' }
	],
	goals: [
		{ text: 'Explain why molecules’ own size matters when a gas is squeezed hard', step: 2 },
		{ text: 'Explain why attractions between molecules lower the pressure', step: 3 },
		{ text: 'Write the van der Waals equation and link $a$ to intermolecular forces', step: 4 },
		{ text: 'Use $Z = pV \\div nRT$ to see when a gas behaves ideally', step: 6 },
		{ text: 'Explain why a gas can only be liquefied below its critical temperature', step: 8 }
	],
	steps: [
		{
			short: 'A CNG cylinder',
			chapter: 'problem',
			title: 'How much gas really fits in a CNG cylinder?',
			body: [
				'Many auto-rickshaws run on CNG: natural gas, mostly methane ($\\ce{CH4}$, 16 g/mol), squeezed into a steel cylinder at about 200 bar, 200 times the pressure of the air.',
				'For a 50 dm³ cylinder at 27 °C, $pV = nRT$ gives $n = 20\\,000 \\times 50 \\div (8.31 \\times 300) = 401$ mol, or 6.4 kg. But weigh the gas and you find about 7.7 kg, <b>20 % more</b>. Where did the extra gas fit?'
			],
			callout: { kind: 'concept', text: '1 bar = 100 kPa, so 200 bar is 20 000 kPa.' },
			changes: ['+ a CNG cylinder', '+ the ideal prediction and the real mass'],
			metrics: { p: '20 000 kPa', own: '?', Z: '?', n: '401 mol predicted' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Squeeze harder',
			chapter: 'explore',
			title: 'Squeezed hard, molecules fill the space',
			body: [
				'The kinetic model treats molecules as points with no size. At normal pressure that is fine: one mole of methane spreads over 24.9 dm³, and the molecules themselves take only about 0.043 dm³, 0.2 % of the space.',
				'Slide the pressure up. At 20 000 kPa the same mole is squeezed into 0.125 dm³, and the molecules take up <b>a third of it</b>. There is less empty space to move in than the ideal model thinks, so the gas is harder to squeeze.'
			],
			callout: {
				kind: 'insight',
				text: 'Molecules taking up room pushes the pressure up, above what $pV = nRT$ predicts.'
			},
			changes: [
				'− the cylinder',
				'+ close-up of methane molecules',
				'+ own-volume bar',
				'+ slider for the pressure'
			],
			metrics: squeeze(100).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'p', label: 'Pressure (kPa)', min: 100, max: 20000, value: 100, snaps: PS }
				]
			},
			scene: squeeze(100).scene,
			live: (v) => squeeze(Number(v.p))
		},
		{
			short: 'Pulled back',
			chapter: 'predict',
			title: 'Attractions between molecules: more or less pressure?',
			body: [
				'Real molecules attract each other a little: these are the intermolecular forces you met earlier. In the middle of the gas, the pulls from all sides cancel. But a molecule about to hit the wall has neighbours only behind it. How do these attractions change the pressure?'
			],
			revealBody: [
				'The neighbours pull the molecule back as it is about to hit, so it <b>hits the wall softer</b>. Every hit is a little weaker, so the pressure is <b>lower</b> than $pV = nRT$ predicts.'
			],
			changes: [
				'− the window and bar',
				'+ a molecule about to hit the wall',
				'+ its neighbours pulling back',
				'~ (after you answer) lower pressure'
			],
			metrics: { p: '?', own: '?', Z: '?', n: '?' },
			predict: {
				question: 'Attractions between molecules make the pressure of a real gas…',
				choices: [
					{
						text: 'higher than $pV = nRT$ says',
						hint: 'Look at which way the neighbours pull: away from the wall, so the hit is softer.'
					},
					{ text: 'lower than $pV = nRT$ says', correct: true },
					{
						text: 'the same: the pulls cancel',
						hint: 'In the middle the pulls cancel, but next to the wall all the neighbours are on one side.'
					},
					{
						text: 'zero: the molecules stick together',
						hint: 'The pulls are weak compared with the molecules’ motion. They slow a hit down; they don’t stop it.'
					}
				]
			},
			scene: { entities: pulledBack(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pulledBack(true) },
							metrics: { p: 'lower than ideal', own: '?', Z: '?', n: '?' }
						}
					: {}
		},
		{
			short: 'Two corrections',
			chapter: 'derive',
			title: 'The van der Waals equation',
			body: [
				'In 1873 Johannes van der Waals fixed the ideal gas equation with two numbers for each gas. <b>b</b> is the room the molecules themselves take up, per mole, so the free space is $V - nb$. <b>a</b> measures how strongly the molecules attract, and adds back the pressure the pulls take away.',
				'Look at a: tiny for helium, whose atoms barely attract, and big for ammonia, whose molecules form hydrogen bonds. <b>Stronger intermolecular forces, bigger a.</b>'
			],
			callout: {
				kind: 'tip',
				text: 'The pull correction grows with $(n \\div V)^2$: it only matters when the molecules are crowded close together.'
			},
			changes: ['− the wall and molecules', '+ the two corrections', '+ table of a and b'],
			metrics: { p: '$p + an^2 \\div V^2$', own: '$nb$', Z: '?', n: 'any' },
			scene: { entities: vdwScene() }
		},
		{
			short: 'Z tells you',
			chapter: 'explore',
			title: 'Z = pV ÷ nRT: how far from ideal?',
			body: [
				'Chemists measure how far a gas is from ideal with $Z = pV \\div nRT$. For an ideal gas Z is always 1. Below 1, attractions win: the gas is easier to squeeze than ideal. Above 1, the molecules’ own size wins.',
				'Slide the pressure. Hydrogen’s molecules barely attract, so its Z climbs above 1. Methane attracts more: its Z first <b>dips to about 0.82</b>, then rises as the molecules get crowded.'
			],
			callout: {
				kind: 'concept',
				text: 'Z is called the compressibility factor. Near 100 kPa, Z is close to 1 for every gas: that is why $pV = nRT$ works so well at RTP.'
			},
			changes: [
				'− the corrections and table',
				'+ graph of Z against pressure',
				'+ slider for the pressure'
			],
			metrics: zExplore(20000).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'p', label: 'Pressure (kPa)', min: 100, max: 40000, value: 20000, snaps: ZPS }
				]
			},
			scene: zExplore(20000).scene,
			live: (v) => zExplore(Number(v.p))
		},
		{
			short: 'Hot or cold',
			chapter: 'insight',
			title: 'Cold gases stray furthest from ideal',
			body: [
				'Switch the temperature. At 200 K the methane curve dips deep, to about 0.38. At 500 K it hugs the ideal line. In a cold gas the molecules move slowly, so the pulls between them have more time to act.',
				'So a real gas behaves <b>most like an ideal gas at high temperature and low pressure</b>: molecules far apart and moving fast.'
			],
			callout: {
				kind: 'insight',
				text: 'Helium and hydrogen, with tiny a values, are the most ideal gases. Ammonia and water vapour, with strong attractions, are the least.'
			},
			changes: ['− hydrogen curve and pressure slider', '+ switch: 200 K, 300 K, 500 K'],
			metrics: zTemp('300').metrics,
			interact: {
				kind: 'toggle',
				key: 'T',
				label: 'Temperature',
				value: '300',
				options: [
					{ value: '200', label: '200 K' },
					{ value: '300', label: '300 K' },
					{ value: '500', label: '500 K' }
				]
			},
			scene: zTemp('300').scene,
			live: (v) => zTemp(String(v.T))
		},
		{
			short: 'Back to the cylinder',
			chapter: 'technique',
			title: '487 moles, not 401',
			body: [
				'At 200 bar and 300 K, methane’s Z is about 0.82. The attractions let the gas squeeze into less space than ideal, so the cylinder holds more: $n = pV \\div ZRT = 401 \\div 0.82 = 487$ mol.',
				'That is 7.8 kg of methane, close to the 7.7 kg measured. The van der Waals equation, with two numbers for methane, fixes most of the 20 % error.'
			],
			callout: {
				kind: 'tip',
				text: 'For a real gas, write $pV = ZnRT$. Use Z = 1 at everyday pressures, and a measured or calculated Z when the gas is squeezed hard.'
			},
			changes: ['− the graph', '+ the cylinder', '+ the corrected working'],
			metrics: { p: '20 000 kPa', own: '34 %', Z: '0.82', n: '487 mol' },
			scene: { entities: cylinderFixed() }
		},
		{
			short: 'Gas to liquid',
			chapter: 'insight',
			title: 'Why LPG is a liquid but CNG is not',
			body: [
				'Squeeze a gas and cool it, and the attractions can win completely: the molecules clump into a liquid. Butane does this at room temperature under a few bar, so an LPG cylinder holds <b>liquid</b>, with gas above it.',
				'But above its <b>critical temperature</b>, a gas cannot be turned into a liquid however hard you squeeze: the molecules move too fast for the pulls to hold them. Methane’s is −82 °C, far below room temperature, so CNG stays a gas, even at 200 bar.'
			],
			callout: {
				kind: 'warn',
				text: 'Squeezing alone does not always make a liquid. Nitrogen and methane must first be cooled below their critical temperatures; carbon dioxide only liquefies under pressure below 31 °C.'
			},
			changes: [
				'~ the cylinder stands up',
				'+ an LPG cylinder with liquid inside',
				'+ table of critical temperatures'
			],
			metrics: { p: 'high', own: 'large', Z: 'far below 1', n: 'more fits as a liquid' },
			scene: { entities: liquidScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Real molecules have <b>size</b> (b) and <b>attract</b> each other (a); the ideal model ignores both.</li><li>Their own size pushes the pressure up; attractions pull it down.</li><li>The <b>van der Waals equation</b> corrects for both: $(p + an^2 \\div V^2)(V - nb) = nRT$. Stronger intermolecular forces mean a bigger a.</li><li>$Z = pV \\div nRT$ is 1 for an ideal gas. Real gases are nearly ideal at high temperature and low pressure.</li><li>A gas can only be liquefied below its <b>critical temperature</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a mixture of gases, like air. Each gas pushes on the walls as if it were alone.'
			},
			changes: ['− the cylinders and table', '+ the rules for real gases'],
			metrics: { p: 'corrected', own: 'b', Z: '1 if ideal', n: 'any' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A real gas behaves most like an ideal gas at…',
			choices: [
				{ text: 'low temperature and high pressure' },
				{ text: 'high temperature and low pressure', correct: true },
				{ text: 'low temperature and low pressure' }
			],
			explain:
				'At low pressure the molecules’ own size hardly matters, and at high temperature they fly past each other too fast for attractions to count.'
		},
		{
			kind: 'choice',
			question: 'For an ideal gas, $Z = pV \\div nRT$ equals…',
			choices: [{ text: '0' }, { text: '1', correct: true }, { text: '$R$' }],
			explain: 'An ideal gas obeys $pV = nRT$ exactly, so the ratio is 1.'
		},
		{
			kind: 'choice',
			question: 'Which gas has the larger van der Waals constant $a$?',
			choices: [
				{ text: 'ammonia, $\\ce{NH3}$', correct: true },
				{ text: 'helium, $\\ce{He}$' },
				{ text: 'they are the same' }
			],
			explain:
				'$a$ measures attractions. Ammonia molecules hydrogen-bond; helium atoms attract only weakly.'
		}
	]
};

export default lesson;
