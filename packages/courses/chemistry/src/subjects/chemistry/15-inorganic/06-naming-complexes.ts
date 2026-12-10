import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/15-inorganic/06-naming-complexes.md
 * Complex ions are drawn from math-2d pieces as in 05-coordination-compounds (metal circle,
 * ligand labels, dative arrows; wedge = filled triangle, hash = dashed; open-polygon brackets).
 * Charges: [Co(NH3)5Cl]2+ +3 − 1; [Fe(CN)6]3− x − 6 = −3 → +3; [Fe(CN)6]4− → +2;
 * [Co(NH3)5Br]2+ / [Co(NH3)5(SO4)]+; [Co(NH3)4Cl2]+ +3 − 2 = 1+.
 * Octahedral MA4B2: second B on 4 adjacent corners (cis) or 1 opposite (trans) → 2 isomers.
 */

type Entities = Record<string, Entity>;

interface Lig {
	dx: number;
	dy: number;
	label: string;
	tone?: Tone;
	style?: '' | 'wedge' | 'hash';
}

/** A complex ion centred on (cx, cy): metal circle, ligands, dative arrows, brackets + charge. */
function complex(
	p: string,
	cx: number,
	cy: number,
	metal: string,
	ligs: Lig[],
	charge = '',
	half = 165
): Entities {
	const out: Entities = {
		[`${p}M`]: circle(cx, cy, 30, { tone: 'blue', filled: true }),
		[`${p}MT`]: text(cx, cy, metal, { size: 18 })
	};
	ligs.forEach((l, i) => {
		const d = Math.hypot(l.dx, l.dy);
		const ux = l.dx / d;
		const uy = l.dy / d;
		const x1 = cx + l.dx - ux * 24;
		const y1 = cy + l.dy - uy * 24;
		const x2 = cx + ux * 36;
		const y2 = cy + uy * 36;
		out[`${p}L${i}`] = text(cx + l.dx, cy + l.dy, l.label, { size: 18, tone: l.tone ?? 'ink' });
		if (l.style === 'wedge')
			out[`${p}B${i}`] = polygon([x2, y2, x1 - uy * 7, y1 + ux * 7, x1 + uy * 7, y1 - ux * 7], {
				tone: 'ink',
				fill: 0.8
			});
		else
			out[`${p}B${i}`] = segment(x1, y1, x2, y2, {
				width: 2.2,
				arrow: 'end',
				dashed: l.style === 'hash'
			});
	});
	if (charge) {
		const t = cy - half + 10;
		const b = cy + half - 10;
		out[`${p}BL`] = polygon([cx - half + 15, t, cx - half, t, cx - half, b, cx - half + 15, b], {
			open: true,
			fill: 0,
			tone: 'ink',
			width: 2.5
		});
		out[`${p}BR`] = polygon([cx + half - 15, t, cx + half, t, cx + half, b, cx + half - 15, b], {
			open: true,
			fill: 0,
			tone: 'ink',
			width: 2.5
		});
		out[`${p}C`] = text(cx + half + 22, t + 4, charge, { size: 20 });
	}
	return out;
}

const A = '$\\ce{NH3}$';
const CL = '$\\ce{Cl-}$';

/** Octahedral offsets: top, bottom, left, right, front-left, back-right. */
function octaPos(R: number): [number, number][] {
	return [
		[0, -R],
		[0, R],
		[-R * 1.04, 0],
		[R * 1.04, 0],
		[-R * 0.58, R * 0.58],
		[R * 0.58, -R * 0.58]
	];
}
const STYLE: ('' | 'wedge' | 'hash')[] = ['', '', '', '', 'wedge', 'hash'];

// ── Step 1 ─────────────────────────────────────────────────────────────────
const GREEN = '#3f9a4a';
const VIOLET = '#7b4bb5';

function tubes(): Entities {
	return {
		g1: glass('tube', 200, 340, { w: 50, h: 200, fill: 0.6, liquid: GREEN, liquidAlpha: 0.7 }),
		g1F: text(200, 368, '$\\ce{CoCl3.4NH3}$', { size: 17 }),
		g1C: text(200, 398, 'green', { size: 16, tone: 'muted' }),
		g2: glass('tube', 440, 340, { w: 50, h: 200, fill: 0.6, liquid: VIOLET, liquidAlpha: 0.7 }),
		g2F: text(440, 368, '$\\ce{CoCl3.4NH3}$', { size: 17 }),
		g2C: text(440, 398, 'violet', { size: 16, tone: 'muted' }),
		both: text(320, 100, 'both give 1 mol AgCl', { size: 17, tone: 'muted' }),
		q: text(650, 240, '?', { size: 56, tone: 'unknown' })
	};
}

// ── Step 2 ─────────────────────────────────────────────────────────────────
function ligandNames(): Entities {
	return {
		lt: table(
			40,
			60,
			[
				['ligand', 'formula', 'in a complex'],
				['water', '$\\ce{H2O}$', 'aqua'],
				['ammonia', '$\\ce{NH3}$', 'ammine'],
				['carbon monoxide', '$\\ce{CO}$', 'carbonyl'],
				['chloride', '$\\ce{Cl-}$', 'chlorido'],
				['cyanide', '$\\ce{CN-}$', 'cyanido'],
				['hydroxide', '$\\ce{OH-}$', 'hydroxido'],
				['oxalate', '$\\ce{C2O4^2-}$', 'oxalato']
			],
			{ colW: [200, 120, 170], rowH: 40, size: 17 }
		),
		pre: panel(560, 60, 215, ['di = 2', 'tri = 3', 'tetra = 4', 'penta = 5', 'hexa = 6'], {
			title: 'How many?',
			size: 17
		}),
		neg1: text(668, 320, 'negative ligands', { size: 17, tone: 'accent' }),
		neg2: text(668, 350, 'end in -o', { size: 17, tone: 'accent' })
	};
}

// ── Steps 3–4: name slots ──────────────────────────────────────────────────
interface Named {
	f: string;
	slots: [string, string, string, string, string];
	name: string;
	cn: number;
	ox: string;
	ch: string;
}
const NEUTRAL = 'none: it is neutral';
const NAMED: Record<string, Named> = {
	hex: {
		f: '$\\ce{[Co(NH3)6]Cl3}$',
		slots: ['the complex', 'hexaammine', 'cobalt', '(III)', 'chloride'],
		name: 'hexaamminecobalt(III) chloride',
		cn: 6,
		ox: '+3',
		ch: '3+'
	},
	penta: {
		f: '$\\ce{[Co(NH3)5Cl]Cl2}$',
		slots: ['the complex', 'pentaammine, chlorido', 'cobalt', '(III)', 'chloride'],
		name: 'pentaamminechloridocobalt(III) chloride',
		cn: 6,
		ox: '+3',
		ch: '2+'
	},
	cu: {
		f: '$\\ce{[Cu(NH3)4(H2O)2]SO4}$',
		slots: ['the complex', 'tetraammine, diaqua', 'copper', '(II)', 'sulfate'],
		name: 'tetraamminediaquacopper(II) sulfate',
		cn: 6,
		ox: '+2',
		ch: '2+'
	},
	pt: {
		f: '$\\ce{[Pt(NH3)2Cl2]}$',
		slots: [NEUTRAL, 'diammine, dichlorido', 'platinum', '(II)', NEUTRAL],
		name: 'diamminedichloridoplatinum(II)',
		cn: 4,
		ox: '+2',
		ch: '0'
	}
};

function slotScene(f: string, slots: string[], name: string, nameTone: Tone = 'accent'): Entities {
	return {
		nf: text(400, 70, f, { size: 30 }),
		slots: table(
			110,
			110,
			[
				['slot', 'here'],
				['positive ion', slots[0]!],
				['ligands, A to Z', slots[1]!],
				['metal', slots[2]!],
				['oxidation state', slots[3]!],
				['negative ion', slots[4]!]
			],
			{ colW: [260, 320], rowH: 42, size: 18 }
		),
		name: text(400, 395, name, { size: 24, tone: nameTone })
	};
}

function nameScene(key: string) {
	const n = NAMED[key] ?? NAMED.penta!;
	return {
		scene: { entities: slotScene(n.f, n.slots, n.name) },
		metrics: { cn: n.cn, ox: n.ox, ch: n.ch, iso: '?' }
	};
}

function ferrate(revealed: boolean): Entities {
	return slotScene(
		'$\\ce{K3[Fe(CN)6]}$',
		[
			'potassium',
			'hexacyanido',
			revealed ? 'ferrate' : '?',
			revealed ? '(III)' : '?',
			'the complex'
		],
		revealed ? 'potassium hexacyanidoferrate(III)' : '?',
		revealed ? 'accent' : 'unknown'
	);
}

// ── Step 5 ─────────────────────────────────────────────────────────────────
function structural(): Entities {
	return {
		ion: panel(
			30,
			60,
			360,
			[
				'$\\ce{[Co(NH3)5Br]SO4}$: violet',
				'free $\\ce{SO4^2-}$: white $\\ce{BaSO4}$',
				'$\\ce{[Co(NH3)5(SO4)]Br}$: red',
				'free $\\ce{Br-}$: cream $\\ce{AgBr}$'
			],
			{ title: 'Ionisation isomers', size: 17 }
		),
		link: panel(
			410,
			60,
			365,
			[
				'$\\ce{[Co(NH3)5(NO2)]^2+}$',
				'bonded through N: yellow-brown',
				'$\\ce{[Co(NH3)5(ONO)]^2+}$',
				'bonded through O: red'
			],
			{ title: 'Linkage isomers', size: 17 }
		),
		ionN: text(210, 330, 'a different ion inside the brackets', { size: 16, tone: 'muted' }),
		linkN: text(592, 330, 'the same ligand, a different donor atom', { size: 16, tone: 'muted' })
	};
}

// ── Step 6 ─────────────────────────────────────────────────────────────────
function isoLigs(trans: boolean, R: number): Lig[] {
	const clAt = new Set([0, trans ? 1 : 3]);
	return octaPos(R).map(([dx, dy], i) => ({
		dx,
		dy,
		label: clAt.has(i) ? CL : A,
		tone: clAt.has(i) ? 'accent' : undefined,
		style: STYLE[i]
	}));
}

function cisTrans(kind: string) {
	const trans = kind === 'trans';
	return {
		scene: {
			entities: {
				...complex('ct', 220, 225, 'Co', isoLigs(trans, 115), '+'),
				count: panel(
					440,
					50,
					335,
					[
						'1st Cl: all 6 corners are alike',
						'2nd Cl next door: 4 corners → cis',
						'2nd Cl opposite: 1 corner → trans',
						'so exactly 2 isomers'
					],
					{ title: 'Counting places', size: 17, highlight: trans ? 2 : 1 }
				),
				tube: glass('tube', 500, 420, {
					w: 44,
					h: 130,
					fill: 0.7,
					liquid: trans ? GREEN : VIOLET,
					liquidAlpha: 0.7
				}),
				ang: text(640, 330, trans ? 'trans: 180° apart' : 'cis: 90° apart', { size: 18 }),
				col: text(640, 365, trans ? 'green' : 'violet', { size: 17, tone: 'muted' })
			}
		},
		metrics: { cn: 6, ox: '+3', ch: '1+', iso: 2 }
	};
}

// ── Step 7: [Co(en)3]3+ mirror pair ────────────────────────────────────────
const EN_PAIRS: [number, number][] = [
	[0, 5],
	[3, 1],
	[2, 4]
];

function chelate(p: string, cx: number, cy: number, mirror: boolean): Entities {
	const R = 90;
	const s = mirror ? -1 : 1;
	const pos = octaPos(R).map(([dx, dy]) => [dx * s, dy] as [number, number]);
	const out: Entities = complex(
		p,
		cx,
		cy,
		'Co',
		pos.map(([dx, dy], i) => ({ dx, dy, label: 'N', style: STYLE[i] }))
	);
	EN_PAIRS.forEach(([a, b], k) => {
		const [ax, ay] = pos[a]!;
		const [bx, by] = pos[b]!;
		const md = Math.hypot(ax + bx, ay + by);
		const qx = ((ax + bx) / md) * R * 1.5;
		const qy = ((ay + by) / md) * R * 1.5;
		const pts: number[] = [];
		for (let i = 0; i <= 12; i++) {
			const t = 0.14 + (0.72 * i) / 12;
			const u = 1 - t;
			pts.push(cx + u * u * ax + 2 * u * t * qx + t * t * bx);
			pts.push(cy + u * u * ay + 2 * u * t * qy + t * t * by);
		}
		out[`${p}E${k}`] = polygon(pts, { open: true, fill: 0, tone: 'accent', width: 3 });
		const mx = 0.25 * ax + 0.5 * qx + 0.25 * bx;
		const my = 0.25 * ay + 0.5 * qy + 0.25 * by;
		const d = Math.hypot(mx, my);
		out[`${p}EL${k}`] = text(cx + mx + (mx / d) * 18, cy + my + (my / d) * 18, 'en', {
			size: 16,
			tone: 'accent'
		});
	});
	return out;
}

function mirrorPair(): Entities {
	return {
		...chelate('mL', 160, 230, false),
		...chelate('mR', 430, 230, true),
		mir: segment(295, 95, 295, 365, { width: 2, dashed: true, tone: 'muted' }),
		mirL: text(295, 75, 'mirror', { size: 15, tone: 'muted' }),
		ns: text(665, 160, 'not superimposable', { size: 18 }),
		h1: text(665, 205, 'like your left', { size: 17, tone: 'muted' }),
		h2: text(665, 235, 'and right hands', { size: 17, tone: 'muted' }),
		opt: text(665, 295, 'optical isomers', { size: 20, tone: 'accent' })
	};
}

const RULES = [
	'positive ion first, then negative',
	'ligands A to Z, then metal (ox. state)',
	'negative complex: metal ends in -ate',
	'ionisation, linkage: what is bonded',
	'cis/trans, mirror: how it is arranged'
];

const lesson: LessonInput = {
	id: 'naming-complexes',
	title: 'Naming complexes and their isomers',
	summary:
		'Two cobalt compounds share one formula, yet one is green and the other violet. Learn to name complexes so nobody mixes them up, and find every way the same ligands can be arranged.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['coordination-compounds'],
	metrics: [
		{ key: 'cn', label: 'Coord. number' },
		{ key: 'ox', label: 'Metal ox. state' },
		{ key: 'ch', label: 'Charge' },
		{ key: 'iso', label: 'Isomers' }
	],
	goals: [
		{ text: 'Name common ligands: aqua, ammine, carbonyl, chlorido, cyanido', step: 2 },
		{
			text: 'Name a complex, listing ligands alphabetically and giving the metal’s oxidation state',
			step: 3
		},
		{ text: 'Use the -ate ending when the complex is a negative ion', step: 4 },
		{ text: 'Recognise ionisation and linkage isomers', step: 5 },
		{
			text: 'Show why an octahedral $\\ce{MA4B2}$ complex has exactly two geometric isomers',
			step: 6
		},
		{ text: 'Recognise optical isomers as mirror images that don’t stack', step: 7 }
	],
	steps: [
		{
			short: 'Two colours, one formula',
			chapter: 'problem',
			title: 'Same formula, two colours?',
			body: [
				'Werner made two cobalt compounds with exactly the same formula, $\\ce{CoCl3.4NH3}$. One is <b>green</b>; the other is <b>violet</b>.',
				'Both give 1 mol of silver chloride per mole, so both are $\\ce{[Co(NH3)4Cl2]Cl}$: the same ligands, the same bonds. <b>How can one complex come in two colours, and how would you name them so nobody mixes them up?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Compounds with the same formula but different arrangements of atoms are called <b>isomers</b>. Complexes have several kinds.'
			},
			changes: ['+ green and violet tubes', '+ one formula for both'],
			metrics: { cn: 6, ox: '+3', ch: '1+', iso: '?' },
			scene: { entities: tubes() }
		},
		{
			short: 'Names for ligands',
			chapter: 'technique',
			title: 'Every ligand has a name',
			body: [
				'Before naming a complex, you need a name for each ligand. <b>Neutral</b> ligands mostly keep their own names, with three special ones: water is <b>aqua</b>, ammonia is <b>ammine</b> (two m’s) and carbon monoxide is <b>carbonyl</b>.',
				'<b>Negative</b> ligands end in <b>-o</b>: chloride becomes chlorido, cyanide cyanido, oxalate oxalato. A Greek prefix counts each kind: di, tri, tetra, penta, hexa.'
			],
			callout: {
				kind: 'tip',
				text: 'Older books write chloro and cyano instead of chlorido and cyanido. Both are understood; this course uses the current IUPAC names.'
			},
			changes: ['− the tubes', '+ table of ligand names', '+ counting prefixes'],
			metrics: { cn: 6, ox: '+3', ch: '1+', iso: '?' },
			scene: { entities: ligandNames() }
		},
		{
			short: 'Build a name',
			chapter: 'explore',
			title: 'Five slots build any name',
			body: [
				'Name the <b>positive ion first</b>, then the negative one, as in sodium chloride. Inside the complex, list the ligands in <b>alphabetical order</b>, ignoring the prefixes: ammine comes before chlorido, because a comes before c.',
				'Then name the metal, with its <b>oxidation state</b> in Roman numerals in brackets. Choose a complex to see the rules at work.'
			],
			callout: {
				kind: 'insight',
				text: 'Alphabetical order ignores the counting prefix: tetraammine is filed under a, and so is diaqua, with ammine before aqua because m comes before q.'
			},
			changes: [
				'− the ligand table',
				'+ formula and name slots',
				'+ the full name',
				'+ complex toggle'
			],
			metrics: nameScene('penta').metrics,
			interact: {
				kind: 'toggle',
				key: 'c',
				label: 'Complex',
				value: 'penta',
				options: [
					{ value: 'hex', label: '[Co(NH₃)₆]Cl₃' },
					{ value: 'penta', label: '[Co(NH₃)₅Cl]Cl₂' },
					{ value: 'cu', label: '[Cu(NH₃)₄(H₂O)₂]SO₄' },
					{ value: 'pt', label: '[Pt(NH₃)₂Cl₂]' }
				]
			},
			scene: nameScene('penta').scene,
			live: (v) => nameScene(String(v.c))
		},
		{
			short: 'Negative complexes',
			chapter: 'predict',
			title: 'When the complex is the negative ion',
			body: [
				'In $\\ce{K3[Fe(CN)6]}$ the potassium ions are positive, so potassium is named first. The complex is the <b>negative</b> ion. Its six cyanide ligands give hexacyanido, and the charge sum $x + 6(-1) = -3$ gives iron +3.',
				'Which is the correct name?'
			],
			revealBody: [
				'<b>Potassium hexacyanidoferrate(III).</b> When the complex is a negative ion, the metal’s name ends in <b>-ate</b>, like sulfate and nitrate. Some metals use their Latin names: iron becomes ferrate (ferrum), copper cuprate, silver argentate.'
			],
			callout: {
				kind: 'warn',
				text: 'The Roman numeral is the metal’s oxidation state, not the charge on the complex. $\\ce{K4[Fe(CN)6]}$ is potassium hexacyanidoferrate(II): the complex is 4−, but the iron is +2.'
			},
			changes: [
				'~ the formula becomes K₃[Fe(CN)₆]',
				'~ the slots fill in for a negative complex',
				'~ (after you answer) the metal and the name fill in'
			],
			metrics: { cn: 6, ox: '+3', ch: '3−', iso: '?' },
			predict: {
				question: '$\\ce{K3[Fe(CN)6]}$ is…',
				choices: [
					{
						text: 'potassium hexacyanidoiron(III)',
						hint: 'Close, but this complex is a negative ion, like sulfate. A negative complex changes the metal’s ending, the way sulfur becomes sulfate.'
					},
					{ text: 'potassium hexacyanidoferrate(III)', correct: true },
					{
						text: 'potassium hexacyanidoferrate(−3)',
						hint: 'The number in brackets is the iron’s oxidation state, in Roman numerals, not the charge on the whole complex.'
					},
					{
						text: 'hexacyanidoferrate(III) potassium',
						hint: 'Name the positive ion first, as in sodium chloride. Here the positive ions are potassium.'
					}
				]
			},
			scene: { entities: ferrate(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: ferrate(true) } } : {})
		},
		{
			short: 'Swapping places',
			chapter: 'insight',
			title: 'Isomers that swap what is bonded',
			body: [
				'Some isomers differ in <b>what is bonded</b> to the metal. $\\ce{[Co(NH3)5Br]SO4}$ and $\\ce{[Co(NH3)5(SO4)]Br}$ have the same atoms but swap which ion sits inside the brackets. A test for the free ion tells them apart: they are <b>ionisation isomers</b>.',
				'A nitrite ion, $\\ce{NO2-}$, can grip the metal by its nitrogen or by one of its oxygens. The two complexes are <b>linkage isomers</b>, and they have different colours.'
			],
			callout: {
				kind: 'tip',
				text: 'Barium ions precipitate only free sulfate: $\\ce{Ba^2+ + SO4^2- -> BaSO4(s)}$. Silver ions precipitate only free bromide: $\\ce{Ag+ + Br- -> AgBr(s)}$.'
			},
			changes: ['− formula, slots and name', '+ ionisation isomers', '+ linkage isomers'],
			metrics: { cn: 6, ox: '+3', ch: '2+ or 1+', iso: '2 + 2' },
			scene: { entities: structural() }
		},
		{
			short: 'Next door or opposite',
			chapter: 'prove',
			title: 'Why there are exactly two',
			body: [
				'Put the first chloride on any corner of the octahedron: all six corners are alike. The second chloride either sits <b>next door</b>, 90° away, on any of four equal corners, or <b>opposite</b>, 180° away, on the one corner left.',
				'So $\\ce{[Co(NH3)4Cl2]+}$ has exactly two forms: <b>cis</b> (Latin for “this side”), which is violet, and <b>trans</b> (“across”), which is green. They are <b>geometric isomers</b>. Switch between them.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every complex has geometric isomers. In a tetrahedron every corner is next to every other, so tetrahedral $\\ce{[Zn(NH3)2Cl2]}$ has only one form. Square planar cisplatin does have a trans twin, and only the cis form fights cancer.'
			},
			changes: [
				'− the two panels',
				'+ octahedral [Co(NH₃)₄Cl₂]⁺',
				'+ counting card and colour',
				'+ cis/trans toggle'
			],
			metrics: cisTrans('cis').metrics,
			interact: {
				kind: 'toggle',
				key: 'k',
				label: 'Isomer',
				value: 'cis',
				options: [
					{ value: 'cis', label: 'cis' },
					{ value: 'trans', label: 'trans' }
				]
			},
			scene: cisTrans('cis').scene,
			live: (v) => cisTrans(String(v.k))
		},
		{
			short: 'Mirror-image twins',
			chapter: 'insight',
			title: 'Complexes that are mirror images',
			body: [
				'Three “en” ligands wrap round a cobalt ion like the blades of a propeller. The result, $\\ce{[Co(en)3]^3+}$, can twist one way or the other. The two forms are <b>mirror images</b>, and no turning makes one fit exactly on top of the other.',
				'Your hands are the same: mirror images that don’t stack. Such pairs are <b>optical isomers</b>. They turn polarised light in opposite directions, which is how chemists tell them apart.'
			],
			callout: {
				kind: 'concept',
				text: 'With complicated ligand names, chemists count with bis (2) and tris (3) and use brackets: $\\ce{[Co(en)3]^3+}$ is tris(ethane-1,2-diamine)cobalt(III).'
			},
			changes: [
				'− the cis/trans complex and card',
				'+ two [Co(en)₃]³⁺ mirror images',
				'+ mirror line'
			],
			metrics: { cn: 6, ox: '+3', ch: '3+', iso: 2 },
			scene: { entities: mirrorPair() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Ligand names: <b>aqua</b>, <b>ammine</b>, <b>carbonyl</b>; negative ligands end in -o (chlorido, cyanido).</li><li>Name the positive ion first; inside a complex, ligands go in <b>alphabetical order</b>, then the metal and its <b>oxidation state</b> in Roman numerals.</li><li>A negative complex ends in <b>-ate</b>: potassium hexacyanidoferrate(III).</li><li><b>Ionisation</b> and <b>linkage</b> isomers differ in what is bonded to the metal.</li><li><b>Geometric</b> (cis/trans) and <b>optical</b> (mirror-image) isomers differ only in arrangement.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why complexes are coloured at all. The ligands split the metal’s five d orbitals into two energy levels.'
			},
			changes: ['− the mirror pair', '+ the cis complex', '+ rules card'],
			metrics: { cn: 6, ox: '+3', ch: '1+', iso: 2 },
			scene: {
				entities: {
					...complex('ct', 200, 225, 'Co', isoLigs(false, 100), '+', 145),
					rules: panel(400, 70, 375, RULES, { title: 'Rules', size: 17 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is the name of $\\ce{[Cu(H2O)6]^2+}$?',
			choices: [
				{ text: 'hexawatercopper(II)' },
				{ text: 'hexaaquacuprate(II)' },
				{ text: 'hexaaquacopper(II)', correct: true },
				{ text: 'hexaaquacopper(VI)' }
			],
			explain:
				'Water as a ligand is aqua. The complex is positive, so the metal keeps its own name, followed by its oxidation state, +2.'
		},
		{
			kind: 'choice',
			question: 'Which is the correct name of $\\ce{[Co(NH3)4Cl2]Cl}$?',
			choices: [
				{ text: 'tetraamminedichloridocobalt(III) chloride', correct: true },
				{ text: 'dichloridotetraamminecobalt(III) chloride' },
				{ text: 'tetraamminedichloridocobalt(II) chloride' },
				{ text: 'tetraamminedichloridocobaltate(III) chloride' }
			],
			explain:
				'Ammine comes before chlorido alphabetically; cobalt is $x - 2 = +1$, so +3; and the complex is positive, so no -ate.'
		},
		{
			kind: 'number',
			question:
				'What is the oxidation state of iron in potassium hexacyanidoferrate, $\\ce{K4[Fe(CN)6]}$?',
			answer: 2,
			explain: 'Four $\\ce{K+}$ make the complex 4−: $x + 6(-1) = -4$, so iron is +2.'
		}
	]
};

export default lesson;
