import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/09-electrode-potentials.md
 * Half-cells are built as in galvanic-cells (glass + rect + segments); the
 * hydrogen electrode adds an outlined rect hood and small bubble counters.
 * The electrochemical series is a vertical scale, 110 px per volt, broken
 * between −0.9 and −2.2 V (nothing sits there) so close values don't collide.
 *
 * Values (V): Li −3.04, Mg −2.37, Zn −0.76, Fe −0.44, H 0.00, Cu +0.34,
 * Ag +0.80. Checks: Zn–Cu 0.34 − (−0.76) = 1.10; Ag–Cu 0.80 − 0.34 = 0.46;
 * Cu vs H 0.00 − 0.34 = −0.34; Li–Cu 0.34 − (−3.04) = 3.38 (3.38/1.10 = 3.1).
 * Practice: Zn–Ag 1.56; Mg–Zn −0.76 + 2.37 = 1.61; Fe + Cu²⁺ +0.78;
 * Ag + H⁺ −0.80; X = −1.66, X–Cu 2.00.
 */

type Entities = Record<string, Entity>;

interface Couple {
	sym: string;
	e: number;
	eq: string;
}
const SERIES: Couple[] = [
	{ sym: 'Li', e: -3.04, eq: '$\\ce{Li+ + e- <=> Li}$' },
	{ sym: 'Mg', e: -2.37, eq: '$\\ce{Mg^2+ + 2e- <=> Mg}$' },
	{ sym: 'Zn', e: -0.76, eq: '$\\ce{Zn^2+ + 2e- <=> Zn}$' },
	{ sym: 'Fe', e: -0.44, eq: '$\\ce{Fe^2+ + 2e- <=> Fe}$' },
	{ sym: 'H₂', e: 0, eq: '$\\ce{2H+ + 2e- <=> H2}$' },
	{ sym: 'Cu', e: 0.34, eq: '$\\ce{Cu^2+ + 2e- <=> Cu}$' },
	{ sym: 'Ag', e: 0.8, eq: '$\\ce{Ag+ + e- <=> Ag}$' }
];
const LI = 0;
const ZN = 2;
const CU = 5;
/** Scale position: 110 px per volt, with the empty stretch from −0.9 to −2.2 V cut out. */
const ey = (e: number) => (e >= -0.9 ? 70 + (0.8 - e) * 110 : 290 + (-2.2 - e) * 110);
/** "−0.76 V" for learner text. */
const volts = (e: number) => `${e > 0 ? '+' : e < 0 ? '−' : ''}${Math.abs(e).toFixed(2)} V`;
/** "-0.76" for inside KaTeX, with brackets round negatives. */
const tex = (e: number) => (e < 0 ? `(-${Math.abs(e).toFixed(2)})` : e.toFixed(2));

interface ScaleOpts {
	pick?: number[];
	gap?: [number, number];
	short?: boolean;
}

function scale(o: ScaleOpts = {}): Entities {
	const out: Entities = {
		ax: segment(260, 55, 260, 262, { width: 3 }),
		ax2: segment(260, 288, 260, 400, { width: 3 }),
		br1: segment(248, 268, 272, 260, { width: 2 }),
		br2: segment(248, 290, 272, 282, { width: 2 })
	};
	SERIES.forEach((c, i) => {
		const y = ey(c.e);
		const on = o.pick?.includes(i);
		const tone: Tone = on ? 'accent' : o.pick ? 'muted' : 'ink';
		out[`tk${i}`] = segment(250, y, 270, y, { width: 2 });
		out[`v${i}`] = text(240, y, volts(c.e), { size: 15, anchor: 'end', tone });
		out[`cp${i}`] = text(280, y, o.short ? c.sym : c.eq, { size: 15, anchor: 'start', tone });
		if (on) out[`m${i}`] = counter(260, y, { r: 7, tone: 'accent' });
	});
	if (o.gap) {
		const [a, b] = o.gap;
		const ya = ey(SERIES[a]!.e);
		const yb = ey(SERIES[b]!.e);
		if (Math.abs(ya - yb) > 1) {
			out.gap = segment(140, ya, 140, yb, { arrow: 'both', tone: 'result', width: 2.5 });
			out.gapL = text(90, (ya + yb) / 2, `${Math.abs(SERIES[b]!.e - SERIES[a]!.e).toFixed(2)} V`, {
				size: 18,
				tone: 'result'
			});
		}
	}
	return out;
}

// ── step 1: one half-cell, one dangling lead ───────────────────────────────
function lonely(): Entities {
	return {
		bL: glass('beaker', 200, 350, { w: 160, h: 150, fill: 0.7, liquid: 'blue', liquidAlpha: 0.12 }),
		eL: rect(185, 170, 30, 160, { tone: 'muted', fill: 0.6, width: 2 }),
		w1: segment(200, 170, 200, 100, { width: 2.5 }),
		w2: segment(200, 100, 378, 100, { width: 2.5 }),
		w3: segment(422, 100, 500, 100, { width: 2.5 }),
		w4: segment(500, 100, 500, 220, { width: 2.5 }),
		vm: circle(400, 100, 22, { tone: 'ink' }),
		vmV: text(400, 100, 'V', { size: 18 }),
		read: text(400, 50, '? V', { size: 22, tone: 'unknown' }),
		loose: text(500, 250, 'to where?', { size: 18, tone: 'unknown' }),
		lL1: text(200, 378, 'zinc', { size: 17 }),
		lL2: text(200, 405, '$\\ce{ZnSO4(aq)}$', { size: 17 }),
		tbl: table(
			570,
			140,
			[
				['cell', 'voltage'],
				['Mg–Cu', '2.71 V'],
				['Zn–Cu', '1.10 V'],
				['Fe–Cu', '0.78 V']
			],
			{ colW: [100, 100], rowH: 40, size: 17 }
		)
	};
}

// ── step 2: against the standard hydrogen electrode ────────────────────────
function vsHydrogen(metal: 'zn' | 'cu'): Entities {
	const zn = metal === 'zn';
	const out: Entities = {
		bL: glass('beaker', 200, 350, {
			w: 160,
			h: 150,
			fill: 0.7,
			liquid: zn ? 'blue' : '#3b82c4',
			liquidAlpha: zn ? 0.12 : 0.45
		}),
		eL: rect(185, 170, 30, 160, { tone: zn ? 'muted' : 'accent', fill: 0.6, width: 2 }),
		bR: glass('beaker', 600, 350, { w: 160, h: 150, fill: 0.7, liquid: 'blue', liquidAlpha: 0.12 }),
		hood: rect(570, 160, 60, 165, { tone: 'ink', fill: 0, width: 2 }),
		pt: rect(592, 200, 16, 110, { tone: 'muted', fill: 0.8, width: 1.5 }),
		h0: counter(582, 300, { r: 5, tone: 'blue' }),
		h1: counter(618, 285, { r: 5, tone: 'blue' }),
		h2: counter(584, 268, { r: 5, tone: 'blue' }),
		gas: segment(720, 200, 640, 200, { arrow: 'end', width: 2 }),
		gasL: text(715, 170, '$\\ce{H2}$, 1 bar', { size: 16 }),
		w1: segment(200, 170, 200, 100, { width: 2.5 }),
		w2: segment(200, 100, 378, 100, { width: 2.5 }),
		w3: segment(422, 100, 600, 100, { width: 2.5 }),
		w4: segment(600, 100, 600, 200, { width: 2.5 }),
		vm: circle(400, 100, 22, { tone: 'ink' }),
		vmV: text(400, 100, 'V', { size: 18 }),
		read: text(400, 50, zn ? '0.76 V' : '0.34 V', { size: 22, tone: 'result' }),
		sb1: segment(265, 300, 265, 185, { width: 14, tone: 'muted' }),
		sb2: segment(265, 185, 535, 185, { width: 14, tone: 'muted' }),
		sb3: segment(535, 185, 535, 300, { width: 14, tone: 'muted' }),
		sbL: text(400, 214, 'salt bridge', { size: 16, tone: 'muted' }),
		res: text(400, 255, zn ? '$E^\\circ = -0.76$ V' : '$E^\\circ = +0.34$ V', {
			size: 20,
			tone: 'result'
		}),
		lL1: text(200, 378, zn ? 'zinc' : 'copper', { size: 17 }),
		lL2: text(200, 405, zn ? '$\\ce{ZnSO4(aq)}$' : '$\\ce{CuSO4(aq)}$', { size: 17 }),
		lR1: text(600, 378, 'platinum in $\\ce{H2}$', { size: 17 }),
		lR2: text(600, 405, '1 mol/dm³ $\\ce{H+}$', { size: 17 }),
		sgL: text(170, 140, zn ? '−' : '+', { size: 26 }),
		sgR: text(560, 140, zn ? '+' : '−', { size: 26 })
	};
	out.f1 = zn
		? segment(240, 78, 340, 78, { arrow: 'end', tone: 'blue', width: 3 })
		: segment(340, 78, 240, 78, { arrow: 'end', tone: 'blue', width: 3 });
	out.f1L = text(290, 60, '$\\ce{e-}$', { size: 18, tone: 'blue' });
	return out;
}

const seriesPanel = (lines: string[], o: Record<string, unknown> = {}) =>
	panel(500, 90, 275, lines, { size: 17, ...o });

// ── step 4: predict the Daniell cell ───────────────────────────────────────
function daniell(revealed: boolean): Entities {
	return {
		...scale({ pick: [ZN, CU] }),
		work: seriesPanel(
			revealed
				? [
						'$E^\\circ$ copper: +0.34 V',
						'$E^\\circ$ zinc: −0.76 V',
						'$E^\\circ_{cell} = (+0.34) - (-0.76)$',
						'$= 1.10$ V, as measured'
					]
				: ['$E^\\circ$ copper: +0.34 V', '$E^\\circ$ zinc: −0.76 V', '$E^\\circ_{cell} = \\ ?$'],
			revealed ? { highlight: 3 } : {}
		)
	};
}

// ── step 6: any pair ───────────────────────────────────────────────────────
function anyPair(l: number, r: number) {
	const a = Math.max(1, Math.min(7, Math.round(l))) - 1;
	const b = Math.max(1, Math.min(7, Math.round(r))) - 1;
	const A = SERIES[a]!;
	const B = SERIES[b]!;
	const d = Math.round((B.e - A.e) * 100) / 100;
	const verdict =
		d > 0
			? 'positive: goes as written'
			: d < 0
				? 'negative: runs backwards'
				: 'zero: no push either way';
	const dTex = `${d > 0 ? '+' : d < 0 ? '-' : ''}${Math.abs(d).toFixed(2)}`;
	return {
		scene: {
			entities: {
				...scale({ pick: [a, b], gap: [a, b] }),
				work: seriesPanel(
					[
						`left: ${A.sym}, ${volts(A.e)}`,
						`right: ${B.sym}, ${volts(B.e)}`,
						`$E^\\circ_{cell} = ${tex(B.e)} - ${tex(A.e)}$`,
						`$= ${dTex}$ V`,
						verdict
					],
					{ highlight: 4 }
				)
			}
		},
		metrics: { zn: '−0.76 V', cu: '+0.34 V', cell: volts(d) }
	};
}

// ── step 7: lithium ────────────────────────────────────────────────────────
function lithium(revealed: boolean): Entities {
	return {
		...scale({ pick: [LI, CU], ...(revealed ? { gap: [LI, CU] as [number, number] } : {}) }),
		work: seriesPanel(
			revealed
				? [
						'$E^\\circ$ lithium: −3.04 V',
						'$E^\\circ$ copper: +0.34 V',
						'$E^\\circ_{cell} = 0.34 - (-3.04)$',
						'$= 3.38$ V'
					]
				: ['$E^\\circ$ lithium: −3.04 V', '$E^\\circ$ copper: +0.34 V', '$E^\\circ_{cell} = \\ ?$'],
			revealed ? { highlight: 3 } : {}
		)
	};
}

const lesson: LessonInput = {
	id: 'electrode-potentials',
	title: 'Electrode potentials and E°cell',
	summary:
		'A voltmeter always needs two connections, so how can one half-cell have a voltage? Measure every half-cell against one reference and predict any cell’s voltage before you build it.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['galvanic-cells'],
	metrics: [
		{ key: 'zn', label: '$E^\\circ$ zinc' },
		{ key: 'cu', label: '$E^\\circ$ copper' },
		{ key: 'cell', label: '$E^\\circ_{cell}$' }
	],
	goals: [
		{ text: 'Describe the standard hydrogen electrode and standard electrode potential', step: 2 },
		{
			text: 'Use the electrochemical series to compare how easily species gain or lose electrons',
			step: 3
		},
		{ text: 'Calculate $E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode}$', step: 5 },
		{ text: 'Predict whether a redox reaction goes from the sign of $E^\\circ_{cell}$', step: 6 }
	],
	steps: [
		{
			short: 'One half-cell',
			chapter: 'problem',
			title: 'Can you measure one half-cell on its own?',
			body: [
				'Last lesson, the zinc–copper cell gave 1.10 V and magnesium–copper gave 2.71 V. It would be handy to give each half-cell its own number, then work out any cell without building it.',
				'But a voltmeter has two leads. It always measures a <b>difference</b> between two points. Where would the second lead go?'
			],
			callout: {
				kind: 'concept',
				text: 'It is like the height of a hill: you can only measure how high it is above something else, usually sea level.'
			},
			changes: [
				'+ a zinc half-cell',
				'+ a voltmeter with one lead loose',
				'+ last lesson’s voltages'
			],
			metrics: { zn: '?', cu: '?', cell: '?' },
			scene: { entities: lonely() }
		},
		{
			short: 'Hydrogen zero',
			chapter: 'explore',
			title: 'Measure against a standard hydrogen electrode',
			body: [
				'Chemists chose one half-cell as the zero: hydrogen gas bubbling over platinum in 1 mol/dm³ acid, at 25 °C. This <b>standard hydrogen electrode</b> is given 0.00 V by agreement.',
				'Connect another half-cell to it and the voltmeter reads that half-cell’s <b>standard electrode potential</b>, $E^\\circ$. Zinc is the negative side, so $E^\\circ = -0.76$ V. Copper is the positive side, so $E^\\circ = +0.34$ V.'
			],
			callout: {
				kind: 'tip',
				text: 'Standard means 25 °C (298 K), solutions at 1 mol/dm³ and gases at 1 bar (about 1 atmosphere). Change any of these and the potential changes too.'
			},
			changes: [
				'+ a standard hydrogen electrode',
				'+ salt bridge and voltmeter',
				'+ half-cell switch'
			],
			metrics: { zn: '−0.76 V', cu: '?', cell: '?' },
			interact: {
				kind: 'toggle',
				key: 'hc',
				label: 'Half-cell',
				value: 'zn',
				options: [
					{ value: 'zn', label: 'zinc' },
					{ value: 'cu', label: 'copper' }
				]
			},
			scene: { entities: vsHydrogen('zn') },
			live: (v) => {
				const cu = String(v.hc) === 'cu';
				return {
					scene: { entities: vsHydrogen(cu ? 'cu' : 'zn') },
					metrics: { zn: '−0.76 V', cu: cu ? '+0.34 V' : '?', cell: '?' }
				};
			}
		},
		{
			short: 'The series',
			chapter: 'insight',
			title: 'Line up the electrode potentials',
			body: [
				'Measure each half-cell against hydrogen and line them up. Every value is written for the half-equation as a <b>reduction</b>: ions gaining electrons.',
				'At the bottom, lithium at −3.04 V gives its electrons away most easily. At the top, silver ions take electrons most easily. This is the <b>electrochemical series</b>, and it matches the reactivity series you already know.'
			],
			callout: {
				kind: 'concept',
				text: 'A more negative $E^\\circ$ means a stronger push to lose electrons. A more positive $E^\\circ$ means a stronger pull to gain them.'
			},
			changes: [
				'− the cell',
				'+ seven half-cells on a scale of $E^\\circ$',
				'+ what the order means'
			],
			metrics: { zn: '−0.76 V', cu: '+0.34 V', cell: '?' },
			scene: {
				entities: {
					...scale(),
					work: seriesPanel([
						'top: ions take electrons',
						'bottom: metals give them',
						'order = reactivity series'
					])
				}
			}
		},
		{
			short: 'Daniell again',
			chapter: 'predict',
			title: 'Predict the zinc–copper voltage',
			body: [
				'Zinc is −0.76 V and copper is +0.34 V. What voltage should the zinc–copper cell give?'
			],
			revealBody: [
				'<b>1.10 V</b>, the value the meter showed. Take the positive electrode’s value minus the negative electrode’s: $(+0.34) - (-0.76) = 1.10$ V.',
				'In symbols: $E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode}$. The cathode is the half-cell higher up the series.'
			],
			callout: {
				kind: 'insight',
				text: 'A positive $E^\\circ_{cell}$ means the reaction goes by itself, as written. Here zinc really does reduce copper ions.'
			},
			changes: [
				'~ zinc and copper highlighted',
				'+ the question',
				'~ (after you answer) the working'
			],
			metrics: { zn: '−0.76 V', cu: '+0.34 V', cell: '?' },
			predict: {
				question: 'E°cell for Zn | Zn²⁺ || Cu²⁺ | Cu?',
				choices: [
					{ text: '1.10 V', correct: true },
					{
						text: '−0.42 V',
						hint: 'You added the two values. The meter reads the gap between them: subtract.'
					},
					{ text: '0.42 V', hint: 'Watch the signs: 0.34 − (−0.76) = 0.34 + 0.76.' },
					{
						text: '−1.10 V',
						hint: 'Right way round: cathode minus anode, and copper is the cathode.'
					}
				]
			},
			scene: { entities: daniell(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: daniell(true) },
							metrics: { zn: '−0.76 V', cu: '+0.34 V', cell: '+1.10 V' }
						}
					: {}
		},
		{
			short: 'Why subtract',
			chapter: 'derive',
			title: 'The voltage is the gap on the ladder',
			body: [
				'Think of the series as a ladder of voltages. Copper’s rung is at +0.34 V and zinc’s at −0.76 V. The voltmeter reads the <b>distance between the rungs</b>, like the distance between two points on a number line: higher minus lower.',
				'That is why the hydrogen zero cancels out. Measure from any zero you like: the gap stays 1.10 V.'
			],
			callout: {
				kind: 'warn',
				text: 'Never multiply $E^\\circ$ by the numbers in the balanced equation. For $\\ce{Cu + 2Ag+ -> Cu^2+ + 2Ag}$, $E^\\circ_{cell} = 0.80 - 0.34 = 0.46$ V, not $2 \\times 0.80 - 0.34$. A voltage is a push on each electron, not an amount.'
			},
			changes: ['+ the gap between zinc and copper', '~ the working: higher minus lower'],
			metrics: { zn: '−0.76 V', cu: '+0.34 V', cell: '+1.10 V' },
			scene: {
				entities: {
					...scale({ pick: [ZN, CU], gap: [ZN, CU] }),
					work: seriesPanel(
						[
							'gap = higher − lower',
							'$(+0.34) - (-0.76) = 1.10$ V',
							'silver and copper:',
							'$0.80 - 0.34 = 0.46$ V'
						],
						{ highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Any pair',
			chapter: 'explore',
			title: 'Pick any two half-cells',
			body: [
				'Choose a left half-cell (the one you guess is the anode) and a right half-cell. The working uses $E^\\circ_{cell} = E^\\circ_{right} - E^\\circ_{left}$.',
				'If $E^\\circ_{cell}$ is positive, the cell works as written. If it is negative, the reaction runs the other way: swap the half-cells. Try copper on the left and hydrogen on the right: −0.34 V, which is why copper doesn’t fizz in dilute acid.'
			],
			callout: {
				kind: 'tip',
				text: 'The half-cell lower in the series is always the anode, the negative electrode.'
			},
			changes: [
				'~ any two half-cells highlighted',
				'+ the gap between them',
				'+ two half-cell sliders'
			],
			metrics: anyPair(3, 6).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'l', label: 'Left half-cell', min: 1, max: 7, step: 1, value: 3 },
					{ key: 'r', label: 'Right half-cell', min: 1, max: 7, step: 1, value: 6 }
				]
			},
			scene: anyPair(3, 6).scene,
			live: (v) => anyPair(Number(v.l), Number(v.r))
		},
		{
			short: 'Lithium',
			chapter: 'technique',
			title: 'Why lithium makes powerful cells',
			body: [
				'Lithium sits at the very bottom of the series, at −3.04 V. Work out $E^\\circ_{cell}$ for a lithium half-cell joined to a copper half-cell.'
			],
			revealBody: [
				'<b>3.38 V</b>: $0.34 - (-3.04) = 3.38$ V, about three times the zinc–copper cell. The bigger the gap on the ladder, the bigger the voltage.',
				'That is why phones and laptops use lithium: one lithium cell does the work of two or three zinc ones.'
			],
			callout: {
				kind: 'tip',
				text: 'Lithium reacts with water, so real lithium cells contain no water at all. You’ll see how in the last lesson of this module.'
			},
			changes: [
				'~ lithium and copper highlighted',
				'+ the question',
				'~ (after you answer) the gap and the working'
			],
			metrics: { zn: '−0.76 V', cu: '+0.34 V', cell: '?' },
			interact: {
				kind: 'input',
				prompt: 'E°cell = ? V',
				answer: 3.38,
				tolerance: 0.01,
				hints: [
					{ values: [-2.7, 2.7], text: 'You added. Subtract: right minus left, $0.34 - (-3.04)$.' },
					{
						values: [-3.38],
						text: 'Copper is the cathode (higher up), so it goes first: $0.34 - (-3.04)$.'
					}
				],
				otherHint: 'Higher minus lower: $0.34 - (-3.04)$.'
			},
			scene: { entities: lithium(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: lithium(true) },
							metrics: { zn: '−0.76 V', cu: '+0.34 V', cell: '+3.38 V' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A half-cell’s <b>standard electrode potential</b> $E^\\circ$ is measured against the standard hydrogen electrode, 0.00 V, at 25 °C, 1 mol/dm³ and 1 bar.</li><li>$E^\\circ$ values are written for reductions. The more negative, the more easily the metal gives away electrons.</li><li>The <b>electrochemical series</b> follows the reactivity series.</li><li>$E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode}$: the gap between the two rungs. Never multiply $E^\\circ$ by equation numbers.</li><li>A positive $E^\\circ_{cell}$ means the reaction goes by itself.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: push electrons the other way with a power supply, and split compounds with electricity.'
			},
			changes: ['~ the scale shows symbols only', '+ recap card'],
			metrics: { zn: '−0.76 V', cu: '+0.34 V', cell: '+1.10 V' },
			scene: {
				entities: {
					...scale({ short: true }),
					rules: panel(
						340,
						80,
						430,
						[
							'$E^\\circ$: against hydrogen, 0.00 V',
							'written as reductions',
							'more negative: gives electrons',
							'$E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode}$',
							'positive $E^\\circ_{cell}$: it goes'
						],
						{ title: 'Rules', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'$E^\\circ(\\ce{Mg^2+}/\\ce{Mg}) = -2.37$ V and $E^\\circ(\\ce{Fe^2+}/\\ce{Fe}) = -0.44$ V. What is $E^\\circ_{cell}$ for a magnesium–iron cell?',
			answer: 1.93,
			tolerance: 0.01,
			unit: 'V',
			explain: 'Higher minus lower: $-0.44 - (-2.37) = 1.93$ V.'
		},
		{
			kind: 'choice',
			question:
				'For silver with dilute acid, $E^\\circ_{cell} = 0.00 - 0.80 = -0.80$ V. What does this tell you?',
			choices: [
				{ text: 'silver fizzes in dilute acid, giving hydrogen' },
				{ text: 'silver does not react with dilute acid', correct: true },
				{ text: 'silver reacts, but slowly' },
				{ text: 'nothing, until the cell is built' }
			],
			explain:
				'A negative $E^\\circ_{cell}$ means the reaction does not run as written, so silver does not give electrons to $\\ce{H+}$.'
		},
		{
			kind: 'choice',
			question: 'Which statement about standard electrode potentials is true?',
			choices: [
				{
					text: 'The more negative $E^\\circ$, the more easily the metal gives away electrons',
					correct: true
				},
				{ text: 'The more negative $E^\\circ$, the more easily its ions gain electrons' },
				{ text: 'The standard hydrogen electrode is given +1.00 V' },
				{ text: 'A voltmeter can measure one half-cell on its own' }
			],
			explain:
				'Metals at the bottom of the series, like lithium, give away electrons most easily. The hydrogen electrode is 0.00 V by agreement.'
		}
	]
};

export default lesson;
