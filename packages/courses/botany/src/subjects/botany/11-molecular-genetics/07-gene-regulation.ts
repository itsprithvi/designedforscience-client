import type { Entity, Tone } from '@dfs/engine';
import { cell, lifeCycle, seed } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 11, gene-regulation.
 * Facts (NCERT Class 12 "Molecular Basis of Inheritance" 6.8; Campbell
 * ch. 18; Raven): cells express only some genes. Lac operon in E. coli
 * (Jacob and Monod, 1961; Nobel 1965 with Lwoff): regulator gene i makes
 * the repressor; promoter p; operator o; structural genes z
 * (β-galactosidase: lactose → glucose + galactose), y (permease, lets
 * lactose in), a (transacetylase); one mRNA for all three (polycistronic).
 * No lactose: repressor binds the operator and blocks RNA polymerase.
 * Lactose present: the inducer (allolactose, made from lactose; NCERT says
 * lactose) binds the repressor, which lets go. Negative, inducible control;
 * glucose also keeps the operon low (CAP–cAMP, mentioned only). i-gene
 * mutants made the enzymes all the time (constitutive), evidence for a
 * repressor. Eukaryotes regulate at chromatin, transcription (transcription
 * factors), processing (alternative splicing), mRNA transport and lifetime,
 * translation, protein. Dark-grown (etiolated) seedlings are pale and
 * spindly; light, sensed partly by phytochrome, switches on photosynthesis
 * genes. Totipotency: F. C. Steward (1958) grew whole carrot plants from
 * single cells from the root's phloem tissue.
 * Built from generic shapes: the operon map, repressor, RNA polymerase,
 * lactose, enzymes.
 */

type Entities = Record<string, Entity>;

// ── Step 1 ──────────────────────────────────────────────────────────────────
function twoCells(): Entities {
	return {
		l: cell(200, 200, 'plant', { s: 0.75, detail: 'simple', highlight: 'nucleus' }),
		r: cell(600, 200, 'plant', {
			s: 0.75,
			detail: 'simple',
			hide: ['chloroplasts'],
			highlight: 'nucleus'
		}),
		lT: text(200, 70, 'mango leaf cell', { size: 18, tone: 'result' }),
		rT: text(600, 70, 'mango root cell', { size: 18, tone: 'muted' }),
		s: text(400, 330, 'same DNA in both nuclei', { size: 18, tone: 'unknown' }),
		q: text(400, 375, 'So why are they so different?', { size: 18 }),
		qq: text(400, 415, '?', { size: 28, tone: 'unknown' })
	};
}

// ── Step 2 ──────────────────────────────────────────────────────────────────
function onOff(): Entities {
	return {
		tab: table(
			60,
			70,
			[
				['Gene for', 'Leaf cell', 'Root cell'],
				['proteins that hold chlorophyll', 'ON', 'off'],
				['enzymes of respiration', 'ON', 'ON'],
				['root-hair growth (root surface)', 'off', 'ON'],
				['every other gene', 'kept, mostly silent', 'kept, mostly silent']
			],
			{ colW: [300, 190, 190], rowH: 50, size: 16 }
		),
		n: text(400, 365, 'a gene that is used is expressed: its RNA and protein are made', {
			size: 16,
			bold: false
		}),
		n2: text(400, 400, 'different genes switched on = different cells', {
			size: 17,
			tone: 'accent'
		})
	};
}

// ── Steps 3–7: the lac operon ───────────────────────────────────────────────
const Y = 220;
type Lac = {
	full: boolean;
	repressor: 'none' | 'on' | 'off';
	lactose: boolean;
	mrna: boolean;
	enzymes: boolean;
	broken?: boolean;
};

function box(id: string, x0: number, x1: number, label: string, tone: Tone): Entities {
	return {
		[id]: polygon([x0, Y - 18, x1, Y - 18, x1, Y + 18, x0, Y + 18], { tone, fill: 0.35 }),
		[`${id}T`]: text((x0 + x1) / 2, Y, label, { size: 16 })
	};
}

function operon(s: Lac): Entities {
	const out: Entities = {
		bar: segment(30, Y, 770, Y, { tone: 'unknown', width: 6 }),
		...box('z', 310, 480, 'z', 'unknown'),
		...box('y', 480, 600, 'y', 'unknown'),
		...box('a', 600, 720, 'a', 'unknown'),
		zL: text(515, 270, 'genes for three lactose enzymes', { size: 14, tone: 'unknown' })
	};
	if (!s.full) {
		out.l1 = circle(120, 110, 9, { tone: 'given', filled: true });
		out.l2 = circle(160, 130, 9, { tone: 'given', filled: true });
		out.l3 = circle(200, 105, 9, { tone: 'given', filled: true });
		out.lT = text(160, 70, 'lactose (milk sugar)', { size: 15, tone: 'given' });
		out.q = text(400, 360, 'how are these genes switched on only when lactose is there?', {
			size: 16
		});
		out.qq = text(400, 400, '?', { size: 26, tone: 'unknown' });
		return out;
	}
	Object.assign(
		out,
		box('i', 50, 130, 'i', 'blue'),
		box('p', 190, 250, 'p', 'error'),
		box('o', 250, 310, 'o', 'teal')
	);
	out.iL = text(90, 270, 'regulator', { size: 14, tone: 'blue' });
	out.pL = text(220, 270, 'promoter', { size: 14, tone: 'error' });
	out.oL = text(290, 300, 'operator', { size: 14, tone: 'teal' });
	out.zL = text(515, 270, 'structural genes z, y, a', { size: 14, tone: 'unknown' });
	if (s.broken) {
		out.x1 = segment(50, Y - 30, 130, Y + 30, { tone: 'error', width: 4 });
		out.x2 = segment(50, Y + 30, 130, Y - 30, { tone: 'error', width: 4 });
		out.brT = text(108, 150, 'i broken: no repressor', { size: 15, tone: 'error' });
	}
	const rx = 280;
	if (s.repressor !== 'none') {
		const ry = s.repressor === 'on' ? 170 : 105;
		out.rep = polygon(
			s.repressor === 'on'
				? [rx - 36, ry - 22, rx + 36, ry - 22, rx + 26, ry + 28, rx - 26, ry + 28]
				: [rx - 36, ry - 24, rx + 36, ry - 18, rx + 30, ry + 20, rx - 30, ry + 26],
			{ tone: 'blue', fill: 0.45 }
		);
		out.repT = text(rx + 120, ry - 30, 'repressor', { size: 15, tone: 'blue' });
		out.iArr = segment(90, Y - 22, rx - 42, ry, {
			tone: 'blue',
			width: 2,
			dashed: true,
			arrow: 'end'
		});
		if (s.lactose) {
			out.lac = polygon(
				[
					rx - 8,
					ry + 34,
					rx + 8,
					ry + 34,
					rx + 14,
					ry + 44,
					rx + 8,
					ry + 54,
					rx - 8,
					ry + 54,
					rx - 14,
					ry + 44
				],
				{
					tone: 'given',
					fill: 0.6
				}
			);
			out.lacT = text(rx - 110, ry + 44, 'lactose', { size: 15, tone: 'given' });
		}
	}
	if (s.lactose) {
		out.l1 = circle(650, 110, 9, { tone: 'given', filled: true });
		out.l2 = circle(690, 130, 9, { tone: 'given', filled: true });
		out.l3 = circle(720, 100, 9, { tone: 'given', filled: true });
	}
	if (s.repressor !== 'none' || s.mrna) {
		out.pol = circle(s.mrna ? 330 : 190, Y - 46, 26, { tone: 'accent', filled: true });
		out.polT = text(s.mrna ? 450 : 190, s.mrna ? 150 : 60, 'RNA polymerase', {
			size: 15,
			tone: 'accent'
		});
	}
	if (s.mrna) {
		out.m = segment(315, 285, 715, 285, { tone: 'teal', width: 5, arrow: 'end' });
		out.mT = text(515, 310, 'one mRNA for all three genes', { size: 15, tone: 'teal' });
	} else if (s.repressor === 'on') {
		out.block = text(592, 150, 'blocked: no mRNA, no enzymes', { size: 16, tone: 'error' });
	}
	if (s.enzymes) {
		const names = [
			'β-galactosidase: splits lactose',
			'permease: lets lactose in',
			'transacetylase'
		];
		names.forEach((n, i) => {
			out[`e${i}`] = circle(60 + i * 260, 370, 14, { tone: 'unknown', filled: true });
			out[`e${i}T`] = text(80 + i * 260, 370, n, { size: 14, anchor: 'start' });
		});
	}
	return out;
}

// ── Step 8: many control points ─────────────────────────────────────────────
function controls(): Entities {
	return {
		lc: lifeCycle(
			400,
			170,
			['DNA packing', 'transcription', 'RNA editing', 'mRNA lifetime', 'translation'],
			{ layout: 'row', rx: 320, closed: false }
		),
		info: panel(
			140,
			250,
			520,
			[
				'Plant cells can turn a gene up or down',
				'at any of these steps; most control',
				'is at transcription, by proteins',
				'called transcription factors'
			],
			{
				size: 16,
				lineH: 32
			}
		)
	};
}

// ── Step 9: seedlings in dark and light ─────────────────────────────────────
function seedlings(): Entities {
	return {
		d: { ...seed(220, 200, 'dicot', { stage: 3, s: 0.8 }), alpha: 0.35 },
		l: seed(580, 200, 'dicot', { stage: 3, s: 0.8 }),
		dT: text(220, 40, 'grown in the dark', { size: 17, tone: 'muted' }),
		lT: text(580, 40, 'after a day or two of light', { size: 17, tone: 'result' }),
		n: text(
			400,
			420,
			'light switches on genes for chlorophyll-holding proteins and other photosynthesis parts',
			{
				size: 15,
				bold: false
			}
		)
	};
}

// ── Step 10: every cell keeps every gene ────────────────────────────────────
function totipotent(): Entities {
	return {
		lc: lifeCycle(
			400,
			180,
			['one carrot cell', 'a clump of cells', 'shoots and roots', 'a whole plant'],
			{
				layout: 'row',
				rx: 300,
				closed: false
			}
		),
		who: text(400, 280, 'F. C. Steward, 1958: whole carrot plants from single cells', {
			size: 16,
			tone: 'unknown'
		}),
		n: text(400, 330, 'the cell still had every gene needed for every part', {
			size: 16,
			bold: false
		}),
		n2: text(400, 370, 'the same reason a cutting of tulsi or rose can root', {
			size: 16,
			bold: false
		})
	};
}

function recap(): Entities {
	return operon({ full: true, repressor: 'off', lactose: true, mrna: true, enzymes: true });
}

const lesson: LessonInput = {
	id: 'gene-regulation',
	title: 'Switching genes on and off',
	summary:
		'Every cell in a mango tree has the same DNA, yet a leaf cell is not a root cell. See how a bacterium switches genes on only when it needs them, and how plants do it too.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['translation'],
	metrics: [
		{ key: 'lactose', label: 'Lactose' },
		{ key: 'genes', label: 'Lactose genes' }
	],
	goals: [
		{ text: 'Explain why cells with the same DNA differ', step: 2 },
		{ text: 'Name the parts of the lac operon', step: 4 },
		{ text: 'Explain how lactose switches the operon on', step: 6 },
		{ text: 'Explain totipotency', step: 10 }
	],
	steps: [
		{
			short: 'Same DNA',
			chapter: 'problem',
			title: 'Same genes, different cells',
			body: [
				'A cell in a mango leaf is packed with chloroplasts. A cell in its root has none, and does quite different work.',
				'Yet both grew from the same fertilised egg, and both nuclei hold the same DNA, gene for gene. So why are they different?'
			],
			changes: ['+ a leaf cell and a root cell, nuclei highlighted', '+ the question'],
			metrics: { lactose: '?', genes: '?' },
			scene: { entities: twoCells() }
		},
		{
			short: 'On and off',
			chapter: 'explore',
			title: 'Cells use only some of their genes',
			body: [
				'Each cell uses, or <b>expresses</b>, only some of its genes: it makes RNA and protein from them. Genes for chlorophyll-holding proteins are on in leaf cells and off in root cells.',
				'Genes every cell needs, like those for respiration, are on almost everywhere. What makes a cell a leaf cell is <b>which genes are switched on</b>, not which genes it has.'
			],
			changes: ['− cells', '+ table of genes on and off'],
			metrics: { lactose: '?', genes: '?' },
			scene: { entities: onOff() }
		},
		{
			short: 'A bacterium',
			chapter: 'explore',
			title: 'A simpler case: a bacterium and milk sugar',
			body: [
				'The first switch to be understood was in <i>E. coli</i>. It can feed on <b>lactose</b>, milk sugar, but needs three enzymes to do it. Making them costs energy.',
				'When there is no lactose, it hardly makes them. Add lactose and it starts making them within minutes. In 1961 François Jacob and Jacques Monod explained how.'
			],
			changes: ['− table', '+ the three lactose genes on the bacterium’s DNA', '+ lactose'],
			metrics: { lactose: '?', genes: '?' },
			scene: {
				entities: operon({
					full: false,
					repressor: 'none',
					lactose: false,
					mrna: false,
					enzymes: false
				})
			}
		},
		{
			short: 'The lac operon',
			chapter: 'explore',
			title: 'Genes in a team: the operon',
			body: [
				'The three genes, <b>z</b>, <b>y</b> and <b>a</b>, sit side by side and are copied into one mRNA. Before them are a <b>promoter</b> (p), where RNA polymerase binds, and an <b>operator</b> (o), the switch.',
				'A separate <b>regulator gene</b> (i) makes a protein called the <b>repressor</b>. The whole unit is the <b>lac operon</b>.'
			],
			changes: ['− lactose', '+ regulator gene, promoter and operator', '+ labels'],
			metrics: { lactose: '?', genes: '?' },
			scene: {
				entities: operon({
					full: true,
					repressor: 'none',
					lactose: false,
					mrna: false,
					enzymes: false
				})
			}
		},
		{
			short: 'No lactose',
			chapter: 'explore',
			title: 'No lactose: the switch is off',
			body: [
				'The regulator gene is always on, so repressor is always being made. With no lactose about, the repressor sits on the <b>operator</b>.',
				'There it blocks RNA polymerase from moving along the genes. No mRNA, no enzymes, no wasted energy.'
			],
			changes: ['+ repressor bound to the operator', '+ RNA polymerase stuck at the promoter'],
			metrics: { lactose: 'absent', genes: 'off' },
			scene: {
				entities: operon({
					full: true,
					repressor: 'on',
					lactose: false,
					mrna: false,
					enzymes: false
				})
			}
		},
		{
			short: 'Lactose arrives',
			chapter: 'insight',
			title: 'Lactose arrives: the switch flips',
			body: [
				'Lactose (strictly, a slightly altered form of it made inside the cell) binds to the repressor and changes its shape. The repressor lets go of the operator.',
				'RNA polymerase now runs through z, y and a, and the three enzymes are made. Lactose is the <b>inducer</b>: it switches on the genes needed to use it. When the lactose is used up, the repressor binds again.'
			],
			callout: {
				kind: 'concept',
				text: 'The real switch has a second input: if glucose, an easier food, is present, the operon stays low even with lactose. Exams at this level usually ask only about the repressor.'
			},
			changes: [
				'+ lactose binds the repressor',
				'~ repressor lifts off',
				'+ one mRNA, three enzymes'
			],
			metrics: { lactose: 'present', genes: 'on' },
			scene: {
				entities: operon({ full: true, repressor: 'off', lactose: true, mrna: true, enzymes: true })
			}
		},
		{
			short: 'Broken switches',
			chapter: 'prove',
			title: 'How Jacob and Monod knew',
			body: [
				'They studied mutant bacteria. Some, with a damaged <b>i</b> gene, made the lactose enzymes all the time, lactose or not. Their genes could no longer be switched off.',
				'That pointed to a product of the i gene that normally shuts the genes off: the repressor. Jacob and Monod shared the 1965 Nobel Prize with André Lwoff.'
			],
			callout: {
				kind: 'warn',
				text: 'A common slip: the inducer does not switch on the regulator gene or bind the DNA. It binds the repressor, and takes the repressor off the DNA.'
			},
			changes: ['~ regulator gene broken: no repressor, genes always on'],
			metrics: { lactose: 'absent', genes: 'on (mutant)' },
			scene: {
				entities: operon({
					full: true,
					repressor: 'none',
					lactose: false,
					mrna: true,
					enzymes: true,
					broken: true
				})
			}
		},
		{
			short: 'Plant switches',
			chapter: 'explore',
			title: 'Plants have many more switches',
			body: [
				'Plant and animal cells control genes at many steps: how tightly the DNA is packed, whether it is transcribed, how its RNA is edited, how long the mRNA lasts, and how often it is translated.',
				'Most control happens at transcription, by proteins called <b>transcription factors</b> that bind near a gene and help or stop RNA polymerase.'
			],
			changes: ['− operon', '+ the steps where a gene can be controlled'],
			metrics: { lactose: '–', genes: 'many switches' },
			scene: { entities: controls() }
		},
		{
			short: 'Light switches',
			chapter: 'insight',
			title: 'Light switches genes on',
			body: [
				'Grow a bean seedling in the dark and it comes up pale, long and spindly. Its genes for chlorophyll-holding proteins and other photosynthesis parts are mostly off.',
				'Give it light and it turns green within a day or two. Light, sensed by pigments such as <b>phytochrome</b>, switches those genes on.'
			],
			changes: ['− list', '+ a seedling grown in the dark beside one in light'],
			metrics: { lactose: '–', genes: 'switched by light' },
			scene: { entities: seedlings() }
		},
		{
			short: 'Every gene kept',
			chapter: 'insight',
			title: 'Every cell keeps every gene',
			body: [
				'Back to the mango leaf and root. Their cells differ because they switch on different genes, but each keeps the full set.',
				'In 1958 F. C. Steward grew whole carrot plants from single carrot cells. A cell able to make a whole plant is <b>totipotent</b>. It is why cuttings root, and why biotechnologists can grow plants from a speck of leaf.'
			],
			changes: ['− seedlings', '+ one cell → clump → shoots and roots → whole plant'],
			metrics: { lactose: '–', genes: 'all kept' },
			scene: { entities: totipotent() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every cell has the same genes; cells differ in which genes are <b>expressed</b>.</li><li><b>Lac operon</b> (Jacob and Monod, 1961): regulator <b>i</b>, promoter <b>p</b>, operator <b>o</b>, structural genes <b>z, y, a</b>.</li><li>No lactose: the <b>repressor</b> sits on the operator; genes off.</li><li>Lactose, the <b>inducer</b>, binds the repressor and frees the operator; genes on.</li><li>Plant cells control genes at many steps, mainly with <b>transcription factors</b>; light switches on photosynthesis genes.</li><li>Plant cells keep all their genes: <b>totipotency</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: reading every gene at once. Whole genomes, and DNA fingerprints.'
			},
			changes: ['+ the operon switched on'],
			metrics: { lactose: 'present', genes: 'on' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'With no lactose present, where is the lac repressor?',
			choices: [
				{ text: 'Bound to the operator', correct: true },
				{ text: 'Bound to lactose' },
				{ text: 'Bound to the z gene’s mRNA' },
				{ text: 'It is not made at all' }
			],
			explain:
				'The regulator gene keeps making repressor, and without lactose it sits on the operator.'
		},
		{
			kind: 'choice',
			question:
				'A mutant has a regulator gene that cannot make a working repressor. When are its lactose enzymes made?',
			choices: [
				{ text: 'Never' },
				{ text: 'Only with lactose' },
				{ text: 'All the time', correct: true }
			],
			explain:
				'With nothing to block the operator, RNA polymerase transcribes the genes whether lactose is there or not.'
		},
		{
			kind: 'choice',
			question: 'Why is a mango root cell different from a mango leaf cell?',
			choices: [
				{ text: 'Root cells lost the genes for chlorophyll' },
				{ text: 'They switch on different sets of the same genes', correct: true },
				{ text: 'They came from different fertilised eggs' }
			],
			explain: 'Both keep the full set of genes; they differ in which genes are expressed.'
		}
	]
};

export default lesson;
