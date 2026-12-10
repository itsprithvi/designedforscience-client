import type { Entity, Tone } from '@dfs/engine';
import { dna } from '@dfs/kit-bio-2d';
import { panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 10, `genetic-testing-and-genomes`.
 * Facts: any two people's DNA is about 99.9 % identical. DNA fingerprinting
 * (NCERT Class 12 ch. 5/6, Molecular Basis of Inheritance): repetitive DNA,
 * VNTRs (minisatellites); steps: isolate DNA, digest with restriction
 * enzymes, separate by gel electrophoresis, blot onto a membrane,
 * hybridise with a labelled VNTR probe, detect by autoradiography. Alec
 * Jeffreys, University of Leicester, 1984. First used in a 1985
 * immigration case; in 1986–88 the Pitchfork case: an innocent suspect
 * cleared, and the first murder conviction using DNA (1988). Modern
 * profiles copy short tandem repeats (STRs) by PCR. Identical twins share
 * a profile. Human Genome Project: began 1990, draft 2001, declared
 * complete 2003; about 3 billion base pairs (NCERT: 3164.7 million bp);
 * NCERT estimates about 30,000 genes; current count about 20,000
 * protein-coding genes; less than 2 % of the genome codes for proteins
 * (NCERT). Telomere-to-Telomere Consortium: first gapless sequence, 2022.
 * Gene therapy: 1990, a 4-year-old girl with adenosine deaminase (ADA)
 * deficiency; her lymphocytes received a working ADA gene via a
 * retroviral vector and were returned; repeated infusions were needed
 * (NCERT). A CRISPR-based therapy for sickle-cell disease was approved in
 * the UK (November 2023) and the USA (December 2023). India's PCPNDT Act
 * (1994, amended 2003) bans revealing the sex of a foetus.
 * The 1-in-10-per-marker calculation is an illustration, not a real rate.
 * Built here from generic shapes: the blood drop and hair, repeat blocks,
 * the gels, and the gene-therapy flow.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

// ── Pieces ──────────────────────────────────────────────────────────────────
/** A row of repeat blocks, each one copy of the repeat unit. */
function repeats(p: string, x: number, y: number, n: number, tone: Tone): Entities {
	const out: Entities = {
		[`${p}l`]: segment(x - 60, y, x, y, { width: 4, tone: 'muted' }),
		[`${p}r`]: segment(x + n * 34, y, x + n * 34 + 60, y, { width: 4, tone: 'muted' })
	};
	for (let i = 0; i < n; i++)
		out[`${p}${i}`] = rect(x + i * 34, y - 12, 32, 24, { tone, fill: 0.45, width: 1.5 });
	out[`${p}n`] = T(x + n * 34 + 90, y, `${n} copies`, 15, { anchor: 'start', tone });
	return out;
}

/** A gel: lanes with wells at the top and bands at given heights (0 top … 1 bottom). */
function gel(x0: number, lanes: [string, number[], Tone?][], w = 90): Entities {
	const top = 100;
	const h = 260;
	const out: Entities = {
		bg: rect(x0, top - 20, lanes.length * w + 20, h + 40, { tone: 'muted', fill: 0.12, width: 1.5 })
	};
	lanes.forEach(([name, ys, tone], i) => {
		const cx = x0 + 10 + i * w + w / 2;
		out[`w${i}`] = rect(cx - 25, top - 10, 50, 10, { tone: 'ink', fill: 0.6, width: 1 });
		out[`n${i}`] = T(cx, top + h + 45, name, 15);
		ys.forEach((y, j) => {
			out[`b${i}_${j}`] = rect(cx - 25, top + 10 + y * (h - 20), 50, 9, {
				tone: tone ?? 'unknown',
				fill: 0.85,
				width: 0
			});
		});
	});
	return out;
}

function box(
	id: string,
	x: number,
	y: number,
	w: number,
	lines: string[],
	tone: Tone = 'ink'
): Entities {
	return {
		[id]: rect(x, y, w, 30 + lines.length * 22, { tone, fill: 0.06, width: 1.8 }),
		...Object.fromEntries(
			lines.map((l, i) => [`${id}t${i}`, T(x + w / 2, y + 26 + i * 22, l, 15, { bold: i === 0 })])
		)
	};
}

// ── Scenes ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		drop: polygon(
			[200, 120, 230, 180, 238, 210, 230, 240, 200, 255, 170, 240, 162, 210, 170, 180],
			{
				tone: 'error',
				fill: 0.6,
				width: 2
			}
		),
		dropL: T(200, 290, 'a drop of blood', 16),
		hair: polygon([360, 110, 368, 160, 372, 220, 368, 240], {
			open: true,
			width: 2.5,
			tone: 'ink'
		}),
		root: polygon([368, 240, 376, 252, 368, 264, 360, 252], {
			tone: 'given',
			fill: 0.7,
			width: 1.5
		}),
		hairL: T(382, 290, 'a hair, with its root', 16),
		a: arrow(440, 190, 520, 190, 'muted'),
		q: T(630, 170, 'one person', 20, { tone: 'unknown' }),
		q2: T(630, 205, 'out of a billion?', 20, { tone: 'unknown' }),
		n: T(400, 360, 'How can so little DNA point to one person?', 18)
	};
}

function stretch(): Entities {
	return {
		t: T(400, 60, 'The same place on a chromosome, in two people', 17),
		a: T(90, 140, 'Person 1', 16, { anchor: 'start', tone: 'error' }),
		...repeats('a1', 240, 140, 5, 'error'),
		...repeats('a2', 240, 190, 8, 'error'),
		b: T(90, 270, 'Person 2', 16, { anchor: 'start', tone: 'blue' }),
		...repeats('b1', 240, 270, 6, 'blue'),
		...repeats('b2', 240, 320, 6, 'blue'),
		unit: T(400, 390, 'one block = a short repeated sequence, e.g. GATA', 15, { bold: false })
	};
}

function method(): Entities {
	return {
		p: panel(
			60,
			70,
			420,
			[
				'1. Take DNA from the cells',
				'2. Cut it with restriction enzymes',
				'3. Sort fragments by size (gel electrophoresis)',
				'4. Blot them onto a membrane',
				'5. Add a labelled probe for the repeat',
				'6. Make the probe show up on film'
			],
			{ title: 'Jeffreys’ method (NCERT)', size: 16 }
		),
		h: T(630, 110, 'Leicester, 1984', 17, { tone: 'accent' }),
		h2: T(630, 150, 'Today: copy the repeats', 15, { bold: false }),
		h3: T(630, 175, 'with PCR from tiny samples', 15, { bold: false })
	};
}

function crime(): Entities {
	return {
		...gel(150, [
			['scene', [0.15, 0.42, 0.6, 0.83], 'accent'],
			['suspect 1', [0.25, 0.42, 0.7, 0.9]],
			['suspect 2', [0.15, 0.42, 0.6, 0.83]]
		]),
		big: T(560, 120, 'longer pieces', 15, { anchor: 'start', bold: false }),
		ar: arrow(540, 140, 540, 330, 'muted'),
		small: T(560, 322, 'shorter pieces', 15, { anchor: 'start', bold: false }),
		small2: T(560, 344, 'travel further', 15, { anchor: 'start', bold: false }),
		m: T(560, 230, 'suspect 2 matches', 17, { anchor: 'start', tone: 'accent' })
	};
}

function paternity(): Entities {
	return {
		...gel(
			150,
			[
				['mother', [0.2, 0.55], 'error'],
				['child', [0.2, 0.38], 'unknown'],
				['man A', [0.38, 0.8], 'blue'],
				['man B', [0.3, 0.65], 'blue']
			],
			80
		),
		q1: T(560, 150, 'each child band', 15, { anchor: 'start', bold: false }),
		q2: T(560, 175, 'comes from a parent', 15, { anchor: 'start', bold: false }),
		q3: T(560, 230, 'man A shares the', 15, { anchor: 'start', tone: 'accent' }),
		q4: T(560, 255, 'child’s other band', 15, { anchor: 'start', tone: 'accent' })
	};
}

function odds(): Entities {
	return {
		p: panel(
			110,
			80,
			580,
			[
				'Suppose a stranger matches one marker 1 time in 10',
				'Two markers: 1 in 100',
				'13 markers: 1 in $10^{13}$, ten million million',
				'Real labs: about 20 markers; chance match far below 1 in a billion'
			],
			{ title: 'Why many markers (an illustration)', size: 16, highlight: 2 }
		),
		w: T(400, 330, 'Identical twins share one DNA profile.', 18, { tone: 'accent' })
	};
}

function genome(): Entities {
	return {
		d: dna(400, 110, 'ATGCCGTAATGC', { form: 'helix' }),
		t: table(
			100,
			200,
			[
				['Human Genome Project', ''],
				['Started / draft / declared done', '1990 / 2001 / 2003'],
				['Size', 'about 3 billion base pairs'],
				['Protein-coding genes', 'about 20,000 (NCERT: about 30,000)'],
				['Codes for protein', 'less than 2 %'],
				['First gapless sequence', '2022']
			],
			{ colW: [280, 320], rowH: 36, header: true, size: 15 }
		)
	};
}

function tests(): Entities {
	return {
		t: table(
			40,
			70,
			[
				['Test', 'When', 'What it shows'],
				['Newborn screening', 'a few days after birth', 'e.g. PKU, so diet starts early'],
				['Carrier test', 'before marriage or pregnancy', 'e.g. thalassaemia trait'],
				['Prenatal screening', 'pregnancy (blood, ultrasound)', 'a chance, not a diagnosis'],
				['Prenatal diagnosis', 'pregnancy (amniocentesis, CVS)', 'the baby’s chromosomes or genes']
			],
			{ colW: [190, 260, 270], rowH: 50, header: true, size: 15 }
		),
		n: T(400, 360, 'In India it is illegal to reveal the sex of a foetus (PCPNDT Act).', 16, {
			tone: 'accent'
		})
	};
}

function therapy(): Entities {
	return {
		...box('s1', 40, 120, 150, ['Child', 'ADA deficiency']),
		a1: arrow(195, 150, 240, 150, 'muted'),
		...box('s2', 245, 120, 150, ['White cells', 'taken from blood']),
		a2: arrow(400, 150, 445, 150, 'muted'),
		...box('s3', 450, 120, 150, ['Working ADA gene', 'added by a virus'], 'accent'),
		a3: arrow(605, 150, 645, 150, 'muted'),
		...box('s4', 650, 120, 120, ['Cells put', 'back']),
		y: T(400, 60, 'First gene therapy, 1990', 18),
		n: T(400, 270, 'The cells did not last for ever: the treatment had to be repeated.', 16, {
			bold: false
		}),
		n2: T(400, 320, '2023: first approved CRISPR-based therapy, for sickle-cell disease', 16, {
			tone: 'accent'
		})
	};
}

function ethics(): Entities {
	return {
		p: panel(
			130,
			70,
			540,
			[
				'Who may see my DNA results?',
				'My relatives share my DNA: does my test reveal theirs?',
				'Could an insurer or employer use them?',
				'Did I truly consent, and can I withdraw?',
				'What if the result is uncertain?'
			],
			{ title: 'Questions to ask before any DNA test', size: 16 }
		)
	};
}

function recapScene(): Entities {
	return {
		...gel(
			80,
			[
				['scene', [0.15, 0.42, 0.6, 0.83], 'accent'],
				['suspect', [0.15, 0.42, 0.6, 0.83]]
			],
			80
		),
		card: panel(
			300,
			90,
			470,
			[
				'Repeats vary in number: a DNA fingerprint',
				'Genome: about 3 billion base pairs',
				'About 20,000 protein-coding genes',
				'Tests: newborn, carrier, prenatal',
				'Gene therapy: first in 1990 (ADA)'
			],
			{
				title: 'Remember',
				size: 16
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'genetic-testing-and-genomes',
	title: 'DNA fingerprints, genetic tests and the human genome',
	summary:
		'How repeated stretches of DNA identify one person, what the Human Genome Project found, the genetic tests families meet, the first gene therapy, and the questions worth asking.',
	level: 'advanced',
	minutes: 11,
	version: 1,
	requires: ['genetic-disorders'],
	metrics: [
		{ key: 'same', label: 'DNA shared by any two people' },
		{ key: 'bp', label: 'Genome size' }
	],
	goals: [
		{ text: 'Explain why repeat sequences differ between people', step: 2 },
		{ text: 'Describe the steps of DNA fingerprinting and read a gel', step: 4 },
		{ text: 'State the main findings of the Human Genome Project', step: 7 },
		{ text: 'Describe genetic testing and gene therapy, and the questions they raise', step: 9 }
	],
	steps: [
		{
			short: 'One in a billion',
			chapter: 'problem',
			title: 'A drop of blood names one person',
			body: [
				'From a drop of blood, or a single hair pulled out with its root, a forensic lab can produce a pattern that almost certainly belongs to only one person on Earth.',
				'Yet any two people’s DNA is about <b>99.9 % identical</b>. Where are the differences that make you unique, and how are they read?'
			],
			changes: ['+ a blood drop and a hair', '+ the question'],
			metrics: { same: '99.9 %', bp: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Repeats',
			chapter: 'explore',
			title: 'Stutters in the DNA',
			body: [
				'DNA is a long chain of four bases; its full structure is taught in Botany. Scattered through it are short sequences <b>repeated head to tail</b>, like a stutter: GATA GATA GATA…',
				'The <b>number of repeats</b> at each place varies a lot between people, and you inherit one copy from each parent. Longer repeat units are called <b>VNTRs</b> (variable number tandem repeats); short ones, a few bases long, are <b>STRs</b> (short tandem repeats).'
			],
			changes: [
				'− blood and hair',
				'+ the same stretch in two people, with different repeat counts'
			],
			metrics: { same: '99.9 %', bp: '?' },
			scene: { entities: stretch() }
		},
		{
			short: 'Jeffreys, 1984',
			chapter: 'prove',
			title: 'A pattern found by accident',
			body: [
				'In 1984 <b>Alec Jeffreys</b> at the University of Leicester was studying repeats in DNA. Looking at an X-ray film of the bands, he saw that each person’s pattern differed, while relatives shared parts of it.',
				'Within a few years it had settled an immigration dispute and, in 1986–88, solved a double murder: it cleared an innocent suspect and convicted the real culprit, the first murder conviction using DNA.'
			],
			changes: ['− the repeats', '+ the six steps of DNA fingerprinting'],
			metrics: { same: '99.9 %', bp: '?' },
			scene: { entities: method() }
		},
		{
			short: 'Read the gel',
			chapter: 'technique',
			title: 'Matching a crime-scene sample',
			body: [
				'In <b>gel electrophoresis</b>, DNA fragments are pulled through a jelly by an electric current. Short pieces slip through faster and travel further, so fragments of different lengths form separate <b>bands</b>.',
				'Compare the lanes. Suspect 1’s bands differ from the scene sample; suspect 2’s bands line up at every position. The sample could have come from suspect 2, and very likely from no one else.'
			],
			changes: ['− the steps', '+ a gel: scene sample and two suspects'],
			metrics: { same: '99.9 %', bp: '?' },
			scene: { entities: crime() }
		},
		{
			short: 'Who is the father?',
			chapter: 'technique',
			title: 'Half from each parent',
			body: [
				'A child inherits one copy of each repeat from the mother and one from the father. So <b>every band in the child’s lane must match a band in the mother’s or the father’s</b>.',
				'Here one child band matches the mother. The other must come from the father: man A has it, man B does not. Real tests check many such places at once.'
			],
			changes: ['~ the gel: mother, child and two men'],
			metrics: { same: '99.9 %', bp: '?' },
			scene: { entities: paternity() }
		},
		{
			short: 'Why it is reliable',
			chapter: 'derive',
			title: 'Many markers multiply the certainty',
			body: [
				'One marker alone is shared by many people. But the chances multiply: if each of 13 independent markers matched a stranger only 1 time in 10, all 13 would match about 1 time in $10^{13}$.',
				'Real forensic profiles today check about 20 STR markers, so a chance match with an unrelated person is far rarer than one in a billion.'
			],
			callout: {
				kind: 'warn',
				text: 'Identical twins come from one fertilised egg, so they share the same DNA profile. DNA also shows that someone’s cells were there, not how or when.'
			},
			changes: ['− the gel', '+ the multiplication, as an illustration'],
			metrics: { same: '99.9 %', bp: '?' },
			scene: { entities: odds() }
		},
		{
			short: 'The whole genome',
			chapter: 'explore',
			title: 'Reading all 3 billion letters',
			body: [
				'The <b>Human Genome Project</b>, begun in 1990, published a draft of the human DNA sequence in 2001 and declared it complete in 2003. The genome has about <b>3 billion base pairs</b>.',
				'NCERT gives an early estimate of about 30,000 genes; the current count is about <b>20,000 protein-coding genes</b>, in less than 2 % of the DNA. The last stubborn gaps were only filled in 2022 (the Y chromosome in 2023).'
			],
			changes: ['− the calculation', '+ a DNA helix', '+ the project’s key numbers'],
			metrics: { same: '99.9 %', bp: 'about 3 billion' },
			scene: { entities: genome() }
		},
		{
			short: 'Tests families meet',
			chapter: 'explore',
			title: 'Genetic tests in everyday medicine',
			body: [
				'A heel-prick test a few days after birth screens for conditions like PKU. <b>Carrier tests</b> before marriage or pregnancy find thalassaemia or sickle-cell trait. In pregnancy, screening gives a chance; a <b>diagnostic</b> test such as amniocentesis examines the baby’s own cells.',
				'That last one answers the very first question of this module: a karyotype from a few cells shows an extra chromosome 21.'
			],
			callout: {
				kind: 'warn',
				text: 'India’s PCPNDT Act forbids using these tests to tell parents the sex of a foetus, to prevent sex-selective abortion.'
			},
			changes: ['− the genome', '+ a table of common tests'],
			metrics: { same: '99.9 %', bp: 'about 3 billion' },
			scene: { entities: tests() }
		},
		{
			short: 'Gene therapy',
			chapter: 'insight',
			title: 'Repairing a gene',
			body: [
				'In 1990 a 4-year-old girl with <b>ADA deficiency</b>, a rare inherited immune disorder, became the first gene-therapy patient. Doctors took her white blood cells, added a working ADA gene using a harmless virus as a carrier, and returned the cells.',
				'Those cells did not last for ever, so the treatment had to be repeated. In 2023 the first therapy based on CRISPR gene editing was approved, for <b>sickle-cell disease</b>.'
			],
			changes: ['− the table', '+ the gene-therapy steps', '+ the 2023 milestone'],
			metrics: { same: '99.9 %', bp: 'about 3 billion' },
			scene: { entities: therapy() }
		},
		{
			short: 'Whose DNA is it?',
			chapter: 'insight',
			title: 'Questions worth asking',
			body: [
				'Your DNA is shared in part with your parents, siblings and children, so a test on you can reveal something about them. Results can be uncertain, and some cannot be un-known.',
				'Before any test, medical or from a company by post, it is fair to ask who will see the results, how they will be stored, and what you will do with the answer.'
			],
			changes: ['− the therapy steps', '+ five questions'],
			metrics: { same: '99.9 %', bp: 'about 3 billion' },
			scene: { entities: ethics() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>People’s DNA is about 99.9 % alike; the <b>number of repeats</b> (VNTRs, STRs) at many places differs.</li><li><b>DNA fingerprinting</b> (Jeffreys, 1984): cut, sort by <b>gel electrophoresis</b>, probe; today PCR copies STRs from tiny samples.</li><li>Every band in a child comes from the mother or the father.</li><li><b>Human Genome Project</b>: about 3 billion base pairs, about 20,000 protein-coding genes, under 2 % coding.</li><li>Newborn, carrier and prenatal tests; <b>gene therapy</b> since 1990 (ADA deficiency).</li><li>Exam terms: VNTR, probe, electrophoresis, hybridisation, gene therapy.</li></ul>',
				'So what: DNA evidence, a newborn’s heel prick and a carrier test all come from the same idea; it is worth knowing what each can and cannot tell you.'
			],
			callout: {
				kind: 'next',
				text: 'Next module: evolution, and how DNA comparisons reveal the family tree of all animals.'
			},
			changes: ['− the questions', '+ a matching gel and a summary card'],
			metrics: { same: '99.9 %', bp: 'about 3 billion' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Two people’s DNA profiles match at every marker tested. Which explanation is most likely if they are different people?',
			choices: [
				{ text: 'They are siblings born a year apart' },
				{ text: 'They are identical twins', correct: true },
				{ text: 'They have the same blood group' },
				{ text: 'They eat the same food' }
			],
			explain:
				'Identical twins come from one fertilised egg and share the same DNA; ordinary siblings share only part of it.'
		},
		{
			kind: 'choice',
			question: 'In a gel, which DNA fragments travel furthest from the wells?',
			choices: [
				{ text: 'The longest ones' },
				{ text: 'The shortest ones', correct: true },
				{ text: 'All travel the same distance' }
			],
			explain:
				'Short fragments slip through the gel’s mesh more easily, so they move further in the same time.'
		},
		{
			kind: 'choice',
			question:
				'A child’s profile has a band that is in neither the mother’s nor a man’s lane. What does it suggest?',
			choices: [
				{ text: 'The man is very likely not the biological father', correct: true },
				{ text: 'The child is a clone of the mother' },
				{ text: 'The band came from the child’s diet' }
			],
			explain:
				'Each band in a child comes from one parent; one the mother lacks must come from the biological father.'
		},
		{
			kind: 'number',
			question:
				'About how many protein-coding genes does the human genome have, according to current counts?',
			answer: 20000,
			tolerance: 2000,
			explain:
				'The current count is about 20,000; early estimates, such as the 30,000 in NCERT, were higher.'
		}
	]
};

export default lesson;
