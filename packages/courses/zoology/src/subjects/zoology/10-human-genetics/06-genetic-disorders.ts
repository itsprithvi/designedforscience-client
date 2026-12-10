import type { Entity, Tone } from '@dfs/engine';
import { animal, chromosome, mrna } from '@dfs/kit-bio-2d';
import { panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 10, `genetic-disorders`.
 * Facts: NCERT Class 12 ch. 4/5 (Mendelian disorders: haemophilia, sickle-cell
 * anaemia, phenylketonuria, thalassaemia, colour blindness, cystic
 * fibrosis, myotonic dystrophy; chromosomal disorders from failure of
 * chromatids to segregate: Down syndrome, Turner XO, Klinefelter XXY).
 * Sickle-cell: glutamic acid → valine at the sixth position of the β-globin
 * chain; the sixth codon changes GAG → GUG (NCERT). β-globin mRNA starts
 * (after the start codon, whose Met is removed) GUG CAC CUG ACU CCU GAG GAG
 * = Val His Leu Thr Pro Glu Glu. HbS polymerises at low oxygen; sickled
 * cells live about 10–20 days instead of about 120. Heterozygotes are
 * partly protected against severe falciparum malaria (Allison 1954).
 * India launched the National Sickle Cell Anaemia Elimination Mission in
 * 2023. Thalassaemia: too little α or β globin made (quantitative; sickle
 * cell is qualitative, NCERT). PKU: phenylalanine hydroxylase missing;
 * newborn screening and a low-phenylalanine diet. Down syndrome risk at
 * birth by mother's age (Morris et al. 2002): about 1 in 1,400 at 25,
 * 1 in 940 at 30, 1 in 350 at 35, 1 in 85 at 40, 1 in 35 at 45 (bar
 * heights per 1,000 births: 0.7, 1.1, 2.9, 11.8, 28.6). Turner about 1 in
 * 2,500 female births; Klinefelter about 1 in 500–1,000 male births.
 * Built here from generic shapes: red cells and sickled cells, the
 * vessel, globin-chain bars, non-disjunction cells, the karyotype (from
 * the kit's chromosome entity) and the maternal-age bars.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function arc(cx: number, cy: number, r: number, a0: number, a1: number, n = 16): number[] {
	const out: number[] = [];
	for (let i = 0; i <= n; i++) {
		const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
		out.push(
			Math.round((cx + r * Math.cos(a)) * 10) / 10,
			Math.round((cy + r * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}
const circ = (cx: number, cy: number, r: number) => arc(cx, cy, r, 0, 360, 28).slice(0, -2);

/** A round red cell (disc with a paler centre). */
function redCell(p: string, x: number, y: number, r = 26): Entities {
	return {
		[`${p}o`]: polygon(circ(x, y, r), { tone: 'error', fill: 0.35, width: 2 }),
		[`${p}i`]: polygon(circ(x, y, r * 0.45), { tone: 'error', fill: 0.12, width: 1 })
	};
}
/** A sickled red cell: a crescent. */
function sickleCell(p: string, x: number, y: number, r = 28): Entities {
	return {
		[`${p}o`]: polygon([...arc(x, y, r, 200, 340), ...arc(x, y + r * 0.55, r * 0.9, 330, 210)], {
			tone: 'error',
			fill: 0.45,
			width: 2
		})
	};
}

const HA = 'Hbᴬ';
const HS = 'Hbˢ';

// ── Karyotype (as in chromosomes-and-karyotype) ─────────────────────────────
const CHR: Record<string, [number, number]> = {
	'1': [248, 0.48],
	'2': [242, 0.39],
	'3': [198, 0.46],
	'4': [190, 0.27],
	'5': [181, 0.27],
	'6': [171, 0.35],
	'7': [159, 0.37],
	'8': [145, 0.31],
	'9': [138, 0.33],
	'10': [134, 0.3],
	'11': [135, 0.39],
	'12': [133, 0.27],
	'13': [114, 0.14],
	'14': [107, 0.14],
	'15': [102, 0.15],
	'16': [90, 0.42],
	'17': [83, 0.3],
	'18': [80, 0.2],
	'19': [59, 0.45],
	'20': [64, 0.43],
	'21': [47, 0.18],
	'22': [51, 0.18],
	X: [156, 0.39],
	Y: [57, 0.2]
};
const ROWS = [
	['1', '2', '3', '4', '5'],
	['6', '7', '8', '9', '10', '11', '12'],
	['13', '14', '15', '16', '17', '18'],
	['19', '20', '21', '22', 'sex']
];
function karyotype(x0: number, y0: number, s: number): Entities {
	const k = s / 0.42;
	const rowY = [30, 100, 155, 215].map((v) => y0 + v * k);
	const numY = [76, 138, 189, 249].map((v) => y0 + v * k);
	const out: Entities = {};
	ROWS.forEach((row, r) => {
		const pitch = 66 * k * (r === 3 ? 1.25 : 1);
		row.forEach((n, i) => {
			const x = x0 + i * pitch;
			const y = rowY[r]!;
			const tone: Tone = 'unknown';
			if (n === 'sex') {
				const [h, c] = CHR.X!;
				out.kXa = chromosome(x - 14 * k, y, 'duplicated', { s, h: h * 0.5, centromere: c, tone });
				out.kXb = chromosome(x + 14 * k, y, 'duplicated', { s, h: h * 0.5, centromere: c, tone });
				out.nsex = T(x, numY[r]!, 'XX', 14);
				return;
			}
			const [h, c] = CHR[n]!;
			out[`k${n}`] = chromosome(x, y, 'duplicatedPair', {
				s,
				h: h * 0.5,
				centromere: c,
				tone,
				tone2: tone
			});
			out[`n${n}`] = T(x, numY[r]!, n, 14, { bold: false });
			if (n === '21') {
				out.k21x = chromosome(x + 40 * k, y, 'duplicated', {
					s,
					h: h * 0.5,
					centromere: c,
					tone: 'accent'
				});
				out.m21 = rect(x - 32 * k, y - 18 * k, 86 * k, 36 * k, {
					tone: 'accent',
					fill: 0.08,
					width: 2,
					dashed: true
				});
			}
		});
	});
	return out;
}

// ── Scenes ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...redCell('n', 170, 160, 40),
		nL: T(170, 230, 'typical red cell', 16),
		...sickleCell('s', 400, 170, 44),
		sL: T(400, 230, 'sickled red cell', 16),
		mos: animal(630, 170, 'insect', { s: 0.6 }),
		mL: T(630, 230, 'malaria spreads by mosquito', 16),
		q: T(400, 320, 'Why is the sickle-cell allele common where malaria is?', 18, {
			tone: 'unknown'
		}),
		q2: T(400, 355, 'in parts of Africa, India and the Middle East', 15, { bold: false })
	};
}

const NORMAL = 'GUGCACCUGACUCCUGAGGAG';
const SICKLE = 'GUGCACCUGACUCCUGUGGAG';
function codons(): Entities {
	return {
		l1: T(400, 60, 'Typical β-globin mRNA', 16),
		m1: mrna(400, 110, NORMAL, { aminoAcids: true }),
		l2: T(400, 230, 'Sickle-cell β-globin mRNA', 16, { tone: 'accent' }),
		m2: mrna(400, 280, SICKLE, { aminoAcids: true }),
		box: rect(538, 80, 94, 270, { tone: 'accent', fill: 0.06, width: 2.5, dashed: true }),
		six: T(585, 380, 'position 6: Glu → Val', 17, { tone: 'accent' })
	};
}

function vessel(): Entities {
	return {
		top: segment(40, 140, 760, 140, { width: 3, tone: 'error' }),
		bot: segment(40, 260, 760, 260, { width: 3, tone: 'error' }),
		div: segment(400, 100, 400, 300, { width: 1.5, tone: 'muted', dashed: true }),
		hi: T(220, 90, 'enough oxygen', 16),
		lo: T(580, 90, 'low oxygen', 16, { tone: 'accent' }),
		...redCell('a', 110, 200),
		...redCell('b', 210, 185),
		...redCell('c', 310, 210),
		...sickleCell('d', 470, 190),
		...sickleCell('e', 530, 220),
		...sickleCell('f', 590, 185),
		...sickleCell('g', 650, 215),
		...sickleCell('h', 710, 190),
		f1: arrow(60, 300, 340, 300, 'muted'),
		n1: T(220, 330, 'flexible discs squeeze through', 15, { bold: false }),
		n2: T(580, 320, 'stiff crescents jam small vessels', 15, { bold: false }),
		n3: T(580, 348, 'and break down early: anaemia', 15, { bold: false })
	};
}

/** Punnett grid with free text cells. */
function hbGrid(cx: number, cy: number): Entities {
	const c = 84;
	const top = [HA, HS];
	const side = [HA, HS];
	const cells = [
		[`${HA}${HA}|typical`, `${HA}${HS}|trait`],
		[`${HA}${HS}|trait`, `${HS}${HS}|disease`]
	];
	const x0 = cx - c;
	const y0 = cy - c;
	const out: Entities = {};
	top.forEach((g, k) => {
		out[`gt${k}`] = polygon(circ(x0 + k * c + c / 2, y0 - 30, 22), {
			tone: 'error',
			fill: 0.15,
			width: 1.6
		});
		out[`gtt${k}`] = T(x0 + k * c + c / 2, y0 - 30, g, 15, { tone: 'error' });
	});
	side.forEach((g, r) => {
		out[`gs${r}`] = polygon(circ(x0 - 30, y0 + r * c + c / 2, 22), {
			tone: 'blue',
			fill: 0.15,
			width: 1.6
		});
		out[`gst${r}`] = T(x0 - 30, y0 + r * c + c / 2, g, 15, { tone: 'blue' });
	});
	cells.forEach((row, r) =>
		row.forEach((cell, k) => {
			const [g, ph] = cell.split('|');
			const on = ph === 'disease';
			out[`c${r}${k}`] = rect(x0 + k * c, y0 + r * c, c, c, {
				tone: on ? 'accent' : 'muted',
				fill: on ? 0.25 : 0.04,
				width: 1.6
			});
			out[`ct${r}${k}`] = T(x0 + k * c + c / 2, y0 + r * c + c / 2 - 12, g!, 16);
			out[`cp${r}${k}`] = T(x0 + k * c + c / 2, y0 + r * c + c / 2 + 14, ph!, 14, {
				tone: 'accent'
			});
		})
	);
	return out;
}

function inheritance(): Entities {
	return {
		...hbGrid(250, 250),
		tt: T(250, 115, 'two carrier parents', 16),
		key: panel(
			450,
			110,
			320,
			[
				`${HA}${HA}: typical haemoglobin`,
				`${HA}${HS}: sickle-cell trait, usually well`,
				`${HS}${HS}: sickle-cell disease`,
				'Each child: 1 in 4 has the disease'
			],
			{ title: 'Autosomal recessive', size: 16, highlight: 3 }
		)
	};
}

function advantage(): Entities {
	return {
		t: table(
			70,
			80,
			[
				['Genotype', 'Sickle-cell disease', 'Severe malaria'],
				[`${HA}${HA}`, 'no', 'unprotected'],
				[`${HA}${HS}`, 'no (trait)', 'partly protected'],
				[`${HS}${HS}`, 'yes', 'serious illness']
			],
			{ colW: [170, 230, 250], rowH: 50, header: true, size: 17, highlightRow: 2 }
		),
		n: T(400, 330, 'Where malaria is common, carriers survive and have children more often.', 16),
		n2: T(400, 360, 'So the allele stays common: heterozygote advantage.', 17, { tone: 'accent' })
	};
}

function globinBars(major: boolean): Entities {
	const out: Entities = {
		t1: T(210, 70, 'typical', 17),
		t2: T(590, 70, major ? 'β-thalassaemia major' : 'β-thalassaemia carrier', 17, {
			tone: 'accent'
		})
	};
	const bars = (p: string, x: number, alpha: number, beta: number) => {
		out[`${p}a`] = rect(x - 80, 320 - alpha, 60, alpha, { tone: 'blue', fill: 0.6, width: 2 });
		out[`${p}b`] = rect(x + 20, 320 - beta, 60, beta, { tone: 'error', fill: 0.6, width: 2 });
		out[`${p}al`] = T(x - 50, 345, 'α chains', 15);
		out[`${p}bl`] = T(x + 50, 345, 'β chains', 15);
	};
	bars('n', 210, 200, 200);
	bars('t', 590, 200, major ? 12 : 110);
	out.base = segment(80, 320, 720, 320, { width: 2, tone: 'muted' });
	out.note = T(
		400,
		395,
		'Haemoglobin needs α and β chains in pairs: too few β, too little haemoglobin',
		15
	);
	return out;
}

function mendelianTable(): Entities {
	return {
		t: table(
			30,
			55,
			[
				['Condition', 'What goes wrong', 'Pattern'],
				['Sickle-cell anaemia', 'altered β-globin', 'autosomal recessive'],
				['Thalassaemia', 'too little α or β globin', 'autosomal recessive'],
				['Phenylketonuria', 'cannot break down phenylalanine', 'autosomal recessive'],
				['Cystic fibrosis', 'thick, sticky mucus', 'autosomal recessive'],
				['Huntington’s disease', 'nerve cells slowly damaged', 'autosomal dominant'],
				['Myotonic dystrophy', 'muscle weakness and stiffness', 'autosomal dominant'],
				['Haemophilia', 'blood clots too slowly', 'X-linked recessive'],
				['Colour blindness', 'red and green confused', 'X-linked recessive']
			],
			{ colW: [210, 310, 220], rowH: 40, header: true, size: 15, highlightRow: 3 }
		)
	};
}

function nondisjunction(): Entities {
	const out: Entities = {
		h1: T(210, 45, 'typical meiosis', 17),
		h2: T(590, 45, 'non-disjunction', 17, { tone: 'accent' }),
		div: segment(400, 40, 400, 400, { width: 1.5, tone: 'muted', dashed: true })
	};
	const ch = (id: string, x: number, y: number, tone: Tone) =>
		(out[id] = chromosome(x, y, 'single', { h: 44, centromere: 0.3, tone, bands: false }));
	const cell = (id: string, x: number, y: number, r: number) =>
		(out[id] = polygon(circ(x, y, r), { tone: 'teal', fill: 0.06, width: 2 }));
	// Typical: one of the pair to each gamete.
	cell('p1', 210, 130, 52);
	ch('p1a', 190, 130, 'error');
	ch('p1b', 230, 130, 'blue');
	out.a1 = arrow(180, 190, 140, 240, 'muted');
	out.a2 = arrow(240, 190, 280, 240, 'muted');
	cell('g1', 130, 290, 36);
	ch('g1a', 130, 290, 'error');
	cell('g2', 290, 290, 36);
	ch('g2a', 290, 290, 'blue');
	out.c1 = T(210, 350, 'each gamete: one copy', 15, { bold: false });
	// Non-disjunction: both to one gamete.
	cell('p2', 590, 130, 52);
	ch('p2a', 570, 130, 'error');
	ch('p2b', 610, 130, 'blue');
	out.a3 = arrow(560, 190, 520, 240, 'muted');
	out.a4 = arrow(620, 190, 660, 240, 'muted');
	cell('g3', 510, 290, 36);
	ch('g3a', 495, 290, 'error');
	ch('g3b', 525, 290, 'blue');
	cell('g4', 670, 290, 36);
	out.c2 = T(510, 350, 'two copies', 15, { tone: 'accent' });
	out.c3 = T(670, 350, 'none', 15, { tone: 'accent' });
	out.c4 = T(555, 395, 'after fertilisation: 3 copies (47) or 1 copy (45)', 15);
	return out;
}

// Down syndrome births per 1,000, by mother's age (Morris et al. 2002, rounded).
const AGE: [number, number][] = [
	[25, 0.7],
	[30, 1.1],
	[35, 2.9],
	[40, 11.8],
	[45, 28.6]
];
function downScene(): Entities {
	const out: Entities = {
		...karyotype(50, 75, 0.36),
		kt: T(230, 50, 'trisomy 21: 47 chromosomes', 15, { tone: 'accent' }),
		ct: T(625, 50, 'chance per 1,000 births', 15),
		base: segment(480, 340, 770, 340, { width: 2, tone: 'muted' }),
		ax: T(625, 395, 'mother’s age', 15, { bold: false })
	};
	AGE.forEach(([age, v], i) => {
		const x = 490 + i * 56;
		const h = v * 9;
		out[`b${i}`] = rect(x, 340 - h, 42, h, { tone: 'accent', fill: 0.6, width: 1.5 });
		out[`v${i}`] = T(x + 21, 340 - h - 14, String(v), 14);
		out[`a${i}`] = T(x + 21, 362, String(age), 14, { bold: false });
	});
	return out;
}

function sexChromosomes(): Entities {
	return {
		t: table(
			40,
			70,
			[
				['', 'Turner syndrome', 'Klinefelter syndrome'],
				['Chromosomes', '45,X (one X, no second)', '47,XXY (an extra X)'],
				['Sex', 'female', 'male'],
				[
					'Common features',
					'short height; ovaries do not fully develop',
					'small testes; often tall'
				],
				['Fertility', 'usually infertile', 'usually infertile'],
				['How common', 'about 1 in 2,500 girls', 'about 1 in 500–1,000 boys']
			],
			{ colW: [180, 290, 250], rowH: 48, header: true, size: 15 }
		),
		n: T(
			400,
			395,
			'Both are usually compatible with a long life; many people learn of it only as adults.',
			15
		)
	};
}

function recapScene(): Entities {
	return {
		a: panel(
			40,
			70,
			350,
			[
				'One base changed: sickle cell',
				'Too little globin: thalassaemia',
				'Carriers protected from malaria',
				'Both autosomal recessive'
			],
			{
				title: 'Gene (Mendelian) disorders',
				size: 16
			}
		),
		b: panel(
			410,
			70,
			350,
			['Non-disjunction in meiosis', 'Down: trisomy 21', 'Turner: 45,X', 'Klinefelter: 47,XXY'],
			{
				title: 'Chromosomal disorders',
				size: 16
			}
		),
		n: T(400, 330, 'Carrier tests and newborn screening turn knowledge into choices.', 17, {
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'genetic-disorders',
	title: 'Sickle cell, thalassaemia, Down syndrome',
	summary:
		'How one changed letter in DNA bends a red cell, why that allele protects against malaria, and what happens when a whole chromosome is gained or lost.',
	level: 'advanced',
	minutes: 11,
	version: 1,
	requires: ['pedigrees'],
	metrics: [
		{ key: 'kind', label: 'Kind of disorder' },
		{ key: 'pattern', label: 'Pattern' }
	],
	goals: [
		{ text: 'Explain sickle-cell anaemia from one base change to sickled cells', step: 3 },
		{ text: 'Explain heterozygote advantage with malaria', step: 5 },
		{
			text: 'Tell thalassaemia from sickle-cell anaemia and name other Mendelian disorders',
			step: 7
		},
		{
			text: 'Explain non-disjunction and describe Down, Turner and Klinefelter syndromes',
			step: 10
		}
	],
	steps: [
		{
			short: 'A useful harm?',
			chapter: 'problem',
			title: 'A disease allele that stays common',
			body: [
				'Sickle-cell disease is serious: without good care it shortens lives. You might expect the allele behind it to have become rare over many generations.',
				'Yet in parts of Africa, India and the Middle East it is common, and the map of where it is common looks strikingly like the map of where <b>malaria</b> has long been common. Why?'
			],
			changes: ['+ a typical and a sickled red cell', '+ a mosquito', '+ the question'],
			metrics: { kind: '?', pattern: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'One letter',
			chapter: 'explore',
			title: 'One letter in the haemoglobin gene',
			body: [
				'Haemoglobin, the oxygen carrier in red cells, is built from α and β globin chains. In sickle-cell anaemia, a <b>single base</b> in the β-globin gene is changed. In the mRNA the sixth codon reads GUG instead of GAG.',
				'So the sixth amino acid of the β chain is <b>valine instead of glutamic acid</b>. Everything else about the protein is the same. DNA and protein synthesis are taught in full in Botany.'
			],
			changes: [
				'− the cells and mosquito',
				'+ typical and sickle β-globin mRNA, with amino acids',
				'+ codon 6 boxed'
			],
			metrics: { kind: 'gene (Mendelian)', pattern: '?' },
			scene: { entities: codons() }
		},
		{
			short: 'Why cells sickle',
			chapter: 'derive',
			title: 'From one amino acid to a blocked vessel',
			body: [
				'The changed haemoglobin, called HbS, works normally while it carries oxygen. When oxygen is low, HbS molecules <b>stick together into long stiff fibres</b>, and the red cell bends into a sickle shape.',
				'Sickled cells cannot squeeze through narrow vessels. They jam, causing episodes of severe pain and organ damage, and they break down after about 10–20 days instead of about 120, causing <b>anaemia</b>.'
			],
			changes: ['− the mRNA', '+ a vessel: round cells flowing, sickled cells jammed'],
			metrics: { kind: 'gene (Mendelian)', pattern: '?' },
			scene: { entities: vessel() }
		},
		{
			short: 'Inheritance',
			chapter: 'derive',
			title: 'Two copies for the disease',
			body: [
				`Sickle-cell anaemia is <b>autosomal recessive</b>. Someone with one typical allele (${HA}) and one sickle allele (${HS}) has the <b>sickle-cell trait</b>: enough typical haemoglobin to be usually well.`,
				'When two people with the trait have children, each child has a 1 in 4 chance of sickle-cell disease, a 1 in 2 chance of the trait, and a 1 in 4 chance of neither.'
			],
			changes: [
				'− the vessel',
				`+ Punnett grid: ${HA}${HS} × ${HA}${HS}`,
				'~ the disease square shaded'
			],
			metrics: { kind: 'gene (Mendelian)', pattern: 'autosomal recessive' },
			scene: { entities: inheritance() }
		},
		{
			short: 'Malaria shield',
			chapter: 'insight',
			title: 'Why the allele stays common',
			body: [
				'People with the trait are <b>partly protected against severe malaria</b>. Where malaria kills many children, carriers more often survive to have children of their own, and they pass the sickle allele on.',
				'So the allele is kept common even though two copies cause disease. This is called <b>heterozygote advantage</b>. It was first shown in 1954, when Anthony Allison found that children with the trait in East Africa carried fewer malaria parasites.'
			],
			callout: {
				kind: 'insight',
				text: 'In India sickle-cell disease is most common in some communities of central, western and southern India. A national mission launched in 2023 screens people in the most affected regions.'
			},
			changes: ['− the grid', '+ table: genotype, disease, malaria'],
			metrics: { kind: 'gene (Mendelian)', pattern: 'autosomal recessive' },
			scene: { entities: advantage() }
		},
		{
			short: 'Thalassaemia',
			chapter: 'explore',
			title: 'Thalassaemia: too little, not the wrong kind',
			body: [
				'In <b>thalassaemia</b> the globin chains are normal in shape, but too few α or β chains are made. Sickle cell is a fault in the kind of globin; thalassaemia is a fault in the amount.',
				'It is also autosomal recessive. A carrier usually has at most mild anaemia, sometimes mistaken for iron deficiency. A child with two copies (β-thalassaemia major) has severe anaemia from early childhood and needs regular transfusions. It is common in India, around the Mediterranean, the Middle East and South-East Asia.'
			],
			callout: {
				kind: 'tip',
				text: 'A simple blood test can show whether someone is a carrier. Many couples take it before marriage or pregnancy.'
			},
			changes: ['− the table', '+ α and β chain amounts: typical and β-thalassaemia major'],
			metrics: { kind: 'gene (Mendelian)', pattern: 'autosomal recessive' },
			scene: { entities: globinBars(true) }
		},
		{
			short: 'Other single genes',
			chapter: 'explore',
			title: 'More single-gene (Mendelian) disorders',
			body: [
				'A disorder caused by one gene follows Mendel’s rules, so it is called a <b>Mendelian disorder</b>. In <b>phenylketonuria (PKU)</b>, an enzyme that breaks down the amino acid phenylalanine is missing; it builds up and harms the developing brain.',
				'A heel-prick test a few days after birth finds PKU, and a special diet low in phenylalanine, started early, lets children develop well. A genetic condition is not always a fixed fate.'
			],
			changes: ['− the bars', '+ a table of Mendelian disorders and their patterns'],
			metrics: { kind: 'gene (Mendelian)', pattern: 'varies' },
			scene: { entities: mendelianTable() }
		},
		{
			short: 'Non-disjunction',
			chapter: 'derive',
			title: 'When a whole chromosome goes astray',
			body: [
				'Some disorders come not from a changed gene but from a <b>wrong number of chromosomes</b>. When eggs or sperm form, each pair should separate so each gamete gets one copy.',
				'Sometimes a pair fails to separate: <b>non-disjunction</b>. One gamete gets both copies and another gets none. After fertilisation the embryo has three copies (a <b>trisomy</b>, 47 chromosomes) or one (a <b>monosomy</b>, 45).'
			],
			changes: ['− the table', '+ typical meiosis and non-disjunction side by side'],
			metrics: { kind: 'chromosomal', pattern: 'not inherited as a pattern' },
			scene: { entities: nondisjunction() }
		},
		{
			short: 'Down syndrome',
			chapter: 'explore',
			title: 'Down syndrome: trisomy 21',
			body: [
				'A person with <b>Down syndrome</b> has three copies of chromosome 21. It brings some degree of learning disability, which varies widely, typical facial features, and a higher chance of heart differences at birth. With good support, many adults with Down syndrome work, live semi-independently and live into their sixties.',
				'The chance rises with the mother’s age: about 1 in 1,400 births at 25, 1 in 350 at 35, and 1 in 85 at 40. Even so, many babies with Down syndrome are born to mothers under 35, because far more babies are born to them.'
			],
			changes: ['− the meiosis cells', '+ a trisomy 21 karyotype', '+ chance by mother’s age'],
			metrics: { kind: 'chromosomal', pattern: 'trisomy 21' },
			scene: { entities: downScene() }
		},
		{
			short: 'Turner, Klinefelter',
			chapter: 'explore',
			title: 'Missing or extra sex chromosomes',
			body: [
				'Non-disjunction can also affect X and Y. In <b>Turner syndrome</b> a girl has one X and no second sex chromosome (45,X). She is usually short and her ovaries do not fully develop, so she is usually infertile; intelligence is usually typical.',
				'In <b>Klinefelter syndrome</b> a boy has an extra X (47,XXY). He develops as male, often tall, with small testes, and is usually infertile; some develop breast tissue. Many are diagnosed only as adults, when they seek help to have children.'
			],
			changes: ['− the karyotype and bars', '+ table: Turner and Klinefelter'],
			metrics: { kind: 'chromosomal', pattern: '45,X or 47,XXY' },
			scene: { entities: sexChromosomes() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Mendelian disorders</b> come from one gene: sickle-cell anaemia (Glu → Val at position 6 of β-globin), thalassaemia (too little globin), PKU, cystic fibrosis, haemophilia.</li><li>Sickle-cell carriers are partly protected from severe malaria: <b>heterozygote advantage</b> keeps the allele common.</li><li><b>Chromosomal disorders</b> come from non-disjunction: Down syndrome (trisomy 21), Turner (45,X), Klinefelter (47,XXY).</li><li>The chance of trisomy 21 rises with the mother’s age.</li><li>Exam terms: point mutation, qualitative and quantitative defect, aneuploidy (a wrong chromosome number), trisomy, monosomy, non-disjunction.</li></ul>',
				'So what: carrier tests for sickle cell and thalassaemia, and newborn screening for PKU, let families plan and treat early.'
			],
			callout: {
				kind: 'next',
				text: 'Next: height and skin colour are not one-gene traits. How do many genes and the environment add up?'
			},
			changes: ['− the table', '+ two summary cards'],
			metrics: { kind: 'both kinds', pattern: 'varies' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Two people with sickle-cell trait plan a family. Which statement is right?',
			choices: [
				{ text: 'All their children will have sickle-cell disease' },
				{ text: 'Each child has a 1 in 4 chance of sickle-cell disease', correct: true },
				{ text: 'Their children cannot be affected, because the parents are well' },
				{ text: 'Only their sons can be affected' }
			],
			explain:
				'Both parents are carriers of an autosomal recessive allele, so each child independently has a 1 in 4 chance of two copies.'
		},
		{
			kind: 'choice',
			question: 'What is the key difference between sickle-cell anaemia and thalassaemia?',
			choices: [
				{
					text: 'Sickle cell changes the kind of β-globin; thalassaemia reduces the amount of globin made',
					correct: true
				},
				{ text: 'Sickle cell is inherited; thalassaemia is caught from mosquitoes' },
				{ text: 'Thalassaemia is X-linked; sickle cell is dominant' }
			],
			explain:
				'Sickle cell is a qualitative defect (an altered chain); thalassaemia is a quantitative one (too few chains).'
		},
		{
			kind: 'number',
			question: 'A baby has trisomy 21. How many chromosomes are in its body cells?',
			answer: 47,
			explain: 'Three copies of chromosome 21 instead of two: 46 + 1 = 47.'
		},
		{
			kind: 'choice',
			question: 'Why does a disease allele like the sickle allele stay common in malaria regions?',
			choices: [
				{ text: 'Malaria parasites create the allele' },
				{ text: 'People with two copies have more children' },
				{
					text: 'People with one copy survive severe malaria more often and pass it on',
					correct: true
				},
				{ text: 'Mosquitoes avoid people who carry it' }
			],
			explain:
				'Carriers are partly protected from severe malaria, so natural selection keeps the allele common: heterozygote advantage.'
		}
	]
};

export default lesson;
