import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { counter, panel, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-mole-and-stoichiometry/09-concentration.md
 * Solute particles are `counter`s on a grid fitted to the liquid, so their
 * crowding shows the concentration; ids d0…d11 slide from the jug into the
 * glass when the ORS is poured. The volumetric flask is a round flask with a
 * mark `segment` on its neck (no kit entity for it).
 *
 * Numbers: sherbet 10 g / 0.100 dm³ = 100 g/dm³, 30 g / 0.500 dm³ = 60 g/dm³.
 * ORS glucose 13.5 g ÷ 180 = 0.075 mol in 1.00 dm³. NaCl 5.85 ÷ 58.5 =
 * 0.100 mol in 0.250 dm³ = 0.400 mol/dm³. 0.100 × 0.0250 = 0.00250 mol.
 * Dilution 1.00 × 10 = 0.100 × 100.
 */

type Entities = Record<string, Entity>;

const SUGAR = '#f2e6b8';

/** k particles on a jittered grid inside the box (x0, y0, w, h). */
function dots(
	out: Entities,
	prefix: string,
	from: number,
	k: number,
	x0: number,
	y0: number,
	w: number,
	h: number,
	r = 6
) {
	if (k <= 0) return;
	const cols = Math.max(1, Math.round(Math.sqrt((k * w) / h)));
	const rows = Math.ceil(k / cols);
	const cw = w / cols;
	const ch = h / rows;
	for (let i = 0; i < k; i++) {
		const c = i % cols;
		const rr = Math.floor(i / cols);
		const jx = Math.sin((from + i) * 12.9898) * 0.15 * cw;
		const jy = Math.cos((from + i) * 7.233) * 0.12 * ch;
		out[`${prefix}${from + i}`] = counter(x0 + (c + 0.5) * cw + jx, y0 + (rr + 0.5) * ch + jy, {
			r,
			tone: 'accent'
		});
	}
}

/** Liquid box of a beaker (base-centre x, base y, width, height, fill). */
function liquid(x: number, y: number, w: number, h: number, fill: number) {
	const top = y - h * fill;
	return { x0: x - w / 2 + 10, y0: top + 6, w: w - 20, h: y - top - 12 };
}

// ── Step 2: sugar and volume sliders ───────────────────────────────────────
function sugarScene(m: number, V: number) {
	const fill = (0.9 * V) / 500;
	const c = Math.round(m / (V / 1000));
	const out: Entities = {
		jug: glass('beaker', 220, 380, { w: 200, h: 300, fill, liquid: SUGAR, liquidAlpha: 0.5 })
	};
	const L = liquid(220, 380, 200, 300, fill);
	dots(out, 'd', 0, Math.round(m / 2.5), L.x0, L.y0, L.w, L.h);
	out.card = panel(
		400,
		110,
		370,
		[
			`sugar: ${m} g`,
			`solution: ${V} cm³ $= ${(V / 1000).toFixed(3)}$ dm³`,
			'concentration = mass ÷ volume',
			`= ${c} g/dm³`
		],
		{ size: 18, highlight: 3 }
	);
	return {
		scene: { entities: out },
		metrics: { n: `${m} g`, V: `${V} cm³`, c: `${c} g/dm³` }
	};
}

// ── Steps 3, 4 and 8: the ORS jug ──────────────────────────────────────────
function orsJug(out: Entities, fill: number, k: number) {
	out.jug = glass('beaker', 230, 380, { w: 200, h: 300, fill, liquid: 'teal', liquidAlpha: 0.25 });
	const L = liquid(230, 380, 200, 300, fill);
	dots(out, 'd', 0, k, L.x0, L.y0, L.w, L.h);
}

function orsScene(): Entities {
	const out: Entities = {};
	orsJug(out, 0.9, 12);
	out.jugL = text(230, 410, 'ORS made up to 1.00 dm³', { size: 17 });
	out.work = panel(
		400,
		80,
		370,
		[
			'glucose in the packet: 13.5 g',
			'$M(\\ce{C6H12O6}) = 180$ g/mol',
			'$n = 13.5 \\div 180 = 0.075$ mol',
			'$c = n \\div V = 0.075 \\div 1.00$',
			'$c$ = 0.075 mol/dm³'
		],
		{ size: 18, highlight: 4 }
	);
	out.forms = text(585, 330, '$n = c \\times V$   ·   $V = n \\div c$', {
		size: 18,
		tone: 'muted'
	});
	return out;
}

function pourScene(revealed: boolean): Entities {
	const out: Entities = {};
	orsJug(out, 0.45, 6);
	out.cup = glass('beaker', 560, 380, {
		w: 100,
		h: 300,
		fill: 0.9,
		liquid: 'teal',
		liquidAlpha: 0.25
	});
	out.jugL = text(230, 410, 'jug: 0.500 dm³', { size: 17 });
	out.cupL = text(560, 410, 'glass: 0.500 dm³', { size: 17 });
	if (revealed) {
		const L = liquid(560, 380, 100, 300, 0.9);
		dots(out, 'd', 6, 6, L.x0, L.y0, L.w, L.h);
		out.same = text(400, 50, 'both 0.075 mol/dm³', { size: 20, tone: 'result' });
	} else {
		out.q = text(560, 230, '?', { size: 40, tone: 'unknown' });
	}
	return out;
}

// ── Step 6: moles in a measured volume ─────────────────────────────────────
function sampleScene(revealed: boolean): Entities {
	return {
		bottle: glass('beaker', 160, 340, { fill: 0.7, liquid: 'blue' }),
		bottleL: text(160, 370, '0.100 mol/dm³ hydrochloric acid', { size: 16 }),
		cyl: glass('cylinder', 380, 340, { fill: 0.5, liquid: 'blue', ticks: 10 }),
		cylL: text(380, 370, '25.0 cm³', { size: 17 }),
		f1: text(610, 150, '$n = c \\times V$', { size: 22 }),
		f2: text(610, 200, '$= 0.100 \\times 25.0 \\div 1000$', { size: 20 }),
		f3: revealed
			? text(610, 260, '= 0.00250 mol', { size: 22, tone: 'result', bold: true })
			: text(610, 260, '= ? mol', { size: 22, tone: 'unknown', bold: true })
	};
}

// ── Step 7: dilution ───────────────────────────────────────────────────────
function dilutionScene(): Entities {
	const out: Entities = {
		small: glass('beaker', 120, 320, { w: 80, h: 100, fill: 0.675, liquid: 'blue' }),
		smallL: text(120, 350, '10 cm³ of 1.00 mol/dm³', { size: 16 }),
		arr: segment(200, 260, 340, 260, { width: 3, arrow: 'end' }),
		arrL: text(270, 228, 'add water to 100 cm³', { size: 15, tone: 'muted' }),
		big: glass('beaker', 470, 380, {
			w: 200,
			h: 300,
			fill: 0.9,
			liquid: 'blue',
			liquidAlpha: 0.15
		}),
		bigL: text(470, 410, '100 cm³ of 0.100 mol/dm³', { size: 16 }),
		rule: panel(600, 60, 175, ['moles: 0.0100', 'in both', '$c_1V_1 = c_2V_2$'], {
			size: 17,
			highlight: 2
		})
	};
	const S = liquid(120, 320, 80, 100, 0.675);
	dots(out, 'p', 0, 10, S.x0 - 4, S.y0, S.w + 8, S.h, 5);
	const B = liquid(470, 380, 200, 300, 0.9);
	dots(out, 'q', 0, 10, B.x0, B.y0, B.w, B.h, 5);
	return out;
}

const RULES = [
	'Concentration: solute per dm³',
	'$c = n \\div V$ (V in dm³)',
	'$n = c \\times V$',
	'cm³ ÷ 1000 = dm³',
	'Pouring out: same c',
	'Diluting: $c_1V_1 = c_2V_2$'
];

const lesson: LessonInput = {
	id: 'concentration',
	title: 'Concentration and molarity',
	summary:
		'Less sugar can taste sweeter. Concentration says how much is dissolved in each litre, and chemists count it in moles.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['molar-mass', 'solutions-and-solubility'],
	metrics: [
		{ key: 'n', label: 'Moles' },
		{ key: 'V', label: 'Volume' },
		{ key: 'c', label: 'Concentration' }
	],
	goals: [
		{
			text: 'See that concentration depends on both the amount of solute and the volume of solution',
			step: 2
		},
		{ text: 'Use concentration in mol/dm³: $c = n \\div V$', step: 3 },
		{ text: 'Make up a solution and find its concentration, with volumes in dm³', step: 5 },
		{
			text: 'Find moles from concentration and volume, $n = c \\times V$, and use it for dilution',
			step: 7
		}
	],
	steps: [
		{
			short: 'Which is sweeter?',
			chapter: 'problem',
			title: 'Which drink is sweeter?',
			body: [
				'Two drinks of nimbu pani. Glass A has <b>10 g of sugar</b> stirred into 100 cm³. Jug B has <b>30 g of sugar</b> in 500 cm³, three times as much sugar.',
				'Which one tastes sweeter? Each sip you take is a small volume, so think about how much sugar is in each sip.'
			],
			callout: {
				kind: 'concept',
				text: 'A solution is a solute (here sugar) dissolved in a solvent (here water). 100 cm³ is about half a glass.'
			},
			changes: ['+ glass A', '+ jug B', '+ the question'],
			metrics: { n: '?', V: '?', c: '?' },
			scene: {
				entities: {
					q: text(400, 60, 'sweeter: A or B?', { size: 22, tone: 'unknown', bold: true }),
					gA: glass('beaker', 220, 320, {
						w: 100,
						h: 130,
						fill: 0.75,
						liquid: SUGAR,
						liquidAlpha: 0.6
					}),
					gAL: text(220, 350, 'glass A', { size: 18 }),
					gAM: text(220, 380, '10 g of sugar in 100 cm³', { size: 17 }),
					gB: glass('beaker', 560, 320, {
						w: 170,
						h: 220,
						fill: 0.8,
						liquid: SUGAR,
						liquidAlpha: 0.6
					}),
					gBL: text(560, 350, 'jug B', { size: 18 }),
					gBM: text(560, 380, '30 g of sugar in 500 cm³', { size: 17 })
				}
			}
		},
		{
			short: 'Mass and volume',
			chapter: 'explore',
			title: 'Sugar per litre',
			body: [
				'Drag the sliders. More sugar packs more particles into the same liquid; more water spreads the same particles out. What you taste depends on <b>how crowded</b> the particles are: the mass in each litre.',
				'Glass A: $10 \\div 0.100 = 100$ g/dm³. Jug B: $30 \\div 0.500 = 60$ g/dm³. So <b>glass A is sweeter</b>, though it has less sugar. This is the <b>concentration</b>: the amount of solute in each dm³ of solution.'
			],
			callout: { kind: 'tip', text: 'Divide cm³ by 1000 to get dm³. 100 cm³ is 0.100 dm³.' },
			changes: [
				'− two drinks',
				'+ beaker with sugar particles',
				'+ concentration card',
				'+ sugar and volume sliders'
			],
			metrics: sugarScene(10, 100).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'm', label: 'Sugar (g)', min: 5, max: 30, step: 5, value: 10 },
					{ key: 'V', label: 'Volume (cm³)', min: 100, max: 500, step: 100, value: 100 }
				]
			},
			scene: sugarScene(10, 100).scene,
			live: (v) => sugarScene(Number(v.m), Number(v.V))
		},
		{
			short: 'Moles per litre',
			chapter: 'derive',
			title: 'Count the particles: mol/dm³',
			body: [
				'Reactions happen between particles, so chemists measure concentration in <b>moles per dm³</b>, written mol/dm³ (also mol/L, or M for “molar”). It is the moles of solute divided by the volume of solution: <b>$c = n \\div V$</b>.',
				'A packet of ORS, oral rehydration salts, made up to 1 litre, holds 13.5 g of glucose. That is $13.5 \\div 180 = 0.075$ mol, so the glucose concentration is <b>0.075 mol/dm³</b>. Rearranged, $n = c \\times V$ gives the moles in any volume you pour.'
			],
			callout: {
				kind: 'tip',
				text: 'ORS is a mix of glucose and salts given for diarrhoea and dehydration. The amounts are set carefully, which is why the packet says exactly how much water to use.'
			},
			changes: ['~ beaker: 1.00 dm³ of ORS', '+ moles-per-litre working', '+ the rearranged forms'],
			metrics: { n: '0.075 mol', V: '1.00 dm³', c: '0.075 mol/dm³' },
			scene: { entities: orsScene() }
		},
		{
			short: 'Pour half',
			chapter: 'predict',
			title: 'Pour half the ORS into a glass',
			body: [
				'You pour exactly half of the 1 litre of ORS into a tall glass, so each holds 0.500 dm³.',
				'What is the glucose concentration in the glass?'
			],
			revealBody: [
				'<b>The same, 0.075 mol/dm³.</b> The glass has half the glucose, 0.0375 mol, but also half the volume: $0.0375 \\div 0.500 = 0.075$ mol/dm³. Every sip has as many glucose particles as before. Only adding or removing water changes the concentration.'
			],
			callout: {
				kind: 'insight',
				text: 'Concentration is like the price per kg of rice: buying half as much doesn’t change the price per kg.'
			},
			changes: [
				'~ jug: half the ORS',
				'+ a tall glass with the other half',
				'~ (after you answer) particles appear in the glass'
			],
			metrics: { n: '?', V: '0.500 dm³', c: '?' },
			predict: {
				question: 'The concentration in the glass is…',
				choices: [
					{
						text: 'half: 0.0375 mol/dm³',
						hint: 'Half the glucose, yes, but also half the volume. Divide moles by volume.'
					},
					{ text: 'the same: 0.075 mol/dm³', correct: true },
					{
						text: 'double: 0.150 mol/dm³',
						hint: 'Pouring adds no glucose. The particles are as crowded in the glass as in the jug.'
					}
				]
			},
			scene: { entities: pourScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: pourScene(true) },
							metrics: { n: '0.0375 mol', V: '0.500 dm³', c: '0.075 mol/dm³' }
						}
					: {}
		},
		{
			short: 'Make a solution',
			chapter: 'technique',
			title: '5.85 g of salt in a 250 cm³ flask',
			body: [
				'To make a solution of known concentration, a chemist dissolves 5.85 g of salt, sodium chloride, in a little water in a <b>volumetric flask</b>, then adds water until the bottom of the curved surface sits on the mark: exactly 250 cm³ of solution.',
				'$M(\\ce{NaCl}) = 58.5$, so that is 0.100 mol. The volume is 0.250 dm³. So $c = 0.100 \\div 0.250 = $ <b>0.400 mol/dm³</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Turn cm³ into dm³ before you divide. $0.100 \\div 250 = 0.0004$ is a thousand times too small. And “made up to 250 cm³” means the solution, not the water added, is 250 cm³.'
			},
			changes: ['− jug and glass', '+ a volumetric flask', '+ the working'],
			metrics: { n: '0.100 mol', V: '0.250 dm³', c: '0.400 mol/dm³' },
			scene: {
				entities: {
					flask: glass('round', 180, 360, {
						w: 130,
						h: 220,
						fill: 0.864,
						liquid: 'blue',
						liquidAlpha: 0.2
					}),
					mark: segment(150, 170, 210, 170, { width: 2.5 }),
					markL: text(225, 170, 'mark', { size: 15, tone: 'muted', anchor: 'start' }),
					flaskL: text(180, 395, '250 cm³ volumetric flask', { size: 17 }),
					work: panel(
						360,
						90,
						410,
						[
							'$n = 5.85 \\div 58.5 = 0.100$ mol',
							'$V = 250 \\div 1000 = 0.250$ dm³',
							'$c = 0.100 \\div 0.250$',
							'$c$ = 0.400 mol/dm³'
						],
						{ size: 18, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Moles in a sample',
			chapter: 'technique',
			title: 'How many moles in 25.0 cm³?',
			body: [
				'You measure out 25.0 cm³ of hydrochloric acid whose label says 0.100 mol/dm³. This is the starting point of every titration calculation.',
				'How many moles of HCl are in the 25.0 cm³?'
			],
			revealBody: [
				'<b>0.00250 mol.</b> $V = 25.0 \\div 1000 = 0.0250$ dm³, and $n = c \\times V = 0.100 \\times 0.0250 = 0.00250$ mol.'
			],
			callout: {
				kind: 'tip',
				text: 'Dilute hydrochloric acid still stings in a cut or an eye: wear goggles, and wipe up spills at once.'
			},
			changes: [
				'− the flask',
				'+ acid bottle and measuring cylinder',
				'+ $n = c \\times V$',
				'~ (after you answer) the moles appear'
			],
			metrics: { n: '?', V: '25.0 cm³', c: '0.100 mol/dm³' },
			interact: {
				kind: 'input',
				prompt: 'Moles of HCl: … mol',
				answer: 0.0025,
				tolerance: 0.00003,
				hints: [
					{
						values: [2.5],
						text: 'You used 25.0 as dm³. Divide by 1000 first: 25.0 cm³ = 0.0250 dm³.'
					},
					{ values: [4], text: 'That is $c \\div V$. Moles are concentration times volume.' },
					{ values: [250], text: 'That is $V \\div c$. Multiply concentration by volume instead.' }
				],
				otherHint: 'Turn 25.0 cm³ into dm³, then multiply by 0.100 mol/dm³.'
			},
			scene: { entities: sampleScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sampleScene(true) },
							metrics: { n: '0.00250 mol', V: '25.0 cm³', c: '0.100 mol/dm³' }
						}
					: {}
		},
		{
			short: 'Adding water',
			chapter: 'insight',
			title: 'Dilution: same moles, more volume',
			body: [
				'Adding water to a solution is called <b>dilution</b>. The solute particles don’t change, they only spread out. 10 cm³ of 1.00 mol/dm³ acid holds $1.00 \\times 0.010 = 0.0100$ mol. Make it up to 100 cm³ and the same 0.0100 mol is in ten times the volume: <b>0.100 mol/dm³</b>.',
				'Because the moles stay the same, $c_1 V_1 = c_2 V_2$: $1.00 \\times 10 = 0.100 \\times 100$. Squash bottles that say “1 part to 9 parts water” ask you to dilute ten times in the same way.'
			],
			callout: {
				kind: 'tip',
				text: 'To dilute an acid safely, always add the acid slowly to the water, never water to concentrated acid, which can spit hot acid.'
			},
			changes: ['− bottle and cylinder', '+ small and large beakers', '+ the dilution rule'],
			metrics: { n: '0.0100 mol', V: '10 → 100 cm³', c: '1.00 → 0.100 mol/dm³' },
			scene: { entities: dilutionScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Concentration</b> is the amount of solute in each dm³ of solution: it depends on the solute and the volume.</li><li>In moles: <b>$c = n \\div V$</b>, in mol/dm³ (mol/L, M), with $V$ in dm³.</li><li><b>$n = c \\times V$</b> gives the moles in any volume: 25.0 cm³ of 0.100 mol/dm³ holds 0.00250 mol.</li><li>Pouring out part of a solution leaves its concentration the same.</li><li>Diluting keeps the moles and adds volume: $c_1 V_1 = c_2 V_2$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a titration uses $n = c \\times V$ twice to find an unknown concentration, like how strong a bottle of vinegar really is.'
			},
			changes: ['− dilution beakers', '+ the ORS beaker', '+ recap card'],
			metrics: { n: '0.075 mol', V: '1.00 dm³', c: '0.075 mol/dm³' },
			scene: {
				entities: (() => {
					const out: Entities = {};
					orsJug(out, 0.9, 12);
					out.jugL = text(230, 410, '0.075 mol/dm³ glucose', { size: 17, tone: 'result' });
					out.rules = panel(420, 60, 355, RULES, { title: 'Rules', size: 16 });
					return out;
				})()
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'0.50 mol of sodium chloride is dissolved to make 250 cm³ of solution. What is its concentration in mol/dm³?',
			answer: 2,
			tolerance: 0.01,
			unit: 'mol/dm³',
			explain: '250 cm³ = 0.250 dm³, so $c = n \\div V = 0.50 \\div 0.250 = 2.0$ mol/dm³.'
		},
		{
			kind: 'choice',
			question:
				'You add water to 50 cm³ of 2.0 mol/dm³ acid until the volume is 200 cm³. The new concentration is…',
			choices: [
				{ text: '8.0 mol/dm³' },
				{ text: '1.0 mol/dm³' },
				{ text: '0.50 mol/dm³', correct: true }
			],
			explain:
				'$c_1 V_1 = c_2 V_2$: $2.0 \\times 50 = c_2 \\times 200$, so $c_2 = 0.50$ mol/dm³. The volume grew 4 times, so the concentration fell 4 times.'
		}
	]
};

export default lesson;
