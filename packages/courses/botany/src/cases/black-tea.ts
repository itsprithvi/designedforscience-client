import type { Entity, Tone } from '@dfs/engine';
import { cell, leaf } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: how green tea leaves become black tea (curriculum/botany/cases/README.md, row 2).
 * Uses enzymes (enzyme and substrate kept apart in the cell, cutting mixes
 * them, PPO and browning) and what-affects-enzymes (heat denatures).
 *
 * Facts checked: green, oolong and black tea all come from the leaves of
 * Camellia sinensis. In the leaf, polyphenol oxidase (PPO) is in the
 * plastids (chloroplasts) and the catechins (flavan-3-ols, colourless) are
 * in the vacuole. Rolling, or CTC (crush, tear, curl) machines, break the
 * cells; PPO with oxygen oxidises catechins to quinones, which join into
 * orange-red theaflavins and brown thearubigins. The tea trade calls this
 * step "fermentation", but it is enzymic oxidation, not microbial
 * fermentation. Firing (hot-air drying) denatures the enzyme and dries the
 * leaf. Green tea is steamed (Japan) or pan-fired (China) early, which
 * denatures PPO before the leaf is rolled, so the catechins stay largely
 * unoxidised. Oolong is partly oxidised. Most Assam tea is CTC; Darjeeling
 * is mostly orthodox (rolled). Sources: Harbowy & Balentine 1997, Crit. Rev.
 * Plant Sci. 16: 415; Tea Board of India; Raven.
 *
 * Built from generic shapes: cups, tea leaves at each stage, process row,
 * oxidation meter, reaction chain, enzyme-rate sketch, CTC granules. The tea
 * shoot uses bio-kit leaves and the leaf cell is the bio-kit plant cell.
 */

type Entities = Record<string, Entity>;

/** A tea cup: a trapezoid of liquid in an outline, with a handle. */
function cup(
	id: string,
	cx: number,
	cy: number,
	tone: Tone,
	fill: number,
	label: string
): Entities {
	return {
		[`${id}`]: polygon([cx - 60, cy - 45, cx + 60, cy - 45, cx + 45, cy + 45, cx - 45, cy + 45], {
			tone: 'ink',
			fill: 0,
			width: 3
		}),
		[`${id}Tea`]: polygon(
			[cx - 56, cy - 35, cx + 56, cy - 35, cx + 44, cy + 41, cx - 44, cy + 41],
			{
				tone,
				fill,
				width: 0
			}
		),
		[`${id}H`]: circle(cx + 66, cy - 5, 16, { tone: 'ink' }),
		[`${id}L`]: text(cx, cy + 75, label, { size: 16 })
	};
}

/** A tea shoot: two leaves and a bud on a stalk. */
function shoot(cx: number, cy: number, tone: 'result' | 'given' | 'accent' = 'result'): Entities {
	return {
		stalk: segment(cx, cy + 150, cx, cy - 70, { tone: 'result', width: 4 }),
		lf1: leaf(cx - 55, cy + 50, 'simple', { s: 0.55, turn: 35, origin: [cx - 55, cy + 50] }),
		lf2: leaf(cx + 50, cy - 10, 'simple', { s: 0.5, turn: -35, origin: [cx + 50, cy - 10] }),
		bud: polygon(
			[
				cx,
				cy - 68,
				cx - 9,
				cy - 85,
				cx - 7,
				cy - 105,
				cx,
				cy - 118,
				cx + 7,
				cy - 105,
				cx + 9,
				cy - 85
			],
			{ tone, fill: 0.5, width: 2 }
		)
	};
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...shoot(130, 210),
		shootL: text(130, 405, 'two leaves and a bud', { size: 16 }),
		...cup('c1', 330, 250, 'result', 0.35, 'green'),
		...cup('c2', 500, 250, 'given', 0.55, 'oolong'),
		...cup('c3', 670, 250, 'accent', 0.75, 'black'),
		same: text(500, 100, 'all from the same tea plant', { size: 18 }),
		q: text(500, 380, 'how does one leaf make three teas? ?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: where enzyme and substrate sit ──────────────────────────────────
function cellStep(): Entities {
	return {
		c: cell(225, 225, 'plant', {
			s: 0.8,
			detail: 'simple',
			labels: ['vacuole', 'chloroplasts'],
			names: { vacuole: 'vacuole: catechins', chloroplasts: 'plastid: PPO' }
		}),
		info: panel(
			545,
			110,
			230,
			[
				'PPO: an enzyme',
				'catechins: its substrate',
				'membranes keep them apart',
				'whole leaf: no browning'
			],
			{
				title: 'One tea leaf cell',
				size: 16,
				lineH: 34,
				highlight: 2
			}
		),
		note: text(400, 415, 'a diagram, not to scale', { size: 14, tone: 'muted', bold: false })
	};
}

// ── Step 3: the reaction chain ───────────────────────────────────────────────
function chainBox(
	id: string,
	x: number,
	y: number,
	w: number,
	tone: Tone,
	fill: number,
	l1: string,
	l2: string
): Entities {
	return {
		[id]: rect(x, y, w, 80, { tone, fill, width: 2 }),
		[`${id}1`]: text(x + w / 2, y + 28, l1, { size: 16 }),
		[`${id}2`]: text(x + w / 2, y + 56, l2, { size: 14, bold: false })
	};
}
function chain(): Entities {
	return {
		roll: text(400, 60, 'rolling breaks the cells: PPO meets catechins and air', { size: 17 }),
		...chainBox('b1', 30, 170, 170, 'muted', 0.08, 'catechins', 'colourless'),
		plus: text(115, 290, '+ oxygen from the air', { size: 15, tone: 'error' }),
		a1: segment(205, 210, 290, 210, { tone: 'ink', width: 3, arrow: 'end' }),
		a1L: text(247, 185, 'PPO', { size: 16, tone: 'accent' }),
		...chainBox('b2', 295, 170, 200, 'given', 0.5, 'theaflavins', 'orange-red, bright'),
		a2: segment(500, 210, 570, 210, { tone: 'ink', width: 3, arrow: 'end' }),
		...chainBox('b3', 575, 170, 195, 'accent', 0.7, 'thearubigins', 'brown, give body'),
		time: segment(80, 330, 720, 330, { tone: 'muted', width: 2, arrow: 'end' }),
		timeL: text(400, 360, 'the longer it runs, the darker the leaf', { size: 15, tone: 'muted' }),
		note: text(400, 410, 'simplified: many molecules of each kind', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 4: three ways to process the leaf ───────────────────────────────────
type Tea = 'green' | 'oolong' | 'black';
const STEPS = ['pluck', 'wither', 'heat first', 'roll', 'oxidise', 'dry / fire'];
const TEAS: Record<
	Tea,
	{ on: number[]; ox: number; oxL: string; tone: Tone; fill: number; note: string }
> = {
	green: {
		on: [0, 2, 3, 5],
		ox: 0,
		oxL: 'almost none',
		tone: 'result',
		fill: 0.35,
		note: 'enzyme killed before rolling'
	},
	oolong: {
		on: [0, 1, 3, 4, 5],
		ox: 0.45,
		oxL: 'partly',
		tone: 'given',
		fill: 0.55,
		note: 'bruised, oxidised part-way, then heated'
	},
	black: {
		on: [0, 1, 3, 4, 5],
		ox: 1,
		oxL: 'fully',
		tone: 'accent',
		fill: 0.75,
		note: 'rolled hard, oxidised fully, then fired'
	}
};
function process(kind: Tea) {
	const t = TEAS[kind];
	const e: Entities = {};
	STEPS.forEach((s, i) => {
		const on = t.on.includes(i);
		const x = 30 + i * 125;
		e[`p${i}`] = rect(x, 70, 115, 54, {
			tone: on ? 'result' : 'muted',
			fill: on ? 0.25 : 0.04,
			width: on ? 2.5 : 1,
			dashed: !on
		});
		e[`p${i}L`] = text(x + 57, 97, s, { size: 15, tone: on ? 'ink' : 'muted', bold: on });
		if (i > 0) e[`pa${i}`] = segment(x - 9, 97, x - 1, 97, { tone: 'muted', width: 2 });
	});
	e.meter = rect(60, 200, 300, 30, { tone: 'muted', fill: 0.05, width: 2 });
	e.meterFill = rect(60, 200, Math.max(4, 300 * t.ox), 30, { tone: 'accent', fill: 0.6, width: 0 });
	e.meterL = text(210, 175, `oxidised: ${t.oxL}`, { size: 17 });
	e.leafNow = polygon([130, 330, 190, 280, 260, 300, 300, 330, 260, 360, 190, 375], {
		tone: t.tone,
		fill: t.fill,
		width: 2
	});
	e.leafL = text(215, 405, 'the made leaf', { size: 15 });
	Object.assign(e, cup('cup', 580, 300, t.tone, t.fill, `${kind} tea`));
	e.note = text(580, 190, t.note, { size: 15, tone: 'muted' });
	return {
		scene: { entities: e },
		metrics: {
			enzyme: kind === 'green' ? 'stopped early' : 'works, then stopped',
			colour: t.oxL === 'almost none' ? 'green' : kind === 'oolong' ? 'amber' : 'dark'
		}
	};
}

// ── Step 5: heat and the enzyme ──────────────────────────────────────────────
function heatStep(): Entities {
	const X0 = 90;
	const Y0 = 360;
	const W = 420;
	const curve: number[] = [];
	for (let i = 0; i <= 30; i++) {
		const t = i / 30; // 0 °C … 100 °C
		const rise = Math.pow(2, (t * 100) / 10) / Math.pow(2, 4);
		const fall = t < 0.4 ? 1 : Math.max(0, 1 - (t - 0.4) / 0.2);
		const y = Math.min(1, rise / 1) * fall;
		curve.push(Math.round(X0 + t * W), Math.round(Y0 - 230 * Math.min(1, y)));
	}
	return {
		ax: polygon([X0, 100, X0, Y0, X0 + W + 20, Y0], { tone: 'ink', width: 2, open: true }),
		rate: polygon(curve, { tone: 'accent', width: 3, open: true }),
		yL: text(X0 + 30, 80, 'enzyme rate', { size: 15 }),
		xL: text(X0 + W / 2, Y0 + 28, 'temperature →', { size: 15 }),
		denat: text(X0 + W * 0.72, 150, 'denatured', { size: 16, tone: 'error' }),
		hot: segment(X0 + W * 0.95, Y0 - 40, X0 + W * 0.95, Y0 - 5, {
			tone: 'error',
			width: 3,
			arrow: 'end'
		}),
		hotL: text(X0 + W * 0.95, Y0 - 55, 'steam or firing', { size: 15, tone: 'error' }),
		note: text(X0 + W / 2, Y0 + 58, 'shape of a typical enzyme curve, not tea data', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		info: panel(
			560,
			110,
			215,
			['heat bends PPO', 'out of shape', 'its active site', 'no longer fits'],
			{
				title: 'Denatured',
				size: 16,
				lineH: 32,
				highlight: 3
			}
		)
	};
}

// ── Step 6: orthodox and CTC ─────────────────────────────────────────────────
function ctcStep(): Entities {
	const e: Entities = {
		oL: text(200, 70, 'orthodox rolling (Darjeeling)', { size: 16 }),
		cL: text(600, 70, 'CTC: crush, tear, curl (Assam)', { size: 16 })
	};
	[0, 1, 2].forEach((i) => {
		const y = 140 + i * 55;
		e[`tw${i}`] = polygon(
			[90 + i * 10, y, 140, y - 14, 220, y - 6, 300 - i * 12, y + 6, 220, y + 16, 140, y + 12],
			{
				tone: 'accent',
				fill: 0.6,
				width: 2
			}
		);
	});
	for (let i = 0; i < 24; i++) {
		const x = 500 + (i % 6) * 40 + (Math.floor(i / 6) % 2 ? 0 : 18);
		const y = 125 + Math.floor(i / 6) * 38;
		e[`g${i}`] = circle(Math.round(x), y, 11, { tone: 'accent', filled: true });
	}
	e.oT = text(200, 320, 'fewer cells broken', { size: 16 });
	e.oT2 = text(200, 348, 'slower, lighter, more fragrant', {
		size: 15,
		tone: 'muted',
		bold: false
	});
	e.cT = text(600, 320, 'far more cells broken', { size: 16, tone: 'accent' });
	e.cT2 = text(600, 348, 'faster, stronger, darker cup', { size: 15, tone: 'muted', bold: false });
	e.note = text(400, 405, 'typical styles; each region makes some of both', {
		size: 14,
		tone: 'muted',
		bold: false
	});
	return e;
}

const RULES = [
	'Same leaf: green, oolong or black',
	'PPO and catechins kept apart in the cell',
	'Rolling breaks cells: they meet + oxygen',
	'Theaflavins (orange-red), thearubigins (brown)',
	'Heat denatures PPO: green early, black late'
];

const study: CaseStudyInput = {
	category: 'kitchen',
	uses: ['enzymes', 'what-affects-enzymes'],
	lesson: {
		id: 'black-tea',
		title: 'How green tea leaves become black tea',
		summary:
			'Green tea and black tea come from the same leaves. Follow one enzyme set loose by rolling and stopped by heat, and see what decides the colour in your cup.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'enzyme', label: 'Enzyme' },
			{ key: 'colour', label: 'Leaf colour' }
		],
		steps: [
			{
				short: 'One leaf, three teas',
				chapter: 'problem',
				title: 'How can one leaf make green, oolong and black tea?',
				body: [
					'In the tea gardens of Assam and Darjeeling, workers pluck the same thing for every tea: two leaves and a bud of the tea plant (<i>Camellia sinensis</i>).',
					'Yet some of it ends up as pale green tea, some as amber oolong, and most of India’s tea as dark black tea. <b>What turns a green leaf black?</b>'
				],
				changes: ['+ a tea shoot', '+ three cups of tea'],
				metrics: { enzyme: '?', colour: 'green' },
				scene: { entities: opening() }
			},
			{
				short: 'Kept apart',
				chapter: 'derive',
				title: 'An enzyme and its substrate, kept apart',
				body: [
					'Tea leaf cells hold the same kind of browning enzyme as an apple: <b>polyphenol oxidase</b> (PPO). It sits in the plastids. Its substrates, colourless phenols called <b>catechins</b>, are stored in the vacuole.',
					'Membranes keep the two apart, so a whole, living leaf stays green.'
				],
				changes: ['− the cups and shoot', '+ one leaf cell', '+ where PPO and catechins sit'],
				metrics: { enzyme: 'kept apart', colour: 'green' },
				scene: { entities: cellStep() }
			},
			{
				short: 'Rolling sets it loose',
				chapter: 'derive',
				title: 'Rolling breaks the cells, and the leaf darkens',
				body: [
					'For black tea, the leaf is first left to wilt (withering), then rolled or crushed. That breaks open the cells. PPO meets the catechins and oxygen from the air.',
					'PPO oxidises the catechins, and the products join into <b>theaflavins</b> (orange-red, they make the cup bright) and then <b>thearubigins</b> (brown, they give colour and body). The longer this runs, the darker the leaf.'
				],
				callout: {
					kind: 'warn',
					text: 'Tea makers call this step “fermentation”, but no yeast or bacteria are involved. It is the leaf’s own enzyme oxidising the catechins, the same reaction that browns a cut apple.'
				},
				changes: ['− the cell', '+ the reaction chain'],
				metrics: { enzyme: 'working', colour: 'darkening' },
				scene: { entities: chain() }
			},
			{
				short: 'Green, oolong, black',
				chapter: 'explore',
				title: 'When the heat comes decides the tea',
				body: [
					'Switch between the three teas. Each is the same leaf put through the steps in a different order.',
					'Green tea is steamed or pan-fired <b>before</b> rolling, so the enzyme is stopped before it meets the catechins. Oolong is bruised and oxidised part-way. Black tea is oxidised fully, then fired.'
				],
				changes: ['− the chain', '+ the steps for the tea you choose', '+ how far it oxidised'],
				metrics: process('green').metrics,
				interact: {
					kind: 'toggle',
					key: 'tea',
					label: 'Tea',
					value: 'green',
					options: [
						{ value: 'green', label: 'Green' },
						{ value: 'oolong', label: 'Oolong' },
						{ value: 'black', label: 'Black' }
					]
				},
				scene: process('green').scene,
				live: (v) => process((String(v.tea) as Tea) in TEAS ? (String(v.tea) as Tea) : 'green')
			},
			{
				short: 'Heat stops it',
				chapter: 'derive',
				title: 'Heat denatures the enzyme for good',
				body: [
					'PPO is a protein. Warmth speeds it up, but strong heat shakes its folded shape apart. The active site no longer fits the catechins and the enzyme is <b>denatured</b>.',
					'That is why the steaming of green tea keeps it green, and why the hot-air firing of black tea fixes its colour. The leaf is dried too, so it keeps.'
				],
				changes: [
					'− the steps',
					'+ how an enzyme’s rate depends on temperature',
					'+ where the steaming and firing sit'
				],
				metrics: { enzyme: 'denatured', colour: 'fixed' },
				scene: { entities: heatStep() }
			},
			{
				short: 'Assam and Darjeeling',
				chapter: 'insight',
				title: 'Break more cells, get a stronger cup',
				body: [
					'Most Assam tea goes through <b>CTC</b> machines that crush, tear and curl the leaf into small granules. So many cells break that oxidation runs fast, giving the strong, dark tea used for chai.',
					'Most Darjeeling tea is rolled the gentler <b>orthodox</b> way. Fewer cells break, and many Darjeeling teas are oxidised more lightly, for a paler, fragrant cup.'
				],
				callout: {
					kind: 'insight',
					text: 'So the answer to the opening question: the colour is set by how much PPO gets to work on the catechins before heat stops it.'
				},
				changes: ['− the curve', '+ orthodox leaf and CTC granules'],
				metrics: { enzyme: 'more cells, more mixing', colour: 'dark' },
				scene: { entities: ctcStep() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Green, oolong and black tea are the same leaf of <i>Camellia sinensis</i>.</li><li>In the living leaf the <b>enzyme</b> PPO and its <b>substrate</b>, catechins, are kept apart by membranes.</li><li>Rolling breaks the cells; PPO oxidises catechins into orange-red <b>theaflavins</b> and brown <b>thearubigins</b>. The trade’s “fermentation” is this oxidation.</li><li>Heat <b>denatures</b> PPO: early for green tea, after full oxidation for black.</li><li>Botany used: enzymes; heat, acid and enzyme blockers.</li></ul>'
				],
				changes: ['− the leaves', '+ the rules'],
				metrics: { enzyme: 'denatured', colour: 'dark' },
				scene: {
					entities: {
						...cup('c3', 180, 220, 'accent', 0.75, 'black tea'),
						rules: panel(345, 90, 430, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'Freshly plucked tea leaves are steamed straight away, then rolled and dried. What tea do you get?',
				choices: [
					{ text: 'Black tea, because rolling always darkens the leaf' },
					{ text: 'Green tea, because steaming denatured PPO before rolling', correct: true },
					{ text: 'Oolong, because it was heated twice' }
				],
				explain:
					'Once heat has denatured the enzyme, breaking the cells cannot set off the browning reaction.'
			},
			{
				kind: 'choice',
				question: 'The “fermentation” room in a tea factory is where…',
				choices: [
					{ text: 'yeast turns the leaf sugars into alcohol' },
					{ text: 'bacteria grow on the leaf and colour it' },
					{ text: 'the leaf’s own PPO oxidises catechins in the air', correct: true },
					{ text: 'the leaf is heated to stop all enzymes' }
				],
				explain:
					'No microbes are needed: the darkening is enzymic oxidation by the leaf’s own polyphenol oxidase.'
			},
			{
				kind: 'choice',
				question: 'Why does CTC leaf oxidise faster than leaf rolled the orthodox way?',
				choices: [
					{
						text: 'Crushing breaks far more cells, so more PPO meets catechins and oxygen',
						correct: true
					},
					{ text: 'The CTC machine heats the leaf to the enzyme’s optimum' },
					{ text: 'Assam leaves contain no catechins' }
				],
				explain:
					'Oxidation can only start where cells are broken, so breaking more of them speeds it up.'
			}
		]
	}
};

export default study;
