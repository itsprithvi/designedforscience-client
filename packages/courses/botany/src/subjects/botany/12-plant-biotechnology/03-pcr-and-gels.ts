import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { microbe } from '@dfs/kit-bio-2d';
import { card, circle, grid, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 12, pcr-and-gels.
 * The PCR strands, the temperature profile and the agarose gel are built
 * from generic shapes: the kit has no gel entity (the style guide proposes
 * one) and its `dna` ladder cannot show primers on separated strands.
 *
 * Facts (NCERT Class 12 ch. 11; Campbell): denature about 94–95 °C, anneal
 * about 50–65 °C (depends on the primers), extend at 72 °C. Taq polymerase
 * from Thermus aquaticus, a bacterium of hot springs (first isolated from
 * Yellowstone). Kary Mullis conceived PCR in 1983; Nobel Prize in Chemistry
 * 1993. Ideal doubling: 2^30 = 1,073,741,824. Agarose gels: DNA is negatively
 * charged (phosphate groups) and moves towards the positive electrode;
 * smaller fragments move further; stained with ethidium bromide and seen as
 * orange bands under UV light (NCERT). Band distance in the gel is an
 * illustrative log-size rule, not measured data.
 */

type Entities = Record<string, Entity>;

// ── Strands (steps 3–5) ──────────────────────────────────────────────────────
const XL = 110;
const XR = 510;

type Stage = 'double' | 'denature' | 'anneal' | 'extend';

function strands(stage: Stage): Entities {
	const open = stage !== 'double';
	const yT = open ? 160 : 235;
	const yB = open ? 340 : 265;
	const out: Entities = {
		sT: segment(XL, yT, XR, yT, { width: 6, tone: 'unknown' }),
		sB: segment(XL, yB, XR, yB, { width: 6, tone: 'unknown' }),
		sT5: text(XL - 28, yT, '5′', { size: 15, tone: 'muted' }),
		sT3: text(XR + 28, yT, '3′', { size: 15, tone: 'muted' }),
		sB3: text(XL - 28, yB, '3′', { size: 15, tone: 'muted' }),
		sB5: text(XR + 28, yB, '5′', { size: 15, tone: 'muted' }),
		tgt: rect(XL + 80, open ? 380 : 290, 240, 4, { tone: 'given', fill: 1, width: 1 }),
		tgtL: text(XL + 200, open ? 405 : 315, 'target stretch', { size: 15, tone: 'given' })
	};
	for (let i = 0; i < 16; i++) {
		const x = XL + 12 + i * 25;
		out[`r${i}`] = segment(x, yT + 4, x, yB - 4, {
			width: 2,
			tone: 'muted',
			alpha: open ? 0 : 1
		});
	}
	if (stage === 'anneal' || stage === 'extend') {
		const ext = stage === 'extend';
		out.pT = segment(XL + 320, yT + 26, ext ? XL + 80 : XL + 260, yT + 26, {
			width: 6,
			tone: 'accent',
			arrow: ext ? 'end' : undefined
		});
		out.pB = segment(XL + 80, yB - 26, ext ? XL + 320 : XL + 140, yB - 26, {
			width: 6,
			tone: 'accent',
			arrow: ext ? 'end' : undefined
		});
		out.pTL = text(XL + 290, yT + 54, ext ? 'new strand' : 'primer', { size: 15, tone: 'accent' });
		out.pBL = text(XL + 110, yB - 54, ext ? 'new strand' : 'primer', { size: 15, tone: 'accent' });
	}
	return out;
}

/** The cycle's temperature profile with the current stage marked. */
function profile(stage: Stage): Entities {
	const Y = (t: number) => 230 - ((t - 40) / 60) * 130;
	const pts = [560, Y(72), 575, Y(95), 615, Y(95), 630, Y(55), 670, Y(55), 685, Y(72), 760, Y(72)];
	const at: Record<Stage, [number, number, string]> = {
		double: [567, Y(72), 'start'],
		denature: [595, Y(95), '95 °C'],
		anneal: [650, Y(55), '55 °C'],
		extend: [722, Y(72), '72 °C']
	};
	const [mx, my, t] = at[stage];
	return {
		prof: polygon(pts, { open: true, width: 3, tone: 'error' }),
		profT: text(660, 75, 'one cycle: temperature', { size: 15, bold: false }),
		profM: circle(mx, my, 9, { tone: 'error', filled: true }),
		profL1: text(595, 255, 'split', { size: 14, bold: false }),
		profL2: text(650, 255, 'bind', { size: 14, bold: false }),
		profL3: text(722, 255, 'build', { size: 14, bold: false }),
		temp: text(660, 310, t, { size: 30, tone: 'error' })
	};
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		leaf: polygon([120, 250, 150, 200, 190, 190, 175, 240, 120, 250], {
			tone: 'result',
			fill: 0.4,
			width: 2
		}),
		leafL: text(160, 290, 'a speck of leaf', { size: 15, bold: false }),
		tube: glass('tube', 330, 330, { w: 46, h: 180, fill: 0.25 }),
		tubeL: text(330, 360, 'its DNA', { size: 15, bold: false }),
		a: segment(390, 240, 500, 240, { arrow: 'end', width: 3, tone: 'muted' }),
		aL: text(445, 215, 'one afternoon', { size: 15, bold: false }),
		q: text(630, 150, '?', { size: 44, tone: 'unknown' }),
		big: text(630, 240, '1,000,000,000 copies', { size: 22, tone: 'unknown' }),
		big2: text(630, 275, 'of one gene', { size: 16, bold: false }),
		foot: text(400, 405, 'no cells, no bacteria: only a tube and a hot-and-cold machine', {
			size: 16
		})
	};
}

// ── Step 2: the mix ──────────────────────────────────────────────────────────
function mix(): Entities {
	return {
		tube: glass('tube', 150, 360, { w: 60, h: 230, fill: 0.3 }),
		tubeL: text(150, 395, 'PCR tube', { size: 15, bold: false }),
		recipe: panel(
			280,
			80,
			490,
			[
				'template: the DNA that holds the target',
				'two primers: short single strands (about 20 bases)',
				'that match the two ends of the target',
				'DNA polymerase that survives heat',
				'nucleotides (A, T, G, C) and a buffer with Mg²⁺'
			],
			{ title: 'What goes in', size: 15, lineH: 36, highlight: 1 }
		),
		machine: text(525, 380, 'The tube sits in a thermal cycler, which heats and cools it', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 6: Taq ──────────────────────────────────────────────────────────────
function taq(): Entities {
	const steam: Entities = {};
	[150, 200, 250].forEach((x, i) => {
		steam[`st${i}`] = polygon([x, 200, x + 8, 185, x, 170, x + 8, 155], {
			open: true,
			tone: 'muted',
			width: 2
		});
	});
	return {
		pool: polygon([70, 230, 330, 230, 300, 290, 100, 290], { tone: 'blue', fill: 0.3, width: 2 }),
		...steam,
		poolL: text(200, 320, 'hot spring, Yellowstone', { size: 15, bold: false }),
		bug: microbe(200, 385, 'bacillus', { s: 0.35, hide: ['flagellum', 'pili', 'plasmids'] }),
		bugL: text(560, 110, '$\\textit{Thermus aquaticus}$ lives in water at about 70 °C', {
			size: 16
		}),
		info: panel(
			400,
			150,
			370,
			[
				'its polymerase, Taq, survives 95 °C',
				'it works best near 72 °C',
				'1983: Kary Mullis’s idea for PCR',
				'1993: Nobel Prize in Chemistry'
			],
			{ title: 'Taq polymerase', size: 15, lineH: 36 }
		)
	};
}

// ── Step 7: doubling ─────────────────────────────────────────────────────────
function doubling(n: number) {
	const k = Math.max(0, Math.min(30, Math.round(n)));
	const copies = 2 ** k;
	return {
		scene: {
			entities: {
				g: grid(60, 100, 8, 8, {
					cell: 30,
					shaded: Math.min(64, copies),
					tone: 'unknown',
					dots: true
				}),
				gL: text(180, 375, 'each dot: one copy', { size: 15, bold: false }),
				gL2: text(180, 400, 'the grid is full after 6 cycles', { size: 15, bold: false }),
				big: text(560, 115, copies.toLocaleString('en-US'), { size: 34, tone: 'unknown' }),
				bigL: text(560, 160, `copies after ${k} cycle${k === 1 ? '' : 's'}`, { size: 16 }),
				rule: panel(
					370,
					200,
					400,
					[
						'each cycle: × 2',
						'10 cycles: 2¹⁰ = 1,024',
						'20 cycles: 2²⁰ ≈ 1 million',
						'30 cycles: 2³⁰ ≈ 1 billion'
					],
					{
						title: 'Doubling, ideal case',
						size: 15,
						lineH: 36,
						highlight: k >= 30 ? 3 : k >= 20 ? 2 : k >= 10 ? 1 : 0
					}
				)
			}
		},
		metrics: { copies: copies.toLocaleString('en-US'), temp: '72 °C' }
	};
}

// ── Steps 8–9: gel ───────────────────────────────────────────────────────────
const GX = 160;
const GW = 480;
const WELL = 120;
const LADDER = [3000, 2000, 1000, 500, 250, 100];

/** Distance a band has run (illustrative: falls with log of size). */
const run = (bp: number, t: number) => t * (270 - 110 * Math.log10(bp / 100));

function gel(
	t: number,
	lanes: { label: string; sizes: number[] }[],
	key: string,
	stain = false
): Entities {
	const out: Entities = {
		slab: rect(GX, 95, GW, 300, {
			tone: stain ? 'given' : 'blue',
			fill: stain ? 0.12 : 0.08,
			width: 2
		}),
		neg: text(GX - 35, 110, '−', { size: 30, tone: 'ink' }),
		pos: text(GX - 35, 385, '+', { size: 30, tone: 'error' }),
		dir: segment(GX + GW + 40, 130, GX + GW + 40, 360, { arrow: 'end', width: 3, tone: 'muted' }),
		dirL: text(GX + GW + 75, 245, 'DNA', { size: 15, tone: 'muted' }),
		dirL2: text(GX + GW + 75, 268, 'moves', { size: 15, tone: 'muted' })
	};
	const lw = GW / lanes.length;
	lanes.forEach((ln, i) => {
		const cx = GX + lw * (i + 0.5);
		out[`w${i}`] = rect(cx - 30, WELL - 14, 60, 10, { tone: 'muted', fill: 0.5, width: 1.5 });
		out[`wl${i}`] = text(cx, 75, ln.label, { size: 15, bold: i === 0 ? false : true });
		ln.sizes.forEach((bp, j) => {
			out[`${key}${i}b${j}`] = rect(cx - 28, WELL - 8 + run(bp, t), 56, 7, {
				tone: stain ? 'accent' : 'unknown',
				fill: 0.9,
				width: 1
			});
		});
	});
	return out;
}

function running(t: number) {
	const tt = Math.max(0, Math.min(1, t));
	const lanes = [
		{ label: 'ladder', sizes: LADDER },
		{ label: 'sample', sizes: [500] },
		{ label: 'sample', sizes: [2000, 250] }
	];
	const e = gel(tt, lanes, 'g');
	const lw = GW / 3;
	if (tt > 0.6)
		LADDER.forEach((bp, j) => {
			e[`sz${j}`] = text(GX + lw * 0.5 - 52, WELL - 4 + run(bp, tt), String(bp), {
				size: 14,
				anchor: 'end',
				bold: false
			});
		});
	return {
		scene: { entities: e },
		metrics: { copies: '≈ 1 billion', temp: `${Math.round(tt * 40)} min` }
	};
}

function reading(): Entities {
	const lanes = [
		{ label: 'ladder', sizes: LADDER },
		{ label: 'plant A', sizes: [] },
		{ label: 'plant B', sizes: [500] },
		{ label: 'no DNA', sizes: [] }
	];
	return {
		...gel(1, lanes, 'r', true),
		sz: text(GX + 60 - 34, WELL - 4 + run(500, 1), '500', { size: 14, anchor: 'end', bold: false }),
		bL: text(400, 425, 'plant B carries the 500-base-pair transgene; plant A does not', {
			size: 15,
			tone: 'accent'
		})
	};
}

// ── Step 10: RT-PCR and uses ─────────────────────────────────────────────────
function uses(): Entities {
	return {
		c1: card(120, 110, 'RNA (e.g. a virus)', { w: 190, h: 50, size: 15, tone: 'accent' }),
		a1: segment(220, 110, 300, 110, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a1L: text(260, 60, 'reverse transcriptase', { size: 14, bold: false }),
		c2: card(380, 110, 'DNA copy', { w: 140, h: 50, size: 15, tone: 'unknown' }),
		a2: segment(455, 110, 530, 110, { arrow: 'end', width: 2.5, tone: 'muted' }),
		c3: card(630, 110, 'PCR', { w: 170, h: 50, size: 15, tone: 'error' }),
		rt: text(400, 175, 'RT-PCR: the standard lab test for COVID-19', { size: 16 }),
		list: panel(
			150,
			220,
			500,
			[
				'check that a GM plant carries its new gene',
				'detect plant viruses before symptoms show',
				'tell crop varieties and seed lots apart',
				'identify a species from a scrap of tissue'
			],
			{ title: 'PCR in plant science', size: 15, lineH: 36 }
		)
	};
}

function recapScene(): Entities {
	return {
		...strands('extend'),
		...profile('extend'),
		cyc: text(648, 380, '× 30 cycles ≈ 1 billion copies', { size: 16, tone: 'unknown' })
	};
}

const lesson: LessonInput = {
	id: 'pcr-and-gels',
	title: 'PCR and gel electrophoresis',
	summary:
		'From one DNA molecule to about a billion copies in an afternoon: the three temperatures of PCR, the hot-spring enzyme that made it practical, and the gel that sorts DNA by size.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['recombinant-dna', 'dna-replication'],
	metrics: [
		{ key: 'temp', label: 'Temperature or run time' },
		{ key: 'copies', label: 'Copies' }
	],
	goals: [
		{ text: 'List what goes into a PCR tube and why', step: 2 },
		{ text: 'Describe the three steps of a PCR cycle and their temperatures', step: 5 },
		{ text: 'Calculate the number of copies after n cycles', step: 7 },
		{ text: 'Explain how a gel sorts DNA by size and how to read it', step: 9 }
	],
	steps: [
		{
			short: 'A billion copies',
			chapter: 'problem',
			title: 'From one molecule to a billion',
			body: [
				'A speck of leaf holds very little DNA, far too little to study one gene in it. Yet a lab can test that speck for a particular gene by the end of the day.',
				'It does so by copying one short stretch of DNA, again and again, until there are about a billion copies. <b>How do you copy DNA in a tube, with no living cell to do it?</b>'
			],
			changes: ['+ a speck of leaf and its DNA', '+ a billion copies, and a question mark'],
			metrics: { temp: '?', copies: '1' },
			scene: { entities: opening() }
		},
		{
			short: 'The mix',
			chapter: 'technique',
			title: 'What goes into the tube',
			body: [
				'Cells copy DNA with the enzyme <b>DNA polymerase</b>, which builds a new strand on an old one. But it cannot start from nothing: it can only add to a short strand already paired with the template.',
				'So the tube gets two <b>primers</b>: short single strands of DNA, made to order, that match the two ends of the target stretch. Add the polymerase, plenty of the four nucleotides, and the DNA. The method is the <b>polymerase chain reaction</b>, <b>PCR</b>.'
			],
			changes: ['− leaf', '+ a PCR tube and its ingredients'],
			metrics: { temp: '?', copies: '1' },
			scene: { entities: mix() }
		},
		{
			short: 'Split: 95 °C',
			chapter: 'derive',
			title: 'Step 1: heat splits the strands',
			body: [
				'Heat the tube to about 94–95 °C. The hydrogen bonds between the bases break and the two strands of every DNA molecule come apart. This is <b>denaturation</b>.',
				'Each single strand can now act as a template.'
			],
			changes: [
				'+ a DNA molecule and the target stretch',
				'+ a temperature profile',
				'~ the strands separate'
			],
			metrics: { temp: '95 °C', copies: '1' },
			scene: { entities: { ...strands('denature'), ...profile('denature') } }
		},
		{
			short: 'Bind: 55 °C',
			chapter: 'derive',
			title: 'Step 2: cool, and the primers stick',
			body: [
				'Cool to about 50–65 °C, depending on the primers. Each primer pairs with its matching bases at one end of the target, one on each strand. This is <b>annealing</b>.',
				'There are vastly more primer molecules than DNA strands, so the primers bind before the long strands can pair up again.'
			],
			changes: ['+ a primer on each strand', '~ marker moves to 55 °C'],
			metrics: { temp: '55 °C', copies: '1' },
			scene: { entities: { ...strands('anneal'), ...profile('anneal') } }
		},
		{
			short: 'Build: 72 °C',
			chapter: 'derive',
			title: 'Step 3: the polymerase builds',
			body: [
				'Warm to 72 °C. The polymerase adds nucleotides to the 3′ end of each primer, copying the template as it goes. This is <b>extension</b>.',
				'Where there was one double-stranded molecule, there are now two. One cycle, about 2–5 minutes, is done; the machine goes straight back to 95 °C.'
			],
			callout: {
				kind: 'tip',
				text: 'The two new strands grow in opposite directions, because each strand of DNA runs the opposite way to its partner. A polymerase only ever adds to a 3′ end.'
			},
			changes: ['~ primers grow into new strands', '~ marker moves to 72 °C'],
			metrics: { temp: '72 °C', copies: '2' },
			scene: { entities: { ...strands('extend'), ...profile('extend') } }
		},
		{
			short: 'Taq',
			chapter: 'insight',
			title: 'An enzyme from a hot spring',
			body: [
				'Heating to 95 °C destroys most enzymes. In the first PCRs, fresh polymerase had to be added after every heating.',
				'The fix came from <i>Thermus aquaticus</i>, a bacterium from the hot springs of Yellowstone in the USA. Its polymerase, <b>Taq polymerase</b>, survives the heat, so it is added once at the start. Kary Mullis came up with PCR in 1983 and shared the 1993 Nobel Prize in Chemistry for it.'
			],
			changes: ['− strands and profile', '+ a hot spring and its bacterium'],
			metrics: { temp: '95 °C', copies: '2' },
			scene: { entities: taq() }
		},
		{
			short: 'Doubling',
			chapter: 'derive',
			title: 'The answer: doubling, thirty times',
			body: [
				'Each cycle doubles the copies of the target: 1, 2, 4, 8… After $n$ cycles there are up to $2^n$. Drag the slider.',
				'Thirty cycles give $2^{30} = 1{,}073{,}741{,}824$, about a billion, in two or three hours. That is how one speck of leaf gives enough DNA to see.'
			],
			callout: {
				kind: 'warn',
				text: 'This is the ideal case. Real PCR is a little less than perfect each cycle, and it slows to a stop as primers and nucleotides run out.'
			},
			changes: ['− hot spring', '+ a grid of copies', '+ a slider for cycles'],
			metrics: doubling(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Cycles', min: 0, max: 30, step: 1, value: 0 }]
			},
			scene: doubling(0).scene,
			live: (v) => doubling(Number(v.n) || 0)
		},
		{
			short: 'The gel',
			chapter: 'technique',
			title: 'A race through jelly',
			body: [
				'To see the DNA, load it into wells at one end of a slab of <b>agarose</b>, a jelly made from seaweed, and switch on a current. DNA carries negative charges on its phosphate groups, so it moves towards the <b>positive</b> electrode. Drag the slider to run the gel.',
				'The jelly is a mesh. Short pieces slip through quickly; long ones are held back. So DNA is sorted by size. A <b>ladder</b> of pieces of known size runs beside the samples as a ruler. This is <b>gel electrophoresis</b>.'
			],
			changes: ['− grid', '+ a gel with three lanes', '+ a slider for running time'],
			metrics: running(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Running time', min: 0, max: 1, step: 0.1, value: 1 }]
			},
			scene: running(1).scene,
			live: (v) => running(Number.isFinite(Number(v.t)) ? Number(v.t) : 1)
		},
		{
			short: 'Reading it',
			chapter: 'prove',
			title: 'Is the new gene there?',
			body: [
				'DNA is invisible in the gel until it is stained, classically with ethidium bromide, which glows orange under ultraviolet light. Each band is millions of DNA pieces of the same size.',
				'Here, primers for a transgene were used on DNA from two plants. Only plant B gives a band, level with the 500 on the ladder: it carries the gene. The lane with no DNA stays empty, which shows nothing contaminated the mix. Bands can be cut out of the gel to recover the DNA (<b>elution</b>).'
			],
			changes: ['~ gel stained', '~ lanes: ladder, plant A, plant B, no DNA'],
			metrics: { temp: '40 min', copies: '≈ 1 billion' },
			scene: { entities: reading() }
		},
		{
			short: 'RT-PCR',
			chapter: 'explore',
			title: 'Copying RNA too',
			body: [
				'PCR copies DNA. To find an RNA virus, the enzyme <b>reverse transcriptase</b> first makes a DNA copy of its RNA, then PCR copies that. This is <b>RT-PCR</b>, the standard laboratory test for COVID-19.',
				'In plant science, PCR checks transgenes, catches plant viruses early and tells crop varieties apart.'
			],
			changes: ['− gel', '+ RNA → DNA → PCR', '+ uses in plant science'],
			metrics: { temp: '40 min', copies: '≈ 1 billion' },
			scene: { entities: uses() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>PCR</b> copies one stretch of DNA in a tube: template, two <b>primers</b>, nucleotides and a heat-proof polymerase.</li><li>Each cycle: <b>denature</b> (about 94–95 °C), <b>anneal</b> (about 50–65 °C), <b>extend</b> (72 °C).</li><li><b>Taq polymerase</b> from the hot-spring bacterium <i>Thermus aquaticus</i>; Kary Mullis, 1983; Nobel Prize 1993.</li><li>Copies double each cycle: $2^{30} \\approx 10^9$ after 30 cycles (ideal case).</li><li><b>Gel electrophoresis</b>: negative DNA moves to the + electrode; small pieces go furthest; compare with a <b>ladder</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: putting genes into crops. What Bt cotton and Golden Rice are, and what the evidence says about them.'
			},
			changes: ['− uses', '+ one cycle, once more'],
			metrics: { temp: '72 °C', copies: '≈ 1 billion' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A PCR starts with 10 copies of a target and doubles perfectly every cycle. How many copies are there after 10 cycles?',
			answer: 10240,
			unit: 'copies',
			explain: 'Each copy becomes $2^{10} = 1024$ copies, so 10 copies become 10,240.'
		},
		{
			kind: 'choice',
			question: 'Why does PCR use Taq polymerase rather than a polymerase from human cells?',
			choices: [
				{ text: 'Taq copies DNA without needing primers' },
				{ text: 'Taq is not destroyed by the repeated heating to about 95 °C', correct: true },
				{ text: 'Taq works only at room temperature, which saves energy' },
				{ text: 'Human polymerase cannot copy plant DNA' }
			],
			explain:
				'Taq comes from a hot-spring bacterium, so it survives the denaturing step and only needs adding once.'
		},
		{
			kind: 'choice',
			question: 'On a gel, band X has run further from the wells than band Y. What can you say?',
			choices: [
				{ text: 'X is a shorter piece of DNA than Y', correct: true },
				{ text: 'X carries more negative charge per base than Y' },
				{ text: 'X is a longer piece of DNA than Y' },
				{ text: 'X contains more copies than Y' }
			],
			explain:
				'All DNA has about the same charge per length, so the gel sorts by size: short pieces slip through the mesh fastest.'
		},
		{
			kind: 'choice',
			question: 'A student loads DNA into wells next to the positive electrode. What happens?',
			choices: [
				{ text: 'The DNA runs through the gel as normal' },
				{
					text: 'The DNA moves out of the wells away from the gel, so no bands appear in it',
					correct: true
				},
				{ text: 'The small pieces move one way and the large pieces the other' }
			],
			explain:
				'DNA is negatively charged and moves towards the positive electrode, so wells must sit at the negative end.'
		}
	]
};

export default lesson;
