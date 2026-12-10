import type { Entity } from '@dfs/engine';
import { glass, molecule, phScale } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-biomolecules-and-analysis/02-amino-acids-and-proteins.md
 * An amino acid is a letters `molecule` with 8 atoms per residue
 * (N, Cα, C, =O, O, R, Hα, H on N); two residues live in one molecule so the
 * peptide bond fades in while glycine's OH leaves. Protein shapes are open
 * `polygon`s; chains are `counter` beads with three-letter names.
 *
 * Numbers (C 12.0, H 1.0, N 14.0, O 16.0): glycine 75, alanine 89, serine 105,
 * Gly–Ala 146 (75 + 89 − 18); 20^n sequences (n = 10: 1.02 × 10^13).
 */

type Entities = Record<string, Entity>;

// ── Amino-acid atoms (relative to the central carbon) ──────────────────────
const AA_XY: [number, number][] = [
	[-70, 0], // N
	[0, 0], // Cα
	[70, 0], // C
	[70, -55], // =O
	[125, 25], // O(H)
	[0, -55], // R
	[0, 55], // Hα
	[-70, 50] // H on N (peptide)
];
const AA_ELS = ['N', 'C', 'C', 'O', 'O', 'C', 'H', 'H'];
type Ends = { n: 'H₂N' | 'H₃N' | 'N'; o: 'OH' | 'O'; nq: string; oq: string; hn: boolean };
const NEUTRAL: Ends = { n: 'H₂N', o: 'OH', nq: '', oq: '', hn: false };

/** One residue's atoms, labels, charges and bonds (indices shifted by k). */
function residue(ox: number, r: string, e: Ends, k: number) {
	return {
		xy: AA_XY.flatMap(([x, y]) => [ox + x, y]),
		labels: [e.n, 'C', 'C', 'O', e.o, r, 'H', 'H'],
		charges: [e.nq, '', '', '', e.oq, '', '', ''],
		alpha: [1, 1, 1, 1, 1, 1, 1, e.hn ? 1 : 0],
		bonds: [0, 1, 1, 1, 2, 1, 2, 3, 2, 2, 4, 1, 1, 5, 1, 1, 6, 1, 0, 7, e.hn ? 1 : 0].map((v, i) =>
			i % 3 === 2 ? v : v + k
		)
	};
}

function aminoAcid(x: number, y: number, r: string, e: Ends = NEUTRAL): Entity {
	const a = residue(-27, r, e, 0);
	return molecule(
		x,
		y,
		{ els: AA_ELS, xy: a.xy, bonds: a.bonds },
		{
			mode: 'letters',
			atomLabels: a.labels,
			charges: a.charges,
			chargeAngles: [135, 0, 0, 0, 30, 0, 0, 0],
			atomAlpha: a.alpha,
			atomTones: r === 'R' ? ['', '', '', '', '', 'accent', '', ''] : []
		}
	);
}

type PH = '1' | '7' | '13';
const PH_FORMS: Record<PH, [Ends, string, string, string]> = {
	'1': [
		{ n: 'H₃N', o: 'OH', nq: '+', oq: '', hn: false },
		'cation',
		'overall charge +1',
		'$\\ce{H3N+}$ and $\\ce{COOH}$'
	],
	'7': [
		{ n: 'H₃N', o: 'O', nq: '+', oq: '−', hn: false },
		'zwitterion',
		'overall charge 0',
		'$\\ce{H3N+}$ and $\\ce{COO-}$'
	],
	'13': [
		{ n: 'H₂N', o: 'O', nq: '', oq: '−', hn: false },
		'anion',
		'overall charge −1',
		'$\\ce{H2N}$ and $\\ce{COO-}$'
	]
};

function phScene(ph: PH) {
	const [ends, name, charge, groups] = PH_FORMS[ph];
	return {
		scene: {
			entities: {
				aa: aminoAcid(200, 190, 'H', ends),
				form: panel(430, 80, 340, [`pH ${ph}`, groups, charge], {
					title: `Glycine as a ${name}`,
					size: 18,
					highlight: 2
				}),
				ph: phScale(120, 330, 560, {
					value: Number(ph),
					valueLabel: `pH ${ph}`,
					captions: ['acid', 'neutral', 'alkali']
				})
			}
		}
	};
}

// ── Glycine + alanine in one molecule ──────────────────────────────────────
function dipeptide(joined: boolean): Entity {
	const gly = residue(joined ? -105 : -210, 'H', NEUTRAL, 0);
	const ala = residue(
		joined ? 105 : 170,
		'$\\ce{CH3}$',
		joined ? { ...NEUTRAL, n: 'N', hn: true } : NEUTRAL,
		8
	);
	if (joined) {
		gly.xy[8] = 0; // glycine's OH leaves with the water
		gly.xy[9] = -110;
		gly.alpha[4] = 0;
		gly.bonds[3 * 3 + 2] = 0;
	}
	return molecule(
		400,
		220,
		{
			els: [...AA_ELS, ...AA_ELS],
			xy: [...gly.xy, ...ala.xy],
			bonds: [...gly.bonds, ...ala.bonds, 2, 8, joined ? 1 : 0]
		},
		{
			mode: 'letters',
			atomLabels: [...gly.labels, ...ala.labels],
			atomAlpha: [...gly.alpha, ...ala.alpha],
			atomTones: joined
				? []
				: ['', '', '', '', 'accent', '', '', '', 'accent', '', '', '', '', '', '', '']
		}
	);
}

function joinScene(revealed: boolean): Entities {
	return revealed
		? {
				pep: dipeptide(true),
				water: molecule(400, 95, 'water', { mode: 'ball', r: 14, spread: 0.6, lonePairs: [] }),
				waterL: text(465, 97, '$\\ce{H2O}$', { size: 20, tone: 'accent' }),
				box: rect(343, 145, 114, 150, { tone: 'accent', dashed: true, fill: 0 }),
				boxL: text(400, 320, 'peptide bond', { size: 18, tone: 'accent' }),
				name: text(400, 365, 'Gly–Ala, a dipeptide', { size: 20 })
			}
		: {
				pep: dipeptide(false),
				plus: text(400, 220, '+', { size: 36 }),
				nG: text(180, 320, 'glycine', { size: 20 }),
				nA: text(570, 320, 'alanine', { size: 20 })
			};
}

// ── Bead chains ────────────────────────────────────────────────────────────
const NAMES = ['Gly', 'Ala', 'Ser', 'Cys', 'Lys', 'Glu', 'Leu', 'Phe', 'Asp', 'Val'];
const TONES = ['blue', 'accent', 'teal', 'result', 'given'] as const;

function beadRow(
	id: string,
	names: string[],
	cx: number,
	y: number,
	gap: number,
	r: number
): Entities {
	const out: Entities = {};
	const x0 = cx - ((names.length - 1) * gap) / 2;
	names.forEach((nm, i) => {
		const x = x0 + i * gap;
		if (i > 0) out[`${id}L${i}`] = segment(x - gap + r, y, x - r, y, { width: 3 });
		out[`${id}${i}`] = counter(x, y, { r, tone: TONES[NAMES.indexOf(nm) % TONES.length]! });
		out[`${id}${i}T`] = text(x, y, nm, { size: 15 });
	});
	out[`${id}N`] = text(x0 - r - 26, y, '$\\ce{H2N}$', { size: 16, tone: 'muted' });
	out[`${id}C`] = text(x0 + (names.length - 1) * gap + r + 30, y, 'COOH', {
		size: 16,
		tone: 'muted'
	});
	return out;
}

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function seqText(n: number): string {
	const v = 20 ** n;
	if (n <= 6) return v.toLocaleString('en-US');
	const e = Math.floor(Math.log10(v));
	const m = (v / 10 ** e).toFixed(2).replace(/0$/, '');
	return `${m} × 10${String(e)
		.split('')
		.map((d) => SUP[Number(d)])
		.join('')}`;
}

function chainScene(n: number) {
	const names = NAMES.slice(0, n);
	return {
		scene: {
			entities: {
				...beadRow('b', names, 400, 170, 66, 26),
				count: panel(
					170,
					260,
					460,
					[
						`$n$ = ${n} amino acids`,
						`peptide bonds: $n - 1$ = ${n - 1}`,
						`possible chains: $20^{${n}}$ = ${seqText(n)}`
					],
					{ size: 18, highlight: 2 }
				)
			}
		},
		metrics: { aa: n, bonds: n - 1, mr: 'depends', seq: seqText(n) }
	};
}

// ── Protein shapes ─────────────────────────────────────────────────────────
const FOLD: [number, number][] = [
	[-70, -60],
	[-30, -75],
	[10, -55],
	[-20, -30],
	[30, -20],
	[65, -50],
	[80, -10],
	[45, 15],
	[75, 45],
	[35, 70],
	[0, 40],
	[-35, 70],
	[-70, 45],
	[-40, 15],
	[-80, 0],
	[-55, -30]
];
const fold = (cx: number, cy: number, s = 1) =>
	polygon(
		FOLD.flatMap(([x, y]) => [cx + x * s, cy + y * s]),
		{ open: true, tone: 'teal', width: 4 }
	);

function helix(): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 60; i++) {
		const t = (i / 60) * 4 * 2 * Math.PI;
		pts.push(400 + 45 * Math.sin(t), 105 + (i / 60) * 190);
	}
	const out: Entities = { helix: polygon(pts, { open: true, tone: 'accent', width: 4 }) };
	for (let k = 0; k < 3; k++) {
		const y = 105 + (k + 0.25) * 47.5;
		out[`hb${k}`] = segment(445, y + 6, 445, y + 41, { tone: 'blue', width: 2, dashed: true });
	}
	return out;
}

function levelsScene(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 7; i++) {
		const x = 70 + i * 27;
		out[`p${i}`] = counter(x, 200, { r: 12, tone: TONES[i % TONES.length]! });
		if (i > 0) out[`pl${i}`] = segment(x - 15, 200, x - 12, 200, { width: 2 });
	}
	Object.assign(out, helix());
	out.fold = fold(650, 200, 1.3);
	out.tagH = text(650, 82, 'H-bond', { size: 15, tone: 'blue' });
	out.tagI = text(725, 310, 'ionic', { size: 15, tone: 'error' });
	out.tagS = text(575, 310, 'S–S', { size: 15, tone: 'result' });
	const lab = (id: string, x: number, a: string, b: string) => {
		out[`${id}1`] = text(x, 340, a, { size: 20 });
		out[`${id}2`] = text(x, 368, b, { size: 15, tone: 'muted' });
	};
	lab('l1', 150, 'primary', 'the order of amino acids');
	lab('l2', 400, 'secondary', 'helix held by H-bonds');
	lab('l3', 650, 'tertiary', 'the whole fold');
	return out;
}

const TANGLES: [number, number][][] = [
	[
		[520, 130],
		[580, 170],
		[540, 210],
		[630, 230],
		[600, 290],
		[700, 300]
	],
	[
		[530, 280],
		[610, 150],
		[680, 200],
		[650, 260],
		[740, 250]
	],
	[
		[560, 320],
		[640, 330],
		[690, 140],
		[750, 180],
		[720, 230]
	]
];

function cookScene(revealed: boolean): Entities {
	const out: Entities = {
		fold: fold(200, 210, 1.3),
		foldL: text(200, 330, 'egg-white protein, folded', { size: 17 }),
		heat: segment(320, 210, 450, 210, { width: 3, arrow: 'end', tone: 'error' }),
		heatL: text(385, 185, '100 °C', { size: 18, tone: 'error' })
	};
	if (!revealed) out.q = text(630, 215, '?', { size: 56, tone: 'unknown' });
	else {
		TANGLES.forEach((pts, i) => {
			out[`t${i}`] = polygon(pts.flat(), { open: true, tone: 'teal', width: 4 });
		});
		out.tL = text(630, 370, 'denatured: unfolded and tangled', { size: 17 });
	}
	return out;
}

const RECAP = [
	'Amino acid: $\\ce{NH2}$, $\\ce{COOH}$, R on one C',
	'At pH 7: zwitterion $\\ce{H3N+}$ … $\\ce{COO-}$',
	'Peptide bond –CO–NH–: 1 water per bond',
	'$n$ amino acids: $n - 1$ bonds, $20^n$ chains',
	'Heat or acid breaks the fold, not the chain'
];

const PROTEIN = { aa: 'hundreds', bonds: 'hundreds', mr: 'thousands', seq: 'astronomical' };

const lesson: LessonInput = {
	id: 'amino-acids-and-proteins',
	title: 'Amino acids and proteins',
	summary:
		'Boil an egg and the runny white sets solid for ever. Twenty small molecules, chained and folded, explain why.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['amines-and-amides', 'hydrogen-bonding'],
	metrics: [
		{ key: 'aa', label: 'Amino acids' },
		{ key: 'bonds', label: 'Peptide bonds' },
		{ key: 'mr', label: 'Relative mass' },
		{ key: 'seq', label: 'Possible chains' }
	],
	goals: [
		{
			text: 'Recognise an amino acid: an amine group, an acid group and a side chain on one carbon',
			step: 2
		},
		{ text: 'Explain the zwitterion and how an amino acid’s charge changes with pH', step: 3 },
		{
			text: 'Show that amino acids join by condensation into peptide bonds, one water per bond',
			step: 5
		},
		{ text: 'Count peptide bonds and possible sequences in a chain', step: 6 },
		{
			text: 'Describe primary, secondary and tertiary structure, and explain denaturation',
			step: 8
		}
	],
	steps: [
		{
			short: 'An egg sets',
			chapter: 'problem',
			title: 'Why can’t you unboil an egg?',
			body: [
				'Crack an egg into a bowl. The white is clear and runny. Boil an egg for ten minutes and the same white turns <b>solid and white</b>. Cool it in the fridge for a week: it never turns runny again.',
				'Egg white is mostly water and <b>protein</b>. Something happened to the protein that cannot be undone. <b>What is a protein, and what did the heat break?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Proteins do most jobs in your body: muscle, hair, the enzymes that digest food, the haemoglobin that carries oxygen. Dal, paneer, eggs and meat are rich in them.'
			},
			changes: ['+ raw egg', '+ boiled egg', '+ question'],
			metrics: { aa: '?', bonds: '?', mr: '?', seq: '?' },
			scene: {
				entities: {
					raw: glass('beaker', 230, 300, {
						w: 150,
						h: 130,
						fill: 0.5,
						liquid: '#e9e3b0',
						liquidAlpha: 0.3
					}),
					rawY: circle(230, 255, 24, { tone: 'accent', filled: true }),
					rawL: text(230, 330, 'raw: clear and runny', { size: 17 }),
					boil: glass('beaker', 570, 300, { w: 150, h: 130, solid: 0.5, solidColor: '#e2dccd' }),
					boilY: circle(570, 255, 24, { tone: 'accent', filled: true }),
					boilL: text(570, 330, 'boiled: white and solid', { size: 17 }),
					arrow: segment(330, 230, 470, 230, { width: 3, arrow: 'end' }),
					arrowL: text(400, 200, '10 min at 100 °C', { size: 16, tone: 'muted' }),
					q1: text(400, 375, 'Cool it: it never turns runny again.', { size: 19 }),
					q: text(400, 418, '?', { size: 36, tone: 'unknown' })
				}
			}
		},
		{
			short: 'An amino acid',
			chapter: 'explore',
			title: 'The building block: an amino acid',
			body: [
				'Proteins are chains of <b>amino acids</b>. Each one has an <b>amine group</b>, $\\ce{-NH2}$, and a <b>carboxylic acid group</b>, $\\ce{-COOH}$, on the same carbon atom. That carbon also holds an H and a <b>side chain</b>, R.',
				'Your proteins use 20 amino acids, which differ only in R. In glycine, R is a hydrogen atom; in alanine, a methyl group, $\\ce{CH3}$.'
			],
			callout: {
				kind: 'insight',
				text: 'Except in glycine, the central carbon carries four different groups, so every amino acid is chiral. Living things build proteins from only one mirror form, the L form.'
			},
			changes: [
				'− beakers',
				'+ a general amino acid, groups labelled',
				'+ table of three amino acids'
			],
			metrics: { aa: 1, bonds: 0, mr: '75 to 105', seq: 20 },
			scene: {
				entities: {
					aa: aminoAcid(200, 200, 'R'),
					gN: text(103, 260, 'amine group', { size: 16, tone: 'blue' }),
					gC: text(300, 260, 'acid group', { size: 16, tone: 'accent' }),
					gR: text(173, 110, 'side chain R', { size: 16, tone: 'accent' }),
					list: table(
						420,
						110,
						[
							['Amino acid', 'R', '$M_r$'],
							['glycine', 'H', '75'],
							['alanine', '$\\ce{CH3}$', '89'],
							['serine', '$\\ce{CH2OH}$', '105']
						],
						{ colW: [130, 110, 80], rowH: 42, size: 17 }
					)
				}
			}
		},
		{
			short: 'Charged both ends',
			chapter: 'explore',
			title: 'A salt inside one molecule',
			body: [
				'An amine is a base and a carboxylic acid is an acid, and here both sit in one molecule. In water near pH 7, the acid group passes an $\\ce{H+}$ to the amine group. The molecule carries a + charge at one end and a − charge at the other: a <b>zwitterion</b> (German for “hybrid ion”).',
				'Switch the pH. In strong acid the $\\ce{COO-}$ takes back an $\\ce{H+}$ and the molecule is positive; in strong alkali the $\\ce{H3N+}$ loses one and it is negative.'
			],
			callout: {
				kind: 'tip',
				text: 'Zwitterions attract each other like the ions in salt. That is why glycine is a solid that does not melt but breaks down at over 200 °C, and dissolves well in water, while ethanoic acid of similar size is a liquid.'
			},
			changes: [
				'~ the amino acid becomes glycine',
				'+ pH switch and pH scale',
				'+ panel with the charge'
			],
			metrics: { aa: 1, bonds: 0, mr: 75, seq: 20 },
			interact: {
				kind: 'toggle',
				key: 'ph',
				label: 'pH',
				value: '7',
				options: [
					{ value: '1', label: 'pH 1' },
					{ value: '7', label: 'pH 7' },
					{ value: '13', label: 'pH 13' }
				]
			},
			scene: phScene('7').scene,
			live: (v) => phScene(String(v.ph) as PH)
		},
		{
			short: 'Two join',
			chapter: 'predict',
			title: 'Glycine meets alanine',
			body: [
				'The amine group of one amino acid can react with the acid group of another. Amines and carboxylic acids join this way to make amides.',
				'Glycine and alanine join. What small molecule leaves?'
			],
			revealBody: [
				'<b>Water.</b> The –OH from glycine’s acid group and an H from alanine’s amine group leave as $\\ce{H2O}$. The new –CO–NH– link is an amide link; between amino acids it is called a <b>peptide bond</b>.',
				'Two amino acids make a <b>dipeptide</b>. Many make a <b>polypeptide</b>; a protein is one or more long polypeptide chains.'
			],
			callout: {
				kind: 'concept',
				text: 'This is the same trick that joined glucose units into starch: a <b>condensation</b> reaction, one water out for every link.'
			},
			changes: [
				'− pH scale and panel',
				'+ glycine and alanine, reacting groups ringed',
				'~ (after you answer) they join; water leaves; the peptide bond is marked'
			],
			metrics: { aa: 2, bonds: '?', mr: '?', seq: 400 },
			predict: {
				question: 'When glycine and alanine join, what leaves?',
				choices: [
					{ text: 'water, $\\ce{H2O}$', correct: true },
					{
						text: 'carbon dioxide, $\\ce{CO2}$',
						hint: 'The acid group keeps its carbon: it becomes the C=O of the link.'
					},
					{
						text: 'ammonia, $\\ce{NH3}$',
						hint: 'The nitrogen stays. It is part of the new –CO–NH– link.'
					},
					{
						text: 'nothing: they stick together',
						hint: 'Count the atoms: the dipeptide has 2 H and 1 O fewer than the two amino acids.'
					}
				]
			},
			scene: { entities: joinScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: joinScene(true) },
							metrics: { aa: 2, bonds: 1, mr: 146, seq: 400 }
						}
					: {}
		},
		{
			short: 'Order matters',
			chapter: 'derive',
			title: 'One bond, one water, and order matters',
			body: [
				'Count atoms: glycine and alanine hold 5 C, 12 H, 2 N and 4 O. The dipeptide holds 5 C, 10 H, 2 N and 3 O. The missing 2 H and 1 O are <b>one water molecule</b>, and the masses agree: $75 + 89 = 164 = 146 + 18$.',
				'<b>Order matters.</b> In Gly–Ala, glycine keeps the free $\\ce{-NH2}$ end; in Ala–Gly, alanine does. They are different compounds. With 20 amino acids to choose from at each place, there are $20 \\times 20 = 400$ different dipeptides.'
			],
			callout: {
				kind: 'insight',
				text: 'Chains are written from the free $\\ce{-NH2}$ end (the N-terminus) to the free $\\ce{-COOH}$ end (the C-terminus), so Gly–Ala always means glycine carries the free amine group.'
			},
			changes: [
				'− the molecules',
				'+ balanced equation',
				'+ Gly–Ala and Ala–Gly bead chains',
				'+ working panel'
			],
			metrics: { aa: 2, bonds: 1, mr: 146, seq: 400 },
			scene: {
				entities: {
					eq: text(400, 60, '$\\ce{C2H5NO2 + C3H7NO2 -> C5H10N2O3 + H2O}$', { size: 24, w: 700 }),
					...beadRow('r1', ['Gly', 'Ala'], 190, 160, 80, 30),
					...beadRow('r2', ['Ala', 'Gly'], 190, 270, 80, 30),
					r1T: text(190, 210, 'Gly–Ala', { size: 17 }),
					r2T: text(190, 320, 'Ala–Gly', { size: 17 }),
					work: panel(
						420,
						120,
						350,
						[
							'mass: $75 + 89 = 164$',
							'$146 + 18 = 164$',
							'Gly–Ala ≠ Ala–Gly',
							'20 per place: $20 \\times 20 = 400$'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Grow a chain',
			chapter: 'explore',
			title: 'Twenty letters, endless words',
			body: [
				'Drag the slider to lengthen the chain. A chain of $n$ amino acids has <b>$n - 1$ peptide bonds</b>, and $n - 1$ waters were released making it.',
				'Each place can hold any of 20 amino acids, so there are $20^n$ possible chains. Ten amino acids already allow about 10 million million. Real proteins have hundreds. That is how 20 building blocks make every protein in your body.'
			],
			callout: {
				kind: 'tip',
				text: 'Insulin, which controls your blood sugar, is two chains of 21 and 30 amino acids: 51 in all. Change even one of them and it may stop working.'
			},
			changes: ['− equation and second chain', '+ a chain you can lengthen', '+ counting panel'],
			metrics: chainScene(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Amino acids $n$', min: 2, max: 10, step: 1, value: 4 }]
			},
			scene: chainScene(4).scene,
			live: (v) => chainScene(Number(v.n))
		},
		{
			short: 'Folding up',
			chapter: 'insight',
			title: 'From a chain to a shape',
			body: [
				'The order of amino acids is the protein’s <b>primary structure</b>. The C=O of one peptide bond hydrogen-bonds to the N–H of another a few places along, so parts of the chain wind into an <b>α-helix</b> or lie side by side as a <b>β-sheet</b>: the <b>secondary structure</b>.',
				'The whole chain then folds into a 3D shape, its <b>tertiary structure</b>. Hydrogen bonds, ionic attractions between charged side chains, S–S bridges between cysteines and oily side chains huddling away from water all hold it. The shape decides the job.'
			],
			callout: {
				kind: 'concept',
				text: 'Some proteins pack several folded chains together, a fourth level called quaternary structure. Haemoglobin is four chains.'
			},
			changes: ['− chain and panel', '+ primary, secondary and tertiary structure'],
			metrics: PROTEIN,
			scene: { entities: levelsScene() }
		},
		{
			short: 'Cooking an egg',
			chapter: 'predict',
			title: 'What does boiling break?',
			body: [
				'Egg white is about one-tenth protein: folded chains floating in water. When you boil it, which bonds break?'
			],
			revealBody: [
				'<b>The weak links that hold the fold:</b> hydrogen bonds and ionic attractions. Heat makes the chain shake until they let go. The chain unfolds and tangles with its neighbours, trapping the water: the white sets. This is <b>denaturation</b>.',
				'Acid does it too. Lemon juice in hot milk changes the charges on the side chains of the milk protein, casein, so it clumps into paneer.'
			],
			callout: {
				kind: 'warn',
				text: 'Denaturing does not break a protein into amino acids. The peptide bonds and the sequence survive; only the shape is lost. That is why a boiled egg cannot unboil, yet it feeds you as well as a raw one.'
			},
			changes: [
				'− the three columns',
				'+ the folded protein, heat arrow, question',
				'~ (after you answer) tangled denatured chains'
			],
			metrics: PROTEIN,
			predict: {
				question: 'When an egg white boils, which bonds break?',
				choices: [
					{
						text: 'the peptide bonds between amino acids',
						hint: 'Peptide bonds are strong covalent bonds. Boiling water cannot break them; that needs hours with hot acid, or digestive enzymes.'
					},
					{ text: 'hydrogen bonds and ionic attractions that hold the fold', correct: true },
					{
						text: 'the covalent bonds inside each amino acid',
						hint: 'Those are strong covalent bonds too. Cooked egg still contains every amino acid.'
					},
					{
						text: 'none: the water boils away',
						hint: 'An egg sets inside its shell, where no water can escape. The protein itself changes.'
					}
				]
			},
			scene: { entities: cookScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: cookScene(true) } } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>amino acid</b> has an amine group, a carboxylic acid group, an H and a side chain R on one carbon. Twenty different R groups build your proteins.</li><li>In water near pH 7 it is a <b>zwitterion</b>, $\\ce{H3N+}$ at one end and $\\ce{COO-}$ at the other; acid makes it positive, alkali negative.</li><li>Amino acids join by <b>condensation</b> into <b>peptide bonds</b>, –CO–NH–, one water per bond.</li><li>A chain of $n$ amino acids has $n - 1$ peptide bonds, and there are $20^n$ possible sequences. Order matters.</li><li>Structure: <b>primary</b> (sequence), <b>secondary</b> (helix or sheet, from H-bonds), <b>tertiary</b> (the whole fold).</li><li><b>Denaturation</b> by heat or acid breaks the weak links of the fold, not the peptide bonds.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: enzymes, folded proteins whose shape lets them speed up one reaction a million-fold.'
			},
			changes: ['− protein drawings', '+ glycine zwitterion', '+ recap card'],
			metrics: { aa: 1, bonds: 0, mr: 75, seq: 20 },
			scene: {
				entities: {
					aa: aminoAcid(190, 200, 'H', PH_FORMS['7'][0]),
					aaL: text(190, 300, 'glycine at pH 7', { size: 17, tone: 'muted' }),
					rules: panel(335, 60, 440, RECAP, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Two glycine molecules ($M_r$ 75) join to make the dipeptide Gly–Gly. What is its $M_r$?',
			answer: 132,
			explain: 'One peptide bond releases one water: $75 + 75 - 18 = 132$.'
		},
		{
			kind: 'number',
			question:
				'A small protein is a single chain of 50 amino acids. How many peptide bonds does it have?',
			answer: 49,
			unit: 'bonds',
			explain: 'A chain of $n$ amino acids has $n - 1$ links: $50 - 1 = 49$.'
		},
		{
			kind: 'choice',
			question: 'In strong acid, glycine exists mainly as…',
			choices: [
				{ text: '$\\ce{H2NCH2COO-}$' },
				{ text: '$\\ce{H3N^+CH2COO^-}$' },
				{ text: '$\\ce{H3N^+CH2COOH}$', correct: true },
				{ text: '$\\ce{H2NCH2COOH}$' }
			],
			explain:
				'Plenty of $\\ce{H+}$: the $\\ce{COO-}$ takes one back, while the amine end stays $\\ce{H3N+}$, so the molecule is positive.'
		}
	]
};

export default lesson;
