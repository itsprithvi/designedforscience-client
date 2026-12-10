import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { leaf, microbe } from '@dfs/kit-bio-2d';
import { card, circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 00, viruses-on-the-edge.
 * Built from generic shapes (no kit entity for them): the tobacco mosaic
 * virus rod (capsid stripes round a violet RNA helix), the filter funnel,
 * TMV crystals, a viroid loop, and the simplified plant cell in step 7
 * (wall, membrane, central vacuole, nucleus in the band of cytoplasm, so
 * the new viruses can be drawn in the cytoplasm and not in the vacuole).
 *
 * Facts (NCERT Class 11 ch. 2; Campbell): Ivanowsky 1892, sap through a
 * bacteria-proof filter still infective; Beijerinck 1898, "contagium vivum
 * fluidum", the agent multiplies only in living tissue; Stanley 1935
 * crystallised TMV; TMV was first seen with an electron microscope in 1939;
 * TMV is a rod about 300 nm × 18 nm, single-stranded RNA in a helical
 * protein coat; viroids: Diener 1971, potato spindle tuber disease, free RNA
 * with no protein coat.
 */

type Entities = Record<string, Entity>;

// ── Shapes ───────────────────────────────────────────────────────────────────
/** A TMV rod centred at (cx, cy): stripes = protein subunits, violet = RNA. */
function tmv(id: string, cx: number, cy: number, len: number, wid: number, cut = false): Entities {
	const x0 = cx - len / 2;
	const out: Entities = {
		[`${id}Body`]: rect(x0, cy - wid / 2, cut ? len * 0.8 : len, wid, {
			tone: 'teal',
			fill: 0.3,
			width: 2
		})
	};
	const n = Math.max(4, Math.round((cut ? len * 0.8 : len) / 14));
	const step = (cut ? len * 0.8 : len) / n;
	const stripes: number[] = [];
	for (let i = 1; i < n; i++) stripes.push(x0 + i * step);
	stripes.forEach((x, i) => {
		out[`${id}S${i}`] = segment(x, cy - wid / 2, x - Math.min(8, wid * 0.3), cy + wid / 2, {
			width: 1,
			tone: 'teal'
		});
	});
	if (cut) {
		const pts: number[] = [];
		const a = wid * 0.3;
		for (let x = x0 + len * 0.78; x <= x0 + len; x += 4)
			pts.push(x, cy + Math.sin((x - x0) / 6) * a);
		out[`${id}Rna`] = polygon(pts, { open: true, tone: 'unknown', width: 3 });
	}
	return out;
}

function mottled(id: string, x: number, y: number, s: number, sick: boolean): Entities {
	const out: Entities = { [id]: leaf(x, y, 'simple', { s, hide: ['petiole'] }) };
	if (!sick) return out;
	// Pale patches inside the blade (offsets at s = 1; the blade spans about y −130…+85).
	const spots: [number, number, number][] = [
		[-18, -60, 16],
		[24, -25, 18],
		[-26, 12, 19],
		[18, 42, 16]
	];
	spots.forEach(([dx, dy, r], i) => {
		const cx = x + dx * s;
		const cy = y + dy * s;
		const pts: number[] = [];
		for (let k = 0; k < 7; k++) {
			const a = (Math.PI * 2 * k) / 7 + i;
			const rr = r * s * (k % 2 ? 0.75 : 1);
			pts.push(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
		}
		out[`${id}P${i}`] = polygon(pts, { tone: 'given', fill: 0.6, width: 0 });
	});
	return out;
}

function funnel(): Entities {
	return {
		fun: polygon([330, 120, 470, 120, 412, 200, 412, 235, 388, 235, 388, 200], {
			tone: 'muted',
			fill: 0.08,
			width: 2
		}),
		filt: segment(345, 145, 455, 145, { width: 4, tone: 'given', dashed: true }),
		filtL: text(400, 92, 'filter: pores smaller than any bacterium', { size: 15 }),
		drop: circle(400, 262, 6, { tone: 'result', filled: true }),
		bk: glass('beaker', 400, 370, { w: 100, h: 80, fill: 0.5, liquid: 'result', liquidAlpha: 0.2 }),
		bkL: text(400, 400, 'filtered sap', { size: 15, bold: false })
	};
}

// ── Steps ────────────────────────────────────────────────────────────────────
function opening(sick2: boolean, extra: Entities = {}): Entities {
	return {
		...mottled('l1', 130, 210, 0.7, true),
		l1L: text(130, 360, 'leaf with mosaic disease', { size: 15 }),
		a1: segment(195, 190, 320, 150, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a1L: text(250, 140, 'crushed sap', { size: 14, bold: false }),
		...funnel(),
		a2: segment(455, 340, 590, 270, { arrow: 'end', width: 2.5, tone: 'muted' }),
		...mottled('l2', 670, 210, 0.7, sick2),
		l2L: text(670, 360, sick2 ? 'healthy leaf: now diseased' : 'healthy leaf', { size: 15 }),
		...extra
	};
}

function ivanowsky(): Entities {
	return opening(true, {
		r0: microbe(372, 134, 'bacillus', { s: 0.13, hide: ['flagellum', 'pili'] }),
		r1: microbe(428, 134, 'bacillus', { s: 0.13, hide: ['flagellum', 'pili'] }),
		who: card(670, 70, 'Ivanowsky, 1892', { w: 190, h: 44, size: 16, tone: 'unknown' }),
		guess: text(640, 400, 'a poison? very tiny bacteria?', { size: 15, tone: 'unknown' })
	});
}

function beijerinck(): Entities {
	const out: Entities = {
		who: card(400, 50, 'Beijerinck, 1898', { w: 200, h: 44, size: 16, tone: 'unknown' }),
		barL1: text(30, 305, 'the agent', { size: 14, anchor: 'start', tone: 'error' }),
		barL2: text(30, 375, 'a poison would', { size: 14, anchor: 'start', bold: false }),
		barL3: text(30, 395, 'fade like this', { size: 14, anchor: 'start', bold: false })
	};
	[200, 360, 520, 680].forEach((x, i) => {
		Object.assign(out, mottled(`c${i}`, x, 175, 0.4, true));
		out[`bar${i}`] = rect(x - 50, 290, 100, 26, { tone: 'error', fill: 0.5, width: 1.5 });
		const w = 100 / 2 ** (i * 1.5);
		out[`pz${i}`] = rect(x - 50, 360, Math.max(2, w), 26, {
			tone: 'muted',
			fill: 0.3,
			width: 1.5,
			dashed: true
		});
		if (i < 3)
			out[`ca${i}`] = segment(x + 35, 175, x + 125, 175, { arrow: 'end', width: 2, tone: 'muted' });
	});
	out.tag = text(440, 250, 'sap from each leaf infects the next: just as strong every time', {
		size: 15
	});
	return out;
}

function crystals(): Entities {
	const out: Entities = {
		who: card(200, 70, 'Stanley, 1935', { w: 180, h: 44, size: 16, tone: 'unknown' }),
		cL: text(200, 330, 'crystals of TMV', { size: 15 }),
		arr: segment(330, 230, 520, 230, { arrow: 'end', width: 3, tone: 'error' }),
		arrL: text(425, 205, 'rubbed on a leaf', { size: 14, bold: false }),
		...mottled('lf', 630, 220, 0.7, true),
		lfL: text(630, 370, 'mosaic disease again', { size: 15 })
	};
	const needles: [number, number, number][] = [
		[150, 230, 20],
		[190, 210, -15],
		[230, 240, 35],
		[175, 270, -40],
		[245, 195, 10],
		[120, 270, 60]
	];
	needles.forEach(([x, y, t], i) => {
		out[`nd${i}`] = {
			...polygon(
				[x - 45, y, x - 30, y - 6, x + 30, y - 6, x + 45, y, x + 30, y + 6, x - 30, y + 6],
				{
					tone: 'blue',
					fill: 0.25,
					width: 1.5
				}
			),
			turn: t,
			origin: [x, y]
		};
	});
	return out;
}

function structure(): Entities {
	return {
		...tmv('v', 400, 200, 600, 40, true),
		capL: text(300, 140, 'protein coat (capsid): many identical subunits', { size: 15 }),
		capA: segment(300, 155, 300, 176, { arrow: 'end', width: 1.5 }),
		rnaL: text(640, 270, 'RNA (genes)', { size: 15, tone: 'unknown' }),
		rnaA: segment(640, 255, 640, 214, { arrow: 'end', width: 1.5, tone: 'unknown' }),
		len: segment(100, 250, 580, 250, { arrow: 'both', width: 1.5, tone: 'muted' }),
		lenL: text(340, 272, 'about 300 nm long, 18 nm wide', { size: 15, bold: false }),
		scale: text(
			400,
			360,
			'A bacterium such as E. coli is about 2,000 nm long. This rod is far too thin to see',
			{
				size: 15,
				bold: false
			}
		),
		scale2: text(400, 386, 'with a light microscope', { size: 15, bold: false })
	};
}

function kinds(): Entities {
	return {
		...tmv('v', 200, 120, 280, 20, true),
		vL: text(200, 160, 'tobacco mosaic virus: rod', { size: 15 }),
		env: microbe(590, 130, 'virus', { s: 0.6 }),
		envL: text(590, 215, 'a virus with an envelope', { size: 15 }),
		na: panel(
			140,
			250,
			520,
			[
				'Plant viruses: usually single-stranded RNA',
				'Viruses of bacteria: usually double-stranded DNA',
				'Animal viruses: RNA or DNA'
			],
			{ title: 'DNA or RNA, never both', size: 16, lineH: 36 }
		)
	};
}

// Step 7: a simplified plant cell with the virus at four stages.
function infection(stage: number): Entities {
	const st = Math.max(1, Math.min(4, Math.round(stage)));
	const out: Entities = {
		wall: rect(220, 110, 360, 230, { tone: 'result', fill: 0.06, width: 4 }),
		mem: rect(229, 119, 342, 212, { tone: 'teal', fill: 0.08, width: 1.5 }),
		vac: rect(290, 152, 270, 146, { tone: 'blue', fill: 0.14, width: 1.5 }),
		nuc: circle(258, 225, 18, { tone: 'unknown', filled: true }),
		cellL: text(400, 360, 'a leaf cell (simplified)', { size: 14, bold: false }),
		vacL: text(425, 225, 'vacuole', { size: 14, bold: false })
	};
	const CAPTION = [
		'',
		'1. TMV enters through a small wound, such as a scratch',
		'2. Its coat comes off and the RNA is free in the cell',
		'3. The viral RNA is copied and new coat protein made',
		'4. New viruses assemble, then spread to other cells'
	];
	out.cap = text(400, 400, CAPTION[st]!, { size: 16, tone: 'accent' });
	if (st === 1) {
		Object.assign(out, tmv('in', 660, 90, 80, 10));
		out.bite = segment(640, 104, 585, 125, { arrow: 'end', width: 2, tone: 'error' });
	}
	const squiggle = (id: string, x: number, y: number) => {
		const pts: number[] = [];
		for (let i = 0; i <= 10; i++) pts.push(x + i * 4, y + Math.sin(i) * 4);
		out[id] = polygon(pts, { open: true, tone: 'unknown', width: 2.5 });
	};
	if (st === 2) squiggle('rna0', 300, 135);
	if (st === 3) {
		[300, 360, 420, 480].forEach((x, i) => squiggle(`rna${i}`, x, 135));
		[310, 380, 450].forEach((x, i) => {
			out[`cp${i}`] = rect(x, 307, 16, 8, { tone: 'teal', fill: 0.5, width: 1 });
		});
	}
	if (st === 4) {
		[310, 360, 410, 460, 510].forEach((x, i) => Object.assign(out, tmv(`t${i}`, x, 135, 36, 7)));
		[310, 360, 410, 460, 510].forEach((x, i) => Object.assign(out, tmv(`b${i}`, x, 314, 36, 7)));
		out.out = segment(575, 225, 640, 225, { arrow: 'end', width: 2.5, tone: 'error' });
		out.outL = text(700, 225, 'next cell', { size: 14, bold: false });
	}
	return out;
}

function aliveOrNot(): Entities {
	return {
		tab: table(
			65,
			60,
			[
				['', 'Outside a cell', 'Inside a cell'],
				['Made of cells', 'no', 'no'],
				['Metabolism', 'none', 'uses the cell’s'],
				['Makes copies', 'no', 'yes, by the cell'],
				['Has genes', 'yes', 'yes']
			],
			{ colW: [250, 200, 220], rowH: 50, header: true, size: 17 }
		),
		edge: text(400, 345, 'Lifeless outside a cell, lifelike inside one', {
			size: 18,
			tone: 'unknown'
		}),
		edge2: text(400, 380, 'Viruses sit outside all five kingdoms', { size: 16, bold: false })
	};
}

function viroid(): Entities {
	const loop: number[] = [];
	for (let i = 0; i <= 24; i++) {
		const a = (Math.PI * 2 * i) / 24;
		loop.push(400 + Math.cos(a) * 70, 280 + Math.sin(a) * 9);
	}
	return {
		...tmv('v', 400, 130, 280, 20, true),
		vL: text(400, 170, 'virus: RNA inside a protein coat', { size: 15 }),
		vd: polygon(loop, { tone: 'unknown', width: 3 }),
		vdL: text(400, 315, 'viroid: a small loop of bare RNA, no coat', { size: 15, tone: 'unknown' }),
		who: card(400, 385, 'Diener, 1971: potato spindle tuber disease', {
			w: 420,
			h: 44,
			size: 15,
			tone: 'muted'
		})
	};
}

function answer(): Entities {
	return opening(true, {
		...tmv('pass', 400, 175, 26, 5),
		passA: segment(400, 185, 400, 245, { arrow: 'end', width: 1.5, tone: 'unknown' }),
		passL: text(520, 170, 'virus rods', { size: 14, tone: 'unknown' }),
		passL2: text(520, 190, 'slip through', { size: 14, tone: 'unknown' })
	});
}

function recapScene(): Entities {
	return {
		...tmv('v', 400, 190, 600, 40, true),
		capL: text(300, 130, 'protein coat (capsid)', { size: 16 }),
		capA: segment(300, 145, 300, 166, { arrow: 'end', width: 1.5 }),
		rnaL: text(640, 260, 'RNA', { size: 16, tone: 'unknown' }),
		rnaA: segment(640, 245, 640, 204, { arrow: 'end', width: 1.5, tone: 'unknown' }),
		foot: text(400, 330, 'copies itself only inside a living cell', { size: 17 })
	};
}

const lesson: LessonInput = {
	id: 'viruses-on-the-edge',
	title: 'Viruses: alive or not?',
	summary:
		'Sap from a diseased tobacco leaf still infects after passing through a filter that stops every bacterium. What got through? Viruses, and the even smaller viroids.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['bacteria-everywhere'],
	metrics: [
		{ key: 'agent', label: 'What passed the filter' },
		{ key: 'size', label: 'TMV size' }
	],
	goals: [
		{ text: 'Tell how viruses were discovered, from Ivanowsky to Stanley', step: 4 },
		{ text: 'Describe a virus: DNA or RNA in a protein coat', step: 5 },
		{ text: 'Explain why viruses sit on the edge of life', step: 8 },
		{ text: 'Say how a viroid differs from a virus', step: 9 }
	],
	steps: [
		{
			short: 'Through the filter',
			chapter: 'problem',
			title: 'Something smaller than bacteria',
			body: [
				'Tobacco plants sometimes get <b>mosaic disease</b>: their leaves turn mottled, pale and dark green in patches. Crush a sick leaf and rub its sap on a healthy one, and the healthy leaf falls sick too.',
				'Now pour the sap through a filter whose holes are too small for any bacterium. The filtered sap still passes on the disease. <b>What got through?</b>'
			],
			changes: ['+ a diseased leaf', '+ a filter', '+ a healthy leaf'],
			metrics: { agent: '?', size: '?' },
			scene: { entities: opening(false, { q: text(670, 400, '?', { size: 34, tone: 'unknown' }) }) }
		},
		{
			short: 'Ivanowsky, 1892',
			chapter: 'derive',
			title: 'A germ that slips through filters',
			body: [
				'In 1892 the Russian scientist <b>Dmitri Ivanowsky</b> did this experiment. Bacteria stayed on the filter, but the clear liquid below still infected healthy tobacco.',
				'He guessed it was a poison made by bacteria, or bacteria too tiny to be stopped. Nobody could see anything in the liquid with a microscope.'
			],
			changes: ['+ bacteria caught on the filter', '~ the healthy leaf falls sick'],
			metrics: { agent: '?', size: 'smaller than bacteria' },
			scene: { entities: ivanowsky() }
		},
		{
			short: 'Beijerinck, 1898',
			chapter: 'prove',
			title: 'How do we know it multiplies?',
			body: [
				'In 1898 the Dutch microbiologist <b>Martinus Beijerinck</b> passed the sap from leaf to leaf. A poison gets weaker each time it is diluted. This agent stayed just as strong, so it must be <b>multiplying</b>, but only inside living leaves, never in sap in a flask.',
				'He called it <i>contagium vivum fluidum</i>, “contagious living fluid”. Such agents were named <b>viruses</b>, from a Latin word for poison.'
			],
			changes: [
				'− filter',
				'+ a chain of leaves infecting each other',
				'+ bars: same strength, unlike a poison'
			],
			metrics: { agent: 'a virus', size: 'smaller than bacteria' },
			scene: { entities: beijerinck() }
		},
		{
			short: 'Stanley, 1935',
			chapter: 'prove',
			title: 'A germ you can crystallise',
			body: [
				'In 1935 the American chemist <b>Wendell Stanley</b> purified the tobacco mosaic virus, <b>TMV</b>, and got <b>crystals</b>, like crystals of salt or sugar. No living thing can be stored as a crystal.',
				'Yet the crystals, rubbed on a leaf, caused mosaic disease again. Later work showed they were made of protein with a small amount of RNA, a molecule that carries genes.'
			],
			changes: ['− leaf chain', '+ TMV crystals', '+ a leaf they infect'],
			metrics: { agent: 'a virus', size: 'smaller than bacteria' },
			scene: { entities: crystals() }
		},
		{
			short: 'What a virus is',
			chapter: 'explore',
			title: 'Genes in a protein coat',
			body: [
				'A virus is not a cell. It is a set of genes, in <b>RNA or DNA</b>, packed inside a coat of protein called the <b>capsid</b>. The capsid is built from many identical units, <b>capsomeres</b>.',
				'TMV is a rod about 300 nm long and 18 nm wide (1 nm is a millionth of a millimetre). Its protein units wind round a single strand of RNA.'
			],
			callout: {
				kind: 'insight',
				text: 'Viruses are far too small for a light microscope. TMV was first seen in 1939, with the new electron microscope.'
			},
			changes: ['− crystals and leaf', '+ one TMV rod, cut open at one end'],
			metrics: { agent: 'a virus', size: '300 × 18 nm' },
			scene: { entities: structure() }
		},
		{
			short: 'DNA or RNA',
			chapter: 'explore',
			title: 'One kind of genetic material',
			body: [
				'Cells have both DNA and RNA. A virus carries its genes in <b>one or the other, never both</b>.',
				'Most plant viruses, like TMV, carry single-stranded RNA. Viruses that attack bacteria usually carry double-stranded DNA. Animal viruses may have either, and some wrap themselves in an extra outer layer, an <b>envelope</b>.'
			],
			changes: ['~ TMV shrinks', '+ a virus with an envelope', '+ panel: DNA or RNA'],
			metrics: { agent: 'a virus', size: '300 × 18 nm' },
			scene: { entities: kinds() }
		},
		{
			short: 'Inside a cell',
			chapter: 'explore',
			title: 'How a virus is copied',
			body: [
				'A virus cannot copy itself. Drag the slider to follow TMV into a leaf cell. TMV gets in through a small wound, such as a scratch where leaves rub or are handled. Many other plant viruses are carried in by sap-sucking insects.',
				'Inside, its coat comes off. The cell’s ribosomes read the viral RNA and make the virus’s proteins: an enzyme that copies the RNA, and new coat protein. New viruses assemble and spread to the next cells.'
			],
			callout: {
				kind: 'concept',
				text: 'Viruses can multiply only inside a living host cell, so they are called <b>obligate parasites</b>.'
			},
			changes: [
				'− TMV, envelope virus and panel',
				'+ a leaf cell',
				'+ a slider through four stages'
			],
			metrics: { agent: 'a virus', size: '300 × 18 nm' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'st', label: 'Stage', min: 1, max: 4, step: 1, value: 1 }]
			},
			scene: { entities: infection(1) },
			live: (v) => ({ scene: { entities: infection(Number(v.st) || 1) } })
		},
		{
			short: 'Alive?',
			chapter: 'insight',
			title: 'On the edge of life',
			body: [
				'Check a virus against the features of life. Outside a cell it has no cells, no metabolism and does nothing: it is an inert particle that can even be crystallised.',
				'Inside a cell it is copied, and its genes change over time. So viruses sit on the boundary. Whittaker’s five kingdoms leave them out altogether.'
			],
			callout: {
				kind: 'warn',
				text: 'Viruses are not tiny bacteria. A bacterium is a cell with its own metabolism; a virus is genes in a coat, with none.'
			},
			changes: ['− cell', '+ table: a virus outside and inside a cell'],
			metrics: { agent: 'a virus', size: '300 × 18 nm' },
			scene: { entities: aliveOrNot() }
		},
		{
			short: 'Viroids',
			chapter: 'explore',
			title: 'Even simpler: viroids',
			body: [
				'In 1971 the Swiss-born American plant pathologist <b>T. O. Diener</b> studied potato spindle tuber disease. The cause was smaller than any virus: a small loop of RNA with no protein coat at all.',
				'He called it a <b>viroid</b>. Viroids too can be copied only inside a living plant cell.'
			],
			changes: ['− table', '+ a virus rod', '+ a viroid: bare RNA'],
			metrics: { agent: 'a virus', size: '300 × 18 nm' },
			scene: { entities: viroid() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'What got through the filter',
			body: [
				'Back to the tobacco sap. What slipped through the filter were virus particles: strands of RNA in protein coats, only 18 nm wide, far smaller than the filter’s holes.',
				'In the sap they did nothing. In the healthy leaf, its cells copied them by the million, and the mosaic patches spread.'
			],
			changes: ['− viroid', '+ the filter experiment again, with virus rods passing through'],
			metrics: { agent: 'TMV', size: '300 × 18 nm' },
			scene: { entities: answer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Ivanowsky (1892)</b>: tobacco mosaic passes through bacteria-proof filters. <b>Beijerinck (1898)</b>: it multiplies only in living tissue (<i>contagium vivum fluidum</i>).</li><li><b>Stanley (1935)</b> crystallised TMV, and the crystals still infect.</li><li>A virus is <b>DNA or RNA, never both</b>, in a protein coat (<b>capsid</b>); it is copied only inside a living cell (<b>obligate parasite</b>).</li><li><b>Viroids</b> (Diener, 1971) are bare RNA with no coat.</li><li>Viruses sit outside the five kingdoms. Human viral diseases and vaccines are taught in Zoology.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: the cell. How microscopes revealed what living things are made of.'
			},
			changes: ['− filter and leaves', '+ the TMV rod again'],
			metrics: { agent: 'TMV', size: '300 × 18 nm' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A plant disease passes through a filter that stops bacteria. It multiplies in living leaves but never in sap kept in a flask. The cause is most likely…',
			choices: [
				{ text: 'a poison made by the plant' },
				{ text: 'a virus', correct: true },
				{ text: 'a very small fungus' },
				{ text: 'a bacterium' }
			],
			explain:
				'Passing a bacteria-proof filter and multiplying only inside living cells are the marks of a virus.'
		},
		{
			kind: 'choice',
			question: 'Why was Stanley’s crystallised TMV so surprising?',
			choices: [
				{ text: 'Crystals are always poisonous' },
				{ text: 'It showed TMV is a kind of bacterium' },
				{
					text: 'Crystals are what non-living chemicals form, yet these crystals could still cause disease',
					correct: true
				},
				{ text: 'It proved viruses contain both DNA and RNA' }
			],
			explain:
				'Living cells cannot be crystallised; an infectious crystal showed that a virus outside a cell behaves like an inert chemical.'
		},
		{
			kind: 'choice',
			question: 'What does a viroid lack that a virus has?',
			choices: [
				{ text: 'Genetic material' },
				{ text: 'A protein coat', correct: true },
				{ text: 'A nucleus' }
			],
			explain:
				'A viroid is a bare loop of RNA; a virus has its nucleic acid inside a protein capsid.'
		},
		{
			kind: 'choice',
			question:
				'A virus is found to contain DNA. What else can you say about its genetic material?',
			choices: [
				{ text: 'It also contains RNA, like every cell' },
				{ text: 'It must be a plant virus' },
				{
					text: 'Its genes are in DNA only: a virus carries DNA or RNA as its genes, not both',
					correct: true
				},
				{ text: 'Its DNA is inside a nucleus' }
			],
			explain:
				'Unlike cells, which have both, a virus carries its genes in only one kind of nucleic acid.'
		}
	]
};

export default lesson;
