import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-ionic-and-electrochemistry/10-electrolysis.md
 * The electrolysis cell is built from one glass beaker, two rect electrodes,
 * segment wires and a cell symbol (long thin + short thick plate), as in
 * physics 06/03-voltage. Ions are counters with their charge in the label.
 *
 * Constants: F = 96,500 C/mol (6.02e23 × 1.60e-19 = 96,320 ≈ 96,500).
 * Checks: CuCl2: E°cell = 0.34 − 1.36 = −1.02 V. 2.0 A × 1800 s = 3600 C;
 * 3600/96500 = 0.0373 mol e⁻; Cu: ÷ 2 = 0.0187 mol × 63.5 = 1.18 g.
 * Silver: 0.50 × 1800 = 900 C → 0.00933 mol → × 107.9 = 1.01 g.
 * Equations: Cu²⁺ + 2e⁻ → Cu; 2Cl⁻ → Cl2 + 2e⁻; 2H2O + 2e⁻ → H2 + 2OH⁻
 * (charge −2 = −2); Ag⁺ + e⁻ → Ag. Practice: 3.0 × 600 = 1800 C;
 * 9650/96500 = 0.100; 0.100 mol Cu = 6.35 g; Al 3600/96500/3 × 27.0 = 0.336 g.
 */

type Entities = Record<string, Entity>;

const F = 96500;

interface CellOpts {
	liquid?: { liquid: string; liquidAlpha: number };
	cathodeTone?: Tone;
	anodeTone?: Tone;
	labels: [string, string, string];
	on?: boolean;
	coat?: number;
}

const CUCL2 = { liquid: '#4f9fd8', liquidAlpha: 0.35 };
const CUSO4 = { liquid: '#3b82c4', liquidAlpha: 0.45 };
const CLEAR = { liquid: 'blue', liquidAlpha: 0.12 };

function cell(o: CellOpts): Entities {
	const on = o.on ?? true;
	const out: Entities = {
		bk: glass('beaker', 230, 360, { w: 260, h: 180, fill: 0.7, ...(o.liquid ?? CUCL2) }),
		ca: rect(160, 150, 26, 190, { tone: o.cathodeTone ?? 'ink', fill: 0.55, width: 2 }),
		an: rect(274, 150, 26, 190, { tone: o.anodeTone ?? 'ink', fill: 0.55, width: 2 }),
		w1: segment(173, 150, 173, 80, { width: 2.5 }),
		w2: segment(173, 80, 220, 80, { width: 2.5 }),
		bN: segment(222, 68, 222, 92, { width: 7 }),
		bP: segment(238, 55, 238, 105, { width: 3 }),
		w3: segment(240, 80, 287, 80, { width: 2.5 }),
		w4: segment(287, 80, 287, 150, { width: 2.5 }),
		ps: text(230, 32, on ? 'power on' : 'power off', { size: 16, tone: on ? 'result' : 'muted' }),
		sgL: text(140, 125, '−', { size: 26 }),
		sgR: text(320, 125, '+', { size: 26 }),
		lA: text(165, 388, o.labels[0], { size: 16 }),
		lB: text(305, 388, o.labels[1], { size: 16 }),
		lS: text(230, 414, o.labels[2], { size: 16 })
	};
	if (o.coat) {
		const t = o.coat;
		out.coat = rect(160 - t, 234, 26 + 2 * t, 106, { tone: 'accent', fill: 0.7, width: 1 });
	}
	return out;
}

const cu = (x: number, y: number) =>
	counter(x, y, { r: 14, tone: 'accent', text: 'Cu', label: '2+' });
const cl = (x: number, y: number) => counter(x, y, { r: 14, tone: 'teal', text: 'Cl', label: '−' });
const na = (x: number, y: number) =>
	counter(x, y, { r: 14, tone: 'muted', text: 'Na', label: '+' });
const bubbles = (side: 'a' | 'c', x: number): Entities => ({
	[`${side}b0`]: counter(x, 250, { r: 5, tone: 'muted' }),
	[`${side}b1`]: counter(x + 3, 280, { r: 5, tone: 'muted' }),
	[`${side}b2`]: counter(x - 1, 308, { r: 5, tone: 'muted' })
});

// ── step 2: copper chloride, power off / on ────────────────────────────────
function copperChloride(on: boolean, withPanel = true): Entities {
	const out: Entities = {
		...cell({ labels: ['cathode', 'anode', '$\\ce{CuCl2(aq)}$'], on, ...(on ? { coat: 3 } : {}) }),
		c0: on ? cu(135, 265) : cu(125, 265),
		c1: on ? cu(210, 305) : cu(335, 330),
		l0: on ? cl(252, 262) : cl(230, 262),
		l1: on ? cl(252, 330) : cl(125, 330),
		l2: on ? cl(335, 265) : cl(335, 265),
		l3: on ? cl(335, 330) : cl(230, 330),
		...(on ? bubbles('a', 307) : {})
	};
	if (withPanel)
		out.info = panel(
			400,
			110,
			370,
			on
				? [
						'− electrode: $\\ce{Cu^2+ + 2e- -> Cu}$',
						'+ electrode: $\\ce{2Cl- -> Cl2 + 2e-}$',
						'copper coats the − electrode',
						'chlorine bubbles at the + electrode'
					]
				: ['ions wander at random', 'nothing happens at the electrodes'],
			{ size: 17 }
		);
	return out;
}

// ── step 4: salt water ─────────────────────────────────────────────────────
function brine(revealed: boolean): Entities {
	return {
		...cell({ liquid: CLEAR, labels: ['cathode', 'anode', '$\\ce{NaCl(aq)}$, concentrated'] }),
		n0: na(135, 265),
		n1: na(228, 300),
		l0: cl(252, 262),
		l1: cl(252, 330),
		l2: cl(335, 300),
		...bubbles('a', 307),
		...bubbles('c', 196),
		gq: text(120, 205, revealed ? '$\\ce{H2}$' : '?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		}),
		gc: text(345, 205, '$\\ce{Cl2}$', { size: 20, tone: 'result' }),
		info: panel(
			400,
			110,
			370,
			revealed
				? [
						'−: $\\ce{2H2O + 2e- -> H2 + 2OH-}$',
						'+: $\\ce{2Cl- -> Cl2 + 2e-}$',
						'left: $\\ce{Na+}$ and $\\ce{OH-}$',
						'= sodium hydroxide'
					]
				: ['+ electrode: chlorine', '− electrode: ?', 'arriving: $\\ce{Na+}$ and $\\ce{H2O}$'],
			{ size: 17, ...(revealed ? { highlight: 0 } : {}) }
		)
	};
}

// ── step 6: copper plating with two sliders ────────────────────────────────
const fmt = (x: number, dp: number) => x.toFixed(dp);
/** Three significant figures, e.g. 0.0373 or 0.00933. */
const sf = (x: number) => x.toPrecision(3);

function plating(I: number, minutes: number) {
	const i = Math.max(1, Math.min(4, Math.round(I)));
	const t = Math.max(10, Math.min(60, Math.round(minutes / 10) * 10));
	const q = i * t * 60;
	const mol = q / F;
	const m = (mol / 2) * 63.5;
	return {
		scene: {
			entities: {
				...cell({
					liquid: CUSO4,
					cathodeTone: 'muted',
					anodeTone: 'accent',
					labels: ['steel key', 'copper', '$\\ce{CuSO4(aq)}$'],
					coat: 2 + m * 2
				}),
				work: panel(
					400,
					90,
					370,
					[
						`$Q = ${i} \\times ${t * 60} = ${q}$ C`,
						`mol $\\ce{e-} = ${q} \\div 96{,}500 = ${sf(mol)}$`,
						`mol Cu $= ${sf(mol)} \\div 2 = ${sf(mol / 2)}$`,
						`mass $= ${sf(mol / 2)} \\times 63.5 = ${fmt(m, 2)}$ g`
					],
					{ size: 17, highlight: 3 }
				),
				half: text(585, 300, '$\\ce{Cu^2+ + 2e- -> Cu}$', { size: 20 })
			}
		},
		metrics: { q: `${q} C`, mole: `${sf(mol)} mol`, m: `${fmt(m, 2)} g` }
	};
}

// ── step 7: the silver spoon ───────────────────────────────────────────────
function silver(revealed: boolean): Entities {
	return {
		...cell({
			liquid: CLEAR,
			cathodeTone: 'muted',
			anodeTone: 'muted',
			labels: ['spoon', 'silver', 'silver salt solution'],
			...(revealed ? { coat: 4 } : {})
		}),
		work: panel(
			400,
			90,
			370,
			[
				'$Q = 0.50 \\times 1800 = 900$ C',
				'mol $\\ce{e-} = 900 \\div 96{,}500 = 0.00933$',
				'$\\ce{Ag+ + e- -> Ag}$: 1 electron each',
				revealed
					? 'mass $= 0.00933 \\times 107.9 = 1.01$ g'
					: 'mass $= 0.00933 \\times 107.9 = \\ ?$ g'
			],
			{ size: 17, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
}

const lesson: LessonInput = {
	id: 'electrolysis',
	title: 'Electrolysis: splitting with electricity',
	summary:
		'A galvanic cell turns a reaction into electricity. Electrolysis runs the other way, electricity forcing a reaction that plates spoons with silver and makes chlorine from salt water, and Faraday’s constant says exactly how much.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['galvanic-cells', 'ions'],
	metrics: [
		{ key: 'q', label: 'Charge' },
		{ key: 'mole', label: 'Moles of e⁻' },
		{ key: 'm', label: 'Mass' }
	],
	goals: [
		{
			text: 'Describe electrolysis as ions moving to electrodes and gaining or losing electrons',
			step: 2
		},
		{ text: 'Compare the electrodes of electrolytic and galvanic cells', step: 3 },
		{ text: 'Predict the products of electrolysing a salt solution', step: 4 },
		{ text: 'Use $Q = It$ and $F = 96{,}500$ C/mol to find the mass deposited', step: 6 }
	],
	steps: [
		{
			short: 'Silver plating',
			chapter: 'problem',
			title: 'How do you coat a spoon in silver?',
			body: [
				'Silver-plated spoons and gold-plated jewellery look precious but are mostly cheaper metal under a thin shiny coat. The coat is laid down atom by atom by an electric current.',
				'How does electricity move metal from one place to another? And how much silver does 0.50 A lay down in 30 minutes?'
			],
			callout: {
				kind: 'concept',
				text: 'In a galvanic cell, a reaction makes electricity. In electrolysis, electricity forces a reaction that would not go by itself.'
			},
			changes: ['+ a plating cell with a spoon', '+ the questions'],
			metrics: { q: '?', mole: '?', m: '?' },
			scene: {
				entities: {
					...cell({
						liquid: CLEAR,
						cathodeTone: 'muted',
						anodeTone: 'muted',
						labels: ['spoon', 'silver', 'silver salt solution']
					}),
					q1: text(590, 150, 'how does a current move metal?', { size: 19, tone: 'unknown' }),
					q2: text(590, 220, '0.50 A for 30 minutes:', { size: 19 }),
					q3: text(590, 255, 'silver laid down = ? g', { size: 19, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Ions move',
			chapter: 'explore',
			title: 'Switch on: ions head for the electrodes',
			body: [
				'Dissolve copper(II) chloride in water: the solution holds blue $\\ce{Cu^2+}$ ions and $\\ce{Cl-}$ ions, free to move. Dip in two carbon rods joined to a power supply, and switch on.',
				'Positive copper ions drift to the <b>negative</b> electrode and gain electrons: copper metal coats it. Negative chloride ions drift to the <b>positive</b> electrode and lose electrons: bubbles of chlorine gas. This is <b>electrolysis</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Chlorine is toxic: teachers do this with a dilute solution, for a few minutes, in a fume cupboard or a well-aired room.'
			},
			changes: ['− the spoon', '+ copper chloride solution with its ions', '+ power switch'],
			metrics: { q: '?', mole: '?', m: '?' },
			interact: {
				kind: 'toggle',
				key: 'p',
				label: 'Power',
				value: 'off',
				options: [
					{ value: 'off', label: 'off' },
					{ value: 'on', label: 'on' }
				]
			},
			scene: { entities: copperChloride(false) },
			live: (v) => ({ scene: { entities: copperChloride(String(v.p) === 'on') } })
		},
		{
			short: 'Opposite signs',
			chapter: 'derive',
			title: 'Same names, opposite signs',
			body: [
				'Electrolysis is a galvanic cell run backwards. Splitting copper chloride has $E^\\circ_{cell} = 0.34 - 1.36 = -1.02$ V: negative, so it never happens by itself. A power supply pushing harder than 1.02 V forces the electrons the other way.',
				'The names still follow the chemistry: the <b>anode</b> is where oxidation happens and the <b>cathode</b> is where reduction happens. Only the signs swap: in electrolysis the anode is positive.'
			],
			callout: {
				kind: 'warn',
				text: '“The anode is always positive” is wrong. It is positive in electrolysis but negative in a galvanic cell. Name an electrode by what happens there: oxidation at the anode, reduction at the cathode.'
			},
			changes: [
				'− the cell',
				'+ galvanic and electrolytic cells compared',
				'+ why a push is needed'
			],
			metrics: { q: '?', mole: '?', m: '?' },
			scene: {
				entities: {
					tbl: table(
						90,
						70,
						[
							['', 'galvanic cell', 'electrolysis'],
							['energy', 'reaction → electricity', 'electricity → reaction'],
							['anode', 'oxidation, −', 'oxidation, +'],
							['cathode', 'reduction, +', 'reduction, −'],
							['$E^\\circ_{cell}$', 'positive', 'negative']
						],
						{ colW: [120, 250, 250], rowH: 46, size: 18, highlightRow: 2 }
					),
					ec: text(
						400,
						345,
						'$\\ce{CuCl2 -> Cu + Cl2}$: $E^\\circ_{cell} = 0.34 - 1.36 = -1.02$ V',
						{
							size: 20,
							w: 640
						}
					),
					ec2: text(400, 390, 'so the power supply must push with more than 1.02 V', {
						size: 18,
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'Salt water',
			chapter: 'predict',
			title: 'Electrolysing salt water: what forms at the cathode?',
			body: [
				'Now electrolyse concentrated salt water, sodium chloride solution. Chlorine bubbles at the anode as before. At the cathode, sodium ions and water molecules both arrive.',
				'Which one gains the electrons?'
			],
			revealBody: [
				'<b>Hydrogen gas forms, not sodium.</b> Water is far easier to reduce than $\\ce{Na+}$ ($E^\\circ = -2.71$ V): $\\ce{2H2O + 2e- -> H2 + 2OH-}$. Even if sodium did form, it would react with the water at once.',
				'The sodium ions stay in solution with the new hydroxide ions, so the liquid slowly becomes sodium hydroxide. Factories make chlorine, hydrogen and sodium hydroxide this way: the <b>chlor-alkali</b> industry.'
			],
			callout: {
				kind: 'insight',
				text: 'In a solution, whatever is easiest to reduce wins at the cathode. That is why reactive metals like sodium and aluminium are made from molten compounds, with no water present.'
			},
			changes: [
				'− the table',
				'+ salt water being electrolysed',
				'~ (after you answer) the cathode gas and both half-equations'
			],
			metrics: { q: '?', mole: '?', m: '?' },
			predict: {
				question: 'At the cathode you get…',
				choices: [
					{ text: 'hydrogen gas', correct: true },
					{
						text: 'sodium metal',
						hint: 'Na⁺ is very hard to reduce (E° = −2.71 V). Water is much easier.'
					},
					{
						text: 'chlorine gas',
						hint: 'Chlorine forms from negative ions, which go to the positive anode.'
					},
					{
						text: 'oxygen gas',
						hint: 'Oxygen would come from an oxidation, and oxidation happens at the anode.'
					}
				]
			},
			scene: { entities: brine(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: brine(true) } } : {})
		},
		{
			short: 'Counting electrons',
			chapter: 'derive',
			title: 'Count electrons in coulombs: the Faraday constant',
			body: [
				'Electricity is counted in <b>coulombs</b>: charge $Q = I \\times t$, current in amps times time in seconds. A current of 2.0 A for 30 minutes carries $2.0 \\times 1800 = 3600$ C.',
				'One mole of electrons carries $6.02 \\times 10^{23} \\times 1.60 \\times 10^{-19} \\approx 96{,}500$ C. This is the <b>Faraday constant</b>, $F$. So 3600 C is $3600 \\div 96{,}500 = 0.0373$ mol of electrons.'
			],
			callout: {
				kind: 'tip',
				text: '1 A means 1 coulomb flowing every second. Always change minutes to seconds first.'
			},
			changes: [
				'− the salt water cell',
				'+ a wire with an ammeter and electrons',
				'+ the Faraday constant'
			],
			metrics: { q: '3600 C', mole: '0.0373 mol', m: '?' },
			scene: {
				entities: {
					wa: segment(40, 150, 186, 150, { width: 2.5 }),
					wb: segment(234, 150, 380, 150, { width: 2.5 }),
					am: circle(210, 150, 24, { tone: 'ink' }),
					amA: text(210, 150, 'A', { size: 18 }),
					...Object.fromEntries(
						[70, 110, 150, 270, 310, 350].map((x, k) => [
							`e${k}`,
							counter(x, 150, { r: 14, tone: 'blue', text: 'e' })
						])
					),
					dir: segment(150, 200, 270, 200, { arrow: 'end', tone: 'blue', width: 2.5 }),
					n1: text(210, 255, '2.0 A for 30 min', { size: 18 }),
					n2: text(210, 290, '$Q = 2.0 \\times 1800 = 3600$ C', { size: 18 }),
					n3: text(210, 325, '$3600 \\div 96{,}500 = 0.0373$ mol', { size: 18, tone: 'result' }),
					rules: panel(
						420,
						90,
						350,
						[
							'$Q = I \\times t$ (C = A × s)',
							'1 electron: $1.60 \\times 10^{-19}$ C',
							'1 mol: $6.02 \\times 10^{23}$ of them',
							'$F \\approx 96{,}500$ C/mol',
							'mol of $\\ce{e-} = Q \\div F$'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Copper plating',
			chapter: 'explore',
			title: 'More current, more time, more copper',
			body: [
				'Plate copper onto a steel key in copper sulfate solution. Each $\\ce{Cu^2+}$ needs 2 electrons, $\\ce{Cu^2+ + 2e- -> Cu}$, so moles of copper = moles of electrons ÷ 2.',
				'Change the current and the time. Double either one and you double the copper: the mass deposited is <b>proportional to the charge</b> passed. This is Faraday’s first law.'
			],
			callout: {
				kind: 'tip',
				text: 'The anode is copper too. It dissolves as fast as copper plates onto the key, so the blue colour of the solution stays the same.'
			},
			changes: [
				'− the wire',
				'+ a copper plating cell',
				'+ working from charge to mass',
				'+ current and time sliders'
			],
			metrics: plating(2, 30).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'i', label: 'Current (A)', min: 1, max: 4, step: 1, value: 2 },
					{ key: 't', label: 'Time (min)', min: 10, max: 60, step: 10, value: 30 }
				]
			},
			scene: plating(2, 30).scene,
			live: (v) => plating(Number(v.i), Number(v.t))
		},
		{
			short: 'Silver spoon',
			chapter: 'technique',
			title: 'Back to the silver spoon',
			body: [
				'A spoon is silver-plated with a current of 0.50 A for 30 minutes. Silver ions need one electron each: $\\ce{Ag+ + e- -> Ag}$. What mass of silver is deposited?'
			],
			revealBody: [
				'<b>1.01 g.</b> $Q = 0.50 \\times 1800 = 900$ C, which is $900 \\div 96{,}500 = 0.00933$ mol of electrons, and so 0.00933 mol of silver: $0.00933 \\times 107.9 = 1.01$ g.',
				'Silver costs far more than copper, so platers work out the charge to lay down exactly as much as they need.'
			],
			callout: {
				kind: 'tip',
				text: 'Check the electrons in the half-equation: copper needs 2 per atom, silver only 1, so the same charge deposits twice as many silver atoms.'
			},
			changes: [
				'− the copper plating cell',
				'+ the spoon in its plating cell',
				'+ working',
				'~ (after you answer) the mass of silver'
			],
			metrics: { q: '900 C', mole: '0.00933 mol', m: '?' },
			interact: {
				kind: 'input',
				prompt: 'mass of silver = ? g',
				answer: 1.01,
				tolerance: 0.02,
				hints: [
					{
						values: [0.5, 0.503],
						text: 'You divided by 2, as for copper. Silver needs only 1 electron per atom.'
					},
					{ values: [0.0168, 0.017], text: 'Change 30 minutes to seconds first: 1800 s.' }
				],
				otherHint: '$Q = 0.50 \\times 1800$ C; divide by 96,500, then multiply by 107.9.'
			},
			scene: { entities: silver(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: silver(true) },
							metrics: { q: '900 C', mole: '0.00933 mol', m: '1.01 g' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Electrolysis</b> uses electricity to force a reaction with a negative $E^\\circ_{cell}$.</li><li>Positive ions go to the <b>cathode</b> (−) and are reduced; negative ions go to the <b>anode</b> (+) and are oxidised.</li><li>In solutions, whatever is easiest to reduce wins: salt water gives hydrogen, not sodium.</li><li>Charge $Q = It$; moles of electrons $= Q \\div F$, with $F = 96{,}500$ C/mol.</li><li>The half-equation says how many electrons each atom needs: 2 for copper, 1 for silver.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: batteries and fuel cells, galvanic cells built to be carried around, some of which are recharged by electrolysis.'
			},
			changes: ['− the spoon', '+ copper chloride electrolysis', '+ recap card'],
			metrics: { q: '900 C', mole: '0.00933 mol', m: '1.01 g' },
			scene: {
				entities: {
					...copperChloride(true, false),
					rules: panel(
						400,
						90,
						370,
						[
							'electricity forces a reaction',
							'cathode (−): reduction',
							'anode (+): oxidation',
							'$Q = It$; mol $\\ce{e-} = Q \\div F$',
							'$F = 96{,}500$ C/mol'
						],
						{ title: 'Rules', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In electrolysis, the cathode is…',
			choices: [
				{ text: 'positive, and reduction happens there' },
				{ text: 'negative, and oxidation happens there' },
				{ text: 'negative, and reduction happens there', correct: true },
				{ text: 'positive, and oxidation happens there' }
			],
			explain:
				'Positive ions drift to the negative cathode and gain electrons: reduction. The cathode is always where reduction happens.'
		},
		{
			kind: 'number',
			question:
				'A current of 5.0 A flows for 1930 s through copper sulfate solution. What mass of copper is deposited? ($F = 96{,}500$ C/mol, Cu = 63.5; give 2 decimal places.)',
			answer: 3.18,
			tolerance: 0.01,
			unit: 'g',
			explain:
				'$Q = 5.0 \\times 1930 = 9650$ C $= 0.100$ mol of electrons. $\\ce{Cu^2+}$ needs 2 each: 0.0500 mol $\\times 63.5 = 3.18$ g.'
		},
		{
			kind: 'choice',
			question:
				'You halve the current but run the electrolysis for twice as long. The mass of metal deposited…',
			choices: [
				{ text: 'halves' },
				{ text: 'stays the same', correct: true },
				{ text: 'doubles' },
				{ text: 'goes up four times' }
			],
			explain:
				'Mass depends on the charge $Q = It$. Half the current for twice the time passes the same charge.'
		}
	]
};

export default lesson;
