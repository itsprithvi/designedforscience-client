import type { Entity } from '@dfs/engine';
import { glass, orbitalBoxes, phColor, phScale } from '@dfs/kit-chem-2d';
import { axes, circle, plot, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-atomic-structure/10-period-3-trends.md
 * Radius (pm), 1st IE (kJ/mol), electronegativity as in the earlier lessons of this module.
 * Melting points (°C): Na 98, Mg 650, Al 660, Si 1414, P 44, S 115, Cl −101, Ar −189.
 * Oxides: Na₂O pH 14, MgO 9, Al₂O₃ 7 (insoluble), SiO₂ 7 (insoluble), P₄O₁₀ 2, SO₃ 1.
 * P₄O₁₀ + 6H₂O → 4H₃PO₄ (P 4/4, O 16/16, H 12/12).
 */

type Entities = Record<string, Entity>;

interface El {
	sym: string;
	name: string;
	r?: number;
	ie: number;
	en?: number;
	mp: number;
	struct: string;
	note: [string, string];
}

const P3: El[] = [
	{
		sym: 'Na',
		name: 'sodium',
		r: 186,
		ie: 496,
		en: 0.9,
		mp: 98,
		struct: 'metallic',
		note: ['soft', 'metal']
	},
	{
		sym: 'Mg',
		name: 'magnesium',
		r: 160,
		ie: 738,
		en: 1.2,
		mp: 650,
		struct: 'metallic',
		note: ['shiny', 'metal']
	},
	{
		sym: 'Al',
		name: 'aluminium',
		r: 143,
		ie: 578,
		en: 1.5,
		mp: 660,
		struct: 'metallic',
		note: ['light', 'metal']
	},
	{
		sym: 'Si',
		name: 'silicon',
		r: 117,
		ie: 787,
		en: 1.8,
		mp: 1414,
		struct: 'giant covalent',
		note: ['hard,', 'shiny']
	},
	{
		sym: 'P',
		name: 'phosphorus',
		r: 110,
		ie: 1012,
		en: 2.1,
		mp: 44,
		struct: 'P₄ molecules',
		note: ['waxy', 'solid']
	},
	{
		sym: 'S',
		name: 'sulfur',
		r: 104,
		ie: 1000,
		en: 2.5,
		mp: 115,
		struct: 'S₈ molecules',
		note: ['yellow', 'powder']
	},
	{
		sym: 'Cl',
		name: 'chlorine',
		r: 99,
		ie: 1251,
		en: 3.0,
		mp: -101,
		struct: 'Cl₂ molecules',
		note: ['green', 'gas']
	},
	{ sym: 'Ar', name: 'argon', ie: 1521, mp: -189, struct: 'single atoms', note: ['clear', 'gas'] }
];

const mpText = (v: number) => (v < 0 ? `−${-v}` : String(v));

/** Oxides of Na–S: formula, equation with water, pH. */
const OXIDES = [
	{
		tex: '$\\ce{Na2O}$',
		hud: 'Na₂O',
		eq: '$\\ce{Na2O + H2O -> 2NaOH}$',
		ph: 14,
		verdict: 'pH about 14: alkaline'
	},
	{
		tex: '$\\ce{MgO}$',
		hud: 'MgO',
		eq: '$\\ce{MgO + H2O -> Mg(OH)2}$',
		ph: 9,
		verdict: 'pH about 9: alkaline'
	},
	{
		tex: '$\\ce{Al2O3}$',
		hud: 'Al₂O₃',
		eq: 'does not dissolve',
		ph: 7,
		verdict: 'pH 7: insoluble'
	},
	{ tex: '$\\ce{SiO2}$', hud: 'SiO₂', eq: 'does not dissolve', ph: 7, verdict: 'pH 7: insoluble' },
	{
		tex: '$\\ce{P4O10}$',
		hud: 'P₄O₁₀',
		eq: '$\\ce{P4O10 + 6H2O -> 4H3PO4}$',
		ph: 2,
		verdict: 'pH about 2: acidic'
	},
	{
		tex: '$\\ce{SO3}$',
		hud: 'SO₃',
		eq: '$\\ce{SO3 + H2O -> H2SO4}$',
		ph: 1,
		verdict: 'pH about 1: acidic'
	}
];

const oxHud = (i: number) => {
	const o = OXIDES[i]!;
	return o.ph === 7 ? `${o.hud}: insoluble, pH 7` : `${o.hud}: pH ${o.ph}`;
};

// ── step 1: eight cards ──────────────────────────────────────────────────────
function cards(): Entities {
	const e: Entities = {};
	P3.forEach((el, i) => {
		const x = 27 + i * 94;
		e[`card${i}`] = rect(x, 110, 88, 150, {
			tone: i < 3 ? 'blue' : i === 3 ? 'teal' : 'given',
			fill: 0.1
		});
		e[`sym${i}`] = text(x + 44, 150, el.sym, { size: 28 });
		e[`na${i}`] = text(x + 44, 200, el.note[0], { size: 14, bold: false, w: 86 });
		e[`nb${i}`] = text(x + 44, 222, el.note[1], { size: 14, bold: false, w: 86 });
	});
	e.q1 = text(400, 320, 'metal → … → gas: what changes?', { size: 19 });
	e.q2 = text(400, 370, 'melting point: ? · oxides in water: ?', { size: 18, tone: 'unknown' });
	return e;
}

// ── step 2: atom by atom ─────────────────────────────────────────────────────
function atomByAtom(zRaw: number) {
	const z = Math.min(18, Math.max(11, Math.round(zRaw) || 11));
	const el = P3[z - 11]!;
	const outer = z - 10;
	const s = Math.min(2, outer);
	const p = outer - s;
	const conf = `[\\text{Ne}]\\,3s^{${s}}${p ? `\\,3p^{${p}}` : ''}`;
	const e: Entities = {
		head: text(400, 55, `${el.name}: $${conf}$`, { size: 21, w: 420 }),
		boxes: orbitalBoxes(290, 210, ['3s', '3p'], [1, 3], [s, p], { size: 40 }),
		vals: table(
			500,
			140,
			[
				['radius', el.r ? `${el.r} pm` : '—'],
				['1st IE', `${el.ie} kJ/mol`],
				['electronegativity', el.en ? el.en.toFixed(1) : '—']
			],
			{ colW: [170, 110], rowH: 44, header: false }
		),
		trend: text(400, 390, 'across: radius ↓, ionisation energy ↑, electronegativity ↑', {
			size: 17,
			tone: 'result'
		})
	};
	if (el.r) {
		e.ball = circle(150, 210, el.r * 0.4, { tone: 'blue', filled: true });
		e.ballS = text(150, 210, el.sym, { size: 18 });
	} else {
		e.noR1 = text(150, 200, 'argon: no bonds,', { size: 15 });
		e.noR2 = text(150, 225, 'no radius to compare', { size: 15 });
	}
	return {
		scene: { entities: e },
		metrics: { el: el.name, struct: '?', mp: '?', ox: '?' }
	};
}

// ── steps 3–4: melting points ────────────────────────────────────────────────
const F = { x: 100, y: 70, w: 620, h: 280, xmin: 10.5, xmax: 18.5, ymin: -400, ymax: 1600 };
const sx = (v: number) => F.x + ((v - F.xmin) / (F.xmax - F.xmin)) * F.w;
const sy = (v: number) => F.y + ((F.ymax - v) / (F.ymax - F.ymin)) * F.h;

function mpGraph(shown: boolean, structures: boolean): Entities {
	const e: Entities = {
		ax: axes(F, { xstep: 100, ystep: 400, ylabel: 'melting point (°C)' })
	};
	P3.forEach((el, i) => {
		e[`x${i}`] = text(sx(11 + i), 372, el.sym, { size: 16 });
	});
	if (!shown) {
		e.q = text(410, 180, '?', { size: 40, tone: 'unknown' });
		return e;
	}
	const pts = P3.flatMap((el, i) => [11 + i, el.mp]);
	e.mpLine = plot(F, pts, { dots: pts, tone: 'result', width: 2.5 });
	e.siRing = circle(sx(14), sy(1414), 11, { tone: 'accent' });
	P3.forEach((el, i) => {
		const y = el.mp < 0 ? sy(el.mp) + 22 : sy(el.mp) - 20;
		e[`m${i}`] = text(sx(11 + i) + (i === 3 ? 30 : 0), y + (i === 3 ? 18 : 0), mpText(el.mp), {
			size: 14
		});
	});
	if (structures) {
		e.sMet = text(216, 410, 'metallic', { size: 16, tone: 'blue' });
		e.sGiant = text(371, 410, 'giant covalent', { size: 16, tone: 'result' });
		e.sMol = text(565, 410, 'small molecules', { size: 16, tone: 'given' });
	}
	return e;
}

function highest(revealed: boolean) {
	return {
		scene: { entities: mpGraph(revealed, false) },
		metrics: revealed
			? { el: 'silicon', struct: '?', mp: '1414 °C', ox: '?' }
			: { el: '?', struct: '?', mp: '?', ox: '?' }
	};
}

// ── step 5: oxides in water ──────────────────────────────────────────────────
function oxides(zRaw: number) {
	const z = Math.min(16, Math.max(11, Math.round(zRaw) || 11));
	const i = z - 11;
	const o = OXIDES[i]!;
	const el = P3[i]!;
	return {
		scene: {
			entities: {
				beaker: glass('beaker', 160, 260, { fill: 0.6, liquid: phColor(o.ph) }),
				ox: text(480, 110, o.tex, { size: 28 }),
				eq: text(480, 170, o.eq, { size: 19, w: 380 }),
				verdict: text(480, 225, o.verdict, {
					size: 18,
					tone: o.ph > 7 ? 'blue' : o.ph < 7 ? 'error' : 'result'
				}),
				ph: phScale(100, 320, 600, {
					value: o.ph,
					valueLabel: `pH ${o.ph}`,
					captions: ['acid', 'neutral', 'alkali']
				})
			}
		},
		metrics: { el: el.name, struct: el.struct, mp: `${mpText(el.mp)} °C`, ox: oxHud(i) }
	};
}

// ── step 6: why acid or alkali ───────────────────────────────────────────────
function whyScene(): Entities {
	return {
		oxT: table(
			85,
			40,
			[
				['element', 'EN', 'O − EN', 'oxide bonding', 'in water'],
				['Na', '0.9', '2.6', 'ionic', 'alkaline'],
				['Mg', '1.2', '2.3', 'ionic', 'alkaline'],
				['Al', '1.5', '2.0', 'in between', 'amphoteric'],
				['Si', '1.8', '1.7', 'giant covalent', 'insoluble (acidic)'],
				['P', '2.1', '1.4', 'covalent molecules', 'acidic'],
				['S', '2.5', '1.0', 'covalent molecules', 'acidic']
			],
			{ colW: [80, 60, 90, 200, 200], rowH: 40, highlightRow: 3 }
		),
		w1: text(400, 345, '$\\ce{O^2- + H2O -> 2OH-}$: ionic oxides make alkalis', {
			size: 17,
			w: 520
		}),
		w2: text(400, 390, 'covalent oxides react with water to give $\\ce{H+}$: acids', {
			size: 17,
			tone: 'result',
			w: 560
		})
	};
}

// ── step 7: balance P₄O₁₀ + H₂O ──────────────────────────────────────────────
function balance(revealed: boolean) {
	const e: Entities = {
		eq: text(
			400,
			80,
			revealed ? '$\\ce{P4O10 + 6H2O -> 4H3PO4}$' : '$\\ce{P4O10 + ?H2O -> 4H3PO4}$',
			{
				size: 26,
				w: 460
			}
		),
		count: table(
			200,
			140,
			[
				['atom', 'left', 'right'],
				['P', '4', '4'],
				['O', revealed ? '10 + 6 = 16' : '10 + ?', '16'],
				['H', revealed ? '2 × 6 = 12' : '2 × ?', '12']
			],
			{ colW: [120, 140, 140], rowH: 44, highlightRow: revealed ? 3 : undefined }
		)
	};
	if (revealed)
		e.done = text(400, 360, 'balanced: 6 water molecules', { size: 19, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: {
			el: 'phosphorus',
			struct: 'P₄ molecules',
			mp: '44 °C',
			ox: revealed ? 'P₄O₁₀ + 6H₂O → 4H₃PO₄' : '?'
		}
	};
}

// ── step 8: recap ────────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		sum: table(
			30,
			50,
			[
				['', ...P3.map((el) => el.sym)],
				['structure', 'metal', 'metal', 'metal', 'giant', 'P₄', 'S₈', 'Cl₂', 'Ar'],
				['mp (°C)', ...P3.map((el) => mpText(el.mp))],
				['oxide', 'alkali', 'alkali', 'both', 'acidic', 'acid', 'acid', 'acid', '—']
			],
			{ colW: [108, 80, 80, 80, 80, 80, 80, 80, 80], rowH: 44 }
		),
		t1: text(400, 280, 'radius ↓   ionisation energy ↑   electronegativity ↑', { size: 18 }),
		t2: text(400, 325, 'metals → giant covalent → small molecules', { size: 17 }),
		t3: text(400, 370, 'basic oxides → amphoteric → acidic oxides', { size: 17, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'period-3-trends',
	title: 'Period 3 from sodium to argon',
	summary:
		'Eight neighbours in one row of the table run from a soft metal to a green gas. Follow the electrons from sodium to argon and every change, from melting point to the pH of the oxides, makes sense.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['electronegativity'],
	metrics: [
		{ key: 'el', label: 'Element' },
		{ key: 'struct', label: 'Structure' },
		{ key: 'mp', label: 'Melting point' },
		{ key: 'ox', label: 'Oxide' }
	],
	goals: [
		{
			text: 'Describe how radius, ionisation energy and electronegativity change across period 3',
			step: 2
		},
		{ text: 'Explain the melting points of the elements with their structures', step: 4 },
		{ text: 'Describe what the oxides of period 3 do in water', step: 5 },
		{ text: 'Link the oxides’ bonding and acidity to electronegativity', step: 6 },
		{ text: 'Balance the equation for an oxide reacting with water', step: 7 }
	],
	steps: [
		{
			short: 'Eight neighbours',
			chapter: 'problem',
			title: 'How can neighbours be so different?',
			body: [
				'Walk along period 3. Sodium is a metal so soft you could cut it with a knife; it is stored under oil because it reacts with air and water. Silicon is the hard, shiny element in computer chips. Sulfur is a yellow powder, chlorine a poisonous green gas (a tiny amount keeps drinking water safe), and argon fills old-style light bulbs.',
				'Each element has just one more proton and one more electron than the one before it. <b>How can neighbours be so different?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A period is a row of the periodic table. In period 3 the outer electrons fill the 3s and 3p subshells, from $[\\text{Ne}]\\,3s^1$ to $[\\text{Ne}]\\,3s^2\\,3p^6$.'
			},
			changes: ['+ eight element cards', '+ the questions'],
			metrics: { el: 'Na → Ar', struct: '?', mp: '?', ox: '?' },
			scene: { entities: cards() }
		},
		{
			short: 'Atom by atom',
			chapter: 'explore',
			title: 'Across period 3, one electron at a time',
			body: [
				'Drag the slider from sodium to argon. Each step adds a proton to the nucleus and an electron to the 3s or 3p subshell. The outer electrons stay in shell 3 while the core charge rises from +1 to +8.',
				'So the atoms <b>shrink</b>, they hold their outer electrons <b>more tightly</b> (higher ionisation energy, apart from the dips at aluminium and sulfur), and they pull harder on shared electrons (higher <b>electronegativity</b>). Elements on the left give electrons away easily; those on the right grab them.'
			],
			callout: {
				kind: 'tip',
				text: 'That is the whole story of period 3: metals on the left lose electrons, non-metals on the right gain or share them, and argon, with a full shell, does neither.'
			},
			changes: [
				'− the cards',
				'+ one atom with its boxes and its three values',
				'+ slider: element'
			],
			metrics: atomByAtom(11).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Atomic number', min: 11, max: 18, step: 1, value: 11 }]
			},
			scene: atomByAtom(11).scene,
			live: (v) => atomByAtom(Number(v.z))
		},
		{
			short: 'Highest melting?',
			chapter: 'predict',
			title: 'Which element of period 3 melts at the highest temperature?',
			body: [
				'Melting point tells you how hard it is to pull the particles of a solid apart. Which of the eight elements of period 3 needs the highest temperature to melt?'
			],
			revealBody: [
				'<b>Silicon, at 1414 °C.</b> The metals melt lower (aluminium at 660 °C), and the elements to the right of silicon melt far lower still: phosphorus at 44 °C, and chlorine and argon are gases at room temperature.'
			],
			callout: {
				kind: 'warn',
				text: 'Metals do not always have the highest melting points. Silicon is not a metal, and it beats every metal in its period. What matters is how the particles are held together.'
			},
			changes: [
				'− atom, boxes and table',
				'+ empty melting-point graph',
				'~ (after you answer) the melting points'
			],
			metrics: highest(false).metrics,
			predict: {
				question: 'Which melts at the highest temperature?',
				choices: [
					{
						text: 'aluminium: a metal with the most free electrons',
						hint: 'Aluminium’s metallic bonding is strong, and it melts at 660 °C. But one element’s atoms are all joined by covalent bonds in one giant network.'
					},
					{ text: 'silicon', correct: true },
					{
						text: 'sulfur: it is a solid with big molecules',
						hint: 'Sulfur’s molecules are big, but the forces between molecules are weak. Which element has no separate molecules at all?'
					}
				]
			},
			scene: highest(false).scene,
			live: ({ revealed }) => highest(revealed === true)
		},
		{
			short: 'Three structures',
			chapter: 'derive',
			title: 'Metallic, giant covalent, small molecules',
			body: [
				'<b>Sodium, magnesium and aluminium</b> are metals: positive ions in a sea of shared (delocalised) electrons. Sodium gives 1 electron per atom to the sea, magnesium 2, aluminium 3, so the bonding gets stronger: 98, 650, 660 °C. <b>Silicon</b> is a giant covalent lattice: every atom is bonded to four others, so melting means breaking strong covalent bonds: 1414 °C.',
				'<b>Phosphorus, sulfur, chlorine and argon</b> are small molecules ($\\ce{P4}$, $\\ce{S8}$, $\\ce{Cl2}$) or single atoms (Ar). The bonds inside the molecules don’t break when they melt; only the weak forces between molecules do. Bigger molecules attract more: $\\ce{S8}$ (115 °C) melts above $\\ce{P4}$ (44 °C), and argon lowest of all (−189 °C).'
			],
			callout: {
				kind: 'insight',
				text: 'The structure follows the electrons: atoms that lose electrons easily form metals, atoms that share four form a giant network, and atoms that need only one to three more electrons fill their shells inside small molecules.'
			},
			changes: ['+ the three structures under the graph'],
			metrics: {
				el: 'Na → Ar',
				struct: 'metallic → giant covalent → molecules',
				mp: '98 → 1414 → −189 °C',
				ox: '?'
			},
			scene: { entities: mpGraph(true, true) }
		},
		{
			short: 'Oxides in water',
			chapter: 'explore',
			title: 'What the oxides do in water',
			body: [
				'Each element from sodium to sulfur forms an oxide (burning sulfur gives $\\ce{SO2}$, which a catalyst turns into $\\ce{SO3}$). Your teacher can add a little of each oxide to water with universal indicator, wearing goggles, using small amounts and doing the sulfur oxide in a fume cupboard, since some of them react strongly. Slide from sodium to sulfur.',
				'Sodium oxide and magnesium oxide make <b>alkaline</b> solutions. Aluminium oxide and silicon dioxide don’t dissolve, so the water stays at pH 7. The oxides of phosphorus and sulfur make <b>acids</b>; sulfur dioxide from burning fuels does the same in rain.'
			],
			callout: {
				kind: 'warn',
				text: 'pH 7 does not make aluminium oxide a neutral oxide: it only shows it doesn’t dissolve. Aluminium oxide reacts with acids <b>and</b> with alkalis, so it is called <b>amphoteric</b>.'
			},
			changes: [
				'− the graph',
				'+ a beaker of indicator',
				'+ the oxide, its equation and the pH scale',
				'+ slider: element'
			],
			metrics: oxides(11).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Atomic number', min: 11, max: 16, step: 1, value: 11 }]
			},
			scene: oxides(11).scene,
			live: (v) => oxides(Number(v.z))
		},
		{
			short: 'Why acid or alkali?',
			chapter: 'derive',
			title: 'Electronegativity decides the oxide',
			body: [
				'Oxygen’s electronegativity is 3.5. Sodium’s is only 0.9, a difference of 2.6, so oxygen takes sodium’s electrons completely: sodium oxide is <b>ionic</b>, made of $\\ce{Na+}$ and $\\ce{O^2-}$ ions. In water each oxide ion takes a hydrogen ion from a water molecule, $\\ce{O^2- + H2O -> 2OH-}$, and the hydroxide ions make the solution alkaline.',
				'Across the period the difference shrinks. Phosphorus and sulfur share electrons with oxygen in <b>covalent</b> molecules, and these react with water to release $\\ce{H+}$ ions: acids. Aluminium, with a difference of 2.0, sits on the border, which is why its oxide behaves both ways.'
			],
			callout: {
				kind: 'insight',
				text: 'Metal oxides are basic, non-metal oxides are acidic, and the change across the period follows electronegativity.'
			},
			changes: [
				'− beaker and pH scale',
				'+ table of oxides and electronegativity differences',
				'+ why ionic oxides are alkaline'
			],
			metrics: {
				el: 'Na → S',
				struct: 'ionic → covalent oxides',
				mp: '—',
				ox: 'alkaline → amphoteric → acidic'
			},
			scene: { entities: whyScene() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Balance phosphorus oxide with water',
			body: [
				'Phosphorus burns to give a white oxide, $\\ce{P4O10}$ (a teacher does this in a fume cupboard). With water it makes phosphoric acid, $\\ce{H3PO4}$:',
				'$\\ce{P4O10 + ?H2O -> 4H3PO4}$. How many water molecules make the equation balance?'
			],
			revealBody: [
				'<b>6.</b> On the right, $4 \\times 3 = 12$ hydrogen atoms, and 6 water molecules bring $6 \\times 2 = 12$. Check oxygen: $10 + 6 = 16$ on the left and $4 \\times 4 = 16$ on the right. Phosphorus: 4 on each side.'
			],
			callout: {
				kind: 'tip',
				text: 'Balance the element that appears in only one compound on each side first (here hydrogen), then check the rest.'
			},
			changes: [
				'− the oxide table',
				'+ the equation and an atom count',
				'~ (after you answer) the balanced equation'
			],
			metrics: balance(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Water molecules needed: …',
				answer: 6,
				tolerance: 0,
				hints: [
					{
						values: [12],
						text: '12 is the number of hydrogen atoms. Each water molecule brings 2 of them.'
					},
					{
						values: [4],
						text: '4 waters bring only 8 hydrogen atoms; the right side has $4 \\times 3 = 12$.'
					},
					{ values: [3], text: '3 waters bring 6 hydrogen atoms, but the right side has 12.' }
				],
				otherHint: 'Count hydrogen: $4 \\times 3 = 12$ on the right. Each $\\ce{H2O}$ brings 2.'
			},
			scene: balance(false).scene,
			live: ({ revealed }) => balance(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Across period 3 the core charge rises with the same shell: <b>radius falls</b>, <b>ionisation energy and electronegativity rise</b>.</li><li>The elements go from <b>metals</b> (Na, Mg, Al) to a <b>giant covalent</b> lattice (Si) to <b>small molecules</b> (P₄, S₈, Cl₂) and single atoms (Ar).</li><li>Melting point rises to silicon (1414 °C), then falls to argon (−189 °C).</li><li>The oxides go from <b>basic</b> (ionic $\\ce{Na2O}$, $\\ce{MgO}$) through <b>amphoteric</b> $\\ce{Al2O3}$ to <b>acidic</b> (covalent $\\ce{P4O10}$, $\\ce{SO3}$), following the electronegativity difference with oxygen.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: drawing the shared and lone pairs in molecules like $\\ce{Cl2}$ and $\\ce{H2O}$ with Lewis structures, using the electron configurations from this module.'
			},
			changes: ['− the equation', '+ summary table of period 3', '+ the three trends'],
			metrics: {
				el: 'Na → Ar',
				struct: 'metal → giant → molecules',
				mp: 'up to Si, then down',
				ox: 'basic → acidic'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which period 3 oxide is amphoteric (reacts with both acids and bases)?',
			choices: [
				{ text: '$\\ce{MgO}$' },
				{ text: '$\\ce{Al2O3}$', correct: true },
				{ text: '$\\ce{SO3}$' },
				{ text: '$\\ce{Na2O}$' }
			],
			explain:
				'The oxides go from basic (Na, Mg) through amphoteric $\\ce{Al2O3}$ to acidic (P, S).'
		},
		{
			kind: 'choice',
			question: 'Why does argon have the lowest melting point in period 3?',
			choices: [
				{ text: 'Its atoms are the largest in the period' },
				{ text: 'It forms a giant covalent lattice' },
				{ text: 'It exists as single atoms held by very weak forces', correct: true }
			],
			explain:
				'Melting argon only overcomes weak forces between separate atoms; silicon must break strong covalent bonds.'
		},
		{
			kind: 'choice',
			question: 'From sodium to chlorine, the atomic radius…',
			choices: [
				{ text: 'falls, because the core charge rises in the same shell', correct: true },
				{ text: 'rises, because there are more electrons' },
				{ text: 'stays the same, because the shell is the same' }
			],
			explain: 'Same outer shell, but a bigger core charge pulls it in more tightly.'
		}
	]
};

export default lesson;
