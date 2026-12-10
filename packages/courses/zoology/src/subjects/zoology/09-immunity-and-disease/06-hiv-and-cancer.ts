import type { Entity, Tone } from '@dfs/engine';
import { lifeCycle, microbe } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	panel,
	plot,
	polygon,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 09, `hiv-and-cancer`.
 * Facts: NCERT Class 12 Biology "Human Health and Disease": AIDS first
 * reported in 1981; HIV a retrovirus with an RNA genome; reverse
 * transcriptase; viral DNA incorporated into host DNA; macrophages act as an
 * "HIV factory"; helper T cells fall; infections by Mycobacterium, viruses,
 * fungi and Toxoplasma; time to AIDS from a few months to many years
 * (usually 5–10 years); spread by sexual contact, contaminated blood,
 * shared needles, mother to child; ELISA; antiretroviral drugs prolong life
 * but do not cure. Cancer: contact inhibition lost; benign and malignant
 * tumours; metastasis; carcinogens: physical (ionising radiation such as
 * X-rays and gamma rays; non-ionising UV), chemical (tobacco smoke),
 * biological (oncogenic viruses); proto-oncogenes; biopsy and
 * histopathology, radiography, CT, MRI; surgery, radiotherapy,
 * chemotherapy, immunotherapy (α-interferon). CDC/NIH: normal CD4 count
 * about 500–1,500 cells/mm³; AIDS below 200. WHO: TB is a leading cause of
 * death among people with HIV; people whose viral load stays undetectable on
 * treatment do not pass HIV on through sex; HPV vaccine best given before
 * exposure, at ages 9–14. HPV causes most cervical cancers; hepatitis B can
 * cause liver cancer. Nobel Prize 2018 (Allison, Honjo) for releasing the
 * brakes on T cells. Cervavac: India's own HPV vaccine (Serum Institute,
 * 2022).
 * Built from generic shapes: the helper T cell with CD4, the CD4 chart (a
 * schematic), cells in a dish, tumours and metastasis.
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

function oval(cx: number, cy: number, rx: number, ry: number, n = 28, wobble = 0): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const w = 1 + wobble * Math.sin(i * 2.7) * Math.cos(i * 1.3);
		out.push(r1(cx + rx * w * Math.cos(a)), r1(cy + ry * w * Math.sin(a)));
	}
	return out;
}

// ── Step 1 and 2: the virus ────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		v: microbe(400, 170, 'virus', { s: 0.85 }),
		vL: T(400, 300, 'HIV: human immunodeficiency virus', 17, { tone: 'error' }),
		q: T(400, 370, 'HIV itself rarely kills anyone directly.', 19),
		q2: T(400, 402, 'So what does?', 20, { tone: 'unknown' })
	};
}
function helperT(cx: number, cy: number): Entities {
	const out: Entities = {
		th: circle(cx, cy, 58, { tone: 'teal', filled: true }),
		thN: circle(cx, cy, 40, { tone: 'unknown', filled: true }),
		thL: T(cx, cy + 90, 'helper T cell', 16, { tone: 'teal' }),
		cdL: T(cx + 10, cy - 100, 'CD4 receptors', 15, { tone: 'teal' })
	};
	[-50, -20, 10, 40].forEach((d, i) => {
		const a = (d * Math.PI) / 180;
		const bx = cx + 58 * Math.sin(a);
		const by = cy - 58 * Math.cos(a);
		out[`cd${i}`] = segment(r1(bx), r1(by), r1(bx + 14 * Math.sin(a)), r1(by - 14 * Math.cos(a)), {
			width: 4,
			tone: 'teal'
		});
	});
	return out;
}
function anatomy(): Entities {
	return {
		v: microbe(230, 200, 'virus', {
			s: 0.85,
			labels: ['spikes', 'genetic', 'envelope'],
			names: { genetic: 'RNA genes', spikes: 'spikes that grip CD4', envelope: 'envelope' }
		}),
		...helperT(620, 210),
		a: arrow(390, 215, 540, 215, 'error', 2.5)
	};
}

// ── Step 3: inside the T cell ──────────────────────────────────────────────
const CYCLE = [
	'enters a helper T cell',
	'RNA copied into DNA',
	'DNA joins the cell’s DNA',
	'cell makes new viruses',
	'the T cell dies'
];
function cycle(active: number): Entities {
	return {
		c: lifeCycle(400, 215, CYCLE, { title: 'HIV', active, closed: false, rx: 240, ry: 150 }),
		rt: T(640, 395, 'reverse transcriptase', 15, { tone: 'unknown' })
	};
}

// ── Step 4: the CD4 count over years ───────────────────────────────────────
const G: Frame = { x: 110, y: 80, w: 560, h: 250, xmin: 0, xmax: 12, ymin: 0, ymax: 1200 };
const sxG = (v: number) => G.x + ((v - G.xmin) / (G.xmax - G.xmin)) * G.w;
const syG = (v: number) => G.y + G.h - ((v - G.ymin) / (G.ymax - G.ymin)) * G.h;
const untreated = (t: number) => {
	if (t < 0.15) return 1000 - 2400 * t;
	if (t < 0.5) return 640 + (t - 0.15) * 400;
	return Math.max(30, 780 - 75 * (t - 0.5));
};
const treated = (t: number) => (t < 2 ? untreated(t) : Math.min(820, untreated(2) + 160 * (t - 2)));
function cd4Chart(mode: 'untreated' | 'treated'): Entities {
	const pts: number[] = [];
	const f = mode === 'treated' ? treated : untreated;
	for (let t = 0; t <= 12; t += 0.05) pts.push(Math.round(t * 100) / 100, Math.round(f(t)));
	const out: Entities = {
		ax: axes(G, {
			xstep: 2,
			ystep: 200,
			xlabel: 'years after infection',
			ylabel: 'helper T cells per mm³ of blood'
		}),
		aids: segment(sxG(0), syG(200), sxG(12), syG(200), { width: 2, tone: 'error', dashed: true }),
		aidsL: T(sxG(12) + 8, syG(200), 'AIDS', 15, { tone: 'error', anchor: 'start' }),
		cd: plot(G, pts, { tone: mode === 'treated' ? 'result' : 'teal', width: 3.5 }),
		sch: T(400, 410, 'schematic: the pace varies a lot from person to person', 14, {
			tone: 'muted',
			bold: false
		})
	};
	if (mode === 'treated') {
		out.start = segment(sxG(2), syG(1150), sxG(2), syG(0), {
			width: 1.5,
			tone: 'result',
			dashed: true
		});
		out.startL = T(sxG(2) + 8, syG(1130), 'treatment starts', 15, {
			tone: 'result',
			anchor: 'start'
		});
	} else {
		out.inf = T(sxG(10), syG(445), 'other infections', 15, { tone: 'error' });
		out.inf2 = T(sxG(10), syG(335), 'take hold', 15, { tone: 'error' });
	}
	return out;
}

// ── Step 5: spread ─────────────────────────────────────────────────────────
function spread(): Entities {
	return {
		t: table(
			50,
			40,
			[
				['HIV spreads through', 'HIV does not spread through'],
				['unprotected sex with a person who has HIV', 'hugging, shaking hands, kissing'],
				['transfusion of infected blood', 'sharing food, plates or toilets'],
				['shared needles and syringes', 'coughs and sneezes'],
				['mother to baby (pregnancy, birth, breastfeeding)', 'mosquito bites']
			],
			{ colW: [380, 320], rowH: 50, size: 15 }
		),
		test: T(400, 320, 'A blood test (NCERT: ELISA) shows if someone has HIV', 16, {
			tone: 'unknown'
		}),
		art: T(400, 360, 'Antiretroviral treatment: not a cure, but a long, healthy life', 16, {
			tone: 'result'
		})
	};
}

// ── Step 6: cells in a dish ────────────────────────────────────────────────
function dish(cancer: boolean): Entities {
	const out: Entities = {
		d1: polygon(oval(200, 230, 170, 60), { tone: 'muted', width: 2 }),
		d1L: T(200, 330, 'normal cells: one layer, then stop', 16, { tone: 'result' }),
		d2: polygon(oval(600, 230, 170, 60), { tone: 'muted', width: 2 }),
		d2L: T(600, 330, cancer ? 'cancer cells: pile up, keep going' : '?', 16, { tone: 'error' }),
		note: T(400, 400, 'Touching neighbours tells normal cells to stop: contact inhibition', 16, {
			bold: false
		})
	};
	for (let i = 0; i < 9; i++)
		out[`n${i}`] = circle(80 + i * 30, 230 + (i % 2) * 4, 14, { tone: 'result', filled: true });
	if (cancer) {
		let k = 0;
		const rows = [9, 7, 5, 3];
		rows.forEach((n, r) => {
			for (let i = 0; i < n; i++) {
				out[`c${k++}`] = circle(600 - ((n - 1) * 26) / 2 + i * 26, 240 - r * 24, 14, {
					tone: 'error',
					filled: true
				});
			}
		});
	}
	return out;
}

// ── Step 7: benign, malignant, metastasis ──────────────────────────────────
function tumours(): Entities {
	const out: Entities = {
		ben: polygon(oval(170, 190, 85, 70), { tone: 'given', fill: 0.25, width: 3 }),
		benL: T(170, 300, 'benign: stays in its capsule', 16, { tone: 'given' }),
		benN: T(170, 325, 'usually not life-threatening', 15, { bold: false }),
		mal: polygon(oval(440, 190, 80, 65, 24, 0.25), { tone: 'error', fill: 0.25, width: 3 }),
		malL: T(400, 300, 'malignant: invades', 16, { tone: 'error' }),
		ves: segment(520, 60, 520, 380, { width: 14, tone: 'error' }),
		vesL: T(560, 400, 'blood vessel', 15, { tone: 'muted' }),
		esc: arrow(490, 200, 512, 200, 'error', 2.5),
		trav: arrow(540, 150, 640, 120, 'error', 2.5),
		sec: polygon(oval(690, 160, 50, 40, 20, 0.2), { tone: 'error', fill: 0.25, width: 2.5 }),
		secL: T(680, 240, 'a new tumour', 16, { tone: 'error' }),
		secN: T(680, 265, 'elsewhere', 16, { tone: 'error' }),
		meta: T(660, 330, 'metastasis', 18, { tone: 'unknown' })
	};
	for (let i = 0; i < 3; i++)
		out[`m${i}`] = circle(520, 120 - i * 25, 6, { tone: 'ink', filled: true });
	return out;
}

// ── Step 8: causes ─────────────────────────────────────────────────────────
function causes(): Entities {
	return {
		t: table(
			40,
			40,
			[
				['Kind of carcinogen', 'Examples', 'Linked cancers'],
				['chemical', 'tobacco smoke and chewed tobacco', 'lung, mouth, throat'],
				['physical', 'UV in sunlight; X-rays, gamma rays', 'skin; many tissues'],
				['biological', 'HPV; hepatitis B virus', 'cervix; liver']
			],
			{ colW: [190, 300, 230], rowH: 56, size: 15 }
		),
		g1: T(400, 290, 'They damage the genes that control cell division:', 16),
		g2: T(400, 320, 'an “accelerator” gene stuck on (oncogene)', 16, {
			tone: 'error',
			bold: false
		}),
		g3: T(400, 350, 'or a “brake” gene broken (tumour suppressor)', 16, {
			tone: 'error',
			bold: false
		}),
		g4: T(400, 395, 'Usually several such changes are needed, often over many years', 15, {
			bold: false
		})
	};
}

// ── Step 9: detection and treatment ────────────────────────────────────────
function treatment(): Entities {
	return {
		p1: panel(
			40,
			60,
			340,
			[
				'biopsy: a small piece looked at',
				'under the microscope',
				'blood tests',
				'scans: X-ray, CT, MRI'
			],
			{
				title: 'Finding it',
				size: 16,
				lineH: 34
			}
		),
		p2: panel(
			420,
			60,
			340,
			[
				'surgery: remove the tumour',
				'radiotherapy: radiation',
				'chemotherapy: drugs',
				'immunotherapy: help T cells'
			],
			{
				title: 'Treating it',
				size: 16,
				lineH: 34
			}
		),
		note: T(400, 330, 'Found early, many cancers can be treated successfully', 17, {
			tone: 'result'
		}),
		note2: T(
			400,
			370,
			'Many chemotherapy drugs attack fast-dividing cells, so hair and gut cells suffer too',
			15,
			{
				bold: false
			}
		)
	};
}

// ── Step 10: prevention ────────────────────────────────────────────────────
function prevention(): Entities {
	return {
		v: polygon(hexagon(160, 170, 60), { tone: 'error', fill: 0.2, width: 2.5 }),
		vIn: polygon(hexagon(160, 170, 30), { tone: 'error', width: 1.5 }),
		vL: T(160, 260, 'HPV (no envelope)', 18, { tone: 'error' }),
		vN: T(160, 290, 'causes most cervical cancers', 15, { bold: false }),
		p: panel(
			330,
			70,
			430,
			[
				'HPV vaccine, best at ages 9–14',
				'hepatitis B vaccine',
				'no tobacco in any form',
				'screening tests (e.g. cervical)',
				'shade and cover in strong sun'
			],
			{ title: 'Lowering the risk', size: 16, lineH: 34 }
		),
		note: T(400, 390, 'Two vaccines that prevent cancers, by preventing infections', 17, {
			tone: 'result'
		})
	};
}

// ── Recap ──────────────────────────────────────────────────────────────────
function summary(): Entities {
	return {
		t: table(
			60,
			50,
			[
				['', 'HIV / AIDS', 'Cancer'],
				['What goes wrong', 'helper T cells destroyed', 'cells ignore stop signals'],
				['What kills', 'other infections, some cancers', 'spread (metastasis)'],
				['Test', 'blood test (ELISA)', 'biopsy, scans'],
				['Treatment', 'antiretroviral drugs', 'surgery, radiation, drugs'],
				['Prevention', 'condoms, clean needles', 'no tobacco, HPV vaccine']
			],
			{ colW: [180, 260, 240], rowH: 50, size: 15 }
		),
		note: T(400, 380, 'Both show how much health depends on a working immune system', 16, {
			bold: false
		})
	};
}

const lesson: LessonInput = {
	id: 'hiv-and-cancer',
	title: 'HIV and cancer',
	summary:
		'HIV itself rarely kills anyone directly. See how it destroys helper T cells and leaves the body open to other infections, how treatment changed that, and how cancer cells ignore the signals to stop dividing.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['adaptive-immunity'],
	metrics: [
		{ key: 'target', label: 'What goes wrong' },
		{ key: 'tool', label: 'Key tool' }
	],
	goals: [
		{ text: 'Describe HIV as a retrovirus that destroys helper T cells', step: 3 },
		{ text: 'Explain why AIDS kills through other infections', step: 4 },
		{ text: 'Know how HIV spreads and does not, and how it is treated', step: 5 },
		{ text: 'Explain cancer as loss of control of cell division', step: 6 },
		{ text: 'Tell benign from malignant tumours and explain metastasis', step: 7 },
		{ text: 'Name carcinogens, tests, treatments and the HPV vaccine', step: 10 }
	],
	steps: [
		{
			short: 'What kills?',
			chapter: 'problem',
			title: 'A virus that rarely kills by itself',
			body: [
				'When AIDS was first reported in 1981, young, previously healthy people were dying of rare pneumonias, fungal infections and unusual cancers. These are illnesses a healthy immune system normally keeps in check.',
				'The cause turned out to be a virus, HIV. Yet HIV itself does little direct damage to most organs. <b>So what actually kills a person with untreated AIDS?</b>'
			],
			changes: ['+ HIV', '+ the question'],
			metrics: { target: '?', tool: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Its target',
			chapter: 'explore',
			title: 'A virus that attacks the commanders',
			body: [
				'<b>HIV</b> stands for human immunodeficiency virus. Its spikes grip a protein called <b>CD4</b>, found mainly on <b>helper T cells</b>, the cells that switch on B cells and killer T cells. It also infects macrophages, which NCERT calls an “HIV factory”.',
				'Its genes are made of <b>RNA</b>, not DNA, and it carries an unusual enzyme to deal with that.'
			],
			changes: ['~ HIV moves left, parts labelled', '+ a helper T cell with CD4 receptors'],
			metrics: { target: 'helper T cells', tool: '?' },
			scene: { entities: anatomy() }
		},
		{
			short: 'Inside the cell',
			chapter: 'explore',
			title: 'Writing itself into your DNA',
			body: [
				'Inside a T cell, the enzyme <b>reverse transcriptase</b> copies the virus’s RNA into DNA, the reverse of the usual DNA → RNA direction. A virus that does this is a <b>retrovirus</b>.',
				'The new DNA is built into the cell’s own chromosomes, and the cell is forced to make new viruses, which go on to infect more helper T cells. Over years, the number of helper T cells falls.'
			],
			changes: [
				'− virus and cell',
				'+ the HIV cycle inside a helper T cell',
				'~ highlight: RNA copied into DNA'
			],
			metrics: { target: 'helper T cells', tool: 'reverse transcriptase' },
			scene: { entities: cycle(1) }
		},
		{
			short: 'The real killers',
			chapter: 'insight',
			title: 'An army without commanders',
			body: [
				'A healthy adult has roughly 500–1,500 helper T cells in every cubic millimetre of blood. Untreated HIV wears them down, usually over 5–10 years. Below about 200, or when certain serious infections appear, the person has <b>AIDS</b>: <b>acquired immunodeficiency syndrome</b>.',
				'Without helper T cells, neither B cells nor killer T cells are switched on properly. Germs that a healthy body controls easily take hold: tuberculosis, pneumonias, fungal infections, the parasite <i>Toxoplasma</i>, and some cancers. <b>These “opportunistic” infections are what kill.</b> Switch on treatment to see the difference.'
			],
			changes: [
				'− cycle',
				'+ helper T cells over 12 years',
				'+ the AIDS line at 200',
				'+ a toggle for treatment'
			],
			metrics: { target: 'helper T cells', tool: 'CD4 count' },
			interact: {
				kind: 'toggle',
				key: 'tx',
				label: 'Treatment',
				value: 'untreated',
				options: [
					{ value: 'untreated', label: 'untreated' },
					{ value: 'treated', label: 'treated from year 2' }
				]
			},
			scene: { entities: cd4Chart('untreated') },
			live: (v) => ({
				scene: { entities: cd4Chart(String(v.tx) === 'treated' ? 'treated' : 'untreated') }
			})
		},
		{
			short: 'Spread, test, treat',
			chapter: 'explore',
			title: 'How it spreads, and how it is treated',
			body: [
				'HIV lives in blood, semen, vaginal fluids and breast milk. It spreads through <b>unprotected sex</b>, <b>infected blood</b>, <b>shared needles</b>, and from an infected <b>mother to her baby</b>. It does not spread through everyday contact. Condoms, sterile needles, screened blood and treatment for mothers prevent almost all of it.',
				'A blood test finds the infection; NCERT names <b>ELISA</b>. <b>Antiretroviral therapy (ART)</b>, usually a daily combination of drugs, stops the virus multiplying. It is not a cure, but people who start it early and keep taking it can expect a long life.'
			],
			callout: {
				kind: 'insight',
				text: 'People with HIV whose treatment keeps the virus undetectable in their blood do not pass it on through sex (WHO). Testing and treatment are prevention too.'
			},
			changes: ['− chart', '+ a table: how HIV spreads and how it does not'],
			metrics: { target: 'helper T cells', tool: 'ELISA, ART' },
			scene: { entities: spread() }
		},
		{
			short: 'Cells that won’t stop',
			chapter: 'explore',
			title: 'Cancer: cells that ignore the stop signal',
			body: [
				'Now a different failure. Grow normal cells in a dish and they divide until they touch their neighbours, then stop. This is <b>contact inhibition</b>.',
				'<b>Cancer</b> cells have lost it. They keep dividing, pile on top of each other and form a mass called a <b>tumour</b>. Cancer is not one disease but many, named by where they start.'
			],
			changes: ['− table', '+ normal cells in a dish: one layer', '+ cancer cells: piled up'],
			metrics: { target: 'control of division', tool: '?' },
			scene: { entities: dish(true) }
		},
		{
			short: 'Benign, malignant',
			chapter: 'explore',
			title: 'Staying put, or spreading',
			body: [
				'A <b>benign</b> tumour stays in one place, usually inside a capsule, and is usually not life-threatening, though it can press on nearby organs.',
				'A <b>malignant</b> tumour invades the tissue around it. Its cells can break into blood or lymph vessels, travel, and start new tumours far away. This spread, <b>metastasis</b>, is what makes cancer most dangerous.'
			],
			changes: [
				'− dish',
				'+ a benign tumour in its capsule',
				'+ a malignant tumour shedding cells into a vessel',
				'+ a new tumour elsewhere'
			],
			metrics: { target: 'control of division', tool: '?' },
			scene: { entities: tumours() }
		},
		{
			short: 'Causes',
			chapter: 'explore',
			title: 'What damages the controls',
			body: [
				'Cell division is controlled by genes. Some act as an accelerator (<b>proto-oncogenes</b>); if one is damaged so it is stuck “on”, it becomes an <b>oncogene</b>. Others act as a brake (<b>tumour suppressor genes</b>). Cancer usually needs several such faults in one cell.',
				'Things that cause these faults are <b>carcinogens</b>: chemicals such as those in <b>tobacco</b> smoke and chewed tobacco; radiation such as UV, X-rays and gamma rays; and some viruses, such as <b>HPV</b> and hepatitis B.'
			],
			changes: ['− tumours', '+ a table of carcinogens', '+ accelerator and brake genes'],
			metrics: { target: 'genes for division', tool: '?' },
			scene: { entities: causes() }
		},
		{
			short: 'Finding, treating',
			chapter: 'technique',
			title: 'Finding it and treating it',
			body: [
				'A <b>biopsy</b> takes a small piece of tissue to examine under the microscope; blood tests and scans (X-ray, CT, MRI) find and measure tumours.',
				'Treatment combines <b>surgery</b>, <b>radiotherapy</b> and <b>chemotherapy</b>, which target dividing cells, and <b>immunotherapy</b>, which helps the immune system attack the cancer. The discoveries behind newer drugs that release the brakes on T cells won the 2018 Nobel Prize.'
			],
			callout: {
				kind: 'tip',
				text: 'A lump that grows, a sore that does not heal, unexplained bleeding or weight loss, or a change in a mole are reasons to see a doctor promptly. Most such signs are not cancer, but early checks matter.'
			},
			changes: ['− table', '+ how cancer is found', '+ how it is treated'],
			metrics: { target: 'genes for division', tool: 'biopsy, treatment' },
			scene: { entities: treatment() }
		},
		{
			short: 'Prevention',
			chapter: 'insight',
			title: 'A vaccine against a cancer',
			body: [
				'Some cancers start with an infection. <b>HPV</b> (human papillomavirus) causes most cancers of the cervix. The <b>HPV vaccine</b> prevents infection with the most dangerous types, and works best when given before any exposure, at ages 9–14. India makes its own, Cervavac.',
				'The hepatitis B vaccine similarly lowers the risk of liver cancer. Add avoiding tobacco in every form, regular screening, and protection from strong sun, and a large share of cancers can be prevented.'
			],
			changes: ['− panels', '+ HPV', '+ ways to lower the risk'],
			metrics: { target: 'infection → cancer', tool: 'HPV vaccine' },
			scene: { entities: prevention() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>HIV</b> is a <b>retrovirus</b>: <b>reverse transcriptase</b> copies its RNA into DNA, which joins the host’s DNA.</li><li>It destroys <b>helper T cells</b>; below about 200 per mm³ the person has <b>AIDS</b>, and <b>opportunistic infections</b> kill.</li><li>Spread by unprotected sex, infected blood, shared needles, mother to baby; tested by <b>ELISA</b>; controlled by <b>antiretroviral therapy</b>.</li><li><b>Cancer</b>: lost <b>contact inhibition</b>; <b>benign</b> vs <b>malignant</b>; <b>metastasis</b>.</li><li><b>Carcinogens</b>: tobacco, radiation, viruses (HPV, hepatitis B); <b>oncogenes</b> and tumour suppressors.</li><li>Biopsy and scans; surgery, radiotherapy, chemotherapy, immunotherapy; the <b>HPV vaccine</b>.</li></ul>',
				'So what: an HIV test, an HPV vaccine and a tobacco-free life are three of the most powerful health decisions a person can make.'
			],
			callout: { kind: 'next', text: 'Next: drugs, alcohol and what they do at the synapse.' },
			changes: ['− HPV', '+ a table comparing HIV and cancer'],
			metrics: { target: 'T cells, or division', tool: 'tests, treatment, vaccines' },
			scene: { entities: summary() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A person with untreated AIDS dies of tuberculosis. What role did HIV play?',
			choices: [
				{ text: 'HIV turned into the TB bacterium' },
				{ text: 'HIV destroyed the helper T cells needed to control TB', correct: true },
				{ text: 'None: the two are unrelated' }
			],
			explain:
				'With few helper T cells, the immune system cannot control infections a healthy body keeps in check.'
		},
		{
			kind: 'choice',
			question: 'Which of these can spread HIV?',
			choices: [
				{ text: 'Sharing a plate of food' },
				{ text: 'A mosquito bite' },
				{ text: 'Hugging a person who has HIV' },
				{ text: 'Sharing a needle and syringe', correct: true }
			],
			explain:
				'HIV spreads through blood and some body fluids, not through everyday contact or insects.'
		},
		{
			kind: 'choice',
			question: 'What makes a malignant tumour more dangerous than a benign one?',
			choices: [
				{ text: 'It is always larger' },
				{ text: 'It is caused by a virus' },
				{ text: 'It invades nearby tissue and can spread to new sites (metastasis)', correct: true }
			],
			explain:
				'Benign tumours stay in place; malignant ones invade and spread through blood and lymph.'
		},
		{
			kind: 'choice',
			question: 'Why is the HPV vaccine recommended at ages 9–14 rather than later?',
			choices: [
				{ text: 'It works best before any exposure to the virus', correct: true },
				{ text: 'Adults cannot make antibodies' },
				{ text: 'It cures cervical cancer in children' }
			],
			explain:
				'The vaccine prevents infection; it cannot clear an infection already present, so earlier is better.'
		}
	]
};

export default lesson;
