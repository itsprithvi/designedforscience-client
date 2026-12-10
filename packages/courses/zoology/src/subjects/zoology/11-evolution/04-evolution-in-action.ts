import type { Entity, Tone } from '@dfs/engine';
import { animal, microbe } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 11, evolution-in-action.
 * Petri dishes, bacteria grids, the doubling tree, bar chart and flow boxes
 * are built from generic shapes; the bacteria in step 5 are the kit's
 * `microbe('bacillus')`, the mosquito the kit's `animal('insect')`, the person
 * `animal('human')`.
 * Facts: penicillin in wide use from the 1940s; penicillin-resistant
 * Staphylococcus aureus spread in hospitals within years, and most strains
 * are resistant today; methicillin introduced 1959, MRSA reported 1961.
 * E. coli can divide about every 20 minutes in ideal lab conditions;
 * 2^30 ≈ 1.07 billion. India's National Malaria Control Programme (1953)
 * sprayed DDT: estimated about 75 million cases a year around 1947, about
 * 100,000 in 1965, about 6.4 million in 1976 (resistance in Anopheles
 * culicifacies among several causes of the resurgence). Resistance
 * mechanisms: kdr mutations in the nerve sodium channel; detoxifying enzymes.
 * GRAM study (Lancet 2022): about 1.27 million deaths in 2019 directly
 * attributable to bacterial antimicrobial resistance. India banned colistin
 * as an animal growth promoter in 2019; the EU banned antibiotic growth
 * promoters in 2006. The schematic counts in step 3 are illustrations.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry: number, n = 16): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

// ── Petri dishes ────────────────────────────────────────────────────────────
function dish(p: string, x: number, y: number, clearZone: boolean): Entities {
	const out: Entities = {
		[`${p}d`]: circle(x, y, 110, { tone: 'muted' }),
		[`${p}agar`]: circle(x, y, 104, { tone: 'given', filled: false }),
		[`${p}disc`]: circle(x, y, 13, { tone: 'blue', filled: true })
	};
	if (clearZone) out[`${p}z`] = circle(x, y, 58, { tone: 'result', dashed: true });
	let k = 0;
	for (let r = 0; r < 9; r++)
		for (let c = 0; c < 9; c++) {
			const dx = -88 + c * 22 + (r % 2) * 8;
			const dy = -88 + r * 22;
			const d = Math.hypot(dx, dy);
			if (d > 96 || d < 22) continue;
			if (clearZone && d < 62) continue;
			out[`${p}c${k++}`] = circle(x + dx, y + dy, 5, { tone: 'teal', filled: true });
		}
	return out;
}

function opening(): Entities {
	return {
		...dish('a', 200, 210, true),
		...dish('b', 600, 210, false),
		ta: text(200, 350, 'then: a clear ring', { size: 17, tone: 'result' }),
		ta2: text(200, 376, 'where bacteria were killed', { size: 15, bold: false }),
		tb: text(600, 350, 'now: they grow up to the disc', { size: 17, tone: 'error' }),
		tb2: text(600, 376, 'the drug no longer works', { size: 15, bold: false }),
		q: text(400, 210, '?', { size: 36, tone: 'unknown' }),
		disc: text(400, 60, 'blue disc = paper soaked in the same antibiotic', {
			size: 15,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Steps 2–3: a population under the drug ──────────────────────────────────
const RES = new Set([7, 26]);

/** 40 bacteria in a 10 × 4 grid. state: 0 before, 1 drug, 2 regrown, 3 drug again. */
function colony(state: number) {
	const out: Entities = {};
	for (let i = 0; i < 40; i++) {
		const c = i % 10;
		const r = Math.floor(i / 10);
		const x = 130 + c * 56;
		const y = 90 + r * 56;
		const resistant = state >= 2 || RES.has(i);
		const dead = state === 1 && !resistant;
		out[`b${i}`] = polygon(ell(x, y, 20, 10), {
			tone: (resistant ? 'accent' : 'teal') as Tone,
			fill: dead ? 0 : 0.6,
			width: resistant ? 2.5 : 1.5,
			dashed: dead
		});
	}
	const share = state === 0 ? '5 %' : '100 % of survivors';
	const lines = [
		'Before the drug: 2 of 40 carry a resistance mutation, by chance',
		'Drug given: the others die; the resistant two survive',
		'They multiply: the new population is almost all resistant',
		'Same drug again: it kills almost none'
	];
	out.cap = text(400, 330, lines[state]!, { size: 17, tone: state === 1 ? 'error' : 'ink' });
	out.k1 = polygon(ell(160, 395, 18, 9), { tone: 'teal', fill: 0.6, width: 1.5 });
	out.k1t = text(186, 395, 'susceptible: killed by the drug', {
		size: 15,
		anchor: 'start',
		bold: false
	});
	out.k2 = polygon(ell(470, 395, 18, 9), { tone: 'accent', fill: 0.6, width: 2.5 });
	out.k2t = text(496, 395, 'resistant', { size: 15, anchor: 'start', bold: false });
	return { scene: { entities: out }, metrics: { res: share } };
}

// ── Step 4: who becomes resistant ───────────────────────────────────────────
function whoChanges(): Entities {
	return {
		p: animal(200, 200, 'human', { s: 1 }),
		pt: text(200, 320, 'your body:', { size: 17 }),
		pt2: text(200, 346, 'does not become resistant', { size: 16, tone: 'error' }),
		...Object.fromEntries(
			Array.from({ length: 6 }, (_, i) => [
				`r${i}`,
				polygon(ell(520 + (i % 3) * 60, 170 + Math.floor(i / 3) * 50, 20, 10), {
					tone: 'accent',
					fill: 0.6,
					width: 2.5
				})
			])
		),
		bt: text(580, 320, 'the bacteria:', { size: 17 }),
		bt2: text(580, 346, 'resistant ones are selected', { size: 16, tone: 'result' }),
		k: text(400, 405, 'and resistant bacteria can pass from person to person', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 5: sharing genes ───────────────────────────────────────────────────
function sharing(): Entities {
	return {
		d: microbe(220, 200, 'bacillus', { s: 0.6, hide: ['flagellum', 'pili'] }),
		r: microbe(580, 200, 'bacillus', { s: 0.6, hide: ['flagellum', 'pili', 'plasmids'] }),
		br: segment(340, 200, 460, 200, { tone: 'muted', width: 5 }),
		pl: circle(400, 200, 14, { tone: 'accent' }),
		pa: segment(370, 170, 430, 170, { arrow: 'end', tone: 'accent', width: 2 }),
		plt: text(400, 140, 'a copy of a plasmid', { size: 16, tone: 'accent' }),
		dt: text(220, 300, 'resistant bacterium', { size: 16 }),
		rt: text(580, 300, 'receives the resistance gene', { size: 16 }),
		k: text(400, 370, 'Other routes: picking up loose DNA; being carried by viruses', {
			size: 15,
			bold: false
		}),
		k2: text(400, 400, 'Genes can even pass between different kinds of bacteria', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 6: doubling ────────────────────────────────────────────────────────
function doubling(): Entities {
	const out: Entities = {
		p: panel(
			470,
			70,
			300,
			['20 min → 2', '1 hour → 8', '5 hours → 32,768', '10 hours → about 1 billion'],
			{ title: 'Starting from one cell', size: 17 }
		)
	};
	const levels = [1, 2, 4, 8];
	levels.forEach((n, l) => {
		for (let i = 0; i < n; i++) {
			const x = 260 + (i - (n - 1) / 2) * 38;
			const y = 80 + l * 90;
			out[`c${l}_${i}`] = polygon(ell(x, y, 15, 8), { tone: 'teal', fill: 0.6, width: 1.5 });
			if (l > 0) {
				const px = 260 + (Math.floor(i / 2) - (levels[l - 1]! - 1) / 2) * 38;
				out[`e${l}_${i}`] = segment(px, y - 80, x, y - 10, { tone: 'muted', width: 1.2 });
			}
		}
		out[`t${l}`] = text(30, 80 + l * 90, `${l * 20} min`, {
			size: 15,
			anchor: 'start',
			bold: false
		});
	});
	out.k = text(400, 410, 'Each division is a new chance for a mutation', {
		size: 16,
		tone: 'accent'
	});
	return out;
}

// ── Step 7: DDT and malaria in India ────────────────────────────────────────
function malaria(): Entities {
	const bars: [string, number, string][] = [
		['≈ 1947', 75, 'about 75 million (estimate)'],
		['1965', 0.1, 'about 100,000'],
		['1976', 6.4, 'about 6.4 million']
	];
	const out: Entities = {
		m: animal(660, 110, 'insect', { s: 0.6 }),
		mt: text(660, 175, 'mosquito', { size: 15, bold: false }),
		base: segment(80, 380, 500, 380, { width: 2 }),
		h: text(290, 40, 'malaria cases a year in India', { size: 16 })
	};
	bars.forEach(([y, v, l], i) => {
		const x = 110 + i * 140;
		const h = R((v / 75) * 290);
		out[`b${i}`] = rect(x, 380 - h, 80, h, { tone: 'error', fill: 0.5, width: 1.5 });
		out[`y${i}`] = text(x + 40, 404, y, { size: 16 });
		out[`l${i}`] = text(x + 40, R(380 - h - 18), l, { size: 14, bold: false });
	});
	out.k1 = text(660, 250, 'DDT spraying from 1953', { size: 15 });
	out.k2 = text(660, 290, 'resistant mosquitoes', { size: 15, tone: 'error' });
	out.k3 = text(660, 314, 'spread within years', { size: 15, tone: 'error' });
	return out;
}

// ── Step 8: how overuse spreads resistance ──────────────────────────────────
function box(
	p: string,
	x: number,
	y: number,
	w: number,
	a: string,
	b: string,
	tone: Tone
): Entities {
	return {
		[`${p}r`]: rect(x - w / 2, y - 34, w, 68, { tone, fill: 0.12, width: 2 }),
		[`${p}a`]: text(x, y - 11, a, { size: 16 }),
		[`${p}b`]: text(x, y + 13, b, { size: 14, bold: false })
	};
}

function overuse(): Entities {
	return {
		...box('p', 150, 90, 240, 'people', 'antibiotics for colds and flu', 'blue'),
		...box('f', 150, 220, 240, 'farm animals', 'to make them grow faster', 'given'),
		...box('h', 150, 350, 240, 'hospitals', 'many drugs, sick patients', 'teal'),
		...box('s', 600, 220, 250, 'more resistant bacteria', 'selected every time', 'error'),
		a1: segment(272, 100, 472, 200, { arrow: 'end', width: 2 }),
		a2: segment(272, 220, 472, 220, { arrow: 'end', width: 2 }),
		a3: segment(272, 340, 472, 240, { arrow: 'end', width: 2 }),
		o: text(600, 330, 'spread through food, water,', { size: 15, bold: false }),
		o2: text(600, 354, 'hands and travel', { size: 15, bold: false })
	};
}

// ── Step 9: what slows it ───────────────────────────────────────────────────
function slowing(): Entities {
	const items: [string, string][] = [
		['Use antibiotics only when prescribed', 'and exactly as prescribed'],
		['Test which drug works', 'before choosing one'],
		['Vaccines and clean water', 'fewer infections, fewer antibiotics'],
		['Hand-washing, hospital hygiene', 'stops resistant bacteria spreading'],
		['New drugs; rotate insecticides', 'and use bed nets against mosquitoes']
	];
	const out: Entities = {};
	items.forEach(([a, b], i) => {
		const y = 60 + i * 76;
		out[`c${i}`] = rect(70, y - 14, 28, 28, { tone: 'result', fill: 0.2, width: 2 });
		out[`k${i}`] = polygon([76, y, 83, y + 7, 94, y - 8], { open: true, tone: 'result', width: 3 });
		out[`a${i}`] = text(120, y - 9, a, { size: 17, anchor: 'start' });
		out[`b${i}`] = text(120, y + 15, b, { size: 15, anchor: 'start', bold: false });
	});
	return out;
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...box('a', 130, 120, 200, 'chance mutation', 'or a shared gene', 'unknown'),
		...box('b', 400, 120, 200, 'drug or spray', 'kills the others', 'error'),
		...box('c', 670, 120, 200, 'resistant ones', 'multiply', 'accent'),
		x1: segment(232, 120, 298, 120, { arrow: 'end', width: 2 }),
		x2: segment(502, 120, 568, 120, { arrow: 'end', width: 2 }),
		k: text(400, 260, '≈ 1.27 million deaths in 2019 were directly', { size: 17 }),
		k2: text(400, 288, 'caused by drug-resistant bacterial infections', { size: 17 }),
		k3: text(400, 330, '(Global Research on Antimicrobial Resistance, 2022)', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
}

const lesson: LessonInput = {
	id: 'evolution-in-action',
	title: 'Evolution you can watch: superbugs and resistant mosquitoes',
	summary:
		'An antibiotic that once cured an infection may fail today. Resistance is natural selection happening fast enough to watch, in bacteria and in mosquitoes.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['darwin-and-natural-selection', 'antibiotics'],
	metrics: [{ key: 'res', label: 'Resistant share' }],
	goals: [
		{ text: 'Explain how antibiotic resistance arises by mutation and selection', step: 3 },
		{ text: 'Describe how bacteria share resistance genes', step: 5 },
		{ text: 'Explain how DDT-resistant mosquitoes evolved', step: 7 },
		{ text: 'List ways to slow resistance', step: 9 }
	],
	steps: [
		{
			short: 'Drugs that fail',
			chapter: 'problem',
			title: 'Why does an old antibiotic stop working?',
			body: [
				'Penicillin came into wide use in the 1940s and cured infections of <i>Staphylococcus aureus</i>, a common skin and wound bacterium. Within a few years, penicillin-resistant strains were spreading in hospitals. Today most strains are resistant to it.',
				'The drug has not changed. <b>So what has?</b>'
			],
			changes: ['+ two dishes of bacteria with an antibiotic disc: then and now'],
			metrics: { res: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'A varied crowd',
			chapter: 'explore',
			title: 'A crowd of bacteria is not all alike',
			body: [
				'An infection can hold billions of bacteria. Each division copies the DNA with a small chance of an error, a <b>mutation</b>. Among billions, a few may by chance carry a change that lets them survive the drug: for example, an enzyme that breaks the drug down, or a pump that throws it out.',
				'These mutants exist <b>before</b> the drug arrives. The drug does not create them.'
			],
			changes: ['− the dishes', '+ 40 bacteria, 2 of them resistant'],
			metrics: colony(0).metrics,
			scene: colony(0).scene
		},
		{
			short: 'Selection by drug',
			chapter: 'derive',
			title: 'The drug does the selecting',
			body: [
				'Drag through the stages. The antibiotic kills the bacteria it can, and the resistant ones survive. With no competitors left, they multiply, and the new population is mostly resistant. Give the same drug again and it does little.',
				'This is natural selection: inherited variation, plus unequal survival and reproduction. The counts here are an illustration, not real data.'
			],
			changes: [
				'~ the drug is given: most bacteria die',
				'+ a slider: before, drug given, regrowth, drug again'
			],
			metrics: colony(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 's', label: 'Stage', min: 0, max: 3, step: 1, value: 1 }]
			},
			scene: colony(1).scene,
			live: (v) => colony(Math.max(0, Math.min(3, Number(v.s ?? 1) || 0)))
		},
		{
			short: 'Not you',
			chapter: 'insight',
			title: 'The bacteria become resistant, not you',
			body: [
				'People often say “my body got used to antibiotics.” Your body does not become resistant. The <b>bacteria</b> do, and resistant bacteria can then spread to other people.',
				'Nor did the bacteria “learn” or “try” to survive. The resistant variants were already there; the drug removed the rest.'
			],
			callout: {
				kind: 'warn',
				text: 'Antibiotics do nothing against viruses such as those that cause colds and flu. Taking them for a cold only selects resistant bacteria in your body.'
			},
			changes: ['− the colony', '+ a person and a group of resistant bacteria'],
			metrics: { res: '100 % of survivors' },
			scene: { entities: whoChanges() }
		},
		{
			short: 'Sharing genes',
			chapter: 'explore',
			title: 'Bacteria pass resistance sideways',
			body: [
				'Bacteria also get genes from each other, not only from the cell they divided from. A resistant bacterium can pass a copy of a small loop of DNA, a <b>plasmid</b>, through a thin bridge to a neighbour. This is called <b>horizontal gene transfer</b>.',
				'Bacteria can also take up DNA from dead cells, or receive it carried by viruses. So one resistance gene can spread through many bacteria, even of different kinds, much faster than mutation alone.'
			],
			changes: ['− the person', '+ two bacteria joined by a bridge, a plasmid passing across'],
			metrics: { res: '100 % of survivors' },
			scene: { entities: sharing() }
		},
		{
			short: 'Fast generations',
			chapter: 'explore',
			title: 'Why it happens in years, not millions of years',
			body: [
				'In ideal lab conditions some bacteria, such as <i>E. coli</i>, divide about every 20 minutes. One cell becomes 2, 4, 8… after 30 doublings, 10 hours, about a billion ($2^{30} \\approx 1.07$ billion). Real infections grow more slowly, but still far faster than animals breed.',
				'Huge numbers and short generations mean many mutations and many rounds of selection, so evolution becomes fast enough to watch.'
			],
			changes: [
				'− the bacteria pair',
				'+ a doubling tree: 1, 2, 4, 8',
				'+ a panel: counts after hours'
			],
			metrics: { res: '100 % of survivors' },
			scene: { entities: doubling() }
		},
		{
			short: 'Mosquitoes',
			chapter: 'prove',
			title: 'Mosquitoes that shrug off DDT',
			body: [
				'From 1953 India’s malaria programme sprayed the insecticide DDT inside homes. Malaria, estimated at about 75 million cases a year around 1947, fell to about 100,000 cases in 1965.',
				'Then mosquitoes resistant to DDT spread. Some carried a change in the nerve protein that DDT attacks; others made enzymes that break it down. By 1976 cases were back to about 6.4 million. Resistance was one of several causes, alongside gaps in the programme.'
			],
			changes: [
				'− the doubling tree',
				'+ bars: malaria cases in India, 1947, 1965, 1976',
				'+ a mosquito'
			],
			metrics: { res: 'DDT-resistant mosquitoes' },
			scene: { entities: malaria() }
		},
		{
			short: 'Overuse',
			chapter: 'explore',
			title: 'Every unneeded dose is a round of selection',
			body: [
				'Antibiotics taken for viral colds, drugs sold without prescription and doses stopped or skipped all expose bacteria to drugs without clearing them. In many countries, large amounts of antibiotics are also given to healthy farm animals to make them grow faster.',
				'India banned the antibiotic colistin as a growth promoter for animals in 2019; the European Union banned antibiotic growth promoters in 2006. Resistant bacteria from farms and hospitals can reach people through food, water and hands.'
			],
			changes: ['− the bars', '+ people, farms and hospitals feeding resistant bacteria'],
			metrics: { res: 'rising worldwide' },
			scene: { entities: overuse() }
		},
		{
			short: 'Slowing it',
			chapter: 'technique',
			title: 'How to slow resistance',
			body: [
				'We cannot stop evolution, but we can slow it. Use antibiotics only when a doctor prescribes them, and exactly as prescribed. Test which drug will work before choosing one.',
				'Vaccines, clean water and hand-washing prevent infections, so fewer antibiotics are needed. New drugs, rotating insecticides and bed nets help keep ahead of bacteria and mosquitoes.'
			],
			changes: ['− the flow diagram', '+ a checklist of five ways to slow resistance'],
			metrics: { res: 'rising worldwide' },
			scene: { entities: slowing() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Resistance arises by <b>chance mutation</b> before the drug is used; the drug <b>selects</b> the resistant ones.</li><li>The bacteria become resistant, not the person.</li><li>Bacteria share resistance genes by <b>horizontal gene transfer</b> (for example, plasmids).</li><li>Short generations and huge numbers make this evolution fast.</li><li>DDT-resistant mosquitoes helped malaria return in India in the 1970s.</li><li>Overuse in people and farm animals speeds resistance; correct use, vaccines and hygiene slow it.</li></ul>',
				'Next time you are offered antibiotics for a cold, you can ask whether the illness is bacterial at all.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how does one species become many? Drift, Hardy–Weinberg and new species.'
			},
			changes: ['− the checklist', '+ the chain: mutation → drug → resistant ones multiply'],
			metrics: { res: 'rising worldwide' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Where did the first resistant bacteria in a patient’s infection come from?',
			choices: [
				{ text: 'The antibiotic changed some bacteria into resistant ones' },
				{ text: 'The patient’s body became used to the drug' },
				{
					text: 'Chance mutations or genes picked up from other bacteria, already present before or apart from the drug',
					correct: true
				},
				{ text: 'Bacteria learned to avoid the drug' }
			],
			explain:
				'Resistance comes from existing variation (mutation or gene transfer); the drug only selects it.'
		},
		{
			kind: 'choice',
			question: 'Why is taking antibiotics for the flu a bad idea?',
			choices: [
				{
					text: 'Flu is caused by a virus, so the drug does not help but still selects resistant bacteria',
					correct: true
				},
				{ text: 'Antibiotics make the flu virus stronger' },
				{ text: 'The body becomes resistant to antibiotics' },
				{ text: 'Antibiotics only work on fungi' }
			],
			explain:
				'Antibiotics do not act on viruses, and every unnecessary dose is a round of selection on bacteria.'
		},
		{
			kind: 'number',
			question:
				'A bacterium divides every 20 minutes in ideal conditions. Starting from one cell, how many cells are there after 2 hours?',
			answer: 64,
			unit: 'cells',
			explain: '2 hours is 6 divisions of 20 minutes, and $2^6 = 64$.'
		},
		{
			kind: 'choice',
			question: 'How can a resistance gene reach a different kind of bacterium?',
			choices: [
				{ text: 'It cannot: genes pass only from parent cell to daughter cells' },
				{ text: 'Through the patient’s blood type' },
				{ text: 'Only through a new mutation in that bacterium' },
				{
					text: 'By horizontal gene transfer, for example a plasmid passed between cells',
					correct: true
				}
			],
			explain: 'Bacteria can swap plasmids and other DNA, even between different species.'
		}
	]
};

export default lesson;
