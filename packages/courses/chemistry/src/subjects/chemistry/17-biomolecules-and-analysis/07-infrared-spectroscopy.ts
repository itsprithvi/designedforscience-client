import type { Entity } from '@dfs/engine';
import { glass, molecule } from '@dfs/kit-chem-2d';
import {
	counter,
	panel,
	plot,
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
 * Storyboard: curriculum/17-biomolecules-and-analysis/07-infrared-spectroscopy.md
 * No IR-spectrum entity in the kits. A spectrum is a `plot` on a frame whose
 * x is −wavenumber (so 4000 sits on the left and 500 on the right), with
 * hand-drawn axes (`segment` + `text`), because `axes` labels can't run
 * backwards. Each absorption is a Gaussian dip below a 95 % baseline.
 * Bonds are two `counter` atoms joined by a zigzag `polygon` spring.
 *
 * Values (Cambridge data-booklet ranges): O–H alcohol 3200–3550 (broad),
 * O–H acid 2500–3300 (very broad), C–H 2850–2950, C=O 1680–1750,
 * C–O 1040–1300; free (gas) O–H about 3650. C=O ≈ √2 × C–O: 1200 × 1.41 ≈ 1700.
 */

type Entities = Record<string, Entity>;
type Dip = [centre: number, width: number, depth: number];

// ── Spectrum drawing ───────────────────────────────────────────────────────
const trans = (dips: Dip[], nu: number) =>
	95 - dips.reduce((s, [c, w, d]) => s + d * Math.exp(-(((nu - c) / w) ** 2)), 0);

function curve(f: Frame, dips: Dip[], from = 4000, to = 500): number[] {
	const pts: number[] = [];
	for (let nu = from; nu >= to; nu -= 10) pts.push(-nu, trans(dips, nu));
	return pts;
}

const frame = (x: number, y: number, w: number, h: number, from = 4000, to = 500): Frame => ({
	x,
	y,
	w,
	h,
	xmin: -from,
	xmax: -to,
	ymin: 0,
	ymax: 100
});

/** Axes for a reversed wavenumber scale. */
function irAxes(p: string, f: Frame, step = 500): Entities {
	const base = f.y + f.h;
	const out: Entities = {
		[`${p}X`]: segment(f.x, base, f.x + f.w, base, { width: 2 }),
		[`${p}Y`]: segment(f.x, f.y, f.x, base, { width: 2 }),
		[`${p}XL`]: text(f.x + f.w, base + 42, 'wavenumber / cm⁻¹', { size: 15, anchor: 'end' }),
		[`${p}YL`]: text(f.x + 4, f.y - 20, 'transmittance / %', { size: 15, anchor: 'start' })
	};
	for (let nu = -f.xmin; nu >= -f.xmax; nu -= step) {
		const x = sx(f, -nu);
		out[`${p}t${nu}`] = segment(x, base, x, base + 5, { width: 1.5 });
		out[`${p}n${nu}`] = text(x, base + 18, String(nu), { size: 14, bold: false });
	}
	for (const v of [0, 50, 100]) {
		out[`${p}v${v}`] = text(f.x - 8, sy(f, v), String(v), { size: 14, anchor: 'end', bold: false });
	}
	return out;
}

/** Label under a dip's lowest point. */
const dipLabel = (f: Frame, dips: Dip[], nu: number, s: string, dy = 18) =>
	text(sx(f, -nu), sy(f, trans(dips, nu)) + dy, s, { size: 15, tone: 'accent' });

const ETHANOL: Dip[] = [
	[3350, 150, 55],
	[2970, 30, 45],
	[2900, 25, 30],
	[1450, 20, 25],
	[1380, 15, 20],
	[1090, 20, 40],
	[1050, 20, 60],
	[880, 15, 30]
];
const ACID: Dip[] = [
	[2950, 280, 45],
	[1715, 25, 70],
	[1410, 20, 30],
	[1290, 25, 50],
	[940, 25, 30]
];
const PROPANONE: Dip[] = [
	[3000, 25, 20],
	[2920, 20, 10],
	[1715, 22, 75],
	[1420, 20, 30],
	[1360, 18, 45],
	[1220, 20, 55],
	[530, 15, 25]
];
const ETHANOL_GAS: Dip[] = [
	[3650, 15, 50],
	[2970, 30, 45],
	[2900, 25, 30]
];

// ── Bonds as springs ───────────────────────────────────────────────────────
const R: Record<string, number> = { H: 13, C: 20, O: 22 };
const TONE: Record<string, 'muted' | 'error' | 'teal'> = { H: 'teal', C: 'muted', O: 'error' };

function spring(x1: number, x2: number, y: number, coils = 7): number[] {
	const pts = [x1, y];
	const n = coils * 2;
	for (let i = 1; i < n; i++) pts.push(x1 + ((x2 - x1) * i) / n, y + (i % 2 ? -9 : 9));
	pts.push(x2, y);
	return pts;
}

/** Two atoms on a spring (double bond: two springs, stiffer). */
function bondPic(p: string, cx: number, y: number, a: string, b: string, order: number, len = 150) {
	const xa = cx - len / 2;
	const xb = cx + len / 2;
	const ra = R[a]!;
	const rb = R[b]!;
	const out: Entities = {
		[`${p}a`]: counter(xa, y, { r: ra, tone: TONE[a], text: a }),
		[`${p}b`]: counter(xb, y, { r: rb, tone: TONE[b], text: b })
	};
	const s1 = xa + ra + 2;
	const s2 = xb - rb - 2;
	if (order === 2) {
		out[`${p}s`] = polygon(spring(s1, s2, y - 8), { open: true, width: 2.5 });
		out[`${p}s2`] = polygon(spring(s1, s2, y + 8), { open: true, width: 2.5 });
	} else {
		out[`${p}s`] = polygon(spring(s1, s2, y), { open: true, width: 2.5 });
		out[`${p}s2`] = polygon(spring(s1, s2, y), { open: true, width: 2.5, alpha: 0 });
	}
	return out;
}

type Bond = 'CH' | 'OH' | 'CdO' | 'CO';
const BONDS: Record<Bond, [string, string, string, number, number, number, number, string]> = {
	CH: ['C–H', 'C', 'H', 1, 2900, 2850, 2950, 'light H: fast wobble'],
	OH: ['O–H', 'O', 'H', 1, 3350, 3200, 3550, 'light H: fast wobble'],
	CdO: ['C=O', 'C', 'O', 2, 1700, 1680, 1750, 'double bond: stiff spring'],
	CO: ['C–O', 'C', 'O', 1, 1200, 1040, 1300, 'heavy atoms, single bond: slow']
};
const SCALE = frame(90, 290, 640, 50);

function bondScene(which: Bond) {
	const [name, a, b, order, wn, lo, hi, why] = BONDS[which];
	const base = SCALE.y + SCALE.h;
	const out: Entities = {
		...bondPic('bp', 220, 150, a, b, order),
		info: panel(440, 70, 335, [`absorbs near ${wn} cm⁻¹`, `range ${lo}–${hi} cm⁻¹`, why], {
			title: `${name} bond`,
			size: 16,
			highlight: 0
		}),
		scaleX: segment(SCALE.x, base, SCALE.x + SCALE.w, base, { width: 2 }),
		scaleL: text(SCALE.x + SCALE.w, base + 46, 'wavenumber / cm⁻¹', { size: 15, anchor: 'end' }),
		band: rect(sx(SCALE, -hi), base - 22, Math.max(6, sx(SCALE, -lo) - sx(SCALE, -hi)), 22, {
			tone: 'accent',
			fill: 0.35,
			width: 1
		}),
		mark: segment(sx(SCALE, -wn), base - 70, sx(SCALE, -wn), base - 26, {
			width: 3,
			arrow: 'end',
			tone: 'accent'
		}),
		markL: text(sx(SCALE, -wn), base - 88, `${name}: ${wn}`, { size: 16, tone: 'accent' })
	};
	for (let nu = 4000; nu >= 500; nu -= 500) {
		const x = sx(SCALE, -nu);
		out[`sc${nu}`] = segment(x, base, x, base + 5, { width: 1.5 });
		out[`sn${nu}`] = text(x, base + 18, String(nu), { size: 14, bold: false });
	}
	return { scene: { entities: out }, metrics: { bond: name, wn: `${wn} cm⁻¹`, id: '?' } };
}

// ── Step 3: why the order ──────────────────────────────────────────────────
function ladder(short = false): Entities {
	const rows: [Bond, number][] = [
		['OH', 110],
		['CH', 190],
		['CdO', 270],
		['CO', 350]
	];
	const out: Entities = {};
	for (const [k, y] of rows) {
		const [name, a, b, order, wn] = BONDS[k];
		Object.assign(out, bondPic(`l${k}`, 140, y, a, b, order, 130));
		out[`l${k}L`] = text(240, y, short ? `${name}: ${wn} cm⁻¹` : `${name}: about ${wn} cm⁻¹`, {
			size: 16,
			anchor: 'start'
		});
	}
	return out;
}

// ── Step 6: three bottles ──────────────────────────────────────────────────
type Bottle = 'ethanol' | 'acid' | 'propanone';
const F6 = frame(80, 80, 440, 230);
const BOTTLES: Record<Bottle, [string, Dip[], string[], string]> = {
	ethanol: [
		'ethanol',
		ETHANOL,
		['O–H 3200–3550: yes', 'O–H 2500–3300: no', 'C=O near 1700: no'],
		'an alcohol'
	],
	acid: [
		'ethanoic acid',
		ACID,
		['O–H 3200–3550: no', 'O–H 2500–3300: yes', 'C=O near 1700: yes'],
		'a carboxylic acid'
	],
	propanone: [
		'propanone',
		PROPANONE,
		['O–H 3200–3550: no', 'O–H 2500–3300: no', 'C=O near 1700: yes'],
		'a ketone'
	]
};
function bottleScene(b: Bottle) {
	const [name, dips, lines, family] = BOTTLES[b];
	return {
		scene: {
			entities: {
				...irAxes('a6', F6),
				spec: plot(F6, curve(F6, dips), { tone: 'blue', width: 2.5 }),
				info: panel(555, 90, 220, [...lines, `→ ${family}`], {
					title: name,
					size: 15,
					highlight: 3
				})
			}
		},
		metrics: { bond: 'C=O', wn: '1700 cm⁻¹', id: 'propanone' }
	};
}

// ── Step 5: the wide O–H ───────────────────────────────────────────────────
const FZ = frame(80, 90, 380, 220, 4000, 2500);
function wideScene(revealed: boolean): Entities {
	const out: Entities = {
		...irAxes('az', FZ),
		liq: plot(FZ, curve(FZ, ETHANOL, 4000, 2500), { tone: 'blue', width: 2.5 }),
		liqL: text(sx(FZ, -3350), sy(FZ, 40) + 20, 'liquid: broad', { size: 15, tone: 'blue' })
	};
	if (!revealed) {
		out.q = text(620, 200, '?', { size: 56, tone: 'unknown' });
		return out;
	}
	Object.assign(out, {
		gas: plot(FZ, curve(FZ, ETHANOL_GAS, 4000, 2500), { tone: 'accent', width: 2, dashed: true }),
		gasL: text(sx(FZ, -3650) - 8, sy(FZ, 28), 'gas: sharp', {
			size: 15,
			tone: 'accent',
			anchor: 'end'
		})
	});
	const xs = [500, 590, 680];
	xs.forEach((x, i) => {
		out[`hO${i}`] = text(x, 220, 'O', { size: 18 });
		out[`hH${i}`] = text(x + 40, 220, 'H', { size: 18 });
		out[`hC${i}`] = text(x, 150, '$\\ce{C2H5}$', { size: 15 });
		out[`hb${i}`] = segment(x + 9, 220, x + 31, 220, { width: 2.5 });
		out[`hr${i}`] = segment(x, 207, x, 165, { width: 2.5 });
		if (i < 2)
			out[`hd${i}`] = segment(x + 50, 220, x + 81, 220, { width: 2.5, dashed: true, tone: 'blue' });
	});
	out.hL = text(630, 265, 'hydrogen bonds (dashed)', { size: 15, tone: 'blue' });
	out.hL2 = text(630, 295, 'each O–H pulled differently', { size: 15 });
	return out;
}

// ── Step 7: breath and air ─────────────────────────────────────────────────
const gas = (
	p: string,
	x: number,
	y: number,
	name: 'carbon-dioxide' | 'water' | 'nitrogen' | 'oxygen',
	f: string,
	yes: boolean
): Entities => ({
	[p]: molecule(x, y, name, { r: 16 }),
	[`${p}F`]: text(x, y - 60, f, { size: 17 }),
	[`${p}S`]: text(x, y + 58, yes ? 'absorbs IR' : 'no IR absorbed', {
		size: 15,
		tone: yes ? 'result' : 'muted'
	})
});
function breathScene(): Entities {
	return {
		tube: rect(70, 140, 260, 60, { tone: 'blue', fill: 0.08 }),
		tubeL: text(200, 225, 'breath sample', { size: 15 }),
		lamp: counter(45, 170, { r: 14, tone: 'given' }),
		det: rect(340, 150, 22, 40, { tone: 'muted', fill: 0.5 }),
		beam: segment(62, 170, 336, 170, { width: 3, tone: 'accent', arrow: 'end' }),
		beamL: text(200, 112, 'infrared at 2950 cm⁻¹', { size: 15, tone: 'accent' }),
		res: text(200, 262, 'less light out = more ethanol', { size: 15 }),
		...gas('co2', 490, 150, 'carbon-dioxide', '$\\ce{CO2}$', true),
		...gas('h2o', 680, 140, 'water', '$\\ce{H2O}$', true),
		...gas('n2', 490, 320, 'nitrogen', '$\\ce{N2}$', false),
		...gas('o2', 680, 320, 'oxygen', '$\\ce{O2}$', false)
	};
}

const RECAP = [
	'Same-rate IR is absorbed',
	'Stiff, light: higher cm⁻¹',
	'O–H 3200–3550, broad',
	'C–H ~2900, C=O ~1700',
	'Dips down; 4000 → 500'
];

const F1 = frame(330, 80, 420, 220);
const F4 = frame(90, 80, 640, 230);

const lesson: LessonInput = {
	id: 'infrared-spectroscopy',
	title: 'Infrared: bonds that wobble',
	summary:
		'Every bond in a molecule wobbles like a spring and soaks up infrared light at its own rate. Read the dips and you can tell an alcohol from an acid from nail-polish remover.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['functional-groups'],
	metrics: [
		{ key: 'bond', label: 'Bond' },
		{ key: 'wn', label: 'Absorbs at' },
		{ key: 'id', label: 'Mystery liquid' }
	],
	goals: [
		{ text: 'Explain why each kind of bond absorbs its own infrared wavenumber', step: 3 },
		{ text: 'Read an infrared spectrum: dips, reversed scale, fingerprint region', step: 4 },
		{ text: 'Explain why O–H bands are broad', step: 5 },
		{ text: 'Identify alcohols, acids and ketones from O–H and C=O dips', step: 6 }
	],
	steps: [
		{
			short: 'Which liquid?',
			chapter: 'problem',
			title: 'Which clear liquid is this?',
			body: [
				'A lab has a bottle of clear liquid that has lost its label. It is one of three: ethanol, ethanoic acid (the acid in vinegar) or propanone (nail-polish remover). All three are colourless, and you should never taste or sniff an unknown chemical.',
				'Shine infrared light through one drop and you get this chart. <b>Which liquid is it, and how can light tell?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Infrared is light with longer waves than red light. You can’t see it, but you feel it as warmth from a fire or the sun.'
			},
			changes: [
				'+ unlabelled bottle',
				'+ three candidates',
				'+ its infrared spectrum',
				'+ question'
			],
			metrics: { bond: '?', wn: '?', id: '?' },
			scene: {
				entities: {
					cands: panel(20, 70, 240, ['ethanol?', 'ethanoic acid?', 'propanone?'], {
						title: 'Which liquid?',
						size: 16
					}),
					bottle: glass('tube', 140, 410, {
						fill: 0.55,
						liquid: '#d8e6f2',
						stopper: true,
						text: '?'
					}),
					...irAxes('a1', F1),
					spec: plot(F1, curve(F1, PROPANONE), { tone: 'blue', width: 2.5 })
				}
			}
		},
		{
			short: 'Bonds are springs',
			chapter: 'explore',
			title: 'Each bond wobbles at its own rate',
			body: [
				'A covalent bond behaves like a spring between two balls. It stretches and squeezes, back and forth, about $10^{13}$ to $10^{14}$ times a second, and each kind of bond has its own natural rate.',
				'Infrared that shakes at the same rate is <b>absorbed</b>: the bond takes its energy and stretches harder. Switch between bonds to see where each one absorbs.'
			],
			callout: {
				kind: 'concept',
				text: 'Chemists label infrared by its wavenumber: how many waves fit in 1 cm, in cm⁻¹. More waves per centimetre means a faster wobble and more energy.'
			},
			changes: [
				'− bottle and spectrum',
				'+ a bond drawn as a spring',
				'+ wavenumber scale with a marker',
				'~ switch the bond (toggle)'
			],
			metrics: bondScene('CH').metrics,
			interact: {
				kind: 'toggle',
				key: 'bond',
				label: 'Bond',
				value: 'CH',
				options: [
					{ value: 'CH', label: 'C–H' },
					{ value: 'OH', label: 'O–H' },
					{ value: 'CdO', label: 'C=O' },
					{ value: 'CO', label: 'C–O' }
				]
			},
			scene: bondScene('CH').scene,
			live: (v) => bondScene(String(v.bond) as Bond)
		},
		{
			short: 'Light and stiff',
			chapter: 'derive',
			title: 'Why O–H and C–H sit on the left',
			body: [
				'Two things set the rate, as with any spring. A <b>stiffer spring wobbles faster</b>, and a <b>lighter ball wobbles faster</b>.',
				'A C=O double bond is about twice as stiff as C–O. A spring twice as stiff wobbles $\\sqrt{2} \\approx 1.4$ times as fast: $1200 \\times 1.4 \\approx 1700$ cm⁻¹. A hydrogen atom is 12 to 16 times lighter than C or O, so C–H and O–H wobble fastest of all, near 2900 and 3350 cm⁻¹.'
			],
			callout: {
				kind: 'insight',
				text: 'The rule behind it: wavenumber grows with $\\sqrt{\\text{stiffness} \\div \\text{mass}}$. You need only the two ideas, stiffer and lighter, to place a bond on the scale.'
			},
			changes: ['− scale and single bond', '+ four bonds, fastest at the top', '+ rule panel'],
			metrics: { bond: 'C=O', wn: '1700 cm⁻¹', id: '?' },
			scene: {
				entities: {
					...ladder(),
					rule: panel(
						470,
						90,
						305,
						[
							'stiffer → faster',
							'lighter → faster',
							'C=O ≈ 2 × as stiff as C–O',
							'$1200 \\times \\sqrt{2} \\approx 1700$',
							'H lightest: above 2800'
						],
						{ title: 'Springs', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Reading a spectrum',
			chapter: 'technique',
			title: 'Dips point down, numbers run backwards',
			body: [
				'An infrared spectrum plots how much light gets through, the <b>transmittance</b>, against wavenumber. Where a bond absorbs, less light gets through, so each absorption is a dip. The scale runs from 4000 cm⁻¹ on the left to 500 cm⁻¹ on the right.',
				'Ethanol shows a wide O–H dip near 3350, C–H near 2950 and C–O near 1050. Below 1500 cm⁻¹ the crowd of small dips is the <b>fingerprint region</b>, a pattern unique to each compound.'
			],
			callout: {
				kind: 'warn',
				text: 'The dips are light taken in, not light given out, and a higher line means more light passed through. Read the axis carefully: the big numbers are on the left.'
			},
			changes: [
				'− springs and rule panel',
				'+ ethanol’s spectrum with labelled dips',
				'+ fingerprint region'
			],
			metrics: { bond: 'C=O', wn: '1700 cm⁻¹', id: '?' },
			scene: {
				entities: {
					fp: rect(sx(F4, -1500), F4.y, sx(F4, -500) - sx(F4, -1500), F4.h, {
						tone: 'teal',
						fill: 0.08,
						width: 1
					}),
					fpL: text((sx(F4, -1500) + sx(F4, -500)) / 2, F4.y + F4.h - 18, 'fingerprint region', {
						size: 15,
						tone: 'teal'
					}),
					...irAxes('a4', F4),
					spec: plot(F4, curve(F4, ETHANOL), { tone: 'blue', width: 2.5 }),
					name: text(300, 50, 'ethanol, $\\ce{C2H5OH}$', { size: 17, anchor: 'start' }),
					dOH: dipLabel(F4, ETHANOL, 3350, 'O–H, broad'),
					dCH: dipLabel(F4, ETHANOL, 2960, 'C–H'),
					dCO: text(sx(F4, -1050) - 22, sy(F4, trans(ETHANOL, 1050)) + 4, 'C–O', {
						size: 15,
						tone: 'accent',
						anchor: 'end'
					})
				}
			}
		},
		{
			short: 'The wide O–H',
			chapter: 'predict',
			title: 'Why is ethanol’s O–H dip so wide?',
			body: ['The C–H dips are narrow, but liquid ethanol’s O–H dip spreads across 350 cm⁻¹. Why?'],
			revealBody: [
				'<b>Hydrogen bonding.</b> In the liquid, each O–H is hydrogen-bonded to the O of a neighbour, and every one is pulled a little differently. Slightly different springs wobble at slightly different rates, so their dips merge into one wide band, 3200–3550 cm⁻¹.',
				'In ethanol gas the molecules are far apart, there is no hydrogen bonding, and the O–H dip is sharp, near 3650 cm⁻¹.'
			],
			callout: {
				kind: 'concept',
				text: 'A carboxylic acid’s O–H is hydrogen-bonded even more strongly, in pairs of molecules, so its band is wider still: 2500–3300 cm⁻¹, running into the C–H dips.'
			},
			changes: [
				'− full spectrum',
				'+ close-up of 4000–2500 cm⁻¹',
				'~ (after you answer) the gas spectrum and the hydrogen bonds'
			],
			metrics: { bond: 'O–H', wn: '3200–3550 cm⁻¹', id: '?' },
			predict: {
				question: 'Ethanol’s O–H dip is wide because…',
				choices: [
					{
						text: 'the liquid contains some water',
						hint: 'Pure, dry ethanol shows the same wide dip. Water’s own O–H dip would be wide too, for the same reason.'
					},
					{
						text: 'hydrogen bonds pull each O–H by a different amount, so each absorbs at a slightly different wavenumber',
						correct: true
					},
					{
						text: 'each ethanol molecule has many O–H bonds',
						hint: 'Each ethanol molecule has only one O–H. Count them in $\\ce{C2H5OH}$.'
					},
					{
						text: 'O–H is the strongest bond, so it absorbs the most light',
						hint: 'How much light is absorbed sets how deep a dip is, not how wide. Width means a spread of wavenumbers.'
					}
				]
			},
			scene: { entities: wideScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: wideScene(true) } } : {})
		},
		{
			short: 'Name the bottle',
			chapter: 'explore',
			title: 'Three liquids, three spectra',
			body: [
				'Switch between the three candidates. Look for two things: a wide O–H band, and a sharp C=O dip near 1700 cm⁻¹.',
				'Ethanol has O–H only. Ethanoic acid has a very wide O–H, 2500–3300, <b>and</b> a C=O. Propanone has a C=O but no O–H at all. The mystery bottle, with a C=O dip at 1715 and no O–H, is <b>propanone</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Check for O–H first, then C=O. Together they sort alcohols, carboxylic acids and ketones before you even look at the fingerprint region.'
			},
			changes: [
				'− close-up and hydrogen bonds',
				'+ spectrum of one candidate',
				'~ switch the liquid (toggle)',
				'+ checklist'
			],
			metrics: bottleScene('ethanol').metrics,
			interact: {
				kind: 'toggle',
				key: 'b',
				label: 'Liquid',
				value: 'ethanol',
				options: [
					{ value: 'ethanol', label: 'ethanol' },
					{ value: 'acid', label: 'ethanoic acid' },
					{ value: 'propanone', label: 'propanone' }
				]
			},
			scene: bottleScene('ethanol').scene,
			live: (v) => bottleScene(String(v.b) as Bottle)
		},
		{
			short: 'Breath and air',
			chapter: 'insight',
			title: 'Infrared in a breathalyser, and in the sky',
			body: [
				'Some police breathalysers shine infrared through a sample of breath and measure how much is absorbed near 2950 cm⁻¹, by the C–H bonds of ethanol. The less light that gets through, the more alcohol is in the breath.',
				'The same physics warms the Earth. Carbon dioxide and water vapour absorb the infrared given off by the warm ground; nitrogen and oxygen do not. That is what makes $\\ce{CO2}$ and water <b>greenhouse gases</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'A wobble absorbs infrared only if it shifts electric charge. The bonds in $\\ce{CO2}$ are polar, but the two identical atoms of $\\ce{N2}$ or $\\ce{O2}$ share their electrons equally, so their stretch moves no charge.'
			},
			changes: ['− spectrum and checklist', '+ breathalyser beam', '+ four gas molecules'],
			metrics: { bond: 'C–H', wn: '2950 cm⁻¹', id: 'propanone' },
			scene: { entities: breathScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Bonds wobble like springs; infrared of the same rate is <b>absorbed</b>.</li><li>Stiffer bonds and lighter atoms wobble faster, so they absorb at higher <b>wavenumbers</b> (cm⁻¹).</li><li>O–H: 3200–3550 cm⁻¹, broad from hydrogen bonding; in acids 2500–3300. C–H about 2900; C=O about 1700; C–O 1040–1300.</li><li>Spectra show dips pointing down, with the scale running from 4000 to 500 cm⁻¹; below 1500 is the <b>fingerprint region</b>.</li><li>O–H and C=O together tell alcohols, acids and ketones apart.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: NMR, which listens to the hydrogen atoms themselves and tells apart molecules that infrared cannot.'
			},
			changes: ['− breathalyser and gases', '+ the four springs', '+ recap card'],
			metrics: { bond: 'C=O', wn: '1700 cm⁻¹', id: 'propanone' },
			scene: {
				entities: {
					...ladder(true),
					rules: panel(430, 70, 345, RECAP, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'An infrared spectrum has a very broad dip from 2500 to 3300 cm⁻¹ and a sharp dip at 1710 cm⁻¹. What kind of compound is it?',
			choices: [
				{ text: 'an alcohol' },
				{ text: 'a ketone' },
				{ text: 'a carboxylic acid', correct: true },
				{ text: 'an alkane' }
			],
			explain:
				'A very wide O–H at 2500–3300 together with a C=O near 1700 is the pattern of a carboxylic acid, such as ethanoic acid.'
		},
		{
			kind: 'choice',
			question: 'Which bond absorbs infrared at the highest wavenumber?',
			choices: [{ text: 'C–O' }, { text: 'C=O' }, { text: 'C–H' }, { text: 'O–H', correct: true }],
			explain:
				'Bonds to light hydrogen atoms wobble fastest, and O–H (about 3350 cm⁻¹) is above C–H (about 2900).'
		},
		{
			kind: 'choice',
			question: 'Why is $\\ce{CO2}$ a greenhouse gas while $\\ce{N2}$ is not?',
			choices: [
				{ text: '$\\ce{CO2}$ is heavier, so it stays near the ground' },
				{ text: '$\\ce{CO2}$ absorbs the infrared given off by the warm ground', correct: true },
				{ text: '$\\ce{CO2}$ absorbs visible sunlight' },
				{ text: '$\\ce{N2}$ is much rarer in the air' }
			],
			explain:
				'The bonds in $\\ce{CO2}$ (and water) absorb infrared; nitrogen and oxygen do not, so they let that heat escape.'
		}
	]
};

export default lesson;
