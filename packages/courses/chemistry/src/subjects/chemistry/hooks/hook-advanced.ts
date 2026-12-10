import type { Entity, Tone } from '@dfs/engine';
import { glass, orbitalBoxes, spectrum } from '@dfs/kit-chem-2d';
import { card, group, polygon, rect, text, vector } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/hooks/hook-advanced.md
 * The kit's spectrum draws thin absorption lines, not bands, so the absorbed
 * band is two semi-transparent ink rects over a continuous strip (a weaker
 * wide band and a stronger core). The strip runs to 850 nm so copper's
 * absorption peak near 800 nm (just past the red end) is on the strip.
 */

type Entities = Record<string, Entity>;

/** Identity frame: vectors in scene units. */
const F = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

// ---- Ions ------------------------------------------------------------------

interface Ion {
	key: string;
	label: string;
	ce: string;
	complex: string;
	d: number;
	/** Absorbed band [from, to] and its strongest part [from, to], nm. */
	band?: [number, number, number, number];
	absorbs: string;
	colour: string;
	liquid: string;
	alpha: number;
}

const IONS: Ion[] = [
	{
		key: 'sc',
		label: 'Sc³⁺',
		ce: '$\\ce{Sc^3+}$',
		complex: '$\\ce{[Sc(H2O)6]^3+}$',
		d: 0,
		absorbs: 'none',
		colour: 'colourless',
		liquid: '#dfe8f0',
		alpha: 0.25
	},
	{
		key: 'ti',
		label: 'Ti³⁺',
		ce: '$\\ce{Ti^3+}$',
		complex: '$\\ce{[Ti(H2O)6]^3+}$',
		d: 1,
		band: [450, 600, 470, 550],
		absorbs: 'green–yellow',
		colour: 'violet',
		liquid: '#8a4fc9',
		alpha: 0.55
	},
	{
		key: 'cu',
		label: 'Cu²⁺',
		ce: '$\\ce{Cu^2+}$',
		complex: '$\\ce{[Cu(H2O)6]^2+}$',
		d: 9,
		band: [600, 850, 700, 850],
		absorbs: 'red–orange',
		colour: 'blue',
		liquid: '#2b7bd8',
		alpha: 0.6
	},
	{
		key: 'zn',
		label: 'Zn²⁺',
		ce: '$\\ce{Zn^2+}$',
		complex: '$\\ce{[Zn(H2O)6]^2+}$',
		d: 10,
		absorbs: 'none',
		colour: 'colourless',
		liquid: '#dfe8f0',
		alpha: 0.25
	}
];

const ionOf = (k: string) => IONS.find((i) => i.key === k) ?? IONS[2]!;
const CU = ionOf('cu');
const ZN = ionOf('zn');

const SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const dConfig = (d: number) => `3d${[...String(d)].map((c) => SUP[Number(c)]).join('')}`;

const metricsOf = (ion: Ion) => ({
	ion: ion.ce,
	d: ion.d,
	absorbs: ion.absorbs,
	colour: ion.colour
});

const PAIR = {
	ion: `${CU.ce} / ${ZN.ce}`,
	d: '9 / 10',
	absorbs: 'red–orange / none',
	colour: 'blue / colourless'
};
const PUZZLE = { ion: PAIR.ion, d: '?', absorbs: '?', colour: PAIR.colour };

// ---- Step 1–2: two beakers -------------------------------------------------

const twoBeakers = (): Entities => ({
	bCu: glass('beaker', 150, 380, {
		fill: 0.6,
		liquid: CU.liquid,
		liquidAlpha: CU.alpha,
		label: '$\\ce{CuSO4(aq)}$'
	}),
	bZn: glass('beaker', 330, 380, {
		fill: 0.6,
		liquid: ZN.liquid,
		liquidAlpha: ZN.alpha,
		label: '$\\ce{ZnSO4(aq)}$'
	}),
	cCu: card(150, 100, '29 Cu', { w: 100, h: 56, size: 20, tone: 'blue' }),
	cZn: card(330, 100, '30 Zn', { w: 100, h: 56, size: 20, tone: 'muted' }),
	nbr: text(240, 160, 'next-door neighbours', { size: 15, tone: 'muted', bold: false })
});

const question = (): Entities => ({
	q: text(610, 190, 'Why is one blue?', { size: 26, tone: 'unknown' }),
	qMark: text(610, 260, '?', { size: 56, tone: 'unknown' })
});

const CHOICES = [
	'Copper metal is coloured',
	'The sulfate ion is blue',
	'Impurities removed from Zn',
	'A gap in the d electrons'
];

function answerCards(revealed: boolean): Entities {
	const out: Entities = {};
	CHOICES.forEach((c, i) => {
		out[`ans${i}`] = card(605, 135 + i * 66, c, {
			w: 300,
			h: 50,
			size: 17,
			tone: revealed ? (i === 3 ? 'result' : 'muted') : 'unknown'
		});
	});
	return out;
}

// ---- Step 3: one ion at a time ---------------------------------------------

const SX = 300;
const SY = 230;
const SW = 460;
const SH = 50;
const NM_MIN = 400;
const NM_MAX = 850;
const xOf = (nm: number) => SX + ((nm - NM_MIN) / (NM_MAX - NM_MIN)) * SW;

function ionScene(ion: Ion): Entities {
	const [a, b, c, d] = ion.band ?? [600, 650, 610, 640];
	const on = ion.band ? 1 : 0;
	return {
		bCu: glass('beaker', 140, 380, {
			w: 120,
			fill: 0.6,
			liquid: ion.liquid,
			liquidAlpha: ion.alpha,
			label: ion.complex
		}),
		ionBig: text(140, 200, ion.ce, { size: 30 }),
		boxes: orbitalBoxes(380, 110, ['3d'], [5], [ion.d], { highlight: [0] }),
		config: text(670, 110, dConfig(ion.d), { size: 28, tone: 'accent' }),
		strip: spectrum(SX, SY, SW, SH, { min: NM_MIN, max: NM_MAX, mode: 'continuous', tick: 100 }),
		bandW: rect(xOf(a), SY, xOf(b) - xOf(a), SH, {
			tone: 'ink',
			fill: 0.45,
			width: 0,
			alpha: on
		}),
		bandS: rect(xOf(c), SY, xOf(d) - xOf(c), SH, {
			tone: 'ink',
			fill: 0.4,
			width: 0,
			alpha: on
		}),
		bandL: text((xOf(a) + xOf(b)) / 2, SY - 16, 'absorbed', { size: 15, alpha: on }),
		ir: text(xOf(815), SY + SH + 44, 'infrared', { size: 14, tone: 'muted', bold: false }),
		nmL: text(SX + 120, SY + SH + 44, 'wavelength (nm)', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		see: text(530, 380, `we see: ${ion.colour}`, { size: 24, tone: 'result' })
	};
}

// ---- Step 4: split d orbitals ----------------------------------------------

function split(id: string, cx: number, ion: Ion, d: number): Entities {
	const lower = Math.min(6, d);
	const upper = d - lower;
	return {
		[`${id}T`]: text(cx, 60, `${ion.ce}: ${dConfig(d)}`, { size: 22 }),
		[`${id}Up`]: orbitalBoxes(cx - 40, 140, ['higher'], [2], [upper]),
		[`${id}Lo`]: orbitalBoxes(cx - 60, 260, ['lower'], [3], [lower])
	};
}

const splitScene = (): Entities => ({
	...split('cu', 190, CU, 9),
	...split('zn', 590, ZN, 10),
	jump: vector(F, [280, 262], [280, 142], { tone: 'error', width: 3 }),
	jumpL: text(295, 195, 'light lifts', { size: 15, anchor: 'start', tone: 'error' }),
	jumpL2: text(295, 217, 'an electron', { size: 15, anchor: 'start', tone: 'error' }),
	cuN: text(190, 330, 'one space: red–orange absorbed', { size: 16 }),
	cuC: text(190, 362, 'we see blue', { size: 20, tone: 'result' }),
	znN: text(590, 330, 'no space: nothing absorbed', { size: 16, tone: 'muted' }),
	znC: text(590, 362, 'colourless', { size: 20, tone: 'muted' }),
	why: text(400, 412, 'six water molecules split the five 3d orbitals', {
		size: 15,
		tone: 'muted',
		bold: false
	})
});

// ---- Step 5: module cards --------------------------------------------------

function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[],
	hook: string[]
): Entities {
	const w = 176;
	const h = 170;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 40, cx - w / 2, top + 40],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 20, num, { size: 22 })
	};
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, top + 64 + i * 22, t, { size: 16 });
	});
	const hy = top + 64 + title.length * 22 + 14;
	hook.forEach((t, i) => {
		out[`${id}h${i}`] = text(cx, hy + i * 22, t, { size: 15, bold: false });
	});
	return out;
}

const recapScene = (): Entities => ({
	...moduleCard('m15', 110, 110, 'blue', '15', ['Inorganic'], ['blocks and', 'complexes']),
	...moduleCard('m16', 300, 110, 'teal', '16', ['Organic reactions', 'and synthesis'], []),
	...moduleCard('m17', 490, 110, 'given', '17', ['Biomolecules', 'and analysis'], []),
	...moduleCard('m18', 680, 110, 'unknown', '18', ['Quantum, nuclear', 'and modern'], []),
	oneLine: text(400, 340, 'partly filled d subshell → colour', { size: 22, tone: 'result' })
});

// ---- Lesson ----------------------------------------------------------------

const lesson: LessonInput = {
	id: 'hook-advanced',
	title: 'Blue copper, colourless zinc',
	summary:
		'Copper sulfate solution is bright blue; zinc sulfate, from the very next element, is colourless. Why?',
	level: 'advanced',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'ion', label: 'Ion' },
		{ key: 'd', label: 'd electrons' },
		{ key: 'absorbs', label: 'Absorbs' },
		{ key: 'colour', label: 'Colour' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'Two sulfates, two colours',
			body: [
				'Dissolve <b>copper(II) sulfate</b> in water and you get a bright blue solution. Dissolve <b>zinc sulfate</b> and the water stays colourless.',
				'Copper (atomic number 29) and zinc (30) sit side by side in the periodic table. Both solutions contain the same sulfate ions and a 2+ metal ion. So why is only one of them blue?'
			],
			changes: ['+ two beakers', '+ element cards', '+ question'],
			metrics: PUZZLE,
			scene: { entities: { ...twoBeakers(), ...question() } }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Where does the blue come from?',
			body: [
				'Think about what is different between the two solutions, and what is the same. Make a guess.'
			],
			revealBody: [
				'The colour comes from the <b>d electrons</b> of the copper ion. Tap through four ions and watch what happens to the light.'
			],
			changes: ['+ answer cards'],
			metrics: PUZZLE,
			predict: {
				question: 'Why is copper sulfate solution blue?',
				choices: [
					{
						text: 'Copper is a coloured metal, so its solution is too',
						hint: 'Copper metal is reddish-brown, not blue. And there is no copper metal in the solution, only $\\ce{Cu^2+}$ ions.'
					},
					{
						text: 'The sulfate ion is blue',
						hint: 'Zinc sulfate has exactly the same sulfate ions, $\\ce{SO4^2-}$, and it is colourless.'
					},
					{
						text: 'The zinc solution has had its impurities removed',
						hint: 'Both can be made very pure. Pure copper sulfate solution is still blue.'
					},
					{
						text: 'Copper ions have a gap in their d electrons that absorbs red–orange light',
						correct: true
					}
				]
			},
			scene: {
				entities: {
					...twoBeakers(),
					q: text(605, 62, 'Why is one blue?', { size: 22, tone: 'unknown' }),
					...answerCards(false)
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...twoBeakers(),
									q: text(605, 62, 'The d electrons!', { size: 22, tone: 'result' }),
									...answerCards(true)
								}
							}
						}
					: {}
		},
		{
			short: 'Four ions',
			chapter: 'explore',
			title: 'Count the d electrons',
			body: [
				'Tap through the four ions. Each is a metal ion from row 4 of the periodic table, surrounded by six water molecules in solution.',
				'$\\ce{Sc^3+}$ has <b>no</b> 3d electrons and $\\ce{Zn^2+}$ has a <b>full</b> 3d subshell (10): both absorb no visible light, so both are colourless. $\\ce{Ti^3+}$ (one d electron) and $\\ce{Cu^2+}$ (nine) have a <b>partly filled</b> 3d subshell, and both are coloured.'
			],
			changes: [
				'+ toggle',
				'+ 3d boxes',
				'+ spectrum with absorbed band',
				'− answer cards',
				'− element cards'
			],
			metrics: metricsOf(CU),
			interact: {
				kind: 'toggle',
				key: 'ion',
				label: 'Ion',
				value: 'cu',
				options: IONS.map((i) => ({ value: i.key, label: i.label }))
			},
			scene: { entities: ionScene(CU) },
			live: (v) => {
				const ion = ionOf(String(v.ion));
				return { scene: { entities: ionScene(ion) }, metrics: metricsOf(ion) };
			}
		},
		{
			short: 'Why the gap matters',
			chapter: 'derive',
			title: 'Light lifts a d electron',
			body: [
				'In solution, the six water molecules around the ion split its five 3d orbitals: <b>three lower, two higher</b>. Light whose energy matches the gap can lift an electron from a lower orbital to a higher one, and that light is absorbed.',
				"That needs an electron to lift <b>and</b> a space to lift it into. With 0 d electrons there is nothing to lift; with 10 there is nowhere to go. Copper's 9 leave one space, so it absorbs red–orange light."
			],
			callout: {
				kind: 'warn',
				text: '"The colour is the light absorbed" is the trap. We see the colours that are <b>left over</b>. Copper ions take out red and orange, so the light reaching your eye looks blue.'
			},
			changes: ['− beaker and spectrum', '+ split d orbitals for Cu²⁺ and Zn²⁺', '+ jump arrow'],
			metrics: PAIR,
			scene: { entities: splitScene() }
		},
		{
			short: 'Your Advanced path',
			chapter: 'recap',
			title: "What you'll learn next",
			body: [
				'You just explained a colour from the electrons inside an ion. The Advanced layer goes deeper: the s-, p-, d- and f-blocks, complexes and crystal field theory, how organic molecules react and are built, the molecules of life, spectroscopy, and the quantum ideas underneath it all.',
				'<b>Every colour, smell and reaction has a reason inside the atom.</b>'
			],
			callout: { kind: 'next', text: 'Start with the s-block: groups 1 and 2.' },
			changes: ['− orbital diagrams', '+ module cards'],
			metrics: PAIR,
			scene: { entities: recapScene() }
		}
	]
};

export default lesson;
