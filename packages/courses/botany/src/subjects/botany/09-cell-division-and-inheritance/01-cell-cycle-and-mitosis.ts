import type { Entity } from '@dfs/engine';
import { cellDivision, chromosome, lifeCycle } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 09, cell-cycle-and-mitosis.
 * Facts (NCERT Class 11 "Cell Cycle and Cell Division"; Campbell ch. 12):
 * cycle = interphase (G1, S, G2) + M phase; NCERT's example: a human cell in
 * culture divides about once every 24 hours and M phase lasts only about an
 * hour; interphase takes more than 95% of the cycle. S phase doubles the DNA
 * (2C → 4C) but not the chromosome number. Prophase: chromatin condenses,
 * nuclear envelope and nucleolus vanish by its end; metaphase: chromosomes on
 * the metaphase plate, spindle fibres attached at the kinetochores (on the
 * centromeres); anaphase: centromeres split, chromatids go to opposite poles;
 * telophase: nuclei re-form. Higher plant cells have no centrioles but still
 * build a spindle; cytokinesis by a cell plate that forms in the centre and
 * grows outwards to the side walls. Onion (Allium cepa) 2n = 16. Root zones:
 * root cap, meristematic region, elongation, maturation.
 * The onion and root drawings, the root-tip microscope field and the plant
 * cell-plate picture are built from generic shapes.
 */

type Entities = Record<string, Entity>;

const PLANT = { hide: ['centrioles'] };

// ── Root-tip field under the microscope ─────────────────────────────────────
/** Cells inside a round field; `dividing` draws some cells mid-division. */
function field(cx: number, cy: number, r: number, dividing: boolean): Entities {
	const out: Entities = { fld: circle(cx, cy, r, { tone: 'ink' }) };
	const w = 46;
	const h = 34;
	const meta = new Set(['1-3', '4-2', '5-5']);
	const ana = new Set(['2-6', '6-3']);
	const pro = new Set(['3-1', '1-5']);
	for (let row = 0; row < 9; row++)
		for (let col = 0; col < 8; col++) {
			const x = cx - 4 * w + col * w + (row % 2 ? w / 2 : 0);
			const y = cy - 4.5 * h + row * h;
			const corners = [
				[x, y],
				[x + w, y],
				[x, y + h],
				[x + w, y + h]
			];
			if (corners.some(([px, py]) => (px! - cx) ** 2 + (py! - cy) ** 2 > (r - 6) ** 2)) continue;
			const k = `${row}-${col}`;
			out[`c${k}`] = rect(x, y, w, h, { tone: 'teal', fill: 0.06, width: 1.4 });
			const mx = x + w / 2;
			const my = y + h / 2;
			if (dividing && meta.has(k)) {
				for (let i = 0; i < 4; i++)
					out[`m${k}-${i}`] = segment(
						mx - 2 + (i % 2) * 4,
						my - 11 + i * 6,
						mx + 2 - (i % 2) * 4,
						my - 7 + i * 6,
						{
							tone: 'unknown',
							width: 3
						}
					);
			} else if (dividing && ana.has(k)) {
				for (const s of [-1, 1])
					out[`a${k}${s}`] = polygon([mx + s * 9, my - 9, mx + s * 15, my, mx + s * 9, my + 9], {
						tone: 'unknown',
						width: 3,
						open: true
					});
			} else if (dividing && pro.has(k)) {
				out[`p${k}`] = polygon([mx - 8, my - 4, mx - 3, my + 5, mx + 2, my - 5, mx + 8, my + 4], {
					tone: 'unknown',
					width: 3,
					open: true
				});
			} else out[`n${k}`] = circle(mx, my, 7, { tone: 'unknown', filled: true });
		}
	return out;
}

// ── Step 1: an onion on water, and a root tip magnified ─────────────────────
function opening(): Entities {
	const out: Entities = {
		bulb: polygon(
			[
				110, 190, 130, 130, 170, 105, 185, 60, 195, 105, 235, 130, 255, 190, 235, 235, 182, 250,
				130, 235
			],
			{
				tone: 'given',
				fill: 0.25,
				width: 2.5
			}
		),
		jar: polygon([95, 250, 95, 420, 270, 420, 270, 250], { tone: 'blue', width: 2, open: true }),
		water: segment(97, 285, 268, 285, { tone: 'blue', width: 1.5, dashed: true })
	};
	const roots: [number, number][] = [
		[140, 370],
		[165, 395],
		[190, 400],
		[215, 385],
		[240, 360]
	];
	roots.forEach(([x, y], i) => {
		out[`root${i}`] = segment(182, 250, x, y, { tone: 'muted', width: 3 });
	});
	out.tipRing = circle(190, 400, 13, { tone: 'accent' });
	out.zoomL = segment(203, 398, 380, 330, { tone: 'muted', width: 1.2, dashed: true });
	Object.assign(out, field(560, 215, 170, false));
	out.q = text(560, 215, '?', { size: 90, tone: 'unknown' });
	out.cap = text(560, 412, 'root tip, light microscope, stained', { size: 15, bold: false });
	out.tipT = text(183, 40, 'onion growing roots in water', { size: 15, bold: false });
	return out;
}

// ── Step 2: zones of a root tip ─────────────────────────────────────────────
function rootZones(highlightMeristem: boolean): Entities {
	const x0 = 250;
	const x1 = 320;
	const out: Entities = {
		mat: rect(x0, 30, x1 - x0, 150, { tone: 'muted', fill: 0.08, width: 2 }),
		elo: rect(x0, 180, x1 - x0, 110, { tone: 'muted', fill: 0.12, width: 2 }),
		mer: rect(x0, 290, x1 - x0, 70, {
			tone: highlightMeristem ? 'unknown' : 'muted',
			fill: highlightMeristem ? 0.35 : 0.18,
			width: 2
		}),
		cap: polygon([x0 - 4, 360, x1 + 4, 360, x1 - 4, 392, 300, 412, 270, 412, x0 + 4, 392], {
			tone: 'given',
			fill: 0.3,
			width: 2
		})
	};
	for (let i = 0; i < 6; i++) {
		const y = 45 + i * 24;
		out[`hl${i}`] = segment(x0, y, x0 - 38, y - 10, { tone: 'muted', width: 1.5 });
		out[`hr${i}`] = segment(x1, y, x1 + 38, y - 10, { tone: 'muted', width: 1.5 });
	}
	const lab = (
		id: string,
		y: number,
		ty: number,
		words: string,
		tone: 'ink' | 'unknown' = 'ink'
	) => {
		out[`l${id}`] = segment(x1 + 4, y, 430, ty, { tone: 'muted', width: 1.2 });
		out[`t${id}`] = text(440, ty, words, { size: 15, anchor: 'start', tone });
	};
	lab('mat', 120, 110, 'maturing: root hairs, cells specialise');
	lab('elo', 235, 220, 'elongating: cells grow longer');
	lab(
		'mer',
		325,
		310,
		'meristem: cells divide again and again',
		highlightMeristem ? 'unknown' : 'ink'
	);
	lab('cap', 388, 395, 'root cap: protects the tip');
	out.note = text(140, 230, 'about 1 cm', { size: 14, bold: false, tone: 'muted' });
	out.bar = segment(195, 30, 195, 412, { tone: 'muted', width: 1.2, arrow: 'both' });
	return out;
}

// ── Step 3: the cycle ───────────────────────────────────────────────────────
function cycle(active: number): Entities {
	return {
		cyc: lifeCycle(
			400,
			210,
			['G1: cell grows', 'S: DNA is copied', 'G2: gets ready', 'M: divides'],
			{
				title: 'cell cycle',
				active,
				rx: 220,
				ry: 135
			}
		),
		inter: text(400, 410, 'interphase = G1 + S + G2 (more than 95% of the time)', {
			size: 16,
			tone: 'unknown'
		})
	};
}

// ── Step 4: copying in S phase ──────────────────────────────────────────────
function copying(): Entities {
	return {
		cd: cellDivision(210, 240, 'interphase', { ...PLANT, t: 0 }),
		chrT: text(210, 380, 'loose chromatin in the nucleus', { size: 15, bold: false }),
		one: chromosome(500, 220, 'single', { h: 130, label: 'before S' }),
		arrow: segment(540, 220, 600, 220, { tone: 'muted', width: 2.5, arrow: 'end' }),
		two: chromosome(670, 220, 'duplicated', { h: 130, label: 'after S' }),
		cenL: segment(682, 225, 712, 300, { tone: 'muted', width: 1.2 }),
		cenT: text(708, 316, 'centromere', { size: 15, anchor: 'start' }),
		sisT: text(600, 400, 'two identical sister chromatids', { size: 16, tone: 'unknown' })
	};
}

// ── Steps 5–7: mitosis on one cell ──────────────────────────────────────────
function mitosis(t: number): Entities {
	return {
		cd: cellDivision(400, 245, 'interphase', { ...PLANT, t, labels: true }),
		note: text(400, 425, 'simplified: 4 chromosomes shown (an onion cell has 16)', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Step 8: cell plate in a plant cell ──────────────────────────────────────
function cellPlate(): Entities {
	const out: Entities = {
		wall: rect(180, 120, 440, 220, { tone: 'result', fill: 0.06, width: 4 }),
		n1: circle(290, 230, 42, { tone: 'unknown', filled: true }),
		n2: circle(510, 230, 42, { tone: 'unknown', filled: true }),
		plate: segment(400, 175, 400, 285, { tone: 'given', width: 7 }),
		up: segment(400, 168, 400, 140, { tone: 'given', width: 2, arrow: 'end' }),
		down: segment(400, 292, 400, 320, { tone: 'given', width: 2, arrow: 'end' }),
		pl: segment(408, 230, 650, 190, { tone: 'muted', width: 1.2 }),
		pt: text(658, 180, 'cell plate,', { size: 16, anchor: 'start', tone: 'given' }),
		pt2: text(658, 202, 'grows outwards', { size: 15, anchor: 'start', bold: false }),
		wl: segment(620, 300, 650, 330, { tone: 'muted', width: 1.2 }),
		wt: text(658, 336, 'cell wall', { size: 16, anchor: 'start', tone: 'result' }),
		nl: segment(270, 192, 160, 90, { tone: 'muted', width: 1.2 }),
		nt: text(150, 80, 'new nucleus', { size: 16, anchor: 'start', tone: 'unknown' }),
		title: text(400, 395, 'Telophase and cytokinesis in a plant cell', { size: 17 })
	};
	[
		[400, 160],
		[396, 300],
		[404, 150]
	].forEach(([x, y], i) => {
		out[`v${i}`] = circle(x!, y!, 4, { tone: 'given', filled: true });
	});
	return out;
}

// ── Step 9: back to the root tip ────────────────────────────────────────────
function rootTipAnswer(): Entities {
	return {
		...field(260, 225, 190, true),
		info: panel(
			490,
			120,
			290,
			[
				'Meristem: many cells dividing',
				'Stain the chromosomes',
				'Squash the tip flat',
				'Count each stage you see'
			],
			{
				title: 'Why root tips',
				size: 15,
				lineH: 32
			}
		),
		cap: text(260, 430, 'onion root tip, stained (drawn simply)', { size: 14, bold: false })
	};
}

function recapScene(): Entities {
	const out: Entities = {};
	[1, 2, 3, 3.7].forEach((t, i) => {
		out[`r${i}`] = cellDivision(115 + i * 190, 235, 'interphase', { ...PLANT, t, s: 0.5 });
	});
	out.cap = text(400, 370, 'one nucleus → two, each with the full set', {
		size: 17,
		tone: 'unknown'
	});
	return out;
}

const lesson: LessonInput = {
	id: 'cell-cycle-and-mitosis',
	title: 'Mitosis: one cell becomes two',
	summary:
		'Biology classes look at onion root tips to see chromosomes. Follow one cell through its cycle, watch it copy its chromosomes and share them out exactly, and find out why root tips are the place to look.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['organelles'],
	metrics: [
		{ key: 'phase', label: 'Stage' },
		{ key: 'chrom', label: 'Chromosomes per cell (onion)' }
	],
	goals: [
		{ text: 'Name the phases of the cell cycle', step: 3 },
		{ text: 'Describe the four stages of mitosis in order', step: 7 },
		{ text: 'Explain how a plant cell divides its cytoplasm', step: 8 },
		{ text: 'Explain why root tips are used to see mitosis', step: 9 }
	],
	steps: [
		{
			short: 'Why root tips?',
			chapter: 'problem',
			title: 'Why onion root tips?',
			body: [
				'Stand an onion in a jar of water and in a few days white roots grow. Biology classes snip off the last few millimetres, stain them and look under a microscope to see <b>chromosomes</b>, the threads that carry a cell’s genes.',
				'Why the very tip? Why not a bit of leaf, or the onion itself?'
			],
			changes: ['+ an onion growing roots in water', '+ a magnified root tip with a question mark'],
			metrics: { phase: '?', chrom: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'A root grows at the tip',
			chapter: 'explore',
			title: 'A root grows from its tip',
			body: [
				'A root does not grow evenly along its length. Just behind the protective <b>root cap</b> is a small zone where cells divide again and again: the <b>meristem</b>.',
				'Behind it, the new cells stretch longer and push the tip forward through the soil. Further back still, they mature into the root’s working tissues.'
			],
			changes: [
				'− onion and microscope field',
				'+ a root tip with its four zones',
				'~ the meristem highlighted'
			],
			metrics: { phase: '?', chrom: '?' },
			scene: { entities: rootZones(true) }
		},
		{
			short: 'The cell cycle',
			chapter: 'explore',
			title: 'A cell’s life is a cycle',
			body: [
				'A dividing cell goes round a loop called the <b>cell cycle</b>. It grows (<b>G1</b>), copies its DNA (<b>S</b>, for synthesis), gets ready (<b>G2</b>), then divides (<b>M</b>). The first three together are <b>interphase</b>.',
				'Division is the short part. In NCERT’s example, a human cell grown in a dish goes round once in about 24 hours, and only about one hour of that is division. Cells that stop dividing leave the loop into a resting state, <b>G0</b>.'
			],
			changes: ['− root', '+ the cell cycle as a loop', '~ G1 lit'],
			metrics: { phase: 'G1', chrom: '?' },
			scene: { entities: cycle(0) }
		},
		{
			short: 'Copying: S phase',
			chapter: 'explore',
			title: 'First, every chromosome is copied',
			body: [
				'In interphase the chromosomes are long, loose threads called <b>chromatin</b>, too thin to see. During S phase each one is copied.',
				'The two copies stay joined at a point called the <b>centromere</b>, making an X shape. Each half is a <b>sister chromatid</b>, and the two are identical. The amount of DNA has doubled, but the number of chromosomes has not: an onion cell still has 16.'
			],
			changes: ['~ cycle → a cell in interphase', '+ one chromosome before and after copying'],
			metrics: { phase: 'S (interphase)', chrom: 16 },
			scene: { entities: copying() }
		},
		{
			short: 'Prophase',
			chapter: 'explore',
			title: 'Prophase: chromosomes appear',
			body: [
				'Division, <b>mitosis</b>, begins. In <b>prophase</b> the chromatin coils up tight, so each chromosome becomes short and thick enough to see. By the end of prophase the nuclear envelope has broken up.',
				'Thin protein threads, the <b>spindle fibres</b>, start to form. Animal cells organise them from a pair of <b>centrioles</b>; most plant cells have no centrioles and build a spindle anyway.'
			],
			changes: ['~ the cell enters prophase: chromosomes condense, envelope breaks up'],
			metrics: { phase: 'prophase', chrom: 16 },
			scene: { entities: mitosis(1) }
		},
		{
			short: 'Metaphase',
			chapter: 'explore',
			title: 'Metaphase: lined up in the middle',
			body: [
				'In <b>metaphase</b> spindle fibres attach to each chromosome at its centromere and pull it into line across the middle of the cell, the <b>equator</b> (or metaphase plate).',
				'Chromosomes are at their shortest and thickest here, side by side. This is the stage to count them and see their shapes.'
			],
			changes: ['~ chromosomes line up on the equator', '+ spindle fibres attached'],
			metrics: { phase: 'metaphase', chrom: 16 },
			scene: { entities: mitosis(2) }
		},
		{
			short: 'Anaphase',
			chapter: 'explore',
			title: 'Anaphase: the copies part',
			body: [
				'In <b>anaphase</b> each centromere splits. The spindle fibres pull the two sister chromatids of every chromosome to opposite ends, or <b>poles</b>, of the cell. Once apart, each chromatid counts as a chromosome.',
				'Because every chromosome splits the same way, each pole receives one copy of every chromosome: a complete set of 16 in an onion.'
			],
			changes: ['~ sister chromatids pulled to opposite poles'],
			metrics: { phase: 'anaphase', chrom: '16 at each pole' },
			scene: { entities: mitosis(3) }
		},
		{
			short: 'Telophase',
			chapter: 'explore',
			title: 'Telophase: two nuclei, then two cells',
			body: [
				'In <b>telophase</b> the chromosomes loosen into chromatin again and a nuclear envelope forms round each group. One nucleus has become two. Splitting the rest of the cell is called <b>cytokinesis</b>.',
				'An animal cell pinches in two. A plant cell cannot, because of its stiff wall. Instead it builds a <b>cell plate</b> across the middle, which grows outwards until it meets the side walls and becomes the new wall between the two cells.'
			],
			callout: {
				kind: 'warn',
				text: 'Mitosis does not halve the chromosomes. Each new cell gets the same number and kind of chromosomes as the parent: 16 in, 16 in each cell out.'
			},
			changes: ['~ two new nuclei', '+ plant cell wall and a cell plate growing outwards'],
			metrics: { phase: 'telophase', chrom: '16 in each cell' },
			scene: { entities: cellPlate() }
		},
		{
			short: 'Back to the root tip',
			chapter: 'insight',
			title: 'Why the tip, then?',
			body: [
				'In most of a plant, cells have stopped dividing. In the meristem of a root tip, many are in the middle of mitosis at any moment, so one squash of stained tip shows every stage side by side.',
				'Counting how many cells are in each stage even tells you roughly what share of the cycle each stage takes. Most cells you see are in interphase, because that is where a cell spends most of its cycle.'
			],
			callout: {
				kind: 'insight',
				text: 'When the controls on division fail, cells can divide without stopping. In animals and people this is cancer, which Zoology covers.'
			},
			changes: [
				'− plant cell',
				'+ the root-tip field with cells in several stages',
				'+ panel: how the slide is made'
			],
			metrics: { phase: 'all stages', chrom: 16 },
			scene: { entities: rootTipAnswer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>cell cycle</b>: <b>G1</b> growth, <b>S</b> DNA copied, <b>G2</b> preparation (together <b>interphase</b>), then <b>M</b>, division. Interphase takes most of the time.</li><li>After S, each chromosome is two <b>sister chromatids</b> joined at a <b>centromere</b>.</li><li><b>Mitosis</b>: <b>prophase</b> (condense), <b>metaphase</b> (line up on the equator), <b>anaphase</b> (chromatids part), <b>telophase</b> (two nuclei).</li><li>Plant cells have no centrioles and divide their cytoplasm with a <b>cell plate</b>.</li><li>The two cells have the same chromosomes as the parent (onion 2n = 16). <b>Root tips</b> are meristems, full of dividing cells.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the other kind of division, which halves the chromosomes on the way to pollen and eggs.'
			},
			changes: ['+ the four stages in a row'],
			metrics: { phase: 'done', chrom: 16 },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A gardener takes a cutting from a mango shoot tip. Which part of the cutting has the most cells undergoing mitosis?',
			choices: [
				{ text: 'The oldest, woodiest part of the stem' },
				{ text: 'The tip of the shoot, where the meristem is', correct: true },
				{ text: 'The mature leaves' },
				{ text: 'Every part equally' }
			],
			explain: 'Like root tips, shoot tips have a meristem where cells keep dividing.'
		},
		{
			kind: 'choice',
			question:
				'An onion root cell (2n = 16) divides by mitosis. How many chromosomes does each new cell have?',
			choices: [{ text: '8' }, { text: '32' }, { text: '16', correct: true }],
			explain:
				'Mitosis gives each new cell one copy of every chromosome, so the number stays the same.'
		},
		{
			kind: 'choice',
			question: 'In a stained root-tip slide, most cells show no visible chromosomes. Why?',
			choices: [
				{
					text: 'Most cells are in interphase, where chromosomes are loose chromatin',
					correct: true
				},
				{ text: 'The stain only works on some cells' },
				{ text: 'Those cells have lost their chromosomes' },
				{ text: 'Chromosomes only appear in dead cells' }
			],
			explain: 'Cells spend most of the cycle in interphase, when chromosomes are too thin to see.'
		},
		{
			kind: 'choice',
			question: 'How does a dividing plant cell split its cytoplasm in two?',
			choices: [
				{ text: 'It pinches in from the outside, like an animal cell' },
				{ text: 'Its centrioles cut it in half' },
				{ text: 'A cell plate forms in the middle and grows out to the side walls', correct: true }
			],
			explain:
				'The stiff wall stops a plant cell pinching, so it builds a new wall from the centre outwards.'
		}
	]
};

export default lesson;
