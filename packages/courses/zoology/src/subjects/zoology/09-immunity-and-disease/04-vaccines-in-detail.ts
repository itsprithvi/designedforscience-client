import type { Entity, Tone } from '@dfs/engine';
import { microbe } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 09, `vaccines-in-detail`.
 * Facts: NCERT Class 12 Biology "Human Health and Disease" (vaccination,
 * recombinant hepatitis B vaccine produced from yeast). WHO vaccine-type
 * explainers; CDC "Vaccine types". Mumps vaccine: virus isolated 1963,
 * licensed 1967 (Hilleman), often cited as the fastest before 2020.
 * SARS-CoV-2 genome shared publicly in January 2020; first COVID-19 vaccine
 * authorisation (Pfizer–BioNTech, UK) on 2 December 2020; Covishield
 * (Oxford–AstraZeneca chimpanzee adenovirus vector, made by the Serum
 * Institute of India) and Covaxin (whole inactivated virus, Bharat Biotech)
 * approved in India on 3 January 2021; India's drive began 16 January 2021.
 * Corbevax (Biological E): protein subunit made in yeast. Karikó and
 * Weissman: Nobel Prize 2023 for the mRNA work. Most vaccines are kept at
 * 2–8 °C; the first Pfizer–BioNTech vaccine needed about −90 to −60 °C.
 * Vaccine vial monitor (WHO/UNICEF): discard when the inner square matches
 * or is darker than the outer circle. India's eVIN tracks vaccine stocks
 * and temperatures.
 * Built from generic shapes: the timeline bars, the six type tiles, the
 * adenovirus (hexagon with fibres), the lipid particle with mRNA, the body
 * cell showing spike proteins, the trial-phase chart, the cold chain and
 * the vial monitor.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

function hexagon(cx: number, cy: number, r: number): number[] {
	const out: number[] = [];
	for (let i = 0; i < 6; i++) {
		const a = (Math.PI / 3) * i + Math.PI / 6;
		out.push(r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a)));
	}
	return out;
}
/** A wavy strand (a gene or an mRNA) from x0 to x1 at y. */
function strand(x0: number, x1: number, y: number, amp = 6): number[] {
	const out: number[] = [];
	const n = 16;
	for (let i = 0; i <= n; i++)
		out.push(r1(x0 + ((x1 - x0) * i) / n), r1(y + Math.sin(i * 1.2) * amp));
	return out;
}

// ── The six vaccine types as tiles along the bottom ────────────────────────
const TYPES = ['weakened (live)', 'killed', 'toxoid', 'subunit', 'viral vector', 'mRNA'];
function tiles(active: number[]): Entities {
	const out: Entities = {};
	TYPES.forEach((name, i) => {
		const on = active.includes(i);
		const x = 30 + i * 125;
		out[`tile${i}`] = rect(x, 345, 115, 56, {
			tone: on ? 'accent' : 'muted',
			fill: on ? 0.18 : 0.04,
			width: on ? 2.5 : 1.2
		});
		out[`tileL${i}`] = T(x + 57, 373, name, 14, { tone: on ? 'accent' : 'muted' });
	});
	return out;
}

/** A body cell showing spike proteins on its surface (made from the vaccine's instructions). */
function bodyCell(cx: number, cy: number, spikes: boolean): Entities {
	const out: Entities = {
		cell: circle(cx, cy, 80, { tone: 'teal', filled: true }),
		nuc: circle(cx - 20, cy + 10, 26, { tone: 'unknown', filled: true }),
		cellL: T(cx, cy + 110, 'one of your cells', 15, { tone: 'teal' })
	};
	if (spikes)
		for (let i = 0; i < 7; i++) {
			const a = -Math.PI / 2 + (i - 3) * 0.42;
			const bx = cx + 80 * Math.cos(a);
			const by = cy + 80 * Math.sin(a);
			out[`sp${i}`] = polygon(
				[
					r1(bx - 6 * Math.sin(a)),
					r1(by + 6 * Math.cos(a)),
					r1(bx + 6 * Math.sin(a)),
					r1(by - 6 * Math.cos(a)),
					r1(bx + 18 * Math.cos(a)),
					r1(by + 18 * Math.sin(a))
				],
				{ tone: 'error', fill: 0.7, width: 1.5 }
			);
		}
	return out;
}

// ── Step 1: how long it took ───────────────────────────────────────────────
function timeline(): Entities {
	const x0 = 230;
	const perYear = 40; // 12 years = 480
	const bar = (
		id: string,
		y: number,
		years: number,
		label: string,
		tone: Tone,
		note: string
	): Entities => ({
		[`${id}`]: rect(x0, y, years * perYear, 36, { tone, fill: 0.45, width: 2 }),
		[`${id}L`]: T(x0 - 12, y + 18, label, 16, { anchor: 'end' }),
		[`${id}N`]: T(x0 + years * perYear + 10, y + 18, note, 15, { anchor: 'start', bold: false })
	});
	const out: Entities = {
		...bar('b1', 90, 10, 'many vaccines', 'muted', '10 years or more'),
		...bar('b2', 160, 4, 'mumps, 1960s', 'blue', 'about 4 years'),
		...bar('b3', 230, 0.92, 'COVID-19, 2020', 'error', 'about 11 months'),
		axis: segment(x0, 290, x0 + 480, 290, { width: 2, tone: 'muted' }),
		q: T(400, 400, 'Faster by years. Were safety checks skipped?', 20, { tone: 'unknown' })
	};
	[0, 2, 4, 6, 8, 10, 12].forEach((y) => {
		out[`tk${y}`] = T(x0 + y * perYear, 312, `${y}`, 14, { tone: 'muted', bold: false });
	});
	out.axL = T(x0 + 240, 340, 'years from start to first approval', 15, {
		tone: 'muted',
		bold: false
	});
	return out;
}

// ── Step 2: the goal ───────────────────────────────────────────────────────
function goal(): Entities {
	return {
		v: microbe(220, 170, 'virus', {
			s: 0.8,
			labels: ['spikes'],
			highlight: 'spikes',
			highlightTone: 'error',
			names: { spikes: 'spike protein: the antigen' }
		}),
		a: arrow(380, 170, 520, 170, 'ink'),
		aL: T(450, 145, 'show it safely', 15),
		mem: circle(620, 170, 40, { tone: 'result', filled: true }),
		memN: circle(620, 170, 28, { tone: 'unknown', filled: true }),
		memL: T(620, 240, 'memory cells', 16, { tone: 'result' }),
		note: T(400, 300, 'Every vaccine: the antigen, without the disease', 18, { tone: 'accent' }),
		...tiles([])
	};
}

// ── Step 3: live attenuated ────────────────────────────────────────────────
function live(): Entities {
	return {
		v: microbe(200, 165, 'virus', { s: 0.6, alpha: 1 }),
		vL: T(200, 270, 'the wild virus', 15, { tone: 'error' }),
		a: arrow(300, 165, 420, 165, 'muted'),
		aL: T(360, 140, 'grown for years', 14, { bold: false }),
		aL2: T(360, 192, 'in the lab', 14, { bold: false }),
		w: microbe(560, 165, 'virus', { s: 0.6, alpha: 0.45 }),
		wL: T(560, 270, 'weakened: multiplies a little,', 15, { tone: 'accent' }),
		wL2: T(560, 295, 'no illness in healthy people', 15, { tone: 'accent', bold: false }),
		...tiles([0])
	};
}

// ── Step 4: killed and toxoid ──────────────────────────────────────────────
function killed(): Entities {
	return {
		v: microbe(170, 150, 'virus', { s: 0.6, alpha: 0.45 }),
		x1: segment(110, 90, 230, 210, { width: 4, tone: 'ink' }),
		x2: segment(230, 90, 110, 210, { width: 4, tone: 'ink' }),
		vL: T(170, 260, 'killed: cannot multiply', 15, { tone: 'accent' }),
		vL2: T(170, 285, 'often needs booster doses', 14, { bold: false }),
		div: segment(345, 50, 345, 315, { width: 1.5, tone: 'muted', dashed: true }),
		b: microbe(500, 120, 'bacillus', { s: 0.42 }),
		bL: T(500, 55, 'tetanus bacterium', 15, { tone: 'given' }),
		tox0: circle(610, 160, 6, { tone: 'error', filled: true }),
		tox1: circle(630, 175, 6, { tone: 'error', filled: true }),
		tox2: circle(600, 185, 6, { tone: 'error', filled: true }),
		toxL: T(660, 140, 'its toxin', 15, { tone: 'error', anchor: 'start' }),
		a: arrow(615, 205, 615, 240, 'muted', 2.5),
		td0: circle(600, 262, 6, { tone: 'muted', filled: true }),
		td1: circle(620, 262, 6, { tone: 'muted', filled: true }),
		td2: circle(640, 262, 6, { tone: 'muted', filled: true }),
		tdL: T(560, 300, 'toxin made harmless: a toxoid', 15, { tone: 'accent' }),
		...tiles([1, 2])
	};
}

// ── Step 5: subunit made in yeast ──────────────────────────────────────────
function subunit(): Entities {
	const out: Entities = {
		gene: polygon(strand(60, 200, 120), { open: true, tone: 'unknown', width: 3 }),
		geneL: T(130, 165, 'one virus gene', 15, { tone: 'unknown' }),
		a1: arrow(215, 120, 290, 120, 'muted', 2.5),
		y: microbe(390, 130, 'yeast', { s: 0.55 }),
		yL: T(390, 225, 'yeast cells', 15, { tone: 'given' }),
		a2: arrow(490, 130, 560, 130, 'muted', 2.5),
		pL: T(660, 190, 'pure surface protein', 15, { tone: 'error' }),
		note: T(400, 290, 'Hepatitis B vaccine: the surface protein, grown in yeast', 16, {
			bold: false
		}),
		...tiles([3])
	};
	for (let i = 0; i < 6; i++)
		out[`pr${i}`] = polygon(hexagon(610 + (i % 3) * 45, 110 + Math.floor(i / 3) * 40, 12), {
			tone: 'error',
			fill: 0.5,
			width: 1.5
		});
	return out;
}

// ── Step 6: viral vector ───────────────────────────────────────────────────
function vector(): Entities {
	const out: Entities = {
		adeno: polygon(hexagon(150, 150, 55), { tone: 'muted', fill: 0.2, width: 2.5 }),
		gene: polygon(strand(115, 185, 150, 5), { open: true, tone: 'unknown', width: 3 }),
		adL: T(150, 245, 'harmless adenovirus', 15, { tone: 'muted' }),
		adL2: T(150, 270, 'carrying the spike gene', 15, { tone: 'unknown', bold: false }),
		a: arrow(240, 150, 440, 150, 'muted', 2.5),
		aL: T(340, 125, 'delivers the gene', 14, { bold: false }),
		...bodyCell(560, 160, true),
		spL: T(700, 70, 'spike', 15, { tone: 'error', anchor: 'start' }),
		spP: segment(705, 80, 657, 127, { width: 1.5, tone: 'error' }),
		...tiles([4])
	};
	for (let i = 0; i < 6; i++) {
		const a = (Math.PI / 3) * i + Math.PI / 6;
		out[`fib${i}`] = segment(
			r1(150 + 55 * Math.cos(a)),
			r1(150 + 55 * Math.sin(a)),
			r1(150 + 75 * Math.cos(a)),
			r1(150 + 75 * Math.sin(a)),
			{ width: 2, tone: 'muted' }
		);
	}
	return out;
}

// ── Step 7: mRNA ───────────────────────────────────────────────────────────
function mrnaVaccine(): Entities {
	return {
		lnp: circle(150, 150, 60, { tone: 'given', dashed: true }),
		rna: polygon(strand(110, 190, 150, 6), { open: true, tone: 'teal', width: 3 }),
		lnpL: T(150, 245, 'fat bubble with mRNA', 15, { tone: 'given' }),
		lnpL2: T(150, 270, 'instructions for spike', 15, { tone: 'teal', bold: false }),
		a: arrow(220, 150, 440, 150, 'muted', 2.5),
		aL: T(330, 125, 'read in the cytoplasm', 14, { bold: false }),
		...bodyCell(560, 160, true),
		spL: T(700, 70, 'spike', 15, { tone: 'error', anchor: 'start' }),
		spP: segment(705, 80, 657, 127, { width: 1.5, tone: 'error' }),
		nucL: T(560, 310, 'mRNA does not enter the nucleus', 14, { tone: 'unknown' }),
		...tiles([5])
	};
}

// ── Step 8: why it was fast ────────────────────────────────────────────────
const PHASES = [
	'lab and animal tests',
	'phase 1: tens of people',
	'phase 2: hundreds',
	'phase 3: tens of thousands',
	'factories built'
];
function phases(): Entities {
	const out: Entities = {
		h1: T(400, 40, 'usual: one stage after another, waiting for money each time', 15, {
			tone: 'muted'
		}),
		h2: T(400, 230, '2020: same stages, overlapped, funded in advance', 15, { tone: 'result' })
	};
	PHASES.forEach((p, i) => {
		out[`u${i}`] = rect(242 + i * 108, 60 + i * 28, 100, 22, {
			tone: 'muted',
			fill: 0.35,
			width: 1.2
		});
		out[`uL${i}`] = T(227, 71 + i * 28, p, 14, { anchor: 'end', bold: false });
		const starts = [0, 70, 110, 160, 60];
		const lens = [90, 80, 110, 190, 300];
		out[`f${i}`] = rect(242 + starts[i]!, 250 + i * 28, lens[i]!, 22, {
			tone: 'result',
			fill: 0.35,
			width: 1.2
		});
		out[`fL${i}`] = T(227, 261 + i * 28, p, 14, { anchor: 'end', bold: false });
	});
	out.note = T(400, 412, 'No phase was skipped; the waiting between them was', 16, {
		tone: 'accent'
	});
	return out;
}

// ── Step 9: the cold chain ─────────────────────────────────────────────────
const LINKS = ['factory', 'national store', 'state', 'district', 'health centre', 'you'];
function coldChain(): Entities {
	const out: Entities = {
		band: rect(60, 140, 680, 40, { tone: 'blue', fill: 0.15, width: 1.5 }),
		bandL: T(400, 160, 'kept at 2–8 °C all the way (most vaccines)', 16, { tone: 'blue' })
	};
	LINKS.forEach((l, i) => {
		const x = 90 + i * 124;
		out[`ln${i}`] = circle(x, 90, 26, { tone: 'blue' });
		out[`lnL${i}`] = T(x, 40, l, 14, { bold: false });
		if (i < LINKS.length - 1) out[`la${i}`] = arrow(x + 28, 90, x + 94, 90, 'blue', 2);
	});
	// vaccine vial monitors
	const vvm = (p: string, cx: number, sq: number, label: string, tone: Tone): Entities => ({
		[`${p}c`]: circle(cx, 290, 40, { tone: 'muted', filled: true }),
		[`${p}s`]: rect(cx - 18, 272, 36, 36, {
			tone: sq > 0.5 ? 'ink' : 'muted',
			fill: sq,
			width: 1.5
		}),
		[`${p}L`]: T(cx, 355, label, 15, { tone })
	});
	Object.assign(out, vvm('ok', 280, 0.08, 'square lighter: use', 'result'));
	Object.assign(out, vvm('no', 520, 0.85, 'square darker: discard', 'error'));
	out.vvmL = T(400, 220, 'a vial monitor darkens with heat over time', 15, { bold: false });
	out.note = T(400, 405, 'A vaccine that got too warm may simply stop working', 16, {
		tone: 'accent'
	});
	return out;
}

// ── Step 10: recap table ───────────────────────────────────────────────────
function summary(): Entities {
	return {
		t: table(
			40,
			30,
			[
				['Type', 'What is injected (or swallowed)', 'Examples'],
				['weakened (live)', 'a germ that barely multiplies', 'measles–rubella, oral polio, BCG'],
				['killed', 'whole germs, killed', 'injectable polio, rabies, Covaxin'],
				['toxoid', 'a toxin made harmless', 'tetanus, diphtheria'],
				['subunit', 'one protein, often made in yeast', 'hepatitis B, HPV, Corbevax'],
				['viral vector', 'a harmless virus carrying a gene', 'Covishield, Sputnik V'],
				['mRNA', 'instructions in a fat bubble', 'Pfizer–BioNTech, Moderna']
			],
			{ colW: [150, 290, 280], rowH: 48, size: 15 }
		),
		note: T(400, 395, 'Different routes, one goal: memory cells without the disease', 16, {
			tone: 'result'
		})
	};
}

const lesson: LessonInput = {
	id: 'vaccines-in-detail',
	title: 'How vaccines are made (live, killed, mRNA)',
	summary:
		'How was a COVID-19 vaccine ready in under a year? Meet the six ways to show the immune system a germ safely, from weakened viruses to mRNA, why the speed did not mean skipped checks, and why vaccines travel in a cold chain.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['adaptive-immunity', 'vaccines'],
	metrics: [
		{ key: 'type', label: 'Vaccine type' },
		{ key: 'example', label: 'Example' }
	],
	goals: [
		{ text: 'State the one goal every vaccine shares', step: 2 },
		{ text: 'Describe live attenuated, inactivated and toxoid vaccines', step: 4 },
		{ text: 'Explain how recombinant subunit vaccines are made in yeast', step: 5 },
		{ text: 'Explain how viral-vector and mRNA vaccines work', step: 7 },
		{ text: 'Explain why COVID-19 vaccines came fast without skipping trials', step: 8 },
		{ text: 'Explain the cold chain', step: 9 }
	],
	steps: [
		{
			short: 'Under a year',
			chapter: 'problem',
			title: 'A vaccine in eleven months',
			body: [
				'Vaccines have often taken ten years or more to develop. Before 2020 the fastest was usually said to be mumps, about four years in the 1960s.',
				'Then the virus behind COVID-19 was identified in January 2020, and the first vaccine was approved for use that December. <b>How could it be so fast, and were safety checks skipped?</b>'
			],
			changes: ['+ three bars: years from start to approval'],
			metrics: { type: '?', example: '?' },
			scene: { entities: timeline() }
		},
		{
			short: 'One goal',
			chapter: 'explore',
			title: 'Every vaccine has the same job',
			body: [
				'A vaccine shows your immune system a germ’s <b>antigen</b>, the part antibodies recognise, without giving you the disease. Your B and T cells respond, and <b>memory cells</b> remain, ready for the real germ.',
				'For the COVID-19 virus, the key antigen is the <b>spike protein</b> it uses to enter cells. There are six main ways to deliver an antigen safely; we will meet them one by one.'
			],
			changes: [
				'− bars',
				'+ a virus with its spike protein marked',
				'+ memory cells',
				'+ six empty tiles: the vaccine types'
			],
			metrics: { type: '?', example: '?' },
			scene: { entities: goal() }
		},
		{
			short: 'Weakened',
			chapter: 'explore',
			title: 'Weakened, but alive',
			body: [
				'The oldest method: grow a germ in the lab, often for years, until it is so weakened it barely multiplies in a healthy body. This is a <b>live attenuated</b> vaccine (<i>attenuated</i> = thinned).',
				'Because it multiplies a little, it gives strong, long memory, often from one or two doses. Examples: measles–rubella, oral polio drops, BCG against TB. Live vaccines are usually avoided for people whose immune system is badly weakened.'
			],
			changes: ['− memory cells', '+ wild virus → weakened virus', '~ tile 1 lit'],
			metrics: { type: 'live attenuated', example: 'measles–rubella' },
			scene: { entities: live() }
		},
		{
			short: 'Killed, toxoid',
			chapter: 'explore',
			title: 'Killed germs, and tamed toxins',
			body: [
				'An <b>inactivated</b> vaccine uses whole germs killed with heat or chemicals. They cannot multiply at all, so they are very safe, but the memory is weaker and booster doses are often needed. Examples: injectable polio, rabies, and India’s <b>Covaxin</b>.',
				'Some bacteria harm us mainly through a poison, a toxin. For tetanus and diphtheria, the vaccine is the <b>toxin made harmless</b>, called a <b>toxoid</b>; the antibodies it raises block the real toxin.'
			],
			changes: [
				'− weakened virus',
				'+ a killed virus',
				'+ a tetanus bacterium, its toxin and the toxoid',
				'~ tiles 2 and 3 lit'
			],
			metrics: { type: 'inactivated, toxoid', example: 'Covaxin, tetanus' },
			scene: { entities: killed() }
		},
		{
			short: 'Made in yeast',
			chapter: 'explore',
			title: 'Just one protein, made in yeast',
			body: [
				'A <b>subunit</b> vaccine skips the germ altogether and uses only an antigen. The hepatitis B vaccine is the classic case: the gene for the virus’s surface protein is put into <b>yeast</b>, which then makes that protein in large tanks. This is a <b>recombinant</b> vaccine, a product of biotechnology.',
				'No virus is present, so it cannot cause infection. Most HPV vaccines and India’s Corbevax (against COVID-19) are also proteins made in yeast this way.'
			],
			changes: [
				'− killed virus and bacterium',
				'+ a gene → yeast → pure surface protein',
				'~ tile 4 lit'
			],
			metrics: { type: 'subunit (recombinant)', example: 'hepatitis B' },
			scene: { entities: subunit() }
		},
		{
			short: 'Viral vector',
			chapter: 'explore',
			title: 'A harmless virus as a delivery van',
			body: [
				'A <b>viral-vector</b> vaccine puts the gene for the antigen inside a different, harmless virus that cannot multiply in you. It carries the gene into some of your cells, which read it and make the spike protein themselves, displaying it for the immune system.',
				'<b>Covishield</b>, the Oxford–AstraZeneca design made by the Serum Institute of India, uses a modified chimpanzee common-cold virus (an adenovirus) this way.'
			],
			changes: [
				'− yeast',
				'+ adenovirus carrying the spike gene',
				'+ one of your cells showing spike proteins',
				'~ tile 5 lit'
			],
			metrics: { type: 'viral vector', example: 'Covishield' },
			scene: { entities: vector() }
		},
		{
			short: 'mRNA',
			chapter: 'explore',
			title: 'Sending only the instructions',
			body: [
				'An <b>mRNA</b> vaccine sends the message itself: a strand of messenger RNA with the recipe for the spike protein, wrapped in a tiny bubble of fat. Your cell’s ribosomes read it and make spike proteins, as they read their own mRNA every day.',
				'The mRNA stays in the cytoplasm and is broken down within days. It does not enter the nucleus and cannot change your DNA. Katalin Karikó and Drew Weissman shared the 2023 Nobel Prize for the work that made it possible.'
			],
			callout: {
				kind: 'warn',
				text: 'A common worry is that mRNA vaccines alter your genes. They do not: the mRNA never goes into the nucleus, where your DNA is kept, and it is broken down within days.'
			},
			changes: ['− adenovirus', '+ a fat bubble carrying mRNA', '~ tile 6 lit'],
			metrics: { type: 'mRNA', example: 'Pfizer–BioNTech' },
			scene: { entities: mrnaVaccine() }
		},
		{
			short: 'Why so fast',
			chapter: 'insight',
			title: 'Fast, without skipping steps',
			body: [
				'The speed had real reasons. mRNA and vector methods had been studied for decades, and work on the earlier coronaviruses SARS (2003) and MERS (2012) had shown the spike was the target. The virus’s genome was shared online in January 2020, so design began within days.',
				'Then every <b>trial phase</b> still ran, with tens of thousands of volunteers in phase 3. What changed was the waiting: phases overlapped, factories were built before results were in, trials filled quickly because the virus was everywhere, and regulators reviewed data as it arrived.'
			],
			changes: [
				'− tiles',
				'+ the usual timeline: stages one after another',
				'+ 2020: the same stages, overlapped'
			],
			metrics: { type: 'all types', example: 'COVID-19 vaccines' },
			scene: { entities: phases() }
		},
		{
			short: 'Cold chain',
			chapter: 'technique',
			title: 'Keeping it cold all the way',
			body: [
				'Most vaccines are proteins or delicate germs that heat slowly destroys. From factory to arm they must stay cold, usually at <b>2–8 °C</b>, through stores, vans and clinic fridges: the <b>cold chain</b>. The first Pfizer–BioNTech COVID-19 vaccine needed about −70 °C, far harder to manage; Covishield and Covaxin needed only an ordinary fridge.',
				'Many vials carry a <b>vaccine vial monitor</b>: a square inside a circle that darkens with heat over time. If the square is as dark as the circle or darker, the vial is thrown away. India tracks its vaccine stores and fridge temperatures online with a system called eVIN.'
			],
			changes: [
				'− timeline',
				'+ the cold chain from factory to you',
				'+ two vial monitors: use and discard'
			],
			metrics: { type: 'all types', example: '2–8 °C' },
			scene: { entities: coldChain() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every vaccine shows the immune system an <b>antigen</b> without the disease, so <b>memory cells</b> form.</li><li><b>Live attenuated</b> (measles–rubella, oral polio, BCG); <b>inactivated</b> (injectable polio, rabies, Covaxin); <b>toxoid</b> (tetanus, diphtheria).</li><li><b>Subunit / recombinant</b>: one protein made in yeast (hepatitis B).</li><li><b>Viral vector</b> (Covishield) and <b>mRNA</b> (Pfizer–BioNTech, Moderna) make your own cells build the antigen; mRNA does not enter the nucleus.</li><li>COVID-19 vaccines were fast because of earlier research and overlapping, well-funded phases, not skipped trials.</li><li>The <b>cold chain</b> (mostly 2–8 °C) keeps vaccines working.</li></ul>',
				'So what: the vaccines on a child’s immunisation card use several of these methods side by side.'
			],
			callout: {
				kind: 'next',
				text: 'Next: when immunity misfires, in allergy and autoimmune disease.'
			},
			changes: ['− cold chain', '+ a table of all six types'],
			metrics: { type: 'six types', example: 'one goal' },
			scene: { entities: summary() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'The hepatitis B vaccine contains no virus at all. How is it made?',
			choices: [
				{ text: 'Yeast given the virus’s surface-protein gene makes the protein', correct: true },
				{ text: 'The virus is grown for years until it is weak' },
				{ text: 'The virus is killed with heat' }
			],
			explain: 'It is a recombinant subunit vaccine: yeast makes the hepatitis B surface antigen.'
		},
		{
			kind: 'choice',
			question:
				'Someone worries that an mRNA vaccine will change their DNA. Which fact answers this?',
			choices: [
				{ text: 'The mRNA is made from the person’s own genes' },
				{ text: 'The mRNA enters the nucleus only briefly' },
				{ text: 'The mRNA stays in the cytoplasm and is broken down within days', correct: true }
			],
			explain:
				'The mRNA is read by ribosomes in the cytoplasm and does not enter the nucleus, where DNA is kept.'
		},
		{
			kind: 'choice',
			question:
				'A clinic’s fridge failed over a hot weekend. On one vial the inner square of the monitor is now darker than the circle. What should happen?',
			choices: [
				{ text: 'Use it, since vaccines are not affected by heat' },
				{ text: 'Use it but give a double dose' },
				{ text: 'Put it back in the fridge for a day, then use it' },
				{ text: 'Discard it: it may have stopped working', correct: true }
			],
			explain:
				'A square as dark as or darker than the circle means the vial has had too much heat and should not be used.'
		},
		{
			kind: 'choice',
			question: 'Which type of vaccine is the tetanus shot?',
			choices: [{ text: 'Live attenuated' }, { text: 'Toxoid', correct: true }, { text: 'mRNA' }],
			explain:
				'Tetanus harms through its toxin, so the vaccine is the toxin made harmless, a toxoid.'
		}
	]
};

export default lesson;
