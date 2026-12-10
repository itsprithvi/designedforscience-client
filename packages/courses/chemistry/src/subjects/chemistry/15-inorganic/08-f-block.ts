import type { Entity } from '@dfs/engine';
import { element, orbitalBoxes, periodicTable } from '@dfs/kit-chem-2d';
import { axes, circle, panel, plot, polygon, table, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-inorganic/08-f-block.md
 * Configurations after [Xe] (f, d; always 6s²): La 0,1 · Ce 1,1 · Pr 3 · Nd 4 · Pm 5 · Sm 6 ·
 * Eu 7 · Gd 7,1 · Tb 9 · Dy 10 · Ho 11 · Er 12 · Tm 13 · Yb 14 · Lu 14,1 (f + d + 2 = Z − 54).
 * Ln³⁺ = 4f^(Z−57). Shannon radii (CN 6, pm): 103 101 99 98 97 96 95 94 92 91 90 89 88 87 86;
 * Ce⁴⁺ 87, Eu²⁺ 117, Yb²⁺ 102. Zr 160 pm, Hf 159 pm. UO2²⁺: x − 4 = +2 → +6.
 */

type Entities = Record<string, Entity>;

const F_E = [0, 1, 3, 4, 5, 6, 7, 7, 9, 10, 11, 12, 13, 14, 14];
const D_E = [1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1];
const RAD = [103, 101, 99, 98, 97, 96, 95, 94, 92, 91, 90, 89, 88, 87, 86];
const SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const sup = (n: number) =>
	String(n)
		.split('')
		.map((c) => SUP[Number(c)])
		.join('');

function cfgOf(i: number): string {
	const parts: string[] = [];
	if (F_E[i]! > 0) parts.push(`4f${sup(F_E[i]!)}`);
	if (D_E[i]! > 0) parts.push(`5d${sup(D_E[i]!)}`);
	parts.push('6s²');
	return parts.join(' ');
}

// ── Step 1 ─────────────────────────────────────────────────────────────────
function sand(): Entities {
	const e: Entities = {
		heap: polygon([60, 360, 120, 300, 180, 262, 240, 252, 300, 275, 360, 360], {
			tone: 'given',
			fill: 0.35
		}),
		heapL: text(210, 390, 'monazite sand', { size: 17 }),
		ore: panel(
			420,
			70,
			340,
			[
				'cerium, $\\ce{Ce^3+}$',
				'lanthanum, $\\ce{La^3+}$',
				'neodymium, $\\ce{Nd^3+}$',
				'praseodymium, $\\ce{Pr^3+}$',
				'a little thorium, $\\ce{Th^4+}$'
			],
			{ title: 'In one handful', size: 17 }
		),
		q: text(590, 350, '?', { size: 48, tone: 'unknown' })
	};
	const grains = [
		[110, 335],
		[150, 315],
		[175, 340],
		[200, 290],
		[215, 320],
		[240, 275],
		[250, 340],
		[270, 305],
		[300, 330],
		[320, 345],
		[230, 300],
		[140, 345]
	];
	grains.forEach(([x, y], k) => {
		e[`gr${k}`] = circle(x!, y!, 5, { tone: 'ink', filled: true });
	});
	return e;
}

// ── Step 3 ─────────────────────────────────────────────────────────────────
function fillScene(zIn: number) {
	const z = Math.max(57, Math.min(71, Math.round(zIn)));
	const i = z - 57;
	const el = element(z)!;
	return {
		scene: {
			entities: {
				fb: orbitalBoxes(80, 200, ['4f', '5d', '6s'], [7, 1, 1], [F_E[i]!, D_E[i]!, 2], {
					size: 40
				}),
				deep: text(300, 300, '4f lies deep inside, under 5s and 5p', { size: 16, tone: 'muted' }),
				sym: text(620, 110, el.symbol, { size: 40 }),
				nm: text(620, 160, el.name, { size: 18 }),
				zz: text(620, 190, `Z = ${z}`, { size: 16, tone: 'muted' }),
				cfg: text(620, 230, `[Xe] ${cfgOf(i)}`, { size: 18 }),
				ion: text(620, 270, `${el.symbol}³⁺: [Xe] 4f${sup(i)}`, { size: 18, tone: 'accent' })
			}
		},
		metrics: { el: el.name.toLowerCase(), cfg: cfgOf(i), ox: '+3', r: `${RAD[i]} pm` }
	};
}

// ── Step 4 ─────────────────────────────────────────────────────────────────
const RF: Frame = { x: 90, y: 70, w: 420, h: 290, xmin: 56, xmax: 72, ymin: 80, ymax: 110 };

function radiusScene(revealed: boolean): Entities {
	const e: Entities = {
		ax: axes(RF, { xstep: 2, ystep: 5, xlabel: 'atomic number', ylabel: 'radius (pm)' }),
		la: plot(RF, [57, 103], { dots: [57, 103], tone: 'blue' }),
		rp: panel(
			560,
			90,
			215,
			revealed
				? [
						'$\\ce{La^3+}$: 103 pm',
						'$\\ce{Gd^3+}$: 94 pm',
						'$\\ce{Lu^3+}$: 86 pm',
						'shrinks by 17 pm'
					]
				: ['$\\ce{La^3+}$: 103 pm', '$\\ce{Lu^3+}$: ? pm'],
			{ size: 17, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
	if (revealed) {
		const pts = RAD.flatMap((r, k) => [57 + k, r]);
		e.curve = plot(RF, pts, { dots: pts, tone: 'result' });
	}
	return e;
}

// ── Step 5 ─────────────────────────────────────────────────────────────────
function shrinkScene(): Entities {
	return {
		cLa: circle(160, 220, 93, { tone: 'blue' }),
		cLaT: text(160, 220, '$\\ce{La^3+}$', { size: 20 }),
		cLaR: text(160, 345, '103 pm', { size: 17 }),
		cLu: circle(390, 220, 77, { tone: 'accent' }),
		cLuT: text(390, 220, '$\\ce{Lu^3+}$', { size: 20 }),
		cLuR: text(390, 345, '86 pm', { size: 17 }),
		why: panel(
			520,
			70,
			255,
			[
				'$\\ce{La^3+}$: 57 p, 54 e⁻',
				'$\\ce{Lu^3+}$: 71 p, 68 e⁻',
				'+14 protons pull harder',
				'+14 4f e⁻ shield poorly',
				'outer 5s, 5p pulled in'
			],
			{ size: 16, highlight: 4 }
		)
	};
}

// ── Step 6 ─────────────────────────────────────────────────────────────────
interface Odd {
	ion: string;
	f: number;
	why: string;
	ox: string;
	r: number;
	el: string;
}
const ODD: Record<string, Odd> = {
	ce: { ion: '$\\ce{Ce^4+}$', f: 0, why: 'empty 4f, like xenon', ox: '+4', r: 87, el: 'Ce⁴⁺' },
	eu: { ion: '$\\ce{Eu^2+}$', f: 7, why: 'half-full 4f', ox: '+2', r: 117, el: 'Eu²⁺' },
	gd: { ion: '$\\ce{Gd^3+}$', f: 7, why: 'half-full 4f', ox: '+3', r: 94, el: 'Gd³⁺' },
	yb: { ion: '$\\ce{Yb^2+}$', f: 14, why: 'full 4f', ox: '+2', r: 102, el: 'Yb²⁺' }
};

function oddScene(key: string) {
	const o = ODD[key] ?? ODD.ce!;
	return {
		scene: {
			entities: {
				fb: orbitalBoxes(150, 200, ['4f'], [7], [o.f], { size: 50 }),
				why: text(325, 300, o.why, { size: 18, tone: 'accent' }),
				oi: text(650, 120, o.ion, { size: 34 }),
				oc: text(650, 175, `[Xe] 4f${sup(o.f)}`, { size: 20 })
			}
		},
		metrics: { el: o.el, cfg: `4f${sup(o.f)}`, ox: o.ox, r: `${o.r} pm` }
	};
}

// ── Steps 7–8 ──────────────────────────────────────────────────────────────
function actinides(): Entities {
	return {
		at: table(
			40,
			70,
			[
				['element', 'oxidation states', 'found or made'],
				['thorium', '+4', 'monazite sand'],
				['uranium', '+3, +4, +5, +6', 'uranium ores'],
				['neptunium', '+3 to +7', 'made in reactors'],
				['plutonium', '+3 to +7', 'made in reactors'],
				['lanthanides', 'almost all +3', '(for comparison)']
			],
			{ colW: [170, 200, 200], rowH: 44, size: 17, highlightRow: 2 }
		),
		rad: text(325, 370, 'every actinide is radioactive', { size: 18, tone: 'accent' }),
		ur: text(325, 405, '$\\ce{UO2^2+}$: $x - 4 = +2$, so U is +6', { size: 17 })
	};
}

function uses(): Entities {
	return {
		ut: table(
			40,
			60,
			[
				['element', 'in', 'why'],
				['neodymium', 'earphones, EV motors', '$\\ce{Nd2Fe14B}$: strongest magnets'],
				['europium', 'screens, lamps, euro notes', 'sharp red glow'],
				['cerium', 'lighter flints, glass polish', 'sparks, hard oxide'],
				['gadolinium', 'MRI scans', '7 unpaired electrons']
			],
			{ colW: [160, 260, 300], rowH: 50, size: 16 }
		),
		un: text(400, 385, '4f electrons, tucked inside, give sharp colours and strong magnets', {
			size: 16,
			tone: 'muted'
		})
	};
}

const RULES = [
	'f-block: 4f (La–Lu), 5f (Ac–Lr)',
	'lanthanides: almost all +3',
	'contraction: La³⁺ 103 → Lu³⁺ 86 pm',
	'empty, half, full 4f: Ce⁴⁺, Eu²⁺',
	'actinides: radioactive, +3 to +7'
];

const lesson: LessonInput = {
	id: 'f-block',
	title: 'Lanthanides and actinides',
	summary:
		'The black sand on some Kerala beaches holds a dozen metals so alike that chemists took a century to separate them. Meet the f-block, where electrons fill orbitals buried deep inside the atom.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['d-block'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'cfg', label: 'Configuration' },
		{ key: 'ox', label: 'Ox. state' },
		{ key: 'r', label: 'Ion radius' }
	],
	goals: [
		{ text: 'Place the lanthanides and actinides in the periodic table', step: 2 },
		{ text: 'Write lanthanide configurations as the 4f subshell fills', step: 3 },
		{ text: 'Describe the lanthanide contraction', step: 4 },
		{
			text: 'Explain the contraction by poor shielding of 4f electrons, and its effect on Zr and Hf',
			step: 5
		},
		{
			text: 'Explain $\\ce{Ce^4+}$ and $\\ce{Eu^2+}$ with empty, half-full and full 4f subshells',
			step: 6
		},
		{ text: 'Compare the actinides’ many oxidation states with the lanthanides’ +3', step: 7 }
	],
	steps: [
		{
			short: 'Kerala’s black sand',
			chapter: 'problem',
			title: 'Why are these metals so hard to separate?',
			body: [
				'The black sand on some Kerala beaches, near Chavara, is rich in a mineral called <b>monazite</b>. One handful holds cerium, lanthanum, neodymium, praseodymium and more, plus a little radioactive thorium.',
				'These metals are in your phone’s speaker and in wind-turbine magnets. Yet chemists took a century to separate them. <b>Why are they so alike?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Monazite is mildly radioactive because of its thorium, so it is mined and processed by a government company under strict safety rules.'
			},
			changes: ['+ monazite sand', '+ the metals inside'],
			metrics: { el: '?', cfg: '?', ox: '?', r: '?' },
			scene: { entities: sand() }
		},
		{
			short: 'Where they sit',
			chapter: 'insight',
			title: 'The two rows under the table',
			body: [
				'The <b>f-block</b> is the two long rows printed under the main table. They belong inside periods 6 and 7: after barium, and after radium. Printed in place, the table would be 32 columns wide.',
				'The first row, lanthanum (57) to lutetium (71), are the <b>lanthanides</b>. The second, actinium (89) to lawrencium (103), are the <b>actinides</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The lanthanides are often called “rare earths”, but they are not rare. Cerium is about as common in the Earth’s crust as copper. Rich, easy-to-mine deposits are what is rare.'
			},
			changes: ['− the sand and panel', '+ the periodic table, coloured by block'],
			metrics: { el: 'La–Lu, Ac–Lr', cfg: '?', ox: '?', r: '?' },
			scene: {
				entities: {
					pt: periodicTable(58, 20, {
						layout: 'full',
						fBlock: true,
						colorBy: 'block',
						cell: 38,
						cellH: 36
					}),
					lanL: text(230, 405, 'lanthanides: La to Lu (57–71)', { size: 16 }),
					actL: text(570, 405, 'actinides: Ac to Lr (89–103)', { size: 16 })
				}
			}
		},
		{
			short: 'Filling the 4f',
			chapter: 'explore',
			title: 'One more 4f electron each time',
			body: [
				'Across the lanthanides, each new electron goes into the <b>4f</b> subshell, which has seven orbitals and holds 14 electrons. Slide from lanthanum to lutetium to watch it fill.',
				'The 4f orbitals lie deep inside the atom, under the filled 5s and 5p. Chemistry happens at the outside, so the 4f electrons barely take part. Every lanthanide loses its two 6s electrons and one more to form a $\\ce{M^3+}$ ion.'
			],
			callout: {
				kind: 'tip',
				text: 'Gadolinium is $4f^7\\,5d^1\\,6s^2$, not $4f^8\\,6s^2$: a half-full 4f subshell is extra stable, just as chromium keeps a half-full 3d.'
			},
			changes: [
				'− the table',
				'+ 4f, 5d and 6s boxes',
				'+ element and configuration',
				'+ atomic number slider'
			],
			metrics: fillScene(60).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Atomic number', min: 57, max: 71, step: 1, value: 60 }]
			},
			scene: fillScene(60).scene,
			live: (v) => fillScene(Number(v.z))
		},
		{
			short: 'Bigger or smaller?',
			chapter: 'predict',
			title: 'What happens to the size of the ions?',
			body: [
				'From $\\ce{La^3+}$ to $\\ce{Lu^3+}$, each ion has one more proton and one more 4f electron: 14 more of each by the end. $\\ce{La^3+}$ has a radius of 103 pm (1 pm is $10^{-12}$ m).',
				'What happens to the size of the ions across the row?'
			],
			revealBody: [
				'<b>They shrink</b>, steadily, from 103 pm to 86 pm. This is the <b>lanthanide contraction</b>. The extra electrons don’t make the ions bigger, because they go into an inner subshell, not a new outer shell.'
			],
			callout: {
				kind: 'insight',
				text: 'Because neighbouring lanthanide ions differ by only about 1 pm, they behave almost identically. That is why separating them took so long.'
			},
			changes: ['− the boxes', '+ radius graph with La³⁺', '~ (after you answer) all fifteen ions'],
			metrics: { el: 'La³⁺ to Lu³⁺', cfg: '4f⁰ to 4f¹⁴', ox: '+3', r: '103 → ?' },
			predict: {
				question: 'Across the row, the ions…',
				choices: [
					{
						text: 'grow: more electrons take more room',
						hint: 'The new electrons go into 4f, deep inside, not into a new outer shell. What does the extra nuclear charge do?'
					},
					{ text: 'shrink', correct: true },
					{
						text: 'stay the same: the extra protons and electrons cancel',
						hint: 'The charges cancel in the count, but not in their pull. Think about how well 4f electrons shield the outer ones.'
					}
				]
			},
			scene: { entities: radiusScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: radiusScene(true) },
							metrics: { el: 'La³⁺ to Lu³⁺', cfg: '4f⁰ to 4f¹⁴', ox: '+3', r: '103 → 86 pm' }
						}
					: {}
		},
		{
			short: 'Why they shrink',
			chapter: 'derive',
			title: 'Poor shielding pulls the outside in',
			body: [
				'Each step adds a proton, which pulls every electron harder, and a 4f electron. A 4f electron is spread out in a lumpy, diffuse cloud, so it is poor at <b>shielding</b>: blocking the outer 5s and 5p electrons from the extra pull.',
				'So the pull on the outside grows a little at every step. Over 14 steps, the outer electrons are drawn in by 17 pm.'
			],
			callout: {
				kind: 'insight',
				text: 'The contraction makes hafnium (atomic radius 159 pm) almost exactly the size of zirconium above it (160 pm). The two are always found together and are one of the hardest pairs of elements to separate.'
			},
			changes: ['− the graph', '+ La³⁺ and Lu³⁺ to scale', '+ proton and electron count'],
			metrics: { el: 'La³⁺ and Lu³⁺', cfg: '4f⁰ and 4f¹⁴', ox: '+3', r: '103 and 86 pm' },
			scene: { entities: shrinkScene() }
		},
		{
			short: 'Odd oxidation states',
			chapter: 'explore',
			title: 'Empty, half-full and full 4f',
			body: [
				'Almost every lanthanide is +3, but a few also form other ions, and the 4f boxes show why. Cerium can lose a fourth electron: $\\ce{Ce^4+}$ has an <b>empty</b> 4f, like xenon. Europium can stop at +2: $\\ce{Eu^2+}$ keeps a <b>half-full</b> 4f.',
				'Empty, half-full and full subshells are extra stable, the same reason behind chromium’s and copper’s configurations. Choose an ion.'
			],
			callout: {
				kind: 'tip',
				text: '$\\ce{Ce^4+}$ readily takes an electron back to become $\\ce{Ce^3+}$, so cerium(IV) salts are strong oxidising agents, used in titrations to measure iron(II).'
			},
			changes: ['− the circles and panel', '+ 4f boxes of the chosen ion', '+ ion toggle'],
			metrics: oddScene('ce').metrics,
			interact: {
				kind: 'toggle',
				key: 'i',
				label: 'Ion',
				value: 'ce',
				options: [
					{ value: 'ce', label: 'Ce⁴⁺' },
					{ value: 'eu', label: 'Eu²⁺' },
					{ value: 'gd', label: 'Gd³⁺' },
					{ value: 'yb', label: 'Yb²⁺' }
				]
			},
			scene: oddScene('ce').scene,
			live: (v) => oddScene(String(v.i))
		},
		{
			short: 'The actinides',
			chapter: 'insight',
			title: 'Actinides: radioactive and many-charged',
			body: [
				'In the actinides the 5f, 6d and 7s orbitals are close in energy, so more electrons can be used in bonding. Uranium shows +3, +4, +5 and +6, and neptunium and plutonium reach +7. Lanthanides are almost all +3.',
				'Every actinide is radioactive. Only thorium and uranium occur in useful amounts in nature; the elements after uranium, the <b>transuranium</b> elements, are made in nuclear reactors.'
			],
			callout: {
				kind: 'concept',
				text: 'India’s nuclear plan aims to use thorium from monazite sand as fuel. Radioactive materials are handled only by trained workers behind shielding; the tiny sealed speck of americium in a smoke detector is safe while the detector stays closed.'
			},
			changes: ['− the 4f boxes', '+ actinide oxidation states', '+ uranyl oxidation state'],
			metrics: { el: 'Ac–Lr', cfg: '5f fills', ox: '+3 to +7', r: '—' },
			scene: { entities: actinides() }
		},
		{
			short: 'Where you meet them',
			chapter: 'insight',
			title: 'Lanthanides in your pocket',
			body: [
				'Buried 4f electrons give the lanthanides special magnetic and glowing properties. <b>Neodymium</b> magnets, $\\ce{Nd2Fe14B}$, are the strongest permanent magnets: they make earphones tiny and drive electric-car motors and wind turbines.',
				'<b>Europium</b> gives the red glow in many screens and lamps. Cerium polishes glass and sparks in lighter flints. Gadolinium, with seven unpaired electrons, helps MRI scans show soft tissue.'
			],
			callout: {
				kind: 'tip',
				text: 'The colours are sharp and pure because 4f electrons jump between levels deep inside the ion, where ligands barely disturb them, unlike d electrons.'
			},
			changes: ['− actinide table', '+ uses of the lanthanides'],
			metrics: { el: 'Nd, Eu, Ce, Gd', cfg: '4f inside', ox: '+3', r: '—' },
			scene: { entities: uses() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>f-block</b> rows sit inside periods 6 and 7: lanthanides (La–Lu) fill 4f, actinides (Ac–Lr) fill 5f.</li><li>The 4f electrons are buried, so the lanthanides are chemically alike and almost always +3.</li><li><b>Lanthanide contraction:</b> the ions shrink from 103 pm ($\\ce{La^3+}$) to 86 pm ($\\ce{Lu^3+}$), because 4f electrons shield poorly; so Hf is the size of Zr.</li><li>Empty, half-full and full 4f explain $\\ce{Ce^4+}$, $\\ce{Eu^2+}$ and $\\ce{Yb^2+}$.</li><li>Actinides are all radioactive and show many oxidation states, up to +7.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how metals are won from their ores, and how a graph of ΔG against temperature tells you which reducing agent will work.'
			},
			changes: ['− uses table', '+ Gd³⁺ boxes', '+ rules card'],
			metrics: { el: 'Gd³⁺', cfg: '4f⁷', ox: '+3', r: '94 pm' },
			scene: {
				entities: {
					fb: orbitalBoxes(40, 200, ['4f'], [7], [7], { size: 44 }),
					gd: text(194, 280, '$\\ce{Gd^3+}$: [Xe] 4f⁷', { size: 18 }),
					rules: panel(400, 70, 375, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which oxidation state do almost all lanthanides show?',
			choices: [
				{ text: '+2' },
				{ text: '+3', correct: true },
				{ text: '+4' },
				{ text: 'anything from +2 to +7' }
			],
			explain:
				'Each lanthanide loses its two 6s electrons and one more; the buried 4f electrons barely take part. A wide range is typical of actinides instead.'
		},
		{
			kind: 'number',
			question: 'Gadolinium has Z = 64. How many 4f electrons does the $\\ce{Gd^3+}$ ion have?',
			answer: 7,
			unit: 'electrons',
			explain:
				'$\\ce{Ln^3+}$ ions have $Z - 57$ electrons in 4f: $64 - 57 = 7$, a half-full 4f subshell.'
		},
		{
			kind: 'choice',
			question: 'Hafnium (period 6) is almost exactly the same size as zirconium (period 5). Why?',
			choices: [
				{ text: 'the lanthanide contraction: 4f electrons shield poorly', correct: true },
				{ text: 'hafnium has fewer electron shells than zirconium' },
				{ text: 'the inert pair effect' },
				{ text: 'hafnium is radioactive' }
			],
			explain:
				'The 14 lanthanides before hafnium each add a proton and a poorly shielding 4f electron, pulling the outer electrons in and cancelling the extra shell.'
		}
	]
};

export default lesson;
